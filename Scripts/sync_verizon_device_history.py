"""Backfill private Admin Verizon bill review and device history from local PDFs."""

import json
from datetime import datetime, timezone
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from oil_tank_folder_sync import firestore_document, firestore_value, load_live
from verizon_bill_review import device_history_report, latest_bill_report


def sync():
    report = device_history_report()
    if not report["months"] or not report["months"][-1]["devices"]:
        raise RuntimeError("No current Verizon device balances found in the PDF folder")
    bill = latest_bill_report()
    if bill["month"] != report["latestMonth"]:
        raise RuntimeError("Latest bill and device-history months do not match")
    endpoint, key = firestore_document()
    for attempt in range(3):
        live = load_live()
        reviews = dict(live.get("state", {}).get("verizonBillReviews") or {})
        reviews[bill["month"]] = bill
        saved_at = datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
        report["syncedAt"] = saved_at
        params = [
            ("key", key),
            ("updateMask.fieldPaths", "state.verizonDeviceHistory"),
            ("updateMask.fieldPaths", "state.verizonBillReviews"),
            ("updateMask.fieldPaths", "state.verizonBillAnalysis"),
            ("updateMask.fieldPaths", "state.lastSavedAt"),
            ("updateMask.fieldPaths", "updated_at"),
            ("currentDocument.updateTime", live["_update_time"]),
        ]
        fields = {
            "state": firestore_value({"verizonDeviceHistory": report, "verizonBillReviews": reviews,
                                      "verizonBillAnalysis": bill, "lastSavedAt": saved_at}),
            "updated_at": firestore_value(saved_at),
        }
        request = Request(endpoint + "?" + urlencode(params), data=json.dumps({"fields": fields}).encode("utf-8"), method="PATCH", headers={"Content-Type": "application/json"})
        try:
            with urlopen(request, timeout=30):
                return bill["month"], len(report["months"]), len(report["months"][-1]["devices"])
        except HTTPError as error:
            if error.code in (409, 412) and attempt < 2:
                continue
            raise RuntimeError("Admin data rejected sync (HTTP %s)" % error.code) from error
    raise RuntimeError("Admin data changed during all sync attempts")


if __name__ == "__main__":
    month, months, devices = sync()
    print("Saved %s bill review, %s device-history months, and %s current device balances to private Admin data" % (month, months, devices))

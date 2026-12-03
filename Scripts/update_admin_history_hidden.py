"""Hide selected bills in imported Admin months before July 2026."""

import argparse
import json
from datetime import datetime
from urllib.parse import quote
from urllib.request import Request, urlopen

from apply_admin_budget_history import BACKUP_DIR, SUBCOLLECTION, firestore_value
from firestore_report_data import fetch_firestore_document, load_firebase_config

TARGETS = {"youtube tv", "fios internet", "verizon cellphone", "bj's", "bj's club", "third federal"}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    settings = load_firebase_config()
    docs = {}
    for year in range(2021, 2027):
        doc = fetch_firestore_document(SUBCOLLECTION, str(year))
        targets = [(month, bill) for month, entry in doc.get("months", {}).items()
                   if month < "2026-07" and entry.get("historicalImport") == "Budget-New.xlsx/Budget"
                   for bill in entry.get("bills", [])
                   if bill.get("name", "").strip().lower() in TARGETS and not bill.get("hidden")]
        docs[str(year)] = (doc, targets)
        print(f"{year}: {len(targets)} bill records to hide")
    if not args.apply:
        return
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    backup = BACKUP_DIR / f"admin-history-before-hidden-{datetime.now():%Y%m%d-%H%M%S}.json"
    backup.write_text(json.dumps({year: doc for year, (doc, _) in docs.items()}, indent=2), encoding="utf-8")
    for year, (doc, targets) in docs.items():
        if not targets:
            continue
        for _, bill in targets:
            bill["hidden"] = True
        body = json.dumps({"fields": {"months": firestore_value(doc["months"])}}, separators=(",", ":")).encode()
        query = (f"?key={quote(settings['apiKey'], safe='')}&updateMask.fieldPaths=months"
                 f"&currentDocument.updateTime={quote(doc['_update_time'], safe='')}")
        url = (f"https://firestore.googleapis.com/v1/projects/{settings['projectId']}"
               f"/databases/(default)/documents/{SUBCOLLECTION}/{year}{query}")
        with urlopen(Request(url, data=body, headers={"Content-Type": "application/json"}, method="PATCH"), timeout=60):
            pass
        verified = fetch_firestore_document(SUBCOLLECTION, year)
        if any(not next(b for b in verified["months"][month]["bills"] if b["id"] == bill["id"]).get("hidden")
               for month, bill in targets):
            raise RuntimeError(f"Verification failed for {year}")
        print(f"Verified {year}")
    print(f"Backup: {backup}")


if __name__ == "__main__":
    main()

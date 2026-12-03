"""Publish private Budget worksheet history to separate Admin Firebase year documents."""

import argparse
import json
import sys
from datetime import datetime
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen

from firestore_report_data import fetch_firestore_document, fetch_tracker_state, load_firebase_config

ROOT = Path(__file__).resolve().parent.parent
IMPORT_PATH = ROOT / "Spending Data" / "admin-budget-history-2021-06-to-2026-06.json"
BACKUP_DIR = ROOT / "Spending Data" / "Backups"
DOCUMENT_ID = "admin-glanville"
SUBCOLLECTION = f"tracker_state/{DOCUMENT_ID}/budget_history"


def firestore_value(value):
    if value is None:
        return {"nullValue": None}
    if isinstance(value, bool):
        return {"booleanValue": value}
    if isinstance(value, int):
        return {"integerValue": str(value)}
    if isinstance(value, float):
        return {"doubleValue": value}
    if isinstance(value, str):
        return {"stringValue": value}
    if isinstance(value, list):
        return {"arrayValue": {"values": [firestore_value(item) for item in value]}}
    if isinstance(value, dict):
        return {"mapValue": {"fields": {key: firestore_value(item) for key, item in value.items()}}}
    raise TypeError(f"Unsupported Firebase type: {type(value).__name__}")


def write_document(path, fields, settings, query=""):
    url = (f"https://firestore.googleapis.com/v1/projects/{settings['projectId']}"
           f"/databases/(default)/documents/{path}?key={quote(settings['apiKey'], safe='')}{query}")
    body = json.dumps({"fields": {key: firestore_value(value) for key, value in fields.items()}}, separators=(",", ":")).encode("utf-8")
    request = Request(url, data=body, headers={"Content-Type": "application/json"}, method="PATCH")
    with urlopen(request, timeout=60) as response:
        response.read()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    imported = json.loads(IMPORT_PATH.read_text(encoding="utf-8"))["months"]
    if len(imported) != 61 or min(imported) != "2021-06" or max(imported) != "2026-06":
        raise RuntimeError("Expected June 2021 through June 2026 only")
    years = sorted({month[:4] for month in imported})
    version = "budget-worksheet-2021-06-to-2026-06-v1"
    print(f"History: {len(imported)} months; {sum(len(entry['bills']) for entry in imported.values())} bill records")
    for year in years:
        year_months = {month: entry for month, entry in imported.items() if month.startswith(year)}
        encoded_size = len(json.dumps(firestore_value(year_months), separators=(",", ":")).encode("utf-8"))
        print(f"{year}: {len(year_months)} months; Firestore value {encoded_size} bytes")
        if encoded_size > 850_000:
            raise RuntimeError(f"Year {year} is too large for one Firestore document")
    if not args.apply:
        print("Dry run only. Use --apply to write year documents and activate their manifest.")
        return

    live = fetch_tracker_state(DOCUMENT_ID)
    try:
        fetch_firestore_document(SUBCOLLECTION, "manifest")
    except RuntimeError as error:
        if "HTTP 404" not in str(error):
            raise
    else:
        raise RuntimeError("A budget history manifest already exists; refusing a second import")
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    backup_path = BACKUP_DIR / f"admin-before-budget-history-{stamp}.json"
    backup_path.write_text(json.dumps(live, indent=2), encoding="utf-8")
    settings = load_firebase_config()
    for year in years:
        year_months = {month: entry for month, entry in imported.items() if month.startswith(year)}
        write_document(f"{SUBCOLLECTION}/{year}", {"version": version, "months": year_months}, settings)
        verified = fetch_firestore_document(SUBCOLLECTION, year)
        if verified.get("version") != version or len(verified.get("months", {})) != len(year_months):
            raise RuntimeError(f"Year {year} failed verification; the manifest was not activated")
        print(f"Verified {year}")
    write_document(f"{SUBCOLLECTION}/manifest", {"version": version, "years": years, "monthCount": len(imported)}, settings)
    verified_manifest = fetch_firestore_document(SUBCOLLECTION, "manifest")
    if verified_manifest.get("version") != version or verified_manifest.get("years") != years:
        raise RuntimeError("History manifest verification failed")
    query = (f"&updateMask.fieldPaths=updated_at"
             f"&currentDocument.updateTime={quote(live['_update_time'], safe='')}")
    write_document(f"tracker_state/{DOCUMENT_ID}", {"updated_at": datetime.utcnow().isoformat(timespec="milliseconds") + "Z"}, settings, query)
    print(f"Activated {len(imported)} months. Rollback copy: {backup_path}")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(f"Import failed: {error}", file=sys.stderr)
        sys.exit(1)

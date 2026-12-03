"""Set the agreed $5,000 MBF default on imported months before June 2026."""

import argparse
import json
from datetime import datetime
from pathlib import Path
from urllib.parse import quote

from apply_admin_budget_history import BACKUP_DIR, SUBCOLLECTION, firestore_value
from firestore_report_data import fetch_firestore_document, load_firebase_config
from urllib.request import Request, urlopen


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    settings = load_firebase_config()
    years = [str(year) for year in range(2021, 2027)]
    docs = {}
    for year in years:
        doc = fetch_firestore_document(SUBCOLLECTION, year)
        months = doc.get("months", {})
        targets = [month for month, entry in months.items()
                   if month < "2026-06" and entry.get("historicalImport") == "Budget-New.xlsx/Budget"
                   and float(entry.get("monthlyBudgetFund") or 0) == 0]
        print(f"{year}: {len(targets)} imported months need the MBF default")
        docs[year] = (doc, targets)
    if not args.apply:
        return
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    backup = BACKUP_DIR / f"admin-history-before-mbf-{datetime.now():%Y%m%d-%H%M%S}.json"
    backup.write_text(json.dumps({year: doc for year, (doc, _) in docs.items()}, indent=2), encoding="utf-8")
    for year, (doc, targets) in docs.items():
        if not targets:
            continue
        for month in targets:
            doc["months"][month]["monthlyBudgetFund"] = 5000
        body = json.dumps({"fields": {"months": firestore_value(doc["months"])}}, separators=(",", ":")).encode()
        query = (f"?key={quote(settings['apiKey'], safe='')}&updateMask.fieldPaths=months"
                 f"&currentDocument.updateTime={quote(doc['_update_time'], safe='')}")
        url = (f"https://firestore.googleapis.com/v1/projects/{settings['projectId']}"
               f"/databases/(default)/documents/{SUBCOLLECTION}/{year}{query}")
        with urlopen(Request(url, data=body, headers={"Content-Type": "application/json"}, method="PATCH"), timeout=60):
            pass
        verified = fetch_firestore_document(SUBCOLLECTION, year)
        if any(float(verified["months"][month]["monthlyBudgetFund"]) != 5000 for month in targets):
            raise RuntimeError(f"Verification failed for {year}")
        print(f"Verified {year}")
    print(f"Backup: {backup}")


if __name__ == "__main__":
    main()

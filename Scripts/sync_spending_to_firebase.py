"""Copy the latest 12 calendar months of Wells Fargo rows to Admin Firestore.

No transaction data is written to the Git repository. Run after updating
Spending Data/Budget-New.xlsx, or install the scheduled task alongside it.
"""

import argparse
import base64
import hashlib
import json
import os
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from openpyxl import load_workbook
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

WORKBOOK = Path(__file__).resolve().parent.parent / "Spending Data" / "Budget-New.xlsx"
FIRESTORE_BASE = "https://firestore.googleapis.com/v1/projects/glanville-issue-tracker/databases/(default)/documents/tracker_state"
ADMIN_PREFIX = "admin-glanville-spending"
KEY_FILE = WORKBOOK.parent / ".spending-sync-key"
BALANCE_ANCHOR_FILE = WORKBOOK.parent / ".spending-balance-anchor.json"


def row_fingerprint(row):
    identity = [row["date"], row["description"], row["deposit"], row["deduct"]]
    return hashlib.sha256(json.dumps(identity, separators=(",", ":"), ensure_ascii=False).encode("utf-8")).hexdigest()


def apply_balance_anchor(years):
    if not BALANCE_ANCHOR_FILE.is_file():
        return
    anchor = json.loads(BALANCE_ANCHOR_FILE.read_text(encoding="utf-8"))
    ordered = sorted((row for rows in years.values() for row in rows), key=lambda row: (row["date"], row["sheetRow"]))
    matches = [index for index, row in enumerate(ordered) if row_fingerprint(row) == anchor["fingerprint"]]
    if len(matches) != 1:
        raise RuntimeError("The confirmed Wells Fargo balance row was not found exactly once; sync stopped without changing Firebase.")
    running_cents = round(float(anchor["balance"]) * 100)
    for row in ordered[matches[0]:]:
        if row is not ordered[matches[0]]:
            running_cents += round((row["deposit"] or 0) * 100) - round((row["deduct"] or 0) * 100)
        row["confirmedRunningBalance"] = running_cents / 100
    ordered[matches[0]]["balanceAnchor"] = True


def spending_category(description):
    name = description.upper()
    if any(label in name for label in ("ONLINE TRANSFER", "TRANSFER TO GLANVILLE", "WAY2SAVE")):
        return "Own-account transfer", "transfer"
    if any(label in name for label in (
        "BANK OF AMERICA PAYMENT", "AMERICAN EXPRESS ACH", "SYF PAYMNT",
        "CHASE CREDIT CRD EPAY", "APPLECARD GSBANK PAYMENT", "KEY BANK PAYMENT",
        "CITI CARD ONLINE PAYMENT", "CAPITAL ONE ONLINE PMT", "BEST BUY PAYMENT",
        "BARCLAYCARD US CREDITCARD", "CITIZENSBANK NA CARD PYMT", "GREENSKY WEB PAY",
        "WELLS FARGO CREDIT", "QUICKSILVER",
    )):
        return "Credit-card and loan payments", "debt"
    categories = (
        ("Groceries", ("SHOPRITE", "BJS WHOLESALE", "TRADER JOE", "WAL-MART", "WALMART", "STOP & SHOP", "ALDI")),
        ("Dining", ("MCDONALD", "RESTAURANT", "PIZZA", "DINER", "DUNKIN", "STARBUCKS", "DOORDASH", "UBER EATS")),
        ("Transportation", ("GULF OIL", "MTA*", "GEICO", "SHELL OIL", "EXXON", "BP#", "EZPASS", "UBER TRIP")),
        ("Utilities and subscriptions", ("VERIZON", "YOUTUBETV", "NETFLIX", "NYTIMES", "RING SOLO", "HBO", "SUNRUN", "FIOS", "NYSEG", "EXPERIAN")),
        ("Medical", ("HOSPITAL", "WPHOSPITAL", "WALGREENS", "PHARMACY", "CVS")),
        ("Shopping and home", ("AMAZON", "LOWE", "HOME DEPOT", "TARGET", "BEST BUY")),
    )
    for category, keywords in categories:
        if any(keyword in name for keyword in keywords):
            return category, "spending"
    return "Other / review", "spending"


def encryption_key():
    if KEY_FILE.is_file():
        encoded = KEY_FILE.read_text(encoding="ascii").strip()
        key = base64.b64decode(encoded, validate=True)
        if len(key) != 32:
            raise RuntimeError("The local spending sync key is invalid; no data was uploaded.")
        return key
    key = os.urandom(32)
    with KEY_FILE.open("x", encoding="ascii") as file:
        file.write(base64.b64encode(key).decode("ascii") + "\n")
    return key


def transaction_rows():
    if not WORKBOOK.is_file():
        raise FileNotFoundError(f"Workbook not found: {WORKBOOK}")
    workbook = load_workbook(WORKBOOK, read_only=True, data_only=True)
    try:
        sheet = workbook["Wells Fargo"]
        years = defaultdict(list)
        now = datetime.now()
        first_year = now.year if now.month >= 12 else now.year - 1
        first_month = now.month - 11 if now.month >= 12 else now.month + 1
        start_month = f"{first_year:04d}-{first_month:02d}"
        end_month = now.strftime("%Y-%m")
        for sheet_row, values in enumerate(sheet.iter_rows(min_row=4, values_only=True), start=4):
            date, description, deposit, deduct, balance = values[1:6]
            if not isinstance(date, datetime) or not description:
                continue
            if not start_month <= date.strftime("%Y-%m") <= end_month:
                continue
            deposit = round(float(deposit), 2) if isinstance(deposit, (int, float)) else None
            deduct = round(float(deduct), 2) if isinstance(deduct, (int, float)) else None
            balance = round(float(balance), 2) if isinstance(balance, (int, float)) else None
            category, kind = spending_category(str(description)) if deduct is not None and deduct > 0 else ("Deposit / other", "other")
            years[date.year].append({
                "date": date.strftime("%Y-%m-%d"), "description": str(description)[:180],
                "deposit": deposit, "deduct": deduct, "balance": balance,
                "category": category, "kind": kind, "sheetRow": sheet_row,
            })
        for rows in years.values():
            rows.sort(key=lambda row: (row["date"], row["sheetRow"]), reverse=True)
        apply_balance_anchor(years)
        return dict(sorted(years.items())), start_month, end_month
    finally:
        workbook.close()


def write_document(document_id, fields):
    url = f"{FIRESTORE_BASE}/{document_id}"
    request = Request(url, data=json.dumps({"fields": fields}, separators=(",", ":")).encode("utf-8"),
                      headers={"Content-Type": "application/json"}, method="PATCH")
    try:
        with urlopen(request, timeout=45) as response:
            if response.status != 200:
                raise RuntimeError(f"Firebase returned HTTP {response.status}")
    except HTTPError as error:
        raise RuntimeError(f"Firebase rejected the sync: HTTP {error.code}") from error
    except URLError as error:
        raise RuntimeError(f"Firebase could not be reached: {error.reason}") from error


def previous_years():
    try:
        with urlopen(f"{FIRESTORE_BASE}/{ADMIN_PREFIX}-index", timeout=20) as response:
            fields = json.load(response).get("fields", {})
            return set(json.loads(fields.get("yearsJson", {}).get("stringValue", "[]")))
    except HTTPError as error:
        if error.code == 404:
            return set()
        raise RuntimeError(f"Could not check existing Firebase sync: HTTP {error.code}") from error
    except (URLError, ValueError) as error:
        raise RuntimeError("Could not check the existing Firebase sync.") from error


def delete_document(document_id):
    try:
        with urlopen(Request(f"{FIRESTORE_BASE}/{document_id}", method="DELETE"), timeout=20):
            pass
    except HTTPError as error:
        if error.code != 404:
            raise RuntimeError(f"Could not remove old Firebase spending data: HTTP {error.code}") from error


def verify_document(year, expected_rows, key):
    with urlopen(f"{FIRESTORE_BASE}/{ADMIN_PREFIX}-{year}", timeout=20) as response:
        fields = json.load(response).get("fields", {})
    if "transactionsJson" in fields or not fields.get("encrypted", {}).get("booleanValue"):
        raise RuntimeError(f"Year {year} was not stored in encrypted form.")
    nonce = base64.b64decode(fields["nonce"]["stringValue"])
    ciphertext = base64.b64decode(fields["ciphertext"]["stringValue"])
    plaintext = AESGCM(key).decrypt(nonce, ciphertext, f"{ADMIN_PREFIX}-{year}".encode("ascii"))
    if len(json.loads(plaintext)) != expected_rows:
        raise RuntimeError(f"Year {year} did not round-trip correctly.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="Count rows without sending them")
    args = parser.parse_args()
    years, start_month, end_month = transaction_rows()
    updated_at = datetime.fromtimestamp(WORKBOOK.stat().st_mtime, timezone.utc).isoformat()
    total = sum(len(rows) for rows in years.values())
    if args.dry_run:
        print(f"Ready to sync {total} Wells Fargo rows from {start_month} through {end_month}; workbook updated {updated_at}.")
        return
    key = encryption_key()
    old_years = previous_years()
    for year, rows in years.items():
        payload = json.dumps(rows, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
        if len(payload) > 650_000:
            raise RuntimeError(f"Year {year} is too large for one Firebase document; no index was updated.")
        nonce = os.urandom(12)
        document_id = f"{ADMIN_PREFIX}-{year}"
        ciphertext = AESGCM(key).encrypt(nonce, payload, document_id.encode("ascii"))
        write_document(f"{ADMIN_PREFIX}-{year}", {
            "year": {"integerValue": str(year)},
            "updatedAt": {"stringValue": updated_at},
            "encrypted": {"booleanValue": True},
            "nonce": {"stringValue": base64.b64encode(nonce).decode("ascii")},
            "ciphertext": {"stringValue": base64.b64encode(ciphertext).decode("ascii")},
            "rowCount": {"integerValue": str(len(rows))},
        })
        print(f"Synced {year}: {len(rows)} rows")
    write_document(f"{ADMIN_PREFIX}-index", {
        "yearsJson": {"stringValue": json.dumps(list(years), separators=(",", ":"))},
        "updatedAt": {"stringValue": updated_at},
        "rowCount": {"integerValue": str(total)},
        "source": {"stringValue": "Budget-New.xlsx · Wells Fargo"},
        "encrypted": {"booleanValue": True},
        "startMonth": {"stringValue": start_month},
        "endMonth": {"stringValue": end_month},
    })
    for year in old_years - set(years):
        delete_document(f"{ADMIN_PREFIX}-{year}")
    for year, rows in years.items():
        verify_document(year, len(rows), key)
    print(f"Synced {total} Wells Fargo rows. The workbook remains local.")


if __name__ == "__main__":
    try:
        main()
    except (FileNotFoundError, KeyError, RuntimeError) as error:
        print(error, file=sys.stderr)
        raise SystemExit(1)

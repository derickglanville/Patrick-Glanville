"""Merge the newest posted Wells Fargo Checking CSV into the local approved workbook."""

import argparse
import csv
import hashlib
import os
import re
import shutil
import sys
import time
from collections import Counter
from datetime import datetime
from decimal import Decimal, InvalidOperation
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill


ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS = Path.home() / "Downloads"
DESTINATION = ROOT / "Spending Data" / "CheckingTransactions.xlsx"
BACKUPS = DESTINATION.parent / "Checking backups"
LOG = DESTINATION.parent / "checking-csv-import.log"
NAME = re.compile(r"Checking(?: \(\d+\))?\.csv$", re.I)
HEADERS = ["Date", "Transactions", "Deposit", "Deduct", "Check #", "Status", "Source file"]


def latest_download():
    matches = [path for path in DOWNLOADS.iterdir() if path.is_file() and NAME.fullmatch(path.name)]
    return max(matches, key=lambda path: (path.stat().st_mtime_ns, path.name)) if matches else None


def fingerprint(path):
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def transaction_key(record):
    return record["date"].date(), record["amount"], record["check"].strip().upper()


def read_csv(path):
    posted, skipped = [], Counter()
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        if not reader.fieldnames or {"DATE", "DESCRIPTION", "AMOUNT", "CHECK #", "STATUS"} - {name.strip().upper() for name in reader.fieldnames}:
            raise ValueError("Checking CSV headings are missing or different from the bank export")
        for line_number, row in enumerate(reader, 2):
            status = str(row.get("STATUS") or "").strip().upper()
            if status != "POSTED":
                skipped[status or "BLANK"] += 1
                continue
            try:
                date = datetime.strptime(str(row["DATE"]).strip(), "%m/%d/%Y")
                amount = Decimal(str(row["AMOUNT"]).replace(",", "").replace("$", "").strip()).quantize(Decimal("0.01"))
            except (ValueError, InvalidOperation, TypeError) as error:
                raise ValueError(f"Invalid posted transaction on CSV line {line_number}") from error
            description = " ".join(str(row["DESCRIPTION"] or "").split())
            if not description or not amount:
                raise ValueError(f"Missing posted description or amount on CSV line {line_number}")
            posted.append({"date": date, "description": description, "amount": amount,
                           "check": str(row.get("CHECK #") or "").strip(), "source": path.name})
    return posted, skipped


def read_existing():
    if not DESTINATION.is_file():
        return [], ""
    book = load_workbook(DESTINATION, read_only=True, data_only=True)
    try:
        sheet = book["Wells Fargo"]
        if [cell.value for cell in next(sheet.iter_rows(max_row=1))[:len(HEADERS)]] != HEADERS:
            raise ValueError("Existing CheckingTransactions workbook has unexpected headings")
        rows = []
        for values in sheet.iter_rows(min_row=2, max_col=len(HEADERS), values_only=True):
            date, description, deposit, deduct, check, status, source = values
            if not isinstance(date, datetime) or not description:
                continue
            amount = Decimal(str(deposit or 0)).quantize(Decimal("0.01")) - Decimal(str(deduct or 0)).quantize(Decimal("0.01"))
            rows.append({"date": date, "description": str(description), "amount": amount,
                         "check": str(check or ""), "source": str(source or "")})
        metadata = book["Import Info"]["B3"].value if "Import Info" in book else ""
        return rows, str(metadata or "")
    finally:
        book.close()


def write_workbook(rows, source, source_hash, skipped):
    book = Workbook()
    sheet = book.active
    sheet.title = "Wells Fargo"
    sheet.append(HEADERS)
    sheet.freeze_panes = "C2"
    sheet.auto_filter.ref = f"A1:G{len(rows) + 1}"
    for record in rows:
        amount = float(record["amount"])
        sheet.append([record["date"], record["description"], amount if amount > 0 else None,
                      -amount if amount < 0 else None, record["check"], "Posted", record["source"]])
        sheet.cell(sheet.max_row, 1).number_format = "mm/dd/yyyy"
        for column in (3, 4):
            sheet.cell(sheet.max_row, column).number_format = '"$"#,##0.00;[Red]("$"#,##0.00)'
        sheet.cell(sheet.max_row, 2).data_type = "s"
    for column, width in {"A": 15, "B": 80, "C": 16, "D": 16, "E": 16, "F": 13, "G": 25}.items():
        sheet.column_dimensions[column].width = width
    for cell in sheet[1]:
        cell.fill = PatternFill("solid", fgColor="164B70")
        cell.font = Font(bold=True, color="FFFFFF")
        cell.alignment = Alignment(vertical="center")
    sheet.row_dimensions[1].height = 23
    info = book.create_sheet("Import Info")
    for row in (("Source folder", str(DOWNLOADS)), ("Latest processed file", source.name),
                ("Source SHA-256", source_hash), ("Processed at", datetime.now().isoformat(timespec="seconds")),
                ("Posted transactions stored", len(rows)), ("Rows skipped by status", str(dict(skipped)))):
        info.append(row)
    info.column_dimensions["A"].width = 29
    info.column_dimensions["B"].width = 75
    temporary = DESTINATION.with_name(".CheckingTransactions-importing.xlsx")
    try:
        book.save(temporary)
        check = load_workbook(temporary, read_only=True, data_only=True)
        try:
            if check["Wells Fargo"].max_row != len(rows) + 1:
                raise ValueError("Checking workbook validation failed")
        finally:
            check.close()
        if DESTINATION.exists():
            BACKUPS.mkdir(parents=True, exist_ok=True)
            backup = BACKUPS / f"CheckingTransactions-before-{datetime.now():%Y%m%d-%H%M%S}.xlsx"
            shutil.copy2(DESTINATION, backup)
        os.replace(temporary, DESTINATION)
    finally:
        book.close()
        if temporary.exists():
            temporary.unlink()


def run(force=False):
    source = latest_download()
    if source is None:
        print(f"No Checking CSV found in {DOWNLOADS}")
        return 0
    before = source.stat()
    if not force and time.time() - before.st_mtime < 15:
        print(f"Download still too new; next check will retry {source.name}")
        return 0
    time.sleep(2)
    if (before.st_size, before.st_mtime_ns) != (source.stat().st_size, source.stat().st_mtime_ns):
        print(f"Download is still changing; next check will retry {source.name}")
        return 0
    source_hash = fingerprint(source)
    posted, skipped = read_csv(source)
    if fingerprint(source) != source_hash:
        raise ValueError("Checking CSV changed while it was being read")
    existing, last_hash = read_existing()
    if source_hash == last_hash:
        print(f"Already processed {source.name}; {len(existing)} posted transactions retained")
        return 0
    counts = Counter(transaction_key(record) for record in existing)
    seen = Counter()
    added = []
    for record in posted:
        key = transaction_key(record)
        seen[key] += 1
        if seen[key] > counts[key]:
            added.append(record)
    combined = sorted(existing + added, key=lambda record: record["date"], reverse=True)
    DESTINATION.parent.mkdir(parents=True, exist_ok=True)
    write_workbook(combined, source, source_hash, skipped)
    print(f"Processed {source.name}: {len(posted)} posted, {sum(skipped.values())} unposted skipped, {len(added)} new; {len(combined)} retained in {DESTINATION}")
    return len(added)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--force", action="store_true", help="Process a stable download even when it was saved less than 15 seconds ago")
    args = parser.parse_args()
    try:
        run(force=args.force)
    except (OSError, ValueError, KeyError) as error:
        print(f"Checking CSV import failed; existing workbook was preserved: {error}", file=sys.stderr)
        raise SystemExit(1)

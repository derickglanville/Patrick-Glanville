"""Prepare Admin monthly bill history from Budget-New.xlsx (June 2021–June 2026).

Only worksheet columns A, B, G, J, K, L, and M are read into records.
The output is private and stays under the ignored Spending Data directory.
"""

import argparse
import calendar
import json
import re
from collections import Counter
from datetime import date, datetime, time
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils.datetime import to_excel


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "Spending Data" / "Budget-New.xlsx"
OUTPUT = ROOT / "Spending Data" / "admin-budget-history-2021-06-to-2026-06.json"


def money(value):
    # Excel occasionally formatted a dollar amount as a 1900-era date.
    if isinstance(value, datetime) and value.year < 1910:
        return round(to_excel(value), 2)
    if isinstance(value, bool) or isinstance(value, (date, datetime, time)):
        return 0.0
    if isinstance(value, (int, float)):
        return round(float(value), 2)
    text = str(value or "").strip().replace(",", "").replace("$", "")
    if text.startswith("(") and text.endswith(")"):
        text = "-" + text[1:-1]
    try:
        return round(float(text), 2)
    except ValueError:
        return 0.0


def iso_date(value):
    if isinstance(value, datetime):
        return value.date().isoformat()
    if isinstance(value, date):
        return value.isoformat()
    if isinstance(value, str):
        text = value.strip()
        for fmt in ("%m/%d/%Y", "%Y-%m-%d"):
            try:
                return datetime.strptime(text, fmt).date().isoformat()
            except ValueError:
                pass
    return ""


def bill_name(transaction):
    text = re.sub(r"\s+", " ", str(transaction or "")).strip()
    low = text.lower().replace("�", "")
    patterns = [
        ("Yorktown Taxes and Insurance", r"yorktown taxes"),
        ("Green Sky", r"green\s*sky"),
        ("YouTube TV", r"youtube"),
        ("FIOS Internet", r"fios"),
        ("Verizon Cellphone", r"verizon"),
        ("BJ's Club", r"bj'?s club"),
        ("Citi Simplicity", r"citi simplicity"),
        ("Citi Bank - Money", r"citi bank.*money"),
        ("Bank of America", r"bank of america"),
        ("Lowe's", r"lowe'?s"),
        ("Third Federal", r"third federal"),
        ("American Express", r"american express(?! centurion| blue)"),
        ("Amex Centurion", r"american express centurion|amex centurion"),
        ("Raymour Flanigan", r"raymour"),
        ("Barclay View (Uber)", r"barclay view|uber card.*barclay"),
        ("Barclay Old Navy", r"barclay.*old navy|^old navy"),
        ("Amazon - Chase", r"amazon.*chase"),
        ("Best Buy", r"best buy"),
        ("Key Bank", r"key bank"),
        ("Wells Fargo Credit", r"wells fargo credit"),
        ("Citizen Bank", r"citizen bank"),
        ("QuickSilver-CapOne", r"quicksilver"),
        ("CareCredit", r"carecredit"),
        ("Apple Card", r"apple card|apple credit card"),
        ("Mortgage", r"mortgage"),
        ("Marcus - SST", r"marcus"),
    ]
    for name, pattern in patterns:
        if re.search(pattern, low):
            return name
    return re.split(r"\s+-?\s*Int\s*:|\s*\(\d+(?:\.\d+)?%\)", text, maxsplit=1, flags=re.I)[0].strip(" -:")


def bill_type(name):
    if name == "Yorktown Taxes and Insurance":
        return "Taxes"
    if name in {"Green Sky", "Third Federal", "Mortgage", "Marcus - SST", "Raymour Flanigan"}:
        return "Loan"
    if name in {"Best Buy", "CareCredit", "Lowe's", "BJ's Club"}:
        return "Merchant Card"
    if name in {"Bank of America", "Citi Simplicity", "Citi Bank - Money", "American Express", "Amex Centurion", "Barclay View (Uber)", "Barclay Old Navy", "Amazon - Chase", "Key Bank", "Wells Fargo Credit", "Citizen Bank", "QuickSilver-CapOne", "Apple Card"}:
        return "Credit Card"
    return "Other"


def prior_month(month):
    year, number = map(int, month.split("-"))
    return f"{year - (number == 1):04d}-{12 if number == 1 else number - 1:02d}"


def prepare():
    worksheet = load_workbook(SOURCE, read_only=True, data_only=True)["Budget"]
    rows = list(worksheet.iter_rows(values_only=True))
    starts = []
    last = -100
    for row_number, row in enumerate(rows[:1600], 1):
        label = str(row[1] or "")
        is_header = label.startswith("Transaction:")
        is_mortgage_start = "Mortgage" in label and row_number - last > 3 and iso_date(row[11])
        if is_header or is_mortgage_start:
            starts.append(row_number)
            last = row_number

    months = {}
    issues = []
    month = "2026-07"
    for index, first in enumerate(starts):
        if month < "2021-06":
            break
        last_row = (starts[index + 1] - 1) if index + 1 < len(starts) else len(rows)
        if month <= "2026-06":
            bills = {}
            for row_number in range(first, last_row + 1):
                row = rows[row_number - 1]
                transaction = str(row[1] or "").strip()
                if not transaction or transaction.startswith("Transaction:") or transaction.lower().startswith(("current spending", "extra spending")):
                    continue
                if not isinstance(row[6], (int, float)):
                    continue
                if not (isinstance(row[0], (int, float)) or isinstance(row[9], (int, float)) or iso_date(row[11])):
                    continue
                name = bill_name(transaction)
                if not name or name.lower() in {"total", "totals", "income", "balance"}:
                    continue
                if name in bills:
                    issues.append(f"{month}: duplicate {name} at row {row_number}; retained first")
                    continue
                due = iso_date(row[11])
                paid = iso_date(row[12])
                if due and abs((int(due[:4]) - int(month[:4])) * 12 + int(due[5:7]) - int(month[5:7])) > 1:
                    issues.append(f"{month}: {name} row {row_number} has distant due date {due}")
                amount = money(row[0])
                paid_amount = money(row[9])
                bills[name] = {
                    "id": f"budget-history-{month}-{re.sub('[^a-z0-9]+', '-', name.lower()).strip('-')}",
                    "templateKey": f"seed:{name.lower()}",
                    "name": name,
                    "type": bill_type(name),
                    "amount": amount,
                    "currentBalance": money(row[6]),
                    "paidAmount": paid_amount,
                    "transactionNumber": str(row[10] or "").strip() if not isinstance(row[10], (date, datetime, time)) else iso_date(row[10]),
                    "due": due,
                    "paidDate": paid,
                    "status": "Paid" if paid else "Unpaid",
                    "statusTracksPaidDate": True,
                    "notes": "",
                    "hidden": month < "2026-07" and name.lower() in {
                        "youtube tv", "fios internet", "verizon cellphone", "bj's", "bj's club", "third federal"
                    },
                }
            months[month] = {"month": month, "historicalImport": "Budget-New.xlsx/Budget", "monthlyBudgetFund": 5000 if month < "2026-06" else 0, "monthlyCashUsed": 0, "bills": list(bills.values())}
        month = prior_month(month)

    for current_month, entry in months.items():
        previous = months.get(prior_month(current_month), {})
        prior_by_name = {bill["name"]: bill for bill in previous.get("bills", [])}
        for bill in entry["bills"]:
            bill["previousBalance"] = prior_by_name.get(bill["name"], bill)["currentBalance"]

    if len(months) != 61 or min(months) != "2021-06" or max(months) != "2026-06":
        raise RuntimeError(f"Expected all 61 months, got {len(months)} ({min(months)} to {max(months)})")
    return months, issues


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true", help="write private import JSON")
    args = parser.parse_args()
    months, issues = prepare()
    print(f"Source: {SOURCE}")
    print(f"Months: {len(months)}; bills: {sum(len(v['bills']) for v in months.values())}")
    print(f"Monthly bill counts: {min(len(v['bills']) for v in months.values())}–{max(len(v['bills']) for v in months.values())}")
    print(f"Issues: {len(issues)}")
    for issue in issues[:25]:
        print("-", issue)
    if args.write:
        OUTPUT.write_text(json.dumps({"source": str(SOURCE), "months": months, "issues": issues}, indent=2), encoding="utf-8")
        print(f"Wrote private data: {OUTPUT}")


if __name__ == "__main__":
    main()

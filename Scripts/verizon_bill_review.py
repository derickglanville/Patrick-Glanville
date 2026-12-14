"""Read the newest local Verizon PDF and explain its itemized bill changes."""

import re
import hashlib
from datetime import date, datetime
from pathlib import Path

from pypdf import PdfReader


BILL_FOLDER = Path(__file__).resolve().parents[1] / "Verizon Cellphone Bills"
FILE_NAME = re.compile(r"MyBill_(\d{2})\.(\d{2})\.(\d{4})\.pdf$", re.IGNORECASE)
BUCKETS = (
    ("Plans and account credits", "Plan"),
    ("Net device payments", "Devices"),
    ("Products and plan perks", "Products & plan perks"),
    ("One-time charges and credits", "One-time charges & credits"),
    ("Surcharges", "Surcharges"),
    ("Taxes and government fees", "Taxes & gov fees"),
)
MONEY = r"(-?\$[\d,]+\.\d{2})"
CALL = re.compile(r"^(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2}\s+\d{1,2}:\d{2}\s+(?:AM|PM)\b")
PHONE = re.compile(r"^\d{3}-\d{3}-\d{4}(?:\s+\([^)]*\))?$")
DISCOUNT_TYPES = (
    ("Six-month loyalty 25%", r"Loyalty 25% discount for 6 MO", "expiring"),
    ("Hotspot perk 50%", r"HotSpot Perk 50% off 6 months", "expiring"),
    ("Auto Pay and paper-free", r"Auto Pay and paper-free billing discount", "conditional"),
    ("55+ account loyalty", r"55\+ LOYALTY \$20 DISC 4\+ PHONES", "account"),
    ("Tablet and watch access", r"50% access fee discount from \d{3}-\d{3}-\d{4}", "access"),
    ("Mobile + Home perk", r"Mobile \+ Home Perk Credit", "perk"),
    ("Device promotional credits", r"(?:Device Promo - Get|Device Promotional Credit|Trade-In Device Promo Credit)", "device"),
)


def discount_summary(lines):
    grouped = {}
    for index, line in enumerate(lines):
        for name, pattern, kind in DISCOUNT_TYPES:
            match = re.fullmatch(pattern + r"\s+" + MONEY, line, re.I)
            if not match or cents(match[1]) >= 0:
                continue
            expiry = ""
            if kind == "expiring":
                for following in lines[index + 1:index + 5]:
                    date_match = re.search(r"\(Expires\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})\)", following, re.I)
                    if date_match:
                        expiry = datetime.strptime(date_match[1], "%b %d, %Y").date().isoformat()
                        break
            key = (name, expiry)
            item = grouped.setdefault(key, {"name": name, "kind": kind, "expires": expiry, "monthlySavingsCents": 0, "lines": 0})
            item["monthlySavingsCents"] += -cents(match[1])
            item["lines"] += 1
            break
    discounts = [{"name": item["name"], "kind": item["kind"], "expires": item["expires"],
                  "monthlySavings": item["monthlySavingsCents"] / 100, "lines": item["lines"]}
                 for item in grouped.values()]
    total = sum(item["monthlySavingsCents"] for item in grouped.values())
    return discounts, total / 100


def line_charges(lines, total):
    """Read the statement's line totals, then reconcile them to the bill."""
    account = next((cents(match[1]) for line in lines if (match := re.fullmatch(r"Account-wide charges & credits\s+" + MONEY, line))), 0)
    starts = []
    for index in range(len(lines) - 2):
        charge = re.search(MONEY + r"$", lines[index])
        if not charge:
            continue
        if lines[index + 1].startswith("Apple ") and PHONE.fullmatch(lines[index + 2]):
            starts.append((index, index + 3, charge, lines[index + 1], lines[index + 2]))
        elif PHONE.fullmatch(lines[index + 1]):
            starts.append((index, index + 2, charge, "Device not listed", lines[index + 1]))
    records = []
    for position, (start, section_start, charge, device, number) in enumerate(starts):
        section = lines[section_start:starts[position + 1][0] if position + 1 < len(starts) else len(lines)]
        components = {}
        for label, heading in BUCKETS:
            components[label] = sum(cents(match[1]) for line in section if (match := re.fullmatch(re.escape(heading) + r"\s+" + MONEY, line)))
        plan = next((section[i + 1] for i, line in enumerate(section[:-1]) if re.fullmatch(r"Plan\s+" + MONEY, line)), "")
        plan = re.sub(r"\s+" + MONEY + r"$", "", plan)
        trade_in_credit = sum(cents(match[1]) for line in section if (match := re.fullmatch(r"Trade-In Device Promo Credit\s+" + MONEY, line, re.I)))
        device_promo_credit = sum(cents(match[1]) for line in section if (match := re.fullmatch(r"(?:Device Promo - Get|Device Promotional Credit)\s+" + MONEY, line, re.I)))
        device_payments = []
        for line_index, line in enumerate(section):
            payment = re.fullmatch(r"Payment\s+(\d+)\s+of\s+(\d+)\s+\((\$[\d,]+\.\d{2})\s+remaining\)", line, re.I)
            if not payment:
                continue
            agreement = re.fullmatch(r"Agreement\s+(\d+)", section[line_index + 1]) if line_index + 1 < len(section) else None
            item_name = re.sub(r"\s+" + MONEY + r"$", "", section[line_index - 1]).strip() if line_index else device
            if "(" in item_name and ")" not in item_name:
                item_name = device
            normalized = re.sub(r"[^a-z0-9]+", "", (item_name or device).lower())
            device_key = hashlib.sha256(agreement[1].encode()).hexdigest()[:16] if agreement else f"{number}|{normalized}"
            device_payments.append({"key": device_key, "device": item_name or device, "remainingBalance": cents(payment[3]) / 100,
                                    "paymentNumber": int(payment[1]), "paymentTotal": int(payment[2])})
        amount = cents(charge[1])
        components_match = abs(sum(components.values()) - amount) <= 1
        records.append({"device": device, "number": number, "plan": plan, "amount": amount / 100,
                        "tradeInCredit": trade_in_credit / 100, "devicePromoCredit": device_promo_credit / 100,
                        "components": {label: value / 100 for label, value in components.items()} if components_match else {},
                        "devicePayments": device_payments})
    if not records or abs(account + sum(round(record["amount"] * 100) for record in records) - total) > 1:
        raise ValueError("Line totals do not reconcile to the statement total.")
    return records, account / 100


def cents(value):
    return round(float(value.replace("$", "").replace(",", "")) * 100)


def dated_pdfs(folder=BILL_FOLDER):
    if not folder.is_dir():
        raise FileNotFoundError(f"Verizon bill folder was not found: {folder}")
    result = []
    for path in folder.iterdir():
        match = FILE_NAME.fullmatch(path.name)
        if match and path.is_file():
            try:
                bill_date = date(int(match[3]), int(match[1]), int(match[2]))
            except ValueError:
                continue
            result.append((bill_date, path))
    return sorted(result)


def read_bill(path):
    if path.stat().st_size > 20 * 1024 * 1024:
        raise ValueError("The Verizon PDF is too large to process (20 MB limit).")
    reader = PdfReader(str(path))
    if reader.is_encrypted or len(reader.pages) < 4:
        raise ValueError(f"{path.name} is encrypted or is not a complete Verizon bill.")
    first = reader.pages[0].extract_text() or ""
    summary = reader.pages[2].extract_text() or ""
    total_match = re.search(r"Your\s+\w+\s+bill\s+is\s+" + MONEY, summary, re.I)
    if not total_match:
        raise ValueError(f"{path.name} does not contain the expected Verizon bill summary.")
    total = cents(total_match[1])
    charges = re.search(r"This month's charges\s*" + MONEY, first, re.I)
    current_charges = cents(charges.group(1)) if charges else total
    detail_pages = []
    talk_pages = []
    for page in reader.pages[3:]:
        text = page.extract_text() or ""
        if "Talk activity" in text:
            talk_pages.append(text)
        elif not talk_pages:
            detail_pages.append(text)
    lines = [line.strip() for text in detail_pages for line in text.splitlines()]
    line_items, account_wide = line_charges(lines, total)
    discounts, monthly_discount_savings = discount_summary(lines)
    buckets = {}
    for label, heading in BUCKETS:
        amounts = [cents(match[1]) for line in lines if (match := re.fullmatch(re.escape(heading) + r"\s+" + MONEY, line))]
        buckets[label] = sum(amounts)
    bucket_reconciled = abs(sum(buckets.values()) - total) <= 1
    international = [cents(match[1]) for line in lines if (match := re.fullmatch(r"International minutes - Mobile\s+" + MONEY, line, re.I))]
    perks = []
    for line in lines:
        if any(keyword in line for keyword in ("Google AI Pro", "Mobile Hotspot", "HotSpot Perk", "Disney+, Hulu", "Mobile + Home Perk Credit")):
            match = re.search(MONEY + r"\s*$", line)
            if match:
                perks.append({"name": line[:match.start()].strip(), "amount": cents(match[1]) / 100})
    call_count = sum(bool(CALL.match(line.strip())) for text in talk_pages for line in text.splitlines())
    autopay = re.search(r"Auto Pay scheduled for\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})", first, re.I)
    due = re.search(r"Total due on\s+([A-Za-z]+\s+\d{1,2})\s+" + MONEY, first, re.I)
    prior_balance = re.search(r"Balance from last bill\s*" + MONEY, first, re.I)
    bill_date = re.search(r"Bill date\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})", first, re.I)
    period = re.search(r"Billing period:\s*([^\n]+)", first, re.I)
    return {
        "fileName": path.name,
        "billDate": bill_date.group(1) if bill_date else "",
        "billingPeriod": period.group(1).strip() if period else "",
        "dueDate": f"{due.group(1)}, {path.stem[-4:]}" if due else "",
        "total": total / 100,
        "currentCharges": current_charges / 100,
        "previousBalance": cents(prior_balance.group(1)) / 100 if prior_balance else 0,
        "buckets": {label: amount / 100 for label, amount in buckets.items()} if bucket_reconciled else {},
        "bucketReconciled": bucket_reconciled,
        "internationalMobile": sum(international) / 100,
        "talkRecords": call_count,
        "autoPayDate": autopay.group(1) if autopay else "",
        "perks": perks,
        "lineItems": line_items,
        "accountWide": account_wide,
        "discounts": discounts,
        "monthlyDiscountSavings": monthly_discount_savings,
    }


def bill_report(month=None, folder=BILL_FOLDER):
    bills = dated_pdfs(folder)
    if not bills:
        raise FileNotFoundError(f"No MyBill_MM.DD.YYYY.pdf files were found in {folder}.")
    index = len(bills) - 1 if month is None else next((i for i, (day, _) in enumerate(bills) if day.strftime("%Y-%m") == month), -1)
    if index < 0:
        raise FileNotFoundError(f"No Verizon PDF was found for {month}.")
    bill_date, latest_path = bills[index]
    current = read_bill(latest_path)
    previous = read_bill(bills[index - 1][1]) if index > 0 else None
    current["month"] = bill_date.strftime("%Y-%m")
    current["previousFileName"] = previous["fileName"] if previous else ""
    current["previousTotal"] = previous["total"] if previous else None
    current["change"] = round(current["total"] - previous["total"], 2) if previous else None
    current["bucketChanges"] = {
        label: round(current["buckets"][label] - previous["buckets"][label], 2)
        for label, _ in BUCKETS
    } if previous and current["bucketReconciled"] and previous["bucketReconciled"] else {}
    current["previousInternationalMobile"] = previous["internationalMobile"] if previous else None
    current["usageNote"] = (
        f"The PDF lists {current['talkRecords']} itemized call records. "
        "It does not provide a reliable total for mobile data or text messages; review those in My Verizon. "
        "Call records alone do not imply extra charges."
    )
    return current


def latest_bill_report(folder=BILL_FOLDER):
    return bill_report(folder=folder)


def device_history_report(folder=BILL_FOLDER):
    """Read stated installment balances from every local bill, without publishing them in site code."""
    months = []
    for bill_date, path in dated_pdfs(folder):
        reader = PdfReader(str(path))
        lines = []
        for page in reader.pages[3:]:
            text = page.extract_text() or ""
            if "Talk activity" in text:
                break
            lines.extend(line.strip() for line in text.splitlines())
        starts = []
        for index in range(len(lines) - 2):
            if not re.search(MONEY + r"$", lines[index]):
                continue
            if lines[index + 1].startswith("Apple ") and PHONE.fullmatch(lines[index + 2]):
                starts.append((index, index + 3, lines[index + 1], lines[index + 2]))
            elif PHONE.fullmatch(lines[index + 1]):
                starts.append((index, index + 2, "Device not listed", lines[index + 1]))
        devices = []
        for position, (start, section_start, line_device, number) in enumerate(starts):
            section = lines[section_start:starts[position + 1][0] if position + 1 < len(starts) else len(lines)]
            for index, line in enumerate(section):
                payment = re.fullmatch(r"Payment\s+(\d+)\s+of\s+(\d+)\s+\((\$[\d,]+\.\d{2})\s+remaining\)", line, re.I)
                if not payment:
                    continue
                device = re.sub(r"\s+" + MONEY + r"$", "", section[index - 1]).strip() if index else line_device
                if "(" in device and ")" not in device:
                    device = line_device
                agreement = re.fullmatch(r"Agreement\s+(\d+)", section[index + 1]) if index + 1 < len(section) else None
                normalized = re.sub(r"[^a-z0-9]+", "", device.lower())
                device_key = hashlib.sha256(agreement[1].encode()).hexdigest()[:16] if agreement else f"{number}|{normalized}"
                devices.append({"key": device_key, "number": number, "device": device,
                                "remainingBalance": cents(payment[3]) / 100,
                                "paymentNumber": int(payment[1]), "paymentTotal": int(payment[2])})
        months.append({"month": bill_date.strftime("%Y-%m"), "fileName": path.name, "devices": devices})
    return {"months": months, "latestMonth": months[-1]["month"] if months else ""}


if __name__ == "__main__":
    import json
    print(json.dumps(latest_bill_report(), indent=2))

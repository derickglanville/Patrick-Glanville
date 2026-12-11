"""Email reminders before discounts shown on the latest local Verizon bill end."""

import argparse
import json
import os
import smtplib
import sys
from datetime import date, datetime
from email.mime.text import MIMEText
from pathlib import Path
from typing import Dict, List

try:
    from zoneinfo import ZoneInfo
except ImportError:
    ZoneInfo = None


PROJECT_ROOT = Path(__file__).resolve().parent.parent
EMAIL_FOLDER = PROJECT_ROOT / "Email"
SCRIPTS_FOLDER = PROJECT_ROOT / "Scripts"
CHECKPOINT_PATH = EMAIL_FOLDER / "verizon-discount-sms-state.json"
EMAIL_RECIPIENT = os.environ.get("VERIZON_DISCOUNT_REMINDER_EMAIL_TO", "dglanville@gmail.com").strip()
EXPIRY_REMINDER_DAYS = (30, 14, 7, 1)
PAPER_FREE_CHECK_DAY = 1
NY_TZ = ZoneInfo("America/New_York") if ZoneInfo else datetime.now().astimezone().tzinfo

sys.path.insert(0, str(SCRIPTS_FOLDER))
from send_daily_email import resolve_mail_credentials  # noqa: E402
from verizon_bill_review import latest_bill_report  # noqa: E402


def now_ny() -> datetime:
    return datetime.now(NY_TZ)


def load_checkpoint() -> Dict:
    try:
        return json.loads(CHECKPOINT_PATH.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def save_checkpoint(checkpoint: Dict) -> None:
    CHECKPOINT_PATH.write_text(json.dumps(checkpoint, indent=2), encoding="utf-8")


def reminder_messages(today: date, report=None) -> List[str]:
    report = report if report is not None else latest_bill_report()
    messages: List[str] = []
    for discount in report.get("discounts", []):
        if not discount.get("expires"):
            continue
        expiry = date.fromisoformat(discount["expires"])
        days_remaining = (expiry - today).days
        if days_remaining in EXPIRY_REMINDER_DAYS:
            suffix = "day" if days_remaining == 1 else "days"
            amount = float(discount.get("monthlySavings") or 0)
            projected = float(report.get("total") or 0) + amount
            messages.append(
                f"Verizon discount reminder: {discount['name']} saves ${amount:,.2f} per month "
                f"on {report.get('fileName', 'the latest statement')} and ends in {days_remaining} {suffix} "
                f"({expiry.strftime('%B %d, %Y')}). Contact Verizon now to renew it or apply for a "
                f"replacement discount. If it ends and other charges stay the same, a "
                f"${float(report.get('total') or 0):,.2f} bill could rise to ${projected:,.2f}. "
                "Confirm the new offer and effective date in writing."
            )
    if today.day == PAPER_FREE_CHECK_DAY:
        autopay = next((item for item in report.get("discounts", []) if item.get("name") == "Auto Pay and paper-free"), None)
        if autopay:
            messages.append(f"Verizon monthly check: the latest bill shows ${float(autopay['monthlySavings']):,.2f} in Auto Pay and paper-free discounts across {autopay['lines']} lines. Confirm the discount remains on the new bill. Review any expiring promotional discounts and ask Verizon about renewal or replacement offers.")
    return messages


def send_email(message_text: str) -> None:
    sender_email, app_password = resolve_mail_credentials()
    if not app_password:
        raise RuntimeError("Gmail app password is not configured for email delivery.")
    message = MIMEText(message_text, "plain", "utf-8")
    message["From"] = sender_email
    message["To"] = EMAIL_RECIPIENT
    message["Subject"] = "Verizon discount reminder"
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(sender_email, app_password)
        server.sendmail(sender_email, [EMAIL_RECIPIENT], message.as_string())


def run_once(today: date, dry_run: bool = False) -> int:
    checkpoint = load_checkpoint()
    for message_text in reminder_messages(today):
        reminder_key = f"email:{today.isoformat()}:{message_text}"
        if checkpoint.get(reminder_key):
            continue
        print(message_text)
        if dry_run:
            continue
        send_email(message_text)
        checkpoint[reminder_key] = now_ny().isoformat()
    if not dry_run:
        save_checkpoint(checkpoint)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Send Verizon discount reminder emails when due.")
    parser.add_argument("--dry-run", action="store_true", help="Show due reminders without sending an email.")
    parser.add_argument("--date", help="Use YYYY-MM-DD for a deterministic local test.")
    args = parser.parse_args()
    today = date.fromisoformat(args.date) if args.date else now_ny().date()
    return run_once(today, dry_run=args.dry_run)


if __name__ == "__main__":
    raise SystemExit(main())

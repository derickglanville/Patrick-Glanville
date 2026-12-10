"""Send Admin Notes reminders by Gmail before their due dates."""

import argparse
import json
import os
import smtplib
import sys
from datetime import date, datetime, timedelta
from email.mime.text import MIMEText
from pathlib import Path
from typing import Dict, Iterable, List

try:
    from zoneinfo import ZoneInfo
except ImportError:
    ZoneInfo = None


PROJECT_ROOT = Path(__file__).resolve().parent.parent
EMAIL_FOLDER = PROJECT_ROOT / "Email"
SCRIPTS_FOLDER = PROJECT_ROOT / "Scripts"
CHECKPOINT_PATH = EMAIL_FOLDER / "admin-notes-reminders-sms-state.json"
EMAIL_RECIPIENT = os.environ.get("ADMIN_NOTES_REMINDER_EMAIL_TO", "dglanville@gmail.com").strip()
NY_TZ = ZoneInfo("America/New_York") if ZoneInfo else datetime.now().astimezone().tzinfo

sys.path.insert(0, str(SCRIPTS_FOLDER))
from firestore_report_data import fetch_tracker_state  # noqa: E402
from send_daily_email import resolve_mail_credentials  # noqa: E402


def now_ny() -> datetime:
    return datetime.now(NY_TZ)


def load_checkpoint() -> Dict:
    try:
        return json.loads(CHECKPOINT_PATH.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def save_checkpoint(checkpoint: Dict) -> None:
    CHECKPOINT_PATH.write_text(json.dumps(checkpoint, indent=2), encoding="utf-8")


def open_dated_entries(entries: Iterable[Dict]) -> List[Dict]:
    result = []
    for entry in entries:
        if not isinstance(entry, dict):
            continue
        if str(entry.get("status") or "Open").strip().lower() in {"done", "closed", "completed"}:
            continue
        try:
            due = date.fromisoformat(str(entry.get("dueDate") or "").strip())
        except ValueError:
            continue
        result.append((due, entry))
    return sorted(result, key=lambda pair: (pair[0], str(pair[1].get("title") or "").lower()))


def due_today_entries(entries: Iterable[Dict], today: date) -> List[Dict]:
    return [entry for due, entry in open_dated_entries(entries) if due == today]


def email_send_date(due: date, advance_days: int = 1) -> date:
    send_on = due - timedelta(days=advance_days)
    while send_on.weekday() >= 5:
        send_on -= timedelta(days=1)
    return send_on


def due_email_entries(entries: Iterable[Dict], today: date) -> List[Dict]:
    # A missed weekday run catches up before the due date. Never send on weekends.
    if today.weekday() >= 5:
        return []
    return [entry for due, entry in open_dated_entries(entries)
            if email_send_date(due, int(entry.get("emailAdvanceDays") or 1)) <= today <= due]


def build_sms(entries: List[Dict], today: date) -> str:
    lines = [f"3G Notes reminder {today.strftime('%m/%d/%Y')}: {len(entries)} follow-up(s) due today."]
    for entry in entries:
        title = str(entry.get("title") or "Untitled note").strip()
        reminder = str(entry.get("reminder") or entry.get("objective") or "Open Notes & Reminders for details.").strip()
        lines.append(f"- {title}: {reminder}")
    return "\n".join(lines)[:1500]


def build_email(entries: List[Dict]) -> str:
    lines = [f"3G Notes & Reminders — {len(entries)} upcoming follow-up(s)", ""]
    for entry in entries:
        due = date.fromisoformat(str(entry["dueDate"]).strip())
        title = str(entry.get("title") or "Untitled note").strip()
        action = str(entry.get("reminder") or entry.get("objective") or "Review in Notes & Reminders.").strip()
        days = int(entry.get("emailAdvanceDays") or 1)
        lines.extend([f"{title} — due {due.strftime('%A, %B %d, %Y')}",
                      f"Status: {str(entry.get('status') or 'Open').strip()}",
                      f"Next action: {action}",
                      f"Reminder: {days} day{'s' if days != 1 else ''} before due; preceding Friday if that falls on a weekend.", ""])
    return "\n".join(lines)


def send_mail(message_text: str, recipient: str, subject: str) -> None:
    sender_email, app_password = resolve_mail_credentials()
    if not app_password:
        raise RuntimeError("Gmail app password is not configured for reminder delivery.")
    message = MIMEText(message_text, "plain", "utf-8")
    message["From"] = sender_email
    message["To"] = recipient
    message["Subject"] = subject
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=30) as server:
        server.login(sender_email, app_password)
        server.sendmail(sender_email, [recipient], message.as_string())


def send_email(message_text: str) -> None:
    send_mail(message_text, EMAIL_RECIPIENT, "Upcoming 3G Notes & Reminders")


def homesite_entries(state: Dict) -> List[Dict]:
    plans = state.get("insurancePlans")
    if plans is None:
        # The Admin app seeds this payment plan locally; cover it until the first Firebase save.
        records = [{"id": "homesite-2026-12", "date": "2026-12-14", "amount": 918.28, "status": "Planned"}]
        records += [{"id": f"homesite-2027-{month:02d}", "date": f"2027-{month:02d}-14", "amount": 311.08, "status": "Planned"}
                    for month in range(1, 10)]
    else:
        records = ((plans.get("homesite") or {}).get("records") or []) if isinstance(plans, dict) else []
    entries = []
    for record in records:
        if not isinstance(record, dict) or str(record.get("status") or "").lower() != "planned":
            continue
        try:
            due = date.fromisoformat(str(record.get("date") or ""))
            amount = float(record.get("amount") or 0)
        except (ValueError, TypeError):
            continue
        if amount <= 0:
            continue
        entries.append({"id": f"homesite:{record.get('id') or due.isoformat()}",
                        "title": "Homesite home insurance payment",
                        "dueDate": due.isoformat(), "status": "Open", "emailAdvanceDays": 3,
                        "reminder": f"Pay ${amount:,.2f} for Homesite home insurance (through GEICO)."})
    return entries


def yorktown_tax_entries(state: Dict) -> List[Dict]:
    records = state.get("yorktownTaxes")
    if records is None:
        # Match the Admin app's initial unpaid tax records until its first Firebase save.
        records = [
            {"id": "school-2026-jan", "type": "school", "description": "School tax 2026", "amount": 4275.12, "dueDate": "2027-01-31", "paidDate": ""},
            {"id": "property-2027", "type": "property", "description": "Property tax 2027", "amount": 5033.12, "dueDate": "2027-04-30", "paidDate": ""},
        ]
    entries = []
    for record in records if isinstance(records, list) else []:
        if not isinstance(record, dict) or str(record.get("paidDate") or "").strip():
            continue
        try:
            due = date.fromisoformat(str(record.get("dueDate") or "").strip())
            amount = float(record.get("amount") or 0)
        except (ValueError, TypeError):
            continue
        if amount <= 0:
            continue
        description = str(record.get("description") or "Yorktown tax").strip()
        entries.append({"id": f"yorktown-tax:{record.get('id') or due.isoformat()}",
                        "title": description, "dueDate": due.isoformat(),
                        "status": "Open", "emailAdvanceDays": 7,
                        "reminder": f"Pay ${amount:,.2f} for {description}. Review Yorktown Taxes in Admin."})
    return entries


def load_entries(state_file: str = "") -> List[Dict]:
    if state_file:
        payload = json.loads(Path(state_file).read_text(encoding="utf-8"))
        state = payload.get("state", payload)
    else:
        payload = fetch_tracker_state("admin-glanville")
        state = payload.get("state") or {}
    return (state.get("adminNotesReminders") or []) + homesite_entries(state) + yorktown_tax_entries(state)


def reminder_key(channel: str, entry: Dict) -> str:
    return f"{channel}:{str(entry.get('dueDate') or '').strip()}:{entry.get('id') or entry.get('title') or 'untitled'}"


def run_once(today: date, dry_run: bool = False, state_file: str = "") -> int:
    entries = load_entries(state_file)
    checkpoint = load_checkpoint()
    failures = []
    pending_email = [entry for entry in due_email_entries(entries, today)
                     if not checkpoint.get(reminder_key("email", entry))]
    if pending_email:
        message = build_email(pending_email)
        print(message)
        if dry_run:
            print("Dry run: Gmail reminder was not sent.")
        else:
            try:
                send_email(message)
                for entry in pending_email:
                    checkpoint[reminder_key("email", entry)] = now_ny().isoformat()
                save_checkpoint(checkpoint)
                print(f"Gmail reminder sent to {EMAIL_RECIPIENT}.")
            except Exception as error:
                failures.append(f"Gmail reminder failed: {error}")
    else:
        print("No new early Gmail reminders are due today.")

    print("Verizon email-to-text has ended; Gmail is the only reminder channel.")
    for failure in failures:
        print(failure, file=sys.stderr)
    return 1 if failures else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Send Gmail reminders for Admin Notes & Reminders.")
    parser.add_argument("--dry-run", action="store_true", help="Show reminders without sending anything.")
    parser.add_argument("--date", help="Use YYYY-MM-DD for a deterministic local test.")
    parser.add_argument("--state-file", help="Read a JSON state file instead of Firebase; intended for local verification.")
    args = parser.parse_args()
    today = date.fromisoformat(args.date) if args.date else now_ny().date()
    return run_once(today, dry_run=args.dry_run, state_file=args.state_file or "")


if __name__ == "__main__":
    raise SystemExit(main())

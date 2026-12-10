"""Verify Gmail timing and deduplication without sending mail."""

import json
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from Email import admin_notes_reminders_sms as reminders


class AdminNotesNotificationTests(unittest.TestCase):
    def test_yorktown_taxes_remind_one_week_early_and_skip_paid(self):
        entries = reminders.yorktown_tax_entries({})
        self.assertEqual(len(entries), 2)
        self.assertEqual([entry["title"] for entry in reminders.due_email_entries(entries, date(2027, 1, 22))], ["School tax 2026"])
        self.assertEqual([entry["title"] for entry in reminders.due_email_entries(entries, date(2027, 4, 23))], ["Property tax 2027"])
        state = {"yorktownTaxes": [
            {"id": "paid", "description": "School tax 2026", "amount": 4275.12, "dueDate": "2027-01-31", "paidDate": "2027-01-20"},
            {"id": "future", "description": "Property tax 2028", "amount": 5200, "dueDate": "2028-04-30", "paidDate": ""},
        ]}
        self.assertEqual([entry["title"] for entry in reminders.yorktown_tax_entries(state)], ["Property tax 2028"])

    def test_homesite_reminders_use_three_days_and_skip_paid_payments(self):
        entries = reminders.homesite_entries({})
        self.assertEqual(len(entries), 10)
        self.assertEqual([entry["dueDate"] for entry in reminders.due_email_entries(entries, date(2026, 12, 11))], ["2026-12-14"])
        self.assertEqual([entry["dueDate"] for entry in reminders.due_email_entries(entries, date(2027, 1, 11))], ["2027-01-14"])
        state = {"insurancePlans": {"homesite": {"records": [
            {"id": "paid", "date": "2026-12-14", "amount": 918.28, "status": "Paid"},
            {"id": "skip", "date": "2027-10-14", "amount": 0, "status": "No payment due"},
        ]}}}
        self.assertEqual(reminders.homesite_entries(state), [])

    def test_early_email_moves_weekends_to_friday(self):
        self.assertEqual(reminders.email_send_date(date(2026, 11, 14)), date(2026, 11, 13))
        self.assertEqual(reminders.email_send_date(date(2026, 11, 15)), date(2026, 11, 13))
        self.assertEqual(reminders.email_send_date(date(2026, 11, 16)), date(2026, 11, 13))
        self.assertEqual(reminders.email_send_date(date(2026, 11, 17)), date(2026, 11, 16))
        self.assertEqual(reminders.email_send_date(date(2026, 11, 18)), date(2026, 11, 17))
        self.assertEqual(reminders.email_send_date(date(2026, 11, 19)), date(2026, 11, 18))

    def test_email_is_sent_once_and_no_due_day_message_is_sent(self):
        with tempfile.TemporaryDirectory() as folder:
            source = Path(folder) / "state.json"
            checkpoint = Path(folder) / "checkpoint.json"
            entry = {"id": "one", "title": "Follow up", "dueDate": "2026-11-16", "status": "Open"}
            closed = {"id": "closed", "title": "Finished", "dueDate": "2026-11-16", "status": "Completed"}
            source.write_text(json.dumps({"state": {"adminNotesReminders": [entry, closed]}}), encoding="utf-8")
            emails = []
            with patch.object(reminders, "CHECKPOINT_PATH", checkpoint), \
                    patch.object(reminders, "send_email", side_effect=emails.append):
                self.assertEqual(reminders.run_once(date(2026, 11, 13), state_file=str(source)), 0)
                self.assertEqual(reminders.run_once(date(2026, 11, 13), state_file=str(source)), 0)
                self.assertEqual(len(emails), 1)
                self.assertEqual(reminders.run_once(date(2026, 11, 16), state_file=str(source)), 0)
                self.assertEqual(reminders.run_once(date(2026, 11, 16), state_file=str(source)), 0)
                self.assertEqual(len(emails), 1)
                entry["dueDate"] = "2027-03-31"
                source.write_text(json.dumps({"state": {"adminNotesReminders": [entry]}}), encoding="utf-8")
                self.assertEqual(reminders.run_once(date(2027, 3, 31), state_file=str(source)), 0)
                self.assertEqual(len(emails), 2)


if __name__ == "__main__":
    unittest.main()

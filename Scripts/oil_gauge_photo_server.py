"""Local-only photo reader for the Home Heating Oil dialog.

Run with ``python Scripts/oil_gauge_photo_server.py``. The OpenAI key stays in
this process; the browser receives only the suggested percentage and reason.
"""

import json
import os
import re
import subprocess
import sys
import tempfile
from collections import Counter
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from datetime import datetime
from urllib.parse import parse_qs, urlparse

from oil_tank_folder_sync import read_gauge
from verizon_bill_review import bill_report, latest_bill_report, device_history_report


HOST = "127.0.0.1"
PORT = 8765
MAX_BYTES = 12 * 1024 * 1024
IMAGE_TYPES = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}
ALLOWED_ORIGINS = {"null", "http://127.0.0.1:5000", "http://localhost:5000", "https://derickglanville.github.io"}
SPENDING_WORKBOOK = Path(__file__).resolve().parent.parent / "Spending Data" / "Budget-New.xlsx"
CHECKING_WORKBOOK = SPENDING_WORKBOOK.with_name("CheckingTransactions.xlsx")


def spending_category(description):
    name = description.upper()
    if "ONLINE TRANSFER" in name or "TRANSFER TO GLANVILLE" in name or "WAY2SAVE" in name:
        return "Own-account transfer", "transfer"
    card_payment = ("BANK OF AMERICA PAYMENT", "AMERICAN EXPRESS ACH", "SYF PAYMNT", "CHASE CREDIT CRD EPAY", "APPLECARD GSBANK PAYMENT", "KEY BANK PAYMENT", "CITI CARD ONLINE PAYMENT", "CAPITAL ONE ONLINE PMT", "BEST BUY PAYMENT", "BARCLAYCARD US CREDITCARD", "CITIZENSBANK NA CARD PYMT", "GREENSKY WEB PAY", "WELLS FARGO CREDIT", "QUICKSILVER")
    if any(label in name for label in card_payment):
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


def merged_spending_rows():
    from openpyxl import load_workbook
    if not SPENDING_WORKBOOK.is_file():
        raise FileNotFoundError("Spending Data/Budget-New.xlsx was not found on this computer.")
    workbook = load_workbook(SPENDING_WORKBOOK, read_only=True, data_only=True)
    try:
        rows = []
        months = set()
        for sheet_row, values in enumerate(workbook["Wells Fargo"].iter_rows(min_row=4, values_only=True), start=4):
            date, description, deposit, deduct, balance = values[1:6]
            if not isinstance(date, datetime) or not description:
                continue
            signed = round(float(deposit or 0) - float(deduct or 0), 2)
            if not signed:
                continue
            stamp = date.strftime("%Y-%m-%d")
            months.add(stamp[:7])
            rows.append({"date": stamp, "description": str(description)[:180], "signed": signed,
                         "balance": round(float(balance), 2) if isinstance(balance, (int, float)) else None,
                         "sheetRow": sheet_row})
    finally:
        workbook.close()
    if CHECKING_WORKBOOK.is_file():
        counts = Counter((row["date"], row["signed"]) for row in rows)
        seen = Counter()
        checking = load_workbook(CHECKING_WORKBOOK, read_only=True, data_only=True)
        try:
            for sheet_row, values in enumerate(checking["Wells Fargo"].iter_rows(min_row=2, max_col=7, values_only=True), start=2):
                date, description, deposit, deduct, _check, status, _source = values
                if not isinstance(date, datetime) or not description or str(status).strip().lower() != "posted":
                    continue
                signed = round(float(deposit or 0) - float(deduct or 0), 2)
                stamp = date.strftime("%Y-%m-%d")
                key = stamp, signed
                seen[key] += 1
                if not signed or seen[key] <= counts[key]:
                    continue
                months.add(stamp[:7])
                rows.append({"date": stamp, "description": str(description)[:180], "signed": signed,
                             "balance": None, "sheetRow": -(100000 + sheet_row)})
        finally:
            checking.close()
    ordered = sorted(rows, key=lambda row: (row["date"], -row["sheetRow"]))
    anchors = [index for index, row in enumerate(ordered) if row["balance"] is not None]
    if anchors:
        anchor_index = anchors[-1]
        running = round(ordered[anchor_index]["balance"] * 100)
        ordered[anchor_index]["balanceAnchor"] = True
        for row in ordered[anchor_index + 1:]:
            running += round(row["signed"] * 100)
            row["confirmedRunningBalance"] = running / 100
    rows.sort(key=lambda row: (row["date"], row["sheetRow"]), reverse=True)
    return rows, sorted(months, reverse=True)


def spending_data(month):
    rows, months = merged_spending_rows()
    transactions = []
    for row in rows:
        if row["date"][:7] != month:
            continue
        signed = row["signed"]
        description = row["description"]
        category, kind = spending_category(description) if signed < 0 else ("Own-account transfer" if "ONLINE TRANSFER" in description.upper() else "Deposit / other", "deposit")
        transactions.append({"date": row["date"], "description": description[:140],
                             "deposit": signed if signed > 0 else None,
                             "deduct": -signed if signed < 0 else None,
                             "amount": -signed if signed < 0 else 0,
                             "confirmedRunningBalance": row.get("confirmedRunningBalance", row["balance"]),
                             "balanceAnchor": row.get("balanceAnchor", False),
                             "category": category, "kind": kind})
    updated = max(SPENDING_WORKBOOK.stat().st_mtime, CHECKING_WORKBOOK.stat().st_mtime if CHECKING_WORKBOOK.is_file() else 0)
    return {"month": month, "months": months, "transactions": transactions,
            "source": "Budget-New.xlsx · Wells Fargo activity" + (" + CheckingTransactions.xlsx posted" if CHECKING_WORKBOOK.is_file() else ""),
            "updatedAt": datetime.fromtimestamp(updated).isoformat(timespec="minutes")}


def spending_search(query):
    words = [word.casefold().rstrip("s") if len(word) > 4 else word.casefold() for word in query.split()]
    if not words:
        return {"query": query, "transactions": []}
    rows, _months = merged_spending_rows()
    matches = []
    for row in rows:
        if not all(word in row["description"].casefold() for word in words):
            continue
        signed = row["signed"]
        matches.append({"date": row["date"], "description": row["description"],
                        "deposit": signed if signed > 0 else None, "deduct": -signed if signed < 0 else None,
                        "balance": row.get("confirmedRunningBalance", row["balance"]), "sheetRow": row["sheetRow"]})
    return {"query": query, "transactions": matches}


class Handler(BaseHTTPRequestHandler):
    def _headers(self, status, content_type="application/json"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        origin = self.headers.get("Origin", "null")
        if origin in ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def _json(self, status, payload):
        self._headers(status)
        self.wfile.write(json.dumps(payload).encode("utf-8"))

    def do_OPTIONS(self):
        self._headers(204)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/verizon-device-history":
            if self.headers.get("Origin", "null") not in ALLOWED_ORIGINS:
                self._json(403, {"error": "This page is not allowed to read local bills."})
                return
            try:
                self._json(200, device_history_report())
            except FileNotFoundError as error:
                self._json(404, {"error": str(error)})
            except Exception as error:
                self._json(500, {"error": f"Could not read Verizon device history: {error}"})
            return
        if parsed.path in {"/verizon-bill/latest", "/verizon-bill"}:
            if self.headers.get("Origin", "null") not in ALLOWED_ORIGINS:
                self._json(403, {"error": "This page is not allowed to read local bills."})
                return
            month = parse_qs(parsed.query).get("month", [""])[0]
            if parsed.path == "/verizon-bill" and not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", month):
                self._json(400, {"error": "Provide a bill month as YYYY-MM."})
                return
            try:
                self._json(200, bill_report(month) if month else latest_bill_report())
            except FileNotFoundError as error:
                self._json(404, {"error": str(error)})
            except Exception as error:
                self._json(500, {"error": f"Could not analyze the latest Verizon PDF: {error}"})
            return
        if parsed.path == "/spending-search":
            query = parse_qs(parsed.query).get("q", [""])[0].strip()
            if len(query) < 2 or len(query) > 80:
                self._json(400, {"error": "Enter 2 to 80 characters to search."})
                return
            try:
                self._json(200, spending_search(query))
            except FileNotFoundError as error:
                self._json(404, {"error": str(error)})
            except Exception:
                self._json(500, {"error": "Could not search the spending workbook."})
            return
        if parsed.path == "/spending":
            month = parse_qs(parsed.query).get("month", [""])[0]
            if len(month) != 7 or month[4] != "-" or not month[:4].isdigit() or not month[5:].isdigit() or not 1 <= int(month[5:]) <= 12:
                self._json(400, {"error": "Provide a month as YYYY-MM."})
                return
            try:
                self._json(200, spending_data(month))
            except (FileNotFoundError, KeyError) as error:
                self._json(404, {"error": str(error)})
            except Exception:
                self._json(500, {"error": "Could not read the spending workbook."})
            return
        if parsed.path != "/health":
            self._json(404, {"error": "Not found"})
            return
        self._json(200, {"ready": bool(os.environ.get("OPENAI_API_KEY"))})

    def do_POST(self):
        if self.path == "/checking-csv-sync":
            if self.headers.get("Origin", "null") not in {"null", "http://127.0.0.1:5000", "http://localhost:5000"}:
                self._json(403, {"error": "Bank CSV import is available only on the home computer."})
                return
            try:
                result = subprocess.run([sys.executable, str(Path(__file__).with_name("process_checking_csv.py")), "--force"],
                                        capture_output=True, text=True, timeout=240, check=False)
                if result.returncode:
                    self._json(500, {"error": (result.stderr or result.stdout or "Checking CSV import failed.").strip()[-600:]})
                else:
                    self._json(200, {"message": (result.stdout or "Checking CSV import complete.").strip()[-600:]})
            except subprocess.TimeoutExpired:
                self._json(504, {"error": "Checking CSV import timed out; try again."})
            return
        if self.path == "/spending-sync":
            if self.headers.get("Origin", "null") not in {"null", "http://127.0.0.1:5000", "http://localhost:5000"}:
                self._json(403, {"error": "Sync is available only on the home computer."})
                return
            try:
                imported = subprocess.run([sys.executable, str(Path(__file__).with_name("import_latest_budget_download.py"))],
                                          capture_output=True, text=True, timeout=90, check=False)
                if imported.returncode:
                    self._json(500, {"error": (imported.stderr or imported.stdout or "Budget download import failed.").strip()[-500:]})
                    return
                result = subprocess.run([sys.executable, str(Path(__file__).with_name("sync_spending_to_firebase.py")), "--if-changed"],
                                        capture_output=True, text=True, timeout=180, check=False)
                if result.returncode:
                    self._json(500, {"error": (result.stderr or result.stdout or "Workbook sync failed.").strip()[-500:]})
                else:
                    self._json(200, {"message": ((imported.stdout or "").strip() + " " + (result.stdout or "Wells Fargo sync complete.").strip()).strip()[-500:]})
            except subprocess.TimeoutExpired:
                self._json(504, {"error": "Workbook sync timed out; try again."})
            return
        if self.path == "/bill-ai":
            if self.headers.get("Origin", "null") not in ALLOWED_ORIGINS:
                self._json(403, {"error": "This page is not allowed to request bill analysis."})
                return
            size = int(self.headers.get("Content-Length", "0") or "0")
            if self.headers.get("Content-Type", "").split(";", 1)[0].lower() != "application/json" or not 0 < size <= 85000:
                self._json(400, {"error": "Send a compact bill question as JSON."})
                return
            if not os.environ.get("OPENAI_API_KEY"):
                self._json(503, {"error": "OPENAI_API_KEY is not configured on this computer."})
                return
            try:
                from bill_ai_worker import answer_question
                from openai import OpenAI
                payload = json.loads(self.rfile.read(size))
                result = answer_question(OpenAI(), payload)
                self._json(200, {"answer": result})
            except ValueError as error:
                self._json(400, {"error": str(error)})
            except Exception:
                self._json(502, {"error": "The AI service is unavailable. Please try again."})
            return
        if self.path != "/read-gauge":
            self._json(404, {"error": "Not found"})
            return
        if not os.environ.get("OPENAI_API_KEY"):
            self._json(503, {"error": "OPENAI_API_KEY is not configured on this computer."})
            return
        kind = self.headers.get("Content-Type", "").split(";", 1)[0].lower()
        size = int(self.headers.get("Content-Length", "0") or "0")
        if kind not in IMAGE_TYPES or size < 1 or size > MAX_BYTES:
            self._json(400, {"error": "Choose a JPEG, PNG, or WebP photo under 12 MB."})
            return
        body = self.rfile.read(size)
        path = None
        try:
            with tempfile.NamedTemporaryFile(suffix=IMAGE_TYPES[kind], delete=False) as photo:
                photo.write(body)
                path = Path(photo.name)
            percent, explanation = read_gauge(path, allow_medium=True)
            self._json(200, {"percent": percent, "explanation": explanation})
        except (ValueError, RuntimeError) as error:
            self._json(422, {"error": str(error)})
        except Exception:
            self._json(502, {"error": "The automatic reader is unavailable. Use manual markings."})
        finally:
            if path:
                path.unlink(missing_ok=True)


if __name__ == "__main__":
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()

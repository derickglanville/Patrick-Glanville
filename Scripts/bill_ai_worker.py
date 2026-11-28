"""Answer encrypted Admin bill questions while the home computer is running.

Run with: python Scripts/bill_ai_worker.py
Only a compact bill summary is sent to OpenAI. Raw Wells Fargo rows are never
included. The OpenAI key and encryption key remain on this computer.
"""

import base64
import json
import os
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from openai import OpenAI

BASE = "https://firestore.googleapis.com/v1/projects/glanville-issue-tracker/databases/(default)/documents/tracker_state"
REQUEST_ID = "admin-glanville-budget-ai-request"
RESPONSE_ID = "admin-glanville-budget-ai-response"
KEY_FILE = Path(__file__).resolve().parent.parent / "Spending Data" / ".spending-sync-key"


def read_doc(document_id):
    try:
        with urlopen(f"{BASE}/{document_id}", timeout=20) as response:
            fields = json.load(response).get("fields", {})
        return {name: item.get("stringValue", "") for name, item in fields.items()}
    except HTTPError as error:
        if error.code == 404:
            return {}
        raise


def write_doc(document_id, values):
    fields = {name: {"stringValue": str(value)} for name, value in values.items()}
    request = Request(f"{BASE}/{document_id}", data=json.dumps({"fields": fields}).encode(),
                      headers={"Content-Type": "application/json"}, method="PATCH")
    with urlopen(request, timeout=30) as response:
        if response.status != 200:
            raise RuntimeError(f"Firebase returned HTTP {response.status}")


def decrypt(doc, key, document_id):
    nonce = base64.b64decode(doc["nonce"], validate=True)
    data = base64.b64decode(doc["ciphertext"], validate=True)
    return json.loads(AESGCM(key).decrypt(nonce, data, document_id.encode()))


def encrypt(data, key, document_id):
    nonce = os.urandom(12)
    ciphertext = AESGCM(key).encrypt(nonce, json.dumps(data).encode(), document_id.encode())
    return {"nonce": base64.b64encode(nonce).decode(), "ciphertext": base64.b64encode(ciphertext).decode()}


def answer_question(client, payload):
    question = str(payload.get("question", ""))[:700]
    summary = payload.get("summary", {})
    if not question or not isinstance(summary, dict) or len(json.dumps(summary)) > 80000:
        raise ValueError("The bill question or summary is invalid.")
    guidance = (
        "You are a careful budget analyst. Answer the user's question using ONLY the supplied saved Admin bill figures. "
        "The goal is monthly credit-card payments at or below 20% of Monthly Budget Fund (MBF); do not compare total balances to that goal. "
        "Identify card payments using Credit Card and Merchant Card types, including hidden bills. "
        "If a saved month lacks a bill, do not infer that it was paid off. APR-based monthly interest (balance × APR / 1200) is only an estimate. "
        "Do not call bills redundant solely because their names resemble each other; suggest what to verify. "
        "For payoff plans, preserve minimum payments and distinguish current monthly affordability from hypothetical extra payments. "
        "Show the amounts and arithmetic behind key conclusions. Be concise and indicate when data is missing. "
        "Do not claim to have seen Wells Fargo transactions. The supplied data contains no raw bank rows. "
        "For general debt guidance, see https://www.consumerfinance.gov/data-research/credit-card-data/know-you-owe-credit-cards/ and "
        "https://www.consumerfinance.gov/archive/blog/how-reduce-your-debt/."
    )
    response = client.responses.create(model=os.environ.get("BILL_AI_MODEL", "gpt-5.4-mini"), store=False,
        input=[{"role": "system", "content": guidance},
               {"role": "user", "content": f"Question: {question}\nSaved bill summary JSON: {json.dumps(summary, separators=(',', ':'))}"}])
    return response.output_text.strip()[:12000]


def main():
    if not os.environ.get("OPENAI_API_KEY"):
        raise SystemExit("OPENAI_API_KEY is required on the home computer.")
    if not KEY_FILE.is_file():
        raise SystemExit("The private Spending Data/.spending-sync-key file is missing.")
    key = base64.b64decode(KEY_FILE.read_text(encoding="ascii").strip(), validate=True)
    if len(key) != 32:
        raise SystemExit("The spending sync key is invalid.")
    client = OpenAI()
    print("Bill AI worker running. Questions are encrypted in Firebase; only bill summaries go to OpenAI.", flush=True)
    seen = ""
    while True:
        try:
            request = read_doc(REQUEST_ID)
            request_id = request.get("id", "")
            if request_id and request_id != seen:
                prior = read_doc(RESPONSE_ID)
                if prior.get("id") == request_id:
                    seen = request_id
                else:
                    payload = decrypt(request, key, REQUEST_ID)
                    if payload.get("id") != request_id:
                        raise ValueError("Question ID did not match encrypted payload.")
                    try:
                        result = {"id": request_id, "answer": answer_question(client, payload)}
                    except Exception as error:
                        result = {"id": request_id, "error": f"The AI request failed: {type(error).__name__}. Please try again."}
                    write_doc(RESPONSE_ID, {**encrypt(result, key, RESPONSE_ID), "id": request_id})
                    seen = request_id
        except (HTTPError, URLError, ValueError, KeyError) as error:
            print(f"Bill AI worker retrying after {type(error).__name__}", flush=True)
        time.sleep(3)


if __name__ == "__main__":
    main()

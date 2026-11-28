"use strict";

// The browser sends only compact bill figures. The request and answer are
// encrypted before entering the shared Firebase request queue.
(() => {
  const dialog = document.querySelector("#adminBillAiDialog");
  const form = document.querySelector("#adminBillAiForm");
  const status = document.querySelector("#adminBillAiStatus");
  const answer = document.querySelector("#adminBillAiAnswer");
  const question = document.querySelector("#adminBillAiQuestion");
  const keyInput = document.querySelector("#adminBillAiKey");
  const queueId = "admin-glanville-budget-ai-request";
  const replyId = "admin-glanville-budget-ai-response";
  const build = "2026-11-28-004";
  const money = value => {
    const number = Number(String(value ?? 0).replace(/[$,%]/g, ""));
    return Number.isFinite(number) ? Math.max(0, number) : 0;
  };
  const base64 = bytes => btoa(String.fromCharCode(...bytes));
  const unbase64 = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  function billSummary() {
    const currentMonth = String(state.billMonth || new Date().toISOString().slice(0, 7));
    const savedMonths = Object.keys(state.monthlyBudgets || {}).filter(month => month <= currentMonth).sort().slice(-6);
    if (!savedMonths.includes(currentMonth)) savedMonths.push(currentMonth);
    const months = savedMonths.map(month => {
      const saved = state.monthlyBudgets?.[month];
      const bills = month === currentMonth ? (state.bills || []) : (saved?.bills || []);
      return { month, monthlyBudgetFund: money(month === currentMonth ? state.monthlyBudgetFund : saved?.monthlyBudgetFund),
        bills: bills.slice(0, 100).map(bill => ({
          name: String(bill.name || "").slice(0, 70), type: String(bill.type || "").slice(0, 30),
          balance: money(bill.currentBalance), apr: money(bill.apr),
          dueAmount: money(bill.amount), paidAmount: money(bill.paidAmount),
          status: String(bill.status || "").slice(0, 16), hidden: Boolean(bill.hidden)
        })) };
    });
    return { goal: "Monthly credit-card payments should be at most 20% of the Monthly Budget Fund; compare payment amounts, not balances.", months };
  }

  async function cryptoKey() {
    const encoded = keyInput.value.trim() || sessionStorage.getItem("admin-spending-sync-key") || localStorage.getItem("admin-spending-sync-key") || "";
    let bytes;
    try { bytes = unbase64(encoded); } catch { bytes = null; }
    if (!bytes || bytes.length !== 32) throw new Error("On a phone or other remote device, paste the 44-character Wells Fargo sync key. A saved password will not unlock it. On the home computer, make sure the local helper is running.");
    sessionStorage.setItem("admin-spending-sync-key", encoded);
    return crypto.subtle.importKey("raw", bytes, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  }

  async function encrypt(value, key, id) {
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce, additionalData: new TextEncoder().encode(id) }, key, new TextEncoder().encode(JSON.stringify(value))));
    return { nonce: base64(nonce), ciphertext: base64(ciphertext) };
  }

  async function decrypt(value, key, id) {
    const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unbase64(value.nonce), additionalData: new TextEncoder().encode(id) }, key, unbase64(value.ciphertext));
    return JSON.parse(new TextDecoder().decode(plaintext));
  }

  async function ask(text) {
    const id = crypto.randomUUID();
    const payload = { id, question: text.slice(0, 700), summary: billSummary(), createdAt: new Date().toISOString() };
    // The home computer can call its loopback helper directly, without a sync
    // key. Other devices use the encrypted Firebase queue below.
    const localPage = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if (localPage) {
      let response;
      try {
        response = await fetch("http://127.0.0.1:8765/bill-ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(25000) });
      } catch { /* The helper is unavailable; try the encrypted queue. */ }
      if (response) {
        const local = await response.json();
        if (!response.ok) throw new Error(local.error || "The home-computer AI service could not answer.");
        return local.answer;
      }
    }
    const client = await window.__firebaseInitPromise;
    if (!client?.db) throw new Error("Firebase is unavailable. Connect before asking a bill question.");
    let key;
    try { key = await cryptoKey(); }
    catch (error) { throw new Error(`Sync key: ${error.message || "could not unlock"}`); }
    let encrypted;
    try { encrypted = await encrypt(payload, key, queueId); }
    catch (error) { throw new Error(`Encrypting question: ${error.message || "failed"}`); }
    try { await client.setDoc(client.doc(client.db, "tracker_state", queueId), { ...encrypted, encrypted: true, id, createdAt: payload.createdAt }); }
    catch (error) { throw new Error(`Could not send the encrypted question to Firebase: ${error.message || "connection failed"}`); }
    status.textContent = "Question sent securely. Waiting for the home computer to answer…";
    for (let attempt = 0; attempt < 45 && dialog.open; attempt++) {
      await sleep(2000);
      let snapshot;
      try { snapshot = await client.getDocFromServer(client.doc(client.db, "tracker_state", replyId)); }
      catch (error) { throw new Error(`Could not check the AI reply in Firebase: ${error.message || "connection failed"}`); }
      if (!snapshot.exists() || snapshot.data().id !== id) continue;
      let result;
      try { result = await decrypt(snapshot.data(), key, replyId); }
      catch (error) { throw new Error(`Decrypting AI reply: ${error.message || "failed"}`); }
      if (result.id !== id) continue;
      if (result.error) throw new Error(result.error);
      return result.answer;
    }
    throw new Error("No answer yet. The home computer's bill AI worker must be running; try again when it is on.");
  }

  document.querySelector("#adminBillAiBtn")?.addEventListener("click", () => { if (isAdminClient()) { status.textContent = `Bill AI ${build} · Ready`; dialog.showModal(); } });
  document.querySelector("#closeAdminBillAiDialog")?.addEventListener("click", () => dialog.close());
  dialog?.querySelectorAll("[data-bill-ai-prompt]").forEach(button => button.addEventListener("click", () => { question.value = button.dataset.billAiPrompt; question.focus(); }));
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    if (!isAdminClient()) return;
    const text = question.value.trim();
    if (!text) return;
    answer.textContent = "";
    status.textContent = "Preparing bill summary…";
    form.querySelector("button[type=submit]").disabled = true;
    try { answer.textContent = await ask(text); status.textContent = "Answer based on saved Admin bill data."; }
    catch (error) { status.textContent = error.message || "Could not answer this question."; }
    finally { form.querySelector("button[type=submit]").disabled = false; }
  });
})();

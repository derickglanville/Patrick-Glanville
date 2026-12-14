"use strict";

// Spending uses the Wells Fargo sheet synced privately to Admin Firestore.
// Card balances below are a separately labeled view of saved Admin bill months.
const spendingDialog = document.querySelector("#adminSpendingDialog");
const spendingBody = document.querySelector("#adminSpendingBody");
const spendingTransactionsDialog = document.querySelector("#spendingTransactionsDialog");
const spendingTransactionsBody = document.querySelector("#spendingTransactionsBody");
const spendingBudgetDialog = document.querySelector("#spendingBudgetDialog");
const spendingBudgetBody = document.querySelector("#spendingBudgetBody");
let spendingBudgetItems = [];
let spendingBudgetBusy = false;
let spendingBudgetLoaded = false;
let spendingBudgetMessage = "";
let spendingBudgetMonth = "";
const spendingBudgetDocument = month => `admin-glanville-spending-plan-${month}`;
let spendingCreditPurchases = null;
let spendingCreditPurchasesMonth = "";
let spendingCreditPurchasesMessage = "";
let spendingCreditPurchasesBusy = false;
const spendingCreditPurchasesDocument = month => `admin-glanville-credit-purchases-${month}`;
async function spendingLoadCreditPurchases(month) {
  spendingCreditPurchases = null;
  spendingCreditPurchasesMonth = "";
  spendingCreditPurchasesMessage = "Loading saved purchases…";
  try {
    const client = await window.__firebaseInitPromise;
    if (!client?.db) throw new Error("Firebase is unavailable.");
    const reference = client.doc(client.db, "tracker_state", spendingCreditPurchasesDocument(month));
    const snapshot = await client.getDocFromServer(reference);
    if (spendingMonth !== month) return;
    const saved = snapshot.exists() ? Number(snapshot.data().amount) : null;
    spendingCreditPurchases = saved != null && Number.isFinite(saved) && saved >= 0 ? saved : null;
    spendingCreditPurchasesMonth = month;
    spendingCreditPurchasesMessage = spendingCreditPurchases == null ? "Enter card purchases from your statements." : "User-entered card purchases; saved in private Admin data.";
  } catch (error) {
    if (spendingMonth !== month) return;
    spendingCreditPurchasesMessage = `Could not load card purchases: ${error.message}`;
  }
  if (spendingMonth === month) renderSpending();
}
async function spendingSaveCreditPurchases(source = spendingBody) {
  if (spendingCreditPurchasesBusy) return;
  const input = source?.querySelector("#spendingCreditPurchasesInput");
  const amount = Number(input?.value);
  if (!input || input.value === "" || !Number.isFinite(amount) || amount < 0) {
    spendingCreditPurchasesMessage = "Enter a valid amount of $0 or more."; renderSpending(); return;
  }
  const month = spendingMonth;
  spendingCreditPurchasesBusy = true;
  spendingCreditPurchasesMessage = "Saving card purchases…";
  try {
    const client = await window.__firebaseInitPromise;
    if (!client?.db) throw new Error("Firebase is unavailable.");
    const reference = client.doc(client.db, "tracker_state", spendingCreditPurchasesDocument(month));
    const savedAmount = Math.round(amount * 100) / 100;
    await client.setDoc(reference, { month, amount: savedAmount, updatedAt: new Date().toISOString() });
    const check = await client.getDocFromServer(reference);
    if (!check.exists() || Number(check.data().amount) !== savedAmount) throw new Error("Saved amount could not be verified.");
    if (spendingMonth === month) {
      spendingCreditPurchases = savedAmount;
      spendingCreditPurchasesMonth = month;
      spendingCreditPurchasesMessage = "Saved to private Admin data.";
    }
  } catch (error) { if (spendingMonth === month) spendingCreditPurchasesMessage = `Save failed: ${error.message}`; }
  spendingCreditPurchasesBusy = false;
  if (spendingMonth === month) renderSpending();
}
spendingBody?.addEventListener("click", event => {
  if (event.target.id === "spendingCreditPurchasesSave") spendingSaveCreditPurchases();
});
function spendingBudgetTotals() {
  const fund = Number(state.monthlyBudgets?.[spendingBudgetMonth]?.monthlyBudgetFund) || 0;
  const planned = spendingBudgetItems.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const actual = (spendingPayload?.month === spendingBudgetMonth ? spendingPayload.transactions || [] : [])
    .filter(row => row.kind === "spending").reduce((sum, row) => sum + (Number(row.amount) || 0), 0);
  return { fund, planned, actual };
}
function spendingUpdateBudgetTotals() {
  const totals = spendingBudgetTotals();
  const target = spendingBudgetBody?.querySelector("#spendingBudgetTotals");
  if (target) target.innerHTML = `<div><span>Admin monthly budget fund</span><strong>${spendingMoney(totals.fund)}</strong></div><div><span>Planned items</span><strong>${spendingMoney(totals.planned)}</strong></div><div><span>Budget after planned items</span><strong>${spendingMoney(totals.fund - totals.planned)}</strong></div><div><span>Bank direct spending to date</span><strong>${spendingMoney(totals.actual)}</strong></div>`;
  const runningTotal = spendingBudgetBody?.querySelector("#spendingBudgetRunningTotal");
  if (runningTotal) runningTotal.textContent = spendingMoney(totals.planned);
}
function spendingRenderBudget() {
  if (!spendingBudgetBody) return;
  spendingBudgetBody.innerHTML = `<p class="spending-source">${spendingEscape(spendingBudgetMonth)} · Plan amounts for this month. Bank spending is shown separately to avoid counting it twice.</p><div id="spendingBudgetTotals" class="spending-budget-totals"></div><div class="spending-budget-items">${spendingBudgetItems.map((item, index) => `<div class="spending-budget-row"><label>Item<input data-plan-name="${index}" maxlength="100" value="${spendingEscape(item.name)}" placeholder="e.g. Groceries"></label><label>Amount ($)<input data-plan-amount="${index}" type="number" min="0" step="0.01" value="${spendingEscape(item.amount)}" placeholder="0.00"></label><button type="button" class="ghost" data-plan-remove="${index}" aria-label="Remove item ${index + 1}">Remove</button></div>`).join("") || `<p>No planned items yet.</p>`}<div class="spending-budget-total-row"><span>Running total</span><strong id="spendingBudgetRunningTotal">$0.00</strong></div></div><div class="spending-budget-actions"><button type="button" id="spendingBudgetAdd" class="ghost">+ Add item</button><button type="button" id="spendingBudgetSave" ${spendingBudgetBusy || !spendingBudgetLoaded ? "disabled" : ""}>${spendingBudgetBusy ? "Saving…" : "Save plan"}</button></div><p class="spending-source" role="status">${spendingEscape(spendingBudgetMessage)}</p>`;
  spendingUpdateBudgetTotals();
}
async function spendingOpenBudget() {
  spendingBudgetMonth = spendingMonth;
  spendingBudgetItems = [];
  spendingBudgetLoaded = false;
  spendingBudgetMessage = "Loading saved plan…";
  spendingRenderBudget();
  spendingBudgetDialog?.showModal();
  try {
    const client = await window.__firebaseInitPromise;
    if (!client?.db) throw new Error("Firebase is unavailable.");
    const snapshot = await client.getDocFromServer(client.doc(client.db, "tracker_state", spendingBudgetDocument(spendingBudgetMonth)));
    spendingBudgetItems = (snapshot.exists() && Array.isArray(snapshot.data().items) ? snapshot.data().items : [])
      .map(item => ({ name: String(item.name || "").slice(0, 100), amount: Number(item.amount) || 0 }));
    spendingBudgetLoaded = true;
    spendingBudgetMessage = snapshot.exists() ? "Saved plan loaded." : "Add items to begin this month’s plan.";
  } catch (error) { spendingBudgetMessage = `Could not load the saved plan: ${error.message}`; }
  spendingRenderBudget();
}
async function spendingSaveBudget() {
  if (spendingBudgetBusy || !spendingBudgetLoaded) return;
  const items = spendingBudgetItems.map(item => ({ name: item.name.trim(), amount: Math.round(Number(item.amount) * 100) / 100 }));
  if (items.some(item => !item.name || !Number.isFinite(item.amount) || item.amount < 0)) {
    spendingBudgetMessage = "Give every item a name and a valid nonnegative amount."; spendingRenderBudget(); return;
  }
  spendingBudgetBusy = true; spendingBudgetMessage = "Saving…"; spendingRenderBudget();
  try {
    const client = await window.__firebaseInitPromise;
    if (!client?.db) throw new Error("Firebase is unavailable.");
    const reference = client.doc(client.db, "tracker_state", spendingBudgetDocument(spendingBudgetMonth));
    await client.setDoc(reference, { month: spendingBudgetMonth, items, updatedAt: new Date().toISOString() });
    const check = await client.getDocFromServer(reference);
    if (!check.exists() || JSON.stringify(check.data().items) !== JSON.stringify(items)) throw new Error("Saved items could not be verified.");
    spendingBudgetItems = items;
    spendingBudgetMessage = "Saved to private Admin data.";
  } catch (error) { spendingBudgetMessage = `Save failed: ${error.message}`; }
  spendingBudgetBusy = false; spendingRenderBudget();
}
spendingBudgetBody?.addEventListener("input", event => {
  const name = event.target.dataset.planName, amount = event.target.dataset.planAmount;
  if (name != null) spendingBudgetItems[Number(name)].name = event.target.value;
  if (amount != null) { spendingBudgetItems[Number(amount)].amount = event.target.value; spendingUpdateBudgetTotals(); }
});
spendingBudgetBody?.addEventListener("click", event => {
  if (event.target.id === "spendingBudgetAdd") { spendingBudgetItems.push({ name: "", amount: "" }); spendingRenderBudget(); spendingBudgetBody.querySelector(`[data-plan-name="${spendingBudgetItems.length - 1}"]`)?.focus(); }
  if (event.target.dataset.planRemove != null) { spendingBudgetItems.splice(Number(event.target.dataset.planRemove), 1); spendingRenderBudget(); }
  if (event.target.id === "spendingBudgetSave") spendingSaveBudget();
});
document.querySelector("#closeSpendingBudgetDialog")?.addEventListener("click", () => spendingBudgetDialog?.close());
spendingBody?.addEventListener("click", event => { if (event.target.id === "spendingBudgetOpen") spendingOpenBudget(); });
const spendingMoney = value => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value) || 0);
const spendingEscape = value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
const spendingTip = explanation => `title="${spendingEscape(explanation)}" tabindex="0"`;
const spendingWorkbookPath = "C:\\Software Developement\\ChatGPT Codex\\Patrick Glanville\\Spending Data\\Budget-New.xlsx";
const spendingCategoryDocument = "admin-glanville-spending-categories";
const spendingBaseCategories = ["Groceries", "Dining", "Transportation", "Utilities and subscriptions", "Medical", "Shopping and home", "Other / review", "Credit-card and loan payments", "Own-account transfer", "Deposit / other"];
let spendingCategorySettings = { categories: [], overrides: {} };
let spendingCategoryBusy = false;
const spendingPendingCategoryKey = "admin-spending-pending-categories";
function spendingPendingCategories() {
  try {
    const data = JSON.parse(localStorage.getItem(spendingPendingCategoryKey) || "{}");
    return { categories: Array.isArray(data.categories) ? data.categories : [], overrides: data.overrides && typeof data.overrides === "object" ? data.overrides : {} };
  } catch { return { categories: [], overrides: {} }; }
}
function spendingStorePendingCategories(pending) {
  localStorage.setItem(spendingPendingCategoryKey, JSON.stringify(pending));
}
async function spendingCategoryKey(row) {
  const source = JSON.stringify([row.date, row.description, Number(row.deposit) || 0, Number(row.deduct) || 0]);
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(source));
  return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}
function spendingCategoryKind(row, category) {
  if (!(row.deduct > 0)) return "deposit";
  if (category === "Own-account transfer") return "transfer";
  if (category === "Credit-card and loan payments") return "debt";
  return "spending";
}
async function spendingApplyCategories(payload) {
  if (!payload?.transactions) return payload;
  await Promise.all(payload.transactions.map(async row => {
    row.categoryKey = await spendingCategoryKey(row);
    row.originalCategory ??= row.category;
    row.category = spendingCategorySettings.overrides[row.categoryKey] || row.originalCategory;
    row.kind = spendingCategoryKind(row, row.category);
  }));
  return payload;
}
async function spendingLoadCategories() {
  const client = await window.__firebaseInitPromise;
  if (!client?.db) throw new Error("Firebase is not connected; category changes cannot be saved.");
  const reference = client.doc(client.db, "tracker_state", spendingCategoryDocument);
  const snapshot = await client.getDocFromServer(reference);
  const data = snapshot.exists() ? snapshot.data() : {};
  const pending = spendingPendingCategories();
  spendingCategorySettings = {
    categories: [...new Set([...(Array.isArray(data.categories) ? data.categories : []), ...pending.categories])],
    overrides: { ...(data.overrides && typeof data.overrides === "object" ? data.overrides : {}), ...pending.overrides }
  };
}
async function spendingFlushCategories() {
  const pending = spendingPendingCategories();
  if (!pending.categories.length && !Object.keys(pending.overrides).length) return;
  const client = await window.__firebaseInitPromise;
  if (!client?.db) throw new Error("Firebase is not connected.");
  const reference = client.doc(client.db, "tracker_state", spendingCategoryDocument);
  const snapshot = await client.getDocFromServer(reference);
  const remote = snapshot.exists() ? snapshot.data() : {};
  const categories = [...new Set([...(Array.isArray(remote.categories) ? remote.categories : []), ...pending.categories])];
  await client.setDoc(reference, { categories, overrides: pending.overrides, updatedAt: new Date().toISOString() }, { merge: true });
  const verified = await client.getDocFromServer(reference);
  const saved = verified.data() || {};
  if (!Object.entries(pending.overrides).every(([key, category]) => saved.overrides?.[key] === category) ||
      !pending.categories.every(category => saved.categories?.includes(category))) {
    throw new Error("Firebase did not confirm the saved category.");
  }
  spendingStorePendingCategories({ categories: [], overrides: {} });
  spendingCategorySettings = { categories: saved.categories || [], overrides: saved.overrides || {} };
}
function spendingCategoryChoices(selected) {
  const categories = [...new Set([...spendingBaseCategories, ...spendingCategorySettings.categories, selected])].filter(Boolean).sort((a, b) => a.localeCompare(b));
  return `${categories.map(category => `<option value="${spendingEscape(category)}" ${selected === category ? "selected" : ""}>${spendingEscape(category)}</option>`).join("")}<option value="__new__">+ Add new category…</option>`;
}
async function spendingChangeCategory(select) {
  if (spendingCategoryBusy) return;
  const key = select.dataset.categoryKey;
  const previous = select.dataset.previousCategory;
  let category = select.value;
  if (category === "__new__") {
    category = (prompt("New spending category name:") || "").trim().replace(/\s+/g, " ");
    if (!category) { select.value = previous; return; }
    if (category.length > 60) { alert("Use a category name of 60 characters or less."); select.value = previous; return; }
  }
  if (category === previous) return;
  if (!key) { spendingSyncMessage = "This transaction has not finished loading. Try again."; renderSpending(); if (spendingTransactionsDialog?.open) renderSpendingTransactions(); return; }
  spendingCategoryBusy = true;
  select.disabled = true;
  try {
    const pending = spendingPendingCategories();
    pending.categories = [...new Set([...pending.categories, category])];
    pending.overrides[key] = category;
    spendingStorePendingCategories(pending);
    spendingCategorySettings = {
      categories: [...new Set([...spendingCategorySettings.categories, category])],
      overrides: { ...spendingCategorySettings.overrides, [key]: category }
    };
    await Promise.all([spendingApplyCategories(spendingPayload), spendingApplyCategories(spendingSearchPayload)]);
    if (spendingPopupCategory === previous) spendingPopupCategory = "All";
    if (spendingCategoryFilter === previous) spendingCategoryFilter = "All";
    spendingSyncMessage = `Saving category as ${category}…`;
    renderSpending();
    if (spendingTransactionsDialog?.open) renderSpendingTransactions();
    await spendingFlushCategories();
    spendingSyncMessage = `Category saved as ${category}.`;
  } catch (error) {
    spendingSyncMessage = `Category kept on this device; Firebase save is pending: ${error.message || "Try again when online."}`;
  } finally {
    spendingCategoryBusy = false;
    renderSpending();
    if (spendingTransactionsDialog?.open) renderSpendingTransactions();
  }
}
function spendingUpdatedTime(value) {
  if (!value) return "Local workbook connection needed";
  const stamp = String(value);
  // The local reader has historically returned a wall-clock time without an offset.
  const local = stamp.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?!.*(?:Z|[+-]\d{2}:?\d{2})$)/);
  if (local) {
    const hour = Number(local[4]);
    return `${local[2]}/${local[3]}/${local[1]} ${String(hour % 12 || 12).padStart(2, "0")}:${local[5]} ${hour < 12 ? "AM" : "PM"}`;
  }
  const date = new Date(stamp);
  if (Number.isNaN(date.getTime())) return stamp;
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }).format(date);
}

const spendingCardObserver = new MutationObserver(() => {
  for (const heading of spendingBody.querySelectorAll(".spending-card h3")) {
    if (!heading.textContent.trim().startsWith("Credit-card progress") || heading.querySelector("[data-card-progress-popout]")) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost";
    button.dataset.cardProgressPopout = "";
    button.textContent = "Pop Out";
    button.style.float = "right";
    heading.prepend(button);
  }
});
if (spendingBody) spendingCardObserver.observe(spendingBody, { childList: true, subtree: true });
spendingBody?.addEventListener("click", event => {
  const button = event.target.closest("[data-card-progress-popout]");
  if (!button) return;
  const card = button.closest(".spending-card");
  const dialog = document.createElement("dialog");
  dialog.setAttribute("aria-label", "Credit-card progress");
  dialog.style.cssText = "width:min(1100px,95vw);max-width:95vw;max-height:90vh;overflow:auto;padding:16px;border:1px solid #b5d0e2;border-radius:10px;background:#fff;color:#172c3a";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "ghost";
  close.textContent = "Close";
  close.style.cssText = "float:right;position:relative;z-index:1";
  close.addEventListener("click", () => dialog.close());
  const copy = card.cloneNode(true);
  copy.querySelector("[data-card-progress-popout]")?.remove();
  const table = copy.querySelector(".spending-table-wrap");
  if (table) table.style.maxHeight = "none";
  dialog.append(close, copy);
  dialog.addEventListener("click", async event => {
    if (event.target.id !== "spendingCreditPurchasesSave") return;
    await spendingSaveCreditPurchases(dialog);
    const value = copy.querySelector(".spending-credit-purchases strong");
    const message = copy.querySelector(".spending-credit-purchases small");
    if (value && spendingCreditPurchasesMonth === spendingMonth && spendingCreditPurchases != null) value.textContent = spendingMoney(spendingCreditPurchases);
    if (message) message.textContent = spendingCreditPurchasesMessage;
  });
  document.body.append(dialog);
  dialog.addEventListener("close", () => { dialog.remove(); button.focus(); }, { once: true });
  dialog.showModal();
});

function spendingActivityTable(rows, emptyMessage, filters = {}) {
  const source = filters.sourceRows || rows;
  const descriptions = [...new Set(source.map(row => row.description).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const categories = [...new Set(source.map(row => row.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const descriptionOptions = `<option value="">All descriptions</option>${descriptions.map(value => `<option value="${spendingEscape(value)}" ${filters.description === value ? "selected" : ""}>${spendingEscape(value)}</option>`).join("")}`;
  const categoryOptions = `<option value="All">All categories</option>${categories.map(value => `<option value="${spendingEscape(value)}" ${filters.category === value ? "selected" : ""}>${spendingEscape(value)}</option>`).join("")}`;
  return `<table class="spending-activity-table"><thead><tr><th>Date</th><th><label>Bank description<select class="spending-column-filter" data-spending-filter="description" data-filter-scope="${filters.scope || "main"}" aria-label="Filter bank description">${descriptionOptions}</select></label></th><th><label>Category<select class="spending-column-filter" data-spending-filter="category" data-filter-scope="${filters.scope || "main"}" aria-label="Filter category">${categoryOptions}</select></label></th><th>Deposit</th><th>Deduct</th><th>Balance</th></tr></thead><tbody>${rows.map(row => `<tr><td>${spendingEscape(row.date)}</td><td ${spendingTip(row.description)}>${spendingEscape(row.description)}</td><td><select class="spending-row-category" aria-label="Category for ${spendingEscape(row.description)}" data-category-key="${spendingEscape(row.categoryKey || "")}" data-previous-category="${spendingEscape(row.category)}">${spendingCategoryChoices(row.category)}</select></td><td>${row.deposit > 0 ? spendingMoney(row.deposit) : "—"}</td><td>${row.deduct > 0 ? spendingMoney(row.deduct) : "—"}</td><td ${spendingTip(row.balanceAnchor ? "Confirmed balance after this transaction. Later balances add deposits and subtract deductions from this point." : row.confirmedRunningBalance != null ? "Calculated from the confirmed balance and subsequent transactions." : "Before the confirmed balance; no balance is inferred.")}>${row.confirmedRunningBalance == null ? "—" : spendingMoney(row.confirmedRunningBalance)}${row.balanceAnchor ? " ✓" : ""}</td></tr>`).join("") || `<tr><td colspan="6">${spendingEscape(emptyMessage)}</td></tr>`}</tbody></table>`;
}
for (const container of [spendingBody, spendingTransactionsBody]) {
  container?.addEventListener("change", event => {
    if (event.target.matches(".spending-row-category")) spendingChangeCategory(event.target);
    if (event.target.matches(".spending-column-filter")) {
      const { spendingFilter, filterScope } = event.target.dataset;
      if (filterScope === "popup") {
        if (spendingFilter === "description") spendingPopupDescriptionFilter = event.target.value;
        else spendingPopupCategory = event.target.value;
        renderSpendingTransactions();
      } else {
        if (spendingFilter === "description") spendingDescriptionFilter = event.target.value;
        else spendingCategoryFilter = event.target.value;
        renderSpending();
      }
    }
  });
}
function spendingCategoryTip(name, transactions) {
  const matched = transactions.filter(row => row.category === name).sort((a, b) => b.amount - a.amount);
  const detail = matched.slice(0, 10).map(row => `${row.date}: ${spendingMoney(row.amount)} — ${row.description}`).join("\n");
  return `${name}: ${matched.length} Wells Fargo deductions, totaling ${spendingMoney(matched.reduce((sum, row) => sum + row.amount, 0))}. Bar length = category total ÷ direct spending total. Categories are assigned from bank-description keywords and can require review.${detail ? `\n${detail}` : ""}${matched.length > 10 ? `\n…and ${matched.length - 10} more; see the transaction table.` : ""}`;
}
let spendingMonth = "";
let spendingPayload = null;
let spendingCategoryFilter = "All";
let spendingDescriptionFilter = "";
let spendingPopupCategory = "All";
let spendingPopupDescriptionFilter = "";
let spendingPopupSearch = "";
let spendingError = "";
let spendingSearchDraft = "";
let spendingSearchQuery = "";
let spendingSearchPayload = null;
let spendingSearchError = "";
let spendingSearchRequest = 0;
let spendingSearchLoading = false;
let spendingSyncMessage = "";
let spendingSyncBusy = false;
let spendingIndexPromise = null;
const spendingYearCache = new Map();
const spendingIsLocal = () => window.location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
const spendingMonthWindow = () => {
  const today = new Date();
  const first = new Date(today.getFullYear(), today.getMonth() - 11, 1);
  const month = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  return { first: month(first), last: month(today) };
};
const spendingInWindow = month => {
  const window = spendingMonthWindow();
  return month >= window.first && month <= window.last;
};
const spendingKeyStorage = "admin-spending-sync-key";
const spendingDecodeBase64 = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));
async function spendingCryptoKey() {
  const encoded = sessionStorage.getItem(spendingKeyStorage) || localStorage.getItem(spendingKeyStorage) || "";
  let bytes;
  try { bytes = spendingDecodeBase64(encoded); } catch { bytes = null; }
  if (!bytes || bytes.length !== 32) throw new Error("Enter the Wells Fargo sync key from the home computer to unlock transactions on this device.");
  return crypto.subtle.importKey("raw", bytes, { name: "AES-GCM" }, false, ["decrypt"]);
}

async function spendingFirebaseDocument(id) {
  const client = await window.__firebaseInitPromise;
  if (!client?.db) throw new Error("Firebase is not connected on this device.");
  const reference = client.doc(client.db, "tracker_state", `admin-glanville-spending-${id}`);
  const snapshot = await client.getDocFromServer(reference);
  if (!snapshot.exists()) throw new Error("Wells Fargo data has not been synced from the home computer yet.");
  return snapshot.data();
}

async function spendingIndex() {
  if (!spendingIndexPromise) spendingIndexPromise = spendingFirebaseDocument("index").catch(error => {
    spendingIndexPromise = null;
    throw error;
  });
  return spendingIndexPromise;
}

async function spendingYear(year) {
  if (!spendingYearCache.has(year)) {
    spendingYearCache.set(year, spendingFirebaseDocument(year).then(async data => {
      if (!data.encrypted || !data.ciphertext || !data.nonce) throw new Error("The synced Wells Fargo record is not encrypted.");
      try {
        const key = await spendingCryptoKey();
        const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv: spendingDecodeBase64(data.nonce),
          additionalData: new TextEncoder().encode(`admin-glanville-spending-${year}`) }, key, spendingDecodeBase64(data.ciphertext));
        return JSON.parse(new TextDecoder().decode(plaintext));
      } catch (error) {
        if (error.message?.startsWith("Enter the Wells Fargo")) throw error;
        throw new Error("The Wells Fargo sync key did not unlock this data. Check the key and try again.");
      }
    }).catch(error => {
      spendingYearCache.delete(year);
      throw error;
    }));
  }
  return spendingYearCache.get(year);
}

async function spendingFirebaseMonth(month) {
  const index = await spendingIndex();
  if (month < index.startMonth || month > index.endMonth) throw new Error(`Wells Fargo data is available from ${index.startMonth} through ${index.endMonth}.`);
  const year = Number(month.slice(0, 4));
  const years = JSON.parse(index.yearsJson || "[]");
  const rows = years.includes(year) ? await spendingYear(year) : [];
  return { month, updatedAt: index.updatedAt, transactions: rows
    .filter(row => row.date?.startsWith(month) && (row.deduct > 0 || row.deposit > 0))
    .map(row => ({ date: row.date, description: row.description, amount: row.deduct || 0,
      deduct: row.deduct, deposit: row.deposit,
      confirmedRunningBalance: row.confirmedRunningBalance, balanceAnchor: row.balanceAnchor,
      category: row.kind === "other" && row.deposit > 0 && /ONLINE TRANSFER/i.test(row.description) ? "Own-account transfer" : row.category,
      kind: row.deduct > 0 ? row.kind : "deposit" })) };
}

async function spendingFirebaseSearch(query) {
  const index = await spendingIndex();
  const years = JSON.parse(index.yearsJson || "[]");
  const yearRows = await Promise.all(years.map(spendingYear));
  const words = query.split(/\s+/).map(word => word.toLocaleLowerCase().replace(/s$/, match => word.length > 4 ? "" : match));
  const transactions = yearRows.flat().filter(row => {
    const description = String(row.description || "").toLocaleLowerCase();
    return row.date?.slice(0, 7) >= index.startMonth && row.date?.slice(0, 7) <= index.endMonth && words.every(word => description.includes(word));
  }).sort((a, b) => b.date.localeCompare(a.date) || b.sheetRow - a.sheetRow);
  return { query, transactions };
}

function spendingSearchView() {
  const matches = spendingSearchPayload?.transactions || [];
  const deduct = matches.reduce((sum, row) => sum + (row.deduct || 0), 0);
  const deposit = matches.reduce((sum, row) => sum + (row.deposit || 0), 0);
  return `<section class="spending-card"><h3>Search Wells Fargo history <small>Latest 12 months · newest first</small></h3>
    <form id="spendingSearchForm" class="spending-search-form"><label for="spendingSearchInput">Bank description</label><input id="spendingSearchInput" type="search" value="${spendingEscape(spendingSearchDraft)}" placeholder="Example: Verizon payments" minlength="2"><button type="submit">Search</button><button type="button" id="spendingSearchClear" class="ghost">Clear</button></form>
    ${spendingSearchError ? `<p class="spending-error">${spendingEscape(spendingSearchError)}</p>` : ""}
    ${spendingSearchLoading ? `<p role="status">Searching all Wells Fargo months…</p>` : ""}
    ${spendingSearchPayload && spendingSearchQuery && !spendingSearchError ? `<p>${matches.length} matches for <strong>${spendingEscape(spendingSearchQuery)}</strong> · Deductions ${spendingMoney(deduct)} · Deposits ${spendingMoney(deposit)}. Search terms match words in the bank description across every dated Wells Fargo row.</p><div class="spending-table-wrap spending-search-results"><table><thead><tr><th>Date</th><th>Bank description</th><th>Deposit</th><th>Deduct</th><th>Balance</th></tr></thead><tbody>${matches.map(row => `<tr><td>${spendingEscape(row.date)}</td><td>${spendingEscape(row.description)}</td><td>${row.deposit == null ? "—" : spendingMoney(row.deposit)}</td><td>${row.deduct == null ? "—" : spendingMoney(row.deduct)}</td><td>${row.balance == null ? "—" : spendingMoney(row.balance)}</td></tr>`).join("") || `<tr><td colspan="5">No matching transactions.</td></tr>`}</tbody></table></div>` : ""}
  </section>`;
}

function spendingShiftMonth(month, amount) {
  const [year, number] = month.split("-").map(Number);
  const date = new Date(year, number - 1 + amount, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function spendingCardHistory(month) {
  const entry = state.monthlyBudgets?.[month];
  if (!entry || !Array.isArray(entry.bills)) return null;
  const cards = new Map();
  for (const bill of entry.bills) {
    if (!/credit|merchant/i.test(String(bill.type || ""))) continue;
    const key = String(bill.templateKey || bill.name || "").trim().toLowerCase();
    if (!key) continue;
    cards.set(key, { name: String(bill.name || "Card"), balance: Math.max(0, Number(bill.currentBalance) || 0), hidden: Boolean(bill.hidden) });
  }
  return cards;
}

function spendingCardSection() {
  const current = spendingCardHistory(spendingMonth);
  const visibleAdminBills = (state.monthlyBudgets?.[spendingMonth]?.bills || []).filter(bill => !bill.hidden);
  const adminDiff = visibleAdminBills.reduce((sum, bill) => sum +
    (getEffectiveBillCurrentBalance(bill) - getEffectiveBillPreviousBalance(bill)), 0);
  const savedMonths = Object.keys(state.monthlyBudgets || {}).filter(month => month < spendingMonth).sort().reverse();
  const previousMonth = savedMonths.find(month => spendingCardHistory(month));
  const previous = previousMonth ? spendingCardHistory(previousMonth) : null;
  if (!current) return `<section class="spending-card"><h3>Credit-card progress</h3><p>No saved Admin bill month is available for ${spendingEscape(spendingMonth)}. Card changes cannot be inferred from the bank sheet alone.</p></section>`;
  const active = [...current.values()].filter(card => card.balance > 0);
  const total = active.reduce((sum, card) => sum + card.balance, 0);
  const priorTotal = previous ? [...previous.values()].reduce((sum, card) => sum + card.balance, 0) : null;
  const changeTip = priorTotal == null ? "No earlier saved Admin bill month is available for comparison." : `${spendingMonth} recorded card balance ${spendingMoney(total)} minus ${previousMonth} recorded card balance ${spendingMoney(priorTotal)} = ${spendingMoney(total - priorTotal)}. Charges, interest, payments, credits, and missing card rows can affect this change.`;
  const keys = new Set([...current.keys(), ...(previous?.keys() || [])]);
  const rows = [...keys].map(key => {
    const now = current.get(key), before = previous?.get(key);
    const status = !now ? "Missing from selected month — verify; not counted as paid off" : now.balance === 0 && before?.balance > 0 ? "Recorded at $0" : now.hidden ? "Hidden in bill view; still counted" : "Tracked";
    return { name: now?.name || before?.name || "Card", now: now?.balance, before: before?.balance, status };
  }).sort((a, b) => (b.now == null ? -1 : b.now) - (a.now == null ? -1 : a.now) || a.name.localeCompare(b.name));
  const creditPurchasesCard = `<div class="spending-credit-purchases" ${spendingTip("User-entered total of new credit-card purchases for the selected month, based on card statements or card transaction lists. Card payments and balance changes are excluded. Not calculated from Wells Fargo checking transactions.")}><span>Total credit spending MTD ⓘ</span><strong>${spendingCreditPurchasesMonth === spendingMonth && spendingCreditPurchases != null ? spendingMoney(spendingCreditPurchases) : "—"}</strong><div class="spending-credit-entry"><input id="spendingCreditPurchasesInput" type="number" min="0" step="0.01" value="${spendingCreditPurchasesMonth === spendingMonth && spendingCreditPurchases != null ? spendingCreditPurchases : ""}" placeholder="Enter total" aria-label="Credit-card purchases for ${spendingEscape(spendingMonth)}"><button type="button" id="spendingCreditPurchasesSave" ${spendingCreditPurchasesBusy ? "disabled" : ""}>Save</button></div><small role="status">${spendingEscape(spendingCreditPurchasesMessage)}</small></div>`;
  const adminDiffCard = `<div ${spendingTip(`Sum of the Admin Monthly Bills Diff column for ${visibleAdminBills.length} visible bills in ${spendingMonth}: current balance minus previous balance for each bill = ${spendingMoney(adminDiff)}. This can include loans and merchant accounts. A negative value means balances fell; it is not new credit-card spending.`)}><span>Admin bill Diff ⓘ</span><strong>${spendingMoney(adminDiff)}</strong><small>Net balance change, not card purchases</small></div>`;
  return `<section class="spending-card"><h3>Credit-card progress <small>Saved Admin bill months, separate from Wells Fargo transactions</small></h3><div class="spending-metrics spending-card-metrics"><div ${spendingTip(`Count of saved ${spendingMonth} Admin bills whose type includes Credit or Merchant and whose current balance is above $0. Hidden cards are included; missing rows are not counted.`)}><span>Cards with a balance ⓘ</span><strong>${active.length}</strong></div><div ${spendingTip(`Sum of current balances on the ${active.length} saved ${spendingMonth} credit or merchant cards with balances above $0. Hidden cards are included. This comes from Admin bills, not the Wells Fargo sheet.`)}><span>Recorded balance ⓘ</span><strong>${spendingMoney(total)}</strong></div><div ${spendingTip(changeTip)}><span>Change from ${spendingEscape(previousMonth || "prior month")} ⓘ</span><strong>${priorTotal == null ? "—" : spendingMoney(total - priorTotal)}</strong></div>${adminDiffCard}${creditPurchasesCard}</div><p>Payments in Wells Fargo are cash outflows; the bill balance change also reflects charges, interest, and credits. Hidden cards remain in these totals. A missing card record is not proof of payoff.</p><div class="spending-table-wrap"><table><thead><tr><th>Card</th><th>${spendingEscape(previousMonth || "Earlier")}</th><th>${spendingEscape(spendingMonth)}</th><th>Change</th><th>Status</th></tr></thead><tbody>${rows.map(row => `<tr ${spendingTip(row.before == null || row.now == null ? `${row.name}: one month has no saved card record; no balance change or payoff is inferred.` : `${row.name}: ${spendingMoney(row.now)} selected-month current balance minus ${spendingMoney(row.before)} prior saved-month current balance = ${spendingMoney(row.now - row.before)}. This is a balance change, not a payment amount.`)}><th>${spendingEscape(row.name)}</th><td>${row.before == null ? "—" : spendingMoney(row.before)}</td><td>${row.now == null ? "—" : spendingMoney(row.now)}</td><td>${row.before == null || row.now == null ? "—" : spendingMoney(row.now - row.before)}</td><td>${spendingEscape(row.status)}</td></tr>`).join("") || `<tr><td colspan="5">No card records in this month.</td></tr>`}</tbody></table></div></section>`;
}

function renderSpending() {
  if (!spendingBody) return;
  if (spendingError && !spendingPayload) {
    spendingBody.innerHTML = `<div class="spending-controls"><button type="button" id="spendingPrevMonth" class="ghost" ${spendingMonth <= spendingMonthWindow().first ? "disabled" : ""}>← Previous</button><label>Month <input id="spendingMonth" type="month" min="${spendingMonthWindow().first}" max="${spendingMonthWindow().last}" value="${spendingMonth}"></label><button type="button" id="spendingNextMonth" class="ghost" ${spendingMonth >= spendingMonthWindow().last ? "disabled" : ""}>Next →</button><button type="button" id="spendingRefresh" class="ghost">Refresh data</button><button type="button" id="spendingSyncNow" ${spendingSyncBusy ? "disabled" : ""}>${spendingIsLocal() ? "Load latest download & sync" : "Get latest synced data"}</button>${spendingIsLocal() ? `<button type="button" id="spendingImportChecking" class="spending-import-button" ${spendingSyncBusy ? "disabled" : ""}>Import approved bank CSV</button>` : ""}<button type="button" id="spendingBudgetOpen" class="spending-plan-button">Irregular Spending</button></div>
      ${spendingSyncMessage ? `<p class="spending-source" role="status">${spendingEscape(spendingSyncMessage)}</p>` : ""}
      <p class="spending-error">${spendingEscape(spendingError)}</p>
      <form id="spendingUnlockForm" class="spending-unlock-form"><label>Wells Fargo sync key <input id="spendingUnlockKey" type="password" autocomplete="off" required placeholder="Paste the key from the home computer"></label><label class="spending-remember-key"><input id="spendingRememberKey" type="checkbox"> Remember on this device</label><button type="submit">Unlock transactions</button></form>
      ${spendingCardSection()}`;
    spendingBody.querySelector("#spendingPrevMonth").onclick = () => loadSpending(spendingShiftMonth(spendingMonth, -1));
    spendingBody.querySelector("#spendingNextMonth").onclick = () => loadSpending(spendingShiftMonth(spendingMonth, 1));
    spendingBody.querySelector("#spendingMonth").onchange = event => loadSpending(event.target.value);
    spendingBody.querySelector("#spendingRefresh").onclick = refreshSpending;
    spendingBody.querySelector("#spendingSyncNow").onclick = syncSpendingNow;
    spendingBody.querySelector("#spendingImportChecking")?.addEventListener("click", syncCheckingCsvNow);
    spendingBody.querySelector("#spendingUnlockForm").onsubmit = event => {
      event.preventDefault();
      const key = spendingBody.querySelector("#spendingUnlockKey").value.trim();
      sessionStorage.setItem(spendingKeyStorage, key);
      if (spendingBody.querySelector("#spendingRememberKey").checked) localStorage.setItem(spendingKeyStorage, key);
      else localStorage.removeItem(spendingKeyStorage);
      spendingYearCache.clear();
      loadSpending(spendingMonth);
    };
    return;
  }
  const rows = spendingPayload?.month === spendingMonth ? spendingPayload.transactions || [] : [];
  const spending = rows.filter(row => row.kind === "spending");
  const debt = rows.filter(row => row.kind === "debt");
  const transfers = rows.filter(row => row.kind === "transfer");
  const sum = items => items.reduce((total, row) => total + row.amount, 0);
  const directTotal = sum(spending), debtTotal = sum(debt), transferTotal = sum(transfers);
  const categories = [...new Set(spending.map(row => row.category))].map(name => ({ name, total: sum(spending.filter(row => row.category === name)) })).sort((a, b) => b.total - a.total);
  const customCategoriesWithoutSpending = spendingCategorySettings.categories
    .filter(name => !spendingBaseCategories.includes(name) && !categories.some(row => row.name === name))
    .map(name => ({ name, deposits: rows.filter(row => row.category === name).reduce((total, row) => total + (Number(row.deposit) || 0), 0) }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const goalKey = "admin-spending-target";
  const goal = Number(localStorage.getItem(goalKey)) || 0;
  const remaining = goal ? goal - directTotal : null;
  const discretionary = categories.filter(row => ["Dining", "Shopping and home", "Utilities and subscriptions"].includes(row.name));
  const possibleCut = sum(discretionary.map(row => ({ amount: row.total * .1 })));
  const activityCategories = [...new Set(rows.map(row => row.category))].sort();
  const filtered = rows.filter(row => (spendingCategoryFilter === "All" || row.category === spendingCategoryFilter) &&
    (!spendingDescriptionFilter || row.description === spendingDescriptionFilter));
  const recommendations = [
    categories[0] ? `Largest direct-spending category: ${categories[0].name} (${spendingMoney(categories[0].total)}). Review its largest transactions first.` : "No Wells Fargo direct-spending deductions were found for this month.",
    possibleCut > 0 ? `A 10% reduction across dining, shopping, and subscriptions would free about ${spendingMoney(possibleCut)} at this month’s pace. Check which purchases can realistically change.` : "Review recurring charges when this month has enough transactions to identify them.",
    categories.find(row => row.name === "Other / review") ? `The Other / review category has ${spendingMoney(categories.find(row => row.name === "Other / review").total)}. Check these descriptions before relying on category totals.` : "Every direct-spending deduction matched a category rule."
  ];
  const recommendationTips = [
    categories[0] ? `Largest category is the highest sum of direct-spending deductions this month: ${categories[0].name} = ${spendingMoney(categories[0].total)}. It is not a forecast.` : "No direct-spending deductions were classified this month.",
    `Illustration only: 10% × (${discretionary.map(row => `${row.name} ${spendingMoney(row.total)}`).join(" + ") || "$0"}) = ${spendingMoney(possibleCut)}. This assumes those costs can actually be reduced; it is not guaranteed savings.`,
    "Other / review contains positive Wells Fargo deductions that did not match a category keyword. Open the transaction table to inspect them."
  ];
  spendingBody.innerHTML = `<div class="spending-controls"><button type="button" id="spendingPrevMonth" class="ghost" ${spendingMonth <= spendingMonthWindow().first ? "disabled" : ""}>← Previous</button><label>Month <input id="spendingMonth" type="month" min="${spendingMonthWindow().first}" max="${spendingMonthWindow().last}" value="${spendingMonth}"></label><button type="button" id="spendingNextMonth" class="ghost" ${spendingMonth >= spendingMonthWindow().last ? "disabled" : ""}>Next →</button><button type="button" id="spendingRefresh" class="ghost">Refresh data</button><button type="button" id="spendingSyncNow" ${spendingSyncBusy ? "disabled" : ""}>${spendingIsLocal() ? "Load latest download & sync" : "Get latest synced data"}</button>${spendingIsLocal() ? `<button type="button" id="spendingImportChecking" class="spending-import-button" ${spendingSyncBusy ? "disabled" : ""}>Import approved bank CSV</button>` : ""}<button type="button" id="spendingBudgetOpen" class="spending-plan-button">Irregular Spending</button></div>
    <p class="spending-source">Source: <strong>Budget-New.xlsx → Wells Fargo</strong> · ${spendingPayload?.updatedAt ? `Workbook updated ${spendingEscape(spendingUpdatedTime(spendingPayload.updatedAt))}` : "Local workbook connection needed"}. Only this worksheet is included for now.<br>Home computer file: <span class="spending-file-location">${spendingEscape(spendingWorkbookPath)}</span></p>
    ${spendingSyncMessage ? `<p class="spending-source" role="status">${spendingEscape(spendingSyncMessage)}</p>` : ""}
    ${spendingSearchView()}
    ${spendingError ? `<p class="spending-error">${spendingEscape(spendingError)} The local workbook reader must be running on this computer; earlier bank data is unavailable on remote devices.</p>` : ""}
    <div class="spending-metrics"><div ${spendingTip(`Sum of ${spending.length} Wells Fargo Deduct entries classified as direct purchases or services in ${spendingMonth}. Card and loan payments and own-account transfers are excluded.`)}><span>Direct spending ⓘ</span><strong>${spendingMoney(directTotal)}</strong></div><div ${spendingTip(`Sum of ${debt.length} Wells Fargo Deduct entries whose descriptions match known card or loan payment patterns. These are cash outflows, not new purchases; other accounts may have additional payments.`)}><span>Card and loan payments ⓘ</span><strong>${spendingMoney(debtTotal)}</strong></div><div ${spendingTip(`Sum of ${transfers.length} Wells Fargo Deduct entries identified as transfers between your own accounts. They move cash but are not counted as spending.`)}><span>Own-account transfers ⓘ</span><strong>${spendingMoney(transferTotal)}</strong></div><div ${spendingTip(`${spendingMoney(directTotal)} direct spending + ${spendingMoney(debtTotal)} card and loan payments + ${spendingMoney(transferTotal)} own-account transfers = ${spendingMoney(directTotal + debtTotal + transferTotal)}. Sum of the positive Wells Fargo Deduct amounts classified here; not net spending or cash flow.`)}><span>Bank outflow shown ⓘ</span><strong>${spendingMoney(directTotal + debtTotal + transferTotal)}</strong></div></div>
    <p class="spending-method">Direct spending excludes card payments and transfers to avoid treating them as new purchases. Purchases made directly on credit cards are not in this Wells Fargo sheet, so this is not a complete household-spending total.</p>
    <div class="spending-two-col"><section class="spending-card"><h3>Where the direct spending went</h3>${categories.length ? categories.map(row => `<div class="spending-category" ${spendingTip(spendingCategoryTip(row.name, spending))}><span>${spendingEscape(row.name)} ⓘ</span><strong>${spendingMoney(row.total)}</strong><div class="spending-bar"><i style="width:${directTotal ? Math.max(2, row.total / directTotal * 100) : 0}%"></i></div></div>`).join("") : "No direct-spending transactions in this month."}${customCategoriesWithoutSpending.length ? `<h4 class="spending-custom-heading">Other saved categories</h4>${customCategoriesWithoutSpending.map(row => `<div class="spending-category spending-custom-category"><span>${spendingEscape(row.name)}</span><strong>$0.00</strong><small>${row.deposits > 0 ? `${spendingMoney(row.deposits)} deposited; excluded from direct spending` : "No direct spending in this month"}</small></div>`).join("")}` : ""}</section>
    <section class="spending-card"><h3>Ways to reduce spending</h3><ul>${recommendations.map((item, index) => `<li ${spendingTip(recommendationTips[index])}>${spendingEscape(item)} ⓘ</li>`).join("")}</ul><label class="spending-target" ${spendingTip("Your editable monthly target for Wells Fargo direct spending only. It is stored in this browser and does not change your Admin bill budget or include credit-card purchases.")}>Monthly direct-spending target ⓘ <input id="spendingTarget" type="number" min="0" step="10" value="${goal || ""}" placeholder="Set a target"></label><p ${spendingTip(remaining == null ? "Enter a monthly direct-spending target to calculate the difference." : `${spendingMoney(goal)} target minus ${spendingMoney(directTotal)} direct spending = ${spendingMoney(remaining)} remaining. Negative means over target.`)}>${remaining == null ? "Set a target to see how much room remains this month." : remaining >= 0 ? `${spendingMoney(remaining)} remains under your target.` : `${spendingMoney(-remaining)} over your target.`}</p><a href="https://www.consumerfinance.gov/owning-a-home/prepare/assess-your-spending/" target="_blank" rel="noopener noreferrer">CFPB spending-tracker guidance ↗</a></section></div>
    ${spendingCardSection()}
    <section class="spending-card"><div class="spending-section-head"><h3>Wells Fargo transactions</h3><div class="spending-section-actions"><button type="button" id="openSpendingTransactions">Open full grid ↗</button></div></div><p class="spending-source">${spendingSyncMessage ? spendingEscape(spendingSyncMessage) : "The home computer checks Downloads every two hours from 9:30 AM to 5:30 PM; use the button above to load a new file now."}</p><label>Category <select id="spendingCategoryFilter"><option>All</option>${activityCategories.map(name => `<option value="${spendingEscape(name)}" ${spendingCategoryFilter === name ? "selected" : ""}>${spendingEscape(name)}</option>`).join("")}</select></label><div class="spending-table-wrap">${spendingActivityTable([...filtered].sort((a, b) => b.date.localeCompare(a.date)), "No transactions for this selection. Sync the workbook if it changed recently.", { sourceRows: rows, description: spendingDescriptionFilter, category: spendingCategoryFilter })}</div></section>`;
  spendingBody.querySelector("#spendingPrevMonth").onclick = () => loadSpending(spendingShiftMonth(spendingMonth, -1));
  spendingBody.querySelector("#spendingNextMonth").onclick = () => loadSpending(spendingShiftMonth(spendingMonth, 1));
  spendingBody.querySelector("#spendingMonth").onchange = event => loadSpending(event.target.value);
  spendingBody.querySelector("#spendingRefresh").onclick = refreshSpending;
  spendingBody.querySelector("#spendingSyncNow").onclick = syncSpendingNow;
    spendingBody.querySelector("#spendingImportChecking")?.addEventListener("click", syncCheckingCsvNow);
  spendingBody.querySelector("#spendingTarget").onchange = event => { localStorage.setItem(goalKey, String(Math.max(0, Number(event.target.value) || 0))); renderSpending(); };
  spendingBody.querySelector("#spendingCategoryFilter").onchange = event => { spendingCategoryFilter = event.target.value; renderSpending(); };
  spendingBody.querySelector("#openSpendingTransactions").onclick = () => { spendingPopupCategory = spendingCategoryFilter; spendingPopupDescriptionFilter = spendingDescriptionFilter; spendingPopupSearch = ""; renderSpendingTransactions(); spendingTransactionsDialog?.showModal(); };
  spendingBody.querySelector("#spendingSearchInput").oninput = event => { spendingSearchDraft = event.target.value; };
  spendingBody.querySelector("#spendingSearchForm").onsubmit = event => { event.preventDefault(); searchSpending(spendingSearchDraft.trim()); };
  spendingBody.querySelector("#spendingSearchClear").onclick = () => { spendingSearchRequest++; spendingSearchDraft = ""; spendingSearchQuery = ""; spendingSearchPayload = null; spendingSearchError = ""; spendingSearchLoading = false; renderSpending(); };
}

function renderSpendingTransactions() {
  if (!spendingTransactionsBody) return;
  const all = spendingPayload?.transactions || [];
  const categories = [...new Set(all.map(row => row.category))].sort();
  const rows = all.filter(row => (spendingPopupCategory === "All" || row.category === spendingPopupCategory) &&
    (!spendingPopupDescriptionFilter || row.description === spendingPopupDescriptionFilter) &&
    (!spendingPopupSearch || `${row.date} ${row.description} ${row.category}`.toLowerCase().includes(spendingPopupSearch.toLowerCase())))
    .sort((a, b) => b.date.localeCompare(a.date));
  spendingTransactionsBody.innerHTML = `<div class="spending-popup-controls"><label>Search <input id="spendingPopupSearch" type="search" placeholder="Merchant or description" value="${spendingEscape(spendingPopupSearch)}"></label><label>Category <select id="spendingPopupCategory"><option>All</option>${categories.map(category => `<option value="${spendingEscape(category)}" ${category === spendingPopupCategory ? "selected" : ""}>${spendingEscape(category)}</option>`).join("")}</select></label><button type="button" id="spendingPopupSync" ${spendingSyncBusy ? "disabled" : ""}>${spendingIsLocal() ? "Load latest download & sync" : "Get latest synced data"}</button>${spendingIsLocal() ? `<button type="button" id="spendingPopupImportChecking" ${spendingSyncBusy ? "disabled" : ""}>Import approved bank CSV</button>` : ""}</div><p>${spendingEscape(spendingMonth)} · ${rows.length} transactions · ${spendingMoney(rows.reduce((sum, row) => sum + (row.deduct || 0), 0))} deducted · ${spendingMoney(rows.reduce((sum, row) => sum + (row.deposit || 0), 0))} deposited</p>${spendingSyncMessage ? `<p class="spending-source">${spendingEscape(spendingSyncMessage)}</p>` : ""}<div class="spending-popup-table spending-table-wrap">${spendingActivityTable(rows, "No matching transactions.", { sourceRows: all, description: spendingPopupDescriptionFilter, category: spendingPopupCategory, scope: "popup" })}</div>`;
  spendingTransactionsBody.querySelector("#spendingPopupSearch").oninput = event => { const start = event.target.selectionStart; spendingPopupSearch = event.target.value; renderSpendingTransactions(); const input = spendingTransactionsBody.querySelector("#spendingPopupSearch"); input.focus(); input.setSelectionRange(start, start); };
  spendingTransactionsBody.querySelector("#spendingPopupCategory").onchange = event => { spendingPopupCategory = event.target.value; renderSpendingTransactions(); };
  spendingTransactionsBody.querySelector("#spendingPopupSync").onclick = syncSpendingNow;
  spendingTransactionsBody.querySelector("#spendingPopupImportChecking")?.addEventListener("click", syncCheckingCsvNow);
}
document.querySelector("#closeSpendingTransactionsDialog")?.addEventListener("click", () => spendingTransactionsDialog?.close());

async function searchSpending(query) {
  if (query.length < 2) { spendingSearchError = "Enter at least two characters."; renderSpending(); return; }
  const request = ++spendingSearchRequest;
  spendingSearchQuery = query;
  spendingSearchPayload = null;
  spendingSearchError = "";
  spendingSearchLoading = true;
  renderSpending();
  try {
    let payload;
    if (spendingIsLocal()) {
      try {
        const response = await fetch(`http://127.0.0.1:8765/spending-search?q=${encodeURIComponent(query)}`, { cache: "no-store" });
        payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Search failed");
      } catch { payload = await spendingFirebaseSearch(query); }
    } else payload = await spendingFirebaseSearch(query);
    if (request !== spendingSearchRequest || !spendingDialog?.open) return;
    payload.transactions = (payload.transactions || []).filter(row => spendingInWindow(String(row.date || "").slice(0, 7)));
    spendingSearchPayload = await spendingApplyCategories(payload);
  } catch (error) {
    if (request !== spendingSearchRequest || !spendingDialog?.open) return;
    spendingSearchError = error.message || "Search unavailable";
  }
  spendingSearchLoading = false;
  renderSpending();
}

function refreshSpending() {
  spendingIndexPromise = null;
  spendingYearCache.clear();
  loadSpending(spendingMonth);
}

async function syncSpendingNow() {
  if (spendingSyncBusy) return;
  spendingSyncBusy = true;
  spendingSyncMessage = spendingIsLocal() ? "Syncing the latest workbook..." : "Checking the latest encrypted data...";
  renderSpending();
  if (spendingTransactionsDialog?.open) renderSpendingTransactions();
  try {
    if (spendingIsLocal()) {
      const response = await fetch("http://127.0.0.1:8765/spending-sync", { method: "POST", cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Workbook sync failed.");
      spendingSyncMessage = result.message || "Workbook synced.";
    } else spendingSyncMessage = "Loaded the latest data synced from the home computer.";
    spendingIndexPromise = null;
    spendingYearCache.clear();
    await loadSpending(spendingMonth);
    if (spendingTransactionsDialog?.open) renderSpendingTransactions();
  } catch (error) {
    spendingSyncMessage = error instanceof TypeError && spendingIsLocal()
      ? "Cannot reach the home-computer sync helper. Existing transactions are still shown; restart the Home Heating Oil Gauge Photo Reader task, then try again."
      : error.message || "Sync failed. Check that the home computer helper is running.";
  } finally {
    spendingSyncBusy = false;
    renderSpending();
    if (spendingTransactionsDialog?.open) renderSpendingTransactions();
  }
}

async function syncCheckingCsvNow() {
  if (spendingSyncBusy || !spendingIsLocal()) return;
  spendingSyncBusy = true;
  spendingSyncMessage = "Importing posted Checking CSV transactions…";
  renderSpending();
  if (spendingTransactionsDialog?.open) renderSpendingTransactions();
  try {
    const response = await fetch("http://127.0.0.1:8765/checking-csv-sync", { method: "POST", cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Checking CSV import failed.");
    spendingSyncMessage = result.message || "Posted bank transactions imported and synced.";
    spendingIndexPromise = null;
    spendingYearCache.clear();
    await loadSpending(spendingMonth);
  } catch (error) {
    spendingSyncMessage = error instanceof TypeError
      ? "Cannot reach the home-computer import helper. Restart the Home Heating Oil Gauge Photo Reader task, then retry."
      : error.message || "Checking CSV import failed.";
  } finally {
    spendingSyncBusy = false;
    renderSpending();
    if (spendingTransactionsDialog?.open) renderSpendingTransactions();
  }
}

async function loadSpending(month) {
  if (spendingMonth && spendingMonth !== month) {
    spendingDescriptionFilter = "";
    spendingCategoryFilter = "All";
    spendingPopupDescriptionFilter = "";
    spendingPopupCategory = "All";
  }
  spendingMonth = month;
  spendingError = "";
  spendingPayload = null;
  spendingLoadCreditPurchases(month);
  renderSpending();
  if (!spendingInWindow(month)) {
    const window = spendingMonthWindow();
    spendingError = `Wells Fargo data is limited to ${window.first} through ${window.last}.`;
    renderSpending();
    return;
  }
  try {
    try { await spendingLoadCategories(); await spendingFlushCategories(); }
    catch (error) {
      const pending = spendingPendingCategories();
      spendingCategorySettings = {
        categories: [...new Set([...spendingCategorySettings.categories, ...pending.categories])],
        overrides: { ...spendingCategorySettings.overrides, ...pending.overrides }
      };
      spendingSyncMessage = `Category sync is pending: ${error.message || "Firebase unavailable."}`;
    }
    let payload;
    if (spendingIsLocal()) {
      try {
        const response = await fetch(`http://127.0.0.1:8765/spending?month=${encodeURIComponent(month)}`, { cache: "no-store" });
        payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Workbook could not be read");
        // Older running helper processes return deductions only, without deposit/deduct fields.
        if (!String(payload.source || "").includes("Wells Fargo activity") ||
            (payload.transactions || []).some(row => !("deposit" in row) || !("deduct" in row)) ||
            (month >= "2026-12" && !(payload.transactions || []).some(row => row.confirmedRunningBalance != null))) {
          payload = await spendingFirebaseMonth(month);
        }
      } catch { payload = await spendingFirebaseMonth(month); }
    } else payload = await spendingFirebaseMonth(month);
    if (spendingMonth !== month || !spendingDialog?.open) return;
    spendingPayload = await spendingApplyCategories(payload);
  } catch (error) {
    if (spendingMonth !== month || !spendingDialog?.open) return;
    spendingError = error.message || "Workbook reader unavailable";
  }
  renderSpending();
}

document.querySelector("#adminSpendingBtn")?.addEventListener("click", () => {
  if (!isAdminClient() || !spendingDialog) return;
  spendingIndexPromise = null;
  spendingYearCache.clear();
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  spendingDialog.showModal();
  loadSpending(month);
});
document.querySelector("#closeAdminSpendingDialog")?.addEventListener("click", () => spendingDialog.close());

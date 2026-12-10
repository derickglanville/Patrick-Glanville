(function () {
  const button = document.querySelector("#yorktownTaxesBtn");
  const dialog = document.querySelector("#yorktownTaxesDialog");
  const body = document.querySelector("#yorktownTaxesBody");
  if (!button || !dialog || !body) return;

  let editingId = "";
  let selectedType = "school";
  const money = value => Number(value).toLocaleString("en-US", { style: "currency", currency: "USD" });
  const labelDate = value => value ? new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
  const escape = value => escapeHtml(String(value ?? ""));

  function render() {
    if (!dialog.open || !isAdminClient()) return;
    state.yorktownTaxes = normalizeYorktownTaxes(state.yorktownTaxes);
    const records = state.yorktownTaxes.filter(record => record.type === selectedType).sort((a, b) => b.dueDate.localeCompare(a.dueDate) || a.description.localeCompare(b.description));
    const editing = records.find(record => record.id === editingId);
    const unpaid = records.filter(record => !record.paidDate);
    const paid = records.filter(record => record.paidDate);
    body.innerHTML = `
      <div class="yorktown-taxes-tabs" role="tablist" aria-label="Tax type">
        <button type="button" role="tab" data-tax-tab="school" aria-selected="${selectedType === "school"}" class="${selectedType === "school" ? "is-active" : "ghost"}">School Tax</button>
        <button type="button" role="tab" data-tax-tab="property" aria-selected="${selectedType === "property"}" class="${selectedType === "property" ? "is-active" : "ghost"}">Property Tax</button>
      </div>
      <div class="yorktown-taxes-summary">
        <span><strong>${records.length}</strong> tax payments</span>
        <span><strong>${paid.length}</strong> paid</span>
        <span><strong>${unpaid.length}</strong> awaiting payment</span>
        <span><strong>${money(unpaid.reduce((total, record) => total + record.amount, 0))}</strong> listed as future/unpaid</span>
      </div>
      <div class="yorktown-taxes-layout">
        <section class="yorktown-taxes-card">
          <h3>${selectedType === "school" ? "School Tax" : "Property Tax"} payments</h3>
          <p>Newest due date first. Select Edit to update a payment or its paid date.</p>
          <div class="yorktown-taxes-table-wrap"><table><thead><tr><th>Description</th><th>Actual payment</th><th>Due date</th><th>Paid date</th><th></th></tr></thead><tbody>
            ${records.map(record => `<tr><td>${escape(record.description)}</td><td>${money(record.amount)}</td><td>${labelDate(record.dueDate)}</td><td>${record.paidDate ? labelDate(record.paidDate) : '<span class="yorktown-unpaid">Not paid</span>'}</td><td><button type="button" class="ghost" data-tax-edit="${escape(record.id)}">Edit</button> <button type="button" class="ghost" data-tax-delete="${escape(record.id)}">Delete</button></td></tr>`).join("") || '<tr><td colspan="5">No tax payments yet.</td></tr>'}
          </tbody></table></div>
        </section>
        <form id="yorktownTaxesForm" class="yorktown-taxes-card">
          <h3>${editing ? "Edit tax payment" : "Add tax payment"}</h3>
          <label>Description<input name="description" maxlength="120" required placeholder="${selectedType === "school" ? "School tax 2027" : "Property tax 2027"}" value="${escape(editing?.description || `${selectedType === "school" ? "School tax" : "Property tax"} ${new Date().getFullYear()}`)}"></label>
          <label>Actual payment ($)<input name="amount" type="number" min="0" step="0.01" required value="${editing ? editing.amount.toFixed(2) : ""}"></label>
          <label>Due date<input name="dueDate" type="date" required value="${escape(editing?.dueDate || "")}"></label>
          <label>Paid date<input name="paidDate" type="date" value="${escape(editing?.paidDate || "")}"></label>
          <p>Leave Paid date empty for a future or unpaid tax.</p>
          <div class="yorktown-taxes-actions"><button type="submit">${editing ? "Save changes" : "Add payment"}</button>${editing ? '<button type="button" class="ghost" data-tax-cancel>Cancel</button>' : ""}</div>
        </form>
      </div>`;
  }

  function persist() {
    state.yorktownTaxes = normalizeYorktownTaxes(state.yorktownTaxes);
    saveState();
    render();
  }

  button.addEventListener("click", () => {
    if (!isAdminClient()) return;
    editingId = "";
    selectedType = "school";
    dialog.showModal();
    render();
  });
  document.querySelector("#closeYorktownTaxesDialog")?.addEventListener("click", () => dialog.close());
  body.addEventListener("click", event => {
    const tab = event.target.closest("[data-tax-tab]");
    if (tab) { selectedType = tab.dataset.taxTab; editingId = ""; render(); return; }
    const edit = event.target.closest("[data-tax-edit]");
    if (edit) { editingId = edit.dataset.taxEdit; render(); body.querySelector("#yorktownTaxesForm")?.scrollIntoView({ block: "nearest" }); return; }
    if (event.target.closest("[data-tax-cancel]")) { editingId = ""; render(); return; }
    const deletion = event.target.closest("[data-tax-delete]");
    if (deletion && ensureCurrentUser("delete a tax payment") && confirm("Delete this Yorktown tax payment?")) {
      state.yorktownTaxes = state.yorktownTaxes.filter(record => record.id !== deletion.dataset.taxDelete);
      editingId = "";
      persist();
    }
  });
  body.addEventListener("submit", event => {
    if (event.target.id !== "yorktownTaxesForm") return;
    event.preventDefault();
    if (!ensureCurrentUser("save a tax payment")) return;
    const form = event.target;
    const field = name => form.elements.namedItem(name).value.trim();
    const amount = Number(field("amount"));
    if (!field("description") || !field("dueDate") || !Number.isFinite(amount) || amount < 0) return;
    const record = { id: editingId || crypto.randomUUID(), type: selectedType, description: field("description"), amount, dueDate: field("dueDate"), paidDate: field("paidDate") };
    const index = state.yorktownTaxes.findIndex(item => item.id === editingId);
    if (index >= 0) state.yorktownTaxes[index] = record;
    else state.yorktownTaxes.push(record);
    editingId = "";
    persist();
  });
  window.renderYorktownTaxes = render;
})();

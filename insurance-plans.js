(function () {
  const button = document.querySelector("#insurancePlansBtn");
  const dialog = document.querySelector("#insurancePlansDialog");
  const body = document.querySelector("#insurancePlansBody");
  if (!button || !dialog || !body) return;

  let selected = "homesite";
  let editingId = "";
  const money = amount => (Number(amount) || 0).toLocaleString(undefined, { style: "currency", currency: "USD" });
  const today = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };
  const dateLabel = date => date ? new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "—";
  const plan = () => state.insurancePlans[selected];
  const escape = value => escapeHtml(String(value ?? ""));

  function render() {
    if (!dialog.open || !isAdminClient()) return;
    state.insurancePlans = normalizeInsurancePlans(state.insurancePlans);
    const current = plan();
    const records = [...current.records].sort((a, b) => a.date.localeCompare(b.date));
    const planned = records.filter(record => record.status === "Planned" && record.amount > 0);
    const paid = records.filter(record => record.status === "Paid");
    const next = planned.find(record => record.date >= today());
    const edit = records.find(record => record.id === editingId);
    body.innerHTML = `
      <div class="insurance-tabs" role="tablist" aria-label="Insurance plan">
        <button type="button" role="tab" data-insurance-tab="homesite" aria-selected="${selected === "homesite"}" class="${selected === "homesite" ? "is-active" : "ghost"}">Homesite · Home</button>
        <button type="button" role="tab" data-insurance-tab="geico" aria-selected="${selected === "geico"}" class="${selected === "geico" ? "is-active" : "ghost"}">GEICO · Auto</button>
      </div>
      <p class="insurance-plan-note"><strong>${escape(current.provider)}</strong> · ${escape(current.note)}${selected === "homesite" ? " Planned home payments receive an email reminder three days before the due date (the preceding Friday if that falls on a weekend)." : ""}</p>
      <div class="insurance-summary">
        <article><span>Next planned payment</span><strong>${next ? money(next.amount) : "None listed"}</strong><small>${next ? dateLabel(next.date) : "Add a future date when known"}</small></article>
        <article><span>Scheduled in this list</span><strong>${money(records.reduce((sum, record) => sum + record.amount, 0))}</strong><small>${records.length} plan months shown</small></article>
        <article><span>Marked paid</span><strong>${money(paid.reduce((sum, record) => sum + record.amount, 0))}</strong><small>${paid.length} payment${paid.length === 1 ? "" : "s"}</small></article>
        <article><span>Still planned</span><strong>${money(planned.reduce((sum, record) => sum + record.amount, 0))}</strong><small>Listed payments only</small></article>
      </div>
      <div class="insurance-layout">
        <section class="insurance-card insurance-records"><h3>Payment schedule</h3><div class="insurance-table-wrap"><table><thead><tr><th>Due date</th><th>Amount</th><th>Status</th><th>Paid date</th><th>Note</th><th>Actions</th></tr></thead><tbody>
          ${records.map(record => `<tr class="${record.status === "Paid" ? "is-paid" : ""}"><td>${dateLabel(record.date)}</td><td>${record.amount ? money(record.amount) : "—"}</td><td>${escape(record.status)}</td><td>${dateLabel(record.paidDate)}</td><td>${escape(record.note)}</td><td><button type="button" class="ghost" data-insurance-edit="${escape(record.id)}">Edit</button> <button type="button" class="ghost" data-insurance-delete="${escape(record.id)}">Delete</button></td></tr>`).join("") || '<tr><td colspan="6">No payments listed.</td></tr>'}
        </tbody></table></div></section>
        <form id="insuranceRecordForm" class="insurance-card">
          <h3>${edit ? "Update payment" : "Add a payment"}</h3>
          <div class="insurance-fields">
            <label>Due date<input name="date" type="date" required value="${escape(edit?.date || "")}"></label>
            <label>Amount ($)<input name="amount" type="number" min="0" step="0.01" required value="${edit ? edit.amount.toFixed(2) : ""}"></label>
            <label>Status<select name="status">${["Planned", "Paid", "No payment due"].map(status => `<option${(edit?.status || "Planned") === status ? " selected" : ""}>${status}</option>`).join("")}</select></label>
            <label>Paid date<input name="paidDate" type="date" value="${escape(edit?.paidDate || "")}"></label>
          </div>
          <label>Note<input name="note" maxlength="300" value="${escape(edit?.note || "")}" placeholder="Statement, confirmation, or plan change"></label>
          <div class="insurance-form-actions"><button type="submit">${edit ? "Save changes" : "Add payment"}</button>${edit ? '<button type="button" class="ghost" data-insurance-cancel>Cancel</button>' : ""}</div>
          <p class="insurance-plan-note">Dates and amounts are the payment plan you supplied. Mark a payment Paid after it clears; no payment is assumed paid automatically.</p>
        </form>
      </div>`;
  }

  function persist() {
    state.insurancePlans = normalizeInsurancePlans(state.insurancePlans);
    saveState();
    render();
  }

  button.addEventListener("click", () => {
    if (!isAdminClient()) return;
    selected = "homesite";
    editingId = "";
    dialog.showModal();
    render();
  });
  document.querySelector("#closeInsurancePlansDialog")?.addEventListener("click", () => dialog.close());
  body.addEventListener("click", event => {
    const tab = event.target.closest("[data-insurance-tab]");
    if (tab) { selected = tab.dataset.insuranceTab; editingId = ""; render(); return; }
    const edit = event.target.closest("[data-insurance-edit]");
    if (edit) { editingId = edit.dataset.insuranceEdit; render(); body.querySelector("#insuranceRecordForm")?.scrollIntoView({ block: "nearest" }); return; }
    if (event.target.closest("[data-insurance-cancel]")) { editingId = ""; render(); return; }
    const deletion = event.target.closest("[data-insurance-delete]");
    if (deletion && confirm("Delete this insurance payment record?")) {
      plan().records = plan().records.filter(record => record.id !== deletion.dataset.insuranceDelete);
      editingId = "";
      persist();
    }
  });
  body.addEventListener("submit", event => {
    if (event.target.id !== "insuranceRecordForm") return;
    event.preventDefault();
    const form = event.target;
    const field = name => form.elements.namedItem(name).value;
    const status = field("status");
    const amount = Number(field("amount"));
    if (!field("date") || !Number.isFinite(amount) || amount < 0 || (status === "No payment due" && amount !== 0)) {
      alert("Enter a valid due date and amount. Use $0 for a month with no payment due.");
      return;
    }
    const record = { id: editingId || crypto.randomUUID(), date: field("date"), amount, status, paidDate: status === "Paid" ? field("paidDate") : "", note: field("note").trim() };
    const index = plan().records.findIndex(item => item.id === editingId);
    if (index >= 0) plan().records[index] = record;
    else plan().records.push(record);
    editingId = "";
    persist();
  });
  window.renderInsurancePlans = render;
  window.closeInsurancePlans = () => { if (dialog.open) dialog.close(); };
})();

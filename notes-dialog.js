"use strict";

function renderAdminNotesRemindersDialog() {
  if (!adminNotesRemindersBody) return;
  const notes = Array.isArray(state.adminNotesReminders) ? state.adminNotesReminders : [];
  const insurance = isAdminClient() ? Object.entries(normalizeInsurancePlans(state.insurancePlans)).flatMap(([provider, plan]) =>
    plan.records.filter(record => record.amount > 0).map(record => ({
      id: `insurance:${provider}:${record.id}`, title: `${provider === "homesite" ? "Homesite home" : "GEICO auto"} insurance · ${Number(record.amount).toLocaleString("en-US", { style: "currency", currency: "USD" })}`,
      date: record.date, dueDate: record.date, status: record.status === "Paid" ? "Done" : "Open",
      priority: "Normal", category: "Insurance", representative: plan.provider,
      objective: `${plan.type} payment`, reminder: record.status === "Paid" ? "Payment marked paid" : `Payment due · open Home & Auto Insurance to update it${provider === "homesite" ? "; email reminder 3 days before due" : ""}`,
      insuranceProvider: provider
    }))) : [];
  const all = [...notes, ...insurance];
  const today = getLocalIsoDate(new Date());
  const soon = getLocalIsoDate(new Date(Date.now() + 7 * 86400000));
  const isClosed = entry => ["Done", "Closed"].includes(entry.status);
  const open = all.filter(entry => !isClosed(entry));
  const dueSoon = open.filter(entry => entry.dueDate && entry.dueDate <= soon);
  const completed = all.filter(isClosed);
  const views = [
    ["upcoming", "Due soon", dueSoon.length],
    ["overview", "Overview", all.length],
    ["all", "All records", all.length],
    ["completed", "Completed", completed.length]
  ];
  const query = adminNotesReminderSearch.trim().toLowerCase();
  let entries = all.filter(entry => {
    if (adminNotesReminderView === "overview" && isClosed(entry)) return false;
    if (adminNotesReminderView === "upcoming" && !dueSoon.includes(entry)) return false;
    if (adminNotesReminderView === "completed" && !isClosed(entry)) return false;
    if (adminNotesReminderView === "all" && adminNotesReminderStatus !== "All" && entry.status !== adminNotesReminderStatus) return false;
    return !query || `${entry.title} ${entry.category} ${entry.representative} ${entry.objective} ${entry.reminder}`.toLowerCase().includes(query);
  });
  entries = [...entries].sort((a, b) => {
    if (isClosed(a) !== isClosed(b)) return isClosed(a) ? 1 : -1;
    return `${a.dueDate || a.date || "9999-12-31"}`.localeCompare(`${b.dueDate || b.date || "9999-12-31"}`);
  });
  const selected = entries.find(entry => entry.id === adminNotesReminderSelectedId && !entry.insuranceProvider) || entries.find(entry => !entry.insuranceProvider) || null;
  adminNotesReminderSelectedId = selected?.id || "";
  const prettyDate = value => value ? new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "numeric", day: "numeric", year: "2-digit" }) : "No date";
  const selectedDue = selected?.dueDate ? (selected.dueDate < today ? "Overdue" : selected.dueDate <= soon ? "Due soon" : "Scheduled") : "No due date";
  const statusOptions = ["Open", "In progress", "Waiting", "Done", "Closed"];
  const priorityOptions = ["Low", "Normal", "High", "Urgent"];
  const insuranceRow = entry => `<tr class="gather-notes-item ${entry.id === selected?.id ? "selected" : ""}" data-admin-note-id="${escapeAttribute(entry.id)}"><td><button type="button" class="gather-notes-open" title="Open Home & Auto Insurance">${escapeHtml(entry.title)}</button></td><td>${escapeHtml(prettyDate(entry.date))}</td><td>${escapeHtml(prettyDate(entry.dueDate))}</td><td>${escapeHtml(entry.status)}</td><td>—</td><td>Insurance</td><td>${escapeHtml(entry.reminder)}</td></tr>`;
  adminNotesRemindersBody.innerHTML = `
    <div class="gather-notes-shell">
      <aside class="gather-notes-rail" aria-label="Notes and reminders views">
        <div class="gather-notes-mark" aria-hidden="true">3G<span>·</span></div>
        <p class="gather-notes-kicker">YOUR ADMIN JOURNAL</p>
        <nav>${views.map(([key, label, count]) => `<button type="button" class="gather-notes-nav ${adminNotesReminderView === key ? "active" : ""}" data-notes-view="${key}" aria-current="${adminNotesReminderView === key ? "page" : "false"}"><span>${label}</span><b>${count}</b></button>`).join("")}</nav>
        <p class="gather-notes-rail-tip">Keep the next action and due date in one place.</p>
      </aside>
      <main class="gather-notes-main">
        <div class="gather-notes-heading"><div><p class="gather-notes-eyebrow">FOLLOW-UPS, THOUGHTFULLY TRACKED</p><h3>${adminNotesReminderView === "overview" ? "Your priorities, at a glance." : adminNotesReminderView === "upcoming" ? "What needs attention soon." : adminNotesReminderView === "completed" ? "Finished follow-ups." : "Your notes and reminders."}</h3><p>Choose a record to review or update it.</p></div><button type="button" id="addAdminNotesReminderBtn" class="gather-notes-primary">+ Add New</button></div>
        <div class="gather-notes-stats"><article><small>Open follow-ups</small><strong>${open.length}</strong><span>Still in progress</span></article><article><small>Due within 7 days</small><strong>${dueSoon.length}</strong><span>Including overdue items</span></article><article><small>Completed</small><strong>${completed.length}</strong><span>Done or closed</span></article></div>
        <div class="gather-notes-controls"><label class="gather-notes-search"><span>Search records</span><input id="adminNotesReminderSearch" type="search" aria-label="Search records" value="${escapeAttribute(adminNotesReminderSearch)}" placeholder="Case, meeting, person, or next action"></label>${adminNotesReminderView === "all" ? `<label><span>Status</span><select id="adminNotesReminderStatus">${["All", ...statusOptions].map(status => `<option${status === adminNotesReminderStatus ? " selected" : ""}>${status}</option>`).join("")}</select></label>` : ""}</div>
        <div class="gather-notes-workspace">
          <section class="gather-notes-list-panel" aria-label="Records">
            <div class="gather-notes-section-title"><h4>${adminNotesReminderView === "overview" ? "Next on your list" : adminNotesReminderView === "upcoming" ? "Due soon" : adminNotesReminderView === "completed" ? "Completed records" : "All records"}</h4><span>${entries.length} shown</span></div>
            <div class="gather-notes-list">${entries.length ? `<table class="gather-notes-table"><thead><tr><th>Record</th><th>Date</th><th>Due</th><th>Status</th><th>Priority</th><th>Category</th><th>Next action</th></tr></thead><tbody>${entries.map(entry => entry.insuranceProvider ? insuranceRow(entry) : `<tr class="gather-notes-item ${entry.id === selected?.id ? "selected" : ""}" data-admin-note-id="${escapeAttribute(entry.id)}"><td><button type="button" class="gather-notes-open" title="Open ${escapeAttribute(entry.title || "Untitled note")}" aria-current="${entry.id === selected?.id ? "true" : "false"}">${escapeHtml(entry.title || "Untitled note")}</button></td><td>${escapeHtml(prettyDate(entry.date))}</td><td class="gather-notes-due-cell"><input class="gather-notes-inline gather-notes-inline-due" data-inline-note-field="dueDate" type="date" value="${escapeAttribute(entry.dueDate || "")}" aria-label="Due date for ${escapeAttribute(entry.title || "Untitled note")}" title="Change the due date; saves automatically. Clear to remove the due date."></td><td><select class="gather-notes-inline" data-inline-note-field="status" aria-label="Status for ${escapeAttribute(entry.title || "Untitled note")}">${statusOptions.map(status => `<option${status === entry.status ? " selected" : ""}>${status}</option>`).join("")}</select></td><td><select class="gather-notes-inline" data-inline-note-field="priority" aria-label="Priority for ${escapeAttribute(entry.title || "Untitled note")}">${priorityOptions.map(priority => `<option${priority === entry.priority ? " selected" : ""}>${priority}</option>`).join("")}</select></td><td><input class="gather-notes-inline" data-inline-note-field="category" value="${escapeAttribute(entry.category)}" aria-label="Category for ${escapeAttribute(entry.title || "Untitled note")}" maxlength="80"></td><td class="gather-notes-action-cell" title="${escapeAttribute(entry.reminder || entry.objective || "")}">${escapeHtml(entry.reminder || entry.objective || "—")}</td></tr>`).join("")}</tbody></table>` : '<p class="gather-notes-empty">No records match this view. Try another view or add a record.</p>'}</div>
          </section>
          <section class="gather-notes-detail" aria-label="Selected record">${selected ? `<div class="gather-notes-detail-head"><div><p class="gather-notes-eyebrow">EDIT SELECTED RECORD</p><h4>${escapeHtml(selected.title || "Untitled note")}</h4></div><span class="gather-notes-due-tag ${selectedDue === "Overdue" ? "overdue" : ""}">${escapeHtml(selectedDue)}</span></div><div class="gather-notes-form"><div class="gather-notes-fields"><label>Title<input class="admin-note-title" value="${escapeAttribute(selected.title)}" placeholder="Case, meeting, or follow-up"></label><label>Category<input class="admin-note-category-input" value="${escapeAttribute(selected.category)}" placeholder="Financial case"></label><label class="wide">Representative / contact<input class="admin-note-representative" value="${escapeAttribute(selected.representative)}" placeholder="Name or contact"></label><label>Record date<input class="admin-note-date" type="date" value="${escapeAttribute(selected.date)}"></label><label>Due date<input class="admin-note-due-date" type="date" value="${escapeAttribute(selected.dueDate)}" title="Gmail reminder one day before the due date (Friday for Saturday, Sunday, or Monday due dates)."></label><label>Status<select class="admin-note-status-input">${statusOptions.map(status => `<option${status === selected.status ? " selected" : ""}>${status}</option>`).join("")}</select></label><label>Priority<select class="admin-note-priority-input">${priorityOptions.map(priority => `<option${priority === selected.priority ? " selected" : ""}>${priority}</option>`).join("")}</select></label></div><div class="gather-notes-texts"><label>Objective<textarea class="admin-note-objective" rows="2" placeholder="What needs to be decided or resolved?">${escapeHtml(selected.objective)}</textarea></label><label>Next action / reminder<textarea class="admin-note-reminder" rows="2" placeholder="What happens next?">${escapeHtml(selected.reminder)}</textarea></label></div><div class="gather-notes-actions"><small>${selected.updatedAt ? `Saved ${escapeHtml(formatDateTime(selected.updatedAt))}` : "Ready to update"}</small><div><button type="button" class="gather-notes-delete">Delete</button><button type="button" class="gather-notes-primary gather-notes-save">Save Changes</button></div></div></div>` : '<div class="gather-notes-detail-placeholder"><strong>Select a record</strong><p>Its details and edit controls will appear here.</p></div>'}</section>
        </div>
        <p class="gather-notes-sync-note">Notes changes save to Admin shared storage and the local backup. Note reminders email one day before due; Homesite home insurance reminders email three days before due. Insurance payments open in Home &amp; Auto Insurance.</p>
      </main>
    </div>`;
  adminNotesRemindersBody.querySelectorAll("[data-notes-view]").forEach(button => button.addEventListener("click", () => { adminNotesReminderView = button.dataset.notesView; adminNotesReminderSelectedId = ""; renderAdminNotesRemindersDialog(); }));
  adminNotesRemindersBody.querySelectorAll(".gather-notes-item").forEach(row => row.addEventListener("click", event => {
    const insuranceEntry = insurance.find(entry => entry.id === row.dataset.adminNoteId);
    if (insuranceEntry) { document.querySelector("#insurancePlansBtn")?.click(); return; }
    if (event.target.closest("input, select")) return;
    adminNotesReminderSelectedId = row.dataset.adminNoteId;
    renderAdminNotesRemindersDialog();
  }));
  adminNotesRemindersBody.querySelectorAll(".gather-notes-inline").forEach(control => control.addEventListener("change", () => {
    const row = control.closest("[data-admin-note-id]");
    const entry = state.adminNotesReminders.find(item => item.id === row?.dataset.adminNoteId);
    const field = control.dataset.inlineNoteField;
    if (!entry || !["dueDate", "status", "priority", "category"].includes(field)) return;
    if (!ensureCurrentUser("update a note or reminder")) { control.value = entry[field] || ""; return; }
    const value = control.value.trim();
    if (field === "category" && !value) { control.value = entry.category; return; }
    if (field === "dueDate" && value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) { control.value = entry.dueDate || ""; return; }
    if (entry[field] === value) return;
    Object.assign(entry, normalizeAdminNotesReminder({ ...entry, [field]: value, updatedAt: new Date().toISOString() }));
    adminNotesReminderSelectedId = entry.id;
    saveState();
    renderAdminNotesRemindersDialog();
  }));
  adminNotesRemindersBody.querySelector("#adminNotesReminderSearch")?.addEventListener("input", event => { const position = event.target.selectionStart; adminNotesReminderSearch = event.target.value; renderAdminNotesRemindersDialog(); const input = adminNotesRemindersBody.querySelector("#adminNotesReminderSearch"); input?.focus(); input?.setSelectionRange(position, position); });
  adminNotesRemindersBody.querySelector("#adminNotesReminderStatus")?.addEventListener("change", event => { adminNotesReminderStatus = event.target.value; adminNotesReminderSelectedId = ""; renderAdminNotesRemindersDialog(); });
  adminNotesRemindersBody.querySelector("#addAdminNotesReminderBtn")?.addEventListener("click", () => {
    if (!ensureCurrentUser("add a note or reminder")) return;
    const record = normalizeAdminNotesReminder({ id: crypto.randomUUID(), title: "New note or reminder", date: today, dueDate: "", status: "Open", priority: "Normal", updatedAt: new Date().toISOString() });
    state.adminNotesReminders.unshift(record);
    saveState();
    adminNotesReminderView = "all"; adminNotesReminderStatus = "All"; adminNotesReminderSearch = ""; adminNotesReminderSelectedId = record.id;
    renderAdminNotesRemindersDialog();
    adminNotesRemindersBody.querySelector(".admin-note-title")?.focus();
  });
  adminNotesRemindersBody.querySelector(".gather-notes-save")?.addEventListener("click", () => {
    if (!ensureCurrentUser("update a note or reminder")) return;
    const entry = state.adminNotesReminders.find(item => item.id === adminNotesReminderSelectedId);
    if (!entry) return;
    const root = adminNotesRemindersBody;
    Object.assign(entry, normalizeAdminNotesReminder({ ...entry,
      title: root.querySelector(".admin-note-title").value,
      category: root.querySelector(".admin-note-category-input").value,
      date: root.querySelector(".admin-note-date").value,
      dueDate: root.querySelector(".admin-note-due-date").value,
      status: root.querySelector(".admin-note-status-input").value,
      priority: root.querySelector(".admin-note-priority-input").value,
      representative: root.querySelector(".admin-note-representative").value,
      objective: root.querySelector(".admin-note-objective").value,
      reminder: root.querySelector(".admin-note-reminder").value,
      updatedAt: new Date().toISOString()
    }));
    saveState(); renderAdminNotesRemindersDialog();
  });
  adminNotesRemindersBody.querySelector(".gather-notes-delete")?.addEventListener("click", () => {
    const entry = state.adminNotesReminders.find(item => item.id === adminNotesReminderSelectedId);
    if (!entry || !ensureCurrentUser("delete a note or reminder") || !confirm(`Delete "${entry.title || "this note"}"?`)) return;
    state.adminNotesReminders = state.adminNotesReminders.filter(item => item.id !== entry.id);
    adminNotesReminderSelectedId = ""; saveState(); renderAdminNotesRemindersDialog();
  });
}

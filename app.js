const PATRICK_STORAGE_KEY = "patrick-glanville-support-tracker-v1";
const THEODORE_STORAGE_KEY = "theodore-glanville-support-tracker-v1";
const ADMIN_STORAGE_KEY = "admin-glanville-support-tracker-v1";
const PATRICK_WATCH_STORAGE_KEY = "patrick-glanville-patrick-watch-v1";
const THEODORE_WATCH_STORAGE_KEY = "theodore-glanville-client-watch-v1";
const ADMIN_WATCH_STORAGE_KEY = "admin-glanville-client-watch-v1";
const PATRICK_TASK_VIEW_KEY = "patrick-glanville-task-view-v1";
const THEODORE_TASK_VIEW_KEY = "theodore-glanville-task-view-v1";
const ADMIN_TASK_VIEW_KEY = "admin-glanville-task-view-v1";
const DATA_VERSION = 2026092702;
const PANEL_VISIBILITY_VERSION = 2026071302;
const TASK_GROUP_COLLAPSE_VERSION = 2026070101;
const BUILD_INFO = {
  commit: "working-tree",
  timestamp: "2026-07-06T10:00:00-04:00",
  builtAt: "2026-07-06T10:00:00-04:00",
  label: "Local build"
};
const GITHUB_COMMIT_API = "https://api.github.com/repos/derickglanville/Patrick-Glanville/commits/main";
const SUPABASE_TABLE = "tracker_state";
const FIREBASE_REFRESH_SIGNAL_TABLE = "tracker_refresh_signals";
const FIREBASE_ARCHIVE_SUBCOLLECTION = "archives";
const FIREBASE_ARCHIVE_FIELDS = ["billSnapshots", "billAuditLog", "history"];
const FIREBASE_ARCHIVE_CHUNK_MAX_BYTES = 700000;
const PATRICK_SUPABASE_STATE_ID = "patrick-glanville";
const THEODORE_SUPABASE_STATE_ID = "theodore-glanville";
const ADMIN_SUPABASE_STATE_ID = "admin-glanville";
const SUPABASE_SAVE_DELAY_MS = 700;
const JSON_BACKUP_SAVE_DELAY_MS = 900;
const JSON_BACKUP_DB_NAME = "tracker-json-backup-handles-v1";
const JSON_BACKUP_STORE_NAME = "handles";
const EXPENDITURE_IMPORT_DIRECTORY_HANDLE_KEY = "admin-expenditures-import-directory";
const PATRICK_REMOTE_UPDATED_AT_KEY = "patrick-glanville-remote-updated-at-v1";
const THEODORE_REMOTE_UPDATED_AT_KEY = "theodore-glanville-remote-updated-at-v1";
const ADMIN_REMOTE_UPDATED_AT_KEY = "admin-glanville-remote-updated-at-v1";
const URGENCY_REPORT_HELPER_URL = "http://127.0.0.1:8767";
const DERIC_EMAIL = "dglanville@gmail.com";
const DERIC_PIN = "3141";
const THEODORE_CLIENT_ACCESS_PIN = "3141";
const ADMIN_CLIENT_ACCESS_PIN = "314123";
const ADMIN_BILL_SMS_DEFAULT_TIME = "18:30";
const PATRICK_EMAIL = "patrick.glanville@gmail.com";
const THEODORE_EMAIL = "theodore.glanville@gmail.com";
const ADMIN_EMAIL = DERIC_EMAIL;
const EMAIL_REPORT_RECIPIENTS = [
  DERIC_EMAIL,
  PATRICK_EMAIL
];
const adminBillSmsHelperState = {
  attempted: false,
  loading: false,
  available: false,
  enabled: false,
  sendTime: ADMIN_BILL_SMS_DEFAULT_TIME,
  message: "Checking local SMS helper..."
};
const clientConfigs = {
  patrick: {
    id: "patrick",
    shortName: "Patrick",
    fullName: "Patrick Glanville",
    title: "3G Budget and Notifications",
    browserTitle: "Budget & Notifications",
    lede: "Tracking dashboard for transportation, income, benefits, family communication, and home-safety tasks.",
    storageKey: PATRICK_STORAGE_KEY,
    watchKey: PATRICK_WATCH_STORAGE_KEY,
    taskViewKey: PATRICK_TASK_VIEW_KEY,
    supabaseStateId: PATRICK_SUPABASE_STATE_ID,
    remoteUpdatedAtKey: PATRICK_REMOTE_UPDATED_AT_KEY,
    requiresAccessPin: false,
    supportsReports: true,
    supportsLifeAdmin: true,
    overviewCards: [
      { label: "Car repair estimate", value: "$6,000", detail: "2023 Kia damaged while working Uber Eats" },
      { label: "Loan balance", value: "$15,000", detail: "Clarify lender, hardship options, and status" },
      { label: "Primary risk", value: "No transport", detail: "Compare bicycle, Turo, and rental costs against actual income" },
      { label: "Support needs", value: "Anxiety", detail: "Track mental health, honesty, and Plan B steps" }
    ]
  },
  theodore: {
    id: "theodore",
    shortName: "Derick",
    fullName: "Derick Glanville",
    title: "3G Budget and Notifications",
    browserTitle: "Budget & Notifications",
    lede: "A focused dashboard for tracking work, expenses, and daily follow-through.",
    storageKey: THEODORE_STORAGE_KEY,
    watchKey: THEODORE_WATCH_STORAGE_KEY,
    taskViewKey: THEODORE_TASK_VIEW_KEY,
    supabaseStateId: THEODORE_SUPABASE_STATE_ID,
    remoteUpdatedAtKey: THEODORE_REMOTE_UPDATED_AT_KEY,
    requiresAccessPin: true,
    supportsReports: false,
    supportsLifeAdmin: false,
    overviewCards: [
      { label: "Immediate income goal", value: "Food industry work", detail: "Target restaurants, prep, dish, cafeteria, catering, and kitchen support jobs" },
      { label: "Training priority", value: "Stay current", detail: "Resume paying for physical training sessions on a consistent schedule" },
      { label: "Primary risk", value: "Income instability", detail: "Keep job applications and follow-ups moving until steady pay begins" },
      { label: "Support needs", value: "Daily structure", detail: "Track check-ins, next actions, and completed items each day" }
    ]
  },
  admin: {
    id: "admin",
    shortName: "Admin",
    fullName: "Admin",
    title: "3G Budget and Notifications",
    browserTitle: "Budget & Notifications",
    lede: "An administrative dashboard for managing monthly bills, follow-through, and shared household financial actions.",
    storageKey: ADMIN_STORAGE_KEY,
    watchKey: ADMIN_WATCH_STORAGE_KEY,
    taskViewKey: ADMIN_TASK_VIEW_KEY,
    supabaseStateId: ADMIN_SUPABASE_STATE_ID,
    remoteUpdatedAtKey: ADMIN_REMOTE_UPDATED_AT_KEY,
    requiresAccessPin: true,
    supportsReports: false,
    supportsLifeAdmin: false,
    overviewCards: [
      { label: "Monthly Budget Fund", value: "$5,000", detail: "Track whether the monthly fund covers all listed obligations" },
      { label: "Primary action", value: "Pay monthly bills", detail: "Keep due dates, paid dates, and balances organized in one place" },
      { label: "Primary risk", value: "Coverage gap", detail: "Watch for months where MBF does not cover total bill amounts" },
      { label: "Support needs", value: "Admin discipline", detail: "Maintain current paid status, due dates, and notes for every account" }
    ]
  }
};
const MEDICATION_LIST_TASK_TITLE = "Create medication list with dosage and refill dates";
const HEALTH_INSURANCE_TASK_TITLE = "Get health insurance before current coverage expires";
const DEPRESSION_TASK_TITLE = "Assess depression and anxiety impact on job search";
const ETHOS_TASK_TITLE = "Look into life insurance through Ethos";
const TOP_TODO_LIST_TITLE = "Priority To-Do List";
const DAILY_PROJECT_MANAGER_TITLE = "Daily Action Project Manager";
const MEDICATION_REFILL_ALERT_WINDOW_DAYS = 7;
let supabaseClient = null;
let supabaseEnabled = false;
let supabaseStatus = "Checking Firebase Firestore availability";
let supabaseSaveTimer = null;
let supabaseInitTimeout = null;
let supabaseInitStartedAt = 0;
let remoteUpdatedAt = "";
let applyingRemoteState = false;
let sharedStateUnsubscribe = null;
let sharedStateListenerId = "";
let pendingLocalSharedSaveAt = "";
let localCacheWriteFailed = false;
let refreshSignalUnsubscribe = null;
let refreshSignalListenerId = "";
let lastSeenRefreshSignalAt = "";
let sharedSaveInFlight = null;
let selectedBillIds = new Set();
const DEVICE_SESSION_ID = `session-${Math.random().toString(36).slice(2)}-${Date.now()}`;
let jsonBackupHandle = null;
let jsonBackupSaveTimer = null;
let jsonBackupMeta = null;
let jsonBackupDbPromise = null;
let jsonBackupLoadedClientId = "";
let currentJsonBackupComparison = {
  fromId: "",
  toId: ""
};
let billSyncAlertState = null;
const MONTHLY_BILL_EDITOR_SELECTORS = [
  ".bill-name",
  ".bill-apr",
  ".bill-previous-balance",
  ".bill-current-balance",
  ".bill-credit-limit",
  ".bill-amount",
  ".bill-paid-amount",
  ".bill-transaction-number",
  ".bill-due",
  ".bill-paid-date",
  ".bill-status",
  ".bill-notes"
];
const allowedUsers = [
  { name: "Deric Glanville", email: DERIC_EMAIL },
  { name: "Patrick Glanville", email: PATRICK_EMAIL },
  { name: "Courtney Glanville", email: "courtney.glanville@gmail.com" },
  { name: "Georgette Hemmings", email: "hemmgeor@gmail.com" }
];
const baseCategories = [
  "Priority to-do list",
  "Daily action manager",
  "Job - CloudResearch",
  "Job - Data Annotation",
  "Job - Easy Money (HEB, Walmart, Home Depot, Kroger)",
  "Job - Teaching Assistance",
  "Job - Mercor",
  "Job - Micro1",
  "Job - Outlier",
  "Job - Prolific",
  "Career strategy",
  "Job barriers",
  "Income pathways",
  "N/A",
  "Accountability",
  "Benefits",
  "Cash",
  "Debt",
  "Debt - lender hardship",
  "Family",
  "Health",
  "Home safety",
  "Household tasks",
  "Income",
  "Insurance",
  "Medical bills",
  "Plan",
  "Transportation",
  "Transportation - Turo rental",
  "Vehicle"
];
const statusOptions = ["N/A", "Not started", "In progress", "Waiting", "Blocked", "On-Hold", "Done"];
const priorityOptions = ["Urgent", "High", "Medium", "Low"];
const billStatusOptions = ["Unpaid", "Scheduled", "Paid", "Paid Off", "Fully Paid", "Deferred", "Past due", "N/A"];
const ADMIN_BILL_SIMULATION_SEED = [
  ["Bank of America", 5293.64], ["Citi Simplicity", 2611.20], ["Lowe's", 2327.59],
  ["American Express", 7279.16], ["Barclay View (Uber)", 665.10], ["Amazon - Chase", 3800.00],
  ["Citi Bank - Money", 718.89], ["Best Buy", 769.98], ["Amex Centurion", 995.14],
  ["Key Bank", 1528.35], ["Wells Fargo Credit", 1074.00], ["Citizen Bank", 666.89],
  ["QuickSilver-CapOne", 663.54], ["CareCredit", -1040.48], ["Apple Card", 2400.00]
].map(([name, projectedBalance]) => ({
  key: buildBudgetBillTemplateKey(name), name, projectedBalance
}));
const VERIZON_BILL_HISTORY = [
  { month: "2026-02", total: 194.24, currentCharges: 194.24, previousBalance: 0, billingPeriod: "Jan 8 - Feb 7, 2026", dueDate: "Feb 27, 2026", autoPayDate: "Feb 27, 2026", pdfFile: "MyBill_02.07.2026.pdf", note: "Baseline bill before Theodore, Georgette, and Patrick were added." },
  { month: "2026-03", total: 184.24, currentCharges: 184.24, previousBalance: 0, billingPeriod: "Feb 8 - Mar 7, 2026", dueDate: "Mar 30, 2026", autoPayDate: "Mar 27, 2026", pdfFile: "MyBill_03.07.2026.pdf", note: "Down $10.00 from February; still the pre-added-line baseline." },
  { month: "2026-04", total: 318.95, currentCharges: 318.95, previousBalance: 0, billingPeriod: "Mar 8 - Apr 7, 2026", dueDate: "Apr 29, 2026", autoPayDate: "Apr 27, 2026", pdfFile: "MyBill_04.07.2026.pdf", note: "Up $134.71. Theodore and Georgette first appear as new plan/device lines ($68.39 and $85.29); other plan changes and credits offset part of their impact." },
  { month: "2026-05", total: 310.17, currentCharges: 310.17, previousBalance: 0, billingPeriod: "Apr 8 - May 7, 2026", dueDate: "May 30, 2026", autoPayDate: "May 27, 2026", pdfFile: "MyBill_05.07.2026.pdf", note: "Down $8.78, but the added Theodore and Georgette lines remained on the account." },
  { month: "2026-06", total: 268.88, currentCharges: 268.88, previousBalance: 0, billingPeriod: "May 8 - Jun 7, 2026", dueDate: "Jun 29, 2026", autoPayDate: "Jun 27, 2026", pdfFile: "MyBill_06.07.2026.pdf", note: "Down $41.29; this is the last statement before Patrick first appears as an added line." },
  { month: "2026-07", total: 332.56, currentCharges: 352.56, previousBalance: -20, billingPeriod: "Jun 8 - Jul 7, 2026", dueDate: "Jul 30, 2026", autoPayDate: "Jul 27, 2026", pdfFile: "MyBill_07.07.2026.pdf", note: "Up $63.68. Patrick's line first appears on this statement after a June addition; plan/device changes also occurred." },
  { month: "2026-08", total: 566.22, currentCharges: 566.22, previousBalance: 0, billingPeriod: "Jul 8 - Aug 7, 2026", dueDate: "Aug 30, 2026", autoPayDate: "Aug 27, 2026", pdfFile: "MyBill_08.07.2026.pdf", note: "Up $233.66. The bill includes high surcharges and remaining line/device changes; this is not a clean recurring baseline." },
  { month: "2026-09", total: 385.34, currentCharges: 444.04, previousBalance: -58.70, billingPeriod: "Aug 8 - Sep 7, 2026", dueDate: "Sep 29, 2026", autoPayDate: "Sep 27, 2026", pdfFile: "MyBill_09.07.2026.pdf", note: "Down $180.88. The statement reports $333.81 in one-time credits, so this decrease is not all recurring savings." },
  { month: "2026-10", total: 471.99, currentCharges: 471.99, previousBalance: 0, billingPeriod: "Sep 8 - Oct 7, 2026", dueDate: "Oct 30, 2026", autoPayDate: "Oct 27, 2026", pdfFile: "MyBill_10.07.2026.pdf", note: "Up $86.65 from September after the prior statement's one-time credits ended. Review plan, device, and account-level charges before treating this as a stable recurring amount." },
  { month: "2026-11", total: 390.73, currentCharges: 390.73, previousBalance: 0, billingPeriod: "Oct 8 - Nov 7, 2026", dueDate: "Nov 29, 2026", autoPayDate: "Nov 27, 2026", pdfFile: "MyBill_11.07.2026.pdf", note: "Down $81.26 from October. The statement reports a $20 account-wide 55+ loyalty discount, $66.25 in surcharges, and $13.85 in taxes and government fees. Confirm the discount and remaining line charges on the next bill before treating the decrease as recurring." }
];
const ATT_SWITCH_VALIDATION = {
  started: "Oct 11, 2026",
  location: "BJ's shopping center, Yorktown",
  orderStatus: "Signed AT&T order reviewed: SARA_TC277528219.pdf",
  monthlyWireless: 285.61,
  monthlyExclusions: "Taxes and surcharges are excluded from the quoted monthly total.",
  salesTaxToday: 542.75,
  disputedShippingHold: 208.35,
  firstBillActivation: 175,
  orderNumber: "SPM277528219",
  assessment: "The order is materially lower than the latest Verizon statement before taxes and surcharges, but it is only a good deal if every trade-in credit and switcher reward is completed. The largest risk is missing a deadline or ending service early, which can leave the device balances due.",
  checks: [
    "Compare the exact monthly total for every line, including taxes, fees, devices, insurance, add-ons, and Auto Pay requirements.",
    "Confirm each promotion by phone number: credit amount, number of monthly credits, start date, plan requirement, and what ends it.",
    "Get the Verizon device payoff balance and confirm the AT&T reimbursement amount, delivery method, and submission deadline in writing.",
    "Do not cancel Verizon or return a device until all ported lines work, the AT&T order matches the written terms, and device-credit consequences are understood.",
    "Confirm whether each trade-in must be received by a deadline and retain the receipt, tracking number, order number, and screenshots of the offer.",
    "Test AT&T coverage at home, work, Yorktown, and regular travel locations before the return period ends."
  ]
};
const ATT_CANCELLATION_NOTES = {
  date: "Updated Oct 24, 2026",
  transactions: [
    { id: "att-20261023-return-10289", date: "2026-10-23", description: "PURCHASE RETURN AUTHORIZED ON 10/22 AT&T DEVICE/EQUIP 800-331-0500 TX S386296054682352 CARD 1300", type: "credit", amount: 102.89 },
    { id: "att-20261021-return-10290", date: "2026-10-21", description: "PURCHASE RETURN AUTHORIZED ON 10/20 AT&T DEVICE/EQUIP 800-331-0500 TX S306294055100016 CARD 1300", type: "credit", amount: 102.90 },
    { id: "att-20261021-return-12860", date: "2026-10-21", description: "PURCHASE RETURN AUTHORIZED ON 10/20 AT&T DEVICE/EQUIP 800-331-0500 TX S356294055092694 CARD 1300", type: "credit", amount: 128.60 },
    { id: "att-20261020-return-20835", date: "2026-10-20", description: "PURCHASE RETURN AUTHORIZED ON 10/19 AT&T DEVICE/EQUIP 800-331-0500 TX S306293054706569 CARD 1300", type: "credit", amount: 208.35 },
    { id: "att-20261015-charge-10289", date: "2026-10-15", description: "PURCHASE AUTHORIZED ON 10/13 AT&T DEVICE/EQUIP 800-331-0500 TX S306286785807226 CARD 1300", type: "charge", amount: 102.89 },
    { id: "att-20261015-charge-10290", date: "2026-10-15", description: "PURCHASE AUTHORIZED ON 10/12 AT&T DEVICE/EQUIP 800-331-0500 TX S346286216075832 CARD 1300", type: "charge", amount: 102.90 },
    { id: "att-20261014-charge-20835", date: "2026-10-14", description: "PURCHASE AUTHORIZED ON 10/11 AT&T DEVICE/EQUIP 800-331-0500 TX S386284790126189 CARD 1300", type: "charge", amount: 208.35 },
    { id: "att-20261014-provisional-credit", date: "2026-10-14", description: "PROVISIONAL CREDIT FOR CLAIM-REF #2610110019914", type: "credit", amount: 208.35 },
    { id: "att-20261013-charge-12860", date: "2026-10-13", description: "PURCHASE AUTHORIZED ON 10/11 AT&T DEVICE/EQUIP 800-331-0500 TX S356284758955241 CARD 1300", type: "charge", amount: 128.60 }
  ],
  cancellationNumber: "855-762-7987",
  referenceNumber: "995 8718",
  deliveryExpectation: "Three phone packages were rejected; two phones are still expected.",
  returnPlan: "Record FedEx return scans and AT&T refund confirmation as they become available."
};
const ATT_PHONE_RETURNS_DEFAULT = {
  callDate: "2026-10-14",
  reference: "9979-153",
  callNotes: "Spoke with AT&T about three rejected phone packages and two phones still awaited.",
  phones: [
    { id: "att-phone-1", label: "Phone package 1", status: "Rejected at delivery", shipmentTracking: "878520416564", returnTracking: "", evidence: "ATT_Return_Phone_1.jpeg", notes: "" },
    { id: "att-phone-2", label: "Phone package 2", status: "Rejected at delivery", shipmentTracking: "878603662650", returnTracking: "", evidence: "ATT_Return_Phone_2.jpeg", notes: "" },
    { id: "att-phone-3", label: "Phone package 3", status: "Rejected at delivery", shipmentTracking: "878562350368", returnTracking: "", evidence: "ATT_Return_Phone_3.jpeg", notes: "" },
    { id: "att-phone-4", label: "Phone package 4", status: "Awaiting delivery", shipmentTracking: "878629070181", returnTracking: "", evidence: "", notes: "" },
    { id: "att-phone-5", label: "Phone package 5", status: "Awaiting delivery", shipmentTracking: "", returnTracking: "", evidence: "", notes: "" }
  ]
};
let editingAttCancellationTransactionId = "";

function getAttPhoneReturns() {
  return state.attPhoneReturns && Array.isArray(state.attPhoneReturns.phones)
    ? state.attPhoneReturns
    : ATT_PHONE_RETURNS_DEFAULT;
}

const billActionMenu = document.querySelector("#billActionMenu");
if (billActionMenu) {
  billActionMenu.addEventListener("click", event => {
    if (event.target.closest(".bill-action-menu-panel button")) billActionMenu.open = false;
  });
  document.addEventListener("click", event => {
    if (billActionMenu.open && !billActionMenu.contains(event.target)) billActionMenu.open = false;
  });
  billActionMenu.addEventListener("keydown", event => {
    if (event.key === "Escape") { billActionMenu.open = false; billActionMenu.querySelector("summary")?.focus(); }
  });
}

function getBillHoverDescription(bill) {
  return String(bill.name || "Untitled bill").trim();
}

function getAttCancellationTransactions() {
  return Array.isArray(state.attCancellationTransactions)
    ? state.attCancellationTransactions
    : ATT_CANCELLATION_NOTES.transactions;
}

function getAttCancellationTotals() {
  const transactions = getAttCancellationTransactions();
  const charges = transactions.filter(item => item.type === "charge").reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const credits = transactions.filter(item => item.type === "credit").reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const provisionalCredits = transactions.filter(item => item.type === "credit" && /provisional/i.test(item.description)).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  return { charges, credits, provisionalCredits, net: normalizeSignedMoney(charges - credits) };
}

function formatAttNetDifference(totals) {
  return totals.net < 0
    ? `${formatCurrency(Math.abs(totals.net))} more in credits than charges`
    : totals.net > 0
      ? `${formatCurrency(totals.net)} more in charges than credits`
      : "Charges and credits match";
}

function getAttBalanceLabel(totals) {
  return totals.net < 0 ? "Credits exceed charges" : totals.net > 0 ? "Charges exceed credits" : "Charges equal credits";
}

function getAttBalanceExplanation(totals) {
  if (totals.net < 0) return `You do not owe this ${formatCurrency(Math.abs(totals.net))} difference. The listed credits exceed the listed charges. ${totals.provisionalCredits ? "The provisional credit may be reversed or adjusted, so verify the final bank balance." : "Verify the final bank balance before treating this as a refund owed."}`;
  if (totals.net > 0) return `The listed charges exceed the listed credits by ${formatCurrency(totals.net)}. Confirm the final bank balance and any pending refunds before treating this as an amount owed.`;
  return "The listed charges and credits balance. Confirm that all credits are final with your bank.";
}

function getAttCreditWording(totals) {
  return totals.provisionalCredits
    ? `credits, including ${formatCurrency(totals.provisionalCredits)} still listed as provisional`
    : "credits";
}

function formatAttTransactionDate(value) {
  const [year, month, day] = String(value || "").split("-");
  return year && month && day ? `${month}/${day}/${year}` : String(value || "");
}
const DEFAULT_VERIZON_CELLPHONE_NOTES_2 = `10/13/2026
New Ref #: 996-8143 - Cancel the 2393 number that is showing as active

10/12/2026
Current payment target: $346
Next payment target: $346
Loyalty credit: $52 for 6 months, with a renewal reminder
Paper-free billing / Auto Pay: $10 per eligible line, with a monthly verification reminder
Military discount: ID.me registration link and eligibility follow-up
Senior discount: follow-up reminder
Fios/Mobile discount: follow-up reminder

10/11/2026
Attempt to switch from Verizon to ATT at BJ's in Yorktown NY.
Charged sales on the five phones.
Also charged a hold credit for shipping the phones`;
const VERIZON_DISCOUNT_REMINDERS = {
  currentPayment: 346,
  nextPayment: 346,
  loyalty: { amount: 52, term: "6 months", status: "Active — confirm the expiration date on the next statement", action: "Set a renewal reminder before the sixth month and ask Verizon to renew or replace it." },
  paperFree: { amount: " $10 per eligible line", status: "Active — tied to Auto Pay", action: "Verify every eligible phone line receives the paper-free billing and Auto Pay discount." },
  military: { amount: "Amount pending", status: "Not yet verified", action: "Register and confirm eligibility at id.me, then ask Verizon to apply the military discount." },
  senior: { amount: "Amount pending", status: "Follow up needed", action: "Ask Verizon whether the account and current plans qualify for a senior discount." },
  fiosMobile: { amount: "Amount pending", status: "Follow up needed", action: "Ask Verizon whether Fios and Mobile account linking creates a qualifying discount." }
};
let editingVerizonDiscountReminders = false;

function getVerizonDiscountReminders() {
  const saved = state?.verizonDiscountReminders;
  const defaults = VERIZON_DISCOUNT_REMINDERS;
  const result = {
    currentPayment: Number.isFinite(Number(saved?.currentPayment)) ? Number(saved.currentPayment) : defaults.currentPayment,
    nextPayment: Number.isFinite(Number(saved?.nextPayment)) ? Number(saved.nextPayment) : defaults.nextPayment
  };
  for (const key of ["loyalty", "paperFree", "military", "senior", "fiosMobile"]) {
    const item = saved?.[key];
    result[key] = {
      date: /^\d{4}-\d{2}-\d{2}$/.test(String(item?.date || "")) ? item.date : "",
      amount: String(item?.amount ?? defaults[key].amount).trim(),
      status: String(item?.status ?? defaults[key].status).trim(),
      action: String(item?.action ?? defaults[key].action).trim()
    };
  }
  return result;
}

function renderVerifiedVerizonDiscounts(analysis) {
  if (!Array.isArray(analysis?.discounts)) return `<div class="verizon-discount-verified"><h4>Verified statement discounts</h4><p>Process the selected bill on the home computer to calculate current savings and expiration impact from its PDF.</p></div>`;
  const discounts = analysis.discounts;
  const accountLoyalty = discounts.find(item => item.name === "55+ account loyalty")?.monthlySavings || 0;
  const lineLoyalty = discounts.find(item => item.name === "Six-month loyalty 25%")?.monthlySavings || 0;
  const expiring = discounts.filter(item => item.expires);
  const expiringSavings = expiring.reduce((sum, item) => sum + Number(item.monthlySavings || 0), 0);
  const projected = Number(analysis.total || 0) + expiringSavings;
  return `<div class="verizon-discount-verified"><h4>Verified discounts · ${escapeHtml(analysis.fileName || "selected PDF")}</h4><div class="verizon-discount-impact"><article><span>Discounts and credits on this bill</span><strong>${escapeHtml(formatCurrency(analysis.monthlyDiscountSavings || 0))}/month</strong><small>Includes service, perk, access, and device credits listed below.</small></article><article><span>Discounts with stated May end dates</span><strong>${escapeHtml(formatCurrency(expiringSavings))}/month</strong><small>Request renewal or replacement before the dates shown.</small></article><article><span>Bill if those dated discounts end</span><strong>${escapeHtml(formatCurrency(projected))}</strong><small>Compared with ${escapeHtml(formatCurrency(analysis.total || 0))} now; assumes all other charges stay the same.</small></article></div><div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>Discount or credit</th><th>Saved on this bill</th><th>Entries</th><th>Stated end date</th></tr></thead><tbody>${discounts.map(item => `<tr><td>${escapeHtml(item.name)}</td><td>${escapeHtml(formatCurrency(item.monthlySavings || 0))}</td><td>${escapeHtml(String(item.lines || 1))}</td><td>${item.expires ? escapeHtml(formatScheduleDate(item.expires)) : "Not stated on PDF"}</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row">Total identified savings</th><td>${escapeHtml(formatCurrency(analysis.monthlyDiscountSavings || 0))}</td><td colspan="2">This statement only</td></tr></tfoot></table></div><p>Entries count individual discounts or credits on this PDF, not distinct accounts or devices. The ${escapeHtml(formatCurrency(accountLoyalty))} account-wide 55+ loyalty credit and the ${escapeHtml(formatCurrency(lineLoyalty))} line-level 25% loyalty discounts are separate. All listed credits are already reflected in the ${escapeHtml(formatCurrency(analysis.total || 0))} ${escapeHtml(formatBudgetMonthLabel(analysis.month))} bill total.</p><p><strong>Action:</strong> Contact Verizon before the six-month loyalty discount expires to request renewal or a replacement offer. The home computer’s email reminder task checks the latest PDF and sends alerts 30, 14, 7, and 1 day before each stated end date.</p><p class="cellphone-billing-note">Only discounts with an explicit end date in the PDF are included in the projected increase. Taxes, usage, and plan changes may alter the actual future bill.</p></div>`;
}

function renderVerizonDiscountReminders(analysis) {
  const data = getVerizonDiscountReminders();
  const rows = [["loyalty", "Loyalty"], ["paperFree", "Paper-free billing / Auto Pay"], ["military", "Military"], ["senior", "Senior"], ["fiosMobile", "Fios / Mobile"]];
  const editing = editingVerizonDiscountReminders;
  const cell = (key, field, value) => editing
    ? `<input data-verizon-discount="${key}" data-verizon-field="${field}" value="${escapeAttribute(value)}" aria-label="${escapeAttribute(`${key} ${field}`)}" required>`
    : escapeHtml(value);
  const formatAmount = amount => /^\d+(?:\.\d+)?$/.test(amount) ? formatCurrency(Number(amount)) : amount;
  return `<section class="verizon-discount-reminders cellphone-review-tab-panel" data-cellphone-review-tab-panel="discounts" aria-labelledby="verizonDiscountReminderTitle"${selectedVerizonReviewTab === "discounts" ? "" : " hidden"}>
    <div class="verizon-discount-reminders-head"><div><span>Monthly payment control</span><h3 id="verizonDiscountReminderTitle">Verizon Discounts &amp; Reminders</h3><p>Bill-derived savings and expiration impact appear first. Manual targets and notes are below.</p></div><button type="button" id="editVerizonDiscountRemindersBtn" class="ghost">${editing ? "Cancel" : "Edit manual notes"}</button></div>
    ${renderVerifiedVerizonDiscounts(analysis)}
    <details class="verizon-manual-discounts"${editing ? " open" : ""}><summary>Manual payment targets and follow-up notes</summary><p>These entries are manually maintained and may differ from the selected PDF. The verified figures above come directly from the bill.</p>
    <form id="verizonDiscountRemindersForm">
      <div class="verizon-payment-targets"><article><span>Current payment target</span><strong>${editing ? `<input name="currentPayment" type="number" min="0" step="0.01" value="${data.currentPayment}" required>` : escapeHtml(formatCurrency(data.currentPayment))}</strong><small>Confirm the bill matches before paying.</small></article><article><span>Next payment target</span><strong>${editing ? `<input name="nextPayment" type="number" min="0" step="0.01" value="${data.nextPayment}" required>` : escapeHtml(formatCurrency(data.nextPayment))}</strong><small>Investigate any increase before the due date.</small></article></div>
      <div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table verizon-discount-table"><thead><tr><th>Discount</th><th>Date</th><th>Value</th><th>Status</th><th>Monthly reminder / next action</th></tr></thead><tbody>${rows.map(([key, label]) => `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${editing ? `<input type="date" data-verizon-discount="${key}" data-verizon-field="date" value="${data[key].date}" aria-label="${escapeAttribute(`${label} date`)}">` : escapeHtml(data[key].date ? formatScheduleDate(data[key].date) : "—")}</td><td>${cell(key, "amount", editing ? data[key].amount : formatAmount(data[key].amount))}</td><td>${cell(key, "status", data[key].status)}</td><td>${cell(key, "action", data[key].action)}${!editing && key === "military" ? ` <a href="https://www.id.me/" target="_blank" rel="noopener noreferrer">Open ID.me</a>` : ""}</td></tr>`).join("")}</tbody></table></div>
      ${editing ? '<button type="submit" class="primary">Save discounts</button>' : ""}
    </form><p class="verizon-discount-reminder-note"><strong>Monthly checklist:</strong> compare the bill with the ${escapeHtml(formatCurrency(data.nextPayment))} manual target; verify the ${escapeHtml(data.paperFree.amount)} discount on each eligible line; and follow up on the loyalty discount before it ends.</p></details>
  </section>`;
}
const VERIZON_LINE_ADDITION_HISTORY = [
  { person: "Theodore", added: "April 2026", firstStatement: "April", firstCharge: 68.39, latestPdfCharge: 59.30, contributionStatus: "Not currently contributing", effect: "New plan and device added in April." },
  { person: "Georgette", added: "April 2026", firstStatement: "April", firstCharge: 85.29, latestPdfCharge: 74.81, contributionStatus: "Contributes monthly", effect: "New plan and device added in April." },
  { person: "Patrick", added: "June 2026", firstStatement: "July", firstCharge: 49.88, latestPdfCharge: -1.99, contributionStatus: "Contributes monthly", effect: "First appears on the July statement. September is temporarily negative because of plan-change credits, not a stable normal charge." }
];
const BILL_BALANCE_HISTORY_START_MONTH = "2021-06";
const taskGroupOrder = [
  "Priority To-Do List",
  "Daily Project Manager",
  "Jobs and Income",
  "Career Strategy and Income Reset",
  "Benefits and Assistance",
  "Transportation and Vehicle",
  "Debt, Bills, and Legal",
  "Health and Insurance",
  "Household and Home",
  "Family, Plan, and Accountability",
  "Other"
];
const healthAndInsuranceCardOrder = [
  buildSeedTaskKey(HEALTH_INSURANCE_TASK_TITLE),
  buildSeedTaskKey(MEDICATION_LIST_TASK_TITLE),
  buildSeedTaskKey(DEPRESSION_TASK_TITLE),
  buildSeedTaskKey(ETHOS_TASK_TITLE)
];
const OUTLIER_COMMENT_TEXT = `What it is
• AI training and evaluation work.
• Reviewing AI-generated code.
• Writing prompts.
• Rating AI responses.
• Solving technical problems.
• Some projects require React, C#, Python, Java, or data science skills.

Income Potential
• General AI trainer: ~$15-$35/hour
• Experienced software engineers: ~$30-$60+/hour
• Specialized coding projects can occasionally pay more.

Pros
• Remote.
• Flexible schedule.
• Strong demand for experienced programmers.
• Physics and software background is attractive.

Cons
• Work availability can fluctuate.
• Projects come and go.
• Assessments can be difficult.
• No guarantee of full-time hours.

Assessment
This is a legitimate opportunity and worth pursuing. The bigger challenge may be getting assigned enough consistent work after the coding tests.

Rating: 8/10`;
const MICRO1_COMMENT_TEXT = `What it is
• AI-assisted recruiting platform.
• Places software engineers with startups and technology companies.
• Uses AI interviews and screening.

Income Potential
• Contract positions often range from $40,000-$80,000/year for junior roles.
• Experienced engineers can reach $80,000-$150,000+.
• Some remote contracts exceed that.

Pros
• Potential for real software engineering jobs.
• Higher upside than AI training.
• Long-term contracts are possible.

Cons
• More competitive.
• AI interviews can be challenging.
• Age bias can exist indirectly, although experience is valuable.

Assessment
This may be the bigger upside opportunity. If Patrick interviews well and demonstrates current skills in modern frameworks, the payoff could be much higher than gig-based AI training.`;
const defaultExpandedTaskGroups = [
  "Priority To-Do List"
];
const categoryOrder = [
  "Priority to-do list",
  "Daily action manager",
  "Job - CloudResearch",
  "Job - Data Annotation",
  "Job - Prolific",
  "Job - Mercor",
  "Job - Micro1",
  "Job - Outlier",
  "Job - Easy Money (HEB, Walmart, Home Depot, Kroger)",
  "Job - Teaching Assistance",
  "Career strategy",
  "Job barriers",
  "Income pathways",
  "Income",
  "Benefits",
  "Cash",
  "Transportation",
  "Transportation - Turo rental",
  "Vehicle",
  "Debt",
  "Debt - lender hardship",
  "Health",
  "Insurance",
  "Medical bills",
  "Household tasks",
  "Home safety",
  "Family",
  "Plan",
  "Accountability",
  "N/A"
];

const closedTaskStatuses = ["Done", "On-Hold"];

function isClosedTaskStatus(status) {
  return closedTaskStatuses.includes(status);
}

function isClosedTask(task) {
  if (!task) return false;
  return isClosedTaskStatus(task.status) || normalizePercent(task.percent) === 100;
}

function buildSeedTaskKey(title = "") {
  return String(title)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function findTaskByTitleOrSeedKey(tasks, title) {
  if (!Array.isArray(tasks) || !title) return null;
  const exactMatch = tasks.find(task => task.title === title);
  if (exactMatch) return exactMatch;

  const seedKey = buildSeedTaskKey(title);
  const seedMatch = tasks.find(task => task.seedKey === seedKey);
  if (seedMatch) return seedMatch;

  if (title === MEDICATION_LIST_TASK_TITLE) {
    return tasks.find(task => isMedicationGridTask(task) || isMedicationLikeTask(task)) || null;
  }

  return null;
}

function buildSeedComment(text, authorName = "Opportunity note", authorEmail = "") {
  return {
    id: crypto.randomUUID(),
    authorEmail,
    authorName,
    createdAt: new Date().toISOString(),
    text
  };
}

function isMedicationLikeTask(task) {
  const title = (task?.title || "").toLowerCase();
  const next = (task?.next || "").toLowerCase();
  const notes = (task?.notes || "").toLowerCase();
  return (
    (title.includes("medication") && title.includes("dosage") && title.includes("refill"))
    || next.includes("list every current medication")
    || notes.includes("track medication details")
  );
}

function isMedicationGridTask(task) {
  return task?.seedKey === buildSeedTaskKey(MEDICATION_LIST_TASK_TITLE) || isMedicationLikeTask(task);
}

function isDailyProjectManagerTask(task) {
  const seedKey = buildSeedTaskKey(DAILY_PROJECT_MANAGER_TITLE);
  return task?.seedKey === seedKey
    || task?.title === DAILY_PROJECT_MANAGER_TITLE
    || task?.category === "Daily action manager";
}

function isTopTodoListTask(task) {
  const seedKey = buildSeedTaskKey(TOP_TODO_LIST_TITLE);
  return task?.seedKey === seedKey
    || task?.title === TOP_TODO_LIST_TITLE
    || task?.category === "Priority to-do list";
}

function buildTodoItem(title) {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title,
    status: "Not started",
    createdAt: now,
    closedAt: "",
    notes: ""
  };
}

function normalizeCurrencyCell(value) {
  if (value === null || value === undefined) return 0;
  const cleaned = String(value).replace(/[$,\s]/g, "").trim();
  if (!cleaned || cleaned.toUpperCase() === "N/A") return 0;
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : 0;
}

function normalizeSpreadsheetDate(value) {
  const text = String(value || "").trim();
  if (!text || text.toUpperCase() === "N/A" || text === "1/0/1900") return "";
  const parts = text.split("/");
  if (parts.length !== 3) return "";
  const [monthText, dayText, yearText] = parts;
  const month = Number(monthText);
  const day = Number(dayText);
  const year = Number(yearText);
  if (!Number.isFinite(month) || !Number.isFinite(day) || !Number.isFinite(year)) return "";
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function buildAdminBillFromTable(row) {
  const currentBalance = normalizeCurrencyCell(row.currentBalance);
  const due = normalizeSpreadsheetDate(row.due);
  const paidDate = normalizeSpreadsheetDate(row.paidDate);
  const amount = normalizeCurrencyCell(row.paidAmount);

  return {
    id: crypto.randomUUID(),
    name: row.name,
    amount,
    due,
    status: paidDate ? "Paid" : "Unpaid",
    notes: "",
    apr: row.apr && row.apr !== "N/A" ? String(row.apr) : "",
    previousBalance: currentBalance,
    currentBalance,
    creditLimit: normalizeCurrencyCell(row.creditLimit),
    paidAmount: normalizeCurrencyCell(row.paidAmount),
    transactionNumber: row.transactionNumber && row.transactionNumber !== "N/A" ? String(row.transactionNumber) : "",
    paidDate,
    statusTracksPaidDate: true
  };
}

function buildAdminSeedBills() {
  return [
    { name: "Yorktown Taxes and Insurance", apr: "N/A", currentBalance: "$0.00", creditLimit: "$0.00", paidAmount: "N/A", transactionNumber: "N/A", due: "7/15/2026", paidDate: "N/A" },
    { name: "Green Sky", apr: "10%", currentBalance: "$38,040.00", creditLimit: "$49,000.00", paidAmount: "$0.00", transactionNumber: "7/1/2026", due: "7/1/2026", paidDate: "7/1/2026" },
    { name: "YouTube TV", apr: "N/A", currentBalance: "$0.00", creditLimit: "$0.00", paidAmount: "$72.99", transactionNumber: "7/1/2026", due: "6/1/2026", paidDate: "1/0/1900" },
    { name: "FIOS Internet", apr: "N/A", currentBalance: "$0.00", creditLimit: "$0.00", paidAmount: "$95.00", transactionNumber: "7/1/2026", due: "6/1/2026", paidDate: "7/1/2026" },
    { name: "Verizon Cellphone", apr: "N/A", currentBalance: "$0.00", creditLimit: "$0.00", paidAmount: "$136.00", transactionNumber: "7/1/2026", due: "6/1/2026", paidDate: "7/1/2026" },
    { name: "BJ's Club", apr: "30%", currentBalance: "$420.00", creditLimit: "$3,300.00", paidAmount: "$80.00", transactionNumber: "", due: "7/2/2026", paidDate: "7/2/2026" },
    { name: "Citi Simplicity", apr: "25.99", currentBalance: "$4,300.00", creditLimit: "$6,700.00", paidAmount: "$120.00", transactionNumber: "4504", due: "7/2/2026", paidDate: "7/2/2026" },
    { name: "Bank of America", apr: "22.24", currentBalance: "$7,626.77", creditLimit: "$17,000.00", paidAmount: "$220.00", transactionNumber: "b142qh3bcb", due: "7/2/2026", paidDate: "7/2/2026" },
    { name: "Lowe's", apr: "26.99", currentBalance: "$4,561.65", creditLimit: "$8,474.00", paidAmount: "$180.00", transactionNumber: "3428268456", due: "7/2/2026", paidDate: "7/2/2026" },
    { name: "Third Federal", apr: "5.5", currentBalance: "$60,999.00", creditLimit: "$75,000.00", paidAmount: "$0.00", transactionNumber: "", due: "7/6/2026", paidDate: "" },
    { name: "American Express", apr: "27.24", currentBalance: "$9,270.00", creditLimit: "$15,000.00", paidAmount: "$300.00", transactionNumber: ";W4732.", due: "7/6/2026", paidDate: "7/6/2026" },
    { name: "Raymour Flanigan", apr: "29.99", currentBalance: "$0.00", creditLimit: "$7,000.00", paidAmount: "N/A", transactionNumber: "N/A", due: "N/A", paidDate: "N/A" },
    { name: "Barclay View (Uber)", apr: "29.99", currentBalance: "$2,700.00", creditLimit: "$3,550.00", paidAmount: "$150.00", transactionNumber: "1432991600", due: "7/8/2026", paidDate: "7/8/2026" },
    { name: "Amazon - Chase", apr: "27.29", currentBalance: "$5,897.16", creditLimit: "$8,000.00", paidAmount: "$200.00", transactionNumber: "9529078151", due: "7/11/2026", paidDate: "7/11/2026" },
    { name: "Citi Bank - Money", apr: "25.24", currentBalance: "$2,800.00", creditLimit: "$5,370.00", paidAmount: "", transactionNumber: "", due: "7/16/2026", paidDate: "" },
    { name: "Best Buy", apr: "29.99", currentBalance: "$2,800.00", creditLimit: "$5,600.00", paidAmount: "", transactionNumber: "", due: "7/16/2026", paidDate: "" },
    { name: "Key Bank", apr: "20.24", currentBalance: "$3,600.00", creditLimit: "$6,700.00", paidAmount: "", transactionNumber: "", due: "7/18/2026", paidDate: "" },
    { name: "Amex Centurion", apr: "27.24", currentBalance: "$3,080.00", creditLimit: "$3,000.00", paidAmount: "", transactionNumber: "", due: "7/18/2026", paidDate: "" },
    { name: "Wells Fargo Credit", apr: "29.99", currentBalance: "$2,760.00", creditLimit: "$6,000.00", paidAmount: "", transactionNumber: "", due: "7/19/2026", paidDate: "" },
    { name: "Citizen Bank", apr: "20.24", currentBalance: "$2,744.00", creditLimit: "$5,000.00", paidAmount: "", transactionNumber: "", due: "7/21/2026", paidDate: "" },
    { name: "QuickSilver-CapOne", apr: "28.24", currentBalance: "$2,700.00", creditLimit: "$5,000.00", paidAmount: "", transactionNumber: "", due: "7/27/2026", paidDate: "" },
    { name: "CareCredit", apr: "26.99", currentBalance: "$0.00", creditLimit: "$3,600.00", paidAmount: "", transactionNumber: "", due: "7/30/2026", paidDate: "" },
    { name: "Apple Card", apr: "24.24", currentBalance: "$4,400.00", creditLimit: "$7,000.00", paidAmount: "", transactionNumber: "", due: "7/30/2026", paidDate: "" }
  ].map(buildAdminBillFromTable);
}

const ADMIN_NOTES_REMINDERS_SEED = [
  { id: crypto.randomUUID(), title: "Amex case GC-01CT4S9", category: "Financial case", date: "2026-10-19", dueDate: "2026-10-19", status: "Open", priority: "High", representative: "Calvin", objective: "Payment made to the wrong credit; obtain a correction and refund of late charges.", reminder: "Follow up with Amex if the payment correction or late-charge refund is not confirmed." },
  { id: crypto.randomUUID(), title: "Meeting with Vanguard", category: "Financial planning", date: "2026-10-16", dueDate: "2026-10-16", status: "Open", priority: "Normal", representative: "", objective: "Determine whether paying $16 per $10,000 makes sense or whether to continue self-managing investments.", reminder: "Compare the advisory fee, services, and expected value before deciding." }
];

const seedData = {
  dataVersion: DATA_VERSION,
  notes: "",
  lastSavedAt: "",
  panelVisibilityVersion: PANEL_VISIBILITY_VERSION,
  hiddenPanels: {
    overview: true,
    patrickWatch: true,
    bills: true,
    budgetSnapshots: true,
    lifeAdmin: true,
    adminBillSms: true
  },
  runningNotes: [],
  documents: [],
  collapsedTaskGroupsVersion: TASK_GROUP_COLLAPSE_VERSION,
  collapsedTaskGroups: {},
  billMonth: "",
  monthlyBudgetFund: 1500,
  budgetSnapshots: [],
  billAuditLog: [],
  billSnapshots: [],
  bills: [
    { id: crypto.randomUUID(), name: "Housing / rent", amount: 0, due: "", status: "Unpaid", notes: "" },
    { id: crypto.randomUUID(), name: "Car loan", amount: 0, due: "", status: "Unpaid", notes: "Ask lender about hardship suspension or deferment." },
    { id: crypto.randomUUID(), name: "Car repair / Kia of Frisco", amount: 6000, due: "", status: "Unpaid", notes: "Repair estimate and possible storage fees." },
    { id: crypto.randomUUID(), name: "American Express", amount: 180, due: "", status: "Unpaid", notes: "Starting balance: $730.86. Monthly payment: $180. Due on the 25th of each month." },
    { id: crypto.randomUUID(), name: "Baylor Scott and White", amount: 0, due: "", status: "Unpaid", notes: "Ask for payment suspension due to lack of income." },
    { id: crypto.randomUUID(), name: "Phone / internet", amount: 0, due: "", status: "Unpaid", notes: "" },
    { id: crypto.randomUUID(), name: "Food / groceries", amount: 0, due: "", status: "Unpaid", notes: "Track SNAP or grocery contribution separately if needed." }
  ],
  lifeAdminNotes: [
    { id: crypto.randomUUID(), item: "Cancel unused subscriptions", due: "", status: "Open", notes: "List every recurring charge and cancel anything not essential." },
    { id: crypto.randomUUID(), item: "Pay or file taxes", due: "", status: "Open", notes: "Confirm what tax years or payment plans need attention." },
    { id: crypto.randomUUID(), item: "Organize important documents", due: "", status: "Open", notes: "Collect IDs, medical bills, loan statements, benefit notices, and insurance papers." }
  ],
  tasks: [
    {
      id: crypto.randomUUID(),
      title: TOP_TODO_LIST_TITLE,
      category: "Priority to-do list",
      owner: "Patrick + Deric",
      status: "In progress",
      priority: "Urgent",
      due: "",
      next: "Use this list for the highest-priority daily and household actions. Keep active work visible and review closed items when needed.",
      notes: "Track completion status, creation date, closed date, and short notes for each item.",
      todoView: "active",
      todoItems: [
        "Training for EBT",
        "Have the necessary new uniform with extras",
        "Migrate ATT number to Verizon",
        "Pay health insurance",
        "Wells Fargo payoff",
        "Work at Market Street",
        "Prepare for Outlier AI test",
        "Manage medication list",
        "Cook meals",
        "Clean house",
        "Contribute to groceries",
        "Lawn maintenance",
        "Mow the grass",
        "Take out garbage"
      ].map(buildTodoItem),
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: DAILY_PROJECT_MANAGER_TITLE,
      category: "Daily action manager",
      owner: "Patrick + Deric",
      status: "In progress",
      priority: "Urgent",
      due: "",
      next: "Use this daily project notebook to track the specific tasks Patrick needs to complete today and over the next few days, then check items off as they are finished.",
      notes: "This card is the daily command center for urgent life-management work. Track daily actions such as finding health insurance, getting medication, paying Kia of Frisco storage fees, terminating the Wells Fargo car loan, and moving job applications forward.",
      dailyChecklist: [
        { id: crypto.randomUUID(), title: "Find health insurance options and compare coverage", taskDate: "", status: "open", notes: "", noteEntries: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), completedAt: "" },
        { id: crypto.randomUUID(), title: "Confirm medication needs, refill timing, and pickup plan", taskDate: "", status: "open", notes: "", noteEntries: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), completedAt: "" },
        { id: crypto.randomUUID(), title: "Apply or follow up on at least one job opportunity", taskDate: "", status: "open", notes: "", noteEntries: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), completedAt: "" },
        { id: crypto.randomUUID(), title: "Resolve Kia of Frisco storage payment and Wells Fargo loan next step", taskDate: "", status: "open", notes: "", noteEntries: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), completedAt: "" }
      ],
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Check Social Security retirement benefits",
      category: "Benefits",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Create or access my Social Security account and estimate benefits at 61, 62, full retirement age, and 70.",
      notes: "Ask about timing, reduced early benefits, work income limits, and whether any spouse/divorced spouse benefits apply."
    },
    {
      id: crypto.randomUUID(),
      title: "Apply for DSS, SNAP, TANF, and Section 8 support",
      category: "Benefits",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Contact Texas Health and Human Services and local housing resources to ask about SNAP food benefits, TANF cash assistance, emergency aid, and Section 8 housing voucher waitlists.",
      notes: "DSS is often used generically for Department of Social Services. In Texas, start with Texas Health and Human Services for SNAP/TANF and local public housing authorities for Section 8. Track documents needed, application dates, case numbers, and interview deadlines.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Prepare for and apply with Mercor.com",
      category: "Job - Mercor",
      owner: "Patrick",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Build a physics/math tutoring, AI evaluation, or technical-review resume profile before taking any assessment.",
      notes: "Website: https://www.mercor.com/. Practice timed reasoning and clear written explanations. Track login, application date, assessment score, and follow-up."
    },
    {
      id: crypto.randomUUID(),
      title: "Apply for Data Annotation work",
      category: "Job - Data Annotation",
      owner: "Patrick",
      status: "In progress",
      priority: "Urgent",
      due: "2026-05-24",
      percent: 15,
      next: "Create or update the profile, prepare for any qualification test, and look for projects that use physics, math, writing, or reasoning skills.",
      notes: "Website: https://www.dataannotation.tech/. Track account setup, qualification status, projects available, hourly rate, payment method, and whether the work can be done from home.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Apply for CloudResearch Connect studies",
      category: "Job - CloudResearch",
      owner: "Patrick",
      status: "In progress",
      priority: "Urgent",
      due: "2026-05-25",
      percent: 15,
      next: "Create a CloudResearch Connect participant account, complete onboarding, and check for paid research studies that can be done from home.",
      notes: "Website: https://connect.cloudresearch.com/participant/. Track account setup, profile completion, verification, study availability, expected pay, payout method, and any rejection or approval notes.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Apply for Prolific research studies",
      category: "Job - Prolific",
      owner: "Patrick",
      status: "In progress",
      priority: "Urgent",
      due: "2026-05-24",
      percent: 15,
      next: "Create a Prolific participant account, complete the profile honestly, and check whether studies are available from his location.",
      notes: "Website: https://www.prolific.com/. Track approval status, profile completion, study availability, expected pay, payment method, and daily time spent checking for studies.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Prepare for Outlier AI coding assessments",
      category: "Job - Outlier",
      owner: "Patrick",
      status: "In progress",
      priority: "High",
      due: "2026-06-15",
      percent: 20,
      next: "Complete prep work for the React and C#.NET assessments, then take both coding tests tomorrow.",
      notes: "Website: https://app.outlier.ai/. Patrick is already signed up. Track prep resources, practice results, assessment timing, score or feedback, and any follow-up request after the tests.",
      comments: [buildSeedComment(OUTLIER_COMMENT_TEXT)],
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Track Micro1.ai AI training application",
      category: "Job - Micro1",
      owner: "Patrick",
      status: "In progress",
      priority: "High",
      due: "2026-06-14",
      percent: 35,
      next: "Record the interview with their AI on June 14, 2026 and watch for next-step emails, assessments, or recruiter follow-up.",
      notes: "Website: https://micro1.ai/. Patrick already applied and completed an AI interview on June 14, 2026. Track role details, pay structure, next screening steps, recruiter contact, and final decision timeline.",
      comments: [buildSeedComment(MICRO1_COMMENT_TEXT)],
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Apply for minimum-wage local jobs (HEB, Walmart, Home Depot, Kroger)",
      category: "Job - Easy Money (HEB, Walmart, Home Depot, Kroger)",
      owner: "Patrick",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Show the submitted applications if they already exist. If not, apply today to nearby HEB, Walmart, Home Depot, and Kroger roles that are reachable by bicycle, bus, family ride, or short-term rental.",
      notes: "Priority: this is the most important work track because immediate hourly income can stabilize food, transportation, and housing. Websites: HEB careers https://careers.heb.com/, Walmart careers https://careers.walmart.com/, Home Depot careers https://careers.homedepot.com/, Kroger careers https://www.krogerfamilycareers.com/. Track job title, location, distance, shift, pay, application date, screenshot or confirmation number, interview status, and transportation plan.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Apply for Teaching Assistance opportunities",
      category: "Job - Teaching Assistance",
      owner: "Patrick",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Identify nearby schools, colleges, tutoring programs, and academic support offices that hire teaching assistants, tutors, or lab helpers, then submit applications and save proof of submission.",
      notes: "Track employer name, role title, subject area, pay rate, location, schedule, application date, contact person, interview status, and whether transportation is realistic. Focus on math, physics, tutoring, and classroom support roles first."
    },
    {
      id: crypto.randomUUID(),
      title: "Identify why consistent employment keeps failing",
      category: "Job barriers",
      owner: "Patrick + Deric",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Review the last 12 months of job attempts and write down where opportunities are breaking down: applications, resume screening, interviews, coding tests, follow-through, transportation, health, age bias, confidence, or communication.",
      notes: "This is the root-cause card. The goal is to stop treating the problem as only 'apply to more jobs' and instead identify the actual blockers. Track patterns such as not hearing back, getting filtered out before interviews, struggling with modern-stack assessments, energy or health crashes, lack of references, inconsistent follow-up, and possible ageism.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Build a realistic path to $25,000 per year",
      category: "Income pathways",
      owner: "Patrick + Deric",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Map the minimum combinations of work needed to reach at least $25,000/year, such as one steady part-time job, two smaller remote streams, tutoring plus contract work, or local hourly work plus AI/evaluation gigs.",
      notes: "Annual target: at least $25,000. Break this into monthly and weekly targets, then compare each path for realism, consistency, transportation, health impact, and time to first income. Do not assume one perfect job will solve everything. Evaluate mixes of local work, tutoring, technical freelancing, AI evaluation, contract programming, and benefits-supported transition plans.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Test whether ageism is affecting Patrick's job search",
      category: "Job barriers",
      owner: "Deric + Patrick",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Compare how Patrick is presenting himself on resumes, LinkedIn, application dates, technologies, and interview framing to see whether age or outdated presentation may be filtering him out before he gets a fair review.",
      notes: "Possible signals include graduation dates, very old experience framing, older terminology, lack of recent portfolio proof, and interview answers that focus too much on the past. The goal is not to prove bias abstractly, but to test whether modernizing presentation increases callbacks and whether some markets are more age-tolerant than others.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Reposition Patrick's background for modern hiring",
      category: "Career strategy",
      owner: "Patrick + Deric",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Create one modern resume version for software engineering, one for tutoring or teaching support, and one for AI evaluation or contract work, each emphasizing current value instead of only long tenure.",
      notes: "Patrick has a Master's in Physics and 30+ years of software development experience, which is valuable, but it may need better packaging for today's market. Focus on current frameworks, recent hands-on ability, problem-solving depth, reliability, and measurable outcomes. Remove anything that makes him look disconnected from current tools if it is not helping him.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Choose backup income paths that can start faster than traditional hiring",
      category: "Income pathways",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "High",
      due: "",
      next: "List income options that can start within 2 to 6 weeks even if full-time software work does not materialize, then rank them by speed, consistency, transportation needs, and expected weekly income.",
      notes: "Examples may include tutoring physics and math, substitute teaching support, local hourly work, library or school support roles, remote grading or help-desk style work, contract coding, AI evaluation, and project-based technical assistance. The goal is income stability first, not prestige.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Stabilize health, routine, and follow-through so work can stick",
      category: "Career strategy",
      owner: "Patrick + family",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Identify whether fatigue, depression, anxiety, medication issues, missed routines, or inconsistent sleep are interfering with applications, interviews, assessments, and ongoing work performance.",
      notes: "Even the right opportunity may fail if Patrick cannot sustain a routine or recover from setbacks. Track how health, stress, rejection, transportation instability, and confidence affect execution. This card is about making employment durable, not just getting one offer.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Inventory available funds, including 401(k)",
      category: "Cash",
      owner: "Patrick",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "List bank balances, retirement accounts, credit lines, and any hardship withdrawal or loan rules.",
      notes: "Avoid retirement withdrawals until tax, penalty, bankruptcy, and benefit consequences are understood."
    },
    {
      id: crypto.randomUUID(),
      title: "Ask Toyota of Irving about loan options",
      category: "Transportation",
      owner: "Brother",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Call finance department and ask whether credit profile allows a low-cost replacement or refinance option.",
      notes: "Document quoted payment, APR, required down payment, trade-in treatment, and whether damaged Kia changes approval."
    },
    {
      id: crypto.randomUUID(),
      title: "Check rental car availability with Uber Eats",
      category: "Transportation",
      owner: "Patrick",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Check Uber driver app rental offers and compare weekly cost against expected food-delivery earnings.",
      notes: "Track provider, deposit, weekly rate, insurance, mileage limits, and whether Uber Eats delivery is eligible."
    },
    {
      id: crypto.randomUUID(),
      title: "Evaluate renting a car from Turo for transportation",
      category: "Transportation - Turo rental",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Compare the total daily or weekly Turo cost against confirmed incoming money before booking.",
      notes: "Rationale: Turo may restore transportation for local job interviews, short-term work, medical appointments, and urgent errands, but it only helps if income exceeds the rental cost. Track rental price, fees, insurance/protection cost, deposit, fuel, mileage limits, expected daily earnings, and minimum cash needed for food, housing, and car-loan decisions. Do not book unless there is a clear plan for how the rental pays for itself or solves a specific high-value need.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Use bicycle for local transportation and nearby jobs",
      category: "Transportation",
      owner: "Patrick",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Map realistic bicycle range from home to grocery stores, restaurants, temp agencies, libraries, transit stops, and local employers so local work can start before another car is affordable.",
      notes: "Use the bicycle as the default local transportation plan until enough money is saved for a cheap used car. Check bike condition, lock, lights, helmet, tire pump, weather limits, safe routes, and whether jobs can be reached without a car."
    },
    {
      id: crypto.randomUUID(),
      title: "Track actions already taken",
      category: "Accountability",
      owner: "Patrick + brothers",
      status: "In progress",
      priority: "High",
      due: "",
      next: "Enter every call, application, appointment, document request, and answer received.",
      notes: "This helps separate facts from fear and makes family conversations calmer."
    },
    {
      id: crypto.randomUUID(),
      title: "Define Plan B",
      category: "Plan",
      owner: "Patrick + brothers",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Write a 30-day fallback plan if Kia repair, Uber rental, and Mercor do not work.",
      notes: "Include remote work, bus-accessible work, selling/settling the car, rooming options, and family support limits."
    },
    {
      id: crypto.randomUUID(),
      title: "Determine status of damaged Kia at Kia of Frisco",
      category: "Vehicle",
      owner: "Patrick",
      status: "Waiting",
      priority: "Urgent",
      due: "",
      next: "Call Kia of Frisco service department and confirm current location, repair estimate, release conditions, and written quote.",
      notes: "Ask for itemized estimate and photos. Confirm whether the car can be moved if repair is declined."
    },
    {
      id: crypto.randomUUID(),
      title: "Confirm Kia of Frisco storage fees",
      category: "Vehicle",
      owner: "Brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Ask in writing whether storage fees are being charged, from what date, daily amount, and grace period.",
      notes: "Get name of person who answered. Ask what must happen to stop fees."
    },
    {
      id: crypto.randomUUID(),
      title: "Contact Wells Fargo car financing about hardship options",
      category: "Debt",
      owner: "Patrick",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Call Wells Fargo auto-loan hardship department and explain recent hospitalization, CHF diagnosis, Afib diagnosis, loss of delivery income, and the $6,000 repair estimate.",
      notes: "Ask about deferment, hardship plan, settlement, voluntary surrender consequences, credit reporting, repossession timeline, and whether repair costs can be folded into a revised or higher loan.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Call lenders to request suspension of payments",
      category: "Debt - lender hardship",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Make a lender list, call each hardship department, and ask whether payments can be suspended, deferred, reduced, or moved to the end of the loan.",
      notes: "Track lender name, phone number, account type, date called, representative name, hardship reason, documents requested, whether interest continues, credit-reporting impact, fees, due date changes, and written confirmation. Do not rely on verbal promises; ask for the hardship terms in writing.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Request Baylor Scott and White payment suspension",
      category: "Medical bills",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Call Baylor Scott and White billing or financial assistance and ask for a temporary suspension, hardship plan, charity-care review, or reduced payment plan because Patrick has no current income.",
      notes: "Track account number, billing phone number, representative name, date called, documents requested, whether collections are paused, financial-assistance application deadlines, and written confirmation of any payment suspension.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Research disability benefits eligibility",
      category: "Benefits",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Review SSDI/SSI basics and document whether anxiety, depression, or other conditions limit substantial work.",
      notes: "Disability claims need medical documentation. Encourage treatment evaluation if symptoms affect work."
    },
    {
      id: crypto.randomUUID(),
      title: "Look into life insurance through Ethos",
      category: "Insurance",
      owner: "Patrick",
      status: "Not started",
      priority: "Low",
      due: "",
      next: "Review Ethos quote options and decide whether coverage is affordable after urgent cash-flow problems are stabilized.",
      notes: "Website: https://www.ethos.com/. Track premium, term, benefit amount, exclusions, and health questions."
    },
    {
      id: crypto.randomUUID(),
      title: "Get health insurance before current coverage expires",
      category: "Insurance",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Confirm the current insurance end date, compare replacement coverage options, and apply for a new plan before there is a gap in coverage for appointments or medication.",
      notes: "Track current expiration date, marketplace or employer options, monthly premium, deductible, out-of-pocket maximum, cardiology and primary-care network coverage, prescription coverage, and the exact date new insurance becomes active."
    },
    {
      id: crypto.randomUUID(),
      title: "Create medication list with dosage and refill dates",
      category: "Health",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "List every current medication, dosage, prescribing doctor, pharmacy, refill date, and how many days of supply remain.",
      notes: "Use this notes field to track medication details, refill timing, side effects, copay, prior authorization issues, pharmacy contact information, and any gaps caused by insurance changes.",
      medications: [
        { id: crypto.randomUUID(), name: "", dosage: "", refillDate: "", pillsPrescribed: 30 }
      ]
    },
    {
      id: crypto.randomUUID(),
      title: "Review bankruptcy filing for all debts, including the damaged car",
      category: "Debt",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Schedule a free consultation with a Texas bankruptcy attorney and ask whether filing should happen during or after the voluntary car surrender process.",
      notes: "Ask about Chapter 7, Chapter 13, treatment of the damaged car loan deficiency, medical bills, credit cards, retirement accounts, filing fees, and whether timing the filing around repossession changes the outcome.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Arrange voluntary surrender of Kia and notify Wells Fargo",
      category: "Debt",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Call Wells Fargo and say Patrick wants to voluntarily surrender the vehicle, then ask for the exact handoff location, required paperwork, key return instructions, and what to do with the title and registration.",
      notes: "The lender holds the title until payoff, so the car cannot just be dropped at the DMV. Ask about surrender date, pickup or drop-off instructions, deficiency balance risk after auction, and credit impact. Remove the TollTag, cancel the toll account, remove personal items, and file a Texas vehicle transfer notification within 30 days after the car leaves Patrick's possession.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Get on the Section 8 housing waiting list",
      category: "Benefits",
      owner: "Patrick + brother",
      status: "Not started",
      priority: "Urgent",
      due: "",
      next: "Check whether the Dallas Housing Authority or Plano Housing Authority waiting lists are open and document the exact application procedure for Frisco-area coverage.",
      notes: "Frisco does not run its own Section 8 program, so check DHA, PHA, and open-waitlist listings through AffordableHousing.com. There should never be a fee to apply. If a waiting list is open, submit the preliminary application and save proof. If it is closed, capture the procedure and where to monitor for reopening.",
      tag: "New",
      tagTone: "purple"
    },
    {
      id: crypto.randomUUID(),
      title: "Reset communication with brothers",
      category: "Family",
      owner: "Patrick + brothers",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Agree on a simple weekly truth-only update: money, car, job applications, health, and asks.",
      notes: "Frame this as reducing panic and confusion, not blame. Track facts and commitments here."
    },
    {
      id: crypto.randomUUID(),
      title: "Assess depression and anxiety impact on job search",
      category: "Health",
      owner: "Patrick",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Encourage primary-care or mental-health appointment and list symptoms that interfere with work.",
      notes: "If there is risk of self-harm or crisis, call or text 988 in the United States for immediate support."
    },
    {
      id: crypto.randomUUID(),
      title: "Change upstairs smoke detector battery",
      category: "Home safety",
      owner: "Brother",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Replace battery, test alarm, and record date completed.",
      notes: "Bring the correct battery size and a stable ladder."
    },
    {
      id: crypto.randomUUID(),
      title: "Clean house",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Pick one area of the house and clean it fully before moving to the next area.",
      notes: "Track what was cleaned, date completed, and any supplies needed.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Vacuum carpet",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Vacuum high-traffic carpeted areas first, then bedrooms or less-used rooms.",
      notes: "Record rooms completed and whether vacuum bags, filters, or maintenance are needed.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Do dishes",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Wash or load dishes daily and clear the sink before bedtime.",
      notes: "Track consistency and whether dish soap, dishwasher pods, or sponges are needed.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Cook meals",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Plan simple meals that use available groceries and reduce eating-out costs.",
      notes: "Track meals cooked, grocery items used, and low-cost meal ideas.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Take out garbage",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Empty inside trash cans and take garbage to the outside bin before pickup day.",
      notes: "Track pickup schedule and whether bags or cleaning supplies are needed.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Mow the grass",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Mow when weather and health allow, or help arrange mowing if physical limits prevent it.",
      notes: "Track date mowed, mower fuel/battery needs, and any areas skipped.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Lawn maintenance",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Trim, edge, pick up branches, and handle basic yard cleanup as needed.",
      notes: "Track tools needed, safety limits, and tasks completed.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Contribute to groceries",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "High",
      due: "",
      next: "Agree on a realistic weekly grocery contribution based on actual income and benefits.",
      notes: "Contribution can be money, SNAP groceries, cooking, shopping, or meal planning depending on cash flow.",
      tag: "Added/Updated"
    },
    {
      id: crypto.randomUUID(),
      title: "Help with maintenance of house",
      category: "Household tasks",
      owner: "Patrick",
      status: "Not started",
      priority: "Medium",
      due: "",
      next: "Keep a list of small house maintenance tasks Patrick can help with safely.",
      notes: "Examples: replace batteries, change filters, organize tools, report repairs, clean vents, or assist with scheduled maintenance.",
      tag: "Added/Updated"
    }
  ]
};

function buildTheoSeedData() {
  return {
    dataVersion: DATA_VERSION,
    notes: "",
    runningNotes: [],
    documents: [],
    history: [],
    lastSavedAt: "",
    currentUser: THEODORE_EMAIL,
    hiddenPanels: {
      overview: true,
      patrickWatch: true,
      bills: true,
      budgetSnapshots: true,
      lifeAdmin: true,
      momMedication: true,
      adminBillSms: true
    },
    collapsedTaskGroupsVersion: TASK_GROUP_COLLAPSE_VERSION,
    collapsedTaskGroups: {},
    panelVisibilityVersion: PANEL_VISIBILITY_VERSION,
    billMonth: "",
    monthlyBudgetFund: 0,
    budgetSnapshots: [],
    billAuditLog: [],
    billSnapshots: [],
    adminBillSimulation: { projections: [] },
    bills: [],
    lifeAdminNotes: [],
    tasks: [
      {
        id: crypto.randomUUID(),
        title: TOP_TODO_LIST_TITLE,
        category: "Priority to-do list",
        owner: "Theodore + Deric",
        status: "In progress",
        priority: "Urgent",
        due: "",
        next: "Use this list for Theo's highest-priority income and expense actions. Keep active work visible and move completed work to the closed view.",
        notes: "Track completion status, creation date, closed date, and short notes for each item.",
        todoView: "active",
        todoItems: [
          "Find a job in the food industry",
          "Start paying for physical training sessions"
        ].map(buildTodoItem),
        tag: "New",
        tagTone: "purple"
      }
    ]
  };
}

function buildHospitalBillSeed() {
  return {
    provider: "White Plains Hospital / Montefiore MyChart",
    account: "••••8861",
    paymentMethod: "Checking x9616",
    openingBalance: 841.66,
    outsidePlanBalance: 116.34,
    dueDate: "",
    expectedPayment: 77,
    reminderEnabled: true,
    notes: "The October 21 MyChart email confirms a $77 automatic payment and $764.66 remaining on the plan. The $841.66 starting balance is inferred from those figures; verify against the statement. August and September are historical context; intervening balance changes are not yet reconciled.",
    historyBackfill20261021: true,
    records: [
      { id: "hospital-plan-2026-08-05", date: "2026-08-05", type: "snapshot", amount: 374.44, description: "Plan updated from $206.24 to $374.44; monthly amount $68.75. August payment not confirmed.", method: "MyChart email", affectsBalance: false },
      { id: "hospital-payment-2026-09-21", date: "2026-09-21", type: "payment", amount: 77, description: "Automatic payment processed; email reported $737.56 remaining.", method: "Checking x9616", affectsBalance: false },
      { id: "hospital-payment-2026-10-21", date: "2026-10-21", type: "payment", amount: 77, description: "Automatic payment processed", method: "Checking x9616", affectsBalance: true }
    ]
  };
}

function buildInsurancePlansSeed() {
  const homesite = [{ id: "homesite-2026-12", date: "2026-12-14", amount: 918.28, status: "Planned", note: "First payment" }];
  for (let month = 1; month <= 9; month++) {
    homesite.push({ id: `homesite-2027-${String(month).padStart(2, "0")}`, date: `2027-${String(month).padStart(2, "0")}-14`, amount: 311.08, status: "Planned", note: "Monthly installment" });
  }
  for (const month of [10, 11]) {
    homesite.push({ id: `homesite-2027-${month}`, date: `2027-${month}-14`, amount: 0, status: "No payment due", note: "No payment due this policy month" });
  }
  const geico = [];
  for (let offset = 0; offset < 12; offset++) {
    const date = new Date(2026, 11 + offset, 8);
    const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    geico.push({ id: `geico-${month}`, date: `${month}-08`, amount: 237, status: "Planned", note: "Monthly auto insurance payment" });
  }
  return {
    homesite: { provider: "Homesite (through GEICO)", type: "Home insurance", note: "Payment plan supplied December 2026. Confirm against each statement.", records: homesite },
    geico: { provider: "GEICO", type: "Auto insurance", note: "Recurring $237 monthly beginning December 8, 2026. The policy end date was not supplied; add later dates as needed.", records: geico }
  };
}

function normalizeInsurancePlans(value) {
  const seed = buildInsurancePlansSeed();
  const source = value && typeof value === "object" ? value : {};
  return Object.fromEntries(Object.entries(seed).map(([key, fallback]) => {
    const plan = source[key] && typeof source[key] === "object" ? source[key] : fallback;
    return [key, {
      provider: String(plan.provider || fallback.provider),
      type: fallback.type,
      note: String(plan.note ?? fallback.note),
      records: (Array.isArray(plan.records) ? plan.records : fallback.records).filter(Boolean).map(record => ({
        id: String(record.id || crypto.randomUUID()),
        date: /^\d{4}-\d{2}-\d{2}$/.test(String(record.date || "")) ? record.date : "",
        amount: Math.max(0, Number(record.amount) || 0),
        status: ["Planned", "Paid", "No payment due"].includes(record.status) ? record.status : "Planned",
        note: String(record.note || ""),
        paidDate: /^\d{4}-\d{2}-\d{2}$/.test(String(record.paidDate || "")) ? record.paidDate : ""
      })).filter(record => record.date)
    }];
  }));
}

function buildYorktownTaxesSeed() {
  return [
    { id: "school-2025-sep", description: "School tax 2025", amount: 4275.12, dueDate: "2025-09-10", paidDate: "2025-09-10" },
    { id: "school-2025-jan", description: "School tax 2025", amount: 4275.12, dueDate: "2026-01-31", paidDate: "2026-02-02" },
    { id: "school-2026-sep", description: "School tax 2026", amount: 4275.12, dueDate: "2026-09-10", paidDate: "2026-09-11" },
    { id: "school-2026-jan", description: "School tax 2026", amount: 4275.12, dueDate: "2027-01-31", paidDate: "" },
    { id: "property-2024", description: "Property tax 2024", amount: 4137.46, dueDate: "2024-04-10", paidDate: "2024-04-11" },
    { id: "property-2025", description: "Property tax 2025", amount: 4770.12, dueDate: "2025-04-10", paidDate: "2025-04-10" },
    { id: "property-2026", description: "Property tax 2026", amount: 5032.12, dueDate: "2026-04-30", paidDate: "2026-04-30" },
    { id: "property-2027", description: "Property tax 2027", amount: 5032.19, dueDate: "2027-04-30", paidDate: "" },
    { id: "school-2027-sep", description: "School tax 2027", amount: 4275.11, dueDate: "2027-09-15", paidDate: "" }
  ];
}

function normalizeYorktownTaxes(value) {
  const records = (Array.isArray(value) ? value : buildYorktownTaxesSeed()).filter(Boolean).map(record => ({
    id: String(record.id || crypto.randomUUID()),
    type: record.type === "property" || record.type === "school" ? record.type : /^property\b/i.test(String(record.description || "")) ? "property" : "school",
    description: String(record.description || "").trim(),
    amount: Math.max(0, Number(record.amount) || 0),
    dueDate: /^\d{4}-\d{2}-\d{2}$/.test(String(record.dueDate || "")) ? record.dueDate : "",
    paidDate: /^\d{4}-\d{2}-\d{2}$/.test(String(record.paidDate || "")) ? record.paidDate : ""
  })).filter(record => record.description && record.dueDate);
  // Keep a rolling three-year window of the annual tax installments. Existing
  // records, including paid dates and user edits, take precedence.
  for (let year = 2027; year <= Math.max(2027, new Date().getFullYear() + 2); year++) {
    const due = [
      { type: "school", dueDate: `${year}-01-31`, amount: 4275.12, description: `School tax ${year - 1}`, id: `school-${year}-jan` },
      { type: "property", dueDate: `${year}-04-30`, amount: 5032.19, description: `Property tax ${year}`, id: `property-${year}` },
      { type: "school", dueDate: `${year}-09-15`, amount: 4275.11, description: `School tax ${year}`, id: `school-${year}-sep` }
    ];
    due.forEach(item => { if (!records.some(record => record.type === item.type && record.dueDate === item.dueDate)) records.push({ ...item, paidDate: "" }); });
  }
  return records;
}

function normalizeHospitalBill(value) {
  const seed = buildHospitalBillSeed();
  const plan = value && typeof value === "object" ? value : seed;
  const records = Array.isArray(plan.records) ? [...plan.records] : [...seed.records];
  if (!plan.historyBackfill20261021) {
    for (const historical of seed.records.filter(item => item.affectsBalance === false)) {
      if (!records.some(item => item.id === historical.id || (item.date === historical.date && item.type === historical.type))) {
        records.push(structuredClone(historical));
      }
    }
  }
  return {
    provider: String(plan.provider || seed.provider),
    account: String(plan.account || seed.account),
    paymentMethod: String(plan.paymentMethod || seed.paymentMethod),
    openingBalance: Math.max(0, Number(plan.openingBalance ?? seed.openingBalance) || 0),
    outsidePlanBalance: Math.max(0, Number(plan.outsidePlanBalance ?? seed.outsidePlanBalance) || 0),
    dueDate: /^\d{4}-\d{2}-\d{2}$/.test(String(plan.dueDate || "")) ? plan.dueDate : "",
    expectedPayment: Math.max(0, Number(plan.expectedPayment ?? seed.expectedPayment) || 0),
    reminderEnabled: plan.reminderEnabled !== false,
    notes: String(plan.notes ?? seed.notes),
    historyBackfill20261021: true,
    records: records.filter(item => item && Number(item.amount) > 0).map(item => ({
      id: String(item.id || crypto.randomUUID()),
      date: /^\d{4}-\d{2}-\d{2}$/.test(String(item.date || "")) ? item.date : "",
      type: ["payment", "charge", "credit", "snapshot"].includes(item.type) ? item.type : "payment",
      amount: Number(item.amount),
      description: String(item.description || ""),
      method: String(item.method || ""),
      affectsBalance: item.affectsBalance !== false && item.type !== "snapshot"
    }))
  };
}

function buildCarServiceSeed() {
  const vehicle = (id, name) => ({
    id, name, trim: "", plate: "", vin: "", oil: "", tires: "", mileage: null,
    inspectionDue: "", registrationDue: "", reminderDays: 30, notes: "", links: [], records: []
  });
  return { vehicles: [vehicle("rogue-2016", "2016 Nissan Rogue"), vehicle("genesis-2012", "2012 Hyundai Genesis")] };
}
function normalizeCarService(value) {
  const seed = buildCarServiceSeed();
  const stored = value && typeof value === "object" && Array.isArray(value.vehicles) ? value.vehicles : [];
  return {
    vehicles: seed.vehicles.map(defaultVehicle => {
      const vehicle = stored.find(item => item?.id === defaultVehicle.id) || defaultVehicle;
      const validDate = date => /^\d{4}-\d{2}-\d{2}$/.test(String(date || "")) ? String(date) : "";
      return {
        ...defaultVehicle,
        ...vehicle,
        inspectionDue: validDate(vehicle.inspectionDue),
        registrationDue: validDate(vehicle.registrationDue),
        reminderDays: Math.max(0, Math.min(90, Number.isFinite(Number(vehicle.reminderDays)) ? Number(vehicle.reminderDays) : 30)),
        links: Array.isArray(vehicle.links) ? vehicle.links.filter(link => link && /^https:\/\//i.test(String(link.url || ""))).map(link => ({ label: String(link.label || "Reference").slice(0, 100), url: String(link.url).slice(0, 500) })) : [],
        records: (Array.isArray(vehicle.records) ? vehicle.records : defaultVehicle.records)
          .filter(item => item && validDate(item.date) && String(item.work || "").trim())
          .map(item => ({
            id: String(item.id || crypto.randomUUID()), date: validDate(item.date),
            work: String(item.work || "").trim().slice(0, 300),
            cost: item.cost === "" || item.cost == null ? null : Math.max(0, Number(item.cost) || 0),
            mileage: item.mileage === "" || item.mileage == null ? null : Math.max(0, Math.round(Number(item.mileage) || 0)),
            provider: String(item.provider || "").slice(0, 120), notes: String(item.notes || "").slice(0, 1000),
            invoiceId: /^car-service-invoice-[a-z0-9-]+$/.test(String(item.invoiceId || "")) ? String(item.invoiceId) : "",
            photoAttached: item.photoAttached === true
          }))
      };
    })
  };
}

function buildAdminSeedData() {
  return {
    dataVersion: DATA_VERSION,
    notes: "",
    runningNotes: [],
    adminNotesReminders: structuredClone(ADMIN_NOTES_REMINDERS_SEED),
    hospitalBill: buildHospitalBillSeed(),
    insurancePlans: buildInsurancePlansSeed(),
    yorktownTaxes: buildYorktownTaxesSeed(),
    carService: buildCarServiceSeed(),
    homeHeatingOil: { capacity: 275, deliveries: structuredClone(window.HOME_HEATING_OIL_HISTORY || []), readings: [] },
    documents: [],
    history: [],
    lastSavedAt: "",
    currentUser: ADMIN_EMAIL,
    hiddenPanels: {
      overview: true,
      patrickWatch: true,
      bills: true,
      budgetSnapshots: true,
      lifeAdmin: true,
      momMedication: true,
      adminBillSms: true
    },
    collapsedTaskGroupsVersion: TASK_GROUP_COLLAPSE_VERSION,
    collapsedTaskGroups: {},
    panelVisibilityVersion: PANEL_VISIBILITY_VERSION,
    billMonth: "",
    monthlyBudgetFund: 5000,
    showPayoffDateColumns: false,
    budgetSnapshots: [],
    billAuditLog: [],
    billSnapshots: [],
    bills: buildAdminSeedBills(),
    lifeAdminNotes: [],
    tasks: [
      {
        id: crypto.randomUUID(),
        title: TOP_TODO_LIST_TITLE,
        category: "Priority to-do list",
        owner: "Admin + Deric",
        status: "In progress",
        priority: "Urgent",
        due: "",
        next: "Use this list for admin-level financial follow-through and bill management.",
        notes: "Track the highest-priority monthly financial actions here and move completed items to the closed view.",
        todoView: "active",
        todoItems: [
          "Pay monthly bills"
        ].map(buildTodoItem),
        tag: "New",
        tagTone: "purple"
      }
    ]
  };
}

const seedDataByClient = {
  patrick: seedData,
  theodore: buildTheoSeedData(),
  admin: buildAdminSeedData()
};

Object.values(seedDataByClient).forEach(clientSeedData => {
  clientSeedData.tasks.forEach(task => {
    task.seedKey = task.seedKey || buildSeedTaskKey(task.title);
  });
});

function buildUnselectedClientState() {
  return {
    dataVersion: DATA_VERSION,
    notes: "",
    runningNotes: [],
    documents: [],
    history: [],
    lastSavedAt: "",
    currentUser: "",
    hiddenPanels: {
      overview: true,
      patrickWatch: true,
      bills: true,
      budgetSnapshots: true,
      lifeAdmin: true,
      adminBillSms: true
    },
    collapsedTaskGroupsVersion: TASK_GROUP_COLLAPSE_VERSION,
    collapsedTaskGroups: Object.fromEntries(taskGroupOrder.map(groupName => [groupName, true])),
    panelVisibilityVersion: PANEL_VISIBILITY_VERSION,
    billMonth: "",
    monthlyBudgetFund: 0,
    budgetSnapshots: [],
    billAuditLog: [],
    billSnapshots: [],
    bills: [],
    lifeAdminNotes: [],
    workSchedules: [],
    momMedicationRefill: null,
    tasks: []
  };
}

function buildPatrickWorkScheduleSeed() {
  const weekStart = "2026-07-26";
  return [{
    id: "patrick-work-schedule-2026-07-26",
    weekStart,
    receivedOn: "2026-07-30",
    createdAt: "2026-07-30T12:00:00.000Z",
    updatedAt: "2026-07-30T12:00:00.000Z",
    entries: [
      { day: "Sunday", date: "2026-07-26", shift: "10:00 AM - 4:00 PM", hours: 6 },
      { day: "Monday", date: "2026-07-27", shift: "Off (xx)", hours: 0 },
      { day: "Tuesday", date: "2026-07-28", shift: "7:00 AM - 2:30 PM", hours: 8 },
      { day: "Wednesday", date: "2026-07-29", shift: "Off (xx)", hours: 0 },
      { day: "Thursday", date: "2026-07-30", shift: "1:00 PM - 8:00 PM", hours: 7 },
      { day: "Friday", date: "2026-07-31", shift: "Off (xx)", hours: 0 },
      { day: "Saturday", date: "2026-08-01", shift: "10:00 AM - 4:00 PM", hours: 6 }
    ]
  }];
}

function normalizeWorkSchedules(value) {
  const schedules = Array.isArray(value) ? value : [];
  const normalized = schedules.map(schedule => ({
    id: schedule.id || crypto.randomUUID(),
    weekStart: schedule.weekStart || "",
    receivedOn: schedule.receivedOn || "",
    createdAt: schedule.createdAt || new Date().toISOString(),
    updatedAt: schedule.updatedAt || schedule.createdAt || new Date().toISOString(),
    hoursChange: schedule.hoursChange && typeof schedule.hoursChange === "object" ? {
      changedAt: String(schedule.hoursChange.changedAt || ""),
      beforeTotal: Number(schedule.hoursChange.beforeTotal) || 0,
      afterTotal: Number(schedule.hoursChange.afterTotal) || 0,
      changedDays: Array.isArray(schedule.hoursChange.changedDays) ? schedule.hoursChange.changedDays.map(String).slice(0, 7) : []
    } : null,
    entries: Array.isArray(schedule.entries) ? schedule.entries.slice(0, 7).map((entry, index) => ({
      day: entry.day || ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][index],
      date: entry.date || "",
      shift: entry.shift || "Off",
      hours: Math.max(0, Number(entry.hours) || 0)
    })) : []
  })).filter(schedule => schedule.weekStart);
  return normalized.sort((a, b) => b.weekStart.localeCompare(a.weekStart));
}

function currentWorkWeekStart(date = new Date()) {
  const local = new Date(date);
  local.setHours(12, 0, 0, 0);
  local.setDate(local.getDate() - local.getDay());
  const year = local.getFullYear();
  const month = String(local.getMonth() + 1).padStart(2, "0");
  const day = String(local.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildWorkScheduleFromPrevious(weekStart, previousSchedule) {
  const now = new Date().toISOString();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return {
    id: crypto.randomUUID(),
    weekStart,
    receivedOn: scheduleDateForOffset(weekStart, 4),
    createdAt: now,
    updatedAt: now,
    entries: days.map((day, index) => {
      const previous = previousSchedule?.entries?.[index] || {};
      return {
        day,
        date: scheduleDateForOffset(weekStart, index),
        shift: previous.shift || "Off",
        hours: Math.max(0, Number(previous.hours) || 0)
      };
    })
  };
}

function ensureCurrentPatrickWorkSchedule(loaded) {
  const schedules = normalizeWorkSchedules(loaded.workSchedules);
  const currentWeek = currentWorkWeekStart();
  if (schedules.some(schedule => schedule.weekStart === currentWeek)) return false;
  const previous = schedules.find(schedule => schedule.weekStart < currentWeek) || schedules[0];
  loaded.workSchedules = normalizeWorkSchedules([...schedules, buildWorkScheduleFromPrevious(currentWeek, previous)]);
  return true;
}

const MOM_IDEERFIT_SEED_MEDICATIONS = [
  ["Atorvastatin", "10 mg tablet", "1 tablet daily", "Night", "Heart", "Dr. Shalek"],
  ["Losartan", "100 mg tablet", "1 tablet daily", "Night", "Heart", "Dr. Shalek"],
  ["Metoprolol", "50 mg tablet", "1 tablet twice daily", "Day & Night", "Heart", "Dr. Shalek", "Check"],
  ["Spironolactone", "25 mg tablet", "1 tablet daily", "Day", "Heart", "Dr. Shalek", "Check"],
  ["Amlodipine", "5 mg tablet", "1 tablet daily", "Night", "Heart", "Dr. Shalek"],
  ["Furosemide", "20 mg tablet", "1 tablet daily as needed", "", "Swelling", "Dr. Shalek"],
  ["Donepezil", "10 mg tablet", "1 tablet daily", "Night", "Neurology", "Dr. Ansari"],
  ["Memantine HCL", "5 mg tablet", "1 tablet twice daily", "Day & Night", "Neurology", "Dr. Ansari", "Check"],
  ["Gabapentin", "400 mg capsule", "1 capsule daily", "Day & Night", "Nerve Pain", "Dr. Ansari", "Check"],
  ["Gabapentin", "300 mg tablet", "1 tablet twice daily", "Day & Night", "Diabetes", "Dr. Lee", "Check"],
  ["Metformin", "500 mg tablet", "1 tablet twice daily", "Day", "Diabetes", "Dr. Lee"],
  ["Flovent HFA", "110 mcg/activation", "1 activation daily", "Day", "Asthma", "Dr. Lee"],
  ["Albuterol Sulphate", "90 mcg/activation", "2 inhalations as required", "Day or Night", "Asthma / chest", "Dr. Lee"],
  ["Albuterol Sulphate", "1.25 mg / 3 ml", "Solution as required", "Day", "Pain", "Dr. Lopez", "Check"],
  ["Tramadol", "50 mg tablet", "1 tablet daily", "Day", "Pain", "Global Health"],
  ["Pregabalin", "50 mg tablet", "1 tablet twice daily", "Day", "", ""],
  ["CBD", "25 mg gummy", "1 gummy", "Day", "", ""],
  ["Provagen", "Capsule", "1 capsule daily", "Day", "", "OTC"],
  ["Refresh Plus", "Eye lubricant", "2 drops daily", "Day", "Dry eye", "OTC"],
  ["Tylenol", "500 mg tablet", "As required", "Day", "Pain", "OTC / Dr. Goldsberry"],
  ["Prednisolone", "Eye drops", "Quantity varies", "", "Dry eye", "OTC"],
  ["Aspirin", "81 mg tablet", "1 tablet daily", "", "Health", "OTC / BSW ER"],
  ["Salonpas", "4% / 5% patch", "As required", "", "Pain", "OTC"]
].map(([medication, dosage, frequency, timeOfDay, condition, prescriber, notes = ""]) => ({
  id: crypto.randomUUID(), medication, dosage, frequency, timeOfDay, condition, prescriber, notes
}));

function normalizeMomRefillDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || "")) ? value : "";
}

function addDaysToIsoDate(value, days) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  date.setDate(date.getDate() + Number(days || 0));
  return date.toISOString().slice(0, 10);
}

function normalizeMomMedicationRefill(value, seedIfMissing = false) {
  const hasPlan = value && typeof value === "object";
  const medications = hasPlan && Array.isArray(value.medications)
    ? value.medications.map((item, index) => ({
      id: item.id || `mom-ideerfit-medication-${index}-${crypto.randomUUID()}`,
      medication: String(item.medication || ""),
      dosage: String(item.dosage || ""),
      frequency: String(item.frequency || ""),
      timeOfDay: String(item.timeOfDay || ""),
      condition: String(item.condition || ""),
      prescriber: String(item.prescriber || ""),
      notes: String(item.notes || "")
    }))
    : (seedIfMissing ? MOM_IDEERFIT_SEED_MEDICATIONS.map(item => ({ ...item })) : []);
  return {
    lastRefillDate: normalizeMomRefillDate(value?.lastRefillDate) || "2026-08-30",
    frequencyDays: Math.max(1, Number(value?.frequencyDays) || 14),
    medications,
    updatedAt: value?.updatedAt || ""
  };
}

function nextMomMedicationRefillDate(plan, referenceDate = new Date().toISOString().slice(0, 10)) {
  if (!plan?.lastRefillDate) return "";
  let next = addDaysToIsoDate(plan.lastRefillDate, plan.frequencyDays);
  while (next && next < referenceDate) next = addDaysToIsoDate(next, plan.frequencyDays);
  return next;
}

let activeClientId = "";
let currentJsonBackupPayload = null;
let adminBillSimulationActive = false;
let adminProposedPreviewActive = false;
let selectedVerizonBillingMonth = "";
let adminNotesReminderSearch = "";
let adminNotesReminderStatus = "All";
let adminNotesReminderView = "upcoming";
let adminNotesReminderSelectedId = "";
let selectedVerizonPdfFile = null;
let selectedVerizonPdfMonth = "";
let selectedVerizonReviewTab = "monthly";
let verizonBillProcessStatus = "";
let verizonDeviceHistoryStatus = "";
let verizonDeviceHistoryRefreshInFlight = null;
let verizonDeviceHistoryCheckedThisSession = false;
let activeBillBalanceHistoryKey = "";
let billBalanceHistoryYear = null;
let billBalanceHistoryRange = "year";
let billBalanceHistoryHalf = "2";
let selectedAllBillHistoryKeys = null;
let allBillHistoryYear = null;
let allBillHistoryScale = "adaptive";
let allBillHistoryChartType = "panels";
let allBillHistoryExplainMonthly = false;
let allBillScenarioMonths = 12;
let allBillScenarioCashRedirect = 0;
const allBillScenarioFocus = new Map();
let allBillAmountTooltipPinned = false;
let activeAllBillDetailKey = "";
let activeAllBillDetailMetric = "index";
let allBillDetailYear = null;

function currentClientConfig() {
  return clientConfigs[activeClientId] || null;
}

function escapeRegExp(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightSearchMatches(text, searchTerm) {
  const sourceText = String(text || "");
  const needle = String(searchTerm || "").trim();
  if (!needle) {
    return {
      count: 0,
      html: escapeHtml(sourceText)
    };
  }
  const pattern = new RegExp(escapeRegExp(needle), "gi");
  let count = 0;
  let lastIndex = 0;
  let html = "";
  let match;
  while ((match = pattern.exec(sourceText)) !== null) {
    html += escapeHtml(sourceText.slice(lastIndex, match.index));
    html += `<mark>${escapeHtml(match[0])}</mark>`;
    lastIndex = match.index + match[0].length;
    count += 1;
    if (!match[0].length) {
      pattern.lastIndex += 1;
    }
  }
  html += escapeHtml(sourceText.slice(lastIndex));
  return { count, html };
}

function isBillSelected(billId) {
  return Boolean(billId && selectedBillIds.has(billId));
}

function setBillSelected(billId, selected) {
  if (!billId) return;
  if (selected) {
    selectedBillIds.add(billId);
  } else {
    selectedBillIds.delete(billId);
  }
}

function selectOnlyBillRow(row, billId) {
  if (!row || !billId) return;
  selectedBillIds.clear();
  selectedBillIds.add(billId);
  document.querySelectorAll(".budget-bill-item.is-selected").forEach(item => {
    item.classList.remove("is-selected");
    item.querySelector(".budget-bill-row-selector")?.setAttribute("aria-pressed", "false");
  });
  row.classList.add("is-selected");
  row.querySelector(".budget-bill-row-selector")?.setAttribute("aria-pressed", "true");
}

function showBillColumnSumDialog({ label, total, count, scope }) {
  if (!billColumnSumDialog || !billColumnSumBody) return;
  if (billColumnSumTitle) {
    billColumnSumTitle.textContent = `${label} Total`;
  }
  billColumnSumBody.innerHTML = `
    <div class="bill-column-sum-grid">
      <div class="bill-column-sum-card">
        <strong>Column</strong>
        <span>${escapeHtml(label)}</span>
      </div>
      <div class="bill-column-sum-card">
        <strong>Rows Included</strong>
        <span>${escapeHtml(String(count))}</span>
      </div>
      <div class="bill-column-sum-card">
        <strong>Total</strong>
        <span>${escapeHtml(formatCurrency(total))}</span>
      </div>
    </div>
    <p class="bill-column-sum-note">${escapeHtml(scope)}</p>
  `;
  billColumnSumDialog.showModal();
}

function openBillSpecialNoteDialog(row, bill) {
  const dialog = document.querySelector("#billSpecialNoteDialog");
  if (!dialog) return;
  const editor = dialog.querySelector("#billSpecialNoteText");
  dialog.dataset.billId = bill.id;
  dialog.querySelector("#billSpecialNoteTitle").textContent = `${bill.name || "Bill"} · Special Note`;
  editor.value = row.querySelector(".bill-special-note")?.value || "";
  if (!dialog.dataset.wired) {
    dialog.dataset.wired = "true";
    dialog.querySelector("#closeBillSpecialNoteDialog").addEventListener("click", () => dialog.close());
    dialog.querySelector("#cancelBillSpecialNoteDialog").addEventListener("click", () => dialog.close());
    dialog.querySelector("#billSpecialNoteForm").addEventListener("submit", event => {
      event.preventDefault();
      if (!ensureCurrentUser("save a bill special note")) return;
      const billId = dialog.dataset.billId;
      const currentRow = [...document.querySelectorAll(".budget-bill-item[data-bill-id]")].find(item => item.dataset.billId === billId);
      const inlineNote = currentRow?.querySelector(".bill-special-note");
      if (!inlineNote) return;
      inlineNote.value = editor.value.trim();
      inlineNote.title = inlineNote.value;
      updateBillFromRow(currentRow);
      dialog.close();
    });
  }
  dialog.showModal();
  editor.focus();
}

function getSeedData() {
  return seedDataByClient[activeClientId] || buildUnselectedClientState();
}

function clientNeedsAccessPin(clientId) {
  return Boolean(clientId && clientConfigs[clientId]?.requiresAccessPin);
}

function clientAccessPin(clientId) {
  if (clientId === "admin") return ADMIN_CLIENT_ACCESS_PIN;
  if (clientId === "theodore") return THEODORE_CLIENT_ACCESS_PIN;
  return "";
}

function isClientAccessValidated(clientId) {
  return !clientNeedsAccessPin(clientId) || validatedProtectedClientIds.has(clientId);
}

function clientAccessLabel(clientId) {
  return clientConfigs[clientId]?.fullName || "this client";
}

function getStorageKey() {
  return currentClientConfig()?.storageKey || "";
}

function getPatrickWatchKey() {
  return currentClientConfig()?.watchKey || "";
}

function getTaskViewKey() {
  return currentClientConfig()?.taskViewKey || "";
}

function getSupabaseStateId() {
  return currentClientConfig()?.supabaseStateId || "";
}

function getRemoteUpdatedAtKey() {
  return currentClientConfig()?.remoteUpdatedAtKey || "";
}

function getSeedTaskTitle(seedKey) {
  return getSeedData().tasks.find(task => task.seedKey === seedKey)?.title || "";
}

function isPatrickClient() {
  return currentClientConfig()?.id === "patrick";
}

function isAdminClient() {
  return currentClientConfig()?.id === "admin";
}

function clientUsesBillGrouping(clientId = activeClientId) {
  return clientId !== "patrick";
}

function isAdminClientId(clientId) {
  return clientId === "admin";
}

function getAdminBillTypeLabel(bill) {
  const name = String(bill?.name || "").toLowerCase();
  if (!name) return "Other";
  if (/(insurance|tax|yorktown|property tax|school tax)/.test(name)) return "Tax / Insurance";
  if (/(verizon|fios|youtube|cellphone|internet|utility)/.test(name)) return "Utilities / Services";
  if (/(bank|card|amex|capital one|citibank|citi|credit|carecredit|quicksilver|amazon|best buy|raymour|lowe|green sky|barclay|third federal|key bank)/.test(name)) return "Credit / Debt";
  return "Other";
}

function getAvailableAdminBillTypes(bills = []) {
  return Array.from(new Set((bills || []).map(getAdminBillTypeLabel))).sort((a, b) => a.localeCompare(b));
}

function getAdminBillFilterYears() {
  const years = new Set();
  Object.keys(state.monthlyBudgets || {}).forEach(monthKey => {
    const [yearText] = String(monthKey || "").split("-");
    const year = Number(yearText);
    if (Number.isFinite(year)) years.add(year);
  });
  const selectedYear = Number(String(state.billMonth || defaultBillMonth()).split("-")[0]);
  if (Number.isFinite(selectedYear)) {
    years.add(selectedYear - 1);
    years.add(selectedYear);
    years.add(selectedYear + 1);
  }
  return Array.from(years).sort((a, b) => a - b);
}

function populateAdminBillFilters() {
  return;
}

let state = buildUnselectedClientState();
let patrickWatchState = {
  lastReviewedAt: "",
  view: "open",
  reviewedEntries: {},
  closedEntries: {}
};

const taskList = document.querySelector("#taskList");
const appEyebrow = document.querySelector("#appEyebrow");
const appTitle = document.querySelector("#appTitle");
const appLede = document.querySelector("#appLede");
const searchInput = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter");
const priorityFilter = document.querySelector("#priorityFilter");
const categoryFilter = document.querySelector("#categoryFilter");
const taskViewActiveBtn = document.querySelector("#taskViewActiveBtn");
const taskViewDoneBtn = document.querySelector("#taskViewDoneBtn");
const taskViewAllBtn = document.querySelector("#taskViewAllBtn");
const newRunningNote = document.querySelector("#newRunningNote");
const runningNotesList = document.querySelector("#runningNotesList");
const taskDialog = document.querySelector("#taskDialog");
const taskForm = document.querySelector("#taskForm");
const userSelect = document.querySelector("#userSelect");
const currentUserContent = document.querySelector("#currentUserContent");
const toggleCurrentUserBtn = document.querySelector("#toggleCurrentUserBtn");
const clientSwitchBtn = document.querySelector("#clientSwitchBtn");
const deviceLayoutIndicator = document.querySelector("#deviceLayoutIndicator");
const deviceLayoutModeSelect = document.querySelector("#deviceLayoutMode");
const mobileDashboardNav = document.querySelector("#mobileDashboardNav");
const mobileDashboardNavButtons = [...document.querySelectorAll("#mobileDashboardNav [data-mobile-section]")];
const topClientSwitchBtn = document.querySelector("#topClientSwitchBtn");
const topClientSelect = document.querySelector("#topClientSelect");
const pullLatestDevicesBtn = document.querySelector("#pullLatestDevicesBtn");
const topClientPinWrapInline = document.querySelector("#topClientPinWrapInline");
const topClientPin = document.querySelector("#topClientPin");
const accountGateDialog = document.querySelector("#accountGateDialog");
const accountGateForm = document.querySelector("#accountGateForm");
const accountGateSelect = document.querySelector("#accountGateSelect");
const accountGatePinWrap = document.querySelector("#accountGatePinWrap");
const accountGatePin = document.querySelector("#accountGatePin");
const accountGateMessage = document.querySelector("#accountGateMessage");
const accountGateError = document.querySelector("#accountGateError");
const clientGateDialog = document.querySelector("#clientGateDialog");
const clientGateForm = document.querySelector("#clientGateForm");
const clientGateSelect = document.querySelector("#clientGateSelect");
const clientGatePinWrap = document.querySelector("#clientGatePinWrap");
const clientGatePin = document.querySelector("#clientGatePin");
const clientGateMessage = document.querySelector("#clientGateMessage");
const clientGateError = document.querySelector("#clientGateError");
const historyDialog = document.querySelector("#historyDialog");
const urgencyReportDialog = document.querySelector("#urgencyReportDialog");
const patrickChangeReportDialog = document.querySelector("#patrickChangeReportDialog");
const documentsDialog = document.querySelector("#documentsDialog");
const medicationDialog = document.querySelector("#medicationDialog");
const medicationDialogBody = document.querySelector("#medicationDialogBody");
const patrickWatchPanel = document.querySelector("#patrickWatchPanel");
const patrickChangeReport = document.querySelector("#patrickChangeReport");
const billMonthInput = document.querySelector("#billMonth");
const billMBFInput = document.querySelector("#billMBF");
const billPrevMonthBtn = document.querySelector("#billPrevMonthBtn");
const billNextMonthBtn = document.querySelector("#billNextMonthBtn");
const copyBillsToNextMonthBtn = document.querySelector("#copyBillsToNextMonthBtn");
const calculateBillsBtn = document.querySelector("#calculateBillsBtn");
const refreshAdminBillsBtn = document.querySelector("#refreshAdminBillsBtn");
const toggleAdminProposedPreviewBtn = document.querySelector("#toggleAdminProposedPreviewBtn");
const adminBillSimulationBtn = document.querySelector("#adminBillSimulationBtn");
const adminCreditCardFinderBtn = document.querySelector("#adminCreditCardFinderBtn");
const adminCreditCardFinderDialog = document.querySelector("#adminCreditCardFinderDialog");
const adminCreditCardFinderBody = document.querySelector("#adminCreditCardFinderBody");
const adminCreditCardCharge = document.querySelector("#adminCreditCardCharge");
const calculateAdminCreditCardFinderBtn = document.querySelector("#calculateAdminCreditCardFinderBtn");
const zoomOutAdminCreditCardFinderBtn = document.querySelector("#zoomOutAdminCreditCardFinderBtn");
const closeAdminCreditCardFinderDialogBtn = document.querySelector("#closeAdminCreditCardFinderDialog");
const adminMonthlyExpendituresBtn = document.querySelector("#adminMonthlyExpendituresBtn");
const cellphoneBillingHistoryBtn = document.querySelector("#cellphoneBillingHistoryBtn");
const adminNotesRemindersBtn = document.querySelector("#adminNotesRemindersBtn");
const adminNotesRemindersDialog = document.querySelector("#adminNotesRemindersDialog");
const adminNotesRemindersBody = document.querySelector("#adminNotesRemindersBody");
const closeAdminNotesRemindersDialogBtn = document.querySelector("#closeAdminNotesRemindersDialog");
const cellphoneBillingHistoryDialog = document.querySelector("#cellphoneBillingHistoryDialog");
const cellphoneBillingHistoryBody = document.querySelector("#cellphoneBillingHistoryBody");
const closeCellphoneBillingHistoryDialogBtn = document.querySelector("#closeCellphoneBillingHistoryDialog");
const billBalanceHistoryDialog = document.querySelector("#billBalanceHistoryDialog");
const billBalanceHistoryTitle = document.querySelector("#billBalanceHistoryTitle");
const billBalanceHistoryBody = document.querySelector("#billBalanceHistoryBody");
const allBillBalanceHistoryDialog = document.querySelector("#allBillBalanceHistoryDialog");
const allBillBalanceHistoryBody = document.querySelector("#allBillBalanceHistoryBody");
const allBillDetailDialog = document.querySelector("#allBillDetailDialog");
const allBillDetailTitle = document.querySelector("#allBillDetailTitle");
const allBillDetailBody = document.querySelector("#allBillDetailBody");
const closeBillBalanceHistoryDialogBtn = document.querySelector("#closeBillBalanceHistoryDialog");
const adminMonthlyExpendituresDialog = document.querySelector("#adminMonthlyExpendituresDialog");
const adminMonthlyExpendituresBody = document.querySelector("#adminMonthlyExpendituresBody");
const closeAdminMonthlyExpendituresDialogBtn = document.querySelector("#closeAdminMonthlyExpendituresDialog");
const addAdminMonthlyExpenditureBtn = document.querySelector("#addAdminMonthlyExpenditureBtn");
const importAdminMonthlyExpendituresBtn = document.querySelector("#importAdminMonthlyExpendituresBtn");
const saveAdminMonthlyExpendituresBtn = document.querySelector("#saveAdminMonthlyExpendituresBtn");
const restoreAdminMonthlyExpendituresBtn = document.querySelector("#restoreAdminMonthlyExpendituresBtn");
const adminBillSimulationStatus = document.querySelector("#adminBillSimulationStatus");
const adminBillSimulationDialog = document.querySelector("#adminBillSimulationDialog");
const adminBillSimulationBody = document.querySelector("#adminBillSimulationBody");
const closeAdminBillSimulationDialogBtn = document.querySelector("#closeAdminBillSimulationDialog");
const saveAdminBillSimulationBtn = document.querySelector("#saveAdminBillSimulationBtn");
const applyAdminBillSimulationBtn = document.querySelector("#applyAdminBillSimulationBtn");
const exitAdminBillSimulationBtn = document.querySelector("#exitAdminBillSimulationBtn");
const assignDueDatesBtn = document.querySelector("#assignDueDatesBtn");
const undoCopyBillsToNextMonthBtn = document.querySelector("#undoCopyBillsToNextMonthBtn");
const monthlyBillsReportBtn = document.querySelector("#monthlyBillsReportBtn");
const balanceProgressReportBtn = document.querySelector("#balanceProgressReportBtn");
const adminBillSmsControls = document.querySelector("#adminBillSmsControls");
const toggleAdminBillSmsBtn = document.querySelector("#toggleAdminBillSmsBtn");
const adminBillSmsContent = document.querySelector("#adminBillSmsContent");
const sendAdminBillSmsBtn = document.querySelector("#sendAdminBillSmsBtn");
const adminBillSmsTime = document.querySelector("#adminBillSmsTime");
const adminBillSmsStatus = document.querySelector("#adminBillSmsStatus");
const billMBFDisplay = document.querySelector("#billMBFDisplay");
const billList = document.querySelector("#billList");
const billTotal = document.querySelector("#billTotal");
const billPaid = document.querySelector("#billPaid");
const billCashUsed = document.querySelector("#billCashUsed");
const billRemaining = document.querySelector("#billRemaining");
const billCashFlow = document.querySelector("#billCashFlow");
const billCoverage = document.querySelector("#billCoverage");
const billPastDue = document.querySelector("#billPastDue");
const billInterestToPay = document.querySelector("#billInterestToPay");
const billInterestPaidSoFar = document.querySelector("#billInterestPaidSoFar");
const billPrincipalToPay = document.querySelector("#billPrincipalToPay");
const billPrincipalPaidSoFar = document.querySelector("#billPrincipalPaidSoFar");
const billBalanceProgressCard = document.querySelector("#billBalanceProgressCard");
const billBalanceProgress = document.querySelector("#billBalanceProgress");
const billBalanceProgressExplain = document.querySelector("#billBalanceProgressExplain");
billBalanceProgressExplain?.addEventListener("click", () => openAllBillBalanceHistory({ explainMonthly: true }));
const billProgressExcludeGreenSky = document.querySelector("#billProgressExcludeGreenSky");
const billProgressFilterKey = "admin-balance-progress-exclude-green-sky";
try { if (billProgressExcludeGreenSky) billProgressExcludeGreenSky.checked = localStorage.getItem(billProgressFilterKey) === "true"; } catch { /* This display preference is optional. */ }
billProgressExcludeGreenSky?.addEventListener("change", () => {
  try { localStorage.setItem(billProgressFilterKey, String(billProgressExcludeGreenSky.checked)); } catch { /* The current view still updates. */ }
  updateBillTotals();
});
const adminProposedPreviewStatus = document.querySelector("#adminProposedPreviewStatus");
const budgetAlert = document.querySelector("#budgetAlert");
const upcomingBillsBanner = document.querySelector("#upcomingBillsBanner");
const billGroupFullBtn = document.querySelector("#billGroupFullBtn");
const billGroupEarlyBtn = document.querySelector("#billGroupEarlyBtn");
const billGroupMidBtn = document.querySelector("#billGroupMidBtn");
const billGroupLateBtn = document.querySelector("#billGroupLateBtn");
const upcomingBillsDialog = document.querySelector("#upcomingBillsDialog");
const upcomingBillsDialogSummary = document.querySelector("#upcomingBillsDialogSummary");
const upcomingBillsDialogList = document.querySelector("#upcomingBillsDialogList");
const closeUpcomingBillsDialogBtn = document.querySelector("#closeUpcomingBillsDialog");
const billColumnSumDialog = document.querySelector("#billColumnSumDialog");
const billColumnSumTitle = document.querySelector("#billColumnSumTitle");
const billColumnSumBody = document.querySelector("#billColumnSumBody");
const closeBillColumnSumDialogBtn = document.querySelector("#closeBillColumnSumDialog");
const chooseJsonBackupBtn = document.querySelector("#chooseJsonBackupBtn");
const saveJsonBackupBtn = document.querySelector("#saveJsonBackupBtn");
const openJsonBackupBtn = document.querySelector("#openJsonBackupBtn");
const openJsonBackupInput = document.querySelector("#openJsonBackupInput");
const validateJsonBackupBtn = document.querySelector("#validateJsonBackupBtn");
const viewJsonBackupBtn = document.querySelector("#viewJsonBackupBtn");
const repairAdminFromBackupBtn = document.querySelector("#repairAdminFromBackupBtn");
const viewBillAuditBtn = document.querySelector("#viewBillAuditBtn");
const restoreBillSnapshotBtn = document.querySelector("#restoreBillSnapshotBtn");
const billSyncAlertBanner = document.querySelector("#billSyncAlertBanner");
const billSyncAlertTitle = document.querySelector("#billSyncAlertTitle");
const billSyncAlertText = document.querySelector("#billSyncAlertText");
const reviewBillSyncAlertBtn = document.querySelector("#reviewBillSyncAlertBtn");
const pullLatestSyncAlertBtn = document.querySelector("#pullLatestSyncAlertBtn");
const restoreBillSyncAlertBtn = document.querySelector("#restoreBillSyncAlertBtn");
const dismissBillSyncAlertBtn = document.querySelector("#dismissBillSyncAlertBtn");
const jsonBackupViewerDialog = document.querySelector("#jsonBackupViewerDialog");
const jsonBackupViewerTitle = document.querySelector("#jsonBackupViewerTitle");
const jsonBackupViewerMeta = document.querySelector("#jsonBackupViewerMeta");
const jsonBackupViewerBody = document.querySelector("#jsonBackupViewerBody");
const closeJsonBackupViewerDialogBtn = document.querySelector("#closeJsonBackupViewerDialog");
const billAuditDialog = document.querySelector("#billAuditDialog");
const billAuditBody = document.querySelector("#billAuditBody");
const closeBillAuditDialogBtn = document.querySelector("#closeBillAuditDialog");
const billSnapshotDialog = document.querySelector("#billSnapshotDialog");
const billSnapshotBody = document.querySelector("#billSnapshotBody");
const closeBillSnapshotDialogBtn = document.querySelector("#closeBillSnapshotDialog");
const hiddenBillList = document.querySelector("#hiddenBillList");
const hiddenBillsContent = document.querySelector("#hiddenBillsContent");
const toggleHiddenBillsBtn = document.querySelector("#toggleHiddenBillsBtn");
const budgetSnapshotList = document.querySelector("#budgetSnapshotList");
const budgetSnapshotsContent = document.querySelector("#budgetSnapshotsContent");
const lifeAdminNotes = document.querySelector("#lifeAdminNotes");
const budgetPanel = document.querySelector("#budgetPanel");
const budgetPanelContent = document.querySelector("#budgetPanelContent");
const lifeAdminPanel = document.querySelector("#lifeAdminPanel");
const lifeAdminPanelContent = document.querySelector("#lifeAdminPanelContent");
const patrickWatchContent = document.querySelector("#patrickWatchContent");
const togglePatrickWatchBtn = document.querySelector("#togglePatrickWatchBtn");
const processGuideBtn = document.querySelector("#processGuideBtn");
const urgencyReportBtn = document.querySelector("#urgencyReportBtn");
const patrickChangeReportBtn = document.querySelector("#patrickChangeReportBtn");
const htmlEmailDashboardReportBtn = document.querySelector("#htmlEmailDashboardReportBtn");
const toggleBillsBtn = document.querySelector("#hideBillsBtn");
const toggleLifeAdminBtn = document.querySelector("#hideLifeAdminBtn");
const workScheduleEntryBtn = document.querySelector("#workScheduleEntryBtn");
const workSchedulePanel = document.querySelector("#workSchedulePanel");
const workScheduleContent = document.querySelector("#workScheduleContent");
const toggleWorkScheduleBtn = document.querySelector("#toggleWorkScheduleBtn");
const workScheduleSelect = document.querySelector("#workScheduleSelect");
const workSchedulePrevBtn = document.querySelector("#workSchedulePrevBtn");
const workScheduleNextBtn = document.querySelector("#workScheduleNextBtn");
const newWorkScheduleBtn = document.querySelector("#newWorkScheduleBtn");
const workScheduleRows = document.querySelector("#workScheduleRows");
const workScheduleTotal = document.querySelector("#workScheduleTotal");
const workScheduleSummary = document.querySelector("#workScheduleSummary");
const momMedicationRefillBtn = document.querySelector("#momMedicationRefillBtn");
const momMedicationPanel = document.querySelector("#momMedicationPanel");
const momMedicationContent = document.querySelector("#momMedicationContent");
const toggleMomMedicationBtn = document.querySelector("#toggleMomMedicationBtn");
const markMomMedicationRefilledBtn = document.querySelector("#markMomMedicationRefilledBtn");
const addMomMedicationBtn = document.querySelector("#addMomMedicationBtn");
const momMedicationLastRefill = document.querySelector("#momMedicationLastRefill");
const momMedicationFrequencyDays = document.querySelector("#momMedicationFrequencyDays");
const momMedicationNextRefill = document.querySelector("#momMedicationNextRefill");
const momMedicationReminderDate = document.querySelector("#momMedicationReminderDate");
const momMedicationRows = document.querySelector("#momMedicationRows");
const workScheduleDialog = document.querySelector("#workScheduleDialog");
const workScheduleForm = document.querySelector("#workScheduleForm");
const workScheduleWeekStart = document.querySelector("#workScheduleWeekStart");
const workScheduleReceivedOn = document.querySelector("#workScheduleReceivedOn");
const workScheduleEntryRows = document.querySelector("#workScheduleEntryRows");
const toggleBudgetSnapshotsBtn = document.querySelector("#toggleBudgetSnapshotsBtn");
const hideBillsBtn = document.querySelector("#hideBillsBtn");
const toggleBillsCompactBtn = document.querySelector("#toggleBillsCompactBtn");
const togglePayoffDateColumnsBtn = document.querySelector("#togglePayoffDateColumnsBtn");
const adminTabletGridViewBtn = document.querySelector("#adminTabletGridViewBtn");
const toggleBillsPopoutBtn = document.querySelector("#toggleBillsPopoutBtn");
const hideLifeAdminBtn = document.querySelector("#hideLifeAdminBtn");
const pdfUploadInput = document.querySelector("#pdfUploadInput");
const viewDocumentsBtn = document.querySelector("#viewDocumentsBtn");
const closeDocumentsDialogBtn = document.querySelector("#closeDocumentsDialog");
const documentsList = document.querySelector("#documentsList");
const markPatrickReviewedBtn = document.querySelector("#markPatrickReviewedBtn");
const closeAllPatrickBtn = document.querySelector("#closeAllPatrickBtn");
const commentHistoryDialog = document.querySelector("#commentHistoryDialog");
const commentHistoryTitle = document.querySelector("#commentHistoryTitle");
const commentHistoryList = document.querySelector("#commentHistoryList");
const patrickTodayCount = document.querySelector("#patrickTodayCount");
const patrickPendingCount = document.querySelector("#patrickPendingCount");
const patrickClosedCount = document.querySelector("#patrickClosedCount");
const patrickWatchList = document.querySelector("#patrickWatchList");
const patrickViewOpenBtn = document.querySelector("#patrickViewOpenBtn");
const patrickViewClosedBtn = document.querySelector("#patrickViewClosedBtn");
const patrickViewAllBtn = document.querySelector("#patrickViewAllBtn");
let dericPinValidatedForSession = false;
const validatedProtectedClientIds = new Set();
let taskViewMode = loadTaskViewMode();
let activeMedicationTaskId = "";
let forceCurrentBillMonthOnNextRemoteApply = false;
const BILL_AUDIT_LIMIT = 400;
const BILL_SNAPSHOT_LIMIT = 40;
const ADMIN_BILL_TYPE_OPTIONS = ["Credit Card", "Merchant Card", "Taxes", "Loan", "Other"];
const BILL_AUDIT_FIELDS = [
  "name",
  "type",
  "apr",
  "previousBalance",
  "currentBalance",
  "diff",
  "creditLimit",
  "amount",
  "transactionNumber",
  "due",
  "paidAmount",
  "recommendedPayment",
  "paidDate",
  "creditPercent",
  "status",
  "notes",
  "specialNote",
  "observation"
];

const BILL_AUDIT_FIELD_LABELS = {
  name: "Bill",
  type: "Type",
  apr: "APR",
  previousBalance: "Prev Bal",
  currentBalance: "Current Bal",
  diff: "Diff",
  creditLimit: "Credit Line",
  amount: "Due Amt",
  paidAmount: "Paid Amt",
  recommendedPayment: "Recommended",
  transactionNumber: "Tran #",
  due: "Due",
  paidDate: "Date Paid",
  creditPercent: "% Credit",
  status: "Status",
  notes: "Notes",
  specialNote: "Special Note",
  observation: "Observation"
};

const BILL_COLUMN_SUM_CONFIG = {
  "bill-col-interest-paid": {
    label: "Interest paid or expected",
    getValue: bill => estimateBillPaymentAllocation(bill).interestPaid + getBillInterestDisplay(bill).expected
  },
  "bill-col-principal-paid": {
    label: "Principal paid or expected",
    getValue: bill => estimateBillPaymentAllocation(bill).principalPaid + getBillPrincipalDisplay(bill).expected
  },
  "bill-col-prev-bal": {
    label: "Previous balance",
    getValue: bill => getEffectiveBillPreviousBalance(bill)
  },
  "bill-col-current-bal": {
    label: "Current balance",
    getValue: bill => getEffectiveBillCurrentBalance(bill)
  },
  "bill-col-proposed": {
    label: "Proposed reduction",
    getValue: bill => normalizeMoney(bill.proposedAmount)
  },
  "bill-col-diff": {
    label: "Difference",
    getValue: bill => getEffectiveBillCurrentBalance(bill) - getEffectiveBillPreviousBalance(bill)
  },
  "bill-col-credit-line": {
    label: "Credit line",
    getValue: bill => normalizeMoney(bill.creditLimit)
  },
  "bill-col-available-credit": {
    label: "Available credit",
    getValue: bill => getAvailableBillCredit(bill) ?? 0
  },
  "bill-col-due-amt": {
    label: "Due amount",
    getValue: bill => getEffectiveBillAmount(bill)
  },
  "bill-col-paid-amt": {
    label: "Paid amount",
    getValue: bill => normalizeMoney(bill.paidAmount)
  },
  "bill-col-recommended": {
    label: "Recommended payment",
    getValue: (bill, recommendedPayments) => normalizeMoney(recommendedPayments.get(bill.id) ?? getEffectiveBillAmount(bill))
  }
};

const BILL_HEADER_TOOLTIPS = {
  "Bill": "Bill or account name.",
  "Type": "Bill category used for planning and payoff rules.",
  "APR": "Annual percentage rate. It is used to estimate monthly interest and the payoff date.",
  "Interest Paid": "Recorded payments show their estimated interest portion. A tilde (~) marks expected interest for an unpaid bill if its scheduled due amount is paid, based on balance × APR ÷ 12 and capped at the due amount. The total combines paid and expected interest and has a tilde whenever it includes an estimate. These are not bank-reported interest charges.",
  "Principal Paid": "Recorded Paid Amt minus its estimated interest portion. A tilde (~) marks expected principal if an unpaid bill's scheduled Due Amt is paid: Due Amt minus expected interest. The total combines recorded and expected principal and has a tilde when it includes estimates. These are planning estimates, not bank-reported principal amounts.",
  "Prev Bal": "Balance carried into the selected month from the prior month’s closing balance. Click to view the column total.",
  "Current Bal": "Current recorded balance for the selected month. Click to view the column total.",
  "Proposed": "Optional one-time cash reduction. Turn on Preview Proposed Reductions, then select an amount to temporarily subtract it from Current Bal and recalculate the grid. The saved actual balance is never changed.",
  "Diff": "Current Balance minus Previous Balance. A negative value shows the balance fell. Click to view the column total.",
  "Pay More": "Payment guidance. It identifies paid bills where estimated interest consumes more than the principal-reducing portion of the payment.",
  "Credit Line": "Hover a bill's Credit Line value to see its available amount and percentage. Click to view the column total.",
  "Available Credit": "Credit Line minus Current Balance, limited to the credit line and never below zero. Proposed reduction preview is reflected here. Click to view the column total.",
  "Amount": "Scheduled amount due for this bill in the selected month.",
  "Due Amt": "Scheduled amount due for this bill in the selected month. Click to view the column total.",
  "Paid Amt": "Amount recorded as paid in the selected month. Click to view the column total.",
  "Recommended": "Calculated monthly payoff target. It is at least the scheduled Due Amt or estimated monthly interest, then allocates a weighted 36-month payoff amount. Click to view the column total.",
  "Expected Paid Off Date": "Estimate based on Current Balance, APR, and a fixed monthly Recommended amount with no new charges. Due Amt is not used directly, except that it helps set the Recommended amount. Taxes are recurring and display Ongoing.",
  "With Due Amt": "Payoff estimate using Current Balance, APR, and the fixed monthly Due Amt with no new charges. This shows the payoff date if only the scheduled amount is paid. Taxes are recurring and display Ongoing.",
  "Tran #": "Payment transaction or confirmation number.",
  "Due": "Scheduled payment due date.",
  "Date Paid": "Date the payment was recorded as paid.",
  "% Credit": "Available credit percentage: (Credit Line − Current Balance) ÷ Credit Line.",
  "Status": "Current payment status for the selected month.",
  "Notes": "Bill notes and payment guidance.",
  "Special Note": "A separate note for this bill and month. Edit the cell to save it with the Admin bill.",
  "Observation": "The three most recent recorded Current Bal values, newest first. Hover the value for the month and bill details.",
  "Actions": "Controls for hiding, restoring, or deleting the bill."
};

function applyBillHeaderTooltips(header) {
  header?.querySelectorAll("span").forEach(cell => {
    const tooltip = BILL_HEADER_TOOLTIPS[cell.textContent.trim()];
    if (tooltip) cell.title = tooltip;
  });
}

const fields = {
  id: document.querySelector("#taskId"),
  title: document.querySelector("#taskTitle"),
  category: document.querySelector("#taskCategory"),
  owner: document.querySelector("#taskOwner"),
  status: document.querySelector("#taskStatus"),
  priority: document.querySelector("#taskPriority"),
  due: document.querySelector("#taskDue"),
  percent: document.querySelector("#taskPercent"),
  next: document.querySelector("#taskNext"),
  tag: document.querySelector("#taskLabel"),
  tagTone: document.querySelector("#taskLabelTone"),
  notes: document.querySelector("#taskNotes"),
  comment: document.querySelector("#taskComment"),
  comments: document.querySelector("#taskComments")
};

const taskLabelAdminRow = document.querySelector("#taskLabelAdminRow");
let currentUserCollapsed = true;

function loadState() {
  if (!activeClientId || !getStorageKey()) return buildUnselectedClientState();
  const seedData = getSeedData();
  const saved = localStorage.getItem(getStorageKey());
  if (!saved) return initializeState(structuredClone(seedData));
  try {
    const parsed = JSON.parse(saved);
    const loaded = {
      dataVersion: Number(parsed.dataVersion) || 0,
      notes: parsed.notes || "",
      verizonCellphoneNotes2: typeof parsed.verizonCellphoneNotes2 === "string" ? parsed.verizonCellphoneNotes2 : DEFAULT_VERIZON_CELLPHONE_NOTES_2,
      verizonDiscountReminders: parsed.verizonDiscountReminders && typeof parsed.verizonDiscountReminders === "object" ? parsed.verizonDiscountReminders : null,
      verizonBillAnalysis: parsed.verizonBillAnalysis && typeof parsed.verizonBillAnalysis === "object" ? parsed.verizonBillAnalysis : null,
      verizonBillReviews: parsed.verizonBillReviews && typeof parsed.verizonBillReviews === "object" ? parsed.verizonBillReviews : {},
      verizonDeviceHistory: parsed.verizonDeviceHistory && Array.isArray(parsed.verizonDeviceHistory.months) ? parsed.verizonDeviceHistory : null,
      attCancellationTransactions: Array.isArray(parsed.attCancellationTransactions) ? parsed.attCancellationTransactions : structuredClone(ATT_CANCELLATION_NOTES.transactions),
      attCancellationBankUpdate20261020: parsed.attCancellationBankUpdate20261020 === true,
      attCancellationBankUpdate20261021: parsed.attCancellationBankUpdate20261021 === true,
      attCancellationBankUpdate20261024: parsed.attCancellationBankUpdate20261024 === true,
      attPhoneReturns: parsed.attPhoneReturns && typeof parsed.attPhoneReturns === "object" ? parsed.attPhoneReturns : structuredClone(ATT_PHONE_RETURNS_DEFAULT),
      runningNotes: Array.isArray(parsed.runningNotes) ? parsed.runningNotes : [],
      adminNotesReminders: Array.isArray(parsed.adminNotesReminders) ? parsed.adminNotesReminders : structuredClone(seedData.adminNotesReminders || []),
      hospitalBill: parsed.hospitalBill || structuredClone(seedData.hospitalBill || null),
      insurancePlans: parsed.insurancePlans || structuredClone(seedData.insurancePlans || null),
      yorktownTaxes: Array.isArray(parsed.yorktownTaxes) ? parsed.yorktownTaxes : structuredClone(seedData.yorktownTaxes || []),
      carService: parsed.carService || structuredClone(seedData.carService || null),
      homeHeatingOil: parsed.homeHeatingOil || structuredClone(seedData.homeHeatingOil || { capacity: 275, deliveries: [], readings: [] }),
      documents: Array.isArray(parsed.documents) ? parsed.documents : [],
      collapsedTaskGroupsVersion: Number(parsed.collapsedTaskGroupsVersion) || 0,
      currentUser: parsed.currentUser || PATRICK_EMAIL,
      history: Array.isArray(parsed.history) ? parsed.history : [],
      lastSavedAt: parsed.lastSavedAt || "",
      panelVisibilityVersion: Number(parsed.panelVisibilityVersion) || 0,
      hiddenPanels: parsed.hiddenPanels || {},
      collapsedTaskGroups: parsed.collapsedTaskGroups || {},
      billMonth: parsed.billMonth || "",
      monthlyBudgetFund: normalizeMoney(parsed.monthlyBudgetFund ?? seedData.monthlyBudgetFund ?? 0),
      showPayoffDateColumns: parsed.showPayoffDateColumns === true,
      monthlyExpenditures: parsed.monthlyExpenditures || {},
      monthlyBudgets: parsed.monthlyBudgets || {},
      budgetSnapshots: Array.isArray(parsed.budgetSnapshots) ? parsed.budgetSnapshots : structuredClone(seedData.budgetSnapshots || []),
      billAuditLog: Array.isArray(parsed.billAuditLog) ? parsed.billAuditLog : structuredClone(seedData.billAuditLog || []),
      billSnapshots: Array.isArray(parsed.billSnapshots) ? parsed.billSnapshots : structuredClone(seedData.billSnapshots || []),
      adminBillSimulation: parsed.adminBillSimulation || { projections: [] },
      bills: Array.isArray(parsed.bills) ? parsed.bills : structuredClone(seedData.bills),
      lifeAdminNotes: Array.isArray(parsed.lifeAdminNotes) ? parsed.lifeAdminNotes : structuredClone(seedData.lifeAdminNotes),
      workSchedules: Array.isArray(parsed.workSchedules) ? parsed.workSchedules : [],
      momMedicationRefill: parsed.momMedicationRefill || null,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : structuredClone(seedData.tasks)
    };
    const migrated = applyDataMigrations(loaded);
    const initialized = initializeState(loaded);
    if (migrated) {
      try { localStorage.setItem(getStorageKey(), JSON.stringify(initialized)); }
      catch (error) {
        if (!isStorageQuotaError(error)) throw error;
        localCacheWriteFailed = true;
      }
    }
    return initialized;
  } catch {
    return initializeState(structuredClone(seedData));
  }
}

function supportsJsonBackupFileAccess() {
  return typeof window.showSaveFilePicker === "function" && typeof window.indexedDB !== "undefined";
}

function getJsonBackupMetaKey(clientId = activeClientId || "") {
  return `tracker-json-backup-meta-v1-${clientId || "none"}`;
}

function readJsonBackupMeta(clientId = activeClientId || "") {
  const raw = localStorage.getItem(getJsonBackupMetaKey(clientId));
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeJsonBackupMeta(meta, clientId = activeClientId || "") {
  if (!clientId) return;
  const key = getJsonBackupMetaKey(clientId);
  if (!meta) {
    localStorage.removeItem(key);
    return;
  }
  localStorage.setItem(key, JSON.stringify(meta));
}

function openJsonBackupDb() {
  if (!supportsJsonBackupFileAccess()) return Promise.resolve(null);
  if (jsonBackupDbPromise) return jsonBackupDbPromise;
  jsonBackupDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(JSON_BACKUP_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(JSON_BACKUP_STORE_NAME)) {
        db.createObjectStore(JSON_BACKUP_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open JSON backup database"));
  }).catch(error => {
    jsonBackupDbPromise = null;
    throw error;
  });
  return jsonBackupDbPromise;
}

async function getJsonBackupHandleFromDb(clientId) {
  if (!clientId || !supportsJsonBackupFileAccess()) return null;
  const db = await openJsonBackupDb();
  if (!db) return null;
  return await new Promise((resolve, reject) => {
    const transaction = db.transaction(JSON_BACKUP_STORE_NAME, "readonly");
    const request = transaction.objectStore(JSON_BACKUP_STORE_NAME).get(clientId);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("Could not read JSON backup handle"));
  });
}

async function getExpenditureImportDirectoryHandle() {
  const db = await openJsonBackupDb();
  if (!db) return null;
  return await new Promise((resolve, reject) => {
    const request = db.transaction(JSON_BACKUP_STORE_NAME, "readonly").objectStore(JSON_BACKUP_STORE_NAME).get(EXPENDITURE_IMPORT_DIRECTORY_HANDLE_KEY);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("Could not read the expenditure import folder."));
  });
}

async function saveExpenditureImportDirectoryHandle(handle) {
  const db = await openJsonBackupDb();
  if (!db) return;
  await new Promise((resolve, reject) => {
    const request = db.transaction(JSON_BACKUP_STORE_NAME, "readwrite").objectStore(JSON_BACKUP_STORE_NAME).put(handle, EXPENDITURE_IMPORT_DIRECTORY_HANDLE_KEY);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error || new Error("Could not remember the expenditure import folder."));
  });
}
async function saveJsonBackupHandleToDb(clientId, handle) {
  if (!clientId || !supportsJsonBackupFileAccess()) return;
  const db = await openJsonBackupDb();
  if (!db) return;
  await new Promise((resolve, reject) => {
    const transaction = db.transaction(JSON_BACKUP_STORE_NAME, "readwrite");
    const request = transaction.objectStore(JSON_BACKUP_STORE_NAME).put(handle, clientId);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error || new Error("Could not save JSON backup handle"));
  });
}

async function ensureJsonBackupPermission(handle, mode = "readwrite", requestIfNeeded = true) {
  if (!handle) return false;
  let permissionChecked = false;
  if (typeof handle.queryPermission === "function") {
    permissionChecked = true;
    const existing = await handle.queryPermission({ mode });
    if (existing === "granted") return true;
    if (!requestIfNeeded) return false;
  }
  if (requestIfNeeded && typeof handle.requestPermission === "function") {
    const granted = await handle.requestPermission({ mode });
    return granted === "granted";
  }
  return !permissionChecked;
}

function getJsonBackupSuggestedFileName(client = currentClientConfig()) {
  const slug = (client?.fullName || client?.shortName || "client")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${slug || "client"}-firebase-backup.json`;
}

function buildJsonBackupPayload() {
  return {
    app: "3G Tracking and Notifications",
    clientId: activeClientId || "",
    clientName: currentClientConfig()?.fullName || "",
    savedAt: new Date().toISOString(),
    localSavedAt: state.lastSavedAt || "",
    firebaseUpdatedAt: remoteUpdatedAt || "",
    sourceOfTruth: "Firebase Firestore",
    state: structuredClone(state)
  };
}

function getDailyBackupDateKey(value = "") {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function normalizeDailyBackupEntry(entry) {
  if (!entry || typeof entry !== "object") return null;
  const dateKey = String(entry.dateKey || "").trim() || getDailyBackupDateKey(entry.savedAt || "");
  if (!dateKey) return null;
  return {
    id: String(entry.id || `daily-${dateKey}`).trim(),
    dateKey,
    savedAt: entry.savedAt || "",
    localSavedAt: entry.localSavedAt || "",
    firebaseUpdatedAt: entry.firebaseUpdatedAt || "",
    sourceOfTruth: entry.sourceOfTruth || "Firebase Firestore",
    state: structuredClone(entry.state || {})
  };
}

function buildDailyBackupEntryFromPayload(payload) {
  return normalizeDailyBackupEntry({
    id: `daily-${getDailyBackupDateKey(payload?.savedAt || "")}`,
    dateKey: getDailyBackupDateKey(payload?.savedAt || ""),
    savedAt: payload?.savedAt || "",
    localSavedAt: payload?.localSavedAt || "",
    firebaseUpdatedAt: payload?.firebaseUpdatedAt || "",
    sourceOfTruth: payload?.sourceOfTruth || "Firebase Firestore",
    state: structuredClone(payload?.state || {})
  });
}

function mergeDailyBackups(existingPayload, currentPayload) {
  const merged = new Map();
  const existingDaily = Array.isArray(existingPayload?.dailySnapshots) ? existingPayload.dailySnapshots : [];
  existingDaily
    .map(normalizeDailyBackupEntry)
    .filter(Boolean)
    .forEach(entry => merged.set(entry.dateKey, entry));
  const currentDailyEntry = buildDailyBackupEntryFromPayload(currentPayload);
  if (currentDailyEntry) merged.set(currentDailyEntry.dateKey, currentDailyEntry);
  return [...merged.values()].sort((left, right) => {
    return String(left.dateKey || "").localeCompare(String(right.dateKey || ""));
  });
}

function buildJsonBackupComparisonPointId(prefix, key) {
  return `${prefix}:${key}`;
}

function getJsonBackupComparisonPoints(payload) {
  const points = [];
  const dailySnapshots = Array.isArray(payload?.dailySnapshots) ? payload.dailySnapshots : [];
  dailySnapshots
    .map(normalizeDailyBackupEntry)
    .filter(Boolean)
    .forEach(snapshot => {
      points.push({
        id: buildJsonBackupComparisonPointId("daily", snapshot.dateKey),
        kind: "daily",
        key: snapshot.dateKey,
        label: `${snapshot.dateKey} daily archive`,
        timestamp: snapshot.savedAt || snapshot.firebaseUpdatedAt || snapshot.localSavedAt || snapshot.dateKey,
        payload: snapshot
      });
    });
  points.push({
    id: buildJsonBackupComparisonPointId("current", payload?.savedAt || "current"),
    kind: "current",
    key: payload?.savedAt || "current",
    label: "Current backup file",
    timestamp: payload?.savedAt || payload?.firebaseUpdatedAt || payload?.localSavedAt || "",
    payload: {
      savedAt: payload?.savedAt || "",
      localSavedAt: payload?.localSavedAt || "",
      firebaseUpdatedAt: payload?.firebaseUpdatedAt || "",
      state: structuredClone(payload?.state || {})
    }
  });
  return points.sort((left, right) => {
    return String(left.timestamp || "").localeCompare(String(right.timestamp || ""));
  });
}

function collectMonthlyBudgetBillsForComparison(snapshotPayload) {
  const sourceState = snapshotPayload?.state || {};
  const monthlyBudgets = sourceState.monthlyBudgets || {};
  const rows = [];
  Object.entries(monthlyBudgets).forEach(([monthKey, budget]) => {
    const bills = Array.isArray(budget?.bills) ? budget.bills : [];
    bills.map(normalizeBill).forEach(bill => {
      rows.push({
        monthKey,
        bill
      });
    });
  });
  return rows;
}

function compareBackupBillSnapshots(leftPayload, rightPayload) {
  const leftRows = collectMonthlyBudgetBillsForComparison(leftPayload);
  const rightRows = collectMonthlyBudgetBillsForComparison(rightPayload);
  const leftMap = new Map(leftRows.map(entry => [`${entry.monthKey}::${buildBillIdentityKey(entry.bill)}`, entry]));
  const rightMap = new Map(rightRows.map(entry => [`${entry.monthKey}::${buildBillIdentityKey(entry.bill)}`, entry]));
  const keys = new Set([...leftMap.keys(), ...rightMap.keys()]);
  const fields = [
    ["name", "Bill"],
    ["apr", "APR"],
    ["previousBalance", "Prev Bal"],
    ["currentBalance", "Current Bal"],
    ["creditLimit", "Credit Line"],
    ["amount", "Due Amt"],
    ["paidAmount", "Paid Amt"],
    ["transactionNumber", "Tran #"],
    ["due", "Due"],
    ["paidDate", "Date Paid"],
    ["status", "Status"],
    ["notes", "Notes"],
    ["specialNote", "Special Note"]
  ];
  const changes = [];
  keys.forEach(key => {
    const leftEntry = leftMap.get(key);
    const rightEntry = rightMap.get(key);
    const monthKey = leftEntry?.monthKey || rightEntry?.monthKey || "";
    const leftBill = leftEntry?.bill || null;
    const rightBill = rightEntry?.bill || null;
    if (!leftBill && rightBill) {
      changes.push({
        monthKey,
        billName: rightBill.name || "Untitled bill",
        type: "added",
        lines: ["Bill added in later snapshot"]
      });
      return;
    }
    if (leftBill && !rightBill) {
      changes.push({
        monthKey,
        billName: leftBill.name || "Untitled bill",
        type: "removed",
        lines: ["Bill missing in later snapshot"]
      });
      return;
    }
    const lines = [];
    fields.forEach(([fieldKey, label]) => {
      const leftValue = getSensitiveBillValueForAudit(leftBill, fieldKey, new Map());
      const rightValue = getSensitiveBillValueForAudit(rightBill, fieldKey, new Map());
      if (leftValue === rightValue) return;
      lines.push(`${label}: ${formatBillAuditValue(fieldKey, leftValue)} -> ${formatBillAuditValue(fieldKey, rightValue)}`);
    });
    if (lines.length) {
      changes.push({
        monthKey,
        billName: rightBill.name || leftBill.name || "Untitled bill",
        type: "changed",
        lines
      });
    }
  });
  return changes.sort((left, right) => {
    const monthCompare = String(left.monthKey || "").localeCompare(String(right.monthKey || ""));
    if (monthCompare !== 0) return monthCompare;
    return String(left.billName || "").localeCompare(String(right.billName || ""));
  });
}

function getJsonBackupComparisonSelection(payload = currentJsonBackupPayload) {
  const points = getJsonBackupComparisonPoints(payload || {});
  const pointMap = new Map(points.map(point => [point.id, point]));
  const fromPoint = pointMap.get(currentJsonBackupComparison.fromId) || points[0] || null;
  const toPoint = pointMap.get(currentJsonBackupComparison.toId) || points[points.length - 1] || null;
  return { points, fromPoint, toPoint };
}

function isSuspiciousRemoteBillField(field) {
  return [
    "apr",
    "currentBalance",
    "creditLimit",
    "amount",
    "paidAmount",
    "transactionNumber",
    "due",
    "paidDate",
    "status",
    "notes"
  ].includes(String(field || ""));
}

function buildBillSyncAlert(entries = [], updatedAt = "") {
  const suspiciousEntries = (entries || []).filter(entry => isSuspiciousRemoteBillField(entry.field));
  if (!suspiciousEntries.length) return null;
  const affectedBills = [...new Set(suspiciousEntries.map(entry => entry.billName).filter(Boolean))];
  const fieldNames = [...new Set(suspiciousEntries.map(entry => BILL_AUDIT_FIELD_LABELS[entry.field] || entry.field))];
  return {
    clientId: activeClientId || "",
    createdAt: updatedAt || new Date().toISOString(),
    title: "Firebase bill changes need review",
    text: `${affectedBills.length} bill${affectedBills.length === 1 ? "" : "s"} changed during Firebase sync${fieldNames.length ? ` (${fieldNames.join(", ")})` : ""}. Review the recorded changes before deciding whether any bill needs correction.`,
    entries: suspiciousEntries,
    affectedBills
  };
}

function renderBillSyncAlert() {
  if (!billSyncAlertBanner || !billSyncAlertTitle || !billSyncAlertText) return;
  const alert = billSyncAlertState;
  if (!alert || alert.clientId !== activeClientId) {
    billSyncAlertBanner.hidden = true;
    return;
  }
  billSyncAlertTitle.textContent = alert.title || "Bill sync warning";
  billSyncAlertText.textContent = alert.text || "";
  billSyncAlertBanner.hidden = false;
}

async function restoreJsonBackupComparisonFromPoint(pointId = "") {
  if (!activeClientId) {
    alert("Choose a client first.");
    return;
  }
  if (!currentJsonBackupPayload) {
    alert("Open the backup JSON viewer first.");
    return;
  }
  const { points } = getJsonBackupComparisonSelection(currentJsonBackupPayload);
  const point = points.find(entry => entry.id === pointId);
  if (!point?.payload?.state) {
    alert("The selected backup snapshot could not be found.");
    return;
  }
  if (!confirm(`Restore ${currentClientConfig()?.shortName || "this client"} from ${point.label}?\n\nThis will replace the current in-browser state and save it back to Firebase.`)) {
    return;
  }

  const month = state.billMonth || defaultBillMonth();
  captureBillSnapshot(`Before JSON restore (${point.label})`, month);
  const restoredState = initializeState(structuredClone(point.payload.state || {}));
  const selectedUserEmail = state.currentUser;
  state = restoredState;
  if (selectedUserEmail) {
    state.currentUser = allowedUsers.some(user => user.email === selectedUserEmail) ? selectedUserEmail : state.currentUser;
  }
  state.lastSavedAt = new Date().toISOString();
  billSyncAlertState = null;
  saveState();
  render();
  alert(`Restored ${currentClientConfig()?.shortName || "client"} from ${point.label}.`);
}

function normalizeStateForValidation(value) {
  return JSON.stringify(value ?? {});
}

function getJsonBackupStatusText() {
  if (!activeClientId) return "";
  if (!supportsJsonBackupFileAccess()) return "JSON backup unavailable in this browser";
  if (!jsonBackupHandle) return "JSON backup not configured";
  const fileName = jsonBackupMeta?.fileName || "configured";
  const savedAtText = jsonBackupMeta?.lastSavedAt
    ? `saved ${formatDateTime(jsonBackupMeta.lastSavedAt)}`
    : "awaiting first save";
  const validationText = jsonBackupMeta?.lastValidationResult
    ? `validation ${jsonBackupMeta.lastValidationResult}`
    : "not yet validated";
  return `JSON backup ${fileName}; ${savedAtText}; ${validationText}`;
}

function updateJsonBackupLocation() {
  const fileName = document.querySelector("#jsonBackupFileName");
  const location = document.querySelector("#jsonBackupFileLocation");
  const savedAt = document.querySelector("#jsonBackupFileSavedAt");
  if (repairAdminFromBackupBtn) {
    repairAdminFromBackupBtn.hidden = activeClientId !== "admin";
    repairAdminFromBackupBtn.disabled = activeClientId !== "admin" || !supabaseEnabled || jsonBackupHandle?.name !== "admin-firebase-backup.json";
    repairAdminFromBackupBtn.title = !jsonBackupHandle || jsonBackupHandle.name !== "admin-firebase-backup.json"
      ? "Use Choose Backup JSON once to connect admin-firebase-backup.json in this browser."
      : "Read admin-firebase-backup.json and repair an incomplete Firebase archive after your confirmation.";
  }
  if (!fileName || !location || !savedAt) return;
  if (!activeClientId) {
    fileName.textContent = "Choose a client first";
    location.textContent = "No backup file selected";
    savedAt.textContent = "—";
    return;
  }
  const name = jsonBackupHandle?.name || jsonBackupMeta?.fileName || "";
  fileName.textContent = name || "No backup file selected";
  const adminLocalPath = getAdminBackupPathBesideApp();
  location.textContent = adminLocalPath
    ? `${adminLocalPath}${jsonBackupHandle?.name === "admin-firebase-backup.json" ? " (selected file name matches)" : "; use Choose Backup JSON to connect this file"}`
    : jsonBackupHandle
      ? `In the folder chosen on this device. The browser does not reveal its full path; search for ${name}.`
      : name
        ? "File access is not connected here. Use Choose Backup JSON to select it again."
        : "Choose Backup JSON to select a folder and file.";
  savedAt.textContent = jsonBackupMeta?.lastSavedAt
    ? `${formatDateTime(jsonBackupMeta.lastSavedAt)} (last recorded successful save)`
    : "No successful save recorded";
}

async function repairAdminFromConfiguredBackup() {
  if (activeClientId !== "admin" || jsonBackupHandle?.name !== "admin-firebase-backup.json") {
    alert("Use Choose Backup JSON to connect admin-firebase-backup.json first.");
    return;
  }
  try {
    const payload = await readJsonBackupPayload();
    if (payload?.clientId !== "admin" || !payload?.state) throw new Error("The selected file is not an Admin backup with saved data.");
    currentJsonBackupPayload = payload;
    const currentPoint = getJsonBackupComparisonPoints(payload).find(point => point.kind === "current");
    if (!currentPoint) throw new Error("The backup has no current saved state.");
    await repairFirebaseFromJsonBackup(currentPoint.id);
  } catch (error) {
    alert(`Could not use the Admin backup file. Choose Backup JSON to reconnect it if browser access expired.\n\n${error.message}`);
  }
}

function getAdminBackupPathBesideApp() {
  if (activeClientId !== "admin" || window.location.protocol !== "file:") return "";
  const pathname = decodeURIComponent(new URL("admin-firebase-backup.json", window.location.href).pathname);
  return pathname.replace(/^\/(?:([A-Za-z]:)\/)/, "$1/").replaceAll("/", "\\");
}

async function loadConfiguredJsonBackupForActiveClient() {
  jsonBackupHandle = null;
  jsonBackupMeta = null;
  jsonBackupLoadedClientId = activeClientId || "";
  if (!activeClientId) {
    updateDataStoreStatus();
    updateClientChrome();
    return;
  }

  jsonBackupMeta = readJsonBackupMeta(activeClientId);
  if (!supportsJsonBackupFileAccess()) {
    updateDataStoreStatus();
    updateClientChrome();
    return;
  }

  try {
    jsonBackupHandle = await getJsonBackupHandleFromDb(activeClientId);
  } catch (error) {
    jsonBackupMeta = {
      ...(jsonBackupMeta || {}),
      fileName: jsonBackupMeta?.fileName || "",
      lastValidationResult: `unavailable (${error.message})`
    };
    writeJsonBackupMeta(jsonBackupMeta, activeClientId);
  }
  updateDataStoreStatus();
  updateClientChrome();
}

async function readJsonBackupPayload() {
  if (!jsonBackupHandle) throw new Error("No JSON backup file is configured for this client.");
  const hasPermission = await ensureJsonBackupPermission(jsonBackupHandle, "readwrite");
  if (!hasPermission) throw new Error("Permission to read the JSON backup file was not granted.");
  const file = await jsonBackupHandle.getFile();
  const text = await file.text();
  if (!text.trim()) throw new Error("The JSON backup file is empty.");
  return JSON.parse(text);
}

async function saveJsonBackupNow(reason = "auto", requestPermission = false) {
  if (!activeClientId || !jsonBackupHandle) return false;
  const hasPermission = await ensureJsonBackupPermission(jsonBackupHandle, "readwrite", requestPermission);
  if (!hasPermission) {
    if (!requestPermission) {
      jsonBackupMeta = {
        ...(jsonBackupMeta || {}),
        fileName: jsonBackupMeta?.fileName || jsonBackupHandle?.name || "",
        lastSavedAt: jsonBackupMeta?.lastSavedAt || "",
        lastSavedReason: jsonBackupMeta?.lastSavedReason || "",
        lastValidationAt: jsonBackupMeta?.lastValidationAt || "",
        lastValidationResult: "backup access required (click Save Backup JSON)"
      };
      writeJsonBackupMeta(jsonBackupMeta, activeClientId);
      updateDataStoreStatus();
      return false;
    }
    throw new Error("Permission to write the JSON backup file was not granted.");
  }

  const payload = buildJsonBackupPayload();
  let existingPayload = null;
  try {
    const existingFile = await jsonBackupHandle.getFile();
    const existingText = await existingFile.text();
    if (existingText.trim()) {
      existingPayload = JSON.parse(existingText);
    }
  } catch {
    existingPayload = null;
  }
  payload.dailySnapshots = mergeDailyBackups(existingPayload, payload);
  const writable = await jsonBackupHandle.createWritable();
  await writable.write(JSON.stringify(payload, null, 2));
  await writable.close();

  jsonBackupMeta = {
    fileName: jsonBackupHandle.name || jsonBackupMeta?.fileName || getJsonBackupSuggestedFileName(),
    lastSavedAt: payload.savedAt,
    lastSavedReason: reason,
    lastDailyArchiveDate: getDailyBackupDateKey(payload.savedAt),
    lastValidationAt: jsonBackupMeta?.lastValidationAt || "",
    lastValidationResult: jsonBackupMeta?.lastValidationResult || ""
  };
  writeJsonBackupMeta(jsonBackupMeta, activeClientId);
  updateDataStoreStatus();
  return true;
}

function queueJsonBackupSave(reason = "auto") {
  if (!activeClientId || !jsonBackupHandle) {
    updateDataStoreStatus();
    return;
  }
  window.clearTimeout(jsonBackupSaveTimer);
  jsonBackupSaveTimer = window.setTimeout(() => {
    saveJsonBackupNow(reason).catch(error => {
      const accessRequired = /user activation|permission|not allowed/i.test(String(error?.message || ""));
      jsonBackupMeta = {
        ...(jsonBackupMeta || {}),
        fileName: jsonBackupMeta?.fileName || jsonBackupHandle?.name || "",
        lastSavedAt: jsonBackupMeta?.lastSavedAt || "",
        lastSavedReason: jsonBackupMeta?.lastSavedReason || "",
        lastValidationAt: jsonBackupMeta?.lastValidationAt || "",
        lastValidationResult: accessRequired
          ? "backup access required (click Save Backup JSON)"
          : `save failed (${error.message})`
      };
      writeJsonBackupMeta(jsonBackupMeta, activeClientId);
      updateDataStoreStatus();
    });
  }, JSON_BACKUP_SAVE_DELAY_MS);
}

async function chooseJsonBackupFile() {
  if (!activeClientId) {
    alert("Choose a client first, then choose the JSON backup file for that client.");
    return;
  }
  if (!supportsJsonBackupFileAccess()) {
    alert("This browser does not support direct JSON backup files. Use Export as a fallback on this device.");
    return;
  }

  try {
    const handle = await window.showSaveFilePicker({
      suggestedName: getJsonBackupSuggestedFileName(),
      types: [{
        description: "JSON backup",
        accept: { "application/json": [".json"] }
      }]
    });
    await saveJsonBackupHandleToDb(activeClientId, handle);
    jsonBackupHandle = handle;
    jsonBackupMeta = {
      fileName: handle.name || getJsonBackupSuggestedFileName(),
      lastSavedAt: "",
      lastSavedReason: "",
      lastValidationAt: "",
      lastValidationResult: ""
    };
    writeJsonBackupMeta(jsonBackupMeta, activeClientId);
    updateDataStoreStatus();
    await saveJsonBackupNow("manual setup", true);
    updateClientChrome();
    alert(`JSON backup configured for ${currentClientConfig()?.shortName || "this client"}.\n\nFile: ${jsonBackupMeta.fileName}`);
  } catch (error) {
    if (error?.name === "AbortError") return;
    alert(`Could not configure the JSON backup file: ${error.message}`);
  }
}

async function saveConfiguredJsonBackup() {
  if (!activeClientId || !jsonBackupHandle) {
    alert("Choose a backup JSON file first.");
    return;
  }
  try {
    await saveJsonBackupNow("manual save", true);
    updateClientChrome();
    alert(`JSON backup saved for ${currentClientConfig()?.shortName || "this client"}.\n\nFile: ${jsonBackupMeta?.fileName || jsonBackupHandle.name || "Configured file"}`);
  } catch (error) {
    alert(`Could not save the JSON backup.\n\n${error.message}`);
  }
}

async function validateFirebaseAgainstJsonBackup() {
  if (!activeClientId) {
    alert("Choose a client first.");
    return;
  }
  if (!jsonBackupHandle) {
    alert("No JSON backup file is configured for this client yet.");
    return;
  }

  try {
    const payload = await readJsonBackupPayload();
    const clientMatches = String(payload.clientId || "") === String(activeClientId || "");
    const contentMatches = normalizeStateForValidation(payload.state) === normalizeStateForValidation(state);
    const result = clientMatches && contentMatches ? "matched" : clientMatches ? "different content" : "wrong client file";
    jsonBackupMeta = {
      ...(jsonBackupMeta || {}),
      fileName: jsonBackupMeta?.fileName || jsonBackupHandle?.name || "",
      lastSavedAt: jsonBackupMeta?.lastSavedAt || payload.savedAt || "",
      lastSavedReason: jsonBackupMeta?.lastSavedReason || "",
      lastValidationAt: new Date().toISOString(),
      lastValidationResult: result
    };
    writeJsonBackupMeta(jsonBackupMeta, activeClientId);
    updateDataStoreStatus();
    updateClientChrome();
    alert([
      `Client: ${currentClientConfig()?.fullName || activeClientId || "Unknown"}`,
      `Firebase source-of-truth: ${remoteUpdatedAt ? formatDateTime(remoteUpdatedAt) : "Unknown"}`,
      `JSON backup saved: ${payload?.savedAt ? formatDateTime(payload.savedAt) : "Unknown"}`,
      `Backup file: ${jsonBackupMeta.fileName || "Configured file"}`,
      `Validation result: ${result}`
    ].join("\n"));
  } catch (error) {
    jsonBackupMeta = {
      ...(jsonBackupMeta || {}),
      fileName: jsonBackupMeta?.fileName || jsonBackupHandle?.name || "",
      lastSavedAt: jsonBackupMeta?.lastSavedAt || "",
      lastSavedReason: jsonBackupMeta?.lastSavedReason || "",
      lastValidationAt: new Date().toISOString(),
      lastValidationResult: `failed (${error.message})`
    };
    writeJsonBackupMeta(jsonBackupMeta, activeClientId);
    updateDataStoreStatus();
    alert(`Could not validate Firebase against the JSON backup.\n\n${error.message}`);
  }
}

function renderJsonBackupViewerMeta(payload) {
  const client = currentClientConfig();
  const rows = [
    ["Client", client?.fullName || payload?.clientId || "Unknown"],
    ["Backup file", jsonBackupMeta?.fileName || jsonBackupHandle?.name || "Configured file"],
    ["Saved at", payload?.savedAt ? formatDateTime(payload.savedAt) : "Unknown"],
    ["Firebase state", remoteUpdatedAt ? formatDateTime(remoteUpdatedAt) : "Unknown"],
    ["Validation", jsonBackupMeta?.lastValidationResult || "Not run yet"]
  ];
  return rows.map(([label, value]) => `
    <div class="json-backup-viewer-meta-card">
      <strong>${escapeHtml(label)}</strong>
      <span>${escapeHtml(String(value || ""))}</span>
    </div>
  `).join("");
}

function renderJsonBackupComparison(points, payload) {
  const availablePoints = Array.isArray(points) ? points : [];
  if (!availablePoints.length) {
    return `
      <div class="json-backup-viewer-empty">
        No daily backup snapshots are available yet. Save the JSON backup on multiple days to compare bill changes across time.
      </div>
    `;
  }

  const pointMap = new Map(availablePoints.map(point => [point.id, point]));
  let fromId = currentJsonBackupComparison.fromId;
  let toId = currentJsonBackupComparison.toId;

  if (!pointMap.has(fromId) || !pointMap.has(toId) || fromId === toId) {
    const currentPoint = availablePoints.find(point => point.kind === "current") || availablePoints[availablePoints.length - 1];
    const latestArchived = [...availablePoints]
      .filter(point => point.kind !== "current")
      .sort((left, right) => String(right.timestamp || "").localeCompare(String(left.timestamp || "")))[0];
    const fallbackFrom = latestArchived || availablePoints[0];
    const fallbackTo = currentPoint || availablePoints[availablePoints.length - 1];
    fromId = fallbackFrom?.id || "";
    toId = fallbackTo?.id || fallbackFrom?.id || "";
    if (fromId === toId && availablePoints.length > 1) {
      toId = availablePoints[availablePoints.length - 1].id;
    }
    currentJsonBackupComparison = { fromId, toId };
  }

  const fromPoint = pointMap.get(fromId) || availablePoints[0];
  const toPoint = pointMap.get(toId) || availablePoints[availablePoints.length - 1];
  const changes = compareBackupBillSnapshots(fromPoint?.payload || payload, toPoint?.payload || payload);
  const addedCount = changes.filter(change => change.type === "added").length;
  const removedCount = changes.filter(change => change.type === "removed").length;
  const changedCount = changes.filter(change => change.type === "changed").length;
  const totalLineCount = changes.reduce((sum, change) => sum + (Array.isArray(change.lines) ? change.lines.length : 0), 0);

  return `
    <section class="json-backup-compare-panel">
      <div class="json-backup-compare-toolbar">
        <div class="json-backup-compare-field">
          <label for="jsonBackupCompareFrom">Saved day to restore</label>
          <select id="jsonBackupCompareFrom">
            ${availablePoints.map(point => `
              <option value="${escapeHtml(point.id)}" ${point.id === fromId ? "selected" : ""}>
                ${escapeHtml(point.label)}
              </option>
            `).join("")}
          </select>
        </div>
        <div class="json-backup-compare-field">
          <label for="jsonBackupCompareTo">To snapshot</label>
          <select id="jsonBackupCompareTo">
            ${availablePoints.map(point => `
              <option value="${escapeHtml(point.id)}" ${point.id === toId ? "selected" : ""}>
                ${escapeHtml(point.label)}
              </option>
            `).join("")}
          </select>
        </div>
        <div class="json-backup-compare-caption">
          Choose a saved daily backup to restore, or compare it with another backup before restoring.
        </div>
      </div>
      <div class="json-backup-compare-actions">
        <button type="button" class="ghost" id="restoreJsonBackupFromSnapshotBtn" data-point-id="${escapeHtml(fromPoint?.id || "")}">
          Restore <span class="json-backup-restore-emphasis">Selected Saved Day</span>
        </button>
        <button type="button" class="ghost" id="repairFirebaseFromBackupBtn" data-point-id="${escapeHtml(fromPoint?.id || "")}" title="Replace the shared Firebase state with this selected backup after a version check and explicit confirmation. Use only when the Firebase archive is incomplete.">Repair Firebase from Selected Backup</button>
      </div>
      <div class="json-backup-compare-metrics">
        <div class="json-backup-compare-metric">
          <strong>${changes.length}</strong>
          <span>bills with differences</span>
        </div>
        <div class="json-backup-compare-metric">
          <strong>${changedCount}</strong>
          <span>changed</span>
        </div>
        <div class="json-backup-compare-metric">
          <strong>${addedCount}</strong>
          <span>added</span>
        </div>
        <div class="json-backup-compare-metric">
          <strong>${removedCount}</strong>
          <span>removed</span>
        </div>
        <div class="json-backup-compare-metric">
          <strong>${totalLineCount}</strong>
          <span>field deltas</span>
        </div>
      </div>
      ${changes.length ? `
        <div class="json-backup-diff-list">
          ${changes.map(change => `
            <article class="json-backup-diff-card">
              <header>
                <div>
                  <h3>${escapeHtml(change.billName || "Untitled bill")}</h3>
                  <div class="json-backup-diff-meta">
                    <span>${escapeHtml(change.monthKey || "No month")}</span>
                    <span>${escapeHtml(change.type)}</span>
                  </div>
                </div>
              </header>
              <ul>
                ${(Array.isArray(change.lines) ? change.lines : []).map(line => `<li>${escapeHtml(line)}</li>`).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      ` : `
        <div class="json-backup-viewer-empty">
          No bill differences were found between the selected snapshots.
        </div>
      `}
    </section>
  `;
}

function renderJsonBackupViewerBody(payload) {
  const stateJson = JSON.stringify(payload?.state || {}, null, 2);
  const wrapper = document.createElement("div");
  const comparisonPoints = getJsonBackupComparisonPoints(payload);
  wrapper.className = "json-backup-viewer-content";
  wrapper.innerHTML = `
    <div class="json-backup-viewer-toolbar">
      <span class="json-backup-viewer-kicker">Read-only browse view</span>
      <span class="json-backup-viewer-stats">${escapeHtml(`${stateJson.split("\n").length} lines`)}</span>
    </div>
    ${renderJsonBackupComparison(comparisonPoints, payload)}
    <pre class="json-backup-viewer-pre">${escapeHtml(stateJson)}</pre>
  `;
  jsonBackupViewerBody.innerHTML = "";
  jsonBackupViewerBody.appendChild(wrapper);
}

async function openJsonBackupViewer() {
  if (!activeClientId) {
    alert("Choose a client first.");
    return;
  }
  if (!jsonBackupHandle) {
    alert("No JSON backup file is configured for this client yet.");
    return;
  }
  if (!jsonBackupViewerDialog || !jsonBackupViewerBody || !jsonBackupViewerMeta) return;

  const client = currentClientConfig();
  if (jsonBackupViewerTitle) {
    jsonBackupViewerTitle.textContent = `${client?.shortName || "Client"} Daily Backup Recovery`;
  }
  jsonBackupViewerMeta.innerHTML = "";
  jsonBackupViewerBody.innerHTML = `<div class="json-backup-viewer-loading">Loading backup JSON...</div>`;
  if (typeof jsonBackupViewerDialog.showModal === "function" && !jsonBackupViewerDialog.open) {
    jsonBackupViewerDialog.showModal();
  } else if (typeof jsonBackupViewerDialog.show === "function" && !jsonBackupViewerDialog.open) {
    jsonBackupViewerDialog.show();
  }

  try {
    const payload = await readJsonBackupPayload();
    currentJsonBackupPayload = payload;
    currentJsonBackupComparison = { fromId: "", toId: "" };
    jsonBackupViewerMeta.innerHTML = renderJsonBackupViewerMeta(payload);
    renderJsonBackupViewerBody(payload);
  } catch (error) {
    currentJsonBackupPayload = null;
    currentJsonBackupComparison = { fromId: "", toId: "" };
    jsonBackupViewerMeta.innerHTML = "";
    jsonBackupViewerBody.innerHTML = `<div class="json-backup-viewer-error">Could not open the backup JSON.<br><br>${escapeHtml(error.message)}</div>`;
  }
}

async function openSelectedJsonBackupFile(file) {
  if (!file) return;
  try {
    const text = await file.text();
    if (!text.trim()) throw new Error("The selected JSON backup file is empty.");
    const payload = JSON.parse(text);
    if (!payload?.state || !payload?.clientId) throw new Error("The selected file is not a 3G JSON backup.");
    if (activeClientId && payload.clientId !== activeClientId) throw new Error(`This is a ${payload.clientName || payload.clientId} backup. Select that client first.`);
    currentJsonBackupPayload = payload;
    currentJsonBackupComparison = { fromId: "", toId: "" };
    jsonBackupViewerMeta.innerHTML = renderJsonBackupViewerMeta(payload);
    renderJsonBackupViewerBody(payload);
    if (typeof jsonBackupViewerDialog.showModal === "function" && !jsonBackupViewerDialog.open) jsonBackupViewerDialog.showModal();
  } catch (error) {
    alert(`Could not open the selected backup JSON: ${error.message}`);
  }
}
function loadTaskViewMode() {
  if (!activeClientId || !getTaskViewKey()) return "active";
  try {
    const saved = localStorage.getItem(getTaskViewKey());
    return ["active", "done", "all"].includes(saved) ? saved : "active";
  } catch {
    return "active";
  }
}

function saveTaskViewMode() {
  if (!activeClientId || !getTaskViewKey()) return;
  localStorage.setItem(getTaskViewKey(), taskViewMode);
}

function initializeState(loaded, options = {}) {
  const seedData = getSeedData();
  loaded = loaded && typeof loaded === "object" ? loaded : structuredClone(seedData);
  loaded.notes = loaded.notes || "";
  loaded.attCancellationTransactions = Array.isArray(loaded.attCancellationTransactions)
    ? loaded.attCancellationTransactions.filter(item => item && typeof item.id === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date) && typeof item.description === "string" && ["charge", "credit"].includes(item.type) && Number.isFinite(Number(item.amount)) && Number(item.amount) > 0)
    : structuredClone(ATT_CANCELLATION_NOTES.transactions);
  let bankTransactionsUpdated = false;
  if (isAdminClient() && !loaded.attCancellationBankUpdate20261024) {
    loaded.attCancellationTransactions = structuredClone(ATT_CANCELLATION_NOTES.transactions);
    loaded.attCancellationBankUpdate20261020 = true;
    loaded.attCancellationBankUpdate20261021 = true;
    loaded.attCancellationBankUpdate20261024 = true;
    bankTransactionsUpdated = true;
  }
  loaded.attPhoneReturns = loaded.attPhoneReturns && Array.isArray(loaded.attPhoneReturns.phones)
    ? loaded.attPhoneReturns
    : structuredClone(ATT_PHONE_RETURNS_DEFAULT);
  if (!loaded.attPhoneReturns.trackingLabel20261019Applied) {
    const fourthPackage = loaded.attPhoneReturns.phones.find(phone => phone.id === "att-phone-4");
    if (fourthPackage && !String(fourthPackage.shipmentTracking || "").trim()) {
      fourthPackage.shipmentTracking = "878629070181";
    }
    loaded.attPhoneReturns.trackingLabel20261019Applied = true;
  }
  loaded.tasks = Array.isArray(loaded.tasks) ? loaded.tasks : structuredClone(seedData.tasks);
  let stateAdjusted = assignSeedKeys(loaded.tasks) || bankTransactionsUpdated;
  stateAdjusted = addMissingSeedTasks(loaded) || stateAdjusted;
  loaded.bills = Array.isArray(loaded.bills) ? loaded.bills : structuredClone(seedData.bills);
  ensureSeedBills(loaded);
  const repairSnapshot = JSON.stringify({
    tasks: loaded.tasks,
    bills: loaded.bills,
    documents: loaded.documents
  });
  applyOngoingStateRepairs(loaded);
  stateAdjusted = JSON.stringify({
    tasks: loaded.tasks,
    bills: loaded.bills,
    documents: loaded.documents
  }) !== repairSnapshot || stateAdjusted;
  loaded.dataVersion = Number(loaded.dataVersion) || DATA_VERSION;
  let panelVisibilityReset = false;
  loaded.currentUser = allowedUsers.some(user => user.email === loaded.currentUser)
    ? loaded.currentUser
    : (activeClientId ? PATRICK_EMAIL : "");
  loaded.history = Array.isArray(loaded.history) ? loaded.history : [];
  loaded.lastSavedAt = loaded.lastSavedAt || new Date().toISOString();
  const preNormalizedBudgetSnapshot = JSON.stringify({
    bills: loaded.bills,
    monthlyBudgets: loaded.monthlyBudgets
  });
  loaded.runningNotes = normalizeRunningNotes(loaded.runningNotes, loaded.notes);
  loaded.documents = normalizeDocuments(loaded.documents);
  loaded.workSchedules = normalizeWorkSchedules(loaded.workSchedules);
  const hadMomMedicationPlan = Boolean(loaded.momMedicationRefill && typeof loaded.momMedicationRefill === "object");
  loaded.momMedicationRefill = hadMomMedicationPlan
    ? normalizeMomMedicationRefill(loaded.momMedicationRefill)
    : null;
  if (activeClientId === "patrick" && !loaded.workSchedules.length) {
    loaded.workSchedules = buildPatrickWorkScheduleSeed();
    stateAdjusted = true;
  }
  if (activeClientId === "patrick" && ensureCurrentPatrickWorkSchedule(loaded)) {
    stateAdjusted = true;
  }
  if (loaded.panelVisibilityVersion !== PANEL_VISIBILITY_VERSION) {
    loaded.hiddenPanels = { patrickWatch: true, bills: false, budgetSnapshots: true, lifeAdmin: true, workSchedule: false, momMedication: true, adminBillSms: true };
    loaded.panelVisibilityVersion = PANEL_VISIBILITY_VERSION;
    panelVisibilityReset = true;
  } else {
    const hasAdminBillSmsVisibility = typeof loaded.hiddenPanels?.adminBillSms === "boolean";
    const hasMomMedicationVisibility = typeof loaded.hiddenPanels?.momMedication === "boolean";
    loaded.hiddenPanels = {
      patrickWatch: loaded.hiddenPanels?.patrickWatch ?? true,
      bills: loaded.hiddenPanels?.bills ?? false,
      budgetSnapshots: loaded.hiddenPanels?.budgetSnapshots ?? true,
      lifeAdmin: Boolean(loaded.hiddenPanels?.lifeAdmin),
      workSchedule: Boolean(loaded.hiddenPanels?.workSchedule),
      momMedication: hasMomMedicationVisibility ? loaded.hiddenPanels.momMedication : true,
      adminBillSms: hasAdminBillSmsVisibility ? loaded.hiddenPanels.adminBillSms : true
    };
    if (!hasAdminBillSmsVisibility || !hasMomMedicationVisibility) stateAdjusted = true;
  }
  if (activeClientId === "admin" && loaded.adminBillToolsCollapseVersion !== 1) {
    loaded.hiddenPanels.adminBillSms = true;
    loaded.adminBillToolsCollapseVersion = 1;
    stateAdjusted = true;
  }
  if (activeClientId === "patrick" && Number(loaded.workScheduleSetupVersion) !== 2) {
    loaded.hiddenPanels.workSchedule = false;
    loaded.hiddenPanels.bills = false;
    loaded.workScheduleSetupVersion = 2;
    stateAdjusted = true;
  }
  const shouldResetCollapsedTaskGroups = Number(loaded.collapsedTaskGroupsVersion) !== TASK_GROUP_COLLAPSE_VERSION;
  loaded.collapsedTaskGroups = loaded.collapsedTaskGroups && typeof loaded.collapsedTaskGroups === "object"
    ? loaded.collapsedTaskGroups
    : {};
  if (shouldResetCollapsedTaskGroups) {
    loaded.collapsedTaskGroups = Object.fromEntries(taskGroupOrder.map(groupName => [groupName, true]));
    loaded.collapsedTaskGroupsVersion = TASK_GROUP_COLLAPSE_VERSION;
    stateAdjusted = true;
  }
  defaultExpandedTaskGroups.forEach(groupName => {
    loaded.collapsedTaskGroups[groupName] = false;
  });
  loaded.billMonth = loaded.billMonth || defaultBillMonth();
  loaded.billGroupView = ["full", "early", "mid", "late"].includes(loaded.billGroupView)
    ? loaded.billGroupView
    : defaultBillGroupView(loaded.billMonth);
  if (isAdminClientId(activeClientId)) {
    loaded.billsCompactView = false;
  } else if (typeof loaded.billsCompactView === "boolean") {
    loaded.billsCompactView = loaded.billsCompactView;
  } else {
    loaded.billsCompactView = isAdminClientId(activeClientId);
  }
  loaded.adminTabletGridView = Boolean(loaded.adminTabletGridView);
  loaded.monthlyBudgetFund = normalizeMoney(loaded.monthlyBudgetFund ?? seedData.monthlyBudgetFund ?? 0);
  loaded.monthlyExpenditures = normalizeMonthlyExpendituresMap(loaded.monthlyExpenditures);
  const hadAdminBillSimulation = Boolean(loaded.adminBillSimulation && typeof loaded.adminBillSimulation === "object");
  loaded.adminBillSimulation = normalizeAdminBillSimulation(loaded.adminBillSimulation, isAdminClient());
  if (isAdminClient() && !hadAdminBillSimulation) stateAdjusted = true;
  loaded.monthlyBudgets = normalizeMonthlyBudgetsMap(loaded.monthlyBudgets, seedData);
  const hasStoredMonthlyBudgets = Object.keys(loaded.monthlyBudgets).length > 0;
  const legacyBills = Array.isArray(loaded.bills) ? loaded.bills.map(normalizeBill) : structuredClone(seedData.bills).map(normalizeBill);
  if (!loaded.monthlyBudgets[loaded.billMonth]) {
    loaded.monthlyBudgets[loaded.billMonth] = hasStoredMonthlyBudgets
      ? buildDefaultMonthlyBudget(loaded.billMonth, seedData)
      : normalizeMonthlyBudgetEntry({
          month: loaded.billMonth,
          monthlyBudgetFund: loaded.monthlyBudgetFund,
          bills: legacyBills
        }, loaded.billMonth, seedData);
  }
  const activeMonthlyBudget = loaded.monthlyBudgets[loaded.billMonth] || buildDefaultMonthlyBudget(loaded.billMonth, seedData);
  loaded.monthlyBudgetFund = activeMonthlyBudget.monthlyBudgetFund;
  loaded.budgetSnapshots = Array.isArray(loaded.budgetSnapshots)
    ? loaded.budgetSnapshots.map(normalizeBudgetSnapshot).filter(Boolean)
    : structuredClone(seedData.budgetSnapshots || []).map(normalizeBudgetSnapshot).filter(Boolean);
  loaded.billAuditLog = Array.isArray(loaded.billAuditLog)
    ? loaded.billAuditLog.map(normalizeBillAuditEntry).filter(Boolean).slice(-BILL_AUDIT_LIMIT)
    : [];
  loaded.billSnapshots = Array.isArray(loaded.billSnapshots)
    ? loaded.billSnapshots.map(normalizeBillSnapshot).filter(Boolean).slice(-BILL_SNAPSHOT_LIMIT)
    : [];
  loaded.bills = activeMonthlyBudget.bills.map(normalizeBill);
  stateAdjusted = JSON.stringify({
    bills: loaded.bills,
    monthlyBudgets: loaded.monthlyBudgets
  }) !== preNormalizedBudgetSnapshot || stateAdjusted;
  loaded.lifeAdminNotes = Array.isArray(loaded.lifeAdminNotes)
    ? loaded.lifeAdminNotes.map(normalizeLifeAdminNote)
    : structuredClone(seedData.lifeAdminNotes).map(normalizeLifeAdminNote);
  loaded.adminNotesReminders = Array.isArray(loaded.adminNotesReminders)
    ? loaded.adminNotesReminders.map(normalizeAdminNotesReminder).filter(Boolean)
    : structuredClone(seedData.adminNotesReminders || []).map(normalizeAdminNotesReminder).filter(Boolean);
  if (activeClientId === "admin") loaded.hospitalBill = normalizeHospitalBill(loaded.hospitalBill);
  if (activeClientId === "admin") loaded.insurancePlans = normalizeInsurancePlans(loaded.insurancePlans);
  if (activeClientId === "admin") loaded.yorktownTaxes = normalizeYorktownTaxes(loaded.yorktownTaxes);
  loaded.showPayoffDateColumns = loaded.showPayoffDateColumns === true;
  if (activeClientId === "admin") loaded.carService = normalizeCarService(loaded.carService);
  if (activeClientId === "admin") {
    const oilBeforeNormalization = JSON.stringify(loaded.homeHeatingOil || null);
    loaded.homeHeatingOil = normalizeHomeHeatingOil(loaded.homeHeatingOil, seedData.homeHeatingOil);
    if (JSON.stringify(loaded.homeHeatingOil) !== oilBeforeNormalization) stateAdjusted = true;
  }
  loaded.tasks = loaded.tasks.map(task => normalizeTaskState({
    percent: statusToPercent(task.status),
    comments: [],
    ...task,
    createdAt: inferTaskCreatedAt(task, loaded.history),
    completedAt: inferTaskCompletedAt(task, loaded.history),
    percent: normalizePercent(task.percent ?? statusToPercent(task.status)),
    comments: Array.isArray(task.comments) ? task.comments : []
  }));
  stateAdjusted = dedupeTasksBySeedKey(loaded.tasks) || stateAdjusted;
  if ((panelVisibilityReset || stateAdjusted) && !options.skipLocalPersistence) {
    try { localStorage.setItem(getStorageKey(), JSON.stringify(loaded)); }
    catch (error) {
      if (!isStorageQuotaError(error)) throw error;
      localCacheWriteFailed = true;
    }
  }
  return loaded;
}

function defaultBillMonth() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
}

function defaultBillGroupView(month = defaultBillMonth()) {
  if (!clientUsesBillGrouping()) return "full";
  if (isAdminClientId(activeClientId)) return "full";
  if (month !== defaultBillMonth()) return "full";
  const day = new Date().getDate();
  if (day <= 10) return "early";
  if (day <= 20) return "mid";
  return "late";
}

function getBillDueGroup(bill) {
  const due = String(bill?.due || "").trim();
  if (!due) return "late";
  const parts = due.split("-");
  if (parts.length !== 3) return "late";
  const day = Number(parts[2]);
  if (!Number.isFinite(day)) return "late";
  if (day <= 10) return "early";
  if (day <= 20) return "mid";
  return "late";
}

function getBillGroupMeta(groupKey) {
  if (groupKey === "full") {
    return { key: "full", label: "Full bill view", range: "All monthly bills" };
  }
  if (groupKey === "mid") {
    return { key: "mid", label: "Mid month bills", range: "Due on days 11-20" };
  }
  if (groupKey === "late") {
    return { key: "late", label: "Late month bills", range: "Due on days 21-31 or without a due date" };
  }
  return { key: "early", label: "Early month bills", range: "Due on days 1-10" };
}

function setBillGroupView(groupKey) {
  if (!["full", "early", "mid", "late"].includes(groupKey)) return;
  state.billGroupView = groupKey;
  saveState();
  renderBills();
}

function shiftMonthString(month, offset) {
  const [yearText, monthText] = String(month || defaultBillMonth()).split("-");
  const year = Number(yearText);
  const monthNumber = Number(monthText);
  if (!Number.isFinite(year) || !Number.isFinite(monthNumber)) return defaultBillMonth();
  const shifted = new Date(year, monthNumber - 1 + offset, 1);
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}`;
}

function formatBudgetMonthLabel(month) {
  const [yearText, monthText] = String(month || "").split("-");
  const year = Number(yearText);
  const monthNumber = Number(monthText);
  if (!Number.isFinite(year) || !Number.isFinite(monthNumber)) return String(month || "");
  return new Date(year, monthNumber - 1, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
}

function normalizeBillDateLike(value) {
  const text = String(value || "").trim();
  if (!text || text.toUpperCase() === "N/A") return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  return normalizeSpreadsheetDate(text);
}

function normalizeBillAuditEntry(entry) {
  if (!entry || typeof entry !== "object") return null;
  const month = String(entry.month || "").trim();
  const billId = String(entry.billId || "").trim();
  const field = String(entry.field || "").trim();
  if (!month || !billId || !field) return null;
  return {
    id: entry.id || crypto.randomUUID(),
    clientId: String(entry.clientId || activeClientId || "").trim(),
    month,
    billId,
    billName: String(entry.billName || "").trim(),
    field,
    before: entry.before ?? "",
    after: entry.after ?? "",
    changedAt: entry.changedAt || new Date().toISOString(),
    changedByName: String(entry.changedByName || "").trim(),
    changedByEmail: String(entry.changedByEmail || "").trim(),
    source: String(entry.source || "manual-edit").trim()
  };
}

function normalizeBillSnapshot(entry) {
  if (!entry || typeof entry !== "object") return null;
  const month = String(entry.month || "").trim();
  if (!month) return null;
  return {
    id: entry.id || crypto.randomUUID(),
    clientId: String(entry.clientId || activeClientId || "").trim(),
    month,
    reason: String(entry.reason || "Bill snapshot").trim(),
    createdAt: entry.createdAt || new Date().toISOString(),
    createdByName: String(entry.createdByName || "").trim(),
    createdByEmail: String(entry.createdByEmail || "").trim(),
    bills: Array.isArray(entry.bills) ? entry.bills.map(normalizeBill) : []
  };
}

function ensureBillAuditCollections() {
  if (!Array.isArray(state.billAuditLog)) state.billAuditLog = [];
  if (!Array.isArray(state.billSnapshots)) state.billSnapshots = [];
}

function upsertAuditBillContextBill(bills, bill) {
  const normalizedBills = Array.isArray(bills) ? bills.map(item => normalizeBill(item)) : [];
  const normalizedBill = normalizeBill(bill);
  const existingIndex = normalizedBills.findIndex(item => item.id === normalizedBill.id);
  if (existingIndex >= 0) {
    normalizedBills[existingIndex] = normalizedBill;
  } else {
    normalizedBills.push(normalizedBill);
  }
  return normalizedBills;
}

function deriveAutoTrackedBillStatus(bill) {
  const currentBalance = normalizeMoney(bill?.currentBalance);
  const previousBalance = normalizeMoney(bill?.previousBalance ?? bill?.currentBalance);
  const creditLimit = normalizeMoney(bill?.creditLimit);
  const apr = String(bill?.apr || "").trim();
  const hasPayoffContext = creditLimit > 0 || previousBalance > 0 || Boolean(apr);
  if (currentBalance <= 0 && hasPayoffContext) return "Paid Off";
  if (String(bill?.paidDate || "").trim()) return "Paid";
  return "Unpaid";
}

function getSensitiveBillValueForAudit(bill, field, recommendedPayments = new Map()) {
  switch (field) {
    case "apr":
      return String(bill?.apr || "").trim();
    case "previousBalance":
    case "currentBalance":
    case "creditLimit":
    case "amount":
    case "paidAmount":
      return normalizeMoney(bill?.[field]);
    case "diff":
      return normalizeMoney(bill?.currentBalance) - normalizeMoney(bill?.previousBalance ?? bill?.currentBalance);
    case "recommendedPayment":
      return normalizeMoney(recommendedPayments.get(bill?.id) ?? bill?.amount);
    case "creditPercent": {
      const percent = calculateCreditRemainingPercent(bill);
      return percent === null ? "N/A" : Number(percent.toFixed(1));
    }
    default:
      return String(bill?.[field] ?? "").trim();
  }
}

function formatBillAuditValue(field, value) {
  if (["previousBalance", "currentBalance", "creditLimit", "amount", "paidAmount", "diff", "recommendedPayment"].includes(field)) {
    return formatCurrency(normalizeMoney(value));
  }
  if (field === "apr") return String(value || "").trim() || "N/A";
  if (field === "creditPercent") return value === "N/A" ? "N/A" : formatPercentLabel(Number(value));
  return String(value || "").trim() || "None";
}

function captureBillSnapshot(reason, month = state.billMonth || defaultBillMonth(), billsOverride = null) {
  ensureBillAuditCollections();
  const user = currentUser();
  const snapshot = normalizeBillSnapshot({
    clientId: activeClientId,
    month,
    reason,
    createdAt: new Date().toISOString(),
    createdByName: user.name,
    createdByEmail: user.email,
    bills: Array.isArray(billsOverride)
      ? billsOverride.map(bill => normalizeBill(bill))
      : state.bills.map(bill => normalizeBill(bill))
  });
  if (!snapshot) return null;
  state.billSnapshots.push(snapshot);
  if (state.billSnapshots.length > BILL_SNAPSHOT_LIMIT) {
    state.billSnapshots.splice(0, state.billSnapshots.length - BILL_SNAPSHOT_LIMIT);
  }
  return snapshot;
}

function recordBillFieldAuditEntries(
  before,
  after,
  source = "manual-edit",
  month = state.billMonth || defaultBillMonth(),
  options = {}
) {
  ensureBillAuditCollections();
  const user = currentUser();
  const changedAt = options.changedAt || new Date().toISOString();
  const changedByName = options.changedByName || user.name;
  const changedByEmail = options.changedByEmail || user.email;
  const clientId = options.clientId || activeClientId;
  const beforeBills = upsertAuditBillContextBill(state.bills, before);
  const afterBills = upsertAuditBillContextBill(state.bills, after);
  const beforeRecommendedPayments = calculateRecommendedBillPayments(beforeBills);
  const afterRecommendedPayments = calculateRecommendedBillPayments(afterBills);
  const normalizedBefore = normalizeBill(before);
  const normalizedAfter = normalizeBill(after);
  const entries = BILL_AUDIT_FIELDS
    .map(field => {
      const beforeValue = getSensitiveBillValueForAudit(normalizedBefore, field, beforeRecommendedPayments);
      const afterValue = getSensitiveBillValueForAudit(normalizedAfter, field, afterRecommendedPayments);
      if (beforeValue === afterValue) return null;
      return normalizeBillAuditEntry({
        clientId,
        month,
        billId: normalizedAfter.id || normalizedBefore.id,
        billName: normalizedAfter.name || normalizedBefore.name || "Untitled bill",
        field,
        before: beforeValue,
        after: afterValue,
        changedAt,
        changedByName,
        changedByEmail,
        source
      });
    })
    .filter(Boolean);
  if (!entries.length) return [];
  state.billAuditLog.push(...entries);
  if (state.billAuditLog.length > BILL_AUDIT_LIMIT) {
    state.billAuditLog.splice(0, state.billAuditLog.length - BILL_AUDIT_LIMIT);
  }
  return entries;
}

function recordRemoteMonthlyBillSyncAuditEntries(previousState, nextState, updatedAt = "") {
  if (!previousState || !nextState || !activeClientId) return [];
  ensureBillAuditCollections();
  const previousBudgets = previousState.monthlyBudgets || {};
  const nextBudgets = nextState.monthlyBudgets || {};
  const months = new Set([...Object.keys(previousBudgets), ...Object.keys(nextBudgets)]);
  const allEntries = [];

  months.forEach(month => {
    const beforeBills = dedupeBudgetBills((((previousBudgets[month] || {}).bills) || []).map(normalizeBill));
    const afterBills = dedupeBudgetBills((((nextBudgets[month] || {}).bills) || []).map(normalizeBill));
    const beforeMap = new Map(beforeBills.map(bill => [buildBillIdentityKey(bill), bill]).filter(([key]) => Boolean(key)));
    const afterMap = new Map(afterBills.map(bill => [buildBillIdentityKey(bill), bill]).filter(([key]) => Boolean(key)));
    const keys = new Set([...beforeMap.keys(), ...afterMap.keys()]);

    keys.forEach(key => {
      const beforeBill = beforeMap.get(key);
      const afterBill = afterMap.get(key);
      if (!beforeBill || !afterBill) return;
      const entries = recordBillFieldAuditEntries(
        beforeBill,
        afterBill,
        "firebase-sync",
        month,
        {
          clientId: activeClientId,
          changedAt: updatedAt || nextState.lastSavedAt || new Date().toISOString(),
          changedByName: "Firebase sync",
          changedByEmail: "firebase-sync@system.local"
        }
      );
      allEntries.push(...entries);
    });
  });

  return allEntries;
}

function extractLegacyBillMetadata(notes = "") {
  const sourceText = String(notes || "").trim();
  if (!sourceText) {
    return {
      notes: "",
      apr: "",
      currentBalance: null,
      creditLimit: null,
      transactionNumber: "",
      paidDate: ""
    };
  }

  const metadata = {
    apr: "",
    currentBalance: null,
    creditLimit: null,
    transactionNumber: "",
    paidDate: ""
  };

  const pattern = /(APR|Current balance|Credit line|Tran #|Paid date):\s*([\s\S]*?)(?=(?:APR|Current balance|Credit line|Tran #|Paid date):|$)/gi;
  let matched = false;
  let cleaned = sourceText.replace(pattern, (_, label, rawValue) => {
    matched = true;
    const value = String(rawValue || "").trim().replace(/^[.\s]+|[.\s]+$/g, "");
    switch (label.toLowerCase()) {
      case "apr":
        metadata.apr = value && value.toUpperCase() !== "N/A" ? value : "";
        break;
      case "current balance":
        metadata.currentBalance = normalizeCurrencyCell(value);
        break;
      case "credit line":
        metadata.creditLimit = normalizeCurrencyCell(value);
        break;
      case "tran #":
        metadata.transactionNumber = value && value.toUpperCase() !== "N/A" ? value : "";
        break;
      case "paid date":
        metadata.paidDate = normalizeBillDateLike(value);
        break;
      default:
        break;
    }
    return " ";
  });

  cleaned = cleaned
    .replace(/\s*[|]\s*/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\.\s*/g, ". ")
    .replace(/\s*,\s*/g, ", ")
    .trim()
    .replace(/^[,.;\s-]+|[,.;\s-]+$/g, "");

  return {
    notes: matched ? cleaned : sourceText,
    ...metadata
  };
}

function normalizeBill(bill) {
  const legacyMetadata = extractLegacyBillMetadata(bill.notes || "");
  const apr = String(legacyMetadata.apr || bill.apr || "").trim();
  const transactionNumber = String(legacyMetadata.transactionNumber || bill.transactionNumber || "").trim();
  const due = normalizeBillDateLike(bill.due || "");
  const paidDate = normalizeBillDateLike(legacyMetadata.paidDate || bill.paidDate || "");
  const statusTracksPaidDate = isAdminClient() ? true : Boolean(bill.statusTracksPaidDate);
  const explicitStatus = billStatusOptions.includes(bill.status) ? bill.status : "Unpaid";
  const normalizedStatus = statusTracksPaidDate
    ? deriveAutoTrackedBillStatus({
        currentBalance: legacyMetadata.currentBalance !== null
          ? normalizeMoney(legacyMetadata.currentBalance)
          : normalizeMoney(bill.currentBalance),
        previousBalance:
          bill.previousBalance !== undefined && bill.previousBalance !== null
            ? bill.previousBalance
            : (legacyMetadata.currentBalance !== null ? legacyMetadata.currentBalance : bill.currentBalance),
        creditLimit: legacyMetadata.creditLimit !== null
          ? normalizeMoney(legacyMetadata.creditLimit)
          : normalizeMoney(bill.creditLimit),
        apr,
        paidDate
      })
    : explicitStatus;
  const normalizedName = String(bill.name || "").trim();
  const suppliedType = String(bill.type || "").trim();
  const inferredType = /tax|insurance/i.test(normalizedName)
    ? "Taxes"
    : /green sky|third federal/i.test(normalizedName)
      ? "Loan"
      : (normalizeMoney(bill.creditLimit) > 0 && parseAprNumber(apr) > 0 ? "Credit Card" : "Other");
  const normalizedType = ADMIN_BILL_TYPE_OPTIONS.includes(suppliedType) ? suppliedType : inferredType;
  const normalizedTemplateKey = typeof bill.templateKey === "string" && bill.templateKey.trim()
    ? bill.templateKey.trim()
    : buildBudgetBillTemplateKey(normalizedName);
  return {
    id: bill.id || crypto.randomUUID(),
    templateKey: normalizedTemplateKey,
    name: normalizedName,
    type: normalizedType,
    amount: normalizeMoney(bill.amount),
    due,
    status: normalizedStatus,
    notes: normalizeBillNotes(legacyMetadata.notes || "", normalizedStatus),
    specialNote: String(bill.specialNote || "").trim().slice(0, 1000),
    observation: String(bill.observation || "").trim().slice(0, 500),
    balanceTransferRequested: Boolean(bill.balanceTransferRequested),
    apr,
    previousBalance: normalizeMoney(
      bill.previousBalance !== undefined && bill.previousBalance !== null
        ? bill.previousBalance
        : (legacyMetadata.currentBalance !== null ? legacyMetadata.currentBalance : bill.currentBalance)
    ),
    currentBalance: legacyMetadata.currentBalance !== null
      ? normalizeMoney(legacyMetadata.currentBalance)
      : normalizeMoney(bill.currentBalance),
    creditLimit: legacyMetadata.creditLimit !== null
      ? normalizeMoney(legacyMetadata.creditLimit)
      : normalizeMoney(bill.creditLimit),
    paidAmount: normalizeMoney(bill.paidAmount),
    proposedAmount: normalizeMoney(bill.proposedAmount),
    transactionNumber,
    paidDate,
    statusTracksPaidDate,
    hidden: Boolean(bill.hidden)
  };
}

function defaultBillNoteForStatus(status) {
  return ["Paid", "Paid Off", "Fully Paid"].includes(status) ? "This bill is paid" : "Pending";
}

function getAdminInterestPriority(bill, interestPaid = null, recommendedPayment = null) {
  const paidAmount = normalizeMoney(bill?.paidAmount);
  const interest = interestPaid === null
    ? calculateMonthlyInterestPortion(bill?.previousBalance ?? bill?.currentBalance, bill?.apr)
    : normalizeMoney(interestPaid);
  const recommended = normalizeMoney(recommendedPayment ?? bill?.amount);
  const principalReduction = Math.max(0, paidAmount - interest);
  const isPaid = ["Paid", "Paid Off", "Fully Paid"].includes(bill?.status);
  // Add one cent so principal is greater than interest, not merely equal to it.
  const extraForPrincipalLead = Math.max(0, Math.round(((interest * 2) - paidAmount + 0.01) * 100) / 100);
  return {
    interest,
    paidAmount,
    recommended,
    principalReduction,
    extraForPrincipalLead,
    targetPaymentForPrincipalLead: paidAmount + extraForPrincipalLead,
    isRecommendedAmountPaid: isAdminClient() && isPaid && recommended > 0 && paidAmount >= recommended,
    isInterestHeavy: isAdminClient() && isPaid && paidAmount > 0 && interest > principalReduction,
    isGoodPayment: isAdminClient() && isPaid && paidAmount > 0 && principalReduction > interest
  };
}

function getAdminPaymentPriorityDisplay(priority, bill = null) {
  if (bill?.status === "Paid" && bill.paidDate && normalizeMoney(bill.paidAmount) === 0
    && normalizeMoney(bill.amount) === 0) {
    return { label: "Paid", className: " is-recommended-amount-paid", title: `Marked paid on ${formatShortDate(bill.paidDate)} using another fund; $0 paid from this Admin budget.` };
  }
  if (priority.isRecommendedAmountPaid) {
    return { label: "Recom Amt Paid", className: " is-recommended-amount-paid", title: `Recommended amount met: ${formatCurrency(priority.paidAmount)} paid against a ${formatCurrency(priority.recommended)} recommendation.` };
  }
  if (priority.isInterestHeavy) {
    return { label: "Pay More", className: " is-interest-heavy", title: `Estimated interest ${formatCurrency(priority.interest)} is greater than the ${formatCurrency(priority.principalReduction)} reducing principal. Pay ${formatCurrency(priority.extraForPrincipalLead)} more (total ${formatCurrency(priority.targetPaymentForPrincipalLead)}) for principal to exceed interest.` };
  }
  if (priority.isGoodPayment) {
    return { label: "Good payment", className: " is-good-payment", title: `Good payment: ${formatCurrency(priority.principalReduction)} reduces principal, which is more than the estimated ${formatCurrency(priority.interest)} interest.` };
  }
  return { label: "-", className: "", title: "Enter a payment to evaluate its principal reduction." };
}

function buildAdminPaidBillProgressNote(bill, interestPaid = null, recommendedPayment = null) {
  if (!isAdminClient() || bill?.status !== "Paid") return String(bill?.notes || "");
  const priority = getAdminInterestPriority(bill, interestPaid, recommendedPayment);
  const { interest, paidAmount, principalReduction, extraForPrincipalLead, targetPaymentForPrincipalLead } = priority;
  const calculatedRecommendations = recommendedPayment === null ? calculateRecommendedBillPayments(state.bills) : null;
  const recommended = normalizeMoney(recommendedPayment ?? calculatedRecommendations?.get(bill.id) ?? bill.amount);
  const additionalToRecommended = Math.max(0, recommended - paidAmount);
  const previousBalance = normalizeMoney(bill.previousBalance ?? bill.currentBalance);
  const currentBalance = normalizeMoney(bill.currentBalance);
  const interestShare = paidAmount > 0 ? Math.round((interest / paidAmount) * 100) : 0;
  const balanceChange = Math.max(0, previousBalance - currentBalance);
  const apr = formatApr(parseAprNumber(bill.apr));
  const nextStep = priority.isInterestHeavy
    ? ` Pay ${formatCurrency(extraForPrincipalLead)} more (total ${formatCurrency(targetPaymentForPrincipalLead)}) for more of the payment to reduce principal than to cover interest.`
    : "";
  const recommendationGuidance = recommended > paidAmount
    ? ` Recommended payment: ${formatCurrency(recommended)} (${formatCurrency(additionalToRecommended)} more than paid). If the full target is not possible, any extra directed to this bill still reduces principal sooner.`
    : ` Recommended payment: ${formatCurrency(recommended)}. This payment meets or exceeds that target.`;

  if (paidAmount < interest) {
    return `This bill is paid. ${formatCurrency(paidAmount)} payment is ${formatCurrency(interest - paidAmount)} short of the estimated ${formatCurrency(interest)} monthly interest at ${apr} APR, so no principal is reduced and unpaid interest can keep the balance from falling.${nextStep}${recommendationGuidance}`;
  }
  if (paidAmount === interest) {
    return `This bill is paid. The ${formatCurrency(paidAmount)} payment covers the estimated monthly interest at ${apr} APR, leaving no payment for principal; the balance remains ${formatCurrency(currentBalance)}.${nextStep}${recommendationGuidance}`;
  }
  return `This bill is paid. Of the ${formatCurrency(paidAmount)} payment, an estimated ${formatCurrency(interest)} (${interestShare}%) covers interest at ${apr} APR, leaving ${formatCurrency(principalReduction)} to reduce principal. Balance: ${formatCurrency(previousBalance)} to ${formatCurrency(currentBalance)} (${formatCurrency(balanceChange)} reduced).${nextStep}${recommendationGuidance}`;
}
function normalizeBillNotes(notes, status) {
  const trimmedNotes = String(notes || "").trim();
  if (!trimmedNotes) return defaultBillNoteForStatus(status);
  if (trimmedNotes === "Pending" || trimmedNotes === "This bill is paid") {
    return defaultBillNoteForStatus(status);
  }
  // Payment analysis generated for an earlier month must not claim an unpaid
  // bill is paid after its payment date has been cleared or the month copied.
  if (!["Paid", "Paid Off", "Fully Paid"].includes(status)
      && /^This bill is paid\. (?:Of the |The \$|\$)/.test(trimmedNotes)
      && trimmedNotes.includes("Recommended payment:")) {
    return defaultBillNoteForStatus(status);
  }
  return trimmedNotes;
}

function buildBudgetBillTemplateKey(name = "") {
  const normalizedName = String(name || "").trim().toLowerCase();
  return normalizedName ? `seed:${normalizedName}` : "";
}

function pickBillStringValue(...values) {
  for (const value of values) {
    const stringValue = String(value || "").trim();
    if (stringValue) return stringValue;
  }
  return "";
}

function pickLatestDateStringValue(...values) {
  const normalizedValues = values
    .map(value => normalizeBillDateLike(value))
    .filter(Boolean);
  if (!normalizedValues.length) return "";
  return normalizedValues.sort().at(-1) || "";
}

function buildBillIdentityKey(bill) {
  const normalizedBill = normalizeBill(bill);
  return String(
    normalizedBill.templateKey ||
    normalizedBill.name ||
    normalizedBill.id ||
    ""
  ).trim().toLowerCase();
}

function mergeDuplicateBudgetBills(primaryBill, duplicateBill) {
  const primary = normalizeBill(primaryBill);
  const duplicate = normalizeBill(duplicateBill);

  const merged = {
    ...primary,
    id: primary.id || duplicate.id || crypto.randomUUID(),
    templateKey: primary.templateKey || duplicate.templateKey || "",
    name: pickBillStringValue(primary.name, duplicate.name),
    apr: pickBillStringValue(primary.apr, duplicate.apr),
    previousBalance: normalizeMoney(primary.previousBalance) || normalizeMoney(duplicate.previousBalance),
    currentBalance: normalizeMoney(primary.currentBalance) || normalizeMoney(duplicate.currentBalance),
    creditLimit: normalizeMoney(primary.creditLimit) || normalizeMoney(duplicate.creditLimit),
    amount: normalizeMoney(primary.amount) || normalizeMoney(duplicate.amount),
    paidAmount: normalizeMoney(primary.paidAmount) || normalizeMoney(duplicate.paidAmount),
    transactionNumber: pickBillStringValue(primary.transactionNumber, duplicate.transactionNumber),
    due: pickLatestDateStringValue(primary.due, duplicate.due),
    paidDate: pickLatestDateStringValue(primary.paidDate, duplicate.paidDate),
    status: primary.status === "Paid" || duplicate.status === "Paid"
      ? "Paid"
      : (primary.status || duplicate.status || "Unpaid"),
    notes: pickBillStringValue(primary.notes, duplicate.notes),
    specialNote: pickBillStringValue(primary.specialNote, duplicate.specialNote),
    observation: pickBillStringValue(primary.observation, duplicate.observation),
    hidden: Boolean(primary.hidden || duplicate.hidden),
    statusTracksPaidDate: Boolean(primary.statusTracksPaidDate || duplicate.statusTracksPaidDate)
  };

  if (merged.statusTracksPaidDate) {
    merged.status = merged.paidDate ? "Paid" : "Unpaid";
  }

  return merged;
}

function dedupeBudgetBills(bills = []) {
  const uniqueBills = [];
  const billIndexByIdentity = new Map();

  bills.forEach(rawBill => {
    const normalizedBill = normalizeBill(rawBill);
    const identityKey = normalizedBill.templateKey || (normalizedBill.name || "").trim().toLowerCase();
    if (!identityKey) {
      uniqueBills.push(normalizedBill);
      return;
    }
    const existingIndex = billIndexByIdentity.get(identityKey);
    if (existingIndex === undefined) {
      billIndexByIdentity.set(identityKey, uniqueBills.length);
      uniqueBills.push(normalizedBill);
      return;
    }
    uniqueBills[existingIndex] = mergeDuplicateBudgetBills(uniqueBills[existingIndex], normalizedBill);
  });

  return uniqueBills;
}

function normalizeBudgetSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object") return null;
  const month = String(snapshot.month || "").trim();
  if (!month) return null;
  return {
    id: snapshot.id || crypto.randomUUID(),
    month,
    monthlyBudgetFund: normalizeMoney(snapshot.monthlyBudgetFund),
    cashUsed: normalizeMoney(snapshot.cashUsed),
    totalBills: normalizeMoney(snapshot.totalBills),
    paidBills: normalizeMoney(snapshot.paidBills),
    remainingBills: normalizeMoney(snapshot.remainingBills),
    cashFlow: Math.round(Number(snapshot.cashFlow || 0) * 100) / 100,
    fundingGap: normalizeMoney(snapshot.fundingGap),
    covered: Boolean(snapshot.covered),
    pastDueCount: Math.max(0, Number(snapshot.pastDueCount) || 0),
    savedAt: snapshot.savedAt || new Date().toISOString(),
    updatedAt: snapshot.updatedAt || snapshot.savedAt || new Date().toISOString()
  };
}

const BUDGET_TRACKING_START_MONTH = "2026-07";
const ADMIN_MONTHLY_CASH_USED = 1000;
const FUTURE_BILL_DEFAULT_AMOUNTS = {
  "American Express": 180,
  "Phone / internet": 35
};
const ADMIN_FUTURE_BILL_SCHEDULE = {
  "2026-09": {
    "Yorktown Taxes and Insurance": {
      amount: 4275.12,
      due: "2026-09-10"
    }
  }
};
const ADMIN_RECURRING_YORKTOWN_PAYMENTS = {
  "01": { firstYear: 2027, day: "31", amount: 4275.12, label: "School Tax" },
  "04": { firstYear: 2027, day: "30", amount: 5032.19, label: "Property Tax" },
  "09": { firstYear: 2027, day: "15", amount: 4275.11, label: "School Tax" },
  "12": { firstYear: 2026, day: "14", amount: 3600.72, label: "Home Insurance" }
};
const ADMIN_SEPTEMBER_YORKTOWN_RECOVERY_VERSION = 1;
const ADMIN_SEPTEMBER_YORKTOWN_NAME = "Yorktown Taxes and Insurance";
const ADMIN_YORKTOWN_ANNUAL_SCHEDULE_VERSION = 1;

function isBeforeBudgetTrackingStart(month) {
  return String(month || "").trim() && String(month) < BUDGET_TRACKING_START_MONTH;
}

function isFutureBudgetMonth(month) {
  const normalizedMonth = String(month || "").trim();
  return normalizedMonth && normalizedMonth > defaultBillMonth();
}

function isFutureBudgetBillLockedToDefault(name = "") {
  return Object.prototype.hasOwnProperty.call(FUTURE_BILL_DEFAULT_AMOUNTS, name);
}

function getFutureBudgetBillOverride(name = "", month = "") {
  if (!isAdminClient()) return null;
  const normalizedMonth = String(month || "").trim();
  const normalizedName = String(name || "").trim();
  if (normalizedName === ADMIN_SEPTEMBER_YORKTOWN_NAME) {
    if (normalizedMonth === "2026-12") {
      return { amount: 0, due: "2026-12-14", label: "Home Insurance · paid from another fund" };
    }
    const match = /^(\d{4})-(\d{2})$/.exec(normalizedMonth);
    const recurring = match && ADMIN_RECURRING_YORKTOWN_PAYMENTS[match[2]];
    if (recurring && Number(match[1]) >= recurring.firstYear) {
      return { amount: recurring.amount, due: `${normalizedMonth}-${recurring.day}`, label: recurring.label };
    }
  }
  return ADMIN_FUTURE_BILL_SCHEDULE[normalizedMonth]?.[normalizedName] || null;
}

function shouldIncludeAdminBillInMonth(name = "", month = "") {
  if (!isAdminClient()) return true;
  const normalizedName = String(name || "").trim();
  const normalizedMonth = String(month || "").trim();
  if (normalizedName !== ADMIN_SEPTEMBER_YORKTOWN_NAME) return true;
  return normalizedMonth === "2026-07" || normalizedMonth === "2026-09" || Boolean(getFutureBudgetBillOverride(normalizedName, normalizedMonth));
}

function buildBudgetBillTemplate(sourceBill = {}, options = {}) {
  const { zeroAmounts = false, futureDefaults = false, month = "", assignSeedKey = false } = options;
  const normalized = normalizeBill(sourceBill);
  const templateKey = normalized.templateKey || (assignSeedKey ? buildBudgetBillTemplateKey(normalized.name) : "");
  const scheduledOverride = futureDefaults ? getFutureBudgetBillOverride(normalized.name, month) : null;
  const defaultAmount = futureDefaults
    ? normalizeMoney(scheduledOverride?.amount ?? FUTURE_BILL_DEFAULT_AMOUNTS[normalized.name] ?? 0)
    : normalized.amount;
  const defaultDue = futureDefaults
    ? (scheduledOverride?.due || "")
    : normalized.due;
  return {
    ...normalized,
    id: normalized.id || crypto.randomUUID(),
    templateKey,
    amount: zeroAmounts ? 0 : defaultAmount,
    due: zeroAmounts ? "" : defaultDue,
    status: zeroAmounts ? "Unpaid" : normalized.status,
    notes: futureDefaults ? "" : normalized.notes,
    paidAmount: futureDefaults ? 0 : normalized.paidAmount,
    paidDate: futureDefaults ? "" : normalized.paidDate,
    transactionNumber: futureDefaults ? "" : normalized.transactionNumber
  };
}

function buildDefaultMonthlyBudget(month, seed = getSeedData()) {
  const zeroAmounts = isBeforeBudgetTrackingStart(month);
  const futureDefaults = !zeroAmounts && isFutureBudgetMonth(month);
  return {
    month,
    monthlyBudgetFund: zeroAmounts ? 0 : normalizeMoney(seed.monthlyBudgetFund ?? 0),
    monthlyCashUsed: zeroAmounts ? 0 : (isAdminClient() ? ADMIN_MONTHLY_CASH_USED : 0),
    bills: (seed.bills || [])
      .filter(bill => shouldIncludeAdminBillInMonth(bill?.name, month))
      .map(bill => buildBudgetBillTemplate(bill, { zeroAmounts, futureDefaults, month, assignSeedKey: true }))
  };
}

function sanitizeFutureMonthlyBudgetEntry(entry, seed = getSeedData()) {
  if (!entry || !isFutureBudgetMonth(entry.month)) return entry;
  if (entry.copiedForwardFrom) {
    return {
      ...entry,
      monthlyBudgetFund: normalizeMoney(entry.monthlyBudgetFund),
      monthlyCashUsed: normalizeMoney(entry.monthlyCashUsed),
      bills: (entry.bills || []).map(bill => normalizeBill(bill))
    };
  }
  const template = buildDefaultMonthlyBudget(entry.month, seed);
  const templateByName = new Map(template.bills.map(bill => [bill.name, bill]));
  return {
    ...entry,
    monthlyBudgetFund: template.monthlyBudgetFund,
    bills: entry.bills.map(bill => {
      const normalized = normalizeBill(bill);
      const fallback = templateByName.get(normalized.name) || buildBudgetBillTemplate(normalized, { zeroAmounts: false, futureDefaults: true, month: entry.month });
      const scheduledOverride = getFutureBudgetBillOverride(normalized.name, entry.month);
      const preservedAmount = normalizeMoney(normalized.amount);
      const preservedPaidAmount = normalizeMoney(normalized.paidAmount);
      return {
        ...normalized,
        amount: scheduledOverride
          ? fallback.amount
          : (isFutureBudgetBillLockedToDefault(normalized.name)
            ? (preservedAmount || fallback.amount)
            : preservedAmount),
        due: scheduledOverride?.due || normalized.due || "",
        status: normalized.status || "Unpaid",
        notes: normalized.notes || "",
        paidAmount: preservedPaidAmount,
        paidDate: normalized.paidDate || "",
        transactionNumber: normalized.transactionNumber || ""
      };
    })
  };
}

function normalizeMonthlyBudgetEntry(entry, fallbackMonth = "", seed = getSeedData()) {
  const month = String(entry?.month || fallbackMonth || "").trim();
  if (!month) return null;
  if (entry?.historicalImport === "Budget-New.xlsx/Budget") {
    return {
      month,
      historicalImport: entry.historicalImport,
      monthlyBudgetFund: normalizeMoney(entry.monthlyBudgetFund),
      monthlyCashUsed: normalizeMoney(entry.monthlyCashUsed),
      bills: dedupeBudgetBills((entry.bills || []).map(normalizeBill)),
      copiedForwardFrom: "",
      deletedBillKeys: [],
      deletedBillNames: []
    };
  }
  const zeroAmounts = isBeforeBudgetTrackingStart(month);
  const fallback = buildDefaultMonthlyBudget(month, seed);
  const storedDeletedBillKeys = Array.isArray(entry?.deletedBillKeys)
    ? entry.deletedBillKeys
        .map(key => String(key || "").trim())
        .filter(Boolean)
    : [];
  const storedDeletedBillNames = Array.isArray(entry?.deletedBillNames)
    ? entry.deletedBillNames
        .map(name => String(name || "").trim().toLowerCase())
        .filter(Boolean)
    : [];
  const yorktownTemplateKey = buildBudgetBillTemplateKey(ADMIN_SEPTEMBER_YORKTOWN_NAME);
  const yorktownNormalizedName = ADMIN_SEPTEMBER_YORKTOWN_NAME.toLowerCase();
  const recoverSeptemberYorktown = isAdminClient()
    && month === "2026-09"
    && Number(entry?.adminSeptemberYorktownRecoveryVersion || 0) < ADMIN_SEPTEMBER_YORKTOWN_RECOVERY_VERSION;
  const restoreRequiredYorktown = isAdminClient()
    && month >= "2026-12"
    && Boolean(getFutureBudgetBillOverride(ADMIN_SEPTEMBER_YORKTOWN_NAME, month))
    && Number(entry?.adminYorktownAnnualScheduleVersion || 0) < ADMIN_YORKTOWN_ANNUAL_SCHEDULE_VERSION;
  const deletedBillKeys = recoverSeptemberYorktown || restoreRequiredYorktown
    ? storedDeletedBillKeys.filter(key => key !== yorktownTemplateKey)
    : storedDeletedBillKeys;
  const deletedBillNames = recoverSeptemberYorktown || restoreRequiredYorktown
    ? storedDeletedBillNames.filter(name => name !== yorktownNormalizedName)
    : storedDeletedBillNames;
  const deletedBillKeySet = new Set(deletedBillKeys);
  const deletedBillSet = new Set(deletedBillNames);
  const incomingBills = Array.isArray(entry?.bills) && entry.bills.length
    ? entry.bills
    : fallback.bills;
  const normalizedBills = dedupeBudgetBills(
    incomingBills.map(bill => buildBudgetBillTemplate(bill, { zeroAmounts, month }))
  );
  const billsByIdentity = new Map(
    normalizedBills.map(bill => [
      bill.templateKey || (bill.name || "").trim().toLowerCase(),
      bill
    ]).filter(([key]) => Boolean(key))
  );
  fallback.bills.forEach(seedBill => {
    const normalizedName = (seedBill.name || "").trim().toLowerCase();
    const identityKey = seedBill.templateKey || buildBudgetBillTemplateKey(seedBill.name) || normalizedName;
    if (
      !identityKey ||
      billsByIdentity.has(identityKey) ||
      deletedBillKeySet.has(identityKey) ||
      deletedBillSet.has(normalizedName)
    ) {
      return;
    }
    const mergedBill = buildBudgetBillTemplate(seedBill, {
      zeroAmounts,
      futureDefaults: isFutureBudgetMonth(month),
      month,
      assignSeedKey: true
    });
    const scheduledOverride = getFutureBudgetBillOverride(seedBill.name, month);
    if (scheduledOverride) {
      mergedBill.amount = zeroAmounts ? 0 : normalizeMoney(scheduledOverride.amount);
      mergedBill.due = zeroAmounts ? "" : scheduledOverride.due;
      mergedBill.status = "Unpaid";
      mergedBill.paidAmount = 0;
      mergedBill.paidDate = "";
      mergedBill.transactionNumber = "";
      mergedBill.notes = "";
    }
    normalizedBills.push(mergedBill);
    billsByIdentity.set(identityKey, mergedBill);
  });
  const normalizedEntry = {
    month,
    monthlyBudgetFund: zeroAmounts ? 0 : normalizeMoney(entry?.monthlyBudgetFund ?? fallback.monthlyBudgetFund),
    monthlyCashUsed: zeroAmounts ? 0 : normalizeMoney(entry?.monthlyCashUsed ?? fallback.monthlyCashUsed),
    bills: normalizedBills.filter(bill => shouldIncludeAdminBillInMonth(bill?.name, month)).map(bill => {
      const schedule = month >= "2026-12" ? getFutureBudgetBillOverride(bill.name, month) : null;
      if (!schedule || bill.name !== ADMIN_SEPTEMBER_YORKTOWN_NAME) return bill;
      // The December 2026 insurance installment was paid from another fund.
      // Keep that historical fact consistent even on a device with an old local cache.
      if (month === "2026-12") return { ...bill, amount: 0, paidAmount: 0, proposedAmount: 0,
        recommendedPayment: 0, previousBalance: 0, currentBalance: 0, due: schedule.due,
        paidDate: bill.paidDate || "2026-12-14", status: "Paid", hidden: false,
        specialNote: bill.specialNote || "Home Insurance · paid from another fund" };
      return { ...bill, amount: normalizeMoney(schedule.amount), due: schedule.due, hidden: false,
        specialNote: bill.specialNote || `${schedule.label} · annual payment` };
    }),
    copiedForwardFrom: entry?.copiedForwardFrom || "",
    deletedBillKeys,
    deletedBillNames,
    adminSeptemberYorktownRecoveryVersion: recoverSeptemberYorktown
      ? ADMIN_SEPTEMBER_YORKTOWN_RECOVERY_VERSION
      : Number(entry?.adminSeptemberYorktownRecoveryVersion) || 0,
    adminYorktownAnnualScheduleVersion: restoreRequiredYorktown
      ? ADMIN_YORKTOWN_ANNUAL_SCHEDULE_VERSION
      : Number(entry?.adminYorktownAnnualScheduleVersion) || 0
  };
  return sanitizeFutureMonthlyBudgetEntry(normalizedEntry, seed);
}

function normalizeMonthlyExpenditure(entry) {
  if (!entry || typeof entry !== "object") return null;
  const amount = normalizeMoney(normalizeCurrencyCell(entry.amount));
  return {
    id: String(entry.id || crypto.randomUUID()),
    date: normalizeBillDateLike(entry.date),
    category: String(entry.category || "Other").trim().slice(0, 60) || "Other",
    merchant: String(entry.merchant || "").trim().slice(0, 100),
    description: String(entry.description || "").trim().slice(0, 240),
    amount
  };
}

function normalizeMonthlyExpendituresMap(monthlyExpenditures) {
  const normalized = {};
  if (!monthlyExpenditures || typeof monthlyExpenditures !== "object") return normalized;
  Object.entries(monthlyExpenditures).forEach(([month, entries]) => {
    if (!/^\d{4}-\d{2}$/.test(month) || !Array.isArray(entries)) return;
    normalized[month] = entries.map(normalizeMonthlyExpenditure).filter(Boolean);
  });
  return normalized;
}

function getMonthlyExpendituresForMonth(month = state.billMonth || defaultBillMonth()) {
  state.monthlyExpenditures = normalizeMonthlyExpendituresMap(state.monthlyExpenditures);
  if (!state.monthlyExpenditures[month]) state.monthlyExpenditures[month] = [];
  return state.monthlyExpenditures[month];
}
function normalizeMonthlyBudgetsMap(monthlyBudgets, seed = getSeedData()) {
  const normalized = {};
  if (monthlyBudgets && typeof monthlyBudgets === "object") {
    Object.entries(monthlyBudgets).forEach(([month, value]) => {
      const entry = normalizeMonthlyBudgetEntry(value, month, seed);
      if (entry) normalized[entry.month] = entry;
    });
  }
  return normalized;
}

function copyBudgetDueAmountsFromPreviousMonth(targetEntry, previousEntry) {
  if (!targetEntry || !previousEntry || !Array.isArray(previousEntry.bills)) return false;

  const previousByKey = new Map(
    previousEntry.bills.map(bill => {
      const normalized = normalizeBill(bill);
      return [(normalized.templateKey || normalized.name || "").trim().toLowerCase(), normalized];
    }).filter(([key]) => Boolean(key))
  );
  let changed = false;
  targetEntry.bills = (targetEntry.bills || []).map(bill => {
    const normalized = normalizeBill(bill);
    const key = (normalized.templateKey || normalized.name || "").trim().toLowerCase();
    const previousBill = previousByKey.get(key);
    if (!previousBill) return normalized;

    const previousAmount = normalizeMoney(previousBill.amount);
    if (normalizeMoney(normalized.amount) === previousAmount) return normalized;
    changed = true;
    return { ...normalized, amount: previousAmount };
  });
  return changed;
}

function applyAdminDueAmountRollover(loaded) {
  if (!isAdminClient() || !loaded || typeof loaded !== "object") return false;

  loaded.monthlyBudgets = loaded.monthlyBudgets && typeof loaded.monthlyBudgets === "object"
    ? loaded.monthlyBudgets
    : {};
  let changed = false;
  const currentMonth = defaultBillMonth();
  const months = Object.keys(loaded.monthlyBudgets)
    .filter(month => month >= currentMonth)
    .sort();

  months.forEach(month => {
    const previousMonth = shiftMonthString(month, -1);
    const previousEntry = loaded.monthlyBudgets[previousMonth];
    const targetEntry = loaded.monthlyBudgets[month];
    if (!previousEntry || !targetEntry) return;

    if (copyBudgetDueAmountsFromPreviousMonth(targetEntry, previousEntry)) {
      targetEntry.copiedForwardFrom = targetEntry.copiedForwardFrom || previousMonth;
      changed = true;
    }
  });
  return changed;
}

function dedupeAllMonthlyBudgetBills() {
  state.monthlyBudgets = normalizeMonthlyBudgetsMap(state.monthlyBudgets);
  Object.keys(state.monthlyBudgets).forEach(month => {
    const entry = state.monthlyBudgets[month];
    state.monthlyBudgets[month] = normalizeMonthlyBudgetEntry({
      ...entry,
      bills: dedupeBudgetBills((entry?.bills || []).map(normalizeBill))
    }, month);
  });
}

function isPatrickEyeGlassesBill(bill) {
  return activeClientId === "patrick" && String(bill?.name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "") === "eyeglasses";
}

function buildRolledForwardBills(sourceBills, targetMonth) {
  return dedupeBudgetBills((sourceBills || []).map(normalizeBill))
    .filter(bill => !isPatrickEyeGlassesBill(bill))
    .map(currentBill => ({
      ...normalizeBill(currentBill),
      previousBalance: normalizeMoney(currentBill.currentBalance),
      currentBalance: normalizeMoney(currentBill.currentBalance),
      creditLimit: normalizeMoney(currentBill.creditLimit),
      amount: normalizeMoney(currentBill.amount),
      // Proposed reductions are a one-time planning scenario for the current
      // month. Do not silently carry a cash plan into the next month.
      proposedAmount: 0,
      due: normalizeBillDateLike(currentBill.due)
        ? moveDateToTargetMonth(normalizeBillDateLike(currentBill.due), targetMonth)
        : "",
      status: "Unpaid",
      paidAmount: 0,
      paidDate: "",
      transactionNumber: "",
      hidden: Boolean(currentBill.hidden)
    }));
}

function getRolloverDeletedBillNames() {
  return activeClientId === "patrick" ? ["eye glasses"] : [];
}

function isBillPayoffComplete(bill) {
  return ["Paid Off", "Fully Paid"].includes(String(bill?.status || "").trim());
}

function calculateBudgetTotals(monthlyBudgetFund, bills, monthlyCashUsed = 0) {
  const activeBills = bills.filter(bill => !isBillPayoffComplete(bill));
  const totalBills = activeBills.reduce((sum, bill) => sum + getEffectiveBillAmount(bill), 0);
  const paidBills = bills
    .filter(bill => bill.status === "Paid")
    .reduce((sum, bill) => sum + getEffectiveBillAmount(bill), 0);
  const remainingBills = Math.max(0, totalBills - paidBills);
  const cashUsed = normalizeMoney(monthlyCashUsed);
  const cashFlow = Math.round((normalizeMoney(monthlyBudgetFund) - totalBills - cashUsed) * 100) / 100;
  const covered = cashFlow >= 0;
  const fundingGap = covered ? 0 : Math.abs(cashFlow);
  const pastDueCount = activeBills.filter(bill => isBillPastDue(bill)).length;
  return {
    totalBills,
    paidBills,
    remainingBills,
    cashUsed,
    cashFlow,
    covered,
    fundingGap,
    pastDueCount
  };
}

function getCurrentMonthlyCashUsed() {
  const month = state.billMonth || defaultBillMonth();
  const monthlyBudget = state.monthlyBudgets?.[month];
  return normalizeMoney(monthlyBudget?.monthlyCashUsed ?? (isAdminClient() ? ADMIN_MONTHLY_CASH_USED : 0));
}

function ensureMonthlyBudgetState(month) {
  const targetMonth = month || state.billMonth || defaultBillMonth();
  state.monthlyBudgets = normalizeMonthlyBudgetsMap(state.monthlyBudgets);
  if (!state.monthlyBudgets[targetMonth]) {
    const targetEntry = buildDefaultMonthlyBudget(targetMonth);
    if (isAdminClient() && targetMonth >= defaultBillMonth()) {
      const earlierMonths = Object.keys(state.monthlyBudgets)
        .filter(existingMonth => existingMonth < targetMonth)
        .sort();
      const sourceMonth = earlierMonths[earlierMonths.length - 1];
      const sourceEntry = sourceMonth ? state.monthlyBudgets[sourceMonth] : null;
      if (sourceEntry?.bills?.length) {
        // Admin's Next-month navigation must match Copy To Next Month: the
        // prior month's closing balance becomes both balances for the new
        // month until a new statement balance is entered.
        targetEntry.monthlyBudgetFund = normalizeMoney(sourceEntry.monthlyBudgetFund);
        targetEntry.monthlyCashUsed = normalizeMoney(sourceEntry.monthlyCashUsed);
        targetEntry.bills = buildRolledForwardBills(sourceEntry.bills, targetMonth);
        targetEntry.copiedForwardFrom = sourceMonth;
        targetEntry.deletedBillNames = getRolloverDeletedBillNames();
      }
    } else if (activeClientId === "patrick" && targetMonth >= BUDGET_TRACKING_START_MONTH) {
      const sourceMonth = shiftMonthString(targetMonth, -1);
      const sourceEntry = state.monthlyBudgets[sourceMonth];
      if (sourceEntry) {
        targetEntry.monthlyBudgetFund = normalizeMoney(sourceEntry.monthlyBudgetFund);
        targetEntry.monthlyCashUsed = normalizeMoney(sourceEntry.monthlyCashUsed);
        targetEntry.bills = buildRolledForwardBills(sourceEntry.bills, targetMonth);
        targetEntry.copiedForwardFrom = sourceMonth;
        targetEntry.deletedBillNames = getRolloverDeletedBillNames();
      }
    }
    state.monthlyBudgets[targetMonth] = normalizeMonthlyBudgetEntry(targetEntry, targetMonth);
  }
  return state.monthlyBudgets[targetMonth];
}

function syncBudgetSnapshotForMonth(month) {
  const monthlyBudget = ensureMonthlyBudgetState(month);
  const totals = calculateBudgetTotals(monthlyBudget.monthlyBudgetFund, monthlyBudget.bills, monthlyBudget.monthlyCashUsed);
  const now = new Date().toISOString();
  const existing = (state.budgetSnapshots || []).find(entry => entry.month === monthlyBudget.month);
  if (existing) {
    existing.monthlyBudgetFund = monthlyBudget.monthlyBudgetFund;
    existing.cashUsed = totals.cashUsed;
    existing.totalBills = totals.totalBills;
    existing.paidBills = totals.paidBills;
    existing.remainingBills = totals.remainingBills;
    existing.cashFlow = totals.cashFlow;
    existing.fundingGap = totals.fundingGap;
    existing.covered = totals.covered;
    existing.pastDueCount = totals.pastDueCount;
    existing.updatedAt = now;
  } else {
    state.budgetSnapshots.push(normalizeBudgetSnapshot({
      id: crypto.randomUUID(),
      month: monthlyBudget.month,
      monthlyBudgetFund: monthlyBudget.monthlyBudgetFund,
      cashUsed: totals.cashUsed,
      totalBills: totals.totalBills,
      paidBills: totals.paidBills,
      remainingBills: totals.remainingBills,
      cashFlow: totals.cashFlow,
      fundingGap: totals.fundingGap,
      covered: totals.covered,
      pastDueCount: totals.pastDueCount,
      savedAt: now,
      updatedAt: now
    }));
  }
  state.budgetSnapshots = state.budgetSnapshots.map(normalizeBudgetSnapshot).filter(Boolean);
}

function syncCurrentBudgetMonth(saveSnapshot = true) {
  const month = state.billMonth || defaultBillMonth();
  state.bills = dedupeBudgetBills(state.bills.map(normalizeBill));
  dedupeAllMonthlyBudgetBills();
  const existingMonthEntry = state.monthlyBudgets[month] || {};
  state.monthlyBudgets[month] = normalizeMonthlyBudgetEntry({
    month,
    historicalImport: existingMonthEntry.historicalImport || "",
    monthlyBudgetFund: state.monthlyBudgetFund,
    monthlyCashUsed: existingMonthEntry.monthlyCashUsed,
    bills: state.bills,
    copiedForwardFrom: existingMonthEntry.copiedForwardFrom || "",
    deletedBillKeys: existingMonthEntry.deletedBillKeys || [],
    deletedBillNames: existingMonthEntry.deletedBillNames || []
  }, month);
  if (saveSnapshot) syncBudgetSnapshotForMonth(month);
}

function loadBudgetMonth(month, options = {}) {
  const targetMonth = month || defaultBillMonth();
  state.billMonth = targetMonth;
  const monthlyBudget = ensureMonthlyBudgetState(targetMonth);
  state.monthlyBudgetFund = monthlyBudget.monthlyBudgetFund;
  state.bills = dedupeBudgetBills(monthlyBudget.bills.map(normalizeBill));
  state.monthlyBudgets[targetMonth].bills = state.bills.map(bill => ({ ...bill }));
  if (options.syncSnapshot !== false) syncBudgetSnapshotForMonth(targetMonth);
}

function currentMonthlyDueDate(dayOfMonth) {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(dayOfMonth).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function shiftDateByMonths(dateString, offset) {
  const text = String(dateString || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return "";
  const [yearText, monthText, dayText] = text.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return "";
  const shifted = new Date(year, month - 1 + offset, day);
  if (shifted.getDate() !== day) {
    shifted.setDate(0);
  }
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}-${String(shifted.getDate()).padStart(2, "0")}`;
}

function moveDateToTargetMonth(dateString, targetMonth) {
  const text = normalizeBillDateLike(dateString);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return "";
  const [targetYearText, targetMonthText] = String(targetMonth || "").split("-");
  const targetYear = Number(targetYearText);
  const targetMonthNumber = Number(targetMonthText);
  const day = Number(text.split("-")[2]);
  if (!Number.isFinite(targetYear) || !Number.isFinite(targetMonthNumber) || !Number.isFinite(day)) return "";
  const targetDate = new Date(targetYear, targetMonthNumber - 1, day);
  if (targetDate.getMonth() !== targetMonthNumber - 1) {
    targetDate.setDate(0);
  }
  return `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, "0")}-${String(targetDate.getDate()).padStart(2, "0")}`;
}

function getBillsDueWithinDays(bills, daysAhead = 7) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setDate(end.getDate() + daysAhead);
  return bills
    .filter(bill =>
      String(bill.due || "").trim() &&
      bill?.status !== "Paid" &&
      bill?.status !== "Deferred" &&
      !isBillPayoffComplete(bill)
    )
    .map(bill => {
      const dueDate = new Date(`${bill.due}T00:00:00`);
      return Number.isNaN(dueDate.getTime()) ? null : { bill, dueDate };
    })
    .filter(Boolean)
    .filter(({ dueDate }) => dueDate >= today && dueDate <= end)
    .sort((a, b) => a.dueDate - b.dueDate);
}

function compareBillsByDueDate(a, b) {
  const dueA = normalizeBillDateLike(a?.due || "");
  const dueB = normalizeBillDateLike(b?.due || "");
  const hasDueA = /^\d{4}-\d{2}-\d{2}$/.test(dueA);
  const hasDueB = /^\d{4}-\d{2}-\d{2}$/.test(dueB);

  if (hasDueA && hasDueB && dueA !== dueB) return dueA.localeCompare(dueB);
  if (hasDueA && !hasDueB) return -1;
  if (!hasDueA && hasDueB) return 1;

  return String(a?.name || "").localeCompare(String(b?.name || ""));
}

function renderUpcomingBillsBanner() {
  if (!upcomingBillsBanner) return;
  const dueSoon = getBillsDueWithinDays(getBillsForCurrentDisplay(), 7);
  if (!dueSoon.length) {
    upcomingBillsBanner.hidden = true;
    upcomingBillsBanner.textContent = "";
    upcomingBillsBanner.removeAttribute("role");
    upcomingBillsBanner.removeAttribute("tabindex");
    if (upcomingBillsDialogSummary) upcomingBillsDialogSummary.textContent = "";
    if (upcomingBillsDialogList) upcomingBillsDialogList.innerHTML = "";
    return;
  }

  const totalDue = dueSoon.reduce((sum, entry) => sum + getEffectiveBillAmount(entry.bill), 0);
  upcomingBillsBanner.textContent = `${dueSoon.length} bill${dueSoon.length === 1 ? "" : "s"} due within 7 days · ${formatCurrency(totalDue)} due`;
  upcomingBillsBanner.title = `Total due ${formatCurrency(totalDue)}. Click to review bills due within 7 days.`;
  upcomingBillsBanner.setAttribute("role", "button");
  upcomingBillsBanner.setAttribute("tabindex", "0");
  upcomingBillsBanner.hidden = false;

  if (upcomingBillsDialogSummary) {
    upcomingBillsDialogSummary.textContent = `Total amount due in the next 7 days: ${formatCurrency(totalDue)}`;
  }

  if (upcomingBillsDialogList) {
    upcomingBillsDialogList.innerHTML = "";
    dueSoon.forEach(({ bill, dueDate }) => {
      const item = document.createElement("article");
      item.className = "upcoming-bill-item";

      const title = document.createElement("strong");
      title.textContent = bill.name || "Untitled bill";

      const meta = document.createElement("span");
      meta.textContent = `${formatCurrency(getEffectiveBillAmount(bill))} due ${bill.due}${bill.hidden ? " • hidden from main list" : ""}`;

      item.append(title, meta);
      upcomingBillsDialogList.appendChild(item);
    });
  }
}

function openUpcomingBillsDialog() {
  renderUpcomingBillsBanner();
  const dueSoon = getBillsDueWithinDays(getBillsForCurrentDisplay(), 7);
  if (!dueSoon.length || !upcomingBillsDialog) return;
  upcomingBillsDialog.showModal();
}

function ensureSeedBills(loaded) {
  const seedData = getSeedData();
  const existingNames = new Set((loaded.bills || []).map(bill => (bill.name || "").trim().toLowerCase()));
  seedData.bills.forEach(seedBill => {
    const normalizedName = (seedBill.name || "").trim().toLowerCase();
    if (!existingNames.has(normalizedName)) {
      loaded.bills.push(structuredClone(seedBill));
      existingNames.add(normalizedName);
    }
  });
}

function normalizeMoney(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(0, Math.round(number * 100) / 100);
}

function normalizeSignedMoney(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(number * 100) / 100 : 0;
}

function normalizeAdminBillSimulation(value, includeSeed = false) {
  const supplied = Array.isArray(value?.projections) ? value.projections : [];
  const source = includeSeed ? [...supplied, ...ADMIN_BILL_SIMULATION_SEED] : supplied;
  const seen = new Set();
  const projections = source.reduce((result, item) => {
    const name = String(item?.name || "").trim();
    const key = String(item?.key || buildBudgetBillTemplateKey(name)).trim();
    if (!key || seen.has(key)) return result;
    seen.add(key);
    result.push({ key, name: name || key, projectedBalance: normalizeSignedMoney(item?.projectedBalance) });
    return result;
  }, []);
  return { projections };
}

function isAdminBillSimulationActive() {
  return isAdminClient() && adminBillSimulationActive;
}

function isAdminProposedPreviewActive() {
  return isAdminClient() && adminProposedPreviewActive;
}

function getAdminBillSimulationProjectionMap() {
  return new Map((state.adminBillSimulation?.projections || []).map(item => [item.key, item.projectedBalance]));
}

function getEffectiveBillCurrentBalance(bill) {
  if (bill && Object.hasOwn(bill, "proposedCurrentBalance")) {
    return normalizeMoney(bill.proposedCurrentBalance);
  }
  if (bill && Object.hasOwn(bill, "simulatedCurrentBalance")) {
    return normalizeSignedMoney(bill.simulatedCurrentBalance);
  }
  return normalizeMoney(bill?.currentBalance);
}

function getEffectiveBillPreviousBalance(bill) {
  if (bill && Object.hasOwn(bill, "simulatedPreviousBalance")) {
    return normalizeSignedMoney(bill.simulatedPreviousBalance);
  }
  return normalizeMoney(bill?.previousBalance ?? bill?.currentBalance);
}

function getEffectiveBillInterestBalance(bill) {
  if (isAdminProposedPreviewActive() && bill && Object.hasOwn(bill, "proposedCurrentBalance")) {
    return getEffectiveBillCurrentBalance(bill);
  }
  return getEffectiveBillPreviousBalance(bill);
}

function calculateSimulatedCurrentBalance(bill, projectedPreviousBalance) {
  if (normalizeMoney(bill?.paidAmount) <= 0) return normalizeSignedMoney(projectedPreviousBalance);
  return calculateCurrentBalanceFromPayment(projectedPreviousBalance, bill.paidAmount, bill.apr);
}

function calculateSimulatedDueAmount(bill, simulatedCurrentBalance) {
  const actualDueAmount = normalizeMoney(bill?.amount);
  const actualCurrentBalance = normalizeMoney(bill?.currentBalance);
  const projectedCurrentBalance = Math.max(0, normalizeSignedMoney(simulatedCurrentBalance));
  if (!actualDueAmount || !projectedCurrentBalance) return 0;
  if (!actualCurrentBalance) return Math.min(actualDueAmount, projectedCurrentBalance);
  return Math.round(Math.min(actualDueAmount, actualDueAmount * (projectedCurrentBalance / actualCurrentBalance)) * 100) / 100;
}

function getEffectiveBillAmount(bill) {
  if (bill && Object.hasOwn(bill, "simulatedAmount")) return normalizeMoney(bill.simulatedAmount);
  return normalizeMoney(bill?.amount);
}

function getBillsForCurrentDisplay(options = {}) {
  const includeProposedPreview = options.includeProposedPreview !== false;
  const projections = isAdminBillSimulationActive() ? getAdminBillSimulationProjectionMap() : null;
  const simulatedBills = !projections
    ? state.bills
    : state.bills.map(bill => {
        const key = bill.templateKey || buildBudgetBillTemplateKey(bill.name);
        if (!projections.has(key)) return bill;
        const simulatedPreviousBalance = projections.get(key);
        const simulatedCurrentBalance = calculateSimulatedCurrentBalance(bill, simulatedPreviousBalance);
        return {
          ...bill,
          simulatedPreviousBalance,
          simulatedCurrentBalance,
          simulatedAmount: calculateSimulatedDueAmount(bill, simulatedCurrentBalance)
        };
      });
  if (!includeProposedPreview || !isAdminProposedPreviewActive()) return simulatedBills;
  return simulatedBills.map(bill => {
    const baselineCurrentBalance = Math.max(0, getEffectiveBillCurrentBalance(bill));
    const proposedCurrentBalance = Math.max(0, baselineCurrentBalance - normalizeMoney(bill.proposedAmount));
    return { ...bill, proposedCurrentBalance };
  });
}

function getAppliedProposedReductionSummary(bills) {
  return (bills || []).reduce((summary, bill) => {
    const proposed = normalizeMoney(bill?.proposedAmount);
    const availableBalance = Math.max(0, normalizeMoney(bill?.currentBalance));
    const appliedReduction = Math.min(proposed, availableBalance);
    if (appliedReduction <= 0) return summary;
    summary.total += appliedReduction;
    summary.count += 1;
    return summary;
  }, { total: 0, count: 0 });
}

function formatBillCurrentBalanceForDisplay(bill) {
  const balance = getEffectiveBillCurrentBalance(bill);
  return Object.hasOwn(bill || {}, "simulatedCurrentBalance") ? formatSignedCurrency(balance) : formatCurrency(balance);
}

function formatBillPreviousBalanceForDisplay(bill) {
  const balance = getEffectiveBillPreviousBalance(bill);
  return Object.hasOwn(bill || {}, "simulatedPreviousBalance") ? formatSignedCurrency(balance) : formatCurrency(balance);
}

function formatSignedCurrency(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return formatCurrency(0);
  const absolute = Math.abs(number).toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
  return number < 0 ? `-${absolute}` : absolute;
}

function formatCurrency(value) {
  return normalizeMoney(value).toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
}

function formatApr(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  return text.includes("%") ? text : `${text}%`;
}

function getAdminAprHighlightClass(value) {
  if (!String(value ?? "").trim()) return "";
  return parseAprNumber(value) > 25 ? " is-apr-high" : " is-apr-low";
}

function formatCurrencyInputValue(value) {
  return formatCurrency(normalizeCurrencyCell(value));
}

function calculateCreditRemainingPercent(bill) {
  const limit = normalizeMoney(bill.creditLimit);
  const balance = getEffectiveBillCurrentBalance(bill);
  if (!limit) return null;
  const remaining = Math.max(0, limit - balance);
  return Math.max(0, Math.min(100, Math.round((remaining / limit) * 1000) / 10));
}

function getAvailableBillCredit(bill) {
  const limit = normalizeMoney(bill?.creditLimit);
  if (!limit) return null;
  return Math.max(0, Math.min(limit, limit - Math.max(0, getEffectiveBillCurrentBalance(bill))));
}

function getCreditLineAvailabilityTooltip(creditLine, currentBalance, preview = false) {
  const limit = normalizeMoney(creditLine);
  if (!limit) return "Available credit: N/A — enter a credit line.";
  const available = Math.max(0, Math.min(limit, limit - Math.max(0, normalizeSignedMoney(currentBalance))));
  const percent = Math.round((available / limit) * 1000) / 10;
  return `Available credit: ${formatCurrency(available)} (${formatPercentLabel(percent)} of ${formatCurrency(limit)} credit line).${preview ? " Proposed reduction preview only." : ""}`;
}

function getCombinedCreditLineAvailabilityTooltip(bills) {
  const withCreditLines = bills.filter(bill => normalizeMoney(bill.creditLimit) > 0);
  const limit = withCreditLines.reduce((sum, bill) => sum + normalizeMoney(bill.creditLimit), 0);
  if (!limit) return "Combined available credit: N/A — no credit lines in this view.";
  const available = withCreditLines.reduce((sum, bill) => sum + Math.max(0, Math.min(normalizeMoney(bill.creditLimit), normalizeMoney(bill.creditLimit) - Math.max(0, getEffectiveBillCurrentBalance(bill)))), 0);
  return `Combined available credit: ${formatCurrency(available)} (${formatPercentLabel(available / limit * 100)} of ${formatCurrency(limit)} credit lines).`;
}

function formatPercentLabel(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "N/A";
  return `${Number(value).toFixed(1)}%`;
}

function parseAprNumber(value) {
  const text = String(value || "").replace(/[^0-9.]+/g, "").trim();
  const number = Number(text);
  return Number.isFinite(number) ? Math.max(0, number) : 0;
}

function calculateMonthlyInterestPortion(balance, apr) {
  const normalizedBalance = normalizeMoney(balance);
  const aprNumber = parseAprNumber(apr);
  if (!normalizedBalance || !aprNumber) return 0;
  return normalizedBalance * (aprNumber / 100 / 12);
}

function estimateBillPaymentAllocation(bill) {
  const paid = Math.max(0, normalizeMoney(bill?.paidAmount));
  const estimatedInterest = calculateMonthlyInterestPortion(getEffectiveBillInterestBalance(bill), bill?.apr);
  const interestPaid = Math.min(paid, estimatedInterest);
  return { interestPaid, principalPaid: paid - interestPaid };
}

function getBillInterestDisplay(bill) {
  const { interestPaid } = estimateBillPaymentAllocation(bill);
  const expected = Math.min(
    Math.max(0, getEffectiveBillAmount(bill)),
    calculateMonthlyInterestPortion(getEffectiveBillInterestBalance(bill), bill?.apr)
  );
  const hasPayment = normalizeMoney(bill?.paidAmount) > 0;
  return {
    value: hasPayment || !expected ? formatCurrency(interestPaid) : `~${formatCurrency(expected)}`,
    title: hasPayment
      ? `Estimated interest allocated to the recorded payment: ${formatCurrency(interestPaid)}. Expected interest on the scheduled due amount: ${formatCurrency(expected)}. This is not a bank-reported charge.`
      : `No payment recorded: interest paid is $0.00. Expected interest if the scheduled due amount is paid: ${formatCurrency(expected)}. Estimated from saved balance × APR ÷ 12, capped at the due amount; not a bank-reported charge.`,
    expected: hasPayment ? 0 : expected,
    isExpected: !hasPayment && expected > 0
  };
}

function getBillPrincipalDisplay(bill) {
  const { principalPaid } = estimateBillPaymentAllocation(bill);
  const hasPayment = normalizeMoney(bill?.paidAmount) > 0;
  const expected = hasPayment ? 0 : Math.max(0, getEffectiveBillAmount(bill) - getBillInterestDisplay(bill).expected);
  return {
    value: hasPayment || !expected ? formatCurrency(principalPaid) : `~${formatCurrency(expected)}`,
    title: hasPayment
      ? `Estimated principal allocated to the recorded payment: ${formatCurrency(principalPaid)}. Paid Amt minus estimated interest; not a bank-reported principal amount.`
      : `No payment recorded: principal paid is $0.00. Expected principal if the scheduled Due Amt is paid: ${formatCurrency(getEffectiveBillAmount(bill))} due minus ${formatCurrency(getBillInterestDisplay(bill).expected)} expected interest = ${formatCurrency(expected)}.`,
    expected,
    isExpected: !hasPayment && expected > 0
  };
}

function calculateCurrentBalanceFromPayment(previousBalance, paidAmount, apr) {
  const normalizedPreviousBalance = normalizeMoney(previousBalance);
  const normalizedPaidAmount = normalizeMoney(paidAmount);
  if (!normalizedPreviousBalance) return 0;
  if (!normalizedPaidAmount) return normalizedPreviousBalance;
  const interestPortion = calculateMonthlyInterestPortion(normalizedPreviousBalance, apr);
  const principalReduction = Math.max(0, normalizedPaidAmount - interestPortion);
  return Math.max(0, normalizedPreviousBalance - principalReduction);
}

function recalculateAdminBillFields(bill) {
  const recalculated = normalizeBill(bill);
  if (!isAdminClient()) return recalculated;

  // A recorded payment reduces the balance by the principal portion of that payment.
  if (recalculated.currentBalance > 0 && recalculated.paidDate && normalizeMoney(recalculated.paidAmount) > 0) {
    recalculated.currentBalance = calculateCurrentBalanceFromPayment(
      recalculated.previousBalance,
      recalculated.paidAmount,
      recalculated.apr
    );
  }
  recalculated.status = deriveAutoTrackedBillStatus(recalculated);
  recalculated.notes = normalizeBillNotes(recalculated.notes, recalculated.status);
  return normalizeBill(recalculated);
}

function calculateRecommendedBillPayments(bills) {
  const normalizedBills = Array.isArray(bills) ? bills : [];
  const debtCandidates = normalizedBills
    .map(bill => {
      const balance = Math.max(0, getEffectiveBillCurrentBalance(bill));
      const creditLimit = normalizeMoney(bill.creditLimit);
      const apr = parseAprNumber(bill.apr);
      const scheduledAmount = getEffectiveBillAmount(bill);
      const targetBalance = creditLimit > 0 ? creditLimit * 0.25 : 0;
      const reducibleBalance = Math.max(0, balance - targetBalance);
      const payoffBalance = creditLimit > 0 ? reducibleBalance : balance;
      return {
        id: bill.id,
        balance,
        creditLimit,
        apr,
        scheduledAmount,
        targetBalance,
        payoffBalance,
        monthlyInterest: balance * (apr / 100 / 12)
      };
    })
    .filter(item => item.balance > 0 || item.scheduledAmount > 0);

  const weightedTotal = debtCandidates.reduce((sum, item) => {
    if (item.payoffBalance <= 0) return sum;
    return sum + (item.payoffBalance * (1 + item.apr / 100));
  }, 0);

  const payoffPool = debtCandidates.reduce((sum, item) => sum + item.payoffBalance, 0) / 36;
  const recommendations = new Map();

  debtCandidates.forEach(item => {
    let recommended = item.scheduledAmount;
    if (item.balance > 0) {
      const baseFloor = Math.max(item.scheduledAmount, item.monthlyInterest);
      if (item.payoffBalance > 0 && weightedTotal > 0) {
        const weightedShare = (item.payoffBalance * (1 + item.apr / 100)) / weightedTotal;
        recommended = baseFloor + (payoffPool * weightedShare);
      } else if (item.creditLimit > 0 && item.balance > item.targetBalance) {
        recommended = baseFloor + (item.balance - item.targetBalance) / 36;
      } else {
        recommended = Math.max(baseFloor, item.balance / 36);
      }
    }
    recommendations.set(item.id, normalizeMoney(recommended));
  });

  return recommendations;
}

function getExpectedBillPayoff(bill, paymentAmount, paymentLabel = "Recommended amount") {
  // Property taxes are recurring obligations. A paid current installment is
  // not a paid-off debt and must never display a debt payoff date.
  if (String(bill?.type || "").trim() === "Taxes") {
    return {
      label: "Ongoing",
      title: "Recurring property-tax obligation. Payments remain due on the scheduled cycle and do not have an expected payoff date."
    };
  }
  const balance = Math.max(0, getEffectiveBillCurrentBalance(bill));
  const payment = normalizeMoney(paymentAmount);
  const rate = parseAprNumber(bill.apr) / 1200;
  const assumptions = `Estimate using the current balance, fixed monthly ${paymentLabel} and APR, with no new charges. First payment is one month after the bill due date (or selected month end).`;
  if (balance <= 0) return { label: deriveAutoTrackedBillStatus(bill) === "Paid Off" ? "Paid Off" : "N/A", title: "No outstanding balance to pay off." };
  if (payment <= 0 || payment <= balance * rate) {
    return { label: "No payoff", title: `The ${paymentLabel} does not exceed monthly interest or is zero.` };
  }
  const months = Math.ceil((rate > 0
    ? -Math.log1p(-balance * rate / payment) / Math.log1p(rate)
    : balance / payment) - 1e-10);
  if (!Number.isFinite(months) || months > 1200) return { label: ">100 years", title: assumptions };
  const month = state.billMonth || defaultBillMonth();
  const anchor = bill.due || shiftDateByMonths(`${month}-01`, 1);
  const base = bill.due ? anchor : getLocalIsoDate(new Date(new Date(`${anchor}T00:00:00`).getTime() - 86400000));
  const date = shiftDateByMonths(base, months);
  return { year: Number(date.slice(0, 4)), label: formatShortDate(date), title: `${months} monthly payment${months === 1 ? "" : "s"}. ${assumptions}` };
}

function normalizeLifeAdminNote(note) {
  return {
    id: note.id || crypto.randomUUID(),
    item: note.item || "",
    due: note.due || "",
    status: ["Open", "In progress", "Done", "N/A"].includes(note.status) ? note.status : "Open",
    notes: note.notes || ""
  };
}

function normalizeAdminNotesReminder(entry = {}) {
  const statuses = ["Open", "In progress", "Waiting", "Done", "Closed"];
  const priorities = ["Low", "Normal", "High", "Urgent"];
  return {
    id: entry.id || crypto.randomUUID(),
    title: String(entry.title || "").trim(),
    category: String(entry.category || "General").trim() || "General",
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(entry.date || "")) ? entry.date : "",
    dueDate: /^\d{4}-\d{2}-\d{2}$/.test(String(Object.hasOwn(entry, "dueDate") ? entry.dueDate : entry.date || "")) ? (Object.hasOwn(entry, "dueDate") ? entry.dueDate : entry.date) : "",
    status: statuses.includes(entry.status) ? entry.status : "Open",
    priority: priorities.includes(entry.priority) ? entry.priority : "Normal",
    representative: String(entry.representative || "").trim(),
    objective: String(entry.objective || "").trim(),
    reminder: String(entry.reminder || "").trim(),
    updatedAt: entry.updatedAt || ""
  };
}

function normalizeMedicationEntry(entry = {}) {
  return {
    id: entry.id || crypto.randomUUID(),
    name: entry.name || "",
    dosage: entry.dosage || "",
    refillDate: entry.refillDate || "",
    pillsPrescribed: normalizeMedicationSupply(entry.pillsPrescribed)
  };
}

function normalizeMedicationEntries(entries) {
  return Array.isArray(entries)
    ? entries.map(entry => normalizeMedicationEntry(entry))
    : [];
}

function normalizeMedicationSupply(value) {
  const numeric = Number.parseInt(value, 10);
  if (!Number.isFinite(numeric) || numeric <= 0) return 30;
  return numeric;
}

function getTodayDateOnly() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getMedicationRefillAlert(entry) {
  const refillDate = (entry?.refillDate || "").trim();
  if (!refillDate) return null;

  const refill = new Date(`${refillDate}T00:00:00`);
  if (Number.isNaN(refill.getTime())) return null;

  const today = getTodayDateOnly();
  const diffDays = Math.floor((refill.getTime() - today.getTime()) / 86400000);

  if (diffDays < 0) {
    return {
      level: "red",
      label: "Past due refill",
      diffDays
    };
  }

  if (diffDays <= MEDICATION_REFILL_ALERT_WINDOW_DAYS) {
    return {
      level: "yellow",
      label: diffDays === 0 ? "Refill due today" : `Refill due in ${diffDays} day${diffDays === 1 ? "" : "s"}`,
      diffDays
    };
  }

  return null;
}

function normalizeRunningNotes(notes, legacyText = "") {
  const normalized = Array.isArray(notes) ? notes.map(note => ({
    id: note.id || crypto.randomUUID(),
    text: note.text || "",
    createdAt: note.createdAt || new Date().toISOString(),
    updatedAt: note.updatedAt || note.createdAt || new Date().toISOString(),
    createdByEmail: note.createdByEmail || "",
    createdByName: note.createdByName || "",
    updatedByEmail: note.updatedByEmail || note.createdByEmail || "",
    updatedByName: note.updatedByName || note.createdByName || ""
  })).filter(note => note.text.trim()) : [];

  if (!normalized.length && legacyText && legacyText.trim()) {
    const now = new Date().toISOString();
    normalized.push({
      id: crypto.randomUUID(),
      text: legacyText.trim(),
      createdAt: now,
      updatedAt: now,
      createdByEmail: "",
      createdByName: "",
      updatedByEmail: "",
      updatedByName: ""
    });
  }

  return normalized;
}

function normalizeDailyChecklist(items) {
  const normalized = Array.isArray(items)
    ? items.map(item => ({
      id: item.id || crypto.randomUUID(),
      title: String(item.title || "").trim(),
      taskDate: item.taskDate || "",
      status: item.status === "done" ? "done" : "open",
      notes: String(item.notes || "").trim(),
      noteEntries: normalizeDailyProjectNoteEntries(item.noteEntries, item.notes, item.updatedAt || item.createdAt || ""),
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: item.updatedAt || item.createdAt || new Date().toISOString(),
      completedAt: item.status === "done"
        ? (item.completedAt || item.updatedAt || item.createdAt || new Date().toISOString())
        : ""
    })).filter(item => item.title)
    : [];

  return normalized.sort((a, b) => {
    if (a.status !== b.status) return a.status === "open" ? -1 : 1;
    if ((a.taskDate || "") !== (b.taskDate || "")) return (b.taskDate || "").localeCompare(a.taskDate || "");
    return (b.updatedAt || "").localeCompare(a.updatedAt || "");
  });
}

function normalizeTodoListItems(items) {
  const normalized = Array.isArray(items)
    ? items.map((item, index) => {
      const status = statusOptions.includes(item.status) ? item.status : "Not started";
      const isClosed = isClosedTaskStatus(status);
      return {
        id: item.id || crypto.randomUUID(),
        title: String(item.title || "").trim(),
        status,
        createdAt: item.createdAt || new Date().toISOString(),
        closedAt: isClosed ? (item.closedAt || item.updatedAt || new Date().toISOString()) : "",
        updatedAt: item.updatedAt || item.createdAt || new Date().toISOString(),
        notes: String(item.notes || "").trim(),
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : index
      };
    }).filter(item => item.title)
    : [];

  return normalized
    .sort((a, b) => {
      if ((a.order ?? 0) !== (b.order ?? 0)) return (a.order ?? 0) - (b.order ?? 0);
      return (a.createdAt || "").localeCompare(b.createdAt || "");
    })
    .map((item, index) => ({
      ...item,
      order: index
    }));
}

function normalizeDailyProjectNoteEntries(entries, legacyText = "", fallbackTimestamp = "") {
  const normalized = Array.isArray(entries)
    ? entries.map(entry => ({
      id: entry.id || crypto.randomUUID(),
      text: String(entry.text || "").trim(),
      createdAt: entry.createdAt || fallbackTimestamp || new Date().toISOString(),
      createdByEmail: entry.createdByEmail || "",
      createdByName: entry.createdByName || ""
    })).filter(entry => entry.text)
    : [];

  const legacy = String(legacyText || "").trim();
  if (!normalized.length && legacy) {
    normalized.push({
      id: crypto.randomUUID(),
      text: legacy,
      createdAt: fallbackTimestamp || new Date().toISOString(),
      createdByEmail: "",
      createdByName: ""
    });
  }

  return normalized.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

function normalizeDocuments(documents) {
  return Array.isArray(documents) ? documents.map(savedDocument => ({
    id: savedDocument.id || crypto.randomUUID(),
    name: savedDocument.name || "Untitled PDF",
    mimeType: savedDocument.mimeType || "application/pdf",
    sizeBytes: Number(savedDocument.sizeBytes) || 0,
    savedAt: savedDocument.savedAt || new Date().toISOString(),
    savedByEmail: savedDocument.savedByEmail || "",
    savedByName: savedDocument.savedByName || "",
    path: savedDocument.path || savedDocument.filePath || "",
    source: savedDocument.source || (savedDocument.path || savedDocument.filePath ? "path" : "metadata-only")
  })) : [];
}

function loadPatrickWatchState() {
  if (!activeClientId || !getPatrickWatchKey()) {
    return {
      lastReviewedAt: "",
      view: "open",
      reviewedEntries: {},
      closedEntries: {}
    };
  }
  try {
    const saved = localStorage.getItem(getPatrickWatchKey());
    if (!saved) {
      return {
        lastReviewedAt: "",
        view: "open",
        reviewedEntries: {},
        closedEntries: {}
      };
    }
    const parsed = JSON.parse(saved);
    return {
      lastReviewedAt: parsed.lastReviewedAt || "",
      view: ["open", "closed", "all"].includes(parsed.view) ? parsed.view : "open",
      reviewedEntries: parsed.reviewedEntries && typeof parsed.reviewedEntries === "object" ? parsed.reviewedEntries : {},
      closedEntries: parsed.closedEntries && typeof parsed.closedEntries === "object" ? parsed.closedEntries : {}
    };
  } catch {
    return {
      lastReviewedAt: "",
      view: "open",
      reviewedEntries: {},
      closedEntries: {}
    };
  }
}

function savePatrickWatchState(nextState) {
  if (!activeClientId || !getPatrickWatchKey()) return;
  localStorage.setItem(getPatrickWatchKey(), JSON.stringify({
    lastReviewedAt: nextState.lastReviewedAt || "",
    view: ["open", "closed", "all"].includes(nextState.view) ? nextState.view : "open",
    reviewedEntries: nextState.reviewedEntries || {},
    closedEntries: nextState.closedEntries || {}
  }));
}

function normalizePercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(0, Math.min(100, Math.round(number)));
}

function inferTaskCreatedAt(task, history = []) {
  if (task?.createdAt) return task.createdAt;

  const commentDates = Array.isArray(task?.comments)
    ? task.comments.map(comment => comment?.createdAt).filter(Boolean).sort((a, b) => a.localeCompare(b))
    : [];
  if (commentDates.length) return commentDates[0];

  const matchingEntries = Array.isArray(history)
    ? history.filter(entry => entry?.taskId === task?.id || (entry?.taskTitle && entry.taskTitle === task?.title))
    : [];

  if (matchingEntries.length) {
    return matchingEntries
      .map(entry => entry.createdAt)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))[0];
  }

  return BUILD_INFO.builtAt || new Date().toISOString();
}

function inferTaskCompletedAt(task, history = []) {
  if (task?.completedAt) return task.completedAt;
  const isClosed = isClosedTask(task);
  if (!isClosed) return "";

  const matchingEntries = Array.isArray(history)
    ? history.filter(entry => (
      isClosedTaskStatus(entry?.status)
      && (entry?.taskId === task?.id || (entry?.taskTitle && entry.taskTitle === task?.title))
    ))
    : [];

  if (matchingEntries.length) {
    return matchingEntries
      .map(entry => entry.createdAt)
      .filter(Boolean)
      .sort((a, b) => b.localeCompare(a))[0];
  }

  return task?.updatedAt || task?.createdAt || "";
}

function syncTaskCompletionState(task) {
  if (!task) return task;

  task.percent = normalizePercent(task.percent);

  if (task.percent === 100) {
    task.status = "Done";
    task.priority = "Low";
    task.completedAt = task.completedAt || new Date().toISOString();
  } else if (task.status === "Done") {
    task.status = "In progress";
    task.completedAt = "";
  } else if (task.status === "On-Hold") {
    task.completedAt = task.completedAt || new Date().toISOString();
  } else if (!isClosedTaskStatus(task.status)) {
    task.completedAt = "";
  }

  return task;
}

function normalizeTaskState(task) {
  const normalizedTask = syncTaskCompletionState(task);
  normalizedTask.seedKey = normalizedTask.seedKey || inferSeedTaskKey(normalizedTask);
  if (isTopTodoListTask(normalizedTask)) {
    normalizedTask.todoItems = normalizeTodoListItems(normalizedTask.todoItems);
    normalizedTask.todoView = normalizedTask.todoView === "closed" ? "closed" : "active";
  }
  if (isDailyProjectManagerTask(normalizedTask)) {
    normalizedTask.dailyChecklist = normalizeDailyChecklist(normalizedTask.dailyChecklist);
  }
  if (isMedicationGridTask(normalizedTask)) {
    normalizedTask.medications = normalizeMedicationEntries(normalizedTask.medications);
    if (!normalizedTask.medications.length) {
      normalizedTask.medications = [normalizeMedicationEntry()];
    }
  }
  return normalizedTask;
}

function statusToPercent(status) {
  if (status === "Done") return 100;
  if (status === "On-Hold") return 0;
  if (status === "In progress") return 50;
  if (status === "Waiting") return 35;
  if (status === "Blocked") return 20;
  return 0;
}

function inferSeedTaskKey(task) {
  if (!task) return "";
  if (task.seedKey) return task.seedKey;
  if (isTopTodoListTask(task)) return buildSeedTaskKey(TOP_TODO_LIST_TITLE);
  if (isDailyProjectManagerTask(task)) return buildSeedTaskKey(DAILY_PROJECT_MANAGER_TITLE);
  if (isMedicationLikeTask(task)) return buildSeedTaskKey(MEDICATION_LIST_TASK_TITLE);
  const exactSeedTask = getSeedData().tasks.find(seedTask => seedTask.title === task.title);
  return exactSeedTask?.seedKey || "";
}

function assignSeedKeys(tasks) {
  let changed = false;
  tasks.forEach(task => {
    const inferredSeedKey = inferSeedTaskKey(task);
    if (inferredSeedKey && task.seedKey !== inferredSeedKey) {
      task.seedKey = inferredSeedKey;
      changed = true;
    }
  });
  return changed;
}

function addMissingSeedTasks(loaded) {
  const seedData = getSeedData();
  markUpdatedSections(loaded.tasks);
  const existingSeedKeys = new Set(loaded.tasks.map(task => task.seedKey).filter(Boolean));
  const existingTitles = new Set(loaded.tasks.map(task => task.title));
  let changed = false;
  seedData.tasks.forEach(task => {
    if (!existingSeedKeys.has(task.seedKey) && !existingTitles.has(task.title)) {
      loaded.tasks.push(structuredClone(task));
      changed = true;
    }
  });
  markUpdatedSections(loaded.tasks);
  return changed;
}

function applyOngoingStateRepairs(loaded) {
  if (!isPatrickClient()) return;
  applyTaskDefaults(loaded.tasks, "Apply for CloudResearch Connect studies", {
    priority: "Urgent",
    due: "2026-05-25"
  });
  applyTaskDefaults(loaded.tasks, "Apply for Data Annotation work", {
    priority: "Urgent",
    due: "2026-05-24"
  });
  applyTaskDefaults(loaded.tasks, "Apply for Prolific research studies", {
    priority: "Urgent",
    due: "2026-05-24"
  });

  restoreJobResearchTasksToOnHold(loaded.tasks);

  updateTaskContent(loaded.tasks, "Check Social Security retirement benefits", {
    next: "Confirm the exact retirement eligibility date next year, compare benefits at 62 versus later claiming ages, and document the expected monthly amount.",
    notes: "Patrick appears eligible next year for retirement. Ask about timing, reduced early benefits, work income limits, and whether any spouse/divorced spouse benefits apply.",
    tag: "Updated",
    tagTone: "purple"
  });

  applyTaskDefaults(loaded.tasks, "Apply for SNAP and TANF benefits", {
    priority: "Urgent",
    due: "2026-05-26"
  });

  applyTaskDefaults(loaded.tasks, "Get on the Section 8 housing waiting list", {
    priority: "Urgent"
  });

  applyTaskDefaults(loaded.tasks, "Arrange voluntary surrender of Kia and notify Wells Fargo", {
    priority: "Urgent"
  });

  applyTaskDefaults(loaded.tasks, "Review bankruptcy filing for all debts, including the damaged car", {
    priority: "Urgent"
  });

  updateTaskContent(loaded.tasks, "Prepare for and apply with Mercor.com", {
    next: "Build a physics/math tutoring, AI evaluation, or technical-review resume profile and pivot away from Perplexity since no more work is available there.",
    notes: "Website: https://www.mercor.com/. Perplexity has banned any more work, so focus on Mercor and other AI/data evaluation companies. Practice timed reasoning and clear written explanations. Track login, application date, assessment score, follow-up, and any other companies applied to.",
    tag: "Updated",
    tagTone: "purple"
  });

  updateTaskContent(loaded.tasks, "Apply for minimum-wage local jobs (HEB, Walmart, Home Depot, Kroger)", {
    next: "Follow up on Walmart, Kroger, Home Depot, and Market Street applications, then apply to local hospitals, schools, and library roles. Share current resumes with everyone helping the search.",
    notes: "Priority: this is the most important work track because immediate hourly income can stabilize food, transportation, and housing. Applied to Walmart, Kroger, Home Depot, and Market Street, and Patrick completed a two-hour interview with Market Street. Waiting on responses. Next steps: apply to nearby hospitals, schools, and library roles, then send resumes to everyone who can help with leads. Websites: HEB careers https://careers.heb.com/, Walmart careers https://careers.walmart.com/, Home Depot careers https://careers.homedepot.com/, Kroger careers https://www.krogerfamilycareers.com/. Track job title, location, distance, shift, pay, application date, screenshot or confirmation number, interview status, and transportation plan.",
    tag: "Updated",
    tagTone: "purple"
  });

  updateTaskContent(loaded.tasks, "Apply for Teaching Assistance opportunities", {
    next: "Apply to local schools, hospitals, library systems, colleges, tutoring programs, and academic support offices, then share resumes with everyone who may help identify openings.",
    notes: "Track employer name, role title, subject area, pay rate, location, schedule, application date, contact person, interview status, and whether transportation is realistic. Focus on math, physics, tutoring, classroom support, library support, and hospital education roles first. Make sure current resumes are shared with everyone helping the search.",
    tag: "Updated",
    tagTone: "purple"
  });

  ensureTaskComment(loaded.tasks, "Prepare for Outlier AI coding assessments", OUTLIER_COMMENT_TEXT);
  ensureTaskComment(loaded.tasks, "Track Micro1.ai AI training application", MICRO1_COMMENT_TEXT);
  refreshSeedCommentTimestamps(loaded.tasks, "Prepare for Outlier AI coding assessments");
  refreshSeedCommentTimestamps(loaded.tasks, "Track Micro1.ai AI training application");

  updateTaskContent(loaded.tasks, HEALTH_INSURANCE_TASK_TITLE, {
    next: "Confirm the grace-period coverage end date of 2026-07-31, compare replacement coverage options now, and apply for a new plan before there is any gap in appointments or medication access.",
    notes: "Coverage is currently expected to last through 2026-07-31 because of the grace period. Track marketplace or employer options, monthly premium, deductible, out-of-pocket maximum, cardiology and primary-care network coverage, prescription coverage, and the exact date new insurance becomes active.",
    tag: "Updated",
    tagTone: "purple"
  });

  updateTaskContent(loaded.tasks, MEDICATION_LIST_TASK_TITLE, {
    next: "Confirm the strength and dosage for Eliquis, Entresto, Jardiance, Metoprolol, and Rosuvastatin, then add refill dates, prescribing doctor, pharmacy, and days of supply remaining.",
    notes: "Use this notes field to track medication details, refill timing, side effects, copay, prior authorization issues, pharmacy contact information, and any gaps caused by insurance changes. Current medications to verify for strength/dosage: Eliquis, Entresto, Jardiance, Metoprolol, and Rosuvastatin.",
    tag: "Updated",
    tagTone: "purple"
  });
  ensureMedicationListDefaults(loaded.tasks);

  updateTaskContent(loaded.tasks, DEPRESSION_TASK_TITLE, {
    next: "Patrick needs to call Denton County MHMR before the next July appointment and ask to speak with a social worker about available resources.",
    notes: "Use Denton County MHMR as the current mental-health support track. The next appointment is in July. Ask for resource help, benefits guidance, case-management options, transportation support, medication support, and any other local assistance that can stabilize daily functioning and job readiness.",
    tag: "Updated",
    tagTone: "purple"
  });

  const americanExpressBill = loaded.bills.find(bill => (bill.name || "").trim().toLowerCase() === "american express");
  if (americanExpressBill) {
    americanExpressBill.amount = 180;
    americanExpressBill.due = americanExpressBill.due || currentMonthlyDueDate(25);
    americanExpressBill.status = billStatusOptions.includes(americanExpressBill.status) ? americanExpressBill.status : "Unpaid";
    americanExpressBill.notes = "Starting balance: $730.86. Monthly payment: $180. Due on the 25th of each month.";
  }

  if (Array.isArray(loaded.documents)) {
    loaded.documents = loaded.documents.map(savedDocument => ({
      id: savedDocument.id || crypto.randomUUID(),
      name: savedDocument.name || "Untitled PDF",
      mimeType: savedDocument.mimeType || "application/pdf",
      sizeBytes: Number(savedDocument.sizeBytes) || 0,
      savedAt: savedDocument.savedAt || new Date().toISOString(),
      savedByEmail: savedDocument.savedByEmail || "",
      savedByName: savedDocument.savedByName || "",
      path: savedDocument.path || savedDocument.filePath || "",
      source: savedDocument.path || savedDocument.filePath ? "path" : "metadata-only"
    }));
  }
}

// One-time correction confirmed by the user for the September 2026 budget.
// Keep prior months, payment history, and future new balances intact.
function applySeptemberAdminPayoffCorrection(loaded) {
  if (!isAdminClient()) return;
  const isConfirmedBill = name => /^(BJ['’]s Club|Raymour Flanigan|Marcus Loan\s*-\s*SST|Mortgage\s*-\s*ShellPoint(?:\s*-.*)?)$/i.test(String(name || "").trim());
  const correct = bills => (bills || []).forEach(bill => {
    if (!isConfirmedBill(bill.name)) return;
    bill.previousBalance = 0;
    bill.currentBalance = 0;
    bill.status = "Paid Off";
    bill.notes = "Paid Off. Zero remaining balance confirmed September 27, 2026."
      + (bill.notes ? `\nPrevious notes: ${bill.notes}` : "");
    // Remove legacy balance metadata so normalization cannot restore the old balance.
    bill.notes = extractLegacyBillMetadata(bill.notes).notes;
  });
  if (loaded.billMonth === "2026-09") correct(loaded.bills);
  correct(loaded.monthlyBudgets?.["2026-09"]?.bills);
}

function applyDataMigrations(loaded) {
  if ((Number(loaded.dataVersion) || 0) >= DATA_VERSION) return false;

  applyOngoingStateRepairs(loaded);
  applyAdminDueAmountRollover(loaded);
  applySeptemberAdminPayoffCorrection(loaded);
  if (activeClientId === "patrick" && (!Array.isArray(loaded.workSchedules) || !loaded.workSchedules.length)) {
    loaded.workSchedules = buildPatrickWorkScheduleSeed();
  }

  loaded.dataVersion = DATA_VERSION;
  loaded.lastSavedAt = new Date().toISOString();
  return true;
}

function updateTaskFields(tasks, title, updates) {
  const task = findTaskByTitleOrSeedKey(tasks, title);
  if (!task) return;
  Object.assign(task, updates);
}

function applyTaskDefaults(tasks, title, updates) {
  const task = findTaskByTitleOrSeedKey(tasks, title);
  if (!task) return;

  Object.entries(updates).forEach(([field, value]) => {
    const currentValue = task[field];
    if (currentValue === undefined || currentValue === null || currentValue === "") {
      task[field] = value;
    }
  });
}

function updateTaskContent(tasks, title, updates) {
  const task = findTaskByTitleOrSeedKey(tasks, title);
  if (!task) return;
  Object.assign(task, updates);
}

function ensureTaskComment(tasks, title, text, authorName = "Opportunity note", authorEmail = "") {
  const task = findTaskByTitleOrSeedKey(tasks, title);
  if (!task) return;
  if (!Array.isArray(task.comments)) task.comments = [];
  const normalizedText = String(text || "").trim();
  const hasMatch = task.comments.some(comment => String(comment?.text || "").trim() === normalizedText);
  if (hasMatch) return;
  task.comments.push(buildSeedComment(normalizedText, authorName, authorEmail));
}

function refreshSeedCommentTimestamps(tasks, title, authorName = "Opportunity note") {
  const task = findTaskByTitleOrSeedKey(tasks, title);
  if (!task || !Array.isArray(task.comments) || !task.comments.length) return;

  const seededComments = task.comments.filter(comment => (comment?.authorName || "") === authorName);
  if (!seededComments.length) return;

  const now = new Date().toISOString();
  seededComments.forEach(comment => {
    if (!comment.createdAt || comment.createdAt === BUILD_INFO.builtAt) {
      comment.createdAt = now;
    }
  });

  if (!task.createdAt || task.createdAt === BUILD_INFO.builtAt) {
    task.createdAt = seededComments
      .map(comment => comment.createdAt)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))[0] || now;
  }
}

function ensureMedicationListDefaults(tasks) {
  const task = findTaskByTitleOrSeedKey(tasks, MEDICATION_LIST_TASK_TITLE);
  if (!task) return;

  const requiredNames = ["Eliquis", "Entresto", "Jardiance", "Metoprolol", "Rosuvastatin"];
  task.medications = normalizeMedicationEntries(task.medications);

  const existingNames = new Set(
    task.medications
      .map(entry => (entry.name || "").trim().toLowerCase())
      .filter(Boolean)
  );

  requiredNames.forEach(name => {
    if (existingNames.has(name.toLowerCase())) return;
    task.medications.push(normalizeMedicationEntry({ name, dosage: "", refillDate: "" }));
  });
}

function restoreJobResearchTasksToOnHold(tasks) {
  const titles = new Set([
    "Apply for CloudResearch Connect studies",
    "Apply for Data Annotation work",
    "Apply for Prolific research studies"
  ]);

  tasks.forEach(task => {
    if (!titles.has(task.title)) return;
    task.status = "On-Hold";
    task.percent = 0;
    task.priority = "Urgent";
    task.completedAt = task.completedAt || new Date().toISOString();
  });
}

function medicationDataScore(entries) {
  return normalizeMedicationEntries(entries).reduce((score, entry) => score
    + (entry.name ? 1 : 0)
    + (entry.dosage ? 1 : 0)
    + (entry.refillDate ? 2 : 0)
    + ((entry.pillsPrescribed ?? "") !== "" ? 1 : 0), 0);
}

function mergeTaskData(primary, duplicate) {
  if (!primary || !duplicate) return;

  primary.seedKey = primary.seedKey || duplicate.seedKey || inferSeedTaskKey(primary) || inferSeedTaskKey(duplicate);
  const seedTitle = primary.seedKey ? getSeedTaskTitle(primary.seedKey) : "";
  if (seedTitle && primary.title === seedTitle && duplicate.title && duplicate.title !== seedTitle) {
    primary.title = duplicate.title;
  }

  if ((!primary.owner || primary.owner === "No owner") && duplicate.owner) primary.owner = duplicate.owner;
  if ((!primary.due) && duplicate.due) primary.due = duplicate.due;
  if ((!primary.next || primary.next === "No next step recorded.") && duplicate.next) primary.next = duplicate.next;
  if ((!primary.notes || primary.notes === "No notes yet.") && duplicate.notes) primary.notes = duplicate.notes;
  if ((!primary.createdAt) || (duplicate.createdAt && duplicate.createdAt < primary.createdAt)) primary.createdAt = duplicate.createdAt;

  primary.percent = Math.max(normalizePercent(primary.percent), normalizePercent(duplicate.percent));

  if (priorityRank(duplicate.priority) < priorityRank(primary.priority)) {
    primary.priority = duplicate.priority;
  }

  if (statusToPercent(duplicate.status) > statusToPercent(primary.status)) {
    primary.status = duplicate.status;
  }

  const primaryComments = Array.isArray(primary.comments) ? primary.comments : [];
  const duplicateComments = Array.isArray(duplicate.comments) ? duplicate.comments : [];
  const seenCommentIds = new Set(primaryComments.map(comment => comment.id));
  duplicateComments.forEach(comment => {
    if (!seenCommentIds.has(comment.id)) {
      primaryComments.push(comment);
      seenCommentIds.add(comment.id);
    }
  });
  primary.comments = primaryComments;

  const primaryTodos = normalizeTodoListItems(primary.todoItems);
  const duplicateTodos = normalizeTodoListItems(duplicate.todoItems);
  if (!primaryTodos.length && duplicateTodos.length) {
    primary.todoItems = duplicateTodos;
  } else if (primaryTodos.length && duplicateTodos.length) {
    const mergedTodos = [...primaryTodos];
    const seenTodoIds = new Set(mergedTodos.map(item => item.id));
    duplicateTodos.forEach(item => {
      if (seenTodoIds.has(item.id)) return;
      mergedTodos.push(item);
      seenTodoIds.add(item.id);
    });
    primary.todoItems = normalizeTodoListItems(mergedTodos);
  }

  const primaryChecklist = normalizeDailyChecklist(primary.dailyChecklist);
  const duplicateChecklist = normalizeDailyChecklist(duplicate.dailyChecklist);
  if (!primaryChecklist.length && duplicateChecklist.length) {
    primary.dailyChecklist = duplicateChecklist;
  } else if (primaryChecklist.length && duplicateChecklist.length) {
    const mergedChecklist = [...primaryChecklist];
    const seenChecklistIds = new Set(mergedChecklist.map(item => item.id));
    duplicateChecklist.forEach(item => {
      if (seenChecklistIds.has(item.id)) return;
      mergedChecklist.push(item);
      seenChecklistIds.add(item.id);
    });
    primary.dailyChecklist = normalizeDailyChecklist(mergedChecklist);
  }

  const primaryMedications = normalizeMedicationEntries(primary.medications);
  const duplicateMedications = normalizeMedicationEntries(duplicate.medications);
  const primaryMedicationScore = medicationDataScore(primaryMedications);
  const duplicateMedicationScore = medicationDataScore(duplicateMedications);
  if (duplicateMedicationScore > primaryMedicationScore) {
    primary.medications = duplicateMedications;
  }

  if (!primary.tag && duplicate.tag) primary.tag = duplicate.tag;
  if (!primary.tagTone && duplicate.tagTone) primary.tagTone = duplicate.tagTone;
}

function taskMergeScore(task) {
  const medications = normalizeMedicationEntries(task.medications);
  const medicationValueCount = medications.filter(entry => entry.name || entry.dosage || entry.refillDate).length;
  const commentCount = Array.isArray(task.comments) ? task.comments.length : 0;
  const seedTitle = task.seedKey ? getSeedTaskTitle(task.seedKey) : "";
  const customTitleBonus = seedTitle && task.title && task.title !== seedTitle ? 25 : 0;
  return (medicationValueCount * 30) + (commentCount * 15) + normalizePercent(task.percent) + customTitleBonus;
}

function dedupeTasksBySeedKey(tasks) {
  const matchesBySeedKey = new Map();
  tasks.forEach(task => {
    if (!task.seedKey) return;
    if (!matchesBySeedKey.has(task.seedKey)) matchesBySeedKey.set(task.seedKey, []);
    matchesBySeedKey.get(task.seedKey).push(task);
  });

  let changed = false;
  matchesBySeedKey.forEach(matches => {
    if (matches.length <= 1) return;
    const primary = [...matches].sort((a, b) => taskMergeScore(b) - taskMergeScore(a))[0];
    matches.forEach(duplicate => {
      if (duplicate === primary) return;
      mergeTaskData(primary, duplicate);
      const index = tasks.indexOf(duplicate);
      if (index >= 0) {
        tasks.splice(index, 1);
        changed = true;
      }
    });
    normalizeTaskState(primary);
  });
  return changed;
}

function dedupeTasksByTitle(tasks, title) {
  const matches = tasks.filter(task => task.title === title);
  if (matches.length <= 1) return;

  const primary = matches[0];
  matches.slice(1).forEach(duplicate => {
    mergeTaskData(primary, duplicate);
    const index = tasks.indexOf(duplicate);
    if (index >= 0) tasks.splice(index, 1);
  });
}

function markUpdatedSections(tasks) {
  const easyMoneyTasks = tasks.filter(task =>
    task.title === "Apply for easy money local jobs" ||
    task.title === "Apply for Easy Money jobs at Home Depot, Amazon, and Lowe's" ||
    task.title === "Apply for minimum-wage local jobs (HEB, Walmart, Home Depot, Kroger)" ||
    task.category === "Job - Easy Money" ||
    task.category === "Job - Easy Money (Home Depot, Amazon, Lowe's)"
  );
  const easyMoneyTask = easyMoneyTasks[0];
  if (easyMoneyTask) {
    easyMoneyTask.title = "Apply for minimum-wage local jobs (HEB, Walmart, Home Depot, Kroger)";
    easyMoneyTask.category = "Job - Easy Money (HEB, Walmart, Home Depot, Kroger)";
    easyMoneyTask.priority = "Urgent";
    easyMoneyTask.next = "Show the submitted applications if they already exist. If not, apply today to nearby HEB, Walmart, Home Depot, and Kroger roles that are reachable by bicycle, bus, family ride, or short-term rental.";
    easyMoneyTask.notes = "Priority: this is the most important work track because immediate hourly income can stabilize food, transportation, and housing. Websites: HEB careers https://careers.heb.com/, Walmart careers https://careers.walmart.com/, Home Depot careers https://careers.homedepot.com/, Kroger careers https://www.krogerfamilycareers.com/. Track job title, location, distance, shift, pay, application date, screenshot or confirmation number, interview status, and transportation plan.";
    easyMoneyTask.tag = "New";
    easyMoneyTask.tagTone = "purple";
  }
  easyMoneyTasks.slice(1).forEach(duplicate => {
    const index = tasks.indexOf(duplicate);
    if (index >= 0) tasks.splice(index, 1);
  });

  const mercorTask = tasks.find(task => task.title === "Prepare for and apply with Mercor.com");
  if (mercorTask) {
    mercorTask.category = "Job - Mercor";
    if (!mercorTask.notes.includes("https://www.mercor.com/")) {
      mercorTask.notes = `Website: https://www.mercor.com/. ${mercorTask.notes}`;
    }
  }

  const loanTasks = tasks.filter(task =>
    task.title === "Contact car loan company in Dallas" ||
    task.title === "Contact Wells Fargo car financing about hardship options"
  );
  const loanTask = loanTasks[0];
  if (loanTask) {
    loanTask.title = "Contact Wells Fargo car financing about hardship options";
    loanTask.category = "Debt";
    loanTask.priority = "Urgent";
    loanTask.next = "Call Wells Fargo auto-loan hardship department and explain recent hospitalization, CHF diagnosis, Afib diagnosis, loss of delivery income, and the $6,000 repair estimate.";
    loanTask.notes = "Ask about deferment, hardship plan, settlement, voluntary surrender consequences, credit reporting, repossession timeline, and whether repair costs can be folded into a revised or higher loan.";
    loanTask.tag = "Added/Updated";
  }
  loanTasks.slice(1).forEach(duplicate => {
    const index = tasks.indexOf(duplicate);
    if (index >= 0) tasks.splice(index, 1);
  });

  const benefitsTask = tasks.find(task => task.title === "Apply for DSS, SNAP, TANF, and Section 8 support");
  if (benefitsTask) {
    benefitsTask.title = "Apply for SNAP and TANF benefits";
    benefitsTask.priority = "Urgent";
    benefitsTask.due = benefitsTask.due || "2026-05-26";
    benefitsTask.next = "Present the started application if it already exists. If nothing has been submitted, begin the SNAP and TANF application today and save proof of submission.";
    benefitsTask.notes = "Start with Texas Health and Human Services. Track login details, documents needed, application date, confirmation number, interview date, case number, and requested follow-up items.";
    benefitsTask.tag = "New";
    benefitsTask.tagTone = "purple";
  }
  dedupeTasksByTitle(tasks, "Apply for SNAP and TANF benefits");

  const bankruptcyTask = tasks.find(task =>
    task.title === "Look into bankruptcy options" ||
    task.title === "Review bankruptcy filing for all debts, including the damaged car"
  );
  if (bankruptcyTask) {
    bankruptcyTask.title = "Review bankruptcy filing for all debts, including the damaged car";
    bankruptcyTask.category = "Debt";
    bankruptcyTask.priority = "Urgent";
    bankruptcyTask.next = "Schedule a free consultation with a Texas bankruptcy attorney and ask whether filing should happen during or after the voluntary car surrender process.";
    bankruptcyTask.notes = "Ask about Chapter 7, Chapter 13, treatment of the damaged car loan deficiency, medical bills, credit cards, retirement accounts, filing fees, and whether timing the filing around repossession changes the outcome.";
    bankruptcyTask.tag = "New";
    bankruptcyTask.tagTone = "purple";
  }
  dedupeTasksByTitle(tasks, "Review bankruptcy filing for all debts, including the damaged car");

  const bikeTask = tasks.find(task => task.title === "Use bicycle for local transportation and nearby jobs");
  if (bikeTask) {
    bikeTask.next = "Map realistic bicycle range from home to grocery stores, restaurants, temp agencies, libraries, transit stops, and local employers so local work can start before another car is affordable.";
    bikeTask.notes = "Use the bicycle as the default local transportation plan until enough money is saved for a cheap used car. Check bike condition, lock, lights, helmet, tire pump, weather limits, safe routes, and whether jobs can be reached without a car.";
  }

  const turoTask = tasks.find(task => task.title === "Evaluate renting a car from Turo for transportation");
  if (turoTask) {
    turoTask.notes = "Rationale: Turo may restore transportation for local job interviews, short-term work, medical appointments, and urgent errands, but it only helps if confirmed income exceeds the rental cost. Do not book out of pride, pressure, or hope alone. Track rental price, fees, insurance/protection cost, deposit, fuel, mileage limits, expected daily earnings, and minimum cash needed for food, housing, and car-loan decisions.";
  }

  dedupeTasksByTitle(tasks, "Arrange voluntary surrender of Kia and notify Wells Fargo");
  dedupeTasksByTitle(tasks, "Get on the Section 8 housing waiting list");
}

function saveState() {
  if (activeClientId && state.billMonth) {
    syncCurrentBudgetMonth();
  }
  state.lastSavedAt = new Date().toISOString();
  const storageKey = getStorageKey();
  if (storageKey) tryWriteLocalState(storageKey);
  pendingLocalSharedSaveAt = state.lastSavedAt;
  if (storageKey) {
    try { localStorage.setItem(`${storageKey}:pending-save`, pendingLocalSharedSaveAt); }
    catch (error) {
      if (!isStorageQuotaError(error)) throw error;
      localCacheWriteFailed = true;
    }
  }
  updateDataStoreStatus();
  queueJsonBackupSave("local save");
  queueSharedStateSave();
}

function isStorageQuotaError(error) {
  return error?.name === "QuotaExceededError" || /quota|exceeded/i.test(String(error?.message || ""));
}

function tryWriteLocalState(storageKey) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    localCacheWriteFailed = false;
    return true;
  } catch (error) {
    if (!isStorageQuotaError(error)) throw error;
    localCacheWriteFailed = true;
    return false;
  }
}

function cacheRemoteUpdatedAt(value) {
  remoteUpdatedAt = value || "";
  try {
    if (remoteUpdatedAt) localStorage.setItem(getRemoteUpdatedAtKey(), remoteUpdatedAt);
    else localStorage.removeItem(getRemoteUpdatedAtKey());
  } catch (error) {
    if (!isStorageQuotaError(error)) throw error;
    localCacheWriteFailed = true;
  }
}

function toTimestampMs(value) {
  const timestamp = Date.parse(String(value || "").trim());
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function readCachedRemoteUpdatedAt() {
  return localStorage.getItem(getRemoteUpdatedAtKey()) || "";
}

function supabaseConfig() {
  return window.PATRICK_FIREBASE_CONFIG || {};
}

function getSupabaseSetupIssue() {
  if (window.__firebaseConfigLoadError) return window.__firebaseConfigLoadError;
  if (window.__firebaseLibraryLoadError) return window.__firebaseLibraryLoadError;
  if (window.__firebaseInitError) return window.__firebaseInitError;
  const config = supabaseConfig();
  if (!config.apiKey) return "Firebase config is missing apiKey";
  if (!config.authDomain) return "Firebase config is missing authDomain";
  if (!config.projectId) return "Firebase config is missing projectId";
  if (!config.appId) return "Firebase config is missing appId";
  if (!window.__firebaseInitPromise) return "Firebase bootstrap did not start";
  return "";
}

function hasSupabaseConfig() {
  return !getSupabaseSetupIssue();
}

function finalizeSupabaseInitStatusIfPending() {
  if (supabaseEnabled) return;
  if (supabaseStatus !== "Checking Firebase Firestore availability") return;
  const setupIssue = getSupabaseSetupIssue();
  supabaseStatus = setupIssue
    ? `Firebase Firestore unavailable: ${setupIssue}`
    : "Firebase Firestore unavailable: initialization timed out";
  updateDataStoreStatus();
}

function getFirebaseDebugStatus() {
  return [
    `bootStage=${window.__appBootStage || "unknown"}`,
    `bootError=${window.__appBootError || "none"}`,
    `stage=${window.__firebaseInitStage || "unknown"}`,
    `configLoaded=${window.__firebaseConfigLoaded ? "yes" : "no"}`,
    `libraryLoaded=${window.__firebaseLibraryLoaded ? "yes" : "no"}`,
    `hasBootstrap=${window.__firebaseInitPromise ? "yes" : "no"}`,
    `hasInstance=${window.__patrickFirebase?.db ? "yes" : "no"}`,
    `backendEnabled=${supabaseEnabled ? "yes" : "no"}`,
    `client=${activeClientId || "none"}`,
    `configError=${window.__firebaseConfigLoadError || "none"}`,
    `libraryError=${window.__firebaseLibraryLoadError || "none"}`,
    `initError=${window.__firebaseInitError || "none"}`
  ].join(", ");
}

window.addEventListener("error", event => {
  window.__appBootError = event?.error?.message || event?.message || "unknown script error";
  updateDataStoreStatus();
});

window.addEventListener("unhandledrejection", event => {
  window.__appBootError = event?.reason?.message || String(event?.reason || "unknown promise rejection");
  updateDataStoreStatus();
});

async function initializeSharedDataSource() {
  window.__firebaseInitStage = "starting";
  supabaseInitStartedAt = Date.now();
  supabaseStatus = "Checking Firebase Firestore availability";
  updateDataStoreStatus();
  window.clearTimeout(supabaseInitTimeout);
  supabaseInitTimeout = window.setTimeout(() => {
    finalizeSupabaseInitStatusIfPending();
  }, 2500);
  if (!hasSupabaseConfig()) {
    window.__firebaseInitStage = "config-check-failed";
    supabaseStatus = `Firebase Firestore unavailable: ${getSupabaseSetupIssue()}`;
    window.clearTimeout(supabaseInitTimeout);
    updateDataStoreStatus();
    return;
  }

  try {
    window.__firebaseInitStage = "waiting-for-bootstrap";
    await window.__firebaseInitPromise;
    window.__firebaseInitStage = "bootstrap-resolved";
    if (!window.__patrickFirebase?.db) {
      window.__firebaseInitStage = "missing-db-instance";
      throw new Error(getSupabaseSetupIssue() || "Firebase Firestore did not initialize");
    }
    supabaseClient = window.__patrickFirebase;
    supabaseEnabled = true;
    window.__firebaseInitStage = "backend-enabled";
    window.clearTimeout(supabaseInitTimeout);
    supabaseStatus = activeClientId
      ? "Connecting to Firebase Firestore shared storage"
      : "Firebase Firestore ready; choose a client to load data";
    updateDataStoreStatus();
    if (activeClientId) {
      window.__firebaseInitStage = "subscribing-live-sync";
      await subscribeToSharedState();
      window.__firebaseInitStage = "live-sync-active";
    }
    startScheduledFirebaseRefresh();
  } catch (error) {
    supabaseEnabled = false;
    window.__firebaseInitStage = "init-catch";
    window.clearTimeout(supabaseInitTimeout);
    supabaseStatus = `Firebase Firestore unavailable: ${error.message}`;
    updateDataStoreStatus();
  }
}

let scheduledFirebaseRefreshTimer = null;
let scheduledFirebaseRefreshBusy = false;
let scheduledFirebaseRefreshLastAttempt = 0;
const scheduledFirebaseRefreshLastSuccess = new Map();
let mobileAdminHourlyRefreshBusy = false;
let mobileAdminHourlyRefreshAt = 0;

function isMobileAdminFirebaseClient() {
  return isAdminClient() && (isAppleMobileDevice() || /Android/i.test(navigator.userAgent || ""));
}

async function checkHourlyMobileAdminRefresh() {
  if (!isMobileAdminFirebaseClient() || document.visibilityState === "hidden"
    || !getSupabaseStateId() || mobileAdminHourlyRefreshBusy) return;
  if (Date.now() - mobileAdminHourlyRefreshAt < 60 * 60 * 1000) return;
  mobileAdminHourlyRefreshBusy = true;
  try {
    await pullMobileAdminStateFromFirebaseRest();
    mobileAdminHourlyRefreshAt = Date.now();
  } catch (error) {
    supabaseStatus = `Hourly Firebase refresh failed: ${error.message}`;
    updateDataStoreStatus();
  } finally {
    mobileAdminHourlyRefreshBusy = false;
  }
}

function decodeFirebaseRestValue(value) {
  if (!value || "nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  if ("timestampValue" in value) return value.timestampValue;
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(decodeFirebaseRestValue);
  if ("mapValue" in value) return Object.fromEntries(Object.entries(value.mapValue.fields || {})
    .map(([key, nested]) => [key, decodeFirebaseRestValue(nested)]));
  return null;
}

async function fetchMobileAdminRestDocument(path, optional = false) {
  const { projectId, apiKey } = supabaseConfig();
  if (!projectId || !apiKey) throw new Error("Firebase configuration is unavailable");
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}`
    + `/databases/(default)/documents/${path}?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, { cache: "no-store" });
  if (optional && response.status === 404) return null;
  if (!response.ok) throw new Error(`Firebase returned HTTP ${response.status}`);
  const documentData = await response.json();
  return Object.fromEntries(Object.entries(documentData.fields || {})
    .map(([key, value]) => [key, decodeFirebaseRestValue(value)]));
}

async function pullMobileAdminStateFromFirebaseRest() {
  if (!isMobileAdminFirebaseClient() || !getSupabaseStateId()) return;
  const clientId = activeClientId;
  const stateId = getSupabaseStateId();
  const path = `${SUPABASE_TABLE}/${encodeURIComponent(stateId)}`;
  const remote = await fetchMobileAdminRestDocument(path);
  if (!remote?.state || !Array.isArray(remote.state.tasks)) throw new Error("Firebase Admin state is incomplete");
  const hydrated = structuredClone(remote.state);
  if (remote.archive_version || remote.archive_manifest) {
    if (!remote.archive_version || !remote.archive_manifest) throw new Error("Firebase archive metadata is incomplete");
    for (const field of FIREBASE_ARCHIVE_FIELDS) {
      const manifest = remote.archive_manifest[field];
      if (!Number.isInteger(manifest?.chunks) || !Number.isInteger(manifest?.itemCount)) {
        throw new Error(`Firebase ${field} archive metadata is invalid`);
      }
      const parts = await Promise.all(Array.from({ length: manifest.chunks }, (_, index) =>
        fetchMobileAdminRestDocument(`${path}/${FIREBASE_ARCHIVE_SUBCOLLECTION}/${encodeURIComponent(`${remote.archive_version}-${field}-${index}`)}`)));
      const values = parts.flatMap(part => part?.values || []);
      if (values.length !== manifest.itemCount) throw new Error(`Firebase ${field} archive is incomplete`);
      hydrated[field] = values;
    }
  }
  const historyManifest = await fetchMobileAdminRestDocument(`${path}/budget_history/manifest`, true);
  if (historyManifest) {
    if (!Array.isArray(historyManifest.years) || !historyManifest.version) throw new Error("Firebase budget history manifest is invalid");
    const years = await Promise.all(historyManifest.years.map(year =>
      fetchMobileAdminRestDocument(`${path}/budget_history/${encodeURIComponent(String(year))}`)));
    if (years.some(part => part?.version !== historyManifest.version || !part?.months)) {
      throw new Error("Firebase budget history is incomplete");
    }
    hydrated.monthlyBudgets = { ...hydrated.monthlyBudgets, ...Object.assign({}, ...years.map(part => part.months)) };
  }
  if (activeClientId !== clientId) return;
  if (pendingLocalSharedSaveAt) {
    const recovery = JSON.stringify({ clientId, savedAt: new Date().toISOString(), state });
    try { localStorage.setItem(`${getStorageKey()}:recovery:${Date.now()}`, recovery); }
    catch (error) {
      if (!isStorageQuotaError(error)) throw error;
      await saveMobileAdminRecoveryToIndexedDb(recovery);
    }
  }
  applyRemoteSharedState(hydrated, remote.updated_at || "");
  if (remoteUpdatedAt !== (remote.updated_at || "")) throw new Error("Firebase Admin bills were not applied");
  const remoteMonthBills = hydrated.monthlyBudgets?.[state.billMonth]?.bills || hydrated.bills || [];
  if (state.bills.length !== remoteMonthBills.length) throw new Error("Firebase bill count did not match after refresh");
  pendingLocalSharedSaveAt = "";
  localStorage.removeItem(`${getStorageKey()}:pending-save`);
  supabaseStatus = `Firebase Admin data refreshed from server ${formatDateTime(remote.updated_at)}`;
  updateDataStoreStatus();
}

function currentEasternRefreshSlot(at = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(at).filter(part => part.type !== "literal").map(part => [part.type, part.value]));
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const slot = minutes >= 16 * 60 + 30 ? "16:30" : minutes >= 9 * 60 + 30 ? "09:30" : "";
  return slot ? `${parts.year}-${parts.month}-${parts.day} ${slot} ET` : "";
}

async function checkScheduledFirebaseRefresh() {
  if (isMobileAdminFirebaseClient()) return; // Mobile Admin uses the hourly server refresh below.
  if (document.visibilityState === "hidden" || !supabaseEnabled || !activeClientId || !getSupabaseStateId()) return;
  const slot = currentEasternRefreshSlot();
  if (!slot || scheduledFirebaseRefreshBusy || pendingLocalSharedSaveAt || sharedSaveInFlight) return;
  const markerKey = `${getStorageKey()}:last-scheduled-firebase-refresh`;
  if (scheduledFirebaseRefreshLastSuccess.get(markerKey) === slot) return;
  try { if (localStorage.getItem(`${getStorageKey()}:pending-save`)) return; } catch { /* The in-memory pending flag remains authoritative. */ }
  try { if (localStorage.getItem(markerKey) === slot) return; } catch { /* Local storage is optional. */ }
  if (Date.now() - scheduledFirebaseRefreshLastAttempt < 5 * 60 * 1000) return;
  scheduledFirebaseRefreshLastAttempt = Date.now();
  scheduledFirebaseRefreshBusy = true;
  try {
    await pullLatestSharedState();
    scheduledFirebaseRefreshLastSuccess.set(markerKey, slot);
    try { localStorage.setItem(markerKey, slot); } catch { /* Live state is still current. */ }
  } catch (error) {
    supabaseStatus = `Scheduled Firebase refresh failed: ${error.message}; local data was preserved`;
    updateDataStoreStatus();
  } finally {
    scheduledFirebaseRefreshBusy = false;
  }
}

function startScheduledFirebaseRefresh() {
  if (scheduledFirebaseRefreshTimer) return;
  scheduledFirebaseRefreshTimer = window.setInterval(() => {
    checkScheduledFirebaseRefresh();
    checkHourlyMobileAdminRefresh();
  }, 60 * 1000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      checkScheduledFirebaseRefresh();
      checkHourlyMobileAdminRefresh();
    }
  });
  window.addEventListener("online", () => {
    checkScheduledFirebaseRefresh();
    checkHourlyMobileAdminRefresh();
  });
  checkScheduledFirebaseRefresh();
  checkHourlyMobileAdminRefresh();
}

function stopSharedStateSync() {
  if (typeof sharedStateUnsubscribe === "function") {
    sharedStateUnsubscribe();
  }
  sharedStateUnsubscribe = null;
  sharedStateListenerId = "";
  if (typeof refreshSignalUnsubscribe === "function") {
    refreshSignalUnsubscribe();
  }
  refreshSignalUnsubscribe = null;
  refreshSignalListenerId = "";
  lastSeenRefreshSignalAt = "";
}

function assessAdminBillDataLoss(referenceState, candidateState) {
  if (!isAdminClient()) return null;
  const previousBills = Array.isArray(referenceState?.bills) ? referenceState.bills : [];
  const nextBills = Array.isArray(candidateState?.bills) ? candidateState.bills : [];
  if (previousBills.length < 5) return null;
  const billKey = bill => String(bill?.templateKey || bill?.name || "").trim().toLowerCase();
  const nextByKey = new Map(nextBills.map(bill => [billKey(bill), bill]));
  const previouslyFunded = previousBills.filter(bill => normalizeMoney(bill?.previousBalance) > 0 || normalizeMoney(bill?.currentBalance) > 0 || normalizeMoney(bill?.paidAmount) > 0);
  const zeroedBills = previouslyFunded.filter(previousBill => {
    const nextBill = nextByKey.get(billKey(previousBill));
    return nextBill && normalizeMoney(nextBill.previousBalance) === 0 && normalizeMoney(nextBill.currentBalance) === 0 && normalizeMoney(nextBill.paidAmount) === 0;
  });
  const previousBalanceTotal = previouslyFunded.reduce((sum, bill) => sum + Math.max(normalizeMoney(bill.previousBalance), normalizeMoney(bill.currentBalance)), 0);
  const nextBalanceTotal = nextBills.reduce((sum, bill) => sum + Math.max(normalizeMoney(bill.previousBalance), normalizeMoney(bill.currentBalance)), 0);
  const removedBills = Math.max(0, previousBills.length - nextBills.length);
  const widespreadZeroing = zeroedBills.length >= Math.max(3, Math.ceil(previouslyFunded.length * 0.35));
  const balanceCollapse = previousBalanceTotal >= 1000 && nextBalanceTotal < previousBalanceTotal * 0.25;
  const significantRemoval = removedBills >= Math.max(2, Math.ceil(previousBills.length * 0.15));
  return widespreadZeroing || balanceCollapse || significantRemoval ? { zeroedBills, removedBills, previousBalanceTotal, nextBalanceTotal } : null;
}

function blockAdminBillDataLoss(risk, source) {
  const details = [];
  if (risk.zeroedBills.length) details.push(`${risk.zeroedBills.length} populated bills would be zeroed`);
  if (risk.removedBills) details.push(`${risk.removedBills} bills would be removed`);
  if (risk.previousBalanceTotal) details.push(`balances would fall from ${formatCurrency(risk.previousBalanceTotal)} to ${formatCurrency(risk.nextBalanceTotal)}`);
  billSyncAlertState = { clientId: activeClientId, createdAt: new Date().toISOString(), title: "Firebase data-loss protection blocked a bill wipe", text: `${source} was blocked because ${details.join(", ")}. No Admin bill data was replaced. Use Daily Backup Recovery to restore a trusted saved day if needed.`, entries: [], affectedBills: risk.zeroedBills.map(bill => bill.name || "Untitled bill") };
  supabaseStatus = "Firebase data-loss protection blocked a destructive bill update";
  updateDataStoreStatus();
  renderBillSyncAlert();
}

function getFirebaseValueByteSize(value) {
  return new TextEncoder().encode(JSON.stringify(value)).length;
}

function splitFirebaseArchiveValue(values) {
  if (!Array.isArray(values)) throw new Error("Firebase archive data is invalid; the main record was not changed.");
  const chunks = [];
  let chunk = [];
  for (const value of values) {
    const candidate = [...chunk, value];
    if (chunk.length && getFirebaseValueByteSize(candidate) > FIREBASE_ARCHIVE_CHUNK_MAX_BYTES) {
      chunks.push(chunk);
      chunk = [value];
    } else {
      chunk = candidate;
    }
    if (getFirebaseValueByteSize(chunk) > FIREBASE_ARCHIVE_CHUNK_MAX_BYTES) {
      throw new Error("A Firebase archive entry is too large to store safely; the main record was not changed.");
    }
  }
  if (chunk.length) chunks.push(chunk);
  return chunks;
}

function buildFirebaseSavePayload(updatedAt, sourceState = state) {
  const fullState = structuredClone(sourceState);
  const main = {
    id: getSupabaseStateId(), client_id: activeClientId, state: fullState,
    updated_by: state.currentUser || "", updated_at: updatedAt
  };
  if (activeClientId !== "admin") return { main, archiveDocuments: [] };

  const archiveVersion = `${updatedAt}:${DEVICE_SESSION_ID}`;
  const compactState = structuredClone(fullState);
  compactState.monthlyBudgets = Object.fromEntries(
    Object.entries(compactState.monthlyBudgets || {}).filter(([, entry]) => entry?.historicalImport !== "Budget-New.xlsx/Budget")
  );
  const archiveManifest = {};
  const archiveDocuments = [];
  FIREBASE_ARCHIVE_FIELDS.forEach(field => {
    const chunks = splitFirebaseArchiveValue(fullState[field] || []);
    delete compactState[field];
    archiveManifest[field] = { chunks: chunks.length, itemCount: fullState[field]?.length || 0 };
    chunks.forEach((values, index) => archiveDocuments.push({
      field, index, archive_version: archiveVersion, values
    }));
  });
  main.state = compactState;
  main.archive_version = archiveVersion;
  main.archive_manifest = archiveManifest;
  return { main, archiveDocuments };
}

async function repairFirebaseFromJsonBackup(pointId = "") {
  if (!activeClientId || !supabaseEnabled || !currentJsonBackupPayload) {
    alert("Choose a client and open its JSON backup first.");
    return;
  }
  const { points } = getJsonBackupComparisonSelection(currentJsonBackupPayload);
  const point = points.find(entry => entry.id === pointId);
  if (!point?.payload?.state || currentJsonBackupPayload.clientId !== activeClientId) {
    alert("The selected backup does not belong to this client or has no saved state.");
    return;
  }
  if (sharedSaveInFlight) {
    alert("Wait for the current save to finish before repairing Firebase.");
    return;
  }
  const stateId = getSupabaseStateId();
  const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId);
  let committed = false;
  try {
    const snapshot = await (supabaseClient.getDocFromServer || supabaseClient.getDoc)(docRef);
    if (!snapshot.exists() || !snapshot.data()?.state) throw new Error("No shared Firebase state was found.");
    const remote = snapshot.data();
    const remoteVersion = String(remote.updated_at || "");
    const remoteArchiveVersion = String(remote.archive_version || "");
    try {
      await hydrateFirebaseArchivedState(remote, stateId);
      throw new Error("The Firebase archive is complete now. Use Pull Latest From Firebase instead of replacing it from a backup.");
    } catch (archiveError) {
      if (!/Firebase (?:billSnapshots|billAuditLog|history) archive (?:is incomplete|count does not match)/.test(archiveError.message)) throw archiveError;
    }
    const backupState = initializeState(structuredClone(point.payload.state));
    if (!Array.isArray(backupState.tasks)) throw new Error("The backup is missing its task list.");
    const risk = assessAdminBillDataLoss(state, backupState);
    if (risk) throw new Error("The selected backup would remove or zero substantial bill data. Choose a different saved day.");
    const remoteRisk = assessAdminBillDataLoss(remote.state, backupState);
    if (remoteRisk) throw new Error("The selected backup would remove or zero substantial shared bill data. Choose a different saved day.");
    const backupTime = point.payload.savedAt ? formatDateTime(point.payload.savedAt) : point.label;
    const remoteTime = remoteVersion ? formatDateTime(remoteVersion) : "unknown";
    if (!confirm(`Repair shared Firebase from ${point.label}?\n\nBackup saved: ${backupTime}\nCurrent Firebase save: ${remoteTime}\n\nThis replaces the shared data for this client with the selected backup, including bills, tasks, and history. Other devices will see the restored data after refreshing. Keep your downloaded JSON recovery copy. Continue?`)) return;
    window.clearTimeout(supabaseSaveTimer);
    const payload = buildFirebaseSavePayload(new Date().toISOString(), backupState);
    await saveFirebaseArchiveDocuments(stateId, payload.archiveDocuments);
    await supabaseClient.runTransaction(supabaseClient.db, async transaction => {
      const latest = await transaction.get(docRef);
      const current = latest.exists() ? latest.data() : null;
      if (String(current?.updated_at || "") !== remoteVersion || String(current?.archive_version || "") !== remoteArchiveVersion) {
        throw new Error("Firebase changed during repair. Nothing was replaced; review the latest data and try again.");
      }
      transaction.set(docRef, payload.main);
    });
    committed = true;
    pendingLocalSharedSaveAt = "";
    try { localStorage.removeItem(`${getStorageKey()}:pending-save`); } catch { /* Browser cache may be unavailable. */ }
    remoteUpdatedAt = payload.main.updated_at;
    try { cacheRemoteUpdatedAt(payload.main.updated_at); } catch { /* Firebase save already succeeded. */ }
    applyRemoteSharedState(backupState, payload.main.updated_at);
    billSyncAlertState = null;
    renderBillSyncAlert();
    if (jsonBackupViewerDialog?.open) jsonBackupViewerDialog.close();
    alert(`Firebase was repaired from ${point.label}. Reload your other devices to receive the restored data.`);
  } catch (error) {
    alert(committed
      ? `Firebase was repaired, but the browser could not finish updating its local view. Keep your JSON backup and refresh this page.\n\n${error.message}`
      : `Firebase repair did not complete. Your browser data was not replaced.\n\n${error.message}`);
  }
}

async function saveFirebaseArchiveDocuments(stateId, archiveDocuments) {
  await Promise.all(archiveDocuments.map(archive => {
    const archiveRef = supabaseClient.doc(
      supabaseClient.db, SUPABASE_TABLE, stateId, FIREBASE_ARCHIVE_SUBCOLLECTION, `${archive.archive_version}-${archive.field}-${archive.index}`
    );
    return supabaseClient.setDoc(archiveRef, archive);
  }));
}

async function hydrateFirebaseArchivedState(data, stateId) {
  const compactState = data?.state;
  if (!data?.archive_version && !data?.archive_manifest) return compactState;
  if (!data?.archive_version || !data?.archive_manifest || typeof compactState !== "object") {
    throw new Error("Firebase archive metadata is incomplete; no local data was replaced.");
  }
  const hydratedState = structuredClone(compactState);
  for (const field of FIREBASE_ARCHIVE_FIELDS) {
    const manifest = data.archive_manifest[field];
    if (!manifest || !Number.isInteger(manifest.chunks) || manifest.chunks < 0 || !Number.isInteger(manifest.itemCount) || manifest.itemCount < 0) {
      throw new Error(`Firebase ${field} archive metadata is invalid; no local data was replaced.`);
    }
    const parts = await Promise.all(Array.from({ length: manifest.chunks }, async (_, index) => {
      const versionedRef = supabaseClient.doc(
        supabaseClient.db, SUPABASE_TABLE, stateId, FIREBASE_ARCHIVE_SUBCOLLECTION, `${data.archive_version}-${field}-${index}`
      );
      let snapshot = await supabaseClient.getDoc(versionedRef);
      // Archives written by older builds used a shared name for every version.
      if (!snapshot.exists()) {
        const legacyRef = supabaseClient.doc(
          supabaseClient.db, SUPABASE_TABLE, stateId, FIREBASE_ARCHIVE_SUBCOLLECTION, `${field}-${index}`
        );
        snapshot = await supabaseClient.getDoc(legacyRef);
      }
      const archive = snapshot.exists() ? snapshot.data() : null;
      if (!archive || archive.archive_version !== data.archive_version || !Array.isArray(archive.values)) {
        throw new Error(`Firebase ${field} archive is incomplete; no local data was replaced.`);
      }
      return archive.values;
    }));
    const values = parts.flat();
    if (values.length !== manifest.itemCount) {
      throw new Error(`Firebase ${field} archive count does not match; no local data was replaced.`);
    }
    hydratedState[field] = values;
  }
  if (stateId === ADMIN_SUPABASE_STATE_ID) {
    const manifestRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId, "budget_history", "manifest");
    const manifestSnapshot = await supabaseClient.getDoc(manifestRef);
    if (manifestSnapshot.exists()) {
      const manifest = manifestSnapshot.data() || {};
      if (!Array.isArray(manifest.years) || !manifest.version) {
        throw new Error("Admin budget history manifest is invalid; local data was preserved.");
      }
      const historyParts = await Promise.all(manifest.years.map(async year => {
        const ref = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId, "budget_history", String(year));
        const snapshot = await supabaseClient.getDoc(ref);
        const part = snapshot.exists() ? snapshot.data() : null;
        if (!part || part.version !== manifest.version || !part.months) {
          throw new Error("Admin budget history is incomplete; local data was preserved.");
        }
        return part.months;
      }));
      hydratedState.monthlyBudgets = { ...hydratedState.monthlyBudgets, ...Object.assign({}, ...historyParts) };
    }
  }
  return hydratedState;
}

function applyRemoteSharedState(remoteState, updatedAt = "") {
  const previousState = structuredClone(state);
  const publishUpdatedAttBank = isAdminClient() && !remoteState?.attCancellationBankUpdate20261024;
  const dataLossRisk = assessAdminBillDataLoss(previousState, remoteState);
  if (dataLossRisk) {
    blockAdminBillDataLoss(dataLossRisk, "Incoming Firebase update");
    return false;
  }
  const originalStateJson = JSON.stringify(remoteState);
  const normalizedState = structuredClone(remoteState);
  // Older builds did not include this collection in their load payload. Keep
  // a populated local collection rather than letting that older shape erase it.
  const localExpenditures = normalizeMonthlyExpendituresMap(previousState.monthlyExpenditures);
  if (!Object.prototype.hasOwnProperty.call(normalizedState, "monthlyExpenditures")
    && Object.values(localExpenditures).some(entries => entries.length)) {
    normalizedState.monthlyExpenditures = structuredClone(localExpenditures);
  }
  const preferredBillMonth = forceCurrentBillMonthOnNextRemoteApply
    ? defaultBillMonth()
    : (state.billMonth || "");
  if (forceCurrentBillMonthOnNextRemoteApply) {
    normalizedState.billMonth = defaultBillMonth();
  }
  applyDataMigrations(normalizedState);
  const normalizedStateJson = JSON.stringify(normalizedState);
  const selectedUserEmail = state.currentUser;
  applyingRemoteState = true;
  state = initializeState(normalizedState);
  forceCurrentBillMonthOnNextRemoteApply = false;
  if (selectedUserEmail) state.currentUser = selectedUserEmail;
  if (preferredBillMonth) {
    loadBudgetMonth(preferredBillMonth, { syncSnapshot: false });
  }
  const remoteAuditEntries = recordRemoteMonthlyBillSyncAuditEntries(previousState, state, updatedAt);
  const syncAlert = buildBillSyncAlert(remoteAuditEntries, updatedAt);
  if (syncAlert) {
    billSyncAlertState = syncAlert;
  } else if (billSyncAlertState?.kind === "save-conflict") {
    billSyncAlertState = null;
  }
  cacheRemoteUpdatedAt(updatedAt || state.lastSavedAt || "");
  const cached = !getStorageKey() || tryWriteLocalState(getStorageKey());
  supabaseStatus = `Firebase Firestore shared storage; live sync active for ${currentClientConfig()?.shortName || "client"}${updatedAt ? `; synced ${formatDateTime(updatedAt)}` : ""}${cached ? "" : "; browser cache full—save a JSON backup"}`;
  queueJsonBackupSave("remote sync");
  render();
  updateDataStoreStatus();
  renderBillSyncAlert();
  applyingRemoteState = false;
  if (publishUpdatedAttBank) saveState();
  return normalizedStateJson !== originalStateJson;
}

async function subscribeToSharedState() {
  if (!supabaseEnabled || !activeClientId || !getSupabaseStateId()) return;
  stopSharedStateSync();
  pendingLocalSharedSaveAt = localStorage.getItem(`${getStorageKey()}:pending-save`) || pendingLocalSharedSaveAt;
  const clientId = activeClientId;
  const stateId = getSupabaseStateId();
  const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId);
  sharedStateListenerId = `${clientId}:${stateId}`;
  supabaseStatus = `Firebase Firestore shared storage; connecting live sync for ${currentClientConfig()?.shortName || "client"}`;
  updateDataStoreStatus();

  await new Promise((resolve, reject) => {
    let settled = false;
    const settleResolve = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };
    const settleReject = error => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    };

    sharedStateUnsubscribe = supabaseClient.onSnapshot(
      docRef,
      { includeMetadataChanges: true },
      async snapshot => {
        if (sharedStateListenerId !== `${clientId}:${stateId}` || activeClientId !== clientId) {
          settleResolve();
          return;
        }

        try {
          // Cached/local snapshots are not a confirmed server baseline.
          if (snapshot.metadata?.fromCache || snapshot.metadata?.hasPendingWrites) return;
          if (!snapshot.exists()) {
            settleResolve();
            if (pendingLocalSharedSaveAt) await saveSharedStateNow();
            return;
          }
          const data = snapshot.data() || {};
          const remoteState = await hydrateFirebaseArchivedState(data, stateId);
          const updatedAt = data.updated_at || "";
          if (!remoteState || !Array.isArray(remoteState.tasks)) {
            throw new Error("Firebase data is incomplete; no local or remote data was replaced.");
          }
          // Never replace pending edits, regardless of device clock ordering.
          if (pendingLocalSharedSaveAt || sharedSaveInFlight) {
            settleResolve();
            if (isMobileAdminFirebaseClient()) {
              mobileAdminHourlyRefreshAt = 0;
              await checkHourlyMobileAdminRefresh();
            } else if (!sharedSaveInFlight) {
              await saveSharedStateNow();
            }
            return;
          }
          applyRemoteSharedState(remoteState, updatedAt);
          settleResolve();
          // Normalizing a view is not authorization to write it back on login.
        } catch (error) {
          supabaseStatus = `Firebase Firestore sync failed: ${error.message}`;
          updateDataStoreStatus();
          settleReject(error);
        }
      },
      error => {
        supabaseStatus = `Firebase Firestore listener failed: ${error.message}`;
        updateDataStoreStatus();
        settleReject(error);
      }
    );
  });

  const refreshDocRef = supabaseClient.doc(supabaseClient.db, FIREBASE_REFRESH_SIGNAL_TABLE, stateId);
  refreshSignalListenerId = `${clientId}:${stateId}`;
  refreshSignalUnsubscribe = supabaseClient.onSnapshot(
    refreshDocRef,
    snapshot => {
      if (refreshSignalListenerId !== `${clientId}:${stateId}` || activeClientId !== clientId || !snapshot.exists()) {
        return;
      }
      const data = snapshot.data() || {};
      const requestedAt = String(data.requested_at || "");
      const requestedBySession = String(data.session_id || "");
      if (!requestedAt) return;
      if (!lastSeenRefreshSignalAt) {
        lastSeenRefreshSignalAt = requestedAt;
        return;
      }
      if (requestedAt === lastSeenRefreshSignalAt) return;
      lastSeenRefreshSignalAt = requestedAt;
      if (requestedBySession === DEVICE_SESSION_ID) return;
      supabaseStatus = `Firebase Firestore shared storage; remote refresh requested for ${currentClientConfig()?.shortName || "client"}; reloading`;
      updateDataStoreStatus();
      if (pendingLocalSharedSaveAt || sharedSaveInFlight) return;
      window.setTimeout(() => {
        if (pendingLocalSharedSaveAt || sharedSaveInFlight) return;
        const url = new URL(window.location.href);
        url.searchParams.set("refresh", Date.now().toString());
        window.location.href = url.toString();
      }, 150);
    },
    error => {
      supabaseStatus = `Firebase Firestore refresh signal failed: ${error.message}`;
      updateDataStoreStatus();
    }
  );
}

async function pullLatestSharedState(options = {}) {
  if (!supabaseEnabled || !activeClientId || !getSupabaseStateId()) {
    throw new Error("Choose a client with Firebase sync active first.");
  }

  if (sharedSaveInFlight) await sharedSaveInFlight;
  const pendingAtStart = pendingLocalSharedSaveAt;
  if (pendingAtStart) {
    if (!options.automaticMobileAdmin && !confirm("This device has pending edits. Save a recovery copy on this device and download it before loading Firebase's version?")) {
      throw new Error("Refresh cancelled; pending edits are unchanged.");
    }
    const recovery = JSON.stringify({ clientId: activeClientId, savedAt: new Date().toISOString(), state }, null, 2);
    try { localStorage.setItem(`${getStorageKey()}:recovery:${Date.now()}`, recovery); }
    catch (error) {
      if (!isStorageQuotaError(error)) throw error;
      localCacheWriteFailed = true;
      if (options.automaticMobileAdmin) {
        await saveMobileAdminRecoveryToIndexedDb(recovery);
      }
      // The downloaded file is the recovery copy when browser storage is full.
    }
    if (!options.automaticMobileAdmin) {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([recovery], { type: "application/json" }));
      link.download = `${activeClientId}-pending-edits-${Date.now()}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }
  }
  window.clearTimeout(supabaseSaveTimer);
  const clientId = activeClientId;
  const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId());
  const snapshot = await (supabaseClient.getDocFromServer || supabaseClient.getDoc)(docRef);
  if (!snapshot.exists() || !snapshot.data()?.state) {
    throw new Error("No shared Firebase state was found for this client.");
  }

  const data = snapshot.data() || {};
  if (activeClientId !== clientId || pendingLocalSharedSaveAt !== pendingAtStart) {
    throw new Error("New edits or a client change occurred during refresh; nothing was replaced.");
  }
  const remoteState = await hydrateFirebaseArchivedState(data, getSupabaseStateId());
  if (!Array.isArray(remoteState?.tasks)) throw new Error("Firebase data is incomplete; nothing was replaced.");
  const risk = assessAdminBillDataLoss(state, remoteState);
  if (risk) {
    blockAdminBillDataLoss(risk, "Manual Firebase refresh");
    throw new Error("Refresh blocked by data-loss protection; pending edits are unchanged.");
  }
  applyRemoteSharedState(remoteState, data.updated_at || "");
  if (remoteUpdatedAt !== (data.updated_at || "")) {
    throw new Error("Firebase bills were not applied; pending edits were preserved.");
  }
  pendingLocalSharedSaveAt = "";
  localStorage.removeItem(`${getStorageKey()}:pending-save`);
  return data.updated_at || "";
}

function saveMobileAdminRecoveryToIndexedDb(recovery) {
  if (!window.indexedDB) return Promise.reject(new Error("Pending edits could not be backed up on this device"));
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("admin-mobile-recovery", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("copies");
    request.onerror = () => reject(new Error("Pending edits could not be backed up on this device"));
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction("copies", "readwrite");
      transaction.objectStore("copies").put(recovery, `${activeClientId}:${Date.now()}`);
      transaction.oncomplete = () => { db.close(); resolve(); };
      transaction.onerror = () => { db.close(); reject(new Error("Pending edits could not be backed up on this device")); };
    };
  });
}

async function requestRemoteClientRefresh() {
  if (isMobileAdminFirebaseClient()) {
    mobileAdminHourlyRefreshAt = 0;
    await checkHourlyMobileAdminRefresh();
    return;
  }
  if (!supabaseEnabled || !activeClientId || !getSupabaseStateId()) {
    alert("Choose a client with Firebase sync active first.");
    return;
  }
  try {
    const loadedAt = await pullLatestSharedState();
    const requestedAt = new Date().toISOString();
    const refreshDocRef = supabaseClient.doc(
      supabaseClient.db,
      FIREBASE_REFRESH_SIGNAL_TABLE,
      getSupabaseStateId()
    );
    await supabaseClient.setDoc(
      refreshDocRef,
      {
        id: getSupabaseStateId(),
        client_id: activeClientId,
        requested_at: requestedAt,
        requested_by: state.currentUser || "",
        requested_by_name: getAllowedUserByEmail(state.currentUser || "")?.name || "",
        session_id: DEVICE_SESSION_ID
      },
      { merge: true }
    );
    lastSeenRefreshSignalAt = requestedAt;
    supabaseStatus = `Firebase Firestore shared storage; latest version loaded for ${currentClientConfig()?.shortName || "client"}${loadedAt ? `; synced ${formatDateTime(loadedAt)}` : ""}`;
    updateDataStoreStatus();
    alert(`Loaded the latest Firebase version for ${currentClientConfig()?.shortName || "this client"}. Other open devices were asked to refresh.`);
  } catch (error) {
    supabaseStatus = `Firebase Firestore refresh request failed: ${error.message}`;
    updateDataStoreStatus();
    const archiveProblem = /Firebase (?:billSnapshots|billAuditLog|history) archive (?:is incomplete|count does not match)/.test(error.message);
    alert(archiveProblem
      ? `The shared Firebase archive is incomplete, so this device kept its local data. If the Admin backup shown on this screen contains the data you want to keep, click Repair Firebase from Admin Backup and confirm the version shown.\n\nDetails: ${error.message}`
      : `Could not load the latest Firebase data: ${error.message}`);
  }
}

function queueSharedStateSave() {
  if (!supabaseEnabled || applyingRemoteState || !activeClientId || !getSupabaseStateId()) return;
  pendingLocalSharedSaveAt = state.lastSavedAt || new Date().toISOString();
  window.clearTimeout(supabaseSaveTimer);
  supabaseSaveTimer = window.setTimeout(() => {
    saveSharedStateNow().catch(error => {
      supabaseStatus = `Firebase Firestore save failed: ${error.message}`;
      updateDataStoreStatus();
    });
  }, SUPABASE_SAVE_DELAY_MS);
}

function showSharedSaveConflict() {
  billSyncAlertState = {
    kind: "save-conflict", clientId: activeClientId,
    createdAt: new Date().toISOString(),
    title: "Firebase save blocked to prevent overwrite",
    text: "Another saved version conflicts with pending edits on this device. Your edits remain saved locally; Firebase was not overwritten. Review Bill Audit, then use Pull Latest From Firebase below. It offers a recovery download before replacing pending edits.",
    entries: [], affectedBills: []
  };
  renderBillSyncAlert();
}

async function saveSharedStateNow() {
  if (!supabaseEnabled || !activeClientId || !getSupabaseStateId() || !pendingLocalSharedSaveAt) return;
  if (sharedSaveInFlight) {
    await sharedSaveInFlight;
    return saveSharedStateNow();
  }
  const clientId = activeClientId;
  const storageKey = getStorageKey();
  const baseline = remoteUpdatedAt || "";
  const pendingVersion = pendingLocalSharedSaveAt;
  const payload = buildFirebaseSavePayload(new Date().toISOString());
  const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, payload.main.id);
  sharedSaveInFlight = (async () => {
    try {
      // Archive documents are written before the main document references them.
      // A failed archive write leaves the prior complete version untouched.
      await saveFirebaseArchiveDocuments(payload.main.id, payload.archiveDocuments);
      await supabaseClient.runTransaction(supabaseClient.db, async transaction => {
        const snapshot = await transaction.get(docRef);
        const live = snapshot.exists() ? snapshot.data() : null;
        if (String(live?.updated_at || "") !== baseline) {
          const error = new Error("The shared version changed; pending edits were preserved locally.");
          error.code = "local/save-conflict";
          throw error;
        }
        const risk = assessAdminBillDataLoss(live?.state, payload.main.state);
        if (risk) {
          const error = new Error("Firebase data-loss protection blocked a destructive Admin bill save.");
          error.dataLossRisk = risk;
          throw error;
        }
        // Replace the main record so the old embedded history is removed after
        // its complete archive version is available.
        transaction.set(docRef, payload.main);
      });
      if (activeClientId !== clientId) return;
      cacheRemoteUpdatedAt(payload.main.updated_at);
      if (pendingLocalSharedSaveAt === pendingVersion) {
        pendingLocalSharedSaveAt = "";
        localStorage.removeItem(`${storageKey}:pending-save`);
      }
      if (billSyncAlertState?.kind === "save-conflict") {
        billSyncAlertState = null;
        renderBillSyncAlert();
      }
      supabaseStatus = `Firebase Firestore shared storage; saved ${formatDateTime(payload.main.updated_at)}`;
      updateDataStoreStatus();
    } catch (error) {
      if (activeClientId === clientId) {
        if (error.code === "local/save-conflict") showSharedSaveConflict();
        if (error.dataLossRisk) blockAdminBillDataLoss(error.dataLossRisk, "Local Firebase save");
        supabaseStatus = `Firebase Firestore save failed: ${error.message}`;
        updateDataStoreStatus();
      }
      throw error;
    }
  })();
  try { await sharedSaveInFlight; }
  finally { sharedSaveInFlight = null; }
}

async function updateSyncStatus() {
  const localBuildStatus = document.querySelector("#localBuildStatus");
  const syncStatus = document.querySelector("#syncStatus");
  if (localBuildStatus) localBuildStatus.textContent = `${BUILD_INFO.label}: ${formatDateTime(BUILD_INFO.builtAt)}`;
  updateDataStoreStatus();

  try {
    const response = await fetch(`${GITHUB_COMMIT_API}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const data = await response.json();
    const remoteSha = data.sha ? data.sha.slice(0, 7) : "unknown";
    const remoteDate = data.commit?.committer?.date || data.commit?.author?.date;
    syncStatus.textContent = `${remoteSha} pushed ${formatDateTime(remoteDate)}`;
    syncStatus.className = "sync-ok";
  } catch (error) {
    syncStatus.textContent = `Could not verify GitHub push timestamp: ${error.message}`;
    syncStatus.className = "sync-warn";
  }
}

function updateDataStoreStatus() {
  const dataStoreStatus = document.querySelector("#dataStoreStatus");
  const dataStoreDetails = document.querySelector("#dataStoreDetails");
  document.querySelectorAll(".admin-json-transfer").forEach(row => { row.hidden = !isAdminClient(); });
  updateJsonBackupLocation();
  if (pullLatestSyncAlertBtn) pullLatestSyncAlertBtn.disabled = !activeClientId || !supabaseEnabled;
  const syncAdminBillsBtn = document.querySelector("#syncAdminBillsBtn");
  if (syncAdminBillsBtn) syncAdminBillsBtn.disabled = !supabaseEnabled;
  const adminBillsSyncStatus = document.querySelector("#adminBillsSyncStatus");
  const mobileBillsSyncStatus = document.querySelector("#mobileBillSyncStatus");
  const syncMessage = !supabaseEnabled
    ? "Shared data unavailable; showing this device's saved copy"
    : /failed|blocked|error/i.test(supabaseStatus)
      ? `This device may show older bills. ${supabaseStatus}. Tap Sync latest to retry.`
      : remoteUpdatedAt
        ? `Latest known shared save: ${formatDateTime(remoteUpdatedAt)}`
        : "Waiting for shared data";
  for (const status of [adminBillsSyncStatus, mobileBillsSyncStatus]) {
    if (!status) continue;
    status.hidden = !isAdminClient();
    if (isAdminClient()) status.textContent = syncMessage;
  }
  const fallbackLabel = window.location.protocol === "file:"
    ? "local file browser storage"
    : `${window.location.hostname} browser storage`;
  const jsonBackupStatus = getJsonBackupStatusText();
  if (
    !supabaseEnabled &&
    supabaseStatus === "Checking Firebase Firestore availability" &&
    supabaseInitStartedAt &&
    Date.now() - supabaseInitStartedAt > 3000
  ) {
    finalizeSupabaseInitStatusIfPending();
  }
  if (!activeClientId) {
    const fullStatus = supabaseEnabled
      ? "Firebase Firestore ready; choose a client to load shared data"
      : supabaseStatus === "Checking Firebase Firestore availability"
        ? `${fallbackLabel}; ${supabaseStatus}; ${getFirebaseDebugStatus()}`
        : `${fallbackLabel}; ${supabaseStatus}`;
    dataStoreStatus.textContent = supabaseEnabled ? "Firebase ready; choose a client" : "Shared data unavailable";
    if (dataStoreDetails) dataStoreDetails.textContent = fullStatus;
    return;
  }
  const locationLabel = supabaseEnabled
    ? `${supabaseStatus}; local cache standby`
    : `${fallbackLabel}; ${supabaseStatus}`;
  const debugSuffix = !supabaseEnabled && supabaseStatus === "Checking Firebase Firestore availability"
    ? `; ${getFirebaseDebugStatus()}`
    : "";
  const backupSuffix = jsonBackupStatus ? `; ${jsonBackupStatus}` : "";
  const fullStatus = `${locationLabel}${debugSuffix}; local backup ${formatDateTime(state.lastSavedAt)}${backupSuffix}${localCacheWriteFailed ? "; browser cache full—save a JSON backup" : ""}`;
  const needsAttention = /failed|blocked|error/i.test(supabaseStatus) || localCacheWriteFailed;
  const backupNeedsAccess = /backup access required|save failed/i.test(jsonBackupStatus);
  dataStoreStatus.textContent = needsAttention
    ? `${localCacheWriteFailed ? "Browser cache full; save a JSON backup" : "Firebase sync needs attention; local edits are preserved"}${backupNeedsAccess ? "; backup file needs access" : ""}`
    : supabaseEnabled
      ? `Firebase connected${backupNeedsAccess ? "; backup file needs access" : ""}`
      : "Shared data unavailable; showing this device's copy";
  if (dataStoreDetails) dataStoreDetails.textContent = fullStatus;
}

function updateClientChrome() {
  const client = currentClientConfig();
  const dataManagementPanel = document.querySelector(".data-management-panel");
  if (dataManagementPanel) dataManagementPanel.hidden = client?.id !== "admin";
  if (clientSwitchBtn) clientSwitchBtn.textContent = client ? `Client: ${client.shortName}` : "Choose Client";
  if (topClientSwitchBtn) topClientSwitchBtn.hidden = true;
  if (topClientSelect) topClientSelect.value = client?.id || "";
  if (topClientPin) {
    const needsPin = topClientSelectionNeedsAccessPin();
    if (topClientPinWrapInline) topClientPinWrapInline.hidden = !needsPin;
    topClientPin.hidden = !needsPin;
    if (topClientPin.hidden) topClientPin.value = "";
  }
  if (userSelect) {
    userSelect.disabled = !client;
    if (userSelect.options.length) {
      userSelect.options[0].textContent = client ? "Select account..." : "Choose client first...";
    }
  }
  if (pullLatestDevicesBtn) {
    pullLatestDevicesBtn.disabled = !client || !supabaseEnabled;
    pullLatestDevicesBtn.title = client && supabaseEnabled
      ? `Tell other open ${client.shortName} dashboards to reload the latest shared data`
      : "Choose a client with Firebase sync active first";
  }
  if (chooseJsonBackupBtn) {
    chooseJsonBackupBtn.disabled = !client;
    chooseJsonBackupBtn.title = client
      ? `Step 1: Choose or create a JSON backup file for ${client.shortName} on this device. Then click Save Backup JSON. Do this once per device or browser site.`
      : "Choose a client first";
  }
  if (saveJsonBackupBtn) {
    saveJsonBackupBtn.disabled = !client || !jsonBackupHandle;
    saveJsonBackupBtn.title = client
      ? jsonBackupHandle
        ? `Step 2: Save a fresh JSON backup for ${client.shortName}. If asked, grant file access and confirm the save before pulling Firebase data.`
        : `Step 1: Choose a JSON backup file for ${client.shortName}; then use Step 2 to save it.`
      : "Choose a client first";
  }
  if (validateJsonBackupBtn) {
    validateJsonBackupBtn.disabled = !client;
    validateJsonBackupBtn.title = client
      ? jsonBackupHandle
        ? `Compare the configured JSON backup with current ${client.shortName} data. Choose and save the backup first; this check changes no data.`
        : `Choose and save a JSON backup for ${client.shortName} before validating it.`
      : "Choose a client first";
  }
  if (viewJsonBackupBtn) {
    viewJsonBackupBtn.disabled = !client;
    viewJsonBackupBtn.title = client
      ? jsonBackupHandle
        ? `Inspect the configured JSON backup for ${client.shortName}. Viewing does not restore or replace data.`
        : `Choose a JSON backup file for ${client.shortName} first; viewing does not change data.`
      : "Choose a client first";
  }
  if (viewBillAuditBtn) {
    viewBillAuditBtn.disabled = !client;
    viewBillAuditBtn.title = client
      ? `Step 3: Review recent ${client.shortName} bill changes and identify pending edits to keep. This does not modify data.`
      : "Choose a client first";
  }
  if (restoreBillSnapshotBtn) {
    restoreBillSnapshotBtn.disabled = !client;
    restoreBillSnapshotBtn.title = client
      ? `Open ${client.shortName} monthly bill snapshots. Save a JSON backup, review the snapshot, then confirm before restoring bill values.`
      : "Choose a client first";
  }
  if (currentUserContent && toggleCurrentUserBtn) {
    currentUserContent.hidden = currentUserCollapsed;
    toggleCurrentUserBtn.textContent = currentUserCollapsed ? "Show" : "Hide";
    toggleCurrentUserBtn.setAttribute("aria-expanded", String(!currentUserCollapsed));
    toggleCurrentUserBtn.setAttribute("aria-label", `${currentUserCollapsed ? "Show" : "Hide"} Current user`);
  }
  if (appTitle) appTitle.textContent = client ? client.title : "3G Tracking and Notifications";
  if (appLede) appLede.textContent = client
    ? client.lede
    : "Choose a client to load their separate dashboard, notes, reports, and saved history.";
  if (appEyebrow) appEyebrow.textContent = client ? `Client workspace: ${client.fullName}` : "Multi-client tracking workspace";
  document.title = client ? client.browserTitle : "Budget & Notifications";
  if (processGuideBtn) processGuideBtn.hidden = !client?.supportsReports;
  if (urgencyReportBtn) urgencyReportBtn.hidden = !client?.supportsReports;
  if (patrickChangeReportBtn) patrickChangeReportBtn.hidden = !client?.supportsReports;
  if (htmlEmailDashboardReportBtn) htmlEmailDashboardReportBtn.hidden = !client?.supportsReports;
  if (toggleLifeAdminBtn) toggleLifeAdminBtn.hidden = !client?.supportsLifeAdmin;
  if (momMedicationRefillBtn) momMedicationRefillBtn.hidden = !canAccessMomMedicationRefill();
}

function captureMonthlyBillEditorFocus() {
  const activeElement = document.activeElement;
  if (!(activeElement instanceof HTMLInputElement)
    && !(activeElement instanceof HTMLTextAreaElement)
    && !(activeElement instanceof HTMLSelectElement)) {
    return null;
  }

  const row = activeElement.closest(".budget-bill-item[data-bill-id]");
  if (!row) return null;
  const selector = MONTHLY_BILL_EDITOR_SELECTORS.find(candidate => activeElement.matches(candidate));
  if (!selector) return null;

  return {
    billId: row.dataset.billId,
    selector,
    selectionStart: typeof activeElement.selectionStart === "number" ? activeElement.selectionStart : null,
    selectionEnd: typeof activeElement.selectionEnd === "number" ? activeElement.selectionEnd : null
  };
}

function restoreMonthlyBillEditorFocus(snapshot) {
  if (!snapshot?.billId || !snapshot.selector) return;
  const row = [...document.querySelectorAll(".budget-bill-item[data-bill-id]")]
    .find(item => item.dataset.billId === snapshot.billId);
  const field = row?.querySelector(snapshot.selector);
  if (!field || field.disabled || field.readOnly) return;

  try {
    field.focus({ preventScroll: true });
  } catch {
    // Older mobile browsers may not support the focus options object.
    field.focus();
  }
  if (snapshot.selectionStart !== null
    && snapshot.selectionEnd !== null
    && typeof field.setSelectionRange === "function") {
    const maxPosition = field.value.length;
    field.setSelectionRange(
      Math.min(snapshot.selectionStart, maxPosition),
      Math.min(snapshot.selectionEnd, maxPosition)
    );
  }
}

function render() {
  // Firestore can trigger a full render while a bill field is being edited.
  // Restore the same editor so typing never jumps to the top of the bill panel.
  const billEditorFocus = captureMonthlyBillEditorFocus();
  updateClientChrome();
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const priority = priorityFilter.value;
  const category = categoryFilter.value;

  const filtered = state.tasks.filter(task => {
    const haystack = buildTaskSearchText(task);
    const matchesView = taskViewMode === "done"
      ? isClosedTask(task)
      : taskViewMode === "all"
        ? true
        : !isClosedTask(task);
    return (!query || haystack.includes(query))
      && matchesView
      && (status === "all" || task.status === status)
      && (priority === "all" || task.priority === priority)
      && (category === "all" || (task.category || "N/A") === category);
  });

  taskList.innerHTML = "";
  if (filtered.length) {
    renderTaskGroups(filtered);
  } else {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = taskViewMode === "done"
      ? "No done or on-hold items match the current filters."
      : taskViewMode === "all"
        ? "No items match the current filters."
        : "No active items match the current filters.";
    taskList.appendChild(empty);
  }
  updateProgress();
  renderTaskViewControls();
  renderBills();
  renderLifeAdminNotes();
  renderWorkSchedule();
  renderMomMedicationRefill();
  renderPatrickWatch();
  renderPanelVisibility();
  updateMobileDashboardNavigation();
  renderRunningNotes();
  syncTopTodoPopoutState();
  // Keep the selected editor visible. Mom's medication is in the protected Admin account.
  userSelect.value = state.currentUser || "";
  updateTaskLabelControls();
  renderBillSyncAlert();
  restoreMonthlyBillEditorFocus(billEditorFocus);
}

function formatScheduleDate(value) {
  if (!value) return "Not set";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function renderWorkSchedule() {
  if (!workSchedulePanel) return;
  const canShow = activeClientId === "patrick";
  workSchedulePanel.hidden = !canShow;
  if (!canShow) return;

  setPanelCollapsed(
    workSchedulePanel,
    workScheduleContent,
    toggleWorkScheduleBtn,
    Boolean(state.hiddenPanels.workSchedule),
    "Weekly Work Schedule"
  );

  const schedules = normalizeWorkSchedules(state.workSchedules);
  state.workSchedules = schedules;
  const currentWeek = currentWorkWeekStart();
  const currentSchedule = schedules.find(item => item.weekStart === currentWeek);
  const hoursChangeBanner = document.querySelector("#workScheduleHoursChangeBanner");
  if (hoursChangeBanner) {
    const change = currentSchedule?.hoursChange;
    hoursChangeBanner.hidden = !change?.changedAt;
    if (change?.changedAt) {
      const dayText = change.changedDays.length ? ` Changed: ${change.changedDays.join(", ")}.` : "";
      hoursChangeBanner.textContent = `Hours changed for the current week (${formatScheduleDate(currentWeek)}): ${change.beforeTotal} → ${change.afterTotal} scheduled hours.${dayText}`;
    }
  }
  workScheduleSelect.innerHTML = "";
  schedules.forEach(schedule => {
    const option = document.createElement("option");
    option.value = schedule.id;
    option.textContent = `Week of ${formatScheduleDate(schedule.weekStart)}`;
    workScheduleSelect.appendChild(option);
  });
  if (!schedules.length) {
    workScheduleRows.innerHTML = '<tr><td colspan="4">No work schedule has been entered.</td></tr>';
    workScheduleTotal.textContent = "0";
    workScheduleSummary.textContent = "Select New Week to add the current work schedule.";
    if (workSchedulePrevBtn) workSchedulePrevBtn.disabled = true;
    if (workScheduleNextBtn) workScheduleNextBtn.disabled = true;
    return;
  }

  const selectedId = workScheduleSelect.dataset.selectedId;
  const schedule = schedules.find(item => item.id === selectedId)
    || schedules.find(item => item.weekStart === currentWeek)
    || schedules[0];
  const scheduleIndex = schedules.findIndex(item => item.id === schedule.id);
  workScheduleSelect.value = schedule.id;
  workScheduleSelect.dataset.selectedId = schedule.id;
  if (workSchedulePrevBtn) workSchedulePrevBtn.disabled = scheduleIndex >= schedules.length - 1;
  if (workScheduleNextBtn) workScheduleNextBtn.disabled = false;
  workScheduleRows.innerHTML = schedule.entries.map(entry => `
    <tr><th scope="row" data-label="Day">${escapeHtml(entry.day)}</th><td data-label="Date">${escapeHtml(formatScheduleDate(entry.date))}</td><td data-label="Shift">${escapeHtml(entry.shift || "Off")}</td><td data-label="Hours">${Number(entry.hours) || 0}</td></tr>
  `).join("");
  const total = schedule.entries.reduce((sum, entry) => sum + (Number(entry.hours) || 0), 0);
  workScheduleTotal.textContent = String(total);
  workScheduleSummary.textContent = `Received ${formatScheduleDate(schedule.receivedOn)} · ${total} scheduled hours`;
}

function renderMomMedicationRefill() {
  if (!momMedicationPanel) return;
  const canShow = canAccessMomMedicationRefill();
  momMedicationPanel.hidden = !canShow;
  if (!canShow) return;

  if (!state.momMedicationRefill) return;
  state.momMedicationRefill = normalizeMomMedicationRefill(state.momMedicationRefill);
  const plan = state.momMedicationRefill;
  const nextRefill = nextMomMedicationRefillDate(plan);
  const reminderDate = nextRefill ? addDaysToIsoDate(nextRefill, -1) : "";

  setPanelCollapsed(
    momMedicationPanel,
    momMedicationContent,
    toggleMomMedicationBtn,
    Boolean(state.hiddenPanels.momMedication),
    "Mom's IDeerFit Refill Tracker"
  );
  if (momMedicationLastRefill) momMedicationLastRefill.value = plan.lastRefillDate || "";
  if (momMedicationFrequencyDays) momMedicationFrequencyDays.value = String(plan.frequencyDays || 14);
  if (momMedicationNextRefill) momMedicationNextRefill.textContent = nextRefill ? formatScheduleDate(nextRefill) : "Not set";
  if (momMedicationReminderDate) momMedicationReminderDate.textContent = reminderDate ? formatScheduleDate(reminderDate) : "Not set";
  if (!momMedicationRows) return;

  momMedicationRows.innerHTML = plan.medications.map(medication => `
    <tr data-mom-medication-id="${escapeAttribute(medication.id)}">
      <td><input data-mom-medication-field="medication" value="${escapeAttribute(medication.medication)}" aria-label="Medication"></td>
      <td><input data-mom-medication-field="dosage" value="${escapeAttribute(medication.dosage)}" aria-label="Dosage"></td>
      <td><input data-mom-medication-field="frequency" value="${escapeAttribute(medication.frequency)}" aria-label="Frequency"></td>
      <td><input data-mom-medication-field="timeOfDay" value="${escapeAttribute(medication.timeOfDay)}" aria-label="Time of day"></td>
      <td><input data-mom-medication-field="condition" value="${escapeAttribute(medication.condition)}" aria-label="Condition treated"></td>
      <td><input data-mom-medication-field="prescriber" value="${escapeAttribute(medication.prescriber)}" aria-label="Prescriber"></td>
      <td><textarea data-mom-medication-field="notes" rows="1" aria-label="Notes">${escapeHtml(medication.notes)}</textarea></td>
      <td><button type="button" class="ghost" data-mom-medication-action="remove">Remove</button></td>
    </tr>
  `).join("");
}

function getSelectedWorkSchedule() {
  const schedules = normalizeWorkSchedules(state.workSchedules);
  const selectedId = workScheduleSelect?.dataset.selectedId;
  return schedules.find(schedule => schedule.id === selectedId) || schedules[0] || null;
}

function selectAdjacentWorkSchedule(offset) {
  const schedules = normalizeWorkSchedules(state.workSchedules);
  const selected = getSelectedWorkSchedule();
  const index = schedules.findIndex(schedule => schedule.id === selected?.id);
  const target = schedules[index + offset];
  if (!target && offset < 0 && selected) {
    const nextWeekStart = scheduleDateForOffset(selected.weekStart, 7);
    const nextSchedule = buildWorkScheduleFromPrevious(nextWeekStart, selected);
    state.workSchedules = normalizeWorkSchedules([...schedules, nextSchedule]);
    workScheduleSelect.dataset.selectedId = nextSchedule.id;
    recordHistoryEntry({ itemType: "workSchedule", itemId: nextSchedule.id, title: "Weekly Work Schedule", summary: `New work week created for ${nextWeekStart}`, status: "Updated", percent: 0 });
    saveState();
    renderWorkSchedule();
    return;
  }
  if (!target || !workScheduleSelect) return;
  workScheduleSelect.dataset.selectedId = target.id;
  renderWorkSchedule();
}

function scheduleDateForOffset(weekStart, offset) {
  const date = new Date(`${weekStart}T12:00:00`);
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

function getShiftWorkingHours(shift) {
  const value = String(shift || "").trim();
  if (!value || /^off\b/i.test(value)) return 0;

  // Supports entries such as "10:00 AM - 4:00 PM" and "7 AM-2:30 PM".
  const match = value.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*[-–]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (!match) return null;

  const toMinutes = (hours, minutes, meridiem) => {
    let hour = Number(hours) % 12;
    if (String(meridiem).toLowerCase() === "pm") hour += 12;
    return hour * 60 + (Number(minutes) || 0);
  };
  const start = toMinutes(match[1], match[2], match[3]);
  let end = toMinutes(match[4], match[5], match[6]);
  if (end < start) end += 24 * 60;
  return Math.round(((end - start) / 60) * 100) / 100;
}

function renderWorkScheduleEntryRows(weekStart, entries = []) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  workScheduleEntryRows.innerHTML = days.map((day, index) => {
    const entry = entries[index] || {};
    return `<div class="work-schedule-entry-row">
      <label>${day}<input class="work-schedule-date" type="date" value="${escapeAttribute(entry.date || scheduleDateForOffset(weekStart, index))}" readonly></label>
      <label>Shift / working hours<input class="work-schedule-shift" value="${escapeAttribute(entry.shift || "Off")}" placeholder="Off or 10:00 AM - 4:00 PM" aria-describedby="workScheduleShiftHelp"></label>
      <label>Hours<input class="work-schedule-hours" type="number" min="0" step="0.25" value="${Number(entry.hours) || 0}"></label>
    </div>`;
  }).join("");
}

function openWorkScheduleDialog({ createNext = false } = {}) {
  if (activeClientId !== "patrick") return;
  const current = getSelectedWorkSchedule();
  const sunday = createNext && current?.weekStart
    ? scheduleDateForOffset(current.weekStart, 7)
    : current?.weekStart || new Date().toISOString().slice(0, 10);
  const entryTemplate = createNext
    ? (current?.entries || []).map(entry => ({ ...entry, date: "" }))
    : current?.entries || [];
  workScheduleWeekStart.value = sunday;
  workScheduleReceivedOn.value = createNext ? scheduleDateForOffset(sunday, 4) : current?.receivedOn || scheduleDateForOffset(sunday, 4);
  renderWorkScheduleEntryRows(sunday, entryTemplate);
  if (typeof workScheduleDialog.showModal === "function") workScheduleDialog.showModal();
}

function closeWorkScheduleDialog() {
  if (workScheduleDialog?.open) workScheduleDialog.close();
}

function buildTaskSearchText(task) {
  const base = Object.values(task || {}).join(" ").toLowerCase();
  if (isTopTodoListTask(task)) {
    const todos = normalizeTodoListItems(task.todoItems)
      .map(item => `${item.title} ${item.status} ${item.createdAt} ${item.closedAt} ${item.notes}`)
      .join(" ")
      .toLowerCase();
    return `${base} ${todos}`.trim();
  }
  if (!isDailyProjectManagerTask(task)) return base;
  const checklist = normalizeDailyChecklist(task.dailyChecklist)
    .map(item => `${item.title} ${item.taskDate} ${item.status} ${item.notes}`)
    .join(" ")
    .toLowerCase();
  return `${base} ${checklist}`.trim();
}

function renderPatrickWatch() {
  const isDeric = state.currentUser === DERIC_EMAIL && dericPinValidatedForSession;
  const canShowPatrickWatch = isPatrickClient() && isDeric;
  patrickWatchPanel.hidden = !canShowPatrickWatch;
  if (!canShowPatrickWatch) return;

  setPanelCollapsed(
    patrickWatchPanel,
    patrickWatchContent,
    togglePatrickWatchBtn,
    state.hiddenPanels.patrickWatch,
    "Client Change Watch"
  );

  const patrickEntries = state.history
    .filter(entry => entry.userEmail === "patrick.glanville@gmail.com")
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));

  const todayEntries = patrickEntries.filter(entry => isEasternDateToday(entry.createdAt));
  const openEntries = patrickEntries.filter(entry => !isPatrickEntryClosed(entry));
  const closedEntries = patrickEntries.filter(isPatrickEntryClosed);
  const currentView = patrickWatchState.view || "open";
  const visibleEntries = currentView === "closed"
    ? closedEntries
    : currentView === "all"
      ? patrickEntries
      : openEntries;

  patrickTodayCount.textContent = String(todayEntries.length);
  patrickPendingCount.textContent = String(openEntries.length);
  patrickClosedCount.textContent = String(closedEntries.length);
  patrickViewOpenBtn.classList.toggle("is-active", currentView === "open");
  patrickViewClosedBtn.classList.toggle("is-active", currentView === "closed");
  patrickViewAllBtn.classList.toggle("is-active", currentView === "all");

  patrickWatchList.innerHTML = "";
  if (!patrickEntries.length) {
    patrickWatchList.textContent = "No client updates have been recorded yet.";
    return;
  }

  if (!visibleEntries.length) {
    patrickWatchList.textContent = currentView === "closed"
      ? "No closed client changes yet."
      : currentView === "all"
        ? "No client changes are available."
        : "No open client changes right now.";
    return;
  }

  visibleEntries.forEach(entry => {
    const itemType = entry.itemType || "task";
    const closed = isPatrickEntryClosed(entry);
    const reviewed = isPatrickEntryReviewed(entry);
    const item = document.createElement("article");
    item.className = `patrick-watch-item${closed ? " is-closed" : ""}`;
    item.innerHTML = `
      <header>
        <div class="history-entry-headline">
          <span class="history-type-badge history-type-${escapeHtml(historyTypeClass(itemType))}">${escapeHtml(historyTypeLabel(itemType))}</span>
          <span class="history-user-badge">${escapeHtml(entry.userName || "Unknown user")}</span>
          <h3>${escapeHtml(entry.taskTitle)}</h3>
        </div>
        <span>${escapeHtml(formatDateTime(entry.createdAt))}</span>
      </header>
      <p>${escapeHtml(entry.summary)}</p>
      <div class="patrick-watch-meta">
        <span>Status: ${escapeHtml(entry.status || "N/A")} | Complete: ${normalizePercent(entry.percent)}%</span>
        ${reviewed ? '<span class="status-chip status-chip-reviewed">Reviewed</span>' : ""}
        ${closed ? '<span class="status-chip status-chip-closed">Closed</span>' : ""}
      </div>
      <div class="patrick-watch-actions">
        ${closed
          ? '<button type="button" class="ghost reopen-patrick-entry">Reopen</button>'
          : `
            <button type="button" class="ghost review-patrick-entry">Mark Reviewed</button>
            <button type="button" class="ghost close-patrick-entry">Approve & Close</button>
          `}
      </div>
    `;
    const reviewButton = item.querySelector(".review-patrick-entry");
    if (reviewButton) {
      reviewButton.addEventListener("click", () => {
        markPatrickEntriesReviewed([entry]);
        renderPatrickWatch();
      });
    }
    const closeButton = item.querySelector(".close-patrick-entry");
    if (closeButton) {
      closeButton.addEventListener("click", () => {
        closePatrickEntries([entry]);
        renderPatrickWatch();
      });
    }
    const reopenButton = item.querySelector(".reopen-patrick-entry");
    if (reopenButton) {
      reopenButton.addEventListener("click", () => {
        reopenPatrickEntry(entry.id);
        renderPatrickWatch();
      });
    }
    patrickWatchList.appendChild(item);
  });
}

function isEasternDateToday(value) {
  if (!value) return false;
  const easternToday = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
  const easternValueDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(value));
  return easternValueDate === easternToday;
}

function renderRunningNotes() {
  runningNotesList.innerHTML = "";
  if (!state.runningNotes.length) {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = "No client notes have been saved yet.";
    runningNotesList.appendChild(empty);
    return;
  }

  [...state.runningNotes]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .forEach(note => {
      const item = document.createElement("article");
      item.className = "running-note-item";
      item.dataset.noteId = note.id;
      item.innerHTML = `
        <header>
          <span>Created ${escapeHtml(formatDateTime(note.createdAt))}${note.createdByName ? ` by ${escapeHtml(note.createdByName)}` : ""}</span>
          <span>Updated ${escapeHtml(formatDateTime(note.updatedAt))}${note.updatedByName ? ` by ${escapeHtml(note.updatedByName)}` : ""}</span>
        </header>
        <textarea class="running-note-text" rows="3">${escapeHtml(note.text)}</textarea>
        <div class="running-note-actions">
          <button type="button" class="save-running-note">Update note</button>
          <button type="button" class="ghost delete-running-note">Delete</button>
        </div>
      `;
      item.querySelector(".save-running-note").addEventListener("click", () => updateRunningNote(item));
      item.querySelector(".delete-running-note").addEventListener("click", () => deleteRunningNote(note.id));
      runningNotesList.appendChild(item);
    });
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "Unknown size";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function renderSavedDocuments() {
  if (!documentsList) return false;
  documentsList.innerHTML = "";
  if (!state.documents.length) {
    documentsList.textContent = "No document metadata has been saved yet.";
    return false;
  }

  [...state.documents]
    .sort((a, b) => (b.savedAt || "").localeCompare(a.savedAt || ""))
    .forEach(savedDocument => {
      const item = document.createElement("article");
      item.className = "document-item";
      item.innerHTML = `
        <header>
          <div>
            <h3>${escapeHtml(savedDocument.name)}</h3>
            <div class="document-meta">
              <span>${escapeHtml(formatFileSize(savedDocument.sizeBytes))}</span>
              <span>Saved ${escapeHtml(formatDateTime(savedDocument.savedAt))}</span>
              <span>${escapeHtml(savedDocument.savedByName || savedDocument.savedByEmail || "Unknown user")}</span>
              <span>${escapeHtml(savedDocument.path || "No shared file path saved")}</span>
            </div>
          </div>
        </header>
        <p>Only document metadata is kept in Firebase Firestore to reduce bandwidth use.</p>
      `;
      documentsList.appendChild(item);
    });

  return true;
}

function renderTaskViewControls() {
  taskViewActiveBtn.classList.toggle("is-active", taskViewMode === "active");
  taskViewDoneBtn.classList.toggle("is-active", taskViewMode === "done");
  taskViewAllBtn.classList.toggle("is-active", taskViewMode === "all");
  const closedStatusOptions = [...statusFilter.options].filter(option => isClosedTaskStatus(option.value));
  closedStatusOptions.forEach(option => {
    option.disabled = taskViewMode === "active";
  });
  if (taskViewMode === "active" && isClosedTaskStatus(statusFilter.value)) {
      statusFilter.value = "all";
  }
}

function openSavedDocument(documentId) {
  const savedDocument = state.documents.find(item => item.id === documentId);
  if (!savedDocument?.path) {
    alert("This document no longer has an openable PDF stored in Firebase Firestore.");
    return;
  }
  alert(`Open this PDF from its saved path instead:\n${savedDocument.path}`);
}

function savePdfDocument(file) {
  alert("PDF uploads to Firebase Firestore have been disabled to reduce egress. Keep only file metadata or a shared file path outside tracker_state.");
  return Promise.resolve(false);
}

function addRunningNote() {
  const text = newRunningNote.value.trim();
  if (!text) return;
  const user = ensureCurrentUser("add a running note");
  if (!user) return;
  const now = new Date().toISOString();
  state.runningNotes.unshift({
    id: crypto.randomUUID(),
    text,
    createdAt: now,
    updatedAt: now,
    createdByEmail: user.email,
    createdByName: user.name,
    updatedByEmail: user.email,
    updatedByName: user.name
  });
  recordHistoryEntry({
    itemType: "runningNote",
    itemId: state.runningNotes[0].id,
    title: historyTitleFor("runningNote", truncateText(text)),
    summary: `Running note added: ${truncateText(text, 140)}`,
    status: "Added",
    percent: 0
  });
  state.notes = "";
  newRunningNote.value = "";
  saveState();
  renderRunningNotes();
}

function updateRunningNote(item) {
  const note = state.runningNotes.find(entry => entry.id === item.dataset.noteId);
  if (!note) return;
  const user = ensureCurrentUser("update a running note");
  if (!user) return;
  const previousText = note.text;
  const text = item.querySelector(".running-note-text").value.trim();
  if (!text) {
    alert("A note cannot be blank. Delete it if it is no longer needed.");
    return;
  }
  note.text = text;
  note.updatedAt = new Date().toISOString();
  note.updatedByEmail = user.email;
  note.updatedByName = user.name;
  if (text !== previousText) {
    recordHistoryEntry({
      itemType: "runningNote",
      itemId: note.id,
      title: historyTitleFor("runningNote", truncateText(text || previousText)),
      summary: `Running note updated from "${truncateText(previousText, 70)}" to "${truncateText(text, 70)}"`,
      status: "Updated",
      percent: 0
    });
  }
  saveState();
  renderRunningNotes();
}

function deleteRunningNote(id) {
  const note = state.runningNotes.find(entry => entry.id === id);
  if (!ensureCurrentUser("delete a running note")) return;
  if (!note || !confirm("Delete this running note?")) return;
  recordHistoryEntry({
    itemType: "runningNote",
    itemId: note.id,
    title: historyTitleFor("runningNote", truncateText(note.text)),
    summary: `Running note deleted: ${truncateText(note.text, 140)}`,
    status: "Deleted",
    percent: 0
  });
  state.runningNotes = state.runningNotes.filter(entry => entry.id !== id);
  saveState();
  renderRunningNotes();
}

function renderTaskGroups(tasks) {
  const groups = groupTasksForDashboard(sortTasksForDashboard(tasks));
  groups.forEach(group => {
    const section = document.createElement("section");
    section.className = "task-group";
    const isCollapsed = Boolean(state.collapsedTaskGroups[group.name]);

    const header = document.createElement("button");
    header.type = "button";
    header.className = "task-group-header";
    header.setAttribute("aria-expanded", String(!isCollapsed));
    header.innerHTML = `
      <span>${escapeHtml(group.name)}</span>
      <small>${group.tasks.length} card${group.tasks.length === 1 ? "" : "s"}</small>
      <strong>${isCollapsed ? "Show" : "Hide"}</strong>
    `;
    header.addEventListener("click", () => {
      state.collapsedTaskGroups[group.name] = !state.collapsedTaskGroups[group.name];
      saveState();
      render();
    });

    const grid = document.createElement("div");
    grid.className = "task-grid";
    grid.hidden = isCollapsed;
    group.tasks.forEach(task => grid.appendChild(createTaskCard(task)));

    section.append(header, grid);
    taskList.appendChild(section);
  });
}

function groupTasksForDashboard(tasks) {
  const grouped = new Map();
  tasks.forEach(task => {
    const groupName = taskGroupName(task.category);
    if (!grouped.has(groupName)) grouped.set(groupName, []);
    grouped.get(groupName).push(task);
  });

  return [...grouped.entries()]
    .map(([name, groupTasks]) => ({ name, tasks: groupTasks }))
    .sort((a, b) => taskGroupRank(a.name) - taskGroupRank(b.name) || a.name.localeCompare(b.name));
}

function taskGroupRank(groupName) {
  const index = taskGroupOrder.indexOf(groupName);
  return index >= 0 ? index : taskGroupOrder.length;
}

function taskGroupName(category = "N/A") {
  if (category === "Priority to-do list") return "Priority To-Do List";
  if (category === "Daily action manager") return "Daily Project Manager";
  if (category.startsWith("Job -") || category === "Income" || category === "Cash") return "Jobs and Income";
  if (category === "Career strategy" || category === "Job barriers" || category === "Income pathways") return "Career Strategy and Income Reset";
  if (category === "Benefits") return "Benefits and Assistance";
  if (category === "Transportation" || category === "Transportation - Turo rental" || category === "Vehicle") return "Transportation and Vehicle";
  if (category === "Debt" || category === "Debt - lender hardship" || category === "Medical bills") return "Debt, Bills, and Legal";
  if (category === "Health" || category === "Insurance") return "Health and Insurance";
  if (category === "Household tasks" || category === "Home safety") return "Household and Home";
  if (category === "Family" || category === "Plan" || category === "Accountability") return "Family, Plan, and Accountability";
  return "Other";
}

function renderPanelVisibility() {
  setPanelCollapsed(
    budgetPanel,
    budgetPanelContent,
    toggleBillsBtn,
    state.hiddenPanels.bills,
    "Monthly Bills"
  );
  if (toggleBudgetSnapshotsBtn && budgetSnapshotsContent) {
    setPanelCollapsed(
      document.querySelector(".budget-snapshots"),
      budgetSnapshotsContent,
      toggleBudgetSnapshotsBtn,
      state.hiddenPanels.budgetSnapshots,
      "Saved Monthly Budgets"
    );
  }
  const client = currentClientConfig();
  if (client?.supportsLifeAdmin) {
    setPanelCollapsed(
      lifeAdminPanel,
      lifeAdminPanelContent,
      toggleLifeAdminBtn,
      state.hiddenPanels.lifeAdmin,
      "Client To-Do Notes"
    );
  } else {
    lifeAdminPanel.hidden = true;
    lifeAdminPanelContent.hidden = true;
  }
}

function setPanelHidden(panel, content, button, hidden, label) {
  panel.hidden = hidden;
  content.hidden = hidden;
  panel.classList.toggle("panel-collapsed", hidden);
  button.textContent = hidden ? `Show ${label}` : `Hide ${label}`;
  button.setAttribute("aria-expanded", String(!hidden));
  button.setAttribute("aria-label", `${hidden ? "Show" : "Hide"} ${label}`);
}

function setPanelCollapsed(panel, content, button, hidden, label) {
  panel.hidden = false;
  content.hidden = hidden;
  panel.classList.toggle("panel-collapsed", hidden);
  button.textContent = hidden ? `Show ${label}` : `Hide ${label}`;
  button.setAttribute("aria-expanded", String(!hidden));
  button.setAttribute("aria-label", `${hidden ? "Show" : "Hide"} ${label}`);
}

function usesAdminResponsiveGrid() {
  return isAdminClient() && ["phone", "tablet"].includes(document.body.dataset.deviceLayout);
}

const adminBillTypeFilter = new Set();
function billMatchesAdminTypeFilter(bill) {
  return !adminBillTypeFilter.size || adminBillTypeFilter.has(bill.type);
}
function adminBillTypeFilterLabel() {
  return adminBillTypeFilter.size ? `${adminBillTypeFilter.size} selected` : "All types";
}
function openAdminBillTypeFilterDialog() {
  const dialog = document.querySelector("#adminBillTypeFilterDialog");
  if (!dialog) return;
  dialog.querySelector("#adminBillTypeFilterOptions").innerHTML = ADMIN_BILL_TYPE_OPTIONS.map(type =>
    `<label><input type="checkbox" value="${escapeAttribute(type)}" ${adminBillTypeFilter.has(type) ? "checked" : ""}>${escapeHtml(type)}</label>`
  ).join("");
  if (!dialog.open) dialog.showModal();
}
document.querySelector("#adminBillTypeFilterApply")?.addEventListener("click", () => {
  const dialog = document.querySelector("#adminBillTypeFilterDialog");
  adminBillTypeFilter.clear();
  dialog.querySelectorAll('#adminBillTypeFilterOptions input:checked').forEach(input => adminBillTypeFilter.add(input.value));
  dialog.close();
  mobileBillView.billId = null;
  renderBills();
});
document.querySelector("#adminBillTypeFilterClear")?.addEventListener("click", () => {
  const dialog = document.querySelector("#adminBillTypeFilterDialog");
  adminBillTypeFilter.clear();
  dialog.close();
  mobileBillView.billId = null;
  renderBills();
});
document.querySelector("#adminBillTypeFilterClose")?.addEventListener("click", () => document.querySelector("#adminBillTypeFilterDialog")?.close());
const mobileBillView = { filter: "all", billId: null, context: "" };

function getMobileNavigableBills() {
  const bills = getBillsForCurrentDisplay();
  return clientUsesBillGrouping()
    ? bills.filter(bill => !bill.hidden && billMatchesAdminTypeFilter(bill)).sort(compareBillsByDueDate)
    : bills;
}

function isMobileBillPaid(bill) {
  return ["Paid", "Paid Off", "Fully Paid"].includes(bill.status);
}

function mobileBillMatchesFilter(bill) {
  if (mobileBillView.filter === "paid") return isMobileBillPaid(bill);
  if (mobileBillView.filter === "unpaid") return !isMobileBillPaid(bill);
  if (mobileBillView.filter === "due") {
    return getBillsDueWithinDays([bill], 7).length > 0;
  }
  return true;
}

function moveMobileBill(step) {
  const bills = getMobileNavigableBills().filter(mobileBillMatchesFilter);
  if (!bills.length) return;
  const current = Math.max(0, bills.findIndex(bill => bill.id === mobileBillView.billId));
  mobileBillView.billId = bills[(current + step + bills.length) % bills.length].id;
  updateMobileBillNavigator();
}

function renderMobileBillGrid() {
  const dialog = document.querySelector("#mobileBillGridDialog");
  if (!dialog) return;
  const bills = getMobileNavigableBills();
  const month = formatBudgetMonthLabel(state.billMonth || defaultBillMonth());
  const total = bills.reduce((sum, bill) => sum + getEffectiveBillAmount(bill), 0);
  const balanceTotal = bills.reduce((sum, bill) => sum + getEffectiveBillCurrentBalance(bill), 0);
  dialog.querySelector("#mobileBillGridTitle").textContent = `${month} bills`;
  dialog.querySelector("#mobileBillGridSummary").textContent = `${bills.length} visible bill${bills.length === 1 ? "" : "s"} · ${formatCurrency(total)} total`;
  dialog.querySelector("#mobileBillGridTotal").textContent = formatCurrency(total);
  dialog.querySelector("#mobileBillGridBalanceTotal").textContent = formatCurrency(balanceTotal);
  dialog.querySelector("#mobileBillGridBody").innerHTML = bills.length
    ? bills.map(bill => `<tr${isBillPastDue(bill) ? ' class="is-past-due"' : ""}><td><button type="button"${isMobileBillPaid(bill) ? ' class="mobile-grid-bill-paid" title="Paid"' : ""} data-mobile-grid-bill-id="${escapeAttribute(bill.id)}">${escapeHtml(bill.name || "Untitled bill")}</button></td><td class="${isAdminClient() ? getAdminAprHighlightClass(bill.apr).trim() : ""}">${escapeHtml(formatApr(bill.apr) || "—")}</td><td>${escapeHtml(formatBillCurrentBalanceForDisplay(bill))}</td><td>${escapeHtml(formatCurrency(getEffectiveBillAmount(bill)))}</td><td>${bill.due ? escapeHtml(formatShortDate(bill.due)) : "—"}</td></tr>`).join("")
    : '<tr><td colspan="5">No bills for this month.</td></tr>';
}

function openMobileBillGrid() {
  const dialog = document.querySelector("#mobileBillGridDialog");
  renderMobileBillGrid();
  dialog.querySelector(".mobile-bill-grid-scroll").scrollTop = 0;
  if (!dialog.open) dialog.showModal();
}

function updateMobileBillNavigator() {
  const navigator = document.querySelector("#mobileBillNavigator");
  if (!navigator) return;
  const active = ["phone", "tablet"].includes(document.body.dataset.deviceLayout);
  navigator.hidden = !active;
  const mobileSyncButton = navigator.querySelector("#mobileBillSyncBtn");
  if (mobileSyncButton) {
    mobileSyncButton.hidden = !isAdminClient();
    mobileSyncButton.disabled = !supabaseEnabled && !supabaseConfig().apiKey;
  }
  const mobileChartsButton = navigator.querySelector("#mobileBillBalanceChartsBtn");
  if (mobileChartsButton) {
    mobileChartsButton.hidden = !isAdminClient();
    mobileChartsButton.parentElement.hidden = !isAdminClient();
  }
  billList.closest(".budget-bill-scroll-shell")?.setAttribute("aria-label", active
    ? "Selected monthly bill card"
    : "Swipe left or right to view all bill columns");
  if (!active) {
    billList.querySelectorAll(".budget-bill-item[data-bill-id][hidden]").forEach(row => { row.hidden = false; });
    return;
  }
  const context = `${activeClientId}|${state.billMonth || defaultBillMonth()}`;
  if (mobileBillView.context !== context) {
    mobileBillView.filter = "all";
    mobileBillView.billId = null;
    mobileBillView.context = context;
  }
  const bills = getMobileNavigableBills();
  const typeButton = navigator.querySelector("#mobileBillTypeFilter");
  if (typeButton) {
    typeButton.parentElement.hidden = !isAdminClient();
    typeButton.textContent = `${adminBillTypeFilterLabel()} ▾`;
  }
  const filtered = bills.filter(mobileBillMatchesFilter);
  if (!filtered.some(bill => bill.id === mobileBillView.billId)) {
    mobileBillView.billId = filtered[0]?.id || null;
  }
  const index = filtered.findIndex(bill => bill.id === mobileBillView.billId);
  navigator.querySelector("#mobileBillPosition").textContent = filtered.length
    ? `${index + 1} of ${filtered.length}` : "No bills";
  navigator.querySelectorAll("[data-mobile-bill-filter]").forEach(button => {
    const filter = button.dataset.mobileBillFilter;
    const count = bills.filter(bill => {
      if (filter === "all") return true;
      if (filter === "paid") return isMobileBillPaid(bill);
      if (filter === "unpaid") return !isMobileBillPaid(bill);
      return getBillsDueWithinDays([bill], 7).length > 0;
    }).length;
    const label = filter === "due" ? "Due soon" : filter[0].toUpperCase() + filter.slice(1);
    const allMonthBills = isAdminClient() ? getBillsForCurrentDisplay() : bills;
    const totalCount = allMonthBills.filter(bill => {
      if (filter === "all") return true;
      if (filter === "paid") return isMobileBillPaid(bill);
      if (filter === "unpaid") return !isMobileBillPaid(bill);
      return getBillsDueWithinDays([bill], 7).length > 0;
    }).length;
    button.textContent = isAdminClient() && totalCount !== count
      ? `${label} (${count} shown / ${totalCount} total)`
      : `${label} (${count})`;
    button.setAttribute("aria-pressed", String(filter === mobileBillView.filter));
  });
  const select = navigator.querySelector("#mobileBillSelect");
  select.innerHTML = filtered.map(bill => `<option value="${escapeAttribute(bill.id)}">${escapeHtml(bill.name || "Untitled bill")}</option>`).join("");
  select.disabled = !filtered.length;
  if (mobileBillView.billId) select.value = mobileBillView.billId;
  navigator.querySelector("#mobileBillPreviousBtn").disabled = filtered.length < 2;
  navigator.querySelector("#mobileBillNextBtn").disabled = filtered.length < 2;
  const categoryTotal = filtered.reduce((sum, bill) => sum + getEffectiveBillAmount(bill), 0);
  navigator.querySelector("#mobileBillScope").textContent = filtered.length
    ? `${formatCurrency(categoryTotal)} in this category. Month totals above are not filtered.`
    : "No bills in this category. Month totals above are not filtered.";
  billList.querySelectorAll(".budget-bill-item[data-bill-id]").forEach(row => {
    row.hidden = row.dataset.billId !== mobileBillView.billId;
  });
  if (navigator.dataset.bound) return;
  navigator.dataset.bound = "true";
  mobileSyncButton?.addEventListener("click", async () => {
    mobileSyncButton.disabled = true;
    mobileSyncButton.textContent = "Syncing…";
    try { await requestRemoteClientRefresh(); }
    finally {
      mobileSyncButton.textContent = "Sync latest";
      mobileSyncButton.disabled = !supabaseEnabled && !supabaseConfig().apiKey;
    }
  });
  navigator.querySelectorAll("[data-mobile-bill-filter]").forEach(button => button.addEventListener("click", () => {
    mobileBillView.filter = button.dataset.mobileBillFilter;
    if (mobileBillView.filter !== "all") mobileBillView.billId = null;
    updateMobileBillNavigator();
  }));
  typeButton?.addEventListener("click", openAdminBillTypeFilterDialog);
  select.addEventListener("change", () => {
    mobileBillView.billId = select.value;
    updateMobileBillNavigator();
  });
  navigator.querySelector("#mobileBillPreviousBtn").addEventListener("click", () => moveMobileBill(-1));
  navigator.querySelector("#mobileBillNextBtn").addEventListener("click", () => moveMobileBill(1));
  billList.addEventListener("click", event => {
    if (event.target.closest(".mobile-bill-card-previous")) moveMobileBill(-1);
    if (event.target.closest(".mobile-bill-card-next")) moveMobileBill(1);
  });
  const gridDialog = document.querySelector("#mobileBillGridDialog");
  navigator.querySelector("#mobileBillGridBtn").addEventListener("click", openMobileBillGrid);
  navigator.querySelector("#mobileBillBalanceChartsBtn")?.addEventListener("click", openAllBillBalanceHistory);
  gridDialog.querySelector("#closeMobileBillGridBtn").addEventListener("click", () => gridDialog.close());
  gridDialog.querySelector("#mobileBillGridBody").addEventListener("click", event => {
    const billButton = event.target.closest("[data-mobile-grid-bill-id]");
    if (!billButton) return;
    mobileBillView.filter = "all";
    mobileBillView.billId = billButton.dataset.mobileGridBillId;
    gridDialog.close();
    updateMobileBillNavigator();
    billList.querySelector('.budget-bill-item[data-bill-id]:not([hidden])')?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  billList.addEventListener("change", event => {
    if (event.target.closest(".budget-bill-item[data-bill-id]")) updateMobileBillNavigator();
  });
  let touchStart = null;
  billList.addEventListener("touchstart", event => {
    touchStart = event.target.closest("input, select, textarea, button") ? null : {
      x: event.changedTouches[0].clientX,
      y: event.changedTouches[0].clientY
    };
  }, { passive: true });
  billList.addEventListener("touchend", event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) moveMobileBill(dx < 0 ? 1 : -1);
  }, { passive: true });
}

function renderBills() {
  const usesSimpleBills = !clientUsesBillGrouping();
  const mobileAdminCards = !usesSimpleBills && ["phone", "tablet"].includes(document.body.dataset.deviceLayout);
  const displayBills = getBillsForCurrentDisplay();
  const simulationActive = isAdminBillSimulationActive();
  const proposedPreviewActive = isAdminProposedPreviewActive();
  renderAdminBillSmsControls();
  if (!["full", "early", "mid", "late"].includes(state.billGroupView)) {
    state.billGroupView = defaultBillGroupView(state.billMonth);
  }
  if (usesSimpleBills) {
    state.billGroupView = "full";
  }
  billMonthInput.value = state.billMonth || defaultBillMonth();
  if (billMBFInput) billMBFInput.value = normalizeMoney(state.monthlyBudgetFund);
  if (budgetPanel) {
    // Patrick uses a simpler list; the Admin compact grid has different columns.
    budgetPanel.classList.toggle("budget-panel-compact-view", !usesSimpleBills && !mobileAdminCards && Boolean(state.billsCompactView));
    budgetPanel.classList.toggle("budget-panel-admin-mini", !usesSimpleBills && !mobileAdminCards && isAdminClient() && Boolean(state.billsCompactView));
    budgetPanel.classList.toggle("is-admin-bill-simulation", simulationActive);
    budgetPanel.classList.toggle("is-admin-tablet-grid", usesAdminResponsiveGrid() && !mobileAdminCards);
    budgetPanel.classList.toggle("is-mobile-admin-cards", mobileAdminCards);
    budgetPanel.classList.toggle("show-payoff-columns", !usesSimpleBills && isAdminClient() && state.showPayoffDateColumns === true);
  }
  if (togglePayoffDateColumnsBtn) {
    togglePayoffDateColumnsBtn.hidden = usesSimpleBills || !isAdminClient();
    togglePayoffDateColumnsBtn.textContent = state.showPayoffDateColumns ? "Hide payoff dates" : "Show payoff dates";
    togglePayoffDateColumnsBtn.setAttribute("aria-pressed", String(state.showPayoffDateColumns === true));
  }
  if (toggleBillsCompactBtn) {
    toggleBillsCompactBtn.hidden = usesSimpleBills || mobileAdminCards;
    toggleBillsCompactBtn.textContent = !usesSimpleBills && isAdminClient()
      ? (state.billsCompactView ? "Full View" : "Mini View")
      : (state.billsCompactView ? "Standard View" : "Compact View");
    toggleBillsCompactBtn.className = state.billsCompactView ? "" : "ghost";
    toggleBillsCompactBtn.setAttribute("aria-pressed", String(Boolean(state.billsCompactView)));
  }
  if (adminBillSimulationBtn) {
    adminBillSimulationBtn.hidden = !isAdminClient();
    adminBillSimulationBtn.textContent = simulationActive ? "Restore Simulation" : "Balance Simulation";
    adminBillSimulationBtn.setAttribute("aria-pressed", String(simulationActive));
  }
  if (toggleAdminProposedPreviewBtn) {
    toggleAdminProposedPreviewBtn.hidden = !isAdminClient();
    toggleAdminProposedPreviewBtn.textContent = proposedPreviewActive ? "Show Actual Current Bal" : "Preview Proposed Reductions";
    toggleAdminProposedPreviewBtn.setAttribute("aria-pressed", String(proposedPreviewActive));
  }
  if (calculateBillsBtn) {
    calculateBillsBtn.disabled = proposedPreviewActive;
    calculateBillsBtn.title = proposedPreviewActive
      ? "Turn off Preview Proposed Reductions before calculating and saving actual bill balances."
      : "Calculate and save actual bill balances.";
  }
  if (adminMonthlyExpendituresBtn) adminMonthlyExpendituresBtn.hidden = !isAdminClient();
  if (adminTabletGridViewBtn) {
    adminTabletGridViewBtn.hidden = true;
  }
  if (adminCreditCardFinderBtn) adminCreditCardFinderBtn.hidden = !isAdminClient();
  const adminSpendingBtn = document.querySelector("#adminSpendingBtn");
  if (adminSpendingBtn) adminSpendingBtn.hidden = !isAdminClient();
  const adminBillAiBtn = document.querySelector("#adminBillAiBtn");
  if (adminBillAiBtn) adminBillAiBtn.hidden = !isAdminClient();
  const adminBillRecordsBtn = document.querySelector("#adminBillRecordsBtn");
  if (adminBillRecordsBtn) adminBillRecordsBtn.hidden = !isAdminClient();
  if (cellphoneBillingHistoryBtn) cellphoneBillingHistoryBtn.hidden = !isAdminClient();
  if (adminNotesRemindersBtn) adminNotesRemindersBtn.hidden = !isAdminClient();
  document.querySelector("#hospitalBillBtn").hidden = !isAdminClient();
  document.querySelector("#insurancePlansBtn").hidden = !isAdminClient();
  document.querySelector("#yorktownTaxesBtn").hidden = !isAdminClient();
  document.querySelector("#carServiceBtn").hidden = !isAdminClient();
  document.querySelector("#homeMaintenanceBtn").hidden = !isAdminClient();
  const oilButton = document.querySelector("#homeHeatingOilBtn");
  if (oilButton) oilButton.hidden = !isAdminClient();
  if (adminBillSimulationStatus) adminBillSimulationStatus.hidden = !simulationActive;
  billList.innerHTML = "";
  if (hiddenBillList) hiddenBillList.innerHTML = "";

  const visibleBills = usesSimpleBills
    ? [...displayBills]
    : displayBills.filter(bill => !bill.hidden).sort(compareBillsByDueDate);
  const hiddenBills = usesSimpleBills
    ? []
    : displayBills.filter(bill => bill.hidden).sort((left, right) => { const rank = bill => isBillPayoffComplete(bill) ? 2 : getEffectiveBillAmount(bill) > 0 ? 0 : 1; return rank(left) - rank(right); });
  // A cash proposal is a one-time balance reduction. Keep the regular monthly
  // due and recommended payments intact so the payoff date shows the actual
  // acceleration from applying that cash, instead of reducing the payment too.
  const paymentPlanBills = proposedPreviewActive
    ? getBillsForCurrentDisplay({ includeProposedPreview: false })
    : displayBills;
  const paymentPlanVisibleBills = usesSimpleBills
    ? paymentPlanBills
    : paymentPlanBills.filter(bill => !bill.hidden);
  const paymentPlanHiddenBills = usesSimpleBills
    ? []
    : paymentPlanBills.filter(bill => bill.hidden);
  const recommendedPayments = calculateRecommendedBillPayments(paymentPlanVisibleBills);
  const hiddenRecommendedPayments = calculateRecommendedBillPayments(paymentPlanHiddenBills);
  const billGroups = {
    early: visibleBills.filter(bill => getBillDueGroup(bill) === "early"),
    mid: visibleBills.filter(bill => getBillDueGroup(bill) === "mid"),
    late: visibleBills.filter(bill => getBillDueGroup(bill) === "late")
  };
  const filteredBills = usesSimpleBills
    ? []
    : (mobileAdminCards || state.billGroupView === "full" ? visibleBills : (billGroups[state.billGroupView] || []))
      .filter(billMatchesAdminTypeFilter);

  const buildBillTotalsRow = billsForTotals => {
    const totals = billsForTotals.reduce((acc, bill) => {
      const { interestPaid, principalPaid } = estimateBillPaymentAllocation(bill);
      acc.interestPaid += interestPaid;
      acc.expectedInterest += getBillInterestDisplay(bill).expected;
      acc.principalPaid += principalPaid;
      acc.expectedPrincipal += getBillPrincipalDisplay(bill).expected;
      acc.previousBalance += getEffectiveBillPreviousBalance(bill);
      acc.currentBalance += getEffectiveBillCurrentBalance(bill);
      acc.proposed += normalizeMoney(bill.proposedAmount);
      acc.balanceDiff += getEffectiveBillCurrentBalance(bill) - getEffectiveBillPreviousBalance(bill);
      acc.creditLimit += normalizeMoney(bill.creditLimit);
      acc.availableCredit += getAvailableBillCredit(bill) ?? 0;
      acc.amount += getEffectiveBillAmount(bill);
      acc.paidAmount += normalizeMoney(bill.paidAmount);
      acc.recommended += normalizeMoney(recommendedPayments.get(bill.id) ?? getEffectiveBillAmount(bill));
      return acc;
    }, {
      interestPaid: 0,
      expectedInterest: 0,
      principalPaid: 0,
      expectedPrincipal: 0,
      previousBalance: 0,
      currentBalance: 0,
      proposed: 0,
      balanceDiff: 0,
      creditLimit: 0,
      availableCredit: 0,
      amount: 0,
      paidAmount: 0,
      recommended: 0
    });
    const overallCreditPercent = totals.creditLimit > 0
      ? Math.max(0, ((totals.creditLimit - totals.currentBalance) / totals.creditLimit) * 100)
      : null;
    const creditClass = overallCreditPercent === null
      ? ""
      : (overallCreditPercent < 50 ? " is-low-credit" : " is-healthy-credit");
    const row = document.createElement("article");
    row.className = "budget-bill-item budget-bill-total-row";
    row.innerHTML = `
      <div class="budget-bill-total-cell budget-bill-selector-spacer bill-col-selector"></div>
      <div class="budget-bill-total-cell budget-bill-total-label bill-col-name">Totals</div>
      <div class="budget-bill-total-cell bill-col-type">-</div>
      <div class="budget-bill-total-cell bill-col-apr">-</div>
      <div class="budget-bill-total-cell bill-col-interest-paid" title="Estimated interest allocated to recorded payments: ${escapeAttribute(formatCurrency(totals.interestPaid))}. Expected interest on unpaid scheduled amounts: ${escapeAttribute(formatCurrency(totals.expectedInterest))}. Combined total: ${escapeAttribute(formatCurrency(totals.interestPaid + totals.expectedInterest))}. A tilde means this total includes expected amounts; these are not bank-reported charges.">${totals.expectedInterest > 0 ? "~" : ""}${escapeHtml(formatCurrency(totals.interestPaid + totals.expectedInterest))}</div>
      <div class="budget-bill-total-cell bill-col-principal-paid" title="Estimated principal allocated to recorded payments: ${escapeAttribute(formatCurrency(totals.principalPaid))}. Expected principal on unpaid scheduled amounts: ${escapeAttribute(formatCurrency(totals.expectedPrincipal))}. Combined total: ${escapeAttribute(formatCurrency(totals.principalPaid + totals.expectedPrincipal))}. A tilde means this total includes estimates; these are not bank-reported figures.">${totals.expectedPrincipal > 0 ? "~" : ""}${escapeHtml(formatCurrency(totals.principalPaid + totals.expectedPrincipal))}</div>
      <div class="budget-bill-total-cell bill-col-prev-bal">${escapeHtml(formatCurrency(totals.previousBalance))}</div>
      <div class="budget-bill-total-cell bill-col-current-bal">${escapeHtml(formatSignedCurrency(totals.currentBalance))}</div>
      <div class="budget-bill-total-cell bill-col-proposed">${isAdminProposedPreviewActive() ? escapeHtml(formatCurrency(totals.proposed)) : "—"}</div>
      <div class="budget-bill-total-cell bill-col-diff">${escapeHtml(formatSignedCurrency(totals.balanceDiff))}</div>
      <div class="budget-bill-total-cell bill-col-payment-priority">-</div>
      <div class="budget-bill-total-cell bill-col-credit-line" title="${escapeAttribute(getCombinedCreditLineAvailabilityTooltip(billsForTotals))}">${escapeHtml(formatCurrency(totals.creditLimit))}</div>
      <div class="budget-bill-total-cell bill-col-available-credit" title="${escapeAttribute(getCombinedCreditLineAvailabilityTooltip(billsForTotals))}">${escapeHtml(formatCurrency(totals.availableCredit))}</div>
      <div class="budget-bill-total-cell bill-col-due-amt">${escapeHtml(formatCurrency(totals.amount))}</div>
      <div class="budget-bill-total-cell bill-col-paid-amt">${escapeHtml(formatCurrency(totals.paidAmount))}</div>
      <div class="budget-bill-total-cell bill-col-recommended">${escapeHtml(formatCurrency(totals.recommended))}</div>
      <div class="budget-bill-total-cell bill-col-payoff-date">-</div>
      <div class="budget-bill-total-cell bill-col-payoff-date-due">-</div>
      <div class="budget-bill-total-cell bill-col-tran">-</div>
      <div class="budget-bill-total-cell bill-col-due-date">-</div>
      <div class="budget-bill-total-cell bill-col-date-paid">-</div>
      <div class="budget-bill-total-cell budget-bill-status-note bill-col-credit-percent${creditClass}">${overallCreditPercent === null ? "N/A" : escapeHtml(formatPercentLabel(overallCreditPercent))}</div>
      <div class="budget-bill-total-cell bill-col-status">-</div>
      <div class="budget-bill-total-cell bill-col-notes">-</div>
      <div class="budget-bill-total-cell bill-col-observation">-</div>
      <div class="budget-bill-total-cell bill-col-actions">-</div>
      <div class="budget-bill-total-cell bill-col-special-note">-</div>
    `;
    return row;
  };

  const renderBillRow = (bill, targetList, hiddenMode = false) => {
    const creditRemainingPercent = calculateCreditRemainingPercent(bill);
    const creditRemainingClass = creditRemainingPercent === null
      ? ""
      : (creditRemainingPercent < 50 ? " is-low-credit" : " is-healthy-credit");
    const recommendedPayment = (hiddenMode ? hiddenRecommendedPayments : recommendedPayments).get(bill.id) ?? getEffectiveBillAmount(bill);
    const expectedPayoff = getExpectedBillPayoff(bill, recommendedPayment);
    const expectedPayoffWithDueAmount = getExpectedBillPayoff(bill, getEffectiveBillAmount(bill), "Due Amt");
    const pastDue = isBillPastDue(bill);
    const dueSoon = !pastDue && isBillDueSoon(bill, 7);
    const effectivePreviousBalance = getEffectiveBillPreviousBalance(bill);
    const effectiveCurrentBalance = getEffectiveBillCurrentBalance(bill);
    const creditLineTooltip = getCreditLineAvailabilityTooltip(bill.creditLimit, effectiveCurrentBalance, isAdminProposedPreviewActive() && normalizeMoney(bill.proposedAmount) > 0);
    const interestDisplay = getBillInterestDisplay(bill);
    const principalDisplay = getBillPrincipalDisplay(bill);
    const estimatedMonthlyInterest = calculateMonthlyInterestPortion(getEffectiveBillInterestBalance(bill), bill.apr);
    const interestPriority = getAdminInterestPriority(bill, estimatedMonthlyInterest, recommendedPayment);
    const balanceDiff = effectiveCurrentBalance - effectivePreviousBalance;
    const notesDisplay = bill.status === "Paid"
      ? buildAdminPaidBillProgressNote(bill, estimatedMonthlyInterest, recommendedPayment)
      : normalizeBillNotes(bill.notes, bill.status);
    const balanceObservation = getBillCurrentBalanceObservation(bill);
    const paymentPriorityDisplay = getAdminPaymentPriorityDisplay(interestPriority, bill);
    const visibleProposedAmount = isAdminProposedPreviewActive()
      ? normalizeMoney(bill.proposedAmount)
      : 0;
    const row = document.createElement("article");
    row.className = `budget-bill-item${pastDue ? " is-past-due" : ""}${dueSoon ? " is-due-soon" : ""}${bill.status === "Paid" ? " is-paid" : ""}${isAdminClient() && bill.status === "Paid" ? " is-admin-paid" : ""}${bill.hidden && bill.status === "Paid Off" ? " is-hidden-paid-off" : ""}`;
    row.dataset.billId = bill.id;
    row.innerHTML = `
      <div class="budget-bill-selector-box">
        <button type="button" class="budget-bill-row-selector" aria-label="Select bill row" aria-pressed="${isBillSelected(bill.id) ? "true" : "false"}"></button>
      </div>
      <label class="budget-bill-field budget-bill-name-box bill-col-name">
        <span>Bill</span>
        <input class="bill-name" value="${escapeAttribute(bill.name)}" aria-label="Bill name" title="${escapeAttribute(getBillHoverDescription(bill))}">
      </label>
      <label class="budget-bill-field bill-col-type">
        <span>Type</span>
        <select class="bill-type" aria-label="Bill type">${ADMIN_BILL_TYPE_OPTIONS.map(type => `<option${type === bill.type ? " selected" : ""}>${escapeHtml(type)}</option>`).join("")}</select>
      </label>
      <label class="budget-bill-field budget-bill-apr-box bill-col-apr">
        <span>APR</span>
        <input class="bill-apr${getAdminAprHighlightClass(bill.apr)}" type="text" inputmode="decimal" value="${escapeAttribute(formatApr(bill.apr))}" aria-label="APR" placeholder="-">
      </label>
      <label class="budget-bill-field bill-col-interest-paid">
        <span>Interest paid</span>
        <input class="bill-interest-paid${interestDisplay.isExpected ? " is-expected-interest" : ""}" type="text" value="${escapeAttribute(interestDisplay.value)}" aria-label="${interestDisplay.isExpected ? "Expected interest if scheduled amount is paid" : "Interest paid"}" title="${escapeAttribute(interestDisplay.title)}" readonly>
      </label>
      <label class="budget-bill-field bill-col-principal-paid">
        <span>Principal paid</span>
        <input class="bill-principal-paid" type="text" value="${escapeAttribute(principalDisplay.value)}" aria-label="${principalDisplay.isExpected ? "Expected principal if scheduled amount is paid" : "Principal paid"}" title="${escapeAttribute(principalDisplay.title)}" readonly>
      </label>
      <label class="budget-bill-field bill-col-prev-bal">
        <span>Previous balance</span>
        <input class="bill-previous-balance" type="text" inputmode="decimal" value="${escapeAttribute(formatBillPreviousBalanceForDisplay(bill))}" aria-label="Previous balance">
      </label>
      <label class="budget-bill-field bill-col-current-bal">
        <span>Current balance</span>
        <input class="bill-current-balance" type="text" inputmode="decimal" value="${escapeAttribute(formatBillCurrentBalanceForDisplay(bill))}" aria-label="Current balance"${isAdminProposedPreviewActive() ? " readonly title=\"Showing the Proposed preview; turn off Preview Proposed Reductions to edit the actual balance.\"" : ""}>
      </label>
      <label class="budget-bill-field bill-col-proposed">
        <span>Proposed</span>
        <select class="bill-proposed-amount" aria-label="Proposed cash reduction for ${escapeAttribute(bill.name || "bill")}"${isAdminProposedPreviewActive() ? "" : " disabled title=\"Turn on Preview Proposed Reductions to select a temporary cash reduction.\""}>
          ${[0, 500, 1000, 2000, 3000, 4000, 5000].map(amount => `<option value="${amount}"${visibleProposedAmount === amount ? " selected" : ""}>${amount ? escapeHtml(formatCurrency(amount)) : "—"}</option>`).join("")}
        </select>
      </label>
      <label class="budget-bill-field bill-col-diff">
        <span>Difference</span>
        <input class="bill-balance-diff" type="text" value="${escapeAttribute(formatSignedCurrency(balanceDiff))}" aria-label="Balance difference" readonly>
      </label>
      <div class="budget-bill-field bill-col-payment-priority">
        <span>Pay more</span>
        <div class="bill-interest-priority${paymentPriorityDisplay.className}" title="${escapeAttribute(paymentPriorityDisplay.title)}">${escapeHtml(paymentPriorityDisplay.label)}</div>
      </div>
      <label class="budget-bill-field bill-col-credit-line" title="${escapeAttribute(creditLineTooltip)}">
        <span>Credit line</span>
        <input class="bill-credit-limit" type="text" inputmode="decimal" value="${escapeAttribute(formatCurrencyInputValue(bill.creditLimit))}" aria-label="Credit line" aria-description="${escapeAttribute(creditLineTooltip)}" title="${escapeAttribute(creditLineTooltip)}">
      </label>
      <label class="budget-bill-field bill-col-available-credit" title="${escapeAttribute(creditLineTooltip)}">
        <span>Available credit</span>
        <input class="bill-available-credit" type="text" value="${escapeAttribute(getAvailableBillCredit(bill) === null ? "—" : formatCurrency(getAvailableBillCredit(bill)))}" aria-label="Available credit" readonly>
      </label>
      <label class="budget-bill-field bill-col-due-amt">
        <span>Due amt</span>
        <input class="bill-amount" type="text" inputmode="decimal" value="${escapeAttribute(formatCurrency(getEffectiveBillAmount(bill)))}" aria-label="Bill amount due">
      </label>
      <label class="budget-bill-field bill-col-paid-amt">
        <span>Paid amt</span>
        <input class="bill-paid-amount" type="text" inputmode="decimal" value="${escapeAttribute(formatCurrencyInputValue(bill.paidAmount))}" aria-label="Actual amount paid">
      </label>
      <label class="budget-bill-field bill-col-recommended">
        <span>Recommended</span>
        <input class="bill-recommended-payment" type="text" value="${escapeAttribute(formatCurrency(recommendedPayment))}" aria-label="Recommended payment" readonly>
      </label>
      <label class="budget-bill-field bill-col-payoff-date" title="${escapeAttribute(expectedPayoff.title)}">
        <span>Expected Paid Off Date</span>
        <input class="bill-payoff-date"${expectedPayoff.year ? ` data-payoff-year="${expectedPayoff.year}" style="--payoff-year-hue: ${((210 + (expectedPayoff.year - 2027) * 137.508) % 360 + 360) % 360}"` : ""} type="text" value="${escapeAttribute(expectedPayoff.label)}" aria-label="Expected Paid Off Date" readonly>
      </label>
      <label class="budget-bill-field bill-col-payoff-date-due" title="${escapeAttribute(expectedPayoffWithDueAmount.title)}">
        <span>With Due Amt</span>
        <input class="bill-payoff-date-due"${expectedPayoffWithDueAmount.year ? ` data-payoff-year="${expectedPayoffWithDueAmount.year}" style="--payoff-year-hue: ${((210 + (expectedPayoffWithDueAmount.year - 2027) * 137.508) % 360 + 360) % 360}"` : ""} type="text" value="${escapeAttribute(expectedPayoffWithDueAmount.label)}" aria-label="Expected Paid Off Date with Due Amount" readonly>
      </label>
      <label class="budget-bill-field bill-col-tran">
        <span>Tran #</span>
        <input class="bill-transaction-number" value="${escapeAttribute(bill.transactionNumber || "")}" aria-label="Transaction number">
      </label>
      <label class="budget-bill-field bill-col-due-date">
        <span>Due date</span>
        <input class="bill-due" type="date" value="${escapeAttribute(bill.due)}" aria-label="Bill due date">
      </label>
      <label class="budget-bill-field bill-col-date-paid">
        <span>Date paid</span>
        <input class="bill-paid-date" type="date" value="${escapeAttribute(bill.paidDate || "")}" aria-label="Bill date paid">
      </label>
      <div class="budget-bill-field budget-bill-credit-box bill-col-credit-percent">
        <span>% Credit</span>
        <div class="budget-bill-status-note${creditRemainingClass}">${creditRemainingPercent === null ? "N/A" : escapeHtml(formatPercentLabel(creditRemainingPercent))}</div>
      </div>
      <div class="budget-bill-status-box bill-col-status">
        <label class="budget-bill-field">
          <span>Status</span>
          <select class="bill-status" aria-label="Bill status"${bill.statusTracksPaidDate ? " disabled" : ""}>
            ${billStatusOptions.map(status => `<option${status === bill.status ? " selected" : ""}>${escapeHtml(status)}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="budget-bill-notes-box bill-col-notes">
        <label class="budget-bill-field">
          <span>Notes</span>
          <textarea class="bill-notes${interestPriority.isInterestHeavy ? " is-interest-heavy" : ""}" rows="1" wrap="off" aria-label="Bill notes" placeholder="Optional notes" title="${escapeAttribute(notesDisplay)}">${escapeHtml(notesDisplay)}</textarea>
        </label>
      </div>
      <div class="budget-bill-notes-box bill-col-observation">
        <div class="budget-bill-field" title="${escapeAttribute(balanceObservation.title)}">
          <span>Saved balances</span>
          <button type="button" class="bill-observation" aria-label="View saved balance history for ${escapeAttribute(bill.name || "bill")}">${escapeHtml(balanceObservation.value || "No saved balances")}</button>
        </div>
      </div>
      <button type="button" class="ghost mobile-bill-details-toggle" aria-expanded="false">Show all fields</button>
      <div class="mobile-bill-card-nav" aria-label="Browse bills from this card"><button type="button" class="ghost mobile-bill-card-previous" aria-label="Previous bill">← Previous bill</button><button type="button" class="ghost mobile-bill-card-next" aria-label="Next bill">Next bill →</button></div>
      <div class="budget-bill-actions bill-col-actions">
        <button type="button" class="toggle-bill-hidden" aria-label="${bill.hidden ? "Unhide" : "Hide"} bill">${bill.hidden ? "Unhide" : "Hide"}</button>
        <button type="button" class="delete-bill-button" aria-label="Delete bill" title="Delete bill">${usesSimpleBills ? "Delete" : "Del"}</button>
      </div>
      <div class="budget-bill-field bill-col-special-note"><span>Special Note</span><div class="bill-special-note-controls"><input class="bill-special-note" type="text" value="${escapeAttribute(bill.specialNote || "")}" title="${escapeAttribute(bill.specialNote || "")}" aria-label="Special Note for ${escapeAttribute(bill.name || "bill")}" placeholder="Optional special note"><button type="button" class="bill-special-note-popout" aria-label="Open Special Note for ${escapeAttribute(bill.name || "bill")}" title="Open Special Note in a larger editor">↗</button></div></div>
    `;

    row.querySelector(".bill-name").addEventListener("input", event => {
      event.target.title = getBillHoverDescription({ name: event.target.value });
      updateBillFromRow(row, { recordHistory: false, persist: false });
    });
    row.querySelector(".bill-apr").addEventListener("input", event => {
      event.target.classList.remove("is-apr-high", "is-apr-low");
      const highlight = getAdminAprHighlightClass(event.target.value).trim();
      if (highlight) event.target.classList.add(highlight);
      updateBillFromRow(row, { recordHistory: false, persist: false });
    });
    row.querySelector(".bill-type").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-previous-balance").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-current-balance").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-proposed-amount").addEventListener("change", () => {
      const storedBill = state.bills.find(item => item.id === row.dataset.billId);
      if (!storedBill || !ensureCurrentUser("set a proposed bill reduction")) return;
      storedBill.proposedAmount = normalizeMoney(row.querySelector(".bill-proposed-amount").value);
      syncCurrentBudgetMonth(false);
      saveState();
      renderBills();
    });
    row.querySelector(".bill-credit-limit").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-amount").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-paid-amount").addEventListener("input", () => {
      row.dataset.paymentInsightPending = "true";
      updateBillFromRow(row, { recordHistory: false, persist: false });
    });
    row.querySelector(".bill-transaction-number").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-name").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-apr").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-previous-balance").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-current-balance").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-credit-limit").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-amount").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-due").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-paid-amount").addEventListener("change", () => updateBillFromRow(row, { showPaymentInsight: true }));
    row.querySelector(".bill-transaction-number").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-paid-date").addEventListener("change", () => updateBillFromRow(row, { showPaymentInsight: true }));
    row.querySelector(".bill-status").addEventListener("change", () => updateBillFromRow(row, { showPaymentInsight: true }));
    row.querySelector(".bill-notes").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-notes").addEventListener("blur", () => updateBillFromRow(row));
    row.querySelector(".bill-special-note").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-special-note-popout").addEventListener("click", event => { event.stopPropagation(); openBillSpecialNoteDialog(row, bill); });
    row.querySelector(".mobile-bill-details-toggle").addEventListener("click", event => {
      event.stopPropagation();
      const expanded = row.classList.toggle("mobile-bill-details-open");
      event.currentTarget.setAttribute("aria-expanded", String(expanded));
      event.currentTarget.textContent = expanded ? "Hide extra fields" : "Show all fields";
    });
    row.querySelector(".bill-observation").addEventListener("click", () => openBillBalanceHistory(bill));
    row.addEventListener("click", event => {
      if (event.target.closest("button")) return;
      selectOnlyBillRow(row, bill.id);
    });
    row.addEventListener("dblclick", event => {
      if (event.target.closest("button, input, select, textarea")) return;
      if (isAdminClient() && !event.target.closest("input, select, textarea")) {
        openBillBalanceHistory(bill);
      }
    });
    row.querySelector(".budget-bill-row-selector").addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const nextSelected = !isBillSelected(bill.id);
      setBillSelected(bill.id, nextSelected);
      row.classList.toggle("is-selected", nextSelected);
      row.querySelector(".budget-bill-row-selector")?.setAttribute("aria-pressed", String(nextSelected));
    });
    row.querySelector(".toggle-bill-hidden").addEventListener("click", () => toggleBillHidden(bill.id));
    row.querySelector(".delete-bill-button").addEventListener("click", () => deleteBill(bill.id));
    row.classList.toggle("is-selected", isBillSelected(bill.id));
    if (hiddenMode) {
      row.querySelectorAll("input, textarea, select").forEach(control => {
        control.disabled = true;
      });
    }
    if (simulationActive) {
      row.querySelectorAll("input, textarea, select, button:not(.mobile-bill-details-toggle)").forEach(control => {
        control.disabled = true;
      });
    }
    targetList.appendChild(row);
  };

  if (usesSimpleBills) {
    const list = document.createElement("div");
    list.className = "budget-bill-list budget-bill-list-simple";
    if (!visibleBills.length) {
      const empty = document.createElement("p");
      empty.className = "empty-notes";
      empty.textContent = "No monthly bills in this month.";
      list.appendChild(empty);
    } else {
      visibleBills.forEach(bill => renderSimpleBillRow(bill, list));
    }
    billList.appendChild(list);
  } else {
    const list = document.createElement("div");
    list.className = "budget-bill-list budget-bill-list-admin";
    list.appendChild(buildBillTotalsRow(filteredBills));
    if (!filteredBills.length) {
      const empty = document.createElement("p");
      empty.className = "empty-notes";
      empty.textContent = "No bills in this view for this month.";
      list.appendChild(empty);
    } else {
      filteredBills.forEach(bill => renderBillRow(bill, list, false));
    }
    billList.appendChild(list);
  }
  if (!usesSimpleBills) {
    hiddenBills.forEach(bill => renderBillRow(bill, hiddenBillList, true));
  }
  updateMobileBillNavigator();

  [
    ["full", billGroupFullBtn],
    ["early", billGroupEarlyBtn],
    ["mid", billGroupMidBtn],
    ["late", billGroupLateBtn]
  ].forEach(([groupKey, button]) => {
    if (!button) return;
    const isActive = state.billGroupView === groupKey;
    button.className = isActive ? "" : "ghost";
    button.setAttribute("aria-pressed", String(isActive));
  });

  const billGroupToolbar = document.querySelector(".budget-group-toolbar");
  if (billGroupToolbar) {
    billGroupToolbar.hidden = usesSimpleBills || mobileAdminCards;
  }
  const billListHeader = document.querySelector(".budget-bill-list-header");
  if (billListHeader) {
    billListHeader.classList.toggle("is-simple", usesSimpleBills);
    billListHeader.setAttribute("aria-hidden", usesSimpleBills ? "true" : "false");
    billListHeader.innerHTML = usesSimpleBills
      ? "<span class=\"budget-bill-selector-header\"></span><span>Bill</span><span>Prev Bal</span><span>Current Bal</span><span>Amount</span><span>Due</span><span>Date Paid</span><span>Status</span><span>Notes</span><span>Actions</span>"
      : "<span class=\"budget-bill-selector-header bill-col-selector\"></span><span class=\"bill-col bill-col-name\">Bill</span><span class=\"bill-col bill-col-type\">Type</span><span class=\"bill-col bill-col-apr\">APR</span><span class=\"bill-col bill-col-interest-paid is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum paid and expected interest column\">Interest Paid</span><span class=\"bill-col bill-col-principal-paid is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum paid and expected principal column\">Principal Paid</span><span class=\"bill-col bill-col-prev-bal is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum previous balance column\">Prev Bal</span><span class=\"bill-col bill-col-current-bal is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum current balance column\">Current Bal</span><span class=\"bill-col bill-col-proposed is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum proposed reductions column\">Proposed</span><span class=\"bill-col bill-col-diff is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum difference column\">Diff</span><span class=\"bill-col bill-col-payment-priority\" title=\"Paid bills where interest consumes more than the principal portion\">Pay More</span><span class=\"bill-col bill-col-credit-line is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum credit line column\">Credit Line</span><span class=\"bill-col bill-col-available-credit is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum available credit column\">Available Credit</span><span class=\"bill-col bill-col-due-amt is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum due amount column\">Due Amt</span><span class=\"bill-col bill-col-paid-amt is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum paid amount column\">Paid Amt</span><span class=\"bill-col bill-col-recommended is-summable\" tabindex=\"0\" role=\"button\" aria-label=\"Sum recommended payment column\">Recommended</span><span class=\"bill-col bill-col-payoff-date\">Expected Paid Off Date</span><span class=\"bill-col bill-col-tran\">Tran #</span><span class=\"bill-col bill-col-due-date\">Due</span><span class=\"bill-col bill-col-date-paid\">Date Paid</span><span class=\"bill-col bill-col-credit-percent\">% Credit</span><span class=\"bill-col bill-col-status\">Status</span><span class=\"bill-col bill-col-notes\">Notes</span><span class=\"bill-col bill-col-observation\">Saved Balances <button type=\"button\" class=\"all-bill-history-launch\" aria-label=\"Open all bill charts for balance progress, interest impact, payments made, and payoff scenarios\" title=\"Open all bill charts: balance trends, interest impact, payments made, and payoff scenarios\"><span aria-hidden=\"true\">▥</span><span>All Bills<br>Charts</span></button></span><span class=\"bill-col bill-col-actions\">Actions</span><span class=\"bill-col bill-col-special-note\">Special Note</span>";
    if (!usesSimpleBills) {
      billListHeader.querySelector(".bill-col-name").textContent = `Bill (${filteredBills.length})`;
      const typeHeader = billListHeader.querySelector(".bill-col-type");
      typeHeader.innerHTML = `Type<button id="adminBillTypeFilter" type="button" aria-haspopup="dialog" aria-controls="adminBillTypeFilterDialog" title="Choose one or more bill types; grid totals follow the visible rows">${adminBillTypeFilterLabel()} ▾</button>`;
      typeHeader.querySelector("button").addEventListener("click", openAdminBillTypeFilterDialog);
    }
    if (!usesSimpleBills) {
      billListHeader.querySelector(".bill-col-payoff-date")?.insertAdjacentHTML(
        "afterend",
        '<span class="bill-col bill-col-payoff-date-due">With Due Amt</span>'
      );
    }
    applyBillHeaderTooltips(billListHeader);
    if (!usesSimpleBills) {
      const creditHeader = billListHeader.querySelector(".bill-col-credit-line");
      if (creditHeader) creditHeader.title = `${getCombinedCreditLineAvailabilityTooltip(filteredBills)} Click to view the credit-line total.`;
    }
    const hiddenHeader = document.querySelector("#hiddenBillListHeader");
    if (hiddenHeader) {
      hiddenHeader.innerHTML = billListHeader.innerHTML;
      if (!usesSimpleBills) hiddenHeader.querySelector(".bill-col-name").textContent = `Bill (${hiddenBills.length})`;
      hiddenHeader.querySelector(".bill-col-type button")?.remove();
      hiddenHeader.querySelectorAll(".is-summable").forEach(cell => {
        cell.classList.remove("is-summable");
        ["tabindex", "role", "aria-label"].forEach(attribute => cell.removeAttribute(attribute));
      });
    }
    if (!usesSimpleBills) {
      Object.entries(BILL_COLUMN_SUM_CONFIG).forEach(([columnClass, config]) => {
        const headerCell = billListHeader.querySelector(`.${columnClass}`);
        if (!headerCell) return;
        const openColumnSum = () => {
          const selectedVisibleBills = filteredBills.filter(bill => isBillSelected(bill.id));
          const billsForSum = selectedVisibleBills.length ? selectedVisibleBills : filteredBills;
          const total = billsForSum.reduce((sum, bill) => sum + config.getValue(bill, recommendedPayments), 0);
          const scope = selectedVisibleBills.length
            ? `Summed across ${selectedVisibleBills.length} selected visible bill row${selectedVisibleBills.length === 1 ? "" : "s"}.`
            : `Summed across all ${filteredBills.length} visible bill row${filteredBills.length === 1 ? "" : "s"} in the current view.`;
          showBillColumnSumDialog({
            label: config.label,
            total,
            count: billsForSum.length,
            scope: columnClass === "bill-col-interest-paid"
              ? `${scope} Combines estimated interest allocated to recorded payments with expected interest on unpaid scheduled amounts; not bank-reported interest.`
              : columnClass === "bill-col-principal-paid"
                ? `${scope} Combines estimated principal allocated to recorded payments with expected principal on unpaid scheduled amounts; not bank-reported principal.`
                : scope
          });
        };
        headerCell.addEventListener("click", openColumnSum);
        headerCell.addEventListener("keydown", event => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          openColumnSum();
        });
      });
    }
  }

  const hiddenBillsPanel = document.querySelector(".hidden-bills-panel");
  if (hiddenBillsPanel) {
    hiddenBillsPanel.hidden = usesSimpleBills;
  }
  // Patrick uses the simpler bill layout, but still needs the monthly rollover action.
  if (copyBillsToNextMonthBtn) copyBillsToNextMonthBtn.hidden = false;
  if (calculateBillsBtn) calculateBillsBtn.hidden = usesSimpleBills;
  if (refreshAdminBillsBtn) refreshAdminBillsBtn.hidden = !isAdminClient();
  const syncAdminBillsBtn = document.querySelector("#syncAdminBillsBtn");
  if (syncAdminBillsBtn) {
    syncAdminBillsBtn.hidden = !isAdminClient();
    syncAdminBillsBtn.disabled = !supabaseEnabled;
  }
  if (assignDueDatesBtn) assignDueDatesBtn.hidden = usesSimpleBills;
  if (undoCopyBillsToNextMonthBtn) undoCopyBillsToNextMonthBtn.hidden = usesSimpleBills;
  if (toggleBillsPopoutBtn) {
    const isPoppedOut = Boolean(budgetPanel?.classList.contains("budget-panel-popout"));
    toggleBillsPopoutBtn.hidden = false;
    toggleBillsPopoutBtn.textContent = isPoppedOut ? "Dock" : "Pop Out";
    toggleBillsPopoutBtn.setAttribute("aria-pressed", String(isPoppedOut));
  }

  if (toggleHiddenBillsBtn) {
    const hiddenCount = hiddenBills.length;
    toggleHiddenBillsBtn.hidden = hiddenCount === 0;
    toggleHiddenBillsBtn.textContent = state.hiddenBillsExpanded
      ? `Hide Hidden Bills (${hiddenCount})`
      : `Show Hidden Bills (${hiddenCount})`;
  }
  if (hiddenBillsContent) {
    hiddenBillsContent.hidden = !state.hiddenBillsExpanded || hiddenBills.length === 0;
  }

  updateBillTotals();
  renderUpcomingBillsBanner();
  renderBudgetSnapshots();


}

function renderAdminBillSimulationDialog() {
  if (!adminBillSimulationBody) return;
  const projections = state.adminBillSimulation?.projections || [];
  const billsByKey = new Map(state.bills.map(bill => [
    bill.templateKey || buildBudgetBillTemplateKey(bill.name), bill
  ]));
  const projectedBills = projections
    .map(item => ({ item, bill: billsByKey.get(item.key) }))
    .filter(({ bill }) => Boolean(bill));
  const currentBalanceTotal = projectedBills.reduce((sum, { bill }) => sum + normalizeMoney(bill.currentBalance), 0);
  const projectedPreviousTotal = projectedBills.reduce((sum, { item }) => sum + normalizeSignedMoney(item.projectedBalance), 0);
  const projectedCurrentTotal = projectedBills.reduce((sum, { bill, item }) => (
    sum + calculateSimulatedCurrentBalance(bill, item.projectedBalance)
  ), 0);
  const projectedDifferenceTotal = currentBalanceTotal - projectedPreviousTotal;
  adminBillSimulationBody.innerHTML = `
    <div class="admin-bill-simulation-table-wrap">
      <table class="admin-bill-simulation-table">
        <thead><tr><th>Bill</th><th>Current Bal</th><th>Proj Prev Bal</th><th>Difference</th></tr></thead>
        <tbody>
          ${projections.map(item => {
            const bill = billsByKey.get(item.key);
            const currentBalance = bill ? formatCurrency(bill.currentBalance) : "Not in this month";
            const difference = bill
              ? formatSignedCurrency(normalizeMoney(bill.currentBalance) - normalizeSignedMoney(item.projectedBalance))
              : "N/A";
            return `<tr>
              <td>${escapeHtml(item.name)}</td>
              <td>${escapeHtml(currentBalance)}</td>
              <td><input type="text" inputmode="decimal" data-admin-simulation-key="${escapeAttribute(item.key)}" value="${escapeAttribute(formatSignedCurrency(item.projectedBalance))}" aria-label="Projected balance for ${escapeAttribute(item.name)}"></td>
              <td>${escapeHtml(difference)}</td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>
    <div class="admin-bill-simulation-total">
      <span>Current Bal total: ${escapeHtml(formatSignedCurrency(currentBalanceTotal))}</span>
      <span>Projected Prev Bal total: ${escapeHtml(formatSignedCurrency(projectedPreviousTotal))}</span>
      <span>Projected Current Bal total: ${escapeHtml(formatSignedCurrency(projectedCurrentTotal))}</span>
      <span>Difference total: ${escapeHtml(formatSignedCurrency(projectedDifferenceTotal))}</span>
    </div>
  `;
  if (applyAdminBillSimulationBtn) applyAdminBillSimulationBtn.hidden = isAdminBillSimulationActive();
  if (exitAdminBillSimulationBtn) exitAdminBillSimulationBtn.hidden = !isAdminBillSimulationActive();
}

function saveAdminBillSimulationProjectionTable() {
  if (!isAdminClient() || !ensureCurrentUser("save Admin projected balances")) return false;
  const currentByKey = new Map((state.adminBillSimulation?.projections || []).map(item => [item.key, item]));
  const projections = [...adminBillSimulationBody.querySelectorAll("[data-admin-simulation-key]")]
    .map(input => {
      const key = input.dataset.adminSimulationKey;
      const current = currentByKey.get(key);
      if (!current) return null;
      return { ...current, projectedBalance: normalizeSignedMoney(normalizeCurrencyCell(input.value)) };
    })
    .filter(Boolean);
  state.adminBillSimulation = normalizeAdminBillSimulation({ projections });
  saveState();
  renderAdminBillSimulationDialog();
  return true;
}

function openAdminBillSimulation() {
  if (!isAdminClient()) return;
  renderAdminBillSimulationDialog();
  adminBillSimulationDialog?.showModal();
}

function applyAdminBillSimulation() {
  if (!saveAdminBillSimulationProjectionTable()) return;
  adminBillSimulationActive = true;
  render();
  adminBillSimulationDialog?.close();
}

function exitAdminBillSimulation() {
  adminBillSimulationActive = false;
  render();
  renderAdminBillSimulationDialog();
}

function getAdminCreditCardCandidates(chargeAmount) {
  const charge = normalizeMoney(chargeAmount);
  if (charge <= 0) return { charge, cardCharge: 0, cashAvailable: 0, safetyCushion: 0, candidates: [], excludedCount: 0, splitRecommendation: null };
  const cashAvailable = Math.max(0, calculateBudgetTotals(state.monthlyBudgetFund, state.bills, getCurrentMonthlyCashUsed()).cashFlow);
  // Compare the full purchase on credit, even when cash could cover it.
  const cardCharge = charge;
  const safetyCushion = Math.max(100, normalizeMoney(cardCharge * 0.1));
  const recommendedPayments = calculateRecommendedBillPayments(state.bills);
  const creditCards = state.bills.filter(bill => bill.type === "Credit Card" && normalizeMoney(bill.creditLimit) > 0 && parseAprNumber(bill.apr) > 0);
  const allCards = creditCards.map(bill => {
    const currentBalance = Math.max(0, normalizeMoney(bill.currentBalance));
    const creditLimit = normalizeMoney(bill.creditLimit);
    const availableCredit = Math.max(0, creditLimit - currentBalance);
    const remainingCredit = availableCredit - cardCharge;
    const projectedUtilization = creditLimit > 0 ? (currentBalance + cardCharge) / creditLimit : 1;
    const previousBalance = Math.max(0, normalizeMoney(bill.previousBalance ?? currentBalance));
    const payoffProgress = previousBalance > 0 ? Math.max(0, (previousBalance - currentBalance) / previousBalance) : 0;
    const apr = parseAprNumber(bill.apr);
    const aprScore = Math.max(0, 1 - Math.min(apr, 35) / 35);
    const capacityScore = Math.max(0, 1 - Math.min(projectedUtilization, 1));
    // Protect cards that are already moving down quickly instead of reusing them.
    const payoffProtectionScore = Math.max(0, 1 - Math.min(1, payoffProgress * 4));
    return { bill, apr, currentBalance, creditLimit, availableCredit, remainingCredit, projectedUtilization, payoffProgress, recommendedPayment: normalizeMoney(recommendedPayments.get(bill.id) ?? bill.amount), score: (aprScore * 55) + (capacityScore * 30) + (payoffProtectionScore * 15) };
  });
  const candidates = allCards
    .filter(card => card.availableCredit >= cardCharge + safetyCushion)
    .sort((left, right) => right.score - left.score || left.apr - right.apr || right.remainingCredit - left.remainingCredit);
  return {
    charge,
    cardCharge,
    cashAvailable,
    safetyCushion,
    candidates,
    excludedCount: creditCards.length - candidates.length,
    splitRecommendation: getAdminCreditCardSplitRecommendation(cardCharge, safetyCushion, allCards, candidates[0])
  };
}

function getAdminCreditCardSplitRecommendation(charge, safetyCushion, cards, bestCard) {
  if (cards.length < 2) return null;
  const pairs = [];
  for (let firstIndex = 0; firstIndex < cards.length - 1; firstIndex += 1) {
    for (let secondIndex = firstIndex + 1; secondIndex < cards.length; secondIndex += 1) {
      const first = cards[firstIndex];
      const second = cards[secondIndex];
      const firstCapacity = Math.max(0, first.availableCredit - safetyCushion);
      const secondCapacity = Math.max(0, second.availableCredit - safetyCushion);
      if (firstCapacity + secondCapacity < charge) continue;
      const equalizedShare = ((first.creditLimit * second.currentBalance) - (second.creditLimit * first.currentBalance) + (first.creditLimit * charge)) / (first.creditLimit + second.creditLimit);
      const firstCharge = Math.max(Math.max(0, charge - secondCapacity), Math.min(Math.min(charge, firstCapacity), equalizedShare));
      const secondCharge = charge - firstCharge;
      const firstUtilization = (first.currentBalance + firstCharge) / first.creditLimit;
      const secondUtilization = (second.currentBalance + secondCharge) / second.creditLimit;
      const maxUtilization = Math.max(firstUtilization, secondUtilization);
      pairs.push({
        first,
        second,
        firstCharge: normalizeMoney(firstCharge),
        secondCharge: normalizeMoney(secondCharge),
        maxUtilization,
        score: (((first.apr + second.apr) / 2) * 55) + (maxUtilization * 30) + (((first.payoffProgress + second.payoffProgress) / 2) * 15)
      });
    }
  }
  pairs.sort((left, right) => left.score - right.score || left.maxUtilization - right.maxUtilization);
  const bestPair = pairs[0];
  if (!bestPair) return null;
  const singleUtilization = bestCard?.projectedUtilization ?? 1;
  return !bestCard || (singleUtilization - bestPair.maxUtilization) >= 0.1 ? bestPair : null;
}

function getAdminCreditCardPayoffImpact(charge, card) {
  const creditCards = state.bills.filter(bill => bill.type === "Credit Card");
  const currentRecommendations = calculateRecommendedBillPayments(state.bills);
  const currentTarget = creditCards.reduce((sum, bill) => sum + normalizeMoney(currentRecommendations.get(bill.id) ?? bill.amount), 0);
  const projectedBills = state.bills.map(bill => bill.id === card.bill.id
    ? { ...bill, currentBalance: normalizeMoney(bill.currentBalance) + charge }
    : bill);
  const projectedRecommendations = calculateRecommendedBillPayments(projectedBills);
  const projectedTarget = projectedBills
    .filter(bill => bill.type === "Credit Card")
    .reduce((sum, bill) => sum + normalizeMoney(projectedRecommendations.get(bill.id) ?? bill.amount), 0);
  return {
    currentTarget,
    projectedTarget,
    targetIncrease: Math.max(0, projectedTarget - currentTarget),
    monthlyInterestAdded: normalizeMoney(charge * (card.apr / 100 / 12))
  };
}

function describeAdminCreditCardFinderRank(card, best, index) {
  const aprDelta = card.apr - best.apr;
  const utilizationDelta = (card.projectedUtilization - best.projectedUtilization) * 100;
  const aprComparison = Math.abs(aprDelta) < 0.01
    ? `the same APR as ${best.bill.name}`
    : `${formatPercentLabel(Math.abs(aprDelta))} ${aprDelta > 0 ? "higher" : "lower"} APR than ${best.bill.name}`;
  const utilizationComparison = Math.abs(utilizationDelta) < 0.1
    ? "the same projected utilization"
    : `${formatPercentLabel(Math.abs(utilizationDelta))} ${utilizationDelta > 0 ? "higher" : "lower"} projected utilization`;
  const payoffComparison = card.payoffProgress > best.payoffProgress
    ? `It has ${formatPercentLabel(card.payoffProgress * 100)} payoff progress, above ${best.bill.name}'s ${formatPercentLabel(best.payoffProgress * 100)}, so the Finder protects more active payoff progress.`
    : card.payoffProgress < best.payoffProgress
      ? `It has ${formatPercentLabel(card.payoffProgress * 100)} payoff progress versus ${best.bill.name}'s ${formatPercentLabel(best.payoffProgress * 100)}, so there is less payoff progress to protect.`
      : `It has the same payoff progress as ${best.bill.name}.`;
  if (index === 0) {
    return `Ranked first: ${formatApr(card.apr)} APR, ${formatCurrency(card.remainingCredit)} left after the charge, and ${formatPercentLabel(card.projectedUtilization * 100)} projected use create the strongest overall mix. It has ${formatPercentLabel(card.payoffProgress * 100)} payoff progress this cycle.`;
  }
  return `Compared with ${best.bill.name}, it has ${aprComparison} and ${utilizationComparison} after this charge. ${payoffComparison} Those tradeoffs place it at option ${index + 1}.`;
}
function renderAdminCreditCardFinderResults(chargeAmount = 0) {
  if (!adminCreditCardFinderBody) return;
  const result = getAdminCreditCardCandidates(chargeAmount);
  if (result.charge <= 0) {
    adminCreditCardFinderBody.innerHTML = '<p class="admin-credit-card-finder-empty">Enter the amount of the planned charge to compare your eligible credit cards.</p>';
    return;
  }
  if (!result.candidates.length) {
    if (result.splitRecommendation) {
      const split = result.splitRecommendation;
      adminCreditCardFinderBody.innerHTML = `<div class="admin-credit-card-finder-payoff-advice"><strong>If you prefer credit, consider a two-card split</strong><p>No single card can safely carry ${escapeHtml(formatCurrency(result.charge))} while keeping the ${escapeHtml(formatCurrency(result.safetyCushion))} cushion. Put ${escapeHtml(formatCurrency(split.firstCharge))} on ${escapeHtml(split.first.bill.name)} and ${escapeHtml(formatCurrency(split.secondCharge))} on ${escapeHtml(split.second.bill.name)}. This keeps the highest projected utilization at ${escapeHtml(formatPercentLabel(split.maxUtilization * 100))}.</p></div>`;
      return;
    }
    adminCreditCardFinderBody.innerHTML = `<p class="admin-credit-card-finder-empty">No card, or safe two-card split, has enough available credit for ${escapeHtml(formatCurrency(result.charge))} while keeping the ${escapeHtml(formatCurrency(result.safetyCushion))} cushion. Prefer liquid cash or another payment method.</p>`;
    return;
  }
  const best = result.candidates[0];
  const payoffImpact = getAdminCreditCardPayoffImpact(result.cardCharge, best);
  const cashAdvice = result.cashAvailable > 0
    ? `Cash alternative: ${formatCurrency(result.cashAvailable)} is available after scheduled bills and ${formatCurrency(getCurrentMonthlyCashUsed())} in monthly cash used. ${result.cashAvailable >= result.charge ? "That covers this charge in full." : `${formatCurrency(result.charge - result.cashAvailable)} would remain if you used all available cash.`} The cards below assume you keep that cash and put the full ${formatCurrency(result.charge)} charge on credit.`
    : `No surplus cash is shown after scheduled bills. The cards below are compared for the full ${formatCurrency(result.charge)} charge.`;
  const payoffAdvice = `If a ${formatCurrency(result.cardCharge)} charge on ${best.bill.name} remains unpaid, it could add about ${formatCurrency(payoffImpact.monthlyInterestAdded)} in one month at ${formatApr(best.apr)}. The planning model raises the combined Recommended credit-card target from ${formatCurrency(payoffImpact.currentTarget)} to ${formatCurrency(payoffImpact.projectedTarget)} for the current 36-month payoff goal${payoffImpact.targetIncrease > 0 ? ` (${formatCurrency(payoffImpact.targetIncrease)} more each month)` : ""}. If that higher target cannot be paid, the payoff goal is delayed.`;
  const splitAdvice = result.splitRecommendation
    ? `A two-card split is safer for this required charge: put ${formatCurrency(result.splitRecommendation.firstCharge)} on ${result.splitRecommendation.first.bill.name} and ${formatCurrency(result.splitRecommendation.secondCharge)} on ${result.splitRecommendation.second.bill.name}. This keeps the highest projected utilization at ${formatPercentLabel(result.splitRecommendation.maxUtilization * 100)} instead of ${formatPercentLabel(best.projectedUtilization * 100)} on one card.`
    : "";
  const rows = result.candidates.map((card, index) => {
    const progress = card.payoffProgress > 0 ? `${formatPercentLabel(card.payoffProgress * 100)} paid down this cycle` : "No current payoff progress";
    const reason = describeAdminCreditCardFinderRank(card, best, index);
    return `<tr${index === 0 ? ' class="is-recommended-card"' : ""}><td>${index === 0 ? "Best choice" : `Option ${index + 1}`}</td><td>${escapeHtml(card.bill.name || "Untitled card")}</td><td>${escapeHtml(formatApr(card.apr))}</td><td>${escapeHtml(formatCurrency(card.creditLimit))}</td><td>${escapeHtml(formatCurrency(card.availableCredit))}</td><td>${escapeHtml(formatCurrency(card.remainingCredit))}</td><td>${escapeHtml(formatPercentLabel(card.projectedUtilization * 100))}</td><td>${escapeHtml(progress)}</td><td>${escapeHtml(reason)}</td></tr>`;
  }).join("");
  adminCreditCardFinderBody.innerHTML = `<div class="admin-credit-card-finder-summary"><strong>${escapeHtml("Best credit option: " + (best.bill.name || "this card"))}</strong><span>${escapeHtml(cashAdvice)}</span></div><div class="admin-credit-card-finder-payoff-advice"><strong>Protect the payoff goal</strong><p>${escapeHtml(payoffAdvice)}</p>${splitAdvice ? `<p><strong>Split recommendation:</strong> ${escapeHtml(splitAdvice)}</p>` : ""}</div><p class="admin-credit-card-finder-note"><strong>Order:</strong> best choice to least suitable choice for the full ${escapeHtml(formatCurrency(result.cardCharge))} card charge. A ${escapeHtml(formatCurrency(result.safetyCushion))} cushion is reserved on every recommendation. The result is a planning aid based on the current Admin bill values; it does not make a purchase or change any card balance.</p><div class="admin-credit-card-finder-table-wrap"><table class="admin-credit-card-finder-table"><thead><tr><th>Rank<br><small>Best to worst</small></th><th>Card</th><th>APR</th><th>Card limit</th><th>Open credit</th><th>After charge</th><th>Projected use</th><th>Payoff progress</th><th>Why</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function openAdminCreditCardFinder() {
  if (!isAdminClient() || !adminCreditCardFinderDialog) return;
  if (adminCreditCardCharge) adminCreditCardCharge.value = "";
  adminCreditCardFinderDialog.classList.remove("is-zoomed-out");
  if (zoomOutAdminCreditCardFinderBtn) zoomOutAdminCreditCardFinderBtn.textContent = "Zoom Out";
  renderAdminCreditCardFinderResults();
  adminCreditCardFinderDialog.showModal();
  adminCreditCardCharge?.focus();
}
function renderAdminMonthlyExpendituresDialog() {
  if (!adminMonthlyExpendituresBody) return;
  const month = state.billMonth || defaultBillMonth();
  const entries = getMonthlyExpendituresForMonth(month);
  const total = entries.reduce((sum, entry) => sum + normalizeMoney(entry.amount), 0);
  const categoryOptions = ["Food / groceries", "Dining / family meals", "Home / repairs", "Household", "Other"];
  adminMonthlyExpendituresBody.innerHTML = `
    <div class="admin-monthly-expenditures-summary">
      <span>${escapeHtml(formatBudgetMonthLabel(month))}</span>
      <strong>${escapeHtml(formatCurrency(total))}</strong>
      <small>Separate from MBF and regular bills</small>
    </div>
    <div class="admin-monthly-expenditures-table-wrap">
      <table class="admin-monthly-expenditures-table">
        <thead><tr><th>Date</th><th>Category</th><th>Merchant</th><th>Description</th><th>Amount</th><th></th></tr></thead>
        <tbody>
          ${entries.length ? entries.map(entry => `
            <tr data-admin-expenditure-id="${escapeAttribute(entry.id)}">
              <td><input type="date" data-admin-expenditure-field="date" value="${escapeAttribute(entry.date)}" aria-label="Expenditure date"></td>
              <td><select data-admin-expenditure-field="category" aria-label="Expenditure category">${categoryOptions.map(category => `<option value="${escapeAttribute(category)}"${category === entry.category ? " selected" : ""}>${escapeHtml(category)}</option>`).join("")}</select></td>
              <td><input type="text" data-admin-expenditure-field="merchant" value="${escapeAttribute(entry.merchant)}" aria-label="Merchant"></td>
              <td><input type="text" data-admin-expenditure-field="description" value="${escapeAttribute(entry.description)}" aria-label="Description"></td>
              <td><input type="text" inputmode="decimal" data-admin-expenditure-field="amount" value="${escapeAttribute(formatCurrencyInputValue(entry.amount))}" aria-label="Expenditure amount"></td>
              <td><button type="button" class="delete-admin-expenditure" aria-label="Delete expenditure">Delete</button></td>
            </tr>`).join("") : '<tr><td colspan="6" class="admin-monthly-expenditures-empty">No expenditures recorded for this month.</td></tr>'}
        </tbody>
      </table>
    </div>`;
  adminMonthlyExpendituresBody.querySelectorAll(".delete-admin-expenditure").forEach(button => {
    button.addEventListener("click", () => {
      const row = button.closest("[data-admin-expenditure-id]");
      const id = row?.dataset.adminExpenditureId;
      if (!id || !isAdminClient() || !ensureCurrentUser("delete monthly expenditure")) return;
      const entries = [...adminMonthlyExpendituresBody.querySelectorAll("[data-admin-expenditure-id]")]
        .filter(currentRow => currentRow.dataset.adminExpenditureId !== id)
        .map(currentRow => normalizeMonthlyExpenditure({
          id: currentRow.dataset.adminExpenditureId,
          date: currentRow.querySelector('[data-admin-expenditure-field="date"]')?.value,
          category: currentRow.querySelector('[data-admin-expenditure-field="category"]')?.value,
          merchant: currentRow.querySelector('[data-admin-expenditure-field="merchant"]')?.value,
          description: currentRow.querySelector('[data-admin-expenditure-field="description"]')?.value,
          amount: currentRow.querySelector('[data-admin-expenditure-field="amount"]')?.value
        }))
        .filter(Boolean);
      state.monthlyExpenditures = normalizeMonthlyExpendituresMap(state.monthlyExpenditures);
      state.monthlyExpenditures[month] = entries;
      saveState();
      renderAdminMonthlyExpendituresDialog();
      showExpenditureSaveFeedback(saveAdminMonthlyExpendituresBtn, true);
    });
  });
}

function saveAdminMonthlyExpenditures() {
  if (!isAdminClient() || !ensureCurrentUser("save monthly expenditures")) return false;
  const month = state.billMonth || defaultBillMonth();
  const entries = [...(adminMonthlyExpendituresBody?.querySelectorAll("[data-admin-expenditure-id]") || [])]
    .map(row => normalizeMonthlyExpenditure({
      id: row.dataset.adminExpenditureId,
      date: row.querySelector('[data-admin-expenditure-field="date"]')?.value,
      category: row.querySelector('[data-admin-expenditure-field="category"]')?.value,
      merchant: row.querySelector('[data-admin-expenditure-field="merchant"]')?.value,
      description: row.querySelector('[data-admin-expenditure-field="description"]')?.value,
      amount: row.querySelector('[data-admin-expenditure-field="amount"]')?.value
    }))
    .filter(Boolean);
  state.monthlyExpenditures = normalizeMonthlyExpendituresMap(state.monthlyExpenditures);
  state.monthlyExpenditures[month] = entries;
  saveState();
  renderAdminMonthlyExpendituresDialog();
  return true;
}

function addAdminMonthlyExpenditure() {
  if (!isAdminClient() || !saveAdminMonthlyExpenditures()) return;
  const month = state.billMonth || defaultBillMonth();
  const today = new Date().toISOString().slice(0, 10);
  getMonthlyExpendituresForMonth(month).push(normalizeMonthlyExpenditure({
    id: crypto.randomUUID(),
    date: today.startsWith(month) ? today : `${month}-01`,
    category: "Other",
    merchant: "",
    description: "",
    amount: 0
  }));
  saveState();
  renderAdminMonthlyExpendituresDialog();
}

function parseExpenditureCsv(text, sourceName) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index <= text.length; index += 1) {
    const char = text[index] ?? "\n";
    if (char === '"') {
      if (quoted && text[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      row.push(value.trim());
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(value.trim());
      if (row.some(cell => cell)) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }
  return rows.map((row, index) => {
    if (row.length < 4) throw new Error(`${sourceName}, row ${index + 1} needs Date, Vendor, Item Purchase, and Amount.`);
    const dateMatch = String(row[0] || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!dateMatch) {
      if (index === 0 && /date/i.test(row[0] || "")) return null;
      throw new Error(`${sourceName}, row ${index + 1} has an invalid date. Use MM/DD/YYYY.`);
    }
    const date = `${dateMatch[3]}-${dateMatch[1].padStart(2, "0")}-${dateMatch[2].padStart(2, "0")}`;
    const amount = normalizeMoney(normalizeCurrencyCell(row[3]));
    if (!row[1] || !row[2] || !Number.isFinite(amount)) throw new Error(`${sourceName}, row ${index + 1} is incomplete.`);
    return normalizeMonthlyExpenditure({ id: crypto.randomUUID(), date, category: "Other", merchant: row[1], description: row[2], amount });
  }).filter(Boolean);
}

async function importAdminMonthlyExpendituresFromFolder() {
  if (!isAdminClient() || !ensureCurrentUser("import monthly expenditures")) return;
  if (typeof window.showDirectoryPicker !== "function") {
    alert("CSV folder import requires Edge or Chrome on this computer. Open the dashboard there, then click Import CSV Folder.");
    return;
  }
  let directory;
  try {
    const savedDirectory = await getExpenditureImportDirectoryHandle();
    directory = await window.showDirectoryPicker({
      mode: "readwrite",
      id: "admin-expenditures-import",
      ...(savedDirectory ? { startIn: savedDirectory } : { startIn: "documents" })
    });
    await saveExpenditureImportDirectoryHandle(directory);
  } catch (error) {
    if (error?.name !== "AbortError") alert(`Could not open the Import Folder: ${error.message}`);
    return;
  }
  const imported = [];
  const failures = [];
  for await (const [name, handle] of directory.entries()) {
    if (handle.kind !== "file" || !/\.csv$/i.test(name)) continue;
    try {
      const entries = parseExpenditureCsv(await (await handle.getFile()).text(), name);
      if (!entries.length) throw new Error(`${name} has no expenditure rows.`);
      state.monthlyExpenditures = normalizeMonthlyExpendituresMap(state.monthlyExpenditures);
      entries.forEach(entry => {
        const month = entry.date.slice(0, 7);
        state.monthlyExpenditures[month] = state.monthlyExpenditures[month] || [];
        state.monthlyExpenditures[month].push(entry);
      });
      saveState();
      await directory.removeEntry(name);
      imported.push({ name, count: entries.length });
    } catch (error) {
      failures.push(`${name}: ${error.message}`);
    }
  }
  renderAdminMonthlyExpendituresDialog();
  const importedCount = imported.reduce((sum, item) => sum + item.count, 0);
  if (!importedCount && !failures.length) alert("No CSV files were found in the selected Import Folder.");
  else alert(`Imported ${importedCount} expenditure record(s) from ${imported.length} CSV file(s).${failures.length ? `\n\nFiles left in the folder:\n${failures.join("\n")}` : " Source file(s) were deleted."}`);
}

function showExpenditureSaveFeedback(button, saved) {
  if (!button) return;
  button.classList.remove("is-saved");
  button.classList.add("is-pressed");
  window.setTimeout(() => button.classList.remove("is-pressed"), 160);
  if (!saved) return;
  const label = button.dataset.defaultLabel || button.textContent;
  button.dataset.defaultLabel = label;
  button.textContent = "Saved";
  button.classList.add("is-saved");
  window.setTimeout(() => {
    button.textContent = label;
    button.classList.remove("is-saved");
  }, 1400);
}
function restoreAdminMonthlyExpendituresFromBackup() {
  if (!isAdminClient() || !ensureCurrentUser("restore monthly expenditures")) return;
  const payload = currentJsonBackupPayload;
  if (!payload) {
    alert("Choose the Admin backup JSON first, then reopen Monthly Expenditures to restore its saved records.");
    return;
  }
  const month = state.billMonth || defaultBillMonth();
  const snapshots = [
    { dateKey: getDailyBackupDateKey(payload.savedAt || ""), savedAt: payload.savedAt || "", state: payload.state || {} },
    ...(Array.isArray(payload.dailySnapshots) ? payload.dailySnapshots.map(normalizeDailyBackupEntry).filter(Boolean) : [])
  ];
  const source = snapshots
    .map(snapshot => ({
      ...snapshot,
      entries: normalizeMonthlyExpendituresMap(snapshot.state?.monthlyExpenditures)[month] || []
    }))
    .filter(snapshot => snapshot.entries.length)
    .sort((left, right) => String(right.savedAt || right.dateKey).localeCompare(String(left.savedAt || left.dateKey)))[0];
  if (!source) {
    alert(`No saved ${formatBudgetMonthLabel(month)} expenditures were found in this backup.`);
    return;
  }
  const dateLabel = source.dateKey || formatDateTime(source.savedAt);
  if (!confirm(`Restore ${source.entries.length} ${formatBudgetMonthLabel(month)} expenditure record(s) from the ${dateLabel} backup? Bills and other dashboard data will not change.`)) return;
  state.monthlyExpenditures = normalizeMonthlyExpendituresMap(state.monthlyExpenditures);
  state.monthlyExpenditures[month] = structuredClone(source.entries);
  saveState();
  renderAdminMonthlyExpendituresDialog();
  alert(`Restored ${source.entries.length} ${formatBudgetMonthLabel(month)} expenditure record(s) from ${dateLabel}.`);
}
function openAdminMonthlyExpenditures() {
  if (!isAdminClient() || !adminMonthlyExpendituresDialog) return;
  renderAdminMonthlyExpendituresDialog();
  adminMonthlyExpendituresDialog.showModal();
}
function getBillBalanceHistory(bill) {
  if (!bill) return [];
  const key = String(bill.templateKey || buildBudgetBillTemplateKey(bill.name) || "").trim().toLowerCase();
  const name = String(bill.name || "").trim().toLowerCase();
  const currentMonth = defaultBillMonth();
  return Object.entries(state.monthlyBudgets || {})
    .filter(([month]) => month >= BILL_BALANCE_HISTORY_START_MONTH && month <= currentMonth)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([month, budget]) => {
      const historicalBill = (budget?.bills || []).map(normalizeBill).find(candidate => {
        const candidateKey = String(candidate.templateKey || buildBudgetBillTemplateKey(candidate.name) || "").trim().toLowerCase();
        return candidateKey === key || String(candidate.name || "").trim().toLowerCase() === name;
      });
      if (!historicalBill) return null;
      const previousBalance = normalizeMoney(historicalBill.previousBalance ?? historicalBill.currentBalance);
      const aprText = String(historicalBill.apr ?? "").trim();
      const hasApr = /\d/.test(aprText);
      return { month, previousBalance, currentBalance: normalizeMoney(historicalBill.currentBalance), paidAmount: normalizeMoney(historicalBill.paidAmount), apr: parseAprNumber(aprText), hasApr, estimatedInterest: hasApr ? calculateMonthlyInterestPortion(previousBalance, aprText) : null };
    })
    .filter(Boolean);
}

function getBillCurrentBalanceObservation(bill, targetMonth = state.billMonth || defaultBillMonth()) {
  if (!bill) return { value: "", title: "No bill is available for balance-history lookup." };
  const key = String(bill.templateKey || buildBudgetBillTemplateKey(bill.name) || "").trim().toLowerCase();
  const name = String(bill.name || "").trim().toLowerCase();
  const balances = Object.entries(state.monthlyBudgets || {})
    .filter(([month]) => month <= targetMonth)
    .sort(([left], [right]) => right.localeCompare(left))
    .map(([month, budget]) => {
      const historicalBill = (budget?.bills || []).map(normalizeBill).find(candidate => {
        const candidateKey = String(candidate.templateKey || buildBudgetBillTemplateKey(candidate.name) || "").trim().toLowerCase();
        return candidateKey === key || String(candidate.name || "").trim().toLowerCase() === name;
      });
      if (!historicalBill || !Number.isFinite(Number(historicalBill.currentBalance))) return null;
      return { month, balance: normalizeMoney(historicalBill.currentBalance) };
    })
    .filter(Boolean)
    .slice(0, 3);
  return {
    value: balances.map(entry => `${formatBudgetMonthLabel(entry.month).slice(0, 3)} ${formatCurrency(entry.balance)}`).join(" · "),
    title: balances.length
      ? `${bill.name || "This bill"} — saved current balances, newest first:\n${balances.map(entry => `${formatBudgetMonthLabel(entry.month)}: ${formatCurrency(entry.balance)}`).join("\n")}\nTap to open full balance history. These balances do not indicate payment status.`
      : `${bill.name || "This bill"} — no saved current-balance history is available.`
  };
}

function buildHistoryLineChart(points, label = "History chart", vivid = false) {
  if (!points.length) return "";
  const width = 720;
  const height = vivid ? 224 : 200;
  const padding = { top: 22, right: 24, bottom: 42, left: 78 };
  const values = points.map(point => normalizeMoney(point.value));
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const span = Math.max(1, rawMax - rawMin);
  const min = Math.max(0, rawMin - span * .12);
  const max = rawMax + span * .12;
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const x = index => padding.left + (points.length === 1 ? plotWidth / 2 : (index / (points.length - 1)) * plotWidth);
  const y = value => padding.top + ((max - value) / Math.max(1, max - min)) * plotHeight;
  const path = points.map((point, index) => `${index ? "L" : "M"}${x(index).toFixed(1)},${y(point.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(points.length - 1).toFixed(1)},${(padding.top + plotHeight).toFixed(1)} L${x(0).toFixed(1)},${(padding.top + plotHeight).toFixed(1)} Z`;
  const grid = [0, .5, 1].map(fraction => {
    const value = max - (max - min) * fraction;
    const yPosition = padding.top + plotHeight * fraction;
    return `<g><line x1="${padding.left}" x2="${width - padding.right}" y1="${yPosition}" y2="${yPosition}" class="history-chart-grid"></line><text x="${padding.left - 8}" y="${yPosition + 4}" text-anchor="end" class="history-chart-axis">${escapeHtml(formatCurrency(value))}</text></g>`;
  }).join("");
  const verticalGrid = vivid ? points.map((point, index) => `<line x1="${x(index)}" x2="${x(index)}" y1="${padding.top}" y2="${padding.top + plotHeight}" class="history-chart-grid history-chart-grid-vertical"></line>`).join("") : "";
  const dots = points.map((point, index) => `<g><circle cx="${x(index)}" cy="${y(point.value)}" r="${vivid && index === points.length - 1 ? 6 : 4}" class="history-chart-dot${vivid && index === points.length - 1 ? " history-chart-dot-latest" : ""}"><title>${escapeHtml(`${point.fullLabel || point.label}: ${formatCurrency(point.value)}`)}</title></circle>${point.label ? `<text x="${x(index)}" y="${height - 12}" text-anchor="middle" class="history-chart-axis">${escapeHtml(point.label)}</text>` : ""}</g>`).join("");
  const vividMarkup = vivid ? `<defs><linearGradient id="bill-history-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#21a68e" stop-opacity=".4"/><stop offset="100%" stop-color="#21a68e" stop-opacity=".04"/></linearGradient></defs><path d="${area}" class="history-chart-area"></path>` : "";
  return `<svg class="history-line-chart${vivid ? " bill-history-vivid-chart" : ""}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttribute(label)}">${vividMarkup}${verticalGrid}${grid}<path d="${path}" class="history-chart-line"></path>${dots}</svg>`;
}

function historyYears(points) {
  return [...new Set(points.map(point => String(point.month || "").slice(0, 4)).filter(year => /^\d{4}$/.test(year)))].sort((a, b) => b.localeCompare(a));
}

function getYearlyAllBillSeries() {
  const full = getAllBillBalanceSeries();
  const years = historyYears(full.flatMap(item => item.history));
  if (!years.includes(allBillHistoryYear)) allBillHistoryYear = years[0];
  return {
    years,
    all: full.map(item => ({
      ...item,
      history: item.history.filter(point => point.month.startsWith(allBillHistoryYear)),
      points: item.points.filter(point => point.month.startsWith(allBillHistoryYear))
    })).filter(item => item.history.length)
  };
}

function buildHistoryYearPicker(years, selected, attribute) {
  return `<label class="bill-history-year-picker">Year <select ${attribute} aria-label="Choose history year">${years.map(year => `<option value="${year}"${year === selected ? " selected" : ""}>${year}</option>`).join("")}</select></label>`;
}

function renderBillBalanceHistoryDialog() {
  if (!billBalanceHistoryBody) return;
  const bill = state.bills.find(item => (item.templateKey || buildBudgetBillTemplateKey(item.name)) === activeBillBalanceHistoryKey) || state.bills.find(item => item.id === activeBillBalanceHistoryKey);
  const navigable = state.bills.filter(item => getBillBalanceHistory(item).length);
  const currentIndex = navigable.findIndex(item => (item.templateKey || buildBudgetBillTemplateKey(item.name) || item.id) === activeBillBalanceHistoryKey);
  const previousButton = document.querySelector("#previousBillBalanceHistory");
  const nextButton = document.querySelector("#nextBillBalanceHistory");
  if (previousButton) previousButton.disabled = currentIndex <= 0;
  if (nextButton) nextButton.disabled = currentIndex < 0 || currentIndex >= navigable.length - 1;
  const position = document.querySelector("#billBalanceHistoryPosition");
  if (position) position.textContent = currentIndex < 0 ? "" : `${currentIndex + 1} of ${navigable.length}`;
  if (!bill) { billBalanceHistoryBody.innerHTML = '<p class="documents-note">This bill is not available in the selected month.</p>'; return; }
  const history = getBillBalanceHistory(bill);
  if (!history.length) {
    if (billBalanceHistoryTitle) billBalanceHistoryTitle.textContent = `${bill.name || "Bill"} Balance History`;
    billBalanceHistoryBody.innerHTML = '<p class="documents-note">No saved monthly balance is available for this bill. New monthly saves will add points to this chart.</p>';
    return;
  }
  const years = historyYears(history);
  if (!years.includes(billBalanceHistoryYear)) billBalanceHistoryYear = years[0];
  const halves = [...new Set(history.filter(point => point.month.startsWith(billBalanceHistoryYear)).map(point => Number(point.month.slice(5, 7)) <= 6 ? "1" : "2"))];
  if (!halves.includes(billBalanceHistoryHalf)) billBalanceHistoryHalf = halves.at(-1) || "1";
  const shownHistory = history.filter(point => billBalanceHistoryRange === "all" ||
    (point.month.startsWith(billBalanceHistoryYear) && (billBalanceHistoryRange === "year" || (Number(point.month.slice(5, 7)) <= 6 ? "1" : "2") === billBalanceHistoryHalf)));
  const first = shownHistory[0];
  const latest = shownHistory.at(-1);
  const prior = shownHistory.at(-2);
  const rangeLabel = billBalanceHistoryRange === "all" ? "all saved history" : billBalanceHistoryRange === "half" ? `${billBalanceHistoryHalf === "1" ? "January–June" : "July–December"} ${billBalanceHistoryYear}` : billBalanceHistoryYear;
  const overallChange = latest.currentBalance - first.currentBalance;
  const recentChange = prior ? latest.currentBalance - prior.currentBalance : 0;
  const trend = !prior ? "Only one saved month" : recentChange < 0 ? "Balance falling" : recentChange > 0 ? "Balance rising" : "Balance unchanged";
  const trendClass = !prior || recentChange === 0 ? "flat" : recentChange < 0 ? "down" : "up";
  const trendIcon = !prior || recentChange === 0 ? "→" : recentChange < 0 ? "↘" : "↗";
  if (billBalanceHistoryTitle) billBalanceHistoryTitle.textContent = `${bill.name || "Bill"} Balance History`;
  billBalanceHistoryBody.innerHTML = history.length ? `
    <div class="bill-history-summary"><span>Showing ${escapeHtml(formatBudgetMonthLabel(first.month))}–${escapeHtml(formatBudgetMonthLabel(latest.month))} · ${shownHistory.length} saved month${shownHistory.length === 1 ? "" : "s"}</span><strong>End balance: ${escapeHtml(formatCurrency(latest.currentBalance))}</strong><span>${escapeHtml(formatSignedCurrency(overallChange))} within this selection</span></div>
    <div class="bill-history-trend ${trendClass}"><span class="bill-history-trend-icon" aria-hidden="true">${trendIcon}</span><strong>${trend}</strong><span>${prior ? `${escapeHtml(formatSignedCurrency(recentChange))} from ${escapeHtml(formatBudgetMonthLabel(prior.month))} to ${escapeHtml(formatBudgetMonthLabel(latest.month))}` : "Save another month to show a trend"}</span></div>
    <div class="bill-history-range-controls"><label class="bill-history-year-picker">Range <select data-bill-history-range aria-label="Choose balance history range"><option value="year"${billBalanceHistoryRange === "year" ? " selected" : ""}>Year</option><option value="half"${billBalanceHistoryRange === "half" ? " selected" : ""}>6 months</option><option value="all"${billBalanceHistoryRange === "all" ? " selected" : ""}>All saved data</option></select></label>${billBalanceHistoryRange !== "all" ? buildHistoryYearPicker(years, billBalanceHistoryYear, 'data-bill-history-year') : ""}${billBalanceHistoryRange === "half" ? `<label class="bill-history-year-picker">Period <select data-bill-history-half aria-label="Choose six-month period">${halves.map(half => `<option value="${half}"${half === billBalanceHistoryHalf ? " selected" : ""}>${half === "1" ? "Jan–Jun" : "Jul–Dec"}</option>`).join("")}</select></label>` : ""}</div>
    ${buildHistoryLineChart(shownHistory.map((point, index) => ({ label: billBalanceHistoryRange === "all" ? (point.month.endsWith("-01") || index === 0 || index === shownHistory.length - 1 ? `${formatBudgetMonthLabel(point.month).slice(0, 3)} ${point.month.slice(2, 4)}` : "") : formatBudgetMonthLabel(point.month).slice(0, 3), fullLabel: formatBudgetMonthLabel(point.month), value: point.currentBalance })), `${bill.name} current balance history for ${rangeLabel}`, true)}
    <div class="bill-history-table-wrap"><table class="bill-history-table"><thead><tr><th>Month</th><th>Previous balance</th><th>Current balance</th><th>Paid</th></tr></thead><tbody>${[...shownHistory].reverse().map(point => `<tr><td>${escapeHtml(formatBudgetMonthLabel(point.month))}</td><td>${escapeHtml(formatCurrency(point.previousBalance))}</td><td>${escapeHtml(formatCurrency(point.currentBalance))}</td><td>${escapeHtml(formatCurrency(point.paidAmount))}</td></tr>`).join("")}</tbody></table></div>` : '<p class="documents-note">No saved monthly balance is available for this bill.</p>';
}

function navigateBillBalanceHistory(step) {
  const navigable = state.bills.filter(item => getBillBalanceHistory(item).length);
  const currentIndex = navigable.findIndex(item => (item.templateKey || buildBudgetBillTemplateKey(item.name) || item.id) === activeBillBalanceHistoryKey);
  const nextBill = navigable[currentIndex + step];
  if (!nextBill) return;
  activeBillBalanceHistoryKey = nextBill.templateKey || buildBudgetBillTemplateKey(nextBill.name) || nextBill.id;
  renderBillBalanceHistoryDialog();
}

function openBillBalanceHistory(bill) {
  if (!isAdminClient() || !bill || !billBalanceHistoryDialog) return;
  activeBillBalanceHistoryKey = bill.templateKey || buildBudgetBillTemplateKey(bill.name) || bill.id;
  billBalanceHistoryYear = null;
  billBalanceHistoryRange = "year";
  billBalanceHistoryHalf = "2";
  renderBillBalanceHistoryDialog();
  billBalanceHistoryDialog.showModal();
}

function getAllBillBalanceSeries() {
  const seen = new Set();
  return state.bills.map(bill => {
    const key = String(bill.templateKey || buildBudgetBillTemplateKey(bill.name) || bill.id).toLowerCase();
    if (seen.has(key)) return null;
    seen.add(key);
    const history = getBillBalanceHistory(bill);
    const baseline = history.find(point => point.currentBalance > 0);
    return { key, name: bill.name || "Unnamed bill", history, baseline: baseline?.currentBalance || 0, baselineMonth: baseline?.month || "",
      points: baseline ? history.filter(point => point.month >= baseline.month).map(point => ({ month: point.month, actual: point.currentBalance, value: point.currentBalance / baseline.currentBalance * 100 })) : [] };
  }).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name));
}

function buildAllBillBalanceChart(series, months) {
  if (!series.length || !months.length) return '<p class="documents-note">Select a bill with a saved nonzero balance to view the chart.</p>';
  const fullScreen = allBillBalanceHistoryDialog?.classList.contains("is-fullscreen");
  const width = fullScreen ? Math.max(520, window.innerWidth - (window.innerWidth <= 850 ? 50 : Math.max(300, window.innerWidth * .24))) : 900;
  const height = fullScreen ? Math.max(390, window.innerHeight - 275) : 390;
  const left = 64, right = 26, top = 24, bottom = 44;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const values = series.flatMap(item => item.points.map(point => point.value));
  const scale = value => allBillHistoryScale === "adaptive" ? Math.asinh((value - 100) / 5) : value;
  const unscale = value => allBillHistoryScale === "adaptive" ? 100 + 5 * Math.sinh(value) : value;
  const scaledValues = [scale(100), ...values.map(scale)];
  const rawMin = Math.min(...scaledValues), rawMax = Math.max(...scaledValues);
  const pad = Math.max(allBillHistoryScale === "adaptive" ? .1 : .5, (rawMax - rawMin) * .06);
  const min = rawMin - pad, max = rawMax + pad;
  const x = month => left + (months.length === 1 ? plotWidth / 2 : months.indexOf(month) / (months.length - 1) * plotWidth);
  const y = value => top + (max - scale(value)) / Math.max(.001, max - min) * plotHeight;
  const palette = ["#0866a8", "#ce4c2a", "#148257", "#8048a4", "#ba8610", "#d23d83", "#167b91", "#a45321", "#425dbb", "#68872a", "#b04456", "#147fbe"];
  const gridValues = Array.from({ length: 7 }, (_, index) => unscale(min + (max - min) * index / 6));
  const horizontal = [...gridValues.filter(value => Math.abs(y(value) - y(100)) > 14), 100].sort((a, b) => a - b).map(value => `<g><line x1="${left}" x2="${width - right}" y1="${y(value)}" y2="${y(value)}" class="all-bill-chart-grid${Math.abs(value - 100) < .001 ? " baseline" : ""}"/><text x="${left - 9}" y="${y(value) + 4}" text-anchor="end" class="all-bill-chart-axis">${value.toFixed(1)}</text></g>`).join("");
  const vertical = months.map(month => `<g><line x1="${x(month)}" x2="${x(month)}" y1="${top}" y2="${height - bottom}" class="all-bill-chart-grid vertical"/><text x="${x(month)}" y="${height - 14}" text-anchor="middle" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(month).slice(0, 3))}</text></g>`).join("");
  const lines = series.map((item, index) => {
    const color = item.color || palette[index % palette.length];
    const path = item.points.map((point, pointIndex) => `${pointIndex ? "L" : "M"}${x(point.month).toFixed(1)},${y(point.value).toFixed(1)}`).join(" ");
    const dots = item.points.map(point => `<circle cx="${x(point.month)}" cy="${y(point.value)}" r="5" fill="${color}" stroke="#fff" stroke-width="2" class="all-bill-chart-point" data-history-key="${escapeAttribute(item.key)}" data-history-month="${escapeAttribute(point.month)}"><title>${escapeHtml(`${item.name} · ${formatBudgetMonthLabel(point.month)}: $${point.value.toFixed(2)} relative to $100; actual ${formatCurrency(point.actual)}`)}</title></circle>`).join("");
    return `<g class="all-bill-chart-series" data-series-key="${escapeAttribute(item.key)}"><path d="${path}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="${path}" fill="none" stroke="transparent" stroke-width="16" class="all-bill-chart-hit"><title>${escapeHtml(item.name)}</title></path>${dots}</g>`;
  }).join("");
  return `<svg class="all-bill-balance-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="All Admin bill balances, each indexed to $100 at its first saved nonzero balance. ${allBillHistoryScale === "adaptive" ? "Adaptive vertical scale expands differences near $100." : "Linear vertical scale."}"><rect x="${left}" y="${top}" width="${plotWidth}" height="${plotHeight}" class="all-bill-chart-plot"/>${vertical}${horizontal}${lines}</svg>`;
}

function getBillProgressTone(value) {
  const displayed = Math.round(value * 10) / 10;
  if (displayed > 100) return "is-red";
  if (displayed >= 90) return "is-burgundy";
  if (displayed >= 79) return "is-blue";
  if (displayed >= 78) return "is-orange";
  if (displayed >= 60) return "is-yellow";
  return "is-green";
}

function buildAllBillSmallMultiples(series, months) {
  if (!series.length) return '<p class="documents-note">Select bills to display their individual charts.</p>';
  const width = 420, height = 132, left = 42, right = 15, top = 14, bottom = 27;
  const x = month => left + (months.length === 1 ? (width - left - right) / 2 : months.indexOf(month) / (months.length - 1) * (width - left - right));
  return `<div class="all-bill-small-grid">${series.map(item => {
    const values = item.points.map(point => point.value);
    const low = Math.min(100, ...values), high = Math.max(100, ...values);
    const pad = Math.max(.5, (high - low) * .14);
    const y = value => top + (high + pad - value) / Math.max(.01, high - low + 2 * pad) * (height - top - bottom);
    const path = item.points.map((point, index) => `${index ? "L" : "M"}${x(point.month).toFixed(1)},${y(point.value).toFixed(1)}`).join(" ");
    const latest = item.points.at(-1);
    const direction = latest.value < 100 ? "down" : latest.value > 100 ? "up" : "flat";
    const indexTip = `${item.name}: ${formatBudgetMonthLabel(latest.month)} balance ${formatCurrency(latest.actual)} ÷ first nonzero saved balance ${formatCurrency(item.baseline)} (${formatBudgetMonthLabel(item.baselineMonth)}) × 100 = ${latest.value.toFixed(1)} / 100. The selected year does not reset this baseline.`;
    return `<article class="all-bill-small-card ${direction}" data-detail-key="${escapeAttribute(item.key)}"><header><span class="all-bill-history-swatch" style="background:${item.color}"></span><strong>${escapeHtml(item.name)}</strong><span class="bill-index-value ${getBillProgressTone(latest.value)}" title="${escapeAttribute(indexTip)}" aria-label="${escapeAttribute(indexTip)}" tabindex="0">${latest.value.toFixed(1)} / 100</span></header><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttribute(`${item.name} indexed balance history`)}"><line x1="${left}" x2="${width - right}" y1="${y(100)}" y2="${y(100)}" class="all-bill-chart-grid baseline"/><text x="${left - 4}" y="${y(100) - 3}" text-anchor="end" class="all-bill-chart-axis">100</text>${months.map(month => `<line x1="${x(month)}" x2="${x(month)}" y1="${top}" y2="${height - bottom}" class="all-bill-chart-grid vertical"/>`).join("")}<path d="${path}" fill="none" stroke="${item.color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${item.points.map(point => `<circle cx="${x(point.month)}" cy="${y(point.value)}" r="4.5" fill="${item.color}" stroke="#fff" stroke-width="1.5" class="all-bill-chart-point" data-history-key="${escapeAttribute(item.key)}" data-history-month="${escapeAttribute(point.month)}"><title>${escapeHtml(`${formatBudgetMonthLabel(point.month)}: ${formatCurrency(point.actual)} ÷ ${formatCurrency(item.baseline)} (${formatBudgetMonthLabel(item.baselineMonth)}) × 100 = ${point.value.toFixed(1)} / 100`)}</title></circle>`).join("")}<text x="${left}" y="${height - 7}" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(item.points[0].month).slice(0, 3))}</text><text x="${width - right}" y="${height - 7}" text-anchor="end" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(latest.month).slice(0, 3))}</text></svg><footer title="${escapeAttribute(indexTip)}">${latest.value < 100 ? "↘" : latest.value > 100 ? "↗" : "→"} ${Math.abs(latest.value - 100).toFixed(1)}% since ${escapeHtml(formatBudgetMonthLabel(item.baselineMonth))} · ${escapeHtml(formatCurrency(latest.actual))} now</footer></article>`;
  }).join("")}</div>`;
}

function buildAllBillRankingChart(series) {
  if (!series.length) return '<p class="documents-note">Select bills to compare their latest progress.</p>';
  const ranked = [...series].sort((a, b) => a.points.at(-1).value - b.points.at(-1).value);
  const largest = Math.max(1, ...ranked.map(item => Math.abs(item.points.at(-1).value - 100)));
  return `<div class="all-bill-ranking" role="img" aria-label="Bills ranked by percentage change from their first saved balance"><div class="all-bill-ranking-head"><span>Balance fell most</span><span>Starting value: $100</span><span>Balance rose most</span></div>${ranked.map(item => {
    const latest = item.points.at(-1), change = latest.value - 100;
    const width = Math.max(2, Math.abs(change) / largest * 48);
    return `<div class="all-bill-ranking-row" data-detail-key="${escapeAttribute(item.key)}" title="${escapeAttribute(`${item.name}: ${latest.value.toFixed(2)} per $100; actual ${formatCurrency(latest.actual)}`)}"><strong>${escapeHtml(item.name)}</strong><div class="all-bill-ranking-track"><span class="all-bill-ranking-center"></span><span class="all-bill-ranking-bar ${change <= 0 ? "down" : "up"}" style="width:${width}%;${change <= 0 ? `right:50%` : `left:50%`};background:${item.color}"></span></div><b>${change < 0 ? "−" : change > 0 ? "+" : ""}${Math.abs(change).toFixed(1)}%</b></div>`;
  }).join("")}</div>`;
}

function buildAllBillInterestChart(series, months) {
  const available = series.filter(item => item.history.some(point => point.hasApr));
  if (!available.length) return '<p class="documents-note">No selected bills have saved APR values. Select a bill with an APR to view estimated interest.</p>';
  const width = 420, height = 152, left = 53, right = 16, top = 16, bottom = 29;
  const x = month => left + (months.length === 1 ? (width - left - right) / 2 : months.indexOf(month) / (months.length - 1) * (width - left - right));
  return `<div class="all-bill-small-grid">${available.map(item => {
    const points = item.history.filter(point => point.hasApr);
    const maxInterest = Math.max(1, ...points.map(point => point.estimatedInterest));
    const y = value => top + (maxInterest * 1.12 - value) / (maxInterest * 1.12) * (height - top - bottom);
    const path = points.map((point, index) => `${index ? "L" : "M"}${x(point.month).toFixed(1)},${y(point.estimatedInterest).toFixed(1)}`).join(" ");
    const latest = points.at(-1), first = points[0];
    const total = points.reduce((sum, point) => sum + point.estimatedInterest, 0);
    const change = latest.estimatedInterest - first.estimatedInterest;
    const rateOnlyChange = latest.previousBalance * (latest.apr - first.apr) / 1200;
    return `<article class="all-bill-small-card interest-impact-card ${change < -.005 ? "down" : change > .005 ? "up" : "flat"}" data-detail-key="${escapeAttribute(item.key)}"><header><span class="all-bill-history-swatch" style="background:${item.color}"></span><strong title="${escapeAttribute(item.name)}">${escapeHtml(item.name)}</strong><span>${escapeHtml(formatCurrency(latest.estimatedInterest))}/mo</span></header><div class="interest-impact-meta"><span>APR <strong>${latest.apr.toFixed(2)}%</strong>${Math.abs(latest.apr - first.apr) >= .005 ? ` (${latest.apr > first.apr ? "↑" : "↓"}${Math.abs(latest.apr - first.apr).toFixed(2)} points)` : ""}</span><span>${points.length} saved month${points.length === 1 ? "" : "s"}</span></div><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttribute(`${item.name} estimated monthly interest over time`)}"><line x1="${left}" x2="${width - right}" y1="${y(0)}" y2="${y(0)}" class="all-bill-chart-grid baseline"/><line x1="${left}" x2="${width - right}" y1="${y(maxInterest)}" y2="${y(maxInterest)}" class="all-bill-chart-grid"/><text x="${left - 5}" y="${y(maxInterest) + 4}" text-anchor="end" class="all-bill-chart-axis">${Math.round(maxInterest)}</text><text x="${left - 5}" y="${y(0) - 4}" text-anchor="end" class="all-bill-chart-axis">0</text>${months.map(month => `<line x1="${x(month)}" x2="${x(month)}" y1="${top}" y2="${height - bottom}" class="all-bill-chart-grid vertical"/>`).join("")}<path d="${path}" fill="none" stroke="${item.color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${points.map(point => `<circle cx="${x(point.month)}" cy="${y(point.estimatedInterest)}" r="4.5" fill="${item.color}" stroke="#fff" stroke-width="1.5" class="all-bill-chart-point" data-interest-key="${escapeAttribute(item.key)}" data-interest-month="${escapeAttribute(point.month)}"><title>${escapeHtml(`${item.name} · ${formatBudgetMonthLabel(point.month)} · estimated interest ${formatCurrency(point.estimatedInterest)} at ${point.apr.toFixed(2)}% APR on ${formatCurrency(point.previousBalance)}`)}</title></circle>`).join("")}<text x="${left}" y="${height - 7}" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(first.month).slice(0, 3))}</text><text x="${width - right}" y="${height - 7}" text-anchor="end" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(latest.month).slice(0, 3))}</text></svg><footer>Estimated across saved months: <strong>${escapeHtml(formatCurrency(total))}</strong> · ${change < -.005 ? "↘" : change > .005 ? "↗" : "→"} ${escapeHtml(formatCurrency(Math.abs(change)))} / month ${change < -.005 ? "lower" : change > .005 ? "higher" : "change"}<br>APR change alone at latest saved previous balance: <strong>${rateOnlyChange < -.005 ? "−" : rateOnlyChange > .005 ? "+" : ""}${escapeHtml(formatCurrency(Math.abs(rateOnlyChange)))}/month</strong></footer></article>`;
  }).join("")}</div>`;
}

function buildAllBillPaymentChart(series, months) {
  const available = series.filter(item => item.history.length);
  if (!available.length) return '<p class="documents-note">No selected bills have saved monthly payment history.</p>';
  const width = 420, height = 152, left = 53, right = 16, top = 16, bottom = 29;
  const x = month => left + (months.length === 1 ? (width - left - right) / 2 : months.indexOf(month) / (months.length - 1) * (width - left - right));
  return `<div class="all-bill-small-grid">${available.map(item => {
    const points = item.history;
    const maxPaid = Math.max(1, ...points.map(point => point.paidAmount));
    const y = value => top + (maxPaid * 1.12 - value) / (maxPaid * 1.12) * (height - top - bottom);
    const path = points.map((point, index) => `${index ? "L" : "M"}${x(point.month).toFixed(1)},${y(point.paidAmount).toFixed(1)}`).join(" ");
    const latest = points.at(-1), first = points[0];
    const total = points.reduce((sum, point) => sum + point.paidAmount, 0);
    const change = latest.paidAmount - first.paidAmount;
    return `<article class="all-bill-small-card payment-made-card ${change > .005 ? "down" : change < -.005 ? "up" : "flat"}" data-detail-key="${escapeAttribute(item.key)}"><header><span class="all-bill-history-swatch" style="background:${item.color}"></span><strong title="${escapeAttribute(item.name)}">${escapeHtml(item.name)}</strong><span>${escapeHtml(formatCurrency(latest.paidAmount))} paid</span></header><div class="interest-impact-meta"><span>${points.length} saved month${points.length === 1 ? "" : "s"}</span><span>Recorded payments</span></div><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttribute(`${item.name} payments made over time`)}"><line x1="${left}" x2="${width - right}" y1="${y(0)}" y2="${y(0)}" class="all-bill-chart-grid baseline"/><line x1="${left}" x2="${width - right}" y1="${y(maxPaid)}" y2="${y(maxPaid)}" class="all-bill-chart-grid"/><text x="${left - 5}" y="${y(maxPaid) + 4}" text-anchor="end" class="all-bill-chart-axis">${escapeHtml(formatCurrency(maxPaid))}</text><text x="${left - 5}" y="${y(0) - 4}" text-anchor="end" class="all-bill-chart-axis">0</text>${months.map(month => `<line x1="${x(month)}" x2="${x(month)}" y1="${top}" y2="${height - bottom}" class="all-bill-chart-grid vertical"/>`).join("")}<path d="${path}" fill="none" stroke="${item.color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${points.map(point => `<circle cx="${x(point.month)}" cy="${y(point.paidAmount)}" r="4.5" fill="${item.color}" stroke="#fff" stroke-width="1.5" class="all-bill-chart-point" data-payment-key="${escapeAttribute(item.key)}" data-payment-month="${escapeAttribute(point.month)}"><title>${escapeHtml(`${item.name} · ${formatBudgetMonthLabel(point.month)} · payment made ${formatCurrency(point.paidAmount)}`)}</title></circle>`).join("")}<text x="${left}" y="${height - 7}" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(first.month).slice(0, 3))}</text><text x="${width - right}" y="${height - 7}" text-anchor="end" class="all-bill-chart-axis">${escapeHtml(formatBudgetMonthLabel(latest.month).slice(0, 3))}</text></svg><footer>Paid across saved months: <strong>${escapeHtml(formatCurrency(total))}</strong> · Latest versus first: ${change < -.005 ? "−" : change > .005 ? "+" : ""}${escapeHtml(formatCurrency(Math.abs(change)))}</footer></article>`;
  }).join("")}</div>`;
}

function getBillProgressGuidance(item) {
  const latest = item.points.at(-1);
  if (!latest || !item.baseline) return { score: -1, level: "No history", text: "Add a saved nonzero balance to compare this bill over time.", target: "" };
  const latestInterest = item.history.filter(point => point.hasApr).at(-1);
  const previous = item.points.at(-2);
  const recentRise = previous && latest.value > previous.value + .05;
  const displayed = Math.round(latest.value * 10) / 10;
  const targetPercent = displayed > 100 ? 100 : displayed >= 90 ? 89.9 : displayed >= 79 ? 78.9 : displayed >= 78 ? 77.9 : displayed >= 60 ? 59.9 : null;
  const target = targetPercent === null || latest.actual <= 0 ? "" : `About ${formatCurrency(Math.max(0, latest.actual - item.baseline * targetPercent / 100))} less balance to reach the next color band, before new charges or interest.`;
  if (latest.actual <= 0) return { score: 0, level: "At zero", text: "The saved balance is $0. Confirm the account status before redirecting its planned payment.", target: "" };
  const change = latest.value - 100;
  const trend = change > .05 ? `Up ${change.toFixed(1)}% since the first saved month.` : change < -.05 ? `Down ${Math.abs(change).toFixed(1)}% since the first saved month.` : "Near its first saved balance.";
  const rate = latestInterest ? `${latestInterest.apr.toFixed(2)}% APR; about ${formatCurrency(latestInterest.estimatedInterest)} estimated monthly interest.` : "APR is missing, so interest impact cannot be estimated.";
  const action = displayed > 100 ? "Review charges and whether payments are reducing principal." : displayed >= 90 ? "Look for room to reduce principal after required payments." : "Keep the balance moving down and watch for new charges.";
  const score = (displayed > 100 ? 100 + change : displayed >= 90 ? 25 : 0) + (recentRise ? 18 : 0) + (latestInterest?.apr >= 25 ? 18 : 0) + (latestInterest?.estimatedInterest || 0) / 10;
  return { score, level: displayed > 100 ? "Focus first" : score >= 35 ? "Review closely" : "Keep progress", text: `${trend} ${rate} ${action}`, target };
}

function buildAllBillScenario(monthCount, cashRedirect) {
  const cards = state.bills.filter(bill => !isBillPayoffComplete(bill) && ["Credit Card", "Merchant Card"].includes(String(bill.type || ""))).map((bill, index) => ({
    key: String(bill.id || bill.name || index), name: String(bill.name || "Card"), balance: normalizeMoney(bill.currentBalance), due: normalizeMoney(bill.amount), apr: parseAprNumber(bill.apr), hasApr: String(bill.apr ?? "").trim() !== ""
  })).filter(card => card.balance > 0);
  const otherDues = state.bills.filter(bill => !isBillPayoffComplete(bill) && !["Credit Card", "Merchant Card"].includes(String(bill.type || ""))).reduce((sum, bill) => sum + normalizeMoney(bill.amount), 0);
  const mbf = normalizeMoney(state.monthlyBudgetFund);
  const cashUsed = getCurrentMonthlyCashUsed();
  const redirect = Math.min(cashUsed, Math.max(0, normalizeMoney(cashRedirect)));
  const available = Math.max(0, mbf - cashUsed + redirect);
  const projected = new Map(cards.map(card => [card.key, card.balance]));
  const baseline = new Map(projected);
  const rows = [];
  let totalInterest = 0;
  let baselineInterest = 0;
  for (let offset = 0; offset < monthCount; offset += 1) {
    const month = shiftMonthString(state.billMonth, offset + 1);
    const eligible = cards.filter(card => projected.get(card.key) > .005).sort((a, b) => projected.get(b.key) - projected.get(a.key));
    const requested = allBillScenarioFocus.get(offset);
    const focus = eligible.find(card => card.key === requested) || eligible[0] || null;
    const dues = cards.map(card => {
      const opening = projected.get(card.key);
      const interest = opening * card.apr / 1200;
      const minimum = Math.min(opening + interest, card.due);
      const baseOpening = baseline.get(card.key);
      const baseInterest = baseOpening * card.apr / 1200;
      baseline.set(card.key, Math.max(0, baseOpening + baseInterest - Math.min(baseOpening + baseInterest, card.due)));
      baselineInterest += baseInterest;
      totalInterest += interest;
      projected.set(card.key, Math.max(0, opening + interest - minimum));
      return { card, minimum };
    });
    const minimums = dues.reduce((sum, item) => sum + item.minimum, 0) + otherDues;
    const gap = Math.max(0, minimums - available);
    const extra = focus && !gap ? Math.min(projected.get(focus.key), Math.max(0, available - minimums)) : 0;
    if (focus) projected.set(focus.key, Math.max(0, projected.get(focus.key) - extra));
    rows.push({ month, focus, candidates: eligible, available, minimums, gap, extra, balance: [...projected.values()].reduce((a, b) => a + b, 0), baselineBalance: [...baseline.values()].reduce((a, b) => a + b, 0), interest: totalInterest, baselineInterest });
  }
  return { rows, cards, mbf, cashUsed, redirect, otherDues, missing: cards.filter(card => !card.due || !card.hasApr) };
}

function renderAllBillScenario() {
  hideAllBillScenarioTooltip();
  const result = buildAllBillScenario(allBillScenarioMonths, allBillScenarioCashRedirect);
  const { rows, cards, mbf, cashUsed, redirect, missing } = result;
  const final = rows.at(-1);
  const start = cards.reduce((sum, card) => sum + card.balance, 0);
  const maxBalance = Math.max(start, ...rows.map(row => row.baselineBalance), 1);
  const width = 900, height = 240, left = 62, right = 18, top = 20, bottom = 35;
  const x = index => left + index * (width - left - right) / Math.max(1, rows.length);
  const y = value => top + (maxBalance - value) * (height - top - bottom) / maxBalance;
  const scenarioPoints = [[x(0), y(start)], ...rows.map((row, i) => [x(i + 1), y(row.balance)])];
  const baselinePoints = [[x(0), y(start)], ...rows.map((row, i) => [x(i + 1), y(row.baselineBalance)])];
  const points = values => values.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
  const tabs = `<div class="all-bill-history-chart-tabs" role="group" aria-label="Chart type"><button type="button" data-all-history-chart="lines">Trend lines</button><button type="button" data-all-history-chart="panels">Individual charts</button><button type="button" data-all-history-chart="ranking">Ranked change</button><button type="button" data-all-history-chart="interest">Interest impact</button><button type="button" data-all-history-chart="payment">Payment Made</button><button type="button" data-all-history-chart="scenario" aria-pressed="true">Scenario</button></div>`;
  allBillBalanceHistoryBody.innerHTML = `<p class="all-bill-history-explain">Starting with the month after ${escapeHtml(formatBudgetMonthLabel(state.billMonth))}, test a monthly focus-card plan against paying only the saved Due Amt on each card. This estimate does not change bills or Firebase.</p>${tabs}
    <section class="all-bill-scenario"><div class="all-bill-scenario-controls"><label>Months <select data-scenario-months><option value="6" ${allBillScenarioMonths === 6 ? "selected" : ""}>6</option><option value="12" ${allBillScenarioMonths === 12 ? "selected" : ""}>12</option><option value="24" ${allBillScenarioMonths === 24 ? "selected" : ""}>24</option></select></label><label>Monthly Cash Used redirected to card payment <input data-scenario-cash type="number" min="0" max="${cashUsed}" step="10" value="${redirect}"></label><button type="button" data-scenario-reset>Reset monthly choices</button></div>
    <p class="all-bill-scenario-formula">Available for bills each month: ${escapeHtml(formatCurrency(mbf))} MBF − ${escapeHtml(formatCurrency(cashUsed))} Cash Used + ${escapeHtml(formatCurrency(redirect))} redirected = <strong>${escapeHtml(formatCurrency(Math.max(0, mbf - cashUsed + redirect)))}</strong>. Redirecting cash leaves less for other spending.</p>
    ${missing.length ? `<p class="all-bill-scenario-warning">Projection incomplete: ${escapeHtml(missing.map(card => card.name).join(", "))} ${missing.length === 1 ? "has" : "have"} a missing Due Amt or APR. Enter those values before relying on this estimate.</p>` : ""}
    ${rows.some(row => row.gap) ? `<p class="all-bill-scenario-warning">Funding gap: available bill money does not cover saved due amounts in ${rows.filter(row => row.gap).length} projected month(s). This plan is not fully funded.</p>` : ""}
    <div class="all-bill-scenario-stats"><span><b>${escapeHtml(formatCurrency(start))}</b> starting card balances</span><span><b>${escapeHtml(formatCurrency(final?.balance || 0))}</b> focus plan after ${allBillScenarioMonths} months</span><span><b>${escapeHtml(formatCurrency(final?.baselineBalance || 0))}</b> due amounts only</span><span><b>${escapeHtml(formatCurrency(Math.max(0, (final?.baselineBalance || 0) - (final?.balance || 0))))}</b> balance difference</span><span><b>${escapeHtml(formatCurrency(Math.max(0, (final?.baselineInterest || 0) - (final?.interest || 0))))}</b> estimated interest difference</span></div>
    <div class="all-bill-scenario-chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Projected credit card balances, focus plan versus due amounts only"><g class="scenario-grid">${[0,.25,.5,.75,1].map(f => `<line x1="${left}" x2="${width-right}" y1="${y(maxBalance*f)}" y2="${y(maxBalance*f)}"/><text x="${left-7}" y="${y(maxBalance*f)+4}" text-anchor="end">${escapeHtml(formatCurrency(maxBalance*f))}</text>`).join("")}</g><polyline class="scenario-baseline" points="${points(baselinePoints)}"/><polyline class="scenario-focus" points="${points(scenarioPoints)}"/>${rows.map((row,i) => `<circle class="scenario-baseline-point" cx="${x(i+1)}" cy="${y(row.baselineBalance)}" r="5"/>`).join("")}${rows.map((row,i) => `<circle class="scenario-point" cx="${x(i+1)}" cy="${y(row.balance)}" r="5"><title>${escapeHtml(formatBudgetMonthLabel(row.month))}: ${escapeHtml(formatCurrency(row.balance))} focus plan; ${escapeHtml(formatCurrency(row.baselineBalance))} due amounts only</title></circle>`).join("")}</svg><div class="scenario-legend"><span class="focus">Focus plan</span><span class="baseline">Due amounts only</span></div></div>
    <div class="all-bill-scenario-table-wrap"><table class="all-bill-scenario-table"><thead><tr><th>Month</th><th>Focus card</th><th>Available</th><th>Minimums + other bills</th><th>Extra to focus</th><th>Focus plan balance</th><th>Due only balance</th><th>Difference</th></tr></thead><tbody>${rows.map((row,i) => `<tr><td>${escapeHtml(formatBudgetMonthLabel(row.month))}</td><td><select data-scenario-focus="${i}" aria-label="Focus card for ${escapeAttribute(formatBudgetMonthLabel(row.month))}">${row.candidates.map(card => `<option value="${escapeAttribute(card.key)}" ${row.focus?.key === card.key ? "selected" : ""}>${escapeHtml(card.name)} · ${escapeHtml(formatCurrency(card.balance))} now</option>`).join("")}</select></td><td>${escapeHtml(formatCurrency(row.available))}</td><td>${escapeHtml(formatCurrency(row.minimums))}${row.gap ? `<small class="scenario-gap">Gap ${escapeHtml(formatCurrency(row.gap))}</small>` : ""}</td><td>${escapeHtml(formatCurrency(row.extra))}</td><td>${escapeHtml(formatCurrency(row.balance))}</td><td>${escapeHtml(formatCurrency(row.baselineBalance))}</td><td>${escapeHtml(formatCurrency(Math.max(0,row.baselineBalance-row.balance)))}</td></tr>`).join("")}</tbody></table></div><p class="all-bill-scenario-assumptions">Assumptions: MBF, Cash Used, APRs and saved Due Amt repeat monthly; no new charges; non-card bills keep their current due amount. Due Amt is used as a minimum-payment proxy. Interest uses opening balance × APR ÷ 12; actual card interest and required minimums may differ. Payments stop at payoff. Check statements before changing payments. <a href="https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/" target="_blank" rel="noopener noreferrer">How interest is calculated</a>.</p></section>`;
  decorateAllBillScenarioTooltips(result, start);
}

function decorateAllBillScenarioTooltips(result, start) {
  const root = allBillBalanceHistoryBody.querySelector(".all-bill-scenario");
  if (!root) return;
  const { rows, mbf, cashUsed, redirect, otherDues } = result;
  const final = rows.at(-1);
  const money = formatCurrency;
  const add = (element, explanation) => {
    if (!element) return;
    element.dataset.scenarioTip = explanation;
    if (element instanceof SVGElement) element.setAttribute("aria-label", explanation);
    else element.title = explanation;
    if (!element.matches("input, select, button")) element.setAttribute("tabindex", "0");
  };
  const controlLabels = root.querySelectorAll(".all-bill-scenario-controls label");
  add(controlLabels[0], `Projection length: ${rows.length} monthly payment cycles, beginning after ${formatBudgetMonthLabel(state.billMonth)}. Change this to compare 6, 12, or 24 months.`);
  add(root.querySelector("[data-scenario-months]"), `Show 6, 12, or 24 projected months. The current saved month is the starting balance, so payments begin next month.`);
  add(controlLabels[1], `Move up to ${money(cashUsed)} per month from Cash Used into bill payments. This reduces money reserved for other spending by the same amount.`);
  add(root.querySelector("[data-scenario-cash]"), `Current Cash Used is ${money(cashUsed)}. Redirected amount is ${money(redirect)} per month. Available bill money = MBF − Cash Used + redirected cash.`);
  add(root.querySelector("[data-scenario-reset]"), "Clear your card selections. Each month will then automatically focus on the highest projected card balance still owed.");
  add(root.querySelector(".all-bill-scenario-formula"), `${money(mbf)} MBF − ${money(cashUsed)} Cash Used + ${money(redirect)} redirected = ${money(Math.max(0, mbf - cashUsed + redirect))} available for all bill payments each month.`);
  const stats = root.querySelectorAll(".all-bill-scenario-stats span");
  [
    `Sum of the current saved balances on ${result.cards.length} credit and merchant cards: ${money(start)}. Loans and other bills are excluded from this balance total.`,
    `Projected sum of card balances after ${rows.length} months when saved Due Amt is paid on all cards and spare bill money is sent to each month's focus card: ${money(final?.balance || 0)}.`,
    `Comparison: projected sum of card balances after ${rows.length} months if each card receives only its saved Due Amt, with no extra focus payment: ${money(final?.baselineBalance || 0)}.`,
    `Due-amount-only balance ${money(final?.baselineBalance || 0)} minus focus-plan balance ${money(final?.balance || 0)} = ${money(Math.max(0, (final?.baselineBalance || 0) - (final?.balance || 0)))}. Extra payments account for much of this difference.`,
    `Estimated interest under due-amount-only payments ${money(final?.baselineInterest || 0)} minus estimated interest under the focus plan ${money(final?.interest || 0)} = ${money(Math.max(0, (final?.baselineInterest || 0) - (final?.interest || 0)))} over ${rows.length} months. Interest is approximated as opening balance × APR ÷ 12.`
  ].forEach((tip, index) => add(stats[index], tip));
  const headers = [
    "Projected payment month, starting after the currently selected saved bill month.",
    "Card that receives the extra payment this month. The default is the highest projected balance still owed. Select another card to test a different focus.",
    "Monthly bill money = MBF − Cash Used + Cash Used redirected. The same budget is assumed every projected month.",
    "Sum of each active card's saved Due Amt, capped at its projected balance plus interest, plus recurring due amounts for non-card bills. Saved Due Amt is only a proxy for the required minimum.",
    "Available bill money minus card due amounts and other bills, capped at the focus card's remaining projected balance. Zero when the budget has a funding gap.",
    "Total projected card balance after estimated interest and the month's card payments under the focus plan.",
    "Total projected card balance after estimated interest and saved Due Amt payments only, with no extra payment.",
    "Due-only total minus focus-plan total for this month. This includes the effect of extra payments and subsequent interest changes."
  ];
  root.querySelectorAll(".all-bill-scenario-table th").forEach((cell, index) => add(cell, headers[index]));
  root.querySelectorAll(".all-bill-scenario-table tbody tr").forEach((tr, index) => {
    const row = rows[index];
    const month = formatBudgetMonthLabel(row.month);
    const cells = tr.querySelectorAll("td");
    add(cells[0], `${month} is payment cycle ${index + 1} of ${rows.length}. Starting balances come from ${formatBudgetMonthLabel(state.billMonth)}.`);
    add(cells[1], `${row.focus?.name || "No card remaining"} receives any extra payment in ${month}. The default is the highest projected card balance still owed at the start of this month.`);
    add(cells[1]?.querySelector("select"), `Choose which card receives ${money(row.extra)} of extra payment in ${month}. Changing this choice recalculates later months.`);
    add(cells[2], `${month}: ${money(mbf)} MBF − ${money(cashUsed)} Cash Used + ${money(redirect)} redirected = ${money(row.available)} available.`);
    add(cells[3], `${month}: ${money(row.minimums - otherDues)} total card Due Amt payments + ${money(otherDues)} other bill due amounts = ${money(row.minimums)}.${row.gap ? ` Funding gap: ${money(row.gap)}.` : ""}`);
    add(cells[4], `${month}: max(0, ${money(row.available)} available − ${money(row.minimums)} due amounts) = ${money(Math.max(0, row.available - row.minimums))}; payment to ${row.focus?.name || "a focus card"} is capped at its remaining balance, giving ${money(row.extra)}.`);
    add(cells[5], `${month}: ${money(row.balance)} total remaining on all projected cards after approximate interest, saved due payments, and ${money(row.extra)} extra to the focus card.`);
    add(cells[6], `${month}: ${money(row.baselineBalance)} total remaining if only saved Due Amt is paid on each card. Other bill payments remain in both plans.`);
    add(cells[7], `${month}: ${money(row.baselineBalance)} due-only balance − ${money(row.balance)} focus-plan balance = ${money(Math.max(0, row.baselineBalance - row.balance))}.`);
  });
  root.querySelectorAll(".scenario-point").forEach((point, index) => add(point, `${formatBudgetMonthLabel(rows[index].month)}: focus plan ${money(rows[index].balance)}; due amounts only ${money(rows[index].baselineBalance)}; difference ${money(Math.max(0, rows[index].baselineBalance - rows[index].balance))}.`));
  root.querySelectorAll(".scenario-baseline-point").forEach((point, index) => add(point, `${formatBudgetMonthLabel(rows[index].month)}: due-amount-only card balance ${money(rows[index].baselineBalance)}. Focus plan balance ${money(rows[index].balance)}; difference ${money(Math.max(0, rows[index].baselineBalance - rows[index].balance))}.`));
  root.querySelectorAll(".scenario-grid text").forEach(label => add(label, `${label.textContent} on the vertical axis represents total remaining balances across all projected cards.`));
  add(root.querySelector(".scenario-legend .focus"), "Green line: projected total card balance when extra available bill money goes to the selected focus card each month.");
  add(root.querySelector(".scenario-legend .baseline"), "Orange dashed line: projected total card balance when each card receives only its saved Due Amt.");
}

function showAllBillScenarioTooltip(element) {
  const explanation = element?.dataset?.scenarioTip;
  if (!explanation) return;
  let popup = document.getElementById("allBillScenarioTooltip");
  if (!popup) {
    popup = document.createElement("div");
    popup.id = "allBillScenarioTooltip";
    popup.className = "all-bill-scenario-tooltip";
    popup.setAttribute("role", "tooltip");
    document.body.appendChild(popup);
  }
  popup.textContent = explanation;
  popup.hidden = false;
  popup.classList.toggle("is-pinned", allBillAmountTooltipPinned);
  const box = element.getBoundingClientRect();
  const popupBox = popup.getBoundingClientRect();
  popup.style.left = `${Math.max(8, Math.min(window.innerWidth - popupBox.width - 8, box.left))}px`;
  popup.style.top = `${box.bottom + popupBox.height + 12 < window.innerHeight ? box.bottom + 8 : Math.max(8, box.top - popupBox.height - 8)}px`;
  element.setAttribute("aria-describedby", popup.id);
}

function hideAllBillScenarioTooltip() {
  allBillAmountTooltipPinned = false;
  const popup = document.getElementById("allBillScenarioTooltip");
  if (popup) { popup.hidden = true; popup.classList.remove("is-pinned"); }
}

function renderAllBillPaymentHistoryDialog() {
  const { all, years } = getYearlyAllBillSeries();
  if (selectedAllBillHistoryKeys === null) selectedAllBillHistoryKeys = new Set(all.filter(item => item.history.length).map(item => item.key));
  const palette = ["#0866a8", "#ce4c2a", "#148257", "#8048a4", "#ba8610", "#d23d83", "#167b91", "#a45321", "#425dbb", "#68872a", "#b04456", "#147fbe"];
  all.forEach((item, index) => { item.color = palette[index % palette.length]; });
  const selected = all.filter(item => item.history.length && selectedAllBillHistoryKeys.has(item.key));
  const months = [...new Set(all.flatMap(item => item.history.map(point => point.month)))].sort();
  const latestMonth = months.at(-1);
  const latestTotal = selected.reduce((sum, item) => sum + (item.history.find(point => point.month === latestMonth)?.paidAmount || 0), 0);
  const savedTotal = selected.reduce((sum, item) => sum + item.history.reduce((billSum, point) => billSum + point.paidAmount, 0), 0);
  const rising = selected.filter(item => item.history.length > 1 && item.history.at(-1).paidAmount > item.history[0].paidAmount).length;
  const falling = selected.filter(item => item.history.length > 1 && item.history.at(-1).paidAmount < item.history[0].paidAmount).length;
  allBillBalanceHistoryBody.innerHTML = `<p class="all-bill-history-explain">Payment Made shows the saved <strong>Paid Amt</strong> for each bill and month. These are recorded payments, not estimates. A $0 point means the saved Paid Amt is zero; a missing month has no point. Totals include only selected bills and saved months.</p>
    ${buildHistoryYearPicker(years, allBillHistoryYear, 'data-all-history-year')}
    <div class="all-bill-history-stats"><span><strong>${selected.length}</strong> bills shown</span><span class="down"><strong>${escapeHtml(formatCurrency(latestTotal))}</strong> ${latestMonth ? escapeHtml(formatBudgetMonthLabel(latestMonth)) : "latest month"} paid</span><span><strong>${escapeHtml(formatCurrency(savedTotal))}</strong> across saved months</span><span><strong>${months.length}</strong> months</span></div>
    <div class="all-bill-history-chart-tabs" role="group" aria-label="Chart type"><button type="button" data-all-history-chart="lines">Trend lines</button><button type="button" data-all-history-chart="panels">Individual charts</button><button type="button" data-all-history-chart="ranking">Ranked change</button><button type="button" data-all-history-chart="interest">Interest impact</button><button type="button" data-all-history-chart="payment" aria-pressed="true">Payment Made</button><button type="button" data-all-history-chart="scenario">Scenario</button></div>
    <div class="all-bill-history-toolbar"><button type="button" data-all-history-action="show">Select all</button><button type="button" data-all-history-action="hide">Hide all</button><button type="button" data-all-history-action="falling">Show payments falling</button><button type="button" data-all-history-action="rising">Show payments rising</button></div>
    <div class="all-bill-history-layout"><div class="all-bill-history-plot">${buildAllBillPaymentChart(selected, months)}<div id="allBillHistoryPointDetail" class="all-bill-history-point-detail">Tap or hover over a point for its recorded payment. Click a chart for detailed monthly analysis.</div></div><aside class="all-bill-history-sidebar"><div class="all-bill-focus-summary"><strong>Payment activity</strong><p>${rising} selected bills have a higher latest payment than their first saved month; ${falling} have a lower one. Compare payments with balance changes and estimated interest to see whether principal is falling.</p></div><div class="all-bill-history-legend" aria-label="Choose bills to display">${all.map(item => {
      const latest = item.history.at(-1);
      const total = item.history.reduce((sum, point) => sum + point.paidAmount, 0);
      return `<label class="all-bill-history-bill${latest ? "" : " unavailable"}" data-legend-key="${escapeAttribute(item.key)}"><input type="checkbox" data-all-history-key="${escapeAttribute(item.key)}" ${selectedAllBillHistoryKeys.has(item.key) && latest ? "checked" : ""} ${latest ? "" : "disabled"}><span class="all-bill-history-swatch" style="background:${item.color}"></span><span class="all-bill-history-bill-name">${escapeHtml(item.name)}<small>${latest ? `${escapeHtml(formatCurrency(latest.paidAmount))} latest · ${escapeHtml(formatCurrency(total))} across saved months` : "No saved payment history"}</small></span></label>`;
    }).join("")}</div></aside></div>`;
  attachAllBillAmountBreakdowns("payment", selected, latestMonth);
}

function attachAllBillAmountBreakdowns(mode, selected, latestMonth = "") {
  const stats = allBillBalanceHistoryBody?.querySelectorAll(".all-bill-history-stats > span");
  if (!stats || stats.length < 3) return;
  const interest = mode === "interest";
  const values = selected.map(item => {
    const points = interest ? item.history.filter(point => point.hasApr) : item.history;
    const latest = interest ? points.at(-1) : points.find(point => point.month === latestMonth);
    return { name: item.name, points, latest, latestValue: latest ? (interest ? latest.estimatedInterest : latest.paidAmount) : 0,
      total: points.reduce((sum, point) => sum + (interest ? point.estimatedInterest : point.paidAmount), 0) };
  });
  const amount = value => formatCurrency(Math.round(value * 100) / 100);
  const latestRows = values.filter(item => item.latest).sort((a, b) => interest ? b.latestValue - a.latestValue : a.name.localeCompare(b.name)).map(item => {
    const detail = interest ? `${amount(item.latest.previousBalance)} previous balance × ${item.latest.apr.toFixed(2)}% APR ÷ 12` : `saved Paid Amt for ${formatBudgetMonthLabel(latestMonth)}`;
    return `${item.name}: ${amount(item.latestValue)} (${detail})`;
  });
  const missingMonthRows = interest ? [] : values.filter(item => !item.latest).sort((a, b) => a.name.localeCompare(b.name)).map(item => {
    const last = item.points.at(-1);
    return `${item.name}: no ${formatBudgetMonthLabel(latestMonth)} record; latest saved ${formatBudgetMonthLabel(last.month)} payment ${amount(last.paidAmount)} (excluded from this month's total)`;
  });
  const monthTotals = [...new Set(values.flatMap(item => item.points.map(point => point.month)))].sort().map(month => {
    const sum = values.reduce((total, item) => total + (item.points.find(point => point.month === month)?.[interest ? "estimatedInterest" : "paidAmount"] || 0), 0);
    return `${formatBudgetMonthLabel(month)}: ${amount(sum)}`;
  });
  const billTotals = values.filter(item => item.points.length).sort((a, b) => interest ? b.total - a.total : a.name.localeCompare(b.name)).map(item => `${item.name}: ${amount(item.total)} (${item.points.length} saved month${item.points.length === 1 ? "" : "s"})`);
  const latestSum = values.reduce((sum, item) => sum + item.latestValue, 0);
  const totalSum = values.reduce((sum, item) => sum + item.total, 0);
  const latestLabel = interest ? "Latest saved estimate for each selected bill" : `${formatBudgetMonthLabel(latestMonth)} recorded payments for selected bills`;
  const latestTip = `${latestLabel}\n${latestRows.length ? latestRows.join("\n") : "No saved amounts in this month."}\nTOTAL: ${amount(latestSum)}${missingMonthRows.length ? `\nOTHER SELECTED BILLS (NOT IN TOTAL)\n${missingMonthRows.join("\n")}` : ""}`;
  const totalTip = `${interest ? "Estimated interest" : "Recorded payments"} across selected bills and saved months\nMONTHLY SUBTOTALS\n${monthTotals.join("\n") || "No saved months."}\nBILL TOTALS\n${billTotals.join("\n") || "No saved bills."}\nTOTAL: ${amount(totalSum)}`;
  [stats[1], stats[2]].forEach((element, index) => {
    element.dataset.scenarioTip = index ? totalTip : latestTip;
    element.title = index ? totalTip : latestTip;
    element.setAttribute("tabindex", "0");
    element.setAttribute("role", "button");
    element.setAttribute("aria-label", `${element.textContent.trim()}. Show bill-by-bill breakdown`);
    element.classList.add("has-amount-breakdown");
  });
}

function buildAllBillMonthlyChangeExplanation() {
  const month = state.billMonth || defaultBillMonth();
  const excludeGreenSky = Boolean(billProgressExcludeGreenSky?.checked);
  const progress = calculateBillBalanceProgress(month, excludeGreenSky);
  if (!progress.available) return `<section class="all-bill-monthly-change"><h3>Monthly balance changes</h3><p>Save both months' balances to compare individual bills.</p></section>`;
  const priorProgress = calculateBillBalanceProgress(progress.priorMonth, excludeGreenSky, state.monthlyBudgets?.[progress.priorMonth]?.bills || []);
  const rising = progress.details.filter(item => item.current > item.previous).sort((a, b) => (b.current - b.previous) - (a.current - a.previous));
  const falling = progress.details.filter(item => item.current < item.previous).sort((a, b) => (b.previous - b.current) - (a.previous - a.current));
  const increased = rising.reduce((sum, item) => sum + item.current - item.previous, 0);
  const decreased = falling.reduce((sum, item) => sum + item.previous - item.current, 0);
  const billList = (items, direction) => items.length
    ? `<ul>${items.map(item => `<li><button type="button" data-monthly-change-key="${escapeAttribute(item.chartKey)}">${escapeHtml(item.name)}</button><strong>${direction === "up" ? "+" : "−"}${escapeHtml(formatCurrency(Math.abs(item.current - item.previous)))}</strong></li>`).join("")}</ul>`
    : `<p>No comparable bill balances ${direction === "up" ? "rose" : "fell"}.</p>`;
  return `<details class="all-bill-monthly-change" aria-label="Month-to-month balance explanation">
    <summary><strong>What changed in ${escapeHtml(formatBudgetMonthLabel(month))}?</strong><span>Net ${progress.change >= 0 ? "reduction" : "increase"} ${escapeHtml(formatCurrency(Math.abs(progress.change)))} · ${falling.length} fell · ${rising.length} rose</span><span class="all-bill-monthly-change-toggle">Details</span></summary>
    <div class="all-bill-monthly-change-content">
      <p>Balances fell ${escapeHtml(formatCurrency(decreased))} across ${falling.length} bills and rose ${escapeHtml(formatCurrency(increased))} across ${rising.length} bills. Net balance ${progress.change >= 0 ? "reduction" : "increase"}: <strong>${escapeHtml(formatCurrency(Math.abs(progress.change)))}</strong>.${priorProgress.available ? ` In ${escapeHtml(formatBudgetMonthLabel(progress.priorMonth))}, the net ${priorProgress.change >= 0 ? "reduction" : "increase"} was ${escapeHtml(formatCurrency(Math.abs(priorProgress.change)))}.` : ""}</p>
      <div class="all-bill-monthly-change-lists"><div><h4>Balances that rose</h4>${billList(rising, "up")}</div><div><h4>Balances that fell</h4>${billList(falling, "down")}</div></div>
      <small>Tap a bill to open its actual-balance chart. These are saved balance changes, not a transaction breakdown: a rise can reflect purchases, interest, fees, transfers, or corrections. Third Federal and Yorktown Taxes are excluded${excludeGreenSky ? ", as is Green Sky" : ""}; only bills in both months are compared.</small>
    </div>
  </details>`;
}

function buildAllBillJulyProgressBanner() {
  const currentMonth = state.billMonth || defaultBillMonth();
  const year = Number(currentMonth.slice(0, 4));
  const julyMonth = `${currentMonth.slice(5) < "07" ? year - 1 : year}-07`;
  const months = [];
  for (let month = julyMonth; month <= currentMonth; month = shiftMonthString(month, 1)) months.push(month);
  const excludeGreenSky = Boolean(billProgressExcludeGreenSky?.checked);
  const balancesFor = bills => {
    const result = new Map();
    for (const bill of bills) {
      const identity = `${bill.name || ""} ${bill.templateKey || ""}`;
      if (/third[\s-]*federal|yorktown[\s-]*tax/i.test(identity) ||
          (excludeGreenSky && /green[\s-]*sky/i.test(identity))) continue;
      const key = String(bill.templateKey || bill.name || "").trim().toLowerCase();
      if (key) result.set(key, (result.get(key) || 0) + normalizeMoney(bill.currentBalance));
    }
    return result;
  };
  const snapshots = months.map(month => ({ month, balances: balancesFor(month === currentMonth ? state.bills || [] : state.monthlyBudgets?.[month]?.bills || []), saved: month === currentMonth || Array.isArray(state.monthlyBudgets?.[month]?.bills) }));
  const available = snapshots.filter(item => item.saved);
  const july = snapshots[0];
  if (!july.saved || !july.balances.size || available.length < 2) return `<div class="all-bill-july-banner"><strong>July to ${escapeHtml(formatBudgetMonthLabel(currentMonth))}</strong><span>Save July and the current month to see the longer balance trend.</span></div>`;
  const common = [...july.balances.keys()].filter(key => available.every(item => item.balances.has(key)));
  if (!common.length) return `<div class="all-bill-july-banner"><strong>July to ${escapeHtml(formatBudgetMonthLabel(currentMonth))}</strong><span>No bills are shared across the saved months.</span></div>`;
  const total = item => common.reduce((sum, key) => sum + item.balances.get(key), 0);
  const start = total(july), end = total(snapshots.at(-1));
  const net = start - end;
  const changes = available.slice(1).map((item, index) => ({ month: item.month, change: total(available[index]) - total(item) }));
  const missing = snapshots.filter(item => !item.saved).map(item => formatBudgetMonthLabel(item.month));
  return `<div class="all-bill-july-banner" aria-label="July to current balance change">
    <strong>July to ${escapeHtml(formatBudgetMonthLabel(currentMonth))}: ${net >= 0 ? "↓" : "↑"} ${escapeHtml(formatCurrency(Math.abs(net)))} ${net >= 0 ? "lower" : "higher"}</strong>
    <span>${escapeHtml(formatCurrency(start))} in July → ${escapeHtml(formatCurrency(end))} now · ${common.length} bills tracked across available months</span>
    <div class="all-bill-july-changes">${changes.map(item => `<span class="${item.change >= 0 ? "down" : "up"}">${escapeHtml(formatBudgetMonthLabel(item.month))}: ${item.change >= 0 ? "↓" : "↑"} ${escapeHtml(formatCurrency(Math.abs(item.change)))}</span>`).join("")}</div>
    <small>${missing.length ? `Missing saved months: ${escapeHtml(missing.join(", "))}. Adjacent changes span available snapshots. ` : ""}Same bills are compared throughout; Third Federal and Yorktown Taxes are excluded${excludeGreenSky ? ", as is Green Sky" : ""}.</small>
  </div>`;
}

function renderAllBillBalanceHistoryDialog() {
  if (!allBillBalanceHistoryBody) return;
  if (allBillHistoryChartType === "scenario") { renderAllBillScenario(); return; }
  if (allBillHistoryChartType === "payment") { renderAllBillPaymentHistoryDialog(); return; }
  const { all, years } = getYearlyAllBillSeries();
  if (selectedAllBillHistoryKeys === null) selectedAllBillHistoryKeys = new Set(all.filter(item => item.baseline).map(item => item.key));
  const palette = ["#0866a8", "#ce4c2a", "#148257", "#8048a4", "#ba8610", "#d23d83", "#167b91", "#a45321", "#425dbb", "#68872a", "#b04456", "#147fbe"];
  all.forEach((item, index) => { item.color = palette[index % palette.length]; item.guide = getBillProgressGuidance(item); });
  const focusBills = [...all].filter(item => item.points.at(-1)?.actual > 0).sort((a, b) => b.guide.score - a.guide.score).slice(0, 3);
  const selected = all.filter(item => item.baseline && item.points.length && selectedAllBillHistoryKeys.has(item.key));
  const months = [...new Set(all.flatMap(item => item.points.map(point => point.month)))].sort();
  const falling = selected.filter(item => item.points.length > 1 && item.points.at(-1).value < item.points[0].value).length;
  const rising = selected.filter(item => item.points.length > 1 && item.points.at(-1).value > item.points[0].value).length;
  const interestSeries = selected.filter(item => item.history.some(point => point.hasApr));
  const latestInterestTotal = interestSeries.reduce((sum, item) => sum + item.history.filter(point => point.hasApr).at(-1).estimatedInterest, 0);
  const estimatedInterestTotal = interestSeries.reduce((sum, item) => sum + item.history.reduce((billSum, point) => billSum + (point.estimatedInterest || 0), 0), 0);
  const interestView = allBillHistoryChartType === "interest";
  allBillBalanceHistoryBody.innerHTML = `<p class="all-bill-history-explain">${interestView ? "Estimated monthly interest = saved previous balance × saved APR ÷ 12. This shows the effect of APR and balance changes over time; it is not a bank-reported interest charge. Totals sum only the saved months shown, so gaps in history are excluded." : `Each bill starts at <strong>$100</strong> in its first saved month with a nonzero balance. Index = displayed balance ÷ that first balance × 100. Choosing a year limits the chart dates but does not reset the starting point, which may be years earlier. A value of $80 means its balance fell 20%; $120 means it rose 20%. These values compare progress, not dollars owed. ${allBillHistoryChartType === "lines" ? "Adaptive scale spreads small differences near $100; its vertical tick spacing is intentionally nonuniform." : allBillHistoryChartType === "panels" ? "Each panel has its own vertical scale so its trend is easy to see; compare the labels for magnitude." : "Ranked bars show the latest percentage change from each bill’s starting balance."}`}</p>
    ${allBillHistoryExplainMonthly && allBillHistoryChartType === "panels" ? buildAllBillJulyProgressBanner() + buildAllBillMonthlyChangeExplanation() : ""}
    ${buildHistoryYearPicker(years, allBillHistoryYear, 'data-all-history-year')}
    ${interestView ? `<p class="interest-impact-caveat">Actual card interest can differ because issuers may use daily balances, multiple APRs, and grace periods. <a href="https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/" target="_blank" rel="noopener noreferrer">How card interest is calculated</a></p>` : ""}
    <div class="all-bill-history-stats">${interestView ? `<span><strong>${interestSeries.length}</strong> bills with APR</span><span class="up"><strong>${escapeHtml(formatCurrency(latestInterestTotal))}</strong> latest monthly estimate</span><span><strong>${escapeHtml(formatCurrency(estimatedInterestTotal))}</strong> across saved months</span>` : `<span title="Selected bills with a nonzero saved starting balance and records in ${allBillHistoryYear}."><strong>${selected.length}</strong> shown</span><span class="down" title="Bills whose last indexed balance is lower than their first indexed balance shown in ${allBillHistoryYear}; this is a within-year trend."><strong>↘ ${falling}</strong> falling</span><span class="up" title="Bills whose last indexed balance is higher than their first indexed balance shown in ${allBillHistoryYear}; this is a within-year trend."><strong>↗ ${rising}</strong> rising</span>`}<span title="Distinct saved months with balance records in ${allBillHistoryYear}."><strong>${months.length}</strong> months</span></div>
    <div class="all-bill-history-chart-tabs" role="group" aria-label="Chart type"><button type="button" data-all-history-chart="lines" aria-pressed="${allBillHistoryChartType === "lines"}">Trend lines</button><button type="button" data-all-history-chart="panels" aria-pressed="${allBillHistoryChartType === "panels"}">Individual charts</button><button type="button" data-all-history-chart="ranking" aria-pressed="${allBillHistoryChartType === "ranking"}">Ranked change</button><button type="button" data-all-history-chart="interest" aria-pressed="${interestView}">Interest impact</button><button type="button" data-all-history-chart="payment" aria-pressed="false">Payment Made</button><button type="button" data-all-history-chart="scenario" aria-pressed="false">Scenario</button></div>
    <div class="all-bill-history-toolbar"><button type="button" data-all-history-action="show">Select all</button><button type="button" data-all-history-action="hide">Hide all</button><button type="button" data-all-history-action="falling">${interestView ? "Show interest falling" : "Show falling"}</button><button type="button" data-all-history-action="rising">${interestView ? "Show interest rising" : "Show rising"}</button>${allBillHistoryChartType === "lines" ? `<span class="all-bill-history-scale"><button type="button" data-all-history-scale="adaptive" aria-pressed="${allBillHistoryScale === "adaptive"}">Adaptive scale</button><button type="button" data-all-history-scale="linear" aria-pressed="${allBillHistoryScale === "linear"}">Linear scale</button></span>` : ""}</div>
    <div class="all-bill-history-layout"><div class="all-bill-history-plot">${interestView ? buildAllBillInterestChart(selected, months) : allBillHistoryChartType === "panels" ? buildAllBillSmallMultiples(selected, months) : allBillHistoryChartType === "ranking" ? buildAllBillRankingChart(selected) : buildAllBillBalanceChart(selected, months)}<div id="allBillHistoryPointDetail" class="all-bill-history-point-detail">Click or tap any chart to open detailed analysis. Hover over a point to preview its saved value.</div></div>
    <aside class="all-bill-history-sidebar"><div class="all-bill-focus-summary"><strong>Where to focus</strong><p>Review these bills first based on balance growth, APR, and estimated interest. This is a guide for comparing bills; check due dates and available cash before changing payments.</p>${focusBills.length ? `<ol>${focusBills.map(item => `<li><b>${escapeHtml(item.name)}</b><span>${escapeHtml(item.guide.level)} · ${item.points.at(-1).value.toFixed(1)} / 100</span></li>`).join("")}</ol>` : '<p>No balances need a reduction target yet.</p>'}</div><div class="all-bill-history-legend" aria-label="Choose bills to display and review progress">${all.map((item, index) => {
      const latest = item.points.at(-1);
      const change = latest ? latest.value - 100 : 0;
      const latestInterest = item.history.filter(point => point.hasApr).at(-1);
      const indexTip = latest ? `${item.name}: ${formatBudgetMonthLabel(latest.month)} balance ${formatCurrency(latest.actual)} ÷ first nonzero saved balance ${formatCurrency(item.baseline)} (${formatBudgetMonthLabel(item.baselineMonth)}) × 100 = ${latest.value.toFixed(1)} / 100.` : "";
      return `<label class="all-bill-history-bill${latest && (!interestView || latestInterest) ? "" : " unavailable"}" data-legend-key="${escapeAttribute(item.key)}"><input type="checkbox" data-all-history-key="${escapeAttribute(item.key)}" ${selectedAllBillHistoryKeys.has(item.key) && latest && (!interestView || latestInterest) ? "checked" : ""} ${latest && (!interestView || latestInterest) ? "" : "disabled"}><span class="all-bill-history-swatch" style="background:${item.color}"></span><span class="all-bill-history-bill-name">${escapeHtml(item.name)}<small>${interestView ? latestInterest ? `${latestInterest.apr.toFixed(2)}% APR · ${escapeHtml(formatCurrency(latestInterest.estimatedInterest))}/month estimated` : "No saved APR" : latest ? `${escapeHtml(formatCurrency(item.baseline))} start (${escapeHtml(formatBudgetMonthLabel(item.baselineMonth))}) · <span class="bill-index-value ${getBillProgressTone(latest.value)}" title="${escapeAttribute(indexTip)}">${latest.value.toFixed(1)} / 100</span> · ${change < 0 ? "↓" : change > 0 ? "↑" : "→"}${Math.abs(change).toFixed(1)}%` : "No saved nonzero balance"}</small><span class="all-bill-guidance-level">${escapeHtml(item.guide.level)}</span><span class="all-bill-guidance-text">${escapeHtml(item.guide.text)}</span>${item.guide.target ? `<span class="all-bill-guidance-target">${escapeHtml(item.guide.target)}</span>` : ""}</span></label>`;
    }).join("")}</div></aside></div>`;
  if (interestView) attachAllBillAmountBreakdowns("interest", interestSeries);
}

function openAllBillBalanceHistory({ explainMonthly = false } = {}) {
  if (!isAdminClient() || !allBillBalanceHistoryDialog) return;
  allBillHistoryExplainMonthly = explainMonthly;
  if (explainMonthly) allBillHistoryChartType = "panels";
  selectedAllBillHistoryKeys = null;
  allBillHistoryYear = null;
  renderAllBillBalanceHistoryDialog();
  allBillBalanceHistoryDialog.showModal();
}

function renderAllBillDetailDialog() {
  if (!allBillDetailBody) return;
  const fullItem = getAllBillBalanceSeries().find(candidate => candidate.key === activeAllBillDetailKey);
  const years = historyYears(fullItem?.history || []);
  if (!years.includes(allBillDetailYear)) allBillDetailYear = years[0];
  const item = fullItem && { ...fullItem, history: fullItem.history.filter(point => point.month.startsWith(allBillDetailYear)), points: fullItem.points.filter(point => point.month.startsWith(allBillDetailYear)) };
  if (!item || !item.history.length) {
    allBillDetailBody.innerHTML = '<p class="documents-note">No saved monthly history is available for this bill.</p>';
    return;
  }
  if (allBillDetailTitle) allBillDetailTitle.textContent = `${item.name} · Detailed Analysis`;
  const metric = activeAllBillDetailMetric;
  const points = metric === "payment"
    ? item.history.map(point => ({ month: point.month, value: point.paidAmount }))
    : metric === "interest"
    ? item.history.filter(point => point.hasApr).map(point => ({ month: point.month, value: point.estimatedInterest }))
    : metric === "actual"
      ? item.history.map(point => ({ month: point.month, value: point.currentBalance }))
      : item.points.map(point => ({ month: point.month, value: point.value }));
  const width = 960, height = 410, left = 78, right = 28, top = 28, bottom = 48;
  const months = item.history.map(point => point.month);
  const rawValues = points.map(point => point.value);
  const rawMin = rawValues.length ? (["interest", "payment"].includes(metric) ? 0 : Math.min(metric === "index" ? 100 : Infinity, ...rawValues)) : 0;
  const rawMax = rawValues.length ? Math.max(metric === "index" ? 100 : 0, ...rawValues) : 1;
  const span = Math.max(metric === "index" ? 1 : 10, rawMax - rawMin);
  const min = Math.max(0, rawMin - span * .12), max = rawMax + span * .12;
  const x = month => left + (months.length === 1 ? (width - left - right) / 2 : months.indexOf(month) / (months.length - 1) * (width - left - right));
  const y = value => top + (max - value) / Math.max(.01, max - min) * (height - top - bottom);
  const formatValue = value => metric === "index" ? `${value.toFixed(1)} / 100` : formatCurrency(value);
  const path = points.map((point, index) => `${index ? "L" : "M"}${x(point.month).toFixed(1)},${y(point.value).toFixed(1)}`).join(" ");
  const grid = Array.from({ length: 5 }, (_, index) => {
    const value = min + (max - min) * index / 4;
    return `<g><line x1="${left}" x2="${width - right}" y1="${y(value)}" y2="${y(value)}" class="all-bill-detail-grid"/><text x="${left - 9}" y="${y(value) + 4}" text-anchor="end" class="all-bill-detail-axis">${escapeHtml(metric === "index" ? value.toFixed(1) : formatCurrency(value))}</text></g>`;
  }).join("");
  const vertical = months.map(month => `<g><line x1="${x(month)}" x2="${x(month)}" y1="${top}" y2="${height - bottom}" class="all-bill-detail-grid vertical"/><text x="${x(month)}" y="${height - 15}" text-anchor="middle" class="all-bill-detail-axis">${escapeHtml(formatBudgetMonthLabel(month).slice(0, 3))}</text></g>`).join("");
  const dots = points.map(point => `<circle cx="${x(point.month)}" cy="${y(point.value)}" r="7" class="all-bill-detail-point" data-detail-month="${escapeAttribute(point.month)}" data-detail-x="${(x(point.month) / width * 100).toFixed(2)}" data-detail-y="${(y(point.value) / height * 100).toFixed(2)}" tabindex="0" role="button" aria-label="${escapeAttribute(`${formatBudgetMonthLabel(point.month)}: ${formatValue(point.value)}. Show details`)}"><title>${escapeHtml(`${formatBudgetMonthLabel(point.month)}: ${formatValue(point.value)}`)}</title></circle>`).join("");
  const first = points[0], latest = points.at(-1);
  const change = first && latest ? latest.value - first.value : 0;
  allBillDetailBody.innerHTML = `<p class="all-bill-detail-intro">Saved monthly values through ${escapeHtml(formatBudgetMonthLabel(item.history.at(-1).month))}. Select a metric, then tap or hover over any point for its saved balance, APR, payment, and estimated interest.</p>
    ${buildHistoryYearPicker(years, allBillDetailYear, 'data-all-detail-year')}
    <div class="all-bill-detail-metrics" role="group" aria-label="Detail chart metric"><button type="button" data-detail-metric="index" aria-pressed="${metric === "index"}">Relative $100 index</button><button type="button" data-detail-metric="actual" aria-pressed="${metric === "actual"}">Actual balance</button><button type="button" data-detail-metric="interest" aria-pressed="${metric === "interest"}">Estimated interest</button><button type="button" data-detail-metric="payment" aria-pressed="${metric === "payment"}">Payment Made</button></div>
    <div class="all-bill-detail-summary"><span><small>First shown</small><strong>${first ? escapeHtml(formatValue(first.value)) : "—"}</strong></span><span><small>Latest shown</small><strong>${latest ? escapeHtml(formatValue(latest.value)) : "—"}</strong></span><span><small>Change</small><strong>${first && latest ? `${change < 0 ? "−" : change > 0 ? "+" : ""}${escapeHtml(metric === "index" ? `${Math.abs(change).toFixed(1)} index points` : formatCurrency(Math.abs(change)))}` : "—"}</strong></span></div>
    ${points.length ? `<div class="all-bill-detail-chart-wrap"><svg class="all-bill-detail-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttribute(`${item.name} ${metric} monthly chart`)}"><rect x="${left}" y="${top}" width="${width - left - right}" height="${height - top - bottom}" class="all-bill-detail-plot"/>${vertical}${grid}${metric === "index" ? `<line x1="${left}" x2="${width - right}" y1="${y(100)}" y2="${y(100)}" class="all-bill-detail-baseline"/>` : ""}<path d="${path}" class="all-bill-detail-line"/>${dots}</svg><div id="allBillDetailTooltip" class="all-bill-detail-tooltip" role="status"></div></div>` : '<p class="documents-note">This bill has no saved APR, so estimated interest is unavailable.</p>'}
    <div class="bill-history-table-wrap"><table class="bill-history-table all-bill-detail-table"><thead><tr><th>Month</th><th>Previous balance</th><th>Current balance</th><th>APR</th><th>Paid</th><th>Est. interest</th><th>$100 index</th></tr></thead><tbody>${[...item.history].reverse().map(point => {
      const indexed = item.points.find(entry => entry.month === point.month);
      return `<tr data-detail-table-month="${escapeAttribute(point.month)}"><td>${escapeHtml(formatBudgetMonthLabel(point.month))}</td><td>${escapeHtml(formatCurrency(point.previousBalance))}</td><td>${escapeHtml(formatCurrency(point.currentBalance))}</td><td>${point.hasApr ? `${point.apr.toFixed(2)}%` : "—"}</td><td>${escapeHtml(formatCurrency(point.paidAmount))}</td><td>${point.hasApr ? escapeHtml(formatCurrency(point.estimatedInterest)) : "—"}</td><td>${indexed ? `${indexed.value.toFixed(1)} / 100` : "—"}</td></tr>`;
    }).join("")}</tbody></table></div><p class="interest-impact-caveat">Estimated interest uses saved previous balance × APR ÷ 12. Actual statement interest may differ.</p>`;
  if (latest) showAllBillDetailPoint(latest.month);
}

function showAllBillDetailPoint(month) {
  const item = getAllBillBalanceSeries().find(candidate => candidate.key === activeAllBillDetailKey);
  const point = item?.history.find(entry => entry.month === month);
  const tooltip = document.querySelector("#allBillDetailTooltip");
  const circle = [...(allBillDetailBody?.querySelectorAll("[data-detail-month]") || [])].find(node => node.dataset.detailMonth === month);
  if (!point || !tooltip || !circle) return;
  allBillDetailBody.querySelectorAll("[data-detail-month]").forEach(node => node.classList.toggle("is-selected", node === circle));
  allBillDetailBody.querySelectorAll("[data-detail-table-month]").forEach(row => row.classList.toggle("is-selected", row.dataset.detailTableMonth === month));
  const indexed = item.points.find(entry => entry.month === month);
  tooltip.innerHTML = `<strong>${escapeHtml(formatBudgetMonthLabel(month))}</strong><span>Current ${escapeHtml(formatCurrency(point.currentBalance))} · ${indexed ? `${indexed.value.toFixed(1)} / 100` : "No index"}</span><span>APR ${point.hasApr ? `${point.apr.toFixed(2)}%` : "—"} · Paid ${escapeHtml(formatCurrency(point.paidAmount))}</span><span>Estimated interest ${point.hasApr ? escapeHtml(formatCurrency(point.estimatedInterest)) : "—"}</span>`;
  tooltip.style.left = `${Math.min(84, Math.max(16, Number(circle.dataset.detailX)))}%`;
  tooltip.style.top = `${Math.max(22, Number(circle.dataset.detailY))}%`;
}

function openAllBillDetail(key, metric = "index") {
  if (!isAdminClient() || !allBillDetailDialog) return;
  activeAllBillDetailKey = key;
  activeAllBillDetailMetric = metric;
  allBillDetailYear = allBillHistoryYear;
  renderAllBillDetailDialog();
  if (!allBillDetailDialog.open) allBillDetailDialog.showModal();
}

function describeProcessedVerizonBill(analysis) {
  if (!analysis || analysis.change == null) return "Processed from the latest local PDF.";
  const buckets = analysis.buckets || {};
  const changes = analysis.bucketChanges || {};
  const previousFileDate = String(analysis.previousFileName || "").match(/MyBill_(\d{2})\.\d{2}\.(\d{4})/);
  const priorMonth = previousFileDate ? formatBudgetMonthLabel(`${previousFileDate[2]}-${previousFileDate[1]}`) : "the prior bill";
  const direction = analysis.change < 0 ? "Down" : analysis.change > 0 ? "Up" : "Unchanged";
  const changeText = analysis.change === 0 ? "" : ` ${formatCurrency(Math.abs(analysis.change))}`;
  const internationalText = analysis.previousInternationalMobile == null ? "" : ` International mobile minutes changed from ${formatCurrency(analysis.previousInternationalMobile)} to ${formatCurrency(analysis.internationalMobile || 0)}.`;
  const surchargeText = changes["Surcharges"] == null ? "" : ` Surcharges ${changes["Surcharges"] < 0 ? "fell" : "rose"} ${formatCurrency(Math.abs(changes["Surcharges"]))} to ${formatCurrency(buckets["Surcharges"] || 0)}.`;
  const perkText = changes["Products and plan perks"] == null ? "" : ` Net perks ${changes["Products and plan perks"] < 0 ? "fell" : "rose"} ${formatCurrency(Math.abs(changes["Products and plan perks"]))} to ${formatCurrency(buckets["Products and plan perks"] || 0)}; see the perk charges and credits above.`;
  const taxText = changes["Taxes and government fees"] == null ? "" : ` Taxes and government fees ${changes["Taxes and government fees"] < 0 ? "fell" : "rose"} ${formatCurrency(Math.abs(changes["Taxes and government fees"]))} to ${formatCurrency(buckets["Taxes and government fees"] || 0)}.`;
  const planText = changes["Plans and account credits"] === 0 && changes["Net device payments"] === 0 ? " Plan and device charges stayed the same." : "";
  return `${direction}${changeText} from ${priorMonth}.${internationalText}${surchargeText}${perkText}${taxText}${planText}`;
}

function renderVerizonStatementLines(analysis, selectedBill) {
  const lines = Array.isArray(analysis?.lineItems) ? analysis.lineItems : [];
  if (!lines.length) return `<section class="cellphone-current-lines"><h3>Statement line charges</h3><p>Line amounts have not been verified for ${escapeHtml(formatBudgetMonthLabel(selectedBill.month))}. On the home computer, use <strong>Process selected bill</strong> to read this statement. No planning amounts are shown as bill charges.</p></section>`;
  const accountWide = Number(analysis.accountWide || 0);
  const lineTotal = lines.reduce((sum, line) => sum + Number(line.amount || 0), accountWide);
  const difference = Number((Number(selectedBill.total) - lineTotal).toFixed(2));
  const georgetteLine = lines.find(line => String(line.number || "").startsWith("914-953-0851"));
  const georgetteNote = georgetteLine ? `<p><strong>Georgette’s ${escapeHtml(georgetteLine.device || "phone")}:</strong> ${escapeHtml(formatCurrency(georgetteLine.amount))} on this statement, including ${escapeHtml(formatCurrency(georgetteLine.components?.["Net device payments"] || 0))} in net device payments. ${Number(georgetteLine.tradeInCredit || 0) ? `Trade-in credit: ${escapeHtml(formatSignedCurrency(georgetteLine.tradeInCredit))}.` : "No trade-in credit is listed for this line."}</p>` : "";
  return `<section class="cellphone-current-lines"><h3>${escapeHtml(formatBudgetMonthLabel(selectedBill.month))} statement line charges</h3><p>Line charges and account-wide credits total <strong>${escapeHtml(formatCurrency(lineTotal))}</strong>${Math.abs(difference) < .01 ? ", matching the selected PDF total." : `; the remaining difference is ${escapeHtml(formatSignedCurrency(difference))}.`} These amounts include each line's plans, devices, usage, perks, surcharges, taxes, and credits where listed.</p>${georgetteNote}<div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>Device or item</th><th>Number</th><th>Plan</th><th>Statement charge</th><th>Charge breakdown</th></tr></thead><tbody>${lines.map(line => {
    const breakdown = Object.entries(line.components || {}).filter(([, amount]) => Math.abs(Number(amount)) >= .01).map(([label, amount]) => `${label}: ${formatSignedCurrency(amount)}`).join(" · ");
    const owner = String(line.number || "").startsWith("914-953-0851") ? "Georgette · " : "";
    return `<tr><td>${escapeHtml(owner + (line.device || "Line"))}</td><td>${escapeHtml(line.number || "")}</td><td>${escapeHtml(line.plan || "See PDF")}</td><td>${escapeHtml(formatSignedCurrency(line.amount || 0))}</td><td>${escapeHtml(breakdown || "See PDF for charge details")}</td></tr>`;
  }).join("")}${accountWide ? `<tr><td>Account-wide charges & credits</td><td>Account</td><td>—</td><td>${escapeHtml(formatSignedCurrency(accountWide))}</td><td>Statement-wide discounts or credits</td></tr>` : ""}</tbody><tfoot><tr><th colspan="3" scope="row">Total due</th><td>${escapeHtml(formatCurrency(lineTotal))}</td><td>${escapeHtml(analysis.fileName || "")}</td></tr></tfoot></table></div><p class="cellphone-billing-note">Names in the PDF are the account holder's; the statement does not establish which person uses each line.</p></section>`;
}

function renderVerizonDeviceBalances(analysis, selectedBill) {
  const months = [...(state.verizonDeviceHistory?.months || [])].sort((a, b) => a.month.localeCompare(b.month));
  const selected = months.at(-1);
  const deviceBillMonth = selected?.month || selectedBill.month;
  const parsed = (analysis?.lineItems || []).flatMap(line => (line.devicePayments || []).map(payment => ({ ...payment, number: line.number || "" })))
    .filter(item => Number.isFinite(Number(item.remainingBalance)) && Number(item.remainingBalance) >= 0);
  const balances = selected?.devices?.length ? selected.devices : parsed;
  const total = balances.reduce((sum, item) => sum + Number(item.remainingBalance), 0);
  const source = selected?.fileName || analysis?.fileName || "the selected PDF";
  const pointsFor = device => months.map(month => ({ month: month.month, value: month.devices.find(item => item.key === device.key)?.remainingBalance }))
    .filter(point => Number.isFinite(Number(point.value)));
  const sparkline = points => {
    if (!points.length) return "";
    const values = points.map(point => Number(point.value)), top = Math.max(...values), bottom = Math.min(...values);
    const x = index => points.length === 1 ? 55 : 4 + index / (points.length - 1) * 102;
    const y = value => 30 - (value - bottom) / Math.max(1, top - bottom) * 22;
    return `<svg class="cellphone-device-sparkline" viewBox="0 0 110 35" role="img" aria-label="Balance trend from ${escapeAttribute(formatCurrency(values[0]))} to ${escapeAttribute(formatCurrency(values.at(-1)))}"><polyline points="${values.map((value, index) => `${x(index)},${y(value)}`).join(" ")}"/><circle cx="${x(values.length - 1)}" cy="${y(values.at(-1))}" r="3"/></svg>`;
  };
  const historyDevices = months.at(-1)?.devices?.length ? months.at(-1).devices : balances;
  const mobileHistory = historyDevices.length ? `<div class="cellphone-device-mobile-list" aria-label="Device payment history by device">${historyDevices.map(device => {
    const points = months.flatMap(month => {
      const payment = month.devices.find(item => item.key === device.key);
      return payment ? [{ month: month.month, balance: Number(payment.remainingBalance), installment: payment.paymentNumber, total: payment.paymentTotal }] : [];
    });
    const latest = points.at(-1);
    if (!latest) return "";
    const reduction = Number(points[0].balance) - Number(latest.balance);
    return `<details class="cellphone-device-mobile-card"><summary><span><strong>${escapeHtml(device.device || "Device")}</strong><small>${escapeHtml(device.number || "")}</small></span><span class="cellphone-device-mobile-amount">${escapeHtml(formatCurrency(latest.balance))}<small>${points.length > 1 ? `${reduction >= 0 ? "−" : "+"}${escapeHtml(formatCurrency(Math.abs(reduction)))} since first bill` : "First saved bill"}</small></span></summary><div class="cellphone-device-mobile-months">${[...points].reverse().map(point => `<div><span>${escapeHtml(formatBudgetMonthLabel(point.month))}${Number.isFinite(Number(point.installment)) && Number.isFinite(Number(point.total)) ? `<small>Payment ${Number(point.installment)} of ${Number(point.total)}</small>` : ""}</span><strong>${escapeHtml(formatCurrency(point.balance))}</strong></div>`).join("")}</div></details>`;
  }).join("")}</div>` : "";
  const historyTable = months.length > 1 && historyDevices.length ? `<div class="cellphone-device-history"><h4>Monthly device balance history</h4><p>Newest bill first. A dash means the device was not listed with an installment balance on that bill.</p><div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table cellphone-device-history-table"><thead><tr><th>Bill month</th>${historyDevices.map(item => `<th title="${escapeAttribute(`${item.device} · ${item.number}`)}">${escapeHtml(item.device)}<small>${escapeHtml(item.number)}</small></th>`).join("")}<th>Total</th></tr></thead><tbody>${[...months].reverse().map(month => `<tr><th scope="row">${escapeHtml(formatBudgetMonthLabel(month.month))}</th>${historyDevices.map(item => { const value = month.devices.find(device => device.key === item.key)?.remainingBalance; return `<td>${Number.isFinite(Number(value)) ? escapeHtml(formatCurrency(Number(value))) : "—"}</td>`; }).join("")}<td><strong>${escapeHtml(formatCurrency(month.devices.filter(device => historyDevices.some(item => item.key === device.key)).reduce((sum, item) => sum + Number(item.remainingBalance || 0), 0)))}</strong></td></tr>`).join("")}</tbody></table></div></div>` : "";
  const syncButton = isMobileVerizonDevice() ? "" : `<button type="button" class="ghost" id="syncVerizonDeviceHistoryBtn" ${verizonDeviceHistoryRefreshInFlight ? "disabled" : ""}>${verizonDeviceHistoryRefreshInFlight ? "Reading PDFs…" : "Sync balances from bill folder"}</button>`;
  return `<section class="cellphone-device-balances" aria-label="Remaining device balances"><div class="cellphone-device-balances-head"><div><span>Device payment agreements</span><h3>Balance remaining on each device</h3><p>${escapeHtml(formatBudgetMonthLabel(deviceBillMonth))} statement · ${balances.length ? `${balances.length} financed devices` : "Balances have not been loaded yet"}</p></div><div class="cellphone-device-balances-actions">${balances.length ? `<strong>${escapeHtml(formatCurrency(total))}<small>total remaining</small></strong>` : ""}${syncButton}</div></div><p class="cellphone-device-sync-status" role="status">${escapeHtml(verizonDeviceHistoryStatus || (state.verizonDeviceHistory?.syncedAt ? `History saved to Admin data on ${new Date(state.verizonDeviceHistory.syncedAt).toLocaleString()}.` : "On the home computer, sync the local bills to show current and past device balances."))}</p>${balances.length ? `${mobileHistory}<div class="cellphone-billing-table-wrap cellphone-device-desktop-table"><table class="cellphone-billing-table cellphone-device-balance-table"><thead><tr><th>Line</th><th>Device</th><th>Payment</th><th>Remaining</th><th>Change since first bill</th><th>Trend</th></tr></thead><tbody>${balances.map(item => { const points = pointsFor(item), first = Number(points[0]?.value), current = Number(item.remainingBalance), reduction = first - current; return `<tr><td>${escapeHtml(item.number || "")}</td><td>${escapeHtml(item.device || "Device")}</td><td>${Number.isFinite(Number(item.paymentNumber)) && Number.isFinite(Number(item.paymentTotal)) ? `${Number(item.paymentNumber)} of ${Number(item.paymentTotal)}` : "—"}</td><td><strong>${escapeHtml(formatCurrency(current))}</strong></td><td>${points.length > 1 ? `${reduction >= 0 ? "−" : "+"}${escapeHtml(formatCurrency(Math.abs(reduction)))}` : "—"}</td><td>${sparkline(points)}</td></tr>`; }).join("")}</tbody><tfoot><tr><th colspan="3" scope="row">Total stated remaining</th><td>${escapeHtml(formatCurrency(total))}</td><td colspan="2"></td></tr></tfoot></table></div>${historyTable}<p class="cellphone-billing-note">Balances are installment amounts stated on ${escapeHtml(source)}. Monthly promotional credits can lower the bill without reducing the stated device payoff balance. Historical balances come from the saved PDF statements.</p>` : `<p>${isMobileVerizonDevice() ? "No device history has loaded from Admin data. Reopen this page after its shared data finishes syncing." : "Read the PDFs on the home computer and save the results to Admin data using the sync button."}</p>`}</section>`;
}

function isMobileVerizonDevice() {
  return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

async function syncVerizonDeviceHistory(force = false) {
  if (!isAdminClient() || verizonDeviceHistoryRefreshInFlight || (!force && verizonDeviceHistoryCheckedThisSession)) return;
  if (!force && state.verizonDeviceHistory?.months?.length) return;
  if (isMobileVerizonDevice()) return;
  verizonDeviceHistoryCheckedThisSession = true;
  verizonDeviceHistoryStatus = "Reading device balances from the local Verizon bill folder…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);
  verizonDeviceHistoryRefreshInFlight = (async () => {
    try {
      if (cellphoneBillingHistoryDialog?.open) renderCellphoneBillingHistoryDialog();
      const response = await fetch("http://127.0.0.1:8765/verizon-device-history", { cache: "no-store", signal: controller.signal });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || `Local reader returned ${response.status}.`);
      if (!Array.isArray(result.months) || !result.months.every(month => /^\d{4}-\d{2}$/.test(month.month) && Array.isArray(month.devices))) throw new Error("The local reader returned invalid device history.");
      state.verizonDeviceHistory = { months: result.months, latestMonth: result.latestMonth, syncedAt: new Date().toISOString() };
      saveState();
      verizonDeviceHistoryStatus = `${result.months.length} bills loaded through ${formatBudgetMonthLabel(result.latestMonth)}. Balances saved to Admin data.`;
    } catch (error) {
      verizonDeviceHistoryStatus = `Could not load local device history: ${error?.message || error}. Start the local bill reader on the home computer and retry.`;
    } finally {
      clearTimeout(timeout);
      verizonDeviceHistoryRefreshInFlight = null;
      if (cellphoneBillingHistoryDialog?.open) renderCellphoneBillingHistoryDialog();
    }
  })();
  return verizonDeviceHistoryRefreshInFlight;
}

async function processVerizonBill(month = "") {
  verizonBillProcessStatus = `Reading ${month ? formatBudgetMonthLabel(month) : "the latest"} PDF in the bill folder…`;
  const status = cellphoneBillingHistoryBody?.querySelector(".cellphone-bill-process-status");
  if (status) status.textContent = verizonBillProcessStatus;
  try {
    const endpoint = month ? `http://127.0.0.1:8765/verizon-bill?month=${encodeURIComponent(month)}` : "http://127.0.0.1:8765/verizon-bill/latest";
    const response = await fetch(endpoint, { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `Local reader returned ${response.status}.`);
    if (!/^\d{4}-\d{2}$/.test(result.month) || !Number.isFinite(Number(result.total)) || !Array.isArray(result.lineItems)) throw new Error("The local reader returned an invalid bill summary.");
    const sharedResult = { ...result, lineItems: result.lineItems.map(line => {
      const { devicePayments, ...sharedLine } = line;
      return sharedLine;
    }) };
    state.verizonBillReviews = { ...(state.verizonBillReviews || {}), [result.month]: sharedResult };
    if (!state.verizonBillAnalysis?.month || result.month >= state.verizonBillAnalysis.month) state.verizonBillAnalysis = sharedResult;
    if (!month) selectedVerizonBillingMonth = result.month;
    if (!month) selectedVerizonReviewTab = "monthly";
    verizonBillProcessStatus = `${result.fileName} processed. Its line charges now match the selected statement.`;
    saveState();
  } catch (error) {
    verizonBillProcessStatus = error instanceof TypeError
      ? "Could not reach the local bill reader. Use the home computer and start the Home Heating Oil Gauge Photo Reader task, then try again."
      : `Could not process the bill. ${error?.message || "Check the PDF and try again."}`;
  }
  renderCellphoneBillingHistoryDialog();
}

function renderCellphoneBillingHistoryDialog() {
  if (!cellphoneBillingHistoryBody) return;
  const latestAnalysis = state.verizonBillAnalysis;
  const billReviews = state.verizonBillReviews || {};
  const billHistory = [...VERIZON_BILL_HISTORY];
  for (const reviewedBill of [...Object.values(billReviews), latestAnalysis].filter(Boolean)) {
    if (!/^\d{4}-\d{2}$/.test(reviewedBill.month) || !Number.isFinite(Number(reviewedBill.total))) continue;
    const analyzedBill = {
      month: reviewedBill.month, total: Number(reviewedBill.total), currentCharges: Number(reviewedBill.currentCharges ?? reviewedBill.total), previousBalance: Number(reviewedBill.previousBalance || 0),
      billingPeriod: reviewedBill.billingPeriod || "", dueDate: reviewedBill.dueDate || "See PDF",
      autoPayDate: reviewedBill.autoPayDate || "See PDF", pdfFile: reviewedBill.fileName || "",
      note: describeProcessedVerizonBill(reviewedBill)
    };
    const existing = billHistory.findIndex(bill => bill.month === reviewedBill.month);
    if (existing >= 0) billHistory[existing] = analyzedBill;
    else billHistory.push(analyzedBill);
  }
  billHistory.sort((a, b) => a.month.localeCompare(b.month));
  const latestDeviceMonth = state.verizonDeviceHistory?.latestMonth || "";
  const latestReviewedBillMonth = billHistory.at(-1)?.month || "";
  const selectedMatchIndex = billHistory.findIndex(bill => bill.month === selectedVerizonBillingMonth);
  const selectedIndex = selectedMatchIndex >= 0 ? selectedMatchIndex : billHistory.length - 1;
  const selectedBill = billHistory[selectedIndex] || billHistory[billHistory.length - 1];
  const analysis = billReviews[selectedBill.month] || (latestAnalysis?.month === selectedBill.month ? latestAnalysis : null);
  selectedVerizonBillingMonth = selectedBill.month;
  const previousBill = selectedIndex > 0 ? billHistory[selectedIndex - 1] : null;
  const change = previousBill ? selectedBill.total - previousBill.total : 0;
  const chargeChange = previousBill ? selectedBill.currentCharges - previousBill.currentCharges : 0;
  const changePercent = previousBill?.total ? (change / previousBill.total) * 100 : 0;
  const changeDirection = change > 0 ? "increased" : (change < 0 ? "decreased" : "held steady");
  const changeTone = change > 0 ? "is-increase" : (change < 0 ? "is-decrease" : "is-neutral");
  const targetGap = selectedBill.total - 300;
  const selectedMonthLabel = formatBudgetMonthLabel(selectedBill.month);
  const previousMonthLabel = previousBill ? formatBudgetMonthLabel(previousBill.month) : "No earlier bill";
  const attTransactions = getAttCancellationTransactions();
  const attTotals = getAttCancellationTotals();
  const attPhoneReturns = getAttPhoneReturns();
  const rejectedPhoneCount = attPhoneReturns.phones.filter(phone => phone.status === "Rejected at delivery").length;
  const awaitingPhoneCount = attPhoneReturns.phones.filter(phone => phone.status === "Awaiting delivery").length;
  cellphoneBillingHistoryBody.innerHTML = `
    <section class="cellphone-review-header">
      <div><span class="cellphone-review-kicker">Monthly bill review</span><h3>${selectedVerizonReviewTab === "devices" && latestDeviceMonth ? `${escapeHtml(formatBudgetMonthLabel(latestDeviceMonth))} device payments` : `${escapeHtml(selectedMonthLabel)} Verizon statement`}</h3><p>Review a local PDF bill, compare it with the prior statement, and identify what needs follow-up.</p></div>
      <div class="cellphone-review-controls" aria-label="Choose Verizon bill">
        <button type="button" class="ghost cellphone-bill-nav" data-verizon-month-step="-1"${selectedIndex === 0 ? " disabled" : ""}>Previous</button>
        <label for="cellphoneBillSelect">Bill
          <select id="cellphoneBillSelect">${[...billHistory].sort((a, b) => b.month.localeCompare(a.month)).map(bill => `<option value="${escapeAttribute(bill.month)}"${bill.month === selectedBill.month ? " selected" : ""}>${escapeHtml(formatBudgetMonthLabel(bill.month))} - ${escapeHtml(formatCurrency(bill.total))}</option>`).join("")}</select>
        </label>
        <button type="button" class="ghost cellphone-bill-nav" data-verizon-month-step="1"${selectedIndex === billHistory.length - 1 ? " disabled" : ""}>Next</button>
        <button type="button" class="primary" id="processLatestVerizonBillBtn">Process latest bill</button>
        <button type="button" class="ghost" id="processSelectedVerizonBillBtn">Process selected bill</button>
        <input id="selectedCellphoneBillPdf" type="file" accept="application/pdf" hidden>
        <button type="button" class="ghost cellphone-open-pdf" id="chooseSelectedCellphoneBillPdf" title="Choose ${escapeAttribute(selectedBill.pdfFile)} from your Verizon Cellphone Bills folder">Choose PDF</button>
        <button type="button" class="ghost cellphone-open-pdf" id="openSelectedCellphoneBillPdf"${selectedVerizonPdfFile && selectedVerizonPdfMonth === selectedBill.month ? "" : " disabled"}>Open selected PDF</button>
      </div>
    </section>
    <p class="cellphone-bill-folder"><strong>Bill folder:</strong> <code>C:\\Software Developement\\ChatGPT Codex\\Patrick Glanville\\Verizon Cellphone Bills</code></p>
    <p class="cellphone-bill-process-status" aria-live="polite">${escapeHtml(verizonBillProcessStatus)}</p>
    ${latestDeviceMonth > latestReviewedBillMonth ? `<p class="cellphone-device-latest-banner">${escapeHtml(formatBudgetMonthLabel(latestDeviceMonth))} device balances are available in Device Payments. The full bill charge review saved to Admin data currently ends in ${escapeHtml(formatBudgetMonthLabel(latestReviewedBillMonth))}.</p>` : ""}
    <nav class="cellphone-review-tabs" aria-label="Verizon bill review sections">${[
      ["monthly", "Monthly Bill"],
      ["devices", "Device Payments"],
      ["planning", "Account Planning"],
      ["discounts", "Discounts & Reminders"],
      ["att", "AT&T Cancellation"],
      ["notes", "Notes"]
    ].map(([id, label]) => `<button type="button" class="cellphone-review-tab" data-cellphone-review-tab="${id}" role="tab" aria-selected="${selectedVerizonReviewTab === id}">${label}</button>`).join("")}</nav>
    <div class="cellphone-review-tab-panel" data-cellphone-review-tab-panel="monthly"${selectedVerizonReviewTab === "monthly" ? "" : " hidden"}>
    ${analysis?.month === selectedBill.month ? `<section class="cellphone-bill-analysis"><h3>Selected PDF analysis · ${escapeHtml(analysis.fileName || "")}</h3><p><strong>${escapeHtml(formatCurrency(analysis.total))} due</strong>${analysis.previousTotal != null ? ` · ${escapeHtml(formatSignedCurrency(analysis.change))} versus ${escapeHtml(analysis.previousFileName || "previous bill")}` : ""}. Billing period: ${escapeHtml(analysis.billingPeriod || "See PDF")}. Auto Pay: ${escapeHtml(analysis.autoPayDate || "See PDF")}.</p><div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>Charge or credit</th><th>Current</th><th>Change</th></tr></thead><tbody>${Object.entries(analysis.buckets || {}).map(([label, amount]) => `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(formatCurrency(amount))}</td><td>${analysis.bucketChanges?.[label] == null ? "—" : escapeHtml(formatSignedCurrency(analysis.bucketChanges[label]))}</td></tr>`).join("")}</tbody></table></div><p><strong>Usage and charge reasons:</strong> International mobile minutes were ${escapeHtml(formatCurrency(analysis.internationalMobile || 0))}${analysis.previousInternationalMobile == null ? "" : ` versus ${escapeHtml(formatCurrency(analysis.previousInternationalMobile))} previously`}. ${analysis.bucketReconciled ? "Changes in one-time usage, surcharges, perks, and taxes explain the total; see the rows above for their exact effects." : "The line-charge table reconciles to the total; category comparison is unavailable for this statement."}</p><p>${escapeHtml(analysis.usageNote || "")}</p><p class="cellphone-billing-note">${analysis.bucketReconciled ? "Itemized categories reconcile to the statement total." : "Line totals reconcile to the statement total; category subtotals could not be fully reconciled for this PDF."} Processing uses the local helper on the home computer; this saved review is available on other devices after Admin data sync.</p></section>` : ""}
    ${analysis?.month === selectedBill.month && Array.isArray(analysis.perks) && analysis.perks.length ? `<section class="cellphone-bill-analysis" aria-label="Perk charges and credits"><h3>Perk charges and credits</h3><p>These are the products and plan perks listed on the selected PDF. Positive amounts are charges; negative amounts are credits or discounts.</p><div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>Perk</th><th>Charge or credit</th></tr></thead><tbody>${analysis.perks.map(perk => `<tr><td>${escapeHtml(perk.name || "")}</td><td>${escapeHtml(formatSignedCurrency(perk.amount || 0))}</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row">Net perk charges</th><td>${escapeHtml(formatCurrency(analysis.buckets?.["Products and plan perks"] || 0))}</td></tr></tfoot></table></div>${analysis.bucketChanges?.["Products and plan perks"] == null ? "" : `<p>Net perks changed ${escapeHtml(formatSignedCurrency(analysis.bucketChanges["Products and plan perks"]))} from the prior statement.</p>`}</section>` : ""}
    <section class="cellphone-review-metrics" aria-label="${escapeAttribute(selectedMonthLabel)} bill summary">
      <article><span>Total due</span><strong>${escapeHtml(formatCurrency(selectedBill.total))}</strong><small>Auto Pay ${escapeHtml(selectedBill.autoPayDate)}</small></article>
      <article class="${changeTone}"><span>Change from ${escapeHtml(previousMonthLabel)}</span><strong>${previousBill ? escapeHtml(formatSignedCurrency(change)) : "Baseline"}</strong><small>${previousBill ? `${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(1)}%` : "First saved bill"}</small></article>
      <article><span>This month's charges</span><strong>${escapeHtml(formatCurrency(selectedBill.currentCharges))}</strong><small>Prior balance / credits: ${escapeHtml(formatSignedCurrency(selectedBill.previousBalance))}</small></article>
      <article><span>Bill target</span><strong>${escapeHtml(formatSignedCurrency(targetGap))}</strong><small>${targetGap > 0 ? "above the $300 target" : "at or below the $300 target"}</small></article>
    </section>
    <section class="cellphone-review-comparison">
      <div class="cellphone-review-section-head"><div><span>Month-to-month comparison</span><h3>${escapeHtml(previousMonthLabel)} to ${escapeHtml(selectedMonthLabel)}</h3></div><strong class="${changeTone}">${previousBill ? `${escapeHtml(formatCurrency(Math.abs(change)))} ${escapeHtml(changeDirection)}` : "Starting point"}</strong></div>
      <div class="cellphone-review-compare-grid">
        <div><span>Previous total due</span><strong>${previousBill ? escapeHtml(formatCurrency(previousBill.total)) : "-"}</strong></div>
        <div><span>Selected total due</span><strong>${escapeHtml(formatCurrency(selectedBill.total))}</strong></div>
        <div><span>Charges change</span><strong class="${chargeChange > 0 ? "is-increase" : (chargeChange < 0 ? "is-decrease" : "")}">${previousBill ? escapeHtml(formatSignedCurrency(chargeChange)) : "-"}</strong></div>
        <div><span>Review finding</span><strong>${escapeHtml(selectedBill.note)}</strong></div>
      </div>
      <div class="cellphone-review-facts"><span><strong>Billing period:</strong> ${escapeHtml(selectedBill.billingPeriod)}</span><span><strong>Due:</strong> ${escapeHtml(selectedBill.dueDate)}</span><span><strong>Auto Pay:</strong> ${escapeHtml(selectedBill.autoPayDate)}</span><span><strong>Local PDF:</strong> ${escapeHtml(selectedBill.pdfFile)}</span></div>
    </section>
    ${selectedBill.month === "2026-11" ? `<section class="cellphone-review-comparison" aria-label="November charges by line">
      <div class="cellphone-review-section-head"><div><span>Statement summary</span><h3>November charges by line</h3></div><strong>$390.73 total due</strong></div>
      <div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>Line</th><th>Device</th><th>Charge</th></tr></thead><tbody>
        ${[
          ["329-333-1007", "iPad Air 11-inch", 20.94],
          ["612-581-0697", "iPhone 14 Plus", 31.28],
          ["612-581-0697", "Apple Watch (Number Share)", 26.18],
          ["914-409-5907", "iPhone 17 Pro", 41.50],
          ["914-409-5940", "iPhone 17 Pro", 49.11],
          ["914-672-2393", "iPhone 17 Pro Max", 68.44],
          ["914-675-4305", "iPhone 17 Pro", 21.74],
          ["914-953-0851", "iPhone 17 Pro Max", 151.54]
        ].map(([number, device, amount]) => `<tr><td>${escapeHtml(number)}</td><td>${escapeHtml(device)}</td><td>${escapeHtml(formatCurrency(amount))}</td></tr>`).join("")}
      </tbody><tfoot><tr><th colspan="2" scope="row">Line charges</th><td>$410.73</td></tr><tr><th colspan="2" scope="row">Account-wide loyalty credit</th><td>−$20.00</td></tr><tr><th colspan="2" scope="row">Total due</th><td>$390.73</td></tr></tfoot></table></div>
    </section><section class="cellphone-review-comparison" aria-label="November line charge analysis">
      <div class="cellphone-review-section-head"><div><span>Line-by-line analysis</span><h3>Why 914-953-0851 is the highest line</h3></div><strong class="is-increase">$151.54 · 38.8% of the bill</strong></div>
      <p>This line is $83.10 above the next highest line (914-672-2393 at $68.44), or about 2.2 times as much. Its charge also rose $11.93 from October's $139.61, even though the overall bill fell $81.26.</p>
      <div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>914-953-0851 charge</th><th>November amount</th><th>What to check</th></tr></thead><tbody>
        <tr><td>International minutes (one-time)</td><td>$55.72</td><td>Confirm the calls and whether an international calling option would cost less.</td></tr>
        <tr><td>Plan after Auto Pay and loyalty discounts</td><td>$22.50</td><td>$40.00 plan less $10.00 Auto Pay and $7.50 loyalty discounts.</td></tr>
        <tr><td>iPhone 17 Pro Max device payment</td><td>$38.88</td><td>Payment 8 of 36; $1,088.64 remains on the device.</td></tr>
        <tr><td>Surcharges</td><td>$32.48</td><td>Includes $25.23 Federal Universal Service Charge; review its connection to international usage.</td></tr>
        <tr><td>Taxes and government fees</td><td>$1.96</td><td>Statement's line-level taxes and fees.</td></tr>
        <tr><th scope="row">Total for this line</th><th>$151.54</th><td>$55.72 + $22.50 + $38.88 + $32.48 + $1.96.</td></tr>
      </tbody></table></div>
      <p class="cellphone-billing-note">The international minutes and Federal Universal Service Charge total $80.95. The statement does not explain the surcharge calculation, so ask Verizon to confirm it before assuming all $80.95 can be avoided. If the $55.72 one-time charge does not recur, this line would be $95.82 before any related surcharge change.</p>
    </section>` : ""}
    ${buildHistoryLineChart(billHistory.map(point => ({ label: formatBudgetMonthLabel(point.month).slice(0, 3), value: point.total })), "Verizon monthly bill history")}
    <section class="cellphone-billing-insight"><h3>Selected-bill review</h3><p>${escapeHtml(selectedBill.note)}</p><p class="cellphone-billing-note">This is a comparison workspace. The selected statement data is read from the local PDF record and does not change the Admin bill budget.</p></section>
    </div>
    ${renderVerizonDiscountReminders(analysis)}
    <section class="cellphone-switch-analysis cellphone-review-tab-panel" data-cellphone-review-tab-panel="att" aria-labelledby="attSwitchAnalysisTitle"${selectedVerizonReviewTab === "att" ? "" : " hidden"}>
      <div class="cellphone-switch-analysis-head"><div><span>Decision support</span><h3 id="attSwitchAnalysisTitle">Potential AT&amp;T switch validation</h3><p>Started ${escapeHtml(ATT_SWITCH_VALIDATION.started)} after a sales approach at ${escapeHtml(ATT_SWITCH_VALIDATION.location)}. This review does not complete, cancel, or change either carrier account.</p></div><strong class="cellphone-switch-pending">Written terms needed</strong></div>
      <div class="cellphone-switch-assessment"><strong>Initial assessment</strong><p>${escapeHtml(ATT_SWITCH_VALIDATION.assessment)}</p></div>
      <div class="cellphone-switch-facts"><article><span>Latest Verizon statement</span><strong>${escapeHtml(formatCurrency(billHistory[billHistory.length - 1].total))}</strong><small>${escapeHtml(formatBudgetMonthLabel(billHistory[billHistory.length - 1].month))} total; verify recurring charges before comparing.</small></article><article><span>AT&amp;T projected monthly</span><strong>${escapeHtml(formatCurrency(ATT_SWITCH_VALIDATION.monthlyWireless))}</strong><small>${escapeHtml(ATT_SWITCH_VALIDATION.monthlyExclusions)}</small></article><article><span>Monthly difference</span><strong>${escapeHtml(formatCurrency(billHistory[billHistory.length - 1].total - ATT_SWITCH_VALIDATION.monthlyWireless))}</strong><small>Compared with the latest Verizon statement before AT&amp;T taxes and surcharges.</small></article></div>
      <div class="cellphone-switch-grid"><div><h4>Validate before you finish switching</h4><ol>${ATT_SWITCH_VALIDATION.checks.map(check => `<li>${escapeHtml(check)}</li>`).join("")}</ol></div><div><h4>What the signed order shows</h4><p>Five lines are porting with new devices on 36-month, 0% installment plans and Next Up Anytime. The order shows ${escapeHtml(formatCurrency(ATT_SWITCH_VALIDATION.salesTaxToday))} in sales tax due today and ${escapeHtml(formatCurrency(ATT_SWITCH_VALIDATION.firstBillActivation))} in activation fees on the first bill.</p><p>It lists a $250 BJ's reward-card offer and an AT&amp;T Visa Switcher offer of up to $800 for each eligible ported line. The device trade-in credits are shown as monthly credits for 36 months, starting in 2–3 billing cycles.</p><p>Pressure to decide quickly is a reason to verify the paperwork. It does not by itself prove the representative or offer was improper.</p><h4>Official AT&amp;T references</h4><p class="cellphone-switch-links"><a href="https://www.att.com/wireless/byod/" target="_blank" rel="noopener noreferrer">Bring your own device offers</a><a href="https://www.att.com/wireless/switch-and-save/" target="_blank" rel="noopener noreferrer">Switch-and-save terms</a><a href="https://www.att.com/wireless/try-and-switch/" target="_blank" rel="noopener noreferrer">Try AT&amp;T coverage</a></p></div></div>
      <div class="cellphone-switch-email"><strong>Order evidence reviewed</strong><span>${escapeHtml(ATT_SWITCH_VALIDATION.orderStatus)}. Submit each trade-in within 30 days, upload the prior-carrier bill within 60 days for the Switcher reward, and keep the AT&amp;T lines active for 12 months to avoid a reward-card chargeback.</span></div>
      <article class="att-cancellation-letter" aria-labelledby="attCancellationLetterTitle"><div class="att-cancellation-letter-head"><div><span>Sendable cancellation request</span><h4 id="attCancellationLetterTitle">Request to cancel AT&amp;T order ${escapeHtml(ATT_SWITCH_VALIDATION.orderNumber)}</h4></div><button type="button" class="ghost" id="downloadAttCancellationLetterBtn">Download letter</button></div><p>After reviewing the order, I have decided not to switch from Verizon to AT&amp;T. The estimated AT&amp;T wireless charge is ${escapeHtml(formatCurrency(ATT_SWITCH_VALIDATION.monthlyWireless))} per month, which is about $300 before variable taxes and surcharges. The order also includes carrier administrative and regulatory recovery charges and a $10 Next Up Anytime feature per line.</p><p>My current bank record shows ${escapeHtml(formatCurrency(attTotals.charges))} in AT&amp;T charges and ${escapeHtml(formatCurrency(attTotals.credits))} in ${escapeHtml(getAttCreditWording(attTotals))}, ${escapeHtml(formatAttNetDifference(attTotals))}. ${escapeHtml(getAttBalanceExplanation(attTotals))} Please confirm that all remaining charges are reversed or refunded to the original payment method, and provide written confirmation when the provisional credit becomes final.</p><p>I recently added lines to my Verizon account and already paid related taxes, activation, and other upfront charges. Recovering those costs while waiting for conditional AT&amp;T device credits and Switcher rewards to pay Verizon is too uncertain and does not make financial sense for me. I did not have enough time to complete a full analysis before the switch was initiated.</p><p>Please cancel this order, stop all device shipments, stop all number ports, and confirm in writing that no activation, service, device, return, or cancellation charges will apply. I will notify Verizon that I am no longer switching.</p></article>
      <section class="att-cancellation-notes" aria-labelledby="attCancellationNotesTitle">
        <div class="att-cancellation-notes-head"><div><span>Notes · Bank transaction record</span><h4 id="attCancellationNotesTitle">AT&amp;T cancellation record</h4><p>Current bank entries only. A provisional credit may change until the bank finalizes the claim.</p></div><button type="button" class="ghost" id="addAttCancellationTransactionBtn">Add transaction</button></div>
        <div class="att-cancellation-summary"><div><span>Charges</span><strong>${escapeHtml(formatCurrency(attTotals.charges))}</strong></div><div><span>Credits</span><strong>${escapeHtml(formatCurrency(attTotals.credits))}</strong></div><div><span>${escapeHtml(getAttBalanceLabel(attTotals))}</span><strong>${escapeHtml(formatCurrency(Math.abs(attTotals.net)))}</strong><small>${escapeHtml(getAttBalanceExplanation(attTotals))}</small></div></div>
        <div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table"><thead><tr><th>Date</th><th>Bank description</th><th>Charge</th><th>Credit</th><th>Actions</th></tr></thead><tbody>${attTransactions.length ? attTransactions.map(transaction => `<tr class="att-transaction-${transaction.type === "credit" ? "credit" : "charge"}"><td>${escapeHtml(formatAttTransactionDate(transaction.date))}</td><td>${escapeHtml(transaction.description)}</td><td>${transaction.type === "charge" ? escapeHtml(formatCurrency(transaction.amount)) : "—"}</td><td>${transaction.type === "credit" ? escapeHtml(formatCurrency(transaction.amount)) : "—"}</td><td class="att-cancellation-actions"><button type="button" class="ghost" data-att-transaction-edit="${escapeAttribute(transaction.id)}">Edit</button><button type="button" class="ghost" data-att-transaction-delete="${escapeAttribute(transaction.id)}">Delete</button></td></tr>`).join("") : '<tr><td colspan="5">No transactions recorded. Add a charge or credit above.</td></tr>'}</tbody><tfoot><tr class="att-cancellation-total-row"><th colspan="2" scope="row">Totals</th><td>${escapeHtml(formatCurrency(attTotals.charges))}</td><td>${escapeHtml(formatCurrency(attTotals.credits))}</td><td class="att-cancellation-net" title="${escapeAttribute(getAttBalanceExplanation(attTotals))}">${escapeHtml(getAttBalanceLabel(attTotals))}: ${escapeHtml(formatCurrency(Math.abs(attTotals.net)))}</td></tr></tfoot></table></div>
        <form id="attCancellationTransactionForm" class="att-cancellation-form" hidden><h5 id="attTransactionFormTitle">Add transaction</h5><div class="att-cancellation-form-grid"><label>Date<input id="attTransactionDate" type="date" required></label><label>Type<select id="attTransactionType"><option value="charge">Charge</option><option value="credit">Credit</option></select></label><label>Amount ($)<input id="attTransactionAmount" type="number" min="0.01" step="0.01" required></label><label class="att-cancellation-description">Bank description<input id="attTransactionDescription" type="text" maxlength="180" required></label></div><div class="att-cancellation-form-actions"><button type="submit" class="primary">Save transaction</button><button type="button" class="ghost" id="cancelAttTransactionEditBtn">Cancel</button></div></form>
        <div class="att-cancellation-note-details"><p><strong>AT&amp;T cancellation:</strong> ${escapeHtml(ATT_CANCELLATION_NOTES.cancellationNumber)}</p><p><strong>Reference number:</strong> ${escapeHtml(ATT_CANCELLATION_NOTES.referenceNumber)}</p><p>${escapeHtml(ATT_CANCELLATION_NOTES.deliveryExpectation)}</p><p>${escapeHtml(ATT_CANCELLATION_NOTES.returnPlan)}</p></div>
      </section>
      <section class="att-phone-returns" aria-labelledby="attPhoneReturnsTitle">
        <div class="att-phone-returns-head"><div><span>FedEx return tracking</span><h4 id="attPhoneReturnsTitle">AT&amp;T phone returns · ${rejectedPhoneCount} rejected / ${awaitingPhoneCount} awaiting</h4><p>Original package numbers come from the FedEx label photos. Rejection is recorded from your report; return tracking and AT&amp;T receipt remain unconfirmed until you enter them.</p></div><strong>5 phone packages</strong></div>
        <div class="att-phone-call"><label>AT&amp;T call date<input id="attPhoneCallDate" type="date" value="${escapeAttribute(attPhoneReturns.callDate || "")}"></label><label>AT&amp;T reference #<input id="attPhoneCallReference" type="text" value="${escapeAttribute(attPhoneReturns.reference || "")}"></label><label class="att-phone-call-notes">Call notes<input id="attPhoneCallNotes" type="text" value="${escapeAttribute(attPhoneReturns.callNotes || "")}"></label></div>
        <div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table att-phone-returns-table"><thead><tr><th>Package</th><th>Status</th><th>Original FedEx tracking</th><th>Return tracking / confirmation</th><th>Label photo</th><th>Follow-up notes</th></tr></thead><tbody>${attPhoneReturns.phones.map(phone => `<tr data-att-phone-id="${escapeAttribute(phone.id)}"><td><strong>${escapeHtml(phone.label)}</strong></td><td><select class="att-phone-status" aria-label="${escapeAttribute(phone.label)} status">${["Awaiting delivery", "Rejected at delivery", "Return in transit", "Received by AT&T", "Refund confirmed"].map(status => `<option value="${escapeAttribute(status)}"${phone.status === status ? " selected" : ""}>${escapeHtml(status)}</option>`).join("")}</select></td><td><input class="att-phone-shipment" type="text" inputmode="numeric" value="${escapeAttribute(phone.shipmentTracking || "")}" aria-label="${escapeAttribute(phone.label)} original FedEx tracking"></td><td><input class="att-phone-return" type="text" value="${escapeAttribute(phone.returnTracking || "")}" placeholder="Pending FedEx scan" aria-label="${escapeAttribute(phone.label)} return tracking"></td><td>${phone.evidence ? escapeHtml(phone.evidence) : "—"}</td><td><input class="att-phone-notes" type="text" value="${escapeAttribute(phone.notes || "")}" placeholder="Add an update" aria-label="${escapeAttribute(phone.label)} follow-up notes"></td></tr>`).join("")}</tbody></table></div>
        <div class="att-phone-returns-footer"><span>Label photos are stored locally in Downloads → Test; they are not included in the app.</span><button type="button" class="primary" id="saveAttPhoneReturnsBtn">Save phone tracking</button></div><p id="attPhoneReturnsStatus" class="att-phone-returns-status" aria-live="polite"></p>
      </section>
      <section class="verizon-notes-2" aria-labelledby="verizonNotes2Title"><div class="verizon-notes-2-head"><div><span>Notes 2</span><h4 id="verizonNotes2Title">Editable Verizon / AT&amp;T follow-up notes</h4></div><button type="button" class="save-notes-2" id="saveVerizonNotes2Btn">Save Notes 2</button></div><textarea id="verizonNotes2Input" rows="14" aria-label="Notes 2">${escapeHtml(state.verizonCellphoneNotes2 || DEFAULT_VERIZON_CELLPHONE_NOTES_2)}</textarea><p id="verizonNotes2Status" class="verizon-notes-2-status" aria-live="polite">Saved with your Admin data.</p></section>
    </section>
    <div class="cellphone-review-tab-panel" data-cellphone-review-tab-panel="monthly"${selectedVerizonReviewTab === "monthly" ? "" : " hidden"}><div class="cellphone-billing-table-wrap"><table class="cellphone-billing-table cellphone-history-selector-table"><thead><tr><th>Bill month</th><th>Total due</th><th>Change</th><th>Review summary</th><th>Source</th></tr></thead><tbody>${billHistory.map((point, index) => `<tr data-verizon-bill-month="${escapeAttribute(point.month)}" class="${point.month === selectedBill.month ? "is-selected" : ""}" tabindex="0"><td>${escapeHtml(formatBudgetMonthLabel(point.month))}</td><td>${escapeHtml(formatCurrency(point.total))}</td><td>${index ? escapeHtml(formatSignedCurrency(point.total - billHistory[index - 1].total)) : "-"}</td><td>${escapeHtml(point.note)}</td><td>${escapeHtml(point.pdfFile)}</td></tr>`).reverse().join("")}</tbody></table></div></div>
    <div class="cellphone-review-tab-panel" data-cellphone-review-tab-panel="planning"${selectedVerizonReviewTab === "planning" ? "" : " hidden"}><details class="cellphone-review-details" open><summary>Account planning and contribution review</summary><section class="cellphone-billing-insight"><h3>Line ownership and contributions</h3><p>Georgette is confirmed as the owner of line 914-953-0851. The selected statement shows its device and actual charges below. Other person-by-person contributions require a confirmed line-owner mapping; the PDF lists the account holder on every line.</p></section>${renderVerizonStatementLines(analysis, selectedBill)}<section class="cellphone-billing-insight"><h3>Path toward $300</h3><p>The selected bill is ${escapeHtml(formatCurrency(Math.abs(targetGap)))} ${targetGap > 0 ? "above" : "at or below"} the $300 target. Review the selected statement charges above for plan, device, perk, one-time usage, and fee changes before estimating savings. Confirm that changing a line will preserve any device and loyalty credits.</p></section><section class="cellphone-discount-review"><h3>Discount and eligibility review</h3><ul><li>Keep the currently active loyalty credit and ask Verizon why its amount changed.</li><li>Confirm every eligible phone line and payment method receives the intended Auto Pay and paper-free discount.</li><li>Do not transfer, cancel, or change a line without confirming whether device credits continue.</li><li>Ask Verizon to audit account-specific loyalty, employer, military, teacher, first-responder, and income-based Lifeline eligibility before changing plans.</li></ul></section></details></div>`;

  cellphoneBillingHistoryBody.insertAdjacentHTML("beforeend", `<section class="cellphone-review-tab-panel" data-cellphone-review-tab-panel="devices"${selectedVerizonReviewTab === "devices" ? "" : " hidden"}>${renderVerizonDeviceBalances(analysis, selectedBill)}</section>`);
  cellphoneBillingHistoryBody.querySelector("#syncVerizonDeviceHistoryBtn")?.addEventListener("click", () => syncVerizonDeviceHistory(true));
  cellphoneBillingHistoryBody.insertAdjacentHTML("beforeend", `<section class="cellphone-review-tab-panel cellphone-history-notes-panel" data-cellphone-review-tab-panel="notes"${selectedVerizonReviewTab === "notes" ? "" : " hidden"}><div id="cellphoneHistoryNotesContent"></div></section>`);
  cellphoneBillingHistoryBody.querySelector("#processLatestVerizonBillBtn")?.addEventListener("click", () => processVerizonBill());
  cellphoneBillingHistoryBody.querySelector("#processSelectedVerizonBillBtn")?.addEventListener("click", () => processVerizonBill(selectedBill.month));
  cellphoneBillingHistoryBody.querySelector("#cellphoneBillSelect")?.addEventListener("change", event => {
    selectedVerizonBillingMonth = event.target.value;
    selectedVerizonPdfFile = null;
    selectedVerizonPdfMonth = "";
    renderCellphoneBillingHistoryDialog();
    if (!isMobileVerizonDevice() && !Array.isArray(state.verizonBillReviews?.[selectedVerizonBillingMonth]?.discounts)) processVerizonBill(selectedVerizonBillingMonth);
  });
  cellphoneBillingHistoryBody.querySelectorAll("[data-verizon-month-step]").forEach(button => {
    button.addEventListener("click", () => {
      const next = selectedIndex + Number(button.dataset.verizonMonthStep);
      if (!billHistory[next]) return;
      selectedVerizonBillingMonth = billHistory[next].month;
      selectedVerizonPdfFile = null;
      selectedVerizonPdfMonth = "";
      renderCellphoneBillingHistoryDialog();
      if (!isMobileVerizonDevice() && !Array.isArray(state.verizonBillReviews?.[selectedVerizonBillingMonth]?.discounts)) processVerizonBill(selectedVerizonBillingMonth);
    });
  });
  cellphoneBillingHistoryBody.querySelectorAll("[data-cellphone-review-tab]").forEach(button => {
    button.addEventListener("click", () => {
      selectedVerizonReviewTab = button.dataset.cellphoneReviewTab || "monthly";
      renderCellphoneBillingHistoryDialog();
    });
  });
  cellphoneBillingHistoryBody.querySelector("#editVerizonDiscountRemindersBtn")?.addEventListener("click", () => {
    editingVerizonDiscountReminders = !editingVerizonDiscountReminders;
    renderCellphoneBillingHistoryDialog();
  });
  cellphoneBillingHistoryBody.querySelector("#verizonDiscountRemindersForm")?.addEventListener("submit", event => {
    event.preventDefault();
    if (!editingVerizonDiscountReminders || !isAdminClient()) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const currentPayment = Number(form.elements.currentPayment?.value);
    const nextPayment = Number(form.elements.nextPayment?.value);
    if (![currentPayment, nextPayment].every(value => Number.isFinite(value) && value >= 0)) return;
    const updated = { currentPayment, nextPayment };
    for (const key of ["loyalty", "paperFree", "military", "senior", "fiosMobile"]) {
      const field = name => form.querySelector(`[data-verizon-discount="${key}"][data-verizon-field="${name}"]`)?.value.trim() || "";
      updated[key] = { date: field("date"), amount: field("amount"), status: field("status"), action: field("action") };
      if (!updated[key].amount || !updated[key].status || !updated[key].action) return;
    }
    state.verizonDiscountReminders = updated;
    editingVerizonDiscountReminders = false;
    saveState();
    renderCellphoneBillingHistoryDialog();
  });
  cellphoneBillingHistoryBody.querySelectorAll("[data-verizon-bill-month]").forEach(row => {
    const selectBill = () => {
      selectedVerizonBillingMonth = row.dataset.verizonBillMonth;
      selectedVerizonPdfFile = null;
      selectedVerizonPdfMonth = "";
      renderCellphoneBillingHistoryDialog();
      if (!isMobileVerizonDevice() && !Array.isArray(state.verizonBillReviews?.[selectedVerizonBillingMonth]?.discounts)) processVerizonBill(selectedVerizonBillingMonth);
    };
    row.addEventListener("click", selectBill);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectBill(); }
    });
  });
  const selectedPdfInput = cellphoneBillingHistoryBody.querySelector("#selectedCellphoneBillPdf");
  cellphoneBillingHistoryBody.querySelector("#chooseSelectedCellphoneBillPdf")?.addEventListener("click", () => selectedPdfInput?.click());
  selectedPdfInput?.addEventListener("change", () => {
    const selectedFile = selectedPdfInput.files?.[0];
    if (!selectedFile) return;
    if (selectedFile.name !== selectedBill.pdfFile) {
      alert(`Choose ${selectedBill.pdfFile} for the selected ${selectedMonthLabel} statement. You chose ${selectedFile.name}.`);
      selectedPdfInput.value = "";
      return;
    }
    selectedVerizonPdfFile = selectedFile;
    selectedVerizonPdfMonth = selectedBill.month;
    selectedPdfInput.value = "";
    renderCellphoneBillingHistoryDialog();
  });
  cellphoneBillingHistoryBody.querySelector("#openSelectedCellphoneBillPdf")?.addEventListener("click", () => {
    if (!selectedVerizonPdfFile || selectedVerizonPdfMonth !== selectedBill.month) return;
    const pdfUrl = URL.createObjectURL(selectedVerizonPdfFile);
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 60000);
  });
  cellphoneBillingHistoryBody.querySelector("#downloadAttCancellationLetterBtn")?.addEventListener("click", downloadAttCancellationLetterHtml);
  cellphoneBillingHistoryBody.querySelector("#saveAttPhoneReturnsBtn")?.addEventListener("click", () => {
    const root = cellphoneBillingHistoryBody.querySelector(".att-phone-returns");
    const previous = getAttPhoneReturns();
    state.attPhoneReturns = {
      trackingLabel20261019Applied: true,
      callDate: root.querySelector("#attPhoneCallDate").value,
      reference: root.querySelector("#attPhoneCallReference").value.trim(),
      callNotes: root.querySelector("#attPhoneCallNotes").value.trim(),
      phones: [...root.querySelectorAll("[data-att-phone-id]")].map(row => {
        const prior = previous.phones.find(phone => phone.id === row.dataset.attPhoneId);
        return {
          id: row.dataset.attPhoneId,
          label: prior?.label || "Phone package",
          status: row.querySelector(".att-phone-status").value,
          shipmentTracking: row.querySelector(".att-phone-shipment").value.trim(),
          returnTracking: row.querySelector(".att-phone-return").value.trim(),
          evidence: prior?.evidence || "",
          notes: row.querySelector(".att-phone-notes").value.trim()
        };
      })
    };
    saveState();
    renderCellphoneBillingHistoryDialog();
    const status = cellphoneBillingHistoryBody.querySelector("#attPhoneReturnsStatus");
    if (status) status.textContent = "Phone tracking saved with your Admin data.";
  });
  const attForm = cellphoneBillingHistoryBody.querySelector("#attCancellationTransactionForm");
  const showAttForm = transaction => {
    editingAttCancellationTransactionId = transaction?.id || "";
    attForm.hidden = false;
    attForm.querySelector("#attTransactionFormTitle").textContent = transaction ? "Update transaction" : "Add transaction";
    const today = new Date();
    attForm.querySelector("#attTransactionDate").value = transaction?.date || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    attForm.querySelector("#attTransactionType").value = transaction?.type || "charge";
    attForm.querySelector("#attTransactionAmount").value = transaction?.amount ?? "";
    attForm.querySelector("#attTransactionDescription").value = transaction?.description || "";
    attForm.scrollIntoView({ block: "nearest" });
    attForm.querySelector("#attTransactionDescription").focus();
  };
  cellphoneBillingHistoryBody.querySelector("#addAttCancellationTransactionBtn")?.addEventListener("click", () => showAttForm(null));
  cellphoneBillingHistoryBody.querySelectorAll("[data-att-transaction-edit]").forEach(button => button.addEventListener("click", () => {
    const transaction = getAttCancellationTransactions().find(item => item.id === button.dataset.attTransactionEdit);
    if (transaction) showAttForm(transaction);
  }));
  cellphoneBillingHistoryBody.querySelectorAll("[data-att-transaction-delete]").forEach(button => button.addEventListener("click", () => {
    const transaction = getAttCancellationTransactions().find(item => item.id === button.dataset.attTransactionDelete);
    if (!transaction || !confirm(`Delete the ${formatCurrency(transaction.amount)} ${transaction.type} dated ${formatAttTransactionDate(transaction.date)}?`)) return;
    state.attCancellationTransactions = getAttCancellationTransactions().filter(item => item.id !== transaction.id);
    editingAttCancellationTransactionId = "";
    saveState();
    renderCellphoneBillingHistoryDialog();
  }));
  attForm?.querySelector("#cancelAttTransactionEditBtn")?.addEventListener("click", () => {
    editingAttCancellationTransactionId = "";
    attForm.hidden = true;
  });
  attForm?.addEventListener("submit", event => {
    event.preventDefault();
    const date = attForm.querySelector("#attTransactionDate").value;
    const type = attForm.querySelector("#attTransactionType").value;
    const amount = Number(attForm.querySelector("#attTransactionAmount").value);
    const description = attForm.querySelector("#attTransactionDescription").value.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !["charge", "credit"].includes(type) || !Number.isFinite(amount) || amount <= 0 || !description) return;
    const transactions = structuredClone(getAttCancellationTransactions());
    const existing = transactions.find(item => item.id === editingAttCancellationTransactionId);
    const record = { id: existing?.id || (crypto.randomUUID?.() || `att-${Date.now()}`), date, type, amount: Math.round(amount * 100) / 100, description };
    if (existing) Object.assign(existing, record);
    else transactions.push(record);
    state.attCancellationTransactions = transactions;
    editingAttCancellationTransactionId = "";
    saveState();
    renderCellphoneBillingHistoryDialog();
  });
  cellphoneBillingHistoryBody.querySelector("#saveVerizonNotes2Btn")?.addEventListener("click", async event => {
    const notesInput = cellphoneBillingHistoryBody.querySelector("#verizonNotes2Input");
    const status = cellphoneBillingHistoryBody.querySelector("#verizonNotes2Status");
    const button = event.currentTarget;
    if (!notesInput || !button) return;
    state.verizonCellphoneNotes2 = notesInput.value;
    saveState();
    button.disabled = true;
    button.textContent = "Saving…";
    if (status) status.textContent = "Saving Notes 2…";
    window.clearTimeout(supabaseSaveTimer);
    try {
      await saveSharedStateNow();
      if (status) status.textContent = supabaseEnabled
        ? "Notes 2 saved to Firebase."
        : "Notes 2 saved with your Admin data.";
    } catch (error) {
      if (status) status.textContent = `Notes 2 is saved on this device, but Firebase could not save it: ${error.message}`;
    } finally {
      button.disabled = false;
      button.textContent = "Save Notes 2";
    }
  });
  if (selectedVerizonReviewTab === "notes") window.renderCellphoneHistoryNotes?.();
}

function buildAttCancellationLetterHtml() {
  const generatedOn = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const monthly = formatCurrency(ATT_SWITCH_VALIDATION.monthlyWireless);
  const attTotals = getAttCancellationTotals();
  const charges = formatCurrency(attTotals.charges);
  const credits = formatCurrency(attTotals.credits);
  const net = formatAttNetDifference(attTotals);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AT&T Order Cancellation Request</title><style>body{max-width:760px;margin:0 auto;padding:42px 30px;color:#18283a;font:16px/1.55 Arial,sans-serif}header{border-bottom:3px solid #1d6fb8;padding-bottom:16px;margin-bottom:28px}h1{margin:0;color:#173a63;font-size:27px}h2{margin:5px 0 0;color:#526981;font-size:16px;font-weight:400}.meta{margin:22px 0;padding:14px 16px;background:#f4f8fc;border-left:4px solid #1d6fb8}.meta strong{color:#173a63}p{margin:0 0 16px}.request{padding:15px 17px;border:1px solid #9ec4e8;border-radius:7px;background:#f3f9ff}.request strong{color:#173a63}@media print{body{padding:0}}</style></head><body><header><h1>AT&amp;T Order Cancellation Request</h1><h2>Request to stop shipments, cancel the pending switch, and refund funds</h2></header><p>${escapeHtml(generatedOn)}</p><p>AT&amp;T Customer Care</p><div class="meta"><strong>Order:</strong> ${escapeHtml(ATT_SWITCH_VALIDATION.orderNumber)}<br><strong>Subject:</strong> Cancellation and immediate refund request — stop shipments and ports</div><p>After reviewing the order, I have decided not to switch from Verizon to AT&amp;T.</p><p>The estimated AT&amp;T wireless charge is ${escapeHtml(monthly)} per month, which is about $300 before variable taxes and surcharges. The order also includes carrier administrative and regulatory recovery charges and a $10 Next Up Anytime feature per line.</p><p>My current bank record shows ${escapeHtml(charges)} in AT&amp;T charges and ${escapeHtml(credits)} in ${escapeHtml(getAttCreditWording(attTotals))}, ${escapeHtml(net)}. ${escapeHtml(getAttBalanceExplanation(attTotals))} ${attTotals.provisionalCredits ? "The claim credit remains provisional until the bank finalizes it." : ""}</p><div class="request"><strong>Please reverse or refund all remaining AT&amp;T charges to the original payment method and confirm in writing when the provisional credit is final.</strong></div><p>I recently added lines to my Verizon account and already paid related taxes, activation, and other upfront charges. Recovering those costs while waiting for conditional AT&amp;T device credits and Switcher rewards to pay Verizon is too uncertain and does not make financial sense for me. I did not have enough time to complete a full analysis before the switch was initiated.</p><div class="request"><strong>Please cancel this order immediately, stop all device shipments, stop all number ports, and confirm in writing that no activation, service, device, return, or cancellation charges will apply.</strong></div><p>I will notify Verizon that I am no longer switching.</p><p>Sincerely,<br>Derick Glanville</p></body></html>`;
}

function downloadAttCancellationLetterHtml() {
  const blob = new Blob([buildAttCancellationLetterHtml()], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `att-order-cancellation-request-${new Date().toISOString().slice(0, 10)}.html`;
  link.click();
  URL.revokeObjectURL(link.href);
  alert("The AT&T cancellation letter was downloaded. Open it to print, save as PDF, or attach it to your message to AT&T.");
}

function openCellphoneBillingHistory() {
  if (!isAdminClient() || !cellphoneBillingHistoryDialog) return;
  const mobile = isMobileVerizonDevice();
  const selectLatestMobileBill = () => {
    const latestReview = Object.keys(state.verizonBillReviews || {}).sort().at(-1) || "";
    const latestDevices = state.verizonDeviceHistory?.latestMonth || "";
    selectedVerizonBillingMonth = latestReview;
    selectedVerizonReviewTab = latestReview && latestReview >= latestDevices ? "monthly" : "devices";
  };
  if (mobile) selectLatestMobileBill();
  renderCellphoneBillingHistoryDialog();
  cellphoneBillingHistoryDialog.showModal();
  if (mobile && supabaseEnabled && !pendingLocalSharedSaveAt && !sharedSaveInFlight) {
    refreshMobileVerizonReviewFromAdmin().then(() => {
      if (cellphoneBillingHistoryDialog.open) {
        selectLatestMobileBill();
        renderCellphoneBillingHistoryDialog();
      }
    }).catch(error => {
      verizonDeviceHistoryStatus = `Could not refresh Admin device history: ${error?.message || error}`;
      if (cellphoneBillingHistoryDialog.open) renderCellphoneBillingHistoryDialog();
    });
  } else if (!mobile) {
    syncVerizonDeviceHistory();
    if (!isMobileVerizonDevice() && !Array.isArray(state.verizonBillReviews?.[selectedVerizonBillingMonth]?.discounts)) processVerizonBill(selectedVerizonBillingMonth);
  }
}

async function refreshMobileVerizonReviewFromAdmin() {
  const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId());
  const snapshot = await (supabaseClient.getDocFromServer || supabaseClient.getDoc)(docRef);
  const remote = snapshot.data()?.state;
  if (!snapshot.exists() || !remote || !Array.isArray(remote.verizonDeviceHistory?.months)) {
    throw new Error("The shared Verizon device history is unavailable.");
  }
  state.verizonDeviceHistory = remote.verizonDeviceHistory;
  if (remote.verizonBillReviews && typeof remote.verizonBillReviews === "object") {
    state.verizonBillReviews = remote.verizonBillReviews;
  }
  if (remote.verizonBillAnalysis && typeof remote.verizonBillAnalysis === "object") {
    state.verizonBillAnalysis = remote.verizonBillAnalysis;
  }
}

function openAdminNotesReminders() {
  if (!isAdminClient() || !adminNotesRemindersDialog) return;
  adminNotesReminderSearch = "";
  adminNotesReminderStatus = "All";
  adminNotesReminderView = "upcoming";
  adminNotesReminderSelectedId = "";
  renderAdminNotesRemindersDialog();
  adminNotesRemindersDialog.showModal();
}

function deleteBill(id) {
  const bill = state.bills.find(item => item.id === id);
  if (!bill) return;
  selectedBillIds.delete(id);
  if (!ensureCurrentUser("delete a monthly bill")) return;
  const month = state.billMonth || defaultBillMonth();
  ensureMonthlyBudgetState(month);
  captureBillSnapshot(`Before deleting bill ${bill.name || "Untitled bill"}`, month);
  const deletedKey = String(bill.templateKey || "").trim();
  if (deletedKey) {
    const deletedBillKeys = new Set(state.monthlyBudgets[month]?.deletedBillKeys || []);
    deletedBillKeys.add(deletedKey);
    state.monthlyBudgets[month].deletedBillKeys = Array.from(deletedBillKeys);
  }
  const deletedName = String(bill.name || "").trim().toLowerCase();
  if (deletedName) {
    const deletedBillNames = new Set(state.monthlyBudgets[month]?.deletedBillNames || []);
    deletedBillNames.add(deletedName);
    state.monthlyBudgets[month].deletedBillNames = Array.from(deletedBillNames);
  }
  recordHistoryEntry({
    itemType: "bill",
    itemId: bill.id,
    title: historyTitleFor("bill", bill.name || "Untitled bill"),
    summary: `Monthly bill deleted${bill.amount ? ` for ${formatCurrency(bill.amount)}` : ""}`,
    status: bill.status || "N/A",
    percent: percentFromBillStatus(bill.status)
  });
  recordBillFieldAuditEntries(
    bill,
    { ...bill, name: `${bill.name || "Untitled bill"} (deleted)` },
    "delete-bill",
    month
  );
  state.bills = state.bills.filter(item => item.id !== id);
  syncCurrentBudgetMonth();
  saveState();
  renderBills();
}

function buildBillChangeSummary(before, after) {
  const changes = [];
  const beforeRecommended = calculateRecommendedBillPayments([normalizeBill(before)]);
  const afterRecommended = calculateRecommendedBillPayments([normalizeBill(after)]);
  if ((before.name || "") !== (after.name || "")) changes.push(`Bill changed from ${before.name || "Untitled"} to ${after.name || "Untitled"}`);
  if ((before.apr || "") !== (after.apr || "")) changes.push(`APR changed from ${formatBillAuditValue("apr", before.apr)} to ${formatBillAuditValue("apr", after.apr)}`);
  if (normalizeMoney(before.previousBalance ?? before.currentBalance) !== normalizeMoney(after.previousBalance ?? after.currentBalance)) changes.push(`Prev Bal changed from ${formatCurrency(before.previousBalance ?? before.currentBalance)} to ${formatCurrency(after.previousBalance ?? after.currentBalance)}`);
  if (normalizeMoney(before.currentBalance) !== normalizeMoney(after.currentBalance)) changes.push(`Current Bal changed from ${formatCurrency(before.currentBalance)} to ${formatCurrency(after.currentBalance)}`);
  if ((normalizeMoney(before.currentBalance) - normalizeMoney(before.previousBalance ?? before.currentBalance)) !== (normalizeMoney(after.currentBalance) - normalizeMoney(after.previousBalance ?? after.currentBalance))) changes.push(`Diff changed from ${formatSignedCurrency(normalizeMoney(before.currentBalance) - normalizeMoney(before.previousBalance ?? before.currentBalance))} to ${formatSignedCurrency(normalizeMoney(after.currentBalance) - normalizeMoney(after.previousBalance ?? after.currentBalance))}`);
  if (normalizeMoney(before.creditLimit) !== normalizeMoney(after.creditLimit)) changes.push(`Credit Line changed from ${formatCurrency(before.creditLimit)} to ${formatCurrency(after.creditLimit)}`);
  if (normalizeMoney(before.amount) !== normalizeMoney(after.amount)) changes.push(`Due Amt changed from ${formatCurrency(before.amount)} to ${formatCurrency(after.amount)}`);
  if (normalizeMoney(before.paidAmount) !== normalizeMoney(after.paidAmount)) changes.push(`Paid Amt changed from ${formatCurrency(before.paidAmount)} to ${formatCurrency(after.paidAmount)}`);
  if (normalizeMoney(beforeRecommended.get(before.id) ?? before.amount) !== normalizeMoney(afterRecommended.get(after.id) ?? after.amount)) changes.push(`Recommended changed from ${formatCurrency(beforeRecommended.get(before.id) ?? before.amount)} to ${formatCurrency(afterRecommended.get(after.id) ?? after.amount)}`);
  if ((before.transactionNumber || "") !== (after.transactionNumber || "")) changes.push(`Tran # changed from ${before.transactionNumber || "None"} to ${after.transactionNumber || "None"}`);
  if ((before.due || "") !== (after.due || "")) changes.push(`Due changed from ${before.due || "No due date"} to ${after.due || "No due date"}`);
  if ((before.paidDate || "") !== (after.paidDate || "")) changes.push(`Date Paid changed from ${before.paidDate || "No paid date"} to ${after.paidDate || "No paid date"}`);
  if (calculateCreditRemainingPercent(before) !== calculateCreditRemainingPercent(after)) changes.push(`% Credit changed from ${formatBillAuditValue("creditPercent", calculateCreditRemainingPercent(before) === null ? "N/A" : Number(calculateCreditRemainingPercent(before).toFixed(1)))} to ${formatBillAuditValue("creditPercent", calculateCreditRemainingPercent(after) === null ? "N/A" : Number(calculateCreditRemainingPercent(after).toFixed(1)))}`);
  if ((before.status || "") !== (after.status || "")) changes.push(`Status changed from ${before.status || "N/A"} to ${after.status || "N/A"}`);
  if ((before.notes || "") !== (after.notes || "")) changes.push(`Notes changed from ${before.notes || "None"} to ${after.notes || "None"}`);
  if ((before.specialNote || "") !== (after.specialNote || "")) changes.push(`Special Note changed from ${before.specialNote || "None"} to ${after.specialNote || "None"}`);
  if ((before.observation || "") !== (after.observation || "")) changes.push(`Observation changed from ${before.observation || "None"} to ${after.observation || "None"}`);
  return summarizeLines(changes, "Monthly bill updated");
}

function updateBillFromRow(row, options = {}) {
  const bill = state.bills.find(item => item.id === row.dataset.billId);
  if (!bill) return;
  if (!options.skipUserCheck && !ensureCurrentUser("update a monthly bill")) return;
  const recordHistory = options.recordHistory !== false;
  const persist = options.persist !== false;
  const shouldCaptureSnapshot = options.suppressSnapshot !== true;
  const originalBaseline = row.dataset.auditBaseline ? JSON.parse(row.dataset.auditBaseline) : null;
  const wasPaid = bill.status === "Paid";
  const priorPaidAmount = normalizeMoney(bill.paidAmount);
  const priorPaidDate = bill.paidDate || "";
  const before = originalBaseline || { ...bill };
  const getField = selector => row.querySelector(selector);
  bill.name = getField(".bill-name")?.value.trim() ?? bill.name;
  bill.apr = getField(".bill-apr")
    ? String(getField(".bill-apr").value || "").replace(/%/g, "").trim()
    : bill.apr;
  bill.type = ADMIN_BILL_TYPE_OPTIONS.includes(getField(".bill-type")?.value)
    ? getField(".bill-type").value
    : bill.type;
  bill.previousBalance = getField(".bill-previous-balance")
    ? normalizeCurrencyCell(getField(".bill-previous-balance").value)
    : (bill.previousBalance ?? bill.currentBalance);
  bill.currentBalance = getField(".bill-current-balance") && !isAdminProposedPreviewActive()
    ? normalizeCurrencyCell(getField(".bill-current-balance").value)
    : bill.currentBalance;
  bill.creditLimit = getField(".bill-credit-limit")
    ? normalizeCurrencyCell(getField(".bill-credit-limit").value)
    : bill.creditLimit;
  bill.amount = getField(".bill-amount")
    ? normalizeCurrencyCell(getField(".bill-amount").value)
    : bill.amount;
  bill.transactionNumber = getField(".bill-transaction-number")?.value.trim() ?? bill.transactionNumber;
  bill.due = getField(".bill-due")?.value ?? bill.due;
  bill.paidAmount = getField(".bill-paid-amount")
    ? normalizeCurrencyCell(getField(".bill-paid-amount").value)
    : bill.paidAmount;
  bill.paidDate = getField(".bill-paid-date")?.value ?? bill.paidDate;
  if (isAdminClient() && bill.currentBalance > 0 && bill.paidDate && normalizeMoney(bill.paidAmount) > 0) {
    bill.currentBalance = calculateCurrentBalanceFromPayment(
      bill.previousBalance,
      bill.paidAmount,
      bill.apr
    );
  }
  const isSimpleBill = row.classList.contains("budget-bill-item-simple");
  const simplePaymentRecorded = isSimpleBill && Boolean(bill.paidDate) && normalizeMoney(bill.amount) > 0;
  if (simplePaymentRecorded) {
    // Patrick's simpler bill view uses the prior balance as the payment baseline.
    bill.currentBalance = Math.max(0, normalizeMoney(bill.previousBalance) - normalizeMoney(bill.amount));
    bill.status = "Paid";
  } else {
    bill.status = bill.statusTracksPaidDate
      ? deriveAutoTrackedBillStatus(bill)
      : (getField(".bill-status")?.value ?? bill.status);
  }
  bill.notes = normalizeBillNotes(getField(".bill-notes")?.value.trim() ?? bill.notes, bill.status);
  bill.specialNote = getField(".bill-special-note")?.value.trim().slice(0, 1000) ?? bill.specialNote;
  if (isAdminClient() && bill.status === "Paid") {
    bill.notes = buildAdminPaidBillProgressNote(bill, null, calculateRecommendedBillPayments(state.bills).get(bill.id) ?? bill.amount);
  }
  if (options.recalculateBalance && bill.currentBalance > 0) {
    bill.currentBalance = calculateCurrentBalanceFromPayment(bill.previousBalance, bill.paidAmount, bill.apr);
  }
  if (bill.statusTracksPaidDate) bill.status = deriveAutoTrackedBillStatus(bill);
  const hasChanges = JSON.stringify(before) !== JSON.stringify(bill);
  if (!recordHistory) {
    if (hasChanges && !originalBaseline) {
      row.dataset.auditBaseline = JSON.stringify(before);
    }
  } else {
    delete row.dataset.auditBaseline;
  }
  if (recordHistory && hasChanges) {
    if (shouldCaptureSnapshot) {
      const snapshotBills = state.bills.map(item => (item.id === before.id ? normalizeBill(before) : normalizeBill(item)));
      captureBillSnapshot(
        `Before updating bill ${before.name || bill.name || "Untitled bill"}`,
        state.billMonth || defaultBillMonth(),
        snapshotBills
      );
    }
    recordBillFieldAuditEntries(before, bill, options.auditSource || (options.recalculateBalance ? "calculate-balances" : "manual-edit"));
  }
  const summary = buildBillChangeSummary(before, bill);
  if (recordHistory && (summary !== "Monthly bill updated" || hasChanges)) {
    recordHistoryEntry({
      itemType: "bill",
      itemId: bill.id,
      title: historyTitleFor("bill", bill.name || before.name || "Untitled bill"),
      summary,
      status: bill.status || "N/A",
      percent: percentFromBillStatus(bill.status)
    });
  }
  if (persist) {
    syncCurrentBudgetMonth(false);
    saveState();
  }
  const paymentInsightPending = row.dataset.paymentInsightPending === "true";
  const paymentChanged = priorPaidAmount !== normalizeMoney(bill.paidAmount) || priorPaidDate !== (bill.paidDate || "");
  if (options.showPaymentInsight && isAdminClient() && bill.status === "Paid" && normalizeMoney(bill.paidAmount) > 0 && (paymentChanged || !wasPaid || paymentInsightPending)) {
    delete row.dataset.paymentInsightPending;
    window.alert(`Payment recorded for ${bill.name || "this bill"}.\n\n${bill.notes}`);
  }
  updateBillTotals();

  if (isAdminClient()) {
    const differenceInput = getField(".bill-balance-diff");
    const interestInput = getField(".bill-interest-paid");
    const principalInput = getField(".bill-principal-paid");
    const recommendedInput = getField(".bill-recommended-payment");
    const creditPercent = calculateCreditRemainingPercent(bill);
    if (differenceInput) {
      differenceInput.value = formatSignedCurrency(
        normalizeMoney(bill.currentBalance) - normalizeMoney(bill.previousBalance ?? bill.currentBalance)
      );
    }
    if (interestInput) {
      const interestDisplay = getBillInterestDisplay(bill);
      interestInput.value = interestDisplay.value;
      interestInput.title = interestDisplay.title;
      interestInput.classList.toggle("is-expected-interest", interestDisplay.isExpected);
      interestInput.setAttribute("aria-label", interestDisplay.isExpected ? "Expected interest if scheduled amount is paid" : "Interest paid");
    }
    if (principalInput) {
      const principalDisplay = getBillPrincipalDisplay(bill);
      principalInput.value = principalDisplay.value;
      principalInput.title = principalDisplay.title;
      principalInput.setAttribute("aria-label", principalDisplay.isExpected ? "Expected principal if scheduled amount is paid" : "Principal paid");
    }
    if (recommendedInput) {
      const recommendations = calculateRecommendedBillPayments(state.bills);
      recommendedInput.value = formatCurrency(recommendations.get(bill.id) ?? bill.amount);
    }
    const creditStatus = row.querySelector(".bill-col-credit-percent .budget-bill-status-note");
    const creditLineInput = getField(".bill-credit-limit");
    const availableCreditInput = getField(".bill-available-credit");
    if (creditLineInput) {
      const displayedBalance = normalizeCurrencyCell(getField(".bill-current-balance")?.value ?? bill.currentBalance);
      const tooltip = getCreditLineAvailabilityTooltip(bill.creditLimit, displayedBalance, isAdminProposedPreviewActive() && normalizeMoney(bill.proposedAmount) > 0);
      creditLineInput.title = tooltip;
      creditLineInput.setAttribute("aria-description", tooltip);
      creditLineInput.closest(".bill-col-credit-line")?.setAttribute("title", tooltip);
    }
    if (availableCreditInput) {
      const available = getAvailableBillCredit(bill);
      availableCreditInput.value = available === null ? "—" : formatCurrency(available);
      availableCreditInput.closest(".bill-col-available-credit")?.setAttribute("title", getCreditLineAvailabilityTooltip(bill.creditLimit, getEffectiveBillCurrentBalance(bill), isAdminProposedPreviewActive() && normalizeMoney(bill.proposedAmount) > 0));
    }
    if (creditStatus) {
      creditStatus.textContent = creditPercent === null ? "N/A" : formatPercentLabel(creditPercent);
      creditStatus.className = `budget-bill-status-note${creditPercent === null ? "" : creditPercent < 50 ? " is-low-credit" : " is-healthy-credit"}`;
    }
    if (getField(".bill-status")) getField(".bill-status").value = bill.status;
    const notesInput = getField(".bill-notes");
    const priorityIndicator = row.querySelector(".bill-interest-priority");
    const updatedInterest = calculateMonthlyInterestPortion(bill.previousBalance, bill.apr);
    const updatedPriority = getAdminInterestPriority(bill, updatedInterest, calculateRecommendedBillPayments(state.bills).get(bill.id) ?? bill.amount);
    const updatedPriorityDisplay = getAdminPaymentPriorityDisplay(updatedPriority);
    if (notesInput) {
      notesInput.value = bill.notes;
      notesInput.title = bill.notes;
      notesInput.classList.toggle("is-interest-heavy", updatedPriority.isInterestHeavy);
    }
    if (priorityIndicator) {
      priorityIndicator.textContent = updatedPriorityDisplay.label;
      priorityIndicator.className = `bill-interest-priority${updatedPriorityDisplay.className}`;
      priorityIndicator.title = updatedPriorityDisplay.title;
    }
  }

  if (options.recordHistory !== false) {
    if (getField(".bill-previous-balance")) getField(".bill-previous-balance").value = formatCurrencyInputValue(bill.previousBalance);
    if (getField(".bill-current-balance")) getField(".bill-current-balance").value = formatCurrencyInputValue(bill.currentBalance);
    if (getField(".bill-credit-limit")) getField(".bill-credit-limit").value = formatCurrencyInputValue(bill.creditLimit);
    if (getField(".bill-amount")) getField(".bill-amount").value = formatCurrencyInputValue(bill.amount);
    if (simplePaymentRecorded && getField(".bill-status")) getField(".bill-status").value = bill.status;
    row.classList.toggle("is-paid", bill.status === "Paid");
  }
}

function calculateAllBillBalances(options = {}) {
  if (clientUsesBillGrouping() === false) return;
  if (!options.skipUserCheck && !ensureCurrentUser("calculate monthly bill balances")) return;
  const rows = [...document.querySelectorAll(".budget-bill-item[data-bill-id]")];
  if (!rows.length) return;
  captureBillSnapshot("Before calculating monthly bill balances", state.billMonth || defaultBillMonth());
  rows.forEach(row => {
    updateBillFromRow(row, {
      recalculateBalance: true,
      recordHistory: options.skipHistory ? false : true,
      persist: false,
      skipUserCheck: true,
      auditSource: "calculate-balances",
      suppressSnapshot: true
    });
  });
  syncCurrentBudgetMonth(false);
  saveState();
  renderBills();
}

function refreshAdminBills() {
  if (!isAdminClient()) return;
  if (!ensureCurrentUser("refresh and recalculate monthly bills")) return;

  const month = state.billMonth || defaultBillMonth();
  const beforeBills = state.bills.map(bill => normalizeBill(bill));
  const recalculatedBills = beforeBills.map(recalculateAdminBillFields);
  const changedBills = recalculatedBills.filter((bill, index) => (
    JSON.stringify(beforeBills[index]) !== JSON.stringify(bill)
  ));

  if (changedBills.length) {
    captureBillSnapshot("Before refreshing Admin monthly bill calculations", month, beforeBills);
    recalculatedBills.forEach((bill, index) => {
      if (JSON.stringify(beforeBills[index]) !== JSON.stringify(bill)) {
        recordBillFieldAuditEntries(beforeBills[index], bill, "admin-refresh", month);
      }
    });
    state.bills = recalculatedBills;
    syncCurrentBudgetMonth(false);
    saveState();
  }

  // Refresh all dashboard panels, calculations, and bill metrics from the current state.
  render();
}

function calculateBillBalanceProgress(month, excludeGreenSky = false, currentBills = state.bills || []) {
  const priorMonth = shiftMonthString(month, -1);
  const priorBills = state.monthlyBudgets?.[priorMonth]?.bills;
  if (!Array.isArray(priorBills)) return { priorMonth, available: false };
  const balancesByBill = bills => {
    const balances = new Map();
    for (const bill of bills) {
      const identity = `${bill.name || ""} ${bill.templateKey || ""}`;
      if (/third[\s-]*federal|yorktown[\s-]*tax/i.test(identity) ||
          (excludeGreenSky && /green[\s-]*sky/i.test(identity))) continue;
      const key = String(bill.templateKey || bill.name || "").trim().toLowerCase();
      if (key) balances.set(key, (balances.get(key) || 0) + normalizeMoney(bill.currentBalance));
    }
    return balances;
  };
  const previous = balancesByBill(priorBills);
  const current = balancesByBill(currentBills);
  const matched = [...previous.keys()].filter(key => current.has(key));
  if (!matched.length) return { priorMonth, available: false };
  const previousTotal = matched.reduce((sum, key) => sum + previous.get(key), 0);
  const currentTotal = matched.reduce((sum, key) => sum + current.get(key), 0);
  const principalByBill = new Map();
  for (const bill of currentBills) {
    const key = String(bill.templateKey || bill.name || "").trim().toLowerCase();
    if (!matched.includes(key)) continue;
    principalByBill.set(key, (principalByBill.get(key) || 0) + estimateBillPaymentAllocation(bill).principalPaid);
  }
  const comparablePrincipal = matched.reduce((sum, key) => sum + (principalByBill.get(key) || 0), 0);
  const details = matched.map(key => ({
    name: currentBills.find(bill => String(bill.templateKey || bill.name || "").trim().toLowerCase() === key)?.name || key,
    chartKey: String(currentBills.find(bill => String(bill.templateKey || bill.name || "").trim().toLowerCase() === key)?.templateKey || buildBudgetBillTemplateKey(currentBills.find(bill => String(bill.templateKey || bill.name || "").trim().toLowerCase() === key)?.name) || key).trim().toLowerCase(),
    previous: previous.get(key),
    current: current.get(key),
    principal: principalByBill.get(key) || 0,
    otherMovement: (current.get(key) - previous.get(key)) + (principalByBill.get(key) || 0)
  }));
  return { priorMonth, available: true, count: matched.length,
    previousTotal: Math.round(previousTotal * 100) / 100,
    currentTotal: Math.round(currentTotal * 100) / 100,
    change: Math.round((previousTotal - currentTotal) * 100) / 100,
    comparablePrincipal: Math.round(comparablePrincipal * 100) / 100,
    otherMovement: Math.round((comparablePrincipal - (previousTotal - currentTotal)) * 100) / 100,
    details,
    unmatched: previous.size + current.size - matched.length * 2 };
}

function updateBillTotals() {
  const monthlyBudgetFund = normalizeMoney(state.monthlyBudgetFund);
  const displayBills = getBillsForCurrentDisplay();
  const simulationActive = isAdminBillSimulationActive();
  const proposedPreviewActive = isAdminProposedPreviewActive();
  const {
    totalBills: scheduledTotal,
    paidBills: paid,
    remainingBills: scheduledRemaining,
    cashFlow: scheduledCashFlow,
    pastDueCount: pastDue
  } = calculateBudgetTotals(monthlyBudgetFund, displayBills, getCurrentMonthlyCashUsed());
  const proposedSummary = proposedPreviewActive
    ? getAppliedProposedReductionSummary(displayBills)
    : { total: 0, count: 0 };
  const total = scheduledTotal + proposedSummary.total;
  const remaining = scheduledRemaining + proposedSummary.total;
  const cashFlow = scheduledCashFlow - proposedSummary.total;
  const covered = cashFlow >= 0;
  const fundingGap = Math.max(0, -cashFlow);

  if (billMBFDisplay) {
    billMBFDisplay.textContent = formatCurrency(monthlyBudgetFund);
    billMBFDisplay.parentElement?.setAttribute("title", `Monthly Budget Fund available for ${formatBudgetMonthLabel(state.billMonth || defaultBillMonth())}.`);
  }
  billTotal.textContent = formatCurrency(total);
  billTotal.parentElement?.setAttribute("title", proposedPreviewActive
    ? `Scheduled bills ${formatCurrency(scheduledTotal)} plus temporary proposed reductions ${formatCurrency(proposedSummary.total)} equals planned bill outflow ${formatCurrency(total)}. Actual data is unchanged.`
    : `Total scheduled bill amounts for this month: ${formatCurrency(total)}.`);
  billPaid.textContent = formatCurrency(paid);
  billPaid.parentElement?.setAttribute("title", `Scheduled bill amounts marked Paid: ${formatCurrency(paid)}.`);
  if (billCashUsed) {
    billCashUsed.textContent = formatCurrency(getCurrentMonthlyCashUsed());
    billCashUsed.parentElement?.setAttribute("title", `Cash used for non-bill spending throughout this month: ${formatCurrency(getCurrentMonthlyCashUsed())}.`);
  }
  billRemaining.textContent = formatCurrency(remaining);
  const unpaidScheduledBills = displayBills
    .filter(bill => bill.status !== "Paid" && !isBillPayoffComplete(bill) && getEffectiveBillAmount(bill) > 0)
    .map(bill => `${bill.name || "Untitled bill"}: ${formatCurrency(getEffectiveBillAmount(bill))} (${bill.status || "Unpaid"})`);
  billRemaining.parentElement?.setAttribute(
    "title",
    proposedPreviewActive
      ? `Planned outflow remaining: scheduled unpaid bills ${formatCurrency(scheduledRemaining)} plus temporary proposed reductions ${formatCurrency(proposedSummary.total)}. Actual data is unchanged.`
      : unpaidScheduledBills.length
      ? `Scheduled bill amounts not yet marked Paid: ${formatCurrency(remaining)}.\n${unpaidScheduledBills.join("\n")}`
      : "All scheduled bill amounts are marked Paid."
  );
  const totalBillsLabel = billTotal.parentElement?.querySelector("span");
  if (totalBillsLabel) totalBillsLabel.textContent = proposedPreviewActive ? "Planned bill outflow" : (simulationActive ? "Projected bills" : "Total bills");
  const remainingBillsLabel = billRemaining.parentElement?.querySelector("span");
  if (remainingBillsLabel) remainingBillsLabel.textContent = proposedPreviewActive ? "Planned outflow remaining" : (simulationActive ? "Projected not marked Paid" : "Not marked Paid");
  if (billCashFlow) {
    billCashFlow.textContent = formatSignedCurrency(cashFlow);
    billCashFlow.parentElement?.classList.toggle("is-negative", !covered);
    billCashFlow.parentElement?.classList.toggle("is-positive", covered && cashFlow > 0);
    const cashFlowLabel = billCashFlow.parentElement?.querySelector("span");
    if (cashFlowLabel) cashFlowLabel.textContent = proposedPreviewActive ? "Preview cash flow" : (simulationActive ? "Projected cash flow" : "Cash flow");
    billCashFlow.parentElement?.setAttribute(
      "title",
      proposedPreviewActive
        ? `MBF ${formatCurrency(monthlyBudgetFund)} minus scheduled bills ${formatCurrency(scheduledTotal)}, temporary proposed reductions ${formatCurrency(proposedSummary.total)}, and cash used ${formatCurrency(getCurrentMonthlyCashUsed())} equals preview cash flow ${formatSignedCurrency(cashFlow)}. Actual data is unchanged.`
        : simulationActive
        ? `MBF ${formatCurrency(monthlyBudgetFund)} minus projected bills ${formatCurrency(total)} and cash used ${formatCurrency(getCurrentMonthlyCashUsed())} equals ${formatSignedCurrency(cashFlow)}.`
        : `MBF ${formatCurrency(monthlyBudgetFund)} minus scheduled bills ${formatCurrency(total)} and cash used ${formatCurrency(getCurrentMonthlyCashUsed())}.`
    );
  }
  if (billCoverage) {
    billCoverage.textContent = covered ? "Covered" : `Short ${formatCurrency(fundingGap)}`;
    billCoverage.parentElement?.classList.toggle("is-negative", !covered);
    billCoverage.parentElement?.classList.toggle("is-positive", covered);
    const coverageLabel = billCoverage.parentElement?.querySelector("span");
    if (coverageLabel) coverageLabel.textContent = proposedPreviewActive ? "Preview MBF coverage" : (simulationActive ? "Projected MBF coverage" : "MBF coverage");
    billCoverage.parentElement?.setAttribute("title", covered
      ? proposedPreviewActive
        ? `MBF covers scheduled bills, temporary proposed reductions, and ${formatCurrency(getCurrentMonthlyCashUsed())} cash used. Actual data is unchanged.`
        : `MBF covers scheduled bills and ${formatCurrency(getCurrentMonthlyCashUsed())} cash used.`
      : proposedPreviewActive
        ? `MBF is temporarily short ${formatCurrency(fundingGap)} after scheduled bills, proposed reductions, and ${formatCurrency(getCurrentMonthlyCashUsed())} cash used. Actual data is unchanged.`
        : `MBF is short ${formatCurrency(fundingGap)} after scheduled bills and ${formatCurrency(getCurrentMonthlyCashUsed())} cash used.`);
  }
  billPastDue.textContent = pastDue;
  billPastDue.parentElement?.setAttribute("title", `${pastDue} scheduled bill${pastDue === 1 ? " is" : "s are"} past due.`);
  const paymentMetrics = [billInterestToPay, billInterestPaidSoFar, billPrincipalToPay, billPrincipalPaidSoFar];
  paymentMetrics.forEach(metric => { if (metric?.parentElement) metric.parentElement.hidden = !isAdminClient(); });
  if (isAdminClient()) {
    const allocation = displayBills.reduce((sum, bill) => {
      const paid = estimateBillPaymentAllocation(bill);
      sum.interestToPay += getBillInterestDisplay(bill).expected;
      sum.interestPaid += paid.interestPaid;
      sum.principalToPay += getBillPrincipalDisplay(bill).expected;
      sum.principalPaid += paid.principalPaid;
      return sum;
    }, { interestToPay: 0, interestPaid: 0, principalToPay: 0, principalPaid: 0 });
    billInterestToPay.textContent = formatCurrency(allocation.interestToPay);
    billInterestPaidSoFar.textContent = formatCurrency(allocation.interestPaid);
    billPrincipalToPay.textContent = formatCurrency(allocation.principalToPay);
    billPrincipalPaidSoFar.textContent = formatCurrency(allocation.principalPaid);
    billInterestToPay.parentElement.title = "Estimated interest on scheduled amounts for bills without a recorded payment. Based on balance × APR ÷ 12; not a bank-reported charge.";
    billInterestPaidSoFar.parentElement.title = "Estimated interest portion of payments recorded so far this month; not a bank-reported charge.";
    billPrincipalToPay.parentElement.title = "Scheduled amounts for bills without a recorded payment, less their estimated interest.";
    billPrincipalPaidSoFar.parentElement.title = "Recorded payments so far this month, less their estimated interest portion.";
  }
  if (billBalanceProgressCard && billBalanceProgress) {
    billBalanceProgressCard.hidden = !isAdminClient();
    if (isAdminClient()) {
      const excludeGreenSky = Boolean(billProgressExcludeGreenSky?.checked);
      const progress = calculateBillBalanceProgress(state.billMonth || defaultBillMonth(), excludeGreenSky);
      const priorLabel = formatBudgetMonthLabel(progress.priorMonth);
      billBalanceProgress.textContent = !progress.available ? "—"
        : progress.change > 0 ? `↓ ${formatCurrency(progress.change)}`
        : progress.change < 0 ? `↑ ${formatCurrency(-progress.change)}` : "$0.00";
      billBalanceProgressCard.querySelector("span").textContent = `vs ${priorLabel.replace(/^(\w{3})\w*/, "$1")}`;
      billBalanceProgressCard.title = !progress.available
        ? `No comparable saved bill balances are available for ${priorLabel}. Third Federal and Yorktown Taxes are excluded${excludeGreenSky ? "; Green Sky is also excluded" : ""}. Save both months to see progress.`
        : `${progress.count} bills present in both months, including hidden bills. Third Federal and Yorktown Taxes are excluded because they have a long payoff horizon. Green Sky is ${excludeGreenSky ? "excluded by your checkbox" : "included"}. ${priorLabel} balances ${formatCurrency(progress.previousTotal)} − selected-month balances ${formatCurrency(progress.currentTotal)} = ${formatSignedCurrency(progress.change)}. A down arrow means balances fell; an up arrow means they rose. ${progress.unmatched} other bills present in only one month are excluded to avoid false progress. Preview and simulation values are excluded.`;
    }
  }
  if (adminProposedPreviewStatus) {
    adminProposedPreviewStatus.hidden = !proposedPreviewActive;
    adminProposedPreviewStatus.textContent = proposedSummary.count
      ? `Preview: ${formatCurrency(proposedSummary.total)} proposed across ${proposedSummary.count} bill${proposedSummary.count === 1 ? "" : "s"}. Actual data is unchanged.`
      : "Preview active: select Proposed reductions to see the temporary budget impact. Actual data is unchanged.";
  }
  if (budgetAlert) {
    if (covered) {
      budgetAlert.hidden = true;
      budgetAlert.textContent = "";
    } else {
      budgetAlert.hidden = false;
      budgetAlert.textContent = proposedPreviewActive
        ? `Preview only: Monthly Budget Fund is short ${formatCurrency(fundingGap)} after proposed reductions. Actual data is unchanged.`
        : simulationActive
        ? `Monthly Budget Fund does not cover projected bills. Additional funding needed: ${formatCurrency(fundingGap)}.`
        : `Monthly Budget Fund does not cover this month's bills. Additional funding needed: ${formatCurrency(fundingGap)}.`;
    }
  }
}

function currentBudgetSnapshot() {
  const monthlyBudgetFund = normalizeMoney(state.monthlyBudgetFund);
  const cashUsed = getCurrentMonthlyCashUsed();
  const totals = calculateBudgetTotals(monthlyBudgetFund, state.bills, cashUsed);
  return {
    month: state.billMonth || defaultBillMonth(),
    monthlyBudgetFund,
    cashUsed,
    totalBills: totals.totalBills,
    paidBills: totals.paidBills,
    remainingBills: totals.remainingBills,
    cashFlow: totals.cashFlow,
    fundingGap: totals.fundingGap,
    covered: totals.covered,
    pastDueCount: totals.pastDueCount
  };
}

function renderBudgetSnapshots() {
  if (!budgetSnapshotList) return;
  budgetSnapshotList.innerHTML = "";
  const storedSnapshots = new Map(
    (state.budgetSnapshots || [])
      .map(normalizeBudgetSnapshot)
      .filter(Boolean)
      .map(snapshot => [snapshot.month, snapshot])
  );
  const snapshots = Object.values(normalizeMonthlyBudgetsMap(state.monthlyBudgets))
    .map(monthlyBudget => {
      const totals = calculateBudgetTotals(monthlyBudget.monthlyBudgetFund, monthlyBudget.bills, monthlyBudget.monthlyCashUsed);
      const stored = storedSnapshots.get(monthlyBudget.month);
      return normalizeBudgetSnapshot({
        id: stored?.id || crypto.randomUUID(),
        month: monthlyBudget.month,
        monthlyBudgetFund: monthlyBudget.monthlyBudgetFund,
        cashUsed: totals.cashUsed,
        totalBills: totals.totalBills,
        paidBills: totals.paidBills,
        remainingBills: totals.remainingBills,
        cashFlow: totals.cashFlow,
        fundingGap: totals.fundingGap,
        covered: totals.covered,
        pastDueCount: totals.pastDueCount,
        savedAt: stored?.savedAt || stored?.updatedAt || new Date().toISOString(),
        updatedAt: stored?.updatedAt || stored?.savedAt || new Date().toISOString()
      });
    })
    .filter(Boolean)
    .sort((a, b) => (b.month || "").localeCompare(a.month || "") || (b.updatedAt || "").localeCompare(a.updatedAt || ""));

  if (!snapshots.length) {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = "No monthly budgets have been saved yet.";
    budgetSnapshotList.appendChild(empty);
    return;
  }

  snapshots.forEach(snapshot => {
    const card = document.createElement("article");
    card.className = `budget-snapshot-card${snapshot.covered ? "" : " is-negative"}`;
    card.innerHTML = `
      <div class="budget-snapshot-card-header">
        <strong>${escapeHtml(snapshot.month)}</strong>
        <span>${snapshot.covered ? "Covered" : `Short ${escapeHtml(formatCurrency(snapshot.fundingGap))}`}</span>
      </div>
      <div class="budget-snapshot-grid">
        <span>MBF: ${escapeHtml(formatCurrency(snapshot.monthlyBudgetFund))}</span>
        <span>Total: ${escapeHtml(formatCurrency(snapshot.totalBills))}</span>
        <span>Paid: ${escapeHtml(formatCurrency(snapshot.paidBills))}</span>
        <span>Remaining: ${escapeHtml(formatCurrency(snapshot.remainingBills))}</span>
        <span>Cash flow: ${escapeHtml(formatSignedCurrency(snapshot.cashFlow))}</span>
        <span>Past due: ${escapeHtml(String(snapshot.pastDueCount))}</span>
      </div>
      <p>Saved ${escapeHtml(formatDateTime(snapshot.savedAt))}${snapshot.updatedAt && snapshot.updatedAt !== snapshot.savedAt ? ` | Updated ${escapeHtml(formatDateTime(snapshot.updatedAt))}` : ""}</p>
    `;
    budgetSnapshotList.appendChild(card);
  });
}

function renderBillAuditDialog(showSyncAlertEntries = false) {
  if (!billAuditBody) return;
  const month = state.billMonth || defaultBillMonth();
  const alertEntries = showSyncAlertEntries && billSyncAlertState?.entries?.length
    ? billSyncAlertState.entries
    : null;
  const entries = (alertEntries || state.billAuditLog || [])
    .filter(entry => !activeClientId || entry.clientId === activeClientId)
    .filter(entry => alertEntries || entry.month === month)
    .sort((a, b) => (b.changedAt || "").localeCompare(a.changedAt || ""));
  const dialogTitle = billAuditDialog?.querySelector(".dialog-head h2");
  if (dialogTitle) dialogTitle.textContent = alertEntries ? "Firebase bill changes" : "Bill Audit";
  if (!entries.length) {
    billAuditBody.innerHTML = '<p class="empty-report">No audited bill field changes have been captured for this month yet.</p>';
    return;
  }
  const groups = new Map();
  entries.forEach(entry => {
    const key = `${entry.changedAt}|${entry.billId}|${entry.source}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  });
  billAuditBody.innerHTML = `<div class="bill-audit-list">${[...groups.values()].map(group => {
    const first = group[0];
    return `
      <article class="bill-audit-card">
        <header>
          <div>
            <h3>${escapeHtml(first.billName)}</h3>
            <div class="bill-audit-meta">
              <span>${escapeHtml(formatDateTime(first.changedAt))}</span>
              <span>${escapeHtml(first.changedByName || first.changedByEmail || "Unknown user")}</span>
              <span>${escapeHtml(first.source)}</span>
              <span>${escapeHtml(first.month)}</span>
            </div>
          </div>
        </header>
        <ul>
          ${group.map(entry => `<li><strong>${escapeHtml(BILL_AUDIT_FIELD_LABELS[entry.field] || entry.field)}</strong>: ${escapeHtml(formatBillAuditValue(entry.field, entry.before))} -> ${escapeHtml(formatBillAuditValue(entry.field, entry.after))}</li>`).join("")}
        </ul>
      </article>
    `;
  }).join("")}</div>`;
}

function renderBillSnapshotDialog() {
  if (!billSnapshotBody) return;
  const month = state.billMonth || defaultBillMonth();
  const snapshots = (state.billSnapshots || [])
    .filter(entry => !activeClientId || entry.clientId === activeClientId)
    .filter(entry => entry.month === month)
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  if (!snapshots.length) {
    billSnapshotBody.innerHTML = '<p class="empty-report">No bill restore snapshots are available for this month yet.</p>';
    return;
  }
  billSnapshotBody.innerHTML = `<div class="bill-snapshot-list">${snapshots.map(snapshot => `
    <article class="bill-snapshot-card-restore">
      <header>
        <div>
          <h3>${escapeHtml(snapshot.reason || "Bill snapshot")}</h3>
          <div class="bill-snapshot-meta">
            <span>${escapeHtml(formatDateTime(snapshot.createdAt))}</span>
            <span>${escapeHtml(snapshot.createdByName || snapshot.createdByEmail || "Unknown user")}</span>
            <span>${escapeHtml(snapshot.month)}</span>
            <span>${escapeHtml(String(snapshot.bills.length))} bills</span>
          </div>
        </div>
      </header>
      <div class="bill-snapshot-actions">
        <button type="button" class="ghost restore-bill-snapshot-btn" data-snapshot-id="${escapeHtml(snapshot.id)}">Restore this snapshot</button>
      </div>
    </article>
  `).join("")}</div>`;
}

function restoreBillSnapshot(snapshotId) {
  const snapshot = (state.billSnapshots || []).find(entry => entry.id === snapshotId);
  if (!snapshot) return;
  if (!ensureCurrentUser("restore a monthly bill snapshot")) return;
  const month = snapshot.month || state.billMonth || defaultBillMonth();
  const monthlyBudget = ensureMonthlyBudgetState(month);
  captureBillSnapshot(`Before restore snapshot (${snapshot.reason})`, month);
  state.monthlyBudgets[month] = normalizeMonthlyBudgetEntry({
    ...monthlyBudget,
    month,
    bills: snapshot.bills.map(bill => normalizeBill(bill))
  }, month);
  state.billMonth = month;
  state.bills = state.monthlyBudgets[month].bills.map(normalizeBill);
  state.monthlyBudgetFund = state.monthlyBudgets[month].monthlyBudgetFund;
  recordHistoryEntry({
    itemType: "bill",
    itemId: month,
    title: historyTitleFor("bill", `Restored bill snapshot ${month}`),
    summary: `Monthly bills restored from snapshot: ${snapshot.reason}`,
    status: "Restored",
    percent: 0
  });
  syncCurrentBudgetMonth(false);
  saveState();
  renderBills();
  renderBillSnapshotDialog();
  if (billSnapshotDialog?.open) billSnapshotDialog.close();
}

function isBillPastDue(bill) {
  return Boolean(bill.due && bill.status !== "Paid" && bill.status !== "Deferred" && !isBillPayoffComplete(bill) && bill.due < getTodayIsoDate());
}

function isBillDueSoon(bill, days = 7) {
  if (!bill?.due || bill.status === "Paid" || bill.status === "Deferred" || isBillPayoffComplete(bill)) return false;
  const today = new Date(`${getTodayIsoDate()}T00:00:00`);
  const dueDate = new Date(`${bill.due}T00:00:00`);
  if (Number.isNaN(today.getTime()) || Number.isNaN(dueDate.getTime())) return false;
  if (dueDate < today) return false;
  const end = new Date(today);
  end.setDate(end.getDate() + days);
  return dueDate <= end;
}

function toggleBillHidden(id) {
  const bill = state.bills.find(item => item.id === id);
  if (!ensureCurrentUser("update a monthly bill")) return;
  if (!bill) return;
  captureBillSnapshot(`Before ${bill.hidden ? "unhiding" : "hiding"} bill ${bill.name || "Untitled bill"}`, state.billMonth || defaultBillMonth());
  bill.hidden = !bill.hidden;
  if (bill.hidden) {
    state.hiddenBillsExpanded = true;
  }
  recordHistoryEntry({
    itemType: "bill",
    itemId: bill.id,
    title: historyTitleFor("bill", bill.name || "Untitled bill"),
    summary: bill.hidden
      ? `Monthly bill hidden${bill.amount ? ` for ${formatCurrency(bill.amount)}` : ""}`
      : `Monthly bill unhidden${bill.amount ? ` for ${formatCurrency(bill.amount)}` : ""}`,
    status: bill.hidden ? "Hidden" : "Visible",
    percent: 0
  });
  syncCurrentBudgetMonth();
  saveState();
  renderBills();
}

function saveBudgetSnapshot() {
  if (!ensureCurrentUser("save a monthly budget")) return;
  syncCurrentBudgetMonth();
  const snapshotData = currentBudgetSnapshot();
  recordHistoryEntry({
    itemType: "bill",
    itemId: snapshotData.month,
    title: historyTitleFor("bill", `Budget snapshot ${snapshotData.month}`),
    summary: `Monthly budget saved for ${snapshotData.month}${snapshotData.covered ? "" : ` with funding gap ${formatCurrency(snapshotData.fundingGap)}`}`,
    status: snapshotData.covered ? "Covered" : "Short",
    percent: snapshotData.covered ? 100 : 0
  });
  saveState();
  renderBills();
}

function copyBillsToNextMonth() {
  if (!ensureCurrentUser("copy monthly bill values to the next month")) return;
  const currentMonth = state.billMonth || defaultBillMonth();
  const nextMonth = shiftMonthString(currentMonth, 1);
  captureBillSnapshot(`Before copying bills from ${currentMonth} to ${nextMonth}`, currentMonth);
  const currentMonthBudget = ensureMonthlyBudgetState(currentMonth);
  // Use the bills currently on screen, including their order and hidden state.
  const sourceBills = dedupeBudgetBills(state.bills.map(normalizeBill));
  const copiedBills = buildRolledForwardBills(sourceBills, nextMonth);
  const copiedKeys = new Set(copiedBills.map(buildBillIdentityKey));
  const missingTemplateKeys = buildDefaultMonthlyBudget(nextMonth).bills
    .map(buildBillIdentityKey)
    .filter(key => key && !copiedKeys.has(key));

  const normalizedNextMonthBudget = normalizeMonthlyBudgetEntry({
    month: nextMonth,
    monthlyBudgetFund: state.monthlyBudgetFund,
    monthlyCashUsed: currentMonthBudget.monthlyCashUsed,
    copiedForwardFrom: currentMonth,
    bills: copiedBills,
    // Keep template bills omitted from the current layout omitted next month.
    deletedBillKeys: [...new Set([...(currentMonthBudget.deletedBillKeys || []), ...missingTemplateKeys])],
    deletedBillNames: [...new Set([...(currentMonthBudget.deletedBillNames || []), ...getRolloverDeletedBillNames()])]
  }, nextMonth);
  // Normalization may apply template defaults; retain the copied row's values,
  // formatting inputs, hidden flag, and next-month due date verbatim.
  const normalizedByKey = new Map(normalizedNextMonthBudget.bills.map(bill => [buildBillIdentityKey(bill), bill]));
  normalizedNextMonthBudget.bills = copiedBills.map(bill => ({
    ...(normalizedByKey.get(buildBillIdentityKey(bill)) || {}),
    ...bill
  }));
  state.monthlyBudgets[nextMonth] = normalizedNextMonthBudget;
  syncBudgetSnapshotForMonth(nextMonth);
  loadBudgetMonth(nextMonth, { syncSnapshot: false });
  saveState();
  renderBills();
  if (copyBillsToNextMonthBtn) {
    copyBillsToNextMonthBtn.textContent = `Copied to ${formatBudgetMonthLabel(nextMonth)}`;
    window.setTimeout(() => {
      if (copyBillsToNextMonthBtn.textContent === `Copied to ${formatBudgetMonthLabel(nextMonth)}`) {
        copyBillsToNextMonthBtn.textContent = "Copy To Next Month";
      }
    }, 2000);
  }
}

function assignDueDatesFromPreviousMonth() {
  if (!ensureCurrentUser("assign due dates from the previous month")) return;
  const targetMonth = state.billMonth || defaultBillMonth();
  const previousMonth = shiftMonthString(targetMonth, -1);
  captureBillSnapshot(`Before assigning due dates for ${targetMonth}`, targetMonth);
  const previousMonthBudget = ensureMonthlyBudgetState(previousMonth);
  const targetMonthBudget = ensureMonthlyBudgetState(targetMonth);
  const previousBills = dedupeBudgetBills((previousMonthBudget?.bills || []).map(normalizeBill));
  const previousByKey = new Map(
    previousBills.map(bill => [
      (bill.templateKey || bill.name || "").trim().toLowerCase(),
      bill
    ]).filter(([key]) => Boolean(key))
  );

  let updatedCount = 0;
  const changedBillPairs = [];
  const updatedBills = dedupeBudgetBills((targetMonthBudget?.bills || []).map(normalizeBill)).map(bill => {
    const key = (bill.templateKey || bill.name || "").trim().toLowerCase();
    const sourceBill = previousByKey.get(key);
    if (!sourceBill) return bill;
    const sourceDue = normalizeBillDateLike(sourceBill.due);
    if (!sourceDue) return bill;
    const shiftedDue = moveDateToTargetMonth(sourceDue, targetMonth);
    if (!shiftedDue || shiftedDue === bill.due) return bill;
    updatedCount += 1;
    const updatedBill = {
      ...bill,
      due: shiftedDue
    };
    changedBillPairs.push({ before: { ...bill }, after: { ...updatedBill } });
    return updatedBill;
  });

  state.monthlyBudgets[targetMonth] = normalizeMonthlyBudgetEntry({
    ...targetMonthBudget,
    month: targetMonth,
    bills: updatedBills,
    copiedForwardFrom: targetMonthBudget.copiedForwardFrom || previousMonth
  }, targetMonth);
  loadBudgetMonth(targetMonth, { syncSnapshot: false });
  changedBillPairs.forEach(({ before, after }) => {
    recordBillFieldAuditEntries(before, after, "assign-due-dates", targetMonth);
  });
  saveState();
  renderBills();

  if (assignDueDatesBtn) {
    const nextLabel = updatedCount > 0
      ? `Assigned ${updatedCount} due date${updatedCount === 1 ? "" : "s"}`
      : "No due dates found";
    assignDueDatesBtn.textContent = nextLabel;
    window.setTimeout(() => {
      if (assignDueDatesBtn.textContent === nextLabel) {
        assignDueDatesBtn.textContent = "Assign Due Dates";
      }
    }, 2000);
  }
}

function undoCopyBillsToNextMonth() {
  if (!ensureCurrentUser("clear copied monthly bill values from the next month")) return;
  const currentMonth = state.billMonth || defaultBillMonth();
  const nextMonth = shiftMonthString(currentMonth, 1);
  const nextMonthlyBudget = ensureMonthlyBudgetState(nextMonth);

  nextMonthlyBudget.bills.forEach(targetBill => {
    targetBill.previousBalance = 0;
    targetBill.currentBalance = 0;
    targetBill.creditLimit = 0;
    targetBill.amount = 0;
    targetBill.due = "";
    targetBill.status = "Unpaid";
    targetBill.paidAmount = 0;
    targetBill.paidDate = "";
    targetBill.transactionNumber = "";
  });

  state.monthlyBudgets[nextMonth] = normalizeMonthlyBudgetEntry({
    month: nextMonth,
    monthlyBudgetFund: nextMonthlyBudget.monthlyBudgetFund,
    copiedForwardFrom: "",
    bills: nextMonthlyBudget.bills
  }, nextMonth);
  syncBudgetSnapshotForMonth(nextMonth);
  loadBudgetMonth(nextMonth, { syncSnapshot: false });
  state.billGroupView = "full";
  saveState();
  renderBills();
  if (undoCopyBillsToNextMonthBtn) {
    undoCopyBillsToNextMonthBtn.textContent = `Cleared ${formatBudgetMonthLabel(nextMonth)}`;
    window.setTimeout(() => {
      if (undoCopyBillsToNextMonthBtn.textContent === `Cleared ${formatBudgetMonthLabel(nextMonth)}`) {
        undoCopyBillsToNextMonthBtn.textContent = "Undo Next Month Copy";
      }
    }, 2000);
  }
}

function renderLifeAdminNotes() {
  lifeAdminNotes.innerHTML = "";
  state.lifeAdminNotes.forEach(note => {
    const item = document.createElement("article");
    item.className = "life-admin-item";
    item.dataset.noteId = note.id;
    item.innerHTML = `
      <label>Item
        <input class="life-admin-title" value="${escapeAttribute(note.item)}" placeholder="Example: Cancel gym subscription">
      </label>
      <label>Due date
        <input class="life-admin-due" type="date" value="${escapeAttribute(note.due)}">
      </label>
      <label>Status
        <select class="life-admin-status">
          ${["Open", "In progress", "Done", "N/A"].map(status => `<option${status === note.status ? " selected" : ""}>${escapeHtml(status)}</option>`).join("")}
        </select>
      </label>
      <label>Notes
        <textarea class="life-admin-notes" rows="2" placeholder="Who to call, account number hint, deadline, documents needed">${escapeHtml(note.notes)}</textarea>
      </label>
      <button type="button" class="icon-button delete-life-admin-note" aria-label="Delete note">x</button>
    `;

    item.querySelectorAll("input, select, textarea").forEach(input => {
      input.addEventListener("change", () => updateLifeAdminNoteFromItem(item));
    });
    item.querySelector(".delete-life-admin-note").addEventListener("click", () => deleteLifeAdminNote(note.id));
    lifeAdminNotes.appendChild(item);
  });
}

function buildLifeAdminChangeSummary(before, after) {
  const changes = [];
  if ((before.item || "") !== (after.item || "")) changes.push(`Item changed from ${before.item || "Untitled"} to ${after.item || "Untitled"}`);
  if ((before.due || "") !== (after.due || "")) changes.push(`Due date changed from ${before.due || "No due date"} to ${after.due || "No due date"}`);
  if ((before.status || "") !== (after.status || "")) changes.push(`Status changed from ${before.status || "N/A"} to ${after.status || "N/A"}`);
  if ((before.notes || "") !== (after.notes || "")) changes.push("Notes updated");
  return summarizeLines(changes, "Patrick to-do note updated");
}

function updateLifeAdminNoteFromItem(item) {
  const note = state.lifeAdminNotes.find(entry => entry.id === item.dataset.noteId);
  if (!note) return;
  if (!ensureCurrentUser("update a Patrick to-do note")) return;
  const before = { ...note };
  note.item = item.querySelector(".life-admin-title").value.trim();
  note.due = item.querySelector(".life-admin-due").value;
  note.status = item.querySelector(".life-admin-status").value;
  note.notes = item.querySelector(".life-admin-notes").value.trim();
  const summary = buildLifeAdminChangeSummary(before, note);
  if (summary !== "Patrick to-do note updated" || JSON.stringify(before) !== JSON.stringify(note)) {
    recordHistoryEntry({
      itemType: "lifeAdmin",
      itemId: note.id,
      title: historyTitleFor("lifeAdmin", note.item || before.item || "Untitled note"),
      summary,
      status: note.status || "N/A",
      percent: percentFromLifeAdminStatus(note.status)
    });
  }
  saveState();
}

function deleteLifeAdminNote(id) {
  const note = state.lifeAdminNotes.find(entry => entry.id === id);
  if (!ensureCurrentUser("delete a Patrick to-do note")) return;
  if (!note || !confirm(`Delete "${note.item || "this note"}"?`)) return;
  recordHistoryEntry({
    itemType: "lifeAdmin",
    itemId: note.id,
    title: historyTitleFor("lifeAdmin", note.item || "Untitled note"),
    summary: "Patrick to-do note deleted",
    status: "Deleted",
    percent: 0
  });
  state.lifeAdminNotes = state.lifeAdminNotes.filter(entry => entry.id !== id);
  saveState();
  renderLifeAdminNotes();
}

function sortTasksForDashboard(tasks) {
  return [...tasks].sort((a, b) => {
    const groupDifference = taskGroupRank(taskGroupName(a.category)) - taskGroupRank(taskGroupName(b.category));
    if (groupDifference) return groupDifference;

    const dashboardOrderDifference = dashboardTaskOrderRank(a) - dashboardTaskOrderRank(b);
    if (dashboardOrderDifference) return dashboardOrderDifference;

    const categoryDifference = categoryRank(a.category) - categoryRank(b.category);
    if (categoryDifference) return categoryDifference;
    const priorityDifference = priorityRank(a.priority) - priorityRank(b.priority);
    if (priorityDifference) return priorityDifference;
    if (!a.due && b.due) return 1;
    if (a.due && !b.due) return -1;
    if (a.due && b.due && a.due !== b.due) return a.due.localeCompare(b.due);
    return a.title.localeCompare(b.title);
  });
}

function dashboardTaskOrderRank(task) {
  const groupName = taskGroupName(task?.category);
  if (groupName === "Priority To-Do List") return 0;
  if (groupName === "Daily Project Manager") return 0;
  if (groupName === "Health and Insurance") {
    const index = healthAndInsuranceCardOrder.indexOf(task?.seedKey || buildSeedTaskKey(task?.title || ""));
    return index >= 0 ? index : healthAndInsuranceCardOrder.length;
  }
  return Number.MAX_SAFE_INTEGER;
}

function categoryRank(category) {
  const normalized = category || "N/A";
  const index = categoryOrder.indexOf(normalized);
  return index >= 0 ? index : categoryOrder.length;
}

function priorityRank(priority) {
  const index = priorityOptions.indexOf(priority);
  return index >= 0 ? index : priorityOptions.length;
}

function populateCategories() {
  const categories = new Set(baseCategories);
  state.tasks.forEach(task => {
    if (task.category) categories.add(task.category);
  });
  const currentFilter = categoryFilter.value || "all";
  fields.category.innerHTML = "";
  categoryFilter.innerHTML = "";
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All";
  categoryFilter.appendChild(allOption);
  [...categories].sort((a, b) => categoryRank(a) - categoryRank(b) || a.localeCompare(b)).forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    fields.category.appendChild(option);

    const filterOption = option.cloneNode(true);
    categoryFilter.appendChild(filterOption);
  });
  categoryFilter.value = [...categoryFilter.options].some(option => option.value === currentFilter)
    ? currentFilter
    : "all";
}

function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";
  if (isTopTodoListTask(task)) card.classList.add("top-todo-card");
  if (isDailyProjectManagerTask(task)) card.classList.add("daily-project-card");
  if ((task.category || "").startsWith("Job -")) card.classList.add("job-card");

  const header = document.createElement("header");
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.className = "task-title-input";
  titleInput.value = task.title || "";
  titleInput.setAttribute("aria-label", "Task title");
  const saveTitleChange = () => {
    const nextTitle = titleInput.value.trim();
    if (!nextTitle || nextTitle === task.title) {
      titleInput.value = task.title || "";
      return;
    }
    if (!ensureCurrentUser("rename a task")) {
      titleInput.value = task.title || "";
      return;
    }
    const before = task.title || "Untitled task";
    task.title = nextTitle;
    recordUpdate(task, `Title changed from ${before} to ${nextTitle}`);
    saveState();
    render();
  };
  titleInput.addEventListener("change", saveTitleChange);
  titleInput.addEventListener("blur", saveTitleChange);
  const priority = document.createElement("span");
  priority.className = `pill ${task.priority}`;
  priority.textContent = task.priority;
  const badges = document.createElement("div");
  badges.className = "badge-row";
  badges.appendChild(priority);
  if (task.tag) {
    const tag = document.createElement("button");
    tag.type = "button";
    tag.className = `change-tag${task.tagTone === "purple" ? " change-tag-purple" : ""}`;
    tag.textContent = task.tag;
    tag.title = `Clear ${task.tag} flag`;
    tag.setAttribute("aria-label", `Clear ${task.tag} flag for ${task.title || "this card"}`);
    tag.addEventListener("click", () => clearTaskTag(task));
    badges.appendChild(tag);
  }
  header.append(titleInput, badges);

  const meta = document.createElement("div");
  meta.className = "task-meta";
  meta.innerHTML = `
    <span>${escapeHtml(task.category || "Uncategorized")}</span>
    <span>${escapeHtml(task.owner || "No owner")}</span>
    <span>${normalizePercent(task.percent)}% complete</span>
    <span>Created ${escapeHtml(formatDateTime(task.createdAt))}</span>
    ${task.completedAt ? `<span class="task-completed-date">Completed ${escapeHtml(formatDateTime(task.completedAt))}</span>` : ""}
  `;

  const dueWrap = document.createElement("label");
  dueWrap.className = "due-inline";
  dueWrap.textContent = "Due date";
  const dueInput = document.createElement("input");
  dueInput.type = "date";
  dueInput.value = task.due || "";
  dueInput.addEventListener("change", () => {
    const before = task.due || "No due date";
    task.due = dueInput.value;
    recordUpdate(task, `Due date changed from ${before} to ${task.due || "No due date"}`);
    saveState();
    render();
  });
  dueWrap.appendChild(dueInput);

  const percentWrap = document.createElement("label");
  percentWrap.className = "percent-inline";
  percentWrap.textContent = "Percent complete";
  const percentInput = document.createElement("input");
  percentInput.type = "number";
  percentInput.min = "0";
  percentInput.max = "100";
  percentInput.step = "5";
  percentInput.value = normalizePercent(task.percent);
  percentInput.addEventListener("change", () => {
    const before = normalizePercent(task.percent);
    task.percent = normalizePercent(percentInput.value);
    syncTaskCompletionState(task);
    recordUpdate(task, `Percent complete changed from ${before}% to ${task.percent}%`);
    saveState();
    render();
  });
  percentWrap.appendChild(percentInput);

  const inlineMetrics = document.createElement("div");
  inlineMetrics.className = "task-inline-metrics";
  inlineMetrics.append(dueWrap, percentWrap);

  const meter = document.createElement("div");
  meter.className = "task-meter";
  meter.innerHTML = `<span style="width: ${normalizePercent(task.percent)}%"></span>`;

  const detailsBox = createTaskDetailsBox(task);
  const topTodoList = isTopTodoListTask(task)
    ? createTopTodoListSection(task)
    : null;
  const dailyProjectManager = isDailyProjectManagerTask(task)
    ? createDailyProjectManagerSection(task)
    : null;

  const medicationSummary = isMedicationGridTask(task)
    ? createMedicationSummary(task)
    : null;

  const commentBox = isTopTodoListTask(task) || isDailyProjectManagerTask(task)
    ? null
    : createInlineCommentBox(task);

  const footer = document.createElement("footer");
  const categorySelect = document.createElement("select");
  categorySelect.className = "category-select";
  getCategories().forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    option.selected = (task.category || "N/A") === category;
    categorySelect.appendChild(option);
  });
  categorySelect.addEventListener("change", () => {
    const before = task.category || "N/A";
    task.category = categorySelect.value;
    recordUpdate(task, `Category changed from ${before} to ${categorySelect.value}`);
    populateCategories();
    saveState();
    render();
  });

  const select = document.createElement("select");
  select.className = "status-select";
  statusOptions.forEach(status => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    option.selected = task.status === status;
    select.appendChild(option);
  });
  select.addEventListener("change", () => {
    const before = task.status;
    task.status = select.value;
    if (select.value === "Done") task.percent = 100;
    else if (select.value === "On-Hold" && task.percent === 100) task.percent = statusToPercent(select.value);
    else if (before === "Done" && task.percent === 100) task.percent = statusToPercent(select.value);
    syncTaskCompletionState(task);
    recordUpdate(task, `Status changed from ${before} to ${select.value}`);
    saveState();
    render();
  });

  const prioritySelect = document.createElement("select");
  prioritySelect.className = "priority-select";
  priorityOptions.forEach(priority => {
    const option = document.createElement("option");
    option.value = priority;
    option.textContent = priority;
    option.selected = task.priority === priority;
    prioritySelect.appendChild(option);
  });
  prioritySelect.addEventListener("change", () => {
    const before = task.priority;
    task.priority = prioritySelect.value;
    recordUpdate(task, `Priority changed from ${before} to ${prioritySelect.value}`);
    saveState();
    render();
  });

  const edit = document.createElement("button");
  edit.type = "button";
  edit.textContent = "Edit";
  edit.addEventListener("click", () => openTask(task.id));

  footer.append(categorySelect, select, prioritySelect, edit);
  card.append(header, meta, inlineMetrics, meter, detailsBox);
  if (topTodoList) card.appendChild(topTodoList);
  if (dailyProjectManager) card.appendChild(dailyProjectManager);
  if (medicationSummary) card.appendChild(medicationSummary);
  if (commentBox) card.appendChild(commentBox);
  card.appendChild(footer);
  return card;
}

function createTaskDetailsBox(task) {
  const wrapper = document.createElement("section");
  wrapper.className = "task-details-box";

  const next = document.createElement("p");
  next.className = "task-next-text";
  next.textContent = task.next || "No next step recorded.";

  const notesWrap = createInlineNotesBox(task);
  wrapper.append(next, notesWrap);
  return wrapper;
}

function createInlineNotesBox(task) {
  const wrapper = document.createElement("div");
  wrapper.className = "task-notes-box";

  const textarea = document.createElement("textarea");
  textarea.className = "task-notes-entry";
  textarea.rows = 3;
  textarea.value = task.notes || "";
  textarea.placeholder = "Add or update notes here";

  const saveNotesChange = () => {
    const nextNotes = textarea.value.trim();
    const before = task.notes || "";
    if (nextNotes === before) return;
    if (!ensureCurrentUser("update task notes")) {
      textarea.value = task.notes || "";
      return;
    }
    task.notes = nextNotes;
    recordUpdate(task, "Notes updated");
    saveState();
    render();
  };

  textarea.addEventListener("change", saveNotesChange);
  textarea.addEventListener("blur", saveNotesChange);
  wrapper.appendChild(textarea);
  return wrapper;
}

function createTopTodoListSection(task) {
  task.todoItems = normalizeTodoListItems(task.todoItems);
  task.todoView = task.todoView === "closed" ? "closed" : "active";

  const section = document.createElement("section");
  section.className = "top-todo-section";
  if (task.todoPoppedOut) section.classList.add("top-todo-section-popout");

  const openItems = task.todoItems.filter(item => !isClosedTaskStatus(item.status));
  const closedItems = task.todoItems.filter(item => isClosedTaskStatus(item.status));

  const toolbar = document.createElement("div");
  toolbar.className = "top-todo-toolbar";
  toolbar.innerHTML = `
    <div class="top-todo-metrics">
      <article><strong>${openItems.length}</strong><span>active</span></article>
      <article><strong>${closedItems.length}</strong><span>closed</span></article>
    </div>
  `;

  const viewSwitch = document.createElement("div");
  viewSwitch.className = "top-todo-view-switch";
  const activeButton = document.createElement("button");
  activeButton.type = "button";
  activeButton.className = task.todoView === "active" ? "" : "ghost";
  activeButton.textContent = "Active";
  activeButton.addEventListener("click", () => setTopTodoView(task, "active"));

  const closedButton = document.createElement("button");
  closedButton.type = "button";
  closedButton.className = task.todoView === "closed" ? "" : "ghost";
  closedButton.textContent = "Closed";
  closedButton.addEventListener("click", () => setTopTodoView(task, "closed"));
  const reportButton = document.createElement("button");
  reportButton.type = "button";
  reportButton.className = "ghost";
  reportButton.textContent = "Generate Report";
  reportButton.hidden = !currentClientConfig()?.supportsReports;
  reportButton.addEventListener("click", downloadOpenTodoReportHtml);
  const popoutButton = document.createElement("button");
  popoutButton.type = "button";
  popoutButton.className = "ghost";
  popoutButton.textContent = task.todoPoppedOut ? "Dock" : "Pop Out";
  popoutButton.setAttribute("aria-pressed", String(Boolean(task.todoPoppedOut)));
  popoutButton.addEventListener("click", () => toggleTopTodoPopout(task));
  viewSwitch.append(activeButton, closedButton, reportButton, popoutButton);
  toolbar.appendChild(viewSwitch);

  const addBox = document.createElement("div");
  addBox.className = "top-todo-add-box";
  const newTitle = document.createElement("input");
  newTitle.type = "text";
  newTitle.placeholder = "Create a new to-do item";
  const newStatus = document.createElement("select");
  statusOptions.forEach(status => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    option.selected = status === "Not started";
    newStatus.appendChild(option);
  });
  const newNotes = document.createElement("textarea");
  newNotes.rows = 2;
  newNotes.placeholder = "Optional notes";
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "ghost";
  addButton.textContent = "Add item";
  addButton.addEventListener("click", () => addTopTodoItem(task, newTitle.value, newStatus.value, newNotes.value));
  newTitle.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTopTodoItem(task, newTitle.value, newStatus.value, newNotes.value);
    }
  });
  addBox.append(newTitle, newStatus, newNotes, addButton);

  const list = document.createElement("div");
  list.className = "top-todo-list";
  const visibleItems = task.todoView === "closed" ? closedItems : openItems;
  if (!visibleItems.length) {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = task.todoView === "closed" ? "No closed to-do items yet." : "No active to-do items right now.";
    list.appendChild(empty);
  } else {
    visibleItems.forEach((item, index) => list.appendChild(createTopTodoItem(task, item, visibleItems, index)));
  }

  section.append(toolbar, addBox, list);
  return section;
}

function createTopTodoItem(task, item, visibleItems = [], visibleIndex = 0) {
  const isClosed = isClosedTaskStatus(item.status);
  const article = document.createElement("article");
  article.className = `top-todo-item${isClosed ? " is-closed" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = isClosed;
  checkbox.addEventListener("change", () => updateTopTodoItemStatus(task, item.id, checkbox.checked ? "Done" : "In progress"));

  const title = document.createElement("input");
  title.type = "text";
  title.className = "top-todo-title";
  title.value = item.title;
  title.addEventListener("change", () => updateTopTodoItemField(task, item.id, "title", title.value));
  title.addEventListener("blur", () => updateTopTodoItemField(task, item.id, "title", title.value));

  const status = document.createElement("select");
  status.className = "top-todo-status";
  statusOptions.forEach(statusName => {
    const option = document.createElement("option");
    option.value = statusName;
    option.textContent = statusName;
    option.selected = item.status === statusName;
    status.appendChild(option);
  });
  status.addEventListener("change", () => updateTopTodoItemStatus(task, item.id, status.value));

  const dates = document.createElement("div");
  dates.className = "top-todo-dates";
  dates.innerHTML = `
    <span>Created ${escapeHtml(formatDateTime(item.createdAt))}</span>
    <span>Modified ${escapeHtml(formatDateTime(item.updatedAt || item.createdAt))}</span>
    <span>${item.closedAt ? `Closed ${escapeHtml(formatDateTime(item.closedAt))}` : "Not closed"}</span>
  `;

  const notes = document.createElement("textarea");
  notes.rows = 1;
  notes.className = "top-todo-notes";
  notes.placeholder = "Notes";
  notes.value = item.notes || "";
  notes.addEventListener("change", () => updateTopTodoItemField(task, item.id, "notes", notes.value));
  notes.addEventListener("blur", () => updateTopTodoItemField(task, item.id, "notes", notes.value));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "ghost";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteTopTodoItem(task, item.id));

  const moveControls = document.createElement("div");
  moveControls.className = "top-todo-move-controls";

  const moveUpButton = document.createElement("button");
  moveUpButton.type = "button";
  moveUpButton.className = "ghost";
  moveUpButton.textContent = "Up";
  moveUpButton.disabled = visibleIndex === 0;
  moveUpButton.addEventListener("click", () => moveTopTodoItem(task, item.id, -1));

  const moveDownButton = document.createElement("button");
  moveDownButton.type = "button";
  moveDownButton.className = "ghost";
  moveDownButton.textContent = "Down";
  moveDownButton.disabled = visibleIndex === visibleItems.length - 1;
  moveDownButton.addEventListener("click", () => moveTopTodoItem(task, item.id, 1));

  moveControls.append(moveUpButton, moveDownButton, deleteButton);

  article.append(checkbox, title, status, dates, notes, moveControls);
  return article;
}

function setTopTodoView(task, view) {
  task.todoView = view === "closed" ? "closed" : "active";
  saveState();
  render();
}

function toggleTopTodoPopout(task) {
  task.todoPoppedOut = !task.todoPoppedOut;
  saveState();
  render();
}

function syncTopTodoPopoutState() {
  const hasPoppedOutTopTodo = state.tasks.some(task => isTopTodoListTask(task) && task.todoPoppedOut);
  document.body.classList.toggle("top-todo-panel-open", hasPoppedOutTopTodo);
}

function addTopTodoItem(task, title, status = "Not started", notes = "") {
  const user = ensureCurrentUser("add a to-do item");
  if (!user) return;
  const cleanTitle = String(title || "").trim();
  if (!cleanTitle) return;

  const now = new Date().toISOString();
  const itemStatus = statusOptions.includes(status) ? status : "Not started";
  task.todoItems = normalizeTodoListItems(task.todoItems);
  task.todoItems.push({
    id: crypto.randomUUID(),
    title: cleanTitle,
    status: itemStatus,
    createdAt: now,
    updatedAt: now,
    closedAt: isClosedTaskStatus(itemStatus) ? now : "",
    notes: String(notes || "").trim(),
    order: task.todoItems.length
  });
  task.todoView = task.todoView === "closed" ? "closed" : "active";
  task.todoItems = normalizeTodoListItems(task.todoItems);
  recordUpdate(task, `To-do item added: ${cleanTitle}`, {
    status: itemStatus,
    percent: statusToPercent(itemStatus)
  });
  saveState();
  render();
}

function updateTopTodoItemField(task, itemId, field, value) {
  const user = ensureCurrentUser("update a to-do item");
  if (!user) return;
  task.todoItems = normalizeTodoListItems(task.todoItems);
  const item = task.todoItems.find(entry => entry.id === itemId);
  if (!item) return;

  const nextValue = String(value || "").trim();
  if (field === "title" && !nextValue) return;
  if ((item[field] || "") === nextValue) return;

  item[field] = nextValue;
  item.updatedAt = new Date().toISOString();
  task.todoItems = normalizeTodoListItems(task.todoItems);
  recordUpdate(task, `To-do item updated: ${item.title}`, {
    status: item.status,
    percent: statusToPercent(item.status)
  });
  saveState();
  render();
}

function updateTopTodoItemStatus(task, itemId, status) {
  const user = ensureCurrentUser("update a to-do item status");
  if (!user) return;
  task.todoItems = normalizeTodoListItems(task.todoItems);
  const item = task.todoItems.find(entry => entry.id === itemId);
  if (!item || !statusOptions.includes(status)) return;

  const wasClosed = isClosedTaskStatus(item.status);
  const isNowClosed = isClosedTaskStatus(status);
  if (item.status === status) return;

  item.status = status;
  item.updatedAt = new Date().toISOString();
  item.closedAt = isNowClosed ? (wasClosed ? item.closedAt || item.updatedAt : item.updatedAt) : "";
  task.todoItems = normalizeTodoListItems(task.todoItems);
  recordUpdate(task, `To-do item status changed to ${status}: ${item.title}`, {
    status: item.status,
    percent: statusToPercent(item.status)
  });
  saveState();
  render();
}

function moveTopTodoItem(task, itemId, direction) {
  const user = ensureCurrentUser("move a to-do item");
  if (!user) return;
  task.todoItems = normalizeTodoListItems(task.todoItems);
  const visibleItems = task.todoView === "closed"
    ? task.todoItems.filter(item => isClosedTaskStatus(item.status))
    : task.todoItems.filter(item => !isClosedTaskStatus(item.status));
  const currentVisibleIndex = visibleItems.findIndex(item => item.id === itemId);
  if (currentVisibleIndex < 0) return;
  const targetVisibleIndex = currentVisibleIndex + direction;
  if (targetVisibleIndex < 0 || targetVisibleIndex >= visibleItems.length) return;

  const currentItem = visibleItems[currentVisibleIndex];
  const targetItem = visibleItems[targetVisibleIndex];
  const currentOrder = currentItem.order;
  currentItem.order = targetItem.order;
  targetItem.order = currentOrder;
  task.todoItems = normalizeTodoListItems(task.todoItems);
  recordUpdate(task, `To-do item moved ${direction < 0 ? "up" : "down"}: ${currentItem.title}`, {
    status: currentItem.status,
    percent: statusToPercent(currentItem.status)
  });
  saveState();
  render();
}

function clearTaskTag(task) {
  if (!task?.tag) return;
  task.tag = "";
  task.tagTone = "";
  saveState();
  render();
}

function deleteTopTodoItem(task, itemId) {
  const user = ensureCurrentUser("delete a to-do item");
  if (!user) return;
  const item = normalizeTodoListItems(task.todoItems).find(entry => entry.id === itemId);
  if (!item) return;
  if (!confirm(`Delete to-do item "${item.title}"?`)) return;

  task.todoItems = normalizeTodoListItems(task.todoItems).filter(entry => entry.id !== itemId);
  recordUpdate(task, `To-do item deleted: ${item.title}`, {
    status: item.status,
    percent: statusToPercent(item.status)
  });
  saveState();
  render();
}

function createDailyProjectManagerSection(task) {
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  const section = document.createElement("section");
  section.className = "daily-project-section";

  const summary = document.createElement("div");
  summary.className = "daily-project-summary";
  const openItems = task.dailyChecklist.filter(item => item.status === "open");
  const completedItems = task.dailyChecklist.filter(item => item.status === "done");
  const latestDate = task.dailyChecklist
    .map(item => item.taskDate)
    .filter(Boolean)
    .sort((a, b) => b.localeCompare(a))[0];
  summary.innerHTML = `
    <article>
      <strong>${openItems.length}</strong>
      <span>active daily tasks</span>
    </article>
    <article>
      <strong>${completedItems.length}</strong>
      <span>completed tasks</span>
    </article>
    <article>
      <strong>${escapeHtml(latestDate ? formatShortDate(latestDate) : "No date set")}</strong>
      <span>latest tracked date</span>
    </article>
  `;

  const addBox = document.createElement("div");
  addBox.className = "daily-project-add-box";

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.placeholder = "Add a new daily task";

  const dateInput = document.createElement("input");
  dateInput.type = "date";

  const notesInput = document.createElement("textarea");
  notesInput.rows = 2;
  notesInput.placeholder = "Add notes for this task";

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "ghost";
  addButton.textContent = "Add daily task";
  addButton.addEventListener("click", () => {
    addDailyProjectItem(task, {
      title: titleInput.value,
      taskDate: dateInput.value,
      notes: notesInput.value
    });
  });

  [titleInput, dateInput, notesInput].forEach(input => {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.shiftKey && input !== notesInput) {
        event.preventDefault();
        addDailyProjectItem(task, {
          title: titleInput.value,
          taskDate: dateInput.value,
          notes: notesInput.value
        });
      }
    });
  });

  addBox.append(titleInput, dateInput, notesInput, addButton);

  const list = document.createElement("div");
  list.className = "daily-project-list";

  if (!task.dailyChecklist.length) {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = "No daily action items yet. Add the first one above.";
    list.appendChild(empty);
  } else {
    task.dailyChecklist.forEach(item => list.appendChild(createDailyProjectItem(task, item)));
  }

  section.append(summary, addBox, list);
  return section;
}

function createDailyProjectItem(task, item) {
  const article = document.createElement("article");
  article.className = `daily-project-item${item.status === "done" ? " is-complete" : ""}`;

  const topRow = document.createElement("div");
  topRow.className = "daily-project-item-top";

  const checkWrap = document.createElement("label");
  checkWrap.className = "daily-project-check";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.status === "done";
  checkbox.addEventListener("change", () => toggleDailyProjectItem(task, item.id, checkbox.checked));

  const title = document.createElement("input");
  title.type = "text";
  title.className = "daily-project-item-title";
  title.value = item.title || "";
  title.placeholder = "Daily task title";
  title.addEventListener("change", () => updateDailyProjectItem(task, item.id, "title", title.value));
  title.addEventListener("blur", () => updateDailyProjectItem(task, item.id, "title", title.value));

  checkWrap.append(checkbox, title);

  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.value = item.taskDate || "";
  dateInput.addEventListener("change", () => updateDailyProjectItem(task, item.id, "taskDate", dateInput.value));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "ghost";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteDailyProjectItem(task, item.id));

  topRow.append(checkWrap, dateInput, deleteButton);

  const meta = document.createElement("div");
  meta.className = "daily-project-item-meta";
  meta.innerHTML = `
    <span>${item.status === "done" ? "Completed" : "Active"}</span>
    <span>Created ${escapeHtml(formatDateTime(item.createdAt))}</span>
    ${item.completedAt ? `<span>Completed ${escapeHtml(formatDateTime(item.completedAt))}</span>` : `<span>Updated ${escapeHtml(formatDateTime(item.updatedAt))}</span>`}
  `;

  const notesSection = document.createElement("div");
  notesSection.className = "daily-project-notes-section";

  const notesHeader = document.createElement("div");
  notesHeader.className = "daily-project-notes-header";
  notesHeader.innerHTML = `<strong>Notes</strong><span>${item.noteEntries?.length || 0} entr${(item.noteEntries?.length || 0) === 1 ? "y" : "ies"}</span>`;

  const notesHistory = document.createElement("div");
  notesHistory.className = "daily-project-notes-history";
  const noteEntries = normalizeDailyProjectNoteEntries(item.noteEntries, item.notes, item.updatedAt || item.createdAt || "");
  if (noteEntries.length) {
    noteEntries.forEach(entry => {
      const noteItem = document.createElement("article");
      noteItem.className = "daily-project-note-entry";
      noteItem.innerHTML = `
        <div class="daily-project-note-meta">
          <strong>${escapeHtml(entry.createdByName || "Saved note")}</strong>
          <span>${escapeHtml(formatDateTime(entry.createdAt))}</span>
        </div>
        <p>${escapeHtml(entry.text)}</p>
      `;
      notesHistory.appendChild(noteItem);
    });
  } else {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = "No notes saved yet.";
    notesHistory.appendChild(empty);
  }

  const notesComposer = document.createElement("div");
  notesComposer.className = "daily-project-notes-composer";

  const notesInput = document.createElement("textarea");
  notesInput.className = "daily-project-item-note-entry";
  notesInput.rows = 2;
  notesInput.placeholder = "Add a timestamped note";

  const addNoteButton = document.createElement("button");
  addNoteButton.type = "button";
  addNoteButton.className = "ghost";
  addNoteButton.textContent = "Add note";
  addNoteButton.addEventListener("click", () => addDailyProjectNote(task, item.id, notesInput));

  notesComposer.append(notesInput, addNoteButton);
  notesSection.append(notesHeader, notesHistory, notesComposer);

  article.append(topRow, meta, notesSection);
  return article;
}

function addDailyProjectItem(task, { title = "", taskDate = "", notes = "" }) {
  const user = ensureCurrentUser("add a daily project task");
  if (!user) return;
  const cleanTitle = String(title || "").trim();
  const cleanNotes = String(notes || "").trim();
  if (!cleanTitle) return;

  const now = new Date().toISOString();
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  task.dailyChecklist.push({
    id: crypto.randomUUID(),
    title: cleanTitle,
    taskDate,
    status: "open",
    notes: cleanNotes,
    createdAt: now,
    updatedAt: now,
    completedAt: ""
  });
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  recordUpdate(task, `Daily task added: ${cleanTitle}`);
  saveState();
  render();
}

function updateDailyProjectItem(task, itemId, field, value) {
  const user = ensureCurrentUser("update a daily project task");
  if (!user) return;
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  const item = task.dailyChecklist.find(entry => entry.id === itemId);
  if (!item) return;

  const normalizedValue = typeof value === "string" ? value.trim() : value;
  if ((item[field] || "") === (normalizedValue || "")) return;
  if (field === "title" && !normalizedValue) return;

  item[field] = normalizedValue;
  item.updatedAt = new Date().toISOString();
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  const summary = field === "taskDate"
    ? `Daily task date updated: ${item.title}`
    : `Daily task updated: ${item.title}`;
  recordUpdate(task, summary);
  saveState();
  render();
}

function addDailyProjectNote(task, itemId, textarea) {
  const user = ensureCurrentUser("add a daily project note");
  if (!user) return;
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  const item = task.dailyChecklist.find(entry => entry.id === itemId);
  if (!item) return;

  const text = String(textarea?.value || "").trim();
  if (!text) return;

  item.noteEntries = normalizeDailyProjectNoteEntries(item.noteEntries, item.notes, item.updatedAt || item.createdAt || "");
  item.noteEntries.unshift({
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
    createdByEmail: user.email,
    createdByName: user.name
  });
  item.notes = "";
  item.updatedAt = new Date().toISOString();
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  recordUpdate(task, `Daily task note added: ${item.title}`);
  saveState();
  render();
}

function toggleDailyProjectItem(task, itemId, completed) {
  const user = ensureCurrentUser(completed ? "complete a daily project task" : "reopen a daily project task");
  if (!user) return;
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  const item = task.dailyChecklist.find(entry => entry.id === itemId);
  if (!item) return;

  item.status = completed ? "done" : "open";
  item.updatedAt = new Date().toISOString();
  item.completedAt = completed ? item.updatedAt : "";
  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist);
  recordUpdate(task, completed ? `Daily task completed: ${item.title}` : `Daily task reopened: ${item.title}`);
  saveState();
  render();
}

function deleteDailyProjectItem(task, itemId) {
  const user = ensureCurrentUser("delete a daily project task");
  if (!user) return;
  const item = normalizeDailyChecklist(task.dailyChecklist).find(entry => entry.id === itemId);
  if (!item) return;
  if (!confirm(`Delete daily task "${item.title}"?`)) return;

  task.dailyChecklist = normalizeDailyChecklist(task.dailyChecklist).filter(entry => entry.id !== itemId);
  recordUpdate(task, `Daily task deleted: ${item.title}`);
  saveState();
  render();
}

function createInlineCommentBox(task) {
  const wrapper = document.createElement("div");
  wrapper.className = "task-comment-box";

  const headingRow = document.createElement("div");
  headingRow.className = "task-comment-header";

  const heading = document.createElement("div");
  heading.className = "task-comment-history-label";
  heading.textContent = "Previous entries";

  const popoutButton = document.createElement("button");
  popoutButton.type = "button";
  popoutButton.className = "ghost task-comment-popout-button";
  popoutButton.textContent = "Open comments";
  popoutButton.addEventListener("click", () => openCommentHistoryDialog(task.id));
  headingRow.append(heading, popoutButton);

  const commentHistory = document.createElement("div");
  commentHistory.className = "task-comment-history";
  if (Array.isArray(task.comments) && task.comments.length) {
    task.comments.slice().reverse().forEach(comment => {
      commentHistory.appendChild(createCommentHistoryItem(task, comment));
    });
  } else {
    const empty = document.createElement("p");
    empty.className = "latest-comment";
    empty.textContent = "No comments yet.";
    commentHistory.appendChild(empty);
  }

  const textarea = document.createElement("textarea");
  textarea.className = "task-comment-entry";
  textarea.rows = 2;
  textarea.placeholder = "Add comment here";

  const actions = document.createElement("div");
  actions.className = "task-comment-actions";

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "ghost";
  addButton.textContent = "Add comment";
  addButton.addEventListener("click", () => addInlineTaskComment(task, textarea));

  actions.appendChild(addButton);
  wrapper.append(headingRow, commentHistory, textarea, actions);
  return wrapper;
}

function createCommentHistoryItem(task, comment) {
  const item = document.createElement("article");
  item.className = "task-comment-history-item";
  item.appendChild(createCommentHistoryContent(comment));

  const actions = document.createElement("div");
  actions.className = "task-comment-item-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "ghost";
  editButton.textContent = "Edit";
  editButton.addEventListener("click", () => startInlineCommentEdit(task.id, comment.id, item));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "ghost";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteSavedComment(task.id, comment.id));

  actions.append(editButton, deleteButton);
  item.appendChild(actions);
  return item;
}

function openCommentHistoryDialog(taskId) {
  const task = state.tasks.find(entry => entry.id === taskId);
  if (!task || !commentHistoryDialog || !commentHistoryTitle || !commentHistoryList) return;

  commentHistoryDialog.dataset.taskId = task.id;
  commentHistoryTitle.textContent = `${task.title || "Task"} Comments`;
  commentHistoryList.innerHTML = "";

  if (Array.isArray(task.comments) && task.comments.length) {
    task.comments.slice().reverse().forEach(comment => {
      commentHistoryList.appendChild(createCommentHistoryItem(task, comment));
    });
  } else {
    const empty = document.createElement("p");
    empty.className = "latest-comment";
    empty.textContent = "No comments yet.";
    commentHistoryList.appendChild(empty);
  }

  commentHistoryDialog.showModal();
}

function addInlineTaskComment(task, textarea) {
  const user = ensureCurrentUser("add a task comment");
  if (!user) return;

  const text = textarea.value.trim();
  if (!text) return;

  if (!Array.isArray(task.comments)) task.comments = [];
  task.comments.push({
    id: crypto.randomUUID(),
    authorEmail: user.email,
    authorName: user.name,
    createdAt: new Date().toISOString(),
    text
  });
  recordUpdate(task, "Comment added");
  saveState();
  render();
}

function createCommentHistoryContent(comment) {
  const wrapper = document.createElement("div");
  wrapper.className = "task-comment-history-meta";
  wrapper.innerHTML = `
    <strong>${escapeHtml(comment.authorName || "Unknown user")}</strong>
    <span>${escapeHtml(formatDateTime(comment.createdAt))}</span>
    ${comment.updatedAt ? `<span class="comment-updated">Edited ${escapeHtml(formatDateTime(comment.updatedAt))}${comment.updatedByName ? ` by ${escapeHtml(comment.updatedByName)}` : ""}</span>` : ""}
  `;

  const body = document.createElement("p");
  body.textContent = comment.text || "";

  const content = document.createElement("div");
  content.className = "task-comment-history-content";
  content.append(wrapper, body);
  return content;
}

function startInlineCommentEdit(taskId, commentId, container) {
  const task = state.tasks.find(entry => entry.id === taskId);
  const comment = task?.comments?.find(entry => entry.id === commentId);
  if (!task || !comment || !container) return;

  const editBox = document.createElement("div");
  editBox.className = "task-comment-edit-box";

  const textarea = document.createElement("textarea");
  textarea.value = comment.text || "";
  textarea.rows = 6;

  const actions = document.createElement("div");
  actions.className = "task-comment-item-actions";

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.textContent = "Save";
  saveButton.addEventListener("click", () => saveEditedComment(taskId, commentId, textarea.value));

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "ghost";
  cancelButton.textContent = "Cancel";
  cancelButton.addEventListener("click", () => refreshCommentViews(taskId));

  actions.append(cancelButton, saveButton);
  editBox.append(textarea, actions);

  container.innerHTML = "";
  container.appendChild(editBox);
  textarea.focus();
  textarea.setSelectionRange(textarea.value.length, textarea.value.length);
}

function saveEditedComment(taskId, commentId, nextText) {
  const user = ensureCurrentUser("edit a saved comment");
  if (!user) return;

  const task = state.tasks.find(entry => entry.id === taskId);
  const comment = task?.comments?.find(entry => entry.id === commentId);
  if (!task || !comment) return;

  const trimmed = String(nextText || "").trim();
  if (!trimmed) return;
  if (trimmed === String(comment.text || "").trim()) {
    refreshCommentViews(taskId);
    return;
  }

  comment.text = trimmed;
  comment.updatedAt = new Date().toISOString();
  comment.updatedByEmail = user.email;
  comment.updatedByName = user.name;
  recordUpdate(task, "Comment edited");
  saveState();
  refreshCommentViews(taskId);
}

function deleteSavedComment(taskId, commentId) {
  const user = ensureCurrentUser("delete a saved comment");
  if (!user) return;

  const task = state.tasks.find(entry => entry.id === taskId);
  const comment = task?.comments?.find(entry => entry.id === commentId);
  if (!task || !comment) return;
  if (!confirm("Delete this saved comment?")) return;

  task.comments = task.comments.filter(entry => entry.id !== commentId);
  recordUpdate(task, "Comment deleted");
  saveState();
  refreshCommentViews(taskId);
}

function refreshCommentViews(taskId) {
  const task = state.tasks.find(entry => entry.id === taskId);
  render();

  if (taskDialog?.open && fields.id?.value === taskId && task) {
    renderTaskComments(task);
  }

  if (commentHistoryDialog?.open && commentHistoryDialog.dataset.taskId === taskId && task) {
    openCommentHistoryDialog(taskId);
  }
}

function createMedicationSummary(task) {
  task.medications = normalizeMedicationEntries(task.medications);
  const medications = task.medications.filter(entry => entry.name || entry.dosage || entry.refillDate);
  const nextRefillDate = medications
    .map(entry => entry.refillDate)
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b))[0];
  const urgentAlerts = medications
    .map(entry => ({ entry, alert: getMedicationRefillAlert(entry) }))
    .filter(item => item.alert);

  const section = document.createElement("section");
  section.className = "medication-summary-section";

  const header = document.createElement("div");
  header.className = "medication-grid-header";

  const title = document.createElement("strong");
  title.textContent = "Medication list";

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.className = "ghost";
  openButton.textContent = "Update medication list";
  openButton.addEventListener("click", () => openMedicationDialog(task.id));

  header.append(title, openButton);

  const summary = document.createElement("div");
  summary.className = "medication-summary-metrics";
  summary.innerHTML = `
    <article>
      <strong>${medications.length}</strong>
      <span>active medication${medications.length === 1 ? "" : "s"}</span>
    </article>
    <article class="${urgentAlerts[0]?.alert?.level === "red" ? "medication-alert-red" : urgentAlerts[0]?.alert?.level === "yellow" ? "medication-alert-yellow" : ""}">
      <strong>${escapeHtml(nextRefillDate ? formatShortDate(nextRefillDate) : "None set")}</strong>
      <span>${escapeHtml(urgentAlerts[0]?.alert?.label || "next refill date")}</span>
    </article>
  `;

  section.append(header, summary);
  return section;
}

function createMedicationGrid(task) {
  task.medications = normalizeMedicationEntries(task.medications);
  const section = document.createElement("section");
  section.className = "medication-grid-section medication-grid-dialog";

  const header = document.createElement("div");
  header.className = "medication-grid-header";

  const title = document.createElement("strong");
  title.textContent = "Medication list editor";

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "ghost";
  addButton.textContent = "Add medication";
  addButton.addEventListener("click", () => {
    task.medications.push(normalizeMedicationEntry());
    recordUpdate(task, "Medication row added");
    saveState();
    renderMedicationDialog(task);
    render();
  });

  header.append(title, addButton);

  const grid = document.createElement("div");
  grid.className = "medication-grid";
  grid.innerHTML = `
    <span class="medication-grid-label">Medication name</span>
    <span class="medication-grid-label">Dosage</span>
    <span class="medication-grid-label">Pills prescribed</span>
    <span class="medication-grid-label">Refill date</span>
    <span class="medication-grid-label">Action</span>
  `;

  task.medications.forEach(entry => {
    const refillAlert = getMedicationRefillAlert(entry);
    const rowClass = refillAlert ? `medication-row-${refillAlert.level}` : "";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Medication name";
    nameInput.value = entry.name || "";
    nameInput.className = rowClass;
    nameInput.addEventListener("change", () => updateMedicationEntry(task, entry.id, "name", nameInput.value));

    const dosageInput = document.createElement("input");
    dosageInput.type = "text";
    dosageInput.placeholder = "Dosage";
    dosageInput.value = entry.dosage || "";
    dosageInput.className = rowClass;
    dosageInput.addEventListener("change", () => updateMedicationEntry(task, entry.id, "dosage", dosageInput.value));

    const pillsInput = document.createElement("input");
    pillsInput.type = "number";
    pillsInput.min = "1";
    pillsInput.step = "1";
    pillsInput.placeholder = "30";
    pillsInput.value = normalizeMedicationSupply(entry.pillsPrescribed);
    pillsInput.className = rowClass;
    pillsInput.addEventListener("change", () => updateMedicationEntry(task, entry.id, "pillsPrescribed", normalizeMedicationSupply(pillsInput.value)));

    const refillInput = document.createElement("input");
    refillInput.type = "date";
    refillInput.value = entry.refillDate || "";
    refillInput.className = rowClass;
    refillInput.title = refillAlert?.label || "";
    refillInput.addEventListener("change", () => updateMedicationEntry(task, entry.id, "refillDate", refillInput.value));

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = `ghost medication-remove-button ${rowClass}`.trim();
    removeButton.textContent = "Remove";
    removeButton.title = refillAlert?.label || "";
    removeButton.addEventListener("click", () => {
      task.medications = task.medications.filter(item => item.id !== entry.id);
      recordUpdate(task, "Medication row removed");
      saveState();
      if (!task.medications.length) {
        task.medications = [normalizeMedicationEntry()];
      }
      renderMedicationDialog(task);
      render();
    });

    grid.append(nameInput, dosageInput, pillsInput, refillInput, removeButton);
  });

  section.append(header, grid);
  return section;
}

function openMedicationDialog(taskId) {
  const task = state.tasks.find(item => item.id === taskId);
  if (!task || !isMedicationGridTask(task)) return;
  activeMedicationTaskId = task.id;
  renderMedicationDialog(task);
  if (typeof medicationDialog.showModal === "function") medicationDialog.showModal();
}

function closeMedicationDialog() {
  activeMedicationTaskId = "";
  medicationDialog.close();
}

function renderMedicationDialog(task) {
  medicationDialogBody.innerHTML = "";
  medicationDialogBody.appendChild(createMedicationGrid(task));
}

function updateMedicationEntry(task, entryId, field, value) {
  task.medications = normalizeMedicationEntries(task.medications);
  const entry = task.medications.find(item => item.id === entryId);
  if (!entry) return;

  const before = entry[field] || "";
  const after = typeof value === "string" ? value.trim() : value;
  if (before === after) return;

  entry[field] = after;
  recordUpdate(task, "Medication list updated");
  saveState();
  if (activeMedicationTaskId === task.id) renderMedicationDialog(task);
  render();
}

function formatShortDate(value) {
  if (!value) return "";
  return new Date(`${value}T00:00:00`).toLocaleDateString([], {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function getCategories() {
  const categories = new Set(baseCategories);
  state.tasks.forEach(task => {
    if (task.category) categories.add(task.category);
  });
  return [...categories].sort((a, b) => categoryRank(a) - categoryRank(b) || a.localeCompare(b));
}

function formatLatestComment(task) {
  const latest = task.comments?.[task.comments.length - 1];
  if (!latest) return "No comments yet.";
  return `Latest: ${latest.authorName} on ${formatDateTime(latest.createdAt)} - ${latest.text}`;
}

function updateProgress() {
  const total = state.tasks.length || 1;
  const done = state.tasks.filter(task => isClosedTask(task)).length;
  const blocked = state.tasks.filter(task => task.status === "Blocked").length;
  const active = state.tasks.length - done;
  const billTotals = calculateBudgetTotals(state.monthlyBudgetFund, state.bills, getCurrentMonthlyCashUsed());
  const billPaidPercent = billTotals.totalBills > 0
    ? Math.round((billTotals.paidBills / billTotals.totalBills) * 100)
    : 100;
  const billRemainingPercent = Math.max(0, 100 - billPaidPercent);
  document.querySelector("#completeCount").textContent = done;
  document.querySelector("#activeCount").textContent = active;
  document.querySelector("#blockedCount").textContent = blocked;
  document.querySelector("#billPaidPercent").textContent = `${billPaidPercent}% paid`;
  document.querySelector("#billRemainingPercent").textContent = `${billRemainingPercent}% remaining`;
  document.querySelector("#progressFill").style.width = `${billPaidPercent}%`;
}

function openTask(id) {
  if (!ensureCurrentUser("open a task for editing")) return;
  const task = state.tasks.find(item => item.id === id) || {
    id: crypto.randomUUID(),
    title: "",
    category: "N/A",
    owner: "",
    status: "Not started",
    priority: "Medium",
    due: "",
    percent: 0,
    completedAt: "",
    next: "",
    notes: "",
    comments: []
  };
  populateCategories();
  fields.id.value = task.id;
  fields.title.value = task.title;
  fields.category.value = task.category || "N/A";
  fields.owner.value = task.owner;
  fields.status.value = task.status;
  fields.priority.value = task.priority;
  fields.due.value = task.due;
  fields.percent.value = normalizePercent(task.percent);
  fields.next.value = task.next;
  fields.tag.value = task.tag || "";
  fields.tagTone.value = task.tagTone || "";
  fields.notes.value = task.notes;
  fields.comment.value = "";
  updateTaskLabelControls();
  renderTaskComments(task);
  document.querySelector("#deleteTaskBtn").hidden = !state.tasks.some(item => item.id === task.id);
  taskDialog.showModal();
}

function renderTaskComments(task) {
  fields.comments.innerHTML = "";
  if (!task.comments?.length) {
    fields.comments.textContent = "No comments yet.";
    return;
  }
  task.comments.slice().reverse().forEach(comment => {
    const item = createCommentHistoryItem(task, comment);
    item.classList.add("comment-item");
    fields.comments.appendChild(item);
  });
}

function closeDialog() {
  taskDialog.close();
  taskForm.reset();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function getAllowedUserByEmail(email) {
  return allowedUsers.find(user => user.email === email) || null;
}

function canEditTaskLabels() {
  return state.currentUser === DERIC_EMAIL && dericPinValidatedForSession;
}

function canAccessMomMedicationRefill() {
  return activeClientId === "admin" && isClientAccessValidated("admin");
}

async function moveMomMedicationToAdmin() {
  const hasAdminPlan = () => Boolean(state.momMedicationRefill?.updatedAt)
    || Boolean(state.momMedicationRefill?.medications?.length);
  if (activeClientId !== "admin" || hasAdminPlan()) return;
  let source = null;
  let remoteAvailable = !supabaseEnabled;
  if (supabaseEnabled) {
    try {
      const patrickRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, PATRICK_SUPABASE_STATE_ID);
      const snapshot = await supabaseClient.getDoc(patrickRef);
      if (activeClientId !== "admin") return;
      remoteAvailable = true;
      if (snapshot.exists()) {
        const patrickState = await hydrateFirebaseArchivedState(snapshot.data(), PATRICK_SUPABASE_STATE_ID);
        source = patrickState?.momMedicationRefill || null;
      }
    } catch (error) {
      console.warn("Could not load Patrick's existing medication plan for transfer.", error);
    }
  }
  if (!source) {
    try {
      source = JSON.parse(localStorage.getItem(PATRICK_STORAGE_KEY) || "null")?.momMedicationRefill || null;
    } catch { /* A damaged local cache cannot replace the shared plan. */ }
  }
  if (activeClientId !== "admin" || hasAdminPlan()) return;
  if (!source && !remoteAvailable) return;
  state.momMedicationRefill = normalizeMomMedicationRefill(source, !source);
  saveState();
  renderMomMedicationRefill();
}

function currentUser() {
  // Regular client edits remain available to the account selected in the collaboration menu.
  return getAllowedUserByEmail(state.currentUser);
}

function setCurrentUserEmail(email, { save = true, renderView = true } = {}) {
  state.currentUser = email;
  userSelect.value = email;
  // Account selection is device-local; logging in must not save bill data.
  if (save && getStorageKey()) localStorage.setItem(getStorageKey(), JSON.stringify(state));
  if (renderView) render();
}

function accountSelectionMessage(actionText = "make updates") {
  return `Select an account before you ${actionText}.`;
}

function updateClientGatePinVisibility() {
  const needsPin = clientNeedsAccessPin(clientGateSelect.value) && !isClientAccessValidated(clientGateSelect.value);
  clientGatePinWrap.hidden = !needsPin;
  if (!needsPin) clientGatePin.value = "";
}

function topClientSelectionNeedsAccessPin() {
  return Boolean(topClientSelect
    && clientNeedsAccessPin(topClientSelect.value)
    && topClientSelect.value !== activeClientId);
}

function updateTopClientPinVisibility() {
  if (!topClientPin) return;
  const needsPin = topClientSelectionNeedsAccessPin();
  if (topClientPinWrapInline) topClientPinWrapInline.hidden = !needsPin;
  topClientPin.hidden = !needsPin;
  if (!needsPin) topClientPin.value = "";
}

function openClientGateDialog() {
  clientGateDialog.hidden = false;
  if (typeof clientGateDialog.showModal === "function" && !clientGateDialog.open) {
    clientGateDialog.showModal();
  } else {
    clientGateDialog.setAttribute("open", "open");
    clientGateDialog.style.display = "block";
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeClientGateDialog() {
  if (clientGateDialog.open && typeof clientGateDialog.close === "function") {
    clientGateDialog.close();
  }
  clientGateDialog.removeAttribute("open");
  clientGateDialog.hidden = true;
  clientGateDialog.style.display = "none";
}

function showClientGate(message = "Choose which client dashboard to open.") {
  clientGateMessage.textContent = message;
  clientGateError.hidden = true;
  clientGateError.textContent = "";
  clientGateSelect.value = activeClientId || "";
  clientGatePin.value = "";
  updateClientGatePinVisibility();
  openClientGateDialog();
}

function updateAccountGatePinVisibility() {
  const needsPin = accountGateSelect.value === DERIC_EMAIL;
  accountGatePinWrap.hidden = !needsPin;
  if (!needsPin) accountGatePin.value = "";
}

function openAccountGateDialog() {
  accountGateDialog.hidden = false;
  if (typeof accountGateDialog.showModal === "function" && !accountGateDialog.open) {
    accountGateDialog.showModal();
  } else {
    accountGateDialog.setAttribute("open", "open");
    accountGateDialog.style.display = "block";
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeAccountGateDialog() {
  if (accountGateDialog.open && typeof accountGateDialog.close === "function") {
    accountGateDialog.close();
  }
  accountGateDialog.removeAttribute("open");
  accountGateDialog.hidden = true;
  accountGateDialog.style.display = "none";
}

function showAccountGate(message = "Choose the account that will be used for updates in this session.", selectedEmail = state.currentUser || "") {
  accountGateMessage.textContent = message;
  accountGateError.hidden = true;
  accountGateError.textContent = "";
  accountGateSelect.value = selectedEmail;
  accountGatePin.value = "";
  updateAccountGatePinVisibility();
  openAccountGateDialog();
}

function submitAccountGate() {
  const selectedEmail = accountGateSelect.value;
  const pin = accountGatePin.value.trim();
  completeAccountSelection(selectedEmail, pin);
}

function completeAccountSelection(email, pin = "") {
  const user = getAllowedUserByEmail(email);
  if (!user) {
    accountGateError.textContent = "Select an account to continue.";
    accountGateError.hidden = false;
    return false;
  }

  if (user.email === DERIC_EMAIL) {
    if (pin !== DERIC_PIN) {
      accountGateError.textContent = "The PIN for Deric's account is incorrect.";
      accountGateError.hidden = false;
      return false;
    }
    dericPinValidatedForSession = true;
  }

  if (user.email !== DERIC_EMAIL) dericPinValidatedForSession = false;

  closeAccountGateDialog();
  setCurrentUserEmail(user.email, { save: true, renderView: true });
  return true;
}

function handleAccountGateSelection() {
  const selectedEmail = accountGateSelect.value;
  accountGateError.hidden = true;
  accountGateError.textContent = "";
  updateAccountGatePinVisibility();

  if (!selectedEmail) return;
  if (selectedEmail === DERIC_EMAIL) {
    accountGatePin.focus();
    return;
  }

  completeAccountSelection(selectedEmail, "");
}

function maybeSubmitDericPin() {
  if (accountGateSelect.value !== DERIC_EMAIL) return;
  const pin = accountGatePin.value.trim();
  if (pin.length < DERIC_PIN.length) return;
  completeAccountSelection(DERIC_EMAIL, pin);
}

function handleDericPinKeyboardSubmit(event) {
  if (event.key !== "Enter" && event.key !== "Go" && event.key !== "Done") return;
  event.preventDefault();
  const pin = accountGatePin.value.trim();
  if (!pin) return;
  completeAccountSelection(DERIC_EMAIL, pin);
}

function handleDericPinCommit() {
  if (accountGateSelect.value !== DERIC_EMAIL) return;
  const pin = accountGatePin.value.trim();
  if (!pin) return;
  if (pin.length < DERIC_PIN.length) return;
  completeAccountSelection(DERIC_EMAIL, pin);
}

function ensureCurrentUser(actionText = "make updates") {
  const user = currentUser();
  if (user) return user;
  showAccountGate(accountSelectionMessage(actionText));
  return null;
}

function requestUserSwitch(email) {
  if (!email) {
    state.currentUser = "";
    saveState();
    render();
    showAccountGate("Select an account before continuing.");
    return;
  }

  if (email === DERIC_EMAIL && !dericPinValidatedForSession) {
    // Native prompts are more reliable than <dialog> for a select change on iOS.
    // This keeps the account selector usable and avoids a hidden modal trapping it.
    const pin = window.prompt("Enter Deric's PIN to use Deric's account:", "");
    if (pin !== DERIC_PIN) {
      userSelect.value = "";
      if (pin !== null) window.alert("The PIN for Deric's account is incorrect.");
      return;
    }
    dericPinValidatedForSession = true;
    setCurrentUserEmail(DERIC_EMAIL, { save: true, renderView: true });
    return;
  }

  if (email !== DERIC_EMAIL) dericPinValidatedForSession = false;
  setCurrentUserEmail(email, { save: true, renderView: true });
}

async function switchClient(clientId, pin = "") {
  const nextClient = clientConfigs[clientId];
  if (!nextClient) {
    clientGateError.textContent = "Select a client to continue.";
    clientGateError.hidden = false;
    return false;
  }

  const requiredPin = clientAccessPin(nextClient.id);
  if (nextClient.requiresAccessPin && !isClientAccessValidated(nextClient.id) && pin !== requiredPin) {
    clientGateError.textContent = `The access code for ${clientAccessLabel(nextClient.id)} is incorrect.`;
    clientGateError.hidden = false;
    return false;
  }

  if (nextClient.requiresAccessPin) {
    validatedProtectedClientIds.add(nextClient.id);
  }

  if (supabaseEnabled && !applyingRemoteState && pendingLocalSharedSaveAt) {
    window.clearTimeout(supabaseSaveTimer);
    saveSharedStateNow().catch(error => console.warn("Could not finish the prior client save before switching.", error));
  }

  stopSharedStateSync();

  activeClientId = nextClient.id;
  mobileAdminHourlyRefreshAt = 0;
  if (nextClient.id !== "admin") window.closeHospitalBillTracker?.();
  if (nextClient.id !== "admin") window.closeInsurancePlans?.();
  remoteUpdatedAt = readCachedRemoteUpdatedAt();
  state = loadState();
  pendingLocalSharedSaveAt = localStorage.getItem(`${getStorageKey()}:pending-save`) || "";
  loadBudgetMonth(defaultBillMonth(), { syncSnapshot: false });
  patrickWatchState = loadPatrickWatchState();
  taskViewMode = loadTaskViewMode();
  updateTopClientPinVisibility();

  closeClientGateDialog();
  updateSyncStatus();
  render();
  loadConfiguredJsonBackupForActiveClient().catch(error => console.warn("Backup initialization did not complete.", error));
  if (supabaseEnabled) {
    forceCurrentBillMonthOnNextRemoteApply = true;
    supabaseStatus = `Connecting to Firebase Firestore shared storage for ${nextClient.shortName}`;
    updateDataStoreStatus();
    subscribeToSharedState()
      .then(() => moveMomMedicationToAdmin())
      .catch(error => console.warn("Firebase listener or medication transfer did not start.", error));
  } else if (nextClient.id === "admin") {
    moveMomMedicationToAdmin().catch(error => console.warn("Medication transfer did not complete.", error));
  }
  if (nextClient.id === "admin") checkHourlyMobileAdminRefresh();
  return true;
}

function handleTopClientSelection() {
  if (!topClientSelect) return;
  const selectedClientId = topClientSelect.value;
  updateTopClientPinVisibility();
  if (!selectedClientId) return;
  if (topClientSelectionNeedsAccessPin()) {
    if (topClientPin) topClientPin.focus();
    return;
  }
  switchClient(selectedClientId, "");
}

function maybeSubmitTopClientPin() {
  if (!topClientSelect || !topClientPin) return;
  if (!clientNeedsAccessPin(topClientSelect.value)) return;
  const pin = topClientPin.value.trim();
  if (pin.length < clientAccessPin(topClientSelect.value).length) return;
  switchClient(topClientSelect.value, pin);
}

function handleTopClientPinKeyboardSubmit(event) {
  if (!topClientSelect || !topClientPin) return;
  if (!clientNeedsAccessPin(topClientSelect.value)) return;
  if (event.key !== "Enter" && event.key !== "Go" && event.key !== "Done") return;
  event.preventDefault();
  const pin = topClientPin.value.trim();
  if (!pin) return;
  switchClient(topClientSelect.value, pin);
}

function handleTopClientPinCommit() {
  if (!topClientSelect || !topClientPin) return;
  if (!clientNeedsAccessPin(topClientSelect.value)) return;
  const pin = topClientPin.value.trim();
  if (!pin || pin.length < clientAccessPin(topClientSelect.value).length) return;
  switchClient(topClientSelect.value, pin);
}

function handleClientGateSelection() {
  const selectedClientId = clientGateSelect.value;
  clientGateError.hidden = true;
  clientGateError.textContent = "";
  updateClientGatePinVisibility();

  if (!selectedClientId) return;
  if (clientNeedsAccessPin(selectedClientId) && !isClientAccessValidated(selectedClientId)) {
    clientGatePin.focus();
    return;
  }

  switchClient(selectedClientId, "");
}

function maybeSubmitTheodoreClientPin() {
  if (!clientNeedsAccessPin(clientGateSelect.value)) return;
  const pin = clientGatePin.value.trim();
  if (pin.length < clientAccessPin(clientGateSelect.value).length) return;
  switchClient(clientGateSelect.value, pin);
}

function handleTheodoreClientPinKeyboardSubmit(event) {
  if (!clientNeedsAccessPin(clientGateSelect.value)) return;
  if (event.key !== "Enter" && event.key !== "Go" && event.key !== "Done") return;
  event.preventDefault();
  const pin = clientGatePin.value.trim();
  if (!pin) return;
  switchClient(clientGateSelect.value, pin);
}

function handleTheodoreClientPinCommit() {
  if (!clientNeedsAccessPin(clientGateSelect.value)) return;
  const pin = clientGatePin.value.trim();
  if (!pin || pin.length < clientAccessPin(clientGateSelect.value).length) return;
  switchClient(clientGateSelect.value, pin);
}

function updateTaskLabelControls() {
  const canEdit = canEditTaskLabels();
  if (taskLabelAdminRow) taskLabelAdminRow.hidden = !canEdit;
  if (fields.tag) fields.tag.disabled = !canEdit;
  if (fields.tagTone) fields.tagTone.disabled = !canEdit;
}

function insertEmojiIntoField(targetId, emoji) {
  const field = document.getElementById(targetId);
  if (!field) return;

  const start = field.selectionStart ?? field.value.length;
  const end = field.selectionEnd ?? field.value.length;
  const prefix = field.value.slice(0, start);
  const suffix = field.value.slice(end);
  const spacerBefore = prefix && !/\s$/.test(prefix) ? " " : "";
  const spacerAfter = suffix && !/^\s/.test(suffix) ? " " : "";
  const nextValue = `${prefix}${spacerBefore}${emoji}${spacerAfter}${suffix}`;

  field.value = nextValue;
  const cursor = (prefix + spacerBefore + emoji).length;
  field.focus();
  field.setSelectionRange(cursor, cursor);
}

function summarizeLines(changes, fallback) {
  return changes.filter(Boolean).join("; ") || fallback;
}

function truncateText(value, maxLength = 90) {
  const text = String(value || "").trim().replace(/\s+/g, " ");
  if (!text) return "";
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}...` : text;
}

function historyTitleFor(type, label) {
  const cleanLabel = label || "Untitled";
  const mapping = {
    task: cleanLabel,
    runningNote: `Running note: ${cleanLabel}`,
    bill: `Monthly bill: ${cleanLabel}`,
    lifeAdmin: `Patrick To-Do Note: ${cleanLabel}`,
    document: `PDF document: ${cleanLabel}`
  };
  return mapping[type] || cleanLabel;
}

function historyTypeLabel(type = "task") {
  const mapping = {
    task: "Task",
    runningNote: "Running Note",
    bill: "Bill",
    lifeAdmin: "To-Do Note",
    document: "PDF"
  };
  return mapping[type] || "Change";
}

function historyTypeClass(type = "task") {
  const mapping = {
    task: "task",
    runningNote: "running-note",
    bill: "bill",
    lifeAdmin: "todo-note",
    document: "pdf"
  };
  return mapping[type] || "change";
}

function isPatrickEntryClosed(entry) {
  return Boolean(patrickWatchState.closedEntries?.[entry.id]);
}

function isPatrickEntryReviewed(entry) {
  return Boolean(patrickWatchState.reviewedEntries?.[entry.id]) || isPatrickEntryClosed(entry);
}

function markPatrickEntriesReviewed(entries) {
  if (!entries.length) return;
  entries.forEach(entry => {
    patrickWatchState.reviewedEntries[entry.id] = new Date().toISOString();
  });
  const latestReviewed = entries
    .map(entry => entry.createdAt || "")
    .filter(Boolean)
    .sort((a, b) => b.localeCompare(a))[0];
  patrickWatchState.lastReviewedAt = latestReviewed || new Date().toISOString();
  savePatrickWatchState(patrickWatchState);
}

function closePatrickEntries(entries) {
  if (!entries.length) return;
  markPatrickEntriesReviewed(entries);
  entries.forEach(entry => {
    patrickWatchState.closedEntries[entry.id] = new Date().toISOString();
  });
  savePatrickWatchState(patrickWatchState);
}

function reopenPatrickEntry(entryId) {
  delete patrickWatchState.closedEntries[entryId];
  savePatrickWatchState(patrickWatchState);
}

function percentFromBillStatus(status) {
  if (status === "Paid") return 100;
  if (status === "Scheduled") return 60;
  if (status === "Deferred") return 40;
  return 0;
}

function percentFromLifeAdminStatus(status) {
  if (status === "Done") return 100;
  if (status === "In progress") return 50;
  return 0;
}

function recordHistoryEntry({
  itemType = "task",
  itemId = "",
  title = "Tracker item",
  summary = "Updated",
  status = "N/A",
  percent = 0,
  taskId = ""
}) {
  const user = currentUser();
  if (!user) return;
  state.history.unshift({
    id: crypto.randomUUID(),
    itemType,
    itemId,
    taskId,
    taskTitle: title,
    userEmail: user.email,
    userName: user.name,
    createdAt: new Date().toISOString(),
    summary,
    percent: normalizePercent(percent),
    status
  });
  state.history = state.history.slice(0, 500);
}

function buildChangeSummary(before, after, commentText) {
  const changes = [];
  if (!before) changes.push("Task created");
  else {
    if (before.status !== after.status) changes.push(`Status changed from ${before.status} to ${after.status}`);
    if (normalizePercent(before.percent) !== normalizePercent(after.percent)) {
      changes.push(`Percent complete changed from ${normalizePercent(before.percent)}% to ${normalizePercent(after.percent)}%`);
    }
    if (before.next !== after.next) changes.push("Next step updated");
    if (before.notes !== after.notes) changes.push("Notes updated");
    if (before.owner !== after.owner) changes.push("Owner updated");
    if (before.due !== after.due) changes.push("Due date updated");
    if ((before.tag || "") !== (after.tag || "") || (before.tagTone || "") !== (after.tagTone || "")) {
      changes.push("Task label updated");
    }
  }
  if (commentText) changes.push("Comment added");
  return changes.join("; ") || "Task saved";
}

function recordUpdate(task, summary, overrides = {}) {
  recordHistoryEntry({
    itemType: "task",
    itemId: task.id,
    taskId: task.id,
    title: task.title,
    summary,
    percent: Object.prototype.hasOwnProperty.call(overrides, "percent") ? overrides.percent : task.percent,
    status: overrides.status || task.status
  });
}

function formatDateTime(value) {
  if (!value) return "";
  return new Date(value).toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function renderHistory() {
  const historyList = document.querySelector("#historyList");
  historyList.innerHTML = "";
  if (!state.history.length) {
    historyList.textContent = "No updates recorded yet.";
    return;
  }
  state.history.forEach(entry => {
    const itemType = entry.itemType || "task";
    const item = document.createElement("article");
    item.className = "history-item";
    item.innerHTML = `
      <div class="history-entry-headline">
        <span class="history-type-badge history-type-${escapeHtml(historyTypeClass(itemType))}">${escapeHtml(historyTypeLabel(itemType))}</span>
        <span class="history-user-badge">${escapeHtml(entry.userName || "Unknown user")}</span>
        <strong>${escapeHtml(entry.taskTitle)}</strong>
      </div>
      <span>${escapeHtml(entry.userName)} &lt;${escapeHtml(entry.userEmail)}&gt; - ${escapeHtml(formatDateTime(entry.createdAt))}</span>
      <p>${escapeHtml(entry.summary)}. Status: ${escapeHtml(entry.status)}. Complete: ${normalizePercent(entry.percent)}%.</p>
    `;
    historyList.appendChild(item);
  });
}

function renderUrgencyReport() {
  const report = document.querySelector("#urgencyReport");
  const urgentTasks = getUrgentTasks();
  const jobTasks = urgentTasks.filter(isJobTask);
  const otherTasks = urgentTasks.filter(task => !isJobTask(task));

  const completed = urgentTasks.filter(task => task.status === "Done").length;
  const blocked = urgentTasks.filter(task => task.status === "Blocked").length;
  const average = urgentTasks.length
    ? Math.round(urgentTasks.reduce((sum, task) => sum + normalizePercent(task.percent), 0) / urgentTasks.length)
    : 0;

  report.innerHTML = `
    <section class="report-summary">
      <p class="report-kicker">Generated ${escapeHtml(formatDateTime(new Date().toISOString()))}</p>
      <p>This report summarizes tasks marked with urgent priority, with emphasis on what is due, who owns the task, current progress, and the next action needed.</p>
      <p><strong>Job focus:</strong> Job and income opportunities are grouped first because restoring income is the highest leverage path for transportation, housing, debt, and daily living stability.</p>
      <p><strong>Daily schedule:</strong> This report is intended to be sent every day at 8:30 AM. Automatic sending now runs from the local project Email folder; this button still opens a prepared email for manual sending.</p>
      <div class="report-metrics">
        <article><strong>${urgentTasks.length}</strong><span>urgent tasks</span></article>
        <article><strong>${jobTasks.length}</strong><span>urgent job tasks</span></article>
        <article><strong>${completed}</strong><span>completed</span></article>
        <article><strong>${blocked}</strong><span>blocked</span></article>
        <article><strong>${average}%</strong><span>average complete</span></article>
      </div>
    </section>
  `;

  if (!urgentTasks.length) {
    const empty = document.createElement("p");
    empty.className = "empty-report";
    empty.textContent = "There are no tasks currently marked Urgent.";
    report.appendChild(empty);
    return;
  }

  if (jobTasks.length) report.appendChild(createReportSection("Job Search and Income Opportunities", jobTasks, true));
  if (otherTasks.length) report.appendChild(createReportSection("Other Urgent Tasks", otherTasks, false));
}

function createReportSection(title, tasks, isJobSection) {
  const section = document.createElement("section");
  section.className = isJobSection ? "report-section report-section-jobs" : "report-section";
  const heading = document.createElement("div");
  heading.className = "report-section-heading";
  heading.innerHTML = `
    <h3>${escapeHtml(title)}</h3>
    <span>${tasks.length} task${tasks.length === 1 ? "" : "s"}</span>
  `;
  section.appendChild(heading);

  const list = document.createElement("div");
  list.className = "report-list";
  tasks.forEach(task => {
    const pastDue = isPastDue(task);
    const item = document.createElement("article");
    item.className = [
      "report-item",
      isJobSection ? "report-job-item" : "",
      pastDue ? "report-item-overdue" : ""
    ].filter(Boolean).join(" ");
    item.innerHTML = `
      <header>
        <h3>${escapeHtml(task.title)}</h3>
        <div class="report-flags">
          ${pastDue ? "<span class=\"overdue-flag\">Red Flag: Past Due</span>" : ""}
          <span class="pill Urgent">Urgent</span>
        </div>
      </header>
      <dl>
        <div><dt>Due</dt><dd class="${pastDue ? "due-past" : ""}">${escapeHtml(dueDateLabel(task))}</dd></div>
        <div><dt>Status</dt><dd>${escapeHtml(task.status || "N/A")}</dd></div>
        <div><dt>Complete</dt><dd>${normalizePercent(task.percent)}%</dd></div>
        <div><dt>Owner</dt><dd>${escapeHtml(task.owner || "No owner")}</dd></div>
        <div><dt>Category</dt><dd>${escapeHtml(task.category || "N/A")}</dd></div>
      </dl>
      <p><strong>What is due:</strong> ${escapeHtml(task.next || "No next step recorded.")}</p>
      <p><strong>Context:</strong> ${escapeHtml(task.notes || "No notes recorded.")}</p>
    `;
    list.appendChild(item);
  });
  section.appendChild(list);
  return section;
}

function renderPatrickChangeReport() {
  const entries = getPatrickHistoryEntriesForDate();
  const closedEntries = entries.filter(entry => entry.status === "Done");
  const uniqueItems = new Set(entries.map(entry => entry.taskId || `${entry.itemType}:${entry.itemId || entry.taskTitle}`)).size;
  const latest = entries[0] || null;

  patrickChangeReport.innerHTML = `
    <section class="report-summary">
      <p class="report-kicker">Generated ${escapeHtml(formatDateTime(new Date().toISOString()))}</p>
      <p>This report is built from Patrick's tracked Firebase Firestore history for today and highlights every captured change plus the items he marked done.</p>
      <p><strong>Daily archive flow:</strong> the local report generator saves the current-day file in the Email folder and rolls older dated files into the Archive folder.</p>
      <div class="report-metrics">
        <article><strong>${entries.length}</strong><span>Patrick changes today</span></article>
        <article><strong>${closedEntries.length}</strong><span>closed today</span></article>
        <article><strong>${uniqueItems}</strong><span>unique items touched</span></article>
        <article><strong>${latest ? escapeHtml(formatDateTime(latest.createdAt)) : "None"}</strong><span>latest update</span></article>
        <article><strong>${escapeHtml(getTodayIsoDate())}</strong><span>report date</span></article>
      </div>
    </section>
  `;

  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-report";
    empty.textContent = "No Patrick changes have been captured for today yet.";
    patrickChangeReport.appendChild(empty);
    return;
  }

  patrickChangeReport.appendChild(createPatrickChangeReportSection("Today's Patrick Changes", entries, false));
  patrickChangeReport.appendChild(createPatrickChangeReportSection("Items Patrick Closed Today", closedEntries, true));
}

function createPatrickChangeReportSection(title, entries, closedOnly) {
  const section = document.createElement("section");
  section.className = "report-section";
  const heading = document.createElement("div");
  heading.className = "report-section-heading";
  heading.innerHTML = `
    <h3>${escapeHtml(title)}</h3>
    <span>${entries.length} item${entries.length === 1 ? "" : "s"}</span>
  `;
  section.appendChild(heading);

  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-report";
    empty.textContent = closedOnly
      ? "Patrick has not closed any tracked items today."
      : "No Patrick changes were captured for this section.";
    section.appendChild(empty);
    return section;
  }

  const list = document.createElement("div");
  list.className = "history-list";
  entries.forEach(entry => {
    const itemType = entry.itemType || "task";
    const item = document.createElement("article");
    item.className = "history-item";
    item.innerHTML = `
      <div class="history-entry-headline">
        <span class="history-type-badge history-type-${escapeHtml(historyTypeClass(itemType))}">${escapeHtml(historyTypeLabel(itemType))}</span>
        <span class="history-user-badge">${escapeHtml(entry.userName || "Unknown user")}</span>
        <strong>${escapeHtml(entry.taskTitle)}</strong>
      </div>
      <span>${escapeHtml(formatDateTime(entry.createdAt))}</span>
      <p>${escapeHtml(entry.summary)}. Status: ${escapeHtml(entry.status || "N/A")}. Complete: ${normalizePercent(entry.percent)}%.</p>
    `;
    list.appendChild(item);
  });
  section.appendChild(list);
  return section;
}

function getUrgentTasks() {
  return state.tasks
    .filter(task => task.priority === "Urgent")
    .sort(compareReportTasks);
}

function compareReportTasks(a, b) {
  const categoryDifference = categoryRank(a.category) - categoryRank(b.category);
  if (categoryDifference) return categoryDifference;
  if (!a.due && b.due) return 1;
  if (a.due && !b.due) return -1;
  if (a.due && b.due && a.due !== b.due) return a.due.localeCompare(b.due);
  return a.title.localeCompare(b.title);
}

function isPastDue(task) {
  if (!task.due || isClosedTask(task)) return false;
  return task.due < getTodayIsoDate();
}

function getTodayIsoDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLocalIsoDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getPatrickHistoryEntriesForDate(date = getTodayIsoDate()) {
  return state.history
    .filter(entry => entry.userEmail === PATRICK_EMAIL)
    .filter(entry => getLocalIsoDate(entry.createdAt) === date)
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

function dueDateLabel(task) {
  const due = task.due || "No due date set";
  return isPastDue(task) ? `${due} - PAST DUE` : due;
}

function isJobTask(task) {
  return (task.category || "").startsWith("Job -");
}

function buildUrgencyReportEmail() {
  const urgentTasks = getUrgentTasks();
  const jobTasks = urgentTasks.filter(isJobTask);
  const otherTasks = urgentTasks.filter(task => !isJobTask(task));
  const completed = urgentTasks.filter(task => task.status === "Done").length;
  const blocked = urgentTasks.filter(task => task.status === "Blocked").length;
  const average = urgentTasks.length
    ? Math.round(urgentTasks.reduce((sum, task) => sum + normalizePercent(task.percent), 0) / urgentTasks.length)
    : 0;

  const lines = [
    "3G Tracking and Notifications - Urgency Report",
    `Generated: ${formatDateTime(new Date().toISOString())}`,
    "Scheduled daily send time: 8:30 AM",
    "",
    "Summary",
    `Urgent tasks: ${urgentTasks.length}`,
    `Urgent job tasks: ${jobTasks.length}`,
    `Completed: ${completed}`,
    `Blocked: ${blocked}`,
    `Average complete: ${average}%`,
    "",
    "Job Search and Income Opportunities"
  ];

  if (!urgentTasks.length) {
    lines.push("No tasks are currently marked Urgent.");
  } else {
    appendReportEmailSection(lines, jobTasks, "No urgent job tasks currently listed.");
    lines.push("", "Other Urgent Tasks");
    appendReportEmailSection(lines, otherTasks, "No other urgent tasks currently listed.");
  }

  lines.push(
    "",
    "Note: This email was prepared from the dashboard. Fully automatic daily sending requires an email backend or scheduled service."
  );

  return lines.join("\n");
}

function appendReportEmailSection(lines, tasks, emptyMessage) {
  if (!tasks.length) {
    lines.push(emptyMessage);
    return;
  }
  tasks.forEach((task, index) => {
    lines.push(
      "",
      `${index + 1}. ${task.title}`,
      `Due: ${dueDateLabel(task)}`,
      `Status: ${task.status || "N/A"}`,
      `Complete: ${normalizePercent(task.percent)}%`,
      `Owner: ${task.owner || "No owner"}`,
      `Category: ${task.category || "N/A"}`,
      `What is due: ${task.next || "No next step recorded."}`,
      `Context: ${task.notes || "No notes recorded."}`
    );
  });
}

function emailUrgencyReport() {
  const recipients = EMAIL_REPORT_RECIPIENTS.join(",");
  const subject = `Patrick Glanville Urgency Report - ${new Date().toISOString().slice(0, 10)}`;
  const body = buildUrgencyReportEmail();
  window.location.href = `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildUrgencyReportHtml() {
  const urgentTasks = getUrgentTasks();
  const jobTasks = urgentTasks.filter(isJobTask);
  const otherTasks = urgentTasks.filter(task => !isJobTask(task));
  const completed = urgentTasks.filter(task => task.status === "Done").length;
  const blocked = urgentTasks.filter(task => task.status === "Blocked").length;
  const average = urgentTasks.length
    ? Math.round(urgentTasks.reduce((sum, task) => sum + normalizePercent(task.percent), 0) / urgentTasks.length)
    : 0;
  const generated = formatDateTime(new Date().toISOString());

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Patrick Glanville Urgency Report</title>
  <style>
    body { margin: 0; background: #f4f6f9; color: #18202a; font-family: Arial, Helvetica, sans-serif; }
    .wrap { max-width: 960px; margin: 0 auto; background: #ffffff; }
    .header { padding: 28px 32px; background: #18324d; color: #ffffff; }
    .header h1 { margin: 0 0 8px; font-size: 28px; }
    .header p { margin: 0; color: #dbe7f5; }
    .content { padding: 26px 32px 34px; }
    .notice { margin: 0 0 18px; padding: 12px 14px; background: #fff8d6; border: 1px solid #e5cd63; border-radius: 6px; }
    .metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 18px 0 22px; }
    .metric { border: 1px solid #d9dee7; border-radius: 6px; padding: 12px; }
    .metric strong { display: block; font-size: 24px; color: #2f6db7; }
    .metric span { color: #5b6573; font-size: 13px; }
    .section { margin-top: 22px; }
    .section-title { border-bottom: 2px solid #d9dee7; padding-bottom: 8px; margin-bottom: 12px; }
    .section-title h2 { margin: 0; font-size: 20px; }
    .job-section { border: 2px solid #2f6db7; border-radius: 8px; padding: 16px; background: #f2f7ff; }
    .task { border: 1px solid #d9dee7; border-radius: 8px; padding: 14px; margin-top: 12px; background: #ffffff; }
    .task-overdue { border-color: #b63b3b; box-shadow: inset 4px 0 0 #b63b3b; }
    .task h3 { margin: 0 0 10px; font-size: 18px; }
    .meta { width: 100%; border-collapse: collapse; margin: 10px 0; }
    .meta th { text-align: left; color: #5b6573; font-size: 12px; text-transform: uppercase; padding: 6px 8px 2px 0; }
    .meta td { padding: 2px 8px 8px 0; vertical-align: top; }
    .badge { display: inline-block; padding: 4px 8px; border-radius: 999px; background: #ffe1df; color: #8d2424; font-weight: 700; font-size: 12px; }
    .overdue { display: inline-block; margin-right: 8px; padding: 4px 8px; border-radius: 999px; background: #b63b3b; color: #ffffff; font-weight: 700; font-size: 12px; }
    .due-past { color: #8d2424; font-weight: 700; }
    .label { font-weight: 700; }
    .empty { color: #5b6573; }
    .footer { padding: 18px 32px; color: #5b6573; font-size: 12px; border-top: 1px solid #d9dee7; }
  </style>
</head>
<body>
  <main class="wrap">
    <header class="header">
      <h1>Patrick Glanville Urgency Report</h1>
      <p>Generated ${escapeHtml(generated)} | Scheduled daily send time: 8:30 AM</p>
    </header>
    <section class="content">
      <p class="notice"><strong>Job focus:</strong> Job and income opportunities are grouped first because restoring income is the highest leverage path for transportation, housing, debt, and daily living stability.</p>
      <div class="metrics">
        ${metricHtml(urgentTasks.length, "urgent tasks")}
        ${metricHtml(jobTasks.length, "urgent job tasks")}
        ${metricHtml(completed, "completed")}
        ${metricHtml(blocked, "blocked")}
        ${metricHtml(`${average}%`, "average complete")}
      </div>
      ${reportSectionHtml("Job Search and Income Opportunities", jobTasks, true)}
      ${reportSectionHtml("Other Urgent Tasks", otherTasks, false)}
    </section>
    <footer class="footer">Prepared from 3G Tracking and Notifications. Save this file in the local Email folder and use Send-RichUrgencyReport.ps1 to create a rich Outlook email.</footer>
  </main>
</body>
</html>`;
}

function buildPatrickChangeReportHtml() {
  const entries = getPatrickHistoryEntriesForDate();
  const closedEntries = entries.filter(entry => entry.status === "Done");
  const uniqueItems = new Set(entries.map(entry => entry.taskId || `${entry.itemType}:${entry.itemId || entry.taskTitle}`)).size;
  const generated = formatDateTime(new Date().toISOString());
  const latest = entries[0]?.createdAt ? formatDateTime(entries[0].createdAt) : "None";

  const changesHtml = entries.length
    ? entries.map(entry => `
      <article class="change-item">
        <div class="change-heading">
          <span class="change-badge change-badge-type">${escapeHtml(historyTypeLabel(entry.itemType || "task"))}</span>
          <span class="change-badge change-badge-user">${escapeHtml(entry.userName || "Unknown user")}</span>
          <strong>${escapeHtml(entry.taskTitle)}</strong>
        </div>
        <p class="change-time">${escapeHtml(formatDateTime(entry.createdAt))}</p>
        <p>${escapeHtml(entry.summary)}</p>
        <p><strong>Status:</strong> ${escapeHtml(entry.status || "N/A")} | <strong>Complete:</strong> ${normalizePercent(entry.percent)}%</p>
      </article>
    `).join("")
    : '<p class="empty">No Patrick changes were captured for today.</p>';

  const closedHtml = closedEntries.length
    ? closedEntries.map(entry => `
      <article class="change-item">
        <div class="change-heading">
          <span class="change-badge change-badge-type">${escapeHtml(historyTypeLabel(entry.itemType || "task"))}</span>
          <span class="change-badge change-badge-user">${escapeHtml(entry.userName || "Unknown user")}</span>
          <strong>${escapeHtml(entry.taskTitle)}</strong>
        </div>
        <p class="change-time">${escapeHtml(formatDateTime(entry.createdAt))}</p>
        <p>${escapeHtml(entry.summary)}</p>
      </article>
    `).join("")
    : '<p class="empty">Patrick has not closed any tracked items today.</p>';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Client Change Report</title>
  <style>
    body { margin: 0; background: #f4f6f9; color: #18202a; font-family: Arial, Helvetica, sans-serif; }
    .wrap { max-width: 980px; margin: 0 auto; background: #ffffff; }
    .header { padding: 28px 32px; background: #18324d; color: #ffffff; }
    .header h1 { margin: 0 0 8px; font-size: 28px; }
    .header p { margin: 0; color: #dbe7f5; }
    .content { padding: 26px 32px 34px; }
    .notice { margin: 0 0 18px; padding: 12px 14px; background: #eef3fb; border: 1px solid #c7d7ea; border-radius: 6px; }
    .metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 18px 0 22px; }
    .metric { border: 1px solid #d9dee7; border-radius: 6px; padding: 12px; }
    .metric strong { display: block; font-size: 22px; color: #2f6db7; }
    .metric span { color: #5b6573; font-size: 13px; }
    .section { margin-top: 22px; }
    .section-title { border-bottom: 2px solid #d9dee7; padding-bottom: 8px; margin-bottom: 12px; display:flex; justify-content:space-between; gap:12px; align-items:center; }
    .section-title h2 { margin: 0; font-size: 20px; }
    .section-title span { color: #5b6573; font-weight: 700; }
    .change-item { border: 1px solid #d9dee7; border-radius: 8px; padding: 14px; margin-top: 12px; background: #ffffff; }
    .change-heading { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
    .change-badge { display:inline-block; padding:4px 8px; border-radius:999px; font-weight:700; font-size:12px; }
    .change-badge-type { background:#eef3fb; border:1px solid #c7d7ea; color:#315b8a; }
    .change-badge-user { background:#f4ecff; border:1px solid #d4c0f7; color:#6b35a8; }
    .change-time, .empty { color:#5b6573; }
    .footer { padding: 18px 32px; color: #5b6573; font-size: 12px; border-top: 1px solid #d9dee7; }
  </style>
</head>
<body>
  <main class="wrap">
    <header class="header">
      <h1>Client Change Report</h1>
      <p>Generated ${escapeHtml(generated)} | Report date ${escapeHtml(getTodayIsoDate())}</p>
    </header>
    <section class="content">
      <p class="notice"><strong>Source:</strong> This report is based on Patrick's tracker history captured in Firebase Firestore for the current day, including all changes and any items he marked done.</p>
      <div class="metrics">
        ${metricHtml(entries.length, "Patrick changes today")}
        ${metricHtml(closedEntries.length, "closed today")}
        ${metricHtml(uniqueItems, "unique items touched")}
        ${metricHtml(latest, "latest update")}
        ${metricHtml(getTodayIsoDate(), "report date")}
      </div>
      <section class="section">
        <div class="section-title"><h2>Today's Patrick Changes</h2><span>${entries.length} item${entries.length === 1 ? "" : "s"}</span></div>
        ${changesHtml}
      </section>
      <section class="section">
        <div class="section-title"><h2>Items Patrick Closed Today</h2><span>${closedEntries.length} item${closedEntries.length === 1 ? "" : "s"}</span></div>
        ${closedHtml}
      </section>
    </section>
    <footer class="footer">Prepared from 3G Tracking and Notifications and intended for the local Email folder archive workflow.</footer>
  </main>
</body>
</html>`;
}

function metricHtml(value, label) {
  return `<article class="metric"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></article>`;
}

function buildMonthlyBillsReportFileName() {
  const client = currentClientConfig();
  const clientSlug = (client?.shortName || "client").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const month = state.billMonth || defaultBillMonth();
  return `${clientSlug}-monthly-bills-report-${month}.html`;
}

function buildAdminBalanceProgressReportFileName() {
  return `admin-balance-progress-${(state.billMonth || defaultBillMonth())}.html`;
}

const ADMIN_BALANCE_PROGRESS_BILL_ORDER = [
  "Bank of America", "Citi Simplicity", "Lowe's", "American Express",
  "Barclay View (Uber)", "Amazon - Chase", "Citi Bank - Money", "Green Sky",
  "Best Buy", "Amex Centurion", "Key Bank", "Wells Fargo Credit",
  "Citizen Bank", "QuickSilver-CapOne", "CareCredit", "Apple Card"
];

function getAdminBalanceProgressSeries() {
  const selectedMonth = state.billMonth || defaultBillMonth();
  const months = getMonthlyBillReportEntries()
    .filter(entry => entry.month <= selectedMonth)
    .slice(-4);
  if (months.length < 2) return { months, series: [] };
  const latestBills = months.at(-1)?.bills || [];
  const selectedBills = ADMIN_BALANCE_PROGRESS_BILL_ORDER
    .map(name => latestBills.find(bill => String(bill.name || "").trim().toLowerCase() === name.toLowerCase())
      || latestBills.find(bill => String(bill.name || "").trim().toLowerCase().startsWith(name.toLowerCase())))
    .filter(Boolean);
  const series = selectedBills.map((latestBill, index) => {
    const name = latestBill.name || `Bill ${index + 1}`;
    const values = months.map(entry => {
      const match = entry.bills.find(bill => bill.id === latestBill.id)
        || entry.bills.find(bill => String(bill.name || "").trim().toLowerCase() === name.trim().toLowerCase());
      return match ? Math.max(0, normalizeMoney(match.currentBalance)) : null;
    });
    const startingBalance = values.find(value => value !== null && value > 0) || 0;
    return {
      name,
      color: `hsl(${Math.round((index * 360) / Math.max(selectedBills.length, 1))}, 66%, 42%)`,
      startingBalance,
      currentBalance: values.at(-1) ?? 0,
      values: values.map(value => value === null || !startingBalance ? null : Number(((value / startingBalance) * 100).toFixed(1)))
    };
  }).filter(item => item.startingBalance > 0);
  return { months, series };
}

function buildAdminBalanceProgressReportHtml() {
  const { months, series } = getAdminBalanceProgressSeries();
  if (months.length < 2 || !series.length) {
    return `<!doctype html><meta charset="utf-8"><title>Admin Balance Progress</title><main style="font:16px Arial;padding:32px"><h1>Admin Balance Progress</h1><p>At least two saved months with active credit-card balances are needed to create this report.</p></main>`;
  }
  const width = 1420;
  const height = 560;
  const margin = { top: 38, right: 280, bottom: 72, left: 78 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const minIndex = 78;
  const maxIndex = 150;
  const x = index => margin.left + (months.length === 1 ? 0 : (plotWidth * index) / (months.length - 1));
  const y = value => margin.top + plotHeight - (((value - minIndex) / (maxIndex - minIndex)) * plotHeight);
  const majorTicks = [78, ...Array.from({ length: 15 }, (_, index) => 80 + (index * 5))];
  const minorTicks = Array.from({ length: 71 }, (_, index) => 79 + index).filter(value => !majorTicks.includes(value));
  const minorGrid = minorTicks.map(value => `<line x1="${margin.left}" y1="${y(value)}" x2="${width - margin.right}" y2="${y(value)}" stroke="#edf3f8" stroke-width=".7"/>`).join("");
  const grid = minorGrid + majorTicks.map(value => `<g><line x1="${margin.left}" y1="${y(value)}" x2="${width - margin.right}" y2="${y(value)}" class="grid"/><text x="${margin.left - 14}" y="${y(value) + 5}" text-anchor="end" class="axis-label">${value}</text></g>`).join("");
  const xLabels = months.map((entry, index) => `<g><line x1="${x(index)}" y1="${margin.top}" x2="${x(index)}" y2="${height - margin.bottom}" class="vertical-grid"/><text x="${x(index)}" y="${height - margin.bottom + 28}" text-anchor="middle" class="axis-label">${escapeHtml(entry.label)}</text></g>`).join("");
  let lines = series.map(item => {
    const points = item.values.map((value, index) => value === null ? "" : `${x(index)},${y(value)}`).filter(Boolean).join(" ");
    const dots = item.values.map((value, index) => value === null ? "" : `<circle cx="${x(index)}" cy="${y(value)}" r="4.5" fill="${item.color}" class="point"><title>${escapeHtml(`${item.name} — ${months[index].label}: ${value}% of starting balance`)}</title></circle>`).join("");
    return `<g class="series"><polyline points="${points}" stroke="${item.color}"><title>${escapeHtml(`${item.name}: ${item.values.at(-1)}% of starting balance`)}</title></polyline>${dots}</g>`;
  }).join("");
  const endpointLabels = series
    .map(item => ({ ...item, actualY: y(item.values.at(-1)) }))
    .sort((left, right) => left.actualY - right.actualY);
  let priorLabelY = margin.top - 24;
  endpointLabels.forEach(item => {
    item.labelY = Math.max(item.actualY, priorLabelY + 24);
    priorLabelY = item.labelY;
  });
  const lastLabelY = endpointLabels.at(-1)?.labelY || margin.top;
  if (lastLabelY > height - margin.bottom) {
    const overflow = lastLabelY - (height - margin.bottom);
    endpointLabels.forEach(item => { item.labelY -= overflow; });
  }
  const directLabels = endpointLabels.map(item => `<g><line x1="${x(months.length - 1)}" y1="${item.actualY}" x2="${width - margin.right + 12}" y2="${item.labelY}" stroke="${item.color}" stroke-width="1.4"/><circle cx="${width - margin.right + 12}" cy="${item.labelY}" r="3" fill="${item.color}"/><text x="${width - margin.right + 21}" y="${item.labelY + 4}" fill="${item.color}" font-size="12" font-weight="700">${escapeHtml(`${item.name} ${item.values.at(-1).toFixed(1)}%`)}</text></g>`).join("");
  lines += directLabels;
  const legend = series.map(item => `<div class="legend-item"><i style="background:${item.color}"></i><span>${escapeHtml(item.name)}</span><strong>${item.values.at(-1)}%</strong></div>`).join("");
  const details = series.map(item => {
    const latestIndex = item.values.at(-1);
    const movement = latestIndex - 100;
    return `<tr><td><i class="dot" style="background:${item.color}"></i>${escapeHtml(item.name)}</td><td>${escapeHtml(formatCurrency(item.startingBalance))}</td><td>${escapeHtml(formatCurrency(item.currentBalance))}</td><td class="${movement <= 0 ? "improved" : "increased"}">${movement <= 0 ? "" : "+"}${movement.toFixed(1)}%</td><td>${latestIndex.toFixed(1)}%</td></tr>`;
  }).join("");
  const improved = series.filter(item => (item.values.at(-1) || 0) < 100).length;
  const aboveStart = series.filter(item => (item.values.at(-1) || 0) > 100).length;
  const unchanged = series.length - improved - aboveStart;
  lines += `<text x="${width - margin.right + 20}" y="22" fill="#365877" font-size="12" font-weight="700">Above 100: ${aboveStart}  |  Below 100: ${improved}${unchanged ? `  |  At 100: ${unchanged}` : ""}</text>`;
  const averageIndex = series.reduce((sum, item) => sum + (item.values.at(-1) || 0), 0) / series.length;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Admin Balance Progress</title><style>
body{margin:0;background:#eef3f9;color:#152238;font-family:"Segoe UI",Arial,sans-serif}.wrap{max-width:1280px;margin:28px auto;background:#fff;box-shadow:0 18px 46px rgba(20,42,70,.14)}header{padding:32px 40px;background:linear-gradient(125deg,#102b46,#246397);color:#fff}.eyebrow{margin:0 0 7px;font:700 11px/1.2 Arial;letter-spacing:.14em;text-transform:uppercase;color:#b9d8f3}h1{margin:0;font-size:32px}header p{margin:9px 0 0;color:#e0effb}.content{padding:30px 40px 42px}.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 24px}.metric{border:1px solid #d8e3ef;border-radius:10px;padding:14px;background:#fbfdff}.metric strong{display:block;font-size:25px;color:#1d5c90}.metric span{font-size:13px;color:#607187}.chart-card{border:1px solid #d7e2ee;border-radius:12px;padding:18px;background:linear-gradient(180deg,#fcfdff,#f6faff)}h2{margin:0 0 6px;color:#173a5d;font-size:22px}.note{margin:0 0 14px;color:#607187;line-height:1.45}.chart-wrap{overflow-x:auto}svg{display:block;width:100%;min-width:900px;height:auto}.grid{stroke:#d8e3ef;stroke-width:1}.vertical-grid{stroke:#eef3f8;stroke-width:1}.axis-label{fill:#607187;font-size:12px;font-weight:600}.axis-title{fill:#365877;font-size:13px;font-weight:700}.baseline{stroke:#193f64;stroke-width:2;stroke-dasharray:7 5}.series polyline{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:.9}.series:hover polyline{stroke-width:5;opacity:1}.point{stroke:#fff;stroke-width:2}.legend{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 14px;margin:18px 0 8px}.legend-item{display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:7px;align-items:center;padding:7px 8px;border-radius:7px;background:#fff;border:1px solid #e1e9f1;font-size:12px}.legend-item i,.dot{display:inline-block;width:10px;height:10px;border-radius:50%}.legend-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650}.legend-item strong{color:#244e75}.section{margin-top:28px}table{width:100%;border-collapse:collapse;border:1px solid #d8e3ef;border-radius:10px;overflow:hidden}th{background:#edf4fb;color:#294e73;text-transform:uppercase;letter-spacing:.05em;font-size:11px;text-align:left;padding:11px}td{padding:11px;border-top:1px solid #e4ebf2;font-size:14px}tbody tr:nth-child(even){background:#fbfdff}.improved{color:#087443;font-weight:700}.increased{color:#b42318;font-weight:700}.dot{margin-right:8px;vertical-align:middle}@media(max-width:850px){.wrap{margin:0}.content,header{padding:22px}.metrics{grid-template-columns:1fr}.legend{grid-template-columns:repeat(2,minmax(0,1fr))}table{font-size:12px}th,td{padding:8px}}
</style></head><body><main class="wrap"><header><p class="eyebrow">Admin monthly balance analysis</p><h1>Balance Progress</h1><p>Four-month indexed view. Every bill starts at 100 so its movement can be compared directly with every other bill.</p></header><section class="content"><div class="metrics"><article class="metric"><strong>${series.length}</strong><span>active bills charted</span></article><article class="metric"><strong>${improved} of ${series.length}</strong><span>balances lower than their starting point</span></article><article class="metric"><strong>${averageIndex.toFixed(1)}%</strong><span>average latest balance index</span></article></div><section class="chart-card"><h2>Balance index by month</h2><p class="note"><strong>Y-axis:</strong> balance index, where 100 equals that bill’s first recorded balance. Lower is progress. <strong>X-axis:</strong> saved monthly budget.</p><div class="chart-wrap"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Indexed balance progress for ${series.length} Admin bills"><defs><linearGradient id="chart-bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f5f9fd"/></linearGradient></defs><rect x="${margin.left}" y="${margin.top}" width="${plotWidth}" height="${plotHeight}" rx="8" fill="url(#chart-bg)"/>${grid}${xLabels}<line x1="${margin.left}" y1="${y(100)}" x2="${width - margin.right}" y2="${y(100)}" class="baseline"/><text x="${width - margin.right}" y="${y(100) - 9}" text-anchor="end" class="axis-title">Start = 100</text>${lines}<text x="${margin.left + (plotWidth / 2)}" y="${height - 15}" text-anchor="middle" class="axis-title">Month</text><text x="20" y="${margin.top + (plotHeight / 2)}" transform="rotate(-90 20 ${margin.top + (plotHeight / 2)})" text-anchor="middle" class="axis-title">Balance index</text></svg></div><div class="legend">${legend}</div></section><section class="section"><h2>Bill detail</h2><p class="note">The latest index compares the current month’s balance with that bill’s starting balance. Negative movement means the balance decreased.</p><table><thead><tr><th>Bill</th><th>Starting balance</th><th>Latest balance</th><th>Movement</th><th>Latest index</th></tr></thead><tbody>${details}</tbody></table></section></section></main></body></html>`;
}

function downloadAdminBalanceProgressReportHtml() {
  if (activeClientId !== "admin") {
    alert("Choose the Admin client before generating the balance progress report.");
    return;
  }
  const blob = new Blob([buildAdminBalanceProgressReportHtml()], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = buildAdminBalanceProgressReportFileName();
  link.click();
  URL.revokeObjectURL(link.href);
}

function getMonthlyBillReportEntries() {
  const monthlyBudgets = normalizeMonthlyBudgetsMap(state.monthlyBudgets);
  return Object.keys(monthlyBudgets)
    .sort()
    .map(month => {
      const monthlyBudget = monthlyBudgets[month] || buildDefaultMonthlyBudget(month);
      const bills = (monthlyBudget.bills || []).map(normalizeBill);
      const recommendedPayments = calculateRecommendedBillPayments(bills);
      const totals = calculateBudgetTotals(monthlyBudget.monthlyBudgetFund, bills, monthlyBudget.monthlyCashUsed);
      const currentDebt = bills.reduce((sum, bill) => sum + normalizeMoney(bill.currentBalance), 0);
      const previousDebt = bills.reduce((sum, bill) => sum + normalizeMoney(bill.previousBalance ?? bill.currentBalance), 0);
      const totalPaid = bills.reduce((sum, bill) => sum + normalizeMoney(bill.paidAmount), 0);
      const totalReduction = bills.reduce((sum, bill) => {
        return sum + (normalizeMoney(bill.previousBalance ?? bill.currentBalance) - normalizeMoney(bill.currentBalance));
      }, 0);
      const weightedAprExposure = bills.reduce((sum, bill) => {
        const balance = normalizeMoney(bill.currentBalance);
        const apr = parseAprNumber(bill.apr);
        return sum + (balance * (apr / 100));
      }, 0);
      const weightedAprPercent = currentDebt > 0 ? (weightedAprExposure / currentDebt) * 100 : null;
      const recommendationTotal = bills.reduce((sum, bill) => {
        return sum + normalizeMoney(recommendedPayments.get(bill.id) ?? bill.amount);
      }, 0);
      const overdueCount = bills.filter(bill => bill.status === "Unpaid" && isBillPastDue(bill)).length;
      const unpaidCount = bills.filter(bill => bill.status === "Unpaid").length;
      const above25UtilizationCount = bills.filter(bill => {
        const limit = normalizeMoney(bill.creditLimit);
        if (limit <= 0) return false;
        return (normalizeMoney(bill.currentBalance) / limit) > 0.25;
      }).length;

      return {
        month,
        label: formatBudgetMonthLabel(month),
        monthlyBudgetFund: normalizeMoney(monthlyBudget.monthlyBudgetFund),
        bills,
        totals,
        recommendedPayments,
        currentDebt: normalizeMoney(currentDebt),
        previousDebt: normalizeMoney(previousDebt),
        totalPaid: normalizeMoney(totalPaid),
        totalReduction: normalizeMoney(totalReduction),
        weightedAprExposure: normalizeMoney(weightedAprExposure),
        weightedAprPercent,
        recommendationTotal: normalizeMoney(recommendationTotal),
        overdueCount,
        unpaidCount,
        above25UtilizationCount
      };
    });
}

function buildMonthlyBillsReportHtml() {
  const client = currentClientConfig();
  const monthEntries = getMonthlyBillReportEntries();
  const selectedMonth = state.billMonth || defaultBillMonth();
  const selectedEntry = monthEntries.find(entry => entry.month === selectedMonth) || monthEntries[monthEntries.length - 1] || null;
  const bills = selectedEntry?.bills || [];
  const recommendedPayments = selectedEntry?.recommendedPayments || new Map();

  const aggregateByBill = new Map();
  monthEntries.forEach(entry => {
    entry.bills.forEach(bill => {
      const key = (bill.name || "Untitled bill").trim() || "Untitled bill";
      const current = aggregateByBill.get(key) || {
        name: key,
        unpaid: 0,
        overdue: 0,
        monthsSeen: 0
      };
      current.monthsSeen += 1;
      if (bill.status === "Unpaid") current.unpaid += 1;
      if (bill.status === "Unpaid" && isBillPastDue(bill)) current.overdue += 1;
      aggregateByBill.set(key, current);
    });
  });

  const currentMonthTopApr = [...bills]
    .filter(bill => normalizeMoney(bill.currentBalance) > 0 || parseAprNumber(bill.apr) > 0)
    .sort((left, right) => {
      const aprDiff = parseAprNumber(right.apr) - parseAprNumber(left.apr);
      if (aprDiff !== 0) return aprDiff;
      return normalizeMoney(right.currentBalance) - normalizeMoney(left.currentBalance);
    })
    .slice(0, 10);

  const currentMonthAbove25 = [...bills]
    .filter(bill => {
      const creditRemaining = calculateCreditRemainingPercent(bill);
      return creditRemaining !== null && creditRemaining < 75;
    })
    .sort((left, right) => normalizeMoney(right.currentBalance) - normalizeMoney(left.currentBalance));

  const currentMonthOverdue = [...bills]
    .filter(bill => bill.status === "Unpaid" && isBillPastDue(bill))
    .sort(compareBillsByDueDate);

  const mostOftenUnpaid = [...aggregateByBill.values()]
    .sort((left, right) => {
      if (right.unpaid !== left.unpaid) return right.unpaid - left.unpaid;
      return right.overdue - left.overdue;
    })
    .slice(0, 10);

  const mostOftenOverdue = [...aggregateByBill.values()]
    .sort((left, right) => {
      if (right.overdue !== left.overdue) return right.overdue - left.overdue;
      return right.unpaid - left.unpaid;
    })
    .slice(0, 10);

  const monthlyTrendRows = monthEntries.length
    ? monthEntries.map(entry => `
      <tr>
        <td class="selector-cell"><button type="button" class="row-selector" aria-pressed="false" aria-label="Select row"></button></td>
        <td>${escapeHtml(entry.label)}</td>
        <td>${escapeHtml(formatCurrency(entry.currentDebt))}</td>
        <td>${escapeHtml(formatCurrency(entry.totalPaid))}</td>
        <td>${escapeHtml(formatSignedCurrency(entry.totalReduction))}</td>
        <td>${escapeHtml(entry.weightedAprPercent === null ? "N/A" : formatPercentLabel(entry.weightedAprPercent))}</td>
        <td>${escapeHtml(formatCurrency(entry.weightedAprExposure))}</td>
        <td>${escapeHtml(formatCurrency(entry.totals.fundingGap))}</td>
        <td>${escapeHtml(String(entry.unpaidCount))}</td>
        <td>${escapeHtml(String(entry.overdueCount))}</td>
        <td>${escapeHtml(String(entry.above25UtilizationCount))}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="11">No monthly bill snapshots are available yet.</td></tr>';

  const topAprRows = currentMonthTopApr.length
    ? currentMonthTopApr.map(bill => `
      <tr>
        <td class="selector-cell"><button type="button" class="row-selector" aria-pressed="false" aria-label="Select row"></button></td>
        <td>${escapeHtml(bill.name || "Untitled bill")}</td>
        <td>${escapeHtml(formatApr(bill.apr || 0))}</td>
        <td>${escapeHtml(formatCurrency(bill.currentBalance))}</td>
        <td>${escapeHtml(formatCurrency(bill.creditLimit))}</td>
        <td>${escapeHtml(calculateCreditRemainingPercent(bill) === null ? "N/A" : formatPercentLabel(calculateCreditRemainingPercent(bill)))}</td>
        <td>${escapeHtml(formatCurrency(recommendedPayments.get(bill.id) ?? bill.amount))}</td>
        <td>${escapeHtml(formatCurrency(bill.paidAmount))}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="8">No APR-bearing balances are available for this month.</td></tr>';

  const payoffProgressRows = bills.length
    ? bills.map(bill => {
      const recommended = normalizeMoney(recommendedPayments.get(bill.id) ?? bill.amount);
      const paid = normalizeMoney(bill.paidAmount);
      const progress = recommended > 0 ? Math.min(999, (paid / recommended) * 100) : 0;
      return `
        <tr>
          <td class="selector-cell"><button type="button" class="row-selector" aria-pressed="false" aria-label="Select row"></button></td>
          <td>${escapeHtml(bill.name || "Untitled bill")}</td>
          <td>${escapeHtml(formatCurrency(bill.previousBalance ?? bill.currentBalance))}</td>
          <td>${escapeHtml(formatCurrency(bill.currentBalance))}</td>
          <td>${escapeHtml(formatSignedCurrency(normalizeMoney(bill.currentBalance) - normalizeMoney(bill.previousBalance ?? bill.currentBalance)))}</td>
          <td>${escapeHtml(formatCurrency(recommended))}</td>
          <td>${escapeHtml(formatCurrency(paid))}</td>
          <td>${escapeHtml(`${Math.round(progress)}%`)}</td>
        </tr>
      `;
    }).join("")
    : '<tr><td colspan="8">No bills are available for the selected month.</td></tr>';

  const frequencyRows = (items, type) => items.length
    ? items.map(item => `
      <tr>
        <td class="selector-cell"><button type="button" class="row-selector" aria-pressed="false" aria-label="Select row"></button></td>
        <td>${escapeHtml(item.name)}</td>
        <td>${escapeHtml(String(item[type]))}</td>
        <td>${escapeHtml(String(item.unpaid))}</td>
        <td>${escapeHtml(String(item.overdue))}</td>
        <td>${escapeHtml(String(item.monthsSeen))}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="6">No historical bill activity is available yet.</td></tr>';

  const above25Rows = currentMonthAbove25.length
    ? currentMonthAbove25.map(bill => `
      <tr>
        <td class="selector-cell"><button type="button" class="row-selector" aria-pressed="false" aria-label="Select row"></button></td>
        <td>${escapeHtml(bill.name || "Untitled bill")}</td>
        <td>${escapeHtml(formatCurrency(bill.currentBalance))}</td>
        <td>${escapeHtml(formatCurrency(bill.creditLimit))}</td>
        <td>${escapeHtml(formatPercentLabel(calculateCreditRemainingPercent(bill) ?? 0))}</td>
        <td>${escapeHtml(formatApr(bill.apr || 0))}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="6">No bills are above 25% utilization in this month.</td></tr>';

  const overdueRows = currentMonthOverdue.length
    ? currentMonthOverdue.map(bill => `
      <tr>
        <td class="selector-cell"><button type="button" class="row-selector" aria-pressed="false" aria-label="Select row"></button></td>
        <td>${escapeHtml(bill.name || "Untitled bill")}</td>
        <td>${escapeHtml(formatDateTime(`${bill.due}T00:00:00`))}</td>
        <td>${escapeHtml(formatCurrency(bill.amount))}</td>
        <td>${escapeHtml(formatCurrency(bill.currentBalance))}</td>
        <td>${escapeHtml(bill.status)}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="6">No unpaid overdue bills in the selected month.</td></tr>';

  const selectedDebt = selectedEntry?.currentDebt ?? 0;
  const selectedReduction = selectedEntry?.totalReduction ?? 0;
  const selectedGap = selectedEntry?.totals?.fundingGap ?? 0;
  const selectedWeightedApr = selectedEntry?.weightedAprPercent;
  const selectedOverdueCount = selectedEntry?.overdueCount ?? 0;
  const selectedUnpaidCount = selectedEntry?.unpaidCount ?? 0;
  const selectedRecommended = selectedEntry?.recommendationTotal ?? 0;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(client?.fullName || "Client")} Monthly Bills Report</title>
  <style>
    body { margin:0; background:#edf2f8; color:#1c2430; font-family:Arial, Helvetica, sans-serif; }
    .wrap { max-width:1220px; margin:0 auto; background:#fff; box-shadow:0 18px 40px rgba(16,24,40,0.08); }
    .header { padding:30px 36px; background:linear-gradient(135deg, #17334d 0%, #275b8d 100%); color:#fff; }
    .eyebrow { margin:0 0 8px; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; color:#d4e3f2; font-weight:700; }
    .header h1 { margin:0 0 8px; font-size:32px; }
    .header p { margin:0; color:#e5eef8; }
    .content { padding:28px 36px 40px; }
    .notice { margin:0 0 20px; padding:14px 16px; background:#f3f7fc; border:1px solid #d0ddec; border-radius:10px; line-height:1.55; }
    .metrics { display:grid; grid-template-columns:repeat(6, 1fr); gap:12px; margin-bottom:24px; }
    .metric { border:1px solid #d9e0e8; border-radius:10px; padding:14px; background:#fbfdff; min-height:82px; }
    .metric strong { display:block; font-size:23px; color:#1f5a90; }
    .metric span { color:#5a6675; font-size:13px; }
    .section { margin-top:24px; }
    .section h2 { margin:0 0 12px; font-size:22px; color:#17334d; }
    .section p.section-note { margin:0 0 12px; color:#5a6675; }
    table { width:100%; border-collapse:collapse; table-layout:fixed; background:#fff; border:1px solid #d9e0e8; border-radius:12px; overflow:hidden; }
    thead th { background:#edf3fb; color:#234a72; font-size:12px; text-transform:uppercase; letter-spacing:0.05em; text-align:left; padding:12px 10px; border-bottom:1px solid #d9e0e8; }
    tbody td { padding:11px 10px; border-top:1px solid #e5eaf0; vertical-align:top; }
    tbody tr:nth-child(even) { background:#fbfdff; }
    tbody tr { transition:background-color 0.15s ease, box-shadow 0.15s ease; }
    tbody tr:hover { background:#eef6ff; }
    tbody tr.is-selected { background:#fff3cd !important; box-shadow: inset 0 0 0 1px #f0b429; }
    tbody tr.is-selected td { background:transparent; }
    .selector-header { width:34px; padding-left:8px; padding-right:8px; }
    .selector-cell { width:34px; padding-left:8px; padding-right:8px; text-align:center; }
    .row-selector {
      width:16px;
      height:16px;
      border-radius:4px;
      border:1px solid #8ea3bd;
      background:#fff;
      cursor:pointer;
      display:inline-block;
      vertical-align:middle;
      padding:0;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.7);
    }
    .row-selector:hover { border-color:#486c96; background:#f5f9ff; }
    .row-selector[aria-pressed="true"] {
      background:linear-gradient(180deg, #3d78b8 0%, #28598f 100%);
      border-color:#244f80;
      box-shadow: inset 0 0 0 2px #ffffff;
    }
    .pill { display:inline-block; padding:4px 8px; border-radius:999px; background:#eef3fb; border:1px solid #c9d8eb; color:#2c5b87; font-weight:700; font-size:12px; }
    .danger { color:#b42318; font-weight:700; }
    .success { color:#0b7a43; font-weight:700; }
    .footer { padding:18px 36px; color:#5a6675; font-size:12px; border-top:1px solid #d9e0e8; background:#fbfdff; }
    .helper { margin:10px 0 0; color:#5a6675; font-size:13px; }
    @media (max-width: 1100px) {
      .metrics { grid-template-columns:repeat(3, 1fr); }
    }
  </style>
</head>
<body>
  <main class="wrap">
    <header class="header">
      <p class="eyebrow">Dashboard Monthly Bills Analysis</p>
      <h1>${escapeHtml(client?.fullName || "Client")} Monthly Bills Report</h1>
      <p>Generated ${escapeHtml(formatDateTime(new Date().toISOString()))} from live Firebase Firestore monthly bill data. Selected month: ${escapeHtml(selectedEntry?.label || formatBudgetMonthLabel(selectedMonth))}.</p>
    </header>
    <section class="content">
      <p class="notice"><strong>Scope:</strong> This limited dashboard report summarizes the same monthly bill data currently available in the app, without BigQuery. It focuses on debt by month, payoff pressure, utilization, unpaid or overdue exposure, and Monthly Budget Fund coverage.</p>

      <div class="metrics">
        ${metricHtml(formatCurrency(selectedDebt), "selected month total debt")}
        ${metricHtml(formatSignedCurrency(selectedReduction), "balance reduction vs previous balances")}
        ${metricHtml(formatCurrency(selectedRecommended), "total avalanche recommendation")}
        ${metricHtml(selectedWeightedApr === null ? "N/A" : formatPercentLabel(selectedWeightedApr), "weighted APR exposure")}
        ${metricHtml(formatCurrency(selectedGap), "coverage gap")}
        ${metricHtml(String(selectedOverdueCount + selectedUnpaidCount), "unpaid + overdue count")}
      </div>

      <section class="section">
        <h2>Total Debt Trend By Month</h2>
        <p class="section-note">Monthly totals come from the saved monthly bill snapshots or copied monthly budgets already stored in Firebase.</p>
        <p class="helper">Use the small selector box on the left to highlight one or more rows for review.</p>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Month</th>
              <th>Total debt</th>
              <th>Total paid</th>
              <th>Balance reduction</th>
              <th>Weighted APR</th>
              <th>APR exposure</th>
              <th>Coverage gap</th>
              <th>Unpaid</th>
              <th>Overdue</th>
              <th>Above 25%</th>
            </tr>
          </thead>
          <tbody>${monthlyTrendRows}</tbody>
        </table>
      </section>

      <section class="section">
        <h2>Top 10 Highest APR Balances</h2>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Bill</th>
              <th>APR</th>
              <th>Current balance</th>
              <th>Credit line</th>
              <th>% Credit</th>
              <th>Recommended</th>
              <th>Paid</th>
            </tr>
          </thead>
          <tbody>${topAprRows}</tbody>
        </table>
      </section>

      <section class="section">
        <h2>APR-Weighted Payoff Tracking</h2>
        <p class="section-note">This section compares previous balance, current balance, actual payment, and avalanche-style recommended payment for the selected month.</p>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Bill</th>
              <th>Prev balance</th>
              <th>Current balance</th>
              <th>Diff</th>
              <th>Recommended</th>
              <th>Paid</th>
              <th>Paid vs recommended</th>
            </tr>
          </thead>
          <tbody>${payoffProgressRows}</tbody>
        </table>
      </section>

      <section class="section">
        <h2>Bills Most Frequently Unpaid</h2>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Bill</th>
              <th>Unpaid months</th>
              <th>Unpaid total</th>
              <th>Overdue total</th>
              <th>Months seen</th>
            </tr>
          </thead>
          <tbody>${frequencyRows(mostOftenUnpaid, "unpaid")}</tbody>
        </table>
      </section>

      <section class="section">
        <h2>Bills Most Frequently Overdue</h2>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Bill</th>
              <th>Overdue months</th>
              <th>Unpaid total</th>
              <th>Overdue total</th>
              <th>Months seen</th>
            </tr>
          </thead>
          <tbody>${frequencyRows(mostOftenOverdue, "overdue")}</tbody>
        </table>
      </section>

      <section class="section">
        <h2>Debts Above 25% Utilization</h2>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Bill</th>
              <th>Current balance</th>
              <th>Credit line</th>
              <th>% Credit</th>
              <th>APR</th>
            </tr>
          </thead>
          <tbody>${above25Rows}</tbody>
        </table>
      </section>

      <section class="section">
        <h2>Current Overdue Bills</h2>
        <table>
          <thead>
            <tr>
              <th class="selector-header"></th>
              <th>Bill</th>
              <th>Due date</th>
              <th>Due amount</th>
              <th>Current balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>${overdueRows}</tbody>
        </table>
      </section>
    </section>
    <footer class="footer">Prepared from 3G Tracking and Notifications using Firebase Firestore as the shared source of truth.</footer>
  </main>
  <script>
    document.querySelectorAll(".row-selector").forEach(button => {
      button.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        const row = button.closest("tr");
        if (!row) return;
        const selected = !row.classList.contains("is-selected");
        row.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    });
  </script>
</body>
</html>`;
}

function downloadMonthlyBillsReportHtml() {
  if (!currentClientConfig()) {
    alert("Choose a client before generating the monthly bills report.");
    return;
  }
  const blob = new Blob([buildMonthlyBillsReportHtml()], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = buildMonthlyBillsReportFileName();
  link.click();
  URL.revokeObjectURL(link.href);
  alert("The monthly bills report HTML was generated from the live Firebase data for the selected client and month.");
}

function reportSectionHtml(title, tasks, isJobSection) {
  const empty = isJobSection ? "No urgent job tasks currently listed." : "No other urgent tasks currently listed.";
  const taskHtml = tasks.length ? tasks.map(taskReportHtml).join("") : `<p class="empty">${escapeHtml(empty)}</p>`;
  return `<section class="section ${isJobSection ? "job-section" : ""}">
    <div class="section-title"><h2>${escapeHtml(title)}</h2></div>
    ${taskHtml}
  </section>`;
}

function taskReportHtml(task) {
  const pastDue = isPastDue(task);
  return `<article class="task ${pastDue ? "task-overdue" : ""}">
    <h3>${escapeHtml(task.title)} ${pastDue ? "<span class=\"overdue\">Red Flag: Past Due</span>" : ""}<span class="badge">Urgent</span></h3>
    <table class="meta">
      <tr>
        <th>Due</th><th>Status</th><th>Complete</th><th>Owner</th><th>Category</th>
      </tr>
      <tr>
        <td class="${pastDue ? "due-past" : ""}">${escapeHtml(dueDateLabel(task))}</td>
        <td>${escapeHtml(task.status || "N/A")}</td>
        <td>${normalizePercent(task.percent)}%</td>
        <td>${escapeHtml(task.owner || "No owner")}</td>
        <td>${escapeHtml(task.category || "N/A")}</td>
      </tr>
    </table>
    <p><span class="label">What is due:</span> ${escapeHtml(task.next || "No next step recorded.")}</p>
    <p><span class="label">Context:</span> ${escapeHtml(task.notes || "No notes recorded.")}</p>
  </article>`;
}

function downloadUrgencyReportHtml() {
  const blob = new Blob([buildUrgencyReportHtml()], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `patrick-urgency-report-${new Date().toISOString().slice(0, 10)}.html`;
  link.click();
  URL.revokeObjectURL(link.href);
  alert("Save the HTML report to C:\\Software Developement\\ChatGPT Codex\\Patrick Glanville\\Email. Browsers require you to choose or confirm the save location.");
}

function buildUrgencyReportFileName() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `patrick-urgency-report-${year}-${month}-${day}.html`;
}

function buildPatrickChangeReportFileName() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `patrick-change-report-${year}-${month}-${day}.html`;
}

function buildOpenTodoReportFileName() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `patrick-open-todo-report-${year}-${month}-${day}.html`;
}

function isUrgencyReportFileName(fileName) {
  return /^patrick-urgency-report-\d{4}-\d{2}-\d{2}\.html$/i.test(fileName || "");
}

function isPatrickChangeReportFileName(fileName) {
  return /^patrick-change-report-\d{4}-\d{2}-\d{2}\.html$/i.test(fileName || "");
}

function downloadPatrickChangeReportHtml() {
  const blob = new Blob([buildPatrickChangeReportHtml()], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = buildPatrickChangeReportFileName();
  link.click();
  URL.revokeObjectURL(link.href);
  alert("Save the Patrick change report HTML to C:\\Software Developement\\ChatGPT Codex\\Patrick Glanville\\Email if the browser does not save it there automatically.");
}

function buildOpenTodoReportHtml() {
  const task = state.tasks.find(isTopTodoListTask) || {};
  task.todoItems = normalizeTodoListItems(task.todoItems);
  const openItems = task.todoItems.filter(item => !isClosedTaskStatus(item.status));
  const closedItems = task.todoItems.filter(item => isClosedTaskStatus(item.status));
  const ownerLabel = task.owner || "Patrick + Deric";
  const cardStatus = task.status || "N/A";
  const latestUpdate = openItems.length
    ? openItems.reduce((latest, item) => {
      const candidate = item.updatedAt || item.createdAt || "";
      return candidate > latest ? candidate : latest;
    }, "")
    : "";

  const itemHtml = openItems.length
    ? openItems.map((item, index) => {
      const notes = (item.notes || "").trim();
      return `
        <article class="todo-item">
          <div class="todo-item-top">
            <div class="todo-index">#${index + 1}</div>
            <div class="todo-heading">
              <h3>${escapeHtml(item.title || "Untitled to-do item")}</h3>
              <div class="todo-meta-row">
                <span class="status-badge">${escapeHtml(item.status || "Not started")}</span>
                <span class="meta-chip">Created ${escapeHtml(formatDateTime(item.createdAt))}</span>
                <span class="meta-chip">Updated ${escapeHtml(formatDateTime(item.updatedAt || item.createdAt))}</span>
              </div>
            </div>
          </div>
          <div class="todo-notes-box">
            <div class="todo-notes-label">Notes</div>
            <p>${escapeHtml(notes || "No notes recorded.")}</p>
          </div>
        </article>
      `;
    }).join("")
    : '<p class="empty">Patrick has no open priority to-do items right now.</p>';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Patrick Open To-Do Report</title>
  <style>
    body { margin:0; background:#eef2f7; color:#18202a; font-family:Arial, Helvetica, sans-serif; }
    .wrap { max-width:980px; margin:0 auto; background:#ffffff; box-shadow:0 18px 40px rgba(24,32,42,0.08); }
    .header { padding:30px 36px; background:linear-gradient(135deg, #18324d 0%, #244a73 100%); color:#ffffff; }
    .eyebrow { margin:0 0 8px; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; color:#c9d9ec; font-weight:700; }
    .header h1 { margin:0 0 10px; font-size:30px; }
    .header p { margin:0; color:#dbe7f5; }
    .content { padding:28px 36px 38px; }
    .notice { margin:0 0 18px; padding:14px 16px; background:#f3f7fc; border:1px solid #cdddf0; border-radius:10px; line-height:1.5; }
    .metrics { display:grid; grid-template-columns: repeat(4, 1fr); gap:12px; margin:18px 0 24px; }
    .metric { border:1px solid #d9dee7; border-radius:10px; padding:14px; background:#fbfcfe; }
    .metric strong { display:block; font-size:24px; color:#204f86; }
    .metric span { color:#5b6573; font-size:13px; }
    .section-title { display:flex; justify-content:space-between; gap:12px; align-items:flex-end; margin:0 0 14px; padding-bottom:10px; border-bottom:2px solid #d9dee7; }
    .section-title h2 { margin:0; font-size:22px; color:#18324d; }
    .section-title p { margin:4px 0 0; color:#5b6573; font-size:14px; }
    .todo-count { color:#204f86; font-weight:700; font-size:14px; }
    .todo-item { border:1px solid #d9dee7; border-radius:12px; padding:16px; margin-top:14px; background:#ffffff; }
    .todo-item-top { display:flex; gap:14px; align-items:flex-start; }
    .todo-index { width:34px; height:34px; border-radius:999px; background:#eaf1fb; color:#204f86; font-weight:700; display:flex; align-items:center; justify-content:center; flex:0 0 auto; }
    .todo-heading { flex:1; }
    .todo-heading h3 { margin:0 0 8px; font-size:19px; color:#18202a; }
    .todo-meta-row { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
    .status-badge { display:inline-block; padding:5px 10px; border-radius:999px; background:#eef3fb; border:1px solid #c7d7ea; color:#315b8a; font-weight:700; font-size:12px; }
    .meta-chip { display:inline-block; padding:5px 10px; border-radius:999px; background:#f7f9fc; border:1px solid #d9dee7; color:#526173; font-size:12px; }
    .todo-notes-box { margin-top:14px; padding:14px 16px; background:#f8fafc; border:1px solid #e0e6ef; border-radius:10px; }
    .todo-notes-label { font-size:12px; text-transform:uppercase; letter-spacing:0.08em; font-weight:700; color:#5b6573; margin-bottom:8px; }
    .todo-notes-box p { margin:0; line-height:1.55; white-space:pre-wrap; }
    .empty { color:#5b6573; padding:18px 0; }
    .footer { padding: 18px 36px; color: #5b6573; font-size: 12px; border-top: 1px solid #d9dee7; background:#fbfcfe; }
  </style>
</head>
<body>
  <main class="wrap">
    <header class="header">
      <p class="eyebrow">Weekly Open Action Summary</p>
      <h1>Patrick Open To-Do Report</h1>
      <p>Generated ${escapeHtml(formatDateTime(new Date().toISOString()))} | Weekly send schedule: Mondays at 9:30 AM</p>
    </header>
    <section class="content">
      <p class="notice"><strong>Distribution:</strong> This weekly report is sent to Derick, Patrick, and Courtney so everyone sees Patrick's current open priority items, current progress, and any notes that still need attention.</p>
      <div class="metrics">
        ${metricHtml(openItems.length, "open to-do items")}
        ${metricHtml(closedItems.length, "closed to-do items")}
        ${metricHtml(ownerLabel, "owner")}
        ${metricHtml(cardStatus, "card status")}
      </div>
      <div class="section-title">
        <div>
          <h2>Open Priority Items</h2>
          <p>Items remain in their assigned manual order until someone explicitly moves them.</p>
        </div>
        <div class="todo-count">Latest update: ${escapeHtml(latestUpdate ? formatDateTime(latestUpdate) : "None")}</div>
      </div>
      ${itemHtml}
    </section>
    <footer class="footer">Prepared from 3G Tracking and Notifications stored in Firebase Firestore.</footer>
  </main>
</body>
</html>`;
}

function downloadOpenTodoReportHtml() {
  const blob = new Blob([buildOpenTodoReportHtml()], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = buildOpenTodoReportFileName();
  link.click();
  URL.revokeObjectURL(link.href);
  alert("Save the Patrick open to-do report HTML to C:\\Software Developement\\ChatGPT Codex\\Patrick Glanville\\Email if the browser does not save it there automatically.");
}

async function moveFileHandleToArchive(sourceDirectoryHandle, archiveDirectoryHandle, fileName) {
  const fileHandle = await sourceDirectoryHandle.getFileHandle(fileName);
  const file = await fileHandle.getFile();
  const archiveHandle = await archiveDirectoryHandle.getFileHandle(fileName, { create: true });
  const writable = await archiveHandle.createWritable();
  try {
    await writable.write(await file.text());
  } finally {
    await writable.close();
  }
  await sourceDirectoryHandle.removeEntry(fileName);
}

async function saveUrgencyReportToEmailFolder() {
  const helperTriggered = await triggerUrgencyReportHelper();
  if (helperTriggered) return;

  if (typeof window.showDirectoryPicker !== "function") {
    downloadUrgencyReportHtml();
    alert("This browser cannot save directly into the Email folder from the dashboard, so the report was downloaded instead.");
    return;
  }

  try {
    const emailFolderHandle = await window.showDirectoryPicker({
      id: "patrick-glanville-email-folder",
      mode: "readwrite",
      startIn: "documents"
    });
    const archiveFolderHandle = await emailFolderHandle.getDirectoryHandle("Archive", { create: true });
    const currentFileName = buildUrgencyReportFileName();
    const archivedFiles = [];

    for await (const [entryName, entryHandle] of emailFolderHandle.entries()) {
      if (entryHandle.kind !== "file") continue;
      if (!isUrgencyReportFileName(entryName) || entryName === currentFileName) continue;
      await moveFileHandleToArchive(emailFolderHandle, archiveFolderHandle, entryName);
      archivedFiles.push(entryName);
    }

    const reportHandle = await emailFolderHandle.getFileHandle(currentFileName, { create: true });
    const writable = await reportHandle.createWritable();
    try {
      await writable.write(buildUrgencyReportHtml());
    } finally {
      await writable.close();
    }

    const archiveMessage = archivedFiles.length
      ? ` Archived: ${archivedFiles.join(", ")}.`
      : " No older urgency report files needed archiving.";
    alert(`Saved urgency report to ${currentFileName}.${archiveMessage}`);
  } catch (error) {
    if (error?.name === "AbortError") return;
    console.error(error);
    downloadUrgencyReportHtml();
    alert("Direct save to the Email folder was not completed. The report was downloaded instead.");
  }
}

async function triggerUrgencyReportHelper() {
  try {
    const response = await fetch(`${URGENCY_REPORT_HELPER_URL}/run-urgency-report`, {
      method: "POST"
    });
    if (!response.ok) return false;

    const payload = await response.json();
    if (!payload?.ok) return false;

    alert(payload.output || "Urgency report process completed.");
    return true;
  } catch {
    return false;
  }
}

async function savePatrickChangeReportToEmailFolder() {
  const helperTriggered = await triggerPatrickChangeReportHelper();
  if (helperTriggered) return;

  if (typeof window.showDirectoryPicker !== "function") {
    downloadPatrickChangeReportHtml();
    alert("This browser cannot save directly into the Email folder from the dashboard, so the Patrick change report was downloaded instead.");
    return;
  }

  try {
    const emailFolderHandle = await window.showDirectoryPicker({
      id: "patrick-glanville-email-folder",
      mode: "readwrite",
      startIn: "documents"
    });
    const archiveFolderHandle = await emailFolderHandle.getDirectoryHandle("Archive", { create: true });
    const currentFileName = buildPatrickChangeReportFileName();
    const archivedFiles = [];

    for await (const [entryName, entryHandle] of emailFolderHandle.entries()) {
      if (entryHandle.kind !== "file") continue;
      if (!isPatrickChangeReportFileName(entryName) || entryName === currentFileName) continue;
      await moveFileHandleToArchive(emailFolderHandle, archiveFolderHandle, entryName);
      archivedFiles.push(entryName);
    }

    const reportHandle = await emailFolderHandle.getFileHandle(currentFileName, { create: true });
    const writable = await reportHandle.createWritable();
    try {
      await writable.write(buildPatrickChangeReportHtml());
    } finally {
      await writable.close();
    }

    const archiveMessage = archivedFiles.length
      ? ` Archived: ${archivedFiles.join(", ")}.`
      : " No older Patrick change report files needed archiving.";
    alert(`Saved Patrick change report to ${currentFileName}.${archiveMessage}`);
  } catch (error) {
    if (error?.name === "AbortError") return;
    console.error(error);
    downloadPatrickChangeReportHtml();
    alert("Direct save to the Email folder was not completed. The Patrick change report was downloaded instead.");
  }
}

async function triggerPatrickChangeReportHelper() {
  try {
    const response = await fetch(`${URGENCY_REPORT_HELPER_URL}/run-patrick-change-report`, {
      method: "POST"
    });
    if (!response.ok) return false;

    const payload = await response.json();
    if (!payload?.ok) return false;

    alert(payload.output || "Patrick change report process completed.");
    return true;
  } catch {
    return false;
  }
}

function formatAdminBillSmsTime(value) {
  const [hourText, minuteText] = String(value || ADMIN_BILL_SMS_DEFAULT_TIME).split(":");
  const hour = Number(hourText);
  const minute = Number(minuteText);
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) return value;
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${String(minute).padStart(2, "0")} ${suffix}`;
}

function populateAdminBillSmsTimeOptions() {
  if (!adminBillSmsTime || adminBillSmsTime.options.length) return;
  for (let hour = 0; hour < 24; hour += 1) {
    for (const minute of [0, 30]) {
      const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      const option = document.createElement("option");
      option.value = value;
      option.textContent = formatAdminBillSmsTime(value);
      adminBillSmsTime.appendChild(option);
    }
  }
}

function setAdminBillSmsStatus(message) {
  adminBillSmsHelperState.message = message;
  if (adminBillSmsStatus) adminBillSmsStatus.textContent = message;
}

function renderAdminBillSmsControls() {
  if (!adminBillSmsControls) return;
  const isAdmin = isAdminClient();
  if (toggleAdminBillSmsBtn) toggleAdminBillSmsBtn.hidden = !isAdmin;
  const isCollapsed = Boolean(state.hiddenPanels?.adminBillSms);
  adminBillSmsControls.hidden = !isAdmin || isCollapsed;
  if (!isAdmin) return;

  if (adminBillSmsContent) adminBillSmsContent.hidden = false;
  if (toggleAdminBillSmsBtn) {
    toggleAdminBillSmsBtn.textContent = isCollapsed
      ? "Show bill tools"
      : "Hide bill tools";
    toggleAdminBillSmsBtn.setAttribute("aria-expanded", String(!isCollapsed));
  }

  populateAdminBillSmsTimeOptions();
  if (adminBillSmsTime) adminBillSmsTime.value = adminBillSmsHelperState.sendTime;
  const canUseLocalHelper = adminBillSmsHelperState.available && adminBillSmsHelperState.enabled;
  if (sendAdminBillSmsBtn) sendAdminBillSmsBtn.disabled = !canUseLocalHelper;
  if (adminBillSmsTime) adminBillSmsTime.disabled = !canUseLocalHelper;
  setAdminBillSmsStatus(adminBillSmsHelperState.message);

  if (!adminBillSmsHelperState.attempted && !adminBillSmsHelperState.loading) {
    void loadAdminBillSmsSettings();
  }
}

async function loadAdminBillSmsSettings() {
  adminBillSmsHelperState.attempted = true;
  adminBillSmsHelperState.loading = true;
  setAdminBillSmsStatus("Checking local email helper...");
  try {
    const response = await fetch(`${URGENCY_REPORT_HELPER_URL}/admin-bill-sms-config`);
    const payload = await response.json();
    if (!response.ok || !payload?.ok) throw new Error(payload?.message || "Local email helper is unavailable.");
    adminBillSmsHelperState.available = true;
    adminBillSmsHelperState.enabled = Boolean(payload.enabled);
    adminBillSmsHelperState.sendTime = payload.sendTime || ADMIN_BILL_SMS_DEFAULT_TIME;
    setAdminBillSmsStatus(payload.enabled
      ? `Scheduled daily at ${formatAdminBillSmsTime(adminBillSmsHelperState.sendTime)} (${payload.scheduleLabel || "local computer time"}).`
      : "The local Admin bill email notifier is disabled.");
  } catch (error) {
    console.warn("Admin bill email helper is unavailable.", error);
    adminBillSmsHelperState.available = false;
    adminBillSmsHelperState.enabled = false;
    setAdminBillSmsStatus("Available only on the computer running the local email helper.");
  } finally {
    adminBillSmsHelperState.loading = false;
    if (isAdminClient()) renderAdminBillSmsControls();
  }
}

async function sendAdminBillSmsManually() {
  if (!isAdminClient()) return;
  if (sendAdminBillSmsBtn) sendAdminBillSmsBtn.disabled = true;
  setAdminBillSmsStatus("Checking today’s unpaid Admin bills...");
  try {
    const response = await fetch(`${URGENCY_REPORT_HELPER_URL}/run-admin-bill-sms-manual`, { method: "POST" });
    const payload = await response.json();
    if (!response.ok || !payload?.ok) throw new Error(payload?.error || payload?.message || "The email check failed.");
    const output = payload.output || "Admin bill email check completed.";
    setAdminBillSmsStatus(output.replace(/\s+/g, " "));
    alert(output);
  } catch (error) {
    console.error(error);
    setAdminBillSmsStatus("The local email helper could not complete the check.");
    alert("The Admin bill email check is only available on the computer running the local helper.");
  } finally {
    renderAdminBillSmsControls();
  }
}

async function updateAdminBillSmsSchedule() {
  if (!isAdminClient() || !adminBillSmsTime) return;
  const previousTime = adminBillSmsHelperState.sendTime;
  const sendTime = adminBillSmsTime.value;
  adminBillSmsTime.disabled = true;
  setAdminBillSmsStatus("Updating the local email schedule...");
  try {
    const response = await fetch(`${URGENCY_REPORT_HELPER_URL}/set-admin-bill-sms-schedule`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sendTime })
    });
    const payload = await response.json();
    if (!response.ok || !payload?.ok) throw new Error(payload?.error || payload?.message || "Schedule update failed.");
    adminBillSmsHelperState.sendTime = payload.sendTime || sendTime;
    setAdminBillSmsStatus(`Scheduled daily at ${formatAdminBillSmsTime(adminBillSmsHelperState.sendTime)} (local computer time).`);
  } catch (error) {
    console.error(error);
    adminBillSmsHelperState.sendTime = previousTime;
    setAdminBillSmsStatus("The email schedule was not updated. The local helper may not be running.");
    alert("The email schedule could not be updated on this device.");
  } finally {
    renderAdminBillSmsControls();
  }
}

function populateUsers() {
  userSelect.innerHTML = "";
  accountGateSelect.innerHTML = "";
  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = "Select account...";
  userSelect.appendChild(placeholderOption);

  const gatePlaceholderOption = document.createElement("option");
  gatePlaceholderOption.value = "";
  gatePlaceholderOption.textContent = "Select account...";
  accountGateSelect.appendChild(gatePlaceholderOption);

  allowedUsers.forEach(user => {
    const option = document.createElement("option");
    option.value = user.email;
    option.textContent = `${user.name} <${user.email}>`;
    userSelect.appendChild(option);

    const gateOption = option.cloneNode(true);
    accountGateSelect.appendChild(gateOption);
  });
}

function populateClients() {
  if (clientGateSelect) {
    clientGateSelect.innerHTML = "";
    const placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = "Select client...";
    clientGateSelect.appendChild(placeholderOption);
  }
  if (topClientSelect) {
    topClientSelect.innerHTML = "";
    const topPlaceholderOption = document.createElement("option");
    topPlaceholderOption.value = "";
    topPlaceholderOption.textContent = "Select client...";
    topClientSelect.appendChild(topPlaceholderOption);
  }

  Object.values(clientConfigs).forEach(client => {
    const option = document.createElement("option");
    option.value = client.id;
    option.textContent = client.fullName;
    if (clientGateSelect) clientGateSelect.appendChild(option);
    if (topClientSelect) topClientSelect.appendChild(option.cloneNode(true));
  });

  if (topClientSelect) topClientSelect.value = activeClientId || "";
  updateTopClientPinVisibility();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const user = ensureCurrentUser("save a task update");
  if (!user) return;
  const existing = state.tasks.find(item => item.id === fields.id.value);
  const commentText = fields.comment.value.trim();
  const comments = existing?.comments ? [...existing.comments] : [];
  if (commentText) {
    comments.push({
      id: crypto.randomUUID(),
      authorEmail: user.email,
      authorName: user.name,
      createdAt: new Date().toISOString(),
      text: commentText
    });
  }
  const rawTag = fields.tag.value.trim();
  const nextTag = canEditTaskLabels()
    ? (rawTag || "")
    : (existing?.tag || "");
  const nextTagTone = canEditTaskLabels() && nextTag
    ? (fields.tagTone.value || "")
    : (existing?.tagTone || "");
  const task = {
    id: fields.id.value || crypto.randomUUID(),
    title: fields.title.value.trim(),
    category: fields.category.value.trim(),
    owner: fields.owner.value.trim(),
    status: fields.status.value,
    priority: fields.priority.value,
    due: fields.due.value,
    percent: normalizePercent(fields.percent.value),
    completedAt: existing?.completedAt || "",
    next: fields.next.value.trim(),
    notes: fields.notes.value.trim(),
    createdAt: existing?.createdAt || new Date().toISOString(),
    tag: nextTag || undefined,
    tagTone: nextTag ? (nextTagTone || undefined) : undefined,
    comments,
    medications: isMedicationGridTask(existing || { title: fields.title.value.trim() })
      ? normalizeMedicationEntries(existing?.medications)
      : undefined
  };
  normalizeTaskState(task);
  const index = state.tasks.findIndex(item => item.id === task.id);
  if (index >= 0) state.tasks[index] = task;
  else state.tasks.unshift(task);
  recordUpdate(task, buildChangeSummary(existing, task, commentText));
  saveState();
  closeDialog();
  render();
});

document.querySelector("#deleteTaskBtn").addEventListener("click", () => {
  if (!ensureCurrentUser("delete a task")) return;
  const title = fields.title.value || "this task";
  if (!confirm(`Delete "${title}"?`)) return;
  const deletedTask = state.tasks.find(task => task.id === fields.id.value);
  state.tasks = state.tasks.filter(task => task.id !== fields.id.value);
  if (deletedTask) recordUpdate(deletedTask, "Task deleted");
  saveState();
  closeDialog();
  render();
});

document.querySelector("#addTaskBtn").addEventListener("click", () => openTask());
document.querySelector("#closeDialog").addEventListener("click", closeDialog);
document.querySelector("#cancelTaskBtn").addEventListener("click", closeDialog);
document.querySelector("#historyBtn").addEventListener("click", () => {
  renderHistory();
  historyDialog.showModal();
});
document.querySelector("#closeHistoryDialog").addEventListener("click", () => historyDialog.close());
document.querySelector("#closeCommentHistoryDialog").addEventListener("click", () => commentHistoryDialog.close());
document.querySelector("#patrickChangeReportBtn").addEventListener("click", () => {
  renderPatrickChangeReport();
  patrickChangeReportDialog.showModal();
});
document.querySelector("#closePatrickChangeReportDialog").addEventListener("click", () => patrickChangeReportDialog.close());
document.querySelector("#savePatrickChangeReportBtn").addEventListener("click", savePatrickChangeReportToEmailFolder);
document.querySelector("#urgencyReportBtn").addEventListener("click", saveUrgencyReportToEmailFolder);
document.querySelector("#closeUrgencyReportDialog").addEventListener("click", () => urgencyReportDialog.close());
document.querySelector("#emailUrgencyReportBtn").addEventListener("click", emailUrgencyReport);
const emailDashboardReportBtn = document.querySelector("#emailDashboardReportBtn");
if (emailDashboardReportBtn) {
  emailDashboardReportBtn.addEventListener("click", emailUrgencyReport);
}
document.querySelector("#closeMedicationDialog").addEventListener("click", closeMedicationDialog);
document.querySelector("#doneMedicationDialogBtn").addEventListener("click", closeMedicationDialog);
document.querySelector("#htmlEmailUrgencyReportBtn").addEventListener("click", downloadUrgencyReportHtml);
document.querySelector("#htmlEmailDashboardReportBtn").addEventListener("click", downloadUrgencyReportHtml);
searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
priorityFilter.addEventListener("change", render);
categoryFilter.addEventListener("change", render);
togglePatrickWatchBtn.addEventListener("click", () => {
  state.hiddenPanels.patrickWatch = !state.hiddenPanels.patrickWatch;
  saveState();
  renderPatrickWatch();
});
billMonthInput.addEventListener("change", () => {
  syncCurrentBudgetMonth();
  loadBudgetMonth(billMonthInput.value || defaultBillMonth());
  state.billGroupView = defaultBillGroupView(state.billMonth);
  saveState();
  renderBills();
});
if (billPrevMonthBtn) {
  billPrevMonthBtn.addEventListener("click", () => {
    syncCurrentBudgetMonth();
    loadBudgetMonth(shiftMonthString(state.billMonth || defaultBillMonth(), -1));
    state.billGroupView = defaultBillGroupView(state.billMonth);
    saveState();
    renderBills();
  });
}
if (billNextMonthBtn) {
  billNextMonthBtn.addEventListener("click", () => {
    syncCurrentBudgetMonth();
    loadBudgetMonth(shiftMonthString(state.billMonth || defaultBillMonth(), 1));
    state.billGroupView = defaultBillGroupView(state.billMonth);
    saveState();
    renderBills();
  });
}
if (billGroupEarlyBtn) {
  billGroupEarlyBtn.addEventListener("click", () => setBillGroupView("early"));
}
if (billGroupFullBtn) {
  billGroupFullBtn.addEventListener("click", () => setBillGroupView("full"));
}
if (billGroupMidBtn) {
  billGroupMidBtn.addEventListener("click", () => setBillGroupView("mid"));
}
if (billGroupLateBtn) {
  billGroupLateBtn.addEventListener("click", () => setBillGroupView("late"));
}
if (billMBFInput) {
  billMBFInput.addEventListener("input", () => {
    state.monthlyBudgetFund = normalizeMoney(billMBFInput.value);
    syncCurrentBudgetMonth();
    saveState();
    updateBillTotals();
  });
  billMBFInput.addEventListener("change", () => {
    state.monthlyBudgetFund = normalizeMoney(billMBFInput.value);
    syncCurrentBudgetMonth();
    saveState();
    renderBills();
  });
}
const saveBudgetSnapshotBtn = document.querySelector("#saveBudgetSnapshotBtn");
if (saveBudgetSnapshotBtn) {
  saveBudgetSnapshotBtn.addEventListener("click", saveBudgetSnapshot);
}
if (copyBillsToNextMonthBtn) {
  copyBillsToNextMonthBtn.addEventListener("click", copyBillsToNextMonth);
}
if (calculateBillsBtn) {
  calculateBillsBtn.addEventListener("click", calculateAllBillBalances);
}
if (refreshAdminBillsBtn) {
  refreshAdminBillsBtn.addEventListener("click", refreshAdminBills);
}
document.querySelector("#syncAdminBillsBtn")?.addEventListener("click", requestRemoteClientRefresh);
if (adminBillSimulationBtn) {
  adminBillSimulationBtn.addEventListener("click", openAdminBillSimulation);
}
if (toggleAdminProposedPreviewBtn) {
  toggleAdminProposedPreviewBtn.addEventListener("click", () => {
    if (!isAdminClient()) return;
    adminProposedPreviewActive = !adminProposedPreviewActive;
    renderBills();
  });
}
if (adminCreditCardFinderBtn) {
  adminCreditCardFinderBtn.addEventListener("click", openAdminCreditCardFinder);
}
if (zoomOutAdminCreditCardFinderBtn && adminCreditCardFinderDialog) {
  zoomOutAdminCreditCardFinderBtn.addEventListener("click", () => {
    const isZoomedOut = adminCreditCardFinderDialog.classList.toggle("is-zoomed-out");
    zoomOutAdminCreditCardFinderBtn.textContent = isZoomedOut ? "Reset Zoom" : "Zoom Out";
  });
}
if (calculateAdminCreditCardFinderBtn) {
  calculateAdminCreditCardFinderBtn.addEventListener("click", () => renderAdminCreditCardFinderResults(normalizeCurrencyCell(adminCreditCardCharge?.value)));
}
if (adminCreditCardCharge) {
  adminCreditCardCharge.addEventListener("keydown", event => {
    if (event.key === "Enter") renderAdminCreditCardFinderResults(normalizeCurrencyCell(adminCreditCardCharge.value));
  });
}
if (closeAdminCreditCardFinderDialogBtn && adminCreditCardFinderDialog) {
  closeAdminCreditCardFinderDialogBtn.addEventListener("click", () => adminCreditCardFinderDialog.close());
}
if (closeAdminBillSimulationDialogBtn && adminBillSimulationDialog) {
  closeAdminBillSimulationDialogBtn.addEventListener("click", () => adminBillSimulationDialog.close());
}
if (adminMonthlyExpendituresBtn) {
  adminMonthlyExpendituresBtn.addEventListener("click", openAdminMonthlyExpenditures);
}
if (closeAdminMonthlyExpendituresDialogBtn && adminMonthlyExpendituresDialog) {
  closeAdminMonthlyExpendituresDialogBtn.addEventListener("click", () => adminMonthlyExpendituresDialog.close());
}
if (addAdminMonthlyExpenditureBtn) {
  addAdminMonthlyExpenditureBtn.addEventListener("click", addAdminMonthlyExpenditure);
}
if (saveAdminMonthlyExpendituresBtn) {
  saveAdminMonthlyExpendituresBtn.addEventListener("click", () => {
    showExpenditureSaveFeedback(saveAdminMonthlyExpendituresBtn, saveAdminMonthlyExpenditures());
  });
}
if (importAdminMonthlyExpendituresBtn) {
  importAdminMonthlyExpendituresBtn.addEventListener("click", importAdminMonthlyExpendituresFromFolder);
}
if (restoreAdminMonthlyExpendituresBtn) {
  restoreAdminMonthlyExpendituresBtn.addEventListener("click", restoreAdminMonthlyExpendituresFromBackup);
}
if (cellphoneBillingHistoryBtn) {
  cellphoneBillingHistoryBtn.addEventListener("click", openCellphoneBillingHistory);
}
if (adminNotesRemindersBtn) {
  adminNotesRemindersBtn.addEventListener("click", openAdminNotesReminders);
}
if (closeAdminNotesRemindersDialogBtn && adminNotesRemindersDialog) {
  closeAdminNotesRemindersDialogBtn.addEventListener("click", () => adminNotesRemindersDialog.close());
}
if (closeCellphoneBillingHistoryDialogBtn && cellphoneBillingHistoryDialog) {
  closeCellphoneBillingHistoryDialogBtn.addEventListener("click", () => cellphoneBillingHistoryDialog.close());
}
if (closeBillBalanceHistoryDialogBtn && billBalanceHistoryDialog) {
  closeBillBalanceHistoryDialogBtn.addEventListener("click", () => billBalanceHistoryDialog.close());
}
document.querySelector("#previousBillBalanceHistory")?.addEventListener("click", () => navigateBillBalanceHistory(-1));
document.querySelector("#nextBillBalanceHistory")?.addEventListener("click", () => navigateBillBalanceHistory(1));
document.addEventListener("click", event => {
  if (event.target.closest(".all-bill-history-launch")) {
    event.stopPropagation();
    openAllBillBalanceHistory();
  }
});
document.querySelector("#closeAllBillBalanceHistoryDialog")?.addEventListener("click", () => allBillBalanceHistoryDialog?.close());
document.querySelector("#closeAllBillDetailDialog")?.addEventListener("click", () => allBillDetailDialog?.close());
billBalanceHistoryBody?.addEventListener("change", event => {
  if (event.target.matches("[data-bill-history-range]")) {
    billBalanceHistoryRange = event.target.value;
    renderBillBalanceHistoryDialog();
  }
  if (event.target.matches("[data-bill-history-year]")) {
    billBalanceHistoryYear = event.target.value;
    renderBillBalanceHistoryDialog();
  }
  if (event.target.matches("[data-bill-history-half]")) {
    billBalanceHistoryHalf = event.target.value;
    renderBillBalanceHistoryDialog();
  }
});
allBillDetailBody?.addEventListener("change", event => {
  if (event.target.matches("[data-all-detail-year]")) {
    allBillDetailYear = event.target.value;
    renderAllBillDetailDialog();
  }
});
allBillDetailBody?.addEventListener("click", event => {
  const metric = event.target.closest("[data-detail-metric]")?.dataset.detailMetric;
  if (metric) { activeAllBillDetailMetric = metric; renderAllBillDetailDialog(); return; }
  const month = event.target.closest("[data-detail-month]")?.dataset.detailMonth;
  if (month) showAllBillDetailPoint(month);
});
allBillDetailBody?.addEventListener("pointerover", event => {
  const month = event.target.closest("[data-detail-month]")?.dataset.detailMonth;
  if (month) showAllBillDetailPoint(month);
});
allBillDetailBody?.addEventListener("keydown", event => {
  const month = event.target.closest("[data-detail-month]")?.dataset.detailMonth;
  if (month && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); showAllBillDetailPoint(month); }
});
document.querySelector("#toggleAllBillHistoryFullscreen")?.addEventListener("click", event => {
  const fullScreen = allBillBalanceHistoryDialog.classList.toggle("is-fullscreen");
  event.currentTarget.textContent = fullScreen ? "Exit full screen" : "Full screen";
  event.currentTarget.setAttribute("aria-pressed", String(fullScreen));
  renderAllBillBalanceHistoryDialog();
});
window.addEventListener("resize", () => {
  if (allBillBalanceHistoryDialog?.open && allBillBalanceHistoryDialog.classList.contains("is-fullscreen") && allBillHistoryChartType === "lines") renderAllBillBalanceHistoryDialog();
});
allBillBalanceHistoryBody?.addEventListener("change", event => {
  if (event.target.matches("[data-all-history-year]")) {
    allBillHistoryYear = event.target.value;
    renderAllBillBalanceHistoryDialog();
    return;
  }
  if (event.target.matches("[data-scenario-months]")) {
    allBillScenarioMonths = Number(event.target.value) || 12;
    renderAllBillBalanceHistoryDialog();
    return;
  }
  if (event.target.matches("[data-scenario-cash]")) {
    allBillScenarioCashRedirect = Number(event.target.value) || 0;
    renderAllBillBalanceHistoryDialog();
    return;
  }
  if (event.target.matches("[data-scenario-focus]")) {
    allBillScenarioFocus.set(Number(event.target.dataset.scenarioFocus), event.target.value);
    renderAllBillBalanceHistoryDialog();
    return;
  }
  const checkbox = event.target.closest("[data-all-history-key]");
  if (!checkbox) return;
  if (checkbox.checked) selectedAllBillHistoryKeys.add(checkbox.dataset.allHistoryKey);
  else selectedAllBillHistoryKeys.delete(checkbox.dataset.allHistoryKey);
  renderAllBillBalanceHistoryDialog();
});
allBillBalanceHistoryBody?.addEventListener("click", event => {
  const monthlyBill = event.target.closest("[data-monthly-change-key]");
  if (monthlyBill) {
    openAllBillDetail(monthlyBill.dataset.monthlyChangeKey, "actual");
    return;
  }
  const scenarioTipTarget = event.target.closest("[data-scenario-tip]");
  if (scenarioTipTarget) { allBillAmountTooltipPinned = true; showAllBillScenarioTooltip(scenarioTipTarget); }
  else hideAllBillScenarioTooltip();
  if (event.target.closest("[data-scenario-reset]")) {
    allBillScenarioFocus.clear();
    renderAllBillBalanceHistoryDialog();
    return;
  }
  const chartButton = event.target.closest("[data-all-history-chart]");
  if (chartButton) {
    allBillHistoryChartType = chartButton.dataset.allHistoryChart;
    renderAllBillBalanceHistoryDialog();
    return;
  }
  const scaleButton = event.target.closest("[data-all-history-scale]");
  if (scaleButton) {
    allBillHistoryScale = scaleButton.dataset.allHistoryScale;
    renderAllBillBalanceHistoryDialog();
    return;
  }
  const action = event.target.closest("[data-all-history-action]")?.dataset.allHistoryAction;
  if (action) {
    const available = getAllBillBalanceSeries().filter(item => allBillHistoryChartType === "payment" ? item.history.length : item.baseline && (allBillHistoryChartType !== "interest" || item.history.some(point => point.hasApr)));
    selectedAllBillHistoryKeys = new Set(available.filter(item => {
      if (action === "show") return true;
      const values = allBillHistoryChartType === "payment"
        ? item.history.map(point => point.paidAmount)
        : allBillHistoryChartType === "interest"
        ? item.history.filter(point => point.hasApr).map(point => point.estimatedInterest)
        : item.points.map(point => point.value);
      if (values.length < 2) return false;
      return action === "falling" ? values.at(-1) < values[0] : action === "rising" && values.at(-1) > values[0];
    }).map(item => item.key));
    renderAllBillBalanceHistoryDialog();
  }
  const point = event.target.closest("[data-history-key][data-history-month]");
  if (point) showAllBillHistoryPoint(point);
  const interestPoint = event.target.closest("[data-interest-key][data-interest-month]");
  if (interestPoint) showAllBillInterestPoint(interestPoint);
  const paymentPoint = event.target.closest("[data-payment-key][data-payment-month]");
  if (paymentPoint) showAllBillPaymentPoint(paymentPoint);
  const chart = event.target.closest("[data-detail-key], [data-series-key]");
  if (chart && chart.closest(".all-bill-history-plot")) openAllBillDetail(chart.dataset.detailKey || chart.dataset.seriesKey, allBillHistoryChartType === "interest" ? "interest" : allBillHistoryChartType === "payment" ? "payment" : "index");
});
allBillBalanceHistoryBody?.addEventListener("pointerover", event => {
  const target = event.target.closest("[data-scenario-tip]");
  if (target) showAllBillScenarioTooltip(target);
});
allBillBalanceHistoryBody?.addEventListener("pointerout", event => {
  if (!allBillAmountTooltipPinned && event.target.closest("[data-scenario-tip]")) hideAllBillScenarioTooltip();
});
allBillBalanceHistoryBody?.addEventListener("keydown", event => {
  if (event.key === "Escape") { hideAllBillScenarioTooltip(); return; }
  const target = event.target.closest("[data-scenario-tip]");
  if (target && ["Enter", " "].includes(event.key)) {
    event.preventDefault();
    allBillAmountTooltipPinned = true;
    showAllBillScenarioTooltip(target);
  }
});
allBillBalanceHistoryBody?.addEventListener("focusin", event => {
  const target = event.target.closest("[data-scenario-tip]");
  if (target) showAllBillScenarioTooltip(target);
});
allBillBalanceHistoryBody?.addEventListener("focusout", event => {
  if (!allBillAmountTooltipPinned && event.target.closest("[data-scenario-tip]")) hideAllBillScenarioTooltip();
});
document.addEventListener("pointerdown", event => {
  if (allBillAmountTooltipPinned && !event.target.closest("[data-scenario-tip], #allBillScenarioTooltip")) hideAllBillScenarioTooltip();
});
allBillBalanceHistoryBody?.addEventListener("pointerover", event => {
  const point = event.target.closest("[data-history-key][data-history-month]");
  if (point) showAllBillHistoryPoint(point);
  const interestPoint = event.target.closest("[data-interest-key][data-interest-month]");
  if (interestPoint) showAllBillInterestPoint(interestPoint);
  const paymentPoint = event.target.closest("[data-payment-key][data-payment-month]");
  if (paymentPoint) showAllBillPaymentPoint(paymentPoint);
  const legend = event.target.closest("[data-legend-key]");
  if (legend) allBillBalanceHistoryBody.querySelectorAll("[data-series-key]").forEach(line => line.classList.toggle("is-dimmed", line.dataset.seriesKey !== legend.dataset.legendKey));
});
allBillBalanceHistoryBody?.addEventListener("pointerout", event => {
  const legend = event.target.closest("[data-legend-key]");
  if (legend && !legend.contains(event.relatedTarget)) allBillBalanceHistoryBody.querySelectorAll("[data-series-key]").forEach(line => line.classList.remove("is-dimmed"));
});
function showAllBillHistoryPoint(point) {
  const series = getAllBillBalanceSeries().find(item => item.key === point.dataset.historyKey);
  const value = series?.points.find(entry => entry.month === point.dataset.historyMonth);
  const detail = document.querySelector("#allBillHistoryPointDetail");
  if (value && detail) detail.textContent = `${series.name} · ${formatBudgetMonthLabel(value.month)} · $${value.value.toFixed(2)} per $100 starting balance · actual ${formatCurrency(value.actual)}`;
}
function showAllBillInterestPoint(point) {
  const series = getAllBillBalanceSeries().find(item => item.key === point.dataset.interestKey);
  const value = series?.history.find(entry => entry.month === point.dataset.interestMonth);
  const detail = document.querySelector("#allBillHistoryPointDetail");
  if (value && detail) detail.textContent = `${series.name} · ${formatBudgetMonthLabel(value.month)} · estimated interest ${formatCurrency(value.estimatedInterest)} at ${value.apr.toFixed(2)}% APR on ${formatCurrency(value.previousBalance)} previous balance`;
}
function showAllBillPaymentPoint(point) {
  const series = getAllBillBalanceSeries().find(item => item.key === point.dataset.paymentKey);
  const value = series?.history.find(entry => entry.month === point.dataset.paymentMonth);
  const detail = document.querySelector("#allBillHistoryPointDetail");
  if (value && detail) detail.textContent = `${series.name} · ${formatBudgetMonthLabel(value.month)} · payment made ${formatCurrency(value.paidAmount)} · current balance ${formatCurrency(value.currentBalance)}`;
}
if (saveAdminBillSimulationBtn) {
  saveAdminBillSimulationBtn.addEventListener("click", saveAdminBillSimulationProjectionTable);
}
if (applyAdminBillSimulationBtn) {
  applyAdminBillSimulationBtn.addEventListener("click", applyAdminBillSimulation);
}
if (exitAdminBillSimulationBtn) {
  exitAdminBillSimulationBtn.addEventListener("click", exitAdminBillSimulation);
}
if (monthlyBillsReportBtn) {
  monthlyBillsReportBtn.addEventListener("click", downloadMonthlyBillsReportHtml);
}
if (balanceProgressReportBtn) {
  balanceProgressReportBtn.addEventListener("click", downloadAdminBalanceProgressReportHtml);
}
if (toggleAdminBillSmsBtn) {
  toggleAdminBillSmsBtn.addEventListener("click", () => {
    if (!isAdminClient()) return;
    state.hiddenPanels.adminBillSms = !state.hiddenPanels.adminBillSms;
    saveState();
    renderAdminBillSmsControls();
  });
}
if (sendAdminBillSmsBtn) {
  sendAdminBillSmsBtn.addEventListener("click", sendAdminBillSmsManually);
}
if (adminBillSmsTime) {
  adminBillSmsTime.addEventListener("change", updateAdminBillSmsSchedule);
}
if (assignDueDatesBtn) {
  assignDueDatesBtn.addEventListener("click", assignDueDatesFromPreviousMonth);
}
if (undoCopyBillsToNextMonthBtn) {
  undoCopyBillsToNextMonthBtn.addEventListener("click", undoCopyBillsToNextMonth);
}
if (upcomingBillsBanner) {
  upcomingBillsBanner.addEventListener("click", openUpcomingBillsDialog);
  upcomingBillsBanner.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openUpcomingBillsDialog();
    }
  });
}
if (closeUpcomingBillsDialogBtn && upcomingBillsDialog) {
  closeUpcomingBillsDialogBtn.addEventListener("click", () => upcomingBillsDialog.close());
}
if (closeBillColumnSumDialogBtn && billColumnSumDialog) {
  closeBillColumnSumDialogBtn.addEventListener("click", () => billColumnSumDialog.close());
}
if (viewBillAuditBtn && billAuditDialog) {
  viewBillAuditBtn.addEventListener("click", () => {
    renderBillAuditDialog();
    billAuditDialog.showModal();
  });
}
if (reviewBillSyncAlertBtn && billAuditDialog) {
  reviewBillSyncAlertBtn.addEventListener("click", () => {
    renderBillAuditDialog(true);
    billAuditDialog.showModal();
  });
}
if (pullLatestSyncAlertBtn) {
  pullLatestSyncAlertBtn.addEventListener("click", () => {
    requestRemoteClientRefresh();
  });
}
if (restoreBillSnapshotBtn && billSnapshotDialog) {
  restoreBillSnapshotBtn.addEventListener("click", () => {
    renderBillSnapshotDialog();
    billSnapshotDialog.showModal();
  });
}
if (restoreBillSyncAlertBtn) {
  restoreBillSyncAlertBtn.addEventListener("click", async () => {
    if (!activeClientId) {
      alert("Choose a client first.");
      return;
    }
    if (!jsonBackupHandle) {
      alert("Choose a backup JSON first so a trusted snapshot is available.");
      return;
    }
    if (!currentJsonBackupPayload) {
      await openJsonBackupViewer();
    }
    if (!currentJsonBackupPayload) return;
    const { fromPoint } = getJsonBackupComparisonSelection(currentJsonBackupPayload);
    if (!fromPoint?.id) {
      alert("No previous trusted snapshot is available yet.");
      return;
    }
    restoreJsonBackupComparisonFromPoint(fromPoint.id);
  });
}
if (dismissBillSyncAlertBtn) {
  dismissBillSyncAlertBtn.addEventListener("click", () => {
    billSyncAlertState = null;
    renderBillSyncAlert();
  });
}
if (closeBillAuditDialogBtn && billAuditDialog) {
  closeBillAuditDialogBtn.addEventListener("click", () => billAuditDialog.close());
}
if (closeJsonBackupViewerDialogBtn && jsonBackupViewerDialog) {
  closeJsonBackupViewerDialogBtn.addEventListener("click", () => jsonBackupViewerDialog.close());
}
if (jsonBackupViewerDialog) {
  jsonBackupViewerDialog.addEventListener("close", () => {
    // Keep the selected backup in memory for targeted restores after close.
  });
}
if (jsonBackupViewerBody) {
  jsonBackupViewerBody.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const restoreButton = target.closest("#restoreJsonBackupFromSnapshotBtn");
    if (restoreButton) {
      restoreJsonBackupComparisonFromPoint(restoreButton.dataset.pointId || "");
      return;
    }
    const repairButton = target.closest("#repairFirebaseFromBackupBtn");
    if (repairButton) repairFirebaseFromJsonBackup(repairButton.dataset.pointId || "");
  });
  jsonBackupViewerBody.addEventListener("change", event => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    if (!currentJsonBackupPayload) return;
    if (target.id === "jsonBackupCompareFrom") {
      currentJsonBackupComparison = {
        ...currentJsonBackupComparison,
        fromId: target.value
      };
      renderJsonBackupViewerBody(currentJsonBackupPayload);
      return;
    }
    if (target.id === "jsonBackupCompareTo") {
      currentJsonBackupComparison = {
        ...currentJsonBackupComparison,
        toId: target.value
      };
      renderJsonBackupViewerBody(currentJsonBackupPayload);
    }
  });
}
if (closeBillSnapshotDialogBtn && billSnapshotDialog) {
  closeBillSnapshotDialogBtn.addEventListener("click", () => billSnapshotDialog.close());
}
if (billSnapshotBody) {
  billSnapshotBody.addEventListener("click", event => {
    const restoreButton = event.target.closest(".restore-bill-snapshot-btn");
    if (!restoreButton) return;
    restoreBillSnapshot(restoreButton.dataset.snapshotId || "");
  });
}
if (toggleHiddenBillsBtn) {
  toggleHiddenBillsBtn.addEventListener("click", () => {
    state.hiddenBillsExpanded = !state.hiddenBillsExpanded;
    saveState();
    renderBills();
  });
}
document.querySelector("#addBillBtn").addEventListener("click", () => {
  if (!ensureCurrentUser("add a bill")) return;
  const month = state.billMonth || defaultBillMonth();
  ensureMonthlyBudgetState(month);
  captureBillSnapshot("Before adding monthly bill", month);
  const newBill = {
    id: crypto.randomUUID(),
    name: "",
    amount: 0,
    due: "",
    status: "Unpaid",
    notes: "Pending"
  };
  const deletedBillNames = new Set(state.monthlyBudgets[month]?.deletedBillNames || []);
  deletedBillNames.delete("");
  state.monthlyBudgets[month].deletedBillNames = Array.from(deletedBillNames);
  state.bills.push(newBill);
  if (document.body.dataset.deviceLayout === "phone") {
    mobileBillView.filter = "all";
    mobileBillView.billId = newBill.id;
  }
  syncCurrentBudgetMonth();
  recordHistoryEntry({
    itemType: "bill",
    itemId: newBill.id,
    title: historyTitleFor("bill", "Untitled bill"),
    summary: "Monthly bill added",
    status: newBill.status,
    percent: percentFromBillStatus(newBill.status)
  });
  saveState();
  renderBills();
});
toggleBillsBtn.addEventListener("click", () => {
  state.hiddenPanels.bills = !state.hiddenPanels.bills;
  saveState();
  renderPanelVisibility();
});
if (toggleBillsPopoutBtn) {
  toggleBillsPopoutBtn.addEventListener("click", () => {
    budgetPanel.classList.toggle("budget-panel-popout");
    const isPoppedOut = budgetPanel.classList.contains("budget-panel-popout");
    toggleBillsPopoutBtn.textContent = isPoppedOut ? "Dock" : "Pop Out";
    toggleBillsPopoutBtn.setAttribute("aria-pressed", String(isPoppedOut));
    document.body.classList.toggle("budget-panel-open", isPoppedOut);
  });
}
if (toggleBillsCompactBtn) {
  toggleBillsCompactBtn.addEventListener("click", () => {
    state.billsCompactView = !state.billsCompactView;
    saveState();
    renderBills();
  });
}
if (togglePayoffDateColumnsBtn) {
  togglePayoffDateColumnsBtn.addEventListener("click", () => {
    state.showPayoffDateColumns = !state.showPayoffDateColumns;
    saveState();
    renderBills();
  });
}
if (adminTabletGridViewBtn) {
  adminTabletGridViewBtn.addEventListener("click", () => {
    state.adminTabletGridView = !state.adminTabletGridView;
    saveState();
    renderBills();
  });
}
if (toggleBudgetSnapshotsBtn) {
  toggleBudgetSnapshotsBtn.addEventListener("click", () => {
    state.hiddenPanels.budgetSnapshots = !state.hiddenPanels.budgetSnapshots;
    saveState();
    renderPanelVisibility();
  });
}
document.querySelector("#addLifeAdminNoteBtn").addEventListener("click", () => {
  if (!ensureCurrentUser("add a Patrick to-do note")) return;
  const newNote = {
    id: crypto.randomUUID(),
    item: "",
    due: "",
    status: "Open",
    notes: ""
  };
  state.lifeAdminNotes.push(newNote);
  recordHistoryEntry({
    itemType: "lifeAdmin",
    itemId: newNote.id,
    title: historyTitleFor("lifeAdmin", "Untitled note"),
    summary: "Patrick to-do note added",
    status: newNote.status,
    percent: percentFromLifeAdminStatus(newNote.status)
  });
  saveState();
  renderLifeAdminNotes();
});
toggleLifeAdminBtn.addEventListener("click", () => {
  state.hiddenPanels.lifeAdmin = !state.hiddenPanels.lifeAdmin;
  saveState();
  renderPanelVisibility();
});
if (workScheduleEntryBtn) {
  workScheduleEntryBtn.addEventListener("click", () => openWorkScheduleDialog());
}
if (toggleWorkScheduleBtn) {
  toggleWorkScheduleBtn.addEventListener("click", () => {
    state.hiddenPanels.workSchedule = !state.hiddenPanels.workSchedule;
    saveState();
    renderWorkSchedule();
  });
}
if (workSchedulePrevBtn) {
  workSchedulePrevBtn.addEventListener("click", () => selectAdjacentWorkSchedule(1));
}
if (workScheduleNextBtn) {
  workScheduleNextBtn.addEventListener("click", () => selectAdjacentWorkSchedule(-1));
}
if (newWorkScheduleBtn) {
  newWorkScheduleBtn.addEventListener("click", () => openWorkScheduleDialog({ createNext: true }));
}
if (workScheduleSelect) {
  workScheduleSelect.addEventListener("change", () => {
    workScheduleSelect.dataset.selectedId = workScheduleSelect.value;
    renderWorkSchedule();
  });
}
if (workScheduleWeekStart) {
  workScheduleWeekStart.addEventListener("change", () => {
    const existingEntries = Array.from(workScheduleEntryRows.querySelectorAll(".work-schedule-entry-row")).map((row, index) => ({
      day: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][index],
      shift: row.querySelector(".work-schedule-shift")?.value || "Off",
      hours: row.querySelector(".work-schedule-hours")?.value || 0
    }));
    renderWorkScheduleEntryRows(workScheduleWeekStart.value, existingEntries);
    if (!workScheduleReceivedOn.value) workScheduleReceivedOn.value = scheduleDateForOffset(workScheduleWeekStart.value, 4);
  });
}
if (workScheduleEntryRows) {
  workScheduleEntryRows.addEventListener("change", event => {
    if (!event.target.matches(".work-schedule-shift")) return;
    const row = event.target.closest(".work-schedule-entry-row");
    const hoursInput = row?.querySelector(".work-schedule-hours");
    const workingHours = getShiftWorkingHours(event.target.value);
    if (hoursInput && workingHours !== null) hoursInput.value = String(workingHours);
  });
}
if (workScheduleForm) {
  workScheduleForm.addEventListener("submit", event => {
    event.preventDefault();
    if (activeClientId !== "patrick") return;
    const weekStart = workScheduleWeekStart.value;
    if (!weekStart) return;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const entries = Array.from(workScheduleEntryRows.querySelectorAll(".work-schedule-entry-row")).map((row, index) => {
      const shift = row.querySelector(".work-schedule-shift")?.value.trim() || "Off";
      const calculatedHours = getShiftWorkingHours(shift);
      return {
        day: days[index],
        date: row.querySelector(".work-schedule-date")?.value || scheduleDateForOffset(weekStart, index),
        shift,
        hours: calculatedHours === null
          ? Math.max(0, Number(row.querySelector(".work-schedule-hours")?.value) || 0)
          : calculatedHours
      };
    });
    const schedules = normalizeWorkSchedules(state.workSchedules);
    const existingIndex = schedules.findIndex(schedule => schedule.weekStart === weekStart);
    const previousSchedule = existingIndex >= 0 ? schedules[existingIndex] : null;
    const changedDays = previousSchedule && weekStart === currentWorkWeekStart()
      ? entries.filter((entry, index) => Number(entry.hours) !== Number(previousSchedule.entries[index]?.hours || 0)).map(entry => entry.day)
      : [];
    const totalHours = scheduleEntries => scheduleEntries.reduce((sum, entry) => sum + Number(entry.hours || 0), 0);
    const updated = {
      id: existingIndex >= 0 ? schedules[existingIndex].id : crypto.randomUUID(),
      weekStart,
      receivedOn: workScheduleReceivedOn.value || scheduleDateForOffset(weekStart, 4),
      createdAt: existingIndex >= 0 ? schedules[existingIndex].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      hoursChange: changedDays.length ? {
        changedAt: new Date().toISOString(),
        beforeTotal: totalHours(previousSchedule.entries),
        afterTotal: totalHours(entries),
        changedDays
      } : previousSchedule?.hoursChange || null,
      entries
    };
    if (existingIndex >= 0) schedules[existingIndex] = updated;
    else schedules.push(updated);
    state.workSchedules = normalizeWorkSchedules(schedules);
    workScheduleSelect.dataset.selectedId = updated.id;
    recordHistoryEntry({ itemType: "workSchedule", itemId: updated.id, title: "Weekly Work Schedule", summary: `Work schedule saved for week of ${weekStart}`, status: "Updated", percent: 0 });
    saveState();
    closeWorkScheduleDialog();
    render();
  });
}
document.querySelector("#closeWorkScheduleDialog")?.addEventListener("click", closeWorkScheduleDialog);
document.querySelector("#cancelWorkScheduleDialog")?.addEventListener("click", closeWorkScheduleDialog);
if (momMedicationRefillBtn) {
  momMedicationRefillBtn.addEventListener("click", () => {
    if (!canAccessMomMedicationRefill()) return;
    if (!state.momMedicationRefill) {
      window.alert("Mom's medication list is still loading. Please try again in a moment.");
      return;
    }
    state.hiddenPanels.momMedication = false;
    saveState();
    renderMomMedicationRefill();
    momMedicationPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
if (toggleMomMedicationBtn) {
  toggleMomMedicationBtn.addEventListener("click", () => {
    if (!canAccessMomMedicationRefill()) return;
    state.hiddenPanels.momMedication = !state.hiddenPanels.momMedication;
    saveState();
    renderMomMedicationRefill();
  });
}
if (markMomMedicationRefilledBtn) {
  markMomMedicationRefilledBtn.addEventListener("click", () => {
    if (!canAccessMomMedicationRefill()) return;
    const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
    plan.lastRefillDate = new Date().toISOString().slice(0, 10);
    plan.updatedAt = new Date().toISOString();
    state.momMedicationRefill = plan;
    recordHistoryEntry({
      itemType: "momMedication",
      itemId: "mom-ideerfit-refill",
      title: "Mom's IDeerFit Refill Tracker",
      summary: `IDeerFit refill marked complete for ${plan.lastRefillDate}`,
      status: "Updated",
      percent: 0
    });
    saveState();
    renderMomMedicationRefill();
  });
}
if (addMomMedicationBtn) {
  addMomMedicationBtn.addEventListener("click", () => {
    if (!canAccessMomMedicationRefill()) return;
    const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
    const medication = { id: crypto.randomUUID(), medication: "", dosage: "", frequency: "", timeOfDay: "", condition: "", prescriber: "", notes: "" };
    plan.medications.push(medication);
    plan.updatedAt = new Date().toISOString();
    state.momMedicationRefill = plan;
    recordHistoryEntry({ itemType: "momMedication", itemId: medication.id, title: "Mom's IDeerFit Refill Tracker", summary: "Medication added", status: "Updated", percent: 0 });
    saveState();
    renderMomMedicationRefill();
    momMedicationRows?.querySelector(`tr[data-mom-medication-id="${medication.id}"] input`)?.focus();
  });
}
function saveMomMedicationPlanChange(summary, itemId = "mom-ideerfit-refill") {
  const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
  plan.updatedAt = new Date().toISOString();
  state.momMedicationRefill = plan;
  recordHistoryEntry({ itemType: "momMedication", itemId, title: "Mom's IDeerFit Refill Tracker", summary, status: "Updated", percent: 0 });
  saveState();
}
if (momMedicationLastRefill) {
  momMedicationLastRefill.addEventListener("change", () => {
    const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
    plan.lastRefillDate = normalizeMomRefillDate(momMedicationLastRefill.value) || plan.lastRefillDate;
    state.momMedicationRefill = plan;
    saveMomMedicationPlanChange("Last IDeerFit refill date updated");
    renderMomMedicationRefill();
  });
}
if (momMedicationFrequencyDays) {
  momMedicationFrequencyDays.addEventListener("change", () => {
    const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
    plan.frequencyDays = Math.max(1, Number(momMedicationFrequencyDays.value) || 14);
    state.momMedicationRefill = plan;
    saveMomMedicationPlanChange("IDeerFit refill cadence updated");
    renderMomMedicationRefill();
  });
}
if (momMedicationRows) {
  momMedicationRows.addEventListener("change", event => {
    const field = event.target?.dataset?.momMedicationField;
    const row = event.target?.closest("tr[data-mom-medication-id]");
    if (!field || !row) return;
    const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
    const medication = plan.medications.find(item => item.id === row.dataset.momMedicationId);
    if (!medication) return;
    const value = event.target.value;
    if (medication[field] === value) return;
    medication[field] = value;
    state.momMedicationRefill = plan;
    saveMomMedicationPlanChange(`${field === "notes" ? "Notes" : field} updated for ${medication.medication || "medication"}`, medication.id);
  });
  momMedicationRows.addEventListener("click", event => {
    const button = event.target.closest("[data-mom-medication-action='remove']");
    const row = event.target.closest("tr[data-mom-medication-id]");
    if (!button || !row) return;
    const plan = normalizeMomMedicationRefill(state.momMedicationRefill, true);
    const medication = plan.medications.find(item => item.id === row.dataset.momMedicationId);
    plan.medications = plan.medications.filter(item => item.id !== row.dataset.momMedicationId);
    state.momMedicationRefill = plan;
    saveMomMedicationPlanChange(`Medication removed: ${medication?.medication || "Unnamed medication"}`, row.dataset.momMedicationId);
    renderMomMedicationRefill();
  });
}
userSelect.addEventListener("change", () => {
  requestUserSwitch(userSelect.value);
});

if (toggleCurrentUserBtn) {
  toggleCurrentUserBtn.addEventListener("click", () => {
    currentUserCollapsed = !currentUserCollapsed;
    updateClientChrome();
  });
}

function openClientSwitcher() {
  if (topClientSelect) {
    if (typeof topClientSelect.showPicker === "function") {
      topClientSelect.showPicker();
    } else {
      topClientSelect.focus();
    }
    return;
  }
  showClientGate("Choose which client dashboard to open. Protected client dashboards require an access code.");
}

window.openClientSwitcher = openClientSwitcher;

if (clientSwitchBtn) {
  clientSwitchBtn.addEventListener("click", openClientSwitcher);
}

function isAppleMobileDevice() {
  const userAgent = navigator.userAgent || "";
  const touchCapableMac = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod/i.test(userAgent) || touchCapableMac;
}

function isAppleTabletDevice() {
  const userAgent = navigator.userAgent || "";
  return /iPad/i.test(userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function detectDeviceLayout() {
  // Apple devices receive the purpose-built touch layout. Compact remains an
  // optional manual view for people who specifically prefer a spreadsheet.
  if (isAppleMobileDevice()) return isAppleTabletDevice() ? "tablet" : "phone";
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  if (viewportWidth <= 680) return "phone";
  if (viewportWidth <= 1100 || window.matchMedia("(pointer: coarse)").matches) return "tablet";
  return "desktop";
}

function getDeviceLayoutMode() {
  const storedMode = localStorage.getItem("threeGTrackingDeviceViewMode") || "auto";
  // Migrate the old iPhone-only Compact preference once; people can still
  // explicitly choose Compact afterward if that spreadsheet view is wanted.
  if (isAppleMobileDevice() && storedMode === "compact" && !localStorage.getItem("threeGTrackingMobileLayoutMigrated")) {
    localStorage.setItem("threeGTrackingMobileLayoutMigrated", "true");
    localStorage.setItem("threeGTrackingDeviceViewMode", "auto");
    return "auto";
  }
  return ["auto", "desktop", "tablet", "phone", "compact"].includes(storedMode) ? storedMode : "auto";
}

function applyDeviceLayout() {
  const selectedMode = getDeviceLayoutMode();
  const layout = selectedMode === "auto" ? detectDeviceLayout() : selectedMode;
  const previousLayout = document.body.dataset.deviceLayout;
  document.body.dataset.deviceLayout = layout;
  document.body.dataset.deviceLayoutMode = selectedMode;
  // Remove the retired iPhone-only override; the selector now supports all device views.
  document.body.classList.remove("iphone-display-mode");
  localStorage.removeItem("threeGTrackingIphoneView");
  if (deviceLayoutModeSelect) deviceLayoutModeSelect.value = selectedMode;
  if (deviceLayoutIndicator) {
    const label = `${layout.charAt(0).toUpperCase()}${layout.slice(1)}`;
    deviceLayoutIndicator.textContent = selectedMode === "auto" ? `${label} layout` : `${label} view`;
  }
  if (billList?.children.length) {
    if (previousLayout !== layout) renderBills();
    else updateMobileBillNavigator();
  }
}

function getMobileSectionTarget(section) {
  if (section === "bills") return budgetPanel;
  if (section === "tasks") return taskList;
  if (section === "schedule") return workSchedulePanel;
  return document.querySelector(".overview") || document.querySelector("main");
}

function updateMobileDashboardNavigation() {
  if (!mobileDashboardNav) return;
  const scheduleButton = mobileDashboardNav.querySelector('[data-mobile-section="schedule"]');
  const canShowSchedule = activeClientId === "patrick";
  if (scheduleButton) scheduleButton.hidden = !canShowSchedule;
  mobileDashboardNav.classList.toggle("has-three-items", !canShowSchedule);
}

function navigateMobileDashboard(section) {
  if (section === "bills" && budgetPanel?.hidden) toggleBillsBtn?.click();
  if (section === "schedule" && workSchedulePanel?.hidden) return;
  const target = getMobileSectionTarget(section);
  if (!target) return;
  mobileDashboardNavButtons.forEach(button => {
    button.classList.toggle("is-active", button.dataset.mobileSection === section);
  });
  window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
}
applyDeviceLayout();
window.addEventListener("resize", applyDeviceLayout);
window.addEventListener("orientationchange", applyDeviceLayout);
if (deviceLayoutModeSelect) {
  deviceLayoutModeSelect.addEventListener("change", () => {
    localStorage.setItem("threeGTrackingDeviceViewMode", deviceLayoutModeSelect.value || "auto");
    applyDeviceLayout();
  });
}
mobileDashboardNavButtons.forEach(button => {
  button.addEventListener("click", () => navigateMobileDashboard(button.dataset.mobileSection));
});

if (topClientSwitchBtn) {
  topClientSwitchBtn.addEventListener("click", () => {
    if (topClientSelect) {
      if (typeof topClientSelect.showPicker === "function") {
        topClientSelect.showPicker();
      } else {
        topClientSelect.focus();
      }
      return;
    }
    openClientSwitcher();
  });
}

if (topClientSelect) {
  topClientSelect.addEventListener("change", handleTopClientSelection);
  topClientSelect.addEventListener("input", handleTopClientSelection);
}
if (topClientPin) {
  topClientPin.addEventListener("input", maybeSubmitTopClientPin);
  topClientPin.addEventListener("keydown", handleTopClientPinKeyboardSubmit);
  topClientPin.addEventListener("keyup", handleTopClientPinKeyboardSubmit);
  topClientPin.addEventListener("change", handleTopClientPinCommit);
  topClientPin.addEventListener("blur", handleTopClientPinCommit);
}

accountGateSelect.addEventListener("change", updateAccountGatePinVisibility);
accountGateSelect.addEventListener("change", handleAccountGateSelection);
accountGateSelect.addEventListener("input", handleAccountGateSelection);
accountGateDialog.addEventListener("cancel", event => {
  event.preventDefault();
});
accountGateForm.addEventListener("submit", event => {
  event.preventDefault();
  submitAccountGate();
});
accountGatePin.addEventListener("keydown", handleDericPinKeyboardSubmit);
accountGatePin.addEventListener("keyup", handleDericPinKeyboardSubmit);
accountGatePin.addEventListener("input", maybeSubmitDericPin);
accountGatePin.addEventListener("change", handleDericPinCommit);
accountGatePin.addEventListener("blur", handleDericPinCommit);
if (clientGateSelect) {
  clientGateSelect.addEventListener("change", updateClientGatePinVisibility);
  clientGateSelect.addEventListener("change", handleClientGateSelection);
  clientGateSelect.addEventListener("input", handleClientGateSelection);
}
if (clientGateDialog) {
  clientGateDialog.addEventListener("cancel", event => {
    event.preventDefault();
  });
}
if (clientGateForm) {
  clientGateForm.addEventListener("submit", event => {
    event.preventDefault();
  });
}
if (clientGatePin) {
  clientGatePin.addEventListener("keydown", handleTheodoreClientPinKeyboardSubmit);
  clientGatePin.addEventListener("keyup", handleTheodoreClientPinKeyboardSubmit);
  clientGatePin.addEventListener("input", maybeSubmitTheodoreClientPin);
  clientGatePin.addEventListener("change", handleTheodoreClientPinCommit);
  clientGatePin.addEventListener("blur", handleTheodoreClientPinCommit);
}

document.querySelectorAll(".emoji-button").forEach(button => {
  button.addEventListener("click", () => {
    insertEmojiIntoField(button.dataset.target, button.dataset.emoji || "");
  });
});

document.querySelector("#addRunningNoteBtn").addEventListener("click", addRunningNote);

document.querySelector("#exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
    const exportClient = currentClientConfig();
    const exportPrefix = exportClient
      ? exportClient.fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      : "family-support";
    link.download = `${exportPrefix}-tracker-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
});

document.querySelector("#exportAdminMobileJsonBtn")?.addEventListener("click", () => {
  if (!isAdminClient()) return;
  const exportedAt = new Date().toISOString();
  const payload = {
    format: "admin-mobile-transfer-v1",
    clientId: "admin",
    exportedAt,
    sourceSavedAt: state.lastSavedAt || "",
    sourceFirebaseUpdatedAt: remoteUpdatedAt || "",
    state: structuredClone(state)
  };
  const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `admin-mobile-transfer-${exportedAt.slice(0, 10)}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

document.querySelector("#importAdminMobileJsonBtn")?.addEventListener("click", () => {
  document.querySelector("#importAdminMobileJsonInput")?.click();
});

document.querySelector("#importAdminMobileJsonInput")?.addEventListener("change", async event => {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  let importStage = "reading the file";
  let firebaseCommitted = false;
  try {
    if (!isAdminClient()) throw new Error("Open Admin before loading its transfer file.");
    if (file.size > 20 * 1024 * 1024) throw new Error("The Admin JSON file is larger than 20 MB.");
    const payload = JSON.parse(await file.text());
    if (payload?.format !== "admin-mobile-transfer-v1" || payload.clientId !== "admin") {
      throw new Error("Choose an Admin mobile transfer JSON exported by this app.");
    }
    if (!Array.isArray(payload.state?.tasks) || !Array.isArray(payload.state?.bills)
      || !payload.state?.monthlyBudgets || typeof payload.state.monthlyBudgets !== "object") {
      throw new Error("The Admin transfer file is incomplete.");
    }
    if (!supabaseEnabled || !supabaseClient) throw new Error("Connect to Firebase before importing Admin data.");
    importStage = "reading Firebase";
    const stateId = getSupabaseStateId();
    const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId);
    const snapshot = await (supabaseClient.getDocFromServer || supabaseClient.getDoc)(docRef);
    const live = snapshot.exists() ? snapshot.data() : null;
    if (!live?.state) throw new Error("The current Firebase Admin record could not be read.");
    const month = payload.state.billMonth || defaultBillMonth();
    const importedBills = payload.state.monthlyBudgets[month]?.bills || payload.state.bills;
    const currentBills = live.state.monthlyBudgets?.[month]?.bills || live.state.bills || [];
    const importedPaid = importedBills.filter(bill => ["Paid", "Paid Off", "Fully Paid"].includes(bill.status)).length;
    const preview = `File: ${file.name}\nComputer save: ${payload.sourceSavedAt ? formatDateTime(payload.sourceSavedAt) : "Unknown"}\nExported: ${formatDateTime(payload.exportedAt)}\nMonth: ${month}\nImported bills: ${importedBills.length} (${importedPaid} paid or paid off)\nFirebase now: ${currentBills.length} bills; saved ${formatDateTime(live.updated_at)}\n\nLoad this Admin JSON into private Firebase and update this device?`;
    if (!confirm(preview)) return;
    importStage = "preparing the transfer";
    const candidate = initializeState(structuredClone(payload.state), { skipLocalPersistence: true });
    const risk = assessAdminBillDataLoss(live.state, candidate);
    if (risk) throw new Error("The file would remove or zero substantial Firebase bill data. Import was blocked.");
    if (assessAdminBillDataLoss(state, candidate)) {
      throw new Error("The file would remove or zero substantial bill data on this device. Import was blocked.");
    }
    const baseline = String(live.updated_at || "");
    const updatedAt = new Date().toISOString();
    const savePayload = buildFirebaseSavePayload(updatedAt, candidate);
    const mobileImport = isMobileAdminFirebaseClient();
    if (mobileImport && live.archive_version && live.archive_manifest) {
      // Preserve existing audit/history archives. Safari's limited storage can
      // reject staging several large archive writes before the bill update.
      savePayload.main.archive_version = live.archive_version;
      savePayload.main.archive_manifest = live.archive_manifest;
    } else {
      importStage = "writing Firebase archives";
      await saveFirebaseArchiveDocuments(stateId, savePayload.archiveDocuments);
    }
    const historicalMonths = Object.entries(candidate.monthlyBudgets || {})
      .filter(([, entry]) => entry?.historicalImport === "Budget-New.xlsx/Budget");
    const historyByYear = {};
    historicalMonths.forEach(([key, entry]) => {
      const year = key.slice(0, 4);
      (historyByYear[year] ||= {})[key] = entry;
    });
    const historyVersion = `admin-mobile-transfer:${updatedAt}`;
    const historyYears = Object.keys(historyByYear).sort();
    importStage = "writing the Firebase Admin record";
    await supabaseClient.runTransaction(supabaseClient.db, async transaction => {
      const latest = await transaction.get(docRef);
      if (String(latest.data()?.updated_at || "") !== baseline) {
        throw new Error("Firebase changed while importing. No Admin data was replaced; try again.");
      }
      if (historyYears.length && !mobileImport) {
        historyYears.forEach(year => transaction.set(
          supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId, "budget_history", year),
          { version: historyVersion, months: historyByYear[year] }
        ));
        transaction.set(supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, stateId, "budget_history", "manifest"),
          { version: historyVersion, years: historyYears });
      }
      transaction.set(docRef, savePayload.main);
    });
    firebaseCommitted = true;
    importStage = "updating this device";
    pendingLocalSharedSaveAt = "";
    localStorage.removeItem(`${getStorageKey()}:pending-save`);
    applyRemoteSharedState(candidate, updatedAt);
    mobileAdminHourlyRefreshAt = 0;
    updateDataStoreStatus();
    alert(`Admin JSON loaded: ${importedBills.length} ${month} bills. Firebase and this device now use the imported bill data.${mobileImport ? " Existing Firebase audit and historical archives were retained." : ""}`);
  } catch (error) {
    alert(firebaseCommitted
      ? `Firebase accepted the Admin JSON, but this device could not finish updating: ${error.message}. Reopen Admin or tap Sync latest.`
      : `Admin JSON import failed while ${importStage}: ${error.message}`);
  }
});

document.querySelector("#importInput").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const selectedUserEmail = state.currentUser;
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported.tasks)) throw new Error("Missing task list");
      state = initializeState({
        notes: imported.notes || "",
        runningNotes: imported.runningNotes,
        currentUser: imported.currentUser,
        history: imported.history,
        panelVisibilityVersion: imported.panelVisibilityVersion,
        hiddenPanels: imported.hiddenPanels,
        collapsedTaskGroups: imported.collapsedTaskGroups,
        billMonth: imported.billMonth,
      monthlyBudgetFund: imported.monthlyBudgetFund,
      monthlyExpenditures: imported.monthlyExpenditures,
      monthlyBudgets: imported.monthlyBudgets,
      budgetSnapshots: imported.budgetSnapshots,
      billAuditLog: imported.billAuditLog,
      billSnapshots: imported.billSnapshots,
      bills: imported.bills,
        lifeAdminNotes: imported.lifeAdminNotes,
        documents: imported.documents,
        tasks: imported.tasks
      });
      addMissingSeedTasks(state);
      state = initializeState(state);
      if (selectedUserEmail) state.currentUser = selectedUserEmail;
      saveState();
      render();
    } catch (error) {
      alert(`Import failed: ${error.message}`);
    }
  };
  reader.readAsText(file);
  event.target.value = "";
});

const pdfBtn = document.querySelector("#pdfBtn");
if (pdfBtn) {
  pdfBtn.addEventListener("click", () => {
    searchInput.value = "";
    statusFilter.value = "all";
    priorityFilter.value = "all";
    categoryFilter.value = "all";
    render();
    window.print();
  });
}

if (pdfUploadInput) {
  pdfUploadInput.addEventListener("change", async event => {
    const files = [...(event.target.files || [])];
    if (!files.length) return;

    let savedCount = 0;
    for (const file of files) {
      if (await savePdfDocument(file)) savedCount += 1;
    }

    if (savedCount) {
      saveState();
      renderSavedDocuments();
      alert(`Saved ${savedCount} PDF${savedCount === 1 ? "" : "s"} to the shared database.`);
    }

    event.target.value = "";
  });
}

if (viewDocumentsBtn) {
  viewDocumentsBtn.addEventListener("click", () => {
    const hasDocuments = renderSavedDocuments();
    if (!hasDocuments) {
      alert("No document metadata has been saved to the database yet.");
      return;
    }
    if (typeof documentsDialog?.showModal === "function") documentsDialog.showModal();
    else if (typeof documentsDialog?.show === "function") documentsDialog.show();
  });
}

document.querySelector("#processGuideBtn").addEventListener("click", () => {
  window.open(`Patrick_Glanville_Process_Guide_v2.pdf?open=${Date.now()}`, "_blank", "noopener");
});

if (closeDocumentsDialogBtn && documentsDialog) {
  closeDocumentsDialogBtn.addEventListener("click", () => documentsDialog.close());
}

document.querySelector("#resetBtn").addEventListener("click", () => {
  if (!confirm("Reset tracker to the original starting tasks?")) return;
  const selectedUserEmail = state.currentUser;
  state = initializeState(structuredClone(getSeedData()));
  if (selectedUserEmail) state.currentUser = selectedUserEmail;
  saveState();
  render();
});
document.querySelector("#refreshAppBtn")?.addEventListener("click", () => {
  const url = new URL(window.location.href);
  url.searchParams.set("refresh", Date.now().toString());
  window.location.href = url.toString();
});
if (chooseJsonBackupBtn) {
  chooseJsonBackupBtn.addEventListener("click", () => {
    chooseJsonBackupFile();
  });
}
if (saveJsonBackupBtn) {
  saveJsonBackupBtn.addEventListener("click", () => {
    saveConfiguredJsonBackup();
  });
}
if (validateJsonBackupBtn) {
  validateJsonBackupBtn.addEventListener("click", () => {
    validateFirebaseAgainstJsonBackup();
  });
}
if (viewJsonBackupBtn) {
  viewJsonBackupBtn.addEventListener("click", () => {
    openJsonBackupViewer();
  });
}
if (repairAdminFromBackupBtn) {
  repairAdminFromBackupBtn.addEventListener("click", () => {
    repairAdminFromConfiguredBackup();
  });
}
if (openJsonBackupBtn && openJsonBackupInput) {
  openJsonBackupBtn.addEventListener("click", () => openJsonBackupInput.click());
  openJsonBackupInput.addEventListener("change", () => {
    const file = openJsonBackupInput.files?.[0];
    openSelectedJsonBackupFile(file);
    openJsonBackupInput.value = "";
  });
}
if (pullLatestDevicesBtn) {
  pullLatestDevicesBtn.addEventListener("click", () => {
    requestRemoteClientRefresh();
  });
}

markPatrickReviewedBtn.addEventListener("click", () => {
  const openPatrickEntries = state.history
    .filter(entry => entry.userEmail === "patrick.glanville@gmail.com")
    .filter(entry => !isPatrickEntryClosed(entry));
  markPatrickEntriesReviewed(openPatrickEntries);
  renderPatrickWatch();
});

closeAllPatrickBtn.addEventListener("click", () => {
  const openPatrickEntries = state.history
    .filter(entry => entry.userEmail === "patrick.glanville@gmail.com")
    .filter(entry => !isPatrickEntryClosed(entry));
  closePatrickEntries(openPatrickEntries);
  renderPatrickWatch();
});

patrickViewOpenBtn.addEventListener("click", () => {
  patrickWatchState.view = "open";
  savePatrickWatchState(patrickWatchState);
  renderPatrickWatch();
});

patrickViewClosedBtn.addEventListener("click", () => {
  patrickWatchState.view = "closed";
  savePatrickWatchState(patrickWatchState);
  renderPatrickWatch();
});

patrickViewAllBtn.addEventListener("click", () => {
  patrickWatchState.view = "all";
  savePatrickWatchState(patrickWatchState);
  renderPatrickWatch();
});

taskViewActiveBtn.addEventListener("click", () => {
  taskViewMode = "active";
  saveTaskViewMode();
  if (statusFilter.value === "Done") statusFilter.value = "all";
  render();
});

taskViewDoneBtn.addEventListener("click", () => {
  taskViewMode = "done";
  saveTaskViewMode();
  render();
});

taskViewAllBtn.addEventListener("click", () => {
  taskViewMode = "all";
  saveTaskViewMode();
  render();
});

function localProductionSettingsExist() {
  if (window.location.protocol !== "file:") return Promise.resolve(false);
  // A classic script reports resource load separately from JSON parsing. The JSON file
  // is only a local presence marker here; its contents are never used as app settings.
  return new Promise(resolve => {
    const probe = document.createElement("script");
    let finished = false;
    const finish = exists => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      probe.remove();
      resolve(exists);
    };
    const timer = window.setTimeout(() => finish(false), 2500);
    probe.onload = () => finish(true);
    probe.onerror = () => finish(false);
    probe.src = "file:///C:/Software%20Developement/settings.production.json";
    document.head.appendChild(probe);
  });
}

async function bootApp() {
try {
  window.__appBootStage = "check-local-settings";
  const useLocalAdmin = await localProductionSettingsExist();
  // The settings file chooses the requested client, but never grants Admin access.
  // Keep its data unloaded until switchClient validates the entered access code.
  activeClientId = useLocalAdmin ? "" : "patrick";
  state = useLocalAdmin ? buildUnselectedClientState() : loadState();
  if (!useLocalAdmin) loadBudgetMonth(defaultBillMonth(), { syncSnapshot: false });
  window.__appBootStage = "populate-users";
  populateUsers();
  window.__appBootStage = "populate-clients";
  populateClients();
  window.__appBootStage = "populate-categories";
  populateCategories();
  window.__appBootStage = "render";
  render();
  window.__appBootStage = "close-account-gate";
  closeAccountGateDialog();
  window.__appBootStage = "close-client-gate";
  if (useLocalAdmin) {
    showClientGate("Enter the Admin access code to open the Admin dashboard.");
    clientGateSelect.value = "admin";
    updateClientGatePinVisibility();
    clientGatePin.focus();
  } else {
    closeClientGateDialog();
  }
  window.__appBootStage = "update-sync-status";
  updateSyncStatus();
  window.__appBootStage = "initialize-shared-data-source";
  initializeSharedDataSource();
  window.setInterval(checkHourlyMobileAdminRefresh, 60 * 1000);
  window.addEventListener("online", checkHourlyMobileAdminRefresh);
  document.addEventListener("visibilitychange", checkHourlyMobileAdminRefresh);
  window.__appBootStage = "post-init-timeout";
  window.setTimeout(() => {
    finalizeSupabaseInitStatusIfPending();
  }, 3000);
  window.__appBootStage = "boot-complete";
} catch (error) {
  window.__appBootError = error?.message || "unknown boot error";
  window.__appBootStage = "boot-failed";
  updateDataStoreStatus();
}
}
bootApp();
function renderSimpleBillRow(bill, targetList) {
    const row = document.createElement("article");
    row.className = `budget-bill-item budget-bill-item-simple${isBillPastDue(bill) ? " is-past-due" : ""}${bill.status === "Paid" ? " is-paid" : ""}`;
    row.dataset.billId = bill.id;
    row.innerHTML = `
      <div class="budget-bill-selector-box">
        <button type="button" class="budget-bill-row-selector" aria-label="Select bill row" aria-pressed="${isBillSelected(bill.id) ? "true" : "false"}"></button>
      </div>
      <label class="budget-bill-field bill-field-name">
        <span>Bill</span>
        <input class="bill-name" value="${escapeAttribute(bill.name)}" aria-label="Bill name" title="${escapeAttribute(getBillHoverDescription(bill))}">
      </label>
      <label class="budget-bill-field bill-field-previous-balance">
        <span>Previous balance</span>
        <input class="bill-previous-balance" type="text" inputmode="decimal" value="${escapeAttribute(formatCurrencyInputValue(bill.previousBalance ?? bill.currentBalance))}" aria-label="Previous balance">
      </label>
      <label class="budget-bill-field bill-field-current-balance">
        <span>Current balance</span>
        <input class="bill-current-balance" type="text" value="${escapeAttribute(formatCurrencyInputValue(bill.currentBalance))}" aria-label="Current balance" readonly>
      </label>
      <label class="budget-bill-field bill-field-amount">
        <span>Amount due</span>
        <input class="bill-amount" type="text" inputmode="decimal" value="${escapeAttribute(formatCurrencyInputValue(bill.amount))}" aria-label="Bill amount">
      </label>
      <label class="budget-bill-field bill-field-due">
        <span>Due date</span>
        <input class="bill-due" type="date" value="${escapeAttribute(bill.due)}" aria-label="Bill due date">
      </label>
      <label class="budget-bill-field bill-field-paid-date">
        <span>Date paid</span>
        <input class="bill-paid-date" type="date" value="${escapeAttribute(bill.paidDate)}" aria-label="Bill paid date">
      </label>
      <label class="budget-bill-field bill-field-status">
        <span>Status</span>
        <select class="bill-status" aria-label="Bill status">
          ${billStatusOptions.map(status => `<option${status === bill.status ? " selected" : ""}>${escapeHtml(status)}</option>`).join("")}
        </select>
      </label>
      <button type="button" class="ghost mobile-bill-details-toggle" aria-expanded="false">Show balances &amp; notes</button>
      <label class="budget-bill-field budget-bill-notes-box bill-field-notes">
        <span>Notes</span>
        <textarea class="bill-notes" rows="2" aria-label="Bill notes" placeholder="Optional notes">${escapeHtml(bill.notes || "")}</textarea>
      </label>
      <div class="budget-bill-actions">
        <button type="button" class="delete-bill-button" aria-label="Delete bill">Delete</button>
      </div>
    `;

    row.querySelector(".bill-name").addEventListener("input", event => {
      event.target.title = getBillHoverDescription({ name: event.target.value });
      updateBillFromRow(row, { recordHistory: false, persist: false });
    });
    row.querySelector(".bill-amount").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-previous-balance").addEventListener("input", () => updateBillFromRow(row, { recordHistory: false, persist: false }));
    row.querySelector(".bill-name").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-amount").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-previous-balance").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-due").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-paid-date").addEventListener("change", () => updateBillFromRow(row, { showPaymentInsight: true }));
    row.querySelector(".bill-status").addEventListener("change", () => updateBillFromRow(row, { showPaymentInsight: true }));
    row.querySelector(".bill-notes").addEventListener("change", () => updateBillFromRow(row));
    row.querySelector(".bill-notes").addEventListener("blur", () => updateBillFromRow(row));
    row.querySelector(".mobile-bill-details-toggle").addEventListener("click", event => {
      event.stopPropagation();
      const expanded = row.classList.toggle("mobile-bill-details-open");
      event.currentTarget.setAttribute("aria-expanded", String(expanded));
      event.currentTarget.textContent = expanded ? "Hide balances & notes" : "Show balances & notes";
    });
    row.addEventListener("click", event => {
      if (event.target.closest("button")) return;
      selectOnlyBillRow(row, bill.id);
    });
    row.querySelector(".budget-bill-row-selector").addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const nextSelected = !isBillSelected(bill.id);
      setBillSelected(bill.id, nextSelected);
      row.classList.toggle("is-selected", nextSelected);
      row.querySelector(".budget-bill-row-selector")?.setAttribute("aria-pressed", String(nextSelected));
    });
    row.querySelector(".delete-bill-button").addEventListener("click", () => deleteBill(bill.id));
    row.classList.toggle("is-selected", isBillSelected(bill.id));
    targetList.appendChild(row);
}

window.__siteReloadSafe = () => {
  const active = document.activeElement;
  const openDialogs = [...document.querySelectorAll("dialog[open]")];
  const reviewOnly = openDialogs.length === 1 && openDialogs[0] === cellphoneBillingHistoryDialog;
  return !pendingLocalSharedSaveAt && !sharedSaveInFlight &&
    (openDialogs.length === 0 || reviewOnly) &&
    !active?.matches?.("input, select, textarea, [contenteditable='true']");
};

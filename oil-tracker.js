"use strict";

const OIL_TANK_CAPACITY = 275;
const OIL_INITIAL_READING = { id: "oil-reading-20261014-0930", date: "2026-10-14", time: "09:30", percent: 50, note: "Physical gauge: half a tank" };
let oilTab = "overview";
let oilSummaryCollapsed = false;
let oilEditingId = "";
let oilEditingReadingId = "";
let oilEditingMaintenanceId = "";
let oilSearch = "";
let oilUsageYear = "";
const OIL_REGIONAL_PRICE_API = "https://data.ny.gov/resource/rc94-5y2u.json?$select=date,lower_hudson_average_gal&$order=date%20DESC&$limit=1";
const OIL_PRICE_HISTORY_API = "https://data.ny.gov/resource/rc94-5y2u.json?$select=date,lower_hudson_average_gal&$where=lower_hudson_average_gal%20IS%20NOT%20NULL&$order=date%20DESC&$limit=5000";
const OIL_REGIONAL_PRICE_SOURCE = "https://www.nyserda.ny.gov/energy-prices/home-heating-oil/average-home-heating-oil-prices";
const OIL_YORKTOWN_PRICE_SOURCE = "https://www.gethomeheat.com/prices/ny/yorktown-heights";
const OIL_BOTTINI_SOURCE = "https://www.bottinifuel.com/actionfuel/";
const OIL_BOTTINI_REPORTED_QUOTE = { price: "$5.779", date: "Nov 4, 2026" };
let oilRegionalPrice = { status: "idle", price: null, date: "", checkedAt: 0, error: "" };
let oilPriceHistory = { status: "idle", rows: [], checkedAt: 0, error: "" };
let oilHistoryRange = "month";
let oilHistorySelectedDate = "";
let oilReadingSaveStatus = { kind: "", text: "" };
let oilGaugeHistoryId = "";
let oilReadingRefreshInFlight = null;
let oilMaintenanceStatus = { kind: "", text: "" };
let oilMaintenanceSyncInFlight = false;
const OIL_DAILY_WEATHER_SOURCE = "https://data.rcc-acis.org/StnData";
let oilDailyWeather = { status: "idle", rows: new Map(), checkedAt: 0, start: "", error: "" };
let oilEstimateView = "daily";
let oilWeeklyArchiveInFlight = false;

function oilHistoryVisibleRows() {
  const rows = oilPriceHistory.rows;
  const latest = rows.at(-1);
  const rangeDays = { week: 7, month: 30, year: 365 }[oilHistoryRange];
  const cutoff = latest && rangeDays ? new Date(oilDate(latest.date).getTime() - rangeDays * 86400000) : latest && ["sixMonths", "fiveYears"].includes(oilHistoryRange) ? oilDate(latest.date) : null;
  if (cutoff && oilHistoryRange === "sixMonths") cutoff.setMonth(cutoff.getMonth() - 6);
  if (cutoff && oilHistoryRange === "fiveYears") cutoff.setFullYear(cutoff.getFullYear() - 5);
  return cutoff ? rows.filter(row => oilDate(row.date) >= cutoff) : rows;
}

function selectOilHistoryPoint(root, event, step = 0) {
  const chart = root.querySelector("#oilHistorySvg");
  const points = oilHistoryVisibleRows();
  if (!chart || !points.length) return;
  const width = 800, height = 240, pad = 36;
  let index;
  if (step) index = Math.max(0, Math.min(points.length - 1, points.findIndex(row => row.date === oilHistorySelectedDate) + step));
  else {
    const rect = chart.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const start = oilDate(points[0].date).getTime(), end = oilDate(points.at(-1).date).getTime();
    const target = start + Math.max(0, Math.min(1, (fraction * width - pad) / (width - 2 * pad))) * (end - start);
    index = points.reduce((best, row, i) => Math.abs(oilDate(row.date).getTime() - target) < Math.abs(oilDate(points[best].date).getTime() - target) ? i : best, 0);
  }
  const row = points[index], all = oilPriceHistory.rows;
  const prior = all[all.findIndex(item => item.date === row.date) - 1];
  const low = Math.min(...points.map(item => item.price)), high = Math.max(...points.map(item => item.price));
  const first = oilDate(points[0].date).getTime(), last = oilDate(points.at(-1).date).getTime();
  const x = pad + (oilDate(row.date).getTime() - first) * (width - 2 * pad) / Math.max(1, last - first);
  const y = high === low ? height / 2 : height - pad - (row.price - low) * (height - 2 * pad) / (high - low);
  oilHistorySelectedDate = row.date;
  const xLine = root.querySelector("#oilHistoryCrosshairX"), yLine = root.querySelector("#oilHistoryCrosshairY"), marker = root.querySelector("#oilHistorySelectedPoint");
  xLine.setAttribute("x1", x); xLine.setAttribute("x2", x); xLine.setAttribute("visibility", "visible");
  yLine.setAttribute("y1", y); yLine.setAttribute("y2", y); yLine.setAttribute("visibility", "visible");
  marker.setAttribute("cx", x); marker.setAttribute("cy", y); marker.setAttribute("visibility", "visible");
  const diff = prior ? row.price - prior.price : null;
  const detail = `${row.date} · ${oilMoney(row.price)} per gallon${prior ? ` · ${diff > 0 ? "+" : diff < 0 ? "−" : ""}${oilMoney(Math.abs(diff))} since ${prior.date}` : " · first available survey"}`;
  root.querySelector("#oilHistoryPointInfo").textContent = detail;
  const tooltip = root.querySelector("#oilHistoryTooltip");
  tooltip.textContent = detail;
  const hostBounds = chart.parentElement.getBoundingClientRect();
  const svgBounds = chart.getBoundingClientRect();
  const pointX = svgBounds.left - hostBounds.left + x * svgBounds.width / width;
  const pointY = svgBounds.top - hostBounds.top + y * svgBounds.height / height;
  const gap = 10, inset = 6;
  let left = pointX + gap;
  if (left + tooltip.offsetWidth > hostBounds.width - inset) left = pointX - tooltip.offsetWidth - gap;
  let top = pointY - tooltip.offsetHeight - gap;
  if (top < inset) top = pointY + gap;
  tooltip.style.left = `${Math.max(inset, Math.min(left, hostBounds.width - tooltip.offsetWidth - inset))}px`;
  tooltip.style.top = `${Math.max(inset, Math.min(top, hostBounds.height - tooltip.offsetHeight - inset))}px`;
}

async function checkOilPriceHistory(force = false) {
  if (oilPriceHistory.status === "loading") return;
  if (!force && oilPriceHistory.checkedAt && Date.now() - oilPriceHistory.checkedAt < 6 * 60 * 60 * 1000) return;
  oilPriceHistory.status = "loading";
  if (oilTab === "priceHistory") renderHomeHeatingOil();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(OIL_PRICE_HISTORY_API, { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error(`Price service returned ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result)) throw new Error("Invalid price history");
    const rows = result.map(row => ({ date: String(row.date || "").slice(0, 10), price: Number(row.lower_hudson_average_gal) }))
      .filter(row => /^\d{4}-\d{2}-\d{2}$/.test(row.date) && Number.isFinite(row.price) && row.price > 0 && row.price <= 30)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (rows.length < 2) throw new Error("Not enough price observations");
    oilPriceHistory = { status: "ready", rows, checkedAt: Date.now(), error: "" };
  } catch (error) {
    oilPriceHistory = { ...oilPriceHistory, status: "error", checkedAt: Date.now(), error: error?.name === "AbortError" ? "The history check timed out." : "Price history is unavailable right now." };
  } finally {
    clearTimeout(timeout);
    if (oilTab === "priceHistory") renderHomeHeatingOil();
  }
}

function oilPriceHistoryView() {
  const rows = oilPriceHistory.rows;
  const latest = rows.at(-1), previous = rows.at(-2);
  const change = latest && previous ? latest.price - previous.price : null;
  const chartRows = oilHistoryVisibleRows();
  const tableRows = chartRows.slice(-100);
  const low = Math.min(...chartRows.map(row => row.price));
  const high = Math.max(...chartRows.map(row => row.price));
  const width = 800, height = 240, pad = 36;
  const firstTime = oilDate(chartRows[0]?.date || oilIsoToday()).getTime();
  const lastTime = oilDate(chartRows.at(-1)?.date || oilIsoToday()).getTime();
  const x = index => pad + (oilDate(chartRows[index].date).getTime() - firstTime) * (width - 2 * pad) / Math.max(1, lastTime - firstTime);
  const y = price => high === low ? height / 2 : height - pad - (price - low) * (height - 2 * pad) / (high - low);
  const path = chartRows.map((row, index) => `${index ? "L" : "M"}${x(index).toFixed(1)} ${y(row.price).toFixed(1)}`).join(" ");
  const yearSpan = (lastTime - firstTime) / (365.25 * 86400000);
  const axisTickCount = oilHistoryRange === "all" ? Math.max(4, Math.round(yearSpan)) : oilHistoryRange === "fiveYears" ? 5 : 4;
  const axisFractions = Array.from({ length: axisTickCount + 1 }, (_, index) => index / axisTickCount);
  const axisDates = axisFractions.map(fraction => new Date(firstTime + (lastTime - firstTime) * fraction).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }));
  const chartMinWidth = oilHistoryRange === "all" ? Math.max(900, axisTickCount * 140) : oilHistoryRange === "fiveYears" ? 900 : 0;
  return `<div class="oil-price-view"><section class="oil-card oil-price-hero"><div><small>Lower Hudson · #2 heating oil</small><h3>Price changes over time</h3><p>Actual NYSERDA survey dates are plotted. Prices are surveyed weekly during heating season and less often outside it; there is no daily observed price for dates between surveys.</p></div><button id="oilRefreshHistory" type="button" ${oilPriceHistory.status === "loading" ? "disabled" : ""}>${oilPriceHistory.status === "loading" ? "Checking…" : "Refresh history"}</button></section>
    <p class="oil-price-quote-note"><a href="${OIL_BOTTINI_SOURCE}" target="_blank" rel="noopener noreferrer">Bottini Fuel (formerly Action Fuel)</a> dealer quote: <strong>${OIL_BOTTINI_REPORTED_QUOTE.price} / gal</strong> · reported ${OIL_BOTTINI_REPORTED_QUOTE.date}. Confirm the current price and terms with the supplier. Dealer quotes are separate from the NYSERDA survey chart.</p>
    ${oilPriceHistory.error ? `<p class="oil-price-error" role="status">${escapeHtml(oilPriceHistory.error)}${rows.length ? " Showing the last fetched history." : ""}</p>` : ""}
    <div class="oil-history-ranges" role="group" aria-label="Price chart range">${[["week","Week"],["month","Month"],["sixMonths","6 Months"],["year","Year"],["fiveYears","5 Years"],["all","All"]].map(([key,label]) => `<button type="button" data-oil-range="${key}" class="${oilHistoryRange === key ? "active" : "ghost"}" aria-pressed="${oilHistoryRange === key}">${label}</button>`).join("")}</div>
    ${latest ? `<div class="oil-price-grid"><section class="oil-card oil-price-metric"><small>Latest surveyed average</small><strong>${oilMoney(latest.price)} / gal</strong><span>${escapeHtml(latest.date)}</span></section><section class="oil-card oil-price-metric"><small>Change since previous survey</small><strong class="${change > 0 ? "oil-price-up" : change < 0 ? "oil-price-down" : ""}">${change > 0 ? "+" : change < 0 ? "−" : ""}${oilMoney(Math.abs(change))} / gal</strong><span>From ${escapeHtml(previous.date)} to ${escapeHtml(latest.date)}</span></section></div>
    <section class="oil-card"><h3>Price trend <small>${chartRows.length} surveys · through latest survey ${escapeHtml(latest.date)}</small></h3><div id="oilHistoryScroll" class="oil-history-scroll" aria-label="Scroll through price history by year" tabindex="0"><div class="oil-history-content" style="min-width:${chartMinWidth}px"><div class="oil-history-chart" role="group" aria-label="Lower Hudson surveyed oil price from ${escapeAttribute(chartRows[0].date)} at ${oilMoney(chartRows[0].price)} per gallon to ${escapeAttribute(latest.date)} at ${oilMoney(latest.price)} per gallon"><div class="oil-history-y-axis" aria-hidden="true">${[0,1,2,3,4].map(i => `<span style="top:${(pad+i*(height-2*pad)/4)/height*100}%">${oilMoney(high-(high-low)*i/4)}</span>`).join("")}</div><svg id="oilHistorySvg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" tabindex="0" aria-label="Tap a survey point or use arrow keys to inspect prices"><g class="oil-history-grid">${[0,1,2,3,4].map(i => `<line x1="${pad}" y1="${pad + i*(height-2*pad)/4}" x2="${width-pad}" y2="${pad + i*(height-2*pad)/4}"/>`).join("")}${axisFractions.map(fraction => `<line x1="${pad + fraction*(width-2*pad)}" y1="${pad}" x2="${pad + fraction*(width-2*pad)}" y2="${height-pad}"/>`).join("")}</g><path d="${path}"/>${chartRows.length <= 100 ? chartRows.map((row, index) => `<circle cx="${x(index).toFixed(1)}" cy="${y(row.price).toFixed(1)}" r="3"><title>${escapeHtml(row.date)}: ${oilMoney(row.price)} / gal</title></circle>`).join("") : ""}<line id="oilHistoryCrosshairX" class="oil-history-crosshair" y1="${pad}" y2="${height-pad}" visibility="hidden"/><line id="oilHistoryCrosshairY" class="oil-history-crosshair" x1="${pad}" x2="${width-pad}" visibility="hidden"/><circle id="oilHistorySelectedPoint" class="oil-history-selected" r="6" visibility="hidden"/></svg><div id="oilHistoryTooltip" class="oil-history-tooltip" aria-hidden="true"></div></div><div class="oil-history-x-axis" aria-label="Chart dates">${axisDates.map(date => `<span>${escapeHtml(date)}</span>`).join("")}</div></div></div>${chartMinWidth ? '<div class="oil-history-scroll-controls"><button type="button" id="oilHistoryEarlier" class="ghost">← Earlier years</button><span>Drag the scrollbar to move through the years.</span><button type="button" id="oilHistoryLater" class="ghost">Later years →</button></div>' : ""}<p id="oilHistoryPointInfo" class="oil-history-point-info" aria-live="polite">Touch or click the chart to inspect a survey point.</p><p>Range: ${oilMoney(low)}–${oilMoney(high)} per gallon. Points show survey observations, not estimated daily prices.</p></section>
    <section class="oil-card"><h3>Dated changes <small>${tableRows.length} shown${chartRows.length > 100 ? ` · latest 100 of ${chartRows.length}` : ""}</small></h3><div class="oil-table-wrap"><table class="oil-table oil-history-table"><thead><tr><th>Survey date</th><th>Average / gal</th><th>Change from prior survey</th><th>Days since prior survey</th></tr></thead><tbody>${tableRows.slice().reverse().map((row, index, descending) => { const prior = descending[index + 1], diff = prior ? row.price - prior.price : null; const days = prior ? Math.round((oilDate(row.date) - oilDate(prior.date)) / 86400000) : null; return `<tr><td>${escapeHtml(row.date)}</td><td>${oilMoney(row.price)}</td><td class="${diff > 0 ? "oil-price-up" : diff < 0 ? "oil-price-down" : ""}">${diff == null ? "—" : `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${oilMoney(Math.abs(diff))}`}</td><td>${days ?? "—"}</td></tr>`; }).join("")}</tbody></table></div><p><a href="${OIL_REGIONAL_PRICE_SOURCE}" target="_blank" rel="noopener noreferrer">NYSERDA source and methodology</a>. Lower Hudson includes Westchester; this is a regional posted credit average, not a Yorktown dealer quote.</p></section>` : `<section class="oil-card"><p>${oilPriceHistory.status === "loading" ? "Loading dated price observations…" : "Select Refresh history to load price observations."}</p></section>`}</div>`;
}

async function checkOilRegionalPrice(force = false) {
  if (oilRegionalPrice.status === "loading") return;
  if (!force && oilRegionalPrice.checkedAt && Date.now() - oilRegionalPrice.checkedAt < 6 * 60 * 60 * 1000) return;
  oilRegionalPrice.status = "loading";
  if (oilTab === "prices") renderHomeHeatingOil();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(OIL_REGIONAL_PRICE_API, { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error(`Price service returned ${response.status}`);
    const rows = await response.json();
    const row = Array.isArray(rows) ? rows[0] : null;
    const price = Number(row?.lower_hudson_average_gal);
    const date = String(row?.date || "").slice(0, 10);
    if (!Number.isFinite(price) || price <= 0 || price > 30 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("No valid Lower Hudson price was returned");
    oilRegionalPrice = { status: "ready", price, date, checkedAt: Date.now(), error: "" };
  } catch (error) {
    oilRegionalPrice = { ...oilRegionalPrice, status: "error", checkedAt: Date.now(), error: error?.name === "AbortError" ? "The price check timed out." : "The price check is unavailable right now." };
  } finally {
    clearTimeout(timeout);
    if (oilTab === "prices") renderHomeHeatingOil();
  }
}

function oilPriceView(data) {
  const latestDelivery = [...data.deliveries].filter(item => item.price > 0).sort((a, b) => b.date.localeCompare(a.date))[0];
  const regional = oilRegionalPrice.price;
  const surveyAge = oilRegionalPrice.date ? Math.floor((oilDate(oilIsoToday()) - oilDate(oilRegionalPrice.date)) / 86400000) : null;
  const stale = surveyAge !== null && surveyAge > 21;
  return `<div class="oil-price-view">
    <section class="oil-card oil-price-hero"><div><small>Yorktown Heights, NY · #2 heating oil</small><h3>Local oil price check</h3><p>Compare the official Lower Hudson survey with local supplier quotes before ordering. Westchester County is included in the Lower Hudson region.</p></div><button id="oilCheckPrice" type="button" ${oilRegionalPrice.status === "loading" ? "disabled" : ""}>${oilRegionalPrice.status === "loading" ? "Checking…" : "Check latest average"}</button></section>
    <div class="oil-price-grid"><section class="oil-card oil-price-metric"><small>NYSERDA · Lower Hudson average</small><strong>${regional == null ? "—" : `${oilMoney(regional)} / gal`}</strong><span>${oilRegionalPrice.date ? `Survey ${escapeHtml(oilRegionalPrice.date)}${stale ? " · older than 3 weeks" : ""}` : "Waiting for current survey"}</span><p>Posted credit price, not a guaranteed Yorktown delivery quote. NYSERDA surveys dealers weekly during heating season.</p><a href="${OIL_REGIONAL_PRICE_SOURCE}" target="_blank" rel="noopener noreferrer">View NYSERDA source</a></section>
    <section class="oil-card oil-price-metric"><small>Bottini Fuel · reported dealer quote</small><strong>${OIL_BOTTINI_REPORTED_QUOTE.price} / gal</strong><span>Reported ${OIL_BOTTINI_REPORTED_QUOTE.date}</span><p>Confirm the current price, fees, minimum order, and payment terms with Bottini before ordering. This quote is separate from the NYSERDA regional survey.</p><a href="${OIL_BOTTINI_SOURCE}" target="_blank" rel="noopener noreferrer">Bottini Fuel / Action Fuel page</a> · <a class="oil-compare-yorktown-link" href="${OIL_YORKTOWN_PRICE_SOURCE}" target="_blank" rel="noopener noreferrer">Compare Yorktown prices</a></section></div>
    ${oilRegionalPrice.error ? `<p class="oil-price-error" role="status">${escapeHtml(oilRegionalPrice.error)} ${regional == null ? "Use the source links to check prices." : "The last successful result remains displayed."}</p>` : ""}
    <section class="oil-card"><h3>What that could mean for your next delivery</h3>${regional == null ? "<p>Check the latest regional average to see estimated costs.</p>" : `<div class="oil-price-costs"><div><span>100 gallons</span><strong>${oilMoney(regional * 100)}</strong></div><div><span>150 gallons</span><strong>${oilMoney(regional * 150)}</strong></div><div><span>${oilNumber(data.capacity)} gallons · full tank</span><strong>${oilMoney(regional * data.capacity)}</strong></div></div>`}<p>Gallons × surveyed price only. Taxes, delivery fees, minimum order, payment method and your actual tank space may change the invoice.</p>${latestDelivery ? `<p>Your last entered delivery price: <b>${oilMoney(latestDelivery.price)} / gal</b> on ${escapeHtml(latestDelivery.date)}${latestDelivery.company ? ` from ${escapeHtml(latestDelivery.company)}` : ""}. It is historical, not a current quote.</p>` : ""}</section>
  </div>`;
}

function normalizeHomeHeatingOil(value, fallback = {}) {
  const source = value && typeof value === "object" ? value : fallback;
  const cleanDelivery = item => ({
    id: String(item.id || crypto.randomUUID()),
    date: /^\d{4}-\d{2}-\d{2}$/.test(item.date || "") ? item.date : "",
    gallons: Math.max(0, Number(item.gallons) || 0),
    price: Math.max(0, Number(item.price) || 0),
    amount: item.amount === null || item.amount === "" || item.amount === undefined ? null : Math.max(0, Number(item.amount) || 0),
    paidBy: String(item.paidBy || ""), company: String(item.company || ""),
    levelNote: String(item.levelNote || ""), notes: String(item.notes || "")
  });
  const readings = (Array.isArray(source.readings) ? source.readings : []).map(item => ({
    id: String(item.id || crypto.randomUUID()),
    date: /^\d{4}-\d{2}-\d{2}$/.test(item.date || "") ? item.date : "",
    time: /^\d{2}:\d{2}$/.test(item.time || "") ? item.time : "",
    percent: Math.min(100, Math.max(0, Number(item.percent) || 0)),
    note: String(item.note || "")
  })).filter(item => item.date);
  if (Number(source.seedVersion || 0) < 1 && !readings.some(item => item.id === OIL_INITIAL_READING.id || item.date === OIL_INITIAL_READING.date && item.time === OIL_INITIAL_READING.time)) {
    readings.push({ ...OIL_INITIAL_READING });
  }
  return {
    seedVersion: 1,
    capacity: OIL_TANK_CAPACITY,
    deliveries: (Array.isArray(source.deliveries) ? source.deliveries : fallback.deliveries || []).map(cleanDelivery).filter(item => item.date && item.gallons > 0),
    readings,
    weeklyEstimates: (Array.isArray(source.weeklyEstimates) ? source.weeklyEstimates : []).filter(item => /^\d{4}-\d{2}-\d{2}$/.test(item.weekStart || "") && Number.isFinite(Number(item.endGallons))).map(item => ({
      weekStart: item.weekStart, weekEnd: String(item.weekEnd || ""), readingId: String(item.readingId || ""),
      startGallons: Number(item.startGallons) || 0, delivered: Number(item.delivered) || 0,
      used: Number(item.used) || 0, endGallons: Number(item.endGallons),
      endPercent: Number(item.endPercent) || 0, observedDays: Number(item.observedDays) || 0,
      modeledDays: Number(item.modeledDays) || 0, savedAt: String(item.savedAt || "")
    })),
    heatingSystem: source.heatingSystem && typeof source.heatingSystem === "object" ? source.heatingSystem : {},
    maintenance: (Array.isArray(source.maintenance) ? source.maintenance : []).map(item => ({
      id: String(item.id || crypto.randomUUID()),
      date: /^\d{4}-\d{2}-\d{2}$/.test(item.date || "") ? item.date : "",
      work: String(item.work || ""),
      provider: String(item.provider || ""),
      cost: item.cost === null || item.cost === "" || item.cost === undefined ? null : Math.max(0, Number(item.cost) || 0),
      nextDate: /^\d{4}-\d{2}-\d{2}$/.test(item.nextDate || "") ? item.nextDate : "",
      notes: String(item.notes || "")
    })).filter(item => item.date && item.work.trim()),
    investment: source.investment && typeof source.investment === "object" ? { ...source.investment } : {}
  };
}

function oilData() {
  if (!state.homeHeatingOil) state.homeHeatingOil = normalizeHomeHeatingOil(null, { deliveries: window.HOME_HEATING_OIL_HISTORY || [] });
  return state.homeHeatingOil;
}

async function oilRefreshReadingsFromFirebase() {
  if (oilReadingRefreshInFlight) return oilReadingRefreshInFlight;
  if (!supabaseEnabled || !supabaseClient || activeClientId !== "admin") return;
  const clientId = activeClientId;
  oilReadingRefreshInFlight = (async () => {
    try {
      const ref = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId());
      const snapshot = await supabaseClient.getDocFromServer(ref);
      if (!snapshot.exists()) throw new Error("Admin Firebase record is missing.");
      const readings = snapshot.data()?.state?.homeHeatingOil?.readings;
      if (!Array.isArray(readings)) throw new Error("Firebase did not return tank readings.");
      if (activeClientId !== clientId) return;
      oilData().readings = normalizeHomeHeatingOil({ seedVersion: 1, readings }).readings;
      oilData().weeklyEstimates = normalizeHomeHeatingOil({ weeklyEstimates: snapshot.data()?.state?.homeHeatingOil?.weeklyEstimates || [] }).weeklyEstimates;
      if (getStorageKey()) tryWriteLocalState(getStorageKey());
      oilReadingSaveStatus = { kind: "success", text: `Tank readings updated from Firebase (${readings.length} records).` };
      if (document.querySelector("#homeHeatingOilDialog")?.open) renderHomeHeatingOil();
      if (document.querySelector("#oilDailyUsageDialog")?.open) renderOilDailyUsageDialog();
    } catch (error) {
      oilReadingSaveStatus = { kind: "error", text: `Could not refresh tank readings from Firebase: ${error.message || error}` };
      if (document.querySelector("#homeHeatingOilDialog")?.open) renderHomeHeatingOil();
    }
  })();
  try { await oilReadingRefreshInFlight; } finally { oilReadingRefreshInFlight = null; }
}

function oilGallonsBetweenReadings(newer, older, data) {
  if (!older) return null;
  const delivered = data.deliveries.filter(item => item.date > older.date && item.date <= newer.date)
    .reduce((sum, item) => sum + item.gallons, 0);
  return { used: data.capacity * (older.percent - newer.percent) / 100 + delivered, delivered };
}

function oilDeliveryIntervalTooltip(row, previous, firstDate, cumulativeDays) {
  const currentPrice = row.amount == null ? "Invoice amount not recorded" : `Invoice paid: ${oilMoney(row.amount)}`;
  const current = `Current delivery: ${row.date} · ${oilNumber(row.gallons, 1)} gal · ${oilMoney(row.price)}/gal · ${currentPrice}`;
  if (!previous) return `First recorded delivery: ${row.date}\n${current}\nCumulative days: 0`;
  const days = Math.max(0, Math.round((oilDate(row.date) - oilDate(previous.date)) / 86400000));
  const priorPrice = previous.amount == null ? "Invoice amount not recorded" : `Invoice paid: ${oilMoney(previous.amount)}`;
  return `${previous.date} to ${row.date}: ${days} days\nApprox. gallons used: ${oilNumber(previous.gallons, 1)} gal (prior delivery amount; actual use was not measured)\nPrior delivery price: ${oilMoney(previous.price)}/gal · ${priorPrice}\n${current}\nCumulative days since ${firstDate}: ${cumulativeDays}`;
}

function oilTankDialMarks() {
  return Array.from({ length: 9 }, (_, index) => {
    const angle = Math.PI - index * Math.PI / 8;
    const point = radius => ({ x: 85 + radius * Math.cos(angle), y: 84 - radius * Math.sin(angle) });
    const inner = point(59), outer = point(64), label = point(75);
    const text = index === 0 ? "E" : index === 8 ? "F" : `${index}/8`;
    const reduced = index === 2 ? "1/4" : index === 4 ? "1/2" : index === 6 ? "3/4" : text;
    return `<line class="oil-dial-tick" x1="${inner.x.toFixed(1)}" y1="${inner.y.toFixed(1)}" x2="${outer.x.toFixed(1)}" y2="${outer.y.toFixed(1)}"/><text x="${label.x.toFixed(1)}" y="${(label.y + 3).toFixed(1)}" text-anchor="middle">${reduced}</text>`;
  }).join("");
}

function oilIsoToday() { return getLocalIsoDate(new Date()); }
function oilDate(value) { return new Date(`${value}T12:00:00`); }
function oilReadingWeekTemperatures(previous, current, weatherRows = oilDailyWeather.rows) {
  if (!previous) return [];
  const day = oilDate(previous.date), end = oilDate(current.date), values = [];
  while (day < end) {
    const date = getLocalIsoDate(day), weather = weatherRows.get(date);
    values.push({ date: date.slice(5), temp: Number.isFinite(weather?.temp) ? weather.temp : null, temperature: Number.isFinite(weather?.temp) ? `${oilNumber(weather.temp, 1)}°F` : "—", hdd: Number.isFinite(weather?.hdd) ? weather.hdd : null });
    day.setDate(day.getDate() + 1);
  }
  return values;
}
function oilReadingPeriodAnalysis(readings, data, weatherRows = oilDailyWeather.rows) {
  const periods = readings.slice(0, -1).map((row, index) => {
    const previous = readings[index + 1];
    const days = Math.round((oilDate(row.date) - oilDate(previous.date)) / 86400000);
    const used = oilGallonsBetweenReadings(row, previous, data)?.used;
    const weather = oilReadingWeekTemperatures(previous, row, weatherRows);
    const hdd = weather.map(item => item.hdd).filter(Number.isFinite);
    return { row, previous, days, used, hddDays: hdd.length, totalHdd: hdd.reduce((sum, value) => sum + value, 0) };
  });
  const current = periods[0];
  const baseline = periods.slice(1).filter(period => period.days >= 6 && period.days <= 8 && period.hddDays === period.days && period.used >= 0).slice(0, 3);
  if (!current || current.days < 6 || current.days > 8 || current.hddDays !== current.days || current.totalHdd <= 0 || current.used < 0 || baseline.length < 2) return null;
  const baselineGallons = baseline.reduce((sum, period) => sum + period.used, 0);
  const baselineHdd = baseline.reduce((sum, period) => sum + period.totalHdd, 0);
  if (!baselineHdd) return null;
  return { current, baseline, baselineGallons, baselineHdd, longer: periods.find(period => period.days > 8 && period.hddDays === period.days && period.used >= 0), expected: baselineGallons / baselineHdd * current.totalHdd };
}
function oilReadingAnalysisView(analysis) {
  if (!analysis) return "";
  const { current, baseline, baselineGallons, baselineHdd, longer, expected } = analysis;
  const baselineDays = baseline.reduce((sum, period) => sum + period.days, 0);
  const baselineWeekly = baselineGallons / baselineDays * 7;
  return `<section class="oil-reading-analysis" aria-label="Tank usage compared with previous periods"><h4>Latest reading in context</h4><div class="oil-reading-analysis-metrics"><div><small>Latest ${current.days}-day interval</small><strong>${oilNumber(current.used, 1)} gal</strong><span>Avg HDD ${oilNumber(current.totalHdd / current.days, 1)}</span></div><div><small>Previous ${baseline.length} weekly intervals</small><strong>${oilNumber(baselineWeekly, 1)} gal / 7 days</strong><span>Avg HDD ${oilNumber(baselineHdd / baselineDays, 1)}</span></div><div><small>Prior gallons/HDD at this week's HDD</small><strong>${oilNumber(expected, 1)} gal</strong><span>Reading-based change is ${oilNumber(Math.abs(current.used - expected), 1)} gal ${current.used >= expected ? "higher" : "lower"}</span></div></div><p>Compared with the previous ${baseline.length} short intervals, this reading implies ${oilNumber(current.used / expected, 1)}× the amount implied by the prior gallons/HDD rate. ${longer ? `The earlier ${longer.days}-day interval used ${oilNumber(longer.used, 1)} gal at average HDD ${oilNumber(longer.totalHdd / longer.days, 1)}; its longer span makes the weekly intervals a closer comparison. ` : ""}These are differences between gauge readings, not metered consumption. Similar HDD alone does not establish whether the gauge, burner, hot-water use, or another factor caused the change.</p></section>`;
}
function oilUsageTimelineChart(readings, data) {
  const periods = readings.slice(0, -1).map((row, index) => {
    const previous = readings[index + 1];
    const days = Math.round((oilDate(row.date) - oilDate(previous.date)) / 86400000);
    const used = oilGallonsBetweenReadings(row, previous, data)?.used;
    return { date: row.date, start: previous.date, days, used, weekly: days > 0 ? used / days * 7 : null };
  }).filter(item => item.days > 0 && Number.isFinite(item.used) && item.used >= 0).slice(0, 8).reverse();
  if (!periods.length) return `<div class="oil-usage-chart-empty">Add another tank reading to see usage over time.</div>`;
  const width = 760, height = 218, left = 40, right = 14, top = 25, bottom = 42;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const ceiling = Math.max(10, Math.ceil(Math.max(...periods.map(item => item.weekly)) * 1.2 / 10) * 10);
  const y = value => top + plotHeight * (1 - value / ceiling);
  const slot = plotWidth / periods.length, barWidth = Math.min(70, slot * .56);
  const prior = periods.slice(-4, -1).filter(item => item.days >= 6 && item.days <= 8);
  const priorAverage = prior.length >= 2 ? prior.reduce((sum, item) => sum + item.weekly, 0) / prior.length : null;
  const bars = periods.map((item, index) => {
    const center = left + (index + .5) * slot, barHeight = Math.max(1, top + plotHeight - y(item.weekly));
    const latest = index === periods.length - 1;
    return `<g class="oil-usage-bar ${latest ? "is-latest" : ""}"><title>${item.start} to ${item.date}: ${oilNumber(item.used, 1)} gal over ${item.days} days (${oilNumber(item.weekly, 1)} gal per 7 days)</title><rect x="${center - barWidth / 2}" y="${y(item.weekly)}" width="${barWidth}" height="${barHeight}" rx="6"/><text class="oil-usage-value" x="${center}" y="${Math.max(15, y(item.weekly) - 7)}" text-anchor="middle">${oilNumber(item.weekly, 1)}</text><text class="oil-usage-date" x="${center}" y="${height - 16}" text-anchor="middle">${item.date.slice(5)}</text></g>`;
  }).join("");
  return `<div class="oil-usage-chart"><div class="oil-usage-chart-heading"><div><h3>Oil use over time</h3><p>Gauge-derived gallons per 7 days · each bar ends on the reading date</p></div><span>Latest: ${oilNumber(periods.at(-1).used, 1)} gal in ${periods.at(-1).days} days</span></div><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Estimated oil use per seven days across tank reading intervals"><defs><linearGradient id="oilUsageBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1ba8c6"/><stop offset="1" stop-color="#1465a0"/></linearGradient><linearGradient id="oilUsageOrange" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffbf54"/><stop offset="1" stop-color="#e5732d"/></linearGradient></defs>${[0,.5,1].map(ratio => `<line class="oil-usage-grid" x1="${left}" x2="${width - right}" y1="${y(ceiling * ratio)}" y2="${y(ceiling * ratio)}"/><text class="oil-usage-axis" x="${left - 7}" y="${y(ceiling * ratio) + 4}" text-anchor="end">${oilNumber(ceiling * ratio)}</text>`).join("")}${priorAverage == null ? "" : `<line class="oil-usage-baseline" x1="${left}" x2="${width - right}" y1="${y(priorAverage)}" y2="${y(priorAverage)}"><title>Prior ${prior.length} weekly intervals average ${oilNumber(priorAverage, 1)} gal per 7 days</title></line>`}${bars}</svg><div class="oil-usage-chart-footer"><span><i></i>Reading intervals</span><span><i class="is-latest"></i>Latest interval</span>${priorAverage == null ? "" : `<span class="oil-usage-baseline-label">Dashed line: prior ${prior.length}-week average ${oilNumber(priorAverage, 1)} gal</span>`}</div></div>`;
}
function oilMoney(value) { return Number(value || 0).toLocaleString("en-US", { style: "currency", currency: "USD" }); }
function oilNumber(value, digits = 0) { return Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: digits }); }

// The workbook has delivery intervals rather than metered gallons consumed. Treat gallons
// delivered as an approximation of interval use and allocate each interval to calendar months.
function oilSeasonalRates(deliveries) {
  const rows = [...deliveries].filter(item => item.date >= "2022-01-01").sort((a, b) => a.date.localeCompare(b.date));
  const gallons = Array(12).fill(0), days = Array(12).fill(0);
  for (let i = 0; i < rows.length - 1; i++) {
    const start = oilDate(rows[i].date), end = oilDate(rows[i + 1].date);
    const span = Math.round((end - start) / 86400000);
    if (span < 14 || span > 220 || rows[i].gallons < 40) continue;
    const daily = rows[i].gallons / span;
    for (let d = 0; d < span; d++) {
      const date = new Date(start.getTime() + d * 86400000);
      const month = date.getMonth(); gallons[month] += daily; days[month]++;
    }
  }
  const overall = days.reduce((a, b) => a + b, 0) ? gallons.reduce((a, b) => a + b, 0) / days.reduce((a, b) => a + b, 0) : 0;
  return gallons.map((value, i) => days[i] >= 14 ? value / days[i] : overall);
}

function oilMonthlyUsageForYear(deliveries, year) {
  const rows = [...deliveries].sort((a, b) => a.date.localeCompare(b.date));
  const gallons = Array(12).fill(0), days = Array(12).fill(0);
  for (let i = 0; i < rows.length - 1; i++) {
    const start = oilDate(rows[i].date), end = oilDate(rows[i + 1].date);
    const span = Math.round((end - start) / 86400000);
    if (span < 14 || span > 220 || rows[i].gallons < 40) continue;
    const daily = rows[i].gallons / span;
    for (let d = 0; d < span; d++) {
      const date = new Date(start.getTime() + d * 86400000);
      if (date.getFullYear() !== Number(year)) continue;
      const month = date.getMonth();
      gallons[month] += daily; days[month]++;
    }
  }
  return gallons.map((value, month) => days[month] >= 14 ? value / days[month] : null);
}

function oilTypicalDailyHdd(month) {
  const values = (window.HOME_OIL_WEATHER || []).filter(([period, hdd]) => Number(period.slice(5)) === month + 1 && Number.isFinite(Number(hdd)));
  if (!values.length) return null;
  return values.reduce((sum, [period, hdd]) => sum + Number(hdd) / new Date(Number(period.slice(0, 4)), month + 1, 0).getDate(), 0) / values.length;
}

function oilDailyUse(day, rates, weatherRows) {
  const month = day.getMonth(), seasonal = rates[month];
  const warmBase = [5, 6, 7].reduce((sum, index) => sum + rates[index], 0) / 3;
  const observed = weatherRows.get(getLocalIsoDate(day));
  const typicalHdd = oilTypicalDailyHdd(month);
  if (!observed || !Number.isFinite(observed.hdd) || !typicalHdd || typicalHdd < 1) return { gallons: seasonal, weather: observed || null, source: "seasonal average" };
  const base = Math.min(warmBase, seasonal);
  const factor = Math.min(2.5, Math.max(0, observed.hdd / typicalHdd));
  return { gallons: base + (seasonal - base) * factor, weather: observed, source: "observed weather" };
}

async function oilLoadDailyWeather(force = false) {
  const data = oilData();
  const earliest = [...data.readings].filter(item => item.date <= oilIsoToday()).sort((a, b) => a.date.localeCompare(b.date))[0];
  if (!earliest || oilDailyWeather.status === "loading") return;
  const start = earliest.date;
  if (!force && oilDailyWeather.start === start && Date.now() - oilDailyWeather.checkedAt < 2 * 3600000) return;
  oilDailyWeather = { ...oilDailyWeather, status: "loading", start, error: "" };
  try {
    const url = `${OIL_DAILY_WEATHER_SOURCE}?${new URLSearchParams({ sid: "KHPN", sdate: start, edate: oilIsoToday(), elems: "avgt,hdd", output: "json" })}`;
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Weather request returned ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.data)) throw new Error(result.error || "Daily weather data unavailable");
    const rows = new Map(result.data.map(([date, temp, hdd]) => [date, { temp: temp == null || temp === "M" ? null : Number(temp), hdd: hdd == null || hdd === "M" ? null : Number(hdd) }]));
    oilDailyWeather = { status: "ready", rows, checkedAt: Date.now(), start, error: "" };
  } catch (error) {
    oilDailyWeather = { ...oilDailyWeather, status: "error", checkedAt: Date.now(), error: error.message || "Weather unavailable" };
  }
  if (document.querySelector("#homeHeatingOilDialog")?.open) renderHomeHeatingOil();
  if (document.querySelector("#oilDailyUsageDialog")?.open) renderOilDailyUsageDialog();
  if (oilDailyWeather.status === "ready") oilArchiveCompletedWeeks(oilWeeklyEstimates(oilProjection(oilData())));
}

function oilProjection(data, today = oilIsoToday()) {
  const latest = [...data.readings].filter(item => item.date <= today).sort((a, b) => `${b.date}T${b.time || "00:00"}`.localeCompare(`${a.date}T${a.time || "00:00"}`))[0];
  if (!latest) return { status: "missing" };
  const age = Math.round((oilDate(today) - oilDate(latest.date)) / 86400000);
  if (age > 90 || age < 0) return { status: "stale", latest, age };
  const rates = oilSeasonalRates(data.deliveries);
  if (!rates.some(rate => rate > 0)) return { status: "no-history", latest };
  let gallons = data.capacity * latest.percent / 100;
  const futureDeliveries = data.deliveries.filter(item => item.date > latest.date && item.date <= today);
  const daily = [];
  const date = oilDate(latest.date);
  while (date < oilDate(today)) {
    const iso = getLocalIsoDate(date);
    const starting = Math.max(0, Math.min(data.capacity, gallons));
    const delivery = iso === latest.date ? 0 : futureDeliveries.filter(item => item.date === iso).reduce((sum, item) => sum + item.gallons, 0);
    gallons = Math.min(data.capacity, gallons + delivery);
    const usage = oilDailyUse(date, rates, oilDailyWeather.rows);
    const readingHour = latest.time && /^\d{2}:\d{2}$/.test(latest.time) ? Number(latest.time.slice(0, 2)) + Number(latest.time.slice(3)) / 60 : 0;
    const dayFraction = iso === latest.date ? Math.max(0, (24 - readingHour) / 24) : 1;
    const used = Math.min(Math.max(0, gallons), usage.gallons * dayFraction);
    gallons -= used;
    daily.push({ date: iso, starting, delivery, used, ending: Math.max(0, gallons), percent: Math.max(0, gallons) / data.capacity * 100, weather: usage.weather, source: usage.source, dayFraction });
    date.setDate(date.getDate() + 1);
  }
  const todayDelivery = futureDeliveries.filter(item => item.date === today).reduce((sum, item) => sum + item.gallons, 0);
  if (todayDelivery) { gallons = Math.min(data.capacity, gallons + todayDelivery); daily.push({ date: today, starting: Math.max(0, gallons - todayDelivery), delivery: todayDelivery, used: 0, ending: gallons, percent: gallons / data.capacity * 100, weather: null, source: "delivery", dayFraction: 0 }); }
  const current = Math.max(0, Math.min(data.capacity, gallons));
  let refillDate = ""; let daysToRefill = 0;
  if (gallons <= data.capacity * 0.25) refillDate = today;
  while (gallons > data.capacity * 0.25 && daysToRefill < 366) {
    gallons -= rates[date.getMonth()];
    daysToRefill++;
    if (gallons <= data.capacity * 0.25) refillDate = getLocalIsoDate(date);
    date.setDate(date.getDate() + 1);
  }
  return { status: age > 30 ? "stale-estimate" : "ready", latest, age, current, percent: current / data.capacity * 100, refillDate, daysToRefill, rates, daily };
}

function oilTankMiniTrend(projection, data) {
  if (!Number.isFinite(projection.percent)) return "";
  const modeled = (projection.daily || []).filter(row => row.dayFraction > 0).slice(-14);
  let levels, caption, description;
  if (modeled.length) {
    levels = [modeled[0].starting / data.capacity * 100, ...modeled.map(row => row.percent)];
    const days = modeled.reduce((sum, row) => sum + row.dayFraction, 0);
    const gallonsPerDay = modeled.reduce((sum, row) => sum + row.used, 0) / Math.max(days, 0.01);
    caption = `Estimated use: ${oilNumber(gallonsPerDay, 1)} gal/day · ${(gallonsPerDay / data.capacity * 100).toFixed(2)} points/day`;
    description = `Simulated tank level over ${oilNumber(days, 1)} days, from ${levels[0].toFixed(1)} to ${levels.at(-1).toFixed(1)} percent`;
  } else {
    const earlier = [...data.readings].filter(row => row.date < projection.latest.date || row.date === projection.latest.date && (row.time || "") < (projection.latest.time || ""))
      .sort((a, b) => `${b.date}T${b.time || ""}`.localeCompare(`${a.date}T${a.time || ""}`))[0];
    if (!earlier) return `<div class="oil-tank-trend-empty">Daily trend starts after the first modeled day.</div>`;
    const days = Math.max(1, Math.round((oilDate(projection.latest.date) - oilDate(earlier.date)) / 86400000));
    const pointsPerDay = (projection.latest.percent - earlier.percent) / days;
    levels = [earlier.percent, projection.latest.percent];
    caption = `Gauge change: ${pointsPerDay < 0 ? "−" : "+"}${Math.abs(pointsPerDay).toFixed(2)} points/day · ${days} days`;
    description = `Physical gauge changed from ${earlier.percent} to ${projection.latest.percent} percent over ${days} days`;
  }
  const low = Math.max(0, Math.min(...levels) - 3), high = Math.min(100, Math.max(...levels) + 3);
  const y = value => 32 - (value - low) / Math.max(1, high - low) * 26;
  const points = levels.map((value, index) => `${(index / Math.max(1, levels.length - 1) * 100).toFixed(1)},${y(value).toFixed(1)}`).join(" ");
  return `<div class="oil-tank-trend" role="img" aria-label="${description}"><svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 32H100" class="oil-tank-trend-baseline"/><polyline points="${points}" class="oil-tank-trend-line"/><circle cx="100" cy="${y(levels.at(-1)).toFixed(1)}" r="2.5" class="oil-tank-trend-dot"/></svg><small>${caption}</small></div>`;
}

function oilBarChart(rates, label = "seasonal average") {
  const labels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const max = Math.max(1, ...rates.filter(Number.isFinite));
  return `<div class="oil-chart-bars" role="img" aria-label="Estimated daily oil use by month for ${escapeAttribute(label)}">${rates.map((rate, i) => `<div class="oil-chart-month ${Number.isFinite(rate) ? "" : "oil-chart-missing"}"><span class="oil-chart-value">${Number.isFinite(rate) ? oilNumber(rate, 1) : "—"}</span><div class="oil-chart-track">${Number.isFinite(rate) ? `<div style="height:${Math.max(2, rate / max * 100)}%"></div>` : ""}</div><span>${labels[i]}</span></div>`).join("")}</div>`;
}

function oilAnnualChart(deliveries) {
  const totals = new Map();
  deliveries.forEach(item => { const year = item.date.slice(0, 4); const prior = totals.get(year) || { gallons: 0, cost: 0 }; prior.gallons += item.gallons; prior.cost += item.amount ?? item.gallons * item.price; totals.set(year, prior); });
  const years = [...totals.keys()].filter(year => year >= "2015" && year < oilIsoToday().slice(0, 4)).sort();
  const max = Math.max(1, ...years.map(year => totals.get(year).gallons));
  return `<div class="oil-annual-bars" role="img" aria-label="Full-year oil deliveries in gallons">${years.map(year => `<div><b>${oilNumber(totals.get(year).gallons)} gal</b><i style="width:${totals.get(year).gallons / max * 100}%"></i><span>${year} · ${oilMoney(totals.get(year).cost)}</span></div>`).join("")}</div>`;
}

function oilEfficiencyAnalysis(deliveries, today = oilIsoToday()) {
  const currentYear = Number(today.slice(0, 4));
  const annual = new Map();
  deliveries.forEach(item => {
    const year = Number(item.date.slice(0, 4));
    annual.set(year, (annual.get(year) || 0) + item.gallons);
  });
  const annualRows = [...annual].filter(([year]) => year >= 2015 && year < currentYear).sort((a, b) => a[0] - b[0]);
  const preAnnual = annualRows.filter(([year]) => year <= 2021);
  const postAnnual = annualRows.filter(([year]) => year >= 2023);
  const seasonEndYear = Number(today.slice(5, 7)) >= 5 ? currentYear : currentYear - 1;
  const seasons = [];
  for (let startYear = 2015; startYear < seasonEndYear; startYear++) {
    const gallons = deliveries.filter(item => item.date >= `${startYear}-09-01` && item.date < `${startYear + 1}-05-01`).reduce((sum, item) => sum + item.gallons, 0);
    if (gallons > 0) seasons.push({ startYear, gallons });
  }
  const preSeasons = seasons.filter(item => item.startYear <= 2021);
  const postSeasons = seasons.filter(item => item.startYear >= 2022);
  const average = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
  const annualBefore = average(preAnnual.map(([, gallons]) => gallons));
  const annualAfter = average(postAnnual.map(([, gallons]) => gallons));
  const winterBefore = average(preSeasons.map(item => item.gallons));
  const winterAfter = average(postSeasons.map(item => item.gallons));
  return { annualRows, preAnnual, postAnnual, annualBefore, annualAfter, winterBefore, winterAfter, preSeasons, postSeasons };
}

function oilEfficiencyView(deliveries) {
  const analysis = oilEfficiencyAnalysis(deliveries);
  const { annualRows, preAnnual, postAnnual, annualBefore, annualAfter, winterBefore, winterAfter, preSeasons, postSeasons } = analysis;
  if (annualBefore == null || annualAfter == null) return '<section class="oil-card"><h3>Oil use before and after 2022</h3><p>Enter deliveries from both before and after the summer 2022 siding and window work to compare them.</p></section>';
  const annualChange = (annualAfter / annualBefore - 1) * 100;
  const winterChange = winterBefore && winterAfter != null ? (winterAfter / winterBefore - 1) * 100 : null;
  const max = Math.max(...annualRows.map(([, gallons]) => gallons), 1);
  const annualLabel = annualChange < 0 ? `${Math.abs(annualChange).toFixed(1)}% fewer gallons delivered` : `${annualChange.toFixed(1)}% more gallons delivered`;
  return `<div class="oil-efficiency">
    <section class="oil-card oil-efficiency-intro"><h3>Oil use before and after the 2022 home improvements</h3><p>Energy-efficient siding and replacement of several large windows were completed in summer 2022. This compares completed years before the work with completed years after it; 2022 is shown as a transition year.</p><div class="oil-efficiency-kpis"><article><small>Before · 2015–2021</small><strong>${oilNumber(annualBefore)} gal/year</strong><span>${preAnnual.length} completed years</span></article><article><small>After · 2023–${postAnnual.at(-1)?.[0]}</small><strong>${oilNumber(annualAfter)} gal/year</strong><span>${postAnnual.length} completed years</span></article><article class="${annualChange < 0 ? "oil-efficiency-lower" : ""}"><small>Change in delivered oil</small><strong>${annualLabel}</strong><span>${oilNumber(Math.abs(annualAfter - annualBefore))} gal/year ${annualChange < 0 ? "less" : "more"}</span></article></div></section>
    <div class="oil-two-col"><section class="oil-card"><h3>Annual oil deliveries <small>gallons · completed years</small></h3><div class="oil-efficiency-bars" role="img" aria-label="Annual oil deliveries before and after summer 2022">${annualRows.map(([year, gallons]) => `<div class="oil-efficiency-bar ${year === 2022 ? "is-transition" : year < 2022 ? "is-before" : "is-after"}"><span>${year}</span><i><b style="width:${gallons / max * 100}%"></b></i><strong>${oilNumber(gallons)} gal</strong></div>`).join("")}</div><p>Blue: before · gold: 2022 transition · green: after. The latest completed year, ${postAnnual.at(-1)?.[0]}, had ${oilNumber(postAnnual.at(-1)?.[1])} gallons. Results vary by year, so the lower average is not a guaranteed annual saving.</p></section><section class="oil-card"><h3>Heating-season cross-check <small>September–April deliveries</small></h3>${winterChange == null ? '<p>Not enough completed heating seasons for a comparison.</p>' : `<div class="oil-efficiency-season"><div><span>Before · ${preSeasons.length} seasons</span><strong>${oilNumber(winterBefore)} gal/season</strong></div><div><span>After · ${postSeasons.length} seasons</span><strong>${oilNumber(winterAfter)} gal/season</strong></div><div><span>Change</span><strong>${Math.abs(winterChange).toFixed(1)}% ${winterChange < 0 ? "lower" : "higher"}</strong></div></div><p>This uses deliveries in the same September–April window. It supports the annual comparison but can shift oil between seasons when delivery dates change.</p>`}<h3>What the data supports</h3><p>The records suggest lower oil deliveries after the work. They do not prove how much the siding and windows saved. Delivery gallons are not metered consumption, beginning and ending tank levels are unknown, and this comparison does not adjust for winter weather, occupancy, thermostat settings, or other changes.</p></section></div>
  </div>`;
}

function oilProjectionChartPoints(data, projection) {
  const today = oilIsoToday(), year = Number(today.slice(0, 4));
  const startYear = today.slice(5) >= "09-01" ? year : year - 1;
  const start = `${startYear}-09-01`, end = `${startYear + 1}-04-30`;
  const readings = (data.readings || []).filter(row => row.date >= start && row.date <= end && row.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.time || "").localeCompare(String(b.time || "")))
    .map(row => ({ date: row.date, gallons: data.capacity * row.percent / 100, kind: "reading", time: row.time }));
  const forecast = [];
  if (readings.length && Number.isFinite(projection.percent) && today <= end) {
    const latest = readings.at(-1);
    forecast.push({ ...latest, kind: "forecast start" });
    let gallons = latest.gallons;
    if (latest.date < today) {
      gallons = projection.current;
      forecast.push({ date: today, gallons, kind: "estimated now" });
    }
    const day = oilDate(today);
    while (getLocalIsoDate(day) < end && gallons > 0) {
      gallons = Math.max(0, gallons - Math.max(0, projection.rates[day.getMonth()] || 0));
      day.setDate(day.getDate() + 1);
      forecast.push({ date: getLocalIsoDate(day), gallons, kind: "forecast" });
    }
  }
  return { start, end, readings, forecast, deliveries: (data.deliveries || []).filter(row => row.date >= start && row.date <= end && row.date <= today) };
}

function renderOilProjectionChart() {
  const dialog = document.querySelector("#oilProjectionChartDialog");
  if (!dialog) return;
  const data = oilData(), projection = oilProjection(data), season = oilProjectionChartPoints(data, projection);
  if (!season.readings.length) { dialog.innerHTML = `<div class="oil-daily-head"><h2>Cold-season tank trend</h2><button type="button" class="icon-button" id="oilChartClose">×</button></div><p>Record a gauge reading during this September–April season to see its progression.</p>`; dialog.querySelector("#oilChartClose").onclick = () => dialog.close(); return; }
  const width = 1040, height = 410, left = 68, right = 90, top = 25, bottom = 60;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const startTime = oilDate(season.start).getTime(), endTime = oilDate(season.end).getTime();
  const x = date => left + (oilDate(date).getTime() - startTime) / (endTime - startTime) * plotWidth;
  const y = gallons => top + (1 - gallons / data.capacity) * plotHeight;
  const trace = rows => rows.map((point, index) => `${index ? "L" : "M"}${x(point.date).toFixed(1)},${y(point.gallons).toFixed(1)}`).join(" ");
  const zoneY = y(data.capacity * .25);
  const runOut = season.forecast.find(point => point.gallons <= 0);
  const inspectPoints = [...season.readings, ...season.forecast.filter(point => point.kind !== "forecast start")];
  const display = point => `${point.date}${point.time ? ` ${point.time}` : ""} · ${oilNumber(point.gallons, 1)} gal (${(point.gallons / data.capacity * 100).toFixed(1)}%) · ${point.kind === "reading" ? "Physical gauge reading" : point.kind === "estimated now" ? "Estimated now" : "Projection without a new delivery"}`;
  const monthTicks = Array.from({ length: 8 }, (_, index) => { const month = new Date(Number(season.start.slice(0, 4)), 8 + index, 1); return { date: getLocalIsoDate(month), label: month.toLocaleString("en-US", { month: "short", year: "2-digit" }) }; });
  dialog.innerHTML = `<div class="oil-daily-head"><div><h2>Tank level trend · full cold season</h2><p>September–April gauge readings and a seasonal-use projection from the latest reading. Future weather and deliveries may change the estimate.</p></div><button type="button" class="icon-button" id="oilChartClose" aria-label="Close chart">×</button></div>
    <div class="oil-projection-summary"><div><small>Estimated now</small><strong>${oilNumber(projection.current, 1)} gal · ${projection.percent.toFixed(1)}%</strong></div><div><small>Saved readings this season</small><strong>${season.readings.length}</strong><span>${season.readings[0].date} to ${season.readings.at(-1).date}</span></div><div><small>Estimated empty without delivery</small><strong>${runOut ? runOut.date : "Not reached this season"}</strong><span>Projection ends at empty; future refills are not assumed.</span></div></div>
    <div class="oil-projection-chart-wrap"><svg class="oil-projection-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tank level from September through April, with physical readings, known deliveries, and projection until estimated empty">
      <rect x="${left}" y="${zoneY}" width="${plotWidth}" height="${top + plotHeight - zoneY}" class="oil-chart-low-zone"/>
      ${[0,.25,.5,.75,1].map(ratio => `<line x1="${left}" x2="${left + plotWidth}" y1="${y(data.capacity * ratio)}" y2="${y(data.capacity * ratio)}" class="${ratio ? "oil-chart-reference" : "oil-chart-axis"}"/><text x="${left - 10}" y="${y(data.capacity * ratio) + 5}" text-anchor="end">${oilNumber(data.capacity * ratio)} gal</text><text x="${left + plotWidth + 10}" y="${y(data.capacity * ratio) + 5}">${ratio * 100}%</text>`).join("")}
      ${monthTicks.map(tick => `<line x1="${x(tick.date)}" x2="${x(tick.date)}" y1="${top}" y2="${top + plotHeight}" class="oil-chart-grid"/><text x="${x(tick.date)}" y="${height - 22}" text-anchor="middle">${tick.label}</text>`).join("")}
      ${season.deliveries.map(item => `<path d="M${x(item.date) - 5},${top + 2} L${x(item.date) + 5},${top + 2} L${x(item.date)},${top + 12} Z" class="oil-chart-delivery"><title>Delivery ${item.date}: ${oilNumber(item.gallons, 1)} gal</title></path>`).join("")}
      <path d="${trace(season.readings)}" class="oil-chart-reading-line"/>
      <path d="${trace(season.forecast)}" class="oil-chart-projection-line"/>
      ${season.readings.map(point => `<circle cx="${x(point.date)}" cy="${y(point.gallons)}" r="5" class="oil-chart-actual-dot"/>`).join("")}
      ${season.forecast.filter((point, index) => index && (index % 7 === 0 || point === runOut)).map(point => `<circle cx="${x(point.date)}" cy="${y(point.gallons)}" r="3" class="oil-chart-projection-dot"/>`).join("")}
      <line class="oil-chart-cursor" x1="${x(season.readings.at(-1).date)}" x2="${x(season.readings.at(-1).date)}" y1="${top}" y2="${top + plotHeight}"/>
      <rect class="oil-chart-hit" x="${left}" y="${top}" width="${plotWidth}" height="${plotHeight}" fill="transparent"/>
    </svg></div><div class="oil-chart-readout" id="oilChartReadout" aria-live="polite">${display(season.readings.at(-1))}</div>
    <div class="oil-chart-legend"><span>● Blue: physical gauge readings</span><span>-- Orange: projected tank level</span><span>▼ Green: recorded delivery</span><span>-- 25%, 50%, 75% reference</span><span>Pink: low fuel (≤25%)</span></div>
    <p class="oil-daily-explain">Touch or move across the chart to inspect a reading or projected day. The forecast stops at estimated empty and does not assume a future delivery. Check the physical gauge before ordering.</p>`;
  dialog.querySelector("#oilChartClose").onclick = () => dialog.close();
  const svg = dialog.querySelector(".oil-projection-chart"), cursor = dialog.querySelector(".oil-chart-cursor"), readout = dialog.querySelector("#oilChartReadout");
  const inspect = event => { const box = svg.getBoundingClientRect(), px = (event.clientX - box.left) / box.width * width; const point = inspectPoints.reduce((closest, candidate) => Math.abs(x(candidate.date) - px) < Math.abs(x(closest.date) - px) ? candidate : closest); cursor.setAttribute("x1", x(point.date)); cursor.setAttribute("x2", x(point.date)); readout.textContent = display(point); };
  svg.addEventListener("pointermove", inspect); svg.addEventListener("pointerdown", inspect);
}

function openOilProjectionChart() {
  let dialog = document.querySelector("#oilProjectionChartDialog");
  if (!dialog) { dialog = document.createElement("dialog"); dialog.id = "oilProjectionChartDialog"; document.body.append(dialog); }
  renderOilProjectionChart();
  if (!dialog.open) dialog.showModal();
}

function oilWeeklyEstimates(projection, today = oilIsoToday()) {
  const weeks = new Map();
  for (const row of projection.daily || []) {
    const start = oilDate(row.date);
    start.setDate(start.getDate() - (start.getDay() + 6) % 7);
    const weekStart = getLocalIsoDate(start);
    const weekEndDate = oilDate(weekStart);
    weekEndDate.setDate(weekEndDate.getDate() + 6);
    const weekEnd = getLocalIsoDate(weekEndDate);
    if (!weeks.has(weekStart)) weeks.set(weekStart, { weekStart, weekEnd, readingId: projection.latest.id, startGallons: row.starting, delivered: 0, used: 0, endGallons: row.ending, endPercent: row.percent, observedDays: 0, modeledDays: 0 });
    const week = weeks.get(weekStart);
    week.delivered += row.delivery;
    week.used += row.used;
    week.endGallons = row.ending;
    week.endPercent = row.percent;
    week.observedDays += row.source === "observed weather" ? 1 : 0;
    week.modeledDays++;
  }
  return [...weeks.values()].map(week => ({ ...week, complete: week.weekEnd < today }));
}

async function oilArchiveCompletedWeeks(weeks) {
  const completed = weeks.filter(week => week.complete);
  if (!completed.length || oilWeeklyArchiveInFlight || !supabaseEnabled || !supabaseClient || activeClientId !== "admin") return;
  const existing = new Set((oilData().weeklyEstimates || []).map(item => `${item.weekStart}|${item.readingId}`));
  if (completed.every(item => existing.has(`${item.weekStart}|${item.readingId}`))) return;
  oilWeeklyArchiveInFlight = true;
  try {
    const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId());
    let merged = [];
    await supabaseClient.runTransaction(supabaseClient.db, async transaction => {
      const snapshot = await transaction.get(docRef);
      if (!snapshot.exists()) throw new Error("Admin Firebase record is missing.");
      merged = Array.isArray(snapshot.data()?.state?.homeHeatingOil?.weeklyEstimates) ? [...snapshot.data().state.homeHeatingOil.weeklyEstimates] : [];
      const saved = new Set(merged.map(item => `${item.weekStart}|${item.readingId}`));
      for (const week of completed) if (!saved.has(`${week.weekStart}|${week.readingId}`)) {
        const { complete, ...record } = week;
        merged.push({ ...record, savedAt: new Date().toISOString() });
      }
      transaction.update(docRef, { "state.homeHeatingOil.weeklyEstimates": merged });
    });
    oilData().weeklyEstimates = normalizeHomeHeatingOil({ weeklyEstimates: merged }).weeklyEstimates;
    if (getStorageKey()) tryWriteLocalState(getStorageKey());
    if (document.querySelector("#oilDailyUsageDialog")?.open) renderOilDailyUsageDialog();
  } catch (error) {
    console.warn("Could not archive weekly oil estimates:", error);
  } finally { oilWeeklyArchiveInFlight = false; }
}

function renderOilDailyUsageDialog() {
  const dialog = document.querySelector("#oilDailyUsageDialog");
  if (!dialog) return;
  const data = oilData(), projection = oilProjection(data);
  const daily = projection.daily || [];
  const used = daily.reduce((sum, row) => sum + row.used, 0);
  const weatherDays = daily.filter(row => row.source === "observed weather").length;
  const weeks = oilWeeklyEstimates(projection);
  const archived = data.weeklyEstimates || [];
  const archivedKeys = new Set(archived.map(item => `${item.weekStart}|${item.readingId}`));
  const weeklyRows = [...archived.map(item => ({ ...item, archived: true })), ...weeks.filter(item => !archivedKeys.has(`${item.weekStart}|${item.readingId}`))]
    .sort((a, b) => b.weekStart.localeCompare(a.weekStart));
  const weeklyTable = `<p class="oil-daily-explain">Completed weeks are saved to Admin Firebase and remain available after a new gauge reading. The current week is a live estimate and may change as weather observations arrive.</p>
    <div class="oil-table-wrap oil-daily-table-wrap"><table class="oil-table oil-daily-table"><thead><tr><th>Week</th><th>Start</th><th>Delivered</th><th>Used</th><th>End</th><th>Tank</th><th>Weather days</th><th>Record</th></tr></thead><tbody>${weeklyRows.length ? weeklyRows.map(item => `<tr><td>${item.weekStart}–${item.weekEnd}</td><td>${oilNumber(item.startGallons, 1)} gal</td><td>${item.delivered ? `+${oilNumber(item.delivered, 1)} gal` : "—"}</td><td>${oilNumber(item.used, 1)} gal</td><td>${oilNumber(item.endGallons, 1)} gal</td><td>${Number(item.endPercent).toFixed(1)}%</td><td>${item.observedDays} of ${item.modeledDays}</td><td>${item.archived ? "Saved" : item.complete ? "Saving…" : "Live estimate"}</td></tr>`).join("") : `<tr><td colspan="8">No modeled weeks yet. Record a gauge reading to begin.</td></tr>`}</tbody></table></div>`;
  dialog.innerHTML = `<div class="oil-daily-head"><div><h2>Daily tank-level estimate</h2><p>Starting from the latest physical gauge reading, ${projection.latest?.date || "not recorded"}${projection.latest?.time ? ` at ${projection.latest.time}` : ""}.</p></div><button type="button" class="icon-button" id="oilDailyClose" aria-label="Close daily usage">×</button></div>
    <div class="oil-estimate-view-tabs" role="group" aria-label="Tank estimate view"><button type="button" id="oilShowDailyEstimate" class="${oilEstimateView === "daily" ? "active" : "ghost"}" aria-pressed="${oilEstimateView === "daily"}">Daily detail</button><button type="button" id="oilShowWeeklyEstimate" class="${oilEstimateView === "weekly" ? "active" : "ghost"}" aria-pressed="${oilEstimateView === "weekly"}">Weekly history (${archived.length} saved)</button></div>
    ${projection.status === "missing" || projection.status === "stale" || projection.status === "no-history" ? `<p class="oil-info">A recent gauge reading and delivery history are needed to simulate daily tank use.</p>${oilEstimateView === "weekly" ? weeklyTable : ""}` : `<div class="oil-daily-summary"><div><small>Estimated now</small><strong>${oilNumber(projection.current, 1)} gal · ${projection.percent.toFixed(1)}%</strong></div><div><small>Modeled use since reading</small><strong>${oilNumber(used, 1)} gal</strong></div><div><small>Observed-weather days</small><strong>${weatherDays} of ${daily.length}</strong></div></div>
    <button type="button" id="oilOpenProjectionChart" class="oil-chart-open-button">View full cold-season tank chart ↗</button>
    <p class="oil-daily-explain">Each completed day subtracts an estimate based on historical delivery intervals and that day's Westchester Airport heating degree days. A missing observation uses the seasonal average. This is a simulation, not a new gauge reading.</p>
    ${oilEstimateView === "weekly" ? weeklyTable : `<div class="oil-table-wrap oil-daily-table-wrap"><table class="oil-table oil-daily-table"><thead><tr><th>Day modeled</th><th title="Daily average outdoor air temperature in °F, reported as avgt by ACIS for Westchester County Airport (KHPN). It represents the modeled day, not the current temperature or a thermostat reading. A dash means the daily observation is unavailable; the oil-use estimate then uses the seasonal average.">Temp ⓘ</th><th title="Heating degree days (HDD) measure how far the daily average temperature falls below 65°F: HDD = max(0, 65°F − daily average °F). A 45°F day has 20 HDD; a 70°F day has 0. The value comes from the Westchester Airport (KHPN) ACIS weather record. The oil estimate compares this day’s HDD with the historical average for that month; missing weather uses the seasonal average.">HDD ⓘ</th><th>Start</th><th>Delivered</th><th>Used</th><th>End</th><th>Change</th><th>Tank</th><th>Basis</th></tr></thead><tbody>${daily.length ? [...daily].reverse().map(row => `<tr><td>${row.date}</td><td>${Number.isFinite(row.weather?.temp) ? `${oilNumber(row.weather.temp, 1)}°F` : "—"}</td><td>${Number.isFinite(row.weather?.hdd) ? oilNumber(row.weather.hdd, 1) : "—"}</td><td>${oilNumber(row.starting, 1)}</td><td>${row.delivery ? `+${oilNumber(row.delivery, 1)}` : "—"}</td><td>${row.used ? `−${oilNumber(row.used, 2)}` : "—"}</td><td>${oilNumber(row.ending, 1)}</td><td>${row.ending - row.starting >= 0 ? "+" : "−"}${oilNumber(Math.abs(row.ending - row.starting), 2)} gal</td><td>${row.percent.toFixed(1)}%</td><td>${row.source}${row.dayFraction > 0 && row.dayFraction < 1 ? " · partial day" : ""}</td></tr>`).join("") : `<tr><td colspan="10">No completed day since the latest gauge reading. The next day's estimate will appear here.</td></tr>`}</tbody></table></div>`}`}
    <div class="oil-daily-actions"><a href="${OIL_DAILY_WEATHER_SOURCE}?sid=KHPN&date=${oilIsoToday()}&elems=avgt,hdd&output=json" target="_blank" rel="noopener">ACIS weather source</a><button type="button" id="oilDailyRefresh" class="ghost">Refresh weather</button></div>${oilDailyWeather.error ? `<p class="oil-price-error">Weather request failed: ${escapeHtml(oilDailyWeather.error)}. Seasonal estimates are shown where observations are unavailable.</p>` : ""}`;
  dialog.querySelector("#oilDailyClose")?.addEventListener("click", () => dialog.close());
  dialog.querySelector("#oilShowDailyEstimate")?.addEventListener("click", () => { oilEstimateView = "daily"; renderOilDailyUsageDialog(); });
  dialog.querySelector("#oilShowWeeklyEstimate")?.addEventListener("click", () => { oilEstimateView = "weekly"; renderOilDailyUsageDialog(); });
  dialog.querySelector("#oilOpenProjectionChart")?.addEventListener("click", openOilProjectionChart);
  dialog.querySelector("#oilDailyRefresh")?.addEventListener("click", () => oilLoadDailyWeather(true));
}

function openOilGaugePhotoDialog() {
  const photoFolder = String.raw`C:\Software Developement\ChatGPT Codex\Patrick Glanville\Home Heating Oil\Tank Level`;
  let dialog = document.querySelector("#oilGaugePhotoDialog");
  if (!dialog) { dialog = document.createElement("dialog"); dialog.id = "oilGaugePhotoDialog"; document.body.append(dialog); }
  dialog.innerHTML = `<div class="oil-daily-head"><div><h2>Read a tank gauge photo</h2><p>Drop or choose a clear photo to read the gauge automatically.</p></div><button type="button" class="icon-button" id="oilPhotoClose" aria-label="Close gauge photo">×</button></div>
    <p class="oil-photo-folder"><strong>Tank photo folder on the home computer</strong><code>${photoFolder}</code></p>
    <label class="oil-photo-choose" id="oilPhotoDropZone">Drop a gauge photo here or choose a file<input id="oilGaugePhotoFile" type="file" accept="image/jpeg,image/png,image/webp"></label>
    <p class="oil-photo-help">On this computer, the local reader sends the photo to OpenAI for a suggested level. Check the physical gauge before saving. If it cannot read the photo, tap these four points in order: <b>needle pivot</b>, <b>Empty (E)</b>, <b>Full (F)</b>, then <b>needle tip</b>. The photo is not saved to Firebase.</p>
    <div class="oil-photo-stage" id="oilPhotoStage" hidden><div class="oil-photo-image-wrap" id="oilPhotoImageWrap"><img id="oilPhotoImage" alt="Uploaded oil tank gauge"></div></div>
    <div class="oil-photo-controls"><strong id="oilPhotoStep" role="status">Choose a photo to begin.</strong><button type="button" class="ghost" id="oilPhotoReset" disabled>Start markings over</button></div>
    <div class="oil-photo-result" id="oilPhotoResult" hidden><strong id="oilPhotoEstimate"></strong><p>Check the suggested level against the physical gauge. Correct it here if needed; the photo reader can misjudge a pointer between marks.</p><label>Verified tank level (%) <input id="oilPhotoVerifiedPercent" type="number" min="0" max="100" step="0.1"></label><button type="button" id="oilPhotoUseReading">Use this level in a new reading</button></div>`;
  const steps = ["needle pivot", "Empty (E)", "Full (F)", "needle tip"];
  const fileInput = dialog.querySelector("#oilGaugePhotoFile"), dropZone = dialog.querySelector("#oilPhotoDropZone"), image = dialog.querySelector("#oilPhotoImage"), wrap = dialog.querySelector("#oilPhotoImageWrap"), stage = dialog.querySelector("#oilPhotoStage"), step = dialog.querySelector("#oilPhotoStep"), reset = dialog.querySelector("#oilPhotoReset"), result = dialog.querySelector("#oilPhotoResult"), estimate = dialog.querySelector("#oilPhotoEstimate");
  let photoUrl = "", points = [], suggested = null, explanation = "", requestId = 0;
  const resetPoints = () => { points = []; suggested = null; wrap.querySelectorAll(".oil-photo-marker").forEach(marker => marker.remove()); result.hidden = true; step.textContent = `Tap the ${steps[0]}.`; };
  const cleanup = () => { if (photoUrl) URL.revokeObjectURL(photoUrl); photoUrl = ""; };
  dialog.querySelector("#oilPhotoClose").onclick = () => dialog.close();
  dialog.addEventListener("close", cleanup, { once: true });
  const loadPhoto = async file => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 12 * 1024 * 1024) { step.textContent = "Choose a JPEG, PNG, or WebP photo under 12 MB."; return; }
    const currentRequest = ++requestId;
    cleanup(); photoUrl = URL.createObjectURL(file); image.src = photoUrl; stage.hidden = false; reset.disabled = false; resetPoints();
    image.onerror = () => { step.textContent = "This image could not be displayed. Try a JPEG or PNG photo."; stage.hidden = true; };
    step.textContent = "Reading the gauge automatically…";
    try {
      const response = await fetch("http://127.0.0.1:8765/read-gauge", { method: "POST", headers: { "Content-Type": file.type }, body: file });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Automatic reading failed");
      if (currentRequest !== requestId || !dialog.open) return;
      suggested = Number(payload.percent);
      if (!Number.isFinite(suggested) || suggested < 0 || suggested > 100) throw new Error("The reader did not return a valid level");
      explanation = String(payload.explanation || "");
      estimate.textContent = `Automatic estimate: ${suggested.toFixed(1)}% · ${oilNumber(oilData().capacity * suggested / 100)} gal. ${explanation}`;
      dialog.querySelector("#oilPhotoVerifiedPercent").value = suggested.toFixed(1);
      step.textContent = "Review the reading, then use it in a new record or mark the photo manually.";
      result.hidden = false;
    } catch (error) {
      if (currentRequest !== requestId || !dialog.open) return;
      step.textContent = `Automatic reading unavailable: ${error.message || error}. Mark the four points on the photo instead.`;
    }
  };
  fileInput.onchange = () => loadPhoto(fileInput.files?.[0]);
  dropZone.ondragover = event => { event.preventDefault(); dropZone.classList.add("drag-over"); };
  dropZone.ondragleave = () => dropZone.classList.remove("drag-over");
  dropZone.ondrop = event => { event.preventDefault(); dropZone.classList.remove("drag-over"); loadPhoto(event.dataTransfer?.files?.[0]); };
  reset.onclick = () => { requestId++; resetPoints(); };
  wrap.onclick = event => {
    if (!image.complete || !image.naturalWidth || points.length >= 4) return;
    const rect = image.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    if (!points.length) requestId++;
    points.push({ x, y });
    const marker = document.createElement("span"); marker.className = "oil-photo-marker"; marker.textContent = String(points.length); marker.style.left = `${x * 100}%`; marker.style.top = `${y * 100}%`; marker.title = steps[points.length - 1]; wrap.append(marker);
    if (points.length < 4) { step.textContent = `Tap the ${steps[points.length]}.`; return; }
    const angle = point => Math.atan2(-(point.y - points[0].y), point.x - points[0].x);
    const turn = (from, to) => (from - to + Math.PI * 2) % (Math.PI * 2);
    const span = turn(angle(points[1]), angle(points[2]));
    const position = turn(angle(points[1]), angle(points[3]));
    if (span < .35 || span > 5.5 || position > span + .25) { step.textContent = "The marks do not describe the gauge arc. Start over and mark E, F, and the needle tip carefully."; reset.disabled = false; return; }
    const percent = Math.max(0, Math.min(100, position / span * 100));
    suggested = Math.round(percent * 10) / 10;
    explanation = "Manual four-point gauge estimate";
    estimate.textContent = `Photo estimate: ${suggested.toFixed(1)}% · ${oilNumber(oilData().capacity * suggested / 100)} gal. Check the physical gauge before saving.`;
    dialog.querySelector("#oilPhotoVerifiedPercent").value = suggested.toFixed(1);
    step.textContent = "Review the estimate, or start the markings over."; result.hidden = false;
  };
  dialog.querySelector("#oilPhotoUseReading").onclick = () => {
    const verified = Number(dialog.querySelector("#oilPhotoVerifiedPercent").value);
    if (suggested == null || !Number.isFinite(verified) || verified < 0 || verified > 100) return;
    dialog.close(); oilTab = "readings"; oilEditingReadingId = ""; oilReadingSaveStatus = { kind: "", text: "" }; renderHomeHeatingOil();
    const form = document.querySelector("#oilReadingForm"); if (!form) return;
    form.elements.percent.value = String(verified);
    const now = new Date(); form.elements.time.value = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    form.elements.note.value = `Gauge photo suggestion: ${suggested}%; entered level: ${verified}%; ${explanation}`;
    form.elements.percent.focus();
  };
  if (!dialog.open) dialog.showModal();
}

function openOilDailyUsageDialog() {
  let dialog = document.querySelector("#oilDailyUsageDialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "oilDailyUsageDialog";
    document.body.append(dialog);
  }
  oilEstimateView = "daily";
  renderOilDailyUsageDialog();
  if (!dialog.open) dialog.showModal();
  oilRefreshReadingsFromFirebase();
  oilLoadDailyWeather();
}

async function oilSaveTankReading(form, editingId = "") {
  if (!ensureCurrentUser("save a tank reading")) return;
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector("#oilReadingSaveStatus");
  const record = { id: editingId || crypto.randomUUID(), date: form.elements.date.value, time: form.elements.time.value,
    percent: Number(form.elements.percent.value), note: form.elements.note.value.trim() };
  if (!record.date || !/^\d{2}:\d{2}$/.test(record.time) || !Number.isFinite(record.percent) || record.percent < 0 || record.percent > 100) return;
  button.disabled = true;
  button.textContent = "Saving…";
  if (status) { status.textContent = "Saving to Firebase…"; status.className = "oil-reading-save-status"; }
  let cloudSaved = false;
  try {
    if (!supabaseEnabled || !supabaseClient || activeClientId !== "admin") throw new Error("Admin Firebase is not connected. Your entry remains in the form; reconnect and try again.");
    const clientId = activeClientId;
    const priorBaseline = remoteUpdatedAt || "";
    const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId());
    const savedAt = new Date().toISOString();
    let mergedReadings = [], liveBaseline = "";
    await supabaseClient.runTransaction(supabaseClient.db, async transaction => {
      const snapshot = await transaction.get(docRef);
      if (!snapshot.exists()) throw new Error("Admin Firebase record is missing. No reading was saved.");
      const live = snapshot.data() || {};
      liveBaseline = String(live.updated_at || "");
      const readings = Array.isArray(live.state?.homeHeatingOil?.readings) ? live.state.homeHeatingOil.readings : [];
      mergedReadings = readings.map(item => ({ ...item }));
      const sameTime = mergedReadings.find(item => item.date === record.date && item.time === record.time && item.id !== record.id);
      if (sameTime) throw new Error(`A reading for ${record.date} at ${record.time} already exists. Select Edit on that row instead.`);
      const index = mergedReadings.findIndex(item => item.id === record.id);
      if (editingId && index < 0) throw new Error("This reading is no longer in Firebase. Refresh the page and try again.");
      if (index < 0) mergedReadings.push(record);
      else mergedReadings[index] = record;
      transaction.update(docRef, { "state.homeHeatingOil.readings": mergedReadings, "state.lastSavedAt": savedAt, updated_at: savedAt });
    });
    cloudSaved = true;
    if (activeClientId !== clientId) return;
    oilData().readings = mergedReadings;
    state.lastSavedAt = savedAt;
    if (!pendingLocalSharedSaveAt && !sharedSaveInFlight && priorBaseline === liveBaseline) cacheRemoteUpdatedAt(savedAt);
    if (getStorageKey()) tryWriteLocalState(getStorageKey());
    queueJsonBackupSave("tank reading saved");
    oilEditingReadingId = "";
    oilReadingSaveStatus = { kind: "success", text: `Saved to Firebase: ${record.date} at ${record.time}. ${mergedReadings.length} reading${mergedReadings.length === 1 ? "" : "s"} retained.` };
    renderHomeHeatingOil();
  } catch (error) {
    oilReadingSaveStatus = { kind: "error", text: `${cloudSaved ? "Saved to Firebase, but this device could not finish updating: " : "Not saved to Firebase: "}${error.message || error}` };
    if (status) { status.textContent = oilReadingSaveStatus.text; status.className = "oil-reading-save-status is-error"; }
    button.disabled = false;
    button.textContent = editingId ? "Update Reading" : "Save Reading";
  }
}

function oilMaintenanceKey(row) {
  return [row.date, row.work, row.provider, row.cost].map(value => String(value ?? "").trim().toLowerCase()).join("|");
}

async function oilWriteMaintenance(change, record = null) {
  if (oilMaintenanceSyncInFlight || !ensureCurrentUser("sync boiler maintenance")) return;
  oilMaintenanceSyncInFlight = true;
  oilMaintenanceStatus = { kind: "", text: "Saving boiler service to Firebase…" };
  renderHomeHeatingOil();
  try {
    if (!supabaseEnabled || !supabaseClient || activeClientId !== "admin") throw new Error("Admin Firebase is not connected. No changes were made.");
    const clientId = activeClientId, priorBaseline = remoteUpdatedAt || "";
    const docRef = supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId());
    const savedAt = new Date().toISOString();
    const localRows = [...(oilData().maintenance || [])];
    let mergedRows = [], liveBaseline = "", added = 0;
    await supabaseClient.runTransaction(supabaseClient.db, async transaction => {
      const snapshot = await transaction.get(docRef);
      if (!snapshot.exists()) throw new Error("Admin Firebase record is missing. No changes were made.");
      const live = snapshot.data() || {};
      liveBaseline = String(live.updated_at || "");
      mergedRows = normalizeHomeHeatingOil({ maintenance: live.state?.homeHeatingOil?.maintenance || [] }).maintenance;
      if (change === "sync") {
        const ids = new Set(mergedRows.map(row => row.id));
        const keys = new Set(mergedRows.map(oilMaintenanceKey));
        for (const row of localRows) {
          if (ids.has(row.id) || keys.has(oilMaintenanceKey(row))) continue;
          mergedRows.push(row); ids.add(row.id); keys.add(oilMaintenanceKey(row)); added++;
        }
      } else if (change === "save" && record) {
        const index = mergedRows.findIndex(row => row.id === record.id);
        if (index < 0) mergedRows.push(record); else mergedRows[index] = record;
      } else if (change === "delete" && record) {
        mergedRows = mergedRows.filter(row => row.id !== record.id);
      }
      transaction.update(docRef, { "state.homeHeatingOil.maintenance": mergedRows, "state.lastSavedAt": savedAt, updated_at: savedAt });
    });
    if (activeClientId !== clientId) return;
    // Retain other entries that are still local only until the user explicitly syncs them.
    const remoteIds = new Set(mergedRows.map(row => row.id));
    const remoteKeys = new Set(mergedRows.map(oilMaintenanceKey));
    const unsynced = change === "sync" ? [] : localRows.filter(row => !remoteIds.has(row.id) && !remoteKeys.has(oilMaintenanceKey(row)) && !(change === "delete" && row.id === record?.id));
    oilData().maintenance = [...mergedRows, ...unsynced];
    state.lastSavedAt = savedAt;
    if (!pendingLocalSharedSaveAt && !sharedSaveInFlight && priorBaseline === liveBaseline) cacheRemoteUpdatedAt(savedAt);
    if (getStorageKey()) tryWriteLocalState(getStorageKey());
    queueJsonBackupSave("boiler maintenance saved");
    oilEditingMaintenanceId = "";
    oilMaintenanceStatus = { kind: "success", text: change === "sync" ? `${added} service record${added === 1 ? "" : "s"} uploaded; ${mergedRows.length} available in Firebase.` : `${change === "delete" ? "Deleted" : "Saved"} in Firebase. ${unsynced.length ? `${unsynced.length} other local record(s) still need syncing.` : "Records are available on your devices."}` };
  } catch (error) {
    oilMaintenanceStatus = { kind: "error", text: `Firebase sync failed: ${error.message || error}. Local records were preserved.` };
  } finally {
    oilMaintenanceSyncInFlight = false;
    if (document.querySelector("#homeHeatingOilDialog")?.open) renderHomeHeatingOil();
  }
}

async function oilRefreshMaintenanceFromFirebase() {
  if (oilMaintenanceSyncInFlight) return;
  oilMaintenanceSyncInFlight = true;
  try {
    if (!supabaseEnabled || !supabaseClient || activeClientId !== "admin") throw new Error("Admin Firebase is not connected.");
    const snapshot = await supabaseClient.getDocFromServer(supabaseClient.doc(supabaseClient.db, SUPABASE_TABLE, getSupabaseStateId()));
    if (!snapshot.exists()) throw new Error("Admin Firebase record is missing.");
    const remote = normalizeHomeHeatingOil({ maintenance: snapshot.data()?.state?.homeHeatingOil?.maintenance || [] }).maintenance;
    const local = oilData().maintenance || [];
    const ids = new Set(remote.map(row => row.id)), keys = new Set(remote.map(oilMaintenanceKey));
    const localOnly = local.filter(row => !ids.has(row.id) && !keys.has(oilMaintenanceKey(row)));
    oilData().maintenance = [...remote, ...localOnly];
    if (getStorageKey()) tryWriteLocalState(getStorageKey());
    oilMaintenanceStatus = { kind: localOnly.length ? "error" : "success", text: localOnly.length ? `Loaded ${remote.length} Firebase records. ${localOnly.length} record(s) exist only on this device; use “Sync this device’s service records” to upload them.` : `Loaded ${remote.length} service record(s) from Firebase.` };
  } catch (error) {
    oilMaintenanceStatus = { kind: "error", text: `Could not refresh boiler service from Firebase: ${error.message || error}` };
  } finally {
    oilMaintenanceSyncInFlight = false;
    if (document.querySelector("#homeHeatingOilDialog")?.open) renderHomeHeatingOil();
  }
}

function oilMaintenanceView(data) {
  const records = [...(data.maintenance || [])].sort((a, b) => b.date.localeCompare(a.date));
  const editing = records.find(row => row.id === oilEditingMaintenanceId);
  const total = records.reduce((sum, row) => sum + (row.cost ?? 0), 0);
  const priced = records.filter(row => row.cost !== null).length;
  const next = records.filter(row => row.nextDate >= oilIsoToday()).sort((a, b) => a.nextDate.localeCompare(b.nextDate))[0];
  return `<div class="oil-form-actions"><button type="button" id="oilSyncMaintenance">Sync this device’s service records</button><button type="button" id="oilRefreshMaintenance" class="ghost">Refresh from Firebase</button></div><p class="oil-reading-save-status ${oilMaintenanceStatus.kind === "error" ? "is-error" : oilMaintenanceStatus.kind === "success" ? "is-success" : ""}" role="status">${escapeHtml(oilMaintenanceStatus.text)}</p><div class="oil-maintenance-summary"><article><small>Service records</small><strong>${records.length}</strong></article><article><small>Recorded costs</small><strong>${oilMoney(total)}</strong><span>${priced} priced ${priced === 1 ? "record" : "records"}; unknown costs excluded</span></article><article><small>Next planned service</small><strong>${next ? escapeHtml(next.nextDate) : "Not set"}</strong><span>${next ? escapeHtml(next.work) : "Add a next-service date to a record"}</span></article></div>
  <section class="oil-card"><h3>${editing ? "Update boiler service" : "Add boiler service"}</h3><form id="oilMaintenanceForm" class="oil-maintenance-form"><label>Service date<input name="date" type="date" value="${escapeAttribute(editing?.date || oilIsoToday())}" required></label><label>Work done<input name="work" value="${escapeAttribute(editing?.work || "")}" placeholder="Annual tune-up, burner repair…" required></label><label>Provider<input name="provider" value="${escapeAttribute(editing?.provider || "")}" placeholder="Company or technician"></label><label>Cost ($)<input name="cost" type="number" min="0" step="0.01" value="${editing?.cost ?? ""}" placeholder="Leave blank if unknown"></label><label>Next service date<input name="nextDate" type="date" value="${escapeAttribute(editing?.nextDate || "")}"></label><label class="oil-maintenance-notes">Notes<input name="notes" value="${escapeAttribute(editing?.notes || "")}" placeholder="Parts, invoice details, follow-up"></label><div class="oil-form-actions"><button type="submit">${editing ? "Save changes" : "Add service record"}</button>${editing ? '<button type="button" id="oilCancelMaintenance" class="ghost">Cancel</button>' : ""}</div></form><p class="oil-footnote">Leave cost blank if unknown. Records save with the Admin account and sync through its existing data store.</p></section>
  <section class="oil-card"><h3>Boiler maintenance history</h3><div class="oil-table-wrap"><table class="oil-table"><thead><tr><th>Date</th><th>Work done</th><th>Provider</th><th>Cost</th><th>Next service</th><th>Notes</th><th>Actions</th></tr></thead><tbody>${records.length ? records.map(row => `<tr><td>${escapeHtml(row.date)}</td><td>${escapeHtml(row.work)}</td><td>${escapeHtml(row.provider) || "—"}</td><td>${row.cost === null ? "—" : oilMoney(row.cost)}</td><td>${escapeHtml(row.nextDate) || "—"}</td><td>${escapeHtml(row.notes) || "—"}</td><td><button type="button" class="ghost oil-edit-maintenance" data-id="${escapeAttribute(row.id)}">Edit</button><button type="button" class="ghost oil-delete-maintenance" data-id="${escapeAttribute(row.id)}">Delete</button></td></tr>`).join("") : '<tr><td colspan="7">No boiler maintenance records yet.</td></tr>'}</tbody></table></div></section>`;
}

function renderHomeHeatingOil() {
  const root = document.querySelector("#homeHeatingOilBody"); if (!root) return;
  const data = oilData(), rows = [...data.deliveries].sort((a, b) => b.date.localeCompare(a.date));
  const firstDeliveryDate = rows.at(-1)?.date;
  const deliveryDays = new Map(rows.map((row, index) => [row.id, { previous: rows[index + 1] || null, between: rows[index + 1] ? Math.max(0, Math.round((oilDate(row.date) - oilDate(rows[index + 1].date)) / 86400000)) : null, cumulative: firstDeliveryDate ? Math.max(0, Math.round((oilDate(row.date) - oilDate(firstDeliveryDate)) / 86400000)) : 0 }]));
  const editingReading = data.readings.find(item => item.id === oilEditingReadingId);
  const readingRows = [...data.readings].sort((a, b) => `${b.date}T${b.time || "00:00"}`.localeCompare(`${a.date}T${a.time || "00:00"}`));
  const readingAnalysis = oilReadingPeriodAnalysis(readingRows, data);
  const firstReadingDate = readingRows.at(-1)?.date;
  const latest = rows[0], projection = oilProjection(data);
  const hasTankEstimate = projection.status === "ready" || projection.status === "stale-estimate";
  if (oilGaugeHistoryId && !readingRows.some(row => row.id === oilGaugeHistoryId)) oilGaugeHistoryId = "";
  const gaugeReadingIndex = readingRows.findIndex(row => row.id === oilGaugeHistoryId);
  const gaugeReading = gaugeReadingIndex >= 0 ? readingRows[gaugeReadingIndex] : null;
  const gaugePercent = gaugeReading ? gaugeReading.percent : projection.percent;
  const hasGaugeDisplay = gaugeReading || hasTankEstimate;
  const gaugeGallons = gaugeReading ? data.capacity * gaugeReading.percent / 100 : projection.current;
  const year = oilIsoToday().slice(0, 4);
  const yearRows = rows.filter(row => row.date.startsWith(year));
  const usageYears = [...new Set(rows.map(row => row.date.slice(0, 4)))].sort();
  if (!usageYears.includes(oilUsageYear) && oilUsageYear !== "average") oilUsageYear = usageYears.filter(value => value < year).at(-1) || usageYears.at(-1) || "average";
  const usageYearIndex = usageYears.indexOf(oilUsageYear);
  const rate = oilUsageYear === "average" ? oilSeasonalRates(rows) : oilMonthlyUsageForYear(rows, oilUsageYear);
  root.innerHTML = `<div class="oil-tabs" role="tablist">${[["overview","Overview"],["prices","Local Prices"],["priceHistory","Price Changes"],["efficiency","Efficiency Review"],["investment","Siding Investment"],["deliveries","Deliveries"],["readings","Tank Readings"],["maintenance","Boiler Maintenance"],["zones","Heating System & Zones"],["savings","Save Energy"]].map(([key,label]) => `<button type="button" data-oil-tab="${key}" class="${oilTab === key ? "active" : "ghost"}" aria-selected="${oilTab === key}">${label}</button>`).join("")}<button type="button" id="oilGaugePhotoBtn" class="oil-gauge-photo-button">Read Gauge Photo</button><button type="button" id="oilRefreshReadingsBtn" class="ghost">Refresh tank readings</button></div>
  <div class="oil-summary-heading"><button type="button" id="oilSummaryToggle" class="ghost" aria-controls="oilSummaryCards" aria-expanded="${!oilSummaryCollapsed}">${oilSummaryCollapsed ? "Show oil summary ▸" : "Hide oil summary ▾"}</button></div>
  <div id="oilSummaryCards" class="oil-kpis" ${oilSummaryCollapsed ? "hidden" : ""}>
    <div class="oil-refill-group"><span class="oil-remaining-label">Remaining oil in tank</span><article class="${!gaugeReading && projection.status === "ready" && projection.daysToRefill <= 14 ? "oil-alert" : ""}"><div class="oil-tank-card-main"><div><small>${gaugeReading ? "Saved gauge reading" : "Estimated tank level"}</small><button type="button" id="oilTankPercentButton" class="oil-tank-percent-button" title="Show daily tank usage"><strong>${hasGaugeDisplay ? `${gaugePercent.toFixed(1)}%` : "Reading needed"}</strong>${hasGaugeDisplay ? `<span class="oil-tank-gallons">${oilNumber(gaugeGallons)} gal ${gaugeReading ? "recorded" : "estimated"}</span>` : ""}</button></div><button class="oil-tank-dial" id="oilTankDetailButton" type="button" title="Show daily tank usage" aria-label="Show daily tank usage and tank-level changes"><svg viewBox="0 0 170 104" aria-hidden="true"><path class="oil-dial-background" d="M 31 84 A 54 54 0 0 1 139 84"/><path class="oil-dial-fill" d="M 31 84 A 54 54 0 0 1 139 84" pathLength="100" style="stroke-dasharray:${hasGaugeDisplay ? Math.max(0, Math.min(100, gaugePercent)) : 0} 100"/><path class="oil-dial-low" d="M 31 84 A 54 54 0 0 1 139 84" pathLength="100" stroke-dasharray="12.5 100"/>${oilTankDialMarks()}${hasGaugeDisplay ? `<line class="oil-dial-needle" x1="85" y1="84" x2="85" y2="37" transform="rotate(${-90 + Math.max(0, Math.min(100, gaugePercent)) * 1.8} 85 84)"/>` : ""}<circle class="oil-dial-center" cx="85" cy="84" r="4"/></svg></button></div>${hasGaugeDisplay ? `<div class="oil-tank-level-track" role="meter" aria-label="${gaugeReading ? "Recorded" : "Estimated"} tank level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${gaugePercent.toFixed(1)}"><b style="width:${gaugePercent}%"></b></div>` : ""}<span class="oil-tank-estimate-note">${gaugeReading ? `Physical gauge recorded ${gaugeReading.date}${gaugeReading.time ? ` at ${gaugeReading.time}` : ""}.` : projection.status === "ready" ? `25% reserve around ${projection.refillDate || "later"} · last gauge ${projection.age} days ago` : projection.status === "stale-estimate" ? `Estimate from a ${projection.age}-day-old gauge reading. Check the gauge before ordering.` : projection.status === "stale" ? `Last reading ${projection.age} days old; update the gauge for an estimate.` : "Record a tank gauge reading to start estimating."}</span><div class="oil-gauge-history-nav"><button type="button" id="oilGaugePrevious" class="ghost" ${gaugeReadingIndex === readingRows.length - 1 || !readingRows.length ? "disabled" : ""}>← Previous</button><button type="button" id="oilGaugeForward" class="ghost" ${gaugeReadingIndex < 0 ? "disabled" : ""}>Forward →</button></div></article></div>
    <section class="oil-usage-panel"><div class="oil-usage-metrics"><article><small>Tank capacity</small><strong>${oilNumber(data.capacity)} gal</strong></article><article><small>Latest delivery</small><strong>${latest ? `${oilNumber(latest.gallons)} gal` : "—"}</strong><span>${latest?.date || "No deliveries"}</span></article><article><small>${year} delivered</small><strong>${oilNumber(yearRows.reduce((n,r)=>n+r.gallons,0))} gal</strong><span>${oilMoney(yearRows.reduce((n,r)=>n+(r.amount ?? r.gallons*r.price),0))}</span></article></div>${oilUsageTimelineChart(readingRows, data)}</section>
  </div>
  ${oilTab === "overview" ? `<div class="oil-two-col"><section class="oil-card"><div class="oil-chart-heading"><h3>Monthly use estimate <small>gal / day</small></h3><div class="oil-year-controls"><button type="button" id="oilPrevYear" class="ghost" aria-label="Previous year" ${usageYearIndex <= 0 && oilUsageYear !== "average" ? "disabled" : ""}>←</button><select id="oilUsageYear" aria-label="Usage chart year"><option value="average" ${oilUsageYear === "average" ? "selected" : ""}>2022–present average</option>${usageYears.map(value => `<option value="${value}" ${oilUsageYear === value ? "selected" : ""}>${value}</option>`).join("")}</select><button type="button" id="oilNextYear" class="ghost" aria-label="Next year" ${usageYearIndex >= usageYears.length - 1 || oilUsageYear === "average" ? "disabled" : ""}>→</button></div></div>${oilBarChart(rate, oilUsageYear === "average" ? "2022–present average" : oilUsageYear)}<p>${oilUsageYear === "average" ? "Seasonal average from 2022–present delivery intervals." : `${oilUsageYear} estimate from delivery-to-delivery intervals. A dash means fewer than 14 covered days for that month.`} Delivery amounts approximate use; actual consumption can vary.</p></section><section class="oil-card"><h3>Annual deliveries <small>completed years · scroll for earlier years</small></h3>${oilAnnualChart(rows)}<p>Cost uses recorded invoice totals when available; otherwise gallons × entered unit price.</p></section></div><div class="oil-info">${projection.status === "ready" ? `Based on the ${projection.latest.date} reading, approximately <b>${oilNumber(projection.current)} gallons</b> remain. Plan to order by <b>${projection.refillDate || "your next gauge check"}</b> (25% reserve). ${projection.daysToRefill <= 14 ? "The tank is within the 14-day refill window." : "Recheck the gauge weekly."}` : projection.status === "stale-estimate" ? `The displayed <b>${oilNumber(projection.current)} gallon</b> estimate projects seasonal usage from the ${projection.latest.date} gauge reading. That reading is ${projection.age} days old, so check the gauge before relying on the level or refill date. Oil level alerts use a reading no more than 90 days old and ask you to verify the physical gauge.` : "A gauge reading is required for a reliable oil-level forecast and alerts. Readings older than 90 days are not used to show a tank-level estimate."}</div>` : ""}
  ${oilTab === "efficiency" ? oilEfficiencyView(rows) : ""}
  ${oilTab === "prices" ? oilPriceView(data) : ""}
  ${oilTab === "priceHistory" ? oilPriceHistoryView() : ""}
  ${oilTab === "investment" ? oilInvestmentView(data) : ""}
  ${oilTab === "maintenance" ? oilMaintenanceView(data) : ""}
  ${oilTab === "zones" ? heatingZonesView(data) : ""}
  ${oilTab === "deliveries" ? `<div class="oil-toolbar"><label>Search deliveries<input id="oilSearch" type="search" value="${escapeAttribute(oilSearch)}" placeholder="Company, payer, notes, date"></label><button id="oilAddDelivery" type="button">Add Delivery</button></div><div id="oilEditor"></div><div class="oil-table-wrap"><table class="oil-table"><thead><tr><th>Date</th><th>Gallons</th><th>Price / gal</th><th>Amount</th><th>Days between / cumulative</th><th>Company</th><th>Paid by</th><th>Gauge note</th><th>Notes</th><th>Actions</th></tr></thead><tbody>${rows.filter(row => `${row.date} ${row.company} ${row.paidBy} ${row.notes}`.toLowerCase().includes(oilSearch.toLowerCase())).map(row => `<tr><td>${escapeHtml(row.date)}</td><td>${oilNumber(row.gallons,1)}</td><td>${oilMoney(row.price)}</td><td>${row.amount == null ? "—" : oilMoney(row.amount)}</td><td class="oil-delivery-days-cell" title="${escapeAttribute(oilDeliveryIntervalTooltip(row, deliveryDays.get(row.id)?.previous, firstDeliveryDate || row.date, deliveryDays.get(row.id)?.cumulative ?? 0))}" tabindex="0">${deliveryDays.get(row.id)?.between == null ? "—" : `${deliveryDays.get(row.id).between} days`}<small class="oil-delivery-cumulative">Total: ${deliveryDays.get(row.id)?.cumulative ?? 0} days</small></td><td>${escapeHtml(row.company)}</td><td>${escapeHtml(row.paidBy)}</td><td>${escapeHtml(row.levelNote)}</td><td>${escapeHtml(row.notes)}</td><td><button type="button" class="ghost oil-edit" data-id="${escapeAttribute(row.id)}">Edit</button><button type="button" class="ghost oil-delete" data-id="${escapeAttribute(row.id)}">Delete</button></td></tr>`).join("")}</tbody></table></div><p class="oil-footnote">Source: Home Heating Oil.xlsx. Days between compares consecutive deliveries; cumulative days count from the earliest recorded delivery. Blank invoice amounts stay blank; historic gauge notes are preserved as written where recognizable.</p>` : ""}
  ${oilTab === "readings" ? `<section class="oil-card"><h3>${editingReading ? "Update tank gauge" : "Record tank gauge"}</h3><p>Read the physical gauge and enter its percentage. A daily check on this computer uses the newest reading when it is at most 90 days old. At or below 1/2, 1/4, and 1/8 tank, it sends an email once per level until the next delivery. Check the physical gauge before ordering.</p><form id="oilReadingForm" class="oil-reading-form"><label>Date<input name="date" type="date" value="${editingReading?.date || oilIsoToday()}" max="${oilIsoToday()}" required></label><label>Tank level (%)<input name="percent" type="number" min="0" max="100" step="0.1" value="${editingReading?.percent ?? ""}" required></label><label>Note<input name="note" value="${escapeAttribute(editingReading?.note || "")}" placeholder="Gauge check or service note"></label><button type="submit">${editingReading ? "Update Reading" : "Save Reading"}</button>${editingReading ? '<button type="button" id="oilCancelReading" class="ghost">Cancel</button>' : ""}</form><p id="oilReadingSaveStatus" class="oil-reading-save-status ${oilReadingSaveStatus.kind === "error" ? "is-error" : oilReadingSaveStatus.kind === "success" ? "is-success" : ""}" role="status">${escapeHtml(oilReadingSaveStatus.text)}</p></section><div class="oil-table-wrap oil-readings-wrap"><table class="oil-table oil-readings-table"><colgroup><col class="oil-reading-date"><col class="oil-reading-gauge"><col class="oil-reading-gallons"><col class="oil-reading-used"><col class="oil-reading-days"><col class="oil-reading-weather"><col class="oil-reading-note"><col class="oil-reading-actions"></colgroup><thead><tr><th>Date</th><th>Gauge</th><th>Gallons</th><th title="Gallons used since the prior gauge reading">Used</th><th title="Calendar days since the first recorded tank reading">Days</th><th title="Daily average temperature and heating degree days (HDD) from the prior reading through the day before this reading, from Westchester County Airport (KHPN). Average HDD uses only days with a reported HDD; a dash means unavailable.">Daily temp / HDD ⓘ</th><th>Note</th><th>Actions</th></tr></thead><tbody>${readingRows.map((row, index) => { const previousReading = readingRows[index + 1]; const change = oilGallonsBetweenReadings(row, previousReading, data); const temperatures = oilReadingWeekTemperatures(previousReading, row); const availableHdd = temperatures.map(item => item.hdd).filter(Number.isFinite); const averageHdd = availableHdd.length ? availableHdd.reduce((sum, value) => sum + value, 0) / availableHdd.length : null; const availableTemps = temperatures.map(item => item.temp).filter(Number.isFinite); const averageTemp = availableTemps.length ? availableTemps.reduce((sum, value) => sum + value, 0) / availableTemps.length : null; const temperatureText = temperatures.map(item => `${item.date} ${item.temperature}, HDD ${item.hdd == null ? "—" : oilNumber(item.hdd, 1)}`).join("; ") || "—"; const weatherTiles = `${temperatures.length ? temperatures.map(item => `<span class="oil-temp-day"><small>${item.date}</small><strong>${item.temperature}</strong><em>HDD ${item.hdd == null ? "—" : oilNumber(item.hdd, 1)}</em></span>`).join("") : "—"}<span class="oil-temp-day oil-temp-average" title="Average temperature from ${availableTemps.length}/${temperatures.length} days; average HDD from ${availableHdd.length}/${temperatures.length} days"><small>Avg temp</small><strong class="oil-average-temp">${averageTemp == null ? "—" : `${oilNumber(averageTemp, 1)}°F`}</strong><em class="oil-average-hdd">HDD ${averageHdd == null ? "—" : oilNumber(averageHdd, 1)}</em><small>${availableTemps.length === availableHdd.length ? `${availableTemps.length}/${temperatures.length} days` : `${availableTemps.length} temp · ${availableHdd.length} HDD`}</small></span>`; const weatherMarkup = temperatures.length > 7 ? `<details class="oil-temp-details"><summary><span>${temperatures[0].date}–${temperatures.at(-1).date} · ${temperatures.length} days</span><small>Avg temp <b>${averageTemp == null ? "—" : `${oilNumber(averageTemp, 1)}°F`}</b> · <b>HDD ${averageHdd == null ? "—" : oilNumber(averageHdd, 1)}</b> · Show daily weather</small></summary><div class="oil-temp-grid">${weatherTiles}</div></details>` : `<div class="oil-temp-grid">${weatherTiles}</div>`; const useLabel = !change ? "—" : change.used < -0.1 ? "Check readings" : `${oilNumber(Math.max(0, change.used), 1)} gal`; const cumulativeDays = firstReadingDate ? Math.max(0, Math.round((oilDate(row.date) - oilDate(firstReadingDate)) / 86400000)) : 0; const useTitle = !change ? "First recorded gauge reading" : `Previous gauge + ${oilNumber(change.delivered, 1)} gal delivered − current gauge. ${change.used < -0.1 ? "Negative use: check the gauge readings and delivery dates." : "Approximate use, based on gauge levels."}`; return `<tr class="${index === 0 ? "oil-reading-latest" : ""}"><td>${row.date}</td><td><span class="oil-reading-gauge-pill">${row.percent}%</span></td><td><strong class="oil-reading-gallons-value">${oilNumber(data.capacity*row.percent/100)}</strong></td><td title="${escapeAttribute(useTitle)}"><span class="oil-reading-used-pill">${useLabel}</span></td><td title="Days since the first tank reading on ${escapeAttribute(firstReadingDate || row.date)}">${cumulativeDays}</td><td class="oil-reading-weather-cell" title="${escapeAttribute(temperatureText)}">${weatherMarkup}</td><td class="oil-reading-note-cell" title="${escapeAttribute(row.note)}">${escapeHtml(row.note)}</td><td><div class="oil-reading-actions-wrap"><button type="button" class="ghost oil-edit-reading" data-id="${escapeAttribute(row.id)}">Edit</button><button type="button" class="ghost oil-delete-reading" data-id="${escapeAttribute(row.id)}">Delete</button></div></td></tr>`; }).join("")}</tbody></table></div>${oilReadingAnalysisView(readingAnalysis)}<p class="oil-footnote">Cumulative days are calendar days since the first recorded tank reading. Approximate use = previous gauge gallons + deliveries after that reading − current gauge gallons. Deliveries on the later reading date are included; gauge readings are estimates.</p>` : ""}
  ${oilTab === "savings" ? `<div class="oil-savings"><article><h3>Set a comfortable schedule</h3><p>Lower the thermostat when asleep or away, then restore comfort before the home is occupied. Avoid turning it down so far that pipes could freeze.</p></article><article><h3>Service the heating system</h3><p>Schedule annual burner/boiler service, replace filters as recommended, and address short cycling or unusual shutdowns promptly.</p></article><article><h3>Keep heat inside</h3><p>Seal drafts around doors and windows, insulate accessible hot-water pipes, and check attic insulation and weatherstripping.</p></article><article><h3>Compare delivery costs</h3><p>Track dollars per gallon and supplier differences here. Confirm total invoice charges before assuming the quoted unit price is the full cost.</p></article></div>` : ""}`;
  const annualChart = root.querySelector(".oil-annual-bars");
  if (annualChart) annualChart.scrollTop = annualChart.scrollHeight;
  if (oilTab === "readings") {
    const form = root.querySelector("#oilReadingForm");
    const timeLabel = document.createElement("label");
    timeLabel.innerHTML = `Time<input name="time" type="time" value="${editingReading?.time || "09:30"}" required>`;
    form?.insertBefore(timeLabel, form.querySelector("[name='percent']")?.closest("label"));
    const displayRows = [...data.readings].sort((a, b) => `${b.date}T${b.time || "00:00"}`.localeCompare(`${a.date}T${a.time || "00:00"}`));
    root.querySelectorAll(".oil-table tbody tr").forEach((tr, index) => {
      if (displayRows[index]) tr.cells[0].textContent = `${displayRows[index].date} ${displayRows[index].time || ""}`.trim();
    });
  }
  root.querySelector("#oilTankDetailButton")?.addEventListener("click", openOilDailyUsageDialog);
  root.querySelector("#oilGaugePrevious")?.addEventListener("click", () => { oilGaugeHistoryId = readingRows[gaugeReadingIndex < 0 ? 0 : gaugeReadingIndex + 1]?.id || ""; renderHomeHeatingOil(); });
  root.querySelector("#oilGaugeForward")?.addEventListener("click", () => { oilGaugeHistoryId = gaugeReadingIndex <= 0 ? "" : readingRows[gaugeReadingIndex - 1].id; renderHomeHeatingOil(); });
  root.querySelector("#oilSummaryToggle")?.addEventListener("click", () => { oilSummaryCollapsed = !oilSummaryCollapsed; renderHomeHeatingOil(); });
  root.querySelector("#oilTankPercentButton")?.addEventListener("click", openOilDailyUsageDialog);
  root.querySelector("#oilGaugePhotoBtn")?.addEventListener("click", openOilGaugePhotoDialog);
  root.querySelector("#oilRefreshReadingsBtn")?.addEventListener("click", oilRefreshReadingsFromFirebase);
  root.querySelectorAll("[data-oil-tab]").forEach(button => button.addEventListener("click", () => { oilTab = button.dataset.oilTab; oilEditingId = ""; oilReadingSaveStatus = { kind: "", text: "" }; renderHomeHeatingOil(); if (oilTab === "prices") checkOilRegionalPrice(); if (oilTab === "priceHistory") checkOilPriceHistory(); if (oilTab === "maintenance") oilRefreshMaintenanceFromFirebase(); }));
  root.querySelector("#oilCheckPrice")?.addEventListener("click", () => checkOilRegionalPrice(true));
  root.querySelector("#oilRefreshHistory")?.addEventListener("click", () => checkOilPriceHistory(true));
  root.querySelectorAll("[data-oil-range]").forEach(button => button.addEventListener("click", () => { oilHistoryRange = button.dataset.oilRange; oilHistorySelectedDate = ""; renderHomeHeatingOil(); }));
  const historyScroll = root.querySelector("#oilHistoryScroll");
  root.querySelector("#oilHistoryEarlier")?.addEventListener("click", () => historyScroll?.scrollBy({ left: -historyScroll.clientWidth * .8, behavior: "smooth" }));
  root.querySelector("#oilHistoryLater")?.addEventListener("click", () => historyScroll?.scrollBy({ left: historyScroll.clientWidth * .8, behavior: "smooth" }));
  if (historyScroll && oilHistoryRange === "all") requestAnimationFrame(() => { historyScroll.scrollLeft = historyScroll.scrollWidth; });
  const historyChart = root.querySelector("#oilHistorySvg");
  historyChart?.addEventListener("pointerdown", event => selectOilHistoryPoint(root, event));
  historyChart?.addEventListener("click", event => selectOilHistoryPoint(root, event));
  historyChart?.addEventListener("touchstart", event => { if (event.touches[0]) selectOilHistoryPoint(root, event.touches[0]); }, { passive: true });
  historyChart?.addEventListener("keydown", event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); selectOilHistoryPoint(root, event, event.key === "ArrowRight" ? 1 : -1); } });
  if (historyChart) { oilHistorySelectedDate = oilHistoryVisibleRows().at(-1).date; selectOilHistoryPoint(root, null, 1); }
  if (oilTab === "investment") wireOilInvestment(root, data);
  if (oilTab === "zones") wireHeatingZones(root, data);
  root.querySelector("#oilUsageYear")?.addEventListener("change", event => { oilUsageYear = event.target.value; renderHomeHeatingOil(); });
  root.querySelector("#oilPrevYear")?.addEventListener("click", () => { oilUsageYear = oilUsageYear === "average" ? usageYears.at(-1) : usageYears[Math.max(0, usageYearIndex - 1)]; renderHomeHeatingOil(); });
  root.querySelector("#oilNextYear")?.addEventListener("click", () => { oilUsageYear = usageYears[Math.min(usageYears.length - 1, usageYearIndex + 1)]; renderHomeHeatingOil(); });
  root.querySelector("#oilSearch")?.addEventListener("input", event => { oilSearch = event.target.value; renderHomeHeatingOil(); root.querySelector("#oilSearch")?.focus(); });
  root.querySelector("#oilAddDelivery")?.addEventListener("click", () => { oilEditingId = "new"; renderOilEditor(); });
  root.querySelectorAll(".oil-edit").forEach(button => button.addEventListener("click", () => { oilEditingId = button.dataset.id; renderOilEditor(); }));
  root.querySelectorAll(".oil-delete").forEach(button => button.addEventListener("click", () => { const row = data.deliveries.find(item => item.id === button.dataset.id); if (!row || !ensureCurrentUser("delete an oil delivery") || !confirm(`Delete the ${row.date} oil delivery?`)) return; data.deliveries = data.deliveries.filter(item => item.id !== row.id); saveState(); renderHomeHeatingOil(); }));
  root.querySelectorAll(".oil-delete-reading").forEach(button => button.addEventListener("click", () => { if (!ensureCurrentUser("delete a tank reading") || !confirm("Delete this tank reading?")) return; data.readings = data.readings.filter(item => item.id !== button.dataset.id); saveState(); renderHomeHeatingOil(); }));
  root.querySelectorAll(".oil-edit-reading").forEach(button => button.addEventListener("click", () => { oilEditingReadingId = button.dataset.id; oilReadingSaveStatus = { kind: "", text: "" }; renderHomeHeatingOil(); root.querySelector("#oilReadingForm [name='date']")?.focus(); }));
  root.querySelector("#oilCancelReading")?.addEventListener("click", () => { oilEditingReadingId = ""; renderHomeHeatingOil(); });
  root.querySelector("#oilReadingForm")?.addEventListener("submit", event => { event.preventDefault(); oilSaveTankReading(event.currentTarget, oilEditingReadingId); });
  root.querySelector("#oilMaintenanceForm")?.addEventListener("submit", event => {
    event.preventDefault();
    if (!ensureCurrentUser("save boiler maintenance")) return;
    const fields = event.currentTarget.elements;
    const record = normalizeHomeHeatingOil({ maintenance: [{ id: oilEditingMaintenanceId || crypto.randomUUID(), date: fields.date.value, work: fields.work.value, provider: fields.provider.value, cost: fields.cost.value, nextDate: fields.nextDate.value, notes: fields.notes.value }] }).maintenance[0];
    if (!record) return;
    oilWriteMaintenance("save", record);
  });
  root.querySelector("#oilSyncMaintenance")?.addEventListener("click", () => oilWriteMaintenance("sync"));
  root.querySelector("#oilRefreshMaintenance")?.addEventListener("click", oilRefreshMaintenanceFromFirebase);
  root.querySelectorAll(".oil-edit-maintenance").forEach(button => button.addEventListener("click", () => { oilEditingMaintenanceId = button.dataset.id; renderHomeHeatingOil(); root.querySelector("#oilMaintenanceForm [name='work']")?.focus(); }));
  root.querySelectorAll(".oil-delete-maintenance").forEach(button => button.addEventListener("click", () => {
    const row = data.maintenance?.find(item => item.id === button.dataset.id);
    if (!row || !ensureCurrentUser("delete boiler maintenance") || !confirm(`Delete boiler service from ${row.date}?`)) return;
    oilWriteMaintenance("delete", row);
  }));
  root.querySelector("#oilCancelMaintenance")?.addEventListener("click", () => { oilEditingMaintenanceId = ""; renderHomeHeatingOil(); });
  if (document.querySelector("#homeHeatingOilDialog")?.open) oilLoadDailyWeather();
}

function renderOilEditor() {
  const target = document.querySelector("#oilEditor"); if (!target) return;
  const existing = oilData().deliveries.find(item => item.id === oilEditingId) || {};
  target.innerHTML = `<form id="oilDeliveryForm" class="oil-editor"><h3>${oilEditingId === "new" ? "Add delivery" : "Update delivery"}</h3><div class="oil-editor-fields"><label>Date<input name="date" type="date" value="${escapeAttribute(existing.date || oilIsoToday())}" required></label><label>Gallons<input name="gallons" type="number" min="0.1" max="${OIL_TANK_CAPACITY}" step="0.1" value="${existing.gallons || ""}" required></label><label>Price / gal<input name="price" type="number" min="0" step="0.001" value="${existing.price ?? ""}"></label><label>Invoice amount<input name="amount" type="number" min="0" step="0.01" value="${existing.amount ?? ""}"></label><label>Company<input name="company" value="${escapeAttribute(existing.company || "")}"></label><label>Paid by<input name="paidBy" value="${escapeAttribute(existing.paidBy || "")}"></label><label>Gauge note<input name="levelNote" value="${escapeAttribute(existing.levelNote || "")}"></label><label>Notes<input name="notes" value="${escapeAttribute(existing.notes || "")}"></label></div><div class="oil-form-actions"><button type="submit">Save Delivery</button><button type="button" id="oilCancelEdit" class="ghost">Cancel</button></div></form>`;
  target.querySelector("#oilCancelEdit").addEventListener("click", () => { oilEditingId = ""; target.innerHTML = ""; });
  target.querySelector("#oilDeliveryForm").addEventListener("submit", event => { event.preventDefault(); if (!ensureCurrentUser("save an oil delivery")) return; const form = event.currentTarget, e = form.elements; const record = normalizeHomeHeatingOil({ deliveries: [{ id: oilEditingId === "new" ? crypto.randomUUID() : oilEditingId, date: e.date.value, gallons: e.gallons.value, price: e.price.value, amount: e.amount.value, company: e.company.value, paidBy: e.paidBy.value, levelNote: e.levelNote.value, notes: e.notes.value }] }).deliveries[0]; if (!record) return; const data = oilData(); if (oilEditingId === "new") data.deliveries.push(record); else { const i = data.deliveries.findIndex(row => row.id === oilEditingId); if (i >= 0) data.deliveries[i] = record; } oilEditingId = ""; saveState(); renderHomeHeatingOil(); });
}

document.querySelector("#homeHeatingOilBtn")?.addEventListener("click", () => { if (!isAdminClient()) return; oilTab = "overview"; oilGaugeHistoryId = ""; oilEditingMaintenanceId = ""; renderHomeHeatingOil(); document.querySelector("#homeHeatingOilDialog").showModal(); oilRefreshReadingsFromFirebase(); oilLoadDailyWeather(); });
document.querySelector("#closeHomeHeatingOilDialog")?.addEventListener("click", () => document.querySelector("#homeHeatingOilDialog").close());
let oilLastDisplayedDate = oilIsoToday();
setInterval(() => {
  const currentDate = oilIsoToday();
  if (currentDate === oilLastDisplayedDate) return;
  oilLastDisplayedDate = currentDate;
  if (document.querySelector("#homeHeatingOilDialog")?.open) { renderHomeHeatingOil(); oilLoadDailyWeather(true); }
  if (document.querySelector("#oilDailyUsageDialog")?.open) renderOilDailyUsageDialog();
}, 60000);

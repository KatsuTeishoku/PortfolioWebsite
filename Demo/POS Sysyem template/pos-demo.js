/*
 * POS System Template: interactive front-end demo.
 * A stand-alone simulation for the portfolio: every product, sale and user is made-up sample
 * data generated in the browser. There is no server and no network access; state is kept in
 * localStorage under "posDemo.v1" and can be wiped with "Reset demo".
 */
(function () {
  "use strict";

  // ---------------------------------------------------------------- config
  const STORE_KEY = "posDemo.v1";
  const THEME_KEY = "theme";
  const VAT_BPS = 1200; // 12% VAT, prices are VAT-inclusive
  const PIN_ABOVE_PCT = 10; // discounts above this need a manager PIN
  const DEMO_PIN = "1234";
  const RESEED_AFTER_DAYS = 3;
  const STORE = { name: "Demo Mini Mart", address: "123 Sample St., Sample City", tin: "000-000-000-000" };
  const USERS = {
    MANAGER: { name: "Maria Santos", role: "MANAGER", label: "Manager" },
    CASHIER: { name: "Juan Dela Cruz", role: "CASHIER", label: "Cashier" },
  };
  const METHODS = { CASH: "Cash", GCASH: "GCash", MAYA: "Maya", CARD: "Card" };
  const LICENSE = {
    ACTIVE: { label: "Active" },
    OVERDUE: { label: "Overdue" },
    READ_ONLY: { label: "Read-only" },
    SUSPENDED: { label: "Suspended" },
  };

  const CATEGORIES = ["Beverages", "Snacks", "Canned & Dry Goods", "Bakery", "Household", "Personal Care", "Frozen & Dairy"];
  // [sku, name, category index, price in centavos, starting stock, low-stock alert level]
  const PRODUCTS = [
    ["SKU-0001", "Bottled Water 500ml", 0, 2000, 120, 24],
    ["SKU-0002", "Cola 1.5L", 0, 7500, 36, 12],
    ["SKU-0003", "Iced Tea 500ml", 0, 3500, 8, 12],
    ["SKU-0004", "Energy Drink 250ml", 0, 4500, 60, 12],
    ["SKU-0005", "Instant Coffee 3-in-1 (10s)", 0, 12000, 48, 10],
    ["SKU-0006", "Chocolate Milk 250ml", 0, 3800, 54, 12],
    ["SKU-0007", "Potato Chips 60g", 1, 3200, 70, 15],
    ["SKU-0008", "Corn Snack 70g", 1, 2500, 64, 15],
    ["SKU-0009", "Chocolate Bar 50g", 1, 5500, 40, 10],
    ["SKU-0010", "Cheese Crackers (10s)", 1, 6500, 5, 10],
    ["SKU-0011", "Gummy Candy 80g", 1, 3500, 58, 10],
    ["SKU-0012", "Corned Beef 150g", 2, 4500, 62, 12],
    ["SKU-0013", "Sardines 155g", 2, 2400, 90, 20],
    ["SKU-0014", "Instant Noodles", 2, 1600, 150, 30],
    ["SKU-0015", "Rice 2kg", 2, 15800, 25, 8],
    ["SKU-0016", "Luncheon Meat 340g", 2, 15500, 22, 6],
    ["SKU-0017", "Loaf Bread", 3, 6800, 18, 6],
    ["SKU-0018", "Ensaymada", 3, 2500, 30, 8],
    ["SKU-0019", "Banana Cake Slice", 3, 3000, 0, 5],
    ["SKU-0020", "Dish Soap 250ml", 4, 4500, 45, 10],
    ["SKU-0021", "Laundry Powder 1kg", 4, 11500, 30, 8],
    ["SKU-0022", "Bleach 1L", 4, 5500, 28, 8],
    ["SKU-0023", "Bath Soap", 5, 4200, 54, 12],
    ["SKU-0024", "Shampoo Sachet (6s)", 5, 3600, 80, 15],
    ["SKU-0025", "Toothpaste 100g", 5, 8900, 3, 8],
    ["SKU-0026", "Deodorant 40ml", 5, 12500, 26, 6],
    ["SKU-0027", "Fresh Milk 1L", 6, 11000, 30, 8],
    ["SKU-0028", "Eggs (dozen)", 6, 10800, 24, 6],
    ["SKU-0029", "Ice Cream 1.3L", 6, 24500, 14, 4],
    ["SKU-0030", "Hotdog 1kg", 6, 21500, 16, 4],
  ].map(([sku, name, cat, priceCents, stock, lowAt]) => ({ sku, name, category: CATEGORIES[cat], priceCents, stock, lowAt }));
  const PRODUCT_BY_SKU = Object.fromEntries(PRODUCTS.map((p) => [p.sku, p]));
  // Each category gets a fixed color slot (cat-1 … cat-7, defined in pos-demo.css) for its icons and chip dot.
  const CAT_CLASS = Object.fromEntries(CATEGORIES.map((c, i) => [c, `cat-${i + 1}`]));

  // Minimal line icons (24×24, stroked with currentColor), one per kind of product.
  const ICONS = {
    bottle: '<path d="M10 2h4v3l1.5 2.5V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V7.5L10 5z"/><path d="M8.5 11h7M8.5 16h7"/>',
    can: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 7h10M7 17h10M11 10l2 2-2 2"/>',
    coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3"/>',
    carton: '<path d="M8 2h8v3l2 3v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8l2-3z"/><path d="M6 8h12M10 13h4"/>',
    chips: '<path d="M6 3h12l-1 3 1 12-1 3H7l-1-3 1-12z"/><path d="M9.5 11h5M10.5 14.5h3"/>',
    chocolate: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M6 9h12M6 15h12M12 3v18"/>',
    cracker: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01" stroke-width="2.5"/>',
    candy: '<circle cx="12" cy="12" r="4"/><path d="M8.5 10 4 7v10l4.5-3M15.5 10 20 7v10l-4.5-3"/>',
    tin: '<ellipse cx="12" cy="7" rx="7" ry="2.5"/><path d="M5 7v10c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V7M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
    noodles: '<path d="M3 12h18a9 7 0 0 1-18 0z"/><path d="M14 9l6-6M16.5 10 21 6M7 9c0-2 1-2 1-4M11 9c0-2 1-2 1-4"/>',
    sack: '<path d="M8 3h8l-1.5 3L18 11v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l3.5-5z"/><path d="M9.5 6h5M10 15h4"/>',
    bread: '<path d="M5 10a3 3 0 0 1 0-6h14a3 3 0 0 1 0 6v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 7v2M15 7v2"/>',
    bun: '<path d="M3 15a9 6 0 0 1 18 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M8 12c1.5-1 3-1 4 0s2.5 1 4 0"/>',
    cake: '<path d="M3 19h18v-7L3 15z"/><path d="M3 15l9-8 9 5M3 17h18"/>',
    pump: '<path d="M9 8h6v2l1.5 2v8a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-8L9 10z"/><path d="M12 8V4h4M16 4l1.5 1.5"/>',
    laundry: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M4 7h16M7.5 5h.01M10 5h.01"/>',
    jug: '<path d="M10 3h4v3h2a3 3 0 0 1 3 3v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9l4-4h1z"/><path d="M8 14h8"/>',
    soap: '<rect x="4" y="10" width="16" height="9" rx="4"/><circle cx="8" cy="6" r="1.5"/><circle cx="13" cy="4.5" r="1"/><circle cx="16" cy="7" r="1.2"/>',
    sachet: '<path d="M6 3h12v18H6z"/><path d="M6 6.5h12M6 17.5h12M10 12h4"/>',
    tube: '<path d="M6 3h12l-2 13H8z"/><path d="M10 16v4h4v-4M6 6h12"/>',
    stick: '<rect x="8" y="8" width="8" height="13" rx="1.5"/><path d="M9 8V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3"/>',
    egg: '<path d="M12 3c3.5 0 6 5.5 6 10a6 6 0 0 1-12 0c0-4.5 2.5-10 6-10z"/>',
    tub: '<path d="M5 10h14l-1.5 10a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z"/><path d="M4 10h16M8 10a4 4 0 0 1 8 0"/>',
    sausage: '<rect x="2.5" y="9" width="19" height="6" rx="3" transform="rotate(-30 12 12)"/><path d="M9 13.5l1.5-1M13 11.2l1.5-1"/>',
  };
  const ICON_BY_SKU = {
    "SKU-0001": "bottle", "SKU-0002": "bottle", "SKU-0003": "bottle", "SKU-0004": "can", "SKU-0005": "coffee", "SKU-0006": "carton",
    "SKU-0007": "chips", "SKU-0008": "chips", "SKU-0009": "chocolate", "SKU-0010": "cracker", "SKU-0011": "candy",
    "SKU-0012": "tin", "SKU-0013": "tin", "SKU-0014": "noodles", "SKU-0015": "sack", "SKU-0016": "tin",
    "SKU-0017": "bread", "SKU-0018": "bun", "SKU-0019": "cake",
    "SKU-0020": "pump", "SKU-0021": "laundry", "SKU-0022": "jug",
    "SKU-0023": "soap", "SKU-0024": "sachet", "SKU-0025": "tube", "SKU-0026": "stick",
    "SKU-0027": "carton", "SKU-0028": "egg", "SKU-0029": "tub", "SKU-0030": "sausage",
  };
  function productIcon(sku, size) {
    const body = ICONS[ICON_BY_SKU[sku]];
    if (!body) return "";
    return `<svg class="pi" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  // ---------------------------------------------------------------- helpers
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const moneyFmt = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });
  const compactFmt = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", notation: "compact", maximumFractionDigits: 1 });
  const plainFmt = new Intl.NumberFormat("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (c) => moneyFmt.format(c / 100);
  const plain = (c) => plainFmt.format(c / 100);
  const DAY = 86400000;
  const startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const dayKey = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const fmtDateTime = (ms) => new Date(ms).toLocaleString("en-PH", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  const fmtTime = (ms) => new Date(ms).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" });
  const fmtDay = (ms, opts) => new Date(ms).toLocaleDateString("en-PH", opts || { month: "short", day: "numeric" });
  const pesosToCents = (v) => { const n = Number(String(v).replace(/[^0-9.]/g, "")); return Number.isFinite(n) ? Math.round(n * 100) : 0; };

  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /** Totals in integer centavos. Prices include VAT, so VAT is backed out of the total. */
  function computeTotals(lines, discountPct) {
    const subtotal = lines.reduce((s, l) => s + l.priceCents * l.qty, 0);
    const discount = Math.round((subtotal * discountPct) / 100);
    const total = subtotal - discount;
    const vatable = Math.round((total * 10000) / (10000 + VAT_BPS));
    return { subtotal, discount, total, vatable, vat: total - vatable };
  }

  // ---------------------------------------------------------------- state
  function seed() {
    const rnd = mulberry32(20261211);
    const now = Date.now();
    const today = startOfDay(now);
    const sales = [];
    let no = 1001;
    const methodPick = () => { const r = rnd(); return r < 0.62 ? "CASH" : r < 0.82 ? "GCASH" : r < 0.92 ? "MAYA" : "CARD"; };
    for (let d = 7; d >= 0; d--) {
      const day = today - d * DAY;
      const open = day + 8 * 3600000;
      const close = Math.min(day + 20 * 3600000, d === 0 ? now - 60000 : Infinity);
      if (close <= open) continue;
      const span = close - open;
      const count = Math.round((d === 0 ? 1 : 18 + rnd() * 16) * (span / (12 * 3600000)) * (d === 0 ? 22 : 1));
      const times = Array.from({ length: count }, () => open + Math.floor(rnd() * span)).sort((a, b) => a - b);
      for (const at of times) {
        const n = 1 + Math.floor(rnd() * 4);
        const lines = [];
        for (let i = 0; i < n; i++) {
          const p = PRODUCTS[Math.floor(rnd() * PRODUCTS.length)];
          if (lines.some((l) => l.sku === p.sku)) continue;
          lines.push({ sku: p.sku, name: p.name, priceCents: p.priceCents, qty: 1 + Math.floor(rnd() * (p.priceCents < 5000 ? 4 : 2)) });
        }
        const discountPct = rnd() < 0.06 ? 5 : 0;
        const t = computeTotals(lines, discountPct);
        const method = methodPick();
        const tendered = method === "CASH" ? Math.ceil(t.total / 10000) * 10000 + (rnd() < 0.3 ? 10000 : 0) : t.total;
        const cashier = rnd() < 0.55 ? "Juan Dela Cruz" : "Ana Reyes";
        const sale = makeSale({ no: no++, at, cashier, lines, discountPct, method, tenderedCents: tendered, ref: method === "CASH" ? "" : String(100000 + Math.floor(rnd() * 900000)) });
        if (rnd() < 0.025) { sale.status = "VOIDED"; sale.voidReason = "Wrong item rung up"; sale.voidedBy = "Maria Santos"; }
        sales.push(sale);
      }
    }
    return {
      v: 1,
      seededAt: now,
      role: "MANAGER",
      license: "ACTIVE",
      stock: Object.fromEntries(PRODUCTS.map((p) => [p.sku, p.stock])),
      sales,
      nextNo: no,
      cart: [],
      discountPct: 0,
      audit: [{ at: now, user: "System", action: "Demo started", detail: "Sample data generated in this browser" }],
    };
  }

  function makeSale({ no, at, cashier, lines, discountPct, method, tenderedCents, ref }) {
    const t = computeTotals(lines, discountPct);
    return {
      no, at, cashier, lines: lines.map((l) => ({ ...l })), discountPct,
      subtotalCents: t.subtotal, discountCents: t.discount, totalCents: t.total, vatableCents: t.vatable, vatCents: t.vat,
      method, tenderedCents, changeCents: Math.max(0, tenderedCents - t.total), ref: ref || "", status: "COMPLETED",
    };
  }

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && s.v === 1 && Date.now() - s.seededAt < RESEED_AFTER_DAYS * DAY) return s;
    } catch (e) { /* corrupted or unavailable: start fresh */ }
    return seed();
  }
  let state = load();
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  const user = () => USERS[state.role];
  const isManager = () => state.role === "MANAGER";
  const readOnly = () => state.license === "READ_ONLY" || state.license === "SUSPENDED";
  function audit(action, detail) { state.audit.unshift({ at: Date.now(), user: user().name, action, detail }); state.audit.length = Math.min(state.audit.length, 200); }

  // ---------------------------------------------------------------- ui primitives
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  let modalClose = null;
  function openModal(title, body, opts) {
    opts = opts || {};
    closeModal();
    const root = $("#modal-root");
    root.innerHTML = `<div class="modal-backdrop" data-backdrop><div class="modal ${opts.wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><h2>${esc(title)}</h2><button type="button" class="btn btn-ghost btn-icon" data-close aria-label="Close">✕</button></div>
      <div class="modal-body">${body}</div></div></div>`;
    const backdrop = root.firstElementChild;
    backdrop.addEventListener("mousedown", (e) => { if (e.target === backdrop) closeModal(); });
    backdrop.querySelector("[data-close]").addEventListener("click", () => closeModal());
    modalClose = opts.onClose || null;
    const first = backdrop.querySelector("input:not([type=hidden]), select, textarea");
    (first || backdrop.querySelector("[data-close]")).focus();
    return backdrop.querySelector(".modal");
  }
  function closeModal() {
    const root = $("#modal-root");
    if (!root.firstElementChild) return;
    root.innerHTML = "";
    const cb = modalClose; modalClose = null;
    if (cb) cb();
  }

  /** Manager approval: resolves { ok, reason } once the demo PIN is entered. */
  function askManagerPin(title, why, needReason, reasonPlaceholder) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (v) => { if (!done) { done = true; resolve(v); } };
      const m = openModal(title, `
        <p class="muted" style="margin-top:0">${esc(why)}</p>
        ${needReason ? `<div class="field"><label class="label" for="pin-reason">Reason</label><input id="pin-reason" class="input" maxlength="120" placeholder="${esc(reasonPlaceholder || "")}" /></div>` : ""}
        <div class="field"><label class="label" for="pin">Manager PIN</label><input id="pin" class="input" type="password" inputmode="numeric" maxlength="6" autocomplete="off" />
        <div class="hint">Demo manager PIN: <b class="mono">${DEMO_PIN}</b></div></div>
        <div id="pin-err" class="alert alert-err" style="margin-top:12px" hidden></div>
        <div class="row" style="justify-content:flex-end;margin-top:16px">
          <button type="button" class="btn btn-secondary" data-cancel>Cancel</button>
          <button type="button" class="btn btn-primary" data-ok>Approve</button>
        </div>`, { onClose: () => finish({ ok: false }) });
      const err = m.querySelector("#pin-err");
      const submit = () => {
        const reason = needReason ? m.querySelector("#pin-reason").value.trim() : "";
        if (needReason && reason.length < 3) { err.hidden = false; err.textContent = "Please enter a reason."; m.querySelector("#pin-reason").focus(); return; }
        if (m.querySelector("#pin").value !== DEMO_PIN) { err.hidden = false; err.textContent = "Invalid manager PIN."; m.querySelector("#pin").select(); return; }
        finish({ ok: true, reason });
        modalClose = null;
        closeModal();
      };
      m.querySelector("[data-ok]").addEventListener("click", submit);
      m.querySelector("[data-cancel]").addEventListener("click", () => closeModal());
      m.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } });
    });
  }

  function downloadCsv(filename, rows) {
    const cell = (v) => {
      let s = String(v == null ? "" : v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // keep spreadsheet formulas from running
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportSales() {
    const rows = [["Receipt", "Date", "Cashier", "Items", "Payment", "Discount", "Total", "VAT", "Status"]];
    for (const s of state.sales.slice().reverse()) {
      rows.push([s.no, fmtDateTime(s.at), s.cashier, s.lines.reduce((n, l) => n + l.qty, 0), METHODS[s.method], plain(s.discountCents), plain(s.totalCents), plain(s.vatCents), s.status]);
    }
    downloadCsv("demo-transactions.csv", rows);
    audit("Exported data", "Transactions CSV");
    save();
  }

  // ---------------------------------------------------------------- receipt
  function receiptHtml(s) {
    const r = (a, b, cls) => `<div class="r ${cls || ""}"><span>${a}</span><span>${b}</span></div>`;
    return `<div class="receipt">
      <div class="c big">${esc(STORE.name)}</div>
      <div class="c">${esc(STORE.address)}</div>
      <div class="c">TIN: ${esc(STORE.tin)}</div>
      <div class="hr"></div>
      <div>Receipt #: ${String(s.no).padStart(8, "0")}</div>
      <div>Date: ${esc(fmtDateTime(s.at))}</div>
      <div>Cashier: ${esc(s.cashier)}</div>
      <div class="hr"></div>
      ${s.lines.map((l) => `<div>${esc(l.name)}</div>${r(`${l.qty} x ${plain(l.priceCents)}`, plain(l.priceCents * l.qty))}`).join("")}
      <div class="hr"></div>
      ${r("Subtotal", plain(s.subtotalCents))}
      ${s.discountCents ? r(`Discount (${s.discountPct}%)`, "-" + plain(s.discountCents)) : ""}
      ${r("<b>TOTAL</b>", `<b>${plain(s.totalCents)}</b>`, "big")}
      ${r(esc(METHODS[s.method]), plain(s.tenderedCents))}
      ${s.method === "CASH" ? r("Change", plain(s.changeCents)) : r("Ref #", esc(s.ref))}
      <div class="hr"></div>
      ${r("VATable sales", plain(s.vatableCents))}
      ${r(`VAT (${VAT_BPS / 100}%)`, plain(s.vatCents))}
      <div class="hr"></div>
      ${s.status === "VOIDED" ? `<div class="void-stamp">VOIDED</div>` : ""}
      <div class="c">Thank you, come again!</div>
      <div class="c">*** DEMO RECEIPT · NOT AN OFFICIAL RECEIPT ***</div>
    </div>`;
  }
  function showReceipt(s, afterSale) {
    const m = openModal(afterSale ? "Sale complete" : `Receipt #${s.no}`, `
      ${afterSale ? `<div class="alert alert-info" style="margin-bottom:12px">${s.method === "CASH" ? `Change due: <b>${money(s.changeCents)}</b>` : `Paid by ${esc(METHODS[s.method])} · ref ${esc(s.ref)}`}</div>` : ""}
      ${receiptHtml(s)}
      <div class="row" style="justify-content:flex-end;margin-top:16px">
        <button type="button" class="btn btn-secondary" data-print>Print</button>
        <button type="button" class="btn btn-primary" data-done>${afterSale ? "New sale" : "Close"}</button>
      </div>`);
    m.querySelector("[data-print]").addEventListener("click", () => {
      $("#print-root").innerHTML = receiptHtml(s);
      window.print();
    });
    m.querySelector("[data-done]").addEventListener("click", () => { closeModal(); if (afterSale) focusSearch(); });
  }

  // ---------------------------------------------------------------- routing / chrome
  const ROUTES = [
    { path: "pos", label: "POS", manager: false },
    { path: "dashboard", label: "Dashboard", manager: true },
    { path: "transactions", label: "Transactions", manager: true },
    { path: "products", label: "Products", manager: true },
    { path: "audit", label: "Audit log", manager: true },
  ];
  const currentRoute = () => { const p = location.hash.replace(/^#\/?/, ""); return ROUTES.find((r) => r.path === p) || ROUTES[0]; };

  function renderChrome() {
    const route = currentRoute();
    $("#nav").innerHTML = ROUTES.map((r) => {
      const locked = r.manager && !isManager();
      return `<a href="#/${r.path}" class="${r === route ? "active" : ""} ${locked ? "locked" : ""}" ${r === route ? 'aria-current="page"' : ""} ${locked ? 'title="Manager only"' : ""}>${locked ? "🔒 " : ""}${esc(r.label)}</a>`;
    }).join("");
    $("#who").innerHTML = `<b>${esc(user().name)}</b><span class="muted">${esc(user().label)}</span>`;
    $("#role-select").value = state.role;
    $("#license-select").value = state.license;

    const banner = $("#banner");
    if (state.license === "OVERDUE") {
      const until = fmtDay(Date.now() + 5 * DAY, { month: "long", day: "numeric" });
      banner.innerHTML = `<div class="banner banner-warn"><b>Payment overdue.</b> Everything keeps working until ${esc(until)}. Please settle the monthly subscription with your provider.</div>`;
    } else if (state.license === "READ_ONLY") {
      banner.innerHTML = `<div class="banner banner-err"><b>Read-only mode.</b> New sales and changes are paused until the subscription is renewed. Records, reports and data export still work.</div>`;
    } else banner.innerHTML = "";

    const locked = state.license === "SUSPENDED";
    $("#topbar").hidden = locked;
    $("#view").hidden = locked;
    const lock = $("#lock");
    lock.hidden = !locked;
    if (locked) {
      lock.innerHTML = `<div class="lock-card">
        <div class="lock-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>
        <h1>${esc(STORE.name)} POS is suspended</h1>
        <p class="muted">Access has been suspended by the service provider because the subscription is unpaid. <b>Your data is safe and has not been deleted.</b></p>
        <p class="small">Contact your provider to restore access. Exporting your records always stays available.</p>
        <div class="row" style="margin-top:16px"><button type="button" class="btn btn-secondary" data-action="export">Export transactions (CSV)</button></div>
        <p class="small muted" style="margin-top:16px">Demo: change <b>Subscription</b> in the purple bar above to restore access.</p>
      </div>`;
    }
  }

  function render() {
    renderChrome();
    if (state.license === "SUSPENDED") return;
    const route = currentRoute();
    const view = $("#view");
    document.body.classList.toggle("on-pos", route.path === "pos");
    view.className = route.path === "pos" ? "no-print pos" : "no-print";
    if (route.manager && !isManager()) {
      view.innerHTML = `<div class="page"><div class="card card-body" style="max-width:520px;margin:40px auto;text-align:center">
        <h1 class="page-title">Manager only</h1>
        <p class="muted">Cashiers can sell and print receipts. Dashboards, transaction history, voids, products and the audit log are limited to managers, and the check happens on the server in the real system.</p>
        <button type="button" class="btn btn-primary" data-action="become-manager">View as Manager</button></div></div>`;
      return;
    }
    ({ pos: renderPos, dashboard: renderDashboard, transactions: renderTransactions, products: renderProducts, audit: renderAudit })[route.path]();
  }

  // ---------------------------------------------------------------- POS
  const posFilter = { q: "", cat: "All" };
  function renderPos() {
    const view = $("#view");
    view.innerHTML = `
      <section class="pos-left">
        <div class="pos-search">
          <label class="sr-only" for="search">Scan barcode or search product</label>
          <input id="search" class="input input-lg" placeholder="${window.innerWidth < 600 ? "Scan or search… (try SKU-0005)" : "Scan barcode or search product… (try SKU-0005 + Enter)"}" autocomplete="off" value="${esc(posFilter.q)}" />
          <kbd>F2</kbd>
        </div>
        <div class="chips" id="cats">${["All", ...CATEGORIES].map((c) => `<button type="button" class="chip ${c === posFilter.cat ? "active" : ""}" data-action="cat" data-cat="${esc(c)}">${CAT_CLASS[c] ? `<span class="chip-dot ${CAT_CLASS[c]}" aria-hidden="true"></span>` : ""}${esc(c)}</button>`).join("")}</div>
        <div class="product-grid" id="grid"></div>
      </section>
      <aside class="cart" id="cart" aria-label="Current sale"></aside>`;
    renderGrid();
    renderCart();
  }
  function filteredProducts() {
    const q = posFilter.q.trim().toLowerCase();
    return PRODUCTS.filter((p) => (posFilter.cat === "All" || p.category === posFilter.cat) && (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)));
  }
  function renderGrid() {
    const grid = $("#grid");
    if (!grid) return;
    const list = filteredProducts();
    grid.innerHTML = list.length
      ? list.map((p) => {
          const stock = state.stock[p.sku];
          return `<button type="button" class="tile" data-action="add" data-sku="${p.sku}" ${stock <= 0 ? "disabled" : ""}>
            <span class="tile-head"><span class="tile-icon ${CAT_CLASS[p.category]}" title="${esc(p.category)}">${productIcon(p.sku, 22)}</span><span class="tile-name">${esc(p.name)}</span></span>
            <span class="tile-foot"><span class="tile-price">${money(p.priceCents)}</span><span class="tile-stock ${stock <= 0 ? "out" : ""}">${stock <= 0 ? "Out of stock" : `${stock} left`}</span></span>
          </button>`;
        }).join("")
      : `<div class="empty" style="grid-column:1/-1">No products match “${esc(posFilter.q)}”.</div>`;
  }
  function renderCart() {
    const el = $("#cart");
    if (!el) return;
    const t = computeTotals(state.cart, state.discountPct);
    const items = state.cart.reduce((n, l) => n + l.qty, 0);
    el.innerHTML = `
      <div class="cart-head"><span>Current sale</span><span class="muted small">${items} item${items === 1 ? "" : "s"}</span></div>
      <div class="cart-lines">${
        state.cart.length
          ? state.cart.map((l) => `<div class="cart-line">
              <span class="cart-line-name"><span class="cart-icon ${CAT_CLASS[PRODUCT_BY_SKU[l.sku].category]}">${productIcon(l.sku, 16)}</span>${esc(l.name)}</span><span class="cart-line-total">${money(l.priceCents * l.qty)}</span>
              <span class="qty"><button type="button" data-action="dec" data-sku="${l.sku}" aria-label="Decrease ${esc(l.name)}">−</button><span>${l.qty}</span><button type="button" data-action="inc" data-sku="${l.sku}" aria-label="Increase ${esc(l.name)}">+</button>
                <span class="muted small">× ${money(l.priceCents)}</span></span>
              <button type="button" class="link-btn" data-action="remove" data-sku="${l.sku}">Remove</button>
            </div>`).join("")
          : `<div class="empty">Scan or tap a product to start.</div>`
      }</div>
      <div class="totals">
        <div><span class="muted">Subtotal</span><span>${money(t.subtotal)}</span></div>
        ${state.discountPct ? `<div><span class="muted">Discount (${state.discountPct}%)</span><span>−${money(t.discount)}</span></div>` : ""}
        <div><span class="muted">VAT ${VAT_BPS / 100}% (included)</span><span>${money(t.vat)}</span></div>
        <div class="grand"><span>Total</span><span>${money(t.total)}</span></div>
      </div>
      <div class="cart-actions">
        <button type="button" class="btn btn-secondary" data-action="discount" ${state.cart.length && !readOnly() ? "" : "disabled"}>Discount <kbd>F8</kbd></button>
        <button type="button" class="btn btn-secondary" data-action="clear" ${state.cart.length ? "" : "disabled"}>Clear</button>
        <button type="button" class="btn btn-success btn-lg btn-pay" data-action="pay" ${state.cart.length && !readOnly() ? "" : "disabled"}>${readOnly() ? "Sales paused (read-only)" : `Pay ${money(t.total)} <kbd>F4</kbd>`}</button>
      </div>`;
  }
  function addToCart(sku) {
    const p = PRODUCT_BY_SKU[sku];
    if (!p) return false;
    const line = state.cart.find((l) => l.sku === sku);
    const inCart = line ? line.qty : 0;
    if (inCart + 1 > state.stock[sku]) { toast(`Only ${state.stock[sku]} ${p.name} in stock.`); return false; }
    if (line) line.qty++;
    else state.cart.push({ sku, name: p.name, priceCents: p.priceCents, qty: 1 });
    save();
    renderCart();
    return true;
  }
  function changeQty(sku, delta) {
    const line = state.cart.find((l) => l.sku === sku);
    if (!line) return;
    if (delta > 0 && line.qty + 1 > state.stock[sku]) { toast(`Only ${state.stock[sku]} in stock.`); return; }
    line.qty += delta;
    if (line.qty <= 0) state.cart = state.cart.filter((l) => l !== line);
    if (!state.cart.length) state.discountPct = 0;
    save();
    renderCart();
  }
  function focusSearch() { const s = $("#search"); if (s) { s.focus(); s.select(); } }

  function openDiscount() {
    if (!state.cart.length || readOnly()) return;
    let pct = state.discountPct;
    const m = openModal("Discount", `
      <p class="muted" style="margin-top:0">Applied to the whole sale. Above ${PIN_ABOVE_PCT}% needs a manager PIN.</p>
      <div class="seg" id="seg">${[0, 5, 10, 20].map((p) => `<button type="button" data-p="${p}" class="${p === pct ? "active" : ""}">${p ? p + "%" : "None"}</button>`).join("")}</div>
      <div class="field" style="margin-top:12px"><label class="label" for="custom-pct">Custom %</label><input id="custom-pct" class="input" type="number" min="0" max="100" step="1" value="${pct || ""}" placeholder="e.g. 15" /></div>
      <div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-primary" data-apply>Apply</button></div>`);
    const seg = m.querySelector("#seg");
    const custom = m.querySelector("#custom-pct");
    seg.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-p]");
      if (!b) return;
      pct = Number(b.dataset.p);
      custom.value = pct || "";
      seg.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    });
    custom.addEventListener("input", () => { pct = Math.max(0, Math.min(100, Math.round(Number(custom.value) || 0))); seg.querySelectorAll("button").forEach((x) => x.classList.toggle("active", Number(x.dataset.p) === pct)); });
    m.querySelector("[data-apply]").addEventListener("click", async () => {
      if (pct > PIN_ABOVE_PCT) {
        const r = await askManagerPin("Manager approval", `A ${pct}% discount is above the ${PIN_ABOVE_PCT}% limit for cashiers.`, false);
        if (!r.ok) return;
        audit("Discount approved", `${pct}% on current sale (manager PIN)`);
      } else closeModal();
      state.discountPct = pct;
      save();
      renderCart();
      toast(pct ? `${pct}% discount applied` : "Discount removed");
    });
  }

  function openPay() {
    if (!state.cart.length || readOnly()) return;
    const t = computeTotals(state.cart, state.discountPct);
    let method = "CASH";
    const m = openModal("Payment", `
      <div class="pay-total"><span class="muted">Amount due</span><b>${money(t.total)}</b></div>
      <div class="seg" id="methods">${Object.entries(METHODS).map(([k, v]) => `<button type="button" data-m="${k}" class="${k === method ? "active" : ""}">${v}</button>`).join("")}</div>
      <div id="pay-fields" style="margin-top:14px"></div>
      <div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-success btn-lg btn-block" data-complete>Complete sale</button></div>`, { wide: false });
    const fields = m.querySelector("#pay-fields");
    const btn = m.querySelector("[data-complete]");
    const quick = [t.total, Math.ceil(t.total / 10000) * 10000, Math.ceil(t.total / 50000) * 50000, Math.ceil(t.total / 100000) * 100000].filter((v, i, a) => a.indexOf(v) === i);
    function drawFields() {
      if (method === "CASH") {
        fields.innerHTML = `<label class="label" for="tendered">Cash received</label>
          <input id="tendered" class="input input-lg" inputmode="decimal" autocomplete="off" placeholder="0.00" />
          <div class="row" style="margin-top:8px">${quick.map((v, i) => `<button type="button" class="btn btn-secondary btn-sm" data-q="${v}">${i === 0 ? "Exact" : money(v)}</button>`).join("")}</div>
          <div class="change short" id="change"><span>Change</span><span>—</span></div>`;
        const input = fields.querySelector("#tendered");
        const upd = () => {
          const c = pesosToCents(input.value);
          const ch = fields.querySelector("#change");
          const ok = c >= t.total;
          ch.classList.toggle("short", !ok);
          ch.innerHTML = ok ? `<span>Change</span><span>${money(c - t.total)}</span>` : `<span>Short by</span><span>${money(t.total - c)}</span>`;
          btn.disabled = !ok;
        };
        input.addEventListener("input", upd);
        fields.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { input.value = (Number(b.dataset.q) / 100).toFixed(2); upd(); input.focus(); }));
        upd();
        input.focus();
      } else {
        fields.innerHTML = `<label class="label" for="ref">${METHODS[method]} reference number</label><input id="ref" class="input" autocomplete="off" maxlength="30" placeholder="e.g. 1234567890" />
          <div class="hint">Recorded on the receipt for reconciliation.</div>`;
        const ref = fields.querySelector("#ref");
        const upd = () => { btn.disabled = ref.value.trim().length < 4; };
        ref.addEventListener("input", upd);
        upd();
        ref.focus();
      }
    }
    m.querySelector("#methods").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-m]");
      if (!b) return;
      method = b.dataset.m;
      m.querySelectorAll("#methods button").forEach((x) => x.classList.toggle("active", x === b));
      drawFields();
    });
    m.addEventListener("keydown", (e) => { if (e.key === "Enter" && !btn.disabled) { e.preventDefault(); btn.click(); } });
    btn.addEventListener("click", () => {
      const tendered = method === "CASH" ? pesosToCents(fields.querySelector("#tendered").value) : t.total;
      const ref = method === "CASH" ? "" : fields.querySelector("#ref").value.trim();
      const sale = makeSale({ no: state.nextNo++, at: Date.now(), cashier: user().name, lines: state.cart, discountPct: state.discountPct, method, tenderedCents: tendered, ref });
      for (const l of sale.lines) state.stock[l.sku] -= l.qty;
      state.sales.push(sale);
      state.cart = [];
      state.discountPct = 0;
      save();
      renderGrid();
      renderCart();
      showReceipt(sale, true);
    });
    drawFields();
  }

  // ---------------------------------------------------------------- dashboard
  function salesBetween(from, to) { return state.sales.filter((s) => s.status === "COMPLETED" && s.at >= from && s.at < to); }

  function renderDashboard() {
    const today = startOfDay(Date.now());
    const todays = salesBetween(today, today + DAY);
    const yesterday = salesBetween(today - DAY, today);
    const net = todays.reduce((s, x) => s + x.totalCents, 0);
    const netY = yesterday.reduce((s, x) => s + x.totalCents, 0);
    const voids = state.sales.filter((s) => s.status === "VOIDED" && s.at >= today).length;
    const delta = netY ? Math.round(((net - netY) / netY) * 100) : null;

    const days = [];
    for (let d = 6; d >= 0; d--) {
      const from = today - d * DAY;
      const list = salesBetween(from, from + DAY);
      days.push({ at: from, cents: list.reduce((s, x) => s + x.totalCents, 0), count: list.length });
    }
    const weekTotal = days.reduce((s, d) => s + d.cents, 0);
    const weekCount = days.reduce((s, d) => s + d.count, 0);

    const byProduct = {};
    for (const s of salesBetween(today - 6 * DAY, today + DAY)) for (const l of s.lines) {
      const share = Math.round((l.priceCents * l.qty * s.totalCents) / (s.subtotalCents || 1));
      const e = (byProduct[l.sku] = byProduct[l.sku] || { name: l.name, cents: 0, qty: 0 });
      e.cents += share; e.qty += l.qty;
    }
    const top = Object.values(byProduct).sort((a, b) => b.cents - a.cents).slice(0, 6);
    const low = PRODUCTS.filter((p) => state.stock[p.sku] <= p.lowAt).sort((a, b) => state.stock[a.sku] - state.stock[b.sku]);

    $("#view").innerHTML = `<div class="page">
      <div class="page-head"><div><h1 class="page-title">Dashboard</h1><div class="muted">${esc(fmtDay(Date.now(), { weekday: "long", month: "long", day: "numeric", year: "numeric" }))}</div></div></div>
      <div class="kpis">
        ${kpi("Today's net sales", money(net), delta == null ? "" : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta)}% vs yesterday so far`)}
        ${kpi("Transactions today", String(todays.length), `${voids} voided`)}
        ${kpi("Average sale today", todays.length ? money(Math.round(net / todays.length)) : "—", "")}
        ${kpi("Low-stock items", String(low.length), low.length ? "Needs reorder" : "All stocked")}
      </div>
      <div class="card card-body chart" style="margin-bottom:16px">
        <div class="chart-head"><h2 class="card-title">Net sales per day</h2><span class="muted small">7 days: <b>${money(weekTotal)}</b> · ${weekCount} transactions</span></div>
        <div id="trend"></div>
        <details class="table-toggle"><summary>Show as table</summary>
          <div class="table-wrap" style="margin-top:8px"><table class="table"><thead><tr><th>Day</th><th class="num">Transactions</th><th class="num">Net sales</th></tr></thead>
          <tbody>${days.map((d) => `<tr><td>${esc(fmtDay(d.at, { weekday: "short", month: "short", day: "numeric" }))}</td><td class="num">${d.count}</td><td class="num">${money(d.cents)}</td></tr>`).join("")}</tbody></table></div>
        </details>
      </div>
      <div class="grid-2">
        <div class="card card-body"><h2 class="card-title">Top products · last 7 days</h2>${hbars(top.map((p) => ({ label: p.name, cents: p.cents, tip: `${p.name}\n${money(p.cents)} · ${p.qty} sold` })))}</div>
        <div class="card"><div class="card-body" style="padding-bottom:6px"><h2 class="card-title">Low stock</h2></div>
          ${low.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>Product</th><th class="num">On hand</th><th class="num">Alert at</th></tr></thead><tbody>
            ${low.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${state.stock[p.sku] <= 0 ? `<span class="badge badge-red">Out</span>` : `<span class="badge badge-amber">${state.stock[p.sku]}</span>`}</td><td class="num muted">${p.lowAt}</td></tr>`).join("")}
          </tbody></table></div>` : `<p class="empty">Everything is above its alert level.</p>`}
        </div>
      </div>
    </div>`;
    trendDays = days;
    drawTrend();
  }
  // The chart is drawn at the container's real width so axis text stays at its intended size.
  let trendDays = [];
  function drawTrend() {
    const el = $("#trend");
    if (el) el.innerHTML = barChart(trendDays, Math.max(300, Math.round(el.clientWidth)));
  }
  let resizeTimer;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawTrend, 120); });
  const kpi = (label, value, sub) => `<div class="card card-body"><div class="kpi-label">${esc(label)}</div><div class="kpi-value">${value}</div>${sub ? `<div class="kpi-sub">${esc(sub)}</div>` : ""}</div>`;

  function niceMax(v) {
    if (v <= 0) return 100;
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
    return 10 * p;
  }
  function barChart(days, W) {
    const H = 250, L = 56, R = 8, T = 12, B = 28;
    const max = niceMax(Math.max(...days.map((d) => d.cents)));
    const pw = W - L - R, ph = H - T - B;
    const slot = pw / days.length, bw = Math.min(56, slot * 0.6);
    const y = (v) => T + ph - (v / max) * ph;
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = (max / 4) * i, yy = y(v);
      g += `<line class="gridline" x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}"/><text class="axis-text" x="${L - 8}" y="${yy + 4}" text-anchor="end">${esc(compactFmt.format(v / 100))}</text>`;
    }
    const bars = days.map((d, i) => {
      const x = L + slot * i + (slot - bw) / 2;
      const h = Math.max(d.cents ? 2 : 0, (d.cents / max) * ph);
      const top = T + ph - h, r = Math.min(4, h, bw / 2);
      const path = `M${x},${T + ph}V${top + r}Q${x},${top} ${x + r},${top}H${x + bw - r}Q${x + bw},${top} ${x + bw},${top + r}V${T + ph}Z`;
      const tip = `${fmtDay(d.at, { weekday: "short", month: "short", day: "numeric" })}\n${money(d.cents)} · ${d.count} sales`;
      // invisible full-height hit area so short bars are easy to hover
      return `<g data-tip="${esc(tip)}"><rect x="${L + slot * i}" y="${T}" width="${slot}" height="${ph}" fill="transparent"/>${h ? `<path class="bar" d="${path}"/>` : ""}
        <text class="axis-text" x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${esc(fmtDay(d.at))}</text></g>`;
    }).join("");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Net sales per day for the last 7 days">${g}${bars}</svg>`;
  }
  function hbars(rows) {
    if (!rows.length) return `<p class="empty">No sales in this period.</p>`;
    const max = Math.max(...rows.map((r) => r.cents)) || 1;
    return `<div class="hbars">${rows.map((r) => `<span class="hbar-label" title="${esc(r.label)}">${esc(r.label)}</span>
      <span class="hbar-track"><span class="hbar-fill" style="display:block;width:${(r.cents / max) * 100}%" data-tip="${esc(r.tip)}"></span></span>
      <span class="hbar-value">${esc(compactFmt.format(r.cents / 100))}</span>`).join("")}</div>`;
  }

  // ---------------------------------------------------------------- transactions
  const txFilter = { range: "today", status: "ALL", q: "" };
  function renderTransactions() {
    $("#view").innerHTML = `<div class="page">
      <div class="page-head"><h1 class="page-title">Transactions</h1><button type="button" class="btn btn-secondary btn-sm" data-action="export">Export CSV</button></div>
      <div class="card card-body" style="margin-bottom:14px"><div class="row">
        <div style="flex:1;min-width:150px"><label class="label" for="tx-range">Period</label><select id="tx-range" class="select" data-filter="range">
          ${[["today", "Today"], ["7", "Last 7 days"], ["all", "All"]].map(([v, l]) => `<option value="${v}" ${txFilter.range === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div style="flex:1;min-width:150px"><label class="label" for="tx-status">Status</label><select id="tx-status" class="select" data-filter="status">
          ${[["ALL", "All"], ["COMPLETED", "Completed"], ["VOIDED", "Voided"]].map(([v, l]) => `<option value="${v}" ${txFilter.status === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div style="flex:2;min-width:180px"><label class="label" for="tx-q">Receipt # or item</label><input id="tx-q" class="input" data-filter="q" placeholder="e.g. 1024 or noodles" value="${esc(txFilter.q)}" autocomplete="off" /></div>
      </div></div>
      <div id="tx-list"></div></div>`;
    renderTxList();
  }
  function renderTxList() {
    const el = $("#tx-list");
    if (!el) return;
    const today = startOfDay(Date.now());
    const from = txFilter.range === "today" ? today : txFilter.range === "7" ? today - 6 * DAY : 0;
    const q = txFilter.q.trim().toLowerCase();
    const list = state.sales.filter((s) => s.at >= from && (txFilter.status === "ALL" || s.status === txFilter.status) &&
      (!q || String(s.no).includes(q) || s.lines.some((l) => l.name.toLowerCase().includes(q)))).slice().reverse();
    const total = list.filter((s) => s.status === "COMPLETED").reduce((n, s) => n + s.totalCents, 0);
    const shown = list.slice(0, 100);
    el.innerHTML = `<p class="muted small" style="margin:0 0 8px">${list.length} transaction${list.length === 1 ? "" : "s"} · total (excl. voided) <b>${money(total)}</b>${list.length > 100 ? " · showing the latest 100" : ""}</p>
      <div class="card table-wrap"><table class="table"><thead><tr><th>Receipt</th><th>Date</th><th>Cashier</th><th class="num">Items</th><th>Payment</th><th class="num">Total</th><th>Status</th></tr></thead><tbody>
      ${shown.length ? shown.map((s) => `<tr class="clickable" data-action="tx" data-no="${s.no}" tabindex="0">
        <td><a href="#/transactions" data-action="tx" data-no="${s.no}">#${s.no}</a></td><td>${esc(fmtDateTime(s.at))}</td><td>${esc(s.cashier)}</td>
        <td class="num">${s.lines.reduce((n, l) => n + l.qty, 0)}</td><td>${esc(METHODS[s.method])}</td><td class="num">${money(s.totalCents)}</td>
        <td>${s.status === "VOIDED" ? `<span class="badge badge-red">voided</span>` : `<span class="badge badge-green">completed</span>`}</td></tr>`).join("")
      : `<tr><td colspan="7" class="empty">No transactions match these filters.</td></tr>`}
      </tbody></table></div>`;
  }
  function openTx(no) {
    const s = state.sales.find((x) => x.no === no);
    if (!s) return;
    const canVoid = s.status === "COMPLETED" && isManager() && !readOnly();
    const m = openModal(`Receipt #${s.no}`, `
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <span class="muted small">${esc(fmtDateTime(s.at))} · Cashier ${esc(s.cashier)} · ${esc(METHODS[s.method])}${s.ref ? ` (ref ${esc(s.ref)})` : ""}</span>
        ${s.status === "VOIDED" ? `<span class="badge badge-red">voided</span>` : `<span class="badge badge-green">completed</span>`}
      </div>
      ${s.status === "VOIDED" ? `<div class="alert alert-err" style="margin-bottom:12px">Voided by ${esc(s.voidedBy)}: ${esc(s.voidReason)}. Stock was returned; the record is kept.</div>` : ""}
      <div class="card table-wrap"><table class="table"><thead><tr><th>Item</th><th class="num">Price</th><th class="num">Qty</th><th class="num">Line total</th></tr></thead><tbody>
        ${s.lines.map((l) => `<tr><td>${esc(l.name)}<div class="muted small mono">${esc(l.sku)}</div></td><td class="num">${money(l.priceCents)}</td><td class="num">${l.qty}</td><td class="num">${money(l.priceCents * l.qty)}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="totals" style="border:0;padding:12px 0 0">
        <div><span class="muted">Subtotal</span><span>${money(s.subtotalCents)}</span></div>
        ${s.discountCents ? `<div><span class="muted">Discount (${s.discountPct}%)</span><span>−${money(s.discountCents)}</span></div>` : ""}
        <div><span class="muted">VATable sales</span><span>${money(s.vatableCents)}</span></div>
        <div><span class="muted">VAT ${VAT_BPS / 100}%</span><span>${money(s.vatCents)}</span></div>
        <div class="grand"><span>Total</span><span>${money(s.totalCents)}</span></div>
      </div>
      <div class="row" style="justify-content:flex-end;margin-top:16px">
        <button type="button" class="btn btn-secondary" data-reprint>Reprint</button>
        ${s.status === "COMPLETED" ? `<button type="button" class="btn btn-danger" data-void ${canVoid ? "" : "disabled"} title="${readOnly() ? "Paused in read-only mode" : "Needs manager PIN and a reason"}">Void sale</button>` : ""}
      </div>`, { wide: true });
    m.querySelector("[data-reprint]").addEventListener("click", () => showReceipt(s, false));
    const v = m.querySelector("[data-void]");
    if (v) v.addEventListener("click", async () => {
      const r = await askManagerPin(`Void receipt #${s.no}`, `Voids the whole sale (${money(s.totalCents)}) and returns the items to stock. The record is kept, never deleted.`, true, "e.g. wrong item rung up");
      if (!r.ok) return;
      s.status = "VOIDED"; s.voidReason = r.reason; s.voidedBy = user().name;
      for (const l of s.lines) state.stock[l.sku] += l.qty;
      audit("Sale voided", `Receipt #${s.no} (${money(s.totalCents)}): ${r.reason}`);
      save();
      renderTxList();
      toast(`Receipt #${s.no} voided`);
      openTx(s.no);
    });
  }

  // ---------------------------------------------------------------- products
  const prodFilter = { q: "", low: false };
  function renderProducts() {
    $("#view").innerHTML = `<div class="page">
      <div class="page-head"><h1 class="page-title">Products &amp; inventory</h1></div>
      <div class="card card-body" style="margin-bottom:14px"><div class="row">
        <div style="flex:1;min-width:200px"><label class="sr-only" for="prod-q">Search products</label><input id="prod-q" class="input" data-pfilter="q" placeholder="Search name or SKU" value="${esc(prodFilter.q)}" autocomplete="off" /></div>
        <label class="row" style="gap:6px"><input type="checkbox" data-pfilter="low" ${prodFilter.low ? "checked" : ""}/> Low stock only</label>
      </div></div>
      <div id="prod-list"></div></div>`;
    renderProdList();
  }
  function renderProdList() {
    const el = $("#prod-list");
    if (!el) return;
    const q = prodFilter.q.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) && (!prodFilter.low || state.stock[p.sku] <= p.lowAt));
    el.innerHTML = `<div class="card table-wrap"><table class="table"><thead><tr><th>SKU</th><th>Product</th><th>Category</th><th class="num">Price</th><th class="num">On hand</th><th></th></tr></thead><tbody>
      ${list.length ? list.map((p) => {
        const st = state.stock[p.sku];
        const badge = st <= 0 ? `<span class="badge badge-red">Out</span>` : st <= p.lowAt ? `<span class="badge badge-amber">${st} · low</span>` : `<span class="badge badge-slate">${st}</span>`;
        return `<tr><td class="mono small">${esc(p.sku)}</td><td>${esc(p.name)}</td><td class="muted">${esc(p.category)}</td><td class="num">${money(p.priceCents)}</td><td class="num">${badge}</td>
          <td class="num"><button type="button" class="btn btn-secondary btn-sm" data-action="adjust" data-sku="${p.sku}" ${readOnly() ? "disabled" : ""}>Adjust</button></td></tr>`;
      }).join("") : `<tr><td colspan="6" class="empty">No products match.</td></tr>`}
    </tbody></table></div>`;
  }
  function openAdjust(sku) {
    const p = PRODUCT_BY_SKU[sku];
    if (!p || readOnly()) return;
    const m = openModal(`Adjust stock · ${p.name}`, `
      <p class="muted" style="margin-top:0">On hand: <b>${state.stock[sku]}</b>. Every adjustment is logged with a reason.</p>
      <div class="field"><label class="label" for="adj-qty">Change (+ received, − removed)</label><input id="adj-qty" class="input" type="number" step="1" value="12" /></div>
      <div class="field"><label class="label" for="adj-reason">Reason</label><select id="adj-reason" class="select">
        <option>Delivery received</option><option>Damaged / expired</option><option>Count correction</option></select></div>
      <div id="adj-err" class="alert alert-err" style="margin-top:12px" hidden></div>
      <div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-primary" data-save>Save</button></div>`);
    m.querySelector("[data-save]").addEventListener("click", () => {
      const delta = Math.trunc(Number(m.querySelector("#adj-qty").value));
      const err = m.querySelector("#adj-err");
      if (!delta) { err.hidden = false; err.textContent = "Enter a non-zero quantity."; return; }
      if (state.stock[sku] + delta < 0) { err.hidden = false; err.textContent = `Can't remove more than the ${state.stock[sku]} on hand.`; return; }
      state.stock[sku] += delta;
      const reason = m.querySelector("#adj-reason").value;
      audit("Stock adjusted", `${p.name}: ${delta > 0 ? "+" : ""}${delta} (${reason}) → ${state.stock[sku]}`);
      save();
      closeModal();
      renderProdList();
      toast("Stock updated");
    });
  }

  // ---------------------------------------------------------------- audit log
  function renderAudit() {
    $("#view").innerHTML = `<div class="page">
      <div class="page-head"><div><h1 class="page-title">Audit log</h1><div class="muted small">Sensitive actions are recorded and can't be edited.</div></div></div>
      <div class="card table-wrap"><table class="table"><thead><tr><th>When</th><th>User</th><th>Action</th><th>Details</th></tr></thead><tbody>
      ${state.audit.map((a) => `<tr><td class="muted" style="white-space:nowrap">${esc(fmtDateTime(a.at))}</td><td>${esc(a.user)}</td><td><b>${esc(a.action)}</b></td><td>${esc(a.detail)}</td></tr>`).join("")}
      </tbody></table></div></div>`;
  }

  // ---------------------------------------------------------------- events
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    const a = t.dataset.action;
    if (a === "add") { addToCart(t.dataset.sku); }
    else if (a === "inc") changeQty(t.dataset.sku, 1);
    else if (a === "dec") changeQty(t.dataset.sku, -1);
    else if (a === "remove") changeQty(t.dataset.sku, -Infinity);
    else if (a === "clear") { state.cart = []; state.discountPct = 0; save(); renderCart(); }
    else if (a === "discount") openDiscount();
    else if (a === "pay") openPay();
    else if (a === "cat") { posFilter.cat = t.dataset.cat; document.querySelectorAll("#cats .chip").forEach((c) => c.classList.toggle("active", c === t)); renderGrid(); }
    else if (a === "tx") { e.preventDefault(); openTx(Number(t.dataset.no)); }
    else if (a === "adjust") openAdjust(t.dataset.sku);
    else if (a === "export") exportSales();
    else if (a === "become-manager") setRole("MANAGER");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("tr[data-action=tx]")) { openTx(Number(e.target.dataset.no)); return; }
    if (e.key === "Escape" && $("#modal-root").firstElementChild) { closeModal(); return; }
    if ($("#modal-root").firstElementChild || currentRoute().path !== "pos" || state.license === "SUSPENDED") return;
    if (e.key === "F2") { e.preventDefault(); focusSearch(); }
    else if (e.key === "F4") { e.preventDefault(); openPay(); }
    else if (e.key === "F8") { e.preventDefault(); openDiscount(); }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "search") { posFilter.q = t.value; renderGrid(); }
    else if (t.dataset.filter === "q") { txFilter.q = t.value; renderTxList(); }
    else if (t.dataset.pfilter === "q") { prodFilter.q = t.value; renderProdList(); }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.filter === "range" || t.dataset.filter === "status") { txFilter[t.dataset.filter] = t.value; renderTxList(); }
    else if (t.dataset.pfilter === "low") { prodFilter.low = t.checked; renderProdList(); }
  });
  // Scanner behaviour: Enter adds an exact SKU match, or the only search result.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.target.id !== "search") return;
    e.preventDefault();
    const q = e.target.value.trim().toLowerCase();
    if (!q) return;
    const exact = PRODUCTS.find((p) => p.sku.toLowerCase() === q);
    const list = filteredProducts();
    const pick = exact || (list.length === 1 ? list[0] : null);
    if (!pick) { toast(list.length ? "Several matches: tap one" : "No product with that code"); return; }
    if (addToCart(pick.sku)) { e.target.value = ""; posFilter.q = ""; renderGrid(); }
  });

  // tooltips for charts
  const tip = $("#tip");
  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest && e.target.closest("[data-tip]");
    if (!t) { tip.hidden = true; return; }
    tip.textContent = t.getAttribute("data-tip");
    tip.hidden = false;
    const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
    const y = e.clientY - tip.offsetHeight - 12 < 0 ? e.clientY + 16 : e.clientY - tip.offsetHeight - 12;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  });
  document.addEventListener("pointerleave", () => { tip.hidden = true; });

  function setRole(role) {
    if (role === state.role) return;
    state.role = role;
    audit("Signed in (demo switch)", `${USERS[role].name} as ${USERS[role].label}`);
    save();
    render();
    toast(`Now viewing as ${USERS[role].label}`);
  }
  $("#role-select").addEventListener("change", (e) => setRole(e.target.value));
  $("#license-select").addEventListener("change", (e) => {
    state.license = e.target.value;
    audit("Subscription status changed (demo)", `Provider set status to ${LICENSE[state.license].label}`);
    save();
    closeModal();
    render();
  });
  $("#reset-demo").addEventListener("click", () => {
    const m = openModal("Reset demo?", `<p style="margin-top:0">This regenerates the sample store and clears everything you did in this demo.</p>
      <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-secondary" data-no>Cancel</button><button type="button" class="btn btn-danger" data-yes>Reset</button></div>`);
    m.querySelector("[data-no]").addEventListener("click", closeModal);
    m.querySelector("[data-yes]").addEventListener("click", () => {
      try { localStorage.removeItem(STORE_KEY); } catch (err) { /* ignore */ }
      state = seed();
      save();
      closeModal();
      location.hash = "#/pos";
      render();
      toast("Demo reset");
    });
  });

  // theme
  function syncThemeButton() {
    const dark = document.documentElement.classList.contains("dark");
    const b = $("#theme-toggle");
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    b.setAttribute("aria-label", label);
    b.title = label;
  }
  $("#theme-toggle").addEventListener("click", () => {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (e) { /* ignore */ }
    syncThemeButton();
  });
  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) { document.documentElement.classList.toggle("dark", e.newValue !== "light"); syncThemeButton(); }
  });

  window.addEventListener("hashchange", () => { closeModal(); $("#toast").classList.remove("show"); render(); });
  window.addEventListener("afterprint", () => { $("#print-root").innerHTML = ""; });

  syncThemeButton();
  save();
  render();
  if (currentRoute().path === "pos" && window.matchMedia("(pointer: fine)").matches) focusSearch();
})();

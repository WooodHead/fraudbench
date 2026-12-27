/**
 * FraudBench 核心计算引擎：拒付准备金与误杀毛利核算、0–100 风险分档、5,000 行本地订单表审核、
 * 低于 2 KB 零脚本 SOP 卡片、JSON 导出与 FR01–FR10 核查。
 */
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;
const NUMERIC_RE = /^-?\d+(?:\.\d+)?$/;
const PAN_CVV_RE = /\b(?:\d[ -]?){13,16}\b|\bcvv\b|\bcvc\b/i;
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'tempmail.com', 'guerrillamail.com', '10minutemail.com',
  'trashmail.com', 'yopmail.com', 'sharklasers.com', 'dispostable.com',
]);

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function evaluateRiskModel(spec) {
  const orders = Math.max(10, Number(spec.monthlyOrders) || 0);
  const aov = Math.max(1, Number(spec.avgOrderUsd) || 0);
  const gmFrac = Math.min(0.95, Math.max(0.05, (Number(spec.grossMarginPct) || 0) / 100));
  const cogsFrac = 1 - gmFrac;
  const disputeFrac = Math.min(0.15, Math.max(0, (Number(spec.disputeRatePct) || 0) / 100));
  const disputeFee = Math.max(0, Number(spec.disputeFeeUsd) || 0);
  const shipCost = Math.max(0, Number(spec.shipCostUsd) || 0);
  const fpFrac = Math.min(0.25, Math.max(0, (Number(spec.falsePosRatePct) || 0) / 100));
  const reviewFrac = Math.min(1, Math.max(0, (Number(spec.manualReviewPct) || 0) / 100));
  const mins = Math.max(0, Number(spec.reviewMinutes) || 0);
  const wage = Math.max(0, Number(spec.hourlyWageUsd) || 0);
  const autoMax = Math.max(10, Math.min(80, Number(spec.autoApproveMax) || 35));
  const manualMax = Math.max(autoMax + 10, Math.min(95, Number(spec.manualReviewMax) || 72));

  const disputedOrders = orders * disputeFrac;
  const chargebackLossMo = disputedOrders * (aov * cogsFrac + disputeFee + shipCost);
  const falsePosOrders = orders * fpFrac;
  const falsePosLossMo = falsePosOrders * aov * gmFrac;
  const reviewLaborMo = orders * reviewFrac * (mins / 60) * wage;
  const combinedRiskCostMo = chargebackLossMo + falsePosLossMo + reviewLaborMo;
  const annualReserveUsd = chargebackLossMo * 12;

  return {
    autoApproveMax: autoMax,
    manualReviewMax: manualMax,
    holdBandPct: Math.max(0, 100 - manualMax),
    manualBandPct: Math.max(0, manualMax - autoMax),
    disputedOrders: Math.round(disputedOrders * 10) / 10,
    falsePosOrders: Math.round(falsePosOrders * 10) / 10,
    chargebackLossMo: Math.round(chargebackLossMo),
    falsePosLossMo: Math.round(falsePosLossMo),
    reviewLaborMo: Math.round(reviewLaborMo),
    combinedRiskCostMo: Math.round(combinedRiskCostMo),
    annualReserveUsd: Math.round(annualReserveUsd),
    visaMonitorSafe: Number(spec.disputeRatePct) < 0.9,
  };
}

export function parseRfc4180Csv(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQ = false;
  const s = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (inQ) {
      if (ch === '"' && s[i + 1] === '"') { cur += '"'; i += 1; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n') {
      row.push(cur);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      cur = '';
    } else cur += ch;
  }
  row.push(cur);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

export function auditOrderCsv(csvText, options = {}) {
  const maxRows = Number(options.maxRows) || 5000;
  const highValThreshold = Number(options.highValueThreshold) || 400;
  const all = parseRfc4180Csv(csvText);
  if (all.length < 2) {
    return { headers: [], rows: [], totalRows: 0, issueRows: 0, formulaCount: 0, panCount: 0, cleanPct: 100, truncated: false };
  }
  const headers = all[0].map((h) => h.trim().toLowerCase());
  const dataRows = all.slice(1);
  const truncated = dataRows.length > maxRows;
  const slice = dataRows.slice(0, maxRows);
  const idx = (name) => headers.indexOf(name);
  const get = (cols, name) => {
    const i = idx(name);
    return i >= 0 ? String(cols[i] ?? '').trim() : '';
  };

  const seenCount = new Map();
  for (const cols of slice) {
    const oid = get(cols, 'order_id');
    if (oid) seenCount.set(oid, (seenCount.get(oid) || 0) + 1);
  }

  let issueRows = 0;
  let formulaCount = 0;
  let panCount = 0;
  const rows = [];

  for (let r = 0; r < slice.length; r += 1) {
    const cols = slice[r];
    const flags = [];
    const oid = get(cols, 'order_id');
    const rawVal = get(cols, 'order_value');
    const val = Number(rawVal) || 0;
    const first = get(cols, 'first_order').toLowerCase();
    const match = get(cols, 'bill_ship_match').toLowerCase();
    const avs = get(cols, 'avs_code').toUpperCase();
    const domain = get(cols, 'email_domain').toLowerCase();
    const speed = get(cols, 'ship_speed').toLowerCase();
    const note = get(cols, 'note');

    if (cols.some((c) => { const t = String(c ?? '').trim(); return t && !NUMERIC_RE.test(t) && FORMULA_PREFIX_RE.test(t); })) {
      flags.push('FORMULA_RISK');
      formulaCount += 1;
    }
    if (!oid || !rawVal || !domain) flags.push('MISSING_FIELD');
    if (match === 'no' || avs === 'N') flags.push('AVS_OR_ADDR_MISMATCH');
    if (first === 'yes' && val >= highValThreshold && (speed === 'overnight' || speed === 'express')) {
      flags.push('HIGH_VALUE_FIRST_ORDER');
    }
    if (oid && (seenCount.get(oid) || 0) > 1) flags.push('DUPLICATE_ORDER_OR_VELOCITY');
    if (domain && DISPOSABLE_DOMAINS.has(domain)) flags.push('DISPOSABLE_EMAIL_DOMAIN');
    if (PAN_CVV_RE.test(note) || PAN_CVV_RE.test(oid)) {
      flags.push('RAW_CARD_OR_CVV_LEAK');
      panCount += 1;
    }

    if (flags.length > 0) issueRows += 1;
    rows.push({ rowNum: r + 1, orderId: oid, value: val, avs, domain, flags });
  }

  return {
    headers,
    rows,
    totalRows: rows.length,
    issueRows,
    formulaCount,
    panCount,
    cleanPct: rows.length > 0 ? Math.round(((rows.length - issueRows) / rows.length) * 100) : 100,
    truncated,
  };
}

export function exportSafeCsv(csvText) {
  const rows = parseRfc4180Csv(csvText);
  const esc = (cell) => {
    let s = String(cell ?? '');
    const t = s.trim();
    if (t && !NUMERIC_RE.test(t) && FORMULA_PREFIX_RE.test(t)) s = `'${s}`;
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return '\uFEFF' + rows.map((r) => r.map(esc).join(',')).join('\r\n');
}

export function renderRiskSopCardHtml(spec, evalRes, audit) {
  const name = escapeHtml(spec.policyName || 'Order Review SOP');
  const cleanPct = Number(audit?.cleanPct ?? 100);
  const reserve = Number(evalRes.annualReserveUsd || 0).toLocaleString();
  return `<section class="fbc"><style>.fbc{font:12px/1.4 -apple-system,Segoe UI,sans-serif;color:#1f2937;max-width:340px;padding:14px;border:1px solid #dfd7cc;background:#fff;border-radius:10px}.fbc .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.fbc strong{font-size:14px;color:#9f1239}.fbc .m{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px}.fbc .k{background:#f5efe8;border-radius:6px;padding:6px;text-align:center}.fbc .d{margin:0;font-size:10px;color:#52525b}</style><div class="h"><strong>${name}</strong><span>${cleanPct}% clean</span></div><div class="m"><div class="k">Auto<br><b>0–${evalRes.autoApproveMax}</b></div><div class="k">Review<br><b>${evalRes.autoApproveMax + 1}–${evalRes.manualReviewMax}</b></div><div class="k">Hold<br><b>${evalRes.manualReviewMax + 1}–100</b></div></div><p class="d">Reserve est: $${reserve}/yr. Planning aid only; stores zero cards and never guarantees dispute outcomes.</p></section>`;
}

export function renderRiskPolicyJson(spec, evalRes, audit) {
  return JSON.stringify({
    schemaVersion: '1.0',
    tool: 'FraudBench',
    policyName: spec.policyName || '',
    autoApproveMax: evalRes.autoApproveMax,
    manualReviewMax: evalRes.manualReviewMax,
    highValueThresholdUsd: Number(spec.highValueThreshold) || 400,
    estimatedChargebackLossMonthlyUsd: evalRes.chargebackLossMo,
    estimatedFalsePositiveLossMonthlyUsd: evalRes.falsePosLossMo,
    annualReserveRecommendedUsd: evalRes.annualReserveUsd,
    csvRowsAudited: audit?.totalRows || 0,
    csvCleanPct: audit?.cleanPct ?? 100,
    disclaimer: 'Independent internal planning aid only; never stores card numbers or automates payment denials.',
  }, null, 2);
}

export function runFraudChecks(spec, evalRes, audit, cardHtml) {
  const bytes = new TextEncoder().encode(cardHtml || '').length;
  return [
    { id: 'FR01', pass: evalRes.visaMonitorSafe, labelEn: `Dispute rate below 0.9% monitor line (${spec.disputeRatePct}%)`, labelZh: `拒付率低于 0.9% 关注线（${spec.disputeRatePct}%）` },
    { id: 'FR02', pass: evalRes.autoApproveMax >= 15 && evalRes.autoApproveMax < evalRes.manualReviewMax, labelEn: 'Valid 3-zone score band separation', labelZh: '三段式风险分档区间合理无重叠' },
    { id: 'FR03', pass: evalRes.falsePosLossMo <= evalRes.chargebackLossMo * 3 + 200, labelEn: 'False-positive loss balanced vs disputes', labelZh: '误杀毛利折损与拒付损失比例可控' },
    { id: 'FR04', pass: Number(spec.reviewMinutes) <= 10, labelEn: `Manual review <= 10 min/order (${spec.reviewMinutes}m)`, labelZh: `单笔人工核查 ≤ 10 分钟（${spec.reviewMinutes}m）` },
    { id: 'FR05', pass: (audit?.panCount || 0) === 0, labelEn: 'Zero PAN/CVV digits inside order CSV', labelZh: '订单表 0 处银行卡号或安全码残留' },
    { id: 'FR06', pass: (audit?.formulaCount || 0) === 0, labelEn: 'Zero spreadsheet formula prefixes', labelZh: '订单表 0 处公式风险前缀' },
    { id: 'FR07', pass: (audit?.issueRows || 0) === 0, labelEn: 'All AVS/address/domain rows clean', labelZh: '地址、域名与重复单审核 0 异常' },
    { id: 'FR08', pass: bytes > 0 && bytes < 2048, labelEn: `Zero-JS SOP card under 2 KB (${bytes} B)`, labelZh: `零脚本 SOP 卡片低于 2 KB（${bytes} B）` },
    { id: 'FR09', pass: Number(spec.highValueThreshold) >= 100, labelEn: `High-value threshold set ($${spec.highValueThreshold})`, labelZh: `高额首单核查阈值合理（$${spec.highValueThreshold}）` },
    { id: 'FR10', pass: Boolean(spec.attachNotice), labelEn: 'No-card-storage & non-guarantee notice on', labelZh: '已附带不存卡号与非保证声明' },
  ];
}

export function buildCostMatrix() {
  return [
    { name: 'VerifyPass Community ID', billing: '$49 / store / mo', stores1: 1764, stores3: 5292, stores5: 8820, stores10: 17640 },
    { name: 'FraudLabs Pro Fraud Prevention', billing: '$29.95 / store / mo', stores1: 1078, stores3: 3235, stores5: 5391, stores10: 10782 },
    { name: 'Anti-Fraud (WooCommerce)', billing: '$139 / store / yr', stores1: 417, stores3: 1251, stores5: 2085, stores10: 4170 },
    { name: 'Blocky: IP & Country Blocker', billing: '$9.99 / store / mo', stores1: 360, stores3: 1079, stores5: 1798, stores10: 3596 },
    { name: 'FraudBench Pro', billing: '$19 one-time', stores1: 19, stores3: 19, stores5: 19, stores10: 19 },
  ];
}

/**
 * FraudBench 工作台交互：四页签切换、拒付准备金与误杀核算、FR01–FR10 核查、5,000 行 CSV 审核与 90 天简报。
 */
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from './presets.js';
import {
  evaluateRiskModel,
  auditOrderCsv,
  exportSafeCsv,
  renderRiskSopCardHtml,
  renderRiskPolicyJson,
  runFraudChecks,
  buildCostMatrix,
} from './calculations.js';
import { fetchAccountState, startCheckout, getSavedToken } from './login.js';
import { SITE } from './identity.js';

const zh = () => document.documentElement.lang.startsWith('zh');
const $ = (id) => document.getElementById(id);
let account = { signedIn: false, pro: false, user: null, token: '' };
let activeAudit = auditOrderCsv(CLEAN_CSV, { maxRows: SITE.proMaxRows, highValueThreshold: PRESETS[0].highValueThreshold });

function readSpec() {
  return {
    policyName: $('in-name')?.value || PRESETS[0].policyName,
    monthlyOrders: Number($('in-orders')?.value) || 0,
    avgOrderUsd: Number($('in-aov')?.value) || 0,
    grossMarginPct: Number($('in-gm')?.value) || 0,
    disputeRatePct: Number($('in-dispute')?.value) || 0,
    disputeFeeUsd: Number($('in-dfee')?.value) || 0,
    shipCostUsd: Number($('in-ship')?.value) || 0,
    falsePosRatePct: Number($('in-fp')?.value) || 0,
    manualReviewPct: Number($('in-revpct')?.value) || 0,
    reviewMinutes: Number($('in-revmin')?.value) || 0,
    hourlyWageUsd: Number($('in-wage')?.value) || 0,
    autoApproveMax: Number($('in-auto')?.value) || 35,
    manualReviewMax: Number($('in-manual')?.value) || 72,
    highValueThreshold: Number($('in-hv')?.value) || 400,
    attachNotice: Boolean($('in-notice')?.checked),
  };
}

function loadPreset(p) {
  $('in-name').value = p.policyName;
  $('in-orders').value = p.monthlyOrders;
  $('in-aov').value = p.avgOrderUsd;
  $('in-gm').value = p.grossMarginPct;
  $('in-dispute').value = p.disputeRatePct;
  $('in-dfee').value = p.disputeFeeUsd;
  $('in-ship').value = p.shipCostUsd;
  $('in-fp').value = p.falsePosRatePct;
  $('in-revpct').value = p.manualReviewPct;
  $('in-revmin').value = p.reviewMinutes;
  $('in-wage').value = p.hourlyWageUsd;
  $('in-auto').value = p.autoApproveMax;
  $('in-manual').value = p.manualReviewMax;
  $('in-hv').value = p.highValueThreshold;
  $('in-notice').checked = Boolean(p.attachNotice);
  renderAll();
}

function renderAll() {
  const spec = readSpec();
  const maxRows = account.pro ? SITE.proMaxRows : SITE.freeMaxRows;
  activeAudit = auditOrderCsv($('csv-input')?.value || '', { maxRows, highValueThreshold: spec.highValueThreshold });
  const evalRes = evaluateRiskModel(spec);
  const cardHtml = renderRiskSopCardHtml(spec, evalRes, activeAudit);
  const checks = runFraudChecks(spec, evalRes, activeAudit, cardHtml);
  const passCount = checks.filter((c) => c.pass).length;

  $('sum-cb').textContent = `$${evalRes.chargebackLossMo.toLocaleString()}`;
  $('sum-fp').textContent = `$${evalRes.falsePosLossMo.toLocaleString()}`;
  $('sum-lab').textContent = `$${evalRes.reviewLaborMo.toLocaleString()}`;
  $('sum-res').textContent = `$${evalRes.annualReserveUsd.toLocaleString()}`;
  $('sum-badge').textContent = passCount === 10
    ? (zh() ? '全部通过 · 策略平衡' : '10/10 BALANCED')
    : `${passCount}/10 ${zh() ? '待检查' : 'CHECK'}`;
  $('sum-badge').className = `pill-badge ${passCount >= 8 ? 'is-ok' : 'is-warn'}`;

  $('qa-summary').textContent = `${passCount}/10 (${passCount * 10}%)`;
  $('qa-list').innerHTML = checks.map((c) => `
    <div class="fb-check-row">
      <span class="fb-check-id">${c.id}</span>
      <span class="fb-check-lbl">${zh() ? c.labelZh : c.labelEn}</span>
      <span class="pill-badge ${c.pass ? 'is-ok' : 'is-bad'}">${c.pass ? 'PASS' : 'FIX'}</span>
    </div>`).join('');

  $('cost-body').innerHTML = buildCostMatrix().map((row, idx, arr) => `
    <tr class="${idx === arr.length - 1 ? 'is-us' : ''}">
      <td>${row.name}</td><td>${row.billing}</td>
      <td>$${row.stores1.toLocaleString()}</td><td>$${row.stores3.toLocaleString()}</td>
      <td>$${row.stores5.toLocaleString()}</td><td>$${row.stores10.toLocaleString()}</td>
    </tr>`).join('');

  $('csv-rows').textContent = String(activeAudit.totalRows);
  $('csv-issues').textContent = String(activeAudit.issueRows);
  $('csv-pan').textContent = String(activeAudit.panCount);
  $('csv-clean').textContent = `${activeAudit.cleanPct}%`;
  $('csv-trunc').textContent = activeAudit.truncated
    ? (zh() ? `免费版最多预览 ${maxRows} 行；升级 Pro ($19 买断) 可审核 5,000 行。` : `Free tier previews ${maxRows} rows. Upgrade to Pro ($19 once) to audit up to 5,000 rows.`)
    : '';
  $('csv-tbody').innerHTML = activeAudit.rows.slice(0, 60).map((r) => `
    <tr>
      <td>${r.rowNum}</td>
      <td><strong>${r.orderId.replace(/</g, '&lt;')}</strong></td>
      <td>$${r.value.toLocaleString()}</td>
      <td>${r.avs || '—'}</td>
      <td>${r.domain.replace(/</g, '&lt;')}</td>
      <td>${r.flags.length ? r.flags.map((f) => `<span class="pill-badge is-bad">${f}</span>`).join(' ') : '<span class="pill-badge is-ok">OK</span>'}</td>
    </tr>`).join('');

  const bytes = new TextEncoder().encode(cardHtml).length;
  $('card-bytes').textContent = `${bytes} B`;
  $('card-bytes').className = `pill-badge ${bytes < 2048 ? 'is-ok' : 'is-bad'}`;
  $('card-preview').innerHTML = cardHtml;
  $('card-html-box').value = cardHtml;
  $('json-box').value = renderRiskPolicyJson(spec, evalRes, activeAudit);
}

function downloadText(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function wireTabs() {
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-on', b === btn));
      document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== target; });
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  wireTabs();
  $('csv-input').value = CLEAN_CSV;
  loadPreset(PRESETS[0]);

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      loadPreset(found);
    });
  });
  ['in-name', 'in-orders', 'in-aov', 'in-gm', 'in-dispute', 'in-dfee', 'in-ship', 'in-fp', 'in-revpct', 'in-revmin', 'in-wage', 'in-auto', 'in-manual', 'in-hv', 'in-notice', 'csv-input'].forEach((id) => {
    $(id)?.addEventListener('input', renderAll);
    $(id)?.addEventListener('change', renderAll);
  });

  $('btn-load-clean')?.addEventListener('click', () => { $('csv-input').value = CLEAN_CSV; renderAll(); });
  $('btn-load-issue')?.addEventListener('click', () => { $('csv-input').value = ISSUE_CSV; renderAll(); });
  $('btn-file-csv')?.addEventListener('click', () => $('csv-file')?.click());
  $('csv-file')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    $('csv-input').value = await f.text();
    renderAll();
  });

  $('btn-export-csv')?.addEventListener('click', () => {
    if (!account.pro && activeAudit.totalRows > SITE.freeMaxRows) { startCheckout($('btn-export-csv')); return; }
    downloadText('fraudbench-safe-orders.csv', exportSafeCsv($('csv-input').value), 'text/csv;charset=utf-8');
  });
  $('btn-copy-html')?.addEventListener('click', () => navigator.clipboard?.writeText($('card-html-box').value).catch(() => {}));
  $('btn-copy-json')?.addEventListener('click', () => navigator.clipboard?.writeText($('json-box').value).catch(() => {}));
  $('btn-dl-json')?.addEventListener('click', () => downloadText('fraudbench-policy.json', $('json-box').value, 'application/json'));

  $('btn-create-share')?.addEventListener('click', async () => {
    const out = $('share-result');
    if (!account.signedIn) { out.textContent = zh() ? '请先点击右上角登录账号。' : 'Please sign in first to save a 90-day brief.'; return; }
    if (!account.pro) { startCheckout($('btn-create-share')); return; }
    const spec = readSpec();
    const evalRes = evaluateRiskModel(spec);
    const res = await fetch('/api/shares', {
      method: 'POST',
      headers: { Authorization: `Bearer ${getSavedToken()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `${spec.policyName} — Review Brief`,
        teamLabel: 'Risk & Ops Review',
        payload: { autoApproveMax: evalRes.autoApproveMax, manualReviewMax: evalRes.manualReviewMax, annualReserveUsd: evalRes.annualReserveUsd },
      }),
    });
    const data = await res.json().catch(() => null);
    out.textContent = data?.ok ? `${zh() ? '简报链接已生成（90 天有效，可随时撤回）：' : 'Share URL created (90 days, revocable): '}${data.shareUrl}` : (zh() ? '生成失败，请稍后重试。' : 'Unable to create brief right now.');
  });

  account = await fetchAccountState();
  if ($('plan-badge')) {
    $('plan-badge').textContent = account.pro ? (zh() ? 'Pro 已解锁 · 5,000 行' : 'Pro · 5,000 rows') : (zh() ? '免费 · 上限 20 行' : 'Free · 20-row cap');
    $('plan-badge').className = `pill-badge ${account.pro ? 'is-ok' : 'is-warn'}`;
  }
  if (account.signedIn && $('top-login')) $('top-login').textContent = account.user?.email ? account.user.email.split('@')[0] : (zh() ? '已登录' : 'Account');
  renderAll();
});

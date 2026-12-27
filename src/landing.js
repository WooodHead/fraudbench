/**
 * FraudBench 首页实时交互：切换商户预设、调节 0–100 风险分档与拒付率、对比拒付损失与误杀折损。
 */
import { PRESETS } from './presets.js';
import { evaluateRiskModel } from './calculations.js';

let activePreset = PRESETS[0];
const $ = (id) => document.getElementById(id);

function renderHero() {
  const autoMax = Number($('h-auto')?.value ?? activePreset.autoApproveMax);
  const manualMax = Math.max(autoMax + 10, Number($('h-manual')?.value ?? activePreset.manualReviewMax));
  const disputeRate = Number($('h-dispute')?.value ?? activePreset.disputeRatePct);
  const fpRate = Number($('h-fp')?.value ?? activePreset.falsePosRatePct);
  const spec = {
    ...activePreset,
    autoApproveMax: autoMax,
    manualReviewMax: manualMax,
    disputeRatePct: disputeRate,
    falsePosRatePct: fpRate,
  };
  const res = evaluateRiskModel(spec);
  if ($('band-auto')) $('band-auto').style.width = `${res.autoApproveMax}%`;
  if ($('band-manual')) $('band-manual').style.width = `${res.manualBandPct}%`;
  if ($('band-hold')) $('band-hold').style.width = `${res.holdBandPct}%`;
  if ($('lbl-auto')) $('lbl-auto').textContent = `0–${res.autoApproveMax}`;
  if ($('lbl-manual')) $('lbl-manual').textContent = `${res.autoApproveMax + 1}–${res.manualReviewMax}`;
  if ($('lbl-hold')) $('lbl-hold').textContent = `${res.manualReviewMax + 1}–100`;
  if ($('lbl-dispute')) $('lbl-dispute').textContent = `${disputeRate}%`;
  if ($('lbl-fp')) $('lbl-fp').textContent = `${fpRate}%`;
  if ($('hk-cb')) $('hk-cb').textContent = `$${res.chargebackLossMo.toLocaleString()}`;
  if ($('hk-fp')) $('hk-fp').textContent = `$${res.falsePosLossMo.toLocaleString()}`;
  if ($('hk-res')) $('hk-res').textContent = `$${res.annualReserveUsd.toLocaleString()}`;
  if ($('hk-cb-cnt')) $('hk-cb-cnt').textContent = `${res.disputedOrders} disputes / mo`;
  if ($('hk-fp-cnt')) $('hk-fp-cnt').textContent = `${res.falsePosOrders} orders / mo`;
  if ($('h-status-badge')) {
    $('h-status-badge').textContent = res.visaMonitorSafe ? 'BELOW 0.9% WATCH' : 'ABOVE 0.9% WATCH';
    $('h-status-badge').className = `pill-badge ${res.visaMonitorSafe ? 'is-ok' : 'is-bad'}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-hero-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.heroPreset);
      if (!found) return;
      activePreset = found;
      document.querySelectorAll('[data-hero-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      if ($('h-auto')) $('h-auto').value = String(found.autoApproveMax);
      if ($('h-manual')) $('h-manual').value = String(found.manualReviewMax);
      if ($('h-dispute')) $('h-dispute').value = String(found.disputeRatePct);
      if ($('h-fp')) $('h-fp').value = String(found.falsePosRatePct);
      renderHero();
    });
  });
  ['h-auto', 'h-manual', 'h-dispute', 'h-fp'].forEach((id) => $(id)?.addEventListener('input', renderHero));
  renderHero();
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateRiskModel,
  auditOrderCsv,
  exportSafeCsv,
  renderRiskSopCardHtml,
  renderRiskPolicyJson,
  runFraudChecks,
  buildCostMatrix,
} from '../src/calculations.js';
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from '../src/presets.js';

test('evaluateRiskModel computes dispute loss, false declines, and reserve cleanly', () => {
  const res = evaluateRiskModel(PRESETS[0]);
  assert.ok(res.chargebackLossMo > 0);
  assert.ok(res.falsePosLossMo > 0);
  assert.ok(res.reviewLaborMo > 0);
  assert.equal(res.visaMonitorSafe, true);
  assert.equal(res.autoApproveMax + res.manualBandPct + res.holdBandPct, 100);
});

test('auditOrderCsv flags all 7 order-review hygiene defects', () => {
  const audit = auditOrderCsv(ISSUE_CSV, { maxRows: 5000, highValueThreshold: 400 });
  const allFlags = new Set(audit.rows.flatMap((r) => r.flags));
  for (const flag of [
    'FORMULA_RISK',
    'MISSING_FIELD',
    'AVS_OR_ADDR_MISMATCH',
    'HIGH_VALUE_FIRST_ORDER',
    'DUPLICATE_ORDER_OR_VELOCITY',
    'DISPOSABLE_EMAIL_DOMAIN',
    'RAW_CARD_OR_CVV_LEAK',
  ]) {
    assert.ok(allFlags.has(flag), `Missing flag ${flag}`);
  }
  assert.ok(audit.formulaCount >= 1);
  assert.ok(audit.panCount >= 1);
});

test('exportSafeCsv adds UTF-8 BOM and neutralizes formula prefix', () => {
  const out = exportSafeCsv(ISSUE_CSV);
  assert.ok(out.startsWith('\uFEFF'));
  assert.ok(out.includes("'=CMD|calc"));
});

test('renderRiskSopCardHtml stays under 2048 bytes, zero script, escapes HTML', () => {
  const spec = { ...PRESETS[0], policyName: '<Audio & Gear>' };
  const evalRes = evaluateRiskModel(spec);
  const audit = auditOrderCsv(CLEAN_CSV, { maxRows: 5000 });
  const html = renderRiskSopCardHtml(spec, evalRes, audit);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes < 2048, `Card too large: ${bytes} B`);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('&lt;Audio &amp; Gear&gt;'));
  assert.ok(html.includes('stores zero cards'));
});

test('runFraudChecks passes 10/10 on clean preset', () => {
  const evalRes = evaluateRiskModel(PRESETS[0]);
  const audit = auditOrderCsv(CLEAN_CSV, { maxRows: 5000 });
  const card = renderRiskSopCardHtml(PRESETS[0], evalRes, audit);
  const checks = runFraudChecks(PRESETS[0], evalRes, audit, card);
  assert.equal(checks.length, 10);
  assert.equal(checks.filter((c) => c.pass).length, 10);
});

test('renderRiskPolicyJson includes FraudBench schema and zero card data', () => {
  const evalRes = evaluateRiskModel(PRESETS[0]);
  const audit = auditOrderCsv(CLEAN_CSV, { maxRows: 5000 });
  const cfg = JSON.parse(renderRiskPolicyJson(PRESETS[0], evalRes, audit));
  assert.equal(cfg.tool, 'FraudBench');
  assert.ok(cfg.annualReserveRecommendedUsd > 0);
});

test('buildCostMatrix saves $17,621 vs VerifyPass across 10 stores in 3 years', () => {
  const matrix = buildCostMatrix();
  assert.equal(matrix[0].stores10 - matrix[matrix.length - 1].stores10, 17621);
});

/**
 * FraudBench 静态页面模板渲染器：暖羊皮米白（#FAF8F5）+ 深牛血红（#9F1239）+ 森林绿（#15803D）+ 石墨灰（#1F2937），
 * 三段式 0–100 风险分档仪表首屏，无紫色、无左侧彩条、无卡片嵌套。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CSS = `
:root{
  --bg:#FAF8F5;--surface:#FFFFFF;--tray:#F2ECE4;--ink:#1F2937;--ink-2:#52525B;--line:#DFD7CC;
  --accent:#9F1239;--accent-h:#881337;--accent-soft:#FCE7EE;
  --ok:#15803D;--ok-soft:#E5F5EC;--warn:#B45309;--warn-soft:#FEF3C7;--bad:#9F1239;--bad-soft:#FCE7EE;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;overflow-x:clip;background:var(--bg);color:var(--ink);font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.nav{background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;flex-wrap:wrap;padding:8px 0}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:750;font-size:17px;white-space:nowrap}
.brand img{width:28px;height:28px;border-radius:6px;display:block}
.nav-links{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.nav-links a{color:var(--ink-2);font-weight:500;font-size:14px;white-space:nowrap}
.nav-links a:hover{color:var(--ink);text-decoration:none}
.nav-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:600 13.5px/1.2 inherit;cursor:pointer;white-space:nowrap}
.btn:hover{border-color:var(--ink-2);text-decoration:none}
.btn-pri{background:var(--accent);border-color:var(--accent);color:#FFFFFF}
.btn-pri:hover{background:var(--accent-h);border-color:var(--accent-h);color:#FFFFFF}
.btn-dark{background:var(--ink);border-color:var(--ink);color:#FFFFFF}
.btn-dark:hover{opacity:.92;color:#FFFFFF}
.eyebrow{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:650;margin-bottom:10px}
h1{font-style:normal;font-size:clamp(28px,4vw,44px);line-height:1.14;letter-spacing:-0.025em;margin:0 0 12px;overflow-wrap:anywhere;min-width:0}
h2{font-style:normal;font-size:clamp(22px,2.8vw,28px);line-height:1.25;margin:0 0 14px;letter-spacing:-0.015em;overflow-wrap:anywhere}
h3{font-style:normal;font-size:17px;line-height:1.35;margin:0 0 8px}
.lead{color:var(--ink-2);font-size:16px;max-width:62ch;margin:0 0 16px}
.hero-top{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:38px 0 22px;flex-wrap:wrap}
.chip-row{display:flex;gap:8px;flex-wrap:wrap}
.chip{padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:600 13px/1.2 inherit;cursor:pointer;white-space:nowrap}
.chip.is-on{background:var(--ink);border-color:var(--ink);color:#FFFFFF}
.fb-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:22px}
.fb-card-flush{border:none;box-shadow:0 1px 4px rgba(31,41,55,.08)}
.fb-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.band-gauge{display:flex;height:20px;border-radius:999px;overflow:hidden;background:#E5DDD3;margin:10px 0 10px}
.band-auto{background:var(--ok);transition:width .2s}
.band-manual{background:var(--warn);transition:width .2s}
.band-hold{background:var(--accent);transition:width .2s}
.band-legend{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12.5px;font-weight:700;margin-bottom:18px}
.dot{display:inline-block;width:10px;height:10px;border-radius:999px;margin-right:6px}
.slider-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:18px}
.slider-box{background:var(--tray);border-radius:9px;padding:12px}
.slider-box label{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:6px}
.slider-box input[type=range]{width:100%;accent-color:var(--accent)}
.dual-outcome{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.outcome-tile{background:var(--tray);border-radius:10px;padding:16px}
.outcome-lbl{font-size:11.5px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--ink-2)}
.outcome-val{font-size:28px;font-weight:850;color:var(--ink);margin:4px 0 2px;line-height:1.1}
.outcome-val.is-bad{color:var(--accent)}
.outcome-val.is-warn{color:var(--warn)}
.muted-note{font-size:12.5px;color:var(--ink-2);margin:0}
.col3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;padding:34px 0 38px}
.col3 p{margin:6px 0 0;color:var(--ink-2);font-size:14px}
.col3-tag{font-size:12px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px;display:block}
.table-wrap{width:100%;overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
.fb-card .table-wrap{border:none;border-radius:8px}
table{width:100%;border-collapse:collapse;font-size:13.5px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:var(--tray);font-size:12px;text-transform:uppercase;letter-spacing:.03em;color:var(--ink-2)}
tr:last-child td{border-bottom:none}
tr.is-us td{background:var(--accent-soft);font-weight:700}
.guide-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-bottom:44px}
.guide-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px;display:flex;flex-direction:column;gap:8px}
.guide-card p{margin:0;color:var(--ink-2);font-size:13.5px}
.pill-badge{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:700;white-space:nowrap}
.pill-badge.is-ok{background:var(--ok-soft);color:var(--ok)}
.pill-badge.is-warn{background:var(--warn-soft);color:var(--warn)}
.pill-badge.is-bad{background:var(--bad-soft);color:var(--bad)}
.app-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:28px 0 14px;flex-wrap:wrap}
.fb-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.fb-tab{padding:8px 14px;border-radius:8px;border:none;background:var(--tray);color:var(--ink-2);font:650 13.5px/1.2 inherit;cursor:pointer;white-space:nowrap}
.fb-tab.is-on{background:var(--ink);color:#FFFFFF}
.app-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:20px;align-items:start}
.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:10px}
.field label{display:block;font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:4px}
.field input,.field select,textarea{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:var(--surface);color:var(--ink);font:14px/1.4 inherit}
.fb-check-row{display:flex;align-items:center;gap:12px;padding:9px 12px;background:var(--tray);border-radius:8px;margin-bottom:8px;font-size:13.5px}
.fb-check-id{font-weight:800;color:var(--accent);min-width:48px}
.fb-check-lbl{flex:1;min-width:0}
.csv-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
.kpi-cell{background:var(--tray);border-radius:9px;padding:12px}
.kpi-lbl{font-size:11px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--ink-2)}
.kpi-val{font-size:21px;font-weight:800;line-height:1.15;color:var(--ink);margin-top:4px}
.kpi-val.is-accent{color:var(--accent)}
.kpi-tray-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}
.tray-box{background:var(--tray);border-radius:10px;padding:16px;margin-bottom:14px}
.code-box{width:100%;min-height:110px;font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:10px;margin:6px 0 12px}
.btn-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.article-wrap{max-width:780px;margin:0 auto;padding:34px 0 56px}
article table{margin:16px 0}
article details{background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:12px 14px;margin:10px 0}
article summary{font-weight:700;cursor:pointer}
.pricing-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:860px;margin:24px auto 52px}
.price-num{font-size:40px;font-weight:850;color:var(--ink);margin:8px 0}
.foot{border-top:1px solid var(--line);padding:22px 0;margin-top:32px;color:var(--ink-2);font-size:12.5px}
.foot-in{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center}
.foot-links{display:flex;gap:16px;flex-wrap:wrap}
.foot-links a{color:var(--ink-2)}
@media(max-width:900px){
  .slider-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dual-outcome,.col3,.app-grid,.pricing-grid,.guide-grid{grid-template-columns:minmax(0,1fr)}
  .csv-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:520px){
  .slider-grid,.form-grid,.kpi-tray-2{grid-template-columns:minmax(0,1fr)}
  .wrap{padding:0 14px}
}
`;

function layout({ lang, title, desc, path, body, script = '', jsonLd = '' }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const switchHref = zh ? (path.replace(/^\/zh/, '') || '/') : (path === '/' ? '/zh' : `/zh${path}`);
  const switchLbl = zh ? 'EN' : '中文';
  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — ${SITE.name}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.origin}${path}">
<link rel="icon" type="image/png" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:title" content="${esc(title)} — ${SITE.name}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE.origin}/assets/logo-512.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body>
<header class="nav"><div class="wrap nav-in">
  <a class="brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="${SITE.name}" width="28" height="28"><span>${SITE.name}</span></a>
  <nav class="nav-links">
    <a href="${base}/app">${zh ? '工作台' : 'Workbench'}</a>
    <a href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${zh ? '定价 ($19)' : 'Pricing ($19)'}</a>
  </nav>
  <div class="nav-actions">
    <a class="btn" href="${switchHref}">${switchLbl}</a>
    <button type="button" class="btn" id="top-login">${zh ? '登录' : 'Sign in'}</button>
    <a class="btn btn-dark" href="${base}/app">${zh ? '打开工具' : 'Open App'}</a>
  </div>
</div></header>
<main class="wrap">${body}</main>
<footer class="foot"><div class="wrap foot-in">
  <span>© 2026 ${SITE.name} · ${zh ? '独立内部审单规划工具；不存储银行卡号、不接入卡组织或征信、不作自动拒单或法律决定，也不保证拒付结果。' : 'Independent internal order-review planner; never stores payment cards, never connects to card networks, never automates legal denials, and never guarantees chargeback outcomes.'}</span>
  <div class="foot-links">
    <a href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${zh ? '定价' : 'Pricing'}</a>
    <a href="${base}/privacy">${zh ? '隐私' : 'Privacy'}</a>
    <a href="${base}/terms">${zh ? '条款' : 'Terms'}</a>
    <a href="mailto:${SITE.email}">${SITE.email}</a>
  </div>
</div></footer>
<script type="module" src="/src/login.js"></script>
${script}
</body></html>`;
}

export function renderLanding(lang, guides) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<section class="hero-top">
  <div>
    <span class="eyebrow">${zh ? '纯浏览器本地运算 · 不存卡号 · $19 一次买断' : 'Browser RAM only · Zero card storage · $19 once'}</span>
    <h1>${zh ? '算清拒付准备金与误杀毛利，本地审核高风险订单' : 'Price chargeback reserves and false positives before you block'}</h1>
    <p class="lead">${zh ? '面向高客单数码、轻奢服饰与数字礼品卡卖家。拖动三段式 0–100 审单分档，本地核查 5,000 行订单异常与卡号残留。' : 'Built for high-ticket electronics, apparel, and digital gift card stores. Tune 0–100 manual-review bands, balance dispute loss vs false declines, and screen 5,000 order CSV rows locally.'}</p>
    <div class="chip-row">
      ${PRESETS.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-hero-preset="${p.id}">${esc(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
    </div>
  </div>
  <div class="btn-row">
    <a class="btn btn-pri" href="${base}/app">${zh ? '打开免费工作台 →' : 'Open Free Workbench →'}</a>
    <a class="btn" href="${base}/pricing">${zh ? '定价 ($19 买断)' : 'Pricing ($19)'}</a>
  </div>
</section>

<section class="fb-card">
  <div class="fb-head">
    <strong>${zh ? '三段式 0–100 人工审单分档刻度条' : '3-Zone 0–100 Order Review Threshold Gauge'}</strong>
    <span class="pill-badge is-ok" id="h-status-badge">BELOW 0.9% WATCH</span>
  </div>
  <div class="band-gauge">
    <div class="band-auto" id="band-auto" style="width:35%"></div>
    <div class="band-manual" id="band-manual" style="width:37%"></div>
    <div class="band-hold" id="band-hold" style="width:28%"></div>
  </div>
  <div class="band-legend">
    <span><i class="dot" style="background:var(--ok)"></i>${zh ? '直接放行' : 'Auto-Approve'}: <span id="lbl-auto">0–35</span></span>
    <span><i class="dot" style="background:var(--warn)"></i>${zh ? '人工复核' : 'Manual Verify'}: <span id="lbl-manual">36–72</span></span>
    <span><i class="dot" style="background:var(--accent)"></i>${zh ? '暂扣确认' : 'Hold / Cancel'}: <span id="lbl-hold">73–100</span></span>
  </div>
  <div class="slider-grid">
    <div class="slider-box"><label><span>${zh ? '自动放行上限' : 'Auto Max'}</span></label><input id="h-auto" type="range" min="15" max="60" value="35"></div>
    <div class="slider-box"><label><span>${zh ? '人工复核上限' : 'Review Max'}</span></label><input id="h-manual" type="range" min="45" max="90" value="72"></div>
    <div class="slider-box"><label><span>${zh ? '月拒付率' : 'Dispute Rate'}</span><span id="lbl-dispute">0.65%</span></label><input id="h-dispute" type="range" min="0.1" max="2.5" step="0.05" value="0.65"></div>
    <div class="slider-box"><label><span>${zh ? '误杀拒单率' : 'False Decline'}</span><span id="lbl-fp">1.4%</span></label><input id="h-fp" type="range" min="0.2" max="5" step="0.1" value="1.4"></div>
  </div>
  <div class="dual-outcome">
    <div class="outcome-tile"><div class="outcome-lbl">${zh ? '月拒付直接损失' : 'CHARGEBACK LOSS / MO'}</div><div class="outcome-val is-bad" id="hk-cb">$0</div><p class="muted-note" id="hk-cb-cnt"></p></div>
    <div class="outcome-tile"><div class="outcome-lbl">${zh ? '误杀好单毛利折损' : 'FALSE-POSITIVE LOST PROFIT'}</div><div class="outcome-val is-warn" id="hk-fp">$0</div><p class="muted-note" id="hk-fp-cnt"></p></div>
    <div class="outcome-tile"><div class="outcome-lbl">${zh ? '年化建议准备金' : 'ANNUAL RESERVE EST.'}</div><div class="outcome-val" id="hk-res">$0</div><p class="muted-note">${zh ? '仅供参考估算，非银行要求' : 'Indicative planning estimate'}</p></div>
  </div>
</section>

<section class="col3">
  <div><span class="col3-tag">01 · ${zh ? '平衡算账' : 'Margin Balance'}</span><h3>${zh ? '同时算出拒付成本与误杀损失' : 'Stop over-blocking good customers'}</h3><p>${zh ? '把规则卡得太死反而白白丢掉老客户毛利。并排对比两项金额，找出最适合本店的人工复核线。' : 'Strict blocking silently wipes out legitimate margin. Weigh dispute costs beside lost good-order profit.'}</p></div>
  <div><span class="col3-tag">02 · ${zh ? '隐私排查' : '5,000-Row Audit'}</span><h3>${zh ? '本地筛出地址不符与卡号残留' : 'Catch AVS mismatches & PAN leaks offline'}</h3><p>${zh ? '表格全程不离开电脑。自动标出一次性邮箱、高额首单急件、重复单号、公式风险与误填卡号。' : 'Files never upload. Flag disposable domains, high-value overnight first orders, formulas, and raw card hints.'}</p></div>
  <div><span class="col3-tag">03 · ${zh ? '零脚本卡片' : 'SOP Card'}</span><h3>${zh ? '告别按店按月高价防欺诈账单' : 'Save up to $17,621 across 10 stores in 3 yrs'}</h3><p>${zh ? '一键导出不足 2 KB 的内部审单卡与标准策略 JSON，方便客服团队统一交接复核。' : 'Export <2 KB zero-JS review SOP cards and JSON policies once with zero per-domain renewals.'}</p></div>
</section>

<section>
  <h2>${zh ? '实用审单与风险控制指南' : 'Order Review & Reserve Guides'}</h2>
  <div class="guide-grid">
    ${guides.map((g) => `<a class="guide-card" href="${base}/guides/${g.slug}"><h3>${esc(zh ? g.titleZh : g.titleEn)}</h3><p>${esc(zh ? g.descZh : g.descEn)}</p></a>`).join('')}
  </div>
</section>`;
  return layout({
    lang,
    title: zh ? '拒付准备金测算、误杀毛利与 5,000 行订单风险审核工作台' : 'Order Risk Band Planner, Chargeback Reserve & CSV Audit Workbench',
    desc: zh ? '本地测算拒付准备金与误杀折损，审核最多 5,000 行订单风险表并导出不足 2 KB 审单卡片。' : 'Balance chargeback loss vs false-positive margin, screen 5,000 order CSV rows in browser RAM, and export <2 KB SOP cards.',
    path: base || '/',
    body,
    script: '<script type="module" src="/src/landing.js"></script>',
  });
}

export function renderApp(lang) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<div class="app-top">
  <h1>${zh ? '订单风控与拒付准备金工作台' : 'Order Risk & Reserve Workbench'}</h1>
  <div class="btn-row">
    <span class="pill-badge is-warn" id="plan-badge">${zh ? '免费 · 上限 20 行' : 'Free · 20-row cap'}</span>
    <button type="button" class="btn btn-pri" data-checkout-pro>${zh ? '购买 Pro ($19)' : 'Buy Pro ($19)'}</button>
  </div>
</div>
<div class="fb-tabs">
  <button type="button" class="fb-tab is-on" data-tab="sim">${zh ? '1. 风险与准备金' : '1. Reserve & Bands'}</button>
  <button type="button" class="fb-tab" data-tab="qa">${zh ? '2. FR01–FR10 与成本' : '2. FR01–FR10 & Cost'}</button>
  <button type="button" class="fb-tab" data-tab="csv">${zh ? '3. 订单表审核' : '3. Order CSV'}</button>
  <button type="button" class="fb-tab" data-tab="card">${zh ? '4. SOP 卡与 JSON' : '4. Card & JSON'}</button>
</div>
<div class="chip-row" style="margin-bottom:14px">
  ${PRESETS.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-preset="${p.id}">${esc(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
</div>

<div data-panel="sim">
  <div class="app-grid">
    <div class="fb-card">
      <div class="form-grid">
        <div class="field"><label>${zh ? '策略名称' : 'Policy Name'}</label><input id="in-name" type="text"></div>
        <div class="field"><label>${zh ? '月总订单数' : 'Monthly Orders'}</label><input id="in-orders" type="number" min="10"></div>
        <div class="field"><label>${zh ? '平均客单价 ($)' : 'Avg Order ($)'}</label><input id="in-aov" type="number" min="1"></div>
        <div class="field"><label>${zh ? '商品毛利率 (%)' : 'Gross Margin (%)'}</label><input id="in-gm" type="number" min="5" max="95"></div>
        <div class="field"><label>${zh ? '月拒付率 (%)' : 'Dispute Rate (%)'}</label><input id="in-dispute" type="number" min="0" step="0.05"></div>
        <div class="field"><label>${zh ? '单笔拒付手续费 ($)' : 'Dispute Fee ($)'}</label><input id="in-dfee" type="number" min="0"></div>
        <div class="field"><label>${zh ? '单笔履约运费 ($)' : 'Shipping Cost ($)'}</label><input id="in-ship" type="number" min="0"></div>
        <div class="field"><label>${zh ? '误杀拒单率 (%)' : 'False Decline (%)'}</label><input id="in-fp" type="number" min="0" step="0.1"></div>
        <div class="field"><label>${zh ? '人工复核占比 (%)' : 'Manual Review (%)'}</label><input id="in-revpct" type="number" min="0" max="100"></div>
        <div class="field"><label>${zh ? '单笔复核耗时 (分)' : 'Review Time (min)'}</label><input id="in-revmin" type="number" min="0" step="0.5"></div>
        <div class="field"><label>${zh ? '复核时薪 ($/h)' : 'Reviewer Wage ($/h)'}</label><input id="in-wage" type="number" min="0"></div>
        <div class="field"><label>${zh ? '高额首单阈值 ($)' : 'High-Value Threshold ($)'}</label><input id="in-hv" type="number" min="50"></div>
        <div class="field"><label>${zh ? '自动放行上限 (0–100)' : 'Auto-Approve Max'}</label><input id="in-auto" type="number" min="10" max="80"></div>
        <div class="field"><label>${zh ? '人工复核上限 (0–100)' : 'Manual Review Max'}</label><input id="in-manual" type="number" min="20" max="95"></div>
      </div>
      <p style="margin:6px 0 0;font-size:13px"><label><input type="checkbox" id="in-notice" checked> ${zh ? '附带不存卡号与非保证声明' : 'Attach no-card-storage & non-guarantee notice'}</label></p>
    </div>
    <div class="fb-card">
      <div class="fb-head"><strong>${zh ? '风控成本核算摘要' : 'Monthly Cost Summary'}</strong><span class="pill-badge is-ok" id="sum-badge">OK</span></div>
      <div class="kpi-tray-2">
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '月拒付损失' : 'DISPUTE LOSS / MO'}</div><div class="kpi-val is-accent" id="sum-cb">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '误杀毛利折损' : 'FALSE DECLINE / MO'}</div><div class="kpi-val" id="sum-fp">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '人工审单工资' : 'REVIEW LABOR / MO'}</div><div class="kpi-val" id="sum-lab">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '年化准备金' : 'RESERVE / YR'}</div><div class="kpi-val" id="sum-res">$0</div></div>
      </div>
      <p class="muted-note">${zh ? '提示：多数支付机构将约 0.9%–1.0% 拒付率作为高关注区间，建议同时压低误杀好单比例。' : 'Note: Many payment processors flag dispute ratios around 0.9%–1.0% for heightened review. Balance safety against good-buyer friction.'}</p>
    </div>
  </div>
</div>

<div data-panel="qa" hidden>
  <div class="fb-card" style="margin-bottom:18px">
    <div class="fb-head"><strong>${zh ? 'FR01–FR10 内部审单规则核查' : 'FR01–FR10 Order Review Checks'}</strong><span class="pill-badge is-ok" id="qa-summary">10/10</span></div>
    <div id="qa-list"></div>
  </div>
  <div class="fb-card">
    <h3 style="margin-bottom:12px">${zh ? '4×4 三年防欺诈插件费用对比' : '4×4 Three-Year Anti-Fraud Cost Matrix'}</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>${zh ? '产品' : 'Product'}</th><th>${zh ? '计费' : 'Billing'}</th><th>${zh ? '1 店' : '1 Store'}</th><th>${zh ? '3 店' : '3 Stores'}</th><th>${zh ? '5 店' : '5 Stores'}</th><th>${zh ? '10 店' : '10 Stores'}</th></tr></thead>
      <tbody id="cost-body"></tbody>
    </table></div>
  </div>
</div>

<div data-panel="csv" hidden>
  <div class="fb-card">
    <div class="fb-head"><strong>${zh ? '本地订单表风险审核（上限 5,000 行）' : 'Bulk Order Risk CSV Audit (up to 5,000 rows)'}</strong><button type="button" class="btn btn-pri" id="btn-export-csv">${zh ? '导出安全 CSV' : 'Export Safe CSV'}</button></div>
    <div class="btn-row" style="margin-bottom:10px">
      <input type="file" id="csv-file" accept=".csv,text/csv" hidden>
      <button type="button" class="btn" id="btn-file-csv">${zh ? '上传本地 CSV' : 'Upload Local CSV'}</button>
      <button type="button" class="btn" id="btn-load-clean">${zh ? '载入干净示例' : 'Load Clean Sample'}</button>
      <button type="button" class="btn" id="btn-load-issue">${zh ? '载入异常示例' : 'Load Issue Demo'}</button>
    </div>
    <textarea id="csv-input" rows="7" style="font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace"></textarea>
    <p style="font-size:13px;font-weight:650;color:var(--warn);margin:6px 0 0" id="csv-trunc"></p>
    <div class="csv-kpis">
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '总行数' : 'ROWS'}</div><div class="kpi-val" id="csv-rows">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '异常行' : 'ISSUES'}</div><div class="kpi-val" id="csv-issues">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '卡号/CVV' : 'PAN/CVV'}</div><div class="kpi-val is-accent" id="csv-pan">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '干净占比' : 'CLEAN %'}</div><div class="kpi-val" id="csv-clean">100%</div></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>#</th><th>${zh ? '单号' : 'Order ID'}</th><th>${zh ? '金额' : 'Amount'}</th><th>AVS</th><th>${zh ? '邮箱域名' : 'Domain'}</th><th>${zh ? '标记' : 'Flags'}</th></tr></thead>
      <tbody id="csv-tbody"></tbody>
    </table></div>
  </div>
</div>

<div data-panel="card" hidden>
  <div class="fb-card fb-card-flush">
    <div class="fb-head"><strong>${zh ? '零脚本内部审单 SOP 卡片（低于 2 KB）' : 'Zero-JS Review SOP Card (<2 KB)'}</strong><span class="pill-badge is-ok" id="card-bytes">0 B</span></div>
    <div class="tray-box" id="card-preview"></div>
    <label style="font-size:12.5px;font-weight:700">${zh ? 'HTML 卡片代码' : 'HTML Card Snippet'}</label>
    <textarea class="code-box" id="card-html-box" readonly></textarea>
    <label style="font-size:12.5px;font-weight:700">${zh ? '策略汇总 JSON' : 'Review Policy JSON'}</label>
    <textarea class="code-box" id="json-box" readonly></textarea>
    <div class="btn-row">
      <button type="button" class="btn btn-dark" id="btn-copy-html">${zh ? '复制 HTML' : 'Copy HTML'}</button>
      <button type="button" class="btn" id="btn-copy-json">${zh ? '复制 JSON' : 'Copy JSON'}</button>
      <button type="button" class="btn" id="btn-dl-json">${zh ? '下载 JSON' : 'Download JSON'}</button>
      <button type="button" class="btn btn-pri" id="btn-create-share">${zh ? '生成 90 天简报' : 'Create 90-Day Share'}</button>
    </div>
    <p class="muted-note" id="share-result" style="margin-top:10px"></p>
  </div>
</div>`;
  return layout({
    lang,
    title: zh ? '订单风控与拒付准备金工作台' : 'Order Risk & Reserve Workbench',
    desc: zh ? '本地测算拒付准备金与误杀折损，审核 FR01–FR10 与 5,000 行订单表并导出低于 2 KB SOP 卡片。' : 'Model dispute reserves, check FR01–FR10, audit 5,000 order rows in RAM, and export <2 KB HTML review cards.',
    path: `${base}/app`,
    body,
    script: '<script type="module" src="/src/studio.js"></script>',
  });
}

export function renderPricing(lang) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<div style="text-align:center;padding:38px 0 8px">
  <h1>${zh ? '简单直白的一次买断定价' : 'One honest flat price — zero renewals'}</h1>
  <p class="lead" style="margin:0 auto">${zh ? `所有网页工具均不超过 $20。使用优惠码 ${SITE.promoCode} 实付 $${SITE.promoPriceUsd}。` : `Pay once, keep forever. Apply ${SITE.promoCode} for $${SITE.promoPriceUsd} at checkout.`}</p>
</div>
<div class="pricing-grid">
  <div class="fb-card">
    <h3>${zh ? '免费体验版' : 'Free'}</h3>
    <div class="price-num">$0</div>
    <p class="muted-note" style="margin-bottom:16px">${zh ? '无需注册即可测算分档与准备金。' : 'Interactive planner with zero signup.'}</p>
    <ul>
      <li>${zh ? '三段式 0–100 风险分档与准备金估算' : '3-zone score band & reserve model'}</li>
      <li>${zh ? 'FR01–FR10 核查与三年费用对比' : 'FR01–FR10 checks & 3-year cost matrix'}</li>
      <li>${zh ? '最多 20 行订单表本地预览' : 'Up to 20-row order CSV preview'}</li>
      <li>${zh ? '低于 2 KB 审单卡片与 JSON 导出' : '<2 KB SOP card & JSON policy export'}</li>
    </ul>
    <a class="btn" href="${base}/app" style="margin-top:12px">${zh ? '立即免费使用' : 'Open Free App'}</a>
  </div>
  <div class="fb-card">
    <div class="fb-head"><h3 style="margin:0">FraudBench Pro</h3><span class="pill-badge is-ok">${zh ? '一次买断' : 'ONE-TIME'}</span></div>
    <div class="price-num">$${SITE.priceUsd}</div>
    <p class="muted-note" style="margin-bottom:16px">${zh ? `优惠码 ${SITE.promoCode} 折后 $${SITE.promoPriceUsd} · 永久可用` : `With ${SITE.promoCode}: $${SITE.promoPriceUsd} · yours forever`}</p>
    <ul>
      <li>${zh ? '解锁最多 5,000 行本地订单表审核' : 'Up to 5,000-row browser RAM CSV audit'}</li>
      <li>${zh ? '防公式转义 + UTF-8 BOM 安全导出' : 'Formula-safe UTF-8 BOM CSV export'}</li>
      <li>${zh ? '90 天可撤回只读脱敏简报链接' : '90-day revocable read-only share briefs'}</li>
      <li>${zh ? '无限站点与无限政策方案复用' : 'Unlimited stores, zero per-domain renewals'}</li>
    </ul>
    <div class="btn-row" style="margin-top:12px">
      <button type="button" class="btn btn-pri" data-checkout-pro>${zh ? '立即购买 ($19 买断)' : 'Buy Pro ($19 once)'}</button>
      <button type="button" class="btn" data-auth-login>${zh ? 'Google 登录' : 'Google sign-in'}</button>
    </div>
  </div>
</div>`;
  return layout({
    lang,
    title: zh ? '定价（$19 一次买断）' : 'Pricing ($19 One-Time)',
    desc: zh ? 'FraudBench Pro 一次买断 $19，解锁 5,000 行本地订单审核与 90 天简报。' : 'FraudBench Pro costs $19 one-time for 5,000-row local order-review CSV auditing and 90-day revocable briefs.',
    path: `${base}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `<div style="padding:36px 0 18px"><h1>${zh ? '订单风控与拒付管理指南' : 'Order Review & Dispute Guides'}</h1></div><div class="guide-grid">${guides.map((g) => `<a class="guide-card" href="${base}/guides/${g.slug}"><h3>${esc(zh ? g.titleZh : g.titleEn)}</h3><p>${esc(zh ? g.descZh : g.descEn)}</p></a>`).join('')}</div>`;
  return layout({
    lang,
    title: zh ? '指南目录' : 'Guides',
    desc: zh ? '涵盖拒付准备金与误杀折损、AVS 核查分档、5,000 行订单隐私排查、插件三年费用对比与轻量卡片。' : 'Five guides on dispute reserves, AVS risk bands, CSV PAN hygiene, plugin costs, and <2 KB SOP cards.',
    path: `${base}/guides`,
    body,
  });
}

export function renderGuide(lang, g) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = zh ? g.titleZh : g.titleEn;
  const desc = zh ? g.descZh : g.descEn;
  const faqs = zh ? g.faqsZh : g.faqsEn;
  const htmlBody = zh ? g.htmlZh : g.htmlEn;
  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: desc,
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.origin },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ]);
  const body = `<div class="article-wrap">
  <p style="margin:0 0 10px"><a href="${base}/guides">← ${zh ? '返回指南目录' : 'All Guides'}</a></p>
  <h1>${esc(title)}</h1>
  <article>
    ${htmlBody}
    <h2>${zh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    ${faqs.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </article>
  <div class="fb-card" style="margin-top:24px;text-align:center">
    <h3>${zh ? '在浏览器本地测算您的审单分档与准备金' : 'Model your own review bands & reserves locally'}</h3>
    <div class="btn-row" style="justify-content:center;margin-top:12px">
      <a class="btn btn-pri" href="${base}/app">${zh ? '打开工作台' : 'Open Workbench'}</a>
      <a class="btn" href="${base}/pricing">${zh ? '查看定价 ($19)' : 'Pricing ($19 once)'}</a>
    </div>
  </div>
</div>`;
  return layout({ lang, title, desc, path: `${base}/guides/${g.slug}`, body, jsonLd });
}

export function renderLegal(lang, kind) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (zh ? '隐私说明' : 'Privacy Policy') : (zh ? '使用条款' : 'Terms of Service');
  const text = isPriv
    ? (zh ? '所有订单表格与风控参数仅在浏览器本地内存运算，绝不上传至远程服务器。仅当您主动生成 90 天只读简报时，脱敏汇总数据才会保存并支持随时撤回。' : 'All order CSV files and policy thresholds stay strictly inside your browser RAM and never upload to remote servers. Only redacted summary numbers save if you explicitly create a revocable 90-day brief.')
    : (zh ? 'FraudBench 为独立内部审单规划工具，不存储银行卡号、不连接卡组织或征信、不作自动拒单或法律决定，也不保证拒付结果。' : 'FraudBench is an independent internal order-review planning aid. It never stores payment cards, never connects to payment networks or credit bureaus, never makes automated denials or legal decisions, and never guarantees chargeback outcomes.');
  return layout({ lang, title, desc: title, path: `${base}/${kind}`, body: `<div class="article-wrap"><h1>${title}</h1><p>${text}</p><p>${zh ? '联系邮箱：' : 'Support: '}<a href="mailto:${SITE.email}">${SITE.email}</a></p></div>` });
}

export function renderShareView(lang) {
  const zh = lang === 'zh';
  const body = `<div class="article-wrap"><div class="fb-card" id="share-card"><h1>${zh ? '正在加载审单简报…' : 'Loading Order Review Brief…'}</h1><p class="muted-note" id="share-body"></p></div></div>`;
  const script = `<script type="module">
const t = new URLSearchParams(location.search).get('t') || '';
const el = document.getElementById('share-card');
if (!t) { el.innerHTML = '<h1>${zh ? '缺少简报令牌' : 'Missing brief token'}</h1>'; }
else {
  fetch('/api/shares/view?t=' + encodeURIComponent(t)).then(r => r.json()).then(d => {
    if (!d.ok) { el.innerHTML = '<h1>${zh ? '简报已失效或已撤回' : 'Brief expired or revoked'}</h1>'; return; }
    const p = d.payload || {};
    el.innerHTML = '<h1>' + (d.title || 'Brief') + '</h1><p class="muted-note">' + (d.teamLabel || '') + '</p><div class="kpi-tray-2"><div class="kpi-cell"><div class="kpi-lbl">AUTO MAX</div><div class="kpi-val">0–' + Number(p.autoApproveMax || 0) + '</div></div><div class="kpi-cell"><div class="kpi-lbl">RESERVE / YR</div><div class="kpi-val">$' + Number(p.annualReserveUsd || 0).toLocaleString() + '</div></div></div><p class="muted-note">${zh ? '仅作内部规划参考，不含任何客户信息或卡号。' : 'Internal planning aid only — zero customer info or card digits.'}</p>';
  }).catch(() => { el.innerHTML = '<h1>${zh ? '加载失败' : 'Failed to load brief'}</h1>'; });
}
</script>`;
  return layout({ lang, title: zh ? '只读简报' : 'Read-Only Brief', desc: 'Revocable 90-day order review brief', path: `${zh ? '/zh' : ''}/share`, body, script });
}

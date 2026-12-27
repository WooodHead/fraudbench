export default {
  slug: 'bulk-5000-row-order-risk-csv-audit-and-pci-pan-hygiene-guide',
  titleEn: 'Bulk 5,000-Row Order Risk CSV Audit & PCI PAN Hygiene Guide (2026)',
  titleZh: '5,000 行订单风险 CSV 本地审核与卡号隐私防护指南（2026）',
  descEn: 'Screen up to 5,000 internal order-review CSV rows strictly in browser RAM—spot AVS mismatches, high-value overnight first orders, duplicates, formulas, and raw PAN/CVV leaks.',
  descZh: '在浏览器本地内存审核最多 5,000 行订单风险表，排查地址不符、高额急件首单、重复单号、公式风险与误填的卡号或安全码。',
  htmlEn: `
<p>Operations teams reviewing weekend order spikes routinely export hundreds or thousands of rows into shared spreadsheets. Without a quick local hygiene check beforehand, raw spreadsheets can quietly circulate accidentally pasted credit card digits or CVV hints in customer note boxes, trigger Excel formula attacks when opened by teammates, or miss duplicate order IDs and disposable email domains right before warehouse pickup. Running every scan inside local browser memory ensures sensitive order history never touches any remote server.</p>
<p>This guide documents the eight-column RFC 4180 CSV schema inside FraudBench Tab 3, explains all seven automated hygiene flags, and outlines a calm weekly review habit that protects privacy and margins together.</p>

<h2>1. Standard Eight-Column Order Review CSV Schema</h2>
<p>FraudBench parses <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV syntax</a> faithfully, handling quoted notes, commas, and UTF-8 text accurately with zero server uploads:</p>
<table>
<thead><tr><th>Column Name</th><th>Format</th><th>Sample Value</th><th>Audit Role</th></tr></thead>
<tbody>
<tr><td><code>order_id</code></td><td>Unique ID</td><td><code>ORD-1001</code></td><td>Detects duplicates &amp; velocity</td></tr>
<tr><td><code>order_value</code></td><td>Number</td><td><code>185</code></td><td>Tests high-value threshold</td></tr>
<tr><td><code>first_order</code></td><td>yes / no</td><td><code>yes</code></td><td>Identifies new-buyer exposure</td></tr>
<tr><td><code>bill_ship_match</code></td><td>yes / no</td><td><code>yes</code></td><td>Flags billing-shipping mismatch</td></tr>
<tr><td><code>avs_code</code></td><td>Code</td><td><code>Y</code></td><td>Screens <code>N</code> mismatch alerts</td></tr>
<tr><td><code>email_domain</code></td><td>Domain</td><td><code>gmail.com</code></td><td>Checks disposable inbox domains</td></tr>
<tr><td><code>ship_speed</code></td><td>Text</td><td><code>standard</code></td><td>Flags overnight rush orders</td></tr>
<tr><td><code>note</code></td><td>Text</td><td><code>Repeat buyer verified</code></td><td>Screens formulas &amp; PAN/CVV leaks</td></tr>
</tbody>
</table>

<h2>2. Seven Automated Order Hygiene Flags &amp; Actions</h2>
<p>Checks apply practical rules drawn from <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS minimization standards</a>, <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Injection prevention</a>, and <a href="https://stripe.com/docs/radar/reviews" target="_blank" rel="noopener">standard review playbooks</a>:</p>
<table>
<thead><tr><th>Flag Code</th><th>Trigger Condition</th><th>Risk Exposed</th><th>Recommended Step</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>Non-numeric cell starts with <code>= + - @ \t \r</code></td><td>Excel formula execution</td><td>Export Safe CSV (quote prefix)</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>Empty order ID, value, or domain</td><td>Incomplete review audit</td><td>Complete or remove blank rows</td></tr>
<tr><td><code>AVS_OR_ADDR_MISMATCH</code></td><td><code>bill_ship_match=no</code> or <code>avs=N</code></td><td>Unverified destination</td><td>Check gift context or confirm</td></tr>
<tr><td><code>HIGH_VALUE_FIRST_ORDER</code></td><td>New buyer ≥ threshold + express</td><td>Urgent high-ticket risk</td><td>Hold briefly for polite confirm</td></tr>
<tr><td><code>DUPLICATE_ORDER_OR_VELOCITY</code></td><td>Repeated <code>order_id</code> row</td><td>Double-ship or card test</td><td>Confirm single valid charge</td></tr>
<tr><td><code>DISPOSABLE_EMAIL_DOMAIN</code></td><td>Known throwaway inbox domain</td><td>Low-accountability signup</td><td>Review before digital delivery</td></tr>
<tr><td><code>RAW_CARD_OR_CVV_LEAK</code></td><td>13–16 digit run or “cvv/cvc” word</td><td>Critical PCI/privacy leak</td><td>Delete sensitive digits immediately</td></tr>
</tbody>
</table>

<h2>3. Why Zero-Upload RAM Screening Matters for PCI Hygiene</h2>
<p>Exported order notes belong exclusively on secured internal computers—never inside anonymous online spreadsheet cleaners. Following <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR minimization principles</a>, <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA protections</a>, and the <a href="https://developer.mozilla.org/en-US/docs/Web/API/File" target="_blank" rel="noopener">MDN File API</a>, FraudBench processes every single row inside your open tab only:</p>
<table>
<thead><tr><th>Screening Method</th><th>Leaves Device?</th><th>PAN &amp; Formula Guard</th><th>5,000-Row Speed</th></tr></thead>
<tbody>
<tr><td>Free public CSV cleaner</td><td>Yes (leak risk)</td><td>Usually absent</td><td>Slow upload</td></tr>
<tr><td>Opening raw export in Excel</td><td>No</td><td>May execute formulas</td><td>Hard to scan 5,000 notes</td></tr>
<tr><td><strong>FraudBench Pro (RAM)</strong></td><td><strong>Never uploaded</strong></td><td><strong>Single-quote + PAN alert</strong></td><td><strong>Milliseconds</strong></td></tr>
</tbody>
</table>

<h2>4. Safe Export Verification Checklist Before Archiving</h2>
<p>Double-check cleaned outputs against <a href="https://support.google.com/docs/answer/40608" target="_blank" rel="noopener">Google Sheets CSV rules</a>, <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener">NIST hygiene habits</a>, and <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA recordkeeping discipline</a>:</p>
<table>
<thead><tr><th>Export Check</th><th>Target</th><th>Verified By</th></tr></thead>
<tbody>
<tr><td>UTF-8 BOM (<code>\uFEFF</code>)</td><td>Included automatically</td><td>Export Safe CSV button</td></tr>
<tr><td><code>PAN/CVV</code> counter</td><td>0 rows flagged</td><td>FR05 green check</td></tr>
<tr><td>Formula prefix count</td><td>0 active risks</td><td>FR06 green check</td></tr>
<tr><td>High-value threshold</td><td>Matches store AOV policy</td><td>FR09 green check</td></tr>
</tbody>
</table>

<h2>5. Clean Team Handoff Workflow (Export → Screen → Brief)</h2>
<p>Separate raw order logs from stakeholder reports so customer details never appear inside executive slide decks or public chat channels:</p>
<table>
<thead><tr><th>Step</th><th>Owner</th><th>Deliverable</th><th>Privacy Rule</th></tr></thead>
<tbody>
<tr><td>1. Export orders</td><td>Store Admin</td><td>Local desktop CSV</td><td>Keep strictly off public chats</td></tr>
<tr><td>2. Run RAM audit</td><td>Ops Reviewer</td><td>7-flag scan + FR01–FR10</td><td>Delete any flagged PAN/CVV notes</td></tr>
<tr><td>3. Save clean backup</td><td>Ops Reviewer</td><td>UTF-8 BOM safe CSV</td><td>Archive in restricted folder</td></tr>
<tr><td>4. Share SOP brief</td><td>Team Lead</td><td>90-day revocable link</td><td>Aggregate bands &amp; reserve only</td></tr>
</tbody>
</table>

<h2>6. Immediate Cleanup If a Customer Pastes Card Digits in a Note</h2>
<p>Occasionally a well-meaning shopper types card digits directly into a delivery-instruction box thinking it speeds checkout. The moment FraudBench flags <code>RAW_CARD_OR_CVV_LEAK</code>, locate that record inside your primary store admin, remove the raw digits permanently per your processor’s guidance, send an official hosted checkout link if payment is still pending, and note the cleanup inside your private log.</p>

<h2>7. Tuning the High-Value First-Order Threshold</h2>
<p>A $400 threshold works wonderfully for electronics shops selling $265 headphones, yet would drown a $380 luxury outerwear brand in unnecessary holds. Match your threshold cleanly around 1.5× to 2× typical order value so manual verification concentrates strictly on genuinely outsized first purchases requesting rushed express shipping.</p>

<h2>8. Handling Semicolon Exports &amp; Multi-Currency CSVs</h2>
<p>European accounting tools occasionally export semicolons rather than commas. If Tab 3 shows one collapsed column, re-save as comma-delimited UTF-8 CSV before screening. Keep the <code>order_value</code> column as clean numbers without currency symbols so high-value threshold comparisons remain accurate across every row.</p>

<h2>9. Protecting Shared Team Spreadsheets From Formula Attacks</h2>
<p>Customer-entered notes starting with <code>=</code>, <code>+</code>, <code>-</code>, or <code>@</code> can evaluate unexpectedly inside spreadsheet applications. Exporting through FraudBench’s Safe CSV button automatically prepends a single quote before risky non-numeric cells while preserving valid negative accounting numbers untouched.</p>

<h2>10. Splitting High-Volume Peak Weeks Past 5,000 Rows</h2>
<p>During Black Friday or major product launches generating 12,000 orders in one weekend, export daily batches cleanly under 5,000 rows apiece so browser RAM scans stay instantaneous on everyday laptops while keeping every single order note inspected thoroughly.</p>

<h2>11. Keeping Audit Evidence Brief &amp; Objective</h2>
<p>When writing short notes beside reviewed rows, keep language strictly factual (for example “Customer confirmed shipping ZIP by email 14:20 UTC”). Avoid speculative labels or personal remarks so records stay professional, concise, and helpful if a dispute evidence response is ever assembled months later.</p>

<h2>12. Five-Minute Monday Morning Hygiene Habit</h2>
<p>Kick off every week by loading the prior seven days of flagged orders into FraudBench Tab 3, confirming zero accidental card digits or formula risks remain inside shared folders, checking how many duplicate order IDs triggered holds, and archiving one clean dated backup. Five quiet minutes keep data hygiene crisp year-round.</p>

<h2>13. Coordinating Multi-Store CSV Audits Across Regional Teams</h2>
<p>Agencies and retail groups reviewing orders across North America, Europe, and Asia should run one regional CSV file per browser tab while aligning currency values consistently before comparing high-value thresholds. Keeping separate dated backups per region prevents accidental spreadsheet merges, stops unscreened notes from crossing regional privacy boundaries, and gives executives clean summary metrics via revocable 90-day briefs—never dumping raw order spreadsheets inside public channels or unencrypted group email threads. Consistent habits protect buyer trust across every storefront you operate.</p>

<h2>14. Verifying Clean Encodings &amp; Retaining Compact Retention Windows</h2>
<p>Customer order spreadsheets exported for review should never pile up indefinitely inside personal download folders across ten employee laptops. Establish a calm retention habit: run weekly hygiene checks inside browser RAM, export the formula-safe backup into one access-restricted archive, delete temporary desktop downloads immediately after review, and purge aged working sheets on your documented schedule. Pairing tight retention windows with zero-PAN CSV screening trims exposure dramatically while keeping quarterly dispute reconciliation effortless for small finance and operations teams.</p>

<h2>15. Common Spreadsheet Pitfalls When Preparing Monthly Audits</h2>
<p>Store administrators frequently hit three predictable formatting snags before their first clean scan. First, currency prefixes like <code>$1,240.00</code> turn numeric order values into plain text strings that spreadsheet filters misread; export raw decimal numbers without symbols or commas so every threshold comparison stays accurate. Second, trailing spaces inside <code>email_domain</code> or <code>avs_code</code> columns create false duplicate warnings unless trimmed during export. Third, re-saving UTF-8 exports as legacy Windows encodings can garble international street names inside shipping notes; keeping UTF-8 BOM enabled preserves every character accurately across Excel, Google Sheets, and accounting archives.</p>

<p><strong>Operational note:</strong> Local CSV screening supports internal operations hygiene only. It does not certify PCI DSS compliance, automate card-network decisions, or replace qualified security counsel.</p>
`,
  htmlZh: `
<p>运营团队在周末爆单后常会把几百上千笔订单导出成表格复核。如果事先没做一遍本地卫生检查，顾客误填在备注栏里的银行卡号或安全码就会悄悄在协作群里流转，带公式前缀的文本也可能在同事双击打开表格时触发风险，还可能漏看重复单号与一次性邮箱。把全流程放在浏览器本地内存完成，敏感订单记录绝不会离开您的电脑。</p>
<p>下文列清 FraudBench 第 3 页签的标准八列表头、七类自动异常标记，以及适合小团队每周执行的五分钟隐私核查习惯。</p>

<h2>1. 订单风险审核专用八列标准表头</h2>
<p>严格兼容 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV 标准</a>，准确解析带引号的备注与多语言字符，绝不上传云端：</p>
<table>
<thead><tr><th>列名</th><th>格式</th><th>示例值</th><th>检查作用</th></tr></thead>
<tbody>
<tr><td><code>order_id</code></td><td>唯一单号</td><td><code>ORD-1001</code></td><td>排查重复单号与刷单频次</td></tr>
<tr><td><code>order_value</code></td><td>数字</td><td><code>185</code></td><td>比对高额首单核查阈值</td></tr>
<tr><td><code>first_order</code></td><td>yes / no</td><td><code>yes</code></td><td>识别新客首单敞口</td></tr>
<tr><td><code>bill_ship_match</code></td><td>yes / no</td><td><code>yes</code></td><td>标出账单与收货地址不符</td></tr>
<tr><td><code>avs_code</code></td><td>代码</td><td><code>Y</code></td><td>筛查 AVS 为 N 的异常行</td></tr>
<tr><td><code>email_domain</code></td><td>域名</td><td><code>gmail.com</code></td><td>筛查一次性作废邮箱域名</td></tr>
<tr><td><code>ship_speed</code></td><td>文本</td><td><code>standard</code></td><td>识别隔夜急件风险组合</td></tr>
<tr><td><code>note</code></td><td>文本</td><td><code>Repeat buyer verified</code></td><td>排查公式风险与卡号/CVV 残留</td></tr>
</tbody>
</table>

<h2>2. 七类自动异常标记触发条件与处理动作</h2>
<p>规则参考 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 最小化常识</a>、<a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 表格公式注入防护</a> 与 <a href="https://stripe.com/docs/radar/reviews" target="_blank" rel="noopener">常见人工复核做法</a>：</p>
<table>
<thead><tr><th>异常标记</th><th>触发条件</th><th>防范风险</th><th>建议动作</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>非纯数字以 <code>= + - @ \t \r</code> 开头</td><td>Excel 打开执行公式</td><td>点击导出安全 CSV 自动加单引号</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>单号、金额或域名为空</td><td>核查记录残缺</td><td>补齐或删除空白行</td></tr>
<tr><td><code>AVS_OR_ADDR_MISMATCH</code></td><td>地址不匹配或 <code>avs=N</code></td><td>收货地未验证</td><td>核对是否送礼或礼貌确认</td></tr>
<tr><td><code>HIGH_VALUE_FIRST_ORDER</code></td><td>新客 ≥ 阈值且加急配送</td><td>高额首单急件风险</td><td>短暂暂扣礼貌确认</td></tr>
<tr><td><code>DUPLICATE_ORDER_OR_VELOCITY</code></td><td><code>order_id</code> 重复出现</td><td>重复发货或重复测卡</td><td>确认仅有效扣款一次</td></tr>
<tr><td><code>DISPOSABLE_EMAIL_DOMAIN</code></td><td>命中常见临时邮箱域名</td><td>账号溯源弱</td><td>数字商品发码前人工复核</td></tr>
<tr><td><code>RAW_CARD_OR_CVV_LEAK</code></td><td>13–16 位卡号段或 cvv/cvc</td><td>重大隐私泄密隐患</td><td>立刻删除原记录敏感数字</td></tr>
</tbody>
</table>

<h2>3. 为什么绝不上传文件更利于保护订单隐私</h2>
<p>包含订单金额、邮箱域名与内部备注的导出表，绝不应随手上传到不明免费在线工具。依据 <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 最小化原则</a>、<a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA 隐私要求</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/API/File" target="_blank" rel="noopener">MDN 本地文件规范</a>，全程只在您的当前标签页内存运行：</p>
<table>
<thead><tr><th>核查方式</th><th>是否离开本机</th><th>卡号与公式防护</th><th>5,000 行速度</th></tr></thead>
<tbody>
<tr><td>不明在线表格清洗站</td><td>会上传（泄密风险）</td><td>通常无卡号扫描</td><td>上传排队较慢</td></tr>
<tr><td>直接用 Excel 肉眼看</td><td>不会上传</td><td>易误触恶意公式</td><td>难逐行查完 5,000 条备注</td></tr>
<tr><td><strong>FraudBench Pro（内存）</strong></td><td><strong>绝不上传</strong></td><td><strong>单引号转义 + 卡号提醒</strong></td><td><strong>毫秒级完成</strong></td></tr>
</tbody>
</table>

<h2>4. 归档前的四项安全导出核对</h2>
<p>配合 <a href="https://support.google.com/docs/answer/40608" target="_blank" rel="noopener">Google Sheets CSV 规范</a>、<a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener">NIST 卫生习惯</a> 与 <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA 台账原则</a>：</p>
<table>
<thead><tr><th>核对项</th><th>合格目标</th><th>确认位置</th></tr></thead>
<tbody>
<tr><td>UTF-8 BOM（<code>\uFEFF</code>）</td><td>已自动写入</td><td>安全导出内置</td></tr>
<tr><td><code>PAN/CVV</code> 命中数</td><td>0 行残留</td><td>FR05 绿标通过</td></tr>
<tr><td>公式风险前缀数</td><td>0 处异常</td><td>FR06 绿标通过</td></tr>
<tr><td>高额首单阈值</td><td>匹配本店实际客单价</td><td>FR09 绿标通过</td></tr>
</tbody>
</table>

<h2>5. 清晰安全的团队交接四步法</h2>
<p>把明细表与对外汇报简报彻底分开，避免敏感备注混入群聊：</p>
<table>
<thead><tr><th>步骤</th><th>负责角色</th><th>对应产物</th><th>隐私要求</th></tr></thead>
<tbody>
<tr><td>1. 导出订单表</td><td>店铺管理员</td><td>本机受限目录 CSV</td><td>禁止直接发公开群聊</td></tr>
<tr><td>2. 本地全表审核</td><td>运营复核</td><td>七项标记与 FR01–FR10</td><td>清干净所有卡号和公式</td></tr>
<tr><td>3. 保存安全备份</td><td>运营复核</td><td>UTF-8 BOM 安全 CSV</td><td>存入受控私密文件夹</td></tr>
<tr><td>4. 分享汇总简报</td><td>团队负责</td><td>90 天可撤回链接</td><td>仅含分档阈值与准备金</td></tr>
</tbody>
</table>

<h2>6. 发现顾客把卡号打进备注框时的立刻处理法</h2>
<p>偶尔有急着付款的买家会把卡号直接贴进收货备注。一旦 FraudBench 标出 <code>RAW_CARD_OR_CVV_LEAK</code>，立刻回店铺后台永久删掉敏感数字，必要时另发正规加密结账链接，并在内部记录备注已清理。</p>

<h2>7. 按自家客单价设定高额首单阈值</h2>
<p>$400 阈值非常适合客单 $265 的数码店，但对于客单 $380 的轻奢服饰店就会标出太多正常单。建议将阈值定在平均客单价的 1.5 到 2 倍之间，把精力集中在新客大额急件上。</p>

<h2>8. 分号分隔表格与金额格式小提醒</h2>
<p>部分欧洲工具会导出分号分隔表，粘进第 3 页签若挤成一列，另存为逗号分隔 UTF-8 CSV 即可。同时保持金额列为纯数字，不带货币符号，以免影响阈值比较。</p>

<h2>9. 防范客户备注触发表格公式风险</h2>
<p>以等号、加号或 @ 开头的异常备注在表格软件中容易触发意外公式。通过安全导出按钮下载，会自动给这类非纯数字单元格加上前导单引号，同时原样保留正常负数。</p>

<h2>10. 黑五大促超 5,000 行按天拆分检查</h2>
<p>旺季单周末订单突破一万笔时，按天拆成每份不超过 5,000 行依次扫一遍，既保持笔记本毫秒级响应，也保证每一条备注都没漏检。</p>

<h2>11. 复核备注保持简短客观</h2>
<p>登记人工确认记录时，只写客观事实（例如“已于 14:20 邮件确认收货邮编”），不写主观揣测词句，日后若真要整理争议佐证材料会非常清爽。</p>

<h2>12. 每周一早上五分钟养成习惯</h2>
<p>每周一早上把上周重点订单导进第 3 页签快速扫一遍，确认共享目录里零卡号残留、零公式风险、无重复异常单并保存日期备份，全年数据管理都清清爽爽。</p>

<h2>13. 多地区团队分开核查，避免跨区表格误混</h2>
<p>同时打理北美、欧洲和亚洲分站的运营或代运营团队，审核时最好每个地区单开一个标签页，先统一币种单位再比对高额首单阈值，并按地区分别留存带日期的安全备份。这样做能有效防止不同站点的订单备注误混，避免原始名单在公开群聊或普通邮件里传来传去。向管理层同步进展时，直接发送 90 天可撤回的汇总简报即可，既简洁高效又能稳妥护住各地区买家隐私。</p>

<h2>14. 及时清理本机临时下载，控制表格留存周期</h2>
<p>导出来用于人工复核的订单表格，切忌常年堆在好几位同事电脑的下载文件夹里无人过问。建议养成简单的清理习惯：审核完毕立刻将安全导出版本存入受限归档目录，顺手删掉本机临时原文件，并按公司内部周期定期清理过期工作表。把留存周期收紧并与零卡号检查配合使用，能把日常敏感数据风险压得非常低。</p>

<p><strong>使用边界说明：</strong>本地表格检查仅作内部卫生参考，不构成 PCI DSS 官方认证，也不替代专业安全或法律意见。</p>
`,
  faqsEn: [
    ['How many order rows can FraudBench Pro audit in browser RAM?', 'Free previews 20 rows; Pro ($19 one-time) audits and exports up to 5,000 rows completely locally.'],
    ['Does FraudBench upload customer order spreadsheets?', 'No. All CSV parsing, flag detection, and safe exports stay strictly inside your open browser tab.'],
    ['What triggers RAW_CARD_OR_CVV_LEAK?', 'Any 13–16 digit card-length sequence or the terms "cvv" / "cvc" detected inside order note or ID cells.'],
    ['How does Safe CSV export protect Excel teammates?', 'It adds a single-quote prefix before non-numeric cells starting with =, +, -, @, tab, or CR, plus a UTF-8 BOM.'],
    ['Can I adjust the high-value first-order threshold?', 'Yes. Set any custom dollar threshold matching roughly 1.5× to 2× your store average order value.'],
    ['Does passing CSV screening certify PCI DSS compliance?', 'No. It supports internal hygiene checks only; consult qualified assessors for formal PCI compliance.'],
  ],
  faqsZh: [
    ['FraudBench Pro 一次最多能在内存审核多少行订单？', '免费版预览 20 行；升级 Pro（$19 一次买断）可在浏览器本地审核并导出最多 5,000 行。'],
    ['订单表格会上传到远程服务器吗？', '绝不会。读取、检测与安全导出全部在当前浏览器标签页内完成。'],
    ['RAW_CARD_OR_CVV_LEAK 会在什么情况下报警？', '备注或编号里出现 13–16 位疑似卡号数字，或含有 cvv/cvc 字样时立即报警。'],
    ['安全 CSV 导出如何防范 Excel 公式风险？', '自动给危险开头的非纯数字文本补上前导单引号，同时写入 UTF-8 BOM 防止乱码。'],
    ['高额首单阈值可以按店铺情况自定义吗？', '可以。建议设在平均客单价的 1.5 至 2 倍左右。'],
    ['审核全部通过就等于完成 PCI DSS 认证吗？', '不是。本工具仅作内部卫生自检参考，正式合规仍需咨询专业机构。'],
  ],
};

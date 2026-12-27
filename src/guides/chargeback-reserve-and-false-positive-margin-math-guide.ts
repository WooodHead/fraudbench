export default {
  slug: 'chargeback-reserve-and-false-positive-margin-math-guide',
  titleEn: 'Chargeback Reserve & False-Positive Margin Math Guide for Online Stores (2026)',
  titleZh: '电商拒付准备金与误杀好单毛利核算指南（2026）',
  descEn: 'Calculate true monthly dispute losses alongside lost profit from over-aggressive order declines, track the 0.9% watch threshold, and size sensible annual reserves.',
  descZh: '同时算清每月拒付直接损失与误杀正常客户丢掉的毛利，留意 0.9% 关注阈值，并合理规划年度准备金。',
  htmlEn: `
<p>Setting order-review filters strictly to zero disputes sounds smart in a boardroom—until customer support starts fielding angry emails from real gift buyers whose high-ticket anniversary orders were canceled automatically. Over-blocking real shoppers silently erases far more net profit than the occasional chargeback on many apparel, specialty audio, and home-goods stores. Reviewing <a href="https://usa.visa.com/dam/VCOM/global/support-legal/documents/visa-dispute-monitoring-programs.pdf" target="_blank" rel="noopener">Visa dispute monitoring benchmarks</a> alongside <a href="https://stripe.com/docs/disputes" target="_blank" rel="noopener">Stripe dispute fee mechanics</a> helps independent merchants balance safety and revenue calmly using transparent arithmetic.</p>
<p>This guide breaks down exact chargeback-loss formulas, contrasts false-positive lost profit side by side, models manual-review wage budgets, and keeps every order assumption strictly inside local browser RAM with zero card data or network connections.</p>

<h2>1. True Cost of a Single Chargeback Dispute</h2>
<p>A lost dispute rarely stops at the sticker price shown on the invoice. Merchants lose merchandise cost, outbound shipping already paid to the carrier, and a non-refundable processor dispute fee regardless of outcome (<a href="https://www.mastercard.com/global/en/business/overview/safety-and-security/chargeback-guide.html" target="_blank" rel="noopener">Mastercard dispute guide</a> and <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA cash-flow basics</a>):</p>
<table>
<thead><tr><th>Cost Component</th><th>Formula Term</th><th>High-Ticket Electronics ($265 AOV)</th></tr></thead>
<tbody>
<tr><td>Merchandise COGS</td><td>AOV × (1 − Gross Margin %)</td><td>$265 × 58% = $153.70</td></tr>
<tr><td>Dispute Admin Fee</td><td>Processor fixed fee per claim</td><td>$15.00</td></tr>
<tr><td>Outbound Shipping</td><td>Non-refundable carrier label</td><td>$18.00</td></tr>
<tr><td><strong>True Loss / Dispute</strong></td><td><strong>COGS + Fee + Shipping</strong></td><td><strong>$186.70 real cash hit</strong></td></tr>
</tbody>
</table>

<h2>2. Side-by-Side: Dispute Loss vs False-Positive Lost Profit</h2>
<p>Every legitimate customer mistakenly declined costs you the entire gross margin you would have earned—plus future repeat orders that walk away to a competitor (<a href="https://baymard.com/research/checkout-usability" target="_blank" rel="noopener">Baymard checkout friction studies</a> and <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC fairness guidance</a>):</p>
<table>
<thead><tr><th>Monthly Metric</th><th>Definition</th><th>Electronics Preset (1,400 Orders)</th></tr></thead>
<tbody>
<tr><td>Disputed Orders</td><td>1,400 × 0.65% dispute rate</td><td>9.1 disputes / mo</td></tr>
<tr><td>Monthly Dispute Loss</td><td>9.1 × $186.70</td><td>$1,699 / mo</td></tr>
<tr><td>False-Positive Declines</td><td>1,400 × 1.4% false decline</td><td>19.6 lost good orders / mo</td></tr>
<tr><td>False-Positive Lost Profit</td><td>19.6 × $265 × 42% margin</td><td>$2,181 / mo lost margin</td></tr>
<tr><td>Manual Review Wages</td><td>1,400 × 8% × (4/60) × $24/h</td><td>$179 / mo staff time</td></tr>
</tbody>
</table>
<p>Look closely at those numbers: at a 1.4% false-decline rate, this store loses <strong>$482 more per month</strong> turning away real buyers ($2,181) than it loses from actual disputes ($1,699). Balancing both sides simultaneously reveals immediately why a calm middle manual-verify band outperforms blunt auto-cancel rules.</p>

<h2>3. Monitoring Card-Network Watch Thresholds Calmly</h2>
<p>Major payment processors monitor dispute ratios closely to keep merchant accounts healthy. Keeping monthly disputes comfortably beneath 0.9% leaves breathing room during seasonal peaks (<a href="https://stripe.com/docs/disputes/monitoring-programs" target="_blank" rel="noopener">processor monitoring thresholds</a> and <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS basics</a>):</p>
<table>
<thead><tr><th>Dispute Ratio Band</th><th>Typical Status</th><th>Recommended Internal Habit</th></tr></thead>
<tbody>
<tr><td>Under 0.50%</td><td>Healthy cushion</td><td>Focus on trimming false declines</td></tr>
<tr><td>0.50% – 0.89%</td><td>Normal watch</td><td>Audit high-value overnight first orders</td></tr>
<tr><td>0.90% – 1.00%+</td><td>Heightened scrutiny</td><td>Verify descriptor clarity &amp; delivery proof</td></tr>
<tr><td>Sustained 1.5%+</td><td>Reserve / review risk</td><td>Pause high-risk SKU promos &amp; review SOP</td></tr>
</tbody>
</table>

<h2>4. Three Merchant Risk Profiles &amp; Reserve Buffers</h2>
<p>Digital gift cards carry near-instant fraud resale demand, while custom furniture or local bakery pickups carry lower unauthorized-card rates (<a href="https://woocommerce.com/products/woocommerce-anti-fraud/" target="_blank" rel="noopener">WooCommerce Anti-Fraud listings</a> and <a href="https://apps.shopify.com/fraudlabs-pro-fraud-prevention" target="_blank" rel="noopener">FraudLabs Pro profiles</a>):</p>
<table>
<thead><tr><th>Store Category</th><th>Typical AOV</th><th>Common Dispute Range</th><th>Manual Review Focus</th><th>Illustrative Reserve / yr</th></tr></thead>
<tbody>
<tr><td>High-ticket electronics</td><td>$200 – $600</td><td>0.4% – 0.8%</td><td>Overnight + mismatched ZIP</td><td>~$20,000 planning buffer</td></tr>
<tr><td>Luxury apparel</td><td>$250 – $750</td><td>0.3% – 0.6%</td><td>New buyer multi-unit sizing</td><td>~$12,000 planning buffer</td></tr>
<tr><td>Digital gift cards</td><td>$50 – $150</td><td>0.8% – 1.5%</td><td>Disposable email + velocity</td><td>~$24,000+ planning buffer</td></tr>
<tr><td>Local pickup bakery</td><td>$35 – $90</td><td>0.1% – 0.3%</td><td>Friendly billing reminders</td><td>Minimal buffer</td></tr>
</tbody>
</table>

<h2>5. Five Low-Friction Ways to Cut Disputes Without Canceling Real Sales</h2>
<p>Verify simple operational fixes before tightening automated blocks (<a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener">NIST hygiene practices</a>, <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR consent discipline</a>, and <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA transparency</a>):</p>
<table>
<thead><tr><th>Operational Fix</th><th>Friction Added</th><th>Why It Cuts Disputes</th></tr></thead>
<tbody>
<tr><td>Clear bank statement descriptor</td><td>Zero</td><td>Stops “I do not recognize this charge”</td></tr>
<tr><td>Signed courier for $400+ orders</td><td>Minimal</td><td>Strong delivery evidence for claims</td></tr>
<tr><td>Friendly email confirm before ship</td><td>Low</td><td>Catches typos &amp; hesitant buyers early</td></tr>
<tr><td>Easy visible refund button</td><td>Zero</td><td>Converts angry claims to calm refunds</td></tr>
<tr><td>Weekly Tab 3 CSV hygiene check</td><td>5 min / week</td><td>Spots duplicate IDs &amp; bad domains</td></tr>
</tbody>
</table>

<h2>6. Friendly Fraud vs True Unauthorized Orders</h2>
<p>Not every dispute comes from a stolen card. Many claims represent “friendly fraud”—where a real cardholder forgot a recurring bill, disliked shipping delays, or let a household member order without realizing it. Improving shipping alerts, plain-English billing descriptors, and responsive support reduces those avoidable claims immediately without hurting legitimate conversion rates at checkout.</p>

<h2>7. Sizing Manual Review Labor Sensibly</h2>
<p>Manual review only works when scoped cleanly to genuinely ambiguous orders inside the middle band (for example scores 36–72). Checking 8% of monthly orders at 4 minutes apiece costs roughly $179 per month at $24/hour—far cheaper than blanket-canceling 2% of good buyers. Always track average review minutes once a quarter so staff focus attention where dollar exposure justifies the effort.</p>

<h2>8. Keeping Evidence Logs Clean &amp; Free of Card Numbers</h2>
<p>Dispute evidence packets should contain order timestamps, carrier tracking confirmation, signed delivery receipts, IP/shipping consistency notes, and prior email confirmations—never raw sixteen-digit card numbers or CVV codes. Screening internal review spreadsheets inside FraudBench Tab 3 catches accidental card digits or security codes right away before files circulate inside shared folders.</p>

<h2>9. Holiday Peak Reserve Planning</h2>
<p>Fourth-quarter gift spikes double both legitimate volume and urgent overnight requests from genuine first-time buyers buying presents shipped straight to family addresses. Temporarily widening manual verification capacity during November and December protects gift revenue without letting billing-shipping mismatches slip straight into unverified express dispatch.</p>

<h2>10. Reviewing Policy Numbers Every Quarter</h2>
<p>Whenever average order value, carrier shipping fees, or dispute administration charges shift, reopen FraudBench Tab 1 and adjust those three inputs directly. Five minutes of quarterly calibration keeps reserve estimates honest, prevents silent false-positive erosion, and gives founders clear figures when discussing cash-flow planning with finance leads.</p>

<h2>11. Worked Sensitivity Comparison: Tight vs Balanced Thresholds</h2>
<p>Compare two policies for the same 1,400-order electronics shop: an aggressive policy dropping disputes to 0.35% ($915 dispute loss) while pushing false declines up to 3.2% ($4,986 lost margin) burns $5,901 combined each month. A balanced policy keeping disputes at 0.65% ($1,699) and false declines at 1.4% ($2,181) plus $179 review wages totals $4,059 combined—leaving roughly $1,842 more net profit in the business every single month ($22,104 annually) while staying comfortably below the 0.9% watch threshold.</p>

<h2>12. Clear Planning Boundary &amp; Human-Decision Rule</h2>
<p>Every calculation inside FraudBench serves strictly as an internal planning aid for store owners and operations reviewers. No static spreadsheet or score band replaces judgment by a trained human teammate or the official rules of your payment processor. Keep every customer outreach polite, document decisions neutrally inside private records, and never treat an estimated score as a legal determination.</p>

<h2>13. Quarterly Dispute-Evidence Packet Hygiene</h2>
<p>When an issuer asks for evidence supporting a contested charge, clear concise records outperform bulky screenshots every time. Store timestamps, carrier delivery scans, prior confirmation emails, and clear product descriptions inside a restricted internal folder—never raw payment card digits or security codes. Reviewing one representative dispute response packet each quarter ensures support teammates capture essential facts quickly while keeping checkout dispute rates calm and steady across seasonal launches.</p>

<h2>14. Explaining Reserve Planning Calmly to Finance &amp; Ops Leads</h2>
<p>Founders reviewing quarterly cash forecasts often ask why revenue totals appear higher than usable bank balance during peak launches. Presenting a calm single-page summary separating expected dispute fees, false-positive margin risk, and manual-review labor turns vague fraud anxiety into measurable monthly budgets—letting finance set aside modest cash buffers responsibly without choking marketing spend or freezing legitimate high-value repeat orders across healthy storefronts.</p>

<p><strong>Operational note:</strong> FraudBench is an independent internal order-review planning tool. It never stores payment cards, never connects to payment networks or credit bureaus, never makes automated denial or legal decisions, and never guarantees chargeback prevention.</p>
`,
  htmlZh: `
<p>不少老板在讨论防欺诈规则时，总想把门槛调到“最好零拒付”；结果客服很快就开始收到真实老客户愤怒的邮件——只因为纪念日买台高价耳机寄给家人，就被系统直接自动取消了。在数码、轻奢服饰和家居独立站上，盲目拒掉正常买家所丢掉的毛利，往往比真实拒付本身还要高得多。对照 <a href="https://usa.visa.com/dam/VCOM/global/support-legal/documents/visa-dispute-monitoring-programs.pdf" target="_blank" rel="noopener">Visa 争议关注指标</a> 与 <a href="https://stripe.com/docs/disputes" target="_blank" rel="noopener">Stripe 拒付费用说明</a>，用数字同时算清两端账目，才能找到真正划算的平衡点。</p>
<p>下文拆解单笔拒付的真实开销、并排对比误杀好单丢掉的毛利、估算人工审单工资成本，且所有测算全程留在浏览器本地内存，不接触任何真实银行卡号。</p>

<h2>1. 一笔拒付订单的真实损失到底有多少</h2>
<p>输掉一笔拒付，损失的绝不只是商品标价——通常包含货品成本、已经付给快递的运费，以及无论输赢大多都要扣除的固定处理手续费（参考 <a href="https://www.mastercard.com/global/en/business/overview/safety-and-security/chargeback-guide.html" target="_blank" rel="noopener">Mastercard 争议指南</a> 与 <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA 现金流原则</a>）：</p>
<table>
<thead><tr><th>损失项</th><th>公式说明</th><th>高客单数码店（客单 $265）</th></tr></thead>
<tbody>
<tr><td>货品进货成本</td><td>客单价 × (1 − 毛利率)</td><td>$265 × 58% = $153.70</td></tr>
<tr><td>拒付处理手续费</td><td>支付平台单笔固定费</td><td>$15.00</td></tr>
<tr><td>已发出的运费</td><td>承运商不可退运费</td><td>$18.00</td></tr>
<tr><td><strong>单笔真实亏掉</strong></td><td><strong>成本 + 手续费 + 运费</strong></td><td><strong>实亏 $186.70</strong></td></tr>
</tbody>
</table>

<h2>2. 并排算账：月拒付损失 vs 误杀正常订单毛利</h2>
<p>每误拒一笔原本正常的订单，您就白白丢掉了这单原本能赚的全部毛利，还可能永远失去一位回头客（参考 <a href="https://baymard.com/research/checkout-usability" target="_blank" rel="noopener">Baymard 结账体验研究</a> 与 <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC 公平告知指引</a>）：</p>
<table>
<thead><tr><th>月度指标</th><th>计算方式</th><th>数码店预设（1,400 单/月）</th></tr></thead>
<tbody>
<tr><td>月拒付单数</td><td>1,400 × 0.65%</td><td>约 9.1 单 / 月</td></tr>
<tr><td>月拒付直接损失</td><td>9.1 × $186.70</td><td>$1,699 / 月</td></tr>
<tr><td>误杀好单数量</td><td>1,400 × 1.4%</td><td>约 19.6 单 / 月</td></tr>
<tr><td>误杀丢掉的毛利</td><td>19.6 × $265 × 42%</td><td>$2,181 / 月</td></tr>
<tr><td>人工复核工资</td><td>1,400 × 8% × (4/60) × $24</td><td>$179 / 月</td></tr>
</tbody>
</table>
<p>单看数字一目了然：当误杀率达到 1.4% 时，这家店每月因为拒掉好客户丢掉的毛利（$2,181）居然比真正拒付损失（$1,699）还多出 <strong>$482</strong>。这也解释了为什么设置温和的“人工复核缓冲带”远比一刀切自动取消更赚钱。</p>

<h2>3. 平稳控制拒付率，远离 0.9% 关注区间</h2>
<p>主流收款平台都会重点关注商户的月度拒付比例。把比例稳稳压在 0.9% 以下，大促旺季才留得出充足余量（参考 <a href="https://stripe.com/docs/disputes/monitoring-programs" target="_blank" rel="noopener">平台监控阈值说明</a> 与 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 常识</a>）：</p>
<table>
<thead><tr><th>拒付率区间</th><th>常见状态</th><th>建议内部做法</th></tr></thead>
<tbody>
<tr><td>低于 0.50%</td><td>空间充裕</td><td>重点检查是否误杀过多正常单</td></tr>
<tr><td>0.50% – 0.89%</td><td>正常关注</td><td>复核高额首单与次日达异常</td></tr>
<tr><td>0.90% – 1.00%+</td><td>高度关注</td><td>立刻优化账单名称并补齐签收证据</td></tr>
<tr><td>长期 1.5%+</td><td>冻结 / 保证金风险</td><td>暂停高风险活动并重写审单规则</td></tr>
</tbody>
</table>

<h2>4. 三类常见商户的审单重点与年度准备金参考</h2>
<p>数字礼品卡容易被即时转卖，而定制或自提商品风险低很多（对照 <a href="https://woocommerce.com/products/woocommerce-anti-fraud/" target="_blank" rel="noopener">WooCommerce Anti-Fraud</a> 与 <a href="https://apps.shopify.com/fraudlabs-pro-fraud-prevention" target="_blank" rel="noopener">FraudLabs Pro</a> 常见商户）：</p>
<table>
<thead><tr><th>商户类型</th><th>常见客单价</th><th>常见拒付范围</th><th>人工重点关注</th><th>年度准备金参考</th></tr></thead>
<tbody>
<tr><td>高客单数码电器</td><td>$200 – $600</td><td>0.4% – 0.8%</td><td>急件 + 邮编地址不符</td><td>约 $20,000 缓冲</td></tr>
<tr><td>轻奢服饰鞋履</td><td>$250 – $750</td><td>0.3% – 0.6%</td><td>新客多件异常尺码</td><td>约 $12,000 缓冲</td></tr>
<tr><td>数字礼品卡</td><td>$50 – $150</td><td>0.8% – 1.5%</td><td>一次性邮箱与重复下单</td><td>约 $24,000+ 缓冲</td></tr>
<tr><td>社区自提烘焙</td><td>$35 – $90</td><td>0.1% – 0.3%</td><td>账单提醒清晰友好</td><td>少量缓冲即可</td></tr>
</tbody>
</table>

<h2>5. 不误杀好客户也能压低争议的五个实用做法</h2>
<p>在收紧规则拒单之前，先把下面五件零副作用的事做好（参考 <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener">NIST 卫生习惯</a>、<a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 隐私原则</a> 与 <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA 要求</a>）：</p>
<table>
<thead><tr><th>改进动作</th><th>增加摩擦</th><th>为什么能降拒付</th></tr></thead>
<tbody>
<tr><td>写清楚银行账单商户名称</td><td>零</td><td>杜绝买家因“认不出扣款”申诉</td></tr>
<tr><td>$400 以上订单启用签收</td><td>极低</td><td>申诉时有扎实签收凭证</td></tr>
<tr><td>高额首单发货前礼貌发确认邮件</td><td>较低</td><td>提前排除误填与异常急单</td></tr>
<tr><td>让售后退款入口清晰好找</td><td>零</td><td>把怒气拒付转成平和退款</td></tr>
<tr><td>每周第 3 页签审一遍订单表</td><td>5 分钟/周</td><td>早发现重复单与异常邮箱</td></tr>
</tbody>
</table>

<h2>6. 区分“误解型争议”与真正的盗刷</h2>
<p>不少拒付其实不是盗刷，而是家人代刷没打招呼、发货太慢没收到提醒，或者账单名称看不懂。把物流短信、清楚的账单名称和爽快的退换流程做好，就能压掉一大半无谓争议，完全不必吓跑正常买单的客人。</p>

<h2>7. 把人工审单工资花在真正暧昧的中间区间</h2>
<p>人工复核只应盯住分数卡在中间段的少量订单（如 36–72 分）。按 8% 订单、每单 4 分钟、时薪 $24 计算，每月人工费才 $179 左右，远远低于一刀切拒掉 2% 正常订单所亏掉的几千美元毛利。</p>

<h2>8. 申诉举证材料严禁混入完整银行卡号</h2>
<p>整理内部核查材料时，只需留存下单时间、物流单号、签收照片、地址核对备注与往来邮件记录，绝不能保留十六位银行卡号或安全码。定期用 FraudBench 第 3 页签过一遍表格，能及时扫出同事不小心粘进去的敏感数字。</p>

<h2>9. 节日礼赠高峰期提前留足人工复核人手</h2>
<p>四季度黑五与圣诞期间，真实买家给外地亲友寄礼物的订单暴增，账单地址和收货地址不同会非常普遍。旺季适度加派一点人工确认，就能稳稳保住节日销售额，避免把正当礼物单全部误砍。</p>

<h2>10. 每季度复核一次客单价、运费与争议手续费</h2>
<p>每当客单价上涨、快递调价或收款方变更拒付手续费时，打开 FraudBench 第 1 页签花五分钟更新那几个数字，年度准备金参考值与误杀平衡线就能一直保持贴合实际。</p>

<h2>11. 严格模式 vs 平衡模式实测算账对比</h2>
<p>还是同一家月销 1,400 单的数码店：如果采用过严策略，硬把拒付率压到 0.35%（损失 $915），但误杀率飙升到 3.2%（丢掉毛利 $4,986），每月综合损耗高达 $5,901。换成平衡策略，拒付率保持 0.65%（$1,699）、误杀率压回 1.4%（$2,181）再加 $179 人工复核费，合计仅 $4,059——每个月稳稳多留 $1,842 净利润（一年多留 $22,104），同时依然低于 0.9% 关注线。</p>

<h2>12. 始终坚持“工具辅助参考、人工最终判断”</h2>
<p>FraudBench 内的所有分档与金额都只供店铺内部预算规划与审单参考，不能替代受过培训的团队成员的理性判断，也不等同于支付机构或律师的专业意见。与顾客确认订单时保持礼貌克制，把决定过程客观记录在私密台账里即可。</p>

<p><strong>使用边界说明：</strong>FraudBench 为独立内部审单规划工具，不存储银行卡号、不连接卡组织或征信、不作自动拒单或法律决定，也不保证拒付结果。</p>
`,
  faqsEn: [
    ['Does FraudBench store or verify real credit card numbers?', 'Never. All planning and CSV screening run locally in browser RAM without touching payment card networks or credit bureaus.'],
    ['Why track false-positive lost profit next to chargeback losses?', 'Declining legitimate shoppers silently destroys full gross margin—often costing more monthly than actual disputes.'],
    ['What is a common card-network dispute ratio watch point?', 'Many processors scrutinize dispute ratios around 0.9%–1.0%; staying below 0.9% provides comfortable seasonal headroom.'],
    ['Are annual reserve figures required bank amounts?', 'No. They are indicative internal planning estimates only based on your entered order value, margin, and dispute rate.'],
    ['How many order rows can FraudBench Pro audit locally?', 'Free previews 20 rows; Pro ($19 one-time) audits and exports up to 5,000 rows in browser RAM.'],
    ['Does this tool guarantee chargeback prevention?', 'No. No score band or checklist can guarantee zero disputes or represent payment-network approval.'],
  ],
  faqsZh: [
    ['FraudBench 会保存或核验真实银行卡号吗？', '绝不会。全部测算与表格审核均在本地浏览器内存完成，不连接卡组织或征信。'],
    ['为什么要把误杀毛利和拒付损失放在一起算？', '误拒正常买家会直接丢掉整笔毛利，很多门店误杀损失反而比拒付本身更大。'],
    ['常见的拒付率重点关注线是多少？', '多数收款平台将约 0.9%–1.0% 视为重点关注区间，压在 0.9% 以下更稳妥。'],
    ['页面上的年化准备金是银行强制冻结额吗？', '不是。这只是依据您输入的客单价、毛利和拒付率估算的内部缓冲参考值。'],
    ['FraudBench Pro 一次最多审核多少行订单表？', '免费版预览 20 行；升级 Pro（$19 一次买断）可在本地内存审核并导出最多 5,000 行。'],
    ['用了这个工具就能保证零拒付吗？', '不能。任何规则或分档都不能保证零争议，也不构成支付平台审批认证。'],
  ],
};

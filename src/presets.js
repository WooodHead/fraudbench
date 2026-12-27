/**
 * FraudBench 业务预设订单审查场景与干净 / 异常示例 CSV 数据。
 */
export const PRESETS = [
  {
    id: 'electronics-store',
    labelEn: 'High-Ticket Electronics',
    labelZh: '高客单数码店',
    policyName: 'Peak Audio Gear Review SOP',
    monthlyOrders: 1400,
    avgOrderUsd: 265,
    grossMarginPct: 42,
    disputeRatePct: 0.65,
    disputeFeeUsd: 15,
    shipCostUsd: 18,
    falsePosRatePct: 1.4,
    manualReviewPct: 8,
    reviewMinutes: 4,
    hourlyWageUsd: 24,
    autoApproveMax: 35,
    manualReviewMax: 72,
    highValueThreshold: 400,
    attachNotice: true,
  },
  {
    id: 'luxury-apparel',
    labelEn: 'Luxury Apparel',
    labelZh: '轻奢服饰品牌',
    policyName: 'Atelier Outerwear Risk Policy',
    monthlyOrders: 950,
    avgOrderUsd: 380,
    grossMarginPct: 58,
    disputeRatePct: 0.45,
    disputeFeeUsd: 15,
    shipCostUsd: 14,
    falsePosRatePct: 1.8,
    manualReviewPct: 6,
    reviewMinutes: 3.5,
    hourlyWageUsd: 26,
    autoApproveMax: 40,
    manualReviewMax: 75,
    highValueThreshold: 500,
    attachNotice: true,
  },
  {
    id: 'digital-goods',
    labelEn: 'Digital Gift Cards',
    labelZh: '数字礼品卡店',
    policyName: 'Instant Voucher Review SOP',
    monthlyOrders: 3200,
    avgOrderUsd: 78,
    grossMarginPct: 68,
    disputeRatePct: 1.15,
    disputeFeeUsd: 15,
    shipCostUsd: 0,
    falsePosRatePct: 2.2,
    manualReviewPct: 12,
    reviewMinutes: 2.5,
    hourlyWageUsd: 22,
    autoApproveMax: 30,
    manualReviewMax: 65,
    highValueThreshold: 150,
    attachNotice: true,
  },
];

export const CLEAN_CSV = `order_id,order_value,first_order,bill_ship_match,avs_code,email_domain,ship_speed,note
ORD-1001,185,no,yes,Y,gmail.com,standard,Repeat buyer verified history
ORD-1002,240,yes,yes,Y,icloud.com,standard,Matched street and ZIP
ORD-1003,92,no,yes,Y,company.io,standard,Returning office account
ORD-1004,310,yes,yes,Y,outlook.com,standard,Signed courier requested
ORD-1005,148,no,yes,Y,yahoo.com,standard,Third successful purchase
ORD-1006,275,yes,yes,Y,hey.com,standard,Exact AVS match
ORD-1007,118,no,yes,Y,proton.me,standard,Prior delivery confirmed
ORD-1008,215,yes,yes,Y,fastmail.com,standard,Standard ground dispatch`;

export const ISSUE_CSV = `order_id,order_value,first_order,bill_ship_match,avs_code,email_domain,ship_speed,note
ORD-2001,=CMD|calc,no,yes,Y,gmail.com,standard,Formula prefix test
ORD-2002,,yes,yes,Y,icloud.com,standard,Missing order value
ORD-2003,640,yes,no,N,gmail.com,overnight,Billing and shipping mismatch AVS N
ORD-2004,920,yes,yes,Y,outlook.com,overnight,High-value first order overnight
ORD-2005,190,yes,yes,Y,mailinator.com,standard,Disposable email domain flagged
ORD-2006,220,no,yes,Y,gmail.com,standard,Accidental card 4242 4242 4242 4242 cvv
ORD-2003,145,no,yes,Y,gmail.com,standard,Duplicate order ID velocity check`;

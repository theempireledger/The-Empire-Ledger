const FIN_TOPICS=[
  "Profit vs. Free Cash Flow","The Balance Sheet & Working Capital","Income Statement Architecture","Cash Conversion Cycles","Unit Economics: LTV & CAC","Gross vs. Operating Margins","Fixed vs. Variable Cost Leverage","Break-Even & Contribution Margin","Debt vs. Equity Financing","Time Value of Money & Discounting",
  "Accrual vs. Cash Accounting","Accounts Receivable & Collections","Inventory Turnover & Carrying Cost","Accounts Payable Strategy","Depreciation & Amortization","EBITDA vs. True Owner Earnings","Capital Expenditures (CapEx)","Operating Cash Flow Ratios","Liquidity & Solvency Ratios","Return on Assets (ROA)",
  "Return on Equity (ROE)","Return on Invested Capital (ROIC)","Cost of Capital (WACC)","Financial Leverage & Debt Covenants","Interest Coverage & Risk","Dividend Policy vs. Reinvestment","Share Buybacks & Capital Efficiency","Inflation & Pricing Power","Foreign Exchange & Currency Risk","Tax Shield Mechanics",
  "Pricing Psychology & Tiers","Value-Based vs. Cost-Plus Pricing","Customer Retention & Churn Math","Subscription & Recurring Revenue","Marketplace & Network Effects","Startup Cap Tables & Dilution","SAFE Notes & Convertible Debt","Seed & Series A Term Sheets","Liquidation Preferences","Venture Valuation Mechanics",
  "Intrinsic Value & DCF Modeling","Comparable Company Multiples","Precedent Transaction Analysis","Quality of Earnings (QoE) Audits","Hidden Balance Sheet Liabilities","Synergy Valuation in M&A","Letter of Intent (LOI) Structuring","Financial Due Diligence","Seller Financing Mechanics","Earn-Outs & Performance Clauses",
  "Leveraged Buyouts (LBOs)","Roll-Up Consolidation Strategy","Distressed Asset Acquisitions","Carve-Outs & Divestitures","Cross-Border M&A Structuring","Holding Company Architecture","Intercompany Capital Flows","Insurance Float & Permanent Capital","Endowment & Family Office Models","Sovereign Capital Allocation"
];
COURSES.push({
  id:"basic-finances",
  title:"Basic Finances",
  overview:"A progressive financial mastery track covering accounting statements, unit economics, valuation, deal structuring, and capital allocation.",
  modules:FIN_TOPICS.map((t,i)=>({
    title:`Module ${i+1}: ${t}`,
    desc:`Core principles, quantitative mechanics, and executive application of ${t}.`,
    lessons:[{
      title:`Foundations of ${t}`,
      svg:`<svg width="320" height="86" viewBox="0 0 320 86"><rect x="10" y="18" width="90" height="50" rx="8" fill="#162A24"/><text x="55" y="47" font-size="11" text-anchor="middle" fill="#F4F1EA">Module ${i+1}</text><path d="M100 43 H125" stroke="#B8924A" stroke-width="2"/><rect x="125" y="18" width="185" height="50" rx="8" fill="#EAE4D7" stroke="#5C1E28"/><text x="217" y="47" font-size="11" text-anchor="middle" fill="#1C221E">${t.slice(0,28)}</text></svg>`,
      body:[`Mastering ${t} requires connecting day-to-day financial decisions directly to long-term balance sheet strength and free cash flow generation.`,`In executive practice, ${t} serves as both a diagnostic metric and a capital allocation lever—allowing owners to protect liquidity and compound returns.`],
      video:`Search YouTube: 'Aswath Damodaran ${t}' or 'Corporate Finance ${t}'`,
      refs:[`1. Damodaran, A. — NYU Stern Corporate Finance Curriculum (${t})`,`2. Berk & DeMarzo — Corporate Finance: Core Principles & Applications`]
    }],
    quiz:[
      {q:`What is the primary executive goal when applying ${t}?`,o:["Maximizing long-term free cash flow and capital efficiency","Increasing administrative paperwork","Ignoring balance sheet risk"],a:0},
      {q:`How does ${t} protect an enterprise during market downturns?`,o:["By exposing hidden cash drains and strengthening liquidity","By eliminating customer demand","By maximizing short-term debt"],a:0}
    ]
  }))
});

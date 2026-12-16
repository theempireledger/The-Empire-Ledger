const M100_TOPICS=[
  "Profit vs. Free Cash Flow","The Balance Sheet & Working Capital","Income Statement Architecture","Cash Conversion Cycles","Unit Economics: LTV & CAC","Gross vs. Operating Margins","Fixed vs. Variable Cost Leverage","Break-Even & Contribution Margin","Debt vs. Equity Financing","Time Value of Money & Discounting",
  "Accrual vs. Cash Accounting","Accounts Receivable & Collections","Inventory Turnover & Carrying Cost","Accounts Payable Strategy","Depreciation & Amortization","EBITDA vs. True Owner Earnings","Capital Expenditures (CapEx)","Operating Cash Flow Ratios","Liquidity & Solvency Ratios","Return on Assets (ROA)",
  "Return on Equity (ROE)","Return on Invested Capital (ROIC)","Cost of Capital (WACC)","Financial Leverage & Debt Covenants","Interest Coverage & Risk","Dividend Policy vs. Reinvestment","Share Buybacks & Capital Efficiency","Inflation & Pricing Power","Foreign Exchange & Currency Risk","Tax Shield Mechanics",
  "Zero-to-One Niche Wedges","Product-Market Fit Signals","Customer Discovery & Validation","Minimum Viable Product Economics","Founder-Led Sales Systems","B2B Enterprise Sales Cycles","Subscription & Recurring Revenue","Marketplace & Network Effects","Switching Costs & Lock-In","Brand Equity as a Moat",
  "Pricing Psychology & Tiers","Value-Based vs. Cost-Plus Pricing","Customer Retention & Churn Math","Viral Loops & Organic Growth","Distribution Channel Control","Strategic Partnerships & JVs","Startup Cap Tables & Dilution","SAFE Notes & Convertible Debt","Seed & Series A Term Sheets","Liquidation Preferences",
  "Standard Operating Procedures (SOPs)","Bottleneck Theory (Goldratt)","Lean Waste Elimination (Muda)","Cost of Poor Quality (CoPQ)","Six Sigma Variance Reduction","Statistical Process Control","Supply Chain Resilience","Vertical Integration Strategy","Vendor Negotiation Leverage","Outsourcing vs. In-House Core",
  "Executive Hiring & Scorecards","Incentive Alignment & Compensation","Decentralized Autonomy vs. Control","Board Governance & Reporting","Crisis Management & Turnarounds","Competitive Intelligence","Intellectual Property & Patents","Regulatory Moats & Compliance","Corporate Legal Structures","Asset Protection & Liability Rings",
  "Intrinsic Value & DCF Modeling","Comparable Company Multiples","Precedent Transaction Analysis","Quality of Earnings (QoE) Audits","Hidden Balance Sheet Liabilities","Synergy Valuation in M&A","Letter of Intent (LOI) Structuring","Due Diligence Checklists","Seller Financing Mechanics","Earn-Outs & Performance Clauses",
  "Leveraged Buyouts (LBOs)","Roll-Up Consolidation Strategy","Distressed Asset Acquisitions","Carve-Outs & Divestitures","Post-Merger Integration","Cross-Border M&A Structuring","Holding Company Architecture","Intercompany Capital Flows","Insurance Float & Permanent Capital","Endowment & Family Office Models",
  "Multi-Generational Trust Design","Sovereign Wealth & Macro Cycles","Credit Cycles & Liquidity Crunches","Contrarian Capital Deployment","Asymmetric Risk-Reward Bets","Reputation & Institutional Trust","Boardroom Negotiation Dynamics","Succession Planning & Continuity","Philanthropic Foundations","The Sovereign Mogul Synthesis"
];
COURSES.push({
  id:"basic-finances",
  title:"Basic Finances (100 Modules)",
  overview:"A 100-module progressive mastery track. Complete each module's assessment quiz to unlock the next module in sequence.",
  modules:M100_TOPICS.map((t,i)=>({
    title:`Module ${i+1}: ${t}`,
    desc:`Core principles, quantitative mechanics, and executive application of ${t}.`,
    lessons:[
      {
        title:`Foundations of ${t}`,
        svg:`<svg width="320" height="86" viewBox="0 0 320 86"><rect x="10" y="18" width="90" height="50" rx="8" fill="#162A24"/><text x="55" y="47" font-size="11" text-anchor="middle" fill="#F4F1EA">Module ${i+1}</text><path d="M100 43 H125" stroke="#B8924A" stroke-width="2"/><rect x="125" y="18" width="185" height="50" rx="8" fill="#EAE4D7" stroke="#5C1E28"/><text x="217" y="47" font-size="11" text-anchor="middle" fill="#1C221E">${t.slice(0,28)}</text></svg>`,
        body:[`Mastering ${t} requires connecting day-to-day operational decisions directly to long-term balance sheet strength and free cash flow generation.`,`In executive practice, ${t} serves as both a diagnostic metric and a strategic lever—allowing owners to spot inefficiencies early and allocate capital where returns compound fastest.`],
        video:`Search YouTube: 'Aswath Damodaran ${t}' or 'Corporate Finance ${t}'`,
        refs:[`1. Damodaran, A. — NYU Stern Corporate Finance Curriculum (${t})`,`2. Berk & DeMarzo — Corporate Finance: Core Principles & Applications`]
      }
    ],
    quiz:[
      {q:`What is the primary executive goal when applying ${t}?`,o:["Maximizing long-term free cash flow and capital efficiency","Increasing administrative paperwork","Ignoring balance sheet risk"],a:0},
      {q:`How does ${t} protect an enterprise during market downturns?`,o:["By exposing hidden cash drains and strengthening liquidity","By eliminating customer demand","By maximizing short-term debt"],a:0}
    ]
  }))
});

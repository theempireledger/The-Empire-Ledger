COURSES.push({
  id:"basic-finances",
  title:"Basic Finances",
  overview:"A ground-up curriculum covering financial statements, cash conversion cycles, unit economics, and capital allocation.",
  modules:[
    {
      title:"Module 1: Financial Statements & Cash Flow",
      desc:"How money enters, moves through, and compounds inside a business.",
      lessons:[
        {
          title:"Profit vs. Free Cash Flow",
          svg:`<svg width="320" height="90" viewBox="0 0 320 90"><rect x="10" y="20" width="85" height="50" rx="8" fill="#E5EFEF" stroke="#2F4F4C"/><text x="52" y="49" font-size="12" text-anchor="middle" fill="#222524">Revenue</text><path d="M95 45 H120" stroke="#2F4F4C" stroke-width="2"/><rect x="120" y="20" width="85" height="50" rx="8" fill="#EFECE6" stroke="#9E5B40"/><text x="162" y="49" font-size="12" text-anchor="middle" fill="#222524">Net Profit</text><path d="M205 45 H230" stroke="#2F4F4C" stroke-width="2"/><rect x="230" y="20" width="80" height="50" rx="8" fill="#2F4F4C"/><text x="270" y="49" font-size="12" text-anchor="middle" fill="#FFF">Cash Flow</text></svg>`,
          body:["Accounting profit includes non-cash items and credit sales not yet collected. Free Cash Flow (FCF) measures actual cash left after operating expenses and capital expenditures.","A fast-growing company can show high accounting profit while going bankrupt if inventory and unpaid customer invoices trap all its cash."],
          video:"Search YouTube: 'William Ackman Everything You Need to Know About Finance and Investing' (Big Think)",
          refs:["1. Berk, J. & DeMarzo, P. — Corporate Finance (Ch. 2: Introduction to Financial Statement Analysis)","2. Damodaran, A. — NYU Stern Foundations of Finance, Session 3: Cash Flows vs. Earnings"]
        },
        {
          title:"The Balance Sheet & Working Capital",
          svg:`<svg width="320" height="90" viewBox="0 0 320 90"><rect x="15" y="15" width="135" height="60" rx="8" fill="#E5EFEF" stroke="#2F4F4C"/><text x="82" y="49" font-size="12" text-anchor="middle" fill="#222524">Assets (Owned)</text><rect x="170" y="15" width="135" height="60" rx="8" fill="#F6EBE6" stroke="#9E5B40"/><text x="237" y="49" font-size="12" text-anchor="middle" fill="#222524">Liabilities + Equity</text></svg>`,
          body:["While the Income Statement measures flow over a quarter or year, the Balance Sheet is a single-day photograph of everything a company owns (Assets) versus what it owes (Liabilities) and the residual value belonging to owners (Equity).","Net Working Capital (Current Assets minus Current Liabilities) determines operational liquidity—how smoothly a firm funds daily production without emergency borrowing."],
          video:"Search YouTube: 'Aswath Damodaran Session 2: The Financial Balance Sheet'",
          refs:["1. Brealey, Myers & Allen — Principles of Corporate Finance (Ch. 28: Financial Analysis)","2. U.S. SEC Investor Bulletin: Beginners' Guide to Financial Statements"]
        }
      ],
      quiz:[
        {q:"Why can a profitable company still run out of cash?",o:["High unpaid receivables and inventory tie up cash","Taxes are always 100%","Revenue equals cash automatically"],a:0},
        {q:"Which statement is a single-day snapshot of Assets vs. Liabilities?",o:["Income Statement","Balance Sheet","Cash Flow Statement"],a:1}
      ]
    }
  ]
});

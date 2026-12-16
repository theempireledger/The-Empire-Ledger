const DATA={
  levels:[
    {l:1,st:"Stage 1 · Foundations",t:"How Money, Profit & Cash Flow Work",s:"Understand sales vs. accounting profit vs. real cash in the bank.",
      n:["Revenue is total sales; profit is what remains after expenses; cash flow is actual money moving through your bank account.","Assets put money in your pocket (equity, IP, cash-flowing businesses). Liabilities take money out.","Sustainable businesses ensure customer lifetime profit (LTV) exceeds customer acquisition cost (CAC)."],
      r:[{k:"Khan Academy · Free Course",t:"Accounting & Financial Statements",u:"https://khanacademy.org"},{k:"Investopedia · Guide",t:"Cash Flow vs. Profit Explained",u:"https://investopedia.com"}],
      q:[{q:"Which measures actual money moving in and out of bank accounts?",o:["Gross Revenue","Free Cash Flow","Brand Equity"],a:1},{q:"For long-term sustainability, which must be true?",o:["LTV exceeds CAC","CAC exceeds LTV","Debt equals revenue"],a:0}]},
    {l:2,st:"Stage 2 · Mechanics",t:"Reading Financial Statements & Margins",s:"Read the three core financial statements like an owner.",
      n:["The Income Statement shows performance over time; the Balance Sheet is a single-day snapshot of assets vs. liabilities.","Gross Margin reveals pricing power and production efficiency before overhead.","Working Capital measures short-term liquidity to cover immediate bills."],
      r:[{k:"MIT OpenCourseWare",t:"Financial & Managerial Accounting",u:"https://mit.edu"},{k:"CFI · Free Guide",t:"How to Read Financial Statements",u:"https://corporatefinanceinstitute.com"}],
      q:[{q:"Which statement is a single-day snapshot of assets vs. liabilities?",o:["Income Statement","Balance Sheet","Cash Flow Statement"],a:1},{q:"High gross margins indicate strong:",o:["Pricing power & efficiency","Heavy debt","High overhead"],a:0}]},
    {l:3,st:"Stage 3 · Strategy",t:"Zero-to-One Startups & Moats",s:"Build defensible competitive advantages and pricing power.",
      n:["Dominate a narrow niche first before expanding into adjacent markets.","A competitive moat (brand prestige, switching costs, proprietary systems) protects profits from rivals.","Prioritize compounding long-term free cash flow over short-term vanity metrics."],
      r:[{k:"Y Combinator",t:"Startup School Free Curriculum",u:"https://startupschool.org"},{k:"SEC Archives",t:"Jeff Bezos 1997 Shareholder Letter",u:"https://sec.gov"}],
      q:[{q:"What is a competitive moat?",o:["A structural advantage protecting profits","A holiday discount","A short-term loan"],a:0},{q:"What matters most in Bezos's 1997 framework?",o:["Long-term free cash flow","Rapid headcount growth","Avoiding reinvestment"],a:0}]},
    {l:4,st:"Stage 4 · Mogul",t:"Holding Companies & M&A",s:"Acquire cash-flowing assets and structure holding companies.",
      n:["Capital allocation is a mogul's primary job: reinvesting profits, buying businesses, or holding cash.","Holding companies isolate legal risk in subsidiaries while centralizing capital at the top.","Seller financing and earn-outs let buyers acquire businesses using future cash flows."],
      r:[{k:"Berkshire Hathaway",t:"Warren Buffett's Owner's Manual",u:"https://berkshirehathaway.com"},{k:"Acquired Podcast",t:"Complete History & Strategy of LVMH",u:"https://acquired.fm"}],
      q:[{q:"Primary benefit of a parent holding company?",o:["Isolating subsidiary liability while centralizing capital","Eliminating bookkeeping","Zero global taxes"],a:0},{q:"What is seller financing?",o:["Paying the seller over time from future business cash flows","A government grant","Issuing public stock"],a:0}]}
  ],
  moguls:[
    {k:"Luxury & M&A",t:"Bernard Arnault · LVMH",b:"Acquired heritage brands during downturns, centralized supply chains and real estate, and granted creative directors artistic autonomy."},
    {k:"Capital Allocation",t:"Warren Buffett · Berkshire Hathaway",b:"Deployed low-cost insurance float into high-moat, cash-generating businesses with permanent holding horizons."},
    {k:"Vertical Integration",t:"John D. Rockefeller · Standard Oil",b:"Controlled refining, transport, and distribution to slash unit costs and acquire inefficient rivals."}
  ],
  blog:[
    {k:"Case Study #01",t:"How Bernard Arnault Assembled LVMH",b:"In 1984, Arnault acquired bankrupt textile group Boussac to gain control of Christian Dior, sold off unprofitable units, and repeated that acquisition blueprint across Louis Vuitton, Hennessy, and Tiffany & Co."},
    {k:"Case Study #02",t:"How Sara Blakely Turned $5,000 into Spanx",b:"With $5,000 in savings, Blakely drafted her own patent, cold-called mills to build prototypes, and avoided venture capital dilution—retaining 100% ownership until Blackstone valued the company at $1.2B."}
  ]
};
let cur=1,step="n",unl=Number(localStorage.getItem("el_unl"))||1;
function tab(id,b){document.querySelectorAll("main>section").forEach(s=>s.classList.add("hide"));document.getElementById(id).classList.remove("hide");document.querySelectorAll(".tbtn").forEach(x=>x.classList.remove("on"));b.classList.add("on")}
function draw(){
  document.getElementById("ptxt").textContent=`Stage ${unl} of 4 Unlocked`;
  document.getElementById("pbar").style.width=(unl*25)+"%";
  document.getElementById("lvls").innerHTML=DATA.levels.map(x=>`<div class="lvl ${x.l===cur?'on':''} ${x.l>unl?'lk':''}" onclick="${x.l>unl?'':`pick(${x.l})`}"><div class="ltop"><span>${x.st}</span><span>${x.l>unl?'Locked':x.l<unl?'Done':'Active'}</span></div><h3>${x.t}</h3></div>`).join("");
  const m=DATA.levels.find(x=>x.l===cur);
  let body="";
  if(step==="n")body=`<ul class="notes">${m.n.map(i=>`<li>${i}</li>`).join("")}</ul><button class="btn" onclick="st('r')">Next: Study Materials →</button>`;
  if(step==="r")body=m.r.map(i=>`<div class="rcard"><span class="eye">${i.k}</span><h4>${i.t}</h4><a href="${i.u}" target="_blank" rel="noopener">Open Study Material ↗</a></div>`).join("")+`<button class="btn" onclick="st('q')">Next: Stage Quiz →</button>`;
  if(step==="q")body=`<form onsubmit="chk(event)">${m.q.map((x,i)=>`<p style="font-weight:600;margin-top:1rem">${x.q}</p>${x.o.map((o,j)=>`<label class="qopt"><input type="radio" name="q${i}" value="${j}" required><span>${o}</span></label>`).join("")}`).join("")}<button class="btn" type="submit">Verify Mastery</button><div id="qmsg"></div></form>`;
  document.getElementById("ws").innerHTML=`<span class="eye">${m.st}</span><h2>${m.t}</h2><p class="sub">${m.s}</p><div class="steps"><button class="sbtn ${step==='n'?'on':''}" onclick="st('n')">1. Key Notes</button><button class="sbtn ${step==='r'?'on':''}" onclick="st('r')">2. Study Materials</button><button class="sbtn ${step==='q'?'on':''}" onclick="st('q')">3. Stage Quiz</button></div>${body}`;
}
function pick(l){cur=l;step="n";draw()}
function st(s){step=s;draw()}
function chk(e){
  e.preventDefault();const m=DATA.levels.find(x=>x.l===cur);let ok=0;
  m.q.forEach((x,i)=>{const v=document.querySelector(`input[name="q${i}"]:checked`);if(v&&Number(v.value)===x.a)ok++});
  const el=document.getElementById("qmsg");
  if(ok===m.q.length){if(cur<4){unl=Math.max(unl,cur+1);localStorage.setItem("el_unl",unl);el.className="msg ok";el.textContent=`Passed! Stage ${cur+1} is now unlocked.`;draw()}else{el.className="msg ok";el.textContent="All 4 stages mastered!"}}
  else{el.className="msg no";el.textContent=`${ok}/${m.q.length} correct. Review Step 1 and try again.`}
}
document.getElementById("mgrid").innerHTML=DATA.moguls.map(x=>`<div class="ecard"><span class="eye">${x.k}</span><h3>${x.t}</h3><p>${x.b}</p></div>`).join("");
document.getElementById("bgrid").innerHTML=DATA.blog.map(x=>`<div class="ecard"><span class="eye">${x.k}</span><h3>${x.t}</h3><p>${x.b}</p></div>`).join("");
draw();

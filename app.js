let cur=1,step="n",unl=Number(localStorage.getItem("el_unl"))||1;
function tab(id,b){document.querySelectorAll("main>section").forEach(s=>s.classList.add("hide"));document.getElementById(id).classList.remove("hide");document.querySelectorAll(".tbtn").forEach(x=>x.classList.remove("on"));b.classList.add("on")}
function link(i){return i.yt?"https://youtube.com"+i.yt:i.nyu?"https://nyu.edu"+i.nyu:i.u}
function draw(){
  document.getElementById("ptxt").textContent=`Stage ${unl} of 4 Unlocked`;
  document.getElementById("pbar").style.width=(unl*25)+"%";
  document.getElementById("lvls").innerHTML=DATA.levels.map(x=>`<div class="lvl ${x.l===cur?'on':''} ${x.l>unl?'lk':''}" onclick="${x.l>unl?'':`pick(${x.l})`}"><div class="ltop"><span>${x.st}</span><span>${x.l>unl?'Locked':x.l<unl?'Done':'Active'}</span></div><h3>${x.t}</h3></div>`).join("");
  const m=DATA.levels.find(x=>x.l===cur);
  let body="";
  if(step==="n")body=`<ul class="notes">${m.n.map(i=>`<li>${i}</li>`).join("")}</ul><button class="btn" onclick="st('r')">Next: Videos & Docs →</button>`;
  if(step==="r")body=m.r.map(i=>`<div class="rcard"><span class="eye">${i.k}</span><h4>${i.t}</h4><a href="${link(i)}" target="_blank" rel="noopener">Open Free Resource ↗</a></div>`).join("")+`<button class="btn" onclick="st('q')">Next: Stage Quiz →</button>`;
  if(step==="q")body=`<form onsubmit="chk(event)">${m.q.map((x,i)=>`<p style="font-weight:600;margin-top:1rem">${i+1}. ${x.q}</p>${x.o.map((o,j)=>`<label class="qopt"><input type="radio" name="q${i}" value="${j}" required><span>${o}</span></label>`).join("")}`).join("")}<button class="btn" type="submit">Verify Mastery</button><div id="qmsg"></div></form>`;
  document.getElementById("ws").innerHTML=`<span class="eye">${m.st}</span><h2>${m.t}</h2><p class="sub">${m.s}</p><div class="steps"><button class="sbtn ${step==='n'?'on':''}" onclick="st('n')">1. Key Notes</button><button class="sbtn ${step==='r'?'on':''}" onclick="st('r')">2. Videos & Docs</button><button class="sbtn ${step==='q'?'on':''}" onclick="st('q')">3. Stage Quiz</button></div>${body}`;
}
function pick(l){cur=l;step="n";draw()}
function st(s){step=s;draw()}
function chk(e){
  e.preventDefault();const m=DATA.levels.find(x=>x.l===cur);let ok=0;
  m.q.forEach((x,i)=>{const v=document.querySelector(`input[name="q${i}"]:checked`);if(v&&Number(v.value)===x.a)ok++});
  const el=document.getElementById("qmsg");
  if(ok===m.q.length){if(cur<4){unl=Math.max(unl,cur+1);localStorage.setItem("el_unl",unl);el.className="msg ok";el.textContent=`Passed (${ok}/${m.q.length})! Stage ${cur+1} is now unlocked.`;draw()}else{el.className="msg ok";el.textContent="All 4 stages mastered!"}}
  else{el.className="msg no";el.textContent=`${ok}/${m.q.length} correct. Review Step 1 and try again.`}
}
document.getElementById("mgrid").innerHTML=DATA.moguls.map(x=>`<div class="ecard"><span class="eye">${x.k}</span><h3>${x.t}</h3><p>${x.b}</p></div>`).join("");
document.getElementById("bgrid").innerHTML=DATA.blog.map(x=>`<div class="ecard"><span class="eye">${x.k}</span><h3>${x.t}</h3><p>${x.b}</p></div>`).join("");
draw();

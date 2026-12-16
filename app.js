const CONTACT_ID="mzegvkja";
const app=document.getElementById("app");
document.getElementById("learn-menu").innerHTML=COURSES.map(c=>`<a href="#course/${c.id}">${c.title}</a>`).join("");
function route(){
  const h=location.hash.slice(1)||"home",p=h.split("/");
  window.scrollTo(0,0);
  if(p[0]==="home")renderHome();
  else if(p[0]==="course")renderCourse(p[1]);
  else if(p[0]==="lesson")renderLesson(p[1],Number(p[2]),Number(p[3]));
  else if(p[0]==="blogs")renderGrid("Business Blogs","Founder & Empire Chronicles","How category-defining leaders built pricing power, distribution, and scale.",BLOGS,"blog");
  else if(p[0]==="blog")renderPost(BLOGS.find(x=>x.id===p[1]),"#blogs","← Back to Business Blogs");
  else if(p[0]==="cases")renderGrid("Case Studies","Industrial Engineering × Corporate Finance","Research-backed analyses uniting quality systems, operational efficiency, and balance sheet performance.",CASES,"case");
  else if(p[0]==="case")renderPost(CASES.find(x=>x.id===p[1]),"#cases","← Back to Case Studies");
}
function renderHome(){
  app.innerHTML=`<div class="hero-bare"><span class="eye">Executive Knowledge Portal</span><h1>The Empire Ledger</h1><p class="lead">A structured, noise-free repository for financial mastery, operational engineering, and historical empire case studies.</p><div style="display:flex;gap:.8rem;flex-wrap:wrap"><a href="#course/${COURSES[0].id}" class="btn">Start Learning</a><a href="#cases" class="btn" style="background:var(--card);color:var(--txt);border:1px solid var(--bdr)">Read Case Studies</a></div></div><div class="article" style="margin-top:4rem;max-width:620px"><span class="eye">Direct Correspondence</span><h2>Leave a Message</h2><p style="color:var(--mut)">Questions, research suggestions, or case study requests go straight to the editorial inbox.</p><form onsubmit="sendMsg(event)"><input class="field" type="text" name="name" placeholder="Your Name" required><input class="field" type="email" name="email" placeholder="Your Email (for replies)" required><textarea class="field" name="message" rows="4" placeholder="Write your message..." required></textarea><button class="btn" type="submit">Send Message</button><div id="cmsg" style="margin-top:.8rem;font-weight:600;color:var(--pri)"></div></form></div>`;
}
async function sendMsg(e){
  e.preventDefault();const f=e.target,out=document.getElementById("cmsg"),ep=["https:","","forms"+"pree.io","f",CONTACT_ID].join("/");out.textContent="Sending...";
  try{const r=await fetch(ep,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});out.textContent=r.ok?"Message received. Thank you for reaching out.":"Could not send—check your Formspree settings.";if(r.ok)f.reset()}catch{out.textContent="Network error. Please try again."}
}
function renderCourse(cid){
  const c=COURSES.find(x=>x.id===cid);
  app.innerHTML=`<a href="#home" class="back">← Home</a><span class="eye">Curriculum</span><h1>${c.title}</h1><p class="lead">${c.overview}</p>`+c.modules.map((m,mi)=>`<div class="article" style="margin-bottom:1.5rem"><span class="eye">Module ${mi+1}</span><h2>${m.title}</h2><p style="color:var(--mut)">${m.desc}</p><div style="margin:1rem 0">${m.lessons.map((l,li)=>`<div style="padding:.7rem 0;border-top:1px solid var(--bdr);display:flex;justify-content:space-between;align-items:center"><span><strong>Lesson ${li+1}:</strong> ${l.title}</span><a href="#lesson/${c.id}/${mi}/${li}" class="btn" style="margin:0;padding:.4rem .9rem">Open Lesson →</a></div>`).join("")}</div><details style="margin-top:1rem;background:var(--bg);padding:1rem;border-radius:10px"><summary style="font-weight:600;cursor:pointer;color:var(--pri)">Module ${mi+1} Assessment Quiz</summary><form onsubmit="grade(event,'${c.id}',${mi})" style="margin-top:1rem">${m.quiz.map((q,qi)=>`<p style="font-weight:600">${qi+1}. ${q.q}</p>${q.o.map((o,oi)=>`<label class="qopt"><input type="radio" name="q${mi}_${qi}" value="${oi}" required><span>${o}</span></label>`).join("")}`).join("")}<button class="btn" type="submit">Check Answers</button><div id="res_${mi}" style="margin-top:.8rem;font-weight:600"></div></form></details></div>`).join("");
}
function grade(e,cid,mi){
  e.preventDefault();const m=COURSES.find(x=>x.id===cid).modules[mi];let ok=0;
  m.quiz.forEach((q,qi)=>{const v=document.querySelector(`input[name="q${mi}_${qi}"]:checked`);if(v&&Number(v.value)===q.a)ok++});
  document.getElementById(`res_${mi}`).textContent=`Score: ${ok} / ${m.quiz.length} ${ok===m.quiz.length?"— Module Mastered!":"— Review lessons and retry."}`;
}
function renderLesson(cid,mi,li){
  const c=COURSES.find(x=>x.id===cid),m=c.modules[mi],l=m.lessons[li],next=m.lessons[li+1]?`#lesson/${cid}/${mi}/${li+1}`:`#course/${cid}`;
  app.innerHTML=`<a href="#course/${cid}" class="back">← Back to ${c.title} Syllabus</a><div class="article"><span class="eye">Module ${mi+1} · Lesson ${li+1}</span><h1>${l.title}</h1><div class="diagram">${l.svg}</div>${l.body.map(p=>`<p>${p}</p>`).join("")}${l.video?`<div class="ref-box"><strong>Video Lecture:</strong> ${l.video}</div>`:""}<div class="ref-box"><strong>References & Further Reading:</strong><br>${l.refs.join("<br>")}</div><a href="${next}" class="btn">${m.lessons[li+1]?"Next Lesson →":"Finish Module & Take Quiz →"}</a></div>`;
}
function renderGrid(eye,title,sub,items,prefix){
  app.innerHTML=`<span class="eye">${eye}</span><h1>${title}</h1><p class="lead">${sub}</p><div class="grid">${items.map(x=>`<a href="#${prefix}/${x.id}" class="card"><div class="card-visual">${x.thumb}</div><div class="card-body"><span class="eye">${x.tag}</span><h3>${x.title}</h3><p style="color:var(--mut);font-size:.92rem;margin-top:.4rem">${x.hook}</p></div></a>`).join("")}</div>`;
}
function renderPost(item,backUrl,backTxt){
  app.innerHTML=`<a href="${backUrl}" class="back">${backTxt}</a><div class="article"><span class="eye">${item.tag}</span><h1>${item.title}</h1><p class="lead">${item.hook}</p><div class="diagram">${item.svg}</div>${item.body.map(p=>`<p>${p}</p>`).join("")}${item.video?`<div class="ref-box"><strong>Featured Interview / Media:</strong> ${item.video}</div>`:""}<div class="ref-box"><strong>Research & References:</strong><br>${item.refs.join("<br>")}</div></div>`;
}
window.addEventListener("hashchange",route);route();

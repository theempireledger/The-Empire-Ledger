const CONTACT_ID = "mzegvkja";
const app = document.getElementById("app");
const defC = COURSES[0] || { id: "basic-finances", title: "Basic Finances", overview: "", modules: [] };
document.getElementById("learn-menu").innerHTML = COURSES.map(c => `<a href="#course/${c.id}">${c.title}</a>`).join("");

function route() {
  const p = (location.hash.slice(1) || "home").split("/");
  window.scrollTo(0, 0);
  if (p[0] === "home") renderHome();
  else if (p[0] === "course") renderCourse(p[1]);
  else if (p[0] === "lesson") renderLesson(p[1], +p[2], +p[3]);
  else if (p[0] === "blogs") renderGrid("Business Blogs", "Founder & Empire Chronicles", "How leaders built pricing power and scale.", BLOGS, "blog");
  else if (p[0] === "blog") renderPost(BLOGS.find(x => x.id === p[1]), "#blogs", "← Back to Blogs");
  else if (p[0] === "cases") renderGrid("Case Studies", "Industrial Engineering × Corporate Finance", "Research uniting quality systems with ROIC.", CASES, "case");
  else if (p[0] === "case") renderPost(CASES.find(x => x.id === p[1]), "#cases", "← Back to Case Studies");
  else if (p[0] === "account") renderAccount();
  else if (p[0] === "terms" || p[0] === "privacy") renderLegal(p[0]);
  
}

function renderHome() {
  const acctTxt = window.user ? "Open My Account" : "Create Free Account";
  app.innerHTML = `
    <div class="estate-hero">
      <span class="eye">Private Research & Capital Library</span>
      <h1>The Empire Ledger</h1>
      <p class="lead">An architectural study dedicated to financial fluency, industrial systems engineering, and enduring enterprise.</p>
      <div style="display:flex;gap:.9rem;flex-wrap:wrap">
        <a href="#course/${defC.id}" class="btn btn-gold">Enter the Curriculum</a>
        <a href="#account" class="btn btn-outline">${acctTxt}</a>
      </div>
    </div>
    <div class="pillars">
      <a href="#course/${defC.id}" class="pillar"><span class="eye">I · Curriculum</span><h3>Structured Mastery</h3><p style="color:var(--mut);font-size:.93rem">Sequential modules locked by mastery quizzes from foundations to sovereign M&A.</p></a>
      <a href="#blogs" class="pillar"><span class="eye">II · Chronicles</span><h3>Founder Playbooks</h3><p style="color:var(--mut);font-size:.93rem">How category-defining builders turned narrow wedges into global monopolies.</p></a>
      <a href="#cases" class="pillar"><span class="eye">III · Research</span><h3>Systems × Finance</h3><p style="color:var(--mut);font-size:.93rem">Detailed engineering and financial analyses uniting quality control with ROIC.</p></a>
    </div>
    <div class="correspondence">
      <span class="eye">Private Desk</span><h2>Direct Correspondence</h2>
      <p style="color:var(--mut);margin-bottom:1.2rem">Submit research inquiries or private notes directly to the editorial desk.</p>
      <form onsubmit="sendMsg(event)">
        <input class="field" type="text" name="name" placeholder="Your Name" required>
        <input class="field" type="email" name="email" placeholder="Return Email Address" required>
        <textarea class="field" name="message" rows="4" placeholder="Your correspondence..." required></textarea>
        <button class="btn" type="submit">Dispatch Message</button>
        <div id="cmsg" style="margin-top:.8rem;font-weight:600;color:var(--green)"></div>
      </form>
    </div>`;
}

async function sendMsg(e) {
  e.preventDefault();
  const f = e.target, out = document.getElementById("cmsg"), ep = ["https:", "", "forms" + "pree.io", "f", CONTACT_ID].join("/");
  out.textContent = "Dispatching...";
  try {
    const r = await fetch(ep, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
    out.textContent = r.ok ? "Correspondence received. Thank you." : "Could not send.";
    if (r.ok) f.reset();
  } catch { out.textContent = "Network error."; }
}

function renderCourse(cid) {
  const c = COURSES.find(x => x.id === cid) || defC, unl = (window.prog && window.prog[c.id]) || 1;
  app.innerHTML = `<a href="#home" class="back">← Return to Entrance</a><span class="eye">Progressive Syllabus · ${unl} of ${c.modules.length} Unlocked</span><h1>${c.title}</h1><p class="lead">${c.overview}</p><div class="grid">` +
    c.modules.map((m, mi) => {
      const lk = (mi + 1) > unl, dn = (mi + 1) < unl;
      return `<div class="card" style="${lk ? 'opacity:.58;background:var(--sub)' : ''}"><div class="card-body"><span class="eye" style="${lk ? 'color:var(--mut)' : ''}">${lk ? '🔒 Locked' : dn ? '✓ Mastered' : '● Active'}</span><h3>${m.title}</h3><p style="color:var(--mut);font-size:.88rem;margin:.4rem 0 .9rem">${m.desc}</p>${lk ? `<span style="font-size:.82rem;color:var(--mut)">Pass Module ${mi} Quiz to Unlock</span>` : `<a href="#lesson/${c.id}/${mi}/0" class="btn" style="padding:.45rem 1rem;margin:0">Open Module →</a>`}</div></div>`;
    }).join("") + `</div>`;
}

function renderLesson(cid, mi, li) {
  const c = COURSES.find(x => x.id === cid) || defC, unl = (window.prog && window.prog[c.id]) || 1;
  if ((mi + 1) > unl) { location.hash = `#course/${cid}`; return; }
  const m = c.modules[mi], l = m.lessons[li];
  app.innerHTML = `<a href="#course/${cid}" class="back">← Back to ${c.title}</a><div class="article"><span class="eye">Module ${mi + 1} of ${c.modules.length}</span><h1>${l.title}</h1><div class="diagram">${l.svg}</div>${l.body.map(p => `<p>${p}</p>`).join("")}<div class="ref-box"><strong>Video Lecture:</strong> ${l.video}</div><div class="ref-box"><strong>References:</strong><br>${l.refs.join("<br>")}</div><div style="margin-top:2rem;background:var(--bg);padding:1.4rem;border-radius:12px;border:1px solid var(--bdr)"><h3>Module ${mi + 1} Mastery Quiz</h3><form onsubmit="grade(event,'${cid}',${mi})">${m.quiz.map((q, qi) => `<p style="font-weight:600;margin-top:.8rem">${qi + 1}. ${q.q}</p>${q.o.map((o, oi) => `<label class="qopt"><input type="radio" name="q${qi}" value="${oi}" required><span>${o}</span></label>`).join("")}`).join("")}<button class="btn" type="submit">Submit & Unlock Next Module</button><div id="res_${mi}" style="margin-top:.8rem;font-weight:600"></div></form></div></div>`;
}

function grade(e, cid, mi) {
  e.preventDefault();
  const c = COURSES.find(x => x.id === cid) || defC, m = c.modules[mi];
  let ok = 0;
  m.quiz.forEach((q, qi) => { const v = document.querySelector(`input[name="q${qi}"]:checked`); if (v && +v.value === q.a) ok++; });
  const el = document.getElementById(`res_${mi}`);
  if (ok === m.quiz.length) {
    const nxt = Math.min(c.modules.length, mi + 2);
    window.prog[cid] = Math.max(window.prog[cid] || 1, nxt);
    window.scores[`${cid}_m${mi + 1}`] = `${ok}/${m.quiz.length}`;
    if (window.saveProg) window.saveProg();
    el.innerHTML = `<span style="color:var(--green)">Mastered! Module ${nxt} unlocked.</span> <a href="#lesson/${cid}/${mi + 1}/0" class="btn" style="margin-left:.6rem">Next Module →</a>`;
  } else { el.innerHTML = `<span style="color:var(--burg)">Score: ${ok}/${m.quiz.length}. Review and retry.</span>`; }
}

function renderAccount() {
  if (window._auth && !window.user) {
    app.innerHTML = `<div class="article" style="max-width:460px;margin:auto"><span class="eye">Member Portal</span><h2>Sign In or Create Account</h2><p style="color:var(--mut);margin-bottom:1.2rem">Save your 100-module progress across devices.</p><form onsubmit="doAuth(event)"><input class="field" type="email" id="a_em" placeholder="Email Address" required><input class="field" type="password" id="a_pw" placeholder="Password (min 6 chars)" required><div style="display:flex;gap:.7rem"><button class="btn" type="submit" onclick="window._m='in'">Sign In</button><button class="btn btn-gold" type="submit" onclick="window._m='up'">Create Account</button></div><div id="amsg" style="margin-top:.9rem;color:var(--burg);font-weight:600"></div></form></div>`;
    return;
  }
  const c = defC, unl = (window.prog && window.prog[c.id]) || 1, dn = unl - 1, pct = Math.round((dn / Math.max(1, c.modules.length)) * 100);
  const chart = `<svg width="260" height="120" viewBox="0 0 260 120"><rect x="10" y="45" width="240" height="22" rx="11" fill="#EAE4D7" stroke="#D5CCB9"/><rect x="10" y="45" width="${Math.max(12, Math.round(240 * (pct / 100)))}" height="22" rx="11" fill="#5C1E28"/><text x="130" y="30" font-size="13" font-weight="bold" text-anchor="middle" fill="#162A24">${pct}% Mastery (${dn} / ${c.modules.length})</text><text x="130" y="92" font-size="11" text-anchor="middle" fill="#555D58">Active Stage: Module ${unl}</text></svg>`;
  app.innerHTML = `<span class="eye">Private Member Ledger</span><h1>My Account</h1><p class="lead">${window.user ? `Signed in as ${window.user.email}` : "Local Mode"}</p><div class="article"><span class="eye">Illustrative Telemetry</span><h2>Progress Overview</h2><div class="diagram">${chart}</div><h3 style="margin-top:1.4rem">Quiz Scores</h3><p style="color:var(--mut);font-size:.92rem">${Object.keys(window.scores || {}).length ? Object.entries(window.scores).map(([k, v]) => `<strong>${k.toUpperCase()}:</strong> ${v}`).join(" · ") : "No quizzes completed yet."}</p><div style="margin-top:1.4rem;display:flex;gap:.8rem"><a href="#lesson/${c.id}/${unl - 1}/0" class="btn">Resume Module ${unl} →</a>${window.user ? `<button class="btn" style="background:var(--green)" onclick="window._auth.signOut()">Sign Out</button>` : ""}</div></div>`;
}

async function doAuth(e) {
  e.preventDefault();
  const em = document.getElementById("a_em").value, pw = document.getElementById("a_pw").value;
  try {
    if (window._m === "up") await window._auth.createUserWithEmailAndPassword(em, pw);
    else await window._auth.signInWithEmailAndPassword(em, pw);
  } catch (err) { document.getElementById("amsg").textContent = err.message; }
}

function renderGrid(eye, t, s, items, p) {
  app.innerHTML = `<span class="eye">${eye}</span><h1>${t}</h1><p class="lead">${s}</p><div class="grid">${items.map(x => `<a href="#${p}/${x.id}" class="card"><div class="card-visual">${x.thumb}</div><div class="card-body"><span class="eye">${x.tag}</span><h3>${x.title}</h3><p style="color:var(--mut);font-size:.92rem;margin-top:.4rem">${x.hook}</p></div></a>`).join("")}</div>`;
}

function renderPost(it, bu, bt) {
  const secs = it.sections ? it.sections.map(s => `
    <h2>${s.heading}</h2>
    ${s.callout ? `<div class="exec-box"><strong>Executive Takeaway:</strong> ${s.callout}</div>` : ""}
    ${s.paragraphs.map(p => `<p>${p}</p>`).join("")}
    ${s.table ? `<table class="data-table"><thead><tr>${s.table.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>` : ""}
    ${s.svg ? `<div class="diagram">${s.svg}</div>` : ""}
  `).join("") : it.body.map(p => `<p>${p}</p>`).join("");

  app.innerHTML = `<a href="${bu}" class="back">${bt}</a>
    <div class="article">
      <span class="eye">${it.tag}</span><span class="read-time">${it.readTime || "15+ Min Deep Dive"}</span>
      <h1>${it.title}</h1>
      <p class="lead">${it.hook}</p>
      <div class="diagram">${it.svg}</div>
      ${secs}
      ${it.video ? `<div class="ref-box"><strong>Featured Documentary / Lecture:</strong> ${it.video}</div>` : ""}
      <div class="ref-box"><strong>Academic & Primary Research References:</strong><br>${it.refs.join("<br>")}</div>
    </div>`;
}
function renderLegal(key) {
  const doc = window.LEGAL[key];
  app.innerHTML = `<a href="#home" class="back">← Return to Entrance</a><div class="article"><span class="eye">${doc.tag}</span><h1>${doc.title}</h1><p class="lead">${doc.updated}</p>${doc.sections.map(s => `<h2>${s.h}</h2><p>${s.p}</p>`).join("")}</div>`;
}
window.addEventListener("hashchange", route);
route();

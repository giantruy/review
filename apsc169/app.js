/* APSC 169 study site: router and rendering */
(function(){
const UNITS = window.UNITS, G = window.GEN;
const $ = s => document.querySelector(s);
const main = $('#main'), side = $('#sidebar');
const LS = { get(k,d){ try{ return JSON.parse(localStorage.getItem('apsc169:'+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem('apsc169:'+k, JSON.stringify(v)); }catch(e){} } };
let done = LS.get('done', {});
const DIFF = {1:['easy','Easy'],2:['med','Medium'],3:['hard','Hard']};
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const imgs = (list, cls) => (list||[]).map(f=>`<img class="slide ${cls||''}" src="img/${f}" alt="${esc(f)}" loading="lazy">`).join('');

/* ---------- question card ---------- */
function qCard(q, n, o){
  o = o || {};
  const id = q.id || ('x'+Math.random());
  const tags = [];
  if(q.d) tags.push(`<span class="pill ${DIFF[q.d][0]}">${DIFF[q.d][1]}</span>`);
  if(q.off) tags.push('<span class="pill off">From course files</span>'); else tags.push('<span class="pill gen">Practice (generated)</span>');
  if(q.marks) tags.push(`<span class="pill marks">${q.marks} mark${q.marks>1?'s':''}</span>`);
  if(q.calc) tags.push('<span class="pill">2022-style calc</span>');
  const opts = q.opts ? `<ol class="opts" type="a">${q.opts.map((t,i)=>`<li><button data-i="${i}">${String.fromCharCode(97+i)}) ${t}</button></li>`).join('')}</ol>` : '';
  const solHdr = q.off ? (q.solOff ? 'Provided solution (course files)' : 'Worked solution (generated; no official key provided)') : 'Worked solution';
  const solCls = (q.off && q.solOff) ? '' : 'gen';
  const doneT = o.noDone ? '' : `<label class="done-toggle"><input type="checkbox" data-done="${id}" ${done[id]?'checked':''}> done</label>`;
  return `<article class="q ${done[id]?'done':''}" id="${id}" data-ans="${q.ans??''}">
    ${doneT}
    <div class="meta"><span class="num">${o.label||('Q'+n)}</span>${tags.join('')}</div>
    ${q.src?`<div class="src">Source: ${q.src}</div>`:''}
    ${q.title&&!q.src?`<div class="src">${q.title}</div>`:''}
    <div class="body">${q.q}</div>${imgs(q.img)}${opts}
    ${o.noSol?'':`<details class="sol"><summary>Show solution</summary><div class="solbody ${solCls}"><div class="solhdr">${solHdr}</div>${q.sol||''}${imgs(q.solImg)}</div></details>`}
  </article>`;
}
function wireCards(root, exam){
  root.querySelectorAll('.opts button').forEach(b=> b.onclick = ()=>{
    const card = b.closest('.q'), ans = card.dataset.ans, ol=b.closest('.opts');
    if(exam){ ol.querySelectorAll('button').forEach(x=>x.classList.remove('picked')); b.classList.add('picked'); return; }
    ol.querySelectorAll('button').forEach(x=>x.classList.remove('right','wrong','picked'));
    if(ans==='') { b.classList.add('picked'); return; }
    if(+b.dataset.i === +ans) b.classList.add('right'); else { b.classList.add('wrong'); ol.querySelector(`button[data-i="${ans}"]`).classList.add('right'); }
  });
  root.querySelectorAll('input[data-done]').forEach(c=> c.onchange = ()=>{
    const id=c.dataset.done; if(c.checked) done[id]=1; else delete done[id]; LS.set('done',done);
    c.closest('.q').classList.toggle('done',c.checked); renderSide(); });
}

/* ---------- sidebar ---------- */
function unitProg(u){ const t=u.qs.length, d=u.qs.filter(q=>done[q.id]).length; return [d,t]; }
function renderSide(){
  const cur = location.hash.slice(1) || 'home';
  let tot=0, dn=0;
  const unitLinks = UNITS.map(u=>{ const [d,t]=unitProg(u); tot+=t; dn+=d;
    return `<a href="#${u.id}" class="${cur===u.id?'active':''}">${u.num}. ${u.title}<span class="bar"><i style="width:${t?d/t*100:0}%"></i></span></a>`; }).join('');
  side.innerHTML = `<a href="#home" class="${cur==='home'?'active':''}">Home and how to use</a>
   <h5>Units (notes → questions)</h5>${unitLinks}
   <h5>Exam practice</h5>
   <a href="#mock" class="${cur==='mock'?'active':''}">Mock final exam (generator)</a>
   <a href="#challenge" class="${cur==='challenge'?'active':''}">Challenge problems (hard)</a>
   <a href="#papers" class="${cur==='papers'?'active':''}">Past papers by source</a>
   <h5>Reference</h5>
   <a href="#formulas" class="${cur==='formulas'?'active':''}">Formula sheet and tables</a>
   <a href="#coverage" class="${cur==='coverage'?'active':''}">Coverage checklist</a>`;
  $('#topProgress').textContent = `${dn}/${tot} questions done (${tot?Math.round(dn/tot*100):0}%)`;
}

/* ---------- pages ---------- */
function home(){
  main.innerHTML = `<h1>APSC 169 Final Review</h1>
  <p class="lead">Every unit starts with condensed <b>lecture notes</b> (with the key slides; click any image to enlarge), followed by <b>questions ordered easy → hard</b>. Questions taken verbatim from course files are tagged <span class="pill off">From course files</span>. Questions written to fill gaps are tagged <span class="pill gen">Practice (generated)</span>.</p>
  <div class="callout tip"><b>How to study:</b> attempt each question before clicking <b>Show solution</b>. Tick <b>done</b> to track progress (saved in this browser). Spread sessions over several days, then sit a timed <a href="#mock">mock final</a>.</div>
  <div class="callout trap"><b>Note:</b> there is no midterm file in the folder, so the mock final follows the style of the <b>2024 Example Final</b> (MCQ plus short answer) and the <b>2022 Practice Final</b>. Unit 17's calculations come from the 2022 version of the course. Check whether they are examinable this term.</div>
  <h2>Units</h2><div class="cards">${UNITS.map(u=>{const [d,t]=unitProg(u); return `<a class="card" href="#${u.id}"><b>${u.num}. ${u.title}</b><small>${u.lectures} · ${d}/${t} done</small></a>`;}).join('')}</div>
  <h2>Exam practice</h2><div class="cards">
   <a class="card" href="#mock"><b>Mock final exam</b><small>A fresh randomized exam every time: MCQs from every unit plus CPM, WDM and scenario short answers, with a 150-minute timer.</small></a>
   <a class="card" href="#challenge"><b>Challenge problems</b><small>Hard word problems, rarely tested points and easily confused concepts, plus random-variant generators.</small></a>
   <a class="card" href="#papers"><b>Past papers by source</b><small>Practice Final 2022, Example Final 2024, Network Flow Diagram, Solution Selection, CBA and DfE practice sets.</small></a></div>`;
}
let filt = {d:0, src:'all'};
function unitPage(u){
  const qs = u.qs.slice().sort((a,b)=>(a.d||2)-(b.d||2));
  const list = qs.filter(q=> (!filt.d || q.d===filt.d) && (filt.src==='all' || (filt.src==='off'?q.off:!q.off)));
  const i = UNITS.indexOf(u), prev = UNITS[i-1], next = UNITS[i+1];
  main.innerHTML = `<div class="unit-head"><h1>Unit ${u.num}: ${u.title}</h1>
    <span class="pill">${u.lectures}</span> ${u.files.map(f=>`<span class="pill">${esc(f)}</span>`).join('')}</div>
    <div class="notes"><h2>Notes</h2>${u.notes}
    ${u.figs&&u.figs.length?`<h3>Key slides</h3><div class="figs">${u.figs.map(([f,c])=>`<figure class="fig"><img src="img/${f}" alt="${esc(c)}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('')}</div>`:''}</div>
    <h2>Practice questions (${u.qs.length})</h2>
    <div class="toolbar">Difficulty: ${[0,1,2,3].map(d=>`<button class="chip ${filt.d===d?'on':''}" data-fd="${d}">${d?DIFF[d][1]:'All'}</button>`).join('')}
      &nbsp; Type: ${[['all','All'],['off','Course files'],['gen','Generated']].map(([k,l])=>`<button class="chip ${filt.src===k?'on':''}" data-fs="${k}">${l}</button>`).join('')}
      <button class="btn ghost" id="openAll">Show all solutions</button></div>
    ${list.map((q,k)=>qCard(q,k+1)).join('') || '<p class="small">No questions match this filter.</p>'}
    <div class="toolbar" style="justify-content:space-between;margin-top:30px">${prev?`<a class="btn" href="#${prev.id}">← ${prev.num}. ${prev.title}</a>`:'<span></span>'}${next?`<a class="btn" href="#${next.id}">${next.num}. ${next.title} →</a>`:`<a class="btn primary" href="#mock">Take a mock final →</a>`}</div>`;
  main.querySelectorAll('[data-fd]').forEach(b=>b.onclick=()=>{filt.d=+b.dataset.fd; unitPage(u);});
  main.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{filt.src=b.dataset.fs; unitPage(u);});
  $('#openAll').onclick = ()=>{ const ds=main.querySelectorAll('details.sol'); const open=![...ds].every(d=>d.open); ds.forEach(d=>d.open=open); };
  wireCards(main);
}

/* ---------- mock exam ---------- */
let timerId = null;
function mock(){
  const st = LS.get('mockopts', {calc:false});
  main.innerHTML = `<h1>Mock Final Exam</h1>
  <p class="lead">Each exam is randomly assembled from every unit: about 25 MCQs (at least one per unit, including freshly generated CPM, satisfaction, risk and CLD items) plus short-answer problems (a CPM network, a WDM, and scenario questions on specifications, risk or ethics, and LCA, systems or engagement). The format follows the 2024 Example Final. Allow <b>150 minutes</b>.</p>
  <div class="examhdr toolbar">
    <label><input type="checkbox" id="calcOpt" ${st.calc?'checked':''}> Include 2022-style calculations (PV, mass balance, cancer risk, carbon)</label>
    <label>Seed <input id="seed" type="number" style="width:110px" value="${Math.floor(Math.random()*1e6)}"></label>
    <button class="btn primary" id="gen">Generate exam</button></div>
  <div id="exam"></div>`;
  $('#gen').onclick = ()=>{ const calc=$('#calcOpt').checked; LS.set('mockopts',{calc}); buildExam(+$('#seed').value||1, {calc}); };
}
function buildExam(seed, opts){
  const ex = G.buildMock(seed, opts);
  const mcqMarks = ex.mcq.reduce((s,q)=>s+(q.marks||1),0), saMarks = ex.sa.reduce((s,q)=>s+(q.marks||0),0);
  const box = $('#exam');
  box.innerHTML = `<div class="examhdr toolbar" style="position:sticky;top:53px;z-index:5">
     <b>Exam #${seed}</b> · ${ex.mcq.length} MCQ (${mcqMarks} marks) + ${ex.sa.length} short answer (${saMarks} marks)
     <span style="margin-left:auto" class="timer" id="timer">150:00</span>
     <button class="btn" id="pause">Pause</button><button class="btn primary" id="submit">Submit and grade</button></div>
   <h2>Part A: Multiple choice</h2>
   ${ex.mcq.map((q,i)=>qCard(Object.assign({},q,{d:0}),i+1,{noDone:true,noSol:true,label:'A'+(i+1)})).join('')}
   <h2>Part B: Short answer</h2><p class="small">Write your answers on paper. After submitting, compare with the model solutions and self-mark.</p>
   ${ex.sa.map((q,i)=>qCard(Object.assign({},q,{d:0,src:q.title}),i+1,{noDone:true,noSol:true,label:'B'+(i+1)})).join('')}
   <div id="result"></div>`;
  box.querySelectorAll('.q .meta .pill.gen, .q .meta .pill.off').forEach(p=>p.remove());
  wireCards(box, true);
  let left = 150*60, paused=false; clearInterval(timerId);
  const tick=()=>{ const m=Math.floor(left/60), s=left%60; const t=$('#timer'); if(!t){clearInterval(timerId);return;} t.textContent=`${m}:${String(s).padStart(2,'0')}`; if(left<=0){clearInterval(timerId); grade();} };
  timerId=setInterval(()=>{ if(!paused){ left--; tick(); } },1000);
  $('#pause').onclick=()=>{ paused=!paused; $('#pause').textContent=paused?'Resume':'Pause'; };
  $('#submit').onclick=grade;
  function grade(){
    clearInterval(timerId);
    let got=0; const miss={}; const cards=box.querySelectorAll('.q');
    ex.mcq.forEach((q,i)=>{ const c=cards[i]; const ol=c.querySelector('.opts'); const pk=ol.querySelector('.picked'); const m=q.marks||1;
      ol.querySelectorAll('button').forEach(b=>b.classList.remove('picked'));
      if(pk && +pk.dataset.i===q.ans){ got+=m; pk.classList.add('right'); }
      else { if(pk) pk.classList.add('wrong'); ol.querySelector(`button[data-i="${q.ans}"]`).classList.add('right'); miss[q.unit]=(miss[q.unit]||0)+1; }
      c.insertAdjacentHTML('beforeend', `<details class="sol"><summary>Show solution</summary><div class="solbody ${q.solOff?'':'gen'}">${q.sol}${imgs(q.solImg)}</div></details>`); });
    ex.sa.forEach((q,i)=>{ cards[ex.mcq.length+i].insertAdjacentHTML('beforeend', `<details class="sol"><summary>Show model solution</summary><div class="solbody gen">${q.sol}</div></details>`); });
    const pct = Math.round(got/mcqMarks*100);
    const keys=Object.keys(miss);
    $('#result').innerHTML = `<div class="score">Part A: ${got} / ${mcqMarks} (${pct}%). Self-mark Part B out of ${saMarks} using the model solutions.</div>`+
      (keys.length? '<p><b>Review these units (wrong or blank):</b> '+keys.map(k=>{const u=UNITS.find(x=>x.id===k); return u?`<a href="#${k}">${u.num}. ${u.title}</a> (${miss[k]})`:k;}).join(', ')+'</p>' : '<p>Perfect on Part A. Try the <a href="#challenge">challenge problems</a>.</p>');
    $('#submit').disabled=true; $('#pause').disabled=true;
    $('#result').scrollIntoView({behavior:'smooth'});
  }
}

/* ---------- challenge ---------- */
function challenge(){
  const order = UNITS.map(u=>u.id);
  const list = G.CHALLENGE.slice().sort((a,b)=>order.indexOf(a.unit)-order.indexOf(b.unit));
  main.innerHTML = `<h1>Challenge Problems</h1>
  <p class="lead">Extra-hard word problems, rarely tested details and easily confused concepts. All are solvable with course material. Each one names its home unit.</p>
  <h2>Random variant generators</h2><div class="toolbar">${G.CHALLENGE_GENS.map(g=>`<button class="btn" data-g="${g.key}">${g.title}</button>`).join('')}</div>
  <div id="genOut"></div>
  <h2>Problem set (${list.length})</h2>
  ${list.map((c,i)=>{const u=UNITS.find(x=>x.id===c.unit); return qCard(Object.assign({},c,{off:false,src:(u?'Unit '+u.num+': '+u.title:'')+' · '+c.title}),i+1);}).join('')}`;
  main.querySelectorAll('[data-g]').forEach(b=> b.onclick = ()=>{
    const g=G.CHALLENGE_GENS.find(x=>x.key===b.dataset.g); const seed=Math.floor(Math.random()*1e9);
    const q=g.fn(G.rng(seed)); const out=$('#genOut');
    out.innerHTML = qCard(Object.assign({id:'gen-'+seed, d:3, off:false, src:q.title+' · variant #'+seed}, q), 0, {noDone:true, label:'Variant'});
    wireCards(out); });
  wireCards(main);
}

/* ---------- past papers ---------- */
function papers(){
  const groups = {};
  UNITS.forEach(u=>u.qs.forEach(q=>{ if(!q.off||!q.src) return; const k=q.src.replace(/\s*(Q\d.*|Short Answer.*|,? slide.*|Slide.*|page.*)$/i,'').replace(/\s+\(V\d.*\)$/,'').trim(); (groups[k]=groups[k]||[]).push([u,q]); }));
  const keys = Object.keys(groups).sort((a,b)=> rank(a)-rank(b) || a.localeCompare(b));
  function rank(k){ return /Example Final/.test(k)?0:/Practice Final/.test(k)?1:/Practice Questions/.test(k)?2:3; }
  main.innerHTML = `<h1>Past Papers and Practice Sets by Source</h1><p class="lead">The same course-file questions as in the units, grouped by the document they came from. Use this to work through one paper at a time.</p>
  <div class="toolbar">${keys.map((k,i)=>`<a class="chip" href="#papers" data-jump="pg${i}">${esc(k)} (${groups[k].length})</a>`).join('')}</div>
  ${keys.map((k,i)=>`<h2 id="pg${i}">${esc(k)}</h2>`+groups[k].map(([u,q],j)=>qCard(Object.assign({},q,{src:q.src+' → Unit '+u.num}),j+1)).join('')).join('')}`;
  main.querySelectorAll('[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView();});
  wireCards(main);
}

/* ---------- formulas ---------- */
function formulas(){
  main.innerHTML = `<h1>Formula Sheet and Reference</h1>
  <div class="notes">
  <h3>Project management (CPM)</h3><div class="formula">Forward pass:  ES = max(EF of predecessors),  EF = ES + duration
Backward pass: LF = min(LS of successors),  LS = LF − duration
Total float = LS − ES = LF − EF      Critical path: float = 0 (longest path)</div>
  <h3>Solution selection</h3><div class="formula">Linear satisfaction:  Score = (P − Min ST) / (Max ST − Min ST) × 100   (clamp 0–100)
WDM total = Σ (weightᵢ × scoreᵢ)
Summation (normalized):  minimize → 1 − x/max ;  maximize → x/max ;  weighted: Σ wᵢ·nᵢ</div>
  <h3>Risk</h3><div class="formula">Risk = Likelihood (1–5) × Severity/Consequence (1–5)      Strategies: avoid · mitigate · transfer · accept</div>
  <h3>Stakeholder salience</h3><div class="formula">Attributes: Power · Legitimacy · Urgency   →  salience 0–3</div>
  <h3>Sustainability</h3><div class="formula">IPAT:  I = P × A × T
Kaya:  C = Pop × (GDP/Pop) × (PE/GDP) × (C/PE);  r = Σ rᵢ;  C(t) = C₀e^(rt);  cumulative = (C₀/r)(e^(rT) − 1)
HDI = (LEI × EI × II)^(1/3)</div>
  <h3>CLDs</h3><div class="formula">Even number of (−) links → Reinforcing (R);   odd → Balancing (B);   ‖ = delay</div>
  <h3>2022-style calculations (Unit 17)</h3><div class="formula">P = F(1+i)^−n      P = U[(1+i)^n − 1]/[i(1+i)^n]
ΣQᵢCᵢ = Q_F·C_F,   ΣQᵢ = Q_F
CDI = C × Intake / BW (lifetime)   Risk = PF × CDI   Cases/yr = Risk × Pop / 70
HHV = 53.5(F + 3.6CP) + 372 PLR   LHV = HHV − 2440(W + 9H)   kWh = LHV / heat rate
CH₄ carbon intensity = (12/16)/50.02 kJ/g = 15.0 gC/MJ</div></div>
  <h2>Official 2022 formula sheet and tables</h2><p class="small">From the Practice Final Exam (2022). Click to enlarge.</p>
  ${imgs(['pf_formula_p9.jpg','pf_formula_p10.jpg','pf_formula_p11.jpg','pf_formula_p12.jpg'])}`;
}

/* ---------- coverage ---------- */
function coverage(){
  const rows = [
   ['APSC 169 Lecture 1–2','Course intro, engineering & design process','Unit 1'],['Lecture 3','Design problem, stakeholders, salience','Unit 2'],['Lecture 4–5','Needs, specs, WBS, AON/AOA, CPM, Gantt','Units 2–3'],
   ['Lecture 6','Ideation','Unit 4'],['Lecture 7','Screening, ranking, WDM, sensitivity','Unit 5'],['Lecture 8','Prototyping','Unit 6'],['Lecture 9–10','Teamwork, EDI, hybrid work','Unit 7'],
   ['Lecture 10–11 risk slides','Risk management','Unit 8'],['Lecture 11','Sustainability, SDGs, planetary boundaries, HDI, IPAT','Unit 9'],['Lecture 12–13','Systems thinking, scale, CLDs','Unit 10'],
   ['Lecture 14 + ILCD Handbook + openLCA video','LCA, SLCA','Unit 11'],['Lecture 15','Profession, licensure, GAs','Unit 12'],['Lecture 16–17 (+V2)','Ethics, theories, case studies','Unit 13'],
   ['Lecture 18','Engagement, inclusion, community capitals','Unit 14'],['Lecture 19','Decolonization & Indigenization','Unit 15'],['Lecture 20–21','Lifelong learning','Unit 16'],
   ['Example Final 2024 (V1 & V2)','All MCQs + short answers placed by topic','Units 1–17 · Papers'],['Practice Final Exam 2022 + Answer Key','MCQ 1–24, SA 1–5','Units 2, 9, 11, 13, 15, 17'],
   ['Network Flow Diagram practice + solutions','Q1–Q3','Unit 3'],['Solution Selection practice','Q1–Q2','Unit 5'],['Practice Q&S Cost Benefit Analysis','Q1–Q2','Unit 17'],['Practice Q&S Design for Environment','Q1–Q9','Unit 17']];
  main.innerHTML = `<h1>Coverage Checklist</h1><p class="lead">Every course file in the folder and where it appears on this site.</p>
  <table class="cov"><tr><th>File</th><th>Topics</th><th>Where</th></tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>
  <h2>Question counts</h2><table><tr><th>Unit</th><th>Total</th><th>From course files</th><th>Generated</th><th>Easy / Med / Hard</th></tr>
  ${UNITS.map(u=>`<tr><td><a href="#${u.id}">${u.num}. ${u.title}</a></td><td>${u.qs.length}</td><td>${u.qs.filter(q=>q.off).length}</td><td>${u.qs.filter(q=>!q.off).length}</td><td>${[1,2,3].map(d=>u.qs.filter(q=>q.d===d).length).join(' / ')}</td></tr>`).join('')}</table>
  <div class="callout trap"><b>Known issues in the source files:</b><ul><li>No midterm file exists, so the mock final follows the Example Final 2024 and Practice Final 2022 styles.</li><li>DfE Q2(b): the key's load sum should be 85,000 mg/day, not 8,500, which gives 571 L/day instead of 883.67 L/day. Both are shown.</li><li>Practice Final SA Q3: the handwritten key shows "16" where the question says $10. The PV = −$22.81 result uses $10.</li></ul></div>`;
}

/* ---------- router ---------- */
function route(){
  const h = location.hash.slice(1) || 'home';
  clearInterval(timerId);
  const u = UNITS.find(x=>x.id===h);
  if(u){ if(route.last!==h) filt={d:0,src:'all'}; unitPage(u); }
  else ({mock,challenge,papers,formulas,coverage}[h] || home)();
  route.last = h;
  renderSide(); side.classList.remove('open'); window.scrollTo(0,0); main.focus({preventScroll:true});
}
window.addEventListener('hashchange', route);
$('#menuBtn').onclick = ()=> side.classList.toggle('open');
const lb = $('#lightbox');
document.addEventListener('click', e=>{
  const im = e.target.closest('img.slide, .fig img');
  if(im){ lb.querySelector('img').src = im.src; lb.querySelector('p').textContent = im.alt; lb.hidden=false; return; }
  if(e.target.closest('#lightbox')) lb.hidden = true;
});
document.addEventListener('keydown', e=>{ if(e.key==='Escape') lb.hidden=true; });
route();
})();

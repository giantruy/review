{
const D=window.DATA, G=window.GEN;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DIFF=['','Easy','Medium','Hard','Max'];
const KIND={hw:'Homework',tut:'Tutorial',mt:'Midterm',wp:'Word problem',gen:'Generated'};
/* ---------- storage ---------- */
const store={get(k,d){try{const v=localStorage.getItem('apsc172:'+k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{localStorage.setItem('apsc172:'+k,JSON.stringify(v));}catch(e){}}};
let prog=store.get('progress',{});
const setProg=(id,v)=>{if(prog[id]===v)delete prog[id];else prog[id]=v;store.set('progress',prog);};
/* ---------- question index ---------- */
const TOP={},UNIT={},ORDER=[];
D.units.forEach((u,ui)=>{UNIT[u.id]=u;u.topics.forEach((t,ti)=>{TOP[t.id]={...t,unit:u,ui,ti,qs:[]};ORDER.push(t.id);});});
const Q={};
D.questions.forEach((q,i)=>{q.i=i;Q[q.id]=q;TOP[q.t].qs.push(q);});
G.PRACTICE.forEach((p,i)=>{const q={id:`gen-${p.t}-${i}`,u:p.t.slice(0,2),t:p.t,src:'Generated practice (not from the course files)',kind:'gen',diff:p.d,html:p.q,sh:p.s,sk:'generated',q:[],s:[],i:10000+i};Q[q.id]=q;TOP[p.t].qs.push(q);});
const kindRank={hw:1,tut:2,mt:3,wp:4,gen:1.5};
ORDER.forEach(t=>TOP[t].qs.sort((a,b)=>a.diff-b.diff||kindRank[a.kind]-kindRank[b.kind]||a.i-b.i));
const est=q=>q.mc?3:q.marks?Math.max(3,Math.round(q.marks*1.6)):[0,3,6,10,15][q.diff];
const img=(p,cls='')=>{const d=D.dims[p]||[1000,300];const pk=!!(window.PK&&PK.m[p]!==undefined);return `<img ${pk?`data-pk="${esc(p)}"`:`src="${esc(p)}"`} width="${d[0]}" height="${d[1]}" decoding="async" alt="" class="${cls}">`;};
/* ---------- math ---------- */
/* question/solution images are bundled per topic (p/<topic>.json, base64); decoded to blob URLs on demand */
const packP={};function pack(i){return packP[i]||(packP[i]=fetch(PK.packs[i]).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).catch(e=>{delete packP[i];throw e;}));}
const blobU={};function b64blob(s){const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return URL.createObjectURL(new Blob([u],{type:'image/webp'}));}
function hydrate(root){if(!window.PK)return;root.querySelectorAll('img[data-pk]:not([src])').forEach(im=>{const n=im.dataset.pk,i=PK.m[n];if(i===undefined)return;if(blobU[n]){im.src=blobU[n];return;}
  pack(i).then(d=>{blobU[n]=blobU[n]||b64blob(d[n]);im.src=blobU[n];}).catch(()=>{im.alt='Image failed to load. Reload the page.';});});}
new MutationObserver(()=>hydrate(document.getElementById('view'))).observe(document.getElementById('view'),{childList:true,subtree:true});
function math(el){if(window.renderMathInElement){try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});}catch(e){}}else{pendingMath.push(el);}}
const pendingMath=[];
/* ---------- question card ---------- */
const FILES=D.files||[];
const fileUrl=(o)=>`${FILES[o[0]].f}#page=${o[1]}`;
function fileLinks(q){if(!q.of)return '';
  let h=`<a class="btn ghost flink" href="${fileUrl(q.of)}" target="_blank" rel="noopener" title="${esc(FILES[q.of[0]].name)}">Open file · p. ${q.of[1]}</a>`;
  if(q.osf)h+=`<a class="btn ghost flink" href="${fileUrl(q.osf)}" target="_blank" rel="noopener" title="${esc(FILES[q.osf[0]].name)}">Solution file · p. ${q.osf[1]}</a>`;
  return h;}
function solLabel(q){
  if(q.kind==='gen'||q.sk==='generated')return ['gen','Generated solution — written for this site (no official solution in the course files). Checked step by step.'];
  if(q.sk==='answer')return ['','Official answer from the homework appendix (final answers only).'];
  if(q.kind==='mt'&&q.note)return ['','Official marking key.'];
  return ['','Official solution from the course files.'];
}
function card(q,opts={}){
  const st=prog[q.id]||'',T=TOP[q.t];
  const body=q.html?`<div class="html">${q.html}</div>`:(q.q||[]).map(p=>img(p)).join('');
  const [lc,lt]=solLabel(q);
  let sol=`<div class="lab ${lc}">${esc(lt)}</div>`;
  if(q.note)sol+=`<p class="note">${q.note}</p>`;
  sol+=(q.s||[]).map(p=>img(p)).join('');
  if(q.sh&&q.kind!=='gen'&&q.sk!=='generated')sol+=`<div class="lab gen" style="margin-top:10px">Explanation (generated)</div>`;
  if(q.sh)sol+=`<div class="html">${q.sh}</div>`;
  return `<article class="qc ${st}" data-id="${esc(q.id)}">
  <div class="qh"><span class="pill d${q.diff}"><span class="dots">${'●'.repeat(q.diff)}${'○'.repeat(4-q.diff)}</span>${DIFF[q.diff]}</span>
  <span class="tag ${q.kind==='gen'||q.kind==='ch'?'gen':''}">${KIND[q.kind]}</span>${q.rec?'<span class="tag">Recommended (boxed)</span>':''}
  <span class="src">${opts.topic?`<a href="#${q.t}">${esc(T.title)}</a> · `:''}${esc(q.src)}</span><span class="min">~${est(q)} min</span></div>
  <div class="qb">${body}</div>
  <div class="sol">${sol}</div>
  <div class="qf"><button class="btn ghost" data-a="sol">Show solution</button>${fileLinks(q)}<span class="sp"></span>
  <button class="mk ${st==='ok'?'on':''}" data-a="mk" data-v="ok">Got it</button><button class="mk ${st==='miss'?'on':''}" data-a="mk" data-v="miss">Missed</button><button class="mk ${st==='rev'?'on':''}" data-a="mk" data-v="rev">Review later</button></div></article>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;const c=b.closest('.qc');if(!c)return;const id=c.dataset.id;
  if(b.dataset.a==='sol'){c.classList.toggle('open');b.textContent=c.classList.contains('open')?'Hide solution':'Show solution';if(c.classList.contains('open'))math($('.sol',c));}
  if(b.dataset.a==='mk'){setProg(id,b.dataset.v);const v=prog[id]||'';c.classList.remove('ok','miss','rev');if(v)c.classList.add(v);$$('.mk',c).forEach(m=>m.classList.toggle('on',m.dataset.v===v));tree();}
});
/* ---------- sidebar ---------- */
let query='';
function tree(){
  const q=query.toLowerCase();
  $('#tree').innerHTML=D.units.map(u=>{
    const items=u.topics.filter(t=>!q||t.title.toLowerCase().includes(q)||u.title.toLowerCase().includes(q)).map(t=>{
      const qs=TOP[t.id].qs,ok=qs.filter(x=>prog[x.id]==='ok').length;
      return `<a class="tp ${location.hash==='#'+t.id?'on':''}" href="#${t.id}"><span>${esc(t.title)}</span><i>${ok}/${qs.length}</i></a><div class="meter"><span style="width:${qs.length?ok/qs.length*100:0}%"></span></div>`;}).join('');
    return items?`<div class="unit"><b>${esc(u.title)}</b>${items}</div>`:'';}).join('')+(q?`<div class="unit"><a class="tp" href="#search"><span>Search all questions for “${esc(query)}”</span></a></div>`:'');
}
$('#search').addEventListener('input',e=>{query=e.target.value.trim();tree();});
$('#search').addEventListener('keydown',e=>{if(e.key==='Enter'&&query){location.hash='#search';if(location.hash==='#search')route();}});
$('#menuBtn').addEventListener('click',()=>document.body.classList.toggle('nav'));
/* ---------- topic view ---------- */
let tf={d:0,k:'',rec:false,hide:false,n:15};
function topicView(id){
  const T=TOP[id],u=T.unit,idx=ORDER.indexOf(id),prev=ORDER[idx-1],next=ORDER[idx+1];
  const notes=T.notes.length?`<details class="notes" open><summary><span>In-class notes · ${esc(T.title)}</span><span class="kick">${T.notes.length} page section${T.notes.length>1?'s':''} · tap to fold</span></summary><div class="pages">${T.notes.map(p=>img(p)).join('')}</div></details>`:'';
  const c={};T.qs.forEach(q=>{c[q.kind]=(c[q.kind]||0)+1;});
  $('#view').innerHTML=`<p class="kick">${esc(u.title)} · Topic ${T.ti+1} of ${u.topics.length}</p><h2 class="title">${esc(T.title)}</h2>
  <p class="lede">Read the lecture notes first, then work the questions below — they run from easy to max. ${T.qs.length} questions: ${Object.entries(c).map(([k,v])=>`${v} ${KIND[k].toLowerCase()}`).join(', ')}.</p>
  ${notes}
  <div class="sec"><h3>Practice: ${esc(T.title)}</h3><span class="kick" id="cnt"></span></div>
  <div class="filters"><div class="row" id="fd">${['All','Easy','Medium','Hard','Max'].map((x,i)=>`<button class="chip ${tf.d===i?'on':''}" data-d="${i}">${x}</button>`).join('')}</div>
  <div class="row" style="margin-top:6px" id="fk"><button class="chip ${!tf.k?'on':''}" data-k="">All sources</button>${Object.keys(c).map(k=>`<button class="chip ${tf.k===k?'on':''}" data-k="${k}">${KIND[k]}</button>`).join('')}
  <button class="chip ${tf.rec?'on':''}" data-x="rec">Recommended only</button><button class="chip ${tf.hide?'on':''}" data-x="hide">Hide “got it”</button></div></div>
  <div id="ql"></div>
  <div class="pager">${prev?`<a href="#${prev}"><small>Previous topic</small>${esc(TOP[prev].title)}</a>`:''}${next?`<a href="#${next}" style="text-align:right"><small>Next topic</small>${esc(TOP[next].title)}</a>`:''}</div>`;
  const draw=()=>{
    const list=T.qs.filter(q=>(!tf.d||q.diff===tf.d)&&(!tf.k||q.kind===tf.k)&&(!tf.rec||q.rec)&&(!tf.hide||prog[q.id]!=='ok'));
    $('#cnt').textContent=`${list.length} shown`;
    $('#ql').innerHTML=list.slice(0,tf.n).map(q=>card(q)).join('')+(list.length>tf.n?`<p style="text-align:center"><button class="btn ghost" id="more">Show ${Math.min(15,list.length-tf.n)} more (${list.length-tf.n} left)</button></p>`:'')+(list.length?'':'<p class="empty">No questions match these filters.</p>');
    const m=$('#more');if(m)m.onclick=()=>{tf.n+=15;draw();};
    math($('#ql'));
  };
  $('#fd').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;tf.d=+b.dataset.d;tf.n=15;$$('#fd .chip').forEach(x=>x.classList.toggle('on',x===b));draw();};
  $('#fk').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){tf[b.dataset.x]=!tf[b.dataset.x];b.classList.toggle('on');}else{tf.k=b.dataset.k;$$('#fk [data-k]').forEach(x=>x.classList.toggle('on',x===b));}tf.n=15;draw();};
  draw();
}
/* ---------- planner ---------- */
const WEIGHT={u1:0.8,u2:1,u3:1.1,u4:1.35,u5:1.35}; // final covers everything; modules 4-5 weren't on a midterm yet
function todayStr(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function daysLeft(ex){const [y,m,d]=ex.split('-').map(Number);const t=new Date();const a=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((new Date(y,m-1,d)-a)/864e5);}
let plan=store.get('plan',{exam:'2026-12-14',day:0,min:60,ids:[],mockFirst:false});
function autoDay(){const n=daysLeft(plan.exam);return n>=3?1:n===2?2:3;}
function topicStats(t){const qs=TOP[t].qs;let ok=0,miss=0,rev=0;qs.forEach(q=>{const v=prog[q.id];if(v==='ok')ok++;else if(v==='miss')miss++;else if(v==='rev')rev++;});return {ok,miss,rev,n:qs.length};}
function buildSession(day,budget){
  const out=[];let used=0;const add=q=>{if(!q||out.includes(q.id))return false;const m=est(q);if(used+m>budget+2)return false;out.push(q.id);used+=m;return true;};
  const notOk=q=>prog[q.id]!=='ok';
  const score=t=>{const s=topicStats(t);const tried=s.ok+s.miss;return (s.miss*2+(tried?0:1.5)-s.ok*0.6)*WEIGHT[t.slice(0,2)];};
  if(day===1){
    const ts=ORDER.slice().sort((a,b)=>topicStats(a).ok-topicStats(b).ok||ORDER.indexOf(a)-ORDER.indexOf(b));
    for(let pass=0;pass<4&&used<budget;pass++)for(const t of ts){
      const c=TOP[t].qs.filter(q=>notOk(q)&&q.diff<=2&&!out.includes(q.id));
      const best=c.find(q=>q.kind==='mt')||c.find(q=>q.rec)||c.find(q=>q.kind==='tut')||c[Math.floor(c.length/2)];
      add(best);if(used>=budget)break;}
    out.sort((a,b)=>ORDER.indexOf(Q[a].t)-ORDER.indexOf(Q[b].t));
  }else if(day===2){
    Object.values(Q).filter(q=>prog[q.id]==='miss').forEach(add);
    const ts=ORDER.slice().sort((a,b)=>score(b)-score(a));
    for(let pass=0;pass<3&&used<budget;pass++)for(const t of ts){
      const c=TOP[t].qs.filter(q=>notOk(q)&&q.diff>=3&&!out.includes(q.id));
      add(c.find(q=>q.kind==='wp'||q.kind==='mt')||c[0]);if(used>=budget)break;}
  }else{
    Object.keys(prog).filter(id=>Q[id]&&(prog[id]==='miss'||prog[id]==='rev')).forEach(id=>add(Q[id]));
    const mcs=D.questions.filter(q=>q.mc&&notOk(q));
    const ts=ORDER.slice().sort((a,b)=>score(b)-score(a));
    for(const t of ts){add(TOP[t].qs.find(q=>notOk(q)&&q.diff>=3&&!out.includes(q.id)));if(used>=budget)break;}
    G.util.shuffle(mcs).forEach(q=>{if(used<budget)add(q);});
  }
  return {ids:out,used};
}
const DAYINFO={1:['Day 1 · Cover everything','One question per topic across all 5 modules, mostly easy/medium, preferring real midterm and boxed (recommended) questions. Goal: find your weak spots.'],
2:['Day 2 · Fix weak spots','Re-tries everything you marked “Missed”, then hard questions (word problems, long-answer midterm questions, stage-3 homework) from your weakest topics. Modules 4–5 are weighted higher: they were not on a midterm.'],
3:['Day 3 · Exam simulation','Sit a timed mock final if you have an hour or more, then review everything marked “Missed” or “Review later”, plus quick-fire multiple choice.']};
function planView(){
  const n=daysLeft(plan.exam),day=plan.day||autoDay();
  const tot=Object.keys(Q).length,ok=Object.values(prog).filter(v=>v==='ok').length,miss=Object.values(prog).filter(v=>v==='miss').length;
  $('#view').innerHTML=`<p class="kick">APSC 172 · Engineering Analysis I</p><h2 class="title">Final exam study planner</h2>
  <div class="card hero"><div><div class="count">${n<0?'Done':n===0?'Today':n}</div><div class="kick">${n>0?`day${n===1?'':'s'} until the exam`:''}</div></div>
   <div><label class="kick" for="exd">Exam date</label><div class="row"><input id="exd" type="date" value="${plan.exam}" style="min-height:44px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--paper)">
   <span class="kick">${ok} of ${tot} questions marked “Got it”, ${miss} missed.</span></div>
   <div class="bar" style="margin-top:10px"><span class="g" style="width:${ok/tot*100}%"></span><span class="r" style="width:${miss/tot*100}%"></span></div></div></div>
  <div class="days">${[1,2,3].map(d=>`<button class="day ${d===day?'on':''}" data-day="${d}"><b>${DAYINFO[d][0]}</b><span>${d===autoDay()?'Suggested for today':''}</span></button>`).join('')}</div>
  <p class="lede">${DAYINFO[day][1]}</p>
  <div class="card"><b>How much time do you have right now?</b><div class="row" style="margin-top:10px" id="mins">${[15,30,45,60,90,120,180].map(m=>`<button class="chip ${plan.min===m?'on':''}" data-m="${m}">${m<60?m+' min':m/60+' h'}</button>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn" id="build">Suggest questions</button>${day===3&&plan.min>=60?`<a class="btn ghost" href="#mock" style="text-decoration:none;display:inline-flex;align-items:center">Start a timed mock final first</a>`:''}</div></div>
  <div id="sess"></div>
  <div class="sec"><h3>Progress and coverage</h3><span class="kick">Every topic has notes and practice</span></div>
  <div class="card" style="overflow-x:auto"><table class="tbl"><thead><tr><th>Topic</th><th>Notes</th><th class="n">Questions</th><th class="n">Got it</th><th class="n">Missed</th></tr></thead><tbody>
  ${D.units.map(u=>`<tr><th colspan="5" style="padding-top:14px">${esc(u.title)}</th></tr>`+u.topics.map(t=>{const s=topicStats(t.id);return `<tr><td><a href="#${t.id}">${esc(t.title)}</a></td><td>${t.notes.length?'Yes':'—'}</td><td class="n">${s.n}</td><td class="n">${s.ok}</td><td class="n" style="color:${s.miss?'var(--red)':'inherit'}">${s.miss}</td></tr>`;}).join('')).join('')}
  </tbody></table></div>
  <div class="legend"><span><span class="pill d1">●○○○ Easy</span></span><span><span class="pill d2">●●○○ Medium</span></span><span><span class="pill d3">●●●○ Hard</span></span><span><span class="pill d4">●●●● Max</span></span><span>Your marks are saved in this browser only.</span></div>`;
  $('#exd').onchange=e=>{if(e.target.value){plan.exam=e.target.value;plan.day=0;store.set('plan',plan);planView();}};
  $$('.day').forEach(b=>b.onclick=()=>{plan.day=+b.dataset.day;store.set('plan',plan);planView();});
  $('#mins').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;plan.min=+b.dataset.m;store.set('plan',plan);planView();};
  $('#build').onclick=()=>{const s=buildSession(day,plan.min);plan.ids=s.ids;plan.used=s.used;plan.forDay=day;store.set('plan',plan);drawSess();$('#sess').scrollIntoView({behavior:'smooth'});};
  drawSess();
}
function drawSess(){
  const el=$('#sess');if(!el)return;const ids=(plan.ids||[]).filter(id=>Q[id]);
  if(!ids.length){el.innerHTML='';return;}
  const done=ids.filter(id=>prog[id]).length;
  el.innerHTML=`<div class="sec"><h3>Your session · ${ids.length} questions · ~${plan.used||0} min</h3><span class="kick">${done} marked so far · ${DAYINFO[plan.forDay||1][0]}</span></div>${ids.map(id=>card(Q[id],{topic:true})).join('')}`;
  math(el);
}
/* ---------- mock final ---------- */
const LENS={short:{name:'Short (≈40 min)',min:40,mc:6,sa:3,la:1},mid:{name:'Midterm length (80 min)',min:80,mc:10,sa:5,la:2},final:{name:'Final length (≈150 min)',min:150,mc:14,sa:8,la:4}};
let mock=null,timerId=null;
function pickTemplates(type,n){
  const pool=G.MOCK.filter(t=>t.type===type),byU={};pool.forEach(t=>{(byU[t.t.slice(0,2)]=byU[t.t.slice(0,2)]||[]).push(t);});
  Object.values(byU).forEach(a=>a.sort(()=>Math.random()-.5));
  const units=Object.keys(byU),out=[];
  G.util.shuffle(units).forEach(u=>{if(out.length<n&&byU[u].length)out.push(byU[u].shift());});
  while(out.length<n){const av=units.filter(u=>byU[u].length);if(!av.length)break;
    const w=av.map(u=>WEIGHT[u]),s=w.reduce((a,b)=>a+b);let r=Math.random()*s,k=0;while(r>w[k]){r-=w[k];k++;}out.push(byU[av[k]].shift());}
  return out;
}
function newMock(len){
  const L=LENS[len];const items=[];
  ['mc','sa','la'].forEach(ty=>pickTemplates(ty,L[ty]).forEach(t=>{const o=t.g();items.push({ty,t:t.t,marks:ty==='mc'?2:t.marks,...o,pick:null,self:null});}));
  mock={len,items,left:L.min*60,run:false,done:false};
}
function mockView(){
  const len=mock?mock.len:'mid';
  if(!mock){$('#view').innerHTML=`<p class="kick">Generated in the style of your two midterms</p><h2 class="title">Mock final exam</h2>
  <p class="lede">Every mock is freshly generated with new numbers. Questions copy the midterms' format — multiple choice (2 marks), short answer (3 marks) and applied long-answer engineering problems — and cover all five modules, weighted toward modules 4 and 5. Solutions are generated and shown after you submit or per question.</p>
  <div class="card"><b>Length</b><div class="row" style="margin-top:10px" id="lens">${Object.entries(LENS).map(([k,v])=>`<button class="chip ${k==='mid'?'on':''}" data-l="${k}">${v.name}</button>`).join('')}</div>
  <p class="kick" style="margin-top:10px">Closed book: keep the course formula sheet open in another tab (Formula sheet).</p><button class="btn" id="go" style="margin-top:8px">Generate exam</button></div>`;
  let sel='mid';$('#lens').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;sel=b.dataset.l;$$('#lens .chip').forEach(x=>x.classList.toggle('on',x===b));};
  $('#go').onclick=()=>{newMock(sel);mockView();};return;}
  const L=LENS[mock.len];const tot=mock.items.reduce((a,b)=>a+b.marks,0);
  const sec=(ty,title)=>{const its=mock.items.map((x,i)=>[x,i]).filter(([x])=>x.ty===ty);if(!its.length)return '';
    return `<div class="sec"><h3>${title}</h3><span class="kick">${its.length} questions · ${its.reduce((a,[x])=>a+x.marks,0)} marks</span></div>`+its.map(([x,i])=>{
      const T=TOP[x.t];const n=i+1;
      const ch=x.choices?`<div class="choices">${x.choices.map((c,j)=>`<button class="choice ${x.pick===j?'pick':''} ${mock.done?(j===x.ans?'right':x.pick===j?'wrong':''):''}" data-i="${i}" data-j="${j}">(${'ABCD'[j]}) ${c}</button>`).join('')}</div>`:'';
      const self=!x.choices&&mock.done?`<div class="selfm" style="margin-top:10px">Your mark: ${Array.from({length:x.marks+1},(_,k)=>`<button class="${x.self===k?'on':''}" data-s="${i}" data-k="${k}">${k}</button>`).join('')} / ${x.marks}</div>`:'';
      return `<article class="qc ${mock.done&&x.choices?(x.pick===x.ans?'ok':'miss'):''}" data-m="${i}"><div class="qh"><b>Q${n}</b><span class="pill">${x.marks} mark${x.marks>1?'s':''}</span><span class="src"><a href="#${x.t}">${esc(T.title)}</a></span><span class="tag gen">Generated</span></div>
      <div class="qb"><div class="html">${x.q}</div>${ch}${self}</div><div class="sol"><div class="lab gen">Generated solution</div><div class="html">${x.sol}</div></div>
      <div class="qf"><button class="btn ghost" data-ms="${i}">Show solution</button></div></article>`;}).join('');};
  const mcScore=mock.items.filter(x=>x.choices&&x.pick===x.ans).reduce((a,x)=>a+x.marks,0);
  const selfScore=mock.items.filter(x=>!x.choices).reduce((a,x)=>a+(x.self||0),0);
  const weak=[...new Set(mock.items.filter(x=>(x.choices&&x.pick!==x.ans)||(!x.choices&&x.self!==null&&x.self<x.marks)).map(x=>x.t))];
  $('#view').innerHTML=`<p class="kick">Mock final · ${L.name} · ${tot} marks</p><h2 class="title">Mock final exam</h2>
  <div class="card row" style="justify-content:space-between"><div><div class="timer ${mock.left<300?'low':''}" id="tm">${fmt(mock.left)}</div><span class="kick">${mock.done?'Submitted':'Time remaining'}</span></div>
  <div class="row">${mock.done?'':`<button class="btn ghost" id="tgo">${mock.run?'Pause':'Start timer'}</button><button class="btn red" id="sub">Submit & mark</button>`}<button class="btn ghost" id="again">New exam</button></div></div>
  ${mock.done?`<div class="card"><b>Score: ${mcScore+selfScore} / ${tot}</b> <span class="kick">(multiple choice auto-marked ${mcScore}/${mock.items.filter(x=>x.choices).reduce((a,x)=>a+x.marks,0)}; give yourself marks for the written questions using the solutions and the midterm keys' style: method marks for each correct step)</span>
  ${weak.length?`<p style="margin:10px 0 0">Review these topics: ${weak.map(t=>`<a href="#${t}">${esc(TOP[t].title)}</a>`).join(' · ')}</p>`:''}</div>`:''}
  ${sec('mc','Section I · Multiple choice')}${sec('sa','Section II · Short answer')}${sec('la','Section III · Long answer (applied)')}`;
  math($('#view'));
  $('#again').onclick=()=>{clearInterval(timerId);mock=null;mockView();};
  if(!mock.done){$('#tgo').onclick=()=>{mock.run=!mock.run;tick();mockView();};$('#sub').onclick=()=>{mock.done=true;mock.run=false;tick();mockView();window.scrollTo(0,0);};}
  $('#view').onclick=e=>{const c=e.target.closest('.choice');if(c&&!mock.done){const x=mock.items[+c.dataset.i];x.pick=+c.dataset.j;$$(`.choice[data-i="${c.dataset.i}"]`).forEach(b=>b.classList.toggle('pick',b===c));return;}
    const s=e.target.closest('[data-s]');if(s){mock.items[+s.dataset.s].self=+s.dataset.k;mockView();return;}
    const m=e.target.closest('[data-ms]');if(m){const card=m.closest('.qc');card.classList.toggle('open');m.textContent=card.classList.contains('open')?'Hide solution':'Show solution';}};
}
const fmt=s=>`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
function tick(){clearInterval(timerId);if(mock&&mock.run){timerId=setInterval(()=>{mock.left=Math.max(0,mock.left-1);const t=$('#tm');if(t){t.textContent=fmt(mock.left);t.classList.toggle('low',mock.left<300);}if(!mock.left){mock.run=false;clearInterval(timerId);}},1000);}}
/* ---------- challenge ---------- */
let chCat='',chSet=null;
function hardView(){
  const cats=[...new Set(G.CH.map(c=>c.c))];
  const pool=G.CH.map((c,i)=>({...c,i})).filter(c=>!chCat||c.c===chCat);
  if(!chSet||chSet.cat!==chCat)chSet={cat:chCat,ids:G.util.shuffle(pool.map(c=>c.i)).slice(0,5)};
  const list=chSet.all?pool:chSet.ids.map(i=>pool.find(c=>c.i===i)).filter(Boolean);
  $('#view').innerHTML=`<p class="kick">Beyond the usual — still inside the course</p><h2 class="title">Hard problems</h2>
  <p class="lede">Multi-step word problems, rarely tested points and commonly confused ideas. Every one is solvable with APSC 172 tools only. These are written for this site (not from your files) and each has a checked, worked solution.</p>
  <div class="filters"><div class="row" id="cc"><button class="chip ${!chCat?'on':''}" data-c="">All (${G.CH.length})</button>${cats.map(c=>`<button class="chip ${chCat===c?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="row" style="margin-top:8px"><button class="btn" id="draw">Draw 5 new problems</button><button class="btn ghost" id="all">${chSet.all?'Show 5 at a time':'Show all '+pool.length}</button></div></div>
  ${list.map(c=>card({id:'ch-'+c.i,t:c.t,diff:4,kind:'gen',src:`Hard problem · ${c.c}`,html:c.q,sh:c.s,sk:'generated',q:[],s:[]},{topic:true})).join('')}`;
  math($('#view'));
  $('#cc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;chCat=b.dataset.c;chSet=null;hardView();};
  $('#draw').onclick=()=>{chSet=null;hardView();};
  $('#all').onclick=()=>{chSet.all=!chSet.all;hardView();};
}
/* ---------- question bank ---------- */
const BKIND={hw:'Homework',tut:'Tutorial',wp:'Word problem',mt:'Midterm',gen:'Generated practice',ch:'Hard problem (generated)'};
KIND.ch='Hard problem';
const CHQ=G.CH.map((c,i)=>({id:'ch-'+i,t:c.t,u:c.t.slice(0,2),diff:4,kind:'ch',src:`Hard problem · ${c.c}`,html:c.q,sh:c.s,sk:'generated',q:[],s:[],i:20000+i}));
let bank=store.get('bank',null);
if(!bank||!Array.isArray(bank.t))bank={t:[],d:[],k:['hw','tut','wp','mt'],rec:false,only:'',order:'topic'};
bank.n=20;
const saveBank=()=>{const {n,...rest}=bank;store.set('bank',rest);};
function bankList(){
  const ts=new Set(bank.t);
  let list=Object.values(Q).concat(bank.k.includes('ch')?CHQ:[]).filter(q=>ts.has(q.t)&&(!bank.d.length||bank.d.includes(q.diff))&&bank.k.includes(q.kind)&&(!bank.rec||q.rec)
    &&(!bank.only||(bank.only==='todo'?!prog[q.id]:(prog[q.id]==='miss'||prog[q.id]==='rev'))));
  if(bank.order==='topic')list.sort((a,b)=>ORDER.indexOf(a.t)-ORDER.indexOf(b.t)||a.diff-b.diff||(kindRank[a.kind]||5)-(kindRank[b.kind]||5)||a.i-b.i);
  else if(bank.order==='diff')list.sort((a,b)=>a.diff-b.diff||ORDER.indexOf(a.t)-ORDER.indexOf(b.t)||a.i-b.i);
  else{const seed=bank.seed||1;const h=x=>{let v=seed;for(const c of x.id)v=(v*31+c.charCodeAt(0))%1000003;return v;};list.sort((a,b)=>h(a)-h(b));}
  return list;
}
function bankView(){
  const units=D.units.map(u=>{const all=u.topics.every(t=>bank.t.includes(t.id)),some=u.topics.some(t=>bank.t.includes(t.id));
    return `<div class="bu"><label class="bul"><input type="checkbox" data-u="${u.id}" ${all?'checked':''} ${!all&&some?'data-ind="1"':''}> <b>${esc(u.title)}</b></label>
    <div class="bts">${u.topics.map(t=>`<label class="btp"><input type="checkbox" data-t="${t.id}" ${bank.t.includes(t.id)?'checked':''}> <span>${esc(t.title)}</span> <span class="kick">${TOP[t.id].qs.length}</span></label>`).join('')}</div></div>`;}).join('');
  $('#view').innerHTML=`<p class="kick">Pick what you want to focus on</p><h2 class="title">Question bank</h2>
  <p class="lede">Choose units or topics and the kinds of question you want, and get one page of just the questions, with no notes in between. Course questions have links that open the original file at the right page.</p>
  <div class="card"><div class="row" style="justify-content:space-between"><b>Units and topics</b><span class="row"><button class="chip" id="ball">Select all</button><button class="chip" id="bnone">Clear</button></span></div>
  <div class="btree" id="btree">${units}</div></div>
  <div class="card"><b>Difficulty</b> <span class="kick">(none selected means all)</span><div class="row" style="margin-top:8px" id="bd">${[1,2,3,4].map(d=>`<button class="chip ${bank.d.includes(d)?'on':''}" data-d="${d}">${DIFF[d]}</button>`).join('')}</div>
  <div style="margin-top:14px"><b>Sources</b></div><div class="row" style="margin-top:8px" id="bk">${Object.entries(BKIND).map(([k,v])=>`<button class="chip ${bank.k.includes(k)?'on':''}" data-k="${k}">${v}</button>`).join('')}</div>
  <div style="margin-top:14px"><b>Show</b></div><div class="row" style="margin-top:8px" id="bo">
  ${[['','Everything'],['todo','Not yet marked'],['weak','Missed or review later']].map(([k,v])=>`<button class="chip ${bank.only===k?'on':''}" data-o="${k}">${v}</button>`).join('')}
  <button class="chip ${bank.rec?'on':''}" data-x="rec">Recommended (boxed) only</button></div>
  <div style="margin-top:14px"><b>Order</b></div><div class="row" style="margin-top:8px" id="bord">
  ${[['topic','By topic, easy to max'],['diff','All easy first, then harder'],['shuffle','Shuffled']].map(([k,v])=>`<button class="chip ${bank.order===k?'on':''}" data-r="${k}">${v}</button>`).join('')}</div></div>
  <div class="sec"><h3 id="bh"></h3><span class="kick" id="bc"></span></div><div id="bl"></div>`;
  $$('#btree input[data-ind]').forEach(i=>i.indeterminate=true);
  const draw=()=>{const list=bankList();const mins=list.reduce((a,q)=>a+est(q),0);
    $('#bh').textContent=bank.t.length?`${list.length} question${list.length===1?'':'s'}`:'No topics selected';
    $('#bc').textContent=list.length?`about ${mins>=90?(mins/60).toFixed(1)+' h':mins+' min'} of work`:'';
    const shown=list.slice(0,bank.n);
    $('#bl').innerHTML=(bank.t.length?'':'<p class="lede">Tick at least one unit or topic above.</p>')+shown.map(q=>card(q,{topic:true})).join('')+
      (list.length>bank.n?`<p style="text-align:center"><button class="btn ghost" id="bmore">Show ${Math.min(20,list.length-bank.n)} more (${list.length-bank.n} left)</button></p>`:'')+
      (bank.t.length&&!list.length?'<p class="lede">No questions match. Try more difficulties or sources.</p>':'');
    const m=$('#bmore');if(m)m.onclick=()=>{bank.n+=20;draw();};math($('#bl'));};
  const upd=()=>{saveBank();bank.n=20;const y=window.scrollY;bankView();window.scrollTo(0,y);};
  $('#btree').onchange=e=>{const i=e.target;if(i.dataset.u){const ids=UNIT[i.dataset.u].topics.map(t=>t.id);bank.t=bank.t.filter(x=>!ids.includes(x));if(i.checked)bank.t.push(...ids);}
    else if(i.dataset.t){bank.t=bank.t.filter(x=>x!==i.dataset.t);if(i.checked)bank.t.push(i.dataset.t);}upd();};
  $('#ball').onclick=()=>{bank.t=[...ORDER];upd();};$('#bnone').onclick=()=>{bank.t=[];upd();};
  $('#bd').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const d=+b.dataset.d;bank.d=bank.d.includes(d)?bank.d.filter(x=>x!==d):[...bank.d,d];upd();};
  $('#bk').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;bank.k=bank.k.includes(k)?bank.k.filter(x=>x!==k):[...bank.k,k];upd();};
  $('#bo').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)bank.rec=!bank.rec;else bank.only=b.dataset.o;upd();};
  $('#bord').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;bank.order=b.dataset.r;if(bank.order==='shuffle')bank.seed=1+Math.floor(Math.random()*1e6);upd();};
  draw();
}
/* ---------- source files ---------- */
function filesView(){
  const cnt={};D.questions.forEach(q=>{if(q.of)cnt[q.of[0]]=(cnt[q.of[0]]||0)+1;});
  const GR=[['Homework',f=>/homework/i.test(f.name)],['Tutorials',f=>/^Tutorial/.test(f.name)],['Exam-style word problems',f=>/word problems|application problems/i.test(f.name)],['Midterms and keys',f=>/Midterm/.test(f.name)],['Notes and formula sheet',f=>/notes|Formula/i.test(f.name)]];
  const rows=fs=>fs.map(([f,i])=>`<a class="frow" href="${f.f}" target="_blank" rel="noopener"><span>${esc(f.name)}</span><span class="kick">${f.sol?'Solutions':cnt[i]?cnt[i]+' question'+(cnt[i]>1?'s':'')+' on this site':'PDF'}</span></a>`).join('');
  const all=FILES.map((f,i)=>[f,i]);
  const key=f=>f.name.replace(/: solutions$| solutions$| marking key$/,'').replace(/, Version [AI]\)$/,')');
  $('#view').innerHTML=`<p class="kick">From the course files</p><h2 class="title">Files</h2>
  <p class="lede">The original PDFs, so you can see whole question sets as they were handed out. Each course question on this site also has an “Open file” link that jumps to its page.</p>
  ${GR.map(([g,t])=>{const fs=all.filter(([f])=>t(f)).sort((a,b)=>key(a[0]).localeCompare(key(b[0]),undefined,{numeric:true})||a[0].sol-b[0].sol);return fs.length?`<div class="sec"><h3>${g}</h3></div><div class="card flist">${rows(fs)}</div>`:'';}).join('')}`;
}
/* ---------- formula / search ---------- */
function formulaView(){$('#view').innerHTML=`<p class="kick">From the course files</p><h2 class="title">APSC 172 formula sheet</h2><p class="lede">The sheet provided in exams. Practise with it beside you.</p>${D.formula.map(p=>`<div class="card" style="padding:8px;background:#fff">${img(p)}</div>`).join('')}`;}
function searchView(){
  const q=query.toLowerCase();const hits=q?Object.values(Q).filter(x=>x.src.toLowerCase().includes(q)||TOP[x.t].title.toLowerCase().includes(q)):[];
  $('#view').innerHTML=`<h2 class="title">Search</h2><p class="lede">${q?`${hits.length} question${hits.length===1?'':'s'} matching “${esc(query)}”${hits.length>40?' (first 40 shown)':''}.`:'Type in the search box (e.g. “Tutorial 8”, “Midterm 2”, “optimization”).'}</p>${hits.slice(0,40).map(x=>card(x,{topic:true})).join('')}`;math($('#view'));
}
/* ---------- router ---------- */
function route(){
  const h=location.hash.slice(1)||'plan';document.body.classList.remove('nav');$('#view').onclick=null;
  $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.r===(TOP[h]?'units':h)));
  if(TOP[h]){if(route.last!==h)tf={d:0,k:'',rec:false,hide:false,n:15};topicView(h);}
  else if(h==='mock')mockView();else if(h==='hard')hardView();else if(h==='formula')formulaView();else if(h==='bank')bankView();else if(h==='files')filesView();else if(h==='search')searchView();else planView();
  route.last=h;tree();window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
const waitK=setInterval(()=>{if(window.renderMathInElement){clearInterval(waitK);math($('#view'));}},300);
setTimeout(()=>clearInterval(waitK),20000);
}

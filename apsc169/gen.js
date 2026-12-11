/* APSC 169 study site: question generators, mock final builder, challenge problems */
(function(){
const G = window.GEN = {};

/* ---------- seeded random ---------- */
G.rng = function(seed){ let a = seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
const ri = (r,a,b)=> a + Math.floor(r()*(b-a+1));
const pick = (r,arr)=> arr[Math.floor(r()*arr.length)];
const shuffle = (r,arr)=>{ const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const f = (x,d=2)=> Number(x).toLocaleString('en-CA',{maximumFractionDigits:d,minimumFractionDigits:0});
const money = x => (x<0?'−$':'$') + Math.abs(x).toLocaleString('en-CA',{maximumFractionDigits:2,minimumFractionDigits:2});
const clamp = (x,a,b)=> Math.max(a,Math.min(b,x));
const tbl = (head, rows)=> '<table><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table>';
G.util = {ri,pick,shuffle,f,money,tbl};

/* make an MCQ with numeric distractors */
function numMCQ(r, correct, distractors, fmt){
  const vals=[correct]; for(const d of distractors){ if(!vals.some(v=>Math.abs(v-d)<1e-9)) vals.push(d); }
  const opts = shuffle(r, vals.slice(0,5));
  return {opts: opts.map(fmt), ans: opts.indexOf(correct)};
}

/* ================= CPM ================= */
function makeNetwork(r, n){
  const names='ABCDEFGHIJKL'.slice(0,n).split('');
  const acts = names.map((nm,i)=>{
    let preds=[];
    if(i>=2 && !(i<4 && r()<0.35)){
      const k = r()<0.45?2:1;
      const pool = names.slice(Math.max(0,i-4), i);
      preds = shuffle(r,pool).slice(0,Math.min(k,pool.length)).sort();
    }
    return {n:nm, d:ri(r,2,11), p:preds};
  });
  return acts;
}
function solveCPM(acts){
  const by = {}; acts.forEach(a=>by[a.n]=a);
  acts.forEach(a=>{ a.ES = a.p.length? Math.max(...a.p.map(p=>by[p].EF)) : 0; a.EF = a.ES + a.d; });
  const T = Math.max(...acts.map(a=>a.EF));
  acts.forEach(a=> a.s = acts.filter(b=>b.p.includes(a.n)).map(b=>b.n));
  for(let i=acts.length-1;i>=0;i--){ const a=acts[i]; a.LF = a.s.length? Math.min(...a.s.map(s=>by[s].LS)) : T; a.LS = a.LF - a.d; a.TF = a.LS - a.ES; }
  const paths=[];
  const dfs=(a,path)=>{ const nx=a.s.filter(s=>by[s].TF===0 && by[s].ES===a.EF); if(!nx.length){ if(a.EF===T) paths.push(path.concat(a.n)); return;} nx.forEach(s=>dfs(by[s],path.concat(a.n))); };
  acts.filter(a=>a.p.length===0 && a.TF===0).forEach(a=>dfs(a,[]));
  return {T, paths, by};
}
function netSVG(acts, crit){
  const by={}; acts.forEach(a=>by[a.n]=a);
  const lvl={}; acts.forEach(a=>{ lvl[a.n] = a.p.length? 1+Math.max(...a.p.map(p=>lvl[p])) : 1; });
  const maxL=Math.max(...Object.values(lvl)); const cols={};
  acts.forEach(a=>{ (cols[lvl[a.n]]=cols[lvl[a.n]]||[]).push(a.n); });
  const maxRows=Math.max(...Object.values(cols).map(c=>c.length));
  const W=(maxL+2)*110, H=Math.max(2,maxRows)*78+30, pos={};
  Object.entries(cols).forEach(([L,arr])=>arr.forEach((nm,i)=>{ pos[nm]={x:L*110+40, y:(H/(arr.length+1))*(i+1)}; }));
  pos.Start={x:30,y:H/2}; pos.Finish={x:(maxL+1)*110+40,y:H/2};
  const critSet=new Set(); (crit||[]).forEach(p=>{ for(let i=0;i<p.length-1;i++) critSet.add(p[i]+'>'+p[i+1]); critSet.add('S>'+p[0]); critSet.add(p[p.length-1]+'>F'); });
  let e='';
  const line=(a,b,c)=>{ const A=pos[a],B=pos[b]; const dx=B.x-A.x, dy=B.y-A.y, L=Math.hypot(dx,dy)||1; const r1=(a==='Start'?24:22), r2=(b==='Finish'?26:22);
    e+=`<line x1="${A.x+dx/L*r1}" y1="${A.y+dy/L*r1}" x2="${B.x-dx/L*r2}" y2="${B.y-dy/L*r2}" stroke="${c?'#c0392b':'#7a8394'}" stroke-width="${c?2.4:1.4}" marker-end="url(#ah${c?'c':''})"/>`; };
  acts.forEach(a=>{ if(!a.p.length) line('Start',a.n,critSet.has('S>'+a.n)); a.p.forEach(p=>line(p,a.n,critSet.has(p+'>'+a.n))); if(!acts.some(b=>b.p.includes(a.n))) line(a.n,'Finish',critSet.has(a.n+'>F')); });
  let nodes='';
  acts.forEach(a=>{ const P=pos[a.n]; const c=crit && a.TF===0; nodes+=`<circle cx="${P.x}" cy="${P.y}" r="21" fill="none" stroke="${c?'#c0392b':'#7a8394'}" stroke-width="${c?2.4:1.4}"/><text x="${P.x}" y="${P.y-3}" text-anchor="middle" font-weight="700">${a.n}</text><text x="${P.x}" y="${P.y+12}" text-anchor="middle">${a.d}</text>`; });
  nodes+=`<rect x="${pos.Start.x-26}" y="${pos.Start.y-14}" width="52" height="28" rx="14" fill="none" stroke="#7a8394"/><text x="${pos.Start.x}" y="${pos.Start.y+4}" text-anchor="middle">Start</text>`;
  nodes+=`<rect x="${pos.Finish.x-28}" y="${pos.Finish.y-14}" width="56" height="28" rx="14" fill="none" stroke="#7a8394"/><text x="${pos.Finish.x}" y="${pos.Finish.y+4}" text-anchor="middle">Finish</text>`;
  return `<svg class="net" viewBox="0 0 ${W+40} ${H}" width="${W+40}"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#7a8394"/></marker><marker id="ahc" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#c0392b"/></marker></defs>${e}${nodes}</svg>`;
}
G.cpm = function(r, hard){
  let acts, sol, tries=0;
  do { acts = makeNetwork(r, hard? ri(r,10,12) : ri(r,8,10)); sol = solveCPM(acts); tries++; }
  while ((acts.filter(a=>a.TF>0).length<2 || sol.paths.length===0) && tries<50);
  const nonCrit = acts.filter(a=>a.TF>0);
  const X = pick(r, nonCrit), Y = pick(r, nonCrit);
  const delay = Y.TF + ri(r, hard?1:-2, 4); const newT = sol.T + Math.max(0, delay - Y.TF);
  const q = `Given the following tasks, dependencies (all Finish-to-Start) and durations (days):`+
    tbl(['Activity','Preceded by','Duration (days)'], acts.map(a=>[a.n, a.p.join(', ')||'—', a.d]))+
    `(a) Draw an <b>Activity-on-Node</b> network flow diagram.<br>(b) What are the critical path task(s) and the project length?<br>(c) What is the float (slack) of activity <b>${X.n}</b>?<br>(d) If activity <b>${Y.n}</b> is delayed by <b>${Math.max(1,delay)}</b> days, what is the new project length?`;
  const d2 = Math.max(1,delay); const newT2 = sol.T + Math.max(0, d2 - Y.TF);
  const s = netSVG(acts, sol.paths) +
    `<p>(b) <b>Critical path${sol.paths.length>1?'s':''}: ${sol.paths.map(p=>p.join('–')).join(' AND ')}</b>. Length = <b>${sol.T} days</b> (red in the diagram).</p>`+
    tbl(['Activity','Dur','ES','EF','LS','LF','Float'], acts.map(a=>[a.n,a.d,a.ES,a.EF,a.LS,a.LF, a.TF===0?'<b>0</b>':a.TF]))+
    `<p>(c) Float of ${X.n} = LS − ES = ${X.LS} − ${X.ES} = <b>${X.TF} days</b>.</p>`+
    `<p>(d) ${Y.n} has float ${Y.TF}. A delay of ${d2} days ${d2<=Y.TF?'is absorbed by its float, so the project length stays <b>'+sol.T+' days</b>.':'exceeds its float by '+(d2-Y.TF)+', so the new length is <b>'+newT2+' days</b> (and '+Y.n+' becomes critical).'}</p>`+
    `<p class="small">Method: forward pass ES = max(EF of predecessors), EF = ES + duration. Backward pass LF = min(LS of successors), LS = LF − duration. Float = LS − ES.</p>`;
  return {title:'Critical Path Method', unit:'u3', marks: hard?8:7, q, sol:s};
};
G.cpmMCQ = function(r){
  let acts, sol; do{ acts=makeNetwork(r, 7); sol=solveCPM(acts);}while(!sol.paths.length);
  const m = numMCQ(r, sol.T, [sol.T-2, sol.T+3, Math.max(...acts.map(a=>a.d))*3, acts.reduce((s,a)=>s+a.d,0), sol.T-5].filter(x=>x>0), x=>x+' days');
  return {title:'CPM (MCQ)', unit:'u3', marks:2, q:'What is the length of the critical path for this project (all FS dependencies)?'+tbl(['Activity','Preceded by','Duration (days)'],acts.map(a=>[a.n,a.p.join(', ')||'—',a.d])),
    opts:m.opts, ans:m.ans, sol:`Critical path${sol.paths.length>1?'s':''}: <b>${sol.paths.map(p=>p.join('–')).join(', ')}</b> = <b>${sol.T} days</b>.`+netSVG(acts,sol.paths)};
};

/* ================= WDM ================= */
const CRIT = [
  {n:'Cost ($)', min:450, max:150, step:5, dir:'minimize'},
  {n:'Size (m)', min:1.5, max:0.5, step:0.1, dir:'minimize'},
  {n:'Speed (km/h)', min:5, max:55, step:1, dir:'maximize'},
  {n:'Durability (years)', min:1, max:5, step:0.2, dir:'maximize'},
  {n:'Mass (kg)', min:25, max:8, step:0.5, dir:'minimize'},
  {n:'Range (km)', min:5, max:45, step:1, dir:'maximize'},
  {n:'Charge time (h)', min:8, max:2, step:0.5, dir:'minimize'}];
const CONCEPTS = ['Hoverboard','Folding scooter','Electric skateboard','Folding e-bike','Electric unicycle','Kick scooter'];
function genWeights(r,k){ let w; do{ w=[]; let left=20; for(let i=0;i<k-1;i++){ const x=ri(r,2,Math.max(2,left-2*(k-1-i))); w.push(x); left-=x; } w.push(left); }while(w.some(x=>x<2)); return shuffle(r,w).map(x=>x*5); }
function satScore(P,c){ return clamp((P-c.min)/(c.max-c.min)*100,0,100); }
function makeWDM(r, beyond){
  const crits = shuffle(r,CRIT).slice(0,4), concepts = shuffle(r,CONCEPTS).slice(0,3), w = genWeights(r,4);
  const perf = concepts.map(()=> crits.map(c=>{ const lo=Math.min(c.min,c.max), hi=Math.max(c.min,c.max); let span=hi-lo; let v = lo + span*(0.1+0.8*r()); if(beyond && r()<0.15) v = c.max + (c.max>c.min?1:-1)*span*0.1; return Math.round(v/c.step)*c.step; }));
  const sc = perf.map(row=> row.map((P,j)=> satScore(P,crits[j])));
  const tot = sc.map(row=> row.reduce((s,x,j)=> s + x*w[j]/100, 0));
  return {crits,concepts,w,perf,sc,tot};
}
const fmtP = (v,c)=> c.n.startsWith('Cost')? '$'+f(v,0) : f(v,2);
G.wdm = function(r, hard){
  const W = makeWDM(r, hard);
  const q = `Assume a <b>linear satisfaction curve</b> (score 0–100, flat outside the thresholds). Convert every performance value to a score out of 100, compute the weighted total for each concept, and choose the best concept.`+
    tbl(['Criterion','Weight','Min satisfaction','Max satisfaction',...W.concepts], W.crits.map((c,j)=>[c.n+' ('+c.dir+')', W.w[j]+'%', fmtP(c.min,c),fmtP(c.max,c), ...W.perf.map(p=>fmtP(p[j],c))]))+
    (hard?'Then answer: how much weight (percentage points) would have to move between two criteria before the winner changes?':'');
  const best = W.tot.indexOf(Math.max(...W.tot));
  let s = `Score = (P − Min ST)/(Max ST − Min ST) × 100, capped to 0–100.`+
    tbl(['Criterion','Weight',...W.concepts.map(c=>c+' score'),...W.concepts.map(c=>c+' weighted')], W.crits.map((c,j)=>[c.n, W.w[j]+'%', ...W.sc.map(x=>f(x[j],1)), ...W.sc.map(x=>f(x[j]*W.w[j]/100,2))]))+
    `<p>Totals: ${W.concepts.map((c,i)=>c+' = <b>'+f(W.tot[i],2)+'</b>').join(', ')}. <b>Best: ${W.concepts[best]}</b>.</p>`;
  const sample = W.crits[0], P=W.perf[0][0];
  s += `<p class="small">Sample: ${W.concepts[0]}, ${sample.n}: (${f(P)} − ${f(sample.min)})/(${f(sample.max)} − ${f(sample.min)}) × 100 = ${f(W.sc[0][0],1)}.</p>`;
  if(hard) s += sensitivity(W);
  return {title:'Weighted Decision Matrix', unit:'u5', marks: hard?8:6, q, sol:s};
};
function sensitivity(W){
  const order = W.tot.map((t,i)=>i).sort((a,b)=>W.tot[b]-W.tot[a]); const win=order[0];
  let best=null;
  for(let a=0;a<4;a++) for(let b=0;b<4;b++){ if(a===b) continue;
    for(const R of order.slice(1)){ const dW=W.sc[win][b]-W.sc[win][a], dR=W.sc[R][b]-W.sc[R][a]; if(dR-dW<=0) continue;
      const x = 100*(W.tot[win]-W.tot[R])/(dR-dW); if(x>0 && x<=W.w[a] && (!best||x<best.x)) best={x,a,b,R}; } }
  if(!best) return `<p><b>Sensitivity:</b> no single shift of weight between two criteria (within the available weight) changes the winner, so <b>${W.concepts[win]}</b> is a robust choice.</p>`;
  return `<p><b>Sensitivity:</b> moving weight from <b>${W.crits[best.a].n}</b> to <b>${W.crits[best.b].n}</b> changes each total by x·(s<sub>to</sub> − s<sub>from</sub>)/100. ${W.concepts[best.R]} ties ${W.concepts[win]} when x = 100·(T<sub>win</sub> − T<sub>other</sub>)/(Δ<sub>other</sub> − Δ<sub>win</sub>) = <b>${f(best.x,1)} percentage points</b>. Beyond that, ${W.concepts[best.R]} wins. ${best.x<=10?'That is within a ±10% uncertainty, so the decision is <b>sensitive</b> and should be discussed with stakeholders.':'That is more than 10 points, so the decision is fairly robust.'}</p>`;
}
G.satMCQ = function(r){
  const c = pick(r,CRIT); const lo=Math.min(c.min,c.max), hi=Math.max(c.min,c.max);
  const P = Math.round((lo+(hi-lo)*(0.15+0.7*r()))/c.step)*c.step; const s = satScore(P,c);
  const m = numMCQ(r, Math.round(s), [Math.round(100-s), Math.round(P/hi*100), Math.round(s/2), Math.round((P-lo)/(hi-lo)*50)].filter(x=>x>=0&&x<=100), x=>x);
  return {title:'Satisfaction score', unit:'u5', marks:1, q:`A criterion "${c.n}" is to be <b>${c.dir}d</b>. Minimum-satisfaction threshold = ${fmtP(c.min,c)}, maximum-satisfaction threshold = ${fmtP(c.max,c)}. A concept performs at ${fmtP(P,c)}. Using a linear satisfaction curve, its score out of 100 (rounded) is:`,
    opts:m.opts, ans:m.ans, sol:`(${f(P)} − ${f(c.min)}) / (${f(c.max)} − ${f(c.min)}) × 100 = <b>${f(s,1)}</b>.`};
};
G.sumMethod = function(r){
  const names=['Solution A','Solution B','Solution C'].slice(0,ri(r,2,3));
  const cr=[{n:'Maintenance (hours)',dir:'Minimize',v:()=>ri(r,1,15)},{n:'Cost ($)',dir:'Minimize',v:()=>ri(r,1,9)*100},{n:'Benefit (survey)',dir:'Maximize',v:()=>pick(r,[0.5,0.6,0.75,0.8,0.9,1])}];
  const w = pick(r,[[0.2,0.4,0.4],[0.3,0.3,0.4],[0.5,0.25,0.25],[0.1,0.5,0.4],[0.4,0.4,0.2]]);
  const vals = names.map(()=>cr.map(c=>c.v())); const max = cr.map((c,j)=>Math.max(...vals.map(v=>v[j])));
  const norm = vals.map(v=>v.map((x,j)=> cr[j].dir==='Minimize'? 1-x/max[j] : x/max[j]));
  const S = norm.map(n=>n.reduce((a,b)=>a+b,0)), WS = norm.map(n=>n.reduce((a,b,j)=>a+b*w[j],0));
  const bs=S.indexOf(Math.max(...S)), bw=WS.indexOf(Math.max(...WS));
  return {title:'Summation & weighted summation', unit:'u5', marks:5,
    q:'You have been tasked with performing solution selection using the following solution selection matrix:'+tbl(['Solution',...cr.map(c=>c.n+', '+c.dir)],[['Weights',...w],...names.map((n,i)=>[n,...vals[i]])])+'A. Score each solution with the <b>summation method</b> and choose. B. Score each solution with the <b>weighted summation method</b> and choose. Show one detailed sample calculation each.',
    sol:`Normalize by the column maximum: minimize → 1 − x/max, maximize → x/max.<br>A) ${names.map((n,i)=>n+': '+norm[i].map(x=>f(x,3)).join(' + ')+' = <b>'+f(S[i],2)+'</b>').join('<br>')}<br>→ choose <b>${names[bs]}</b>.<br>B) ${names.map((n,i)=>n+': '+norm[i].map((x,j)=>w[j]+'×'+f(x,3)).join(' + ')+' = <b>'+f(WS[i],3)+'</b>').join('<br>')}<br>→ choose <b>${names[bw]}</b>.${bs!==bw?'<div class="callout trap">The two methods disagree. The weights change the decision.</div>':''}`};
};

/* ================= Risk ================= */
const RISKS = [
 ['Battery thermal runaway in a dorm room','Safety','Preventable',2,5],['Supplier ships motors 3 weeks late','Project management','External',3,2],
 ['Competitor launches a cheaper scooter share on campus','Market','External',4,3],['Hinge latch releases while riding','Safety','Preventable',2,4],
 ['Team member drops the course mid-term','Organizational','External',2,3],['New lightweight alloy fails fatigue testing','Technical','Strategic',3,3],
 ['UBC bans e-scooters indoors','Organizational','External',3,4],['Prototype runs 5% over the $100 budget','Project management','Preventable',4,1],
 ['Firmware bug causes sudden braking','Safety','Preventable',2,4],['Rain shorts the controller','Technical','Preventable',3,3],
 ['Students prefer bike share and demand is low','Market','Strategic',3,3],['H2S leak from human error during maintenance','Safety','Preventable',4,4]];
G.riskMCQ = function(r){
  const set = shuffle(r,RISKS).slice(0,4); const sc=set.map(x=>x[3]*x[4]); const top=sc.indexOf(Math.max(...sc));
  if(sc.filter(x=>x===sc[top]).length>1) return G.riskMCQ(r);
  return {title:'Risk matrix', unit:'u8', marks:1, q:'Using a 5×5 risk matrix (Risk = Likelihood × Severity), which risk should receive the highest priority?'+tbl(['Risk','Likelihood (1–5)','Severity (1–5)'],set.map(x=>[x[0],x[3],x[4]])),
    opts:set.map(x=>x[0]), ans:top, sol:'Scores: '+set.map((x,i)=>x[0]+' = '+x[3]+'×'+x[4]+' = <b>'+sc[i]+'</b>').join('; ')+'.'};
};
G.riskTypeMCQ = function(r){
  const x = pick(r,RISKS); const ask = r()<0.5? 'type':'source';
  const optsT=['Safety','Technical','Project management','Organizational','Market'], optsS=['Preventable','Strategic','External'];
  const o = ask==='type'?optsT:optsS; const ans = o.indexOf(ask==='type'?x[1]:x[2]);
  return {title:'Risk categorization', unit:'u8', marks:1, q:`For a team developing its own folding e-scooter, how would you categorize this risk by <b>${ask}</b>? "<i>${x[0]}</i>"`, opts:o, ans,
    sol:`<b>${o[ans]}</b>. Type = ${x[1]}, source = ${x[2]}. Preventable means within our control. Strategic means knowingly accepted for reward. External means outside our control.`};
};

/* ================= CLD ================= */
const CLDVARS = [['Transit ridership','Fare revenue','Service frequency'],['Car trips to campus','Congestion','Bus travel time','Bus ridership'],['Electricity price','Electricity use','Utility revenue','Grid investment'],['Campus housing supply','Rent near campus','Student commute distance','Car trips'],['Number of EV chargers','EV adoption','Charger demand','Charger wait time'],['Population','Housing demand','House prices','Affordability','In-migration']];
G.cldMCQ = function(r){
  const vars = pick(r,CLDVARS); const pol = vars.map(()=> r()<0.55?'+':'−'); const neg = pol.filter(p=>p==='−').length;
  const loop = vars.map((v,i)=> v+' <b>→('+pol[i]+')</b> ').join('')+vars[0];
  return {title:'CLD loop polarity', unit:'u10', marks:1, q:`A causal loop diagram contains the loop: ${loop}. This loop is:`,
    opts:['Reinforcing (R)','Balancing (B)'], ans: neg%2===0?0:1,
    sol:`There are ${neg} negative link(s). An ${neg%2===0?'<b>even</b>':'<b>odd</b>'} number of negatives makes the loop <b>${neg%2===0?'reinforcing':'balancing'}</b>.`};
};

/* ================= 2022-style calculations ================= */
const PA = (i,n)=> (Math.pow(1+i,n)-1)/(i*Math.pow(1+i,n));
G.pv = function(r, hard){
  const i = pick(r,[0.05,0.08,0.1,0.12,0.15,0.2]), n = pick(r,[4,5,6,8]);
  const mk = nm => ({nm, cap: ri(r,5,30)*1000, op: ri(r,0,12)*100, ben: ri(r,20,70)*100, rep: r()<0.6? ri(r,2,8)*1000:0, ry: ri(r,2,n-1)});
  const A=mk('Option A'), B=mk('Option B'); const pa=PA(i,n);
  const pvOf = o => o.cap + o.op*pa + (o.rep? o.rep/Math.pow(1+i,o.ry):0) - o.ben*pa;
  const desc = o => `${o.nm} has an initial cost of ${money(o.cap)}, an annual operating cost of ${money(o.op)}${o.rep?`, a one-time replacement cost of ${money(o.rep)} in year ${o.ry}`:''}, and saves ${money(o.ben)} per year.`;
  const pA=pvOf(A), pB=pvOf(B);
  const line = o => `${money(o.cap)} + ${money(o.op)}(${f(pa,4)})${o.rep?` + ${money(o.rep)}/(1+${i})^${o.ry} [= ${money(o.rep/Math.pow(1+i,o.ry))}]`:''} − ${money(o.ben)}(${f(pa,4)}) = <b>${money(pvOf(o))}</b>`;
  let s = `Sign convention: <b>costs +, benefits −</b>. P/A(${i*100}%, ${n}) = [(1+i)^n − 1]/[i(1+i)^n] = ${f(pa,4)}.<br>PV(A) = ${line(A)}<br>PV(B) = ${line(B)}<br><b>Choose ${pA<pB?'Option A':'Option B'}</b> (lower PV, i.e. larger net benefit).`;
  if(hard){ const other = pA<pB?B:A, win = pA<pB?A:B; const diff = Math.abs(pA-pB); const maxOp = other.op + diff/pa;
    s += `<p><b>Break-even:</b> ${other.nm} would tie if its annual operating cost fell by ${money(diff/pa)}, i.e. to ${money(other.op - diff/pa)} per year. Equivalently, ${win.nm} stays preferred until its own operating cost rises to ${money(win.op + diff/pa)} per year.</p>`; }
  return {title:'Present value (2022-style)', unit:'u17', calc:true, marks: hard?7:6, q:`Conduct a ${n}-year cost–benefit analysis with an opportunity-cost interest rate of ${i*100}%. ${desc(A)} ${desc(B)} Draw a timeline or table of costs (state your sign convention), compute the present worth of each option, and choose.${hard?' Then find how much the losing option\'s annual operating cost would have to fall for the two to tie.':''}`, sol:s};
};
const STDS=[['copper','mg/L',1.3,'USEPA'],['turbidity','NTU',10,'CPCB'],['nitrate','mg/L',45,'ISI'],['fluoride','mg/L',1.5,'WHO'],['total hardness','mg/L',300,'ISI'],['chlorides','mg/L',250,'USEPA']];
G.mixing = function(r){
  const [p,u,std,org] = pick(r,STDS); const c1 = +(std*(1.2+r()*1.3)).toPrecision(3), c2 = +(std*(0.05+r()*0.6)).toPrecision(2);
  const ratio=(std-c2)/(c1-std); const frac=ratio/(1+ratio);
  return {title:'Mass balance (2022-style)', unit:'u17', calc:true, marks:5, q:`A household can blend water from a well (${p} = ${c1} ${u}) and a creek (${p} = ${c2} ${u}). The blend must meet the <b>${org}</b> standard for ${p} (${std} ${u}, see table T6). What is the maximum ratio of well water to creek water, and what fraction of the drinking water can come from the well? Include the governing equations and a block flow diagram. Give 3 significant figures.`,
    sol:`Mass: Q_w·${c1} + Q_c·${c2} = (Q_w + Q_c)·${std}. Water: Q_w + Q_c = Q_F.<br>Q_w(${c1} − ${std}) = Q_c(${std} − ${c2}), so <b>Q_w/Q_c = ${f(ratio,3)}</b>, and the well fraction is <b>${f(frac*100,3)}%</b> (creek ${f(100-frac*100,3)}%).`};
};
G.cancer = function(r){
  const BW=pick(r,[50,60,70,80]), I=pick(r,[2,2.5,3,3.4]), C=+(r()*2.5+0.1).toFixed(2), PF=pick(r,[0.0061,0.007,0.0081,0.012]), pop=ri(r,5,40)*100000;
  const cdi=C*I/BW, risk=PF*cdi, cases=risk*pop/70;
  return {title:'Cancer risk (2022-style)', unit:'u17', calc:true, marks:5, q:`A ${BW} kg person drinks ${I} L/day of water over a 70-year lifetime with a chloroform concentration of ${C} mg/L. The potency factor is ${PF} (kg·day/mg). (a) Find the incremental lifetime cancer risk. (b) In a city of ${pop.toLocaleString()} similar people, how many extra cancer cases per year are expected?`,
    sol:`(a) CDI = ${C} × ${I} / ${BW} = ${f(cdi,5)} mg/kg·day. Risk = ${PF} × ${f(cdi,5)} = <b>${risk.toExponential(3)}</b>.<br>(b) ${risk.toExponential(3)} × ${pop.toLocaleString()} / 70 = <b>${f(cases,2)} cases per year</b>.`};
};
G.kaya = function(r){
  const C0=+(8+r()*4).toFixed(1), rp=+(0.6+r()).toFixed(2), rg=+(1+r()*1.5).toFixed(2), re=-(0.5+r()).toFixed(2), rc=-(0.1+r()*0.6).toFixed(2), T=pick(r,[20,25,30,40]);
  const rr=(rp+rg+re+rc)/100, Ct=C0*Math.exp(rr*T), cum=C0/rr*(Math.exp(rr*T)-1);
  return {title:'Kaya identity (2022-style)', unit:'u17', calc:true, marks:4, q:`Fossil-fuel carbon emissions are ${C0} GtC/yr today. Growth rates (%/yr): population ${rp}; GDP/person ${rg}; PE/GDP ${re}; C/PE ${rc}. Estimate (a) the emission rate in ${T} years and (b) the cumulative carbon emitted over that period.`,
    sol:`r = ${rp} + ${rg} + (${re}) + (${rc}) = ${f(rr*100,2)}%/yr.<br>(a) C = ${C0}·e^(${f(rr,4)}×${T}) = <b>${f(Ct,2)} GtC/yr</b>.<br>(b) Cumulative = (C₀/r)(e^(rT) − 1) = <b>${f(cum,1)} GtC</b>.`};
};
G.carbon = function(r){
  const fuel=pick(r,[90,100,150,200]), eP=pick(r,[0.33,0.4,0.45,0.5,0.55]), loss=pick(r,[0.05,0.07,0.08]), eH=pick(r,[0.85,0.9,0.95,0.99]);
  const ci=12/16/50.02*1000, C=fuel*ci, del=fuel*eP*(1-loss)*eH;
  return {title:'Carbon intensity (2022-style)', unit:'u17', calc:true, marks:5, q:`(a) Find the LHV carbon intensity of methane (100% CH₄, LHV = 50.02 kJ/g). (b) ${fuel} MJ of methane feeds a ${eP*100}% efficient power plant, transmission losses are ${loss*100}%, and the home electric heater is ${eH*100}% efficient. Find the grams of carbon emitted per MJ of delivered heat.`,
    sol:`(a) (12 g C/16 g CH₄)/50.02 kJ/g × 1000 = <b>${f(ci,2)} g C/MJ</b>.<br>(b) Carbon = ${fuel} × ${f(ci,2)} = ${f(C,1)} g. Delivered = ${fuel} × ${eP} × ${1-loss} × ${eH} = ${f(del,2)} MJ. Result: <b>${f(C/del,2)} g C/MJ</b>.`};
};
G.wte = function(r){
  const Fd=ri(r,2,6)*5, CP=ri(r,4,10)*5; const PLR=100-Fd-CP; if(PLR<5) return G.wte(r);
  const mass=ri(r,1,9)*1e6, W=pick(r,[0.15,0.2,0.25]), H=pick(r,[0.04,0.05,0.06]), HR=pick(r,[10000,12000,15000]);
  const HHV=53.5*(Fd+3.6*CP)+372*PLR, QL=2440*(W+9*H*(1-W)), LHV=HHV-QL, kwh=mass*LHV/HR;
  return {title:'Waste-to-energy (2022-style)', unit:'u17', calc:true, marks:6, q:`A WTE plant burns ${mass.toLocaleString()} kg/yr of MSW made of ${Fd}% food waste, ${CP}% paper and cardboard, and ${PLR}% plastics/leather/rubber. Moisture is ${W*100}%, and ${H*100}% of the dry mass is hydrogen. The heat rate is ${HR.toLocaleString()} kJ/kWh. Estimate the HHV, the LHV and the electricity produced per year.`,
    sol:`HHV = 53.5(${Fd} + 3.6×${CP}) + 372×${PLR} = <b>${f(HHV,1)} kJ/kg</b>.<br>QL = 2,440(${W} + 9×${H}×${1-W}) = ${f(QL,1)} kJ/kg, so LHV = <b>${f(LHV,1)} kJ/kg</b>.<br>Electricity = ${mass.toLocaleString()} × ${f(LHV,1)} / ${HR.toLocaleString()} = <b>${f(kwh,0)} kWh/yr</b>.`};
};

/* ================= Scenario short answers ================= */
const SCEN = [
 {name:'Okanagan Lake rail bridge', brief:'After a systems analysis, the university concludes that a train line from West Kelowna across Okanagan Lake and along the rail trail to campus is key to sustainable commuting. You lead the design of the bridge.',
  need:'"A way to address the lack of low-carbon, reliable cross-lake transit capacity for commuters between West Kelowna and UBCO."', func:['Must carry two passenger-rail tracks across the lake','Must allow boat passage under the main span'], obj:['Minimize life-cycle cost ($)','Minimize embodied carbon (t CO₂e)','Maximize service life (years)'], cons:['Must comply with CSA S6 bridge code and seismic design','Must be complete by 2035','Budget ≤ $1.5 B'],
  stake:'<b>Syilx Okanagan Nation</b> is a rights-holder: legitimacy (unceded territory, title), power (consultation obligations, potential legal challenge) and urgency (impacts on the lake and fish habitat). Salience 3, so involve and collaborate (engagement continuum: Collaborate or Empower).',
  risks:[['Lake-bed sediments are weaker than assumed, so the piers settle','Technical','External',3,4,'Mitigate: early geotechnical investigation and a physical/virtual pile-load prototype'],['Construction season delays from weather','Project management','External',3,2,'Accept with schedule contingency, or transfer through the contract'],['Spill during construction harms kokanee spawning habitat','Safety (environment)','Preventable',2,5,'Mitigate: silt curtains, timing windows, monitoring']],
  ethics:'The contractor offers you a ski-cabin weekend if you approve its cheaper bearing design, which you think is under-tested.', lca:{fu:'1 passenger-km of cross-lake travel over a 75-year life',bd:'Cradle-to-grave (materials, construction, 75 years of operation and maintenance, demolition and recycling)',el:'limestone/ore extracted, CO₂ and NOx emitted, sediment released to the lake',pr:'tonnes of cement and rebar, diesel for barges, electricity for trains'},
  proto:'Riskiest assumption: pier foundations in soft lake sediment. Use a focused physical test (instrumented test pile load test) plus a virtual FE model calibrated to it.', cld:'Train service → (+) ridership → (−) car trips → (−) road congestion → (−) car travel time... Car travel time → (+) relative attractiveness of train → (+) ridership: 2 negatives, so reinforcing.'},
 {name:'Campus EV-charging hub', brief:'UBC wants to move the bus terminal to H-lot to free space for a large EV-charging hub close to campus buildings.',
  need:'"A way to address the shortage of convenient EV charging for the UBCO community."', func:['Must deliver ≥ 80 km of range in 8 h in winter','Must allow payment by card or app'], obj:['Minimize cost per kWh to users ($/kWh)','Minimize average walk distance (m)','Maximize % renewable electricity'], cons:['Must meet the Canadian Electrical Code','Complete within 18 months','Budget ≤ $2 M'],
  stake:'<b>Bus riders and BC Transit</b>: BC Transit has power and legitimacy, and riders have urgency and legitimacy because moving the terminal lengthens walks. EV users (power and urgency, no legitimacy) have salience 2.',
  risks:[['Grid transformer capacity is insufficient','Technical','External',3,4,'Mitigate: load study and load management'],['Chargers are vandalized','Organizational','External',2,2,'Accept, or mitigate with cameras'],['EV adoption is slower than forecast, so the hub is under-used','Market','Strategic',3,3,'Mitigate: phased build-out']],
  ethics:'Your manager wants you to omit from the report that the relocated bus stop has no accessible (wheelchair) route during construction.', lca:{fu:'1 kWh of electricity delivered to EV batteries over 15 years',bd:'Cradle-to-grave of chargers and cabling, plus the electricity supply',el:'copper ore extracted, GHGs from the grid mix, e-waste',pr:'chargers, cables, concrete pads, kWh of grid electricity'},
  proto:'Riskiest assumption: users will walk from H-lot. Use a low-cost physical/experiential prototype: temporarily cone off spaces and survey real users (focused).', cld:'Chargers → (+) EV adoption → (+) charger demand → (+) wait time → (−) EV adoption: 1 negative, so balancing.'},
 {name:'Rural community water treatment', brief:'A small rural First Nations community in BC has been on a boil-water advisory for six years. You are asked to design a water-treatment solution.',
  need:'"A way to address the lack of reliable safe drinking water for residents of [community]."', func:['Must meet the Guidelines for Canadian Drinking Water Quality','Must supply ≥ 300 L per person per day'], obj:['Minimize operating cost ($/m³)','Minimize operator training time (hours)','Maximize uptime (%)'], cons:['Must be operable with locally available skills and parts','Must respect community decision-making and land use','Budget ≤ $3 M'],
  stake:'The <b>community and its Chief and Council</b> are rights-holders with power, urgency and legitimacy (salience 3), so collaborate or empower. Aim for Ladder of Inclusive Innovation levels 4–5 (process and structure), unlike the PlayPump.',
  risks:[['Treatment plant fails because no trained operator is available','Organizational','Preventable',4,4,'Mitigate: operator training, remote monitoring (RES\'EAU model)'],['Source water quality changes after wildfire','Technical','External',3,4,'Mitigate: robust multi-barrier design'],['Funding approval is delayed','Project management','External',3,3,'Accept and plan, escalate with funders']],
  ethics:'The funding agency pressures you to install a standard plant that the community has said it cannot operate, because "the paperwork is already approved".', lca:{fu:'1 m³ of potable water delivered over 25 years',bd:'Cradle-to-grave including chemicals, energy and sludge disposal',el:'water withdrawn, sludge to land, GHGs',pr:'membranes, chlorine, electricity, trucked chemicals'},
  proto:'Riskiest assumption: residents can operate the system. Run a pilot-scale physical prototype operated by community members (comprehensive, physical).', cld:'Operator training → (+) plant uptime → (+) community trust → (+) local operator retention → (+) training: reinforcing.'},
 {name:'Folding e-scooter for students', brief:'Your team is developing and assembling its own folding electric scooter for students living on campus.',
  need:'"A way to address the lack of convenient, sustainable short-distance travel for UBCO students living on campus."', func:['Must be self-propelled','Must fold to fit under a desk'], obj:['Minimize mass (kg)','Maximize range (km)','Minimize cost ($)'], cons:['Cost ≤ $450','Must be rechargeable on campus','Must meet CSA e-mobility safety standards'],
  stake:'<b>UBC Campus Security / Risk Management</b>: power (can ban devices), legitimacy and urgency (fire risk in dorms). Salience 3.',
  risks:[['Battery fire while charging in residence','Safety','Preventable',2,5,'Mitigate: certified cells, BMS, charging rules'],['Hinge folds while riding','Safety','Preventable',2,4,'Mitigate: hinge fatigue test rig'],['Competitor launches a cheaper share scheme','Market','External',4,3,'Accept and monitor, or differentiate']],
  ethics:'A teammate wants to submit hinge test data from only the cycles that passed, discarding failures, to meet the report deadline.', lca:{fu:'1 student-km of travel over 3 years',bd:'Cradle-to-grave (frame material, battery, charging electricity, end-of-life recycling)',el:'bauxite or lithium extracted, CO₂ emitted, e-waste',pr:'aluminium tube, battery cells, kWh electricity'},
  proto:'Riskiest assumption: the hinge survives repeated folding under load. Use a focused physical test rig cycled 1,000 times.', cld:'Scooter users → (+) sidewalk conflicts → (+) restrictions → (−) users: 1 negative, so balancing.'},
 {name:'BC hydroelectric dam', brief:'You are the engineer tasked with building a hydroelectric dam in BC (Lecture 22 case study).',
  need:'"A way to address the growing demand for low-carbon electricity in BC."', func:['Must generate ≥ 500 MW firm capacity','Must pass fish downstream'], obj:['Minimize flooded land area (ha)','Minimize levelized cost ($/MWh)','Minimize life-cycle GHGs (g CO₂e/kWh)'], cons:['Must obtain environmental assessment approval','Must satisfy duty to consult Indigenous nations','Must meet the Canadian Dam Association safety guidelines'],
  stake:'<b>Affected First Nations</b> are rights-holders with title and treaty rights: power (legal challenge), legitimacy and urgency (flooding of traditional lands). Salience 3, so collaborate or empower. Consider UNDRIP and the 5 Rs.',
  risks:[['Reservoir-induced slope failure','Safety','Preventable',2,5,'Mitigate: geotechnical investigation and monitoring'],['Cost overruns (as at Site C)','Project management','Preventable',4,4,'Mitigate: contingency, staged contracts'],['Drought reduces inflows (climate change)','Technical','External',3,3,'Accept and adapt in the design']],
  ethics:'You discover that the geotechnical data shows a weak clay layer, but the project director says disclosing it now would delay financing.', lca:{fu:'1 kWh delivered to the grid over 100 years',bd:'Cradle-to-grave including reservoir methane and decommissioning',el:'CH₄ and CO₂ from flooded biomass, land use change',pr:'cement, steel, turbines, diesel'},
  proto:'Riskiest assumption: the spillway handles the probable maximum flood. Use a physical scale hydraulic model plus a CFD virtual model.', cld:'Reservoir level → (+) power output → (+) revenue → (+) operation investment... drought → (−) inflow: identify the balancing loops in operations.'}
];
G.scenario = function(r, task){
  const S = pick(r,SCEN); const T = task || pick(r,['spec','risk','ethics','lca','proto','engage']);
  const head = `<p><b>Scenario: ${S.name}.</b> ${S.brief}</p>`;
  const M = {
   spec:{marks:5, q:'(a) Write a need statement (no embedded solution) [1]. (b) Write two functions, two objectives and two constraints [3]. (c) Identify the stakeholder with the highest salience and justify it [1].',
    sol:`(a) ${S.need}<br>(b) Functions: ${S.func.join('; ')}. Objectives: ${S.obj.slice(0,2).join('; ')}. Constraints: ${S.cons.slice(0,2).join('; ')}.<br>(c) ${S.stake}<p class="small">Marking: the need statement is negative with no solution and names a population. Objectives have units and a direction. Constraints are pass/fail limits (budget, time, codes).</p>`},
   risk:{marks:4, q:'Identify three risks. For each, give its type and source, a likelihood and severity score on a 5×5 matrix, and an appropriate management strategy (avoid, mitigate, transfer or accept).',
    sol:tbl(['Risk','Type','Source','L','S','L×S','Strategy'],S.risks.map(x=>[x[0],x[1],x[2],x[3],x[4],'<b>'+x[3]*x[4]+'</b>',x[5]]))+'<p class="small">After any mitigation, re-examine the design for new risks introduced by the change. Safety risks with catastrophic severity need action even when their likelihood is low.</p>'},
   ethics:{marks:4, q:`Ethical dilemma: <i>${S.ethics}</i> (a) Which code-of-ethics tenet(s) apply? [1] (b) Analyse the options using two ethical theories [2]. (c) What do you do, and how do you escalate? [1]`,
    sol:'(a) Tenet 1 (hold paramount public safety and the environment) is paramount. Also relevant: 3 (avoid conflicts of interest, disclose them), 5 (integrity, honest professional comment), 6 (present the consequences of ignoring advice) and 7 (report unsafe or unethical practices). EGBC adds distinguishing facts from assumptions and due diligence.<br>(b) <b>Duty ethics</b>: you must not deceive or accept inducements, whatever the consequences. Would it work if every engineer did this? <b>Utilitarianism</b>: short-term savings or schedule are outweighed by the expected harm (probability × severity) to many people. <b>Rights ethics</b>: the public\'s right to safety and to accurate information outweighs the employer\'s interests.<br>(c) Screen out options that break the law or code. Refuse or disclose the conflict, document the facts, and raise it with your supervisor. Use <b>gradual escalation</b>: supervisor → senior management → client → EGBC or the regulator if public safety remains at risk (duty to warn).'},
   lca:{marks:4, q:'You want to use LCA to compare design options. State (a) the goal, (b) a suitable functional unit, (c) the system boundary, and (d) two elementary flows and two product flows for the inventory.',
    sol:`(a) Compare design alternatives to choose the lower-impact option, for the design team and the client. (b) FU: <b>${S.lca.fu}</b>. (c) ${S.lca.bd}. (d) Elementary (to and from nature): ${S.lca.el}. Product (within the technosphere): ${S.lca.pr}. Impact categories: climate change, resource depletion, land use, human health.`},
   proto:{marks:2, q:'What early-stage prototype would you use to test your riskiest assumption? Classify it (physical/virtual × focused/comprehensive) and explain how the results feed back into the design process.',
    sol:`${S.proto} Results feed back into the specifications, risk table and design. If the assumption fails, iterate back to Stage 2 or 3. (Ch 9.5: identify the need → choose the type → build and use → reflect and iterate.)`},
   engage:{marks:3, q:'(a) Which interest- or rights-holder needs the deepest engagement, and where on the engagement continuum should you aim? [1] (b) Which rung of the Ladder of Inclusive Innovation should the project target, and why? [1] (c) Name two community capitals the project could build. [1]',
    sol:`(a) ${S.stake}<br>(b) Aim for <b>Level 4 (Process)</b> or higher: the affected groups help develop the solution, not just receive it (unlike the PlayPump at Level 1).<br>(c) For example, <b>human</b> capital (training local operators and workers) and <b>built</b> capital (infrastructure), plus <b>social</b> or <b>political</b> capital through partnership and governance roles.`},
   cld:{marks:3, q:'Sketch a causal loop diagram with at least one feedback loop for this system. Label the link polarities and identify each loop as reinforcing or balancing.',
    sol:`Example: ${S.cld}<br>Rule: count the negative links. An even number means reinforcing (R), an odd number means balancing (B). Mark delays with ||.`}
  };
  const m=M[T]; return {title:'Short answer: '+({spec:'Design specifications',risk:'Risk management',ethics:'Ethics',lca:'Life cycle assessment',proto:'Prototyping',engage:'Engagement & inclusion',cld:'Systems thinking'})[T], unit:({spec:'u2',risk:'u8',ethics:'u13',lca:'u11',proto:'u6',engage:'u14',cld:'u10'})[T], marks:m.marks, q:head+m.q, sol:'<p class="small"><b>Model answer</b> (answers will vary; justify every choice).</p>'+m.sol};
};

/* ================= Mock final ================= */
G.buildMock = function(seed, opts){
  const r = G.rng(seed); const units = window.UNITS;
  const pool = []; units.forEach(u=> u.qs.forEach(q=>{ if(q.opts && (opts.calc || !(q.calc||u.calc2022))) pool.push(Object.assign({unit:u.id},q)); }));
  const byUnit = {}; pool.forEach(q=> (byUnit[q.unit]=byUnit[q.unit]||[]).push(q));
  const chosen = new Set(); const mcq=[];
  Object.keys(byUnit).forEach(u=>{ const q=pick(r,byUnit[u]); chosen.add(q.id); mcq.push(q); });
  const rest = shuffle(r, pool.filter(q=>!chosen.has(q.id)));
  while(mcq.length<20 && rest.length) mcq.push(rest.shift());
  const gens = [G.satMCQ(r), G.riskMCQ(r), G.cldMCQ(r), G.cpmMCQ(r), G.riskTypeMCQ(r)].map((g,i)=>Object.assign({id:'mock-g'+i},g));
  const allM = shuffle(r, mcq.concat(gens));
  const sa = [G.cpm(r), G.wdm(r), G.scenario(r,'spec'), G.scenario(r, pick(r,['risk','ethics'])), G.scenario(r, pick(r,['lca','cld','engage','proto']))];
  if(opts.calc) sa.push(pick(r,[G.pv,G.mixing,G.cancer,G.carbon])(r));
  return {mcq: allM, sa};
};

/* ================= Challenge problems ================= */
G.CHALLENGE = [
{id:'ch1',unit:'u3',d:3,title:'Two critical paths: where do you crash?',
q:`In the Lecture 4 A–J network, there are two critical paths (C–H–I and C–E–J, 26 days). A manager offers to add resources that cut <b>I</b> from 9 to 5 days at a cost of $4,000, or cut <b>C</b> from 9 to 7 days at a cost of $6,000. (a) What is the project length after each option? (b) Which option is better value? (c) After cutting C by 2 days, what is the new critical path?`,
sol:`(a) Cutting I: C–H–I = 22, but C–E–J is still <b>26</b>, so there is no improvement. Cutting C: both C-paths shrink by 2, giving C–H–I = 24 and C–E–J = 24. Check the others: A–D–J = 20, A–D–G = 15, A–F–G = 12, C–E–G = 19. New length = <b>24 days</b>.<br>(b) Cutting C saves 2 days for $6,000. Cutting I saves 0 days. Only <b>C</b> is worthwhile.<br>(c) <b>Both C–H–I and C–E–J</b> remain critical at 24 days.
<div class="callout trap">Crashing an activity on just one of several parallel critical paths never shortens the project. Look for activities shared by all the critical paths.</div>`},
{id:'ch2',unit:'u3',d:3,title:'SS and FF dependencies in a Gantt chart',
q:`Add to the A–J example: <b>K</b> (1 day) with FF(F), meaning K can't finish until F finishes, and <b>L</b> (2 days) with SS(H), meaning L can't start until H starts. Neither has successors. Find the earliest start and finish of K and L. Does either change the 26-day project length?`,
sol:`F runs from day 5 to 8 (ES 5, EF 8). K must finish no earlier than 8. With a 1-day duration and no other constraint, K could start at 0, but its finish must be ≥ 8, so <b>K runs 7–8</b>.<br>H starts at 9, so L can start no earlier than 9: <b>L runs 9–11</b>.<br>Both end well before 26, so <b>the length is unchanged</b>. K's float is 26 − 8 = 18 and L's is 26 − 11 = 15.
<div class="callout trap">SS and FF constrain different ends of the bar. Read them as "start of B ≥ start of A" (SS) and "finish of B ≥ finish of A" (FF).</div>`},
{id:'ch3',unit:'u3',d:3,title:'Why the dummy activity?',
q:`Draw the A–J example as <b>Activity-on-Arrow</b>. Explain precisely why dummy activities are needed for (i) D depends on A and B, while F depends on A only; and (ii) J depends on D and E, while G depends on D, E and F. How many dummies does the minimal AOA diagram need?`,
sol:`(i) A's finish event must feed both D and F, while B feeds only D. If A and B ended at the same event, F would wrongly depend on B. So A gets its own end event, and a dummy (zero time) links A's end event to D's start event.<br>(ii) D and E both feed J and G, but F feeds only G. Put D and E into a common event (D needs a dummy into it, since D and E come from different start events), then add a dummy from that event to G's start event, which F also enters.<br>So the minimal diagram uses <b>2–3 dummies</b> depending on the layout (Lecture 4, slide 39 uses 3 dashed arrows). Dummies consume no time and exist so that lines don't cross or split and logic is not misrepresented.`},
{id:'ch4',unit:'u5',d:3,title:'WDM: how robust is the Foldup Scooter?',
q:`In the Lecture 7 WDM (weights Cost 40, Size 30, Speed 20, Durability 10, giving HB 63, FS 71, ES 65), suppose weight shifts from <b>Speed to Cost</b> by x percentage points (Size and Durability fixed). (a) Write each total as a function of x. (b) At what x does FS lose first place, and to which concept? (c) Is this within the ±10% uncertainty used in class?`,
sol:`Moving x points from Speed to Cost changes each total by x(Cost score − Speed score)/100.<br>(a) HB = 63 + x(80 − 30)/100 = 63 + 0.50x. FS = 71 + x(75 − 90)/100 = 71 − 0.15x. ES = 65 + x(85 − 40)/100 = 65 + 0.45x.<br>(b) ES = FS when 65 + 0.45x = 71 − 0.15x, so <b>x = 10</b> (Cost 50%, Speed 10%) and both totals = 69.5. HB = FS when x = 12.3. So FS first loses to <b>ES at x &gt; 10</b>.<br>(c) It is exactly at the edge of ±10%, so the decision is <b>sensitive</b>. The team should involve stakeholders in agreeing the weights.`},
{id:'ch5',unit:'u5',d:3,title:'Clamping and minimize-criteria traps',
q:`Size (minimize): Min ST = 1.5 m, Max ST = 0.5 m. Three concepts measure 0.4 m, 1.0 m and 1.7 m. (a) Compute the raw formula value for each. (b) What scores should be used in the WDM? (c) A teammate instead computes (P − 0.5)/(1.5 − 0.5) × 100 for 1.0 m and gets 50. Is that a coincidence?`,
sol:`(a) 0.4: (0.4 − 1.5)/(0.5 − 1.5) × 100 = <b>110</b>. 1.0: <b>50</b>. 1.7: (1.7 − 1.5)/(−1) × 100 = <b>−20</b>.<br>(b) The satisfaction curve is flat beyond the thresholds, so use <b>100, 50 and 0</b>.<br>(c) Yes, a coincidence: 1.0 is the midpoint. Their formula gives 0.4 → −10 and 1.7 → 120, so it is reversed. It rewards larger size, which is wrong for a minimize criterion.`},
{id:'ch6',unit:'u5',d:3,title:'Example Final solution landscape: full ranking',
q:`For the Example Final table (Existing 1, Existing 2, Novel 1, Novel 2 with weights 0.2/0.4/0.3/0.1), compute the weighted summation score of <b>all four</b> solutions. Which wins? Which criterion drives the result, and what is odd about how the method treats the most expensive solution?`,
img:['ex_q32_table.png'],
sol:`Maxima: 5.1 kg, $88.72, 16 L, 4.5.<br>Existing 1: 0.2(0.588) + 0.4(0.437) + 0.3(0.400) + 0.1(0.533) = <b>0.466</b>.<br>Existing 2: 0.2(0.412) + 0.4(0.363) + 0.3(0.150) + 0.1(0.822) = <b>0.355</b>.<br>Novel 1: 0.2(0.569) + 0.4(0) + 0.3(1) + 0.1(0.956) = <b>0.509</b>, the winner.<br>Novel 2: <b>0.381</b>.<br>Volume (0.3 weight) drives Novel 1's win. Oddity: with "1 − x/max", the most expensive option always gets <b>0</b> on cost, however close it is to the others, and the cheapest never gets 1. Normalization choices can change decisions, which is why the course's satisfaction-curve WDM defines explicit thresholds.`},
{id:'ch7',unit:'u8',d:3,title:'Equal scores, unequal risks',
q:`Risk P: likelihood 4 (likely), severity 1 (negligible). Risk Q: likelihood 1 (rare), severity 4 (major), which involves possible serious injury to the public. Both score 4. (a) Should they get equal priority? (b) The team proposes buying insurance for Q. Evaluate. (c) After adding a guard to reduce Q, what must the team do next?`,
sol:`(a) <b>No.</b> The matrix score treats them alike, but Q involves public safety, which the code of ethics makes <b>paramount</b>. Severity-dominated risks deserve mitigation even at low likelihood.<br>(b) Insurance is <b>transfer</b>. It moves the financial consequence but does nothing to the likelihood or severity of harm to people, so it is not an acceptable sole response to a safety risk. Use <b>mitigation</b> (reduce likelihood and/or severity) or avoidance.<br>(c) Re-examine the modified design for <b>new risks introduced by the change</b> (e.g. pinch points from the guard), then re-score. That follows the risk-analysis loop: identify → analyze → acceptable?`},
{id:'ch8',unit:'u10',d:3,title:'Counting loops with shared links',
q:`Variables: Ridership (R), Fare revenue (F), Service frequency (S), Crowding (C). Links: R→F (+), F→S (+), S→R (+), R→C (+), C→R (−), S→C (−). (a) List every feedback loop and its type. (b) Which loop dominates early, when the buses are empty?`,
sol:`(a) Loop 1: R→F→S→R has 0 negatives, so <b>reinforcing</b>. Loop 2: R→C→R has 1 negative, so <b>balancing</b> (crowding deters riders). Loop 3: R→F→S→C→R has 2 negatives (S→C and C→R), so <b>reinforcing</b>: more service means less crowding, which means more riders. Total: <b>2R, 1B</b>.<br>(b) When the buses are empty, crowding is low, so the reinforcing growth loops dominate. The balancing crowding loop matters once capacity is approached.
<div class="callout trap">A loop that contains two negatives is reinforcing. Count the negative links, not the overall "feel" of the loop.</div>`},
{id:'ch9',unit:'u2',d:3,title:'Validation vs verification vs screening',
q:`Classify each activity as <b>validation</b>, <b>verification</b>, <b>screening</b> or <b>none</b>: (a) Showing the draft requirements list to residents to check it captures their concerns. (b) Load-testing the finished bridge prototype to confirm it carries 2× the design load. (c) Removing a concept because it exceeds the $450 budget. (d) Asking users to rank three concepts by appeal.`,
sol:`(a) <b>Validation</b>: checking that needs were translated correctly into specifications (Stage 1). (b) <b>Verification</b>: checking that the solution meets the requirements. (c) <b>Screening</b>: a pass/fail check against a requirement. (d) <b>None</b> of these. It is <b>ranking</b> (or stakeholder input to evaluation criteria).`},
{id:'ch10',unit:'u2',d:3,title:'Tricky needs and specification types',
q:`For an e-bike share program, classify each: (a) "Bikes must not catch fire while parked." (b) Users love it when the app shows a pastry discount at the café next to the dock, though no one asked for it. (c) "I want the bikes to be cheaper than the bus." (d) "Minimize average dock walking distance (m)." (e) "Must comply with BC Motor Vehicle Act e-bike rules."`,
sol:`(a) Threshold need. Expected but unmentioned, it becomes a <b>requirement</b> (a function or constraint). (b) <b>Latent need</b>, a delighter. (c) <b>Expressed need</b>, which can be translated into an evaluation criterion (minimize cost per trip) and possibly a constraint. (d) <b>Evaluation criterion (objective)</b>. (e) <b>Constraint</b> (law or regulation).`},
{id:'ch11',unit:'u11',d:3,title:'LCA scope trap: cradle-to-gate comparisons',
q:`Supplier X reports a cradle-to-gate footprint of 8 kg CO₂e for its aluminium scooter frame. Supplier Y reports cradle-to-grave 11 kg CO₂e for its steel frame. Which is better? What must be checked before deciding?`,
sol:`<b>You can't tell yet.</b> The boundaries differ. X excludes distribution, use and end of life, while Y includes them. Check that both use: the same <b>functional unit</b> (e.g. a frame supporting a 100 kg rider for 10,000 km, since aluminium might need replacing sooner or makes the scooter lighter and changes use-phase energy); the same <b>system boundary</b>; the same impact method and data year; and the same recycling assumptions (aluminium recycling saves about 97% of primary energy: 220,600 vs 5,060 kJ/kg in table T5). Then interpret, and preferably test the sensitivity to those assumptions.`},
{id:'ch12',unit:'u13',d:3,title:'Re-running the Pinto numbers',
q:`Redo Ford's cost–benefit analysis using Transport Canada's 2019 value of a statistical life ($8.1M), keeping 180 deaths. Assume injuries are $67,000 × 7 and vehicles $700 × 7 (scaled to 2022 dollars), and the fix costs $75 per vehicle on 12.5 M vehicles (2022 dollars). Does the BPL formula now require the fix? Why is a purely utilitarian CBA still ethically incomplete?`,
sol:`Benefit = 180 × 8.1M + 180 × 469,000 + 2,100 × 4,900 = 1,458M + 84.4M + 10.3M = <b>about $1.55 billion</b>. Cost = 12.5M × $75 = <b>$937.5M</b>. B &lt; PL, so the <b>fix is required</b> under BPL.<br>It is still incomplete because results swing on contested inputs (VSL, per-unit cost), as the court found. It also treats deaths as tradable costs (rights ethics: the right to life and security), ignores who bears the harm (distribution and equity), and the code of ethics makes public safety <b>paramount</b> rather than one term in a sum.`},
{id:'ch13',unit:'u13',d:3,title:'Values vs code vs law',
q:`An engineer personally believes a small amount of untreated runoff into a creek is harmless and that permit limits are excessive. The client asks them to sign off on a design that slightly exceeds the permit. Locate this on the ethical-framework Venn diagram and state what the engineer must do.`,
sol:`The request is <b>outside the law</b>, and a code of ethics must lie entirely within the law, so it is also outside the code. The engineer's personal values may agree with the client's, but engineers are held to a <b>higher standard</b> and must follow the code (tenet 1 on environmental protection, and "have regard for enactments") <b>even if it conflicts with their personal values</b>. They must refuse to seal, explain the consequences of ignoring their advice (tenet 6), propose compliant alternatives, and escalate gradually if pressured.`},
{id:'ch14',unit:'u14',d:3,title:'Salience vs continuum vs ladder',
q:`A First Nation whose territory a pipeline crosses has power, urgency and legitimacy. The company emails them project updates and holds one open house. (a) Which salience strategy does Lecture 3 recommend? (b) Where is the company's actual engagement on the continuum? (c) What ladder level does a co-owned, co-governed project reach?`,
sol:`(a) Salience 3: inform, provide input and <b>involve in decision-making</b> (use), and consider <b>collaborating</b> throughout. (b) Emails are <b>Inform</b>, and an open house is at most <b>Consult</b>, which is far below what is needed. Even full permits wouldn't secure a social licence to operate. (c) Co-ownership and shared governance reach <b>Level 5 (Structure)</b>, above Level 4 (Process).`},
{id:'ch15',unit:'u9',d:3,title:'IPAT: what efficiency is needed?',
q:`A city's population will grow 30% and affluence 50% by 2050. The city wants total impact to fall 40% from today. By what percentage must technology (impact per unit of consumption) fall?`,
sol:`Target: I₂/I₁ = 0.60 = 1.30 × 1.50 × T, so T = 0.60/1.95 = 0.3077. Technology impact must fall <b>about 69%</b>. This shows why efficiency alone struggles when P and A grow (and IPAT ignores rebound effects).`},
{id:'ch16',unit:'u9',d:2,title:'Planetary boundaries: count and interpret',
q:`(a) How many planetary boundaries are there, and how many were crossed in the 2025 update? (b) Name two that were not yet crossed. (c) Which sustainability model, TBL or nested, is consistent with treating these as hard limits?`,
sol:`(a) <b>9</b>, with <b>7 crossed</b> in 2025 (6 of 9 in 2023, 4 of 7 assessed in 2015, 3 of 7 assessed in 2009). (b) <b>Stratospheric ozone depletion</b> and <b>atmospheric aerosol loading</b>. (Ocean acidification was assessed as crossed in 2025.) (c) The <b>nested / embedded</b> model, where the economy sits inside society inside the environment.`},
{id:'ch17',unit:'u6',d:3,title:'Prototype classification edge cases',
q:`Classify each prototype (physical/virtual, focused/comprehensive): (a) a full-size cardboard scooter with sandbags taped in to reach the target weight; (b) a full CAD assembly of the folded scooter placed in a CAD lecture hall; (c) a spreadsheet battery-energy model of the hill climb; (d) a working early scooter locked outside the library for a week with a GPS tag.`,
sol:`(a) Physical, <b>in between</b>: full size and weight but no function. (b) <b>Virtual, comprehensive</b>. (c) <b>Virtual, focused</b>. (d) <b>Physical, comprehensive</b>, in real conditions. (Lecture 8, slide 27.)`},
{id:'ch18',unit:'u16',d:2,title:"Bloom's level of exam questions",
q:`Assign a Bloom's level to each: (a) "Define latent need." (b) "Compute the critical path for this network." (c) "Which of these two LCA studies is more credible, and why?" (d) "Design a stakeholder engagement plan for a new dam."`,
sol:`(a) <b>Remember</b>. (b) <b>Apply</b> (and Analyze). (c) <b>Evaluate</b>. (d) <b>Create</b>. Prepare accordingly: retrieval practice for (a), worked practice for (b), comparing and critiquing for (c), and drafting with feedback for (d).`}
];
G.CHALLENGE_GENS = [
 {key:'cpmh', title:'Random hard CPM network (float and delays)', fn:r=>G.cpm(r,true)},
 {key:'wdmh', title:'Random WDM with sensitivity (break-even weight)', fn:r=>G.wdm(r,true)},
 {key:'pvh', title:'Random PV comparison with break-even (2022-style)', fn:r=>G.pv(r,true)},
 {key:'cld', title:'Random CLD loop polarity', fn:r=>G.cldMCQ(r)},
 {key:'scen', title:'Random scenario short answer', fn:r=>G.scenario(r)}
];
})();

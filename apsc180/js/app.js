// Main app: navigation, unit pages, question cards, progress, search
(function () {
  const C = window.COURSE;
  const view = document.getElementById('view');
  const DIFF = { 1: 'Easy', 2: 'Medium', 3: 'Hard', 4: 'Exam-level' };
  const KIND = {
    off: ['off', 'Official solution · from the course slides'],
    key: ['key', 'Final answer from the official answer key · step-by-step working written for this guide'],
    tb: ['key', 'Worked solution written for this guide · final answer checked against the textbook answer section'],
    gen: ['gen', 'Worked solution written for this guide · no official solution was provided']
  };
  const STORE = 'apsc180-done-v1';
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch (e) { }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify([...done])); } catch (e) { } };

  const allQ = [];
  C.units.forEach(u => u.questions.forEach(q => allQ.push(q)));
  const qById = Object.fromEntries(allQ.map(q => [q.id, q]));
  const secTitle = {};
  C.units.forEach(u => u.sections.forEach(s => { secTitle[u.n + ':' + s.key] = s.titleText; }));

  // ---------- rendering helpers ----------
  const slideImg = s => `<img loading="lazy" src="img/slides/${s}.jpg" alt="Lecture slide ${s}">`;
  function blocksHtml(blocks) {
    return blocks.map(b => {
      if (b.type === 'md') return `<div class="notes">${b.html}</div>`;
      if (b.type === 'slide') return `<figure class="slide">${b.s.map(slideImg).join('')}${b.cap ? `<figcaption>${b.cap}</figcaption>` : ''}</figure>`;
      if (b.type === 'ex') {
        const qpart = (b.text || '') + b.q.map(slideImg).join('');
        return `<div class="ex"><div class="ex-tag">Worked example from class</div><div class="ex-title">${b.title}</div>
          <div class="ex-q">${qpart}</div>
          <div class="q-actions" style="padding:0"><button class="btn" data-act="exsol" aria-expanded="false">Show instructor's solution</button></div>
          <div class="ex-sol" hidden>${b.s.map(slideImg).join('')}</div></div>`;
      }
      return '';
    }).join('');
  }
  function qCard(q, opts) {
    opts = opts || {};
    const k = KIND[q.kind] || KIND.gen;
    const isDone = done.has(q.id);
    let body = '';
    if (q.qHtml) body += `<div class="qtext notes">${q.qHtml}</div>`;
    if (q.img) body += `<img class="qimg" loading="lazy" src="${q.img}" alt="Question ${L.esc(q.src || q.id)}">`;
    if (q.qslides) body += q.qslides.map(slideImg).join('');
    if (/^Generated/.test(q.src || '')) body += `<div class="gen-note">Generated practice question: written for this guide because the course files have no practice for this exact point.</div>`;
    const sol = `<span class="sol-badge ${k[0]}">${k[1]}</span>${q.solHtml || ''}${(q.sslides || []).map(slideImg).join('')}`;
    return `<article class="q${isDone ? ' done' : ''}" id="q-${q.id}" data-id="${q.id}">
      <header class="q-head"><span class="q-src">${L.esc(q.src || '')}${opts.showUnit ? `<span class="qid">Unit ${q.unit}</span>` : ''}</span>
        <span class="diff d${q.diff}">${DIFF[q.diff] || ''}</span>
        <label class="donebox"><input type="checkbox" data-act="done" ${isDone ? 'checked' : ''}> Done</label></header>
      <div class="q-body">${body}</div>
      <div class="q-actions">${q.ansHtml ? `<button class="btn" data-act="ans" aria-expanded="false">Show answer</button>` : ''}
        <button class="btn primary" data-act="sol" aria-expanded="false">Show solution</button></div>
      ${q.ansHtml ? `<div class="ans" hidden><b>Answer:</b> ${q.ansHtml}</div>` : ''}
      <div class="sol" hidden>${sol}</div>
    </article>`;
  }

  // ---------- nav ----------
  function unitProg(u) { const t = u.questions.length, d = u.questions.filter(q => done.has(q.id)).length; return [d, t]; }
  function renderNav() {
    const cur = parseRoute();
    const is = (page, n) => cur.page === page && (n === undefined || +cur.n === n);
    let h = `<a class="navlink ${is('home') ? 'active' : ''}" href="#home"><span class="navnum">⌂</span><span class="navtxt">Home & how to use</span></a>
      <a class="navlink ${is('formulas') ? 'active' : ''}" href="#formulas"><span class="navnum">ƒ</span><span class="navtxt">Formula sheet & exam tips</span></a>
      <div class="navgroup">Units (notes → practice)</div>`;
    C.units.forEach(u => {
      const [d, t] = unitProg(u);
      h += `<a class="navlink ${is('unit', u.n) ? 'active' : ''}" href="#unit-${u.n}"><span class="navnum">${u.n}</span><span class="navtxt">${u.short}</span><span class="navprog ${d === t && t ? 'full' : ''}">${d}/${t}</span></a>`;
    });
    h += `<div class="navgroup">Exam prep</div>
      <a class="navlink ${is('mock') ? 'active' : ''}" href="#mock"><span class="navnum">✎</span><span class="navtxt">Mock final exam</span></a>
      <a class="navlink ${is('challenge') ? 'active' : ''}" href="#challenge"><span class="navnum">★</span><span class="navtxt">Challenge problems</span></a>`;
    document.getElementById('nav').innerHTML = h;
    const tot = allQ.length, dn = allQ.filter(q => done.has(q.id)).length;
    document.getElementById('overall').innerHTML = `Progress: <b>${dn}</b> of ${tot} course questions done<div class="bar"><i style="width:${tot ? 100 * dn / tot : 0}%"></i></div>`;
  }

  // ---------- pages ----------
  function home() {
    const totalQ = allQ.length;
    const nOff = allQ.filter(q => q.kind === 'off').length, nKey = allQ.filter(q => q.kind === 'key' || q.kind === 'tb').length;
    const nGenQ = allQ.filter(q => /^Generated/.test(q.src || '')).length;
    let h = `<div class="eyebrow">UBC Okanagan · APSC 180 · 2026 Winter Term 1</div>
      <h1>Statics Study Guide</h1>
      <p class="lede">All 12 units of the course, in lecture order. Each unit gives the <b>class notes first</b>, then the <b>course questions on that topic</b>, from easy to exam-level. Every question has a <b>Show solution</b> button.</p>
      <div class="cards">${C.units.map(u => { const [d, t] = unitProg(u); return `<a class="card" href="#unit-${u.n}"><div class="n">UNIT ${u.n}</div><div class="t">${u.title}</div><div class="s">${u.lecNames} · ${t} questions${d ? ` · ${d} done` : ''}</div></a>`; }).join('')}
      <a class="card feature" href="#mock"><div class="n">EXAM PREP</div><div class="t">Mock Final Exam</div><div class="s">Generates a new full-course exam in the style of the midterm and final review problems, with a timer and full solutions.</div></a>
      <a class="card feature" href="#challenge"><div class="n">EXAM PREP</div><div class="t">Challenge Problems</div><div class="s">Hard word problems, rarely tested points and easily confused ideas, all solvable with course material.</div></a>
      <a class="card feature" href="#formulas"><div class="n">REFERENCE</div><div class="t">Formula Sheet & Exam Tips</div><div class="s">Midterm formula sheet, supports, distributed loads, friction and a problem-solving checklist.</div></a></div>
      <h2>How this guide is built</h2><div class="notes">
      <ul><li><b>${totalQ - nGenQ} questions</b> are taken directly from your course files: Tutorials 01–12, Extra Practice Sets 01–12, and the Mid-term and Final Review Sessions. They are shown as the <b>original images</b>, so figures appear exactly as in the PDFs. Another <b>${nGenQ} practice questions</b>, marked <i>Generated practice</i>, cover points that the files don't practise (distributed loads, wrenches, belt friction, wedges…).</li>
      <li>Within each topic, questions are ordered <b>Easy → Medium → Hard → Exam-level</b>.</li>
      <li>Each solution is labelled with where it came from:</li></ul>
      <div class="legend"><span class="sol-badge off">Official solution</span> from the review-session or lecture slides
        <span class="sol-badge key">Answer key / textbook</span> final answer from the Extra Practice answer keys or the Hibbeler answer section; the step-by-step working was written for this guide
        <span class="sol-badge gen">Written for this guide</span> no official answer was available; every number was recalculated</div>
      <ul><li>The worked examples from class (Practice Problems and Class Activities) appear inside the notes, with the instructor's annotated slides behind <b>Show instructor's solution</b>.</li>
      <li>The <b>Mock Final Exam</b> generates a new 8-question, whole-course exam each time (with a 150-minute timer). The <b>Challenge Problems</b> page has hand-picked hard and easily confused problems, plus buttons that generate harder variants.</li>
      <li>Tick <b>Done</b> on a question to track progress. Progress is saved in this browser.</li>
      <li>Exams are graded <b>3/4 on procedure and 1/4 on the numbers</b> (Lecture 1), so always draw the FBD and state your sign convention, even when the numbers seem obvious. You need at least 45% on the final exam to pass the course.</li></ul></div>
      <p class="marks">${nOff} official · ${nKey} answer-key · ${totalQ - nOff - nKey} written-for-guide solutions · ${nGenQ} generated practice questions</p>`;
    view.innerHTML = h;
  }
  function unitPage(n, anchor) {
    const u = C.units.find(x => x.n === +n);
    if (!u) return home();
    const prev = C.units.find(x => x.n === u.n - 1), next = C.units.find(x => x.n === u.n + 1);
    let h = `<div class="eyebrow">Unit ${u.n} of ${C.units.length}</div><h1>${u.title}</h1>
      <div class="meta"><span class="chip">Notes: ${u.lecNames}</span><span class="chip">Questions: ${u.sets}</span><span class="chip">${u.questions.length} practice questions</span></div>`;
    h += `<nav class="toc"><b>In this unit</b><ol>${u.sections.map(s => `<li><a href="#unit-${u.n}-${s.key}">${s.title}</a> <span class="cnt">· ${((n) => n + (n === 1 ? ' question' : ' questions'))(u.questions.filter(q => q.topic === s.key).length)}</span></li>`).join('')}</ol></nav>`;
    h += blocksHtml(u.intro);
    u.sections.forEach(s => {
      h += `<h2 id="s-${s.key}">${s.title}</h2>` + blocksHtml(s.blocks);
      const qs = u.questions.filter(q => q.topic === s.key).map((q, i) => [q, i]).sort((a, b) => a[0].diff - b[0].diff || a[1] - b[1]).map(x => x[0]);
      if (qs.length) h += `<div class="practice-h">Practice · ${s.titleText} (${qs.length})</div>` + qs.map(q => qCard(q)).join('');
    });
    h += `<div class="meta" style="margin-top:50px;justify-content:space-between">${prev ? `<a class="chip" href="#unit-${prev.n}">← Unit ${prev.n}: ${prev.short}</a>` : '<span></span>'}${next ? `<a class="chip" href="#unit-${next.n}">Unit ${next.n}: ${next.short} →</a>` : `<a class="chip" href="#mock">Mock final exam →</a>`}</div>`;
    view.innerHTML = h;
    if (anchor) { const el = document.getElementById(anchor); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
    else window.scrollTo(0, 0);
  }
  function extraPage(key, title, eyebrow) {
    view.innerHTML = `<div class="eyebrow">${eyebrow}</div><h1>${title}</h1>` + blocksHtml((C.extra || {})[key] || []);
    window.scrollTo(0, 0);
  }
  function searchPage(term) {
    term = (term || '').trim();
    const words = term.toLowerCase().split(/\s+/).filter(Boolean);
    let h = `<div class="eyebrow">Search</div><h1>Results for “${L.esc(term)}”</h1>`;
    if (!words.length) { view.innerHTML = h; return; }
    const hay = q => [q.src, q.ans, q.solText, q.topic, secTitle[q.unit + ':' + q.topic], 'unit ' + q.unit].join(' ').toLowerCase();
    const qs = allQ.filter(q => words.every(w => hay(q).includes(w)));
    const secs = [];
    C.units.forEach(u => u.sections.forEach(s => {
      const txt = (s.titleText + ' ' + s.blocks.map(b => (b.html || b.title || '').replace(/<[^>]+>/g, ' ')).join(' ')).toLowerCase();
      if (words.every(w => txt.includes(w))) secs.push([u, s]);
    }));
    h += `<div class="searchres">`;
    if (secs.length) h += `<h3>Notes sections (${secs.length})</h3>` + secs.map(([u, s]) => `<a class="hit" href="#unit-${u.n}-${s.key}"><b>${s.titleText}</b><br><small>Unit ${u.n} · ${u.short}</small></a>`).join('');
    h += `<h3>Questions (${qs.length})</h3>`;
    h += qs.slice(0, 60).map(q => qCard(q, { showUnit: true })).join('') || '<p>No questions match.</p>';
    h += `</div>`;
    view.innerHTML = h; window.scrollTo(0, 0);
  }

  // Routes are plain hash names (#home, #formulas, #unit-3, #unit-3-supports, #mock, #mock-123456,
  // #challenge, #search) so they survive the artifact viewer; old slash-style links still work.
  let searchTerm = '';
  function parseRoute() {
    let r = location.hash.slice(1);
    try { r = decodeURIComponent(r); } catch (e) { }
    if (r.startsWith('/')) {
      const p = r.slice(1).split('/');
      if (p[0] === 'u') return { page: 'unit', n: p[1], anchor: p[2] || '' };
      if (p[0] === 'search') return { page: 'search', term: p.slice(1).join('/') };
      return { page: p[0] || 'home', arg: p[1] };
    }
    let m = r.match(/^unit-(\d+)(?:-([\w-]+))?$/);
    if (m) return { page: 'unit', n: m[1], anchor: m[2] ? 's-' + m[2] : '' };
    m = r.match(/^mock(?:-(\d+))?$/);
    if (m) return { page: 'mock', arg: m[1] };
    return { page: ['formulas', 'challenge', 'search'].includes(r) ? r : 'home' };
  }
  function route() {
    const p = parseRoute();
    document.body.classList.remove('navopen');
    if (p.page === 'unit') unitPage(p.n, p.anchor);
    else if (p.page === 'formulas') extraPage('formulas', 'Formula Sheet & Exam Tips', 'Reference');
    else if (p.page === 'mock') window.GEN ? GEN.mockPage(view, p.arg) : (view.innerHTML = 'Loading…');
    else if (p.page === 'challenge') window.GEN ? GEN.challengePage(view) : (view.innerHTML = 'Loading…');
    else if (p.page === 'search' && (p.term || searchTerm)) searchPage(p.term || searchTerm);
    else home();
    renderNav();
  }

  // ---------- events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b) {
      const act = b.dataset.act;
      if (act === 'ans' || act === 'sol') {
        const card = b.closest('.q, .gq'); const panel = card.querySelector(':scope > .' + act);
        const open = panel.hidden; panel.hidden = !open; b.setAttribute('aria-expanded', open);
        if (act === 'sol') b.textContent = open ? 'Hide solution' : 'Show solution';
        if (act === 'ans') b.textContent = open ? 'Hide answer' : 'Show answer';
        return;
      }
      if (act === 'exsol') {
        const p = b.closest('.ex').querySelector('.ex-sol'); const open = p.hidden; p.hidden = !open; b.setAttribute('aria-expanded', open);
        b.textContent = open ? "Hide instructor's solution" : "Show instructor's solution"; return;
      }
    }
    const img = e.target.closest('.q-body img, .sol img, figure.slide img, .ex img');
    if (img) { const lb = document.getElementById('lightbox'); lb.querySelector('img').src = img.src; lb.hidden = false; return; }
    if (e.target.closest('#lightbox')) { document.getElementById('lightbox').hidden = true; }
  });
  document.addEventListener('change', e => {
    if (e.target.dataset.act === 'done') {
      const card = e.target.closest('.q'); const id = card.dataset.id;
      if (e.target.checked) done.add(id); else done.delete(id);
      card.classList.toggle('done', e.target.checked); save(); renderNav();
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.getElementById('lightbox').hidden = true; });
  let st;
  document.getElementById('search').addEventListener('input', e => {
    clearTimeout(st); const v = e.target.value;
    st = setTimeout(() => {
      searchTerm = v.trim();
      if (!searchTerm) location.hash = '#home';
      else if (location.hash !== '#search') location.hash = '#search';
      else route();
    }, 250);
  });
  // Two-click reset (confirm() dialogs are blocked inside the artifact viewer)
  const rp = document.getElementById('resetprog'); let rpT;
  rp.addEventListener('click', () => {
    clearTimeout(rpT);
    if (rp.dataset.armed) { delete rp.dataset.armed; rp.textContent = 'Reset progress'; done.clear(); save(); route(); return; }
    rp.dataset.armed = '1'; rp.textContent = 'Click again to clear every Done tick';
    rpT = setTimeout(() => { delete rp.dataset.armed; rp.textContent = 'Reset progress'; }, 4000);
  });
  document.getElementById('navopen').addEventListener('click', () => document.body.classList.add('navopen'));
  document.getElementById('navclose').addEventListener('click', () => document.body.classList.remove('navopen'));
  document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('navopen'));
  window.addEventListener('hashchange', route);
  window.APP = { qCard, blocksHtml, done, save, renderNav };
  route();
})();

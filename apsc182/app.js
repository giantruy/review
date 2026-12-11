/* APSC 182 study site: routing and rendering. Content lives in d1.js … d6.js, formula.js and gen.js. */
(function () {
'use strict';
var C = window.C182, G = window.GEN182 || {mock: [], hard: [], traps: []};
var view = document.getElementById('view'), tree = document.getElementById('tree');
var KEY = 'apsc182:';
var store = {
  get: function (k, d) { try { var v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }
};
var marks = store.get('marks', {});
var DIFF = ['', 'Easy', 'Medium', 'Hard', 'Max'];
var KIND = {ex: 'Lecture example', ic: 'iClicker', tut: 'Tutorial', asg: 'Assignment', exam: 'Exam prep', gen: 'New practice'};
var LECT = {L10: 'Lectures 10 & 11', L21: 'Lectures 21–22', L22: 'Lecture 22 review'};
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
function lname(L) { return LECT[L] || ('Lecture ' + L.slice(1)); }

/* ---------- index the content ---------- */
var topics = [], byId = {}, allQ = [];
C.units.sort(function (a, b) { return a.n - b.n; });
C.units.forEach(function (u) {
  u.topics.forEach(function (t) {
    t.unit = u; topics.push(t);
    t.qs.forEach(function (q, i) {
      q.topic = t; q.ord = i;
      if (byId[q.id]) console.warn('Duplicate question id', q.id);
      byId[q.id] = q; allQ.push(q);
    });
  });
});
var topicById = {}; topics.forEach(function (t) { topicById[t.id] = t; });

/* "L2:12-14" -> slide images; anything else is a path */
function imgs(spec) {
  if (!spec) return [];
  var out = [];
  (Array.isArray(spec) ? spec : [spec]).forEach(function (s) {
    var m = /^(L\d+):(\d+)(?:-(\d+))?$/.exec(s);
    if (m) { for (var p = +m[2]; p <= +(m[3] || m[2]); p++) out.push('s/' + m[1] + '/' + p + '.webp'); }
    else out.push(s);
  });
  return out;
}
function slideLabel(spec) {
  return (Array.isArray(spec) ? spec : [spec]).map(function (s) {
    var m = /^(L\d+):(\d+)(?:-(\d+))?$/.exec(s);
    return m ? lname(m[1]) + ', slide' + (m[3] ? 's ' + m[2] + '–' + m[3] : ' ' + m[2]) : '';
  }).filter(Boolean).join('; ');
}

/* ---------- math ---------- */
function math(el) {
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(el, {delimiters: [
        {left: '$$', right: '$$', display: true}, {left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}],
        throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'svg']});
    } catch (e) { console.warn(e); }
  }
}

/* ---------- question cards ---------- */
function solHTML(q) {
  var h = '';
  if (q.ans) h += '<p class="ansl"><b>Answer:</b> ' + q.ans + '</p>';
  if (q.simg) {
    h += '<div class="lab">' + (q.slab || ('Instructor’s worked solution · ' + slideLabel(q.simg))) + '</div>';
    imgs(q.simg).forEach(function (s) { h += '<img loading="lazy" data-src="' + s + '" alt="Worked solution page">'; });
  }
  if (q.sol) h += '<div class="lab' + (q.simg ? '' : ' gen') + '">' + (q.simg ? 'Typed solution (checked)' : (q.kind === 'gen' ? 'Worked solution' : 'Worked solution (written for this site, checked against the official answer where one exists)')) + '</div><div class="html">' + q.sol + '</div>';
  if (q.note) h += '<p class="note">' + q.note + '</p>';
  return h;
}
function card(q, o) {
  o = o || {};
  var m = marks[q.id] || '';
  var h = '<article class="qc' + (m === 'ok' ? ' ok' : m === 'miss' ? ' miss' : '') + '" id="q-' + q.id + '" data-id="' + q.id + '">';
  h += '<div class="qh"><span class="pill d' + q.diff + '">' + DIFF[q.diff] + '</span>';
  h += '<span class="src">' + esc(q.src) + (o.showTopic ? ' · <a href="#t/' + q.topic.id + '">' + q.topic.id + ' ' + esc(q.topic.title) + '</a>' : '') + '</span>';
  h += '<span class="tag' + (q.kind === 'gen' ? ' gen' : '') + '">' + KIND[q.kind] + '</span>';
  if (q.marks) h += '<span class="tag">' + q.marks + ' marks</span>';
  h += '</div><div class="qb">';
  if (q.q) h += '<div class="html">' + q.q + '</div>';
  imgs(q.img).forEach(function (s) { h += '<img loading="lazy" src="' + s + '" alt="Question as it appears in the course material">'; });
  if (q.fig) h += q.fig.replace('<svg', '<svg class="fig"');
  if (q.mc) {
    h += '<div class="choices" data-key="' + (q.key || '') + '">';
    q.mc.forEach(function (c, i) { h += '<button class="choice" data-l="' + 'abcdefgh'[i] + '">' + 'abcdefgh'[i] + '. ' + c + '</button>'; });
    h += '</div>';
    if ((q.key || '').indexOf(',') > 0) h += '<p class="tip" style="max-width:780px;margin:8px auto 0">Select all that apply, then <button class="mk chk">Check</button></p>';
  }
  h += '</div><div class="qf"><button class="btn ghost tog" aria-expanded="false">Show solution</button><span class="sp"></span>';
  [['ok', 'Got it'], ['miss', 'Missed'], ['rev', 'Review later']].forEach(function (b) {
    h += '<button class="mk' + (m === b[0] ? ' on' : '') + '" data-v="' + b[0] + '">' + b[1] + '</button>';
  });
  h += '</div><div class="sol">' + solHTML(q) + '</div></article>';
  return h;
}
function loadSolImgs(el) { el.querySelectorAll('img[data-src]').forEach(function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); }); }

document.addEventListener('click', function (e) {
  var t = e.target.closest('button'); if (!t) return;
  var qc = t.closest('.qc');
  if (t.classList.contains('tog') && qc) {
    var open = qc.classList.toggle('open'); t.textContent = open ? 'Hide solution' : 'Show solution'; t.setAttribute('aria-expanded', open);
    if (open) loadSolImgs(qc);
  } else if (t.classList.contains('mk') && t.dataset.v && qc && qc.dataset.id) {
    var id = qc.dataset.id, v = t.dataset.v;
    if (marks[id] === v) delete marks[id]; else marks[id] = v;
    store.set('marks', marks);
    qc.querySelectorAll('.mk[data-v]').forEach(function (b) { b.classList.toggle('on', marks[id] === b.dataset.v); });
    qc.classList.toggle('ok', marks[id] === 'ok'); qc.classList.toggle('miss', marks[id] === 'miss');
    drawTree();
  } else if (t.classList.contains('choice')) {
    var box = t.closest('.choices'), key = box.dataset.key;
    if (!key || box.classList.contains('done')) { t.classList.toggle('pick'); return; }
    if (key.indexOf(',') > 0) { t.classList.toggle('pick'); return; }
    gradeChoices(box, [t.dataset.l]);
  } else if (t.classList.contains('chk')) {
    var bx = qc.querySelector('.choices');
    gradeChoices(bx, [].map.call(bx.querySelectorAll('.choice.pick'), function (b) { return b.dataset.l; }));
  }
});
function gradeChoices(box, picked) {
  var key = box.dataset.key.split(',');
  box.classList.add('done');
  box.querySelectorAll('.choice').forEach(function (b) {
    var l = b.dataset.l;
    b.classList.remove('pick');
    if (key.indexOf(l) >= 0) b.classList.add('right');
    else if (picked.indexOf(l) >= 0) b.classList.add('wrong');
  });
  var right = picked.length === key.length && picked.every(function (l) { return key.indexOf(l) >= 0; });
  var qc = box.closest('.qc');
  if (qc && qc.dataset.id && !marks[qc.dataset.id]) {
    marks[qc.dataset.id] = right ? 'ok' : 'miss'; store.set('marks', marks);
    qc.querySelectorAll('.mk[data-v]').forEach(function (b) { b.classList.toggle('on', marks[qc.dataset.id] === b.dataset.v); });
    qc.classList.toggle('ok', right); qc.classList.toggle('miss', !right); drawTree();
  }
  return right;
}

/* ---------- sidebar ---------- */
function stats(qs) {
  var ok = 0, miss = 0;
  qs.forEach(function (q) { if (marks[q.id] === 'ok') ok++; else if (marks[q.id] === 'miss') miss++; });
  return {n: qs.length, ok: ok, miss: miss};
}
var current = '';
function drawTree() {
  var h = '';
  C.units.forEach(function (u) {
    h += '<div class="unit"><b>Module ' + u.n + ' · ' + esc(u.title) + '</b>';
    u.topics.forEach(function (t) {
      var s = stats(t.qs);
      h += '<a class="tp' + (current === t.id ? ' on' : '') + '" href="#t/' + t.id + '"><span>' + t.id + ' ' + esc(t.title) + '</span><i>' + s.ok + '/' + s.n + '</i></a>';
      h += '<div class="meter"><span style="width:' + (100 * s.ok / Math.max(1, s.n)) + '%"></span><span class="r" style="width:' + (100 * s.miss / Math.max(1, s.n)) + '%"></span></div>';
    });
    h += '</div>';
  });
  tree.innerHTML = h;
}

/* ---------- views ---------- */
function setView(html, r) {
  view.innerHTML = html;
  document.querySelectorAll('.tabs a').forEach(function (a) { a.classList.toggle('on', a.dataset.r === r); });
  math(view);
}
function examCountdown() {
  var d = new Date(2026, 11, 21, 19, 0, 0) - new Date();
  return Math.max(0, Math.ceil(d / 864e5));
}
function homeView() {
  var s = stats(allQ), days = examCountdown();
  var h = '<p class="kick">APSC 182 · Matter and Energy I · 2026W1</p><h2 class="title">Final exam prep</h2>';
  h += '<div class="card hero"><div><div class="count">' + days + '</div><div class="tip">day' + (days === 1 ? '' : 's') + ' to the final</div></div>';
  h += '<div><b>Monday, December 21, 7:00 PM · UBCO Gym · 150 minutes · cumulative (Modules 1–6)</b>';
  h += '<p class="tip" style="margin:6px 0">About 10–20 multiple choice (bubble sheet), 3–6 short answer, 4–8 long answer “similar to assignment and tutorial questions”. Same style as the midterm, with more multiple choice. The formula sheet and Appendices C, D and E are provided.</p>';
  h += '<div class="bar" aria-label="Progress"><span class="g" style="width:' + (100 * s.ok / s.n) + '%"></span><span class="r" style="width:' + (100 * s.miss / s.n) + '%"></span></div>';
  h += '<p class="tip" style="margin:6px 0 0">' + s.ok + ' of ' + s.n + ' questions marked “got it”, ' + s.miss + ' missed.</p></div></div>';
  h += '<div class="row" style="margin:6px 0 18px"><a class="btn" href="#t/1.1">Start at Module 1</a><a class="btn ghost" href="#mock">Generate a mock final</a><a class="btn ghost" href="#hard">Harder problems</a><a class="btn ghost" href="#review">Review list</a></div>';
  h += '<div class="card"><h3>How each topic page works</h3><p style="margin:0">The in-class notes come first: a typed summary, then the instructor’s annotated slides. The course questions follow, from Easy to Max: lecture examples, iClicker questions, tutorials, assignments, the practice midterm, the Q&amp;A sessions, Extra Practice and the Lecture 22 review. Where the course had no practice for a topic, there are new questions in the same style, marked “New practice”. Every question has a “Show solution” button. Instructor solutions (handwritten scans and annotated slides) are shown where they exist; otherwise there is a worked solution checked against the official final answer. Mark questions “Got it”, “Missed” or “Review later”. Your marks are saved in this browser.</p></div>';
  h += '<div class="grid2">';
  C.units.forEach(function (u) {
    var qs = []; u.topics.forEach(function (t) { qs = qs.concat(t.qs); });
    var us = stats(qs);
    h += '<div class="ucard"><p class="kick">Module ' + u.n + ' · ' + esc(u.lec) + '</p><h3>' + esc(u.title) + '</h3>';
    h += '<div class="bar"><span class="g" style="width:' + (100 * us.ok / us.n) + '%"></span><span class="r" style="width:' + (100 * us.miss / us.n) + '%"></span></div><ol>';
    u.topics.forEach(function (t) { h += '<li><a href="#t/' + t.id + '">' + esc(t.title) + '</a> <span class="tip">(' + t.qs.length + ')</span></li>'; });
    h += '</ol></div>';
  });
  h += '</div>';
  setView(h, 'home');
}

var filt = {d: 0, k: ''};
function topicView(id, qid) {
  var t = topicById[id]; if (!t) return homeView();
  current = id; drawTree();
  var u = t.unit, i = topics.indexOf(t), prev = topics[i - 1], next = topics[i + 1];
  var h = '<p class="kick">Module ' + u.n + ' · ' + esc(u.title) + ' · ' + esc(t.lec || u.lec) + '</p><h2 class="title">' + t.id + ' ' + esc(t.title) + '</h2>';
  h += '<details class="notes" open><summary>In-class notes</summary><div class="nb">' + t.notes + '</div></details>';
  if (t.sl) {
    var n = imgs(t.sl).length;
    h += '<details class="notes slides"><summary>Annotated lecture slides · ' + esc(slideLabel(t.sl)) + ' (' + n + ' pages)</summary><div class="pages">';
    imgs(t.sl).forEach(function (s) { h += '<img loading="lazy" data-src="' + s + '" alt="Annotated lecture slide">'; });
    h += '</div></details>';
  }
  if (t.book) h += '<p class="tip">Textbook practice from the course list (answers at the back of the book): ' + t.book + '</p>';
  var kinds = {}; t.qs.forEach(function (q) { kinds[q.kind] = 1; });
  h += '<div class="sec"><h3>Practice questions</h3><span class="tip">' + t.qs.length + ' questions · Easy → Max</span></div>';
  h += '<div class="filters"><div class="row">';
  ['All', 'Easy', 'Medium', 'Hard', 'Max'].forEach(function (d, j) { h += '<button class="chip fd' + (filt.d === j ? ' on' : '') + '" data-d="' + j + '">' + d + '</button>'; });
  h += '</div><div class="row"><button class="chip fk' + (!filt.k ? ' on' : '') + '" data-k="">All sources</button>';
  Object.keys(KIND).forEach(function (k) { if (kinds[k]) h += '<button class="chip fk' + (filt.k === k ? ' on' : '') + '" data-k="' + k + '">' + KIND[k] + '</button>'; });
  h += '</div></div><div id="qlist"></div>';
  h += '<nav class="pager">' + (prev ? '<a href="#t/' + prev.id + '"><small>Previous</small>' + prev.id + ' ' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a href="#t/' + next.id + '" style="text-align:right"><small>Next</small>' + next.id + ' ' + esc(next.title) + '</a>' : '<a href="#mock" style="text-align:right"><small>Next</small>Mock final</a>') + '</nav>';
  setView(h, 't');
  var sl = view.querySelector('details.slides');
  if (sl) sl.addEventListener('toggle', function () { if (sl.open) loadSolImgs(sl); });
  function drawQs() {
    var qs = t.qs.filter(function (q) { return (!filt.d || q.diff === filt.d) && (!filt.k || q.kind === filt.k); })
      .sort(function (a, b) { return a.diff - b.diff || a.ord - b.ord; });
    var el = document.getElementById('qlist');
    el.innerHTML = qs.length ? qs.map(function (q) { return card(q); }).join('') : '<p class="empty">No questions match these filters.</p>';
    math(el);
  }
  view.querySelector('.filters').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    if (b.classList.contains('fd')) filt.d = +b.dataset.d; else filt.k = b.dataset.k;
    view.querySelectorAll('.fd').forEach(function (x) { x.classList.toggle('on', +x.dataset.d === filt.d); });
    view.querySelectorAll('.fk').forEach(function (x) { x.classList.toggle('on', x.dataset.k === filt.k); });
    drawQs();
  });
  drawQs();
  if (qid) { var el = document.getElementById('q-' + qid); if (el) { el.scrollIntoView(); el.classList.add('open'); loadSolImgs(el); } }
  else window.scrollTo(0, 0);
}

function listView(title, kick, qs, r, extra) {
  var h = '<p class="kick">' + kick + '</p><h2 class="title">' + title + '</h2>' + (extra || '');
  h += qs.length ? qs.map(function (q) { return card(q, {showTopic: true}); }).join('') : '<p class="empty">Nothing here yet.</p>';
  setView(h, r); window.scrollTo(0, 0);
}
function reviewView() {
  var qs = allQ.filter(function (q) { return marks[q.id] === 'miss' || marks[q.id] === 'rev'; });
  listView('Review list', 'Questions you marked “Missed” or “Review later”', qs, 'review',
    '<p class="lede">' + qs.length + ' question' + (qs.length === 1 ? '' : 's') + '. Marks are stored in this browser only. <button class="mk" id="clearMarks">Clear all marks</button></p>');
  var b = document.getElementById('clearMarks');
  if (b) b.onclick = function () { if (confirm('Clear every Got it / Missed / Review later mark?')) { marks = {}; store.set('marks', marks); drawTree(); reviewView(); } };
}
function srcGroup(q) {
  var s = q.src;
  var m = /^(Tutorial \d|Assignment \d|Practice midterm|Midterm Q&A|Final Q&A|Extra Practice|Lecture 22 review)/.exec(s);
  if (m) return m[1];
  return KIND[q.kind] + 's';
}
function sourcesView(g) {
  var groups = {}, order = [];
  allQ.forEach(function (q) { var k = srcGroup(q); if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(q); });
  order.sort(function (a, b) {
    function rank(x) { return /^Tutorial/.test(x) ? 1 : /^Assignment/.test(x) ? 2 : /midterm|Midterm/.test(x) ? 3 : /Final|Lecture 22|Extra/.test(x) ? 4 : 5; }
    return rank(a) - rank(b) || a.localeCompare(b);
  });
  g = g ? decodeURIComponent(g) : '';
  var h = '<div class="row" style="margin:10px 0 4px">';
  order.forEach(function (k) { h += '<a class="chip' + (k === g ? ' on' : '') + '" style="text-decoration:none;display:inline-flex;align-items:center;color:inherit" href="#sources/' + encodeURIComponent(k) + '">' + esc(k) + ' (' + groups[k].length + ')</a>'; });
  h += '</div>';
  if (!g || !groups[g]) {
    setView('<p class="kick">Every question, grouped by where it came from</p><h2 class="title">By source</h2><p class="lede">Pick a source to work through it in its original order, for example a whole tutorial or the practice midterm. On the topic pages the same questions are sorted by topic and difficulty.</p>' + h, 'sources');
    return;
  }
  listView(esc(g), 'By source · original order', groups[g], 'sources', h);
}
function plain(s) { return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\\[a-z]+/gi, ' ').toLowerCase(); }
function searchView(term) {
  term = decodeURIComponent(term || '').trim();
  var words = term.toLowerCase().split(/\s+/).filter(Boolean);
  var qs = !words.length ? [] : allQ.filter(function (q) {
    if (!q._txt) q._txt = plain(q.src + ' ' + q.topic.id + ' ' + q.topic.title + ' ' + KIND[q.kind] + ' ' + q.q + ' ' + (q.mc || []).join(' '));
    return words.every(function (w) { return q._txt.indexOf(w) >= 0; });
  });
  listView('Search: ' + esc(term), qs.length + ' matching question' + (qs.length === 1 ? '' : 's'), qs.slice(0, 80), '');
}
function formulaView() {
  setView('<p class="kick">The course formula sheet, Modules 1–6, plus the data you will be given</p><h2 class="title">Formula sheet</h2><div class="formula">' + (C.formula || '') + '</div>', 'formula');
  window.scrollTo(0, 0);
}

/* ---------- mock final ---------- */
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var LENGTHS = {
  quick: {name: 'Quick (≈50 min)', min: 50, mc: 8, sa: 2, la: 2},
  mid: {name: 'Midterm length (80 min)', min: 80, mc: 10, sa: 3, la: 3},
  full: {name: 'Full final (150 min)', min: 150, mc: 16, sa: 5, la: 6}
};
var timerId = null, mockCtx = null;
view.addEventListener('click', function (e) { if (mockCtx && view.querySelector('.mockbar')) mockCtx(e); });
function pick(r, arr, n, weightFn) {
  var pool = arr.slice(), out = [];
  while (out.length < n && pool.length) {
    var tot = 0; pool.forEach(function (x) { tot += weightFn ? weightFn(x) : 1; });
    var v = r() * tot, j = 0;
    for (; j < pool.length; j++) { v -= weightFn ? weightFn(pool[j]) : 1; if (v <= 0) break; }
    j = Math.min(j, pool.length - 1);
    out.push(pool.splice(j, 1)[0]);
  }
  return out;
}
function buildExam(len, seed) {
  var L = LENGTHS[len], r = rng(seed), used = {};
  function w(t) { return t.m >= 4 ? 1.5 : 1; }   // the midterm covered Modules 1–3, so 4–6 weigh more
  function spread(list, n) {
    // take at most ceil(n/6)+1 per module so every module shows up
    var cap = Math.ceil(n / 6) + 1, per = {}, out = [];
    pick(r, list, list.length, w).forEach(function (t) {
      if (out.length < n && (per[t.m] || 0) < cap && !used[t.id]) { per[t.m] = (per[t.m] || 0) + 1; out.push(t); used[t.id] = 1; }
    });
    return out;
  }
  var mcs = spread(G.mock.filter(function (t) { return t.type === 'mc'; }), L.mc);
  var sas = spread(G.mock.filter(function (t) { return t.type === 'sa'; }), L.sa);
  var las = spread(G.mock.filter(function (t) { return t.type === 'la'; }), L.la);
  function make(list) { return list.map(function (t) { var o = t.g(r); o.t = t; o.marks = o.marks || t.marks; return o; }); }
  return {len: len, seed: seed, mc: make(mcs), sa: make(sas), la: make(las)};
}
function mockView() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  var saved = store.get('mock', null);
  var h = '<p class="kick">Midterm format, whole course, new numbers every time</p><h2 class="title">Mock final exam</h2>';
  h += '<p class="lede">Each exam is generated from ' + G.mock.length + ' question templates covering all six modules, weighted towards Modules 4–6 because the midterm already tested 1–3. Multiple choice is marked automatically. For short and long answers, compare your work with the solution and award your own marks.</p>';
  h += '<div class="card"><h3>New exam</h3><div class="row">';
  Object.keys(LENGTHS).forEach(function (k) { h += '<button class="btn' + (k === 'full' ? '' : ' ghost') + ' newx" data-len="' + k + '">' + LENGTHS[k].name + '</button>'; });
  h += '</div>' + (saved ? '<p class="tip" style="margin-bottom:0">Or <a href="#mock/' + saved.len + '/' + saved.seed + '">return to your last exam (#' + saved.seed + ')</a>.</p>' : '') + '</div>';
  setView(h, 'mock');
  view.querySelectorAll('.newx').forEach(function (b) {
    b.onclick = function () { var s = Math.floor(Math.random() * 90000) + 10000; location.hash = '#mock/' + b.dataset.len + '/' + s; };
  });
}
function examView(len, seed) {
  if (!LENGTHS[len]) return mockView();
  seed = +seed;
  var ex = buildExam(len, seed), L = LENGTHS[len];
  var st = store.get('mock', null);
  if (!st || st.seed !== seed || st.len !== len) { st = {len: len, seed: seed, start: Date.now(), picks: {}, self: {}, done: false}; store.set('mock', st); }
  var total = 0; ['mc', 'sa', 'la'].forEach(function (p) { ex[p].forEach(function (o) { total += o.marks; }); });
  var h = '<p class="kick">' + L.name + ' · exam #' + seed + ' · ' + total + ' marks</p><h2 class="title">Mock final exam</h2>';
  h += '<div class="mockbar"><span class="timer" id="timer">--:--</span><span class="tip" id="score"></span><span class="sp"></span><button class="btn" id="finish">' + (st.done ? 'Marked' : 'Finish and mark') + '</button><a class="btn ghost" href="#mock">New exam</a></div>';
  h += '<p class="tip">Closed book: use only the <a href="#formula" target="_blank">formula sheet</a> and a calculator. Show units and intermediate values as you would on the real exam.</p>';
  var n = 0;
  function qcard(o, p, i) {
    n++;
    var id = p + i, x = '<article class="qc" data-mock="' + id + '"><div class="qh"><b>Question ' + n + '</b><span class="src">Module ' + o.t.m + ' · ' + esc(o.t.title) + '</span><span class="tag">' + o.marks + ' mark' + (o.marks > 1 ? 's' : '') + '</span></div><div class="qb"><div class="html">' + o.q + '</div>';
    if (o.choices) {
      x += '<div class="choices mockc" data-id="' + id + '">';
      o.choices.forEach(function (c, j) { x += '<button class="choice" data-j="' + j + '">' + 'abcde'[j] + '. ' + c + '</button>'; });
      x += '</div>';
    }
    x += '</div><div class="sol"><p class="ansl"><b>Answer:</b> ' + o.ans + '</p>' + (o.sol ? '<div class="lab gen">Solution</div><div class="html">' + o.sol + '</div>' : '') + '</div>';
    if (!o.choices) {
      x += '<div class="selfm" data-id="' + id + '" hidden><span>Your mark:</span>';
      for (var k = 0; k <= o.marks; k++) x += '<button data-v="' + k + '">' + k + '</button>';
      x += '<span>/ ' + o.marks + '</span></div>';
    }
    return x + '</article>';
  }
  h += '<h3 class="part">Part A · Multiple choice (' + ex.mc.length + ')</h3>';
  ex.mc.forEach(function (o, i) { h += qcard(o, 'mc', i); });
  h += '<h3 class="part">Part B · Short answer</h3>';
  ex.sa.forEach(function (o, i) { h += qcard(o, 'sa', i); });
  h += '<h3 class="part">Part C · Long answer</h3>';
  ex.la.forEach(function (o, i) { h += qcard(o, 'la', i); });
  setView(h, 'mock');
  var all = {}; ['mc', 'sa', 'la'].forEach(function (p) { ex[p].forEach(function (o, i) { all[p + i] = o; }); });
  function paint() {
    view.querySelectorAll('.mockc').forEach(function (box) {
      var id = box.dataset.id, o = all[id], pk = st.picks[id];
      box.querySelectorAll('.choice').forEach(function (b) {
        var j = +b.dataset.j; b.className = 'choice';
        if (st.done) { if (j === o.key) b.classList.add('right'); else if (j === pk) b.classList.add('wrong'); }
        else if (j === pk) b.classList.add('pick');
      });
    });
    view.querySelectorAll('.selfm').forEach(function (s) {
      s.hidden = !st.done;
      s.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', st.self[s.dataset.id] === +b.dataset.v); });
    });
    view.querySelectorAll('.qc[data-mock]').forEach(function (c) { c.classList.toggle('open', st.done); });
    if (st.done) {
      var got = 0, mcGot = 0, mcTot = 0, selfTot = 0, pending = 0;
      Object.keys(all).forEach(function (id) {
        var o = all[id];
        if (o.choices) { mcTot += o.marks; if (st.picks[id] === o.key) mcGot += o.marks; }
        else if (st.self[id] != null) selfTot += st.self[id]; else pending++;
      });
      got = mcGot + selfTot;
      document.getElementById('score').textContent = 'Multiple choice ' + mcGot + '/' + mcTot + ' · total ' + got + '/' + total + (pending ? ' (' + pending + ' written answers still to self-mark)' : ' (' + Math.round(100 * got / total) + '%)');
      document.getElementById('finish').textContent = 'Marked';
    }
  }
  mockCtx = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var box = b.closest('.mockc');
    if (box && !st.done) { st.picks[box.dataset.id] = +b.dataset.j; store.set('mock', st); paint(); }
    var sm = b.closest('.selfm');
    if (sm) { st.self[sm.dataset.id] = +b.dataset.v; store.set('mock', st); paint(); }
    if (b.id === 'finish' && !st.done) {
      if (Object.keys(st.picks).length < ex.mc.length && !confirm('Some multiple-choice questions are unanswered. Mark the exam anyway?')) return;
      st.done = true; st.end = Date.now(); store.set('mock', st); paint(); loadSolImgs(view); window.scrollTo(0, 0);
    }
  };
  var tEl = document.getElementById('timer');
  function tick() {
    var left = L.min * 60 - Math.floor(((st.end || Date.now()) - st.start) / 1000);
    var neg = left < 0, a = Math.abs(left);
    tEl.textContent = (neg ? '+' : '') + Math.floor(a / 60) + ':' + ('0' + a % 60).slice(-2) + (neg ? ' over' : ' left');
    tEl.classList.toggle('low', left < 600);
  }
  if (timerId) clearInterval(timerId);
  tick(); timerId = setInterval(tick, 1000);
  paint(); window.scrollTo(0, 0);
}

/* ---------- harder problems ---------- */
var hardMod = 0, hardSeed = 0;
function hardView() {
  if (!hardSeed) hardSeed = Math.floor(Math.random() * 1e6);
  var r = rng(hardSeed);
  var gens = G.hard.filter(function (g) { return !hardMod || g.m === hardMod || (g.ms && g.ms.indexOf(hardMod) >= 0); });
  var set = pick(r, gens, 5).map(function (g) { var o = g.g(r); o.t = g; return o; });
  var h = '<p class="kick">Multi-step, cross-topic and easily confused, all solvable with the formula sheet</p><h2 class="title">Harder problems</h2>';
  h += '<p class="lede">Each draw builds 5 new problems with fresh numbers from ' + G.hard.length + ' generators. Below them is a bank of ' + G.traps.length + ' rarely tested points and easily confused ideas.</p>';
  h += '<div class="filters"><div class="row"><button class="chip hm' + (!hardMod ? ' on' : '') + '" data-m="0">All modules</button>';
  C.units.forEach(function (u) { h += '<button class="chip hm' + (hardMod === u.n ? ' on' : '') + '" data-m="' + u.n + '">' + u.n + ' ' + esc(u.title) + '</button>'; });
  h += '<span class="sp" style="flex:1"></span><button class="btn" id="draw">Draw 5 new problems</button></div></div>';
  set.forEach(function (o, i) {
    h += '<article class="qc"><div class="qh"><span class="pill d4">Max</span><span class="src">' + esc(o.t.title) + ' · Module' + (o.t.ms ? 's ' + o.t.ms.join(', ') : ' ' + o.t.m) + '</span><span class="tag gen">Generated</span></div>';
    h += '<div class="qb"><div class="html">' + o.q + '</div></div><div class="qf"><button class="btn ghost tog">Show solution</button></div>';
    h += '<div class="sol"><p class="ansl"><b>Answer:</b> ' + o.ans + '</p><div class="lab gen">Solution</div><div class="html">' + o.sol + '</div></div></article>';
  });
  var traps = G.traps.filter(function (t) { return !hardMod || t.m === hardMod; });
  h += '<div class="sec"><h3>Easily confused and rarely tested</h3><span class="tip">' + traps.length + ' items</span></div>';
  traps.forEach(function (t) {
    h += '<article class="qc"><div class="qh"><span class="pill d3">Trap</span><span class="src">Module ' + t.m + ' · ' + esc(t.title) + '</span></div><div class="qb"><div class="html">' + t.q + '</div></div>';
    h += '<div class="qf"><button class="btn ghost tog">Show answer</button></div><div class="sol"><div class="html">' + t.a + '</div></div></article>';
  });
  setView(h, 'hard');
  view.querySelectorAll('.hm').forEach(function (b) { b.onclick = function () { hardMod = +b.dataset.m; hardSeed = 0; hardView(); }; });
  document.getElementById('draw').onclick = function () { hardSeed = 0; hardView(); window.scrollTo(0, 0); };
}

/* ---------- router ---------- */
function route() {
  document.body.classList.remove('nav');
  var h = decodeURIComponent(location.hash.slice(1)), p = h.split('/');
  if (p[0] !== 't') { current = ''; drawTree(); }
  if (p[0] === 't') topicView(p[1], p[2]);
  else if (p[0] === 'mock') { if (p[1]) examView(p[1], p[2]); else mockView(); }
  else if (p[0] === 'hard') hardView();
  else if (p[0] === 'formula') formulaView();
  else if (p[0] === 'review') reviewView();
  else if (p[0] === 'sources') sourcesView(p.slice(1).join('/'));
  else if (p[0] === 'search') searchView(p.slice(1).join('/'));
  else homeView();
  if (p[0] !== 'mock' && timerId) { clearInterval(timerId); timerId = null; }
}
window.addEventListener('hashchange', route);
document.getElementById('menuBtn').onclick = function () { var o = document.body.classList.toggle('nav'); this.setAttribute('aria-expanded', o); };
var sb = document.getElementById('search');
sb.addEventListener('keydown', function (e) { if (e.key === 'Enter' && sb.value.trim()) location.hash = '#search/' + encodeURIComponent(sb.value.trim()); });
var th = store.get('theme', '');
if (th) document.documentElement.dataset.theme = th;
document.getElementById('themeBtn').onclick = function () {
  var dark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  document.documentElement.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', document.documentElement.dataset.theme);
};
drawTree(); route();
window.APSC182 = {allQ: allQ, topics: topics, buildExam: buildExam};
})();

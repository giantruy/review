// Shared helpers: seeded RNG, number formatting, KaTeX, vector math, linear solver
(function () {
  const L = {};
  // Mulberry32 seeded RNG
  L.rng = function (seed) {
    let a = seed >>> 0;
    const r = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = arr => arr[Math.floor(r() * arr.length)];
    r.step = (lo, hi, st) => lo + st * Math.floor(r() * (Math.round((hi - lo) / st) + 1));
    r.sign = () => (r() < 0.5 ? -1 : 1);
    r.shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return r;
  };
  // round to n significant figures (course rule: 3 s.f., 4 if leading digit is 1)
  L.sf = function (x, n) {
    if (!isFinite(x)) return String(x);
    if (Math.abs(x) < 1e-9) return '0';
    if (n === undefined) {
      const lead = String(Math.abs(x).toExponential()).charAt(0);
      n = lead === '1' ? 4 : 3;
    }
    const e = Math.floor(Math.log10(Math.abs(x)));
    let s;
    if (e >= n - 1) s = String(Math.round(x));
    else s = x.toFixed(Math.max(0, n - 1 - e));
    if (s === '-0') s = '0';
    return s;
  };
  L.fx = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); return s === '-0.00' || s === '-0.0' ? s.slice(1) : s; };
  L.deg = r => r * 180 / Math.PI;
  L.rad = d => d * Math.PI / 180;
  L.sind = d => Math.sin(L.rad(d)); L.cosd = d => Math.cos(L.rad(d)); L.tand = d => Math.tan(L.rad(d));
  L.atan2d = (y, x) => L.deg(Math.atan2(y, x));
  L.ang360 = (y, x) => { let a = L.atan2d(y, x); if (a < 0) a += 360; return a; };
  // KaTeX
  L.tex = (s, display) => katex.renderToString(s, { displayMode: !!display, throwOnError: false, strict: false });
  // replace $...$ and $$...$$ in an HTML string with rendered math
  L.math = function (html) {
    return html
      .replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => L.tex(t, true))
      .replace(/\$([^$\n]+?)\$/g, (m, t) => L.tex(t, false));
  };
  // vectors
  L.v = {
    add: (a, b) => a.map((x, i) => x + b[i]),
    sub: (a, b) => a.map((x, i) => x - b[i]),
    mul: (a, k) => a.map(x => x * k),
    dot: (a, b) => a.reduce((s, x, i) => s + x * b[i], 0),
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    mag: a => Math.sqrt(a.reduce((s, x) => s + x * x, 0)),
    unit: a => { const m = Math.sqrt(a.reduce((s, x) => s + x * x, 0)); return a.map(x => x / m); }
  };
  // Cartesian vector to LaTeX: {a i + b j + c k}
  L.vec = function (a, unit, fmt) {
    fmt = fmt || L.sf;
    const names = ['\\mathbf i', '\\mathbf j', '\\mathbf k'];
    let s = '', first = true;
    a.forEach((x, i) => {
      if (Math.abs(x) < 1e-9) return;
      const t = fmt(Math.abs(x));
      s += (first ? (x < 0 ? '-' : '') : (x < 0 ? ' - ' : ' + ')) + t + names[i];
      first = false;
    });
    if (first) s = '0';
    return '\\{' + s + '\\}' + (unit ? '\\ \\text{' + unit + '}' : '');
  };
  // solve A x = b (Gaussian elimination with partial pivoting)
  L.solve = function (A, b) {
    const n = b.length, M = A.map((r, i) => r.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-12) return null;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  };
  L.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.L = L;
})();

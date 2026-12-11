// Small SVG figure helpers for generated questions
(function () {
  const D = {};
  const arrowDefs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>`;
  const svg = (w, h, body) => `<svg class="gfig" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="13" fill="none" stroke="currentColor">${arrowDefs}${body}</svg>`;
  const txt = (x, y, s, anchor) => `<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${anchor || 'middle'}">${s}</text>`;
  const arrow = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w || 1.6}" marker-end="url(#ah)"/>`;

  // Beam: L length, supports [{x,type:'pin'|'roller'}], loads: point {x,P,label}, dist {x1,x2,w1,w2}, couple {x,M (ccw +)}
  D.beam = function (o) {
    const W = 560, H = 190, x0 = 40, sc = (W - 80) / o.L, yb = 110;
    const X = x => x0 + x * sc;
    let b = `<rect x="${X(0)}" y="${yb - 6}" width="${o.L * sc}" height="12" fill="currentColor" fill-opacity=".12"/>`;
    (o.supports || []).forEach(s => {
      const x = X(s.x);
      b += `<path d="M${x},${yb + 6} l-10,16 h20 z" fill="currentColor" fill-opacity=".15"/>`;
      if (s.type === 'roller') b += `<circle cx="${x - 5}" cy="${yb + 26}" r="4"/><circle cx="${x + 5}" cy="${yb + 26}" r="4"/>`;
      else b += `<line x1="${x - 14}" y1="${yb + 22}" x2="${x + 14}" y2="${yb + 22}"/>`;
      b += txt(x, yb + 48, s.name);
    });
    const maxw = Math.max(1, ...(o.dist || []).map(d => Math.max(d.w1, d.w2)));
    (o.dist || []).forEach(d => {
      const hh = w => 12 + 38 * w / maxw;
      const xa = X(d.x1), xb = X(d.x2);
      b += `<path d="M${xa},${yb - 6 - hh(d.w1)} L${xb},${yb - 6 - hh(d.w2)}" />`;
      const n = Math.max(3, Math.round((xb - xa) / 22));
      for (let i = 0; i <= n; i++) {
        const t = i / n, x = xa + t * (xb - xa), w = d.w1 + t * (d.w2 - d.w1);
        if (w > 1e-9) b += arrow(x, yb - 6 - hh(w), x, yb - 8, 1.1);
      }
      if (d.w1 > 0) b += txt(xa, yb - 12 - hh(d.w1), d.l1 || '');
      if (d.w2 > 0) b += txt(xb, yb - 12 - hh(d.w2), d.l2 || '');
    });
    (o.points || []).forEach(p => {
      const x = X(p.x);
      b += arrow(x, yb - 75, x, yb - 8, 2) + txt(x + 4, yb - 80, p.label);
    });
    (o.couples || []).forEach(c => {
      const x = X(c.x), r = 16, ccw = c.M > 0;
      b += `<path d="M${x + r},${yb} A${r},${r} 0 1 ${ccw ? 0 : 1} ${x - r},${yb}" stroke-width="1.6" marker-end="url(#ah)"/>` + txt(x, yb - 26, c.label);
    });
    // dimension ticks
    const ticks = [...new Set(o.dims || [])].sort((a, b) => a - b);
    for (let i = 0; i < ticks.length; i++) {
      b += `<line x1="${X(ticks[i])}" y1="${yb + 58}" x2="${X(ticks[i])}" y2="${yb + 72}" stroke-width=".8"/>`;
      if (i) b += `<line x1="${X(ticks[i - 1])}" y1="${yb + 65}" x2="${X(ticks[i])}" y2="${yb + 65}" stroke-width=".8"/>` + txt((X(ticks[i - 1]) + X(ticks[i])) / 2, yb + 80, (ticks[i] - ticks[i - 1]) + ' ' + (o.unit || 'm'));
    }
    return svg(W, H + 10, b);
  };

  // Pratt truss: n panels, a, h, loads at bottom joints
  D.truss = function (o) {
    const n = o.n, W = 560, H = 210, sx = (W - 80) / (n * o.a), sy = Math.min(sx, 110 / o.h), x0 = 40, yb = 150;
    const P = (i, top) => [x0 + i * o.a * sx, top ? yb - o.h * sy : yb];
    const ln = (p, q, cut) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke-width="${cut ? 3 : 2}" ${cut ? 'stroke-opacity="1"' : 'stroke-opacity=".7"'}/>`;
    let b = '';
    for (let i = 0; i < n; i++) b += ln(P(i), P(i + 1));
    for (let i = 1; i < n - 1; i++) b += ln(P(i, 1), P(i + 1, 1));
    b += ln(P(0), P(1, 1)) + ln(P(n), P(n - 1, 1));
    for (let i = 1; i < n; i++) b += ln(P(i), P(i, 1));
    const mid = n / 2;
    for (let i = 1; i < n - 1; i++) b += i < mid ? ln(P(i, 1), P(i + 1)) : ln(P(i + 1, 1), P(i));
    for (let i = 0; i <= n; i++) { const p = P(i); b += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="currentColor"/>` + (i === 0 ? txt(p[0] - 14, p[1] + 5, 'L0', 'end') : i === n ? txt(p[0] + 14, p[1] + 5, 'L' + n, 'start') : txt(p[0] - 10, p[1] + 18, 'L' + i)); }
    for (let i = 1; i < n; i++) { const p = P(i, 1); b += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="currentColor"/>` + txt(p[0], p[1] - 9, 'U' + i); }
    b += `<path d="M${P(0)[0]},${yb + 4} l-9,14 h18z" fill="currentColor" fill-opacity=".15"/>`;
    b += `<circle cx="${P(n)[0]}" cy="${yb + 12}" r="6"/>`;
    (o.loads || []).forEach(l => { const p = P(l.i); b += arrow(p[0] + 8, p[1] + 2, p[0] + 8, p[1] + 34, 2) + txt(p[0] + 12, p[1] + 48, l.label, 'start'); });
    b += txt(W / 2, 22, `${n} panels @ ${o.a} m, height ${o.h} m`);
    return svg(W, H + 10, b);
  };

  // Crate on floor pushed horizontally
  D.crate = function (o) {
    const W = 360, H = 200, s = 120 / Math.max(o.b, o.H), x0 = 140, yb = 170, bw = o.b * s, bh = o.H * s;
    let b = `<line x1="40" y1="${yb}" x2="${W - 20}" y2="${yb}"/>`;
    b += `<rect x="${x0}" y="${yb - bh}" width="${bw}" height="${bh}" fill="currentColor" fill-opacity=".1"/>`;
    const yp = yb - o.h * s;
    b += arrow(x0 - 70, yp, x0 - 2, yp, 2) + txt(x0 - 75, yp + 4, 'P', 'end');
    b += `<line x1="${x0 + bw + 14}" y1="${yb}" x2="${x0 + bw + 14}" y2="${yb - bh}" stroke-width=".8"/>` + txt(x0 + bw + 18, yb - bh / 2, o.H + ' m', 'start');
    b += `<line x1="${x0 - 14}" y1="${yb}" x2="${x0 - 14}" y2="${yp}" stroke-width=".8"/>` + txt(x0 - 18, (yb + yp) / 2 + 14, o.h + ' m', 'end');
    b += txt(x0 + bw / 2, yb - bh / 2, 'G') + txt(x0 + bw / 2, yb + 18, o.b + ' m');
    return svg(W, H + 10, b);
  };
  window.DRAW = D;
})();

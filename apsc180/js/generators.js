// Generated questions: mock final exam + challenge page
(function () {
  const t = String.raw;
  const sf = x => L.sf(x);
  const M = s => L.math(s);
  const UNITS = (window.COURSE && COURSE.units) || [];
  const uname = n => { const u = UNITS.find(u => +u.n === +n); return u ? `Unit ${n}: ${u.short}` : `Unit ${n}`; };

  // ---------------------------------------------------------------- generators
  // each returns {unit, title, marks, q (html), ans (html), sol (html)}
  const G = {};

  // 1. Resultant of three coplanar forces (Unit 2)
  G.resultant2d = function (r, hard) {
    const F = [], used = new Set();
    for (let i = 0; i < 3; i++) {
      let a; do { a = r.step(0, 345, 15); } while (used.has(a) || a % 90 === 0 && !hard); used.add(a);
      F.push({ m: r.step(100, 800, 50), a });
    }
    let slope = null;
    if (hard) { const tr = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]); const q = r.int(0, 3); const sx = [1, -1, -1, 1][q], sy = [1, 1, -1, -1][q]; slope = { tr, sx, sy }; F[2].a = L.ang360(sy * tr[1], sx * tr[0]); }
    const cx = F.map(f => f.m * L.cosd(f.a)), cy = F.map(f => f.m * L.sind(f.a));
    const Rx = cx.reduce((a, b) => a + b), Ry = cy.reduce((a, b) => a + b), R = Math.hypot(Rx, Ry), th = L.ang360(Ry, Rx);
    const desc = (f, i) => (i === 2 && slope) ? t`$F_3=${f.m}$ N acting along a ${slope.tr[0]}-${slope.tr[1]}-${slope.tr[2]} slope, pointing ${slope.sx > 0 ? 'right' : 'left'} and ${slope.sy > 0 ? 'up' : 'down'} (horizontal : vertical = ${slope.tr[0]} : ${slope.tr[1]})` : t`$F_${i + 1}=${f.m}$ N at $${f.a}^\circ$ measured counter-clockwise from $+x$`;
    const q = `<p>Three forces act on the eye-bolt at the origin:</p><ul>${F.map((f, i) => `<li>${desc(f, i)}</li>`).join('')}</ul><p>Determine the magnitude of the resultant force and its direction $\\theta$, measured counter-clockwise from the positive $x$ axis.${hard ? ' Then find the magnitude of a fourth force $F_4$, acting along the $-y$ direction, that would make the resultant act along the $+x$ axis.' : ''}</p>`;
    let sol = `<p><b>Resolve every force into components</b> ($F_x=F\\cos\\theta$, $F_y=F\\sin\\theta$ with $\\theta$ measured from $+x$; for the slope, use the side ratios directly):</p>
      <table><tr><th>Force</th><th>$F_x$ (N)</th><th>$F_y$ (N)</th></tr>${F.map((f, i) => `<tr><td>$F_${i + 1}$</td><td>${sf(cx[i])}</td><td>${sf(cy[i])}</td></tr>`).join('')}<tr><td><b>Sum</b></td><td><b>${sf(Rx)}</b></td><td><b>${sf(Ry)}</b></td></tr></table>
      $$F_R=\\sqrt{(${sf(Rx)})^2+(${sf(Ry)})^2}=\\mathbf{${sf(R)}\\ N}$$
      <p>$\\tan^{-1}\\left|\\dfrac{${sf(Ry)}}{${sf(Rx)}}\\right|=${sf(L.deg(Math.atan(Math.abs(Ry / Rx))))}^\\circ$. The resultant points into quadrant ${Rx >= 0 ? (Ry >= 0 ? 'I' : 'IV') : (Ry >= 0 ? 'II' : 'III')}, so $\\theta=\\mathbf{${sf(th)}^\\circ}$ from $+x$ (CCW).</p>`;
    let ans = `$F_R=${sf(R)}$ N, $\\theta=${sf(th)}^\\circ$`;
    if (hard) {
      const F4 = Ry;
      sol += `<p><b>Fourth force:</b> for the resultant to lie along $+x$, the $y$ components must cancel: $\\ F_4=${sf(Ry)}$ N in the $-y$ direction${F4 < 0 ? ' — <b>but this is negative</b>: the needed force would point in $+y$, so with $F_4$ restricted to $-y$ it is impossible. (A classic trap: always check the sign.)' : '.'} Also check $\\sum F_x=${sf(Rx)}$ ${Rx > 0 ? '> 0 ✓ (the resultant points along +x, not −x)' : '< 0, so the resultant would point along −x: no $F_4$ along y can fix that.'}</p>`;
      ans += `; $F_4=${sf(Ry)}$ N${Ry < 0 || Rx < 0 ? ' (not possible as stated — see solution)' : ''}`;
    }
    return { unit: 2, title: 'Resultant of coplanar forces', marks: 8, q, ans, sol };
  };

  // 2. 3D force along a line, direction angles, projection (Units 3-5)
  G.force3d = function (r, hard) {
    let A, B, C;
    do {
      A = [r.int(-3, 3), r.int(-3, 3), r.int(0, 3)];
      B = [r.int(-4, 4), r.int(-4, 4), r.int(2, 6)];
      C = [r.int(-4, 4), r.int(-4, 4), r.int(0, 4)];
    } while (L.v.mag(L.v.sub(B, A)) < 3 || L.v.mag(L.v.sub(C, A)) < 3 || Math.abs(L.v.dot(L.v.unit(L.v.sub(B, A)), L.v.unit(L.v.sub(C, A)))) > 0.95);
    const Fm = r.step(200, 900, 50);
    const rab = L.v.sub(B, A), dab = L.v.mag(rab), u = L.v.unit(rab), F = L.v.mul(u, Fm);
    const rac = L.v.sub(C, A), dac = L.v.mag(rac), uac = L.v.unit(rac);
    const par = L.v.dot(F, uac), perp = Math.sqrt(Math.max(0, Fm * Fm - par * par)), ang = L.deg(Math.acos(L.v.dot(u, uac)));
    const ang3 = u.map(c => L.deg(Math.acos(c)));
    const P = p => `(${p.join(',\\ ')})`;
    const q = `<p>A cable is attached at $A${P(A)}$ m and pulls on $A$ toward $B${P(B)}$ m with a tension of $F=${Fm}$ N. A rod runs from $A$ to $C${P(C)}$ m.</p>
      <ol type="a"><li>Express $\\mathbf F$ as a Cartesian vector and find its coordinate direction angles $\\alpha,\\beta,\\gamma$.</li>
      <li>Find the angle between the cable $AB$ and the rod $AC$.</li>
      <li>Find the magnitudes of the components of $\\mathbf F$ parallel and perpendicular to rod $AC$.</li></ol>`;
    const sol = `<p><b>(a)</b> $\\mathbf r_{AB}=B-A=${L.vec(rab, 'm')}$, $\\ r_{AB}=${sf(dab)}$ m.</p>
      $$\\mathbf F=F\\frac{\\mathbf r_{AB}}{r_{AB}}=${L.vec(F, 'N')}$$
      $$\\alpha=\\cos^{-1}(${L.fx(u[0], 4)})=${sf(ang3[0])}^\\circ,\\quad\\beta=${sf(ang3[1])}^\\circ,\\quad\\gamma=${sf(ang3[2])}^\\circ$$
      <p><b>(b)</b> $\\mathbf r_{AC}=${L.vec(rac, 'm')}$, $\\ r_{AC}=${sf(dac)}$ m, $\\ \\mathbf u_{AC}=(${uac.map(x => L.fx(x, 4)).join(',\\ ')})$.</p>
      $$\\cos\\theta=\\mathbf u_{AB}\\cdot\\mathbf u_{AC}=${L.fx(L.v.dot(u, uac), 4)}\\ \\Rightarrow\\ \\theta=\\mathbf{${sf(ang)}^\\circ}$$
      <p><b>(c)</b> $F_\\parallel=\\mathbf F\\cdot\\mathbf u_{AC}=\\mathbf{${sf(par)}\\ N}$${par < 0 ? ' (negative: the parallel component points from C toward A)' : ''}; $\\ F_\\perp=\\sqrt{F^2-F_\\parallel^2}=\\mathbf{${sf(perp)}\\ N}$.</p>
      <p>Check: $F\\cos\\theta=${Fm}\\cos ${sf(ang)}^\\circ=${sf(Fm * Math.cos(L.rad(ang)))}$ N ✓</p>`;
    const ans = `$\\mathbf F=${L.vec(F, 'N')}$; $\\alpha,\\beta,\\gamma=${sf(ang3[0])}^\\circ, ${sf(ang3[1])}^\\circ, ${sf(ang3[2])}^\\circ$; $\\theta=${sf(ang)}^\\circ$; $F_\\parallel=${sf(par)}$ N, $F_\\perp=${sf(perp)}$ N`;
    return { unit: 5, title: '3D force vector, angles and projection', marks: 12, q, ans, sol };
  };

  // 3. 2D particle equilibrium (Unit 5/6 particle)
  G.particle2d = function (r, hard) {
    let a, b; do { a = r.step(15, 75, 5); b = r.step(15, 75, 5); } while (a === b);
    const den = L.cosd(a) * L.sind(b) + L.sind(a) * L.cosd(b); // sin(a+b)
    if (!hard) {
      const m = r.step(20, 150, 5), W = m * 9.81;
      const TA = W * L.cosd(b) / den, TB = W * L.cosd(a) / den;
      const q = `<p>A ${m}-kg traffic light hangs from ring $O$. Cable $OA$ goes up and to the <b>left</b> at $${a}^\\circ$ above the horizontal; cable $OB$ goes up and to the <b>right</b> at $${b}^\\circ$ above the horizontal. Determine the tension in each cable.</p>`;
      const sol = `<p><b>FBD of ring $O$:</b> $W=${m}(9.81)=${sf(W)}$ N down, $T_A$ along $OA$, $T_B$ along $OB$.</p>
        $$\\rightarrow+\\sum F_x=0:\\ -T_A\\cos${a}^\\circ+T_B\\cos${b}^\\circ=0$$
        $$\\uparrow+\\sum F_y=0:\\ T_A\\sin${a}^\\circ+T_B\\sin${b}^\\circ-${sf(W)}=0$$
        <p>Solving (or using $T_A=\\dfrac{W\\cos ${b}^\\circ}{\\sin(${a}^\\circ+${b}^\\circ)}$):</p>
        $$T_A=\\mathbf{${sf(TA)}\\ N},\\qquad T_B=\\mathbf{${sf(TB)}\\ N}$$
        <p>Sanity check: the steeper cable (${a > b ? 'OA' : 'OB'}) carries more of the weight ✓.</p>`;
      return { unit: 5, title: '2D particle equilibrium', marks: 8, q, ans: `$T_A=${sf(TA)}$ N, $T_B=${sf(TB)}$ N`, sol };
    }
    const Tmax = r.step(500, 2000, 100);
    const kA = L.cosd(b) / den, kB = L.cosd(a) / den, Wmax = Tmax / Math.max(kA, kB), m = Wmax / 9.81;
    const q = `<p>Ring $O$ supports a crate of mass $m$. Cable $OA$ goes up-left at $${a}^\\circ$ above the horizontal and cable $OB$ up-right at $${b}^\\circ$. Each cable fails at ${Tmax} N. Find the largest mass $m$ that can be supported, and say which cable fails first.</p>`;
    const sol = `<p>Write both tensions in terms of $W$:</p>
      $$T_A=\\frac{W\\cos${b}^\\circ}{\\sin${a + b}^\\circ}=${L.fx(kA, 4)}W,\\qquad T_B=\\frac{W\\cos${a}^\\circ}{\\sin${a + b}^\\circ}=${L.fx(kB, 4)}W$$
      <p>The <b>larger coefficient</b> reaches ${Tmax} N first: cable ${kA > kB ? 'OA' : 'OB'}.</p>
      $$W_{\\max}=\\frac{${Tmax}}{${L.fx(Math.max(kA, kB), 4)}}=${sf(Wmax)}\\ \\text{N}\\ \\Rightarrow\\ m=\\mathbf{${sf(m)}\\ kg}$$
      <p>Common mistake: setting <i>both</i> cables to ${Tmax} N at once — that violates $\\sum F_x=0$.</p>`;
    return { unit: 5, title: 'Maximum load on a cable system', marks: 10, q, ans: `$m=${sf(m)}$ kg (cable ${kA > kB ? 'OA' : 'OB'} governs)`, sol };
  };

  // 4. 3D particle equilibrium (Unit 6)
  G.particle3d = function (r, hard) {
    for (let tries = 0; tries < 200; tries++) {
      const base = r.int(0, 119), pts = [];
      for (let i = 0; i < 3; i++) {
        const ang = base + 120 * i + r.int(-25, 25), rad = r.int(2, 5);
        pts.push([Math.round(rad * L.cosd(ang)), Math.round(rad * L.sind(ang)), r.int(3, 7)]);
      }
      const us = pts.map(p => L.v.unit(p));
      const W = hard ? null : r.step(200, 1500, 50);
      const A = [0, 1, 2].map(k => us.map(u => u[k]));
      const sol = L.solve(A, [0, 0, 1]);
      if (!sol || sol.some(x => x < 0.05)) continue;
      const names = ['B', 'C', 'D'];
      const P = p => `(${p.join(',\\ ')})`;
      if (!hard) {
        const T = sol.map(x => x * W);
        const q = `<p>A ${W}-N load hangs from ring $A$ at the origin. It is held by three cables attached to ${pts.map((p, i) => `$${names[i]}${P(p)}$`).join(', ')} (m). Determine the tension in each cable.</p>`;
        const s = `<p><b>Unit vectors</b> from $A$ toward each anchor ($\\mathbf u=\\mathbf r/r$):</p><ul>${pts.map((p, i) => `<li>$\\mathbf u_{A${names[i]}}=\\dfrac{${L.vec(p)}}{${sf(L.v.mag(p))}}=(${us[i].map(x => L.fx(x, 4)).join(',\\ ')})$</li>`).join('')}</ul>
          <p><b>Equilibrium</b> $\\ T_B\\mathbf u_{AB}+T_C\\mathbf u_{AC}+T_D\\mathbf u_{AD}-${W}\\mathbf k=\\mathbf 0$ gives three equations:</p>
          $$\\begin{aligned}${['x', 'y', 'z'].map((ax, k) => `\\sum F_${ax}:&\\ ${us.map((u, i) => `${L.fx(u[k], 4)}T_${names[i]}`).join(' + ').replace(/\+ -/g, '- ')}${k === 2 ? ` - ${W}` : ''}=0`).join('\\\\')}\\end{aligned}$$
          $$T_B=\\mathbf{${sf(T[0])}\\ N},\\quad T_C=\\mathbf{${sf(T[1])}\\ N},\\quad T_D=\\mathbf{${sf(T[2])}\\ N}$$
          <p>All positive, so all cables are in tension ✓ (a negative answer would mean the cable would have to push — impossible).</p>`;
        return { unit: 6, title: '3D particle equilibrium', marks: 12, q, ans: `$T_B=${sf(T[0])}$, $T_C=${sf(T[1])}$, $T_D=${sf(T[2])}$ N`, sol: s };
      }
      const Tmax = r.step(1, 5, 0.5) * 1000, k = Math.max(...sol), Wm = Tmax / k, gi = sol.indexOf(k);
      const q = `<p>Ring $A$ at the origin is held by three cables attached to ${pts.map((p, i) => `$${names[i]}${P(p)}$`).join(', ')} (m). Each cable can carry at most ${Tmax / 1000} kN. Determine the greatest weight $W$ that can hang from the ring.</p>`;
      const s = `<p>Solve the equilibrium equations with $W=1$ (tensions per unit weight):</p>
        $$\\begin{aligned}${['x', 'y', 'z'].map((ax, kk) => `\\sum F_${ax}:&\\ ${us.map((u, i) => `${L.fx(u[kk], 4)}T_${names[i]}`).join(' + ').replace(/\+ -/g, '- ')}${kk === 2 ? ' - W' : ''}=0`).join('\\\\')}\\end{aligned}$$
        $$T_B=${L.fx(sol[0], 4)}W,\\quad T_C=${L.fx(sol[1], 4)}W,\\quad T_D=${L.fx(sol[2], 4)}W$$
        <p>Cable $A${names[gi]}$ has the largest coefficient, so it reaches ${Tmax} N first:</p>
        $$W_{\\max}=\\frac{${Tmax}}{${L.fx(k, 4)}}=\\mathbf{${sf(Wm)}\\ N}$$`;
      return { unit: 6, title: 'Maximum load, 3D cable system', marks: 12, q, ans: `$W_{\\max}=${sf(Wm)}$ N (cable A${names[gi]} governs)`, sol: s };
    }
    return G.particle2d(r, hard);
  };

  // 5. Moment about a point and about an axis (Units 7-8)
  G.moment = function (r, hard) {
    let O = [0, 0, 0], A, B, P;
    do {
      A = [r.int(-2, 4), r.int(-2, 4), r.int(0, 3)];
      B = [r.int(-3, 5), r.int(-3, 5), r.int(0, 5)];
      P = [r.int(1, 5), r.int(1, 5), 0];
    } while (L.v.mag(L.v.sub(B, A)) < 2 || L.v.mag(A) < 1);
    const Fm = r.step(100, 600, 20);
    const F = L.v.mul(L.v.unit(L.v.sub(B, A)), Fm);
    const Mo = L.v.cross(A, F), uOP = L.v.unit(P), Ma = L.v.dot(Mo, uOP);
    const Pt = p => `(${p.join(',\\ ')})`;
    let q = `<p>Force $\\mathbf F$ of magnitude ${Fm} N acts at point $A${Pt(A)}$ m and is directed from $A$ toward $B${Pt(B)}$ m.</p><ol type="a"><li>Determine the moment of $\\mathbf F$ about the origin $O$ as a Cartesian vector, and its magnitude.</li><li>Determine the magnitude of the moment of $\\mathbf F$ about the axis $OP$, where $P${Pt(P)}$ m.</li>${hard ? '<li>Find the perpendicular distance from $O$ to the line of action of $\\mathbf F$.</li>' : ''}</ol>`;
    q = q.replace('{Pt(P)}', Pt(P));
    let sol = `<p><b>(a)</b> $\\mathbf F=${Fm}\\dfrac{${L.vec(L.v.sub(B, A))}}{${sf(L.v.mag(L.v.sub(B, A)))}}=${L.vec(F, 'N')}$</p>
      $$\\mathbf M_O=\\mathbf r_{OA}\\times\\mathbf F=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\${A.join('&')}\\\\${F.map(x => L.fx(x, 2)).join('&')}\\end{vmatrix}=${L.vec(Mo, 'N·m')}$$
      $$M_O=\\mathbf{${sf(L.v.mag(Mo))}\\ N·m}$$
      <p><b>(b)</b> $\\mathbf u_{OP}=\\dfrac{${L.vec(P)}}{${sf(L.v.mag(P))}}$. The moment about the axis is the projection:</p>
      $$M_{OP}=\\mathbf u_{OP}\\cdot\\mathbf M_O=\\mathbf{${sf(Ma)}\\ N·m}$$
      <p>(Equivalently the scalar triple product $\\mathbf u_{OP}\\cdot(\\mathbf r\\times\\mathbf F)$.) ${Ma < 0 ? 'The negative sign means the moment about the axis points from P toward O (right-hand rule).' : ''}</p>`;
    let ans = `$\\mathbf M_O=${L.vec(Mo, 'N·m')}$ ($${sf(L.v.mag(Mo))}$ N·m); $M_{OP}=${sf(Ma)}$ N·m`;
    if (hard) { const d = L.v.mag(Mo) / Fm; sol += `<p><b>(c)</b> $M_O=Fd\\Rightarrow d=\\dfrac{${sf(L.v.mag(Mo))}}{${Fm}}=\\mathbf{${sf(d)}\\ m}$.</p>`; ans += `; $d=${sf(d)}$ m`; }
    return { unit: 8, title: 'Moment about a point and about an axis', marks: 10, q, ans, sol };
  };

  // 6. Beam: distributed load + reactions (Units 9-10)
  G.beam = function (r, hard) {
    const Lb = r.step(6, 12, 1);
    const overhang = hard ? r.step(1, 3, 1) : 0;
    const LB = Lb - overhang; // roller position
    const x1 = r.step(0, Math.floor(Lb / 3), 1), x2 = r.step(Math.ceil(Lb / 2), Lb, 1);
    const shape = r.pick(hard ? ['trap', 'tri', 'tri2'] : ['uni', 'tri', 'trap']);
    let w1, w2;
    const wv = r.step(2, 8, 1);
    if (shape === 'uni') { w1 = w2 = wv; } else if (shape === 'tri') { w1 = 0; w2 = wv; } else if (shape === 'tri2') { w1 = wv; w2 = 0; } else { w1 = r.step(1, 4, 1); w2 = w1 + r.step(1, 5, 1); }
    const len = x2 - x1;
    // split into uniform + triangle
    const wmin = Math.min(w1, w2), dw = Math.abs(w2 - w1);
    const Fu = wmin * len, xu = x1 + len / 2;
    const Ft = 0.5 * dw * len, xt = w2 > w1 ? x1 + 2 * len / 3 : x1 + len / 3;
    const FR = Fu + Ft, xR = FR ? (Fu * xu + Ft * xt) / FR : 0;
    const Pp = r.step(2, 10, 1), xp = r.step(1, Lb - 1, 1);
    const M0 = hard ? r.step(4, 20, 2) * r.sign() : 0, xm = r.step(1, Lb - 1, 1);
    // pin at A x=0, roller at x=LB
    const By = (FR * xR + Pp * xp - M0) / LB; // sum M_A: By*LB - FR xR - P xp + M0(ccw) = 0
    const Ay = FR + Pp - By;
    const fig = DRAW.beam({
      L: Lb, supports: [{ x: 0, type: 'pin', name: 'A' }, { x: LB, type: 'roller', name: 'B' }],
      dist: [{ x1, x2, w1, w2, l1: w1 ? w1 + ' kN/m' : '', l2: w2 ? w2 + ' kN/m' : '' }],
      points: [{ x: xp, label: Pp + ' kN' }],
      couples: M0 ? [{ x: xm, M: M0, label: Math.abs(M0) + ' kN·m' }] : [],
      dims: [0, x1, x2, xp, LB, Lb].concat(M0 ? [xm] : [])
    });
    const shapeTxt = shape === 'uni' ? `a uniform load of ${w1} kN/m` : `a linearly varying load from ${w1} kN/m (at $x=${x1}$ m) to ${w2} kN/m (at $x=${x2}$ m)`;
    const q = `${fig}<p>The beam is pinned at $A$ ($x=0$) and rests on a roller at $B$ ($x=${LB}$ m)${overhang ? `, with an overhang to $x=${Lb}$ m` : ''}. It carries ${shapeTxt} between $x=${x1}$ m and $x=${x2}$ m, a ${Pp} kN point load at $x=${xp}$ m${M0 ? `, and a ${Math.abs(M0)} kN·m couple moment (${M0 > 0 ? 'counter-clockwise' : 'clockwise'}) at $x=${xm}$ m` : ''}.</p><ol type="a"><li>Replace the distributed load by a single resultant force and give its location.</li><li>Determine the support reactions at $A$ and $B$.</li></ol>`;
    let sol = `<p><b>(a) Distributed load</b> — split into simple shapes:</p><ul>`;
    if (Fu) sol += `<li>Rectangle: $${wmin}(${len})=${sf(Fu)}$ kN at $x=${sf(xu)}$ m (its middle)</li>`;
    if (Ft) sol += `<li>Triangle: $\\tfrac12(${dw})(${len})=${sf(Ft)}$ kN at $x=${sf(xt)}$ m (one third of the length from the <b>tall</b> end)</li>`;
    sol += `</ul>$$F_R=${sf(FR)}\\ \\text{kN},\\qquad \\bar x=\\frac{\\sum F_i x_i}{F_R}=\\mathbf{${sf(xR)}\\ m}$$`;
    sol += `<p><b>(b) FBD:</b> $A_x$, $A_y$ at the pin, $B_y$ at the roller.</p>
      $$\\circlearrowleft+\\sum M_A=0:\\ B_y(${LB})-${sf(FR)}(${sf(xR)})-${Pp}(${xp})${M0 ? (M0 > 0 ? `+${M0}` : `-${-M0}`) : ''}=0\\ \\Rightarrow\\ B_y=\\mathbf{${sf(By)}\\ kN}${By < 0 ? '\\ (\\downarrow)' : ''}$$
      $$\\uparrow+\\sum F_y=0:\\ A_y=${sf(FR)}+${Pp}-(${sf(By)})=\\mathbf{${sf(Ay)}\\ kN}${Ay < 0 ? '\\ (\\downarrow)' : ''},\\qquad A_x=\\mathbf 0$$
      ${M0 ? '<p>Remember: a couple moment appears in the moment equation with the <b>same value about any point</b>, and never in a force equation.</p>' : ''}
      ${By < 0 || Ay < 0 ? '<p>A negative reaction means that support must pull down (a real roller could lift off — worth noting in an exam).</p>' : ''}`;
    return { unit: 10, title: 'Distributed load and beam reactions', marks: 12, q, ans: `$F_R=${sf(FR)}$ kN at $x=${sf(xR)}$ m; $A_y=${sf(Ay)}$ kN, $B_y=${sf(By)}$ kN, $A_x=0$`, sol };
  };

  // 7. Truss by method of sections (Unit 11)
  G.truss = function (r, hard) {
    const n = hard ? 6 : 4, a = r.step(2, 4, 0.5), h = r.step(2, 4, 0.5);
    const P = []; for (let i = 1; i < n; i++) P[i] = r.step(0, 30, 5);
    if (P.slice(1).every(x => !x)) P[1] = 10;
    const k = hard ? r.int(2, 3) : 2; // cut panel k: L(k-1)-L(k)
    const RA = P.reduce((s, p, i) => s + (p || 0) * (n - i) / n, 0);
    let s1 = 0, s2 = 0, s3 = 0;
    for (let i = 1; i < k; i++) { s1 += (k - i) * a * P[i]; s2 += (k - 1 - i) * a * P[i]; s3 += P[i]; }
    const Ttop = (s1 - k * a * RA) / h, Tbot = ((k - 1) * a * RA - s2) / h, d = Math.hypot(a, h), Td = (RA - s3) * d / h;
    const TC = x => Math.abs(x) < 1e-9 ? '0 (zero-force)' : `${sf(Math.abs(x))}\\ \\text{kN}\\ (${x > 0 ? 'T' : 'C'})`;
    const loads = []; for (let i = 1; i < n; i++) if (P[i]) loads.push({ i, label: P[i] + ' kN' });
    const fig = DRAW.truss({ n, a, h, loads });
    const top = `U${k - 1}U${k}`, diag = `U${k - 1}L${k}`, bot = `L${k - 1}L${k}`;
    const q = `${fig}<p>The Pratt truss is pinned at $L_0$ and on a roller at $L_${n}$. Panels are ${a} m long and the truss is ${h} m high. Loads act at the bottom joints as shown. Using the <b>method of sections</b>, determine the forces in members $${top}$, $${diag}$ and $${bot}$ and state whether each is in tension or compression.${hard ? ' Also identify any zero-force members by inspection.' : ''}</p>`;
    let sol = `<p><b>Reaction at $L_0$</b> (moments about $L_${n}$): $\\ A_y=\\dfrac{\\sum P_i(${n}-i)a}{${n}a}=${sf(RA)}$ kN.</p>
      <p><b>Cut</b> through $${top}$, $${diag}$, $${bot}$ and keep the <b>left</b> part. Draw all three as tension. The diagonal has length $\\sqrt{${a}^2+${h}^2}=${sf(d)}$ m.</p>
      $$\\circlearrowleft\\sum M_{L${k}}:\\ -${sf(RA)}(${sf(k * a)})${[...Array(k - 1)].map((_, j) => P[j + 1] ? `+${P[j + 1]}(${sf((k - j - 1) * a)})` : '').join('')}-F_{${top}}(${h})=0\\ \\Rightarrow\\ F_{${top}}=${TC(Ttop)}$$
      $$\\circlearrowleft\\sum M_{U${k - 1}}:\\ -${sf(RA)}(${sf((k - 1) * a)})${[...Array(k - 1)].map((_, j) => P[j + 1] && (k - 2 - j) ? `+${P[j + 1]}(${sf((k - 2 - j) * a)})` : '').join('')}+F_{${bot}}(${h})=0\\ \\Rightarrow\\ F_{${bot}}=${TC(Tbot)}$$
      $$\\uparrow\\sum F_y:\\ ${sf(RA)}${s3 ? `-${s3}` : ''}-F_{${diag}}\\frac{${h}}{${sf(d)}}=0\\ \\Rightarrow\\ F_{${diag}}=${TC(Td)}$$
      <p>Moments are taken about the joints where two of the three cut members meet, so each equation has one unknown.</p>`;
    if (hard) {
      const zf = [`U${n / 2}L${n / 2}`]; if (!P[1]) zf.push('U1L1'); if (!P[n - 1]) zf.push(`U${n - 1}L${n - 1}`);
      sol += `<p><b>Zero-force members (by inspection):</b></p><ul>
        <li>Joint $U_${n / 2}$ (top, mid-span): the two top chords are collinear, the only other member is the vertical $U_${n / 2}L_${n / 2}$, and there is no load at $U_${n / 2}$. So $F_{U${n / 2}L${n / 2}}=0$.</li>
        <li>Joints $L_1$ and $L_${n - 1}$: two collinear bottom chords plus a vertical. The vertical is a zero-force member <b>only if that joint is unloaded</b>: ${P[1] ? `$L_1$ carries ${P[1]} kN, so $U_1L_1$ is <b>not</b> zero (it carries ${P[1]} kN tension)` : '$L_1$ is unloaded, so $U_1L_1=0$'}; ${P[n - 1] ? `$L_${n - 1}$ carries ${P[n - 1]} kN, so $U_${n - 1}L_${n - 1}$ carries ${P[n - 1]} kN tension` : `$L_${n - 1}$ is unloaded, so $U_${n - 1}L_${n - 1}=0$`}.</li>
        <li>The other bottom joints also have a diagonal arriving, i.e. four members, so the rule does <b>not</b> apply there, even if they are unloaded.</li></ul>
        <p>Zero-force members: ${zf.map(z => `$${z}$`).join(', ')}.</p>`;
    }
    return { unit: 11, title: 'Truss — method of sections', marks: 12, q, ans: `$F_{${top}}=${TC(Ttop)}$, $F_{${diag}}=${TC(Td)}$, $F_{${bot}}=${TC(Tbot)}$`, sol };
  };

  // 8. Friction: slip vs tip, or incline pull (Unit 12)
  G.friction = function (r, hard) {
    if (!hard && r() < 0.5) {
      const m = r.step(20, 120, 5), W = m * 9.81, th = r.step(10, 30, 5), phi = r.step(0, 30, 5), mu = r.step(0.2, 0.5, 0.05);
      const P = W * (L.sind(th) + mu * L.cosd(th)) / (L.cosd(phi) + mu * L.sind(phi));
      const N = W * L.cosd(th) - P * L.sind(phi);
      const q = `<p>A ${m}-kg crate rests on a $${th}^\\circ$ incline ($\\mu_s=${L.fx(mu, 2)}$). A rope pulls on it with force $P$ directed $${phi}^\\circ$ <b>above the incline surface</b>, up the slope. Determine the force $P$ needed to start the crate moving up the incline.</p>`;
      const sol = `<p><b>FBD</b> (axes along/perpendicular to the incline). Motion impends <b>up</b> the slope, so friction $F=\\mu_sN$ acts <b>down</b> the slope. $W=${sf(W)}$ N.</p>
        $$\\sum F_\\perp:\\ N+P\\sin${phi}^\\circ-${sf(W)}\\cos${th}^\\circ=0$$
        $$\\sum F_\\parallel:\\ P\\cos${phi}^\\circ-${L.fx(mu, 2)}N-${sf(W)}\\sin${th}^\\circ=0$$
        $$P=\\frac{W(\\sin${th}^\\circ+\\mu_s\\cos${th}^\\circ)}{\\cos${phi}^\\circ+\\mu_s\\sin${phi}^\\circ}=\\mathbf{${sf(P)}\\ N},\\qquad N=${sf(N)}\\ \\text{N}$$
        <p>Note that pulling at an angle <b>reduces</b> $N$ and therefore the friction — a common thing to forget.</p>`;
      return { unit: 12, title: 'Impending motion on an incline', marks: 10, q, ans: `$P=${sf(P)}$ N`, sol };
    }
    const m = r.step(40, 200, 10), W = m * 9.81, b = r.step(0.6, 1.4, 0.2), H = r.step(1, 2.4, 0.2), mu = r.step(0.25, 0.6, 0.05);
    const h = Math.min(H - 0.1, r.step(0.4, 2.2, 0.1));
    const bb = +b.toFixed(2), HH = +H.toFixed(2), hh = +h.toFixed(2);
    const Pslip = mu * W, Ptip = W * (bb / 2) / hh, P = Math.min(Pslip, Ptip), mode = Pslip < Ptip ? 'slip' : 'tip';
    const fig = DRAW.crate({ b: bb, H: HH, h: hh });
    const q = `${fig}<p>A uniform ${m}-kg crate is ${bb} m wide and ${HH} m tall. It rests on the floor ($\\mu_s=${L.fx(mu, 2)}$) and is pushed by a horizontal force $P$ applied ${hh} m above the floor. Determine the largest $P$ that can be applied without causing motion, and whether the crate will slip or tip.${hard ? ' Then find the largest height $h$ at which $P$ can be applied so that the crate slips rather than tips.' : ''}</p>`;
    let sol = `<p>$W=${sf(W)}$ N. Two possible modes — work out both and take the <b>smaller</b> force.</p>
      <p><b>Assume slipping:</b> $F=\\mu_sN=${L.fx(mu, 2)}(${sf(W)})$, so $P_{\\text{slip}}=\\mathbf{${sf(Pslip)}\\ N}$.</p>
      <p><b>Assume tipping</b> about the front corner $O$ (the normal force moves to the corner):</p>
      $$\\circlearrowleft\\sum M_O:\\ P(${hh})-${sf(W)}\\left(\\tfrac{${bb}}{2}\\right)=0\\Rightarrow P_{\\text{tip}}=\\mathbf{${sf(Ptip)}\\ N}$$
      <p>The smaller value governs: $P_{\\max}=\\mathbf{${sf(P)}\\ N}$ and the crate <b>${mode === 'slip' ? 'slips' : 'tips'}</b>.</p>
      <p>Check: ${mode === 'slip' ? `with $P=${sf(P)}$ N the normal force acts at $x=Ph/W=${sf(P * hh / W)}$ m from the centre, less than $b/2=${sf(bb / 2)}$ m ✓` : `with $P=${sf(P)}$ N the friction needed is ${sf(P)} N, less than $\\mu_sN=${sf(Pslip)}$ N ✓`}</p>`;
    let ans = `$P=${sf(P)}$ N (it ${mode === 'slip' ? 'slips' : 'tips'})`;
    if (hard) { const hc = bb / (2 * mu); sol += `<p><b>Critical height:</b> slip and tip happen together when $\\mu_sW=W\\dfrac{b/2}{h}$, so $h=\\dfrac{b}{2\\mu_s}=\\mathbf{${sf(hc)}\\ m}$${hc > HH ? ` — that is above the crate's top (${HH} m), so with a push anywhere on the crate it always slips first` : ''}.</p>`; ans += `; $h_{crit}=${sf(hc)}$ m`; }
    return { unit: 12, title: 'Friction — slip or tip?', marks: 10, q, ans, sol };
  };

  const ORDER = ['resultant2d', 'force3d', 'particle2d', 'particle3d', 'moment', 'beam', 'truss', 'friction'];

  // ---------------------------------------------------------------- rendering
  function card(g, i, extra) {
    return `<article class="gq" data-n="${i}">
      <header class="q-head"><span class="q-src">Question ${i + 1} · ${L.esc(g.title)}<span class="qid">${uname(g.unit)}</span></span>${g.marks ? `<span class="diff d3">${g.marks} marks</span>` : ''}</header>
      <div class="q-body notes">${M(g.q)}</div>
      <div class="q-actions"><button class="btn" data-act="ans" aria-expanded="false">Show answer</button><button class="btn primary" data-act="sol" aria-expanded="false">Show solution</button>${extra || ''}</div>
      <div class="ans" hidden><b>Answer:</b> ${M(g.ans)}</div>
      <div class="sol notes" hidden><span class="sol-badge gen">Generated question · solution computed for these exact numbers</span>${M(g.sol)}</div>
    </article>`;
  }

  let timer = null;
  function mockPage(view, seedStr) {
    let seed = parseInt(seedStr, 10);
    if (!seed) { location.replace('#mock-' + (1 + Math.floor(Math.random() * 999999))); return; }
    const r = L.rng(seed);
    const qs = ORDER.map((k, i) => G[k](r, i === 5 || i === 7 ? r() < 0.4 : r() < 0.25));
    const total = qs.reduce((s, g) => s + g.marks, 0);
    view.innerHTML = `<div class="eyebrow">Exam prep</div><h1>Mock Final Exam</h1>
      <div class="notes"><p>Eight questions covering the <b>whole course</b>, in the style of the midterm and final review problems: resultants, 3D vectors and projections, particle equilibrium (2D and 3D), moments about points and axes, distributed loads and rigid-body reactions, trusses, and friction. Every exam is generated from a seed, so <b>exam #${seed}</b> always gives the same numbers — a friend can type the same number into <b>Load exam</b> to compare answers.</p>
      <p>Suggested conditions: 150 minutes, formula sheet only, calculator. Answers to 3 significant figures.</p></div>
      <div class="exam-bar"><button class="btn primary" id="mk-start">Start 150-min timer</button><span id="mk-clock" class="timer">150:00</span>
        <button class="btn" id="mk-new">New exam</button><span class="mk-load"><input id="mk-seed" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="Exam #" aria-label="Exam number"><button class="btn" id="mk-go">Load exam</button></span><button class="btn" id="mk-all">Show all solutions</button><span class="marks">Exam #${seed} · ${total} marks</span></div>
      ${qs.map((g, i) => card(g, i)).join('')}`;
    const clock = document.getElementById('mk-clock');
    if (timer) clearInterval(timer);
    document.getElementById('mk-start').onclick = e => {
      let end = Date.now() + 150 * 60000; if (timer) clearInterval(timer);
      e.target.textContent = 'Restart timer';
      const tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; clock.classList.toggle('low', s < 600); if (!s) { clearInterval(timer); clock.textContent = "Time's up"; } };
      tick(); timer = setInterval(tick, 1000);
    };
    document.getElementById('mk-new').onclick = () => { location.hash = '#mock-' + (1 + Math.floor(Math.random() * 999999)); };
    const go = () => { const v = parseInt(document.getElementById('mk-seed').value, 10); if (v > 0) location.hash = '#mock-' + v; };
    document.getElementById('mk-go').onclick = go;
    document.getElementById('mk-seed').onkeydown = e => { if (e.key === 'Enter') go(); };
    document.getElementById('mk-all').onclick = () => view.querySelectorAll('.gq').forEach(c => { c.querySelectorAll(':scope > .ans, :scope > .sol').forEach(p => p.hidden = false); c.querySelectorAll('[data-act]').forEach(b => { b.setAttribute('aria-expanded', true); b.textContent = b.dataset.act === 'sol' ? 'Hide solution' : 'Hide answer'; }); });
    window.scrollTo(0, 0);
  }

  function challengePage(view) {
    const stat = (COURSE.challenge || []);
    const gens = [['resultant2d', 'Resultant with a sign trap'], ['particle3d', 'Max load on a 3D cable system'], ['particle2d', 'Max load on two cables'], ['moment', 'Moment, axis moment and distance'], ['beam', 'Overhanging beam with a couple'], ['truss', 'Six-panel truss + zero-force members'], ['friction', 'Slip vs tip + critical height']];
    let h = `<div class="eyebrow">Exam prep</div><h1>Challenge Problems</h1>
      <div class="notes"><p>Harder word problems, rarely tested points and the ideas students most often confuse. Everything is solvable with course material — no new theory.</p></div>
      <h2>Hand-picked challenge problems</h2>`;
    h += stat.map(q => window.APP.qCard(q, { showUnit: true })).join('');
    h += `<h2 style="margin-top:40px">Generate a hard variant</h2><div class="notes"><p>Each button generates a fresh harder version with a full solution.</p></div><div class="genbtns">${gens.map(([k, l]) => `<button class="btn" data-gen="${k}">${l}</button>`).join('')}</div><div id="genout"></div>`;
    view.innerHTML = h;
    let cnt = 0;
    view.querySelector('.genbtns').addEventListener('click', e => {
      const k = e.target.dataset.gen; if (!k) return;
      const r = L.rng(Math.floor(Math.random() * 1e9));
      const out = document.getElementById('genout');
      out.insertAdjacentHTML('afterbegin', card(G[k](r, true), cnt++));
    });
    window.scrollTo(0, 0);
  }

  window.GEN = { G, mockPage, challengePage };
})();

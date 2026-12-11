/* Question generators: mock final (mc / sa / la) and harder problems, plus a bank of traps.
   Every g(r) gets r(), a seeded uniform [0,1) generator, and returns {q, ans, sol, choices?, key?}. */
(function () {
var R = 8.314, F = 96485, SIG = 5.67e-8, ATM = 101325;
function num(r, a, b, dp) { var x = a + (b - a) * r(); var p = Math.pow(10, dp == null ? 2 : dp); return Math.round(x * p) / p; }
function int(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
function one(r, arr) { return arr[Math.floor(r() * arr.length)]; }
function sf(x, n) {
  n = n || 3; if (!isFinite(x)) return String(x); if (x === 0) return '0';
  var e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -3 && e < 5) { var s = Number(x.toPrecision(n)); var d = Math.max(0, n - 1 - e); return s.toFixed(Math.min(d, 6)).replace('-', '−'); }
  var m = x / Math.pow(10, e); m = Number(m.toPrecision(n)); if (Math.abs(m) >= 10) { m /= 10; e += 1; }
  return (m.toFixed(n - 1) + ' × 10<sup>' + e + '</sup>').replace(/^-/, '−').replace('<sup>-', '<sup>−');
}
function shuffle(r, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* correct value + distractor values → shuffled, de-duplicated labels */
function mcn(r, good, bad, f) {
  f = f || function (x) { return sf(x, 3); };
  var labs = [f(good)], seen = {}; seen[labs[0]] = 1;
  bad.forEach(function (b) { var l = f(b); if (!seen[l] && isFinite(b)) { seen[l] = 1; labs.push(l); } });
  var k = 1.37; while (labs.length < 4) { var l = f(good * k); if (!seen[l]) { seen[l] = 1; labs.push(l); } k = k * 1.31 + 0.11; }
  var c = labs.slice(0, 5), idx = shuffle(r, c.map(function (_, i) { return i; }));
  return {choices: idx.map(function (i) { return c[i]; }), key: idx.indexOf(0)};
}
function mct(r, good, bad) { var c = [good].concat(bad), idx = shuffle(r, c.map(function (_, i) { return i; })); return {choices: idx.map(function (i) { return c[i]; }), key: idx.indexOf(0)}; }
function X(o, m) { for (var p in m) o[p] = m[p]; return o; }

var mock = [
/* ---------------- Module 1 ---------------- */
{id: 'm1exp', m: 1, type: 'mc', title: 'Thermal expansion', marks: 2, g: function (r) {
  var mat = one(r, [['steel', 12e-6], ['aluminum', 24e-6], ['copper', 17e-6], ['brass', 19e-6]]);
  var L = num(r, 20, 150, 1), dT = int(r, 25, 70), dL = mat[1] * L * dT * 1000;
  return X({q: 'A ' + mat[0] + ' rail (α = ' + sf(mat[1], 2) + ' K⁻¹) is ' + L + ' m long. By how much does it lengthen (in mm) when warmed by ' + dT + ' °C?',
    ans: sf(dL) + ' mm', sol: 'ΔL = αL₀ΔT = ' + sf(mat[1], 2) + ' × ' + L + ' × ' + dT + ' = ' + sf(dL / 1000) + ' m = ' + sf(dL) + ' mm.'},
    mcn(r, dL, [dL / 1000, dL * 3, dL * 273 / dT / 100], function (x) { return sf(x) + ' mm'; }));
}},
{id: 'm1stress', m: 1, type: 'sa', title: 'Thermal stress', marks: 4, g: function (r) {
  var Y = one(r, [200e9, 70e9, 110e9]), a = Y === 200e9 ? 12e-6 : Y === 70e9 ? 24e-6 : 17e-6, nm = Y === 200e9 ? 'steel' : Y === 70e9 ? 'aluminum' : 'copper';
  var T1 = int(r, 15, 30), T2 = T1 - int(r, 25, 50), A = num(r, 1.5, 6, 1);
  var s = -Y * a * (T2 - T1), Fz = s * A * 1e-4;
  return {q: 'A ' + nm + ' bar (Y = ' + sf(Y, 2) + ' Pa, α = ' + sf(a, 2) + ' K⁻¹, cross-section ' + A + ' cm²) is clamped rigidly between two walls at ' + T1 + ' °C. What stress and what force develop when it cools to ' + T2 + ' °C? Is the bar in tension or compression?',
    ans: 'Stress ' + sf(s) + ' Pa (tension), force ' + sf(Fz) + ' N',
    sol: 'F/A = −YαΔT = −' + sf(Y, 2) + '(' + sf(a, 2) + ')(' + (T2 - T1) + ') = ' + sf(s) + ' Pa. F = ' + sf(s) + ' × ' + sf(A * 1e-4, 2) + ' m² = ' + sf(Fz) + ' N. Cooling with the length fixed stretches the bar: tension.'};
}},
{id: 'm1calor', m: 1, type: 'mc', title: 'Calorimetry', marks: 2, g: function (r) {
  var mm = num(r, 0.1, 0.4, 2), Tm = int(r, 80, 100), mw = num(r, 0.2, 0.5, 2), Tw = int(r, 15, 25);
  var met = one(r, [['aluminum', 900], ['copper', 385], ['iron', 450], ['lead', 128]]);
  var Tf = (mm * met[1] * Tm + mw * 4186 * Tw) / (mm * met[1] + mw * 4186);
  return X({q: 'A ' + mm + ' kg block of ' + met[0] + ' (c = ' + met[1] + ' J/kg·K) at ' + Tm + ' °C is dropped into ' + mw + ' kg of water (c = 4186 J/kg·K) at ' + Tw + ' °C in an insulated cup. Final temperature?',
    ans: sf(Tf) + ' °C', sol: 'Heat lost = heat gained: T = (Σ m c T)/(Σ m c) = ' + sf(Tf) + ' °C.'},
    mcn(r, Tf, [(Tm + Tw) / 2, (mm * Tm + mw * Tw) / (mm + mw), Tw + (Tf - Tw) * 2], function (x) { return sf(x) + ' °C'; }));
}},
{id: 'm1phase', m: 1, type: 'sa', title: 'Heating with phase change', marks: 4, g: function (r) {
  var m = num(r, 0.2, 1.5, 2), Ti = -int(r, 5, 25), Tf = int(r, 20, 60);
  var q1 = m * 2100 * (-Ti), q2 = m * 334000, q3 = m * 4186 * Tf, Q = q1 + q2 + q3;
  return {q: 'How much heat is needed to turn ' + m + ' kg of ice at ' + Ti + ' °C into water at ' + Tf + ' °C? (c<sub>ice</sub> = 2100, c<sub>water</sub> = 4186 J/kg·K, L<sub>f</sub> = 334 kJ/kg)',
    ans: sf(Q) + ' J', sol: 'Warm ice: ' + sf(q1) + ' J; melt: ' + sf(q2) + ' J; warm water: ' + sf(q3) + ' J. Total ' + sf(Q) + ' J. Melting usually dominates.'};
}},
{id: 'm1cond', m: 1, type: 'la', title: 'Composite wall conduction', marks: 8, g: function (r) {
  var A = num(r, 8, 20, 1), L1 = num(r, 0.1, 0.25, 2), k1 = num(r, 0.6, 1.2, 2), L2 = num(r, 0.03, 0.1, 2), k2 = num(r, 0.03, 0.05, 3), Ti = int(r, 18, 23), To = -int(r, 5, 25);
  var R1 = L1 / (k1 * A), R2 = L2 / (k2 * A), Q = (Ti - To) / (R1 + R2), Tj = Ti - Q * R1;
  return {q: 'A wall of area ' + A + ' m² is ' + L1 + ' m of brick (k = ' + k1 + ' W/m·K) on the inside and ' + L2 + ' m of insulation (k = ' + k2 + ' W/m·K) on the outside. Inside surface ' + Ti + ' °C, outside surface ' + To + ' °C. (a) Find the heat-loss rate. (b) Find the temperature at the brick–insulation interface. (c) Which layer carries most of the temperature drop and why?',
    ans: '(a) ' + sf(Q) + ' W · (b) ' + sf(Tj) + ' °C',
    sol: 'R<sub>brick</sub> = L/kA = ' + sf(R1) + ' K/W, R<sub>ins</sub> = ' + sf(R2) + ' K/W (series). Q̇ = ΔT/ΣR = ' + (Ti - To) + '/' + sf(R1 + R2) + ' = ' + sf(Q) + ' W. T<sub>j</sub> = T<sub>i</sub> − Q̇R<sub>brick</sub> = ' + sf(Tj) + ' °C. (c) The insulation: same heat flow through both, so the larger resistance takes the larger ΔT.'};
}},
{id: 'm1rad', m: 1, type: 'sa', title: 'Radiation', marks: 4, g: function (r) {
  var e = num(r, 0.5, 0.95, 2), A = num(r, 0.5, 2.5, 2), T = int(r, 320, 600), Ts = int(r, 280, 300);
  var Q = SIG * A * e * (Math.pow(T, 4) - Math.pow(Ts, 4));
  return {q: 'A surface of area ' + A + ' m² with emissivity ' + e + ' is at ' + T + ' K in surroundings at ' + Ts + ' K. What is its net rate of radiative heat loss?',
    ans: sf(Q) + ' W', sol: 'Q̇ = σAe(T⁴ − T<sub>s</sub>⁴) = 5.67 × 10⁻⁸(' + A + ')(' + e + ')(' + T + '⁴ − ' + Ts + '⁴) = ' + sf(Q) + ' W. (Kelvin is essential.)'};
}},
/* ---------------- Module 2 ---------------- */
{id: 'm2ideal', m: 2, type: 'mc', title: 'Ideal gas law', marks: 2, g: function (r) {
  var g = one(r, [['N₂', 28.02], ['O₂', 32.00], ['CO₂', 44.01], ['Ar', 39.95], ['CH₄', 16.04]]);
  var m = num(r, 5, 60, 1), T = int(r, 10, 80), V = num(r, 5, 40, 1);
  var P = (m / g[1]) * R * (T + 273.15) / (V / 1000) / 1000;
  return X({q: 'What is the pressure (kPa) of ' + m + ' g of ' + g[0] + ' in a ' + V + ' L tank at ' + T + ' °C?', ans: sf(P) + ' kPa',
    sol: 'n = ' + m + '/' + g[1] + ' = ' + sf(m / g[1]) + ' mol; P = nRT/V = ' + sf(P) + ' kPa.'},
    mcn(r, P, [P * T / (T + 273.15), P * 1000, P / 101.325], function (x) { return sf(x) + ' kPa'; }));
}},
{id: 'm2mix', m: 2, type: 'sa', title: 'Gas mixtures and partial pressure', marks: 4, g: function (r) {
  var n1 = num(r, 0.5, 3, 2), n2 = num(r, 0.5, 3, 2), V = num(r, 10, 50, 1), T = int(r, 280, 400);
  var P1 = n1 * R * T / (V / 1000) / 1000, P2 = n2 * R * T / (V / 1000) / 1000;
  return {q: n1 + ' mol of N₂ and ' + n2 + ' mol of O₂ are in a ' + V + ' L tank at ' + T + ' K. Find the partial pressure of each gas, the total pressure, and the mole fraction of O₂.',
    ans: 'P(N₂) = ' + sf(P1) + ' kPa, P(O₂) = ' + sf(P2) + ' kPa, P = ' + sf(P1 + P2) + ' kPa, χ(O₂) = ' + sf(n2 / (n1 + n2)),
    sol: 'Each gas acts alone: P<sub>i</sub> = n<sub>i</sub>RT/V. Total = sum; χ = n<sub>i</sub>/n<sub>tot</sub> = P<sub>i</sub>/P.'};
}},
{id: 'm2kmt', m: 2, type: 'mc', title: 'Molecular speeds', marks: 2, g: function (r) {
  var g = one(r, [['He', 4.003], ['N₂', 28.02], ['O₂', 32.00], ['H₂', 2.016], ['CO₂', 44.01]]), T = int(r, 250, 600);
  var v = Math.sqrt(3 * R * T / (g[1] / 1000));
  return X({q: 'What is the rms speed of ' + g[0] + ' molecules at ' + T + ' K?', ans: sf(v) + ' m/s',
    sol: 'v<sub>rms</sub> = √(3RT/M), M in kg/mol: √(3 × 8.314 × ' + T + ' / ' + sf(g[1] / 1000) + ') = ' + sf(v) + ' m/s.'},
    mcn(r, v, [v / Math.sqrt(1000), Math.sqrt(8 * R * T / (Math.PI * g[1] / 1000)), Math.sqrt(2 * R * T / (g[1] / 1000))], function (x) { return sf(x) + ' m/s'; }));
}},
{id: 'm2vdw', m: 2, type: 'la', title: 'Real gas vs ideal gas', marks: 8, g: function (r) {
  var g = one(r, [['CO₂', 3.640, 0.04267], ['NH₃', 4.225, 0.0371], ['Cl₂', 6.579, 0.05622], ['CH₄', 2.303, 0.04306]]);
  var n = num(r, 1, 4, 1), V = num(r, 1.5, 6, 1), T = int(r, 300, 450), Rb = 0.08314;
  var Pi = n * Rb * T / V, Pv = n * Rb * T / (V - n * g[2]) - g[1] * n * n / (V * V), z = Pv * V / (n * Rb * T);
  return {q: n + ' mol of ' + g[0] + ' is held in ' + V + ' L at ' + T + ' K. (a) Find P from the ideal gas law. (b) Find P from the van der Waals equation (a = ' + g[1] + ' L²·bar/mol², b = ' + g[2] + ' L/mol). (c) Find the compressibility factor and explain which effect dominates.',
    ans: '(a) ' + sf(Pi) + ' bar · (b) ' + sf(Pv) + ' bar · (c) z = ' + sf(z),
    sol: 'R = 0.08314 L·bar/mol·K. vdW: P = nRT/(V − nb) − an²/V². z = PV/nRT = ' + sf(z) + (z < 1 ? ' &lt; 1: attractions dominate.' : ' &gt; 1: molecular volume dominates.')};
}},
{id: 'm2hydro', m: 2, type: 'mc', title: 'Hydrostatic & gauge pressure', marks: 2, g: function (r) {
  var h = num(r, 2, 40, 1), Pabs = ATM + 1000 * 9.81 * h;
  return X({q: 'What is the absolute pressure (kPa) at a depth of ' + h + ' m in fresh water (ρ = 1000 kg/m³) when the atmosphere is at 101.3 kPa?', ans: sf(Pabs / 1000) + ' kPa',
    sol: 'P = P₀ + ρgh = 101.3 + ' + sf(9.81 * h) + ' = ' + sf(Pabs / 1000) + ' kPa. The gauge pressure is ρgh alone.'},
    mcn(r, Pabs / 1000, [9.81 * h, 101.325 + h, 101.325 * h / 10], function (x) { return sf(x) + ' kPa'; }));
}},
/* ---------------- Module 3 ---------------- */
{id: 'm3first', m: 3, type: 'mc', title: 'First law, sign convention', marks: 2, g: function (r) {
  var Q = int(r, 100, 900) * (r() < 0.5 ? -1 : 1), W = int(r, 100, 900) * (r() < 0.5 ? -1 : 1), dU = Q - W;
  var qs = Q > 0 ? 'absorbs ' + Q + ' J of heat' : 'releases ' + (-Q) + ' J of heat', ws = W > 0 ? 'does ' + W + ' J of work on the surroundings' : 'has ' + (-W) + ' J of work done on it';
  return X({q: 'A gas ' + qs + ' and ' + ws + '. What is ΔU of the gas?', ans: dU + ' J', sol: 'ΔU = Q − W = (' + Q + ') − (' + W + ') = ' + dU + ' J.'},
    mcn(r, dU, [Q + W, -Q + W, -dU], function (x) { return Math.round(x) + ' J'; }));
}},
{id: 'm3iso', m: 3, type: 'sa', title: 'Isothermal work and entropy', marks: 4, g: function (r) {
  var n = num(r, 0.5, 3, 2), T = int(r, 280, 500), ratio = one(r, [2, 3, 4, 0.5, 0.25]);
  var W = n * R * T * Math.log(ratio), dS = n * R * Math.log(ratio);
  return {q: n + ' mol of an ideal gas at ' + T + ' K ' + (ratio > 1 ? 'expands' : 'is compressed') + ' isothermally and reversibly to ' + (ratio > 1 ? ratio + ' times' : (1 / ratio) + ' times smaller than') + ' its initial volume. Find W, Q, ΔU and ΔS of the gas.',
    ans: 'W = Q = ' + sf(W) + ' J, ΔU = 0, ΔS = ' + sf(dS) + ' J/K',
    sol: 'W = nRT ln(V₂/V₁); isothermal ideal gas: ΔU = 0 so Q = W; ΔS = Q/T = nR ln(V₂/V₁).'};
}},
{id: 'm3adia', m: 3, type: 'sa', title: 'Adiabatic compression', marks: 4, g: function (r) {
  var di = r() < 0.6, gm = di ? 1.4 : 5 / 3, rr = int(r, 5, 20), T1 = int(r, 280, 320), P1 = 100;
  var T2 = T1 * Math.pow(rr, gm - 1), P2 = P1 * Math.pow(rr, gm);
  return {q: 'A ' + (di ? 'diatomic (γ = 1.40)' : 'monatomic (γ = 5/3)') + ' ideal gas at ' + T1 + ' K and 100 kPa is compressed adiabatically with a compression ratio of ' + rr + '. Find the final temperature and pressure.',
    ans: 'T₂ = ' + sf(T2) + ' K, P₂ = ' + sf(P2) + ' kPa',
    sol: 'TV<sup>γ−1</sup> const: T₂ = T₁r<sup>γ−1</sup>. PV<sup>γ</sup> const: P₂ = P₁r<sup>γ</sup>.'};
}},
{id: 'm3cycle', m: 3, type: 'la', title: 'Rectangular cycle efficiency', marks: 8, g: function (r) {
  var P0 = int(r, 100, 300), V0 = num(r, 1, 4, 1), a = one(r, [2, 3]), b = one(r, [2, 3]), mono = r() < 0.5;
  var cv = mono ? 1.5 : 2.5, cp = cv + 1, P0V0 = P0 * V0;
  var W = (a - 1) * (b - 1) * P0V0, QH = cv * (a - 1) * P0V0 + cp * a * (b - 1) * P0V0;
  return {q: 'A ' + (mono ? 'monatomic' : 'diatomic') + ' ideal gas runs a clockwise rectangular cycle: (V₀, P₀) → (V₀, ' + a + 'P₀) → (' + b + 'V₀, ' + a + 'P₀) → (' + b + 'V₀, P₀) → back, with P₀ = ' + P0 + ' kPa and V₀ = ' + V0 + ' L. (a) Sketch it. (b) Find the net work per cycle. (c) Find Q<sub>H</sub>. (d) Find the efficiency.',
    ans: '(b) ' + sf(W) + ' J · (c) ' + sf(QH) + ' J · (d) ' + sf(100 * W / QH) + ' %',
    sol: 'kPa × L = J. W = area = (' + a + '−1)P₀ × (' + b + '−1)V₀ = ' + sf(W) + ' J. Heat enters on the isochoric pressure rise, Q = C<sub>v</sub>/R·VΔP = ' + sf(cv * (a - 1) * P0V0) + ' J, and on the isobaric expansion, Q = C<sub>p</sub>/R·PΔV = ' + sf(cp * a * (b - 1) * P0V0) + ' J. η = W/Q<sub>H</sub>.'};
}},
{id: 'm3fridge', m: 3, type: 'mc', title: 'Refrigerator COP', marks: 2, g: function (r) {
  var m = num(r, 0.3, 2, 2), T = int(r, 10, 30), beta = num(r, 2, 5, 1);
  var Qc = m * (4186 * T + 334000), W = Qc / beta;
  return X({q: 'A freezer with β = ' + beta + ' turns ' + m + ' kg of water at ' + T + ' °C into ice at 0 °C. How much electrical work does it use? (c = 4186 J/kg·K, L<sub>f</sub> = 334 kJ/kg)', ans: sf(W) + ' J',
    sol: 'Q<sub>C</sub> = m(cΔT + L<sub>f</sub>) = ' + sf(Qc) + ' J. W = Q<sub>C</sub>/β = ' + sf(W) + ' J.'},
    mcn(r, W, [Qc * beta, m * 334000 / beta, Qc / (beta + 1)], function (x) { return sf(x) + ' J'; }));
}},
{id: 'm3engine', m: 3, type: 'mc', title: 'Heat engine / power plant', marks: 2, g: function (r) {
  var P = int(r, 200, 1500), eta = num(r, 0.25, 0.45, 2), Qh = P / eta, Qc = Qh - P;
  return X({q: 'A ' + P + ' MW power plant has a thermal efficiency of ' + Math.round(eta * 100) + ' %. At what rate is waste heat discharged?', ans: sf(Qc) + ' MW',
    sol: 'Q̇<sub>H</sub> = P/η = ' + sf(Qh) + ' MW; Q̇<sub>C</sub> = Q̇<sub>H</sub> − P = ' + sf(Qc) + ' MW.'},
    mcn(r, Qc, [P * (1 - eta), Qh, P * eta], function (x) { return sf(x) + ' MW'; }));
}},
{id: 'm3concept', m: 3, type: 'mc', title: 'State vs path functions', marks: 2, g: function (r) {
  var it = one(r, [['work done by the gas', 'path'], ['heat added', 'path'], ['change in internal energy', 'state'], ['change in entropy', 'state'], ['change in enthalpy', 'state']]);
  return X({q: 'A gas goes from state 1 to state 2 by two different paths. Which describes the ' + it[0] + '?', ans: it[1] === 'path' ? 'It can differ between the paths.' : 'It is the same for both paths.',
    sol: 'U, H, S, P, V, T are state functions; Q and W depend on the path.'},
    mct(r, it[1] === 'path' ? 'It can differ between the paths.' : 'It is the same for both paths.', [it[1] === 'path' ? 'It is the same for both paths.' : 'It can differ between the paths.', 'It is zero for both paths.', 'It depends only on the final temperature.']));
}},
/* ---------------- Module 4 ---------------- */
{id: 'm4stoich', m: 4, type: 'mc', title: 'Stoichiometry', marks: 2, g: function (r) {
  var c = one(r, [['propane, C₃H₈', 44.10, 3, 'CO₂', 44.01], ['methane, CH₄', 16.04, 1, 'CO₂', 44.01], ['ethanol, C₂H₅OH', 46.07, 2, 'CO₂', 44.01], ['octane, C₈H₁₈', 114.2, 8, 'CO₂', 44.01]]);
  var m = num(r, 10, 200, 1), out = m / c[1] * c[2] * c[4];
  return X({q: 'How many grams of CO₂ form when ' + m + ' g of ' + c[0] + ' burns completely?', ans: sf(out) + ' g',
    sol: m + '/' + c[1] + ' = ' + sf(m / c[1]) + ' mol × ' + c[2] + ' mol CO₂/mol × 44.01 g/mol = ' + sf(out) + ' g.'},
    mcn(r, out, [m * c[2], m / c[1] * c[4], out / c[2]], function (x) { return sf(x) + ' g'; }));
}},
{id: 'm4limit', m: 4, type: 'sa', title: 'Limiting reactant', marks: 4, g: function (r) {
  var a = num(r, 5, 40, 1), b = num(r, 5, 40, 1);
  var nN = a / 28.02, nH = b / 2.016, lim = nN < nH / 3 ? 'N₂' : 'H₂', nNH3 = Math.min(nN, nH / 3) * 2;
  return {q: a + ' g of N₂ reacts with ' + b + ' g of H₂: N₂ + 3H₂ → 2NH₃. Which reactant limits, and how many grams of NH₃ form?',
    ans: lim + ' limits; ' + sf(nNH3 * 17.03) + ' g NH₃',
    sol: 'mol ÷ coefficient: N₂ ' + sf(nN) + ', H₂ ' + sf(nH / 3) + ' → ' + lim + ' is smaller. NH₃ = ' + sf(nNH3) + ' mol × 17.03.'};
}},
{id: 'm4hess', m: 4, type: 'mc', title: 'Enthalpy of formation', marks: 2, g: function (r) {
  var f = one(r, [['CH₄(g) + 2O₂ → CO₂ + 2H₂O(l)', -74.8, 1, 2, -285.83], ['C₂H₆(g) + 7/2 O₂ → 2CO₂ + 3H₂O(l)', -84.68, 2, 3, -285.83], ['C₃H₈(g) + 5O₂ → 3CO₂ + 4H₂O(l)', -103.85, 3, 4, -285.83], ['CH₄(g) + 2O₂ → CO₂ + 2H₂O(g)', -74.8, 1, 2, -241.82], ['C₂H₅OH(l) + 3O₂ → 2CO₂ + 3H₂O(l)', -277.7, 2, 3, -285.83]]);
  var dH = f[2] * -393.5 + f[3] * f[4] - f[1];
  return X({q: 'Using ΔH°<sub>f</sub> (CO₂ −393.5, H₂O(l) −285.83, H₂O(g) −241.82, fuel ' + f[1] + ' kJ/mol), find ΔH° for ' + f[0] + '.', ans: sf(dH, 4) + ' kJ',
    sol: 'Σ products − Σ reactants = ' + f[2] + '(−393.5) + ' + f[3] + '(' + f[4] + ') − (' + f[1] + ') = ' + sf(dH, 4) + ' kJ.'},
    mcn(r, dH, [f[2] * -393.5 + f[3] * f[4] + f[1], -dH, -393.5 + f[4] - f[1]], function (x) { return sf(x, 4) + ' kJ'; }));
}},
{id: 'm4cup', m: 4, type: 'sa', title: 'Coffee-cup calorimetry', marks: 4, g: function (r) {
  var salt = one(r, [['NH₄NO₃', 80.04, 1], ['KNO₃', 101.1, 1], ['CaCl₂', 110.98, -1], ['NaOH', 40.00, -1]]);
  var ms = num(r, 2, 10, 2), mw = num(r, 50, 150, 1), dT = num(r, 2, 9, 1) * -salt[2], q = (ms + mw) * 4.184 * dT;
  var dH = -q / (ms / salt[1]) / 1000;
  return {q: ms + ' g of ' + salt[0] + ' is dissolved in ' + mw + ' g of water in a coffee-cup calorimeter; the temperature ' + (dT < 0 ? 'drops' : 'rises') + ' by ' + Math.abs(dT) + ' °C. Find ΔH of solution in kJ/mol (c = 4.184 J/g·K for the solution). Endo- or exothermic?',
    ans: sf(dH) + ' kJ/mol, ' + (dH > 0 ? 'endothermic' : 'exothermic'),
    sol: 'q<sub>soln</sub> = (' + ms + ' + ' + mw + ')(4.184)(' + dT + ') = ' + sf(q) + ' J; q<sub>rxn</sub> = −q<sub>soln</sub>; divide by ' + sf(ms / salt[1]) + ' mol.'};
}},
{id: 'm4gasfuel', m: 4, type: 'la', title: 'Fuel gas burned to heat water', marks: 8, g: function (r) {
  var V = num(r, 50, 400, 0), T = int(r, 15, 30), P = num(r, 0.95, 1.5, 2), eff = num(r, 0.5, 0.9, 2), mw = num(r, 20, 150, 0);
  var n = P * ATM * V / 1000 / (R * (T + 273.15)), dHc = 2 * -393.5 + 3 * -285.83 + 84.68; // C2H6 per mol? no: C3H8 below
  dHc = 3 * -393.5 + 4 * -285.83 + 103.85;
  var Q = -dHc * n * 1000 * eff, dTw = Q / (mw * 4186);
  return {q: V + ' L of propane gas (measured at ' + T + ' °C and ' + P + ' atm) is burned completely to CO₂ and H₂O(l). ' + Math.round(eff * 100) + ' % of the heat released warms ' + mw + ' kg of water. (a) Write the balanced equation. (b) Find ΔH°<sub>comb</sub> from ΔH°<sub>f</sub> (C₃H₈ −103.85, CO₂ −393.5, H₂O(l) −285.83). (c) Find the temperature rise of the water.',
    ans: '(b) ' + sf(dHc, 4) + ' kJ/mol · (c) ' + sf(dTw) + ' °C',
    sol: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(l). n = PV/RT = ' + sf(n) + ' mol. Heat to water = ' + sf(n) + ' × ' + sf(-dHc, 4) + ' kJ × ' + eff + ' = ' + sf(Q / 1000) + ' kJ; ΔT = Q/(mc).'};
}},
/* ---------------- Module 5 ---------------- */
{id: 'm5order', m: 5, type: 'mc', title: 'Rate law from data', marks: 2, g: function (r) {
  var m = int(r, 0, 2), f = one(r, [2, 3]), k = num(r, 1, 9, 1), A0 = 0.1;
  var r1 = k * Math.pow(A0, m), r2 = k * Math.pow(A0 * f, m);
  return X({q: 'When [A] is increased from 0.10 M to ' + sf(0.1 * f, 2) + ' M (other concentrations fixed), the initial rate goes from ' + sf(r1) + ' to ' + sf(r2) + ' M/s. What is the order in A?', ans: ['zeroth', 'first', 'second'][m] + ' order',
    sol: '(' + f + ')<sup>m</sup> = ' + sf(r2 / r1) + ' → m = ' + m + '.'},
    mct(r, ['zeroth', 'first', 'second'][m] + ' order', ['zeroth', 'first', 'second', 'third'].filter(function (_, i) { return i !== m; }).map(function (s) { return s + ' order'; })));
}},
{id: 'm5first', m: 5, type: 'sa', title: 'First-order kinetics', marks: 4, g: function (r) {
  var th = num(r, 5, 60, 1), frac = one(r, [0.75, 0.80, 0.90, 0.95]), k = Math.LN2 / th, t = Math.log(1 / (1 - frac)) / k;
  return {q: 'A first-order decomposition has a half-life of ' + th + ' min. (a) Find k. (b) How long until ' + Math.round(frac * 100) + ' % has decomposed?',
    ans: '(a) ' + sf(k) + ' min⁻¹ · (b) ' + sf(t) + ' min', sol: 'k = ln2/t<sub>½</sub>; t = ln([A]₀/[A])/k with [A]/[A]₀ = ' + sf(1 - frac, 2) + '.'};
}},
{id: 'm5arr', m: 5, type: 'sa', title: 'Arrhenius', marks: 4, g: function (r) {
  var Ea = int(r, 40, 150) * 1000, T1 = int(r, 280, 320), T2 = T1 + int(r, 10, 50), k1 = num(r, 1, 9, 2) * 1e-3;
  var k2 = k1 * Math.exp(Ea / R * (1 / T1 - 1 / T2));
  return {q: 'A rate constant is ' + sf(k1) + ' s⁻¹ at ' + T1 + ' K and ' + sf(k2) + ' s⁻¹ at ' + T2 + ' K. Find the activation energy.',
    ans: sf(Ea / 1000) + ' kJ/mol', sol: 'E<sub>a</sub> = R ln(k₂/k₁)/(1/T₁ − 1/T₂) = ' + sf(Ea) + ' J/mol.'};
}},
{id: 'm5kp', m: 5, type: 'mc', title: 'Kp and Kc', marks: 2, g: function (r) {
  var rx = one(r, [['N₂ + 3H₂ ⇌ 2NH₃', -2], ['2SO₂ + O₂ ⇌ 2SO₃', -1], ['N₂O₄ ⇌ 2NO₂', 1], ['PCl₅ ⇌ PCl₃ + Cl₂', 1], ['H₂ + I₂ ⇌ 2HI', 0]]);
  var Kc = num(r, 0.1, 9, 2) * Math.pow(10, int(r, -3, 2)), T = int(r, 400, 900), Kp = Kc * Math.pow(0.08206 * T, rx[1]);
  return X({q: 'For ' + rx[0] + ' (all gases), K<sub>c</sub> = ' + sf(Kc) + ' at ' + T + ' K. Find K<sub>p</sub>.', ans: sf(Kp),
    sol: 'Δn = ' + rx[1] + '; K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> with R = 0.08206 L·atm/mol·K.'},
    mcn(r, Kp, [Kc * Math.pow(0.08206 * T, -rx[1]), Kc * Math.pow(8.314 * T, rx[1]), rx[1] === 0 ? Kc * 2 : Kc]));
}},
{id: 'm5ice', m: 5, type: 'la', title: 'ICE table', marks: 8, g: function (r) {
  var K = num(r, 0.5, 60, 1), a = num(r, 0.2, 1.5, 2), b = num(r, 0.2, 1.5, 2), V = one(r, [1, 2, 5]);
  var A = a / V, B = b / V, qa = K - 4, qb = -K * (A + B), qc = K * A * B, x;
  if (Math.abs(qa) < 1e-9) x = -qc / qb; else { var d = Math.sqrt(qb * qb - 4 * qa * qc), x1 = (-qb - d) / (2 * qa), x2 = (-qb + d) / (2 * qa); x = (x1 > 0 && x1 < Math.min(A, B)) ? x1 : x2; }
  return {q: a + ' mol H₂ and ' + b + ' mol I₂ are sealed in a ' + V + ' L flask and heated: H₂(g) + I₂(g) ⇌ 2HI(g), K<sub>c</sub> = ' + K + '. Find all equilibrium concentrations.',
    ans: '[H₂] = ' + sf(A - x) + ' M, [I₂] = ' + sf(B - x) + ' M, [HI] = ' + sf(2 * x) + ' M',
    sol: 'ICE: (2x)²/((' + sf(A) + ' − x)(' + sf(B) + ' − x)) = ' + K + ' → quadratic (' + sf(K - 4) + ')x² − ' + sf(K * (A + B)) + 'x + ' + sf(K * A * B) + ' = 0; physical root x = ' + sf(x) + ' M.'};
}},
{id: 'm5lech', m: 5, type: 'mc', title: 'Le Châtelier', marks: 2, g: function (r) {
  var c = one(r, [['N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH &lt; 0', 'the volume is decreased', 'shifts right'], ['N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH &lt; 0', 'the temperature is raised', 'shifts left'], ['CaCO₃(s) ⇌ CaO(s) + CO₂(g), ΔH &gt; 0', 'more CaCO₃(s) is added', 'no shift'], ['N₂O₄(g) ⇌ 2NO₂(g), ΔH &gt; 0', 'argon is added at constant volume', 'no shift'], ['H₂(g) + I₂(g) ⇌ 2HI(g)', 'the volume is halved', 'no shift'], ['PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), ΔH &gt; 0', 'the temperature is raised', 'shifts right'], ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', 'a catalyst is added', 'no shift']]);
  return X({q: 'For ' + c[0] + ', what happens when ' + c[1] + '?', ans: c[2], sol: 'Le Châtelier: only changes in a Q term, in moles of gas (via V), or in T (which changes K) shift the position. Solids, inert gas at constant V and catalysts do not.'},
    mct(r, c[2], ['shifts right', 'shifts left', 'no shift'].filter(function (s) { return s !== c[2]; })));
}},
{id: 'm5weak', m: 5, type: 'mc', title: 'Weak acid pH', marks: 2, g: function (r) {
  var a = one(r, [['acetic acid', 1.8e-5], ['formic acid', 1.8e-4], ['benzoic acid', 6.3e-5], ['HClO', 3.0e-8], ['HF', 6.8e-4]]), C = num(r, 0.01, 0.5, 3);
  var x = (-a[1] + Math.sqrt(a[1] * a[1] + 4 * a[1] * C)) / 2, pH = -Math.log10(x);
  return X({q: 'What is the pH of ' + C + ' M ' + a[0] + ' (K<sub>a</sub> = ' + sf(a[1], 2) + ')?', ans: sf(pH),
    sol: 'K<sub>a</sub> = x²/(C − x); solving the quadratic gives x = ' + sf(x) + ' M, pH = ' + sf(pH) + '. Percent ionization ' + sf(100 * x / C) + ' %.'},
    mcn(r, pH, [-Math.log10(C), -Math.log10(a[1] * C), 14 + Math.log10(x)], function (v) { return v.toFixed(2); }));
}},
{id: 'm5buffer', m: 5, type: 'la', title: 'Buffer + strong acid/base', marks: 8, g: function (r) {
  var Ka = 1.8e-5, pKa = -Math.log10(Ka), na = num(r, 0.05, 0.3, 3), nb = num(r, 0.05, 0.3, 3), add = num(r, 0.005, 0.04, 3), base = r() < 0.5;
  var pH1 = pKa + Math.log10(nb / na), nb2 = base ? nb + add : nb - add, na2 = base ? na - add : na + add, pH2 = pKa + Math.log10(nb2 / na2);
  return {q: 'A 1.00 L buffer contains ' + na + ' mol CH₃COOH and ' + nb + ' mol CH₃COONa (K<sub>a</sub> = 1.8 × 10⁻⁵). (a) pH? (b) pH after adding ' + add + ' mol of ' + (base ? 'NaOH' : 'HCl') + ' (no volume change)? (c) Write the neutralization reaction and say why the pH barely changes.',
    ans: '(a) ' + pH1.toFixed(2) + ' · (b) ' + pH2.toFixed(2),
    sol: 'pK<sub>a</sub> = 4.74. (b) ' + (base ? 'OH⁻ + CH₃COOH → CH₃COO⁻ + H₂O' : 'H⁺ + CH₃COO⁻ → CH₃COOH') + ': new moles acid ' + sf(na2) + ', base ' + sf(nb2) + '; Henderson–Hasselbalch.'};
}},
{id: 'm5strong', m: 5, type: 'mc', title: 'Strong acid / base mixing', marks: 2, g: function (r) {
  var Va = int(r, 10, 40), Ca = num(r, 0.05, 0.3, 2), Vb = int(r, 10, 40), Cb = num(r, 0.05, 0.3, 2);
  var nh = Va * Ca, no = Vb * Cb, Vt = Va + Vb, pH = nh > no ? -Math.log10((nh - no) / Vt) : nh < no ? 14 + Math.log10((no - nh) / Vt) : 7;
  return X({q: Va + ' mL of ' + Ca + ' M HCl is mixed with ' + Vb + ' mL of ' + Cb + ' M NaOH. What is the pH?', ans: pH.toFixed(2),
    sol: 'mmol H⁺ = ' + sf(nh) + ', mmol OH⁻ = ' + sf(no) + '; the excess divided by the total volume ' + Vt + ' mL.'},
    mcn(r, pH, [nh > no ? -Math.log10((nh - no) / Va) : 14 + Math.log10(Math.abs(no - nh) / Vb), 7, 14 - pH], function (v) { return v.toFixed(2); }));
}},
/* ---------------- Module 6 ---------------- */
{id: 'm6gibbs', m: 6, type: 'mc', title: 'ΔG = ΔH − TΔS', marks: 2, g: function (r) {
  var dH = int(r, 20, 200) * (r() < 0.5 ? -1 : 1), dS = int(r, 30, 300) * (dH > 0 ? 1 : -1), Tc = dH * 1000 / dS;
  return X({q: 'A reaction has ΔH° = ' + dH + ' kJ and ΔS° = ' + dS + ' J/K. Above or below what temperature is it spontaneous?', ans: (dH > 0 ? 'above ' : 'below ') + Math.round(Tc) + ' K',
    sol: 'ΔG = 0 at T = ΔH/ΔS = ' + Math.round(Tc) + ' K. ' + (dH > 0 ? 'Endothermic with ΔS &gt; 0: spontaneous at high T.' : 'Exothermic with ΔS &lt; 0: spontaneous at low T.')},
    mct(r, (dH > 0 ? 'above ' : 'below ') + Math.round(Tc) + ' K', [(dH > 0 ? 'below ' : 'above ') + Math.round(Tc) + ' K', 'at all temperatures', (dH > 0 ? 'above ' : 'below ') + Math.round(Tc / 1000 * 10) / 10 + ' K']));
}},
{id: 'm6K', m: 6, type: 'sa', title: 'ΔG° and K', marks: 4, g: function (r) {
  var dG = num(r, -60, 60, 1), T = 298.15, K = Math.exp(-dG * 1000 / (R * T));
  return {q: 'A reaction has ΔG° = ' + dG + ' kJ/mol at 25 °C. (a) Find K. (b) Are products or reactants favoured at equilibrium?',
    ans: '(a) K = ' + sf(K) + ' · (b) ' + (K > 1 ? 'products' : 'reactants'), sol: 'K = exp(−ΔG°/RT) with ΔG° in J/mol.'};
}},
{id: 'm6Q', m: 6, type: 'sa', title: 'ΔG under non-standard conditions', marks: 4, g: function (r) {
  var p1 = num(r, 0.01, 1, 2), p2 = num(r, 0.05, 1, 2), p3 = num(r, 0.01, 2, 2);
  var dG0 = -140.0, Q = p3 * p3 / (p1 * p1 * p2), dG = dG0 + R * 298.15 * Math.log(Q) / 1000;
  return {q: 'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔG° = −140.0 kJ at 298 K. Find ΔG when P(SO₂) = ' + p1 + ', P(O₂) = ' + p2 + ', P(SO₃) = ' + p3 + ' bar. Which way does it go?',
    ans: 'ΔG = ' + sf(dG) + ' kJ: ' + (dG < 0 ? 'forward' : 'reverse'), sol: 'Q = P(SO₃)²/(P(SO₂)²P(O₂)) = ' + sf(Q) + '; ΔG = ΔG° + RT ln Q.'};
}},
{id: 'm6cell', m: 6, type: 'mc', title: 'Standard cell potential', marks: 2, g: function (r) {
  var hs = [['Ag⁺/Ag', 0.799, 1, 'Ag'], ['Cu²⁺/Cu', 0.337, 2, 'Cu'], ['Pb²⁺/Pb', -0.126, 2, 'Pb'], ['Ni²⁺/Ni', -0.28, 2, 'Ni'], ['Fe²⁺/Fe', -0.440, 2, 'Fe'], ['Zn²⁺/Zn', -0.763, 2, 'Zn'], ['Al³⁺/Al', -1.66, 3, 'Al']];
  var a = int(r, 0, hs.length - 1), b; do { b = int(r, 0, hs.length - 1); } while (b === a);
  var cat = hs[a][1] > hs[b][1] ? hs[a] : hs[b], an = cat === hs[a] ? hs[b] : hs[a], E = cat[1] - an[1];
  return X({q: 'A voltaic cell is built from ' + hs[a][0] + ' (E° = ' + hs[a][1] + ' V) and ' + hs[b][0] + ' (E° = ' + hs[b][1] + ' V). What is E°<sub>cell</sub>, and which metal is the anode?', ans: E.toFixed(3) + ' V, ' + an[3] + ' anode',
    sol: 'The higher E°<sub>red</sub> is reduced (cathode, ' + cat[3] + '). E° = E°<sub>cat</sub> − E°<sub>an</sub>. Never multiply E° by coefficients.'},
    mct(r, E.toFixed(3) + ' V, ' + an[3] + ' anode', [E.toFixed(3) + ' V, ' + cat[3] + ' anode', (cat[1] + an[1]).toFixed(3) + ' V, ' + an[3] + ' anode', (cat[1] * an[2] - an[1] * cat[2]).toFixed(3) + ' V, ' + an[3] + ' anode']));
}},
{id: 'm6nernst', m: 6, type: 'la', title: 'Nernst equation, ΔG and K', marks: 8, g: function (r) {
  var cu = num(r, 0.001, 2, 3), zn = num(r, 0.001, 2, 3), E0 = 1.100, E = E0 - 0.0592 / 2 * Math.log10(zn / cu);
  var dG0 = -2 * F * E0, K = Math.pow(10, 2 * E0 / 0.0592);
  return {q: 'The cell Zn(s) | Zn²⁺(' + zn + ' M) || Cu²⁺(' + cu + ' M) | Cu(s) runs at 25 °C (E°: Cu²⁺/Cu +0.337 V, Zn²⁺/Zn −0.763 V). (a) Find E°<sub>cell</sub>, ΔG° and K. (b) Find E<sub>cell</sub> at these concentrations. (c) How does E change as the cell discharges?',
    ans: '(a) 1.100 V, ' + sf(dG0) + ' J/mol, K = ' + sf(K) + ' · (b) ' + E.toFixed(3) + ' V',
    sol: 'ΔG° = −nFE° with n = 2. log K = nE°/0.0592. E = E° − (0.0592/2)log([Zn²⁺]/[Cu²⁺]). (c) Q grows as Zn²⁺ forms and Cu²⁺ is used, so E falls toward 0.'};
}},
{id: 'm6redox', m: 6, type: 'mc', title: 'Oxidation numbers & agents', marks: 2, g: function (r) {
  var c = one(r, [['Cr in Cr₂O₇²⁻', '+6'], ['Mn in MnO₄⁻', '+7'], ['S in SO₄²⁻', '+6'], ['N in NO₃⁻', '+5'], ['N in NH₄⁺', '−3'], ['O in H₂O₂', '−1'], ['C in CO₃²⁻', '+4'], ['Cl in ClO₃⁻', '+5'], ['H in NaH', '−1']]);
  var opts = ['+6', '+7', '+5', '−3', '−1', '+4', '+3', '−2'].filter(function (s) { return s !== c[1]; });
  return X({q: 'What is the oxidation number of ' + c[0] + '?', ans: c[1], sol: 'O is −2 (−1 in peroxides), H +1 (−1 with metals); the sum equals the charge.'},
    mct(r, c[1], shuffle(r, opts).slice(0, 3)));
}},
{id: 'm6elec', m: 6, type: 'sa', title: 'Charge, work and battery', marks: 4, g: function (r) {
  var m = num(r, 5, 80, 1), E = 1.10, n = m / 63.55, W = 2 * F * E * n;
  return {q: 'A Daniell cell (Zn | Zn²⁺ || Cu²⁺ | Cu, E° = 1.10 V) deposits ' + m + ' g of copper. How much charge flowed and what is the maximum electrical work available?',
    ans: 'q = ' + sf(2 * F * n) + ' C; W<sub>max</sub> = ' + sf(W) + ' J', sol: 'n<sub>Cu</sub> = ' + sf(n) + ' mol; 2 e⁻ per Cu; q = 2Fn; W = qE = −ΔG.'};
}}
];

/* ---------------- Harder problems ---------------- */
var hard = [
{id: 'h1bimetal', m: 1, title: 'Gap that closes on heating', g: function (r) {
  var L1 = num(r, 1, 3, 2), L2 = num(r, 1, 3, 2), gap = num(r, 0.2, 1.5, 2), dT = gap / 1000 / (12e-6 * L1 + 24e-6 * L2);
  return {q: 'A steel rod (α = 12 × 10⁻⁶ K⁻¹) of length ' + L1 + ' m and an aluminum rod (α = 24 × 10⁻⁶ K⁻¹) of length ' + L2 + ' m are fixed at their outer ends and point at each other across a ' + gap + ' mm gap. By how much must the temperature rise for the gap to close? What happens to the stress if it rises another 10 °C? (Y: steel 200 GPa, Al 70 GPa; assume equal cross-sections.)',
    ans: 'ΔT = ' + sf(dT) + ' K; afterwards both rods are in compression with equal force',
    sol: 'Gap closes when α₁L₁ΔT + α₂L₂ΔT = gap. After contact, free expansion (α₁L₁ + α₂L₂)(10) must be cancelled by compression: F(L₁/Y₁A + L₂/Y₂A) = (α₁L₁ + α₂L₂)(10); the force is the same in both rods (Newton’s third law) but the stresses equal F/A only if areas match.'};
}},
{id: 'h1radbal', m: 1, title: 'Radiative equilibrium temperature', g: function (r) {
  var I = int(r, 500, 1100), e = num(r, 0.6, 0.95, 2), T = Math.pow(I / (e * SIG), 0.25);
  return {q: 'A flat plate absorbs ' + I + ' W/m² of sunlight on its front face and radiates from that face only (ε = ' + e + '); ignore conduction, convection and the surroundings’ radiation. What is its equilibrium temperature? How does the answer change if it radiates from both faces?',
    ans: sf(T) + ' K; both faces: ' + sf(T / Math.pow(2, 0.25)) + ' K',
    sol: 'Energy in = out: I = εσT⁴. Two faces doubles the emitting area, so T drops by 2<sup>¼</sup>.'};
}},
{id: 'h1mix', m: 1, title: 'Not all the ice melts', g: function (r) {
  var mi = num(r, 0.3, 1, 2), mw = num(r, 0.2, 0.6, 2), Tw = int(r, 15, 40), Ti = -int(r, 5, 20);
  var avail = mw * 4186 * Tw, warm = mi * 2100 * -Ti, melt = (avail - warm) / 334000;
  var txt = melt <= 0 ? 'No ice melts; some water may freeze.' : melt >= mi ? 'All ice melts.' : sf(melt) + ' kg of ice melts; the final temperature is 0 °C.';
  return {q: mi + ' kg of ice at ' + Ti + ' °C is added to ' + mw + ' kg of water at ' + Tw + ' °C in an insulated cup. What is the final state? (c<sub>ice</sub> 2100, c<sub>w</sub> 4186 J/kg·K, L<sub>f</sub> 334 kJ/kg)',
    ans: txt, sol: 'Check budgets first: cooling the water to 0 °C releases ' + sf(avail) + ' J; warming the ice to 0 °C needs ' + sf(warm) + ' J. The leftover melts ice: m = (' + sf(avail) + ' − ' + sf(warm) + ')/334 000. Assuming a final T above 0 °C here gives a nonsense answer.'};
}},
{id: 'h2tire', m: 2, title: 'Gauge vs absolute pressure', g: function (r) {
  var Pg = int(r, 180, 250), T1 = int(r, -10, 10), T2 = int(r, 30, 55), Pa1 = Pg + 101.3, Pa2 = Pa1 * (T2 + 273.15) / (T1 + 273.15);
  return {q: 'A tire is filled to ' + Pg + ' kPa gauge at ' + T1 + ' °C. After driving, the air inside is ' + T2 + ' °C (volume constant). What does the gauge read? What would you get (wrongly) using gauge pressures and °C?',
    ans: sf(Pa2 - 101.3) + ' kPa gauge', sol: 'Gas laws need absolute P and T: P₂ = (' + Pg + ' + 101.3)(' + (T2 + 273.15) + '/' + (T1 + 273.15) + ') = ' + sf(Pa2) + ' kPa abs. Using gauge P with K gives ' + sf(Pg * (T2 + 273.15) / (T1 + 273.15)) + ' kPa; using °C is meaningless.'};
}},
{id: 'h2humid', m: 2, title: 'Dew point by compression', g: function (r) {
  var RH = int(r, 30, 70), Pv = 3.17;
  return {q: 'Air at 25 °C (vapor pressure of water 3.17 kPa) has a relative humidity of ' + RH + ' %. It is compressed isothermally. By what factor must the total pressure increase before water starts condensing?',
    ans: sf(100 / RH) + '×', sol: 'P(H₂O) = ' + RH + ' % × 3.17 = ' + sf(Pv * RH / 100) + ' kPa. Compression raises every partial pressure by the same factor; condensation begins when P(H₂O) reaches 3.17 kPa: factor 100/' + RH + '.'};
}},
{id: 'h3polytrope', m: 3, title: 'Two paths, same end states', g: function (r) {
  var n = num(r, 0.5, 2, 2), T1 = int(r, 300, 400), P1 = int(r, 150, 300), r2 = one(r, [2, 3]);
  var V1 = n * R * T1 / (P1 * 1000), Wiso = n * R * T1 * Math.log(r2), Wb = P1 * 1000 / r2 * (r2 - 1) * V1;
  return {q: n + ' mol of a monatomic ideal gas at ' + T1 + ' K and ' + P1 + ' kPa expands to ' + r2 + ' times its volume at the same temperature. Path A: isothermal. Path B: pressure is first dropped at constant volume to the final pressure, then the gas expands at that constant pressure. Find W and Q for each path, and ΔU and ΔS (same for both).',
    ans: 'A: W = Q = ' + sf(Wiso) + ' J · B: W = Q = ' + sf(Wb) + ' J · ΔU = 0, ΔS = ' + sf(n * R * Math.log(r2)) + ' J/K',
    sol: 'Both end at T₁ so ΔU = 0 and Q = W on each path. B: W = P₂(V₂ − V₁) with P₂ = P₁/' + r2 + '. Entropy is a state function: ΔS = nR ln(V₂/V₁) regardless of path, even though Q/T differs.'};
}},
{id: 'h3freeexp', m: 3, title: 'Free expansion', g: function (r) {
  var n = num(r, 0.5, 3, 2), f = one(r, [2, 3, 4, 5]);
  return {q: n + ' mol of an ideal gas in an insulated rigid box is released into a vacuum, filling ' + f + ' times its original volume. Find Q, W, ΔU, ΔT and ΔS of the gas. Is ΔS = Q/T here?',
    ans: 'Q = W = ΔU = ΔT = 0, ΔS = ' + sf(n * R * Math.log(f)) + ' J/K; no', sol: 'Nothing pushes back, so W = 0; insulated, Q = 0. ΔS is computed along a reversible path between the same states (isothermal): nR ln ' + f + '. Q/T = 0 does not apply because the process is irreversible.'};
}},
{id: 'h3cop', m: 3, title: 'Heat pump vs electric heater', g: function (r) {
  var b = num(r, 2.5, 4.5, 1), Q = int(r, 5, 20);
  return {q: 'A house needs ' + Q + ' kW of heat. Compare the electric power of a resistance heater and a heat pump that moves heat from outside with a heating coefficient of performance β′ = ' + b + '. How much heat does the heat pump take from the outdoors?',
    ans: 'Heater ' + Q + ' kW; heat pump ' + sf(Q / b) + ' kW; from outdoors ' + sf(Q - Q / b) + ' kW', sol: 'β′ = Q<sub>H</sub>/W. Q<sub>C</sub> = Q<sub>H</sub> − W. A heater is “β′ = 1”.'};
}},
{id: 'h4thermite', m: 4, title: 'Adiabatic flame temperature', g: function (r) {
  var c = num(r, 0.7, 1.0, 2);
  var dH = 852, m = 101.96 + 2 * 55.85, T = 25 + dH * 1000 / (m * c);
  return {q: 'The heat of the thermite reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe (ΔH = −852 kJ) all stays in the products (combined c = ' + c + ' J/g·K, ignore phase changes). Starting at 25 °C with stoichiometric amounts, what temperature do the products reach? Why is the real temperature lower?',
    ans: sf(T, 4) + ' °C', sol: 'Product mass for 1 mol of reaction = ' + sf(m, 4) + ' g. ΔT = 852 000/(' + sf(m, 4) + ' × ' + c + '). Real: melting/vaporizing the iron and alumina absorbs latent heat, and heat is lost.'};
}},
{id: 'h4bomb', m: 4, title: 'ΔU vs ΔH for a reaction with gases', g: function (r) {
  var f = one(r, [['CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)', -890.4, -2], ['C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l)', -2220, -3], ['2H₂(g) + O₂(g) → 2H₂O(l)', -571.7, -3]]);
  var dU = f[1] - f[2] * R * 298.15 / 1000;
  return {q: 'For ' + f[0] + ', ΔH° = ' + f[1] + ' kJ at 25 °C. What is ΔU? Which would a bomb (constant-volume) calorimeter measure?',
    ans: 'ΔU = ' + sf(dU, 4) + ' kJ; the bomb calorimeter measures ΔU', sol: 'ΔH = ΔU + Δ(PV) = ΔU + Δn<sub>gas</sub>RT, Δn = ' + f[2] + '. ΔU = ΔH − ΔnRT.'};
}},
{id: 'h5halflife2', m: 5, title: 'Second-order half-lives', g: function (r) {
  var k = num(r, 0.01, 0.5, 3), A0 = num(r, 0.1, 1, 2), t1 = 1 / (k * A0);
  return {q: 'A second-order reaction (rate = k[A]², k = ' + k + ' M⁻¹s⁻¹) starts at [A]₀ = ' + A0 + ' M. How long are the first, second and third half-lives? Why are they not equal?',
    ans: sf(t1) + ' s, ' + sf(2 * t1) + ' s, ' + sf(4 * t1) + ' s', sol: 't<sub>½</sub> = 1/(k[A]₀) and [A]₀ halves each time, so each half-life doubles. Only first-order half-lives are constant.'};
}},
{id: 'h5mechanism', m: 5, title: 'Mechanism with a pre-equilibrium', g: function (r) {
  return {q: 'Proposed mechanism for 2NO + O₂ → 2NO₂: (1) NO + NO ⇌ N₂O₂ (fast, K₁); (2) N₂O₂ + O₂ → 2NO₂ (slow, k₂). Derive the rate law. If instead step 1 were slow, what would the rate law be, and what experiment distinguishes them?',
    ans: 'rate = k₂K₁[NO]²[O₂]; if step 1 slow: rate = k₁[NO]²; vary [O₂]', sol: 'Slow step: rate = k₂[N₂O₂][O₂]; replace the intermediate with K₁[NO]². Doubling [O₂] doubles the rate only in the first mechanism.'};
}},
{id: 'h5kpvol', m: 5, title: 'Dilution of a gas equilibrium', g: function (r) {
  var K = 4.61e-3, n1 = num(r, 0.5, 1.2, 3), n2 = num(r, 0.03, 0.1, 3), V1 = num(r, 0.5, 1, 2), f = one(r, [2, 4, 5]), V = V1 * f;
  var lo = -n2 / 2 + 1e-12, hi = n1, fx = function (x) { return (n2 + 2 * x) * (n2 + 2 * x) / V - K * (n1 - x); };
  for (var i = 0; i < 200; i++) { var mid = (lo + hi) / 2; if (fx(lo) * fx(mid) <= 0) hi = mid; else lo = mid; }
  var x = lo, a = n1 - x, b = n2 + 2 * x;
  return {q: 'An N₂O₄/NO₂ mixture (' + n1 + ' mol N₂O₄, ' + n2 + ' mol NO₂) in ' + V1 + ' L is expanded to ' + sf(V, 3) + ' L at 25 °C (K<sub>c</sub> = 4.61 × 10⁻³ for N₂O₄ ⇌ 2NO₂). Find the new amounts and mole fractions. Which way did it shift and why?',
    ans: 'N₂O₄ ' + sf(a) + ' mol, NO₂ ' + sf(b) + ' mol; χ(NO₂) = ' + sf(b / (a + b)), sol: 'Q at the new volume vs K decides the direction; more volume favours more gas moles (NO₂). Solve (n₂ + 2x)²/V = K(n₁ − x) numerically or by quadratic.'};
}},
{id: 'h5tinybuffer', m: 5, title: 'When Henderson–Hasselbalch fails', g: function (r) {
  var Cb = num(r, 0.05, 0.2, 3), s = num(r, 1, 9, 1) * 1e-6, Kb = 1.8e-5;
  var x = (-(s + Kb) + Math.sqrt((s + Kb) * (s + Kb) + 4 * Kb * Cb)) / 2, pH = 14 + Math.log10(x), hh = 14 - (-Math.log10(Kb) + Math.log10(s / Cb));
  return {q: 'A solution is ' + Cb + ' M NH₃ and only ' + sf(s) + ' M NH₄Cl (K<sub>b</sub> = 1.8 × 10⁻⁵). Find the pH properly and compare it with the Henderson–Hasselbalch value.',
    ans: 'pH = ' + pH.toFixed(2) + ' (H–H would give ' + hh.toFixed(2) + ')', sol: 'H–H assumes x ≪ [NH₄⁺], false here. ICE: x(x + s)/(C<sub>b</sub> − x) = K<sub>b</sub> → x = ' + sf(x) + ' M OH⁻.'};
}},
{id: 'h5polyprotic', m: 5, title: 'Diprotic acid species', g: function (r) {
  var C = num(r, 0.05, 0.5, 2), K1 = 4.3e-7, K2 = 5.6e-11, x = (-K1 + Math.sqrt(K1 * K1 + 4 * K1 * C)) / 2;
  return {q: 'For ' + C + ' M H₂CO₃ (K<sub>a1</sub> = 4.3 × 10⁻⁷, K<sub>a2</sub> = 5.6 × 10⁻¹¹), find pH, [HCO₃⁻] and [CO₃²⁻].',
    ans: 'pH ' + (-Math.log10(x)).toFixed(2) + ', [HCO₃⁻] = ' + sf(x) + ' M, [CO₃²⁻] = 5.6 × 10⁻¹¹ M', sol: 'First step sets [H⁺] ≈ [HCO₃⁻]; then K<sub>a2</sub> = [H⁺][CO₃²⁻]/[HCO₃⁻] → [CO₃²⁻] ≈ K<sub>a2</sub>, independent of concentration.'};
}},
{id: 'h6Tdep', m: 6, title: 'K at another temperature', g: function (r) {
  var T = int(r, 500, 1200), dH = 180.74e3, dS = 24.74, dG = dH - T * dS, K = Math.exp(-dG / (R * T)), x = Math.sqrt(K) / (2 + Math.sqrt(K));
  return {q: 'For N₂(g) + O₂(g) ⇌ 2NO(g), ΔH° = 180.74 kJ and ΔS° = 24.74 J/K (assume constant). Find ΔG° and K at ' + T + ' K. Starting from air-like equal amounts of N₂ and O₂, roughly what fraction is converted to NO?',
    ans: 'ΔG° = ' + sf(dG / 1000) + ' kJ, K = ' + sf(K) + ', ≈ ' + sf(100 * x) + ' % converted', sol: 'Appendix ΔG°<sub>f</sub> only works at 298 K; use ΔH° − TΔS°. With 1 mol each: (2y)²/(1 − y)² = K.'};
}},
{id: 'h6conc', m: 6, title: 'Concentration cell & Ksp-style reasoning', g: function (r) {
  var c1 = num(r, 0.001, 0.05, 3), c2 = num(r, 0.5, 2, 2), E = 0.0592 / 2 * Math.log10(c2 / c1);
  return {q: 'Two Zn electrodes dip into ' + c1 + ' M and ' + c2 + ' M Zn²⁺. What is the cell voltage at 25 °C, which side is the anode, and what is ΔG per mole of Zn transferred?',
    ans: 'E = ' + E.toFixed(4) + ' V; dilute side is the anode; ΔG = ' + sf(-2 * F * E) + ' J/mol', sol: 'E° = 0. The dilute side oxidizes Zn to raise its [Zn²⁺]. E = −(0.0592/2) log(c<sub>dil</sub>/c<sub>conc</sub>); ΔG = −nFE.'};
}},
{id: 'h6battery', m: 6, title: 'Battery energy budget', g: function (r) {
  var Ah = int(r, 40, 100), V = 12.2, E = Ah * 3600 * V, mPb = Ah * 3600 / (2 * F) * 207.2;
  return {q: 'A ' + Ah + ' A·h, 12.2 V lead–acid car battery (six cells, Pb + PbO₂ + 2HSO₄⁻ + 2H⁺ → 2PbSO₄ + 2H₂O) is fully discharged. How much electrical energy is delivered, and what minimum mass of Pb is consumed at the anode(s)?',
    ans: sf(E) + ' J; ' + sf(6 * mPb) + ' g Pb in total (' + sf(mPb) + ' g per cell)', sol: 'Charge = ' + Ah + ' × 3600 C flows through every cell in series. Each cell uses q/(2F) mol Pb.'};
}}
];

/* ---------------- Traps: rarely tested points and easily confused ideas ---------------- */
var traps = [
{m: 1, title: 'β ≈ 3α', q: 'A hole in a metal plate: does it get bigger or smaller when heated?', a: 'Bigger: everything scales up, including holes. Volume expansion β ≈ 3α for isotropic solids.'},
{m: 1, title: 'Thermal stress ignores length', q: 'Does a longer clamped rod develop a larger thermal stress?', a: 'No: σ = −YαΔT is independent of length and area (the force depends on area).'},
{m: 1, title: 'Specific vs molar heat capacity', q: 'Is c in J/kg·K or J/mol·K?', a: 'Check the units: Q = mcΔT (per mass) vs Q = nCΔT (per mole). ΔT in K and °C are equal; T itself is not.'},
{m: 1, title: 'Series vs parallel resistances', q: 'Two walls side by side (a window in a wall) — series or parallel?', a: 'Parallel: same ΔT across each, heat flows add. Layers one after another are series: same heat flow.'},
{m: 1, title: 'Radiation needs Kelvin and T⁴ − T⁴', q: 'Can you use (T − T<sub>s</sub>)⁴?', a: 'No: σAe(T⁴ − T<sub>s</sub>⁴), each in kelvin.'},
{m: 2, title: 'Gauge vs absolute', q: 'Tire gauge reads 220 kPa. What goes in PV = nRT?', a: '220 + 101.3 = 321.3 kPa (absolute).'},
{m: 2, title: 'Partial volume vs partial pressure', q: 'Is V<sub>A</sub> = n<sub>A</sub>RT/P<sub>tot</sub> the same as P<sub>A</sub> = n<sub>A</sub>RT/V?', a: 'Both equal χ<sub>A</sub> times the total, but they are different quantities (Amagat vs Dalton).'},
{m: 2, title: 'KMT speeds use kg/mol', q: 'Why does v<sub>rms</sub> come out 31.6× too small?', a: 'M must be in kg/mol (√1000 = 31.6). Ordering: v<sub>mp</sub> &lt; v<sub>avg</sub> &lt; v<sub>rms</sub>.'},
{m: 2, title: 'z &lt; 1 vs z &gt; 1', q: 'What does z &lt; 1 mean physically?', a: 'Attractive forces dominate (gas is more compressible). z &gt; 1: molecular volume dominates (high P).'},
{m: 3, title: 'Two sign conventions', q: 'Chemistry texts write ΔU = q + w. Is this course different?', a: 'Yes: ΔU = Q − W, W done BY the system. Compression → W &lt; 0.'},
{m: 3, title: 'ΔU = nC<sub>v</sub>ΔT always', q: 'For an isobaric process, is ΔU = nC<sub>p</sub>ΔT?', a: 'No. ΔU = nC<sub>v</sub>ΔT for any ideal-gas process; Q<sub>p</sub> = nC<sub>p</sub>ΔT.'},
{m: 3, title: 'Q<sub>H</sub> is a sum', q: 'In a 4-step cycle, which steps make up Q<sub>H</sub>?', a: 'Every step with Q &gt; 0, added together. Using only the largest one overestimates η.'},
{m: 3, title: 'Reversible ≠ ΔS<sub>sys</sub> = 0', q: 'For a reversible process, is the system’s ΔS zero?', a: 'Only ΔS<sub>universe</sub> = 0. Reversible isothermal expansion has ΔS<sub>sys</sub> = nR ln(V₂/V₁) &gt; 0.'},
{m: 3, title: 'Refrigerator COP can exceed 1', q: 'Is β = 3 a violation?', a: 'No. β = Q<sub>C</sub>/W can be &gt; 1; only an engine efficiency must be &lt; 1. Heat pump β′ = β + 1.'},
{m: 4, title: 'Per mole of what?', q: 'ΔH = −890 kJ for CH₄ + 2O₂ → CO₂ + 2H₂O: per mole of O₂?', a: 'Per mole of reaction as written: −445 kJ per mol O₂, −890 per mol CH₄.'},
{m: 4, title: 'Elements in standard state', q: 'Is ΔH°<sub>f</sub> of O₃(g) or C(diamond) zero?', a: 'No: only the standard state (O₂(g), C(graphite)). Their S° is not zero either.'},
{m: 4, title: 'Calorimeter sign flip', q: 'Solution warms: is the reaction endothermic?', a: 'No — exothermic. q<sub>rxn</sub> = −m c ΔT of the solution.'},
{m: 4, title: 'H₂O(l) vs H₂O(g)', q: 'Combustion with “water vapour” products?', a: 'Use −241.82 for H₂O(g), −285.83 for H₂O(l); the difference is vaporization.'},
{m: 5, title: 'Orders are experimental', q: 'For 2NO + O₂ → 2NO₂, is the rate law automatically k[NO]²[O₂]?', a: 'Only if that step is elementary; otherwise get the orders from data.'},
{m: 5, title: 'Catalysts and K', q: 'Does a catalyst increase the equilibrium yield?', a: 'No. It lowers E<sub>a</sub> for both directions equally, so it only reaches equilibrium faster.'},
{m: 5, title: 'Solids in K and Q', q: 'Does adding more C(s) shift C(s) + CO₂ ⇌ 2CO?', a: 'No: pure solids and liquids are not in K or Q.'},
{m: 5, title: 'Inert gas at constant V', q: 'Adding argon to a fixed-volume gas equilibrium?', a: 'No shift: partial pressures of reacting gases are unchanged. At constant total P (volume grows) it would shift to more moles.'},
{m: 5, title: '(NH₄)₂SO₄ gives 2 NH₄⁺', q: 'A 0.0307 mol sample of (NH₄)₂SO₄ in a buffer: moles of acid?', a: '0.0613 mol NH₄⁺. Watch the subscripts of the salt (also Ba(OH)₂ → 2OH⁻).'},
{m: 5, title: 'Neutral pH ≠ 7 when hot', q: 'At 80 °C pure water has pH 6.3. Acidic?', a: 'No, neutral: [H⁺] = [OH⁻]. K<sub>w</sub> grows with T.'},
{m: 5, title: 'Neutralize first, then H–H', q: 'You add HCl to a buffer. Do you plug initial concentrations into H–H?', a: 'No: react the strong acid with the base in moles first, then use the new mole ratio.'},
{m: 6, title: 'ΔG > 0 is not impossible', q: 'ΔG = +20 kJ: can it happen?', a: 'Not spontaneously, but it can be driven (electrolysis, coupling). The reverse is spontaneous.'},
{m: 6, title: 'ΔG° vs ΔG', q: 'ΔG° &gt; 0 so the reaction never goes forward?', a: 'ΔG = ΔG° + RT ln Q; with tiny Q it can be negative (A6 Q8, Lecture 20 Ex 3).'},
{m: 6, title: 'E° does not scale', q: 'Doubling a half-reaction doubles E°?', a: 'No: E° is intensive. ΔG° = −nFE° does scale through n.'},
{m: 6, title: 'Electrode size', q: 'Bigger anode → bigger voltage?', a: 'No: solids are not in Q. Bigger electrodes give more current/capacity, not more voltage.'},
{m: 6, title: 'Units in ΔG = ΔH − TΔS', q: 'ΔH = −92 kJ, ΔS = −199 J/K — plug in directly?', a: 'Convert: ΔG = −92 000 − T(−199) J. Mixing kJ and J is the most common error.'}
];

window.GEN182 = {mock: mock, hard: hard, traps: traps};
})();

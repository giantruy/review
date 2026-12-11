/* Formula sheet (typed from the course formula sheet, Modules 1–6) + common data */
window.C182.formula = String.raw`
<div class="formula">
<h3>Constants and conversions</h3>
<ul><li>\(R = 8.314\ \mathrm{J/mol\,K} = 8.314\ \mathrm{m^3Pa/mol\,K} = 0.08314\ \mathrm{bar\,L/mol\,K}\) (also 0.08206 L·atm/mol·K)</li>
<li>\(g = 9.81\ \mathrm{m/s^2}\), \(k_B = 1.38\times10^{-23}\ \mathrm{J/K}\), \(N_A = 6.022\times10^{23}\ \mathrm{mol^{-1}}\)</li>
<li>\(\sigma = 5.67\times10^{-8}\ \mathrm{W/m^2K^4}\), \(F = 96\,485\ \mathrm{C/mol}\)</li>
<li>1 bar = 100 kPa; 1 atm = 101.325 kPa = 760 mmHg; 1 m³ = 1000 L; 1 V = 1 J/C</li></ul>

<h3>Module 1 – Heat</h3>
<ul><li>\(T[\mathrm K] = T[^\circ\mathrm C] + 273.15\); \(T[^\circ\mathrm C] = \tfrac59(T[^\circ\mathrm F] - 32)\)</li>
<li>\(\Delta L = \alpha L_0\Delta T\), \(\Delta V = \beta V_0\Delta T\) (\(\beta \approx 3\alpha\))</li>
<li>Thermal stress \(F/A = -Y\alpha\Delta T\); \(\varepsilon = \Delta L/L_0\); stress/strain = Y</li>
<li>\(Q = mc\Delta T = nC\Delta T\); phase change \(Q = \pm mL\)</li>
<li>Conduction \(\dot Q = kA\Delta T/L = \Delta T/R\), \(R = L/kA\); series \(R = \sum R_i\); parallel \(1/R = \sum 1/R_i\)</li>
<li>Radiation \(\dot Q = \sigma Ae T^4\); net \(\dot Q = \sigma Ae(T^4 - T_{surr}^4)\)</li></ul>

<h3>Module 2 – Gases</h3>
<ul><li>\(P = F/A\), \(P = P_0 + \rho gh\), \(P_{abs} = P_{atm} + P_{gauge}\)</li>
<li>\(PV = nRT = mR_{sp}T = Nk_BT\), \(R_{sp} = R/M\)</li>
<li>Dalton: \(P_{tot} = \sum P_i\), \(P_A = n_ART/V\); Amagat: \(V_A = n_ART/P\); \(\chi_A = n_A/n_{tot} = P_A/P_{tot}\)</li>
<li>\(RH = P_{\mathrm{H_2O}}/P_{vap}\times100\)</li>
<li>\(z = PV/nRT\); van der Waals \((P + an^2/V^2)(V - nb) = nRT\)</li>
<li>\(v_{mp} = \sqrt{2RT/M}\), \(v_{avg} = \sqrt{8RT/\pi M}\), \(v_{rms} = \sqrt{3RT/M}\) (M in kg/mol); \(KE_{avg} = \tfrac32nRT\); \(C_v = \tfrac d2R\) (d = 3 mono, 5 di)</li></ul>

<h3>Module 3 – Thermodynamics</h3>
<ul><li>\(\Delta U = Q - W\) (W by the system)</li>
<li>\(W = \int P\,dV\); isochoric 0; isobaric \(P\Delta V\); isothermal \(nRT\ln(V_2/V_1)\)</li>
<li>Adiabatic: \(W = \tfrac{C_v}{R}(P_1V_1 - P_2V_2) = \tfrac{1}{\gamma-1}(P_1V_1 - P_2V_2)\); \(PV^\gamma\), \(TV^{\gamma-1}\) constant</li>
<li>\(\Delta U = nC_v\Delta T\); \(\gamma = C_p/C_v\); \(C_p = C_v + R\)</li>
<li>\(\Delta S = Q/T\) (isothermal); \(\Delta S_{univ} = \Delta S_{sys} + \Delta S_{surr}\)</li>
<li>\(r = V_{max}/V_{min}\); \(\eta = W_{net}/Q_H\); \(\beta = Q_C/W\); \(\beta' = Q_H/W\)</li></ul>

<h3>Module 4 – Thermochemistry</h3>
<ul><li>\(H = U + PV\); \(\Delta H = H_{prod} - H_{react}\) (= \(Q_p\))</li>
<li>\(\Delta H^\circ_{rxn} = \sum n\Delta H^\circ_f(\text{prod}) - \sum m\Delta H^\circ_f(\text{react})\)</li></ul>

<h3>Module 5 – Kinetics and equilibrium</h3>
<ul><li>Rate \(= -\tfrac1a\tfrac{\Delta[A]}{\Delta t} = \tfrac1c\tfrac{\Delta[C]}{\Delta t}\); rate \(= k[A]^m[B]^n\)</li>
<li>0th \([A] = [A]_0 - kt\), \(t_{1/2} = [A]_0/2k\) · 1st \(\ln[A] = \ln[A]_0 - kt\), \(t_{1/2} = 0.693/k\) · 2nd \(1/[A] = 1/[A]_0 + kt\), \(t_{1/2} = 1/(k[A]_0)\)</li>
<li>\(k = Ae^{-E_a/RT}\)</li>
<li>\(K_c = k_f/k_r = [D]^d[E]^e/[A]^a[B]^b\); \(K_p\) with partial pressures; \(K_p = K_c(RT)^{\Delta n}\); Q same form</li>
<li>\(K_w = [\ce{H+}][\ce{OH-}] = 1.0\times10^{-14}\); pH = −log[H⁺]; pH + pOH = 14</li>
<li>\(K_a = [\ce{H+}][\ce{A-}]/[\ce{HA}]\); % ionization = [H⁺]<sub>eq</sub>/[HA]<sub>0</sub>; \(K_b = [\ce{BH+}][\ce{OH-}]/[\ce{B}]\); \(K_aK_b = K_w\)</li>
<li>\(\mathrm{pH} = \mathrm pK_a + \log([\text{base}]/[\text{acid}])\)</li></ul>

<h3>Module 6 – Free energy and electrochemistry</h3>
<ul><li>\(\Delta S^\circ = \sum nS^\circ(\text{prod}) - \sum mS^\circ(\text{react})\)</li>
<li>\(G = H - TS\); \(\Delta G = \Delta H - T\Delta S\); \(\Delta G^\circ = -RT\ln K\); \(\Delta G = \Delta G^\circ + RT\ln Q\)</li>
<li>\(\Delta G^\circ = \sum n\Delta G^\circ_f(\text{prod}) - \sum m\Delta G^\circ_f(\text{react})\)</li>
<li>\(E_{cell} = E_{red}(\text{cathode}) - E_{red}(\text{anode})\); \(\Delta G = -nFE\); \(E^\circ = \tfrac{RT}{nF}\ln K\); \(E = E^\circ - \tfrac{RT}{nF}\ln Q\)</li>
<li>Oxidation numbers: element 0; monatomic ion = charge; sum = 0 (molecule) or ion charge; group 1 +1, group 2 +2, Al +3; H usually +1; O usually −2; nonmetals usually negative.</li></ul>

<h3>Frequently used data (Appendices C, D, E)</h3>
<table><tr><th>Species</th><th>ΔH°f (kJ/mol)</th><th>ΔG°f (kJ/mol)</th><th>S° (J/mol·K)</th></tr>
<tr><td>CO₂(g)</td><td>−393.5</td><td>−394.4</td><td>213.6</td></tr>
<tr><td>H₂O(l)</td><td>−285.83</td><td>−237.13</td><td>69.91</td></tr>
<tr><td>H₂O(g)</td><td>−241.82</td><td>−228.57</td><td>188.83</td></tr>
<tr><td>CH₄(g)</td><td>−74.8</td><td>−50.8</td><td>186.3</td></tr>
<tr><td>C₂H₆(g)</td><td>−84.68</td><td>−32.89</td><td>229.5</td></tr>
<tr><td>C₃H₈(g)</td><td>−103.85</td><td>−23.47</td><td>269.9</td></tr>
<tr><td>CH₃OH(l)</td><td>−238.6</td><td>−166.23</td><td>126.8</td></tr>
<tr><td>C₂H₅OH(l)</td><td>−277.7</td><td>−174.76</td><td>160.7</td></tr>
<tr><td>NH₃(g)</td><td>−46.19</td><td>−16.66</td><td>192.5</td></tr>
<tr><td>NO(g)</td><td>90.37</td><td>86.71</td><td>210.62</td></tr>
<tr><td>SO₂(g) / SO₃(g)</td><td>−296.9 / −395.2</td><td>−300.4 / −370.4</td><td>248.5 / 256.2</td></tr>
<tr><td>CO(g)</td><td>−110.5</td><td>−137.2</td><td>197.9</td></tr>
<tr><td>O₂, N₂, H₂ (g)</td><td>0</td><td>0</td><td>205.0, 191.5, 130.58</td></tr></table>
<p>K<sub>a</sub>: acetic 1.8 × 10⁻⁵, formic 1.8 × 10⁻⁴, benzoic 6.3 × 10⁻⁵, propionic 1.3 × 10⁻⁵, HF 6.8 × 10⁻⁴, HClO 3.0 × 10⁻⁸ · K<sub>b</sub>: NH₃ 1.8 × 10⁻⁵, aniline 4.3 × 10⁻¹⁰</p>
<p>E°<sub>red</sub> (V): Ag⁺/Ag +0.799 · Cu²⁺/Cu +0.337 · 2H⁺/H₂ 0 · Pb²⁺/Pb −0.126 · Sn²⁺/Sn −0.136 · Ni²⁺/Ni −0.28 · Co²⁺/Co −0.277 · Cd²⁺/Cd −0.403 · Fe²⁺/Fe −0.440 · Zn²⁺/Zn −0.763 · Al³⁺/Al −1.66</p>
</div>`;

/* Module 6: Gibbs free energy and electrochemistry (Lectures 20–22) */
U({n: 6, id: 'm6', title: 'Free Energy & Electrochemistry', lec: 'Lectures 20–22', topics: [

{id: '6.1', title: 'Entropy of reactions and spontaneity', lec: 'Lecture 20', sl: 'L20:1-12',
 book: 'CHEM ch. 19: 49, 51, 55',
 notes: R`
<ul><li>Entropy is a state function; it is not conserved: \(\Delta S_{univ} > 0\) for real (irreversible) processes, = 0 for reversible ones, &lt; 0 impossible.</li>
<li>Entropy rises with: solid → liquid → gas, more moles of gas, higher T, larger volume, more complex molecules.</li>
<li>Third law: S = 0 for a perfect crystal at 0 K, so absolute S° values are tabulated (Appendix C, J/mol·K; elements are <b>not</b> zero).</li></ul>
<div class="eq">\(\Delta S^\circ_{rxn} = \sum nS^\circ(\text{products}) - \sum mS^\circ(\text{reactants})\qquad \Delta S_{surr} = -\Delta H_{sys}/T\)</div>
<div class="warn"><b>Common mistakes:</b> S° in J/mol·K but ΔH° in kJ: convert before combining; setting S° of elements to zero.</div>`,
 qs: [
  {id: 'l20ic1', kind: 'ic', src: 'Lecture 20, iClicker 1', diff: 1,
   q: R`Which statements concerning entropy are true? A. Entropy is a state function. B. Just like energy and mass, entropy is conserved. C. The entropy change of a process can be negative. D. For an irreversible process, the entropy change of the universe is greater than zero.`,
   ans: 'A, C and D', sol: R`Entropy is generated in real processes, so it is not conserved; a system's entropy can still decrease.`},
  {id: 'g61a', kind: 'gen', src: 'New practice', diff: 1,
   q: R`Predict the sign of ΔS for: (a) \(\ce{2SO2(g) + O2(g) -> 2SO3(g)}\); (b) \(\ce{CaCO3(s) -> CaO(s) + CO2(g)}\); (c) \(\ce{H2O(l) -> H2O(s)}\); (d) dissolving NaCl in water.`,
   ans: '(a) − · (b) + · (c) − · (d) +',
   sol: R`(a) 3 → 2 mol gas. (b) gas formed. (c) freezing orders the molecules. (d) ions dispersed in solution.`},
  {id: 'g61b', kind: 'gen', src: 'New practice', diff: 2,
   q: R`Use Appendix C to find ΔS° for \(\ce{2SO2(g) + O2(g) -> 2SO3(g)}\) (S°: SO₂ 248.5, O₂ 205.0, SO₃ 256.2 J/mol·K). With ΔH° = −196.6 kJ, find ΔS<sub>surr</sub> and ΔS<sub>univ</sub> at 298 K. Is it spontaneous?`,
   ans: 'ΔS° = −189.6 J/K; ΔS<sub>surr</sub> = +659.4 J/K; ΔS<sub>univ</sub> = +470 J/K → spontaneous',
   sol: R`\(2(256.2) - 2(248.5) - 205.0 = -189.6\). \(\Delta S_{surr} = 196\,600/298.15 = 659.4\ \mathrm{J/K}\). Sum ≈ +470 J/K &gt; 0.`}
 ]},

{id: '6.2', title: 'Gibbs free energy, K and Q', lec: 'Lecture 20', sl: 'L20:13-30',
 book: 'CHEM ch. 19: 57, 63, 75, 79, 98',
 notes: R`
<div class="eq">\(\Delta G = \Delta H - T\Delta S\qquad \Delta G^\circ_{rxn} = \sum n\Delta G^\circ_f(\text{prod}) - \sum m\Delta G^\circ_f(\text{react})\)</div>
<div class="eq">\(\Delta G = \Delta G^\circ + RT\ln Q\qquad \Delta G^\circ = -RT\ln K\)</div>
<ul><li>ΔG &lt; 0 spontaneous; ΔG = 0 equilibrium; ΔG &gt; 0 non-spontaneous (the reverse is spontaneous; not "impossible").</li>
<li>Signs: ΔH &lt; 0, ΔS &gt; 0 → always spontaneous. ΔH &gt; 0, ΔS &lt; 0 → never. Same signs → depends on T; crossover \(T = \Delta H/\Delta S\) (assume both constant).</li>
<li>\(\Delta G^\circ_f\) values in Appendix C are valid only at 25 °C; at other T use ΔH° − TΔS°.</li>
<li>Use Kp (gases, atm/bar) or Kc / Ka (solutions) consistently in Q and K.</li></ul>
<div class="warn"><b>Common mistakes:</b> kJ vs J (R = 8.314 J); ΔG° (fixed at a T) vs ΔG (depends on the current mixture).</div>`,
 qs: [
  {id: 'l20ic4', kind: 'ic', src: 'Lecture 20, iClicker 4', diff: 1, q: R`If a reaction is exothermic and its entropy change is positive, which statement is true?`,
   mc: ['The reaction is spontaneous at all temperatures.', 'The reaction is non-spontaneous at all temperatures.', 'The reaction is spontaneous only at high temperatures.', 'The reaction is spontaneous only at low temperatures.'], key: 'a', ans: 'a', sol: R`ΔG = (−) − T(+) &lt; 0 always.`},
  {id: 'l20ic2', kind: 'ic', src: 'Lecture 20, iClicker 2', diff: 1,
   q: R`Which statements about Gibbs free energy are false? a. G for a process does not change as the temperature changes. b. G is a state function. c. When ΔG = 0 the reaction is at equilibrium. d. At constant T and P, ΔG can be used to determine spontaneity. e. When ΔG &gt; 0, the process is impossible according to the 2nd law.`,
   ans: 'a and e are false', sol: R`ΔG = ΔH − TΔS depends on T; ΔG &gt; 0 means non-spontaneous (it can be driven).`},
  {id: 'l20ic3', kind: 'ic', src: 'Lecture 20, iClicker 3', diff: 1,
   q: R`A constant-pressure reaction is barely spontaneous at 390 K. ΔH = 23.7 kJ. Estimate ΔS.`, ans: '60.8 J/K', sol: R`ΔG ≈ 0: ΔS = 23 700/390 = 60.8 J/K.`},
  {id: 'l20ex1', kind: 'ex', src: 'Lecture 20, Example 1', diff: 1,
   q: R`Use ΔG°<sub>f</sub> data to determine if \(\ce{C2H6(g) -> H2(g) + C2H4(g)}\) is spontaneous at 25 °C.`,
   ans: 'ΔG° = +101.0 kJ: non-spontaneous', simg: 'L20:13-15', sol: R`\(68.11 - (-32.89) = +101.0\ \mathrm{kJ}\).`},
  A('A6Q8', {diff: 2, ans: 'Forward',
   sol: R`\(\Delta G^\circ = 2(-370.4) - 2(-300.4) = -140.0\ \mathrm{kJ}\). \(Q = 0.10^2/((1.0\times10^{-4})^2(0.20)) = 5.0\times10^{6}\). \(\Delta G = -140.0 + 2.479\ln(5\times10^6) = -101.8\ \mathrm{kJ} < 0\).`}),
  {id: 'l20ex2', kind: 'ex', src: 'Lecture 20, Example 2', diff: 2,
   q: R`a. Is the reduction of magnetite by graphite, \(\ce{Fe3O4(s) + 2C(s, graphite) -> 2CO2(g) + 3Fe(s)}\), spontaneous under standard conditions? b. Estimate the temperature range for which it is spontaneous (ΔH°, ΔS° constant).`,
   ans: 'a. No (ΔG° = +225.4 kJ) · b. T &gt; ≈ 940 K', simg: 'L20:20-23',
   sol: R`ΔH° = 2(−393.5) + 1117.1 = +330.1 kJ. ΔS° = 2(213.6) + 3(27.15) − 146.4 − 2(5.69) = +350.9 J/K. ΔG° = 330.1 − 298.15(0.3509) = +225.5 kJ. T &gt; 330 100/350.9 = 941 K.`},
  {id: 'l20ex3', kind: 'ex', src: 'Lecture 20, Example 3', diff: 2,
   q: R`K<sub>a</sub> for nitrous acid (HNO₂) at 25 °C is 4.5 × 10⁻⁴. a. What is ΔG° for its dissociation? b. ΔG at equilibrium? c. ΔG when [H⁺] = 5.0 × 10⁻² M, [NO₂⁻] = 6.0 × 10⁻⁴ M and [HNO₂] = 0.20 M?`,
   ans: 'a. +19.1 kJ/mol · b. 0 · c. −2.7 kJ/mol', simg: 'L20:26-28',
   sol: R`a. \(-8.314(298.15)\ln(4.5\times10^{-4}) = +19.1\ \mathrm{kJ}\). c. Q = 1.5 × 10⁻⁴; ΔG = 19.1 + 2.479 ln(1.5e-4) = −2.7 kJ → dissociation proceeds.`},
  {id: 'ep13', kind: 'exam', src: 'Extra Practice, Q13', diff: 2,
   q: R`Use Appendix C to calculate K<sub>p</sub> and ΔG at 25 °C for \(\ce{N2H4(g) <=> N2(g) + 2H2(g)}\) with P(N₂H₄) = 0.5 atm, P(N₂) = 1.5 atm, P(H₂) = 2.5 atm.`,
   ans: 'K<sub>p</sub> ≈ 8.5 × 10²⁷; ΔG ≈ −152 kJ', simg: 'img/ep_s13.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`ΔG° = −159.4 kJ. K = e^(159 400/2479) = 8.5 × 10²⁷. Q = 1.5(2.5)²/0.5 = 18.75; ΔG = −159.4 + 2.479 ln 18.75 = −152.1 kJ.`},
  {id: 't6q7', kind: 'tut', src: 'Tutorial 6, Q7', diff: 3,
   q: R`\(\ce{CH3OH(l) + CO(g) -> CH3COOH(l)}\). (a) Calculate K at 25 °C. (b) Industrially it is run above 25 °C: does this raise or lower the equilibrium mole fraction of acetic acid? (c) Why use high T: (i) equilibrium shifts right or (ii) faster approach to equilibrium? (d) At what T is K = 1 (ΔH°, ΔS° constant)?`,
   ans: '(a) 4 × 10¹⁵ · (b) decrease · (c) (ii) · (d) ≈ 836 K',
   sol: R`(a) \(\Delta G^\circ = -392.4 - (-166.23) - (-137.2) = -89.0\ \mathrm{kJ}\); \(K = e^{89\,000/(8.314\cdot298.15)} = 3.9\times10^{15}\approx4\times10^{15}\).<br>(b) \(\Delta H^\circ = -487.0 + 238.6 + 110.5 = -137.9\ \mathrm{kJ}\): exothermic, so K falls as T rises → less acetic acid. (c) (ii): faster kinetics. (d) \(\Delta S^\circ = 159.8 - 126.8 - 197.9 = -164.9\ \mathrm{J/K}\); K = 1 when ΔG° = 0: \(T = 137\,900/164.9 = 836\ \mathrm{K}\).`},
  A('A6Q9', {diff: 4, ans: '2.02 × 10³ K',
   sol: R`1.0 % converted from 1 mol each: N₂ 0.99, O₂ 0.99, NO 0.020 → K = (0.020/0.99)² = 4.08 × 10⁻⁴.<br>ΔH° = 180.74 kJ, ΔS° = 2(210.62) − 191.5 − 205.0 = 24.74 J/K. \(\Delta H^\circ - T\Delta S^\circ = -RT\ln K\Rightarrow T = \Delta H^\circ/(\Delta S^\circ - R\ln K) = 180\,740/(24.74 + 64.9) = 2.02\times10^3\ \mathrm{K}\).`})
 ]},

{id: '6.3', title: 'Redox reactions and balancing', lec: 'Lectures 21–22', sl: 'L21:1-10',
 book: 'CHEM ch. 20: 17, 23, 27',
 notes: R`
<ul><li><b>OIL RIG</b>: oxidation is loss of electrons (oxidation number rises), reduction is gain. They always occur together. The species oxidized is the <b>reducing agent</b>.</li>
<li>Oxidation numbers: elements 0; monatomic ion = charge; O −2 (peroxides −1); H +1 (with metals −1); F −1; sum = overall charge.</li>
<li><b>Half-reaction method (acid)</b>: split; balance atoms other than O and H; O with H₂O; H with H⁺; charge with e⁻; multiply to equal electrons; add and cancel.</li>
<li><b>Basic solution</b>: balance as in acid, then add OH⁻ to both sides to neutralise every H⁺ (H⁺ + OH⁻ → H₂O) and cancel waters.</li></ul>`,
 qs: [
  {id: 'l21ic1', kind: 'ic', src: 'Lectures 21–22, iClicker 1', diff: 1,
   q: R`Which statements about redox reactions are true? A. They always involve oxygen. B. They involve the transfer of electrons. C. Oxidation and reduction always occur together. D. The substance that is oxidized gains electrons.`,
   ans: 'B and C', sol: R`The oxidized species loses electrons; oxygen need not be involved.`},
  {id: 'g63a', kind: 'gen', src: 'New practice', diff: 1,
   q: R`Assign oxidation numbers and identify the oxidizing and reducing agents: \(\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}\) and \(\ce{2Al + Fe2O3 -> Al2O3 + 2Fe}\).`,
   ans: 'Zn 0→+2 (reducing agent), Cu²⁺ (oxidizing agent); Al 0→+3 (reducing agent), Fe +3→0 so Fe₂O₃ is the oxidizing agent',
   sol: R`The reducing agent is the species that is oxidized.`},
  {id: 'g63b', kind: 'gen', src: 'New practice', diff: 2,
   q: R`Balance in acidic solution: \(\ce{MnO4- + Fe^2+ -> Mn^2+ + Fe^3+}\).`,
   ans: R`\(\ce{MnO4- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}\)`,
   sol: R`Reduction: \(\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}\). Oxidation ×5: \(\ce{Fe^2+ -> Fe^3+ + e-}\). Add.`},
  {id: 'g63c', kind: 'gen', src: 'New practice', diff: 3,
   q: R`Balance in acidic solution: \(\ce{Cr2O7^2- + C2H5OH -> Cr^3+ + CH3COOH}\) (breathalyser).`,
   ans: R`\(\ce{2Cr2O7^2- + 3C2H5OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O}\)`,
   sol: R`Red: \(\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}\) (×2). Ox: \(\ce{C2H5OH + H2O -> CH3COOH + 4H+ + 4e-}\) (×3). Sum: 28H⁺ − 12H⁺ = 16H⁺; 14H₂O − 3H₂O = 11H₂O.`},
  {id: 'g63d', kind: 'gen', src: 'New practice', diff: 3,
   q: R`Balance in basic solution: \(\ce{MnO4- + SO3^2- -> MnO2 + SO4^2-}\).`,
   ans: R`\(\ce{2MnO4- + 3SO3^2- + H2O -> 2MnO2 + 3SO4^2- + 2OH-}\)`,
   sol: R`Acid form: \(\ce{2MnO4- + 3SO3^2- + 2H+ -> 2MnO2 + 3SO4^2- + H2O}\). Add 2OH⁻ to both sides: 2H⁺ + 2OH⁻ → 2H₂O; cancel one water.`}
 ]},

{id: '6.4', title: 'Voltaic cells and standard potentials', lec: 'Lectures 21–22', sl: 'L21:11-26',
 book: 'CHEM ch. 20: 33, 41, 45, 55, 57',
 notes: R`
<ul><li>Voltaic (galvanic) cell: spontaneous redox makes current. <b>Anode = oxidation</b> (an ox), <b>cathode = reduction</b> (red cat). Electrons flow anode → cathode through the wire; in the salt bridge anions move to the anode, cations to the cathode.</li>
<li>Cathode gains mass (metal plates out); anode loses mass.</li>
<li>Cell notation: anode | anode solution || cathode solution | cathode.</li></ul>
<div class="eq">\(E^\circ_{cell} = E^\circ_{red}(\text{cathode}) - E^\circ_{red}(\text{anode})\)</div>
<ul><li>Appendix E lists reduction potentials. The more positive one is reduced (cathode). Multiplying a half-reaction does <b>not</b> change E° (intensive).</li>
<li>E°<sub>cell</sub> &gt; 0 → spontaneous. Cells in series add voltages.</li></ul>
<div class="warn"><b>Common mistakes:</b> flipping the sign of the anode potential and also subtracting it; multiplying E° by coefficients.</div>`,
 qs: [
  {id: 'l21ic4', kind: 'ic', src: 'Lectures 21–22, iClicker 4', diff: 1,
   q: R`A voltaic cell: silver electrode in AgNO₃(aq), copper electrode in CuCl₂(aq); \(\ce{2Ag+(aq) + Cu(s) -> 2Ag(s) + Cu^2+(aq)}\). ___ occurs at the copper electrode, which acts as the ___.`,
   mc: ['Oxidation, cathode', 'Oxidation, anode', 'Reduction, cathode', 'Reduction, anode'], key: 'b', ans: 'B', sol: R`Cu → Cu²⁺: oxidation at the anode.`},
  {id: 'l21ic2', kind: 'ic', src: 'Lectures 21–22, iClicker 2', diff: 1,
   q: R`Voltaic cell: \(\ce{Ni(s) + 2Ag+(aq) -> Ni^2+(aq) + 2Ag(s)}\). Which are true? A. The silver electrode is the anode. B. The silver electrode's mass will increase. C. Anions migrate through the salt bridge to the Ni compartment.`,
   ans: 'B and C', sol: R`Ag⁺ is reduced (cathode) and plates out; anions move toward the anode (Ni) to balance the Ni²⁺ produced.`},
  {id: 'l21ic3', kind: 'ic', src: 'Lectures 21–22, iClicker 3', diff: 2,
   q: R`Half-reactions: 1: \(\ce{AuBr4- + 3e- -> Au + 4Br-}\), E° = −0.86 V; 2: \(\ce{Eu^3+ + e- -> Eu^2+}\), E° = −0.43 V; 3: \(\ce{IO- + H2O + 2e- -> I- + 2OH-}\), E° = +0.49 V. Which combination gives the largest positive cell potential?`,
   mc: ['1 and 2', '1 and 3', '2 and 3'], key: 'b', ans: 'B (1.35 V)', sol: R`0.49 − (−0.86) = 1.35 V.`},
  {id: 'l21ic5', kind: 'ic', src: 'Lectures 21–22, iClicker 5', diff: 2,
   q: R`\(\ce{2Eu^2+(aq) + Ni^2+(aq) -> 2Eu^3+(aq) + Ni(s)}\), E°<sub>cell</sub> = 0.07 V. Given E°(Ni²⁺/Ni) = −0.28 V, what is E° for \(\ce{Eu^3+ + e- -> Eu^2+}\)?`,
   mc: ['−0.35 V', '+0.35 V', '−0.21 V', '+0.21 V', '−0.18 V'], key: 'a', ans: '−0.35 V', sol: R`Ni²⁺ is reduced (cathode): 0.07 = −0.28 − E°(anode) → −0.35 V.`},
  {id: 'l21ex3', kind: 'ex', src: 'Lectures 21–22, Example 3', diff: 2,
   q: R`A voltaic cell uses \(\ce{PdCl4^2-(aq) + Cd(s) -> Pd(s) + 4Cl-(aq) + Cd^2+(aq)}\), E°<sub>cell</sub> = +1.03 V. a. Write the half-reactions. b. Use Appendix E to find E°<sub>red</sub> for the Pd half-reaction. c. Write the cell schematic.`,
   ans: 'b. +0.63 V · c. Cd(s) | Cd²⁺(aq) || PdCl₄²⁻(aq), Cl⁻(aq) | Pd(s)', simg: 'L21:17-19',
   sol: R`Cathode: \(\ce{PdCl4^2- + 2e- -> Pd + 4Cl-}\); anode: \(\ce{Cd -> Cd^2+ + 2e-}\) (E° −0.403). E°(Pd) = 1.03 − 0.403 = +0.63 V.`},
  {id: 'fq7', kind: 'exam', src: 'Final Q&A, Q7', diff: 3,
   q: R`A lead-acid battery: anode \(\ce{Pb(s) + HSO4-(aq) -> PbSO4(s) + H+(aq) + 2e-}\); cathode \(\ce{PbO2(s) + HSO4-(aq) + 3H+(aq) + 2e- -> PbSO4(s) + 2H2O(l)}\). (a) How many cells in series give ≈ 12 V at standard conditions? (b) What happens qualitatively to the cell voltage when T rises from 25 to 40 °C? (c) ΔG° for the reaction?`,
   ans: '(a) 6 cells · (b) increases · (c) ≈ −3.93 × 10⁵ J/mol',
   sol: R`(a) E° = 1.685 − (−0.356) = 2.04 V; 12/2.04 ≈ 6. (c) ΔG° = −nFE° = −2(96 485)(2.04) = −3.94 × 10⁵ J/mol (key: −3.93 × 10⁵). (b) Per the answer key, the voltage increases.`}
 ]},

{id: '6.5', title: 'ΔG, K and the Nernst equation', lec: 'Lectures 21–22', sl: 'L21:27-38',
 book: 'CHEM ch. 20: 65, 67, 71, 77, 85',
 notes: R`
<div class="eq">\(\Delta G^\circ = -nFE^\circ\qquad \Delta G = -nFE\qquad E^\circ = \dfrac{RT}{nF}\ln K = \dfrac{0.0592}{n}\log K\ (25\ ^\circ\mathrm{C})\)</div>
<div class="eq">Nernst: \(E = E^\circ - \dfrac{RT}{nF}\ln Q = E^\circ - \dfrac{0.0592}{n}\log Q\)</div>
<ul><li>F = 96 485 C/mol e⁻; n = electrons transferred in the balanced equation.</li>
<li>Q uses aqueous concentrations and gas pressures; solids and electrodes do not appear (electrode size has no effect on E).</li>
<li>More products (or fewer reactants) → Q up → E down. At equilibrium E = 0 (dead battery).</li>
<li>Concentration cell: same electrodes, different concentrations; E° = 0, \(E = -\tfrac{0.0592}{n}\log(C_{dilute}/C_{conc})\).</li>
<li>Maximum electrical work: \(W_{max} = \Delta G\); charge = nF × moles of reaction.</li></ul>`,
 qs: [
  {id: 'l21ic6a', kind: 'ic', src: 'Lectures 21–22, iClicker 6a', diff: 1,
   q: R`\(\ce{Zn(s) + 2H+(aq) -> Zn^2+(aq) + H2(g)}\). Effect on the emf of increasing the H₂ pressure in the cathode half-cell?`, mc: ['Increases emf', 'Decreases emf', 'No effect'], key: 'b', ans: 'B', sol: R`P(H₂) is in the numerator of Q.`},
  {id: 'l21ic6b', kind: 'ic', src: 'Lectures 21–22, iClicker 6b', diff: 1,
   q: R`Same cell: Zn(NO₃)₂ is added to the anode half-cell.`, mc: ['Increases emf', 'Decreases emf', 'No effect'], key: 'b', ans: 'B', sol: R`[Zn²⁺] up → Q up → E down.`},
  {id: 'l21ic6c', kind: 'ic', src: 'Lectures 21–22, iClicker 6c', diff: 1,
   q: R`Same cell: the surface area of the anode is doubled.`, mc: ['Increases emf', 'Decreases emf', 'No effect'], key: 'c', ans: 'C', sol: R`Solids do not appear in Q.`},
  {id: 'l21ex4', kind: 'ex', src: 'Lectures 21–22, Example 4', diff: 2,
   q: R`Calculate E°<sub>cell</sub>, ΔG° and K at 25 °C for \(\ce{2Ag+(aq) + Fe(s) -> 2Ag(s) + Fe^2+(aq)}\). Comment on spontaneity and the equilibrium composition.`,
   ans: 'E° = 1.24 V; ΔG° = −239 kJ; K ≈ 8.4 × 10⁴¹: spontaneous, essentially all products', simg: 'L21:27-29',
   sol: R`0.799 − (−0.440) = 1.239 V; ΔG° = −2(96 485)(1.239) = −239 kJ; K = e^(239 000/2479) ≈ 8 × 10⁴¹.`},
  {id: 'l21ex5', kind: 'ex', src: 'Lectures 21–22, Example 5', diff: 2,
   q: R`Use the Nernst equation to predict the spontaneity at 25 °C of \(\ce{Co(s) + Fe^2+(aq, 1.94 M) -> Co^2+(aq, 0.15 M) + Fe(s)}\).`,
   ans: 'E ≈ −0.13 V: non-spontaneous', simg: 'L21:31-32',
   sol: R`E° = −0.440 − (−0.277) = −0.163 V; Q = 0.15/1.94 = 0.077; E = −0.163 − (0.0592/2)log 0.077 = −0.13 V.`},
  {id: 'ep14', kind: 'exam', src: 'Extra Practice, Q14', diff: 2,
   q: R`For the voltaic cell \(\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}\), W<sub>max</sub> = ΔG. Determine the maximum electrical work, in joules, if 50.0 g of copper is formed.`,
   ans: '≈ −1.67 × 10⁵ J (1.67 × 10⁵ J of work available)', simg: 'img/ep_s14.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`E° = 0.337 + 0.763 = 1.10 V; ΔG° = −2(96 485)(1.10) = −212 kJ/mol; 50.0/63.55 = 0.787 mol → −1.67 × 10⁵ J.`},
  {id: 'g65a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`A concentration cell has two Cu electrodes, one in 0.0010 M Cu²⁺ and the other in 1.00 M Cu²⁺. (a) Which electrode is the anode? (b) What is the cell voltage at 25 °C? (c) What happens to the voltage as the cell runs?`,
   ans: '(a) the 0.0010 M side · (b) 0.0888 V · (c) it falls to 0 as the concentrations equalize',
   sol: R`Oxidation makes more Cu²⁺, so it happens in the dilute side. E = 0 − (0.0592/2)log(0.0010/1.00) = +0.0888 V.`},
  {id: 'g65b', kind: 'gen', src: 'New practice', diff: 4,
   q: R`A cell runs \(\ce{Zn + Cu^2+ -> Zn^2+ + Cu}\) at 25 °C with [Zn²⁺] = 1.0 M. At what [Cu²⁺] would the cell voltage drop to 1.00 V? How much charge (C) has passed when 10.0 g of Zn has dissolved?`,
   ans: '[Cu²⁺] = 4.2 × 10⁻⁴ M; 2.95 × 10⁴ C',
   sol: R`1.00 = 1.10 − 0.0296 log(1.0/[Cu²⁺]) → log(1/[Cu²⁺]) = 3.38 → [Cu²⁺] = 4.2 × 10⁻⁴ M. Charge: 10.0/65.38 = 0.153 mol Zn × 2 × 96 485 = 2.95 × 10⁴ C.`}
 ]}
]});

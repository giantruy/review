/* Module 4: Thermochemistry (Lectures 13–14) */
U({n: 4, id: 'm4', title: 'Thermochemistry', lec: 'Lectures 13–14', topics: [

{id: '4.1', title: 'Balancing reactions and stoichiometry', lec: 'Lecture 13', sl: 'L13:1-22',
 book: 'CHEM ch. 3: 13, 37, 61, 67, 71, 77, 101',
 notes: R`
<ul><li>Mass is conserved: atoms are rearranged, never created. A chemical change makes new substances (rusting, combustion); phase changes, dissolving into a smell or breaking glass are physical changes.</li>
<li><b>Balancing:</b> start with the element in the fewest compounds, leave free elements (O₂, H₂) and H/O for last, clear fractions at the end. For hard ones write one linear equation per element (C: 6a = c, H: 14a = 2d, …), set one coefficient to 1 and solve.</li>
<li>Coefficients are <b>mole</b> ratios, never mass ratios.</li></ul>
<div class="eq">grams A → (÷ M_A) → mol A → (× coefficient ratio) → mol B → (× M_B) → grams B</div>
<ul><li><b>Limiting reactant:</b> divide each reactant's moles by its coefficient; the smallest quotient limits. Products and the excess left over come from the limiting reactant.</li>
<li>Gases: get moles from \(n = PV/RT\) (absolute pressure; gas collected over water: subtract the vapor pressure).</li>
<li>Percent yield = actual/theoretical × 100.</li></ul>
<div class="warn"><b>Common mistakes:</b> changing subscripts to balance (only coefficients may change); choosing the limiting reactant by smallest mass or smallest moles without dividing by the coefficient.</div>`,
 qs: [
  {id: 'l13ic1', kind: 'ic', src: 'Lecture 13, iClicker 1', diff: 1, q: R`If you burn 50 grams of wood and produce 10 grams of ash. What is the total amount of the products?`,
   mc: ['More than 50 grams', '10 grams', 'Less than 10 grams', '50 grams', 'None of the above.'], key: 'a', ans: 'i. More than 50 grams',
   sol: R`Mass is conserved: wood + oxygen → ash + gases (CO₂, H₂O). The products weigh 50 g plus the oxygen consumed.`},
  {id: 'l13ic2', kind: 'ic', src: 'Lecture 13, iClicker 2', diff: 1,
   q: R`Which of the following represents a chemical change? Select all that applies.`,
   mc: ['Water freezing into ice crystals.', 'Perfume on your skin generating a smell.', 'The rusting of an iron nail.', 'A piece of metal expanding when heated and returning to its original size when cooled.', 'Breaking a glass window.', 'Gasoline being used in the engine of a car producing exhaust.'], key: 'c,f', ans: 'iii and vi',
   sol: R`Only rusting (Fe → iron oxide) and combustion (fuel → CO₂ + H₂O) change the composition. The others are physical changes (phase change, evaporation, expansion, breaking).`},
  {id: 't4q1', kind: 'tut', src: 'Tutorial 4, Q1', diff: 1,
   q: R`Balance the following chemical reactions:<br>(a) \(\ce{NaN3(s) + HNO2(aq) -> N2(g) + NO(g) + NaOH(aq)}\)<br>(b) When sulfur trioxide gas reacts with water, a solution of sulfuric acid forms.`,
   ans: R`(a) \(\ce{2NaN3 + 2HNO2 -> 3N2 + 2NO + 2NaOH}\) · (b) \(\ce{SO3(g) + H2O(l) -> H2SO4(aq)}\) (all coefficients 1)`,
   sol: R`(a) Na: 2NaN₃ → 2NaOH. N: 6 + 2 = 8 on the left; with 2NO on the right, 3N₂ gives 6 + 2 = 8. H: 2 = 2. O: 4 = 2 + 2. ✔`},
  {id: 'l13ex2', kind: 'ex', src: 'Lecture 13, Example 2', diff: 1,
   q: R`Balance the following chemical reaction: \(\ce{a C6H14O4(l) + b O2(g) -> c CO2(g) + d H2O(l)}\)`,
   ans: R`\(\ce{2C6H14O4 + 15O2 -> 12CO2 + 14H2O}\)`, simg: 'L13:15-17',
   sol: R`C: 6a = c; H: 14a = 2d; O: 4a + 2b = 2c + d. With a = 1: c = 6, d = 7, 4 + 2b = 19, b = 7.5. Multiply by 2: a = 2, b = 15, c = 12, d = 14.`},
  {id: 'l13ex1', kind: 'ex', src: 'Lecture 13, Example 1', diff: 2,
   q: R`Balance the following chemical equation: \(\ce{Ca(H2PO4)2 + CaSO4 + HF -> Ca10F2(PO4)6 + H2SO4}\)`,
   ans: R`\(\ce{3Ca(H2PO4)2 + 7CaSO4 + 2HF -> Ca10F2(PO4)6 + 7H2SO4}\)`, simg: 'L13:11-14',
   sol: R`P: 2a = 6 → a = 3. F: c = 2. Ca: 3 + b = 10 → b = 7. S: 7 H₂SO₄. Check H: 3(4) + 2 = 14 = 7(2) ✔; O: 3(8) + 7(4) = 52 = 24 + 28 ✔.`},
  {id: 'l13ex3', kind: 'ex', src: 'Lecture 13, Example 3', diff: 1,
   q: R`Determine how many grams of water are produced in the oxidation of 1.00 g of glucose (C₆H₁₂O₆) given the following balanced equation: \(\ce{C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)}\)`,
   ans: '0.600 g', simg: 'L13:19-20',
   sol: R`\(1.00/180.16 = 5.55\times10^{-3}\) mol glucose → \(6\times\) = 0.0333 mol H₂O × 18.02 = 0.600 g.`},
  A('A4Q1', {diff: 1, ans: 'a. 58.7 g · b. 17.1 g',
   sol: R`\(n_{PCl_3} = 75.8/137.33 = 0.552\ \mathrm{mol}\). Cl₂: \(\tfrac64(0.552) = 0.828\ \mathrm{mol}\times70.90 = 58.7\ \mathrm{g}\). P₄: \(\tfrac14(0.552) = 0.138\ \mathrm{mol}\times123.9 = 17.1\ \mathrm{g}\).`}),
  {id: 't4q2', kind: 'tut', src: 'Tutorial 4, Q2', diff: 2,
   q: R`Aluminium hydroxide reacts with sulfuric acid as follows: \(\ce{2Al(OH)3(s) + 3H2SO4(aq) -> Al2(SO4)3(aq) + 6H2O(l)}\)<br>(a) Which is the limiting reactant when 0.500 mol of aluminium hydroxide and 0.500 mole of sulfuric acid are allowed to react.<br>(b) How many moles of Al₂(SO₄)₃ can form under these conditions?<br>(c) How many moles of the excess reactant remain after completion of the reaction?`,
   ans: '(a) H₂SO₄ · (b) 0.167 mol · (c) 0.167 mol Al(OH)₃',
   sol: R`Mol ÷ coefficient: Al(OH)₃ 0.500/2 = 0.250; H₂SO₄ 0.500/3 = 0.167 → H₂SO₄ limits.<br>(b) 0.500/3 = 0.167 mol Al₂(SO₄)₃. (c) Al(OH)₃ used: \(\tfrac23(0.500) = 0.333\); left 0.167 mol.`},
  A('A4Q2', {diff: 2, ans: '135 kg',
   sol: R`Balance first: \(\ce{Ca3(PO4)2 + 4HNO3 -> Ca(H2PO4)2 + 2Ca(NO3)2}\).<br>\(125\,000/234.05 = 534.1\ \mathrm{mol}\) Ca(H₂PO₄)₂ → 4 × 534.1 = 2136 mol HNO₃ × 63.01 g/mol = 135 kg.`}),
  {id: 'ep1', kind: 'exam', src: 'Extra Practice, Q1', diff: 3,
   q: R`A 3.57 g sample of a KCl and KClO₃ mixture is decomposed by heating as per the reaction below and produces 119 mL of O₂ measured at 22.4 °C and 738 mmHg. What is the mass of KClO₃ consumed? \(\ce{2KClO3(s) -> 2KCl(s) + 3O2(g)}\)`,
   ans: '≈ 0.389 g', simg: 'img/ep_s1.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`\(n_{O_2} = \dfrac{(738/760)(101\,325)(119\times10^{-6})}{8.314(295.55)} = 4.77\times10^{-3}\ \mathrm{mol}\). KClO₃: \(\tfrac23\times\) that = \(3.18\times10^{-3}\) mol × 122.55 = 0.389 g. (The 3.57 g sample mass is not needed.)`},
  {id: 'g41a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`Ammonia is made by \(\ce{N2(g) + 3H2(g) -> 2NH3(g)}\). A reactor is charged with 50.0 kg of N₂ and 12.0 kg of H₂, and 48.6 kg of NH₃ is collected. (a) Which reactant limits? (b) What is the percent yield? (c) How many kilograms of the excess reactant remain if the reaction had gone to completion?`,
   ans: '(a) N₂ · (b) 80.0 % · (c) 1.21 kg of H₂',
   sol: R`N₂: 50 000/28.02 = 1784 mol (÷1 = 1784); H₂: 12 000/2.016 = 5952 mol (÷3 = 1984) → N₂ limits.<br>(b) Theoretical NH₃: 2(1784) = 3569 mol × 17.03 = 60.8 kg; yield = 48.6/60.8 = 80.0 %.<br>(c) H₂ used 3(1784) = 5353 mol; left 599 mol × 2.016 = 1.21 kg.`},
  {id: 'g41b', kind: 'gen', src: 'New practice', diff: 4,
   q: R`A car's airbag inflates when sodium azide decomposes: \(\ce{2NaN3(s) -> 2Na(s) + 3N2(g)}\). The bag must reach 65.0 L at 1.25 atm (absolute) and 25 °C. The sodium formed then reacts with KNO₃: \(\ce{10Na + 2KNO3 -> K2O + 5Na2O + N2}\), which releases more N₂. How many grams of NaN₃ are needed if both reactions go to completion?`,
   ans: '≈ 135 g',
   sol: R`Moles of N₂ needed: \(n = PV/RT = 1.25(101\,325)(0.0650)/(8.314\cdot298.15) = 3.32\ \mathrm{mol}\).<br>Per 2 mol NaN₃: 3 mol N₂ from step 1, plus 2 mol Na → 0.2 mol N₂ from step 2: 3.2 mol N₂ per 2 mol NaN₃, i.e. 1.6 mol N₂ per mol NaN₃.<br>\(n_{NaN_3} = 3.32/1.6 = 2.08\ \mathrm{mol}\times65.01 = 135\ \mathrm{g}\).`}
 ]},

{id: '4.2', title: 'Enthalpy, ΔH and calorimetry', lec: 'Lectures 13–14', sl: ['L13:23-30', 'L14:1-13'],
 book: 'CHEM ch. 5: 23, 35, 41, 43',
 notes: R`
<div class="eq">\(H = U + PV\qquad \Delta H = \Delta U + P\Delta V\ \text{(constant P)}\qquad \Delta H = Q_p\)</div>
<ul><li>Enthalpy is a <b>state function</b> and an <b>extensive</b> property (it scales with the amount).</li>
<li>\(\Delta H < 0\): <b>exothermic</b>, heat released to the surroundings (they warm up). \(\Delta H > 0\): endothermic (surroundings cool, e.g. dissolving NH₄NO₃ in a cold pack).</li>
<li>A thermochemical equation's ΔH is for the moles written: double the equation, double ΔH; reverse it, change the sign; ΔH depends on the phases (H₂O(l) vs H₂O(g)).</li>
<li>Heat for a given amount: \(Q = n_{reacting}\times\dfrac{\Delta H}{\text{coefficient}}\).</li></ul>
<h4>Coffee-cup (constant-pressure) calorimetry</h4>
<div class="key">\(q_{rxn} = -q_{solution} = -m_{solution}c\Delta T\), then \(\Delta H_{rxn} = q_{rxn}/n\). Use the <b>total</b> solution mass. If the temperature drops, the reaction is endothermic.</div>
<ul><li>When the heat released warms the products themselves (thermite): \(|\Delta H| = m_{products}c\Delta T\).</li>
<li>Linking with Module 3: for a gas in a piston at constant P, \(\Delta U = Q - W\) and \(\Delta H = Q\).</li></ul>
<div class="warn"><b>Common mistakes:</b> forgetting the sign flip between the solution and the reaction; dividing by the moles of the wrong species; using only the water mass when the solid was dissolved in it.</div>`,
 qs: [
  {id: 'l14ic1', kind: 'ic', src: 'Lecture 14, iClicker 1', diff: 1,
   q: R`Fill in the blanks: A chemical reaction that gives off heat to its surroundings is said to be ______ and has a ______ value of ΔH.`,
   mc: ['endothermic, positive', 'endothermic, negative', 'exothermic, positive', 'exothermic, negative'], key: 'd', ans: 'd',
   sol: R`Heat leaves the system, so \(Q_p = \Delta H < 0\): exothermic.`},
  {id: 'l13ic3', kind: 'ic', src: 'Lecture 13, iClicker 3', diff: 1,
   q: R`Which of the following statements about enthalpy are true? Select all that applies.<br>i. Enthalpy is a short-hand term for internal energy.<br>ii. A process for which ΔH &gt; 0 is called exothermic.<br>iii. Because enthalpy is related to heat, change in enthalpy (ΔH) depends on the path taken.<br>iv. For an isobaric process, the enthalpy change equals the amount of heat transferred in or out of the system.`,
   ans: 'iv only',
   sol: R`i: H = U + PV, not U. ii: ΔH &gt; 0 is endothermic. iii: H is a state function. iv: \(\Delta H = Q_p\) ✔.`},
  {id: 'l22q2', kind: 'exam', src: 'Lecture 22 review, Q2', diff: 1, q: R`Which of the following statement is false?`,
   mc: ['Internal energy is a state function.', 'The enthalpy change for a reaction is equal in magnitude, but opposite in sign, to the enthalpy change for the reverse reaction.', 'The enthalpy change for a reaction depends on the state of the reactants and products.', 'The enthalpy of a reaction is equal to the heat of the reaction.', 'Enthalpy is an intensive property.'], key: 'e', ans: 'e',
   sol: R`Enthalpy depends on the amount of substance: it is <b>extensive</b>. (d is true at constant pressure, the usual condition.)`},
  {id: 'l14ex1', kind: 'ex', src: 'Lecture 14, Example 1', diff: 1,
   q: R`How much heat is released when 4.50 g of methane gas is burned in a constant-pressure system given the following balanced chemical equation? \(\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}\quad\Delta H = -890\ \mathrm{kJ}\)`,
   ans: '250 kJ released', simg: 'L14:9-10',
   sol: R`\(4.50/16.04 = 0.281\ \mathrm{mol}\) × 890 kJ/mol = 250 kJ released (ΔH = −250 kJ).`},
  {id: 'l13ex3b', kind: 'ex', src: 'Lecture 13, Example 3 (enthalpy)', diff: 1,
   q: R`A gas is confined to a piston-cylinder and undergoes isobaric compression. During this process, 824 J of heat is absorbed by the gas and 0.65 kJ of work is done on the gas.<ul><li>What is the change in internal energy of the gas?</li><li>What is the change in enthalpy of the gas?</li></ul>`,
   ans: 'ΔU = 1474 J · ΔH = 824 J', simg: 'L13:27-28',
   sol: R`\(\Delta U = Q - W = 824 - (-650) = 1474\ \mathrm{J}\). Isobaric: \(\Delta H = Q_p = 824\ \mathrm{J}\).`},
  {id: 't4q3', kind: 'tut', src: 'Tutorial 4, Q3', diff: 2,
   q: R`Consider the following reaction where methanol decomposes to methane and oxygen: \(\ce{2CH3OH(g) -> 2CH4(g) + O2(g)}\quad\Delta H = 252.8\ \mathrm{kJ}\)<br>(a) Is this reaction endothermic or exothermic?<br>(b) Calculate the amount of heat transferred when 24.0 g of methanol is decomposed at constant pressure.<br>(c) For a given sample of methanol, the enthalpy change during the reaction is 82.1 kJ. How many grams of methane are produced as a result?<br>(d) How many kilojoules of heat are released when 38.5 g of CH₄(g) react completely with oxygen, O₂(g) to form gaseous methanol at constant pressure?`,
   ans: '(a) endothermic · (b) 94.7 kJ · (c) 10.4 g · (d) 303 kJ released (ΔH = −303 kJ)',
   sol: R`(b) \(24.0/32.04 = 0.749\ \mathrm{mol}\times(252.8/2) = 94.7\ \mathrm{kJ}\) absorbed.<br>(c) \(82.1/126.4 = 0.650\ \mathrm{mol}\) CH₄ × 16.04 = 10.4 g.<br>(d) Reverse reaction, ΔH = −126.4 kJ per mol CH₄: \(38.5/16.04 = 2.40\ \mathrm{mol}\to -303\ \mathrm{kJ}\).`},
  {id: 't4q4', kind: 'tut', src: 'Tutorial 4, Q4', diff: 2,
   q: R`A 6.50 g sample of solid ammonium nitrate is dissolved in 60.0 g of water in a coffee-cup (constant pressure) calorimeter and as a result, a temperature drop from 21.8 to 14.0 °C is measured. Assuming that the specific heat of the solution is the same as that of pure water, calculate the enthalpy change in kJ/mol of ammonium nitrate for the solution process shown below and determine if this process is endothermic or exothermic. \(\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}\) (\(c = 4.184\) J/g·K)`,
   ans: '+27 kJ/mol, endothermic',
   sol: R`\(q_{soln} = 66.5(4.184)(-7.8) = -2170\ \mathrm{J}\), so \(q_{rxn} = +2170\ \mathrm{J}\). \(n = 6.50/80.04 = 0.0812\ \mathrm{mol}\). \(\Delta H = 2.17/0.0812 = +27\ \mathrm{kJ/mol}\): endothermic (the solution cooled).`},
  {id: 'ep8', kind: 'exam', src: 'Extra Practice, Q8', diff: 2,
   q: R`When 1.42 g of iron reacts with 1.80 g of chlorine, 3.22 g of FeCl₂(s) and 8.60 kJ of heat is produced. What is the enthalpy change for the reaction when 1 mole of FeCl₂(s) is produced?`,
   ans: '≈ −339 kJ/mol', simg: 'img/ep_s8.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`\(n_{FeCl_2} = 3.22/126.75 = 0.0254\ \mathrm{mol}\). Heat released, so \(\Delta H = -8.60/0.0254 = -339\ \mathrm{kJ/mol}\).`},
  {id: 'fq6', kind: 'exam', src: 'Final Q&A, Q6', diff: 2,
   q: R`When 1.34 g of Zn(s) reacts with 60.0 mL of 0.750 M HCl(aq) as shown in the reaction below, 3.14 kJ of heat are produced. Determine the enthalpy change per mole of zinc for this reaction: \(\ce{Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)}\)`,
   ans: '−153 kJ/mol Zn',
   sol: R`Zn: 1.34/65.38 = 0.0205 mol; HCl: 0.0600(0.750) = 0.0450 mol. Zn needs 2(0.0205) = 0.0410 mol HCl &lt; 0.0450, so Zn limits.<br>\(\Delta H = -3.14/0.0205 = -153\ \mathrm{kJ/mol\ Zn}\).`},
  A('A4Q3', {diff: 3, ans: '5010 °C (5.010 × 10³)',
   sol: R`The 852 kJ released by 1 mol of reaction heats the products: 1 mol Al₂O₃ (101.96 g) + 2 mol Fe (111.69 g) = 213.65 g.<br>\(\Delta T = 852\,000/(213.65\cdot0.8) = 4985\ ^{\circ}\mathrm{C}\); \(T = 25.0 + 4985 = 5010\ ^{\circ}\mathrm{C}\).`}),
  {id: 'g42a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`50.0 mL of 1.00 M HCl and 50.0 mL of 1.10 M NaOH, both at 22.0 °C, are mixed in a coffee-cup calorimeter; the temperature rises to 28.7 °C. Assume the solution has density 1.00 g/mL and c = 4.18 J/g·K. Find ΔH for \(\ce{H+(aq) + OH-(aq) -> H2O(l)}\) in kJ per mole of water formed.`,
   ans: '≈ −56.0 kJ/mol',
   sol: R`\(q_{soln} = 100.0(4.18)(6.7) = 2801\ \mathrm{J}\). HCl limits: 0.0500 mol H₂O formed. \(\Delta H = -2.801/0.0500 = -56.0\ \mathrm{kJ/mol}\). The excess NaOH does not react, so it is not used to compute n.`}
 ]},

{id: '4.3', title: 'Hess’s law and enthalpies of formation', lec: 'Lecture 14', sl: 'L14:14-31',
 book: 'CHEM ch. 5: 61, 65, 75, 81, 119',
 notes: R`
<p><b>Hess's law:</b> because H is a state function, ΔH for an overall reaction equals the sum of ΔH for any set of steps that add up to it.</p>
<ul><li>Manipulate the given equations: reverse (change the sign), multiply (multiply ΔH), then add; cancel species that appear on both sides.</li>
<li>Strategy: place each target species on the correct side with the correct coefficient using the one given equation that contains it.</li></ul>
<div class="eq">\(\Delta H^\circ_{rxn} = \sum n\,\Delta H^\circ_f(\text{products}) - \sum m\,\Delta H^\circ_f(\text{reactants})\)</div>
<ul><li>\(\Delta H^\circ_f\): forming <b>1 mol</b> of the compound from its elements in their <b>standard states</b> (O₂(g), C(s, graphite), H₂(g), Na(s)…) at 1 atm and 25 °C. Elements in their standard states have \(\Delta H^\circ_f = 0\).</li>
<li>Values are in Appendix C. Watch the phase: H₂O(l) −285.83 vs H₂O(g) −241.82 kJ/mol.</li>
<li>Combustion of C<sub>x</sub>H<sub>y</sub>O<sub>z</sub>: products CO₂(g) and H₂O (state given). Balance first, then use \(\Delta H^\circ_f\).</li>
<li>Unknown \(\Delta H^\circ_f\) of a reactant: write the formation sum with the known ΔH°<sub>rxn</sub> and solve for it.</li>
<li>Bond enthalpies give estimates: \(\Delta H \approx \sum D(\text{bonds broken}) - \sum D(\text{bonds formed})\).</li></ul>
<div class="warn"><b>Common mistakes:</b> products minus reactants reversed; forgetting coefficients; using \(\Delta H^\circ_f\) of an element as non-zero; ΔH per mole of what? (State it.)</div>`,
 qs: [
  {id: 'l14ic2', kind: 'ic', src: 'Lecture 14, iClicker 2', diff: 1,
   q: R`Consider the following hypothetical reactions: \(X \to Y\ \ \Delta H_1\) and \(Z \to Y\ \ \Delta H_2\). Which of the following statements are true? Select all that applies.<br>i. The enthalpy change for the reaction \(Y \to X\) is \(-\Delta H_1\)<br>ii. The enthalpy change for the reaction \(2Z \to 2Y\) is \(2\Delta H_2\)<br>iii. The enthalpy change for the reaction \(X \to Z\) is \(\Delta H_1 + \Delta H_2\)`,
   ans: 'i and ii',
   sol: R`\(X \to Z\) = \((X\to Y) + (Y \to Z)\) = \(\Delta H_1 - \Delta H_2\), so iii is false.`},
  {id: 'l14ic3', kind: 'ic', src: 'Lecture 14, iClicker 3', diff: 2, img: 'L14:30', q: '',
   ans: 'Only i is a standard enthalpy of formation.',
   sol: R`i: 1 mol Na₂O(s) from Na(s) and O₂(g) ✔. ii: forms 2 mol KCl; ΔH°<sub>f</sub> is per mole, so ΔH would be 2ΔH°<sub>f</sub>. iii: a decomposition, and diamond is not carbon's standard state (graphite is).`},
  {id: 'l14ex2', kind: 'ex', src: 'Lecture 14, Example 2', diff: 1,
   q: R`Calculate the enthalpy change for the reaction \(\ce{P4O6(s) + 2O2(g) -> P4O10(s)}\) given the following enthalpies of reaction:<br>\(\ce{P4(s) + 3O2(g) -> P4O6(s)}\quad\Delta H = -1640.1\ \mathrm{kJ}\)<br>\(\ce{P4(s) + 5O2(g) -> P4O10(s)}\quad\Delta H = -2940.1\ \mathrm{kJ}\)`,
   ans: '−1300.0 kJ', simg: 'L14:16-17',
   sol: R`Reverse the first (P₄O₆ → P₄ + 3O₂, +1640.1) and add the second: \(\Delta H = 1640.1 - 2940.1 = -1300.0\ \mathrm{kJ}\).`},
  A('A4Q4', {diff: 2, ans: R`\(2\Delta H_1 + 2\Delta H_2 - 3\Delta H_3\)`,
   sol: R`Target: N₂ + O₂ → 2NO. Take 2×(1): N₂ + 3H₂ → 2NH₃. Take 2×(2): 2NH₃ + 5/2 O₂ → 2NO + 3H₂O. Sum: N₂ + 3H₂ + 5/2 O₂ → 2NO + 3H₂O. Remove 3H₂ + 3/2 O₂ → 3H₂O by subtracting 3×(3). Result: N₂ + O₂ → 2NO, \(\Delta H = 2\Delta H_1 + 2\Delta H_2 - 3\Delta H_3\).`}),
  {id: 't4q5', kind: 'tut', src: 'Tutorial 4, Q5', diff: 1,
   q: R`The following is known as the thermite reaction, a highly exothermic reaction used for welding massive units such as large ship propellers: \(\ce{2Al(s) + Fe2O3(s) -> Al2O3(s) + 2Fe(s)}\). Use information concerning enthalpies of formation in Appendix C to calculate the standard enthalpy of reaction for the thermite reaction.`,
   ans: '−847.6 kJ',
   sol: R`\(\Delta H^\circ = \Delta H^\circ_f(\ce{Al2O3}) - \Delta H^\circ_f(\ce{Fe2O3}) = -1669.8 - (-822.16) = -847.6\ \mathrm{kJ}\) (Al and Fe are elements: 0).`},
  A('A4Q5', {diff: 1, ans: '30.5 kJ/mol',
   sol: R`\(\Delta H^\circ = [-285.83 + (-46.19)] - [-132.5 + (-230.0)] = -332.02 + 362.5 = 30.5\ \mathrm{kJ/mol}\) (Appendix C: NH₄⁺(aq) −132.5, OH⁻(aq) −230.0, NH₃(g) −46.19, H₂O(l) −285.83).`}),
  {id: 'l14ex3', kind: 'ex', src: 'Lecture 14, Example 3', diff: 2,
   q: R`Calculate the standard enthalpy change for the combustion of one mole of benzene, C₆H₆(l), with pure oxygen to CO₂(g) and H₂O(l) and determine the amount of heat produced by the combustion of 1.00 g of benzene.`,
   ans: '−3267 kJ/mol; 41.8 kJ per gram', simg: 'L14:21-26',
   sol: R`\(\ce{C6H6(l) + 15/2 O2 -> 6CO2 + 3H2O(l)}\). \(\Delta H^\circ = 6(-393.5) + 3(-285.83) - 49.0 = -3267\ \mathrm{kJ/mol}\).<br>1.00 g = 0.0128 mol → 41.8 kJ released.`},
  {id: 't4q6', kind: 'tut', src: 'Tutorial 4, Q6', diff: 2,
   q: R`The following reaction is used to generate heat that can be used to heat up water on a flameless heater: \(\ce{Mg(s) + 2H2O(l) -> Mg(OH)2(s) + H2(g)}\). Calculate the standard enthalpy change for this reaction and the number of grams of Mg needed to release enough energy to increase the temperature of 75 mL of water from 21 to 79 °C. (\(c = 4.184\) kJ/kg·K, water density 997 g/L)`,
   ans: '−353.0 kJ; 1.2 g of Mg',
   sol: R`\(\Delta H^\circ = -924.7 - 2(-285.83) = -353.0\ \mathrm{kJ}\).<br>Water: \(0.0748\ \mathrm{kg}(4.184)(58) = 18.1\ \mathrm{kJ}\). \(n_{Mg} = 18.1/353.0 = 0.0514\ \mathrm{mol}\times24.31 = 1.2\ \mathrm{g}\).`},
  {id: 'ep9', kind: 'exam', src: 'Extra Practice, Q9', diff: 2,
   q: R`Write a balanced chemical reaction for the combustion of methanol (CH₃OH(g)) with pure oxygen which produces carbon dioxide and water vapor and determine the amount of heat produced by the combustion of 125 g of methanol under standard state conditions.`,
   ans: R`\(\ce{2CH3OH(g) + 3O2(g) -> 2CO2(g) + 4H2O(g)}\); ≈ 2.64 × 10³ kJ released`, simg: 'img/ep_s9.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`Per mole of methanol: \(\Delta H^\circ = -393.5 + 2(-241.82) - (-201.2) = -675.9\ \mathrm{kJ}\). 125 g = 3.90 mol → \(-2.64\times10^{3}\ \mathrm{kJ}\).`},
  {id: 'l14ex4', kind: 'ex', src: 'Lecture 14, Example 4', diff: 3,
   q: R`Trinitroglycerin (C₃H₅N₃O₉) is both an explosive used in dynamite and a medication used to relieve chest pain resulting from blocked arteries. At 1 atm and 25 °C, the enthalpy of decomposition of liquid trinitroglycerin to form N₂(g), CO₂(g), O₂(g) and H₂O(l) is −1541.4 kJ/mol.<br>a. Write a balanced chemical reaction for the decomposition of trinitroglycerin.<br>b. A standard dose of trinitroglycerin for chest pain is 0.60 mg. If the sample is eventually oxidized in the body to form N₂(g), CO₂(g) and H₂O(l), how much energy is released as a result?<br>c. Determine the enthalpy of formation of trinitroglycerin.`,
   ans: R`a. \(\ce{4C3H5N3O9(l) -> 6N2 + 12CO2 + 10H2O(l) + O2}\) · b. 4.1 J · c. −353.6 kJ/mol`, simg: 'L14:27-29',
   sol: R`b. \(0.60\times10^{-3}/227.0 = 2.64\times10^{-6}\ \mathrm{mol}\times1541.4\ \mathrm{kJ/mol} = 4.1\times10^{-3}\ \mathrm{kJ} = 4.1\ \mathrm{J}\).<br>c. For 4 mol: \(-6165.6 = 12(-393.5) + 10(-285.8) - 4\Delta H^\circ_f\Rightarrow \Delta H^\circ_f = -353.6\ \mathrm{kJ/mol}\).`},
  A('A4Q6', {diff: 3, ans: '−1.60e1 MJ (−16.0 MJ)',
   sol: R`\(n = \dfrac{(739/760)(101\,325)(0.385)}{8.314(298.15)} = 15.30\ \mathrm{mol}\).<br>Combustion enthalpies (H₂O(l)): CH₄ −890.4, C₂H₆ −1559.8, C₃H₈ −2220.0 kJ/mol.<br>Per mole of gas: \(0.830(-890.4) + 0.112(-1559.8) + 0.058(-2220.0) = -1042.5\ \mathrm{kJ}\). Total: \(15.30(-1042.5) = -1.60\times10^{4}\ \mathrm{kJ} = -16.0\ \mathrm{MJ}\).`}),
  A('A4Q7', {diff: 4, ans: '68.3 %',
   sol: R`Butane burned: \(\Delta n = \Delta P V/RT = 1.25(101\,325)(0.2000)/(8.314\cdot298.15) = 10.22\ \mathrm{mol}\).<br>\(\ce{C4H10 + 13/2 O2 -> 4CO2 + 5H2O(l)}\): \(\Delta H^\circ = 4(-393.5) + 5(-285.83) - (-124.73) = -2878\ \mathrm{kJ/mol}\); heat released 29 420 kJ.<br>Water: \(132.5(4190)(36.2) = 20\,100\ \mathrm{kJ}\). Efficiency = 20 100/29 420 = 68.3 %.`}),
  {id: 'g43a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`Use average bond enthalpies to estimate ΔH for \(\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}\): C–H 413, O=O 495, C=O (in CO₂) 799, O–H 463 kJ/mol. Compare with the value from Appendix C and explain the difference.`,
   ans: '≈ −808 kJ (bond enthalpies) vs −802 kJ (ΔH°f)',
   sol: R`Broken: 4(413) + 2(495) = 2642 kJ. Formed: 2(799) + 4(463) = 3450 kJ. \(\Delta H \approx 2642 - 3450 = -808\ \mathrm{kJ}\).<br>From \(\Delta H^\circ_f\): \(-393.5 + 2(-241.82) - (-74.8) = -802.3\ \mathrm{kJ}\). Bond enthalpies are averages over many molecules, so the estimate is off by a few percent.`}
 ]}
]});

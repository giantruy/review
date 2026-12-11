/* Module 3: Thermodynamics (Lectures 9–12) */
U({n: 3, id: 'm3', title: 'Thermodynamics', lec: 'Lectures 9–12', topics: [

{id: '3.1', title: 'Work, heat and the first law', lec: 'Lectures 9–10', sl: ['L9:1-29', 'L10:1-21'],
 book: 'UP ch. 3: 1, 2, 3, 5, 6, 7, 22, 25, 26, 27, 29, 39 · UP ch. 1: 17 · CHEM ch. 11: 61, 65',
 notes: R`
<h4>Phase and PV diagrams</h4>
<ul><li>A PT phase diagram shows which phase is stable: the triple point (all three coexist) and the critical point (above it there is no liquid–gas distinction). Water's solid–liquid line leans left (ice is less dense).</li>
<li>On a PV diagram, isotherms of an ideal gas are hyperbolas \(P = nRT/V\); higher isotherms are hotter.</li></ul>
<h4>System, work and heat</h4>
<ul><li>Closed system: no mass crosses the boundary (piston-cylinder). Isolated: no energy or mass crosses.</li>
<li><b>Boundary work</b> is the area under the path on a PV diagram: \(W_{1-2} = \int_{V_1}^{V_2}P\,dV\).</li>
<li><b>Sign convention (this course):</b> \(Q > 0\) heat added <i>to</i> the system; \(W > 0\) work done <i>by</i> the system (expansion). Compression gives \(W < 0\).</li></ul>
<div class="eq">\(\Delta U = Q - W\)</div>
<div class="eq">Isochoric: \(W = 0\) · Isobaric: \(W = P(V_2-V_1)\) · Isothermal (ideal gas): \(W = nRT\ln\dfrac{V_2}{V_1} = nRT\ln\dfrac{P_1}{P_2}\)</div>
<ul><li><b>State functions</b> (depend only on the end states): U, H, S, P, V, T. <b>Path functions</b>: Q and W. Different paths between the same states give different W (different areas) but the same ΔU.</li>
<li>For a cycle: \(\Delta U = 0\), so \(Q_{net} = W_{net}\) = enclosed area (positive when the cycle runs clockwise).</li>
<li>Other work (paddle wheel, electrical) adds to the energy balance: \(\Delta U = Q - W_{boundary} + W_{in,other}\).</li></ul>
<div class="warn"><b>Common mistakes:</b> chemistry books use \(\Delta U = q + w\) with \(w\) done <i>on</i> the system. This course uses \(\Delta U = Q - W\), W by the system. Pick one and be consistent.</div>`,
 qs: [
  {id: 'l9ic1', kind: 'ic', src: 'Lecture 9, iClicker 1', diff: 1, img: 'L9:2', q: '',
   ans: 'The energy in the system has increased.',
   sol: R`The system is the earth and the box. The motor is outside the system and does work on it, raising the gravitational potential energy of the earth–box system. Energy is a property of the system, not of the box alone (the box by itself does not “store” potential energy), so the precise statement is about the system.`},
  {id: 'l9ic2', kind: 'ic', src: 'Lecture 9, iClicker 2', diff: 1,
   q: R`What has happened to the battery's energy as a result of lifting the box?`,
   mc: ['The battery’s energy has increased.', 'The battery’s energy has decreased.', 'The battery’s energy remains the same.', 'The battery’s energy decreases initially and then it recovers as it rests.'], key: 'b', ans: 'b. Decreased',
   sol: R`Energy is conserved: the chemical energy of the battery is converted into work on the box (plus some heat).`},
  {id: 'l10ic1', kind: 'ic', src: 'Lectures 10 & 11, iClicker 1', diff: 1,
   q: R`While training for a cycling race, 2 friends race to the top of a mountain. Friend A uses a more direct and steeper route. Friend B takes a longer route. They start and end in the same place. Which of the following are path functions:<br>i. The total elevation change friend A experienced.<br>ii. The net elevation change friend B experienced.<br>iii. The distance friend B traveled.<br>iv. The time it took friend B to complete the route.<br>v. The amount of work friend A expended during their route.<br>vi. The change in temperature between the start and end location.`,
   ans: 'iii, iv and v',
   sol: R`Elevation change and temperature change depend only on the start and end points (state functions). Distance, time and work depend on the route taken (path functions), just as Q and W do in thermodynamics.`},
  {id: 'l10ic2', kind: 'ic', src: 'Lectures 10 & 11, iClicker 2', diff: 1, img: 'L10:15', q: R`(Statements: i. The gas can be considered a thermodynamic system. ii. Q &gt; 0 for this process. iii. W &lt; 0 for this process. iv. ΔU &gt; 0 for this process.)`,
   ans: 'i, ii and iv are true',
   sol: R`The stoppered flask has a fixed volume, so \(W = 0\) (iii is false). Heat flows in from the boiling water: \(Q > 0\), and \(\Delta U = Q > 0\).`},
  {id: 'l22q1', kind: 'exam', src: 'Lecture 22 review, Q1', diff: 1,
   q: R`Which one of the following conditions would always result in an increase in the internal energy of a system?`,
   mc: ['The system loses heat and does work on the surroundings.', 'The system gains heat and does work on the surroundings.', 'The system loses heat and the surroundings do work on the system.', 'The system gains heat and the surroundings do work on the system.', 'None of the above.'], key: 'd', ans: 'd',
   sol: R`\(\Delta U = Q - W\). Gaining heat gives \(Q > 0\); work done on the system gives \(W < 0\). Both terms then increase U. In b and c the outcome depends on the sizes.`},
  {id: 'l10ic3', kind: 'ic', src: 'Lectures 10 & 11, iClicker 3', diff: 1, img: 'L10:16', q: '',
   ans: 'B > C > A (as marked on the slide)',
   sol: R`Work is the area under the path. Path B stays at high pressure for the longest stretch of volume change, so it has the largest area; path A changes volume at the lowest pressure and then rises at constant volume (no work), so it has the smallest area.`},
  A('A3Q3', {diff: 1, ans: 'a. Q = 100 J, W = −300 J · b. Q = −100 J, W = −300 J · c. Q = 100 J, W = 300 J',
   sol: R`Use \(\Delta U = Q - W\) with \(|Q| = 100\), \(|W| = 300\) J.<br>a. \(400 = 100 - (-300)\). b. \(200 = -100 - (-300)\). c. \(-200 = 100 - 300\).`}),
  {id: 'l10ex1', kind: 'ex', src: 'Lectures 10 & 11, Example 1', diff: 1, img: 'L10:17',
   q: R`A gas expands in a piston-cylinder in an isobaric process from point A to point B shown on the diagram. 3.1 kJ of heat is added to the system in the process. What is the change in internal energy of the gas as a result of the process?`,
   ans: 'ΔU = 1.6 kJ', simg: 'L10:18',
   sol: R`From the diagram: \(P = 1.0\times10^{4}\) Pa, \(V_A = 0.15\ \mathrm{m^3}\), \(V_B = 0.30\ \mathrm{m^3}\).<br>\(W = P\Delta V = 1.0\times10^{4}(0.15) = 1.5\ \mathrm{kJ}\); \(\Delta U = Q - W = 3.1 - 1.5 = 1.6\ \mathrm{kJ}\).`},
  {id: 't3q1', kind: 'tut', src: 'Tutorial 3, Q1', diff: 1,
   q: R`A gas in a piston-cylinder is heated by 115 kJ of energy and expands from a volume of 0.110 m³ to 0.320 m³ as a result. The pressure is kept constant at 165 kPa throughout the process.<br>(a) What is the work done during this process? Is the work done by the gas to the surroundings or by the surroundings on the gas?<br>(b) What is the change in internal energy of the gas?`,
   ans: '(a) 34.7 kJ, done by the gas · (b) 80.4 kJ',
   sol: R`(a) \(W = P\Delta V = 165(0.320 - 0.110) = 34.7\ \mathrm{kJ}\), positive: the expanding gas does work on the surroundings.<br>(b) \(\Delta U = Q - W = 115 - 34.7 = 80.4\ \mathrm{kJ}\).`},
  A('A3Q1', {diff: 2, ans: '117 °C',
   sol: R`\(\Delta U = Q - W = 1500 - 2100 = -600\ \mathrm{J}\). Monatomic: \(\Delta U = \tfrac32nR\Delta T\Rightarrow\Delta T = -600/(1.5\cdot5\cdot8.314) = -9.62\ \mathrm{K}\). \(T = 127 - 9.6 = 117\ ^{\circ}\mathrm{C}\).`}),
  A('A3Q2', {diff: 2, ans: '22.3 kJ',
   sol: R`Isothermal: \(W = nRT\ln(P_1/P_2)\) and \(nRT = P_2V_2 = 0.200(101\,325)(1.00) = 20\,265\ \mathrm{J}\).<br>\(W = 20\,265\ln(0.600/0.200) = 22.3\ \mathrm{kJ}\). The 85 °C is not needed.`}),
  {id: 'fq2', kind: 'exam', src: 'Final Q&A, Q2', diff: 2,
   q: R`A fixed mass of air, which can be considered an ideal gas, is first cooled in an isochoric process from 300 to 100 kPa then expanded in an isobaric process from 0.02 m³ to 0.06 m³.<br>(a) Draw the PV diagram for these 2 processes.<br>(b) What is the ratio of final temperature to initial temperature of the gas?<br>(c) What is the amount of heat transfer and work involved in these 2 processes (\(Q_{1-3}\) and \(W_{1-3}\))? Specify if the heat is added to the system or removed from the system and if the work is done by the system or to the system.`,
   ans: '(b) T₃/T₁ = 1 · (c) W = 4 kJ by the system, Q = 4 kJ added',
   sol: R`(a) 1 (0.02 m³, 300 kPa) → straight down to 2 (0.02, 100 kPa) → right to 3 (0.06, 100 kPa).<br>(b) \(T_3/T_1 = P_3V_3/(P_1V_1) = 100(0.06)/(300\cdot0.02) = 1\).<br>(c) \(W_{1-2} = 0\), \(W_{2-3} = 100(0.04) = 4\ \mathrm{kJ}\) (by the system). Same temperature at 1 and 3, so \(\Delta U_{1-3} = 0\) and \(Q_{1-3} = W_{1-3} = 4\ \mathrm{kJ}\), net heat added (heat leaves during 1→2 and more enters during 2→3).`},
  {id: 't3q3', kind: 'tut', src: 'Tutorial 3, Q3', diff: 3,
   q: R`An ideal gas undergoes a process during which the pressure is kept directly proportional to the volume so that \(P = \alpha V\) where α is a positive constant. If the volume changes from \(V_1\) to \(V_2\) during the process, how much work is done by the gas? Express your answers in terms of \(V_1\), \(V_2\), and α.`,
   ans: R`\(W = \tfrac{\alpha}{2}(V_2^2 - V_1^2)\)`,
   sol: R`\(W = \int_{V_1}^{V_2}\alpha V\,dV = \tfrac{\alpha}{2}(V_2^2 - V_1^2)\): the area of a trapezoid under a straight line through the origin. Note that T rises as \(T = \alpha V^2/nR\), so heat must be added.`},
  {id: 'pm7', kind: 'exam', src: 'Practice midterm, Q7', diff: 3, marks: 9, img: 'img/pm_f7.webp',
   q: R`Air is contained in a piston-cylinder device equipped with a paddle wheel pictured below. The air is initially at 400.0 kPa and 17.0 °C. The paddle wheel is now turned on and provides 75 kJ/kg of energy to the air in the piston-cylinder (75 kJ per kg of air). During this process, the volume of the air triples and heat is transferred to the gas to keep its temperature constant. What is the required amount of heat transfer per kg of air in the system (kJ/kg) and the final pressure of the air? (\(M_{air} = 28.97\) g/mol)`,
   ans: 'W(boundary)/m = 91.48 kJ/kg, Q/m = 16 kJ/kg, P₂ = 133 kPa',
   sol: R`Isothermal ideal gas: \(\Delta U = 0\). Boundary work per kg: \(\dfrac{RT}{M}\ln3 = \dfrac{8.314(290.15)}{0.028\,97}(1.0986) = 91.48\ \mathrm{kJ/kg}\) (by the gas).<br>Energy balance per kg: \(0 = Q + W_{paddle,in} - W_{boundary} \Rightarrow Q = 91.48 - 75 = 16\ \mathrm{kJ/kg}\) added.<br>\(P_2 = P_1V_1/V_2 = 400/3 = 133\ \mathrm{kPa}\).`}
 ]},

{id: '3.2', title: 'Internal energy, heat capacities and processes', lec: 'Lectures 10 & 11', sl: 'L10:22-33',
 book: 'UP ch. 3: 9, 14, 15, 17, 35, 42, 45',
 notes: R`
<div class="eq">\(\Delta U = nC_v\Delta T\) for an ideal gas in <b>any</b> process (U depends only on T)</div>
<div class="eq">\(Q_v = nC_v\Delta T\ \text{(isochoric)}\qquad Q_p = nC_p\Delta T\ \text{(isobaric)}\qquad C_p = C_v + R\)</div>
<table><tr><th>Process</th><th>W</th><th>ΔU</th><th>Q</th></tr>
<tr><td>Isochoric</td><td>0</td><td>\(nC_v\Delta T\)</td><td>\(nC_v\Delta T\)</td></tr>
<tr><td>Isobaric</td><td>\(P\Delta V = nR\Delta T\)</td><td>\(nC_v\Delta T\)</td><td>\(nC_p\Delta T\)</td></tr>
<tr><td>Isothermal</td><td>\(nRT\ln(V_2/V_1)\)</td><td>0</td><td>= W</td></tr>
<tr><td>Adiabatic</td><td>\(-\Delta U\)</td><td>\(nC_v\Delta T\)</td><td>0</td></tr></table>
<ul><li>Heating at constant pressure needs more heat than at constant volume for the same ΔT: part of the energy leaves as expansion work.</li>
<li>Monatomic \(C_v = \tfrac32R\), diatomic \(C_v = \tfrac52R\). Use the \(C_v\) the question gives if it gives one.</li>
<li>For a process drawn on a PV diagram, find T at each corner with \(PV = nRT\), then ΔU from ΔT, W from the area, and Q from the first law.</li></ul>
<div class="warn"><b>Common mistakes:</b> using \(\Delta U = nC_p\Delta T\) for an isobaric process; forgetting that ΔU between two states is path independent (use it to find Q along a path you can't compute directly).</div>`,
 qs: [
  {id: 'l10ic4', kind: 'ic', src: 'Lectures 10 & 11, iClicker 4', diff: 1,
   q: R`You want to increase the temperature of 1 mol of an ideal gas by 5 K. You can choose one of two containers: a. a rigid container, so the gas cannot expand; b. a container with a movable piston that keeps the gas at constant pressure as it is heated. In which case must you supply more heat to the gas to achieve the same 5 K temperature increase?`,
   mc: ['The rigid container.', 'The constant-pressure container with the movable piston.', 'Both require the same amount of heat.', 'There is not enough information to determine the answer.'], key: 'b', ans: 'ii. The constant-pressure container',
   sol: R`Same ΔT, same ΔU. At constant pressure the gas also does work \(nR\Delta T\), so \(Q_p = nC_p\Delta T > Q_v = nC_v\Delta T\).`},
  {id: 'l10ex2', kind: 'ex', src: 'Lectures 10 & 11, Example 2', diff: 1,
   q: R`3.0 moles of a monoatomic gas is found in a rigid container. Heat is added to the system and the gas temperature increases by 10 °C. What is the change in internal energy of the gas?`,
   ans: '374 J', simg: 'L10:20-21',
   sol: R`Rigid: \(W = 0\), \(\Delta U = Q = nC_v\Delta T = 3.0(\tfrac32\cdot8.314)(10) = 374\ \mathrm{J}\).`},
  A('A3Q5', {diff: 1, ans: 'a. 65.0 kJ · b. 90.9 kJ',
   sol: R`\(n = 1000/32.00 = 31.25\ \mathrm{mol}\), diatomic.<br>a. \(Q = nC_v\Delta T = 31.25(20.79)(100) = 65.0\ \mathrm{kJ}\). b. \(Q = nC_p\Delta T = 31.25(29.10)(100) = 90.9\ \mathrm{kJ}\).`}),
  {id: 'l10ex3', kind: 'ex', src: 'Lectures 10 & 11, Example 3', diff: 2,
   q: R`2.00 mol of a monoatomic ideal gas is compressed from 0.0800 m³ to 0.0500 m³ at a constant pressure of \(1.80\times10^4\) Pa.<br>a. What is the amount of work involved in this process? Is the work done on the system or by the system?<br>b. What is the amount of heat involved in this process? Is the heat entering or leaving the system?`,
   ans: 'a. W = −540 J (done on the gas) · b. Q = −1350 J (leaves)', simg: 'L10:31-33',
   sol: R`a. \(W = P\Delta V = 1.80\times10^{4}(-0.0300) = -540\ \mathrm{J}\).<br>b. \(\Delta T = P\Delta V/(nR) = -540/(2.00\cdot8.314) = -32.5\ \mathrm{K}\); \(Q = nC_p\Delta T = 2.00(20.79)(-32.5) = -1350\ \mathrm{J}\). (Check: \(\Delta U = -810 = Q - W\).)`},
  {id: 'l10ex5', kind: 'ex', src: 'Lectures 10 & 11, Example 5', diff: 3, img: 'L10:44', q: '',
   ans: 'W: AB 0, BC 2026.5 J, AD 810.6 J, DC 0 · ΔU(AB) 3600 J, ΔU(BC) 373.5 J · U(A) − U(C) = −3973.5 J · Q(ADC) = 4784 J · Q(AD) cannot be found', simg: 'L10:45-46',
   sol: R`AB and DC are vertical (isochoric): W = 0. BC and AD are horizontal: W = PΔV from the diagram (2026.5 J and 810.6 J).<br>\(\Delta U_{AB} = Q_{AB} = 3600\ \mathrm{J}\); \(\Delta U_{BC} = 2400 - 2026.5 = 373.5\ \mathrm{J}\). \(\Delta U_{AC} = 3973.5\ \mathrm{J}\), so going from C back to A, ΔU = −3973.5 J.<br>Path ADC: \(Q = \Delta U_{AC} + W_{ADC} = 3973.5 + 810.6 = 4784\ \mathrm{J}\). Q(AD) alone would need ΔU(AD), which the data do not give.`},
  A('A3Q6', {diff: 3, ans: '10.4 kJ',
   sol: R`\(nRT_1 = P_1V_1 = 5.00\times10^{6}(5.00\times10^{-3}) = 25\,000\ \mathrm{J}\).<br>A: \(W = 25\,000\ln2 = 17\,329\ \mathrm{J}\); the gas ends at 10.0 L and 2.50 MPa.<br>B: isochoric, W = 0; the gas ends at 1.00 MPa, so \(nRT_2 = 1.00\times10^{6}(0.0100) = 10\,000\ \mathrm{J}\).<br>C: \(W = 10\,000\ln(1/2) = -6931\ \mathrm{J}\). D: W = 0.<br>\(W_{net} = 17\,329 - 6931 = 1.04\times10^{4}\ \mathrm{J} = 10.4\ \mathrm{kJ}\).`}),
  {id: 'g32a', kind: 'gen', src: 'New practice', diff: 4,
   q: R`0.200 mol of a diatomic ideal gas starts at 300 K and 1.00 atm. It is heated at constant volume until its pressure doubles, then expands isothermally back to 1.00 atm, then is cooled at constant pressure back to the start. Find Q, W and ΔU for each step and for the cycle.`,
   ans: 'Step 1: Q = ΔU = 1247 J, W = 0 · Step 2: Q = W = 692 J, ΔU = 0 · Step 3: Q = −1746 J, W = −499 J, ΔU = −1247 J · Cycle: W = Q = 193 J',
   sol: R`T: 300 K → 600 K (pressure doubles at constant V) → 600 K → 300 K.<br>1 (isochoric): \(\Delta U = Q = nC_v\Delta T = 0.200(20.79)(300) = 1247\ \mathrm{J}\).<br>2 (isothermal, P halves so V doubles): \(Q = W = nRT\ln2 = 0.200(8.314)(600)(0.693) = 692\ \mathrm{J}\).<br>3 (isobaric at 1 atm from 600 K to 300 K): \(W = nR\Delta T = -499\ \mathrm{J}\), \(Q = nC_p\Delta T = 0.200(29.10)(-300) = -1746\ \mathrm{J}\), \(\Delta U = -1247\).<br>Cycle: \(W = 0 + 692 - 499 = 193\ \mathrm{J} = Q_{net}\) (1247 + 692 − 1746).`}
 ]},

{id: '3.3', title: 'Adiabatic processes', lec: 'Lectures 10 & 11', sl: 'L10:34-51',
 book: 'UP ch. 3: 55, 61, 65, 67, 71, 81, 87, 88',
 notes: R`
<p>Adiabatic: \(Q = 0\) (insulated, or too fast for heat to flow). Then \(\Delta U = -W\): expansion cools the gas, compression heats it (diesel engines ignite this way).</p>
<div class="eq">\(PV^\gamma = \text{const}\qquad TV^{\gamma-1} = \text{const}\qquad \gamma = C_p/C_v\)</div>
<div class="eq">\(W_{1-2} = \dfrac{C_v}{R}(P_1V_1 - P_2V_2) = \dfrac{1}{\gamma-1}(P_1V_1 - P_2V_2) = -nC_v\Delta T\)</div>
<ul><li>γ = 5/3 (monatomic), 1.40 (diatomic, air). You can identify the gas type from \(\gamma = \ln(P_2/P_1)/\ln(V_1/V_2)\).</li>
<li>Compression ratio \(r = V_{max}/V_{min}\): \(T_2 = T_1r^{\gamma-1}\), \(P_2 = P_1r^{\gamma}\).</li>
<li>An adiabat is steeper than an isotherm through the same point on a PV diagram.</li>
<li>Use these relations with <b>absolute</b> T and P (any consistent units for P and V since they appear as ratios).</li></ul>
<div class="warn"><b>Common mistakes:</b> using \(PV = \)const (isothermal) for an adiabatic process; using °C in \(TV^{\gamma-1}\); sign of W (compression: W &lt; 0, ΔU &gt; 0).</div>`,
 qs: [
  {id: 'l22q10', kind: 'exam', src: 'Lecture 22 review, Q10', diff: 1,
   q: R`An ideal gas undergoes an adiabatic expansion to a larger volume. In this process:`,
   mc: ['The gas temperature decreases', 'The gas temperature does not change', 'The gas temperature increases', 'There is not enough information to answer.'], key: 'a', ans: 'a',
   sol: R`Q = 0 and the gas does positive work, so \(\Delta U = -W < 0\): the temperature drops.`},
  A('A3Q4', {diff: 2, ans: 'Diatomic',
   sol: R`\(P_1V_1^\gamma = P_2V_2^\gamma \Rightarrow \gamma = \dfrac{\ln(P_2/P_1)}{\ln(V_1/V_2)} = \dfrac{\ln 6.0}{\ln(10/2.8)} = \dfrac{1.792}{1.273} = 1.41\), the diatomic value 1.40.`}),
  {id: 't3q2', kind: 'tut', src: 'Tutorial 3, Q2', diff: 2,
   q: R`In a diesel engine, the fuel is ignited without a spark plug. Instead, air in a cylinder is compressed adiabatically to a temperature above the ignition temperature of the fuel. At the point of maximum compression, the fuel is injected in the cylinder. Air at 20 °C in a cylinder of volume \(V_1\) is compressed adiabatically to a temperature of 600 °C and a volume of \(V_2\). What is the compression ratio, \(V_1/V_2\) for this engine? Ratio of heat capacity for air: γ = 1.4.`,
   ans: '15:1',
   sol: R`\(T_1V_1^{\gamma-1} = T_2V_2^{\gamma-1}\Rightarrow \dfrac{V_1}{V_2} = \left(\dfrac{T_2}{T_1}\right)^{1/(\gamma-1)} = \left(\dfrac{873.15}{293.15}\right)^{2.5} = 15.3\).`},
  {id: 'l10ex4', kind: 'ex', src: 'Lectures 10 & 11, Example 4', diff: 2,
   q: R`The compression ratio in a diesel engine is 15 to 1, in other words, air is compressed to 1/15 of its initial volume. The air is initially at pressure of \(1.01\times10^5\) Pa and a temperature of 27 °C. Air properties: \(C_v = 20.8\) J/mol·K, γ = 1.4.<br>a. What is the final temperature and pressure of the air if the compression occurs adiabatically?<br>b. What is the amount of work done by the gas in this process if the initial volume of air is 1.00 L?`,
   ans: 'a. 887 K, 4.48 × 10⁶ Pa · b. W = −494 J', simg: 'L10:40-43',
   sol: R`a. \(T_2 = 300.15(15)^{0.4} = 886.7\ \mathrm{K}\); \(P_2 = 1.01\times10^{5}(15)^{1.4} = 4.48\times10^{6}\ \mathrm{Pa}\).<br>b. \(P_2V_2 = 4.48\times10^{6}(1.00\times10^{-3}/15) = 298.4\ \mathrm{J}\), \(P_1V_1 = 101\ \mathrm{J}\). \(W = \tfrac{C_v}{R}(P_1V_1 - P_2V_2) = 2.502(101 - 298.4) = -494\ \mathrm{J}\) (work is done on the gas).`},
  {id: 'l10ex6', kind: 'ex', src: 'Lectures 10 & 11, Example 6', diff: 3,
   q: R`An insulated vessel contains 1.5 moles of argon at 2 atm. The gas initially occupies a volume of 5 L. The gas is expanded and its pressure is reduced to 1 atm.<br>a. Calculate the final volume and temperature of the gas.<br>b. Calculate the initial gas temperature.<br>c. What is the work done during this process?<br>d. What is the change in internal energy of the gas during this process?`,
   ans: 'a. 7.58 L, 61.6 K · b. 81.2 K · c. 368 J (by the gas) · d. −368 J', simg: 'L10:47-49',
   sol: R`Insulated, so adiabatic; argon is monatomic, γ = 5/3.<br>a. \(V_2 = V_1(P_1/P_2)^{1/\gamma} = 5(2)^{0.6} = 7.58\ \mathrm{L}\); \(T_2 = P_2V_2/nR = 101\,325(7.58\times10^{-3})/(1.5\cdot8.314) = 61.6\ \mathrm{K}\).<br>b. \(T_1 = 202\,650(0.005)/(12.47) = 81.2\ \mathrm{K}\).<br>c. \(W = \dfrac{P_1V_1 - P_2V_2}{\gamma-1} = \dfrac{1013 - 768}{2/3} = 368\ \mathrm{J}\). d. \(\Delta U = -W = -368\ \mathrm{J}\).`},
  {id: 'mq5', kind: 'exam', src: 'Midterm Q&A, Q5', diff: 3,
   q: R`An engine compresses air adiabatically in order to raise the temperature and ignite it along with the fuel. The ignition temperature of the fuel is approximately 205 °C. Before compression, the air is at a temperature of 20 °C and a pressure of 1 bar. In order for the combustion to be complete, there needs to be 0.0231 mol of oxygen, O₂ in the cylinder.<br>(a) What is the volume of the cylinder (before compression)? You can assume that there is only air in the cylinder and that air is an ideal gas.<br>(b) What is the compression ratio, the ratio of volumes \(V_1/V_2\) necessary to ignite the fuel?`,
   ans: '(a) 2.68 L · (b) ≈ 3 (3.4)', simg: 'img/mq_s5.webp', slab: 'Official solution (Midterm Q&A solutions)',
   sol: R`(a) Air is 21 % O₂: \(n = 0.0231/0.21 = 0.110\ \mathrm{mol}\). \(V_1 = nRT/P = 0.110(8.314)(293.15)/10^{5} = 2.68\times10^{-3}\ \mathrm{m^3}\).<br>(b) \(V_1/V_2 = (T_2/T_1)^{1/(\gamma-1)} = (478.15/293.15)^{2.5} = 3.4\); the answer sheet rounds to 3.`},
  {id: 'g33a', kind: 'gen', src: 'New practice', diff: 4,
   q: R`1.00 mol of air (γ = 1.40) at 300 K and 100 kPa is compressed to 1/8 of its volume, either (A) isothermally or (B) adiabatically. For each, find the final pressure and the work done on the gas. Which needs more work, and why?`,
   ans: '(A) 800 kPa, 5.19 kJ on the gas · (B) 1.84 MPa, 8.09 kJ on the gas; adiabatic needs more',
   sol: R`(A) \(P_2 = 800\ \mathrm{kPa}\); \(W_{on} = nRT\ln8 = 8.314(300)(2.079) = 5.19\ \mathrm{kJ}\).<br>(B) \(P_2 = 100(8)^{1.4} = 1838\ \mathrm{kPa}\); \(T_2 = 300(8)^{0.4} = 689\ \mathrm{K}\); \(W_{on} = nC_v\Delta T = 20.79(389) = 8.09\ \mathrm{kJ}\).<br>The adiabatic gas heats up, so its pressure (and the area under the curve) is higher at every volume: more work is needed.`}
 ]},

{id: '3.4', title: 'Cycles, heat engines and refrigerators', lec: 'Lecture 12', sl: 'L12:1-15',
 book: 'UP ch. 4: 2, 8, 23, 25, 29',
 notes: R`
<p>A <b>heat engine</b> takes \(Q_H\) from a hot reservoir, does net work W, and rejects \(Q_C\) to a cold reservoir. A <b>refrigerator</b> or heat pump runs the cycle backwards: work W moves \(Q_C\) from cold to hot. Over one cycle \(\Delta U = 0\).</p>
<div class="eq">\(|Q_H| = |W| + |Q_C|\qquad \eta = \dfrac{W_{net}}{Q_H} = 1 - \dfrac{|Q_C|}{|Q_H|}\)</div>
<div class="eq">Refrigerator / AC: \(\beta = \dfrac{|Q_C|}{|W|}\qquad\) Heat pump: \(\beta' = \dfrac{|Q_H|}{|W|} = \beta + 1\)</div>
<ul><li>η &lt; 1 always (second law); β can be larger than 1.</li>
<li>For a cycle on a PV diagram: W_net = enclosed area. <b>Q_H = sum of all the steps where Q &gt; 0</b> (not just one step); \(Q_C\) = sum of the steps where Q &lt; 0.</li>
<li>Find T at every corner first, then Q for each step with the table in 3.2.</li>
<li>Power plants are heat engines: heat input rate = power/η; waste heat = input − power (often dumped into a river: \(\dot Q_C = \dot m c\Delta T\)).</li>
<li>Freezer problems: \(Q_C\) is all the heat removed from the food (cool the water, freeze it, cool the ice).</li></ul>
<div class="warn"><b>Common mistakes:</b> putting only one heating step in Q_H; using Q_H instead of Q_C for a refrigerator's β; mixing up which reservoir a melting ice tank is (it is the cold one).</div>`,
 qs: [
  {id: 'l12ic2', kind: 'ic', src: 'Lecture 12, iClicker 2', diff: 1,
   q: R`If a refrigerator discards 80 J of heat per cycle and its coefficient of performance is 6.0. Calculate: the quantity of heat the engine extracts per cycle from a cold reservoir; the amount of work per cycle required for its operation.`,
   ans: '|Q_C| = 68.6 J, |W| = 11.4 J', simg: 'L12:15',
   sol: R`\(|Q_H| = |Q_C| + |W|\) and \(|Q_C| = 6.0|W|\): \(80 = 7.0|W|\Rightarrow |W| = 11.4\ \mathrm{J}\), \(|Q_C| = 68.6\ \mathrm{J}\).`},
  {id: 'l22q8', kind: 'exam', src: 'Lecture 22 review, Q8', diff: 1, img: 'img/l22_q8.webp', q: '',
   mc: ['Process A', 'Process B', 'Process C'], key: 'a,b', ans: 'a and b',
   sol: R`A (isochoric, P rises): T rises, W = 0, so Q = ΔU &gt; 0. B (isothermal expansion): ΔU = 0, W &gt; 0, so Q = W &gt; 0. C (isobaric compression): T drops and work is done on the gas, so Q &lt; 0.`},
  {id: 'l22q9', kind: 'exam', src: 'Lecture 22 review, Q9', diff: 1, img: 'L22:14', q: '',
   mc: ['Process A', 'Process B', 'Process C'], key: 'b', ans: 'b only',
   sol: R`Work is done <i>by</i> the system only while it expands: process B. A has no volume change; in C the surroundings do work on the gas.`},
  A('A3Q7', {diff: 1, ans: '2.0 kJ',
   sol: R`The ice tank is the cold reservoir: \(|Q_C| = 0.0180(334\,000) = 6012\ \mathrm{J}\). \(W = |Q_H| - |Q_C| = 8000 - 6012 = 2.0\ \mathrm{kJ}\).`}),
  A('A3Q9', {diff: 2, ans: 'a. 2.5e06 kW · b. 8.2e06 kg/day · c. 7e05 kg/s',
   sol: R`a. \(\dot Q_H = \dot W/\eta = 1000/0.40 = 2500\ \mathrm{MW} = 2.5\times10^{6}\ \mathrm{kW}\).<br>b. Per day: \(2.5\times10^{9}(86\,400) = 2.16\times10^{14}\ \mathrm{J}\); coal \(= 2.16\times10^{14}/2.65\times10^{7} = 8.2\times10^{6}\ \mathrm{kg/day}\).<br>c. \(\dot Q_C = 2500 - 1000 = 1500\ \mathrm{MW} = \dot m c\Delta T\Rightarrow \dot m = 1.5\times10^{9}/(4186\cdot0.5) = 7\times10^{5}\ \mathrm{kg/s}\).`}),
  {id: 'pm8', kind: 'exam', src: 'Practice midterm, Q8', diff: 2, marks: 8,
   q: R`You have recently purchased a freezer and want to verify the performance information given on the box by the manufacturer. In order to do so, you devise an experiment where you put 0.500 kg of water at an initial temperature of 20 °C in the freezer. You let the water come to thermal equilibrium with the freezer which is held at a constant temperature of −4.0 °C. In terms of thermodynamic devices, a freezer is identical to a refrigerator.<br>(a) How much energy will the freezer remove from the water during this process?<br>(b) During this process, you measured 375 kJ of heat being rejected to the outside of the freezer. What is the net electric input required by the freezer?<br>(c) What is the coefficient of performance of the freezer?<br>(\(c_{liquid} = 4190\), \(c_{solid} = 2100\) J/kg·K, \(L_f = 334\times10^3\) J/kg)`,
   ans: '(a) 213 kJ · (b) 162 kJ · (c) β = 1.31',
   sol: R`(a) \(Q_C = 0.500[4190(20) + 334\,000 + 2100(4.0)] = 0.500(83\,800 + 334\,000 + 8400) = 213\ \mathrm{kJ}\).<br>(b) \(|W| = |Q_H| - |Q_C| = 375 - 213 = 162\ \mathrm{kJ}\). (c) \(\beta = 213/162 = 1.31\).`},
  {id: 't3q4', kind: 'tut', src: 'Tutorial 3, Q4', diff: 2,
   q: R`A freezer has a coefficient of performance of 2.40. The freezer is able to convert 1.80 kg of water at a temperature of 25.0 °C into ice at a temperature of −5.0 °C in exactly one hour. Determine the power consumption, \(\dot W\), of the freezer and the rate at which waste heat is rejected into the surrounding room.`,
   ans: 'W = 3.37 × 10⁵ J per hour (93.6 W); Q_H = 1.15 × 10⁶ J per hour (318 W)',
   sol: R`\(Q_C = 1.80[4186(25.0) + 334\,000 + 2100(5.0)] = 1.80(449\,150) = 8.08\times10^{5}\ \mathrm{J}\) in one hour.<br>\(W = Q_C/\beta = 3.37\times10^{5}\ \mathrm{J}\) → \(\dot W = 93.6\ \mathrm{W}\). \(Q_H = Q_C + W = 1.15\times10^{6}\ \mathrm{J}\) → 318 W.`},
  A('A3Q12', {diff: 3, img: 'L12:11', ans: '10.5 %', simg: 'L12:12-14', slab: 'In-class work for this cycle (Lecture 12, Example 1)',
   sol: R`Corners: 1 \((V_0, P_0)\), 2 \((V_0, 2P_0)\), 3 \((2V_0, 2P_0)\), 4 \((2V_0, P_0)\); diatomic, \(C_v = \tfrac52R\), \(C_p = \tfrac72R\). Use \(nT = PV/R\).<br>Heat in: 1→2 isochoric, \(Q = \tfrac52(2P_0V_0 - P_0V_0) = 2.5P_0V_0\); 2→3 isobaric, \(Q = \tfrac72(4P_0V_0 - 2P_0V_0) = 7P_0V_0\). \(Q_H = 9.5P_0V_0\).<br>\(\eta = W_{net}/Q_H = P_0V_0/9.5P_0V_0 = 10.5\%\).`}),
  {id: 't3q5', kind: 'tut', src: 'Tutorial 3, Q5', diff: 3, img: 'img/t3_f5.webp',
   q: R`The P-V diagram shown in the figure below is the cycle for a refrigerator operating using 0.850 mol of hydrogen (H₂) which can be treated as an ideal gas. The process from a to b is isothermal. What is the coefficient of performance of this refrigerator?`,
   ans: '6.23',
   sol: R`\(P_aV_a = 70\,927(0.0300) = 2128\ \mathrm{J}\); \(P_b = 0.700(0.300) = 0.210\ \mathrm{atm}\).<br>a→b isothermal expansion: \(Q = W = 2128\ln(0.100/0.0300) = 2562\ \mathrm{J}\) (in).<br>b→c isochoric, P up: \(Q = \tfrac52V\Delta P = 2.5(0.100)(0.490\times101\,325) = 12\,412\ \mathrm{J}\) (in).<br>c→a isobaric compression: \(W = 70\,927(-0.0700) = -4965\ \mathrm{J}\), \(Q = \tfrac72(-4965) = -17\,377\ \mathrm{J}\) (out).<br>Work input \(= 4965 - 2562 = 2403\ \mathrm{J}\); \(Q_C = 2562 + 12\,412 = 14\,974\ \mathrm{J}\); \(\beta = 14\,974/2403 = 6.23\).`},
  A('A3Q8', {diff: 4, ans: 'a. 12 atm · b. 5.5 kJ · c. 3.7 kJ · d. 1.8 kJ · e. 32 %',
   fig: R`<svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13"><path d="M50 270V20M50 270h350" stroke="#333" fill="none"/><text x="20" y="30">P (atm)</text><text x="370" y="290">V (m³)</text><path d="M90 40C120 160 200 220 330 235" fill="none" stroke="#0b6b6b" stroke-width="2.5"/><path d="M330 235H90V40" fill="none" stroke="#0b6b6b" stroke-width="2.5"/><circle cx="90" cy="40" r="4"/><circle cx="330" cy="235" r="4"/><circle cx="90" cy="235" r="4"/><text x="98" y="38">a</text><text x="336" y="228">b</text><text x="74" y="252">c</text><text x="160" y="150">adiabatic</text><path d="M50 235h40" stroke="#999" stroke-dasharray="3 3"/><text x="16" y="239">1.5</text><path d="M90 235v35M330 235v35" stroke="#999" stroke-dasharray="3 3"/><text x="70" y="286">0.0020</text><text x="310" y="286">0.0090</text></svg>`,
   note: 'Redrawn: the Canvas figure is not available offline. The corner values (a and c at 0.0020 m³, b and c at 1.5 atm, b at 0.0090 m³) reproduce every accepted answer.',
   sol: R`a. \(P_a = P_b(V_b/V_a)^\gamma = 1.5(4.5)^{1.4} = 12\ \mathrm{atm}\) (12.3).<br>b. Heat in only on c→a (isochoric, P up): \(Q_H = \tfrac{C_v}{R}V\Delta P = 2.5(0.0020)(10.8)(101\,325) = 5.5\ \mathrm{kJ}\).<br>c. b→c is an isobaric compression: \(|Q_C| = \tfrac{C_p}{R}P|\Delta V| = 3.5(1.5\cdot101\,325)(0.0070) = 3.7\ \mathrm{kJ}\).<br>d. \(W = 5.47 - 3.72 = 1.8\ \mathrm{kJ}\). e. \(\eta = 1.75/5.47 = 32\%\).`}),
  {id: 'ep6', kind: 'exam', src: 'Extra Practice, Q6', diff: 4, img: ['img/ep_f6a.webp', 'img/ep_f6b.webp'],
   q: R`A piston-cylinder contains oxygen, O₂, at the following initial conditions: 305 K, 2.00 atm, 4.00 L. Under these conditions, oxygen can be considered an ideal gas. The oxygen undergoes the following processes:<ul><li>The gas is heated isobarically from its initial state to a final temperature of 465 K.</li><li>The gas is then cooled isochorically to a temperature of 275 K.</li><li>The gas is compressed isothermally until its volume returns to 4.00 L.</li><li>The gas is heated isochorically to return to its initial state.</li></ul>(a) Use the graph below to draw the PV diagram for the cycle, indicate the values of pressure (in atm) and volume (in m³) for each state on the axes of the graph.<br>(b) Calculate the heat transfer and work for each of the 4 processes and fill in the following table with your answer, give your answers in joules. Show all of your work.<br>(c) If this piston-cylinder were a heat engine, what would be its thermal efficiency?`,
   ans: 'η ≈ 6.93 %', simg: 'img/ep_s6.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`\(n = PV/RT = 202\,650(0.004\,00)/(8.314\cdot305) = 0.3197\ \mathrm{mol}\). States: 1 (4.00 L, 2.00 atm, 305 K); 2 (6.10 L, 2.00 atm, 465 K); 3 (6.10 L, 1.18 atm, 275 K); 4 (4.00 L, 1.80 atm, 275 K).<br>1→2: \(W = P\Delta V = 425\ \mathrm{J}\), \(Q = nC_p\Delta T = 1489\ \mathrm{J}\).<br>2→3: \(W = 0\), \(Q = nC_v\Delta T = -1263\ \mathrm{J}\).<br>3→4: \(Q = W = nRT\ln(4.00/6.10) = -308\ \mathrm{J}\).<br>4→1: \(W = 0\), \(Q = nC_v\Delta T = 199\ \mathrm{J}\).<br>\(W_{net} = 425 - 308 = 117\ \mathrm{J}\); \(Q_H = 1489 + 199 = 1688\ \mathrm{J}\); \(\eta = 6.93\%\).`}
 ]},

{id: '3.5', title: 'Second law and entropy', lec: 'Lecture 12', sl: 'L12:16-29',
 book: 'UP ch. 4: 43, 45 · CHEM ch. 19: 27',
 notes: R`
<ul><li><b>Spontaneous</b> processes happen on their own (heat flows hot → cold, ice melts at room temperature). Their reverses do not happen without outside work.</li>
<li><b>Second law</b>: no engine converts heat entirely into work (Kelvin–Planck); heat does not flow from cold to hot by itself (Clausius). Equivalently, the entropy of the universe never decreases.</li>
<li>Reversible processes are idealized (infinitely slow, no friction); all real processes are irreversible.</li></ul>
<div class="eq">\(\Delta S = \dfrac{Q_{rev}}{T}\ \text{(constant T)}\qquad \Delta S_{universe} = \Delta S_{system} + \Delta S_{surroundings} \ge 0\)</div>
<ul><li>Entropy is a <b>state function</b> (J/K): ΔS depends only on the end states, even though it is computed along a reversible path.</li>
<li>Isothermal ideal gas: \(\Delta S = Q/T = nR\ln(V_2/V_1)\). Compression gives ΔS &lt; 0 for the gas.</li>
<li>Phase change at its melting or boiling point: \(\Delta S = mL/T\).</li>
<li>A large reservoir keeps its T: \(\Delta S_{res} = -Q/T_{res}\). Heat flowing from hot to cold always gives \(\Delta S_{univ} > 0\).</li>
<li>Entropy measures disorder: gas &gt; liquid &gt; solid; more particles means more entropy.</li></ul>
<div class="warn"><b>Common mistakes:</b> °C in ΔS = Q/T; claiming ΔS of the system must be zero for a reversible process (only ΔS of the universe is zero); calling ΔS path-dependent.</div>`,
 qs: [
  {id: 'l12ic1', kind: 'ic', src: 'Lecture 12, iClicker 1', diff: 1,
   q: R`Let's define a spontaneous process as a process that occurs on its own without any outside assistance. Determine if the following processes are spontaneous or non-spontaneous: a. Ripening of a banana; b. The melting of ice cubes at room temperature and pressure; c. The melting of ice cubes at −10 °C and 1 atm; d. Water at room temperature decomposing into hydrogen and oxygen molecules (H₂(g) and O₂(g)).`,
   ans: 'a. spontaneous · b. spontaneous · c. non-spontaneous · d. non-spontaneous',
   sol: R`Ice only melts above 0 °C at 1 atm. Splitting water needs a continuous energy input (electrolysis); the reverse, burning hydrogen, is the spontaneous direction.`},
  {id: 'pm1b', kind: 'exam', src: 'Practice midterm, Q1(b)', diff: 1, q: R`True or false: The change in entropy of an ideal gas is a path function.`,
   mc: ['True', 'False'], key: 'b', ans: 'False', sol: R`Entropy is a state function; its change depends only on the initial and final states.`},
  {id: 'l12ic3', kind: 'ic', src: 'Lecture 12, iClicker 3', diff: 2,
   q: R`Which of the following statements about entropy are false? Select all that applies.<br>i. The entropy change between two states of a system depends on the amount of heat transferred during the specific path taken between the two states.<br>ii. The entropy of a system can be related to its degree of randomness or disorder.<br>iii. Entropy is a state function.<br>iv. The units of entropy are energy per Kelvin.<br>v. If a system undergoes a reversible process, the entropy change of the system must be zero.`,
   ans: 'i and v are false',
   sol: R`i: ΔS is path independent. v: in a reversible process \(\Delta S_{univ} = 0\), but the system's entropy can change (an isothermal reversible expansion has \(\Delta S_{sys} = nR\ln(V_2/V_1) > 0\)).`},
  A('A3Q11', {diff: 1, ans: '5.76 J/K',
   sol: R`\(\Delta S = nR\ln(V_2/V_1) = 1(8.314)\ln2 = 5.76\ \mathrm{J/K}\). The temperature is not needed.`}),
  {id: 'l12ex2', kind: 'ex', src: 'Lecture 12, Example 2', diff: 1,
   q: R`3.0 moles of an ideal gas undergo an isothermal compression at a temperature of 20 °C during which 1850 J of work is done on the gas. What is the change of entropy of the gas?`,
   ans: '−6.31 J/K', simg: 'L12:26-27',
   sol: R`Isothermal: \(\Delta U = 0\), so \(Q = W = -1850\ \mathrm{J}\). \(\Delta S = Q/T = -1850/293.15 = -6.31\ \mathrm{J/K}\).`},
  {id: 't3q6', kind: 'tut', src: 'Tutorial 3, Q6', diff: 2,
   q: R`One mole of an ideal gas doubles its volume in an isothermal expansion process. Determine the change in entropy of the gas and the temperature of the gas if 1500 J of heat are added to the gas during the process.`,
   ans: 'ΔS = 5.76 J/K, T = 260 K',
   sol: R`\(\Delta S = nR\ln2 = 5.76\ \mathrm{J/K}\). Isothermal: \(\Delta S = Q/T\Rightarrow T = 1500/5.76 = 260\ \mathrm{K}\).`,
   note: 'The tutorial answer sheet prints 5.67 J/K: a digit swap. R ln 2 = 5.76 J/K.'},
  A('A3Q10', {diff: 2, ans: 'a. 428 J/K · b. −392 J/K · c. 35.9 J/K',
   sol: R`a. Melting at 273.15 K: \(\Delta S = mL_f/T = 0.350(334\,000)/273.15 = 428\ \mathrm{J/K}\).<br>b. The source gives up \(Q = 116\,900\) J at 298.15 K: \(\Delta S = -116\,900/298.15 = -392\ \mathrm{J/K}\).<br>c. \(428 - 392 = 35.9\ \mathrm{J/K} > 0\): irreversible, as heat flow across a finite ΔT always is.`}),
  {id: 'g35a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`A 2.00 kg block of copper (c = 390 J/kg·K) at 80.0 °C is dropped into a lake at 15.0 °C. Find the entropy change of the copper, of the lake, and of the universe. (For the copper, which changes temperature, \(\Delta S = mc\ln(T_2/T_1)\).)`,
   ans: 'Copper −159 J/K · lake +176 J/K · universe +17 J/K',
   sol: R`Copper: \(\Delta S = 2.00(390)\ln(288.15/353.15) = 780(-0.2034) = -158.7\ \mathrm{J/K}\).<br>Heat to the lake: \(Q = 2.00(390)(65.0) = 50\,700\ \mathrm{J}\) at constant 288.15 K: \(\Delta S = +176.0\ \mathrm{J/K}\).<br>Universe: \(+17.3\ \mathrm{J/K} > 0\), as required for a spontaneous process.`}
 ]}
]});

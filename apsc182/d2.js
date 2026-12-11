/* Module 2: Gases (Lectures 5–8) */
U({n: 2, id: 'm2', title: 'Gases', lec: 'Lectures 5–8', topics: [

{id: '2.1', title: 'Pressure and manometers', lec: 'Lecture 5', sl: 'L5:1-21',
 book: 'CHEM ch. 10: 3, 5, 17, 23, 25, 27 (Lecture 5)',
 notes: R`
<div class="eq">\(P = \dfrac{F_\perp}{A}\qquad P = P_0 + \rho g h\qquad P_{abs} = P_{atm} + P_{gauge}\)</div>
<ul><li>Units: 1 atm = 101.325 kPa = 760 mmHg; 1 bar = 100 kPa; 1 Pa = 1 N/m².</li>
<li>Pressure in a static liquid depends only on depth, not on the shape of the container. Connected vessels fill to the same level.</li>
<li>Points at the same height in the same continuous fluid have the same pressure. This is the rule for every manometer.</li>
<li>Gas columns: the \(\rho g h\) of a gas over 1 m is negligible (air ≈ 12 Pa/m), so the gas pressure is the same throughout the gas.</li></ul>
<h4>Manometers</h4>
<ul><li><b>Closed-end</b> (vacuum above the liquid in the closed arm): \(P_{gas} = \rho g h\), the height difference.</li>
<li><b>Open-end</b>: \(P_{gas} = P_{atm} + \rho g h\) if the liquid is pushed down on the gas side (gas pressure higher), \(P_{gas} = P_{atm} - \rho g h\) if the liquid is higher on the gas side.</li>
<li><b>Several fluids</b>: start from a known pressure and walk along the tube: add \(\rho g h\) going <i>down</i> through a fluid, subtract going <i>up</i>.</li>
<li>Barometer: \(P_{atm} = \rho_{Hg} g h\), with h ≈ 760 mm at sea level.</li></ul>
<div class="warn"><b>Common mistakes:</b> mixing gauge and absolute pressure (a tire gauge reads gauge pressure; the ideal gas law needs absolute); adding \(\rho g h\) with the wrong sign; using cm instead of m.</div>`,
 qs: [
  {id: 'l5ic1', kind: 'ic', src: 'Lecture 5, iClicker 1 and 2', diff: 1, img: 'L5:3', q: '',
   ans: 'Option E (“other”): the water level is the same in every vase.',
   sol: R`The vases are connected, so the water is one continuous fluid. Pressure depends only on depth (\(P = P_0 + \rho g h\)), and the open surfaces are all at \(P_{atm}\), so every surface sits at the same height whatever the shape of the vase. The instructor's annotation on the repeated question (slide 14) reads: “The water level will be the same everywhere.”`},
  {id: 'l5ex2', kind: 'ex', src: 'Lecture 5, Example 2', diff: 1,
   q: R`An open-ended manometer is built using glycerin as a fluid and it is used to measure the pressure in a horizontal duct where air flows under pressure. The hole in the duct where the manometer is attached is 1.00 m higher than the glycerin surface in the manometer and shows a pressure that is 0.250 m of glycerin higher than atmospheric pressure. Assuming an atmospheric pressure of 101 kPa, find the absolute pressure of the air in the duct. \(\rho_{glycerin} = 1{,}260\ \mathrm{kg/m^3}\), g = 9.81 m/s²`,
   ans: '≈ 104 kPa', simg: 'L5:21',
   sol: R`\(P_{gas} = P_0 + \rho g h = 101\times10^{3} + 1260(9.81)(0.250) = 101\times10^3 + 3090 = 104\ \mathrm{kPa}\). The 1.00 m of air between the duct and the glycerin adds only about 12 Pa, so it is neglected.`},
  {id: 'l5ex1', kind: 'ex', src: 'Lecture 5, Example 1', diff: 2,
   q: R`A research submersible vessel is designed to operate at depths of up to 2,000 m below the surface of the ocean. The vessel uses compressed air tanks to force water out of its ballast tanks and increase buoyancy when resurfacing. To ensure that air can flow into the ballast tanks at the vessel's maximum operating depth, the air inside the compressed tanks must have an absolute pressure greater than the total water pressure at this depth. What minimum pressure should the compressed air tanks be charged to? \(\rho_{sea\ water} = 1{,}027\ \mathrm{kg/m^3}\); g = 9.81 m/s²`,
   ans: 'Water pressure at 2000 m ≈ 20.2 MPa (absolute); the annotated solution doubles this as a safety margin: ≈ 40.5 MPa.', simg: 'L5:16-17',
   sol: R`\(P_h = P_0 + \rho g h = 100\times10^{3} + 1027(9.81)(2000) = 100\times10^3 + 2.015\times10^{7} = 2.02\times10^{7}\ \mathrm{Pa}\).<br>The tanks must exceed 20.2 MPa; in class the tanks were sized at twice the water pressure, \(2P_h \approx 40.5\ \mathrm{MPa}\).`},
  A('A2Q1', {diff: 2, ans: '35.1 kPa',
   fig: R`<svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14"><circle cx="80" cy="200" r="50" fill="#dfe9f5" stroke="#333"/><text x="80" y="205" text-anchor="middle">Gas</text><path d="M130 200h60v70h80V30" fill="none" stroke="#333" stroke-width="2"/><path d="M130 216h44v70h112V30" fill="none" stroke="#333" stroke-width="2"/><path d="M270 30h16" stroke="#333" stroke-width="2"/><rect x="190" y="200" width="16" height="70" fill="#9aa2aa"/><rect x="190" y="270" width="96" height="16" fill="#9aa2aa"/><rect x="270" y="95" width="16" height="191" fill="#9aa2aa"/><text x="300" y="62" font-size="13">vacuum (closed end)</text><path d="M320 95v105" stroke="#c33" stroke-width="1.5" marker-start="url(#b)" marker-end="url(#b)"/><path d="M286 95h40M206 200h120" stroke="#c33" stroke-dasharray="4 3"/><text x="328" y="152" fill="#c33">h = 26.4 cm</text><defs><marker id="b" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#c33"/></marker></defs></svg>`,
   note: 'The Canvas figure is not available offline. This redrawn diagram uses the height difference h = 26.4 cm that matches the accepted answer; the original drawing may look different.',
   sol: R`In a closed-end manometer the closed arm holds a vacuum, so \(P_{gas} = \rho g h = 13\,546(9.81)(0.264) = 3.51\times10^{4}\ \mathrm{Pa} = 35.1\ \mathrm{kPa}\). The air temperature, atmospheric pressure and molar mass are not needed.`}),
  {id: 'ep4', kind: 'exam', src: 'Extra Practice, Q4', diff: 3, img: 'img/ep_f4.webp',
   q: R`A gas line is connected to a pressure gauge through a double-U manometer pictured in the figure below. The pressure gauge indicates a pressure of 370 kPa, what is the pressure of the gas? Densities: \(\rho_{oil} = 795\), \(\rho_{water} = 1000\), \(\rho_{Hg} = 13590\ \mathrm{kg/m^3}\)`,
   ans: '≈ 356 kPa (gauge)', simg: 'img/ep_s4.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`Walk from the gauge to the pipe: \(P_{gas} = P_1 - \rho_w g(0.45) + \rho_{oil} g(0.50) - \rho_{Hg} g(0.10)\)<br>\(= 370\,000 - 4415 + 3899 - 13\,332 = 356\times10^{3}\ \mathrm{Pa}\).`},
  {id: 'g21a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`An open-end mercury manometer (\(\rho = 13\,600\ \mathrm{kg/m^3}\)) is attached to a tank of gas. The mercury stands 18.0 cm <i>higher</i> in the arm connected to the tank than in the open arm. The barometer reads 752 mmHg. (a) Is the tank pressure above or below atmospheric? (b) Find the absolute pressure in kPa. (c) What would a gauge on the tank read?`,
   ans: '(a) below · (b) 76.3 kPa · (c) −24.0 kPa (a vacuum of 24.0 kPa)',
   sol: R`(a) The liquid is pushed up towards the tank, so the tank pushes less than the atmosphere: below atmospheric.<br>(b) \(P_{atm} = 752/760 \times 101.325 = 100.3\ \mathrm{kPa}\). \(P = P_{atm} - \rho g h = 100.3 - 13\,600(9.81)(0.180)/1000 = 100.3 - 24.0 = 76.3\ \mathrm{kPa}\).<br>(c) Gauge = absolute − atmospheric = −24.0 kPa.`}
 ]},

{id: '2.2', title: 'Gas laws and the ideal gas law', lec: 'Lectures 5–6', sl: ['L5:22-28', 'L6:1-13'],
 book: 'CHEM ch. 10: 7, 31, 33, 39, 47',
 notes: R`
<div class="eq">\(PV = nRT\qquad PV = mR_{specific}T,\ R_{specific} = R/M\qquad PV = Nk_BT\)</div>
<div class="eq">\(\dfrac{P_1V_1}{n_1T_1} = \dfrac{P_2V_2}{n_2T_2}\quad\) Boyle \(P \propto 1/V\), Charles \(V\propto T\), Gay-Lussac \(P\propto T\), Avogadro \(V\propto n\)</div>
<ul><li>R = 8.314 J/mol·K = 8.314 m³·Pa/mol·K = 0.08314 bar·L/mol·K. Match the units: Pa with m³, bar with L.</li>
<li><b>Always kelvin and absolute pressure.</b> Doubling °C does not double T.</li>
<li>Molar volume at STP (0 °C, 1 atm): 22.4 L/mol.</li>
<li>Strategy: list the states, mark what is constant, cancel it, and solve. For leaks, compute \(n\) before and after.</li></ul>
<h4>Connected containers</h4>
<div class="key">When a valve opens, the <b>pressure</b> equalizes; the moles split so that \(P\) is equal everywhere. If the containers are held at different temperatures, write \(n_i = PV_i/RT_i\) and use conservation of total moles.</div>
<div class="warn"><b>Common mistakes:</b> gauge pressure in \(PV = nRT\); V in L with R = 8.314; forgetting the piston's weight sets the gas pressure (\(P = P_{atm} + mg/A\)).</div>`,
 qs: [
  {id: 'l5ic3', kind: 'ic', src: 'Lecture 5, iClicker 3', diff: 1,
   q: R`A gas is contained inside a flexible but impermeable membrane with a volume of 1.00 L and a temperature of 25 °C. If the gas is heated until it reaches a temperature of 50 °C, what volume will it occupy.`,
   mc: ['0.923 L', '1.00 L', '1.08 L', '2.00 L'], key: 'c', ans: 'c. 1.08 L',
   sol: R`Charles' law with kelvins: \(V_2 = 1.00(323.15/298.15) = 1.08\ \mathrm{L}\). Answer d is the trap of using °C.`},
  {id: 'l5ic4', kind: 'ic', src: 'Lecture 5, iClicker 4', diff: 1,
   q: R`You have a gas at 25 °C confined to in a piston-cylinder. Which of the following action would double the gas pressure.`,
   mc: ['Lifting up the piston to double the volume of the gas while keeping the temperature constant.', 'Heating the gas so that is temperature rises from 25 to 50 °C.', 'Pushing down on the piston to halve the volume while keeping the temperature constant.', 'Any of a,b or c would result in the pressure of the gas being double.'], key: 'c', ans: 'c',
   sol: R`Boyle: halving V doubles P. (a) halves P; (b) multiplies P by only 323/298 = 1.08.`},
  {id: 'l6ic1', kind: 'ic', src: 'Lecture 6, iClicker 1', diff: 1,
   q: R`Which of the following statements are false? Select all that applies.`,
   mc: ['A given gas can mix in all proportion with any other gas.', 'Gases are incompressible.', 'Gases can be molecular or atomic substances.', 'If you increase the pressure of a fixed amount of gas while keeping the temperature constant, the volume must increase.', 'If you plot V vs 1/n for a gas at constant T and P, you will get a straight line with a positive slope.'], key: 'b,d,e',
   ans: 'b, d and e are false',
   sol: R`b: gases are highly compressible. d: at constant T, raising P <i>decreases</i> V (Boyle). e: \(V\propto n\), so V vs n is a line; V vs 1/n is a hyperbola.`},
  {id: 'mq1', kind: 'exam', src: 'Midterm Q&A, Q1', diff: 1,
   q: R`The volume inside a piston-cylinder is 0.57 L and the pressure is 2.1 bar. The piston-cylinder is sealed. The piston is pulled back until the volume in the cylinder is 2.55 L. The gas is in thermal equilibrium with the surroundings throughout the process. What is the final pressure of the gas?`,
   ans: '0.47 bar', simg: 'img/mq_s1.webp', slab: 'Official solution (Midterm Q&A solutions)',
   sol: R`Sealed and in thermal equilibrium with the surroundings: n and T constant, Boyle's law. \(P_2 = P_1V_1/V_2 = 2.1(0.57)/2.55 = 0.47\ \mathrm{bar}\).`},
  {id: 'l6ex1', kind: 'ex', src: 'Lecture 6, Example 1', diff: 1,
   q: R`An inflated balloon has a volume of 6.0 L at sea level where the atmospheric pressure is 1.0 atm. The balloon is allowed to ascend until the atmospheric pressure is 0.45 atm. During the ascent, the temperature of the gas in the balloon decreases from 22 °C to −21 °C. Calculate the volume of the balloon at its final altitude.`,
   ans: '11 L (11.4 L)', simg: 'L6:10-11',
   sol: R`Sealed balloon, n constant: \(V_2 = V_1\dfrac{P_1}{P_2}\dfrac{T_2}{T_1} = 6.0\cdot\dfrac{1.0}{0.45}\cdot\dfrac{252.15}{295.15} = 11.4\ \mathrm{L}\).`},
  A('A2Q2', {diff: 1, ans: '−18 °C',
   sol: R`\(T_2 = T_1\dfrac{P_2V_2}{P_1V_1} = 300.15\cdot\dfrac{0.340(5.0\times10^3)}{1.00(2.0\times10^3)} = 255\ \mathrm{K} = -18\ ^{\circ}\mathrm{C}\).`}),
  A('A2Q6', {diff: 2, ans: 'P vs T: nR/V · V vs T: nR/P · P/T vs n: R/V · PV vs nT: R',
   fig: R`<svg viewBox="0 0 560 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13"><g fill="none" stroke="#333"><path d="M20 120h110M20 120V20"/><path d="M160 120h110M160 120V20"/><path d="M300 120h110M300 120V20"/><path d="M440 120h110M440 120V20"/></g><g stroke="#0b6b6b" stroke-width="2.5"><path d="M20 120L120 35"/><path d="M160 120L260 55"/><path d="M300 120L400 45"/><path d="M440 120L540 30"/></g><text x="75" y="140" text-anchor="middle">T</text><text x="6" y="70">P</text><text x="215" y="140" text-anchor="middle">T</text><text x="146" y="70">V</text><text x="355" y="140" text-anchor="middle">n</text><text x="270" y="70">P/T</text><text x="495" y="140" text-anchor="middle">nT</text><text x="408" y="70">PV</text></svg>`,
   note: 'Plots redrawn from the plot titles (the Canvas figure is not available offline).',
   sol: R`Rearrange \(PV = nRT\) as y = (slope)·x: \(P = \tfrac{nR}{V}T\); \(V = \tfrac{nR}{P}T\); \(\tfrac{P}{T} = \tfrac{R}{V}n\); \(PV = R(nT)\).`}),
  A('A2Q4', {diff: 2, ans: '98.4 g',
   sol: R`Convert to absolute pressures: \(P_1 = 401\) kPa, \(P_2 = 281\) kPa.<br>\(n_1 = \dfrac{401\times10^3(0.0750)}{8.314(310.15)} = 11.66\ \mathrm{mol}\), \(n_2 = \dfrac{281\times10^3(0.0750)}{8.314(295.15)} = 8.59\ \mathrm{mol}\).<br>Leaked: \(3.08\ \mathrm{mol}\times32.0\ \mathrm{g/mol} = 98.4\ \mathrm{g}\).`}),
  {id: 'pm9', kind: 'exam', src: 'Practice midterm, Q9', diff: 2, marks: 8,
   q: R`A rigid tank contains 1 m³ of nitrogen (N₂) at 600 kPa and 400 K. Accidentally, someone lets 0.6 kg of nitrogen flow out of the tank. What is the pressure of gas in the tank after the nitrogen flows out assuming that the temperature of the gas inside the tank stays constant? (\(M_{N_2} = 28\) g/mol)`,
   ans: 'n₁ = 180 mol, n₂ = 159 mol, P₂ = 529 kPa',
   sol: R`\(n_1 = PV/RT = 600\times10^3(1)/(8.314\cdot400) = 180.4\ \mathrm{mol}\). Removed: \(600/28 = 21.4\ \mathrm{mol}\), so \(n_2 = 159.0\ \mathrm{mol}\).<br>\(P_2 = n_2RT/V = 159.0(8.314)(400)/1 = 529\ \mathrm{kPa}\) (or \(P_2 = P_1 n_2/n_1\)).`},
  {id: 't2q2', kind: 'tut', src: 'Tutorial 2, Q2', diff: 3,
   q: R`Two evacuated bulbs of equal volume are connected by a tube of negligible volume. One of the bulbs is placed in a constant-temperature bath at 225 K and the other bulb is placed in a constant-temperature bath at 350 K. Exactly 1 mol of an ideal gas is injected into the system. Calculate the final number of moles of gas in each bulb.`,
   ans: '0.609 mol in the 225 K bulb, 0.391 mol in the 350 K bulb',
   sol: R`Same P and V in both bulbs, so \(n_1T_1 = n_2T_2\): \(n_1(225) = n_2(350)\) with \(n_1 + n_2 = 1\).<br>\(n_1 = 350/575 = 0.609\ \mathrm{mol}\) (cold bulb), \(n_2 = 0.391\ \mathrm{mol}\). The colder bulb holds more gas.`},
  A('A2Q8', {diff: 3, ans: '2.0e5 Pa',
   fig: R`<svg viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14"><rect x="20" y="45" width="90" height="70" rx="8" fill="#dfe9f5" stroke="#333"/><rect x="190" y="15" width="230" height="130" rx="8" fill="#dfe9f5" stroke="#333"/><path d="M110 80h80" stroke="#333" stroke-width="6"/><circle cx="150" cy="80" r="9" fill="#fff" stroke="#333" stroke-width="2"/><path d="M144 74l12 12" stroke="#333" stroke-width="2"/><text x="65" y="76" text-anchor="middle">A</text><text x="65" y="96" text-anchor="middle" font-size="12">300.0 K</text><text x="305" y="70" text-anchor="middle">B (4 × volume of A)</text><text x="305" y="92" text-anchor="middle" font-size="12">400.0 K</text><text x="150" y="108" text-anchor="middle" font-size="12">valve</text></svg>`,
   note: 'Redrawn from the question text (the Canvas figure is not available offline).',
   sol: R`Moles are conserved and each container keeps its own temperature: \(\dfrac{P_AV}{R(300)} + \dfrac{P_B(4V)}{R(400)} = P_f\left(\dfrac{V}{R(300)} + \dfrac{4V}{R(400)}\right)\).<br>\(\dfrac{5.0\times10^5}{300} + \dfrac{4(1.0\times10^5)}{400} = P_f\left(\dfrac{1}{300} + \dfrac{4}{400}\right) \Rightarrow 2667 = P_f(0.013\,33) \Rightarrow P_f = 2.0\times10^{5}\ \mathrm{Pa}\).`}),
  A('A2Q7', {diff: 4, ans: 'a. 0.663 m · b. 0.231 m · c. 0.53 mol',
   fig: R`<svg viewBox="0 0 300 280" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13"><rect x="60" y="20" width="180" height="14" fill="#8a8f96"/><text x="150" y="14" text-anchor="middle">platform (load goes here)</text><rect x="140" y="34" width="20" height="46" fill="#8a8f96"/><rect x="90" y="80" width="120" height="14" fill="#555"/><path d="M85 60v200h130V60" fill="none" stroke="#333" stroke-width="3"/><rect x="88" y="94" width="124" height="164" fill="#dfe9f5"/><text x="150" y="180" text-anchor="middle">air, 20.0 °C</text><path d="M30 260h55M215 240h50" stroke="#333" stroke-width="3"/><text x="10" y="252" font-size="11">intake</text><text x="238" y="232" font-size="11">exhaust</text><path d="M250 94v164" stroke="#c33" marker-start="url(#c)" marker-end="url(#c)"/><text x="255" y="180" fill="#c33">h</text><text x="150" y="276" text-anchor="middle" font-size="12">radius 10.0 cm</text><defs><marker id="c" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#c33"/></marker></defs></svg>`,
   note: 'Redrawn from the question text (the Canvas figure is not available offline).',
   sol: R`\(A = \pi(0.100)^2 = 0.031\,42\ \mathrm{m^2}\).<br>a. Piston equilibrium: \(P = P_{atm} + mg/A = 101\,325 + 50.0(9.81)/0.031\,42 = 116\,940\ \mathrm{Pa}\). \(V = nRT/P = 1.00(8.314)(293.15)/116\,940 = 0.020\,84\ \mathrm{m^3}\), \(h = V/A = 0.663\ \mathrm{m}\).<br>b. \(P_2 = 101\,325 + 250.0(9.81)/0.031\,42 = 179\,390\ \mathrm{Pa}\). Isothermal: \(h_2 = h_1P_1/P_2 = 0.432\ \mathrm{m}\). Drop: \(0.663 - 0.432 = 0.231\ \mathrm{m}\).<br>c. Back to \(V_1\) at \(P_2\): \(n = P_2V_1/RT = 179\,390(0.020\,84)/(8.314\cdot293.15) = 1.53\ \mathrm{mol}\). Add \(0.53\ \mathrm{mol}\).`})
 ]},

{id: '2.3', title: 'Gas mixtures, partial pressure and humidity', lec: 'Lectures 6–7', sl: ['L6:14-29', 'L7:1-4'],
 book: 'CHEM ch. 10: 61, 67, 69, 100',
 notes: R`
<div class="eq">\(P_{tot} = \sum P_i,\quad P_A = \dfrac{n_ART}{V_{tot}} = \chi_A P_{tot},\quad \chi_A = \dfrac{n_A}{n_{tot}},\quad \sum\chi_i = 1\)</div>
<ul><li>Dalton: each gas behaves as if it were alone in the container. Mole fraction = pressure fraction = volume fraction (“% by volume” = mol %).</li>
<li>Adding gas B to a rigid container at constant T raises \(P_{tot}\) but leaves \(P_A\) unchanged (\(n_A\), V and T are unchanged), even though \(\chi_A\) drops.</li>
<li><b>Gas collected over water:</b> \(P_{atm} = P_{gas} + P_{H_2O}(T)\) when the water levels inside and outside match. Subtract the vapor pressure of water at that temperature.</li></ul>
<h4>Humidity</h4>
<div class="eq">\(RH = \dfrac{P_{H_2O}}{P_{vapor}(T)}\times100\%\)</div>
<ul><li>The vapor pressure \(P_{vapor}(T)\) rises steeply with T (0.611 kPa at 0 °C, 2.34 kPa at 20 °C, 101.3 kPa at 100 °C).</li>
<li>Heating air at constant pressure keeps \(P_{H_2O}\) but raises \(P_{vapor}\), so <b>RH drops</b>: heated winter air is dry. Cooling it to the dew point makes RH = 100 % and water condenses.</li>
<li>Cooling a mixture until the water condenses: the remaining water vapor pressure is at most \(P_{vapor}(T)\); the other gases follow \(P\propto T\) at constant V.</li></ul>
<div class="warn"><b>Common mistakes:</b> mole fractions from masses instead of moles; forgetting to subtract the water vapor pressure; thinking RH rises when air is heated.</div>`,
 qs: [
  {id: 'pm1c', kind: 'exam', src: 'Practice midterm, Q1(c)', diff: 1, q: R`True or false: Relative humidity increases when temperature increases at constant pressure.`,
   mc: ['True', 'False'], key: 'b', ans: 'False',
   sol: R`The partial pressure of water stays the same but the vapor pressure \(P_{vapor}(T)\) increases with temperature, so \(RH = P_{H_2O}/P_{vapor}\) decreases.`},
  {id: 'l6ic2', kind: 'ic', src: 'Lecture 6, iClicker 2', diff: 1,
   q: R`Fill in the blanks: a rigid cylinder with a volume of 15 L and a total pressure of \(2.0\times10^6\) Pa contains 95% mol N₂ and 5% mol H₂. If 12 g of H₂ is injected into the cylinder while the temperature is held constant, the total pressure will ___A___ and the partial pressure of N₂ will ___B___.`,
   mc: ['A: increase, B: increase', 'A: increase, B: not change', 'A: not change, B: increase', 'A: not change, B: not change', 'A: increase, B: decrease'], key: 'b', ans: '2. A: increase, B: not change',
   sol: R`\(P_{tot} = n_{tot}RT/V\) rises with \(n_{tot}\). \(P_{N_2} = n_{N_2}RT/V\): none of \(n_{N_2}\), T or V changes. (The mole fraction of N₂ drops, but \(P_{tot}\) rises by exactly the compensating amount.)`},
  {id: 'l6ex1b', kind: 'ex', src: 'Lecture 6, Example 1 (gas mixtures)', diff: 1,
   q: R`A 4 L container is filled with 1.25 g of Argon (Ar), 1.25 g of carbon monoxide (CO) and 1.25 g of methane (CH₄). The gas mixture is at a temperature of 375 °C. Find:<br>a. The mole fractions of each gas<br>b. The partial pressure of each gas<br>c. The total pressure`,
   ans: 'a. χ(Ar) = 0.203, χ(CO) = 0.290, χ(CH₄) = 0.507 · b. 42.2, 60.1, 105 kPa · c. 207 kPa', simg: 'L6:19-22',
   sol: R`n: Ar 1.25/39.95 = 0.031 29; CO 1.25/28.01 = 0.044 63; CH₄ 1.25/16.04 = 0.077 93 mol; total 0.153 85 mol.<br>a. χ = 0.203, 0.290, 0.507.<br>c. \(P_{tot} = nRT/V = 0.153\,85(8.314)(648.15)/0.004 = 2.07\times10^{5}\ \mathrm{Pa}\).<br>b. \(P_i = \chi_iP_{tot}\): 42.2, 60.1, 105 kPa.`},
  {id: 'l6ex2', kind: 'ex', src: 'Lecture 6, Example 2 (finished in Lecture 7)', diff: 2,
   q: R`If 81.2 mL of O₂ is collected over water at a temperature of 23 °C and an atmospheric pressure of 100.1 kPa. What is the pressure of the O₂ and how many moles of O₂ were collected? Recall from previous lectures: when the water level inside and outside the collection flask, the pressure of the gas is equal to the atmospheric pressure. (Vapor pressure of water at 23 °C: 2.81 kPa)`,
   ans: 'P(O₂) = 97.3 kPa, n = 3.21 × 10⁻³ mol', simg: 'L7:2-4',
   sol: R`\(P_{O_2} = P_{atm} - P_{H_2O} = 100.1 - 2.81 = 97.3\ \mathrm{kPa}\).<br>\(n = PV/RT = 97.3\times10^3(81.2\times10^{-6})/(8.314\cdot296.15) = 3.21\times10^{-3}\ \mathrm{mol}\).`},
  {id: 't2q1', kind: 'tut', src: 'Tutorial 2, Q1', diff: 2,
   q: R`On a winter day when the air temperature is 0 °C, the relative humidity is measured at 50%. Outside air comes inside your house which is heated to a temperature of 20 °C. What is the relative humidity of the air inside the room? Can you use the results of this problem to explain why air is so dry in the winter? (Vapor pressure of water: 0.611 kPa at 0 °C, 2.339 kPa at 20 °C)`,
   ans: '13 %',
   sol: R`\(P_{H_2O} = 0.50(0.611) = 0.306\ \mathrm{kPa}\), unchanged when the air is heated. Indoors: \(RH = 0.306/2.339 = 13\%\). Cold air can hold very little water; heated, it becomes very dry.`},
  A('A2Q3', {diff: 2, ans: 'a. 112 kPa · b. 1.00e02 kPa · c. 0.106',
   sol: R`b. \(P_{Ar} = 752/7.5 = 100\ \mathrm{kPa}\) (unchanged by adding benzene).<br>\(n_{C_6H_6} = 0.728/78.11 = 9.32\times10^{-3}\) mol; \(P_{C_6H_6} = nRT/V = 9.32\times10^{-3}(8.314)(308.15)/0.00200 = 11.9\ \mathrm{kPa}\).<br>a. \(P_{tot} = 100 + 11.9 = 112\ \mathrm{kPa}\). c. \(\chi = 11.9/112 = 0.106\).`}),
  {id: 'ep2', kind: 'exam', src: 'Extra Practice, Q2', diff: 2,
   q: R`A 5.00 L diving tank is charged with 75.0 g of oxygen (O₂) and 25.0 g of helium (He). What are the mole fractions, partial pressures, and total pressure at 25 °C.`,
   ans: 'χ(O₂) = 0.273, χ(He) = 0.727; P(O₂) ≈ 1.16 MPa, P(He) ≈ 3.10 MPa; P(total) ≈ 4.26 MPa', simg: 'img/ep_s2.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`\(n_{O_2} = 75.0/32.00 = 2.344\), \(n_{He} = 25.0/4.003 = 6.245\); total 8.589 mol.<br>\(P_{tot} = 8.589(8.314)(298.15)/0.00500 = 4.26\times10^{6}\ \mathrm{Pa}\); \(P_{O_2} = 0.273P_{tot} = 1.16\ \mathrm{MPa}\), \(P_{He} = 3.10\ \mathrm{MPa}\).`},
  {id: 'fq3', kind: 'exam', src: 'Final Q&A, Q3', diff: 2,
   q: R`A rigid vessel containing a 3:1 mol ratio of carbon dioxide and water vapor is held at 200 °C and has a total pressure of 2.00 atm. The vessel is cooled to 10 °C and all the water condenses. Assuming the volume of the resulting liquid water is negligible, what is the final pressure of carbon dioxide? Carbon dioxide can be assumed to be an ideal gas.`,
   ans: '90.95 kPa',
   sol: R`\(P_{CO_2} = \tfrac34(2.00) = 1.50\ \mathrm{atm}\) at 473.15 K. Rigid vessel, n and V constant: \(P_2 = 1.50(283.15/473.15) = 0.898\ \mathrm{atm} = 90.95\ \mathrm{kPa}\).`},
  {id: 't2q3', kind: 'tut', src: 'Tutorial 2, Q3', diff: 3,
   q: R`Gas cylinder A has a volume of 48.2 L and contains nitrogen gas (N₂) at a pressure of 8.35 atm and a temperature of 25 °C. Gas cylinder B has an unknown volume and contains helium gas (He) at 9.50 atm and 25 °C. When the two cylinders are connected and the gases mix, the pressure in each cylinder is 8.71 atm. What is the volume of cylinder B?`,
   ans: '≈ 22 L (the answer sheet lists 23 L)',
   sol: R`At constant T, \(\sum P_iV_i\) is conserved: \(8.35(48.2) + 9.50V_B = 8.71(48.2 + V_B)\).<br>\(402.5 + 9.50V_B = 419.8 + 8.71V_B \Rightarrow 0.79V_B = 17.35 \Rightarrow V_B = 22.0\ \mathrm{L}\).`,
   note: 'The tutorial answer sheet gives 23 L. With the numbers in the question the result is 22.0 L; it is very sensitive to rounding because 9.50 − 8.71 is small. Expect 22–23 L.'}
 ]},

{id: '2.4', title: 'Kinetic molecular theory and heat capacity of gases', lec: 'Lectures 7–8', sl: ['L7:5-34', 'L8:1-16'],
 book: 'UP ch. 2: 39, 51, 59 · CHEM ch. 10: 9, 75, 77, 83',
 notes: R`
<p><b>KMT postulates:</b> molecules are in constant random motion; their own volume is negligible; no attractive or repulsive forces; collisions are elastic; average kinetic energy is proportional to absolute temperature.</p>
<div class="eq">\(KE_{avg} = \tfrac32 nRT\ \text{(per sample)} = \tfrac32 k_BT\ \text{(per molecule)}\)</div>
<div class="eq">\(v_{mp} = \sqrt{\dfrac{2RT}{M}} < v_{avg} = \sqrt{\dfrac{8RT}{\pi M}} < v_{rms} = \sqrt{\dfrac{3RT}{M}}\qquad M\ \text{in kg/mol!}\)</div>
<ul><li>Same T means the same average KE for every gas; lighter molecules move faster. Speed distributions of light gases (and of hot gases) are broader and peak at higher speed.</li>
<li>Pressure comes from wall collisions. Isothermal compression: same speed, but molecules hit the walls more often (shorter distance between walls, more molecules per area).</li>
<li>Graham's law: \(\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}}\) (effusion rates).</li>
<li>Gases with low M near escape speed leak out of the atmosphere (H₂, He).</li></ul>
<h4>Heat capacity of an ideal gas (equipartition)</h4>
<div class="eq">\(C_v = \tfrac{d}{2}R:\ d = 3\ \text{(monatomic)},\ d = 5\ \text{(diatomic near room T)}\qquad C_p = C_v + R\qquad \gamma = C_p/C_v\)</div>
<ul><li>Monatomic: \(C_v = 12.47\), \(\gamma = 5/3\). Diatomic: \(C_v = 20.79\ \mathrm{J/mol\cdot K}\), \(\gamma = 1.40\). Vibration adds degrees of freedom only at high T.</li>
<li>Rigid container: \(Q = nC_v\Delta T\). Mixtures: \(Q = \left(\sum n_iC_{v,i}\right)\Delta T\).</li></ul>
<div class="warn"><b>Common mistakes:</b> M in g/mol inside the square root; \(C_p\) for a rigid tank; thinking the heavier gas has more KE.</div>`,
 qs: [
  {id: 'pm1a', kind: 'exam', src: 'Practice midterm, Q1(a)', diff: 1, q: R`True or false: The molecules of a gas at rest are in constant motion and the molecules all move at the same speed.`,
   mc: ['True', 'False'], key: 'b', ans: 'False', sol: R`They are in constant motion, but with a distribution of speeds (Maxwell–Boltzmann). Only the average KE is fixed by T.`},
  {id: 'l8ic1', kind: 'ic', src: 'Lecture 8, iClicker 1', diff: 1, q: R`Which of the following statement corresponds to an assumption of the KMT?`,
   mc: ['Larger gas molecules take up more volume than smaller gas molecules.', 'Gas molecules lose energy every time they collide with something. Over time, the molecules will stop moving.', 'Gas molecules neither attract nor repel each other.', 'At a given temperature, all the molecules have the same speed.'], key: 'c', ans: 'c',
   sol: R`KMT assumes no intermolecular forces, negligible molecular volume (so a is not an assumption), elastic collisions (not b) and a distribution of speeds (not d).`},
  {id: 'l7ic1', kind: 'ic', src: 'Lecture 7, iClicker 1', diff: 1, img: 'L7:20', q: '',
   ans: 'a. E (lowest molar mass) · b. A (highest molar mass), as marked on the annotated slide',
   sol: R`At the same temperature all gases have the same average KE, so \(v \propto 1/\sqrt{M}\). The lightest gas has the broadest distribution peaking at the highest speed; the heaviest has the narrowest, peaking at the lowest speed.`},
  {id: 'l7ic2', kind: 'ic', src: 'Lecture 7, iClicker 2', diff: 1,
   q: R`A gas is contained in a closed piston-cylinder apparatus. If the cylinder is raised so that the enclosed volume of the gas doubles but the temperature is kept constant, which of the following statements are true?`,
   mc: ['The pressure of the gas will decrease.', 'The average kinetic energy of the gas molecules will decrease.', 'The rate of collisions with the cylinder walls will decrease.'], key: 'a,c', ans: 'a and c',
   sol: R`Constant T means constant average KE (b is false). The molecules travel farther between wall hits and are spread over more wall area, so the collision rate and the pressure drop.`},
  {id: 'l22q12', kind: 'exam', src: 'Lecture 22 review, Q12', diff: 1,
   q: R`A gas is held at constant temperature in a cylinder with a movable piston. The piston is pushed in, which cuts the gas's volume in half, and the pressure doubles. According to kinetic molecular theory, which statement best explains why the pressure increases?`,
   mc: ['The molecules move faster in the smaller volume, so each one hits the walls with more force.', 'The molecules are closer together, so they collide with each other more often, and those collisions create the extra pressure.', 'The molecules have the same average speed, but each one has less distance to travel between walls, so collisions with the walls happen more often.', 'Compressing the gas pushes the molecules into the walls, so each molecule\'s own volume adds to the pressure.'], key: 'c', ans: 'c',
   sol: R`Same T, same speed; pressure only comes from wall collisions, which become twice as frequent.`},
  {id: 'l7ex1', kind: 'ex', src: 'Lecture 7, Example 1', diff: 2,
   q: R`A sample of O₂ gas initially at STP is compressed to a smaller volume at constant temperature. What effect does this change have on:<br>a. The average kinetic energy of the molecules.<br>b. Their average speed.<br>c. The number of collisions they make with the container wall per unit time.<br>d. The number of collisions they make with a unit area of container wall per unit time.<br>e. The pressure.`,
   ans: 'a. no change · b. no change · c. increases · d. increases · e. increases', simg: 'L7:16-17',
   sol: R`a, b: fixed by T and M. c, d: the same molecules have less distance to cover and a smaller wall area, so they hit the walls more often and more often per unit area. e: pressure increases (Boyle).`},
  A('A2Q5', {diff: 2, ans: '1.1e3 m/s (1100 m/s)',
   sol: R`Rigid container of a monatomic gas: all added energy goes into translational KE, \(KE = \tfrac12 m_{tot}v_{rms}^2\).<br>\(m_{tot} = 3.00(0.00400) = 0.0120\) kg. \(KE_1 = \tfrac12(0.0120)(900.0)^2 = 4860\ \mathrm{J}\); \(KE_2 = 7260\ \mathrm{J}\).<br>\(v_2 = \sqrt{2(7260)/0.0120} = 1.1\times10^{3}\ \mathrm{m/s}\).`}),
  {id: 't2q7', kind: 'tut', src: 'Tutorial 2, Q7', diff: 2,
   q: R`To escape Earth's gravity, an object near the top of the atmosphere must travel away from Earth at a speed of 11.1 km/s (the escape velocity). At what temperature would helium (He) atoms travel at the escape velocity? Many helium atoms were present in the atmosphere when it was formed but very few remain now, why has this not happened to other gases such as oxygen, nitrogen and carbon dioxide?`,
   ans: '1.98 × 10⁴ K',
   sol: R`\(v_{rms} = \sqrt{3RT/M}\Rightarrow T = \dfrac{v^2M}{3R} = \dfrac{(11\,100)^2(0.004\,00)}{3(8.314)} = 1.98\times10^{4}\ \mathrm{K}\).<br>Even at ordinary temperatures, the fast tail of helium's speed distribution exceeds escape speed and those atoms leak away over geological time. O₂, N₂ and CO₂ are 7–11 times heavier, so their speeds are \(\sqrt{7}\)–\(\sqrt{11}\) times lower and almost none reach escape speed.`},
  {id: 't2q4', kind: 'tut', src: 'Tutorial 2, Q4', diff: 2,
   q: R`You warm 1.00 kg of water from 20.0 °C to 30.0 °C in a kettle. For the same amount of heat, how many kilograms of nitrogen would you be able to heat up from 20.0 °C to 30.0 °C? What volume would this nitrogen occupy at 20.0 °C and 1.00 atm?`,
   ans: '5.65 kg, 4850 L',
   sol: R`\(Q = 1.00(4186)(10.0) = 41\,860\ \mathrm{J}\). N₂ is diatomic, \(C_v = \tfrac52R = 20.79\ \mathrm{J/mol\cdot K}\) (rigid container): \(n = 41\,860/(20.79\cdot10.0) = 201\ \mathrm{mol} = 5.65\ \mathrm{kg}\).<br>\(V = nRT/P = 201(8.314)(293.15)/101\,325 = 4.85\ \mathrm{m^3} = 4850\ \mathrm{L}\).`},
  {id: 'l7ex2', kind: 'ex', src: 'Lecture 7, Example 2 (solved in Lecture 8 as Example 1)', diff: 3,
   q: R`Professional scuba divers sometimes use heliox, a mixture of 79% helium (He) and 21% oxygen (O₂) on a molar basis. Assuming their gas tank is perfectly rigid and has a volume of 11 L with an initial pressure of \(2.1\times10^7\) Pa at a temperature of 31.0 °C.<br>a. How many moles of helium and how many moles of oxygen are in the tank?<br>b. The diver goes down to where the water temperature is 27.0 °C without using any heliox, the gas in the tank comes to thermal equilibrium with the water, how much heat was removed from the tank during this process?`,
   ans: 'a. 72.2 mol He, 19.2 mol O₂ · b. ≈ 5.2 kJ removed', simg: 'L8:13-16',
   sol: R`a. \(n = PV/RT = 2.1\times10^{7}(0.011)/(8.314\cdot304.15) = 91.35\ \mathrm{mol}\): He 72.2 mol, O₂ 19.2 mol.<br>b. Rigid tank: \(Q = (n_{He}\tfrac32R + n_{O_2}\tfrac52R)\Delta T = (108.3 + 48.0)(8.314)(-4.0) = -5.2\ \mathrm{kJ}\).`},
  {id: 'mq3', kind: 'exam', src: 'Midterm Q&A, Q3', diff: 3,
   q: R`A 36.0 L rigid container of gas used in medical laboratory contains 350 g of CO₂, 805 g of O₂ and 4880 g of N₂. The temperature of the gas in the cylinder is 25 °C and the gas mixture has a heat capacity of 29.4 J/mol·K.<br>(a) What is the pressure of the gas in the cylinder?<br>(b) Energy is added to the gas by heat transfer at a rate of 275 W for 11 minutes. What is the final pressure of the gas?`,
   ans: '(a) 14.3 × 10⁶ Pa · (b) 15.7 × 10⁶ Pa', simg: 'img/mq_s3.webp', slab: 'Official solution (Midterm Q&A solutions)',
   sol: R`(a) n = 7.95 + 25.16 + 174.2 = 207.3 mol. \(P = nRT/V = 207.3(8.314)(298.15)/0.0360 = 14.3\times10^{6}\ \mathrm{Pa}\).<br>(b) \(Q = 275(660) = 181\,500\ \mathrm{J}\); \(\Delta T = Q/(nC) = 181\,500/(207.3\cdot29.4) = 29.8\ \mathrm{K}\). \(P_2 = P_1T_2/T_1 = 14.3\times10^{6}(327.9/298.15) = 15.7\times10^{6}\ \mathrm{Pa}\).`},
  {id: 't2q5', kind: 'tut', src: 'Tutorial 2, Q5', diff: 3,
   q: R`A sealed chamber with a volume of 24 m³ is filled with air at a temperature of 24 °C and a pressure of 98.3 kPa. A 1.00 kg block of ice at its melting point is placed inside the room. What is the equilibrium temperature? You can assume that the air is a diatomic gas, discuss the implication of this assumption, and that there is no heat loss to the outside of the room.`,
   ans: '5.9 °C',
   sol: R`\(n = PV/RT = 98\,300(24)/(8.314\cdot297.15) = 955\ \mathrm{mol}\); sealed room, \(C_v = \tfrac52R = 20.79\): \(nC_v = 19\,850\ \mathrm{J/K}\).<br>Energy balance: \(19\,850(T - 24) + 334\,000 + 1.00(4186)(T - 0) = 0\Rightarrow 24\,036\,T = 142\,400\Rightarrow T = 5.9\ ^{\circ}\mathrm{C}\).<br>Treating air as an ideal diatomic gas (\(d = 5\)) ignores the water vapor and the small contribution from vibrations; it is accurate near room temperature.`},
  {id: 'g24a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`Uranium enrichment separates ²³⁵UF₆ (M = 349.0 g/mol) from ²³⁸UF₆ (M = 352.0 g/mol) by effusion. (a) What is the ratio of their effusion rates? (b) How many effusion stages are needed to raise the ²³⁵U fraction from 0.72 % to 3.0 %, if each stage multiplies the ²³⁵U/²³⁸U ratio by the ideal factor?`,
   ans: '(a) 1.0043 · (b) ≈ 340 stages',
   sol: R`(a) \(r_{235}/r_{238} = \sqrt{352.0/349.0} = 1.00429\).<br>(b) Ratio goes from \(0.72/99.28 = 0.007\,252\) to \(3.0/97.0 = 0.030\,93\): factor 4.265. \(N = \ln 4.265/\ln 1.00429 = 1.450/0.004\,28 = 339\) stages.`}
 ]},

{id: '2.5', title: 'Real gases', lec: 'Lecture 8', sl: 'L8:17-31',
 book: 'CHEM ch. 10: 91 · CHEM ch. 11: 47',
 notes: R`
<p>The ideal gas law fails at <b>high pressure</b> (molecules close together, their volume matters) and <b>low temperature</b> (slow molecules feel attractions; near condensation).</p>
<div class="eq">\(Z = \dfrac{PV}{nRT}\qquad Z = 1\ \text{ideal},\quad Z < 1\ \text{attractions dominate},\quad Z > 1\ \text{molecular volume dominates}\)</div>
<div class="eq">\(\left(P + \dfrac{n^2a}{V^2}\right)(V - nb) = nRT\quad\Leftrightarrow\quad P = \dfrac{nRT}{V-nb} - \dfrac{an^2}{V^2}\)</div>
<ul><li>\(a\) corrects for <b>attractions</b> (lowers the pressure); \(b\) is the excluded volume per mole (raises the pressure). Larger, more polarizable molecules have larger \(a\) and \(b\).</li>
<li>Units: a in bar·L²/mol² with R = 0.08314 bar·L/mol·K, V in L, b in L/mol.</li>
<li>Finding V or density from vdW at a given P needs a cubic; solve per mole (\(v = V/n\)) by trial or with your calculator's solver.</li>
<li>Deciding “ideal or not”: compare the ideal-gas prediction (P, V or ρ) with the measured value; a difference of more than a few % means not ideal. Then say which effect dominates from the sign of \(Z - 1\).</li></ul>
<div class="warn"><b>Common mistakes:</b> mixing bar and Pa with the a constant; using V instead of V − nb; claiming b grows with attraction (that is a).</div>`,
 qs: [
  {id: 'l8ic2', kind: 'ic', src: 'Lecture 8, iClicker 2', diff: 1,
   q: R`Which of the following statements regarding the behavior of real gases is false?`,
   mc: ['As the attraction between molecules increase, the value of the constant b in the Van der Waals equation increases.', 'Deviations from ideal-gas behavior are more pronounced at high pressures because the molecules experience greater attractions to one another.', 'Deviations from ideal-gas behavior are more pronounced at high pressures because the fraction of space occupied by molecules becomes non-negligible.', 'Deviations from ideal-gas behavior are more pronounced at low temperatures because the molecules experience greater attractions to one another.'], key: 'a', ans: 'a',
   sol: R`b is the excluded volume per mole: it reflects molecular size, not attraction. Attraction is described by a.`},
  {id: 'l8ic3', kind: 'ic', src: 'Lecture 8, iClicker 3', diff: 1, img: 'L8:31', q: '',
   ans: 'Curve A is the ideal gas; curve B is a real gas (annotated slide).',
   sol: R`For an ideal gas at fixed n and V, \(P = (nR/V)T\): a straight line through the origin. A real gas deviates, especially at low T where attractions matter and it eventually condenses.`},
  {id: 'pm5', kind: 'exam', src: 'Practice midterm, Q5', diff: 2, marks: 3,
   q: R`Can methane, CH₄, with a density of 45.2 kg/m³ at a temperature of 250 °C and a pressure of 1 MPa be considered an ideal gas?`,
   ans: 'No',
   sol: R`Ideal-gas density: \(\rho = \dfrac{PM}{RT} = \dfrac{1\times10^{6}(0.016\,04)}{8.314(523.15)} = 3.69\ \mathrm{kg/m^3}\). The real density is 45.2 kg/m³, more than 12 times larger, so methane is not behaving as an ideal gas under these conditions (\(Z = 3.69/45.2 = 0.08\)).`},
  A('A2Q9', {diff: 2, ans: 'a. No · b. Intermolecular forces',
   sol: R`\(n = 100\,000/28.01 = 3570\ \mathrm{mol}\). Ideal: \(P = nRT/V = 3570(8.314)(175)/3.27 = 1.588\times10^{6}\ \mathrm{Pa}\). Measured 1505 kPa: \(Z = 1505/1588 = 0.95\). The 5 % deviation means it is not ideal, and \(Z < 1\) (lower pressure than ideal) means attractions dominate. At 175 K nitrogen is cold enough for attractions to matter.`}),
  {id: 'l8ex2', kind: 'ex', src: 'Lecture 8, Example 2', diff: 2,
   q: R`Use the Van der Waals equation to calculate the pressure exerted by 1.00 mole of Cl₂(g) confined to a volume of 2.00 L at 273 K.<ul><li>Compare the pressure with the result using the ideal gas law.</li><li>What is the main cause of departure from ideal behavior?</li></ul>Given: For Cl₂(g) \(a = 6.34\ \mathrm{bar\,L^2\,mol^{-2}}\), \(b = 0.0542\ \mathrm{L\,mol^{-1}}\)`,
   ans: 'vdW 10.1 bar vs ideal 11.3 bar; attractions (the a term) dominate.', simg: 'L8:27-29',
   sol: R`\(P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2} = \dfrac{1.00(0.08314)(273)}{2.00 - 0.0542} - \dfrac{6.34}{2.00^2} = 11.66 - 1.585 = 10.08\ \mathrm{bar}\).<br>Ideal: \(22.70/2.00 = 11.3\ \mathrm{bar}\). The real pressure is lower, so the attraction correction (−1.59 bar) outweighs the volume correction (+0.31 bar).`},
  {id: 't2q6', kind: 'tut', src: 'Tutorial 2, Q6', diff: 3,
   q: R`A 0.245 L flask contains 0.467 mol of carbon dioxide at 159 °C. Calculate the pressure inside the flask using the ideal gas law and van der Waals equation. Identify which correction is dominant and why (in other words, explain the reason for the difference between the pressures calculated). Van der Waals constants for CO₂: \(a = 3.658\ \mathrm{bar\,L^2/mol^2}\), \(b = 0.0429\ \mathrm{L/mol}\).`,
   ans: 'IGL: 67.6 atm · vdW: 60.5 atm',
   sol: R`\(nRT = 0.467(0.08314)(432.15) = 16.78\ \mathrm{bar\,L}\). Ideal: \(16.78/0.245 = 68.5\ \mathrm{bar} = 67.6\ \mathrm{atm}\).<br>vdW: \(\dfrac{16.78}{0.245 - 0.0200} - \dfrac{3.658(0.467)^2}{0.245^2} = 74.6 - 13.3 = 61.3\ \mathrm{bar} = 60.5\ \mathrm{atm}\).<br>The attraction term (−13.3 bar) is larger than the volume effect (+6.1 bar): CO₂ is a fairly polarizable molecule, and at this density the molecules are close enough to attract each other.`},
  A('A2Q10', {diff: 4, ans: '326 kg/m³',
   sol: R`Work per mole, \(v = V/n\) in L/mol, P = 100 bar, \(RT = 0.08314(333.15) = 27.70\ \mathrm{bar\,L/mol}\):<br>\(\left(100 + \dfrac{3.658}{v^2}\right)(v - 0.0429) = 27.70\).<br>Ideal guess \(v = 0.277\); iterate \(v = 0.0429 + 27.70/(100 + 3.658/v^2)\): 0.277 → 0.230 → 0.207 → 0.192 → … → 0.136 L/mol (converged; a calculator's polynomial solver gets there directly).<br>\(\rho = M/v = 44.01\ \mathrm{g/mol} / 0.136\ \mathrm{L/mol} \approx 324\ \mathrm{kg/m^3}\), about twice the ideal-gas value of 159 kg/m³. The accepted Canvas answer is 326 kg/m³; small differences in R, T and rounding of the root move the third digit.`})
 ]}
]});

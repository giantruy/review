/* Module 1: Heat (Lectures 2–4) */
U({n: 1, id: 'm1', title: 'Heat', lec: 'Lectures 2–4', topics: [

{id: '1.1', title: 'Thermal expansion', lec: 'Lecture 2', sl: 'L2:1-23',
 book: '<a href="https://openstax.org/books/university-physics-volume-2/pages/1-problems" target="_blank" rel="noopener">UP ch. 1</a>: 1, 7, 45, 49, 55, 57, 105',
 notes: R`
<p>Heating a solid makes its atoms vibrate with larger amplitude, so the average spacing grows. <b>Every</b> linear dimension grows by the same fraction: lengths, diameters, and the diameter of a <b>hole</b> (a hole expands as if it were made of the material).</p>
<h4>Equations</h4>
<div class="eq">\(\Delta L = \alpha L_0 \Delta T \qquad L_f = L_0(1+\alpha\Delta T)\)</div>
<div class="eq">\(\Delta V = \beta V_0 \Delta T, \qquad \beta \approx 3\alpha \text{ (isotropic solid)}, \qquad \Delta A \approx 2\alpha A_0\Delta T\)</div>
<ul><li>\(\alpha\) in \(^{\circ}\mathrm{C}^{-1}\) = \(\mathrm{K}^{-1}\): a temperature <i>difference</i> is the same in °C and K.</li>
<li>Liquids only have \(\beta\). Water is the exception: between 0 and 4 °C it <i>contracts</i> on heating (maximum density at 4 °C), which is why lakes freeze from the top.</li></ul>
<h4>Classic set-ups</h4>
<ul><li><b>Measuring tape:</b> a tape that has expanded reads <i>too small</i>. Actual length = reading × \(L_f/L_0\) = reading × \((1+\alpha\Delta T)\).</li>
<li><b>Container filled to the brim:</b> overflow = \(V_0(\beta_{liquid}-\beta_{container})\Delta T\). The container expands too.</li>
<li><b>Tight fit (rivets, rings):</b> set the two diameters equal at the target temperature: \(d_1(1+\alpha_1\Delta T) = d_2(1+\alpha_2\Delta T)\).</li>
<li><b>Constant length difference</b> between two bars: \(\alpha_1 L_1 = \alpha_2 L_2\) (their expansions must cancel).</li></ul>
<div class="warn"><b>Common mistakes:</b> using \(\alpha\) instead of \(\beta = 3\alpha\) for a volume; forgetting the container also expands; thinking a hole shrinks when heated.</div>`,
 qs: [
  {id: 'l2ic1', kind: 'ic', src: 'Lecture 2, iClicker 1', diff: 1, q: R`The phase of matter in which the molecules no longer move is:`,
   mc: ['Solid phase', 'Liquid phase', 'Gas phase', 'Solid and liquid phase', 'None of the above'], key: 'e',
   ans: 'e. None of the above', sol: R`Molecules move in every phase. In a solid they still vibrate about fixed positions; motion would stop only at absolute zero, which cannot be reached. This vibration is exactly what grows with temperature and causes thermal expansion.`},
  {id: 'l2ic2', kind: 'ic', src: 'Lecture 2, iClicker 2', diff: 1, q: R`If a solid object has a hole in it, what happens to the size of the hole when the temperature of the object increases?`,
   mc: ['Its size increases', 'Its size decreases', 'Its size stays the same'], key: 'a',
   ans: 'a. The hole gets bigger', sol: R`\(\Delta L = \alpha L_0 \Delta T\) applies to <b>all</b> linear dimensions, including the diameter of a hole. The hole expands exactly as a disc of the same material would.`},
  {id: 'l2ex1', kind: 'ex', src: 'Lecture 2, Example 1', diff: 1,
   q: R`A surveyor uses a steel measuring tape that is exactly 50.000 m long at a temperature of 20 °C. The markings on the tape are calibrated for this temperature.<ol><li>What is the length of the tape when the temperature reaches 35 °C?</li><li>At 35 °C, the surveyor uses the tape to measure a distance. The value that she reads off of the tape is 35.794 m. What is the actual distance?</li></ol>\(\alpha_{steel} = 1.2\times10^{-5}\ ^{\circ}\mathrm{C}^{-1}\)`,
   ans: '1. 50.009 m · 2. 35.800 m', simg: 'L2:12-14',
   sol: R`1. \(L_f = L_0(1+\alpha\Delta T) = 50.000(1 + 1.2\times10^{-5}\cdot 15.0) = 50.009\ \mathrm{m}\).<br>2. Every marking has stretched by the factor \(L_f/L_0 = 1.00018\), so the true distance is larger than the reading: \(35.794 \times 1.00018 = 35.800\ \mathrm{m}\).`},
  A('A1Q2', {diff: 1, ans: '4.511 mm',
   sol: R`The rivet diameter at −78.0 °C must equal 4.500 mm. Warming it to 23.0 °C (\(\Delta T = 101\ ^{\circ}\mathrm{C}\)): \(d = 4.500\,(1 + 2.4\times10^{-5}\cdot101) = 4.511\ \mathrm{mm}\).`}),
  A('A1Q4', {diff: 1, ans: '49.4 °C',
   sol: R`\(\Delta V/V_0 = \beta\Delta T = 0.00150 \Rightarrow \Delta T = 0.00150/5.10\times10^{-5} = 29.4\ ^{\circ}\mathrm{C}\), so \(T = 20.0 + 29.4 = 49.4\ ^{\circ}\mathrm{C}\).`}),
  {id: 'l2ex2', kind: 'ex', src: 'Lecture 2, Example 2', diff: 2,
   q: R`A 200 cm³ glass flask is filled to the brim with mercury at 20 °C. How much mercury overflows when the temperature of the system is raised to 100 °C? The coefficient of linear expansion of glass is \(0.40\times10^{-5}\ ^{\circ}\mathrm{C}^{-1}\). (\(\beta_{mercury} = 18\times10^{-5}\ ^{\circ}\mathrm{C}^{-1}\))`,
   ans: '≈ 2.7 cm³', simg: 'L2:22-23',
   sol: R`\(\beta_{glass} = 3\alpha = 1.2\times10^{-5}\). Overflow = \(\Delta V_{Hg} - \Delta V_{glass} = V_0(\beta_{Hg} - \beta_{glass})\Delta T = 200\,(18 - 1.2)\times10^{-5}\cdot 80 = 2.7\ \mathrm{cm^3}\).`},
  {id: 't1q3', kind: 'tut', src: 'Tutorial 1, Q3', diff: 2,
   q: R`You are looking to buy a small piece of land in Hong Kong at the very affordable price of 60,000$ per square meter. The land title says the dimension of the plot of land are 20-m by 30-m. By how much would the total price change if you measured the parcel with a steel measuring tape on a day when the temperature is 20 °C above the temperature that the measuring tape was designed for? (\(\alpha_{steel} = 1.2\times10^{-5}\ ^{\circ}\mathrm{C}^{-1}\))`,
   ans: 'The price decreases by about $17,000.',
   sol: R`The expanded tape reads short: each measured length is \(L/(1+\alpha\Delta T)\). Measured area \(\approx A(1-2\alpha\Delta T)\).<br>\(\Delta A = -2\alpha\Delta T\,A = -2(1.2\times10^{-5})(20)(600) = -0.288\ \mathrm{m^2}\).<br>Price change \(= -0.288 \times 60\,000 = -\$17\,000\) (you would pay about $17,000 less).`},
  A('A1Q5', {diff: 2, ans: 'Aluminum 0.46 m, steel 0.96 m',
   sol: R`The difference stays constant only if both beams expand by the same amount: \(\alpha_{al}L_{al} = \alpha_{st}L_{st}\Rightarrow L_{st} = \tfrac{25}{12}L_{al}\).<br>\(L_{st} - L_{al} = 0.500 \Rightarrow \tfrac{13}{12}L_{al} = 0.500\Rightarrow L_{al} = 0.46\ \mathrm{m},\ L_{st} = 0.96\ \mathrm{m}\).`}),
  A('A1Q3', {diff: 3, ans: 'Metal A: 23.0 cm · Metal B: 7.0 cm',
   sol: R`\(\alpha_A = 0.0650/(30.0\cdot100) = 2.167\times10^{-5}\), \(\alpha_B = 0.0350/(30.0\cdot 100) = 1.167\times10^{-5}\ ^{\circ}\mathrm{C}^{-1}\).<br>With \(L_A + L_B = 30.0\): \((\alpha_A L_A + \alpha_B L_B)(100) = 0.0580\).<br>\(2.167\times10^{-3}L_A + 1.167\times10^{-3}(30.0-L_A) = 0.0580 \Rightarrow 1.000\times10^{-3}L_A = 0.0230\Rightarrow L_A = 23.0\ \mathrm{cm}, L_B = 7.0\ \mathrm{cm}\).`}),
  {id: 'pm6', kind: 'exam', src: 'Practice midterm, Q6', diff: 3, marks: 8,
   q: R`Cylindrical rivets are used to fasten the exterior of a high speed jet. To ensure a tight fit, the rivets are cooled down to −80.0 °C so they can be inserted through circular holes made in the exterior panels. When warmed up, they expand and provide a tight fit. The rivet hole in the exterior panels (where the rivet is inserted) is made out of steel has a diameter of 0.0200 m, and the rivets (made out of aluminum) have a radius of 0.0199 m when they are both at −80.0 °C. When the jet is in flight, the exterior of the plane reaches a temperature of 250.0 °C. At what temperature will stress start to develop between the rivet and the panel.<br>\(\alpha_{steel} = 12\times10^{-6},\ \alpha_{aluminum} = 25\times10^{-6}\ ^{\circ}\mathrm{C}^{-1}\)`,
   ans: '≈ 310 °C (308 °C), above the 250 °C reached in flight, so no thermal stress develops in flight.',
   sol: R`Stress starts when the rivet just fills the hole. Both start at −80.0 °C and warm by the same \(\Delta T\):<br>\(0.0199(1 + 25\times10^{-6}\Delta T) = 0.0200(1+12\times10^{-6}\Delta T)\)<br>\(\Delta T(4.975 - 2.400)\times10^{-7} = 1.0\times10^{-4} \Rightarrow \Delta T = 388\ ^{\circ}\mathrm{C}\)<br>\(T = -80.0 + 388 = 308\ ^{\circ}\mathrm{C} \approx 310\ ^{\circ}\mathrm{C} > 250\ ^{\circ}\mathrm{C}\): no stress in flight.`,
   note: 'The exam says the rivets have a “radius” of 0.0199 m; it has to be the diameter (a 0.0398 m rivet could not go into a 0.0200 m hole). The answer key (~310 °C) uses 0.0199 m as the diameter.'},
  {id: 'g11a', kind: 'gen', src: 'New practice', diff: 4,
   q: R`A steel gas tank (\(\alpha = 12\times10^{-6}\ ^{\circ}\mathrm{C}^{-1}\)) holds 70.0 L and is filled to the brim with gasoline (\(\beta = 9.5\times10^{-4}\ ^{\circ}\mathrm{C}^{-1}\)) at 10.0 °C. The car is parked in the sun and the tank and fuel reach 38.0 °C. (a) How much gasoline overflows? (b) To what temperature could the tank be warmed before overflowing if it had been filled only to 69.0 L at 10.0 °C?`,
   ans: '(a) ≈ 1.79 L · (b) ≈ 25.9 °C',
   sol: String.raw`(a) Overflow \(= V_0(\beta_g - 3\alpha)\Delta T = 70.0(9.5\times10^{-4} - 3.6\times10^{-5})(28.0) = 1.79\ \mathrm{L}\).<br>(b) Overflow begins when the fuel volume equals the tank volume: \(69.0(1+\beta_g\Delta T) = 70.0(1+3\alpha\Delta T)\).<br>\(\Delta T(69.0\times9.5\times10^{-4} - 70.0\times3.6\times10^{-5}) = 1.0 \Rightarrow \Delta T(0.06555 - 0.00252) = 1.0 \Rightarrow \Delta T = 15.9\ ^{\circ}\mathrm{C}\), so \(T = 25.9\ ^{\circ}\mathrm{C}\).`}
 ]},

{id: '1.2', title: 'Thermal stress', lec: 'Lecture 2', sl: 'L2:24-32',
 book: 'UP ch. 1: 55, 57 (thermal stress)',
 notes: R`
<p>If an object is <b>prevented</b> from expanding or contracting, the walls push (or pull) on it with exactly the force that would undo the free expansion. The result is a thermal stress.</p>
<div class="eq">\(\dfrac{F}{A} = -Y\alpha\Delta T \qquad \text{stress} = Y\times\text{strain},\quad \varepsilon = \dfrac{\Delta L}{L_0}\)</div>
<ul><li>\(Y\) (Young's modulus, Pa) measures stiffness; read it from the slope of the linear part of a stress–strain curve.</li>
<li>Heating a clamped bar (\(\Delta T > 0\)) gives a <b>negative</b> stress: compression. Cooling gives tension.</li>
<li>The stress does not depend on the length of the bar. The force is stress × cross-sectional area.</li>
<li>Recipe: (1) free expansion \(\alpha L_0\Delta T\); (2) the compression needed to push it back gives the strain \(\alpha\Delta T\); (3) stress \(= Y\alpha\Delta T\).</li></ul>
<div class="warn"><b>Common mistakes:</b> using the diameter as the area (\(A = \pi d^2/4\)); mixing up cm² and m² (20 cm² = 0.0020 m²); forgetting that the sign only tells you compression or tension.</div>`,
 qs: [
  {id: 'g12a', kind: 'gen', src: 'New practice', diff: 1,
   q: R`A steel rail (\(Y = 20\times10^{10}\) Pa, \(\alpha = 12\times10^{-6}\ ^{\circ}\mathrm{C}^{-1}\)) is welded in place at 15 °C with no expansion gaps. What stress develops in the rail on a 40 °C day? Is it tension or compression?`,
   ans: '6.0 × 10⁷ Pa (60 MPa), compression',
   sol: R`\(F/A = -Y\alpha\Delta T = -(20\times10^{10})(12\times10^{-6})(25) = -6.0\times10^{7}\ \mathrm{Pa}\). The negative sign means compression: the rail wants to expand and is pushed back.`},
  {id: 'l2ex3', kind: 'ex', src: 'Lecture 2, Example 3', diff: 2,
   q: R`An aluminum cylinder is 10 cm long with a cross-sectional area of 20 cm². It is used as a spacer between two steel walls. At 17.2 °C, it just slips between the wall. Calculate the stress in the cylinder and the total force it exerts on each wall when it warms to 22.3 °C, assuming that the walls are perfectly rigid and remain at a constant distance of 10 cm. (Aluminium: \(Y = 7.0\times10^{10}\) Pa, \(\alpha = 2.4\times10^{-5}\ ^{\circ}\mathrm{C}^{-1}\))`,
   ans: 'Stress −8.6 × 10⁶ Pa (compression), force 17 kN on each wall', simg: 'L2:31-32',
   sol: R`\(\Delta T = 5.1\ ^{\circ}\mathrm{C}\). \(F/A = -Y\alpha\Delta T = -(7.0\times10^{10})(2.4\times10^{-5})(5.1) = -8.6\times10^{6}\ \mathrm{Pa}\).<br>\(F = 8.6\times10^{6}\times 0.0020\ \mathrm{m^2} = 1.7\times10^{4}\ \mathrm{N} = 17\ \mathrm{kN}\).`},
  A('A1Q6', {diff: 2, ans: '4.0e1 kN (≈ 40 kN)',
   sol: R`\(A = \pi(0.0080)^2 = 2.011\times10^{-4}\ \mathrm{m^2}\), \(\Delta T = -110\ ^{\circ}\mathrm{C}\).<br>\(F = YA\alpha|\Delta T| = (0.90\times10^{11})(2.011\times10^{-4})(2.0\times10^{-5})(110) = 3.98\times10^{4}\ \mathrm{N} \approx 40\ \mathrm{kN}\) (tension: the rod is pulled to stop it contracting). The 185 cm length is not needed.`}),
  {id: 'g12b', kind: 'gen', src: 'New practice', diff: 3,
   q: R`A 2.00 m aluminum bar (\(Y = 7.0\times10^{10}\) Pa, \(\alpha = 25\times10^{-6}\ ^{\circ}\mathrm{C}^{-1}\)) is placed between two rigid walls at 20 °C with a gap of 0.50 mm at one end. (a) At what temperature does it touch the wall? (b) What is the stress in the bar at 45 °C?`,
   ans: '(a) 30 °C · (b) −2.6 × 10⁷ Pa (compression)',
   sol: R`(a) Free expansion must close the gap: \(\alpha L_0\Delta T = 0.50\times10^{-3}\Rightarrow \Delta T = 0.50\times10^{-3}/(25\times10^{-6}\cdot2.00) = 10\ ^{\circ}\mathrm{C}\), so \(T = 30\ ^{\circ}\mathrm{C}\).<br>(b) Only the 15 °C above 30 °C is constrained: \(F/A = -Y\alpha(15) = -(7.0\times10^{10})(25\times10^{-6})(15) = -2.6\times10^{7}\ \mathrm{Pa}\).`},
  {id: 'g12c', kind: 'gen', src: 'New practice', diff: 4,
   q: R`A copper rod (\(Y_{Cu} = 11\times10^{10}\) Pa, \(\alpha_{Cu} = 17\times10^{-6}\)) and a steel rod (\(Y_{st} = 20\times10^{10}\) Pa, \(\alpha_{st} = 12\times10^{-6}\ ^{\circ}\mathrm{C}^{-1}\)), each 0.500 m long with the same cross-section, are placed end to end between two rigid walls with no gap. The assembly is heated by 60 °C. Find the stress in the rods and how far the junction moves.`,
   ans: 'σ ≈ −1.2 × 10⁸ Pa (compression) in both rods; the junction moves ≈ 0.05 mm towards the copper end',
   sol: R`Both rods carry the same force and area, so the same stress \(\sigma\). The total length cannot change: \(\sum L(\alpha\Delta T + \sigma/Y) = 0\).<br>\(0.5(17+12)\times10^{-6}(60) + 0.5\,\sigma\left(\tfrac{1}{11\times10^{10}} + \tfrac{1}{20\times10^{10}}\right) = 0\)<br>\(8.70\times10^{-4} + \sigma(7.045\times10^{-12}) = 0 \Rightarrow \sigma = -1.235\times10^{8}\ \mathrm{Pa}\).<br>Copper's change: \(0.5(17\times10^{-6}\cdot60 - 1.235\times10^{8}/11\times10^{10}) = 0.5(1.02\times10^{-3} - 1.123\times10^{-3}) = -5.1\times10^{-5}\ \mathrm{m}\). The copper ends up 0.05 mm shorter (its compression beats its expansion) and the steel 0.05 mm longer, so the junction moves about 0.05 mm towards the copper wall.`}
 ]},

{id: '1.3', title: 'Heat, specific heat and calorimetry', lec: 'Lecture 3', sl: 'L3:1-18',
 book: 'UP ch. 1: 11, 13, 21 · CHEM ch. 5: 51, 53',
 notes: R`
<p><b>Temperature</b> measures the average kinetic energy of the particles. <b>Heat</b> \(Q\) is energy in transit because of a temperature difference. A body does not “contain heat”; it contains internal energy.</p>
<div class="eq">\(Q = mc\Delta T = nC\Delta T\qquad c\ [\mathrm{J/(kg\cdot K)}],\ C\ [\mathrm{J/(mol\cdot K)}],\ C = cM\)</div>
<ul><li>Water has a very large \(c\) (4186–4190 J/kg·K): it takes a lot of energy to heat and stores a lot.</li>
<li>Sign: \(Q > 0\) when the object gains energy, \(Q < 0\) when it loses energy.</li></ul>
<h4>Calorimetry (insulated system)</h4>
<div class="key">\(\sum Q_i = 0\) for everything inside the insulated container. Write every \(Q = mc(T_f - T_i)\) with \(T_f\) the common final temperature, and the signs take care of themselves.</div>
<ul><li>The final temperature always lies between the starting temperatures. Equal masses of the same material end up halfway.</li>
<li>Include the container (cup, kettle) if its mass and \(c\) are given.</li>
<li>A material with low \(c\) and high \(k\) (aluminum foil) cools within seconds and holds little energy per kg.</li></ul>
<div class="warn"><b>Common mistakes:</b> writing \(Q_{lost} = Q_{gained}\) and then also using signed \(\Delta T\)s (double negative); using litres as kilograms for liquids other than water; forgetting the container.</div>`,
 qs: [
  {id: 'l3ic1', kind: 'ic', src: 'Lecture 3, iClicker 1', diff: 1, img: 'L3:5', q: '',
   ans: 'd. The ball has the same amount of mechanical energy at all points.',
   sol: R`With no friction, mechanical energy \(ME = KE + PE\) is conserved: kinetic and potential energy trade off but their sum is constant.`},
  {id: 'l3ic2', kind: 'ic', src: 'Lecture 3, iClicker 2', diff: 1,
   q: R`A 100 g block of iron at 100 °C is placed in contact with a 100 g block of iron at 30 °C. What will happen?`,
   mc: ['Nothing happens and the temperature of both blocs remain constant.', 'The hotter block contains more energy so the final temperature equals that of the hotter block.', 'The hotter block contains more energy so the final temperature is closer to the initial temperature of the hotter block.', 'The cooler block absorbs energy and the hotter block loses energy, so the final temperature is halfway between the starting temperatures.', 'The cooler block absorbs the energy of the hotter block brining both blocks to the lower temperature.'], key: 'd',
   ans: 'd. 65 °C, halfway', sol: R`\(mc(T_f - 100) + mc(T_f - 30) = 0\) with equal \(m\) and \(c\) gives \(T_f = 65\ ^{\circ}\mathrm{C}\).`},
  A('A1Q1', {diff: 1, ans: '10 kg of steel: 1 · 0.1 kg of water: 2 · 10 mol of nitrogen: 3',
   sol: R`\(Q = mc\Delta T\) with \(\Delta T = 10\) K: steel \(10(452)(10) = 45\,200\) J; water \(0.1(4186)(10) = 4186\) J; nitrogen \(m = 10(0.028) = 0.28\) kg, \(Q = 0.28(739)(10) = 2069\) J.`}),
  {id: 't1q1', kind: 'tut', src: 'Tutorial 1, Q1', diff: 1,
   q: R`Suppose identical amounts of heat transfer into different masses of copper and water causing identical changes in temperature. What is the ratio of the mass of copper to water? (\(c_{copper} = 390\), \(c_{water} = 4186\ \mathrm{J/kg\cdot ^{\circ}C}\))`,
   ans: '≈ 10.7', sol: R`\(m_{Cu}c_{Cu}\Delta T = m_w c_w \Delta T \Rightarrow m_{Cu}/m_w = c_w/c_{Cu} = 4186/390 = 10.7\).`},
  {id: 'pm3', kind: 'exam', src: 'Practice midterm, Q3', diff: 1, marks: 1,
   q: R`A piece of aluminum foil used to wrap a potato for baking in a hot oven can be handled safely within a few seconds of being removed from the oven, whereas the potato itself cannot. Which statement best explains this difference?`,
   mc: ['Aluminum has a lower thermal conductivity and a lower specific heat capacity than the potato, allowing it to cool more slowly while releasing less energy to the hand.', 'Aluminum has a higher thermal conductivity and a lower specific heat capacity than the potato, allowing it to transfer heat quickly and store less energy per unit mass for a given temperature change.', 'Aluminum has a higher thermal conductivity and a higher specific heat capacity than the potato, allowing it to transfer heat quickly while storing more energy per unit mass.', 'Aluminum has a lower thermal conductivity and a higher specific heat capacity than the potato, allowing it to retain heat while preventing it from reaching the surface.'], key: 'b',
   ans: 'B', sol: R`The thin foil has little mass and a low \(c\) (≈ 900 J/kg·K vs ≈ 3500 for a moist potato), so it stores little energy, and its high \(k\) lets it lose that energy almost instantly.`},
  {id: 'l3ex1', kind: 'ex', src: 'Lecture 3, Example 1', diff: 1,
   q: R`A camper pours 0.30 L of coffee, initially in a pot at 70.0 °C, into a 0.12 kg aluminum cup, initially at 20.0 °C. What is the equilibrium temperature? The specific heat of aluminum is 910 J/(kg °C). You can assume that coffee has the same heat capacity and density as water and that no heat is lost to the surroundings.`,
   ans: '66 °C', simg: 'L3:16-18',
   sol: R`\(m_c = 0.30\) kg, \(c_w = 4190\). \(0.30(4190)(T_f - 70.0) + 0.12(910)(T_f - 20.0) = 0\)<br>\(1257T_f - 87\,990 + 109.2T_f - 2184 = 0 \Rightarrow T_f = 90\,174/1366.2 = 66.0\ ^{\circ}\mathrm{C}\).`},
  {id: 'l22q11', kind: 'exam', src: 'Lecture 22 review, Q11', diff: 2,
   q: R`A 200 g block of an unknown metal is heated to 100 °C and dropped into 300 g of water at 20 °C inside an insulated calorimeter. The system reaches thermal equilibrium at 25 °C. What is the specific heat of the metal? (Specific heat of water = 4186 J/kg·K).`,
   mc: ['186 J/kg·K', '392 J/kg·K', '419 J/kg·K', '1256 J/kg·K'], key: 'c', ans: 'c. 419 J/kg·K',
   sol: R`\(0.200\,c\,(25-100) + 0.300(4186)(25-20) = 0 \Rightarrow 15c = 6279 \Rightarrow c = 419\ \mathrm{J/kg\cdot K}\).`},
  {id: 't1q2', kind: 'tut', src: 'Tutorial 1, Q2', diff: 2,
   q: R`An aluminium kettles weighs 1.05 kg, how much heat is required to increase the temperature of this kettle from 23.0 °C to 99.0 °C if it contains 1.25 L of water? How long does this take if the kettle has an electric power of 500 W. Assume the kettle and the water to be at thermal equilibrium throughout the process. (\(c_{al} = 900\), \(c_{water} = 4186\ \mathrm{J/kg\cdot^{\circ}C}\))`,
   ans: '469 kJ, 15.6 minutes',
   sol: R`\(Q = (m_{al}c_{al} + m_wc_w)\Delta T = (1.05\cdot900 + 1.25\cdot4186)(76.0) = (945 + 5232.5)(76.0) = 4.69\times10^{5}\ \mathrm{J}\).<br>\(t = Q/P = 469\,490/500 = 939\ \mathrm{s} = 15.6\ \mathrm{min}\).`},
  {id: 'g13a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`A 0.250 kg copper calorimeter cup (\(c = 390\)) contains 0.500 kg of water at 18.0 °C. A 0.300 kg sample of an unknown metal at 95.0 °C is dropped in, and the final temperature is 22.5 °C. A second identical experiment uses 0.300 kg of the same metal at 95.0 °C but replaces the water by 0.500 kg of an oil at 18.0 °C (\(c\) unknown); the final temperature is 30.6 °C. Find the specific heat of the metal and of the oil.`,
   ans: 'c(metal) ≈ 453 J/kg·K · c(oil) ≈ 1.19 × 10³ J/kg·K',
   sol: R`Run 1: \(0.300\,c_m(22.5-95.0) + (0.500\cdot4186 + 0.250\cdot390)(4.5) = 0\) → \(21.75\,c_m = (2093 + 97.5)(4.5) = 9857\) → \(c_m = 453\ \mathrm{J/kg\cdot K}\).<br>Run 2: \(0.300(453)(30.6-95.0) + (0.500\,c_o + 97.5)(12.6) = 0\) → \(8752 = 12.6(0.500c_o + 97.5)\) → \(0.500c_o = 597.1\) → \(c_o = 1.19\times10^{3}\ \mathrm{J/kg\cdot K}\).`}
 ]},

{id: '1.4', title: 'Phase change and latent heat', lec: 'Lecture 3', sl: 'L3:19-28',
 book: 'UP ch. 1: 63, 73, 77, 85',
 notes: R`
<p>During a phase change the temperature stays constant: the energy breaks or forms intermolecular bonds instead of raising the kinetic energy. On a heating curve these are the flat parts.</p>
<div class="eq">\(Q = \pm mL\qquad L_f(\text{water}) = 334\ \mathrm{kJ/kg},\quad L_v(\text{water}) = 2256\ \mathrm{kJ/kg}\)</div>
<ul><li>+ for melting and boiling (energy in), − for freezing and condensing (energy out).</li>
<li>\(L_v \gg L_f\): boiling 1 kg of water takes almost 7 times the energy needed to melt 1 kg of ice. Steam burns are worse than boiling-water burns.</li>
<li>Specific heats differ by phase: ice ≈ 2090–2100, water ≈ 4186–4190, steam ≈ 1520 J/kg·K.</li>
<li>Evaporative cooling: evaporation <b>absorbs</b> energy from the surroundings; it works poorly in humid air (little more water can evaporate).</li></ul>
<h4>Strategy when phases may change</h4>
<div class="key">Don't guess the final state. Compare energies: (1) the energy the hot side releases if it cools to the phase-change temperature; (2) the energy the cold side needs to reach that temperature and change phase completely. If (1) &lt; (2), the final temperature <b>is</b> the phase-change temperature (0 °C or 100 °C) with both phases present; then solve for the mass that changed phase.</div>
<div class="warn"><b>Common mistakes:</b> assuming all the ice melts; using \(c_{water}\) for ice; forgetting to warm the ice from −20 °C to 0 °C before it can melt.</div>`,
 qs: [
  {id: 'l3ic3', kind: 'ic', src: 'Lecture 3, iClicker 3', diff: 1,
   q: R`A 100 g aluminum block at 150 °C is placed into an insulated calorimeter containing a large amount of of ice at 0 °C. After thermal equilibrium is reached, some ice still remains in the calorimeter. What can be concluded about the final state of the system?`,
   mc: ['The final temperature of the system is greater than 0 °C because the aluminum block was initially very hot.', 'The final temperature of the system is 0 °C.', 'The final temperature cannot be determined without knowing the mass and specific heat of ice.'], key: 'b',
   ans: 'b. 0 °C', sol: R`Ice and liquid water can only coexist at the melting point. If ice remains at equilibrium, everything is at 0 °C.`},
  {id: 'pm2', kind: 'exam', src: 'Practice midterm, Q2', diff: 1, marks: 1,
   q: R`In dry climates, homemade air conditioners can be made by blowing air through a water-soaked filter. Which statement best explains how this system cools the air and whether it would work effectively in a high-humidity climate?`,
   mc: ['Water absorbs heat from the air as it condenses, and the system works better in humid climates because more water is present in the air.', 'Water evaporates by absorbing energy from the air, which results in cooling the air. The system is less effective in humid climates because the air already contains more water vapor, which limits further evaporation.', 'Water evaporates by releasing energy into the air, which results in cooling the air. The system is less effective in humid climates because the air cannot absorb this released energy.', 'Water absorbs heat from the air as it evaporates, and the system works equally well in dry and humid climates because evaporation occurs at a constant rate regardless of humidity.'], key: 'b',
   ans: 'B', sol: R`Evaporation needs \(L_v\), taken from the air, which cools. Near 100 % relative humidity the air is close to saturated, so little water can evaporate.`},
  A('A1Q7', {diff: 2, ans: '3.6 kg',
   sol: R`Heat removed from the patient: \(Q = mc\Delta T = 70.0(3480)(37.0-32.0) = 1.218\times10^{6}\ \mathrm{J}\). The bath stays at 0 °C only if this energy melts ice: \(m = Q/L_f = 1.218\times10^{6}/334\times10^{3} = 3.6\ \mathrm{kg}\).`}),
  {id: 't1q4', kind: 'tut', src: 'Tutorial 1, Q4', diff: 2,
   q: R`A 0.0500 kg cube of ice at −30 °C is placed in 0.400 kg of water at 35 °C in a well-insulated container. What is the final temperature of the system? (\(c_{ice} = 2100\), \(c_{water} = 4186\ \mathrm{J/kg\cdot^{\circ}C}\), \(L_f = 334\times10^3\) J/kg)`,
   ans: '20.6 °C',
   sol: R`Check first: water cooling to 0 °C releases \(0.400(4186)(35) = 58\,604\) J. Ice needs \(0.0500(2100)(30) + 0.0500(334\,000) = 3150 + 16\,700 = 19\,850\) J to reach 0 °C and melt. Enough energy, so all the ice melts.<br>\(19\,850 + 0.0500(4186)(T_f - 0) + 0.400(4186)(T_f - 35) = 0\)<br>\(1883.7\,T_f = 58\,604 - 19\,850 \Rightarrow T_f = 20.6\ ^{\circ}\mathrm{C}\).`},
  {id: 'l3ex2', kind: 'ex', src: 'Lecture 3, Example 2', diff: 2,
   q: R`A glass contains 0.25 kg of soda (which is made of mostly water) initially at a temperature of 25.0 °C. How much ice, initially at a temperature of −20.0 °C, must you add to the soda to obtain a final temperature of 0.0 °C with all the ice melted? You may assume the glass does not experience a temperature change. (\(c_{ice} = 2100\), \(c_{water} = 4190\ \mathrm{J/kg\cdot^{\circ}C}\), \(L_f = 334\times10^3\) J/kg)`,
   ans: '0.070 kg (70 g)', simg: 'L3:25-27',
   sol: R`Soda releases \(0.25(4190)(25.0) = 26\,188\) J. Each kg of ice needs \(2100(20.0) + 334\,000 = 376\,000\) J. \(m = 26\,188/376\,000 = 0.070\ \mathrm{kg}\).`},
  {id: 'ep3', kind: 'exam', src: 'Extra Practice, Q3', diff: 2,
   q: R`A 1.20 kg piece of hot iron (at 650 °C) is cooled by a blacksmith by pouring cool water at a temperature of 15 °C over it. On contact with the hot iron, water warms up and it all boils away. If the final temperature of the iron is 120 °C, how much water did the blacksmith pour over the iron? Iron properties: \(C = 470\ \mathrm{J/kgK}\), Water properties: \(C = 4190\ \mathrm{J/kgK}\), \(L_f = 2256\ \mathrm{kJ/kg}\)`,
   ans: '≈ 0.114 kg of water', simg: 'img/ep_s3.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`Iron releases \(1.20(470)(650-120) = 298\,920\) J. Each kg of water needs \(4190(100-15) + 2\,256\,000 = 2\,612\,150\) J to warm and boil. \(m = 298\,920/2\,612\,150 = 0.114\ \mathrm{kg}\).`,
   note: 'The handout labels the latent heat as L_f; 2256 kJ/kg is the latent heat of vaporization L_v.'},
  A('A1Q9', {diff: 3, ans: '84.7 g',
   sol: R`Test whether the water reaches 100 °C. Iron cooling from 745 to 100 °C releases \(0.1000(452)(645) = 29\,154\) J. Water warming from 20 to 100 °C needs \(0.0850(4186)(80.0) = 28\,465\) J. The extra 689 J boils water at 100 °C: \(m = 689/2.256\times10^{6} = 3.05\times10^{-4}\) kg = 0.305 g.<br>Liquid left: \(85.0 - 0.305 = 84.7\ \mathrm{g}\) (final temperature 100 °C).`}),
  {id: 'mq4', kind: 'exam', src: 'Midterm Q&A, Q4', diff: 3,
   q: R`A styrofoam cup of negligible mass is used as a calorimeter. 0.0400 kg of steam at 100 °C is added to 0.200 kg of liquid water at an initial temperature of 80 °C. What is the ratio of steam to liquid at thermal equilibrium? (\(c_{water} = 4190\ \mathrm{J/kg^{\circ}C}\), \(L_v = 2256\times10^3\) J/kg)`,
   ans: '0.157', simg: 'img/mq_s4.webp', slab: 'Official solution (Midterm Q&A solutions)',
   sol: R`Warming all the liquid to 100 °C needs \(0.200(4190)(20) = 16\,760\) J, much less than the \(0.0400(2.256\times10^{6}) = 90\,240\) J the steam can release, so the final state is 100 °C with steam left.<br>Steam condensed: \(16\,760/2.256\times10^{6} = 0.00743\) kg. Steam left 0.03257 kg; liquid 0.20743 kg; ratio \(= 0.157\).`},
  A('A1Q11', {diff: 3, ans: '3.0 kg',
   sol: R`Conduction only: \(\dot Q = kA\Delta T/L = 0.030(0.35)(35.0)/0.0250 = 14.7\ \mathrm{W}\).<br>In 90 min: \(Q = 14.7(5400) = 79\,380\ \mathrm{J}\), which melts \(79\,380/334\,000 = 0.238\) kg. Ice left: \(3.25 - 0.238 = 3.0\ \mathrm{kg}\). The emissivity is not needed.`})
 ]},

{id: '1.5', title: 'Conduction and thermal resistance', lec: 'Lecture 4', sl: 'L4:1-27',
 book: 'UP ch. 1: 33, 37, 39, 41, 89, 95a, 97',
 notes: R`
<p>Three modes of heat transfer: <b>conduction</b> (through matter, by collisions), <b>convection</b> (moving fluid) and <b>radiation</b> (electromagnetic waves, needs no medium).</p>
<div class="eq">\(\dot Q = \dfrac{dQ}{dt} = \dfrac{kA\,\Delta T}{L} = \dfrac{\Delta T}{R},\qquad R = \dfrac{L}{kA}\ [\mathrm{K/W}]\)</div>
<ul><li>\(k\): metals ≈ 50–400, glass ≈ 0.8, wood ≈ 0.08, Styrofoam ≈ 0.03 W/m·K. A metal feels colder than wood at the same temperature because it draws energy from your hand faster.</li>
<li><b>Series</b> (layers the heat crosses one after another): \(R_{tot} = R_1 + R_2 + \dots\); the same \(\dot Q\) crosses every layer.</li>
<li><b>Parallel</b> (side-by-side paths, e.g. a window in a wall): \(1/R_{tot} = \sum 1/R_i\), or simply add the separate \(\dot Q\)s; every path has the same \(\Delta T\).</li>
<li>Per unit area: \(R'' = L/k\) (m²·K/W, the “R-value”), \(\dot Q/A = \Delta T/R''\).</li>
<li><b>Interface temperature:</b> \(T_{interface} = T_{hot} - \dot Q R_1\), from the hot side through layer 1.</li></ul>
<div class="key">Steady state means \(\dot Q\) is the same through every series layer. The temperature drop across each layer is proportional to its resistance: the best insulator takes the biggest drop.</div>
<div class="warn"><b>Common mistakes:</b> cm → m; using the whole wall area for a wall that contains a window (subtract it); adding conductivities instead of resistances.</div>`,
 qs: [
  {id: 'l4ic1a', kind: 'ic', src: 'Lecture 4, iClicker 1a', diff: 1, q: R`Two spoons are sitting on the counter, a wooden spoon and a metal spoon. Which of the two would feel colder to the touch?`,
   mc: ['Metal spoon', 'Wooden spoon'], key: 'a', ans: 'a. The metal spoon', sol: R`Both are at room temperature, but metal has a much higher \(k\) and pulls energy from your hand faster.`},
  {id: 'l4ic1b', kind: 'ic', src: 'Lecture 4, iClicker 1b', diff: 1,
   q: R`You remove a metal spoon and a wooden spoon from the same room and touch both handles with your hand. The metal spoon feels colder than the wooden spoon, even though both have been sitting in the same room for several hours. Which statement do you think best explains this experience?`,
   mc: ['The metal spoon is actually at a lower temperature than the wooden spoon.', 'The wooden spoon contains more energy because wood is a natural material.', 'The metal spoon transfers energy away from your hand more quickly than the wooden spoon.'], key: 'c',
   ans: 'c', sol: R`Same temperature; the sensation of “cold” is the rate of heat flow out of your skin, \(\dot Q \propto k\). This is a material property.`},
  {id: 'pm1d', kind: 'exam', src: 'Practice midterm, Q1(d)', diff: 1, q: R`True or false: Wood is a better insulator than concrete. \(k_{wood} = 0.08\ \mathrm{W/(m\cdot K)},\ k_{concrete} = 0.8\ \mathrm{W/(m\cdot K)}\)`,
   mc: ['True', 'False'], key: 'a', ans: 'True', sol: R`Lower \(k\) means a larger \(R = L/kA\) for the same thickness, so wood insulates 10 times better.`},
  {id: 'l4ex1', kind: 'ex', src: 'Lecture 4, Example 1', diff: 1,
   q: R`A Styrofoam cooler has a total wall area (lid included) of 0.80 m² and a wall thickness of 2.0 cm. It is filled with ice, water and cans of soda, all at 0.00 °C. What is the rate of heat transfer into the cooler if the outside wall temperature is 30.0 °C? How much ice will melt in 3 hours? The thermal conductivity of Styrofoam is 0.027 W/(m °C).`,
   ans: '32 W; ≈ 1.0 kg of ice', simg: 'L4:10-12',
   sol: R`\(\dot Q = kA\Delta T/L = 0.027(0.80)(30.0)/0.020 = 32.4\ \mathrm{W}\).<br>\(Q = 32.4(3\times3600) = 3.50\times10^{5}\) J; \(m = Q/L_f = 3.50\times10^5/334\,000 = 1.0\ \mathrm{kg}\).`},
  {id: 'l4ex2', kind: 'ex', src: 'Lecture 4, Example 2', diff: 2,
   q: R`A composite wall is made using two insulating materials, material A and material B. Energy is continually flowing through the wall due to a temperature difference of 30 °C across the wall. The materials have the following properties:<ul><li>Material A: thickness \(L_A = 0.04\) m, thermal conductivity \(k_A = 0.20\) W/(mK)</li><li>Material B: thickness \(L_B = 0.06\) m, thermal conductivity \(k_B = 0.30\) W/(mK)</li></ul>a. Calculate the resistance per unit area of material A and material B, \(R''_A\) and \(R''_B\).<br>b. Calculate the total resistance per unit area if the materials are placed in series.<br>c. Calculate the total resistance per unit area if the materials are placed in parallel.<br>d. Which of the configuration leads to a lower rate of heat transfer?`,
   ans: 'a. 0.20 and 0.20 m²K/W · b. 0.40 m²K/W · c. 0.10 m²K/W · d. series', simg: 'L4:25-27',
   sol: R`a. \(R''_A = 0.04/0.20 = 0.20\), \(R''_B = 0.06/0.30 = 0.20\ \mathrm{m^2K/W}\).<br>b. Series: \(0.20 + 0.20 = 0.40\).<br>c. Parallel (each over the full area): \(1/R'' = 1/0.20 + 1/0.20 \Rightarrow R'' = 0.10\).<br>d. Series: the larger resistance gives \(\dot Q/A = 30/0.40 = 75\ \mathrm{W/m^2}\) vs 300 W/m² in parallel.`},
  {id: 't1q7', kind: 'tut', src: 'Tutorial 1, Q7', diff: 2,
   q: R`A furnace wall is made of a single layer of brick and the inner wall of the furnace is at a temperature of 150 °C. Energy is constantly being dissipated from the furnace to the environment by a mix of radiation and convection at a rate of 300 W/m². Given that the outside wall of the furnace should not exceed a temperature of 40 °C for safety purposes, what is the minimal thickness required for the furnace wall? (\(k_{brick} = 0.50\) W/mK)`,
   ans: '0.18 m',
   sol: R`At steady state the conduction through the brick equals the 300 W/m² lost from the outside: \(\dot Q/A = k\Delta T/L \Rightarrow L = k\Delta T/(\dot Q/A) = 0.50(150-40)/300 = 0.18\ \mathrm{m}\).`},
  {id: 'l4ex3', kind: 'ex', src: 'Lecture 4, Example 3', diff: 2,
   q: R`A chemical processing tank is maintained at a constant internal temperature of \(T_{in} = 80\) °C. The tank has a surface area of 0.01 m² and is made of 2-cm thick steel with a thermal conductivity of 50.2 W/m·K. On the outer surface, heat is lost to the environment due to both convection and radiation heat transfer. The combined heat loss from the outer surface is 575 W. What is the outer temperature of the tank?`,
   ans: '≈ 57 °C', note: 'In class this example was moved to Tutorial 1; its video solution is on Canvas.',
   sol: R`At steady state the 575 W lost outside is conducted through the steel: \(575 = \dfrac{50.2(0.01)(80 - T_{out})}{0.02} = 25.1(80 - T_{out})\).<br>\(80 - T_{out} = 22.9 \Rightarrow T_{out} = 57.1\ ^{\circ}\mathrm{C}\).`},
  {id: 't1q5', kind: 'tut', src: 'Tutorial 1, Q5', diff: 2,
   q: R`A carpenter builds the exterior wall of a house with a 3.0 cm layer of wood on the outside and a 2.2 cm thick layer of Styrofoam insulation on the inside. The interior surface temperature is 19.0 °C and the exterior surface temperature is −10.0 °C. Determine the temperature at the plane where the wood and Styrofoam meet and the rate of heat flow per square meter through this wall. (\(k_{wood} = 0.080\), \(k_{Styrofoam} = 0.027\) W/m·K)`,
   ans: '−0.86 °C, 24 W/m²',
   sol: R`\(R''_{wood} = 0.030/0.080 = 0.375\), \(R''_{styro} = 0.022/0.027 = 0.815\); total 1.190 m²K/W.<br>\(\dot Q/A = 29.0/1.190 = 24.4\ \mathrm{W/m^2}\).<br>Interface: \(T = 19.0 - 24.4(0.815) = -0.86\ ^{\circ}\mathrm{C}\).`},
  {id: 'ep5', kind: 'exam', src: 'Extra Practice, Q5', diff: 2, img: 'img/ep_f5.webp',
   q: R`The outer surface of an engine is situated in a place where oil leakage can occur. A safety risk is present when the temperature of the engine cover is above the oil ignition temperature of 200 °C. Consider an engine wall made of a 1 cm thick stainless steel plate with a thermal conductivity of 14 W/mK. The engine is covered in a special insulating material with a thermal conductivity of 1.1 W/mK measuring 4 mm in thickness. The surface temperature of the insulating material is 71 °C. The rate of heat transfer per unit area through the engine and the insulating material has been measured at 41.5 kW/m², is the thickness of the insulating material enough to keep the temperature of the engine cover below the oil ignition temperature?`,
   ans: 'No: the steel surface is ≈ 251 °C > 200 °C.', simg: 'img/ep_s5.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`\(R'' = 0.004/1.1 + 0.01/14 = 3.64\times10^{-3} + 7.14\times10^{-4} = 4.35\times10^{-3}\ \mathrm{m^2K/W}\).<br>\(T_{hot} = 71 + 41\,500(4.35\times10^{-3}) = 71 + 180.6 = 251.6\ ^{\circ}\mathrm{C} > 200\ ^{\circ}\mathrm{C}\): the insulation is not thick enough.`},
  {id: 'pm4', kind: 'exam', src: 'Practice midterm, Q4', diff: 2, marks: 3,
   q: R`A Styrofoam cooler with water in it is placed out in the sun. The outside temperature is constant at 30 °C and the inside temperature of the cooler is initially 1 °C. Will the heat transfer rate into the cooler be constant or variable over time? Why?`,
   ans: 'Variable: it decreases with time.',
   sol: R`\(\dot Q = kA(T_{out} - T_{in})/L\). As energy flows in, the water warms (there is no ice to hold it at 0 °C), so \(T_{in}\) rises, \(\Delta T\) shrinks and \(\dot Q\) decreases. It tends to zero as the water approaches 30 °C. Contrast with a cooler full of ice: there \(T_{in}\) stays at 0 °C while ice remains, and the rate is constant.`},
  A('A1Q8', {diff: 3, ans: '380 K',
   fig: R`<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14"><rect x="160" y="20" width="200" height="105" fill="#f6d9a8" stroke="#555"/><rect x="160" y="125" width="200" height="12" fill="#8a8f96" stroke="#333"/><rect x="160" y="137" width="200" height="103" fill="#f6d9a8" stroke="#555"/><text x="260" y="75" text-anchor="middle">fibreglass insulation</text><text x="260" y="195" text-anchor="middle">fibreglass insulation</text><text x="372" y="136" font-size="13">steel rod, 0.0100 m high</text><path d="M40 60h100" stroke="#c33" stroke-width="3" marker-end="url(#a)"/><path d="M380 100h80" stroke="#c33" stroke-width="3" marker-end="url(#a)"/><text x="42" y="50" fill="#c33">hot side</text><text x="400" y="88" fill="#c33">cold</text><path d="M160 252h200" stroke="#333"/><text x="260" y="250" text-anchor="middle" dy="-4">22.0 cm</text><path d="M150 20v220" stroke="#333"/><text x="145" y="135" text-anchor="end">0.99 m + 0.0100 m</text><defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c33"/></marker></defs></svg>`,
   note: 'The Canvas figure is not available offline; this diagram is redrawn from the question text (a 1.00 m wide section: 0.99 m of insulation and a 0.0100 m steel rod side by side, both 22.0 cm thick).',
   sol: R`The rod and the insulation are <b>parallel</b> paths with the same \(\Delta T\). For a 1.00 m wide section:<br>steel \(kA/L = 22(0.0100\times1.00)/0.220 = 1.00\ \mathrm{W/K}\); insulation \(0.035(0.99\times1.00)/0.220 = 0.1575\ \mathrm{W/K}\).<br>\(\Delta T = 440/(1.00 + 0.1575) = 380\ \mathrm{K}\). The tiny steel rod carries 86 % of the heat (a thermal bridge).`}),
  {id: 't1q6', kind: 'tut', src: 'Tutorial 1, Q6', diff: 3,
   q: R`The carpenter from the previous question was also tasked with building a door with dimensions of 2.00 m × 0.95 m × 6.8 cm using a material with a thermal conductivity of 0.120 W/m·K. The door separates a room where the air temperature is 20.0 °C and the outside environment where the temperature is −8.0 °C. A 0.450 cm thick glass window covered in a protective film is added to the door after the fact. The windows has dimensions of 0.5-m × 0.5-m. The thermal resistance for the window with the protective film added is 0.6225 °C/W. What is the rate of heat transfer through the door assembly before and after adding the window?`,
   ans: '94 W before, 130 W after',
   sol: R`Before: \(R = 0.068/(0.120\cdot1.90) = 0.298\ \mathrm{K/W}\), \(\dot Q = 28.0/0.298 = 94\ \mathrm{W}\).<br>After (parallel paths): door area \(1.90 - 0.25 = 1.65\ \mathrm{m^2}\), \(R_{door} = 0.068/(0.120\cdot1.65) = 0.343\ \mathrm{K/W}\) → 81.5 W; window \(28.0/0.6225 = 45.0\) W. Total ≈ 126 W ≈ 130 W (2 s.f.).`},
  {id: 'mq2', kind: 'exam', src: 'Midterm Q&A, Q2', diff: 3,
   q: R`You are trying to better insulate your room for the coming winter in order to save on heating costs. One wall of your room is exposed to the outside where the air temperature is −20.0 °C. This wall is a composite wall with a 2.00 cm thick layer of drywall followed by a 10.00 cm thick layer of insulation and a 15.0 cm thick brick layer. A 1.50 m by 1.50 m window is found on this wall. The window has a thickness of 1.50 cm. You like to keep the temperature in your room at 19.0 °C.<br>(a) What is the rate of heat loss from the room through this wall?<br>(b) Which of the following two options would lead to a greater reduction in heat loss: plastering paper over the window only or plastering paper over the wall (but not the window)? Justify your answer. The paper has a thickness of 0.750 mm and a thermal conductivity of \(k_{paper} = 0.0500\) W/mK.`,
   ans: '(a) 4.87 × 10³ W · (b) paper on the window only (2.79 kW vs 4.87 kW)', simg: 'img/mq_s2.webp', slab: 'Official solution (Midterm Q&A solutions)',
   sol: R`The solution uses a 15.0 m² wall (12.75 m² of wall + 2.25 m² of window) and \(k_{drywall} = 0.254\), \(k_{insulation} = 0.0400\), \(k_{brick} = 1.50\), \(k_{glass} = 0.800\) W/mK.<br>(a) \(R_{wall} = \frac{1}{12.75}\left(\frac{0.020}{0.254} + \frac{0.100}{0.0400} + \frac{0.150}{1.50}\right) = 0.210\ \mathrm{K/W}\); \(R_{window} = 0.0150/(0.800\cdot2.25) = 0.00833\ \mathrm{K/W}\).<br>\(\dot Q = 39\left(\frac{1}{0.00833} + \frac{1}{0.210}\right) = 4.87\times10^{3}\ \mathrm{W}\).<br>(b) Paper adds \(0.000750/(0.0500A)\). On the window: \(R = 0.01500\) K/W → \(\dot Q = 2.79\) kW. On the wall: \(R = 0.2112\) K/W → \(\dot Q = 4.87\) kW (almost no change). Cover the window: it is the weak path.`,
   note: 'The numerical answer sheet says 4.87 × 10⁵ W; the handwritten solution (4867.587 W = 4.87 × 10³ W) is correct. The handout also omits the wall area and the k values; the solution uses the values above.'},
  {id: 'g15a', kind: 'gen', src: 'New practice', diff: 4,
   q: R`A freezer wall is 0.50 mm steel (\(k = 45\)), 6.0 cm polyurethane foam (\(k = 0.025\)) and 1.0 mm plastic (\(k = 0.20\) W/m·K). The inside surface is at −18 °C and the outside surface at 24 °C. Over 3.0 m² of wall, 3.0 % of the area is a steel bracket that runs straight through the foam (steel replaces the foam there). Find (a) the heat flow without the bracket; (b) with the bracket; (c) the fraction of the heat in (b) that flows through the bracket.`,
   ans: '(a) ≈ 52 W · (b) ≈ 650 W · (c) ≈ 92 %',
   sol: R`Per m²: \(R''_{steel} = 0.0005/45 = 1.1\times10^{-5}\), \(R''_{foam} = 0.060/0.025 = 2.40\), \(R''_{plastic} = 0.001/0.20 = 0.005\). Total ≈ 2.405 m²K/W.<br>(a) \(\dot Q = 3.0(42)/2.405 = 52\ \mathrm{W}\).<br>(b) Bracket path (0.090 m²): \(R'' = 0.0005/45 + 0.060/45 + 0.005 = 6.35\times10^{-3}\) → \(\dot Q = 0.090(42)/6.35\times10^{-3} = 595\ \mathrm{W}\). Foam path (2.91 m²): \(2.91(42)/2.405 = 50.8\ \mathrm{W}\). Total ≈ 646 W: a 3 % bridge multiplies the loss by 12.<br>(c) \(595/646 = 0.92\): 92 % of the heat leaks through 3 % of the area.`}
 ]},

{id: '1.6', title: 'Convection and radiation', lec: 'Lecture 4', sl: 'L4:28-35',
 book: 'UP ch. 1: 117',
 notes: R`
<p><b>Convection</b> moves energy with a flowing fluid: natural (warm fluid rises) or forced (fans, pumps). In this course it usually appears as a given rate (W or W/m²) leaving a surface.</p>
<p><b>Radiation</b>: every object above 0 K emits electromagnetic radiation. It needs no medium (sunlight crosses vacuum).</p>
<div class="eq">\(\dot Q = \sigma A e T^4,\qquad \dot Q_{net} = \sigma A e\,(T^4 - T_{surr}^4),\qquad \sigma = 5.67\times10^{-8}\ \mathrm{W/m^2K^4}\)</div>
<ul><li><b>T must be in kelvin.</b> Doubling T multiplies the emitted power by 16.</li>
<li>\(0 \le e \le 1\): a good emitter is also a good absorber; shiny surfaces (low \(e\)) reflect.</li>
<li>Equilibrium temperature of a sunlit plate: absorbed power = emitted power. Check how many faces radiate (both faces if the plate is thin and in open air).</li>
<li>Newton's cooling idea: heat loss is faster when \(\Delta T\) with the surroundings is larger. That is why cream should be added to coffee right away if you want it to stay hot.</li></ul>
<div class="warn"><b>Common mistakes:</b> using °C in \(T^4\); forgetting the surroundings radiate back (net radiation); including radiation when the question says to neglect it.</div>`,
 qs: [
  {id: 'l4ic2a', kind: 'ic', src: 'Lecture 4, iClicker 2a', diff: 1, q: R`A person pours a cup of hot coffee, intending to drink it 5 minutes later. To keep the coffee as hot as possible, should she put the cream in now or in 5 minutes?`,
   mc: ['Now', 'In 5 minutes', 'It doesn’t matter', 'Coffee is gross'], key: 'a', ans: 'a. Now',
   sol: R`Heat loss to the room (convection + radiation) is faster when the coffee is hotter. Adding the cream first lowers the temperature, which slows the losses for the whole 5 minutes.`},
  {id: 'l4ic2b', kind: 'ic', src: 'Lecture 4, iClicker 2b', diff: 2, q: R`Which of the following statement best describes the reason for the answer you selected in part a:`,
   mc: ['Adding the cream later keeps the coffee hotter because the coffee has then less time to come to thermal equilibrium.', 'Adding the cream immediately lowers the coffee temperature, reducing the temperature difference with the surroundings and therefore slowing the rate of heat loss.', 'The coffee loses heat at a constant rate regardless of its temperature as its mass and heat capacity are constant, so the timing of adding cream has no effect.', 'The coffee will be hotter if you wait to pour the cream because adding the cream will lower the temperature of the coffee from energy flowing from the coffee to the cream.', 'The cream acts as an insulating layer on top of the coffee, preventing heat transfer.'], key: 'b',
   ans: 'b', sol: R`Rate of loss \(\propto \Delta T\) (and \(T^4 - T_{surr}^4\) for radiation): smaller \(\Delta T\) means slower losses.`},
  {id: 'g16a', kind: 'gen', src: 'New practice', diff: 1,
   q: R`A person's skin (\(e = 0.97\), area 1.50 m²) is at 33 °C in a room whose walls are at 20 °C. What is the net rate of energy loss by radiation?`,
   ans: '≈ 116 W', sol: R`\(\dot Q_{net} = \sigma Ae(T^4 - T_s^4) = 5.67\times10^{-8}(1.50)(0.97)(306.15^4 - 293.15^4)\)<br>\(= 8.25\times10^{-8}(8.785\times10^{9} - 7.385\times10^{9}) = 8.25\times10^{-8}(1.400\times10^{9}) = 116\ \mathrm{W}\).`},
  {id: 'g16b', kind: 'gen', src: 'New practice', diff: 2,
   q: R`The filament of a lamp radiates 60 W at 2500 K. If the supply voltage drops and the filament runs at 2200 K (same area and emissivity), what power does it radiate?`,
   mc: ['52.8 W', '46.5 W', '36.0 W', '27.4 W'], key: 'c', ans: 'c. 36 W',
   sol: R`\(\dot Q \propto T^4\): \(60(2200/2500)^4 = 60(0.88)^4 = 60(0.5997) = 36.0\ \mathrm{W}\). A 12 % temperature drop cuts the power by 40 %.`},
  A('A1Q10', {diff: 2, ans: 'a. 5.5 W · b. −106 °C',
   fig: R`<svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14"><rect x="20" y="20" width="40" height="110" fill="#e9a3a0" stroke="#555"/><text x="40" y="145" text-anchor="middle">hot</text><rect x="60" y="62" width="200" height="26" fill="#d99a5b" stroke="#555"/><rect x="260" y="62" width="200" height="26" fill="#9aa2aa" stroke="#555"/><rect x="460" y="20" width="40" height="110" fill="#a3c4e9" stroke="#555"/><text x="480" y="145" text-anchor="middle">cold</text><text x="160" y="80" text-anchor="middle">copper, 1.00 m</text><text x="360" y="80" text-anchor="middle">steel, 1.00 m</text><text x="66" y="52">100.0 °C</text><text x="260" y="52" text-anchor="middle">65 °C</text><text x="455" y="52" text-anchor="end">T = ?</text><path d="M260 56v6" stroke="#333"/></svg>`,
   note: 'Redrawn from the question text (the Canvas figure is not available offline). The emissivities are not needed: they are a distractor.',
   sol: R`a. Through the copper: \(\dot Q = kA\Delta T/L = 390(4.00\times10^{-4})(100.0-65)/1.00 = 5.46\ \mathrm{W} \approx 5.5\ \mathrm{W}\).<br>b. The same 5.46 W crosses the steel: \(\Delta T = \dot Q L/(kA) = 5.46(1.00)/(80.0\cdot4.00\times10^{-4}) = 170.6\ ^{\circ}\mathrm{C}\), so \(T = 65 - 170.6 = -106\ ^{\circ}\mathrm{C}\).`}),
  {id: 'fq1', kind: 'exam', src: 'Final Q&A, Q1', diff: 3,
   q: R`A solar collector is placed in direct sunlight where it absorbs energy at a rate of \(8.00\times10^{2}\ \mathrm{W/m^2}\). The surface of the solar collector has an emissivity of 0.75. What is the equilibrium temperature of the collector? You may neglect any heat losses due to conduction and convection.`,
   ans: '≈ 310 K (official answer)',
   sol: R`At equilibrium the absorbed power equals the radiated power. A flat plate in open air radiates from <b>both</b> faces, while it absorbs on one face of area \(A\):<br>\(800A = 2\,\sigma e A T^4 \Rightarrow T^4 = \dfrac{800}{2(0.75)(5.67\times10^{-8})} = 9.41\times10^{9} \Rightarrow T = 311\ \mathrm{K}\).`,
   note: 'If you assume it radiates from one face only, you get T = 370 K. The official answer (310 K) corresponds to emission from both faces; state your assumption on the exam.'},
  {id: 'g16c', kind: 'gen', src: 'New practice', diff: 4,
   q: R`A thin spherical satellite (radius 0.80 m, \(e = 0.60\)) in deep space has 450 W of electronics inside and also absorbs 1360 W/m² of sunlight over its cross-section \(\pi r^2\) with an absorptivity equal to its emissivity. Ignoring radiation from space, find its steady surface temperature.`,
   ans: '≈ 296 K (≈ 23 °C)',
   sol: R`Power in: \(450 + 0.60(1360)\pi(0.80)^2 = 450 + 1641 = 2091\ \mathrm{W}\).<br>Power out from the whole surface \(4\pi r^2 = 8.04\ \mathrm{m^2}\): \(\sigma eAT^4\).<br>\(T^4 = 2091/(5.67\times10^{-8}\cdot0.60\cdot8.04) = 7.64\times10^{9}\Rightarrow T = 296\ \mathrm{K}\).`}
 ]}
]});

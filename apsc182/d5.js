/* Module 5: Kinetics, equilibrium, acids & bases (Lectures 15–19) */
U({n: 5, id: 'm5', title: 'Kinetics, Equilibrium, Acids & Bases', lec: 'Lectures 15–19', topics: [

{id: '5.1', title: 'Reaction rates and rate laws', lec: 'Lecture 15', sl: 'L15:1-24',
 book: 'CHEM ch. 14: 8, 19, 23, 29',
 notes: R`
<div class="eq">For \(aA + bB \to cC + dD\): \(\text{rate} = -\dfrac{1}{a}\dfrac{\Delta[A]}{\Delta t} = -\dfrac1b\dfrac{\Delta[B]}{\Delta t} = \dfrac1c\dfrac{\Delta[C]}{\Delta t}\)</div>
<div class="eq">Rate law: \(\text{rate} = k[A]^m[B]^n\), overall order \(m+n\)</div>
<ul><li>Orders come from <b>experiment</b>, not from the coefficients (unless the step is elementary).</li>
<li>Method of initial rates: pick two runs where only one concentration changes: \(\dfrac{r_2}{r_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^m\).</li>
<li>Units of k: M<sup>1−n</sup>·s<sup>−1</sup> (0th: M/s, 1st: s⁻¹, 2nd: M⁻¹s⁻¹, 3rd: M⁻²s⁻¹).</li>
<li>Rates increase with concentration, temperature, surface area and catalysts.</li></ul>
<div class="warn"><b>Common mistakes:</b> forgetting the 1/coefficient in the rate definition; mixing "rate of disappearance of X" with "rate of reaction".</div>`,
 qs: [
  {id: 'l15ic1', kind: 'ic', src: 'Lecture 15, iClicker 1', diff: 1,
   q: R`The rate law for the reaction \(\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}\) is first order in H₂ and 2nd order in NO. What happens to the reaction rate when the concentration of H₂ and NO are both doubled?`,
   mc: ['The rate doubles', 'The rate increases by a factor of 4.', 'The rate increases by a factor of 8.', 'The rate increases by a factor of 16.', 'The rate doesn’t change.'], key: 'c', ans: 'c (×8)',
   sol: R`\(2^2\times2^1 = 8\).`},
  {id: 't5q1', kind: 'tut', src: 'Tutorial 5, Q1', diff: 1,
   q: R`Consider a hypothetical reaction between A, B and C. The reaction is first order in A, zeroth order in B and second order in C.<br>(a) What is the rate law?<br>(b) How does the rate change when [A] is doubled?<br>(c) When [B] is tripled?<br>(d) When [C] is tripled?<br>(e) By what factor does the rate change when the concentrations of all three reactants are halved?`,
   ans: '(a) rate = k[A][C]² · (b) ×2 · (c) no change · (d) ×9 · (e) ×1/8',
   sol: R`(e) \((1/2)(1/2)^2 = 1/8\).`},
  {id: 'l15ex1', kind: 'ex', src: 'Lecture 15, Example 1', diff: 1,
   q: R`\(\ce{H2O2(aq) + 3I-(aq) + 2H+(aq) -> I3- + 2H2O(l)}\). In the first 10 seconds of the reaction, the concentration of I⁻ drops from 1.000 M to 0.868 M.<br>a. Calculate the average rate of reaction over the first 10 seconds.<br>b. Determine the rate of change of H⁺ concentration over the same time period.`,
   ans: 'a. 0.0044 M/s · b. −0.0088 M/s', simg: 'L15:12-13',
   sol: R`a. \(-\tfrac13(0.868 - 1.000)/10 = 0.0044\ \mathrm{M/s}\). b. \(\Delta[\ce{H+}]/\Delta t = -2(0.0044) = -0.0088\ \mathrm{M/s}\).`},
  {id: 't5q2', kind: 'tut', src: 'Tutorial 5, Q2', diff: 2,
   q: R`\(\ce{2ClO2(aq) + 2OH-(aq) -> ClO3-(aq) + ClO2-(aq) + H2O(l)}\)<table><tr><th>Exp</th><th>[ClO₂] (M)</th><th>[OH⁻] (M)</th><th>Initial rate (M/s)</th></tr><tr><td>1</td><td>0.060</td><td>0.030</td><td>0.0248</td></tr><tr><td>2</td><td>0.020</td><td>0.030</td><td>0.00276</td></tr><tr><td>3</td><td>0.020</td><td>0.090</td><td>0.00828</td></tr></table>(a) Determine the rate law, the rate constant and its units.<br>(b) Calculate the rate when [ClO₂] = 0.100 M and [OH⁻] = 0.0500 M.`,
   ans: '(a) rate = k[ClO₂]²[OH⁻], k = 2.3 × 10² M⁻²s⁻¹ · (b) 0.12 M/s',
   sol: R`1 vs 2: [ClO₂] ×3 → rate ×8.99 → order 2. 2 vs 3: [OH⁻] ×3 → rate ×3 → order 1.<br>\(k = 0.00276/(0.020^2\cdot0.030) = 230\ \mathrm{M^{-2}s^{-1}}\). (b) \(230(0.100)^2(0.0500) = 0.12\ \mathrm{M/s}\).`},
  {id: 'l15ex2', kind: 'ex', src: 'Lecture 15, Example 2', diff: 2,
   q: R`Rates are given for the disappearance of NO in \(\ce{2NO(g) + O2(g) -> 2NO2(g)}\).<table><tr><th>Exp</th><th>[NO] (M)</th><th>[O₂] (M)</th><th>Initial rate (M/s)</th></tr><tr><td>1</td><td>0.0126</td><td>0.0125</td><td>1.41 × 10⁻²</td></tr><tr><td>2</td><td>0.0252</td><td>0.0125</td><td>5.64 × 10⁻²</td></tr><tr><td>3</td><td>0.0252</td><td>0.0250</td><td>1.13 × 10⁻¹</td></tr></table>a. What is the rate law? b. Determine the average rate constant and its units. c. What are the rates of disappearance of NO and O₂ when [NO] = 0.0750 M and [O₂] = 0.0100 M?`,
   ans: 'a. rate = k[NO]²[O₂] · b. 7.11 × 10³ M⁻²s⁻¹ · c. NO 0.400 M/s, O₂ 0.200 M/s', simg: 'L15:20-23',
   sol: R`[NO] ×2 → ×4 (order 2); [O₂] ×2 → ×2 (order 1). k from each run ≈ 7.11 × 10³. Rate of NO loss \(= 7.11\times10^3(0.0750)^2(0.0100) = 0.400\ \mathrm{M/s}\); O₂ is consumed half as fast: 0.200 M/s.`},
  A('A5Q6', {diff: 3, q: R`<p>\(\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}\)</p><table><tr><th>Exp</th><th>[NO]₀ (M)</th><th>[H₂]₀ (M)</th><th>Initial rate of N₂ formation (M/min)</th></tr><tr><td>1</td><td>0.0060</td><td>0.0010</td><td>1.8 × 10⁻⁴</td></tr><tr><td>2</td><td>0.0060</td><td>0.0020</td><td>3.6 × 10⁻⁴</td></tr><tr><td>3</td><td>0.0010</td><td>0.0060</td><td>0.30 × 10⁻⁴</td></tr><tr><td>4</td><td>0.0020</td><td>0.0060</td><td>1.2 × 10⁻⁴</td></tr></table><p>a. Order with respect to NO? b. Order with respect to H₂? c. Overall order? d. Proposed mechanism: Step 1 \(\ce{NO + NO <=> N2O2}\); Step 2 \(\ce{N2O2 + H2 -> H2O + N2O}\); Step 3 \(\ce{N2O + H2 -> N2 + H2O}\). Is step 1 the rate-limiting step?</p>`,
   ans: 'a. 2nd · b. 1st · c. 3rd · d. No',
   sol: R`3→4: [NO] ×2, rate ×4 → 2nd. 1→2: [H₂] ×2, rate ×2 → 1st. If step 1 were slow, the rate law would be k[NO]² with no H₂ dependence, which contradicts the data; step 2 is slow (fast pre-equilibrium in step 1 gives rate = k[NO]²[H₂]).`})
 ]},

{id: '5.2', title: 'Integrated rate laws and half-life', lec: 'Lecture 15', sl: 'L15:25-36',
 book: 'CHEM ch. 14: 31, 41, 43',
 notes: R`
<table><tr><th>Order</th><th>Integrated law</th><th>Linear plot</th><th>Half-life</th></tr>
<tr><td>0</td><td>\([A] = [A]_0 - kt\)</td><td>[A] vs t</td><td>\([A]_0/2k\)</td></tr>
<tr><td>1</td><td>\(\ln[A] = \ln[A]_0 - kt\)</td><td>ln[A] vs t</td><td>\(\ln2/k\) (constant)</td></tr>
<tr><td>2</td><td>\(1/[A] = 1/[A]_0 + kt\)</td><td>1/[A] vs t</td><td>\(1/(k[A]_0)\)</td></tr></table>
<ul><li>Whichever plot is a straight line gives the order; slope = −k (0th, 1st) or +k (2nd).</li>
<li>First order: after n half-lives, fraction left = \((1/2)^n\). Works with partial pressures too (\(P \propto n\)).</li>
<li>Gas evolved collected over water: subtract the vapor pressure, convert to moles, then to reactant consumed.</li></ul>
<div class="warn"><b>Common mistakes:</b> using log instead of ln; "80 % decomposed" means 20 % remains.</div>`,
 qs: [
  {id: 'l15ic2', kind: 'ic', src: 'Lecture 15, iClicker 2', diff: 1, img: 'L15:34', q: '',
   mc: ['0th order', '1st order', '2nd order'], key: 'b', ans: 'b. 1st order', sol: R`Only ln[A] vs t is linear.`},
  {id: 'l15ex3', kind: 'ex', src: 'Lecture 15, Example 3', diff: 1,
   q: R`The rate constant for the 1st order decomposition of cyclobutane, C₄H₈, at 500 °C is 9.2 × 10⁻³ s⁻¹. How long will it take for 80.0 % of the sample of C₄H₈ to decompose?`,
   ans: '175 s', simg: 'L15:32-33', sol: R`\(t = \ln(1/0.200)/k = 1.609/9.2\times10^{-3} = 175\ \mathrm{s}\).`},
  A('A5Q8', {diff: 1, ans: 'a. 3.13 % · b. 1.9e-3 M/s',
   sol: R`a. 900/180 = 5 half-lives: \((1/2)^5 = 3.13\%\). b. \(k = \ln2/180 = 3.85\times10^{-3}\ \mathrm{s^{-1}}\); rate = k(0.50) = 1.9 × 10⁻³ M/s.`}),
  {id: 't5q3', kind: 'tut', src: 'Tutorial 5, Q3', diff: 2,
   q: R`Sucrose (C₁₂H₂₂O₁₁) reacts in dilute acid to form glucose and fructose. At 23 °C the following data was obtained:<table><tr><th>t (min)</th><td>0</td><td>39</td><td>80</td><td>140</td><td>210</td></tr><tr><th>[C₁₂H₂₂O₁₁] (M)</th><td>0.316</td><td>0.274</td><td>0.238</td><td>0.190</td><td>0.146</td></tr></table>(a) What is the reaction order? (b) What is the rate constant?`,
   ans: '(a) 1st order · (b) 3.68 × 10⁻³ min⁻¹',
   sol: R`ln[A] vs t is linear (ln values: −1.152, −1.295, −1.435, −1.661, −1.924). Slope: \(k = \ln(0.316/0.146)/210 = 3.68\times10^{-3}\ \mathrm{min^{-1}}\).`},
  A('A5Q7', {diff: 2, ans: 'a. 1.7 kPa · b. 0.87 kPa · c. 3.0 kPa',
   sol: R`a. \(n = 1.00/108.0 = 9.26\times10^{-3}\) mol; \(P = nRT/V = 9.26\times10^{-3}(8.314)(338.15)/0.015 = 1.74\ \mathrm{kPa}\).<br>b. One half-life: 0.87 kPa.<br>c. 0.87 kPa reacted → NO₂ 1.74, O₂ 0.43: total 0.87 + 1.74 + 0.43 = 3.0 kPa.`}),
  {id: 'fq5', kind: 'exam', src: 'Final Q&A, Q5', diff: 3,
   q: R`Hypochlorous acid (HOCl) disinfects tap water; regulations require at least 0.20 mg/L everywhere. The pipes have an inner diameter of 40.0 cm, the minimum flow rate is 1000 L/min, and the furthest customer is 25 km from the plant. HOCl has a half-life of 15.0 hours (1st order). What minimum HOCl dose must be in the water at the plant?`,
   ans: '2.3 mg/L',
   sol: R`\(v = Q/A = 1.000\ \mathrm{m^3/min}/(\pi\,0.200^2) = 7.96\ \mathrm{m/min}\); travel time \(= 25\,000/7.96 = 3142\ \mathrm{min} = 52.4\ \mathrm{h}\) = 3.49 half-lives.<br>\(C_0 = 0.20\times2^{3.49} = 2.3\ \mathrm{mg/L}\).`},
  A('A5Q10', {diff: 4, ans: '22.6 min',
   sol: R`N₂O wanted: \(P = (756 - 12.8)/760\) atm; \(n = PV/RT = 98\,000(50.0\times10^{-6})/(8.314\cdot288.15) = 2.07\times10^{-3}\ \mathrm{mol}\).<br>Initial nitramide: 0.165(0.105) = 0.01733 mol. \(k = \ln2/123\).<br>\(t = \ln\dfrac{0.01733}{0.01733 - 0.00207}/k = 0.1271/0.005635 = 22.6\ \mathrm{min}\).`}),
  {id: 'g52a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`The dimerization \(\ce{2C4H6 -> C8H12}\) is second order with k = 0.0140 M⁻¹s⁻¹ (rate = k[C₄H₆]²). Starting from [C₄H₆]₀ = 0.0200 M: (a) what is the half-life? (b) what is [C₄H₆] after 30.0 min? (c) how long until 90 % has reacted?`,
   ans: '(a) 3.57 × 10³ s · (b) 0.0133 M · (c) 3.21 × 10⁴ s',
   sol: R`(a) \(1/(0.0140\cdot0.0200) = 3571\ \mathrm{s}\). (b) \(1/[A] = 50 + 0.0140(1800) = 75.2\Rightarrow 0.0133\ \mathrm{M}\). (c) \(1/0.00200 - 50 = 450 = 0.0140t\Rightarrow t = 3.21\times10^4\ \mathrm{s}\). Note the second half-life is twice as long as the first.`}
 ]},

{id: '5.3', title: 'Activation energy, mechanisms and catalysts', lec: 'Lecture 16', sl: 'L16:1-29',
 book: 'CHEM ch. 14: 15, 51, 59, 61, 65, 71, 73, 79, 95',
 notes: R`
<div class="eq">\(k = Ae^{-E_a/RT}\qquad \ln\dfrac{k_1}{k_2} = \dfrac{E_a}{R}\left(\dfrac1{T_2} - \dfrac1{T_1}\right)\)</div>
<ul><li>Plot ln k vs 1/T: slope = −E<sub>a</sub>/R. Higher E<sub>a</sub> → smaller k and more sensitive to T.</li>
<li>Energy profile: E<sub>a,reverse</sub> = E<sub>a,forward</sub> − ΔE.</li>
<li><b>Mechanism</b>: elementary steps; for an elementary step the rate law follows the coefficients (molecularity). Steps must add to the overall reaction.</li>
<li>The <b>slow (rate-determining) step</b> sets the rate law. If it contains an intermediate, eliminate it using the fast equilibrium before it: \(k_f[\ldots] = k_r[\text{int}]\).</li>
<li><b>Intermediate</b>: formed then consumed. <b>Catalyst</b>: consumed then regenerated; it lowers E<sub>a</sub> and does not change ΔH or K.</li></ul>
<div class="warn"><b>Common mistakes:</b> °C in Arrhenius; writing the overall reaction's coefficients as the rate law.</div>`,
 qs: [
  {id: 'l16ic1', kind: 'ic', src: 'Lecture 16, iClicker 1', diff: 1,
   q: R`Two toll booths in series: booth A lets 2 cars per minute through, booth B lets 5 cars per minute. To increase the number of cars getting through the section, what would lead to the best outcome?`,
   mc: ['Increasing the rate at booth A.', 'Increasing the rate at booth B.'], key: 'a', ans: 'a',
   sol: R`The slowest step (booth A) limits the overall rate, like a rate-determining step.`},
  {id: 'l16ic2', kind: 'ic', src: 'Lecture 16, iClicker 2', diff: 1, img: 'L16:15', q: '',
   mc: ['forward reaction 1', 'reverse reaction 1', 'forward reaction 2', 'reverse reaction 2'], key: 'd', ans: 'd',
   sol: R`Reverse 2 has the largest barrier: 25 + 15 = 40 kJ/mol, so the smallest k.`},
  {id: 'l16ex1', kind: 'ex', src: 'Lecture 16, Example 1', diff: 2, img: 'L16:13',
   q: R`Use the data to calculate the activation energy for the decomposition of HI.`, ans: '1.85 × 10⁵ J/mol', simg: 'L16:14',
   sol: R`\(E_a = R\ln(k_1/k_5)/(1/T_5 - 1/T_1) = 8.314\ln(3.95\times10^{-2}/3.52\times10^{-7})/(1/555 - 1/781) = 1.85\times10^5\ \mathrm{J/mol}\).`},
  {id: 't5q4', kind: 'tut', src: 'Tutorial 5, Q4', diff: 2,
   q: R`The first-order rate constant for the reaction of an organic compound with water varies with temperature:<table><tr><th>T (K)</th><td>300</td><td>320</td><td>340</td><td>355</td></tr><tr><th>k (s⁻¹)</th><td>3.2 × 10⁻¹¹</td><td>1.0 × 10⁻⁹</td><td>3.0 × 10⁻⁸</td><td>2.4 × 10⁻⁷</td></tr></table>Calculate the activation energy in kJ/mol.`,
   ans: '1.5 × 10² kJ/mol',
   sol: R`Endpoints: \(E_a = 8.314\ln(7500)/(1/300 - 1/355) = 1.44\times10^5\ \mathrm{J/mol}\); the best-fit slope of ln k vs 1/T gives ≈ 1.5 × 10² kJ/mol.`},
  A('A5Q9', {diff: 2, q: R`<p>\(\ce{C2H5I + OH- -> C2H5OH + I-}\) in ethanol:</p><table><tr><th>T (°C)</th><td>15.83</td><td>32.02</td><td>59.75</td><td>90.61</td></tr><tr><th>k (M⁻¹s⁻¹)</th><td>5.03 × 10⁻⁵</td><td>3.68 × 10⁻⁴</td><td>6.71 × 10⁻³</td><td>0.119</td></tr></table><p>a. Activation energy from the data at 15.83 °C and 59.75 °C (J/mol, 4 s.f.). b. Frequency factor using the data at 90.61 °C. c. Rate constant at 100 °C.</p>`,
   ans: 'a. 8.911e4 J/mol · b. 7.45e11 M⁻¹s⁻¹ · c. 0.250 M⁻¹s⁻¹',
   sol: R`a. \(E_a = 8.314\ln(6.71\times10^{-3}/5.03\times10^{-5})/(1/288.98 - 1/332.90) = 8.911\times10^4\).<br>b. \(A = 0.119/e^{-89\,110/(8.314\cdot363.76)} = 7.45\times10^{11}\). c. \(k = Ae^{-E_a/(R\cdot373.15)} = 0.250\).`}),
  {id: 'l16ex2', kind: 'ex', src: 'Lecture 16, Example 2', diff: 2,
   q: R`Step 1: \(\ce{NO(g) + Cl2(g) <=> NOCl2}\) (fast)<br>Step 2: \(\ce{NOCl2(g) + NO(g) -> 2NOCl(g)}\) (slow)<br>Write the overall reaction and the predicted rate law.`,
   ans: R`\(\ce{2NO + Cl2 -> 2NOCl}\); rate = k[NO]²[Cl₂]`, simg: 'L16:22-23',
   sol: R`Slow step: rate = k₂[NOCl₂][NO]. NOCl₂ is an intermediate; fast equilibrium: [NOCl₂] = (k₁/k₋₁)[NO][Cl₂]. So rate = k[NO]²[Cl₂].`},
  {id: 'l16ex3', kind: 'ex', src: 'Lecture 16, Example 3', diff: 1,
   q: R`Step 1: \(\ce{Cl(g) + O3(g) -> ClO(g) + O2(g)}\); Step 2: \(\ce{ClO(g) + O(g) -> Cl(g) + O2(g)}\).<br>a. Determine the overall equation. b. Classify each species as reactant, product, intermediate or catalyst.`,
   ans: R`a. \(\ce{O3 + O -> 2O2}\) · b. O₃, O reactants; O₂ product; ClO intermediate; Cl catalyst`, simg: 'L16:26-27',
   sol: R`ClO is made in step 1 and used in step 2 (intermediate); Cl is used first and regenerated (catalyst).`},
  {id: 'ep10', kind: 'exam', src: 'Extra Practice, Q10', diff: 4,
   q: R`Hydrogen peroxide bought 14 days ago at 0.90 M was left in a car at 32 °C. The decomposition \(\ce{2H2O2(aq) -> 2H2O(l) + O2(aq)}\) is elementary, with k = 2.29 × 10⁻⁴ M⁻¹s⁻¹ at 10.0 °C and 1.06 × 10⁻³ M⁻¹s⁻¹ at 25.0 °C. How much peroxide is left?`,
   ans: '4.0 × 10⁻⁴ M', simg: 'img/ep_s10.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`Elementary → rate = k[H₂O₂]², second order. \(E_a = 71.7\ \mathrm{kJ/mol}\); k at 305.15 K = 2.058 × 10⁻³. \(1/[A] = 2.058\times10^{-3}(1.21\times10^6) + 1/0.90 = 2.49\times10^3\Rightarrow[A] = 4.0\times10^{-4}\ \mathrm{M}\).`}
 ]},

{id: '5.4', title: 'Equilibrium constants and ICE tables', lec: 'Lecture 17', sl: 'L17:1-28',
 book: 'CHEM ch. 15: 6, 15, 21, 23, 33, 35, 43, 45, 73, 91',
 notes: R`
<p>At equilibrium the forward and reverse <b>rates</b> are equal; concentrations are constant but not equal, and both reactions keep going.</p>
<div class="eq">\(aA + bB \rightleftharpoons cC + dD:\quad K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}\qquad K_p = K_c(RT)^{\Delta n}\)</div>
<ul><li>Leave out pure solids and liquids. Δn = moles of gas products − reactants; R = 0.08206 L·atm/mol·K.</li>
<li>Reverse the reaction: 1/K. Multiply by n: Kⁿ. Add reactions: multiply K's.</li>
<li>K ≫ 1: products favored; K ≪ 1: reactants favored. K depends only on T.</li>
<li><b>ICE table</b>: Initial, Change (by stoichiometry, ±x), Equilibrium; substitute into K and solve (quadratic or perfect square). If K is very small, assume x ≪ initial and check (5 % rule).</li></ul>
<div class="warn"><b>Common mistakes:</b> using moles instead of concentrations in K<sub>c</sub>; forgetting coefficients as exponents in the ICE changes.</div>`,
 qs: [
  {id: 'l17ic1', kind: 'ic', src: 'Lecture 17, iClicker 1', diff: 1, q: R`Which of the following best describes a chemical reaction at equilibrium?`,
   mc: ['The reaction has stopped because all reactants have been converted into products.', 'The concentrations of reactants and products are equal.', 'The forward and reverse reactions occur at the same rate.', 'The reaction has stopped, and the concentrations of the reactants and products remain constant.'], key: 'c', ans: 'c', sol: R`Dynamic equilibrium: both directions continue at equal rates.`},
  {id: 'l17ic2', kind: 'ic', src: 'Lecture 17, iClicker 2', diff: 2,
   q: R`Elementary reactions \(C + D \to E + E\) (rate = k₁[C][D]) and \(E + E \to C + D\) (rate = k₂[E]²). Which statements are false? a. At equilibrium k₁[C][D] = k₂[E]². b. At equilibrium [C][D]/[E]² is a constant. c. At equilibrium the concentrations of C and D must be the same. d. At equilibrium C and D still react to form E. e. At equilibrium k₁ and k₂ must be the same.`,
   ans: 'c and e are false', sol: R`Only the rates are equal; K = k₁/k₂ need not be 1, and [C] ≠ [D] in general.`},
  {id: 'l17ex1', kind: 'ex', src: 'Lecture 17, Example 1', diff: 1,
   q: R`\(\ce{2HI(g) <=> H2(g) + I2(g)}\) at 425 °C. At equilibrium [HI] = 3.53 × 10⁻³ M, [H₂] = [I₂] = 4.79 × 10⁻⁴ M. What is K<sub>c</sub>?`,
   ans: '0.0184', simg: 'L17:17-18', sol: R`\(K_c = (4.79\times10^{-4})^2/(3.53\times10^{-3})^2 = 0.0184\).`},
  {id: 'l17ex2', kind: 'ex', src: 'Lecture 17, Example 2', diff: 1,
   q: R`For \(\ce{2Cl2(g) + 2H2O(g) <=> 4HCl(g) + O2(g)}\), K<sub>p</sub> = 0.0752. Find K<sub>p</sub> for \(\ce{Cl2(g) + H2O(g) <=> 2HCl(g) + 1/2 O2(g)}\).`,
   ans: '0.274', simg: 'L17:21-22', sol: R`Halving the equation: \(K = \sqrt{0.0752} = 0.274\).`},
  {id: 'l17ex3', kind: 'ex', src: 'Lecture 17, Example 3', diff: 2,
   q: R`A vessel initially contains 1.000 × 10⁻³ M H₂ and 2.000 × 10⁻³ M I₂ and is heated to 448 °C: \(\ce{H2(g) + I2(g) <=> 2HI(g)}\). At equilibrium [HI] = 1.87 × 10⁻³ M. What is K<sub>c</sub>?`,
   ans: '≈ 50.5', simg: 'L17:24-26',
   sol: R`x = 0.935 × 10⁻³: [H₂] = 0.065 × 10⁻³, [I₂] = 1.065 × 10⁻³. \(K_c = (1.87\times10^{-3})^2/(0.065\times10^{-3}\cdot1.065\times10^{-3}) = 50.5\).`},
  {id: 'l17ic3', kind: 'ic', src: 'Lecture 17, iClicker 3', diff: 2, img: 'L17:27', q: '', ans: 'a',
   sol: R`Starting from B and C (no A), A must start at zero and rise, C must fall; with K<sub>p</sub> &lt; 1 the reactants end higher than the product. Only chart (a) shows that.`},
  {id: 't5q5', kind: 'tut', src: 'Tutorial 5, Q5', diff: 2,
   q: R`A mixture of 1.374 g of H₂ and 70.31 g of Br₂ is heated in a 2.00 L vessel at 700 K: \(\ce{H2(g) + Br2(g) <=> 2HBr(g)}\). At equilibrium the vessel contains 0.566 g of H₂. What is K<sub>c</sub>?`,
   ans: '58',
   sol: R`Moles: H₂ 0.6815 → 0.2808 (x = 0.4007); Br₂ 0.4400 → 0.0393; HBr 0.8015. Volumes cancel (Δn = 0): \(K_c = 0.8015^2/(0.2808\cdot0.0393) = 58\).`},
  A('A5Q1', {diff: 3, ans: '1.79',
   sol: R`Initial: H₂ 0.496 mol, H₂S 0.0311 mol, S₂ 0. S₂ forms 8.00 × 10⁻⁶ mol, so H₂S −1.6 × 10⁻⁵, H₂ +1.6 × 10⁻⁵. In 0.500 L: \(K_c = [\ce{H2S}]^2/([\ce{H2}]^2[\ce{S2}]) = 245\). Δn = −1: \(K_p = K_c(RT)^{-1} = 245/(0.08206\cdot1670) = 1.79\).`}),
  A('A5Q2', {diff: 2, ans: '12 L',
   sol: R`\(K_c = [\ce{I}]^2/[\ce{I2}] = (0.37/V)^2/(1/V) = 0.1369/V = 0.011\Rightarrow V = 12\ \mathrm{L}\).`}),
  {id: 'ep11', kind: 'exam', src: 'Extra Practice, Q11', diff: 2,
   q: R`When 1.50 mol of CO₂ and 1.50 mol of H₂ are placed in a 3.00 L container at 395 °C, \(\ce{CO2(g) + H2(g) <=> CO(g) + H2O(g)}\) occurs. If K<sub>c</sub> = 0.802, what are the equilibrium concentrations?`,
   ans: '[CO] = [H₂O] = 0.236 M; [CO₂] = [H₂] = 0.264 M', simg: 'img/ep_s11.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`\(x^2/(0.500 - x)^2 = 0.802\Rightarrow x/(0.500 - x) = 0.8955\Rightarrow x = 0.236\).`},
  A('A5Q5', {diff: 3, ans: '1.02 atm',
   sol: R`\(\ce{2SO3 <=> 2SO2 + O2}\): \(K_p = (2x)^2x/(1 - 2x)^2 = 1.6\times10^{-5}\). With 2x ≪ 1: \(4x^3 = 1.6\times10^{-5}\Rightarrow x = 0.0159\); exact root 0.0155. Total = 1 − 2x + 2x + x = 1 + x = 1.02 atm.`}),
  {id: 'fq4', kind: 'exam', src: 'Final Q&A, Q4', diff: 3,
   q: R`\(\ce{Cl2(g) <=> 2Cl(g)}\). (a) At equilibrium P(Cl) = 0.0100 atm and P(Cl₂) = 1.00 atm. What is K<sub>p</sub>? (b) The temperature is raised and K<sub>p</sub> = 1.61 × 10⁻⁴. What are the new equilibrium partial pressures?`,
   ans: '(a) 1.00 × 10⁻⁴ · (b) P(Cl₂) = 0.999 atm, P(Cl) = 1.27 × 10⁻² atm',
   sol: R`(b) \((0.0100 + 2x)^2/(1.00 - x) = 1.61\times10^{-4}\). Since x ≪ 1: \(0.0100 + 2x = 0.01269\), x = 1.35 × 10⁻³. P(Cl) = 0.0127 atm, P(Cl₂) = 0.999 atm.`}
 ]},

{id: '5.5', title: 'Reaction quotient and Le Châtelier’s principle', lec: 'Lecture 18', sl: 'L18:1-14',
 book: 'CHEM ch. 15: 61, 63, 69',
 notes: R`
<ul><li><b>Q</b> has the same form as K but uses current values. Q &lt; K: proceeds forward. Q &gt; K: proceeds in reverse. Q = K: at equilibrium.</li>
<li><b>Le Châtelier</b>: a disturbed equilibrium shifts to partly undo the disturbance.
<ul><li>Add a species → shift away from it; remove → shift toward it. (Solids/liquids: no effect.)</li>
<li>Decrease volume (increase P) → shift to the side with <b>fewer moles of gas</b>. Adding inert gas at constant V: no shift.</li>
<li>Temperature: treat heat as a reactant (endothermic) or product (exothermic). Only temperature changes K.</li></ul></li>
<li>A catalyst speeds up reaching equilibrium but does not shift it. Industrial processes may run hot for speed even if K drops.</li></ul>`,
 qs: [
  {id: 'l18ic1', kind: 'ic', src: 'Lecture 18, iClicker 1', diff: 1,
   q: R`At 950 K, K<sub>p</sub> = 1.75 for \(\ce{C(s) + CO2(g) <=> 2CO(g)}\). An empty vessel at 950 K is charged with 0.050 atm CO₂ and 3.0 atm CO. What happens?`,
   mc: ['Nothing, the system is already at equilibrium.', 'CO₂(g) decomposes to form more CO(g)', 'CO(g) decomposes to form C(s) and CO₂(g).', 'The system is unable to reach equilibrium until C(s) is added to the vessel.'], key: 'c', ans: 'c',
   sol: R`\(Q = 3.0^2/0.050 = 180 > 1.75\): reverse reaction.`},
  A('A5Q3', {diff: 1, ans: 'a. Low pressure · b. Increase',
   sol: R`2 mol gas → 4 mol gas: lower pressure (bigger volume) favours the side with more gas moles, so C₂H₂ increases.`}),
  {id: 'l18ex1', kind: 'ex', src: 'Lecture 18, Example 1', diff: 2,
   q: R`For the exothermic reaction \(\ce{PCl3(g) + Cl2(g) <=> PCl5(g)}\), K<sub>p</sub> = 0.0870 at 300 °C. A flask is charged with 0.50 atm PCl₃, 0.50 atm Cl₂ and 0.20 atm PCl₅.<br>a. Will the forward or reverse reaction proceed?<br>b. Effect of increasing the volume on the moles of Cl₂ at equilibrium?<br>c. Effect of increasing the temperature on the mole fraction of Cl₂?`,
   ans: 'a. Reverse · b. Increases · c. Increases', simg: 'L18:12-14',
   sol: R`a. Q = 0.20/(0.50·0.50) = 0.80 &gt; 0.0870 → reverse. b. Larger volume favours more gas moles (left). c. Exothermic: heating shifts left.`},
  {id: 't5q6', kind: 'tut', src: 'Tutorial 5, Q6', diff: 3,
   q: R`K<sub>c</sub> for the formation of ammonia from N₂ and H₂: 9.6 at 300 °C, 0.50 at 400 °C, 0.058 at 500 °C.<br>(a) Write the balanced equation. (b) Endothermic or exothermic? (c) Use ΔH°<sub>f</sub> to verify (b). (d) If 0.0250 mol of NH₃ is added to a 1.00 L container at 500 °C, what is the equilibrium [NH₃]?`,
   ans: '(a) N₂ + 3H₂ ⇌ 2NH₃ · (b) exothermic · (c) −92.38 kJ · (d) ≈ 2 × 10⁻⁴ M',
   sol: R`(b) K drops as T rises → exothermic. (c) 2(−46.19) = −92.38 kJ.<br>(d) Reverse: K = 1/0.058 = 17.2 = x(3x)³/(0.0250 − 2x)². Square root: \(5.196x^2 = 4.152(0.0250 - 2x)\) → x = 0.01242; [NH₃] = 0.0250 − 0.02484 = 1.6 × 10⁻⁴ M.`},
  {id: 't5q7', kind: 'tut', src: 'Tutorial 5, Q7', diff: 3,
   q: R`K<sub>c</sub> for \(\ce{C(s) + CO2(g) <=> 2CO(g)}\) is 1.9 at 1000 K and 0.133 at 298 K.<br>(a) Excess carbon reacts with 25.0 g of CO₂ in a 3.00 L vessel at 1000 K. How many grams of CO are produced? How many grams of carbon are consumed?<br>(b) In a smaller vessel, will the CO yield be unchanged, greater or smaller?<br>(c) Endothermic or exothermic?`,
   ans: '(a) 24 g CO, 5.2 g C · (b) smaller · (c) endothermic',
   sol: R`[CO₂]₀ = 0.1894 M; \(4x^2/(0.1894 - x) = 1.9\) → x = 0.1451. CO = 0.290 M × 3.00 L × 28.01 = 24 g; C = 0.435 mol × 12.01 = 5.2 g. (b) Higher pressure favours fewer gas moles (left). (c) K rises with T.`},
  A('A5Q4', {diff: 4, ans: 'a. 0.9 · b. 0.1',
   sol: R`New V = 3.00 L. Q = (0.0580/3)²/(0.971/3) = 1.15 × 10⁻³ &lt; K → forward. \((0.0580 + 2x)^2/(3.00(0.971 - x)) = 4.61\times10^{-3}\) → x = 0.0281. N₂O₄ 0.943, NO₂ 0.114 mol → mole fractions 0.89 and 0.11.`})
 ]},

{id: '5.6', title: 'Acids, bases and pH', lec: 'Lectures 18–19', sl: ['L18:15-35', 'L19:1-8'],
 book: 'CHEM ch. 16: 1, 19, 25, 31, 39',
 notes: R`
<ul><li><b>Brønsted–Lowry</b>: acid = proton (H⁺) donor; base = proton acceptor. Conjugate pairs differ by one H⁺. Amphiprotic species (H₂O, HCO₃⁻) can do both.</li>
<li>Stronger acid → weaker conjugate base. Strong acids (HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ first H) and strong bases (group 1 hydroxides, Ca/Sr/Ba(OH)₂) ionize completely.</li></ul>
<div class="eq">\(K_w = [\ce{H3O+}][\ce{OH-}] = 1.0\times10^{-14}\ (25\ ^\circ\mathrm{C})\qquad \mathrm{pH} = -\log[\ce{H+}]\qquad \mathrm{pH} + \mathrm{pOH} = 14\)</div>
<ul><li>K<sub>w</sub> is tiny: water autoionizes only to a small extent. It is endothermic, so K<sub>w</sub> grows with T and neutral pH drops below 7 (still neutral!).</li>
<li>Count OH⁻ per formula unit: Ba(OH)₂ gives 2. When mixing, add moles then divide by total volume.</li></ul>
<div class="warn"><b>Common mistakes:</b> pH + pOH = 14 only at 25 °C; dilution changes concentration, not moles.</div>`,
 qs: [
  {id: 'l22q3', kind: 'exam', src: 'Lecture 22 review, Q3', diff: 1, q: R`According to the Brønsted-Lowry definition, an acid is a substance that:`,
   mc: ['Increases Ka when placed in water', 'Decreases the concentration of H⁺ when placed in water.', 'Increases the concentration of OH⁻ when placed in water.', 'Acts as a proton acceptor.', 'Acts as a proton donor.'], key: 'e', ans: 'e', sol: R`Proton donor.`},
  {id: 'l18ex2', kind: 'ex', src: 'Lecture 18, Example', diff: 1,
   q: R`1. What is the conjugate base of HClO₄, H₂S and HCO₃⁻? 2. What is the conjugate acid of CN⁻, SO₄²⁻ and HCO₃⁻?`,
   ans: '1. ClO₄⁻, HS⁻, CO₃²⁻ · 2. HCN, HSO₄⁻, H₂CO₃', simg: 'L18:19', sol: R`Remove or add one H⁺.`},
  {id: 'l19ic1', kind: 'ic', src: 'Lecture 19, iClicker 1', diff: 1, q: R`HPO₄²⁻ acts as a Brønsted-Lowry base when it reacts with water. What are the products?`,
   mc: ['H₃O⁺ and PO₄³⁻', 'H₃O⁺ and H₂PO₄⁻', 'OH⁻ and PO₄³⁻', 'OH⁻ and H₂PO₄⁻'], key: 'd', ans: 'd', sol: R`\(\ce{HPO4^2- + H2O <=> H2PO4- + OH-}\).`},
  {id: 'l22q4', kind: 'exam', src: 'Lecture 22 review, Q4', diff: 1, q: R`The magnitude of the ion-product constant for water is 1.0 × 10⁻¹⁴ and indicates that:`,
   mc: ['Water autoionizes very slowly', 'Water autoionizes very quickly', 'Water autoionizes only to a very small extent', 'Autoionization of water is exothermic', 'Autoionization of water is endothermic'], key: 'c', ans: 'c', sol: R`K describes extent, not speed or heat.`},
  {id: 'l18ic2', kind: 'ic', src: 'Lecture 18, iClicker 2', diff: 1,
   q: R`Autoionization is endothermic; at 80 °C, K<sub>w</sub> = 2.4 × 10⁻¹³. What are [H₃O⁺] and [OH⁻] at 80 °C?`,
   mc: ['1 × 10⁻⁷', '4.9 × 10⁻⁷', '1.2 × 10⁻⁷', 'Not enough information is provided.'], key: 'b', ans: 'b', sol: R`Pure water: both equal \(\sqrt{2.4\times10^{-13}} = 4.9\times10^{-7}\) M (pH 6.31, still neutral).`},
  {id: 'l19ic2', kind: 'ic', src: 'Lecture 19, iClicker 2', diff: 1, q: R`At 25 °C, [OH⁻] = 2.5 × 10⁻⁹ M. Then [H₃O⁺] is ___ and the solution is ___:`,
   mc: ['2.5 × 10⁻⁹ M, neutral', '1.0 × 10⁻⁷ M, acidic', '4.0 × 10⁻⁶ M, basic', '4.0 × 10⁻⁶ M, acidic'], key: 'd', ans: 'd', sol: R`\(10^{-14}/2.5\times10^{-9} = 4.0\times10^{-6}\), pH 5.4.`},
  {id: 'l18ic3', kind: 'ic', src: 'Lecture 18, iClicker 3', diff: 1, q: R`What is the pH of a 0.0125 M KOH solution?`,
   mc: ['1.9', '4.4', '12.1', '9.6'], key: 'c', ans: 'c', sol: R`pOH = 1.90; pH = 12.1.`},
  {id: 'l18ex3', kind: 'ex', src: 'Lecture 18, Example 3', diff: 1,
   q: R`Clean rain has pH 5.2 to 5.6. What are the ranges of [H⁺] and [OH⁻]?`, ans: '[H⁺] 2.5 × 10⁻⁶ to 6.3 × 10⁻⁶ M; [OH⁻] 1.6 × 10⁻⁹ to 4.0 × 10⁻⁹ M', simg: 'L18:32-33',
   sol: R`\([\ce{H+}] = 10^{-\mathrm{pH}}\), \([\ce{OH-}] = 10^{-14}/[\ce{H+}]\).`},
  {id: 'ep7', kind: 'exam', src: 'Extra Practice, Q7', diff: 1, q: R`What is the pH of a solution made by diluting 25 mL of 6.0 M HCl(aq) to a total volume of 0.200 L?`,
   ans: '0.12', simg: 'img/ep_s7.webp', slab: 'Official solution (Extra Practice solutions)', sol: R`0.15 mol / 0.200 L = 0.75 M; pH = 0.12.`},
  {id: 't6q1', kind: 'tut', src: 'Tutorial 6, Q1', diff: 2,
   q: R`Calculate [OH⁻] and the pH of a solution made by mixing 20.0 mL of 0.015 M Ba(OH)₂ with 40.0 mL of 8.2 × 10⁻³ M NaOH.`,
   ans: '[OH⁻] = 1.55 × 10⁻² M, pH = 12.19',
   sol: R`OH⁻: 2(0.0200)(0.015) + 0.0400(8.2\times10^{-3}) = 6.0e-4 + 3.28e-4 = 9.28 × 10⁻⁴ mol in 0.0600 L → 0.0155 M; pOH 1.81, pH 12.19.`,
   note: 'The tutorial answer sheet prints 12.9; 12.19 is the correct value.'},
  A('A6Q1', {diff: 1, ans: '53.9 mL', sol: R`1:1 → 1.25(0.265) = 0.331 mol HCl; V = 0.331/6.15 = 53.9 mL.`}),
  A('A6Q3', {diff: 3, ans: '0.16',
   sol: R`H₂SO₄'s first H⁺ is complete (0.68 M); the second (K<sub>a2</sub> = 1.2 × 10⁻²) adds x: \((0.68 + x)x/(0.68 - x) = 0.012\) → x = 0.012. Formic acid (K<sub>a</sub> 1.8 × 10⁻⁴) is suppressed by this much H⁺ and adds nothing significant. pH = −log 0.692 = 0.16.`})
 ]},

{id: '5.7', title: 'Weak acids and bases', lec: 'Lecture 19', sl: 'L19:9-18',
 book: 'CHEM ch. 16: 47, 49, 51, 53, 57, 61, 65, 73, 75',
 notes: R`
<div class="eq">\(\ce{HA + H2O <=> H3O+ + A-}\quad K_a = \dfrac{[\ce{H3O+}][\ce{A-}]}{[\ce{HA}]}\qquad K_aK_b = K_w\)</div>
<ul><li>ICE: \(K_a = x^2/(C - x)\). If x &lt; 5 % of C, use \(x \approx \sqrt{K_aC}\); otherwise solve the quadratic.</li>
<li>Percent ionization = x/C × 100; it increases on dilution.</li>
<li>Weak base: same with K<sub>b</sub> and x = [OH⁻].</li>
<li><b>Polyprotic</b> acids: K<sub>a1</sub> ≫ K<sub>a2</sub>, so pH comes from the first step and \([\ce{A^2-}] \approx K_{a2}\).</li>
<li>From a measured pH: [H⁺] = x, then \(K_a = x^2/(C - x)\).</li></ul>`,
 qs: [
  {id: 'l22q5', kind: 'exam', src: 'Lecture 22 review, Q5', diff: 1, q: R`HClO is a weak acid with K<sub>a</sub> = 3.0 × 10⁻⁸ at 25 °C. What is the percent ionization in a 0.015 M solution?`,
   mc: ['4.5 × 10⁻⁸', '14', '2.1 × 10⁻⁵', '0.14', '1.4 × 10⁻³'], key: 'd', ans: 'd (0.14 %)', sol: R`\(x = \sqrt{3.0\times10^{-8}(0.015)} = 2.1\times10^{-5}\); 2.1e-5/0.015 = 0.14 %.`},
  {id: 'l19ex1', kind: 'ex', src: 'Lecture 19, Example 1', diff: 1,
   q: R`A 0.10 M solution of formic acid (HCOOH) has pH 2.38 at 25 °C. Calculate K<sub>a</sub>.`, ans: '1.8 × 10⁻⁴', simg: 'L19:9-11',
   sol: R`x = 10⁻²·³⁸ = 4.2 × 10⁻³; \(K_a = (4.2\times10^{-3})^2/(0.10 - 0.0042) = 1.8\times10^{-4}\).`},
  A('A6Q2', {diff: 1, ans: '1.4e-5', sol: R`C = 11/116.2 = 0.0947 M; x = 10⁻²·⁹⁴ = 1.15 × 10⁻³; \(K_a = x^2/(C - x) = 1.4\times10^{-5}\).`}),
  {id: 't6q2', kind: 'tut', src: 'Tutorial 6, Q2', diff: 2,
   q: R`Acetylsalicylic acid (HC₉H₇O₄), K<sub>a</sub> = 3.3 × 10⁻⁴. What is the pH of a solution of two tablets containing 500 mg each, dissolved in 250 mL of water?`,
   ans: '2.59', sol: R`C = 1.000/180.16/0.250 = 0.0222 M. x is 11 % of C → quadratic: \(x^2 + 3.3\times10^{-4}x - 7.33\times10^{-6} = 0\) → x = 2.55 × 10⁻³, pH 2.59.`},
  {id: 't6q3', kind: 'tut', src: 'Tutorial 6, Q3', diff: 2,
   q: R`Succinic acid (H₂Suc), K<sub>a1</sub> = 6.9 × 10⁻⁵, K<sub>a2</sub> = 2.5 × 10⁻⁶. (a) pH of a 0.32 M solution, first dissociation only. (b) [Suc²⁻]? (c) Is the assumption in (a) justified?`,
   ans: '(a) 2.33 · (b) 2.5 × 10⁻⁶ M · (c) yes',
   sol: R`(a) \(x = \sqrt{6.9\times10^{-5}(0.32)} = 4.7\times10^{-3}\), pH 2.33. (b) [H⁺] ≈ [HSuc⁻], so [Suc²⁻] = K<sub>a2</sub>. (c) 2.5 × 10⁻⁶ ≪ 4.7 × 10⁻³.`},
  {id: 'g57a', kind: 'gen', src: 'New practice', diff: 3,
   q: R`What is the pH of 0.200 M NH₄Cl? (K<sub>b</sub>(NH₃) = 1.8 × 10⁻⁵.) And of 0.200 M sodium acetate (K<sub>a</sub>(CH₃COOH) = 1.8 × 10⁻⁵)?`,
   ans: 'NH₄Cl: 4.98 · NaCH₃COO: 9.02',
   sol: R`NH₄⁺: K<sub>a</sub> = 10⁻¹⁴/1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰; x = √(5.6e-10·0.200) = 1.05 × 10⁻⁵ → pH 4.98.<br>CH₃COO⁻: K<sub>b</sub> = 5.6 × 10⁻¹⁰, [OH⁻] = 1.05 × 10⁻⁵ → pOH 4.98, pH 9.02.`}
 ]},

{id: '5.8', title: 'Buffers and titrations', lec: 'Lecture 19', sl: 'L19:19-42',
 book: 'CHEM ch. 17: 7, 21, 23, 33, 37, 41, 43, 91',
 notes: R`
<p>A <b>buffer</b> = weak acid + its conjugate base (or weak base + conjugate acid) in comparable amounts. Added H⁺ is taken by A⁻; added OH⁻ by HA.</p>
<div class="eq">\(\mathrm{pH} = \mathrm{p}K_a + \log\dfrac{[\ce{A-}]}{[\ce{HA}]}\) (Henderson–Hasselbalch)</div>
<ul><li>Add strong acid/base: do the <b>neutralization in moles first</b>, then H–H with the new moles (volume cancels).</li>
<li>Effective range: pK<sub>a</sub> ± 1. Capacity grows with the amounts of HA and A⁻.</li>
<li>H–H is only valid when both [HA] and [A⁻] are much larger than x. If one is tiny, do a full ICE.</li>
<li>For a base buffer use pK<sub>a</sub> of the conjugate acid = 14 − pK<sub>b</sub>.</li>
<li><b>Titration</b>: strong–strong equivalence pH 7; weak acid + strong base equivalence &gt; 7 (choose an indicator that changes there). Before equivalence: excess moles / total volume.</li></ul>
<div class="warn"><b>Common mistakes:</b> using initial concentrations after adding acid/base; forgetting the total volume for strong acid/base excess.</div>`,
 qs: [
  {id: 'l22q6', kind: 'exam', src: 'Lecture 22 review, Q6', diff: 1, q: R`What happens when you add a small amount of HCl to a buffer containing HF and F⁻?`,
   mc: ['The concentration of hydronium ions will increase significantly.', 'The concentration of fluoride ions will increase as will the concentration of hydronium ions.', 'The concentration of hydrogen fluoride will decrease and the concentration of fluoride ions will increase.', 'The concentration of fluoride ion will decrease and the concentration of hydrogen fluoride will increase.'], key: 'd', ans: 'd', sol: R`\(\ce{F- + H+ -> HF}\).`},
  {id: 'l22q7', kind: 'exam', src: 'Lecture 22 review, Q7', diff: 1, q: R`What is the pH of a solution of 0.150 mol of benzoic acid and 0.3 mol of sodium benzoate in 1.00 L? K<sub>a</sub> = 6.3 × 10⁻⁵.`,
   mc: ['2.52', '3.89', '4.50', '10.16'], key: 'c', ans: 'c', sol: R`4.20 + log 2 = 4.50.`},
  {id: 'l19ic3', kind: 'ic', src: 'Lecture 19, iClicker 3', diff: 1, img: 'L19:41', q: '',
   mc: ['Red to yellow', 'Yellow to red', 'Yellow to blue', 'Blue to yellow'], key: 'c', ans: 'c', sol: R`Weak acid + strong base: equivalence near pH 8–9, in thymol blue's yellow→blue range.`},
  A('A6Q5', {diff: 1, ans: 'a. 3.89 · b. 5.89 · c. 0.100 mol (ignore per instructor)', sol: R`pK<sub>a</sub> = −log 1.3 × 10⁻⁵ = 4.89; range ±1.`}),
  {id: 'l19ex2', kind: 'ex', src: 'Lecture 19, Example 2', diff: 2,
   q: R`a. pH of a buffer of 0.10 M acetic acid (K<sub>a</sub> = 1.8 × 10⁻⁵) and 0.10 M sodium acetate. b. pH after 1.0 mL of 0.10 M NaOH is added to 100 mL of it. c. For comparison: pH after the same NaOH is added to 100 mL of an unbuffered solution at pH 4.74.`,
   ans: 'a. 4.74 · b. 4.75 · c. ≈ 11.0', simg: 'L19:25-29',
   sol: R`b. 1.0 × 10⁻⁴ mol OH⁻: HA 0.0100 → 0.0099, A⁻ → 0.0101: pH = 4.74 + log(0.0101/0.0099) = 4.75.<br>c. Excess OH⁻ ≈ 9.8 × 10⁻⁵ mol / 0.101 L = 9.7 × 10⁻⁴ M → pOH 3.01, pH 10.99.`},
  {id: 't6q4', kind: 'tut', src: 'Tutorial 6, Q4', diff: 2,
   q: R`A buffer is prepared by adding 10.0 g of NH₄Cl to 250 mL of 1.00 M NH₃. (a) pH? (b) Ionic equation when a few drops of HNO₃ are added. (c) When KOH is added.`,
   ans: '(a) 9.38 · (b) NH₃ + H⁺ → NH₄⁺ · (c) NH₄⁺ + OH⁻ → NH₃ + H₂O',
   sol: R`NH₄⁺ 0.187 mol, NH₃ 0.250 mol. pK<sub>a</sub> = 14 − 4.74 = 9.26; pH = 9.26 + log(0.250/0.187) = 9.38.`},
  {id: 't6q5', kind: 'tut', src: 'Tutorial 6, Q5', diff: 2,
   q: R`20.0 mL of 0.150 M KOH is titrated with 0.125 M HClO₄. pH after (a) 0.0 mL (b) 20.0 mL (c) 24.0 mL (d) 25.0 mL of acid?`,
   ans: '(a) 13.2 · (b) 12.1 · (c) 7.00 · (d) 2.56',
   sol: R`3.00 mmol OH⁻. (b) 2.50 mmol H⁺: 0.50 mmol OH⁻/40.0 mL = 0.0125 M → 12.10. (c) equivalence → 7. (d) 0.125 mmol H⁺/45.0 mL = 2.78 × 10⁻³ M → 2.56.`,
   note: 'The answer sheet lists 2.5 for (d).'},
  A('A6Q6', {diff: 2, ans: 'a. 11.85 · b. 1.426',
   sol: R`5.50 mmol OH⁻. a. 5.25 mmol H⁺ → 0.25 mmol OH⁻/35.00 mL → pH 11.85. b. 7.00 mmol H⁺ → 1.50 mmol H⁺/40.00 mL → pH 1.426.`}),
  {id: 't6q6', kind: 'tut', src: 'Tutorial 6, Q6', diff: 3,
   q: R`Buffer A: 1.00 mol each of HCOOH and HCOONa in 1.00 L. Buffer B: 0.010 mol of each. (a) pH of each? (b) Which has the greater capacity? (c) pH change upon adding 1.0 mL of 1.00 M HCl? (d) Upon adding 10 mL of 1.00 M HCl?`,
   ans: '(a) 3.74 and 3.74 · (b) A · (c) A 3.74, B 3.66 · (d) A 3.74, B 2.74',
   sol: R`pK<sub>a</sub> = 3.74. (c) 0.001 mol: B log(0.009/0.011) → 3.66. (d) 0.010 mol: B's base is used up, 0.020 mol HCOOH in 1.01 L → weak acid, quadratic → pH 2.74. A barely moves.`},
  A('A6Q7', {diff: 3, ans: '27.8 mL', sol: R`At pH 1 propionic acid's ionization is negligible; need [H⁺] = 0.100: \(V/(0.2500 + V) = 0.100\) → V = 27.8 mL.`}),
  {id: 'ep12', kind: 'exam', src: 'Extra Practice, Q12', diff: 3,
   q: R`Prepare a pH 4.00 buffer from 1.50 L of 0.0200 M benzoic acid (K<sub>a</sub> = 6.3 × 10⁻⁵) plus sodium benzoate. (a) pH before adding the sodium benzoate? (b) Grams of sodium benzoate to add?`,
   ans: '(a) 2.96 · (b) 2.72 g', simg: 'img/ep_s12.webp', slab: 'Official solution (Extra Practice solutions)',
   sol: R`(a) Quadratic: x = 1.09 × 10⁻³ → 2.96. (b) [A⁻] = K<sub>a</sub>[HA]/[H⁺] = 0.0126 M × 1.50 L = 0.0189 mol × 144 = 2.72 g.`},
  {id: 'fq8', kind: 'exam', src: 'Final Q&A, Q8', diff: 4,
   q: R`A 0.500 L buffer contains 1.68 g NH₃ and 4.05 g (NH₄)₂SO₄ (K<sub>a</sub>(NH₄⁺) = 5.6 × 10⁻¹⁰). (a) pH? (b) pH after adding 0.88 g NaOH? (c) mL of 12 M HCl to bring the original solution to pH 9.00?`,
   ans: '(a) 9.46 · (b) 9.74 · (c) 3.44 mL',
   sol: R`NH₃ 0.0987 mol; (NH₄)₂SO₄ 0.0307 mol → NH₄⁺ 0.0613 mol (two per formula unit!). (a) 9.25 + log(0.0987/0.0613) = 9.46. (b) NaOH 0.022 mol: 9.25 + log(0.1207/0.0393) = 9.74. (c) ratio 10^(9.00−9.25) = 0.560 = (0.0987 − x)/(0.0613 + x) → x = 0.0412 mol → 3.44 mL.`},
  A('A6Q4', {diff: 4, ans: '8.74',
   sol: R`Trap: only 8.87 × 10⁻⁶ mol of salt (1.15 <b>mg</b>) vs 0.334 mol of base, so H–H (which gives 9.21) is invalid. ICE with K<sub>b</sub> = 4.3 × 10⁻¹⁰, C<sub>b</sub> = 0.105 M, [BH⁺]₀ = 2.79 × 10⁻⁶ M: \(x(x + 2.79\times10^{-6})/0.105 = 4.3\times10^{-10}\) → x = 5.47 × 10⁻⁶ → pOH 5.26, pH 8.74.`})
 ]}
]});

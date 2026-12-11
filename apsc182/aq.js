/* Assignment question texts (from the Canvas quizzes, question text only) and shared helpers for d1.js–d6.js */
window.C182 = {units: []};
var R = String.raw;
function U(u) { window.C182.units.push(u); }
function A(k, o) { var a = window.AQ[k]; var q = {id: k.toLowerCase(), kind: 'asg', src: 'Assignment ' + k[1] + ', Q' + k.slice(3), q: a.q}; if (a.mc) { q.mc = a.mc; q.key = a.key; } for (var p in o) q[p] = o[p]; if (o && o.pre) q.q = o.pre + q.q; return q; }
window.AQ = {
"A1Q1": {
"q": "<p>Rank the following substances in terms of the amount of energy required to increase their temperature by \\(10 ^{\\circ}C\\) with 1 being the substance necessitating the most energy and 3 being the substance necessitating the least energy. \\(c_{water} = 4186 \\frac{J}{kg\\cdot K}, \\, c_{steel} = 452 \\frac{J}{kg\\cdot K}, c_{N_{2}} = 739 \\frac{J}{kg\\cdot K}\\)</p><ul><li>0.1 kg of water: ____</li><li>10 moles of nitrogen: ____</li><li>10 kg of steel: ____</li></ul>",
"match": [
[
"0.1 kg of water",
"2"
],
[
"10 moles of nitrogen",
"3"
],
[
"10 kg of steel",
"1"
]
]
},
"A1Q2": {
"q": "<p>Aluminum rivets used in airplane construction are made slightly larger than the rivet holes and are cooled using dry ice before being driven into the hole to ensure a tight fit. If the diameter of the hole is 4.500 mm, what should be the diameter of a rivet at \\(23.0 ^{\\circ} C\\) if its diameter is equal that of the hole when the rivet is cooled to \\(-78.0 ^{\\circ} C\\)? Give your answer in mm with 4 significant figures. \\(\\alpha_{aluminum} = 2.4*10^{-5}\\,\\degree\\mathrm{C}^{-1}\\)</p>"
},
"A1Q3": {
"q": "<p>A metal rod that is 30.0 cm long expands by 0.0650 cm when its temperature is raised from \\(0.0^{\\circ}C\\) to \\(100.0^{\\circ}C\\), let's call this metal A. A rod of a different metal, let's call this one metal B, and of the same length expands by 0.0350 cm for the same temperature difference. A third rod, also 30.0 cm long, is made up of pieces of each of the above metals placed end to end and expands 0.0580 cm between \\(0.0^{\\circ}C\\) and \\(100.0^{\\circ}C\\). Find the length of each portion of the composite rod, give your answers in cm.<br>a. Metal A (3 significant figures): <b>____</b><br>b. Metal B (2 significant figures): <b>____</b></p>"
},
"A1Q4": {
"q": "<p>A copper cylinder is initially at \\(20.0 ^{\\circ} C\\). At what temperature, in degrees Celsius, will its volume be 0.150% larger than it is at \\(20.0 ^{\\circ} C\\)? Give your answer with 3 significant figures. \\(\\beta_{copper} = 5.10*10^{-5}\\,\\degree\\mathrm{C}^{-1}\\)</p>"
},
"A1Q5": {
"q": "<p>An engineer wants to design a structure in which the difference in length between a steel beam and an aluminum beam remains at 0.500 m regardless of temperature, for regular air temperatures. What must the lengths of the beams be? \\(\\alpha_{steel} = 12*10^{-6\\,\\,\\circ}C^{-1},\\, \\alpha_{al} = 25*10^{-6\\,\\,\\circ}C^{-1}\\). Give your answers in meters with 2 significant figures.<br>Aluminum beam: <b>____</b><br>Steel beam: <b>____</b></p>"
},
"A1Q6": {
"q": "<p>A brass rod is 185 cm long and 1.60 cm in diameter. What force must be applied to each end of the rod to prevent it from contracting when it is cooled from \\(120.0 ^{\\circ}C\\) to \\(10.0 ^{\\circ}C\\)? Give your answer in kN with 2 significant figures and use scientific notation (If the answer is 10, enter 1.0e1). Material properties of brass: \\(Y = 0.90*10^{11} Pa, \\alpha = 2.0*10^{-5\\,\\,\\circ}C^{-1}\\)</p>"
},
"A1Q7": {
"q": "<p>One suggested treatment for a person who has suffered a stroke is immersion in an ice-water bath at 0.0 °C in order to lower the person's body temperature to 32.0 °C and prevent damage to the brain. To treat a 70.0 kg patient, what is the minimum amount of ice at 0.0 °C, in kilograms, you need in the bath so that the bath temperature remains constant. Enter your answer with 2 significant figures. The specific heat of the human body is 3480 J/kg°C and normal body temperature is 37.0 °C. Properties of water: \\(c_{v\\,liquid\\,water} = 4186 \\frac{J}{kgK}, \\,c_{v\\,ice} = 2090\\frac{J}{kgK},\\, l_{f} = 334 \\frac{kJ}{kg}, \\, l_{v} = 2256 \\frac{kJ}{kg},\\, T_{melt} = 0.0 ^{\\circ}C\\)</p>"
},
"A1Q8": {
"q": "<p>The inner portion of an oven wall is made up of fiberglass insulation and steel rods, a cross section of this layer of wall is shown in the figure below. The steel rods have a height of 0.0100 m are inserted through the insulation, which is 0.99 m high, to ensure structural integrity. The insulation and the rods are 22.0 cm thick, the steel has a thermal conductivity of \\(22 \\frac{W}{m\\cdot K}\\) and the insulation has a thermal conductivity of \\(0.035 \\frac{W}{m\\cdot K}\\). A 1.00 m wide section of wall has been tested and the rate of heat transfer through it is 440 W. What is the temperature difference across this section of composite wall? Give your answer in K with 2 significant figures.</p>"
},
"A1Q9": {
"q": "<p>You cool a 100.0 g piece of iron at an initial temperature of \\(745 ^{\\circ}C\\) by dropping it into an insulated cup of negligible mass containing 85.0 g of water at \\(20.0 ^{\\circ}C\\). The iron and the water come to thermal equilibrium. What is the final mass of liquid water in the cup? Give your answer in grams with 3 significant figures. \\(c_{liquid\\,water}=4186\\frac{J}{kg^{\\circ}C},c_{steam}=1520\\frac{J}{kg^{\\circ}C},\\,c_{iron}=452\\frac{J}{kg^{\\circ}C},L_{v,water}=2256\\frac{kJ}{kg},\\,\\rho_{liquid\\,water}=1000\\frac{kg}{m^{3}}\\)</p>"
},
"A1Q10": {
"q": "<p>A copper rod and a steel rod, each 1.00 m long with a cross-sectional area of 4.00 cm<sup>2</sup>, are joined end to end and placed between a hot and a cold surface as seen in the figure below. Temperature sensors report a measurement of 65 °C at the junction of the two rods and 100.0 °C at the end of the copper rod.<br>a. What is the rate of heat transfer through the rods? Give your answer in watts with 2 significant figures.<br>b. What is the temperature at the end of the steel rod? Give your answer in Celsius with 3 significant figures.<br>Material properties: \\(k_{copper}=390\\frac{W}{m\\cdot K},k_{steel}=80.0\\frac{W}{m\\cdot K},e_{copper}=0.05,e_{steel}=0.79\\).</p>"
},
"A1Q11": {
"q": "<p>You bring a cooler made of 2.50 cm thick Styrofoam wall containing 3.25 kg of ice at 0.00 °C to the beach. The inside temperature of the Styrofoam is also 0.00 °C while the outside temperature of the cooler is 35.0 °C. What is the mass of ice remaining in the cooler after you spend 90 minutes at the beach? Give your answer in kilograms with 2 significant figures. The cooler has a surface area of 0.35 m<sup>2</sup>, Styrofoam has an emissivity of 0.6 and a thermal conductivity of \\(0.030 \\frac{W}{m^{\\circ}C}\\). You can neglect any radiation or convection heat transfer. Properties of water: \\(c_{p\\,liquid\\,water} = 4186 \\frac{J}{kgK}, \\, l_{f} = 334 \\frac{kJ}{kg}, \\, l_{v} = 2256 \\frac{kJ}{kg}\\).</p>"
},
"A2Q1": {
"q": "<p>What is the pressure of the gas inside of the closed-end manometer seen below if the measurement is taken on a day where air temperature is 20 \\(^{\\circ} C\\) and atmospheric pressure is 101 kPa? Give your answer in kPa. The manometer uses a liquid with a molar mass of 200.5 g/mol and a density of 13.546*10<sup>3</sup> kg/m<sup>3</sup>. Recall that g = 9.81 m/s<sup>2</sup>. (Significant figures: 3)</p>"
},
"A2Q2": {
"q": "<p>A weather balloon filled with helium gas has a volume of \\(2.0 *10^{3} m^{3}\\) at ground level where the air is at a temperature of 27 \\(^{\\circ}C\\) and 1 .00 atm. The balloon rises high above the Earth to a point where the atmospheric pressure is 0.340 atm. At this elevation, the volume of the balloon increases to \\(5.0 *10^{3} m^{3}\\). What is the temperature of the balloon at this altitude. Give your answer in Celsius. (Significant figures: 2)</p>"
},
"A2Q3": {
"q": "<p>A 2.00 L container is filled with argon gas at a pressure of 752 mmHg and a temperature of 35.0 \\(^{\\circ}C.\\) A 0.728 g sample of \\(C_{6}H_{6}\\) vapor is added to the mix.<br>Molar masses: \\(M_{Ar} = 39.95 g/mol, \\, M_{C} = 12.01 g/mol ,\\, M_{H} = 1.008 g/mol\\)<br>Unit conversion: \\(1 kPa = 7.5 mmHg\\)<br>a. What is the total pressure in the container? Give your answer in kPa.<br>(Significant figures: 3)<br>b. What is the partial pressure of the argon? Give your answer in kPa using scientic notation (Example: if the answer is 310 kPa enter 3.10e02).<br>(Significant figures: 3)<br>c. What is the molar fraction of \\(C_{6}H_{6}\\)? <b>____</b><br>(Significant figures: 3)</p>"
},
"A2Q4": {
"q": "<p>A welder using a tank of volume \\(0.0750 m^{3}\\) fills it with oxygen (O<sub>2</sub> at a gauge pressure of \\(3.00*10^{5} Pa\\) and a temperature of 37.0 \\(^{\\circ}C\\). The tank has a small leak and in time, some of the oxygen leaks out. After a few days, the oxygen in the tank has reached thermal equilibrium with the surroundings at 22.0 \\(^{\\circ}C\\), the gauge pressure of the oxygen in the tank is then measured \\(1.80*10^{5} Pa\\). Determine how much oxygen has leaked out of the tank since it was initially filled, give your answer in grams. \\(M_O = 16.0 g/mol\\), atmospheric pressure: P<sub>atm</sub> = 101 kPa. (Significant figures: 3)</p>"
},
"A2Q5": {
"q": "<p>3.00 moles of helium gas are in a rigid container. Initially, the rms speed of the gas atoms is 900.0 m/s. What is the rms speed of the gas atoms after 2400 J of energy is added to the gas? Give your answer in m/s. \\(M_{He} = 4.00 \\frac{g}{mol}\\) (Significant figures: 2)</p>"
},
"A2Q6": {
"q": "<p>The following four plots have been drawn based on experimental result for an ideal gas. Determine the slope of each plot.</p><ul><li>Plot of P vs T: ____</li><li>Plot of V vs T: ____</li><li>Plot of P/T vs n: ____</li><li>Plot of PV vs nT: ____</li></ul>",
"match": [
[
"Plot of P vs T",
"nR/V"
],
[
"Plot of V vs T",
"nR/P"
],
[
"Plot of P/T vs n",
"R/V"
],
[
"Plot of PV vs nT",
"R"
]
]
},
"A2Q7": {
"q": "<p>A pneumatic lift consists of a vertical cylinder with a radius of 10.0 cm. A movable piston slides within the cylinder at its upper end and supports a platform on which loads are placed. An intake valve allows compressed air from a tank to enter the cylinder, and an exhaust valve allows air to be removed from the cylinder, when neither valve is activated, the cylinder is considered airtight. The temperature of air in the cylinder can be assumed to be constant.<br>The piston and the platform together have a mass of 50.0 kg, the temperature is 20.0 \\(^{\\circ} C\\) and the atmospheric pressure is 1.00 atm.<br>a. If there is 1.00 mol of air in the cylinder and no load on the platform, what is the height between the bottom of the cylinder and the bottom of piston? Hint: the piston is in static equilibrium. Give your answer in m.<br>(Significant figures: 3)<br>b. A 200.0 kg load is placed on the platform and the platform drops until it is in static equilibrium. By what distance does the platform drop if no air is added in the cylinder? Give your answer in m.<br>. (Significant figures: 3)<br>c. How many moles of air should be added to the cylinder in order for the loaded platform to return to its initial position? <b>____</b><br>(Significant figures: 2)</p>"
},
"A2Q8": {
"q": "<p>Two rigid containers are initially separated by a valve as seen in the figure below. Container A hold an ideal gas with a pressure of 5.0*10<sup>5</sup> Pa and a temperature of 300.0 K. Container B has exactly 4 times the volume of container A and holds the same ideal gas but at a pressure of 1.0*10<sup>5</sup> Pa and a temperature of 400.0 K. The valve is open and the pressure in the system equalizes. The temperature of each container is maintained at 300.0 K and 400.0 K respectively. What is the final pressure of the system? Give your answer in Pa using scientific notation (example if you answer is 11000 Pa enter 1.1 e4). (Significant figures: 2)</p>"
},
"A2Q9": {
"q": "<p>A 3.27 \\(m^{3}\\)tank contains 100 kg of nitrogen at 175 K, the pressure of the gas is 1505 kPa.<br>a. Can nitrogen be considered an ideal gas here? <span class=\"dd\">[choose: Yes / No]</span><br>b. If not, what is the main reason for departure from ideal gas behavior. <span class=\"dd\">[choose: Finite molecular volume / Intermolecular forces / Not applicable, the gas is ideal]</span></p>"
},
"A2Q10": {
"q": "<p>Carbon dioxide at 60 \\(^{\\circ}C\\) is pumped at a very high pressure, 10 MPa, into an oil well to reduce the viscosity of the oil which makes it easier to extract. Determine the density, \\(\\rho\\), of the CO<sub>2</sub> at these condition using the Van der Waals equation. Give your answer in kg/m<sup>3</sup> with 3 significant figures. For CO<sub>2</sub>: \\(a = 3.658 bar L^{2} mol^{-2},\\, b = 0.0429 L mol^{-1}\\). Hint: if all goes according to plan, you will end up with a 3rd degree polynomial, you can use wolfrom alpha to find the roots.</p>"
},
"A3Q1": {
"q": "<p>Five moles of an ideal monoatomic gas with an initial temperature of 127 \\(^{\\circ}C\\) expand and in the process absorb 1500 J and do 2100 J of work. What is the final temperature of the gas? Give your answer in \\(^{\\circ}C\\) with 3 significant figures.</p>"
},
"A3Q2": {
"q": "<p>An ideal gas at a temperature of 85 \\(^{\\circ}C\\) undergoes an isothermal process from a pressure of 0.600 atm to a final pressure of 0.200 atm. At this final pressure, the volume of the gas is measured at 1.00 \\(m^{3}\\).<br>Determine the amount of work done by the gas during this process, give your answer in kilojoules with 3 significant figures.</p>"
},
"A3Q3": {
"q": "<p>A thermodynamic system undergoes processes where \\(\\mid Q \\mid = 100 J\\, and\\, \\mid W \\mid = 300 J\\).<br>Determine the signs of Q and W given that:<br>a. \\(\\Delta U = 400 J\\) <span class=\"dd\">[choose: Q = 100 J, W = 300 J / Q = -100 J, W = -300 J / Q = -100 J, W = 300 J / Q = 100 J, W = -300 J]</span><br>b. \\(\\Delta U = 200 J\\) <span class=\"dd\">[choose: Q = 100 J, W = 300 J / Q = -100 J, W = -300 J / Q = 100 J, W = -300 J / Q = -100 J, W = 300 J]</span><br>c. \\(\\Delta U = -200 J\\) <span class=\"dd\">[choose: Q = 100 J, W = 300 J / Q = -100 J, W = -300 J / Q = -100 J, W = 300 J / Q = 100 J, W = -300 J]</span></p>"
},
"A3Q4": {
"q": "<p>An ideal gas has a pressure of 0.50 atm and a volume of 10 L. It is compressed adiabatically to a pressure of 3.0 atm and a volume of 2.8 L. Is the gas monoatomic, diatomic or polyatomic?</p>",
"mc": [
"Monoatomic",
"Diatomic",
"Polyatomic"
],
"key": "b"
},
"A3Q5": {
"q": "<p>1 kg of oxygen (O<sub>2</sub> is heated from 20 \\(^{\\circ}C\\) to 120 \\(^{\\circ}C\\). Determine the amount of heat transfer involved in this process if:<br>a. it is isochoric<br>. (Give your answer in kilojoules with 3 significant digits).<br>b. it is an isobaric process<br>.(Give your answer in kilojoules with 3 significant digits).</p>"
},
"A3Q6": {
"q": "<p>Two moles of a monoatomic gas occupy a volume of 5.00 L at a pressure of 5.00 MPa. The gas undergoes the following processes:<br>A. The gas is expanded isothermally until it's volume doubles.<br>B. The gas is then cooled isochorically until it's pressure is 1.00 MPa.<br>C. The gas is then compressed isothermally until it returns to its original volume (5.00 L).<br>D. The gas is heated isochorically until it return to its original state (5.00 L, 5.00 MPa).<br>What is the net amount of work done during this cycle? Give your answer in kilojoules with 3 significant figures.</p>"
},
"A3Q7": {
"q": "<p>A heat engine uses a large tank of ice water as its cold reservoir. You can assume the tank to be very well insulated. In 100 cycles, the engine takes in 8.0 kJ of energy from the hot reservoir. As a result, 0.0180 kg of ice is melted in the tank. How much work is performed by the engine during these 100 cycles? Give your answer in kJ with 2 significant figures.</p>"
},
"A3Q8": {
"q": "<p>The PV diagram of a heat engine is shown below. The engine operates with 0.250 mol of an ideal gas with \\(\\gamma = 1.4\\). Process a-b is adiabatic. Determine:<br>a. The pressure of the gas at point a. Give your answer in atm with 2 significant figures.<br>b. The heat addition, Q_H, per cycle. Give your answer in kJ with 2 significant figures.<br>c. The heat rejection, Q_C, per cycle. Give your answer in kJ with 2 significant figures.<br>d. The work done by the engine for each cycle. Give your answer in kJ with 2 significant figures.<br>e. The thermal efficiency of the engine. Enter your answer as a percentage with 2 significant figures. Ex: if the answer is 12%, enter 12.</p>"
},
"A3Q9": {
"q": "<p>A coal-fired power plant generates 1000 MW of net power output with a thermal efficiency of 40%.<br>a. What is the rate of heat input to the plant? Give your answer in kW using the scientific notation with 2 significant figures. Example if the answer is 1200 kW enter 1.2e03.<br>b. The plant operates continuously at the same power output and burns coal with a heat of combustion of 2.65*10<sup>7</sup> J/kg. How much coal does the plant use per day? Give your answer in kg/day using the scientific notation with 2 significant figures.<br>c. Heat is rejected to the plant in a nearby river. The water in the river before it reaches the plant is 18.0 \\(^{\\circ}C\\) and 18.5 \\(^{\\circ}C\\) after it receives the waste heat from the plant. What is the river flow rate? <b>____</b><br>Give your answer in kg/s using the scientific notation with 1 significant figure.<br>Hint: a power plant is essentially a very large heat engine.</p>"
},
"A3Q10": {
"q": "<p>You heat up 0.350 kg of ice at \\(0.0^{\\circ} C\\) until it's all melted. Answer the following questions:<br>a. What it the change in entropy of the water? Give your answer in J/K with 3 significant figures.<br>b. The source of heat is a very large object at \\(25.0^{\\circ} C\\). What is the change in entropy of this object? Give your answer in J/K with 3 significant figures.<br>c. What is the total change in entropy of the water and the heat source? Give your answer in J/K with 3 significant figures.<br>Water properties: \\(c_{v\\,liquid\\,water} = 4186 \\frac{J}{kgK}, \\,c_{v\\,ice} = 2090\\frac{J}{kgK},\\, l_{f} = 334 \\frac{kJ}{kg}, \\, l_{v} = 2256 \\frac{kJ}{kg},\\, T_{melt} = 0.0 ^{\\circ}C\\)</p>"
},
"A3Q11": {
"q": "<p>Determine the change in entropy of one mole of helium gas that undergoes an isothermal expansion from V to 2V at 298 K. Give your in answer in J/K with 3 significant figures.</p>"
},
"A3Q12": {
"q": "<p>This question is the continuation of Example 1 from Lecture 12.<br>What is the thermal efficiency of a heat engine that takes n moles of a diatomic ideal gas through the cycle 1-2-3-4-1 shown below? In class, we determined that the net work done in this process was: \\(W_{net} = P_{0}V_{0}\\).<br>Give your answer as a percentage (example, enter 20 if the answer is 20%) with 3 significant figures.</p>"
},
"A4Q1": {
"q": "<p>75.8 g of PCl<sub>3</sub> is produced by the following reaction:<br>\\(6 Cl_{2\\,(g)} + P_{4\\,(s)} \\rightarrow 4PCl_{3\\,(l)}\\)<br>Answer the following questions:<br>a. How many grams of Cl<sub>2</sub> are consumed? (3 significant figures)<br>b. How many grams of P<sub>4</sub> are consumed? (3 significant figures)</p>"
},
"A4Q2": {
"q": "<p>How many kilograms of HNO<sub>3</sub> are consumed to produce 125 kg of Ca(H<sub>2</sub>PO<sub>4</sub><sub>2</sub> in this reaction? (3 significant figures) Note that the reaction below is unbalanced.<br>\\(Ca_{3}(PO_{4})_{2} + HNO_{3} \\rightarrow Ca(H_{2}PO_{4})_{2} + Ca(NO_{3})_{2}\\)</p>"
},
"A4Q3": {
"q": "<p>Thermite mixtures are used for certain types of welding, and the thermite reaction is highly exothermic. 1.00 mol of granular Fe<sub>2</sub>O<sub>3</sub> and 2.00 mol of granular Al are mixed at a temperature of \\(25.0^{\\circ} C\\) and a reaction is initiated. The resulting heat is retained and used to heat up the products who have a combined specific heat capacity of \\(0.8 \\frac{J}{g ^{\\circ}C}\\). What is the final temperature of the products? Give your answer in degree Celsius with 4 significant figures.<br>\\(Fe_{2}O_{3\\,(s)} + 2 Al_{(s)} \\rightarrow Al_{2}O_{3\\,(s)} + 2 Fe_{(s)} \\, \\, \\, \\, \\, \\,\\Delta _{r}H^{\\circ} = -852 \\frac{kJ}{mol}\\)</p>"
},
"A4Q4": {
"q": "<p>Given the following information:<br>\\(\\frac{1}{2} N_{2\\,(g)} + \\frac{3}{2}H_{2\\, (g)} \\rightarrow NH_{3\\,(g)} \\,\\,\\,\\,\\, \\Delta _{r}H^{\\circ}_{1}\\)<br>\\(NH_{3\\,(g)} + \\frac{5}{4} O_{2\\,(g)} \\rightarrow NO_{(g)} + \\frac{3}{2}H_{2}O_{(l)} \\,\\,\\,\\,\\, \\Delta _{r}H^{\\circ}_{2}\\)<br>\\(H_{2\\,(g)} + \\frac{1}{2} O_{2\\,(g)} \\rightarrow H_{2}O_{(l)} \\,\\,\\,\\,\\, \\Delta _{r}H^{\\circ}_{3}\\)<br>Determine the enthalpy of reaction,\\(\\Delta_{r}H^{\\circ}\\), for the following reaction expressed in terms of \\(\\Delta_{r}H^{\\circ}_{1}, \\, \\Delta_{r}H^{\\circ}_{2}, \\, \\Delta_{r}H^{\\circ}_{3}\\):<br>\\(N_{2\\,(g)} + O_{2\\,(g)} \\rightarrow 2NO{(g)} \\,\\,\\,\\,\\, \\Delta _{r}H^{\\circ} = ?\\)</p>",
"mc": [
"\\(\\Delta_{r} H^{\\circ} = \\Delta_{r} H^{\\circ}_{1} + \\Delta_{r} H^{\\circ}_{2} - \\Delta_{r} H^{\\circ}_{3}\\)",
"\\(\\Delta_{r} H^{\\circ} = 2\\Delta_{r} H^{\\circ}_{1} + 2\\Delta_{r} H^{\\circ}_{2} + 3\\Delta_{r} H^{\\circ}_{3}\\)",
"\\(\\Delta_{r} H^{\\circ} = 2\\Delta_{r} H^{\\circ}_{1} + 2\\Delta_{r} H^{\\circ}_{2} - 3\\Delta_{r} H^{\\circ}_{3}\\)",
"\\(\\Delta_{r} H^{\\circ} = \\frac{1}{2}\\Delta_{r} H^{\\circ}_{1} + \\Delta_{r} H^{\\circ}_{2} - 2\\Delta_{r} H^{\\circ}_{3}\\)"
],
"key": "c"
},
"A4Q5": {
"q": "<p>Use standard enthalpies of formation to determine the standard enthalpy of reaction in the following reaction:<br>\\(NH_{4\\, (aq)}^{+} + OH_{(aq)}^{-} \\rightarrow H_{2}O_{(l)} + NH_{3\\,(g)}\\)<br>Give your answer in kJ/mol with 3 significant figures.</p>"
},
"A4Q6": {
"q": "<p>A particular natural gas has the following composition on a molar basis: \\(83.0 \\% \\, CH_{4}, \\, 11.2 \\%\\, C_{2}H_{6}, \\, 5.8\\% \\, C_{3}H_{8}\\). A 385 L sample of this gas, measured at \\(25 ^{\\circ} C\\) and 739 mmHg is burned at constant pressure. What is the enthalpy of reaction for the combustion of this sample of natural gas? Give your answer in MJ using scientific notation with 3 significant figures. You can assume that complete combustion occurs and that the product of combustion are made up of \\(CO_{2}\\) and \\(H_{2}O_{(l)}\\).</p>"
},
"A4Q7": {
"q": "<p>A 200.0 L rigid gas cylinder contains butane, \\(C_{4}H_{10\\,(g)}\\), at \\(25.0 ^{\\circ}C\\). Some of the gas is withdrawn from the cylinder and burned at constant pressure. As a result, the pressure of the gas in the cylinder drops from 2.35 atm to 1.10 atm. The energy obtained from the butane combustion is used in a water heater to raise the temperature of 132.5 L of water from \\(26.0 ^{\\circ}C\\) to \\(62.2^{\\circ}C\\). What is the efficiency of the water heater (in other words, what percentage of the heat of combustion was absorbed by the water? Give your answer with 3 significant figures. Assume that complete combustion of butane occurs and that the products of combustion contain gaseous carbon dioxide and liquid water.<br>Water properties: \\(c_{v\\,liquid\\,water} = 4190 \\frac{J}{kgK}, \\, l_{v} = 2256 \\frac{kJ}{kg},\\, \\rho = 1000 \\frac{kg}{m^{3}}\\)</p>"
},
"A5Q1": {
"q": "<p>A mixture of 1.00 g H<sub>2</sub> and 1.06 g H<sub>2</sub>S in a 0.500 L flask comes to equilibrium at 1670 K. The reaction is given below:<br>\\(2 H_{2\\,(g)} + S_{2(g)} \\leftrightharpoons 2 H_{2}S_{(g)}\\)<br>At equilibrium 8.00*10<sup>-6</sup> mol of S<sub>2</sub><sub>(g)</sub> is found. Determine the value of K<sub>p</sub> at 1670 K. Give your answer with 3 significant figures.</p>"
},
"A5Q2": {
"q": "<p>For the dissociation of I<sub>2</sub><sub>(g)</sub> at \\(1200^{\\circ}C\\), the equilibrium constant, K<sub>c</sub>, is 1.1*10<sup>-2</sup>. What volume flask should be use if we want 0.37 mol I to be present for every mol I<sub>2</sub> at equilibrium? Give your answer in L with 2 significant figures.<br>The reaction for dissociation of I<sub>2</sub><sub>(g)</sub> at this temperature is given below:<br>\\(I_{2\\,(g)} \\leftrightharpoons 2I_{(g)}\\)</p>"
},
"A5Q3": {
"q": "<p>At 2000 K, the equilibrium constant, K<sub>c</sub>, for the following reaction is 0.154:<br>\\(2 CH_{4\\,(g)} \\leftrightharpoons C_{2}H_{2\\,(g)} + 3 H_{2\\,(g)}\\)<br>a. Is the conversion of CH<sub>4</sub><sub>(g)</sub> to C<sub>2</sub>H<sub>2</sub><sub>(g)</sub> favored at high pressure, low pressure or does it remain unchanged with respect to pressure? <span class=\"dd\">[choose: High pressure / Low pressure / Unchanged]</span><br>b. If the equilibrium mixture at 2000 K is transferred from a 1.00 L flask to 2.00 L flask, will the number of moles of C<sub>2</sub>H<sub>2</sub><sub>(g)</sub> increase, decrease, remain unchanged? <span class=\"dd\">[choose: Increase / Decrease / Unchanged]</span></p>"
},
"A5Q4": {
"q": "<p>The N<sub>2</sub>O<sub>4</sub>-NO<sub>2</sub> equilibrium mixture is contained in a 0.750 L flask. The mixture initially contains 0.971 mol of N<sub>2</sub>O<sub>4</sub> and 0.0580 mol of NO<sub>2</sub>. A closed valve separate this flask from an initially evacuated flask with a volume of 2.25 L. The valve is open and the mixture is allowed to expand and fill both containers. What is the composition of the gaseous mixture when equilibrium is re-established? You can assume the temperature to be constant at \\(25^{\\circ}C\\) throughout. Give your answer as a mole fractions with 1 significant figures.<br>\\(N_{2}O_{4\\,(g)} \\leftrightharpoons 2NO_{2\\,(g)} \\, \\, K_{c} = 4.61*10^{-3}\\, at\\, 25^{\\circ}C\\)<br>a. mole fraction of N<sub>2</sub>O<sub>4</sub><sub>(g)</sub>: <b>____</b><br>b. mole fraction of NO<sub>2</sub><sub>(g)</sub>: <b>____</b></p>"
},
"A5Q5": {
"q": "<p>SO<sub>3</sub><sub>(g)</sub> decomposes into SO<sub>2</sub><sub>(g)</sub> and O<sub>2</sub><sub>(g)</sub> at 700 K. For this reaction, the equilibrium constant, K<sub>p</sub>, is 1.6*10<sup>-5</sup>. What will be the total pressure when equilibrium is reached starting with 1.00 atm of SO<sub>3</sub><sub>(g)</sub>? Give your answer in atmosphere with 3 significant figures. Hint: you will end up with a 3rd degree polynomial, you can use wolfrom alpha to find the roots.</p>"
},
"A5Q6": {
"q": "<p>Experiments were conducted to study the following reaction:<br>\\(2NO_{(g)} + 2H_{2\\,(g)} \\rightarrow N_{2\\,(g)} + 2H_{2}O_{(g)}\\)<br>Initial concentration and rates were recorded for a set of 4 experiments and are shown in the table below:<br>Experiment |<br>\\(\\left[NO\\right]_{0}\\,(mol\\,L^{-1})\\) |<br>\\([H_{2}]_{0} \\, (mol\\,L^{-1})\\) |<br>Initial rate of formation of N<sub>2</sub> (mol L^-1 min^-1) |<br>1 |<br>0.0060 |<br>0.0010 |<br>1.8*10<sup>-4</sup> |<br>2 |<br>0.0060 |<br>0.0020 |<br>3.6*10<sup>-4</sup> |<br>3 |<br>0.0010 |<br>0.0060 |<br>0.30*10<sup>-4</sup> |<br>4 |<br>0.0020 |<br>0.0060 |<br>1.2*10<sup>-4</sup> |<br>a. What is the order of reaction with respect of NO? <span class=\"dd\">[choose: 0th order / 1st order / 2nd order / 3rd order]</span><br>b. What is the order of reaction with respect to H2? <span class=\"dd\">[choose: 0th order / 1st order / 2nd order / 3rd order]</span><br>c. What is the overall reaction rate? <span class=\"dd\">[choose: 0th order / 1st order / 2nd order / 3rd order]</span><br>d. The following sequence of elementary steps is a proposed mechanism for this reaction:<br>Step 1: \\(NO + NO \\leftrightharpoons N_{2}O_{2}\\)<br>Step 2: \\(N_{2}O_{2} + H_{2} \\leftrightharpoons H_{2}O + N_{2}O\\)<br>Step 3: \\(N_{2}O + H_{2} \\leftrightharpoons N_{2} + H_{2}O\\)<br>Based on the data presented above, is step 1 the rate limiting step for this mechanism? <span class=\"dd\">[choose: Yes / No]</span></p>"
},
"A5Q7": {
"q": "<p>At \\(65^{\\circ}C\\), the half-life for the first-order decomposition of N<sub>2</sub>O<sub>5</sub><sub>(g)</sub>, the reaction for which is given below, is 2.38 min.<br>\\(N_{2}O_{5\\,(g)} \\rightarrow 2 NO_{2\\,(g)} + \\frac{1}{2} O_{2\\,(g)}\\)<br>If 1.00 g of N<sub>2</sub>O<sub>5</sub><sub>(g)</sub> is introduced into an evacuated 15 L flash at \\(65^{\\circ}C\\):<br>a. hat is the initial partial pressure of N<sub>2</sub>O<sub>5</sub><sub>(g)</sub>? <b>____</b><br>Give your answer in kPa with 2 significant figures.<br>b. What is the partial pressure of N<sub>2</sub>O<sub>5</sub><sub>(g)</sub> after 2.38 min? <b>____</b><br>Give your answer in kPa with 2 significant figures.<br>c. What is the total gas pressure after 2.38 min? <b>____</b><br>Give your answer in kPa with 2 significant figures.</p>"
},
"A5Q8": {
"q": "<p>A first order reaction \\(A \\rightarrow products\\) has a half-life of 180 s.<br>a. What percentage of A remains unreacted 900 s after a reaction has been initiated? <b>____</b><br>Give your answer as a percentage with 3 significant figures.<br>b. What is the rate of reaction when the concentration of A is 0.50 M? <b>____</b><br>Give your answer in scientific notation in M/s with 2 significant figures. Example, if you answer is 2.0*10<sup>-5</sup> M/s, enter 2.0e-5</p>"
},
"A5Q9": {
"q": "<p>The reaction given below was studied in an ethanol solution and the rate constants are given in the table below.<br>\\(C_{2}H_{5}I + OH^{-} \\rightarrow C_{2}H_{5}OH + I^{-}\\)<br>Temperature (\\(^{\\circ}C\\)) |<br>Rate constant (M^-1s^-1) |<br>15.83 |<br>5.03*10<sup>-5</sup> |<br>32.02<br>|<br>3.68*10<sup>-4</sup> |<br>59.75 |<br>6.71*10<sup>-3</sup> |<br>90.61 |<br>0.119 |<br>a. What is the activation energy for this reaction calculated based on data at 15.83 \\(^{\\circ}C\\) and 59.75\\(^{\\circ}C\\)? <b>____</b><br>Give your answer using scientific notation in J/mol with 4 significant figures. Example, if you answer is 2.001*10<sup>-5</sup> J/mol, enter 2.001e-5.<br>b. Use the information given at 90.61\\(^{\\circ}C\\) to calculate the frequency factor for this reaction.<br>Give your answer using scientific notation in M^-1s^-1 with 3 significant figures. Example, if you answer is 2.01*10<sup>-5</sup> J/mol, enter 2.01e-5.<br>c. Based on the values calculated in a and b, determine the rate constant for this reaction at 100 \\(^{\\circ}C\\).<br>Give your answer with 3 significant figures.</p>"
},
"A5Q10": {
"q": "<p>The first-order decomposition of nitramide is given below:<br>\\(NH_{2}NO_{2\\,(aq)} \\rightarrow N_{2}O_{(g)} + H_{2}O_{(l)}\\)<br>The half-life of this reaction is 123 minutes at \\(15^{\\circ}C\\). If 165 mL of a 0.105 M NH<sub>2</sub>NO<sub>2</sub> is allowed to decompose, how long must the reaction proceed to yield 50.0 mL of N<sub>2</sub>O<sub>(g)</sub> collected over water at \\(15^{\\circ}C\\) on a day where the atmospheric pressure is 756 mmHg? The vapor pressure of water at \\(15^{\\circ}C\\) is 12.8 mmHg. Give your answer in minutes with 3 significant figures.</p>"
},
"A6Q1": {
"q": "<p>What volume of 6.15 M HCl<sub>(aq)</sub> is required to neutralize 1.25 L of 0.265 M NH<sub>3</sub><sub>(aq)</sub>? HCl is a strong acid. Give your answer in mL with 3 significant figures.<br>\\(NH_{3\\,(aq)} + H_{3}O^{+}_{(aq)} \\rightarrow NH_{4\\,(aq)}^{+} + H_{2}O_{(l)}\\)</p>"
},
"A6Q2": {
"q": "<p>Caproic acid, HC<sub>6</sub>H<sub>11</sub>O<sub>2</sub>, is found in small amount in coconut oil and palm oils and it is used to make artificial flavors. A saturated aqueous solution of the acid contains 11 g/L and has a pH of 2.94. What is the acid-ionization constant, K<sub>a</sub>, for this acid? Give your answer with 2 significant figures using scientific notation. Example: if the answer is 3.1*10-3 enter 3.1e-3<br>\\(HC_{6}H_{11}O_{2\\,(aq)} + H_{2}O_{(l)} \\leftrightharpoons H_{3}O^{+}_{(aq)} + C_{6}H_{11}O_{2\\,(aq)}^{-}\\)</p>"
},
"A6Q3": {
"q": "<p>What is the pH of a solution of 0.68 M sulfuric acid (H<sub>2</sub>SO<sub>4</sub> to which 1.5 M formic acid (HCOOH) is added? Give your answer with 2 significant figures.</p>"
},
"A6Q4": {
"q": "<p>What is the pH of a basic buffer solution obtained by adding 1.15 mg of C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>^+Cl^- to 3.18 L of 0.105 M C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>? C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> is a weak base. The relevant reaction for this buffer is:<br>\\(C_{6}H_{5}NH_{2(aq)} + H_{2}O_{(l)} \\rightleftharpoons C_{6}H_{5}NH_{3(aq)}^{+} + OH^{-}_{(aq)} \\)<br>Give your answer with 3 significant figures.</p>"
},
"A6Q5": {
"q": "<p>Given 1.00 L of a solution that is 0.100 M CH<sub>3</sub>CH<sub>2</sub>COOH (propionic acid) and 0.100 M KCH<sub>3</sub>CH<sub>2</sub>COO:<br>a. What will be the minimum pH for which this solution will be an effective buffer? <b>____</b><br>Give your answer with 3 significant figures.<br>b. What will be the maximum pH for which this solution will be an effective buffer? <b>____</b><br>Give your answer with 3 significant figures.<br>c. What is the buffer capacity of this solution? In other words, how many moles of a strong acid or a strong base can you add to the solution before any significant pH changes occur? <b>____</b><br>Give your answer in moles with 3 significant figures.</p>"
},
"A6Q6": {
"q": "<p>You are titrating 20.00 mL of 0.275 M KOH.<br>a. Calculate the pH when 15.00 mL of 0.350 M HCl have been added. Give your answer with 4 significant figures.<br>b. Calculate the pH when 20.00mL of 0.350 M HCl have been added. Give your answer with 4 significant figures.</p>"
},
"A6Q7": {
"q": "<p>You are given 250.0 mL of 0.100 M of propionic acid (CH<sub>3</sub>CH<sub>2</sub>COOH). You want to adjust the pH of the solution. What volume of 1.00 M HCl would you add to lower the pH of the solution to 1.00? Given your answer in mL with 3 significant figures.</p>"
},
"A6Q8": {
"q": "<p>In which direction is the following reaction spontaneous at 298 K when the partial pressures of SO<sub>2</sub>, O<sub>2</sub> and SO<sub>3</sub> are 1.0*10<sup>-4</sup>, 0.20 and 0.10 bar respectively?<br>\\(2 SO_{2\\,(g)} + O_{2\\,(g)} \\leftrightharpoons 2 SO_{3\\,(g)}\\)</p>",
"mc": [
"Forward direction",
"Reverse direction",
"The reaction is at equilibrium"
],
"key": "a"
},
"A6Q9": {
"q": "<p>Oxides of nitrogen (NOx) are produced in high-temperature combustion processes. The essential reaction is as follows:<br>\\(N_{2\\,(g)} + O_{2\\,(g)} \\leftrightharpoons 2NO_{(g)}\\)<br>At what temperature will an equimolar mixture of nitrogen and oxygen be 1.0% converted to NO<sub>(g)</sub>? Give your answer in K with 3 significant figures.</p>"
}
};

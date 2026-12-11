/* APSC 169 study site: units 1–8 (notes + questions)
   Question fields: id, src (source tag), d (1 easy, 2 medium, 3 hard), off (question text is taken word-for-word from a course file),
   solOff (solution comes from a course file), q (html), img [file], opts [], ans (index or [indices]), sol (html), solImg [file], marks */
window.UNITS = [];
const U = u => window.UNITS.push(u);

/* ======================= UNIT 1 ======================= */
U({
id:'u1', num:1, title:'Engineering & the Design Process', lectures:'Lectures 1–2 · Textbook Ch 1.2, 4',
files:['APSC 169 Lecture 1','APSC 169 Lecture 2'],
notes:`
<h3>Course facts worth knowing</h3>
<ul>
<li>APSC 169 covers sustainable engineering theory and practice: decolonization and Indigenization in Canada, risk to society and the environment over a project's life cycle, the design process, the project life cycle, professional responsibility, and a team design project.</li>
<li>Grading: participation and quizzes 5%, design project 35%, midterm 15%, final exam 45%. <b>To pass you need at least 45% on the final, at least 60% on the project, and at least 50% overall.</b></li>
<li><b>Final exam format (Lecture 22):</b> 2 h 30 min, about 50 marks (2.5–3 minutes per mark), many half marks, a bubble sheet for MCQs and open spaces for written answers. Allowed calculators: TI-36X Pro or Casio fx-991ES PLUS C. A concise dictionary is allowed. <b>Every textbook chapter covered is examinable, plus the slides marked "!!!".</b></li>
</ul>
<h3>Land acknowledgement (Lecture 1)</h3>
<p>UBCO is on the traditional, ancestral and unceded territory of the <b>Syilx (Okanagan) peoples</b>.</p>
<ul><li><b>Traditional:</b> lands traditionally used and/or occupied by the Syilx people (or other First Nations elsewhere).</li>
<li><b>Ancestral:</b> land handed down from generation to generation.</li>
<li><b>Unceded:</b> land that was never turned over to the Crown (government) by a treaty or other agreement.</li></ul>
<h3>What is engineering design? (Ch 4.1)</h3>
<p>Engineering design problems are <b>real-world</b> and <b>open-ended</b>, and they <b>require engineering knowledge and skill</b>. A sketch is not a design. A novice jumps straight to one solution (for example, "draw the bridge"). An engineer works through a structured process: clarify the problem, generate many options, select one systematically, then test and implement it.</p>
<h3>The design process model (Ch 4.4)</h3>
<table><tr><th>Stage</th><th>What happens</th></tr>
<tr><td>0 Problem</td><td>The starting point: a need or opportunity.</td></tr>
<tr><td>1 Study and clarify the problem</td><td>What are you trying to accomplish, who is it for and what do they need, what are the constraints, and what information is missing? The output is the <b>design specifications</b>.</td></tr>
<tr><td>2 Generate potential solutions</td><td>Concept generation, also called ideation or conceptualization. Aim for as many and as varied ideas as possible.</td></tr>
<tr><td>3 Identify the most promising solution</td><td>Systematically reduce the options in three steps, <b>Screening → Ranking → Scoring</b>, justified by the specifications from Stage 1.</td></tr>
<tr><td>4 Develop and test the solution</td><td>Analysis, prototyping, experiments, simulation and stakeholder consultation. Iteration plays a big role here.</td></tr>
<tr><td>5 Implement the solution</td><td>Final construction or delivery and documentation. Real projects continue with operation, maintenance, upgrades and recycling.</td></tr></table>
<p><b>Iteration</b> can happen between <i>any</i> two stages, and you never finish in a single pass. The process is never truly "done": you choose to stop iterating so you can deliver.</p>
<h3>Why use a design process? (Ch 4.5)</h3>
<p>A structured approach increases the chance of finding a solution in the time available, the quality of the final solution, and the chance of finishing on time and on budget.</p>
<ul><li><b>Actual costs:</b> the money, effort and resources already spent at any point in time.</li>
<li><b>Costs committed:</b> actual costs to date <i>plus</i> the future costs locked in by the decisions already made.</li></ul>
<div class="callout trap"><b>Common trap:</b> committed costs rise very quickly in the early stages, while actual spending is still low. Early design decisions, such as bridge type, route and materials, lock in most of the life-cycle cost. That is why Stage 1 matters so much.</div>`,
figs:[['L01_p16.jpg','Design process model (Ch 4.4)'],['L02_p15.jpg','Costs committed vs actual costs (Ch 4.5)']],
qs:[
{id:'u1q1',src:'Practice Final Exam (2022) Q1',d:1,off:true,solOff:true,marks:1,
q:`When is the Design Cycle done? [1 mark]`,
opts:['When the ideal solution has been found','Never, but must choose to stop iteration to bring a new technology into being','When you have either confirmed or proven incorrect your research hypothesis','After one full cycle'],ans:1,
sol:`<b>b)</b> (Practice Final answer key). Iteration can always continue. Engineers decide when to stop so the solution can be delivered.`},
{id:'u1q2',src:'Practice Final Exam (2022) Q2',d:1,off:true,solOff:true,marks:1,
q:`Would the Iphone 11 be an evolutionary or revolutionary product? [1 mark]`,opts:['Evolutionary','Revolutionary'],ans:0,
sol:`<b>a) Evolutionary</b> (answer key). It is an incremental improvement on earlier iPhones, not a new kind of product.`},
{id:'u1q3',src:'Generated · Lecture 1 (land acknowledgement)',d:1,off:false,marks:1,
q:`In the UBCO land acknowledgement, what does the word <b>"unceded"</b> mean?`,
opts:['Land traditionally used or occupied by a First Nation','Land handed down from generation to generation','Land that was never turned over to the Crown by a treaty or other agreement','Land purchased by the university from the province'],ans:2,
sol:`<b>c)</b>. Lecture 1 defines three terms. <i>Traditional</i> means lands used and/or occupied. <i>Ancestral</i> means handed down through generations. <i>Unceded</i> means never surrendered to the Crown by treaty.`},
{id:'u1q4',src:'Generated · Lecture 2 (Ch 4.5)',d:1,off:false,marks:1,
q:`Which statement about <b>costs committed</b> is correct?`,
opts:['Costs committed equal the money already spent','Costs committed rise slowly at first and quickly near the end of a project','Costs committed are actual costs to date plus the future costs locked in by decisions already made','Costs committed only apply during Stage 5 (implementation)'],ans:2,
sol:`<b>c)</b>. Committed costs climb steeply in the early stages, even though actual spending is still low then. That is why the early design decisions matter most.`},
{id:'u1q5',src:'Lecture 2, slide 16',d:2,off:true,solOff:false,
q:`Imagine that after a full systems-level analysis, the university concludes that the key to sustainable transportation to campus is a train line that starts in West Kelowna, crosses the lake, and proceeds through the rail trail to campus. You are a civil engineer tasked with designing the bridge that will span Lake Okanagan.<br><b>What are key costs that will be commited early?</b>`,
sol:`Decisions made in Stages 1–3 lock in most of the life-cycle cost:<ul>
<li><b>Route and crossing location</b>: span length, water depth, land acquisition and geotechnical conditions.</li>
<li><b>Bridge type</b> (floating like the W.R. Bennett Bridge, cable-stayed, or pier-supported): this drives the structure, the foundations and the construction method.</li>
<li><b>Design loads and standards</b>: rail loading, seismic design and clearance for boats.</li>
<li><b>Main materials</b> (steel vs concrete): cost, embodied carbon and maintenance regime.</li>
<li><b>Environmental and Indigenous consultation scope</b> and permitting conditions.</li>
<li><b>Number of tracks and capacity</b> (future expansion).</li></ul>
Very little money has actually been spent when these are decided, but changing them later is extremely expensive.`},
{id:'u1q6',src:'Lecture 2, slides 18–19',d:2,off:true,solOff:false,
q:`Pair off and take 5 minutes to identify a problem-solving activity that each of the following three transportation interest-holders may be involved in (try to include at least one that is open-ended): <b>Pedestrian/ cyclist/ passenger; University staff member; Consulting engineer hired by university</b>. For each Stakeholder's problem-solving activity, identify which of the following attributes each one has: <b>Open ended? Real-world? Engineering knowledge and skill are required?</b>`,
sol:`<table><tr><th>Interest-holder</th><th>Example problem</th><th>Open-ended?</th><th>Real-world?</th><th>Needs engineering?</th></tr>
<tr><td>Cyclist</td><td>Choose the fastest safe route to campus</td><td>Somewhat (several routes) but bounded</td><td>Yes</td><td>No</td></tr>
<tr><td>University staff member</td><td>Schedule shuttle times to match class times</td><td>Somewhat</td><td>Yes</td><td>Not necessarily</td></tr>
<tr><td>Consulting engineer</td><td>Design infrastructure that increases sustainable commuting</td><td><b>Yes</b></td><td><b>Yes</b></td><td><b>Yes</b></td></tr></table>
Only the consultant's problem has all three attributes, so only it is an <b>engineering design</b> problem.`},
{id:'u1q7',src:'Lecture 2, slide 21',d:2,off:true,solOff:false,
q:`Imagine you are an engineer working for a consulting company contracted by the university to encourage more people to cycle to class instead of driving a car. What actions will you plan for each step of our design cycle?`,
sol:`<ol start="1"><li><b>Study and clarify:</b> identify stakeholders (students, staff, the City of Kelowna, BC Transit, residents along routes) and their salience. Survey why people drive (distance, safety, weather, hills, bike storage). Gather data (mode share, collision data). Write the need statement, requirements and evaluation criteria.</li>
<li><b>Generate:</b> brainstorming, C-sketch, inverses ("how could we make people drive <i>more</i>?") and extremes. Options include e-bike share, protected lanes, showers and secure parking, parking pricing, and incentives.</li>
<li><b>Select:</b> screen against the requirements (budget, legal, timeline), rank (pairwise or criterion-based), then score with a WDM and a sensitivity analysis.</li>
<li><b>Develop and test:</b> pilot a pop-up protected lane or a bike-share trial, collect usage data and iterate.</li>
<li><b>Implement:</b> build or launch, document, then monitor and maintain.</li></ol>`},
{id:'u1q8',src:'Lecture 2, slide 22',d:3,off:true,solOff:false,
q:`Assume the university is convinced that a covered, heated cycling lane that enables bicycles to commute safely from downtown to campus is the best way to increase biking. Your company is contracted to design the new covered cycling lane. <b>Are there risks that this does not solve the underlying problem?</b> What actions will you plan for each step of our design cycle?`,
sol:`<b>Yes. The client has embedded a solution in the problem.</b> The real need is "a way to increase sustainable commuting to UBCO". Risks include:<ul><li>Distance, hills, bike ownership or showers may be the true barriers, not weather or safety on that one corridor.</li><li>It serves only people commuting from downtown, so other origins are ignored.</li><li>High capital and energy cost (a heated lane conflicts with sustainability goals) and a lock-in risk.</li></ul>
Actions: in Stage 1, <b>validate</b> the need with data and surveys, and reframe the need statement so it does not name a solution. In Stage 2, still generate alternatives (for example, e-bike subsidies or a shuttle with bike racks). Then evaluate the covered lane against those alternatives using the agreed criteria, and discuss the trade-offs with the client. The steps for each stage then follow those in the previous question.`}
]});

/* ======================= UNIT 2 ======================= */
U({
id:'u2', num:2, title:'The Design Problem: Stakeholders, Needs & Specifications', lectures:'Lecture 3 · Ch 5 · Practice: Need Statements & Project Requirements',
files:['APSC 169 Lecture 3','Practice Questions Design Need Statements and Project Requirements'],
notes:`
<h3>Goal of Stage 1</h3>
<p>Develop a clear understanding and definition of the problem, then produce <b>design specifications</b>, which consist of:</p>
<ul><li><b>Requirements</b>, made up of <b>functions</b> (what it must do) and <b>constraints</b> (limits it must respect, such as budget, schedule, laws and codes).</li>
<li><b>Evaluation criteria</b>, which are the <b>objectives</b> (what we want to maximize or minimize).</li></ul>
<p>Stage 1 has four steps: <b>Stakeholders → Needs → Design specifications → Validation</b>.</p>
<h3>Step 1: Stakeholders (interest-holders)</h3>
<p>A stakeholder is an individual, group or organization that is <b>influenced by</b> a project or <b>has influence on</b> it.</p>
<p><b>Salience</b> is the number of these three attributes a stakeholder has (0–3):</p>
<ul><li><b>Power</b>: has the ability to influence the project.</li>
<li><b>Urgency</b>: has important or time-sensitive needs in the project.</li>
<li><b>Legitimacy</b>: has a right to have a say in the project.</li></ul>
<table><tr><th>Engagement strategy (● use, ○ consider)</th><th>Salience 1</th><th>2</th><th>3</th></tr>
<tr><td>Inform of project and monitor</td><td>●</td><td>●</td><td>●</td></tr>
<tr><td>Provide opportunities to give input</td><td>○</td><td>●</td><td>●</td></tr>
<tr><td>Involve during decision-making</td><td></td><td>○</td><td>●</td></tr>
<tr><td>Collaborate with through project</td><td></td><td></td><td>○</td></tr></table>
<h3>Step 2: Needs</h3>
<ul><li><b>Expressed needs:</b> needs stakeholders are aware of and freely share.</li>
<li><b>Latent needs:</b> needs that would <i>please</i> stakeholders but that they might not be aware of. These are delighters.</li>
<li><b>Threshold needs:</b> needs stakeholders <i>expect</i> but might not think to mention. These are basic and assumed, such as safety.</li></ul>
<h3>Step 3: Design specifications</h3>
<ul><li><b>Requirements:</b> minimal thresholds the design must achieve, and qualities or features it must (or must not) have, to be acceptable. This is pass/fail.</li>
<li><b>Evaluation criteria:</b> attributes that determine satisfaction <i>beyond</i> merely meeting the requirements. Always give the units and the direction (maximize or minimize).</li></ul>
<p>Example from the UBCO EV-charging scenario. Requirements: "Must enable a charge of at least 80 km in 8 hours even in typical minimum winter temperatures"; "Must meet all legal and safety requirements"; "Completed within 18 months". Evaluation criteria: cost per kWh ($, minimize), average walking distance (m, minimize), number of users without a charger by 2030 (minimize), % renewable energy (maximize).</p>
<h3>Step 4: Validation vs verification</h3>
<ul><li><b>Validation</b> asks whether we accurately translated stakeholder needs into the target specifications. It happens in Stage 1.</li>
<li><b>Verification</b> asks whether the chosen solution meets all requirements and maximizes satisfaction. It happens in later stages.</li></ul>
<h3>Design parameters vs product attributes</h3>
<p>The <b>engineer</b> sets <b>design parameter values</b> (for example, the number of chargers, charger level, or wall thickness). Those produce the <b>product attributes</b> that <b>stakeholders</b> experience and judge (for example, wait time, charge speed, or comfort). A <b>satisfaction curve</b> maps an attribute's value to stakeholder satisfaction.</p>
<h3>Need statements and scoping (practice-file method)</h3>
<p>Format: <b>"A way to address [the problem, stated negatively, with no solution embedded] for [the population]."</b> One mark is for the problem and one for the population.</p>
<p><b>Scoping:</b> justify why the problem and the population are <i>not broader</i> and <i>not narrower</i>, and say you will confirm with research, interviews and observation. Narrowing the population usually makes it <b>more homogeneous</b>.</p>
<div class="callout"><b>Practice-file wording:</b> <b>Function</b> = must-have behaviour ("must allow…", "must increase…"). <b>Objective</b> = maximize or minimize, with units. <b>Constraint</b> = must-have limit (budget, time, codes and laws).</div>`,
figs:[['L03_p07.jpg','Stakeholder salience: power, urgency, legitimacy'],['L03_p08.jpg','Engagement strategy by salience'],['L03_p16.jpg','Design parameters → product attributes']],
qs:[
{id:'u2q1',src:'Practice Final Exam (2022) Q3',d:1,off:true,solOff:true,marks:1,
q:`What type of project requirement would a law/regulation fall under? [1 mark]`,opts:['Function','Objective','Constraint','None of the above'],ans:2,
sol:`<b>c) Constraint</b> (answer key).`},
{id:'u2q2',src:'Example Final 2024 Q42',d:1,off:true,solOff:false,marks:1,
q:`Narrowing the population for an engineering design project has which potential effect?`,
opts:['The population may have a greater variety of experiences, needs, and preferences.','The population may become more homogenous.','The problem may become solution-dependent.','The problem may become more vague.','More research will be needed.'],ans:1,
sol:`<b>b)</b>. A narrower population shares more characteristics, so its needs are more uniform. Embedding a solution (c) comes from the problem statement, not the population. Broadening the population (a) increases variety.`},
{id:'u2q3',src:'Practice Questions: Need Statements Q3',d:1,off:true,solOff:true,marks:4,
q:`You have developed project requirements for the need identified in practice question 2. For each requirement in the list below define as a "Function", "Objective" or "Constraint". Note, this list is not exhaustive. Select the best answer for each. [4 marks]<ul>
<li>Must be implemented in 8 months – measured in months</li><li>Minimize student travel time to a meeting space– measured in minutes</li><li>Minimize cost of implementation – measured in dollars</li><li>Must cost less than $50,000.00 to implement – measured in dollars</li><li>Must increase group meeting spaces compared to current – measured in number of meeting spaces</li><li>Minimize student stress – measured in student surveys</li><li>Must allow for a sound proof meetings to occur</li><li>Must meet Building Safety Codes</li></ul>`,
sol:`<ul><li>Must be implemented in 8 months: <b>Constraint</b></li><li>Minimize student travel time: <b>Objective</b></li><li>Minimize cost of implementation: <b>Objective</b></li><li>Must cost less than $50,000: <b>Constraint</b></li><li>Must increase student group meeting spaces: <b>Function</b></li><li>Minimize student stress: <b>Objective</b></li><li>Must allow for sound-proof meetings: <b>Function</b></li><li>Must meet Building Safety Codes: <b>Constraint</b></li></ul>
<div class="callout trap">Note that "Minimize cost" is an objective, but "Must cost less than $50,000" is a constraint.</div>`},
{id:'u2q4',src:'Generated · Lecture 3',d:1,off:false,marks:1,
q:`A team checks that their final prototype meets every requirement in the specification. This activity is called:`,
opts:['Validation','Verification','Screening','Scoping'],ans:1,
sol:`<b>b) Verification</b>: does the chosen solution meet the requirements? <b>Validation</b> (Stage 1) checks whether stakeholder needs were translated into specifications correctly.`},
{id:'u2q5',src:'Generated · Lecture 3',d:2,off:false,marks:1,
q:`EV drivers never mention that the charging stations should be safe from electrical shock, but they would be outraged if they weren't. This is an example of a(n):`,
opts:['Expressed need','Latent need','Threshold need','Evaluation criterion'],ans:2,
sol:`<b>c) Threshold need</b>: an expectation so basic that people don't think to mention it. A <i>latent</i> need is a pleasant surprise the stakeholder didn't know they wanted, such as an app that reserves a charger.`},
{id:'u2q6',src:'Lecture 3, slides 23–24',d:2,off:true,solOff:false,
q:`Imagine UBC wants to move the current bus terminal to the H lot to make more EV charging spots available closer to the campus buildings. Who are the stakeholders who would be relevant to the project? (Complete the table: Stakeholder / Power / Urgency / Legitimacy. Given row: UBCO EV users: Yes, Yes, No.)`,
sol:`One reasonable completion (answers vary, so justify each one):<table><tr><th>Stakeholder</th><th>Power</th><th>Urgency</th><th>Legitimacy</th><th>Salience</th></tr>
<tr><td>UBCO EV users (given)</td><td>Yes</td><td>Yes</td><td>No</td><td>2</td></tr>
<tr><td>UBCO administration / Campus Planning</td><td>Yes</td><td>Yes</td><td>Yes</td><td>3</td></tr>
<tr><td>BC Transit / City of Kelowna</td><td>Yes</td><td>Yes</td><td>Yes</td><td>3</td></tr>
<tr><td>Bus riders (students and staff)</td><td>No</td><td>Yes</td><td>Yes</td><td>2</td></tr>
<tr><td>Bus drivers (union)</td><td>Yes</td><td>No</td><td>Yes</td><td>2</td></tr>
<tr><td>Syilx Okanagan Nation (land rights)</td><td>Yes</td><td>No/Yes</td><td>Yes</td><td>2–3</td></tr>
<tr><td>FortisBC (electricity supply)</td><td>Yes</td><td>No</td><td>No</td><td>1</td></tr></table>
Strategy: inform and monitor everyone. Give salience-2 groups opportunities for input. Involve salience-3 groups in decisions and consider collaborating with them.`},
{id:'u2q7',src:'Lecture 3, slide 19',d:2,off:true,solOff:false,
q:`Assume the university is convinced that a covered, heated cycling lane that lets cyclists commute safely from downtown to campus is the best way to increase biking. Your company is contracted to design the new covered cycling lane. Who are the key stakeholders (interest-holders) relevant to your project, and which strategies would you employ to engage each of them?`,
sol:`<ul><li><b>UBC (client)</b>: power, urgency and legitimacy (salience 3). Involve in decisions and collaborate.</li>
<li><b>City of Kelowna / Ministry of Transportation</b>, who own the right-of-way and issue permits (salience 3). Involve.</li>
<li><b>Cyclists (students and staff)</b>: urgency and legitimacy (salience 2). Provide opportunities for input through surveys and workshops.</li>
<li><b>Residents and businesses along the route</b>: legitimacy (salience 1–2). Inform and consult.</li>
<li><b>Syilx Okanagan Nation</b>: legitimacy and rights-holder status, with power through consultation obligations (salience 2–3). Engage early and meaningfully.</li>
<li><b>Drivers</b> who lose road space: urgency (salience 1). Inform and monitor.</li></ul>`},
{id:'u2q8',src:'Lecture 3, slides 20–21',d:2,off:true,solOff:false,
q:`Assume the university is convinced that a covered, heated cycling lane that lets cyclists commute safely from downtown to campus is the best way to increase biking. Your company is contracted to design the new covered cycling lane. (a) Identify the key product attributes and design parameters of the design. (b) Assume that the minimum temperature on the cycling lane is an attribute. Draw a satisfaction curve for the attribute.`,
sol:`<b>(a)</b> <b>Design parameters</b> (set by the engineer): heater power (kW), insulation and enclosure material, lane width, lighting level, ventilation rate, ramp grades. <b>Product attributes</b> (experienced by users): minimum temperature in the lane, travel time, perceived safety, comfort, air quality, cost.<br>
<b>(b)</b> Satisfaction is on the y-axis (0–100) and minimum lane temperature (°C) on the x-axis. Satisfaction is 0 below the minimum acceptable temperature (for example, below −5 °C). It rises (roughly linearly) to 100 at a comfortable temperature (for example, about 10 °C), then <b>levels off</b>, or even drops if it becomes too warm for cyclists wearing winter gear. Label both axes and both thresholds.`},
{id:'u2q9',src:'Practice Questions: Need Statements Q1',d:2,off:true,solOff:true,marks:7,
q:`[7 marks] Given the client brief below, develop a need statement [2 marks], justify the scope of your need statement [2 marks], and develop the project requirements (functions (minimum 2), objectives (minimum 2), and constraints (minimum 2)) [3 marks]<br><br>UBCO student service centre has come to you with the following problem that they need implemented by September 2022 with a maximum budget of $20,000.00 CAD dollars. UBCO engineering students are increasingly relying on their laptops in classes; however, plugs are not widely available in most campus classrooms (&lt;10%) and battery life of laptops are insufficient to last students all day long (8 hours). As a result, UBCO engineering students are having to spend their limited break time sitting on floors in building lobbies to charge their laptops in between classes. Student satisfaction surveys show that this is causing extra stress in their already stressful days and is decreasing their level of campus enjoyment.`,
sol:`(One potential solution; answers will vary.)<br><b>Need statement:</b> "A way to address insufficient power of laptops for UBCO students in classrooms on campus." [1 mark for a problem with no embedded solution (negative form), 1 mark for the population.]<br>
<b>Scope:</b> The population is UBCO students, not narrowed to engineering students because the problem likely applies to all students, and not broadened past UBCO because infrastructure differs between campuses. The problem is insufficient laptop power, not broadened to other devices because phones last all day, and not narrowed to one laptop brand because all brands are affected. These choices will be confirmed with research, interviews and observations.<br>
<b>Functions:</b> Must allow laptop power to last at least 8 hours (hours). Must decrease stress caused by power issues compared to current levels (student surveys).<br>
<b>Objectives:</b> Minimize cost of implementation ($). Minimize student stress (survey responses). Maximize operability of laptop (hours of use). Maximize number of classes the solution applies to (% of classrooms).<br>
<b>Constraints:</b> Must be less than $20,000 to implement (CAD). Must adhere to the Canadian Electrical Code. Must be implemented in 8 months (months).`},
{id:'u2q10',src:'Practice Questions: Need Statements Q2',d:2,off:true,solOff:true,marks:4,
q:`[4 marks] Using the client brief provided, develop a need statement [2 marks] and perform scoping. Please justify your scoped need [2 marks].<br><br>UBCO student service centre has come to you with the following problem that they need implemented by September 2022 with a maximum budget of $50,000.00 dollars. UBCO students are needing to complete group projects in more of their classes. However, group meeting spaces are very limited and students are spending on average over 20 minutes just trying to find a place to meet with their groups. This is a waste of valuable work time and students are getting frustrated. Student satisfaction surveys show that this is causing extra stress in their already stressful days.`,
sol:`"A way to address the lack of student group meeting spaces for UBCO students."<br>
<b>Population:</b> UBCO students, not narrowed to engineering students because the problem is likely present for all students, and not broadened past UBCO because campus infrastructure is very different.<br>
<b>Problem:</b> lack of student group meeting spaces. It is not narrowed to one building because the problem applies across campus, and not broadened to "lack of space" because space for lectures, labs and study is sufficient. These will be confirmed with research, interviews and observations.`},
{id:'u2q11',src:'Practice Final Exam (2022) Short Answer Q1 A–E',d:3,off:true,solOff:true,marks:9,
q:`<b>Question 1: Design Theory and/or Project Management [9 marks]</b><br>The city of Kelowna has approached you with a problem: currently flood prediction in BC is done on a city-by-city basis, but a more granular analysis that predicts the flood risk to each street within each city is not available. The city is looking for a solution to this problem so that they can have a real-time flood predictions system to quantify the risk of flooding on each street within the city limits. The solution needs to be developed by March 2023 and the budget for the project is $800,000.00<br>
A. Write an original need statement based on the client description above (no scoping): [1 mark]<br>
B. Write a need statement with the population scoped more broadly. [1 mark]<br>
C. Write two functions, two objectives, and two constraints for this need statement. [3 marks]<br>
D. Identify four stakeholders for this design problem and create a stakeholder table to fully describe each stake holder? [2 marks]<br>
E. Plot all four stakeholders on a stakeholder plot/map and identify which quadrant contains the key stakeholders. Please make sure your plot is fully labelled and contains a legend. [2 marks]`,
sol:`<b>A.</b> "A way to address the lack of street-specific flood risk prediction in Kelowna."<br>
<b>B.</b> "A way to address the lack of street-specific flood risk prediction in all of BC."<br>
<b>C. Functions:</b> must predict flood risk on a per-street basis in Kelowna; must predict flood risk using real-time data. <b>Objectives:</b> minimize manual data entry (hours per month); minimize capital cost ($); minimize operating cost ($ per month); maximize accuracy (% correct predictions). <b>Constraints:</b> must be done by March 2023; must cost less than $800,000; must adhere to environmental protection laws.<br>
<b>D.</b><table><tr><th>Stakeholder</th><th>Impact</th><th>Power</th><th>Interest</th></tr><tr><td>City of Kelowna</td><td>Support</td><td>Very high</td><td>Very high</td></tr><tr><td>Residents of Kelowna</td><td>Support</td><td>High</td><td>High</td></tr><tr><td>Tourists</td><td>Support</td><td>Low/Med</td><td>Low/Med</td></tr><tr><td>Competitor (Kelowna risk-prediction company)</td><td>Resist</td><td>Low</td><td>High</td></tr></table>
<b>E.</b> Plot Power (y) against Interest (x). The key stakeholders (City of Kelowna, residents) sit in the <b>high-power / high-interest</b> quadrant. Add a legend showing support (+), neutral (0) and resist (−).
<div class="callout">This 2022 exam used a power/interest map. The 2026 lectures use <b>salience</b> (power, urgency, legitimacy), so be ready for either.</div>`,
solImg:['pf_key_p4.jpg','pf_key_p5.jpg']},
{id:'u2q12',src:'Example Final 2024 (V2) Q21–Q22',d:2,off:true,solOff:false,marks:3,
q:`Assume you work for a well-known and reasonably profitable pressure vessel manufacturer. A pressure vessel is a container designed to hold gases or liquids at a pressure substantially different from the ambient pressure. Your organization is responsible for the design and manufacture of a pressure vessel at a methane gas well for the well operator. The well contains up to 500 ppm of hydrogen sulphide (H2S). The design has some novel components to suit the worksite.<br>
<b>Q21 (/1):</b> Identify a stakeholder that is likely to have the highest salience for the pressure vessel project, and explain why they are likely to have high salience.<br>
<b>Q22 (/2):</b> Identify two requirements and two evaluation criteria for the pressure vessel design.`,
sol:`<b>Q21:</b> The <b>well operator (client)</b> has all three attributes. It has <i>power</i> (it pays, approves and can cancel), <i>urgency</i> (the well needs the vessel on a schedule) and <i>legitimacy</i> (it owns the site and contract), so salience is 3. (The regulator, e.g. the BC Energy Regulator, is also a strong answer: power and legitimacy, with urgency on safety.)<br>
<b>Q22:</b> Requirements are pass/fail: must meet the ASME / CSA B51 pressure vessel codes; must withstand the design pressure with the code safety factor; must be resistant to H2S sour service (e.g. NACE MR0175 materials); must be delivered by [date]. Evaluation criteria have units and a direction: minimize cost ($); minimize mass (kg); maximize corrosion-life (years); minimize installation time (days); minimize fugitive emissions (kg CH4/yr).`}
]});

/* ======================= UNIT 3 ======================= */
U({
id:'u3', num:3, title:'Project Management: WBS, Network Diagrams, CPM & Gantt', lectures:'Lecture 4 · Ch 19 · Practice: Network Flow Diagrams & Critical Path',
files:['APSC 169 Lecture 4','Practice Questions Network Flow Diagrams and Critical Path'],
notes:`
<div class="callout">Most slides in this lecture are marked <b>!!!</b>, which means they are examinable. Expect a CPM calculation on the final.</div>
<h3>Defining a project (Ch 19.1)</h3>
<ul><li><b>Project:</b> a sequence of tasks to achieve a particular goal within a fixed time. Compared with routine work it has a clear goal and a well-defined start and end.</li>
<li><b>Scope:</b> what must be accomplished by the end, set through negotiation with the client or stakeholders, or by contract.</li>
<li><b>Milestones:</b> significant deliverables or achievements during a project, such as a proof-of-concept prototype or an interim report. They usually mark the end of a major phase.</li>
<li><b>Task:</b> a unit of work that must be completed within a specific time. It should be specific enough to plan and direct, but general enough to warrant allocating time, people and resources.</li></ul>
<h3>Work Breakdown Structure (WBS)</h3>
<ol><li>Identify the major components of work (level 1 tasks).</li><li>Break each one into level 2 tasks, and so on.</li></ol>
<p><b>Stop when the lowest-level task has:</b> (1) a clear deliverable, (2) a <b>single owner</b>, and (3) a reasonable time estimate (for example 1–4 days, or 1–50 / 1–100 hours in industry). Typically there are 3–5 levels.</p>
<p>A <b>WBS table</b> lists the lowest-level tasks with time estimates (with units), the owner (one and only one), and dependencies:</p>
<table><tr><th>Type</th><th>Meaning</th></tr>
<tr><td>FS (Finish-Start)</td><td>B cannot <b>start</b> until A <b>finishes</b>. This is the default.</td></tr>
<tr><td>SS (Start-Start)</td><td>B cannot <b>start</b> until A <b>starts</b>.</td></tr>
<tr><td>FF (Finish-Finish)</td><td>B cannot <b>finish</b> until A <b>finishes</b>.</td></tr>
<tr><td>SF (Start-Finish)</td><td>B cannot <b>finish</b> until A <b>starts</b>.</td></tr></table>
<h3>Network flow diagrams</h3>
<p>Every network must begin with a <b>single Start</b> node and end with a <b>single Finish</b> node.</p>
<ul><li><b>Activity on Node (AON):</b> activities sit on the nodes, and the arrows show relationships. Arrows consume no time.</li>
<li><b>Activity on Arrow (AOA):</b> activities sit on the arrows, and nodes are events that consume no time and separate activities. <b>Lines cannot cross or split.</b> Use a <b>dummy activity</b> (dashed arrow, zero time) to show a dependency without crossing lines, or when two activities would otherwise share the same start and end events.</li></ul>
<h3>Critical Path Method (CPM)</h3>
<ul><li>The <b>critical path</b> is the <b>longest</b> path from Start to Finish, which equals the <b>shortest possible project duration</b>.</li>
<li>Any delay to a critical task delays the whole project. There can be <b>more than one</b> critical path.</li>
<li>Procedure: in the forward pass, ES = max(EF of predecessors) and EF = ES + duration. In the backward pass, LF = min(LS of successors) and LS = LF − duration. <b>Float (slack) = LS − ES</b>. Critical tasks have zero float.</li>
<li>If the critical path is too long, assign more resources to critical tasks, or subdivide tasks so more can run concurrently (if people are available). Monitor critical tasks closely.</li></ul>
<p><b>Lecture example (3D-print a bridge model):</b> the critical path is 1.1 → 2.1 → 2.2 → 3.2 → 4.0, with length 5+10+2+2+9 = <b>28 hours</b>.<br>
<b>Generic example (A–J):</b> there are two critical paths, <b>C–H–I</b> and <b>C–E–J</b>, both 26 days. A–D–J is only 20 days.</p>
<h3>Gantt charts</h3>
<p>Network diagrams are great for FS dependencies. Long projects and complex dependencies (SS, FF, SF, specific dates) are easier in a Gantt chart. A Gantt chart shows tasks against time, includes who is responsible, and is updated regularly to track progress. All tasks sit between, and are linked to, the start and end milestones. GanttProject and MS Project can highlight the critical path. In the lecture example, K FF(F) means K can't finish until F finishes, and L SS(H) means L can't start until H starts.</p>`,
figs:[['L04_p09.jpg','Task level: too specific / appropriate / too general'],['L04_p23.jpg','AON vs AOA'],['L04_p28.jpg','AOA with dummy activities (3D print example)'],['L04_p38.jpg','A–J example: AOA diagram'],['L04_p39.jpg','CPM solution for the generic A–J example'],['L04_p43.jpg','Gantt chart of the A–J example'],['L04_p51.jpg','CPM in GanttProject: where to focus? (C: it is on both critical paths)']],
qs:[
{id:'u3q1',src:'Practice Final Exam (2022) Q4',d:1,off:true,solOff:true,marks:1,
q:`When creating a Work Breakdown Structure, how do you know you have sufficiently broken down a project (i.e. when which of theses statements have been met would you stop adding more levels)? [1 mark]`,
opts:['After three levels','After four levels','When the lowest level task has a clear deliverable, one owner (that owner can assign multiple doers), and is estimated to take a few hours to a few days to complete','When the lowest level task has a clear deliverable, one person doer (person doing the entire task), and is estimated to take a few hours to a few days to complete','None of the above'],ans:2,
sol:`<b>c)</b> (answer key). The trap is d: there must be one <b>owner</b>, but that owner can assign several people to do the work.`},
{id:'u3q2',src:'Example Final 2024 Q20',d:1,off:true,solOff:false,marks:1,
q:`You suspect that you will run out of time to complete a project at the current rate. Which tool would you use to verify the expected time to complete the project and to identify opportunities for saving time?`,
opts:['Gantt chart','Risk matrix','Morphological chart','Cycle of flow and use of money','Stakeholder map'],ans:0,
sol:`<b>a) Gantt chart</b>. With the critical path shown, it gives the expected completion date and shows where to add resources or run tasks in parallel.`},
{id:'u3q3',src:'Lecture 4, slides 44–45',d:1,off:true,solOff:true,
q:`In the Gantt dependency table, activity K has dependency <b>FF(F)</b> and activity L has dependency <b>SS(H)</b>. What does this mean?`,
sol:`<b>K FF(F):</b> task K cannot <b>finish</b> until task F finishes. <b>L SS(H):</b> task L cannot <b>start</b> until task H starts. (Lecture 4, slide 45.)`},
{id:'u3q4',src:'Lecture 4, slides 27–35 (3D print a bridge model)',d:1,off:true,solOff:true,
q:`Network Flow Diagram: Example: 3D print a Bridge model. All dependencies Finish to Start (FS).<table><tr><th>WBS</th><th>Task</th><th>Dependencies</th><th>Time (hours)</th></tr>
<tr><td>1.1</td><td>Background Research - 3D printer availability</td><td></td><td>5</td></tr><tr><td>1.2</td><td>Background Research – Existing Designs</td><td></td><td>3</td></tr>
<tr><td>2.1</td><td>Plan - Make CAD/CAM</td><td>1.1, 1.2</td><td>10</td></tr><tr><td>2.2</td><td>Plan - Determine Cost</td><td>2.1</td><td>2</td></tr>
<tr><td>3.1</td><td>Prep - Book 3D printer</td><td>2.2</td><td>1</td></tr><tr><td>3.2</td><td>Prep - Buy Material</td><td>2.2</td><td>2</td></tr><tr><td>4.0</td><td>3D Print</td><td>3.1, 3.2</td><td>9</td></tr></table>
Critical Path Tasks = ? Critical Path Length = ?`,
sol:`<b>Critical path tasks = 1.1, 2.1, 2.2, 3.2, 4.0</b><br><b>Length = 5+10+2+2+9 = 28 hours</b> (Lecture 4, slide 35).<br>1.2 has float 5−3 = 2 h, and 3.1 has float 2−1 = 1 h.`,solImg:['L04_p28.jpg']},
{id:'u3q5',src:'Practice Questions: Network Flow Q1',d:2,off:true,solOff:true,marks:5,
q:`A) Given the following tasks, dependencies, and durations. Draw an Activity on Arrow Network Flow Diagram [4 marks]<table><tr><th>Task</th><th>Dependencies (Finish to Start)</th><th>Duration (days)</th></tr><tr><td>A</td><td></td><td>3</td></tr><tr><td>B</td><td></td><td>3</td></tr><tr><td>C</td><td></td><td>2</td></tr><tr><td>D</td><td>C</td><td>5</td></tr><tr><td>E</td><td>A, B</td><td>2</td></tr><tr><td>F</td><td>E, D</td><td>2</td></tr><tr><td>G</td><td>F</td><td>6</td></tr></table>B) What are the critical path tasks and length for the project above?`,
sol:`<b>B) Tasks: C–D–F–G. Length: 2+5+2+6 = 15 days.</b><br>A and B both precede E, so a dummy activity is needed in AOA so that A and B don't share the same start and end events (see the provided diagram).`,solImg:['nfd_sol_p4.jpg']},
{id:'u3q6',src:'Practice Questions: Network Flow Q2',d:2,off:true,solOff:true,marks:5,
q:`A) Given the following tasks, dependencies, and durations. Draw an Activity on Arrow Network Flow Diagram [4 marks]<table><tr><th>Task</th><th>Dependencies (Finish to Start)</th><th>Duration (days)</th></tr><tr><td>A</td><td></td><td>3</td></tr><tr><td>B</td><td>A</td><td>3</td></tr><tr><td>C</td><td>A</td><td>2</td></tr><tr><td>D</td><td>A</td><td>6</td></tr><tr><td>E</td><td>D</td><td>2</td></tr><tr><td>F</td><td>B, C</td><td>2</td></tr><tr><td>G</td><td>E, F</td><td>6</td></tr></table>B) What are the critical path tasks and length for the project above?`,
sol:`<b>Tasks: A–D–E–G [0.5 marks]. Length: 3+6+2+6 = 17 days [0.5 marks; only 0.25 if "days" is missing].</b>`,solImg:['nfd_sol_p5.jpg']},
{id:'u3q7',src:'Lecture 4, slides 29–40 (generic example)',d:2,off:true,solOff:true,
q:`<table><tr><th>Activity</th><th>Preceded by</th><th>Duration (days)</th></tr><tr><td>A</td><td></td><td>5</td></tr><tr><td>B</td><td></td><td>3</td></tr><tr><td>C</td><td></td><td>9</td></tr><tr><td>D</td><td>A,B</td><td>6</td></tr><tr><td>E</td><td>C</td><td>8</td></tr><tr><td>F</td><td>A</td><td>3</td></tr><tr><td>G</td><td>D, E, F</td><td>4</td></tr><tr><td>H</td><td>C</td><td>8</td></tr><tr><td>I</td><td>H</td><td>9</td></tr><tr><td>J</td><td>D, E</td><td>9</td></tr></table>Draw the network flow diagram. Critical Path Tasks = ? Critical Path Length = ?`,
sol:`<b>Critical paths: C–H–I AND C–E–J. Length = 26 days</b> (Lecture 4, slide 40). All other paths are shorter, e.g. A–D–J = 5+6+9 = 20 days.<br>
Full table (generated check): <table><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th><th>J</th></tr>
<tr><td>ES</td><td>0</td><td>0</td><td>0</td><td>5</td><td>9</td><td>5</td><td>17</td><td>9</td><td>17</td><td>17</td></tr>
<tr><td>EF</td><td>5</td><td>3</td><td>9</td><td>11</td><td>17</td><td>8</td><td>21</td><td>17</td><td>26</td><td>26</td></tr>
<tr><td>LS</td><td>6</td><td>8</td><td>0</td><td>11</td><td>9</td><td>19</td><td>22</td><td>9</td><td>17</td><td>17</td></tr>
<tr><td>Float</td><td>6</td><td>8</td><td><b>0</b></td><td>6</td><td><b>0</b></td><td>14</td><td>5</td><td><b>0</b></td><td><b>0</b></td><td><b>0</b></td></tr></table>`,solImg:['L04_p39.jpg']},
{id:'u3q8',src:'Lecture 4, slide 51',d:2,off:true,solOff:false,marks:1,
q:`CPM in Gantt Project (generic A–J example). What conclusions can you draw? Where should you focus your attention?`,opts:['C','H','I'],ans:0,
sol:`<b>a) C</b>. There are two critical paths (C–H–I and C–E–J), and C is the only task on <b>both</b>. Shortening H or I alone does nothing because C–E–J stays at 26 days. Shortening C shortens both.`},
{id:'u3q9',src:'Example Final 2024 Q15–Q16',d:2,off:true,solOff:false,marks:3,
q:`Use the following network flow diagram to answer the following two questions.<br><b>Q15 (/2):</b> What is the length of the critical path? a) 56 days b) 41 days c) 44 days d) 51 days e) 54 days<br><b>Q16 (/1):</b> What is/are the predecessor(s) of activity H? a) None b) E c) E and F d) E, F, and G e) J`,
img:['ex_nfd.png'],
sol:`Read the arrows: A→B, C, D; B→E; C→E, F; D→F, G; E→H; F→H; G→I; H→J; I→J.<br>
Paths: A–B–E–H–J = 5+14+7+15+10 = 51; A–C–E–H–J = 44; A–C–F–H–J = 41; <b>A–D–F–H–J = 5+20+4+15+10 = 54</b>; A–D–G–I–J = 44.<br>
<b>Q15: e) 54 days.</b> <b>Q16: c) E and F</b> (G leads to I, not H).
<div class="callout trap">The "obvious" top path through B = 14 is not critical. Always enumerate every path, or do a forward pass.</div>`},
{id:'u3q10',src:'Practice Questions: Network Flow Q3',d:3,off:true,solOff:true,marks:9,
q:`A) Given the following tasks, dependencies, and durations. Draw an Activity on Node Network Flow Diagram [8 marks]<table><tr><th>Activity</th><th>Duration (days)</th><th>Dependencies</th></tr><tr><td>A</td><td>5</td><td></td></tr><tr><td>B</td><td>4</td><td>A</td></tr><tr><td>C</td><td>5</td><td>A</td></tr><tr><td>D</td><td>2</td><td>A</td></tr><tr><td>E</td><td>7</td><td>B</td></tr><tr><td>F</td><td>6</td><td>B</td></tr><tr><td>G</td><td>8</td><td>B, C</td></tr><tr><td>H</td><td>5</td><td>B, C</td></tr><tr><td>I</td><td>2</td><td>D, H</td></tr><tr><td>J</td><td>6</td><td>D, H</td></tr><tr><td>K</td><td>8</td><td>F, G, I</td></tr></table>B) What are the critical path tasks and length for the project above?`,
sol:`<b>Critical path: A–C–G–K. Length: 26 days</b> (5+5+8+8).<br>Check: ES/EF: A 0/5, B 5/9, C 5/10, D 5/7, E 9/16, F 9/15, G 10/18, H 10/15, I 15/17, J 15/21, K 18/26. Finish = max(E 16, J 21, K 26) = 26. Note that E and J also go to Finish because nothing depends on them.`,solImg:['nfd_sol_p6.jpg']},
{id:'u3q11',src:'Generated · Lecture 4 (float)',d:3,off:false,marks:3,
q:`Using the generic A–J example (critical length 26 days): (a) activity <b>D</b> is delayed by 7 days. What is the new project length? (b) Activity <b>F</b> is delayed by 10 days instead. What is the new project length? (c) Which activity has the largest float?`,
sol:`Float values: A 6, B 8, D 6, F 14, G 5, and 0 for C, E, H, I, J.<br>(a) D's float is 6, so a 7-day delay pushes the project by 1 day, to <b>27 days</b>. Check: D finishes at 18, so J runs 18–27.<br>(b) F's float is 14 ≥ 10, so there is <b>no change: 26 days</b>.<br>(c) <b>F</b> has float 14 (ES 5, LS 19).`}
]});

/* ======================= UNIT 4 ======================= */
U({
id:'u4', num:4, title:'Generating Potential Solutions (Ideation)', lectures:'Lecture 5 · Ch 6 · Reading: 27 Creativity & Innovation Techniques',
files:['APSC 169 Lecture 5','27 [10] Creativity and Innovation Techniques Explained'],
notes:`
<h3>Goal of Stage 2</h3><p>Maximize the <b>number and variety</b> of potential solutions to the design problem.</p>
<h3>Principles of concept generation (Ch 6.2)</h3>
<ol><li>Be clear on what you're trying to accomplish: (a) a full solution, (b) a solution for one aspect of the project, (c) a new idea to address the limits of current ideas, or (d) something else.</li>
<li>Welcome creativity and think "outside the box".</li>
<li>Let your mind wander. Look for inspiration in nature, hobbies, science fiction, craft stores, salvage and surplus stores.</li>
<li>Embrace props: sketches, modelling clay, cardboard, building blocks.</li>
<li><b>Focus on quantity, not quality.</b></li>
<li>Don't fixate or anchor on one idea or a series of very similar ideas. Variety is key.</li>
<li><b>Set aside the target design specifications from Stage 1 temporarily.</b></li>
<li>Don't discourage wild ideas.</li>
<li><b>Don't judge ideas (yet).</b></li></ol>
<h3>Techniques (Ch 6.3)</h3>
<table><tr><th>Technique</th><th>How it works</th><th>Notes</th></tr>
<tr><td>Brainstorming</td><td>Fast-paced, free-thinking idea generation, alone or (preferably) in a team. Write or draw ideas on whiteboards or sticky notes.</td><td>Make sure everyone gets a chance to contribute, because loud voices can dominate.</td></tr>
<tr><td>Gallery method</td><td>Members work <b>individually</b> first, then ideas are assembled and reviewed by the whole team. It is iterative: ideas are modified, combined and improved.</td><td>Good for including quieter members.</td></tr>
<tr><td>C-Sketch</td><td>Rounds of <b>independent sketching</b> for a set time, <b>pictures only with no words</b>. Pass the sketches on at each interval and add to or subtract from the one you receive (A → A-B → A-B-C…).</td><td>Builds on others' ideas while equalizing voices. In class, rounds were 5, 3 and 2 minutes.</td></tr>
<tr><td>Inverses</td><td>Solve the <b>opposite</b> problem by inverting the evaluation criterion or requirement.</td><td>Increases variety. Compare reverse brainstorming in the reading: "how could we cause the problem?"</td></tr>
<tr><td>Extremes</td><td>Think of the most extreme solution for each requirement, regardless of its impact on the others.</td><td>Increases variety.</td></tr></table>
<p><b>Supplementary reading (27 creativity techniques):</b> attribute listing (list attributes, value them, modify them), brainwriting 6-3-5 (written and sketched, fixes the uneven participation of brainstorming), classical brainstorming rules (suspend judgement, aim for quantity, free-wheel, piggy-back, no discussion during generation, use a facilitator or scribe), reverse brainstorming, wishing ("I wish… / Wouldn't it be nice if…"), challenge assumptions, random input, imaginary brainstorming, and SCAMPER.</p>
<h3>Peer feedback (Lecture 5)</h3>
<ul><li><b>Formative</b> peer feedback (iPeer) uses Likert items and comments, is due 24 h after group submissions, is anonymous, and is <b>not applied to your grade</b>. There is a 1% per day late penalty, up to 5% for not submitting.</li>
<li><b>Summative</b> peer score (Excel) is a group submission at the end of the course. It <b>is</b> applied to all group grades and averages to 100%.</li>
<li>Talk with your team before scoring. Scoring doesn't solve issues; open, honest communication does.</li></ul>`,
figs:[['L05_p18.jpg','C-Sketch rotation']],
qs:[
{id:'u4q1',src:'Generated · Lecture 5',d:1,off:false,marks:1,
q:`Which concept-generation technique uses timed rounds of <b>pictures only (no words)</b> that are passed to the next team member to add to or subtract from?`,
opts:['Brainstorming','Gallery method','C-Sketch','Inverses','Extremes'],ans:2,sol:`<b>c) C-Sketch</b>.`},
{id:'u4q2',src:'Generated · Lecture 5',d:1,off:false,marks:1,
q:`A team designing a quiet dorm fan tries to design "the loudest possible fan" to spark new ideas. This is the:`,
opts:['Extremes technique','Inverses technique','Gallery method','Screening step'],ans:1,
sol:`<b>b) Inverses</b>: solving the opposite problem by inverting the criterion (quiet → loud). "Extremes" would mean pushing one requirement to its limit, such as a fan that is completely silent no matter the cost.`},
{id:'u4q3',src:'Generated · Lecture 5',d:2,off:false,marks:1,
q:`Which of the following is <b>NOT</b> one of the Ch 6.2 principles of concept generation?`,
opts:['Focus on quantity, not quality','Set aside the target design specifications temporarily','Screen out ideas that fail requirements as soon as they are proposed','Don\'t fixate or anchor on one idea','Embrace props'],ans:2,
sol:`<b>c)</b>. Judging or screening during ideation breaks the "don't judge ideas (yet)" principle. Screening belongs to Stage 3.`},
{id:'u4q4',src:'Lecture 5, slide 39',d:2,off:true,solOff:false,
q:`If you are worried that strong personalities on your team will dominate the conversation during solution generation, which solution-generation techniques would you implement, and which would you avoid?`,
sol:`<b>Implement:</b> the <b>Gallery method</b> (individual ideation first, then shared) and <b>C-Sketch</b> (independent, silent, picture-only rounds, so every person's idea is carried forward and voices are equalized). Brainwriting 6-3-5 from the reading also works.<br><b>Avoid, or use carefully:</b> open verbal <b>brainstorming</b>, where dominant voices control the flow. If you do brainstorm, use a facilitator and round-robin turns.`},
{id:'u4q5',src:'Lecture 5, slide 21',d:2,off:true,solOff:false,
q:`WBS example: Design of Bridge. Be clear on what you are trying to accomplish: (a) A full solution; (b) Solution for aspect of project; (c) New idea to address limitation of current ideas; (d) Something else? Which concept generation tasks will you define for this project?`,
sol:`Example tasks under WBS "2 Generate design concepts":<ul><li>2.1 Generate full bridge-system concepts (floating, cable-stayed, tunnel, ferry…) — a full solution.</li><li>2.2 Generate foundation/pier concepts for deep, soft lake-bed sediment — an aspect of the project.</li><li>2.3 Generate concepts for fish-habitat and boat-passage protection — an aspect.</li><li>2.4 Generate ideas to reduce embodied carbon of current concepts — addressing a limitation of current ideas.</li></ul>Each task should have an owner, a deliverable (e.g. 20+ sketches) and a time estimate.`},
{id:'u4q6',src:'Generated · Lecture 5 (peer feedback)',d:2,off:false,marks:1,
q:`Which statement about APSC 169 peer evaluation is correct?`,
opts:['Formative iPeer feedback directly changes your report grades','The summative peer score is applied to all group submission grades and averages to 100% for the team','Summative peer scores are anonymous and due 24 h after each report','Peer feedback replaces the need to talk with teammates'],ans:1,
sol:`<b>b)</b>. Formative feedback (iPeer) is not applied to your grade unless it is late or missing. The summative peer score is a transparent group submission at the end of the course.`}
]});

/* ======================= UNIT 5 ======================= */
U({
id:'u5', num:5, title:'Solution Selection: Screening, Ranking & Scoring (WDM)', lectures:'Lectures 6–7 · Ch 7 · Practice: Solution Selection',
files:['APSC 169 Lecture 6','APSC 169 Lecture 7','Practice Questions Solution Selection'],
notes:`
<h3>Goals of Stage 3</h3><p>Be efficient yet thorough and methodical, and be able to <b>defend</b> each decision to keep, remove or modify an idea.</p>
<h3>The three-step framework (Ch 7.2)</h3>
<table><tr><th>Step</th><th>Based on</th><th>Nature</th><th>Details</th></tr>
<tr><td><b>1 Screening</b></td><td>Requirements</td><td>Pass/fail</td><td>Remove ideas that can <b>never</b> work. An idea must meet <b>all</b> requirements. The margin doesn't matter on the first pass. Use iteration to save screened ideas if possible.</td></tr>
<tr><td><b>2 Ranking</b></td><td>Evaluation criteria</td><td>Qualitative</td><td>Remove ideas <b>unlikely to be optimal</b>, which reduces the number to score. Methods: (a) <b>individual voting</b> (pre-set number of votes each), (b) <b>pairwise comparison</b> (1 point per win, ½ per tie, then tally), (c) <b>criterion-based ranking</b> (+ / 0 / − for each criterion, then tally). Discuss results, try to make about-to-be-eliminated ideas work, and re-rank if unsure.</td></tr>
<tr><td><b>3 Scoring</b></td><td>Evaluation criteria</td><td>Quantitative, time-consuming</td><td>Maximize stakeholder satisfaction. The <b>Weighted Decision Matrix (WDM)</b> is common.</td></tr></table>
<h3>Weighted Decision Matrix</h3>
<ol><li>Score each criterion on a common scale (for example 0–100) using a satisfaction curve.</li><li>Choose weights that <b>sum to 100%</b>.</li><li>Multiply scores by weights and sum them.</li></ol>
<div class="formula">Satisfaction Score = [ (P − Min ST) / (Max ST − Min ST) ] × SS
P = performance, Min ST = minimum-satisfaction threshold, Max ST = maximum-satisfaction threshold, SS = scale (e.g. 100)</div>
<p>This works for <b>both</b> maximize and minimize criteria. For a minimize criterion, Min ST is the <i>larger</i> number, so the denominator is negative. Example (size, Min ST 1.5 m, Max ST 0.5 m): P = 0.8 gives (0.8−1.5)/(0.5−1.5)×100 = <b>70</b>. With a linear curve that flattens outside the thresholds, cap the score at 0–100.</p>
<p><b>Lecture result:</b> HB 63, <b>FS 71</b>, ES 65 with weights 40/30/20/10. <b>Sensitivity analysis</b> (±10% on weights): with weights 50/40/10/0, HB = 71, ES = 70.5, FS = 66.5. So yes, the Hoverboard <i>could</i> be best, and the result is sensitive to the weights.</p>
<h3>Deviating from the framework (Ch 7.3)</h3>
<ul><li>Skip ranking if few concepts remain after screening. Skip scoring if ranking produces a decisive leader.</li><li>Carry more than one idea into Stage 4, e.g. one "safe" and one "ambitious" idea.</li>
<li>The overall goal: <b>developing</b> the best solution is not the same as simply <i>choosing</i> it. Work with stakeholders so they understand the trade-offs and buy in.</li></ul>
<h3>Practice-file methods (summation and weighted summation)</h3>
<p>Normalize each criterion by the maximum value in its column: <b>maximize → x / max</b>, <b>minimize → 1 − x / max</b>. The <b>summation method</b> adds the normalized values. The <b>weighted summation method</b> multiplies each by its weight first.</p>
<p>A <b>solution landscape</b> plots two criteria against each other to show trade-offs and gaps, such as opportunities for new solutions.</p>`,
figs:[['L06_p07.jpg','Screening → Ranking → Scoring'],['L07_p14.jpg','Linear satisfaction formula'],['L06_p26.jpg','Individual voting results'],['L06_p30.jpg','Pairwise comparison results'],['L06_p34.jpg','Criterion-based ranking results']],
qs:[
{id:'u5q1',src:'Lecture 6, slides 9–10',d:1,off:true,solOff:true,
q:`Screen the concepts for a student study desk to be sourced for student residences based on the requirements shown<table><tr><th>Concept</th><th>Weight (Max = 40 kg)</th><th>Cost (Max = $200)</th><th>Width (Min = 2 m)</th><th>Has a storage drawer (Required)</th><th>Keep / Screen (X)</th></tr>
<tr><td>1</td><td>25</td><td>225</td><td>2.2</td><td>N</td><td></td></tr><tr><td>2</td><td>40.0</td><td>199</td><td>2.5</td><td>N</td><td></td></tr><tr><td>3</td><td>40.1</td><td>99</td><td>2.5</td><td>Y</td><td></td></tr><tr><td>4</td><td>39.9</td><td>175</td><td>2.0</td><td>Y</td><td></td></tr><tr><td>5</td><td>30</td><td>150</td><td>2.2</td><td>Y</td><td></td></tr><tr><td>6</td><td>60</td><td>150</td><td>2.8</td><td>Y</td><td></td></tr></table>`,
sol:`<b>Keep 4 and 5. Screen 1, 2, 3 and 6.</b><br>1: cost $225 > $200 and no drawer. 2: no drawer (40.0 kg is OK because the max is inclusive). 3: 40.1 kg > 40 kg (the margin doesn't matter, it fails). 6: 60 kg. Concept 4 passes at exactly 2.0 m width and 39.9 kg.`},
{id:'u5q2',src:'Lecture 6, slides 12–18 (Screening example 2)',d:1,off:true,solOff:true,
q:`Scenario: UBC wants to develop a UBC commuting device for use by students who live on campus. Assume Stage 1 revealed the following requirements: The device must be: 1. Safe, 2. Self-propelled, 3. Cost no more than $450, 4. Easily storable within a dorm or small apartment, 5. Use a power source that can be recharged without leaving campus. Which ones are screened out?`,
img:['L06_p14.jpg'],
sol:`<b>Screened out: 3 Monowheel Skates (not safe), 6 Full-size electric scooter (not storable in a dorm), 7 Sit-inside monowheel (not storable).</b> Kept: 1 HB, 2 FS, 4 ES, 5 FB, 8 MW. These are the five concepts used in the ranking examples.`,solImg:['L06_p18.jpg']},
{id:'u5q3',src:'Lecture 6, slides 25–34',d:2,off:true,solOff:true,
q:`Results from (a) Individual Voting, (b) Pairwise comparison and (c) Criterion-based ranking are shown for HB, FS, ES, FB and MW. For each method: <b>Which solutions should proceed to scoring?</b>`,
img:['L06_p26.jpg','L06_p30.jpg','L06_p34.jpg'],
sol:`The slides mark these with a solid box (proceed) and a dotted box (discuss):<ul><li><b>(a) Voting:</b> HB (5) and FS (6) proceed. Discuss ES (3) and MW (1).</li><li><b>(b) Pairwise:</b> HB (3.5) and FS (3) proceed. Discuss ES (2.5).</li><li><b>(c) Criterion-based:</b> FS (3) and ES (3) proceed. Discuss HB (2).</li></ul>The methods disagree at the margin, which is why teams discuss before eliminating ideas. HB, FS and ES all went on to scoring.`},
{id:'u5q4',src:'Lecture 7, slides 9–22 (WDM)',d:2,off:true,solOff:true,
q:`Assume a linear satisfaction curve. Convert all performance metrics to a point out of 100, then determine the weighted score and total score per solution. Which solution is best?<table><tr><th>Criterion</th><th>Weight</th><th>Hoverboard</th><th>Foldup Scooter</th><th>Electric Skateboard</th><th>Min satisfaction</th><th>Max satisfaction</th></tr>
<tr><td>Cost ($) (max $450)</td><td>40%</td><td>$210</td><td>$225</td><td>$195</td><td>$450</td><td>$150</td></tr>
<tr><td>Size (m) (fit in dorm)</td><td>30%</td><td>0.8</td><td>1</td><td>0.9</td><td>1.5</td><td>0.5</td></tr>
<tr><td>Speed (km/h)</td><td>20%</td><td>20</td><td>50</td><td>25</td><td>5</td><td>55</td></tr>
<tr><td>Durability (years)</td><td>10%</td><td>2.6</td><td>4.2</td><td>3</td><td>1</td><td>5</td></tr></table>`,
sol:`Scores out of 100 [(P−Min)/(Max−Min)×100]: Cost HB 80, FS 75, ES 85. Size 70, 50, 60. Speed 30, 90, 40. Durability 40, 80, 50.<br>
Weighted: HB 32+21+6+4 = <b>63</b>; FS 30+15+18+8 = <b>71</b>; ES 34+18+8+5 = <b>65</b>.<br><b>Foldup Scooter is best (71).</b>`},
{id:'u5q5',src:'Lecture 7, slides 23–24 (sensitivity)',d:3,off:true,solOff:true,
q:`How confident can we be? [Let's assume ±10% error margin on weights]. Could Hoverboard be the best?`,
sol:`<b>Yes.</b> With weights Cost 50%, Size 40%, Speed 10%, Durability 0% (each within ±10%): HB = 40+28+3+0 = <b>71</b>, FS = 37.5+20+9+0 = 66.5, ES = 42.5+24+4+0 = 70.5. The Hoverboard wins, so the WDM result is <b>sensitive to the weights</b>. Discuss the trade-offs with stakeholders rather than trusting one number.`},
{id:'u5q6',src:'Practice Questions: Solution Selection Q1',d:2,off:true,solOff:true,marks:5,
q:`You have been tasked with performing solution selection using the following solution selection matrix:<table><tr><th>Solution</th><th>Maintenance (Hours, Minimize)</th><th>Cost (Dollars, Minimize)</th><th>Benefit (Survey, Maximize)</th></tr><tr><td>Weights</td><td>0.2</td><td>0.4</td><td>0.4</td></tr><tr><td>Solution A</td><td>12</td><td>100</td><td>1</td></tr><tr><td>Solution B</td><td>8</td><td>700</td><td>0.75</td></tr></table>A. What is the score of each of the 2 solutions based on summation method and which solutions should you choose based on this method (show one detailed sample calculation) [2.5 marks]<br>B. What is the score of each of the 2 solutions based on weighted summation method and which solutions should you choose based on this method (show one detailed sample calculation) [2.5 marks]`,
sol:`A) Wa = (1 − 12/12) + (1 − 100/700) + 1 = <b>1.86</b>; Wb = (1 − 8/12) + (1 − 700/700) + 0.75 = <b>1.08</b> → <b>Choose A</b>.<br>
B) Wa = 0.2(1 − 12/12) + 0.4(1 − 100/700) + 0.4(1) = <b>0.74</b>; Wb = 0.2(1 − 8/12) + 0.4(0) + 0.4(0.75) = <b>0.37</b> → <b>Choose A</b>.`},
{id:'u5q7',src:'Practice Questions: Solution Selection Q2',d:2,off:true,solOff:true,marks:5,
q:`You have been tasked with performing solution selection using the following solution selection matrix:<table><tr><th>Solution</th><th>Maintenance (Hours, Minimize)</th><th>Cost (Dollars, Minimize)</th><th>Benefit (Survey, Maximize)</th></tr><tr><td>Weights</td><td>0.2</td><td>0.4</td><td>0.4</td></tr><tr><td>Solution A</td><td>9</td><td>100</td><td>0.75</td></tr><tr><td>Solution B</td><td>1</td><td>400</td><td>1</td></tr></table>A. Score each solution with the summation method and choose. B. Score each solution with the weighted summation method and choose. (Show one detailed sample calculation each.)`,
sol:`A) Wa = (1 − 9/9) + (1 − 100/400) + 0.75 = <b>1.5</b>; Wb = (1 − 1/9) + (1 − 400/400) + 1 = <b>1.89</b> → <b>Choose B</b>.<br>
B) Wa = 0.2(0) + 0.4(0.75) + 0.4(0.75) = <b>0.6</b>; Wb = 0.2(0.889) + 0.4(0) + 0.4(1) = <b>0.57</b> → <b>Choose A</b>.
<div class="callout trap">The two methods pick <b>different</b> solutions. Weights matter: B wins on low-weight maintenance, while A wins on high-weight cost.</div>`},
{id:'u5q8',src:'Example Final 2024 Q32 & Q34',d:2,off:true,solOff:false,marks:3,
q:`Use the following all solutions table and solution landscape plot.<br><b>Q32 (/2):</b> Using weighted summation method, what is the score of Novel Solution 2? a) 32.51 b) 3.91 c) 0.98 d) 0.72 e) 0.38<br><b>Q34 (/1):</b> What can you conclude from the above solution landscape? a) Existing Solution 2 is the best solution. b) The design team should generate more solutions that reduce volume. c) There is an opportunity to increase volume relative to cost. d) Several solutions meet both criteria perfectly. e) Novel Solution 1 performs relatively well on both dimensions.`,
img:['ex_q32_table.png'],
sol:`<b>Q32: e) 0.38.</b> Normalize by the column maxima (5.1 kg, $88.72, 16 L, 4.5):<br>weight 0.2(1 − 5.1/5.1) = 0; cost 0.4(1 − 69.99/88.72) = 0.0844; volume 0.3(10.5/16) = 0.1969; fashion 0.1(4.5/4.5) = 0.1. <b>Total = 0.381</b>.<br>
<b>Q34: e)</b> Novel Solution 1 (volume 16, appeal 4.3) is near the top-right of the volume vs fashion landscape. (The plot has no cost axis, so c can't be concluded from it.)`},
{id:'u5q9',src:'Generated · Lecture 6',d:1,off:false,marks:1,
q:`Screening is based on ____, while ranking and scoring are based on ____.`,
opts:['evaluation criteria; requirements','requirements; evaluation criteria','stakeholders; needs','objectives; constraints only'],ans:1,
sol:`<b>b)</b>. Screening is a pass/fail check against requirements. Ranking (qualitative) and scoring (quantitative) use the evaluation criteria.`},
{id:'u5q10',src:'Generated · Lecture 7',d:2,off:false,marks:1,
q:`A criterion "noise (dB), minimize" has Min ST = 70 dB and Max ST = 40 dB. A concept produces 52 dB. Its linear satisfaction score out of 100 is:`,
opts:['40','52','60','74'],ans:2,
sol:`(52 − 70) / (40 − 70) × 100 = (−18)/(−30) × 100 = <b>60</b>.`}
]});

/* ======================= UNIT 6 ======================= */
U({
id:'u6', num:6, title:'Prototyping & the ePortfolio', lectures:'Lecture 8 (+ recap in Lecture 9) · Ch 9',
files:['APSC 169 Lecture 8','APSC 169 Lecture 9'],
notes:`
<h3>What is a prototype? (Ch 9.1)</h3>
<p>A prototype is <b>a physical or virtual model that represents all or part of a design</b>. The word comes from the Greek <i>prōtos</i> ("first") and <i>typos</i> ("impression"). Prototypes help us:</p>
<ul><li><b>Learn</b> more about the problem and find out what you don't know yet.</li><li><b>Communicate</b> with others: show it, don't describe it.</li><li><b>Reduce risk</b>: fail small and cheap, not big and expensive. After the Tacoma Narrows bridge twisted apart in the wind in 1940, its replacement was tested as a scale model in a wind tunnel, which became standard practice.</li></ul>
<p>The choice of prototype varies with the stage. <b>Early</b> prototypes are simple, quick and disposable. <b>Later</b> prototypes resolve specific issues and need more effort and resources.</p>
<h3>Classification (Ch 9.2)</h3>
<p>There are two axes: <b>Physical ↔ Virtual</b> and <b>Focused ↔ Comprehensive</b>. A <b>focused</b> prototype represents only a limited number of elements of the final design. A <b>comprehensive</b> one represents all of them.</p>
<h3>Physical prototypes (Ch 9.3)</h3>
<ul><li><b>Form study</b>: explore the physical look, feel and geometry.</li><li><b>Proof of concept</b>: confirm that a concept can perform its intended function.</li><li><b>Experiments</b>: confirm physical understanding, collect data and demonstrate performance. They can use focused or comprehensive models, at full size or scale.</li></ul>
<h3>Virtual prototypes (Ch 9.4)</h3>
<p>Virtual prototypes are often faster to create and easier to modify. They need a good understanding of what is being modelled, are often used together with a physical prototype to verify results, and are <b>only approximations</b> that depend on the accuracy of their models and equations.</p>
<h3>Systematic approach (Ch 9.5)</h3>
<ol><li>Identify the need: what do you need to test or evaluate?</li><li>Determine the best type of prototype (form study, proof of concept, experiment, simulation).</li><li>Construct and use it.</li><li>Reflect on the outcome and revise or iterate.</li></ol>
<p><b>Folding e-scooter examples (Lecture 8):</b> dies halfway up the hill → spreadsheet energy model (<i>virtual, focused</i>). Folds while riding → hinge test rig cycled 1,000 times (<i>physical, focused</i>). Breaks in the rain → battery box sprayed with a hose (<i>physical, focused</i>). Too heavy for stairs → full-size cardboard mock-up with sandbags (<i>physical, in between</i>). Won't fit under a desk → full CAD model placed in a CAD lecture hall (<i>virtual, comprehensive</i>). Gets stolen → working early version locked outside with a GPS tag (<i>physical, comprehensive</i>).</p>
<div class="callout">The <b>practice files (2022)</b> use other terms: <i>works-like, looks-like, feels-like, is-like</i> prototypes, and <i>low / medium / high fidelity</i>, <i>hardware vs software</i>. The official answer for "does the material degrade in water over 100 h?" is a <b>feels-like</b> prototype, built as a <b>low-fidelity hardware</b> piece of material.</div>
<h3>ePortfolio (Lecture 8)</h3>
<p>A portfolio is evidence of what you can do: the work, and the story of how you did it. Show <b>process as well as outcome</b>, and your <b>individual contribution</b> within the team. Start early and document everything. Use descriptive and reflective text, self-explanatory images, process videos and interactables.</p>
<p>For P.Eng. experience records (EGBC) use <b>Situation → What I did (use "I", not "we") → Result</b>. For reflection: <b>"I did…"</b> (concrete action) → <b>"This mattered because…"</b> (meaning) → <b>"It tells me that, as an engineer, I…"</b> (takeaway).</p>`,
figs:[['L09_p05.jpg','Prototype map: physical/virtual × focused/comprehensive'],['L09_p06.jpg','Prototype classification exercise']],
qs:[
{id:'u6q1',src:'Lecture 8, slide 16',d:1,off:true,solOff:false,
q:`Prototype: a physical or virtual model that represents all or part of a design. Which of these is a prototype of a solar-powered backpack?<br>A. A one-line idea: "a backpack with solar panels"<br>B. A cardboard mock-up made in week<br>C. A spreadsheet that calculates how much power the panels produce<br>D. Just the strap buckle, 3D printed<br>E. A fully working unit given to testers`,
sol:`<b>B, C, D and E are all prototypes.</b> B is physical and focused on form. C is virtual and focused. D is physical and focused (only part of the design). E is physical and comprehensive. <b>A is not</b>: a one-line idea is a concept, not a model of the design.`},
{id:'u6q2',src:'Lecture 8, slide 20 / Lecture 9, slide 4',d:1,off:true,solOff:false,marks:1,
q:`During the later stages of the project, which type of prototypes are you more likely to see?`,
sol:`Later prototypes are built to <b>resolve specific issues</b> and need <b>more effort and resources</b>. They tend to be more realistic: physical, more comprehensive, higher fidelity (alpha and beta units, full-scale tests, detailed simulations). Early prototypes are simple, quick and disposable, like sketches or cardboard models.`},
{id:'u6q3',src:'Lecture 9, slide 6 (Ch 9.2)',d:2,off:true,solOff:false,
q:`Classify the following prototypes by placing the letter for each on the diagram (physical ↔ virtual, focused ↔ comprehensive):<br>A. A circuit board containing the electronics for an LED flashlight<br>B. A drawing of a wall-mounting bracket for a video doorbell<br>C. A fully-functional hand-held video game device given to a group of consumer testers to evaluate<br>D. A full size, accurate sculpture of a new car exterior made of modelling clay<br>E. A fully operational alpha-version of a software`,
img:['L09_p06.jpg'],
sol:`<ul><li><b>A</b>: physical, focused (electronics only, not the housing).</li><li><b>B</b>: virtual, focused (one part, drawn).</li><li><b>C</b>: physical, comprehensive.</li><li><b>D</b>: physical, focused on form or appearance only. It has no function, so it is a form study, even though it is full size and accurate.</li><li><b>E</b>: virtual, comprehensive.</li></ul>`},
{id:'u6q4',src:'Lecture 8, slides 26–28',d:2,off:true,solOff:true,
q:`Our chosen solution for a UBC transport device for student living on campus. Assuming we will be developing our own folding electric scooter. 1. What could go wrong with this scooter? 2. Pick one worry. What's the cheapest way to find out before building the real thing? 3. Place each one on the virtual/physical × focused/comprehensive map.<br>A) Dies halfway up the hill to residence B) Folds while you're riding C) Too heavy to carry upstairs D) Won't fit under a desk E) Breaks in the rain, someone steals it.`,
sol:`(Lecture 8, slide 27)<ul><li><b>A) Dies on the hill:</b> a spreadsheet of battery energy against slope and distance. <i>Virtual, focused.</i></li><li><b>B) Folds while riding:</b> a test rig of just the hinge and latch, loaded with a rider's weight and folded 1,000 times. <i>Physical, focused.</i></li><li><b>C) Too heavy:</b> a full-size cardboard mock-up with sandbags, carried up the residence stairs. <i>Physical, in between.</i></li><li><b>D) Won't fit under a desk:</b> the full CAD model of the folded scooter in a CAD lecture-hall seat row. <i>Virtual, comprehensive.</i></li><li><b>E) Breaks in the rain:</b> only the battery box, sprayed with a garden hose for 10 minutes. <i>Physical, focused.</i> <b>Theft:</b> a fully working early version locked outside the library for a week with a hidden GPS tag. <i>Physical, comprehensive.</i></li></ul>`},
{id:'u6q5',src:'Practice Final Exam (2022) Q7 & Practice Questions: Solution Selection Q3',d:2,off:true,solOff:true,marks:1,
q:`You are creating a novel water filter and your riskiest assumption is whether the material will degrade with water contact over 100 hours. What type of prototype will you need to test your riskiest assumption? [1 mark] (Practice set part B: How will you build the prototype [software vs. hardware & low vs. medium vs. high fidelity]?)`,
opts:['Works-like','Feels-like','Is-like','Looks-like','Is-like/Looks-like'],ans:1,
sol:`<b>b) Feels-like</b> (Practice Final key, and the Solution Selection practice answer).<br><b>B:</b> a <b>hardware, low-fidelity</b> piece of the material. Submerge it in water for 100 hours, check for degradation, and run material-strength tests before and after submersion.`},
{id:'u6q6',src:'Example Final 2024 (V2) Q23',d:3,off:true,solOff:false,marks:2,
q:`(Pressure vessel at a sour methane well, up to 500 ppm H2S.) You are concerned about the exact properties of the relatively new metal alloy that your company has adopted as its primary material for pressure vessel manufacture and how it will react in the operating conditions at the new site. You are specifically concerned that the environment might lead to increased corrosion of the material. What early-stage prototype will you use to manage the risk before you commence with detailed design, and how will you incorporate the results into your design process?`,
sol:`Use a <b>physical, focused experiment</b> (proof-of-concept or material test), not a full vessel. Make coupons or welded samples of the alloy and expose them in a test cell that reproduces the site conditions: H2S concentration, CH4, moisture, temperature and pressure. Accelerate the exposure if possible. Measure corrosion rate, pitting and sulphide stress cracking (e.g. NACE-style tests) and compare with an established sour-service steel as a control.<br><b>Using the results:</b> feed the measured corrosion rate into the requirements and design (corrosion allowance and wall thickness, coatings, or a different material choice), update the risk table (likelihood of D1/S1/S2), and <b>iterate</b> back to Stage 3/4 if the alloy fails. Repeat the risk analysis for any change.`},
{id:'u6q7',src:'Generated · Lecture 8',d:1,off:false,marks:1,
q:`Which is a <b>disadvantage</b> of virtual prototypes compared with physical ones?`,
opts:['They are slower to create','They are hard to modify','They are only approximations of reality and depend on the accuracy of the underlying models','They cannot be used alongside physical prototypes'],ans:2,sol:`<b>c)</b> (Ch 9.4).`}
]});

/* ======================= UNIT 7 ======================= */
U({
id:'u7', num:7, title:'Effective Teamwork, EDI & Hybrid Teaming', lectures:'Lecture 9 · Ch 17 · Reading: Effective Hybrid Teaming Handbook',
files:['APSC 169 Lecture 9','Effective Hybrid Teaming Handbook'],
notes:`
<h3>Why teams?</h3><p>All engineering jobs require teamwork, and functioning well as a team takes effort and practice. The 2004 US Olympic basketball "Dream Team" of NBA stars, thrown together weeks before the games, won only <b>bronze</b>. The 2008 "Redeem Team" won gold with barely different talent: the <i>team</i> changed.</p>
<h3>What is a team?</h3><p>A group of people with <b>different skills and responsibilities</b>, working towards a <b>common goal</b>, who are <b>dependent on each other</b>. Similar backgrounds and interests are <b>not</b> required.</p>
<h3>Tuckman's stages of team development (1965)</h3>
<table><tr><th>Stage</th><th>Feels like</th></tr><tr><td><b>Forming</b></td><td>"Hi, nice to meet you." Polite, careful, unsure.</td></tr><tr><td><b>Storming</b></td><td>"Wait, that's not how I'd do it." Clashes, unclear roles, frustration, uneven workload.</td></tr><tr><td><b>Norming</b></td><td>"OK, here's how we work." Team charter, roles, rules, ways to decide.</td></tr><tr><td><b>Performing</b></td><td>"We've got this." High trust, real work, disagreeing without drama.</td></tr></table>
<h3>What makes a great team? (Google Project Aristotle, 180 teams)</h3>
<ol><li><b>Dependability</b>: members can count on each other.</li><li><b>Structure and clarity</b>: roles, plans and goals are clear.</li><li><b>Meaning</b>: the work is personally fulfilling.</li><li><b>Impact</b>: the team sees its work as important.</li><li><b>Psychological safety</b>: people can take risks, speak honestly, make mistakes and be vulnerable.</li></ol>
<p>Bottom line: it's not <i>who</i> is on the team, it's how they treat each other. To build psychological safety (everyone's job): ask the "dumb" question first, admit your own mistakes, invite quiet people in, say "tell me more" before "that won't work", thank people for bad news, and blame the problem, not the person.</p>
<h3>Equity, Diversity & Inclusion</h3>
<ul><li><b>Equity</b>: everyone has the same opportunities. <b>Diversity</b>: differences in background, identity and experience. <b>Inclusion</b>: building a respectful, diverse and welcoming community. <b>Belonging</b> is achieved when all diverse members are included by addressing systemic inequities.</li>
<li>Diverse teams consider 48% more solutions, cognitively diverse teams solve problems up to 3× faster, and innovation improves 20% with cognitive diversity.</li>
<li><b>Underrepresentation</b>: a group's share in a context is lower than in society. Engineers Canada's <b>"30 by 30"</b> goal is 30% of newly licensed engineers being women by 2030.</li>
<li><b>Intersectionality</b>: the overall experience of discrimination or privilege from a <i>combination</i> of dimensions of diversity.</li>
<li><b>Diversity wheel</b>: some dimensions are visible and others not; some are fixed and others fluid.</li>
<li><b>Implicit bias</b>: subconscious stereotypes that develop from patterns we see. Heuristics (mental shortcuts) lead to biases.</li>
<li><b>Microaggressions</b>: brief, commonplace statements or actions that seem small to you but communicate negative slights to groups experiencing inequities. <b>Stereotype threat</b>: the negative effect on cognitive load when someone worries about conforming to a stereotype of their group.</li>
<li><b>Allyship</b>: <b>reactive</b> means stepping in when you witness unfair treatment. <b>Proactive</b> means ongoing actions so marginalized people feel included and respected.</li></ul>
<p><b>Enhancing team effectiveness:</b> ensure clear roles, manage conflict, and give and receive effective feedback. Don't avoid confrontations or threaten to tell the prof.</p>
<h3>Effective Hybrid Teaming Handbook (supplementary)</h3>
<p>Teams can be in-person, virtual or hybrid. Set yourself up for success: manage your time (procrastination is the biggest enemy, schedule meetings in advance, consider commute times and time zones, keep consistent sleep), avoid constant connectivity, set boundaries, find what motivates you, and ask for help. "If you do nothing else": <b>respect one another, communicate with one another</b> (don't ghost; minimal communication beats none), and <b>take time to understand one another</b>. Use team charters, shared tools and team-building activities.</p>`,
figs:[],
qs:[
{id:'u7q1',src:'Lecture 9, slide 14',d:1,off:true,solOff:false,marks:1,
q:`To be a "team" all the following must exist, except one:`,opts:['A group of people','Have different skills and responsibilities','Trying to achieve a common goal','Have similar backgrounds and interests','Are dependent on each other'],ans:3,
sol:`<b>D</b>. Similar backgrounds are not required, and diversity actually improves team problem-solving.`},
{id:'u7q2',src:'Lecture 9, slide 31',d:1,off:true,solOff:false,
q:`Which options will lead to enhanced team effectiveness: (select all that apply)<br>A. Avoiding confrontations B. Ensuring clear roles C. Managing conflict D. Threatening to tell the prof. E. Giving and receiving effective feedback`,
sol:`<b>B, C and E.</b> Avoiding confrontation lets problems grow, and threats destroy psychological safety.`},
{id:'u7q3',src:'Lecture 9, slides 8–9',d:1,off:true,solOff:true,marks:1,
q:`In 2004 the US sent a basketball team of NBA stars to the Olympics. How did they do?`,opts:['Gold','Silver','Bronze','No medal'],ans:2,
sol:`<b>C) Bronze.</b> A team of stars thrown together with no time to learn to play together. The 2008 "Redeem Team" won gold with similar talent.`},
{id:'u7q4',src:'Generated · Lecture 9 (Tuckman)',d:1,off:false,marks:1,
q:`A design team has just written a team charter, agreed on a weekly meeting time and assigned roles after two weeks of arguing about the design direction. Which Tuckman stage are they entering?`,
opts:['Forming','Storming','Norming','Performing'],ans:2,sol:`<b>c) Norming</b>: agreeing on roles, rules and ways to decide, after storming.`},
{id:'u7q5',src:'Generated · Lecture 9 (Project Aristotle)',d:2,off:false,marks:1,
q:`In Google's Project Aristotle, which quality describes team members being able to take risks, speak honestly and admit mistakes without fear?`,
opts:['Dependability','Structure and clarity','Psychological safety','Impact'],ans:2,sol:`<b>c) Psychological safety</b>.`},
{id:'u7q6',src:'Generated · Lecture 9 (EDI)',d:2,off:false,marks:1,
q:`A teammate repeatedly notices that one member's ideas are ignored, so every meeting they make a point of asking that member for input and crediting their contributions in reports. This is:`,
opts:['Reactive allyship','Proactive allyship','Stereotype threat','A microaggression'],ans:1,
sol:`<b>b) Proactive allyship</b>: ongoing actions to include and respect someone. Stepping in at the moment you see unfair treatment would be <i>reactive</i> allyship.`},
{id:'u7q7',src:'Generated · Lecture 9 (EDI)',d:2,off:false,marks:1,
q:`A student who is the only woman on her team does worse on a timed design challenge because she worries that her performance will confirm a stereotype about women in engineering. This is best described as:`,
opts:['Implicit bias','Microaggression','Stereotype threat','Intersectionality'],ans:2,sol:`<b>c) Stereotype threat</b>: the added cognitive load of worrying about confirming a stereotype.`},
{id:'u7q8',src:'Generated · Hybrid Teaming Handbook',d:1,off:false,marks:1,
q:`According to the Effective Hybrid Teaming Handbook, "if you do nothing else", a team should:`,
opts:['Meet in person only','Respect one another, communicate with one another, and take time to understand one another','Assign one leader to make all decisions','Use as many collaboration apps as possible'],ans:1,sol:`<b>b)</b>.`}
]});

/* ======================= UNIT 8 ======================= */
U({
id:'u8', num:8, title:'Risk Management', lectures:'Lecture 10 · Ch 11',
files:['APSC 169 Lecture 10'],
notes:`
<h3>Key definitions (Ch 11.1)</h3>
<ul><li><b>Hazard</b>: something with the potential to cause harm, such as sharp spinning blades.</li>
<li><b>Severity</b>: the maximum harm that could result from an incident.</li><li><b>Likelihood</b>: the probability of a harm-causing incident occurring.</li>
<li><b>Risk</b>: the possibility of harm occurring, determined from the product <b>Risk = Likelihood × Severity</b>.</li></ul>
<p>Example: blender blades are a <b>hazard</b>, but with a good housing and safety interlocks the <b>risk</b> is very low.</p>
<h3>Process: Identify → Assess → Manage</h3>
<p><b>Identify</b> by categorizing risks by source and type, then use the table to brainstorm. Empty cells hint at unidentified risks, but not every cell must be filled.</p>
<table><tr><th>Source</th><th>Description</th></tr><tr><td><b>Preventable</b></td><td>Risks to be minimized that are within the engineer's or organization's control.</td></tr><tr><td><b>Strategic</b></td><td>Risks knowingly accepted in the hope of a greater reward or return.</td></tr><tr><td><b>External</b></td><td>Risks outside the organization's control that still need to be considered.</td></tr></table>
<table><tr><th>Type</th><th>Relates to</th></tr><tr><td>Safety</td><td>Health and welfare of people and the environment</td></tr><tr><td>Technical</td><td>Design and manufacture working as intended</td></tr><tr><td>Project management</td><td>On time and on budget</td></tr><tr><td>Organizational</td><td>Decision-making and operation of the organization or device</td></tr><tr><td>Market</td><td>Correctly understanding market needs and competition</td></tr></table>
<p><b>Assess</b> with a <b>5×5 risk matrix</b>. Likelihood runs Rare (1), Unlikely (2), Possible (3), Likely (4), Almost certain (5). Severity runs Negligible (1), Minor (2), Moderate (3), Major (4), Catastrophic (5). Score = L × S, from 1 to 25. The colour bar runs from Low through Medium and High to Extreme (green to red).</p>
<p><b>Manage</b> with one of four approaches:</p>
<ol><li><b>Avoid</b>: change what you are doing.</li><li><b>Mitigate</b>: reduce likelihood and/or severity (eliminate, reduce, contain).</li><li><b>Transfer</b>: pass the risk to someone else, e.g. insurance or a contract.</li><li><b>Accept</b>: be willing to live with the consequences.</li></ol>
<p>Generic process: identify → analyze → is the risk acceptable? If yes, monitor and manage it. If no, can it be reduced? If yes, reduce it and re-identify. If no, discontinue. There is no single risk process, but it must be thorough and documented. <b>When you change a product to reduce risk, re-examine it for new risks introduced by the change.</b> Not every risk needs a design change; some can be managed through supervision, inspections, training or policies.</p>
<div class="callout"><b>Midterm format (Lecture 10, for reference):</b> 60 minutes, about 20 marks, covering up to Lecture 10 plus the !!! PM slides.</div>`,
figs:[['L10_p14.jpg','5×5 risk matrix'],['L10_p17.jpg','Generic risk analysis process']],
qs:[
{id:'u8q1',src:'Lecture 10, slide 6',d:1,off:true,solOff:false,
q:`The cutting blades in a food processor or blender are very sharp and represent a _____Q1_____ – when spinning they could cut someone causing a serious injury – but with appropriate design of the housing and the use of safety switches to prevent the device from operating when the blades are exposed, the ____Q2____ associated with using the device is very low<br>A: Danger B: Severity C: Risk D: Harm E: Hazard`,
sol:`<b>Q1 = E (Hazard). Q2 = C (Risk).</b> A hazard is the potential source of harm. Risk combines likelihood and severity, and design reduces the likelihood.`},
{id:'u8q2',src:'Generated · Lecture 10',d:1,off:false,marks:1,
q:`A company buys liability insurance to cover possible injury lawsuits from its e-scooters. Which risk-management approach is this?`,opts:['Avoid','Mitigate','Transfer','Accept'],ans:2,
sol:`<b>c) Transfer</b>. The financial consequence passes to the insurer. Note that the <i>safety</i> risk to riders is not reduced at all.`},
{id:'u8q3',src:'Example Final 2024 (V2), Risk Table & Q20',d:1,off:true,solOff:false,marks:1,
q:`(Pressure vessel at a methane gas well with up to 500 ppm H2S. See the risk table.) <b>Q20 (/1):</b> Which risk management strategy would be most appropriate for the risk item "Production runs over budget by 2-5%"?`,
img:['ex_risktable.png'],
opts:['Remove the risk entirely by discontinuing production.','Take immediate action to eliminate the risk by reducing production costs.','Take immediate action to contain the probability of occurrence by limiting unapproved expenses.','Take out insurance against the potential cost increases.','Accept the possibility that production runs over budget and live with the consequences.'],ans:4,
sol:`<b>E) Accept.</b> PM1 has impact 1 and probability 1, so its score is 1 (low). The other options cost more than the risk is worth.`},
{id:'u8q4',src:'Generated · Example Final 2024 (V2) risk table',d:2,off:false,marks:3,
q:`Using the same pressure-vessel risk table: (a) compute the risk score (impact × probability) for every item; (b) which item should get the highest priority, and what strategy would you use? (c) D1 (vessel explosion) scores only 5. Should it be treated as low priority?`,
img:['ex_risktable.png'],
sol:`(a) PM1 = 1, PM2 = 4, PM3 = 3, D1 = 5, S1 = 4, S2 = 4, <b>D2 = 16</b>.<br>(b) <b>D2, harm from an H2S leak due to human error</b> (4×4 = 16). <b>Mitigate</b> both likelihood and severity: training and procedures, H2S detectors and alarms, interlocks and error-proofed valves, PPE and SCBA, emergency response plans. Then re-examine for new risks.<br>(c) <b>No.</b> Its severity is catastrophic (5), and public safety is paramount under the code of ethics. High-severity, low-likelihood risks still need mitigation (design to code, safety factors, relief valves, inspection) and monitoring.`},
{id:'u8q5',src:'Lecture 10, slides 12–13',d:2,off:true,solOff:false,
q:`Assuming we will be developing and assembling our own FS [folding electric scooter], identify the risks in each risk category (at least 5 risks in total) using the risk categorization table (Type: Safety, Technical, Project Mgmt., Organizational, Market × Source: External, Preventable, Strategic).`,
sol:`Sample answer:<table><tr><th>Type</th><th>External</th><th>Preventable</th><th>Strategic</th></tr>
<tr><td>Safety</td><td>Icy campus paths cause crashes</td><td>Hinge latch fails, so the scooter folds while riding</td><td>—</td></tr>
<tr><td>Technical</td><td>Battery cell supplier changes chemistry</td><td>Battery overheats (thermal runaway) from poor BMS design</td><td>Using a new lightweight frame material</td></tr>
<tr><td>Project mgmt.</td><td>Shipping delays for motors</td><td>Underestimated CAD time puts us late</td><td>Aggressive schedule to launch before September</td></tr>
<tr><td>Organizational</td><td>UBC changes micromobility policy or bans scooters</td><td>Unclear team roles lead to missed tasks</td><td>—</td></tr>
<tr><td>Market</td><td>A competitor launches cheaper e-scooter share</td><td>Misread student need for storage</td><td>Pricing above competitors for premium features</td></tr></table>`},
{id:'u8q6',src:'Generated · Lecture 10',d:2,off:false,marks:1,
q:`A team knowingly chooses an unproven battery chemistry because, if it works, the scooter will be 30% lighter than competitors'. By source, this is a(n):`,opts:['Preventable risk','Strategic risk','External risk','Organizational risk'],ans:1,
sol:`<b>b) Strategic</b>: knowingly accepted for a greater reward. (Organizational is a <i>type</i>, not a <i>source</i>.)`}
]});

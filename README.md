# Final Exam Review Sites

Study sites for first-year engineering courses, published at <https://giantruy.github.io/review/>. The root `index.html` is a course picker with one card per course; each course lives in its own folder and has a "Courses" link back to the picker. Everything is static, with no build step: serve the repo with any web server (for example `python3 -m http.server`, then visit `/`). Each site saves progress in the browser's localStorage under its own key.

## APSC 169 Final Exam Study Site

A study site for APSC 169 (Sustainable Engineering Design), in [`apsc169/`](apsc169/). Old links to the repo root with a `#route` are forwarded there.

- 17 units: lecture notes and key slides, then practice questions ordered easy to hard with "Show solution" toggles
- Mock final exam generator (randomized, timed, auto-graded multiple choice)
- Challenge problems with random-variant generators
- Past papers grouped by source, formula sheet, coverage checklist
- Progress is saved in your browser's localStorage

Files (in `apsc169/`): `index.html`, `style.css`, `data1.js` / `data2.js` (unit content), `gen.js` (question generators), `app.js` (routing and rendering), `img/` (slides and answer-key scans).

## APSC 172 Final Exam Study Site

The APSC 172 site (Engineering Analysis I) is in [`apsc172/`](apsc172/). Open `apsc172/index.html` through a local web server (for example `python3 -m http.server`, then visit `/apsc172/`), because it fetches its question images from `apsc172/p/`.

- 5 modules, 35 topics: in-class notes first, then course questions (homework, tutorials, midterms, word problems) from easy to max, each with a "Show solution" toggle
- Planner that suggests questions for the time you have, by day before the exam
- Mock final generator in the midterms' format, and a bank of hard problems
- Question bank: pick units or topics, difficulty and sources to get one page of just those questions
- "Open file" links on every course question that open the original PDF at its page, and a Files page listing all the PDFs
- Course formula sheet and search
- Progress is saved in your browser's localStorage

Files: `index.html`, `app.js` (routing and rendering), `data.js` (questions and topics), `gen.js` (generated practice, hard problems and mock exam templates), `img/` (notes and formula sheet), `p/` (question and solution images bundled per topic), `files/` (the original course PDFs).

## APSC 180 Final Exam Study Site

The APSC 180 site (Statics) is in [`apsc180/`](apsc180/). It works on GitHub Pages, through a local web server, or opened straight from the file system.

- 12 units (units and significant figures, 2D and 3D force vectors, position vectors and the dot product, particle equilibrium in 2D and 3D, moments, moments about an axis and couples, equivalent systems and distributed loads, rigid-body equilibrium, trusses/frames/machines, friction): in-class notes and lecture slides first, then 212 questions from easy to exam-level, each with a "Show solution" toggle labelled by source (official, answer key/textbook, or written for the guide)
- Course questions shown as screenshots from the tutorials, Extra Practice sets and review sessions; new practice questions where the course had none
- Mock final generator: 8 whole-course questions from a numbered seed (so an exam can be reloaded), 150-minute timer, worked solutions
- Challenge problems (hard word problems and easily confused points) with buttons for random harder variants
- Formula sheet (the official midterm sheet, summary tables and exam traps) and search
- Progress is saved in your browser's localStorage

Files (in `apsc180/`): `index.html`, `style.css`, `data/content.js` (notes and questions, maths pre-rendered with KaTeX), `js/app.js` (routing and rendering), `js/generators.js` (mock final and challenge generators), `js/draw.js` (figures for generated questions), `js/lib.js` (helpers), `vendor/katex/` (KaTeX with fonts inlined), `img/` (question screenshots, lecture slides, figures).

## APSC 182 Final Exam Study Site

The APSC 182 site (Matter and Energy I) is in [`apsc182/`](apsc182/). Open it through a local web server (for example `python3 -m http.server`, then visit `/apsc182/`) or on GitHub Pages.

- 6 modules, 32 topics (heat, gases, thermodynamics, thermochemistry, kinetics/equilibrium/acids and bases, free energy and electrochemistry): typed notes and the annotated lecture slides first, then 288 course questions (lecture examples, iClickers, tutorials, all 59 assignment questions, practice midterm, Q&A sessions, Extra Practice, Lecture 22 review) from easy to max, each with a "Show solution" toggle; official solution scans where they exist
- New practice questions where the course had none
- Timed mock final generator (quick, 80 min or full 150 min) in the exam's MC / short / long answer format, with auto-marked multiple choice and self-marking
- Harder problems with fresh numbers each draw, plus a bank of rarely tested points and easily confused ideas
- Typed formula sheet with common Appendix C/D/E data, search, by-source view, and a review list
- Progress is saved in your browser's localStorage

Files: `index.html`, `app.js` (routing and rendering), `aq.js` (assignment question text), `d1.js`–`d6.js` (modules), `formula.js`, `gen.js` (mock and hard-problem generators), `s/` (annotated lecture slides), `img/` (figures and solution scans), `PROMPT.md` (the build spec).

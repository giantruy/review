# APSC 169 Final Exam Study Site

A static study website for APSC 169 (Sustainable Engineering Design). Open `index.html` in a browser; there is no build step.

- 17 units: lecture notes and key slides, then practice questions ordered easy to hard with "Show solution" toggles
- Mock final exam generator (randomized, timed, auto-graded multiple choice)
- Challenge problems with random-variant generators
- Past papers grouped by source, formula sheet, coverage checklist
- Progress is saved in your browser's localStorage

Files: `data1.js` / `data2.js` (unit content), `gen.js` (question generators), `app.js` (routing and rendering), `img/` (slides and answer-key scans).

## APSC 172 Final Exam Study Site

A second site, for APSC 172 (Engineering Analysis I), is in [`apsc172/`](apsc172/). Open `apsc172/index.html` through a local web server (for example `python3 -m http.server`, then visit `/apsc172/`), because it fetches its question images from `apsc172/p/`.

- 5 modules, 35 topics: in-class notes first, then course questions (homework, tutorials, midterms, word problems) from easy to max, each with a "Show solution" toggle
- Planner that suggests questions for the time you have, by day before the exam
- Mock final generator in the midterms' format, and a bank of hard problems
- Question bank: pick units or topics, difficulty and sources to get one page of just those questions
- "Open file" links on every course question that open the original PDF at its page, and a Files page listing all the PDFs
- Course formula sheet and search
- Progress is saved in your browser's localStorage

Files: `index.html`, `app.js` (routing and rendering), `data.js` (questions and topics), `gen.js` (generated practice, hard problems and mock exam templates), `img/` (notes and formula sheet), `p/` (question and solution images bundled per topic), `files/` (the original course PDFs).

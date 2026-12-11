# Build spec: APSC 182 study website

This is the rewritten version of the original request, used as the spec for the site in this folder.

## Course

APSC 182, Matter and Energy I (UBC Okanagan, first-year engineering, 2026W1). Six modules:

1. Heat: thermal expansion and stress, heat capacity, calorimetry, phase change, conduction, convection, radiation
2. Gases: pressure and manometers, gas laws, mixtures and partial pressure, kinetic molecular theory, real gases
3. Thermodynamics: work, first law, internal energy, heat capacities, isochoric/isobaric/isothermal/adiabatic processes, cycles, engines and refrigerators, second law, entropy
4. Thermochemistry: stoichiometry, limiting reactant, enthalpy, calorimetry, Hess's law, enthalpies of formation
5. Kinetics and equilibrium: rate laws, integrated rate laws, half-life, Arrhenius, mechanisms, catalysts, K and Q, ICE tables, Le Chatelier, acids and bases, pH, buffers, titrations
6. Gibbs energy and electrochemistry: entropy of reaction, ΔG, ΔG and K, redox, voltaic cells, cell potential, Nernst equation, batteries

## Sources (the course folder)

Annotated lecture slides L2 to L22, Tutorials 1 to 6 (final answers), practice problem lists for Modules 1 to 6, the practice midterm and its answer key, the Midterm Q&A session and its handwritten solutions, Extra Practice and its handwritten solutions, the Final Q&A session, the Lecture 22 final-exam review questions, the course formula sheet, Appendices C, D and E (data tables), and Assignments 1 to 6.

## What to build

A static website (HTML, CSS and JavaScript, no build step) that works on GitHub Pages and when opened from disk.

1. **Units and topics.** One unit per module, split into topics in lecture order.
2. **Notes first.** Each topic opens with the in-class notes: definitions, key equations, sign conventions, worked-example summaries and common mistakes.
3. **Questions right after the notes,** ordered Easy, Medium, Hard, Max.
   - Use the exact wording of the course questions: tutorials, assignments, practice midterm, Midterm and Final Q&A sessions, Extra Practice, in-class examples, iClicker questions, Lecture 22 review.
   - Label every question with its source.
   - When a question depends on a figure or graph, show an image cropped from the original PDF, or a redrawn diagram that matches it exactly.
4. **Solutions behind a "Show solution" toggle.**
   - Use the instructor's solution when one exists: answer keys, handwritten solution scans, annotated lecture slides.
   - Otherwise write a full step-by-step solution and check it against the official final answer when there is one.
   - Point out typos in the source material.
5. **Full coverage.** Every syllabus topic gets questions. Where the course gives no practice for a topic, write new questions in the same style. Textbook problems are listed by number only.
6. **Mock final.** A generator that builds a randomized exam in the midterm's format: true/false and multiple choice, short answer and long answer, with marks.
   - Draws on all six modules, weighted toward Modules 4 to 6 because the midterm covered 1 to 3.
   - Has a timer, an answer key, and auto-marking for multiple choice.
7. **Harder problems.** Generated extra-hard word problems and multi-step problems that combine topics, plus rarely tested points and easily confused concepts. Everything must be solvable with course material and the formula sheet.
8. **Extras.** Formula sheet page, search, progress tracking (got it, missed, review later), dark mode, phone layout.

## Constraints

- Do not copy the textbook; refer to its problems by number.
- Do not publish the Canvas quiz exports or any personal data.
- Commit as the repository owner, with no AI co-author lines.

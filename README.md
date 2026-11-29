# HTML-4: Macro Mastery

**By:** Louie Gatica (jgatica)

**Live site:** https://bmis235-html-4.louiegatica07.workers.dev/

Path 2. Study tools for my Macroeconomics Exam 3 (chapters 11, 13 and 14). My problem statement is at the top of the home page, and "Did it work?" is at the bottom.

## Tools

- **Diagrams** (`diagrams.html`): AD-AS scenarios that move one step at a time with an explanation at each step. They include the Great Depression, the Great Recession, the Coronavirus recession and classical vs Keynesian. There is also a free-play graph and chapter 11 growth visuals (rule of 70, the growth calculation from the answer key, income and quality of life). Each one ends with check questions.
- **Practice quiz** (`quiz.html`): the 33 multiple-choice questions from my Exam 3 practice exam, plus short-answer questions turned into quiz questions. Rounds are 10 questions and can start with my weakest concepts.
- **Extra Practice** (`extra.html`): 64 more problems for every study-guide concept: variations on practice exam questions (new numbers, the opposite shock) and study-guide topics the exam skips. Pick by concept or chapter; scored in its own column on My mastery.
- **My mastery** (`progress.html`): a mastery % for every concept and chapter in the study guide, and an active-study timer that measures how long each session I actually stay engaged.

## Sources and accuracy

- Concepts and page numbers come from my Exam 3 study guide.
- Practice exam questions and answers come from the practice exam's answer key.
  - Q18 has two correct answers on the original (a and c), so option (c) was changed to 7%.
- Extra Practice questions say which practice exam question they're based on, or which study-guide pages to check them against.
- Questions marked "Extra" cover study-guide topics the practice exam skips. Each lists the textbook pages to check it against.

## Files

- `index.html`, `diagrams.html`, `quiz.html`, `progress.html`, `extra.html`: the pages
- `data.js`: study content (concepts, practice exam questions, scenarios, what-if shocks)
- `extra-data.js`: the Extra Practice questions
- `core.js`: saving progress, mastery %, the study timer, the question card
- `quiz.js` (runs both quiz pages), `diagrams.js`: page logic
- `site.css`: styles

Progress is saved in each visitor's own browser (localStorage).

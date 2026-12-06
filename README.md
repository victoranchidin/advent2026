# Advent-Spiele 2026

An Advent calendar with 24 doors and 9 levels: **1. to 8. Klasse** (about 6 to 15 years old) and **Erwachsene**. Pick the level with the 🎓 button. Each level keeps its own stars, so several people can play on one device.

Behind every door there are five tasks, each worth a star (120 per level):

- 🎮 **Spiel**: For the youngest, memory, mazes, join the dots and similar. From 2. Klasse on, logic games: Sudoku (4×4, 6×6, 9×9), Code knacken (Mastermind), Turm von Hanoi, Lichter aus, Bilderrätsel (Nonogramm), Schiebepuzzle, Minensuche, Wörter raten (German Wordle), Hölzchen-Duell (Nim) and Zahlenfolgen.
- 🃏 **Karten – Stich-Wette**: A trick-betting card game against 2–3 computer players, in the spirit of Pili Pili. Bet how many tricks you will win; the highest card takes the trick; every trick too many or too few costs a chili 🌶. Finish with the fewest chilies to earn the star. Higher levels use more cards, smarter opponents, the rule that bets may not add up to the number of cards, and missions (lowest card wins, blind betting).
- 📖 **Lesen / Deutsch**: From picture-and-word matching up to word types, tenses, das/dass, the four cases, idioms, loanwords, comma rules, passive voice, Konjunktiv I and II, rhetorical devices, fact vs. opinion and advanced vocabulary. There are 19 reading texts with questions.
- 🧠 **Verstehen**: A short text with yes/no or multiple-choice questions. It ranges from one sentence for the youngest ("Mia hat einen roten Ball.") to timetables, "alle oder einige", logic grids, if–then rules, syllogisms and knights-and-knaves puzzles. Texts are generated fresh each time, and every answer is computed and checked.
- 🧮 **Rechnen**: From counting to 20 up to numbers to 1’000’000, decimals, fractions, percentages, negative numbers, equations, Pythagoras, circles, probability and brain teasers.

**Languages:** Deutsch, English and Română (RO button). In Romanian, the whole interface, the Verstehen texts, the maths word problems and the brain teasers are in Romanian. The Lesen tasks stay German, because they practise German, but their instructions are in Romanian.

Doors open at midnight local time on their date. Progress is saved in the browser on that device only. The German content uses Swiss spelling (ss, not ß) and Swiss contexts (Franken, Velo, Samichlaus).

- **Short links** preselect language and level: `…/advent2026/<language>/<level>/`, where the language is `de`, `en` or `ro` and the level is `1` to `8` or `adult`. Examples: `/ro/adult/`, `/de/3/`, `/en/7/`. Either part can be left out (`/ro/`, `/adult/`). Other spellings such as `/adult/ro/`, `/RO/Erwachsene` or `/de/klasse-3` are redirected by `404.html`. The "For grown-ups" box shows the link for the current setting with a Copy button. After changing `index.html`, regenerate the folders with `python3 tools/make_links.py`.
- To try every door early, add `#preview` to the end of the address.
- Plain HTML, CSS and JavaScript with no build step: `index.html`, `style.css`, `js/*.js`.
- Published with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

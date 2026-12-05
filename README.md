# Context Court — 12 Nonsense Words, 1 Sentence of Evidence Each

[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/context-court-1533/rank.svg)
![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/context-court-1533/reward.svg)

A browser word game about evidence, not vocabulary. Each of the 12 cases shows one
sentence containing an invented nonsense word, highlighted in burgundy. Four meaning
cards offer possible definitions; only one is provable from the sentence alone. Pick
by clicking a card or pressing **1–4**. On the reveal, the evidence words in the
sentence light up in gold with a one-line explanation of why the context proves the
meaning.

- Correct verdict: 100 points plus a streak bonus (+20 per link in the streak)
- Wrong verdict: lose one of 3 lives; three wrong verdicts adjourn the court
- Hint (**H** or the button): highlights one evidence clue for −15 points
- **Enter** moves to the next case; the final verdict screen grades the run and
  recaps all 12 nonsense words with their meanings

No timer, no dictionary — every word was made up for this court, so only context
can testify.

## Run it

Serve the `game/` folder with any static HTTP server and open `index.html` in
desktop Chrome. No build step and no network requests: plain HTML, CSS, and
JavaScript split by job — `game/cases.js` (the 12 case files), `game/engine.js`
(rules and scoring), `game/ui.js` (rendering and input), `game/style.css` (the
courtroom dossier look).

`main.ts` copies `game/` and `screenshots/` to the output directory
(`MAKEFUN_OUTPUT_DIR` outside the grader) and writes `dossier.json` using the
vendored `vendor/makefun-game.ts`.

# CLAUDE.md: Austerlitz command map

An interactive reconstruction of the Battle of Austerlitz (2 December 1805): one self-contained HTML page (three.js r128 from cdnjs),
built from the source files here and published by GitHub Pages from `main`. The goal is a historically defensible, geographically
coherent, technically robust reconstruction, not merely an impressive-looking map.

This file holds the rules that bind and says where everything else is. It stays under 20,000 bytes (`npm test` checks). What was built,
measured and decided, stage by stage, is in `docs/HISTORY.md`, this file as it stood until 27 December 2026 (200 KB): search it for a
name, a check or a decision number; never read it whole and never import it here.

## Priorities, in order
1 historical integrity, 2 data integrity, 3 geographic integrity, 4 simulation integrity, 5 software correctness, 6 visual/UX quality,
7 performance, 8 polish. Never trade a higher one for a lower one without saying so explicitly.

## Where things are
| file or folder | what it is |
|---|---|
| `austerlitz-command-map.html` | the product, built by `build.py`, committed, never edited by hand |
| `geo.js` (guarded) | `GEOREF`: the only geographic and scale authority |
| `data.js` (guarded) | phases, order of battle and tracks, features, the sources note |
| `appearance.js` (guarded) | uniforms, colours, guns, buildings: claims with their sources, never drawn values |
| `analysis.js` (guarded) | analysis chapters, command knowledge, the two plans, acts, events, the guided tour |
| `narrative.js` (guarded) | each narrative statement's claim, its readings and its text's hash |
| `world.js` | the ground, water, roads, woods, buildings; its relief model, geography and viewshed are guarded |
| `app.js` | everything else: scene, light, troops, camera, clock, labels, panels; its model, `OVERLAYS` and seven data declarations are guarded |
| `symbols.js` | counters, names, icons and arm glyphs of the map layer |
| `tokens.js` | the one source of interface and symbology colours and type; nation colours stay in `NATION` |
| `shell.html`, `style.css` | the markup and the stylesheet (`style.css` holds a generated copy of the tokens) |
| `assets.js` (guarded), `fonts.css` | generated ground textures and embedded type (`tools/fonts/build-fonts.py`): never edited by hand |
| `build.py` | joins the sources into the product, and into `bundle.js` for the tests (not committed) |
| `index.html` | the public address's front door: it opens the product and holds nothing else |
| `*test.js`, `audit.js`, `redteam.js` | the nine regression suites, run by `tools/run-all.sh` |
| `tools/visual/` | the browser checks: `cases.js` (the fixed views), `thresholds.js` (the limits), `harness.js`, `contrast.js`, the live blocks; its `README.md` explains the harness, its counts and times are of an older date |
| `tools/stage2/`, `tools/step4/` | the chronology check and the height guard; the narrative statements and their inventory |
| `tools/post-audit/` | the December 2026 plan's checks: `blocks.js` runs one of its live blocks alone, `*-mutate.js` are negative controls, `device-read.js` reads the device runs |
| other `tools/` folders | each earlier stage's measuring scripts, not bundled |
| `archive/` | frozen reference builds; add one with a data task, never change or remove one |
| `docs/` | specifications, audits, plans, the registers of readings, evidence (see the end of this file) |
| `CHANGELOG.md` | what every change did, verified and left uncertain, newest first (1.8 MB: read its top entries, search the rest) |

The one-off migration tools in `tools/` (`geo-migrate.js`, `geo-anchor.js`, `patch-app.py`, `patch-history.py` and the others listed in
`docs/SUITE_RECOVERY.md`) are history: never run them again; their results are already in the data.

## Before changing anything
- Read the top entries of `CHANGELOG.md`, the part of the current plan or specification that your task touches, and the code you will
  touch. The current code is the source of truth, not old notes or earlier conversations.
- Do only the task given. Do not begin a new stage, redesign, or "improve" beyond it unless asked.
- For anything substantial: establish the current state, identify constraints and dependencies, propose the approach, implement
  conservatively, test, then report.
- Be critical and direct. If the task's premise is wrong, say so and explain why.

## Rules: history and data
- Never invent historical facts, coordinates, strengths, movements, timings, terrain, uniforms, flags, commanders or sources. Label
  claims as fact, disputed, derived, inference, uncertain, or design decision. Where sources disagree, keep the disagreement. Prefer
  primary and specialist sources.
- Visual plausibility never substitutes for evidence. Where evidence is uncertain, prefer a defensible representation and label the
  uncertainty.
- `geo.js`, `data.js`, `appearance.js`, `analysis.js`, `narrative.js` and every other declaration listed in `DATA` of
  `tools/visual/data-invariance.js` (the relief, geography and viewshed in `world.js`; the movement, strength, confidence and derived-reading
  models and `OVERLAYS` in `app.js`; `ASSETS`) change only when the task is explicitly about historical or geographic data.
- Beside that model and `OVERLAYS`, seven data declarations in `app.js` are under the same rule: `SUN_DAY`, `FEATURE_GT`, `TIMING_TEXT`,
  `CONF_TEXT`, `CONF_INTERP`, `POS_CLAIM`, `SRC_LABEL`.
- Each guarded name is declared once and written to nowhere but the fills that script names (`FILLS`). A write through another name, a
  mutating method (`push`, `Object.assign`) and `eval` are not seen by the check: never use them on guarded data. `test.js` fails on a
  new top-level declaration in the five data files that the guard does not list.
- `GEOREF` is the only scale authority; never add a second scale constant. Do not move individual geographic features in a way that
  breaks the transform.
- Keep data, simulation and presentation separate. Never fix a data problem by changing only the display.
- Do not overwrite an established project decision because another assumption seems plausible. If evidence contradicts it: state the
  contradiction and what would need to change; do not change it silently.

### What a data task must record
In `CHANGELOG.md`: the evidence cited, what was, what is, and why, for every changed declaration. And with it:
- each new reading in the register (`docs/step4-evidence/readings.md`) with its page and what it settles and does not;
- each changed statement's claim and text hash in `narrative.js`, then `node tools/step4/inventory.js`. "Fact" and "attributed" rest on
  a reading read on its page image; "disputed" keeps two sides from two sources; "uncertain" names its search; a statement with no
  claim stays "unchecked";
- a position graded A or B names its reading (`POS_BASIS` or `POS_AREA` in `app.js`, held to the registers by `test.js`); one that
  no reading places is C. An explicit hour carries its evidence, a grade and a basis; a derived arrival marches at the tactical rate;
- in `appearance.js`, every value a claim with source, locator, grade, label and quote; grade A only for a source dated 1804-1805 or a
  regulation shown in force;
- a retimed or reworded timed statement: its row in `tools/stage2/chronology.js` reviewed, then that script's `--rehash --write` and
  `--locate --write`;
- the new build frozen as `archive/<name>-<first 8 of its md5>.html`, and `check:data` in `package.json` moved to it.

A limit that the corrected data breaks is still a limit: ask before moving it.

## Rules: software and presentation
- Conservative software changes: no frameworks, no rewrites of working systems, keep the single self-contained HTML, keep three.js r128
  unless a change is agreed.
- Interface and symbology colours and type come only from `tokens.js`; then `python3 build.py --tokens`. The 3D colours stay in their
  named tables (`LAND_COL`, `WATER_COL`, `COVER_COL`, `KIT`, `LIGHT_RIG`, `SPRITE_COL`).
- Presentation code never reads the model height (`height()`, `hAt()`): draw on `displayHeight()` or `groundY()`, and classify any new
  call site in `tools/stage2/height-sites.js`.
- One name per thing: a visitor's words come from `LABELS`, the shortcuts from `KEYS`. Every text meets WCAG AA and 10.5 px, every
  control works by keyboard and touch, and reduced motion is respected.
- Every ordinary seek calls `setClock` with `camera:false` and keeps the eye. Only a derived movement arrow draws on, and a dashed line
  means a plan's route.
- Whatever names, marks or moves for an event asks `eventHidden` first: under a headquarters' reading the enemy's secrets stay hidden.
- Every page tool loads three.js through `tools/visual/three-route.js`; generated test modules through `tools/fresh.js`.

## Rules: tests and limits
- Never loosen or remove an assertion to make a suite pass. A warning is acknowledged only by its exact text, with its reason
  (`KNOWN_WARN`, `LANG_ALLOW`, `CONSOLE_ALLOW`).
- **No limit, ceiling, tolerance, recorded count or baseline moves without the owner's word**, in either direction, wherever it is
  written: `tools/visual/thresholds.js`, `cases.js`, `phonemap.js` and `boot-check.js`, the self-test in `app.js`, the suites. Measure
  first, show what was, what is and the cause, and ask; then write the reason and the date beside the number and in `CHANGELOG.md`. The
  number recorded is the one GitHub's pinned browser gives (`package.json`'s Playwright, today Chromium 141, on Ubuntu 24.04), never this
  machine's. Not limits but records of the build, moved with the change that needs it: `check:baseline`'s md5 and size, `check:data`'s
  reference in a data task, the self-test's list of names.
- `npm run check:remeasure` never edits a limit. A new check ships with a negative control: break the rule on a copy, show that it fails.
- A measurement belongs to the build it was taken on: never carry it forward to another.
- Never claim a result you did not run. If a check cannot run, say exactly what failed.
- Never run two browser checks at once, or a page probe beside `check:visual`: their timing limits assume a machine that is not shared.

## Checks
First time: `npm ci`, then `npx playwright install chromium` (skip it where a browser is already provided).

| command | what it proves | time (the browser checks: on GitHub) |
|---|---|---|
| `npm run build` | joins the sources into the product | seconds |
| `npm test` | the nine suites, the height guard, dead code, this file's size and `README.md`'s numbers; any error or unacknowledged warning fails | 6-7 min |
| `npm run check:data` | every guarded declaration identical to the reference build named in `package.json`; each name declared once | seconds |
| `npm run check:chronology` | every timed statement cited or allowed by name, no move early or late but the conflicts named in the script | seconds |
| `npm run check:baseline` | the build is exactly the last recorded one (md5 and size in `package.json`) | seconds |
| `npm run check:contrast` | all visible text meets WCAG AA and the 10.5 px floor in the embedded type; the start-up and lost-context cases | 15-25 min |
| `npm run check:selftest` | the in-app self-test by name against `tools/visual/selftest-manifest.json`, the live blocks, the motion block | 40-85 min |
| `npm run check:visual` | every fixed view of `tools/visual/cases.js` against its limits, with the live blocks and the self-test | 2½-4½ hours |
| `npm run check:report` | judges a finished `check:visual` report again without rendering | seconds |

- **Before a push:** build, `npm test`, `check:data`, `check:chronology`, `check:baseline` (after a change to the page, moved first to the new
  build: "Finishing a task"). For a change to the page also the live block or view it touches, alone:
  `node tools/post-audit/blocks.js --only <block>` (`nowtab`, `opencard`, `tabtour`, `trail`, `paperframe`, `smallwin`, `phonemap`, `eyes`, `winsize`), the
  older blocks' own runners (`tools/ux-step1/probe.js`, `tools/ux-step2/block.js`, `tools/ux-step3/continuity.js`,
  `tools/ux-step4/block.js`, `tools/ux-step5/block.js`), or
  `node tools/visual/harness.js austerlitz-command-map.html <outdir> --only <view>`.
- **On GitHub** (`.github/workflows/checks.yml`): every push to a pull request, and to `main`, runs the build, `npm test`, `check:data`,
  `check:chronology`, `check:contrast` and `check:selftest`, once for each commit. A branch without a pull request starts none, nor does one
  that conflicts with `main`: merge `main` in. Only the job named `checks` is required to merge: keep its name.
- **The full visual check** runs only on demand: GitHub's Actions page, "checks", "Run workflow", the branch, "visual" ticked (the
  other jobs run with it; its own ends at 350 minutes), or `npm run check:visual` here. Run it on the exact build of any pull request that
  changes the page. A page that is byte for byte `main`'s does not need it: say so in the pull request.

## Finishing a task
- Add the entry at the top of `CHANGELOG.md`: what changed and why, what was verified (numbers), what remains uncertain, and the new size
  and md5 of `austerlitz-command-map.html`. Keep historical uncertainty separate from implementation choices.
- Its status line gives the pull request's number and never says "draft", "for review" or "not merged": GitHub holds that. The same in every
  other file you write here.
- Commit `austerlitz-command-map.html` with the sources (GitHub fails if it differs from a fresh build). With a change to the build, before
  the checks: move `check:baseline` in `package.json` to the new md5 and size; for a new or renamed self-test check write the manifest from a
  run in which every check passed (`node tools/visual/check-report.js tools/visual/out-selftest --write-manifest`); then
  `node tools/readme-numbers.js`.
- Line endings are LF. Delete no evidence file. Merging is the owner's.
- Report the files changed, the checks run with their results, and anything not verified.

## Decisions easily undone by mistake
- The paper map is framed on the battle, not the whole sheet: every formation's ground over the whole day and the twelve villages, one area
  for every hour, read from the data. On the whole sheet the battle was a small tilted square in a wide margin; framed, it is 1.8 times
  larger at desktop sizes, 1.2 on a phone, and the wheel still reaches the whole sheet (decision D4; `docs/pr4-paper-frame/README.md`).
- three.js stays on the CDN with its integrity hash (133 (a)); the self-test ships in the page (283 (a)).
- The figures wear what a claim graded A or B settles, else a generic coat; an army is told apart by symbology, not by coat (96-110).
- The gait is a visual convention, a function of the battle clock, never of wall time (244 (a)).
- "Whose eyes?" keeps the enemy's decisions hidden at every hour, its objectives and next moves off the map and the cards (the full dossier
  gives them as the map's own account; the owner's word of 1 January 2027, 251 (a) reopened), and the names on the arrows of groups shown (312 (a)).

## Open now
The current plan's pull requests are done: 1 to 5 and a sixth from its "Later" list (#118, #119, #120, #122, #123, #127), the data tasks on
the position grades (#121), the history audit (#124, #125, #126, #128, #133) and the owner's books after it (#136, #137), the battle's evening (#139), the release audit and its corrections (#140, #141), the units' details (#130), the places and plans (#131) and the last
83 statements (#132) beside them, and its PR 0, which made this file. Decisions D1 to D4 are answered (`CHANGELOG.md`, the entry of #118), D5 too (this split). Nothing is begun after them: the owner
says what comes next. For the owner:
- **D6**, a licence: not chosen, none added. **D7**, embedding three.js or stripping the comments: not now, unless the owner says so.
- **Device runs**: the 24-bit depth is run and costs nothing measurable (`docs/pr2-clean-ground/device/README.md`). The iPhone, cool,
  and the desktop were run on 2 January 2027 (`docs/pr17-measure/README.md`). Still to run: a laptop without a separate graphics card
  (`docs/pr17-measure/PROTOCOL.md`); and everything since UI/UX step 3 looked at on a real screen and phone.
- **The screen-reader and device session**: prepared, not run (`docs/final-stage6-evidence/sr-session.md`).
- **The readings read by a person**: every reading in the registers was made by a machine reader (a person's check of a few is recorded
  complete without results, decision 189). Pages worth photographing are in `docs/history-audit-2026-12/QUESTIONS.md`.
- **Question 277**, which checks must pass before a merge (only `checks` does now): `docs/FINAL_AUDIT_POST_STAGE8.md`, its owner questions.
- **A layout for a 1024 x 768 window**: measured, not built (`docs/pr5-small-windows/README.md`, section 10).
- **The streams' second step**: the Goldbach and the Kobelnitz pond are drawn from the maps of 1825-26 (`docs/goldbach-2027-01/README.md`); the side
  brooks come next, the Littawa after them (`docs/streams-evidence/README.md`, section 12).
- **The plan's blind test**: no record of it. Of its two release audits one was held, on 30 December 2026 (`docs/release-audit-2026-12/`).

Not the owner's: two named conflicts of hours (`bag@6`, `guard_cav@6`); the 36 findings carried by `docs/CLOSING_REVERIFICATION.md`; the
"Later" list of the current plan (its rows on Kamensky, on "Whose eyes?" and on the evening are done).

## Where to look for the rest
- **The current plan**: `docs/audit-2026-12/ROADMAP.md`, its findings (MA-01 to MA-32) in `AUDIT.md` beside it. The plans before it
  are done: `docs/VISUAL_AUDIT.md`, `docs/ROADMAP.md`, `docs/ROADMAP_FINAL_AUDIT.md`, `docs/UX_ART_AUDIT.md`.
- **What each check holds the build to**, stage by stage, and every reference build: `docs/HISTORY.md`, "Checks".
- **What each part of the code does**: `docs/HISTORY.md`, "Layout".
- **Owner decisions by number**: 1-17 `docs/VISUAL_SPEC.md`; 18-110 `docs/STAGE2_SPEC.md` to `STAGE6_SPEC.md`; 111-124 `STAGE7_SPEC.md`;
  125-141 `docs/FINAL_AUDIT.md`; 142-175 `docs/ROADMAP.md`; 176-204 `docs/step4-evidence/questions.md`; 205-214
  `docs/step5-evidence/questions.md`; 215-238 `docs/STEP6_SPEC.md`; 239-269 `docs/STAGE8_SPEC.md`; 270-284 asked in
  `docs/FINAL_AUDIT_POST_STAGE8.md`; 276, 280, 281 and 305-316 `docs/final-stage6-evidence/questions.md`; 278, 283 and 317-324
  `docs/final-stage7-evidence/questions.md`; the answers to 270-304 `CHANGELOG.md`; D1-D7 the current plan; later ones by date in
  `CHANGELOG.md`.
- **The readings**: `docs/step4-evidence/readings.md` and `docs/step2-evidence/readings.md`; each position's basis,
  `docs/a-grades-evidence/`; the history audit, `docs/history-audit-2026-12/`.
- **Where each rule of the old file went**: `docs/pr0-records/rules.md`.

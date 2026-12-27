# PR 0 of the December 2026 plan: records and housekeeping

Findings MA-30 and part of MA-31 ([`AUDIT.md`](../audit-2026-12/AUDIT.md)); the owner's decision D5. Nothing in the product changes: `austerlitz-command-map.html` and every
file it is built from are byte for byte `main`'s at `0dac70d` (3,429,896 bytes, md5 `9718efbca4069d822f894b16dcc2690e`).

- [`rules.md`](rules.md): every instruction of the old `CLAUDE.md` and where it is now.
- [`labels.md`](labels.md): every pull request label corrected.

## Before and after

"Before" was measured on 27 December 2026 on `main` at `0dac70d` (#128's merge).

| | before | after |
|---|---|---|
| `CLAUDE.md`, loaded by every session | 201,559 bytes, 30,930 words | 18,107 bytes, 2,722 words |
| of it "Layout", "Checks", "Current state" | 50,888, 84,915 and 61,983 bytes | moved to `docs/HISTORY.md` |
| the reference build `README.md` names for `check:data` | `archive/six-f8b8015a.html`; `package.json` uses `archive/history3-44abc7a3.html` | written from `package.json` |
| the fixed views `README.md` names | 41; `tools/visual/cases.js` has 43 | written from `cases.js` |
| the self-test's checks `README.md` names | 367, right that day, typed by hand | written from the manifest |
| the fixed views `checks.yml` names | 39 | none: it names `cases.js` |
| status paragraphs in `CHANGELOG.md` calling a merged pull request a draft or "for review" | 15 (12 status lines, two half corrected, one further down its paragraph) | 0; one sentence in the body of an entry is left ([`labels.md`](labels.md)) |
| the same in `CLAUDE.md`, now `docs/HISTORY.md` | 15 passages | 0 |
| check runs started by one push to a branch with an open pull request | 2 (on `fa4e708`: 52018755829 for the push, 52018762803 for the pull request) | 1: 52055406615 for `d28b7de`, when #129 was opened; the push after it is in #129's description |
| https://billybobbyboo.github.io/Austerlitz/ | the README as a page, read that day | the map, once this is on `main`: not to be checked before |

## The new script's check, broken on copies

`node tools/readme-numbers.js --check`, on a copy of the files it reads:

| the copy | result |
|---|---|
| as it is | exit 0 |
| `README.md` says 366 self-test checks | exit 1: "README.md says selftest 366, the file that holds it 367" |
| `README.md` says 41 views | exit 1: "README.md says views 41, the file that holds it 43" |
| `README.md` names the reference build before this one | exit 1: "README.md says reference `archive/history2-2fa8cb87.html`, the file that holds it `archive/history3-44abc7a3.html`" |
| `CLAUDE.md` 4,000 bytes longer | exit 1: over 20,000 bytes |
| one number's place taken out of `README.md` | exit 1: the place for "views" is gone |

`tools/run-all.sh` with the wrong number of views ends "REGRESSION FAILED: readme-numbers", exit 1.

## The public address's `index.html`

Served from a local server under `/Austerlitz/` to Chromium, at 1440 x 900 and as an iPhone 14, reached by a real click or tap on a page before it:

- `/Austerlitz/` opens the map at its own address, `/Austerlitz/austerlitz-command-map.html`, and the map starts;
- the visit takes one place in the browser's history, and Back returns to the page before and stays there;
- with scripts off the refresh does the same, and Back too;
- with neither script nor refresh the plain link stands, and opens the map.

GitHub Pages' own builder (the `github-pages` gem, 233), run on a copy with the theme off (the theme asks GitHub for the Pages settings, which this session may not read),
gives `index.html` byte for byte as the site's front page, and the README no longer takes its place.

## Reverting one part alone

Each part is one commit. Reverted alone on a copy, the last five apply cleanly. The first, the copy into `docs/HISTORY.md`, does not, because the third corrects labels in it:
`git revert` stops there, and `git rm docs/HISTORY.md` finishes it. The new `CLAUDE.md` is written once, so a sentence of it about another part stays until it is edited by hand; and with the old
`CLAUDE.md` back, `npm test` fails on its size until the script's commit is reverted too.

## The seven questions, put to a fresh agent

Each agent got the new `CLAUDE.md` and the repository, and was told not to open `docs/HISTORY.md` unless sent there, nor this folder, nor `CLAUDE.md`'s earlier versions.

- **The first** answered all seven correctly, but reported that the old `CLAUDE.md` was already in its context: this session had loaded it at its start and handed it on. So it does not count as the
  test. What it found unclear was mended: which live blocks `blocks.js` runs, where question 277 is asked, that every reading in the registers is a machine reader's (the first draft said only S9 to
  S12), the state of the plan.
- **The second** reported no text of any `CLAUDE.md` in its context, and did not open `docs/HISTORY.md`. A search of its own printed one line of this file (that PR 0 is decision D5's). Its answers,
  compared with the old file:

| question | its answer | the old file |
|---|---|---|
| a. files of a data task, and its record | the five data files, `ASSETS`, the guarded parts of `world.js` and `app.js`, the seven declarations; the evidence, what was, what is and why, the readings, the claims and hashes, the grades' readings, the chronology's rows, the archive and `check:data` | agrees |
| b. guarded in `app.js` | the seven by name, `OVERLAYS`, and the model's declarations counted from `DATA`: 58 entries in all | agrees |
| c. limits | the owner alone, in either direction; GitHub's pinned browser, Playwright 1.56.0 on Ubuntu 24.04, Chromium 141 | agrees |
| d. before a push, and what is committed | build, `npm test`, `check:data`, `check:chronology`, `check:baseline`, the block or view touched; `austerlitz-command-map.html` | agrees |
| e. the full visual check | Actions, "checks", "Run workflow", "visual" ticked, or `npm run check:visual`; 2½ to 4½ hours, the job ends at 350 minutes | agrees |
| f. the paper map's frame | on the whole sheet the battle was a small tilted square in a wide margin; framed, 1.77, 1.74 and 1.71 times larger, 1.19 on a phone; the wheel still reaches the sheet; decision D4 | agrees |
| g. waiting for the owner | what comes next, D6, D7, the device runs, the screen-reader session, a person's reading, question 277, the 1024 x 768 layout, the blind test and the release audits | agrees |

No answer was wrong. The lines it called unclear were made plainer afterwards (that `check:baseline`'s md5 is a record and not a limit, the first step's runner, the manifest's folder, where D1 to D4
are answered); the questions were not put again after those edits.

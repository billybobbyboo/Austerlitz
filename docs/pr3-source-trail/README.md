# PR 3 of the December 2026 roadmap: the source trail

Evidence for the draft pull request. Presentation only: every guarded declaration is identical (`check:data`). The findings are in
[`docs/audit-2026-12/AUDIT.md`](../audit-2026-12/AUDIT.md) (MA-05, MA-08, MA-17), the plan in its [`ROADMAP.md`](../audit-2026-12/ROADMAP.md).

- [`positions.md`](positions.md): what each of the 180 plotted positions rests on, the rule, and **the list for the owner to judge**.
- [`links.md`](links.md): every generated link tried once.
- [`captures/`](captures): matched, before and after. [`records/`](records): the walks' measures.

**Where every number here comes from:** headless Chromium 159 with **software WebGL** (SwiftShader), Linux, 4 cores; not the pinned Chromium 141. A phone is
Chromium's emulation. GitHub's run, on the pinned browser, is the official one.

| | Before (PR 2, #119) | This build |
|---|---|---|
| `austerlitz-command-map.html` | 3,171,941 bytes, md5 `924b8a6512426d8645ea4dfbed101ce1` | 3,229,100 bytes, md5 `268c5918543c44f6945a57c2a9450671` |

## 1. The walk

The walk was made on this build, `268c5918`. Saint-Hilaire selected on the map at 08:45, played to 09:30, paused; the full dossier; the day-track found; an anchor pressed; back to 09:30; the sources opened and closed. By
real clicks, taps and keys (`tools/post-audit/trail-walk.js`, any build).

**Where I got lost on the base build, and now.** This list was the test.

| Place I got lost | Before | Now |
|---|---|---|
| 1. Finding the day-track in the full dossier | 4,681 px down, 7.9 panel screens; nothing says it is there | 233 px down, its end at 495 of the first 594 px |
| 2. Knowing where I am in the dossier | 6,217 px with no index | an index of four parts, in view the whole way |
| 3. Reading it | 30 of 38 columns of text under 200 px, the narrowest 118 | none under 200, the narrowest 239 |
| 4. Pressing the anchor I meant | seven anchors about 15 px, two pairs overlapping | 26 px at least, none overlapping |
| 5. Getting back to 09:30 | no way: the clock stays at 11:15 | "Back to 09:30": the clock, the camera and the selection as they were |
| 6. Why he stands where he stands | the grade, no source and no word that none is named | one of two sentences at the position and at each of the day's ten |
| 7. From a cited work to its page | no link in the sources sheet, 41,648 px long | the work's name is the link; Saint-Hilaire's own come first |

Coming back from the sources already kept the clock, the camera, the selection and the focus. It still does.

**From the formation to a linked source: three presses.** "Full dossier"; "How this is sourced"; the page. Esc goes back.

On a phone (390 x 844): the day-track 2,834 px down before, 189 now; 14 columns under 200 px before, none now; anchors 20.1 px before, 34.5 now; "Back to 09:30" the same.

**The dossier is not shorter everywhere.** On the desktop 6,217 px became 5,710. On the phone 4,105 became 4,840: the ten positions with their basis were added, and
values stand under their labels there too. The sources sheet grew from 41,648 to 44,135 px (each page of a reading is a link).

![The full dossier at 1280 x 720, before and after](captures/dossier-1280.jpg)

![The full dossier at 390 x 844, before and after](captures/dossier-phone.jpg)

![The sources sheet opened from it, at 1280 x 720, before and after](captures/sources-1280.jpg)

![The sources sheet on the phone, before and after](captures/sources-phone.jpg)

![An anchor pressed, the way back pressed, what the present position rests on, and the day's list with one reading named](captures/way-back-and-basis.jpg)

## 2. The order

The name and "How this is sourced"; the day-track, once; the index; then Now, Its day, Strength and dress, Sources. Each section is the one it was, with its heading, its tag, its rows
and its statements. Two sections are new: "Where it is plotted, and on what", and in Sources "The works its statements rest on". The index holds to the panel's foot
until it is reached and to its top once passed. "How this is sourced" stays above the day-track, in view as the dossier opens.

## 3. The day-track's anchors: how overlaps were settled

A target is 24 units of the inset, 26 CSS px in the 300 px panel. Where two would overlap, both targets move aside by as little as parts them, at most 10 units from the mark.
Every target still covers its own mark's centre. **The marks stay where the data puts them.** Over the 32 formations: 167 marks (positions at one spot share a mark, as before), the
smallest target 26 px on the desktop and 34.5 on the phone, no two overlapping. The inset is drawn 16 units larger each way to hold the targets, its scale the same.

"Back to 09:30" is in the bar that stays in view. A second anchor pressed after the first keeps 09:30. Another selection forgets it. It is not offered when the anchor is at the minute
you are already on.

## 4. The links

`tools/reading_links.py` reads the three registers and `build.py` writes the table at one marker in `app.js`. No address is typed; `test.js` fails on one. The build repeats byte
for byte.

- **258 readings cited, 256 linked**, by 407 links to 264 pages.
- **No link: 2**, both Duffy 1977 (`duffy1977.p179-185.oob`, `duffy1977.p184-185.guard-oob`), read on photographs of a lending copy. No address is recorded.
- **Two citations name a work without a reading** (`by` without `rd` in `narrative.js`, guarded): Schönhals pp. 159-163 on Pratzen, Stutterheim pp. 60-66 in the fourth phase. They have no link.
- For 17 readings the register gives the image's number, not a full address; the address follows the form the step 2 register states. I opened the first image of each of
  the 14 that are scans: each is the page cited. For `marbot.p262-263.ice` the register names the image of p. 263 alone, so p. 262 has no link.
- **Tried once over the network: 263 of 264 open.** `www.turistika.cz` (one page, the Augezd chapel) answers automated requests with a browser challenge: not checked, not worked around.

A link opens in a new tab with `rel="noopener noreferrer"`. Its name says the work, the page, the image and that it opens in a new tab; no two addresses in one view share a name. With
the sites refused the dossier is whole.

## 5. The positions

**14 name a reading, 166 say that no source is named.** The rule, the 14 and what stays open are in [`positions.md`](positions.md); four of the 14 on the owner's word of 23 December 2026.
**Since then** the data task on the A grades has settled the 36 below: [`docs/a-grades-evidence/`](../a-grades-evidence/README.md). What follows is this pull request's own state.

**36 of the 166 are graded A**, whose guarded text says "Position documented in the sources." Beside it the dossier now says that no reading settles the place yet and the grade is still to be
checked. Checking them is a data task of its own.

Under "Whose eyes?" a formation that the reading does not know shows only that reading's sentence: no list, no basis, no day. Checked for all 32 formations at every reading, every 90 minutes.

## 6. The checks

The results with their times, here and on GitHub, are in the pull request. Every guarded declaration is identical (143 of 143); no limit or baseline moved.

## 7. The new assertions, each broken on purpose

`tools/post-audit/trail-mutate.js`: copies of the build or the sources with one thing broken; each must fail with the message named.

| Guard | Where | Broken by |
|---|---|---|
| The day-track in the first screen, once; the head's button in view | live block `trail`, all 40 dossiers | the day-track under the parts; drawn twice; the button taken away |
| No text column under 200 px | `trail` | a value beside its label |
| Anchors at least 24 x 24, none overlapping | `trail`; the self-test's own | anchors 14 px; overlaps not parted |
| The way back | `trail`, by pointer and by key | takes the phase's view; the nearest minute; forgets the selection; a second anchor becomes the way back |
| Each link's address in a register | `test.js`, reading the registers on its own | an address typed in; one letter changed; a link dropped |
| Links safe and told apart | `trail` | no `rel`; two pages under one name |
| Every position one of two sentences | `trail`, `runtime-test.js` | a sentence taken out; a position left out; a basis given on the march |
| Nothing given away under "Whose eyes?" | `trail`, `runtime-test.js` | the list, and the present position's line, shown under a reading |
| An A with no reading is said to be checked, and nothing else is | `runtime-test.js`, every anchor and march | the line left out; said of a B |
| The sources sheet with links in it: every stop in reach, the round closed at both ends, the close in view, opened at its head | the self-test's check of the sheet | six ways, `tools/post-audit/trail-sheet.js` |

35 breaks, 35 caught. `test.js`'s seven also cover a reading named for a position its register does not settle.

## 8. Taking one part out

Each was tried in a copy: reverted, rebuilt, every dossier opened in a browser. The page worked each time, and the checks failed only on the part taken out. The built page always conflicts, being one
file, so revert with `-X ours` and rebuild:

| Part | Command, then `npm run build` |
|---|---|
| Values under their labels | `git revert -n -X ours 70fba3b` |
| The anchors and the way back | `git revert -n -X ours ed81fc1` |
| The links | `git revert -n -X ours 025941e`, then `git rm tools/reading_links.py` |
| The positions | `git revert -n -X ours 3212301 417ca68 9cc09c9`, then `git rm docs/pr3-source-trail/positions.md` |
| The order of the dossier | **not alone**: `git revert -n -X ours 3212301 417ca68 9cc09c9 025941e ed81fc1 8c9f7e9` |

The order is the frame the others are set in: the way back stands in its index and the works and the positions in its sections. Reverted by itself it draws the day-track twice. Values under their
labels can stay without it. After any of these the tests that hold the part must go with it, and `check:baseline`'s hash moves.

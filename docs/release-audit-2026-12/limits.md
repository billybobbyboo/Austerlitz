# The release audit: the auditor's report on the limits and the tests

By a machine reader that had written none of the changes, comparing `92e05b8` (22 December 2026) with `main` at `2f4c66f`, 30 December 2026. Its report, word for word but for one sentence on where it had read of the 12 px. What was then done with it is in [README.md](README.md). Its question A is question 6 of the brief (`docs/audit-2026-12/NEXT-PROMPTS.txt`, prompt 7).

**A. Is there any moved number without the owner's word?**
No limit, floor, ceiling, tolerance or baseline in `thresholds.js`, `phonemap.js` or the self-test moved without a quoted word. By CLAUDE.md's strict rule, though, yes: eight other values in the suites moved with nothing quoted for them (the "NONE FOUND" rows).

I compared constants by script, first to last and commit by commit. `check-report.js`, `boot-check.js`, `contrast.js`, `motion.js`, `audit.js` and `terrain-test.js` are unchanged. In `MOTION.VIS` each entry is [drawn at least, in view exactly, longest hidden ms].

| what | was | is | effect | PR | owner's words |
|---|---|---|---|---|---|
| JUMPS; LOD | 251; 130 | 256; 183 | looser | #122 | "I agree" |
| paper-pan | [1274,1274,0] | [1108,1243,667] | looser | #122, #139 | "I agree"; "Go for it" |
| paper-zoom, +point | [852,1232,667] | [815,1451,667] | looser | #122, #133, #137, #139 | "I agree"; "Yep change them"; "Yes"; "Go for it" |
| paper-zoom+sel, floor | 821 | 809 | looser | #122 | "I agree" |
| paper-glide | [551,822,667] | [637,820,667] | tighter (floor 645, 638, 637; in view out and back) | same, and #135 | same; "Yes" |
| low-orbit | [649,859,667] | [700,888,667] | tighter | #121 | "Yes" |
| low-zoom | [441,590,667] | [438,578,667] | looser | #121 | "Yes" |
| hybrid-orbit, +point, hidden | 1833 | 2200 | looser | #126 | "Change whatever it is you need to." |
| hybrid-zoom, +point; land-play, floors | 1242; 2918 | 1241; 2904 | looser | #126 | same |
| paper-play+al, floor | 1171 | 1160 (1166 first, wrong browser) | looser | #127 | "Go for it" |
| low-pan, floor | 806 | 795 | looser | #128 | "Yes." |
| phone-390-dossier; phone-402x714 | 5; 6 | 4; 5 | looser | #128 | "Yes" |
| phone-390-first | 13 | 12 | looser | #139 | "Yes lower the limit" |
| COVER_AT 390x844 paper 09:00 | 0.25 (set in #123) | 0.2561 | looser | #128, #137 | "Yes."; "Yes" |
| COVER_AT 844x390 | 0.25 | 0.25 (0.2527 in #133) | out and back | #133, #137 | "Yep change them"; "Yes" |
| small-800x450, small-1024x600 drops (new) | 15; 10 | 17; 11 | looser | #123, #126 | "Yes"; "You may. Go for it."; "Change whatever…" |
| their shares (new) | 0.630; 0.532 | 0.629; 0.531 | looser | #123 | "Yes" |
| self-test H_CASES, hooves in motion | 1 | 4 | looser | #121 | "Yep go for it" |
| CI self-test time limit | 90 min | 120 min | looser | #127 | "the owner's word", no quote |
| FRAMED: whole ground, now the battle | | | looser by design | #122 | D4, "as recommended" |
| Phone event share; tools behind the Menu | | | changed question | #123 | "Go with your recommendations for all." |
| CONFLICTS; UNSETTLED | 4; 1 | 2; 0 | tighter | #128 | "…for all three" |
| MOVEMIN_DERIVED | 1 | 0 | tighter | #132 | "go with your recommendations for both" |
| Wait in `ux2.js:173`, `ux3.js:74` | 15 s | 120 s | looser (`ux3.js` now fails instead of going on) | #118 | NONE FOUND; only inside the roadmap's PR 1 scope |
| NEAR_CEILING `prz@2` (`chronology.js:495`) | absent | listed | looser | #121 | NONE FOUND |
| Plotted positions (`runtime-test.js:1283`, `trail.js:33`) | 180 | 178 (179, 177 between) | neutral | #120, #121, #139 | NONE FOUND |
| KNOWN_WARN march means | 1.12 / 1.47 | 1.39 / 1.66 (seven moves) | neutral | #121 to #139 | NONE FOUND |
| MELEE Saint-Hilaire x Kamensky (`sim-test.js:172`) | to 11:15 | to 12:55 | looser | #136 | NONE FOUND |
| Headquarters pins (`sim-test.js:151`) | 11:40, 11:59 | 11:17, 11:19 | neutral | #132 | NONE FOUND |
| CAP_DERIVED_ABSENT second clock | 14:20 | 16:40 | neutral, both directions held | #121 | NONE FOUND |
| ALLOW_TIMED entries | 44 | 52 | looser | several | NONE FOUND |

- **The "NONE FOUND" rows:** each follows a data or roadmap change the owner approved, and I found all but one item in CHANGELOG.md. The exception is MELEE's third reference, not named there. I call these a gap in the asking, not concealment. The fix is one owner's yes covering them, or a CLAUDE.md line naming them as records of the data.
- **Kollowrat:** `test.js:610` cites "the owner's word" for FZM to FML. CHANGELOG #125 says those answers came as placeholders with "Go with your own ideas/recommendations".
- **The margin:** `css-test.js:1420` pins 13 px, where 12 was put to the owner. CHANGELOG explains the 13, but I found no record that the owner was told.
- **Records the rules allow to follow the build:** md5/size, `check:data`'s reference, the self-test list (360 to 367).

**B. Weakened assertions, worst first**
I found no assertion removed or loosened just to make a suite pass. These are thin spots.

1. **Paper map margin** (`css-test.js:1420`, `runtime-test.js`): held in Node only by matching source text.
   - Proved: `PLATE.PAD=0` set after the table, the phone margin ignored in MAPCAM, and a triple margin all pass `css-test` and the frame dry run. Zero margin in MAPCAM is caught.
   - By reading only: the self-test catches a wrong desktop margin in MAPCAM. Nothing asserts the phone's 32 px directly.
2. **Stale negative controls** (`small-mutate.js:12, 46, 73, 85`): four cases break code that #127 rewrote.
   - Proved: `--set css` ends "1 of 12 WRONG"; the runtime and phone cases no longer find their text.
   - CHANGELOG #138 admits only the phone set.
3. **Phone counters, dry run in `runtime-test.js`**: checks no extra names, not missing ones. Proved: naming only an event's first formation passes. `phonemap` checks both (read).
4. **MELEE window**: Proved: needed until 12:50, given until 12:55, so five minutes' slack.
5. **"Whose eyes?" focus test** (`eyes.js:116`): no longer tests a label lost by the clock. Proved harmless today: no minute of the day loses one under either reading.
6. **Headquarters pins**: cover 4 minutes, not 44. A general rule still covers every waiting sample.

**Sound, proved by breaking them:**
- **Bagration in `geo-test`:** the old places at 12:45 and nightfall fail. So do 200 m off the road at phases 6 and 8, and a place west of the town.
- **Headline table:** an event dropped, or two swapped, fails.
- **Position count:** one place removed fails.
- **KNOWN_WARN:** the old text fails, and so does a 0.01 km/h change.
- **Plateau figure:** a bias of 150 men fails, despite the rounding to 500.
- **`prz@2`:** without its entry the check fails (89% of its ceiling).
- **COVER_AT:** 0.2562 fails, and 0.2501 fails elsewhere.

**Not checked**
- No browser check was run; statements about browser blocks come from reading.
- `test.js` was read, not mutated. `runtime-test.js` was run whole only on the unbroken build, where it passes.
- The owner's quotes are the repository's own. I could match only two against messages I hold ("Go for it", "Yes lower the limit"). I did not read pull request comments.
- Older `mutate` tools were not tested for staleness.

**Confidence**
- High: the moved numbers and everything marked proved.
- Good: "NONE FOUND" (I searched the code and the CHANGELOG entries, not every document).
- Moderate: the 12 px point.

The repository is untouched, still at 2f4c66f.

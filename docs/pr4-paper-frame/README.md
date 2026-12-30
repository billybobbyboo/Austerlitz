# PR 4 of the December 2026 roadmap: the paper map, framed on the battle

Evidence for the draft pull request. Presentation only: every guarded declaration is identical (`check:data`). The findings are MA-16 and MA-32 in
[`docs/audit-2026-12/AUDIT.md`](../audit-2026-12/AUDIT.md), the plan PR 4 in its [`ROADMAP.md`](../audit-2026-12/ROADMAP.md); decision D4 (decisions 25 and 238 reopened) is the owner's.

[`captures/`](captures): matched, before on the left, after on the right. [`records/`](records): the measures.

**Where every number here comes from:** headless Chromium 159 with **software WebGL** (SwiftShader), Linux, 4 cores; not the pinned Chromium 141. A phone is
Chromium's emulation. GitHub's run, on the pinned browser, is the official one. "Before" is #121's build, which is `main`'s since #121 was merged (`0c7c3e6`).

| | Before (#121 at `8656288`) | This build |
|---|---|---|
| `austerlitz-command-map.html` | 3,270,618 bytes, md5 `eb86ae649ad3615cc2819ddea0f383b1` | 3,303,241 bytes, md5 `386ffcb8b33233951f0ea9edf7123b6e` |

## 1. The map as entered

Entered by real clicks (Layers, Paper map), the clock set by the time rail's own keys (`tools/post-audit/paper-frame.js`, any build).

| Window | True px a kilometre, before | after | Times | North, after | Counters drawn | Counters beyond the frame | Screen outside the neatline that shows anything but the surround |
|---|---|---|---|---|---|---|---|
| 1600 x 900 | 28.5 | 50.6 | **1.77** | 0.000 degrees | 14 | 0 | 0.00% |
| 1366 x 768 | 23.5 | 40.9 | **1.74** | 0.000 degrees | 14 | 0 | 0.00% |
| 1280 x 720 | 21.6 | 37.0 | **1.71** | 0.000 degrees | 14 | 0 | 0.00% |
| 390 x 844, a phone | 13.05 | 15.50 | **1.19** | 0.000 degrees | 11 | 4 before, 6 now: beyond the free rectangle, no neatline there | not asked there |

| Window | Hour | Villages of 12, before | after | Lettered after | Heights, Goldbach before | after | Named twice before | after |
|---|---|---|---|---|---|---|---|---|
| 1600 x 900 | 08:45 | 5 | 9 | Sokolnitz, Augezd, Kobelnitz, Puntowitz, Austerlitz, Pratzen village, Krzenowitz, Holubitz, Krug | no, no | yes, yes | none | none |
| 1600 x 900 | 09:30 | 8 | 9 | Sokolnitz, Telnitz, Augezd, Kobelnitz, Puntowitz, Austerlitz, Krzenowitz, Holubitz, Krug | no, no | yes, yes | none | none |
| 1600 x 900 | 13:00 | 6 | 8 | Sokolnitz, Telnitz, Augezd, Kobelnitz, Puntowitz, Austerlitz, Krzenowitz, Krug | no, no | yes, yes | Sokolnitz: base + o:Sokolnitz | none |
| 1600 x 900 | 16:00 | 5 | 10 | Telnitz, Augezd, Blasowitz, Kobelnitz, Puntowitz, Pratzen village, Krzenowitz, Holubitz, Krug, Girzikowitz | no, no | yes, yes | none | none |
| 1600 x 900 | **average** | **6.00** | **9.00** | | | | | |
| 1366 x 768 | 08:45 | 3 | 6 | Sokolnitz, Augezd, Puntowitz, Austerlitz, Krzenowitz, Girzikowitz | no, no | yes, yes | none | none |
| 1366 x 768 | 09:30 | 5 | 10 | Sokolnitz, Telnitz, Augezd, Blasowitz, Puntowitz, Austerlitz, Krzenowitz, Holubitz, Krug, Girzikowitz | no, no | yes, yes | none | none |
| 1366 x 768 | 13:00 | 3 | 8 | Sokolnitz, Telnitz, Augezd, Blasowitz, Austerlitz, Krzenowitz, Holubitz, Girzikowitz | no, no | yes, yes | none | none |
| 1366 x 768 | 16:00 | 2 | 10 | Sokolnitz, Telnitz, Augezd, Blasowitz, Puntowitz, Austerlitz, Pratzen village, Krzenowitz, Krug, Girzikowitz | no, no | yes, yes | none | none |
| 1366 x 768 | **average** | **3.25** | **8.50** | | | | | |
| 1280 x 720 | 08:45 | 3 | 5 | Telnitz, Puntowitz, Austerlitz, Krzenowitz, Krug | no, no | yes, yes | none | none |
| 1280 x 720 | 09:30 | 7 | 9 | Sokolnitz, Telnitz, Blasowitz, Puntowitz, Austerlitz, Krzenowitz, Holubitz, Krug, Girzikowitz | no, no | yes, yes | none | none |
| 1280 x 720 | 13:00 | 3 | 7 | Sokolnitz, Telnitz, Augezd, Kobelnitz, Austerlitz, Krzenowitz, Girzikowitz | no, no | yes, yes | none | none |
| 1280 x 720 | 16:00 | 0 | 9 | Sokolnitz, Telnitz, Blasowitz, Kobelnitz, Puntowitz, Krzenowitz, Holubitz, Krug, Girzikowitz | no, no | yes, yes | none | none |
| 1280 x 720 | **average** | **3.25** | **7.50** | | | | | |

At none of these hours and sizes is a village fewer than before. "Drawn outside the neatline" is read from the picture, not from the boxes. It was nought before too: the sheet spilled past its frame only in the audit's rough prototype.

**Every hour of the day**, villages of 12 lettered. This table is a quicker measure: the clock is set in the page and the map framed afresh. At the four hours above it agrees with the clicks.

| Window | |04|05|06|07|08|08:45|09|09:30|10|11|12|13|14|15|16|17|18|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1600 x 900 | before |9|6|5|2|4|5|6|8|8|8|6|6|7|4|5|5|5|
| 1600 x 900 | after |11|12|12|10|11|9|9|9|10|11|9|8|11|10|10|12|12|
| 1366 x 768 | before |6|8|8|3|7|3|6|5|6|4|6|3|8|4|2|2|2|
| 1366 x 768 | after |11|10|10|8|10|6|9|10|8|10|6|8|6|6|10|9|9|
| 1280 x 720 | before |7|8|9|2|4|3|5|7|3|6|6|3|7|4|0|5|5|
| 1280 x 720 | after |11|9|9|9|8|5|8|9|5|8|5|7|7|8|9|10|10|

Both names, the Pratzen Heights and the Goldbach, stand at every one of these hours at all three sizes. **Two hours have one or two villages fewer than before**, neither among the four asked for:
14:00 at 1366 x 768 (6, was 8) and 12:00 at 1280 x 720 (5, was 6). The counters come first, and at these hours they stand on the villages' ground.

## 2. What is framed

- **One fixed area, the same at every hour**: every formation's position at every minute it is on the field, over the whole day, and the twelve villages. It is read from the data (`plateBattle` in `app.js`); no number is typed. The narrower fallback, 07:30 to 15:30, was not needed.
- **22 px are kept free on each side, not 40.** The owner's quick measure was made on an earlier #121. Its later commits place the Allied left's evening further south, so the day's ground is taller. With 40 px the battle would now be drawn 1.67, 1.62 and 1.58 times larger, and fewer names found room.
- 22 was chosen by trying 20 to 28 px at 17 moments and three sizes. At 20, 24 and 26 px the heights' name was missing at one moment and size, 08:45 at 1280 x 720, and never at a full hour. **So the margin is tuned to today's data**: if positions move, the live block says so.
- **Tuned again on 30 December 2026** (#139, the owner's word): 13 px, 9 where the free rectangle is under 640 px tall, 32 on a phone. The battle's evening widened the day's ground from 18.06 x 12.40 to 18.91 x 12.78 km, and the live block said so. 5 to 22 px were tried at 17 moments and up to six sizes, and in the paper map's motions; the figures are in `CHANGELOG.md`.
- **On a phone, 40 px**: at 24 the paper case dropped 17 labels (its limit is 17), at 40 it drops 15 (16 before).
- A panel that opens moves nothing; the wheel still reaches the whole sheet; the Overview's button returns to the new frame. All three are held by checks.
- **The cartouche** stands inside the frame's top left corner, where no formation and no named place stands all day. Its words and its look are unchanged.
- **The heights' name** stands inside the plateau's outline. Where the counters leave no room for it on one line there, it takes two lines, or stands with an edge on the outline. The words are the map's own.
- **A name moves clear of a leader line where it can.** The counters are laid first, then the names, then the labels, whose lines can run through a name. A name so struck now moves to a clear place if there is one; no label moves for it. On a phone a name that finds no clear place is not drawn.

  | Names with a line through them, over the 17 moments | 1600 x 900 | 1366 x 768 | 1280 x 720 |
  |---|---|---|---|
  | Before | 40 of 99 (40%) | 50 of 83 (60%) | 49 of 84 (58%) |
  | This build | 10 of 210 (5%) | 19 of 180 (11%) | 42 of 171 (25%) |

  At 1280 x 720 a line still crosses the heights' name at 5 of the 17 and the stream's at 7: there is no free place left for them there.
- **Room freed beside the map is taken.** The map is entered with the Layers panel open. At 1600 x 900 the strip it covered added width but no scale, and the frame stayed narrow when it closed. Now it widens; a panel that opens still moves nothing.

## 3. Sokolnitz twice at 13:00

The base lettering writes the village. The seventh phase's objective, also called "Sokolnitz", wrote it again: only a place's own label was withheld where the base name stood, not an objective's. Now any label that is only a village's name is withheld while the base name stands, for every village.
A label that says more ("Kobelnitz — never reached") is kept, and the base name stands down for it.

## 4. The motion block's paper runs

**The owner agreed to the new numbers on 24 December 2026** ("I agree", asked with each number named). They are recorded in `tools/visual/thresholds.js` (`f6678b5`): the lines under "Now" below that do not say "holds", and two ceilings, jumps 251 to 256 and counters changing level 130 to 183. The glide's line is a floor raised.

GitHub's figures, on the pinned Chromium 141, the official ones. Before: #121's self-test (run 51512936601, on `409f1e7`'s page). After: this branch's (run 51519460948, on `fba6ddf`; two earlier runs on `9fa9c99` give the same but for one formation-frame of the glide, 645 or 646).

| Run | Jumps | Pops | Counters changing level | Flickers | Formation-frames drawn, of those in view | Longest a formation is hidden by the layout | Its line in `MOTION.VIS` was | Now |
|---|---|---|---|---|---|---|---|---|
| pan | 0 → 4 | 3 → 29 | 0 → 0 | 0 → 0 | 1,274 of 1,274 (100%) → 1,108 of 1,241 (89%) | 0 → 667 ms | [1274, 1274, 0] | [1108, 1241, 667] |
| zoom | 9 → 17 | 90 → 81 | 0 → 75 | 2 → 2 | 852 of 1,232 (69%) → 815 of 1,436 (57%) | 667 → 633 ms | [852, 1232, 667] | [815, 1436, 667] |
| glide | 7 → 14 | 42 → 37 | 27 → 27 | 0 → 1 | 551 of 822 (67%) → 645 of 820 (79%) | 667 → 500 ms | [551, 822, 667] | [645, 820, 667] |
| Play | 4 → 3 | 27 → 22 | 2 → 2 | 1 → 2 | 1,533 of 1,694 (90%) → 1,624 of 1,694 (96%) | 667 → 667 ms | [1533, 1694, 667] | holds |
| zoom, the pointer over it (also by real input) | 9 → 17 | 90 → 81 | 0 → 75 | 2 → 2 | 852 of 1,232 (69%) → 815 of 1,436 (57%) | 667 → 633 ms | [852, 1232, 667] | [815, 1436, 667] |
| zoom, a division selected | 24 → 22 | 91 → 75 | 0 → 75 | 1 → 2 | 821 of 1,232 (67%) → 809 of 1,436 (56%) | 667 → 633 ms | [821, 1232, 667] | [809, 1436, 667] |
| Play, the Allied reading | 4 → 3 | 29 → 23 | 2 → 2 | 1 → 1 | 1,182 of 1,331 (89%) → 1,208 of 1,331 (91%) | 667 → 667 ms | [1171, 1331, 667] | holds |
| **all 16 counted runs** | 238 → **256** (ceiling 251, now 256) | 947 → 954 (1,049) | 108 → **183** (130, now 183) | 7 → 9 (12) | | | | |

Both were run before #121 moved Kamensky's brigade 160 m (`8656288`, from 11:15). The paper runs start at 09:30 and never reach that hour. Here every figure below is the same on both pages before and after that merge, and GitHub's run on the last commit checks them again.

Here, on Chromium 159, each run on both builds (`tools/ux-step5/motion-paper.js`; the causes, formation by formation, in [`records/motion-cause.txt`](records/motion-cause.txt)):

| Run | Jumps | Pops | Counters changing level | Flickers | Formation-frames drawn, of those in view | Longest a formation is hidden by the layout |
|---|---|---|---|---|---|---|
| pan | 0 → 4 | 5 → 29 | 0 → 0 | 0 → 0 | 1,260 of 1,274 (99%) → 1,108 of 1,241 (89%) | 467 → 667 ms |
| zoom | 10 → 17 | 95 → 81 | 0 → 75 | 4 → 2 | 815 of 1,238 (66%) → 815 of 1,436 (57%) | 667 → 633 ms |
| glide | 9 → 14 | 39 → 37 | 27 → 27 | 1 → 1 | 564 of 823 (69%) → 645 of 822 (78%) | 633 → 500 ms |
| Play | 5 → 3 | 27 → 26 | 2 → 2 | 1 → 2 | 1,533 of 1,694 (90%) → 1,598 of 1,694 (94%) | 667 → 667 ms |
| zoom, the pointer over it | 28 → 17 | 92 → 81 | 0 → 75 | 3 → 2 | 809 of 1,238 (65%) → 815 of 1,436 (57%) | 667 → 633 ms |
| zoom, by real input | 28 → 17 | 92 → 81 | 0 → 75 | 3 → 2 | 809 of 1,238 (65%) → 815 of 1,436 (57%) | 667 → 633 ms |
| zoom, a division selected | 25 → 22 | 90 → 75 | 0 → 75 | 3 → 2 | 837 of 1,238 (68%) → 809 of 1,436 (56%) | 667 → 633 ms |
| Play, the Allied reading | 5 → 3 | 27 → 23 | 2 → 2 | 0 → 1 | 1,180 of 1,331 (89%) → 1,208 of 1,331 (91%) | 667 → 667 ms |
| **the four of the block's 16** | 24 → 38 | 166 → 173 | 29 → 104 | 6 → 5 | | |

**Why they differ**

- **The zoom** starts closer. It now crosses the line where a corps' counter gives way to its divisions', and crosses back on the way out: 75 counters change level, where none did, and 39 formations take part instead of 14. That is the whole rise in level changes.
- **The pan** starts on a battle that fills the frame. A drag carries the edge formations off the map or against its edge, where there was empty sheet before.
- **The glide** and **Play** show more of the formations than before.

**Formations drawn for less of the time**: yes, some, in every run. Frames drawn, before → after:

- Pan, of 91: Bagration 91 → 34 (33 of them off the map); I Corps and the Russian Guard 91 → 71; the IV Column 91 → 73; Liechtenstein 77 → 60; the Cavalry Reserve and the French Guard 91 → 81. None is drawn for longer.
- Zoom, of 91: the IV Column 91 → 48; I Corps 75 → 48; V Corps 59 → 33; Bagration 58 → 33 (27 of them off the map); the Russian Guard 59 → 48; III Corps 49 → 39; the Cavalry Reserve 44 → 36; Napoleon's headquarters 49 → 42 (18 of them off the map); the Allied headquarters 82 → 79; the French Guard and Buxhowden 50 → 48; IV Corps 49 → 48. 16 others are drawn for longer.
- Zoom with a division selected, of 91: Bagration 71 → 33 (27 of them off the map); the Allied headquarters 91 → 60; the Cavalry Reserve 65 → 36; IV Corps 91 → 64; I Corps and the Russian Guard 75 → 48; V Corps 56 → 33; the IV Column 67 → 48; Napoleon's headquarters 49 → 42 (18 of them off the map); III Corps 40 → 39. 18 others are drawn for longer.
- Glide, of 76: Bagration 21 → 12; III Corps 25 → 19; the Cavalry Reserve 22 → 17; Napoleon's headquarters 21 → 17; Liechtenstein 23 → 20; the IV Column 25 → 23; V Corps 16 → 15; I Corps 24 → 23. 13 others are drawn for longer.
- Play, of 121: the Cavalry Reserve 121 → 97; IV Corps 105 → 91; Liechtenstein 110 → 109. 7 others are drawn for longer.
- Play with the Allied reading, of 121: the IV Column 121 → 101; IV Corps 84 → 70; the Allied headquarters 94 → 80. 5 others are drawn for longer.

## 5. A check that changes its meaning

`FRAMED` in `tools/visual/thresholds.js`, the live block `ux5` and the self-test's plate check asked for the **whole modelled ground** inside the free area. That was the old framing. They now ask for **every formation at every quarter hour of the day it is on the field, and the twelve villages: 1,780 places**, inside the neatline and clear of
every panel. (Before: 1,147 samples of the ground, clear of every panel.) No other limit changed, but for the motion block's (section 4).

New checks: the live block `paperframe` (`tools/visual/paperframe.js`), four checks of the self-test (363 names to 367), and rules in `css-test.js` and `runtime-test.js`. Each was tested by breaking what it guards (`tools/post-audit/frame-mutate.js`): 44 broken copies, each failing the check it should, and the page as it is passing: 7 rules of `css-test.js`, 7 of `runtime-test.js`, 13 of the self-test and 17 of the live block.

## 6. The checks

"Here" is Chromium 159, one browser check at a time. This page is `386ffcb8…`, with #121 at `8656288` merged in. "`1ae7834b…`" is the same but for one check of the self-test's own (section 8).

| Check | On | Result | Time |
|---|---|---|---|
| `npm run build` | this page | the committed file | under 1 s |
| `npm test` | this page | all 9 suites and the height guard pass | 6 min 34 s |
| `npm run check:data` | this page | all 143 guarded declarations identical; the reference is #121's own | 1 s |
| `npm run check:chronology` | this page | 0 errors, 4 known warnings | 2 s |
| `npm run check:baseline` | this page | passes on the hash recorded for it | under 1 s |
| the live block `ux5`, here | `1ae7834b…` | every check passes | 8 min 43 s |
| `tools/post-audit/outline-frame.js`, here | this page | the mended check passes twice whole and fails three times broken | 4 min 22 s |
| `check:visual`'s six paper cases, here | the page before #121's last commit | inside all their limits; `phone-390-paper` drops 15 labels (limit 17) | 8 min 10 s |
| `check:contrast`, GitHub (Chromium 141) | the page before #121's last commit | passes | 12 to 24 min in three runs |
| `check:selftest`, GitHub (Chromium 141) | the page before #121's last commit, with the numbers of section 4 | passes, 367 of 367 named checks and every live block | 65 to 80 min in three runs |

The GitHub times are the whole job's, on `5fc79a4` (runs 51530653817, 51530653064, 51530660258). The runs on the last commit, the full `check:visual` among them, are reported in pull request #122, with the local runs.

## 7. Taking a part out

Each of the five parts is one commit, with its own checks. Each was reverted alone from the finished branch: git took every one out without a conflict, the page rebuilt to the same file, and the other parts' checks were run again.

| Part | Commit | Taken out alone |
|---|---|---|
| 1. The frame | `60486b7` | The page works and is framed on the whole sheet again. The motion block's numbers go back with it (`f6678b5`). **Parts 3 and 5 need its room**: at 1280 x 720 one or both of the two names are then missing at 4 of the 15 full hours, and the phone's frame is the old one. Their checks fail, so take 3 and 5 out with it |
| 2. The cut at the neatline | `fad51df` | Every other check passes |
| 3. The two names | `c8f37f2` | Every other check passes |
| 4. No village twice | `518893f` | Every other check passes; Sokolnitz stands twice again |
| 5. The phone | `22611d9` | Every other check passes; the phone has the old frame |

"Every other check" is here `css-test.js`, `runtime-test.js`, the self-test's checks of the plate and the live block `paperframe` at 1280 x 720 and on the phone.

After a revert: `npm run build`, then the self-test's number of checks (`count` in `tools/visual/selftest-manifest.json`) and `check:baseline`'s hash in `package.json`, which are one number for the whole page.

The commits before these five (`4c49221` to `9fa9c99`) are the same work as it grew. Repairs had landed on top of earlier parts, so none of them could be reverted alone; `ab4e9dd` takes the five out again and the next five put them back whole. No pushed commit was rewritten.

## 8. A check mended on the way

GitHub's self-test failed in two of three runs on `cb4b1d7`, each time on one line: an outline round the French Guard at 17:30. **The outline was right, and the check read it wrongly.** The check is Stage 8's and is in `main` too.

- An outline on the ground keeps its buffer and only grows it. The check read the outline's last row at the end of the buffer. With room to spare there it read another point, or nothing at all, and "nothing at all" passed.
- Measured on a fresh page, over the check's 1,240 outlines twice: 8 read wrongly, 2,155 not measured at all, and all 2,480 drawn as the rule says.
- It now reads the part in use, and an outline it cannot read fails. It is stricter than before. Nothing a visitor sees changed.
- `node tools/post-audit/outline-frame.js`: passes as it is and with room to spare in every buffer; fails on an outline a tenth too wide, or a unit off its place. The old check fails on the first two.

## 9. Not verified, and what stays uncertain

- Nothing was looked at on a real screen or phone, only on software drawing.
- The 22 px margin is tuned to today's data (section 2).
- **On a phone fewer villages are named than before at three of the four hours**: 08:45 3 → 2, 09:30 0 → 1, 13:00 2 → 1, 16:00 3 → 1. The three sizes above were the ones asked for, so this is reported, not repaired. At each of those three hours one of the names before had a label's line drawn through it (Krug, Krzenowitz, Holubitz); this build does not draw such a name on a phone. Counted without those: 2 → 2, 0 → 1, 1 → 1, 2 → 1. Neither the Pratzen Heights nor the Goldbach finds room there at these hours.
- Leaving Watch for Study on the paper map does not frame the map again (decision 238, unchanged).

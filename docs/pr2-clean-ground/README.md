# PR 2 of the December 2026 roadmap: clean ground, right headline

Evidence for the draft pull request. Presentation only: every guarded declaration is identical (`check:data`). The findings are in
[`docs/audit-2026-12/AUDIT.md`](../audit-2026-12/AUDIT.md) (MA-03, MA-10, MA-11, MA-14, MA-18, MA-21, MA-23), the plan in its
[`ROADMAP.md`](../audit-2026-12/ROADMAP.md).

**Where every number here comes from:** headless Chromium 159 with **software WebGL** (SwiftShader), Linux, 4 cores; not the pinned Chromium 141, and no real graphics
hardware. A phone is Chromium's emulation. No frame rate is measured. GitHub's run, on the pinned browser, is the official one.

| | Before (PR 1, #118) | This build |
|---|---|---|
| `austerlitz-command-map.html` | 3,152,209 bytes, md5 `e527b29ec25f882d8c048e47447c3086` | 3,171,941 bytes, md5 `924b8a6512426d8645ea4dfbed101ce1` |

## 1. The ground (MA-10)

**The fault, reproduced.** Overview, then F to switch the visual effects off and on: with effects on, the ponds' edges are toothed, the roads broken into stripes and an inner
rectangle crosses the field; with them off all three go. The outer, fainter rectangle is the true edge of the modelled ground and is left.

**The cause.** With effects on, the scene is drawn into a target of its own. three r128 gives such a target 16 bits of depth unless it also has a stencil. At the Overview's
height one step of 16 bits is about 4 units of ground, so surfaces that nearly touch were sorted by chance. The screen's own buffer has 24 bits, hence the difference with effects off.

**The fix.** `makeRT`'s fourth argument asks for a stencil, which r128 allocates as one 24 + 8 bit buffer. The scene's target alone takes it. Read back from the bound target:
24 bits at the full and the low tier, after resizes, after effects off and on, and after a lost and restored context.

**The ground's own depth target (`GDEPTH.rt`)** has the same 16 bits and does not need more. With 24 in six views up to 14% of its texels change and **no pixel of the frame** does: it
only picks which ground surface writes its depth, as a colour, for the arrows and outlines to be tested against. Left at 16.

**The roads.** Half of each road used to be hidden by the ground cutting through it. Drawn whole, the highway was the brightest line on the landscape (luma 179 at the Overview, the
field beside it 48). The landscape's road colours are now 0.7 of what they were (127). The paper map keeps its own, pixel for pixel. Both ways:

![The roads drawn whole, as they were and darkened](captures/roads-both.jpg)

**Matched captures**, 1600 x 900, the same camera and clock, before (left) and after (right):

![Overview at 14:00](captures/overview-1400.jpg)
![The ponds at 15:30](captures/ponds-1530.jpg)
![Where Play has the camera at 09:30](captures/play-0930.jpg)

## 2. The headline (MA-11)

From 08:45 to 08:59 the caption and the Now tab led with Friant's march to the Goldbach. They took the heaviest live event, which knows nothing of what a phase is about.
`PHASE_LEAD` (`app.js`) lists, a row a phase, the events that may lead it, in order; `leadEvent` takes the first that has begun, else the first about to, else the old rule's. It is a
design choice and claims nothing about history. `EVENTS` and `liveEvents` are untouched, so the map's labels, Follow and the dossiers are as before.

- "Saint-Hilaire and Vandamme climb the slope" leads at every minute from 08:45 to 08:59.
- The lead differs from the old rule's at 195 of the day's 841 minutes.
- An event of the phase's own row leads whenever one is live (checked every fifth minute, 169 clocks).
- Under "Whose eyes?" only an event of the side that headquarters commands leads, and only once it has begun; otherwise the phase is shown alone.

## 3. The rail (MA-14)

`toClock` returned a fraction, so a press on 08:45 could read 08:44 in the phase before. It rounds to the whole minute. Checked by presses on each phase's start and 0.4 of a minute either
side, a drag across an hour, and real mouse presses.

## 4. The plateau figure (MA-03)

To the nearest 500 in the caption, the Now tab, the map's label and its spoken name ("about 21,500" as in the tour's text). From 08:45 "standing there at starting strength; losses are not
counted" follows it as text in the caption and the Now tab. The reading itself is guarded and unchanged.

## 5. The Now tab (MA-23)

The time, the title and the text first, the live readings after them, still inside the dispatch.

| 1280 x 720, the title's top below the tab bar, each phase's start, middle and last minute | Before | Now |
|---|---|---|
| Range over 30 readings | 117 to 648 px | **38 px at all 30** |

![The Now tab at 1280 x 720](captures/now-tab.jpg)

## 6. The opening's words (MA-18)

From 1080 px, in Study with the rail shown, the opening's words and its Back, Next and Skip stand in the rail. The ids, the focus order and every word are as before.
Below 1080 px, in Watch and for the guided tour nothing moves.

Drawn figures of the formations a step names, under the card, steps 1 to 4 ([`records/`](records/)):

| Window | Before | Now |
|---|---|---|
| 1600 x 900 | 0, 297, 307, 234 | **0, 0, 0, 0** |
| 1366 x 768 | 0, 353, 312, 362 | **0, 0, 0, 0** |
| 1280 x 720 | 0, 402, 312, 386 | **0, 0, 0, 0** |
| 1024 x 768 (below 1080 px, left as it was) | 0, 141, 295, 548 | 0, 141, 295, 548 |

At 1366 x 768 and 08:45 the card covered all 344 figures of Saint-Hilaire's division, the one it describes.

- The rail's hint "the words are in the opening's bar", with its button, is not shown beside the words themselves. That button was a Tab stop during the opening and no longer is.
- In step 3 Buxhowden's columns, which its words name, stand outside that step's own view, before and now. The view is the tour's data and is not changed.

![The opening's four steps, before and now (with section 8's cast)](captures/opening.jpg)

## 7. The keyboard

**There is nothing in the page to remove.** The body is `document.activeElement` at one moment only: when the focus leaves the document for the browser's own controls. The window gets
"blur", `document.hasFocus()` is false, and a blank page does the same. Body and html carry no `tabindex`, are not editable and do not scroll. Keeping the focus inside the page would trap a
keyboard user (WCAG 2.1.2). A test now holds it: twice round by the real Tab key, 84 presses, the body never focused while the document is.

## 8. The opening's cast (MA-21), last and droppable

At each of the opening's four steps the Landscape names only the formations in the action and the live events; between the steps, after the opening and everywhere else the labels are as
before. The lists are the `cast` of `PHASE_LEAD`'s rows. At 08:45: Saint-Hilaire, Vandamme, Miloradovich, Kollowrat and Kamensky.

| Step | In the table | Named as drawn, 1366 x 768 | Live events |
|---|---|---|---|
| 1, 04:00 | both headquarters, the columns of the counter-march, IV Corps' three divisions | Imperial Headquarters, Allied Headquarters, the Fifth Column | 0 |
| 2, 08:45 | the five above | all five | 1 |
| 3, 11:00 | the crest, the Guard's attack, Buxhowden's columns | Saint-Hilaire, Kamensky, Miloradovich, Kollowrat, the Guard infantry | 2 |
| 4, 14:30 | the French centre with Friant, the Allied left | nine of ten | 1 |

- Which formations fight at a step is read from the data's own tracks and events. Step 1 has no fighting, so its list is a choice: please look at it.
- A formation of the list is still left out where the label rules find no room or it is off the screen. No rule was changed to force one in.
- The place names, the arrows' names and the plateau's figure are not drawn in the four steps either (the brief: only the formations and the live events).
- The key says so while a step shows, in one new line: "the opening: only the formations in the action and the live events are named".

## 9. The device route in reverse

`perf-run.html?order=reverse` runs the ordinary route's same 22 views last to first. Version 5 of the route; forwards the order is version 4's. The report says which order it ran, and
`tools/final-stage7/route-check.js` holds a report's views to the order it states. See [`device/PROTOCOL.md`](device/PROTOCOL.md).

## 10. The new tests, each broken on purpose

| Test | What was broken | Result |
|---|---|---|
| The scene's target has at least 24 bits of depth, as drawn and after a resize (self-test) | the fourth argument ignored | fails: 16 bits |
| The lead at every fifth minute (`runtime-test.js`) | the old rule put back | fails, 237 wrong |
| Whole minutes from the rail (self-test, `ux1`) | the rounding taken out | both fail, 48 times in `ux1` |
| The plateau figure and its line (`runtime-test.js`) | rounding to 1,000; the line a phase late | fails both ways (the line: 81 wrong) |
| The title within 150 px of the tab bar (`nowtab`) | PR 1's build | 55 failures |
| No card over a formation its step names (`opencard`) | PR 1's build | 28 failures |
| The body no Tab stop (`tabtour`) | `tabindex="0"` on the body | 2 failures |
| The opening's cast (self-test) | Kamensky taken from the list; the other names left on | fails both ways |
| The route's order (`route-check.js --unit`) | the reverse ignored; a report's views shuffled | fails both ways |

`node tools/post-audit/blocks.js <build.html>` runs `nowtab`, `opencard` and `tabtour` alone on any build. Their records on both builds are in [`records/`](records/).

## 11. Checks on this build

| Check | Result here | Time |
|---|---|---|
| `npm run build` | 3,171,941 bytes, md5 `924b8a6512426d8645ea4dfbed101ce1` | 1 s |
| `npm test` | passes: nine suites and the height guard | 6 min 14 s, with other work beside it |
| `check:data` | passes: 143 of 143 identical | 1 s |
| `check:chronology` | 0 errors, the same 4 named conflicts | 2 s |
| `check:baseline` | passes on the hash moved to this build | 1 s |
| `check:contrast` | 0 of 9,709 texts below AA; exits 1 on this newer browser's graphics-driver note alone, as in the audit's log | 20 min 54 s |
| `check:selftest` | 362 of 363; that one, and the page lost in the second long Play run, are the audit's on this browser | 54 min |
| `check:visual` | its result is in the pull request | |

GitHub's runs, on the pinned Chromium 141, are the official ones: the pull request lists them. Two of its three self-test runs on `4a3c0b7` failed in the new
block `opencard` at 1024 x 768, which had read the page before the browser sent it the new size; the block now runs the app's resize handler and waits for the layout.

**A side effect on a phone.** The sheet at the foot is 3.75 px shorter, and its height follows the headline's length, so the map above it changes a little. In the
motion block's long phone Play the formations a live event names were drawn in 474 of 1,023 readings on GitHub's browser (554 on PR 1's build); 545 against 551 here.
The count is sensitive to a few pixels on PR 1's build too (504 to 551 with the sheet 1 to 8 px taller). With the sheet held at 190 px on both builds, the counts are
the same, so no label rule changed. No check limits this count.

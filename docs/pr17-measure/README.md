# What each part of a frame costs: measured before the land is redrawn

PR 17, step 1, of `docs/ui-ux-audit-2026-12-31-dcf01b4/GRAPHICS.md`. Tools and documents only: the page is `main`'s, byte for byte. The runs for the owner: `PROTOCOL.md` beside this file.

**Why.** PR 12 redraws the ground, and the track's one budget is "at most 10% more than today's page". Nobody knows what a part of a frame costs on a real machine, and no laptop without a separate graphics card has ever been measured: that is what decisions 250 and 278 left open.

## Results

**The iPhone's two runs are here; the desktop's and the laptop's are not**, and their tables stay empty until they are. Nothing in any table is estimated.

The views are the route's own, each moving: the Overview at 09:30 (`overview`) and at 14:40 (`ph8-overview`); the low view of the Pratzen at 09:50 at 4x, 1x and 10.33x; the paper map at 09:30; eye level at the Zuran at 08:30.

### The iPhone, 2 January 2027

The owner's iPhone, Safari 26.6.1, on `main`'s page of that day (3,612,205 bytes, SHA-256 `6021fc16...`). `runs/phone-fwd.txt` and, six minutes later, `runs/phone-rev.txt`, as pasted. No shadow map is drawn on a phone (decision 236). By switching one part off at a time: milliseconds of script and card together.

**Not yet to be held against the track's budget: the parts do not add up in 5 of the 14 views.** Draw calls and triangles add up exactly in all 14.

| view | run | whole | shadow map | ground | rest of the world | effects | what is left | missed by | adds up |
|---|---|---|---|---|---|---|---|---|---|
| overview | first | 25.5 | none | 8.3 | 11.3 | 1.4 | 5.4 | -0.94 | yes |
|  | second | 9.5 | none | 3.3 | 3.6 | 0.0 | 1.7 | +0.87 | yes |
| pratzen-low-4x | first | 13.3 | none | 4.1 | 5.3 | 0.7 | 3.6 | -0.23 | yes |
|  | second | 9.7 | none | 2.5 | 2.8 | 0.0 | 3.2 | +1.30 | **no** |
| pratzen-low-1x | first | 8.9 | none | 4.4 | 0.4 | -0.3 | 3.1 | +1.26 | **no** |
|  | second | 7.6 | none | 3.6 | 0.3 | 0.1 | 2.8 | +0.74 | yes |
| pratzen-low-10x | first | 9.3 | none | 2.3 | 3.0 | -0.1 | 3.0 | +1.15 | **no** |
|  | second | 10.0 | none | 2.7 | 3.2 | 0.0 | 3.1 | +0.87 | yes |
| ph8-overview | first | 9.0 | none | 3.4 | 3.4 | 0.0 | 1.4 | +0.89 | yes |
|  | second | 8.8 | none | 3.2 | 3.5 | 0.1 | 1.4 | +0.54 | yes |
| paper | first | 7.9 | none | 4.0 | 0.1 | 0.1 | 2.9 | +0.81 | **no** |
|  | second | 7.3 | none | 3.7 | 0.4 | 0.3 | 2.7 | +0.26 | yes |
| eye | first | 6.7 | none | 2.9 | 0.4 | 0.5 | 2.9 | +0.01 | yes |
|  | second | 7.2 | none | 3.1 | -0.1 | 0.2 | 3.2 | +0.75 | **no** |

**1. Where the phone is slow, it is the phone and not the view.** Ten of the ordinary route's 22 views fell under 55 frames a second in one of the two runs, and none in both; every view held 59 or more in at least one. By the rule of 28 December (slow in one order only is the running time, slow in both is the view) no view is too heavy. The phone slowed more than once in each run, at other views each time, and everything slowed with it: in such a spell the Overview's frame took 25.5 ms against 9.5, and the Overview held still needed 13 ms of script against 4.

That answers what `docs/pr2-clean-ground/device/README.md` left open: Play holds 59.6 frames a second at half speed and 59.3 at 4x when the phone is not slowed. The phone was cool and in the shade for both runs (the owner's word), so it slows in a few minutes of steady drawing even then; what slows it is not in the reports.

**2. At its normal speed the phone draws a frame in 7 to 10 ms**, of the 16.7 it has at 60 a second. In the two Overviews the ground and the rest of the world take about a third to two fifths each; at 1x, on the paper map and at eye level the ground takes two fifths to a half and the rest of the world next to nothing. The effects' passes cost nothing that could be measured, half a millisecond at most. Roughly: see 3.

**3. About a millisecond belongs to no part.** At normal speed (all but the first run's first two views) the parts never come out too long, and in 11 of 12 cases they are 0.3 to 1.3 ms short. Seen in the raw times: the first whole frame of a round is slower than the last, by up to 0.6 ms, in six of the seven views. The likely causes are inferences, not readings: the chip works on two parts at once, so that leaving one out saves less than it costs; or drawing anything at all has a price that goes only when everything is off. The desktop's run C decides whether it lies in the method, since the desktop can be measured both ways. Until then the tolerance stays as it was stated, and the failing views stay failed.

**4. The two runs are not quite alike.** The second drew a picture of 402 x 874 in a window of 402 x 714, at least when it began: 22% more points than the first. Why is not known. It may be the frame that the measuring page puts round the map, or the map itself on a phone whose browser bar comes and goes; that is worth a look of its own.

**Desktop** (by the graphics card's timer), ms

| view | whole | shadow map | ground | rest of the world | effects |
|---|---|---|---|---|---|
| overview | | | | | |
| pratzen-low-4x | | | | | |
| pratzen-low-1x | | | | | |
| pratzen-low-10x | | | | | |
| ph8-overview | | | | | |
| paper | | | | | |
| eye | | | | | |

**Laptop without a separate graphics card**, ms

| view | whole | shadow map | ground | rest of the world | effects |
|---|---|---|---|---|---|
| overview | | | | | |
| pratzen-low-4x | | | | | |
| pratzen-low-1x | | | | | |
| pratzen-low-10x | | | | | |
| ph8-overview | | | | | |
| paper | | | | | |
| eye | | | | | |

## How it is measured

The ordinary route (`tools/step6/perf-route.js`, now version 6) runs as it did, and then measures the parts: seven views, each moving, six seconds each. They stand in a field of their own in the report, `parts`. Every older field keeps its name and meaning, and the older reports read as before.

| part | what is in it |
|---|---|
| **shadow map** | drawing the map: its clearing and everything that casts. Looking it up belongs to the surface it falls on. A phone draws none (decision 236) |
| **ground** | the field and the apron round it, and the ground's own depth, drawn a second time for the arrows and overlays |
| **rest of the world** | every other draw: sky, water, roads, woods, buildings, troops, smoke, arrows, map symbols |
| **effects** | the seven passes over the finished picture |

**From outside the page.** Every draw goes through functions that a script can wrap while it measures: three.js's `renderBufferDirect` and `shadowMap.render`, the page's `gdepthPass` and `pass`. So the page did not have to change.

**Two methods; the report names the one it used.**
- **The graphics card's own timer**, where the browser offers it. Of every four frames two are timed whole and two are cut into parts. The card's time alone.
- **One part switched off at a time**, where it does not (Safari). After each frame of the page the same frame is drawn again: whole, without each part in turn, without all four, and whole. Each is waited for to its last pixel, because a screen that waits for its next refresh would hide any saving. A part costs the whole less the frame without it. This is script and card together, so a "what is left" stands beside the four parts. Every round ends on the whole frame, so the picture never flickers.

**Not the same as "effects off" in the older rows.** The F key also changes the size the world is drawn at and how its edges are smoothed. Here only the passes themselves are taken out, with one plain copy in their place.

## The check

The parts must add up to the whole frame, which is timed on frames of its own.

- **In time, within 10% of the whole frame, or 0.5 ms where that is more.** Ten percent, because the table is there to hold the track to "at most 10% more": a table that loses more than that cannot say which part used the budget. Half a millisecond, because the only limit in milliseconds this project has put on a frame is 1 ms (the 24-bit depth's stop rule), and half of it cannot turn such a verdict. Both were fixed before any device ran them. The iPhone missed them in 5 of 14 views (above).
- **In draw calls and triangles, exactly.** In software drawing the effects are often less than a tenth of a frame, so time alone would not notice if they went missing. So a part that draws must also have been measured, and a part switched off must take its own draw calls with it and no others.

**What the check cannot see**: a cost booked under the wrong name (what belongs to which part is the table above, decided in one place, `partsHooks`), and an error in time smaller than the tolerance. Half of the effects' time could go missing and no line would say so; `parts-mutate.js` names these cases. So a part's figure is good to about a tenth of the whole frame, not to a tenth of itself, unless the "missed by" beside it is smaller.

```
node tools/post-audit/device-read.js --parts                 every report in runs/: the table, and the check
node tools/post-audit/device-read.js --parts <file or folder>
node tools/post-audit/parts-mutate.js                        the negative controls: the two reports below, broken one way at a time
node tools/post-audit/parts-mutate.js --live                 the same with the route itself broken, run on the page (software drawing, four minutes)
node tools/step6/perf-local.js --way frame --parts timer     the route here; --parts switch for the other method
```

## Run once in a container: software drawing, decides nothing

Both are the whole route, opened through `perf-run.html` as the owner will open it. Both were taken on the page before #148 (3,611,806 bytes, SHA-256 `0635f074...`). A processor draws here, in tenths of a second and more a frame, and it spends its time on other things than a graphics card does: **neither the milliseconds nor the shares say anything about a real machine.** They show that the route runs to its end, that both methods work and that the parts add up. Only the draw calls and triangles are the page's own.

**As on a phone**, 390 x 844, by switching one part off at a time (`local/phone-switch.json`), ms

| view | whole | shadow map | ground | rest of the world | effects | what is left | missed by | calls / triangles | of them the ground |
|---|---|---|---|---|---|---|---|---|---|
| overview | 610 | none | 412 | 156 | 51 | 8 | -17 (-2.7%) | 539 / 1,314,009 | 4 / 294,176 |
| pratzen-low-4x | 583 | none | 375 | 152 | 44 | 9 | 3 (0.5%) | 220 / 868,692 | 4 / 294,176 |
| pratzen-low-1x | 502 | none | 416 | 32 | 36 | 9 | 10 (2.1%) | 127 / 379,161 | 4 / 294,176 |
| pratzen-low-10x | 473 | none | 276 | 130 | 34 | 9 | 24 (5.0%) | 182 / 804,239 | 4 / 294,176 |
| ph8-overview | 610 | none | 410 | 148 | 45 | 9 | -1 (-0.2%) | 521 / 1,312,545 | 4 / 294,176 |
| paper | 309 | none | 238 | 31 | 54 | 11 | -24 (-7.7%) | 159 / 261,765 | 2 / 147,088 |
| eye | 290 | none | 218 | 19 | 32 | 9 | 14 (4.8%) | 44 / 335,543 | 4 / 294,176 |

**As on a desktop**, 1280 x 720, by the timer, which this browser offers only behind a flag (`local/desktop-timer.json`), ms

| view | whole | shadow map | ground | rest of the world | effects | what is left | missed by | calls / triangles | of them the ground |
|---|---|---|---|---|---|---|---|---|---|
| overview | 1820 | 109 | 1302 | 280 | 131 | - | -1 (-0.1%) | 822 / 2,132,425 | 4 / 294,176 |
| pratzen-low-4x | 2633 | 139 | 1891 | 506 | 132 | - | -36 (-1.4%) | 641 / 2,016,413 | 4 / 294,176 |
| pratzen-low-1x | 2395 | none | 2067 | 157 | 129 | - | 42 (1.7%) | 181 / 389,145 | 4 / 294,176 |
| pratzen-low-10x | 2154 | 139 | 1554 | 420 | 128 | - | -86 (-4.0%) | 625 / 1,905,917 | 4 / 294,176 |
| ph8-overview | 1773 | 105 | 1275 | 282 | 131 | - | -20 (-1.1%) | 801 / 2,122,047 | 4 / 294,176 |
| paper | 799 | none | 614 | 45 | 128 | - | 12 (1.5%) | 80 / 237,687 | 2 / 147,088 |
| eye | 1703 | 24 | 1519 | 70 | 129 | - | -40 (-2.4%) | 205 / 647,655 | 4 / 294,176 |

The worst miss is 7.7% of a frame, in a view of four rounds; every view here has only three to five. `tools/final-stage7/route-check.js`, the older check of a whole report, passes both.

## Left open

- No graphics card with a timer has run this: the timer's path has been exercised only where a processor draws and answers for the card. The laptop is not measured.
- Why the iPhone's parts come out short (3 above), and why its second run drew a taller picture (4).
- Play is not measured in parts. It asks for the same drawing; what it adds is script, which the older rows time.
- Where the card changes its own speed under a light load, milliseconds differ from run to run (up to 2.1 ms between two runs of one build on the desktop in December). The shares should be steadier than the milliseconds, because whole and cut frames take turns; two runs a machine will show it.
- Cutting a frame into queries can itself cost time on some cards. The whole frames beside the cut ones show it, as parts that add up to too much.

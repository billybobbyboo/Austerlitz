# PR 2: the device runs of 28 December 2026, and what they show

The owner's ten reports from `tools/step6/perf-run.html`: the eight runs that `PROTOCOL.md` beside this file asks for, and one a device on the page published that day.
Nothing here was measured in a container.

`runs/` holds them: each `.txt` is the report as pasted, the owner's words around it removed; each `.json` is that report's `AUS_PERF_JSON` line. All ten pass
`node tools/final-stage7/route-check.js <report.json>`. Every figure below comes from `node tools/post-audit/device-read.js --views`.

## The two answers

1. **The 24-bit depth buffer costs nothing that could be measured.** On the desktop every view held the screen's 144 frames a second on every build, and the graphics card's own time
   was 0.1 ms higher on average. On the iPhone the paired runs break the stop rule, but the phone was slowing down while they ran, and the page published that day, which has the
   same 24 bits, ran as fast as the build without them.
2. **On the iPhone, most slow views were slow because of the phone's state, not because of what they draw.** Five of the 22 stayed under 55 frames a second in all five runs: Play at
   4x and at half speed, the orbit of the Overview at 14:40, and the Overview's two orbits (09:30 and 14:40) with the effects off.

**Not settled:** how fast Play runs on the iPhone. See "Play on the iPhone" below.

## The runs

| Run | Build | Bytes | SHA-256 |
|---|---|---|---|
| `before-fwd`, `before-rev` | PR 1's (#118), 16 bits | 3,152,209 | `e5a5d859...` |
| `after-fwd`, `after-rev` | PR 2's (#119), 24 bits | 3,171,941 | `e6e11180...` |
| `current-fwd` | the page published then, `main` at `cd31429` (#132), 24 bits | 3,553,141 | `6fb11dc4...` |

**The desktop**: Chrome 159 on Windows, NVIDIA GeForce RTX 4070, 2560 x 1440 at 144 Hz, the page 2560 x 1305, effects on. **The iPhone**: Safari 26.6.1, the page 402 x 714 drawn at
density 1 (`lowTier`), effects on, 60 Hz; the owner's iPhone 17 Pro in the earlier runs (the report does not name the model). The wake lock was held in all ten.

**Conditions.** The iPhone lay on a sun lounger, the owner says; its reports do not record a temperature. The rests before the runs were shorter than the two minutes asked: about
100 s on the iPhone but 43 s before the third run, and 20 to 32 s on the desktop but 95 s before the last.

| iPhone, in the order run | Rest before | Load | Mean frames a second | Script, a frame | Long frames |
|---|---|---|---|---|---|
| `before-fwd` | - | 3.0 s | 55.3 | 5.1 ms | 527 |
| `after-fwd` | 104 s | 3.0 s | 46.9 | 10.5 ms | 1,295 |
| `after-rev` | 43 s | 16.6 s | 35.9 | 15.8 ms | 2,248 |
| `before-rev` | 102 s | 3.7 s | 47.7 | 8.8 ms | 1,319 |
| `current-fwd` | 104 s | 3.3 s | 55.5 | 5.5 ms | 445 |

The desktop's five runs all read 144.0 frames a second, 2.8 to 2.9 ms of script and no long frame.

## Question 1: the cost of the 24 bits

The rule: more than 1 ms a frame, the "after" median less the "before" one, forwards with forwards and reverse with reverse.

| | Over 1 ms, forwards | Over 1 ms, in reverse | The page published that day less "before" |
|---|---|---|---|
| Desktop | 0 of 22 views | 0 of 22 | 0 of 22 |
| iPhone | **11 of 22** | **21 of 22** | 3 of 22, -0.3 ms on average |

**The desktop passes.** A median can hide a small cost on a screen that waits for its refresh, so the graphics card's time was read too, without the views that have the effects off:
0.07 ms more forwards, 0.12 ms more in reverse. Single views differ by up to 2.2 ms either way, but so does one build from one run to the next (2.1 ms), because the card changes its
own speed under so light a load.

**The iPhone breaks the rule as it is written.** The reading that the phone, not the depth, is the cause is an inference, from these:

- The page published that day makes the same target with the same 24 bits, and its run is as fast as the first one.
- `after-fwd` equals `before-fwd` for its first three views, then slows during the Overview with the effects off, a view that does not draw into that target.
- The script time doubles in the second run and trebles in the third, with the same calls and triangles.
- `after-rev` took 16.6 s to load, from the cache, before it drew anything.
- The "before" build itself is slower in the fourth run than in the first, in 10 of 22 views.

## Question 2: the view or the running time

Held at the Overview, the "after" build has a 17 ms median when that is the first view of the run and 23 ms when it is the last. The same holds for nearly every view, so the
running time and the phone's state decide. The exceptions are the five views named above.

## Play on the iPhone

On 13 November 2026 the same phone played at 4x at 60 frames a second (`docs/final-stage7-evidence/device/`). Here the first run gave 49.8 on PR 1's build and the last 44.1 on the page
published that day. Against that November run, that page's long frames break the project's rule (section 8.5 of `docs/STAGE8_SPEC.md`) in four views:

| View | November | 28 December |
|---|---|---|
| The Overview, orbit, effects off | 0% | 18.9% |
| 14:40, the Overview held | 0% | 21.6% |
| Play at 4x | 0.1% | 25.3% |
| Play at half speed | 2.1% | 23.2% |

The sun is the likely cause. The page asks for nearly what it did in November (each of these views within 1% in calls, but Play at half speed, 511 against 481; triangles at most 1% more, and
fewer in Play), and on the desktop Play is unchanged since then: 144 frames a second, 4.2 ms of script against 4.3. It is not confirmed. **One run of the final build on a cool phone in the shade settles it**; if Play is still slow then, November's build, run beside it
(`docs/final-stage7-evidence/device/builds/austerlitz-8c0d383e-stage7.html`), tells the phone from the page.

**Answered on 2 January 2027** by two more runs, forwards and in reverse: each speed of Play held 59 frames a second in one of them, and no view was slow in both (`docs/pr17-measure/README.md`).

## The page published that day, on the desktop

It meets every rule: 830 calls and 2.31 million triangles in the heaviest frame (at most 900 and 2.8 million), no long frame, and no view's script more than 1 ms above step 6's.
The paper map's script is 2.4 ms, against 1.5 to 1.8 on the older builds.

## By eye

"Ponds are smooth both on desktop and iPhone" (the owner). A softer edge was considered and dropped. The reports do not say whether the inner rectangle was looked for, nor whether the effects were
switched off and on.

## Still to come

- The final build, once a device, the iPhone cool. These runs are of the page before #133.
- An integrated GPU (`docs/final-stage7-evidence/device-protocol.md`): never measured.

## Every view

Median frame in ms, frames a second in brackets.

| iPhone | `before-fwd` | `after-fwd` | `after-rev` | `before-rev` | `current-fwd` |
|---|---|---|---|---|---|
| overview held | 17 (60) | 17 (60) | 23 (41.3) | 17 (55.2) | 17 (60.2) |
| overview orbit | 17 (60) | 17 (60) | 31 (32) | 25 (39.5) | 17 (59.3) |
| overview orbit -figures | 17 (60) | 17 (60) | 28 (36.2) | 27 (33.8) | 17 (58) |
| overview orbit -effects | 17 (51.1) | 28 (29.5) | 38 (26.3) | 31 (28.9) | 22 (45.4) |
| pratzen-low-4x held | 17 (60) | 21 (47.1) | 22 (46.4) | 17 (57) | 17 (59.5) |
| pratzen-low-4x orbit | 17 (59.8) | 21 (46.9) | 31 (32.4) | 21 (46.1) | 17 (58.5) |
| pratzen-low-4x orbit -figures | 20 (50.4) | 18 (53.2) | 24 (41.1) | 19 (50.2) | 17 (60) |
| pratzen-low-4x orbit -effects | 22 (45.9) | 22 (46.1) | 28 (32.4) | 20 (46.4) | 17 (56.7) |
| pratzen-low-1x held | 17 (60) | 17 (60) | 19 (52.2) | 17 (60) | 17 (60) |
| pratzen-low-1x orbit | 17 (60) | 17 (54.8) | 23 (41.9) | 17 (55.6) | 17 (60) |
| pratzen-low-10x held | 17 (60) | 17 (60) | 23 (42.6) | 17 (59.8) | 17 (60) |
| pratzen-low-10x orbit | 17 (59.7) | 22 (44.2) | 29 (32.9) | 21 (47.1) | 17 (58.9) |
| ph8-overview held | 17 (60) | 23 (43) | 26 (37.1) | 18 (53.6) | 21 (46.1) |
| ph8-overview orbit | 21 (48.2) | 31 (32.5) | 35 (27.2) | 27 (36.8) | 18 (49.5) |
| ph8-overview orbit -figures | 17 (56.5) | 26 (37.7) | 31 (30.4) | 23 (44.2) | 17 (58.5) |
| ph8-overview orbit -effects | 28 (35) | 33 (29.9) | 45 (23.1) | 34 (30.7) | 24 (43.1) |
| paper held | 17 (60) | 17 (58) | 20 (48.7) | 17 (60) | 17 (60) |
| paper pan | 17 (60) | 22 (45.8) | 29 (34.5) | 17 (49.3) | 17 (59.6) |
| eye held | 17 (60) | 17 (58.5) | 19 (51.5) | 17 (60) | 17 (60) |
| eye look | 17 (60) | 17 (57.8) | 22 (44.6) | 17 (59.8) | 17 (59.9) |
| play-4x played | 17 (49.8) | 36 (26.1) | 47 (20.7) | 25 (38.6) | 20 (44.1) |
| play-half played | 24 (41) | 46 (21.6) | 66 (14.8) | 26 (37) | 21 (44.2) |

On the desktop every view of every run has a 6.9 ms median and 143.7 to 144 frames a second.

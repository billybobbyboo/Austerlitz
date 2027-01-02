# What a frame costs: the runs to make

**The addresses work only after this pull request is merged.** GitHub Pages publishes `main`, a few minutes after the merge.

**What it answers.** How many milliseconds of each frame go to the shadow map, the ground, the rest of the world and the effects, on your machines, before PR 12 redraws the ground. Why: `README.md` beside this file.

## The addresses

| | address | takes |
|---|---|---|
| **A** | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html> | 4 minutes |
| **B**, the same views last to first | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html?order=reverse> | 4 minutes |
| **C**, the iPhone's method | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html?route=parts&parts=switch> | 1 minute |

## The runs, in this order

| machine | runs | takes | call them |
|---|---|---|---|
| **1. iPhone**, in Safari, while it is cool | A, ten minutes' rest, B | 20 minutes | `phone-fwd`, `phone-rev` |
| **2. Desktop**, in Chrome | A, B, C, two minutes between them | 15 minutes | `desk-fwd`, `desk-rev`, `desk-switch` |
| **3. A laptop without a separate graphics card**, in Chrome or Edge | A, two minutes' rest, B | 10 minutes | `laptop-fwd`, `laptop-rev` |

They need not be on one day. If you have time for only one run a machine, take A. C on the desktop shows how far the iPhone's method can be trusted: the desktop can be measured both ways, the iPhone cannot.

**iPhone.** In the shade, unused for a quarter of an hour, not charging (charging warms it), battery over half. Low Power Mode off, Reduce Motion off, Auto-Lock "Never" (set it back after). Hold it upright.
**Desktop and laptop.** Plugged in, other programs closed, the window maximised, zoom 100%.
**Laptop.** The report's third line names the graphics chip: it should say Intel, or AMD Radeon Graphics, and not GeForce or Radeon RX.

## One run

1. Open the address and wait for "The build has started".
2. Press **Start**. Touch nothing and keep the page in front until the panel comes back.
3. Press **Copy the report** (on the iPhone **Share…**, then Notes).

## What to send back

- The whole text of each report, from "Austerlitz step 6 frame-time route" to the end of the very long last line, with its name from the table. It is long: a desktop's had 72,000 characters in December and has more now.
- The laptop's model.
- Anything that happened during a run: a notification, a fan, a dimmed screen, a warm phone.

The report is sent nowhere: it stays in the page until you copy it. It holds the browser's name, the graphics chip's name, the screen's size and the times.

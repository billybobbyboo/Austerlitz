# The checks on Chromium 159

Evidence for `AUDIT.md`, section 9. The project's checks and limits were set on Chromium 141. This machine has 159, with software drawing.

**These are not official results.** They come from a disposable copy of the test harness, on the unchanged map (md5 `bfda6af8f046d29848d60fb72bba77fb`). No limit was changed. Two things were: long results come back in pieces (`motion-in-pieces.patch`), and the tests run in groups (`harness-split.patch`). The last group also gave clicks longer, and timed them (`harness-timed-clicks.patch`).

| File | What it is |
|---|---|
| `results.txt` | Each run, how it ended and how long it took |
| `visual-rest-1.log` | Everything in one run; stopped by the auditor's own two-hour limit, so never judged |
| `visual-rest-2.log` | Run A: self-test, the last culling runs, Play, keyboard, shortcuts, narrow and phone layouts, messages; ended by a click that took over 30 s, so judged afterwards with the project's own judge (`checkLive`): no limit missed in the tests that ran |
| `visual-rest-3.log` | Run B: UI/UX steps 1 to 5 and labels in motion |
| `visual-rest-4.log` | Run C: messages under a layout change, focus ring, reduced motion, light, fog, label tiers, horizon |
| `style-probe.js`, `.txt` | Why one label check fails: the same transparent style read three ways |
| `lost-page-probe.js`, `.txt` | Why the page is lost: a 45.5 MB result sent in one message, then in pieces |

In each judged run, "live block not run" lines name tests that belong to another run.

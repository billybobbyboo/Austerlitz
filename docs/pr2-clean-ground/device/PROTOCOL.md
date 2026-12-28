# PR 2: the runs on your desktop and iPhone

**Run on 28 December 2026: the reports and what they show are in `README.md` beside this file.** What follows is the protocol as it was written before them.

Two questions for real graphics hardware, which could not be answered here (software drawing only):

1. **What does the 24-bit depth buffer cost?** The brief's rule: more than 1 ms a frame in the device route stops this pull request.
2. **Is a view slow because of what it draws, or because the phone has been running a while?** The forward and the reverse run together answer it.

And one look by eye: Overview, then F twice. The ponds should have smooth edges and no inner rectangle should cross the field, with effects on and off.

## The builds

| Build | File | Bytes | md5 |
|---|---|---|---|
| **Before** (PR 1, #118) | `archive/evidence1-e527b29e.html` | 3,152,209 | `e527b29ec25f882d8c048e47447c3086` |
| **After** (this pull request) | `docs/pr2-clean-ground/device/builds/austerlitz-924b8a65-pr2.html` | 3,171,941 | `924b8a6512426d8645ea4dfbed101ce1` |

Each report names its build by size and hash and says which order it ran.

## The addresses

GitHub Pages serves `main` only, so **these open once this pull request is merged** and Pages has published (a few minutes):

| | Address |
|---|---|
| After, forwards | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html?src=../../docs/pr2-clean-ground/device/builds/austerlitz-924b8a65-pr2.html> |
| After, in reverse | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html?src=../../docs/pr2-clean-ground/device/builds/austerlitz-924b8a65-pr2.html&order=reverse> |
| Before, forwards | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html?src=../../archive/evidence1-e527b29e.html> |
| Before, in reverse | <https://billybobbyboo.github.io/Austerlitz/tools/step6/perf-run.html?src=../../archive/evidence1-e527b29e.html&order=reverse> |

**Before merging**, on the desktop, from a copy of this branch (`claude/affectionate-hopper-6p5bpw`): in its folder run `python -m http.server 8000`, then open the same addresses with
`http://localhost:8000/` in place of `https://billybobbyboo.github.io/Austerlitz/`. An iPhone on the same Wi-Fi can open them with the desktop's own network address in place of `localhost`.

## One run (about 3 minutes)

1. Open the address and wait for "The build has started". 2. Press **Start** and touch nothing until the panel comes back. 3. Press **Copy the report** (on the iPhone, **Share…** to Notes) and
paste it somewhere with its name.

Eight runs, four a device, about two minutes apart, in this order so that neither the build nor the order is always first:

| Run | Address | Name it |
|---|---|---|
| 1 | Before, forwards | `desk-before-fwd` (`phone-before-fwd`) |
| 2 | After, forwards | `desk-after-fwd` |
| 3 | After, in reverse | `desk-after-rev` |
| 4 | Before, in reverse | `desk-before-rev` |

If you want only the two you asked for, runs 2 and 3 answer question 2. Question 1 needs the "before" runs too.

**Desktop:** plugged in, the window maximised, zoom 100%, other heavy programs closed. **iPhone:** charging, Low Power Mode off, Reduce Motion off, Auto-Lock Never (set it back after), held
upright.

## How they will be read

`node tools/final-stage7/route-check.js <report>` first checks that each report is whole and in the order it states. The cost of the 24 bits is the "after" median of each view less the
"before" one, forwards with forwards and reverse with reverse; on a screen that waits for its refresh a median can hide a small cost, so the longest frames and the page's own script time are
read as well. A view that is slow in one order and not in the other is the running time; slow in both, the view.

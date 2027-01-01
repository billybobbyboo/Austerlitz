# Evidence, and how to run it again

The numbers in [AUDIT.md](../AUDIT.md) and [DIRECTIONS.md](../DIRECTIONS.md) have their rows in [EVIDENCE.csv](../EVIDENCE.csv): E-01 to E-30 belong to the findings, E-32 is PR 1's test on today's camera and on the
prototype's, E-33 to E-35, E-38 and E-39 are the comparison (ablation, stills, drawing cost, dossier, whole day), E-36 and E-37 the baseline, E-40 pause, seek and resume; E-41 to E-55 the second audit's claims, run again; E-56 to E-69 the picture ([GRAPHICS.md](../GRAPHICS.md)); E-70 to E-75 the second audit's detailed report. Two kinds of figure stand there as computed from the code, not seen in a browser: what Follow would need without its limit (E-02) and the distance between two events (E-04). Pictures here are screenshots of the
real page, cropped and set side by side, with a caption strip added. Nothing is drawn, retouched or generated.

| file | what it is |
|---|---|
| `first-assessment.md` | my notes before I read any earlier audit, unedited; SHA-256 `01ea2b1662bab79e46636a2f03726a430fa02d316ef0bca42930c42f61bbece7`. Parts of it are wrong; AUDIT.md says which |
| `anchors.md` | the scoring anchors, written before the phone, weak-scene, motion and cost results |
| `old-findings.md` | the earlier audits' findings and what became of them on this build |
| `01` to `24`, `.jpg` | the pictures the documents use |
| `prototypes/` | directions A and B, and the graphics study, as scripts that are laid over the unchanged page |
| `tools/` | the runner and its two in-page parts |

## Commands

From the repository's root, after `npm ci`. One at a time; nothing else may use the machine's browser.

```
T=docs/ui-ux-audit-2026-12-31-dcf01b4/evidence/tools/run.js
node $T phases                    # F-01, F-05: the eight phase views today
node $T phases C                  # the same under the recommended version (A with one heading); also A and B
node $T frame                     # PR 1's acceptance test (E-32) on today's page; it fails
node $T frame PR1                 # the same with PR 1's camera alone; also laptop (1280 x 720) and phone as a third word
node $T assault                   # F-02: 08:45, 08:55, 09:00 under Play
node $T assault base phone        # F-03
node $T assault A-cam             # the ablations: the camera alone,
node $T assault A-names           #   the names alone (since the first run the objectives are named too)
node $T motion                    # F-10; also A, B, C. From 08:10 to 09:10
node $T day                       # F-02, F-05: Play from 07:00 to 15:00; also A, B, C
node $T eyes                      # F-18, F-19, F-21, F-27
node $T dossier                   # F-15, F-16
node $T card                      # F-29, F-30: the first card at twelve window sizes, and the reading keys
node $T tablet                    # F-13: five tablet sizes, the text open and folded; also PR1
node $T story                     # F-31: every minute, the headline against the action; with S also Play from 07:00 to 15:00
node $T graphics                  # the six views of GRAPHICS.md, draw calls, triangles, flicker, on today's page
node $T graphics G                # the same with the graphics study; G-woods also drops the seven woods without a source, G-land leaves out the light, troops and smoke
node $T reading                   # F-18, F-32: every five minutes, what cards and skeleton say under both readings
```

Run once more with this tool after the documents were written: `frame` (today and PR1, at all three sizes), `phases` (today, C), `assault` (today and C on both devices, A-cam, A-names), `motion` (today, B, C), `eyes`, `dossier`, `day` (C on the desktop, today on the phone). Distances came out within 7 units, blocks within
2 pixels, labels within 2 (A-names 3 more, the objectives), the motion, whole-day and `frame` figures the same.

`card`, `tablet`, `story` (today, S) and `reading` were run once each, and gave the numbers in the documents; the separate runs behind the same claims agree with them.

Each takes one to four minutes of software drawing and writes stills and a JSON file to a new temporary folder (or the one named as the fourth argument). Where Playwright's own
browser is not installed, set `AUSTERLITZ_CHROME` to one.

## The five journeys

Walk them by hand, at 1600 × 900 and at 390 × 844. Real clicks, keys or touch; no console.

**A. The assault.** 1. *Explore on my own*. 2. Press the phase *The Pratzen*. Where are Saint-Hilaire and Vandamme, which way do they go, who stands above them, where is the hill? 3. Press Play; watch to 09:30. Can you follow Saint-Hilaire the whole time? 4. Pause. Press ← twice, then
Play. Did the view stay? 5. Turn the view by hand, then press *Follow*. 6. At 08:55 compare *Study*, *Watch* and *Clean*.
**B. Every phase.** Press the ten phases in turn. For each: where on the screen is the fighting, and does the caption name something you can see? Then press *Begin* and step through the opening.
**C. The evidence.** 1. At 09:30 press Saint-Hilaire's name, then *Full dossier*. 2. Press the day track's 14:30, then *Back to 09:30*. 3. Scroll to *Where it is plotted, and on what*; open one cited page; come back. 4. Press the event under *Historical event*, then find your way back.
5. *Plans*, *Both*; then *Now*. Is the plan gone?
**D. Whose eyes?** At 04:00, 08:45 and 12:53 press *Eyes* twice. For each headquarters read the map, the caption, the whole *Now* tab, Napoleon's and Kutuzov's cards. Does anything tell a side the other's orders, or its next move?
**E. Maps and hands.** 1. With a formation selected press M three times: landscape, paper map, counters. 2. Drag, turn, zoom; click empty ground; press Esc. 3. Put the mouse away: reach Play, a phase, a formation and its dossier by Tab and Enter, and come back. 4. Turn the phone, or make the window
900 px wide. 5. Block cdnjs.cloudflare.com and reload; unblock and press *Reload*.

## Coverage

| journey or check | desktop 1600 × 900 | phone 390 × 844 | other sizes | not covered |
|---|---|---|---|---|
| First frame at 0, 10, 30 s | yes | 0 and 10 s | | public page: start-up only |
| Opening finished | yes, every second | yes, every 2 s | GitHub's `opening-*` frames | real time by eye |
| Opening skipped | by Finish | yes | | |
| A. The assault, 08:10 to 09:35: Play, pause, seek back, resume, drag, Follow | yes, every 1/30 s; the view holds through pause and seek, and Play goes on from it | 08:45 to 09:00 | | 1×, 2× and 4× outside the opening |
| Study, Watch, Clean at 08:55 | yes | Study | | |
| B. Every phase | all ten; Play from 07:00 to 15:00 measured without pictures | 08:45 and 10:30; prototypes 07:00 to 14:30; Play from 07:00 to 15:00 measured without pictures | | 15:00 to 18:00 in motion |
| C. Dossier, day track, cited page, plans | yes | | | the cited pages themselves; the phone's dossier beyond its sources sheet |
| D. Whose eyes | 04:00, 08:45, 12:53 | | | eye level; the French reading beyond 08:45 by eye (its cards and skeleton were counted every five minutes) |
| E. Landscape, counters, paper map | 08:45 with a selection | | | paper map in motion |
| Pan, turn, zoom, Follow back, stray click | yes | one tap test | | pinch, twist |
| Keyboard | full Tab round, 60 stops | | | a complete task by key alone |
| Failed start, recovery | CDN blocked, Reload; 3D switched off | | | context loss (GitHub's contrast job covers it) |
| Breakpoints | 1280 × 720, 1081 and 1079 × 768, 1024 × 768 | 360 × 740, 844 × 390, 667 × 375 and 915 × 412 for the first card; otherwise GitHub's frames only | 2560 × 1440, 820 × 1180, 721 and 719 × 900, 320 × 568 | |
| Contrast | GitHub's `check:contrast`, this build, passed | same | | contrast of names over moving ground |
| Screen reader, real phone, real GPU, real people | none | none | none | all |

## Limits of these numbers

- Drawn by software (SwiftShader). Positions, sizes, counts and the page's own clock are right; speed in frames a second is not measured and not claimed. Frame costs are given only
  as ratios on one machine.
- Chromium 159 here; the project's pinned browser is 141. GitHub's frames of this same page on 141 were compared by eye and agree.
- Screen speeds and jumps come from steps of a thirtieth of a second of the page's own time.
- One run each, unless the CSV says otherwise. Play on today's page was run from four starts, 08:10, 08:30, 08:40 and the 08:45 phase button. All end at 200 units; the distance on the way depends on the start (at 08:45: 200, 176, 147 and 141), and the documents say which run a number is from.
- Raw frames and traces, about 150 MB, are not in Git.

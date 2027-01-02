# The tablet's text folds: PR 5a of the roadmap of 1 January 2027 (#157)

What changed and why: `CHANGELOG.md`, the entry of #157. The finding: F-13 in `docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md`; the plan: `ROADMAP.md` beside it, PR 5a.

## Before and after, 08:45

Left `main` at `813e94a` (md5 `69bbe604612bcbc11b325e72c8b8bb03`), then this build (md5 `2e47cdf6800d4e24f944994c620fcb9b`) as it starts and opened. Chromium 159 with software drawing; no real tablet has shown it.

| window | picture |
|---|---|
| 768 x 1024 | ![](768.jpg) |
| 820 x 1180 | ![](820.jpg) |
| 1024 x 768 | ![](1024.jpg) |

## What it gains

At the first minute of the eight phases from 07:00 to 14:30. "Clear map" is the largest clear rectangle over the window; "in sight" counts the formations of each phase's fight (the audit's list, 46 in all) that stand on the map clear of every panel.

| window | clear map, was | is | the plan's line | in sight, was | is |
|---|---|---|---|---|---|
| 768 x 1024 | 28% | 66% | 65% | 16 | 32 |
| 820 x 1180 | 33% | 70% | 65% | 16 | 30 |
| 721 x 900 | 24% | 61% | 60% | 15 | 31 |
| 1024 x 768 | 36% | 55.5% | 55% | 28 | 39 |
| 1079 x 768 | 38% | 55.6% | 55% | 29 | 40 |

The formations still out of sight stand outside the picture, not under a panel: aiming the camera at the fight is the roadmap's PR 1.

## Run it again

```
node tools/post-audit/blocks.js --only tabfold                  the live block: five sizes, the fold, every panel, a finger
node tools/post-audit/tabfold-mutate.js --set live|css|runtime  the negative controls
```

## Found, and left as it was

- **Watch at 768 px wide**: the row under the map is wider than the window, and the four speed buttons run off its right edge. `main` has the same. Not part of this pull request.
- At 768 px the paper map's "2 km" under the scale bar is cut by the window's edge, and an open dossier overlaps the Study, Watch and Clean switch. `main` has both.

# PR 5 of the December 2026 roadmap: small windows and phones

Evidence for the draft pull request. Presentation only: every guarded declaration is identical (`check:data`). The findings are MA-19 and MA-20 in
[`docs/audit-2026-12/AUDIT.md`](../audit-2026-12/AUDIT.md) and UA-07 and UA-14 in [`docs/UX_ART_AUDIT.md`](../UX_ART_AUDIT.md); the plan is PR 5 in
[`ROADMAP.md`](../audit-2026-12/ROADMAP.md); decisions 223-234 ([`docs/STEP6_SPEC.md`](../STEP6_SPEC.md)) hold but where parts 2 and 3 say otherwise.

[`captures/`](captures): matched, before on the left, after on the right. [`records/`](records): the measures.

**Where every number here comes from:** headless Chromium 159 with **software WebGL** (SwiftShader), Linux, 4 cores; not the pinned Chromium 141. A phone is
Chromium's emulation. GitHub's run, on the pinned browser, is the official one. No real phone and no real small screen was used.

| | Before (`main` at `d86a00f`, #122 merged) | This build |
|---|---|---|
| `austerlitz-command-map.html` | 3,303,241 bytes, md5 `386ffcb8b33233951f0ea9edf7123b6e` | 3,320,922 bytes, md5 `07c15aec39b301439bc248b96b81ed6f` |

## 1. The map's share of a small window

The share is the audit's measure: the largest clear rectangle (`landFreeRect`) over the window (`docs/audit-2026-12/evidence/walk-scripts/j3.js`). Beside it the
harness's "unobstructed" figure, which counts every uncovered pixel. By real clicks, `tools/post-audit/small-windows.js`.

| State | 800 x 450, before | after | unobstructed | 1024 x 600, before | after | unobstructed |
|---|---|---|---|---|---|---|
| **Study at 09:00** | **18.0%** | **53.2%** | 46.0 → 68.1 | **31.4%** | **64.0%** | 53.7 → 76.0 |
| Study at 04:00 | 18.0% | 53.2% | 46.0 → 68.1 | 31.4% | 64.0% | 53.7 → 76.0 |
| the welcome | 44.4% | 64.1% | | 58.1% | 72.5% | |
| the paper map | 18.0% | 50.1% | | 31.4% | 64.0% | |
| the Layers open | 7.7% | 35.7% | | 13.6% | 48.0% | |
| the Panels open | 3.7% | 32.6% | | 16.9% | 45.3% | |
| a dossier open | 23.6% | 31.7% | | 37.0% | 44.4% | |
| the tour | 10.2% | 31.3% | | 25.8% | 47.1% | |
| **Watch** | 70.0% | **63.1%** | | 77.5% | **74.9%** | |
| Clean | 70.0% | 70.0% | | 77.5% | 77.5% | |

The audit's 18% and 31% are confirmed. The bar was 45% in Study at both windows.

**Watch gives a little of the map back, on purpose.** Its timeline ran off the window's right edge before: at 800 px two of the four speeds and the north could not be
reached. What one row cannot hold now takes a second, so the timeline there is 124 px tall and not 92 (109 at 1024 px). In Study it stays the 91 px it was.

What changed: Study's phase card is the phone's sheet, the same element and the same code, closed to its title; its grip opens it whole, by pointer, finger, Enter or Space. The
tools and the presentation switch stand behind the phone's Menu. The sheet and the Menu never stand open together. The timeline, the rail, the dossier and the framing of
the views are those these windows had. The range is one query, 720.02 to 1079.98 px by 430.02 to 600.98 px, in `app.js` (`SMALL_Q`) and `style.css`.

**How many presses each feature is away**, in Study at 09:00, the same at both windows (`tools/visual/phone-measure.js`):

| Feature | Before | After |
|---|---|---|
| play, the clock, the phases, Follow, help, the events, "Whose eyes?", the speeds | 0 | 0 |
| the presentation switch, the Layers, the paper map, the Panels, the vantages, the tour | 0 | 1 (the Menu) |
| the sources sheet | 1 | 2 |

In Watch the Layers, the paper map, the Panels, the vantages and the tour go from 1 press to 2, and the sources from 2 to 3. In every state measured no feature is more than one press further than it was;
the live block `smallwin` holds that against the old figures, and that everything counted as standing behind the Menu stands in it.

**Resizing.** Twelve crossings of the range's four edges, both ways, while the clock plays, with the focus on the grip, the Menu's button and a tool: after each the clock still
runs, the layout is that window's own, and the focus is on a control that is shown.

**Already there and left alone.** The timeline's narrowest act and phase names end in an ellipsis in these windows ("The Pratze…", "Sok…"), as before: five at 800 px, four at 1024 px, the same ones; nothing else is cut. An open sheet covers most of an
800 x 450 window (it is the text, opened on purpose); the rest of the text scrolls. At 1024 x 768 (outside the range) the open Layers panel lies over the tools, as before.

## 2. A phone's counters

The share of the free map under the counters and their name plates (the audit's `j12.js`), the camera's glide finished. n: the counters drawn.

| Phone | Map | Hour | Before | n | After | n |
|---|---|---|---|---|---|---|
| 390 x 844 | Landscape with counters | 04:00 | 32.8% | 7 | **20.3%** | 14 |
| | | 09:00 | 25.1% | 5 | **11.0%** | 7 |
| | | 16:00 | 24.3% | 5 | **6.1%** | 5 |
| 390 x 844 | paper map | 04:00 | 47.5% | 11 | **20.3%** | 14 |
| | | 09:00 | 41.2% | 9 | **24.6%** | 14 |
| | | 16:00 | 45.4% | 11 | **16.3%** | 14 |
| 844 x 390 | Landscape with counters | 04:00 | 39.5% | 7 | 18.0% | 13 |
| | | 09:00 | 21.9% | 6 | 22.3% | 14 |
| | | 16:00 | 40.8% | 8 | 18.4% | 10 |
| 844 x 390 | paper map | 04:00 | 17.0% | 4 | 12.8% | 13 |
| | | 09:00 | 35.7% | 5 | 21.3% | 13 |
| | | 16:00 | 28.2% | 6 | 18.6% | 14 |

Every figure is at or under 25%, the paper map too, and more counters are drawn: the room the names took goes to formations that had been left out. The brief's own figures for the
old build (35, 25, 24 and 48, 41, 45; 34, 22, 41 sideways) are confirmed within three points but for 844 x 390 at 04:00, 39.5% here where the audit read 34%.

**Which counters are named.** The selected one; for each live event, each formation it names, or the corps drawn in its place (a headquarters only when the event names it); and the one focused or
hovered. Live is the Landscape's own rule (`MLT.LIVE`). Each counter keeps its side, arm, size mark, nation, grade letter and status, its whole spoken name, and a press target of at least 24 x 24 px.

> **Put to the owner with the captures, and kept as built on 25 December 2026.** With names shown only by this rule, at 04:00 one counter of 14 is named on the 390 px phone (III Corps, by Friant's march, the one live event). A visitor
> tells the others apart by side, arm, size and nation, and by a tap. That is the rule as asked for; the captures `phone-390x844-*-0400.jpg` show what it costs.

A tap opens the dossier, whose title is the formation's name. On an upright phone the dossier's sheet can cover the counter just tapped, since a tap does not move the camera; the name is then
read in the sheet, and on the map once it is closed only by the rule.

## 3. A phone's events

One event's words at a time, on all three maps: the event that leads the caption (`leadEvent`), or the one a visitor has opened. The others keep their mark. The marks were about 4 px across on a phone's paper
map and hidden behind the words; they are now at least 28 px, in the side's deep tone on the paper map. A tap on one opens its event. Where several stand under one finger (three
at Stare Vinohrady at noon) the timeline's own chooser asks which.

Under "Whose eyes?" neither a name nor an event's words tell what the chosen headquarters does not know: checked every 20 minutes of the day on the three maps under both.

## 4. The phone held sideways

844 x 390 has parts 2 and 3; its layout stays decision 226's. Every existing check of that size stays inside its limits (section 5), so the condition is met. It is told by a short window under a finger; a
desktop's short window has a mouse and keeps every name.

## 5. Limits and baselines, old build against new in the same browser

Framing: the map items inside the free area (a floor). Drops: the items with no room (a ceiling). None of these limits needed to move.

| Case | Framing: limit | before | after | Drops: limit | before | after | Unobstructed: limit | before | after |
|---|---|---|---|---|---|---|---|---|---|
| `phone-390-first` | 13 | 13 | 13 | 9 | 9 | 9 | .540 | .5403 | .5403 |
| `phone-390-explore` | 6 | 7 | 7 | 2 | 2 | 2 | .652 | .6576 | .6576 |
| `phone-390-dossier` | 5 | 5 | 5 | 1 | 1 | 1 | .315 | .3151 | .3151 |
| `phone-390-watch` | 8 | 8 | 8 | 2 | 2 | 2 | .817 | .8171 | .8171 |
| `phone-390-layers` | 2 | 2 | 2 | 0 | 0 | 0 | .310 | .3106 | .3106 |
| `phone-360-explore` | 4 | 5 | 5 | 3 | 3 | 3 | .625 | .6300 | .6300 |
| `phone-430-explore` | 7 | 7 | 7 | 2 | 2 | 2 | .685 | .6896 | .6896 |
| `phone-844x390-explore` | 8 | 8 | 8 | 4 | 4 | 4 | .687 | .6903 | .6903 |
| `phone-402x714-explore` | 6 | 6 | 6 | 2 | 2 | 2 | .585 | .5907 | .5907 |
| `phone-390-paper` | 11 | 11 | **21** | 17 | 15 | **11** | .652 | .6576 | .6576 |
| `zoom-320x256-explore` | 1 | 1 | 1 | 4 | 4 | 4 | .453 | .4531 | .4531 |
| `zoom-400x225-explore` | 0 | 0 | 0 | 6 | 6 | 6 | .386 | .3860 | .3860 |

**The motion block's phone runs** (`tools/ux-step5/motion-paper.js --view phone`), no baseline touched:

| Run | | Baseline | Before | After |
|---|---|---|---|---|
| `phone-pan` by a finger | formations drawn, of 696 in view | at least 257 | 275 | **479** |
| | longest hidden | at most 1,367 ms | 1,367 | **667** |
| | jumps, pops | (outside the 16 counted runs) | 1, 57 | 3, 41 |
| `phone-long`, 09:00 to 12:00 played | longest a formation is hidden for want of room | under 30 battle minutes | 18.3 | **8.3** |
| | the formations a live event names, while its words show | recorded | 485 of 1,023 | 361 of 530 |

**No formation is on the phone's screen for less of the time.** In the three hours played, all fourteen counters are drawn for a larger share than before:

| | Before | After | | Before | After |
|---|---|---|---|---|---|
| IV Corps | 79% | 87% | IV Column | 57% | 75% |
| III Corps | 67% | 90% | Constantine's Guard | 44% | 84% |
| V Corps | 56% | 91% | Imperial Headquarters | 54% | 75% |
| the Cavalry Reserve | 38% | 70% | the Grenadiers | 19% | 75% |
| I Corps | 70% | 88% | the Allied headquarters | 48% | 79% |
| the Imperial Guard | 42% | 83% | Buxhowden | 65% | 87% |
| Bagration | 53% | 82% | Liechtenstein's cavalry | 29% | 71% |

**Two existing checks asked for the old layout. Their question changed, not their limits, on the owner's word of 25 December 2026 ("Go with your recommendations for all."). GitHub's self-test had failed on these two lines and on nothing else, in three runs.

1. **`ux2`'s phone part.** While the clock plays from 08:40 to 09:05 it counts how often a formation that a live event names stands on the phone's screen, and asks for at least 30 such readings (10 in `check:selftest`) so that the run proves something.
   It counted a formation only while *its event's words* were drawn: with one event's words at a time it found 2, where the old build gave 154. On a phone it now counts while the event is *live*, whether its words or only its mark is drawn. **Both builds give 277 of 277 drawn.** The limits, 30 (10) and 90%, are as they were.
   The part's other figure improves: plates over the formations' box at most 25.3% → 9.6%, median 17.4% → 7.8% (limits 40% and 22%).
2. **The narrow layout at 800 x 450 with the Panels open** (CL-UX-18). It asked for the tools and the text card on screen together, neither over the other. In this window the tools stand behind the Menu. It now presses the Menu's button and asks the same of the button and of the tools it opens:
   shown, whole on the window, every one of the twelve pressable, clear of the card, the Panels and the timeline. Where the tools are not behind the Menu the check is as it was, and the old build passes it.

`tools/post-audit/small-older.js` runs both on this page, which passes, and on four broken ones, which fail: the tools over the timeline, the card over the Panels and the Menu, the vantages gone, and no formation's name drawn (0 of 277).

## 6. The two new fixed views and their limits

`small-800x450` and `small-1024x600`, Study at 09:00, in `check:visual`. As measured on GitHub's browser (Chromium 141), rounded down to 0.1 point; accepted by the owner on 25 December 2026.

| Case | Drops, at most | Unobstructed, at least | at 1280 x 720 after a resize | The map's share, at least (measured) | Old build's share |
|---|---|---|---|---|---|
| `small-800x450` | 16 (16) | 0.681 (0.6814) | 0.629 (0.6291) | 0.531 (0.5319) | 0.180 |
| `small-1024x600` | 10 (10) | 0.760 (0.7600) | 0.629 (0.6291) | 0.640 (0.6404) | 0.314 |

GitHub's first full run failed on four of the limits as first set, and the owner agreed to these figures the same day. Three had been taken from the browser here (Chromium 159), which reads slightly more: 15 drops at 800 x 450, 0.6301 after the resize in both.
The fourth, the share of 0.532 at 800 x 450, was a rounding error: both browsers read 0.5319, rounded up and not down.
The one label more that finds no room on GitHub's browser is the Russian Guard cavalry's name.

## 7. The desktop is identical

`tools/post-audit/desktop-same.js`: both builds in 45 states each (the welcome; Study, Watch and Clean on the three maps at four hours; two dossiers, the Layers, the Panels, the tour, the opening, a counter hovered and one focused):
every element's box, text, attributes and computed style, every map item, every event mark, and the screenshot in seven of the states.

| Window | States | Elements | Map items | Event marks | Different |
|---|---|---|---|---|---|
| 1080 x 450 | 45 | 40,731 | 1,070 | 1,170 | none |
| 1080 x 720 | 45 | 40,731 | 1,004 | 1,170 | none |
| 1280 x 720 | 45 | 40,731 | 1,044 | 1,170 | none |
| 1440 x 900 | 45 | 40,731 | 1,039 | 1,170 | none |
| 1920 x 1080 | 45 | 40,731 | 1,115 | 1,170 | none |

The pictures: 0 pixels differ in 29 of the 35; in the other six 6 to 13 pixels, by at most 2 of 255, which is the software drawing's own (the old build compared with itself gives the same kind of difference).
[`records/desktop-same.txt`](records/desktop-same.txt).

## 8. New checks, and each shown to fail

- `smallwin` (`tools/visual/smallwin.js`): section 1, at both windows, by clicks, keys and taps; the edges crossed while it plays.
- `phonemap` (`tools/visual/phonemap.js`): sections 2 to 4: the cover at three hours on both maps upright and sideways; each name against the rule worked out from the data; every counter's parts, spoken name and target;
  one event's words every ten minutes of the day and in every frame of three Plays; a tap on every mark; the readings; the tap, the hover and the keyboard's focus; the phone turned eight times while it plays.
- Both run in `check:selftest` and `check:visual`. Rules in `css-test.js` (four blocks) and dry runs in `runtime-test.js` (four).
- `tools/post-audit/small-mutate.js` breaks each guarded thing on a copy: 19 for `smallwin`, 21 for `phonemap`, 11 for `css-test.js` and 9 for `runtime-test.js`, 60 in all. Each fails the check it should, and the page as it is passes all four sets.

## 9. The commits, and taking one out

| Commit | What |
|---|---|
| 1 | small windows, with their live block and two fixed views |
| 2 | groundwork: one name for "a phone's map"; nothing changes on screen |
| 3 | part 2, the counters |
| 4 | part 3, the events |
| 5 | part 4, the phone held sideways |
| 6 | the live block `phonemap`, the negative controls and the desktop's comparison |
| 7 | the records |
| 8 | the two older checks' question (section 5) and the owner's answers |
| 9 | the two new views' limits as GitHub's browser measures them (section 6) |

Each of parts 1 to 4 was reverted alone on a scratch copy: git takes it out without a conflict, the page it leaves equals a fresh build, and `css-test.js` passes. The live block that guards the part then fails,
as it should, until its checks are taken out too.

## 10. The tablet's window, 1024 x 768 (not built)

Measured on a copy whose range was stretched to 800 px of height: Study's clear rectangle would go from 36.0% of the window to **69.9%** (the paper map the same, the Layers open 15.6% to 52.4%, unobstructed 54.5% to 81.3%), and nothing overlaps.
The price is the same as in the small windows, the phase text closed to its title and the tools one press further, on a screen that has room to show both; so it is a choice, not a repair.

## 11. What was not verified

- Nothing was looked at on a real phone, tablet or small laptop, and by no person.
- Chromium 141 is not on this machine; GitHub's runs are the official ones.

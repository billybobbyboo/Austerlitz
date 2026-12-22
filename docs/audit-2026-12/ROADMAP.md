# Austerlitz command map: the next two weeks

Written 22 December 2026 against `main` at [`92e05b8`](https://github.com/billybobbyboo/Austerlitz/tree/92e05b844b0b2e656807b81814dd97997fe6eb9a). Finding numbers (MA-…) are in [AUDIT.md](AUDIT.md); every measurement is a row in [EVIDENCE.csv](EVIDENCE.csv). The prompts are in [NEXT-PROMPTS.txt](NEXT-PROMPTS.txt).

## The answer

Spend the first week on **truth and clarity**, the second on **reach**.

- **Seven days, 20 instructions:** the opening says what the evidence supports; the ground is drawn cleanly; the headline names the event you are watching; a reader can get from a formation to its source and back.
- **Fourteen days, 30 instructions:** the above, plus a paper map that fills its frame and a layout that works on small windows and phones.
- **Later, only if you want it:** one visual experiment, evening evidence, the landmark model, sound.

Calendar time is not the limit. Your last five interface PRs (#111, #112, #113, #115, #116) went from first opened to last merged in 3.3 days, at a median of 6.3 hours each. The limits are your attention, and a visual check that takes about three hours.

## What happens to the inherited steps 6 to 9

| Inherited step | Decision | Why |
|---|---|---|
| 6. Mid-width layout, phone counters (UA-07, UA-14) | **Keep, move back** to PR 5 | The need is real: Study leaves 18% of an 800 × 450 window for the map, against a 45% target. But it trips the most checks of anything here, and it would polish a layout around an opening that is partly wrong |
| 7. Reading and sources (UA-10, UA-11, UA-16) | **Split.** Dossier and sources become PR 3. The Now tab's order joins PR 2 | The Now tab change is small. The dossier is the enthusiast's whole journey |
| 8. Overview edge and relief (UA-09) | **Replace** | The hard rectangle is mostly a depth-precision fault, fixed in one line (PR 2). I built the relief tint and rejected it: it lights up two knolls, not a plateau |
| 9. Optional art and sound (UA-20) | **Retire from this plan** | Nothing here needs a paid asset. See "Later" |
| New: evidence corrections | **First** | Your own priority order puts history above everything else |
| New: paper map framed on the battle | **Add** as PR 4 | A better option than any Step 5 tested: 1.61 times the scale |

## Sequence

```
Day 1   PR 1 Evidence first ──────┐
Day 1   PR 2 Clean ground ────────┤ build in parallel, merge one at a time
Day 3   PR 0 Records ─────────────┘
Day 4   PR 3 The source trail
Day 5   device run · blind test · history review
Day 7   ── RELEASE A: audit, fix, publish ──
Day 8   PR 4 The paper map framed
Day 10  PR 5 Small windows and phones
Day 12  device run · technical review of PR 5
Day 14  ── RELEASE B: audit, fix, publish ──
```

**Critical path:** PR 1 → PR 2 → PR 3 → Release A → PR 5 → Release B. PR 0 and PR 4 can slip without holding anything up.

**Why merges are serial.** Every PR rebuilds the same 3.1 MB HTML file and moves the same recorded hash. Two sessions can build at once, but the second must merge `main`, rebuild and re-run its checks before it merges. PR 1 (`analysis.js`, `data.js`, `narrative.js`) and PR 2 (`app.js`, `style.css`) barely overlap in source. PR 2 and PR 3 both edit `app.js` heavily, so run them one after the other.

## The pull requests

Effort is an estimate: S is one working session, M is one to two, L is two or more. "Checks" is machine time. "You" is your own time.

**Done, for every PR,** means: its acceptance lines tested on the final build; the full check list passed, including a full visual run on that exact build; `CHANGELOG.md` saying what changed and what stays uncertain; matched before-and-after captures; and your word to merge.

### PR 1. Evidence first

| | |
|---|---|
| **Outcome** | Nothing in the opening, the act lines or the plateau story contradicts the project's own register, and the check that protects the data cannot be bypassed |
| **Fixes** | MA-01, MA-02, MA-06, MA-25, MA-26; the four opening texts and ten phase ledes of MA-04 |
| **In scope** | Exact wording for nine passages (decision D1). Claims recorded for the 4 opening texts and 10 ledes. `check:data` fails on a second declaration of, or an assignment to, any guarded name |
| **Not in scope** | Any track, anchor, strength, grade or timing. Kamensky's early turn (MA-07). Interface changes |
| **Files** | `analysis.js` (`TOUR[3].x`, `TOUR[6].x`, `ANALYSIS[#cut].text`, `EVENTS[#buxhowden-blind].why`, `EVENTS[#columns-move].dispute`, `ACTS[#strike].line`, `ACTS[#advance].line`); `data.js` (`SOURCE_NOTE.body[5]`, `prz` track 1's timing note); `narrative.js`; `tools/visual/data-invariance.js`; `tools/visual/ux2.js` and `ux3.js` (the 15 s wait) |
| **Must hold** | Every position, time and strength byte-identical. Every changed declaration listed with before, after and source. The `check:data` reference moved once, deliberately |
| **Needs first** | D1 |
| **Effort** | S. Checks: about 1 h, then 3 h for `check:visual`. You: 40 min, mostly reading nine passages against their sources |
| **Model** | The lead model, high effort. A second model reads the wording before release |
| **Accept when** | None of the nine passages says "about noon" without a named source. The four texts that date the III Column's march name Stutterheim's "about nine". 0 of 4 opening texts and 0 of 10 ledes unchecked. Both bypass mutations fail `check:data` |
| **Roll back** | Revert the merge; the previous reference build is in `archive/` |

### PR 2. Clean ground, right headline

| | |
|---|---|
| **Outcome** | The ground, ponds and roads are drawn whole, and the words on screen are about the thing you are watching |
| **Fixes** | MA-10, MA-11, MA-14, MA-18, MA-23; the presentation half of MA-03; MA-21 in the opening only |
| **In scope** | A 24-bit depth buffer for the scene target. The phase's own event leads the caption and Now tab. The rail lands on whole minutes. The plateau figure rounded, with its losses caveat always visible after 08:45. Phase time and title first in the Now tab. From 1080 px wide, the opening's text moves into the empty rail. In the opening only, just the formations in the action are named, on both sides. A reversed order for the device route |
| **Not in scope** | Relief tint, edge feathering, label tiers, any event's hour or window |
| **Files** | `app.js`: `makeRT` (3676), `liveEvents` consumers `paintSituation` (8122) and `goToEventAt` (8499), `toClock` (8352), `plateauStrength` display (8139). `shell.html` 65-74. `style.css` `#tourbar` (555-559, 641, 668, 1026) |
| **Must hold** | `check:data` identical. `EVENTS` untouched: the lead table is presentation. `liveEvents` itself is a guarded declaration, so choose the lead in its callers. The opening's words, keys and focus order |
| **Needs first** | Nothing. PR 1 first if both are ready |
| **Effort** | S to M. Checks: 1 h, then 3 h. You: 30 min and one hardware look |
| **Model** | The lead model, high effort |
| **Accept when** | At the Overview and Play's own camera, no saw-tooth on either mere and no inner rectangle. "Saint-Hilaire and Vandamme climb the slope" leads 08:45 to 08:59. Every rail press gives a whole minute. The phase title sits within 150 px of the tab bar. In no opening step does the card cover a formation the step names |
| **Watch** | Roads get brighter once they stop breaking up. If they now read as arrows, darken them in `LAND_COL` and say so |
| **Roll back** | Revert. Each part is its own commit, so one can go alone |

### PR 0. Records and housekeeping (no change to the product)

| | |
|---|---|
| **Outcome** | Every later session starts cheaper, and no record contradicts the repository |
| **Fixes** | MA-30, part of MA-31 |
| **In scope** | `CLAUDE.md` cut from 170 KB to at most 20 KB: rules, layout, commands. Its history moves to `docs/HISTORY.md` word for word. Stale counts and "draft" labels corrected. Counts generated from the manifest, not typed. A root `index.html` that opens the map. One CI run per commit instead of two, with `npm ci` |
| **Not in scope** | Rewriting history, deleting evidence |
| **Effort** | S. Checks: 5 min. You: 15 min and decisions D5 and D6 |
| **Model** | The lead model, medium effort |
| **Accept when** | Every rule in today's file is in the new one or in a file it names. `README.md` says 360, not 351. The public root opens the map. One push starts one check run |

### PR 3. The source trail

| | |
|---|---|
| **Outcome** | From a formation on the map to the reason it stands there, to the page that says so, and back to the same minute and camera |
| **Fixes** | MA-05, MA-17 |
| **In scope** | The day-track at the top of the full dossier. Four sections with a sticky index: Now, Its day, Strength and dress, Sources. Wide values under their labels. Links from each cited work to the page image the register already records. One plain line on every position: which source fixes it, or "No source is named for this position; it is this map's plot" |
| **Not in scope** | Finding sources for the 181 positions (that is research). New claims |
| **Files** | `app.js` 8898 (dossier order), `daytrack`, `srcButton`, `claimsIndex` (9665), `claimDetail`; `style.css`; a generated link table read from `docs/*/readings.md` at build time |
| **Must hold** | `check:data` identical. "How this is sourced" visible without scrolling (self-test 226). Focus returns to its opener. No link that the register does not already hold |
| **Needs first** | PR 2 merged. Decision D3 |
| **Effort** | M. Checks: 1 h, then 3 h. You: 45 min |
| **Model** | The lead model, high effort |
| **Accept when** | At 1280 × 720 the day-track is inside the first screen of the full dossier (it is 8.6 screens down). Every cited work with a registered page has a working link. Every one of the 181 positions shows its basis line. Clock, camera and selection are unchanged after opening a source and coming back |
| **Roll back** | Revert |

### PR 4. The paper map, framed on the battle

| | |
|---|---|
| **Outcome** | The paper map opens as a battle plan that fills its frame, not a small tilted square in a margin |
| **Fixes** | MA-16, MA-32 |
| **In scope** | Frame the plan on where formations stand between 07:30 and 15:30. Clip the sheet at the neatline. Letter the Pratzen Heights and the Goldbach straight after the counters. Re-measure the paper motion runs |
| **Not in scope** | Rotating the map: north stays up. Counters, cartouche, lettering order |
| **Files** | `app.js` `MAPCAM.frameField` and `fieldExt` (5174-5187), `plateFrame` (5244), `plateSync`; `tools/visual/thresholds.js` paper runs |
| **Needs first** | Decision D4: it changes the framing of decisions 25 and 238 |
| **Effort** | S to M. Checks: 1 h, then 3 h. You: 20 min and one word on the re-measured baselines |
| **Accept when** | At least 1.5 times today's scale at 1600 × 900 and 1280 × 720. At least 8 of 12 villages on average over 08:45, 09:30, 13:00 and 16:00 at 1600 × 900, and 6 at 1280 × 720. The Pratzen Heights and the Goldbach lettered at every hour. No village lettered twice. Nothing drawn outside the neatline. North within 0.5° |
| **Stop if** | Any named formation leaves the frame between 07:30 and 15:30 |

### PR 5. Small windows and phones

| | |
|---|---|
| **Outcome** | The battle stays visible on a laptop split-screen, a tablet and a phone |
| **Fixes** | MA-19, MA-20 |
| **In scope** | Below 1080 px wide and under 600 px tall, the phone's bottom sheet, closed to its title line. On a phone, counters without name plates except the selection and the live event's formations; one full event label at a time |
| **Not in scope** | A new phone design. Removing features |
| **Files** | `style.css` 617-737 and 1101; `app.js` `PHONE_Q`, `syncPhone`, `setDSheet`; `thresholds.js` 131-264 |
| **Needs first** | PR 2 and PR 3 merged |
| **Effort** | L. Checks: 1 h, then 3 h, probably twice. You: 60 min and an iPhone run |
| **Model** | The lead model, high effort. Another vendor's model reviews this one if you use a second |
| **Accept when** | Study leaves at least 45% of the window for the map at 800 × 450 and 1024 × 600. Counters cover at most 25% of a 390 px phone's map at 04:00, 09:00 and 16:00. No feature further than one press away than it is now |
| **Stop if** | Any existing phone case needs a lower limit. Bring it to the owner |

## Two cut lines

**If week one runs short, cut in this order:** the opening card's move (PR 2), PR 0, the sticky index (PR 3). Never cut PR 1, the depth fix, the headline or the release audit.

**If week two runs short:** ship PR 4 and leave PR 5 for week three. Half a responsive layout is worse than none.

## Your instruction budget

One instruction is one message from you to any tool. Merges are clicks, so they are not counted, but your time for them is.

| | 7 days | 14 days |
|---|---:|---:|
| This audit, and filing it as a pull request | 2 | 2 |
| Answer the decisions, one message | 1 | 1 |
| PR 1: send, reply to review | 2 | 2 |
| PR 2: send, reply | 2 | 2 |
| PR 0: send | 1 | 1 |
| PR 3: send, two replies | 3 | 3 |
| Device runs: paste the reports | 1 | 2 |
| History and product review: send, pass on the findings | 2 | 2 |
| Blind test: paste the results | 1 | 1 |
| PR 4: send, reply on baselines | – | 2 |
| PR 5: send, two replies | – | 3 |
| Technical review of PR 5: send, pass on | – | 2 |
| Final release audit: send, one fix round | 2 | 2 |
| **Planned** | **17** | **25** |
| Reserve for retries, failed CI and surprises | 3 | 5 |
| **Total** | **20** | **30** |

The reserve is not padding. Since 14 November, 13 of the 38 failed check runs were one timeout that was not the build's fault, and each risks a "please look at this" message from you. PR 1 removes it.

**Your own time**

| | 7 days | 14 days |
|---|---:|---:|
| Read this audit, answer the decisions | 1 h 15 | 1 h 15 |
| Review and merge PRs 0 to 3 | 2 h 10 | 2 h 10 |
| Review and merge PRs 4 and 5 | – | 1 h 20 |
| Device runs, desktop and iPhone | 50 min | 1 h 40 |
| Blind test, eight people | 2 h 30 | 2 h 30 |
| Handling the outside reviews | 30 min | 1 h |
| Release audits and publishing | 45 min | 1 h 15 |
| **Total** | **8 h** | **11 h 10** |

**One model or three?** The lead model alone can do all of this: 15 planned instructions in week one, 21 in two. The history reviewer is worth its two. The error in MA-01 is in a sentence every newcomer reads, and it survived several AI audits because each filed it as "unchecked" and none opened the source. A reader who starts from the sources, not from the code, is the cure. The technical reviewer is worth its two only on PR 5, where the checks are weakest. I would not use three models on PRs 1 to 4.

**Is 20 to 30 right?** For this scope, yes. Doubling it would buy the visual experiment and evening research, not a better release. Cutting it to 12 still delivers PRs 1 and 2, a device run and the release audit.

## The visual experiment (not run, not in either plan)

One controlled comparison between two vendors' models: same commit, same scene (the assault, 08:45 to 09:00), same materials, two hours each, separate branches. The brief is in [NEXT-PROMPTS.txt](NEXT-PROMPTS.txt). It costs about five instructions: two briefs, one scoring message, two for integration. That does not fit the 30 unless PR 5 goes. My advice is to run it after Release B, when the ground and headline faults no longer blur the result.

Score each entry blind, from numbered captures and a 60-second recording:

| Criterion | Weight | 1 | 3 | 5 |
|---|---:|---|---|---|
| Can you say who is attacking whom, within 10 seconds? | 30 | No | With the caption | From the picture |
| Can you follow Saint-Hilaire from 08:45 to 09:15? | 25 | Lost | Lost once | Never lost |
| Is certainty still honest: grades, "derived", disputes? | 20 | Weaker than now | Same | Clearer than now |
| Would it hang in a museum? | 15 | No | As good as now | Clearly better |
| Frame time on your desktop and iPhone | 10 | Breaks a limit | Within | As fast as now |

An entry that changes data, breaks a check or adds a runtime scores nothing. One owner integrates: the lead model, in a fresh session, taking the winner's change and nothing from the loser unless you name it.

## Later

| Idea | Verdict |
|---|---|
| Evening, 15:26 to 18:00: almost no events, nothing moves after 17:01 | **Research first.** Invented movement would be worse than stillness. Until then, say "held as last plotted" |
| Soften the true edge of the modelled field at the Overview (rest of UA-09) | **After Release B.** About one instruction; colours only, never the land-cover data |
| Kamensky turns before any Frenchman is on the crest (MA-07) | **Data task** after Release A. Moves a track, so motion baselines move too |
| "Whose eyes?" hides the enemy, but captions and event labels give him away (MA-13) | **Next after Release B.** Presentation only, about two instructions |
| Uncertainty drawn by default (MA-08) | **Test it** in the blind test before spending a PR |
| Sokolnitz Castle as a landmark | **Native Three.js, later.** The evidence is a ground plan of 1825 and one sentence of 1837, not a view of 1805 |
| Move the checks to a current browser | **When you next move the pin.** Your checks run on Chromium 141; I ran them on 159. Three test faults need fixing first, none in the map: a console message, a style comparison and a 45 MB message ([AUDIT.md](AUDIT.md), section 9). Then 11 label-visibility limits need measuring again. About one instruction, plus your word on each limit that moves |
| Strip comments from the shipped file, embed three.js | **Your decision D7.** Saves about 214 KB compressed, costs 149 KB, and removes the one outside dependency |
| Real integrated-graphics laptop | **When you can borrow one.** Never measured, though decision 138 names it |
| Paid models, generated video, ambient sound | **Cut.** None helps anyone follow the battle |

## Decisions I need

Each has a default. "Defaults for all" is a complete answer.

| | Decision | Default | If you say no |
|---|---|---|---|
| **D1** | Approve the nine replacement passages in Prompt 1 | Yes | PR 1 keeps the guard fix only, and the opening stays wrong |
| **D2** | Order: evidence before the visible fixes | Yes | Send Prompt 2 first; nothing breaks |
| **D3** | Say plainly, on each position, that no source is named for it | Yes | PR 3 keeps the links and drops the line |
| **D4** | Reopen the paper map's framing (decisions 25, 238) | Yes | PR 4 goes; week two is PR 5 alone |
| **D5** | Split `CLAUDE.md` | Yes | Every session keeps loading about 45,000 tokens of it |
| **D6** | Licence for code, data and text. The repository is public with none | Choose before Release B; I have no default | Others may look but not reuse |
| **D7** | Strip comments and embed three.js | Not now | – |

Only D1 to D4 affect the first week or the plan's shape.

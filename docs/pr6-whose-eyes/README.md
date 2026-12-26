# PR 6 of the December 2026 roadmap: "Whose eyes?" keeps the enemy's secrets

Evidence for the draft pull request. Presentation only: every guarded declaration is identical (`check:data`). The finding is MA-13 in [`AUDIT.md`](../audit-2026-12/AUDIT.md), its table G-05 in
[`geography.md`](../audit-2026-12/evidence/reviewers/geography.md). Decision 312 (a) ([`questions.md`](../final-stage6-evidence/questions.md)) stands: the plans' routes and the groups' arrows stay drawn.

[`captures/`](captures): matched, before on the left, after on the right, the Allied reading. [`records/`](records): the measures.

**Where the numbers come from:** headless Chromium 159 with software WebGL, Linux, 4 cores; not GitHub's pinned Chromium 141. A phone is Chromium's emulation (390 x 844); no real phone was used.

| | Before (`main` at `bfc1b32`) | This build |
|---|---|---|
| `austerlitz-command-map.html` | 3,416,670 bytes, md5 `2fa8cb87882d9d573458d8159c8a1fe0` | 3,421,830 bytes, md5 `ed9e9fcb8a83f02168371920cba53fe7` |

**Measured twice.** First against `main` at `10e7e0b` (md5 `bc32dc1c...`, this build then `7b4c4eae...`); then, after the history audit's part 2 (#126) was merged in, again on both pages. The records and the captures are the second measure's. Every number of sections 1 to 5 came out the same both times, but for the length of the sources sheet, which #126 changed.

## 1. What a reading gave away, and gives away now

Every five minutes from 04:00 to 18:00, 169 clocks, read from the page by the live block `eyes` (`tools/visual/eyes.js`), the same block on both builds. An enemy event counts as hidden when it is a decision, or
when every formation it names is unknown to that headquarters; the block works that out from the guarded rule (`knowledgeOf`), not from the app's own test. A hidden event is live at 43 of the 169 clocks under the
Allied reading and at 21 under the French.

**Clocks at which a hidden event is told, before → after:**

| Page and map | Reading | Label | Glyph | Name on the page | A press opens it | A formation named for it |
|---|---|---|---|---|---|---|
| 1600 x 900, Landscape | Allied | 32 → **0** | 43 → **0** | 32 → **0** | 23 → **0** | 35 → **0** |
| 1600 x 900, Landscape | French | 14 → **0** | 21 → **0** | 14 → **0** | 20 → **0** | 16 → **0** |
| 1600 x 900, Landscape with counters | Allied | 20 → **0** | 43 → **0** | 20 → **0** | 9 → **0** | 0 |
| 1600 x 900, Landscape with counters | French | 14 → **0** | 21 → **0** | 14 → **0** | 17 → **0** | 0 |
| 1600 x 900, paper map | Allied | 32 → **0** | 43 → **0** | 32 → **0** | 35 → **0** | 0 |
| 1600 x 900, paper map | French | 14 → **0** | 21 → **0** | 14 → **0** | 20 → **0** | 0 |
| 390 x 844, Landscape | Allied | 0 | 43 → **0** | 0 | 41 → **0** | 35 → **0** |
| 390 x 844, Landscape | French | 0 | 21 → **0** | 0 | 20 → **0** | 16 → **0** |
| 390 x 844, Landscape with counters | Allied | 0 | 43 → **0** | 0 | 41 → **0** | 0 |
| 390 x 844, Landscape with counters | French | 0 | 21 → **0** | 0 | 20 → **0** | 0 |
| 390 x 844, paper map | Allied | 0 | 43 → **0** | 0 | 41 → **0** | 0 |
| 390 x 844, paper map | French | 0 | 21 → **0** | 0 | 19 → **0** | 0 |

A phone draws one event's words at a time, those that lead the caption, and PR 2 had already kept a hidden event out of the lead: so no label there, but the mark and the tap.

**"What changed"** (the same on every map):

| | Allied reading | French reading |
|---|---|---|
| rows that tell of a formation the reading does not know, over the 169 clocks | 511 of 1,183 → **0** of 817 | 60 of 1,183 → **0** of 1,154 |
| the same at the ten phases' first minutes | 21 of 70 → **0** of 56 | 7 of 70 → **0** of 66 |

After, the sentence "Not known to Allied headquarters at 08:20" is counted as a row; it stands once however many rows it replaces. The list is the phase's first seven rows, as with nobody's eyes chosen; from 04:00 to 07:00 all seven are French, so
under the Allied reading the sentence stands alone (`captures/1600x900-allied-0430-what-changed.jpg`). Filling the list with the reading's own rows beyond the seventh was not asked for and not done.

**Minute by minute**: over the 841 minutes of the day, 235 event-minutes were wrong under the Allied reading and 102 under the French; now 0 and 0. An event is back at the minute one of its formations is known
(Friant's brigade on the Goldbach and the climb of the slope, both at 08:45 under the Allied reading) and gone at the minute the last is lost (Buxhowden's at 12:03 under the French).

### Where these numbers differ from the brief's

- **The Raigern label.** The brief has the map name "Friant's division at Raigern since the night" at 29 of 85 ten-minute clocks, 04:00 to 08:40. That is how long the Allies do not know Friant's division. The map
  names the event only while it is live: its words at 12 five-minute clocks, 04:00 to 04:55, its glyph at 15, to 05:10. The audit's own table (G-05) has the same, 04:00 to 04:59.
- **The rows**: 21 of 70 and 7 of 70 on today's build, 20 and 6 of 68 in the brief of 26 December. The history audit's first part, merged since, changed texts.

## 2. Each event

| Hidden event | Reading | Hidden while live, on the five-minute clocks | Why |
|---|---|---|---|
| Friant's division at Raigern since the night | Allied | 04:00 to 05:10 | Friant and Bourcier not known |
| Napoleon releases Soult against the heights | Allied | 08:15 to 09:10 | **a decision** (his headquarters is known to the Allies at that hour) |
| Friant's leading brigade reaches the Goldbach | Allied | 08:35 and 08:40; shown from 08:45 | Friant not known until then |
| Saint-Hilaire and Vandamme climb the slope | Allied | 08:35 and 08:40; shown from 08:45 | neither known until then |
| Napoleon moves forward onto the plateau | Allied | 11:50 to 13:05 | a decision; his headquarters is not known at those hours either |
| Kutuzov orders the 4th Column to face Soult | French | 09:05 to 09:40 | **a decision** (the formations are known) |
| Buxhowden does not yet know the centre is gone | French | 12:05 to 13:05 (from 12:03) | Buxhowden, Dokhturov and Langeron not known |

**The decisions are a design choice.** No headquarters sees the other's order, even when it can see the troops it moves. The rule changes what is drawn for two of the three: the order to Soult and Kutuzov's order. No source is
claimed for it; the sources sheet calls it a design choice.

## 3. Names and moves that follow from an event

| What | Needed a change? |
|---|---|
| The Landscape's label tiers (accent plate, keyline) | **Yes.** At 35 Allied clocks and 16 French ones a formation stood out for an event the reading hides |
| Follow's framing while the clock plays | **Yes.** At 73 of 338 clocks the goal was pulled by a hidden event; now 0 |
| Follow under reduced motion | **Yes.** At 12:00 the eye jumped for Napoleon's move onto the plateau; it stays |
| "Go to this moment" in an event's dossier | **Yes.** It still sets the clock; it does not centre on an event the reading hides |
| "Historical event" in the dossier of a formation the reading knows | **Yes.** An enemy order is no longer linked there |
| The message for a screen reader when a focused item leaves the map | **Yes.** It named what was lost; now "An item has left the view" |
| A phone's named counters | No: they already ask for the reading's own side and a begun event |
| Play's rise of a formation an event names | No: it asks for the event's label, which is gone |
| The caption's and the Now tab's lead | No: PR 2 |

## 4. What a visitor sees instead

- The map keeps the reading's own troops, every enemy it knows, the places and the arrows; at no clock is it empty. An event opened from the timeline is not drawn, and its dossier says
  "Not known to Allied headquarters at 12:10 (a model reading): the map does not show it."; the sentence follows the clock.
- Beside the control, while a reading is on, and in the sources sheet: "The timeline's markers, the phase's title and text, and the tour are the map's own account: they tell the whole battle under every reading."

**Left as it is, and it still tells something:**

- **The names on the groups' arrows and lines (decision 312 (a), which the brief keeps): the one thing on the map itself that still names troops a reading does not know.** They are bound to no formation, so no reading
  touches them. Read on the Landscape at the same 169 clocks: under the Allied reading Legrand, whom the Allies never know, is named at 75 ("Soult's assault · Legrand" 04:00 to 06:55, "Legrand on the stream" 08:00 to
  08:40, "Legrand and Friant" 14:30 to 16:55); under the French reading Langeron's or Buxhowden's columns at 66 ("II Column → Sokolnitz" to 08:40, "Buxhowden's columns, now cut off" 12:45 to 14:25). An arrow bound to a
  formation already goes with it. Put to the owner on 26 December 2026 and kept: the brief and decision 312 (a) stand. Withholding a name whose every formation is unknown was named as the alternative and not built.
- **The dwell**: Play still holds the clock a moment at the start of an event the reading hides. It names nothing and moves nothing; the timeline shows the same moment.
- **The smoke** of a formation the reading knows is a little fuller at 9 of the clocks because a hidden event names it (French reading, 09:30 to 09:40, the 4th Column's fight). It shows that troops in sight are fighting, which they are.

## 5. Nothing differs with nobody's eyes chosen

This build against `main`'s, element by element (box, text, attributes, computed style), every map item and event mark (`tools/post-audit/desktop-same.js`):

| Window | What | Elements | Map items | Event marks | Differences |
|---|---|---|---|---|---|
| 1440x900 | 46 states, with pictures of seven | 41,645 | 1,051 | 1,196 | **0** |
| 1080x450 | 46 states | 41,645 | 1,085 | 1,196 | **0** |
| 1080x720 | 46 states | 41,645 | 1,016 | 1,196 | **0** |
| 390x844 | a phone, 46 states | 41,582 | 876 | 1,196 | **0** |
| 844x390 | a phone, 46 states | 41,645 | 922 | 1,196 | **0** |
| 1440x900 | the Landscape every five minutes, 169 clocks | 151,854 | 5,108 | 4,394 | **0** |
| 1440x900 | the paper map every five minutes, 169 clocks | 152,361 | 5,940 | 4,394 | **0** |

The seven pictures at 1440 x 900 differ in 0 pixels.

**One stated exception**: the sources sheet's paragraph on "Whose eyes?" has more words (one list item of 4,775 elements; the rest of the sheet stands lower by its height). The user's brief asked for it.

## 6. The checks, and each one broken

- **`eyes`**, a live block in `check:selftest` and `check:visual` (`tools/visual/eyes.js`, judged there too): the sweep above, the 841 minutes, Follow's goal, reduced motion, three runs of Play by a real press, an event
  opened by a real press on its marker, the focus on a label the reading then loses. Alone: `node tools/post-audit/blocks.js --only eyes`, about a minute.
- **`runtime-test.js`**: a dry run over the day under both readings and none, held against `knowledgeOf` and the tracks. **`css-test.js`**: five rules, one a part.
- **Negative controls** (`tools/post-audit/eyes-mutate.js`): 50 broken copies, 22 of the page, 15 for `css-test.js`, 13 for the dry run; each fails the check it should, and the build as it is passes all three ([`records/negative-controls.txt`](records/negative-controls.txt)).

**One recorded count moved, on the owner's word of 26 December 2026**: the motion block's Play on the paper map under the Allied reading, from 09:00 (`MOTION.VIS` `paper-play+al`, `tools/visual/thresholds.js`), 1,171 to 1,160. No other limit, baseline or ceiling moved. It was first put to the owner, and recorded, as 1,166 ("Go with your recommendations"),
the count of the browser of this work's machine (Chromium 159); the project records GitHub's (Chromium 141), which is 1,160, the same in three runs of the self-test on `22618e0`. Asked again with both numbers named, the owner said "Go for it".

| `paper-play+al` | Drawn, Chromium 141 (GitHub) | Drawn, Chromium 159 | In view | Longest hidden |
|---|---|---|---|---|
| The recorded baseline, before | at least 1,171 | | 1,331 | at most 667 ms |
| `main` | 1,208 | 1,208 | 1,331 | 667 ms |
| This build | **1,160** | 1,166 | 1,331 | 667 ms |
| This build without part 2 | not run | 1,208 | 1,331 | 667 ms |

On Chromium 159 the difference is 42 formation-frames, all Liechtenstein's counter; on GitHub's it is 48, with 11 disappearances over the run against `main`'s 8 (whose they are is not in its report). At 09:00 `main` still drew the fading mark of "Napoleon releases Soult against the heights" at the Zuran, and the counters kept clear of it. Without the mark Napoleon's counter stands closer to its place,
V Corps' on its other side, and Liechtenstein's finds no steady room while the clock plays: it is hidden three times, for 17 frames at most (0.57 s; the baseline allows 667 ms). The other two runs under a reading: `hybrid-pan+fr` 1,378 to 1,515 (GitHub 1,387 to 1,515), `hybrid-pan+al`
1,016 on both (GitHub 1,010). With the clock standing nothing is lost: over the 169 clocks and both readings the two builds draw the same formations on the Landscape and the paper map, and more with counters: 8 more under the Allied reading, 2 more under the French (none more there before #126 was merged in)
([`records/drawn-formations.json`](records/drawn-formations.json)).

## 7. Taking a part out

One commit each: `fc7a018` the map, `a2d378e` the decisions, `83a6721` names and moves, `bd36830` "What changed", `af1dc32` the words. `873a1b1` before them holds the one test the others ask (`eventHidden`). Each was reverted alone in a copy: no conflict, the page as built from its sources, `css-test.js` passing. The live block and the dry run fail until their part is taken out too, as they should.

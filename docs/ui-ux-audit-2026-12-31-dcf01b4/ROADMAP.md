# Roadmap

Seven pull requests, in order of what they give a visitor. Each is one change, ships alone, and can be reverted alone. The findings (F-01 and on) are in
[AUDIT.md](AUDIT.md); the design and its measured settings are in [DIRECTIONS.md](DIRECTIONS.md); the prototype to copy from is in
[evidence/prototypes](evidence/prototypes/README.md).

**If only one is funded: [PR 1, Frame the fight](#pr-1).** It is the one change that helps even when nothing else changes: with the camera fixed and every old
name left on, the assault already reads; with the names thinned and the old camera left, it still shrinks during the climb
([DIRECTIONS.md](DIRECTIONS.md#ablation)). It reaches everyone who presses Play, a phase or Begin, on a desktop or a phone.

## At a glance

| PR | title | visitor gains | findings | effort | needs first | your word needed for |
|---|---|---|---|---|---|---|
| 1 | Frame the fight | sees the fighting in the middle of the map, close enough to follow | F-01, F-02, F-03, F-04 | M without Follow, L with it | nothing | phase buttons leave the authored views; the opening's steps 2 to 4 leave their tour stop's camera; one heading; Follow nearer; two Follow checks |
| 2 | Name the fight | reads 5 to 13 labels instead of 15 to 47 | F-05, F-08, F-09, F-10 | M to L | PR 1 | names held back in Study; decisions 39 and 126; a list of recorded counts |
| 3 | The story's own names | finds Langeron's column on the map; tells the two Guards apart | F-06, F-07 | S to M | nothing | the thirteen names; one phone check's wording; a drop limit, if one is passed |
| 4 | The way back | can step back to a dossier after following a link; sees when a plan is on | F-15, F-16, F-17 | S to M | nothing | a click on empty ground no longer closes a full dossier |
| 5 | Phone and tablet room | the phase text opens folded, so the attackers stay in view; phases reachable by thumb | F-13, F-14 | M | PR 1 (its lists are what this is judged by) | the layout below 1080 px; new fixed views |
| 6 | An order is not a thing seen | a headquarters' reading keeps the other side's orders | F-18, F-20, F-21, F-27 | S to M | nothing | three short sentences; decision 251 (a), for the enemy headquarters' orders |
| 7 | Play first | finds Play; learns what the battle is before the legend | F-12, F-22 | S | nothing | one sentence on the first card, and its order; decision 39, for Friant's label while the card stands |

Effort counts one engineer's work with its checks: S is up to half a day, M about a day, L two to three days. These are estimates from the size of the
change, not measurements. The fixed cost is known: on this build GitHub took 84 minutes for the self-test job and 3 hours 4 minutes for the full visual
run ([run 52973403266](https://github.com/billybobbyboo/Austerlitz/actions/runs/52973403266)).

**Can ship at any time, in any order:** PR 3, 4, 6, 7. **A chain:** PR 1, then 2 and 5. **Waits for the human test:** the deferred list below.

## Three budgets

| budget | do | stop when |
|---|---|---|
| One day | PR 1 without Follow: the phase views and the opening's steps. The climb then starts well framed, but Play still backs away from it | every phase view from 07:00 to 14:30 holds its list, and you have looked at six before/after pairs |
| One week | PR 1 whole, 2 and 3, then the [eight-person test](HUMAN-TEST.md) on the three together. About four to seven days by the scale above. If it is tight, hold the test on PR 1 and 2 and strike the sheet's row on the commanders' names; PR 3 follows | the test is written up. If newcomers retell the climb and why the hill mattered, stop polishing the picture |
| Two weeks | the week, then PR 4, 5, 6, 7 in the order the test suggests, then the [release check](#release) | the release check passes, or a stop rule below applies |

Assumptions: one person; decisions answered the same day; GitHub's pinned Chromium 141 available; no data task opened. A limit moves only on your word, so
each unanswered question costs a day.

---

<a id="pr-1"></a>
## PR 1. Frame the fight

**Visitor outcome.** Press a phase, press Play, or press Next in the opening, and the formations doing the fighting are in the middle of the free map.

**Findings.** F-01 (with the opening's step 3), F-02, F-03, F-04.

**Scope.** One function that fits a set of formations into the free map, used by the phase and act buttons, the opening's steps 2 to 4 and Follow.
**Not in it.** Names, labels, overlays, light, data. `PHASES`, `TOUR`, `ANALYSIS` and `EVENTS` stay byte for byte. Vantages, the Overview, the nine-stop
tour and the ten themes keep their cameras. 04:00 and 17:00 keep theirs: the whole field is the subject.

**Files and functions.** `app.js`: `PHASE_LEAD` (4123, new columns `frame` and `core`), `presetFrame` (7403), `setPhase` (3664), `setChapter` (4475), `applyTour` (4989), `openingApply`
(5048), `followGoal` (10595); `setFollow` (7471) and `setMode` (5177), which with the clock stopped also fly to the phase's authored view; a new `FRAME` table beside `FOLLOW` (10588), a new `fitPts` lifted out of `followGoal`'s own loop, and `castFrame` beside it. The
self-tests at `app.js` 12953, 12962 and 14176, and the three that hold each opening step to its tour stop's camera (12986 to 12989, 15261, 15304); `tools/visual/cases.js`; a new live block.

**Design.** Heading: 75° for all eight phases, looking a little north of east, so that north is always on the left hand and the ponds always on the right. Until the wheel south the French are near and the
Allies beyond them; from 12:45 the French centre comes down from the far side and Davout's men are near. Today the view turns through 48, 46, 75, 70, 119, 74, 129 and 122°. Pitch 30° (upright phone 44°). Target and
distance: the least distance at which every framed formation, with 9 units round each, stands inside `landFreeRect()` with a 16% margin (phone 6%), clamped to 105 to 230 units (phone 130 to 460).
Follow takes the same goal through its existing easing and its existing 150 px/s caps. Under Play it turns to the climb at 08:25, when Napoleon gives the order; without that lead it reached the
climb 20 minutes late. At the other phases it turns when the phase opens. The opening's step 3 frames its own 13 formations (`PHASE_LEAD[5].cast`) at 38° and up to 420 units, both halves of the army.

The lists are a design choice and must be labelled so. Rule for the desktop and tablet list: it never drops a formation that the phase's event names and its dispute turns on. So Rivaud stands beside Caffarelli at 10:30 (who took Blasowitz is
disputed), and Drouet stays at 11:15 (his part is disputed). The phone's shorter list breaks that rule twice, for room: it leaves out the Russian Guard infantry at 10:30 and Drouet at 11:15. They stay drawn, and PR 2 names them where they are in the picture.

| phase | desktop and tablet (`frame`) | upright phone (`core`) |
|---|---|---|
| 07:00 | kienmayer, legrand, dok | kienmayer, legrand |
| 08:00 | lang, prz, legrand, kienmayer | lang, prz, legrand |
| 08:45 | sthilaire, vandamme, milo, kollo, kamensky | sthilaire, vandamme, milo, and the crest of the Pratzeberg |
| 09:30 | sthilaire, vandamme, kamensky, milo, kollo | sthilaire, kamensky, kollo |
| 10:30 | caffarelli, rivaud, suchet, kellermann, nansouty, bag, lich, rg_inf | caffarelli, rivaud, kellermann, lich, bag |
| 11:15 | vandamme, drouet, guard_cav, rg_inf, rg_cav | vandamme, guard_cav, rg_inf, rg_cav |
| 12:45 | sthilaire, vandamme, friant, legrand, dok, lang, prz | sthilaire, friant, lang, prz |
| 14:30 | vandamme, heightguns, sthilaire, friant, legrand, dok, lang, prz, kienmayer | vandamme, dok, lang, kienmayer |

**Decisions it reopens (yours).** 15 November 2026: phase and act buttons "still use their authored views". Stage 7: every opening step is its tour stop, camera included. 16 November 2026: Follow as built, 52° and 200 to 400 units. One heading is
a second question inside the first: say no to it and each phase keeps its own, at the price of 12:45 and 14:30 (direction A in DIRECTIONS.md). Two
self-test checks demand the live events in frame (one: all of them in 80% of its minutes; the other: 95% of event-minutes, and all together in 90%): following the action breaks them by design, because Friant's
arrival at Telnitz and the climb are about 5 km apart. **Fallback if you keep those limits:** ship the phase views and the opening, and only recentre Follow on the same formations
inside today's 200 to 400 units and 52°; the climb is centred but stays small.

**Effort** M for phases and opening, L with Follow. **Risks.** The iPhone's cost at a closer distance (half-speed Play there is unsettled). Labels shift, so drop and motion counts move. Six themes and three stops of the
nine-stop tour hand `presetFrame` the very same arrays as the phase buttons, so the new view must be asked for by the button, not recognised from the array. Where the action jumps across the field, at 10:30 and 12:45, the eye needs five to six
seconds at half speed (17 to 19 minutes of battle, the pause at an event included) to arrive. From 10:30 to 11:15 the page tells two fights at once: the view shows the north, and the fall of the Pratzeberg at 11:00 is told in the text only. On a phone the 08:45 button opens a little farther off
than today (Saint-Hilaire 19 × 34 pixels, not 25 × 47).

**Acceptance.** Existing hard limits: `npm test`, `check:data`, every recorded limit you have not released. Proposed targets, in a new block:
- Phase views 1 to 8 at 1600 × 900, 1280 × 720 and 390 × 844: every listed formation's centre inside the free map, the middle one between 0.25 and 0.75 of its height, the heading 75° within 0.5°. Today all eight fail at 1600 × 900, seven of them even without the heading; the prototype of this pull request alone passes all 24, and the nine opening views of the next line.
- The opening's steps 2, 3 and 4, same windows: every formation of the step's view inside. Steps 2 and 4 go by their phase's list for that window; step 3 by its own 13, Buxhowden, Dokhturov, Langeron and Przybyszewski among them.
- Play started at 08:10, at 1600 × 900: from 08:45 to 09:05 the eye at most 150 units away (today 200) with all five formations inside. At every other phase the listed formations are all inside within 20 minutes of battle time of its opening.
- Follow moves the target and every ground point at most 150 px a second, as now. (The phone's jump when its text sheet changes height, up to 456 px a second at 12:45, is not Follow's: it is F-14, PR 5.)
- With the clock stopped, pressing Follow, or coming back from the paper map with Follow on, lands on the same framed view as the phase button. The ten themes and nine tour stops land where they do today.
- Two negative controls: the old phase views restored on a copy, and, apart from them, the old `followGoal`. Each must make its own half fail.

**Before and after scenes.** 08:45, 08:55, 09:00, 10:30, 11:15 and opening step 3, desktop and phone. [DIRECTIONS.md](DIRECTIONS.md) has the first four on both; [AUDIT.md](AUDIT.md) has step 3 on a desktop; the rest are to be taken.

**Checks.** The list under [release](#release), steps 1 and 2; `ux3`, `eyes`, `opencard` (the opening's words against the formations each step names); `tools/ux-step3/framing.js` for the day under Follow; both of your devices.
**Rollback.** Revert the merge. No data, no stored state.

---

<a id="pr-2"></a>
## PR 2. Name the fight

**Visitor outcome.** Five to thirteen labels on the Landscape: who is fighting, on both sides, and the ground they fight for. Everything else one pointer move,
Tab or switch away.

**Findings.** F-05, F-08, F-09, F-10.

**Scope.** From 07:00 to 14:30 the Landscape names PR 1's `frame` formations, one event, the objectives and a place or two. One
switch in Layers, "Names: this action / all". The opening's steps name the plateau, their objectives and, at step 1, the Goldbach, which its text names.
**Not in it.** 04:00 and 17:00, which have no single action and keep today's names. Paper map and Landscape with counters, renaming (PR 3), "Whose eyes?" rules, the event markers and glyphs, which all stay.

**Files and functions.** `app.js`: `PHASE_LEAD` (a new `places` column; `cast` stays the opening's own and unchanged: its 10:30 row is the crest at 11:00, not the north), `mlTierPrep` and `mlCast`
(5828, 5842), `mlCollect` (5854), `updateVisibility`'s `nameRange` (7163), the Layers panel, `LABELS`, `KEYS`. `shell.html` 252 to 254 (the key).
`css-test.js` 1322 to 1335, `app.js` 11387 to 11410 (`castChecks`), `tools/visual/thresholds.js`, `tools/visual/eyes.js` 47.

**Design.** The names belong to the same action as the view, playing or paused: PR 1's rule, so the climb's names come with its view at 08:25. They keep the keylined plate and their grade letter, and ignore the 300 and 170 unit ranges.
The objectives' cross-hairs are named; a place of the same name then stands down. Places, by phase: 07:00 Telnitz, Goldbach; 08:00 Sokolnitz, Goldbach, Pratzen Heights; 08:45 Pratzen Heights, Goldbach; 09:30 Pratzeberg, Pratzen
Heights; 10:30 Blasowitz, the Santon; 11:15 Stare Vinohrady, Pratzen Heights; 12:45 Sokolnitz, Augezd; 14:30 Augezd, Satschan mere, Telnitz. One event box, `leadEvent`'s or the opened one's; the other live events keep their glyph and their marker.
Hover, focus, selection and the order of battle show any other name as now.

**Decisions it reopens.** The label tiers' scope (15 November 2026). The opening's "formations and events only" (#119). Decision 39: on a desktop the live events that do not lead lose their words on the map. Decision 126: the derived plateau figure leaves the map by
default and stays, tagged, in the Now tab and the caption; or, if you prefer, it stays as the plateau's label.
**What would move.** `MOTION.VIS` for the seven Landscape runs; `PHONE.framing` for the phone Landscape cases; in `ux2` the five plain labels of its two still views, the pause cases and the tier rule; the self-test "map layer (UI/UX step 2; the Landscape's tiers …)" (`app.js` 16752 to 16779), which looks for a third-tier name at 12:00 in Watch; `castChecks`' three assertions and its name in the
manifest; two patterns in `css-test.js`. Running those blocks with "All" on keeps most of them as they are: propose that first.
**Fallback:** hold names back only while the clock plays, as Watch already does.

**Effort** M to L. **Risks.** Someone looks for a formation and sees no name: the switch, hover and Tab must all be tested. The list is a reading; label it a
design choice. `eyes.js` 47 skips its test of named formations while a cast is set, so unless it is rewritten the leak check would pass without looking.

**Acceptance.** Proposed: at most 14 labels in each phase view and in any frame of Play from 07:00 to 15:00 (the prototype's most was 13); at least one formation of
each side named; every listed formation named in 95% of the frames it is in view; any other formation named on hover and on focus; "All" gives today's
set exactly at ten clocks; on the phone at 08:45 the Pratzen Heights is named; each opening step names every place its text names; in Play from 08:10 to 09:10 at most 3 labels jump and 6.7 appear or vanish a second (today 6.1 and 13.4, the prototype 0.7 and 1.1). Existing: AA contrast, no label under a panel, no leak in `eyes.js`, rewritten to judge the new names by `readHidden`.
**Scenes.** 08:55 and 10:30, desktop and phone; 800 × 450 at 09:00. **Checks.** As PR 1, plus `ux2`, `phonemap`. **Rollback.** Revert.

---

<a id="pr-3"></a>
## PR 3. The story's own names

**Visitor outcome.** The text says Langeron; the map says "II Column, Langeron". The two Guards no longer share a label.

**Findings.** F-06, F-07.

**Scope.** Display words for thirteen formations, one table, used by the Landscape's names, the counters, the accessible names, the dossier's heading and the
order of battle. **Not in it.** `FORMATIONS`, `EVENTS`, `OVERLAYS` and every other guarded word; Thiébault, who is not a plotted formation (a data task).

**Files and functions.** `symbols.js`: `shortName` (41), `nameOf` (42), `counterLabel` (81). `app.js`: `LABELS`, `mlShortName` (5701), `mlNameOnly` (5991). `tools/visual/phonemap.js` 51.

**Design, exact words.** I Column, Dokhturov · II Column, Langeron · III Column, Przybyszewski · IV Column, Miloradovich (Russians) · IV Column, Kollowrat (Austrians) · V Column, Liechtenstein · Advance Guard of the Right, Bagration · Left Wing Command, Buxhowden ·
Russian Guard infantry · Russian Guard cavalry · French Guard infantry · French Guard cavalry · Napoleon's headquarters. Each keeps the unit's own name; the surname is read from `FORMATIONS[].commander`, never retyped. "Allied Headquarters" stays: the
data calls Kutuzov commander-in-chief "in name". "Napoleon's headquarters" is what "Whose eyes?" already says.

**Effort** S to M. **Risks.** Longer names take room: measure before PR 2 as well as after. A label says who commanded a column, not where he stood: from about 10:30 to 12:30 Langeron was with Kamensky, and the dossier should say "commanded by".
CLAUDE.md's rule against fixing data by display: these names are not wrong, only ambiguous, and the pull request should say so.
**Acceptance.** Proposed: no two formations of different sides share a visible label (this check fails today on exactly two pairs). Langeron, Przybyszewski, Dokhturov, Liechtenstein, Bagration, Buxhowden and Napoleon are readable on their formation wherever it is named;
Kutuzov, Soult, Davout, Rapp and Thiébault are exceptions by name, each with its reason. The accessible name starts with the visible words (WCAG 2.5.3).
**Scenes.** 08:00, 12:00, 14:30. **Checks.** `npm test`, `check:data`, `check:contrast`, self-test, `phonemap`, `ux2`, `ux5`, one full visual run. **Rollback.** Revert.

---

<a id="pr-4"></a>
## PR 4. The way back

**Visitor outcome.** Follow a link out of a dossier and step back to the same place in it. Know when a plan is on, and switch it off.

**Findings.** F-15, F-16, F-17.

**Scope and files.** `app.js`: `select` (7255), `paintDrawerBody` (9105), the links at 9602, 9649, 9669 and 9932, `bindCanvas` (7917), `setPlan` (4894),
the Esc row (7716), `paintPlanText` (4927). **Not in it.** Browser history, deep links, the claims sheet.

**Dependencies.** None.

**Design.** A short stack beside the selection: kind, id, full or card, scroll, and the day track's own way back. Head of the dossier: "‹ Back to
Saint-Hilaire's Division" when the stack holds one; "Close" in place of "Back to Now", which closes and does not go back. Formation links in a dossier
stop moving the camera, as "Formations nearby" already does; "Centre the map here" stays. While a full dossier is open, a click on empty ground does
nothing. A plan shows a badge on the map, "Plan shown: Allied and French · Clear", built like the sightline badge; Esc clears it; leaving the plan gives
the eye back if the visitor has not moved it. The Plans sentence becomes: "The heavy arrows are the intended lines of march as this map reads the two plans. To set them beside what each formation did, turn on
Ordered routes and Skeleton: whole day in Layers."

**Effort** S to M. **Risks.** Focus order; a stack under a changing "Whose eyes?" must not restore a hidden dossier's text.
**Acceptance.** Proposed: dossier to event to back restores formation, full state, scroll within 2 px, clock, camera and Follow, by mouse, key and touch;
the badge is present exactly while a plan is drawn; a click on empty ground leaves a full dossier open, and ×, Esc and Close still close it. **Scenes.** 09:30 Saint-Hilaire; Both plans. **Checks.** As PR 3, plus `trail` and its negative control.
**Rollback.** Revert.

<a id="pr-5"></a>
## PR 5. Phone and tablet room

**Visitor outcome.** On a tablet or a half-width window the text no longer covers the French. On a phone a phase is two presses away, with no scrolling.

**Findings.** F-13, F-14.

**Scope and files.** `style.css` (the floating phase text below 1080 px, 661 to 682; the phone's sheet and phase list, 987 to 1028; the strength caveat, 407 to 412), `shell.html` (73 to 83), `app.js`: `syncPhone`, `syncDock`, the
phase list (8712), `fitCaption` (8576), `paintSituation` (8521), `syncViewOffset` (7368). **Not in it.** The docked layout from 1080 px; the phone's rail.

**Dependencies.** PR 1.

**Design.** From 720 to 1079 px the phase text opens as the phone's closed sheet does, title and one line, and expands on request. At 1024 × 768 the area under no panel would go from about 54% to 81% of the window, and the largest
clear rectangle from 36% to 70% (measured in December, `docs/pr5-small-windows/README.md`, section 10). On the phone: a visible "Phases" button at the right of the sheet's clock line opens the list that is
already there; the event is written once in Study, in the sheet, not again in the caption; the plateau figure and its strength caveat stand together or not at all: where the caption has no room for both, both leave it and stay in the sheet. While Play runs the closed sheet keeps one height, so
`syncViewOffset` has no reason to move the map.

**Effort** M. **Risks.** Every limit at small sizes is recorded; new views need your word. **Acceptance.** Proposed: at 820 × 1180, 1024 × 768 and 721 ×
900, folded, the largest clear rectangle is at least 65% of the window, and at the eight phase views no listed formation's centre lies under a panel; on the phone a phase is reached in two presses without scrolling, and under Play from 07:00 to 15:00 the free map's lower edge does not move (today it
moves 56 px at 12:45); no press target under 24 × 24 px is added. **Scenes.** 08:45 at 820 × 1180 and 1024 × 768; phone 08:45. **Checks.** As PR 1, plus `smallwin`, `phonemap`.
**Rollback.** Revert.

<a id="pr-6"></a>
## PR 6. An order is not a thing seen

**Visitor outcome.** Choose the Allied headquarters and no surface reads Napoleon's orders out to you.

**Findings.** F-18, F-20, F-21, F-27.

**Scope and files.** `app.js`: `paintChanges` (9001), `compactCard` (9339), `dossierFormation` (9504), `eventHidden` (4634), `paintDispatch` (9027),
`paintSituation` (8521); `tools/visual/eyes.js`. **Not in it.** The map's lines, boundary names and plans, which you kept by decision 312 (a): see F-19,
a question, not a fix.

**Dependencies.** None.

**Design.** Under a reading, the rows of the enemy headquarters that state an order (Napoleon's at 08:45 and 12:45, Kutuzov's at 08:45) give way to: "Its orders are not shown under this reading." Not the existing "Not known to …": the headquarters itself
may be in sight. Its objective goes the same way. That reopens your decision 251 (a), which reviewed an act's and an objective's text under a reading and kept it, as "orders, not places". An enemy event is not named before its hour. Under the phase title, while a reading is on: "This text is the map's own account of the whole battle. It does not change with the reading." The plateau figure adds
"counting only the formations this reading shows", and keeps "derived". With everyone's eyes, "What changed" takes its seven rows from both sides in
turn, and after dark its heading says "What changed after dark".

**Effort** S to M. **Risks.** `runtime-test.js` 1841 and `eyes.js` carry their own copy of the seven-row rule. **Acceptance.** Existing: zero leaks at 169
clocks. Proposed: the same walk also reads "What changed", the card and the dossier, and finds no order of the enemy headquarters; it fails on today's page
at 08:45. No enemy event is named before its hour. The sentence under the title stands exactly while a reading is on. With everyone's eyes "What changed" has rows of both sides in every phase where both have entries. **Scenes.** 04:00, 08:45, 12:53 for both readings. **Checks.** As PR 3, plus `eyes`. **Rollback.** Revert.

<a id="pr-7"></a>
## PR 7. Play first

**Visitor outcome.** The one filled button is the one to press. The first card says what happened here before it explains the colours.

**Findings.** F-12, F-22.

**Scope and files.** `style.css` (113 to 116, 465), `shell.html` (423 to 443), `app.js` `LABELS.card`. **Not in it.** The opening's length or stops.

**Dependencies.** None.

**Design.** Play filled; Follow and the speeds take the quiet pressed look `.act-btn[aria-current]` already has. One line between the card's title and its
rows: "On 2 December 1805 Napoleon has given up the Pratzen plateau and holds his right thinly; the Russians and Austrians form to attack it." It is a new wording of the page's own first act line, for you to approve; "It is a reconstruction from the
sources" follows directly under it, so the row on grades moves above the row on colours. While the card stands, Friant's label at Raigern keeps its glyph and drops its words.

**Effort** S. **Risks.** The card's height on a 720 px tall window; decision 39 (a live event's label is never dropped). **Acceptance.** Proposed: Play is the only filled
control in the time bar at rest; the card's first line names the date, both sides and the plateau; nothing in the card scrolls at 1280 × 720.
**Scenes.** First frame, desktop and phone. **Checks.** As PR 3, plus `ux4` (`tools/ux-step4/block.js`) and the fixed views first-run, first-run-laptop and phone-390-first. **Rollback.** Revert.

---

## Every finding has a place

| finding | goes to | finding | goes to |
|---|---|---|---|
| F-01 phase views look past the fight | PR 1 | F-15 a link loses the dossier | PR 4 |
| F-02 Play shows the climb from too far | PR 1 | F-16 a stray click closes the dossier | PR 4 |
| F-03 the phone inherits both | PR 1 | F-17 a plan outlives its tab | PR 4 |
| F-04 no check looks there | PR 1 | F-18 an enemy's order is printed | PR 6 |
| F-05 everything is named at once | PR 2 | F-19 French names under Allied eyes | your decision, below |
| F-06 story names and map names differ | PR 3 | F-20 the text is all-knowing and does not say so | PR 6 |
| F-07 two Guards, one name | PR 3 | F-21 enemy events named early | PR 6 |
| F-08 the opening unnames the plateau | PR 2 | F-22 Follow outranks Play | PR 7 |
| F-09 Kamensky nameless at his moment | PR 2 | F-23 streams look like roads | later |
| F-10 names jump | PR 2, measured again | F-24 a sun with no sunlight | later |
| F-11 the opening hurries the climb | later, after the human test | F-25 the hill is flat from above | later |
| F-12 the first screen leads with Friant | PR 7 | F-26 the Third Column after the capture | your decision, below |
| F-13 the phase text hides the French | PR 5 | F-27 "What changed" shows one side | PR 6 |
| F-14 phone: phases hidden, event thrice, lurch | PR 5 | F-28 old words at the Santon | later, small |

## Later, and why

- **The opening's content (F-11).** The three tour stops that explain the idea are left out. Put "Why the Pratzen matters" in and play the climb at normal
  speed only after the human test shows whether people miss it. Recutting before then is guessing.
- **Streams and arrows close up (F-23), the flat hill from above (F-25).** Known since November. A height tint was built in December and was worse. Next idea
  to try: shade from a low sun on the Overview only. Worth a prototype, not a pull request.
- **The sun of Austerlitz (F-24).** The line stands in `PHASES`, so dropping it is a small data task, on your word.
- **A still camera for Follow on large screens.** B's frame never moves, and its names jump least ([DIRECTIONS.md](DIRECTIONS.md)). Its heading is already in PR 1. Decide
  the rest after the human test.
- **F-19, your decision 312 (a).** You kept the French names and both plans under every reading. At 04:00 the page's own Command tab says the Allies knew the French had pulled back behind the Goldbach, and did not know that
  divisions stood across it, while the map writes "Soult's assault · Legrand". My advice: reverse it for the names of troops the reading does not know; keep the line, and keep plans with a sentence beside them. Until you say so, nothing changes.
- **F-26, a historical question.** When the Third Column broke out, and when its marker should leave the map, need sources and a data task. The two slips on its card can go with any pull request that touches `compactCard`; so can **F-28**.

## Cut

A new art style, generated imagery, sound, a newer three.js, a framework, a second scale, more panels, more tour stops, a night sky, weather, folding the tool rows away (tried: it gave the paper map a little room and nothing else I could
measure), any new animation that the data does not hold. None of them helps a visitor find the hill.

---

# Prompts for the first three

Each stands alone in a new Claude Code session, once this folder is on `main`.

**Read the lines under "I AGREE TO" before you send one.** They are written in your voice, but you have not agreed to anything yet: they are the decisions each pull request needs. Strike out what you do not want; the fallbacks are in the pull request's own section above.

## Prompt for PR 1

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request, "Frame the fight". When a visitor presses a phase or act button, moves to the opening's steps 2, 3 or 4, or presses Play with
Follow on, the formations doing the fighting stand in the middle of the free map.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, findings F-01 to F-04, DIRECTIONS.md, and ROADMAP.md's PR 1, whose tables you need. In short: from
09:30 to 14:30 the phase views put the middle formation at 0.79 to 0.90 of the way down the free map, because PHASES[].cam aims past the fight, until 12:45
along a line only 15 to 18 degrees steep; and Follow cannot come nearer than FOLLOW.DMIN = 200 units, so the climb is seen from too far away. To see the
intended result, load the prototype in evidence/prototypes with window.PA={AZ:75,names:false,words:false,ui:false}: first common.js, then that line, then
a.js. Reuse its arithmetic and its tables, not its monkey-patching.

I AGREE TO, for this pull request only:
1. From 07:00 to 14:30 phase and act buttons no longer land on PHASES[].cam. They look along one heading, 75 degrees, all day; the pitch, target and
   distance are computed. This replaces my decision of 15 November 2026 for those buttons. 04:00 and 17:00 keep their views.
2. The opening's steps 2, 3 and 4 no longer stand at their tour stop's camera but at the framed view below. The tour itself keeps its cameras.
3. Follow frames the phase's action, not every live event: pitch 30 degrees, 105 to 230 units (upright phone 44 degrees, 130 to 460). The two self-test
   checks "Follow while playing" (every event of weight 0.5 in 80% of its minutes) and "Follow fitted to the action" (95% and 90%, 52 degrees) are replaced
   for the phases with a list by the new check below. Their 150 px/s caps, the floor, and the drop limit of 19 stay.
Expect these recorded numbers to move: MOTION.VIS land-play (and hybrid-play if it changes), the phone Landscape cases' framing and drop limits at 09:30,
the drop limits of opening-2, -3 and -4, and the eyes block's case at 11:20 under reduced motion, which needs an event that still moves the eye. Measure
them on GitHub's pinned browser and put them to me in one question, what was, what is and the cause, before writing any. If anything else would move,
stop and ask.

DO
- Add `frame` and `core` columns to PHASE_LEAD's rows 1 to 8 in app.js, from ROADMAP.md's table. Say in the comment that this is a design choice and no
  claim about history. Do not reorder `lead` or change `cast`: tests and the opening depend on both.
- Leave FOLLOW's own numbers as they are: 04:00 and 17:00 still use them and css-test.js 288 quotes them. Put the new ones beside it, one table FRAME:
  heading 75, pitch 30, 105 to 230 units, margin 0.16; phone pitch 44, 130 to 460, margin 0.06; lead 20 minutes into 08:45 and none elsewhere. Use them as
  they stand, without FOLLOW's REF scaling.
- Lift the fitting loop out of followGoal into fitPts(points, direction, bounds, margin). Write castFrame(ids) on it: each formation at its own readPos(id)
  (so "Whose eyes?" still hides what it hides; not leavesOf, which would add Kamensky to Langeron and the Santon to Suchet), 9 units round each, the lead
  event's place added when it concerns a listed formation and its kind is not "decision", on a phone at 08:45 the Pratzeberg's summit too, the free
  rectangle from landFreeRect().
- The phase and act buttons ask for that view themselves. Do not recognise it from the camera array: six themes and three stops of the nine-stop tour pass
  the very same PHASES[i].cam to presetFrame and must land where they do today. runtime-test.js 1142, tools/visual/ux3.js and the self-test near app.js
  12240 compare a button's landing with presetFrame(PHASES[i].cam): point them at the new function and keep their tolerance. Three more
  compare an opening step with presetFrame(stopCam(stop)): app.js 12986 to 12989, 15261 and 15304. For steps 2 to 4 point them at the framed view, tolerance
  unchanged.
- With the clock stopped, setFollow (7471) and setMode's return to the landscape (5177) also fly to PHASES[curPhase].cam. Give them the same framed view, or
  both will bring the old one back.
- Below 1080 px the sheet's height changes with the phase: read the free rectangle after the new phase's text is painted, before the glide starts.
- The opening: steps 2 and 4 take their phase's framed view. Step 3 (11:00) frames PHASE_LEAD[5].cast, all 13, heading 75, pitch 38, at most 420 units
  (phone 44 degrees, at most 600), so that both halves of the army are in the picture.
- followGoal: the same view for the phase the clock is in, and from 08:25 already the 08:45 view: held to 150 px a second the eye otherwise reaches the
  climb 20 minutes late. At the other phases turn when the phase opens, so that Play does not leave the crest in the middle of its crisis. Keep followStep,
  its easing and both caps.
- Leave alone: PHASES, TOUR, ANALYSIS, EVENTS, FORMATIONS and every other guarded name; vantages, Overview, the paper map.
- New live block: the acceptance lines of ROADMAP.md, PR 1, word for word, with its two negative controls.
- Extend the self-test "every fixed and computed view is above the ground" (app.js 14176) to the new views.

CHECK, one browser at a time: npm run build, npm test, check:data, check:chronology, check:baseline (moved to the new build), the new block alone, the ux3,
eyes and opencard blocks, tools/ux-step3/framing.js for the day under Follow. Then on GitHub: the push checks and one full visual run on the exact build. Show me
matched before and after frames at 08:45, 08:55, 09:00, 10:30, 11:15 and opening step 3, desktop and phone, captured with the same clock and window.

DO NOT change names or labels: that is the next pull request. Finish with CHANGELOG.md, the readme numbers and a draft pull request. Say what was not
verified; no real device has run this. Do not merge.
```

## Prompt for PR 2

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request, "Name the fight". On the Landscape, from 07:00 to 14:30, name the formations in the action, one event, the objectives and a place
or two. Every other name stays one pointer move, one Tab or one switch away.

FIRST check that "Frame the fight" is merged: PHASE_LEAD has `frame` lists and the phase buttons use them. If not, stop and tell me.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, findings F-05, F-08, F-09 and F-10, and ROADMAP.md's PR 2. Study draws 15 to 47 labels in the phase
views and 44 under Play at 09:00. The opening already has the rule I want (PHASE_LEAD's cast, MLT.calm, mlCast), but only while one of its steps stands
still. The prototype is in evidence/prototypes (common.js, then window.PA={AZ:75}, then a.js).

I AGREE TO, for this pull request only:
1. In Study and Watch, on the Landscape, playing or paused, only the `frame` formations, the lead event, the objectives and the phase's places are named by
   default. So decision 39 no longer holds on a desktop for live events that do not lead: they keep glyph, tooltip and timeline marker. And decision 126:
   the derived plateau figure leaves the map by default and stays, tagged, in the Now tab and the caption.
2. The opening's steps also name the Pratzen Heights, their objectives and, at step 1, the Goldbach: every place a step's text names.
3. These expectations may be restated for the new default, each with its old and new value and the reason: MOTION.VIS for the seven Landscape runs;
   PHONE.framing of the phone Landscape cases; in checkUx2 the tier rule, the five plain labels of its two still views and the pause cases; checkTiers' tier
   rule; the self-test "map layer (UI/UX step 2; the Landscape's tiers ...)" (app.js 16752 to 16779), which needs a third-tier name at 12:00 in Watch; castChecks (app.js 11387 to 11410): places and objectives allowed beside a step's names, its two assertions that the cast ends with the step
   replaced by the new rule, its name and its line in selftest-manifest.json; the two css-test.js patterns that quote MLT.calm and the key's row. First
   propose which of these blocks should simply run with "All" switched on: that keeps them as they are. Measure the rest on GitHub's pinned browser, show
   me, and wait for my word before writing any number.

DO
- Outside the opening the named formations are PR 1's `frame` list of the action the view belongs to (on a phone too), playing or paused: the phase's own,
  and from 08:25 already the climb's. Inside the opening they stay `cast`. Do not fill or edit `cast`: its 10:30 row is the crest at 11:00, not the north.
- Add `places` to rows 1 to 8, from ROADMAP.md's PR 2. 04:00 and 17:00 have no single action: they keep today's names. A design choice, labelled so.
- The objectives' cross-hairs are named; a place of the same name then stands down.
- A listed formation, and one of the opening's cast, is named at any distance (until now 300 units, a brigade 170), so that Kamensky is named at 09:45 and
  step 1 and a phone's step 3 name their people. It never overrides readHidden or
  eventHidden: under "Whose eyes?" a hidden formation stays unnamed.
- One event box, leadEvent's or the opened one's.
- Layers: one row, "Names", with "This action" and "All". "All" gives exactly today's set. Remember it for the visit only. Words in LABELS, a row in the key.
- Hover, keyboard focus, selection and the order of battle show any formation's name exactly as now.
- tools/visual/eyes.js 47 skips its tier 2 test while a cast is set. Rewrite it to judge the named formations by readHidden, with its negative control;
  otherwise the leak check passes without looking.
- Leave the paper map, the Landscape with counters and every guarded name alone. Rename nothing.

CHECK, one browser at a time: build, npm test, check:data, check:chronology, check:baseline moved, castChecks for the eight phases and the four steps with a
negative control, the ux2, eyes and phonemap blocks; then GitHub's push checks, contrast and one full visual run. New expectations: at most 14 labels in
each phase view and in any frame of Play from 07:00 to 15:00; both sides named; each listed name drawn in at least 95% of the frames its formation is in
view; "All" identical to today's list of names at ten clocks; on the phone at 08:45 the Pratzen Heights named;
in Play from 08:10 to 09:10 at most 3 label jumps and 6.7 appearances or disappearances a second (today 6.1 and 13.4). Show matched frames at 08:55 and 10:30,
desktop and phone, and 800x450 at 09:00.

Finish with CHANGELOG.md, readme numbers and a draft pull request. Say what was not verified. Do not merge.
```

## Prompt for PR 3

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request, "The story's own names". The text speaks of Langeron, Przybyszewski and Bagration; the map says Second Column, Third Column and
Advance Guard of the Right. And "Guard Infantry" and "Guard Cavalry" each name one French and one Russian formation with the same words.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, findings F-06 and F-07, and ROADMAP.md's PR 3. At 11:30 the French and the Russian Guard cavalry, whom
the map has meet in those hours, carry the same label.

I AGREE TO, for this pull request only:
1. The thirteen names below, in these words.
2. tools/visual/phonemap.js 51, which asserts that an accessible name begins with FORMATIONS' own name, now asserts the display name.

DO
- One table of display names in LABELS (app.js), keyed by formation id, read by nameOf and shortName in symbols.js, counterLabel, mlShortName, the dossier's
  heading and the order of battle, so that each formation has one name everywhere. Exact words:
  dok "I Column, %s"; lang "II Column, %s"; prz "III Column, %s"; milo "IV Column, %s (Russians)"; kollo "IV Column, %s (Austrians)"; lich "V Column, %s";
  bag "Advance Guard of the Right, %s"; buxhowden "Left Wing Command, %s"; rg_inf "Russian Guard infantry"; rg_cav "Russian Guard cavalry";
  guard_inf "French Guard infantry"; guard_cav "French Guard cavalry"; gqg "Napoleon's headquarters". %s is the surname taken from
  FORMATIONS[id].commander, never typed again. ahq keeps "Allied Headquarters". Give no formation a designation its data does not have.
- Do not touch FORMATIONS, EVENTS, OVERLAYS or any guarded name. Say in the pull request why this is display and not a data fix: the names are true, but two
  pairs are ambiguous and several do not say whom the story means.
- The name says who commanded the column, not where he stood (from about 10:30 to 12:30 Langeron was with Kamensky): the accessible name and the dossier say
  "commanded by".
- The accessible name begins with the visible words, and phonemap.js 51 says so. tools/post-audit/small-mutate.js's control must still fail when the name is
  cut short.
- An arrow's label that only repeats a formation's name must still be withheld while that name is in view (mlNameOnly, decision 205).
- New check with a negative control: no two formations of different sides share a visible label, on the Landscape, on counters and in the order of battle. It
  must fail on today's page on exactly two pairs. And: Langeron, Przybyszewski, Dokhturov, Liechtenstein, Bagration, Buxhowden and Napoleon are readable on
  their formation wherever it is named. Kutuzov (the map keeps "Allied Headquarters"), Soult (a corps commander; the Landscape names divisions), Davout (the
  same), Rapp (he led a charge of a formation the data gives to Bessieres) and Thiebault (his brigade is not plotted: a data task) are exceptions by name.

LIMITS. Longer names take room. If a drop limit, a motion count, a phone count or the paper map's village count would be passed, do not move it. Try one
shorter form for every surface (for bag the surname alone; for milo and kollo without the brackets), show me the numbers and ask.

CHECK, one browser at a time: build, npm test, check:data, check:chronology, check:baseline moved, the phonemap, ux2 and ux5 blocks, check:contrast; GitHub's
push checks and one full visual run. Show matched frames at 08:00, 12:00 and 14:30, desktop and phone, and one frame with counters.

Finish with CHANGELOG.md, readme numbers and a draft pull request. Say what was not verified. Do not merge.
```

---

<a id="release"></a>
# Release check, by someone who wrote none of it

1. Fresh clone at the exact commit. `npm ci`, `npm run build`, the page byte for byte the committed one; then `npm test`, `check:data`, `check:chronology`,
   `check:baseline`.
2. On GitHub, on that commit: `checks`, contrast, self-test and the full visual run, all green on Chromium 141. Read the report's `failures` and `skipped`;
   open all fixed views as a contact sheet and six at native size.
3. Public address: the served file's md5 is the committed one; it starts from a cold cache; it fails politely with the CDN blocked and recovers on Reload.
4. Walk journeys A to E by hand at 1600 × 900 and 390 × 844, as written out in [evidence/README.md](evidence/README.md#the-five-journeys), with the acceptance lines of each merged pull request beside you.
5. Repeat the measures in [EVIDENCE.csv](EVIDENCE.csv) that each pull request claimed to move, with the commands in [evidence/README.md](evidence/README.md).
6. Your two devices, with the [checklist](HUMAN-TEST.md#real-devices-a-short-checklist-for-the-owner). Then, if it has still never been held, the screen-reader session.
7. One historian's look at 08:45, 10:30, 12:00 and 14:30 with one question: does the framing make anyone look stronger, closer or more certain than the
   dossiers say?

**Stop polishing when** any of these is true: the newcomers who used the new page retell the climb and why the hill mattered; the next change would move a limit for a
gain nobody can see at arm's length; two pull requests in a row change no measured outcome; the remaining work is a data question, which belongs to the
history and not to the design. A release is not blocked by F-23, F-24, F-25, F-26 or F-28.

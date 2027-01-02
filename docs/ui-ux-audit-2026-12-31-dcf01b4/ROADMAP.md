# Roadmap

**Two tracks.** This page is the first: what the page shows, says and answers to. The second is [the picture itself](GRAPHICS.md): ground, woods, houses, streams, air, light and troops, in eight pull requests numbered 10 to 17. [How they fit together](#two-tracks) is below.

Thirteen pull requests, in the order to do them, the last at any time. Each is one change, ships alone, and can be reverted alone. The findings (F-01 and on) are in [AUDIT.md](AUDIT.md); the design and its measured settings in [DIRECTIONS.md](DIRECTIONS.md); the prototypes to copy from in [evidence/prototypes](evidence/prototypes/README.md). **The numbers are names, not the
order**: 1 to 7 keep the numbers they had in the first version of this roadmap, 4 and 5 now in two halves each; 0, 8, 9 and 18 came with [the second audit](SECOND-AUDIT.md), 10 to 17 are the picture's. The first column of the table is the order.

**If only one is funded: [PR 1, Frame the fight](#pr-1).** It is the one change that helps even when nothing else changes: with the camera fixed and every old name left on, the assault already reads; with the names thinned and the old camera left, it still shrinks during the climb ([DIRECTIONS.md](DIRECTIONS.md#ablation)). It reaches everyone who presses Play,
a phase or Begin. **[PR 0](#pr-0) is half a day and comes before everything**, because some visitors cannot see the button that starts any of it.

## At a glance

| do | PR | title | visitor gains | findings | effort | needs first | your word needed for |
|---|---|---|---|---|---|---|---|
| 1st | 0 | The way in | sees *Begin* in every window, and can read the card by key | F-29, F-30 | S | nothing | nothing, unless a new fixed view is recorded |
| 2nd | 6 | What a headquarters can know | a reading that says "Not known" and then does not tell | F-18, F-20, F-21, F-27, F-32 | M | nothing | decision 251 (a), for objectives and the "Timing" rows; three short sentences |
| 3rd | 5a | The tablet's text folds | the attackers are not under the text | F-13 | S to M | nothing | decision 58, in its default state only; narrow-1024's two limits; two new fixed views |
| 4th | 1 | Frame the fight | sees the fighting in the middle of the map, close enough to follow | F-01, F-02, F-03, F-04 | M without Follow, L with it | 5a for its tablet sizes only; 6 for its rule | phase buttons leave the authored views; the opening's steps 2 to 4 leave their tour stop's camera; one heading; Follow nearer; two Follow checks |
| 5th | 2 | Name the fight | reads 5 to 13 labels instead of 15 to 47, and a headline that says when it speaks of another fight | F-05, F-08, F-09, F-10, F-31 | L | PR 1 | names held back in Study; the words "Next" and "Meanwhile"; decisions 39 and 126; a list of recorded counts |
| 6th | 3 | The story's own names | finds Langeron's column on the map; tells the two Guards apart | F-06, F-07 | S to M | nothing | the thirteen names; one phone check's wording; a drop limit, if one is passed |
| | | **[the human test](HUMAN-TEST.md)** | | | | 1, 2, 3, or the prototype | |
| 7th | 4a | The dossier is never lost | comes back to the line they were on: after a link, a marker, Watch, the sources | F-15, F-16, F-33, F-34 | L | nothing | a click on empty ground no longer closes a full dossier |
| 8th | 8 | Check one claim | both sides of a dispute under the sentence that is disputed | F-33 | S to M | nothing | decisions 187 (iv) and 203: a tag becomes a button |
| 9th | 4b | The view comes back | sees where an event is, and returns; knows when a plan is on | F-17, F-31, F-34 | M | 4a | the words; 47; 118, only for an opening begun from the tools |
| 10th | 7 | Play first | finds Play; learns what the battle is before the legend | F-12, F-22, F-35 | S | PR 0 | one sentence on the first card, and its order; "Finish, back to 04:00"; decision 39, for Friant's label while the card stands |
| 11th | 5b | The phone's phases | a phase in two presses, and a map that stands still | F-14, F-37 | S to M | PR 1 | the sheet's layout on a phone |
| 12th | 9 | The counters' key | knows whose a white counter is | F-36 | S | nothing | two sentences and one label |
| any time | 18 | Read without 3D | the battle as text where the map cannot start | F-58 | S to M | nothing | the start-up check that keeps Tab on *Reload*; the button's words |

Effort counts one engineer's work with its checks: S is up to half a day, M about a day, L two to three days. These are estimates from the size of the change, not measurements. The fixed cost is known: on this build GitHub took 84 minutes for the self-test job and 3 hours 4 minutes for the full visual run
([run 52973403266](https://github.com/billybobbyboo/Austerlitz/actions/runs/52973403266)).

**Why this order.**
- *PR 0 first*: it is a regression, it needs no decision, and it stands in front of everything else.
- *PR 6 before the camera*: `CLAUDE.md` puts the integrity of what the page claims above how it looks. There is a practical reason too. PR 1 aims the camera at formations, so under a reading it could give away what the card hides. PR 6 settles the rule it must keep; the check that compares formations is PR 1's own.
- *5a before PR 1 is judged on a tablet*: with the phase text open the new camera fails there, with it folded it passes ([F-13](AUDIT.md)). A desktop and a phone need not wait: the docked panel's width never changes, and the phone has its own list.
- *PR 2 after PR 1*: its lists are the same.
- *The human test before the rest*: it can move everything after it about, and it can stop the work. Holding it on the prototype before PR 1 is built is cheaper still; [the sheet](HUMAN-TEST.md) says how.

**Can ship at any time:** 0, 6, 5a, 3, 4a, 8, 9, 18. **Chains:** 5a (for tablets) and 6 (for its rule) → 1 → 2 and 5b; 4a → 4b; 0 → 7.

<a id="two-tracks"></a>
## Two tracks, one order

The picture's pull requests ([10 to 17](GRAPHICS.md#track)) touch other code than these thirteen, but both change every recorded view, so they cannot be checked side by side. One at a time:

**0, 6, 5a, 10, 1, 2, 3, the human test, 11, 12, 13, 4a, 8, 14, 15, 16, 4b, 7, 5b, 9.** Of 17, the measuring goes before 12 and the sharp still frame after 16, because until then smoke and dust keep a paused map moving. 18 can go anywhere.

- *10 comes early* because it mends plain faults (churches without roofs, an evening that gets brighter) and asks you one thing, decision 71 for the evening.
- *12 comes after 1* because the new camera shows more of the far ground, and the land should be made for the camera that looks at it.
- *11 comes after the test only because its reading takes time.* It is about historical truth, so if it can be ready sooner, it goes sooner. *It comes before 12, 13 and 15* because it settles which woods there are, and it registers the field widths that 12 draws.
- *The human test stays where it is.* It asks whether people can follow the battle; a new picture in the same test would hide the answer. It gets three minutes about the picture, asked last.
- **If the picture matters more to you than the order of reading:** 10, 11, 12 and 13 can follow straight after PR 1. Nothing in them waits for 2 or 3, but you would build 12 and 13 without the test's answer on them.

If only one of the eight is funded: [PR 12, The land](GRAPHICS.md#pr-12). It is the ground everything else stands on, and it gives the hill back. It needs two small things first: the field widths registered and read a second time (from PR 11), and the measuring (step 1 of PR 17). Your decisions for this track are in [its own table](GRAPHICS.md#picture-decisions).

## Three budgets

| budget | do | stop when |
|---|---|---|
| One day | PR 0, then step 1 of PR 6, which needs no decision: the skeleton layer, no enemy event before its hour, and "What changed" from both sides. (Send PR 6's prompt with everything from COMMIT 2 to its last numbered line struck out; step 2 is then a pull request of its own.) You answer the decision sheet below meanwhile | both are merged. Do not start the camera on the same day |
| One week | the rest of PR 6, 5a, and PR 1 whole. If it is tight, PR 1 without Follow: the climb then starts well framed, but Play still backs away from it | every phase view from 07:00 to 14:30 holds its list at six window sizes, and you have looked at six before/after pairs |
| Two weeks | the week, then PR 2 and 3, then the [eight-person test](HUMAN-TEST.md), then PR 4a. The rest, 8, 4b, 7, 5b and 9, and 18 at any time, in the order the test suggests, with the [release check](#release) at the end | the release check passes, or a stop rule below applies |

Assumptions: one person; decisions answered the same day; GitHub's pinned Chromium 141 available; no data task opened. The budgets count this track only. By the scale above all thirteen come to about twelve to eighteen working days: more than two weeks; the picture's eight to about thirteen to twenty more. The plan is to be stopped where the test and the stop rules say, not to be finished; 9, 5b and 4b are the first to drop. A limit moves only on your word, so each unanswered question costs a day.

<a id="decisions"></a>
## Decision sheet

Nothing here is assumed. Each row is a decision you have already taken, or one only you can take. Where you say no, the fallback stands.

| for | the decision as it stands | what I ask | if you say no |
|---|---|---|---|
| PR 6 | 251 (a): an objective's and a "Timing" row's text stays readable under a reading, as "orders, not places" (an implementer's review, not your words; #141 left it on purpose) | reopen: it goes from the card, and stays in the full dossier as the map's own account | the two supreme headquarters' orders only: 90 of 1,208 cases, and the three acts whose words are an order stay |
| PR 6 | the timeline names all thirty events under every reading | keep it so, and say beside the reading that the timeline is this map's account; an event the reading hides says so before it tells its story | marks the reading hides lose their names and say only "French decision · open historical account"; the story stays one press away |
| PR 5a | 58: below 1080 px the phase text is a card over the map | the card starts folded to one row, the hour and the title | fold only below 900 px wide; at 1024 × 768 the climb is then seen from 229 units, not 125 |
| PR 3 | the map writes each unit by `FORMATIONS`' own name, and `phonemap.js` 51 asserts it | thirteen display names | Bagration by his surname alone, and the two IV Columns without their brackets, or as they are today |
| PR 4a | a click on empty ground closes the dossier | not while a full dossier is open | as now |
| PR 1 | 15 and 16 November 2026: authored phase views; Follow at 52°, 200 to 400 units. Stage 7: each opening step is its tour stop | computed views, one heading, a nearer Follow | see PR 1's fallback |
| PR 2 | 39: a live event's label is never dropped; 126: the plateau figure stands on the map; 15 November 2026: which names each tier shows; #119: the opening's steps name formations and events only | all four give way by default, back with "Names: all" | names held back only while the clock plays |
| PR 4b | 47: centring the map turns Follow off. 118: the opening ends at 04:00 with Play the single next action | a visit to an event's place comes back, Follow included; and after an opening begun from the tools, a bar offers the way back | the button only goes there; the bar stands after the guided tour only |
| PR 8 | 187 (iv), 203: the tags are labels, and one button opens the sources | a disputed tag opens its own two sides | the tag jumps to its entry in the sheet |
| PR 7 | 118: the opening ends at 04:00; 39 again, for Friant's label while the card stands | keep 118, and say so on the button; let Friant's words wait until the card closes. Separately: may the last step's *Skip* become "Stay at 14:30"? | the button's word only |
| not in any PR | 312 (a), confirmed on 26 December 2026: names and ordered routes stay under every reading | look again, both ways (F-19): French names under Allied eyes, the four Allied ordered routes under Napoleon's | as now |

---

<a id="pr-0"></a>
## PR 0. The way in

**Built: #144** (1 January 2027; `docs/pr0-way-in/README.md`). What follows is the plan as it was agreed.

**Visitor outcome.** On any window, the first card shows its title, *Begin*, *Explore on my own* and the key's link, and a key that scrolls text scrolls this text.

**Findings.** F-29, F-30.

**Scope.** One layout rule for the card at every size: head and actions pinned, the rows between them scroll. The card's keys, and the same rule in the opening. **Not in it.** The card's words (PR 7), its place, the phone card's height (your 32vh, which keeps the map), any recorded share.

**Files and functions.** `style.css`: 736 to 773 (the docked card), 1044 and 1061 to 1068, 1105 (430 px tall or less), 1211 to 1214. `app.js`: `onWindowKey` (7905), the card's Tab handler (8113 to 8118), `openFirstRun`, `resizeFocus` (8352), the opening's keys (8080 to 8091). `tools/visual/ux4.js`, `thresholds.js` `checkUx4`.

**Dependencies.** None.

**Design.** The rows shrink but do not grow, so a tall window looks as it does now. Below about 320 px of height the fixed parts alone are taller than the card: there the whole card keeps scrolling, and the focused button is brought into view on opening, on Tab and after a resize. A key closes the card only if it has an action of its own
(a row in `KEYS`); Page Up, Page Down, Home, End and the up and down arrows scroll the rows and leave the focus where it is; other idle keys do nothing.

**Effort** S. **Risks.** At 1280 × 720 the text scrolls by about 22 px where the card does now. Two small windows, 400 × 225 and 320 × 256, need the height floor.
**Acceptance.** Existing: every recorded limit. Proposed: on a fresh page at 1600 × 900, 1366 × 768, 1280 × 720, 1366 × 640, 1280 × 600, 1280 × 430, 844 × 390, 667 × 375, 915 × 412, 390 × 844, 360 × 740 and 320 × 568, all three controls lie wholly inside the card and the window, the focus on *Begin*; **today that is true of five of the twelve; of *Begin* and *Explore* alone, of six**.
The same after turning 390 × 844 to 844 × 390 and back. At 390 × 844, Page Down moves the text, the card stays, the focus stays; End brings the last row into view; 1, 2, 3, H, M, D and ? close the card and act; **today every one of the reading keys closes it**. The test reads positions before any tool scrolls. Negative control: today's page, which fails both.
**Scenes.** 844 × 390 and 1366 × 640, fresh. **Checks.** Build, `npm test`, `check:data`, `check:baseline` moved, `ux4` (`tools/ux-step4/block.js`), `check:contrast`, the self-test; one full visual run. **Rollback.** Revert.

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
Allies beyond them; from 12:45 the French centre comes down from the far side and Davout's men are near. Today the view turns through 48, 46, 75, 70, 119, 74, 129 and 122°. Pitch 30° (upright phone 44°). Target and distance: the least distance at which every framed formation, with 9 units round each, stands inside `landFreeRect()` with a 16% margin (phone 6%), clamped to 105 to 230 units (phone 130 to 460).
Follow takes the same goal through its existing easing and its existing 150 px/s caps. Under Play it turns to the climb at 08:25, when Napoleon gives the order; without that lead it reached the
climb 20 minutes late. At the other phases it turns when the phase opens. **Under a headquarters' reading it makes no early turn, and frames only the formations that reading knows at that minute; where it knows none, the phase keeps
today's view.** Without this the eye would leave Sokolnitz for the plateau at 08:25 under the Allied reading, twenty minutes before that headquarters knows of the attack (on the prototype its goal jumps 3.2 km there, E-72). **The same at 12:45:** the goal jumps 3.9 km toward the wheel south, which begins at 13:00 and is not yet known to that headquarters; today it moves 0.7 km. So under a reading Follow also holds the eye where it is at a phase's opening until an event that reading knows has begun in it; that is 12:45 to 13:00 only. Pressing the phase's own button still opens the phase's view. The opening's step 3 frames its own 13 formations (`PHASE_LEAD[5].cast`) at 38° and up to 420 units, both halves of the army.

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

**Dependencies.** PR 5a for the tablet sizes; PR 6 for the rule under a reading, not for its code.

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
- The same at 768 × 1024, 820 × 1180 and 1024 × 768, **once PR 5a has folded the phase text**: the prototype passes all 24 there too. With the text open it fails four of eight phases at 768 and 820 px wide, where the distance limit of 230 is reached. Until 5a stands, no tablet frame is recorded or approved.
- The opening's steps 2, 3 and 4, at the three window sizes of the line above: every formation of the step's view inside. Steps 2 and 4 go by their phase's list for that window; step 3 by its own 13, Buxhowden, Dokhturov, Langeron and Przybyszewski among them.
- Play started at 08:10, at 1600 × 900: from 08:45 to 09:05 the eye at most 150 units away (today 200) with all five formations inside. At every other phase the listed formations are all inside within 20 minutes of battle time of its opening.
- Follow moves the target and every ground point at most 150 px a second, as now. (The phone's jump when its text sheet changes height, up to 456 px a second at 12:45, is not Follow's: it is F-14, PR 5b.)
- With the clock stopped, pressing Follow, or coming back from the paper map with Follow on, lands on the same framed view as the phase button.
- Under both readings, every five minutes: the framed view and Follow's goal stay the same when the formations that reading does not know are taken out of the data. (`eyes.js` tests events only today; it must compare formations, or it tests nothing here.) And under both readings Follow does not turn to the wheel south between 12:45 and 12:59; the prototype fails this (E-72).
- Opening or folding a panel changes neither eye, heading, distance nor clock, and folding it again puts every formation back within 2 px (measured on the prototype, 230 px out and back at 820 × 1180; to be measured on today's page). The ten themes and nine tour stops land where they do today.
- Two negative controls: the old phase views restored on a copy, and, apart from them, the old `followGoal`. Each must make its own half fail.

**Before and after scenes.** 08:45, 08:55, 09:00, 09:30, 10:30, 11:15, 12:45 and opening step 3, desktop and phone. [DIRECTIONS.md](DIRECTIONS.md) has the first four on both; [AUDIT.md](AUDIT.md) has step 3 on a desktop; the rest are to be taken.

**Checks.** The list under [release](#release), steps 1 and 2; `ux3`, `eyes`, `opencard` (the opening's words against the formations each step names); `tools/ux-step3/framing.js` for the day under Follow; both of your devices.
**Rollback.** Revert the merge. No data, no stored state.

---

<a id="pr-2"></a>
## PR 2. Name the fight

**Visitor outcome.** Five to thirteen labels on the Landscape: who is fighting, on both sides, and the ground they fight for. Everything else one pointer move, Tab or switch away. And the line at the bottom says when it speaks of another fight, or of one that has not begun.

**Findings.** F-05, F-08, F-09, F-10, F-31.

**Scope.** From 07:00 to 14:30 the Landscape names PR 1's `frame` formations, one event, the objectives and a place or two. One
switch in Layers, "Names: this action / all". The opening's steps name the plateau, their objectives and, at step 1, the Goldbach, which its text names.
**Not in it.** 04:00 and 17:00, which have no single action and keep today's names. Paper map and Landscape with counters, renaming (PR 3), "Whose eyes?" rules, the event markers and glyphs, which all stay.

**Files and functions.** `app.js`: `PHASE_LEAD` (a new `places` column; `cast` stays the opening's own and unchanged: its 10:30 row is the crest at 11:00, not the north), `mlTierPrep` and `mlCast`
(5828, 5842), `mlCollect` (5854), `updateVisibility`'s `nameRange` (7163), the Layers panel, `LABELS`, `KEYS`. `shell.html` 252 to 254 (the key).
`css-test.js` 1322 to 1335, `app.js` 11387 to 11410 (`castChecks`), `tools/visual/thresholds.js`, `tools/visual/eyes.js` 47.

**Design.** The names belong to the same action as the view, playing or paused: PR 1's rule, so the climb's names come with its view at 08:25. They keep the keylined plate and their grade letter, and ignore the 300 and 170 unit ranges.
The objectives' cross-hairs are named; a place of the same name then stands down. Places, by phase: 07:00 Telnitz, Goldbach; 08:00 Sokolnitz, Goldbach, Pratzen Heights; 08:45 Pratzen Heights, Goldbach; 09:30 Pratzeberg, Pratzen
Heights; 10:30 Blasowitz, the Santon; 11:15 Stare Vinohrady, Pratzen Heights; 12:45 Sokolnitz, Augezd; 14:30 Augezd, Satschan mere, Telnitz. One event box, `leadEvent`'s or the opened one's; the other live events keep their glyph and their marker. **Two exceptions, without which 12:45 on a desktop would be worse than today:** an event's box always brings the names of its own formations, where they are in the picture; and
while the headline is about another fight, the begun event with the largest share of its formations on the list keeps its box too, on a desktop and a tablet only: a phone keeps one event's words at a time, as you accepted in December (`css-test.js` 1377, `runtime-test.js` 1827 to 1834 and the `phonemap` block hold it), and
there the word alone tells.

The headline (the time bar's caption and the Now tab's line) gets one word in a small box before the event: "Next" while the event has not begun; "Meanwhile" when it has, and names nobody on the action's list; nothing otherwise. The order of events (`PHASE_LEAD.lead`) and the event's own name stay as they are. In the five stretches of F-31:

| clock | title | headline with the rule |
|---|---|---|
| 09:30 to 09:44 | The crisis on the Pratzeberg | Meanwhile · Friant retakes Telnitz, then loses it again |
| 10:17 to 10:29 | The crisis on the Pratzeberg | Next · The French take Blasowitz (hour disputed) |
| 10:56 to 11:14 | The northern battle decided | Next, from 11:00 Meanwhile · The Pratzeberg is firmly in French hands |
| 12:45 to 12:59 | The centre turns south | Meanwhile · Rapp's charge meets the Chevalier Guard (hour disputed) |
| 16:56 to 16:59 | Augezd, the ponds and the ice | Next · Napoleon rides over the field after dark |

From 08:25 to 08:45 the title and the text are still Sokolnitz's while the view turns to the climb: both lists are named there, each formation where it is in the picture.
Hover, focus, selection and the order of battle show any other name as now.

**Decisions it reopens.** The label tiers' scope (15 November 2026). The opening's "formations and events only" (#119). Decision 39: on a desktop the live events that do not lead lose their words on the map. Decision 126: the derived plateau figure leaves the map by
default and stays, tagged, in the Now tab and the caption; or, if you prefer, it stays as the plateau's label.
**What would move.** `MOTION.VIS` for the seven Landscape runs; `PHONE.framing` for the phone Landscape cases; in `ux2` the five plain labels of its two still views, the pause cases and the tier rule; the self-test "map layer (UI/UX step 2; the Landscape's tiers …)" (`app.js` 16752 to 16779), which looks for a third-tier name at 12:00 in Watch; `castChecks`' three assertions and its name in the
manifest; two patterns in `css-test.js`. Running those blocks with "All" on keeps most of them as they are: propose that first.
**Fallback:** hold names back only while the clock plays, as Watch already does.

**Effort** L. **Risks.** Someone looks for a formation and sees no name: the switch, hover and Tab must all be tested, and on a touch screen a tap on the men, the order of battle and "Names: all" within two presses: the 08:00 view on a phone goes from 23 texts to 5 (E-70), and a specialist must still find the units it left out. The list is a reading; label it a
design choice. `eyes.js` 47 skips its test of named formations while a cast is set, so unless it is rewritten the leak check would pass without looking.

**Acceptance.** Proposed: at most 14 labels in each phase view and in any frame of Play from 07:00 to 15:00 (the prototype's most was 13, with and without the headline's rule); at least one formation of
each side named; every listed formation named in 95% of the frames it is in view; any other formation named on hover and on focus; "All" gives today's
set exactly at ten clocks; on the phone at 08:45 the Pratzen Heights is named; each opening step names every place its text names; in Play from 08:10 to 09:10 at most 3 labels jump and 6.7 appear or vanish a second (today 6.1 and 13.4, the prototype 0.7 and 1.1). At every minute from 07:00 to 16:59, under all three readings, the word is "Next" exactly when the headline's event has not begun, "Meanwhile" exactly when it has and shares no formation with the action's list (today no such
word: 41 and 45 minutes lack one). Wherever an event's box stands in the picture, each plotted formation it names there is named. Negative control: the test forced to "on the list" fails at 09:30, 11:05 and 12:45. Existing: AA contrast, no label under a panel, no leak in `eyes.js`, rewritten to judge the new names by `readHidden`.
**Scenes.** 08:55, 09:30, 10:30 and 12:45, desktop and phone, paused and under Play; 800 × 450 at 09:00. **Checks.** As PR 1, plus `ux2`, `phonemap`. **Rollback.** Revert.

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

**Effort** S to M. **Risks.** Longer names take room: measure before PR 2 as well as after. The second audit saw the prototype's two longest, Miloradovich's and Kollowrat's, compete with the skyline; it asks for a short name on the map and the full one when the formation is selected. Today's "Miloradovich's Russians" and "Kollowrat's Austrians" already name the commander and are eleven letters shorter: try leaving those two as they are. A label says who commanded a column, not where he stood: from about 10:30 to 12:30 Langeron was with Kamensky, and the dossier should say "commanded by".
CLAUDE.md's rule against fixing data by display: these names are not wrong, only ambiguous, and the pull request should say so.
**Acceptance.** Proposed: no two formations of different sides share a visible label (this check fails today on exactly two pairs). Langeron, Przybyszewski, Dokhturov, Liechtenstein, Bagration, Buxhowden and Napoleon are readable on their formation wherever it is named;
Kutuzov, Soult, Davout, Rapp and Thiébault are exceptions by name, each with its reason. The accessible name starts with the visible words (WCAG 2.5.3).
**Scenes.** 08:00, 12:00, 14:30. **Checks.** `npm test`, `check:data`, `check:contrast`, self-test, `phonemap`, `ux2`, `ux5`, one full visual run. **Rollback.** Revert.

---

<a id="pr-4"></a>
<a id="pr-4a"></a>
## PR 4a. The dossier is never lost

**Visitor outcome.** What takes your dossier away keeps it first, and gives it back. Peek at the field in Clean, follow a link, press a marker, read the sources: you come back to the line you were on.

**Findings.** F-15, F-16, F-33 (Close), F-34.

**The rule.** *What takes your dossier, your hour or your view away keeps it first, and gives it back once. Anything you choose yourself in between replaces it.* One small record of a place (which formation, event or place; card or full; scroll; clock; eye; Follow; the Panels below 1080 px), for as long as the page is open. It stores which dossier, never its text, so that under
"Whose eyes?" it can give nothing back that the reading hides.

**Scope and files.** `app.js`: `select` (7255), `setPresentation` (10704), `showEverything` (10890), the markers (8755, 8839, 8850), `paintDrawerBody` (9105), the links at 9602, 9649, 9669 and 9932, `bindCanvas` (7917), the Esc row (7714 to 7726), `selectTab` and `syncDock` (10739 to 10760), `sheetOpened` and `sheetClosed` (7814), the click that closes a sheet (7871 to 7880). `shell.html` 383, 391 and
402 to 405. `style.css` 102 and 103 (the way-back line is hidden below 1080 px today), 253 to 263. **Not in it.** Anything stored across a reload, browser history, links to a place (your decision 117); the sources sheet's index.

**Dependencies.** None.

**Design.**
- *Out by a press, and back.* A link, a name on the map, a timeline marker or a row of the order of battle that replaces a full dossier leaves "‹ Back to Saint-Hilaire's Division" at its head, in every window. Where there is none to go back to, "‹ Back to Order of battle" stays as it is: it is true, and it was designed (decision 54). (My first version put "Close" there. That was wrong.) A link to the
  very dossier the record holds counts as going back. Formation links stop moving the camera.
- *Out to Watch or Clean, and back.* Those views stay as clear as today. On return the dossier is there, full, at its line, unless you picked another in the meantime.
- *Esc takes one step at a time*: sheet, card, Layers, menu, opening, tour; then Watch or Clean; then the dossier; then the plan; then the theme. Today one Esc out of Clean takes two or three of them.
- *Empty ground* does nothing while a full dossier is open.
- *A sheet pauses the battle* and lets it go on when it closes, whichever door opened it. Today the dossier's own button stops the clock; the "?" and "Accuracy and sources" let about five minutes of battle a second run on behind them.
- *Close stays.* (This one is small and waits for nothing: it may go with PR 0 or alone.) Both sheets, the sources and the help, get a bar that does not scroll, with Close in it, 44 × 44 px for a finger, and in the sources sheet the name of whose statements these are. The margin, Esc and the focus going back stay as they are. A press that begins inside the sheet never closes it.
- *Each tab keeps its own scroll*, and opens at its head the first time.

**Effort** L. **Risks.** Over-eager restoring: a new choice, × and Close drop the record. Focus order. On a phone the day track's "Back to 09:30" and this line must each say to what.
**Acceptance.** Proposed, at 1600 × 900, 1024 × 768 and 390 × 844, by mouse, key and touch. From 09:30, Saint-Hilaire's full dossier, scrolled:

| out and back by | today | must be |
|---|---|---|
| the event link and "Formations concerned" | short card, at the top; eye moved, Follow off | the same formation, full, scroll within 2 px, clock, eye, Follow |
| a timeline marker, then the way back | no way back, and the clock has moved | the same |
| Watch or Clean, by key, by button, by Esc | nothing open | the same |
| Landscape, paper map, Landscape | kept | kept |
| a click on empty ground | nothing open | still open; ×, Esc and "Back" still close it |
| Watch or Clean, and meanwhile the clock or the eyes change | nothing open | the same dossier at the same heading, its content for the new hour or reading; never the old hour back |
| the dossier closed on purpose, then Watch and back | nothing open | nothing open |
| the help sheet on a phone held sideways, scrolled one screen | Close at −270 px | Close in reach |
| the sources sheet, scrolled to its end | kept, but Close is out of reach | kept, and Close can be pressed at any scroll position (`elementFromPoint` at its centre is the button) |
| *Order of battle* scrolled, then *Now* | *Now* opens with its title out of view | each tab where it was |
| "?" opened under Play for 5 s | the clock runs on | it stands, and goes on after |

Under a reading that hides the formation, the dossier put back is the one that reading would open. Negative control for each row.
**Scenes.** 09:30 Saint-Hilaire, desktop and phone. **Checks.** As PR 3, plus `trail` and its negative control, `tools/post-audit/trail-sheet.js`, `nowtab`; `app.js` 15507 ("entering Watch clears selection, chip and dimming") stays true. The harness's narrow-layout check (`harness.js` 608, `thresholds.js` 1059) wants the Panels shown after Watch and Esc at 1000 px: either they stay out of the record, or that line is restated on your word. **Rollback.** Revert.

<a id="pr-4b"></a>
## PR 4b. The view comes back

**Visitor outcome.** See where something is happening without losing the hour or your view. Know when a plan is on, and switch it off.

**Findings.** F-17, F-31 (the way there and back), F-34 (the tour).

**Scope and files.** `app.js`: `setPlan` (4894), `paintPlanText` (4927), `eyeEnter` and `eyeLeave` (4717 to 4736), `paintSituation` (8521), `centreOnMap` (8478), `startTour` and `exitTour` (4964 to 4981), `openingEnd` (5112), `syncSelChip` (8407). **Not in it.** The plans' content; where a phase, an act, a theme or a vantage takes you: those are destinations you asked for (decision 47).

**Dependencies.** PR 4a's record.

**Design.** *Show where.* When the headline's event lies outside the free map, its line in the Now tab is a button that centres the map on it; the clock stays. It then reads "Back to the action" and restores eye, Follow and selection. Never by itself; never for an event the reading hides. *Plans.* A badge on the map, "Plan shown: Allied and French · Clear", built like the sightline badge. Leaving a plan, or
the eye-level view, gives the eye back if you have not moved it. The Plans sentence becomes: "The heavy arrows are the intended lines of march as this map reads the two plans. To set them beside what each formation did, turn on Ordered routes and Skeleton: whole day in Layers." *The guided tour.* Left from wherever you began it, the bar at the foot offers "Back to 09:30,
Saint-Hilaire's Division". Who had nothing open sees no bar. The same after an opening begun from the tools only if you say so: decision 118 ends it at 04:00 with Play "the single next action".

**Effort** M. **Risks.** One more control in the phone's sheet, whose height must not change (F-14). While the clock plays, *Show where* must pause it, or Follow pulls the eye back. **Acceptance.** Proposed: at 09:30 and 12:45, 390 × 844 and 1600 × 900, the button stands exactly when the event's place is outside the free map; one press brings it inside with the clock unchanged, the next restores the eye within
0.1 units, Follow and the selection (today no such control; going to the event moves the clock and turns Follow off). The badge is there exactly while a plan is drawn. Tour begun at 09:30 from Saint-Hilaire's dossier, left, *Back*: all of it returns (today 04:00 and nothing open). First visit, *Begin*, *Skip*: exactly as today. **Scenes.** 09:30 and 12:45 on a phone; Both plans. **Checks.** As PR 4a,
plus `eyes`: a hidden event never gets the button. **Rollback.** Revert.

<a id="pr-5"></a>
<a id="pr-5a"></a>
## PR 5a. The tablet's text folds

**Built: #157** (2 January 2027; the owner's yes; `docs/pr5a-tablet/README.md`). What follows is the plan as it was agreed.

**Visitor outcome.** On a tablet held upright, or in a half-width window, the attackers stand in the picture instead of under the text.

**Findings.** F-13.

**Scope.** From 721 to 1079 px wide and over 600 px tall, the phase card starts folded to one row, 78 px: the hour and the title, with the grip the phone already has beside them. Open, it is today's card. The visitor's choice then holds for the visit. **Not in it.** The phone (5b), the docked panel from 1080 px, the tools: no menu is added.

**Files and functions.** `style.css` 661 to 682, with 1169 to 1215 as the pattern; `shell.html` 72 (the grip); `app.js`: `syncPhone`, `setDSheet` (10740 to 10820), `paintDispatch` (9027), and a new query beside `SMALL_Q`, which stays as it is because `css-test.js` 1183 holds its text. `tools/visual/cases.js`, `thresholds.js`.

**Dependencies.** None. It about doubles what today's camera shows in an upright window (13 to 27 of 46 listed formations over the eight phases at 768 × 1024) and adds a sixth at 1024 and 1079 × 768 (27 to 31, 28 to 33); and PR 1 cannot be judged there without it.

**Design.** Folding never changes eye, heading, distance or clock; the map slides so that the aimed-at point stands in the middle of what is free, as now (230 px at 820 × 1180), and folding brings every formation back within 2 px. The reader's place in the text is kept when it is folded and opened in the same phase; a new phase starts at its top. (Today `setDSheet` sends it to the top when folded in a window 431 to 600 px tall, and a phase change can land a reader in mid-text.)

**Decision it reopens (yours).** 58, below 1080 px "the dispatch stays a card there", in its default state only. **Fallback that moves no recorded limit:** fold only below 900 px wide; the climb at 1024 × 768 is then seen from 229 units instead of 125.

**Effort** S to M. **Risks.** A specialist on a tablet needs one press to read. `narrow-1024`'s recorded limits (9 drops, clear area 0.532 and 0.628) move, and `smallwin`'s edge between 600 and 601 px; each needs your word. **Acceptance.** Proposed, at the first minute of the eight phases:
- Folded, one clear rectangle fills at least 65% of the window at 768 × 1024 and 820 × 1180, 60% at 721 × 900, 55% at 1024 × 768 and 1079 × 768. Today, open: 28, 33, 24, 36 and 38%. A stand-in folded to 78 px gives 66, 70, 61, 56 and 56. (With one line of text as well, at 104 px, it gives 63, 68, 59 and 52, 1079 not measured: the line costs the targets.)
- No listed formation's centre lies under a panel, with PR 1 in place. On its own it must show, over the eight phases together, at least as many as today (stand-in: 27 against 13 at 768 × 1024, 28 against 15 at 820 × 1180, 26 against 13 at 721 × 900, 31 against 27 at 1024 × 768, 33 against 28 at 1079 × 768;
  at 14:30 alone the two wide windows lose one, 5 of 9 against 6).
- Fold, open, fold, paused, at 768, 1024 and 1079 px wide, at 08:45, 09:30 and 12:45: same eye and heading, every formation back within 2 px, the text within 2 px of its place. At 1080 px, where the panel docks, the same clock keeps the same eye.
- The grip works by mouse, touch, Enter and Space, says whether it is open, and is at least 24 × 24 px. Negative control: the card starting open.
**Scenes.** 768 × 1024, 820 × 1180 and 1024 × 768 at 08:45, folded and open. **Checks.** As PR 0, plus `smallwin`, and `opencard` at 1024 × 768. **Rollback.** Revert.

<a id="pr-5b"></a>
## PR 5b. The phone's phases

**Visitor outcome.** On a phone a phase is two presses away without scrolling, the event is written once, and the map stands still while it plays.

**Findings.** F-14; F-37 as a rider.

**Scope and files.** `shell.html` 73 to 83; `style.css` 407 to 412 and 987 to 1028; `app.js`: the phase list (8712 to 8721), `setDSheet` (10813), `fitCaption` (8576), `paintSituation` (8521), `syncViewOffset` (7368); `buildActs` (8885) and the help's row on groups (7743). **Not in it.** The phone's rail; the timeline's press targets (your decision 166 (a)).

**Dependencies.** PR 1; but the repair of the lost focus waits for nothing and may go with PR 0.

**Design.** A visible "Phases" button at the right of the sheet's clock line opens the sheet already scrolled to the list, the current phase in view and focused. Choosing one folds the sheet and gives the focus back to that button. The event is written once in Study, in the sheet, not again in the caption; the plateau figure and its strength caveat stand together or not
at all. While Play runs the closed sheet keeps one height. Rider: each act's accessible name ends with the hour Enter takes it to, and the help says that a press on the timeline takes the phase beneath.

**Effort** S to M. **Risks.** Room on the clock line at 360 px. **Acceptance.** Proposed, at 390 × 844 from 04:00: two presses reach 08:45 with no scroll (today the row is about 1,250 px below the open sheet's edge); the focus then stands on a visible control (today it falls to the page, and Tab starts at *Menu*); under Play from 07:00 to 15:00 the free map's lower edge does not
move (today 56 px at 12:45); no press target under 24 × 24 px is added. The harness must press without its scripted scroll (`harness.js` 698). Pressed at a quarter, half and three quarters of its width, each act goes where its tooltip there says it goes. After a phase is chosen by key its new hour and title are spoken once, and the next Tab starts from the control that opened the list. For each of the five acts the accessible name says that Enter opens its first phase, with the hour, and a press by coordinates on the painted name lands on the phase beneath it (a scripted click on the button cannot show this). **Scenes.** Phone at 04:00 and 08:45. **Checks.** As PR 1, plus `phonemap`. **Rollback.** Revert.

---

<a id="pr-6"></a>
## PR 6. What a headquarters can know

**Built: #147** (1 January 2027; all three decisions agreed; `docs/eyes-2027-01/README.md`). What follows is the plan as it was agreed.

**Visitor outcome.** Choose a headquarters' eyes, and the map, the card and "What changed" tell only what that headquarters could know at that minute. What the map itself knows is still there, and says whose account it is.

**Findings.** F-18, F-20, F-21, F-27, F-32.

**The rule, one sentence to approve.** "Under a headquarters' eyes, the map, the card and 'What changed' give only what that headquarters could know at this minute: of the enemy, the troops it knows, where they stand and what they are doing, never their orders or their next move. Everything else is this map's own account of the day."

**What may use hindsight, and must say so:** the timeline's markers, the phase's title, text and notes, the tour (named today); the ten themes and an opened event's dossier (not named today); in the full dossier the day, the role, strength, dress and sources; the order of battle and places; the plans, their ordered routes and objectives, and the names on lines and group arrows, by your decision 312 (a). The Command tab states
what each side knew and did not know; it is the reading itself. **The timeline keeps all thirty events**, and under a reading it says so beside the reading's own line ("the timeline is this map's account"): filtering it would take away the history the page promises. **An event opened there that the reading hides** (4 of them as the Allies, 5 as Napoleon) opens with that sentence above its title, not under it, and with the title, the reasons and the formations under the heading "This map's account"; the focus lands on the sentence.

**Scope and files.** `app.js`: `compactCard` (9339), `dossierEvent` (9897), `dossierFormation` (9504, its "Timing" and "Dated by" rows, 9582, 9611), `objRow` (9733), `syncSelChip` (8415), `paintChanges` (9001), `eventHidden` (4634), `ovReadSync` (3146), `liveKnown` as Follow asks it (10594), `skelScope` and `skelUpdate` (2296, 2362), `EYES.OWN` (4575), `paintCommand` (4534), the sources sheet's paragraph (10369),
`paintDispatch` (9027), `paintSituation` (8521). `tools/visual/eyes.js`, `runtime-test.js`. **Not in it.** The knowledge model, `KNOW_OVERRIDE`, every guarded name; the map's lines, boundary names and plans (F-19, a question and not a fix).

**Dependencies.** None. Do it in two steps: first what needs no decision.

**Design, step 1, no decision needed.** The Evidence skeleton leaves out the formations the reading does not know, and its key takes the reading and the minute. `eventHidden` is also true for an enemy event whose hour has not come, so glyph, label, press and Follow's look-ahead agree; an enemy's "From 13:00: …" gives way until then, on the card, in "What changed" and for its arrow.
With everyone's eyes, "What changed" takes its seven rows from both sides in turn, and after dark its heading says "What changed after dark".

**Step 2, on your word (251 (a)).** On the card of a formation the reading does not know, one pill, "Not known", in place of status, grade and timing, and no objective row; on the card of an enemy it does know, no objective row, and a word when it is known by report only. In the full dossier the objective, the "Timing" and the "Dated by" rows move under "Its day", which opens with "This map's own
account of its day, not what %r knew at %c." The three acts whose words are an order (Napoleon's at 08:45 and 12:45, Kutuzov's at 08:45) give way to "Its orders are not shown under this reading." Under the phase title, while a reading is on: "This text is the map's own account of the whole battle. It does not change with the reading." The plateau figure adds "counting only the formations
this reading shows", and keeps "derived".

**Effort** M: step 1 is S. **Risks.** Five checks hold what changes, and none may be loosened: `runtime-test.js` 1841 and `eyes.js` carry their own copy of the seven-row rule and demand today that an enemy event be drawn early; `runtime-test.js` 1987 to 1993 and the self-test at `app.js` 11029 to 11044 demand that a bound arrow is drawn whenever its formation is known (both take "and its dated move has begun"); `runtime-test.js` 1968
to 1979 demands that a known enemy's act is printed, so the three acts of step 2 become its stated exceptions; `tools/post-audit/objective-mutate.js` 27 matches the line that changes; names get different room, so recorded counts under a reading may move. The rule must not be sold as history: that no headquarters knew the other's orders is a
design choice with no source, and the sentence keeps "a model reading".
**Acceptance.** Every five minutes from 04:00 to 18:00, both readings, by the page's own functions:

| on a card, or on the map | today | must be |
|---|---|---|
| status pill of a formation or corps the reading does not know | 3,428 of 3,428 | 0 |
| its objective | 1,208 | 0 |
| an objective of an enemy the reading does know | 969 | 0 |
| a clock time of its coming move in the dossier's "Now" part | 919 | 0 |
| clocks at which the skeleton marks a formation the reading does not know, Allied / Napoleon's | 169 / 168 of 169 | 0 / 0 |
| clocks at which Follow aims at an enemy event not yet begun | 56 / 30 | 0 / 0 |
| events the reading hides, opened from the timeline, that give their content before saying whose account it is, Allied / Napoleon's | 4 / 5 | 0 / 0 |
| "Not known" beside an objective or a status, after the eyes change on an open full dossier (04:00, Saint-Hilaire) | yes | no |

And: with everyone's eyes every card and dossier is word for word today's; the full dossier still holds every objective, role and hour, under the sentence that says whose account it is; "What changed" has rows of both sides in every phase where both have entries. `eyes.js` must read the drawer, which it skips today (29): that is how a walk with zero leaks at 169 clocks stood beside
1,208 printed objectives. Negative controls: each rule put back alone fails.
**Scenes.** 04:00 Saint-Hilaire, 08:45, 12:53, both readings. **Checks.** `npm test`, `check:data`, `check:contrast`, the self-test, `eyes`, `tools/post-audit/eyes-mutate.js`; one full visual run. **Rollback.** Revert; step 1 and step 2 apart.

---

<a id="pr-7"></a>
## PR 7. Play first

**Visitor outcome.** The one filled button is the one to press. The first card says what happened here before it explains the colours.

**Findings.** F-12, F-22, F-35.

**Scope and files.** `style.css` (113 to 116, 465), `shell.html` (423 to 443), `app.js` `LABELS.card`. **Not in it.** The opening's length or stops.

**Design.** Play filled; Follow and the speeds take the quiet pressed look `.act-btn[aria-current]` already has. One line between the card's title and its
rows: "On 2 December 1805 Napoleon has given up the Pratzen plateau and holds his right thinly; the Russians and Austrians form to attack it." While the opening runs, "Begin the opening" leaves the tools (today it stands there, pressable, during the opening itself, E-75). "Finish" becomes "Finish, back to 04:00", the hour filled in by the page (`css-test.js` 978 forbids a typed figure; the label is `LABELS.opening.finish`, `app.js` 7655, written at 5058, and the self-test at 15263 compares it word for word, so it must compare the filled text). The line is a new wording of the page's own first act line, for you to approve; "It is a reconstruction from the
sources" follows directly under it, so the row on grades moves above the row on colours. While the card stands, Friant's label at Raigern keeps its glyph and drops its words.

**Dependencies.** PR 0. The new line takes four rows on a desktop, about 100 px: without pinned actions it would push *Begin* out of sight at 1280 × 720.

**Effort** S. **Risks.** The card's height; decision 39 (a live event's label is never dropped). At 320 × 568 only 51 px of the card's text show, and this sentence needs about 100, so half of it would be out of sight. The second audit's answer is a two-line question, with the meaning of A, B and C behind a link. Measure both at 320 and 390 px wide before you choose. **Acceptance.** Proposed: Play is the only filled
control in the time bar at rest; the card's first line names the date, both sides and the plateau; all three controls stay wholly visible at PR 0's twelve sizes (not "nothing scrolls at 1280 × 720", as I first wrote: the card scrolls there today, by 22 px). The last step's button names the clock it goes to, and the bar stays on one row at 390 and 320 px.
**Scenes.** First frame, desktop and phone. **Checks.** As PR 3, plus `ux4` (`tools/ux-step4/block.js`) and the fixed views first-run, first-run-laptop and phone-390-first. **Rollback.** Revert.

---

<a id="pr-8"></a>
## PR 8. Check one claim

**Visitor outcome.** Where a card says "The sources disagree", one press shows who says what, under the sentence, with the pages.

**Findings.** F-33 (its second half; Close is PR 4a's).

**Scope.** In the dossiers of formations, events and places, the tag on a disputed statement is wrapped in a button (the `<span>` itself unchanged: `runtime-test.js` 711 and 747 find every tag by its exact markup) that opens that statement's own works under it: each with the side it supports, its page links and the note. Under the list, one link opens the whole sheet as now. **Not in it.** The other tags ("Read in a source", "This map's reading"), which stay labels; the sheet's order; any claim, side or
note, all guarded in `narrative.js`.

**Files and functions.** `app.js`: `claimTag` (9711), one listener on the drawer, `claimDetail` (10270), which already draws exactly this for the sheet, `drawerMorph` (9143); `LABELS`; `style.css`.

**Dependencies.** None; reads better after PR 4a.

**Design.** The data is ready: the tag carries the statement's id, and `STATEMENT_CLAIMS` holds its sides. 87 of the 126 disputed statements can be shown with a tag today, one to three in a dossier, often none. The list opens in place, so the sentence being checked stays in view, which the sheet does not allow and does not quote. Under a reading the button exists only where the tag is printed, so it can
give nothing away.

**Decisions it reopens (yours).** 187 (iv) and 203: tags are labels, and one button opens the sources. **Fallback:** the tag jumps to its own entry in the sheet.

**Effort** S to M. **Risks.** Under Play the dossier is repainted each minute: an open list must survive it. The longest dispute has about 1,700 characters in a column 249 px wide. **Acceptance.** Proposed: from the event card "Saint-Hilaire and Vandamme climb the slope", one press shows its four works, their four sides and the note, with the sentence still on the screen; clock, camera, selection and
scroll unchanged; a second press closes it; the same for all 87, each opening its own statement and no other; by key and touch, its state announced. Today the tag takes no press. Cases to test by name: two statements that share an author or an hour; a statement with no direct reference, which keeps its plain tag; a citation of several page images. Only disputed tags become stops for Tab, not all nine of a long dossier. Negative control: the wrong statement opened. **Scenes.** 08:45, that event; 10:30, Blasowitz. **Checks.** As PR 4a. **Rollback.** Revert.

---

<a id="pr-9"></a>
## PR 9. The counters' key

**Visitor outcome.** On the paper map a newcomer can learn in one press whose a counter is, and what the marks on it mean.

**Findings.** F-36.

**Scope and files.** `shell.html` 150 to 162 and 223 to 310; `app.js`: `paintLegend` (6497), `paintKey` (8229), `showKeyFromCard` (8282), `LABELS`. **Not in it.** The counters, their colours and marks, the title plate, a prompt at the entry, a new panel (your decisions 29 and 49).

**Dependencies.** None.

**Design.** Two rows join the key while counters are drawn: "A counter's frame: its side, blue French, amber Allied" and "A line from a counter or a name to a dot: where it stands". The grades stay the first three rows; nations, frame, line and the X marks follow them. In the Layers panel, which is where a visitor presses *Paper map* and which stays open, one line under the ground buttons, "Counters: the
key", with one sample counter, opens the key at those rows.

**Effort** S. **Risks.** The key grows by two rows. **Acceptance.** Proposed: with counters drawn, both rows are in the key and in the help, within its first nine rows (today neither exists, and the X marks are the twelfth of thirty); from a press on *Paper map* they are in view in one more press at 1600 × 900, 1024 × 768, 390 × 844 and 844 × 390, and Esc gives the focus back. `wp08Checks` is extended, none of
it loosened. **Scenes.** 09:30 on the paper map. **Checks.** As PR 7. **Rollback.** Revert.

---

<a id="pr-18"></a>
## PR 18. Read without 3D

**Visitor outcome.** Where the browser cannot draw the map, the battle can still be read: who fought, in what order, what is disputed and who says so.

**Findings.** F-58, from the second audit.

**Scope and files.** `shell.html`: the start-up guard and `#boot-fail` (30, 462 to 503). `app.js`: one function that writes the text, `LABELS`. `style.css`. **Not in it.** A drawn map, a second copy of any text, anything stored.

**Design.** Beside *Reload*, one more button: "Read the battle as text". It opens, in the page, the ten phases in order with their hours, titles and texts; under each its events with their hours, "the hour is disputed" where it is, and who says what; before them one paragraph on what A, B and C mean and that this is a reconstruction; after them the works with their links. All of it is written when the button is pressed,
from the data the page has already loaded: with 3D switched off I found the phases, events, statements and labels all there. If they are not there (a broken download, three.js blocked), only *Reload* stands, as now. The message itself gains the one thing a visitor can do: try another browser, or switch on hardware acceleration.

**Dependencies.** None. **Effort** S to M. **Risks.** The guard makes the page inert; the text must be the one part that is not. The guard also sends every Tab back to *Reload* (`shell.html` 497 to 500), and `tools/visual/boot-check.js` 125 to 130 demands it. Both must change, on your word: Tab then goes round *Reload*, the new button and the text, and still never reaches the page behind. About 2,000 words of phases, and the events beside them, need headings a screen reader can walk. The same text would serve a blind visitor on a working browser: offer it there only if that is asked for.
**Acceptance.** Proposed: with 3D off, a visitor using only the keyboard reaches every phase, every event and one cited page; today there is no control but *Reload*. With three.js blocked only *Reload* stands, as now: there `app.js` stops at its line 111, before its labels, its words for A, B and C and the page links exist, and a reload can mend that case. Every sentence is word for word the map's. A working browser starts as now, with the same first frame. Negative control: the data removed, no button. **Checks.** `npm test`, `check:contrast` (its start-up cases), the self-test;
the full visual run. **Rollback.** Revert.

---

## Every finding has a place

| finding | goes to | finding | goes to |
|---|---|---|---|
| F-01 phase views look past the fight | PR 1 | F-15 a link loses the dossier | PR 4a |
| F-02 Play shows the climb from too far | PR 1 | F-16 a stray click closes the dossier | PR 4a |
| F-03 the phone inherits both | PR 1 | F-17 a plan outlives its tab | PR 4b |
| F-04 no check looks there | PR 1 | F-18 the card says "Not known", then tells | PR 6 |
| F-05 everything is named at once | PR 2 | F-19 French names under Allied eyes | your decision, below |
| F-06 story names and map names differ | PR 3 | F-20 the text is all-knowing and does not say so | PR 6 |
| F-07 two Guards, one name | PR 3 | F-21 enemy events named early | PR 6 |
| F-08 the opening unnames the plateau | PR 2 | F-22 Follow outranks Play | PR 7 |
| F-09 Kamensky nameless at his moment | PR 2 | F-23 streams look like roads | [PR 13](GRAPHICS.md#pr-13) |
| F-10 names jump | PR 2, measured again | F-24 a sun with no sunlight | [PR 14](GRAPHICS.md#pr-14) |
| F-11 the opening hurries the climb | later, after the human test | F-25 the hill is flat from above | [PR 12](GRAPHICS.md#pr-12) |
| F-12 the first screen leads with Friant | PR 7 | F-26 the Third Column after the capture | your decision, below |
| F-13 the phase text hides the French | PR 5a, before PR 1 on a tablet | F-27 "What changed" shows one side | PR 6 |
| F-14 phone: phases hidden, event thrice, lurch | PR 5b | F-28 old words at the Santon | later, small |
| F-29 the first card hides its buttons | PR 0 | F-30 reading keys throw the card away | PR 0 |
| F-31 headline and picture tell two fights | PR 2; the way there and back, PR 4b | F-32 the skeleton shows hidden troops | PR 6, step 1 |
| F-33 Close scrolls away; a disputed tag leads nowhere | PR 4a; PR 8 | F-34 the page forgets where you were | PR 4a; the tour, PR 4b |
| F-35 "Finish" goes back ten and a half hours | PR 7 | F-36 the counters' frame is not in the key | PR 9 |
| F-58 no way to read without 3D | PR 18 | | |
| F-37 an act's name, click and key | PR 5b, as a rider | F-38 to F-57, the picture | [GRAPHICS.md](GRAPHICS.md), each with its pull request |

## Later, and why

- **The opening's content (F-11).** The three tour stops that explain the idea are left out. Put "Why the Pratzen matters" in and play the climb at normal
  speed only after the human test shows whether people miss it. Recutting before then is guessing.
- **The streams, the sunless sun and the flat hill (F-23, F-24, F-25)** stood here in the first version, with the advice to shade the Overview from a low sun. That advice was wrong: it would be a second light against the hour. They are now in [the second track](GRAPHICS.md).
- **The streams' true courses.** Outside Sokolnitz they are nearly straight, up to 1.8 km from any stream of today, and two brooks are not drawn (CL-GEO-03 and 04). [PR 13](GRAPHICS.md#pr-13) makes the water look like water; only a data task of several days puts it where it was. On your word, and best before PR 13.
- **The Russians' packs, and Blasowitz burning.** Both are in the record and not in the picture ([GRAPHICS.md](GRAPHICS.md#packs)). Small data tasks, on your word.
- **The fog that came back at Telnitz.** At 09:30 the page's own line has the French "lose it again in the fog"; the drawn fog is then almost gone (5% against 35% at 08:55, E-61). Two reports and a history support a second bank there; its extent is not read. A small data task, on your word.
- **A still camera for Follow on large screens.** B's frame never moves, and its names jump least ([DIRECTIONS.md](DIRECTIONS.md)). Its heading is already in PR 1. Decide
  the rest after the human test.
- **F-19, your decision 312 (a).** You kept the French names and both plans under every reading. At 04:00 the page's own Command tab says the Allies knew the French had pulled back behind the Goldbach, and did not know that
  divisions stood across it, while the map writes "Soult's assault · Legrand". And the mirror, which I had missed: under Napoleon's eyes, from 04:00 to 06:55, the map draws the four ordered routes of the Allied disposition by name. My advice: reverse it both ways, for the names and routes of troops the reading does not know; keep the line, and keep plans with a sentence beside them. Until you say so, nothing changes.
- **F-26, a historical question.** When the Third Column broke out, and when its marker should leave the map, need sources and a data task. The two slips on its card can go with any pull request that touches `compactCard`; so can **F-28**.

## Cut

A new art style, generated imagery, sound, a newer three.js, a framework, a second scale, more panels, more tour stops, stars and a moon, falling snow or snow on the ground (an overcast evening is a question in [PR 14](GRAPHICS.md#pr-14)), folding the tool rows away (tried: it gave the paper map a little room and nothing else I could
measure), any new animation that the data does not hold. None of them helps a visitor find the hill.

---

# Prompts, in the order to send them

Six are ready: PR 0, 6, 5a, 1, 2 and 3. Each stands alone in a new Claude Code session, once this folder is on `main`.

**Read the lines under "I AGREE TO" before you send one.** They are written in your voice, but you have not agreed to anything yet: they are the decisions each pull request needs, and the [decision sheet](#decisions) says what each replaces. Strike out what you do not want; the fallbacks are in the pull request's own section above.

## Prompt for PR 0

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request, "The way in". On a fresh page, in any window, the first card shows its title, "Begin", "Explore on my own" and the link to the
key; only its text scrolls; and a key that scrolls text scrolls this text instead of closing the card.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, findings F-29 and F-30, and ROADMAP.md's PR 0. In a window 1366 x 640 Begin is cut in half and
Explore is out of sight; on a phone held sideways (844 x 390) no button shows at all, and the focus stands on one nobody can see. It is a regression of
#115, which made the card longer. At 390 x 844, 139 of the text's 353 pixels show, and Page Down, the arrows, Home and End each close the card.

I AGREE TO: nothing that reopens a decision is needed. If you find that one is, stop and ask.

DO
- style.css: one rule for the card at every size in place of the partial ones (the docked card 736 to 773, the phone 1044 and 1061 to 1068, 430 px tall or
  less 1105, short windows 1211 to 1214): title, actions and the key's link keep their size, the rows between them shrink and scroll, and do not grow, so a
  tall window looks as it does now. Below about 320 px of height keep the whole card scrolling.
- Wherever the card itself still scrolls, bring the focused button into view when the card opens, on Tab and after a resize (openFirstRun, the card's
  Tab handler at app.js 8113, resizeFocus at 8352: shown(), 8330, tests the window's edges, not the card's).
- onWindowKey (7905): a key closes the card only if it has an action of its own, a row in KEYS. Page Up, Page Down, Home, End, up and down scroll the rows
  and leave the focus where it is. Other idle keys do nothing. The same test in the opening's key listener (8080 to 8091), and the one word in the "?" sheet
  that says any other key ends it.
- Do not change the card's words, its place, or the phone card's height.
- tools/visual/ux4.js and checkUx4: the twelve sizes of ROADMAP.md's PR 0 and the reading keys, with positions read before any tool scrolls to a button, a
  turn from 390 x 844 to 844 x 390 and back, and a negative control: today's page must fail both parts.

LIMITS. No recorded limit should move. If one does, measure it, show me what was, what is and the cause, and wait.

CHECK, one browser at a time: npm run build, npm test, check:data, check:chronology, check:baseline (moved to the new build), tools/ux-step4/block.js,
check:contrast; on GitHub the push checks and one full visual run. Show me fresh pages at 844 x 390, 1366 x 640, 1280 x 600 and 390 x 844, before and after.

Finish with CHANGELOG.md, the readme numbers and a draft pull request. Say what was not verified; no real phone has shown this. Do not merge.
```

## Prompt for PR 6

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request in two commits, "What a headquarters can know". Under "Whose eyes?" the map, the card and "What changed" tell only what that
headquarters could know at that minute; everything else is the map's own account, and says so.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, findings F-18, F-20, F-21, F-27 and F-32, and ROADMAP.md's PR 6, whose list of exceptions and table
of counts you need. At 04:00 under the Allied reading Saint-Hilaire's card says "Not known to Allied headquarters" twice, and between the two "Await the
signal in the Goldbach valley". Over the day the cards print 1,208 objectives and 3,428 statuses of troops the reading does not know.

COMMIT 1 needs no decision of mine.
- skelScope and skelUpdate (app.js 2296, 2362): leave out every formation for which readHidden is true; the key takes the reading and the minute.
- eventHidden (4634) is also true for an enemy event whose hour has not come, so that its glyph, label, press and dossier links agree, and Follow's
  16-minute look-ahead (liveKnown in followGoal) does not turn toward it. An enemy's "From HH:MM: ..." gives way until that hour: on the card, in "What
  changed" and for a bound arrow (ovReadSync).
- paintChanges: with everyone's eyes seven rows from both sides in turn; after dark the heading "What changed after dark".
- dossierEvent (9897): an event the reading hides, opened from the timeline, begins with its "Not known to ..." sentence, above the title. Then comes the
  heading "This map's account", and under it the title, the reasons and the formations. Move that sentence, do not reword it: css-test.js 1392 and
  runtime-test.js 1857 hold its words.

COMMIT 2. I AGREE TO, for this pull request only:
1. Decision 251 (a) is reopened for objectives and for the "Timing" and "Dated by" rows. On the card of a formation or corps the reading does not know, one
   pill "Not known" in place of status, grade and timing, and no objective row; on the card of an enemy it does know, no objective row, and a word where it is
   known by report only. In the full dossier those rows move under "Its day", which opens with "This map's own account of its day, not what %r knew at %c."
2. The three acts whose words are an order (gqg at 08:45 and 12:45, ahq at 08:45) give way to "Its orders are not shown under this reading."
3. These sentences: the rule in ROADMAP.md's PR 6, beside the control and in the sources sheet, with its exceptions; under the phase title while a reading is
   on, "This text is the map's own account of the whole battle. It does not change with the reading."; at the plateau figure, "counting only the formations
   this reading shows".
If I have struck any of these, leave that part out and say so.

DO NOT filter the timeline: all thirty events stay. Do not touch the knowledge model, KNOW_OVERRIDE, OVERLAYS, FORMATIONS, EVENTS or any guarded name. The
names and ordered routes on the map stay (decision 312 (a)). Do not write that a headquarters historically knew or did not know something: it is a model reading,
and the page must go on saying so.

CHECKS TO CHANGE, none loosened: runtime-test.js 1841 and eyes.js carry their own copy of the seven-row rule and demand today that an enemy event be drawn
early; runtime-test.js 1987 to 1993 and the self-test at app.js 11029 to 11044 demand a bound arrow whenever its formation is known (add "and its dated move has
begun"); runtime-test.js 1968 to 1979 demands that a known enemy's act is printed (the three acts of commit 2 become its stated exceptions); objective-mutate.js 27 matches the line that changes; css-test.js 1213 wants EYES.OWN to be one sentence, used twice. New, headless, every five
minutes, both readings: all eight rows of ROADMAP.md's table, today's figure and the one it must be. eyes.js reads the drawer at the ten phase starts (it skips it today, line
29). With everyone's eyes every card and dossier is word for word today's. Each rule put back alone must fail. Recorded counts under a reading may move:
measure them on GitHub's pinned browser, show me what was, what is and the cause, and wait for my word.

CHECK, one browser at a time: build, npm test, check:data, check:chronology, check:baseline moved, check:contrast, the eyes block and its controls; on GitHub
the push checks and one full visual run. Show me Saint-Hilaire's card and dossier at 04:00, "What changed" at 08:45 and 12:53, both readings.

Finish with CHANGELOG.md, the readme numbers and a draft pull request. Do not merge.
```

## Prompt for PR 5a

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request, "The tablet's text folds". From 721 to 1079 px wide and over 600 px tall, the phase text starts folded to its hour and title, so that the
attackers are in the picture and not under the text.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, finding F-13, and ROADMAP.md's PR 5a. At 768 x 1024 the card takes 44% of the window, and the
roadmap's camera (PR 1) fails there while it is open.

I AGREE TO, for this pull request only:
1. Decision 58 is reopened in its default state only: the phase text below 1080 px stays a card over the map, and starts folded to one row, 78 px: the hour and the title, the grip beside them. Open, it is today's card. My choice then holds for the visit.
2. narrow-1024's recorded limits and smallwin's edge between 600 and 601 px may be restated, and fixed views at 768 x 1024 and 820 x 1180 added: measure on
   GitHub's pinned browser, show me what was, what is and the cause, and wait for my word before writing any number.

DO
- Use the phone's grip and setDSheet; a new query beside SMALL_Q (css-test.js 1183 holds its text). No menu for the tools.
- Folding changes neither eye, heading, distance nor clock: the map slides so that the aimed-at point stands in the middle of what is free, as syncViewOffset
  does now. Keep the reader's place in the text when it is folded and opened in one phase; a new phase starts at its top.
- A live block with ROADMAP.md's acceptance lines for 5a and a negative control (the card starting open). If PR 1 is not merged, hold the second line to "at least as many formations clear as today, over the eight phases together" and say so.
- The phone and the docked panel from 1080 px stay as they are.

CHECK, one browser at a time: build, npm test, check:data, check:chronology, check:baseline moved, the new block, smallwin, opencard, check:contrast; on GitHub
the push checks and one full visual run. Show me 768 x 1024, 820 x 1180 and 1024 x 768 at 08:45, folded and open, before and after.

Finish with CHANGELOG.md, the readme numbers and a draft pull request. Say what was not verified; no real tablet has shown this. Do not merge.
```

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
  climb 20 minutes late. At the other phases turn when the phase opens (under a reading, at 12:45, only from 13:00: see below), so that Play does not leave the crest in the middle of its crisis. Keep followStep,
  its easing and both caps.
- Under a headquarters' reading: no early turn to the climb, and only the formations that reading knows at the minute; where it knows none of the list, the
  phase keeps today's view. Otherwise the eye would leave for the plateau at 08:25 under the Allied reading, twenty minutes before that headquarters knows of
  the attack. The same at 12:45: under a reading Follow keeps the last action in view until an event that reading knows has begun in the new phase (the wheel south, 13:00). Pressing the phase's own button still opens its view at once. eyes.js's Follow part compares events only: make it compare formations, and hold that under a reading the goal does not jump at 08:25 or 12:45, each with a negative control.
- From 721 to 1079 px wide the view is right only with the phase text folded (ROADMAP.md's PR 5a). If that is merged, hold the tablet lines of the acceptance
  too. If not, build the rest, and neither record nor show me a tablet frame as done.
- Leave alone: PHASES, TOUR, ANALYSIS, EVENTS, FORMATIONS and every other guarded name; vantages, Overview, the paper map.
- New live block: the acceptance lines of ROADMAP.md, PR 1, word for word, with its two negative controls.
- Extend the self-test "every fixed and computed view is above the ground" (app.js 14176) to the new views.

CHECK, one browser at a time: npm run build, npm test, check:data, check:chronology, check:baseline (moved to the new build), the new block alone, the ux3,
eyes and opencard blocks, tools/ux-step3/framing.js for the day under Follow. Then on GitHub: the push checks and one full visual run on the exact build. Show me
matched before and after frames at 08:45, 08:55, 09:00, 09:30, 10:30, 11:15, 12:45 and opening step 3, desktop and phone, captured with the same clock and window.

DO NOT change names or labels: that is the next pull request. Finish with CHANGELOG.md, the readme numbers and a draft pull request. Say what was not
verified; no real device has run this. Do not merge.
```

## Prompt for PR 2

```
Work in Claude Code on https://github.com/billybobbyboo/Austerlitz from the latest origin/main. Read CLAUDE.md first and keep to it.

TASK: one pull request, "Name the fight". On the Landscape, from 07:00 to 14:30, name the formations in the action, one event, the objectives and a place
or two. Every other name stays one pointer move, one Tab or one switch away.

FIRST check that "Frame the fight" is merged: PHASE_LEAD has `frame` lists and the phase buttons use them. If not, stop and tell me.

WHY. Read docs/ui-ux-audit-2026-12-31-dcf01b4/AUDIT.md, findings F-05, F-08, F-09, F-10 and F-31, and ROADMAP.md's PR 2. Study draws 15 to 47 labels in the phase
views and 44 under Play at 09:00. The opening already has the rule I want (PHASE_LEAD's cast, MLT.calm, mlCast), but only while one of its steps stands
still. The prototype is in evidence/prototypes (common.js, then window.PA={AZ:75}, then a.js).

I AGREE TO, for this pull request only:
1. In Study and Watch, on the Landscape, playing or paused, only the `frame` formations, the lead event, the objectives and the phase's places are named by
   default. So decision 39 no longer holds on a desktop for live events that do not lead: they keep glyph, tooltip and timeline marker. And decision 126:
   the derived plateau figure leaves the map by default and stays, tagged, in the Now tab and the caption.
2. The opening's steps also name the Pratzen Heights, their objectives and, at step 1, the Goldbach: every place a step's text names. And the headline may say
   "Next" or "Meanwhile" before an event.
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
- One event box, leadEvent's or the opened one's, with two exceptions. An event's box always brings the names of its own plotted formations where they are in
  the picture. And while the headline is about another fight, the begun event with the largest share of its formations on the list keeps its box too, on a
  desktop and a tablet only: a phone keeps one event's words at a time (css-test.js 1377, runtime-test.js 1827 to 1834 and the phonemap block hold it).
- The headline (the time bar's caption and the Now tab's line) gets one word in a small box of its own before the event: "Next" while the event has not begun,
  "Meanwhile" when it has and names nobody on the action's list, nothing otherwise. Do not touch PHASE_LEAD.lead, leadEvent or an event's own name. The
  prototype is evidence/prototypes/story.js, loaded after a.js. Put the word in a box of its own before .ev, not inside it as the prototype does: the self-test
  at app.js 14557 to 14573 wants the event's tag and its name alone in .ev. The word gives way with the event in fitCaption, never alone.
- From 08:25 to 08:45 name both lists, the phase's own and the climb's.
- Layers: one row, "Names", with "This action" and "All". "All" gives exactly today's set. Remember it for the visit only. Words in LABELS, a row in the key.
- Hover, keyboard focus, selection and the order of battle show any formation's name exactly as now.
- tools/visual/eyes.js 47 skips its tier 2 test while a cast is set. Rewrite it to judge the named formations by readHidden, with its negative control;
  otherwise the leak check passes without looking.
- Leave the paper map, the Landscape with counters and every guarded name alone. Rename nothing.

CHECK, one browser at a time: build, npm test, check:data, check:chronology, check:baseline moved, castChecks for the eight phases and the four steps with a
negative control, the ux2, eyes and phonemap blocks; then GitHub's push checks, contrast and one full visual run. New expectations: at most 14 labels in
each phase view and in any frame of Play from 07:00 to 15:00; at every minute from 07:00 to 16:59, under all three readings, "Next" and "Meanwhile" exactly
when they are true (headless, with a list of its own; runtime-test.js 349 to 380 and 500 to 515 hold as they are); no event's box in the picture without the
names of its formations; both sides named; each listed name drawn in at least 95% of the frames its formation is in
view; "All" identical to today's list of names at ten clocks; on the phone at 08:45 the Pratzen Heights named;
in Play from 08:10 to 09:10 at most 3 label jumps and 6.7 appearances or disappearances a second (today 6.1 and 13.4). Show matched frames at 08:55, 09:30, 10:30 and 12:45,
desktop and phone, paused and under Play, and 800x450 at 09:00.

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
history and not to the design. A release is not blocked by F-26, F-28 or the second track, except for [PR 10](GRAPHICS.md#pr-10)'s faults and the woods without a source (F-43); if those wait, the key must call them presumed.

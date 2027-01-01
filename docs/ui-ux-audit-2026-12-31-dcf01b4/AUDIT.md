# The Austerlitz command map: interface, cartography and picture

An independent audit of commit `dcf01b4c6d79bc39e8a6db2bf6aa60b7ce9ddf45` (page md5 `e96731460cf39c6bdc05638c88185f37`, 3,597,303 bytes), 31 December
2026 to 1 January 2027. Nothing in the product was changed. Companions: [DIRECTIONS.md](DIRECTIONS.md), [ROADMAP.md](ROADMAP.md),
[HUMAN-TEST.md](HUMAN-TEST.md), [EVIDENCE.csv](EVIDENCE.csv), [how to run it again](evidence/README.md).

# The verdict

**The evidence behind this map is its strength. The camera and the labels hide it.** The page holds a scene few atlases have: two French divisions
rising out of white fog toward a dark hill with Russians and Austrians still on it. Then the visitor presses Play, the camera backs away, and forty labels
close over it.

![10:30, the northern battle, as the phase button shows it today and in the recommended version](evidence/01-1030-today-and-framed.jpg)
*Same page, same minute, same window. Left: today. Right: the prototype, which shows four of the roadmap's pull requests together: the framing (1), the fewer names (2), the commanders'
names (3) and the filled Play button (7). No data differs.*

**The biggest limitation: the camera does not look at the fight.** In five phase views in a row, 09:30 to 14:30, the middle of the troops stands about
four fifths of the way down the map, or lower, with farmland above. Under Play the camera may not come nearer than about 12.6 km in Study, where the page opens (about 10 km in Watch). So press *The Pratzen*, press Play, and it retreats
during the climb itself: in fifteen minutes of battle Saint-Hilaire's division shrinks from 66 × 112 pixels to 23 × 49. On a phone at the same minute it is
8 × 17.

**What already works, and must be protected.**
- The fog and the hill. No other element explains so much with so little.
- The evidence trail. From a name to the first link to a cited page takes two clicks and one scroll. Every plotted position says what it rests on, or "No
  source is named for this position; it is this map's plot." I know of no popular atlas that does this.
- The grade beside every formation's name, and the mark on every hour the sources dispute.
- The keyboard: in one full round of Tab, every control and every drawn name was reached, and every stop was visibly focused.
- Clean. With the interface gone at 08:55, the picture read to me without a word.

**The highest return**, in order: [frame the fight](ROADMAP.md#pr-1); [name only those who are in it](ROADMAP.md#pr-2); [use the names the story uses](ROADMAP.md#pr-3).

**One tempting idea I reject: a fixed stage.** I built it: one steady view of the whole field all day, the action lit, the last half hour of each march
drawn on the ground, the side panel's tabs gone. It is the calmest version I saw and the best at showing both halves of the battle. It removes the only way
to the phase text, the order of battle and the sources, and on a phone its formations are as small and nameless as today's. Its steadiness survives in the
recommendation, as one heading all day ([DIRECTIONS.md](DIRECTIONS.md)).

![The opening's third step, "The army divided": today, and with its two halves in view](evidence/02-opening-3-today-and-framed.jpg)
*"The Allied army is in two halves that can no longer help one another." Left: today's view shows one of them, in the corner.*

---

# How this was done

**Baseline.** An isolated copy built from the commit is byte for byte the committed page. The public address served the same md5 on 1 January 2027; its first
load was 1.43 MB and 122 KB for three.js, both compressed. WebGL, the embedded type, the controls and the failure dialog all work; with the CDN blocked the
dialog came in under a second, focus on Reload, and Reload recovered.

**Environment.** Chromium 159.0.8154.112 through the repository's Playwright 1.56.0, ANGLE on SwiftShader, four cores, three.js from the repository's local
copy by `tools/visual/three-route.js`. The pinned browser, Chromium 141, could not be used here. I therefore cross-checked against the full visual run of
this exact page on GitHub's Chromium 141 ([run 52973403266](https://github.com/billybobbyboo/Austerlitz/actions/runs/52973403266), all jobs passed, no
failures): all 43 fixed views as a contact sheet, and the opening, 800 × 450 and first frames at native size. They show the same faults.

**Playback** was sampled in virtual time: the page's own clock advanced in exact thirtieths of a second, so what is described is what a visitor at full speed
would see, however slow the renderer. Visitor journeys used real clicks, keys, wheel and touch, except where the evidence file says a state was set directly.
The phone is an emulated 390 × 844 screen. Nothing here ran on a real phone, a real graphics card or with a screen reader, and no person was watched using it.

**Order of work.** I wrote [my first assessment](evidence/first-assessment.md) before opening any earlier audit, review or memory, and sealed it with a
hash. I had seen `CLAUDE.md`, which names the old audits, your brief, one-line titles of six memories, and comments in the code. Afterwards nine readers
checked it against the record and the code, and five more tried to refute the drafts of these documents. They found real mistakes; the largest are below. Three more, who had written none of it, proofread the finished text against the code, the record and the evidence file.

**Words.** *The eye*: where the camera stands. *A unit*: 63 metres on the ground. *The free map*: the largest rectangle no panel covers. *The middle
formation*: half of those in view are above it, half below. *The cast*: the formations in the action of the hour. *Follow*: the button, on by default, that lets
Play move the camera. *Negative control*: breaking the page on purpose to prove that a check notices. **Severity**: high means the visitor misses the
point or the page breaks a promise; medium, a real loss with a way round; low, friction. **Confidence** is split where the fact is sure and the harm is not.

---

# What the old record changed

| my first reading | what the record or the code shows | now |
|---|---|---|
| Play backs away because Follow must also show Friant | Follow may not come nearer than 200 units in Study. Without Friant it still stands at 200; he only pulls the aim 40 units south | cause corrected (F-02) |
| Play backs away just as the assault begins | It backs away from any nearer view within about 25 minutes of battle. Pressed at 08:45, that falls in the climb; pressed at 08:00, it is over before the climb starts, which is then seen from 200 units throughout | timing corrected (F-02) |
| Six phase views fail | Five do, counting every formation in view, which is how F-01 counts. Counting only those in the action, all but 07:00 miss the middle of the picture, 08:00 only just | count corrected (F-01) |
| The opening forgets to name the plateau | It was told to. #119 took every place name out of the four steps; the plan behind it called the rule "last and droppable" | kept, as a rule worth changing (F-08) |
| French names under the Allied headquarters at 04:00 are a leak | You kept them, twice: decision 312 (a) | an accepted compromise I ask you to look at again (F-19) |
| A phone cannot reach a phase by tap | It can: a list with 44 px rows, inside the text sheet, behind a bar with no word on it | hidden, not missing (F-14) |
| The pale arrows are a colour fault | Two of your decisions, 83 and 241 (a) | dropped |
| The seam round the map | The hard inner line was mended in December; what is left is the true edge of the ground | dropped |

One thing I raised later and dropped: the event markers on the timeline. Their press area is 20 px with a mouse and about 12 px on touch, under WCAG 2.5.8's 24. Decision 167 claims
the standard's essential exception, because a marker's place on the time axis is its meaning. That is reasonable, and it is the only thing that carries it.

Nothing in the record measured where the troops fall in each phase view, and none of the 43 fixed views is a phase view at 10:30, 11:15 or 12:45. That is
how five of them could stay wrong while every check passed.

---

# The findings

## The camera

![08:54 under Play, today and recommended](evidence/03-0855-follow-today-and-framed.jpg)

### F-01. From 09:30 to 14:30 the phase views look past the fight
**High · design defect · confidence high · everyone who presses a phase or an act, or steps through the opening**
**See it.** *Explore on my own*, then the phase *Olmütz road* (10:30). The fight is a heap in the bottom right corner; the rest is fields.
**Evidence.** E-01, E-32. Height of the middle formation in the free map: 0.81, 0.79, 0.90, 0.80, 0.80 at 09:30, 10:30, 11:15, 12:45, 14:30 (0 is the top, 1 the bottom). At
09:30 two of the six formations the live events name are outside it, at 11:15 six of eight; at the other three hours they are inside, crowded low. The opening's step 3 is the worst: of the 13
formations it means to show, 4 are in the free map, and Buxhowden's columns, which its words describe, are off the screen.
**Cause.** `PHASES[4..8].cam` (`data.js` 91 to 127) aims 7 to 47 units beyond the event, and from 08:45 to 11:15 along a line only 15 to 18° steep;
`syncViewOffset` then centres that empty point. `presetFrame` (`app.js` 7403) never asks where the troops are. Step 3 uses the theme *cut*'s camera
(`analysis.js` 37).
**Remedy.** Compute the view from the phase's own formations, along one heading all day. [PR 1](ROADMAP.md#pr-1).
**Trade-off.** All eight views from 07:00 to 14:30 change, 08:45 too: same heading, a little nearer, 30° in place of 17°. The low line over the ridge is lovely, and some of it goes. You kept the authored views on 15
November 2026.
**Passes when** every framed formation's centre is inside the free map and their middle one is between a quarter and three quarters of the way down, at three window sizes. By this test, which counts only the formations in the action, seven of today's eight views fail at 1600 × 900; 08:00 only just.

### F-02. Play shows the climb from too far away
**High · design defect · confidence high · everyone who presses Play; Follow is on by default**
**See it.** Press *The Pratzen* (08:45), press Play, watch to 09:05.
**Evidence.** E-02, E-03. From that button the eye stands 141 units away at 08:45, 174 at 08:54, 186 at 08:59. The box of the five formations in the action falls from 40% of the free map to 15%. Started at 08:10 or
08:30 instead, Play reaches 200 units before or during the climb and stays there. The view also steepens to 52°.
**Cause.** `FOLLOW.DMIN = 200`, `ELEV = 52` (`app.js` 10588). `followGoal` fits the places of every live event, and those 16 minutes ahead; it never looks at a
formation. At 08:45 everything but Friant's march (the climb, and Napoleon's order at the Zuran) would fit from about 93 units, with Friant from 170; the limit lifts both to 200.
**Remedy.** Follow the phase's action, 105 to 230 units, 30°. [PR 1](ROADMAP.md#pr-1).
**Trade-off.** Friant's arrival, 5 km away in the same minutes, leaves the frame; his marker stays on the timeline. Two accepted self-test limits would go.
**Passes when**, in Play started at 08:10, from 08:45 to 09:05 the eye stands at most 150 units away (today 200) with all five formations in the free map, and nothing moves faster than today's 150 px a second.

### F-03. The phone inherits both, and loses the names too
**High · design defect · confidence high for the emulated phone · every phone visitor**

![The phone at 08:54 and 10:30: today and recommended](evidence/04-phone-0855.jpg)

**See it.** On a phone: Explore, open the sheet by its grip, choose *The Pratzen*, press Play.
**Evidence.** E-04. At 08:54 the eye is 446 units away, Saint-Hilaire is 9 × 19 pixels, none of the five formations in the action carries its name (two arrows do), and more than
a quarter of the map, below the fighting, is empty ground. At 05:00 the same rule frames two marches more than 12 km apart and shows a dark field between them.
**Cause.** `FOLLOW.P.DMIN = 360`; `portraitFrame` backs off up to three times but keeps the wrong aim; division names stop at 300 units (`app.js` 7163).
**Remedy.** The same framing with a shorter list and a steeper pitch for an upright screen. [PR 1](ROADMAP.md#pr-1).
**Trade-off.** A phone shows the clash, not the whole attack, and the first picture at 08:45 is a little farther off than today's: 19 × 34 pixels for Saint-Hilaire where the button now gives 25 × 47. The gain comes the moment the clock runs.
**Passes when** the test of F-01 holds at 390 × 844 for the phone's list, and at 08:45 the crest of the Pratzeberg is in the picture.

### F-04. No check looks there
**Medium · process defect · confidence high · whoever maintains this**
**See it.** `tools/visual/cases.js`, 9 to 125. **Evidence.** E-05. Of 43 fixed views none is a phase view at 10:30, 11:15 or 12:45; phones are judged at 04:00 and 09:30 only. Follow's two checks count how
many *events* are in frame, which a distant view always wins. **Cause.** The cases; `app.js` 12953 and 12962. **Remedy.** A block that
asks where the troops are. [PR 1](ROADMAP.md#pr-1). **Trade-off.** More minutes in a long run. **Passes when** the block fails on today's page.

## The names

![800 × 450 at 09:00, a fixed view from GitHub's Chromium 141](evidence/05-names-800x450.jpg)
*The assault is under there. One of the repository's own fixed views, from the pinned browser.*

### F-05. Everything is named at once
**High · design defect · confidence high for the count, medium for the harm · newcomers most, untested**
**See it.** Press *Sokolnitz* (08:00) and count. **Evidence.** E-06. Labels on the Landscape in Study: 15 to 47 in the ten phase views, 38 at 08:54 and 44 at 08:59 under Play, up to 48 while the opening plays. On the phone they
cover 13 to 17% of the free map during the climb.
**Cause.** `mlCollect` (`app.js` 5854) gathers by distance and phase, never by relevance; the rule that holds the rest back (`MLT.calm`, 5828) runs only in
Watch while playing and at the opening's four stops. **Remedy.** The action's formations, one event, the objectives and a place or two; the rest on hover, Tab, selection or a
switch. [PR 2](ROADMAP.md#pr-2). **Trade-off.** An expert looking for Suchet at 09:00 must ask. **Passes when** a phase view holds at most 14 labels and "All"
brings back exactly today's.

### F-06. The story says Langeron, the map says Second Column
**High · defect of wording · confidence high for the mismatch, medium for the harm · newcomers; anyone who reads an event and looks for it**
**See it.** 08:00: the event reads "Langeron and Przybyszewski attack Sokolnitz". Find them.
**Evidence.** E-07. Ten commanders whom event titles name, Langeron, Przybyszewski, Liechtenstein, Bagration, Buxhowden, Kutuzov, Napoleon, Soult, Davout and Rapp, are on no
formation's label on the Landscape. Thiébault has no formation at all. The columns are written three ways on one screen: "Second Column", "II Column →
Sokolnitz", "4th Column". **Cause.** `nameOf` (`symbols.js` 42) writes the unit; the commander appears only in a full counter. **Remedy.** "II Column,
Langeron", by a display table. [PR 3](ROADMAP.md#pr-3). **Trade-off.** Longer names; and a label says who commanded a column, not where he stood: from about 10:30 to 12:30 Langeron was with Kamensky. **Passes when**
the six of these ten that the table covers are readable on a formation their event lists; Kutuzov, Soult, Davout and Rapp are exceptions by name.

### F-07. Two Guards, one name
**High · defect · confidence high · everyone from about 11:05 to 13:33**
**See it.** Press *The Guard* (11:15), press Play, pause at 11:30.
**Evidence.** E-08. The map draws "Guard Infantry B" twice and "Guard Cavalry B" twice: one French, one Russian, the same words, the same letter. That is inside the window, 11:15 to 13:15 and disputed, in which the
map has the two cavalries meet. Assistive technology hears "French" or "Russian"; a sighted reader has only the hue of an 8 px square. Most colour-blind readers can tell this blue from this amber, but the two are
equally light, so whoever loses the hue loses the side. Colour is the only visible difference, which WCAG 1.4.1 asks you to avoid.
**Cause.** `FORMATIONS.guard_inf`, `rg_inf`, `guard_cav`, `rg_cav` share two `name` strings. **Remedy.** Say whose. [PR 3](ROADMAP.md#pr-3). **Trade-off.** None
worth naming. **Passes when** no two formations of different sides share a visible label.

### F-08. The opening takes away the names it is about to use
**High · design opinion against a recorded rule · confidence high for the fact, medium for the harm · every newcomer who presses Begin**
**See it.** Look at the first screen, press *Begin*, read the text and look for its places. **Evidence.** E-09. The first frame names the Pratzen. Press Begin and it goes, while the text says "behind it stands the Pratzen plateau". Step 1 names 3 of the
8 formations in its own list. Step 2 draws two cross-hairs and names neither. **Cause.** `mlCast` (5842) silences every place, arrow and objective at the
four stops (#119); five divisions fall outside the 300-unit name range. **Remedy.** Let the plateau and the objectives speak; let a cast name ignore the
range. [PR 2](ROADMAP.md#pr-2). **Trade-off.** Two or three more labels on a clean picture. **Passes when** every place a step's text names is named on its map.

### F-09. Kamensky has no name at his own moment
**Medium · defect · confidence high · whoever plays through 09:45**
**See it.** Press Play at 08:45 and wait for 09:45. **Evidence.** E-10. His name leaves when the eye passes about 175 units, and in the opening's played stretch it is still gone at 09:45, when the event is "Kamensky turns his brigade about". The arrow
beside him says "Kamensky turns about"; the formation says nothing. Start from the 09:30 button and he is named, the eye being nearer. **Cause.** Brigades
are named within 170 units (`app.js` 7163), Follow stands at 200. **Remedy.** With F-05, [PR 2](ROADMAP.md#pr-2). **Trade-off.** None. **Passes when** a formation its event names is named.

### F-10. Names jump and blink
**Medium · design defect · confidence high for the count, medium for the harm · everyone, under Play**
**See it.** Press *Sokolnitz*, press Play, and watch one name. **Evidence.** E-11. In Play from 08:10 to 09:10: 6.1 jumps of more than 12 px a second, measured against the thing named, and 13 labels a second appearing or vanishing.
**Cause.** Forty labels looking for room in a moving view (`mlLayout`, 6282). **Remedy.** Fewer labels in a calmer view. The whole recommended version brings them to 0.7 and 1.1
([DIRECTIONS.md](DIRECTIONS.md#motion)); how much of that is the names alone was not measured. [PR 2](ROADMAP.md#pr-2). **Trade-off.** As F-05. **Passes when** both figures fall by at least half.

## The first two minutes

### F-11. The opening hurries the one thing worth slowing for
**Medium · hypothesis · confidence medium · newcomers**
**See it.** *Begin*, *Next* twice. **Evidence.** E-12. The climb, 08:45 to 09:30, passes in about 5 seconds at four times speed, seen from far off, under up to 41 labels. The tour's stops that
explain it, *The Allied plan*, *The French deception*, *Why the Pratzen matters*, are not in the opening. **Cause.** `OPENING.stops = [0,5,6,7]`, `SPEED 4`
(`app.js` 5028). **Remedy.** First fix the camera. Then ask eight people. [Later](ROADMAP.md#later-and-why). **Trade-off.** "Two minutes" is a promise.
**Passes when** the newcomers in [HUMAN-TEST.md](HUMAN-TEST.md) retell the climb and why the hill mattered.

### F-12. The first screen leads with a division that is not on it
**Medium · design opinion · confidence high for the fact, medium for the harm · every first visit**
**See it.** Open the page and touch nothing. **Evidence.** E-13. For thirty seconds nothing moves. The brightest object on the map is "Friant's division at Raigern since the night (interval)",
at the bottom edge, about a division that has not yet reached the field. On the phone after the opening the same sentence stands in three places at once. The card teaches colours and grades first;
its only line about the battle comes last, and on a phone is out of sight. **Cause.** Friant's is the only live event at 04:00 and takes the one filled
plate; the card's rows were built in UI/UX step 4 (#115). **Remedy.** One sentence of the battle first; Friant keeps his mark. [PR 7](ROADMAP.md#pr-7).
**Trade-off.** One more line on the card. **Passes when** the card's first line names the date, both sides and the plateau.

## Small screens

### F-13. Between 720 and 1079 px the text covers the French
**High · design defect · confidence high for the overlap · tablets, half-width windows**

![08:45 at 820 × 1180 and at 1024 × 768](evidence/06-midwidth-text-over-attackers.jpg)

**The worst combination I found: 08:45 on a tablet held upright, the phase text open, as it is by default.** The box stands over Vandamme and Saint-Hilaire.
**See it.** Make the window 820 px wide and press *The Pratzen*. **Evidence.** E-14. Panels leave 46% of the window clear at 820 × 1180 and 41% at 721 × 900, against 70% at 719 × 900, one layout further down. Until the wheel south the views look east, so the French
are near and on the left, where the box stands. The view's own aim (F-01) pushes them there too: folding the box without [PR 1](ROADMAP.md#pr-1) is half a cure. **Cause.** The floating phase text below 1080 px (`style.css` 661 to 682). The 1024 × 768 case is recorded as measured, not built.
**Remedy.** Open it folded, as the phone does. [PR 5](ROADMAP.md#pr-5). **Trade-off.** One
press to read the text. **Passes when**, folded, at least 65% of the window is one clear rectangle, and no framed formation's centre lies under a panel.

### F-14. On the phone a phase is hidden, an event is said three times, and the map lurches
**Medium · usability · confidence high for the facts, medium for the harm · phone visitors**
**See it.** On a phone, try to go to 08:45 without reading this. **Evidence.** E-15. The strip of phases takes no press; a tap meant for it opened "2 events from 09:00 to 09:15". The list stands at the bottom of a sheet whose
handle has no word on it. The event's sentence is on the map, in the sheet and in the caption. The strength caveat runs into the markers under it. And the map lurches when the sheet's text grows or shrinks by a line or two: under Play at 12:45 its edge
moves 56 px and the ground crosses the screen at up to 456 px a second for a few frames, three times Follow's own limit.
**Cause.** Decision 224 (a); `paintSituation` writes both places; `fitCaption`; `syncViewOffset` recentres the map on whatever the sheet leaves free. **Remedy.** A "Phases" button, one sentence, and a sheet that keeps its height while Play runs. [PR 5](ROADMAP.md#pr-5).
**Trade-off.** One more control; now and then an empty line in the sheet. **Passes when** a phase is two presses away without scrolling, and the free map's lower edge does not move during Play.

## The specialist's way back

### F-15. Follow a link out of a dossier and it is gone
**High for specialists · defect · confidence high**
**See it.** 09:30, Saint-Hilaire, *Full dossier*, press the event link, then *Saint-Hilaire's Division* under *Formations concerned*.
**Evidence.** E-16. You get the short card, at the top; the camera has moved and Follow is off. "‹ Back to Now" closes the panel, as × does. The day track, by
contrast, has a proper "Back to 09:30" and keeps everything. **Cause.** `select` (7255) has no history; the links call `focusOn`. **Remedy.** One step back.
[PR 4](ROADMAP.md#pr-4). **Trade-off.** A little state. **Passes when** out and back restores dossier, scroll, clock, camera and Follow.

### F-16. One stray click throws the dossier away
**Medium · usability · confidence high for the fact, medium for the harm · specialists, and anyone with an unsteady hand**
**See it.** Open a full dossier, scroll down, click a field. **Evidence.** E-17. A click on empty ground, which is most of the picture, closes an eight-screen dossier and clears the selection. **Cause.** `bindCanvas` (7917; the line at 7954).
**Remedy.** While a full dossier is open, empty ground does nothing. [PR 4](ROADMAP.md#pr-4). **Trade-off.** One way of closing it goes. **Passes when** ×, Esc and Close still work and
the ground does not.

### F-17. A plan stays on after you leave it, and hides what it promises to compare
**High for specialists · defect · confidence high**

![Allied headquarters at 08:45, the Now tab open, both plans still drawn](evidence/07-plan-outlives-its-tab.jpg)

**See it.** *Plans*, *Both*, *Now*, Esc, any phase. **Evidence.** E-18. The plans stay, about 30 names with them, and no control says so. The panel offers to "compare what
was ordered with what happened"; choosing a plan dims what happened to 35%. The camera jumps to the Overview and does not come back. **Cause.** `setPlan` (4894),
the Esc row (7716), `PLAN_DIM`. **Remedy.** A badge with Clear; Esc clears; the sentence says how to compare. [PR 4](ROADMAP.md#pr-4). **Trade-off.** One badge.
**Passes when** the badge is there exactly while a plan is.

## Whose eyes?

### F-18. The Allied headquarters is told Napoleon's order
**High for the promise made · defect · confidence high · anyone who changes eyes**
**See it.** 08:45, *Eyes: Allied HQ*. The caption rightly drops "Napoleon releases Soult". Scroll the same panel: "Releases Soult against the heights".
**Evidence.** E-19. Napoleon's own card says it too, with his objective. By the code it stands for all 45 minutes of the phase, and the French reading has the mirror case. **Cause.**
`paintChanges` (9019) asks whether the formation is seen, not whether the words are an order; `eventHidden` (4634) knows the rule: "an order given is not a
thing seen". Stage 8 reviewed such texts and kept them as "orders, not places" (decision 251 (a)); I think the order is the secret. **Remedy.** One rule for both. [PR 6](ROADMAP.md#pr-6). **Trade-off.** Fewer rows, and a decision reopened. **Passes when** the page's own walk of 169 clocks also reads these
surfaces and finds none.

### F-19. French names under Allied eyes: your decision, and a reason to look again
**Medium · accepted compromise · confidence high · anyone who changes eyes**
**See it.** 04:00, *Eyes: Allied HQ*. **Evidence.** E-20. The Allied map writes "French line on the Goldbach", "V Corps · IV Corps" and "Soult's assault · Legrand", and the Plans tab still draws the French plan whole. At the
same hour the Command tab says the Allies knew the French had pulled back behind the Goldbach, and did not know that French divisions stood across the stream (`analysis.js` 94). So the line is half known;
the corps and division names are not. **Cause.** `OVERLAYS` lines carry no
formation, so the reading cannot hide them; decision 312 (a) kept them. **Remedy, my advice.** Reverse it for the names of troops the reading does not know; keep the line, and keep plans with a sentence beside them. **Trade-off.** A decision you took twice. **Passes when** no name of an unknown formation is drawn at 04:00.
Nothing in the roadmap assumes you will.

### F-20. The text knows everything and does not say so
**Medium · design opinion · confidence high for the fact · anyone who changes eyes**
**See it.** 04:00, either headquarters, the *Now* tab. **Evidence.** E-21. It still says "Soult's two assault divisions are standing in it, invisible from the heights". The sentence that explains this
exists, but not here. Under Napoleon's headquarters the count on the plateau falls from 41,000 to 20,000 without saying what it now counts. **Cause.** `EYES.OWN` (4575) is shown only in the
Command tab and the sources sheet. **Remedy.** Say it under the title. [PR 6](ROADMAP.md#pr-6). **Trade-off.** One line. **Passes when** each text in the Now tab is either the reading's or marked as the map's.

### F-21. A headquarters sees the enemy's next move
**Medium · defect · confidence high · anyone who changes eyes**
**See it.** *Eyes: Allied HQ*, drag the clock to 12:53. **Evidence.** E-22. The map is already labelled "The French centre turns south", which begins at 13:00, with the arrows drawn to their ends and "From 13:00: Wheels south
off the heights". **Cause.** An event's mark appears 14 minutes early and its words about 8 (`evWeight`, 4091; `labelOn`, 4286), and `eventHidden` does not ask the hour. **Remedy.** Not before its hour, under a reading.
[PR 6](ROADMAP.md#pr-6). **Trade-off.** None. **Passes when** no enemy event is named before it starts.

### F-27. "What changed" is a French list
**Medium · defect · confidence high · everyone reading the Now tab**
**See it.** Press *The Guard* (11:15), scroll the *Now* tab to its end. **Evidence.** E-23. In six of ten phases all seven rows are French, and one of them is *The Russian Guard's attack*. After dark the heading reads "WHAT CHANGED AT After". **Cause.**
`paintChanges` takes the first seven of `FORMATIONS`, where the French come first, and the first word of the phase's clock. **Remedy.** Both sides in turn; "after dark".
[PR 6](ROADMAP.md#pr-6). **Trade-off.** Some French rows go. **Passes when** both sides appear wherever both have entries.

## Controls and picture

### F-22. Follow looks like the button to press
**Medium · design opinion · confidence high for the contrast, medium for the harm · newcomers, untested**
**See it.** The time bar at rest. **Evidence.** E-24. Two controls are filled cream, Follow and the current speed. Play, the one a newcomer needs, is grey words on a dark button that hardly differs from the bar (1.1:1; its words are fine at 6.9:1). On the phone's first
screen Begin and Follow are twins. **Cause.** One look
for "pressed" and "primary" (`style.css` 116 and 597). **Remedy.** Fill Play; quiet Follow and the speed. [PR 7](ROADMAP.md#pr-7). **Trade-off.** None. **Passes when** Play alone is filled at rest.

### F-23. Streams pass for roads and arrows
**Low · design opinion · confidence high · whoever zooms in.** **See it.** 08:59, near Kobelnitz. **Evidence.** E-25. The Goldbach and its feeders are straight pale bands with square ends, as wide as the arrows and close in tone to the roads. Known since November (UA-20). **Cause.** The water
ribbons in `world.js`. **Remedy.** Narrower, tapered, darker; a prototype first. **Trade-off.** No guarded data, but it reopens the ribbons' width, chosen in Stage 8 (decision 253): at about a third of full width the streams were threads at the Overview. **Passes when** a stream cannot be taken for a road at 1:1. [Later](ROADMAP.md#later-and-why).

### F-24. "The sun of Austerlitz, as memoirs call it", under a grey sky
**Low · design opinion · confidence medium · everyone at 08:45.** **See it.** Press *The Pratzen*. **Evidence.** E-26. The line appears over flat light; the sun here is computed from the hour, which is honest. **Cause.** `PHASES[3].flash`, guarded. **Remedy.** Drop the line, or move it to the text with its attribution. **Trade-off.** A famous phrase.
**Passes when** no line promises what the picture denies. [Later](ROADMAP.md#later-and-why).

### F-25. From above, the hill is flat and the fields are camouflage
**Medium · accepted compromise · confidence high for the fact · every first visit.** **See it.** The first screen. **Evidence.** E-27. It asks the visitor to see "high ground" from nearly overhead in the dark. A tint was built in December and was worse. **Cause.** `VANTAGE.plan`, the cover colours. **Remedy.** PR 1 makes Begin's second
step carry the hill; a shaded Overview is worth a prototype. **Trade-off.** Time. **Passes when** people who mention the hill in the human test can point to it. [Later](ROADMAP.md#later-and-why).

## Late hours

### F-26. The Third Column after its general is taken
**Low · a question of data, with two slips of presentation · confidence high for what is shown · specialists**
**See it.** Select the Third Column at 15:59, 16:01, 16:59, 17:01. **Evidence.** E-29 and the table below. At 16:01 the card says nothing of the capture the map announces. At 17:01 it says "Not on the field at this hour" and still "Position: estimated (B)", 7,700 men and "Doing now". At 14:30 Friant's card,
from Davout's notes, has Russians still in the castle, which the column left at 14:10. **Cause.** A formation can leave only at a phase's start (`goneAt`, 3476); the pill and the row do not ask whether it is there (`compactCard`, 9339). **Remedy.** Yours to decide: the hour of its break-out and of its end, with sources. The two slips can go with any pull request that touches the card.
**Trade-off.** A data task for one formation's last hours. **Passes when** the card of a formation off the field shows no position grade and no "Doing now". [Later](ROADMAP.md#later-and-why).

### F-28. Old words at the Santon
**Low · presentation · confidence high · specialists**
**See it.** Select the Santon at 16:00. **Evidence.** E-30. "Doing now: Its guns help repel an attack to the north", words of 10:30; the source gives no hour. The full dossier adds "continuing from 10:30", the card does not. **Cause.** `actHolds` (9731) keeps words until the formation moves, and this one never does; `compactCard` leaves out
`actNote`. **Remedy.** The dossier's note on the card too. **Trade-off.** A longer row. **Passes when** a card whose words are of an earlier phase says so. [Later](ROADMAP.md#later-and-why).

---

# Your specific rechecks

Event, marker, card and dossier, read at the minute on the baseline page (E-28 to E-30). These are questions; I assume no error.

| what you asked | what the page does | competing readings | my view |
|---|---|---|---|
| **04:00, Allied view of French headquarters** | Napoleon's headquarters is hidden on the map and in "What changed". By the code, his objective is still readable in his dossier. French names are drawn on the map (F-19) | hidden enough, or not | F-18 covers the card; F-19 is yours |
| **Third Column, 15:59 and 16:01** | The event says Przybyszewski is taken near Kobelnitz at 16:00, hour disputed. The card does not change: Broken, about 7,700 men, "Doing now: Attempts to break out north". Marker and event agree within 0.3 km | (a) the map dates the end and ignores it; (b) the hour is disputed between three and five, so the block stays to the last bound | (b) is defensible and recorded in #139. The card should still mention the event |
| **Third Column, 16:59 and 17:01** | At 17:00 it leaves the map. The card says Captured, with leftovers (F-26) | a phase boundary doing an event's work, or a deliberate last bound | small slips |
| **Langeron, 17:10** | "Doing now: About 15:30 what is left of it struggles through the canals …". At 15:30 the card does not say so | stored with the 17:00 entry; his report puts it at 15:30, his memoirs about 16:00, others give another road | a sourced, disputed sentence filed under a later hour. A data task of text, with its claim and its chronology row; no position moves |
| **Nansouty, 17:10** | Holding, "Last recorded, from 10:30: Charges …" | honest after #141, or too long a silence | leave |
| **Russian Guard, 17:10** | "Stands before Austerlitz almost until midnight", sources disagree, place 1.2 km west of the town | one sentence of Kutuzov's, which has no hour, places it twice, 1.4 km apart, at 14:30 and 17:00; the Chevalier Guard's history has it at the Walkmühle crossing until dusk, which neither place shows | the slow move between is the map's. Say so, or leave |
| **Santon, 17:10** | "Held the hill from first light to last" | a standing fact under "Doing now" | F-28 |

Repeated coordinates: the Santon never moves, rightly; the Third Column stands at one spot from 14:30 to 17:00. Delayed departures: none of these formations has a dated departure after 14:00; the Third Column holds at Sokolnitz until 14:10 by this map's
inference.

---

# Where I disagree with earlier judgements

| question | competing views | decisive evidence | my decision | what would reverse it |
|---|---|---|---|---|
| Should Follow show every live event? | November: yes, 98.9% of event-minutes in frame, accepted. I: no | the climb's formations fall from 40% to 15% of the picture in fifteen minutes of battle; two events 5 km apart share those minutes | one action in frame, the others on the timeline | newcomers ask where the rest of the battle went |
| Should Follow look steeply down? | November: 50 to 55° from about 200 units, which filled the picture better than what stood then | near the fight, 18, 30 and 52° all read ([DIRECTIONS.md](DIRECTIONS.md#ablation)); distance was the fault | nearer; 30° as a compromise | your eye |
| Is the 08:45 scene sound? | December: sound; Saint-Hilaire's name in 135 of 135 frames | present, yes; also shrinking, and among 44 labels | the scene is superb, its framing under Play is not | nothing measured here |
| Are the phase views superb? | December: the ridge is "superb from the phase views" | true at 08:45; at 10:30, 11:15 and 12:45 nobody had measured them | reframe all eight; 08:45 changes least | you prefer the low line at 08:45: exempt that one |
| Is naming only the action too little? | December made it wait for a blind test | the same camera reads faster to me with 10 names than with 44; experts may object | do it, with a switch back | enthusiasts cannot find what they want |
| Was the page ready to release? | the audit of 30 December: yes, with named exceptions | nothing here contradicts it | honest enough to release, in my view; whether a newcomer can follow it is untested | |

Status of the earlier findings on this build, from the record and, where marked, seen again: [evidence/old-findings.md](evidence/old-findings.md).

# What I could not verify

- **People.** No newcomer, historian, tester or screen-reader user has a recorded result with this page. No such feedback was supplied. F-05, F-06, F-08, F-11, F-12 and F-22 are the priorities most
  sensitive to it.
- **Devices.** Your last recorded runs, on a desktop RTX 4070 and an iPhone 17 Pro, were on 28 December 2026, nine pull requests ago. A nearer camera could cost an iPhone; my renderer cannot say.
- **The pinned browser** was used only through GitHub's finished report. The page under a prototype has never run on it.
- **Context loss** I did not repeat; GitHub's contrast job on this page covers it and passed.
- **Long play.** I saw the opening, 04:00 to 14:30, as one frame a second, and 08:30 to 09:35 frame by frame at half speed, the default. 15:00 to 18:00 I saw as stills and text. Nobody watched any of it in real time.
- **My taste.** Findings marked as design opinion are one reviewer's; another could differ.

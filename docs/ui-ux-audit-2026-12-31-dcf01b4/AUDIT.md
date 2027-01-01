# The Austerlitz command map: interface, cartography and picture

An independent audit of commit `dcf01b4c6d79bc39e8a6db2bf6aa60b7ce9ddf45` (page md5 `e96731460cf39c6bdc05638c88185f37`, 3,597,303 bytes), 31 December
2026 to 1 January 2027. Nothing in the product was changed. Companions: [DIRECTIONS.md](DIRECTIONS.md), [ROADMAP.md](ROADMAP.md), [GRAPHICS.md](GRAPHICS.md) (the picture itself, F-38 to F-57),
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
- The keyboard: in one full round of Tab at 1600 × 900, every control and every drawn name was reached, and every stop was visibly focused. (The first card in a short window is the exception: F-29.)
- Clean. With the interface gone at 08:55, the picture read to me without a word.

**The highest return**, in order: [frame the fight](ROADMAP.md#pr-1); [name only those who are in it](ROADMAP.md#pr-2); [use the names the story uses](ROADMAP.md#pr-3). **Before them, three repairs**: the first card [hides its own buttons](ROADMAP.md#pr-0) on a phone held sideways and in a short laptop window; "Whose eyes?" says "Not known" and [then tells](ROADMAP.md#pr-6);
on an upright tablet [the text must fold](ROADMAP.md#pr-5a) or the new camera cannot work.

**This is the second version.** An independent audit by another model, which you commissioned on the same build, found the first two of those and the third's place in the order. I read both its summary and its detailed report, and every claim that can be tested was run again: [SECOND-AUDIT.md](SECOND-AUDIT.md) says which held, which did not, and where I had been wrong myself.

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
checked it against the record and the code, and five more tried to refute the drafts of these documents. They found real mistakes; the largest are below. Three more, who had written none of it, proofread the finished text against the code, the record and the evidence file. The second audit then came; six readers checked its claims against the code and your decisions, and I ran them in the page. F-29 to F-37, F-58 and the wider F-13, F-14, F-18, F-19 and F-21 come from that.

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
**Evidence.** E-04, E-52. At the eight phase views 19 of the 28 formations the phone should name are named, at 12:45 none of four. At 08:54 the eye is 446 units away, Saint-Hilaire is 9 × 19 pixels, none of the five formations in the action carries its name (two arrows do), and more than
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
beside him says "Kamensky turns about"; the formation says nothing. The 09:30 button does not show him either: he stands below the picture (F-01). Play from there, and he comes in and is named, the eye being nearer. **Cause.** Brigades
are named within 170 units (`app.js` 7163), Follow stands at 200. **Remedy.** With F-05, [PR 2](ROADMAP.md#pr-2). **Trade-off.** None. **Passes when** a formation its event names is named.

### F-10. Names jump and blink
**Medium · design defect · confidence high for the count, medium for the harm · everyone, under Play**
**See it.** Press *Sokolnitz*, press Play, and watch one name. **Evidence.** E-11. In Play from 08:10 to 09:10: 6.1 jumps of more than 12 px a second, measured against the thing named, and 13 labels a second appearing or vanishing.
**Cause.** Forty labels looking for room in a moving view (`mlLayout`, 6282). **Remedy.** Fewer labels in a calmer view. The whole recommended version brings them to 0.7 and 1.1
([DIRECTIONS.md](DIRECTIONS.md#motion)); how much of that is the names alone was not measured. [PR 2](ROADMAP.md#pr-2). **Trade-off.** As F-05. **Passes when** both figures fall by at least half.

### F-31. The headline and the picture can tell two fights
**Medium to high · design defect, sharpened by my own first roadmap · confidence high for the fact, medium for the harm · everyone who reads the line at the bottom**

![12:45: PR 2 as I first wrote it, and with one rule added](evidence/17-meanwhile.jpg)

**See it.** Press *The wheel* (12:45). The title is "The centre turns south"; the headline is "Rapp's charge meets the Chevalier Guard". Press *Pratzeberg* (09:30): the headline is Friant at Telnitz, 4 km away.
**Evidence.** E-43 and E-53, from the second audit and counted again here: set against the roadmap's lists of who is fighting, the leading event shares no formation with the action for 66 of 564 minutes, in five stretches: 09:30 to 09:44, 10:17 to 10:29, 10:56 to 11:14, 12:45 to 12:59, 16:56 to 16:59. They are two faults, not one. For 45 minutes another fight is going on at the same time. For 21 the
event has not happened yet: at 10:20 the line says the French take Blasowitz, which this map puts at 10:30. Over the whole day the line runs ahead like that for 41 minutes.
**Cause.** `PHASE_LEAD` and `leadEvent` (4123, 4135), made in #119 for good reasons: a phase's own event leads as soon as one is live. Nothing says "elsewhere" or "not yet". And PR 2 as first written would have made a desktop worse than today: it kept Rapp's box at 12:45, left his three formations unnamed beside it, and took the box from the only southern event.
**Remedy.** Keep the order of events; add a word. "Next" before an event that has not begun, "Meanwhile" before one that names nobody in the action; and a box always brings its own people. I built it, all but one name: at most 13 labels at any minute from 07:00 to 15:00; at 12:45 the Russian Guard cavalry, in the picture beside Rapp's box, still found no room. [PR 2](ROADMAP.md#pr-2). When the place is out of the picture, "Show where" goes there and back without moving the clock:
[PR 4b](ROADMAP.md#pr-4b). **Trade-off.** Two boxes instead of one for about half an hour of the day. **Passes when**, at every minute from 07:00 to 16:59, the word is there exactly when it is true, and no event's box stands in the picture without the names of its formations.

## The way in

### F-29. The first card hides its own buttons
**High · defect, a regression of #115 · confidence high for Chromium · every first visit on a phone held sideways, and in short laptop windows**

![The first card on a phone held sideways, and in a 1366 × 640 window, both on a fresh page](evidence/15-first-card-hides-its-buttons.jpg)

**See it.** Open the page in a window 1366 pixels wide and 640 tall, about what a 1366 × 768 laptop leaves inside a browser. *Begin* is cut in half and *Explore on my own* is out of sight. Or open it on a phone held sideways: no button at all.
**Evidence.** E-41. At 844 × 390 the card ends at 281 px and *Begin* starts at 313; the same at 667 × 375, 740 × 360, 915 × 412 and 932 × 430. At 1280 × 600 and 1280 × 430 both buttons are out of sight; at 1280 × 720 the key's link is. The focus stands on *Begin* all the same, and Tab moves between three buttons nobody can see. The second audit found it by turning a phone; turning has no
part in it. In October, before #115 made the card longer, both buttons showed at 844 × 390 (`docs/step6-evidence/phone-partB.json`).
**Cause.** In these windows the whole card scrolls (`style.css` 770, 1105); only the layouts between pin the buttons (1061 to 1068, 1211 to 1214). Focus moves with scrolling prevented. The checks cover 1600 × 900, 1366 × 768 and 390 × 844, and the sideways view is measured after a tool has scrolled to the button.
**Remedy.** Title, buttons and link stay; only the text scrolls, at every size. [PR 0](ROADMAP.md#pr-0). **Trade-off.** None worth naming. **Passes when**, on a fresh page at twelve window sizes, all three controls are wholly visible and the focus is on *Begin*.

### F-30. Reading keys throw the card away
**Medium · defect · confidence high · keyboard visitors wherever the card's text is cut**
**See it.** On a 390 × 844 screen press Page Down to read on. The card is gone and the focus is on *Play*. **Evidence.** E-42. 139 of the text's 353 pixels are visible there, 51 of 417 at 320 × 568. Page Down, Page Up, both arrows, Home, End and even the letter A close it, though none of them does anything else; Tab stays on the three buttons. So no key can show
the rest of the text, and its last row is the one about the plateau. **Cause.** `onWindowKey` (7905) closes the card on any key but four. Your decision 169, on the switch for single-key shortcuts, reads 118's "a key closes it" as the keys that act. **Remedy.** Only keys that act close it; reading keys scroll it; the same in the opening. [PR 0](ROADMAP.md#pr-0). **Trade-off.** One word in the help. **Passes when** Page
Down moves the text, the card stays and the focus stays on *Begin*, and 1, 2, 3, H, M and ? still close it and act.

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

**The worst combination I found: 08:45 on a tablet held upright, the phase text open, as it is by default.** The box stands over Vandamme and Saint-Hilaire. At 768 × 1024 it is 440 × 783 pixels, 44% of the window, with a strip of 312 beside it.
**See it.** Make the window 820 px wide and press *The Pratzen*. **Evidence.** E-14, E-50. Panels leave 46% of the window clear at 820 × 1180 and 41% at 721 × 900, against 70% at 719 × 900, one layout further down. Until the wheel south the views look east, so the French
are near and on the left, where the box stands. The view's own aim (F-01) pushes them there too: folding the box without [PR 1](ROADMAP.md#pr-1) is half a cure. So is PR 1 without the fold, which I had not tested when I first wrote this: with the text open the new camera reaches its distance limit and loses formations in four of the eight phases at 768 and 820 px wide (08:45: 3 of 5 in the free map). With the text folded to its hour and title it passes all 40 views at five tablet sizes. **Cause.** The floating phase text below 1080 px (`style.css` 661 to 682). The 1024 × 768 case is recorded as measured, not built.
**Remedy.** Open it folded, as the phone does, **before** the new camera is judged at these sizes. [PR 5a](ROADMAP.md#pr-5a). **Trade-off.** One press to read the text; opening it slides the map 230 px and folding brings it back within 2 px (on the prototype). **Passes when**, folded, no framed formation's centre lies under a panel, and one clear rectangle fills at least 65% of the window
at 768 × 1024 and 820 × 1180, 60% at 721 × 900 and 55% at 1024 and 1079 × 768. (I first asked for 65% everywhere. At 1024 × 768 that needs the tools behind a menu too, and gains the fight nothing.)

![768 × 1024 at 08:45: today; the recommended version with the text open; the same with the text folded](evidence/16-tablet-text-open-and-folded.jpg)

### F-14. On the phone a phase is hidden, an event is said three times, and the map lurches
**Medium · usability · confidence high for the facts, medium for the harm · phone visitors**
**See it.** On a phone, try to go to 08:45 without reading this. **Evidence.** E-15, E-51. The strip of phases takes no press; a tap meant for it opened "2 events from 09:00 to 09:15". The list stands at the bottom of a sheet whose
handle has no word on it. The event's sentence is on the map, in the sheet and in the caption. The strength caveat runs into the markers under it. And when you choose a phase by key the sheet folds over the item you pressed: the focus falls to the page, and the next Tab starts at Menu. And the map lurches when the sheet's text grows or shrinks by a line or two: under Play at 12:45 its edge
moves 56 px and the ground crosses the screen at up to 456 px a second for a few frames, three times Follow's own limit.
**Cause.** Decision 224 (a); `paintSituation` writes both places; `fitCaption`; `syncViewOffset` recentres the map on whatever the sheet leaves free. **Remedy.** A "Phases" button, one sentence, and a sheet that keeps its height while Play runs. [PR 5b](ROADMAP.md#pr-5b).
**Trade-off.** One more control; now and then an empty line in the sheet. **Passes when** a phase is two presses away without scrolling (today the 08:45 row lies about 1,250 px below the open sheet's edge), the focus then stands on a visible control, and the free map's lower edge does not move during Play.

## The specialist's way back

### F-15. Follow a link out of a dossier and it is gone
**High for specialists · defect · confidence high**
**See it.** 09:30, Saint-Hilaire, *Full dossier*, press the event link, then *Saint-Hilaire's Division* under *Formations concerned*.
**Evidence.** E-16. You get the short card, at the top; the camera has moved and Follow is off. "‹ Back to Now" closes the panel, as × does. The day track, by
contrast, has a proper "Back to 09:30" and keeps everything. **Cause.** `select` (7255) has no history; the links call `focusOn`. **Remedy.** One step back.
[PR 4a](ROADMAP.md#pr-4a). **Trade-off.** A little state. **Passes when** out and back restores dossier, scroll, clock, camera and Follow.

### F-16. One stray click throws the dossier away
**Medium · usability · confidence high for the fact, medium for the harm · specialists, and anyone with an unsteady hand**
**See it.** Open a full dossier, scroll down, click a field. **Evidence.** E-17. A click on empty ground, which is most of the picture, closes an eight-screen dossier and clears the selection. **Cause.** `bindCanvas` (7917; the line at 7954).
**Remedy.** While a full dossier is open, empty ground does nothing. [PR 4a](ROADMAP.md#pr-4a). **Trade-off.** One way of closing it goes. **Passes when** ×, Esc and Close still work and
the ground does not.

### F-17. A plan stays on after you leave it, and hides what it promises to compare
**High for specialists · defect · confidence high**

![Allied headquarters at 08:45, the Now tab open, both plans still drawn](evidence/07-plan-outlives-its-tab.jpg)

**See it.** *Plans*, *Both*, *Now*, Esc, any phase. **Evidence.** E-18. The plans stay, about 30 names with them, and no control says so. The panel offers to "compare what
was ordered with what happened"; choosing a plan dims what happened to 35%. The camera jumps to the Overview and does not come back. **Cause.** `setPlan` (4894),
the Esc row (7716), `PLAN_DIM`. **Remedy.** A badge with Clear; Esc clears; the sentence says how to compare. [PR 4b](ROADMAP.md#pr-4b). **Trade-off.** One badge.
**Passes when** the badge is there exactly while a plan is.

### F-33. In the sources sheet the way out scrolls away, and "The sources disagree" leads nowhere
**High for specialists · usability · confidence high · whoever checks a claim; phones most**
**See it.** On a phone: 09:30, Saint-Hilaire, *Full dossier*, *How this is sourced*, then scroll. **Evidence.** E-46. Close starts 89 px from the top of the screen; after 690 px of scrolling it is 601 px above it, and it is out of sight after 37. The dossier's own statements fill more than two screens there, so losing it is the normal case.
Esc and a tap on the dark margin still work, with the dossier and the focus kept, but nothing says so. The help sheet does the same: on a phone held sideways it is 318 px high and its Close goes from 48 to −270 after one screen (E-73). Press inside the sheet to select a citation and let go outside, and the sheet closes. The tag "The sources disagree" on a card is no control: the accounts are one press away at the card's head, in a sheet of 3,668 links that covers the sentence you are
checking. **Cause.** `.sheet` scrolls and Close is placed inside it (`style.css` 253 to 259); `claimTag` (9711) is a label; the click that closes counts where it ends (7879). **Remedy.** A bar that stays, with Close in it, in [PR 4a](ROADMAP.md#pr-4a); a disputed tag that opens its own accounts under the sentence, in [PR 8](ROADMAP.md#pr-8).
What already works stays: the dossier's statements first, each side beside its source, every link named for a screen reader. **Trade-off.** One strip of the sheet; one more Tab stop on a disputed statement. **Passes when** Close can be pressed at any scroll position, and one press on a disputed tag shows both sides with the sentence still in view.

### F-34. The page forgets where you were
**High for specialists, medium for others · defect nobody decided · confidence high for what is lost, medium for the harm**
**See it.** 09:30, Saint-Hilaire, *Full dossier*, scroll. Press *Clean* to look at the field, then come back. **Evidence.** E-47. The dossier is closed and its place gone; on the paper map and back it is kept. The same press of a timeline marker takes the dossier and moves the clock, with no way back. The guided tour, begun and left at once, returns you to 04:00 with nothing open. The five tabs of the panel share one scroll
position: scroll *Order of battle*, press *Now*, and its title is out of view. Under Play, opening the "?" or the sources from the panel's foot lets about five minutes of battle a second run on behind the sheet. Nothing is kept across a reload, by your decision 117, and I would leave that.
**Cause.** Separate paths, each written alone: `setPresentation` (10715) clears the selection, `select` (7255) has no memory, the tour clears and seeks, `selectTab` (10755) never sets the scroll. No decision asks for any of it. "Make Study resumable" is the second audit's word for it; the clock, speed, eye, Follow, layers, plan and tab do survive Watch and Clean. **Remedy.** One rule: what takes your place away keeps it first,
and gives it back once. [PR 4a](ROADMAP.md#pr-4a), the tour in [4b](ROADMAP.md#pr-4b). **Trade-off.** A reader back from an hour of Watch finds the old dossier, one press from closing. **Passes when** every round trip in PR 4a's table returns formation, full state, line, clock, eye and Follow.
## Whose eyes?

### F-18. The card says "Not known", and then tells you
**High for the promise made · defect · confidence high · anyone who changes eyes**

![Saint-Hilaire's card at 04:00 under the Allied reading](evidence/18-card-under-allied-eyes.jpg)

**See it.** 04:00, *Eyes: Allied HQ*, *Order of battle*, Saint-Hilaire. "Doing now" and "Where" are not known to Allied headquarters. Between them: "Await the signal in the Goldbach valley". Above them: "Concealed". Then 08:45: the caption rightly drops
"Napoleon releases Soult"; scroll the same panel, and "What changed" prints "Releases Soult against the heights".
**Evidence.** E-19, E-44, E-54. Every five minutes of the day, both readings: the card can be opened 3,428 times for a formation or corps the reading does not know. All 3,428 show its status (Concealed, Advancing, Attacking); 1,208 show its objective, 1,118 of them for formations other than the two headquarters, 20 formations in all. Of the 32
different objectives, 31 give a place, an intention or both (Friant: "Reach the lower Goldbach"; the French Guard: "Remain in hand near the Zuran"). The full dossier also gives the hour of the coming move, 919 times. My first version of this finding saw the two headquarters' cards only, 7% of it; the second audit saw the rest
([SECOND-AUDIT.md](SECOND-AUDIT.md)).
**Cause.** The rows round it ask the reading; `objRow` (9733), the pills (9350 to 9353) and the "Timing" rows do not. `paintChanges` (9019) asks whether the formation is seen, not whether the words are an order, though `eventHidden` (4634) knows the rule: "an order given is not a thing seen". Your decision 251 forbids
showing where an unknown formation is; it does not mention objectives. An implementer's review kept them as "orders, not places", and #141 left them on purpose. The page's own check never reads a card (`eyes.js` 29).
**Remedy.** One rule a visitor can read: under a headquarters' eyes the map, the card and "What changed" give only what that headquarters could know at this minute; everything else is the map's own account, and says so. The objective, the role and the day stay in the full dossier, under that heading. Nothing is taken out of the page. The same rule binds the new camera: turned to the climb at 08:25, it would show the Allied reader where to look twenty minutes early. [PR 6](ROADMAP.md#pr-6). **Trade-off.** Shorter cards; and the rule is the map's model, not history: no source says what each headquarters knew of the other's orders. **Passes when** the same count finds none of the 3,428 and none of the 1,208 on a card, and the full dossier still holds them.

### F-19. French names under Allied eyes: your decision, and a reason to look again
**Medium · accepted compromise · confidence high · anyone who changes eyes**
**See it.** 04:00, *Eyes: Allied HQ*. **Evidence.** E-20. The Allied map writes "French line on the Goldbach", "V Corps · IV Corps" and "Soult's assault · Legrand", and the Plans tab still draws the French plan whole. At the
same hour the Command tab says the Allies knew the French had pulled back behind the Goldbach, and did not know that French divisions stood across the stream (`analysis.js` 94). So the line is half known;
the corps and division names are not. **Cause.** `OVERLAYS` lines carry no
formation, so the reading cannot hide them; decision 312 (a) kept them. The mirror: under Napoleon's eyes, from 04:00 to 06:55, the map draws the four ordered routes of the Allied disposition with their names, while the Command tab says he did not know the column boundaries or the order of march. **Remedy, my advice.** Reverse it, both ways, for the names and ordered routes of troops the reading does not know; keep the line, and keep plans with a sentence beside them. **Trade-off.** A decision you took twice. **Passes when** no name of an unknown formation is drawn at 04:00.
Nothing in the roadmap assumes you will.

### F-20. The text knows everything and does not say so
**Medium · design opinion · confidence high for the fact · anyone who changes eyes**
**See it.** 04:00, either headquarters, the *Now* tab. **Evidence.** E-21. It still says "Soult's two assault divisions are standing in it, invisible from the heights". The sentence that explains this
exists, but not here. Under Napoleon's headquarters the count on the plateau falls from 41,000 to 20,000 without saying what it now counts. **Cause.** `EYES.OWN` (4575) is shown only in the
Command tab and the sources sheet. **Remedy.** Say it under the title. [PR 6](ROADMAP.md#pr-6). **Trade-off.** One line. **Passes when** each text in the Now tab is either the reading's or marked as the map's.

### F-21. A headquarters sees the enemy's next move
**Medium · defect · confidence high · anyone who changes eyes**
**See it.** *Eyes: Allied HQ*, drag the clock to 12:53. **Evidence.** E-22. The map is already labelled "The French centre turns south", which begins at 13:00, with the arrows drawn to their ends and "From 13:00: Wheels south
off the heights". The same is true of an arrow, of "What changed", and of Follow, which looks 16 minutes ahead and so turns toward an enemy event before it begins (56 of 169 clocks under the Allied reading, 30 under Napoleon's, by the page's own code). **Cause.** An event's mark appears 14 minutes early and its words about 8 (`evWeight`, 4091; `labelOn`, 4286), and `eventHidden` does not ask the hour. **And the timeline tells all.** As the Allies, at 04:00, go to the mark of Napoleon's decision and press Enter: the clock moves to 08:25 and the card is headed "Napoleon releases Soult against the heights", then says "Not known to Allied headquarters", then gives his reasons. So with each of the 4 events that reading hides at their own hour, and the 5 that Napoleon's hides (E-71). I had ticked this off as working; the second audit's full report showed that it does not.
**Remedy.** Not before its hour, under a reading. The timeline stays the map's own account and says so; a hidden event opens with that sentence first.
[PR 6](ROADMAP.md#pr-6). **Trade-off.** None. **Passes when** no enemy event is named, marked or followed on the map before it starts, and no hidden event's card gives its content before it has said whose account it is.

### F-32. One layer draws the troops the reading hides
**Medium · defect · confidence high · whoever turns on the Evidence skeleton under a reading**
**See it.** *Eyes: Allied HQ*, 08:00, *Layers*, *Evidence skeleton*. **Evidence.** E-45. 24 of the 60 marks belong to ten formations that reading does not know, Saint-Hilaire and Vandamme among them, and hovering one names it with its clock. Some such mark is in scope at 169 of 169 clocks under the Allied reading and 168 under Napoleon's.
**Cause.** `skelScope` (2296) never asks `readHidden`; the day track beside it does. Decision 251 already forbids this, so no new decision is needed. **Remedy.** Leave those formations out. [PR 6](ROADMAP.md#pr-6). **Trade-off.** None: everyone's eyes still show all of it. **Passes when** the count is 0 under both readings.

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

### F-58. Where 3D cannot start, there is nothing to read
**High for whoever meets it, unknown how many · gap · confidence high for the fact · any browser without 3D**
**See it.** Start the browser with 3D graphics switched off and open the page. **Evidence.** E-74. A clear message, "The map cannot start", and one button, *Reload*, which will fail again. Not one word of the battle, no source, no advice. The ten phases, the events and the statements are loaded in the page all the same. **Cause.** The start-up guard
(`shell.html` 462 to 503) was built to explain a failure, not to go on without the map. **Remedy.** A second button that writes the battle out as text from that data. [PR 18](ROADMAP.md#pr-18). The second audit's finding; mine had only tried the case where three.js is blocked, and found the message good. **Trade-off.** A small view that few people will see, and that helps screen readers too. **Passes when** a visitor without 3D can follow the ten phases, see what is disputed and reach a source, by keyboard.

### F-35. "Finish" goes back ten and a half hours
**Low · design opinion on a decided point · confidence high for the fact · everyone who sees the opening through**
**See it.** *Begin*, *Next* three times, *Finish*. **Evidence.** E-48. The clock goes from 14:30 to 04:00, the view to the Overview. The button says only "Finish", without a tooltip; the sentence that explains it is read to screen readers only. The guided tour's "Finish", in the same bar, stays where it is. On the last step *Skip* does the same as
*Finish*. **Cause.** `openingEnd` (5112), by your decision 118: the opening previews the day. **Remedy.** Keep the decision, say it: "Finish, back to 04:00", the hour filled in by the page. [PR 7](ROADMAP.md#pr-7). "Stay at 14:30" in *Skip*'s place would reopen 118; ask the human test first. **Trade-off.** A longer word on a phone. **Passes when** the button names the clock it goes to.

### F-36. The counters' frame and their lines are not in the key
**Low · usability · confidence high for the fact, low for the harm · newcomers on the paper map**
**See it.** *Layers*, *Paper map*; try to learn whose the white AT counter is. **Evidence.** E-55. Every counter has a frame in its side's colour, blue or amber, and that is what makes green RU and cream AT one army. The key does not say so, nor what the line from a counter to a dot means; the row on the X marks is the twelfth of thirty. Nothing at the entry to the
paper map names the key. **Cause.** `shell.html` 223 to 310; `paintLegend` (6497). **Remedy.** Two rows, the counters' rows together, and one line under the ground buttons that opens them. [PR 9](ROADMAP.md#pr-9). **Trade-off.** A longer key. **Passes when** both rows stand in the key while counters are drawn.

### F-37. An act's name takes a click and a key to different hours
**Low · accepted compromise · confidence high · keyboard visitors**
**See it.** Click the middle of *The Collapse*: 14:30. Focus it and press Enter: 12:45. **Evidence.** E-49; three acts of five differ. The pointer takes the phase beneath, and its tooltip says so; the keyboard takes the act's first phase, and the act's spoken name gives its span ("The Collapse, 12:45 to 18:00") without saying that Enter goes to its start. **Cause.** Your decision 166 (a), which gave the phases a target 31 px tall. Giving the acts their click back would cost that.
**Remedy.** Leave the behaviour; add the hour to the act's spoken name and a line to the help. With [PR 5b](ROADMAP.md#pr-5b). **Trade-off.** None. **Passes when** each act's accessible name says that Enter opens its first phase, with the hour; today it gives the span only.

### F-23. Streams pass for roads and arrows
**Low · design opinion · confidence high · whoever zooms in.** **See it.** 08:59, near Kobelnitz. **Evidence.** E-25. The Goldbach and its feeders are straight pale bands with square ends, as wide as the arrows and close in tone to the roads. Known since November (UA-20). **Cause.** The water
ribbons in `world.js`. **Remedy.** Narrower, tapered, darker; a prototype first. **Trade-off.** No guarded data, but it reopens the ribbons' width, chosen in Stage 8 (decision 253): at about a third of full width the streams were threads at the Overview. **Passes when** a stream cannot be taken for a road at 1:1. Since tested on the page: [GRAPHICS.md](GRAPHICS.md), [PR 13](GRAPHICS.md#pr-13).

### F-24. "The sun of Austerlitz, as memoirs call it", under a grey sky
**Low · design opinion · confidence medium · everyone at 08:45.** **See it.** Press *The Pratzen*. **Evidence.** E-26. The line appears over flat light; the sun here is computed from the hour, which is honest. **Cause.** `PHASES[3].flash`, guarded. **Remedy.** Drop the line, or move it to the text with its attribution. **Trade-off.** A famous phrase.
**Passes when** no line promises what the picture denies. Or the morning light keeps the promise: [PR 14](GRAPHICS.md#pr-14).

### F-25. From above, the hill is flat and the fields are camouflage
**Medium · accepted compromise · confidence high for the fact · every first visit.** **See it.** The first screen. **Evidence.** E-27. It asks the visitor to see "high ground" from nearly overhead in the dark. A tint was built in December and was worse. **Cause.** `VANTAGE.plan`, the cover colours. **Remedy.** PR 1 makes Begin's second
step carry the hill; a shaded Overview was my first idea, and a wrong one. What flattens the hill is now found and was mended in a study: [GRAPHICS.md](GRAPHICS.md), [PR 12](GRAPHICS.md#pr-12). **Trade-off.** Time. **Passes when** people who mention the hill in the human test can point to it.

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

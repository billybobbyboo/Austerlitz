# Austerlitz command map: independent audit

22 December 2026, for the owner. Audited: `main` at [`92e05b8`](https://github.com/billybobbyboo/Austerlitz/tree/92e05b844b0b2e656807b81814dd97997fe6eb9a). The plan is in [ROADMAP.md](ROADMAP.md), the measurements in [EVIDENCE.csv](EVIDENCE.csv), the prompts in [NEXT-PROMPTS.txt](NEXT-PROMPTS.txt).

## 1. Verdict

**This is a serious historical atlas with one great scene. It is not ready to publish as "defensible", because its opening tells every newcomer something your own source register contradicts.** That is a one-day fix. Nothing I found needs a rewrite.

**What is excellent.** The assault out of the fog is the best thing in the project, and it holds up in motion: I played Saint-Hilaire from 08:45 to 09:30 and his label was on screen in 135 of 135 sampled frames. The geography fits real coordinates to within 0.2%. Seeking is deterministic. Quotations were accurate wherever they were checked.

**What is wrong, in order:**

1. **The opening misinforms.** It says Buxhowden's columns learned "about noon" that the centre was gone. His own report, graded A in your register, says between one and two. A second A-graded reading, that the III Column left the heights only at about nine, is missing from the four places that should mention it.
2. **The ground is drawn with too little depth precision.** Ponds have toothed edges, roads break into bars, and a hard rectangle crosses the Overview. Nobody had recorded it as a fault. It looks like a one-line fix. I could only see it on a software renderer, so [check it on your own screens](#ten-seconds) first.
3. **The headline names the wrong event.** At 08:45, as the French storm the heights, the caption says "Friant's leading brigade reaches the Goldbach". The assault never leads, at any minute.
4. **The source trail does not end at a source.** The sources sheet holds no links, though the register records hundreds of addresses. None of the roughly 180 plotted positions says what it rests on.
5. **Small windows and phones** still lose the map to panels.

**What to do.** Seven days on truth and clarity, seven on reach. The inherited roadmap put layout next; I would put evidence first and move layout back. I would drop the relief tint (I built it, and it is worse), and drop paid art, video and sound.

**Release call.** Not yet as the "defensible" edition. Release A, about a week away, could be. The published page can stay up meanwhile.

<a id="ten-seconds"></a>
> **Ten seconds that could prove me wrong.** Open the published map on your RTX 4070, press **Overview**, look at the outline of the two ponds, then press **F**, which switches visual effects off and on. If the outline is broken or toothed with effects on and smooth with them off, finding 2 is real on your hardware. If it is smooth both ways, drop that fix. The iPhone has no such switch: there, just look for teeth.

## 2. Five interventions worth your money

Each has the best argument against it that I could find.

| | Do this | Why it wins | Strongest argument against | My answer |
|---|---|---|---|---|
| 1 | Correct nine passages and check the 14 most-read texts (PR 1) | Every newcomer reads them; two rest on A-graded readings already in the register | Buxhowden's report is undated and self-serving; Stutterheim was probably fighting at Telnitz, not at Pratzen | So name both sides. The map's 07:00 stays; leaving the other side out is the fault |
| 2 | 24-bit depth (PR 2) | One line removes three visible faults at once | Seen only on a software renderer | True, hence the ten-second test |
| 3 | The headline follows the phase (PR 2) | The one line everybody reads is about the wrong place | The tie-break was deliberate, and every live event is on the map anyway | The map shows five events at once. The headline exists to choose |
| 4 | A trail from formation to source and back (PR 3) | It is the enthusiast's whole journey, and it dead-ends | Few visitors will follow a source | Those few decide whether the map is believed |
| 5 | Frame the paper map on the battle, and name the heights (PR 4) | 1.61 times the scale, with no new art | It reopens settled decisions, and hides the edges of the field | No formation leaves the frame from 07:30 to 15:30, and one drag brings the rest back |

**One promising idea to cut: the relief tint** (UA-09). It should have made the plateau legible. Built and matched, it raised the brightness gap between high and low ground from 6 levels to 32, and looked worse: two bright knolls and a bright north, not a plateau.

![Relief tint, rejected](evidence/captures/F08-relief-tint.jpg)

## 3. What I saw

### The first 30 seconds

From my notes, written before I opened any earlier audit:

- The brightest words on the map were "Friant's division at Raigern since the night (interval)", in the bottom-left corner. My eye went to the least important fact on the page.
- The card says the high ground in the centre is the Pratzen plateau. Nothing on screen looked high.
- "Allied ≈ 40,915" is an approximation to the last man, and it was on screen three times.
- The middle of the map was a stack of about ten strings of text, several of them orders, before I knew who anybody was.
- Step 2 of the opening is superb, but its card covers the division it describes.

What a newcomer *can* do in 30 seconds is start the story: the welcome explains the two colours and has one obvious button. What they cannot do yet is see why the middle of the map matters.

I am an expert walking a map I had read about. That is not user research; section 8 is.

### The ground (MA-10)

![Depth fault](evidence/captures/F03-depth-meres.jpg)

*Top: the same camera and minute, shipped and with a 24-bit depth buffer. Bottom left: where Play itself had put the camera. Bottom right: a road seen obliquely.*

The scene is drawn into a buffer with 16-bit depth ([app.js:3676](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L3676)). From far away, surfaces that nearly touch cannot be told apart, so the ground cuts through the water and the roads. The same fault lets the outer ground cover about 31% of the detailed field at the Overview, which is the hard rectangle your last audit read as "the model's edge".

![Overview, before and after](evidence/captures/F02-depth-overview.jpg)

*The inner rectangle goes and the pond closes. The larger, fainter rectangle that remains is the true edge of the modelled field. Softening it is worth doing later; it is not in the plan.*

### The most important scene, two ways

I took the assault at 08:55 and built two contrasting treatments on the same camera, minute and size.

![Treatments](evidence/captures/F01-assault-treatments.jpg)

| | Shipped | A. Principal cast | B. Sand table |
|---|---|---|---|
| Idea | – | Keep the fog; name only who is in the action | Lift the fog; colour the ground by height |
| Labels on the map | 24 | 4 | 24 |
| Headline | Friant at the Goldbach | The assault | Friant at the Goldbach |
| What it gains | Everything is there | You see the attack before you read anything | The plateau's shape |
| What it loses | The attack is one of 24 things | The defenders' names | The surprise, and half the drama |

**I choose A, with a correction.** As built it names only the French, so you can see who attacks but not whom. The version in the roadmap names both sides. I would remove, in the opening only, 18 or so labels of formations that are not in the action. B goes: the fog is the story.

**This choice is taste, not proof.** Watch already hides these labels while the clock plays, so the test is cheap: in the blind test, two newcomers see 08:45 to 09:15 in Study and two in Watch, and you ask who attacked whom. If Watch does no better, drop A.

[The same comparison from the playback camera](evidence/captures/F01b-playback-camera.jpg).

### The opening hides its subject (MA-18)

![Opening](evidence/captures/F06-opening-card.jpg)

*Step 2 describes Saint-Hilaire's division and covers it. The panel on the left is empty. Step 3 carries the "about noon" sentence.*

### The paper map (MA-16)

![Paper framing](evidence/captures/F04-paper-framing.jpg)

North is up to within 0.5° and the scale is even in both directions; I checked both by projection. The tilt is the modelled ground, as Step 5 said. I would not reopen that.

**You accepted 7, 5 and 7 of 12 villages for a good reason.** Laying the names first drew all twelve, but hid formations in motion: six visibility baselines fell and the label jumps broke their ceiling. That trade still holds, and I would not force more names into the same frame.

I would change the frame instead, on two pieces of new evidence:

- **The accepted figure holds at 09:30 only.** At 1280 × 720 it falls to 3, 2 and 2 at other hours.
- **The map leaves out the ground the battle turned on.** At 13:00 and 16:00 nothing on it says "Pratzen Heights" or "Goldbach". Their labels lose the contest for space in all eight shipped states I measured (MA-32).

![Paper map, afternoon](evidence/captures/F15-paper-afternoon.jpg)

| Villages named, of 12 | 08:45 | 09:30 | 13:00 | 16:00 | Scale |
|---|---:|---:|---:|---:|---:|
| 1600 × 900, shipped | 5 | 8 | 6 | 6 | 1 |
| 1600 × 900, framed on the battle | 8 | 8 | 9 | 9 | 1.61 |
| 1366 × 768, framed on the battle | 6 | 8 | 9 | 10 | – |
| 1280 × 720, shipped | 3 | 7 | 2 | 2 | 1 |
| 1280 × 720, framed on the battle | 6 | 2 | 9 | 7 | 1.61 |

My 8 at 1600 × 900 is one more than Step 5's 7: a different browser version, and a clock set by script. My prototype is rough: the map spills past its frame, 09:30 at 1280 × 720 gets worse, and it does not cure the missing heights, which need a place at the front of the queue. Sokolnitz is lettered twice at 13:00 in both versions.

### Following one formation to its source (MA-05, MA-17)

I played 08:45 to 09:30 at 1280 × 720 with Saint-Hilaire selected, paused, opened the dossier, found the day-track, opened the sources and came back.

![Dossier](evidence/captures/F05-dossier.jpg)

| What I tried | What happened |
|---|---|
| Follow him while it plays | Worked. Never lost |
| Pause | Camera, clock and selection held |
| Find his day on the map | 4,717 px down a 629 px panel: 7.5 screens. At 08:45 it was 8.6 |
| Press a point on it | The clock jumped from 09:30 to 11:15, with no way back but to remember 09:30 |
| Ask why he stands there | A grade and "Not yet checked". No source is named for the position |
| Open the sources | A 38,281 px column. 7 of the 10 rows about him say "Not yet checked". No links |
| Come back | Same clock, camera and focus. Good |

![Sources](evidence/captures/F13-sources-sheet.jpg)

### Small screens (MA-19, MA-20)

| | Measured | Target | |
|---|---:|---:|---|
| Study, 800 × 450: share of window left for the map | 18% | 45% | Fails |
| Study, 1024 × 600 | 37% | 45% | Fails |
| Phone upright, counters over the map, 04:00 | 36% | 25% | Fails |
| Phone upright, 09:00 | 14% | 25% | Passes |
| Phone upright, 16:00 | 24% | 25% | Passes, just |
| Phone sideways, 04:00 / 09:00 / 16:00 | 29% / 22% / 30% | 25% | Mixed |

[Phone](evidence/captures/F07-phone.jpg) · [small windows](evidence/captures/F10-small-windows.jpg). At 09:00 the phone is genuinely good.

**Do these numbers help a visitor?** Free map area and counter cover do, because they predict whether you can see the fight. "Ten of twelve villages" does not: nobody counts villages. Replace it with "every place the current text names is lettered". Placement stability is worth keeping, and the motion checks already hold it.

### At normal viewing distance

Judgements, not measurements.

| | |
|---|---|
| Ridge | Superb from the phase views, in fog. Lost from the Overview |
| Fog, light, smoke | The project's signature. Leave them |
| Ground | Reads as autumn camouflage from above. Better close, where the field pattern has scale |
| Roads and streams | Will look right once drawn whole. Streams are smooth ribbons, and the map says they are schematic |
| Villages | Convincing in the middle distance. From above, scattered beige boxes |
| Troops | Regiments read close up. From Follow's height the coloured outlines do the work, and do it well |
| Guard action | Too many equal voices: four event labels, 25 names, one ridge |
| Paper map | The best-looking plain screen in the project, held back by its frame |
| Interface | A competent dark dashboard, not yet a museum: small labels, every control in a box |

## 4. Findings

**Severity:** High means a visitor is misled or a release claim fails. **Evidence:** *seen* means I reproduced it; *reviewed* means a separate reader found it in code or by running the model, and I did not repeat it; *hypothesis* and *taste* say so.

| ID | Finding | Severity | Evidence | Where | Accepted when |
|---|---|---|---|---|---|
| **MA-01** | "About noon" contradicts Buxhowden's report and the map's own 10:30 event | High | Seen, in the register | [analysis.js:388](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/analysis.js#L388), 40, 333 | No unnamed "about noon" |
| **MA-02** | Stutterheim's "about nine" for the III Column is graded A and left out of all four relevant texts | High | Seen, in the register | [analysis.js:253](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/analysis.js#L250-L253), data.js, narrative.js | All four name him |
| **MA-03** | "Allied ≈ 40,915" is far more exact than it can be. Shrink the drawn plateau outline 5% and it says 31,765. After the assault it *rises* to 27,695, because losses are not counted | High | Reviewed; figure seen on screen | [app.js:4245](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L4245-L4258), 8139 | Rounded; losses caveat always visible after 08:45 |
| **MA-04** | 463 of 726 statements are unchecked, including all four opening texts and seven of ten phase paragraphs, and nothing says so where they are read | High | Reviewed | [app.js:8595](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L8595-L8606) | 0 of those 14 unchecked |
| **MA-05** | No plotted position names its source, and no source is linked. The register mentions 89 of 180 positions, so about half could be helped now | High | Seen | [app.js:9665](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L9665) | Every position shows its basis |
| **MA-06** | Two act lines contradict the map. "Ground the Allies have just left" was still held by the IV Column. "Four columns go down" is three and an advance guard | Medium | Seen | [analysis.js:232-234](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/analysis.js#L232-L234) | Neither asserts it |
| **MA-07** | Kamensky has turned about by 08:53, before any Frenchman is on the crest he is said to see. His event is at 09:45 | Medium | Reviewed | data.js:532-545 | Turn follows the climb |
| **MA-08** | A 33% share of sampled positions are grade C, yet by default look as crisp as grade A. Twelve interpretive arrows are unmarked | Medium | Reviewed; effect on readers a hypothesis | app.js:47-99 | A and C differ without reading |
| **MA-09** | The evening is empty: no events 15:26-16:16 or after 16:56, no movement after 17:01, eleven formations "retreating" while standing still | Medium | Reviewed | data.js | Stillness is explained |
| **MA-10** | 16-bit depth: toothed ponds, broken roads, hard rectangle | High | Seen, software renderer; **your hardware is a hypothesis** | [app.js:3676](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L3676-L3695) | Clean ponds and roads at Overview and in Play |
| **MA-11** | The headline names a side event. The assault never leads; 300 of 841 minutes have a tied lead. At 12:00, mid Guard action, it says Napoleon moves forward | High | Seen at 08:45, 08:55, 12:00 and 12:30 | [app.js:8122](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L8122), 4052 | The phase's own event leads |
| **MA-12** | The Overview's ground reads as camouflage cloth; the plateau does not read as high | Medium | Taste; the tint remedy tested and rejected | [capture](evidence/captures/F11-first-screen-overview.jpg) | – |
| **MA-13** | "Whose eyes?" leaks. In the Allied headquarters' view at 08:20, the map announces "Napoleon releases Soult against the heights" | Medium | Seen | [capture](evidence/captures/F14-reading-leak.jpg); app.js:8571 | No label names only unknown enemies |
| **MA-14** | The timeline gives fractions of a minute: 200 of 300 drag moves. A press near 12:45 left the old phase showing while the slider said 12:45 | Medium | Seen | [app.js:8352](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L8352) | Whole minutes only |
| **MA-15** | Formation blocks overlap in 36% of samples; 78% of movement is slow drift between plotted points | Low | Reviewed | – | Said once in the key |
| **MA-16** | The paper map wastes its frame | Medium | Seen | [app.js:5174](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L5174-L5187) | 1.5 times the scale |
| **MA-17** | The day-track is 7.5 to 8.6 screens down; its points are 15 px targets; no way back to your minute | High | Seen | [app.js:8898](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/app.js#L8898) | In the first screen |
| **MA-18** | The opening's card covers Saint-Hilaire's division in steps 2, 3 and 4; in step 2 it is the subject | Medium | Seen | [style.css:555](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/style.css#L555) | Never |
| **MA-19** | Small windows lose the map | Medium | Seen | style.css:617-737 and 1101 | 45% free |
| **MA-20** | Phone counters bury the field at 04:00 | Medium | Seen | app.js `PHONE_Q` | 25% at most |
| **MA-21** | 24 labels compete with the attack in Study | Medium | Taste; test proposed | [capture](evidence/captures/F01-assault-treatments.jpg) | Blind test |
| **MA-22** | "Both plans" shows 37 labels at 04:00, mixing plans with the present | Low | Seen | [capture](evidence/captures/F12-both-plans.jpg) | Plan labels only |
| **MA-23** | The Now tab starts with caveats; the phase title is 173 to 423 px down. The page body is a stray Tab stop | Medium | Seen | shell.html:65-74 | 150 px; no stray stop |
| **MA-24** | Smaller history points: 09:00 at Pratzen has no hour in any source; Friant's first direction; the Bulletin's own casualty claims; dependent witnesses listed as independent; one note says Duffy was not read though he is cited by page | Low | Reviewed; Duffy seen | [report](evidence/reviewers/history.md) | See report |
| **MA-25** | A 15-second wait fails CI on slow machines: 13 failures, none with a fast one | High for process | Reviewed, from 70 logs | [ux2.js:170](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/tools/visual/ux2.js#L170-L171) | Ten clean runs |
| **MA-26** | The data guard can be bypassed: a second declaration replaces protected data and `check:data` still passes. The current build is sound | High for process | Seen | [data-invariance.js:53](https://github.com/billybobbyboo/Austerlitz/blob/92e05b844b0b2e656807b81814dd97997fe6eb9a/tools/visual/data-invariance.js#L53-L64) | The mutation fails |
| **MA-27** | 23% of what a visitor downloads is test code. Decision 283 was made on half that figure. Start-up depends on one outside host | Low | Reviewed | – | Your decision D7 |
| **MA-28** | Many tests pin source text, so a correct change can fail and a wrong one pass | Low | Reviewed | css-test.js | Fix when touched |
| **MA-29** | No device has run the last two builds. An integrated GPU has never been measured. The screen-reader session was never recorded | Medium | Seen, in the records | docs/STAGE8_SPEC.md | Reports on file |
| **MA-30** | Records disagree: the README says 351 self-test checks (360), merged PRs are called drafts. `CLAUDE.md` is 170 KB, loaded by every session | Medium for process | Seen | README.md:43 | PR 0 |
| **MA-32** | The paper map does not name the Pratzen Heights or the Goldbach at 13:00 or 16:00 | Medium | Seen | [capture](evidence/captures/F15-paper-afternoon.jpg) | Both always lettered as entered |
| **MA-31** | Public with no licence. The published root shows the README, not the map. CI runs twice per commit | Low | Seen | – | PR 0, D6 |

**A suspicion I can lay to rest.** Your records say a long drag on the timeline sometimes lost the pointer. I ran 20 drags of 15 moves across a phase boundary with drawing switched off: 20 of 20 tracked. The records' own setup, counters with reduced motion, I did not repeat.

How to reproduce each one, its likely cause and its remedy are in [the appendix](#appendix).

## 5. History

A separate reader checked 14 claims against sources, starting from the sources. I then re-read the two contested passages in your register, and every disputed sentence in the code. **Nobody in this audit opened every page image**, so Prompt 1 asks for that first.

| Question | What the map says | What the sources say | Status |
|---|---|---|---|
| When did Buxhowden know? | "About noon" | His report: between one and two. Mikhailovsky-Danilevsky: he fought on with the order to retire in hand | **Contradicted** |
| When did the III Column leave the heights? | 07:00, disputed "by up to an hour" | Przybyszewski: seven. Stutterheim: only just gone at about nine | **Defensible, but one side is missing** |
| Was the plateau empty at the assault? | An act line says yes; the event says no | Thiébault: the IV Column and Kamensky "were still there in full" | **The map disagrees with itself** |
| When did Kamensky turn? | 08:45 on his track, 09:45 in his event | No account gives an hour, only that it followed the French climb | **Disclosed, but the track is implausible** |
| Did the ice kill thousands? | Attributed, with doubts | As shown | **Exemplary. Do not touch** |
| Quotations and figures | – | Accurate wherever compared | **Protect** |

What this does to the story: if Stutterheim is right, about 33,500 Allied troops were still up there before the assault, not 21,500. The battle turns the same way. The explanation "they had already left" gets weaker, and the visitor should know that.

## 6. Protect these

- **The fog, the ridge and the assault.** Any change that dulls them is wrong.
- **The disputes with named sides, the A-B-C grades, "derived" and "interpolated".** Rare in public history.
- **One scale authority and one transform.** Pratzeberg is 9 m from its real position, the Zuran 55 m.
- **Deterministic seeking.** 702 snapshots, in three orders, no difference.
- **The camera that stays put** when you pause or seek, from Step 3.
- **Honest failure.** Block the graphics library and you get a clear message with Reload focused.
- **The build.** Repository, fresh build and published page are the same bytes.
- **No label's box changes with its tier.** Because of that, Step 2 changed every label's look without moving a motion limit.

## 7. Tools

| Tool | Verdict | Why |
|---|---|---|
| **Native Three.js** | **Use now** | Every fix here needs it and nothing else. No download, no licence, no fallback |
| **Blender** | **Trial later** | Free, exports glTF. A loader adds about 22 KB compressed, plus the model. Worth it only when there is evidence to model from |
| **Tripo** | **Skip** | It invents plausible geometry, which is the wrong kind of plausible here. Its [help page](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially) and its [blog](https://www.tripo3d.ai/blog/commercial-use-ai-3d-models) disagree on who owns free output. Both pages refused my reader, so this rests on search extracts: read the terms before paying anything. Paid is [reported at about US$20 a month](https://www.costbench.com/software/ai-3d-generation/tripo-ai/) |
| **Higgsfield** | **Skip in the atlas** | Generated footage of a real battle would undercut your evidence rules. You [own the output](https://higgsfield.ai/creator-hub/help-center/account/who-owns-my-generations-and-can-i-use-them-commercially); a clearly labelled trailer outside the map is the only sensible use |
| **Spline** | **Skip** | Its runtime package is 38 MB unpacked and would be a second engine, which your rules exclude. It can [export glTF](https://docs.spline.design/doc/faq/docJF3WvgXVz), but so can Blender |

**Sokolnitz Castle is a trap.** The building standing today is a mid-19th-century rebuild, so a photo-to-3D model would be confidently wrong for 1805. Your evidence is a ground plan of 1825 (a closed quadrangle, about 80 by 60 m) and a sentence of 1837. The present native massing is the honest answer.

**Baked vertex shading** is the cheaper experiment: darken the figures' and buildings' undersides in the existing geometry, no download, no draw calls. Try it in the visual experiment. **Terrain hillshade** already does its job on the paper map; on the landscape it would fight the computed sun.

## 8. Two tests to run

**Blind test, day 5: eight people, 15 minutes each.**

| | Four newcomers | Four who know the battle |
|---|---|---|
| Show | The opening, then 08:45 to 09:15 (two in Study, two in Watch) | "Find why this formation is here, and tell me whether you believe it" |
| Ask, without helping | Who attacked whom? Which way is uphill? Why did it matter? Which of these is a guess? | What supports it? Is it disputed? Can you get back to where you were? |
| Pass | Three of four can say who took the high ground and why it mattered | Three of four reach a named source in two minutes and return |

Do not say which version is new. Write down their words, not your impression.

**Device A/B, with PR 2.** Copy A is today's build, copy B is PR 2's, both pinned.

1. Same browser, brightness and charger; phone cooled for ten minutes between runs.
2. Run A, B, B, A with the views in their usual order, then B, A, A, B in reverse order.
3. Compare the median, the slowest twentieth, and the share of long frames, view by view.
4. **Accept B** if no view's median is more than 1 ms slower on either device.
5. **Name a cause for the iPhone's half-speed Play only if it follows the view in both orders.** The same Step 3 build gave 60 and 51 frames a second with identical frames, the second run fading halfway through. That looks like heat or battery, not content, but the route's fixed order cannot prove it.

## 9. What I ran

In a separate copy; your checkout was not used. Node 22.24, four cores, software rendering. This folder was filed as a pull request afterwards, at your request: it adds documents and evidence only.

| Command | Result | Time | Log |
|---|---|---:|---|
| `npm run build` | Pass, byte-identical | 0 s | [log](evidence/checks/build.log) |
| `npm run check:baseline` | Pass | 0 s | [log](evidence/checks/check-baseline.log) |
| `npm test` | Pass, nine suites and the height guard | 4 min 30 s | [log](evidence/checks/npm-test.log) |
| `npm run check:data` | Pass, 143 of 143 identical | 1 s | [log](evidence/checks/check-data.log) |
| `npm run check:chronology` | Pass; 70 moves, 66 consistent, 4 named conflicts | 1 s | [log](evidence/checks/check-chronology.log) |
| `npm run check:contrast` | Fail. Every measure is clean: 9,473 text elements, 0 below AA, 0 below 10.5 px, 57 of 57 states reached. It fails on one thing: this newer browser prints a graphics-driver performance note ("GPU stall due to ReadPixels"), and the check rejects any console message it does not expect. That note is the only fault listed in all 7 of the 10 start-up cases that failed | 20 min | [log](evidence/checks/check-contrast.log) |
| `npm run check:selftest` | Fail. 359 of the 360 in-app checks pass. The one that fails misreads a style (cause 2 below). The run then lost its page in the second long playback run (cause 3), so it was never judged | 54 min | [log](evidence/checks/check-selftest.log) |
| `npm run check:visual` | Fail. All 41 views pass, and the same 359 of 360 in-app checks. It then lost its page at the same place (cause 3), so the tests after it did not run here; I ran them separately, below | 163 min | [log](evidence/checks/check-visual.log) |
| `npm run check:report` | Fail. It judged what the visual check had saved: all 41 views pass. Its three failures say only that the rest of that report is missing | 0 s | [log](evidence/checks/check-report.log) |

**No failure above comes from a fault in the map.** This machine has Chromium 159; your checks and limits were set on 141. The same build passes contrast and the self-test on the pinned 141, in [this pull request's own CI run](https://github.com/billybobbyboo/Austerlitz/actions/runs/50961699841). I traced each failure to its cause:

1. **The console note** is the browser commenting on speed.
2. **The label check misreads a style.** Chromium 159 reports a transparent background as `none`, and the check accepts only the word `transparent`. It does the same on a blank page. On the map, all 22 quiet labels tested were transparent and outlined, as designed ([probe](evidence/checks/chromium-159/style-probe.txt)).
3. **The page is lost because one test sends back 45.5 MB in a single message.** The map had finished all 3,600 frames of playback and still worked. A blank page is lost the same way at about 37 MB. Sent in pieces, everything arrives ([probe](evidence/checks/chromium-159/lost-page-probe.txt)).

**The tests that never got to run.** I ran them in a disposable copy that sends results in pieces, split into three runs, with every limit unchanged. This is evidence, not an official pass ([runs, logs and patches](evidence/checks/chromium-159/README.md)).

| Tests | Result on Chromium 159 |
|---|---|
| UI/UX steps 1 to 5 | Pass |
| Play, keyboard, shortcuts, slider, tips, focus ring, reduced motion | Pass |
| Narrow and phone layouts | Pass |
| Light, fog, horizon, label tiers in 13 views | Pass |
| Culling, 15 sequences | 0 pixels differ. Twelve ran in a first attempt that I stopped at my own two-hour limit, three in the split runs |
| Labels in motion | **11 of the 26 runs with a visibility limit miss it**, showing up to 5% fewer formations. The totals for jumps, pops and flicker are within their limits, and the three long playback runs pass |
| The phase's message when the layout changes | Placed correctly in all 24 reads. One timing test was inconclusive: the message had closed on its own timer before the slow machine could change the layout |

- **The label misses are a difference between browsers.** Two runs here gave identical counts, and the build passes on 141. I have not found what in the browser causes them. Those limits need measuring again on the day the pin moves, and that is your decision.
- **Software drawing is slow enough here to break tests.** One click took 47 seconds, at three to four seconds a frame, where the test allows 30. The click worked. This is the same weakness as MA-25.

**Your CI.** The full visual check has not run on this pull request. The run on `main` [passed](https://github.com/billybobbyboo/Austerlitz/actions/runs/44281585831) but **skipped the full visual check**. The same build passed that check on [a separate run](https://github.com/billybobbyboo/Austerlitz/actions/runs/44260893369) of 2 h 54 min, after [an earlier one](https://github.com/billybobbyboo/Austerlitz/actions/runs/44233706713) had failed on the 15-second wait. So the evidence exists; it just is not on `main`.

**Scenes walked**

| Size | What |
|---|---|
| 1600 × 900 | First screen; opening; Overview at 04:00, 07:30, 08:45, 09:30, 12:30, 13:00, 16:00, 16:30; assault; paper map at four hours |
| 1366 × 768 | The four opening steps; Guard action 12:00 and 12:30; ponds 15:30; both plans; paper map |
| 1280 × 720 | The whole Saint-Hilaire journey; both headquarters' views; keyboard with reduced motion; timeline presses and drags; paper map |
| 1024 × 600, 800 × 450 | Study and Watch |
| 390 × 844, 844 × 390 | Touch; first screen, counters, Menu, dossier |
| Other | Forced colours, 400% zoom (320 × 256), blocked graphics library |

Views marked *staged* had their camera or clock set by script. Everything else was reached by clicks, taps or keys.

## 10. Release risks

| Risk | Likelihood | Effect | Guard |
|---|---|---|---|
| A historian reads the opening before PR 1 lands | Medium | Trust, permanently | PR 1 first |
| The depth fix changes how roads and ponds look on real hardware | Medium | Visual surprise | Matched captures; your look before merge |
| A new build is slower on the iPhone and nobody knows | Low | Stutter in public | Device run before each release |
| A check fails for reasons that are not the build's | High today | Your time | PR 1 raises the wait |
| Two PRs collide in the one generated file | High if merged together | A lost change | Merge one at a time |

**Largest unresolved risk: the unchecked prose.** Of the opening's four texts, the one looked at hardest was wrong. After PR 1 about 440 statements will still be unchecked. They are labelled in dossiers; they are not labelled where most people read them.

## 11. What I do not know

- Whether MA-10 shows on real graphics hardware.
- How a screen reader experiences any of this. The script exists; no session is recorded.
- How an integrated-graphics laptop performs.
- Whether real visitors struggle with what I struggled with. Section 8 finds out.
- Sokolov, Duffy beyond the pages photographed, and any archive not online.

## 12. Status ledger

**The nine roadmap steps.** 1 to 5 are merged ([#111](https://github.com/billybobbyboo/Austerlitz/pull/111), [#112](https://github.com/billybobbyboo/Austerlitz/pull/112), [#113](https://github.com/billybobbyboo/Austerlitz/pull/113) with its device record [#114](https://github.com/billybobbyboo/Austerlitz/pull/114), [#115](https://github.com/billybobbyboo/Austerlitz/pull/115), [#116](https://github.com/billybobbyboo/Austerlitz/pull/116)). 6 to 9 are not started; [ROADMAP.md](ROADMAP.md) says what becomes of each. `CHANGELOG.md` and `CLAUDE.md` still call Steps 4 and 5 drafts; they are merged. Step 5's "143 identical declarations" is confirmed live. **No owner decision is outstanding from Steps 1 to 5.**

| UA | Subject | State | Evidence here | Next |
|---|---|---|---|---|
| 01 | Label plates | Merged, #112 | Holds | None |
| 02 | Follow and seeking | Merged, #113 | Holds: camera kept on pause and seek | None |
| 03 | First frame | Merged, #115 | 0.6875 at 1366 × 768, accepted at the time | None |
| 04 | A, B, C explained | Merged, #115 | Holds | None |
| 05 | Show the key | Merged, #111 | Not re-tested | None |
| 06 | Markers against the rail | Merged, #111 | Coincident events open a chooser, as designed | None |
| 07 | Small windows | **Open** | MA-19 | PR 5 |
| 08 | Paper map furniture | Merged, #116 | Holds; framing reopened, MA-16 | PR 4 |
| 09 | Overview edge and relief | **Open, reframed** | MA-10, MA-12 | PR 2 for the inner rectangle; tint cut; soft edge later |
| 10 | Dossier length | **Open** | MA-17 | PR 3 |
| 11 | Sources sheet | **Open** | MA-05 | PR 3 |
| 12 | Scrollbars | Merged, #111 | Not re-tested | None |
| 13 | Phase labels | Merged, #111 | Holds at the sizes walked | None |
| 14 | Phone counters | **Open** | MA-20 | PR 5 |
| 15 | Watch density | Merged, #112 | Holds in Play | None |
| 16 | Now tab order | **Open** | MA-23 | PR 2 |
| 17 | Coincident markers | Merged, #111 | Holds | None |
| 18 | Stray Tab stop | **Open, now confirmed** | MA-23 | PR 2 |
| 19 | Half speed too fast? | Open lead | The assault phase lasts about nine seconds | Ask in the blind test |
| 20 | Close-up arrows | Open, optional | – | Not planned |
| 21 | Day-track press lost in Play | Open lead | Worked when paused; not tested in Play | PR 3 |
| 22 | Plans labels | **Open** | MA-22 | Unscheduled |

**The last closing pass:** 158 findings, 103 fixed, 19 kept on purpose, 36 carried. I did not re-test the 103. The carried ones that matter here: two of severity 2 (CL-MAP-01, CL-UX-03, the second since addressed by #111); CL-PERF-02, the integrated GPU; CL-TEST-05, close kin of MA-26. The rest are test and record items of severity 3 or 4, safe to leave.

**Which earlier audits I relied on.** The UI audit of November: all 22 findings read, ten re-measured. The two post-Stage 8 audits and the closing pass: read for open items, not repeated. No earlier score influenced this one; I wrote first impressions before opening any of them.

## 13. How this was made

I am one AI coding session. Three read-only assistants of the same model family, started by me, reviewed [history](evidence/reviewers/history.md), [geography](evidence/reviewers/geography.md) and [engineering](evidence/reviewers/engineering.md). They did not use a browser; all browser work was mine, one operator. **No other model, device or person took part.** Their reports use their own numbering (H, G, E).

Where I changed my mind: I expected to recommend the relief tint. Building it changed that, and led to the depth fault behind the "model's edge".

<a id="appendix"></a>
## Appendix. Reproducing the findings

Open the published map and close the welcome first, unless told otherwise. "The visitor" means a newcomer unless named.

| ID | Who is affected, and where | Reproduce | Likely cause | Remedy |
|---|---|---|---|---|
| MA-01 | Every visitor, opening step 3 | Begin; Next, Next | Written before the register was read; filed as "unchecked" since | PR 1, change A |
| MA-02 | The enthusiast, 07:00 to 09:00 | Press the 07:00 marker; read the dispute | The reading was registered but never carried into the four texts | PR 1, change A |
| MA-03 | Every visitor, all morning | Read "on the heights" at 04:00, 09:05 and 11:04 | Whole columns counted by their centre; no losses modelled | Round; show the caveat |
| MA-04 | Every visitor | Compare the Now tab with the same formation's dossier | Tags were added to dossiers only (decision 187) | PR 1, change B |
| MA-05 | The enthusiast | Any formation, Full dossier, How this is sourced | Claims were attached to words, not to positions; the register's links were never exported | PR 3 |
| MA-06 | Every visitor, 07:00 and 08:45 | Hover the act names on the timeline | Act lines carry a class claim, so nobody checked them one by one | PR 1, change A |
| MA-07 | The enthusiast, 08:45 to 09:45 | Follow Kamensky from 08:45 | Track and event dated separately | A later data task |
| MA-08 | Every visitor | Compare a "C" formation's outline with an "A" | "Position confidence" is off at first on the landscape (decision 239) | Test first |
| MA-09 | The visitor who watches to the end | Play from 15:26 | Few sourced evening hours | Research; meanwhile a plain sentence |
| MA-10 | Every visitor, high or oblique views | Overview, then F | Confirmed on software WebGL: a 16-bit depth buffer in the effects path only | PR 2, item 1 |
| MA-11 | Every visitor, 08:45 and noon | Press the "Pratzen" phase; read the caption | Confirmed: ties go to list order | PR 2, item 2 |
| MA-13 | The enthusiast | Command, Allied headquarters, 08:20 | Labels and captions never ask what the reading knows | After Release B |
| MA-14 | Every visitor | Drag the timeline slowly past 12:45 | Confirmed: pixels turned to minutes without rounding | PR 2, item 3 |
| MA-16, MA-32 | The enthusiast on the paper map | Layers, Paper map, then 13:00 | The whole field is framed; places are placed after counters, events and arrows | PR 4 |
| MA-17 | The enthusiast | Any formation, Full dossier, scroll to "Its day" | Sections were added in the order they were built | PR 3 |
| MA-18 | Every visitor, opening | Begin; Next | The card sits at the foot of the free map, where the camera puts the subject | PR 2, item 6 |
| MA-19 | Split-screen, small laptop | 800 × 450, Study | No layout between the phone's and the desktop's | PR 5 |
| MA-20 | Phone | Menu, Landscape with counters, 04:00 | Names are plated beside every counter | PR 5 |
| MA-21 | Every visitor, Study | 08:55; count the labels | All names compete at once | The blind test decides |
| MA-22 | The enthusiast | Plans, Both, 04:00 | Plan labels are added to the hour's own | Unscheduled |
| MA-23 | Every visitor; keyboard users | Now tab at 09:30; Tab past the last place name | Readings were put first in Stage 3; the stray stop's cause is not known | PR 2, items 5 and 7 |
| MA-25 | You, waiting on CI | See [the engineering report](evidence/reviewers/engineering.md) | Inferred: slow software rendering delays one frame past 15 s | PR 1, change D |
| MA-26 | You, trusting `check:data` | Add a second `var CONF_TEXT` before `boot();`, build, run it | Confirmed: only the first declaration is compared | PR 1, change C |

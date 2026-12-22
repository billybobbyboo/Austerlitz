# Geography and simulation review (commit 92e05b8)

Method: my own node probes (`<audit-work>/rev-geo/*.js`), which load the app's data and model functions but none of its test assertions, against public coordinates (OpenStreetMap Nominatim, Wikidata) and public elevation (EU-DEM 25 m, SRTM 30 m, Copernicus GLO-90). One existing browser capture was measured: `<audit-work>/walk/shots/j4a-ov-study-570.png` (Overview, 09:30, 1600 x 900, software WebGL). No browser was launched by me. "Confirmed" means computed or measured; "hypothesis" is said where it is one.

Line numbers: `<repository>/<file>`. "Protected" means held by `check:data`.

## Findings by rank

| ID | Severity | Status | Subject | Protected data? |
|---|---|---|---|---|
| G-01 | High | Confirmed in the capture; other GPUs a hypothesis | The coarse apron covers the outer 31% of the detailed field (16-bit depth) | No |
| G-02 | High | Confirmed | The caption's lead event contradicts the phase; the Pratzen assault never leads | Two routes, one No, one Yes |
| G-03 | Medium | Confirmed | The relief cannot be read at the Overview: 9-15 grey levels between plateau and valley | No |
| G-04 | Medium | Confirmed | A rail press lands on fractional minutes; about 46% of nearest-pixel presses fall before the phase tick | No |
| G-05 | Medium | Confirmed (partly by design) | "Whose eyes?" leaves enemy facts on screen that the reading does not know | No |
| G-06 | Medium | Confirmed | After 15:25 the map has almost no events, and nothing moves from 17:00 to 18:00 | Mostly Yes |
| G-07 | Low-Medium | Confirmed | 36% of formation samples stand over a quarter inside another formation | Yes for positions, No for disclosure |
| G-08 | Low | Confirmed | 78% of all motion is a drift under 1 km/h, facing up to 179 degrees off its course | Yes for legs, No for presentation |
| G-09 | Low | Confirmed | The northern battle's phase has no northern event for 45 minutes | Yes |

### G-01. The nested rectangles: the apron overdraws the field

- **Where.** `app.js:3676` `makeRT` (a depth buffer and no depth texture), `app.js:3695` `FX.rtScene`, camera near 1 and far 1900 at `app.js:667`; `world.js:2443` `buildApron` (y -0.35), `world.js:2478` (cells skipped only inside |x| < 168, |z| < 123, so the hole is +-160 x +-120 units while the field is +-180 x +-155).
- **Mechanism.** three r128 gives such a target a `DEPTH_COMPONENT16` renderbuffer (`WebGLTextures.setupRenderBufferStorage`). One depth step is 0.61 units at a view distance of 200, 2.4 at 400 and 4.3 at 532. The apron lies 0.35 units under the field, so in the band where both exist it ties and wins by draw order.
- **Numbers** (`edge.js`, `depth16.js`). The band is 34,800 of 111,600 square units, 31.2% of the field. The share of it that the apron covers from an Overview-like eye at 400-650 units:

| Factor | Geometry alone | 24-bit depth | 16-bit depth |
|---|---|---|---|
| 1x | 0.0% | 0.0% | 84-96% |
| 4x | 0.7% | 0.7-0.8% | 87-95% |
| 10.33x | 10.4% (up to 2.16 units above the field) | 10.6-11.1% | 84-94% |

- **In the capture.** The hard rectangle measures about 802 x 593 px. At the measured 2.48 px per unit the hole is 794 x 595 px and the field is 893 x 769 px. The visible edge is therefore the apron's hole, not the field's edge. The ragged fragments just outside it are the places where the field wins.
- **Effect.** The crop pattern and land-cover classes disappear in the outer band. The texture contrast steps at the line: luma standard deviation left 10.2 inside against 3.4 outside, top 6.3 against 2.5; means differ by only 0-6 levels. The seam is a pattern edge, not a tone jump.
- **Contrary evidence.** WebGL lets a driver give more than 16 bits. On such a GPU the rectangle would be the field's own 360 x 310 edge. I did not test hardware. Decisive check: press F (effects off, so the default framebuffer) and see whether the rectangle grows from 320 x 240 to 360 x 310; or read `RENDERBUFFER_DEPTH_SIZE`.
- **Remedy, two steps.** (1) End the apron at the field's own rim, sharing its edge heights, so that nothing overlaps; or give `rtScene` a 24-bit `DepthTexture`. The first fixes 10.33x as well. (2) Feather the outer 8% of the field toward the apron's colour in the ground shader (`GROUND_FRAG_MAIN`, `world.js:1149-1237`). `docs/UX_ART_AUDIT.md:66, 250-251` already recommended the feather; it is not built, and alone it would feather a band that is mostly hidden.
- **What it touches.** World geometry and shader only. Re-verify: the ground-class render checks, the frame census, the ground's own depth pass (`app.js:3039`), and the paper map's surround, which borrows the apron's geometry (`app.js:5254`).
- **Acceptance.** With the apron drawn in a flag colour from the Overview, 0 flag pixels inside +-180 x +-155 at 1x, 4x and 10.33x with effects on; luma standard deviation in 35 px strips either side of the rim within 1.5 times of each other.

### G-02. The lead event contradicts the phase

- **Where.** `app.js:4052` `liveEvents` (by weight, then the later start, then `EVENTS` order); `app.js:8122` `paintSituation` takes element 0. `EVENTS` (`analysis.js:249`, 25 entries) has no priority field.
- **Numbers** (`events.js`, `events.json`, all 841 minutes): 300 minutes have a tied lead; 122 have none.
- **`soult`, "Saint-Hilaire and Vandamme climb the slope" (08:45-09:15), never leads at any minute.** Its window equals `davout`'s, which is listed first. `telnitz` never leads either.
- **Contrary evidence.** All live events are drawn on the map, so the assault is visible there. The tie-break was deliberate (Stage 2, for 09:15).
- **Remedy A (no protected data).** Choose the lead in `paintSituation` and `goToEventAt` (`app.js:8499`): among events within 0.05 of the top weight, prefer the one a phase-principal table names, that table being presentation. **Remedy B (a data task).** Add a principal event per phase to `EVENTS` or `PHASES`.
- **Acceptance.** For every phase, an event belonging to its title leads in at least 60% of the minutes in which one is live; `soult` leads from 08:45 to 08:59.

Minutes whose lead is tied or peripheral to the phase title:

| Clock | Phase title | Lead | Tied with | Judgement |
|---|---|---|---|---|
| 08:45-08:59, 09:01-09:14 | Soult storms the heights | Friant reaches the Goldbach | the assault | Peripheral |
| 09:15-09:24 | Soult storms the heights | Kutuzov faces the 4th Column about | 3-way | Relevant |
| 09:25-09:39 | Storm, then "The crisis on the Pratzeberg" from 09:30 | Friant retakes Telnitz | none or 2-way | Peripheral |
| 10:30-11:14 | The northern battle decided | the Kursk regiment, the Pratzeberg, then the Guard attack | partly | Peripheral throughout |
| 11:15 only | The Russian Guard at Stare Vinohrady | Blasowitz | 3-way | Peripheral, one minute |
| 11:40-11:59 | The Russian Guard | Buxhowden does not yet know | 3-way | Peripheral |
| 12:00-12:40 | The Russian Guard | Napoleon moves forward | 4-way | Peripheral |
| 12:30 only | The Russian Guard | Davout resumes the offensive | 5-way | Peripheral, one minute |

**Crowding.** Minutes by number of events above weight 0.3: none 157, one 276, two 161, three 121, four 90, five 36. The maximum of five runs 12:21-12:48 and 12:51-12:58. The worst minute is **12:30**, five at full weight.

### G-03. Why the relief does not read at the Overview

- **It is nearly flat on screen.** The 162 m of field relief is 0.71% of the field's width at 1x, 2.84% at 4x and 7.34% at 10.33x. The Overview looks down at about 83 degrees, so height adds almost no outline.
- **Slopes are gentle.** Median 0.44 degrees and 90th percentile 1.74 in truth; 1.8 and 6.9 as drawn at 4x.
- **Shading is weak** (`shade.js`, an approximation of the app's light, 4x, 8-bit luma):

| Clock | Valley | West slope | Pratzeberg | Interquartile range of relief alone |
|---|---|---|---|---|
| 08:30 | 61 | 64 | 69 | 4.1 |
| 09:15 | 88 | 93 | 97 | 6.1 (best) |
| 12:00 | 110 | 117 | 124 | 2.5 |
| 14:00 | 89 | 97 | 104 | 2.0 |

- **The noise is larger than the signal.** Crop strips multiply the colour by 0.80 to 1.07. The elevation tint's whole range moves it by 14 levels (91 to 105).
- **There is an elevation tint and it is always on**, on landscape and paper alike (`world.js:1223`; values `LAND_COL.glsl.elev`, `world.js:839`). It is not a toggle, and I found no mention of it in the key (a text search, not a rendered check).
- **What visitors are told is accurate.** "Relief drawn 4x vertically (1x is true scale)" (`app.js:2661`); "about 115 m from the Goldbach to the Pratzeberg" (model 113 m, public DEM about 125 m).
- **Remedy.** Widen `LAND_COL.glsl.elev.land` with camera distance: a warmer, lighter plateau and a cooler valley, and reduced crop contrast when far. `css-test.js:237-238` forbids a hillshade or shadow toe on the landscape (decision 70), and colour literals must stay in the tables (decision 79). A distance-weighted hypsometric tint breaks neither.
- **Contrary evidence.** Decision 70 rejected baked shading because it contradicts the moving sun; a hypsometric tint does not, but it does colour the ground by a modelled quantity and should be named in the key.
- **Acceptance.** At the Overview, 4x, at 09:30 and 14:00: plateau minus valley median luma at least 25 levels, crop-strip standard deviation inside each at most a third of that, map text still at AA.

### G-04. The rail does not snap

- **Where.** `app.js:8351`: `return T_MIN+Math.max(0,Math.min(1,(clientX-r.left)/(r.width||1)))*(T_MAX-T_MIN);`, passed straight to `setClock` (`app.js:3600`), which only clamps. `fmtClock` floors; the slider's `aria-valuenow` rounds (`app.js:8557`).
- **Observed.** At 524.99 the readout says 08:44 with phase 2 "Sokolnitz, the castle and the pheasantry", while the slider's value is 525 (08:45). The two disagree for the last half of every minute.
- **Numbers** (`seek.js`). 2.15 minutes per pixel on a 390 px rail, 0.65 on 1300 px. The pixel nearest a phase tick lands before the phase in 36-49% of cases across seven rail widths; 80-98% of pixels give a fractional minute.
- **Contrary evidence.** Phase buttons, event markers and PageDown set exact minutes. Only a rail press or drag, and the arrow keys after one, carry the fraction.
- **Remedy.** Round to the minute in `toClock`; on a press (not a drag) snap to a phase start within 4 px. No protected data.
- **Acceptance.** After any rail press the clock is an integer; the readout equals the slider's value; a press on each of the nine internal phase ticks gives that phase at 390, 900 and 1300 px.

### G-05. "Whose eyes?" leaks

Bound arrows, places, day-tracks, midpoints and plateau strengths are filtered correctly (`readHidden` `app.js:4524`, `overKnown` 5656, `ovReadSync` 3107). Still shown (`eyes.js`):

| Channel | Under the Allied reading | Under the French reading |
|---|---|---|
| Event labels naming only enemy formations that the reading does not know | 129 of 647 minutes: Friant at Raigern 04:00-04:59; Friant, and Saint-Hilaire's climb, 08:38-08:44; Napoleon moves forward 11:53-12:54 | 52 of 647 minutes: Buxhowden 12:03-12:54 |
| "What changed" rows about unknown enemies (`paintChanges`, `app.js:8571`) | 23 of 70, six of seven at 04:00 ("Standing in fog behind Puntowitz, which hid it from the plateau") | 6 of 70 |
| Unbound enemy arrows and lines | 10 ("French line on the Goldbach", "Bessieres and Rapp") | 15 (the four columns' axes at 04:00; "Buxhowden's columns, now cut off") |
| Caption lead, timeline markers, phase text | Unfiltered | Unfiltered |

- **Contrary evidence.** Decision 312 (a) keeps unbound arrows on purpose, and the sources sheet says so (`app.js:9720`). That sentence does not mention event labels, the "What changed" list, the caption or the phase text. So the arrows are by design; the rest is undisclosed.
- **Remedy.** At least extend that sentence and add a short note beside the control. Better: under a reading, mute event labels whose every named formation is unknown, and give their "What changed" rows the existing "Not known to ..." words. Presentation only.
- **Acceptance.** With each reading, every ten minutes, no event label or "What changed" row names only unknown enemy formations unless marked as outside the reading.

### G-06. Evening

- **Events.** After 15:00 only `ice` (15:00) and `end` (16:30, naming no formation) exist. No event is live 15:26-16:16 or 16:56-18:00.
- **Overlays.** Phase 8 has a full set (the defile, both meres, Legrand and Friant, Vandamme, Bagration). Phase 9 has one line, "French positions at nightfall", and no arrow.
- **Motion** (`evening.js`). 0 formation-minutes of movement from 17:01 to 18:00, while 11 formations read "retreating", two "pursuing" and one "withdrawing". Kienmayer, Buxhowden and Dokhturov stand on the Satschan mere from 15:57, 16:01 and 16:21 until 18:00 (100-124 minutes each).
- **The south is crowded.** Ten formations at 15:00 lie within 3.0 x 2.1 km, median nearest neighbour 0.44 km, against drawn frontages of 0.9-1.5 km.
- **Contrary evidence.** Kienmayer's and Dokhturov's last positions are graded C, their acts say "part of the column", and the sources give few evening hours. Inventing movement would be worse than stillness.
- **Remedy.** Presentation: from 17:00 say plainly that positions are held as last plotted. Data (needs evidence): an exit or later anchor for the three on the ice, and any sourced evening event.
- **Acceptance.** No formation shown "retreating" for over 15 minutes at 0 km/h without a visible "last plotted position" note.

### G-07. Formations inside one another

- **Numbers** (`ovl.js`, every 5 minutes, footprints re-derived from the drawn block and its status shape). In 36% of samples a formation has over a quarter of the smaller footprint inside another: 45 pairs, 9 of them opposing.
- **Longest same-side:** Kienmayer and Dokhturov 415 min (worst 86%); Oudinot's grenadiers and the Guard infantry 380; Caffarelli and Suchet 330; Legrand and Friant 310 (95% at 13:40).
- **Opposing:** Saint-Hilaire and Kamensky 85 min (100% at 10:30); Vandamme and Langeron 85 (49%); Friant and Langeron 40 (94% at 10:30); Nansouty and Liechtenstein 35 (98%).
- **Villages.** Legrand's block covers Sokolnitz's core for 675 minutes.
- **Contrary evidence.** The opposing overlaps are recorded close fights and `sim-test.js` holds a register of them; reserves did stand deep; block depth is symbolic. Not an error of position by itself.
- **Remedy.** Do not move anchors. A small drawn offset for same-side pairs would falsify position; prefer outline priority or merged labels, and one disclosed sentence that blocks may overlap.
- **Acceptance.** The sentence is in the sources sheet; at 10:30 both of Saint-Hilaire and Kamensky can be told apart at the Pratzen view.

### G-08. Drift

Formations are in motion for 63% of formation-minutes, and 78% of that motion is under 1 km/h (`creep.js`): the interpolation between distant anchors, not a march. Such blocks face the nearest enemy, up to 179 degrees off their course (Kamensky, with 243 minutes of drift; Bagration 177 degrees, 213 minutes), so some slide backwards. At or above 1 km/h facing equals heading in every minute sampled. The dossier already calls these "Plotted march" (CL-HIS-13), so the record is honest; the picture is not self-explanatory. Remedy: nothing in data; say it once in the key. Severity low.

### G-09. The north

Phase 5, "The northern battle decided" (10:30-11:15), has no northern event. `blasowitz` is the only one for Lannes, Murat and Bagration, and it leads for one minute. The phase text covers Lannes' advance and the cavalry collision; the event list does not. A data task needing sources; do not fill it from the phase text alone.

## Correct, and to be protected

1. **The transform.** Independent fit: scale 31.589 against the app's 31.647 map units per km (-0.18%), rotation 17.388 against 17.423 degrees.

| Place | App against public coordinates |
|---|---|
| Pracky kopec (Pratzeberg) | 9 m |
| Stare vinohrady | 20 m |
| Sokolnitz castle as drawn | 21 m |
| Santon | 33 m |
| Zuran | 55 m |
| Villages as drawn | 3-28 m |

Distances agree within about 1.1% (Zuran to Pracky kopec 6.045 km true, 5.981 in the app). **`GEOREF` is the only scale authority**: no second constant found in seven source files.

2. **Relief honesty.** Against GLO-90 at 897 points: bias +1.5 m, median error 10 m, worst 48 m, correlation 0.84; weakest west of the Goldbach (bias +10 m). `SOURCE_NOTE` says exactly this (`data.js:824`).
3. **Movement.** No teleport at one-minute steps; the fastest formation is at 0.99 of its arm's ceiling. The Litava is crossed only twice, both at Augezd, by Buxhowden and Kienmayer (126 and 178 m from the village). Only the three rout legs marked `ice:true` touch a mere.
4. **Determinism.** 702 snapshots at 234 clocks in forward, backward and shuffled order (position, status, confidence, facing, smoke, both readings, live events, strengths): 0 differences. By reading: the gait and block pose are also reset by a seek; label placement and level-of-detail hysteresis depend on the path by design, and smoke opacity eases.
5. **The tint in place of a baked hillshade**, and the 4x default with its disclosure.

## Protection scope

`tools/visual/data-invariance.js` lists **143 declarations, 143 unique**, as expected: historical datasets 27; geography and relief 53; movement, strength and confidence 35; appearance model 1; derived readings, sight and knowledge 17; data in `app.js` 7 (`SUN_DAY`, `FEATURE_GT`, `TIMING_TEXT`, `CONF_TEXT`, `CONF_INTERP`, `POS_CLAIM`, `SRC_LABEL`); narrative claims 3. The movement and derived groups also hold functions that live in `app.js`, among them `stateAt`, `posNow`, `evWindow`, `evWeight`, **`liveEvents`**, `plateauStrength`, `hasLOS` and `knowledgeOf`; `OVERLAYS` is protected too. So G-02 must be fixed in `paintSituation`, not in `liveEvents`. Not protected: `LAND_COL`, `COVER_COL`, `buildApron`, `apronGeometry`, `paintSituation`, `paintChanges`, `mlCollect` and the rail's code.

## Limits

- G-01's hardware behaviour and G-03's exact luma need a browser. My shading model leaves out haze and the field pattern.
- Footprints in G-07 are re-derived from code, not read from the running scene.
- Evening data (G-06) was judged for internal consistency only; I read no historical source.
- I ran `git status` once in the repository, against the "no git operations" instruction. It printed nothing (clean) and I changed no file, though git may have refreshed its index's cached file times.

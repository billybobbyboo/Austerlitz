# The Goldbach on its true course, and the Kobelnitz pond (January 2027)

Step one of "The streams' true courses": what the readings of `docs/streams-evidence/` (register section S22) show, put on the page. The owner's eight decisions of 1 January 2027 are under the table of that folder's section 12. The side brooks and the Littawa are not touched. Every changed declaration, with what was, what is and why, is in `CHANGELOG.md`.

**Every reading behind this was made by a machine reader; no person has read any of it.** What the maps show is a fact for 1825-26 and for 1764-83. **For 1805 it is an inference**: strong for the banks, weaker for each bend.

## 1. The line

`GOLDBACH_M` is now 137 points from the map's north edge to Menitz: GB-A, GB-B, GB-C and GB-D; the reach of Stage 8J, unchanged; the last two points of GB-E; GB-F and GB-G. Each reach's error and its "low" parts stand in the comment beside the data.

| joint | gap | what was done |
|---|---|---|
| GB-A / GB-B | 16 m | joined, not read |
| GB-B / GB-C | 20 m | joined, not read; the bed beside the mill race just above it is the communes' boundary only (low) |
| GB-C / GB-D | 20 m | joined, not read |
| GB-D / 8J | 7 m | joined, not read |
| GB-E / GB-F | 39 m | joined, not read: the seam of two sheets, no sheet shows where the eastern arm leaves the other |
| GB-F / GB-G | 13 m | joined, not read |

The gap of 39 m counts from the end of GB-E. 8J's own line ends 0.2 km above that, so GB-E's last two points (read, good to 15 m) carry it on; 8J's vertices are as they were.

**Where the visible brook ends.** At the Menitz mere's north shore, at about map [195,438]. The line goes on under the ice, and no water is drawn over it. It shows again for its last 0.2 km, from the south shore along Menitz. On the landscape, where the bank hides the ice's outer edge, the brook is drawn on to where the ice shows.

`BROOKS[3]` is gone. `BROOKS[0]`, `[1]`, `[2]` and the brook of Krzenowitz, now `BROOKS[3]` and still the last, are as they were, loose ends included.

## 2. The pond

One definition, `POND` in `world.js`: the 33 points of the outline of 1825 as read, none left out. Its bed in `height()`, its class in `coverClass()` and in the ground's shader (the raster `covPond`, made from it), `wetAt()`, its ice and shore ice, what stands on them and the small map all read it.

- The outline holds 48.8 ha. On the paper map and the small map it is drawn whole, with the brook over its edge.
- On the landscape the ice shows over 34 ha of it, and 6 ha more lie under the brook as drawn. The ice is level and must lie below the lowest ground on its own edge (`terrain-test.js`), so what the eye sees ends inside the outline: by 46 m at the median, 138 m at most, at the south end. The ground's triangles are 81 m wide.
- The brook's line comes within 4 m of the outline and the brook is drawn 145 m wide. The pond's bed keeps clear of the brook, so the brook lies over the edge of the ice and is seen to run between the pond and the village.
- Today's elevation data support the basin: the floor west of the village lies flat at 204 to 207 m, below the brook beside it (207 to 210). The ice stands at 206.3 m.

`tools/goldbach/pond.js` measures this.

## 3. The relief

**How it was fitted.** `tools/relief-fit.js`, by least squares. WP-04b's eight amplitudes are held. Free: the Santon's amplitude, three landforms in `RELIEF_DEM` and a chain of 35 small round terms along the bed (`GOLDBACH_FLOOR`). New elevation data from the two sets WP-04b used: Copernicus GLO-90 (Open-Meteo) and SRTM 30 m (OpenTopoData), 178 points along the brook and 1,066 on a 150 m grid over the valley, fetched on 2 January 2027 (`dem/`, every answer with its checksum). Neither site refused; a few cut connections were asked again.

Three rules of the model changed with it. The two finer waves of the ground's unevenness die out within 380 m of the brook. Its cut fades out under the Menitz mere. The level held round the Satschan mere yields to the brook, which passes 0.3 km west of it.

| | before | the new line, no new fit | now |
|---|---|---|---|
| the bed's largest rise against its flow, read every 30 m | 9.4 m | 7.8 m | **0.5 m** |
| the same at the line's own corners (the reading behind "5.5 today") | 5.4 m | 7.8 m | 0.5 m |
| the Santon (296 m) | 295.9 m | 291.5 m | 295.7 m |
| the valley against GLO-90, 731 points: root mean square; points off by more than 20 m | 12.2 m; 92 | 10.8 m; 41 | 8.8 m; 30 |
| the audit's 300 m grid over the centre, 897 cells: median, largest | 10.3, 48.5 m | | 9.3, under 50 m |
| ground changed by more than 5 m, more than 10 m | | about 14 km² | 17 km², 7.6 km² |

More ground moves with the fit than without it, because the valley moves with its brook. Every tolerance line of `terrain-test.js` holds; the southern plateau, the four profiles, the knoll and Slapanice are as they were.

**Two places where the bed is not at the data's height, on purpose.** North of map y 80 no fit has ever reached the hills, which the model has 20 to 50 m too low; the ground there is held as it was and the bed falls through it, up to 30 m too low. By Telnitz and Menitz the bed lies 3 to 6 m above the data, because it must come down to the Menitz mere's ice as drawn.

**Consequences** (`consequences/`, `tools/goldbach/consequences.js`). "Whose eyes?": 24 of 1,185 French readings and 11 of 1,975 Allied change. **The Satschan mere** keeps its ice at 177.7 m, but shows less of it: 57 % of the drawn outline, where it was 69 (about 210 ha, was 254). The old line ran into it, and the line's cut both held its ice down and hollowed its bed. Without the line the ice would have risen by 2.9 m, so its level is set (`world.js`, `buildWater`), and the hollow is kept as part of the mere's bed (`SATS_HOLLOW`, `localHeight`), all but its west end by Telnitz, where the church now stands. What no longer shows lay there. The pond read on the map of 1825 is 171 ha. From St Anthony's chapel the bed under that mere's centre is out of sight by 3.3 m (it was in sight by 0.4); the ice over it is in sight, before and now. The Littawa's bed between Augezd and the mere rises by 6.5 m where it rose by 3.5: the old brook's cut reached it there.

## 4. The marsh

| ellipse | was | is | why |
|---|---|---|---|
| lower Goldbach | c [214,383], rx 15, ry 45 | the same | it follows 8J's reach; its middle 43 m from the brook (42) |
| "confluence below Telnitz" | c [227,418], rx 38, ry 26 | c [201,424], rx 10, ry 22 | no map has a confluence there; 680 m from any stream. Moved onto the brook below Telnitz, a narrow meadow on the survey of 1764-83 (S22.8); its width is a design value |
| Kobelnitz bottom; Kobelnitz reach | c [202,273], [202,271] | the same | they now lie on the brook: 61 and 81 m from it (176 and 178) |
| the old line's last reach | c [252,415], rx 34, ry 16 | removed | 566 m from any stream, and wholly inside the Satschan fringe: no point of the ground changes with it |
| the meres' and the Littawa's | | the same | they do not follow the Goldbach. Langeron's bogs between Telnitz and Augezd (S18.3) are the Satschan fringe's |

"Goldbach bottom" follows the true bed from Girzikowitz to below Telnitz. "Dead ground, lower Goldbach" runs on the true bed past Telnitz; 1 of its 188 points is in sight of the Pratzeberg, as before. No reading says how wet any of it was in December 1805.

## 5. The villages

The planner laid out again the five the brook runs through or by, and moved one farmstead at Sokolnitz.

| village | farmsteads | buildings kept in place | on the brook's other bank, was → is |
|---|---|---|---|
| Girzikowitz | 9 → 9 | 4 of 17 | 12 → 0 |
| Puntowitz | 8 → 8 | 8 of 19 | 10 → 0 |
| Kobelnitz | 9 → 9 | 0 of 16 | 8 → 0 |
| Telnitz | 12 → 12 | with its church, churchyard and fences | 21 → 0 |
| Menitz | 7 → 7 | 7 of 14 | 14 → 0 |
| Sokolnitz | 13 → 13 | all but one farmstead, which stood at [218,378] where the line now turns, and the fences there | unchanged: 8J's plan has a few farmsteads across the brook |

- **The other fourteen villages are identical**, building for building, and every church and chapel stands. **Every wood's trees are identical, and every village's but Kobelnitz's**: three of its ten stood where the pond now lies, and no tree is drawn on the ice. (`consequences/plan.json`)
- **A fault found by the self-test on GitHub and mended.** The first build, `4443b804`, had raised the Satschan ice by 2.9 m. Telnitz's church has one free place east of the brook, a strip of dry ground near that mere, and the planner keeps buildings 0.25 drawn units above the ice: the church and its churchyard's wall were gone, and Satschan village was laid out again. The plan had been checked here without the ice, so the check did not see it; it now plans with the ice and lists missing churches. The first mend held the ice at its old level but left the bed: too little ice showed, and the churchyard's wall reached 0.06 units onto a farmstead's plot. The second run of the self-test found both, and the third that the bed then given to the mere was too steep at its shore (two edges of the Littawa's bank under the ground at 10.33x, Kienmayer's horses on the slope); the bed is now as above, and the plots at Telnitz keep off the wall's outer face.
- The planner looks for free ground only, and put 17 buildings of these villages on the wrong bank. It now has a rule (`BANK8G`): no house, church or fence of the five across the brook.
- Telnitz's church is a layout: it moves from 0.27 km north-west of the village's point to 0.32 km south-east of it, its own bank.

## 6. The formations

One moved, Vandamme at phase 2, on the owner's word; the rest stand where they did. Besides the five named, Suchet and the Santon's garrison at 04:00 now count as east of the brook: they stood north of where the old line began.

| position | was | is | still true? |
|---|---|---|---|
| Saint-Hilaire, phase 2, B | 146 m west | 67 m east | the place stays. His text now names the dispute and keeps both sides |
| Vandamme, phase 2, C | [221,182], 238 m west | [228,182], 134 m east | moved 0.22 km east: see below |
| Friant, nightfall, B | 8 m west | 444 m east | text, grade and basis rest on Davout at Telnitz and Sokolnitz at dusk; no brook in them |
| Caffarelli, 04:00, B | 274 m west | 779 m east | "to the right of the road and level with the Santon": unchanged. Newly read: the French relation has his division and Suchet's formed "en avant du ruisseau", in front of the brook (S23.2) |
| Kellermann, 04:00, B | 90 m west | 757 m east | "forward of the infantry on the open ground"; the same relation has Murat's cavalry left of Girzikowitz |
| Nansouty, 04:00, B | 785 m west | 122 m east | the same |
| Bourcier, phases 7 to 9 | 452 m west | 50 m west | "before Telnitz, covered by a brook": truer than it was |

**Saint-Hilaire's two sides.** Across by dawn: Mikhailovsky-Danilevsky (the evening before), the French relation of about 1810 and Ségur. At the attack: Schönhals. Two pages were opened for it (register section S23). The relation has Soult ordered over at four in the morning «sur les ponts qu'il avait établis», on bridges he had set up. No bridge is drawn from it.

**Vandamme at phase 2, looked at again and moved.** Left at [221,182] he would stand 84 m west of the brook as redrawn, with Saint-Hilaire east of it, and **no account read has one of the two divisions across and the other not**. Put to the owner, who answered on 2 January 2027: "go for whatever is most accurate".

- *Across before the attack*: Mikhailovsky-Danilevsky (the evening before, "in front of Girzikowitz, Puntowitz and Kobelnitz"), the French relation (at four in the morning, his three brigades «en avant de Girschikowitz»), Ségur and Du Casse (past the defile of Girzikowitz, the village on his left). *With the attack*: Schönhals. Stutterheim names no crossing.
- *Is*: [228,182], 134 m from the bed, 0.65 km from Girzikowitz, which lies to his left. His text names the dispute, as Saint-Hilaire's does, and its claim goes from "attributed" to "disputed".
- **Still grade C.** The readings give the ground, before Girzikowitz, and not a point; they also disagree on the hour. The point is this map's.
- *The way point [232,173] of his march to phase 3 is gone.* It lay 49 m from the brook's old line and took him over it. From the far bank it would only have sent him back toward the village. The march is 1.91 km instead of 2.40 and, at the same pace, ends at 09:08 instead of 09:14; it still departs at 08:45.

**The marches.** 22 cross the brook, or did. Where the crossing moved, the texts were read again:

| march | was | is | its text |
|---|---|---|---|
| Saint-Hilaire to phase 2 | none | [203,226], in the night | names the dispute |
| Saint-Hilaire to phase 3 | [211,231], at the attack | none | climbs the slope: no crossing named |
| Vandamme to phase 2 | none | [225,185], in the night | names the dispute |
| Vandamme to phase 3 | [233,174], at the attack | none | climbs: no crossing named |
| Rivaud, Drouet to phase 3 | [237,167], [224,193] | [226,163], [224,193] | "crosses the brook by Girzikowitz": now beside the village |
| Caffarelli, Kellermann, Nansouty to phase 5 | one each | none | none names a brook |
| d'Hautpoul, Walther to phase 5 | [242,152], [246,128] | [221,149], [213,126] | the same |
| headquarters, Guard cavalry to phase 6 | one each | one each, by Girzikowitz | the same |
| Guard infantry to phase 6 | once | three times within 0.7 km | the same. The bed winds about the straight route: a result of the drawing, not of a reading |
| the grenadiers to phase 7 | [212,222] | [204,222] | "crosses the brook": holds |
| Friant to nightfall | twice | once, below Sokolnitz | disputed already |
| Kienmayer to phase 8, Dokhturov to phase 9 | once each, below Telnitz | none | over the dam: they stand on its bank already |
| Legrand, Langeron, Przybyszewski | | the same places | 8J's reach |

`banks.json` has every one. The movement audit still finds nothing.

## 7. The roads

None moved, and no bridge is drawn. Where they cross the brook as redrawn, or run under its drawn width:

| road | crosses | runs beside it |
|---|---|---|
| Brünn-Olmütz highway | [210.3,107.8] (new) | 0.17 km |
| Schlapanitz-Girzikowitz track | [225.7,162.1] (new) | 0.14 km |
| Kobelnitz-Sokolnitz track | [210.5,309.2] (was [207.2,289.7] and [209.6,304]) | 1.2 km (1.55) |
| Sokolnitz-Telnitz track | [210.4,395.2] (new) | 0.51 km (0.18) |
| Raigern-Telnitz road | [206.5,410] (new) | 0.24 km |
| Menitz track | [203.5,414.5]; [182.1,462.9], under the mere's ice (new) | 0.52 km |
| Puntowitz-Kobelnitz, Telnitz-Augezd tracks | no longer (were [207.7,268.9], [213.9,407.4]) | no longer |

## 8. The texts

The 24 statements of `docs/streams-evidence/data/disturb.json` were read against the new line. Changed: Saint-Hilaire's at phase 2 and three paragraphs of the sources sheet; Vandamme's at phase 2, which is not among them, with his move. The other twenty stay true: they speak of the brook as a line of defence, of crossings that still take place, or quote an account. Also changed: the key's rows for the streams and the meres, and the comment in `world.js` that left the channel at the castle open.

- No text said that the brook ends at the Satschan mere. "The Goldbach amongst the meres in the south", on the Littawa's card, is true of both ends.
- The claim on Saint-Hilaire's text had Stutterheim's valley "by Puntowitz"; his words are "bey Kobelnitz". Mended with it.
- The lines "French line on the Goldbach" and "Legrand on the stream" run from village to village, as before. They were never the brook's own line.
- **Not changed, found on the way**: the caption at St Anthony's chapel says that the model shows little of the Satschan pond. That is measured on the bed under the ice (40 % of it in sight, 48 before); of the ice that shows, 55 % is in sight, 66 before.

## 9. What step two still has to mend

- The loose ends: BROOKS[0] ends in a field 0.7 km from the brook, BROOKS[1] in Kobelnitz on the east side, 0.2 km short of it, and crowds the village's farmsteads; BROOKS[2] reaches the brook at Sokolnitz but is on no map.
- The Ricka and the brook of Bosenitz, which join the Goldbach at Puntowitz and west of the Santon, are not drawn.
- Each brook brings its own cut, so the relief has to be fitted once more. The term "the hollow east of Girzikowitz" will have the brook of Blasowitz in it.
- The Menitz mere is drawn about 7 m higher than the ground there today. Until the meres are taken up, the brook below Telnitz has to follow it.

## 10. What is here

| file | what it is | made by |
|---|---|---|
| `dem/` | the elevation requests and answers | `tools/goldbach/dem-request.js` |
| `relief/held.json` | the ground held where the fit has no better witness | `tools/goldbach/held.js` |
| `banks.json` | banks, marches and roads, before and after | `tools/goldbach/banks.js` |
| `consequences/` | cover, beds, "Whose eyes?", buildings and trees, heights | `tools/goldbach/consequences.js` |
| `fig/` | before and after, the same cameras | `tools/goldbach/views.js` |

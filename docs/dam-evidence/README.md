# The dam between the Satschan and Menitz meres

A data task of 24 December 2026, on the owner's word ("Go with your recommendations re questions", the first question: should the dam be drawn?).

The I Column's retreat already went "by the dam" in the map's texts, but no dam was drawn, and the plotted march cut across the edges of the meres. The road over the dam is now on both maps, and the two marches the accounts
send over it follow it. **Nothing here was read by a person.**

## What the accounts say

Each is an entry in the registers (`docs/step4-evidence/readings.md`), read on the page image.

| Account | Words relied on | Entry |
|---|---|---|
| Stutterheim, pp. 75-77 | the retreat "could only be made over a very narrow dam between two ponds, where only two men could march abreast" | S7.34 |
| Stutterheim, p. 78 | the French guns fired after the column "even over the dam" | C4.c10 |
| Schönhals, p. 168 | "No other way of retreat was now open than over the narrow dam between the ponds of Mönitz and Satschan"; Carneville's brigade back "over Satschan and the dam" | S7.33 |
| Schönhals, p. 169 | several guns left standing on the dam; part of the rearguard, not yet past the mill, went over the ice | C4.15 |
| Mikhailovsky-Danilevsky, pp. 203-205 | two ways: the bridge on the Littawa between Augezd and the Satschan lake, and the dam between the two lakes to Satschan village; the bridge gave way under the guns | C4.8, S7.35 |

So the dam existed, was narrow, lay between the two meres and led to Satschan. None of them says exactly where it ran.

## Where it is drawn

On the line of the **Second Military Survey (1836-52)**, which shows a road closing the southern side of the "Satczaner Teich", from its western corner, where the brook runs out, to the village. `survey-1836-52.jpg` has the sheet, plain above and with the
traced line below: red the dam, blue the road that comes down to it from the direction of Telnitz.

| Point | WGS84 | On the map |
|---|---|---|
| The dam's western end, at the pond's corner | 49.087583, 16.714510 | [220.3, 458.4] |
| Its middle | 49.087121, 16.722380 | [238.1, 454.5] |
| Its eastern end, in Satschan | 49.087200, 16.729721 | [254.1, 449.2] |

- **Length**: 1.14 km. All 15 traced points, the tiles read (address, size, SHA-256) and the distances below are in `trace.json`; `trace.js` makes them again from the pixel positions through `geo.js`. Nothing was placed by eye on the map.
- **A second check**: every point of the dam lies within 17 m of a road or track of today, mostly the II/416 (OpenStreetMap, read the same day).
- **Why this road is the dam**: it has the Satschan pond on its north and leads to Satschan village. South of it the survey shows no water but an unnamed basin with a shore's outline, cut by drainage lines, whose north-eastern
  arm reaches the dam: read here as the bed of the Menitz pond, drained by then. That reading is an inference.
- **Certainty**: B for 1836-52. **That it ran so in 1805 is an inference (C)**: no earlier map could be read. The map's own note says so.

## What was not reachable

- The First Military Survey (1764-68) and Cassini-style sheets: `oldmaps.geolab.cz`, `mapserver.mapy.cz` and `maps.arcanum.com` did not answer from here.
- The stable cadastre's sketch of Telnitz of 1825 (Moravian Land Archive, MOR265518250): refused (403).
- CENIA's copy of the Second Survey lacks the sheet to the north. North of [217.1, 433] the road to Telnitz is therefore drawn **straight, 0.8 km, without a source for its course**. The last 0.3 km, from the dam to the village's point, is drawn straight too.

## What changed on the map

| Where | Was | Is |
|---|---|---|
| Roads | none between Telnitz and Satschan | "Telnitz-Satschan road over the dam", drawn as a track, on an embankment: it lies on the ice where a mere's drawn outline reaches over it |
| `dok@9` and `kienmayer@8`, their marches | across the edges of the meres | along the road and the dam, its bends to the nearest quarter of a map unit (at most 4.5 m from the traced line) |
| Defiles | "Augezd defile" described as the neck between the meres | two: past Augezd between the village and the mere, and "Satschan dam" |
| The text of the last phase, the collapse theme and the last tour stop | one way out, past Augezd | the two ways the accounts give |
| `vandamme@8` | he "seizes the ground commanding the causeway between the meres" | he takes the height by the chapel and then the village (Stutterheim; Schönhals) |
| Augezd's and the Satschan mere's notes | Augezd "at the head of the road over the Satschan pond embankment"; no word of the dam | the village just above the mere; a note on the dam |

`before-after.jpg` has both maps at 15:30, before (left) and after (right).

The new road re-plans the farm fences of Telnitz and one shed of Satschan (`tools/stage8/woods-bldg-8j.js`: 128 parts to 89, and 8 to 7). Both keep their number of farmsteads (12 and 5) and their churches; the other 18 places and every
wood are as they were.

**Held by**: `geo-test.js` (the road on the traced line within 25 m; both marches over the dam) and the self-test (the road never under the ice, at each relief setting). Negative controls: `tools/post-audit/dam-mutate.js`, 10 of 10.

## Noticed, not changed

- **The meres are drawn as plain ellipses.** On the survey the Satschan pond reaches the dam along its whole length, and the basin read as the Menitz pond's bed lies about 2 km from this map's ellipse. As drawn the dam crosses open ground between the two ellipses and only the tip of the Menitz mere. The survey could give both
  outlines. **Decided on 24 December 2026: they stay as they are.** The sheet north of the Satschan pond is missing from the only copy that could be read, so the survey gives its southern shore and not the rest; the Menitz pond had been drained by then, and what is
  left is the edge of its bed, read as such by inference. New outlines for 1805 would be half drawn from a map of 1836-52 and half guessed, and would look better founded than they are. The map already tells the visitor that the
  outlines are schematic (the key's row for the meres; the note on the dam). A survey of 1764-68 or the cadastre of 1825, if one can be opened, would be the ground for redrawing them.
- **The road from Satschan to Augezd** runs round the pond's south-eastern end on the survey. The "Augezd causeway" of this map crosses the drawn mere.
- **Neudorf**, where the column rallied (Schönhals; Mikhailovsky-Danilevsky), stands on the survey south-east of Satschan. Stutterheim's "Neuhof" was not identified. Neither is drawn.

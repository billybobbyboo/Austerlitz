# Woods that have a source: the reading part of PR 11 (1 January 2027)

The task: read the maps and the books for the seven woods in `WOODS` (world.js) that name no source, for the width of the field strips, and for the trees of the Sokolnitz pheasantry. Nothing on the page, in its sources, in the tests or in any recorded number is changed. The readings are in the register, `docs/step4-evidence/readings.md`, section S21 (26 entries). **The table for the owner is at the end (section 9).**

**Every reader was a machine reader. No person has read any of this.** Each map and each measurement was read twice; the second reader was given only the pictures and did not see the first result. Where the two differ, both stand, here and in the register.

Labels: what a map shows is a fact for that map's own date. **What stood in 1805 is an inference in every line below.** No map read was drawn in 1805.

## 1. In short

- **None of the seven is a wood on any survey read**, with one exception: a tenth of the far-eastern one (W6) lies on the edge of a real great wood.
- The First Military Survey of 1764 to 1783, which October's search did not reach, could be read this time. It covers all seven, also the three over which the survey of 1836 to 1852 has no sheet.
- The copse west of the plateau, in front of the climb, is open ground with a brook on the First Survey and arable with a meadow on the sketch of 1825.
- Behind the Santon the First Survey has planted plots, by their sign vines with trees among them; in 1826 the same ground is ploughland.
- The field strips are narrow everywhere, but not equally: about 8 m at Bosenitz, 11 to 13 at Kowalowitz and Sokolnitz, 15 at Kobelnitz, 18 to 20 at Telnitz.
- The one book on the pheasantry names horse chestnuts and no conifer.

## 2. What was read, and how well it can be placed

The outlines are the woods as the landscape draws them (`scripts/outlines.js` runs `drawnCover` of world.js), not the ellipses declared in the data; `data/outlines.json`. Each was carried to the maps with `GEOREF.toGeo` and `docs/stage8-evidence/8h/geo/krovak.js`.

| map | date | over which woods | the outline is good to | how placed |
|---|---|---|---|---|
| First Military Survey, sheets 78, 90, 91 | 1764-68, corrected 1780-83 | all seven | 250 to 570 m (W1 277, W2 498, W3 256, W4 482, W5 520, W6 441, W7 567) | by the villages and churches round each (`data/first-survey-fit.json`); a second placing by the nearest three differs by 25 to 420 m |
| Second Military Survey | 1836-52 | W4, W5, W6, W7 | some tens of metres | the service's own placing |
| Sketch of the cadastre, Kobelnitz with Puntowitz | 1825 | W2 | 27 m (median) | fitted to today's commune boundary (`data/sketch-fit.json`) |
| Sketch of the cadastre, Bosenitz | 1826 | W3 | 21 m (median) | the same |
| Third Military Survey, an edition with Czech names | printed after 1918 | all seven | some tens of metres | the service's own placing |
| Plan of the battle bound with the *Materialien* | 1806 | all seven | 700 to 1,200 m | by the villages; it is a small compiled drawing |

Each outline was also moved by its whole error in every direction (by the second reader on the First Survey and the plan). On the First Survey no move puts W1, W2, W3, W4, W5 or W7 on a wood.

## 3. The seven woods

`first / second` are the two readers. Pictures: `fig/W<n>_1-first-survey.jpg`, `_2-second-survey.jpg`, `_3-third-survey.jpg`, and `fig/sketches-W2-W3.jpg`.

| wood | drawn | First Survey, 1764-83 | 1825-26 or 1836-52 | after 1918 | plan of 1806 |
|---|---|---|---|---|---|
| **W1** Raigern woods | 1.27 km² | no wood; open, at the south edge the tip of a patch of 69 ha with the vine sign (S21.1) | no map: sheet missing (S21.12) | no wood | no wood |
| **W2** copse west of the plateau | 0.28 km² | no wood; slope 80 / 71 %, two ponds and a brook meadow 20 / 29 % (S21.2) | sketch of 1825: no wood; arable, meadow 17 / 22 % (S21.14) | no wood | no wood |
| **W3** copse behind the Santon | 0.06 km², two pieces | not the wood sign: one piece on plots of vines with trees, the other on slope and houses (S21.3) | sketch of 1826: no wood, arable (S21.15) | no wood; one piece on the village's streets | no wood |
| **W4** east of Krzenowitz | 0.85 km² | no wood; slope, meadow, a road with trees (S21.4) | survey: no wood; arable 65 / 72 %, meadow 29 / 21 % (S21.8) | no wood | no wood |
| **W5** below the Menitz mere | 0.33 km² | no wood; open, 10 to 25 loose trees (S21.5) | survey: no wood; arable 75 / 72 %, one clump of eight trees (S21.9) | no wood | no wood |
| **W6** far east | 1.45 km² | 90 to 99 % open; the edge of a great wood in the south-east, 1 to 10 % (S21.6) | survey: wood 9.3 / 9 %, in the south-east, one body with the great wood beyond; the rest arable (S21.10) | wood 5.7 / 6 %, the same corner | part wood (see section 7) |
| **W7** south-east | 0.73 km² | no wood; open, a meadow bottom (S21.7) | survey: no wood; arable 91 / 87 % and two grey spots, 1 ha together, that neither reader can name (S21.11) | no wood | no wood |

What this cannot show: a wood planted after 1783 and cut before 1825; single trees; a copse under about 1 ha on the two sketches, which were read on their whole-sheet pictures (17 m a pixel). Decisions 259 and 260 removed two other woods on the same kind of evidence.

**How the signs were told apart.** A closed wood on the First Survey is round crowns with shadows on grey ground. The patches by Rebeschowitz and Bosenitz are rows of short stakes, each with a curl, on yellow-green; `fig/first-survey-signs.jpg` shows both side by side. That they are vines is an inference: the sheets have no key. It is the weakest at Bosenitz (the second reader: "medium to high"), where trees or scrub stand among the stakes.

**A lead, not a proposal.** The First Survey has a band of trees and bushes, about 6 ha, on the north slope of the Santon itself, and the edition of after 1918 a small green wood there (3.5 / 3.9 ha). The sketch of 1826 colours no wood there. It is not where W3 is drawn.

## 4. The woods that the accounts name

| account | what it says | do the maps have it? | one of the seven? |
|---|---|---|---|
| **by Bosenitz**, Schönhals (S15.9) | French posts driven "toward the wood and the vineyards" | vines with trees north-west of the village on the First Survey; the great wood about 2 km north on the First Survey and the sketch of 1826. Which one he means stays open | not placed. W3 is the nearest, and what the maps show there is not a wood |
| **at Turas**, the Allied disposition (C6.19 to C6.21, S7.47) | the "Turas wood" | yes: a wood of at least 74 ha east and north-east of Turas on the First Survey, cut by the sheet's edge, and "Wald Stany" on the plan of 1806 (S21.17). The register had left its place open | no: its middle is 3 to 4 km north of W1's |
| **left of Sokolnitz**, Friant (S7.64, S17.13); Davout has that fight at Telnitz (C2.14, C2.15, S7.62) | "the small wood to the left of the village" | the First Survey has no wood there as far as it was captured, only the castle's planted garden north of the village; the plan of 1806 has a small wood to the west. That he means the pheasantry, already drawn, is a guess | no: W2 is 3.6 km away |

The disagreement between Friant and Davout stays as the register has it. No wood is added because a text names one.

## 5. The width of the field strips

Measured on fifteen blocks of the sketches of 1825 and 1826 already in the repository, square to the strips, every strip whose two edges can be seen. The two readers used different methods. One width is good to about 1 m, a block's median to 0.5 to 1 m, and all share a scale error of 2 to 3 %. Pictures with every counted line: `fig/strips-*.jpg`; numbers: `data/strips-compared.json`.

| commune | block | strips | median, m | middle half, m | smallest to largest, m |
|---|---|---|---|---|---|
| Kobelnitz | K1 north of the village | 11 / 10 | 15.2 / 14.9 | 14 to 16 | 7 to 17 |
| | K2 east of it | 5 / 4 | 36.9 / 37.1 | 33 to 45 | 22 to 65 |
| | K3 Za Owczirnau, south-east | 18 / 20 | 14.4 / 13.2 | 11 to 32 | 9 to 42 |
| Telnitz | T1 Draka, east | 18 / 18 | 17.4 / 17.2 | 16 to 20 | 12 to 22 |
| | T2 west of the brook | 8 / 10 | 23.4 / 22.7 | 19 to 25 | 10 to 38 |
| | T3 green strips (gardens or meadow, **not counted below**) | 8 / 9 | 26.4 / 24.9 | 19 to 31 | 12 to 37 |
| Sokolnitz | S1, S2, S3, west of the village | 93 / 100 | 16.9, 11.9, 8.6 / 16.1, 11.5, 8.1 | 11 to 18 | 4 to 34 |
| Bosenitz | B1 to B5 | 126 / 135 | 8.5, 9.8, 5.8, 14.0, 5.2 / 9.0, 9.0, 5.8, 14.2, 4.6 | 6 to 12 | 3 to 31 |
| Kowalowitz | KW1, by the post house | 24 / 26 | 11.2 / 11.1 | 10 to 17 | 9 to 39 |
| **all fields** | fourteen blocks | **303 / 323** | **11.8 / 11.4** | **8 to 17** | **3 to 65** |

| commune | strips | median, m |
|---|---|---|
| Telnitz | 26 / 28 | 18.4 / 19.6 |
| Kobelnitz | 34 / 34 | 15.6 / 15.2 |
| Sokolnitz | 93 / 100 | 13.0 / 12.1 |
| Kowalowitz | 24 / 26 | 11.2 / 11.1 |
| Bosenitz | 126 / 135 | 8.2 / 8.5 |

Of all strips 54 % are under 12 m, 34 % between 12 and 22 m, 12 % over 22 m (both readers, to half a point). Half of the striped ground lies in strips of up to 16 m. The narrowest blocks (B3, B5) are at the limit of the picture, 3 to 4 pixels a strip.

**How far two villages speak for the rest: not far.** By Kobelnitz and Telnitz the strips are a fifth to a half wider than at Sokolnitz and about twice as wide as at Bosenitz. Large fields without strips, by their captions the lord's (Dietrichstein), lie beside them; how much ground they take was not measured. One more block at Sokolnitz ("Padelky") is narrower than any here and cannot be measured at this scale. Pratzen, Puntowitz, Blasowitz, Krzenowitz and Augezd were not measured.

## 6. The trees of the pheasantry

Wolny, 1837 (8G's texts T1.1 and T1.3; S21.20). **He says**: the main avenue of the castle grounds is of horse chestnuts "of great age"; the lord's pheasantry is planted with "many" horse chestnuts; there are groups of trees, walks and the brook. Fruit trees and vines belong to the walled orchard beside it. **He does not say**: which trees the groups were; that there were no conifers; anything about 1805. Trees that were very old in 1837 stood in 1805 (an inference).

The First Survey shows at the same place a walled garden of square beds full of trees or shrubs along a watercourse (S21.19, `fig/first-survey-sokolnitz-garden.jpg`). Its signs do not tell a tree's kind. So "no firs" rests on one book's silence, and on nothing against it.

## 7. The earlier reading, tested, and where the readers differ

| what `GRAPHICS.md` said | result |
|---|---|
| the survey of 1836-52 has fields or meadow at W4, W5, W7 and nearly all of W6 | **holds**; W6's wood is 9 % |
| its sheet is missing over W1, W2, W3 | **holds**; the holder's index marks the sheet O_10_II as not found or not scanned |
| a map after 1918 shows fields there and, for W3, the village | **holds** |
| strips about 20 m at Telnitz | **holds** (18 to 20) |
| Kobelnitz about 15 m in one block, 20 to 66 in the next | **holds** (15; 22 to 65) |
| strips "mostly 15 to 20 m" on the field | **does not hold** beyond those two villages: the median strip of five communes is 12 m wide |
| PR 12's test: "most 12 to 22 m, some blocks wider" | about half of the strips at those two villages (52 / 56 %), a third of all |
| the First Survey of the 1760s cannot be reached | **no longer so** |

The two readers differ on these points:

- **W6 on the plan of 1806.** First: the wood's edge runs near the outline. Second: about 40 % of the outline is wood. Looked at again, the second is right for the picture; the plan's place error is as large as the wood.
- **Shares of meadow and field** differ by up to 15 points (W7 on the First Survey, 65 / 80 % open; less at W2 and W4); no wood hangs on it.
- **W5's loose trees**: about 25 / about 16.
- **W3, 1826**: only the second reports a narrow grey-green strip on the commune's boundary 40 to 70 m from the eastern piece, likelier a road than wood. They put the great wood's edge 2.4 / 1.9 km north of the village.
- **W4 after 1918**: only the second sees small marks on the slope, vines or trees, over some 15 %.
- **Number of strips**: the second counted 20 more, at the blocks' ends; the fields' medians differ by at most 1.2 m.
- The first reader wrote 12 % for W6 on the Second Survey by eye, then traced it (9.3 %) and corrected it before the second reading was opened.

## 8. Sources, what was not reached, and how to run it again

Every address, with the checksum of each picture read, is in `data/sources.json`. The maps were opened on 1 January 2027 in a browser and captured as screen pictures; the services' own files were not kept, and the captures (57 MB) are not committed. The pictures in `fig/` are crops of them with outlines and labels drawn over; no map picture was retouched or generated.

- First Military Survey: geolab.cz, © 1st Military Survey, Section No. 78, 90, 91, Austrian State Archive/Military Archive, Vienna; © Laboratoř geoinformatiky, Univerzita J. E. Purkyně; © Ministerstvo životního prostředí ČR.
- Second and Third Military Survey: CENIA, gis.cenia.cz.
- Sketches of 1825 and 1826: Moravský zemský archiv, fund D9, from the pictures already in the repository.
- Plan of 1806: Wikimedia Commons, PlanSchlachtAusterlitz.jpg, marked CC0.

**Not reached**

- The missing sheet of the Second Survey: its holder does not have it online. That says nothing for or against a wood.
- www.mza.cz refused again (403, one try), so W2 and W3 were read on the whole-sheet pictures.
- gallica.bnf.fr refused (403). It lists a plan of the battle by Calmet-Beauvoisin at 1:11,300, catalogued 1805: **the best lead left**, if a person can open it: `https://gallica.bnf.fr/ark:/12148/btv1b7200118d`.
- No text of the time on the ground by Raigern and Rebeschowitz was found. Wolny's volume was not searched for it: the address could not be opened in this session.
- A strip of sheet 91 along its western frame, west of Sokolnitz, was not captured.

**To run it again**, from this folder, with the captures in a folder CAP and Pillow and numpy installed: `node scripts/outlines.js`; `python3 scripts/overlay.py CAP OUT`; `gap.py`; `green.py CAP`; `node scripts/sketch-sheets.js`; `sketch-fit.py OUT --write`; `sketch-tints.py`; `node scripts/first-survey.js`; `first-survey-overlay.py CAP OUT`; `strips.py OUT --write`; `figures.py`. Only the strips and the sketches can be run without the captures. The second reader's own files are in `second-reading/`, unchanged; it calls the Kowalowitz block "W1", here KW1, to keep it apart from the wood.

## 9. For the owner: the decisions

These are recommendations. Nothing has been done about them; changing `WOODS` is a later pull request.

| wood | what the sources show | how sure that it was no wood in 1805 | recommendation |
|---|---|---|---|
| **W1** Raigern woods | open ground in 1764-83, no wood after 1918 nor on the plan of 1806; the survey of 1836-52 is missing here | medium to high: no map between 1783 and 1918 but the plan | **goes** |
| **W2** copse west of the plateau, before the climb | open slope, ponds and a brook in 1764-83; arable and meadow in 1825 | high | **goes** |
| **W3** copse behind the Santon | vines with trees, and village houses, in 1764-83; ploughland in 1826 | high that it was no wood; medium on what grew there | **goes** |
| **W4** east of Krzenowitz | slope and meadow in 1764-83; arable and meadow in 1836-52 | high | **goes** |
| **W5** below the Menitz mere | open ground with loose trees in 1764-83; arable in 1836-52 | high | **goes** |
| **W6** far east | nine tenths open on both surveys; a real great wood begins at its south-east corner | high | **goes as drawn**. The real wood could be traced from the survey of 1836-52 instead (it "stays with a source" only in that new shape) |
| **W7** south-east | open ground and meadow in 1764-83; arable in 1836-52 | high | **goes** |

None needs to stay marked "presumed". The pheasantry, the eighth, keeps its source.

**Strip width for PR 12: 14 m as the typical strip, blocks from 8 to 24 m, and a rare block of 30 to 40 m (one of the fourteen).** 14 m is the average strip (13.6 / 13.5 m); the median is 12 m, and half the striped ground lies in strips of up to 16 m. If one width must do for all, 14 m. Wider by Telnitz and Kobelnitz (15 to 20), narrower by Bosenitz (8 to 9), if the blocks may follow the villages. PR 12's test "most 12 to 22 m" should be reworded, because the sketches themselves would fail it. Some large fields should have no strips at all. All of this is read for 1825-26; for 1805 it is an inference.

**Firs in the pheasantry: no.** Draw it without them and say why: the one book read, of 1837, names many old horse chestnuts and no conifer. That is an inference from a silence, not a proof.

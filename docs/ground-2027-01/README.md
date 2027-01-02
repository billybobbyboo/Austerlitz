# The real ground, with the streams and the meres on it (January 2027)

A data task on the owner's word of 2 January 2027: "do the elevation". Until now the map's hills were a model: round hills, waves of noise and a fit to twelve heights and to a satellite surface model. Now they are the Czech state's laser survey of the bare ground. Two more answers of the same day belong to it: the Littawa and the side brooks go onto the courses read in #146 in the same pull request ("Yes, all together"), and the two southern meres take their shores from the ground ("Let the ground shape them"). Every changed declaration, with what was, what is and why, is in `CHANGELOG.md`; the readings are register section S24.

**It is today's ground, not the ground of 1805.** No survey of heights of that year was found. The motorway, the railways, the quarries and levelled fields are in it, softened. **Every reading and measurement here was made by a machine; no person has checked any of it.**

Before and after, the same views: `fig/field.jpg`, `pratzen.jpg`, `ponds.jpg`, `north.jpg`, and the paper map `paper.jpg`.

## 1. The source

DMR 5G, the Digital Terrain Model of the Czech Republic of the 5th generation (ČÚZK, the Czech Office for Surveying, Mapping and Cadastre): flown 2009-2013, revised since; mean height error 0.18 m in the open and 0.3 m in woods by the office's own record; free, CC BY 4.0. The licence asks for the office's name and for the changes to be told: the sources sheet does both. Asked for in two pictures of about 10 m a point; `dem/request.json` has the addresses, sizes and checksums. The answers (31.7 MB) are not kept here. Nothing but coordinates was sent.

`tools/ground/make_ground.py` turns them into `ground.js`: one grid of 451 x 389 heights, 50.6 m apart, 0.2 m a step, 183 KB. No other number in it is a height typed by hand but the meres' and the dam's levels below.

## 2. How far off the old hills were

Against the new ground, metres:

| | middle value | nine in ten within | most |
|---|---|---|---|
| the whole field, every 158 m | 23.0 | 84.5 | 175 |
| the battle's ground (map x 150-430, y 40-500) | 11.6 | 29.6 | 60 |
| the centre (x 200-360, y 150-380) | 7.3 | 20.6 | 45 |

The hills in the north rise to 443 m; the model had at most 325. Nobody had fitted them.

**The new ground against the laser's own points**, 600 places drawn at random (`control.json`): off by 0.12 m at the middle, 1.1 m or less at 95 in a hundred, 7.0 m at the most. `terrain-test.js` holds this (at most 0.6 and 4 m), with a control that must fail: the same ground read 63 m further east.

## 3. What this map changed in it, and why

| change | why | how much |
|---|---|---|
| the Zuran's barrow and the Santon keep the laser's height at their tops | a 50 m step cuts small steep hills down | 1.6 and 5.3 m |
| each stream gets a bed that falls downstream | the lines are good to 15-50 m, so they run up and down the banks | 0.6 m at the middle, 9.3 at most |
| above the Satschan mere the Littawa's bed lies no lower than the mere | a river does not lie below the pond it enters; without it the pond ran up the river to Augezd (196 ha) | at most 1.1 m |
| the dam between the meres, to 189.2 m | a dam stood there (Stutterheim; the survey of 1836-52); today the ground is lower | a design value |
| beds under the ice, at most 1.5 m deeper | so that the ice is not drawn into the ground | a design value |
| a bed and a low bank for the Kobelnitz pond, ice at 206.4 m | its outline of 1825 runs over ground from 205.4 to 209.3 m | the level a quarter of the outline lies below |

Together 2.1 of the field's 446 km² change by more than 3 m, 20.5 m at the most, where a brook runs at the foot of a steep bank.

## 4. The streams

`streams.json` (joined from `docs/streams-evidence/`), `seated.json` (moved onto the valley floor).

- **Littawa**: the survey of 1836-52 down to Klein Hostieradek, the cadastre of 1825 from there to the Satschan mere and from the dam to the Menitz mere. The old line, through seven typed points, would rise 46 m against its flow on this ground.
- **Side brooks**: Bosenitz's and the Ricka are new; Pratzen's, Blasowitz's and Krzenowitz's redrawn; the one south of the Pratzeberg, which the maps of 1825-26 do not have (S22.19), is gone.
- **Seated.** Where a line ran more than 3 m above the floor of its valley it is moved onto it: the Goldbach north of map y 125 by at most 44 m, the Littawa 44, the Ricka 76, Pratzen's mouth 13. A reading is good to 15-50 m, so most of this is within its error; the Ricka's 76 m is not, and its upper reach is the weakest.
- **Joined, not read**: 530 m where the Goldbach enters the Menitz mere; 360 m on the Littawa at Klein Hostieradek; 200 m through Pratzen and 260 m through Blasowitz, where the sheets draw no water between the houses; 240 m across the pond at Girzikowitz; 2.2 km under the Satschan mere's ice, where nothing is drawn.
- **For 1805 every course is an inference**, the Littawa's weakest: its beds were altered more than any other's.

## 5. The meres

The period maps contradict each other. The survey of 1764-83 has one great mere south and east of Menitz and none at Satschan. The cadastre of 1825 has a pond of 171 ha at Satschan and fields where the other had been. The accounts of 1805 name two, with a dam between them. So neither map is drawn as it stands; both hollows are real and hold water:

- **Satschan, 188.5 m**: covers 169 ha, where the cadastre has 171.
- **Menitz, 186.0 m**: the highest its hollow holds (at 186.5 m it runs out over the plain); 550 ha, three islands. It may be too high, and so too large. Its middle moves 1.6 km south-east: the old oval stood partly on a hill.

The ice shows over at least 87% of each mere (the old ovals: Satschan 69%). The key and both places' cards say that the shores are not recorded for 1805.

**It agrees with the accounts where they can be tested.** From St Anthony's chapel, where the French guns stood, 99% of the Satschan ice is in sight and 74% of the Menitz mere's. On the old ground the middle of the Satschan mere's bed was hidden from there.

## 6. What follows

- **Sight lines** (`tools/ground/sights.js`). The Pratzeberg sees 41% of the field (47% on the old ground), the brook by Puntowitz 3.5%. The "dead ground" moved: on the real ground the reach from the Sokolnitz castle to Telnitz is mostly in sight of the Pratzeberg, and the one between Girzikowitz and Puntowitz, where Soult's two divisions formed, is out of it for about a kilometre. The Zuran sees 58% of the French front and half the Olmütz road; the texts said "straight down the French front" and "most of" the road.
- **"Whose eyes?"** (`consequences/eyes.json`): 197 of 1,185 French readings and 126 of 1,975 Allied change. The largest: **Bagration is no longer in Napoleon's sight from the Zuran in the morning**. Checked on the laser's 10 m points from the barrow's top: the line to his recorded place passes 4 m under the ground between, and ground 150 m from it is in sight. So it is a near thing, and the map, which asks for one point, says "unknown".
- **Villages** (`consequences/plan.json`, `tools/ground/villages.js`). Those the redrawn brooks run through are laid out again. Satschan now holds all seven of its farmsteads (five until now), and Menitz, laid out again, all seven of its own once the undocumented wood below its mere is gone (#154): no village is short of a farmstead. Pratzen's church lost its place to the brook; it has ground of its own by its site, 140 m from it (170 until now).
- **Places moved**: the Allied headquarters and Kamensky's brigade at nightfall by 0.6 and 0.4 km, and two points of Langeron's last march, so that none of them crosses back over the Littawa on its new course; the two places were C and stay C. The arrows "Over the Satschan mere" and "Across the Menitz mere" cross the real ice.
- **Kienmayer's and Dokhturov's marches by the dam** now cross 0.2 km of ice instead of 2.1 and 1.9.
- **Speed**: a height costs a twenty-fifth of what it did; the ground's own tables are made in about a third of the time.

## 7. Limits the real ground broke

Measured first, then asked; moved on the owner's word of 2 January 2027 ("Yes to all four limits"). In each case the new ground agrees with the laser within about a metre at the place, and it was the old reference that was off:

| check | was | is | the map reads | cause |
|---|---|---|---|---|
| the Zuran's height (`geo-test.js`, `terrain-test.js`, `tools/relief-dem.js`) | 290 m ± 6 | 286.7 m ± 6 | 282.9 | 290 was the middle of two sources, 286 m (official) and 293; the laser has 286.7 on the barrow's top, 58 m from this map's point, and 281.8 at the point |
| Sokolnitz's height (`tools/relief-dem.js`) | 207 m ± 5 | 201 m ± 5 | 201.4 | 207 is the municipality's figure; the laser has 201.0 at the point and 197 to 205 within 120 m |
| the profile Pratzeberg to Augezd against the satellite model (`tools/relief-dem.js`) | 20 m | 21 m, this profile alone | 20.6 | at the one point the satellite model has 229 m, the laser 208.1, this map 208.4 |
| the infantry's mean march rate in an acknowledged warning (`redteam.js`) | 1.65 | 1.64 | 1.64 | two marches at nightfall are shorter |

Six more, which GitHub's self-test found, moved on the owner's word of the same day ("yes to all six", asked with was, is, cause and a recommendation for each). The numbers are GitHub's (Chromium 141) on `c6d942f`, the same in three runs but where said:

| what | was | is | cause |
|---|---|---|---|
| the trees and bushes (`WOODS8E`) | wood 357, village 177, conifers 229, stream 195, garden 12 | 354, 175, 227, 214, 6 | none stands on the meres' real ice; the bank scrub follows the redrawn brooks; the redrawn Littawa leaves the château's garden less room (the château is drawn about 630 m from its place, 380 before). With #154's seven woods gone: wood 46, conifers 0, edge 16, the others as here |
| the figures' feet on slopes (`H_CASES`, `H_OPEN`) | e.g. 50 of 23,744 poses past the allowance at 4× | 185 (0.8%), at most about 2.5 px | steeper, more uneven land. 23 groups and 5 bounds; the Santon's garrison, which never marches, is no longer posed |
| the labels while the view moves (`MOTION`) | 256 jumps, 12 flickers | 270, 15 | the cameras ride the real hills: **about 5% more jumps, a small step backwards**. 269 in two runs, 270 in one. 13 of the runs' visibility lines (and 3 twins) recorded again |
| the counters on a phone held sideways, 09:00 (`COVER_AT`) | 25% of the map | 25.36%, that view alone | the same 14 counters stand slightly otherwise (25.35%) |
| the arrows' edges | every point in sight judged | not where the arrow's own near edge stands in front of its middle | on rolling ground it can: 2 of 93 points failed for it. 17 of the 93 are now not judged, 76 are |
| the heights on two cards (`geo.js`) | Zuran "surveyed 290 m", Sokolnitz "207 m" | 286.7 m and 201 m, the survey named, the older figures kept beside | register S24.2 |

The controls, each on a copy of the page: with the arrows' casing under the whole fill the arrows' check fails (21 of 22 points at 1×, 50 of 54 at 4×); with the slope left out of the feet the feet's check fails in 61 ways, and with the simple kit given the rich kit's soles in 9. On the page as it is both pass.

## 8. Run it again

```
python3 -I tools/ground/streams.py
python3 tools/ground/seat.py <folder with the two GeoTIFFs>
python3 tools/ground/to-world.py
python3 tools/ground/make_ground.py <the same folder>
npm run build
```

Any change of a stream's line in `world.js` needs `make_ground.py` again, or its bed is not where its water is.

## 9. Uncertain

- **Historical**: everything above for 1805: the heights, every course, both meres' sizes and levels, whether the dam was where it is drawn.
- **Implementation choices**: the step of 50 m; the beds' depth and width; the dam's height; the beds under the ice; the churchyard's ground at Pratzen; the land cover's rule, now the height above the nearest stream (meadow falls from 7.9% of the map's frame to 3.5, open field rises from 79.0 to 84.1).

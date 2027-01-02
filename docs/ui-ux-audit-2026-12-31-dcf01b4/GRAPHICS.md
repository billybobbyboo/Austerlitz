# The picture itself

You asked whether the graphics themselves can be better: ground, woods, houses, streams and roads, air, light and shadow, figures, movement, distance. They can, by a wide margin, and without a new engine, a new asset or a generated image.

The first version of this audit advised leaving fog, light and figures alone. I had judged them by whether they tell the story, not by how good they are, and I had not tested the second. This document corrects that.

**The short answer.** The page does not lack technology. It is fed the wrong things. Its fields are strips 329 m wide, where the survey sketches of 1825 show strips mostly 15 to 20 m wide, some up to 66 m. A lamp opposite the sun cancels the hill's own shading. The streams are the brightest lines on the land. Trees are built of loose shards. Nine churches have no roof.
Seven of the eight woods name no source, and one of them stands in front of the decisive climb.

**Words.** A *unit* is 63 m of ground; "at 105 units" means that the eye is that far from what it looks at. *Triangles* and *draw calls* are how much the graphics card has to draw; their limits are the project's own. The *lamp* is a second, weaker light that the page sets opposite the sun so that dark coats do not turn black. "Seen in the code" is what I looked up; "read" is kept for historical sources.

![Today and the study at 08:55, 10:00 and 12:30](evidence/19-graphics-three-hours.jpg)

*Left, today's page. Right, the study: six scripts laid over the same page, with the same data, camera, men and hours. Interface hidden. The study is also a quarter to a half brighter; some of what you like may be only that.*

![Close, at 10:00](evidence/20-graphics-close.jpg)

*The same place close up. Above, the church at Pratzen has windows painted on its flat top; below, a roof.*

The study is evidence, not product code ([the scripts](evidence/prototypes/graphics)). Nothing of it is in the product.

## What it costs

| measured here | today | the study | the study, without the seven unsupported woods |
|---|---|---|---|
| triangles in a frame, 08:55 at 150 units (limit 2.8 million) | 2,075,731 | 2,198,083 (+5.9%) | 1,986,981 (−4.3%) |
| draw calls in the same frame (limit 900) | 720 | 777 | 773 |
| most draw calls in the six views, 15:00 | 775 | 822 | 818 |
| time to draw a frame in software, 10:00 at 105 units | 3.25 s | 3.59 s, without the longer shadows and the smoke | not measured |
| pixels that change when the eye moves half a pixel, a measure of flicker | 2.16% | 2.75% | 2.65% |
| solid black in the six views (limit 0.05%) | none | up to 0.02%, at 16:30 | none |

All from E-56 to E-58. Two things this table does not show. The heaviest frame that GitHub counted on this build has 850 draw calls (the Overview with both plans drawn). The study's 30 to 57 more would make that 880 to 907, so as it stands it could break the limit of 900. The product has to add fewer calls than the study does, and that limit binds before any percentage. And software time says nothing about a graphics card: **the cost on your desktop, your iPhone or a laptop without a graphics card is not known.** It is measured before the first
costly change ([PR 17](#pr-17), step 1). The flicker rises with the brighter light alone: the new trees, streams and fields each leave it the same or lower, and counted against the picture's own brightness the study, without its longer shadows and smoke, flickers a little less than today (2.62% against 2.78%).

## Your nine points

| you asked for | what is wrong today | what was tested | where |
|---|---|---|---|
| ground materials and variation | strips twenty times too wide; olive and maroon from two unrelated photographs | strip fields 17 m wide, one family of soil colours | [PR 12](#pr-12) |
| vegetation and woodland | crowns of loose shards; lone trees in a ring; woods with no source | bare trees made of twigs, orchards behind the farms, bushes on the banks | [PR 15](#pr-15), after [PR 11](#pr-11) |
| architecture | nine naves without a roof; roof courses running the wrong way; gables of straw | roofs, plastered gables, yards and garden strips | [PR 10](#pr-10), [PR 13](#pr-13) |
| streams, roads, banks | flat pale bars with square ends, as wide as a track; outside Sokolnitz not where the streams ran | dark water inside a frayed margin, thinning out at its ends; roads with worn edges. **Their courses are not mended** | [PR 13](#pr-13) |
| atmosphere and fog | the fog is one flat grey plate; the haze is one colour in every direction | fog that deepens over the valley and brightens toward the sun; haze warm toward the sun, cooler away | [PR 14](#pr-14) |
| light, shadow, depth | the hill's shading cancelled; shadows a quarter of their true length; after sunset the light swings round and the ground gets *brighter* | the lamp kept off the ground and the ice; longer shadows; an evening that only darkens; an overcast one to compare | [PR 10](#pr-10), [PR 12](#pr-12), [PR 14](#pr-14) |
| figures and equipment | marching battalions drawn as three solid bars; standards spread flat like boards; bayonets floating beside their muskets | the same men in files, hanging cloths, bayonets on their muzzles. **One question on equipment stays:** [the Russians' packs](#packs) | [PR 16](#pr-16), [PR 10](#pr-10) |
| movement and battlefield atmosphere | broken troops stand in a neat grid; three pale smoke balls a formation, the same colour at noon and at dusk; dust that no account mentions | ranks that loosen; low smoke in the light of the hour; no dust | [PR 16](#pr-16) |
| distance and the horizon | the country ends in a plain brown belt with a hard edge | the fields run on into the haze. **The line at the horizon is not solved** | [PR 12](#pr-12) |

## What is wrong, and what mends it

The numbers go on from [AUDIT.md](AUDIT.md). "Measured" means run on the page here. Three older findings belong to this track too: the streams (F-23), the sunless sun (F-24) and the flat hill (F-25).

### Faults

These are plain errors. None is a matter of taste.

#### F-38. Nine churches have no roof
**See it.** Any spired village from above, Pratzen at 10:00: the nave is a pale box with two windows and a door painted on its flat top. **Evidence.** E-56; the second picture above. Eight spired churches and the chapel at Holubitz. The sources sheet says the churches are drawn tiled. **Cause.** `layBuildings` (`world.js`) draws walls, plinths and a spire, nothing else.
**Remedy.** One roof a nave in the tile mesh that already exists. **Trade-off.** What covered each church in 1805 is not read. Later texts have shingles at Schlapanitz (1856) and Bosenitz (1830 to 1848), and tiles at Satschan only in 1853. Tile stays this map's convention, as the sources sheet already says; those three readings join that line. Decision 248 refused to *replace* the churches; this finishes them, and leaves tower and spire alone. **Passes when** each of the nine has a ridge above its walls and below its tower's top, and no window lies on an upward face. [PR 10](#pr-10).

#### F-39. Roof tiles run downhill like corrugated iron, and gables are thatched
**See it.** Any farm within 60 units: bands run from eave to ridge, and the triangle under the roof is straw. **Evidence.** Seen in the code; visible in both pictures. **Cause.** The prism's default texture directions, and one material for roof and gable. **Remedy.** Two sloping faces with their courses along the ridge, and a plastered gable. **Trade-off.** One more draw call; that gables were plastered
is not read, a design value. **Passes when** the courses follow the ridge and no gable has the roof's colour. [PR 10](#pr-10).

#### F-40. The bayonets float beside the muskets
**See it.** Any infantry within 60 units: loose grey slivers. **Evidence.** E-65: the bayonet starts 0.25 of a unit from the muzzle, 15% of a man's height. **Cause.** Two parts placed by hand in `kitFootFixed` and `kitFootFixedR`. **Remedy.** Put it on the muzzle and shorten it so that its tip stays at the same height, because the French staffs are measured from that tip (decision 106).
**Trade-off.** None. **Passes when** the gap is under 0.01 in every foot class and the tip's height has not moved. [PR 10](#pr-10).

#### F-41. After sunset the sun swings round to the north, and the ground gets brighter
**See it.** Drag the clock from 16:10 to 16:45 and watch the shadows. **Evidence.** E-60, measured: the light comes from 235° at 16:10, 290° at 16:30 and 352° at 16:45 (true bearings), still strong, and level ground is 29% brighter at 16:30 than at 16:10. **Cause.** `lightAt` turns the sun into the night light while it is still on. **Remedy.** Let it fade at its own bearing. The sky's share carries the ground while the sun goes, then falls as fast as the weak night light rises, so that
the sum only goes down. **Trade-off.** It was built under decision 71, which asked for a night light before dawn; this changes the evening half of it. The evening gets darker than today: at 16:30 half the picture is under 46 of 255, against 54. **Passes when** level ground, exposure included, never gains from one minute to the next between 16:05 and 18:00, and the
light never turns while it is above 0.05. Today's `lightAt` must fail both; the study's passes the first at every one of 115 minutes. [PR 10](#pr-10).

#### F-42. Shadows stop at the edge of a road
**See it.** A wood or a house beside a road in the morning: its shadow falls on the field and not on the road. Riders on the ice cast nothing on it. **Evidence.** Seen in the code and checked on the page: only ground, buildings and scrub receive shadows. **Cause.** `receiveShadow` was never set on roads, streams or ice. **Remedy.** Set it. **Trade-off.** Nothing on a phone, which
draws no shadows. The ice's brightness checks must be run again. **Passes when** a shadow crosses a road's edge without a break. [PR 10](#pr-10).

#### F-43. Seven woods have no source, and one hides the climb
**See it.** 08:55 to 10:30: the dark copse in front of Saint-Hilaire's slope. ![With every wood, and with only the one that has a source](evidence/21-graphics-woods.jpg) **Evidence.** Seen in the code: only the pheasantry at Sokolnitz names a source; for the other seven neither the code nor the documents name one. I laid them over the survey of 1836 to 1852 and looked: it has open fields or meadow at four
(by Krzenowitz, below the Menitz mere, in the south-east, and nearly all of the one in the far east). Its sheet is missing for the other three (by Raigern, west of the plateau, behind the Santon), where a map printed after 1918 shows fields and, for the last, the village itself. **Cause.** They are older than the project's rule on sources. The same test already removed two others (decisions 259 and 260).
**Remedy.** A data task: register the readings, have them read a second time, then drop the woods that the evidence contradicts. **Trade-off.** Less scenery, and they go from the paper map and the dossiers' day maps as well. The accounts name three woods whose places are not read: by Bosenitz (Schönhals; the copse behind the Santon is drawn at Bosenitz, and whether it is the same wood is open), at Turas, and a small one left of Sokolnitz (Friant; Davout puts that fight at Telnitz). Say so in the sources sheet rather than draw them by guess. **Passes when** every wood drawn names its reading. [PR 11](#pr-11).

#### F-44. The pheasantry is drawn a third fir, and its source names chestnuts
**See it.** The wood by Sokolnitz castle. **Evidence.** E-63, measured: 15 of its 46 trees are conifers, 33%; its data say 12%; its one reading (Wolny, 1837) names old horse chestnuts and no conifer. **Cause.** `woodsPlan` uses at least 28% whatever the data say. **Remedy.** Draw the share as declared. Then, if you agree, set it to none: for 1805 that is an inference from a book of 1837 which names "many" horse chestnuts and no conifer, and the record should say so. **Trade-off.** A recorded count of trees moves, on your word; decision 247 (a) kept the shares "pending evidence".
**Passes when** the share drawn is the share declared. [PR 11](#pr-11).

### Weaknesses

These are choices that can be made better. Most were tried on the page. Not tried: the phone's sharp still frame (F-57), painted cloths that reach further out than plain ones (F-55), and smoke as one shared mesh (F-56). Tried without success: the horizon (F-46).

#### F-45. The fields are twenty times too wide, and coloured by accident
**See it.** Overview, any hour: broad swirling bands in olive and maroon. **Evidence.** E-67, seen in the code: a strip is 5.2 units, 329 m. I looked at the two survey sketches of 1825 that the repository already holds, [Kobelnitz](../stage8-evidence/8g/cadastre/kobylnice_A04C_L4_village-north.jpg) and [Telnitz](../stage8-evidence/8g/cadastre/telnice_A02D-A03D_L4_village-rotated37.jpg): strip after strip with its
owner's name. At Telnitz they are about 20 m wide. At Kobelnitz one block is about 15 m, and the next, east of the village, 20 to 66 m. **Cause.** The strips turn round the map's middle, so they shear toward its edges; stubble borrows its hue from a photograph of grass and plough from one of leaf litter. **Remedy.** Narrow strips in blocks of their own direction, and one family of soil colours with small differences. **Trade-off.** The kind of field is read for 1825 and only inferred for 1805; *where*
each strip lay is invented, and its width is read beside two villages and applied to the rest; the key must say both. Decision 247 (a) keeps the crop strips and was built with no new colour, so this needs your word. It is the dearest part for a graphics card. **Passes when** the strips' width follows the register's entry for the two villages (most 12 to 22 m, some blocks wider), the four crops' hues lie at most half as far apart as today, half a pixel's move changes no more pixels than today, and every label on the map still has its contrast. [PR 12](#pr-12).

#### F-25, again. The hill is flat because a lamp flattens it
**See it.** The plateau at noon, from anywhere. **Evidence.** E-62, measured on the ground within 4.4 km of the Pratzeberg: the light varies by 7.2% at 09:00 and 3.2% at noon. Without the lamp's effect on the slopes, 11.7% and 5.5%. **Cause.** The fill light stands opposite the sun to keep dark figures off black, and brightens exactly the slopes the sun leaves dark.
**Remedy.** The ground takes that light as if it were level; men, houses and trees keep it as it is. With it, ground higher than the country round it drawn a little paler. **Trade-off.** December's height tint was built and cut because the north came out as bright as the plateau. That one measured height above the sea. This one measures height above the surroundings; still, it is an idea you
cut, so it needs your word. My first audit proposed a low sun for the Overview: wrong, because it would be a second light that contradicts the hour (decisions 68 to 70). **Passes when** the light on the slopes varies at least 1.5 times as much as today at 09:00, 12:00 and 15:00, and the plateau is brighter than both its surroundings and the northern strip.
[PR 12](#pr-12).

#### F-46. The country ends in a brown belt and a line
**See it.** Look north-east at 30 degrees: the pattern stops, a plain belt follows, then a line against the sky. **Evidence.** E-68: at 10:30 from a low eye brightness still falls by 11 to 15 of 255 across six pixels at the far edge. **Cause.** The land beyond the modelled field is one flat colour, and the haze has not closed where it ends. **Remedy.** Carry the same field pattern on, and let the last of it sink
into the haze. **Trade-off.** No hill, village or wood may appear there (decision 80). **The study did this only in part:** its fields run on and the hard edge itself is gone, but the haze still closes too fast just below it, and the largest step there measures 11 to 16, no better than today. **Passes when** nobody shown the picture without labels can trace the field's rectangle, and the step at the far edge is at most 4. [PR 12](#pr-12).

#### F-23, again. The streams are the brightest lines on the land
**See it.** 10:00 at 105 units. **Evidence.** E-59, measured at 133 points of water: brightness 89, the field beside it 56, the tracks 109. In the study: water 70, field 75, tracks 124, so a stream and a track stand 2.3 to 1 apart instead of 1.3. That is at 10:00 only: at 15:00 and 16:30 the study's streams are still paler than the land beside them. **Cause.** Two flat ribbons, one grammar for streams and roads; the water has no texture and the field has. Under each stream the ground is also painted as
water, about 250 m wide. **Remedy.** Keep the lines, the ribbons and their widths. Draw the water inside its ribbon, narrower, uneven, thinning out where it ends in a field; a dull straw margin; roads with a worn edge; the painted band as damp meadow. **Trade-off.** This makes the water look like water; **it does not put it in the right place.** Outside Sokolnitz the lines are nearly straight, up to 1.8 km from any stream of today, and two brooks are not drawn at all (CL-GEO-03 and 04, open since October). Only retracing mends that: a data task of several days, on your word, and best done before PR 13. Prettier streams also look more certain than they are: the key's line must stay and gain
"their windings are drawn, not recorded, and whether they ran open or frozen that day is not known". Decision 253 (b) chose the drawn width; the water would fill about six tenths of it. In the study water and field are equally bright (1.08 to 1), and only the hue and the margin carry the stream. **Passes when**, at 10:00, 12:30, 15:00 and 16:30, water is darker than its own margin by at least 1.3 to 1 and differs from a track by at least 1.8 to 1, and someone told only "find the stream" finds the Goldbach from the
Overview. [PR 13](#pr-13).

#### F-47. The villages stand on nothing
**See it.** Any village from above: pale boxes on a brown disc. **Evidence.** Seen in the code: each farm's plot is planned and kept, and never drawn. The sketches of 1825 and 1826 show a yard behind every house and a garden with trees behind the yard. **Cause.** One ground colour for a whole village. **Remedy.** Trodden yards, garden strips and a soft dark seat round each building,
in one mesh laid on the ground. **Trade-off.** Read for four villages, a design value for the rest, as the houses already are. Gardens reach past the village's footprint (decision 248). On a phone, which draws no shadows, it is the only thing that sets a house on its ground. **Passes when** no garden lies on a road, a stream, ice, a wood or another plot, and people shown a village from above say "street" and "gardens"
unprompted. [PR 13](#pr-13).

#### F-48. The fog is a sheet of grey paper
**See it.** 08:00 to 08:55. **Evidence.** Seen in the code: the fog has one colour at every depth and reaches its cap a few metres under its top. **Cause.** One colour in the fog's formula. **Remedy.** Keep its top, its hours and its density, which decide what each headquarters could see, and change its tone only: paler where it is thin, deeper over the valley, brighter toward the low sun. The haze beyond, warm toward the
sun and cooler away. **Trade-off.** In the study the fog's gain is modest from above, and clear only at a low angle. **Passes when** ground 3 m and 30 m under the fog's top differs by at least 15 of 255 (today under 3, computed), and the fog's own self-tests pass unchanged. [PR 14](#pr-14).

#### F-49. December's long shadows are a quarter as long as they were
**See it.** A mounted officer at noon. **Evidence.** E-66, computed from the page's own sun: at noon a man's shadow is 0.7 of his height; the sun of that day gives 2.9. **Cause.** The light is steepened to suit the fourfold relief (decision 68, which accepted this knowingly). **Remedy.** In the shadow pass alone, stretch men, trees and poles to at most 2.6 times their height, and never longer than the true sun's.
**Trade-off.** The season reads at once and the battalions stand on the ground; but shadows then follow another rule than the hills', and decision 68 would have to be read more widely. Your word. **Passes when** a man's noon shadow is 2.4 to 2.8 of his height on level ground, and nothing pops at the edge of the picture. [PR 14](#pr-14).

#### F-50. The evening is a clear gold sunset while its own line says wet snow
**See it.** 15:30 to 16:15, over the ponds. **Evidence.** Seen in the code: the line for 16:00 says "Night begins to fall, with wet snow (Langeron)", entered on 30 December; the light was left unchanged then, and the sources sheet still says that the weather "is drawn as the phases' texts give it". **Cause.** The light is older than the line. **Remedy.** Correct the sentence in any case. If you agree, let a cloud gather from about 15:30 and close by sunset, 16:15: no disc, no gold, soft shadows; no flakes and no snow on the ground. Last row of the picture below. Level ground under cloud may never be brighter than in the clear evening at the same minute (in the study it is a little darker, half the picture under 50 of 255 at 16:10 against 56). **Trade-off.** It is a choice between accounts. Cloud at sunset is Lejeune's; wet snow from about three is
Langeron's alone. Against an earlier cloud, Barrès has fine weather all day and rain only at nightfall; Zhirkevich has snow after dark, Ségur freezing rain; a relation printed in 1831 has the last rays on the ice. **Passes when** the sheet names each account with what it says and calls the drawn sky modelled. [PR 14](#pr-14).

![The weak scenes: today, the study, and the evening under cloud](evidence/22-graphics-weak-scenes.jpg)

#### F-51. The ice burns white at the most disputed moment
**See it.** 15:00, looking north-north-east over the Satschan pond; first row of the picture above. **Evidence.** E-56 and E-69: part of the pond is pure white, the brightest thing in the picture. I first took it for the sun's reflection. It is not: the sun stands behind the eye there. With the sun switched off 902 of 924 white pixels stay; with the lamp switched off none does. **Cause.** The lamp opposite the
sun mirrors itself in the smooth ice. **Remedy.** The ice ignores the lamp's mirror image and keeps the sun's and the sky's. In the study no pure white is left. **Trade-off.** It touches decision 264 (a), which kept the ice "as built". That test looked at the glare from low views and blamed the sky's reflection and the ice's gloss; it never tried the lamp, so it could not explain this white patch. **Passes when** no part of the ice is pure white at 15:00 from eight directions, and the sun's own sheen is still there when one looks toward it. [PR 14](#pr-14).

#### F-52. Trees made of shards
**See it.** Any wood from 105 to 230 units. **Evidence.** The second picture; E-58. **Cause.** A crown is a hollow ball with most of its facets removed, each lit on its own. **Remedy.** Trunk, limbs and long thin twigs, lit as one body, fewer and wider as the eye draws away: the same number of triangles a tree, no transparency. Small fruit trees in rows behind the farms in place of the ring of lone trees.
Bushes on the banks instead of out in the meadow. Brown leaf litter under a wood, not dark green. **Trade-off.** Orchards add about a thousand small trees; dropping the unsupported woods pays for them. The checks that pin today's crowns (decisions 247 (a) and 308) have to be rewritten as strictly. **Passes when** five people shown a wood at 105 units say "bare trees" unprompted, flicker is no higher than today in the six recorded views, and no tree
has more triangles than now. [PR 15](#pr-15).

#### F-53. A marching battalion is three solid bars
**See it.** Any column on the move at 105 units. **Evidence.** Seen in the code: the same 8 men by 3 ranks, squeezed; on the march men 0.58 wide stand 0.14 apart. 62 of the 183 entries carry a column's shape. **Cause.** Column and line are one table stretched. **Remedy.** The same 24 men in 4 files by 6 ranks on the advance, 3 by 8 on the march, 8 by 3 in the fight as now. They walk from one order to the other.
**Trade-off.** Columns on the move are attested (Ségur, Schönhals, Barrès), and Saint-Hilaire's battalions in line once engaged (Savary); the exact files are not, and the key already calls the figures symbols. Ségur and Schönhals have the climb at 08:45 itself made in columns. This page calls it "attacking", so it stays drawn in line: a data question for you, not part of this. More triangles on each man would buy nothing: at these distances he is 10 to 23 pixels high and his head under 4. **Passes when** on the advance and the march neighbours stand at least 0.33 apart before the small random shift (today 0.20 and 0.14), no order is tighter than today's line, and no man leaves the ground his formation is given. [PR 16](#pr-16).

#### F-54. Broken troops stand in a neat grid
**See it.** Przybyszewski after 14:30. **Evidence.** Seen in the code: "broken" is the same grid, 1.4 times wider. **Remedy.** Fixed, seeded offsets and turns by status: full when broken, half when repulsed, slight when retreating. **Trade-off.** It must not read as losses: no one falls, no one is missing, the count stays the same. **Passes when** four of five people pick out the broken formation without labels.
[PR 16](#pr-16).

#### F-55. The standards are boards held out by a wind no account gives for the field
**See it.** Any Russian battalion: two green sheets cover the men behind them. **Evidence.** Seen in the code: cloths held flat out, 0.07 deep in the fold. Zhirkevich has wind with the snow at Austerlitz after dark, and Prague had a west-south-west wind that day; nothing is read for the field by day. **Remedy.** Hanging cloths of the same size, and a line in the sources sheet: "drawn hanging: the day's wind on the field is not recorded". **Trade-off.** In the study the French lozenge and the Austrian eagle are harder to read from the side: painted cloths should reach further out than plain ones. The drape's numbers are pinned by a
check. **Passes when** the cloth over a Russian division covers at least 40% fewer pixels, and three people still recognise the lozenge and the eagle at 105 units. [PR 16](#pr-16).

#### F-56. Smoke is three pale balls, and the cavalry raises dust
**See it.** 10:00 on the Pratzeberg; 10:45 behind the Guard cavalry. **Evidence.** Seen in the code: one colour at every hour, drifting by the computer's clock, so a paused battle redraws about eleven times a second. No account read mentions dust. One has mud, on a road beyond the meres after half past two (Schönhals); how the ground was at 10:45 is not read, and the night before was very cold (Thiébault). **Remedy.** More, smaller, flatter puffs along the line, in the light of the hour, moving with the battle's clock. Who smokes and how much stay as decided (77). No dust, because nothing supports it, not because mud is proved. **Trade-off.** Schönhals has fog and
powder smoke lying on the valley; the amount is not read, and the key should say so. The study's smoke is still too faint and uses a draw call a puff; one shared mesh would not. **Passes when** a paused battle draws no frame once it has settled, the smoke stays within its 25% and is never brighter than the lit ground at 16:30. [PR 16](#pr-16).

#### F-57. A phone shows one pixel in nine, even when nothing moves
**See it.** The map on a phone, paused: blocky roofs and muskets. **Evidence.** Seen in the code: density 1 on every phone, decided for the frame rate *in motion* (236). Nobody asked about a still picture. **Remedy.** When nothing has moved for a fifth of a second, draw one frame at the screen's own density; back to today's at the first touch. **Trade-off.** Reopens 236 for a still picture only. Not tried here: software drawing proves nothing about a
phone. **Passes when**, on your iPhone, the sharp frame comes within 300 ms without a flash and the next drag starts no later than today. [PR 17](#pr-17).

#### F-24, again. The morning sun gives no sunlight
**See it.** 08:45, *The Pratzen*: "the sun of Austerlitz" appears over flat grey light. **Evidence.** E-56: at 10:00 half of today's picture is darker than 58 of 255. **Cause.** The day's rows in the light table are set as for an overcast day. **Remedy.** From 08:00 to 16:00 a little more exposure and sun and a lighter dark rim; the haze warm toward the sun. **Trade-off.** It changes every picture of the day, it is the one cause of more flicker, and
labels have to be checked over paler ground. The morning sun is attested by several memoirs; for the rest of the day Barrès has fine weather until nightfall, Zhirkevich "fine weather", and the Bulletin one of the finest days of autumn, which is propaganda; no account gives the sky at midday by the hour. **Passes when** four of five people shown 08:45 say that the sun is out; if not, the line goes, by a small data task. [PR 14](#pr-14).

<a id="packs"></a>
**A question that fits none of the eight: packs.** Every man on foot is drawn with one. The project's own record says that three accounts have the Russian infantry put its packs down before fighting (Lejeune, Savary, Barrès). Changing it is a data task and must say for which troops and hours. It would do more for the figures' truth than any finer modelling.

![A phone, today and the study](evidence/23-graphics-phone.jpg)

*On a phone, without shadows, the ground, streams, villages and trees carry the gain.*

## Does the map layer still read over a richer ground?

![Names and arrows over today's ground and over the study's](evidence/24-graphics-map-layer.jpg)

Names, counters and arrows hold: they stand on plates or have a dark edge of their own. That is my eye on one view, not the contrast check, which [PR 12](#pr-12) must pass. The paper map must not change at all. The study changes 1 to 7 of its 1.4 million pixels visibly; two drawings of today's page differ by 1 to 4 (E-64).

## Tried or considered, and not recommended

- **Darkness where things meet** (a screen pass). Three versions. Each mistook sloping ground for a corner and left grids or streaks on the hills. The soft seat round buildings (F-47) gives most of it, on phones too.
- **Trees cut out of pictures.** I built them first and they looked best close up. Stage 8 had already measured that method at twice the work a pixel and refused it; twigs of plain triangles come close, and need no exception.
- **More of everything**: larger photographs, a bigger shadow map, more triangles a man. At the distances people use, each is smaller than a pixel.
- **Snow or puddles on the fields, chimney smoke, waving flags, painted Russian crosses, windmills.** No source read supports them for the hour and place.
- **Burning villages.** Here there is evidence: Blasowitz burned in the battle (Wolny; Thiers has it in flames when it was attacked), and Lejeune has a village on Lannes's front on fire. Which houses, and when, is not read. A data question, not part of this track.
- **Greatcoats.** Found on the Russian dead (Savary); whether they were worn in the fight is not settled.
- **Hills beyond the field.** Schönhals names wooded heights north of the road; decision 80 keeps distant relief out.
- **Painted clouds, stars or a moon.** At the recommended camera no sky is in the picture.

## What is not known

- The cost on any real graphics card, phone or integrated laptop chip.
- How the new fields look in motion on a real screen. Here the eye moved by half a pixel, once.
- Whether visitors prefer it. I do; that is not evidence. [The human test](HUMAN-TEST.md#picture) asks.
- The readings. The strip widths and the seven woods were read by machine, and by me on the same images. They need an entry in the register and a second reader before the product relies on them.
- The rest of the day and the other places: six views, one brightness setting, no tablet.

<a id="track"></a>
## The pull requests

Eight, numbered on from [the roadmap](ROADMAP.md). Each can be reverted alone. Each but 17's first step needs the whole visual check, about three to four and a half hours on GitHub, because each changes every picture; that is why they are grouped and not one a finding. Light and ground are kept apart on purpose: otherwise nobody could say which of the two broke a limit.

| do | PR | title | visitor gains | findings | effort | your word needed for |
|---|---|---|---|---|---|---|
| 1st | 10 | Faults in the picture | roofs on the churches, bayonets on the muskets, an evening that darkens | F-38 to F-42 | M | decision 71, for the evening only |
| 2nd | 11 | Woods that have a source | four woods without support gone; an open slope at the decisive hour once the copse in front of it is decided too | F-43, F-44 | L, mostly reading | which woods go; their recorded counts (247 (a)) |
| before 12 | 17, step 1 | Measure | nothing to see | | S | nothing |
| 3rd | 12 | The land | a hill, farmland, a country that goes on | F-25, F-45, F-46 | L | 247 (a), for the strips' width and new ground colours; the height tint cut in December; a line in the key |
| 4th | 13 | Brooks and village ground | streams that look like water, villages with yards and gardens | F-23, F-47 | L | 253 (b); gardens past the footprint; whether to retrace the streams first |
| 5th | 14 | Air and light | a sun in the morning, depth in the fog, the evening's weather | F-24, F-48 to F-51 | L | a brighter day; 68, 73 and 264 (a) |
| 6th | 15 | Trees | bare trees and orchards | F-52 | M to L | the crowns of 247 (a) and 308; the trees' recorded counts |
| 7th | 16 | Troops and smoke | columns that are columns, a rout that looks like one, smoke that lies | F-53 to F-56 | L | the standards' drape; no dust; the loosened ranks |
| after 16 | 17, step 2 | Sharpen | a sharp map when it stands still | F-57 | M | 236, for a still picture |

Effort on the roadmap's scale; the eight come to about thirteen to twenty working days. **Where they stand among the thirteen others: [the combined order](ROADMAP.md#two-tracks).**

**One budget for all eight.** At most 10% more triangles or draw calls than today's page in any recorded view (decision 250's line, taken over the whole track and not for each pull request), and never past 2.8 million triangles and 900 calls on a desktop, or 1.62 million triangles on a phone. The heaviest phone view has 1.29 million today; the study was not counted on a phone. PR 11 frees more than PR 15 spends.

<a id="picture-decisions"></a>
**What I need from you.** Nothing is assumed; where you say no, the last column stands.

| for | I ask | if you say no |
|---|---|---|
| PR 10 | may the sun's light first fade out where the sun went down, and only then a weak night light come up in the north (71)? | the evening stays as it is today, the swing and the brightening included |
| PR 11 | may the four woods go that the survey of 1836 to 1852 contradicts, and the other three after one more search? The copse in front of the climb is one of those three, so it stays until that search is done. F-43's picture shows all seven gone. To clear the climb at once, choose (b) | they stay, and the key says "woods: presumed" |
| PR 11 | may the wood by Sokolnitz castle be drawn without firs (247 (a))? The one book read names many horse chestnuts and no firs, but it is of 1837 | about one tree in eight a fir, as its data say; today it is one in three |
| PR 12 | may the fields be drawn as narrow strips, their places invented and said so (247 (a))? | new soil colours only, today's bands |
| PR 12 | may ground that stands above its surroundings be drawn a little paler? | the mended light only |
| PR 13 | may the water fill six tenths of the width you chose (253 (b)), and gardens reach past a village's outline (248)? | dark water at today's width; yards only |
| PR 13 | shall the streams be retraced first, as a data task of several days? | PR 13 paints today's lines, and the key goes on calling them schematic |
| PR 14 | may the day be brighter from 08:00 to 16:00? | today's light; the line about the sun goes |
| PR 14 | may men, trees and poles cast longer shadows than the hills do (68)? | shadows as now |
| PR 14 | shall the last hour be overcast in place of a clear sky with thin haze (73)? | the clear evening, and a sentence that says that the accounts have cloud and snow |
| PR 14 | may the ice ignore the lamp (264 (a))? | the white patch stays |
| PR 15 | may new bare crowns replace those you accepted (247 (a), 308)? | the orchards, bushes and brown litter only |
| PR 16 | may the standards hang, the dust go, and broken ranks loosen? | each can be left out alone |
| PR 17 | may a phone draw one sharp frame when nothing moves (236)? | as now |

**Rules for every one of them.** No data but in PR 11. Colours only in the named tables. The ground is drawn on `displayHeight` or `groundY`. The paper map: no more pixels changed than between two drawings of today's, except in PR 11, where the woods that go leave it too. No pull request makes a paused map draw more than today; after PR 16 it draws nothing. Nothing new reads the computer's clock. What a headquarters cannot know stays as it is: the fog's top, hours and density do not move. Each new check ships with a control that fails on today's page.
Each ends with the same six views side by side (`run.js graphics`) for you to look at, because no check can say that a picture got better.

**Stop rules.** Stop and ask if a limit breaks; if a desktop view falls under 144 frames a second or a phone view is slower than the same day's run of the page before; or if you look at the six pairs and do not prefer the new one.

<a id="pr-10"></a>
### PR 10. Faults in the picture
- **Do.** `layBuildings` and `buildSettlements`: nine nave roofs in the tile mesh; the roof as two faces with courses along the ridge; a mesh of gables. `kitFootFixed`, `kitFootFixedR`: the bayonet on the muzzle, its tip where it is. `lightAt`: the sun fades at its own bearing, then the night light rises. `ribbon`, `mere`: `receiveShadow`.
- **Two checks are rewritten as strictly, not dropped:** `runtime-test.js`'s "roofs are extruded gables" becomes "two slopes, courses along the ridge, a gable for each roof", and `css-test.js`'s list in `syncLandscapeLayers` gains the gables. **A third check stays as it is:** `runtime-test.js` refuses a dusk row whose sky share is under 0.5 ("too dark to read"). The study goes down to 0.39. Keep 0.5 or more and make the night light weaker than the study's instead; if that cannot pass F-41, stop and ask. The gables cast no shadow, so they join the self-test's lists of what is shown and hidden, not its list of casters.
- **Do not.** Touch towers, spires, house counts, any colour table but the roofs' own, any row of the light table but what the evening after 16:05 needs; the night before dawn, whose brightness floor of 51 stays.
- **Passes when** F-38 to F-42 pass; at most one more draw call; the new mesh is in `syncLandscapeLayers` and in the self-test's lists; solid black at most 0.05% from 08:00 to 18:00.
- **Checks.** All fast ones; contrast; the self-test, which holds the building, light and figure checks; the full visual run. **Rollback.** Revert; no data, no limit.

<a id="pr-11"></a>
### PR 11. Woods that have a source
**Built: #145 (the reading) and #154** (2 January 2027; choice (b), all seven go, and no firs in the pheasantry; `docs/pr11-woods/README.md`). What follows is the plan as it stood.

- **Do.** Register the survey readings for the seven woods, each with its sheet, and the strip widths at Kobelnitz and Telnitz for PR 12. Have them read a second time. Then read the sketches of 1825 for Kobelnitz and Puntowitz (the copse west of the plateau) and of 1826 for Bosenitz (the copse behind the Santon), and try once more for the missing sheet and for the first survey of the 1760s: both were looked for in October and not reached. Then change `WOODS` as you decide, the pheasantry's share, and `woodsPlan`'s floor of 28%.
- **Decide.** (a) The four that the survey of 1836 to 1852 contradicts go now, as 259 and 260 did with two others; the other three wait for that search, and if nothing is found you decide: recommended. (b) All seven go now; for three of them the only map read was printed after 1918. (c) None goes, and the key says "woods: presumed" for the seven.
- **Passes when** every wood names its reading or its label; the buildings' plans are the same to the last coordinate; `check:chronology` and both headquarters' readings are unchanged; a new reference build is frozen and `check:data` moved to it, as every data task does.
- **Rollback.** Revert, with the reference build left in the archive.

<a id="pr-12"></a>
### PR 12. The land
- **Do.** In the ground's shader: strips as a function of position, at the registered width, in blocks of one direction; the photographs as grain only; the crops' four colours in `LAND_COL`; the fill light as on level ground; height above the surroundings; the apron under the same function, its rim sinking into the haze. A twin of the strip function in JavaScript, so that the land-cover tests stay honest.
- **Copy from** `5-ground.js` the arithmetic, not the method. **Order inside.** Colours and fill first, then height, then strips, then the apron: four commits, each with the six pairs.
- **Passes when** F-25 and F-45 pass, and nobody can trace the field's rectangle (the first half of F-46). The line at the far edge is wanted here, not required: the study faded the rim in this same way and the step stayed at 11 to 16. If it is still over 4, say so and leave it to PR 14, which owns the haze; the going layer and the paper map keep their colours; the land-cover classes are where they were; the 04:00 median is at least 51; all map text at 4.5 to 1. **Negative controls.** December's absolute tint must fail the "north is darker" test; today's strips must fail the width test.
- **If it is too dear on a weak machine.** Fix blocks and directions in one small texture; failing that, no strips there.

<a id="pr-13"></a>
### PR 13. Brooks and village ground
- **Do.** One attribute on the ribbons (across, along, half-width, taper) and two small shaders; the draw order set by hand, under the ice; the ground's "water" and "track" bands recoloured, never reclassed; yards, gardens and seats in one mesh, laid again at every relief factor.
- **Do not.** Change `RIBBON_W`: it also plans the houses. Join the two brooks that end in a field: that would invent 218 and 468 m of stream.
- **Passes when** F-23 and F-47 pass; a new check counts water actually drawn, because today's swaps the material and would pass invisible water; the streams are still, and the sun's glint check passes.

<a id="pr-14"></a>
### PR 14. Air and light
- **Do.** The fog's tone; the haze's two colours, with the same function in the sky so that they meet; the ice without the lamp's mirror image; and, each on your word, a brighter day from 08:00 to 16:00, longer shadows, the overcast evening; the two sentences in the sources sheet in any case.
- **Passes when** F-24 and F-48 to F-51 pass; the fog's self-tests are unchanged; the horizon's gap stays within its 10; names over fog at 08:00 and 08:30 keep their contrast; flicker, counted against brightness, is no higher than today.

<a id="pr-15"></a>
### PR 15. Trees
- **Do.** Crowns as twigs on the same triangle count; orchards behind the farms, planned after the buildings so that no house moves; bushes at the drawn banks with gaps at every crossing; the wood's floor brown. `1-woods.js` has all four. **Do not** use cut-out pictures, wind, leaves or hedges.
- **Passes when** F-52 passes; no tree stands on ice, road, water, building or plot; the village ring stays as the planner's input but is not drawn.

<a id="pr-16"></a>
### PR 16. Troops and smoke
- **Do.** Two more tables of places a battalion; seeded disorder by status; the hanging cloths, painted ones reaching further; the smoke in one instanced mesh, lit, on the battle's clock; the dust removed. The self-test that demands drift on a paused map is rewritten as strictly: smoke in view, clock stopped, no frame.
- **Do not.** Add a fallen man, a flash, a thinned rank, a facing, a pattern on a Russian cloth, or a status: "attacking" stays "attacking".
- **Passes when** F-53 to F-56 pass; one clock gives one pose by three ways of reaching it; draw calls are no more than today's; reduced motion stops all of it.

<a id="pr-17"></a>
### PR 17. Measure, then sharpen
- **Step 1, before PR 12 is built.** Tools only: time the shadow, ground, world and effects passes apart; one run of today's page on your desktop and on a cool iPhone; one on any laptop without a graphics card. It answers the open question of decisions 250 and 278.
- **Step 2.** The sharp still frame on phones (F-57). Perhaps a visitor's choice of a lighter picture, if the laptop needs it.

## Prompt for PR 10

```text
Repository billybobbyboo/Austerlitz. Read CLAUDE.md, then docs/ui-ux-audit-2026-12-31-dcf01b4/GRAPHICS.md, "Faults" and "PR 10". Build PR 10 and nothing else, on a new branch from main, as a draft pull request.

First confirm today's state on the page: nine naves without a roof, the bayonet 0.25 off its muzzle, the light's bearing and the brightness of level ground every five minutes from 16:00 to 18:00, no shadow on a road. If any of these is already mended, say so and leave it.

DO
1. world.js: a roof on each of the nine naves in the existing tile mesh; roofs as two faces with their courses along the ridge; gables in the wall's colour, as one instanced mesh that joins syncLandscapeLayers and every list that names the building meshes.
2. app.js: the bayonet on the muzzle at both levels of the foot kit, its tip's height unchanged to 0.005.
3. app.js lightAt, only if the line under I AGREE stands: from 16:05 the light keeps the sun's bearing while it fades to nothing; the sky's share carries the ground meanwhile and then falls as fast as the weak night light rises, so that level ground, exposure included, never gains from one minute to the next up to 18:00. Before dawn stays as it is.
4. world.js: roads, streams, the ice and its rim receive shadows.
Each in its own commit, each with a check and a control that fails on today's page. Two tests pin what changes and are rewritten as strictly: runtime-test.js's "roofs are extruded gables" and css-test.js's list in syncLandscapeLayers.

I AGREE TO (strike what you do not)
- the evening half of decision 71 changes as in 3.

DO NOT
Change data.js, geo.js, appearance.js, analysis.js, narrative.js or any guarded name; any limit, recorded count or baseline but the build's own records (md5 and size, the self-test's list of names, the README's numbers); towers, spires, counts of houses; the paper map.

BEFORE THE PULL REQUEST IS READY
npm run build, npm test, check:data, check:chronology, check:baseline, contrast, self-test, and the full visual check on the exact build. Six before/after pairs with docs/ui-ux-audit-2026-12-31-dcf01b4/evidence/tools/run.js graphics base. CHANGELOG entry. If a limit breaks, stop, show what was, what is and why, and ask. Do not merge.
```

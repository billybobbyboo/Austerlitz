# What each plotted position rests on (PR 3, decision D3)

180 positions are plotted, for 32 formations. Each shows one of two sentences in the full dossier, under "Where it is plotted, and on what", and beside
"Position at ..." while the formation stands there:

**The numbers have changed twice since: 17 and 163 on 23 December 2026, and three sentences, 18, 98 and 63, on 24 December. See the last two sections.** As first written:

- **14** show "The reading for this place: ...", linked to the page (`POS_BASIS` in `app.js`).
- **166** show "No source is named for this position; it is this map's plot."

By the position's grade, with a reading: A 1 of 37, B 12 of 97, C 1 of 46. No position, grade, claim or historical text was changed.

## The rule used

A reading is named only when all of these hold in the registers of readings:

1. Its "bears on" line names that very position (`lang@4`, or `FORMATIONS.lang.track[4]`).
2. Its "settles" line puts the formation itself, not one brigade or an unnamed body, at a named place at that moment.
3. The position is plotted at that place.
4. Neither its own "does not settle" line nor another reading registered on the position leaves the place open.

121 of the 180 positions are named by some "bears on" line. Most of those readings give an hour, an order of events or a strength, not a place.
The step 2 register has no "bears on" lines, so none of its readings can serve. No new source was looked for.

## The ten the register settles

| Position | Clock | Plotted | Reading | What the register says it settles |
|---|---|---|---|---|
| `gqg@8` | 14:30 | 0.1 km from the chapel of St Anthony | C4.13, Schönhals p. 167 | Napoleon in person at the chapel above Augezd |
| `sthilaire@8` | 14:30 | 1.0 km east of Sokolnitz | S7.66, Thiébault III, p. 479 | the division on the slope east of the Sokolnitz castle, for the final attack |
| `legrand@4` | 09:30 | 0.5 km west of Sokolnitz | S7.62, Davout no. 127, pp. 204-205 | the division formed behind Sokolnitz, west of the village |
| `friant@5` | 10:30 | Sokolnitz | S7.16, Davout no. 126, pp. 199-200 | Friant's regiments at Sokolnitz, taken and retaken |
| `friant@7` | 12:45 | Sokolnitz | S7.62, Davout no. 127, pp. 204-205 | the same fight, to the end |
| `friant@8` | 14:30 | Sokolnitz | S7.18, Davout no. 129, pp. 212-213 | about half past two: the 48e in the village, the rest in front of it |
| `bourcier@7` | 12:45 | 0.4 km west of Telnitz | S7.71, Davout no. 126, pp. 199-201 | the dragoons in front of Telnitz "all day" |
| `lang@2` | 08:00 | 0.2 km from Sokolnitz | S7.55, Stutterheim p. 54 | the II Column entering Sokolnitz |
| `lang@4` | 10:30 | 0.2 km from Sokolnitz | S7.56, Stutterheim pp. 72-73 | the II Column in and before Sokolnitz until its surrender |
| `prz@7` | 12:45 | the Sokolnitz castle | S7.60, Mikhailovsky-Danilevsky pp. 198-199 | the III Column on both banks at the castle when Davout turned on it |

**What these ten still leave open.** They settle a place by its name, not the spot, and the dossier says so. `friant@8` is the weakest: Davout has the 48e in Sokolnitz and the rest of the division
on the height "in front of" it, and the register cannot say on which side. If you would rather have the second sentence there, take its line out of `POS_BASIS`. `legrand@4`: whether Davout counts
Levasseur's brigade in it. `lang@2`, `lang@4`, `prz@7` and `sthilaire@8`: the readings give no clock, only the order of events.

## Four more, accepted on 23 December 2026

The owner answered the list below with "Your recommendations for all". I had called four groups the nearest to a yes: the night camps by Pratzen and Krzenowitz, the guns above Augezd, and
Kienmayer before Telnitz. Taken one by one against the register, four of the nine positions hold:

| Position | Clock | Plotted | Reading | Why it holds |
|---|---|---|---|---|
| `lang@0` | 04:00 | 0.6 km south of the Pratzeberg | S7.20, Stutterheim p. 38 | The II Column's camp of that night, "on the heights of Pratzen". Whether it still stood so at daybreak is a later hour's question |
| `rg_cav@0` | 04:00 | 0.3 km east of Krzenowitz | S7.42, the official report, Materialien p. 114 | The Guard's night camp "on the height between Austerlitz and Krzenowitz"; it is plotted between the two |
| `heightguns@8` | 14:30 | 0.6 km north of Augezd, on the height | C4.14, Schönhals p. 168 | IV Corps' and the Guard's guns "on the height" above Augezd. That they stood at the chapel itself is the map's |
| `kienmayer@2` | 08:00 | 0.4 km east of Telnitz | S7.26, Stutterheim p. 50 | The fight for the height in front of Telnitz, between seven and eight and for over an hour. The grades' review of Stage 4 reads it so too |

Five do not, and keep the second sentence:

- `prz@0`: "to the right of" Pratzen. It is plotted 1.3 km south of the village; the register infers north.
- `milo@0`, `kollo@0`: "behind the III Column". That names no place, and leans on the one in doubt.
- `rg_inf@0`: plotted south-west of Krzenowitz, so not between it and Austerlitz.
- `kienmayer@1`: at 07:00 the fight the reading describes had not begun.

## Still open

Each shows the second sentence. To accept one, add its line to `POS_BASIS`; `test.js` then holds it to the register.

### 1. The reading gives the ground, but not the spot, or not that it stood there at that moment

| Position | Clock | Reading | What holds it back |
|---|---|---|---|
| `milo@0`, `kollo@0` | 04:00 | S7.20, Stutterheim p. 38 | See above |
| `prz@0` | 04:00 | S7.20 | See above |
| `rg_inf@0` | 04:00 | S7.42, S7.44, S7.46 | See above |
| `gqg@0` | 04:00 | C4.2 to C4.9 | The bivouac's height. That it was the Zuran is the register's inference |
| `kamensky@4` | 09:30 | C1.28, Kutuzov 1951 p. 267 | "The height by Pratzen". That this is the Pratzeberg is the map's identification |
| `kienmayer@1` | 07:00 | S7.26, Stutterheim p. 50 | See above |
| `prz@4` | 09:30 | S7.60 | The same place as `prz@7`. The reading's moment is later |
| `bourcier@3` | 08:45 | S7.71, S7.72 | By Telnitz all morning. It is plotted 1.0 km west, still coming up |
| `caffarelli@7` | 12:45 | S7.11, S7.19 | Krug and Holubitz. It is plotted about 0.8 km south of Holubitz |
| `rivaud@6` | 11:15 | C3.15 | Near Blasowitz. It is plotted about 1.2 km south-west of it |
| `legrand@7` | 14:00 | S7.62, S7.56, S7.63 | On the Sokolnitz side at the end. One note has its columns still coming down from the heights of Turas |

### 2. The accounts put it in different places, or the register leaves the place open

| Position | Readings |
|---|---|
| `sthilaire@0`, `sthilaire@2`, `vandamme@2` | S7.3, S7.4, S7.8, S7.13: Stutterheim, Schönhals and Thiébault form the two divisions in different places |
| `sthilaire@5`, `sthilaire@6` | S7.6, S7.14, S7.15: "the southern heights of Pratzen", the point not settled |
| `sthilaire@7` | S7.15: on the slope by the castle; it is plotted 1.0 km north of the chapel |
| `vandamme@4`, `vandamme@6`, `vandamme@7` | S7.9, S7.11, S7.14: the height is not named; Stare Vinohrady is the map's identification |
| `vandamme@9` | S7.14, S7.15: reached Augezd; its place at nightfall is not given |
| `friant@9`, `bourcier@8`, `bourcier@9` | S7.71 to S7.75: a league beyond Menitz, or at Telnitz; Bourcier's afternoon left open |
| `kellermann@6`, `kellermann@7`, `nansouty@6`, `nansouty@7`, `caffarelli@6`, `caffarelli@8` | S7.5, S7.10, S7.11, S7.19: a sequence near Blasowitz, Krug and Holubitz, no place for the hour plotted |
| `rivaud@0`, `rivaud@3`, `drouet@0`, `drouet@3`, `drouet@6`, `drouet@7` | C3.1 to C3.40: where I Corps stood is disputed |
| `guard_inf@0`, `guard_inf@6`, `guard_inf@7`, `c_gren@0`, `c_gren@6`, `c_gren@7`, `c_gren@8` | C3.5 to C3.40: where, and whether, the Guard and the grenadiers fought is disputed |
| `kienmayer@7`, `kienmayer@8`, `kienmayer@9`, `dok@7`, `dok@8`, `dok@9`, `buxhowden@7`, `buxhowden@8`, `buxhowden@9` | S7.27 to S7.37: beyond Telnitz, then south of the meres; Kienmayer is plotted east of Telnitz at 12:45, the readings put its cavalry west |
| `lang@7`, `prz@2`, `prz@8` | S7.55 to S7.63: in Sokolnitz or at the castle; plotted elsewhere, or the two disputed |
| `milo@2`, `milo@6`, `milo@8`, `milo@9`, `kollo@3`, `kollo@4`, `kollo@5`, `kollo@6`, `kollo@8`, `kollo@9` | S7.21 to S7.39, C2.18 to C2.31: the IV Column's retreat, toward Hodiegitz or Austerlitz |
| `lich@0`, `lich@3`, `lich@6`, `lich@7`, `lich@8`, `lich@9` | S7.20, S7.31, S7.35: "below the heights" at night; it is plotted on them. Later places disputed |
| `kamensky@3`, `bag@8`, `bag@9` | C1.6 to C1.30 (who turned the brigade, and where); C2.12 to C2.35 (Bagration by Rausnitz, or on a line at Austerlitz) |
| `caffarelli@5`, `kellermann@5` | S7.10: sent toward Blasowitz; where they stood is not given |
| `c_gren@9`, `guard_cav@9` | C2.12: the grenadiers near Augezd at dusk, in Soult's second line; they are plotted 1.6 km north-west of it. The Guard cavalry is not placed |
| `caffarelli@9`, `kellermann@9`, `nansouty@9` | S7.19: no place at nightfall |
| `rg_inf@5` to `rg_inf@9`, `rg_cav@6` to `rg_cav@9` | S7.32 to S7.54: the accounts divide |

### 3. Only part of the division

| Position | Readings |
|---|---|
| `legrand@0`, `legrand@1`, `legrand@2` | S7.67, S7.61, S7.55: single regiments or battalions at Telnitz, Sokolnitz and Kobelnitz |
| `friant@3` | S7.64, and Davout no. 127: Heudelet's brigade alone, in Telnitz |

### 4. The dossier's own words name a source, and the register does not name the position

`bag@0`, `bag@5` (C6.10: the Posoritz post house), `suchet@0`, `sthilaire@4`. The sentence about what it was doing cites a work; no reading's "bears
on" line names the position, so rule 1 fails. `friant@0` (Raigern) is named only for the march's length and hours (C2.35).

## The A grades with no reading named: settled

When this list was written 37 positions were graded A and 36 of them named no reading, and the dossier said that their grades were still to be checked. The data task of 23 December 2026 took
them one by one under decision 272 (a): one keeps its A with its reading named (`santon@0`), 26 are B, 9 are C; and the 37th, `lang@0`, is B too, on the owner's word. Each anchor, its reasons and its readings:
[`docs/a-grades-evidence/`](../a-grades-evidence/README.md). An A without a reading now fails `test.js`, and the dossier's line is gone.

Three readings were added and named: `santon@0`, `kienmayer@0`, `dok@0`. So since that task **17** positions show a reading and **163** say that none is named; by grade A 1 of 1, B 15 of 124, C 1 of 55.
The tables above keep the grades of the day they were written.

## Since 24 December 2026: three sentences

The owner asked for the readings of the areas, in words of their own. So there are now three sentences, and with some a fourth:

- "The reading for this place: ..." (`POS_BASIS`): **18** of 177, one more than before (`prz@1`, Pratzen, which its commander's report has the column pass through).
- "A reading gives this area, not the exact place: ..." (`POS_AREA`): **103**, all graded B. At 27 of them "Another puts it elsewhere: ..." follows.
- "No source is named for this position; it is this map's plot.": **56**, all graded C.

Earlier the same day the counts were 98, 25 and 63 of 179. Then the six positions that stood against the readings were corrected, and with them those of Kamensky's brigade and Langeron's last.

The rule for an area, each position's reading and words, the positions that were B without one and what was corrected are in [`docs/a-grades-evidence/areas.md`](../a-grades-evidence/areas.md). The lists under "Still open" above keep the state of the day they
were written. There are 177 positions, not 180: Kienmayer's at nightfall was taken out, Kutuzov's at 14:30 and Kamensky's at 12:45 and 14:30 with it, and one was added for Kamensky at dusk.

When this was first counted, at 34 positions the sentence on what the formation was doing cites a source while the position says none is named. Mostly the source is for the deed and not the place. Where it gives a place too, as for the Guard infantry's camp, the plot is not at it.

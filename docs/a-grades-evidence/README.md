# The A grades that named no reading (23 December 2026)

A data task after the December 2026 roadmap's PR 3. A position graded A says "Position documented in the sources." At 36 of the 37 A grades no reading was named
([`positions.md`](../pr3-source-trail/positions.md)). Each was taken on its own under owner decision 272 (a): **an A only where a reading of its own documents the position then**.

- [`grades.md`](grades.md): the 36 and `lang@0`, one by one: grade before and after, both readers' verdicts, the reason, the readings.
- [`areas.md`](areas.md): since 24 December 2026, the reading that gives each B position's area.
- [`pages/`](pages): three page images read for it. The other two are in `docs/final-stage4-evidence/pages/`.
- The new readings are section S9 of [`readings.md`](../step4-evidence/readings.md).

## What changed (23 December 2026)

| | A | B | C |
|---|---:|---:|---:|
| The 36, before | 36 | 0 | 0 |
| The 36, now | 1 | 26 | 9 |
| All 180 positions, before | 37 | 97 | 46 |
| `lang@0`, the 37th, now | 0 | 1 | 0 |
| All 180 positions, now | 1 | 124 | 55 |

- **36 letters in `data.js`, all in `FORMATIONS`.** No point, hour, objective or sentence moved.
- **The A that stays:** the 17e légère on the Santon (`santon@0`). An order and the Bulletin name the regiment, the hill and the night. It is now the map's only A.
- **`lang@0`, Langeron's camp, is B on the owner's word of 23 December 2026** ("a go with your recommendation or ideal choice for Langeron's camp"). It named its reading, so it was not one of the 36, but it is the next
  sentence of the page that puts `dok@0` at B: "on the heights of Pratzen, to the right of the first column". Its reading stays named beside it.
- **A standing rule:** `test.js` fails on any position graded A, declared or carried forward, that names no reading. The dossier's line "still to be checked" is gone, because nothing is.
- Of the nine C, four were plotted where the readings speak against it: `vandamme@0`, `kienmayer@8`, `dok@8`, `prz@0`. They have been corrected since (below).

## How it was judged

I graded the 36 from the registers first and fixed my verdicts in a file. Two other machine readers then took the French 18 and the Allied 18 with the rule, the positions and the registers, and
without my verdicts. **They agreed on 30 of 36.** The other six:

| Position | First | Second | Taken | Why |
|---|---|---|---|---|
| `sthilaire@7` | C | B | C | A point between two documented places is this map's sequence, which the rule calls C |
| `dok@0` | A | B | B | "On the heights of this village" is relative to a named place, which the rule calls B |
| `dok@8` | B | C | C | No account has it 1 km west of Augezd at three |
| `prz@0` | B | C | C | The camp was by Pratzen village; the point is 1.3 km south of it |
| `kollo@2` | C | B | C | As `kollo@3`, graded C on the same readings in Stage 4 |
| `lich@2` | C | B | C | As `lich@3`, the same |

**One goes against both readers.** They gave `kienmayer@0` an A, the second as a close call. Stutterheim puts the corps "vorwärts von Aujest", in front of Augezd: the rule's B, word for word, and
`suchet@0` is B on an equal reading. I took B.

Nothing here was read by a person.

## Both questions, answered

I had put two questions here: four positions plotted against the readings, and the B positions whose dossiers named no source though the reviews knew readings for their sector. The owner answered on
24 December 2026: "Let's go with your recommendations for both questions." Both are done, in the same pull request.

### 1. The four positions, corrected (24 December 2026)

| Position | Was | Is | Readings |
|---|---|---|---|
| `kienmayer@8`, from 14:30 | [296,377], C: by Augezd, French by then | [300,445], B: on the heights 1.2 km east of Satschan, gone ahead to keep the dam open | Stutterheim pp. 75-77 (S7.34); Schönhals p. 168 (S7.33) |
| `kienmayer@9`, 17:00 | [269,436], C: on the ice | none: drawn where it last stood | Stutterheim p. 79: the rearguard all night, no place named |
| `dok@8`, from 14:30 | [268,384], C: 1 km west of Augezd | [236,395], B: the plain between Telnitz and the mere | the same two |
| `dok@9`, 17:00 | [265,429], C: on the ice | [276,458], C: by Satschan, over the dam between the meres | Stutterheim pp. 75-77, 79; Mikhailovsky-Danilevsky pp. 203-205 |
| `vandamme@0`, 04:00 | [217,171], C: behind Girzikowitz | [216,194], C: in the valley between Puntowitz and Girzikowitz | Bernadotte behind Girzikowitz: Stutterheim p. 41, Schönhals p. 158 (C3.34). Vandamme on Saint-Hilaire's left: the 30th Bulletin |
| `prz@0`, 04:00 | [290,282], C: on the Pratzeberg | [284,228], B: 0.5 km from Pratzen | Stutterheim p. 38 (S7.20); its commander's report (Kutuzov, documents, 1951, pp. 269-270) |
| `prz@1`, 07:00 | [266,296], C: a waypoint | [276,243], B: Pratzen, which it passes through | the same report |

With them went what told the same story elsewhere: Girzikowitz's note, the III Column's ordered route and staging area, Soult's order in the plan, and three arrows. All 180 positions are now 179: **A 1, B 128, C 50**.

### 2. A reading for the area

[`areas.md`](areas.md): the rule, and each B position with its reading, the words relied on and how the point fits. Of 128, 16 name a reading for the place, 98 for the area, 14 none (graded C since: below).

## For the owner

1. **The dam between the meres.** Three accounts name it and the I Column's retreat now goes by it, but it is not drawn. *Recommended: a small data task, with the maps of 1825-52, if you want it on the map.*
2. **The 14 B positions without a reading**: lowered to C on the owner's word of 24 December 2026 ("Go with your recommendations re questions"), so the map's 179 are A 1, B 114, C 64. Six of them stand where the readings speak against
   it (`c_gren@6`, `guard_inf@9`, `ahq@6`, `ahq@8`, `ahq@9`, `buxhowden@9`): still to be corrected, in a data task of their own.

## Noticed on the way, nothing changed

(Two of the notes first written here, on `kienmayer@8` and on `prz@0`'s camp, were settled by the correction above.)

In the texts of these positions:

- `sthilaire@0`: "Puntowitz hid it". In the readings the fog did.
- `legrand@1`: fighting in Telnitz, "house by house", while plotted 0.5 km from Sokolnitz. No reading has the house to house fighting, and Davout has one regiment there at about eight.
- `vandamme@8`: "commanding the causeway between the meres". The readings have it at the chapel and in Augezd.
- `friant@3`: does not say that Friant's own report puts Heudelet at Sokolnitz.
- `caffarelli@0`: "on the right of V Corps, linking toward Bernadotte" is the order for seven o'clock; Stutterheim places it otherwise.
- `caffarelli@5`: "against Bagration's left" is the later fight.
- `nansouty@5`: "Uvarov" rests on Sokolov alone, and "audible across the field" on nothing found.
- `kienmayer@1`: "the village changes hands several times" at 07:00 is earlier than Stutterheim allows.
- `kamensky@4`: "pushes the 10e légère back off the summit" has no reading in the register.
- `lich@5`: who charges whom differs from Stutterheim and Schönhals.
- `ahq@3`: cites the Russian Biographical Dictionary, which the roadmap lists as not read, and has the II Column recalled at 08:45; Kutuzov's order follows the break of the IV Column.
- `milo@3`: "caught filing off the plateau". Stutterheim has the column arriving there.
- `walther@0` (C) has a reading for its area at dawn, Schönhals p. 158 (S9.4), found while judging its neighbours.

In the plot:

- `milo@2` and `kollo@2` stand 0.9 km ahead of their camp at the hour they were ordered to leave it.
- `dok@0` to `dok@1` passes 1 km from Augezd. Every account sends the column through or by it.
- No reading names Stare Vinohrady. `gqg@6`, `guard_cav@6`, `vandamme@3` and `@6` rest on the map's identification.

These come from the second readers' reports. I have not checked each against its page.


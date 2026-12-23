# The A grades that named no reading (23 December 2026)

A data task after the December 2026 roadmap's PR 3. A position graded A says "Position documented in the sources." At 36 of the 37 A grades no reading was named
([`positions.md`](../pr3-source-trail/positions.md)). Each was taken on its own under owner decision 272 (a): **an A only where a reading of its own documents the position then**.

- [`grades.md`](grades.md): the 36 and `lang@0`, one by one: grade before and after, both readers' verdicts, the reason, the readings.
- [`pages/`](pages): three page images read for it. The other two are in `docs/final-stage4-evidence/pages/`.
- The new readings are section S9 of [`readings.md`](../step4-evidence/readings.md).

## What changed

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
- Of the nine C, four are plotted where the readings speak against it: `vandamme@0`, `kienmayer@8`, `dok@8`, `prz@0`.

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

## For the owner

1. **Four positions are plotted against the readings.** Their grade is now honest; their place is not corrected. `kienmayer@8` stands at Augezd, French by then; the readings have it beyond Satschan. `dok@8`: by
   Telnitz or past the dam. `vandamme@0`: that ground was Bernadotte's. `prz@0`: by Pratzen village. Moving them changes marches, arrows and label baselines. *Recommended: a data task of its own.*
2. **The 109 B positions with no reading named.** The two reviews now name readings for the sector of many of them, and their dossiers still say "No source is named for this position". *Recommended: name the sector's
   readings there, in different words from a settled place, after 1.*

## Noticed on the way, nothing changed

In the texts of these positions:

- `sthilaire@0`: "Puntowitz hid it". In the readings the fog did.
- `legrand@1`: fighting in Telnitz, "house by house", while plotted 0.5 km from Sokolnitz. No reading has the house to house fighting, and Davout has one regiment there at about eight.
- `vandamme@8`: "commanding the causeway between the meres". The readings have it at the chapel and in Augezd.
- `friant@3`: does not say that Friant's own report puts Heudelet at Sokolnitz.
- `caffarelli@0`: "on the right of V Corps, linking toward Bernadotte" is the order for seven o'clock; Stutterheim places it otherwise.
- `caffarelli@5`: "against Bagration's left" is the later fight.
- `nansouty@5`: "Uvarov" rests on Sokolov alone, and "audible across the field" on nothing found.
- `kienmayer@1`: "the village changes hands several times" at 07:00 is earlier than Stutterheim allows.
- `kienmayer@8`: "Escape by the Augezd defile". The readings have the dam by Satschan.
- `kamensky@4`: "pushes the 10e légère back off the summit" has no reading in the register.
- `lich@5`: who charges whom differs from Stutterheim and Schönhals.
- `ahq@3`: cites the Russian Biographical Dictionary, which the roadmap lists as not read, and has the II Column recalled at 08:45; Kutuzov's order follows the break of the IV Column.
- `milo@3`: "caught filing off the plateau". Stutterheim has the column arriving there.

In the plot:

- `milo@2` and `kollo@2` stand 0.9 km ahead of their camp at the hour they were ordered to leave it.
- `dok@0` to `dok@1` passes 1 km from Augezd. Every account sends the column through or by it.
- The camp of the III Column (`prz@0`) and the head of the IV, which the accounts bring to that camp at nine (`milo@3`), are 1.4 km apart.
- No reading names Stare Vinohrady. `gqg@6`, `guard_cav@6`, `vandamme@3` and `@6` rest on the map's identification.

These come from the second readers' reports. I have not checked each against its page.


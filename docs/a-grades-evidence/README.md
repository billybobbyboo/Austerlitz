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

1. **The dam between the meres**: drawn since, on the owner's word of 24 December 2026 ("Go with your recommendations re questions"); its evidence is in `docs/dam-evidence/`.
2. **The 14 B positions without a reading**: lowered to C on the owner's word of 24 December 2026 ("Go with your recommendations re questions"), so the map's 179 were A 1, B 114, C 64.
3. **The six of them that stood against the readings** (`c_gren@6`, `guard_inf@9`, `ahq@6`, `ahq@8`, `ahq@9`, `buxhowden@9`): corrected on the owner's word of 24 December 2026 ("Yep go for it - implement any other
   questions or decisions too, so then 121 can be finalised."), with Kamensky's brigade, which the same readings place with Kutuzov, and Langeron's last place. Was, is and why: the last section of [`areas.md`](areas.md). Now
   177 positions: **A 1, B 119, C 57**.

Nothing here is left for the owner to decide.

## Noticed on the way

The second readers noted these while judging the positions. Three were settled with the corrections above (`kienmayer@8`, `prz@0`'s camp, `vandamme@8`).

**Nine sentences corrected** on 24 December 2026, under the same word of the owner's: the register's own quotations settle them. Words only; no position, hour or grade moved with them.

| Where | Was | Is | Reading |
|---|---|---|---|
| `sthilaire@0` | "Standing in fog behind Puntowitz, which hid it from the plateau" | in the valley behind Puntowitz, wrapped in the fog, out of which it bursts to attack | Ségur p. 466 (C1.37); Schönhals p. 158 (S7.8) |
| `legrand@1` | "Contests Telnitz house by house against Kienmayer" | holds both villages with strong detachments; at Telnitz the 3e de Ligne meets the attack | Stutterheim pp. 41-42 (S7.4); Davout no. 123 |
| `caffarelli@0` | "Formed on the right of V Corps, linking toward Bernadotte" | forward, right of the road, level with the Santon, by the order of 1 December | order no. 9534 (C4.5) |
| `caffarelli@5` | "Advances against Bagration's left as the northern battle opens" | sent toward Blasowitz to cut Bagration off from the centre | Mikhailovsky-Danilevsky p. 190 (S7.10) |
| `nansouty@5` | "... the collision was said to be audible across the field" | the clause taken out | none has it. The sentence left is still "not yet checked" |
| `kienmayer@1` | "Attacks Telnitz; the village changes hands several times" | attacks the height in front of Telnitz, to open the defile for the I Column | Stutterheim pp. 49-52 (C1.4, S7.26) |
| `kamensky@4` | "Pushes the 10e Légère back off the summit before Thiébault stabilises the French line" | attacks up to the crest; in Thiébault the 10e Légère, alone, faces the whole brigade | Thiébault pp. 469-472 (C2.31) |
| `lich@5` | "Charges with Uvarov's Russians against Kellermann; met by Nansouty's cuirassiers" | its Uhlans charge Kellermann's light horse through the infantry and are met by the cavalry behind | Stutterheim pp. 57-58 (S7.5) |
| `milo@3` | "Caught filing off the plateau as Soult appears on the crest" | arrives where the III Column had camped as the French are seen before Pratzen | Stutterheim pp. 60-61 (C2.17) |

**Left as they are**, each because nothing read here settles it:

- `friant@3`: a second reader says Friant's own report puts Heudelet at Sokolnitz. That report is in no register, so nothing can be written from it.
- `ahq@3`: cites the Russian Biographical Dictionary, which was not read, and has part of the II Column recalled at 08:45. The dossier marks the sentence "not yet checked".
- `walther@0` stays C. Schönhals p. 158 (S9.4) puts Walther on both sides of the road toward Girzikowitz, but the point is 1.8 km from that village, by the Zuran.

In the plot, also left:

- `milo@2` and `kollo@2` stand 0.9 km ahead of their camp at the hour they were ordered to leave it.
- `dok@0` to `dok@1` passes 1 km from Augezd. Every account sends the column through or by it.
- No reading names Stare Vinohrady. `gqg@6`, `guard_cav@6`, `vandamme@3` and `@6` rest on the map's identification.

The three on the plot come from the second readers' reports. I have not checked each against its page.


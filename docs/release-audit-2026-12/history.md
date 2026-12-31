# The release audit: the history reader's report

By a machine reader that had written none of the texts and was given the sources before the map, on `main` at `2f4c66f`, 30 December 2026. Its report, word for word but for whole links. What was then done with each finding is in [README.md](README.md).

**Verdict.** The nine S19 quotations are on their pages and rightly translated, and most of the evening is sound. But the new statement that no account gives an hour for Napoleon's ride is false, and several disputes a visitor meets first are hidden.

| Text | Judgement |
|---|---|
| Opening 1 (`TOUR[0]`) | supported |
| Opening 6 (`TOUR[5]`) | hour disputed, not shown (7) |
| Opening 7, 8 (`TOUR[6]`, `[7]`) | supported |
| Lede 0 | supported; "understood them poorly" is Sokolov's judgement (p. 36), unattributed |
| Ledes 1, 3 | supported |
| Lede 2 | overstated (2) |
| Lede 4 | disputed, not shown: Schönhals p. 161 has Langeron send Kamensky (the event shows it) |
| Lede 5 | disputed, shown |
| Lede 6 | disputed, shown, one side misdrawn (8) |
| Lede 7 | disputed, not shown (6) |
| Ledes 8, 9 | disputed, partly shown (3, 5) |

**Evening.** I read 48 statements and found 37 sound. My objections are 1, 3, 4, 9 and 10. The only contradiction between texts is in 4. The map's own hours are called the map's.

**Findings, worst first** 

1. **`EVENTS[#field-ride].n`, `.why`; `PHASES[9].events[1]`**: "hour unknown", "No account gives the hour".
   - Ségur tells this same ride (pp. 474-475, `https://archive.org/download/histoireetmmoir06sggoog/page/n495.jpg`, `n496.jpg`). After "quatre heures" he left the lakes, night overtook him among the wounded, and "vers dix heures du soir" he reached Posoritz.
   - S11.26 registers it and `.why` cites it, but it is quoted without the ride.
   - Proposed: "Napoleon rides over the field until about ten (Ségur)"; "Ségur has it end about ten, by Posoritz. The interval shown is this map's, and the ride is not drawn."; "Until about ten in Ségur."
   - Certain, though he may partly follow Savary.

2. **`PHASES[2].lede`**: the 4th Column "is still standing still: Liechtenstein's cavalry has cut across its line of march".
   - Its source says the cavalry "soon" ("Вскорѣ") cleared the way, but Kutuzov "стоялъ неподвижно", stood motionless (Mikhailovsky-Danilevsky p. 181, `https://iiif.archive.org/iiif/1805-.-bmk-brz$192/full/1100,/0/default.jpg`).
   - Miloradovich reports marching at eight (Kutuzov 1951, p. 230). Stutterheim has the column ordered off toward eight (p. 60). The `counter-march` event has it right.
   - Proposed: "the 4th Column sets out late: held up by cavalry, then by Kutuzov (Mikhailovsky-Danilevsky), or by order (Stutterheim)." Certain.

3. **`PHASES[8].lede`, `EVENTS[#ice].why`**: the drowned are the Bulletin's 20,000 against 60-100 and three bodies.
   - Left out here: Thiébault's "trois à quatre mille" (p. 466).
   - Also left out, and I found it recorded nowhere in the project: Langeron, who was on the field. In the Menitz ponds "утонуло много бѣглецовъ" (many fugitives drowned), and many of Przybyszewski's men perished in ponds by Sokolnitz and Kobelnitz (scan p. 38, S18.4's link; that entry cuts the passage).
   - Proposed: "The 30th Bulletin claimed twenty thousand drowned; Thiébault has three to four thousand; Langeron 'many', on the Menitz mere and by Kobelnitz too; Schönhals..."; shorten Suchet to fit. Certain of the words.

4. **`rg_inf@9`, `rg_cav@9`; `PHASES[8].events[4]`**: the Guard "before Austerlitz", "almost until midnight".
   - The midnight is Kutuzov's alone (p. 259). The Allied report printed in 1806 has the army there only until nightfall (Materialien p. 119).
   - Bagration's report has him join the Guard at night "за Аустерлицем", behind the town (p. 229, `https://archive.org/download/20250102_20250102_1833/page/n257.jpg`). Mikhailovsky-Danilevsky (dusk, p. 205) and Schönhals 1822 (p. 298) also put it behind.
   - `bag@9` cites that same report, so two cards disagree. Only a source note tells it.
   - Proposed: "Before Austerlitz almost until midnight (Kutuzov); behind it by night (Bagration's report; Schönhals)". Certain.

5. **`PHASES[9].lede`**: it gives Sokolov's French figure but omits his Allied one, 30-35 thousand (p. 78, `https://iiif.archive.org/iiif/1799-1805-.-ii$77/full/1100,/0/default.jpg`).
   - Kutuzov's 19,886 is the map's own addition; the page prints no such total (p. 236).
   - Proposed: "Sokolov: 30 to 35 thousand Allies lost, 9 to 9.5 thousand French"; "Kutuzov's return adds up to 19,886". Certain.

6. **`PHASES[7].lede`**: "supported by the Guard and the grenadier division".
   - Schönhals has neither the Guard infantry nor Oudinot's grenadiers in action (p. 169, `https://archive.org/download/derkriegindeuts00schgoog/page/n173.jpg`).
   - Proposed: "the Guard and the grenadiers behind them". Fairly sure.

7. **`TOUR[5].x`**: "At about a quarter to nine" is the map's hour, not called so. The accounts run from eight to nine. Proposed: "Between eight and nine". Sure.

8. **`PHASES[6].lede`**: the eagle to "the Chevalier Guards in Marbot". He names "les chevaliers-gardes et les cuirassiers du grand-duc Constantin" (p. 260), the latter presumably the Life Guard Horse. Proposed: "both regiments in Marbot". Fairly sure.

9. **`przybyszewski-taken`, `PHASES[8].events[3]`**: "near Kobelnitz". His own account names Slapanitz (1913, p. 34), his adjutant the Sokolnitz castle (1912, p. 57). Only a source note says so. Proposed: "his own answer to the court, which names Slapanitz". Sure.

10. **`dok@9`**: at Neudorf by four. Mikhailovsky-Danilevsky has "ночью", at night (p. 205). Proposed, for "3 km from Satschan": "(at night in Mikhailovsky-Danilevsky)". Sure.

In the map's favour, Savary p. 208 has the Russian right take the Austerlitz road "à la nuit tombante". That supports the 16:30 start and is uncited there.

**Pages viewed (50).** Langeron 37, 38, 45, 60, 61; Czartoryski 409; Schönhals 1822 298, 1873 161, 166, 168, 169; Wolny 238; Kamensky 1913 34, 1912 57; Savary 208-210; Correspondance 451, 458, 479; Zhirkevich 220, 221; Stutterheim 60, 67, 71, 75, 79; Thiébault 466; Ségur 474, 475; Kutuzov 229, 230, 236, 242, 259; Mikhailovsky-Danilevsky 181, 201, 204, 205, 208, 209; Sokolov 36, 61, 71, 75, 78, 79; Materialien 119, 121; Marbot 260.

**Not checked.** Lochet's report (Friant pp. 100-101; Google returned no image); Czartoryski p. 408; the pages behind `milo@8`, `kollo@9` and most of ledes 1 and 5, judged on registered quotations.

# History audit of the map, December 2026

Base: `main` at `d86a00f`. Report only: nothing a visitor sees was changed, and no test was run. Every reader was a machine reader, on page images. The detail is in `FINDINGS.csv`, `READINGS.md` and `PROPOSALS.md`.

The files count 429 unchecked statements of 736. We checked 117: the 103 on your list and 14 that touch the same facts. Then we went over the whole map. The statements were chosen, not drawn at random, so no score is given.

## The ten things most worth changing

1. **"Gave up the plateau on 1 December."** The opening tells every visitor that Napoleon camped behind the Goldbach that day. His army had been there since 29 November; only the outposts left the heights on 1 December. Stutterheim, 2nd ed. 1806, p. 53 ([n56](https://archive.org/download/bub_gb_bLCe2qyA_D8C/page/n56.jpg)); Thiébault III, p. 448 ([n459](https://archive.org/download/mmoires03thieuoft/page/n459.jpg)); Schönhals 1873, pp. 153-156. `TOUR[2].x` and three more texts.
2. **The Allied left "has ceased to exist"** and the army is "effectively destroyed". Stutterheim, who was there, has at least 8,000 of the left still together near Neuhof, where they tried to restore order (1806, p. 111, [n117](https://archive.org/download/labatailledaust00stutgoog/page/n117.jpg)); the army left by night on the road to Hungary (p. 118). `EVENTS[#end].why`, `PHASES[#9].events[0]`.
3. **The dead in the pond.** The map sets a count of three bodies against the legend, and calls the usual figures untraced. It leaves out Napoleon's own 36th Bulletin, two days earlier: forty guns and "une grande quantité de cadavres" (*Correspondance* XI, p. 479, [n488](https://archive.org/download/correspondancede11napouoft/page/n488.jpg)). It also leaves out the Russian army's return: its ranks add up to 19,886 killed or missing without the Guard, 4,579 of them since come in (Kutuzov 1951, pp. 235-236). Six texts on the pond; `PHASES[#9].lede`.
4. **The Command tab says what no source says.** Three rows are contradicted. Kutuzov did not see Telnitz: he wrote that his post did not let him see the other points (1951, p. 265, [n293](https://archive.org/download/20250102_20250102_1833/page/n293.jpg)). Napoleon saw fog there and heard guns. Bagration had no order to withdraw on Rausnitz at that hour (p. 229). Fifteen more of the 38 rows we checked (the tab has 47) show one side only, or this map's guess as if it were known.
5. **The Allied plan is misstated.** The II Column was to force the ground between Sokolnitz and Telnitz, not take Sokolnitz. The IV was to cross the valley beside the others, not hold a hinge. *Materialien* 1806, pp. 102-103 ([n111](https://archive.org/download/10807964bsb/page/n111.jpg)). Liechtenstein was to stand first between Blasowitz and Krug, then astride the high road (Stutterheim 1806, p. 64). `PLANS.al.cols[2]`, `[4]`, `[5]`.
6. **The "trap" and the "bait".** That the thin right was left as bait, to give ground slowly, is told only after the victory. The order of the evening before puts Soult's three divisions across the stream by seven, ready to attack (*Correspondance* XI, p. 442, [n451](https://archive.org/download/correspondancede11napouoft/page/n451.jpg)). His proclamation that day does foresee an attack on his right. `FORMATIONS.legrand.role`, `PLANS.fr.cols[0].ord`, `COMMAND.fr["1"][2]`.
7. **Stare Vinohrady.** The map puts the Russian Guard's attack and Napoleon's second post there by name. No page read does. Ségur has him on the plateau (II, p. 467, [n488](https://archive.org/download/histoireetmmoir06sggoog/page/n488.jpg)); Thiers names the hill for Vandamme's assault. Part of this was on record.
8. **Strengths with nothing under them.** Suchet's "about 6,000" cites a page that gives no strength; pages near it print 7,906 for 26 October and 6,977 for 6 November. No source was found for Caffarelli's 6,700. Sokolov has 6,827 and 6,498, from returns before the battle (2006, pp. 183-184). No source prints the Allied total of 85,400.
9. **Sokolnitz and the III Column.** The map has the village fall by 14:00, still fought for after 14:30, and the column surrender "almost entire". Davout's note has the castle and park still Russian at half past two (1885, p. 213). The papers of Przybyszewski's trial, new to the project, have the fight last until four or a little after (Kiev 1913, p. 36) and the men taken by the dam and ponds beyond (1912, p. 63).
10. **One source shown as two, and "no source" lines out of date.** 41 texts set two names side by side where one follows the other, or probably does. Thiébault's "less than twenty minutes" is already in a French relation of about 1810 (printed 1831, p. 206, [n211](https://archive.org/download/journaldesscien143unkngoog/page/n211.jpg)). And 21 sentences saying that no source is known are now wrong or partly wrong: one says no source names the Zuran; Sokolov does.

**One doubt that may prove bigger.** The map names FZM Johann Karl Kollowrat as commander of the IV Column. Two sources put him in Bohemia that autumn (Schönhals 1873, p. 143; Wurzbach's dictionary of 1864, p. 387). The accounts of the battle give no first name and a lower rank, FML. A second Count Kollowrat, Vincenz, held that rank in 1805. But he was sent to Transylvania that year, and the index of the 1951 Kutuzov edition names Johann Karl. No page we opened settles it.

## The four already on record

- Kamensky's brigade turning too early: still stands. Say "climbing behind him", not "on the height behind him".
- "Duffy was not read": still stands, in five wordings.
- Stare Vinohrady: stands in part (point 7).
- No event after 16:30: still stands.

We found 23 more places where two texts of the map disagree, 10 of them in part. The sharpest: from 10:30 to 11:15 both sides hold the Old Vineyards.

## What is sound: leave it alone

- The course of the battle: the attack on the right, the blow at the centre, the turn south, the retreat over the ponds.
- `EVENTS[#wheel].n`, `[#raigern].n`, `[#davout].n`, `[#telnitz-retaken].n`, `[#guard-attack].n`: supported.
- Buxhowden's news "between one and two"; the disputes shown on the pond, the losses and the hours of the Guard fight. They keep both sides.
- 91 of 112 "no source" sentences still hold.
- The end of the III Column near Kobelnitz: right, and it can now carry a source.
- Of the 26 northern positions without a reading, most agree with a page or have none against them. Three stand against one: `dhautpoul@7`, `bag@7` and, with one source each way, `lich@7`; `caffarelli@9` does in part. No position was moved.

## Where the two readers disagreed

In step 2, 54 statements were read twice: 29 times the readers agreed, 12 times in part, 13 times not. In step 3, 24 statements were read twice: 13, 8 and 3. `FINDINGS.csv` gives both verdicts and how each was settled. Of the works opened last, 29 entries in `READINGS.md` were read again: 4 stand as written and 25 needed a correction, which stands under each.

## What we did not reach

- **Not opened:** Langeron's relation, Friant's life by his son, the *Revue d'histoire* of 1905-08, Angeli, and the reports of Lannes and Suchet. Murat's printed letters hold no report of the battle. Gallica, HathiTrust and Google Books refused.
- **Could not check:** the two army lines that rest on Duffy's text (`FORMATIONS.gqg.army.src`, `FORMATIONS.ahq.army.src`).
- About 300 unchecked statements, mostly in the dossiers, were compared with each other and with what we had read, not each traced to a page.
- The second readers could not be fully blind: `CLAUDE.md` loads by itself.
- The low-weight cases of "one source as two", and 32 of the last 61 readings, had one reader only.

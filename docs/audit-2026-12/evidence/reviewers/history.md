# Historical-integrity review, Austerlitz command map

Commit `92e05b8`. Read-only. Line numbers are from the repository root.

## Scope, sample and limits

- **Denominator:** 726 narrative statements (`tools/step4/statements.js`). 187 have a claim of their own, 76 a claim by class, **463 (63.8%) are "Not yet checked"**, 0 stale hashes. By word: attributed 88, interpretation 87, disputed 80, uncertain 6, derived 2.
- **Sample:** 14 claims, chosen for consequence, not at random. No error rate for the other statements can be inferred from it.
- **Sources read by me:** 9 works, on archive.org's OCR text layers, plus the pages' own register entries. I did not collate page images except where the register records one. Where OCR and register differed I took the register's page-image reading (Schönhals 15,000 prisoners, OCR 16,000; Thiers 35 mille, OCR 33): **the map is right in both, on the register's word**.
- **Simulation:** the model's own modules evaluated in node. No browser: nothing here is a rendered observation; statements about what is shown come from code.
- **Not read (unverified):** Kutuzov documents 1951, Sokolov 2006, Duffy 1977, the Materialien's official report. Cited only through the register.

Status words: *confirmed* (seen in code, model or source), *hypothesis*, *unverified*.

## Claim table

| # | Claim | Source to screen | Verdict |
|---|---|---|---|
| 1 | Assault from c. 08:45; Soult released | Ségur t. II (1877) pp. 466-467 (French): "Il était huit heures"; Thiébault t. III (1894) p. 504: aide at "huit heures et demie"; Stutterheim (1806) c. 9. All listed in `EVENTS[#soult].dispute`, analysis.js:289 | **Correct as shown** (dispute kept); the act line contradicts it (H-06) |
| 2 | Saint-Hilaire 08:45-09:30; Thiébault clears Pratzen | Thiébault pp. 467-469 supports the village and Morand's push, gives no hour. Model at 09:00: division centre 1.21 km from the village | **Supported; hour overstated** in the phase list (H-07) |
| 3 | Kamensky's face-about | Mikhailovsky-Danilevsky, French tr. 1846, c. pp. 240-248: turns on *seeing the French climbing*; no hour. Register C1.10 agrees | **Dispute kept in words; order wrong in the model** (H-05) |
| 4 | IV Column 16,115; "Allied ≈ 40,915 / 21,515" | Schönhals table via register; exact sum of centres inside a hand-drawn outline (app.js:4235) | Strength **correct as labelled**; reading **overstates precision** (H-03) |
| 5 | Allied HQ knew the 4th Column was still up; Tsar c. 08:45 (analysis.js:100) | Tertiary (Russian Biographical Dictionary 1903), cited in the text; unchecked; row shows "Not yet checked" (app.js:4441-4443) | **Correctly labelled; weak source** |
| 6 | Saint-Hilaire at 09:00, between anchors | Grade falls to B, pill "Position: interpolated" (app.js:9064) | **Correct as shown** |
| 7 | Arrow "Jurczek's Austrians" (app.js:65) | `interp:"unmodelled"`; no mark on the map | **Chain breaks at the screen** (H-09) |
| 8 | Friant from Raigern | Davout, Correspondance t. I (1885) no. 127 pp. 202-204: left 05:30-06:00, word c. 8, village 09:30; Thiers t. VI (1847) p. 296: 36 leagues, 48 hours | **Correct as shown**; one omission (H-10) |
| 9 | Ice at Satschan | 30th Bulletin, Correspondance t. XI (1863) pp. 451-452: 20,000; Thiébault p. 466: 3,000-4,000; Schönhals (1873) pp. 169-170: 60 to at most 100, "französische Übertreibungen" | **Correct as shown**; exemplary |
| 10 | Russian Guard; Rapp | Rapp (1823) pp. 60-62: "déjà une heure"; Repnin taken. Map draws 11:15, says so (data.js:105) | **Correct as shown** |
| 11 | The reckoning | M-D (1846) p. 279: 21,000, 133 guns, 5,922; Schönhals pp. 169-170 | Figures **correct**; one-sided omission (H-11) |
| 12 | Implied: every formation equally certain | Same crisp outline for A, B, C by default on the Landscape | **Overstates visually** (H-08); the fog top is disclosed |
| 13 | Buxhowden's columns learn nothing "until about noon" (opening, step 3) | Buxhowden's report: after one; M-D: already ordered to retire; Langeron warned early | **Contradicted** (H-01) |
| 14 | "Half the Allies gone before a shot" (tour stop 4, analysis.js:382) | Stutterheim, French 1806 pp. 83-88: c. 9 the III Column "venoit de quitter la hauteur de Pratzen" | **Omits a contrary side the map's own register holds** (H-02) |

## Findings

### H-01. The opening tells every visitor something the best evidence contradicts. High; evidence strong; confirmed
**Where.** `TOUR[6]`, the opening's third step (analysis.js:388): "Buxhowden's columns are still attacking westward and will not learn what has happened behind them until about noon." Repeated as fact in `ANALYSIS[#cut].text` (analysis.js:40) and `EVENTS[#buxhowden-blind].why` (analysis.js:333: "Contemporaries put it about noon"). All three unchecked; no contemporary is named; the post-Stage 8 audit's ledger lists the event as not checked.
**Source.** (a) Buxhowden's own report: he had Kutuzov's news that the other columns were beaten "во 2 часу пополудни", between one and two (register C1.24, `readings.md:336-344`; I did not open the page). (b) Mikhailovsky-Danilevsky, French tr. 1846 (https://archive.org/details/relationdelacam00dangoog), read by me: Kutuzov sent Buxhowden the order to retire as he left the height; Buxhowden did not obey "malgré l'ordre qu'il avait reçu", not knowing "d'une manière positive" that the centre was lost (c. p. 270; register S7.29). (c) Same work, c. pp. 243-244: Langeron, warned by Kamensky as the French climbed, went back himself with the Kursk regiment.
**What is wrong.** The II Column's commander, one of "Buxhowden's columns", learned during the fight; Buxhowden himself had an order he disregarded, and firm news only after one. The map contradicts itself: its own event at 10:30 has "Langeron rode back and sent troops up" (`EVENTS[#kursk]`, analysis.js:304-306; also data.js:80).
**Contrary evidence.** Noon may come from a work not read here; Buxhowden's report is self-serving and undated. Its hour supports a *later* ignorance, so the drama survives; the statement does not.
**Remedy (owner-gated data task).** Attribute both sides or drop the hour: e.g. Buxhowden's report puts firm news after one; Mikhailovsky-Danilevsky has him already ordered to retire.
**Acceptance.** The three texts carry a claim citing C1.24 and S7.29; none says "about noon" without a named source.

### H-02. A contrary primary reading on the emptying of the plateau is missing. High; evidence strong; confirmed
**Where.** `EVENTS[#columns-move].dispute` (analysis.js:250-253), `SOURCE_NOTE.body[5]` (data.js ~825), `prz` track 1 `tm.note` (data.js, `prz`), claim note of `TOUR[3].x` (narrative.js:191-193: departures differ "by up to an hour").
**Source.** Stutterheim, *La bataille d'Austerlitz*, French original 1806, pp. 83-88 (https://archive.org/details/labatailledaust00stutgoog): "Il étoit environ neuf heures, et la troisième colonne venoit de quitter la hauteur de Pratzen", its tail still beside the village, Kamensky's brigade fronting on the height. The register has it (`docs/step4-evidence/readings.md:123`, C1.5, grade A, German edition pp. 60-61) and lists all four texts under "bears on". None mentions it.
**Why it matters.** The map marches the III Column at 07:00; Stutterheim is about two hours later, not one. "About half of it gone before a shot is fired at the plateau" is the visitor's main explanation of the battle. With the III Column (7,700) and Kamensky (4,250) still up, the model's sum before the assault would be about 33,465, not 21,515 (my arithmetic, a sensitivity test, not a proposed figure).
**Strongest contrary evidence.** Przybyszewski's own report has him march at 7 and under fire from 8 (Kutuzov documents 1951 pp. 269-270, via the register; unverified by me); Kutuzov's and Buxhowden's reports agree on 7. Schönhals has Stutterheim fighting at Telnitz under Kienmayer, so he was no eye-witness at Pratzen. The map's 07:00 is therefore defensible. The omission is not.
**Remedy (owner-gated data task).** Name Stutterheim's side in the four texts; correct "up to an hour"; keep 07:00 as the drawn choice and say so.
**Acceptance.** Each of the four texts names Stutterheim and "about nine" for the III Column; `test.js` requires every reading that lists a ref under "bears on" to be cited there or refused with a reason.

### H-03. The "on the heights" reading is more precise and more stable than its basis. High; evidence strong; confirmed (model)
**Where.** app.js:4235 (`PLATEAU_POLY`), 4248-4258 (`plateauStrength`), 8139 (display), 4094 (`PLATEAU_LAST=6`).
**What is right.** It is tagged "derived", carries "≈", and the outline is called "a drawing decision ... not a surveyed edge" (a code comment, app.js:4234).
**What is wrong.**
- *Precision.* 40,915 = Langeron 11,700 + Przybyszewski 7,700 + Miloradovich 6,965 + Kollowrat 9,150 + Liechtenstein 5,400. Two are "this map's working figure"; the IV Column's own recorded range is 12,000-23,900 (about 36,800-48,700 for the sum). The tour rounds correctly to "about 41,000" and "about 21,500"; the caption and Now tab do not.
- *Sensitivity.* Each column counts whole or not at all by its centre. Shrinking the hand-drawn outline by 5% (about 90 m at its edge) gives 31,765; by 10%, 20,065, half.
- *Boundary.* Dokhturov's column is excluded while data.js:61 brings it "down off the southern end of the plateau".
- *After contact.* No losses are plotted, so the figure climbs: 20,365 (09:05), 23,265 (10:05), **27,695 (11:04 to 11:35)**, more than the 21,515 at the assault, just after the text says the Pratzeberg is firmly French. The caveat (`FLAT_NOTE`, app.js:8118) is written for a *flat* reading and is otherwise a hover title.
**Contrary evidence.** The rise from 10:05 is the Guard arriving, a real event; French numbers rise too (29,300).
**Remedy (presentation).** Round to the nearest thousand (or a range from `strengthRange`); after 08:45 either stop, or label "standing there at starting strength, losses not counted" in visible text.
**Acceptance.** No reading shows more than two significant figures; the losses caveat is visible text whenever the clock is past 08:45; one test perturbs the outline by 5% and asserts the shown text states or covers the spread.

### H-04. Most prominent texts are unchecked and do not say so. High; evidence strong; confirmed (code)
All four texts of the opening (`TOUR[0],[5],[6],[7]`, analysis.js:376, 386, 388, 390), 7 of 10 phase ledes, 25 of 25 event names and 16 of 32 phase-list lines are unchecked. No mark appears where they are read: `paintDispatch` (app.js:8595-8606), `applyTour` (4875-4893), the caption (8152). Dossiers and the Command tab do tag. The sources sheet says only "Every other statement (463 statements)" (`claimsIndex`, app.js:9665-9705), so a visitor cannot learn that a given sentence is one of them. The welcome card says "It is a reconstruction from the sources, its certainty graded A to C" (shell.html:430): the grade is of *positions*, not of the prose.
**Contrary evidence.** "Unchecked" is not "wrong": of the opening's four, I found `TOUR[6]` contradicted (H-01), `TOUR[5]` giving 08:45 without its dispute, and the other two unobjectionable. Decision 187 chose index plus dossier tags deliberately.
**Remedy.** Check the 4 opening texts and 7 ledes first (11 statements: a bounded data task); meanwhile add the existing "How this is sourced" control to the Now tab and the tour bar.
**Acceptance.** 0 of the 4 opening texts and 0 of the 10 ledes unchecked, or each shows its claim tag within one press of where it is read.

### H-05. Kamensky turns before there is anything to see. Medium; evidence strong; confirmed (model)
data.js:532-545. The code comment says he turns "on seeing the French climb", yet the turn and the climb both start at 08:45 and he is in place at **08:53**, 0.6 km from the Pratzeberg, while Saint-Hilaire is still over 2 km off (summit reached 09:30). His act says he "sees the French on the height behind him"; none is there. The event is at 09:45 (`EVENTS[#kamensky]`), so one act has two times, disclosed at data.js:88. The register's skeptic asked for them to be aligned (`proposals.md`, C1.p2 (c)).
**Contrary evidence.** No source gives an hour; Thiébault p. 504 has the brigade still wholly on the heights at 08:30, so an early presence is not itself wrong.
**Remedy (data task).** Derive the turn from the French climb (start after Saint-Hilaire's first arrival on the slope); make the event an interval.
**Acceptance.** In the model, Kamensky's turn starts only when a French formation is within a stated sight distance of the crest; event and track agree within its interval.

### H-06. An act line contradicts the map's own evidence. Medium; evidence strong; confirmed
analysis.js:234: "Soult climbs out of the fog onto ground the Allies **have just left**, and holds it against everything sent back." Shown in the Now tab when no event is live and as the act's timeline tip (app.js:8459). Against it: `EVENTS[#soult].why` (analysis.js:288, "a plateau the 4th Column has not yet left"), data.js:75, and Thiébault p. 504, who says the report that the heights were empty was false: the 4th Column and Kamensky "s'y trouvaient encore en entier".
**Contrary evidence.** Three columns *had* largely gone; loosely read, the sentence means them.
**Remedy.** One-sentence data change: "...onto ground most of the Allied left has just left and the 4th Column is still crossing". Its class claim ("interpretation") would not have caught it.
**Acceptance.** No act line asserts an empty plateau.

### H-07. The 09:00 clearing of Pratzen has no hour in any source, and the phase list does not say so. Low-medium; confirmed
data.js:79. `EVENTS[#pratzen-village].why` (analysis.js:293) says it plainly; the phase list, read first, gives a bare "c. 09:00". No drawn French block comes nearer than 0.93 km to the village; the reason (`tolWhy`) is never shown. Thiébault pp. 467-469 also says his first battalion of the 14e broke ("partit à la débandade") under an ambush: absent everywhere, which makes the climb look smoother than its principal witness tells it.
**Acceptance.** The line carries "the hour is this map's"; the rout is mentioned once, attributed.

### H-08. Uncertainty is drawn away by default. Medium; confirmed (code); its effect on readers is a hypothesis
On the Landscape "Position confidence" starts off (decision 239), so a grade-C formation has the same crisp outline and neat ranks as a grade-A one; only a letter by its name differs, and in Watch during Play most names are not drawn (`MLT.calm`, app.js:5523-5530). Over nine sampled clocks, 28 formations each: **A 29, B 140, C 83 of 252 (33% C); 160 (63%) interpolated**. The picture therefore asserts more than its data in most frames.
**Checked and fine:** the fog's uniform top at 238 m and the villages' typical layouts are disclosed on the sources sheet (`lightNotes`, `buildingNotes`).
**Remedy.** Keep the outline but vary it by grade by default (weight or completeness), as the optional layer already does.
**Acceptance.** With first settings, an A and a C formation are distinguishable without text.

### H-09. Interpretive arrows look like executed movements. Medium-low; confirmed
Of 37 arrows 19 are derived and 18 interpretive. Of the 18, six are marked at the point of use (4 dashed routes, 1 halt bar, 1 "(disputed)"). **Twelve (5 group, 4 unmodelled, 3 objective) have no mark**: "Jurczek's Austrians", "Over the Satschan mere" and others, app.js:47-99. During Play derived arrows are drawn faint and filled in; interpretive ones stand at full strength, so the less certain look firmer. `arrowNotes` says they are "marked as such in the data", which a visitor cannot see.
**Acceptance.** Every arrow without `leg` has a visible mark or key row.

### H-10. Friant's first direction is omitted. Low; confirmed
Davout no. 127 p. 203: the troops marched "d'abord sur Turas", then toward Sokolnitz, and were diverted to Telnitz about 8. The act reads "Marching from Raigern toward Telnitz" (data.js:248-262). The diversion is why III Corps arrived where it did. The register holds the quotation (C1.33). **Acceptance:** the act names Turas and Sokolnitz.

### H-11. The reckoning omits the victor's own claims. Low; confirmed
data.js:127 gives Napoleon's colours but not his loss figures: 30th Bulletin pp. 451-452, at least 15,000 Russians killed, about 20,000 prisoners, French 800 killed and 1,500-1,600 wounded; p. 444, "plus de 30,000 prisonniers". The contrast with 1,305 / 6,940 is instructive, and the map does exactly this for the ice. **Acceptance:** one attributed clause.

### H-12. The sheet says Duffy "was not read", then cites him by page. Low-medium; confirmed
`SOURCE_NOTE.body[5]` and refs[0]-[1] (data.js) against about 13 citations of Duffy pp. 179-185 (narrative.js:562-708; register S5.7, S6.8, read on photographs) and "The works read here". It undermines an otherwise candid sheet. **Acceptance:** the text says which pages were read.

### H-13. Dependent witnesses are not flagged. Low; part confirmed
The register's own skeptic calls "three independent accounts" of Friant's arrival overstated: Thiébault p. 460 and Schönhals pp. 159-160 repeat Stutterheim p. 52 (same 4,000 men, same Nostitz charge), and doubts the Moniteur's remarks (`readings.md:1023`). My reading agrees on the shared details. Data.js:78 still lists Stutterheim, the Moniteur and Schönhals side by side. Schönhals's "about nine" for the assault probably shares that origin (**hypothesis**: he does not cite Stutterheim in the text layer). The German Stutterheim is a translation, and the register rightly treats it so. The *Moniteur* remarks annotate Kutuzov's report, not Stutterheim. **Acceptance:** where accounts are listed as agreeing, the sheet says which are known to depend on which.

## Done well: protect

1. Quotations and figures were accurate in every source passage I compared, including paraphrases against the French.
2. Disagreement is kept with named sides: Soult's twenty minutes against Ségur's ten, the ice, the eagle, Rapp's hour, Friant's departure.
3. The grade drops between anchors and the pill says "interpolated"; unsourced timings are labelled so in the data.
4. The Command tab withholds DOCUMENTED from unread rows.
5. The sheet admits that no reading has been checked by a person.

## Order

H-01, H-02, H-06 and the 11 texts of H-04 fit one small data task. H-03 and H-09 are presentation only. H-05 moves a track and needs the motion baselines re-measured.

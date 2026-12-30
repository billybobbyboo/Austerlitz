# The B positions: whose area a reading gives (24 December 2026)

A position graded B lies in an area a source gives; its exact spot is this map's. Until now its dossier said the same as for a position no source
places: "No source is named for this position". On the owner's word it now names the reading, in words of its own:

> A reading gives this area, not the exact place: ...

and, where another account of the same standing has the formation somewhere else at that moment:

> Another puts it elsewhere: ...

Of the 128 positions then graded B, **16** name a reading for the place itself (`POS_BASIS`, `docs/pr3-source-trail/positions.md`), 98 a reading for the area
(`POS_AREA` in `app.js`), and 14 none. Those 14 were graded C the same day, on the owner's word (at the end of this page). Six of them stood against the readings and were then
corrected, also on the owner's word: four of the six (`guard_inf@9`, `c_gren@6`, `ahq@6`, `buxhowden@9`), and `kamensky@6` with them, now stand where a reading has them and are B again. So **119**
positions are graded B, 16 with a reading for the place and **103** for the area (27 of these with one that disagrees), and every one names its reading.

## The rule used

A reading is named only when all of these hold in the registers of readings:

1. It puts the formation itself, or the corps or column it stands or moves with, in a named area. A detachment, an unnamed body or an order of events does not count.
2. The area holds the plotted point, or its edge is within about a kilometre and the table says how far.
3. It holds at the position's moment, or over a span that takes the moment in ("all day", "until dusk").
4. Of several, the one nearest the event was preferred, then the clearer. One that puts the formation elsewhere is named beside it, not left out.

The words below are the ones relied on. Each stands in the reading's own quotation in the register; `test.js` checks that, the page, the work, and that
this table and the page agree. Fragments are joined by "[...]".

## With a reading for the area

| Position | Clock, and where it is plotted | Reading for the area | Its words | Reading that puts it elsewhere | Its words | How the point fits |
|---|---|---|---|---|---|---|
| `gqg@0` | 04:00, at Zuran mound | `md1844.p177.kurgan-sun` | "Наполеонъ стоялъ на курганѣ при Шлапаницѣ" | - | - | The barrow by Schlapanitz before dawn; that it is the Zuran is this map's reading |
| `gqg@6` | 12:40, at Stare Vinohrady | `segur1873.p467-468.midi-bernadotte` | "venait de s'y avancer" | `schoenhals1873.p164.guard-blasowitz` | "sich bei Blaziowitz befand" | On the plateau with the Guard cavalry about noon; the summit drawn is this map's |
| `gqg@7` | 12:45, 0.7 km from Pratzen Heights | `segur1873.p467-469.une-heure` | "Napoléon, au sommet de ce plateau dominateur" | `schoenhals1873.p164.guard-blasowitz` | "sich bei Blaziowitz befand" | On the plateau's top at one; the point on it is this map's |
| `heightguns@9` | 17:00, at Chapel of St Anthony | `md1844.p205-206.dusk` | "Сультъ близъ Аугеста" | - | - | Soult's corps, with the Guard in its second line, near Augezd at dusk |
| `sthilaire@0` | 04:00, 0.4 km from Puntowitz | `schoenhals1873.p158.soult-puntowitz` | "Puntowitz vor ihrer Front besetzt hatte" | `stut.p55-56.crossing` | "in das Thal bey Kobelnitz" | Behind Puntowitz, as drawn |
| `sthilaire@2` | 08:00, 0.4 km from Puntowitz | `schoenhals1873.p158.soult-puntowitz` | "Puntowitz vor ihrer Front besetzt hatte" | `stut.p55-56.crossing` | "in das Thal bey Kobelnitz" | In the valley by Puntowitz before the attack |
| `sthilaire@3` | 09:15, 0.7 km from Pratzeberg | `stut.p60-61.nine-pratzen` | "in einer Vertiefung vorwärts von Pratzen" | - | - | In the hollow before Pratzen and moving off about nine; drawn on the slope above it |
| `sthilaire@4` | 09:30, at Pratzeberg | `savary1828.p205.two-hours` | "montagne du Pratzer" | - | - | The hill it attacked in front; that it is the Pratzeberg is this map's reading |
| `sthilaire@5` | 10:30, 0.2 km from Pratzeberg | `thiebault3_1894.p462-463.augezd-sokolnitz` | "sur les hauteurs sud de Pratzen" | - | - | The southern heights, by the Pratzeberg |
| `sthilaire@6` | 11:15, 0.6 km from Pratzeberg | `thiebault3_1894.p462-463.augezd-sokolnitz` | "sur les hauteurs sud de Pratzen" | - | - | The southern heights, held until it moves toward Sokolnitz |
| `sthilaire@9` | 17:00, 1.1 km from Satschan mere | `md1844.p205-206.dusk` | "Сультъ близъ Аугеста" | - | - | Soult's corps near Augezd at dusk; the point is 1.4 km west of the village |
| `vandamme@3` | 09:14, 1.0 km from Stare Vinohrady | `stut.p60-61.nine-pratzen` | "in einer Vertiefung vorwärts von Pratzen" | - | - | In the hollow before Pratzen and moving off about nine; drawn on the slope above it |
| `vandamme@4` | 09:30, at Stare Vinohrady | `schoenhals1873.p161-162.vandamme-miloradovich` | "entwickelte sich rechts von Pratze [...] Die links von St. Hilaire kämpfende Division Vandamme" | - | - | On the heights by Pratzen, left of Saint-Hilaire; Stare Vinohrady is this map's identification |
| `vandamme@6` | 11:15, 0.5 km from Stare Vinohrady | `schoenhals1873.p162.drouet-replaces-vandamme` | "auf der Hochebene von Pratze durch die Division Drouet" | `stutterheim1806de.p68-69.guard-line` | "auf den Anhöhen vorwärts von Blasowitz stehen blieben" | On the Pratzen plateau until it wheels away; the point on it is this map's |
| `vandamme@7` | 13:24, 0.4 km from Pratzen village | `schoenhals1873.p162.drouet-replaces-vandamme` | "mit einer Directions-Veränderung rechts die Höhen und das Dorf Augezd zu gewinnen" | - | - | On the plateau as it wheels toward Augezd |
| `vandamme@8` | 14:30, 0.7 km from Chapel of St Anthony | `stut.p74-75.kapelle-teich` | "auf die Anhöhe bey der Kapelle ober Aujest" | - | - | The height by the chapel, 0.7 km from the point |
| `vandamme@9` | 17:00, 0.4 km from Chapel of St Anthony | `md1844.p205-206.dusk` | "Сультъ близъ Аугеста" | - | - | Soult's corps near Augezd at dusk |
| `legrand@0` | 04:00, 1.1 km from Kobelnitz | `schoenhals1873.p158.soult-puntowitz` | "zwischen Kobelnitz und Tellnitz" | `stutterheim1806de.p41-42.soult-line` | "zwischen Sokolnitz und Tellnitz" | The brook between Kobelnitz and Telnitz, 1.1 km from Kobelnitz |
| `legrand@1` | 07:00, 0.5 km from Sokolnitz | `stutterheim1806de.p41-42.soult-line` | "zwischen Sokolnitz und Tellnitz" | - | - | Between the two villages, as drawn |
| `legrand@2` | 08:00, at Sokolnitz | `stutterheim1806de.p41-42.soult-line` | "zwischen Sokolnitz und Tellnitz" | - | - | At Sokolnitz, the stretch's northern end, one of the villages it held |
| `legrand@7` | 14:00, 0.2 km from Sokolnitz | `davout1885.no127.p204-205.legrand-behind-sokolnitz` | "formée sur notre gauche et en arrière de Sokolnitz" | - | - | By Sokolnitz; the report has it behind the village, then on the crests behind |
| `friant@0` | 04:00, 0.3 km from To Raigern and the Vienna road | `davout1885.no123.p192-193` | "s'est mise en marche de ses positions de Raygern" | - | - | At Raigern, which it left at five by this report, before six by his no. 127 |
| `friant@1` | 09:00, 1.4 km from Telnitz | `davout1885.no130.p214-215.friant-heudelet-sokolnitz` | "elle marchait par échelons se dirigeant sur Telnitz [...] il lui fut ordonné de se porter sur Sokolnitz" | - | - | On the march toward Telnitz, then turned to Sokolnitz; the point is 1.4 km short of Telnitz |
| `friant@9` | 17:00, 0.3 km from Telnitz | `md1844.p205-206.dusk` | "Даву у Тельница и Сокольница" | `davout1885.no127.p204-206.sokolnitz-menitz-neuhof` | "à une lieue en avant sur le chemin de Neuhof" | Davout's corps by Telnitz and Sokolnitz at dusk |
| `bourcier@8` | 14:30, 0.4 km from Telnitz | `davout1885.no126.p199-201.bourcier-friant-afternoon` | "en avant du village" | - | - | Before Telnitz, on Davout's right, all day |
| `caffarelli@0` | 04:00, 1.1 km from The Santon | `corr11.p441.butte-reread` | "à la hauteur du Santon" | - | - | Ordered there the evening before: right of the road, level with the Santon |
| `caffarelli@5` | 10:30, 0.8 km from Blasowitz | `mikhailovsky1844.p190.caffarelli-kellermann-blasowitz` | "идти къ Блазовицу" | - | - | Sent toward Blasowitz, 0.8 km from the point; no hour |
| `caffarelli@6` | 11:15, 1.2 km from Blasowitz | `mikhailovsky1844.p190.caffarelli-kellermann-blasowitz` | "идти къ Блазовицу [...] неожиданно встрѣтили гвардію" | - | - | By Blasowitz, where it met the Russian Guard; no hour |
| `caffarelli@7` | 12:45, 1.9 km from Blasowitz | `mikhailovsky1844.p195-197.lannes-krug-holubitz` | "изъ Круга и Голубица" | - | - | Lannes's attack on Krug and Holubitz, by which it is drawn |
| `suchet@0` | 04:00, 0.7 km from The Santon | `corr11.p441.butte-reread` | "en avant à droite de la route, à la hauteur du Santon" | - | - | Ordered there the evening before: right of the road, level with the Santon |
| `suchet@9` | 17:00, at Posoritz post house | `md1844.p205-206.dusk` | "Ланнъ и Мюратъ были въ виду Раузница" | - | - | Lannes's corps within sight of Rausnitz at dusk; the point is by the post house, on the road to it |
| `kellermann@0` | 04:00, 0.9 km from Girzikowitz | `schoenhals1873.p158.lannes-murat-line` | "An diesen Hügel sich lehnend, zu beiden Seiten der Strasse, in der Richtung von Girzikowitz" | - | - | Between the Santon and Girzikowitz; the point is 0.9 km from the village |
| `kellermann@5` | 10:30, 0.6 km from Blasowitz | `stutterheim1806de.p56.reserve-blasowitz` | "auf die Anhöhen bey Blasowitz und Krug [...] unter Commando des General Kellermann stieß" | - | - | On the heights by Blasowitz and Krug; no hour |
| `kellermann@6` | 11:15, 0.7 km from Blasowitz | `stutterheim1806de.p56.reserve-blasowitz` | "auf die Anhöhen bey Blasowitz und Krug [...] unter Commando des General Kellermann stieß" | - | - | Opposite the Russian Guard on the heights by Blasowitz; no hour |
| `kellermann@7` | 12:45, 1.6 km from Blasowitz | `mikhailovsky1844.p195-197.lannes-krug-holubitz` | "изъ Круга и Голубица" | - | - | Back with Lannes for the attack on Krug and Holubitz |
| `nansouty@0` | 04:00, 0.9 km from Girzikowitz | `schoenhals1873.p158.lannes-murat-line` | "Rechts rückwärts von Lannes, zu beiden Seiten der Strasse" | - | - | To the right rear of Lannes, on the road; the point is 1.0 km south of the road |
| `dhautpoul@0` | 04:00, 0.8 km from Zuran mound | `schoenhals1873.p158.lannes-murat-line` | "Rechts rückwärts von Lannes, zu beiden Seiten der Strasse" | - | - | To the right rear of Lannes, on the road; the point is 1.1 km south of the road |
| `rivaud@0` | 04:00, 1.0 km from Zuran mound | `stut.p41.centre` | "stellte ihn hinter das Dorf Girschikowitz [...] aus den Divisionen Rivaud und Drouet" | `mikhailovsky1844.p172.night-move` | "корпуса Сульта и Бернадота черезъ ручей, поставилъ ихъ впереди Гиршковица, Пунтовица и Кобельница" | Behind Girzikowitz, 1.4 km from the village |
| `rivaud@3` | 09:25, 0.6 km from Girzikowitz | `stut.p55-56.crossing` | "über den Bach des Dorfes Gir- / schikowitz, mit der Division Rivaud auf seinem linken und der Division Drouet auf seinem rechten Flügel" | - | - | Over the brook at Girzikowitz, on the corps' left |
| `rivaud@6` | 11:15, 1.1 km from Stare Vinohrady | `stutterheim1806de.p68-69.guard-line` | "wurde von den Truppen des Corps des Marschall Bernadotte angegriffen und genommen" | `segur1873.p467-468.midi-bernadotte` | "d'y faire monter à sa gauche Bernadotte" | By Blasowitz, which Bernadotte's corps took; the point is 1.2 km from the village; no hour |
| `rivaud@7` | 12:45, at Stare Vinohrady | `segur1873.p470-472.guard-bernadotte` | "il laisse Bernadotte et sa Garde à pied sur le plateau" | - | - | Bernadotte's corps left on the plateau; the summit drawn is this map's |
| `rivaud@9` | 17:00, 0.9 km from Stare Vinohrady | `md1844.p205-206.dusk` | "Бернадотъ на Праценскихъ высотахъ" | - | - | Bernadotte's corps on the Pratzen heights at dusk |
| `drouet@0` | 04:00, 1.4 km from Zuran mound | `stut.p41.centre` | "stellte ihn hinter das Dorf Girschikowitz [...] aus den Divisionen Rivaud und Drouet" | `mikhailovsky1844.p172.night-move` | "корпуса Сульта и Бернадота черезъ ручей, поставилъ ихъ впереди Гиршковица, Пунтовица и Кобельница" | Behind Girzikowitz, 1.8 km from the village |
| `drouet@3` | 09:26, 1.0 km from Girzikowitz | `stut.p55-56.crossing` | "über den Bach des Dorfes Gir- / schikowitz, mit der Division Rivaud auf seinem linken und der Division Drouet auf seinem rechten Flügel" | - | - | Over the brook at Girzikowitz, on the corps' right |
| `drouet@6` | 11:15, 0.7 km from Stare Vinohrady | `segur1873.p467-468.midi-bernadotte` | "d'y faire monter à sa gauche Bernadotte" | `stutterheim1806de.p68-69.guard-line` | "wurde von den Truppen des Corps des Marschall Bernadotte angegriffen und genommen" | Bernadotte's corps brought up onto the plateau about noon |
| `drouet@7` | 12:45, 0.4 km from Stare Vinohrady | `schoenhals1873.p162.drouet-replaces-vandamme` | "auf der Hochebene von Pratze durch die Division Drouet des 1. Corps ersetzt" | - | - | On the plateau in Vandamme's place |
| `drouet@9` | 17:00, 0.5 km from Stare Vinohrady | `md1844.p205-206.dusk` | "Бернадотъ на Праценскихъ высотахъ" | - | - | Bernadotte's corps on the Pratzen heights at dusk |
| `guard_inf@0` | 04:00, 0.6 km from Zuran mound | `thieb.p449.monticule-reread` | "pour camper autour du bivouac de l'Empereur" | `stutterheim1806de.p42.reserve-turas` | "stand bey Turas" | Camped round the Emperor's bivouac, 0.6 km from the Zuran, which this map takes for its mound |
| `guard_inf@6` | 11:15, 0.9 km from Pratzen village | `sokolov2006.p51-52.guard-izmailovsky-krzenowitz` | "к Працен-скому плато по указанию императора уже приближались части императорской гвардии" | - | - | Coming up to the Pratzen plateau, between half past eleven and one |
| `guard_inf@7` | 14:00, 0.6 km from Pratzen village | `thieb.p508.augezd-two` | "la garde impériale [...] se trouvaient sur les hauteurs de Pratzen" | - | - | On the Pratzen heights toward two |
| `guard_inf@9` | 17:00, 1.2 km from Augezd | `md1844.p205-206.dusk` | "имѣя во второй линіи гвардію и гренадеровъ" | `coignet1909.p121-123.guard-followed` | "nous couchâmes sur la belle position que la garde russe occupait le matin" | In Soult's second line near Augezd at dusk, behind the divisions that hold the village and the height; Coignet, in its ranks, has it sleep forward, on the Russian Guard's morning position, and Ségur has it left on the plateau |
| `guard_cav@0` | 04:00, 1.0 km from Zuran mound | `thieb.p449.monticule-reread` | "pour camper autour du bivouac de l'Empereur" | `savary1828.p200-201.placement` | "près du corps du maréchal Soult avec la garde à cheval" | Camped round the Emperor's bivouac, 1.0 km from the Zuran, which this map takes for its mound |
| `guard_cav@6` | 11:15, 0.8 km from Stare Vinohrady | `segur1873.p467-468.midi-bernadotte` | "avec la cavalerie de sa Garde, venait de s'y avancer" | `stutterheim1806de.p68-69.guard-line` | "auf den Anhöhen vorwärts von Blasowitz stehen blieben" | On the plateau with the Emperor about noon |
| `guard_cav@7` | 12:45, 0.7 km from Pratzen Heights | `segur1873.p467-468.midi-bernadotte` | "avec la cavalerie de sa Garde, venait de s'y avancer" | `stutterheim1806de.p68-69.guard-line` | "auf den Anhöhen vorwärts von Blasowitz stehen blieben" | On the plateau with the Emperor, from noon to one |
| `c_gren@0` | 04:00, 0.7 km from Zuran mound | `thieb.p449.monticule-reread` | "pour camper autour du bivouac de l'Empereur" | `stutterheim1806de.p42.reserve-turas` | "stand bey Turas" | Camped round the Emperor's bivouac, 0.7 km from the Zuran, which this map takes for its mound; the order of 1 December puts them in front of it |
| `c_gren@6` | 12:00, 0.9 km from Puntowitz | `segur1873.p467-468.midi-bernadotte` | "sur une éminence, en arrière du ruisseau et de ce plateau" | - | - | On the rise west of the brook, across from the plateau, about noon; which rise is this map's choice. Savary's "part of the united grenadiers" behind Saint-Hilaire is a detachment (rule 1) |
| `c_gren@7` | 14:00, 0.9 km from Pratzen village | `thiebault3_1894.p463-464.second-reading` | "sur les hauteurs de Pratzen, où se rendirent également toute la cavalerie, la garde impériale et la réserve de grenadiers" | - | - | On the Pratzen heights as Soult's divisions left them; the point is on the western slope |
| `c_gren@8` | 14:30, 1.4 km from Chapel of St Anthony | `mikhailovsky1844.p199.guard-augezd` | "самъ онъ съ гвардіею и гренадерами на маршѣ къ Аугесту" | - | - | On the march to Augezd; the point is 1.9 km short of the village |
| `c_gren@9` | 17:00, 1.3 km from Sokolnitz | `md1844.p205-206.dusk` | "имѣя во второй линіи гвардію и гренадеровъ" | - | - | In Soult's second line near Augezd at dusk; the point is 1.6 km from the village |
| `ahq@0` | 04:00, 0.2 km from Krzenowitz | `stutterheim1806de.p39-41.krzenowitz-defiles` | "Das Hauptquartier war zu Krzenowitz" | - | - | At Krzenowitz for the night |
| `ahq@3` | 08:45, 0.4 km from Pratzen Heights | `kutuzov1951.p255-258.relation` | "а я в центре при четвертой колонне" | - | - | With the IV Column in the centre, which other accounts have at Pratzen about nine |
| `ahq@4` | 09:30, 0.4 km from Pratzen Heights | `kutuzov1951.p267.lieven-two-hours` | "на высоте при деревне Праце [...] после ретирады 4-й колонны оставался при сих двух полках" | - | - | With Kamensky's two regiments on the height by Pratzen, by his own letter; before that in the centre with the IV Column |
| `ahq@6` | 11:15, 0.3 km from Hostieradek | `mikhailovsky1846.p253.order-to-retire` | "se retira vers Hostieraden et descendit dans la vallée de la Littau" | - | - | At the foot of the heights toward Hostieradek, with the two regiments, which Kutuzov's report has stand there until half past three |
| `buxhowden@8` | 14:30, at Augezd | `schoenhals1873.p168.kienmayer-carneville` | "gieng nun rechts um das Dorf herum" | - | - | Going round Augezd |
| `buxhowden@9` | 17:00, 1.0 km from Hostieradek | `mikhailovsky1844.p204-205.kienmayer-augezd-dusk` | "перешли черезъ Литаву, и лѣвымъ берегомъ ея тянулись къ Аустерлицу" | - | - | On the left bank of the Litava between Augezd and Austerlitz; how far along is this map's |
| `kienmayer@1` | 07:00, 0.8 km from Telnitz | `schoenhals1873.p157-159.departure` | "rückte von Augezd gegen Tellnitz vor" | - | - | Between Augezd and Telnitz, 0.8 km from Telnitz |
| `kienmayer@8` | 15:37, 1.3 km from Satschan mere | `stutterheim1806de.p75-77.kienmayer-ottnitz` | "auf die Anhöhen zwischen Satschan und Ottnitz" | - | - | The heights between Satschan and Ottnitz, to keep the dam open |
| `kienmayer@9` | 17:00, 0.6 km from Satschan | `schoenhals1822.p298.neudorf` | "Die Reiterei blieb zu dessen Deckung auf der Anhöhe vor Neudorf stehen" | - | - | The height before Neudorf (Nesvačilka), toward Satschan and the dam |
| `dok@2` | 08:00, 0.7 km from Telnitz | `kutuzov1951.p255-258.relation` | "прошед деревню Аугест, около 8 часов утра" | - | - | Past Augezd and before Telnitz about eight |
| `dok@7` | 12:45, 0.5 km from Telnitz | `mikhailovsky1844.p202.retreat-through-telnitz` | "перестрѣлки за Тельницомъ, и началъ отступать съ колонною Дохтурова черезъ Тельницъ" | - | - | At Telnitz; the account has it beyond the village until it turns back through it |
| `dok@8` | 15:00, 0.9 km from Telnitz | `stutterheim1806de.p75-77.kienmayer-ottnitz` | "auf die Ebene zwischen Tellnitz und dem Teiche" | - | - | The plain between Telnitz and the mere |
| `dok@9` | 16:10, 1.1 km from Satschan | `stutterheim1806de.p79.neuhof-boschowitz` | "jenseits des Dammes auf den Anhöhen vor Neuhof" | - | - | Beyond the dam, on the heights before Neuhof, taken here to be Neudorf (S19.3, S19.4) |
| `kamensky@2` | 08:00, 1.2 km from Pratzeberg | `md1844.p186-187.kamensky~C1.10` | "идучи въ замкѣ колонны Графа Ланжерона, къ Сокольницу" | `stutterheim1806de.p64.kamensky-order` | "als Reserve auf der Anhöhe standen" | On the II Column's way from Pratzen to Sokolnitz; how far along is not given |
| `kamensky@3` | 08:53, 0.6 km from Pratzeberg | `stut1806de.p63.kamensky` | "seinen linken Flügel an die Kirche des Dorfs [...] auf der Anhöhe Front gemacht hatte" | - | - | On the height, against Soult's right |
| `kamensky@4` | 09:30, 0.2 km from Pratzeberg | `kutuzov1951.p267.lieven-two-hours` | "на высоте при деревне Праце" | - | - | On the height by Pratzen, about two hours; that it is the Pratzeberg is this map's reading |
| `kamensky@5` | 10:30, 0.4 km from Pratzeberg | `kutuzov1951.p267.lieven-two-hours` | "на высоте при деревне Праце" | - | - | On the height by Pratzen, about two hours |
| `kamensky@7` | 13:15, 0.5 km from Hostieradek | `kutuzov1951.p266-267.ryazhsk-from-start` | "держал позицию свою у подошвы гор до самого вечера" | `schoenhals1873.p162-163.two-hours` | "die Brigade Kamenskoi über Augezd zurück" | At the foot of the Pratzen heights; on the side toward Hostieradek, as Mikhailovsky-Danilevsky has Kutuzov go with it |
| `prz@0` | 04:00, 0.5 km from Pratzen village | `stutterheim1806de.p38.iii-iv-columns-1dec` | "stellte sich auf den Anhöhen rechts von diesem Dorfe" | - | - | Heights right of Pratzen, read here as north; 0.5 km from the village |
| `prz@2` | 08:00, 0.8 km from Sokolnitz | `mikhailovsky1844.p180.castle-wimpffen-reserve` | "вытѣсненные изъ замка Французы" | - | - | At the Sokolnitz castle, from which it drove the French |
| `prz@4` | 09:30, 0.8 km from Sokolnitz | `mikhailovsky1844.p198-199.sokolnitz-both-banks` | "Пржибышевскій овладѣлъ Сокольницкимъ замкомъ" | - | - | At the Sokolnitz castle, both sides of the brook |
| `prz@8` | 14:30, 1.2 km from Kobelnitz | `schoen.p167.kobelnitz-ice` | "gegen den Teich von Kobelnitz gedrückt" | - | - | Between Sokolnitz and the Kobelnitz pond |
| `milo@0` | 04:00, 0.9 km from Stare Vinohrady | `stutterheim1806de.p38.iii-iv-columns-1dec` | "in zwey Linien hinter der dritten Colonne" | - | - | Behind the III Column's camp by Pratzen; how far is not given |
| `milo@2` | 08:00, 0.4 km from Pratzen Heights | `schoenhals1873.p161.iv-column-march` | "die Spitze der vierten erreichte den verlassenen Lagerplatz" | - | - | From its camp to the III Column's, by Pratzen, between eight and nine |
| `milo@3` | 08:45, 0.5 km from Pratzen village | `stut.p60-61.nine-pratzen` | "die 4te Colonne langte auf dem Terrain an" | - | - | The III Column's camp ground by Pratzen, about nine |
| `milo@4` | 09:30, 0.6 km from Pratzen Heights | `stut.p66.two-hours` | "Gefecht auf den Anhöhen bey Pratzen dauerte ungefähr zwey Stunden [...] Die 4te Colonne" | - | - | On the heights by Pratzen, about nine to eleven; the point, east of the village, is this map's |
| `milo@9` | 17:00, 1.7 km from Austerlitz | `mikhailovsky1844.p204-205.kienmayer-augezd-dusk` | "остатки 4-й колонны были между Аустерлицомъ и Крженовицомъ" | - | - | Between Austerlitz and Krzenowitz at dusk |
| `kollo@0` | 04:00, 1.5 km from Stare Vinohrady | `stutterheim1806de.p38.iii-iv-columns-1dec` | "in zwey Linien hinter der dritten Colonne" | - | - | Behind the III Column's camp by Pratzen, at the column's end |
| `kollo@4` | 10:15, 0.6 km from Pratzeberg | `stut.p66.two-hours` | "Gefecht auf den Anhöhen bey Pratzen dauerte ungefähr zwey Stunden [...] Die 4te Colonne" | - | - | On the heights by Pratzen, about nine to eleven; it names the column, whose rear his Austrians were |
| `kollo@5` | 10:30, 1.0 km from Pratzen Heights | `stut.p66.two-hours` | "Gefecht auf den Anhöhen bey Pratzen dauerte ungefähr zwey Stunden [...] Die 4te Colonne" | - | - | On the heights by Pratzen, about nine to eleven; it names the column, whose rear his Austrians were |
| `kollo@9` | 17:00, 1.2 km from Austerlitz | `mikhailovsky1844.p204-205.kienmayer-augezd-dusk` | "остатки 4-й колонны были между Аустерлицомъ и Крженовицомъ" | `stutterheim1806de.p66.iv-column-hodiegitz` | "in die Position bey Hodiegitz und Herspitz" | Between Austerlitz and Krzenowitz at dusk; it names the column |
| `lich@0` | 04:00, 0.3 km from Pratzen Heights | `stutterheim1806de.p38.iii-iv-columns-1dec` | "hinter welcher sie sich unter den Anhöhen aufstellte" | - | - | Behind the III Column's camp by Pratzen, below the heights |
| `lich@5` | 10:30, 0.3 km from Blasowitz | `stut.p56-57.blasowitz-guard` | "auf die Anhöhen bey Blasowitz und Krug [...] kam auch der Fürst Johann Liechtenstein" | - | - | At Blasowitz, beside the Grand Duke |
| `lich@8` | 14:30, 1.1 km from Krzenowitz | `stutterheim1806de.p67.cavalry-till-nightfall` | "am Fuße der Anhöhe von Pratzen zwischen diesem Dorfe und dem Dorfe Krzenowitz" | `mikhailovsky1844.p204-205.kienmayer-augezd-dusk` | "конница Князя Лихтенштейна и остатки 4-й колонны были между Аустерлицомъ и Крженовицомъ" | The foot of the Pratzen heights toward Krzenowitz, until nightfall |
| `lich@9` | 17:41, 1.3 km from Austerlitz | `stut.p71.bagration-six` | "die Anhöhen vorwärts dieser Stadt noch besetzt hielt" | - | - | The heights in front of Austerlitz at six |
| `bag@0` | 04:00, 0.5 km from Posoritz post house | `stutterheim1806de.p58.p70.posthaus` | "von dem Posorsitzer-Posthause vorwärts gerückt" | - | - | By the Posoritz post house, from which he advanced |
| `bag@5` | 10:30, 0.2 km from Brünn–Olmütz highway | `stutterheim1806de.p58.p70.posthaus` | "die Anhöhen bey Dwaroschna zu besetzen gesucht" | - | - | Toward the heights by Bosenitz (Tvarožná), which he tried to take; 0.8 km short of the village |
| `bag@8` | 14:30, 0.9 km from Posoritz post house | `schoenhals1873.p165-166.bagration` | "zwischen Rausnitz und dem Posoržitzer Posthause liegenden Anhöhe" | `stut.p71.bagration-six` | "zog er sich auf die Anhöhen bey Rausnitz" | The height between the post house and Rausnitz |
| `bag@9` | 18:00, 0.9 km from Austerlitz | `stut.p71.bagration-six` | "stellte sich der Fürst Bagration hinter Austerlitz" | `schoenhals1822.p298.neudorf` | "Bagration vor Austerlitz" | Behind Austerlitz at six |
| `rg_inf@0` | 04:00, 0.2 km from Krzenowitz | `stutterheim1806de.p39.guard-camp-1dec` | "mit dem linken Flügel gegen Krzenowitz" | - | - | The heights in front of Austerlitz, the left toward Krzenowitz, where it is drawn |
| `rg_inf@6` | 11:15, 0.6 km from Stare Vinohrady | `segur1873.p467-469.une-heure` | "la Garde d'Alexandre s'avançant en masse pour l'en chasser" | `stutterheim1806de.p68-69.guard-line` | "auf den Anhöhen vorwärts von Blasowitz stehen blieben" | Coming up onto the plateau |
| `rg_inf@7` | 13:30, 0.6 km from Krzenowitz | `stutterheim1806de.p69.guard-rally-krzenowitz` | "indem es gegen Krzenowitz marschirte" | - | - | On its retreat toward Krzenowitz |
| `rg_inf@8` | 14:30, 1.2 km from Krzenowitz | `kutuzov1951.p259.guard-austerlitz-height` | "для занятия впереди его лежащей высоты" | `kavalergard1851.p61-64.walkmuehle-dusk` | "держаться на мѣстѣ до сумерекъ, и разставивъ вдоль оврага пикеты" | The height in front of Austerlitz |
| `rg_inf@9` | 17:00, 1.2 km from Austerlitz | `kutuzov1951.p259.guard-austerlitz-height` | "для занятия впереди его лежащей высоты" | `md1844.p205-206.dusk` | "гвардія была позади Аустерлица" | The height in front of Austerlitz, until near midnight |
| `rg_cav@6` | 11:15, 0.6 km from Stare Vinohrady | `segur1873.p467-469.une-heure` | "au sommet de ce plateau dominateur [...] l'attaque de la Garde à cheval d'Alexandre commença" | `stutterheim1806de.p68-69.guard-line` | "auf den Anhöhen vorwärts von Blasowitz stehen blieben" | At the plateau's top, before Napoleon; he has it after one |
| `rg_cav@7` | 13:12, 0.4 km from Krzenowitz | `stutterheim1806de.p69.guard-rally-krzenowitz` | "indem es gegen Krzenowitz marschirte" | - | - | On its retreat toward Krzenowitz, covering the infantry |
| `rg_cav@8` | 14:30, 1.6 km from Krzenowitz | `kutuzov1951.p259.guard-austerlitz-height` | "для занятия впереди его лежащей высоты" | `kavalergard1851.p61-64.walkmuehle-dusk` | "держаться на мѣстѣ до сумерекъ, и разставивъ вдоль оврага пикеты" | The height in front of Austerlitz |
| `rg_cav@9` | 17:00, 0.8 km from Austerlitz | `kutuzov1951.p259.guard-austerlitz-height` | "для занятия впереди его лежащей высоты" | `md1844.p205-206.dusk` | "гвардія была позади Аустерлица" | The height in front of Austerlitz, until near midnight |

## Without a reading: lowered to C

No reading in the registers puts these in the area where they are drawn, and their dossier says "No source is named for this position". By the rule
of decision 272 (a) such a position is C, not B. The owner decided so on 24 December 2026 ("Go with your recommendations re questions"): **all 14 are graded C.** Only the grade
changed then; no point, hour or sentence moved.

Six of them stood where the readings speak against it. They were corrected later the same day, on the owner's word ("Yep go for it - implement any other questions or decisions too"):
the last section of this page has each. Eight positions are left without a reading for the place where they are drawn:

| Position | Why no reading gives its area |
|---|---|
| `friant@3` | Only one brigade is placed. Davout's no. 127 has Heudelet's at Telnitz at half past nine; the division was ordered to Sokolnitz (nos. 127, 130) |
| `dhautpoul@5` | No reading places it at this hour |
| `dhautpoul@7` | Schönhals has its attack at Krug and Holubitz; the point was 1.8 km south of Krug. Moved on 28 December 2026 to the infantry's left, after Thiers and Sokolov (S16.1 to S16.3); still C, since neither is near the event |
| `dhautpoul@9` | Mikhailovsky-Danilevsky has Murat within sight of Rausnitz at dusk; the point is by neither Rausnitz nor the road to it |
| `ahq@9` | Mikhailovsky-Danilevsky has him at dusk on the way to the road to Hungary with the two regiments (S9.5), and gives neither the road nor how far they had come. The point, on the left bank of the Litava short of Waschan, is this map's |
| `milo@6` | Only a destination is given: Austerlitz (his own report), Waschan (Stutterheim). No reading names a place on the way |
| `kollo@6` | Schönhals has the Allies re-form in the vineyards on the far slope, and names neither the place nor these troops; Stutterheim sends the column to Waschan |
| `kollo@8` | The one reading that fits, between Austerlitz and Krzenowitz, is of dusk (`kollo@9`); at this hour Stutterheim has the column gone to Waschan and Hodiegitz |

How they were judged: 57 had been read before (`docs/final-stage4-evidence/grades-review.md`, `grades.md`) and their readings were gone through again on the
register's quotations. The other 55 had never been judged: two independent readers judged them from the registers alone, without the map's own
reasoning, and each answer was then checked against the quotation. Where they and this task's own reader differed, the page was read again or the stricter
answer kept. One page gave more than its register entry had: Schönhals's p. 158 places Kellermann, Nansouty and d'Hautpoul at dawn (S9.4, new).

## The six corrected, and what went with them

24 December 2026, the owner's word. Each point below is this map's; what a reading gives is the area.

| Position | Was | Is | Why |
|---|---|---|---|
| **c_gren@6** | [254,223], C, 11:15, across the brook, 1.3 km east of Puntowitz | [186,223], B, 12:00, on the rise west of the brook, 0.9 km from Puntowitz | Ségur led the grenadiers there on the Emperor's order and was back with him about noon (C3.10) |
| **c_gren@8** | [248,345] | [258,325], B as before | Follows from it: the division has 1.2 km further to come since one o'clock. Still "on the march to Augezd" (S7.12) |
| **guard_inf@9** | [286,249], C, by Pratzen | [281,336], B, on the slope 1.2 km north of Augezd | Mikhailovsky-Danilevsky has the Guard at dusk in Soult's second line near Augezd (C2.12), and on the march there with the Emperor (S7.12). **Disputed**: Coignet has it sleep on the Russian Guard's morning position (C3.13), Ségur has it left on the plateau (C3.12). Of the readings only Mikhailovsky-Danilevsky's names the place at dusk, in the sentence that places the corps round it; the dossier names Coignet beside it |
| **ahq@6** | [404,220], C, by Krzenowitz | [333,305], B, at the foot of the heights, 0.3 km from Hostieradek | Mikhailovsky-Danilevsky, 1846, p. 253 (S8.11); Kutuzov's report (C2.c3) and letters (C1.28, C1.c2) |
| **ahq@8** | [454,190], C, 1.2 km east of Krzenowitz | no position of its own: he stays at the foot of the heights until half past three | The same. The hour is his report's; his letters of June 1806 say evening, and the dossier says so |
| **ahq@9** | [480,148], C, before Austerlitz | [452,236], C, on the left bank of the Litava, short of Waschan | At dusk on the way to the road to Hungary (S9.5). The way drawn is the road the I Column had come by on 1 December (S7.21): an inference |
| **buxhowden@9** | [280,429], C, by the Satschan mere, over the ice | [372,314], B, on the left bank of the Litava, 1.0 km from Hostieradek | At dusk past Augezd with two battalions, along the left bank toward Austerlitz (S7.35) |
| **kamensky@6**, **@7**, **@8**, **@9** | [305,279] "broken", [371,254], [397,221], east toward Krzenowitz, C | `@6` [326,306] (first [327,301], on the outline of the heights itself: see below), B, at the foot of the heights until half past three; `@9` [446,244], C; `@7` and `@8` no longer positions | The readings that place Kutuzov place these two regiments with him. **Disputed**: Schönhals has the brigade back over Augezd (C1.20), named in the dossier. Since 29 December 2026 the place at the foot is `@7`, left for at 12:45 and not from 10:30: Langeron, who was with the brigade, has it hold out on the heights until about half past twelve and then go back to Kutuzov by Hostieradek (S17). The point is the same |
| **lang@9** | [284,378], C, 0.4 km west of Augezd | [283,466], C, 1.0 km south-east of Satschan, over the dam | The French held Augezd; what was left of the II Column went back with Dokhturov by the dam (S7.33). Langeron himself was with Buxhowden (S7.35), and the dossier says so. Moved again on 29 December 2026, by the owner's word: [334,404], C, 1.5 km from Augezd beyond the Litava, through the canals by the village, as Langeron's own report and memoirs have it (S18.3, S18.4) |

**One point moved again the same day.** GitHub's visual check showed that `kamensky@6`, first drawn at [327,301], lay 1.4 m inside the outline by which the map counts who is on the heights (`PLATEAU_POLY`). The dossier said "the foot of the heights"; the derived figure still counted the brigade's 4,250 men up there, until about half past three. The ground says the same as the readings: about 320 m on the crest, 228 m at that point, 190 to 220 m by the Litava. The point is now [326,306], 160 m further down, 108 m outside the outline, 225 m high, and as far from Hostieradek and from Kutuzov's as before. `sim-test.js` holds every position whose own text says "foot of the heights" off them.

177 positions are plotted now (179 before): A 1, B 119, C 57.

## The battle's evening: four more, and what went with them

30 December 2026, the owner's word. Each point is this map's; what a reading gives is the area.

| Position | Was | Is | Why |
|---|---|---|---|
| **bag@9** | [414,13], C, by the Rausnitz road, 17:00 | [533,119], B, behind Austerlitz, 18:00 | Stutterheim's hour and place (C2.20); the order, S19.1 and S19.2. **Disputed**: before the town in Schönhals (S19.3), who has him set off only at six (C2.25) |
| **dok@9** | [276,458], C, by Satschan, 17:00 | [285,468], B, on the heights beyond the dam, 16:10 | Stutterheim, who was there (S7.37); his Neuhof taken to be Neudorf, today's Nesvačilka (S19.3, S19.4) |
| **kienmayer@9** | no position of its own | [279,455], B, between Dokhturov and the dam | The left's cavalry on the height before Neudorf, to cover the others (S19.3) |
| **lich@8** | [437,129], C, 2.2 km north of Krzenowitz | [382,206], B, at the foot of the Pratzen heights, until nightfall | Stutterheim (S7.31). **Disputed**: between Krzenowitz and Austerlitz at dusk in Mikhailovsky-Danilevsky (S7.35) |

`lich@9` keeps its place; it is reached at 17:41, not at 17:00, since the cavalry holds until nightfall.

178 positions are plotted now: A 1, B 123, C 54.

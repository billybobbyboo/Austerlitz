# The Austerlitz map against everything else: competitor audit and forecast

2 January 2027. Documents only: nothing on the page changed. Your map was judged on the public build of that morning, `main` at `5863793` (md5 `86b51ecc6d4523f1685ca7b335852f45`). #148 has merged since; it withholds four texts under "Whose eyes?" and changes nothing compared here.

Beside it: [the catalogue](catalogue.md), every product, film, game, app, museum and source found, with its address, its evidence and the searches that found nothing; and the sheet below.

![Your map today and as prototyped, beside twelve rivals](side-by-side.jpg)

*Top row: this map today and the two roadmaps' prototypes. Below: screenshots taken on 2 January 2027 for comparison; each picture belongs to the maker named above it.*

## 1. The verdict

**Your map is the best-evidenced interactive reconstruction of Austerlitz I could find. It is not the best-looking, nor the easiest to understand, and it is no longer alone.** Eleven other interactive reconstructions of this battle were seen working in a browser, and a twelfth would not run on my machine. Most appeared or were updated in the last three months of 2026. One of the strongest went online on 1 January 2027.

- **Today:** you win on evidence, command and depth of explanation. You lose on picture, on the first five minutes, on sound, and on the truth of the ground.
- **After both roadmaps:** you should lead overall as a reconstruction of this battle. You would still be beaten on beauty, sound, unit detail and breadth.
- **The biggest gap is in neither roadmap:** your ground is a fitted model, while most of the new rivals use real elevation data directly (section 5).

## 2. How it was done

Seven researchers ran well over 250 searches in a dozen languages. They opened the live products in a real browser, clicked through them and took pictures. I then opened the strongest rivals, measured one rival's data, and looked at your map fresh before reading any of their notes.

**What this cannot tell you**

- "Every single source online" is not reachable. Reddit, itch.io, Product Hunt, Gallica, Britannica, the Internet Archive and others blocked us in whole or part. X was not searched directly.
- Paid apps, headsets and games were not run. They are judged from their stores and makers' pictures.
- Nothing ran on a real graphics card or phone, so I say nothing about smoothness. Sound was not heard.
- Nobody checked the rivals' positions against primary sources. A claim that a rival is "better documented" means what it cites, not that it is right.
- No visitor was watched. Every judgement about what people understand is mine.

## 3. Direct rivals: interactive Austerlitz

| product | what it is | better than yours | worse than yours | better overall |
|---|---|---|---|---|
| [Battles](https://danefroelicher2.github.io/Battles/battle.html?b=austerlitz) (danefroelicher) | 3D, continuous 07:00 to 16:30, about 67 formations, 27 moments, 31 battles; repository created 1 January 2027 | picture, directed camera, placed sound, live losses, brigades, 2 MB download, phone layout | no source or doubt shown on the battle screen; losses counted to the man without saying they are estimates; no command view or plans | **Theirs** for a casual visitor. **Yours** for anyone who asks "how do you know?" |
| [Battles](https://battles.hatethespurs.com/austerlitz/) (hatethespurs) | painted 3D at eye level, 8 chapters, 14 sources, a section on what historians dispute | the most beautiful Austerlitz on the web; plain words | never shows the whole field; few units; nothing sourced claim by claim | **Theirs** as an experience. **Yours** as a map |
| [Battle Atlas](https://battle-atlas.johnna1203600.chatgpt.site/#austerlitz) (nathanpljohnson) | 3D relief, 40 units, 9 steps | footnotes inside the sentence, a confidence badge per moment, "Historians differ" in plain sight, period maps on the ground | steps, not a clock; no soldiers; no command view | **Yours**, but it explains its honesty more simply |
| [Battle Replay](https://hieuthunhat.github.io/napoleonic-battlefield-simulator/?battle=austerlitz) (hieuthunhat) | 2D pixel art, 164 units down to battalions, 71 sourced events | unit detail, more events, source visible without a click, traced from the 1820s cadastre | no 3D, hard to read, poor on a phone | **Yours** overall. **Theirs** on unit detail |
| [Orbiseum](https://orbiseum.com/#austerlitz-3d) | old map draped on real relief, 11 phases, 110 battles | instant legibility, sound, several languages, breadth | about 18 counters, popular sources only, its own stated map error averages 230 m | **Yours** on this battle |
| [Battlefield Atlas](https://battlefieldatlas.app/#austerlitz1805) | 399 battles, 9 stages here, self-score 70/100 | breadth, one score anyone grasps, photographs, corrections log, found first by search | modern motorway and airport under the armies; slabs; no clock | **Yours** on this battle |
| [Moving Polygons](https://www.movingpolygons.com/map/chrisjager/the-battle-of-austerlitz-1805) | flat parchment map, 54 blocks, 27 November to 4 December | the week around the battle, villages coloured by holder, embed and video export | no relief, no unit dossiers, no doubt per claim | **Yours** |
| [Atlas at hand](https://atlasathand.com/) | top-down relief, 13 moments | the villagers, the dead, the morning after | dull picture, few units | **Yours** |
| [History Explorer](https://abdsam94.github.io/historyExplorer/replay/index.html#austerlitz), [HistoryMaps](https://history-maps.com/battlemaps/battle-of-austerlitz-1805), [Battle Catalogue](https://battles-theta.vercel.app/Austerlitz.html) | small 3D pieces | narration; an existing audience | weak ground, few units | **Yours**, easily |
| [battlefield-web](https://bennithevrtester.github.io/battlefield-web/) | claims 161,316 soldiers, for headsets too | scale, if it works | **not seen**: the battle failed on my machine | unknown; open it on a real graphics card |

**The rival closest to your method, measured.** Battle Replay holds 6,926 unit positions in time against the 183 placed entries I count in your `data.js`. But 6,114 of its positions (88%) are marked "estimated" and 71 "documented". Of its 71 events, 61 cite one witness, Stutterheim. Your register holds more than 600 readings from French, Austrian and Russian accounts, and 126 of your 767 statements show a dispute. Yours is the stronger history. Theirs is the finer grain.

**Be honest about your own grades too.** By my count of `data.js`, 1 of the 150 entries that carry their own grade is an A, 107 are B and 42 are C. That is a strength, because you say so; it also means that no reconstruction here, yours included, knows exactly where most units stood.

## 4. The rest of the field

| field | strongest | who is better, and why |
|---|---|---|
| Any battle in a browser | [The Battle Atlas](https://thebattleatlas.com/) (Gettysburg, 3 July: individual soldiers, regiments, a one-second clock, sound) | **Theirs** on picture and spectacle, by a wide margin. About 312 MB to load. **It lists Austerlitz as planned** |
| | [Gettysburg, July 1863](https://gettysburg-1863.vercel.app) | **Theirs** on picture; an 11-minute film on rails |
| | [Project '44](https://map.project44.ca/) | **Theirs** on scale and primary documents beside the unit; daily steps, mostly flat |
| | [kassen-map.jp](https://kassen-map.jp/battles/sekigahara/) | **Level or ahead** on your signature idea: source and doubt per unit, error in metres, one button that switches the whole field between two historians. Few units, little movement |
| Waterloo | [Waterloo sightlines](https://waterloo-sightlines.netlify.app) | **Theirs** at telling one evidence-based story ("could Napoleon see the Prussians?"); one question only |
| | [Theatre of War](https://hatsu57.github.io/theatre-of-war/) | **Theirs** on spectacle; a toy board, not the field |
| Trafalgar | [Trafalgar 1805](https://trafalgar-1805.devbyfedor-dev.workers.dev) | **Theirs** on art direction; a guided film, unfinished |
| Games | Scourge of War: Remastered with its Austerlitz mod; Total War: Napoleon; Lines of Battle; HistWar; WDS Campaign Austerlitz | **Theirs** on men, sound, fighting, battalions. **Yours** on what really happened: in a game, history stops at the first order |
| Film | Epic History (6.65 million views); Grand Maneuver (best real-terrain picture of this battle); Musée de l'Armée | **Theirs** at telling the story and at reach. None can be explored or checked |
| On site | Slavkov castle's 2026 exhibition (projected relief model, real fog) | **Theirs** as an experience; not online |
| Sources | Goetz (2005), Stutterheim (1807), the 1806 plans, the military surveys and cadastre | **Better evidence than any reconstruction**, yours included. You depend on them; you do not compete with them |

**What I found in no other Austerlitz reconstruction:** what each headquarters could see and know minute by minute, both armies' plans set against the day, a dossier for every formation, and a claim word on every statement together with a graded position. The single idea "we label uncertainty" is no longer unique.

## 5. The gap neither roadmap closes: the ground

Your sources sheet says it plainly: the relief is fitted to twelve surveyed heights and adjusted to elevation data. In `world.js` it is a set of smooth mounds plus small random variation. Over the battle's centre, half the drawn ground lies within about 10 m of today's elevation data, and the worst point is about 50 m off. The Pratzeberg itself stands only about 115 m above the Goldbach.

Battles, hatethespurs, Battle Atlas, Battle Replay, Orbiseum and Battlefield Atlas all build on real elevation tiles. So do several films; one uses the Czech laser survey.

The same is true of the water. Your own study (#146) found Girzikowitz, Kobelnitz and Telnitz on the wrong bank of the drawn Goldbach, and the Kobelnitz pond missing. At least four rivals already draw that pond. #149 redraws the Goldbach and adds the pond; nothing planned replaces the relief.

For a project that puts historical and geographic truth first, this is the one place where weaker rivals are ahead on your own terms.

## 6. Scorecard

Out of ten, **my judgement, not a measurement**. "After" assumes every pull request of both roadmaps is built, you say yes to their decisions, and the streams are finished.

| | evidence and honesty | depth of the battle | truth of the ground | picture | first five minutes | ease of access | plain average |
|---|---|---|---|---|---|---|---|
| **Yours today** | **9.5** | **8** | 5.5 | 5 | 4.5 | 7 | **6.6** |
| **Yours after both roadmaps** | **9.5** | **8** | 7 | 7 | 7 | 8 | **7.8** |
| Battles (danefroelicher) | 3 | 7 | 7 | 7.5 | 8.5 | 8.5 | 6.9 |
| Battle Atlas (nathanpljohnson) | 8 | 5.5 | 6.5 | 5.5 | 7 | 8 | 6.8 |
| Moving Polygons | 5.5 | 6 | 5 | 6.5 | 7.5 | 9 | 6.6 |
| Battles (hatethespurs) | 5 | 3 | 5.5 | 8.5 | 8.5 | 8 | 6.4 |
| Orbiseum | 4 | 4.5 | 6 | 7 | 8 | 9 | 6.4 |
| Battlefield Atlas | 6.5 | 4.5 | 5 | 5.5 | 7.5 | 8.5 | 6.3 |
| Atlas at hand | 6 | 5.5 | 6.5 | 4.5 | 6.5 | 7.5 | 6.1 |
| Battle Replay | 7 | 8.5 | 7.5 | 4 | 4 | 4 | 5.8 |

Read the columns, not the average. An average treats history and download size as equals, and your project does not. By your own order of priorities you are first today. By a casual visitor's, you are not.

## 7. Forecast: how much better will it be?

**The interface roadmap is the larger gain.** It attacks what hides your strength. Measured on the prototype, 08:45 to 09:05 under Play:

| | today | prototype |
|---|---|---|
| names on the map, typical | 40 | 8 |
| names that jump, a second | 6.1 | 0.7 |
| names that appear or vanish, a second | 13.4 | 1.1 |
| how far the eye stands off during the climb (units of 63 m) | 130, backing away to 200 | 105, steady |

By the audit's own test, seven of today's eight phase views miss the middle of the fight; the plan makes that a pass condition. I expect the first five minutes to go from your weakest column to a respectable one: from about 4.5 to 7. Not higher, because the page still asks a newcomer to read and choose, while rivals simply play.

**The graphics roadmap is a clear step, not a leap.** Narrow fields, darker streams, roofs, bare trees, marching columns and better light take the picture from about 5 to 7. In the study pictures the land starts to look like farmland. The figures stay simple blocks, and the best rivals stay ahead on beauty.

**What will not change:** the evidence (already the best), unit detail, languages, breadth. Sound is explicitly cut from the plan.

**Overall:** about one point in ten on my scale, or 15 to 20 per cent. To you it will look like more, because the gain falls where the map is weakest. The roadmap's own estimate is 25 to 38 working days for one engineer, two steps of which are already merged.

**How sure am I?** High on evidence staying first; medium on the interface gain, which no newcomer has tested; medium on the picture, which was seen only in still images.

## 8. When it is finished, will anything already available be better?

**As a complete, checkable, interactive reconstruction of Austerlitz: no, nothing I found today would be.** In parts, yes:

| if the question is | better than your finished map |
|---|---|
| Which is the most beautiful? | Battles (hatethespurs); Trafalgar 1805; The Battle Atlas |
| Which grips me in one minute? | Battles (danefroelicher), with sound |
| Which shows the smallest units? | Battle Replay; Scourge of War's mod |
| Which has the truest relief? | every rival on real elevation data |
| Which shows rival theories best? | kassen-map.jp |
| Which covers most battles? | Battlefield Atlas; Orbiseum |
| Which has the most viewers? | Epic History |
| Which should I visit? | Slavkov castle |

**The risk is time.** These rivals improve weekly. One builder made 31 battles that were live within hours of the repository opening (earlier private work is possible). A five-minute Austerlitz film took its maker 90 minutes of prompting and about $40, by their own account. I expect several free Austerlitz pages to beat yours on looks by the end of 2027, and one or two to come near it on sourcing. **Anyone can now copy how your map looks. Copying more than 600 checked readings would take months.** That is the lead to protect and to make visible.

## 9. What would change this forecast

You did not ask for a plan, so this is only what the comparison points to. None of it is in the two roadmaps, except that the disputes are partly covered by PR 8.

1. **Real elevation data in place of the fitted relief.** It removes the one weakness that touches your own first principles. It is a data task, and placed positions, sight lines and recorded limits would all need checking again.
2. **Show a dispute on the map.** Let one press move the units from one historian's version to another's.
3. **One sentence on the map giving its typical error in metres and minutes.** Several rivals have one; visitors understand it faster than A, B and C.
4. **Optional sound.** It is the plainest thing rivals have and you do not.
5. **Being found.** In our neutral searches Battlefield Atlas and Moving Polygons came up, and your project appeared only as a code repository, never as the live page.

## 10. Notes on the evidence

- Facts marked REPO in the catalogue come from a project's public repository, not from its live page.
- Battle Replay's figures in section 3 were counted in its public data files.
- The sources document that Battles (danefroelicher) links to on GitHub was read by one researcher and not again by me. It names mainly Wikipedia and popular sites, and says that exact brigade positions are estimated.
- Makers' own counts and dates are their claims unless marked SEEN.

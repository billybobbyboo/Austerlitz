# Catalogue: everything found for the competitor audit

2 January 2027. The working notes of seven machine researchers, lightly edited, with the evidence for [the report](README.md).

**How to read it.** SEEN: opened or measured. REPORTED: someone else's claim. REPO: read in a project's public repository. Picture files named here are working screenshots and are not included; the best sixteen are on [the sheet](side-by-side.jpg). The researchers judged your map from a written description, not by opening it; the report's comparisons are mine, made on the live page.

**Where the notes disagree, this holds.** The "stained glass" Battles whose address part 7 could not find is https://battles.hatethespurs.com/austerlitz/. Unit counts for the same product differ a little because each reader counted differently. Battlefield Atlas's switch between two reconstructions was seen on Waterloo, not on Austerlitz. Part 6's list of rivals was written before the others found Battles, Battle Atlas (nathanpljohnson) and Battle Replay. A "decision mode" that hides what a commander did not know exists on one personal site (hgvf War Atlas, no Napoleonic battle, described in part 5, not opened).



---

# 1. Austerlitz itself: digital, interactive, 3D, GIS, AR/VR and app products
Checked 2 January 2027. Screenshots in `shots/` (file names given). "Our map" = the map as described to the researcher.

**Marks.** SEEN = I opened it live and saw or counted it. REPORTED (who). REPO = read in a project's GitHub page, README or docs, not on the live site. JUDGEMENT = my own opinion or historical knowledge.
**Limits of my eye.** Everything was rendered by a software GPU (no graphics card): I can judge the picture, never the frame rate or the sound. Phone = 390 px wide window, not a real phone.

## Headline
1. The niche is no longer empty. **Nine live, free, no-install web reconstructions of Austerlitz** were opened or reached (A1-A7, B1, B2), and the best of them appeared in the last weeks of 2026. At least three are openly AI-built.
2. Two compete head-on: **"Battles" (danefroelicher2)** does our concept with more spectacle; **"Battle Atlas" (johnna…chatgpt.site)** does our *method* (footnotes in the sentence, confidence grades, "Historians differ").
3. **No rival found** combines continuous time + 3D + a source for each claim + a grade for each position. "What each headquarters could see and know" was found in none of the map products (one wargame has fog of war).
4. Art is a clear loss against battles.hatethespurs.com. Two rivals have sound; ours has none.
5. Searches found no Austerlitz StoryMap of substance, no battlefield model on Sketchfab, no battlefield AR app, no Fondation Napoléon animation.

## Quick table of the key rivals (all LIVE, opened by me)
| | units | time span | motion | ground, vertical scale | sources |
|---|---|---|---|---|---|
| A1 Battles | 67 + 3 commanders | 07:00-16:30 | continuous, 36 min | elevation tiles, 2.1x | one list, off the battle page |
| A2 Battle Atlas | 40 | 07:00-16:30 | 9 steps, animated between | elevation tiles, about 3x | footnoted per claim, confidence per moment and unit |
| A3 Battle Replay | regiment level, 216 tree rows incl. headings | 07:00-c.16:34 | continuous, 71 events | 2D shaded relief (GLO-30, REPO) | per event, 3 labels |
| A4 Battlefield Atlas | about 28 | 1 Dec eve - 6 Dec | 9 steps, animated between | Mapbox 3D, modern ground, scale not stated | per figure, accuracy score 70/100 |
| A5 Moving Polygons | 54 | 27 Nov - 4 Dec | 41 keyframes, interpolated | flat, no relief | list, no footnotes |
| A6 hatethespurs | about 1 figure per 50 men | 07:00-c.16:30 | continuous, 8 chapters | EU-DEM/SRTM, 5x | list, "historians disagree" section |
| A7 Atlas at hand | about 28 + named people | 1 Dec 21:00 - 3 Dec 10:00 | 13 moments, animated between | top-down relief shading (GLO-30) | one panel, estimated features listed |

---
## A. The seven key rivals

### A1. Battles: Austerlitz ("danefroelicher2")
- **URL:** https://danefroelicher2.github.io/Battles/battle.html?b=austerlitz (home https://danefroelicher2.github.io/Battles/)
- **Maker/date:** one person, "Dane"; notes dated 1 Jan 2027 (REPO), last push 2 Jan 2027, 0 stars (GitHub search). Free, English, desktop + phone. Home: ten generals, three battles each (SEEN). three.js (REPO).
- **Shows:** 3D terrain from Mapzen elevation tiles, hills 2.1x (SEEN, stated on the start card). **67 labelled formations + 3 commanders** (counted from the page's labels: brigades, some regiments such as 13th Light and 4th Line, artillery groups). **07:00-16:30, continuous**, 36 minutes at 1x, also 2/4/8x, scrub bar, **27 named moments**. One figure = 12 men, about 4x life size (SEEN); about 13,000 figures (REPO). Valley mist, cracked ice, villages, trees, field strips, smoke (SEEN).
- **User can:** orbit, swoop, follow the action, toggle arrows, names, clean view, sound; jump to a moment. Live strength and loss counters, "broken" tags, a red loss curve on the timeline (SEEN).
- **Sources:** none seen on the battle page; the home footer links one list (SEEN). It says course and order of battle rest mainly on Wikipedia and popular sites, and what is estimated, simplified or invented (REPO).
- **08:45-09:30 (SEEN):** strength: 08:45 Soult's divisions stand in column behind Puntowitz, 08:58 they go, 09:07 Davout at Telnitz, 09:20 the sun, 09:33 the uhlans: clear and well paced. Weakness: "Less than twenty minutes, sire" told as plain fact (A2 shows two versions). Weakness: losses counted to the man from 07:00 (374 French / 860 Allied "lost" at 08:45), with nothing on screen saying they are invented.
- **Ponds, 15:17 (SEEN):** strength: both ponds drawn; the card sets the Bulletin's 20,000 drowned against two or three bodies found. Weakness: Allied strength is down to 55,571, which follows the high loss estimate without saying so on screen.
- **Visual (d-dane-sheet.png, d-dane-sheet2.png, d-phones.png):** polished, cinematic interface; handsome from afar, soft ground up close; blocks from afar, men from near. Very good phone layout.
- **BETTER:** battle sound placed in space, a directed performance, individual fighting men, live losses, a library around it. **WORSE:** no source per claim, no grades, no command view, no plans, no dossiers seen.

### A2. Battle Atlas: Austerlitz ("Nathan")
- **URL:** https://battle-atlas.johnna1203600.chatgpt.site/#austerlitz.p0 (p2 = 09:00)
- **Maker/date:** one person; last push 6 Dec 2026 (GitHub search); three.js (REPO). Free, English. Eleven battles in tabs (SEEN).
- **Shows:** 3D relief from AWS terrain tiles, exaggerated about three times (SEEN, stated). **40 units** (24 French lettered, 16 Allied numbered, from its key). **07:00-16:30 in 9 moments: stepped**, with a play button animating between them. Roads and woods "illustrative"; the sun's real height and bearing for each moment; strength curve said to be an estimate (SEEN).
- **Sources: the best of all rivals (SEEN).** Numbered footnotes *inside sentences*; "Sources for this moment"; a confidence level per moment and per unit; "Historians differ" paragraphs; some 20 sources typed PRIMARY / OFFICIAL-HISTORY / SCHOLARLY / POPULAR (Stutterheim, Mikhailovsky-Danilevsky, Thiébault, Ségur, Marbot...); positions georeferenced from three West Point maps with the error stated (RMSE 245 m); a list of the units left out.
- **09:00 (SEEN):** strength: gives Soult's answer as twenty minutes (Thiébault) *and* ten (Ségur), "a reported anecdote"; gives the order as 08:00 or 08:30-09:00. Weakness: the moment is stamped HIGH CONFIDENCE while every one of Soult's attacking brigades is "position medium confidence" in the key.
- **Ponds, 15:30 (SEEN):** strength: dyke two abreast, Guard guns, 28-30 guns, 150 horses, two or three bodies, drowned "a few dozen to about 200", evidence weak. Error against its own text: Kienmayer's infantry blocks stand on the ice and his cavalry is a long column reaching the western tip of the Satschan pond, while the text has the cavalry covering from the hill between Telnitz and Menitz. Kobelnitz pond is a crude polygon.
- **Visual (d-nathan-0900.png, d-nathan-1530.png):** Osprey-style blocks, readable; plastic relief, overlapping timeline labels, colliding numbers on the chart. Usable on a phone.
- **BETTER:** footnote numbers in the sentence and a per-moment "Historians differ" are quicker to grasp than a separate trail; states its georeferencing error. **WORSE:** nine stills, no soldiers, about 5,000 French sabres and both artillery reserves missing (it says so), no command view.

### A3. Napoleonic Battle Replay: Austerlitz ("hieuthunhat")
- **URL:** https://hieuthunhat.github.io/napoleonic-battlefield-simulator/?battle=austerlitz (`&t=120` = 09:00)
- **Maker/date:** one person; last push 18 Dec 2026 (GitHub search). Free, English. Also Waterloo and Borodino (REPO).
- **Shows:** 2D pixel-art map with shaded relief, no 3D view. **Regiment and battery level, the finest detail found:** 216 rows in the order-of-battle tree after opening two levels (SEEN, includes headings). **07:00 to about 16:34, continuous**, four speeds, scrub, **71 events** (SEEN). Strengths tick (French 75,400 of 76,287 at 09:00). Zoom from blocks to figures; one figure = 25 men (REPO).
- **Sources: per event, with a label.** SEEN count: 49 DOCUMENTED, 21 RECONSTRUCTED, 1 ESTIMATED, each with a full reference (Stutterheim, Duffy, Goetz, Nafziger after Alombert and Colin, Marbot, Thiébault...).
- **09:00 (SEEN):** strength: Monakhtin's advance guard in Pratzen and Kutuzov's surprise, from Stutterheim. Weakness: its text says the valleys are full of mist, the map shows none. Weakness: summer-green land on 2 December.
- **Ponds, 15:30 (SEEN):** blue open water, no ice. The 15:26 event is stamped DOCUMENTED though its own text calls part of it "(estimated)". Strength: O'Reilly's horse under the Guard's light artillery at 15:50.
- **Visual (d-hieu-0900.png, d-hieu-0900z.png):** charming, cluttered; labels like "2nd Division" without the corps; **unusable on a phone** (d-phones.png). Period marches as chiptune.
- **BETTER:** unit detail, number of dated events (71 against our 30), the source box beside the running event. **WORSE:** no 3D, no phone, no atmosphere, no analysis.

### A4. Battlefield Atlas: Austerlitz
- **URL:** https://battlefieldatlas.app/#austerlitz1805 (article https://battlefieldatlas.app/battles/austerlitz1805/)
- **Maker/date:** Ronnie Adkins, TV host, who also narrates; "beta"; change log from 9 Nov 2026 to 1 Jan 2027, 399 battles (SEEN). Free; optional $39 a year, $4.99 a month or $199 founder (229 of 250 places left) to vote on new maps. iOS/Android "on the way". English.
- **Shows:** Mapbox 3D terrain on **today's** street or satellite map. About 28 blocks (my count, stage 1). **9 stages, 1 December evening to 3-6 December: stepped**, moves animated. Arrows and ghosts of earlier positions, 44 pinned photos and period plans, weapons tab, narrated fly-through (https://www.youtube.com/watch?v=fUWa8vhy0Js; views not read, YouTube refused).
- **Sources (SEEN):** **accuracy 70/100** in four published parts (sources 28/40, fixed points 24/30, movement 12/20, corroboration 6/10); approximate places marked; each strength and loss figure referenced; no footnotes in the stage story.
- **08:45-09:30 (SEEN):** two overlapping stages, "about 7 to 10" and "about 8:30 to 11": you cannot see who was where at 09:00. Good hedging ("reportedly") on the Soult exchange.
- **Ponds (SEEN, d-ponds-sheet.png):** text excellent (Bulletin = propaganda, pond drained 8-12 December, Žatčany school chronicle). But the 1805 ponds are off by default: Allied blocks stand on modern fields until "In 1805" is pressed. Motorway and airport cross the field; Russians and Austrians share one red, told apart by a small flag.
- **BETTER:** catalogue, period plans and photos on the ground, narrated film, one public score a layman understands, KMZ downloads (advertised), teacher pages, active corrections. **WORSE:** modern ground, few blocks, no clock, no soldiers; up close the blocks are giant slabs (d-ba-unit.png).

### A5. Moving Polygons: The Battle of Austerlitz, 1805
- **URL:** https://www.movingpolygons.com/map/chrisjager/the-battle-of-austerlitz-1805 (article https://www.movingpolygons.com/blog/battle-of-austerlitz-map-1805)
- **Maker/date:** "chrisjager"; article 29 Nov 2026, map updated 23 Dec 2026; **189 views** (SEEN). Free, English; embed, MP4 export, "make your own version".
- **Shows:** parchment map with drawn soldiers on **54 unit blocks** at "researched frontage and facing". **27 Nov to 4 Dec 1805, 41 keyframes** (mostly half-hours on 2 December), 80 events, plays in 46 seconds, interpolated between. Czech DMR 5G lidar served only to rebuild the ponds: **tilting shows no relief at all** (SEEN, d-mp-tilt.png).
- **Sources (SEEN):** list (Stutterheim, Goetz, Duffy, Chandler, Colin, Bodart, Sokolov, Wikipedias), "a fact-check corrected 102 points", open questions and "about half an hour either way" stated; no footnotes per claim.
- **08:45-09:30 (SEEN, d-mp-0900.png):** strength: 08:30, 09:00, 09:15, 09:30 are separate frames, and Telnitz changes hands four times 07:15-09:15: the best village chronology found. Weakness: no place names on the map; soldiers hide the ground.
- **Ponds (SEEN):** column on the dyke between two ponds; article gives two drowned Russians, 180 horses, 18 guns and a second local count.
- **BETTER:** the week around the battle up to the armistice, villages coloured by holder, Napoleon's own ride, embed and video export, instantly readable on a phone. **WORSE:** flat, no dossier per unit, no analysis.

### A6. Battles: Austerlitz (hatethespurs.com)
- **URL:** https://battles.hatethespurs.com/austerlitz/
- **Maker/date:** hatethespurs, built with Claude Code (GitHub pull request page); merge date not recorded. Free, English, desktop + phone. Ten battles, each in another art style (SEEN).
- **Shows:** painted 3D **among the men**; ground from EU-DEM/SRTM drawn **five times** too tall (SEEN, stated). One figure = about 50 soldiers; about 70,000 French and 66,000 Allies. **07:00 to about 16:30, continuous, eight chapters**, about 2 min 40 s (pull request page). Mist, low sun, smoke, dead, prisoners, breaking ice.
- **Sources (SEEN):** list with a line on each (Stutterheim, Holland Rose on the ice, Napoleon Series...) and a good "What historians disagree about"; nothing per claim.
- **08:45-09:30 (SEEN):** the scene becomes stylised cut glass with a giant sun: memorable, but not a map; it admits the slope is steeper than real and the clearing of the mist "is our guess". JUDGEMENT: French line infantry in bicornes is right for 1805; the modern vertical tricolours of the glass scene are not.
- **Ponds (SEEN, d-last.png):** 20,000 called false, Castle's about 200, "a few dozen groups crossing and most getting over". Small fault: "Half past four" shown at 4:05 pm.
- **Visual (d-hts-sheet.png):** **the most beautiful Austerlitz I found on the web**: illustration, human scale, emotion.
- **BETTER:** art direction, emotion, plain words ("Napoleon wants / The Allies want"). **WORSE:** you never see the whole field; no map, no unit cards, cut-out figures, limited camera.

### A7. Atlas at hand: Battle of Austerlitz
- **URL:** https://atlasathand.com/?lat=49.136948&lon=16.765&h=23685&t=1805&mode=globe&happening=austerlitz-1805&step=1 (step 5 = 09:00, 11 = ponds, 13 = the morning after)
- **Maker/date:** GitHub user "matsakelarsson", built with Claude Code (pull request page); release 2026-12-30.3 (SEEN in the address). Free, no adverts, English. An atlas of 20,000 years in which Austerlitz is one battle.
- **Shows:** top-down map, Copernicus 30 m relief, smoothed, as shading and contours; no tilted 3D view seen. About 28 labelled units and a dozen named people (my count, 10:00). **1 Dec 21:00 to 3 Dec 10:00 in 13 moments**, with a play bar between them.
- **Sources (SEEN):** one panel: hours after Stutterheim, villages after the parish books printed by Alois Slovák (1898), "accounts differ by up to an hour", a list of some 35 estimated features; woods left out because no period map was read. No footnotes in the text.
- **09:00 (SEEN):** strength: the fourth column "has sent no scouts ahead", 16,000 going up against 27 weak battalions. Weakness: the twenty-minutes line as speech, after Slovák. **Ponds, 15:30 (SEEN):** dam two abreast, O'Reilly's horse, some 8,000 Russians across; ponds are crude polygons.
- **BETTER:** the **civilians** (villagers on the map, Alexius Haag, 140 buried in Telnitz, 345 dead in Schlapanitz parish by end of 1806) and the morning after. **WORSE:** flat, dull brown picture, few units, no soldiers, no analysis.

---
## B. Other live web pieces
| id | name, URL | what it is | status and judgement |
|---|---|---|---|
| B1 (d-benni) | battlefield-web, https://bennithevrtester.github.io/battlefield-web/ | 57 battles in WebXR/WebGPU for Vision Pro, Galaxy XR and flat screens. Austerlitz card: **161,316 soldiers** (SEEN). Ground: Czech lidar DMR 5G (SEEN in live credits). Overview, ground level, "stand beside a commander". Sources for the history not found | LIVE, menu opened; **battle NOT SEEN**: 139 MB loaded, opened at 10:16, then my software GPU failed. On paper the largest in scale and the only headset Austerlitz found. Look at it on a real device |
| B2 (d-mads) | The Battle Catalogue: Austerlitz, https://battles-theta.vercel.app/Austerlitz.html | madschristensen99, pushed 21 Dec 2026. 3D plane, about 11 blocks, clock and 7 phases, smoke; Chandler and an Osprey title as sources, "terrain and times approximate" | LIVE (d-mads.png). Weak: invented round hill, one oval pond |
| d-fe | https://www.frenchempire.net/battles/austerlitz/ | Nathan D. Jensen; article with a small Google terrain map. This is the "interactive map" search engines report | LIVE. Not a reconstruction |
| d-nemp | https://www.napoleon-empire.org/en/battles/austerlitz.php | article, maps, still panorama from Žuráň | LIVE. No interaction |
| d-mini | Mini Skyline, https://miniskyline.com/battlefields/austerlitz | 15 x 15 km relief to 3D-print (3MF), ground 186-325 m; "no troop positions... there is no sourced geometry" | LIVE. Different use, honest |
| d-ruatlas | War Atlas (Russian), https://war-atlas-orcin.vercel.app | 7 battles, Austerlitz one marker, AI questions (REPO) | LIVE, map only. Negligible |
| d-boe | Battles of Europe, https://battles-of-europe.vercel.app | 6,500 battles; animated sketch of Austerlitz "not to scale" (REPO) | home LIVE; its Austerlitz page not found |
| - | Scratch | about 20 school pieces, best 290 views (Scratch API) | negligible |
| - | ArcGIS Online | a few pupils' "Napoleonic Battles" StoryMaps (18-539 views); web map "Bataille d'Austerlitz", 2015, 93 views | listed by API, NOT OPENED |
| - | Sketchfab | Žuráň monument (3dhdscan, 2017, 812 views) and castle statues | no battlefield model |

**Film made in code:** "Battle of Austerlitz: a 5-minute film in code" by WinterArc21: WebGL, real relief (3x, REPO), synthetic voice; made with Claude Opus 5.5 in 90 minutes plus 4 hours of rendering, about $40; 2,632 likes on X (SEEN: https://opuslist.000ooo.ooo/w/battle-of-austerlitz-a-5-minute-film-in/). Film NOT OPENED, no hosted player found. The largest public response I could measure went to a *film*, not a map.
**Browser wargame:** "kriegsspiel" (mbellabah): courier-delayed orders, fog of war, Austerlitz 07:00-16:00 (REPO); no live address found.

## C. Museums, VR and guides (not usable at home)
- **"Austerlitz 1805", Slavkov castle**, https://austerlitz1805.zamek-slavkov.cz/ (LIVE page, 4 languages). Opened 5-6 May 2026; budget 45 million CZK (press release on feedit.cz; another report says about 43). Large relief model with a 15-minute film projected on the terrain, **real fog**, LED explosions, sound; an AI-speaking Napoleon continued in a phone app; 3D-printed town of 1805; loans from the Fondation Napoléon; authors Martin Rája, Vladimíra Zichová and Ateliér Štěpán. 250 CZK. (REPORTED: Seznam Zprávy 4 May 2026, feedit.cz.) **Better:** experience, authority, originals. **Worse:** you must go there; it runs as a fixed film.
- **"Bitva tří císařů 1805", Cairn of Peace museum**, https://mohylamiru.muzeumbrnenska.cz/cz/ : new exposition opened 2 December 2025, 150 CZK (SEEN); audiovisual reconstruction of the day and hands-on exhibits (REPORTED: Brněnská Drbna).
- **Official battlefield guide** "Austerlitz Battlefield and the Cairn of Peace Memorial", event entry from 30 April 2026: voiced, 21 stops, distances, paintings by Giuseppe Rava, 8 languages, on Apple Books and Google Play Books (SEEN on the museum's pages; guide NOT OPENED). No AR mentioned.
- **Napoleon, the Immersive Saga** (Sandora): free-roam VR, 30 minutes, with the eve of Austerlitz; "more than 150,000 people" (seller's claim on Fever, SEEN); Canadian Museum of History until 10 January 2027 (REPORTED). NOT OPENED. Better: presence. Worse: one scene, a ticket.
- **App stores:** no battlefield app found on iOS (us/cz/fr, Apple's search API) or in two Google Play searches; only games and a Paris building site called Austerlitz.

## D. Dead or empty
- **theartofbattle.com** (d-aob; classic animated Austerlitz): DEAD; https://www.theartofbattle.com/battle-of-austerlitz-1805/ gives 404 and the home page is now a Thai gambling page (SEEN).
- **History Channel "Line of Fire" animated maps:** only a description is left at https://www.napoleonguide.com/histchan_lof.htm; maps not found.
- **virtualczech.cz** battlefield tour (linked by Czech Wikipedia): asks for Java, lists no tours (SEEN). **south-moravia.cz** panoramas of the Cairn and Žuráň: no answer.

## E. Ranking: the five strongest rivals, and why
1. **Battles (danefroelicher2):** same idea and technology, more named units, sound, direction; a better first minute for a casual visitor, and it is changing daily.
2. **Battle Atlas (chatgpt.site):** the only one near our honesty about sources, and it presents it more simply.
3. **Napoleonic Battle Replay (hieuthunhat):** finest units, 71 labelled, sourced events, continuous. Held back by pixel art and no phone.
4. **Battlefield Atlas:** founder, money, 399 battles, and the first or second hit in my searches. Weak as a reconstruction of this battle.
5. **Moving Polygons:** best concise story, widest time span, exportable, also a top hit.
Outside the ranking: **hatethespurs.com** wins on beauty; **battlefield-web** may win on scale (unseen); **Slavkov castle** wins as an experience.

**What our map still has alone, on this evidence:** what each headquarters could see and know; both armies' plans (not seen elsewhere as a feature); a dossier per formation; every position graded with its source; the longest continuous clock on the day itself (04:00-18:00); real 3D and a paper map in one page.
**What it should fear or borrow:** sound; footnote numbers in the sentence; "Historians differ" per moment; regiment-level events; villages coloured by holder; the civilians; the week before and the armistice; embed and video export; a one-number accuracy score; being found (my neutral searches returned Battlefield Atlas and Moving Polygons, and our project only as a code repository, never as the live page).

## F. What was searched
About 30 WebSearch queries: **English** (interactive map 3D terrain; three.js/WebGL/Cesium/Mapbox; ArcGIS StoryMap twice; VR/360/app; Immersive Saga; Sketchfab; reddit/Show HN; AI-made; KMZ/My Maps/Cesium/deck.gl; Minecraft/Roblox/Unreal; Atlas at hand), **Czech** (interaktivní mapa 3D model; nová expozice mlha umělá inteligence; rozšířená realita aplikace; Mohyla míru expozice 2025; virtuální prohlídka 360 geocaching), **French** (carte interactive animée 3D; napoleon.org twice; Lumni/Arte/Herodote/L'Histoire/Musée de l'Armée; Genially/Prezi/Thinglink), **German**, **Russian** twice, **Polish**, **Italian**, **Spanish**. Plus ArcGIS Online (58 items), Sketchfab (austerlitz, slavkov), iTunes, Scratch and GitHub search APIs, and Google Play search.
**Gave nothing:** an interactive product in French, German, Russian, Polish, Italian or Spanish; AR on the battlefield; a working 360° tour; Minecraft/Unreal field; Genially/Prezi/Thinglink; KMZ or My Maps of troops (only Battlefield Atlas advertises KMZ); a Fondation Napoléon animation (it has a dossier, chronology and bibliography); discussion of these products on Reddit or Hacker News.

## G. Weaknesses of this coverage
- No real GPU, phone or headset: smoothness, sound and battlefield-web's picture not judged.
- YouTube refused requests; Britannica blocked (bot check); HistoryMaps' page not found at the address tried; Battle Archives: 9 search hits, prints for sale. Mapy.cz, CodePen, Observable, itch.io, Musée de l'Armée/Plans-reliefs, BnF and Lumni were reached only by general searches. Herodote and Histoire par l'image opened at the surface only.
- Charles University's "Historický atlas bitvy u Slavkova" (bachelor's thesis in ArcGIS, https://dspace.cuni.cz/handle/20.500.11956/147695) found, NOT OPENED.
- Reach unknown for every rival but Moving Polygons (189 views) and the code film (2,632 likes). Unlinked projects cannot be excluded: new ones were appearing daily.
- Historical "errors" are checked against the rival's own text or against other rivals, not against primary sources.
- Our map itself was not opened for this file: comparisons rest on a written description of it.


---

# 2. Austerlitz: films that map the battle (A), and references, maps and evidence online (B)

Date of work: 2 January 2027. SEEN = opened or measured by me. REPORTED = said by a page or a search result I did not verify myself.
"The owner's map" is judged only from a written description: I did not open it. Pictures are in `shots/` (prefix `f_`).

**How the films were seen.** I did not watch any film through. YouTube refused playback here (embed error 153) and rate-limited its watch pages. Facts come from YouTube's search results and, where it let me, the watch page (exact date, likes, description).
Picture judgements rest on three automatic frames and the cover of each video, at 1280x720. So: how a film LOOKS is SEEN in stills; how it MOVES, and what its voice says, is not.

---

## 0. What matters most

1. **The subject is being flooded, now.** My searches returned 312 different YouTube videos with Austerlitz in the title or channel name; **90 of them carried a date of "3 months ago" or newer, 77 of "1 month ago" or newer** (my own sample, SEEN, not YouTube's total; it includes game videos, reenactments and film clips). Many are faceless new channels, and several build a 3D map on open elevation data.
2. **Several of them now do what looked unique: real terrain, a clock, fog, drawn men, sources named, disputes declared.** Battle Muster uses the Czech laser survey (DMR 5G), the same class of data a serious reconstruction would use. Everything Led Here claims one figure per man, 134,452 of them. Grand Maneuver has the best-looking real-terrain map with fog and a clock.
3. **None of the films is interactive**, none lets the viewer ask "how do you know this unit stood here?", and none shows a source per claim or per position in the picture. That gap is real. (Two web products that ARE interactive, Battlefield Atlas and Moving Polygons, turned up in these searches; another researcher covers them.)
4. **The public already has its answer in 17 minutes.** Epic History's 2018 film has 6.65 million views. It is flat blocks on a painted map. Reach is decided by story, voice and pacing, not terrain accuracy.
5. **As evidence, the best things online are old and ugly**: Stutterheim's 1807 account (free, whole text), period plans on Wikimedia and in the French defence library, William Peterson's 2000 photo tour of the ground with units placed, austerlitz.org's studies. A reconstruction can index them, never replace them.
6. **On the ground itself two new permanent exhibitions opened**: the Cairn of Peace (2 December 2025) and Slavkov castle (May 2026, about CZK 45 million) with a large relief model, film projected on it, and real fog. For a visitor that is the strongest single rival presentation of the battle, and it cannot be seen online.

---

# A. FILMS

## A1. The films with most reach (all LIVE, free, YouTube)

| Film, channel | URL (youtube.com/watch?v=) | Length | Uploaded | Views on 2 Jan 2027 | The map (SEEN in stills) |
|---|---|---|---|---|---|
| Napoleonic Wars: Battle of Austerlitz 1805, **Epic History** (3.25M subs) | bhQe2cjr5XQ | 16:47 | 28 Jun 2018 | **6,645,160**; 90,746 likes; ~5K comments | 2D painted relief map, corps/division blocks, portraits, Osprey art. No real elevation, no continuous clock seen |
| same film in Russian / French / Spanish / Japanese / Chinese, licensed channels | TbYHpG-bGVg / LsRfz2EoAFY / YSTGQSFXuGs / hhdrUgYePsI / OuQDUq9g2hg | ~17 min | 10 Aug 2021 / 10 May 2024 / ~2025 / ~2023 / ~2026 | 695,013 / 77,170 / 241,350 / 237,659 / 9,020 | the same map |
| it also runs inside the compilation March of the Eagles 1805-09 | 91OmO2YMiDM | 1:35:03 | ~2019 | 14,376,833 (whole compilation) | the same |
| Napoleon clips (Sony film 2023), Austerlitz scene: Sony India / Clip / Moving Pictures / JoBlo etc. | A3Cg5_NxsIU / y4SjDsK92wQ / Kc7xCvvtxE4 | ~10:30 | ~2024 / ~2024 / 31 Jan 2024 | 4,618,495 / 3,576,749 / 2,041,566 | no map; invented ground (see A4) |
| **Austerlitz, la victoire en marchant** (2006, Jean-Francois Delassus, 92 min; shown by Arte as "Napoleons langer Marsch zum Sieg") | wc4vlcbHnQc (German, re-upload) | 1:31:41 | 22 Jun 2014 | 1,478,168 | acted docufiction; costume and narration, little map seen |
| La bataille d'Austerlitz en animation video, **Herodote.net** | ull8OEY9f-s | 4:53 | 2 Dec 2017 | 1,213,312; 14,100 likes | 2D sepia map, contour sketch of the Pratzen, small rectangles, portraits. Schematic geography |
| Battle of Austerlitz 1805, **Kings and Generals** | OaoNMLKDCQU | 11:20 | ~2017 | 1,167,812 | campaign map with medallions, mixed with Total War footage |
| Les Guerres Napoleoniennes 1800-1807, **Nota Bene** | RLhW4KSQFAE | 29:21 | ~2025 | 813,914 | presenter film, whole wars |
| La bataille d'Austerlitz, **Batailles de France** S2E4 | O7sJrlOJJ3w | 25:40 | ~2020 | 702,102 | paintings, humour, 2D maps |
| Battle of Austerlitz in 1 minute using Google Earth, **mapsinanutshell** | 3a_3YgP_sEU | 1:02 | ~2022 | 594,415 | **clock to the minute**, flag per unit, front line, running strengths on satellite. Crude, instantly readable |
| How the battle REALLY went, minute by minute, **mapsinanutshell** | 1PnPs5PVk0s | 1:00 | ~2025 | 206,972 | not opened; same channel |
| The Battle of Austerlitz, **History Hit** (Dan Snow on the ground) | 4YZzkWMDfPo | 19:23 | ~2023 | 533,457 | presenter in the real fields |
| Austerlitz, **Timeline** (older TV film) | HDxck_cuRbg | 55:11 | ~2023 | 400,519 | talking heads, old maps |
| Uc Imparatorun Savasi, **DFT Tarih** (Turkish) | w_U_xeoayU4 | 23:56 | ~2022 | 374,726 | 2D campaign map, game art |
| Velke bitvy historie - Slavkov 1805 (Czech dub of "Line of Fire") | ItKmtUc_7yk | 48:29 | 16 Sep 2012 | 296,316 | TV film with computer map |
| How Napoleon broke two empires in one morning, **Goldik** | GUsWdw9zlzw | 17:32 | ~Nov 2026 | 272,564 | cartoon characters |
| The Battle of Austerlitz, **WarFronts** | sDqQD-0xjbM | 26:44 | ~2022 | 261,581 | presenter |
| Napoleon's Masterclass, **Your Epic Historian** | P4YtTgqwdQg | 27:52 | ~2025 | 258,614 | presenter plus game-engine figures |
| Historical Battle of Austerlitz, **Historical Total War Battles** | -Ew0lOeWp2s | 18:12 | ~2023 | 200,191 | Total War cinematic, generic ground |
| Bitva u Slavkova, **Nerdopolis** (Czech) | iemb7a-RzIU | 31:48 | 19 Jun 2025 | 158,586 | portraits, AI art, film clips |
| **La bataille d'Austerlitz, Musee de l'Armee** | tAPraqHoVVo | 7:14 | 24 Nov 2023 | 149,889; 3,186 likes | see A3 |
| Austerlitz 1805: Napoleon's Greatest Victory, **Vona** | nJNY85Bmcck | 24:01 | 24 Dec 2026 | **128,910 in nine days**, from a channel of 586 subscribers | see A2 |

## A2. The new wave, autumn 2026: films closest to the owner's idea

| Film | Date, reach (SEEN) | Terrain and units | Sources and honesty | Picture, my eye | BETTER than the owner's map / WORSE |
|---|---|---|---|---|---|
| **Battle Muster**, "Napoleon Gave Up the High Ground on Purpose", XlLzziRRQpw, 12:53 | 3 Dec 2026; 98 views | **CUZK DMR 5G laser survey**, heights x3 stated on screen; contours; brook, roads and villages from OpenStreetMap; ponds "approximate"; thin blocks, "not to scale in depth" | Names Stutterheim, Thiers, Thiebault, Marbot, Segur, the Bulletin, Dodge. **A label on the map itself carries a disagreement: "fortified, 18 guns (12 in Dodge)"** | Plain white relief, elegant, very legible, a little lifeless (`f_best3d.jpg`, bottom right) | B: puts the disagreement and the vertical scale on the picture, in a few words. W: film only, no men, few units, secondary sources old |
| **Grand Maneuver**, "How Napoleon Trapped a Larger Army", MUdrsTYkZNU, 12:40 | 16 Oct 2026; 22,868 views; 2.53K subs | Mapzen/AWS elevation; field pattern; drawn soldiers in blocks under named banners; clock face ("8:08 a.m., Freezing fog in the valleys"), scale bar, compass, inset map | One "further reading" (Fondation Napoleon); no source per claim | **The best-looking real-terrain Austerlitz map I saw**: moving fog, restrained colour, period lettering (`f_best3d.jpg`, top left) | B: atmosphere and typography; camera and voice lead the eye. W: nothing to touch, evidence invisible |
| **Everything Led Here**, "134,452 Soldiers Reconstructed 1:1", _3IU2-0__-U, 3:40 | 24 Dec 2026; 90 views; 3 subs | Mapzen terrain; **one low-poly figure per man** (69,713 French, 50,405 Russian, 14,334 Austrian), guns separate; running count of effectives; replay from above | Names William Peterson's order of battle and Liechty's loss table, says timing of losses is estimated; shows V. Jeanne's atlas plate from Liege | Blocky toy figures, but the sense of MASS is unmatched (`f_sheet2.jpg`, row 2; `f_best3d.jpg`) | B: true number of men, which sampled soldiers cannot give. W: 3:40, generic field, no interaction |
| **Batailles en 3D**, "Comment briser l'armee russe en une journee ?", -yDKr6hlqes, 21:25 (French) | ~Nov 2026; 2,960 views | 3D ground with roads, woods, low-poly trees, castle and villages, scale bars of 50 and 100 m, small groups of men | description not read (rate limit) | Warm, sand-table look; close views work; ground is flat-coloured (`f_sheet2.jpg` row 4) | B: credible close views at 50 m. W: few men, no clock seen |
| **Minimap Battles**, "What Was Really Under the Ice? Moment by Moment", nC63c6bbiFA, 5:16 | ~22 Dec 2026; 210 views | Shaded relief from above, **1 dot = 10 soldiers**, dots fall and flee, strength bars, minimap, fog | "Numbers and movements are representative" on screen | Dark, strategy-game look, clear (`f_best3d.jpg` bottom left) | B: losses and rout are visible as they happen. W: colours France green, no units named in detail |
| **Decisive Ground**, "Napoleon's Perfect Trap, Move by Move", XBIqs4pE-J4, 24:26 | 7 Oct 2026; 115 views | "Sonny's DTM", **vertical scale x4 stated on screen**; big extruded blocks; clock; five phases; pond and dam | "Positions: reconstruction" on screen | Readable but heavy; ponds are blobs (`f_best3d.jpg` top right) | B: always says what the picture is. W: x4 relief, corps-size bars |
| **Le Champ des siecles**, "Comment Napoleon a vaincu...", hQIuq3mRPfs, 15:21 (French) | 2 Dec 2026; **84,287 views**, 403 subs | Tilted board map, soldier tokens, clock, arrows | Opens by striking out its own title figure of 90,000: "historians do not agree" | Board-game charm, very clear (`f_sheet4.jpg` row 4) | B: makes uncertainty entertaining. W: schematic |
| **Battaglie sulla Mappa**, 9CZ1NXDyLII, 14:12 (Italian) | ~Nov 2026; 55,016 views | Tilted map with miniature infantry squares | not read | pleasant, tabletop (`f_sheet6.jpg` row 4) | B: reach in Italian. W: schematic |
| **Vona**, nJNY85Bmcck, 24:01 | 24 Dec 2026; 128,910 views | "on the real terrain of Moravia and from both sides: what the Allies saw, and what Napoleon knew" (its words; its map did not fall in my three frames) | Cites Roberts, Goetz, Duffy; has a section **"Honest about what's disputed"** (Soult's quarter of an hour, the ponds, Pitt) | Museum-documentary finish (`f_sheet4.jpg` row 2) | B: disputed points told in plain words to 129,000 people. W: not interactive, no per-claim label |
| **Battlefield Atlas**, fly-through m3vwhSIqRZA 3:06 and film YXtZQwC6McM 18:21 | 22 Dec 2026; 13 and 10 views; 2 subs | Mapbox satellite in 3D, modern fields, flagged blocks, nine stages | "positions approximate" on screen; trailer for its web map | Sharp satellite, but 2026 landscape with motorway and estates (`f_sheet2.jpg` row 1) | B: real photographic ground. W: wrong century |
| **Etienne**, "1:100 War-Room Simulation & Fact-Check", Z60YtedsBwQ, 5:08 | 27 Dec 2026; 41 views | EU-DEM 25 m, 1 dot = 100 men, weather, mud and losses "modelled" in Python | End card separates documented ranges from modelled values. **Cites Moving Polygons as a source**: these products now feed on one another | Cluttered, low resolution (`f_sheet5.jpg` row 1) | B: methodology card. W: simulation presented as information |
| Japanese: **Sono ba ni tatsu rekishi** 2kQeWmBNXuo 19:36 (564 views; "rebuilt on 3D terrain"); **Ponkotsu** 6HcESOEIVOI (175); **Senshi Bunsekishitsu** K_TW4sQPees 29:21, 27 Oct 2026, **78,492 views** | late 2026 | 3D terrain on the cover of the first; maps by the clock; AI footage labelled "AI re-enactment" | The third lists Stutterheim, Goetz, Duffy, Chandler, Castle and marks uncertain numbers | good | B: a serious account in Japanese. W: film |
| **MABFilms** 1NB6rYqxNoA 15:40 (30 Nov 2026, 128 views); **WarsInMotion** SCwQG_xt6cQ 0:49 (17); **Powder and Bayonet** K6mCWMPf1Kw 18:49 (25); **Fires of History** dRd60gBXiTg 14:44 (30,430); **Les Conflits en Cartes** ucY4gvO3fl0 38:33 (8,963, works in Google Earth with positions as coordinates); **Husaria Mapy** 40EuoIxWab0 (Polish, 1,092); **Mapa Bitwy** EhI_1mMzOvE (Polish, 20,364); **Breitseite** BTCYNumdIw8 (German, 6,004) | 2026 | 2D or tilted maps | MABFilms prints "positions schematic" on the map | fair to good | reach varies wildly and has little to do with quality |

**AI-made films, 2025-2026** (SEEN in stills: `f_sheet3.jpg`, `f_sheet7.jpg`, `f_sheet8.jpg`, `f_sheetA.jpg`): Triumph & Ruin wV8uzbJxAgQ (25 Dec 2026, 36,816 views, 43 subs); Bannerlore EdZk117_uso (11,896); Military History AI 5H1gkzTZSDE (16,440); Antiquata wsIQR78hSLA (603); Visions d'Antan IA _Aa8XnE6cH8 ("3D reconstruction", in fact AI portraits, 147); Zhanchang Jiemi E5Zo3fh31go (Chinese, 68,778).
Photographic faces and light, far beyond any web page; worthless as evidence: wrong hats, medals that did not exist, invented hills, snow. "3D" in a title often means nothing: "The Art of Battle" N3V7-KyS15o and "Documenting the Past" H1L_rUzaq-E showed no 3D map in any frame I saw.

## A3. Institutions

- **Musee de l'Armee, Paris**, tAPraqHoVVo (SEEN, `f_sheet5.jpg` row 2): 7:14, real shaded relief, hour counter, infantry/cavalry/Guard/artillery symbols, bilingual legend, French, Russian and Austrian colours, hatched zones. Sober, authoritative, the best 2D design of all. No sources named on screen or in the description. BETTER: institutional authority, instant legibility of who is who. WORSE: one fixed telling.
- **US Army, Army University Press, "History in Motion: Napoleon 1805"**, GK-fmyQqqUc, 5:45 (6,117 views) and DVIDS 894695, posted 23 Aug 2023 (SEEN): clean staff-map animation, NATO symbols, scale; public domain; made for the Command and General Staff course "not as a stand-alone film". Corps level (`f_sheetC.jpg`).
- **PWN (Poland)** b27oxDWgoJA, 1:56, 23 Aug 2018, 3,740 views: textbook animation, blocks and arrows. **HUB Scuola (Italy)** MnR9bIU4vAg, 1:57: no map in the frames.
- **History Channel "Line of Fire" animated maps** (Austerlitz, Waterloo, Trafalgar; up to 12 pages): known only from napoleonguide.com (REPORTED). Not found online: take as DEAD (probably Flash).
- **theartofbattle.com**, once the reference for animated battle maps: **DEAD, the domain now shows a Thai gambling page** (SEEN).
- **Deutsches Historisches Museum, PC station "Napoleonische Kriege"** (2013 Leipzig exhibition archive), dhm.de/archiv/...: LIVE, clicked (`f_dhm_map2.png`). It is a map of Europe with a pin for Austerlitz, in German and English. Not a battle map.

## A4. Napoleon (Ridley Scott, 2023)
The scene is the picture most people now carry of Austerlitz. REPORTED: Michael Broers, the film's own consultant, calls the ice "greatly exaggerated... more like small frozen ponds"; other historians say the battle became a vulgar ambush. Brandon Fisichella, "The Napoleon Movie's Austerlitz is a Tragedy" (TgUlr4wLjoI, 31:53), 76,122 views; Nota Bene on the film (dQUO_yaDsls), 1,168,301.
BETTER than any map at emotion, sound, cold and fear. WORSE: forest, one lake, no Pratzen, no battle one could draw.
Older cinema: Abel Gance, *Austerlitz* (1960), in fragments on YouTube (part 4/4 xK_I5IwQLMw, 111,798 views). Napoleon TV miniseries clip 7sT1gLCpM8w, 174,357.

## A5. Named channels with no Austerlitz film found
HistoryMarche (only thanked in Epic History's credits), BazBattles, The Operations Room, House of History, Invicta, Real Time History, History Matters, SandRhoman, Military History Visualized: no Austerlitz-specific video came up in a search by channel name plus Austerlitz. Absence from YouTube's search is not proof.

## A6. Game footage as reconstruction
Lionsberg Cinematic History lU0Q-j5iq4Q (2 Dec 2025, 32:22, 60,164 views, 1,686 likes): NTW3 mod footage plus a tilted 3D map, 220th anniversary; the most serious of this kind. Napoleon: Total War / NTW3 battles: many, 200 to 200,000 views. Roblox "800+ players fight at Austerlitz" eyYsa0VQuUM, 34,801. All use generic or game-built ground; none cites positions.

---

# B. REFERENCES, MAPS AND DOCUMENTS

Scale: as a MAP (how good to look at and read) and as EVIDENCE (how near the event, how checkable).

## B1. General reference

| Source | Status | As a MAP | As EVIDENCE | Times and positions | Interactive |
|---|---|---|---|---|---|
| **Wikipedia**: en 526,634 views in 2026; fr 148,687; de 136,662; ru 115,918; it 64,462; pl 47,229; zh 18,646; 74 languages (SEEN, Wikimedia counters, users only; cs, es, ja refused the count) | LIVE | nearly all reuse **two or three West Point maps** (18:00 on 1 Dec; 09:00 and 14:00 on 2 Dec), corps blocks and arrows. in ru I found none by file name | weak in en (21 footnotes), strong in it (223) and cs (191). The Czech and Italian articles are far better sourced than the English one | 3 moments | no |
| **Britannica** | NOT OPENED (blocks automated access) | - | summary | - | no |
| **World History Encyclopedia** (with map) | NOT OPENED (same) | - | tertiary | - | no |
| **napoleon.org** (Fondation Napoleon) | LIVE, SEEN | few maps | good gateway: bibliography, the proclamation, Garnier's "perfect battle", and an article on how the official account was shaped on Napoleon's instructions, which every mapmaker should heed | hours in a timeline | no |
| **napoleon-empire.org** | LIVE, SEEN (`f_refs.jpg` centre); also EN/FR | no battle map; panorama videos from Zuran, photographs, GPS coordinates for each place | secondary; no note per claim | phases | no |
| **napoleon-series.org: William Peterson's Austerlitz tour** (June 2000) | LIVE, SEEN | one old map; **11 stops of ground photographs with units placed in the picture** ("in this position Saint-Hilaire's division ... received the counterattack of ... Jurczik") | good specialist secondary, order of battle, source page. Two of this autumn's videos rest on it | by place | click through |
| **napoleon-series.org: Millar, Russian-Austrian order of battle** (2004) | LIVE, SEEN | - | good; says openly where lists disagree (112 or 114 battalions) | - | no |
| **napolun.com** | did not answer (connection failed) | ? | REPORTED popular, unsourced statistics | - | - |
| **battlefieldanomalies.com** (Graham Morris) | LIVE through a fetch | uses Duffy's maps without consent, as it says itself | ~56 notes, photographs | phases | links to panoramas |
| **warhistory.org, emersonkent.com, frenchempire.net, warfarehistorynetwork, historyofwar.org, weaponsandwarfare, HistoryHit places** | LIVE (three SEEN) | West Point maps again | tertiary | 2-3 moments | no |
| **historyrise.com** | LIVE in many languages | none | mass-produced, garbled, unsourced; it now ranks for terrain and weather questions. Do not use | - | no |
| **britishbattles.com** | no Austerlitz page at the expected address (404) | - | - | - | - |
| **Obscure Battles** (blog) | LIVE, SEEN | **troop blocks drawn to their true footprint**, among the best battle cartography on the web | good | **has Durnstein, Wertingen, Haslach-Jungingen 1805; no Austerlitz** in a search of the blog | no |
| **West Point digital atlases** (dhc.westpoint.edu) | LIVE, SEEN index | clean, 3,759 x 2,911 on Commons, public domain | **schematic: corps level, three moments; wrong to use as evidence of position** | 3 moments | no |

## B2. Period and early maps online

| Map | Where | Note |
|---|---|---|
| Plan der Schlacht bey Austerlitz, Weimar Geographisches Institut, **1806** | Wikimedia Commons: one scan called "42 MP" (Polona); a sister plan 2,187 x 1,690, dated 1806, CC0 (SEEN, `f_commons_maps.jpg` third) | months after the battle; relief, woods, ponds, villages, lettered positions. Better EVIDENCE than any modern map for how contemporaries believed the lines ran |
| "Plan der Schlacht von Austerlitz", c.1805 | Bodleian Map Room blog, SEEN | positions at the start and the Allied move, lettered key |
| Plan de la Bataille d'Austerlitz, Paris 1805-06, hand-coloured | Royal Collection RCIN 712608 | NOT OPENED (blocked) |
| French staff map of the battle 1:30,000 (Pelet, *Cartes et plans des campagnes de 1805...*) and a 100 x 68 cm "Bataille d'Austerlitz" | bibliotheques-numeriques.defense.gouv.fr | NOT OPENED (server refused, 503); REPORTED by search records. **The most valuable large-scale French map on the web; worth a person's visit** |
| Calmet-Beauvoisin's plan and others | Gallica | NOT OPENED (403). austerlitz.org calls them "excellent plans" and doubts the catalogue date of 1805 |
| Wilhelmshoher Kriegskarten, sheet of c.1806 | Archivportal-D | REPORTED |
| Johnston's map for Alison, 1:120,000, 1852 | David Rumsey / Old Maps Online / Wikimedia | NOT OPENED there; handsome engraving, late |
| Mikhailovsky-Danilevsky's atlas maps (1844), Sytin encyclopedia 1911, a Russian sketch of 1911 (1,432 x 1,316) | Wikimedia Commons, SEEN list | the Russian side's view; the category "Maps of the Battle of Austerlitz" holds **39 files**, a better starting point than any archive portal |
| Slovak's Czech maps, 1:84,750 (1898) and 1922 | Commons, 3,194 x 2,277 and 4,508 x 3,644, SEEN | made by the founder of the Cairn of Peace, who knew the ground |
| First and Second Military Surveys of Moravia, 1:28,800 | Arcanum / Mapire | NOT OPENED (403). **Best evidence for the 1805 landscape (ponds, roads, woods), better than any reconstruction** |
| Stable cadastre maps (1820s) | CUZK, free (REPORTED) | best evidence for village plans, streams and the ponds' edges |
| DMR 5G laser terrain | CUZK, CC BY 4.0 | now used by at least Moving Polygons and Battle Muster: **real terrain is no longer a distinction** |
| Library of Congress | query failed here | no Austerlitz plan found |
| Kriegsarchiv, Vienna | no plan found online | only references; RGVIA (Moscow): nothing found online |

## B3. Documents and studies

- **Stutterheim, A Detailed Account of the Battle of Austerlitz (1807)**, Project Gutenberg 66641, free, whole text (found, not read through here). He led a cavalry brigade in Kienmayer's advance guard (REPORTED). The best single free source in English; partial to the Allies.
- **Garnier (ed.), Relations et rapports officiels de la bataille d'Austerlitz (La Vouivre, 1998)**: Soult's report, Berthier's relation. **Rouillard (ed.), 1998**: Stutterheim, Kutuzov, Langeron's journal. Printed; only catalogue records online (REPORTED).
- **Alombert and Colin, La campagne de 1805 en Allemagne** (1902-08, c.4,000 pages, colour maps): first volumes digitised by the French defence library; the last volume, which ends at Austerlitz, found only as a 2003 reprint (REPORTED).
- **austerlitz.org (Projekt Austerlitz, 1998-2027)**, LIVE, SEEN. PDF studies, in Czech: a translation of **Lombares 1947**, "Devant Austerlitz", on how Napoleon's plan changed (25 pages); **Samek, Tupy, Sacek, "Was the Sokolnitz pheasantry defended during the battle?"** (6 pages), which tests a claim found on many maps. Better evidence than any film.
- **Landscape and archaeology.** Santruckova, Salasova, Sokolova, Sedlacek, "Mapping military landscape as a cultural heritage: Austerlitz/Slavkov", AUC Geographica 55 (2020), open access, SEEN (Mendel University and the Silva Tarouca institute): classes of surviving and vanished elements, the protected zone of 1992, mass graves not all located; it does **not** reconstruct 1805 or compute visibility.
  Vymazalova et al. (2021), mass grave of 12 men in Brno; Horackova and Vargova (1999), at least 22 men at Jirikovice (REPORTED abstracts).
  Marek Gabrlik, VUT Brno 2014, on the **maps the three armies actually used**, compared with modern relief (NOT OPENED, site guarded): directly relevant to any "what each headquarters could know" claim.
  Katerina Obrazova, Charles University 2021, *Historicky atlas bitvy u Slavkova*, 24 pages, ArcGIS, SEEN (`f_atlasUK.png`): three battle maps at brigade level, 1:75,000, student quality, graded "good".
  Karel Husak, Masaryk University 2012, an **animated map of the battle in Google Earth (KML)**: REPORTED; the record did not open. A forerunner of the owner's idea.
  Hochel et al., 2010, study of the battlefield's values and sight lines: REPORTED only.
  **No published viewshed or line-of-sight study of Austerlitz was found** in English, French, German or Czech. If the owner's analysis mode computes this, it has no public rival I could find, and no published work to check it against either.
- **Czech Historical Atlas** (cha.fsv.cvut.cz), LIVE: seven scanned campaign plans; refuses phones.

## B4. Books with the best maps (not opened; REPORTED)
- **Robert Goetz, 1805: Austerlitz (2005)**: about twenty maps, the same ground at different times; the standard modern account; Fondation Napoleon prize. Better EVIDENCE than any reconstruction, as it argues its choices.
- **Christopher Duffy, Austerlitz 1805**: the classic; clear sector maps.
- **Ian Castle, Osprey Campaign 101 (2002)**: 96 pages; three or four **3D bird's-eye views** with numbered events. The print product nearest to the owner's 3D map; its numbered key is a good model.
- **Esposito and Elting, A Military History and Atlas of the Napoleonic Wars**: 169 colour maps; reviewers praise clarity, and say they stay at command level.
- **Infographie de l'Empire napoleonien (Passes/Composes, 2023)**: REPORTED authors are **Bey, Haegele and the designer Guillerat, not Jean Lopez**. A dedicated Austerlitz page was not confirmed.
- Chandler, Bowden, Kovarik, Uhlir: cited everywhere; not checked.

## B5. Board games as maps of the field
SEEN in the Vassal library's own list (free modules, last changed): Rising Eagles 2016 (Dec 2023); Napoleon's Greatest Victory, GMT 2000 (Jun 2026); La Bataille d'Austerlitz 1980 (May 2023); Napoleon's Triumph 2007 (Dec 2026); The Battle of Austerlitz 1980; SPI 1972; Austerlitz 1981; The Sun of Austerlitz 2003; Austerlitz 1805 (2004); Austerlitz 20 (2009); Incredible Courage at Austerlitz - Telnitz (2011); Battlefields of the Napoleonic Wars (2025).
REPORTED scales per hex: GMT 137 m with 20-minute turns; The Gamers 180 m; Rising Eagles 250 m with one-hour turns, regiments; SPI 400 m; The Battle of Austerlitz 550 m. The rules of *La Bataille d'Austerlitz* carry special terrain for the Santon redoubt, the pheasantry, the castle, vineyards, marsh and fords (SEEN in the contents list).
BETTER than the owner's map: **battalion or regiment level, finer than division/brigade; the player may change history.** WORSE: hex terrain is a judgement, rarely sourced; needs rules, software and an opponent.

## B6. On the ground
- **Slavkov castle, permanent exhibition "Austerlitz 1805"**, opened 5-6 May 2026, about CZK 45 million, 250 CZK (own site SEEN; model REPORTED by Seznam Zpravy, CTK): a large relief model "among the largest of its kind in the country" with a **15-minute film of the troop movements projected on the terrain, creeping fog, LED flashes, sound**; an AI Napoleon who answers questions; the Emperor's sabre. Leading Czech historians advised. I found no picture or size of the model.
- **Cairn of Peace museum**, new permanent exhibition "Battle of the Three Emperors 1805", opened 2 December 2025 (own site SEEN); audio guide.
- Battlefield trail, 29 map panels (REPORTED); castle's free PDF guide, 7 pages (SEEN); Napoleonic Moravia, 2012 site with GPS localities and sources, still LIVE (SEEN).
- A cast relief map with both armies' divisions named stands outdoors at one of the battlefield monuments (photograph of 29 Oct 2025 on Commons, SEEN; which monument: not checked).
- No augmented-reality app for the field was found.

---

# C. RANKING

## Five strongest rivals, films
1. **Epic History (2018)**: 6.65M views, in six languages. Weak map, unbeatable telling. Anyone who wants to understand the battle in 17 minutes is served.
2. **Grand Maneuver (Oct 2026)**: best real-terrain picture with fog and clock. The one to beat for beauty.
3. **Battle Muster (Dec 2026)**: the nearest in spirit: laser terrain, primary sources, ranges, disagreement printed on the map. Almost nobody has seen it (98 views).
4. **Vona (Dec 2026)**: both sides' knowledge, a "what's disputed" section, and 129,000 views in nine days: proof that careful and popular can go together.
5. **Musee de l'Armee (2023)**: authority and the cleanest design. (Close sixth: Everything Led Here, for 134,452 men.)

## Five strongest sources
1. Goetz 2005 (argued positions and hours). 2. Stutterheim 1807 (free, witness). 3. The 1806 plans and the French 1:30,000 staff map. 4. Military surveys, cadastre and DMR 5G for the ground. 5. austerlitz.org studies with Peterson's ground tour.

## What is better EVIDENCE than any modern reconstruction can be
Reports and accounts written by men who were there; plans drawn within months; surveys of the land as it was; graves. A reconstruction is an argument built on them. Its worth lies in showing the chain, and on that single point I found nothing online that labels every statement and grades every position.

## What these rivals do better than the described map
- **Telling**: a voice, music and an edited camera carry a beginner; an interface must be learnt.
- **Mood**: Grand Maneuver's fog; AI films' faces and light.
- **Mass**: 134,452 figures against sampled soldiers.
- **Unit level**: board games reach battalions; the map stops at division/brigade.
- **Honesty in one line on the picture**: "vertical scale x4", "18 guns (12 in Dodge)". Worth copying; labels buried in a dossier are honest but unseen.
- **Language**: films exist in at least ten languages.

## What the described map has that none of them has (films and references)
Free movement in time and space; every formation selectable; source and grade for each claim and position; both plans; what each headquarters could know. This is about films and references only: interactive rivals are in the other notes.

---

# D. WHAT WAS SEARCHED, AND WHAT GAVE NOTHING
**YouTube (about 45 queries)**: English, French, German, Russian, Czech, Spanish, Italian, Polish, Turkish, Arabic, Japanese, Chinese; each named channel plus "Austerlitz"; Unreal, 3D, AI, LiDAR, drone, UEBS, Mount and Blade, NTW3, Roblox.
**Web (about 40 queries)**: interactive map; GIS and viewshed; archaeology; period plans at LoC, Gallica, Rumsey; castle and Cairn exhibitions; AR app; 360 tour; theses; Arcanum; CUZK and ArcGIS; Kriegsarchiv; RGVIA and Runivers; Goetz, Duffy, Osprey, Esposito; Infographie; wargames and Vassal; Alombert-Colin; Langeron and Kutuzov; staff ride and DTIC; weather; 2025-26 television; criticism of Epic History and Kings and Generals.

**Nothing found for**: a real Unreal Engine 5 reconstruction of Austerlitz; a new TV documentary with 3D maps in 2025-26 (France Televisions, Arte, Czech Television); a BBC film devoted to Austerlitz; an ArcGIS StoryMap; an AR app; a published viewshed study; a scientific weather reconstruction of 2 December 1805; a DTIC/CGSC staff ride on terrain; the Kriegsarchiv's or RGVIA's plans online; a scholarly review of errors in the Epic History or Kings and Generals films.

# E. WEAKNESSES OF THIS COVERAGE
- No film watched; three frames and a cover each. Clock, unit count and movement inside films are under-described. Approximate dates ("~") come from YouTube's "3y ago"; exact ones from watch pages.
- View counts are those of 2 January 2027 and move by the hour.
- Blocked or failed here: Gallica, David Rumsey, Arcanum, Royal Collection, Britannica, World History Encyclopedia, French defence library, Library of Congress search, theses.cz, is.muni.cz, VUT repository, napolun.com, museum.ru/1812. reenactor.ru and runivers.ru answered but showed no Austerlitz map at the address tried.
- Bilibili, Rutube, VK, TikTok and Instagram not searched beyond what YouTube returned.
- Books not opened; their contents are as reviewers report.
- The owner's map not opened: every "better/worse" depends on a written description.


---

# 3. Games and simulators with Austerlitz or Napoleonic battles (read on 2 January 2027)

"The map" = the owner's free web reconstruction. SEEN = I opened the page or looked at the picture myself. REPORTED = said by the maker or a third party.
**No game was installed or played.** Every "visual quality" is my eye on the store's or maker's own screenshots, i.e. the makers' best side.
Steam numbers (SEEN 2 Jan 2027, about 02:40-03:15 UTC): reviews = the sum of Steam's own review histogram, all languages (positive / total); "now" = Steam's public count of players at that moment;
prices = US store during the Winter Sale, "sale (normal)". Screenshots: `shots/`, files `g_*`.

## 0. The verdict in short
1. **In the games category nothing found does what the map does**: no game shows the real course of 2 December 1805 minute by minute, with a source and a grade behind each position. A game starts from history and then leaves it: the player or the AI decides.
2. **But games beat the map clearly** in drawn men (up to the whole armies 1:1), fighting, smoke, sound, AI, replay value, and in unit level (battalions, not divisions/brigades). And two of them now stand on real ground with real battalion orders of battle.
3. **Three products are close to the map's own idea and appeared only in Aug-Dec 2026**: War Room: Napoleonic Wars (21 Dec 2026: "sit back and watch history unfold", a clock, narrated events), Lines of Battle's Austerlitz (11 Oct 2026: real heights, 1805 ponds restored, 357 units), Living Battle Maps (7 Nov 2026: a scrubbed clock, sources, dispatches). None gives a source per position; none is in 3D on real relief with the real course.
4. **The nearest rivals are not games but web pages** met by the way (section 7): above all https://battles.hatethespurs.com/austerlitz/ , which is free, 3D, on real heights, scrubs 7:00 to dusk, lists sources and disagreements, and is much more beautiful at ground level than any store screenshot of Austerlitz I saw.
5. **Supply is exploding**: at least 12 Napoleonic titles dated or announced for 2027. By the end of 2027 "3D Austerlitz with thousands of men" will be ordinary. Sourcing, grading and the real course are what stays rare.

## 1. Games that contain the battle of Austerlitz itself, strongest first

### 1.1 Scourge of War: Remastered + "Battle of Austerlitz" mod  (strongest simulation of this battle)
- Game: https://store.steampowered.com/app/2205330 , NorbSoftDev, 6 Sep 2024 (remaster of the 2015 Waterloo game), Windows, $9.49 ($18.99), 6 languages. Reviews 160/189 = 85 %. Now: 5 players.
- Mod: https://steamcommunity.com/sharedfiles/filedetails/?id=3413754351 , by asdfslife and Biondo, posted 24 Jan 2025, **updated 10 Dec 2026**, 42 change notes, 887.6 MB, free (needs the game and an art package). Reach: 1,748 visitors, 744 subscribers (SEEN).
- Status: page LIVE, opened; game NOT OPENED (paid).
- Battle: Duernstein, Schoengrabern and Austerlitz, single and multiplayer. Scenarios by sector ("Defense of Telnitz", "Arrival of Marshal Davout's III Corps") (REPORTED, video titles). A continuous clock: shots at 09:22, 09:43, 11:18, 15:00, 15:43 (SEEN).
- Ground: real elevation. The author, 10 Nov 2026: "I did use the real elevations. I think Pratzen 'height' is a stereotype. It's only about 300 m high", answering a user who found the map "flat" (SEEN). Resolution: not found. In-game map: Ambroise Tardieu's period "Plan du champ de bataille d'Austerlitz" (SEEN), with unit counters on it, which looks better than most modern maps.
- Units: single battalions, squadrons and batteries with their own names and strengths ("3/Wuerttemberg IR38, Brigade Jurczik, Division Kollowrath, 600 men"; "1/46e Regiment de Ligne") (SEEN). Sprites, not 1:1; ratio not found.
- Buildings: a modelled Austerlitz chateau and a large Sokolnitz castle, villages, patches of snow, mist, the frozen ponds with troops crossing under fire (SEEN, `g_sowaus_sheet.jpg`, `g_sowaus_sheet2.jpg`).
- Course: played, not shown. Starts from history, then AI and player. Couriers, fog of war.
- Sources: none cited on the page. Uncertainty: none shown.
- Visual quality: dated 2D sprites on plain grass, grey horizon; villages, castles and smoke are convincing at eye level. A user review: "dog ugly, janky, unintuitive... the best computer game ever made about Napoleonic Warfare" (SEEN).
- BETTER than the map: battalion level, eye-level fighting, modelled castles, sound, AI, multiplayer, replay value.
- WORSE: paid Windows install plus two mods, steep learning, no phone, no true course of the day, no sources or grades.

### 1.2 War Room: Napoleonic Wars (free DLC of War Room: Tactical Sandbox)  (closest in intent)
- https://store.steampowered.com/app/4542210 , Lado B Studios (YouTube channel Lado B da Historia, 181,000 subscribers, REPORTED by the maker). Sandbox in early access 29 June 2026, **DLC and 1.0 on 21 Dec 2026**, updates 25 and 26 Dec, 1 Jan. Windows, $9.99, English. Reviews 36/56 = 64 %. Now: 0.
- Status: store page and trailers opened; game NOT OPENED.
- Battle: nine historical battles incl. Austerlitz, Borodino, Waterloo, Leipzig. Maker: "Command either side, or sit back and watch history unfold" and "Or take no side and watch the bots fight it out"; replays. So the watching mode is **bots, not a documented reconstruction** (REPORTED; not tested).
- SEEN in the Austerlitz shot (`g_wroom_1.jpg`): clock 8:18 AM, a narrated event card "8:15 AM Dokhturov's column arrives and Telnitz falls. On the Zuran hill Napoleon watches the plateau empty, and waits."; Sokolnitz, Telnitz, the Goldbach and the frozen Satschan pond; counters with portraits and standards; Allied army 69,596 men and 254 guns, French 69,771 and 116 guns.
- Ground: 2D top-down; "historical terrain" (REPORTED); no elevation source found; other battlefields are generated from a seed.
- Also: couriers that can be shot, snow building up, ponds freezing, night fighting, up to 10 commanders online; a campaign mode and a naval mode are announced.
- Sources: none. Criticism (SEEN, top reviews): "total AI slop", confusing interface; the most helpful review (288 votes) is negative.
- Visual quality: the handsomest 2D battle map of the lot: rich ground, smoke, portraits on stakes, standards; counters are large and legible.
- BETTER: playable both ways, online, orders and couriers, weather that changes the ground, a stronger look in flat view.
- WORSE: no real relief, no sourcing, course decided by bots, paid, poor reputation.

### 1.3 Lines of Battle (Sophie Games)  (best-documented ground of any game)
- Web version free, live: https://linesofbattle.net (SEEN, landing page; play needs an account, not entered). Android 100K+ downloads, 4.4 from 3.44K reviews; iOS 4.0 from 74 (SEEN). Separate **3D Steam version dated 30 March 2027** (early access): https://store.steampowered.com/app/3699910 , Windows/macOS, 13 languages, price not given.
- Austerlitz: the code library is public. Pull request 459 (20 Sep 2026), then the map was **removed as inaccurate** and rebuilt: https://github.com/sophie-games/lob-sdk/pull/565 , merged **11 Oct 2026** (SEEN):
  - 256 x 256 tiles of 50 m = 12.8 km square, centred 49.1372 N 16.7620 E; heights from EU-DEM in 5 m levels (0-28); the Satschan, Menitz and Kobelnitz ponds restored; motorway, railways and modern sprawl removed; 32 period German labels; 357 units at the 06:30 positions; Davout arrives by trigger; 42 turns; 6 French and 8 Allied commands.
  - The first version's notes: one unit = one battalion, battery or double squadron; counts from Nafziger 805LCI/805LCJ: 86 French battalions, 45 double squadrons, 19 batteries against 111, 71 and 40; terrain traced from the Calmet-Beauvoisin engineer plan of 1805 over OSM and EU-DEM 25 m; automated tests that Soult stands west of the Goldbach and Kollowrat on the plateau.
- Time: simultaneous turns resolved together. Course: played, only the start is historical.
- Sources: in developer notes, not shown to players as far as I saw. Uncertainty: only in those notes.
- Visual quality: 2D web not seen in play. 3D store shots (`g_lob_sheet.jpg`): painted wooden unit blocks and toy guns on a softly lit relief map on a table, with fields, villages and roads. **Clean, legible, and probably the best presentation of a whole battlefield in any game here.** Store shots show no labelled Austerlitz.
- BETTER: battalion level, real players, a very legible 3D "sand table", editor, many battles.
- WORSE: relief in 5 m steps, no real course, no sources for the player, no drawn soldiers in the 3D version, account needed.

### 1.4 HistWar: Napoleon / HistWar: Les Grognards
- https://www.histwar.com/en , JMM / HistWar (France). Les Grognards released 27 Dec 2009 (REPORTED, Gamepressure); HistWar: Napoleon still sold, **package 0178 released 21 Dec 2026** (SEEN). Windows. EUR 37.43 (49.91), dearer editions to EUR 408. English and French. Not on Steam, so no public player or review count found.
- Status: site opened; game NOT OPENED.
- Austerlitz: one of ten historical battles in Les Grognards (REPORTED, Gamepressure). The maker's blog, 3 Aug 2026: "Battle editor for Austerlitz, and soon Waterloo, Jena, Wagram".
- Ground: maps 6 x 4.5 to 30 x 22.5 km; the editor accepts a file of elevations (REPORTED, maker). The maker claims a "1:1 map"; no source for the Austerlitz relief found.
- Men: "1/1 and 1/2", each figure one or two soldiers, "tens, even hundreds of thousands" (REPORTED).
- Views: 2D staff map, symbolic 3D map, first person attached to a unit, "hot-air balloon" 3D. That set is the closest of any game to the map's paper/3D pair.
- Simulation: five levels of AI, orders by courier with delay, interceptable messages, fog of war even over one's own troops, deterministic engine. Order of battle editor: 5,000+ commanders, 1,500+ regiments, 1,000+ uniforms.
- Sources: none cited per claim. Course: played.
- Visual quality: atmospheric promotional panoramas (`g_hw_sheet.jpg`); a real player's Austerlitz shot (Aug 2026 video thumbnail, `g_yt_3CvjyN3Up6M.jpg`) is dark, bare and dated.
- BETTER: each man drawn, command friction modelled as a system, both sides' staffs playable, 16 players.
- WORSE: price, install, dated look, 10-hour learning curve (the maker's own words), no real course, no source trail.

### 1.5 Napoleon: Rule of Iron  (largest drawn armies at Austerlitz)
- https://store.steampowered.com/app/3715460 , Eisengeist Studio, 1 Aug 2025, Windows/macOS, $19.99, English. Reviews 21/24 = 88 %. Now: 1.
- 33 battles 1793-1815, Austerlitz among them, "in 1:1 scale". SEEN in its Austerlitz shot (`g_roi_1.jpg`, `g_zoom.jpg`): France 52,700 infantry, 15,630 cavalry, 127 guns; "Russia" 64,070 infantry, 17,440 cavalry, 316 guns; objectives Blasowitz, Pratzen Heights, Sokolnitz, Tellnitz.
- Ground: "carefully reconstructed using NASA satellite data and historical records (though sometimes adjusted for gameplay reasons)" (REPORTED). On the shots the Austerlitz ground looks almost flat blue-green with very wide blue water.
- Units: divisions of up to 5,000 men as blocks. One enemy flag ("Russia") though Austrian flags fly on some units.
- Maker's 1:1 Austerlitz video: 5,616 views.
- Visual quality: mass is impressive (rows to the horizon, heaps of fallen), ground and villages are poor; reviewers say so too ("graphics and detail for the maps aren't very good").
- BETTER: about 150,000 figures alive at once, sound, campaign.
- WORSE: simplified ground, divisions as rectangles, no history shown, no sources.

### 1.6 Total War: Napoleon
- https://store.steampowered.com/app/34030 , Creative Assembly, 25 Feb 2010. Windows/macOS $4.99 ($19.99); iOS and Android by Feral since Dec 2025, $14.99. 8 languages on Steam. Reviews **17,730/19,570 = 91 %**. Now: **1,105 players**, the most of any game with Austerlitz. iOS 4.8 from 955; Android 10K+, 4.2 from 1.41K (SEEN).
- Austerlitz is one of twelve historical battles (SEEN, Total War wiki). A player's video has 200,191 views, another 64,302 (SEEN).
- Ground: not the real field, on the evidence of the shot I saw (`g_yt_vYZvhAZXKv8.jpg`): a small snowfield with a round hill, conifer forest and a few dozen regiment-sized units. I found no statement of elevation data. GamesRadar's verdict lists "lacks historical accuracy" (REPORTED); HistWar's blog calls it "false OOB, arcade tactics" (a competitor speaking).
- Course: a scripted opening with a spoken introduction, then played.
- Mods: NTW3 v9.4 (15 Apr 2023, ModDB, page not opened: blocked) with historical maps, its 2011 page names Austerlitz (REPORTED). **Clausewitz - Grande Reforge**, "Coming Mar 2027": new renderer, AI and battles of up to 70,000 men; trailer 221,711 views in three days (SEEN); no Austerlitz map announced (REPORTED). Main Austerlitz risk of 2027: if NTW3's map meets that engine.
- Any new Napoleonic Total War? **None announced** to January 2027: Medieval III (Dec 2025) and Warhammer 40,000 are the announced ones; the 15 Dec 2026 show covered only these and Warhammer III (REPORTED).
- BETTER: animation, close-up soldiers, smoke, music, voice, huge public, phones and tablets too.
- WORSE: invented small field, tiny forces, no real course, no sources.

### 1.7 WDS Campaign Austerlitz (Wargame Design Studio, formerly John Tiller / HPS)
- https://wargameds.com/products/campaign-austerlitz , $29.95 (a search result still said $39.95), v4.09.4, Windows, 447 MB. 3 shop reviews, 5.0. Page LIVE; game NOT OPENED; public design notes read.
- 262 scenarios, 60+ maps, master map 460,320 hexes, **100 m per hex, turns of about 15 minutes** (SEEN, user manual), battalion level; PBEM, AI, editors. A free art mod exists (WDS Mod Vault).
- Ground: real contours by hex. SEEN (`g_wds_3.png`): snow-covered Austerlitz, turn 1 of 48, "Visibility 3 hexes, Dawn/Light Fog", with the Pratzen, Pratzeberg, Sokolnitz castle and pheasantry, St Anthony's chapel, Hostieradek. Made from paper maps and Google Earth (SEEN, notes).
- Sources: **the only game here with a real bibliography** (Bowden, Goetz, Castle, Chandler, Duffy, Schneid, Sapherson, Nafziger...). Designer: Goetz is "a veritable time table for the battle. Without it the scenarios would probably be very inaccurate" (SEEN). Not per claim; disagreement on Russian numbers discussed in prose.
- Visual quality: a 1990s desktop program; the flat view is a good map, the "3D" view is small figures on hexes.
- BETTER: depth (the whole 1805 campaign, company-to-battalion detail), what-ifs, AI/PBEM, a serious bibliography.
- WORSE: looks, learning, price, Windows only, no real course.

### 1.8 Veterans: Napoleonic Wars
- https://store.steampowered.com/app/4202430 , Tactical Boar, early access 28 Oct 2026, Windows, $22.49 ($29.99), 16 or more languages. Reviews 102/132 = 77 %. Now: 16.
- Austerlitz SEEN: objectives "Occupy the Pratzen Heights", "Hold Zuran Hill", "Hold Santon Hill", "Capture Saint Anthony's Chapel" (`g_veterans_sheet.jpg`).
- Ground: not the real one to my eye: **orange autumn trees and woods all over the plateau on 2 December**. A detailed Chinese review makes the same complaint of the Rivoli map. A few dozen units of 200-800.
- Criticism (SEEN): pathfinding, weak AI, AI-made portraits, "better at $10".
- Visual quality: the richest lighting, smoke and water of the real-time games with Austerlitz; a modern interface.
- BETTER: atmosphere, effects, playable story of the day. WORSE: geography, sourcing, bugs, price.

### 1.9 Napoleon at War (Hunted Cow / HexWar / Decision Games)
- https://store.steampowered.com/app/5563200 , **17 Dec 2026**, Windows/macOS/Linux, $19.99, 6 languages. Reviews 46/47 = **98 %**. Now: 25.
- SPI's classic hex games in digital form; Austerlitz in 13 turns with Zuran/Telnitz/Sokolnitz sketched on large hexes (`g_naw_sheet.jpg`). Own public wiki with designer's notes (no scale or sources given there). Reviewers: "zero realism" yet "gorgeous", "accessible".
- BETTER: clarity of a few decisions; tutorial; odds explained before every move: **a lesson in onboarding**. WORSE: abstraction, no relief.

### 1.10 Austerlitz in multiplayer worlds
- **Roblox, Napoleonic Wars**: 26.0 M visits, 151 playing when read, 84.8 % positive (SEEN, RoWatcher). Austerlitz split into 12 smaller maps, announced 12 Oct (or 10 Dec) 2025 after five months of work (REPORTED, fan wiki, blocked to me). Video "800+ players fight at Austerlitz!" 34,801 views (SEEN). BETTER: hundreds of real people in one battle, and the audience is young and huge. WORSE: no reconstruction.
- **Holdfast: Nations at War** (https://store.steampowered.com/app/589290 , Anvil, 2020, $7.99 ($19.99), 26,060/29,139 = 89 %, now 727): no official Austerlitz map found; eight Workshop maps: Battle of Austerlitz 1-3 (Aug 2020; 4,090 subscribers for no. 2), Pratzen Heights (2021; 2,087; search text says removed, the API still returns it), Telnitz/Sokolnitz remake (2023), "Austerlitz" with Sokolnitz castle (2024; 68), AusterlitzBattle (June 2025; 188). First person, up to 150 players.
- **Tabletop Simulator**: 11 Austerlitz tables (SPI 1980: 775 subscribers; The Battle of Three Emperors: 461; Commands & Colors Epic: 311; a map for the International Kriegsspiel Society, IKS, Apr 2024: 67).
- **VASSAL**: 13 results for "austerlitz", 11 of them Austerlitz games, e.g. Napoleon's Triumph (updated last month), Austerlitz 1805: Rising Eagles, La Bataille d'Austerlitz, GMT's Austerlitz. Free. All need the boxed game's rules.
- **Commands & Colors: Napoleonics**: many Austerlitz scenarios on commandsandcolors.net (REPORTED); a digital edition was announced Feb 2026 (REPORTED by ixbt.games, not verified).

### 1.11 Campaign games with an Austerlitz scenario (strategic, no battlefield)
Wars of Napoleon (Ageod 2016, 44/96 = 46 %), Napoleon's Eagles (Avalon Digital 2023, PC/iOS/Android, 101/139 = 73 %, "The Sun of Austerlitz - 1805"), Wars Across the World: Austerlitz 1805 (2017 DLC, $4.99, no reviews), European War 4 and 6 (EasyTech, mobile, 1M+ downloads each; EW6 iOS 4.6 from 6,011; EW4 remaster coming to Steam "over eighty battles" incl. Austerlitz), Muskets of Europe (Android 1M+, 4.7), RISK map pack (2025). None is a competitor of a reconstruction.

### 1.12 Phones, small 2026 apps with Austerlitz
- **Aguila: Napoleon's Campaigns** (iOS, 14 Dec 2026, free start): 17 hex battles; at Austerlitz "take the Pratzen Heights without losing Sokolnitz"; fog; "**every battle shows its sources**, from the Grande Armee's bulletins and Napoleon's correspondence to Petre and Saski"; closes with what really happened. 1 rating. The only mobile game I found that cites primary sources.
- Powder & Glory: Napoleon (23 Dec 2026), Napoleonic Imperial War, Napoleonic Campaigns: War Game, Napoleon Austerlitz (gamebook, 2024, $4.49, 10+ downloads), Res Militaria Napoleon (10K+). Minor.
- Waterloo: Napoleon's Last Day (29 Nov 2026): no Austerlitz, but "every card cites its source", maps "drawn on real terrain data", and **a side-by-side replay of your day with the real one**: a fine idea to note.

### 1.13 Old and dead
- **Austerlitz: Napoleon's Greatest Victory** (BreakAway / Shrapnel, 2002, Sid Meier's Gettysburg engine): the whole battle plus sector scenarios (Pratzen, Telnitz), variants, fog and time of day; Metascore 78 from 8 reviews (REPORTED). Not sold by its maker now; only its case-study page is live (which wrongly says "Russian and Prussian troops").
- Austerlitz (PSS/Mirrorsoft 1989-90): **still sold** on Steam/GOG, $2.49 ($4.99), 2/3 reviews: a wireframe 3D view, charming only (`g_pss_0.jpg`).
- La Grande Armee at Austerlitz (Matrix 2001), Napoleon vs. The Evil Monarchies: Austerlitz 1805, Austerlitz (Lothlorien 1985): not found on sale.
- Cossacks II (GSC 2005, 363/649 = 56 %) has an Austerlitz historical battle (REPORTED, Wikipedia). Imperial Glory (991/1,281 = 77 %): an Austerlitz battle not confirmed.

## 2. Napoleonic or kindred games without Austerlitz, as benchmarks
| title | date, price | reviews, now | why it matters |
|---|---|---|---|
| Mount & Blade: Warband - Napoleonic Wars | 2012, $2.49 ($9.99) | 3,069/3,508 = 87 % | first-person line battles; player-made Austerlitz maps (old videos) |
| Ultimate General: Civil War | 2017, $7.49 ($29.99) | 7,644/8,690 = 88 %, now 484 | the reference for a readable 2.5D battlefield |
| Master of Command (Seven Years' War) | Oct 2025, $19.79 ($29.99) | 3,966/4,352 = 91 %, now 314 | the current standard of the genre; no Napoleonic DLC found |
| Grand Tactician: Civil War | 2021, $15.74 ($44.99) | 1,821/2,472 = 74 %, now 200 | real topography engine, see section 3 |
| War of Rights | 2018 | 12,839/14,653 = 88 %, now 419 | Antietam campaign in first person, known for its surveyed 1:1 ground (from memory, not checked today): a sign that a real field sells |
| Ultimate Epic Battle Simulator 2 | 2023, $1.99 ($19.99) | 6,563/7,844 = 84 %, now 126 | hundreds of thousands of figures; no Austerlitz on its Workshop |
| Battle Grounds III; Battle Cry of Freedom; Rising Front; Easy Red 2 | | 86 %; 73 %; 87 %; 89 % | shooters, no Austerlitz found |
| General Staff: Black Powder (Ezra Sidran) | "Coming soon" for years; designer bundle $49.99 (1/3 reviews) | | 2D on a real period map, 3D line of sight, couriers, three levels of fog of war: the best picture of "what each headquarters sees"; Austerlitz not listed |
| Kriegsspiel ~ 7 Years' War | demo Dec 2025 | | not Napoleonic |
| Carnage & Glory II | | | no Austerlitz scenario found |
| Scourge of War Quatre Bras / Ligny / Wavre DLC; Fields of Glory; March to Glory; Wellington's Victory; Napoleon in Russia; Combat Directive; Napoleon 1813; War Tiles | | | no Austerlitz |

## 3. Announced or dated 2027-2028
| title | date | Austerlitz? | note (from the store or the maker) |
|---|---|---|---|
| **Grand Tactician: Napoleonic Wars** | early access 2027 (REPORTED, video); Steam "to be announced" | not named; starts with Italy 1796 | **battlefields "generated from topography of the exact location", up to 1:1**, couriers, weather; five artists; pre-alpha shots already handsome (`g_gtn_sheet.jpg`). The one most likely to give a real-ground Austerlitz in 2028 or later |
| **Lines of Battle 3D** | 30 Mar 2027 | yes | section 1.3 |
| **Sun of Austerlitz** (Kurin Games) | 2027, PC | title and "from Austerlitz to Waterloo" | 1,160 subscribers, gameplay with modelled figures; page on Steam "coming soon" |
| The Gunner's Campaign | 2027 (demo 10 Dec 2026) | first mission of the French career | you serve one battery |
| Clausewitz - Grande Reforge (mod) | Mar 2027 | not announced | section 1.6 |
| **Project 1815** | 3 Mar 2027 (demo Nov 2026, now 97) | no; generated maps | first person, 80 players, 60,000 troops; **photographic look far above every game here** (`g_p1815_sheet.jpg`) |
| European War 4: Napoleon Remastered | to be announced | yes | toy strategy |
| Cannonade (Q1 2027), Line and Column (June 2027), Battle Standard (1809), Le Petit General (2027), Avant-Garde: Napoleonic Battles, Trumpets of War, True Scale Warfare (320,000 soldiers, Waterloo), War History: Napoleon in Spain, Le Mal de Moscou, Napoleon: 1805 (board strategy), War Room's campaign and naval modes | 2027 or none | not named | |

## 4. VR
- No home-headset game with Austerlitz found. "Muskets VR" to be announced (no Austerlitz). "VR Travelling in 18th-19th Century Europe" (2020, $3.19, 2 reviews) only mentions it.
- **Napoleon, The Immersive Saga** (Sandora VR, location-based, 30-45 min): the council before Austerlitz is one of its scenes; EUR 12-23 a ticket, 4.7 from 2,520 ratings on Fever (REPORTED). Not a battle reconstruction. Overwhelming presence; story "skimmed over" (a visitor).

## 5. Answer to "in what sense is a game a competitor?"
- It competes for the **same evening and the same search words** ("Battle of Austerlitz 3D"), and it sets the visual standard by which the map will be judged.
- It does **not** compete on the question the map answers: what happened, where, when, and how do we know? In a game the real course ends at the first order. Of the games above only WDS gives a bibliography, only Aguila shows sources in play, and Lines of Battle keeps its sources in developers' notes. None labels a position as uncertain.
- So the honest claim is: "the best-sourced moving reconstruction", not "the best Austerlitz simulation". The latter belongs to Scourge of War with its mod, or HistWar.

## 6. What games do that the map should envy
1. Battalion level (SoW mod, Lines of Battle, WDS): the map stays at division and brigade.
2. The mass of men and bodies (Rule of Iron, HistWar 1:1). 3. Smoke, guns, sound of battle. 4. The chateau and Sokolnitz castle as real models (SoW mod).
5. Weather that changes the ground hour by hour (War Room). 6. Onboarding: one button, a short tutorial, odds explained (Napoleon at War).
7. A period engraved plan as the map (SoW mod's Tardieu, General Staff). 8. What-if. 9. Languages: 6 to 16 in most games.

## 7. Found by the way: web projects that are nearer rivals than any game
- **https://battles.hatethespurs.com/austerlitz/** , by hatethespurs. LIVE, opened in Chromium, all 8 chapters seen. One of ten battles. Free, no account, desktop and phone.
  Plays 7:00 am to dusk in 8 chapters (about 2 min 40 s), play, pause, scrub, speeds, closer/farther, "follow the action". Real heights (EU-DEM + SRTM) drawn about 5x; one painted figure = about 50 men, about 70,000 French and 66,000 Allies represented; low sun, mist burning off, breaking ice, fallen and prisoners shown.
  Text: numbers, "What historians disagree about" (ponds, hours, the trap, the sun, "where each unit stood... are estimates"), 14 listed sources, notes on the art. Made with an AI coding tool, like many of these (SEEN in the repo).
  BETTER than the map: **art direction**. Standing among watercolour soldiers, guard cavalry clashing, the broken ice at sunset (`g_hts_sheet.jpg`, `g_hts_aus.png`): more moving and more memorable, understood in three minutes. WORSE: eight short chapters, few units, no unit dossiers, no per-claim source, no fog-of-war analysis, no plans, hard to see the field as a whole; the 9 o'clock "cut glass" scene is decoration.
- https://github.com/mbellabah/kriegsspiel (Sep-Oct 2026, MIT): browser command game of Austerlitz, 07:00-16:00, couriers, orders typed in plain words, last-known enemy markers that fade in 90 min, after-action replay. Hills are invented cones, not relief (`g_mbk_readme.png`). No hosted copy found.
- https://hieuthunhat.github.io/napoleonic-battlefield-simulator/?battle=austerlitz LIVE, opened: "Napoleonic Battle Replay", 2D pixel art, continuous clock, battalion figures (1 = 25 men), Copernicus GLO-30 relief, **every event cites a source and is tagged documented / reconstructed / estimated**. This comes closest to the map's core promise. Detail in files 5 and 7.
- rrainey/napoleonic (hex game of Austerlitz with neural players), dundysm/sea-of-fog (sand table on the Czech 2 m relief), danefroelicher2/Battles, WinterArc21 film: other files.
- iOS: **Living Battle Maps** (William Lawrence, 7 Nov 2026, v2.0.2 of 19 Dec, $4.99, 1 rating): 49 battles incl. Austerlitz; play, pause, scrub to any hour, dispatches, dossier, sources listed, "where the sources disagree, the dossier says so", sound, VoiceOver, offline. 2D map, little sprites, about 14 groups a battle on the shots (`g_ios_6823271041_sheet.jpg`; its Austerlitz not shown). BETTER: breadth, native app, sound, first-person testimony. WORSE: thin ground and few units, paid, Apple only. Atlas Belli (free, 13 battles, Waterloo but no Austerlitz) and Annals of War (free, 128 battles, scroll-driven; Austerlitz not confirmed) are in the same family and prettily made.

## 8. The five strongest rivals of this category
1. **Scourge of War: Remastered + Battle of Austerlitz mod**: real elevations, battalions, castles, whole day, still updated in December 2026.
2. **War Room: Napoleonic Wars**: the only game that sells *watching* the battle unfold with a clock and narrated hours. Weak reputation, very fast development.
3. **Lines of Battle**: real heights, 1805 ponds, sourced order of battle, free on web and phone, 3D on Steam in March 2027.
4. **Total War: Napoleon**: poor history, but the public (1,105 playing at once, 19,570 reviews, now on phones) and the image most people have of Austerlitz; large overhaul mod due March 2027.
5. **HistWar: Napoleon**: 1:1 men, four views, command friction; niche and dear. (Close behind: Rule of Iron for mass, WDS for depth and bibliography.)

## 9. Searches that gave nothing, and gaps
- Nothing found: a new Napoleonic Total War; a new Slitherine/Matrix Napoleonic game for 2026-27; an official Holdfast Austerlitz map; a dedicated Minecraft Austerlitz; an Austerlitz on UEBS 1/2, Bannerlord, Warband, Attila, Arma 3, Garry's Mod, Cities: Skylines, Civilization VI, Rising Front, Easy Red 2 Workshops; a Czech 3D game of Slavkov; a Quest game; a Carnage & Glory Austerlitz; a console game with Austerlitz beyond Cossacks/Total War ports (not searched shop by shop).
- Queries (about 45): Steam store search for austerlitz, napoleon, napoleonic, 1805, waterloo, borodino, black powder, horse and musket, kriegsspiel, grande armee, bonaparte, wagram, line battle, musket, plus 30 title look-ups; Steam Workshop "austerlitz"/"pratzen" in 17 games; App Store in us/fr/gb/cz; Google Play x3; YouTube x17 incl. Czech "bitva u Slavkova hra", Russian, Chinese; web searches in English, French, Czech, Russian, Chinese; GitHub repositories and pull requests; VASSAL library.
- Blocked: itch.io, MobyGames, GameSpot, ModDB, Fandom, wiki.gg (bot walls); YouTube watch pages (descriptions unread; titles, views and thumbnails only); Discord; Steam "owners" estimates not looked up.
- Not opened because paid or needing an account: every game. So nothing here on real frame rate, sound or play quality; "ground not real" for Total War and Veterans is my judgement from pictures, not a measurement.
- Dates "release 2027" are makers' plans; Lines of Battle had promised late 2026.


---

# 4. Waterloo and the 1815 campaign: interactive maps, 3D, web, app, AR/VR, museum, GIS
Researched 2 January 2027. All screenshots are in `shots/`, prefix `wl-`.

**Marks.** SEEN = opened or measured by me. REPORTED = said by the named source. **[REPO]** = read in a file of the maker's public GitHub repository
(readme, docs, pull request text, data file). Treat [REPO] facts as
the maker's own claims, not as things seen on the live site. Software WebGL (no graphics card) was used: I make no judgement of any rival's speed.
"Ours" = this Austerlitz map, as described to the researcher.

---
## A. The strongest live rivals (in a browser and free, except A7, a paid Apple app; the ones that show a date were made or changed in late 2026)

### A1. Orbiseum (until December 2026 "MapHistory"): Waterloo in 2D and 3D. ALSO HAS AUSTERLITZ AND LIGNY IN 3D
- URL: https://orbiseum.com/#waterloo (and `#austerlitz-3d`, `#ligny`) | maker Hilthart Pedersen | 2026, renamed Dec 2026 [REPO] | web; iPhone/iPad/Mac/Apple TV test apps [REPO] | free, no account, no ads [REPO] | English and German (EN switch SEEN) | LIVE, opened and stepped.
- SEEN, Waterloo: 18 phases from 06:00 to "Night, pursuit towards Genappe"; play, previous/next, scrub bar, speeds 1/2x to 4x, sound and music; relief exaggeration 1/4/8/12/16x (default 4x); contours; models on/off; view "Historical map" (the 1908 Haweis plan draped on the relief, in a wooden frame) or "Landscape" (fields, woods, houses, stream); about 22 to 25 unit counters with arm symbols, arrows and "engaging/firing" dots; figures of soldiers and guns with smoke; markers switch between activity, commanders, troops, casualties; a forces-and-losses table; photo button.
- SEEN, sources panel: linked sources for strengths, losses, timing; says "Selected formations, schematic movements and compressed time", positions illustrative, modern Copernicus GLO-30 heights, landmark fit 39 m RMS on five points. Not per claim: no grade on a unit's position, no disputed readings side by side.
- SEEN, Austerlitz: 11 phases 04:00 to 16:30, night light and valley fog in the landscape view, about 20 counters, unit card with commander, strength 11,550 for Langeron's column, "Casualties unavailable"; sources panel: map from Johnston's atlas of 1852, 19 landmarks, **average error 230 m**, three general web accounts (World History Encyclopedia, History of War, Fondation Napoleon).
- [REPO] 110 battles; figures with dress by unit type, flags moving; weather by battle; trees and houses invented; "one figure stands for hundreds of men"; made with an AI coding tool.
- Visual (wl-orb-1.png, wl-orb-land1.png, wl-orb-close.png, wl-orb-austerlitz-close.png): the draped antique map with its wood edge is handsome, arguably the best-looking first impression of the group. The landscape view is pretty from afar, toy-like near: low-polygon trees, printed map letters show through the grass, few figures.
- Reach: not found. Criticism: not found.
- BETTER than ours: breadth (110 battles), music and sound, antique map draped on relief, two languages, apps on Apple devices, switchable relief exaggeration, photo sharing. WORSE: 20-odd formations against every division/brigade, 11 to 18 keyframes with interpolation, positions "not measured", 230 m map error at Austerlitz, no per-statement evidence, no plans of both sides, no fog of war.
- **Verdict: the most direct rival found. It does our exact battle, in our exact medium.**

### A2. Battlefield Atlas: Waterloo, Quatre Bras and Ligny, and Austerlitz
- URL: https://battlefieldatlas.app/battles/waterloo/ , map at `/#waterloo` | founder Ronnie Adkins | map changelog starts 9 Nov 2026, last change 1 Jan 2027 (SEEN) | web (Mapbox), "BETA"; iOS/Android "on the way" | all maps free; membership $39 a year or $4.99 a month, $199 founder | LIVE, opened, stages 1, 3, 9 played.
- SEEN: 10 stages 11:00 to 22:00, next/previous and auto-play with animated unit moves between stages (no continuous clock); many dozens of unit blocks (my impression, not counted), from single battalions (52nd, 30th) to whole divisions, **every block traced from Craan's 1816 survey**, georeferenced on six farms and a church (31 m RMS); 3D relief tilt; base maps streets, satellite, terrain, dark, "In 1815"; two period maps to drape with an opacity slider; 36 paintings and photos pinned where they belong; a **switch between "Modern reconstructions" and "Siborne / Pelet"** that changes the positions; off-screen pointers ("19 units, 384 m"); guided tour of 8 cards; weapons; casualties with sources and "certainty"; a "then and now" section on how the ground changed, each line sourced; share link; Google Earth download.
- SEEN, honesty apparatus: an **accuracy score out of 100 with four published parts** (sources, fixed points, movement detail, corroboration): Waterloo 88, Austerlitz 70, Quatre Bras and Ligny 70, Wagram 67, Borodino 66; "approximate" marks with reasons; public changelog ("Waterloo re-checked ... removed a French division that was not at the battle ... accuracy 92 to 88").
- Visual (wl-ba-map-1, -2, -3.png): clean, professional map product. Modern motorways and restaurants stand under the troops, so no sense of 1815 unless the period layer is on; no soldiers, buildings, weather or light.
- Reach SEEN: 21 of 250 founder places sold; YouTube channel joined 2 Dec 2026, 14 subscribers, 2,736 views, 60 videos. So: tiny audience so far, very fast production ("22 new battles this week").
- BETTER than ours: finer units at Waterloo and a survey-grade base; the published score is easier to grasp than our A/B/C; a one-click switch between rival reconstructions; pinned period pictures; period map overlay; several hundred battles; teachers' page; changelog in public. WORSE: stages not a clock, modern basemap, no troops or villages in 3D, no per-statement labels, no command/fog-of-war layer, its Austerlitz is scored only 70.

### A3. Could Napoleon see the Prussians coming? (waterloo-sightlines)
- URL: https://waterloo-sightlines.netlify.app | no name on the page; REPORTED as made with an AI tool called "Astra" (nerranetwork.com, 27 Dec 2026; BigGo and PulseAugur listings) | Dec 2026 | web, three.js | free | LIVE, all views opened (page asks search engines not to index it).
- SEEN: one question answered as a visual essay. Telescope view from farm, inn, hill or tower; slider moves the Prussian column along its road; march in 3D among modelled infantry; plan; section drawing of eye-to-hat line; verdict text ("Both surveys leave about 90 cm of clearance"). Two terrain sources compared: Belgian NGI 20 m grid and Wallonia's 2021-22 laser survey at 0.5 m; 81 observer positions, 491 village points; earth curvature; tree-screen tests. Ten long notes with page numbers; disagreement (Siborne, Houssaye, Damiens, Adkin, Clausewitz) argued openly; **all data, scripts and a Blender model downloadable (72 MB)**.
- Visual (wl-sightlines.png, wl-sl-tel.png, wl-sl-march.png): elegant typography, the best editorial page here; soldiers are well-made toy figures, better than most close-up.
- BETTER than ours: it is the model of how to present a "what could headquarters see" result: one question, a tested claim with its margin in centimetres, two elevation sources, data to download, a view through the commander's eye. WORSE: one question only, no battle, no clock, no units.
- Reach: a podcast/blog item and link aggregators; numbers not found.

### A4. Moving Polygons: The Battle of Waterloo hour by hour
- URL: https://www.movingpolygons.com/blog/battle-of-waterloo-map-1815 | map by user chrisjager | article 30 Nov 2026, map updated 23 Dec 2026 (SEEN) | web map platform (Mapbox), embeddable, video export | free | article LIVE and read whole; the map ran only as a small embedded player in my browser (at 18:45), the full-size page kept its loading ring for 50 s (my connection or the site: unknown).
- SEEN in text: 17 June evening to 19 June with Wavre, 36 moments, brigades or divisions as blocks of their frontage, ground coloured by holder, farms change colour, arrows, woods from the Ferraris map; hand-drawn "old war map" style with pixel-art soldiers. Times follow De Wit; "every clock time is +/- 30 minutes", positions "50 to 150 m error", holders checked by "691 place tests"; where sources differ both are given in captions.
- It also has a Battle of Austerlitz map (linked on the page, not opened by me).
- BETTER than ours: covers the whole campaign's last three days incl. Wavre; territory colouring; embed and video download; states its error in metres and minutes in one sentence. WORSE: flat, no relief model, 36 keyframes, no per-position grade, fewer interactions.
- Screenshots: wl-movingpolygons.png, wl-mp-1.png (page with the small player).

### A5. Theatre of War (Battles of Europe 100-1945): Waterloo and Austerlitz dioramas
- URL: https://hatsu57.github.io/theatre-of-war/ (search "Waterloo") | GitHub user Hatsu57 | 2026 | web 3D | free, no account | LIVE: entered, opened the Waterloo dossier, played phase 1 and jumped to phase 3.
- SEEN: start screen counts 368 full dossiers, 6,264 catalogued battles, **240 tactical replays**; Austerlitz 1805 listed among the related battles. Waterloo replay: 5 phases (Hougoumont 11.30; D'Erlon and the heavy cavalry; Cavalry against squares 4-6 p.m.; La Garde recule; General advance); about ten named groups (Reille, Grand battery, La Haye Sainte, Allied centre and left, heavy brigades, D'Erlon, Lobau, Guard, Prussians) of animated miniature soldiers that fight, with smoke, farms, church, trees, arrows; previous/next/pause; switches "Commentator" (spoken) and "Director" (automatic camera); dossier with forces and losses as ranges, weather, terrain, key moment, "soldiers of the time" models; "Ground view" button (not opened). Dossier links to Wikipedia only; no source per claim.
- [REPO] ragdoll physics, synthesised battle sound, period music; the diorama terrain is "built from the replay's features", unit positions "schematic", fighting between phases "illustrative"; ground view uses 2016 satellite images.
- Visual (wl-tow-dossier.png, wl-tow-replay.png, wl-tow-replay3.png): **the most exciting picture in the group**: dense, readable, individually animated men who load, run and fall, a cinematic camera, a dark gold interface like a strategy game. Blurry in my capture, probably a low quality level on my slow machine.
- BETTER than ours: spectacle, close combat, commentator, sound, automatic direction, soldier close-ups. WORSE: toy board, not the real field; five steps, no clock; corps as blobs; no positions' sources; nothing on uncertainty beyond ranges.

### A6. Chronos Earth: Waterloo on the globe
- URL: https://bunhead.github.io/chronos-earth/ (search "Waterloo", then "Zoom to battle") | GitHub user BunHead | Waterloo scene added about Dec 2026 [REPO] | web (globe + 3D) | free | LIVE, scene opened.
- SEEN: globe with a 4.6-billion-year timeline; the Waterloo scene is an "on-map reconstruction" with 5 stages on a "battle clock" (11:30, 13:30, 16:00, 18:15, 19:30), play, camera presets (allied ridge, La Belle Alliance, Hougoumont, Plancenoit, orbit), "Sky & Weather", 8 landmarks with sources, and the sentence "Time: about 11:30 local mean time (sourced). Positions are schematic." Event cards carry an **evidence label** ("Fact", with "Why?" and source).
- [REPO] 17 formations, about 1,040 figures; every field in the scene file labelled sourced / hypothetical / unknown; **Lion's Mound removed and trees and roofs filtered out of the height model, said openly**; the fall of La Haye Sainte labelled hypothetical because no source read gives a clock time; automated accessibility audit.
- Visual: wl-ce2.png, wl-ce4.png.
- BETTER than ours: the battle sits on a whole-Earth timeline; names its surface corrections. WORSE: 5 stages, 17 formations, almost everything sourced to Wikipedia.
- **Note: the only other project found that labels claims by kind of evidence, as ours does. Ours is no longer unique in the idea, only in the depth.**

### A7. Living Battle Maps (iPhone/iPad app): Waterloo and Austerlitz
- App Store id 6823271041 | William Lawrence | released 7 Nov 2026, v2.0.2 of 19 Dec 2026 | $4.99 | 1 rating (5.0) on the US store | NOT OPENED (paid app); store page and its pictures SEEN.
- REPORTED by the store text: 49 battles of nine wars incl. Trafalgar, Austerlitz, Waterloo; "terrain, rivers and roads sit under every unit, and a clock you can scrub"; follow one unit, read what people there wrote, and at a commander's decision choose what you would have done (16 battles incl. Waterloo); dossiers; sound; VoiceOver.
- Visual (wl-livingbattlemaps.png, store pictures of other battles): flat parchment map with little rows of drawn soldiers, very legible, well typeset. 2D.
- BETTER: decision moments, dispatches, eyewitness words, offline native app. WORSE: 2D, paid, Apple only.

---
## B. Live but smaller

| Product | Facts (SEEN unless said) | Better / worse than ours |
|---|---|---|
| **Borders of Time, Waterloo replay** https://www.bordersoftime.com/battles/waterloo | 6 phases, Play and slider, 13 or so corps blocks on shaded relief of today, symbols for cavalry/artillery/routed; sections "What is uncertain on this map" (6 honest points) and "Sources" (Barbero, Adkin, Hofschröer, Roberts, Glover, the Despatch); strength and loss ranges; advertising on the page. wl-bot2.png | Better: one plain uncertainty list and book list any visitor reads in a minute. Worse: 2D, 6 steps, corps blocks |
| **Battles of Europe** https://battles-of-europe.vercel.app/battle/waterloo-1815 | Dark, elegant page with sides, strengths as ranges, locator with 1815 borders (wl-boe2.png). Animated schematic map for 14 battles incl. Waterloo and Austerlitz [REPO], map not seen moving by me | Better: typography. Worse: an article with a sketch |
| **Waterloo-3D-ModelV1** https://hal282.github.io/Waterloo3D | Qgis2threejs export, student or hobby work; modern satellite photo on nearly flat relief; red and blue polygons for the crisis of the battle after Alison's map; layers by arm with opacity; click for commander. Page says only the French army is finished and details may be wrong (REPORTED by search text). No time, no Prussian shapes in colour, no buildings of 1815. wl-hal282.png | Better: layer opacity by arm. Worse: everything else |
| **FrenchEmpire.net** (N. D. Jensen) https://www.frenchempire.net/battles/waterloo/ ; also Ligny | Google Map with rectangles for corps and divisions, two states ("early afternoon", "late afternoon and evening"), satellite switch. wl-fe2.png | Better: nothing but age and search rank. Worse: static |
| **PBS "Interactive Battle Simulator"** https://www.pbs.org/empires/napoleon/n_war/ibs/ | 2000, Java/Flash era. Instruction pages LIVE; you choose Napoleon or Wellington, about eight "situations" with a map; needs the old Java plug-in, so the game itself is dead in any modern browser. wl-pbs.png | Better: the visitor decides. Worse: does not run |
| **HistoryMaps, Battle of Waterloo** https://history-maps.com/story/Battle-of-Waterloo | 15 or so dated story steps with pictures; "one free read this month", then sign-in or from $30 a year; pop-ups cover the page. wl-historymaps.png. Map part not seen | Better: reach, many languages. Worse: paywall, an illustrated timeline rather than a battle map |
| **Brown University, Waterloo 1815** https://library.brown.edu/cds/askb/waterloo/battle.html | Text timeline with pictures from the Anne S. K. Brown collection. wl-brown.png | Better: authority (two rivals above cite it). Worse: no map |
| **National Army Museum**, **Royal Armouries**, **Age of Revolution** (ex Waterloo 200) | Articles, objects, pictures; no interactive map found. wl-nam.png, wl-ra.png, wl-aor.png | Authority and schools audience only |
| **Battle of WaterLOD** https://waterlod.github.io | Linked-data student project (Bologna), no map | n/a |
| **Atlas at hand** https://atlasathand.com | Live (wl-aah.png). Fifteen battles incl. Waterloo playable "on the ground of their day" [REPO]; the Waterloo story not opened by me | Each layer names source and certainty [REPO] |
| **Steel & Sovereigns** | Campaign learning app with Napoleonic timeline; Waterloo as an event only | n/a |
| **Atlas Belli** (iOS, free, Nov 2026, no ratings) | Waterloo among 13 battles; animated phases, "where the sources disagree, we say so" (store text); NOT OPENED | 2D |
| **Waterloo: Napoleon's Last Day** (iOS, 29 Nov 2026, no ratings) | Decision game 16-20 June; each card cites Clayton or Houssaye; order messages can go astray; "maps drawn on real terrain data" (store text); NOT OPENED | Better: turns uncertainty of orders into play |
| **BattleLens** (iOS, Aug 2026) | 4,700 battles on a satellite map, text entries; NOT OPENED | No battle replay |

---
## C. Dead, moved or withdrawn
- **JunIBIS** (junibis.be), 2015, A. Heughebaert and E. Iven, volunteers, four languages. The closest ancestor of our idea: static, dynamic (hour by hour) and place maps of **all units of the whole campaign 14-19 June 1815**, on Ferraris and modern maps, a database of "more than 10,000 entries", CC-BY, sources listed. They stated their error: **"+/- 2 hours for the chronology and +/- 2 km for the position"** and that describing the campaign to five minutes is "simply IMPOSSIBLE" (REPORTED: interview, napoleon.org, June 2015). DEAD on 2 Jan 2027: the name no longer resolves (two routes tried). Web archive has a copy of 16 June 2026 which I could not load. The publisher's page still links to it (wl-junibis.png).
  Lesson for us: a better-sourced free map of a more famous campaign vanished in about eleven years for want of a home.
- **Waterloo200.org**: the domain now redirects to an unrelated commercial site (puravidabybrandt.com). Its content lives on at ageofrevolution.waterlooassociation.org.uk. No "animated map" found there.
- **Waterloo app, University of Liverpool / Prof. Charles Esdaile** (about 2018, v1.0 of 13 May 2020, 101 MB, free): 8 tours, GPS, 145 points, photographs, first-hand accounts. WITHDRAWN: App Store page and the university's page both 404. REPORTED from a Czech mirror and search text.
- **Salford University student app and simulation** (2018, with Waterloo Uncovered): REPORTED by a news page that would not load; no product found.
- **LiveTour5D VR on the Lion's Mound** (17 June 2016; made by The Virtual Dutch Men): three minutes of troop movements from the real viewpoint, four languages, 3 euros, April to September; "180,000 soldiers ... 6 square km", "thousands of visitors" (REPORTED: RTBF, L'Avenir, a VR archive page). Nothing on the Memorial's site today; no proof of an end date.
- **Hougoumont AR/VR** (Stuart Eve, Tony Pollard, Waterloo Uncovered, 2017-2020): prototypes described in papers; no release found.
- **Google Cultural Institute**: only a British Museum picture story found; no 3D or Street View product of the battlefield.

---
## D. On site only (museum or guide), NOT OPENED
- **izi.travel "Waterloo 1815, in the footsteps of the battle"**: free 14 km audio tour by the Walloon Brabant tourism federation and the 1815 guides (REPORTED by search text).
- **Pan Immersion, virtual Hougoumont**: VR model shown by Stuart Eve in a Waterloo Uncovered online lecture (REPORTED); only the lecture is public. **Project Hougoumont** (projecthougoumont.com): restoration fund with a video tour, no 3D or map (REPORTED).
- **Memorial 1815, Domaine de la bataille de Waterloo** (opened May 2015): relief model of about 30-33 m2 at 1:72 that sets out the forces, animated maps, a film by Gérard Corbiau on a screen of about 25 m with 3D and vibrating floor, a visitor app in nine languages by one report and "at least five" by another, the 1912 Panorama with zoom points in the app (REPORTED: press files of 2021 at the Fondation Napoléon, L'Avenir, Visit Wallonia). Target 300,000 to 500,000 visitors a year (Euronews, 2015). Adult ticket about 15 euros (2025 re-enactment page). **No online 3D of the battle on its site (SEEN).**
- **"After the Battle"**, AI-guided projection, 18 June to 31 Dec 2026, 15 euros, 17 minutes: page says FINISHED (SEEN); Visit Wallonia says to the end of 2027.
- **"Napoléon, l'épopée immersive"** (Sandora, VR, about 30 minutes): has scenes of **Austerlitz in mist**, cavalry charge, artillery. Its Waterloo Memorial page is now 404 (SEEN); REPORTED as shown there in 2026.
- **National Army Museum, London**: Siborne's model with a "multimedia interpretation"; the whole model was 3D-scanned (Waterloo Uncovered; NAM via Stanfords blog) and shown with augmented reality. **The scan is not public anywhere I could find**, including Sketchfab.

---
## E. 3D models and film (for the picture comparison)
- **Conquer or Perish: Waterloo 1:1 reconstruction** (YouTube channel, 142 subscribers; trailer about a week old, 6,629 views, 2 Jan 2027). "In-game footage", "early development", a ten-part documentary announced; nothing to open yet. Stills (wl-yt-montage.png, top row) are **far beyond our picture**: a detailed Napoleon, dense battalions, full countryside. WATCH THIS ONE.
- **"I created the 1815 waterloo battlefield in 3d"** (Europe in the age of gun powder, 74,325 views in 4 months): Blender model; video only.
- **firefly-history, "Waterloo in 3D, hour by hour"** (18 views, one week old): Hougoumont, burning château and Guard column in real-time-style 3D; stills better built and lit than most web maps. Video only.
- **Battle Maps, "Hougoumont in 3D"** (31 views, two weeks old): block figures, arrows. Video.
- Audience for plain animated maps: Epic History "Waterloo 1815" 6,385,206; its new 35-minute film 1,622,829 in two months; "Battle of Waterloo using Google Earth" 1,212,855; National Geographic 360-degree video 1,701,782; Day Line History "every hour" 155,697 in one month; **Musée de l'Armée, "Animated Strategic Map", 54,951** (8:57). All view counts SEEN on YouTube on 2 Jan 2027.
- **Sketchfab**: no model of the battlefield or armies. British infantry and guns by Andy Woodhead (11,051 and 1,647 views), low-polygon Hougoumont and La Haye Sainte by "buildmdr" (768, 798, and 328 views), excavation scans by MOLA (298 and 1,538), a captured Lion's Mound (771).
- Steam: Scourge of War Waterloo with Ligny and Wavre add-ons (Sept 2024, $4.99 on sale), RBM Studio's Waterloo (2025), a DOS-era "Waterloo" re-issued in 2019, Wars Across the World. Games: left to the games report; review totals not obtained (the store returned nothing).

---
## F. GIS and viewshed studies
- The sightlines site (A3) is the only public viewshed of the battle found.
- Michel Damiens, *La bataille de Plancenoit* (2012): hand-drawn terrain section from Rossomme to Saint-Lambert (REPORTED by A3).
- Schnurr, Kavanagh, Hill (FIG 2003): GPS survey of the field and volume of the Lion's Mound. Waterloo Uncovered: GIS of finds, geophysics (Bournemouth PhD 2024). None is an interactive public product.
- No ArcGIS StoryMap or Cesium story on Waterloo found.

---
## G. What this means for the Austerlitz map (honest)
1. **The field is changing now.** Every dated rival carries a date of November or December 2026 (A2 changelog from 9 Nov; A3 talked about on 27 Dec; A4 article 30 Nov; A7 released 7 Nov; A1 renamed and A6's Waterloo added in Dec [REPO]); A5's date was not found. A1 and A6 say in their repositories, and A3 by report, that AI tools built them. A1, A2, A4, A5 and A7 already list Austerlitz; I opened only A1's and saw A2's score.
2. **Nobody found combines** a continuous minute clock, every division and brigade, real relief with villages, and a grade and source on each position and statement. That remains ours.
3. **Each rival beats us somewhere** (judged against a written description of our map; I did not open ours)**:** A5 on spectacle and sound; A1 on first impression, breadth and languages; A2 on period-map overlay, switch between rival reconstructions and a score people understand; A3 on telling one evidence-based story; A4 and JunIBIS on stating their error in metres and hours.
4. **The gap in ideas worth copying:** a period map draped on the relief; a one-tap switch between two accounts where they disagree; one sentence on the page that gives the typical error in metres and minutes; one viewshed question told as a story, with the data to download; optional sound.
5. **No museum, broadcaster or newspaper has a live interactive Waterloo today.** The competition is individuals, not institutions.

## H. Five strongest rivals
1. Orbiseum: same battle, same medium, free, bilingual. 2. Battlefield Atlas: best-sourced positions at scale, fast growing. 3. Theatre of War: best show. 4. Waterloo sightlines: best evidence story. 5. Moving Polygons: whole campaign, embeddable. (Watch: Conquer or Perish, Chronos Earth.)

---
## I. Searched without result
Queries run: 41 web searches (27 in the thorough mode), 5 YouTube searches, App Store, Steam and Sketchfab searches, in English, French, Dutch and German:
- **Bicentenary interactives of 2015**: BBC iWonder, Guardian, Telegraph; RTBF, Le Soir, La Libre, Le Monde, Le Figaro; De Standaard, VRT, Volkskrant, NRC; Spiegel, ZDF, Planet Wissen. Found only a static Graphic News infographic (March 2015). My searches cover today's index: such pieces may have existed and died. I did not find an archived copy of any, and cannot say they never existed.
- Waterloo 200 "animated map"; Google Cultural Institute 3D; ArcGIS StoryMap / Esri scene / Cesium story; viewshed papers; three.js/WebGL/deck.gl/MapLibre/Godot projects; sites on github.io, vercel.app, netlify.app; r/Napoleon "I built"; Meta Quest or Steam VR; AR at Hougoumont 2019-2024; binoculars, Timescope, "virtual time travel"; Dutch VR/app for Quatre Bras; Ligny/Wavre interactive; "UnWaterloo", "Waterloo Reality", "Uplive": nothing under those names; a Ferraris map in 3D over Waterloo: none (the Ferraris sheets themselves are on the KBR and Walloon map services).
- App Store search (GB, BE): no dedicated Waterloo guide app came up; no official Google Play page found by web search.

## J. Limits of this report
- No graphics card here: 3D was seen slowly and at low quality, and I say nothing about smoothness. I did not test any rival on a phone.
- Not opened: paid or Apple-only apps (A7, Atlas Belli, Waterloo: Napoleon's Last Day, BattleLens, TestFlight of A1), everything in museums, the Austerlitz maps of A2, A4, A5 and A7, Theatre of War's ground view, Moving Polygons at full size, Atlas at hand's Waterloo, HistoryMaps past its pop-up.
- Blocked: web.archive.org page copies, OldMapsOnline's 3D view (robot check), Digg, PulseAugur, most YouTube watch pages (titles, makers and counts come from search results and stills), Steam review totals, Google Play not searched.
- The Steam prices above are sale prices of 2 Jan 2027.
- Accuracy of the rivals' history was not checked, except that their own pages were read.
- Facts marked [REPO] came from repository files and should be re-checked on the live sites before they are quoted to anyone.


---

# 5. Other Napoleonic battles and campaigns: interactive maps, 3D, apps, AR/VR, museum digital products
Written 2 January 2027. SEEN = opened and looked at by me in Chromium 1440x900 (software WebGL) or measured from its own data files; REPORTED = someone else's words. [REPO] = a fact I read on a GitHub repository page or file; every judgement below rests on the live site. Screenshots are in `shots/`.

## A. The two that matter most (both ALSO contain Austerlitz)

### A1. Orbiseum (until December 2026: MapHistory) — the closest product in kind: free web, 3D terrain, play/scrub, MANY Napoleonic battles
- URL https://orbiseum.com (battles: https://orbiseum.com/#battles ; Austerlitz: https://orbiseum.com/#austerlitz). Repo github.com/h3pdesign/Orbiseum (old name MapHistory redirects).
- Maker: one person, Hilthart Pedersen ("h3p"), (c) 2026, code written with Claude Code (its pull requests say so) [REPO]. 4,355 commits, 1 star, 0 forks [REPO]. Updated daily: "What's new" items dated 1 January 2027 (SEEN). The Napoleonic battle theme was added 23 December 2026 (PR #11), five more sea battles on 24 December (PR #244) [REPO].
- Type/platform/price: website (WebGL 2), desktop and phone; free, no ads, no account; "Buy me a coffee". TestFlight betas for iPhone/iPad, Mac, Apple TV [REPO]. Languages in the menu: English, German, French, Spanish, Danish (SEEN).
- Status: LIVE, opened and played (Austerlitz, Borodino, Leipzig, Trafalgar; list of all).
- Scope (SEEN on the page): 110 animated battles from Marathon to Leyte. Napoleonic land battles: Lodi, Rivoli, Pyramids, Marengo, Austerlitz, Jena, Eylau, Friedland, Aspern-Essling, Wagram, Salamanca, Borodino, Vitoria, Dresden, Leipzig, Ligny, Waterloo. Napoleonic sea battles: about 30, from the First of June to Lyngor, with Nile, Copenhagen, Trafalgar, Basque Roads, Grand Port, Lissa.
- Austerlitz in it (SEEN): 18 counters at the opening, 19 with Soult's heavy guns later, at corps/division/column level (French III, LEG, STH, VAN, I, V, MU, OUD, IG, SA, 12; Allied KIE, 1C-5C, BAG, RG); 11 phases 04:00 to 16:30 ("A cold night ... The last shots"); play, pause, scrub, 1/2x to 4x; counters move between phases and leave a dashed past route; markers for moving/engaging/firing/fighting; unit report card on hover or click (e.g. "STH, Saint-Hilaire's division, Marshal Soult, Gen Saint Hilaire, Strength 23,600 (IV Corps in total), Casualties unavailable"); marker modes Activity / Commanders / Troops / Casualties; forces and losses table; sound of guns and music; photo button.
- Terrain (SEEN): real elevation (Copernicus GLO-30), relief selectable 1x/4x/8x/12x/16x, default 4x at Austerlitz and Borodino, 12x at Leipzig; contour switch; two skins: the A. K. Johnston plan of 1852 draped over the relief, or a generated "Landscape" (fields, woods, water, village houses). Fog drifts in the landscape view. Tin-soldier blocks (a few dozen figures a formation) when zoomed in. Ground is blurred close up; buildings are generic.
- Sources (SEEN in its own "Sources and interpretation" panel): "Selected formations, schematic movements and compressed time. Positions are interpreted from the accounts below and the printed plan. They are not measured." Accounts = World History Encyclopedia, History of War, Fondation Napoleon page; plan = Johnston 1852 (Rumsey). Fit: 19 landmarks, average error 230 m (Jena 303 m, Borodino 315 m, Wagram 354 m, Leipzig 207 m [REPO]; invented, by its own word: single trees and houses, fields, land beyond the map edge, exact dress [REPO]). No per-statement source, no grade, no disagreement shown; "Modern lakes, quarries and embankments are included" in the relief.
- Visual (my eye): clean, modern, consistent interface; the Trafalgar sea view with sun, swell and rigged ships is genuinely handsome; the land battles look like a board game on an old map, readable at once but coarse close up. Files: 5_orb_austerlitz_3d_0..3.png, 5_orb_aus_view0/1.png, 5_orb_aus_zoom.png, 5_orb_aus_2d.png, 5_orb_borodino_3d_0/2.png, 5_orb_leipzig_3d_0/2.png, 5_orb_trafalgar_3d_0/2.png, 5_orb_battles.png, 5_orb_emperor.png.
- Reach: not found (1 GitHub star). Criticism: none found.
- BETTER than our map: breadth (110 battles, 17 of them Napoleonic on land, in one interface), the period map draped on the relief, contour switch, selectable vertical scale, sound and music, five languages, photo button, native apps, table models, sea battles; it reads in ten seconds.
- WORSE: 18 schematic counters against every division/brigade; straight slides between eleven phases; tertiary sources only; IV Corps' strength repeated for each of its divisions; no claims, grades, plans, fog of war, command analysis, dossiers; 230 m average error of the map fit.

### A2. Napoleonic Battle Replay — the closest in METHOD: battalion level, per-keyframe confidence, a source on every event
- URL https://hieuthunhat.github.io/napoleonic-battlefield-simulator/ (repo github.com/hieuthunhat/napoleonic-battlefield-simulator). Maker: GitHub user hieuthunhat. 165 commits, 0 stars, MIT code, CC BY 4.0 data [REPO]. Its OSM extract is of 14 December 2026 and a cited Wikipedia revision of 5 December 2026, so it is weeks old (SEEN in its data).
- Type/platform/price: website, 2D pixel art (PixiJS), free, English. Status: LIVE, opened and played.
- Battles: Waterloo, Austerlitz, Borodino, Leipzig (Leipzig is open on the live site, although its README called it unfinished [REPO]).
- Austerlitz measured from its own JSON (SEEN): 164 tracked units (brigades, regiments, battalions, guns), 6,926 keyframes, 07:00 to 17:00, every keyframe with position, facing, formation (line, column, square, skirmish), state (marching, engaged, melee, wavering, routed, rallying ...), men left, morale, a confidence word and a source reference. Confidence: 71 documented, 741 reconstructed, 6,114 estimated. 71 events (49 documented, 21 reconstructed, 1 estimated), each shown on screen with its label and full citation. Headquarters of the commanders are tracked too, with notes.
- Sources cited (SEEN): Stutterheim 1807, Duffy 1977, Goetz 2005, Nafziger orders of battle 805LCI/805LCJ (after Alombert and Colin), the 30th Bulletin, the Moravian stable cadastre 1:2,880 (1824-1836) for the villages and ponds, Copernicus GLO-30, OpenStreetMap, Wikipedia's order of battle "as a pointer".
- Time: continuous, play/pause/scrub, four speeds, "next event" key; head-counts of each army fall as the day goes (at 10:30 French 72,840 of 76,287; Russian 65,790 of 68,810; Austrian 15,210 of 17,545). One figure = 25 men; the dead stay on the field [REPO for both; the lines of figures SEEN].
- Visual: 2D pixel art with shaded relief; at far zoom a clutter of labels over green; close up, lines of tiny soldiers in true frontage. Honest eye: charming but hard to read; no 3D, flat heights. Files: 5_nbr_title.png, 5_nbr_aus_0.png, 5_nbr_aus1030.png, 5_nbr_aus1030z.png, 5_nbr_aus1030zz.png, 5_nbr_bor0800.png, 5_nbr_bor0800z.png, 5_nbr_leip.png.
- Not tested: I did not click a unit, so I cannot say whether its card shows the confidence word of that keyframe; the events do.
- Reach: none found (0 stars).
- BETTER than our map: finer unit level (battalions and regiments, formation, state, morale, men remaining minute by minute), the full order of battle as a clickable tree, citation visible beside every event without opening anything, four battles in one engine, casualties on the ground, open licence, chiptune marches, shareable link with the minute.
- WORSE: no 3D terrain; 88% of its own keyframes are "estimated"; one source reference for a whole track; starts at 07:00; no plans, no fog of war, no disagreement between sources shown as such, no guided tour; poor label legibility; English only.


### A3. Two more that touch Austerlitz directly
- **Napoleon, l'epopee immersive / The Immersive Saga** (Sandora, Paris), https://napoleonvr.com — free-roaming VR show, about 30 minutes, headset, paid (Canadian Museum of History: from 30 CAD, 20 CAD added to admission, 14 May 2026 to 10 January 2027, two spaces of 12 visitors: REPORTED by the museum's page and press release). Its scenes, SEEN on its page: Austerlitz ("the sun rises on the Emperor's greatest triumph, in the mist and the crash of the guns"), the cavalry charge, the artillery's fire, the Vendome column, the Arc de Triomphe, the departure for exile; a visitor's review names a footbridge over an icy lake. Scientific committee: Francois Houdecek, David Chanteranne, Pierre Branda. Google 4.8/5 (claimed on its own page). Cities SEEN in its list: two in Paris, others; REPORTED: Brussels, Toulon, Beziers, Eindhoven, Gatineau. Experience NOT OPENED. BETTER: presence, emotion, sound, real actors' scale, named historians. WORSE: a staged film in the round; no map, no units, no time control, no sources, must be visited and paid. File 5_napvr2.png.
- **Battles of Europe**, https://battles-of-europe.vercel.app (author Hatsu57). LIVE, opened. 6,545 battles AD 100-1945 on a dark star map with a playable timeline and changing borders; Austerlitz has its own page: text, strengths and losses as ranges with a "DISPUTED" tag, sources listed by class (secondary, reference), and a three-phase schematic of ten blocks with moving arrows ("after Chandler 1966 and Goetz 2005 ... approximate and not to scale"). Beautiful typography. BETTER: the day in thirty seconds; disputed figures flagged in plain sight; elegant; context of every other battle. WORSE: a diagram, no terrain, no hours. Files 5_boe_0.png, 5_boe_3.png, 5_boe_4.png, 5_boe_5.png.

## B. Strong products on OTHER Napoleonic battles

### B1. Trafalgar 1805 (scroll story) — the best-LOOKING thing in this category
- https://trafalgar-1805.devbyfedor-dev.workers.dev , author devbyfedor, 2026, all rights reserved. Free website (Next.js, three.js r186, GSAP [REPO]); under 1024 px or on touch only a static card [REPO]. LIVE, scrolled through to "The end of part two. To be continued".
- Shows: dawn off Cape Trafalgar, a 3D relief sea chart of the 1805 campaign (Boulogne, West Indies, Finisterre, Cadiz, and Ulm by name), the fleets and the plan, an index of ships, the signal flag by flag, then HMS Victory under fire, with topmast, wheel and studding sails going one by one, to the broadside into the Bucentaure. Dates and hours on each caption.
- Real relief and depths (ETOPO 2022, FABDEM, GEBCO) credited on screen; the history's own sources were not seen on the page (a credits page exists, not opened). No uncertainty labels.
- Visual: award standard: flat painterly ships with full rigging and damage, colour and light directed shot by shot. Files 5_traf1805_0..8.png (4, 5 and 8 are the best).
- BETTER: art direction, pace, typography, one story told with feeling; damage told ship by ship. WORSE: nothing to explore, no free camera, no clock, no opposing view, unfinished, nothing on phones.

### B2. Battle Atlas — the best-SOURCED breadth, up to 1801
- https://yomogiu.github.io/battle-atlas/ , author yomogiu, MIT / CC BY-SA; research organised with ChatGPT, by the author's own word [REPO]. LIVE, opened and played (Marengo, Nile).
- 1,070 battles and 2,337 studies in four wars; 371 battles of the French Revolutionary Wars 1789-1801 (SEEN), so Marengo, Genoa, Engen, Stockach, the Nile and the rest of the Consulate's war, but not 1805-1815.
- Marengo (SEEN): 23 scenes over 13-14 June 1800, about 20 formations at division/brigade level, animated marches, orders given per unit in words ("Kellermann: move to the right of Desaix"), a searchable order of battle with JSON export, sound, read-aloud, and 36 numbered sources with page numbers (Jomini XIII, Correspondance VI, Berthier 1806, Johnston's two sheets, Nafziger 800FAM/FAN/FAO), several annotated "disputed" or "uncertain"; a "For review" filter gathers the disputed details.
- Terrain: tilted pixel-art board on modern OSM geography, "schematic"; no measured relief seen. Visual: coherent, charming, very legible. Files 5_atlas_0..6.png.
- BETTER: the page number of every source in one list, the disputed points collected by a filter, huge breadth, more legible at first sight, JSON export. WORSE: scenes not minutes, schematic places, no real relief, no view from a headquarters, no grades per position.

### B3. TASS, "1812: When Napoleon Ventured East"
- https://1812.tass.ru and /en . TASS data desk, 2017; historian Alexander Valkovich thanked. Free website, Russian and English. LIVE, opened and scrolled through (Mapbox still loads).
- Minard's flow drawn in 3D columns on a modern map, camera led by the text through 14 chapters, battle plans of Smolensk, Borodino, Tarutino, Maloyaroslavets and Studenka as pictures, Moscow's burnt quarters mapped, quotations from participants, a comparison of Minard's numbers with Chambray's and modern ones.
- Awards shown on its page: SND Best of Digital Design 2017, Information is Beautiful Awards 2017 (gold, maps), European Digital Media Awards 2018, ED-Awards 2018 (silver), one of 2019.
- No battlefield relief, no units in battle. Files 5_tass_1..7.png. Small flaw: the map takes the scroll wheel, so a reader whose pointer rests on it zooms the map instead of moving the story.
- BETTER: fame, prizes, narrative voice, eyewitness quotations woven in, one big idea (the army melting) seen at a glance. WORSE: campaign only, one path, no exploration of a battle.

### B4. Annals of War: Battle History (iPhone/iPad)
- App Store id 6846088686, Liam Todd, released 20 December 2026, updated 29 December 2026; free, no ads, no account, 0 ratings. NOT OPENED, only its store text (SEEN).
- REPORTED by its maker: 128 battles told by scrolling while the armies move on engraved maps, with a Napoleon thread; 333 more in summary; 22 3D models; "Each battle lists the sources read for it. Where they disagree ... the page tells you"; offline.
- BETTER: reading and map in one gesture, offline, native. WORSE: 2D, no exploration in depth.

## C. Museums, AR/VR and institutional products
| product | status and facts | judgement |
|---|---|---|
| DHM Berlin, PC station "Napoleonische Kriege" (2013), https://www.dhm.de/archiv/ausstellungen/auf-dem-schlachtfeld-bei-leipzig/napoleon/index.php | LIVE, German/English, opened: 17 engravings by Rouargue leading to a Europe map with a 1796-1813 timeline; battle and treaty pins by year (Austerlitz among them). Files 5_dhm_1..3.png | elegant museum kiosk; a map of pins, no battle |
| DHM / IEG Mainz, "Mitteleuropa zur Voelkerschlacht 1813" | LIVE, opened: map of states, alliances and troops' origins. File 5_dhm_mit.png | static, one picture |
| DHM 360-degree panoramas of the 2013 Leipzig exhibition | DEAD: needs Flash | - |
| FORUM 1813, Leipzig (foot of the monument) | animated battle map 16-19 October shown in the museum since 28 April 2016, in the frame of MDR's mock newscast, French red, Allies green (REPORTED, Leipziger Zeitung 29.4.2016); 300,000 visitors a year at the monument (same). Not online | a film to watch on site |
| Voelkerschlachtdenkmal Leipzig app (kuldig, id 6748402761, v1.6.0 of 1 December 2026) | free; tours of crypt, hall and park; no battle map, no AR in its text (SEEN listing; not opened) | audio guide |
| MDR "Topnews: Voelkerschlacht" (October 2013) | TV mock news with live tickers and a web special (REPORTED, L-IZ, fernsehserien.de); the special itself not found | gone |
| Doelitz gatehouse, Leipzig | tin diorama of 12,126 figures; a "virtual diorama" is being worked on (REPORTED by bildlexikon-leipzig.de) | WATCH: not out |
| Borodino Panorama Museum, Moscow | Spatial/Unity multi-user virtual tour of digitised exhibits (REPORTED, Historical Informatics 3/2024); ARTEFACT AR labels for about 100 objects, 2019-2021, expired (REPORTED by its site) | exhibits, not the battle |
| "3D panorama" of Roubaud's Borodino, October 2012 | photo of the painting with sounds and pop-ups; described on Habr 25.1.2013 (10K views, SEEN); live address not found | painting, not model |
| "Living Map of the Battle of Borodino" (Innoter + REKOD, 2012-13) | media project on satellite imagery with 3D modelling (REPORTED, Geoprofi 1/2013); only a 2:14 video with 21 views remains (SEEN count) | forgotten; the one serious attempt at a 3D Borodino |
| "From Borodino Field to the Champs Elysees", AR exhibition, Moscow, September 2017 | 280 exhibits with virtual explanations (REPORTED, Izvestia 4.9.2017) | closed |
| Hamilton College "Virtual Battle of Borodino" | Netscape 3 / QuickTime era (REPORTED by search text); the site refused my browser (403) | historical |
| Artec 3D at Borodino (2012) | scanning for the excavation (REPORTED, engineering.com; page blocked) | finds, not battle |
| Marengo Museum, Alessandria (2010) | a lit model of the battle, lights marking the phases (REPORTED, napoleon.org); no app or AR found | physical |
| Lines of Torres Vedras: https://www.rhlt.pt/en/ and app id 1632252752 (Groovit, v1.9.4) | LIVE site with an interactive map of places; free app with challenges; no battle, no 3D claimed (SEEN) | good visitor route |
| Arapiles (Salamanca) | interpretation room with a 5 m diorama of 5,200 figures (REPORTED, turismocastillayleon.com) | physical |
| Bailen museum | six rooms, no app or 3D found | physical |
| Univ. of Alicante: "Paisajes de Guerra" (https://patrimonio-paisaje-guerra.es) and "Guerra e Historia Publica" (https://guerra-historia-publica.es) | LIVE, opened: 935 and 1,802 geolocated resources, 229,311 and 390,359 visits by their own counters; battlefields with a summary and a location map (2D; REPORTED by the project's article) | archive on a map; best institutional Peninsular War source base |
| Virtual Trafalgar, Univ. of Southampton 2005 | student simulation shown at Portsmouth, never on the web (REPORTED) | gone |
| History of War, VRML Trafalgar | page LIVE, model needs a dead plug-in. File 5_vrmltraf.png | DEAD in practice |
| Aube 1814 interactive map (2014) | map of troop movements of the Campaign of France (REPORTED, France 3); kiosk's page gave 502 | not reachable |

## D. Campaign and whole-war maps
| product | status and facts | judgement |
|---|---|---|
| Nodegoat battles (LAB1100, The Hague, February 2016), https://battles.nodegoat.net | LIVE, opened: Wikidata/DBpedia battles as dots, 2500 BC-2015, playable range | dots only; the famous one. File 5_nodegoat2.png |
| napoleon-empire.org | LIVE: redrawn static maps and text for most battles, with photo panoramas of the field (Austerlitz from Zuran; Jena aerial); no interaction | solid reference |
| Minard remakes: gallery at datavis.ca; Protovis, Heer, VizHub, masswerk, Scholars' Lab/Neatline (2014), Atlas.co's 3D page (a description, not a product) | opened the gallery, Heer, VizHub, masswerk, the Neatline post; Observable refused my browser | exercises; TASS surpasses all |
| ArcGIS story "Napoleon Bonaparte's Major Battles" (A. Rodriguez Flores, 15 July 2024) | LIVE, opened: 21-stop tour citing Wikipedia and Britannica. File 5_storymap98.png | school level |
| Planeta42 "Napoleonic Wars Scenario" | LIVE page, small quiz-animation over Europe (Ulm 80 v 40). File 5_planeta42.png | toy |
| Glencoe/McGraw-Hill chapter 18 interactive map | page LIVE, map not opened | textbook |
| Age of Revolution coalitions map (Waterloo 200) | DEAD: 404 after the move to waterlooassociation.org.uk | - |
| HistoryMaps | LIVE, now a subscription (from 30 USD a year, SEEN); my guessed Napoleonic pages gave 404, no such story confirmed | not judged |
| MAPWAR (mapwar.vercel.app) | LIVE, Chinese, 2,400 years of war as a sandbox; no Napoleonic battle found in a short look | not a rival |
| BattleLens (iOS id 6786041889, 4,700 battles on a satellite map, narrated; updated 28.12.2026, 0 ratings) | store text only | encyclopaedia |
| War Atlas (hgvf.github.io) | a personal site whose atlas has 3D terrain, a "decision mode" that hides what the commander did not know, weather and sourced quotes [REPO]; Leyte, Verdun, Khalkhin Gol, no Napoleonic battle; atlas itself not opened | WATCH the decision mode |
| "Napoleonic Wars: Emperor's Field" (Austerlitz, Borodino, Waterloo, three.js game) | its public address is 404 | dead link |

## E. Video as the real mass competitor (counts SEEN on YouTube, 2 January 2027)
Epic History, "Nelson's Battles in 3D": Trafalgar 4.12M (1 year), Nile 3.85M, Cape St Vincent 3.25M, Copenhagen 0.84M; its map documentaries: Leipzig 3.96M, Jena 3.55M, Borodino 3.07M, Salamanca 2.45M, Marengo 2.26M, Vitoria 1.85M, Wagram 1.68M, Aspern 1.65M. "Battle of Leipzig in 1 minute using Google Earth" 1.23M; Borodino the same 319K. "Batallas en el Mapa", 3D analysis of Bailen: 196K in one month. New and tiny but pointed: "Everything Led Here", "Battle of Marengo in 3D, 58,317 soldiers reconstructed at 1:1" (100 views, 6 days) and "Napoleon's Trap at Austerlitz, 134,452 soldiers 1:1" (90 views, 8 days). Everyone who wants the story at 3D quality goes here first; none can be explored or checked.

## F. Ranking: the five strongest rivals of this category
1. **Orbiseum** — same kind of product, free, 3D relief, playable, and it has Austerlitz plus 16 other Napoleonic land battles. It wins on breadth, period map, polish, languages, apps; it loses badly on depth, sources and honesty about uncertainty. Ten days old as far as battles go [REPO date], and growing daily: the one to watch.
2. **Napoleonic Battle Replay** — finer and, in method, the nearest thing to our source trail: 164 units at Austerlitz, every keyframe graded and sourced, every event cited on screen. It loses on 3D, legibility, explanation, and on its own count of 88% estimated positions.
3. **Trafalgar 1805** — the visual bar. Nothing in our category looks as good; it is a guided film, not a map.
4. **Battle Atlas** — 371 battles of 1789-1801 with page-numbered sources and a filter for disputed points; the best legibility.
5. **TASS 1812** — the prize-winning reference for campaign storytelling, nearly ten years old and still working.
Outside the web: the Sandora VR show beats any screen for feeling, and Epic History beats everyone for audience, in millions of views.

### What no one else in this category was seen to do
Show what each headquarters could see and know at a given minute; hold both armies' plans against the event; grade every position A/B/C AND keep two sources' disagreement side by side; a formation dossier. Two rivals now grade or flag certainty (Battle Replay per keyframe, Battles of Europe's "DISPUTED"), so "we label uncertainty" alone is no longer unique; the depth and the fog-of-war view still are.

### What to take from them (facts about gaps, not a plan)
Period map draped over the relief (Orbiseum); selectable vertical scale and contour switch (Orbiseum); battalion level, formation and men remaining by the minute (Replay); citation visible beside the event without a click (Replay); page-numbered source list and a filter for disputed points (Battle Atlas); art direction and a first minute with feeling (Trafalgar 1805); more than one language (Orbiseum, TASS); sound (Orbiseum, Replay, Battle Atlas).

## G. Searched and found nothing (the absence is the result)
No interactive or 3D web product found specific to: Smolensk, Krasnoi, Berezina/Studenka (ru, be), Maloyaroslavets (a 360 tour of the diorama is listed at klapty.com, blocked to me), Dresden, Kulm, Grossbeeren, Dennewitz, Katzbach (de), Luetzen 1813, Jena/Cospeda Museum 1806 (de, en: no app, no AR), Eylau/Friedland museums (ru, en: a tin model only), Wagram/Aspern/Lobau (de, en: one unnamed AR app on a content-farm page, historyrise.com, not confirmed and not believed), Ulm/Elchingen, Eckmuehl, Abensberg, Znaim (de), Rivoli, Arcole, Lodi (it), Champaubert/Montmirail (fr: no AR, no 3D), Bailen, Talavera, Albuera, Vitoria, San Marcial, Elvina, Zaragoza (es: one student VR proposal, 2020), Bussaco (pt), Somosierra, Raszyn (pl), Copenhagen 1801 museums (da), Acre, a Fondation Napoleon interactive battle map (fr), an ArcGIS 3D scene of any of these, RIA Novosti or Runivers animated maps (ru: Gazeta.ru ran a 2012 project with Runivers; no map found), the "Ottawa" and "Lund" world battle maps (not found under those names; Nodegoat is the one that lives). The foro3d.com articles of 2026 ("Napoleon in 3D") describe ideas, not products.
Queries run: 44 web searches (en, ru, de, fr, es, it, pt, pl, da), 27 YouTube searches, 26 App Store searches (only 4 answered, the rest refused for too many requests), 7 searches of GitHub's public search index.

## H. Weaknesses of this coverage
- web.archive.org could not be reached (tunnel closed, several tries; WebFetch refuses it), so nothing dead was seen in its old form: 2012 bicentenary sites, MDR, Runivers, Age of Revolution.
- Blocked to my browser: tass.ru main site, Hamilton College, Observable, engineering.com, klapty.com. Plain-http sites cannot be opened from here.
- Native apps were judged from store text only; Google Play was not searched; App Store searches for de, ru, es, it, pt and gb failed (rate limit).
- VR, museum kiosks and dioramas were not experienced.
- Software WebGL: I judged looks and behaviour, not frame rate. Orbiseum was played on desktop size only, not on a phone.
- Two repositories seen only by name in GitHub's search index and not opened: a Borodino reconstruction ("despatches", pushed 30 December 2026) and "leipzig1813" (28 December 2026); no live page found at the usual address. New projects of this kind are appearing weekly.


---

# 6. World benchmark: any battle, any era except Napoleonic, plus the best of comparable digital history

Opened 2 January 2027. SEEN = I opened or measured it. REPORTED = someone else says so. Screenshots are in `shots/`.
I judge the owner's map only from a written description; I did not open it. All "better/worse" lines carry that limit.
My browser is software WebGL: image quality can be judged, frame rate cannot.

## 0. What matters most

1. **The field changed in 2026.** AI-assisted one-person projects now ship browser battle maps in quantity. Three of the strongest are direct rivals and two already include Austerlitz:
   Battlefield Atlas (399 battles, Austerlitz LIVE), Orbiseum (110 battles, Austerlitz LIVE in 3D), The Battle Atlas (Gettysburg LIVE, **Austerlitz listed as "planned"**). "Nobody does this" is no longer true.
2. **The per-claim uncertainty idea is NOT unique.** I looked for a counter-example and found a real one: **kassen-map.jp** (Japan). Each unit's strength and each unit's position carries a label (source record / scholar's interpretation / maker's interpolation),
   a numbered source, a note, a position grade (point / radius in metres / unknown), and **the whole 3D deployment can be switched between two rival historians' reconstructions**. That last thing is better than labelling a dispute in text.
   Battlefield Atlas (scores + surveyed/reconstructed/conjectural shapes + sources on each figure) and Project '44 (war diary beside the unit, named position source) are partial counter-examples.
3. **What I did not find anywhere:** one product combining (a) continuous minute-by-minute movement of a whole battle in 3D on real terrain, (b) a graded source for every position and statement, and (c) each headquarters' own view (fog of war). The combination still looks unique. Each single ingredient exists elsewhere, sometimes done better.
4. **Best visuals at eye level: The Battle Atlas.** Ranks of individual soldiers, fences, ambulances, sound, 1-second scrubbing, roughly 200 selectable Union regiments and batteries in the part of the list I captured. Its price: about 312 MB downloaded before the opening view (SEEN, measured).
5. **Older prestige work is mostly dead or frozen:** ABC Gallipoli, National Geographic Pearl Harbor and D-Day to Victory are gone. Durability is a real advantage of a single self-contained page.

## 1. Strongest: direct rivals in form

### The Battle Atlas (Gettysburg)
- URL https://thebattleatlas.com/ , day 3: `/workshop/gettysburg/grand/` | maker: one person, TikTok @history_guy_00, name not found | year not found, active now | web, free, Ko-fi | English | **LIVE, opened and run**.
- Shows (SEEN): July 3, described by the site as the full day. Time by the second, with -30/-10/-1/+1/+10/+30 s buttons and 1x to 240x. Regiments and batteries selectable (my capture of the list stopped at roughly 200 Union entries, before any Confederate unit; other menus: historical figures, landmarks, events, map controls, references). Individual animated soldiers, flags, fences, woods, fields, town, farms, smoke, live "est. casualties, modeled infantry". Sound. July 1 and 2 are terrain previews only.
- Terrain: built from Hal Jespersen's contour maps, with heights estimated between contour lines (their statement), not a modern elevation model. Warren survey 1868-69 as artwork.
- Sources (SEEN): a long Sources page in prose, by episode, saying plainly what is estimated ("we estimated which men moved together and how long they paused", "the ratio on screen cannot establish a historical ratio"). Not attached to each unit; no grade.
- Visual: `tba-road1.png` (soldiers crossing a fence line) is the best eye-level image I found in any browser battle map. `tba-over1.png`: good overview, clear blocks, painterly fields.
- Weight (SEEN): 312 MB, 1,277 requests, over 90 s before the opening view here. Likely unusable on a phone connection; I did not test a phone.
- Roadmap (SEEN): 20 planned battlefields, four Napoleonic: Waterloo, **Austerlitz**, Leipzig, Borodino.
- BETTER: soldier-level spectacle, sound, regiment resolution, 1-second clock. WORSE: one day of one battle, no per-claim grading, no plans or fog of war found, enormous download.

### Battlefield Atlas
- URL https://battlefieldatlas.app/ (Austerlitz: `#austerlitz1805`) | Ronnie Adkins, US veteran and TV host | beta; public changelog starts 9 Nov 2026, entries on 1 Jan 2027 | web, all maps free; membership $4.99/month or $39/year | English | **LIVE, opened** (Austerlitz, Gettysburg).
- Shows (SEEN): 399 battles, 490 BC to 2024. Real 3D terrain (Mapbox) under **today's** map, with a toggle for period landscape. Units are coloured slabs with flags. Steps, not continuous: Austerlitz 9 stages, Gettysburg 17; an option animates moves between stages. Photos pinned, weapons tab, narrated fly-through video, Google Earth download.
- Sources and uncertainty (SEEN): accuracy score out of 100 with a published rubric (sources 40, fixed points 30, movement 20, corroboration 10). Austerlitz 70, Gettysburg 82, Waterloo 88, Cannae 41. Shapes marked surveyed / reconstructed / conjectural (dashed). Approximate places marked with a reason on tap. Strengths, casualties and ground changes each cite sources and show ranges. Corrections logged per battle.
- Weak point: for Austerlitz many citations are tertiary (World History Encyclopedia, historyofwar.org, austerlitz.org). About 25 unit blocks. Its "Approximate locations" list for Austerlitz showed 0 entries when I opened it, though the text says three places are approximate.
- Visual: `bfa-aust1.png`, `bfa-aust3.png`: clean and readable, but motorways and Brno airport sit under Napoleon's army.
- BETTER: breadth, one-number accuracy score anyone understands, public corrections log, photos of the ground, free and fast. WORSE: staged slabs, modern basemap, coarse units, no weather or soldiers, no command view found.

### Orbiseum (formerly MapHistory)
- URL https://orbiseum.com/#battles , `#austerlitz-3d` | Hilthart Pedersen (h3pdesign) | renamed December 2026, updated 1 Jan 2027 | web free, no ads, no account; Apple TestFlight betas | English, German | **LIVE, opened** (home, Austerlitz 3D, Omaha 3D).
- Shows (SEEN): 110 battles, Marathon to Leyte Gulf. Old map draped on Copernicus relief, default 4x exaggeration, adjustable. A playable time line with 11 phases at Austerlitz (04:00 to 16:30). Marching figures, guns, unit counters with reports, sound. A "Landscape" view adds woods, villages, sky of the hour, fog or snow (REPORTED in its docs; another view seen in `wl-orb-land1.png`, taken by a colleague).
- Sources: its GitHub document `docs/battles.md` (SEEN) is unusually honest: map fit error given per battle (Austerlitz 230 m average over 19 landmarks), a table of what is uncertain for Marathon, Cannae, Hastings and Agincourt, a list headed "Invented". "Formation paths are schematic ... Times are approximate." That candour sits mostly in the repository rather than on each unit.
- BETTER: 110 battles, period map underfoot, two languages, museum around it, native apps. WORSE: corps-level at Austerlitz (about 17 counters), schematic paths, no claim-level grading on screen found.

### kassen-map.jp: the real counter-example on uncertainty
- URL https://kassen-map.jp/battles/sekigahara/ | Improve Japan LLC | 2026, updated Dec 2026 | web, free, ads and book links | Japanese | **LIVE, opened and the theory switch used**.
- Shows (SEEN): 11 battles of Japan's warring-states age and early Edo. 3D on national elevation data (5 m and 10 m sources named). Clan blocks with labels, a play bar with 7 chapters at Sekigahara. Mostly still deployments rather than full movement.
- Sources (SEEN): for each unit, **strength** and **position** separately: type label (史 source record, 解 scholar's interpretation, 推 maker's interpolation), numbered source, a note saying exactly how the position was derived, grade (point / range with radius, e.g. 300 m / unknown). On-map tag "position is estimated", dashed rings for range. A switch replaces the 1893 General Staff deployment with Shiramine Jun's 2016 reinterpretation: units move, vanish or become a radius (`kassen-1.png` against `kassen-shira.png`).
- Its own caveat: sources were checked by AI, not by a person, and it says so on the page.
- BETTER: switching the whole map between rival reconstructions; radius in metres instead of a letter; provenance on both strength and place. WORSE: few units, little movement, plain models, dark and low contrast, Japanese only.

### Project '44
- URL https://map.project44.ca/ | Canadian Research and Mapping Association, non-profit; founded 2018 by Nathan Kehler and Drew Hannen | **rebuilt map opened free to everyone on 1 January 2027** (its roadmap and FAQ) | web, desktop and phone | English, French, German, Dutch interface | **LIVE, opened, unit and source tab opened**.
- Shows: day by day, battalion and up. 150,000+ unit positions, 15 nations, 15,000+ diary pages (their figures). 2D map with a terrain toggle, period maps, play button, front line, 29 story maps.
- Sources (SEEN): click the Royal Winnipeg Rifles and the battalion's transcribed war diary opens beside the map; the Info tab gives "Position source: Canadian Army War Diaries, 6 Jun 1944 to 31 May 1945". So the source is a **record series for a date range**, not a page for each position, and there is no grade. Its FAQ says linking each position to its scanned page is still in progress, and "where a source is uncertain, we would rather show less than invent detail".
- Visual: `p44map-dday.png`, `p44map-info.png`: the best-looking historical 2D basemap I saw.
- Independent accuracy review: not found. YouTube channel 1.25K subscribers (SEEN).
- BETTER: the primary document itself beside the unit, scale of data, community, institutional partners. WORSE: daily steps, flat counters, no uncertainty grade, no weather, soldiers or command view.

## 2. Gettysburg: the most-mapped battle in the world

| product | status | facts | better / worse than the owner's map |
|---|---|---|---|
| **Gettysburg animated map app** (Thomas Marchesani, TVM Enterprises, 2022) https://gettysburganimated.com/ | Site LIVE; app NOT OPENED (login by request) | REPORTED by its site: 2,400+ units, 430,000+ placements every 5 minutes over three days, 1,500+ commanders, 8,000+ references, long bibliography. 2D on satellite view | Better: data depth is far beyond anything else found. Worse: login, dated 2D look, positions not individually cited as far as the site shows |
| **Gettysburg Animated Battlefield Map** (Mike Legere) https://gettysburginteractivemap.com/ | LIVE; sub-pages opened, main map stayed behind its start dialogs in my browser | REPORTED by site: 467 regiments and batteries, 675 five-minute snapshots. 20 tools: Ask the Historian, compare two moments, what-if, regiment biography, casualty dashboard, AR, video export | Better: compare-two-moments, follow one regiment as a story, ancestor search. Worse: "What They Could See" is only an elevation ranking and **says so itself**, so a true headquarters view is an advantage; cluttered start |
| **Smithsonian / Anne Kelly Knowles / Esri, "A Cutting-Edge Second Look"** (2013) | Smithsonian page blocked by a bot check, NOT OPENED; Esri version LIVE https://storymaps.esri.com/stories/2013/gettysburg/ | SEEN: 2D time steps over three days, short text. One sources PDF for the whole map. REPORTED: viewshed analysis of what Lee could not see from the seminary cupola, 1874 survey corrected, panoramas by Alex Tait. Knowles won the Smithsonian American Ingenuity Award 2012 | Better: peer-level scholarship and authority, the origin of the "what could the commander see" idea. Worse: about 2013 design, few steps, no claim labels |
| **American Battlefield Trust animated map** | LIVE page, film on YouTube | SEEN: 5,233,289 views; Antietam 1.6M, Vicksburg 1.56M, Shiloh 1.33M; channel 518K subscribers | Better: reach by orders of magnitude; narration. Worse: a film, no control, no source trail |
| ABT 360 tours, AR | 360 page LIVE; apps NOT OPENED | Liberty Trail AR **won a Webby** (REPORTED by ABT). Battle Maps app: free, 3.9 stars, 28 ratings (App Store US) | Better: on the real ground. Worse: scattered scenes, small ratings |
| Gettysburg 3D Experience (Mike Hands, Unreal, LIDAR) https://mikehands.com/projects/gettysburg | Project page LIVE; the experience NOT OPENED | REPORTED: 1:1 terrain de-modernised with the Warren maps; moving regiments are "future plans" | Better: terrain fidelity. Worse: no battle yet |
| Military.com Gettysburg Game | LIVE start page | Counterfactual choices as Lee | Not a reconstruction |
| BattleScope https://battlescope.click/ | LIVE, Gettysburg brigade map opened | 1,100+ schematic battle maps, $14.99. Its own screen says "phase details are unverified" and figures are "illustrative estimates" | Better: count. Worse: schematic, unverified by its own words |

## 3. Three.js battle films and the commoditising engine

- **cinematic-3d-battle-engine, D-Day 1944, Battle of Hong Kong 1941** (keithligh) https://keithligh.github.io/d-day-normandy-1944/ | LIVE, D-Day and Hong Kong loaded | three.js r128, free, MIT, Chinese and English. Real elevation and satellite image, self-directing camera, period flags, weather, music. Requires a sources field, but its README says positions are "narrative-schematic ... not an hour-by-hour tactical map". Look (`kl-dday-2.png`, `kl-dday-3.png`): dark, labels collide, visible terrain edge. **Significance:** it invites anyone to "just ask an AI" for a battle film. Better: cinematic autopilot. Worse: everything evidential.
- **Theaters of 1942-1944** https://theaters-1942-1944.pages.dev | LIVE | Omaha, Bastogne, Midway as 90-second dioramas with ride-along cameras and sound. Most striking art direction of the group (`theaters-1.png`); its README calls itself "a stylized composite", placement illustrative. Better: mood, sound, hero camera. Worse: not history at map level.
- **Battle Atlas - History in motion** (chatgpt.site) | LIVE | Cannae, Actium, Granicus, Issus, Gaugamela; 3D plus tactical map, 6 phases, soldier-height camera; terrain procedural by its own statement.
- **JTech History** (Romain Junca, Lyon) https://jtech-history.com/ | site LIVE; the tool itself NOT OPENED, shown as video | "Each figure is a documented person or unit"; declared sources; "gaps in the record are flagged as gaps". Same scene as film, AR on the spot, VR, kiosk. YouTube 2.18K subscribers, Pointe du Hoc film 246.7K views shown on site. Closest to the owner's ethic in the professional market. Better: on-site AR, named individuals. Worse: small actions, not freely playable.
- **Batailles en 3D** (YouTube, 975 subscribers, SEEN) | films on IGN LIDAR relief with wargame figures; REPORTED channel promise: where two accounts diverge, both are given. Has an Austerlitz 1805 film.
- **PureBattles** https://purebattles.com/ | NOT OPENED (bot check). REPORTED: 3D reconstructions with a paid tier.
- **hgvf war atlas** https://hgvf.github.io/war-atlas/ | LIVE, 30 battles, Chinese; 3D view with unit-follow camera REPORTED, not opened.
- **WHK-Battlesim** https://whk-battlesim.github.io/ | LIVE page | German hackathon simulation on the Wilhelmshöhe war maps; simulated outcome, not reconstructed record.
- **remowanlab Sekigahara** | LIVE | 2D play-through, one grain = 100 men, 9 scenes.

## 4. Press, broadcasters, museums, archives

| work | status | note |
|---|---|---|
| ABC "Gallipoli: The First Day" (Australia, 2009; tablet edition 2015) | **DEAD**: its address now redirects to a general ABC Education topic page (SEEN) | REPORTED: 3D peninsula from 1916 Turkish maps, 88 timed events stored in a database, Flash. AFI innovation award 2009. The historic ancestor of this whole genre |
| National Geographic "Remember Pearl Harbor" (2001) | **DEAD**: three known addresses return 404 (SEEN) | |
| "D-Day to Victory" (Secret Location, 2011) | **DEAD**: the domain is now a spam blog about American football (SEEN) | REPORTED: six 3D battle scenes |
| HKBU "Battle of Hong Kong 1941" (Kwong Chi Man) | NOT OPENED (access denied to me) | REPORTED: company-level units, 51 time steps, both sides' primary sources; **DH Awards 2021, best data visualisation**. The best academic battle web map I found described |
| Stuff Circuit "The Valley" (New Zealand, 2017) | LIVE | Documentary series with an evidence vault; not a battle map |
| TASS "Stalingrad" https://spec.tass.ru/stalingrad/ | LIVE | Illustrated scroll story, no unit map seen |
| kursk1943.ru (CODA) | LIVE start page | Points and texts (REPORTED) |
| Linia Pobedy (Ruwiki, May 2026) | NOT OPENED, address not found | REPORTED: front line plus battle maps, reviewed by the Russian Academy of Sciences |
| Warsaw Rising 1944 (Museum) | LIVE | Exhibition site, no unit map seen |
| Hiroshima, Pearl Harbor and Okinawa archives (Hidenori Watanave) | LIVE (`1941.mapping.jp` opened) | Testimony pinned in 3D space; evidence by witness, no troop movement |
| Bellingcat TimeMap, Civilian Harm in Ukraine (Forensic Architecture software) | LIVE | 2,517 events, each tied to open-source evidence; intro screen publishes an editor's correction. Best practice for evidence, 2D incidents only |
| Forensic Architecture "Battle of Ilovaisk" platform | No connection from here, NOT OPENED | REPORTED: evidence of almost 300 Russian vehicles on a map with a narrative mode |
| NYT "What the Tulsa Race Massacre Destroyed" (2021) | 403, NOT OPENED | REPORTED: 3D Greenwood from maps, photos and census; award entry in the Online Journalism Awards list |
| EPFL Murten panorama (1476 battle) | NOT OPENED, museum installations and website | REPORTED: 1.6-terapixel twin of a painting; 2024 Optimus Agora Prize |
| Bannockburn battle room, Alésia, Verdun, Chemin des Dames | On-site; Chemin des Dames story-map page LIVE | Not comparable online |
| Jutland 1916 film (Nick Jellicoe) | site LIVE | 24-minute animation |
| US Army virtual staff rides | NOT OPENED | REPORTED: Stalingrad package needs a licensed military simulator |
| West Point History of Warfare | NOT OPENED | REPORTED: 70 chapters, 500+ maps, many animated; paid |
| Apollo 11 in Real Time | LIVE | Gold standard for a real event replayed by the clock from primary records only |
| "Slave Revolt in Jamaica 1760-61" (Vincent Brown, Axis Maps) | NOT OPENED (HTTP-only site, my connection takes HTTPS only) | REPORTED: animated movements on 1763 terrain maps, quoted sources at each place, openly framed as an argument. A likely second strong comparison; worth a human look |

## 5. World atlases: not rivals
Chronas, Running Reality, GeaCron, OldMapsOnline, War Atlas (10,821 mapped), Globe of History, HistoryMaps, SevenSwords, Atlas of Romania's Battles. All answered (SEEN). They place battles as points. Two lessons only:
- **Romania Battles** (https://romaniabattles.com/methodology) publishes what it removed and why: 59 false quotations taken out on 22 December 2026. Exemplary correction policy. It also states references are "not yet consistently linked to individual claims".
- Running Reality shows a "Citations" link on its map.

## 6. Scholarly standards for uncertainty
London Charter and Seville Principles are principles, not products. **Extended Matrix / EMviq** (CNR Italy, https://aton.ispc.cnr.it/a/emviq/?s=samples/montebelluna , LIVE): click a wall, see its unit number, properties and the sources behind it, by period. The best per-element evidence model for buildings, but it is a bare research viewer and has no battles.
One reviewed paper in the results says the field still has no agreed operating standard for showing uncertainty.

## 7. Does anyone handle sources and uncertainty per claim as the owner's map does?

| product | source per unit | uncertainty per unit | shows rival versions on the map | whole battle moving continuously in 3D |
|---|---|---|---|---|
| Owner's map (as described) | yes | yes, A/B/C and six labels | disputed label; switching unknown to me | yes |
| **kassen-map.jp** | **yes, for strength and place** | **yes, type + radius** | **yes, full switch** | partly, chapters |
| Battlefield Atlas | sources per battle and per figure | score per battle, shape classes, approximate marks | ranges in text | no, stages |
| Project '44 | yes, record series + diary text | no grade | no | no, daily, 2D |
| Orbiseum | per battle | in its documentation | no | yes, schematic |
| The Battle Atlas | by episode, prose | in prose | no | yes, one day |
| EMviq | yes, buildings | partly | by period | no battles |

Answer: **yes, one clear case (kassen-map.jp)**, and it goes further on rival theories. None found combines it with continuous movement and a headquarters' view.

## 8. My five strongest rivals, in order
1. **The Battle Atlas**: the visual bar, and it has Austerlitz on its list.
2. **Battlefield Atlas**: already has Austerlitz, already explains its accuracy to ordinary visitors, grows weekly.
3. **Project '44**: trust, data, community, and newly free.
4. **kassen-map.jp**: beats or equals the map on its own signature idea.
5. **Orbiseum**: 110 battles with Austerlitz in 3D, weather, sound, two languages.
Just outside: Marchesani's Gettysburg (data depth), American Battlefield Trust (reach).

## 9. What the owner's map should learn (observations, not a plan)
- Let a visitor **switch the map** between two historians where they disagree, not only read "disputed".
- Say position uncertainty in **metres**, drawn on the ground.
- One plain accuracy statement a newcomer understands in five seconds.
- A public corrections page.
- Sound and one eye-level moment: The Battle Atlas and Theaters win the first ten seconds.
- "Compare two moments" and "follow one unit's day as a story".

## 10. Searches that gave nothing useful (so the absence is documented)
English: Show HN 3D battle map; Little Bighorn 3D time-and-motion; Mohács / Grunwald / Vienna / Kosovo 3D; Hastings / Bosworth / Naseby / Agincourt interactive; Culloden 3D web; Long Tan / Kokoda / Tobruk; Vimy / Somme / Verdun 3D trench map; Mosul / Mariupol / Debaltseve minute by minute; NYT / Post / Reuters / Guardian / BBC 3D reconstruction of a historic battle; Webby history battle winners; Heritage in Motion battle winners; Google Earth Voyager battle story; battlefield paradata and certainty layers; Gettysburg fog-of-war simulation.
French: Ouest-France / Le Monde / Arromanches 3D carte; Verdun / Marne / Alésia / Azincourt webdocumentaire. German: Dreißigjähriger Krieg / Lützen / Königgrätz / Stalingrad 3D Karte. Spanish: Ebro / Navas de Tolosa / Lepanto. Polish: Grunwald / Bitwa Warszawska / Monte Cassino. Russian: TASS / RIA Stalingrad 3D; RT Victory Pages. Turkish: Çanakkale 3D harita. Greek: Marathon / Thermopylae / Salamis. Nordic: Yle / SVT / NRK / DR. Chinese: Red Cliffs found only a GitHub page and videos. Japanese: gave kassen-map.jp and remowanlab.
About 50 searches in 12 languages or language groups.

## 11. Weaknesses of this coverage
- Not opened: Smithsonian, World History Encyclopedia, PureBattles (bot checks), HKBU Hong Kong, war.gov and NYT (refused), Ilovaisk (no connection), Jamaica map and Cesium's Virtual History Project (HTTP-only), web.archive.org (connection failed, so no archived Flash work was checked).
- No account, purchase, app install, headset or phone test. Marchesani's app needs a login; paid apps not opened.
- GitHub repository pages were not readable here; only raw README and docs files. Star counts not found.
- Reach figures for the new 2026 sites: not found.
- No independent accuracy review found for any of the five top rivals.
- Maker statements about numbers of units or sources are theirs, not checked by me.


---

# 7. Independent, AI-assisted and upcoming projects (2023 to January 2027)

Research date 2 January 2027. SEEN = opened or measured by me. REPORTED = someone else's claim. **[repo]** = read in a project's GitHub repository files and not re-read. Everything else comes from the live site, GitHub's search API or a store page. "The map" = the owner's map as described to the researcher; I did not open it. Screenshots: `shots/n7_*.png`. Rendering was software WebGL, so I make no claim about frame rate.

## 0. What matters most
1. Austerlitz is no longer empty ground. I found **seven free, live, interactive Austerlitz reconstructions in the browser** (1.1 to 1.6 and 1.8) plus one paid iOS app (1.7). At least five of the eight got their Austerlitz since mid-October 2026 (1.1, 1.2, 1.3, 1.5, 1.7); I could not date it for the others. Colleagues' notes cover more (Battlefield Atlas, Moving Polygons).
2. The most dangerous one was published **yesterday**: "Battles" by danefroelicher2. Public repository created 1 Jan 2027 18:28 UTC; 31 battles live eight hours later. It has figures, sound, a phone layout, a directed camera and continuous time, in a 2 MB download.
3. Two others already do what the map would call its own ground: **confidence labels, footnoted sources, "historians differ"** (Battle Atlas; Battle Replay). None of them does it per statement AND per position with a page reference, and none has the two-headquarters fog of war.
4. What is still unique, as far as I can find: both armies' plans, "what each HQ could see and know", a six-way claim label on every statement, and A/B/C on every position with its source. I found this combination nowhere in this category.
5. A look-alike now costs days and tens of dollars, not months. A source-checked equal still costs months.

## 1. Direct rivals: interactive Austerlitz

### 1.1 Battles ("Ten generals") | https://danefroelicher2.github.io/Battles/ | danefroelicher2
- Web, free, English, no account. STATUS: LIVE, played on desktop and phone sizes. Repository created 2027-01-01T18:28Z, last push 2027-01-02T02:26Z, 0 stars (SEEN, search API). Work may have begun privately earlier: not known.
- 31 battles, ten generals, three each, plus Agincourt [repo says 31]; Napoleon = Austerlitz, Jena, Friedland; Wellington includes Waterloo. SEEN list.
- Austerlitz (SEEN): 07:00 to 16:22+, nine and a half hours in 36 minutes, continuous, 1x/2x/4x/8x, slows to "life's pace" when close. 27 named moments. About 70 named brigades, batteries and HQs. Losses counted live (13:21: 8,090 French, 16,512 Allied). Real relief, **2.1 times** height (on-screen statement). One figure = 12 men at about 4 times life size. Mist in the valleys, sun, smoke, fallen men, village houses, frozen ponds with floes. Far out, figures become Kriegsspiel blocks.
- User can: orbit, scrub, jump to moments, arrows/names/clean view, 3D sound, click a unit (men, killed, prisoners, distance covered, height above sea, who it is fighting), "Ride with them", "Follow the action".
- Sources: **the battle screen cites nothing** (SEEN: no source link or label on it; only link is home). The home page footer links to a sources file on GitHub. That file [repo] is frank: armies from the English Wikipedia order of battle; course from Wikipedia EN/FR, historyofwar.org, warhistory.org; "exact spot and minute of each brigade" estimated; house plots invented; disagreements listed. Tests hold marching speed and totals [repo].
- Download: 2.03 MB desktop, 1.28 MB phone (SEEN, measured). Phone layout clean and complete (n7_dane_mob_Thesunof.png).
- Visual: very good. Typography, title cards, light and the village of Pratzen look professional; the home page cuirassiers are the best browser cavalry I saw here. Weak points: ground repeats when close, some huge ruler-straight bars cross each other at the ponds, trees are dark blobs (n7_dane_sheet.png, n7_dane_close.png).
- Reach: not found (0 stars, one day old).
- BETTER than the map: instant drama, sound, ride-along, 31 battles, tiny download, directed camera, one-minute comprehension.
- WORSE: no evidence on screen, secondary web sources only, no command view, no plans, no uncertainty at the unit, brigade positions admittedly fitted.

### 1.2 Battle Atlas | https://battle-atlas.johnna1203600.chatgpt.site/#austerlitz | nathanpljohnson
- Web, free, English. LIVE, used on desktop and phone sizes. Repository created 17 Oct 2026, last push 6 Dec 2026, 0 stars. 11 battles (Austerlitz first, Waterloo, Leuthen, Rossbach, Cannae, Franklin, Agincourt, Sekigahara, Nagashino, Thermopylae, The Crater). 2.31 MB (SEEN).
- Austerlitz: 40 units, 9 moments (07:00 to 16:30), 20 sources (SEEN on its card). Steps with animated transitions, not a free clock. three.js; real terrain, height exaggerated [repo], factor not seen on screen. Fog, smoke, sun angle and bearing stated per moment.
- Sources: numbered footnotes in the text, a confidence badge per moment ("MEDIUM CONFIDENCE"), "position medium confidence" on units, a **"Historians differ"** paragraph per moment, source list by type (primary, staff map, official history, reference). Uses Stutterheim, Mikhailovsky-Danilevsky's text and maps, Thiebault, the West Point maps (georeferenced, RMSE 245 m stated). Layers: **Russian official map of 1844 or the West Point map draped on the ground** (SEEN in the layer list). Admits it never consulted Duffy, Goetz, Castle or Chandler directly [repo].
- Visual: Osprey-style blocks, curved arrows, lettered units; clear teaching picture, dark and muddy in the fog phase, houses are red crumbs, overlapping labels in the chart (n7_batlas_aus1.png, n7_batlas_aus10b.png, n7_batlas_mob.png).
- BETTER: a whole lesson in nine steps, tactic notes with cross-links to other battles, historical maps on the ground, strength chart.
- WORSE: steps not minutes, no figures, no per-statement label, no headquarters view, 40 units.
- Method is a reusable command for Claude Code that researches and builds the next battle [repo]: the real threat is the pipeline.

### 1.3 Napoleonic Battle Replay | https://hieuthunhat.github.io/napoleonic-battlefield-simulator/?battle=austerlitz | hieuthunhat
- Web, free, English. LIVE. Repository created 14 Dec 2026, last push 18 Dec 2026, 0 stars. Waterloo, Austerlitz, Borodino; Leipzig unfinished. 0.72 MB for Austerlitz at start (SEEN).
- 2D pixel art on shaded real relief. **Down to battalion and regiment** ("I/36e Ligne", "Fanagoria Grenadier Regiment"), full order-of-battle tree with strengths, continuous clock, about 60 ticks on the event line, minute-level events.
- Sources: each event shows its citation and a tag DOCUMENTED (also reconstructed, estimated); About lists the Moravian stable cadastre of 1824-36, Duffy, Goetz, Nafziger's orders of battle, Stutterheim, Copernicus DEM (SEEN). States that every keyframe names source and confidence; I saw it for events, not for a unit's position.
- Visual: honest but hard; label clutter far out, ant-sized lines close up, garish fields (n7_hieu_aus.png, n7_hieu_auszoom2.png).
- BETTER: finer unit level, the cadastral sources, order-of-battle tree, built-in editor [repo].
- WORSE: flat 2D, no guidance for a newcomer, no HQ view, plain interface. Historically it is the **closest in seriousness**.

### 1.4 Orbiseum (until Dec 2026 "MapHistory") | https://orbiseum.com/#austerlitz-3d | h3pdesign
- Web free, no ads, no account; Apple TestFlight beta; EN, DE, FR, ES, DA in the menu. LIVE. Very active (hundreds of pull requests; some say co-authored by Claude: REPORTED by search results).
- Austerlitz: 11 phases 04:00 to 16:30, scrubber, play, 0.5x to 4x, audio guide. About 18 corps- or column-sized units. **An engraved period map draped over relief at 4x** (selectable), contours on or off, unit cards, fire and fight markers, legend (n7_orb_aus.png, n7_orb_aus930.png).
- Sources: a "Sources and interpretation" section; "approximate times"; no per-claim label seen.
- BETTER: the most beautiful map surface here, five languages, more than 100 battles and 15,000 events around it.
- WORSE: corps level, thin text, no confidence labels seen. (Fuller entries in notes 5 and 6.)

### 1.5 History Explorer | https://abdsam94.github.io/historyExplorer/replay/index.html#austerlitz | AbdSam94
- Web, free, EN/AR/TR. LIVE. December 2026. 201 battles in 3D [repo; the menu lists them, SEEN].
- Austerlitz: 6 chapters, continuous bar, narration, 2D switch, mini-map, "About 8:45, estimated". About 14 bodies of sparse soldiers on snow.
- Visual: weak; empty white ground, scattered figures, geography hard to recognise (n7_hx_aus.png, n7_hx_heights.png). Says itself it is made with Claude, "not a scholarly source", mostly outlines [repo].
- BETTER: breadth, spoken narration, three languages. WORSE: everything about Austerlitz itself.

### 1.6 HistoryMaps BattleMaps | https://history-maps.com/battlemaps/battle-of-austerlitz-1805 | HistoryMaps
- Web; site subscription from $30/year, this page opened without one. LIVE. 16 battles, seven Napoleonic incl. Trafalgar, Austerlitz, Jena, Borodino, Leipzig, Waterloo. Launched on Reddit with Waterloo (2026, REPORTED).
- A cut-out relief tile with a painted map, tiny blocks, steps (18:00 deployment, 09:00 ...), narration, tilt controls. Units nearly invisible at the default view (n7_hmaps_aus2.png). No sources on the map seen.
- BETTER: an established audience. WORSE: everything else.

### 1.7 Living Battle Maps (iOS) | https://apps.apple.com/us/app/living-battle-maps/id6823271041 | William Lawrence
- $4.99, iPhone/iPad, 146 MB, v2.0.2 of 18 Dec 2026, **1 rating**. NOT OPENED (paid app; store page read).
- REPORTED by its listing: 49 battles, Austerlitz added 13 Nov 2026; scrubbable clock on real terrain; small soldiers with flags; follow a unit; eyewitness quotes with sources at the place and moment; "your call" decisions; dossiers that say where sources disagree; VoiceOver.
- BETTER (if true): offline app, eyewitness quotes on the map, decisions. WORSE: paid, iOS only; depth unverified.

### 1.8 "Battles" with stained glass and toy soldiers | address not known to me
- Opened by another researcher (`shots/d-hts-*.png`, `d-hts-sheet.png`); **This reader could not find the address** by search; it is https://battles.hatethespurs.com/austerlitz/ (part 1, A6). Judged from those pictures only.
- Austerlitz in 8 steps with a time slider, "Napoleon wants / The Allies want", "Watch for", Closer/Farther. Eye-level toy soldiers in watercolour light; the mist and the sun are drawn as stained glass.
- Visual: **the most distinctive art direction of anything in my category**. BETTER: looks, plain language, intent of both sides in one line each. WORSE: 8 steps, no visible evidence labels; whether it has sources: see the colleague's notes.

### 1.9 The coded film (not interactive) | github.com/WinterArc21/Battle-of-Austerlitz-Film | @WinterArc2125, 24 Sep 2026
- 5:01 film made by Claude Opus 5.5 from one prompt: "90 minutes to build. 4 hours to render. $40" (author's claim). **654,299 views, 2,627 likes, 1,614 bookmarks** on X (SEEN via a public mirror of the post, 2 Jan 2027); 33 GitHub stars.
- I ran its own page locally from the repository's files [repo] and looked at ten moments (n7_wfilm_sheet.png): real relief at 3x, torches, sun over Pratzen, Rapp's Mamelukes, ponds, losses. Good light and staging; flat cut-out soldiers; schematic map shots. One reply called it "very disappointing" (REPORTED).
- BETTER: reach, emotion, sound, narration. WORSE: nothing to explore, standard account, no sources per claim.

### 1.10 Austerlitz games by independents
- **Austerlitz: The Three Emperors**, https://austerlitz.statwonk.com | LIVE. Free browser hex game, brigade level, 300-yard hexes, 30-minute turns, four Austerlitz battles plus Ulm, a dozen sister games incl. Waterloo, Borodino, Leipzig, Wagram.
- **Kriegsspiel Austerlitz 1805** (mbellabah, Oct 2026): courier-delayed orders, fog of war, typed orders. Not deployed; NOT OPENED [repo]. The nearest thing to the map's command idea, as a game.
- **Eagles & Hexes** (LIVE), **rrainey/napoleonic** (LIVE, self-improving AI on a 63-unit Austerlitz), **Ligne de Bataille** (three.js diorama, 21 battles incl. Austerlitz; not found deployed), **March to the Guns** (Windows, six battles incl. Austerlitz; not opened).
- **sea-of-fog** (dundysm, Oct 2026): Austerlitz sand table on the Czech 2 m laser relief, for short videos. Not opened.
- **Battleward**, **Battles of Europe**: text pages on Austerlitz, LIVE, no battle animation.
- The Battle Atlas (https://thebattleatlas.com, LIVE): Gettysburg only; **Austerlitz, Waterloo, Leipzig and Borodino are listed as planned** (SEEN). Watch it.

## 2. Strongest rivals on other battles

| Project | Status | What it is | Better / worse than the map |
|---|---|---|---|
| **Gettysburg, July 1863** https://gettysburg-1863.vercel.app (vladimirbrusov83-hub; repo created 29 Dec 2026) | LIVE, played; broken by a mid-update when first opened, fine 20 min later | Tabletop model, 8 scenes in 11 minutes, 1863 town house by house, regiments, letters, photographs, view from where Lee or Meade stood | **Best-looking browser battle model I opened** (n7_sheet2.png). Worse: a film on rails; distances one fifth, hills 2.5x [repo] |
| **Hougoumont 1815** https://hitsujioyaji-cpu.github.io/hougoumont-1815/ (repo 1 Jan 2027) | LIVE, opened at 11:20, not played (too slow here) | The farm, garden and wood at eye level, walk on foot, 11:20-20:15, who holds the orchard, notes where sources differ | Better: real architecture, walking, one place done deeply. Worse: one farm, heavy, needs a good GPU |
| **World at War: Waterloo** https://matsakelarsson.github.io/waw-battle-waterloo-1815/ (now under https://atlasathand.com/world-at-war/) | **BROKEN on 2 Jan 2027**: blank, its shared script returns 404 since the project moved. I viewed it by pointing that script to the new address | 2D, minute by minute, 71 units, 21 people to follow, page-cited Siborne in the text, ground restored to 1815, soil and weather explained | Best cartography and sourcing of the emerging 2D maps (n7_waw_wl1630.png). Worse: 2D. 15 battles exist (Trafalgar, Gettysburg, Poltava ...), none Austerlitz; a public template and a Claude plugin let anyone claim one |
| **Battle of Hong Kong 1941**, D-Day and the **cinematic-3d-battle-engine** (keithligh, Jun-Sep 2026) | LIVE (screenshot by a colleague) | Self-playing 3D documentary, satellite ground, bilingual; 49 and 15 stars | Better: open engine "just ask an AI". Worse: modern satellite image, arrows, little evidence |
| **Theaters 1942-44** https://theaters-1942-1944.pages.dev | LIVE | Three 90-second dioramas, polished | Better: surface finish. Worse: admits illustrative placement |
| **Gettysburg Interactive Map** https://gettysburginteractivemap.com | LIVE, intro only | 675 five-minute snapshots, 1,800+ unit positions, made in 5 weeks (REPORTED, Reddit) | Better: density and tools. Worse: cluttered, 2D satellite |
| **Gettysburg Virtual Staff Ride** https://bobluther.github.io/gettysburg-virtual-staff-ride/ | LIVE, intro only | Decision cases, tours, GPS in the field, War College lectures | Better: decision teaching and on-site use |
| **Battle Atlas (wam94)**, Gettysburg, Mac | NOT OPENED [repo] | 1 m laser relief, provenance on tap, documented v. reconstructed, pre-rendered soldier view | The closest in philosophy, but Mac only |
| **Battle of Jutland** (MarsZheng666) | NOT OPENED, download only [repo] | 250 ships, 16 chapters, commander's view with the signals received | Command knowledge done for another battle |
| **BattleViewer** https://jackyko1991.github.io/battleviewer/ | LIVE | Siege of Xiangyang, History v. Story switch, sourced/inferred badges, EN/ZH | Good idea: legend against record |
| Balkan Wars Atlas (34 battles in 3D, ~2,000 sources [repo]) | site not found | | |
| Waterloo (bernardase, https://waterloo-battle.vercel.app), Waterloo3D (hal282) | LIVE | Leaflet counters on modern suburbs; a flat satellite tile with lines | Both much weaker |
| Three Sekigahara 3D sites (kodaiwaa, egg6112, goatmessi-918), 2026 | LIVE | Short 3D documentaries, Japanese | Atmosphere good, ground schematic |
| Huaihai (two), Great Battles (358 pins), MAPWAR, BattleLab, PixelBattles, WHW, Sticks & Stones, Globe of History, Earth History, minard1812.org, Napoleon Chronicle, BattleScope | LIVE | Atlases, sandboxes, text timelines | Not comparable; minard1812.org is a fine small piece |

Apps, store pages only: **戦場俯瞰録** (12 Japanese battles in 3D with time bar and fact/theory/schematic notes, Dec 2026), **Atlas Belli** (13 battles, "where the sources disagree, we say so", Dec 2026), **Mapcase** (50 narrated battles incl. Austerlitz, choices), **BattleLens** (4,700 entries, 100+ Android installs), **Imperial Eagle** (44 Napoleonic hex battles).

## 3. Upcoming, 2027-2028
Steam store, 2 Jan 2027 (SEEN): Empires of Black Powder 6 Jan 2027; **Lines of Battle** 30 Mar 2027; Cannonade Q1 2027; Bonaparte 1789 AD Q2 2027; Le Petit General 2027; The Gunner's Campaign (Austerlitz to Waterloo, one battery) 2027; **Grand Tactician: Napoleonic Wars** "to be announced" (a YouTube title claims early access in 2027: not confirmed on its page). Line & Column: early access "planned for April 2027" on its own site. All are games; none claims a documentary Austerlitz.
Museums: Slavkov chateau's new exhibition **opened 5-6 May 2026** (about CZK 40 million, 28 million subsidy, large battle model with light and sound, AI Napoleon): REPORTED by the town and Denik. Peace Mound (Mohyla miru) renovated, reopening planned Dec 2025, not confirmed by me. Waterloo Memorial: temporary immersive show to the end of 2027; no new battle map found. VR: Napoleon, the Immersive Saga (30 min, includes Austerlitz) tours; Gatineau run ends 10 Jan 2027. No funded 2027-28 online Austerlitz or Napoleonic battle map found under Creative Europe, Interreg or the Napoleon cities route.

## 4. How easily can someone build this now?
| Evidence | Time or cost | Result |
|---|---|---|
| Austerlitz film, one prompt | 90 min + 4 h render, $40 (author) | 5-minute film on real relief |
| Battles | repository 8 hours old at my visit; earlier work unknown | 31 battles with sound and phone layout |
| Gettysburg 1863 | 3 days from first commit to last seen push; earlier work unknown | best-looking model in this set |
| Battle Replay | 4 days between first and last push | 3 battles, battalion level, cited |
| World at War battles | template 10 Dec, 15 battles public by 14 Dec; earlier work unknown | page-cited 2D maps |
| Battle Atlas | 7 weeks | 11 battles with confidence labels |
| Gettysburg Interactive Map | 5 weeks (author) | 675 snapshots |

My estimate (judgement, not measurement):
- **Look and feel of the map: 1 to 7 days**, tens to a few hundred dollars. Already done by 1.1.
- **Plus footnotes, confidence badges, "historians differ": 2 to 6 weeks.** Already done by 1.2 and 1.3.
- **Equal to the map's evidence (readings checked on page images, every statement labelled, every position graded, two HQs' knowledge): several months** of one stubborn person, AI included. Nobody here has done it, and only some visitors will notice it.
- So by the end of 2027 I expect several free Austerlitz pages that beat the map on graphics, sound or ease, and perhaps one or two that approach it on sourcing. Evidence is a lead; pictures are not.
- Counterweight: almost all of these have no audience (0 stars) and many will be abandoned or break, as World at War's battles had on the day I looked. Reach goes to whoever posts well: the $40 film got 654,000 views.

## 5. Ranking: five strongest rivals in this category
1. **Battles (danefroelicher2)**: wins the first five minutes against almost anyone, and covers 31 battles.
2. **Battle Atlas (nathanpljohnson)**: same idea as the map in lesson form, with visible confidence and period maps.
3. **Napoleonic Battle Replay (hieuthunhat)**: the most serious on units and sources; held back by 2D and looks.
4. **Gettysburg 1863 (vladimirbrusov83-hub)**: the graphic bar for a browser diorama; no Austerlitz.
5. **Orbiseum**: beautiful period-map terrain, five languages, scale; shallow on Austerlitz.
Just behind: the stained-glass Battles (art direction), World at War (method), Hougoumont 1815 (architecture).

## 6. Searches that gave nothing useful
GitHub search API, about 100 queries. No useful result: "battle 1812 map", "napoleon campaign map", "deck.gl war history", "battle storymap", "battlefield gaussian splat", "thermopylae 3d", "battle of hastings 3d", "normandy 3d map", "jena battle map", "marengo battle", "slavkov 1805", "ulm 1805", "schlacht karte 3d", "bataille carte interactive", "сражение карта", "битва 3d карта", "batalla mapa interactivo", "battaglia mappa interattiva", "関ヶ原" (kanji), "jena 1806", "total war browser three.js".
Hacker News (Show HN since 2023): "gettysburg", "austerlitz": none; "napoleon": 2 (Minard, Chronicle); no battle map or battle reconstruction above 4 points; the nearest hit was a general "text to 3D simulation on a map (does history pretty well)", mused.com, 72 points, May 2025, not opened.
Google Play: "austerlitz", "napoleon battle map", "historical battles map animated", "military history 3d map", "battle of waterloo": games and atlases only, except BattleLens.
AI-video catalogue (data.openchamber.dev, 10,835 entries; main category pages only): one historical battle, the Austerlitz film.
Web, EN/FR/CS: Creative Europe/Interreg, Waterloo Memorial, Slavkov: no 2027-28 interactive battle map.

## 7. Weaknesses of this coverage
- Blocked here: Reddit, Product Hunt, itch.io, CodePen, Apple's search API; Observable and App Store search rate-limited. Reddit and the App Store were reached only through one search each (excerpts); itch.io, CodePen and Product Hunt through one thin web search. X and Bluesky not searched directly. Expect missed projects, above all on Reddit and X.
- Paid or downloadable products not opened: all iOS/Android apps, wam94's Mac app, Jutland, March to the Guns.
- Most rivals were seen at a few moments, not watched through; sound not heard; historical accuracy of their positions not checked.
- New Austerlitz projects are appearing weekly: this list ages fast.

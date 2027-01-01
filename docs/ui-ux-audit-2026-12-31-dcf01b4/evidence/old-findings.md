# What became of the earlier findings on this build

From the November 2026 interface audit (UA), the December audit (MA) and the release audit of 30 December (RA, and the findings it carried). "Seen" means looked at or
measured on the audited page for this audit; the rest is read from the repository's own record and not tested again. Build differences: the November audit read a page of
3,037,848 bytes, the release audit one of 3,592,260 (md5 `b756c35d`); this one is 3,597,303 (md5 `e9673146`), after #140 and #141. The December audit gives no size.

## November 2026: docs/UX_ART_AUDIT.md

| finding | claim | status | acted on in | basis here |
|---|---|---|---|---|
| UA-01 | Every map label stood on the same opaque plate and hid the action. | resolved | UI/UX step 2, #112: three label tiers (Direction A) | seen: tiers seen; the count of names is F-05 |
| UA-02 | Follow showed the action small and low, and a pause or seek threw the eye to a phase view that could lose the live event. | present | UI/UX step 3, #113 (device records #114) | seen: as registered it was mended; the size and place of the action are F-02 |
| FOLLOW-WHY-ALL | Follow frames every live event because its success was always measured as 'minutes with every live event inside the free map'. | present | Stage 4D (decision 78), kept and tightened by #113 | seen: F-02 |
| FOLLOW-NEAR-LIMIT | Follow stands at 200 units because that is its nearest allowed distance, not because it must fit Friant. | present | #113, FOLLOW.DMIN=200 (phone 360) | seen: measured: 199 units, F-02 |
| PHASE-CAMERAS | The ten phase cameras were known to lose live events and were left as they are. | present | not acted on | seen: measured, F-01 |
| UA-03 | The first frame was nearly black and the welcome card covered the field. | resolved | UI/UX step 4, #115 | seen: card in the rail column, seen |
| UA-04 | The letters A, B and C were never defined together. | resolved | UI/UX step 4, #115 | seen: seen on the card |
| UA-05 | 'Show the key' showed no key on narrow or short windows. | resolved | UI/UX step 1, #111 | record only |
| UA-06 | Event markers took taps and drags meant for the time rail. | resolved | UI/UX step 1, #111 | seen: rail and markers seen apart |
| UA-07 | Study at 800 x 450 left 18% of the window for the map. | resolved | December plan PR 5, #123 | record only |
| UA-08 | The paper map had no atlas furniture and opened as a small sheet in an olive void. | resolved | UI/UX step 5, #116; reframed by December PR 4, #122 | record only |
| UA-09 | The Overview shows the model's hard edge and little relief. | present | half by December PR 2, #119 | seen: seen on the first screen, F-25 |
| UA-10 | The full dossier was eight screens long with the day track near the bottom. | present | December PR 3, #120 | seen: the dossier is 8.3 screens; the day track is now at the top, so the harm is gone |
| UA-11 | The sources sheet is one 39,000 px column with no index or filter. | present | partly, December PR 3, #120 | record only |
| UA-12 | White system scrollbars stood on dark panels. | resolved | UI/UX step 1, #111 | record only |
| UA-13 | Phase labels overprinted each other and the caption cut the act's name. | resolved | UI/UX step 1, #111 | record only |
| UA-14 | Counters with names buried the field on a phone. | resolved | December PR 5, #123 | record only |
| UA-15 | Watch drew as many names as Study. | resolved | UI/UX step 2, #112 | seen: see CHANGELOG |
| UA-16 | The Now tab opened with derived notes, not the phase title. | resolved | December PR 2, #119 | seen: title first, seen |
| UA-17 | Events that start at the same minute hid each other's markers. | resolved | UI/UX step 1, #111 | record only |
| UA-18 | One Tab stop in each round seemed to land on the page body. | resolved | December PR 2, #119: no fault found, test added | record only |
| UA-19 | Half speed may be too fast for the slowest speed: the assault takes about nine seconds of motion. | present | not acted on | seen: the assault phase is 9 s of motion and about 15 s with its pauses, F-11 |
| UA-20 | Close up, roads, streams and arrows look crude and arrows cover villages. | present | not acted on; retired from the December plan | seen: seen, F-23 |
| UA-21 | A press on a day-track point while the clock plays can be lost. | unverified | not found | record only |
| UA-22 | With plans shown, plan labels mix with the current hour's names. | present | not acted on (unscheduled) | seen: seen, F-17 |
| OPENING-NAMES | The opening's four stops draw no place name, no arrow name and no objective name, on purpose. | present | December PR 2, #119 (MA-21), 'last and droppable' | seen: seen, F-08 |
| ARROWS | Arrows on the landscape look faint by two owner-approved rules. | present | Stage 4D and Stage 8B, before the UA audit | seen: accepted |
| PHONE-NAMES | On a phone under Follow most formations in the action carry no name, because the eye stands beyond the 300-unit range for division names. | present | not acted on; handed to step 6, whose work covered counters and events | seen: measured: 0 of 5, F-03 |
| RAIGERN | Friant at Raigern is the brightest thing at 04:00 because of three rules working together. | present | not acted on | seen: seen, F-12 |

## December 2026: docs/audit-2026-12/

| finding | claim | status | acted on in | basis here |
|---|---|---|---|---|
| MA-01 | The opening said Buxhowden learned "about noon"; his own report says between one and two. | resolved | #118 (PR 1) | record only |
| MA-02 | Stutterheim's "about nine" for the III Column was missing from four texts. | resolved | #118 (PR 1) | record only |
| MA-03 | The plateau figure was shown to the last man and rose after the assault because losses are not counted. | resolved | #119 (PR 2) | seen: caveat seen from 08:45 |
| MA-04 | 463 of 726 statements were unchecked, among them all four opening texts. | resolved | #118 for the 14; the rest in #130, #131, #132 | record only |
| MA-05 | No plotted position named its source and no source was linked. | resolved | #120 (PR 3); grades in #121 | seen: seen, the best part of the page |
| MA-06 | Two act lines contradicted the map. | resolved | #118 (PR 1) | record only |
| MA-07 | Kamensky turned before any Frenchman was on the crest. | resolved | history-audit data task (CHANGELOG entry at line 888) | record only |
| MA-08 | Grade C positions look as crisp as grade A by default on the landscape; most interpretive arrows carry no mark. | present | not acted on (the blind test was to decide first) | seen: not studied here |
| MA-09 | The evening was empty and formations 'retreated' while standing still. | resolved | #139 | record only |
| MA-10 | A 16-bit depth buffer gave toothed ponds, broken roads and an inner hard rectangle. | resolved | #119; device runs #134 | record only |
| MA-11 | The headline named a side event; the assault never led. | resolved | #119 (PHASE_LEAD, leadEvent) | seen: the caption leads with the climb |
| MA-12 | The Overview's ground reads as camouflage and the plateau does not read as high. | present | not acted on | seen: seen, F-25 |
| MA-13 | "Whose eyes?" announced the enemy's secrets in event labels and "What changed". | resolved | #127 (PR 6) | record only |
| MA-13b | "What changed" is not under eventHidden: it filters rows only by whether the formation is known, so an order given by a known headquarters is printed. | present | not acted on | seen: seen, F-18 |
| MA-13c | Overlay lines, command boundaries and group arrows are drawn and named under every reading, even for troops that headquarters never knows. | present | not acted on, by the owner's choice | seen: seen, F-19 |
| MA-13d | The enemy's plan is drawn under a reading. | present | not acted on, by the owner's choice | seen: seen, F-19 |
| MA-13e | The phase title and text, the timeline markers and the tour stay all-knowing under a reading; one sentence says so, but only in the Command tab and the sources sheet. | present | #127 (the sentence) | seen: seen, F-20 |
| MA-14 | The timeline gave fractions of a minute. | resolved | #119 | record only |
| MA-15 | Formation blocks overlap in 36% of samples, and most motion is slow drift. | present | not acted on | seen: blocks overlap in close views, seen |
| MA-16 | The paper map wasted its frame. | resolved | #122 (PR 4); margin retuned in #139 | seen: seen |
| MA-17 | The day-track sat 7.5 to 8.6 screens down, with 15 px targets and no way back. | resolved | #120 (PR 3) | seen: seen |
| MA-18 | The opening's card covered the division it describes. | resolved | #119, from 1080 px only | seen: seen from 1080 px |
| MA-19 | Small windows lost the map to panels. | resolved | #123 (PR 5) | record only |
| MA-19b | A 1024 x 768 window was measured and not built: Study's clear map is 36.0% of it, and would be 69.9% with the small-window layout. | present | not acted on | seen: seen and wider than recorded, F-13 |
| MA-20 | Counters buried a phone's field at 04:00. | resolved | #123 (PR 5) | seen: seen on GitHub's frame |
| MA-21 | About 24 labels compete with the attack in Study. | present | #119 for the opening's four still steps only | seen: F-05 |
| MA-22 | "Both plans" mixes plan labels with the present hour's labels. | present | not scheduled; earlier partial fix CL-MAP-11 | seen: seen, F-17 |
| MA-23 | The Now tab opened with caveats, and the page body looked like a stray Tab stop. | resolved | #119 | record only |
| MA-24 | Five smaller history points. | present | partly, in the history audits (#124 to #133) | record only |
| MA-25 | A 15-second wait failed CI on slow machines. | resolved | #118 | record only |
| MA-26 | The data guard could be bypassed by a second declaration. | resolved | #118 | record only |
| MA-27 | About a fifth of the download is test code, and start-up needs one outside host. | present | not acted on (D7) | record only |
| MA-28 | Many tests pin source text. | present | not acted on; fix when touched | record only |
| MA-29 | Recent builds were not run on devices; no integrated GPU; no screen-reader session. | present | partly: #134 | record only |
| MA-30 | Records disagreed and CLAUDE.md was 170 KB. | resolved | #129 (PR 0) | record only |
| MA-31 | No licence; the public root showed the README; CI ran twice per commit. | present | #129, except the licence | record only |
| MA-32 | The paper map did not name the Pratzen Heights or the Goldbach. | resolved | #122 (PR 4) | seen: seen |
| L-1 | Later list: evening evidence. | resolved | #139 | record only |
| L-2 | Later list: soften the true edge of the modelled field at the Overview. | present | not acted on | record only |
| L-3 | Later list: Kamensky's early turn; "Whose eyes?" leaks. | resolved | history-audit data task; #127 | record only |
| L-4 | Later list: uncertainty drawn by default. | present | not acted on | record only |
| L-5 | Later list: Sokolnitz Castle as a landmark. | present | not acted on | record only |
| L-6 | Later list: move the checks to a current browser. | present | not acted on | record only |
| L-7 | Later list: strip comments and embed three.js; a real integrated-graphics laptop. | present | not acted on | record only |
| L-8 | Later list: paid models, generated video and ambient sound are cut. | resolved | not acted on (cut) | record only |

## 30 December 2026: docs/release-audit-2026-12/, and what it carried

| finding | claim | status | acted on in | basis here |
|---|---|---|---|---|
| RA-10 | Przybyszewski's capture is labelled near Kobelnitz though his own answer names Slapanitz; Dokhturov is at Neudorf by 16:00 though Mikhailovsky-Danilevsky says at night. | present | not acted on | record only |
| RA-11 | The 09:00 Pratzen village event is this map's hour, but its label does not say so, unlike its neighbours. | present | not acted on | record only |
| RA-12 | A card showed a formation's last objective at any later hour. | resolved | #141 | seen: seen at 17:10 |
| RA-13 | "Doing now" showed words of an earlier hour. | resolved | #141 | seen: seen at 17:10, with the slips in F-26 |
| RA-open-a | Przybyszewski's marker stays "Broken" for the hour after he is taken prisoner. | present | not acted on | seen: seen, F-26 |
| RA-open-b | The paper map's names are crowded at 1024 x 768. | unverified | not acted on | record only |
| MA-12 | The Overview's ground reads as camouflage and the plateau does not read as high. | present | not acted on (tint built and rejected) | seen: seen, F-25 |
| MA-first-30s | The brightest words on the first screen are Friant's division at Raigern, the least important fact on the page. | present | not acted on as a first-screen fix | seen: F-12 |
| MA-11 | The caption led with Friant's march, not Soult's assault, from 08:45 to 08:59. | resolved | #119 (PR 2) | seen: the caption leads with the climb |
| FOLLOW-known | Follow frames every live event, and those 16 minutes ahead, 200-400 units away on a desktop and 360-600 on a phone. | present | #113 (UI/UX step 3) | seen: F-02 |
| OPEN-step3 | In opening step 3 Buxhowden's columns, which its words name, stand outside the view. | present | not acted on | seen: F-01 |
| OPEN-no-places | At the four opening steps no place name, arrow name or plateau figure is drawn. | present | #119, item 8 | seen: F-08 |
| MA-18 | The opening's card covered the division it describes. | resolved | #119 | seen: seen from 1080 px |
| Q-19-speed | Half speed may be too fast: the assault phase lasts about nine seconds. | present | not acted on | seen: F-11 |
| MA-21 | 24 labels compete with the attack in Study. | present | partly: #119, the four opening steps only | seen: F-05 |
| MA-22 | "Both plans" shows 37 labels at 04:00, mixing plans with the present. | present | not acted on | seen: seen, F-17 |
| PLANS-persist | A plan stays drawn after the visitor leaves the Plans tab. | present | known since Stage 3; not treated as a fault | seen: F-17 |
| MA-15 | Formation blocks overlap in 36% of samples, and 78% of movement is slow drift. | present | not acted on | seen: blocks overlap in close views, seen |
| MA-08 | A third of positions are grade C but look as crisp as grade A by default. | present | not acted on | seen: not studied here |
| MA-13 / CL-SIM-02 | "Whose eyes?" gave the enemy away on the map. | resolved | #127 (PR 6) | record only |
| EYES-arrows | Under the Allied reading the group arrows still name Legrand, Soult's assault, V Corps and IV Corps. | present | kept on purpose | seen: F-19 |
| EYES-what-changed | At 08:45 under the Allied reading, "What changed" still prints Napoleon's order to Soult. | present | not recorded anywhere | seen: F-18 |
| EYES-sentence | The phase title and text tell the whole battle under every reading. | present | #127: one sentence beside the control and in the sources sheet | seen: F-20 |
| CL-MAP-01 / CG-F01 | Counters disappear for long stretches in Landscape with counters. | present | WP-07, bounded | record only |
| CL-MAP-02 | Formations named by a live event are themselves often hidden. | present | WP-07, partly | record only |
| CL-MAP-07 | On a phone with counters about half the formation-frames are not drawn. | unverified | WP-07, then #123 | record only |
| CL-MAP-15 | Low views show a wall of formation names. | present | kept | record only |
| CL-MAP-17 | Landscape names blink during Play, about one per name every 6 s. | present | kept | record only |
| CL-UX-03 | Event markers take presses meant for the time rail. | unverified | WP-06, then #111 | record only |
| CLOSE-1 | A press in an open dossier can be lost while the clock plays: 7 of 16 presses. | unverified | not shown closed | record only |
| CL-VIS-11 / CG-F05 | Sokolnitz castle reads smaller than the farmhouses and is hidden under the III Column. | resolved | WP-08 outlines | record only |
| CG-F04 / CL-VIS-10 | A few planted feet miss the ground in close views. | present | kept | record only |
| CG-F10 | Ice under a low sun is conspicuously bright. | present | kept | record only |
| CG-F11 / CL-REC-05 | No screen-reader session has a recorded result. | present | not run | record only |
| CL-UX-06 | The map's two-finger pinch has never been tried on a real phone. | unverified | not run | record only |
| CL-UX-22 | Safari's handling of the embedded type is untested, and every italic is synthesised. | unverified | not run | record only |
| CL-TEST-21 | The opening's played stretches were never examined in real time. | present | not acted on | record only |
| CL-PERF-02 | No integrated-GPU computer has ever run the map. | unverified | not run | record only |
| DEV-play-iphone | Play at 4x on the iPhone fell from 60 to 44 frames a second between 13 November and 28 December. | unverified | not settled | record only |
| DEV-half-speed | Half-speed Play on the iPhone is unsettled: the same build gave 60 and 50.8 frames a second. | unverified | carried | record only |
| SMALL-1024 | At 1024 x 768 the map keeps 36% of the window; the small-window layout would give 69.9%. | present | measured, not built | seen: F-13 |
| BLIND | The blind test with eight people was planned and never held. | present | not run | seen: HUMAN-TEST.md |

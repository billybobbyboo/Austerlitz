# First assessment, written before reading any old audit, feedback or memory (started 31 Dec 2026 23:55 UTC)
Prior exposure: CLAUDE.md (names of earlier audits, decisions D1-D7, the paper-frame rationale, "Open now" list); the owner's task text itself, which names rechecks (04:00 Allied HQ, III Column 16:00/17:00, 17:10); memory index descriptions (one line each, notes not opened); tools/visual/README.md; code comments in app.js that cite earlier findings. No audit, roadmap, evidence folder or memory note opened.
## Desktop 1600x900, untouched
- 0/10/30 s: three identical frames. Nothing moves. The eye goes first to the cream box "Friant's division at Raigern since the night (interval)" at the bottom edge: brightest thing on the map, about a unit that is off the map, to a visitor who does not know Friant. Second the cream Begin and the cream Follow (looks like a second primary action). Third the knot of labels at centre.
- The view is near plan, at night. The "high ground in the centre" cannot be seen as high: relief is invisible from above in the dark; only a thin dotted outline.
- The card teaches the legend (colours, A/B/C grades) before it says what happened, who fought, who won or why to care.
- 24+ map labels. Arrow labels ("III Column -> the castle") sit away from their arrows; "French line on the Goldbach", "V Corps - IV Corps", "Soult's assault - Legrand" name white lines I cannot explain from the card.
- Ground patchwork reads as camouflage; visible rectangular seam where the sheet ends.
- Begin is obvious. Explore on my own is fine.
## Opening step 1 (04:00)
- Narration names the Goldbach and the Pratzen plateau; the map at that moment names neither. Names shown: two headquarters and the Fifth Column.
- Blue line = French front; the stream runs under it in nearly the same blue.
## Played stretch 04:00 to 08:45
- The fog filling and the plateau left as a dark island is the best idea in the product. But playback at 4x in the far view is ~35 names at once in two heaps.
## Opening step 2 (08:45)
- Strongest frame so far: French in fog, green Russians on the hill, arrows uphill. Attackers and defenders readable without text.
- Arrows are washed-out lavender; objectives (two cross-hairs) are unnamed; "Pratzen" appears nowhere on the map in this step; flash says "the sun of Austerlitz" over flat grey light.
- Bottom caption truncated mid-word and two lines of tiny caveat squeezed under it.
## Opening steps 3, 4 and the end (desktop)
- Played stretches last 15, 13 and 16 s (virtual time, exact), at 4x. Names on the map during them: 18 to 48 at once (sampled each second). The climb itself, 08:45 to 09:30, takes about 6 s of it, seen from far away: the best story in the battle is the part the opening hurries through.
- Step 3 "The army divided": the words describe two halves; the picture shows mostly empty fields east of the battle, the troops crowded into the bottom-left corner, Buxhowden's half off-screen. Worst frame of the opening. Same on GitHub's pinned Chromium 141 frame (opening-3.png).
- Step 4: readable: French south-facing blue arrows, Allied amber exits over the meres. Good.
- Finish returns to 04:00 and the same crowded night overview; nothing says what to do next except a focused Play.
## Phone 390x844, untouched, opening completed, opening skipped
- First frame: about a third of the map area is empty dark field; ~14 names with long vertical "tent ropes" cross one another; the battle's southern half is under the card. Names bury the troops. One name sits 170 px from what it names.
- The card's own text is cut mid-sentence ("certainty graded A to C: the letter beside a") above the buttons.
- Step 2 (08:45): fog swallows Saint-Hilaire, the event box and three names cover the slope, Vandamme and the arrows' tails are off the frame. The product's best picture does not survive the phone.
- Step 3: same empty-field framing as desktop, worse.
- The caption under the clock stacks two lines of tiny caveat onto the event markers; "?" overlaps the caption row.
- After Skip or Finish: one fact (Friant at Raigern) is on screen three times: map box, sheet, caption. Friant is nobody to a newcomer and is off the map.
- Follow is the cream, filled button; Play, the action I want, is dark. The pressed state outranks the primary action.
## Journey A, desktop, 08:30 to 09:35 at the default speed with the default Follow (trace: every 1/30 s; 630 frames, 21 s)
- The camera pulls BACK as the assault begins: eye distance 130 at 08:30, 176 at 08:45, 200 by 09:05. Saint-Hilaire becomes smaller at the climax. Cause as I infer it: Follow frames every live event, and Friant's arrival 6 km south is live at the same minutes.
- Result at 08:54: 41 names, four event boxes, the bottom-left third of the map empty dark field, the French attack a detail in the upper middle.
- "Saint-Hilaire" itself changes place 15 times by 25-130 px in 21 s.
- The authored phase camera (opening, step 2) is far stronger than the camera a visitor gets by pressing Play.
- Names in the narration are not names on the map: Langeron, Przybyszewski, Dokhturov, Liechtenstein, Bagration, Buxhowden, Thiebault, Napoleon, Kutuzov appear in events; the map says Second Column, Third Column, First Column, Fifth Column (cavalry), Advance Guard of the Right, Left Wing Command, Imperial Headquarters, Allied Headquarters.
- "Guard Infantry" and "Guard Cavalry" name BOTH armies' formations with identical words; only a 7 px colour square differs.
## Every phase by its button, desktop (measured; free map rectangle 1272x616 px)
phase  empty%  median y of troops  cast off-frame  heading  names
04:00   74   0.47  2/2   44   21
07:00   69   0.31  0/8   48   42
08:00   63   0.32  0/8   46   47
08:45   77   0.67  3/4*  75   23
09:30   84   0.81  2/6   70   15
10:30   80   0.79  0/3  119   26
11:15   91   0.90  6/8   74   24
12:45   68   0.80  0/11 129   32
14:30   75   0.80  0/2  122   29
17:00   65   0.36  0/1   44   18
- From 09:30 to 14:30 every authored camera looks over the battle: the troops lie in the bottom fifth of the free map and the rest is empty farmland. Cause read in code: PHASES[].cam aims 26 to 58 world units beyond the action, and the target is placed at the free rectangle's centre.
- The view turns 44 -> 75 -> 119 -> 74 -> 129 -> 122 -> 44 degrees between phases with only a 30 px compass to say so.
- Weakest unrelated scene: 10:30, the northern battle. The fight is a heap in the bottom-right corner; 14 names in a 400x300 px patch; the left 55% is empty.
## Journey C, 09:30, Saint-Hilaire (real clicks)
- Name -> card -> Full dossier: 2 clicks. First cited page: no further click, 1188 px down a 774 px panel (a second screen). Every plotted position lists its grade and the reading it rests on, or "No source is named for this position; it is this map's plot." This is the best thing in the product for a specialist. Protect it.
- The day track works and has its own "Back to 09:30". Camera and selection kept.
- Losses found: (1) the event link inside the dossier replaces the dossier; "Back to Now" is the only way back; returning through "Formations concerned" gives the short card, not the dossier, at the top, AND moves the camera and turns Follow off. (2) One click on empty ground closes the full dossier; most of the map is empty ground.
- Both plans at 09:30: 32 names and a dozen heavy arrows; the camera jumps to the top-down overview. The panel promises a comparison with "what happened", but the real movement is buried under the arrows.
- The plan stays drawn after leaving the Plans tab, through Esc and through every phase. Nothing outside the tab says so.
## Journey D, whose eyes
- Names, caption event and "What changed" do react. But under the Allied headquarters at 04:00, no plan chosen, the map still writes "Soult's assault - Legrand", "V Corps - IV Corps" and "French line on the Goldbach", and draws those lines.
- At 08:45 under the Allied headquarters the caption rightly drops "Napoleon releases Soult", yet "What changed" says "Releases Soult against the heights; a memoir anecdote...". Same fact, one surface hides it, one prints it.
- With Both plans on, the French plan ("Soult concealed in the Goldbach valley") is drawn for the Allied headquarters.
- The phase title and text stay omniscient; nothing beside them says so in the Now tab. A visitor cannot tell whose knowledge it is.
## Journey E
- Mode switches keep clock, selection and the landscape camera. Good. Keyboard: every control reachable, every stop visibly focused, map names in tab order. Good.
## Phone in use
- Tapping the phase strip at 08:45 (20x12 px) opened an event picker for 09:00 to 09:15. Phases cannot be reached by tap in practice.
- 08:55 with Follow: the battle is a band across the middle; the lower half of the map is empty ground; the same event sentence stands on the map, in the sheet and in the caption.
- From Play at 04:00, 38 s pass before the first fight (07:00) and about 67 s before the assault, at the default speed.

# Provisional priorities, before reconciliation
P1. Frame the action. Cameras (phase buttons, tour stops, Follow, phone) must put the live event's formations in the free map. Six of ten phase views and two of four opening steps fail this now.
P2. One action at a time on the map: name the live event's cast and the few places it needs; let the rest recede. 23 to 47 names now.
P3. The opening must teach the one idea: why the high ground matters and that the Allies leave it. It currently hurries through the climb and never names the plateau on screen in step 1.
P4. Phone: same two fixes, plus one statement of the event instead of three, and a way to reach a phase by thumb.
P5. Say the names the story uses (Langeron, Przybyszewski, Bagration) and tell the two Guards apart.
P6. Whose eyes: close the three disclosures and label the omniscient text.
P7. Dossier: a back step, and no loss on a stray click. Plans: visible state, and a real comparison.
P8. First screen: lead with the battle, not the legend and Friant.
Protect: fog and the dark plateau; figures in coloured lines; the grade letters and source trail; the keyboard; the paper map's look; Clean.
Weakest unrelated scene: 10:30, the northern battle. Strongest: 08:45 from the authored camera, and 08:55 in Clean.

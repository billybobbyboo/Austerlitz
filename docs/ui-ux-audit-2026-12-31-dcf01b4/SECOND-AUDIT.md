# The second audit, checked claim by claim

You commissioned an independent audit of the same build from GPT. This page says what it claims, what happened when I ran each claim again, and where it went. Nothing was taken over because a model said it, and nothing was left out because mine had not. What is a matter of words or of taste says so.

**What I read.** *Visual evidence*, 12 pages, 1 January 2027, on `main` at `dcf01b4` and #142 at `3f7e67a` (PDF, SHA-256 `c76aaaee…1957df`). Its page numbers are used below.

**What I could not read.** The detailed report, `Austerlitz-Independent-UX-Audit.md`. Its link leads to ChatGPT's sign-in page and needs your account; the file is not in the repository. So its finding numbers, its reasoning and its pass criteria are unknown to me. Where you ask for particular attention to findings 01 to 07 and 11, I have
taken them as the PDF's pages. **If the report holds claims the PDF does not, they are not covered here.**

**How each claim was checked.** In the page itself, same build (md5 `e9673146…`), Chromium 159 with software drawing, real keys, clicks and touch where a hand would use them; counts with the page's own functions. Six readers, none of whom had written either audit, checked code, past decisions and counts without a browser. New rows in [EVIDENCE.csv](EVIDENCE.csv): E-41 to E-55. To repeat the main ones:
`node $T card`, `tablet`, `story` and `reading` ([how](evidence/README.md)).

**The result.** Every number I could test is right or within one or two of mine, but for one distance that depends on which edge is meant (page 03). Of 37 claims and remedies, 17 are new, 9 overlap with mine, 5 are already addressed, 1 is rejected with evidence, 3 need your decision and 2 need further investigation, by people. It was stronger than mine on the first card, on what the card tells under
"Whose eyes?", and on the headline that speaks of another fight.

## Claim by claim

| page | the claim | run again | class | where it went |
|---|---|---|---|---|
| 01 | Friant's caption is the brightest thing on the first map; the hill comes last on the card | true | overlapping | F-12, PR 7 |
| 01, 12 | title, visible people, terrain and caption should answer one question | true as a principle; the caption was missing from my audit | **new** | F-31, PR 2 |
| 02 | step 1 asks for the Goldbach and the Pratzen and names neither; three formation labels | true at 1440 × 900: Imperial Headquarters, Allied Headquarters, Fifth Column | overlapping | F-08, PR 2 (the Goldbach was added to it in the last proofread) |
| 02 | "Finish" moves from 14:30 to 04:00 | true; and the sentence that explains it reaches screen readers only | **new** | F-35, PR 7 |
| 02 | say "Explore from 04:00", or offer "Stay here" beside a return to dawn | the first is, I think, the wrong word: "Explore on my own" on the first card means staying where you are. The second is a real choice | **your decision** (118) | "Finish, back to 04:00", the hour filled in by the page; "Stay at 14:30" only if you want it |
| 02 | teach west and east from the stream and the ridge, then the armies' movement away from and towards the heights | step 1's text is the tour's, in `analysis.js`, which is guarded | overlapping | F-11: later, with the opening's content, after the human test |
| 03 | 139 of 353 px of the card's text show at 390 × 844, 51 of 417 at 320 × 568 | exactly so | **new** | F-30, PR 0 |
| 03 | Page Down, Down Arrow and End close the card; focus goes to *Play* | true, and so do Page Up, Home, Up and letters without a function | **new** | F-30, PR 0 |
| 03 | open with "Can you see why the Pratzen Heights mattered?" | a matter of words | **your decision** | I advise a statement. The question presumes the answer, which the page marks as "this map reads as deciding". The two can be compared in the [human test](HUMAN-TEST.md) |
| 03 | a steady label on the ridge in the first view | "THE PRATZEN", with its derived figure, stands there today, and PR 2 leaves 04:00 as it is | already addressed | in the opening's step 1 the name goes, and PR 2 gives it back (F-08) |
| 03 | the 08:45 item is 1,256 px below the open sheet; name the control; give the focus back | 1,237 to 1,281 px, by which edge is meant; after a choice by key the focus falls to the page | overlapping; the focus is **new** | F-14, PR 5b |
| 04 | the prototype names both divisions; 20 of 28 labels become 28 of 28 | 19 of 28 today, 28 of 28 | overlapping | F-03, E-52 |
| 04 | the event is written three times on a phone | true | overlapping | F-14, PR 5b |
| 04 | spend the freed line on why the climb matters | PR 5b gives the room to the map. Whether newcomers miss the reason is what the human test's first task measures | requires further investigation | HUMAN-TEST.md, task 1 |
| 04 | keep "hour disputed" and the grades | yes | already addressed | protected in every pull request |
| 05 | at 12:45 the headline is about three other formations | true in every window. On today's desktop his box and his people stand named in the picture, so only a phone loses the connection; my PR 2 would have broken it on a desktop too | **new** | F-31, PR 2 corrected |
| 05 | 66 of 564 minutes share no formation, in five stretches | exactly so, with my list and its 20-minute lead (86 without the lead) | **new** | F-31, E-43 |
| 05 | a cue, "Elsewhere · Guard action", with a way there and back | right for its scene, 12:45 on a phone, where the place is out of the picture. As a general word it fails: for 21 of the 66 minutes the event has not happened yet, and at 12:45 on a desktop its place is in the picture | **new**, adopted in another form | "Next" and "Meanwhile", with the event's own name (PR 2); "Show where" and back (PR 4b) |
| 06 | at 09:30 the title, the text and the caption name three things; Kamensky is absent | true. His absence is the camera's fault (F-01) | overlapping; the caption is **new** | F-01, F-31 |
| 06 | an act's heading takes a click and Enter to different hours | true for three acts of five, in the middle of the band. On the words themselves it mostly agrees | **new** | F-37, a rider on PR 5b |
| 06, 12 | one start action per heading, the same by mouse, key and touch, or the heading as a mere group label | the first: your decision 166 (a) took the click from the acts to give the phases a target 31 px tall; undoing it makes that 16 px, or the timeline taller than its limit. The second costs no target, but takes the acts from the keyboard; I prefer to say where Enter goes, and that is a choice | the first rejected with evidence | the hour in the spoken name, a line in the help; its test, a press by coordinates on the painted name, is in PR 5b |
| 07 | the objective gives away where a hidden division stands | true, and the status pill above it does so more often | **new** | F-18 rewritten, PR 6 |
| 07 | 1,208 cards, 1,118 outside the two headquarters, 20 formations | exactly so. Mine covered 90 of the 1,208 | **new** | F-18, E-44 |
| 07, 12 | separate the map's account from the headquarters' knowledge, and keep both within reach | right | **your decision** (251 (a)) | PR 6, its rule and its list of exceptions |
| 12 | agree which surfaces may use hindsight, state the exceptions, and test the event index, objective, status and camera under both readings | right. The index passes today: a hidden event opens with a sentence that says it is not known. Objective, status and camera fail | **new** for those three | PR 6, its list of exceptions and its table of counts; the camera's check in PR 1. It does not ask for the timeline to be filtered, and I would not: all thirty events stay |
| 08 | Close goes from +89 to −601 px after 690 px of scrolling | exactly so; it is out of sight after 37 | **new** | F-33, PR 4a |
| 08 | tapping the margin closes the sheet, the dossier stays, the focus returns | true | already addressed | protected in PR 4a |
| 08 | link "The sources disagree" to its own explanation; show the accounts side by side | the accounts do stand side by side in the sheet. What is missing is the jump, and the sheet covers the sentence being checked | **new**, adopted in another form | F-33, PR 8: they open under the sentence |
| 08 | 3,670 links, 594 destinations | 3,668 and 594 at 09:30 | already addressed | it works; E-46 |
| 09 | the tablet's panel takes 43.8% of the window, with 312 px beside it | exactly so | overlapping | F-13 |
| 09, 12 | settle the tablet's text before approving the camera | **right, and it changes my order.** With the text open the new camera fails four of eight phases at 768 px; folded it passes all | **new** | PR 5a comes before PR 1 is judged on a tablet. A desktop and a phone need not wait |
| 09 | keep the landmark in sight when a paragraph grows or folds; test 768, 1024, 1079 and 1080 px | the aimed-at point is kept: the picture slides 230 px when the text opens, and a village came back within 2 px when it folded (measured on the prototype with a stand-in fold; by a computation from the code, the same today). Nothing tests it | already addressed, but nothing defends it | acceptance lines in PR 1 and 5a, with 1079 and 1080 |
| 10 | on the paper map surface the existing key: a "Read counters" control at first entry with a sample counter; beside the title card on a phone held sideways, on demand on an upright one | partly. The side colours do continue, as the counter's frame, and on demand is how it works now. But the key has no row for the frame or the lines. The title plate is the wrong place: it is hidden from screen readers and goes at the first drag | **new**; the place, and a prompt at the entry, rejected (your decisions 29 and 49) | F-36, PR 9, with the sample counter, in the Layers panel |
| 11 | turning a phone leaves the focus on a button you cannot see: 281, 313, 32 px | exactly so, and **wider**: turning has no part in it | **new** | F-29, PR 0 |
| 12 | make Study resumable | true of the dossier and its place; the clock, view, layers, plan and tab do survive Watch and Clean. The same loss by a marker, the tour and the tabs | **new** | F-34, PR 4a |
| 12 | its order: what a viewpoint promises; action, names and caption, the tablet first; navigation; the reader's place; a first visit watched | compared with mine | overlapping | PR 6 moves from sixth to second, as it advises. Its third step is split: the first card's buttons come first of all (PR 0), the phone's phases and the acts late, because PR 5b needs PR 1. The human test comes after PR 3, not last |
| 12 | watch a first visit without coaching: find the climb, explain the split, show what the Allies could know; an experienced reader verifies a disputed hour and returns | agreed; nobody has | requires further investigation | [HUMAN-TEST.md](HUMAN-TEST.md), extended by all four |

## Where I went further than it did

- **The first card (11).** It is not about turning a phone. A fresh page shows no button at all on a phone held sideways, and in a 1366 × 640 window, what an ordinary laptop leaves inside a browser, *Begin* is cut in half and *Explore* is gone. It is a regression of #115, and our checks could not see it.
- **The card under a reading (07).** It asks for the status to be tested too; that is the more frequent leak, 3,428 of 3,428. And the Evidence skeleton layer, which it does not mention, marks troops the reading hides at every clock of the day under the Allied reading and at all but one under Napoleon's (F-32).
- **The five stretches (05).** They are two faults, and they need two words.
- **The lost place (12).** Not Study alone: a timeline marker, the guided tour and the panel's own tabs lose it too, and the battle runs on behind an open sheet (F-34).

## Where checking it showed my own audit to be wrong

The rows on F-09, F-19, PR 4, PR 5 and PR 7 were found by my readers while checking; the PDF does not mention them.

| what I had written | what is true | now |
|---|---|---|
| F-18 and PR 6: hide the enemy *headquarters'* orders | that is 7% of the objectives, and PR 6 would have passed its own test with 1,118 standing | rewritten |
| PR 2: one event box, and only the action's names | at 12:45 on a desktop that is worse than today: Rapp's box without his people | two exceptions, tested |
| PR 1: tested at 1600, 1280 and 390 px wide | it fails on an upright tablet while the text is open | 5a first; tablet lines in the acceptance |
| PR 1: the eye turns to the climb at 08:25 | under the Allied reading that gives Napoleon's order away | no early turn under a reading, and a check for it |
| PR 5: 65% clear at 1024 × 768 | its own design gives 56% | targets by size |
| PR 7: nothing in the card scrolls at 1280 × 720 | it does today, and my new line would have pushed *Begin* out of sight | PR 0 first |
| F-19: French names under Allied eyes | the mirror exists: four Allied ordered routes under Napoleon's | both, for one decision |
| F-09: from the 09:30 button Kamensky is named | not at the button, only once it plays | corrected |
| PR 4: "‹ Back to …" at the head of the dossier, "Close" elsewhere, Esc clears the plan | that line is hidden below 1080 px; "Close" would replace a label that is true and was designed (54); one Esc would have cost three things | PR 4a |

## What stays open

- The detailed report. Send me the file and I will put every claim the PDF does not carry through the same test.
- Anything a browser on this machine cannot show: a real phone or tablet, Safari (which may not hand the focus back after a tap), VoiceOver on the act headings, how long the sources sheet takes to open on a phone.
- Whether any of it confuses anyone. Both audits are two machines' opinions of what people see.

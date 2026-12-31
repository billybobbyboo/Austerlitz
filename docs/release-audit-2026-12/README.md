# The release audit of `main`, 30 December 2026

Prompt 7 of `docs/audit-2026-12/NEXT-PROMPTS.txt`, on the page as #139 left it. The December 2026 plan counted two release audits and has no record of either; this is the one that was held.
It was made in the session that made #139, not in a fresh one as the prompt asks; so the history and the limits were each given to a reader that had written none of it: [history.md](history.md), [limits.md](limits.md).

**Verdict: release, with named exceptions.** The page is sound to use and to show. Before it is called finished, the texts in rows 1 to 9 below want
correcting: one is wrong, two contradict the map's own texts or sources, one gives the map's sum as Kutuzov's, and the others leave out a side.

**What was done with it.** Shown this verdict, the owner said "Yes fix them" (31 December 2026): rows 1 to 9 are corrected, each statement wherever it stood, the browser install's
retry and the four controls are mended, and the eight values carry the owner's word (#140, `CHANGELOG.md`). Rows 10 and 11 are left as they were: no text is wrong by them. Rows 12 and 13, found after, were open then; the owner said "Yes" to each the same day, and a card now gives an objective, and says "Doing now", only while they hold (#141). What follows
describes the page before that, but for rows 12 and 13.

Commit `2f4c66f` (the merge of #139). Page `austerlitz-command-map.html`, md5 `b756c35d962e24f7ab50413917f6e1de`, 3,592,260 bytes.
Read only while it was made: nothing in the repository was changed, no GitHub run started.

## The build
| | |
|---|---|
| Committed page, a fresh build from a clean clone, the public address | byte for byte the same (the public one from 23:04 UTC) |
| The public address opened as a stranger would (front door, real script host) | opens; three.js r128 loads; the first card shows. One 404, the icon a browser asks every site for (`/favicon.ico`) |
| Pull requests merged since `92e05b8` | 23: #117 to #139 |

## The checks, on this exact page
| check | result | where |
|---|---|---|
| build, `check:baseline` | pass | here, and GitHub's `checks` on `main` |
| `npm test` | pass, 9 min 38 s | here, on `main` |
| `check:data`, `check:chronology` | pass | GitHub's `checks` on `main` |
| `check:contrast` | pass on #139's last commit (same page). On `main` it did not run: GitHub's machine hung installing the browser | GitHub |
| `check:selftest` | pass on #139's last commit (same page); on `main` not finished when this was written | GitHub |
| `check:visual` | 43 of 43 views pass, self-test 367 of 367. Run on `b5dd635`, same page; its two failures are the recorded numbers the owner then allowed to move | GitHub run 52702298463 |
| the eight live blocks | pass | here, on this page, during #139 |

## The three journeys (real clicks, taps and keys)
| journey | result |
|---|---|
| Newcomer, phone 390 x 844 | the whole opening, four steps to Finish, no error; the card covers no named formation |
| Newcomer, desktop 1600 x 900 | first screen to step 3, no error, nothing covered. Step 4 and Finish not reached here (this machine draws too slowly); GitHub's pictures `opening-4` and `opening-end` show them on this page |
| Saint-Hilaire 08:45 to 09:30, to his source and back, phone | all nine steps; clock, camera and selection kept; 34 links under his name |
| the same, 1280 x 720 | eight of nine steps, then cut off by the time limit; the live block `trail` covers the ninth and passed on this page |
| Keyboard only, 1280 x 720 | the card keeps the focus; 51 stops, each with a visible ring; a formation opened from the order of battle and Escape back to its row |

## History: an independent reader opened 50 pages
The nine quotations added with the evening are on their pages and rightly translated. 48 evening statements read, 37 found sound.
"Seen" means that I opened the page or the register entry myself.

| # | text (as it was) | what the source says | seen |
|---|---|---|---|
| 1 | `EVENTS[#field-ride]` name and `why`; `PHASES[9].events[1]`: "hour unknown", "No account gives the hour" | Ségur pp. 474-475 tells this ride: it follows "vers quatre heures", night overtakes him, and he reaches Posoritz "vers dix heures du soir". The register already held the reading (S11.26) | yes |
| 2 | `PHASES[2].lede`: the 4th Column "is still standing still: Liechtenstein's cavalry has cut across its line of march" | Mikhailovsky-Danilevsky p. 181: the cavalry "soon" cleared the way, but Kutuzov "stood motionless". The map's own `counter-march` event says so | yes |
| 3 | `PHASES[8].lede`, `EVENTS[#ice].why`: the drowned | left out: Langeron, who was there, p. 38, "many fugitives drowned" at Menitz, and many of Przybyszewski's men by Sokolnitz and Kobelnitz; Thiébault p. 466, three to four thousand | Langeron yes; Thiébault in the register's heading |
| 4 | `PHASES[9].lede`: Sokolov only for the French loss | the same book, p. 78, has the Allies at 30 to 35 thousand | yes |
| 5 | `PHASES[9].lede`: "Kutuzov's return has 19,886" | the return gives the ranks; the sum is this map's (the register says so) | register |
| 6 | `rg_inf@9`, `rg_cav@9`: the Guard "before Austerlitz, almost until midnight" | Kutuzov alone; Mikhailovsky-Danilevsky p. 205 has it behind Austerlitz at dusk, and Bagration's report p. 229 has him join it at night "behind Austerlitz", as `bag@9` partly says | both yes |
| 7 | `PHASES[7].lede`: "supported by the Guard and the grenadier division" | Schönhals p. 169: neither the Guard infantry nor Oudinot's grenadiers were in action | yes |
| 8 | `PHASES[6].lede`: the eagle to "the Chevalier Guards in Marbot" | Marbot p. 260: the Chevalier Guards and the Grand Duke's cuirassiers | register |
| 9 | `TOUR[5].x`: "At about a quarter to nine" | the map's hour, not called so; the label beside it says "hour disputed" | text |
| 10 | `EVENTS[#przybyszewski-taken].n`: "near Kobelnitz"; `dok@9`: by 16:00 | his own answer names Slapanitz (Kobelnitz is the court's "probably"); Mikhailovsky-Danilevsky p. 205 has the left at Neudorf "at night" | register; p. 205 yes |
| 11 | `EVENTS[#pratzen-village]` at 09:00 | no source gives its hour; only its text says so, not its label, unlike its neighbours | text |
| 12 | the card's "Objective" (seen on 31 December, while the corrections were checked) | each formation's last stated objective stays on its card until another is given, with no word on its hour. After dark that is so of all 30 that have one: the Russian Guard's is still "Retake the plateau", Bagration's "Drive Lannes back on Brünn". No text is false of its own hour; the card makes it one of this hour. Not changed then: how to show it was the owner's to say (#141) | the page |
| 13 | the card's "Doing now" (found on 31 December, with row 12's correction) | the same of what a formation does: 37 track entries give a new place or status and no words, and the last words written stay under "Doing now". After dark Nansouty still "Charges Liechtenstein's and Uvarov's cavalry", words of 10:30. The full dossier says "continuing from 10:30 - 11:15"; the card does not. Since corrected (#141): such words stand under "Last recorded, from 10:30" | the page |

## Limits and recorded numbers moved since `92e05b8`
An independent auditor compared every constant, first to last. No limit, floor or ceiling in `thresholds.js`, `phonemap.js` or the page's self-test
moved without a quoted word of the owner. Eight other values in the tests moved with none quoted beside them:

| value | was | is | pull request | kind |
|---|---|---|---|---|
| wait for the page's next frame in `ux2.js`, `ux3.js` (seen) | 15 s | 120 s | #118 | looser; in the approved plan's list for that pull request; `ux3.js` now fails where it used to go on |
| plotted positions (`runtime-test.js`, `trail.js`) (seen) | 180 | 178 | #120, #121, #139 | a count of the data |
| the two march means `redteam.js` acknowledges | 1.12 / 1.47 | 1.39 / 1.66 km/h | #121 to #139 | follows the data |
| Saint-Hilaire and Kamensky allowed in contact (`sim-test.js`) | to 11:15 | to 12:55 | #136 | looser; the new reading needs 12:50 |
| the French headquarters' two pinned minutes (`sim-test.js`) | 11:40, 11:59 | 11:17, 11:19 | #132 | follows an approved hour |
| the second clock without a derived line in the caption | 14:20 | 16:40 | #121 | follows the data |
| Przybyszewski's march named as near its ceiling (`chronology.js`) | - | listed | #121 | follows the data |
| timed statements allowed by name (`chronology.js`) | 44 | 52 | several | follows the data |

Thin spots in the checks, none of them a fault in the page:
- `tools/post-audit/small-mutate.js`: four controls break code that #127 rewrote, so they prove nothing now (seen: "1 of 12 WRONG" in the css set).
- The paper map's margin on a phone is held only by matching source text.
- `.github/workflows/checks.yml`: when the browser's installation hangs, its two retries cannot succeed, because the hung one keeps the lock (seen, on `main` today).

## Not verified
- No person has looked at this version on a real screen or phone; speed on real devices is measured on earlier builds only.
- No screen-reader session. No blind test.
- `check:contrast` and `check:selftest` on `main` itself (they passed on the same page in #139).
- The "done when" lines of the merged pull requests were not each tested again by hand: the live blocks, the walks and the opening's cards cover those of PR 2 to PR 5, `npm test` those of PR 1 and PR 0.
- Which readings a person has checked: all were read by a machine.
- The page's behaviour while drawing at full speed: this machine draws in software, so the walks were stepped.

## Open since the December 2026 audit, with no fault in them
MA-12 (the Overview's ground, a matter of taste), MA-15 (formation blocks overlap at times), MA-22 ("Both plans" is crowded), MA-27 (a fifth of the download
is test code: decision D7), MA-28 (tests that match source text), MA-29 (devices and a screen reader), MA-31 (no licence: decision D6). Also: Przybyszewski's
marker stays "Broken" for the hour after he is taken; at 1024 x 768 the paper map's names are crowded.

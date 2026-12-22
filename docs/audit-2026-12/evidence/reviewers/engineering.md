# Engineering, performance and test-quality review

Commit 92e05b8, build bfda6af8 (3,136,806 bytes). Read-only: nothing in the repository or on GitHub was changed. No browser was launched, so browser statements come from code, CI logs and the owner's device reports. Scripts and logs: `<audit-work>/rev-eng/`. File references are relative to the repository root.

Severity: **P1** misleads or blocks work now; **P2** real risk or recurring cost; **P3** tidy-up.

## 1. Findings

### E-01 · P1 · confirmed · The playRun timeout is a slow runner against a 15 s bound, not an app fault
- **Where**: `tools/visual/ux2.js:170-171` (added in f29a088, 15 Nov).
- **What is awaited**: the driver is started, then one frame the app had already requested must arrive (`DEV.frames+DEV.skipped` must rise) within 15 s.
- **Evidence**: all 13 failures sit at the same place, right after the log line "ux2 Clean", in the first `playRun`. Over 70 logs containing the block, the preceding fixed step (Landscape with counters to Clean) measures runner speed:

| preceding step | runs | failures |
|---|---|---|
| under 25.5 s | 48 | 0 |
| 25.5 s or more | 22 | 13 |
| of which 30 s or more | 13 | 10 |

- **Likely cause**: two composer renders in "Clean" take about 19 s on a fast runner and 32 s on a slow one under software WebGL. The GPU backlog delays the next animation frame past 15 s. The mechanism is inferred; the correlation is measured.
- **Ruled out**: an idle loop (`loop()` at `app.js:10259` re-requests at its start), a counter reset (only with `?stats`), a lost context (skipped frames count).
- **Inconsistent bounds**: `tools/visual/boot-check.js:214` allows 120,000 ms for the same wait. `tools/visual/ux3.js:74` has the same 15 s wait but **swallows** the timeout, so a slow runner can let the app's frame land inside the measured run. `docs/ux-step2-evidence/METHOD.md` says that changed the layout in one run of four.
- **Records**: `docs/ux-step5-evidence/README.md:209-214` says "the cause is not known" and that the block passed in the four self-test runs. It omits run 44242300688 (same build, 1a74ab8), which failed with this error about two hours before that text was pushed.
- **Remedy, smallest, loosens no check**: use boot-check's 120 s in both places, log the wait, and make `ux3.js:74` fail instead of swallowing. More deterministic: drain the GPU (a `readPixels`) before starting the driver.
- **Acceptance**: 10 consecutive self-test runs without this error, at least 3 with the "Clean" step over 26 s, each logging its wait.
- **Contrary evidence**: 9 slow runs passed, so slowness is necessary but not sufficient. An exception inside `loop()` before `renderFrame` would look the same, but would not track runner speed.

### E-02 · P1 · confirmed · `check:data` passes when guarded historical data is replaced
- **Where**: `tools/visual/data-invariance.js:53-64`. A second declaration of a name is stored as "name (again)" and listed as "Added", never compared. The browser uses the later one.
- **Reproduction** (in the copy `rev-eng/mut`): insert before `boot();` in app.js `var LOS_CLEAR_M=9; var CONF_TEXT={A:"Placed from primary and specialist sources.",B:"Placed with confidence.",C:"Approximate."};`, build, run the checks.
- **Expected**: failure. **Observed**: "All 143 DATA declarations are byte-identical", exit 0. Every suite `npm test` runs also exits 0: the nine test files, the dead-code check and the height guard (each run singly).
- **Not checked**: assignments to a guarded name (`CONF_TEXT.A="..."`) are not compared either, by reading; not mutated.
- **Current state is sound**: of 176 guarded names none is declared twice in the shipped bundle, and the only assignments to them are the model's own grid builders. This is a hole, not a present corruption.
- **Remedy**: fail on any duplicate top-level name, and on any assignment to a guarded name outside a named list (about 20 lines with acorn).
- **Acceptance**: both mutations fail `check:data`; the current build passes after E-03.
- **Contrary evidence**: a reviewer reading the diff would probably notice; `check:selftest` might catch some cases (not run).

### E-03 · P2 · confirmed · Two globals collide silently
- `FACE` is declared in `world.js:588` (ground face table) and `app.js:6357` (`{STEP:10,TURN:...}`, since 35d886a). The second replaces the first at load. It works only because `buildWorld` later writes its fields onto the app's object. `_sfR` is also declared twice (`app.js:321`, `2061`), harmlessly.
- **Cause**: 1,404 names share one global scope and no check looks for duplicates.
- **Remedy**: rename one; the E-02 rule then holds it. **Acceptance**: zero duplicate names.
- **Contrary evidence**: no visible fault; every suite passes.

### E-04 · P2 · confirmed · Nearly half of app.js is test code sent to every visitor

| measure | raw bytes | gzip -9 | brotli |
|---|---|---|---|
| HTML as shipped | 3,136,806 | 1,311,763 | 1,136,029 |
| comments stripped | 2,555,953 | 1,097,653 | 980,743 |
| test code removed | 2,412,327 | 1,094,411 | 978,227 |
| both | 1,958,253 | 921,122 (-29.8%) | 847,358 |

- `AUSTERLITZ_DEBUG` is 629,185 bytes and the 11 `*Checks` functions 95,294: **724,479 bytes, 47% of app.js, 23.1% of the HTML**. Comments are 27.8% of app.js.
- Question 283 was decided "keep shipped" on a figure of 388,563 bytes, 12.8% (`docs/final-stage7-evidence/questions.md:14`). That counted `selfTest` alone and understates the block by nearly half.
- **Remedy**: put the corrected number to the owner. Stripping comments in `build.py` is the low-risk half: it keeps one build for visitor and checks. The licences must stay, and the tests that read comments or source from the built file need checking first.
- **Acceptance**: gzip at most 1.10 MB with every check passing.
- **Contrary evidence**: one tested artifact is worth protecting, and textures (501 KB gzip) set a floor.

### E-05 · P2 · confirmed · css-test.js mostly pins source text
- 164,869 bytes, 605 regex literals, 495 `.test()` calls, 481 error pushes, 88 regexes over 80 characters, the longest 419 (line 655). Line 601 anchors on a source *comment*. Lines ~1195-1240 require a retired token (`sym.plate.far`) to keep its value although nothing draws it.
- `tools/visual/thresholds.js` is 181,753 bytes, **44.7% prose**, with limits reassigned in place up to five times (`UNOBSTRUCTED["first-run"]`: lines 84, 93, 106, 156, 218, 228).
- **Effect**: a correct refactor fails; a wrong behaviour with the same text passes.
- **Remedy**: no rewrite. When a stage touches a rule, move it to evaluated values or a rendered check; keep one table of current limits with history in CHANGELOG.
- **Acceptance**: renaming a local variable in `poseBlock` trips no css-test rule; each limit is assigned once.
- **Contrary evidence**: these rules do catch accidental edits in seconds, without a browser, and the behavioural self-test sits behind them.

### E-06 · P2 · hypothesis · A timeline drag may lose pointer capture in the product
- `docs/ux-step3-evidence/README.md:382` and the comment in `tools/visual/ux3.js` (drag helper) record that a multi-move drag of the rail lost capture after its first move in some runs, on two builds. The test was reduced to a single move and the cause "not investigated". `app.js:8367` ends the drag on `lostpointercapture`.
- **Test to run**: press the rail, 15 moves across a phase boundary, in Landscape with counters and under reduced motion, 20 times. **Acceptance**: the clock follows every move in 20 of 20.
- **Contrary evidence**: `ux1.js:118-157` passes multi-move drags from a marker inside one phase; I could not reproduce without a browser.

### E-07 · P2 · confirmed · CI spends and confuses more than it needs to
- `.github/workflows/checks.yml` runs on `push` and `pull_request`, so each commit runs twice; it has no `concurrency` group and uses `npm install` though a lockfile exists. The opposite verdicts on 15 commits follow from two draws of runner speed (E-01).
- **Remedy**: one trigger for PR branches, a `concurrency` group, `npm ci`. **Acceptance**: one run per commit.
- The four **contrast-job failures** were a tool race, already fixed: the state `reflow-help` (320 x 256) read the label "Kollowrat's Austrians" in mid-fade (1.20 to 3.68 against 4.5). All other states and all boot cases passed. Fixed by cbca82a (15 Nov); none since.

### E-08 · P2 · confirmed · No device has run the current build; an integrated GPU has never been measured
See section 3. The last measured build is step 3's, fd7b8b72.

### E-09 · P2 · confirmed · Records disagree with the repository
See section 4.

### E-10 · P3 · confirmed · Start-up depends on one CDN, by decision
- `shell.html:507` loads three.js r128 from cdnjs with SRI. If it is blocked there is no map. This is disclosed and decided (133 (a)); the guard `AUS_BOOT` gives a proper dialog, and the blocked, corrupted and slow cases are tested.
- Embedding three.js would add about 149 KB gzip; stripping comments saves 214 KB. If E-04 is done, the single point of failure can go at no net cost.
- After the first frame, an uncaught error shows no message.

### E-11 · P3 · confirmed · Repository and publication
- 538 MB by the API, 5,324 tracked files, 671 MB of which docs are **602 MB** (stage8-evidence 176, audit-post8 102, step6 74, ux-step4 49).
- **No licence** (API `license: null`). WP-13 already asked for one (`docs/ROADMAP_FINAL_AUDIT.md:76`).
- Pages publishes the whole repository: `CLAUDE.html`, `docs/HANDOFF.html`, `archive/stage0-c09c4b23.html` and `tools/step6/perf-run.html` all return 200. The root is a Jekyll rendering of the README, so a visitor needs one more click to reach the map. The Pages settings were not readable (403).
- **Remedy**: publish from a small artifact (the HTML, an index, the perf page and its pinned builds); choose a licence covering code, data and text separately. **Acceptance**: `CLAUDE.html` returns 404; the root opens the map.

### E-12 · no defect · `perf-run.html?src=` is safe
WP-00's fix is in place: `tools/step6/perf-run.html:40-51` accepts only the page's own protocol and origin, else loads the default and says so.

## 2. What trips when a legitimate visual change is made

T = `tools/visual/thresholds.js`; H = `tools/visual/harness.js`; # = 0-based index in the self-test manifest (names in `rev-eng/manifest.txt`). **Every change** also moves the md5 in `check:baseline` (`package.json`) and CHANGELOG. `check:data` is untouched by all six unless a guarded function is edited.

| change | trips, by file and line | must be updated or watched |
|---|---|---|
| **(a) Ground tint or edge feather** (`world.js:803-833`, `1143-1304`) | css-test 309-341 (a colour literal outside `COVER_COL`/`LAND_COL`/`WATER_COL`), 650-655 (water colours verbatim), 685-703 (`GDETAIL` and atlas text, `ICE8F`); runtime-test 1642-1654; #12, #26, #27 (edge within 20 m; also at 4x and 10.33x), #165, #207, #307 (ice against the field beside it), #310, #311; T 272-274 (darkness, 24 views), T 609-611 (map text AA), T 521 (`TIER_VIEWS`), T 1240 on (`checkUx2`), T 1463 (`UX4.LUM` 51 at 04:00); boot-check `context-depth` | Put colours in the tables. A feather must stay inside 20 m. Tinting the field moves #307's ratio and `UX4.LUM` without touching ice or light. Do **not** put a feather in `coverClass`, `covAt` or `buildCover`: that is guarded data |
| **(b) Opening bar `#tourbar`** (`style.css:555, 641, 668, 1026`) | css-test 950-992 (words; stops 1, 6, 7, 8; speed 4; the tag at 983; `#openingbtn` at 987); runtime-test 381-409; measure.js 256, 447, 619; phone-measure.js 74, 100-101; T 61-66 (`DROP_LIMIT` opening-1..4, end, laptop), T 96-97 (`UNOBSTRUCTED`), T 582-596 (focus and keys); contrast.js 121-125, 183-190, 205; #3, #39, #241, #247, #250, #339 | Moving it changes the free rectangle, so the camera frame, drops and unobstructed share of six cases. A smaller bar should raise the share; limits move only on the owner's word. Keep ids `tour-next` and `tour-exit`, their Tab order, and the heading ending "paused" |
| **(c) Reorder `#situation` / `#dispatch`** (`shell.html:65-74`) | H 631 (reads `.dispatch .tb-sit .der`), T 571 and 623-626, T 967-973 (phone sheet), T 984 on (narrow block); runtime-test 330, 510, 834, 1761 (reads `#situation` HTML); contrast.js 103, 148; css-test 175-180, 941-943, 1160; phone-measure.js OPENER 86-104; #21, #206, #208, #224, #240, #341 | Order inside the pane is **not** asserted. Keep `#situation` inside `.dispatch`, the tab "now" as Study's default, and the reading's note beside it. The cheapest of the six |
| **(d) Below 1080 px and under 600 px tall** | css-test 1068 (1079.98 px), 1077, 1084-1102, 1148-1165 (`PHONE_Q` and `max-height:430px` verbatim); T 131, 159 (narrow-1024: 0.532/0.628, drops 9), T 192-264 (all phone and zoom limits, `cutAllow`, `reachAllow`), T 770 (`CAPTION.SIZES`); H 576-645 (narrow block), H 694 (toast, nine sizes, two presentations); cases.js 30-57, 102; ux1.js 22 (ten layouts), ux4.js 18-20 (nine); contrast.js 197-206, 218-228 (reflow), 243-252; #208, #211, #250, #348 | The heaviest. A **new** breakpoint (say 600 px) falls between tested heights 430 and 720: add a case there, since nothing now measures it |
| **(e) Dossier, day-track first** (`app.js:8898`) | css-test 413-415, 894-908; runtime-test 582-689 (tags, `srcButton` list in order), 731, 1125-1166, 1238-1247, 1736; T 699 with phone-measure.js 131 (`srcHead`); ux3.js 120 (`.daytrack .dt-a`); contrast.js 107-111, 162, 177, 202, 226; #163, #190, #194-196, #203, #204, #224, **#226**, #245, #253, #318, #340 | #226 and T 699 need "How this is sourced" visible without scrolling: put the day-track **below** `.src-head`. Reordering statements changes the order `srcButton` gives; the test derives it from the tags |
| **(f) Phone counters** | T 137-146, 192-230 (drops, framing floors, unobstructed), T 1238 (`PHONE_COVER_MAX` 0.40, median 0.22), T 421 (`phone-pan+touch` [257,696,1367]), T 429 (`phone-long`); css-test 453-471 (`MLS`); H 661-669; motion.js 193, 205, 290; #186, #188, #202, #328, #334 | motion.js's phone view is counters at 390 px, so both phone runs move. The 16 runs behind `JUMPS` 251 and `POPS` 1,049 use wider views: a change confined to the phone query should leave them alone, which is the test that it is confined |

## 3. Performance evidence

I recomputed the figures below from the raw intervals in the JSON files; they agree with the records.

| | RTX 4070, 144 Hz, 2560 x 1305, density 1 | iPhone 17 Pro, 402 x 714, drawn at density 1, no shadow |
|---|---|---|
| builds measured | L3, Stage 8, Stage 7, steps 2 and 3 | step 6, Stage 8 (phone route), Stage 7, steps 2 and 3 |
| median / p95 interval, step 3 | 6.9 / 7.1 ms in every segment | 17 / 17-18 ms in most; heavy orbits 19-27 / 24-30 |
| heaviest frame, step 3 | 829 calls, 2,300,331 triangles | 550 calls, 1,311,877 triangles |
| long frames | 0% in every segment | 0% in most; phase 8 Overview orbit 0% and 23.7%, with effects off 42.9% and 76% |
| script median | 1.4-4.9 ms | 3-7 ms |

**Half-speed Play on the phone** (12 s; long means over 25.5 ms; halves split at 6.0 s):

| run | frames | fps | long | p95 | first half fps | second half fps |
|---|---|---|---|---|---|---|
| step 2, run 1 | 619 | 53.4 | 1.1% | 24 | 59.9 | 46.4 |
| step 2, run 2 | 622 | 53.7 | 1.1% | 24 | 60.0 | 46.9 |
| step 3, run 1 | 696 | 60.0 | 0.0% | 17 | 60.0 | 60.0 |
| step 3, run 2 | 590 | 50.8 | 11.7% | 27 | 59.2 | 41.8 |
| Stage 7, runs 1 and 2 | 616, 613 | 53.1, 52.9 | 2.1%, 2.8% | 24, 25 | 60.0 | 45.8, 45.3 |

Step 3's two runs drew the same frames (510 calls), so the difference is the phone's state, not the content.

**What limits the phone** (inference). It is not simply triangles or calls: the 09:30 Overview orbit draws 542 calls and 1.31 million triangles at 60 fps in all six runs, while phase 8's orbit, with fewer calls (524), ran at 60, 60, 50.9, 45, 48 and 47. Script time rises with the slowdown (4-5 ms to 10-13 in Stage 7's run 1), which fits a power or thermal state. Phase 8's smoke is an alternative. The route runs its segments in a **fixed order**, so view and elapsed time are confounded; the same fault makes "effects off", always last, look slower than effects on.
- **Remedy**: run the route once forward and once reversed. **Acceptance**: a cause is named only if it follows the view in both orders.

**Not proven**
- Integrated GPU: **never measured**, though decision 138 and Stage 8 section 8.3 name that machine (CL-PERF-02, carried).
- Steps 4 and 5 (422 app.js lines, light table, welcome, paper plate) have **no device run**. By reading they add one draw call on the paper map and some DOM; expected risk is low, evidence nil.
- Stage 8's own build was never run on the phone's ordinary route.
- One desktop and one phone; two runs a build; no GPU timer in Safari.

## 4. Stale statements

| file:line | says | is |
|---|---|---|
| `README.md:43` | 351 checks | 360 |
| `tools/visual/README.md:26` | 30 cases | 41 |
| `tools/visual/README.md:28` | 242 check names | 360 |
| `tools/visual/README.md:21` | 35 interface states | 57 |
| `tools/visual/README.md:22` | six start-up cases | ten |
| `tools/visual/README.md:32` | lists `narrow-390`; no phone or zoom case | retired by decision 233 (a) |
| `tools/visual/README.md:18` and Timing | full run about 100, or 75-110, minutes | about 3 to 4 hours on CI |
| `CLAUDE.md:923-924`, `932-933` | #115 and step 5's PR are drafts, not merged | #115 merged 17 Nov, #116 18 Nov |
| `CLAUDE.md:890`, `docs/ROADMAP_FINAL_AUDIT.md:51` | the closing pass is a draft PR | #109, merged 14 Nov |
| `CLAUDE.md:916` | device records are a draft PR | #114, merged |
| `CLAUDE.md:685, 692, 765, 772, 785, 806, 821` | #52, #53, #69, #70, #71, #73, #77 "draft, for review" | merged; most corrected in a later sentence |
| `docs/ux-step2` to `ux-step5-evidence/README.md:3` | "evidence for the draft pull request" | merged |
| `CHANGELOG.md:59-60`, `docs/ux-step5-evidence/README.md:209-214` | `check:visual` re-dispatched, result pending | passed (44260893369). Recorded only in f4dceba7, one commit ahead of the merged branch, not in main |
| `docs/ROADMAP.md` | "the living plan" (README points here) | no entry for UI/UX steps 1-5; only CLAUDE.md has them |

`CLAUDE.md` is 169,862 bytes, roughly 42,000-50,000 tokens by estimate, loaded in every session: 43% is check history, 30% the state narrative, 25% the file table. The rules themselves are under 4 KB. Splitting it was already asked for in WP-13. **Acceptance**: at most 20 KB, with one generated status line for counts (cases, states, checks, md5) checked by `npm test`.

## 5. What is good and must be protected
- **Reproducibility**: committed HTML, fresh build and Pages copy are the same bytes; CI fails otherwise.
- **The self-test**: 360 named checks held to a manifest, many of them measuring rendered or computed behaviour, the ground and camera ones at three relief factors.
- **Honest failure**: console messages fail the run, states are verified before and after measuring, visibility baselines stop fewer label jumps being bought by hiding formations.
- **Context loss** tested in five ways, including heap growth (about 0.15 MB a restore, limit 0.5).
- **Resource handling**: no listener or disposal leak found; about 150 listeners are static page listeners.
- **Device records**: raw intervals kept, rules stated before the runs, failures recorded as failures.
- **Data separation** is real today: no guarded name is redeclared or mutated outside the model.

## 6. Suggested order
1. E-01 with E-07 (about a day): makes every later verdict trustworthy.
2. E-02 with E-03 (hours).
3. E-09's counts and statuses, f4dceba7's result, CLAUDE.md's split.
4. A device pass on the current build in both route orders, with an integrated GPU.
5. E-04 to the owner with the corrected figure; E-10 follows from it.
6. E-06 when the timeline is next touched.

## 7. Not verified
- No browser run by me: E-06, and any visual effect of E-02's mutation.
- Pages settings (403).
- The trip table is from reading and grep, not from trying each change; a rule matched by neither could still fire.
- Token cost is an estimate from bytes.

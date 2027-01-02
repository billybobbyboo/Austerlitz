/* Known residuals, carried openly from Stage 0 into Stage 2 (the counter layer). Keyed to the exact
   case and pair, so any other overlap still fails. Remove each entry when it is fixed.
   Removed in the chronology data task: hybrid-dimmed, Walther's and Nansouty's counters (Cavalry Reserve,
   both dimmed) at the left screen edge, which the Stage 0 fallback (20 positions, then 80% and 64% size)
   could not place. The fallback then tried a wider ring of positions after those 20 (app.js, declutter),
   and the case had no overlap. Stage 2D replaces that fallback with the map layer, which places every item
   clear of every other. There is no known residual. */
const KNOWN={};
module.exports.KNOWN=KNOWN;
/* Stage 2D (docs/STAGE2_SPEC.md section J; owner decisions 24, 29, 38 and 39). Each limit is what the Stage 0 canvas pass
   hid in that view, re-measured on the Stage 2C build (archive/stage2c-68ac7721.html, tools/stage2/dom-layer.js "canvas
   today"; section F.3's earlier counts, on the Stage 1B build, were 12, 14, 10, 10, 9, 9, 7, 21, 5, 11, 10): the map layer
   may drop no more in that view (decision 39). */
const DROP_LIMIT={"first-run":12,"first-run-laptop":16,"overview-field":11,"overview-plan":12,"close-sokolnitz":18,"staff-paper":13,
  "pratzen-low":13,"pratzen-orbit-min":27,"selected-formation":3,"watch-selected":8,"hybrid-dimmed":13,"pratzen-low-1x":12,"pratzen-low-10x":8,
  /* Stage 2E: the four paper-map views are new, and the 2C build has no plan camera. tools/stage2/paper-limits.js reproduces
     each on the 2C build (its own camera straight down, north up, at the 2E view's centre and scale) and counts what the 2C
     canvas pass hides there, with the 2C panels moved to where the 2E panels stand ("matched"). With the 2C build's own
     panels (the method used above) the counts are 19, 3, 3 and 0: its 587 px legend covers ground the 2E legend leaves free,
     and the 2C pass counts an item under a panel as neither shown nor hidden, so at 1280 x 720, where that legend covers the
     whole framed field, it hides nothing by construction. The matched counts are the limits (CHANGELOG.md, Stage 2E). */
  "paper-north-up":20,"paper-close":2,"paper-drawer":5,"paper-laptop":21,
  /* Stage 3B: narrow-1024 (the undocked layout, decision 58) has no 2C count; its limit is what the map layer drops there on the
     build before 3B (the Stage 2F build, ee4390a2), so 3B, which leaves that layout as it was, may drop no more */
  "narrow-1024":5,
  /* Stage 3C: the two phase-8 Overview views are new; their limits are the main method's, what the Stage 2C canvas pass hides there
     (tools/stage2/dom-layer.js "today", AUSTERLITZ_HTML=archive/stage2c-68ac7721.html, which gives overview-field's 11 again) */
  "ph8-overview-study":7,"ph8-overview-watch":7};
/* Stage 3D: the view offset puts the orbit target at the free rectangle's centre, and two views then show ground their panels
   had covered, where one more place name finds no room beside its marker: selected-formation 4 (was limit 3), narrow-1024 6
   (was 5). The same framing on the Stage 3C build (tools/stage3/offset-limits.js --prev) drops the same items, 4 and 6: the
   framing adds them, not the layer. Re-derived by Stage 2E's method the 2C canvas pass hides 10 (matched panels; 7 native)
   and 23 there; the owner chose the tight count, the previous build's in the same framing (the method 3B used for
   narrow-1024), so that any further drop fails (docs/stage3-evidence/offset-limits.json; CHANGELOG.md, Stage 3D). */
DROP_LIMIT["selected-formation"]=4; DROP_LIMIT["narrow-1024"]=6;
/* owner decision 199 (roadmap step 4b, the owner's answer of 17 October 2026): narrow-1024's limit 6 -> 7 (this line replaces the 6 set
   just above, which is kept as the 3D framing's record), for one cause only: with
   question 177 (b), Friant retimed to Davout's hours, the retaken village's event label at 09:30 takes the room of Bourcier's name
   (n:bourcier), which stays reachable by hover and keyboard; measured on the full check:visual (CHANGELOG.md, step 4b) */
DROP_LIMIT["narrow-1024"]=7;
/* owner decision 214 (the owner's answer of 21 October 2026, "Go with (a). Raise the limit to 8."): narrow-1024's limit 7 -> 8 (this line
   replaces the 7 above, kept as decision 199's record), for one cause only: with decision 213 (b) the Russian Guard infantry's strength,
   4,430 from Duffy's page (was 6,730), lowers its counter's rank in the map layer (rank(f, strength)), and the place name t:austerlitz finds
   no room there; the low Pratzen view drops one fewer (5 -> 4, the same name drawn); every other case unchanged; measured on the full
   check:visual (CHANGELOG.md, decision 213 (b)) */
DROP_LIMIT["narrow-1024"]=8;
/* the final audits' Stage 2 (the owner's answer of 5 November 2026, "Yes, raise narrow-1024 to 9"): narrow-1024's limit 8 -> 9. On the Stage 2
   build CI's visual run drops 9 items there: n:bourcier, n:dhautpoul and seven place names (t:pratzen, t:vinohrady, t:pratzeberg, t:goldbach,
   t:telnitz, t:sokolnitz, t:austerlitz), the drawn strengths that follow the sources read (Bourcier 830 to 1,500, d'Hautpoul 1,300 to 1,100)
   re-ranking the counters, as decisions 199 and 214 moved it before; every other drop limit unchanged */
DROP_LIMIT["narrow-1024"]=9;
/* Stage 5E (docs/STAGE5_SPEC.md section D.6): the eye-level views are new; their limits are what the 5E build drops there (place names on
   the horizon: Goldbach, Telnitz, Sokolnitz, Satschan, Kobelnitz, and at 1x Menitz), never raised (as decision 62 set the 3D framing's) */
DROP_LIMIT["eye-zuran"]=5; DROP_LIMIT["eye-zuran-1x"]=6;
/* Stage 5F (decision 94): the Plans tab, both plans, at the Overview: what the 5F build drops there (ten place names and the Allied
   headquarters' name), never raised; the Plans tab itself is unchanged (its fix is a task after Stage 5) */
DROP_LIMIT["plans-overview"]=11;
/* Stage 7B (owner decision 122): narrow-390, the first screen at 390 x 844, is new; its limit is what the 7B build drops there (the Allied
   headquarters' and the Fifth Column's names, Pratzen, Stare Vinohrady, Santon, Zuran), never raised */
DROP_LIMIT["narrow-390"]=6;
/* Stage 7C (owner decision 121): the opening's cases are new; each limit is what the 7C build drops there (decision 62's method), never raised:
   step 1 the place names the Overview's distance drops at 04:00 (Pratzen, Stare Vinohrady, the Pratzeberg, Zuran, the Goldbach, Telnitz,
   Sokolnitz, Augezd; at 1280 x 720 also Santon and Austerlitz), step 2 seven names around the plateau, step 3 three, step 4 four, the end state
   the first screen's seven */
DROP_LIMIT["opening-1"]=8; DROP_LIMIT["opening-2"]=7; DROP_LIMIT["opening-3"]=3; DROP_LIMIT["opening-4"]=4; DROP_LIMIT["opening-end"]=7;
DROP_LIMIT["opening-1-laptop"]=10;
/* section H: the unobstructed share of the viewport on the Stage 2C build, at the case's viewport and at 1280 x 720, measured
   by this harness (CSS transitions off, the panels at rest). It must not fall. These equal tools/stage2/map-text.js's values
   in every view but one: selected-formation at 1280 x 720 is 6.97% at rest, where map-text.js reported 15.1% with the
   dossier drawer frozen at the start of its slide, almost wholly off screen (CHANGELOG.md, Stage 2D). */
/* Stage 3B (docs/STAGE3_SPEC.md section H): raised to what the 3B build measures (the dispatch in the rail's Now tab, the dossier
   in the rail's column, the legend closed by default), rounded down to 0.1 point, so no later part can give it back; never
   below the Stage 2C value it replaces. The Stage 2C baselines (at 1600 x 900 or the case's viewport / 1280 x 720) were:
   first-run .5442/.4391, first-run-laptop .4831/.4391, overview-field .3028/.1511, overview-plan and close-sokolnitz
   .8045/.7987, staff-paper .3028/.1511, pratzen-low, pratzen-orbit-min, pratzen-low-1x and pratzen-low-10x .8045/.7709,
   selected-formation .1477/.0697, watch-selected .7844/.732, hybrid-dimmed .7869/.7434, paper-north-up .3028/.1511,
   paper-close .3028/.1626, paper-drawer .1477/.0697, paper-laptop .1511/.1511; narrow-1024 (new in 3B) .4845/.4389 on the
   Stage 2F build. The views 3B does not change (Watch, the first run, the undocked view at its own size) keep their values. */
/* Stage 3C (section H): raised again to what the 3C build measures (the one timeline of 90.5 px, 92 in Watch), rounded down to
   0.1 point; the two phase-8 views are new and take their 3C values. The Stage 3B baselines were: first-run .5442/.4391,
   first-run-laptop .4831/.4391, overview-field, staff-paper, selected-formation and the paper views .631/.577, overview-plan and
   close-sokolnitz .8045/.7987, pratzen-low, pratzen-orbit-min, pratzen-low-1x and pratzen-low-10x .8045/.7709, watch-selected
   .7844/.732, hybrid-dimmed .7869/.7434, paper-laptop .577/.577, narrow-1024 .4845/.577. */
const UNOBSTRUCTED={"first-run":[0.614,0.49],"first-run-laptop":[0.531,0.49],"overview-field":[0.703,0.628],"overview-plan":[0.897,0.872],
  "close-sokolnitz":[0.897,0.872],"staff-paper":[0.703,0.628],"pratzen-low":[0.897,0.872],"pratzen-orbit-min":[0.897,0.872],
  "selected-formation":[0.703,0.628],"watch-selected":[0.879,0.833],"hybrid-dimmed":[0.881,0.847],"pratzen-low-1x":[0.897,0.872],
  "pratzen-low-10x":[0.897,0.872],"paper-north-up":[0.703,0.628],"paper-close":[0.703,0.628],"paper-drawer":[0.703,0.628],"paper-laptop":[0.628,0.628],
  "narrow-1024":[0.535,0.628],"ph8-overview-study":[0.703,0.628],"ph8-overview-watch":[0.897,0.872]};
/* Stage 7B (docs/STAGE7_SPEC.md section 6; decisions 111, 120, 122): the first-run card without its hint and "Watch the battle" is 49 px
   shorter. first-run and first-run-laptop are raised to what the 7B build measures, rounded down to 0.1 point (the 3B and 3C method), so no
   later part can give the gain back: they were .614/.49 and .531/.49 (3C). narrow-390 is new, its baselines the 7B build's (at 1280 x 720
   the resized page docks, as every case's second measure does) */
UNOBSTRUCTED["first-run"]=[0.634,0.520]; UNOBSTRUCTED["first-run-laptop"]=[0.558,0.520]; UNOBSTRUCTED["narrow-390"]=[0.468,0.520];
/* Stage 7C (owner decision 121): the opening's cases, what the 7C build measures there (the tour's bar over the map, 164-187 px tall), rounded down
   to 0.1 point; the end state is Study's view (the Study baselines .703/.628, met) */
UNOBSTRUCTED["opening-1"]=[0.632,0.516]; UNOBSTRUCTED["opening-2"]=[0.639,0.529]; UNOBSTRUCTED["opening-3"]=[0.639,0.529];
UNOBSTRUCTED["opening-4"]=[0.639,0.529]; UNOBSTRUCTED["opening-end"]=[0.703,0.628]; UNOBSTRUCTED["opening-1-laptop"]=[0.516,0.516];
/* Roadmap step 1 (T-5; docs/FINAL_AUDIT.md section 2.6, decision 131): the three views measured since 5E and 5F had no baseline, and their
   unobstructed checks were skipped without a word (if(U&&...)). Their baselines are what the 7D build measures there
   (docs/audit-evidence/check-visual-report.json: 89.78% / 87.22% at both eye levels, 70.36% / 62.88% with the Plans overlay), rounded down
   to 0.1 point (the 3B and 3C method): Watch's and Study's own values. Provisional until the one re-measure after the embedded fonts
   (decision 141, tools/visual/remeasure.js), which met all three as they stand (89.78% / 87.22% and 70.45% / 63.01%): kept */
UNOBSTRUCTED["eye-zuran"]=[0.897,0.872]; UNOBSTRUCTED["eye-zuran-1x"]=[0.897,0.872]; UNOBSTRUCTED["plans-overview"]=[0.703,0.628];
/* Decision 141 (the embedded fonts, roadmap step 1): every case re-measured once on the 1aa3ada14130b3d27fc0817b41f8537b build, two identical runs (linux, Chromium 141.0.7390.37, Playwright 1.56.0), by tools/visual/remeasure.js --bounds keep (decision 62's method; a bound kept where the build still meets it, changed only where the fonts moved the measure past it). Each value: was, is and why, in
   CHANGELOG.md; loosened under decision 141: UNOBSTRUCTED["first-run"], DROP_LIMIT["narrow-390"], UNOBSTRUCTED["narrow-390"], UNOBSTRUCTED["first-run-laptop"], DROP_LIMIT["eye-zuran"], DROP_LIMIT["plans-overview"] */
UNOBSTRUCTED["first-run"]=[0.626,0.507];   /* was [0.634,0.52]; loosened (decision 141) */
DROP_LIMIT["narrow-390"]=7;   /* was 6; loosened (decision 141) */
UNOBSTRUCTED["narrow-390"]=[0.46,0.507];   /* was [0.468,0.52]; loosened (decision 141) */
UNOBSTRUCTED["first-run-laptop"]=[0.546,0.507];   /* was [0.558,0.52]; loosened (decision 141) */
DROP_LIMIT["eye-zuran"]=6;   /* was 5; loosened (decision 141) */
DROP_LIMIT["plans-overview"]=12;   /* was 11; loosened (decision 141) */
/* Stage 8, the integration pass (the owner's authorisation of 31 October 2026 on question 267's Plans line: "a case-specific limit of 13 only if
   the corrected geography explains it and essential information remains readable and accessible"; docs/STAGE8_SPEC.md section 22):
   plans-overview's limit 12 -> 13 (this line replaces the 12 above, kept as decision 141's record), for one cause only: with decision 260 (a)
   both plans' columns on the highway and the Allied staging "Bagration on the highway" follow the corrected road, and the plan labels moved
   with them (the staging's by 47.7 px, the Advance Guard of the Right's by 35.3, the pivot's by 22.3) push the plan label "Stare Vinohrady"
   onto Liechtenstein's name's place, whose next free place covers the marker of the Littawa's name (t:litava: a place name is drawn only
   beside its own marker): 13 dropped. With 8J's PLANS on 8K's build 12, the Littawa drawn (tools/stage8/plans-8l.js,
   docs/stage8-evidence/8l/plans-8l.json). What remains drawn is what 8J's build draws there: every formation name but the Allied
   headquarters', every plan label but "The concealed centre"; the Littawa's name reachable by the keyboard (a focused item is always drawn,
   A-2) and the river drawn; the map text at AA as rendered (the case's own measure). No other case's limit changes */
DROP_LIMIT["plans-overview"]=13;
/* Decision 146 (roadmap step 2, the owner's answer (a)): narrow-390 re-measured once under decision 127 (b)'s words (the first-run key's
   plateau sentence labelled "which this map reads as deciding the battle", one line taller at 390 px), by decision 62's method as
   tools/visual/remeasure.js applies it with --bounds keep: two identical --only runs of the b6da3d47b18c4b9ea40fed7e7a18f96d build (linux,
   Chromium 141.0.7390.37, Playwright 1.56.0), each measuring 4 drops (n:ahq, t:vinohrady, t:santon, t:zuran) and an unobstructed share of
   43.88% at 390 x 844 and 50.79% at 1280 x 720. The drop limit 7 is met and kept; the 1280 x 720 baseline .507 is met and kept; the case
   viewport's baseline, which the measure falls below, is lowered to it rounded down to 0.1 point. first-run and first-run-laptop met their
   limits unchanged (question 145 not needed). Each value: was, is and why, in CHANGELOG.md */
UNOBSTRUCTED["narrow-390"]=[0.438,0.507];   /* decision 146 (roadmap step 2, the owner's answer (a)): narrow-390 re-measured once under decision 127 (b)'s words; was [0.46,0.507], is [0.438,0.507] */
UNOBSTRUCTED["narrow-1024"]=[0.533,0.628];   /* decision 164 (roadmap step 3, the owner's answer of 11 October 2026): narrow-1024 re-measured once for the Panels button, which widens the tools' box by 37 px (measured 0.5334 on its build, 0.5364 before); was [0.535,0.628], is [0.533,0.628]; its drop limit kept */
/* roadmap step 6 item 3 Part B (decision 228 (a)): the phone cases' baselines and drop limits, what the build that adds the phone layout measures
   there (rounded down to 0.1 point; the drops as measured), set on the owner's word (decision 232 (a), 22 October 2026); a phone case has no
   1280 x 720 measure (its device is a phone's). narrow-390 (decision 122's case at density 1) is retired by decision 233 (a): on this build it
   dropped 9 against its limit 7; phone-390-first measures that screen as a phone. Its limits above are kept as the record and deleted here */
delete DROP_LIMIT["narrow-390"]; delete UNOBSTRUCTED["narrow-390"];
UNOBSTRUCTED["phone-390-first"]=[0.591,null]; UNOBSTRUCTED["phone-390-explore"]=[0.652,null]; UNOBSTRUCTED["phone-390-dossier"]=[0.315,null];
UNOBSTRUCTED["phone-390-watch"]=[0.817,null]; UNOBSTRUCTED["phone-390-layers"]=[0.310,null]; UNOBSTRUCTED["phone-360-explore"]=[0.625,null];
UNOBSTRUCTED["phone-430-explore"]=[0.685,null]; UNOBSTRUCTED["phone-844x390-explore"]=[0.690,null];
DROP_LIMIT["phone-390-first"]=9; DROP_LIMIT["phone-390-explore"]=2; DROP_LIMIT["phone-390-dossier"]=1; DROP_LIMIT["phone-390-watch"]=2;
DROP_LIMIT["phone-390-layers"]=0; DROP_LIMIT["phone-360-explore"]=3; DROP_LIMIT["phone-430-explore"]=2; DROP_LIMIT["phone-844x390-explore"]=3;
/* roadmap step 6 item 1 (docs/STEP6_SPEC.md section 14): decision 237 (a), the owner's iPhone at P1's viewport, and decision 238 (a), the paper
   map entered by its taps, each as the build that adds it measures it (rounded down to 0.1 point; the drops as measured), set as measured on
   the owner's word (22 October 2026) */
UNOBSTRUCTED["phone-402x714-explore"]=[0.585,null]; UNOBSTRUCTED["phone-390-paper"]=[0.652,null];
DROP_LIMIT["phone-402x714-explore"]=2; DROP_LIMIT["phone-390-paper"]=17;
/* Decision 256 (a) (the owner, 26 October 2026, with Stage 8 implementation PR 8D's brief: "Remeasure the affected inherited unobstructed-map
   baselines on Playwright's pinned CI browser using the required two full runs ... Change only the justified affected baselines"): the five
   shares CI's runner had measured under their baselines since roadmap step 1 (docs/STAGE8_SPEC.md sections 13.3 and 15.1, C: the baselines were
   measured in the container's Chromium, CI's browser draws the same layout a few hundredths of a point narrower), re-measured once on CI's
   browser (linux, Chromium 141.0.7390.37, Playwright 1.56.0's headless shell) over two full check:visual runs of the 87578ebce0e414a4c8b308d88f7abc03
   build, runs 40256841580 (3c9e2eb) and 40262942179 (067bb83), by tools/visual/remeasure.js --bounds keep --accept-loosening 256: decision 62's
   method, a bound kept where both runs meet it and lowered to the measure rounded down to 0.1 point only where CI's browser measures it below,
   and any change to another case or limit stops it (none was proposed). Both runs then pass every check. Each value: was, is and why, in
   CHANGELOG.md and docs/stage8-evidence/8d/remeasure-256.txt */
UNOBSTRUCTED["first-run"]=[0.625,0.506];   /* was [0.626,0.507]; loosened (decision 256); measured 0.6256 / 0.5069 in both runs */
UNOBSTRUCTED["phone-844x390-explore"]=[0.687,null];   /* was [0.69,null]; loosened (decision 256); measured 0.6879 in both runs */
UNOBSTRUCTED["first-run-laptop"]=[0.546,0.506];   /* was [0.546,0.507]; loosened (decision 256); measured 0.5461 / 0.5069 in both runs */
UNOBSTRUCTED["narrow-1024"]=[0.532,0.628];   /* was [0.533,0.628]; loosened (decision 256); measured 0.5321 / 0.6291 in both runs */
const LAYER_MS=8;   /* section J's budget for one pass at 1600 x 900 on the harness machine */
/* Stage 2E (section J, 2E): every paper-map view is a true north-up plan: GEOREF.NORTH within 0.5 degrees of up; screen pixels
   per true km at four places equal to 1% (on the 2D build's tilted staff map they differ by 6.0% and north is 17.8 degrees
   off); the scale bar correct to 1%; no figure, roof, chimney, house or 3D tree drawn; hillshade, contours, village
   footprints, water, woods, draped arrows and counters drawn. The views that enter the paper map as a visitor does frame the
   whole modelled ground inside the unobstructed area (every sample point on screen and clear of every panel). All new. */
/* The December 2026 roadmap's PR 4 (the owner's decision D4, 22 December 2026: decisions 25 and 238 reopened): the views that enter the paper map frame the
   battle, not the whole modelled ground. FRAMED: every formation at every quarter hour of the day it is on the field and the twelve villages of the
   base lettering inside the neatline (tools/visual/paperframe.js frameRead: about 1,780 places against the plate's own line and every panel; without a
   neatline, on a phone, inside the free rectangle), in place of 1,147 samples of the modelled ground clear of every panel */
const PAPER={north:0.5, spread:0.01, scaleBar:0.01}, FRAMED=["paper-north-up","paper-laptop","phone-390-paper"];   /* phone-390-paper: decision 238 */
module.exports.PAPER=PAPER; module.exports.FRAMED=FRAMED;
/* Stage 3B (docs/STAGE3_SPEC.md sections B.4 and H; owner decision 49): the paper map as entered, Study, framed at least this
   many screen px per true km (east-west, at the Pratzeberg). Before 3B: 17.1 at 1600 x 900 and 5.5 at 1280 x 720. New.
   Stage 3C (section H): raised from 25 and 19 to 28 and 21 (the 3C build: 28.5 and 21.6, with the one timeline). */
const PAPER_MIN_PXKM={"paper-north-up":28,"paper-laptop":21};
/* Stage 3C (section H): the one timeline's height, at every viewport (before 3C: 170 px at 1600 x 900, 139 at 1366 x 768 and
   1280 x 720). New */
const TIMELINE_MAX=92;
/* Stage 7B (owner decision 122): narrow-390, the first screen at 390 x 844, is a new case whose timeline wraps (172 px on the 6D build); its
   height is recorded in the report, not held to TIMELINE_MAX, until the project takes up a phone layout. Every other view is held as before */
const TIMELINE_RECORDED=[];   /* narrow-390 until decision 233 (a) retired it; the phone cases are held to their own ceilings (PHONE.timeline) */
/* Stage 3D (section H): in the phase-8 Overview views no arrow head more than a quarter hidden by a panel or the screen's edge
   (4 of 5 Allied arrows in Part A; 2 of 5 still wholly under the 90 px timeline before the Overview was fitted); in every
   landscape view on a build with the view offset, the orbit target at the free rectangle's centre within 1 px. New */
const HEADS_SHOWN=["ph8-overview-study","ph8-overview-watch"], FOCUS_PX=1;
module.exports.HEADS_SHOWN=HEADS_SHOWN; module.exports.FOCUS_PX=FOCUS_PX;
module.exports.TIMELINE_MAX=TIMELINE_MAX; module.exports.TIMELINE_RECORDED=TIMELINE_RECORDED;
/* roadmap step 6 item 3 Part B (docs/STEP6_SPEC.md section 4.5; decision 228 (a)): the phone cases' own limits, each measured once on the build
   that adds the phone layout and set on the owner's word (the values below are that build's measures, set on the owner's word, decision 232 (a);
   none moves an existing limit). Decided as measured: decision 232 (a), 22 October 2026. timeline: the timeline's ceiling per case (the phone's, in place of TIMELINE_MAX's 92 px, which holds from
   1024 px); framing: the floor of the map layer's items placed wholly inside the free rectangle; cutAllow: the text a case may show cut, each
   with its reason (every other cut text fails); reachAllow: a feature more than one press away, with the presses it takes and the reason (every
   other feature is on the screen or one named control away). The four zero-limits (no press target under 24 px but the event markers, decision
   167; no cut text but cutAllow's; no two panels overlapping; every feature one control away but reachAllow's) hold in every phone case; 44 px
   is recorded, not held */
const PHONE={timeline:{}, framing:{}, cutAllow:{}, reachAllow:{}};
/* measured on the build that adds the layout (docs/STEP6_SPEC.md section 9.3; the harness's report of its phone cases), set as measured (decision 232 (a)) */
["phone-390-first","phone-390-explore","phone-390-dossier","phone-390-layers","phone-360-explore","phone-430-explore",
  "phone-402x714-explore","phone-390-paper"].forEach(n=>{ PHONE.timeline[n]=121; });
PHONE.timeline["phone-390-watch"]=155;   /* Watch: the presentation switch in the control row (decision 60), a third row */
PHONE.timeline["phone-844x390-explore"]=91;   /* held landscape: the layout above 720 px, one control row (90.5 px) */
Object.assign(PHONE.framing,{"phone-402x714-explore":6,"phone-390-paper":11,"phone-390-first":17,"phone-390-explore":6,"phone-390-dossier":5,"phone-390-watch":9,"phone-390-layers":2,
  "phone-360-explore":4,"phone-430-explore":7,"phone-844x390-explore":10});
/* the final audits' Stage 4, WP-03 (owner decision 290 (a), 6 November 2026, under the owner's rule for geographic baselines): CI's check:visual on
   the WP-03 build (run 42190428768) put three phone limits past their values, WP-03's re-plotted and held formations changing what those views hold
   and what competes for the labels: phone-390-watch's framing 8 of its 8 items inside the free rectangle (floor 9 to 8); phone-844x390-explore's
   drops 4 (the names Stare Vinohrady, Austerlitz, Krzenowitz and Rausnitz; limit 3 to 4) and its framing 8 of 11 inside (floor 10 to 8). Every
   other phone limit unchanged; WP-04b (the relief) re-measures */
PHONE.framing["phone-390-watch"]=8; PHONE.framing["phone-844x390-explore"]=8; DROP_LIMIT["phone-844x390-explore"]=4;
/* the final audits' Stage 4, WP-04b (owner decision 294 (a), 7 November 2026, under the owner's rule for geographic baselines): CI's check:visual on
   the WP-04b build (run 42319408950, bbda94be) put one limit past its value: phone-390-first's framing 16 of its 18 items inside the free rectangle
   (WP-03's build 17; floor 17 to 16). The cause, measured case by case here (the build of the relief's refit alone, 28b4a85, gives 16 of 18): the
   refitted ground sets the fitted first view 1.7 units back, the layer resolves its labels otherwise (Liechtenstein's name placed, Austerlitz's
   dropped, three more leaders) and the Kobelnitz name takes its lower-left place, x 10 against the free rectangle's 16; "IV Column -> Kobelnitz",
   outside on WP-03 too, unchanged. Every other limit of the 39 cases held; none other moved */
PHONE.framing["phone-390-first"]=16;
/* the final audits' Stage 6, WP-09 (decision 276 (a), the first card's sentence, and the owner's word of 10 November 2026, "Re-baseline"): the card
   says it is a reconstruction graded A to C, with its "Show the key", inline in the key's paragraph, about two lines taller; on CI (run 42778177074 on
   65f1db8, build 19d7105f) the first screens' unobstructed map and phone-390-first's framing fell below their limits, every other measure passing.
   Set at CI's measures, rounded down to 0.1 point as before: first-run 0.6076 / 0.4788, first-run-laptop 0.5214 / 0.4788, phone-390-first 0.5356, its
   framing 13 of 15 items */
UNOBSTRUCTED["first-run"]=[0.607,0.478];   /* was [0.625,0.506] */
UNOBSTRUCTED["first-run-laptop"]=[0.521,0.478];   /* was [0.546,0.506] */
UNOBSTRUCTED["phone-390-first"]=[0.535,null];   /* was [0.591,null] */
PHONE.framing["phone-390-first"]=13;   /* was 16 */
/* 30 December 2026, the owner's word ("Yes lower the limit", asked with the number named; CHANGELOG.md, #139): 13 to 12. The battle's evening puts Bagration behind Austerlitz
   at the end of the day, and the first view is fitted to the ground the day's formations cover (actionExtent), so it reaches 13 units further east, its eye 5% further off. One more name is
   drawn there, "Austerlitz"; it and "Litava river" end 9 px past the free rectangle's right side, whole on the screen, beside "IV Column -> Kobelnitz", 5 px past its
   left side before and since. GitHub's count on f929b21 (run 52673659358, Chromium 141), and this machine's on b5dd635: 12 of 15 items inside, 13 of 14 on main */
PHONE.framing["phone-390-first"]=12;
/* UI/UX roadmap step 4 (docs/UX_ART_AUDIT.md UA-03; the owner's decision of 17 November 2026 on decision 113, W1t as recommended): from 1080 px
   the welcome stands in the rail's column, over its Now tab, the tools and the view switch standing down while it is open; on a phone the same rows in
   a sheet no taller than before. Raised to what the step-4 build measures, rounded down to 0.1 point (the 3B and 3C method; this machine's pinned
   browser measured the base build exactly as CI did, 0.6076 / 0.4788, 0.5214 / 0.4788 and 0.5356): first-run 0.7294 / 0.6678, first-run-laptop
   0.6875 / 0.6678, phone-390-first 0.5403. The audit's 0.70 is met at 1600 x 900 and not at 1366 x 768 (0.6875): accepted as measured, with these three baselines, by the
   owner's answer of 17 November 2026 ("Your recommendations for all", docs/ux-step4-evidence/README.md section 10) */
UNOBSTRUCTED["first-run"]=[0.729,0.667];   /* was [0.607,0.478] */
UNOBSTRUCTED["first-run-laptop"]=[0.687,0.667];   /* was [0.521,0.478] */
UNOBSTRUCTED["phone-390-first"]=[0.540,null];   /* was [0.535,null] */
/* the caption's parts give way in order where its row is narrow (decision 159): the phase's title first, then the act, then the events' names;
   each is whole elsewhere on the screen or one press away (the act as a heading of the phase list, the phase as the dispatch sheet's title, the
   event in the sheet and in its dossier). Held landscape, the track's act and phase names are cut where their band is narrower than the name
   (decision 53's proportional axis), as on any window under about 1,280 px; the current phase whole on its plate (decision 53) */
const CAP_GIVES=[{el:"span.evt",why:"ellipsis",reason:"the caption's event name gives way (decision 159); whole in the dispatch sheet and its dossier"},
  {el:"span.act",why:"ellipsis",reason:"the caption's act gives way after the phase (decision 159); whole as a heading of the phase list"}];
/* held landscape the phase's title is drawn cut before it gives way whole; upright it gives way whole (decision 159's fitCaption), as measured */
const CAP_PH={el:"span.cap-ph",why:"ellipsis",reason:"the caption's phase title gives way first (decision 159); the current phase whole on its plate on the track"};
const TRACK_CUT=[{el:"button.act-btn",why:"ellipsis",reason:"an act band's name on the proportional track, narrower than its name (decision 53)"},
  {el:"span.step-l",why:"ellipsis",reason:"a phase's name on the proportional track, narrower than its name; the current one whole (decision 53)"}];
["phone-390-first","phone-390-explore","phone-390-dossier","phone-390-watch","phone-390-layers","phone-360-explore","phone-430-explore",
  "phone-402x714-explore","phone-390-paper"].forEach(n=>{ PHONE.cutAllow[n]=CAP_GIVES; });
PHONE.cutAllow["phone-844x390-explore"]=CAP_GIVES.concat([CAP_PH],TRACK_CUT);
/* more than one press: "Accuracy and sources" is in the rail (the Menu, then the Panels: two) and "Whose eyes?" in its Command tab (three) below
   720 px; held landscape "Whose eyes?" two (the Panels, the tab); the phases, where an open dossier or the Layers panel stands in place of the
   dispatch sheet (its close, then the grip) or the first card stands over it (Explore, then the grip); in Watch below 720 px what stands behind
   the Menu (Study, then the Menu) and the rail's (Study, the Menu, the Panels, and the Command tab for "Whose eyes?") */
const TWO={sources:{depth:2,reason:"in the rail: the Menu, then the Panels"},eyes:{depth:3,reason:"the Command tab, in the rail: the Menu, the Panels, the tab (decision 225 keeps it there)"}};
["phone-390-first","phone-390-explore","phone-390-dossier","phone-390-layers","phone-360-explore","phone-430-explore",
  "phone-402x714-explore","phone-390-paper"].forEach(n=>{ PHONE.reachAllow[n]=Object.assign({},TWO); });
["phone-390-first","phone-390-dossier","phone-390-layers"].forEach(n=>{ PHONE.reachAllow[n].phases={depth:2,reason:"the dispatch sheet stood down (the first card, a dossier, the Layers panel): its close, then the grip"}; });
PHONE.reachAllow["phone-390-watch"]={layers:{depth:2,reason:"Watch shows no tools: Study, then the Menu"},paperMap:{depth:2,reason:"Study, then the Menu"},
  panels:{depth:2,reason:"Study, then the Menu"},vantages:{depth:2,reason:"Study, then the Menu"},tour:{depth:2,reason:"Study, then the Menu"},
  phases:{depth:2,reason:"Study, then the dispatch sheet's grip"},sources:{depth:3,reason:"Study, the Menu, the Panels"},eyes:{depth:4,reason:"Study, the Menu, the Panels, the Command tab"}};
PHONE.reachAllow["phone-844x390-explore"]={eyes:{depth:2,reason:"the Command tab, in the rail: the Panels, then the tab (as on any window under 1,080 px)"}};
/* the final audits' Stage 6, WP-09 (CL-UX-01; decision 306, 9 November 2026: as measured on the reflow PR's build, as decisions 232 (a) and 237 (a) set
   the phone cases'): a desktop's browser at 400% (harness.js PHONE_DEVICES.zoom), the phone layout by its pointer:fine query. Measured on the build
   with the short window's timeline at the phone's 36 px track (a first run, with the track at 30 px, cut the hour numerals and left the clock's rail
   6 px off the screen: fixed, not allowed): unobstructed 0.4531 and 0.3860 (rounded down to 0.1 point), drops 4 and 6, the timeline 141 px in both,
   framing 1 of 3 and 0 of 3 items in the free rectangle (16 x 16 to 240 x 104 and to 320 x 72: the map keeps 88 and 56 px under the timeline's 141);
   no press target under 24 px, no text cut, nothing off the screen, no panels overlapping; the phases one press away by "Phase text" (decision 305 (a)),
   the sources and "Whose eyes?" as on a phone (TWO) */
UNOBSTRUCTED["zoom-320x256-explore"]=[0.453,null]; UNOBSTRUCTED["zoom-400x225-explore"]=[0.386,null];
DROP_LIMIT["zoom-320x256-explore"]=4; DROP_LIMIT["zoom-400x225-explore"]=6;
PHONE.timeline["zoom-320x256-explore"]=141; PHONE.timeline["zoom-400x225-explore"]=141;
PHONE.framing["zoom-320x256-explore"]=1; PHONE.framing["zoom-400x225-explore"]=0;
/* the history audit's open questions (a data task; the owner's word of 26 December 2026, "Yes", the two numbers named), at the counts of CI's check:visual on
   5ee15b4 (run 51942984438; the same on 46f292b, and here on both builds: main 5 of 5 and 6 of 6): at 09:30 Kamensky's brigade is still climbing (it
   turns at 09:15 and is on the crest at 09:45, question 5), so it stands lower on the screen: with the dossier open its name is under the sheet, 4 of
   the layer's 4 items inside the free rectangle; at 402 x 714 it is drawn across the rectangle's foot, 5 of 6 inside */
PHONE.framing["phone-390-dossier"]=4;   /* was 5 */
PHONE.framing["phone-402x714-explore"]=5;   /* was 6 */
PHONE.cutAllow["zoom-320x256-explore"]=[]; PHONE.cutAllow["zoom-400x225-explore"]=[];
PHONE.reachAllow["zoom-320x256-explore"]=Object.assign({},TWO); PHONE.reachAllow["zoom-400x225-explore"]=Object.assign({},TWO);
/* The December 2026 roadmap's PR 5, part 1 (MA-19, UA-07): the two small windows in Study at 09:00 (cases.js small-800x450, small-1024x600), new cases, their limits as
   the build that adds them measures them on GitHub's browser, Chromium 141 (rounded down to 0.1 point; the drops as measured), accepted by the owner on 25 December 2026: unobstructed
   0.6814 and 0.7600, and 0.6291 once each page is resized to 1280 x 720; drops 16 and 10; the map's share of the window 0.5319 and 0.6404 (measure.js mapShare; on the build before 0.180
   and 0.314; the owner's bar 0.45). Until GitHub's first run 15 drops and 0.630 twice, Chromium 159's, and 0.532, a rounding error.
   small-1024x600's drops 10 to 11 on the owner's word of 26 December 2026 ("You may. Go for it."; the history audit, part 2, question 1): with Sokolov's strengths drawn (Suchet
   7,000, Caffarelli 6,500, Lannes 13,800) the counters rank otherwise and the place name "Goldbach" finds no room there.
   small-800x450's drops 16 to 17 on the owner's word of the same day ("Change whatever it is you need to.", asked with this number named: 17 as GitHub's browser counts them): with
   the same strengths Walther's name finds no room there; no other limit moved.
   small-800x450's drops 17 to 18 on the owner's word of 2 January 2027 ("Yes", asked with both numbers named): 18 as GitHub's browser counts them on #149's page. Vandamme, moved there
   at phase 2, stands 0.5 km further on his march at 09:00 and his label takes the room: Kellermann's and Nansouty's names are hidden, Walther's is not. With his old march alone put back,
   one name fewer is hidden (Chromium 159). No other limit moved */
UNOBSTRUCTED["small-800x450"]=[0.681,0.629]; UNOBSTRUCTED["small-1024x600"]=[0.760,0.629];
DROP_LIMIT["small-800x450"]=18; DROP_LIMIT["small-1024x600"]=11;
const MAP_SHARE={"small-800x450":0.531, "small-1024x600":0.640}; module.exports.MAP_SHARE=MAP_SHARE;
module.exports.PHONE=PHONE;
/* Stage 4B (docs/STAGE4_SPEC.md section A.6): the Stage 0 darkness limit, and the views the harness renders through the day without
   the shadow toe: [case, clock or null (the case's own), factor or null (the case's own)]. New */
const SOLID_BLACK=0.0005, LIGHT_SWEEP=[];
["overview-field","pratzen-low"].forEach(n=>{ for(let t=480;t<=960;t+=60) LIGHT_SWEEP.push([n,t,4]); });
["overview-field","close-sokolnitz","ph8-overview-study"].forEach(n=>{ LIGHT_SWEEP.push([n,null,1]); LIGHT_SWEEP.push([n,null,"model"]); });
const SMOKE_SHARE=0.25; module.exports.SMOKE_SHARE=SMOKE_SHARE;   /* Stage 4E: the smoke's share of the free rectangle, at most */
/* Stage 5B (docs/STAGE5_SPEC.md section A.5): the position-confidence marks' share of the free rectangle as rendered (measure.js
   confShare), at most: on the landscape and on the paper map. Set from the 5B build's harness views (the largest on the landscape
   19.2%, pratzen-low-1x; on the paper map 15.1%, paper-close: docs/stage5-evidence/5b-after.json), rounded up; never raised.
   Stage 8, implementation PR 8B (decision 239; docs/STAGE8_SPEC.md section 14.5): the harness now measures the ground cues as each case shows
   them, on the landscape the outlines (and a reported formation's C zone and the eye level's own side, decision 91, where drawn). The
   landscape's limit lowered from 0.20 to the largest measured on the 8B build, rounded up as 5B rounded: eye-zuran's own side, 6.42% on CI
   (Chromium 141) and here (Chromium 153) alike; every case without an eye level at most 1.89% (narrow-1024; 1.94% here). Put to the owner as
   question 254. The paper map's limit unchanged.
   Decision 254 (a) (the owner, with implementation PR 8C): the landscape's limit stays 7%. The measure's meaning changed with 8B: on the
   landscape it is the ground cues as each case shows them (the outlines, a reported formation's C zone and the eye level's own side), no
   longer the filled confidence marks; a return of the filled washes fails it. The paper map's limit (16%) unchanged */
const CONF_SHARE={land:0.07, paper:0.16}; module.exports.CONF_SHARE=CONF_SHARE;
/* Stage 8, implementation PR 8C (decision 240 (a); docs/STAGE8_SPEC.md sections 3.5 and 15): the motion block (harness.js, live.motion; the
   16 motions of tools/stage8/label-motion.js through the app's own input and frame, tools/visual/motion.js). Over the 16: jumps at most JUMPS,
   pops at most POPS, flickers at most FLICKER (the owner's starting targets as decided in section 3.5; the owner's word for 8C: "the specified
   starting targets, not permission to change limits automatically"), level-of-detail switches not more than LOD_8B, the build before 8C's in
   the same motions with the same driver (implementation PR 8B's build, measured on it); in every run, the 16, the four by real input and the
   two with a selection, the three under a headquarters' reading and the finger's pan on the phone layout (on check:selftest's page two of the
   four by real input, the right-button drag and the paper map's wheel; check:visual all four): no overlap among the drawn items, no
   never-dropped item hidden in view, no remnant out of rule (under the live items, no pointer, not drawn), nothing drawn or fading that the
   reading does not know, frames read as moving, the view idle at rest after the motion (Play aside); each of the four by real input within
   REAL_TOL of its twin driven in the page (abs, or rel of the twin's count, whichever is larger): the motion read from the browser's own
   events too.
   Decision 257 (b) (the owner, 26 October 2026; applied before implementation PR 8D, docs/STAGE8_SPEC.md section 16.1): the totals' ceilings
   are the deterministic benchmark's own counts, 245 jumps, 985 pops, 130 level-of-detail switches and 10 flickers over the 16 (were 300,
   1,300, 200 and 8B's 130), confirmed repeatable on the pinned browser (Chromium 141, Playwright's headless shell 1194: the same counts motion
   by motion in every run of the block, here and on CI since 8C's driver fix, and on the prerequisite's build); they are ceilings of this
   benchmark, not a guarantee of what a device shows. A total under them is no improvement when it is bought by hiding formations: since the
   same decision every driven run is also held to its formations' visibility as the prerequisite's build measures it (VIS: per run, the
   formation-frames in view, the denominator, which must be exactly the baseline's, a change in it being a different motion or a formation
   made absent; the drawn, at least the baseline's; the longest a formation stays hidden by the layout, at most the baseline's, in ms at the
   driver's 30 frames a second). A run by real input is held to its twin's visibility within one frame of it (VIS_REAL_FRAMES: its denominator
   and its drawn within one frame's formations in view, its longest within one frame's time). The baselines move only with a recorded owner
   decision, as the totals do.
   Decision 267 (a) (the owner, 1 November 2026; docs/STAGE8_SPEC.md section 23): the jumps' and pops' ceilings re-baselined at the follow-up 8K's
   build's own counts, JUMPS 245 to 248 and POPS 985 to 998 (+3, +13; 1.2% and 1.3%). The cause is geographic: decision 260 (a)'s corrected places
   (Suchet's dawn place south of the road level with the Santon, Bagration's by the post house) move 61 items' counts in 13 of the 16 runs, no item
   at a tipping point (tools/stage8/items-8l.js; with both divisions' places of 8J on 8K's build the totals are 237 and 985); the 16 are driven and
   deterministic, the same counts in every run here and on CI. The bounded repairs 8L measured on the exact benchmark (tools/stage8/variants-8l.js,
   section 22.3: "kept first while moving", "a protected item drawn keeps its place", both) were not adopted: none meets the earlier ceilings with
   every run's visibility at its baseline. This accepts the current benchmark's results; it does not show that every label-visibility issue is
   resolved (Play's longest hidden formation, 4,033 ms, stays on the final audit checklist). FLICKER, LOD, REAL_TOL, VIS_REAL_FRAMES, every VIS
   baseline, the twins' rules and the protected-item rules are unchanged */
/* the final audits' Stage 2 (WP-01 and WP-02, a data task; the owner's word of 5 November 2026: "go with your recommendations for all relating
   to motion numbers"): the ceilings and the visibility baselines re-baselined at the Stage 2 build's own counts (e7d6924f..., tools/stage8/motion-8h.js
   --selftest on a page of its own, Chromium 141), as decision 267 (a) did for 8K. JUMPS 248 to 251 and POPS 998 to 1,034 (+3, +36). Measured in two
   steps: the first Stage 2 commit's build (69691981, the events relabelled and their map labels lengthened, no strength changed) gives 250 and
   1,002 with every run's visibility at its baseline but hybrid-play (2,024 of 3,388) and paper-play (1,554 of 1,694); the drawn strengths that
   follow the sources read (fourteen formations, among them the IV Column 13,900 to 16,115, the III Corps detachment 4,300 to 5,300 and the French
   Guard cavalry 2,500 to 1,000) re-rank the counters and give the rest. Over the 16 the formation-frames drawn are 32,188 of 45,888 (70.14%), were
   32,431 (70.67%). Each changed baseline, was and is: "hybrid-pan" [1427,2053,2467] to [1386,2053,2467], "hybrid-zoom" [1342,2248,2133] to
   [1299,2248,2133], "hybrid-orbit" [1537,2548,1900] to [1520,2548,1833], "hybrid-glide" [1152,1795,2533] to [1161,1795,1700], "hybrid-play"
   [2033,3388,4033] to [2119,3388,4033], "paper-zoom" [795,1232,667] to [804,1232,667], "paper-play" [1581,1694,667] to [1545,1694,667],
   "land-pan" [1868,2055,1133] to [1792,2055,1133], "land-zoom" [1641,2258,667] to [1741,2258,667], "land-orbit" [1981,2366,667] to
   [1789,2366,1167], "land-play" [2667,3146,667] to [2672,3146,667], "hybrid-orbit+sel" [1495,2548,3033] to [1496,2548,2033], "hybrid-pan+fr"
   [1370,1970,2467] to [1329,1970,2467], "hybrid-pan+al" [938,1276,2467] to [934,1276,1467], the twins "hybrid-orbit+point" [1537,2548,1900] to
   [1520,2548,1833] and "paper-zoom+point" [726,1232,667] to [723,1232,667], and the two twins that hover nothing and so equal their 16's runs, "hybrid-pan+point" [1427,2053,2467] to [1386,2053,2467] and "hybrid-zoom+point" [1342,2248,2133] to [1299,2248,2133] (run only in check:visual's full block, found by its run on c099534). FLICKER, LOD, REAL_TOL, VIS_REAL_FRAMES and every other baseline
   unchanged. The landscape's orbit loses the most (192 formation-frames, its longest hidden 667 to 1,167 ms): an issue for WP-07, the map layer
   in motion, not settled by this re-baseline */
/* the final audits' Stage 2 (the owner, 5 November 2026: "Go with your recommendation", to investigate for about two hours and otherwise widen the
   rule by one frame): VIS_REAL_FRAMES 1 to 2. On the Stage 2 build the paper map's zoom by real input drew 708 formation-frames on the self-test's
   page against its twin's 723, the rule's one frame 14 (1,232 in view over 88 frames, rounded up). tools/stage8/twin-8l.js found the real runs
   drawing 708, 723 or 736 on one page and in one configuration, run to run: the browser delivers real input a frame early or late against the
   driver's clock, and one frame's shift moves the formations drawn by that frame's own count (13 to 15), which can exceed the per-frame mean.
   Fixing the pointer's start and waiting for its move and for each notch did not make it deterministic. Two frames hold the real input to its
   twin within the jitter measured; REAL_TOL, every twin's baseline and the twins' rule otherwise unchanged */
/* the final audits' Stage 4, WP-03 (owner decision 287 (a), 6 November 2026, under the owner's rule for geographic baselines): the 16's pops and
   the visibility baselines re-baselined at the WP-03 build's own counts (check:selftest's block, Chromium 141). The cause is geographic: WP-03's
   re-plotted and held formations (Friant, Langeron and Legrand at Sokolnitz, Bourcier before Telnitz, Miloradovich off the Litava; the declared
   holds of decisions 285 (a) and 286 (a), which keep the Guard, Liechtenstein, Miloradovich and Kamensky at their attack places longer) change
   which formations are in view and compete for the labels. POPS 1,034 to 1,035 (+1); jumps 229, level-of-detail switches 128 and flickers 9, within
   JUMPS 251, LOD 130 and FLICKER 10, unchanged. Each changed baseline, was and is: "hybrid-pan" [1386,2053,2467] to [1359,2036,2467], "hybrid-zoom" [1299,2248,2133] to [1242,2203,2133], "hybrid-orbit" [1520,2548,1833] to [1564,2548,1833], "hybrid-glide" [1161,1795,1700] to [1153,1786,1700], "hybrid-play" [2119,3388,4033] to [2073,3388,4033], "paper-zoom" [804,1232,667] to [852,1232,667], "paper-glide" [554,822,633] to [551,822,667], "paper-play" [1545,1694,667] to [1564,1694,667], "land-pan" [1792,2055,1133] to [1783,2038,667], "land-zoom" [1741,2258,667] to [1649,2207,667], "land-orbit" [1789,2366,1167] to [1749,2366,1167], "land-play" [2672,3146,667] to [2615,3146,667], "low-pan" [820,885,533] to [806,861,533], "low-orbit" [681,876,633] to [665,859,633], "low-zoom" [505,633,633] to [457,590,667], "hybrid-orbit+sel" [1496,2548,2033] to [1593,2548,2033], "paper-zoom+sel" [835,1232,667] to [821,1232,667], "hybrid-pan+fr" [1329,1970,2467] to [1318,1959,2467], "hybrid-pan+al" [934,1276,1467] to [948,1270,1467], "phone-pan+touch" [275,698,1467] to [257,696,1367], "hybrid-pan+point" [1386,2053,2467] to [1359,2036,2467], "hybrid-orbit+point" [1520,2548,1833] to [1564,2548,1833], "hybrid-zoom+point" [1299,2248,2133] to [1242,2203,2133], "paper-zoom+point" [723,1232,667] to [852,1232,667]; the two twins that hover nothing equal their 16's runs.
   WP-04b (the relief) re-measures on its own geography */
/* the final audits' Stage 4, WP-04b (owner decision 291 (a), 6 November 2026, under the owner's rule for geographic baselines): the 16's pops and
   the visibility baselines of the runs below them re-baselined at the WP-04b build's own counts (check:selftest's block, Chromium 141, the build
   with the artillery seated against its limbers). The cause is geographic: the relief's refit (decision 273 (a)), which raises the southern
   Pratzen plateau by up to 57 m; every count is the same on the refit's own build, before the marsh, the castle's ground, Krug and the streams'
   legend row, as on the final one, so none of those moves them (that the raised plateau changes which names and counters compete for the
   labels in the orbit and low views is an inference). POPS 1,035 to 1,049 (+14); jumps 229 to 240, level-of-detail switches 128 to 128 and
   flickers 9 to 7, within JUMPS 251, LOD 130 and FLICKER 10, unchanged; the real-input rule unchanged. Each changed baseline, was and is:
   "hybrid-orbit" [1564,2548,1833] to [1520,2548,1833], "hybrid-orbit+point" [1564,2548,1833] to [1520,2548,1833], "hybrid-orbit+sel"
   [1593,2548,2033] to [1524,2548,2100], "land-play" [2615,3146,667] to [2603,3146,667], "low-orbit" [665,859,633] to [649,859,667], "low-zoom"
   [457,590,667] to [441,590,667]; no run's formation-frames in view changed; every other baseline kept (the runs above it not moved) */
/* the final audits' Stage 5, WP-08's lettering (owner decision 303 (a), 8 November 2026): FLICKER 10 to 12. Measured on this pass's build against WP-07's
   (check:visual's block, Chromium 141): with an arrow's label that only names its formation withheld while the formation is in view (CL-MAP-09), the
   formation names get the room sooner and the layer's rotation in the Landscape (CL-MAP-17, accepted) blinks three of them once more (the Russian Guard
   cavalry in "land-zoom", Rivaud and Liechtenstein in "land-play"): flickers 9 to 12, jumps 249 to 227, pops 1,043 to 959, every run's visibility at
   or above its baseline (formation-frames drawn 33,008 against the baselines' 32,534). Every other ceiling unchanged */
/* January 2027, the real ground (docs/ground-2027-01/README.md): JUMPS 256 to 270 and FLICKER 12 to 15, on the owner's word of 2 January 2027 ("yes to all six"). The cameras ride the real hills, so the counters
   and names pass over each other otherwise: about 5% more jumps, a small step backwards, said so when asked. GitHub's counts (Chromium 141): 270 on bd77498, 269 on a6c7705 and
   c6d942f, 15 flickers in all three. POPS 1,049 and LOD 183 hold (948 and 179) */
const MOTION={JUMPS:270, POPS:1049, FLICKER:15, LOD:183, REAL_TOL:{abs:6, rel:0.25}, VIS_REAL_FRAMES:2, FRAME_MS:1000/30,
  /* VIS[run key] = [drawn, in view, longest hidden ms]: the prerequisite's build (the 8C build with the protected items' fade fixed, section
     16.1), Chromium 141, check:selftest's block; a key is the motion's id, "+sel" with Saint-Hilaire's division selected, "+fr"/"+al" under a
     headquarters' reading, "+touch" for the finger's pan at 390 px (tools/visual/motion.js runKey) */
  /* since the follow-up 8J (decision 259 (a), a geographic data task; the owner's brief of 30 October 2026: geographic baselines updated only where
     the authorized data change justifies it, with the reason recorded; docs/STAGE8_SPEC.md section 21.7): the runs whose views 8J's data changes,
     the III Column's places (prz@2, @4, @7), the ground under the formations by the corrected Goldbach's bed (localHeight's carve) and Napoleon's
     readings in the morning (15 of 2,636, tools/stage8/know-8j.js), re-measured on 8J's build (check:selftest's block, Chromium 141, repeated by
     tools/stage8/motion-8h.js on a page of its own): "hybrid-pan" [1378,2049,2467] to [1376,2053,2467], "hybrid-zoom" [1375,2254,1533] to
     [1371,2242,1533], "hybrid-orbit" [1489,2548,2200] to [1487,2548,2200], "hybrid-glide" [1218,1805,2533] to [1227,1804,2533], "hybrid-play"
     [2115,3388,3100] to [2153,3388,3100], "land-pan" [1869,2051,1133] to [1879,2055,1133], "land-zoom" [1730,2261,667] to [1714,2252,667],
     "land-orbit" [1955,2366,667] to [1965,2366,667], "land-play" [2613,3146,667] to [2630,3146,667], "low-orbit" [691,887,633] to [681,876,633],
     "hybrid-orbit+sel" [1494,2548,2000] to [1454,2548,2000], "hybrid-pan+fr" [1308,1935,2467] to [1319,1970,2467], "hybrid-pan+al" [979,1346,2467]
     to [955,1350,2467]; the map layer's code unchanged since 8I, whose run gave the earlier values exactly; the paper map's runs, on flat ground,
     unchanged; the 16's totals within their ceilings (238, 985, 130, 9) */
  /* since the follow-up 8K (decision 260 (a), a geographic data task; the same rule as 8J's; docs/STAGE8_SPEC.md section 21.8): the runs whose
     views 8K's data changes, Suchet's and Bagration's re-plotted places (with the road and the post house's labels and the Allied readings of
     Suchet in the morning, 11 of 2,636), re-measured on 8K's build (check:selftest's block, repeated by tools/stage8/motion-8h.js on a page of its
     own): "hybrid-pan" [1376,2053,2467] to [1427,2053,2467], "hybrid-zoom" [1371,2242,1533] to [1342,2248,2133], "hybrid-orbit" [1487,2548,2200] to
     [1537,2548,1900], "hybrid-glide" [1227,1804,2533] to [1152,1795,2533], "hybrid-play" [2153,3388,3100] to [2033,3388,4033], "paper-pan"
     [1240,1274,667] to [1274,1274,0], "paper-zoom" [850,1229,667] to [795,1232,667], "paper-glide" [566,821,633] to [554,822,633], "paper-play"
     [1570,1694,667] to [1581,1694,667], "land-pan" [1879,2055,1133] to [1868,2055,1133], "land-zoom" [1714,2252,667] to [1641,2258,667],
     "land-orbit" [1965,2366,667] to [1981,2366,667], "land-play" [2630,3146,667] to [2667,3146,667], "hybrid-orbit+sel" [1454,2548,2000] to
     [1495,2548,3033], "paper-zoom+sel" [823,1229,667] to [835,1232,667], "hybrid-pan+fr" [1319,1970,2467] to [1370,1970,2467], "hybrid-pan+al"
     [955,1350,2467] to [938,1276,2467], "paper-play+al" [1180,1331,667] to [1171,1331,667], "phone-pan+touch" [296,732,1367] to [275,698,1467]; the
     map layer's code unchanged. Not moved: the 16's ceilings, which 8K's build exceeds (jumps 248 against 245, pops 998 against 985), and the real
     input's tolerance, which its paper-map zoom exceeds against its twin (jumps 26 against 10, drawn 732 against 795): the block run with each
     division's places of 8J (docs/stage8-evidence/8k/motion/) puts the pops' excess and the real input's divergence with Suchet's re-plotted places
     (with Bagration's of 8J: pops 999, the zoom by real input 23 jumps against 4), the jumps' with both divisions' together (with Suchet's of 8J
     244, with Bagration's 235) and the longest hidden in Play with Bagration's (4,033 ms; with his places of 8J 3,100); put to the owner, question
     267 */
  /* since the integration pass (question 267, owner's choice: the bounded presentation repair; docs/STAGE8_SPEC.md section 22): the twins with the
     pointer, new runs (motion.js blockRuns: the driven motion with the real pointer's buttonless arrival at its start and its departure), each
     measured on 8K's build, the build this pass delivers (f10fe585...): three hover nothing and equal their 16's runs in every count and visibility
     (held by the judge above), "paper-zoom+point" hovers the Russian Imperial Guard's counter, which the layer protects (decision 39), and equals
     its run by real input frame for frame where that run follows it on the self-test's page (28 jumps, 126 pops, 726 of 1,232 formation-frames
     drawn). No existing baseline moved, and the 16's ceilings not moved */
  /* the final audits' Stage 5, WP-07 (the owner's decisions of 8 November 2026, measured on this pass's build before and after, check:visual's block
     with its twins, Chromium 141; docs/final-stage5-evidence/wp07): decision 300, the corps/division band: after the Field vantage's pan the view keeps
     its division counters (CL-MAP-12; the pan's level-of-detail switches 23 to 0), so more formations stay in view: "hybrid-pan" [1359,2036,2467] to
     [1436,2189,3033], its twin "hybrid-pan+point" the same, "hybrid-pan+fr" [1318,1959,2467] to [1387,2112,3033], "hybrid-pan+al" [948,1270,1467] to
     [1010,1321,1467]; decision 299 (D), the event-named rise during Play: on the paper map while it plays their counters take room from others,
     "paper-play" [1564,1694,667] to [1533,1694,667]. Each as approved, measured again on the implementation; every other baseline and the 16's
     ceilings unchanged (the 16: 249 jumps, 1,043 pops, 9 flickers, 105 switches) */
  /* UI/UX roadmap step 3 (UA-02; the owner's decision of 15 November 2026, which revisits decision 78 for Play: Follow at 52 degrees, fitted to the
     action; docs/ux-step3-evidence/): one baseline moved, on the owner's word of 16 November 2026 (put with the draft, accepted as recommended). "land-play" (90 frames of Play under Follow from 09:00 in
     the Landscape's Field view, 1600 x 900) [2603,3146,667] to [2918,3236,667], the step 3 build's own counts (fd7b8b72...), the same in check:selftest's
     set and check:visual's (tools/stage8/motion-8h.js on a page of its own, Chromium 141): Follow now tilts toward 52 degrees and comes nearer, so 90
     more formation-frames stand in view and 315 more are drawn; its jumps 30 to 42, pops 60 to 62, switches 2 to 5, flickers 3 to 0. "hybrid-play" and
     the long Play runs (MOTION.LONG) under Follow keep their baselines and bars (hybrid-play in view 3,388 on both builds, drawn 2,079 to 2,235;
     hybrid-long 76.2% to 75.2%, hybrid-3600 75.9% to 82.0%). Every other baseline and the 16's ceilings unchanged (the 16: jumps 234 to 246, pops 948 to
     961, switches 105 to 108, flickers 10 to 9; ceilings 251, 1,049, 130, 12) */
  /* the fourth data task of 24 December 2026 (PR #121; CHANGELOG.md): two baselines moved, on the owner's word of that day (asked as "May I update
     the recorded counts for these two label tests to match Kutuzov's corrected position?"). The Allied headquarters goes to the crest and down to
     Hostieradek, as its readings have it, no longer back to Krzenowitz, so at 09:50 it stands elsewhere, the only formation that does, and the two
     motions of the low Pratzen view hold another number of formation-frames: "low-orbit" [649,859,667] to [700,888,667], "low-zoom" [441,590,667] to
     [438,578,667] (the share drawn 75.6% to 78.8% and 74.7% to 75.8%). GitHub's counts on a53d489 (Chromium 141), the same in its three runs of the
     self-test. Every other baseline and the 16's ceilings unchanged */
  /* the December 2026 roadmap's PR 4, the paper map framed on the battle (the owner's decision D4; docs/pr4-paper-frame/README.md section 4): five
     lines and two ceilings moved, on the owner's word of 24 December 2026 ("I agree", asked with every number named). The paper map starts 1.77 times
     closer at 1600 x 900, so its runs show something else: the zoom crosses from corps to divisions and back (level-of-detail switches 0 to 75), and the
     pan carries the formations at the edge off the map. "paper-pan" [1274,1274,0] to [1108,1241,667]; "paper-zoom" and its twin "paper-zoom+point"
     [852,1232,667] to [815,1436,667]; "paper-zoom+sel" [821,1232,667] to [809,1436,667]; "paper-glide" [551,822,667] to [645,820,667], a floor raised.
     Over the 16: jumps 238 to 256, JUMPS 251 to 256; switches 108 to 183, LOD 130 to 183. GitHub's counts on 9fa9c99 and fba6ddf (Chromium 141), the
     same in three runs of the self-test but for the glide's drawn, 645, 645 and 646. "paper-play" and "paper-play+al" hold (drawn 1,624 and 1,208);
     POPS 1,049 and FLICKER 12 hold (954 and 9); every other baseline unchanged */
  /* the history audit, part 2 (question 1; CHANGELOG.md): three lines and two twins moved, on the owner's word of 26 December 2026 ("Change whatever
     it is you need to.", asked with each number named). With Sokolov's strengths drawn (Suchet 7,000, Caffarelli 6,500, Lannes 13,800) the counters
     rank otherwise: "hybrid-orbit" and "hybrid-orbit+point" [1520,2548,1833] to [1520,2548,2200] (a formation hidden 2.2 s; drawn 1,526); "land-play"
     [2918,3236,667] to [2904,3236,667]; "hybrid-zoom" and "hybrid-zoom+point" [1242,2203,2133] to [1241,2203,2133]. Over the 16 slightly more is
     drawn, 22,178 formation-frames against 22,136. GitHub's counts on eedc941 and ba25126 (Chromium 141), the same in three runs of the self-test;
     "hybrid-zoom+point", run by check:visual alone, hovers nothing and so equals its 16's run. JUMPS 256, POPS 1,049, FLICKER 12 and LOD 183 hold (256,
     952, 11 and 183); every other baseline unchanged */
  /* the December 2026 roadmap's PR 6, what a headquarters' reading hides (docs/pr6-whose-eyes/README.md section 6): one count moved, on the owner's word of
     26 December 2026. "paper-play+al" [1171,1331,667] to [1160,1331,667]: under the Allied reading the fading mark of "Napoleon releases Soult against the
     heights" is no longer drawn at 09:00, the counters no longer keep clear of it at the Zuran, and Liechtenstein's counter is hidden for moments while the
     clock plays. GitHub's count (Chromium 141), the same in three runs of the self-test on 22618e0 (main's 1,208). First recorded as 1,166 ("Go with your
     recommendations"), Chromium 159's count, by mistake; then 1,160 ("Go for it", asked with both numbers named). Every other baseline, ceiling and limit
     unchanged */
  /* the history audit's open questions (question 5; CHANGELOG.md): one line moved, on the owner's word of 26 December 2026 ("Yes.", asked with the number
     named). Kamensky's brigade reaches the crest at 09:45, not 09:30: in the low view at 09:50 its name is hidden while the view pans past the crest.
     "low-pan" [806,861,533] to [795,861,533]. GitHub's count on cc74135 (Chromium 141), the same in two runs of the self-test. JUMPS 256, POPS 1,049,
     FLICKER 12 and LOD 183 hold (253, 950, 11 and 183); every other baseline unchanged. Over the 16, 22,260 to 22,265 formation-frames drawn, 22,177 before */
  /* the last of the history audit (CHANGELOG.md): two lines and two others moved, on the owner's word of 28 December 2026 ("Yep change them", asked with each
     number named). d'Hautpoul and Bagration go further north at 12:45, and the paper map, framed on every formation's ground over the day (decision D4), is
     drawn about 2% smaller, so its runs hold other formation-frames: "paper-zoom" and "paper-zoom+point" [815,1436,667] to [815,1448,667] (drawn 823);
     "paper-zoom+sel" [809,1436,667] to [809,1448,667] (drawn 843); "paper-glide" [645,820,667] to [638,824,667]. GitHub's counts on e84e41d (Chromium 141),
     the same in two runs of the self-test. JUMPS 256, POPS 1,049, FLICKER 12 and LOD 183 hold (251, 940, 9 and 179); every other baseline unchanged */
  /* one line moved on 28 December 2026, on the owner's word ("Yes", asked with the number named; CHANGELOG.md): "paper-glide" [638,824,667] to
     [637,824,667]. The glide's drawn count differs by one between runs of one page: 638 in five of GitHub's six runs of this page and 637 in one, on
     95774f3 (Chromium 141); 645 and 646 before it, where the lower was the floor. The other 15 of the 16 are the same in all six but "hybrid-glide"
     (1,217 and 1,222, its floor 1,153). Every other baseline and ceiling unchanged */
  /* two lines and two others moved on 29 December 2026, on the owner's word ("Yes", asked with each number named; CHANGELOG.md, #137): only the formation-frames
     in view, which are exact, not a floor. The II Column leaves by the canals at Augezd, not over the dam; its old place at nightfall was the southern edge of the
     ground the paper map is framed on, so the map is drawn 2.4% larger and its runs hold fewer: "paper-zoom", "paper-zoom+point" and "paper-zoom+sel" 1,448 to
     1,439 (drawn 826, 826 and 846), "paper-glide" 824 to 822 (drawn 641 and 642). GitHub's counts on faadcce (Chromium 141), the same in two runs of the self-test.
     The floors hold as they were, and JUMPS 256, POPS 1,049, FLICKER 12 and LOD 183 (253, 955, 9 and 178); every other baseline unchanged */
  /* three lines and two others moved on 30 December 2026, on the owner's word ("Go for it", asked for GitHub's exact counts; CHANGELOG.md, #139): only the formation-frames in
     view, which are exact, not a floor. The battle's evening widens the ground the paper map is framed on, and its margin is tuned again (13 px; 22 before), so its runs hold
     others: "paper-pan" 1,241 to 1,243 (drawn 1,168), "paper-zoom", "paper-zoom+point" and "paper-zoom+sel" 1,439 to 1,451 (drawn 834, 845 and 845), "paper-glide" 822 to 820
     (drawn 646). GitHub's counts on b5dd635 (Chromium 141), the same in two runs of the self-test. The floors hold as they were, and JUMPS 256, POPS 1,049, FLICKER 12
     and LOD 183 (254, 942, 11 and 179); every other baseline unchanged */
  /* "The streams' true courses", step one (CHANGELOG.md, #149): six lines and three twins moved on 2 January 2027, on the owner's word ("Go with your recommendations for all 3", asked
     for the numbers GitHub would measure). The valley moves with the redrawn Goldbach, the cameras ride the ground, and five villages' names and houses stand elsewhere: other
     formation-frames come into view and compete for the labels. "hybrid-pan" and "hybrid-pan+point" drawn 1,436 to 1,419; "hybrid-zoom" and "hybrid-zoom+point" in view 2,203 to 2,206
     (drawn 1,329); "hybrid-orbit" and "hybrid-orbit+point" drawn 1,520 to 1,504; "land-zoom" in view 2,207 to 2,201 (drawn 1,723); "hybrid-orbit+sel" [1524,2548,2100] to
     [1464,2548,3033], a formation hidden 3.0 s; "hybrid-pan+fr" in view 2,112 to 2,144 (drawn 1,484). GitHub's counts (Chromium 141), the same in six runs on 373d2c02 and 12ffd4f1. Over
     the 16, 22,425 formation-frames drawn, 22,341 before. JUMPS 256, POPS 1,049, FLICKER 12 and LOD 183 hold (254, 920, 11 and 179); every other baseline unchanged */
  /* January 2027, the real ground (docs/ground-2027-01/README.md): thirteen lines and three twins moved, on the owner's word of 2 January 2027 ("yes to all six"). The cameras ride the real hills,
     the Zuran and the Pratzeberg see other ground, and so other formations stand in view and compete for the labels. Was and is: "hybrid-pan" and "hybrid-pan+point" in view 2,189 to
     2,193 (drawn 1,478); "hybrid-zoom" and "hybrid-zoom+point" 2,206 to 2,212 (1,338); "hybrid-orbit" and "hybrid-orbit+point" drawn 1,504 to 1,474, hidden 2,200 ms to 2,233;
     "hybrid-glide" in view 1,786 to 1,784 (1,207); "land-pan" 2,038 to 2,041 (1,865); "land-zoom" 2,201 to 2,198 (1,662); "low-pan" [795,861,533] to [793,866,600]; "low-orbit" in
     view 888 to 891 (744); "low-zoom" 578 to 581 (472); "hybrid-pan+fr" 2,144 to 2,056 (1,466); "hybrid-pan+al" [1010,1321,1467] to [951,1325,1533]; "paper-play+al" [1160,1331,667]
     to [1034,1125,667]; "phone-pan+touch" in view 696 to 697 (481). GitHub's counts on c6d942f (Chromium 141), the same in three runs; a floor that holds stays as it was */
  VIS:{"hybrid-pan":[1419,2193,3033], "hybrid-zoom":[1241,2212,2133], "hybrid-orbit":[1474,2548,2233], "hybrid-glide":[1153,1784,1700],
    "hybrid-play":[2073,3388,4033], "paper-pan":[1108,1243,667], "paper-zoom":[815,1451,667], "paper-glide":[637,820,667],
    "paper-play":[1533,1694,667], "land-pan":[1783,2041,667], "land-zoom":[1649,2198,667], "land-orbit":[1749,2366,1167],
    "land-play":[2904,3236,667], "low-pan":[793,866,600], "low-orbit":[700,891,667], "low-zoom":[438,581,667], "hybrid-orbit+sel":[1464,2548,3033],
    "paper-zoom+sel":[809,1451,667], "hybrid-pan+fr":[1387,2056,3033], "hybrid-pan+al":[951,1325,1533], "paper-play+al":[1034,1125,667],
    "phone-pan+touch":[257,697,1367],
    "hybrid-pan+point":[1419,2193,3033], "hybrid-orbit+point":[1474,2548,2233], "hybrid-zoom+point":[1241,2212,2133], "paper-zoom+point":[815,1451,667]}};
/* the final audits' Stage 5, WP-07 (CL-TEST-02, CL-TEST-14; owner decision 299 (D), 8 November 2026): the long Play runs (tools/visual/motion.js
   LONG, runBlock's MV.long), judged by an absolute bar, not the build's own counts: in each run every formation in view for at least MIN_FRAMES of
   Play (2 s) hidden by the layout for at most GAP_MIN battle minutes (the measured worst under the rule 26.7, ChatGPT's 3,600 frames); in the runs
   EV_RUNS (the desktop's Landscape with counters) the formations a live event names drawn in at least EV_SHARE of their in-view frames while its
   label is drawn (measured worst 72.1%); in every run nothing the layer protects hidden, no overlap, nothing drawn the reading does not know.
   Until WP-07 no check could see a gap longer than the Play run's own 121 frames (4,033 ms) */
MOTION.LONG={RUNS:["hybrid-long","hybrid-3600","phone-long"], GAP_MIN:30, MIN_FRAMES:60, EV_SHARE:0.70, EV_RUNS:["hybrid-long","hybrid-3600"]};
module.exports.MOTION=MOTION;
/* decision 257 (b)'s visibility rule for one run (r: a run of live.motion with its track; base: VIS's entry, or for a run by real input its twin's
   measures as [drawn, in view, longest]); the words of each failure, empty when it holds */
function motionVis(r,base,twin){
  const T=r.track, b=[];
  if(!T||typeof T.on!=="number"||typeof T.inView!=="number"||typeof T.longestMs!=="number") return ["its formations' visibility not measured (decision 257 (b))"];
  if(!base) return ["no visibility baseline for it in thresholds.js MOTION.VIS: its visibility unchecked (decision 257 (b))"];
  const [on,iv,lm]=base;
  if(!twin){
    if(T.inView!==iv) b.push("formation-frames in view "+T.inView+", the baseline's "+iv+" (the denominator must not change)");
    if(T.on<on) b.push("formations drawn in "+T.on+" of "+T.inView+" formation-frames, the baseline "+on+" of "+iv+" (fewer drawn)");
    if(T.longestMs>lm) b.push("a formation hidden by the layout for "+T.longestMs+" ms, the baseline's longest "+lm+" ms");
  } else {
    const fr=r.frames||1, per=Math.ceil(iv/Math.max(1,twin.frames||fr))*MOTION.VIS_REAL_FRAMES, ms=MOTION.FRAME_MS*MOTION.VIS_REAL_FRAMES+0.5;
    if(Math.abs(T.inView-iv)>per) b.push("formation-frames in view "+T.inView+", its twin's "+iv+" (tolerance "+per+")");
    if(T.on<on-per) b.push("formations drawn in "+T.on+", its twin's "+on+" (tolerance "+per+")");
    if(T.longestMs>lm+ms) b.push("a formation hidden for "+T.longestMs+" ms, its twin's longest "+lm+" ms");
  }
  return b;
}
module.exports.motionVis=motionVis;
/* Stage 8, implementation PR 8D (decisions 249 (a), 250 (b); docs/STAGE8_SPEC.md sections 8.3, 8.4 and 16): the census and culling's picture,
   in every case (harness.js: measure.js census and cullEquiv on the case's own frame):
   - each of the case's four census frames (culled and not, the ground's depth for the overlays reused and drawn again) reconciled with
     renderer.info for the same frame, draw calls and triangles exactly;
   - the frame with culling the frame without it, both drawn from the same state and read from the drawing buffer at once: no pixel differing
     (EQUIV_PX 0), and two renders of the culled frame identical (a deterministic same-state comparison on the pinned browser: under software
     WebGL two renders of one state are equal). Since 8E's prerequisite (the audit of 8D) a repeat difference fails the comparison as
     inconclusive, to be investigated, and is never subtracted from the culling's own: before, a case passed while its culled frame differed
     in as many pixels as its two renders did, wherever those were (equiv-8e.js shows such a pair passing the old rule and failing this one).
     Were a noise allowance ever justified it would be per pixel (measure.js locates both sets: a difference where the repeat agrees is
     culling's), never a count taken from elsewhere;
   - section 8.3's budgets, on the frame as the app draws it when the eye moves (culled, every pass, the depth drawn): a desktop's case at
     most DESK's triangles and draw calls (a budget with no alternative: failed); a phone case (lowTier: density 1.0, no shadow) over PHONE's
     triangles is not failed but reported (censusNotes), because section 8.3 gives that budget its own alternative, "else a phone run of the
     route ... holding the heavy segments' long frames at or under 5% in two runs": a device run decides it (its calls, "at most 10% above
     today's", are measured by tools/stage8/census-8d.js --phone beside today's build);
   - in the low Pratzen view (LOW.name, at 4x) that frame's triangles at least LOW.cut under the same frame drawn without culling: the whole
     frame, every pass (section 16: step 6 measured the world pass's figures off the screen there at 13.7% of the frame, and the shadow pass,
     culled by the sun's box, saves less) */
const CENSUS={EQUIV_PX:0, DESK:{tris:2.8e6, calls:900}, PHONE:{tris:1.62e6}, LOW:{name:"pratzen-low", cut:0.10}};
module.exports.CENSUS=CENSUS;
function censusCheck(name,m,spec){
  const f=[], C=m.census, E=m.cullEquiv; if(!C) return f;
  [["culled, the depth reused",C.onWarm],["not culled, the depth reused",C.offWarm],["not culled, the depth drawn",C.offCold],["culled, the depth drawn",C.onCold]].forEach(([k,x])=>{
    if(!x||!x.reconciled) f.push("the census ("+k+"): "+(x?x.calls+" calls and "+x.tris+" triangles counted, renderer.info "+x.infoCalls+" and "+x.infoTris:"not measured")+" (Stage 8, 8D)"); });
  if(!E) f.push("culling's picture not measured (Stage 8, 8D)");
  else { const loc=q=>(q||[]).slice(0,3).map(p=>"("+p[0]+", "+p[1]+")").join(" ");
    if(!(E.repeatPx===0)) f.push("inconclusive: two renders of one state differ in "+E.repeatPx+" pixels (first at "+loc(E.firstRepeat)+"): a deterministic comparison must repeat exactly; investigate before judging culling (8E's prerequisite)");
    if(!(E.px<=CENSUS.EQUIV_PX)) f.push("the frame with culling differs from the frame without it in "+E.px+" pixels (largest channel "+E.max+"; "+(E.outside!==undefined?E.outside+" where two renders of it agree"+(E.outside?", first at "+loc(E.firstOutside):"")+", ":"")+"two renders of it "+E.repeatPx+")"); }
  const D=C.onCold;
  if(D&&!(spec&&spec.device)){ if(!(D.tris<=CENSUS.DESK.tris)) f.push("the frame draws "+D.tris+" triangles, over the desktop's budget of "+CENSUS.DESK.tris+" (section 8.3)");
    if(!(D.calls<=CENSUS.DESK.calls)) f.push("the frame makes "+D.calls+" draw calls, over the desktop's budget of "+CENSUS.DESK.calls+" (section 8.3)"); }
  if(name===CENSUS.LOW.name&&D&&C.offCold){ const cut=1-D.tris/C.offCold.tris;
    if(!(cut>=CENSUS.LOW.cut)) f.push("culling removes "+(100*cut).toFixed(1)+"% of the low Pratzen frame's triangles ("+D.tris+" of "+C.offCold.tris+"), under the "+(100*CENSUS.LOW.cut)+"% target (section 16)"); }
  return f;
}
module.exports.censusCheck=censusCheck;
/* what section 8.3 asks a device run to decide: a phone case whose frame is over the phone's budget (reported, not failed; see above) */
function censusNotes(name,m,spec){ const D=m.census&&m.census.onCold;
  return D&&spec&&spec.device&&!(D.tris<=CENSUS.PHONE.tris)?[name+": the phone's frame draws "+D.tris+" triangles with the depth drawn, over section 8.3's "+CENSUS.PHONE.tris+": the phone run of the device route decides it"]:[]; }
module.exports.censusNotes=censusNotes;
/* the culling in motion (harness.js's live block "cull", tools/visual/cullmotion.js; check:visual only): every sequence's frames judged and
   compared, none with a culled mesh whose instance is in the eye's frustum, every compared frame identical without culling (0 pixels: the
   frames are drawn from one state, read at once); the boundaries exercised: a mesh changing between culled and drawn in each edge sequence and
   the block, a mesh out of view drawn in the shadow pass (casting into it) in the low sun's sequence, frames drawn after the context's restore,
   the phone's sequence on lowTier without a shadow pass, every other on the desktop's tier with its shadow pass */
const CULLMOTION={SEQS:14, PHONE:1};
module.exports.CULLMOTION=CULLMOTION;
/* Stage 4E (docs/STAGE4_SPEC.md section F.2): the horizon in the low views [case, factor]; where the apron's far edge stands below
   the true horizon, the gap is drawn in the haze's colour: its mean colour per column within HORIZON_DE (0-255, the largest
   channel) of the sky's just above the horizon */
const HORIZON_VIEWS=[["pratzen-low",1],["pratzen-low",4],["pratzen-low","model"]], HORIZON_DE=10;
module.exports.HORIZON_VIEWS=HORIZON_VIEWS; module.exports.HORIZON_DE=HORIZON_DE;
module.exports.SOLID_BLACK=SOLID_BLACK; module.exports.LIGHT_SWEEP=LIGHT_SWEEP;
/* Stage 4C (docs/STAGE4_SPEC.md section C.6): the valley fog's hours, rendered by the harness at 4x [case, clock]. New */
const FOG_VIEWS=[["overview-field",480],["pratzen-low",510]];
module.exports.FOG_VIEWS=FOG_VIEWS;
/* UI/UX roadmap step 2 (the owner's decision of 15 November 2026; docs/UX_ART_AUDIT.md UA-01, Direction A): the views the Landscape's label tiers are
   rendered and judged in (check:visual's live block tiers). They are the views the follow-up 8I chose for the far names' lighter plate (decision
   263 (a), which the tiers supersede: FAR_PLATE_VIEWS until step 2), where far battle information stands: Part A's low view east over the Goldbach
   (the wall of formation names; tools/stage8/views.js horizon-east) at 09:00, 12:00 and 15:00 (the morning's haze, noon, a low sun), the infantry's
   front (inf-front), the low Pratzen view, the valley fog's two hours (the FOG_VIEWS), the phase-8 Overview in Watch; then the low view at 12:00 with
   a tier 3 name selected, with one focused, under Napoleon's reading, held as a phone held landscape (844 x 390) and in the Landscape with counters
   (no tiers). Each: [tag, the view (a cases.js case's name or Part A's aim), overrides, the state to set: "select", "focus", "reading", "hybrid" or
   null, the size or null].
   Judged in checkLive: every label on the surface its tier gives it (a live event on the accent fill at t-live, t-ui below 720 px; a formation a
   live event names and what the layer protects on the plate with its keyline; every other label on no fill, cased, the keyboard's focus on the
   plate), every label's own words at AA as rendered (a cased label against its casing, measure.js tierNames), tier 3 names drawn in the wall of
   names, and with counters no tier */
const FAR_LOW={t:720, presentation:"watch", mode:"terrain", aim:{map:[230,250], dir:[-0.97,0.10,0.21], r:60}};   /* tools/stage8/views.js horizon-east */
const TIER_VIEWS=[["the wall of names 09:00",Object.assign({},FAR_LOW,{t:540}),null,null],["the wall of names 12:00",FAR_LOW,null,null],
  ["the wall of names 15:00",Object.assign({},FAR_LOW,{t:900}),null,null],
  ["the infantry's front",{t:560, presentation:"watch", mode:"terrain", aim:{map:"sthilaire", dir:[-0.62,0.34,0.70], r:40}},null,null],
  ["pratzen-low","pratzen-low",null,null],["overview-field 08:00 (fog)","overview-field",{t:480},null],["pratzen-low 08:30 (fog)","pratzen-low",{t:510},null],
  ["ph8-overview-watch","ph8-overview-watch",null,null],
  ["the wall of names, a tier 3 name selected",FAR_LOW,null,"select"],["the wall of names, a tier 3 name focused",FAR_LOW,null,"focus"],
  ["the wall of names, Napoleon's reading",FAR_LOW,null,"reading"],["the wall of names at 844 x 390",FAR_LOW,null,null,[844,390]],
  ["the wall of names, with counters",FAR_LOW,{mode:"hybrid"},"hybrid"]];
module.exports.TIER_VIEWS=TIER_VIEWS;
module.exports.PAPER_MIN_PXKM=PAPER_MIN_PXKM;
module.exports.DROP_LIMIT=DROP_LIMIT; module.exports.UNOBSTRUCTED=UNOBSTRUCTED; module.exports.LAYER_MS=LAYER_MS;
/* Stage 0 guarantees, checked on every baseline case (harness --test). The numbers are the
   contract; each failure message says what a visitor would see.
   Roadmap step 1 (decision 131; docs/FINAL_AUDIT.md T-5, T-6): check(name, m, spec, opts). With the case's spec (cases.js) and not
   opts.legacy, every measure the case's kind calls for is required (requirements below: a build or a report without it fails, where before
   step 1 a missing measure skipped its check without a word), the case must stand in the state it asks for (expectState), Watch must show
   the caption's derived reading (true, not merely not false) and the ordered routes must draw at least one route. Called with two
   arguments (tools/stage7/lib.js's probes) or with opts.legacy (an archived build), it applies the gated checks as before step 1.
   opts.limits overrides DROP_LIMIT, UNOBSTRUCTED and PAPER_MIN_PXKM by case (tools/visual/remeasure.js re-judges a run with the values it
   proposes); every other value is this file's. */
module.exports.check=function(name,m,spec,opts){
  opts=opts||{};
  const f=[], strict=!!spec&&!opts.legacy, LIM=limits(opts.limits);
  const DROP_LIMIT=LIM.DROP_LIMIT, UNOBSTRUCTED=LIM.UNOBSTRUCTED, PAPER_MIN_PXKM=LIM.PAPER_MIN_PXKM;
  /* Stage 5E (decision 91): the eye-level vantage is the one camera path below the floor; there the eye must stand at its own height
     above the drawn ground, exactly, at the headquarters */
  if(m.eyeLevel){ const E=m.eyeLevel; if(!(E.on&&Math.abs(E.dy-E.want)<1e-4&&E.atHQ)) f.push("the eye-level vantage: on "+E.on+", "+E.dy+" units above the ground (want "+E.want+"), at the headquarters "+E.atHQ); }
  else if(m.camera.clearance<1.79) f.push("camera only "+m.camera.clearance+" units above the drawn ground (floor 1.8)");
  if(m.figures.count&&m.figures.maxErr>0.02) f.push("a figure is "+m.figures.maxErr+" units off the drawn ground ("+m.figures.worst+")");
  if(m.standards.count&&m.standards.maxErr>0.02) f.push("a standard's foot is "+m.standards.maxErr+" units off the ground");
  /* overlaps: every pair fails, except a pair named in KNOWN for that case (reported, not hidden) */
  const known=(KNOWN[name]||[]), left=m.labels.examples.filter(e=>!known.includes(e));
  const n=Object.values(m.labels.pairs).reduce((a,b)=>a+b,0);
  if(n>0&&(left.length||n>m.labels.examples.length)) f.push(n+" overlapping labels or counters "+JSON.stringify(m.labels.pairs)+": "+m.labels.examples.slice(0,4).join("; "));
  if(m.smokeEdgeAlpha) f.push("smoke sprites have a visible edge (alpha "+m.smokeEdgeAlpha+"/255)");
  if(m.dustEdgeAlpha) f.push("dust sprites have a visible edge (alpha "+m.dustEdgeAlpha+"/255)");
  /* the mist sheets (gone since Stage 4C; an archived build read with --legacy still has them: kept for those, roadmap step 5) */
  if(m.mist.visible&&m.mist.maxAlphaAtCrossing>0.02) f.push("mist visible where the ground rises through it (alpha "+m.mist.maxAlphaAtCrossing+")");
  /* black-slope clipping shows as solid near-black regions; small black details (headgear, text, poles) are fine */
  if(m.pixels.solidBlack>SOLID_BLACK) f.push("solid near-black regions cover "+(100*m.pixels.solidBlack).toFixed(3)+"% of the map ("+m.pixels.solidBlocks+" blocks of 8x8; limit 0.05%)");
  if(m.selection&&!m.drawerVisible&&!m.chipVisible) f.push("selection "+m.selection+" is shown nowhere");
  if(!m.selection&&m.chipVisible) f.push("selection chip shown with nothing selected");
  /* Stage 7B (docs/STAGE7_SPEC.md sections 0.4 item 2 and 6; owner decision 113): Stage 0's "first-run card stacked on the dispatch card"
     failed whenever both were visible. Written when the dispatch was a floating card, it meant the card over the dispatch; since 3B the
     dispatch from 1080 px is the rail's Now tab, which the card cannot stand over, and decision 113 shows it there under the card. The test
     is now what the message says: the two boxes may not meet. Below 1080 px, where the dispatch is a card again (decision 58), it still
     fails as before (the boxes overlap there, Part A section 6). Without the boxes (a build measured by an older harness) it fails as before. */
  /* UI/UX roadmap step 4 (UA-03; the owner's decision of 17 November 2026 on decision 113, as recommended): docked, the welcome stands in the rail's
     column with the rail's Now tab behind it, so there the card covers the dispatch's whole width (a sheet over the rail, never a card half over
     it); undocked the two boxes may still not meet */
  if(m.firstRunVisible&&m.dispatchVisible){ const a=m.firstRunBox, b=m.dispatchBox, dk=!!(m.docking&&m.docking.docked&&m.docking.dispatchInRail);
    const meet=!a||!b||(Math.min(a[2],b[2])-Math.max(a[0],b[0])>0&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>0);
    if(meet&&!(dk&&a&&b&&a[0]<=b[0]+0.5&&a[2]>=b[2]-0.5)) f.push("first-run card stacked on the dispatch card"); }
  /* Stage 7B (docs/STAGE7_SPEC.md section 6, 7B; decisions 111, 118): on the fresh first-run page, by real key presses, the card has focus
     on its primary action, Tab stays inside it, and Esc closes it where it stands with focus on Play */
  /* roadmap step 3 (SW-8): a mostly sideways wheel leaves Follow on and the card open; a vertical wheel over the map closes it and zooms */
  if(m.wheel){ const W=m.wheel; if(!(W.sideOpen===true&&W.sideFollow===true&&W.overOpen===false&&W.zoomed===true)) f.push("the real wheel over the map: "+JSON.stringify(W)); }
  if(m.firstRunKeys){ const K=m.firstRunKeys;
    if(K.focus0!=="fr-tour") f.push("the first-run card does not take focus on its primary action ("+K.focus0+")");
    if(!K.tabs.every(x=>x.inCard)) f.push("Tab leaves the first-run card: "+K.tabs.map(x=>x.id).join(", "));
    if(K.open||!K.camSame||K.focus1!=="play") f.push("Esc on the first-run card: open "+K.open+", camera unmoved "+K.camSame+", focus "+K.focus1+" (want closed, unmoved, Play)"); }
  /* Stage 7C (docs/STAGE7_SPEC.md section 6, 7C; decisions 114, 118): an opening case shows the step its clicks reached (or, after Finish, the end
     state at 04:00); on the opening-2 page, by real key presses, Esc from step 2, Enter on the focused Next and Space on Skip do what they say */
  if(m.opening){ const O=m.opening;
    if(O.want==="end"?(O.on||O.stop!==-1||O.clock!==240):(!O.on||O.k!==O.want)) f.push("the opening's clicks reached "+(O.on?"step "+(O.k+1):"no step")+" (tour stop "+(O.stop+1)+", clock "+O.clock+"), not "+(O.want==="end"?"the end state":"step "+(O.want+1))); }
  if(m.openingKeys){ const K=m.openingKeys, endOk=q=>!q.on&&q.stop===-1&&q.clock===240&&q.pres==="study"&&q.follow&&q.vantage==="plan"&&q.id==="play"&&!q.bar&&(!m.viewport||m.viewport[0]<1080||q.tab==="now");
    if(!endOk(K.esc)) f.push("Esc at the opening's step 2 did not land on the end state: "+JSON.stringify(K.esc));
    if(!(K.begun.on&&K.begun.k===0&&K.begun.id==="tour-next")) f.push("the tools' button did not begin the opening with focus on its Next: "+JSON.stringify(K.begun));
    /* Stage 7D (decision 123): Enter on Next plays the clock at 4x toward step 2; Space off a button pauses it (the clock still for 1.5 s) and
       resumes it; Enter on Next again goes straight to step 2, the visitor's half speed back */
    if(K.played&&!(K.played.play&&K.played.to===1&&K.played.playing&&K.played.speed===4)) f.push("Enter on the opening's Next did not play the clock at 4x toward step 2: "+JSON.stringify(K.played));
    if(K.paused&&!(K.paused.play&&!K.paused.playing&&K.paused.still&&/paused$/.test(K.paused.head))) f.push("Space did not pause the opening's played stretch: "+JSON.stringify(K.paused));
    if(K.resumed&&!(K.resumed.play&&K.resumed.playing)) f.push("Space did not resume the opening's played stretch: "+JSON.stringify(K.resumed));
    if(K.speedAfter!==undefined&&K.speedAfter!==0.5) f.push("after the played stretch the speed is "+K.speedAfter+", not the visitor's half speed");
    if(!(K.enter.on&&K.enter.k===1&&K.enter.id==="tour-next")) f.push("Enter on the opening's Next did not reach step 2: "+JSON.stringify(K.enter));
    if(K.tab!=="tour-exit") f.push("Tab from the opening's Next went to "+K.tab+", not Skip");
    if(!endOk(K.space)) f.push("Space on Skip did not land on the end state: "+JSON.stringify(K.space)); }
  if(m.stats&&m.stats.camera&&m.stats.camera.violations) f.push("a camera path bypassed the floor ("+m.stats.camera.violations+")");
  /* Stage 2D: the map layer. The overlap test above reads its rendered boxes and is stricter (any shared pixel) */
  const L=m.layer;
  if(L){
    if(m.labels.overPanel&&m.labels.overPanel.length) f.push("map text under an interface panel: "+m.labels.overPanel.slice(0,4).join("; "));
    if(m.labels.overHead&&m.labels.overHead.length) f.push("map text over an arrow head: "+m.labels.overHead.slice(0,4).join("; "));
    if(DROP_LIMIT[name]!==undefined&&L.dropped>DROP_LIMIT[name]) f.push(L.dropped+" items dropped, over the limit of "+DROP_LIMIT[name]+" (what the canvas pass hid): "+L.droppedIds.join(", "));
    if(L.keepMissing.length) f.push("never dropped, yet not drawn: "+L.keepMissing.join(", "));
    if(!(L.ms<LAYER_MS)) f.push("the layer pass took "+L.ms+" ms (budget "+LAYER_MS+" ms)");
    if(L.belowFloor.length) f.push(L.belowFloor.length+" map texts below their floor: "+L.belowFloor.slice(0,4).join("; "));
    if(m.textContrast&&m.textContrast.belowAA.length) f.push(m.textContrast.belowAA.length+" map texts below AA on the rendered frame: "+m.textContrast.belowAA.slice(0,4).join("; "));
    /* UI/UX roadmap step 2: a cased text (a tier 3 label of the Landscape, on no plate) is read on a second frame, the ink transparent; unread is a failure */
    if(m.textContrast&&m.textContrast.casedUnread) f.push(m.textContrast.casedUnread+" cased map texts not read (no frame with the ink transparent)");
  }
  const U=UNOBSTRUCTED[name];
  /* (strict: a case without a baseline, or a report without both measures, fails in requirements below) */
  if(U&&m.unobstructed!==undefined&&m.unobstructed<U[0]) f.push("unobstructed map "+(100*m.unobstructed).toFixed(1)+"%, below the baseline "+(100*U[0]).toFixed(1)+"%");
  if(U&&m.unobstructed720!==undefined&&m.unobstructed720<U[1]) f.push("unobstructed map at 1280 x 720 "+(100*m.unobstructed720).toFixed(1)+"%, below the baseline "+(100*U[1]).toFixed(1)+"%");
  if(MAP_SHARE[name]!==undefined&&!(m.mapShare>=MAP_SHARE[name])) f.push("the map's clear rectangle is "+(100*(m.mapShare||0)).toFixed(1)+"% of the window, below "+(100*MAP_SHARE[name]).toFixed(1)+"%");
  if(m.legendOverDispatch>0) f.push("the legend lies over the dispatch ("+Math.round(m.legendOverDispatch)+" px)");
  /* Stage 3B (docs/STAGE3_SPEC.md sections B.2 and H; owner decisions 49, 54, 55, 58). All new; run only on a build that has
     the Now tab (the harness also measures earlier builds for comparison) */
  if(m.legendOverPanels>0) f.push("the legend lies over the rail, the dossier or the timebar ("+Math.round(m.legendOverPanels)+" px)");
  const Dk=m.docking;
  if(Dk&&Dk.hasNowTab&&m.viewport){ const wide=m.viewport[0]>=1080;
    if(Dk.docked!==wide) f.push("docked is "+Dk.docked+" at "+m.viewport[0]+" px wide (docked from 1080 px)");
    if(m.presentation==="study"&&m.dispatchVisible&&Dk.dispatchInRail!==wide)
      f.push(wide?"the dispatch is a card over the map at "+m.viewport[0]+" px (from 1080 px it is the rail's Now tab)":"the dispatch is in the rail at "+m.viewport[0]+" px (below 1080 px it stays a card)");
    /* Stage 7B (decision 113): also while the first-run card is open (before 7B it showed the order of battle there, exempt) */
    if(m.presentation==="study"&&wide&&Dk.tab!=="now") f.push("Study shows the "+Dk.tab+" tab, not the Now tab (decision 55"+(m.firstRunVisible?", 113":"")+")");
    if(m.presentation==="study"&&!m.firstRunVisible&&Dk.legendOpen) f.push("the legend is open though nobody opened it (it opens closed, decision 49)"); }
  /* Stage 3C (docs/STAGE3_SPEC.md sections D, G.2 and H; owner decisions 53, 60). All new; run only on a build with the timeline's
     control row (#tb-vm) */
  const TL=m.timeline;
  if(TL&&TL.hasRow){
    if(TL.height!==null&&TL.height>TIMELINE_MAX&&!TIMELINE_RECORDED.includes(name)&&!(spec&&spec.device)) f.push("the timeline is "+TL.height+" px tall (at most "+TIMELINE_MAX+")");
    if(m.presentation==="watch"&&!(TL.switchInRow&&TL.switchOpacity===1)) f.push("Watch: the presentation switch is not in the timeline's control row at full opacity ("+TL.switchOpacity+")");
    /* roadmap step 1 (T-6): strict, the reading must be shown (true); before step 1 only false failed, and a caption with no derived reading
       at all (null) passed. CAP_DERIVED_NONE names a case exempt, with its reason (none) */
    /* Stage 8, the integration pass (question 267's caption line; docs/STAGE8_SPEC.md section 22), turned round on 24 December 2026 (the reason
       beside CAP_DERIVED_ABSENT): the case named there is judged at its own clock by the rule below, as every Watch case, and against the
       model besides (the caption shows exactly the readings the model gives); and at the entry's clock, in the same view, where the model gives
       neither derived reading, the caption must show none (absence asserted, nothing exempted); the case's clock set back after */
    const DA=CAP_DERIVED_ABSENT[name];
    if(m.presentation==="watch"&&DA&&strict){ const D=m.derived, P=m.derivedAbsent;
      if(!D) f.push("Watch: the model's derived readings not measured at the case's clock (CAP_DERIVED_ABSENT: "+DA.why+")");
      else { const want=[D.plateau?"plateau":null,D.separation?"separation":null].filter(Boolean);
        if(!want.length) f.push("Watch: at "+D.clock+" the model gives no derived reading: the case covers nothing");
        else if(want.some(k=>!D.shown.includes(k))||D.shown.some(k=>!want.includes(k))) f.push("Watch: at "+D.clock+" the caption shows "+(D.shown.join(", ")||"none")+" where the model gives "+want.join(", ")); }
      if(!P||!P.derived) f.push("Watch: the caption not measured at "+DA.absent+", where the model gives no derived reading (the absent case)");
      else { if(P.derived.clock!==DA.absent) f.push("Watch: the absent case measured at "+P.derived.clock+", not "+DA.absent);
        if(P.derived.plateau||P.derived.separation) f.push("Watch: the model gives a derived reading at "+P.derived.clock+" (the plateau reading "+P.derived.plateau+", the centre separation "+P.derived.separation+"), where CAP_DERIVED_ABSENT expects none");
        if(P.timeline.capDerived!==null||P.derived.shown.length) f.push("Watch: at "+DA.absent+" the caption shows a derived reading ("+(P.derived.shown.join(", ")||P.timeline.capDerived)+") where the model gives none"); }
      if(!m.derivedBack||!D||m.derivedBack.clock!==D.clock) f.push("Watch: the case's clock not set back after the absent case"); }
    if(m.presentation==="watch"&&(strict?(TL.capDerived!==true&&!CAP_DERIVED_NONE.includes(name)):TL.capDerived===false)) f.push("Watch: the caption's derived reading is not shown ("+TL.capDerived+")");
    if(TL.capTag===false) f.push("the caption: an event's tag drawn cut (roadmap step 3, the narrow layout's event tag)");
    if(m.phaseLabels720&&m.phaseLabels720.cut.length) f.push("at 1280 x 720 the current phase's label is cut: "+m.phaseLabels720.cut.join(", ")); }
  /* Stage 4E (docs/STAGE4_SPEC.md section E.3): the smoke covers at most a quarter of the free rectangle; new, on a build with puffs */
  if(m.smoke&&m.smokePuffs&&!(m.smoke.share<=SMOKE_SHARE)) f.push("smoke covers "+(100*m.smoke.share).toFixed(1)+"% of the free rectangle (limit "+(100*SMOKE_SHARE)+"%)");
  /* Stage 5B (docs/STAGE5_SPEC.md section A.5): the position-confidence marks within their share of the free rectangle; new, on a build with them */
  if(m.confShare){ const lim=CONF_SHARE[m.mode==="staff"?"paper":"land"]; if(!(m.confShare.share<=lim)) f.push("the position-confidence marks cover "+(100*m.confShare.share).toFixed(1)+"% of the free rectangle (limit "+(100*lim).toFixed(0)+"%)"); }
  /* Stage 5D (docs/STAGE5_SPEC.md section B.4): with the evidence skeleton on (the whole day) the map layer unchanged and its text at AA; new,
     on a build with the skeleton */
  if(m.skeleton){ const K=m.skeleton;
    if(K.items[0]!==K.items[1]||K.dropped[0]!==K.dropped[1]||!K.sameDrops) f.push("with the evidence skeleton on, the map layer changed: items "+K.items.join(" to ")+", drops "+K.dropped.join(" to ")+(K.sameDrops?"":" (other formations dropped)"));
    if(K.belowAA.length) f.push("with the evidence skeleton on, "+K.belowAA.length+" map texts below AA: "+K.belowAA.slice(0,4).join("; "));
    if(!(K.anchors>0)) f.push("the evidence skeleton drew no anchor with the whole day on"); }
  /* Stage 5F (docs/STAGE5_SPEC.md section E.4): with the ordered routes on, the map layer unchanged and its text at AA; new, on a build with them */
  if(m.routes){ const R=m.routes;
    if(R.items[0]!==R.items[1]||R.dropped[0]!==R.dropped[1]||!R.sameDrops) f.push("with the ordered routes on, the map layer changed: items "+R.items.join(" to ")+", drops "+R.dropped.join(" to "));
    if(R.belowAA.length) f.push("with the ordered routes on, "+R.belowAA.length+" map texts below AA: "+R.belowAA.slice(0,4).join("; "));
    /* roadmap step 1 (T-6): strict, the layer must draw a route (before step 1 a view with none drawn passed every check above vacuously);
       ROUTES_NONE names a case exempt, with its reason (none) */
    if(strict&&!(R.routes>0)&&!ROUTES_NONE.includes(name)) f.push("with the ordered routes on, none drawn ("+R.routes+")"); }
  if(HEADS_SHOWN.includes(name)&&m.heads&&m.heads.hiddenOverQuarter>0) f.push("arrow heads more than a quarter hidden by a panel or the edge: "+m.heads.list.join(", "));
  if(m.focus!=null&&!(m.focus<=FOCUS_PX)) f.push("the orbit target "+m.focus+" px from the free rectangle's centre (limit "+FOCUS_PX+" px)");
  if(m.focus720!=null&&!(m.focus720<=FOCUS_PX)) f.push("after the resize to 1280 x 720 the orbit target is "+m.focus720+" px from the free rectangle's centre (limit "+FOCUS_PX+" px)");
  if(m.paper&&PAPER_MIN_PXKM[name]!==undefined&&!(m.paper.pxPerKm.pratzeberg>=PAPER_MIN_PXKM[name]))
    f.push("paper map as entered: "+m.paper.pxPerKm.pratzeberg+" px per true km, below "+PAPER_MIN_PXKM[name]);
  const Pm=m.paper;
  if(Pm){
    if(!(Math.abs(Pm.northBearing)<=PAPER.north)) f.push("paper map: north is "+Pm.northBearing+" degrees off up (limit "+PAPER.north+")");
    if(!(Pm.spread<=PAPER.spread)) f.push("paper map: px per true km differs by "+(100*Pm.spread).toFixed(2)+"% across the view "+JSON.stringify(Pm.pxPerKm)+" (limit 1%)");
    if(!(Pm.scaleBar.err<=PAPER.scaleBar)) f.push("paper map: the scale bar ("+Pm.scaleBar.label+", "+Pm.scaleBar.px+" px) is off by "+(100*Pm.scaleBar.err).toFixed(2)+"% (want "+Pm.scaleBar.want+" px)");
    if(Pm.hidden.length) f.push("paper map draws what it hides: "+Pm.hidden.slice(0,6).join(", "));
    const miss=Object.keys(Pm.drawn).filter(k=>!Pm.drawn[k]); if(miss.length) f.push("paper map does not draw: "+miss.join(", "));
    if(FRAMED.includes(name)){ const G=Pm.battle||{}; if(!(G.tested>1500)||!G.out||G.out.length||G.covered.length) f.push("paper map: beyond the frame or under a panel: "+JSON.stringify((G.out||["not read"]).concat(G.covered||[]).slice(0,8))+" ("+G.tested+" places tested)"); }
  }
  /* roadmap step 6 item 3 Part B (decision 228 (a)): a phone case's own limits and its four zero-limits (PHONE above) */
  if(spec&&spec.device&&m.phone){ const P=m.phone, PL=LIM.PHONE;
    if(P.fail2_5_8.length) f.push(P.fail2_5_8.length+" press targets under 24 x 24 px without 2.5.8's spacing exception (the event markers apart, decision 167): "+P.fail2_5_8.slice(0,4).join("; "));
    const ca=PL.cutAllow[name]||[], cut=P.cut.filter(c=>!ca.some(a=>a.el===c.el&&a.why===c.why));
    if(cut.length) f.push(cut.length+" texts cut that the case does not name: "+cut.slice(0,4).map(c=>c.el+" ("+c.why+") \u201c"+c.text+"\u201d").join("; "));
    if(P.outside.length) f.push(P.outside.length+" press targets partly off the screen: "+P.outside.slice(0,4).join("; "));
    if(P.overlaps.length) f.push("interface panels overlap: "+P.overlaps.map(o=>o.a+"/"+o.b+" "+o.w+"x"+o.h).join(", "));
    const ra=PL.reachAllow[name]||{};
    Object.keys(P.reach).forEach(k=>{ const R=P.reach[k], a=ra[k];
      if(R.depth===0||R.depth===1) return; if(a&&R.depth!==null&&R.depth<=a.depth) return;
      f.push("the feature \u201c"+k+"\u201d is "+(R.depth===null?"not reachable ("+R.state+")":R.depth+" presses away ("+R.via+")")+": every feature on the screen or one named control away"); });
    const fm=PL.framing[name]; if(fm!==undefined&&P.framing.inFree<fm) f.push("framing: "+P.framing.inFree+" of the map layer's "+P.framing.placed+" items inside the free rectangle, below the floor "+fm);
    const tm=PL.timeline[name]; if(tm!==undefined&&m.timeline&&m.timeline.height>tm) f.push("the timeline is "+m.timeline.height+" px tall (the phone's ceiling here "+tm+")");
    /* Stage 8, implementation PR 8A (decision 251): a dossier open on a phone has its sources one press from where it opens (phone-measure.js srcHead) */
    if(strict&&spec.phone==="dossier"){ const S=P.srcHead; if(!(S&&S.open&&S.found&&S.inView)) f.push("the dossier's head \u201cHow this is sourced\u201d not inside its visible part as it opens: "+JSON.stringify(S)); } }
  /* Stage 8, implementation PR 8D: the census, culling's picture and section 8.3's budgets (CENSUS above) */
  censusCheck(name,m,spec).forEach(x=>f.push(x));
  if(strict){ requirements(name,m,spec,LIM).forEach(x=>f.push(x)); expectState(name,m,spec).forEach(x=>f.push(x)); }
  return f;
};

/* ============================================================
   Roadmap step 1 (decision 131: the suite hardened before any data task; docs/FINAL_AUDIT.md section 2.6, T-1, T-4, T-5, T-6): what the
   harness, check-report.js, check:contrast and remeasure.js judge, in one place, so a report is judged the same way when it is made and
   when it is read again (check-report.js re-applies everything from the numbers the report holds; nothing is decided only in harness.js).
   ============================================================ */

/* the limits by case, with overrides (remeasure.js re-judges a run with the values it proposes) */
function limits(o){ o=o||{};
  return {DROP_LIMIT:Object.assign({},DROP_LIMIT,o.DROP_LIMIT||{}), UNOBSTRUCTED:Object.assign({},UNOBSTRUCTED,o.UNOBSTRUCTED||{}),
    PAPER_MIN_PXKM:Object.assign({},PAPER_MIN_PXKM,o.PAPER_MIN_PXKM||{}),
    PHONE:{timeline:Object.assign({},PHONE.timeline,(o.PHONE||{}).timeline||{}), framing:Object.assign({},PHONE.framing,(o.PHONE||{}).framing||{}),
      cutAllow:Object.assign({},PHONE.cutAllow,(o.PHONE||{}).cutAllow||{}), reachAllow:Object.assign({},PHONE.reachAllow,(o.PHONE||{}).reachAllow||{})}}; }
module.exports.limits=limits;

/* T-1: a console warning or error (or a failed console.assert), a page error, a crash or a failed request on any page the harness or
   check:contrast opens is a failure unless an entry here names it: {id, type ("warning", "error", "assert", "pageerror", "crash",
   "requestfailed"), text: an anchored RegExp of the message, at: a RegExp of the blocks it may come from (optional), max: at most how many
   per run, why: why it is harmless, until: what removes it}. No entry since roadmap step 3: every message fails. (Before step 1 the harness kept
   only the last page's messages, and printed them; the 7D run's nine Canvas2D readback warnings came from test code reading the app's
   texture canvases, fixed in step 1 by reading through test-owned canvases: app.js texData, measure.js readCanvas.) */
/* Roadmap step 3 removed its one entry, "eye-leave-floor" (step 1's check:contrast found that leaving the eye level clamped the eye before the
   observer's own formations near it were drawn again, and the render-time guard corrected it and warned): updateVisibility now lifts an eye
   that stood at or above its floor with the floor when it shows formations again (app.js), and the self-test checks every way out of the
   eye level with no render-time correction. A new entry needs its reason and what removes it, as before. */
const CONSOLE_ALLOW=[];
function judgeConsole(log){
  const used={}, bad=[];
  (log||[]).forEach(e=>{ const a=CONSOLE_ALLOW.find(x=>x.type===e.type&&x.text.test(e.text)&&(!x.at||x.at.test(e.at||"")));
    if(a&&(used[a.id]=(used[a.id]||0)+1)<=a.max) return; bad.push(e); });
  return {bad,used};
}
function consoleLine(e){ return "console "+e.type+" on the "+(e.page||"?")+" page during "+(e.at||"?")+": "+e.text; }
module.exports.CONSOLE_ALLOW=CONSOLE_ALLOW; module.exports.judgeConsole=judgeConsole; module.exports.consoleLine=consoleLine;

/* T-5: what the build must have for every check here to run (measure.js features(), read from the page). A missing one fails a --test run;
   before step 1 about 23 typeof gates in harness.js, thresholds.js and contrast.js skipped their checks without a word. A run on an
   archived build (--legacy) keeps the gates and lists what it skipped (report.skipped). The value names the stage that brought it */
const REQUIRED_FEATURES={LANDCAM:"Stage 3D: the landscape camera, the real-input orbit case", syncViewOffset:"Stage 3D: the view offset",
  displayHeight:"Stage 2B: the display height", ML:"Stage 2D: the map layer", MAPCAM:"Stage 2E: the paper map's plan camera",
  OPENING:"Stage 7C: the opening", CONF:"Stage 5B: position confidence", ROUTES:"Stage 5F: the ordered routes", SKEL:"Stage 5D: the evidence skeleton",
  EYE:"Stage 5E: the eye-level vantage", frButtons:"Stage 7B: the first-run dialog", timelineRow:"Stage 3C: the timeline's control row",
  nowTab:"Stage 3B: the rail's Now tab", DWELL:"Stage 4D: the dwell", KEYS:"Stage 3E: the key table", SUN_DAY:"Stage 4B: the computed sun",
  ATMO:"Stage 4C: the atmosphere", SMOKE:"Stage 4E: smoke in puffs", settle:"Stage 0: AUSTERLITZ_DEBUG.settle",
  applyCase:"Stage 0: AUSTERLITZ_DEBUG.applyCase", selfTest:"Stage 0: AUSTERLITZ_DEBUG.selfTest", SHORTCUTS:"roadmap step 3: the single-key shortcuts switch (decision 134)",
  TIPS:"Stage 8, implementation PR 8A: the timeline's tips dismissed on activation, never shown by a touch (decision 251)",
  MLS:"Stage 8, implementation PR 8C: the map layer in motion (decision 240 (a))",
  CULL:"Stage 8, implementation PR 8D: the blocks culled by their own bounds, the census (decision 249 (a))",
  ANIM:"Stage 8, implementation PR 8D: the kit's animation hooks (decisions 244 (a), 250 (b))",
  MLT:"UI/UX roadmap step 2: the Landscape's label tiers (the owner's decision of 15 November 2026; they supersede the follow-up 8I's far plate, decision 263 (a))",
  TOAST:"Stage 8, the follow-up 8I: the phase's message placed again under a layout's change",
  UX1:"UI/UX roadmap step 1: the map key shown from the first card, the markers' drags, the touch scrub lane, the coincident events (UA-05, 06, 12, 13, 17)",
  UX3:"UI/UX roadmap step 3: Follow fitted to the action during Play, a pause, the end of Play and every ordinary seek keeping the eye (UA-02; the owner's decision of 15 November 2026)",
  UX4:"UI/UX roadmap step 4: the first frame: the welcome's rows, the key's position grades one row each (UA-03, UA-04)",
  UX5:"UI/UX roadmap step 5: the paper plate: the surround, the neatline, the cartouche, the twelve villages (UA-08)"};
module.exports.REQUIRED_FEATURES=REQUIRED_FEATURES;

/* T-6: the vacuous edges. Watch's caption must show its derived reading (capDerived true) and the ordered routes must draw a route, in every
   case but one named here with its reason. Empty: no case is exempt */
/* the final audits' Stage 5, WP-08 (CL-MAP-06): the caption read by the narrow live block (harness.js) at these sizes, in Study and Watch, at these
   clocks (04:15, 09:30, 12:00, 14:20: the first screen's, a dwell's, both readings', the separation's alone). In every read: no derived reading cut
   (decision 159); no act, phase or event name drawn cut narrower than MIN_PX (a fragment: "D." at 1280 x 720 until WP-08; 40 px, three letters and
   the ellipsis at 12.5 px, below the app's own CAP_MIN of 4 em, so that the bound is not the code's); something shown; no separator first, last or
   beside another; and where the caption shows the readings, the act and the phase given way before a reading or the event: the first part given way
   in decision 159's order (measure.js captionParts' room) would not stand in their room. Design bounds */
const CAPTION={SIZES:[[1600,900],[1280,720],[1024,768]], CLOCKS:[255,570,720,860], MIN_PX:40};
module.exports.CAPTION=CAPTION;
const CAP_DERIVED_NONE=[], ROUTES_NONE=[];
module.exports.CAP_DERIVED_NONE=CAP_DERIVED_NONE; module.exports.ROUTES_NONE=ROUTES_NONE;
/* Stage 8, the integration pass (the owner's brief of 31 October 2026 on question 267; docs/STAGE8_SPEC.md section 22): a Watch case at which
   the caption's derived readings are held against the model both ways, one clock with a reading and one without (the judge above). Not an
   exemption: the case is judged at its own clock by the rule of every Watch case.
   "ph8-overview-watch" (14:40, phase 8): the plateau reading applies through phase 6 (PLATEAU_LAST) and phase 8 is past it, so the centre
   separation alone can apply (centreSeparation, a spatial heuristic: a French formation across the line joining the Allied groups north and
   south of the Pratzeberg). Until 24 December 2026 it ended at 14:30, and the entry named 14:40 as the clock without a reading and 14:20 as the
   one with. Since that day's data task Kutuzov and Kamensky's two regiments stand at the foot of the heights by Hostieradek until half past three
   (kamensky@6, ahq@6: their readings) and the French Guard goes on toward Augezd (guard_inf@9), so it stands across that line until 16:25: at
   14:40 the model gives the reading, and the clock without one is 16:40, in the same phase and view; the owner's word for it as it stands, 31 December 2026 (CHANGELOG.md, the release audit) */
const CAP_DERIVED_ABSENT={"ph8-overview-watch":{absent:1000, why:"14:40: the centre separation holds, the French Guard between the Allied groups; 16:40: it has ended, and phase 8 is past the plateau reading's last phase"}};
module.exports.CAP_DERIVED_ABSENT=CAP_DERIVED_ABSENT;

/* T-6: the state a case asks for. CAM_TOL (world units; 0.63 m across the ground at 63.2 m per unit): the camera after the harness's own
   settling against the snapshot measure.js takes right after applyCase (a glide, Follow or a fly-to moves it whole units); on the paper map
   the plan's centre within CAM_TOL and its scale (world units per px) within MAP_WPP_TOL relative.
   GROUND_SELF_TOL (world units): measure.js reads the drawn ground from the ground mesh's own vertex buffer (rg); against the app's
   displayHeight at 200 vertices it must agree within 1e-4 units (0.6 mm at 10.33x, 6 mm at 1x), else every figure, standard and camera
   measure of the view is void. The 7D run's largest disagreement is 3e-6 (pratzen-low-10x; every other case 0-1e-6); float32's bound at
   10.33x is about 2.9e-5 (the largest model slope 2.657 x half an ulp of 180, 7.63e-6, x sqrt 2, plus 4.8e-7 in y); 1e-4 is ten times under
   the self-test's own groundY check (1e-3) and 200 times under figure seating (0.02). Before step 1 it was recorded and never asserted */
const CAM_TOL=0.01, MAP_WPP_TOL=1e-3, GROUND_SELF_TOL=1e-4;
module.exports.CAM_TOL=CAM_TOL; module.exports.MAP_WPP_TOL=MAP_WPP_TOL; module.exports.GROUND_SELF_TOL=GROUND_SELF_TOL;

/* T-5: every measure the case's kind calls for. A reading is a case the visitor reads the battle in (not the fresh first screen; the
   opening's steps are readings, harness.js); the skeleton and the routes are not drawn at the eye level (5E); the paper map has no smoke and
   no orbit focus (orthographic) */
function requirements(name,m,spec,LIM){
  const f=[], need=(ok,what)=>{ if(!ok) f.push("not measured: "+what+" (T-5)"); };
  const reading=!spec.fresh||spec.opening!==undefined||(!!spec.phone&&spec.phone!=="first"), land=m.mode!=="staff", U=LIM.UNOBSTRUCTED[name], Dk=m.docking, TL=m.timeline;
  if(spec.device){ need(!!m.phone,"the phone measures: targets, cut text, overlaps, reach, framing (roadmap step 6 item 3, decision 228)");
    if(LIM.PHONE.timeline[name]===undefined) f.push("no timeline ceiling for this phone case in thresholds.js PHONE (decision 228)");
    if(LIM.PHONE.framing[name]===undefined) f.push("no framing floor for this phone case in thresholds.js PHONE (decision 228)"); }
  need(!!m.layer,"the map layer's pass (Stage 2D)");
  if(LIM.DROP_LIMIT[name]===undefined) f.push("no drop limit for this case in thresholds.js: its drops are unchecked (T-5)");
  if(!U) f.push("no unobstructed baseline for this case in thresholds.js: its share is unchecked (T-5)");
  need(typeof m.unobstructed==="number"&&(!!spec.device||typeof m.unobstructed720==="number"),"the unobstructed share at the case's viewport and at 1280 x 720 (a phone case at its own only)");
  need(!!(Dk&&Dk.hasNowTab&&m.viewport),"the docking (the rail's Now tab, Stage 3B)");
  need(!!(TL&&TL.hasRow&&TL.height!==null),"the timeline's control row and height (Stage 3C)");
  if(land){ need(!!(m.smoke&&m.smokePuffs),"the smoke's share (Stage 4E)"); need(m.focus!=null&&(!!spec.device||m.focus720!=null),"the orbit target against the free rectangle's centre (Stage 3D)"); }
  else need(!!m.paper,"the paper map's geometry (Stage 2E)");
  if(reading) need(!!m.confShare,"the position-confidence marks' share (Stage 5B)");
  if(reading&&!spec.eye){ need(!!m.skeleton,"the evidence skeleton on, the whole day (Stage 5D)"); need(!!m.routes,"the ordered routes on (Stage 5F)");
    if(m.skeleton&&!(m.skeleton.legs>0)) f.push("the evidence skeleton drew no leg with the whole day on ("+m.skeleton.legs+")"); }
  if(HEADS_SHOWN.includes(name)) need(!!m.heads,"the arrow heads (Stage 3D)");
  if(spec.eye) need(!!m.eyeLevel,"the eye's height and place (Stage 5E)");
  if(spec.opening!==undefined) need(!!m.opening,"the opening's step (Stage 7C)");
  if(name==="overview-field"||name==="overview-plan") need(!!m.phaseLabels720,"every phase's label at 1280 x 720 (Stage 3C)");
  if(name==="first-run") need(!!m.firstRunKeys,"the first-run card by real key presses (Stage 7B)");
  if(name==="first-run") need(!!m.wheel,"the real wheel over the map with the first card open (roadmap step 3, SW-8)");   /* (requirements apply to strict, non-legacy runs only) */
  if(name==="opening-2") need(!!m.openingKeys,"the opening by real key presses (Stage 7C, 7D)");
  if(spec.interact) need(!!m.intended,"the interaction's intended move (Stage 0)");
  need(!!(m.census&&m.census.onCold&&m.census.offCold&&m.census.onWarm&&m.census.offWarm),"the census of the case's frame by pass, culled and not (Stage 8, 8D)");
  need(!!m.cullEquiv,"the frame with and without culling compared (Stage 8, 8D)");
  /* (the vertex layout is part of the case's state; a report without a state fails in expectState) */
  if(!(typeof m.groundSelfCheck==="number"&&m.groundSelfCheck<=GROUND_SELF_TOL&&(!m.state||m.state.groundLayout===true)))
    f.push("the harness's own ground reader disagrees with the drawn ground by "+m.groundSelfCheck+" units (limit "+GROUND_SELF_TOL+"; the vertex layout rg reads: "+
      (m.state?m.state.groundLayout:"-")+"): every figure, standard and camera measure in this view is void");
  return f;
}
module.exports.requirements=requirements;

/* T-6: the case stands in the state it asks for (measure.js state(), taken before the screenshot), and the page is given back as it was
   found after the case's own measures (stateAfter: the layers at their defaults, the viewport the case's). Before step 1 applyCase's
   "return true" was the only evidence */
function expectState(name,m,spec){
  const f=[], s=m.state;
  if(!s) return ["the case's state was not recorded (T-6; a report made by a harness before roadmap step 1): its clock, presentation, mode, factor, selection, camera, layers and the ground's vertex layout are unchecked"];
  const want=(what,got,exp)=>{ if(got!==exp) f.push("state: "+what+" is "+JSON.stringify(got)+", the case asks "+JSON.stringify(exp)+" (T-6)"); };
  const reading=!spec.fresh||spec.opening!==undefined||(!!spec.phone&&spec.phone!=="first");
  if(spec.opening===undefined){
    const t=spec.expect&&spec.expect.t!==undefined?spec.expect.t:spec.t;
    if(!(typeof s.clock==="number"&&Math.abs(s.clock-t)<1e-9)) f.push("state: the clock is "+s.clock+", the case asks "+t+" (T-6)");
    want("the presentation",s.presentation,spec.presentation||"study");
    want("the ground",s.mode,spec.mode||"terrain");
    const fw=spec.factor==="model"?s.exag:(spec.factor||s.defaultFactor);
    if(!(typeof s.factor==="number"&&Math.abs(s.factor-fw)<1e-9)) f.push("state: the display factor is "+s.factor+", the case asks "+fw+" (T-6)");
    want("the selection",s.selection,spec.select?spec.select.join(":"):null);
    want("\"Whose eyes?\"",s.commandView,spec.eyes||"none");
    want("the eye level",s.eye,!!spec.eye);
    want("the Plans overlay",s.plan,spec.plan||null);
    want("the tour stop",s.tour,-1);
    want("the opening",s.opening,false);
    want("the first-run card",s.firstRun,!!spec.fresh&&!(spec.phone&&spec.phone!=="first"));
    /* roadmap step 6 item 3 Part B (the review's item 5): a phone case stands in the phone state it measures: the phone layout on upright (not held
       landscape), the Menu and the dispatch sheet closed, the Layers panel open in its own case only, a dossier in its own only, the rail hidden */
    if(spec.phone){ const P=s.phone, up=spec.viewport[0]<=720&&(spec.viewport[1]>430||spec.device==="zoom");   /* a zoomed desktop's narrow window at any height (app.js PHONE_Q, decision 306) */
      if(!P) f.push("state: the phone layout's state was not recorded (T-6)");
      else { want("the phone layout",P.on,up); want("the Menu",P.menu,false); want("the dispatch sheet opened whole",P.sheet,false);
        want("the Layers panel",P.layers,spec.phone==="layers"); want("a dossier",P.drawer,spec.phone==="dossier"); want("the rail",P.rail,false); } }
  } else {
    if(s.openingPlay) f.push("state: the opening's clock is still playing toward a step (OPENING.play) (T-6)");
    want("the first-run card",s.firstRun,false);
  }
  if(s.playing) f.push("state: the clock is playing (T-6)");
  if(s.tween) f.push("state: a camera glide is still running (T-6)");
  if(!Array.isArray(s.viewport)||s.viewport[0]!==spec.viewport[0]||s.viewport[1]!==spec.viewport[1]) f.push("state: the viewport is "+JSON.stringify(s.viewport)+", the case asks "+JSON.stringify(spec.viewport)+" (T-6)");
  const L=s.layers||{};
  /* Stage 8, implementation PR 8B (decision 239): Position confidence off at first in the two perspective presentations, on at first on the
     paper map (decision 85, kept there) */
  const confWant=s.mode==="staff";
  if(reading&&L.confidence!==confWant) f.push("state: Position confidence is "+(L.confidence?"on":"off")+": decisions 85 and 239 have it "+(confWant?"on at first on the paper map":"off at first on the landscape")+" (T-6)");
  if(L.routes||L.skeleton||s.confNone||s.skelDay) f.push("state: a layer is not at its default before the case's measures: routes "+L.routes+", skeleton "+L.skeleton+" (whole day "+s.skelDay+"), CONF.none "+s.confNone+" (T-6)");
  /* the camera where the case put it (not on a fresh page, and not after the interaction case's real input, which moves it on purpose) */
  if(!spec.fresh&&!spec.interact){ const a=s.applied, c=s.cam;
    if(!a||!c) f.push("state: no camera snapshot after applyCase (T-6)");
    else if(a.kind!==c.kind) f.push("state: the camera changed kind after applyCase ("+a.kind+" to "+c.kind+") (T-6)");
    else if(c.kind==="map"){ const dx=Math.abs(c.x-a.x), dz=Math.abs(c.z-a.z), dw=Math.abs(c.wpp-a.wpp)/a.wpp;
      if(!(dx<=CAM_TOL&&dz<=CAM_TOL&&dw<=MAP_WPP_TOL)) f.push("state: the paper map moved after applyCase: centre by "+Math.max(dx,dz).toFixed(4)+" units (limit "+CAM_TOL+"), scale by "+(100*dw).toFixed(3)+"% (limit "+(100*MAP_WPP_TOL)+"%) (T-6)"); }
    else { let d=0; for(let i=0;i<3;i++) d=Math.max(d,Math.abs(c.pos[i]-a.pos[i]),Math.abs(c.tgt[i]-a.tgt[i]));
      if(!(d<=CAM_TOL)) f.push("state: the camera moved "+d.toFixed(4)+" units after applyCase (limit "+CAM_TOL+") (T-6)"); } }
  if(s.aimErr!=null&&!(s.aimErr<=CAM_TOL)) f.push("state: the camera stands "+s.aimErr+" units across the ground from where the case's cam or aim puts it (limit "+CAM_TOL+"; reframing moves only height) (T-6)");
  if(s.paperFocus!=null&&!(s.paperFocus<=FOCUS_PX)) f.push("state: the paper map's centred point is "+s.paperFocus+" px from the free rectangle's centre (limit "+FOCUS_PX+" px) (T-6)");
  const t=m.stateAfter;
  if(!t) f.push("state: not recorded after the case's measures (T-6)");
  else { const La=t.layers||{};
    if((reading&&La.confidence!==confWant)||La.routes||La.skeleton||t.confNone||t.skelDay) f.push("state after the case's measures: the layers not given back (confidence "+La.confidence+", routes "+La.routes+", skeleton "+La.skeleton+", whole day "+t.skelDay+", CONF.none "+t.confNone+") (T-6)");
    if(!Array.isArray(t.viewport)||t.viewport[0]!==spec.viewport[0]||t.viewport[1]!==spec.viewport[1]) f.push("state after the case's measures: the viewport is "+JSON.stringify(t.viewport)+", not the case's (T-6)"); }
  return f;
}
module.exports.expectState=expectState;

/* T-4: the harness's live blocks (real key presses and rendered sweeps after the cases) judged from the raw numbers they record
   (report.live), so a report read again by check-report.js is judged by today's limits. Before step 1 each block decided in harness.js and
   its result survived only as a sentence. A --selftest-only run (check:selftest) runs the self-test, the slider, Play and the 3E keys; the
   rendered sweeps (the dwell view, the light, the fog, the horizon) stay in check:visual. Under --legacy a block the build cannot run is
   listed in report.skipped instead */
function checkLive(live,opts){
  opts=opts||{}; const f=[], LIM=limits(opts.limits), legacy=!!opts.legacy, so=!!opts.selftestOnly;
  if(!live){ return legacy?[]:["the report records no live blocks (report.live; T-4): made by a harness before roadmap step 1"]; }
  const req=(k,what)=>{ if(!live[k]&&!legacy) f.push("live block not run: "+what+" (T-4, T-5)"); return !!live[k]; };
  /* Stage 8, implementation PR 8H (docs/STAGE8_SPEC.md sections 9.6 and 20.5): the phase's message (08:45's, by a real PageDown) shown and clear
     of the presentation switch and of every shown control, 0 px, at each of the nine sizes the harness measures, in Study and in Watch */
  if(req("toast","the phase's message clear of the presentation switch and the controls at every harness size (Stage 8, 8H)")){ const T=live.toast;
    if(!Array.isArray(T)||T.length!==18) f.push("the phase's message: "+(Array.isArray(T)?T.length:0)+" of the 18 cases (9 sizes, Study and Watch) measured");
    (Array.isArray(T)?T:[]).forEach(c=>{
      if(!c.on||c.text!==c.want||c.clock!==525) f.push("the phase's message at "+c.at+": "+(c.on?"":"not shown; ")+"text "+JSON.stringify(c.text)+" at "+c.clock+" (08:45's expected)");
      if(c.overlapSwitch>0||(c.others||[]).length) f.push("the phase's message at "+c.at+": over the presentation switch by "+c.overlapSwitch+" px"+((c.others||[]).length?", over "+c.others.map(o=>o.el+" by "+o.px+" px").join(", "):"")); }); }
  /* Stage 8, the follow-up 8I (the audit of 8H's build): the phase's message shown first, then the layout changed under it in both directions
     (Watch and Study, two window sizes, the Panels, the paper map, a phone turned and its Menu): at every read shown, 08:45's, 0 px over the
     switch and every shown control, and placed again since the change; unheld, it hides on flash()'s own timer, set once (no change sets it
     again or clears it) and never early, after being placed again for each change it lived through */
  if(req("toastLayout","the phase's message placed again under a layout's change, both directions, and its own lifetime (Stage 8, 8I)")){ const T=live.toastLayout||{}, C=Array.isArray(T.cases)?T.cases:[];
    if(C.length!==8) f.push("the phase's message under a layout's change: "+C.length+" of the 8 cases run");
    C.forEach(c=>{ const R=c.reads||[]; if(R.length!==3) f.push("the phase's message, "+c.name+": "+R.length+" of 3 reads (shown, then two changes)");
      R.forEach((r,i)=>{ const at=c.name+", "+r.step;
        if(!r.on||r.text!==r.want||r.clock!==525) f.push("the phase's message, "+at+": "+(r.on?"":"not shown; ")+"text "+JSON.stringify(r.text)+" at "+r.clock+" (08:45's expected)");
        if(r.overlapSwitch>0||(r.others||[]).length) f.push("the phase's message, "+at+": over the presentation switch by "+r.overlapSwitch+" px"+((r.others||[]).length?", over "+r.others.map(o=>o.el+" by "+o.px+" px").join(", "):""));
        if(i>0&&!(r.placed>R[i-1].placed)) f.push("the phase's message, "+at+": not placed again after the change (TOAST.placed "+R[i-1].placed+" to "+r.placed+")"); }); });
    const L=T.life||{};
    if(L.set!==1) f.push("the phase's message's lifetime, unheld: flash()'s 3.4 s timer set "+(L.set||0)+" times (once expected: a layout's change must not set it again)");
    if(L.cleared) f.push("the phase's message's lifetime, unheld: its timer cleared "+L.cleared+" times while it showed");
    if(!L.off) f.push("the phase's message's lifetime, unheld: not hidden within 60 s of the changes");
    else { if(!(L.lifeMs>=L.expected-2)) f.push("the phase's message's lifetime, unheld: hidden "+L.lifeMs+" ms after its timer was set, before flash()'s "+L.expected);
      if(!L.timerKept) f.push("the phase's message's lifetime, unheld: hidden by another timer than the one set as it showed"); }
    const R=L.reads||[]; if(!R.some(r=>r.onAtChange)) f.push("the phase's message's lifetime, unheld: no layout's change made while it showed (the case proves nothing)");
    R.forEach(r=>{ if(r.onAtChange&&!(r.placed>r.placedBefore)) f.push("the phase's message, unheld, "+r.step+": changed while it showed and not placed again");
      if(r.on&&(r.overlapSwitch>0||(r.others||[]).length)) f.push("the phase's message, unheld, "+r.step+": over the presentation switch by "+r.overlapSwitch+" px"+((r.others||[]).length?", over "+r.others.map(o=>o.el+" by "+o.px+" px").join(", "):"")); }); }
  /* UI/UX roadmap step 2 (the owner's decision of 15 November 2026): the Landscape's label tiers as rendered, in check:visual (TIER_VIEWS). Until
     step 2 this block held decision 263 (a)'s far plate (every far name on the lighter plate), which the tiers supersede */
  if(!so&&req("tiers","the Landscape's label tiers as rendered in the low views, the fog, the light, selected, focused, a reading, a phone, with counters (UI/UX roadmap step 2)")) checkTiers(live.tiers).forEach(x=>f.push(x));
  /* Stage 8, 8H (docs/FINAL_AUDIT.md A-6): the focus ring as drawn, on Play reached by real Tab presses: focused and :focus-visible, a solid
     outline in the theme's accent, and on each of its four sides 2 or 3 pixels of the ring's colour in the screenshot (2 px drawn; a third where
     its edge falls between pixels) */
  if(req("ring","the focus ring on a control reached by real Tab presses, read on a screenshot (Stage 8, 8H, A-6)")){ const G=live.ring, R=G.runs||{};
    if(!G.focused||!G.fv) f.push("the focus ring: Play "+(G.focused?"focused but not :focus-visible":"not reached")+" after "+G.tabs+" Tab presses");
    if(G.style!=="solid"||(G.accent&&G.color!==G.accent)) f.push("the focus ring: "+G.style+" "+G.color+", the accent "+G.accent+" expected");
    ["top","right","bottom","left"].forEach(k=>{ if(!(R[k]>=2&&R[k]<=3)) f.push("the focus ring: "+(R[k]||0)+" px of its colour beside Play's "+k+" side (2 expected)"); }); }
  const hm=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.round(t%60)).padStart(2,"0");
  if(req("slider","the slider and an event marker by real key presses (Stage 3C)")){ const S=live.slider;
    if(!Array.isArray(S.keys)||S.keys.length!==8) f.push("the slider by real key presses: "+(S.keys?S.keys.length:0)+" of 8 keys recorded");
    (S.keys||[]).forEach(k=>{ if(!(Math.abs(k.clock-k.want)<=1e-6)||k.aria!==String(Math.round(k.clock))) f.push("the slider by real key presses: "+k.key+" gave "+k.clock+" (want "+k.want+"), aria-valuenow "+k.aria); });
    if(!S.valuetext||S.valuetext.t!==S.valuetext.want) f.push("the slider's aria-valuetext "+JSON.stringify(S.valuetext&&S.valuetext.t)+", want "+JSON.stringify(S.valuetext&&S.valuetext.want));
    const E=S.marker||{}; if(!E.id||!(Math.abs(E.clock-E.mid)<=1e-6)||E.sel!=="e:"+E.id) f.push("an event marker by real key presses: "+JSON.stringify(E)); }
  if(req("play","Play by a real key press (Stage 4D)")){ const P=live.play;
    if(!P.playing||P.speed!==0.5||P.pressed!=="0.5"||!(P.clock>730)||P.after) f.push("Play by a real key press: playing "+P.playing+" at "+P.speed+"x (pressed "+P.pressed+"), clock 12:10 -> "+P.clock+"; Space again: playing "+P.after); }
  if(req("keys3E","Space, Enter, the arrows, Ctrl+C and the \"?\" overlay by real key presses (Stage 3E)")){ const K=live.keys3E;
    if(!(K.space2&&K.space2.speed===2&&!K.space2.playing)) f.push("keys by real key presses: Space on a speed button: "+JSON.stringify(K.space2));
    if(!(K.enter4&&K.enter4.speed===4&&!K.enter4.playing)) f.push("keys by real key presses: Enter on a speed button: "+JSON.stringify(K.enter4));
    if(!(K.arrows&&K.arrows.clock===600)) f.push("keys by real key presses: the arrows on a focused button stepped the clock to "+(K.arrows&&K.arrows.clock));
    if(!(K.ctrlC&&K.ctrlC.c0===K.ctrlC.c1)) f.push("keys by real key presses: Ctrl+C toggled the contours");
    /* roadmap step 3 (decision 134): the shortcuts switch is the overlay's second stop: Tab from its close reaches the switch, the list, and the close */
    /* an archived build (--legacy) without the switch keeps the two-stop cycle */
    const H=K.help||{}, sw=!!live.shortcuts||!legacy, seqOK=sw?(H.h2==="help-keys"&&H.h3==="help-body"&&H.h3b==="help-close"):(H.h2==="help-body"&&H.h3==="help-close");
    if(!(H.h1&&H.h1.open&&H.h1.focus==="help-close"&&seqOK&&H.h4&&!H.h4.open&&H.h4.focus==="tourbtn"))
      f.push("keys by real key presses: the overlay's focus: "+JSON.stringify(H)); }
  /* roadmap step 6 item 3 Part B (decisions 223-225): the phone layout on the self-test's page narrowed to 390 x 844 (harness.js's phone block) */
  if(req("phone","the phone layout at 390 x 844 by real clicks and keys (roadmap step 6 item 3, decisions 223-225)")){ const P=live.phone, bad=w=>f.push("the phone layout: "+w);
    const S=P.start||{}, vh=S.vh||844, under=(x,lim)=>!!x&&x.shown&&x.h<=lim*vh+0.5, above=x=>!!x&&!!S.tb&&x.bottom<=S.tb.top+0.5;
    if(!S.phone||!S.menuBtn||!S.menuBtn.shown||(S.tools&&S.tools.shown)||S.menu) bad("at 390 px the Menu is not the tools' one button: "+JSON.stringify({phone:S.phone,menuBtn:S.menuBtn,tools:S.tools}));
    const M=P.menuOpen||{}; if(!M.menu||M.exp!=="true"||!(M.tools&&M.tools.shown)||!M.vmInTools||!M.focusInTools) bad("the Menu opened: "+JSON.stringify({menu:M.menu,exp:M.exp,vmInTools:M.vmInTools,focus:M.focus}));
    const E=P.menuEsc||{}; if(E.menu||E.exp!=="false"||E.focus!=="menubtn") bad("Esc on the Menu: open "+E.menu+", focus "+E.focus+" (want closed, focus on the Menu)");
    const T=P.menuTool||{}; if(T.menu||!T.layers) bad("a tool's press did not close the Menu and act: menu "+T.menu+", Layers "+T.layers);
    const G=P.sheet||{}; if(!G.sheet||G.grip!=="true"||!(G.phlist&&G.phlist.shown)||!under(G.dispatch,0.62)||!above(G.dispatch)) bad("the dispatch sheet opened by its grip: "+JSON.stringify({sheet:G.sheet,grip:G.grip,phlist:G.phlist,dispatch:G.dispatch}));
    const F=P.phase||{}; if(F.phase!==3||!F.cur||F.sheet) bad("a phase pressed in the sheet's list: phase "+F.phase+", current "+F.cur+", the sheet folded "+!F.sheet+" (want the fourth, folded)");
    const A2=P.sheetAgain||{}; if(!A2.sheet||A2.grip!=="true") bad("the grip did not open the folded sheet again: "+JSON.stringify({sheet:A2.sheet,grip:A2.grip}));
    const C=P.sheetClosed||{}; if(C.sheet||C.grip!=="false"||(C.phlist&&C.phlist.shown)||!under(C.dispatch,0.34)) bad("the dispatch sheet closed: "+JSON.stringify({sheet:C.sheet,phlist:C.phlist,dispatch:C.dispatch}));
    const sp=(P.speeds||[]).map(x=>x.speed); if(sp.join()!=="1,2,4,0.5"||!(P.speeds||[]).every(x=>/^Playback speed /.test(x.name||""))) bad("the speed button: "+JSON.stringify(P.speeds));
    const D=P.dossier||{}; if(!under(D.drawer,0.55)||!above(D.drawer)||(D.dispatch&&D.dispatch.shown)) bad("the dossier sheet: "+JSON.stringify({drawer:D.drawer,dispatch:D.dispatch}));
    const R=P.rail||{}; if(!under(R.rail,0.6)||!above(R.rail)||R.railInert||(R.dispatch&&R.dispatch.shown)) bad("the rail sheet: "+JSON.stringify({rail:R.rail,inert:R.railInert,dispatch:R.dispatch}));
    const RD=P.railDossier||{}; if(!(RD.drawer&&RD.drawer.shown)||(RD.rail&&RD.rail.shown)||!RD.railInert) bad("the rail under a dossier is not given way and inert: "+JSON.stringify({rail:RD.rail,inert:RD.railInert}));
    const RC=P.railClosed||{}; if((RC.rail&&RC.rail.shown)||!RC.railInert) bad("the rail's close button did not close it: "+JSON.stringify({rail:RC.rail,inert:RC.railInert}));
    const K=P.card||{}; if(!under(K.card,0.5)||!above(K.card)) bad("the first card is not a sheet within half the height above the timeline: "+JSON.stringify(K.card));
    const B=P.back||{}; if(B.phone||B.menu||B.sheet||B.vmInTools||(B.menuBtn&&B.menuBtn.shown)) bad("given back its size, the phone layout stays: "+JSON.stringify({phone:B.phone,menu:B.menu,sheet:B.sheet,vmInTools:B.vmInTools})); }
  if(req("narrow","the window narrowed below 1080 px, then 2 and Esc by real key presses (roadmap step 3, SW-2, SW-3)")){ const N=live.narrow, by={};
    (N||[]).forEach(r=>{ by[r.at]=r; if(r.over) f.push("narrow layout: the rail over the dispatch card ("+r.at+", "+r.w+" px)"); });
    const n1=by["narrowed to 1000"], n2=by["2, Esc"], n3=by["700"], nw=by["widened back to 1280"];
    if(!nw||!nw.docked||!nw.railShown||nw.railInert) f.push("narrow layout: widened back to 1280 px the docked rail is not shown and usable: "+JSON.stringify(nw));
    if(!n1||n1.docked||n1.railShown||!n1.railInert||!n1.dispatchShown) f.push("narrow layout: narrowed to 1000 px the rail is not hidden and inert with the card shown: "+JSON.stringify(n1));
    if(!n2||!n2.railShown||n2.railInert||!n2.dispatchShown) f.push("narrow layout: after 2 and Esc the rail and the card are not both shown: "+JSON.stringify(n2));
    if(!n3||!n3.railShown||n3.dispatchShown) f.push("narrow layout: at 700 px the card did not give way to the shown rail: "+JSON.stringify(n3));
    if(n3&&n3.cap&&!(n3.cap.both&&n3.cap.both.ok)) f.push("narrow layout: at 700 px in Watch, with both readings due, the caption draws one cut (decision 159): "+JSON.stringify(n3.cap.both));
    if(!n3||!n3.cap||n3.cap.der!==true||n3.cap.pres!=="study"||n3.cap.hd) f.push("narrow layout: at 700 px in Study the dispatch card does not show the plateau reading whole (decision 174): "+JSON.stringify(n3&&n3.cap));
    /* decision 164 (roadmap step 3): the Panels button, on a build that has it */
    const np=by["panels"]; if(np){ const P=np.pb;
      if(!(P.closed.shown&&P.closed.exp==="false"&&!P.closed.rail&&P.closed.inert)) f.push("narrow layout: the Panels button at 1000 px, the rail closed: "+JSON.stringify(P.closed));
      if(!(P.opened.exp==="true"&&P.opened.rail&&!P.opened.inert&&P.opened.onTab===true)) f.push("narrow layout: the Panels button did not open the rail with focus on its tab: "+JSON.stringify(P.opened));
      if(!(P.reclosed.exp==="false"&&!P.reclosed.rail&&P.reclosed.inert)) f.push("narrow layout: the Panels button did not close the rail: "+JSON.stringify(P.reclosed));
      if(!(P.back.focus==="panelsbtn"&&!P.back.rail)) f.push("narrow layout: closing the rail with focus in it did not hand focus to the Panels button: "+JSON.stringify(P.back));
      if(P.docked.shown) f.push("narrow layout: the Panels button shown at 1280 px (docked)"); }
    else if(live.shortcuts) f.push("narrow layout: the Panels button (decision 164) not reported");
    /* decision 165 (roadmap step 3): a build with the stop is one whose narrow block reports it */
    const nd=by["dossier at 1000"]; if(!nd||nd.docked||!nd.open||!(nd.bottom<=nd.tbTop+0.5)) f.push("narrow layout: at 1000 px the open dossier reaches over the timeline: "+JSON.stringify(nd));
    /* the final audits' Stage 5, WP-08 (CL-MAP-13): the rail hidden at 1000 px, an open dossier, and no dispatch card standing beside it */
    if(!opts.legacy){ const nh=by["dossier at 1000, rail hidden"];
      if(!nh||nh.docked||!nh.open||nh.rail||nh.card) f.push("narrow layout: at 1000 px with the rail hidden the dispatch card stands beside the open dossier (CL-MAP-13): "+JSON.stringify(nh));
      /* CL-MAP-04: at 1000 px, the key hidden, one north: the timeline's */
      if(!nh||!Array.isArray(nh.roses)||nh.roses.length!==1||nh.roses[0]!=="tb-rose-needle") f.push("narrow layout: at 1000 px no north shown but the timeline's, or more than one (CL-MAP-04): "+JSON.stringify(nh&&nh.roses)); }
    /* the final audits' Stage 6, WP-09 (CL-UX-18): at 800 x 450 with the Panels open, the tools and the dispatch card both shown, not overlapping */
    if(!opts.legacy){ const n8=by["800x450 panels"];
      /* where the tools stand behind the Menu (the December 2026 roadmap's PR 5, the owner's word of 25 December 2026): the same, asked of the Menu's button and of the tools it opens */
      const M8=n8&&n8.menu, ov=(a,b)=>!!a&&!!b&&Math.min(a[2],b[2])>Math.max(a[0],b[0])+0.5&&Math.min(a[3],b[3])>Math.max(a[1],b[1])+0.5;
      if(M8){ const s=M8.shut, o=M8.open, e=M8.end;
        if(n8.docked||!n8.rail||!s||!s.menu||!s.card||s.tools||ov(s.menu,s.card)||ov(s.menu,s.rail)||!o||!o.tools||!o.card||!(o.n>=9)||o.under.length||ov(o.tools,o.card)||ov(o.tools,o.rail)||ov(o.tools,o.bar)||o.tools[0]<0||o.tools[1]<0||o.tools[2]>o.w||o.tools[3]>o.h||!e||e.tools||!e.card)
          f.push("narrow layout: at 800 x 450 with the Panels open the Menu's button or the tools it opens stand over the dispatch card, the rail or the timeline, or are not all shown (CL-UX-18): "+JSON.stringify(n8)); }
      else if(!n8||n8.docked||!n8.rail||!n8.tools||!n8.card||n8.over) f.push("narrow layout: at 800 x 450 with the Panels open the tools and the dispatch card overlap or are not both shown (CL-UX-18): "+JSON.stringify(n8)); }
    /* the final audits' Stage 5, WP-08 (CL-MAP-06; CAPTION below): the caption at three widths, in Study and Watch, at four clocks */
    if(!opts.legacy){ const nc=by["caption"], C=(nc&&nc.caps)||[], want=CAPTION.SIZES.length*2*CAPTION.CLOCKS.length;
      if(C.length!==want) f.push("the caption (CL-MAP-06): "+C.length+" of its "+want+" reads made");
      C.forEach(r=>{ const at=r.w+"x"+r.h+" "+r.pres+" "+r.clock, sh=r.parts.filter(p=>p.shown), b=[];
        sh.forEach(p=>{ if(p.kind==="reading"&&p.cut) b.push("a derived reading drawn cut (decision 159)");
          else if(p.cut&&p.w<CAPTION.MIN_PX) b.push("the "+p.kind+" drawn cut to "+p.w+" px (a fragment; at least "+CAPTION.MIN_PX+")"); });
        if(!sh.length) b.push("nothing shown");
        const q=r.seq.split(",").filter(Boolean); q.forEach((x,i)=>{ if(x==="sep"&&(i===0||i===q.length-1||q[i+1]==="sep")) b.push("a separator "+(i===0?"first":i===q.length-1?"last":"beside another")); });
        /* where the caption shows the readings, the act and the phase give way first: the first part given way in decision 159's order would not
           stand in their room (whole, its names no fragment) */
        const X=r.room; if(r.readings&&X&&!X.over&&!X.readingCut&&!X.names.some(n=>n.cut&&n.w<CAPTION.MIN_PX))
          b.push("the act or the phase shown where the "+X.kind+" given way would stand in their room (the caption shows the readings)");
        if(b.length) f.push("the caption (CL-MAP-06) at "+at+": "+[...new Set(b)].join("; ")+" "+JSON.stringify(r.parts)); }); } }
  if(req("rmLive","the reduced-motion preference turned on and off while the page is open (roadmap step 3, S-6)")){ const R=live.rmLive;
    const z=d=>String(d||"").split(",").every(x=>/^\s*0s\s*$/.test(x));
    if(!(R.on&&R.on.rm===true&&z(R.on.rail)&&R.off&&R.off.rm===false&&!z(R.off.rail))) f.push("reduced motion while the page is open: "+JSON.stringify(R)); }
  if(req("shortcuts","the single-key shortcuts switch by real key presses (roadmap step 3, decision 134)")){ const S=live.shortcuts;
    if(!(S.onSwitch==="help-keys"&&S.off&&S.off.on===false&&S.off.pressed==="false"&&S.closed&&!S.closed.open&&S.closed.focus==="helpbtn"&&S.same===true&&S.space===true))
      f.push("the shortcuts switch by real key presses: "+JSON.stringify(S)); }
  /* Stage 8, implementation PR 8A (decision 251; docs/STAGE8_SPEC.md section 9.3): the timeline's tips by real keys, a real mouse and a real tap
     (harness.js "tips"): a tip shown on a keyboard focus and a mouse's hover, never after a tap; gone when its element is activated (Enter, a
     click, a tap), one Esc then closing the dossier; back with a new focus or a new hover; Esc on a shown tip hides it and does nothing else;
     with a marker focused, a hover over another shows that one's, and leaving it the focused one's again */
  /* UI/UX roadmap step 1 (UA-05, UA-06, UA-12, UA-13, UA-17): the live block "ux1" by real input (tools/visual/ux1.js), judged by checkUx1 (below) */
  if(req("ux1","the map key and the timeline under real input (UI/UX roadmap step 1)")) checkUx1(live.ux1,so).forEach(x=>f.push(x));
  /* UI/UX roadmap step 2 (UA-01, UA-15): the live block "ux2" (tools/visual/ux2.js), judged by checkUx2 (below) */
  if(req("ux2","the Landscape's label tiers and Watch's set while the clock plays (UI/UX roadmap step 2)")) checkUx2(live.ux2,so).forEach(x=>f.push(x));
  /* UI/UX roadmap step 3 (UA-02): the live block "ux3" (tools/visual/ux3.js), who moves the camera, judged by checkUx3 (below) */
  if(req("ux3","who moves the camera: Play's stops, the seeks and the deliberate moves by real input (UI/UX roadmap step 3)")) checkUx3(live.ux3,so).forEach(x=>f.push(x));
  /* the December 2026 audit's MA-23: the live block "tabtour" (tools/visual/tabtour.js) */
  if(req("tabtour","the Tab key twice round: the page's body never focused while the document is, every stop shown (MA-23)")) require("./tabtour.js").judge(live.tabtour).forEach(x=>f.push(x));
  /* UI/UX roadmap step 4 (UA-03, UA-04): the live block "ux4" (tools/visual/ux4.js), the first frame, judged by checkUx4 (below) */
  if(req("ux4","the first frame: the welcome, its focus and ways out, the key's grades on screen in every layout (UI/UX roadmap step 4)")) checkUx4(live.ux4,so).forEach(x=>f.push(x));
  /* the December 2026 audit's MA-18: the live block "opencard" (tools/visual/opencard.js) */
  if(req("opencard","no opening step's card over a formation the step names, at three docked sizes; below 1080 px where it was (MA-18)")) require("./opencard.js").judge(live.opencard).forEach(x=>f.push(x));
  /* UI/UX roadmap step 5 (UA-08): the live block "ux5" (tools/visual/ux5.js), the paper plate, judged by checkUx5 (below) */
  if(req("ux5","the paper plate as entered by real clicks: the neatline, the counters inside it, the twelve villages, the cartouche; down and back; the phone (UI/UX roadmap step 5)")) checkUx5(live.ux5,so).forEach(x=>f.push(x));
  /* the December 2026 roadmap's PR 4 (MA-16, MA-32): the live block "paperframe" (tools/visual/paperframe.js) */
  if(req("paperframe","the paper map framed on the battle, at three sizes, by real input: its places, its scale, its names hour by hour, the way back to the whole sheet; the phone (MA-16, MA-32)")) require("./paperframe.js").judge(live.paperframe,so).forEach(x=>f.push(x));
  /* the December 2026 roadmap's PR 5, part 1 (MA-19, UA-07): the live block "smallwin" (tools/visual/smallwin.js) */
  if(req("smallwin","the small windows, 721 to 1079 by 431 to 600 px: the map's share, the sheet, the Menu, each feature's presses, every panel, every edge crossed while it plays (MA-19)")) require("./smallwin.js").judge(live.smallwin).forEach(x=>f.push(x));
  /* the December 2026 audit's MA-05 and MA-17: the live block "trail" (tools/visual/trail.js) */
  if(req("trail","from a formation to its source and back: the day-track in the first screen, its anchors, the way back, the links, every plotted position's basis (MA-05, MA-17)")) require("./trail.js").judge(live.trail).forEach(x=>f.push(x));
  /* the December 2026 audit's MA-23: the live block "nowtab" (tools/visual/nowtab.js) */
  if(req("nowtab","the Now tab begins with the phase: the title within 150 px of the tab bar at 1280 x 720 at every phase (MA-23)")) require("./nowtab.js").judge(live.nowtab).forEach(x=>f.push(x));
  /* the December 2026 roadmap's PR 5, parts 2 to 4 (MA-20, UA-14): the live block "phonemap" (tools/visual/phonemap.js) */
  if(req("phonemap","a phone's map, upright and sideways: the counters' cover at three hours on both maps, their names by the rule, one event's words at a time, each mark's tap, the readings, the focus, the hover, the phone turned while it plays (MA-20)")) require("./phonemap.js").judge(live.phonemap).forEach(x=>f.push(x));
  /* the December 2026 roadmap's PR 6 (MA-13): the live block "eyes" (tools/visual/eyes.js) */
  if(req("eyes","\"Whose eyes?\" every five minutes under each reading, on a desktop's three maps and a phone's: no label, glyph, name, press, named formation, move of Follow or row of \"What changed\" tells of what it does not know (MA-13)")) require("./eyes.js").judge(live.eyes).forEach(x=>f.push(x));
  if(req("tips","the timeline's tips by real keys, mouse and touch (Stage 8, implementation PR 8A, decision 251)")){ const T=live.tips, b=[];
    const is=(o,k)=>!!(o&&o.tip&&o.tip===o[k]), none=o=>!!(o&&o.tip===null);
    if(!is(T.focus,"focusTip")) b.push("Tab to a marker showed no tip");
    if(!(none(T.enter)&&/^e:/.test(T.enter.sel||""))) b.push("Enter on it: the dossier not opened, or its tip kept");
    if(!(none(T.esc)&&T.esc.sel===null)) b.push("one Esc after it: the dossier not closed, or a tip shown");
    if(!is(T.refocus,"focusTip")) b.push("a new focus showed no tip");
    if(!(none(T.escTip)&&T.escTip.sel===null&&T.refocus&&T.escTip.focusTip===T.refocus.focusTip)) b.push("Esc on a shown tip did more than hide it");
    if(!is(T.hover,"want")) b.push("a mouse over a phase showed no tip");
    if(!none(T.click)) b.push("its click kept the tip");
    if(!none(T.away)) b.push("a tip shown with the pointer away after the click");
    if(!is(T.back,"want")) b.push("the mouse back over the phase showed no tip");
    if(!is(T.mixFocus,"focusTip")||!is(T.mixHover,"want")) b.push("with a marker focused, a hover over another did not show that one's");
    if(!(T.mixLeave&&T.mixLeave.tip&&T.mixLeave.tip===T.mixLeave.focusTip)) b.push("leaving it, the focused marker's tip not shown again");
    if(!(none(T.mixEnter)&&/^e:/.test(T.mixEnter.sel||""))) b.push("Enter on the focused marker kept the tip or opened no dossier");
    if(!(none(T.tap1)&&T.tap1.drawer===true&&none(T.tap3))) b.push("a tap on a phone showed a tip or opened no dossier");
    if(b.length) f.push("the timeline's tips by real input: "+b.join("; ")+" "+JSON.stringify(T).slice(0,700)); }
  if(req("motion","the map layer in motion: the 16 motions, the four by real input and two with a selection (Stage 8, implementation PR 8C, decision 240 (a))")){
    const R=live.motion.runs||[], base=R.filter(r=>!r.real&&!r.point&&!r.select&&!r.reading&&!r.touch), real=R.filter(r=>r.real), point=R.filter(r=>r.point), b=[], sum=k=>base.reduce((s,r)=>s+r[k],0);
    if(base.length!==16) b.push(base.length+" of the 16 motions run");
    if(real.length!==(so?2:4)) b.push(real.length+" of the "+(so?"two":"four")+" motions by real input run"+(so?" (the self-test's page: the right-button drag and the paper map's wheel)":""));
    /* Stage 8, the integration pass (question 267): each run by real input beside its twin with the pointer (motion.js blockRuns) */
    if(point.length!==real.length||real.some(r=>!point.some(p=>p.id===r.id))) b.push(point.length+" twins with the pointer for the "+real.length+" runs by real input");
    if(R.filter(r=>r.select).length!==2) b.push(R.filter(r=>r.select).length+" of the two motions with a selection run");
    if(R.filter(r=>r.reading).length!==3||R.filter(r=>r.touch).length!==1) b.push(R.filter(r=>r.reading).length+" of the three motions under a reading and "+R.filter(r=>r.touch).length+" of the one by a finger run");
    const T={jumps:sum("jumps"), pops:sum("pops"), flicker:sum("flicker"), lod:sum("lod")};
    if(!(T.jumps<=MOTION.JUMPS)) b.push("jumps "+T.jumps+" over the 16 motions (limit "+MOTION.JUMPS+")");
    if(!(T.pops<=MOTION.POPS)) b.push("pops "+T.pops+" (limit "+MOTION.POPS+")");
    if(!(T.flicker<=MOTION.FLICKER)) b.push("flickers "+T.flicker+" (limit "+MOTION.FLICKER+")");
    if(!(T.lod<=MOTION.LOD)) b.push("level-of-detail switches "+T.lod+" (limit "+MOTION.LOD+")");
    /* decision 257 (b): every driven run's formations' visibility at least the baseline's; a run by real input within a frame of its twin's
       (since the integration pass its twin with the pointer: the same input) */
    const keyOf=r=>r.key||(r.id+(r.real?"+real":"")+(r.point?"+point":"")+(r.select?"+sel":"")+(r.reading?"+"+r.reading:"")+(r.touch?"+touch":""));
    const driven=R.filter(r=>!r.real), seen=new Set(driven.map(keyOf));
    /* a twin with the pointer runs only beside its run by real input: two of the four on the self-test's page */
    Object.keys(MOTION.VIS).forEach(k=>{ if(seen.has(k)||(/\+point$/.test(k)&&!real.some(r=>r.id+"+point"===k))) return; b.push("the visibility baseline "+k+" names no run of the block"); });
    R.forEach(r=>{ const k=keyOf(r), tw=r.real?point.find(x=>x.id===r.id):null;
      const vb=r.real?(tw&&tw.track?[tw.track.on,tw.track.inView,tw.track.longestMs]:null):MOTION.VIS[k];
      motionVis(r,vb,r.real?(tw||{}):null).forEach(x=>b.push(k+": "+x)); });
    R.forEach(r=>{ const nm=r.id+(r.real?" by real input":"")+(r.point?" with the pointer":"")+(r.select?" with "+r.select+" selected":"")+(r.reading?" under the "+r.reading+" reading":"")+(r.touch?" by a finger":"");
      if(r.unknownDrawn) b.push(nm+": "+r.unknownDrawn+" item-frames drawn whose formation the reading does not know");
      if(r.overlapFrames) b.push(nm+": "+r.overlapFrames+" frames with drawn items overlapping");
      if(r.keepHidden) b.push(nm+": a never-dropped item hidden in view "+r.keepHidden+" times ("+(r.keepHiddenKeys||[]).join(", ")+")");
      if(r.remnantBad) b.push(nm+": "+r.remnantBad+" remnants out of rule");
      if(!(r.moving>0)) b.push(nm+": no frame read as moving");
      if(r.kind!=="play"&&r.end!=="idle") b.push(nm+": the view not idle at rest after the motion ("+r.end+")"); });
    /* each run by real input against its twin with the pointer (the integration pass; until then the 16's run, which has no pointer): the same
       formation hovered as the pointer arrives, and every count within REAL_TOL of the twin's (unchanged) */
    real.forEach(r=>{ const t=point.find(x=>x.id===r.id); if(!t){ b.push(r.id+" by real input: no twin with the pointer"); return; }
      if((r.hover||null)!==(t.hover||null)) b.push(r.id+" by real input: its pointer hovers "+(r.hover||"nothing")+", its twin's "+(t.hover||"nothing"));
      ["jumps","pops","flicker","lod"].forEach(k=>{ const tol=Math.max(MOTION.REAL_TOL.abs,MOTION.REAL_TOL.rel*t[k]);
        if(Math.abs(r[k]-t[k])>tol) b.push(r.id+" by real input: "+k+" "+r[k]+", its twin with the pointer driven in the page "+t[k]+" (tolerance "+tol+")"); }); });
    /* each twin with the pointer against the 16's run: where its pointer hovers nothing, the same run in every count and in its formations'
       visibility (the pointer's arrival and departure change nothing else); where it hovers a formation, the hover (decision 39) is named in
       the run and the difference is the protected formation's */
    point.forEach(p=>{ const s=base.find(x=>x.id===p.id); if(!s){ b.push(p.id+" with the pointer: no run of the 16"); return; }
      if(p.hover===undefined) b.push(p.id+" with the pointer: what its pointer hovers not recorded");
      else if(p.hover===null){ const d=["jumps","pops","flicker","lod","overlapFrames","heldFrames"].filter(k=>p[k]!==s[k]).concat(["on","inView","longestMs"].filter(k=>!p.track||!s.track||p.track[k]!==s.track[k]).map(k=>"formations' "+k));
        if(d.length) b.push(p.id+" with the pointer hovering nothing differs from the 16's run in "+d.join(", ")); } });
    /* the final audits' Stage 5, WP-07 (MOTION.LONG above): the long Play runs */
    if(!legacy){ const LG=live.motion.long||[], ML=MOTION.LONG;
      ML.RUNS.forEach(id=>{ if(!LG.some(r=>r.id===id)) b.push("the long Play run "+id+" not run (WP-07, CL-TEST-02)"); });
      LG.forEach(r=>{ const over=(r.forms||[]).filter(x=>x.playInView>=ML.MIN_FRAMES&&x.longestMin>ML.GAP_MIN);
        if(!(r.playFrames>0)) b.push("long Play "+r.id+": no frame played");
        if(over.length) b.push("long Play "+r.id+": "+over.map(x=>x.id+" hidden by the layout for "+x.longestMin+" battle minutes").join(", ")+" (at most "+ML.GAP_MIN+")");
        if(ML.EV_RUNS.includes(r.id)&&!(r.evShare>=ML.EV_SHARE)) b.push("long Play "+r.id+": the formations a live event names drawn in "+r.evDrawn+" of "+r.evInView+" frames ("+r.evShare+"; at least "+ML.EV_SHARE+")");
        if(r.keepHidden) b.push("long Play "+r.id+": a never-dropped item hidden in view "+r.keepHidden+" times ("+(r.keepHiddenKeys||[]).join(", ")+")");
        if(r.overlapFrames) b.push("long Play "+r.id+": "+r.overlapFrames+" frames with drawn items overlapping");
        if(r.unknownDrawn) b.push("long Play "+r.id+": "+r.unknownDrawn+" item-frames drawn whose formation the reading does not know"); }); }
    if(b.length) f.push("the map layer in motion (decision 240 (a)): "+b.join("; ")+" "+JSON.stringify(T)); }
  if(so) return f;
  /* Stage 8, implementation PR 8D (CULLMOTION above) */
  if(req("cull","culling in motion: the sequences compared with and without it (Stage 8, implementation PR 8D, decision 249 (a))")){
    const R=live.cull.runs||[], land=R.filter(r=>!r.device), ph=R.filter(r=>r.device), b=[];
    if(land.length!==CULLMOTION.SEQS||ph.length!==CULLMOTION.PHONE) b.push(land.length+" of the "+CULLMOTION.SEQS+" sequences and "+ph.length+" of the "+CULLMOTION.PHONE+" on the phone run");
    R.forEach(r=>{ const nm=r.label;
      if(!(r.judged>0)||!(r.compared>0)) b.push(nm+": "+r.judged+" frames judged, "+r.compared+" compared (none drawn)");
      if(r.inView) b.push(nm+": "+r.inView+" frames with a culled mesh whose instance is in view ("+(r.bad||[]).slice(0,2).join("; ")+")");
      if(r.px) b.push(nm+": "+r.px+" pixels differ from the frames drawn without culling ("+(r.bad||[]).slice(0,2).join("; ")+")"); });
    const edges=R.filter(r=>/leaving the view by each edge/.test(r.label)), sun=R.find(r=>/a low sun/.test(r.label)), ctx=R.find(r=>r.ctx);
    if(!edges.length||edges.some(r=>!(r.toggles>0))) b.push("a formation taken out of the view by each edge: a sequence with no mesh changing between culled and drawn ("+edges.map(r=>r.toggles).join(", ")+")");
    if(!sun||!(sun.shadowOnly>0)) b.push("the low sun's sequence draws no mesh out of view in the shadow pass ("+(sun?sun.shadowOnly:"not run")+")");
    if(!ctx||!(ctx.judged>0)) b.push("no frame drawn after the context's restore");
    ph.forEach(r=>{ if(!r.lowTier||r.shadow) b.push(r.label+": lowTier "+r.lowTier+", shadow "+r.shadow+" (want lowTier without a shadow pass)"); });
    land.forEach(r=>{ if(r.lowTier||!r.shadow) b.push(r.label+": lowTier "+r.lowTier+", shadow "+r.shadow+" (want the desktop's tier with its shadow pass: the shadow boundary is the block's)"); });
    if(b.length) f.push("culling in motion (decision 249 (a)): "+b.join("; ")); }
  if(req("dwell","the Watch view held in a dwell (Stage 4D)")){ const D=live.dwell, lim=LIM.DROP_LIMIT["pratzen-low"];
    if(D.E!==540||!(D.solid<=SOLID_BLACK)||(D.belowAA||[]).length||!(D.dropped<=lim)||!D.cap||!(D.lit>=1))
      f.push("the Watch view in a dwell: at "+(D.E!=null?hm(D.E):"-")+" ("+(D.ev||[]).join(", ")+"): solid "+(100*D.solid).toFixed(3)+"%, below AA "+(D.belowAA||[]).length+", drops "+D.dropped+" (limit "+lim+"), caption "+JSON.stringify(D.cap)+", "+D.lit+" marker lit"); }
  if(req("light","the day's light (Stage 4B)")){
    if(!legacy&&live.light.length!==LIGHT_SWEEP.length) f.push("the day's light: "+live.light.length+" of "+LIGHT_SWEEP.length+" views rendered");
    live.light.forEach(L=>{ if(!(L.solid<=SOLID_BLACK)) f.push("the day's light: "+L.tag+": solid near-black regions cover "+(100*L.solid).toFixed(3)+"% of the map ("+L.blocks+" blocks; limit 0.05%)"); }); }
  if(req("fog","the valley fog's hours (Stage 4C)")){
    if(!legacy&&live.fog.length!==FOG_VIEWS.length) f.push("the valley fog: "+live.fog.length+" of "+FOG_VIEWS.length+" views rendered");
    live.fog.forEach(F=>{ const lim=LIM.DROP_LIMIT[F.name];
      if(!(F.solid<=SOLID_BLACK)) f.push("the valley fog: "+F.tag+": solid near-black "+(100*F.solid).toFixed(3)+"%");
      if((F.belowAA||[]).length) f.push("the valley fog: "+F.tag+": "+F.belowAA.length+" map texts below AA: "+F.belowAA.slice(0,3).join("; "));
      if(!(F.dropped<=lim)) f.push("the valley fog: "+F.tag+": "+F.dropped+" items dropped, over "+lim);
      if(!(F.under>0)) f.push("the valley fog: "+F.tag+": no formation drawn under the fog");
      if(!(F.worst<=F.cap+1e-9)||!(F.cap>0)) f.push("the valley fog: "+F.tag+": the fog "+F.worst+" against its cap "+F.cap); }); }
  if(req("horizon","the horizon in the low views (Stage 4E)")){
    if(!legacy&&live.horizon.length!==HORIZON_VIEWS.length) f.push("the horizon: "+live.horizon.length+" of "+HORIZON_VIEWS.length+" views rendered");
    live.horizon.forEach(H=>{ if(H.gaps&&!(H.worst<=HORIZON_DE)) f.push("the horizon: "+H.tag+": the gap under the horizon differs from the sky by "+H.worst+" (limit "+HORIZON_DE+")"); }); }
  return f;
}
/* UI/UX roadmap step 1 (docs/UX_ART_AUDIT.md sections 5 and 6, PR 1): the live block "ux1" (tools/visual/ux1.js), by real browser input on pages of
   its own; judged here. Each bound is the audit's check, written before the repair:
   - UA-05: at every viewport (the harness's sizes and the boundaries at 1080 px wide and 430 px tall; check:selftest the boundaries and the phone) and by click, tap and keyboard, "Show the key"
     leaves a key row visible (topmost at its centre, inside the viewport) with the focus on an element holding it within KEY_MS; Esc then leaves
     the focus on a shown control (never the page), the card and the "?" sheet closed.
   - UA-06: the playhead under the 04:15 marker, a 200 px drag in moves of 2, 8, 16 and 33 px ends within DRAG_TOL minutes of the time under the
     release and opens nothing; released outside the rail likewise, and a later hover moves nothing; a lost capture ends the drag; a touch drag
     cancelled opens nothing; an ordinary click or tap on a marker after each opens its event at its start. On touch (the phone at 390 x 844 and a
     coarse pointer at 844 x 390) every tap in the rail's lower 16 px seeks within ux1.js LANE_TOL minutes and opens nothing, and a tap on each marker
     opens its event (directly, or by the chooser naming it), from a point outside that lower band.
   - UA-17: every event sharing its start opened by pointer (a mouse; touch on the phone) and by keyboard (Tab, the arrow keys, Enter), its marker
     within 1 px of its time; with a mouse each by a target of its own (OWN_PX pixels of hit area at least).
   - UA-13: no two phase labels' drawn text overlapping and no act name drawn cut in the caption at 1024, 1280 and 1440 px, each phase current and at
     every event start.
   - UA-12: the key, the sources sheet, the "?" sheet, the Layers panel and the first card carry the theme's scrollbar colours (not auto) on the
     landscape and the paper map, the system's (auto) under a forced-colours mode; the key's rows KEY_PAD px clear of a scrollbar at the inline end.
     Computed styles: the harness's headless Chromium draws no scrollbar (--hide-scrollbars), so a screenshot cannot show one */
const UX1={KEY_MS:500, DRAG_TOL:1, OWN_PX:64, KEY_PAD:8, PANELS:["#lg-rows","#modal .sheet","#help .sheet","#layerpop","#firstrun"]};
module.exports.UX1=UX1;
function checkUx1(L,so){
  const f=[]; if(!L) return ["ux1: no record"];
  const K=L.key||[], W=e=>"e:"+e;
  if(!K.length) f.push("UA-05: no key case run");
  ["click","keyboard","tap"].forEach(h=>{ if(!K.some(k=>k.how===h)) f.push("UA-05: no key case by "+h); });
  (so?["390x844","1080x800","1079x800","1280x431","1280x430"]:["390x844","800x450","1080x800","1079x800","1280x431","1280x430","1600x900"]).forEach(v=>{ if(!K.some(k=>k.vp===v)) f.push("UA-05: no key case at "+v); });
  K.forEach(k=>{ const at="UA-05 at "+k.vp+(k.device?" ("+k.device+")":"")+" by "+k.how;
    if(k.error){ f.push(at+": "+k.error); return; }
    if(k.ms===null||k.ms===undefined||k.ms>UX1.KEY_MS) f.push(at+": the key not visible and focused within "+UX1.KEY_MS+" ms (rows shown "+k.rows+", focus "+k.focus+", holding the key "+k.focusHolds+")");
    if(k.card) f.push(at+": the card still open");
    const e=k.afterEsc||{}; if(!e.focus||!e.shown||e.inCard) f.push(at+": after Esc the focus "+(e.focus||"on the page")+(e.focus&&!e.shown?", not shown":"")+(e.inCard?", in the closed card":""));
    if(e.help) f.push(at+": Esc left the \"?\" sheet open"); if(e.card) f.push(at+": the card open after Esc"); });
  const D=L.drag||{};
  if(!D.steps||D.steps.length!==4) f.push("UA-06: "+((D.steps||[]).length)+" of the 4 marker drags run");
  (D.steps||[]).forEach(s=>{ const at="UA-06 drag from the 04:15 marker in moves of "+s.step+" px";
    if(s.pressedOn!=="marker") f.push(at+": the press did not land on a marker ("+s.pressedOn+"): the case proves nothing");
    if(Math.abs(s.clock-s.want)>UX1.DRAG_TOL) f.push(at+": the clock "+s.clock+", the release's time "+s.want);
    if(s.sel||s.pick) f.push(at+": "+(s.sel?"opened "+s.sel:"opened the chooser")); });
  const O=D.outside; if(!O) f.push("UA-06: no drag released outside the rail");
  else { if(Math.abs(O.clock-O.want)>UX1.DRAG_TOL) f.push("UA-06 a drag released outside the rail: the clock "+O.clock+", the release's time "+O.want);
    if(O.sel) f.push("UA-06 a drag released outside the rail opened "+O.sel); if(Math.abs(O.afterHover-O.clock)>0.01) f.push("UA-06 after a release outside the rail a hover moved the clock "+O.clock+" to "+O.afterHover); }
  const LC=D.lost; if(!LC) f.push("UA-06: no drag with its capture lost");
  else { if(Math.abs(LC.afterMoves-LC.atLoss)>0.01) f.push("UA-06 a lost capture: the clock moved on "+LC.atLoss+" to "+LC.afterMoves); if(LC.sel) f.push("UA-06 a lost capture opened "+LC.sel); }
  if(!D.after||D.after.length<6) f.push("UA-06: "+((D.after||[]).length)+" of the 6 marker clicks after a drag run");
  (D.after||[]).forEach(a=>{ if(a.error||a.sel!==W(a.want)||Math.abs(a.clock-a.t)>0.01) f.push("UA-06 a marker click "+a.label+": "+(a.error||("selection "+a.sel+" at "+a.clock+", "+W(a.want)+" at "+a.t+" expected"))); });
  /* the December 2026 audit's MA-14: whole minutes from the rail, by real presses and a real drag */
  const WM=D.whole||[]; if(WM.filter(w=>w.how==="press").length<16||WM.filter(w=>w.how==="move").length<30) f.push("MA-14: "+WM.length+" readings of the rail (at least 16 presses and 30 moves)");
  WM.forEach(w=>{ if(w.clock!==Math.floor(w.clock)||w.now!==String(w.clock)||w.ph!==w.want) f.push("MA-14 a "+w.how+" on the rail at x "+w.x+": the clock "+w.clock+", the slider "+w.now+", phase "+w.ph+" ("+w.want+" expected)"); });
  const C=L.cancel; if(!C||C.error) f.push("UA-06: the cancelled touch drag "+(C?C.error:"not run"));
  else { if(C.afterCancel.sel) f.push("UA-06 a cancelled touch drag opened "+C.afterCancel.sel); if(C.laterTouch.sel) f.push("UA-06 a touch after a cancelled drag opened "+C.laterTouch.sel);
    if(!C.tapAfter||C.tapAfter.sel!==W(C.tapAfter.want)) f.push("UA-06 a marker tap after a cancelled drag: "+JSON.stringify(C.tapAfter)); }
  const LT=require("./ux1.js").LANE_TOL;
  [["lane","the phone at 390 x 844"],["laneHeld","a coarse pointer at 844 x 390"]].forEach(q=>{ const A=L[q[0]];
    if(!A||!A.taps||!A.taps.length){ f.push("UA-06 "+q[1]+": no rail taps"); return; }
    if(!A.taps.some(t=>t.why==="09:00")) f.push("UA-06 "+q[1]+": no tap at 09:00");
    A.taps.forEach(t=>{ if(t.sel||t.pick||t.drawer||Math.abs(t.clock-t.want)>LT) f.push("UA-06 "+q[1]+", a tap in the rail's lower 16 px at x "+t.x+", y "+t.y+" ("+t.why+"): the clock "+t.clock+" (the tap's time "+t.want+")"+(t.sel?", opened "+t.sel:"")+(t.pick?", opened the chooser":"")+(t.drawer?", a dossier open":"")); });
    (A.markers||[]).forEach(m=>{ if(m.sel!==W(m.id)) f.push("UA-06 "+q[1]+", a tap on the marker "+m.id+": "+m.via+", selection "+m.sel);
      if(m.inLane) f.push("UA-06 "+q[1]+": the marker "+m.id+" takes a press only inside the rail's lower 16 px"); });
    if(!(A.markers||[]).length) f.push("UA-06 "+q[1]+": no marker taps"); });
  [["mouse","a mouse at 1600 x 900"],["touch","touch on the phone"]].forEach(q=>{ const R=(L.coincident||{})[q[0]]||[];
    if(R.length<8) f.push("UA-17 "+q[1]+": "+R.length+" coincident events measured (07:00, 08:45, 11:00 and 11:15: 8)");
    R.forEach(r=>{ const at="UA-17 "+q[1]+", "+r.id+" (its start "+r.t+")";
      if(Math.abs(r.dx)>1) f.push(at+": its marker "+r.dx+" px from its time");
      if(r.pointer.sel!==W(r.id)) f.push(at+": by pointer "+r.pointerVia+", selection "+r.pointer.sel);
      if(q[0]==="mouse"&&(r.pointerVia!=="direct"||!(r.own>=UX1.OWN_PX))) f.push(at+": with a mouse not a target of its own ("+r.pointerVia+", "+r.own+" px of its own hit area)");
      if(!r.keyboard||r.keyboard.sel!==W(r.id)||Math.abs(r.keyboard.clock-r.t)>0.01) f.push(at+": by keyboard "+JSON.stringify(r.keyboard)); }); });
  const P=L.phases||[]; if(P.length!==3) f.push("UA-13: "+P.length+" of the 3 widths measured");
  P.forEach(p=>{ if(p.overlaps.length) f.push("UA-13 at "+p.width+" px: "+p.overlaps.length+" overlapping phase labels, e.g. "+p.overlaps.slice(0,3).map(o=>o.a+"/"+o.b+" "+o.px+" px at "+o.t).join("; "));
    if(p.actCut.length) f.push("UA-13 at "+p.width+" px: the act cut in the caption "+p.actCut.length+" times, e.g. "+p.actCut.slice(0,2).map(a=>JSON.stringify(a.text)+" "+a.w+" of "+a.need+" px at "+a.t).join("; ")); });
  /* a forced-colours mode keeps the system's scrollbar (the user's colours) */
  const FC=(L.scroll||{}).forced||[]; if(!FC.length) f.push("UA-12: the forced-colours state not read");
  FC.forEach(r=>{ if(!r.missing&&r.color&&r.color!=="auto") f.push("UA-12 forced colours: "+r.sel+"'s scrollbar "+r.color+", not the system's"); });
  ["dark","paper"].forEach(th=>{ const S=(L.scroll||{})[th]||[]; UX1.PANELS.forEach(sel=>{ const r=S.find(x=>x.sel===sel);
    if(!r||r.missing) f.push("UA-12 "+th+": "+sel+" not found"); else if(!r.color||r.color==="auto") f.push("UA-12 "+th+": "+sel+"'s scrollbar the platform's ("+r.color+")"); });
    const k=S.find(x=>x.sel==="#lg-rows"); if(k&&!k.missing&&!(k.padEnd>=UX1.KEY_PAD)) f.push("UA-12 "+th+": the key's rows "+k.padEnd+" px from its scrollbar (at least "+UX1.KEY_PAD+")"); });
  return f;
}
module.exports.checkUx1=checkUx1;
/* UI/UX roadmap step 2 (docs/UX_ART_AUDIT.md UA-01, UA-15, Direction A; the owner's decision of 15 November 2026): the live block "ux2"
   (tools/visual/ux2.js runBlock), judged. Its bars:
   - the tiers (still, a view reached without motion at 09:00 and in the fog at 08:44): a live event (weight above LIVE) tier 1, on the accent fill,
     at t-live where its larger plate stands clear (at least one in each view) and at t-ui where it does not; a formation a live event names tier 2,
     on the plate with its keyline; every other label tier 3, on no fill, cased by CASING shadows;
     every text at AA as rendered, a tier 3 text by its ring (the first whole pixel round the ink beyond its fringe: its casing);
   - the paper map and the Landscape with counters: no tier, every label on its plate; Clean: no label; the key's row for the tiers shown on the
     Landscape alone, its row for Watch's set only while Watch plays;
   - Play in Study (08:40 to 09:05): filled plates over the formations' box at most COVER_MAX in every frame, and above COVER (the audit's 12%) only
     while LIVE4 or more live events' plates are drawn (the measured residual: four sentences on the accent plate at once, 08:54 to 08:59; the Step 1
     build stands at 25-31% throughout); no tier 3 label on a fill; the formations a live event names drawn in EV_SHARE of their frames in view
     (the roadmap's measure, tools/visual/motion.js LONG's, here on the Landscape); the label pass under LAYER_MS (median);
   - Play in Watch: at most WATCH_MAX labels drawn in every frame, none of tier 3 (UA-15); the same visibility bar; then while it plays a tier 3
     name drawn on the plate under the keyboard's focus, not drawn without it, drawn as tier 2 when hovered and when selected, and its focus kept
     and drawn through a pause (tier 3 back), a change to Study and back, Play again and a seek; in both runs every frame's tiers by the rule as the
     live events come and go;
   - a phone (390 x 844, emulated): a live event on the accent fill at t-ui; turned to 844 x 390 and back, each live event drawn where and as wide
     as the layout holds it; no tier 3 fill; the visibility bar; its coverage recorded and held to
     PHONE_COVER_MAX and PHONE_COVER_MED, the build's own measures rounded up (the audit's 12% is not met on a phone: one event's sentence on its
     plate spans the screen; docs/ux-step2-evidence/);
   - forced colours: a tier 3 label on a fill (the system's Canvas), a live event's 2 px outline, a tier 2 label's 1 px;
   - reduced motion (check:visual): Watch's set while the clock plays, as without it */
const UX2={LIVE:0.3, COVER:0.12, COVER_MAX:0.15, LIVE4:4, EV_SHARE:0.90, EV_MIN:100, EV_MIN_PHONE:30, WATCH_MAX:12, AA:4.5, LAYER_MS:8, T_LIVE:13.5, T_UI:12.5, CASING:24, PHONE_COVER_MAX:0.40, PHONE_COVER_MED:0.22};
module.exports.UX2=UX2;
function checkUx2(L,so){
  const f=[]; if(!L) return ["ux2: no record"];
  const K=L.tokens||{};
  if(K.tLive!==UX2.T_LIVE) f.push("ux2: the token t-live "+K.tLive+" px, "+UX2.T_LIVE+" expected");
  const onOf=S=>Object.keys(S.items).filter(k=>S.items[k].st==="on").map(k=>Object.assign({k:k},S.items[k]));
  const rule=(S,at,px1)=>{ const N=onOf(S); N.forEach(n=>{ if(n.cat==="counter") return;
      const ev=n.cat==="event"?S.ev[n.k.slice(2)]:0, want=ev>UX2.LIVE?1:(n.keep||(n.cat==="name"&&S.named[n.fid]))?2:3;
      if(n.tier!==want){ f.push(at+n.k+" tier "+n.tier+", "+want+" expected"); return; }
      /* a live event's plate at t-live where it stands clear (app.js mlGrow: the item's grown), else at t-ui in the box laid out; below 720 px t-ui */
      const pxw=want===1&&n.grown?px1:UX2.T_UI;
      if(want===1&&!(n.fill&&n.bg===K.accent&&Math.abs(n.px-pxw)<0.01)) f.push(at+n.k+", a live event, not on the accent fill at "+pxw+" px ("+n.bg+", "+n.px+" px"+(n.grown?", its larger plate drawn":"")+")");
      if(want===1&&!(Math.abs(n.dx)<=1&&Math.abs(n.dw)<=1)) f.push(at+n.k+", a live event, drawn "+n.dx+" px from its place and "+n.dw+" px wider than the layout holds it");
      if(want===2&&!(n.fill&&/\bml-t2\b/.test(n.cls||""))) f.push(at+n.k+", tier 2, "+(n.fill?"without its keyline":"on no plate"));
      if(want===3&&!n.foc&&!n.forced&&(n.fill||n.shadows!==UX2.CASING||!/\bml-q\b/.test(n.cls||""))) f.push(at+n.k+", tier 3, "+(n.fill?"on a fill":"cased by "+n.shadows+" shadows, "+UX2.CASING+" expected")); });
    return N; };
  /* still */
  const SV=L.still||[]; if(SV.length<(so?1:2)) f.push("ux2: "+SV.length+" still views read");
  SV.forEach(v=>{ const at="ux2 "+v.tag+": ", N=rule(v.snap,at,UX2.T_LIVE), n=t=>N.filter(x=>x.tier===t).length;
    if(v.snap.mode!=="terrain"||v.snap.presentation!=="study"||v.snap.playing) f.push(at+"not the Landscape in Study at rest");
    if(!(v.snap.key&&v.snap.key.tiers===true&&v.snap.key.calm===false)) f.push(at+"the key's rows for the tiers and for Watch's set "+JSON.stringify(v.snap.key)+" (the tiers' shown, Watch's hidden)");
    if(!(n(1)>=1&&n(2)>=1&&n(3)>=5)) f.push(at+"tiers 1/2/3 drawn "+n(1)+"/"+n(2)+"/"+n(3)+" (at least 1/1/5: the view proves nothing)");
    if(!N.some(x=>x.tier===1&&x.grown&&Math.abs(x.px-UX2.T_LIVE)<0.01)) f.push(at+"no live event at t-live ("+UX2.T_LIVE+" px)");
    const T=(v.texts||[]).filter(t=>t.opacity>=0.999), q=T.filter(t=>t.tier===3);
    if(q.length<5) f.push(at+q.length+" tier 3 texts read as rendered");
    T.forEach(t=>{ if(t.ring===null||t.ring===undefined) f.push(at+t.k+" \""+t.text+"\" not read as rendered"); else if(!(t.ring>=UX2.AA)) f.push(at+t.k+" \""+t.text+"\" (tier "+t.tier+") at "+t.ring+":1 as rendered, under AA"); }); });
  /* the comparison cases */
  const MD=L.modes||[]; if(MD.length!==3) f.push("ux2: "+MD.length+" of the 3 comparison cases read");
  MD.forEach(m=>{ const N=onOf(m.snap), at="ux2 "+m.tag+": ";
    if(!(m.snap.key&&m.snap.key.tiers===false&&m.snap.key.calm===false)) f.push(at+"the key shows the tiers' rows "+JSON.stringify(m.snap.key));
    if(m.tag==="Clean"){ if(N.length) f.push(at+N.length+" labels drawn"); return; }
    if(N.length<5) f.push(at+N.length+" labels drawn (the case proves nothing)");
    N.forEach(n=>{ if(n.tier) f.push(at+n.k+" has tier "+n.tier); if(/\bml-(t1|t2|q)\b/.test(n.cls||"")) f.push(at+n.k+" carries a tier's class"); if(n.cat!=="counter"&&!n.fill) f.push(at+n.k+" on no plate"); }); });
  /* Play */
  const play=(P,at,o)=>{ if(!P){ f.push(at+"not run"); return; }
    if(P.frames<(so?60:150)) f.push(at+P.frames+" frames");
    const F=P.fr.filter(x=>x.playing);
    F.forEach(x=>{ if(x.t3fills.length) f.push(at+"frame "+x.f+": tier 3 on a fill: "+x.t3fills.slice(0,3).join(", ")); });
    (P.tierBad||["no tier read"]).forEach(x=>f.push(at+x));
    if(!((P.events||[]).length>=(o.events||2))) f.push(at+(P.events||[]).length+" live events in the run (the tiers' changes prove nothing)");
    if(o.cover){ const over=F.filter(x=>x.cover!==null&&x.cover>UX2.COVER_MAX), mid=F.filter(x=>x.cover!==null&&x.cover>UX2.COVER&&x.t1<UX2.LIVE4);
      if(over.length) f.push(at+"filled plates over "+(100*UX2.COVER_MAX)+"% of the formations' box in "+over.length+" frames ("+(100*Math.max.apply(null,over.map(x=>x.cover))).toFixed(1)+"% at "+over[0].clock+")");
      if(mid.length) f.push(at+"filled plates over "+(100*UX2.COVER)+"% of the formations' box in "+mid.length+" frames with fewer than "+UX2.LIVE4+" live events' plates ("+(100*Math.max.apply(null,mid.map(x=>x.cover))).toFixed(1)+"% at "+mid[0].clock+")"); }
    if(!(P.ev.inView>=(o.evMin||(so?40:UX2.EV_MIN)))) f.push(at+"the formations a live event names in view in "+P.ev.inView+" frames (the run proves nothing)");
    else if(!(P.ev.share>=UX2.EV_SHARE)) f.push(at+"the formations a live event names drawn in "+P.ev.drawn+" of "+P.ev.inView+" frames ("+P.ev.share+"; at least "+UX2.EV_SHARE+"); not drawn: "+JSON.stringify(P.ev.miss));
    if(!(P.msMedian<UX2.LAYER_MS)) f.push(at+"the label pass "+P.msMedian+" ms (median; under "+UX2.LAYER_MS+")");
    return F; };
  play(L.play,"ux2 Play in Study: ",{cover:true});
  const WF=play(L.watch,"ux2 Play in Watch: ",{cover:true})||[];
  WF.forEach(x=>{ if(x.drawn>UX2.WATCH_MAX) f.push("ux2 Play in Watch: frame "+x.f+" ("+x.clock+"): "+x.drawn+" labels drawn (at most "+UX2.WATCH_MAX+")");
    if(x.other.length) f.push("ux2 Play in Watch: frame "+x.f+": tier 3 drawn: "+x.other.slice(0,3).join(", ")); });
  if(WF.length&&!WF.some(x=>x.calm>0)) f.push("ux2 Play in Watch: no tier 3 label held back (the run proves nothing)");
  const Q=L.seq; if(!Q||!Q.id) f.push("ux2 Watch while it plays: "+(Q?"no tier 3 name to focus":"not run"));
  else { const is=(k,c,w)=>{ const s=Q[k]; if(!s||!c(s)) f.push("ux2 Watch while it plays, "+Q.id+" "+k+": "+w+" ("+JSON.stringify(s)+")"); };
    is("playing",s=>s.playing&&s.st==="calm"&&s.t3===0,"not held back while Watch plays");
    is("playing",s=>s.key&&s.key.tiers===true&&s.key.calm===true,"the key does not say what Watch names while the clock plays");
    is("paused",s=>s.key&&s.key.calm===false,"the key still says Watch's set at a pause");
    is("focused",s=>s.playing&&s.focus&&s.st==="on"&&s.fill,"not drawn on the plate under the keyboard's focus");
    is("blurred",s=>s.playing&&s.st==="calm","drawn without the focus");
    is("hovered",s=>s.st==="on"&&s.tier===2&&s.fill&&s.keep,"not drawn as tier 2 when hovered");
    is("selected",s=>s.st==="on"&&s.tier===2&&s.fill&&s.keep,"not drawn as tier 2 when selected");
    is("paused",s=>!s.playing&&s.focus&&s.st==="on"&&s.fill&&s.t3>0&&s.calm===0,"the focus not kept and drawn at a pause, or tier 3 not back");
    is("study",s=>s.presentation==="study"&&s.focus&&s.st==="on"&&s.fill,"the focus not kept and drawn in Study");
    is("playing again",s=>s.playing&&s.presentation==="watch"&&s.focus&&s.st==="on"&&s.fill&&s.t3===0,"the focus not kept and drawn when Watch plays again, or tier 3 drawn");
    is("sought",s=>s.inLayer&&(!s.held||(s.focus&&s.st==="on"&&s.fill)),"after a seek the focus left the layer, or the item it stands on is not drawn"); }
  /* a phone */
  const PH=L.phone; if(!PH) f.push("ux2: the phone not run");
  else { if(PH.phoneLayout!==true) f.push("ux2 a phone: not the phone layout");
    const N=rule(PH.still,"ux2 a phone at 09:00: ",UX2.T_UI); if(!N.some(n=>n.tier===1)) f.push("ux2 a phone at 09:00: no live event drawn");
    if(!PH.turned||!PH.back) f.push("ux2 a phone: not turned and back");
    else { const A=rule(PH.turned,"ux2 a phone turned (844 x 390) at 09:00: ",UX2.T_LIVE), B=rule(PH.back,"ux2 a phone turned back (390 x 844) at 09:00: ",UX2.T_UI);
      if(PH.turned.width!==844||PH.back.width!==390) f.push("ux2 a phone turned: the widths "+PH.turned.width+" and "+PH.back.width);
      if(!A.some(n=>n.tier===1)||!B.some(n=>n.tier===1)) f.push("ux2 a phone turned: no live event drawn"); }
    play(PH.play,"ux2 a phone, Play in Study: ",{cover:false,evMin:so?10:UX2.EV_MIN_PHONE});   /* on a phone few of the formations a live event names stand near enough for a name */
    if(PH.play&&!(PH.play.coverMax<=UX2.PHONE_COVER_MAX&&PH.play.coverMedian<=UX2.PHONE_COVER_MED)) f.push("ux2 a phone, Play in Study: filled plates over the formations' box "+(100*PH.play.coverMax).toFixed(1)+"% at most, "+(100*PH.play.coverMedian).toFixed(1)+"% (median); the limits "+(100*UX2.PHONE_COVER_MAX)+"% and "+(100*UX2.PHONE_COVER_MED)+"%"); }
  /* forced colours */
  const FC=L.forced; if(!FC||!FC.active) f.push("ux2: forced colours "+(FC?"not active":"not run"));
  else { const I=FC.items||[], n=t=>I.filter(x=>x.tier===t);
    if(!(n(1).length&&n(2).length&&n(3).length>=5)) f.push("ux2 forced colours: tiers 1/2/3 drawn "+n(1).length+"/"+n(2).length+"/"+n(3).length);
    n(3).forEach(x=>{ if(!(x.bgAlpha>0.5)) f.push("ux2 forced colours: "+x.k+", tier 3, on no fill (no casing is drawn there)"); });
    n(1).forEach(x=>{ if(x.outline!=="solid 2px") f.push("ux2 forced colours: "+x.k+", a live event, outline "+x.outline+" (solid 2px)"); });
    n(2).forEach(x=>{ if(x.outline!=="solid 1px"&&x.outline!=="solid 2px") f.push("ux2 forced colours: "+x.k+", tier 2, outline "+x.outline+" (solid 1px)"); }); }
  if(!so){ const RMd=L.reduced; if(!RMd) f.push("ux2: reduced motion not run");
    else { if(RMd.rm!==true) f.push("ux2 reduced motion: the app's RM "+RMd.rm);
      const F=RMd.fr.filter(x=>x.playing); if(F.length<20) f.push("ux2 reduced motion: "+F.length+" frames of Play");
      F.forEach(x=>{ if(x.other.length||x.drawn>UX2.WATCH_MAX) f.push("ux2 reduced motion, Play in Watch: frame "+x.f+": "+x.drawn+" labels, tier 3 drawn "+x.other.length); }); } }
  return f;
}
module.exports.checkUx2=checkUx2;
/* UI/UX roadmap step 2: check:visual's block "tiers" judged (the views of TIER_VIEWS, read by tools/visual/ux2.js tierViews) */
function checkTiers(L){
  const f=[], V=Array.isArray(L)?L:[];
    if(V.length!==TIER_VIEWS.length) f.push("the label tiers: "+V.length+" of the "+TIER_VIEWS.length+" views measured");
    V.forEach(v=>{ const N=v.items||[], at="the label tiers, "+v.tag+": ";
      if(v.state==="hybrid"){ if(v.on) f.push(at+"tiers on with counters"); N.forEach(n=>{ if(n.tier||n.surface!=="plate"||n.keyline) f.push(at+n.id+" tier "+n.tier+" on "+n.surface+" (every label on its plate, no tier)"); });
        if(N.some(n=>n.cat==="name")) f.push(at+"names drawn with counters"); return; }
      if(!v.on) f.push(at+"the tiers off on the Landscape");
      N.forEach(n=>{ const live1=n.cat==="event"&&n.live, want=live1?1:(n.prot||(n.cat==="name"&&n.named))?2:3, px1=v.width<720||!n.grown?UX2.T_UI:UX2.T_LIVE;
        if(n.tier!==want) f.push(at+n.id+" tier "+n.tier+", "+want+" expected"+(n.prot?" (protected)":"")+(n.named?" (named by a live event)":""));
        if(n.tier===1&&(n.surface!=="accent"||Math.abs(n.px-px1)>0.01)) f.push(at+n.id+", a live event, on "+n.surface+" at "+n.px+" px (the accent fill at "+px1+")");
        if(n.tier===2&&(n.surface!=="plate"||!n.keyline)) f.push(at+n.id+", tier 2, on "+n.surface+(n.keyline?"":" without its keyline"));
        if(n.tier===3&&!n.focus&&(n.surface!=="none"||!n.cased)) f.push(at+n.id+", tier 3, on "+n.surface+(n.cased?"":" not cased"));
        if(n.tier===3&&n.focus&&n.surface!=="plate") f.push(at+n.id+", tier 3 with the keyboard's focus, on "+n.surface+" (the plate)");
        if(n.contrast!==null&&n.contrast!==undefined&&!(n.contrast>=UX2.AA)) f.push(at+n.id+" at "+n.contrast+":1 as rendered, under AA"+(n.surface==="none"?" (cased)":"")); });
      if(/^the wall of names( 1[25]:00| 09:00)?$/.test(v.tag)&&!N.some(n=>n.cat==="name"&&n.tier===3&&n.surface==="none")) f.push(at+"no tier 3 name drawn in the wall of names");
      if((v.state==="select"||v.state==="focus")&&!(v.target&&v.target.id&&v.target.surf==="2"&&v.target.prot&&(v.state==="focus"||v.target.tier===2)))
        f.push(at+"the "+(v.state==="select"?"selected":"focused")+" name "+JSON.stringify(v.target)+" not on the plate"); });
  return f;
}
module.exports.checkTiers=checkTiers;
module.exports.checkLive=checkLive;

/* T-4: the in-app self-test, every check by name against tools/visual/selftest-manifest.json (generated from a passing run by
   check-report.js --write-manifest, in the commit that adds, removes or renames a check, and recorded in CHANGELOG.md). Before step 1 a
   report without a self-test, or with fewer checks, passed check-report.js. The names interpolate code constants only, never a measure */
function checkSelfTest(st,MAN,opts){
  opts=opts||{}; const f=[];
  if(!st||!Array.isArray(st.checks)) return ["the in-app self-test did not run or returned nothing (T-4)"];
  st.checks.forEach(c=>{ if(!c.ok) f.push(c.name+": "+c.detail); });
  if(opts.legacy) return f;
  if(!MAN||!Array.isArray(MAN.names)){ f.push("no self-test manifest (tools/visual/selftest-manifest.json; T-4)"); return f; }
  const got=st.checks.map(c=>c.name), seen=new Set(), man=new Set(MAN.names);
  got.forEach(n=>{ if(seen.has(n)) f.push("self-test check named twice: "+n+" (T-4)"); seen.add(n); });
  if(got.length!==MAN.count||MAN.names.length!==MAN.count) f.push("the self-test ran "+got.length+" checks; the manifest has "+MAN.count+" (T-4)");
  MAN.names.filter(n=>!seen.has(n)).forEach(n=>f.push("self-test check missing: "+n+" (T-4)"));
  got.filter(n=>!man.has(n)).forEach(n=>f.push("self-test check not in the manifest: "+n+" (regenerate it with check-report.js --write-manifest and record it in CHANGELOG.md; T-4)"));
  return f;
}
module.exports.checkSelfTest=checkSelfTest;

/* entries of a merged report: this run's, and those kept with the cases measured by an earlier run of the same build (harness --only) */
function runEntries(r,key){
  const out=(r[key]||[]).slice();
  Object.values(r.cases||{}).forEach(m=>{ if(m.run!==r.run) (m[key]||[]).forEach(e=>out.push(e)); });
  return out;
}
module.exports.runEntries=runEntries;

/* T-4: one judgement of a whole report, made by harness.js at the end of a --test run and again by check-report.js.
   opts: cases (the case specs that must be present: this run's selection, or every case of cases.js), allCases (cases.js: no other may be
   present), manifest, legacy, limits. A report made before step 1 (no report.mode) fails here on what it does not record */
function judgeReport(r,opts){
  opts=opts||{}; const out=[], legacy=!!opts.legacy, mode=r.mode||{}, so=!!mode.selftestOnly;
  if(!legacy){
    if(!r.features) out.push("the report records no feature map (report.features; T-5): made by a harness before roadmap step 1");
    else Object.keys(REQUIRED_FEATURES).forEach(k=>{ if(!r.features[k]) out.push("the build has no "+k+" ("+REQUIRED_FEATURES[k]+"): its checks cannot run (T-5)"); });
    runEntries(r,"skipped").forEach(s=>out.push("skipped during "+s.at+": "+s.what+" (T-5)"));
    (r.pages||[]).forEach(p=>{ if(p.fonts!=="loaded") out.push("the "+p.label+" page: the fonts are "+p.fonts+" after document.fonts.ready (decision 141)"); });
  }
  if(!so){
    const want=opts.cases||[], all=(opts.allCases||want), names=all.map(c=>c.name), spec={};
    all.forEach(c=>{ spec[c.name]=c; });
    want.forEach(c=>{ if(!r.cases||!r.cases[c.name]) out.push("case "+c.name+" not measured (T-4)"); });
    Object.keys(r.cases||{}).forEach(n=>{ if(!names.includes(n)) out.push("case "+n+" is not in cases.js (T-4)"); });
    Object.entries(r.cases||{}).forEach(([n,m])=>{ if(spec[n]) module.exports.check(n,m,spec[n],{legacy,limits:opts.limits}).forEach(x=>out.push(n+": "+x)); });
  }
  checkLive(r.live,{legacy,selftestOnly:so,limits:opts.limits}).forEach(x=>out.push(x));
  checkSelfTest(r.selfTest,opts.manifest,{legacy}).forEach(x=>out.push(x));
  if(!legacy) judgeConsole(consoleEntries(r)).bad.forEach(e=>out.push(consoleLine(e)));
  return out;
}
/* a report's console entries; a report made before step 1 kept only the last page's, as sentences (report.consoleWarnings) */
function consoleEntries(r){
  if(r.console||r.mode) return runEntries(r,"console");
  return (r.consoleWarnings||[]).map(w=>{ const k=/^(PAGEERROR|warning|error): ([\s\S]*)$/.exec(w)||[null,"warning",w];
    return {page:"last",at:"an unknown block (a report made before roadmap step 1 kept only the last page's messages)",type:k[1]==="PAGEERROR"?"pageerror":k[1],text:k[2]}; });
}
module.exports.consoleEntries=consoleEntries; module.exports.judgeReport=judgeReport;
/* UI/UX roadmap step 3 (docs/UX_ART_AUDIT.md UA-02; the owner's decision of 15 November 2026): the live block "ux3" (tools/visual/ux3.js
   runBlock), judged. Who moves the camera, by real input:
   - Play's stops: a pause by a click leaves the eye where it stood, frame after frame; the natural end of Play the same; Play (from a phase's
     authored view) and Play again (from the held view) move the orbit target at most CAP px a second on the screen (Follow's pan cap, FOLLOW.CAP)
     and the ground under the free map at most FLOW (FOLLOW.FLOW, within FLOW_TOL: the cap reads its own 5 x 5 grid, the block the ground
     under its grid as groundAt finds it), never under the floor;
   - every ordinary seek (the rail dragged inside a phase and across one, an event marker, the next-ten-minutes button, the window's arrow key,
     the rail's PageDown, a day-track anchor, the phone's chooser) keeps the eye (moved at most EPS units), its clock where the seek put it and,
     for a marker or the chooser, its event selected; the cross-phase cases crossed a phase;
   - deliberate moves: a phase's or an act's button at that phase's authored view (within VIEW units), a vantage's at its view, "Go to this
     moment" centring its event (within CENTRE units) with Follow off; with Follow off a cross-phase drag and Play leave the eye where it is;
   - the Landscape with counters keeps the eye on a cross-phase drag; the paper map's plan stays on a drag and while the clock plays;
   - reduced motion: while Play runs, the eye moves only in a frame whose clock reached an event's start; a pause and a cross-phase drag keep it */
const UX3={EPS:1e-6, VIEW:1e-3, CENTRE:0.5, CAP:150, FLOW:150, FLOW_TOL:1.05};
module.exports.UX3=UX3;
function checkUx3(L,so){
  const f=[]; if(!L||!L.cases) return ["ux3: no record"];
  const C=L.cases, need=(k,ok,why)=>{ if(!C[k]) f.push("ux3 "+k+": not run"); else if(!ok(C[k])) f.push("ux3 "+k+": "+why+" "+JSON.stringify(C[k])); };
  need("pause",r=>r.playing&&r.stopped&&r.clickMoved<=UX3.EPS&&r.heldMoved<=UX3.EPS&&r.below===0&&r.playTargetMax<=UX3.CAP+1e-6&&r.playFlowMax<=UX3.FLOW*UX3.FLOW_TOL,"a pause by a click: the eye not held where it stood, or under the floor, or while playing (from the phase's authored view) the target faster than "+UX3.CAP+" px/s or the ground under the free map faster than "+UX3.FLOW+" px/s (within "+Math.round(100*(UX3.FLOW_TOL-1))+"%: the cap samples the ground on its own grid)");
  need("resume",r=>r.playing&&r.targetMax<=UX3.CAP+1e-6&&r.flowMax<=UX3.FLOW*UX3.FLOW_TOL&&r.below===0,"Play again from the held view: the orbit target faster than "+UX3.CAP+" px/s, the ground faster than "+UX3.FLOW+" px/s, or under the floor");
  need("end",r=>r.stopped&&r.clock>=1080-1e-6&&r.heldMoved<=UX3.EPS&&r.below===0,"the natural end of Play: the eye not held where the end found it");
  const seeks=[["scrub-same",false],["scrub-cross",true],["marker",true],["step",true],["key",true],["rail-key",true],["anchor",true],["hybrid-scrub",true]];
  seeks.forEach(([k,cross])=>need(k,r=>(!r.info||!r.info.none)&&r.moved<=UX3.EPS&&r.to!==r.from&&(cross?r.ph1!==r.ph0:r.ph1===r.ph0)&&r.below===0,
    "an ordinary seek"+(cross?" across a phase":" inside a phase")+": the eye moved (the owner's decision: a seek keeps the pose), or the case did not "+(cross?"cross a phase":"stay in its phase")));
  need("marker",r=>r.sel==="e:kursk"&&Math.abs(r.to-(r.info&&r.info.t))<1e-6,"an event marker's click: the clock not at the event's start or the event not selected");
  need("phase-button",r=>r.toPhaseView<=UX3.VIEW&&r.to===6&&!r.fc,"a phase's button: the eye not at that phase's authored view");
  need("act-button",r=>r.act&&r.toPhaseView<=UX3.VIEW,"an act's button by Enter: the eye not at its first phase's authored view");
  need("vantage",r=>r.shown===false||r.toView<=UX3.VIEW,"a vantage's button: the eye not at its view");
  need("centre",r=>r.shown===false||(r.targetToEvent<=UX3.CENTRE&&Math.abs(r.clock-r.eventClock)<1e-6&&r.fc),"\"Go to this moment\": the event not centred, or the clock not at its start, or Follow still on");
  need("follow-off",r=>r.fc&&r.scrubMoved<=UX3.EPS&&r.playMoved<=UX3.EPS,"Follow off by a drag: a cross-phase drag or Play moved the eye");
  need("paper",r=>r.mode==="staff"&&r.scrubMoved<=UX3.EPS&&r.playMoved<=UX3.EPS,"the paper map: its plan moved on a drag or while the clock played");
  const R=L.reduced||{};
  if(!R.play) f.push("ux3 reduced motion: not run");
  else if(!(R.play.rm===true&&R.play.movedElse.length===0&&R.play.heldMoved<=UX3.EPS&&R.play.below===0&&R.play.to>R.play.from)) f.push("ux3 reduced motion, Play: the eye moved in a frame that reached no event's start, or the pause did not hold it "+JSON.stringify(R.play));
  if(!R.scrub) f.push("ux3 reduced motion, a cross-phase drag: not run");
  else if(!(R.scrub.moved<=UX3.EPS&&R.scrub.ph1!==R.scrub.ph0)) f.push("ux3 reduced motion, a cross-phase drag: the eye moved "+JSON.stringify(R.scrub));
  const P=(L.phone||{}).chooser;
  if(!P) f.push("ux3 a phone's chooser: not run");
  else if(!(P.opened&&P.chose&&P.sel==="e:"+P.chose&&P.moved<=UX3.EPS&&P.ph1!==P.ph0)) f.push("ux3 a phone's chooser by taps: not opened, the event not selected, the case not across a phase, or the eye moved "+JSON.stringify(P));
  return f;
}
module.exports.checkUx3=checkUx3;

/* UI/UX roadmap step 4 (docs/UX_ART_AUDIT.md UA-03, UA-04): the live block "ux4" (tools/visual/ux4.js runBlock), judged.
   - grades (UA-04): with the key opened from the card (a real click, or a tap on the phone's page), each of CONF_TEXT's three sentences on screen
     (inside the viewport, topmost at its middle) at every layout the block visits, and none of TIMING_TEXT's (the timing grades are not the
     position grades);
   - focus (decisions 117, 118): on each fresh page the primary action focused at load; Tab, Tab, Tab and Shift+Tab inside the card in its order
     (the stay, the key's button, the primary, the key's button); Esc and the stay button close it where it stands (the eye and the clock moved at
     most EPS) with the focus on Play;
   - first (UA-03): the card's buttons inside the card and on screen; the unobstructed share of the first screen at least FREE at 1600 x 900 and
     1366 x 768 and, on the phone's page, at least the phone's first-screen baseline (UNOBSTRUCTED_PHONE, the case phone-390-first's) */
/* FREE by viewport: the audit's 0.70 at 1600 x 900; at 1366 x 768 the owner's choice (17 November 2026, as recommended: the timeline kept beside
   the welcome) measures 0.6875, under the audit's 0.70, accepted as measured by the owner's answer of the same day ("Your recommendations for
   all"); held at it rounded down to 0.1 point. LUM: the battle area's
   median at 04:00 at 1600 x 900 at least LUM (the base build's 31.9 times 1.6; the owner's decision on decision 71, the light lifted 1.66 times, N3 kept by the owner's answer) */
const UX4={EPS:1e-6, FREE:{"1600x900":0.70,"1366x768":0.687}, PHONE_FREE:0.540, LUM:51.0, TAB:["fr-close","fr-grades","fr-tour","fr-grades"]};
module.exports.UX4=UX4;
function checkUx4(L,so){
  const f=[]; if(!L) return ["ux4: no record"];
  const G=L.grades||[];
  if(!G.length) f.push("ux4 grades: not run");
  G.forEach(r=>{ const miss=["A","B","C"].filter(g=>!(r.on&&r.on[g]));
    if(miss.length) f.push("ux4 grades "+r.vp+" ("+r.how+", "+r.where+"): "+miss.join(", ")+" not on screen with the key open");
    if(r.timing&&r.timing.length) f.push("ux4 grades "+r.vp+": the timing grades' words shown with the key ("+r.timing.join(", ")+")"); });
  if(!so&&G.length<9) f.push("ux4 grades: "+G.length+" layouts, not 9");
  const F=L.first||[];
  if(F.length<(so?2:3)) f.push("ux4 first: "+F.length+" fresh pages");
  F.forEach(r=>{ const w="ux4 first "+r.vp+": ";
    if(r.atLoad!=="fr-tour") f.push(w+"the focus at load on "+r.atLoad+", not the primary action");
    if(JSON.stringify(r.tab)!==JSON.stringify(UX4.TAB)) f.push(w+"Tab, Tab, Tab, Shift+Tab went to "+r.tab.join(", "));
    ["esc","stay"].forEach(k=>{ const x=r[k]; if(!x||x.card!==false||x.focus!=="play"||!(x.moved<=UX4.EPS)) f.push(w+k+": "+JSON.stringify(x)); });
    if(!r.boxes||!r.boxes.buttonsInCard) f.push(w+"a button outside the card or off the screen");
    const want=r.phone?UX4.PHONE_FREE:UX4.FREE[r.vp];
    if(r.lum&&!(r.lum.median>=UX4.LUM)) f.push(w+"the battle area's median luminance at 04:00 "+r.lum.median+", under "+UX4.LUM);
    if(!so&&!r.phone&&r.vp==="1600x900"&&!r.lum) f.push(w+"the battle area's luminance not measured");
    if(!r.boxes||!(r.boxes.unobstructed>=want)) f.push(w+"the unobstructed share "+(r.boxes&&r.boxes.unobstructed)+", under "+want); });
  checkCard(L.card,so).forEach(x=>f.push(x));
  return f;
}
/* the roadmap of 1 January 2027, PR 0 (docs/ui-ux-audit-2026-12-31-dcf01b4/ROADMAP.md; F-29, F-30): the first card's way in. On a fresh page at thirteen sizes its
   title and its three buttons whole, in sight and topmost, the focus on the primary action; the keys that scroll text scroll its text and never close it; only a
   key that acts closes it, or ends the opening; a phone turned and a window made short keep all of it; in the smallest windows, where the card itself scrolls, the
   focused button in sight at load and at each Tab, and the text's two ends reached. Until PR 0 eight of them failed, and every reading key closed the card */
function checkCard(C,so,only){   /* only: the parts asked for alone (ux4.js cardBlock's o.only), the counts then not asked */
  const f=[]; if(!C) return ["ux4 card: no record"];
  const V=require("./ux4.js"), want=so?V.CARD_SO.length:V.CARD_VIEWS.length, S=C.sizes||[], asked=n=>!only||only.indexOf(n)>=0;
  const faults=r=>{ const b=[]; if(!r.open) b.push("the card not open"); if(!r.title) b.push("the title cut"); (r.buttons||[]).forEach(x=>{ if(!x.whole||!x.top) b.push(x.id+" "+(x.whole?"under something":"cut or out of sight")+" ("+x.box+", the card "+r.card+")"); });
    if(!r.focusIn) b.push("the focus ("+r.focus+") out of sight"); return b; };
  if(!only&&S.length!==want) f.push("ux4 card: "+S.length+" fresh pages, not "+want);
  S.forEach(r=>{ const b=faults(r); if(r.focus!=="fr-tour") b.push("the focus on "+r.focus+", not the primary action"); if(b.length) f.push("ux4 card "+r.vp+": "+b.join("; ")); });
  if(!only&&(C.turn||[]).length!==4) f.push("ux4 turn: "+(C.turn||[]).length+" windows changed, not 4");
  (C.turn||[]).forEach(r=>{ const b=faults(r); if(b.length) f.push("ux4 "+r.vp+": "+b.join("; ")); });
  const K=C.keys;
  if(!asked("390x844")){}
  else if(!K||K.read.length!==V.READ_KEYS.length||K.idle.length!==V.IDLE_KEYS.length||K.act.length!==V.ACT_KEYS.length) f.push("ux4 keys: not all pressed");
  else {
    K.read.forEach(x=>{ const down=/Down|End/.test(x.key), moved=down?x.to>x.from:x.to<x.from, at=x.key==="End"?x.to>=x.end-1&&x.lastIn:x.key==="Home"?x.to===0:true;
      if(!x.open||x.focus!=="fr-tour"||!moved||!at) f.push("ux4 keys: "+x.key+(x.open?"":" closed the card")+" (the text from "+x.from+" to "+x.to+" of "+x.end+", focus "+x.focus+")"); });
    K.idle.forEach(x=>{ if(!x.open||!x.same||x.focus!=="fr-tour") f.push("ux4 keys: "+x.key+", which does nothing, "+(x.open?"changed something":"closed the card")); });
    K.act.forEach(x=>{ if(x.open||!x.did) f.push("ux4 keys: "+x.key+" on the card: "+(x.open?"the card still open":"closed")+", "+x.want+(x.did?" done":" not done")); }); }
  if(!only&&(C.floor||[]).length!==V.FLOOR_VIEWS.length) f.push("ux4 card: "+(C.floor||[]).length+" of the smallest windows, not "+V.FLOOR_VIEWS.length);
  (C.floor||[]).forEach(r=>{ const b=[]; if(r.load.focus!=="fr-tour"||!r.load.focusIn) b.push("at load the focus ("+r.load.focus+") "+(r.load.focusIn?"":"out of sight")); r.tabs.forEach(x=>{ if(!x.focusIn) b.push("after Tab "+x.focus+" out of sight"); });
    if(!r.end.open||!(r.end.at>0)) b.push("End "+JSON.stringify(r.end)); if(!r.home.open||r.home.at!==0||!r.home.title) b.push("Home "+JSON.stringify(r.home)); if(b.length) f.push("ux4 card "+r.vp+": "+b.join("; ")); });
  const O=C.opening;
  if(!asked("opening")){}
  else if(!O||!O.begun||!O.begun.on) f.push("ux4 opening: not begun from the card");
  else { O.idle.forEach(x=>{ if(!x.on||x.focus!=="tour-next") f.push("ux4 opening: "+x.key+", which does nothing there, "+(x.on?"moved the focus to "+x.focus:"ended it")); });
    if(!O.act||O.act.on||O.act.pres!=="watch") f.push("ux4 opening: 2 did not end it and open Watch: "+JSON.stringify(O.act)); }
  return f;
}
module.exports.checkUx4=checkUx4; module.exports.checkCard=checkCard;
/* UI/UX roadmap step 5 (docs/UX_ART_AUDIT.md UA-08, Direction B on the paper map; the live block "ux5", tools/visual/ux5.js): the paper plate as entered by
   real clicks at 1600 x 900, 1366 x 768 and 1280 x 720 (check:selftest: 1366 x 768 and the window then 1280 x 720), north, one scale and the scale bar at
   PAPER's tolerances, the field inside the free rectangle it is framed in, the neatline round that rectangle (PLATE.OUT, NEAT px, within 1 px), no
   counter beyond the neatline's inner side, at least TWELVE_MIN of the step's twelve villages drawn, the cartouche drawn with the words the data give
   it; a real drag standing the plate down and the Overview's button bringing it back; a phone's paper map by taps the surround alone (no neatline, no
   cartouche: the phone case, phone-390-paper, checked as before; the owner's decision of 18 November 2026).
   TWELVE_MIN by viewport: the counts this build draws as entered at 09:30 by real input under the owner's decision on decision 302 (b) (18 November
   2026, option (b): the names laid after the counters and before the other labels while the plate stands): 7, 5 and 7, the audit's 10 of 12 not met
   and accepted as measured with that option (option (a), the names laid first, drew 12 at each size at a cost the owner declined:
   docs/ux-step5-evidence/README.md); the base build draws 0, 1 and 0 there */
const UX5={NEAT:7, TWELVE_MIN:{"1600x900":7,"1366x768":5,"1280x720":7}};
module.exports.UX5=UX5;
function checkUx5(L,so){
  const f=[]; if(!L) return ["ux5: no record"];
  const E=L.entered||[];
  if(E.length<(so?2:3)) f.push("ux5 entered: "+E.length+" views, not "+(so?2:3));
  E.forEach(r=>{ const w="ux5 "+r.how+" "+r.vpName+": ", P=r.paperMap;
    if(r.mode!=="staff"||!P){ f.push(w+"not on the paper map"); return; }
    if(!(Math.abs(P.north)<=PAPER.north)) f.push(w+"north "+P.north+" degrees off up");
    if(!(P.spread<=PAPER.spread)) f.push(w+"the scale's spread "+P.spread);
    if(!(P.scaleBar&&P.scaleBar.err!==null&&P.scaleBar.err<=PAPER.scaleBar)) f.push(w+"the scale bar "+JSON.stringify(P.scaleBar));
    /* the December 2026 roadmap's PR 4 (decision D4): until it the whole modelled ground inside the free rectangle */
    const G=r.frame||{}; if(!(G.tested>1500)||!G.out||G.out.length||G.covered.length) f.push(w+"beyond the neatline or under a panel: "+JSON.stringify((G.out||["not read"]).concat(G.covered||[]).slice(0,6))+" ("+G.tested+" places tested)");
    const fr=G.free||[0,0,0,0], n=UX5.NEAT, want=[fr[0]-n,fr[1]-n,fr[2]+n,fr[3]+n];
    if(!r.neatline) f.push(w+"no neatline round the free map");
    else if(want.some((v,i)=>Math.abs(v-r.neatline[i])>1)) f.push(w+"the neatline at "+JSON.stringify(r.neatline)+", not round the free rectangle ("+JSON.stringify(want)+")");
    if(r.countersOutside.length) f.push(w+r.countersOutside.length+" counters beyond the neatline: "+r.countersOutside.join(" "));
    const tm=UX5.TWELVE_MIN[r.vpName];
    if(tm===undefined) f.push(w+"no bar for the twelve villages at this size (thresholds.js UX5.TWELVE_MIN)");
    else if(!(r.twelveDrawn>=tm)) f.push(w+r.twelveDrawn+" of the twelve villages drawn, under "+tm+" ("+r.twelve.filter(t=>!t.drawn).map(t=>t.name).join(", ")+" not)");
    if(!(r.clock===570)) f.push(w+"entered at "+r.clock+", not at 09:30 (570)");
    if(!r.cartouche) f.push(w+"no cartouche");
    else if(!r.cartWant||JSON.stringify(r.cartWords)!==JSON.stringify(r.cartWant)) f.push(w+"the cartouche says "+JSON.stringify(r.cartWords)+", not "+JSON.stringify(r.cartWant)); });
  const D=L.downBack;
  if(!D) f.push("ux5 down and back: not run");
  else { if(D.down.neatline||D.down.cartouche||D.down.framed!==false) f.push("ux5 down: after a real drag the plate stands ("+JSON.stringify(D.down)+")");
    if(!D.back.neatline||!D.back.cartouche||D.back.framed!==true) f.push("ux5 back: the Overview's button did not bring the plate back ("+JSON.stringify(D.back)+")");
    if(D.back.countersOutside&&D.back.countersOutside.length) f.push("ux5 back: counters beyond the neatline: "+D.back.countersOutside.join(" ")); }
  const Ph=L.phone;
  if(!Ph||Ph.mode!=="staff") f.push("ux5 phone: the paper map not entered by its taps");
  else { if(Ph.surround!==true) f.push("ux5 phone: the surround not drawn");
    if(Ph.neatline||Ph.cartouche) f.push("ux5 phone: the neatline or the cartouche drawn below 720 px");
    const G=Ph.frame||{}; if(!(G.tested>1500)||!G.out||G.out.length||G.covered.length) f.push("ux5 phone: beyond the free rectangle or under a panel: "+JSON.stringify((G.out||["not read"]).concat(G.covered||[]).slice(0,6))); }
  return f;
}
module.exports.checkUx5=checkUx5;

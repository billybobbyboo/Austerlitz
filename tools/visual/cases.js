/* The visual harness's cases: Stage 0's baseline cases and those every stage since added (30; tools/visual/README.md). Each case fixes the clock, the presentation, the ground style,
   the camera and any selection, so a later build can be compared with this one.
   cam: [px,py,pz, tx,ty,tz] in world units; aim: {map:[mx,my], dir:[dx,dy,dz], r} places the
   camera r units from the ground point under a map coordinate, along dir.
   interact: real pointer input, applied after the camera is placed (exercises bindCanvas). */
module.exports = [
  /* roadmap step 1 (T-6): expect, the state a fresh page must stand in: 04:00, Study, the landscape, the first-run card open (decision 113);
     thresholds.js expectState holds every case to it (the other cases' expected state comes from their own fields) */
  { name:"first-run", viewport:[1600,900], fresh:true, expect:{t:240},
    note:"What a first-time visitor sees, untouched." },
  /* Stage 7C (docs/STAGE7_SPEC.md section 6, 7C; owner decisions 114, 118, 121): the opening, each step on a fresh page reached as a visitor
     reaches it, by real clicks on the card's primary action and the bar's Next (opening: the step's index, or "end" for Finish pressed on the
     last step); their limits and baselines are what the 7C build measures there. Listed with the fresh 1600 x 900 cases, which run first */
  { name:"opening-1", viewport:[1600,900], fresh:true, opening:0, note:"The opening's first step (tour stop 1, 04:00), by a click on the card's primary action." },
  { name:"opening-2", viewport:[1600,900], fresh:true, opening:1, note:"The opening's second step (tour stop 6, 08:45); then real keys: Esc, Enter on Next, Space on Skip." },
  { name:"opening-3", viewport:[1600,900], fresh:true, opening:2, note:"The opening's third step (tour stop 7, 11:00)." },
  { name:"opening-4", viewport:[1600,900], fresh:true, opening:3, note:"The opening's last step (tour stop 8, 14:30)." },
  { name:"opening-end", viewport:[1600,900], fresh:true, opening:"end", note:"Where the opening leaves the visitor: 04:00, Study on the Now tab, the Overview, Play focused (decision 118)." },
  { name:"opening-1-laptop", viewport:[1280,720], fresh:true, opening:0, note:"The opening's first step at 1280 x 720." },
  /* Stage 7B (owner decision 122) had narrow-390 here, the first screen at 390 x 844 at density 1, recorded; retired by owner decision 233 (a)
     (22 October 2026): phone-390-first measures that screen as a phone, with the device */
  /* roadmap step 6 item 3 Part B (docs/STEP6_SPEC.md section 4.5; decision 228 (a)): the phone cases. Each on a fresh page with a device
     (density 3, touch, a phone's user agent: harness.js PHONE_DEVICES), reached by real taps as a visitor reaches it (phone: the state; the clock
     and the dossier's selection set by the app's own functions, as noted):
     "first" the page untouched; "explore" a tap on "Explore on my own", then the clock set to t (09:30: the phase's view, framed by the app);
     "dossier" then Saint-Hilaire's division selected (select(), as a tap on its counter does); "watch" then Watch by a tap, through the Menu;
     "layers" then the Layers panel by a tap, through the Menu. Their limits are measured once on the build that adds the layout and set on
     the owner's word (decision 232 (a), thresholds.js). Listed before first-run-laptop, so that the harness's last page, on which the self-test runs,
     stays the 1366 x 768 one */
  { name:"phone-390-first", viewport:[390,844], fresh:true, device:"ios", phone:"first", expect:{t:240},
    note:"A phone held upright, 390 x 844 (an iPhone 12-15), the first screen." },
  { name:"phone-390-explore", viewport:[390,844], fresh:true, device:"ios", phone:"explore", t:570,
    note:"390 x 844 after \"Explore on my own\", at 09:30: the phase's view framed into the free area." },
  { name:"phone-390-dossier", viewport:[390,844], fresh:true, device:"ios", phone:"dossier", t:570, select:["f","sthilaire"],
    note:"390 x 844, Saint-Hilaire's dossier open as a sheet." },
  { name:"phone-390-watch", viewport:[390,844], fresh:true, device:"ios", phone:"watch", t:570, presentation:"watch",
    note:"390 x 844 in Watch." },
  { name:"phone-390-layers", viewport:[390,844], fresh:true, device:"ios", phone:"layers", t:570,
    note:"390 x 844 with the Layers panel open." },
  { name:"phone-360-explore", viewport:[360,800], fresh:true, device:"android", phone:"explore", t:570,
    note:"The narrowest phone of the five, 360 x 800, after \"Explore\"." },
  { name:"phone-430-explore", viewport:[430,932], fresh:true, device:"ios", phone:"explore", t:570,
    note:"The widest phone held upright, 430 x 932, after \"Explore\"." },
  { name:"phone-844x390-explore", viewport:[844,390], fresh:true, device:"ios", phone:"explore", t:570,
    note:"A phone held landscape, 844 x 390: the layout above 720 px with its fixes (decision 226), after \"Explore\"." },
  /* roadmap step 6 item 1 (docs/STEP6_SPEC.md sections 12-14): decision 237 (a), the owner's iPhone at the viewport its report gave (P1), and
     decision 238 (a), the paper map entered as a visitor enters it ("paper": the Layers panel through the Menu, its Paper map button, its close) */
  { name:"phone-402x714-explore", viewport:[402,714], fresh:true, device:"ios", phone:"explore", t:570,
    note:"The owner's iPhone 17 Pro in Safari, 402 x 714 (the viewport P1's report gave, decision 237), after \"Explore\"." },
  { name:"phone-390-paper", viewport:[390,844], fresh:true, device:"ios", phone:"paper", t:570, mode:"staff",
    note:"390 x 844, the paper map entered by its taps (the Menu, Layers, Paper map, the panel closed): the whole field in the free area (decision 238)." },
  /* the final audits' Stage 6, WP-09 (CL-UX-01; decision 306): a desktop's browser at 400%, reached by clicks (harness.js PHONE_DEVICES.zoom): the
     phone layout by its pointer:fine query (app.js PHONE_Q), its limits as measured on the reflow PR's build (thresholds.js) */
  { name:"zoom-320x256-explore", viewport:[320,256], fresh:true, device:"zoom", phone:"explore", t:570,
    note:"WCAG 1.4.10's reflow width: a 1280 x 1024 screen at 400%, 320 x 256 at density 4, after \"Explore\"." },
  { name:"zoom-400x225-explore", viewport:[400,225], fresh:true, device:"zoom", phone:"explore", t:570,
    note:"A 1600 x 900 screen at 400%, 400 x 225 at density 4, after \"Explore\"." },
  { name:"first-run-laptop", viewport:[1366,768], fresh:true, expect:{t:240},
    note:"The same on a common laptop viewport." },
  { name:"overview-field", viewport:[1600,900], t:570, presentation:"study", mode:"terrain",
    cam:[-195,92,156,-33,4,-2], note:"Full battlefield from the west at 09:30 (Field vantage)." },
  { name:"overview-plan", viewport:[1600,900], t:570, presentation:"watch", mode:"terrain",
    cam:[-27,272,41,-27,0,9], note:"Operational overview from above (Overview vantage), Watch mode." },
  { name:"close-sokolnitz", viewport:[1600,900], t:500, presentation:"watch", mode:"terrain",
    aim:{map:[210,362], dir:[-0.62,0.46,0.64], r:58}, note:"Close view of Sokolnitz and the lower Goldbach, 08:20." },
  { name:"staff-paper", viewport:[1600,900], t:570, presentation:"study", mode:"staff",
    cam:[-27,272,41,-27,0,9], note:"Paper map, Overview vantage, 09:30." },
  { name:"pratzen-low", viewport:[1600,900], t:590, presentation:"watch", mode:"terrain",
    aim:{map:[285,289], dir:[-1.0,0.13,0.18], r:70}, note:"Low angle from the Goldbach up the west face of the Pratzeberg, 09:50." },
  { name:"pratzen-orbit-min", viewport:[1600,900], t:590, presentation:"watch", mode:"terrain",
    cam:[23,26,55,-31,10,-13], interact:{target:"deepest", wheel:24, dragY:-700, aim:"deepest"},
    note:"Centre (as a click on a name does) on the place or formation from which the closest, lowest orbit reaches furthest into the ground, zoom fully in, drag to the lowest pitch and turn toward the hill: the path that put the eye inside it." },
  { name:"selected-formation", viewport:[1600,900], t:570, presentation:"study", mode:"terrain",
    select:["f","sthilaire"], aim:{map:"sthilaire", dir:[-0.55,0.62,0.56], r:86},
    note:"Saint-Hilaire's division selected in Study: dossier card open, family highlighted." },
  { name:"watch-selected", viewport:[1600,900], t:585, presentation:"watch", mode:"terrain",
    select:["f","kamensky"], aim:{map:"kamensky", dir:[-0.55,0.62,0.56], r:80},
    note:"A formation selected while in Watch mode." },
  { name:"hybrid-dimmed", viewport:[1600,900], t:600, presentation:"watch", mode:"hybrid",
    select:["f","c_iv"], aim:{map:[285,289], dir:[-0.7,0.45,0.55], r:95},
    note:"Hybrid mode with a corps highlighted, so most blocks are drawn at the dimmed scale." },
  /* Stage 2B: every case above runs at the default display factor (4x), its camera re-framed to the drawn ground
     (app.js placeCamera); these two run the low Pratzen view at true scale and at the model's own scale (the
     drawing before 2B), with the same thresholds */
  { name:"pratzen-low-1x", viewport:[1600,900], t:590, presentation:"watch", mode:"terrain", factor:1,
    aim:{map:[285,289], dir:[-1.0,0.13,0.18], r:70}, note:"The low Pratzen view at true scale: formations drawn as footprints." },
  { name:"pratzen-low-10x", viewport:[1600,900], t:590, presentation:"watch", mode:"terrain", factor:"model",
    aim:{map:[285,289], dir:[-1.0,0.13,0.18], r:70}, note:"The low Pratzen view at the model's own vertical scale (GEOREF.EXAG, the drawing before 2B)." },
  /* Stage 2E (docs/STAGE2_SPEC.md sections G.2 and J): the true north-up paper map. paper:"frame" frames the whole modelled
     ground in the part of the screen no panel covers, as entering the paper map does; an aim centres its point there at the
     zoom its distance gives the landscape eye. cam is what a build before 2E uses instead (its tilted staff map, Overview) */
  { name:"paper-north-up", viewport:[1600,900], t:570, presentation:"study", mode:"staff", paper:"frame", cam:[-27,272,41,-27,0,9],
    note:"The paper map as entered: north up, the whole field framed clear of the panels, Study, 09:30." },
  { name:"paper-close", viewport:[1600,900], t:500, presentation:"study", mode:"staff",
    aim:{map:[210,362], dir:[-0.62,0.46,0.64], r:58}, note:"The paper map close on Sokolnitz and the lower Goldbach, Study, 08:20." },
  { name:"paper-drawer", viewport:[1600,900], t:570, presentation:"study", mode:"staff",
    select:["f","sthilaire"], aim:{map:"sthilaire", dir:[-0.55,0.62,0.56], r:86}, note:"The paper map with Saint-Hilaire's division selected: dossier open, family highlighted." },
  { name:"paper-laptop", viewport:[1280,720], t:570, presentation:"study", mode:"staff", paper:"frame", cam:[-27,272,41,-27,0,9],
    note:"The paper map as entered, on a 1280 x 720 screen." },
  /* Stage 3B (docs/STAGE3_SPEC.md section B.2; owner decision 58): below 1080 px the rail starts hidden and the dispatch stays a
     card over the map, as before 3B. The Field vantage in Study at 09:30, as overview-field */
  { name:"narrow-1024", viewport:[1024,768], t:570, presentation:"study", mode:"terrain", cam:[-195,92,156,-33,4,-2],
    note:"Study at 1024 x 768: below 1080 px the dispatch stays a card (Stage 3B, decision 58), folded to one row since PR 5a (the owner's word of 2 January 2027)." },
  /* the December 2026 roadmap's PR 5 (docs/audit-2026-12/ROADMAP.md; MA-19, UA-07): the small windows, 721 to 1079 px wide and 431 to 600 px tall, Study with the dispatch sheet
     closed to its title and the tools behind the Menu; at 09:00, the owner's hour, the Field vantage as narrow-1024 */
  { name:"small-800x450", viewport:[800,450], t:540, presentation:"study", mode:"terrain", cam:[-195,92,156,-33,4,-2],
    note:"Study at 800 x 450: the sheet closed to its title, the tools behind the Menu (the December 2026 roadmap's PR 5)." },
  { name:"small-1024x600", viewport:[1024,600], t:540, presentation:"study", mode:"terrain", cam:[-195,92,156,-33,4,-2],
    note:"Study at 1024 x 600: the same layout (PR 5)." },
  /* the roadmap of 1 January 2027's PR 5a (docs/ui-ux-audit-2026-12-31-dcf01b4/ROADMAP.md; F-13): a tablet held upright, the phase text folded to one row; at 08:45, where it covered
     the attackers, the Field vantage as narrow-1024 */
  { name:"tablet-768x1024", viewport:[768,1024], t:525, presentation:"study", mode:"terrain", cam:[-195,92,156,-33,4,-2],
    note:"Study at 768 x 1024: the phase text folded to its hour and title (the roadmap of 1 January 2027's PR 5a)." },
  { name:"tablet-820x1180", viewport:[820,1180], t:525, presentation:"study", mode:"terrain", cam:[-195,92,156,-33,4,-2],
    note:"Study at 820 x 1180: the same layout (PR 5a)." },
  /* Stage 3C (docs/STAGE3_SPEC.md sections B.3 and H): the phase-8 Overview, where two Allied arrows' heads lay under the old
     timebar; in Study and in Watch, at 14:40 */
  { name:"ph8-overview-study", viewport:[1600,900], t:880, presentation:"study", mode:"terrain", cam:[-27,272,41,-27,0,9],
    note:"Phase 8 (14:40), the Overview vantage, Study." },
  { name:"ph8-overview-watch", viewport:[1600,900], t:880, presentation:"watch", mode:"terrain", cam:[-27,272,41,-27,0,9],
    note:"Phase 8 (14:40), the Overview vantage, Watch." },
  /* Stage 5E (docs/STAGE5_SPEC.md section D.6; decision 91): the eye-level vantage, the one camera path below the floor. eyes chooses
     the headquarters ("Whose eyes?"), eye stands at it; cam is the camera before the eye is entered (and what a build before 5E shows) */
  { name:"eye-zuran", viewport:[1600,900], t:510, presentation:"watch", mode:"terrain", eyes:"fr", eye:true, cam:[-195,92,156,-33,4,-2],
    note:"Eye level at Napoleon's headquarters on the Zuran, 08:30, at the 4x default: the Command view's reading, the eye 3 m (scaled) up." },
  { name:"eye-zuran-1x", viewport:[1600,900], t:510, presentation:"watch", mode:"terrain", factor:1, eyes:"fr", eye:true, cam:[-195,92,156,-33,4,-2],
    note:"The same at true scale (1x): the eye 3 m above the ground as drawn, the relief honest." },
  /* Stage 5F (docs/STAGE5_SPEC.md section E.4; decision 94): the Plans tab, both plans, at the Overview, where the tab flies while the
     camera has not been moved (cam is the Overview preset); its drop limit is what the 5F build drops there. The moved-camera case stays
     a recorded finding (section 0.3 item 14), the fix a task after Stage 5 */
  { name:"plans-overview", viewport:[1600,900], t:570, presentation:"study", mode:"terrain", plan:"both", cam:[-27,272,41,-27,0,9],
    note:"The Plans overlay with both plans (chosen in the Plans tab; the rail back on its Now tab), at the Overview vantage, Study, 09:30." }
];

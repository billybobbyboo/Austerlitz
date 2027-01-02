#!/usr/bin/env node
/* Stage 2 Part A, section A: every call of the height functions in the bundled sources.
   node tools/stage2/height-sites.js [--json out.json]
   Parses each bundled source with acorn and lists every call to height(), hAt(), groundY(), groundYFast() (since 8F's prerequisite 2),
   localHeight() and gridAt(gridH, ...) with file, line and the enclosing
   top-level (and innermost named) function. The classification (model or presentation) is
   made by hand in docs/STAGE2_SPEC.md §A; this script only finds the sites, so that the
   inventory can be re-checked and 2B's guard can be tested against it. */
const fs=require("fs"), path=require("path"), acorn=require("acorn");
const ROOT=path.resolve(__dirname,"..",".."), FILES=["world.js","symbols.js","app.js","analysis.js","data.js","geo.js"];
const NAMES=new Set(["height","hAt","groundY","groundYFast","localHeight"]);   /* groundYFast since 8F's prerequisite 2: groundY on a compact copy */
const rows=[];
for(const f of FILES){
  const src=fs.readFileSync(path.join(ROOT,f),"utf8");
  const ast=acorn.parse(src,{ecmaVersion:2020,sourceType:"script",locations:true});
  (function walk(n,top,inner){
    if(!n||typeof n.type!=="string") return;
    let t=top, i=inner;
    if(/Function/.test(n.type)){
      const nm=n.id&&n.id.name; if(nm){ if(!t) t=nm; i=nm; }
    }
    if(n.type==="VariableDeclarator"&&n.init&&/Function/.test(n.init.type)){ if(!t) t=n.id.name; i=n.id.name; }
    if(n.type==="Property"&&n.value&&/Function/.test(n.value.type)&&n.key){ i=(n.key.name||n.key.value); }
    if(n.type==="CallExpression"&&n.callee.type==="Identifier"){
      const c=n.callee.name;
      const grid=c==="gridAt"&&n.arguments[0]&&n.arguments[0].name==="gridH";
      if(NAMES.has(c)||grid) rows.push({file:f,line:n.loc.start.line,call:grid?"gridAt(gridH)":c,top:t||"(top level)",inner:i||t||"(top level)",
        text:src.split("\n")[n.loc.start.line-1].trim().slice(0,140)});
    }
    for(const k in n){ if(k==="loc") continue; const v=n[k];
      if(Array.isArray(v)) v.forEach(x=>walk(x,t,i)); else if(v&&typeof v.type==="string") walk(v,t,i); }
  })(ast,null,null);
}
/* the classification of docs/STAGE2_SPEC.md §A, by enclosing function (top > inner):
   model:        true model units must stay (height, relief, viewshed, line of sight, knowledge, dossier metres, cover
                 classification on local relief, and the tests of those);
   presentation: a drawn position or the drawn ground; in 2B these read the display height (displayY / groundY);
   test:         a runtime check of the drawn scene (compares against the drawn ground). */
const CLASS={
  "world.js:height":"model","world.js:hAt":"model","world.js:buildGrid":"model","world.js:buildFaceFacts":"model",
  /* Stage 2B: the display height is defined from the model height; the camera presets, authored over the model
     ground, are re-framed from it; the ground mesh is built on the model surface (land cover, the elevation tint and
     the going classes are read from it) and then drawn at the display factor by scaleGround. Since roadmap step 1 (T-2)
     those lines are groundGeometry, which buildWorld calls (the same site, moved unchanged) */
  /* January 2027, the real ground: the streams' level under the land and the height above it, read by the land cover; the ice's edge laid on the drawn ground, and
     the self-test's reading of it */
  "world.js:buildFloor":"model","world.js:localHeight":"model","world.js:layMere":"presentation","world.js:meshHeight":"presentation","app.js:extrasChecks > edgeLow":"test",
  "world.js:displayHeight":"model","world.js:authoredLift":"model","world.js:groundGeometry":"model",
  "world.js:groundY":"presentation","world.js:ribbon":"presentation","world.js:mereLevel":"presentation",
  "world.js:buildSettlements":"presentation","world.js:buildWoods":"presentation",
  "world.js:buildApron > v":"presentation","world.js:buildMarshSymbols":"presentation","world.js:buildAnalysis":"presentation",
  "world.js:mistSheet":"presentation","world.js:buildMist":"presentation",
  "app.js:makeBlock > seatLocal":"presentation","app.js:spriteFloor":"presentation","app.js:buildFeatureGlyphs":"presentation",
  "app.js:updateTrail":"presentation","app.js:groundPts":"presentation","app.js:buildObjective":"presentation",
  "app.js:buildPlateauRing":"presentation","app.js:updateSelRing":"presentation","app.js:buildEventLayer":"presentation",
  "app.js:hasLOS":"model","app.js:knowledgeOf":"model","app.js:planRibbon > build":"presentation","app.js:planStaging":"presentation",
  "app.js:planObjective":"presentation","app.js:updatePlanLinks":"presentation","app.js:setPlan":"presentation",
  "app.js:settleBlock":"presentation","app.js:placeBlock":"presentation","app.js:updateVisibility > placeSprite":"presentation","app.js:updateVisibility":"presentation",
  "app.js:pickAt":"presentation","app.js:camGround":"presentation","app.js:centreOnMap":"presentation","app.js:onScreen":"presentation",
  "app.js:dossierFeature":"model","app.js:dossierAnalysis":"model",
  /* Stage 2C: the overlays draped on the drawn ground, and the self-test that measures them against it */
  "app.js:drapeTri":"presentation","app.js:drapedRibbon":"presentation","app.js:buildArrow":"presentation","app.js:buildHalt":"presentation",
  "app.js:buildLine":"presentation","app.js:buildBoundary":"presentation","app.js:overlayDrape":"test",
  /* Stage 2D: the map layer's occlusion (the eye-to-anchor segment against the drawn ground) and the ground under the
     pointer (hover and picking by footprint): both read the drawn ground */
  "app.js:mlOccluded":"presentation","app.js:groundAt":"presentation",
  "app.js:figureError":"test","app.js:wp10Checks":"test",   /* the final audits' Stage 6, WP-10: the meres' check (the drawn ground under the ice) */
  "app.js:wp10pChecks":"test",   /* the final audits' Stage 6, WP-10: the streams' glint check's aim */
  "app.js:wp10gChecks > aim":"test",   /* the final audits' Stage 6, WP-10: the crowns' check's aim */
  "app.js:selfTest":"test","app.js:selfTest > centreEye":"test","app.js:selfTest > atFactor":"test","app.js:factorFacts":"test",
  /* Stage 2E: on the flat paper map the drawn scale is 0, so the apron's elevation tint (a colour, as buildFaceFacts' tint)
     reads the model height directly instead of the drawn height over the drawn scale; the self-test's paper-map checks
     project the drawn ground and compare it with the display height when the relief is back */
  "world.js:apronGeometry > push":"model","app.js:paperChecks":"test","app.js:paperChecks > scr":"test",
  /* Stage 2F: the local relief the cover classes are read on (COVER_ML, sampled from localHeight: the model's classes, drawn
     per point); roads and streams draped on the drawn ground; the self-test's cover truth (the model's class at a point),
     its road and stream draping, and its check of the woods' trees against the model's class */
  "world.js:buildCoverMl > exact":"model","world.js:drapeBase":"presentation",
  "world.js:goldbachMouths > on":"presentation",   /* January 2027: where the Goldbach's ribbon meets the Menitz mere's ice as drawn */
  "app.js:coverTruth":"test","app.js:roadDrape":"test","app.js:woodPlacement":"test",
  /* Stage 3D: the landscape camera (LANDCAM) and the Overview's fit read the drawn ground: the grabbed point's plane, the
     cursor's point a zoom scales about, the target anchored on its view ray, the double-click's focus, the field's edge */
  "app.js:fitOverview":"presentation","app.js:anchor":"presentation","app.js:panStart":"presentation","app.js:zoomAt":"presentation",
  "app.js:focusAt":"presentation",
  "app.js:landControls":"test","app.js:landKeysTouch":"test","app.js:cameraChecks3D":"test",
  /* Stage 4B: the self-test's shadow coverage reads the drawn ground under the free rectangle */
  "app.js:lightChecks":"test",
  /* Stage 4C: the self-test's atmosphere checks (the Overview's ground, the knowledge model's threshold) */
  "app.js:fogChecks":"test","app.js:atmoDayChecks":"test",
  /* Stage 4D: Follow's target stands on the drawn ground */
  "app.js:followGoal":"presentation","app.js:followStep":"presentation",
  "app.js:followFlow":"presentation","app.js:followStep > at":"presentation",   /* UI/UX roadmap step 3: Follow's caps, the drawn ground under the free map as the screen shows it; the step's pose on the drawn ground */
  /* Stage 4D: a drawn-on arrow's end, draped like the rest of its shaft; the self-test's day under Follow */
  "app.js:shaftEnd":"presentation","app.js:paceChecks":"test",
  /* Stage 4E: the self-test's ice and smoke checks against the drawn ground; since roadmap step 1 (T-2) the ice's drawn edge read
     exactly along each chord (chordLow: the drawn ground at every crossing of a grid line or a cell's diagonal) */
  "app.js:extrasChecks":"test","app.js:extrasChecks > chordLow":"test",
  /* Stage 5B: a confidence mark's size on screen (the paper map's cap) at its drawn ground */
  "app.js:confPlace":"presentation",
  /* Stage 5B: the self-test's drape of the marks against the drawn ground */
  "app.js:confDrape":"test","app.js:confChecks":"test","app.js:confDayChecks":"test",
  /* Stage 5D: the ground-cell patch (5B's, now shared), the skeleton's legs split on the drawn ground's triangles, its anchors'
     size on screen and the hover's projection, at the drawn ground */
  "app.js:groundPatch":"presentation","app.js:skelDrape":"presentation","app.js:skelPlaceMarks":"presentation","app.js:skelNear":"presentation",
  /* Stage 5D: the self-test's drape and size of the skeleton against the drawn ground */
  "app.js:skelChecks":"test","app.js:skelDayChecks":"test",
  /* Stage 6C: the self-test's side cue, a formation's position projected at its drawn ground */
  "app.js:kitDayChecks":"test",
  /* Stage 5E: the valley fog's rule over the viewshed's cells, read on the model's height exactly as knowledgeOf reads it (a model
     reading: the rule's threshold, ATMO.FOG_TOP_H); the eye at the headquarters, its target, and the camera floor at the eye, on the
     drawn ground */
  "app.js:eyesViewshed":"model","app.js:eyePlace":"presentation","app.js:eyeEnter":"presentation","app.js:camFloor":"presentation","app.js:clampCamera":"presentation",
  /* Stage 5E: the self-test's eye height and its fog threshold over the viewshed (the rule's own model height) */
  "app.js:eyesChecks":"test","app.js:eyesDayChecks":"test",
  /* Stage 5F: the ordered routes' dashes, clipped to the drawn ground's triangles, at their lift */
  "app.js:routeDrapePoly > v":"presentation","app.js:routeChecks":"test",
  /* Stage 8, implementation PR 8A (decision 253): the self-test's rendered check of the roads' and streams' ribbons, its camera aimed at the drawn ground */
  "app.js:ribbonVisibility":"test",
  /* Stage 8, implementation PR 8B (decisions 239, 241): the outlines' reach across the drawn ground (the eye's ray against its slope); the
     arrows' cap, each casing's two edges draped on the drawn ground and projected, and the ribbons laid again on it; the self-test's checks of
     both (its eye at Puntowitz on the drawn ground, a strip's breadth on screen at its lift, the outlines' bands projected at their lift) */
  "app.js:outlineReach":"presentation","app.js:capFactors > len":"presentation","app.js:ribbonRelayout":"presentation",
  "app.js:arrowChecks":"test","app.js:arrowChecks > lowView":"test","app.js:arrowChecks > clear":"test","app.js:arrowChecks > selfHid":"test","app.js:arrowChecks > behindView":"test","app.js:arrowChecks > sp2":"test",
  "app.js:kitDayChecks > hiddenFrom":"test","app.js:kitDayChecks > sp":"test",
  /* Stage 8, implementation PR 8E (decision 244 (a)): the slopes of the drawn ground under each animated man's or horse's feet (chords ahead
     and behind, fore and hind), which the gait's hook plants the feet on */
  "app.js:makeBlock > slopes":"presentation",
  /* the final audits' Stage 4, WP-04b: the limbered piece seated against its limber, its wheel's lowest point on the drawn ground */
  "app.js:makeBlock > afterSeat":"presentation",
  /* Stage 8, implementation PR 8F's prerequisite 2: groundY's own arithmetic on the drawn ground's compact heights (outside the grid it is
     groundY), read by the slopes above */
  "world.js:groundYFast":"presentation",
  /* the self-test's check (h), rewritten with 8F's prerequisite 2: a posed point's offset from the drawn ground (hOffs), the eye placed over a
     formation for the motion stretches (eye) */
  "app.js:selfTest > hOffs":"test","app.js:selfTest > eye":"test",
  /* the self-test's 8F block: the eye aimed at a place on the drawn ground (aim) */
  "app.js:selfTest > aim":"test",
  /* Stage 8, implementation PR 8G (decision 248 (a)): each building seated on the drawn ground under its footprint, read exactly
     (bldGround), its fences and walls laid from end to end on it (layBuildings > run); the meres' ice as drawn, where the plan keeps
     buildings off (v8Mere, the drawn ground's compact heights against the meres' own level); the self-test's check of both */
  "world.js:bldGround > rd":"presentation","world.js:bldGround":"presentation","world.js:layBuildings > run":"presentation","world.js:v8Mere":"presentation",
  "app.js:buildingChecks > rd":"test","app.js:buildingChecks":"test"
};
rows.forEach(r=>{ r.where=r.top+(r.inner!==r.top?" > "+r.inner:""); r.cls=CLASS[r.file+":"+r.where]||"UNCLASSIFIED"; });
/* the model-side exceptions inside presentation functions: the local relief used to choose where marsh symbols go */
rows.forEach(r=>{ if(r.file==="world.js"&&r.where==="buildMarshSymbols"&&r.call==="localHeight") r.cls="model"; });
const by={}; rows.forEach(r=>{ by[r.call]=(by[r.call]||0)+1; });
const byC={}; rows.forEach(r=>{ byC[r.cls]=(byC[r.cls]||0)+1; });
console.log("height-function call sites: "+rows.length+"  "+JSON.stringify(by)+"  "+JSON.stringify(byC));
rows.forEach(r=>console.log(r.file+":"+r.line+"\t"+r.cls+"\t"+r.call+"\t"+r.where+"\t"+r.text));
const un=rows.filter(r=>r.cls==="UNCLASSIFIED"); if(un.length){ console.log("UNCLASSIFIED sites: "+un.length); process.exitCode=1; }
/* --check (the 2B guard, run by tools/run-all.sh since Stage 2B): presentation sites must not call height() or hAt(),
   and every site must be classified (an unclassified site fails above) */
if(process.argv.includes("--check")){ const bad=rows.filter(r=>r.cls==="presentation"&&(r.call==="height"||r.call==="hAt"));
  console.log("presentation sites calling height()/hAt(): "+bad.length+(bad.length?" (they must read the display height)":"")); if(bad.length) process.exitCode=1; }
const md=process.argv.indexOf("--md"); if(md>0){
  const L=["| site | call | enclosing function | class |","|---|---|---|---|"];
  rows.forEach(r=>L.push("| `"+r.file+":"+r.line+"` | "+r.call+" | "+r.where+" | "+r.cls+" |")); fs.writeFileSync(process.argv[md+1],L.join("\n")+"\n"); }
const j=process.argv.indexOf("--json"); if(j>0) fs.writeFileSync(process.argv[j+1],JSON.stringify(rows,null,1));

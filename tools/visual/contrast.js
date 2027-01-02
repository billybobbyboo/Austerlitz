#!/usr/bin/env node
/* Stage 1 text-contrast check (docs/VISUAL_SPEC.md §6).
   node tools/visual/contrast.js <build.html> [--json out.json]     exit 1 if any visible text fails WCAG AA
   Drives the built page through the interface states where text appears (first run, Study, the formation,
   event, place and terrain dossiers, analysis, command, plans, layers, sources, tour, and the paper map with
   its dossier, tour and layers), reads every visible text element's computed colour, size and weight with the
   stack of translucent ancestor backgrounds and opacities, and composites it over two map backdrops taken from
   the Stage 0 screenshots: landscape #0C1116 and #A6AEB3, paper map #F1EDE1 and #D4D5C9. Text below 18 px (14 px
   bold) needs 4.5:1, larger text 3:1. CSS transitions are disabled so nothing is read mid-transition.
   Stage 2D: counters and all map text are DOM (the map layer, #maplayer), so they are read here like any page text. Map text
   sits on plates meant to meet AA over any ground: it is composited over black and white as well as the two backdrops
   (decision 38). Four states were added for what the contextual legend and the layer show only then: the terrain study,
   the going classes, a plan and the halt (legend-layers), true scale (legend-1x), the legend closed, and the hybrid view
   with a corps highlighted (dimmed counters; read in Study, since Watch then drew the view-mode control at 24% until it was
   hovered, a Stage 1 matter recorded in CHANGELOG.md; since 3C Watch's switch is in the timeline at full opacity); each state is
   drawn once before it is read (the layer lays out in a frame).
   Stage 2E: two paper-map states (the paper backdrops, as every state named staff-*): the overview as entered, and close
   on Sokolnitz.
   Stage 3B: Study as it opens (the Now tab, the legend closed), before the legend is opened for the states after it; and the
   Now tab in the paper theme.
   Stage 3C: Watch on the paper map and on the landscape (the presentation switch in the timeline, at full opacity).
   Stage 3E: the "?" overlay over the landscape and over the paper map.
   Stage 5E: "Whose eyes?": the dossier's reason, the eye-level vantage's caption, the paper map with a headquarters' reading.
   Stage 5G: the dossier with its day-track inset.
   Stage 7C: the opening's bar at a step (opening) and the screen it ends on (opening-end). Stage 7D: its bar while the clock plays
   between steps, paused (opening-playing). Roadmap step 3 (question 163): after the states, the six start-up cases of boot-check.js.
   Decision 141 (roadmap step 1, docs/FINAL_AUDIT.md T-0): the type is embedded (fonts.css), and no visible text may be drawn in any other
   face. Which fonts draw a text depends only on its computed font (the family list, weight, style, stretch, variant and synthesis), its
   text-transform, its language and its characters. So every text element read here, in every state, adds its characters to the set kept
   for its computed font; after the last state, each set is drawn once into a probe element set in that font, on the same page, and the
   Chrome DevTools Protocol is asked which platform fonts drew it (CSS.getPlatformFontsForNode, as tools/audit/font-probe.js asks). A
   font that is not one of the embedded faces ("Austerlitz Sans", "Austerlitz Serif", web fonts) is a failure, reported by character with
   the first element that showed it, unless the element is in FONT_ALLOW with its reason. (Asking the elements themselves, state by state,
   gave the same verdict and took 23 minutes instead of 9: each first question in a state forces the page to be drawn again.) This is the
   run-time proof behind css-test.js's coverage check and its SERIF_EXEMPT list.
   Roadmap step 1 (decision 131; docs/FINAL_AUDIT.md T-1, T-5): every console warning or error, failed console.assert, page error, crash
   and failed request on the page fails the check unless tools/visual/thresholds.js CONSOLE_ALLOW names it, with its reason, as in the harness;
   and every state says what it needs from the build and how to tell it was reached (STATES' third and fourth fields). Before step 1 seven
   typeof gates let a state the build could not reach be read as whatever the page showed, without a word: now a missing function or a state
   not reached fails (CONTRAST: FAILED). node tools/visual/contrast.js <build.html> --legacy (an archived build) keeps the gates and lists the
   states it skipped. The browser is launched as the harness launches it (ANGLE on SwiftShader; AUSTERLITZ_CHROME).
   UI/UX roadmap step 2 (docs/UX_ART_AUDIT.md UA-01; the owner's decision of 15 November 2026): the Landscape's tier 3 labels stand on no plate, so
   decision 38's rule (a plate that holds AA over black and over white) cannot hold them; each is cased by the keyline, opaque to 2 px round its
   letters, and is read here against that casing (WCAG technique G18), its casing checked on its computed style; every other map text as before. */
const fs=require("fs"), path=require("path");
const { chromium } = require("playwright");
const TH=require("./thresholds.js");
const argv=process.argv.slice(2), html=path.resolve(argv.filter((a,i)=>!a.startsWith("--")&&argv[i-1]!=="--json")[0]||"austerlitz-command-map.html");
const jsonOut=argv.indexOf("--json")>=0?argv[argv.indexOf("--json")+1]:null;
const LEGACY=argv.includes("--legacy");
const TR=require("./three-route.js"), THREE_LOCAL=TR.THREE_LOCAL;   /* roadmap step 3: one route for three.js (decision 133) */
TR.checkIntegrity(html);   /* the page's integrity hash against the routed copy: a mismatch stops here, not as a blocked script */

/* decision 141: the faces a visible text may be drawn in, and the elements that may use another, with the reason */
const EMBEDDED=new Set(["Austerlitz Sans","Austerlitz Serif"]);
const FONT_ALLOW=[["#devstats","the developer readout (aria-hidden, hidden unless the ` key or ?stats): a monospace stack is its purpose"]];
/* each element read adds its characters to window.__cxFonts, by its computed font (the font check, decision 141), with the first element that
   showed each character */
const COLLECT=`(function(state){
  function rgba(s){ var m=/rgba?\\(([^)]+)\\)/.exec(s); if(!m) return null; var p=m[1].split(",").map(parseFloat); return [p[0],p[1],p[2],p.length>3?p[3]:1]; }
  var FA=window.__cxFonts=window.__cxFonts||{};
  var out=[], all=document.querySelectorAll("body *");
  for(var i=0;i<all.length;i++){
    var e=all[i], own="";
    for(var k=0;k<e.childNodes.length;k++){ var n=e.childNodes[k]; if(n.nodeType===3) own+=n.textContent; }
    own=own.replace(/\\s+/g," ").trim(); if(!own) continue;
    var r=e.getBoundingClientRect(); if(r.width<1||r.height<1) continue;
    var cs=getComputedStyle(e); if(cs.visibility==="hidden"||cs.display==="none") continue;
    var hid=false, op=1, bgs=[];
    for(var a=e;a&&a!==document.documentElement;a=a.parentElement){
      var ac=getComputedStyle(a); if(ac.display==="none"||a.hidden){ hid=true; break; }
      op*=parseFloat(ac.opacity);
      var b=rgba(ac.backgroundColor); if(b&&b[3]>0) bgs.push(b.concat([a.id||(typeof a.className==="string"?a.className:"")||a.tagName]));
    }
    if(hid||op<0.02) continue;
    var sel=e.id?"#"+e.id:(e.tagName.toLowerCase()+(typeof e.className==="string"&&e.className?"."+e.className.trim().split(/\\s+/).join("."):""));
    var font={family:cs.fontFamily,weight:cs.fontWeight,style:cs.fontStyle,stretch:cs.fontStretch,variant:cs.fontVariant,synthesis:cs.fontSynthesis||"",
      transform:cs.textTransform,lang:(e.closest&&e.closest("[lang]")||document.documentElement).getAttribute("lang")||""};
    var fk=JSON.stringify(font), F=FA[fk]||(FA[fk]={font:font,chars:{}});
    for(var c of own) if(c!==" "&&!F.chars[c]) F.chars[c]=state+": "+sel+" \\""+own.slice(0,40)+"\\"";
    /* UI/UX roadmap step 2: a tier 3 label of the Landscape stands on no plate; its own words are cased (style.css .ml-q). Its casing is read
       off its computed text-shadow: one opaque colour, no blur, at least eight shadows 1 px from the letters and sixteen at 2 px, or "bad" */
    var casing=null;
    /* UI/UX roadmap step 5: the paper map's base lettering (.pl-name, the twelve villages' names under the map layer) is cased the same way, in the paper's
       tone, and read against its casing, over black and white too as map text */
    var plName=!!(e.classList&&e.classList.contains("pl-name"));
    if(plName||(e.classList&&e.classList.contains("ml-q")&&e.classList.contains("ml-item")&&!bgs.some(function(b){ return /\\bml-item\\b/.test(String(b[4])); }))){
      var sh=cs.textShadow==="none"?[]:cs.textShadow.split(/,(?![^(]*\\))/), cc=null, n1=0, n2=0, okc=true;
      sh.forEach(function(x){ var c=rgba(x), m=x.replace(/rgba?\\([^)]*\\)/,"").trim().split(/\\s+/).map(parseFloat); if(!c||m.length<3||c[3]<1||m[2]!==0){ okc=false; return; }
        if(cc&&(cc[0]!==c[0]||cc[1]!==c[1]||cc[2]!==c[2])) okc=false; cc=c; var r=Math.hypot(m[0],m[1]); if(Math.abs(r-1)<0.03) n1++; else if(Math.abs(r-2)<0.03) n2++; });
      casing=okc&&cc&&n1>=8&&n2>=16?[cc[0],cc[1],cc[2]]:"bad"; }
    out.push({state:state, sel:sel, text:own.slice(0,40), color:rgba(cs.color), size:parseFloat(cs.fontSize), weight:cs.fontWeight, opacity:op, bgs:bgs,
      map:!!(e.closest&&(e.closest("#maplayer")||e.closest("#paperletters"))), casing:casing});
  }
  return out;
})`;
/* [name, what the state does, what it needs from the build (global names; T-5), how to tell it was reached (evaluated on the page after the
   state is drawn; T-5)]. Under --legacy (an archived build) a state whose needs are missing is skipped and listed, its gates as before step 1 */
const STATES=[
  /* Stage 3B: Study as it opens (the dispatch in the rail's Now tab, the legend closed to its head); then the legend opened, so
     that every later state reads its rows as before 3B (decision 49 closed it by default). The dossier states below read it
     in the rail's column. */
  ["now-default", ()=>{ closeFirst&&closeFirst(); setPresentation("study"); setMode("terrain"); setClock(570,{force:true}); updateVisibility(); },
    ["closeFirst"], ()=>!firstRunOpen&&presentation==="study"&&mode==="terrain"&&clock===570&&tabNow==="now"&&!ML.legendOpen],
  ["study", ()=>{ if(typeof ML!=="undefined") ML.legendOpen=true; closeFirst&&closeFirst(); setPresentation("study"); setMode("terrain"); setClock(570,{force:true}); updateVisibility(); },
    ["ML","closeFirst"], ()=>ML.legendOpen===true&&presentation==="study"&&mode==="terrain"&&clock===570],
  ["formation", ()=>{ select("f","sthilaire"); paintDrawer(); }, [], ()=>!!selection&&selection.kind==="f"&&selection.id==="sthilaire"],
  ["formation-expanded", ()=>{ dossierExpanded=true; paintDrawer(); }, ["dossierExpanded"], ()=>dossierExpanded===true&&!!selection&&selection.id==="sthilaire"],
  ["event", ()=>{ select("e",EVENTS[3].id); paintDrawer(); }, [], ()=>!!selection&&selection.kind==="e"&&selection.id===EVENTS[3].id],
  ["feature", ()=>{ select("t","pratzen"); paintDrawer(); }, [], ()=>!!selection&&selection.kind==="t"&&selection.id==="pratzen"],
  ["terrain-line", ()=>{ select("a",TERRAIN_LINES[0].n); paintDrawer(); }, [], ()=>!!selection&&selection.kind==="a"&&String(selection.id)===String(TERRAIN_LINES[0].n)],
  ["tab-analysis", ()=>{ select(null,null); var b=document.querySelector('.tab-btn[data-t="analysis"]'); if(b) b.click(); setChapter(ANALYSIS[2].id); },
    ["setChapter","tabNow"], ()=>tabNow==="analysis"&&chapter===ANALYSIS[2].id],
  ["tab-command", ()=>{ setChapter(null); var b=document.querySelector('.tab-btn[data-t="command"]'); if(b) b.click(); setCommandView("al"); },
    ["setCommandView","tabNow"], ()=>tabNow==="command"&&commandView==="al"],
  ["plans", ()=>{ setCommandView("none"); var b=document.querySelector('.tab-btn[data-t="plans"]'); if(b) b.click(); setPlan("both"); updateVisibility(); },
    ["setPlan","tabNow"], ()=>tabNow==="plans"&&planSide==="both"&&commandView==="none"],
  ["layers", ()=>{ setPlan(planSide); var b=document.getElementById("layersbtn"); if(b) b.click(); }, [], ()=>planSide===null&&!document.getElementById("layerpop").hidden],
  ["sources", ()=>{ var x=document.getElementById("layerclose"); if(x) x.click(); openSources(); },
    ["openSources"], ()=>document.getElementById("layerpop").hidden&&document.getElementById("modal").classList.contains("on")&&!!document.getElementById("modal").dataset.sources],
  ["tour", ()=>{ var m=document.getElementById("modal-close"); if(m) m.click(); startTour(); tourGo(1); },
    ["startTour","tourGo"], ()=>tourStep===1&&!document.getElementById("modal").classList.contains("on")&&!document.getElementById("tourbar").hidden],
  ["staff", ()=>{ exitTour(); setMode("staff"); setPresentation("study"); select("f","sthilaire"); paintDrawer(); updateVisibility(); },
    ["exitTour"], ()=>tourStep===-1&&mode==="staff"&&presentation==="study"&&!!selection&&selection.id==="sthilaire"],
  ["staff-tour", ()=>{ select(null,null); startTour(); tourGo(1); }, ["startTour","tourGo"], ()=>tourStep===1&&mode==="staff"],
  ["staff-layers", ()=>{ exitTour(); var b=document.getElementById("layersbtn"); if(b) b.click(); },
    ["exitTour"], ()=>tourStep===-1&&mode==="staff"&&!document.getElementById("layerpop").hidden],
  /* Stage 2D */
  ["legend-layers", ()=>{ var x=document.getElementById("layerclose"); if(x) x.click(); setMode("terrain"); setPresentation("study"); select(null,null);
    setClock(460,{force:true}); setPlan("al"); document.getElementById("going").click(); document.querySelector('.layer-btn[data-l="analysis"]').click(); updateVisibility(); },
    ["setPlan","goingOn"], ()=>mode==="terrain"&&clock===460&&planSide==="al"&&goingOn===true&&layerOn.analysis===true&&document.getElementById("layerpop").hidden],
  ["legend-1x", ()=>{ setPlan(planSide); document.getElementById("going").click(); document.querySelector('.layer-btn[data-l="analysis"]').click();
    setDisplayFactor(1); setClock(300,{force:true}); updateVisibility(); },
    ["setDisplayFactor","goingOn"], ()=>planSide===null&&goingOn===false&&layerOn.analysis===false&&DISPLAY.factor===1&&clock===300],
  ["legend-closed", ()=>{ setDisplayFactor(DISPLAY.defaultFactor); setClock(570,{force:true}); document.getElementById("lg-toggle").click(); updateVisibility(); },
    ["setDisplayFactor","ML"], ()=>DISPLAY.factor===DISPLAY.defaultFactor&&clock===570&&ML.legendOpen===false],
  ["hybrid-dimmed", ()=>{ document.getElementById("lg-toggle").click(); setMode("hybrid"); setPresentation("study"); setClock(600,{force:true}); select("f","c_iv");
    AUSTERLITZ_DEBUG.placeCamera([-66,76,101,0,19,26]); updateVisibility(); },
    ["AUSTERLITZ_DEBUG"], ()=>mode==="hybrid"&&presentation==="study"&&clock===600&&!!selection&&selection.id==="c_iv"&&ML.legendOpen===true],
  /* Stage 2E: the true north-up paper map as entered (the whole field framed; the legend's paper rows, its hillshade line
     and its controls), and close on Sokolnitz (full counters, place names and movement labels on the flat sheet; in Study, as
     hybrid-dimmed above, since Watch draws the view-mode control at 24% until it is hovered) */
  ["staff-overview", ()=>{ select(null,null); setMode("staff"); setPresentation("study"); setClock(570,{force:true}); MAPCAM.frameField(true); updateVisibility(); },
    ["MAPCAM"], ()=>mode==="staff"&&presentation==="study"&&clock===570&&!selection&&MAPCAM.framed()],
  ["staff-close", ()=>{ setClock(500,{force:true}); AUSTERLITZ_DEBUG.placeCamera([-80,40,92,-65,0,56]); updateVisibility(); },
    ["AUSTERLITZ_DEBUG","MAPCAM"], ()=>mode==="staff"&&clock===500&&!MAPCAM.framed()],
  /* Stage 3B: the Now tab in the paper theme (the states above leave the Plans tab chosen, so it is opened here) */
  ["staff-now", ()=>{ select(null,null); if(typeof selectTab==="function") selectTab("now"); setClock(570,{force:true}); updateVisibility(); },
    ["selectTab"], ()=>mode==="staff"&&tabNow==="now"&&clock===570],
  /* Stage 3C: Watch, its presentation switch in the timeline's control row at full opacity (decision 60), with the caption's
     derived readings, on the paper map and on the landscape */
  ["staff-watch", ()=>{ setPresentation("watch"); setClock(570,{force:true}); updateVisibility(); }, [], ()=>mode==="staff"&&presentation==="watch"],
  ["watch", ()=>{ setMode("terrain"); setPresentation("watch"); setClock(570,{force:true}); updateVisibility(); }, [], ()=>mode==="terrain"&&presentation==="watch"],
  /* Stage 3E: the "?" overlay, every row of the key table, over the landscape and over the paper map */
  ["help", ()=>{ setPresentation("study"); if(typeof setHelp==="function") setHelp(true); },
    ["setHelp"], ()=>presentation==="study"&&mode==="terrain"&&!document.getElementById("help").hidden],
  ["staff-help", ()=>{ if(typeof setHelp==="function"){ setHelp(false); setMode("staff"); setHelp(true); } },
    ["setHelp"], ()=>mode==="staff"&&!document.getElementById("help").hidden],
  /* Stage 5E (docs/STAGE5_SPEC.md section D.6): "Whose eyes?": a formation's dossier with the reading's reason (the Allied headquarters,
     a French formation not known); the eye-level vantage's caption over the landscape (Napoleon's headquarters, 08:30); the paper map
     with the reading on, its reported-only counters marked (05:00). The control and its caption are in tab-command above */
  ["eyes-dossier", ()=>{ if(typeof setHelp==="function") setHelp(false); setMode("terrain"); setPresentation("study");
    if(typeof setCommandView!=="function"||typeof knowReason!=="function") return;
    setCommandView("al"); setClock(600,{force:true}); var id=Object.keys(units).filter(k=>knowledgeOf(k)==="unknown")[0];
    /* step 1 (T-5): expanded after the selection (select() collapses the dossier when the selection changes, app.js; before step 1 this state set
       it before selecting, and so read the dossier collapsed without saying so) */
    if(id){ select("f",id); dossierExpanded=true; paintDrawer(); } updateVisibility(); },
    ["setHelp","setCommandView","knowReason","knowledgeOf"],
    ()=>document.getElementById("help").hidden&&mode==="terrain"&&commandView==="al"&&clock===600&&dossierExpanded===true&&!!selection&&selection.kind==="f"&&knowledgeOf(selection.id)==="unknown"],
  ["eye-level", ()=>{ if(typeof eyeEnter!=="function") return; select(null,null); dossierExpanded=false; setCommandView("fr"); setClock(510,{force:true}); eyeEnter(); updateVisibility(); },
    ["eyeEnter","EYE"], ()=>EYE.on===true&&commandView==="fr"&&clock===510&&!selection],
  ["staff-eyes", ()=>{ if(typeof eyeLeave!=="function") return; eyeLeave(); setMode("staff"); setCommandView("fr"); setClock(300,{force:true}); MAPCAM.frameField(true); updateVisibility(); },
    ["eyeLeave","EYE","MAPCAM"], ()=>EYE.on===false&&mode==="staff"&&commandView==="fr"&&clock===300],
  /* Stage 5G (docs/STAGE5_SPEC.md section F.4): the full dossier with its day-track inset, docked (its scale bar's and north's text on the
     inset's paper ground, its key and note in the dossier's colours); the card below 1080 px shares the inset's colours, checked in the
     self-test */
  ["daytrack", ()=>{ if(typeof dayTrackEl!=="function") return; setCommandView("none"); setMode("terrain"); setPresentation("study"); setClock(590,{force:true});
    select("f","sthilaire"); dossierExpanded=true; paintDrawer(); var d=document.querySelector(".daytrack"); if(d) d.scrollIntoView(); updateVisibility(); },
    ["dayTrackEl"], ()=>commandView==="none"&&mode==="terrain"&&clock===590&&!!selection&&selection.id==="sthilaire"&&dossierExpanded===true&&!!document.querySelector(".daytrack")],
  /* Stage 7C (docs/STAGE7_SPEC.md section 6, 7C): the opening's bar at its second step (its heading, the stop's title and text, Back, Next and
     Skip, in the dark theme), and where the opening leaves the visitor (04:00, Study on the Now tab, the Overview) */
  /* Stage 7D: the bar while the clock plays between steps (paused, so that it holds still: its heading, the next stop's title, its words) */
  ["opening-playing", ()=>{ if(typeof openingStart!=="function") return; select(null,null); dossierExpanded=false; setMode("terrain"); setPresentation("study");
    openingStart(); openingGo(1); if(typeof OPENING!=="undefined"&&OPENING.play&&playing) togglePlay(); updateVisibility(); },
    ["openingStart","openingGo","OPENING","togglePlay"], ()=>OPENING.on===true&&!!OPENING.play&&OPENING.play.to===1&&!playing&&!document.getElementById("tourbar").hidden],
  ["opening", ()=>{ if(typeof openingStart!=="function") return; openingGo(1); if(typeof OPENING!=="undefined"&&OPENING.k!==1){ openingStart(); openingGo(1); openingGo(1); }
    updateVisibility(); },
    ["openingStart","openingGo","OPENING"], ()=>OPENING.on===true&&OPENING.k===1&&!OPENING.play&&!document.getElementById("tourbar").hidden],
  ["opening-end", ()=>{ if(typeof openingEnd!=="function") return; openingEnd("skip"); updateVisibility(); },
    ["openingEnd","OPENING"], ()=>OPENING.on===false&&clock===240&&presentation==="study"&&tourStep===-1&&document.getElementById("tourbar").hidden]
];
/* roadmap step 6 item 3 Part B (docs/STEP6_SPEC.md section 4.5; decision 228 (a)): the phone's states, on a second page at 390 x 844 with a
   phone's density (3), touch and user agent (the harness's PHONE_DEVICES.ios): the first screen (read at load), then explore at 09:30, the
   dispatch sheet opened whole, the Menu, the Panels (the rail's sheet), a dossier's sheet, the Layers panel, Watch, the tour at its second stop
   (its Back enabled) and the paper map; each needs the phone layout's functions and checks PHONE (the layout below 720 px) */
const PHONE_STATES=[
  ["phone-explore", ()=>{ closeFirst(null); setPresentation("study"); setMode("terrain"); setClock(570,{force:true}); updateVisibility(); },
    ["setMenu","PHONE"], ()=>PHONE===true&&!firstRunOpen&&presentation==="study"&&clock===570],
  ["phone-sheet", ()=>{ setDSheet(true); }, ["setDSheet"], ()=>dsheetOpen()],
  ["phone-menu", ()=>{ setDSheet(false); setMenu(true); }, ["setMenu"], ()=>menuOpen()&&!dsheetOpen()],
  ["phone-panels", ()=>{ setMenu(false); setPanels(true); }, ["setPanels"], ()=>!menuOpen()&&!document.body.classList.contains("rail-hidden")],
  ["phone-dossier", ()=>{ setPanels(false); select("f","sthilaire"); paintDrawer(); }, [], ()=>document.body.classList.contains("rail-hidden")&&!!selection&&selection.id==="sthilaire"],
  ["phone-layers", ()=>{ select(null,null); setLayerPop(true); }, ["setLayerPop"], ()=>!selection&&!document.getElementById("layerpop").hidden],
  ["phone-watch", ()=>{ setLayerPop(false); setPresentation("watch"); updateVisibility(); }, [], ()=>document.getElementById("layerpop").hidden&&presentation==="watch"],
  ["phone-tour", ()=>{ setPresentation("study"); startTour(); tourGo(1); }, ["startTour","tourGo"], ()=>presentation==="study"&&tourStep===1&&!document.getElementById("tourbar").hidden],
  ["staff-phone", ()=>{ exitTour(); setMode("staff"); updateVisibility(); }, ["exitTour"], ()=>tourStep===-1&&mode==="staff"]
];
const PHONE_DEVICE={vp:[390,844], dpr:3, ua:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"};
/* the roadmap of 1 January 2027's PR 5a (F-13): a tablet held upright, 768 x 1024, where the phase text stands over the map: folded to one row, then open */
const TABLET_STATES=[
  ["tablet-folded", ()=>{ closeFirst(null); setPresentation("study"); setMode("terrain"); setClock(570,{force:true}); updateVisibility(); }, ["closeFirst"],
    ()=>TAB===true&&!firstRunOpen&&clock===570&&!dsheetOpen()&&shown(document.getElementById("d-title"))&&!shown(document.getElementById("d-lede"))],
  ["tablet-open", ()=>{ setDSheet(true); }, ["setDSheet"], ()=>TAB===true&&dsheetOpen()&&shown(document.getElementById("d-lede"))&&shown(document.getElementById("d-events"))]
];
const TABLET_VP=[768,1024];
/* the final audits' Stage 6, WP-09 (CL-UX-01; WCAG 1.4.10, reflow): a third page at WCAG's reflow width, 320 x 256 CSS px at density 4 (a 1280 x 1024 screen at
   400%), a desktop's (no touch, no phone agent): the first card, the screen after it, the phase text's sheet (decision 305 (a)), the Panels, the sources
   sheet, a dossier, the keys overlay and the Layers panel. Each state reached only with what it opens on the screen (its box inside the viewport, or its
   scrolling box at least 40 px tall where it is longer) and the page with no horizontal scroll; every text read at AA as on the other pages */
const RF_HELP="window.__rf={noH:function(){ return document.documentElement.scrollWidth<=innerWidth+1&&document.body.scrollWidth<=innerWidth+1; },"+
  "on:function(s,min){ var e=typeof s==='string'?document.querySelector(s):s; if(!e) return false; var r=e.getBoundingClientRect(), c=getComputedStyle(e);"+
  " if(c.display==='none'||c.visibility==='hidden'||r.width<=0||r.height<=0) return false; if(r.left<-1||r.top<-1||r.right>innerWidth+1) return false;"+
  " return r.bottom<=innerHeight+1||(e.scrollHeight>e.clientHeight&&Math.min(r.bottom,innerHeight)-Math.max(0,r.top)>=(min||40)); }};";
const REFLOW_STATES=[
  ["reflow-explore", ()=>{ closeFirst(null); setPresentation("study"); setMode("terrain"); setClock(570,{force:true}); updateVisibility(); },
    ["closeFirst"], ()=>__rf.noH()&&!firstRunOpen&&__rf.on("#play")&&__rf.on("#helpbtn")&&__rf.on("#phasebtn")],
  /* the sheet scrolls in its own box (at 256 px its lede lies below the phase's head): scrolled to the lede, its top inside the sheet's visible part */
  ["reflow-phase", ()=>{ document.getElementById("phasebtn").click(); var l=document.getElementById("d-lede"); if(l) l.scrollIntoView({block:"start"}); }, ["setDSheet"],
    ()=>{ if(!(__rf.noH()&&dsheetOpen()&&__rf.on(".dispatch"))) return false; var d=document.querySelector(".dispatch"), l=document.getElementById("d-lede"); if(!l||!d.contains(l)) return false;
      var a=d.getBoundingClientRect(), b=l.getBoundingClientRect(); return b.top>=a.top-1&&b.top<=Math.min(a.bottom,innerHeight)-10; }],
  ["reflow-panels", ()=>{ setDSheet(false); setPanels(true); }, ["setPanels"], ()=>__rf.noH()&&!document.body.classList.contains("rail-hidden")&&__rf.on(".railscroll")],
  ["reflow-sources", ()=>{ openSources(); }, ["openSources"], ()=>__rf.noH()&&__rf.on("#modal .sheet")],
  ["reflow-dossier", ()=>{ closeSources(); setPanels(false); select("f","sthilaire"); paintDrawer(); }, ["select"], ()=>__rf.noH()&&!!selection&&__rf.on("#drawer")],
  ["reflow-help", ()=>{ select(null,null); setHelp(true); }, ["setHelp"], ()=>__rf.noH()&&__rf.on("#help .sheet")],
  ["reflow-layers", ()=>{ setHelp(false); setLayerPop(true); }, ["setLayerPop"], ()=>__rf.noH()&&__rf.on("#layerpop")]
];
const REFLOW_VP=[320,256], REFLOW_DPR=4;
/* UI/UX roadmap step 1: an item of the map layer's current pass fading in (on, its fade under 1) or out (a remnant) (app.js MLS, mlLayout's it.fa and it.rem) */
const ML_FADING="(function(){ if(typeof ML==='undefined'||!ML.items) return false; for(var k in ML.items){ var it=ML.items[k]; if(!it||it.eFrame!==ML.frame) continue;"+
  " if((it.on&&typeof it.fa==='number'&&it.fa<1)||it.rem) return true; } return false; })()";
/* the final audits' Stage 6, WP-09 (CL-UX-09; WCAG 1.4.1 and 1.4.11 in a forced-colours mode): a fourth page at 1600 x 900 with forced colours emulated.
   Not text contrast (the user's system colours draw the text): each pressed or selected state drawn otherwise than its group's unpressed one (the
   presentation, the vantage, the speed, the phase, the layers' rows), the event markers drawn (their background kept, the two sides apart), the key's
   and the card's side swatches apart */
/* the theme's Highlight as the page resolves it, from a probe of the page's own */
const FC_HL="(function(){ var e=document.createElement('i'); e.style.cssText='position:fixed;left:-9px;top:0;width:1px;height:1px;forced-color-adjust:none;background:Highlight';"+
  " document.body.appendChild(e); var c=getComputedStyle(e).backgroundColor; e.remove(); return c; })()";
const FC_STATES=[
  /* the Field vantage pressed (the phase's own framing presses none) */
  ["fc-explore", ()=>{ closeFirst(null); setPresentation("study"); setMode("terrain"); setClock(570,{force:true}); updateVisibility(); document.querySelector('.van-btn[data-v="field"]').click(); }, ["closeFirst"],
    new Function("if(!matchMedia('(forced-colors: active)').matches) return false; var hl="+FC_HL+";"+
      " var G=[['.vm-btn','[aria-pressed=\"true\"]'],['.van-btn','[aria-pressed=\"true\"]'],['.spd-btn','[aria-pressed=\"true\"]'],['#phases button','[aria-current=\"true\"]']];"+
      " return G.every(function(g){ var A=[].slice.call(document.querySelectorAll(g[0])), a=A.filter(function(e){ return e.matches(g[1]); })[0], z=A.filter(function(e){ return !e.matches(g[1]); })[0];"+
      " if(!a||!z) return false; [a,z].forEach(function(e){ e.style.transition='none'; });"+   /* each at its end value, not mid-transition */
      " var ok=getComputedStyle(a).backgroundColor===hl&&getComputedStyle(z).backgroundColor!==hl; [a,z].forEach(function(e){ e.style.transition=''; }); return ok; });")],
  ["fc-markers", ()=>{}, [], ()=>{ var M=[].slice.call(document.querySelectorAll("#evmarks .ev-mark")); if(M.length<10) return false;
      var bgs=M.map(function(e){ return getComputedStyle(e).backgroundColor; }), fr=M.filter(function(e){ return e.classList.contains("fr")&&!e.classList.contains("dec"); })[0], al=M.filter(function(e){ return e.classList.contains("al")&&!e.classList.contains("dec"); })[0];
      return bgs.every(function(b){ return !/rgba\([^)]*, 0\)$/.test(b)&&b!=="transparent"; })&&!!fr&&!!al&&getComputedStyle(fr).backgroundColor!==getComputedStyle(al).backgroundColor; }],
  ["fc-key", ()=>{ ML.legendOpen=true; requestRender(2); }, [], ()=>{ var a=document.querySelector('.legend .sw[data-key="side-fr"]'), b=document.querySelector('.legend .sw[data-key="side-al"]');
      return !!a&&!!b&&getComputedStyle(a).backgroundColor!==getComputedStyle(b).backgroundColor; }],
  ["fc-layers", ()=>{ setLayerPop(true); }, ["setLayerPop"], new Function("var hl="+FC_HL+"; var a=document.querySelector('#layerpop .layer-btn[aria-pressed=\"true\"]'), z=document.querySelector('#layerpop .layer-btn[aria-pressed=\"false\"]');"+
      " if(!a||!z) return false; [a,z].forEach(function(e){ e.style.transition='none'; });"+
      " var ok=getComputedStyle(a).backgroundColor===hl&&getComputedStyle(z).backgroundColor!==hl; [a,z].forEach(function(e){ e.style.transition=''; }); return ok;")]
];
function hx(h){ h=h.replace("#",""); return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)); }
function lin(v){ v/=255; return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4); }
function L(c){ return 0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]); }
function over(t,a,b){ return [0,1,2].map(i=>t[i]*a+b[i]*(1-a)); }
function ratio(a,b){ const la=L(a), lb=L(b); return (Math.max(la,lb)+0.05)/(Math.min(la,lb)+0.05); }
const BACK={dark:[hx("#0C1116"),hx("#A6AEB3")], paper:[hx("#F1EDE1"),hx("#D4D5C9")]};

(async()=>{
  /* launched as the harness launches it (step 1): ANGLE on SwiftShader, AUSTERLITZ_CHROME if set (before step 1 --use-gl=swiftshader) */
  const browser=await chromium.launch({executablePath:process.env.AUSTERLITZ_CHROME||undefined,
    args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
  /* T-1: every message of the page, labelled by the state being read (as the harness records them) */
  const LOG=[]; let AT="load", page=null, PAGE="1600x900 contrast";
  const rec=(type,text)=>LOG.push({page:PAGE,at:AT,type:type,text:String(text).slice(0,400)});
  /* one page of states: the 1600 x 900 page, then (roadmap step 6 item 3) the phone's */
  async function openP(vp,dev,o){ o=o||{};
    page=dev?await (await browser.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:dev.dpr,isMobile:true,hasTouch:true,userAgent:dev.ua})).newPage()
      :await browser.newPage({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:o.dpr||1,forcedColors:o.fc?"active":"none"});
    page.on("console",m=>{ const t=m.type(); if(t==="warning"||t==="error"||t==="assert") rec(t,m.text()); });
    page.on("pageerror",e=>rec("pageerror",e.message+" | "+String(e.stack||"").split("\n")[1]));
    page.on("crash",()=>rec("crash","the page crashed"));
    page.on("requestfailed",q=>rec("requestfailed",q.url().slice(0,160)+" "+((q.failure()||{}).errorText||"")));
    await TR.routeThree(page);
    await page.goto("file://"+html+"?harness=1",{waitUntil:"commit",timeout:180000});
    await TR.waitBoot(page);
    const st=await page.evaluate(()=>document.fonts?document.fonts.ready.then(()=>document.fonts.status):"no document.fonts");
    await page.addStyleTag({content:"*,*::before,*::after{transition:none!important;animation:none!important}"});
    return st;
  }
  const fontsStatus=await openP([1600,900],null);
  /* decision 141: which platform fonts draw each computed font's characters (the CDP, once, after the last state; see the header) */
  async function fontCheck(){
    const keys=await page.evaluate(()=>{ const F=window.__cxFonts||{}, K=Object.keys(F); document.querySelectorAll("[data-cxp]").forEach(e=>e.remove());
      K.forEach((k,i)=>{ const f=F[k].font, p=document.createElement("span"); p.setAttribute("data-cxp",String(i)); if(f.lang) p.lang=f.lang;
        p.style.cssText="position:fixed;left:0;top:0;opacity:0;pointer-events:none;white-space:pre";
        Object.assign(p.style,{fontFamily:f.family,fontWeight:f.weight,fontStyle:f.style,fontStretch:f.stretch,fontVariant:f.variant,textTransform:f.transform});
        if(f.synthesis) p.style.fontSynthesis=f.synthesis;
        p.textContent=Object.keys(F[k].chars).join(""); document.body.appendChild(p); });
      document.querySelectorAll("[data-cxp]").forEach(e=>e.getBoundingClientRect());   /* laid out before the CDP asks (a node not laid out reports no font) */
      return K.map(k=>({font:F[k].font,chars:F[k].chars})); });
    const frames=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await frames();
    const cdp=await page.context().newCDPSession(page); await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
    const doc=await cdp.send("DOM.getDocument",{depth:0}), ask=async sel=>{ const q=await cdp.send("DOM.querySelectorAll",{nodeId:doc.root.nodeId,selector:sel}), out={};
      for(const id of q.nodeIds){ const at=(await cdp.send("DOM.getAttributes",{nodeId:id})).attributes; out[at[at.indexOf(sel.slice(1,-1))+1]]=(await cdp.send("CSS.getPlatformFontsForNode",{nodeId:id})).fonts; }
      return out; };
    const bad=f=>!f.isCustomFont||!EMBEDDED.has(f.familyName), got=await ask("[data-cxp]"), fails=[];
    let nChars=0; keys.forEach(k=>{ nChars+=Object.keys(k.chars).length; });
    for(let i=0;i<keys.length;i++){ const fonts=got[String(i)]||[];
      if(!Object.keys(keys[i].chars).length||(fonts.length&&!fonts.some(bad))) continue;
      /* a set drawn in another face: ask its characters one by one, to name each and the first element that showed it */
      const cs=Object.keys(keys[i].chars);
      await page.evaluate(([i,cs])=>{ const p=document.querySelector('[data-cxp="'+i+'"]'); cs.forEach((c,j)=>{ const q=p.cloneNode(false); q.removeAttribute("data-cxp");
        q.setAttribute("data-cxc",String(j)); q.textContent=c; document.body.appendChild(q); });
        document.querySelectorAll("[data-cxc]").forEach(e=>e.getBoundingClientRect()); },[i,cs]);
      await frames();
      const one=await ask("[data-cxc]");
      await page.evaluate(()=>document.querySelectorAll("[data-cxc]").forEach(e=>e.remove()));
      cs.forEach((c,j)=>{ const f=one[String(j)]||[], at=keys[i].chars[c]; if(f.length&&!f.some(bad)) return;
        if(FONT_ALLOW.some(a=>at.indexOf(": "+a[0]+" ")>0)) return;
        fails.push("U+"+c.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")+" "+c+" in "+keys[i].font.family.split(",")[0]+" "+keys[i].font.weight+" "+keys[i].font.style+
          " drawn in "+(f.length?f.filter(bad).map(x=>x.familyName+(x.isCustomFont?"":" (a system font)")).join(", "):"no font")+"; first shown by "+at); }); }
    await cdp.send("CSS.disable"); await cdp.send("DOM.disable"); await cdp.detach();
    return {fails,fonts:keys.length,chars:nChars};
  }
  /* T-5: what a state needs, by global name (a function, a variable or an object) */
  const missing=names=>page.evaluate(ns=>ns.filter(n=>{ try{ return (0,eval)("typeof "+n)==="undefined"; }catch(e){ return true; } }),names);
  const stateFails=[], skipped=[];
  AT="first-run";
  const fr0=await page.evaluate(()=>typeof firstRunOpen!=="undefined"&&firstRunOpen===true&&!document.getElementById("firstrun").hidden);
  if(!fr0&&!LEGACY) stateFails.push("state first-run not reached: the first-run card is not open on a fresh page (T-5)");
  /* every state is drawn by AUSTERLITZ_DEBUG.settle before it is read (the map layer lays out in a frame) */
  if(!LEGACY&&(await missing(["AUSTERLITZ_DEBUG"])).length) stateFails.push("the build has no AUSTERLITZ_DEBUG: no state can be drawn before it is read (T-5)");
  const rows=[...await page.evaluate(COLLECT+'("first-run")')];
  async function readStates(STATES,noRows){
  for(const [name,fn,needs,reached] of STATES){ AT=name;
    const miss=await missing(needs);
    if(miss.length){ if(LEGACY){ skipped.push(name+" (the build has no "+miss.join(", ")+")"); continue; }
      stateFails.push("state "+name+": the build has no "+miss.join(", ")+" (T-5)"); continue; }
    await page.evaluate(fn);
    await page.evaluate(()=>{ if(window.AUSTERLITZ_DEBUG) AUSTERLITZ_DEBUG.settle(3); });   /* a drawn frame: the map layer lays out in it */
    await page.waitForTimeout(300);
    /* UI/UX roadmap step 1 (PR #111's CI, twice: "Kollowrat's Austrians" read at 1.12:1 and 1.34:1 in reflow-help): a map item the state brings in
       fades in over MLS's 180 ms (and one it drops fades out), frame by frame; read 300 ms after one frame it can stand at any opacity, which the
       read composites, so whether it passed (read at 0, skipped, or at 1) or failed (between) depended on the frame's time. The same on the base
       build (tools/ux-step1 rf probe: the item at opacity 0 at that moment on both builds). Each state is now read at rest: frames drawn until no
       item is fading, else the state fails */
    if(!LEGACY){ let n=0; while(n<40&&await page.evaluate(ML_FADING)){ await page.evaluate(()=>AUSTERLITZ_DEBUG.settle(1)); await page.waitForTimeout(100); n++; }
      if(await page.evaluate(ML_FADING)) stateFails.push("state "+name+": the map layer still fading after 40 frames (an item fading in or a remnant fading out), so its text cannot be read at rest"); }
    let ok=false; try{ ok=await page.evaluate(reached); }catch(e){ ok=false; }
    if(!ok){ const desc=String(reached).replace(/^\(\)=>/,"");
      if(LEGACY) skipped.push(name+" (not reached: "+desc+")"); else stateFails.push("state "+name+" not reached: "+desc+" is false (T-5)"); }
    if(!noRows) rows.push(...await page.evaluate(COLLECT+"("+JSON.stringify(name)+")")); }
  }
  await readStates(STATES);
  AT="font check";
  const FC=await fontCheck(), fontFails=FC.fails;
  /* roadmap step 6 item 3 Part B: the phone's page (a build without the phone layout, --legacy, skips it; one that has it must reach each state) */
  let phoneStates=0;
  const hasPhone=/var PHONE_Q=/.test(fs.readFileSync(html,"utf8"));
  if(hasPhone){ await page.close(); PAGE="390x844 phone contrast"; AT="phone-first";
    const fs2=await openP(PHONE_DEVICE.vp,PHONE_DEVICE); if(fs2!=="loaded") stateFails.push("the phone page: the fonts are "+fs2+" after document.fonts.ready (decision 141)");
    if(!(await page.evaluate(()=>typeof PHONE!=="undefined"&&PHONE===true&&firstRunOpen===true))) stateFails.push("state phone-first not reached: the phone layout is not on, or the first card not open, on a fresh 390 x 844 page (T-5)");
    rows.push(...await page.evaluate(COLLECT+'("phone-first")'));
    await readStates(PHONE_STATES); phoneStates=PHONE_STATES.length+1;
    AT="phone font check"; const FC2=await fontCheck(); FC2.fails.forEach(x=>fontFails.push(x)); FC.chars+=FC2.chars; FC.fonts+=FC2.fonts; }
  else if(!LEGACY) stateFails.push("the build has no phone layout (PHONE_Q): the phone's states cannot be read (roadmap step 6 item 3, T-5)");
  else skipped.push("the phone's states (the build has no phone layout)");
  /* the final audits' Stage 6 (CL-UX-01, CL-UX-09): the reflow page and the forced-colours page (a build without the short screens' phase text, --legacy, skips them) */
  let extraStates=0;
  if(/var TAB_Q=/.test(fs.readFileSync(html,"utf8"))){ await page.close(); PAGE="768x1024 tablet contrast"; AT="tablet-first";
    const fs4=await openP(TABLET_VP); if(fs4!=="loaded") stateFails.push("the tablet's page: the fonts are "+fs4+" after document.fonts.ready (decision 141)");
    await readStates(TABLET_STATES); extraStates+=TABLET_STATES.length; }
  else if(!LEGACY) stateFails.push("the build has no folded phase text (TAB_Q): the tablet's states cannot be read (PR 5a)");
  else skipped.push("the tablet's states (the build has none)");
  const hasReflow=/id="phasebtn"/.test(fs.readFileSync(html,"utf8"));
  if(hasReflow){ await page.close(); PAGE="320x256 reflow contrast"; AT="reflow-first";
    const fs3=await openP(REFLOW_VP,null,{dpr:REFLOW_DPR}); if(fs3!=="loaded") stateFails.push("the reflow page: the fonts are "+fs3+" after document.fonts.ready (decision 141)");
    await page.evaluate(RF_HELP);
    if(!(await page.evaluate(()=>firstRunOpen===true&&__rf.noH()&&__rf.on("#firstrun")))) stateFails.push("state reflow-first not reached: the first card not on the screen (inside it or scrolling), or the page scrolls sideways, at 320 x 256 (T-5; CL-UX-01)");
    rows.push(...await page.evaluate(COLLECT+'("reflow-first")'));
    await readStates(REFLOW_STATES); extraStates+=REFLOW_STATES.length+1;
    AT="reflow font check"; const FC3=await fontCheck(); FC3.fails.forEach(x=>fontFails.push(x)); FC.chars+=FC3.chars; FC.fonts+=FC3.fonts;
    await page.close(); PAGE="1600x900 forced colours"; AT="fc-first";
    await openP([1600,900],null,{fc:true});
    await readStates(FC_STATES,true); extraStates+=FC_STATES.length; }
  else if(!LEGACY) stateFails.push("the build has no short screens' phase text (#phasebtn): the reflow and forced-colours states cannot be read (the final audits' Stage 6, T-5)");
  else skipped.push("the reflow and forced-colours states (the build has neither)");
  await browser.close();
  const pairs=new Map(), cased={n:0,bad:0}; let small=0;
  rows.forEach(r=>{
    const paper=r.state.startsWith("staff"); let worst=99, wbg=null;
    BACK[paper?"paper":"dark"].concat(r.map?[[0,0,0],[255,255,255]]:[]).forEach(bd=>{
      let bg=bd; for(let i=r.bgs.length-1;i>=0;i--) bg=over(r.bgs[i].slice(0,3),r.bgs[i][3],bg);
      /* UI/UX roadmap step 2: a cased label (a tier 3 label of the Landscape, on no plate) stands against its casing (WCAG technique G18's note:
         a border wide enough to fill a letter's inner details is its background), drawn with the label's own opacity over the backdrop; a
         label marked cased whose casing is not the rule's fails outright. Its contrast as rendered is check:visual's and the live block ux2's */
      if(r.casing==="bad"){ worst=0; wbg=bg; cased.bad++; return; }
      if(r.casing){ bg=over(r.casing,r.opacity,bg); }
      const fg=over(r.color.slice(0,3),r.color[3]*r.opacity,r.casing?bd:bg), c=ratio(fg,bg);
      if(c<worst){ worst=c; wbg=bg; }
    });
    if(r.casing) cased.n++;
    if(r.size<10.5) small++;
    const need=(r.size>=18||(r.size>=14&&+r.weight>=600))?3:4.5;
    const key=[paper?"paper":"dark",r.color.join(","),r.opacity.toFixed(2),wbg.map(Math.round).join(","),r.size].join("|");
    const p=pairs.get(key); if(!p||worst<p.ratio) pairs.set(key,{ratio:worst,need:need,theme:paper?"paper":"dark",size:r.size,sel:r.sel,text:r.text,state:r.state});
  });
  const all=[...pairs.values()], fails=all.filter(p=>p.ratio<p.need).sort((a,b)=>a.ratio-b.ratio);
  console.log("text elements "+rows.length+", distinct text/background pairs "+all.length+", below AA "+fails.length+", text below 10.5 px "+small+
    "; cased map texts (the Landscape's tier 3 labels, read against their casing) "+cased.n+(cased.bad?", with a casing out of rule "+cased.bad:""));
  fails.slice(0,40).forEach(p=>console.log("  ! "+p.ratio.toFixed(2)+" < "+p.need+"  "+p.theme+" "+p.size+"px "+p.sel+" ["+p.state+'] "'+p.text+'"'));
  console.log("font failures: "+fontFails.length+" ("+FC.chars+" characters in "+FC.fonts+" computed fonts, from the "+rows.length+" text elements read, asked which faces drew them; decision 141: only the embedded faces)");
  fontFails.slice(0,40).forEach(f=>console.log("  ! font: "+f));
  /* T-1: the page's messages against CONSOLE_ALLOW (each entry named, with its reason) */
  const CJ=TH.judgeConsole(LOG), con=CJ.bad;
  if(fontsStatus!=="loaded") stateFails.push("the fonts are "+fontsStatus+" after document.fonts.ready (decision 141)");
  console.log("states "+(STATES.length+1+phoneStates+extraStates)+" ("+phoneStates+" at 390 x 844 as a phone; "+extraStates+" at 320 x 256 and in forced colours): "+(STATES.length+1+phoneStates+extraStates-stateFails.filter(x=>/^state /.test(x)).length-skipped.length)+" reached"+(skipped.length?", "+skipped.length+" skipped (--legacy): "+skipped.join("; "):"")+
    "; console messages "+LOG.length+", failing "+con.length+(Object.keys(CJ.used).length?" (allowed by name in thresholds.js CONSOLE_ALLOW: "+Object.entries(CJ.used).map(([k,n])=>k+" "+n).join(", ")+")":""));
  stateFails.forEach(f=>console.log("  ! "+f));
  con.slice(0,40).forEach(e=>console.log("  ! "+TH.consoleLine(e)));
  if(jsonOut) fs.writeFileSync(jsonOut,JSON.stringify(all,null,1));
  /* roadmap step 3 (decision 133 (a); docs/FINAL_AUDIT.md SW-1): the start-up failures and the lost context, each on its own browser
     (tools/visual/boot-check.js); an archived build without the start-up guard (--legacy) lists them as skipped */
  let bootBad=0;
  if(LEGACY&&!/var AUS_BOOT=/.test(fs.readFileSync(html,"utf8"))) console.log("boot cases: skipped (--legacy: the build has no start-up guard)");
  else { const BR=await require("./boot-check.js").runBootCases(html); BR.forEach(r=>console.log((r.ok?"  boot ok ":"  ! boot ")+r.line));
    bootBad=BR.filter(r=>!r.ok).length; console.log("boot cases: "+(BR.length-bootBad)+" of "+BR.length+" pass"); }
  const bad=fails.length||small||fontFails.length||stateFails.length||(!LEGACY&&con.length)||bootBad;
  console.log(bad?"CONTRAST: FAILED":(LEGACY?"CONTRAST (legacy run, "+skipped.length+" states skipped): every text read meets WCAG AA":"CONTRAST: all text meets WCAG AA, drawn in the embedded faces, in every state reached"));
  process.exitCode=bad?1:0;
})().catch(e=>{ console.error(e); process.exit(2); });

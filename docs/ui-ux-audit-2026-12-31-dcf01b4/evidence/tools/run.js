"use strict";
/* Repeats the measurements of docs/ui-ux-audit-2026-12-31-dcf01b4. One browser, one page at a time; run nothing else beside it.
     node docs/ui-ux-audit-2026-12-31-dcf01b4/evidence/tools/run.js <what> [variant] [desktop|laptop|phone] [outdir]
   what     phases   the eight phase views from 07:00 to 14:30: where the formations stand in the free map, and a still of each (F-01, F-05)
            frame    PR 1's acceptance test: of each phase's listed formations, how many stand in the free map, and how far down the middle one is; then the same for
                     the opening's steps: 2 and 4 by their phase's list, 3 by its own 13 formations (F-01, F-03)
            card     the first card at twelve window sizes, and the keys a reader would press in it (F-29, F-30)
            tablet   PR 1's test at five tablet sizes, the phase text open and folded to its head (F-13)
            story    every minute: the leading event against the action's list (F-31). With variant S also Play from 07:00 to 15:00: labels, and the words Next and Meanwhile
            reading  both headquarters' readings every five minutes: what the cards and the skeleton say of troops the reading does not know (F-18, F-32)
            assault  08:45, then Play with Follow to 08:55 and 09:00: eye distance, block sizes, names (F-02, F-03, F-05)
            motion   Play from 08:10 to 09:10, every thirtieth of a second: names, jumps, blinks (F-09, F-10)
            day      Play from 07:00 to 15:00, nothing drawn: is the action in the picture, how far is the eye, how many labels
            eyes     the Allied reading at 04:00, 08:45 and 12:53: what the map and "What changed" say (F-18, F-19, F-21, F-27)
            dossier  09:30, Saint-Hilaire: out by the event link and back (F-15); then the full dossier and a click on empty ground (F-16)
            graphics six views from 08:55 to 16:30 with the interface hidden, draw calls and triangles, and how many pixels half a pixel's move changes (F-38 to F-57).
                     Variant G is the graphics study, G-woods the same with only the wood that has a source; both also say how many pixels of the paper map they change.
                     G-land leaves out the light, the troops and the smoke, for the human test; it does not keep the paper map clean
   variant  base (default), A, B, C (A with one heading, 75 degrees), A-cam (A's camera alone), A-names (A's names alone),
            PR1 (C's camera alone: what the roadmap's PR 1 does), S (C and the caption's rule, prototypes/story.js)
   sizes    desktop 1600 x 900, laptop 1280 x 720, phone 390 x 844
   The page is the committed one, served over HTTP; three.js comes from the repository's copy (tools/visual/three-route.js). AUSTERLITZ_CHROME names a browser
   where Playwright's own is not installed. Virtual time (virtual-time.js) advances the page's clock in exact steps, so slow drawing changes no result. */
const path=require("path"),fs=require("fs"),http=require("http"),os=require("os");
const ROOT=path.resolve(__dirname,"../../../.."),{chromium}=require(path.join(ROOT,"node_modules/playwright")),R=require(path.join(ROOT,"tools/visual/three-route.js"));
const [what="phases",variant="base",device="desktop",outArg]=process.argv.slice(2), OUT=outArg||fs.mkdtempSync(path.join(os.tmpdir(),"austerlitz-audit-"));
const ABL={"A-cam":{names:false,words:false,ui:false},"A-names":{cam:false,words:false,ui:false},C:{AZ:75},PR1:{AZ:75,names:false,words:false,ui:false},S:{AZ:75}}, CAST=["sthilaire","vandamme","milo","kollo","kamensky"];
const TIMES=["","07:00","08:00","08:45","09:30","10:30","11:15","12:45","14:30"];
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const srv=http.createServer((q,r)=>{ r.writeHead(200,{"content-type":"text/html; charset=utf-8"}); fs.createReadStream(path.join(ROOT,"austerlitz-command-map.html")).pipe(r); });
  await new Promise(k=>srv.listen(0,"127.0.0.1",k));
  const b=await chromium.launch({executablePath:process.env.AUSTERLITZ_CHROME||undefined,args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
  const c=await b.newContext(device==="phone"?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:device==="laptop"?{width:1280,height:720}:{width:1600,height:900},deviceScaleFactor:1});
  const p=await c.newPage(), E=(f,a)=>p.evaluate(f,a);
  await p.addInitScript({path:path.join(__dirname,"virtual-time.js")}); await R.routeThree(p);
  await p.goto("http://127.0.0.1:"+srv.address().port+"/",{waitUntil:"commit"}); await R.waitBoot(p);
  await p.addScriptTag({path:path.join(__dirname,"measures.js")});
  /* frames between two stills run whole, label layout included, without the GL draw */
  await E(()=>{ ["renderFX","renderStandard"].forEach(k=>{ const f=window[k]; window[k]=function(){ if(!window.__skip) return f.apply(this,arguments); }; }); __vt.start(); document.getElementById("fr-close").click(); });
  const settle=s=>E(m=>{ window.__skip=true; let i=0,last="",same=0; while(i<m*30&&same<12){ __vt.step(1000/30); i++; const a=camera.position.toArray().map(x=>x.toFixed(3)).join()+clock.toFixed(4)+!!tween; same=(a===last&&!tween&&!playing)?same+1:0; last=a; } window.__skip=false; needFrames=3; __vt.step(33); needFrames=2; __vt.step(33); },s||6);
  const shot=n=>p.screenshot({path:path.join(OUT,variant+"-"+device+"-"+n+".png")});
  const phase=async i=>{ await E(k=>{ document.querySelectorAll("button.step")[k].click(); document.activeElement.blur(); },i); await settle(6); };
  const playTo=async t=>{ await E(t=>{ if(!playing) togglePlay(); window.__skip=true; let n=0; while(clock<t&&n++<1800){ __vt.step(1000/30); if(window.__each) window.__each(); } window.__skip=false; if(playing) togglePlay(); },t); await settle(1.5); };
  await settle(3);
  if(variant!=="base"&&what!=="graphics"){ const P=path.join(__dirname,"../prototypes"); await p.addScriptTag({path:path.join(P,"common.js")}); if(ABL[variant]) await E(a=>{ window.PA=a; },ABL[variant]); await p.addScriptTag({path:path.join(P,variant==="B"?"b.js":"a.js")}); if(variant==="S") await p.addScriptTag({path:path.join(P,"story.js")}); await settle(2); }
  const rows=[], say=(k,v)=>{ rows.push(Object.assign({at:k},v)); console.log(k,JSON.stringify(v)); };
  if(what==="phases") for(let i=1;i<9;i++){ await phase(i); await shot(TIMES[i].replace(":","")); say(TIMES[i],await E(()=>__compo())); }
  else if(what==="frame"){ if(variant==="base") await p.addScriptTag({path:path.join(__dirname,"../prototypes/common.js")});
    for(let i=1;i<9;i++){ await phase(i); say(TIMES[i],await E(i=>__frame(PHONE&&PX.CORE[i]?PX.CORE[i]:PX.CAST[i]),i)); }
    await E(()=>openingStart()); for(let k=1;k<4;k++){ await E(k=>openingApply(k),k); await settle(6); await shot("opening-"+(k+1)); say("opening step "+(k+1),await E(()=>Object.assign({clock:clock},__frame(curPhase===5?PHASE_LEAD[5].cast:PHONE&&PX.CORE[curPhase]?PX.CORE[curPhase]:PX.CAST[curPhase])))); } }
  else if(what==="card"){ const open=()=>E(()=>{ const f=document.getElementById("firstrun"); f.hidden=false; openFirstRun(); });
    for(const [w,h] of [[1600,900],[1366,768],[1280,720],[1366,640],[1280,600],[1280,430],[844,390],[667,375],[915,412],[390,844],[360,740],[320,568]]){ await p.setViewportSize({width:w,height:h}); await E(()=>new Promise(r=>__vt.rs(r,150))); await open(); say(w+"x"+h,await E(()=>__card())); }
    await p.setViewportSize({width:390,height:844}); for(const k of ["PageDown","ArrowDown","End"]){ await open(); await p.keyboard.press(k); const c=await E(()=>__card()); say("key "+k,{open:c.open,scrolled:c.scrolled,focus:c.focus}); } }
  else if(what==="tablet"){ if(variant==="base") await p.addScriptTag({path:path.join(__dirname,"../prototypes/common.js")}); await p.addStyleTag({content:"body.gfold:not(.docked) .dispatch{max-height:78px!important;overflow:hidden!important}"});
    for(const fold of [false,true]) for(const [w,h] of [[768,1024],[820,1180],[721,900],[1024,768],[1079,768]]){ await p.setViewportSize({width:w,height:h}); await E(f=>document.body.classList.toggle("gfold",f),fold); const r=[]; for(let i=1;i<9;i++) r.push(await E(i=>{ window.__skip=true; document.querySelectorAll("button.step")[i].click(); document.activeElement.blur(); for(let k=0;k<70;k++) __vt.step(1000/30); const f=__frame(PX.CAST[i]); return [f.inside,f.medY,f.dist]; },i)); say(w+"x"+h+(fold?" folded":" open"),{clear:await E(()=>{ const f=landFreeRect(); return +((f[2]-f[0])*(f[3]-f[1])/innerWidth/innerHeight).toFixed(3); }),phases:r}); } }
  else if(what==="story"){ if(variant==="base") await p.addScriptTag({path:path.join(__dirname,"../prototypes/common.js")}); say("lead and list",await E(()=>__story()));
    if(variant==="S"){ for(const i of [4,7]){ await phase(i); await shot(TIMES[i].replace(":","")); } await phase(1); say("07:00-15:00",await E(()=>{ const R={frames:0,mostLabels:0,Next:0,Meanwhile:0,noWord:0}; window.__skip=true; togglePlay(); let g=0; while(clock<900&&g++<9000){ __vt.step(1000/30); R.frames++; let n=0; for(const k in ML.items) if(ML.items[k].eFrame===ML.frame&&ML.items[k].on) n++; R.mostLabels=Math.max(R.mostLabels,n); R[PXS.word()||"noWord"]++; } togglePlay(); window.__skip=false; return R; })); } }
  else if(what==="reading") say("04:00-18:00, every 5 minutes",await E(()=>__reading()));
  else if(what==="assault"){ await phase(3); for(const t of [525,535,540]){ if(t>525) await playTo(t); await shot(String(t)); say(String(t),Object.assign(await E(()=>__compo()),await E(ids=>__blocks(ids),CAST))); } }
  else if(what==="motion"){ await phase(2); await E(()=>{ for(let i=0;i<1;i++) window.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",bubbles:true})); }); await settle(3); await E(ids=>__track(ids),CAST); await playTo(550); say("08:10-09:10",await E(()=>__trackRead())); }
  else if(what==="day"){ if(variant==="base") await p.addScriptTag({path:path.join(__dirname,"../prototypes/common.js")}); await phase(1); const o=await E(()=>__day(PX.CAST,PX.CORE)); for(const k in o.phases) say(TIMES[k],o.phases[k]); }
  else if(what==="eyes"){ await E(()=>setCommandView("al")); for(const [n,i,t] of [["04:00",0,240],["08:45",3,525],["12:53",7,773]]){ await E(t=>setClock(t,{camera:false}),t); await settle(3); say(n,await E(()=>({changed:[...document.querySelectorAll("#d-changes li")].map(l=>l.innerText),names:[...document.querySelectorAll(".ml-item.on")].map(e=>e.textContent.trim()).filter(Boolean)}))); } }
  else if(what==="dossier"){ await phase(4); const st=()=>E(()=>({selected:selection&&selection.id,full:dossierExpanded,follow:!freeCam,eye:camera.position.toArray().map(x=>+x.toFixed(1)).join(),clock})); const press=async f=>{ await E(f); await settle(4); };
    await press(()=>{ select("f","sthilaire"); }); await press(()=>document.querySelector("button.more-btn").click()); say("full dossier",await st()); await press(()=>document.querySelector("#drawer .evlink").click()); say("event link",await st());
    await press(()=>[...document.querySelectorAll("#drawer button")].find(x=>x.innerText.trim()==="Saint-Hilaire's Division").click()); say("back by Formations concerned",await st());
    await press(()=>{ select("f","sthilaire"); }); await press(()=>document.querySelector("button.more-btn").click()); say("full dossier again",await st()); await p.mouse.click(1450,300); await settle(3); say("a click on empty ground",await st()); }
  else if(what==="graphics"){ const P=path.join(__dirname,"../prototypes/graphics"), V=[["0855",[268,250],75,30,150,535],["1000",[278,246],60,32,105,600],["1000-close",[289,247],30,26,48,600],["1230",[330,170],60,30,170,750],["1500",[250,420],20,30,170,900],["1630",[262,300],75,30,150,990]];
    const paper=()=>E(()=>{ setMode("staff"); window.__skip=true; for(let i=0;i<40;i++) __vt.step(33.3); const b=__pixels(); setMode("terrain"); for(let i=0;i<40;i++) __vt.step(33.3); return window.__p0?__differ(__p0,b,24):(window.__p0=b,-1); });
    await E(()=>{ setPresentation("map"); layerOn.arrows=false; document.getElementById("restore").style.opacity=0; }); if(variant!=="base"){ await paper(); say("paper map drawn twice, pixels that differ by more than 24 of 255",{n:await paper()}); await E(k=>{ window.VG={woods:k,BARE:[0x3F3A33,0x454038,0x3A352E,0x4A443A,0x37332C]}; window.PW={reed:0x4A4633}; window.PG={strips:1,fill:1,relief:1,rim:1}; },variant==="G-woods"); if(variant==="G-land") await E(()=>{ window.GX={light:0,shadows:0,troops:0,smoke:0}; });
      for(const f of fs.readdirSync(P).filter(f=>/^\d.*\.js$/.test(f)).sort()) await p.addScriptTag({path:path.join(P,f)}); say("paper map before and after the study, the same count",{n:await paper()}); }
    for(const v of V){ await E(v=>__view(...v),v.slice(1)); await shot(v[0]); say(v[0],await E(()=>__count())); } await E(v=>__view(...v),V[1].slice(1));
    say("half a pixel's move at 10:00, share of pixels changed by more than 24 of 255",await E(()=>{ const a=__pixels(); __shift(); const b=__pixels(); return {percent:+(100*__differ(a,b,24)/(a.length/4)).toFixed(2)}; })); }
  else throw new Error("unknown: "+what);
  fs.writeFileSync(path.join(OUT,variant+"-"+device+"-"+what+".json"),JSON.stringify({chromium:b.version(),variant,device,rows},null,1)); console.log("written to "+OUT); await b.close(); srv.close();
})().catch(e=>{ console.error(e); process.exit(1); });

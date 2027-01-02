#!/usr/bin/env node
/* Stage 0 visual baseline harness.
   node tools/visual/harness.js <app.html> <outdir> [--test] [--legacy] [--selftest-only] [--compare <baselineDir>] [--only a,b]
   Loads the built page in headless Chromium with software WebGL (SwiftShader) so frames are
   reproducible on one machine, drives it into the fixed cases in cases.js, saves a PNG and a
   metrics record per case, and with --test enforces the Stage 0 guarantees (exit code 1 on failure).
   three.js is loaded from cdnjs as in production; if AUSTERLITZ_THREE (or ./three.min.js, or
   node_modules/three) is present the CDN request is answered locally, e.g. offline.
   Roadmap step 1 (decision 131; docs/FINAL_AUDIT.md T-1, T-4, T-5, T-6): the harness asserts what it measures.
   - Every page's console warnings and errors, failed console.asserts, page errors, crashes and failed requests are recorded for the
     whole run (report.console, and each case's own in its record), labelled by page and by the block that was running, and judged against
     thresholds.js CONSOLE_ALLOW (each entry named, with its reason and what removes it): before step 1 only the last page's were kept,
     and printed.
   - What the build has is read from the page (measure.js features(); report.features) and a --test run fails on a missing feature
     (thresholds.js REQUIRED_FEATURES); a check the build cannot run is listed in report.skipped, never skipped without a word. --legacy
     (an archived build) keeps the gates and lists what it skipped, and never prints "all checks passed".
   - Each case's state (measure.js state(): clock, presentation, ground, factor, selection, "Whose eyes?", eye, plan, tour, opening, card,
     playing, glide, camera, layers) is recorded before the screenshot (m.state) and after the case's own measures (m.stateAfter) and held
     to what the case asks (thresholds.js expectState); the ground reader's self-check is asserted (GROUND_SELF_TOL).
   - The live blocks after the cases record raw numbers (report.live) and every failure is decided by thresholds.js judgeReport, the same
     function check-report.js applies to the report again (the self-test against tools/visual/selftest-manifest.json).
   - --selftest-only (npm run check:selftest; decision 132, the CI job): no case; one fresh page at 1366 x 768 (the viewport the full run's
     self-test uses), the self-test, the slider, Play and the 3E keys; the rendered sweeps (the dwell view, the light, the fog, the horizon)
     stay in check:visual. */
const fs=require("fs"), path=require("path"), crypto=require("crypto");
const { chromium } = require("playwright");
const T=require("./thresholds.js");
const argv=process.argv.slice(2), flag=f=>argv.includes(f), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const html=path.resolve(argv[0]||"austerlitz-command-map.html");
const out=path.resolve(argv[1]||path.join(__dirname,"out"));
const SELFTEST_ONLY=flag("--selftest-only"), TEST=flag("--test")||SELFTEST_ONLY, LEGACY=flag("--legacy"), CMP=opt("--compare"), ONLY=opt("--only");
const TR=require("./three-route.js"), THREE_LOCAL=TR.THREE_LOCAL;   /* roadmap step 3: one route for three.js (decision 133) */
TR.checkIntegrity(html);   /* the page's integrity hash against the routed copy: a mismatch stops here, not as a blocked script */
const ALL_CASES=require("./cases.js");
const CASES=SELFTEST_ONLY?[]:ALL_CASES.filter(c=>!ONLY||ONLY.split(",").includes(c.name));
const MEASURE=fs.readFileSync(path.join(__dirname,"measure.js"),"utf8");
/* roadmap step 6 item 3 Part B (decision 228 (a)): the phone cases' device (density 3, touch, a phone's user agent; the Chromium harness's
   stand-in for the phone, docs/STEP6_SPEC.md section 4.1) and their in-page measures (phone-measure.js, shared with tools/step6/phone-probe.js) */
const PHONE_MEASURE=fs.readFileSync(path.join(__dirname,"phone-measure.js"),"utf8");
const PHONE_DEVICES={
  ios:{dpr:3, ua:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"},
  android:{dpr:3, ua:"Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36"},
  /* the final audits' Stage 6, WP-09 (CL-UX-01; decision 306): a desktop's browser zoomed to 400% (density 4, a mouse, no touch, the
     browser's own user agent): WCAG 1.4.10's reflow width, 320 x 256 (a 1280 x 1024 screen), and a 1600 x 900 screen, 400 x 225. Its presses are
     clicks; its measures the phone cases' (phone-measure.js) */
  zoom:{dpr:4, desktop:true},
  /* UI/UX roadmap step 1 (tools/visual/ux1.js): a desktop's size with touch (a coarse pointer: a tablet or a phone held landscape), density 1, the browser's
     own user agent; Chromium's touch emulation, not a physical device */
  touch:{dpr:1, touch:true}};
const MANIFEST_PATH=path.join(__dirname,"selftest-manifest.json");
const md5=f=>crypto.createHash("md5").update(fs.readFileSync(f)).digest("hex");
const RUN=new Date().toISOString();

/* T-1: every page's messages, for the whole run; AT names the block running (a case's name, "self-test", "slider keys", ...) */
const LOG=[], SKIPPED=[], PAGES=[]; let AT="load", BUILD_FEATURES=null;
async function openPage(browser,vp,label,device){
  const Dv=device?PHONE_DEVICES[device]:null;
  if(device&&!Dv) throw new Error("no phone device "+device);
  const page=Dv&&Dv.desktop?await (await browser.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:Dv.dpr})).newPage()
    :Dv&&Dv.touch?await (await browser.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:Dv.dpr,hasTouch:true})).newPage()
    :Dv?await (await browser.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:Dv.dpr,isMobile:true,hasTouch:true,userAgent:Dv.ua})).newPage()
    :await browser.newPage({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:1});
  label=label||vp.join("x");
  const rec=(type,text)=>LOG.push({page:label,at:AT,type:type,text:String(text).slice(0,400)});
  page.on("console",m=>{ const t=m.type(); if(t==="warning"||t==="error"||t==="assert") rec(t,m.text()); });
  page.on("pageerror",e=>rec("pageerror",e.message+" | "+String(e.stack||"").split("\n")[1]));
  page.on("crash",()=>rec("crash","the page crashed"));
  page.on("requestfailed",q=>rec("requestfailed",q.url().slice(0,160)+" "+((q.failure()||{}).errorText||"")));
  await TR.routeThree(page);
  await page.goto("file://"+html+"?harness=1",{waitUntil:"commit",timeout:180000});
  await TR.waitBoot(page);
  /* decision 141: the embedded faces loaded before anything is measured (the boot screen already waits for them, app.js fontsReady) */
  const fonts=await page.evaluate(()=>document.fonts?document.fonts.ready.then(()=>document.fonts.status):"no document.fonts");
  await page.evaluate(MEASURE);
  /* Stage 2D: CSS transitions off, as check:contrast has them. In headless Chromium a transition does not advance while the
     page draws nothing (render on demand), so a view reached from Watch was measured with the dossier, tools and legend
     frozen at the start of their .32 s slide (selected-formation: the drawer off screen). Each state now stands where the
     panels come to rest. */
  await page.addStyleTag({content:"*,*::before,*::after{transition:none!important;animation:none!important}"});
  await page.evaluate(()=>{ const st=document.querySelectorAll("style"); st[st.length-1].id="harness-still"; });   /* roadmap step 3: named, so the reduced-motion block can lift it */
  /* T-5: what the build has, read from the page */
  const feats=await page.evaluate(()=>window.__aus.features());
  if(!BUILD_FEATURES) BUILD_FEATURES=feats;
  PAGES.push({label:label,viewport:vp,fonts:fonts,at:AT});
  return page;
}
/* T-5: a block that needs a feature the build lacks is skipped and listed (a --test run fails on it in thresholds.js judgeReport) */
async function has(page,feat,where){
  const ok=await page.evaluate(n=>!!window.__aus.features()[n],feat);
  if(!ok) SKIPPED.push({at:AT,what:where+": the build has no "+feat+" ("+(T.REQUIRED_FEATURES[feat]||"?")+")"});
  return ok;
}
const stateOf=(page,c)=>page.evaluate(s=>window.__aus.state(s),c);
/* UI/UX roadmap step 2: every map text's contrast as rendered (measure.js textContrast). Where the layer draws cased texts (the Landscape's tier 3
   labels, on no plate), a second frame of the same state is taken with the layer's ink transparent, as buf was taken (opts), and the cased texts
   are read on the two; a build or a view without them is read on the one frame, as before */
async function mapTextContrast(page,buf,opts){
  if(!(await page.evaluate(()=>!!window.__aus.textContrast))) return null;
  let off=null;
  if(await page.evaluate(()=>window.__aus.casedCount?window.__aus.casedCount():0)){
    await page.evaluate(()=>window.__aus.inkOff(true)); off=await page.screenshot(Object.assign({timeout:180000},opts||{})); await page.evaluate(()=>window.__aus.inkOff(false)); }
  return page.evaluate(([a,b])=>window.__aus.textContrast(a,b),[buf.toString("base64"),off?off.toString("base64"):null]);
}
async function settle(page){
  const has=await page.evaluate(()=>!!(window.AUSTERLITZ_DEBUG&&AUSTERLITZ_DEBUG.settle));
  if(has){ await page.evaluate(()=>AUSTERLITZ_DEBUG.settle(90));
    /* anything the page does after a frame (the time bar's ResizeObserver): let it run, then lay out and draw once more */
    await page.waitForTimeout(450); await page.evaluate(()=>AUSTERLITZ_DEBUG.settle(2)); }
  else await page.waitForTimeout(3200);
}
async function interact(page,it,vp){
  /* the same wheel and pointer handlers a visitor drives, fed as events in one go: with software
     rendering, real input paced by frames takes minutes; the handlers do not depend on pacing.
     setPointerCapture is stubbed for the synthetic pointer (it has no real pointer to capture). */
  await page.evaluate(([it,vp])=>{
    var el=renderer.domElement, cx=Math.round(vp[0]*0.62), cy=Math.round(vp[1]*0.45), spc=el.setPointerCapture;
    el.setPointerCapture=function(){};
    /* Stage 3D (owner decision 48): the wheel zooms toward the cursor, so the zoom is aimed at the orbit target's place on the
       screen (it then zooms about the target, as the wheel did before); a left-drag pans, so the orbit drags press the right
       button (on earlier builds any button orbited) */
    var land=typeof LANDCAM!=="undefined";
    function wheelAt(){ if(!land) return [cx,cy]; camera.updateMatrixWorld(true); var v=orbitTarget.clone().project(camera); return [Math.round((v.x*0.5+0.5)*vp[0]),Math.round((-v.y*0.5+0.5)*vp[1])]; }
    var wa=wheelAt();
    for(var i=0;i<(it.target==="deepest"?0:(it.wheel||0));i++) el.dispatchEvent(new WheelEvent("wheel",{deltaY:-120,clientX:wa[0],clientY:wa[1],bubbles:true,cancelable:true}));
    var o=function(x,y,b){ return {pointerId:1,isPrimary:true,pointerType:"mouse",clientX:x,clientY:y,buttons:b?2:0,button:2,bubbles:true,cancelable:true}; };
    function drag(dx,dy){
      var n=12;
      el.dispatchEvent(new PointerEvent("pointerdown",o(cx,cy,1)));
      for(var k=1;k<=n;k++) el.dispatchEvent(new PointerEvent("pointermove",o(cx+dx*k/n,cy+dy*k/n,1)));
      window.dispatchEvent(new PointerEvent("pointerup",o(cx+dx,cy+dy,0)));
    }
    if(it.target==="deepest"){
      /* centre, as the app does, on the place or formation from which the closest, lowest orbit reaches
         furthest into the ground: target on the ground, eye 86 units out along (-0.55,0.62,0.56) */
      var cands=[], bT=null, bD=-1e9;
      /* the drawn ground: the display height since Stage 2B, the model height on earlier builds */
      var height=(typeof displayHeight==="function")?displayHeight:window.height;
      FEATURES.forEach(function(ft){ var w=W(ft.p[0],ft.p[1]); cands.push([w[0],height(w[0],w[1]),w[1],"place "+ft.id]); });
      Object.keys(FORMATIONS).forEach(function(id){ var q=posNow(id); if(q){ var w=W(q[0],q[1]); cands.push([w[0],height(w[0],w[1]),w[1],"formation "+id]); } });
      cands.forEach(function(c){ for(var q2=0;q2<72;q2++){ var th=q2/72*Math.PI*2;
        var d=height(c[0]+24*Math.sin(th),c[2]+24*Math.cos(th))-(c[1]+24*Math.cos(Math.PI/2-0.03)); if(d>bD){ bD=d; bT=c; } } });
      orbitTarget.set(bT[0],bT[1],bT[2]);
      var dv=new THREE.Vector3(-0.55,0.62,0.56).normalize().multiplyScalar(86);
      camera.position.set(bT[0]+dv.x,bT[1]+dv.y,bT[2]+dv.z); camera.lookAt(orbitTarget);
      window.__target=bT[3];
    }
    if(land&&typeof syncViewOffset==="function") syncViewOffset(true);
    var wb=wheelAt();
    for(var w2=0;w2<(it.target==="deepest"?(it.wheel||0):0);w2++) el.dispatchEvent(new WheelEvent("wheel",{deltaY:-120,clientX:wb[0],clientY:wb[1],bubbles:true,cancelable:true}));
    if(it.dragX||it.dragY) drag(it.dragX||0,it.dragY||0);
    if(it.aim==="deepest"){
      /* at the closest zoom and lowest pitch, turn to the bearing where the drawn ground stands
         highest above the eye's orbit height: the move that took the eye into a hill */
      var tg=orbitTarget, phi=Math.PI/2-0.03, r=24, best=-1e9, bt=0;
      var height=(typeof displayHeight==="function")?displayHeight:window.height;   /* the drawn ground */
      for(var q=0;q<360;q++){ var th=q/360*Math.PI*2;
        var x=tg.x+r*Math.sin(phi)*Math.sin(th), z=tg.z+r*Math.sin(phi)*Math.cos(th), d=height(x,z)-(tg.y+r*Math.cos(phi));
        if(d>best){ best=d; bt=th; } }
      var now=new THREE.Spherical().setFromVector3(camera.position.clone().sub(tg)).theta, dth=bt-now;
      while(dth>Math.PI) dth-=2*Math.PI; while(dth<-Math.PI) dth+=2*Math.PI;
      drag(-dth/0.005,0);                          /* the handlers turn theta by -dx*0.005 */
      window.__intended={depthBelowGround:+best.toFixed(3), bearing:+bt.toFixed(3), target:window.__target||"the case camera's target"};
    }
    el.setPointerCapture=spc;
  },[it,vp]);
}
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.AUSTERLITZ_CHROME||undefined,
    args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
  const rp=path.join(out,"report.json");
  let report={html:path.basename(html), md5:md5(html), when:RUN, run:RUN, cases:{}, failures:[],
    mode:{test:TEST, legacy:LEGACY, selftestOnly:SELFTEST_ONLY, only:ONLY?ONLY.split(","):null},
    env:{platform:process.platform, arch:process.arch, chromium:browser.version(), playwright:require("playwright/package.json").version,
      executable:process.env.AUSTERLITZ_CHROME?"AUSTERLITZ_CHROME":"playwright"}};
  /* an earlier run's cases of the same build are kept (--only runs add up), if it was made by this harness in the same mode */
  if(fs.existsSync(rp)&&!SELFTEST_ONLY){ try{ const old=JSON.parse(fs.readFileSync(rp,"utf8"));
    if(old.md5===report.md5&&old.mode&&!old.mode.selftestOnly&&!!old.mode.legacy===LEGACY){ report.cases=old.cases||{}; if(old.selfTest) report.selfTest=old.selfTest; } }catch(e){} }
  const LIVE={};
  const pages={}; let current=null, currentKey=null;
  /* fresh cases get their own page; the rest share one page per viewport. A page that is no longer
     needed is closed at once: the pre-Stage-0 build renders every frame, and a hidden page still
     competes for the CPU under software rendering. */
  const ordered=CASES.filter(c=>c.fresh&&c.viewport[0]===1600).concat(CASES.filter(c=>!c.fresh),CASES.filter(c=>c.fresh&&c.viewport[0]!==1600));
  for(const c of ordered){
    AT=c.name;
    const key=c.viewport.join("x")+(c.device?"@"+c.device:"")+(c.fresh?":"+c.name:"");   /* a device page is never another case's (the review's item 12) */
    const reuse=(key===currentKey)||(currentKey&&currentKey.startsWith(c.viewport.join("x")+":")&&!c.fresh&&currentKey.split(":")[0]===c.viewport.join("x"));
    if(!reuse){ if(current&&current!==pages.keep){ const cx=current.context(), dev=current._device; await current.close(); if(dev) await cx.close(); }
      current=await openPage(browser,c.viewport,c.viewport.join("x")+(c.fresh?" "+c.name:""),c.device); current._device=!!c.device; }
    currentKey=key; const page=current; pages.last=page;
    const t0=Date.now(); let m0opening=null;
    if(!c.fresh){ await page.evaluate(s=>window.__aus.apply(s),c); await settle(page);
      if(c.interact){ await interact(page,c.interact,c.viewport); await settle(page); } }
    else await settle(page);
    /* roadmap step 6 item 3 Part B (decision 228 (a)): a phone case reached as a visitor reaches it, by real taps (through the Menu where the
       control stands behind it); the clock then set to the case's (the phase's view, as the app frames it) and the selection made by select() */
    if(c.phone&&c.phone!=="first"){
      const byMouse=PHONE_DEVICES[c.device]&&PHONE_DEVICES[c.device].desktop;   /* the zoomed desktop: clicks (decision 306) */
      const tap=async sel=>{ if(byMouse) await page.click(sel,{timeout:180000}); else await page.tap(sel,{timeout:180000}); await page.waitForTimeout(500); };
      const viaMenu=async sel=>{ if(!(await page.isVisible(sel))&&await page.isVisible("#menubtn")) await tap("#menubtn"); await tap(sel); };
      await tap("#fr-close");
      await page.evaluate(t=>{ setClock(t,{instant:true,force:true}); },c.t); await settle(page);
      if(c.phone==="dossier") await page.evaluate(s=>{ select(s[0],s[1]); },c.select);
      if(c.phone==="watch") await viaMenu('.vm-btn[data-vm="watch"]');
      if(c.phone==="layers") await viaMenu("#layersbtn");
      if(c.phone==="paper"){ await viaMenu("#layersbtn"); await tap('.mode-btn[data-m="staff"]'); await settle(page); await tap("#layerclose"); }   /* decision 238 */
      await settle(page); }
    const phoneReading=!!(c.phone&&c.phone!=="first");
    /* Stage 7C: an opening case is reached as a visitor reaches it, by real clicks on the card's primary action and the bar's Next */
    const opening=c.fresh&&c.opening!==undefined&&await has(page,"OPENING","the opening's clicks");
    /* Stage 7D (decision 123): Next on a step plays the clock to the next one; a second Next goes straight there, as a visitor may (under
       software WebGL a played stretch takes minutes of real time; it is sampled in the self-test and tools/stage7/opening-7d-probe.js) */
    if(opening){ await page.click("#fr-tour",{timeout:180000}); await settle(page);
      const n=c.opening==="end"?await page.evaluate(()=>OPENING.stops.length):c.opening;
      for(let i=0;i<n;i++){ await page.click("#tour-next",{timeout:180000});
        if(await page.evaluate(()=>!!OPENING.play)) await page.click("#tour-next",{timeout:180000});
        await settle(page); }
      m0opening=await page.evaluate(()=>({on:OPENING.on,k:OPENING.k,stop:tourStep,clock:clock})); }
    /* roadmap step 1 (T-6): the state the case stands in, before anything is measured */
    const st0=await stateOf(page,c);
    const buf=await page.screenshot({timeout:180000,scale:"css"});
    fs.writeFileSync(path.join(out,c.name+".png"),buf);
    const m=await page.evaluate(()=>window.__aus.metrics());
    if(m.paper) m.paper.battle=await page.evaluate(require("./paperframe.js").frameRead);   /* the December 2026 roadmap's PR 4: thresholds.js FRAMED */
    m.state=st0; m.run=RUN;
    if(m0opening) m.opening=Object.assign({want:c.opening},m0opening);
    /* Stage 5E: an eye-level case, the eye's height above the drawn ground and its place at the headquarters */
    if(c.eye&&await has(page,"EYE","the eye-level measure")) m.eyeLevel=await page.evaluate(()=>{ if(typeof EYE==="undefined") return {on:false,dy:null,want:null,atHQ:false};
      const L=landCam.position, p=posNow(EYES.HQ[commandView]), w=p?W(p[0],p[1]):[NaN,NaN];
      return {on:EYE.on,dy:+(L.y-groundY(L.x,L.z)).toFixed(6),want:+eyeHeight().toFixed(6),atHQ:Math.hypot(L.x-w[0],L.z-w[1])<1e-6}; });
    m.pixels=await page.evaluate(b=>window.__aus.pixels(b),buf.toString("base64"));
    /* Stage 2D: every map-layer text's contrast on the rendered frame (the section E method), and section H's unobstructed
       fraction at 1280 x 720 too (the same page resized, then restored) */
    m.textContrast=await mapTextContrast(page,buf,{scale:"css"});
    /* Stage 5B (docs/STAGE5_SPEC.md section A.5): the position-confidence marks' share of the free rectangle, as rendered: the same
       view drawn once more without them (a build with the marks; not the first-run views, whose card is not a reading; the opening's are) */
    /* (a reading not at the layer's first setting fails in thresholds.js expectState: decisions 85 and 239) */
    /* Stage 8, implementation PR 8B (decision 239): on the landscape the layer is off at first and every formation drawn as figures keeps its
       outline (the side cue decision 107 asked for, restyled); on the paper map it is on at first with its filled marks. The measure is now the
       ground cues as the case shows them: the frame without any (CONF.none) against the frame as rendered, the layer left as it is (its setting
       recorded); on the landscape what it measures is the outlines (and a C zone or the eye level's own side, decision 91, where drawn) */
    if((!c.fresh||opening||phoneReading)&&await has(page,"CONF","the position-confidence share")){
      await page.evaluate(()=>{ CONF.none=true; }); await settle(page);
      const off=await page.screenshot({timeout:180000,scale:"css"});
      await page.evaluate(()=>{ CONF.none=false; }); await settle(page);
      m.confShare=await page.evaluate(([a,b])=>window.__aus.confShare(a,b),[buf.toString("base64"),off.toString("base64")]);
      m.confShare.layer=await page.evaluate(()=>!!layerOn.confidence);
    }
    /* Stage 5D (docs/STAGE5_SPEC.md section B.4): the evidence skeleton on, the whole day (its densest scope): the map layer's items and
       drops as without it (it is ground drawing, not a map-layer item), map text at AA as rendered; its share of the free rectangle recorded
       (a build with the skeleton; it is off by default, so every other measure here is taken without it) */
    /* Stage 5F (docs/STAGE5_SPEC.md section E.4; decision 93): the ordered routes on: the map layer's items and drops as without them
       (ground drawing), map text at AA as rendered; their share of the free rectangle recorded (off by default: every other measure is
       taken without them; not at the eye level, where they are not drawn) */
    if((!c.fresh||opening||phoneReading)&&!c.eye&&await has(page,"ROUTES","the ordered routes' measure")){
      const lay=()=>page.evaluate(()=>{ mlLayout(); return {items:ML.stats.items,dropped:ML.stats.dropped,ids:ML.stats.dropped_.slice().sort().join(","),routes:ROUTES.grp?ROUTES.grp.children.length:0}; });
      const s0=await lay();
      await page.evaluate(()=>{ layerOn.routes=true; requestRender(3); }); await settle(page);
      const on=await page.screenshot({timeout:180000,scale:"css"}), s1=await lay();
      const tc=await mapTextContrast(page,on,{scale:"css"});
      await page.evaluate(()=>{ layerOn.routes=false; requestRender(3); }); await settle(page);
      m.routes={routes:s1.routes,items:[s0.items,s1.items],dropped:[s0.dropped,s1.dropped],sameDrops:s0.ids===s1.ids,
        belowAA:tc?tc.belowAA:[],minContrast:tc?tc.min:null,share:(await page.evaluate(([a,b])=>window.__aus.confShare(a,b),[on.toString("base64"),buf.toString("base64")])).share};
    }
    if((!c.fresh||opening||phoneReading)&&!c.eye&&await has(page,"SKEL","the evidence skeleton's measure")){   /* not at the eye level: the skeleton is not drawn there (5E) */
      const lay=()=>page.evaluate(()=>{ mlLayout(); return {items:ML.stats.items,dropped:ML.stats.dropped,ids:ML.stats.dropped_.slice().sort().join(","),
        anchors:SKEL.marks.length,legs:SKEL.scope?SKEL.scope.legs.length:0}; });
      const s0=await lay();
      await page.evaluate(()=>{ layerOn.skeleton=true; SKEL.day=true; requestRender(3); }); await settle(page);
      const on=await page.screenshot({timeout:180000,scale:"css"}), s1=await lay();
      const tc=await mapTextContrast(page,on,{scale:"css"});
      await page.evaluate(()=>{ layerOn.skeleton=false; SKEL.day=false; requestRender(3); }); await settle(page);
      m.skeleton={anchors:s1.anchors,legs:s1.legs,items:[s0.items,s1.items],dropped:[s0.dropped,s1.dropped],sameDrops:s0.ids===s1.ids,
        belowAA:tc?tc.belowAA:[],minContrast:tc?tc.min:null,share:(await page.evaluate(([a,b])=>window.__aus.confShare(a,b),[on.toString("base64"),buf.toString("base64")])).share};
    }
    /* roadmap step 6 item 3 Part B: the phone measures (targets, cut text, overlaps, reach, framing), as the visitor's page stands */
    if(c.device){ await page.evaluate(PHONE_MEASURE); m.phone=await page.evaluate(()=>window.__ph.summary()); }
    /* (a phone case is not resized to 1280 x 720: its device is a phone's; its baseline is at its own viewport only) */
    if(!c.device&&await page.evaluate(()=>!!window.__aus.unobstructed)){
      /* one drawn frame at each size is enough: the panels are DOM, and the legend decides in that frame whether it fits */
      /* headless Chromium delivers a resize event only with a rendered frame, which a page that draws on demand may not
         produce: the page is told of its new size before it draws (else the layer and the legend fit the old size, and the
         self-test, run later on this page, measured a 1280 x 720 canvas in a 1366 x 768 window) */
      const frame=async()=>{ await page.evaluate(()=>window.dispatchEvent(new Event("resize"))); await page.waitForTimeout(450);
        await page.evaluate(()=>{ if(window.AUSTERLITZ_DEBUG) AUSTERLITZ_DEBUG.settle(2); }); };
      const vp0=page.viewportSize(); await page.setViewportSize({width:1280,height:720}); await frame();
      m.unobstructed720=await page.evaluate(()=>window.__aus.unobstructed());
      /* Stage 3D: after the resize, the landscape's orbit target at the new free rectangle's centre */
      m.focus720=await page.evaluate(()=>window.__aus.focusOffset?window.__aus.focusOffset():null);
      /* Stage 3C: every phase's label whole when current, at 1280 x 720 (one Study view and one Watch view) */
      if(["overview-field","overview-plan"].includes(c.name)) m.phaseLabels720=await page.evaluate(()=>window.__aus.phaseLabels?window.__aus.phaseLabels():null);
      await page.setViewportSize(vp0); await frame();
    }
    /* Stage 8, implementation PR 8D (decisions 249 (a), 250 (b); docs/STAGE8_SPEC.md sections 8.3 and 16): the census of the case's frame by pass
       and by what is drawn, with culling and without it, the ground's depth for the overlays reused from the last frame (a still eye) and drawn
       again (a frame whose eye moved), so that like is compared with like, each frame reconciled with renderer.info; and the frame with and
       without culling, drawn from the same state and read from the drawing buffer at once, compared pixel for pixel (judged in thresholds.js:
       CENSUS) */
    if(await has(page,"CULL","the census and culling's equivalence")){
      m.census=await page.evaluate(()=>{ var A=window.__aus; return {onWarm:A.census({cull:true}), offWarm:A.census({cull:false}), offCold:A.census({cull:false,cold:true}), onCold:A.census({cull:true,cold:true})}; });
      m.cullEquiv=await page.evaluate(()=>window.__aus.cullEquiv()); }
    /* Stage 8, the integration pass (question 267's caption line; docs/STAGE8_SPEC.md section 22; turned round on 24 December 2026): the Watch case
       named in thresholds.js CAP_DERIVED_ABSENT is measured once more at the clock its entry names, where the model gives no derived reading, in
       the same view: there the caption must show none; then the case's clock is set back */
    const DA=T.CAP_DERIVED_ABSENT&&T.CAP_DERIVED_ABSENT[c.name];
    if(DA&&await page.evaluate(()=>typeof window.__aus.derivedModel==="function")){
      await page.evaluate(t=>{ setClock(t,{instant:true,force:true,camera:false}); },DA.absent); await settle(page);
      m.derivedAbsent=await page.evaluate(()=>{ paintSituation(); return {timeline:window.__aus.timeline(), derived:window.__aus.derivedModel()}; });
      await page.evaluate(t=>{ setClock(t,{instant:true,force:true,camera:false}); },c.t); await settle(page);
      m.derivedBack=await page.evaluate(()=>{ paintSituation(); return window.__aus.derivedModel(); }); }
    /* roadmap step 1 (T-6): the page given back after the case's own measures (the layers at their defaults, the case's viewport) */
    m.stateAfter=await stateOf(page,c);
    /* Stage 7B (docs/STAGE7_SPEC.md section 6, 7B; decisions 111, 118): on the fresh first-run page, after every measure above, real key
       presses: where focus is when the page has loaded, four Tabs (each must stay in the card), then Esc (the card closes where it stands,
       focus on Play). The card is then closed on this page, as every later case closes it (applyCase); focus is released after */
    if(TEST&&c.name==="first-run"&&await has(page,"frButtons","the first-run card by real key presses")){
      const step3=await page.evaluate(()=>typeof SHORTCUTS!=="undefined");   /* the wheel steps below are a roadmap step 3 build's (the C7-C14 review's item 8) */
      const st=()=>page.evaluate(()=>{ const a=document.activeElement, fr=document.getElementById("firstrun");
        return {id:a&&a!==document.body?(a.id||a.tagName):"body",inCard:!!(fr&&a&&fr.contains(a)),open:firstRunOpen,cam:landCam.position.toArray().concat(orbitTarget.toArray())}; });
      const s0=await st(), tabs=[];
      for(let i=0;i<4;i++){ await page.keyboard.press(i===3?"Shift+Tab":"Tab"); const q=await st(); tabs.push({id:q.id,inCard:q.inCard}); }
      await page.keyboard.press("Escape"); const s1=await st();
      m.firstRunKeys={focus0:s0.id,tabs,open:s1.open,camSame:s1.cam.every((v,i)=>Math.abs(v-s0.cam[i])<1e-6),focus1:s1.id};
      await page.evaluate(()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      /* roadmap step 3 (docs/FINAL_AUDIT.md SW-8): the real wheel over the map: the card opened again, a mostly sideways wheel (Follow stays
         on, the card stays open), then a vertical one (the card closes where it stands, and the map zooms) */
      if(step3){
      const wq=await page.evaluate(()=>{ const fr=document.getElementById("firstrun"); fr.hidden=false; openFirstRun(); freeCam=false; const c=freeCentre();
        return {x:c[0],y:c[1],d:landCam.position.distanceTo(orbitTarget)}; });
      await page.mouse.move(wq.x,wq.y); await page.mouse.wheel(120,8); await page.waitForTimeout(150);
      const w1=await page.evaluate(()=>({open:firstRunOpen,follow:!freeCam}));
      await page.mouse.wheel(0,-120); await page.waitForTimeout(150);
      const w2=await page.evaluate(()=>({open:firstRunOpen,d:landCam.position.distanceTo(orbitTarget)}));
      m.wheel={sideOpen:w1.open,sideFollow:w1.follow,overOpen:w2.open,zoomed:w2.d<wq.d-1e-6}; }
    }
    /* Stage 7C (docs/STAGE7_SPEC.md section 6, 7C; decision 118): on the opening-2 page, after every measure above, real key presses: Esc
       from step 2 (the end state: 04:00, Study, Play focused); the tools' button by a real click, then Enter on the focused Next (since 7D the
       clock plays toward step 2, paused and resumed by Space, and Enter again goes straight there), then Tab to Skip and Space (the end state) */
    if(TEST&&opening&&c.name==="opening-2"){
      const st=()=>page.evaluate(()=>{ const a=document.activeElement;
        return {id:a&&a!==document.body?(a.id||a.tagName):"body",on:OPENING.on,k:OPENING.k,stop:tourStep,clock:clock,pres:presentation,tab:tabNow,follow:!freeCam,vantage:curVantage,bar:!document.getElementById("tourbar").hidden}; });
      const keys={};
      await page.keyboard.press("Escape"); await settle(page); keys.esc=await st();
      await page.click("#openingbtn",{timeout:180000}); await settle(page); keys.begun=await st();
      /* Stage 7D: Enter on the focused Next plays the clock toward step 2; a press on the bar's text leaves focus on nothing, where Space
         pauses it and Space resumes it; Enter on Next again goes straight to step 2 */
      await page.keyboard.press("Enter"); keys.played=await page.evaluate(()=>({play:!!OPENING.play,to:OPENING.play?OPENING.play.to:null,playing:playing,speed:speed}));
      await page.click("#tour-x",{timeout:180000}); await page.keyboard.press("Space");
      const c0=await page.evaluate(()=>clock); await page.waitForTimeout(1500);
      keys.paused=await page.evaluate(c=>({play:!!OPENING.play,playing:playing,still:clock===c,head:document.getElementById("tour-n").textContent}),c0);
      await page.keyboard.press("Space"); keys.resumed=await page.evaluate(()=>({play:!!OPENING.play,playing:playing}));
      await page.focus("#tour-next"); await page.keyboard.press("Enter"); await settle(page); keys.enter=await st();
      keys.speedAfter=await page.evaluate(()=>speed);
      await page.keyboard.press("Tab"); keys.tab=(await st()).id;
      await page.keyboard.press("Space"); await settle(page); keys.space=await st();
      m.openingKeys=keys;
      await page.evaluate(()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
    }
    m.ms=Date.now()-t0; m.note=c.note;
    if(c.interact) m.intended=await page.evaluate(()=>window.__intended||null);
    /* T-1, T-5: the case's own messages and skips, kept with its record (a later --only run of the same build keeps them) */
    m.console=LOG.filter(e=>e.at===c.name); m.skipped=SKIPPED.filter(e=>e.at===c.name);
    report.cases[c.name]=m;
    fs.writeFileSync(rp,JSON.stringify(report,null,1));
    console.log(c.name.padEnd(20)," cam clr",String(m.camera.clearance).padStart(8)," fig max",String(m.figures.maxErr).padStart(7),
      "("+m.figures.count+")"," std",m.standards.maxErr," overlaps",JSON.stringify(m.labels.pairs),
      " black",m.pixels.nearBlack,"solid",m.pixels.solidBlocks," lum",m.pixels.meanLum," smoke/dust edge",m.smokeEdgeAlpha,"/",m.dustEdgeAlpha,
      " mist",m.mist.visible?m.mist.maxAlphaAtCrossing:"-", m.selection?(" sel "+m.selection+" drawer "+m.drawerVisible+" chip "+m.chipVisible):"",
      m.layer?(" | layer placed "+m.layer.placed+" dropped "+m.layer.dropped+" leaders "+m.layer.leaders+" occluded "+m.layer.occluded+" "+m.layer.ms+" ms "+m.layer.nodes+" nodes"+
        " min "+m.layer.minPx+" px, contrast min "+(m.textContrast&&m.textContrast.min)+" | free "+m.unobstructed+" / "+m.unobstructed720):"");
    if(m.census){ const C=m.census, P=x=>Object.entries(x.byPass).map(([k,v])=>k+" "+v.calls+"/"+v.tris).join(" "), E=m.cullEquiv;   /* Stage 8, 8D */
      console.log("   census (calls/triangles): culled "+C.onCold.calls+"/"+C.onCold.tris+" ["+P(C.onCold)+"], not culled "+C.offCold.calls+"/"+C.offCold.tris+
        " (the depth drawn); still eye "+C.onWarm.tris+" / "+C.offWarm.tris+"; reconciled "+[C.onWarm,C.offWarm,C.offCold,C.onCold].every(x=>x.reconciled)+
        (E?"; the frame with and without culling: "+E.px+" pixels differ ("+E.repeatPx+" between two renders of it), "+E.culled+" of "+E.tests+" mesh tests culled":""));
      T.censusNotes(c.name,m,c).forEach(x=>console.log("   NOTE: "+x)); }
  }
  /* --selftest-only: one fresh page at 1366 x 768, settled as a fresh case's is (the full run's self-test runs on first-run-laptop's page) */
  if(SELFTEST_ONLY){ AT="self-test page"; pages.last=current=await openPage(browser,[1366,768],"1366x768 self-test"); await settle(current); }
  if(!pages.last||pages.last.isClosed()){ AT="self-test page"; pages.last=current=await openPage(browser,[1600,900],"1600x900 self-test"); }
  const first=pages.last;
  if(TEST&&first){
    AT="self-test";
    const st=await first.evaluate(()=>window.AUSTERLITZ_DEBUG&&AUSTERLITZ_DEBUG.selfTest?AUSTERLITZ_DEBUG.selfTest():null);
    report.selfTest=st;
    if(st) st.checks.forEach(ch=>console.log((ch.ok?"PASS ":"FAIL ")+ch.name+"  "+ch.detail));
    /* Stage 3C (docs/STAGE3_SPEC.md section H): the slider by real key presses, from 10:00 (a build with the one timeline) */
    AT="slider keys";
    if(await has(first,"timelineRow","the slider and an event marker by real key presses")){
      await first.evaluate(()=>{ setPresentation("study"); setClock(600,{instant:true,force:true,camera:false}); });
      await first.focus("#timerail"); const seq=[["ArrowRight",610],["Shift+ArrowRight",670],["ArrowLeft",660],["PageUp",630],["PageUp",570],["PageDown",630],["Home",240],["End",1080]], got=[], keys=[];
      for(const [k,want] of seq){ await first.keyboard.press(k); const r=await first.evaluate(()=>({c:clock,v:document.getElementById("timerail").getAttribute("aria-valuenow")}));
        got.push(k+" "+r.c); keys.push({key:k,want:want,clock:r.c,aria:r.v}); }
      const vt=await first.evaluate(()=>{ const r=document.getElementById("timerail"); return {t:r.getAttribute("aria-valuetext"),want:tlText(clock)}; });
      /* an event marker by keyboard: focus the group, step to the third marker, Enter selects it and moves the clock to it (the marker's
         minute: since Stage 5C an event's start, decision 89; before it, an interval's midpoint) */
      await first.evaluate(()=>{ setClock(240,{instant:true,force:true,camera:false}); select(null,null); });
      await first.focus("#evmarks .ev-mark[tabindex='0']"); await first.keyboard.press("ArrowRight"); await first.keyboard.press("ArrowRight"); await first.keyboard.press("Enter");
      const ev=await first.evaluate(()=>{ const a=document.activeElement, o=_evTicks.find(x=>x.el===a);
        return {name:a&&a.getAttribute("aria-label"), mid:o&&(o.t!==undefined?o.t:o.mid), id:o&&o.e.id, clock:clock, sel:selection?selection.kind+":"+selection.id:null}; });
      got.push("event marker Enter: "+ev.name+" → clock "+ev.clock+", "+ev.sel);
      LIVE.slider={keys:keys,valuetext:vt,marker:ev};
      report.sliderKeys=got; console.log("slider by real key presses: "+got.join(", ")); }
    /* Stage 8, implementation PR 8A (decision 251; docs/STAGE8_SPEC.md section 9.3): the timeline's tips by real input. The keyboard: a marker
       focused shows its tip, Enter opens its dossier and the tip goes, one Esc closes the dossier, a new focus shows the tip, Esc on a shown
       tip hides it and nothing else. A real mouse: over a phase its tip, its click dismisses it while the pointer stays, off and back shows it
       again; with a marker focused, the pointer over another marker shows that one's and, leaving it, the focused one's again. A real tap on a
       phone (a fresh page with the phone cases' device): no tip, after one second and after three. Judged in thresholds.js checkLive */
    AT="tips";
    if(await has(first,"TIPS","the timeline's tips by real keys, mouse and touch")){
      const TP={}, tipOn=pg=>pg.evaluate(()=>{ const tp=document.getElementById("tltip"), a=document.activeElement;
        return {tip:tp&&!tp.hidden?tp.textContent:null, focusTip:a&&a.dataset&&a.dataset.tip?a.dataset.tip:null, drawer:typeof drawerShown==="function"?drawerShown():null,
          sel:selection?selection.kind+":"+selection.id:null}; });
      const centre=(pg,sel,k)=>pg.evaluate(([s,i])=>{ const e=[].filter.call(document.querySelectorAll(s),x=>{ const r=x.getBoundingClientRect(); return r.width>8&&r.height>0; })[i];
        if(!e) return null; const r=e.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2,tip:e.dataset.tip}; },[sel,k]);
      await first.evaluate(()=>{ setPresentation("study"); stopPlay(); setClock(240,{instant:true,force:true,camera:false}); select(null,null); });
      await first.mouse.move(5,5);
      await first.focus("#evmarks .ev-mark[tabindex='0']"); await first.keyboard.press("ArrowRight"); TP.focus=await tipOn(first);
      await first.keyboard.press("Enter"); await first.waitForTimeout(250); TP.enter=await tipOn(first);
      await first.keyboard.press("Escape"); await first.waitForTimeout(250); TP.esc=await tipOn(first);
      await first.keyboard.press("ArrowRight"); await first.waitForTimeout(100); TP.refocus=await tipOn(first);
      await first.keyboard.press("Escape"); await first.waitForTimeout(100); TP.escTip=await tipOn(first);
      const ph=await centre(first,"#phases .step",3);
      if(ph){ await first.evaluate(()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
        await first.mouse.move(ph.x,ph.y,{steps:4}); await first.waitForTimeout(120); TP.hover=Object.assign({want:ph.tip},await tipOn(first));
        await first.mouse.down(); await first.mouse.up(); await first.waitForTimeout(250); TP.click=await tipOn(first);
        await first.mouse.move(ph.x,ph.y-260,{steps:4}); await first.waitForTimeout(400); TP.away=await tipOn(first);
        await first.mouse.move(ph.x,ph.y,{steps:4}); await first.waitForTimeout(120); TP.back=Object.assign({want:ph.tip},await tipOn(first));
        await first.mouse.move(ph.x,ph.y-260,{steps:4}); await first.waitForTimeout(400); }
      await first.evaluate(()=>{ stopPlay(); setClock(240,{instant:true,force:true,camera:false}); select(null,null); });
      await first.focus("#evmarks .ev-mark[tabindex='0']"); await first.keyboard.press("ArrowRight"); TP.mixFocus=await tipOn(first);
      const mb=await centre(first,"#evmarks .ev-mark",4);
      if(mb){ await first.mouse.move(mb.x,mb.y,{steps:4}); await first.waitForTimeout(120); TP.mixHover=Object.assign({want:mb.tip},await tipOn(first));
        await first.mouse.move(mb.x,mb.y-260,{steps:4}); await first.waitForTimeout(400); TP.mixLeave=await tipOn(first);
        await first.keyboard.press("Enter"); await first.waitForTimeout(250); TP.mixEnter=await tipOn(first);
        await first.keyboard.press("Escape"); await first.waitForTimeout(250); }
      await first.evaluate(()=>{ select(null,null); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      /* a real tap, on a page with the phone cases' device */
      AT="tips (phone)"; const pp=await openPage(browser,[390,844],"390x844 tips","ios");
      try{ await settle(pp); await pp.tap("#fr-close",{timeout:180000}); await pp.waitForTimeout(400);
        await pp.evaluate(()=>{ setClock(570,{instant:true,force:true,camera:false}); }); await settle(pp);
        /* UI/UX step 1 (UA-17): a marker standing alone (no other marker's centre within 12 px), since a tap on a stacked or crowded set opens the
           chooser (app.js evPickOpen; the live block ux1 holds it); until step 1 the third marker, one of the two at 07:00 */
        const mk=await pp.evaluate(()=>{ const B=[].slice.call(document.querySelectorAll("#evmarks .ev-mark")).map(e=>{ const r=e.getBoundingClientRect(); return {e,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width}; }).filter(o=>o.w>0);
          const o=B.find(a=>!B.some(b=>b!==a&&Math.hypot(b.x-a.x,b.y-a.y)<12)); return o?{x:o.x,y:o.y,tip:o.e.dataset.tip}:null; });
        if(mk){ await pp.touchscreen.tap(mk.x,mk.y); await pp.waitForTimeout(1000); TP.tap1=await tipOn(pp); await pp.waitForTimeout(2000); TP.tap3=await tipOn(pp); }
      } finally { const cx=pp.context(); await pp.close(); await cx.close(); }
      LIVE.tips=TP; console.log("timeline tips by real input: "+JSON.stringify(TP)); }
    /* UI/UX roadmap step 1 (docs/UX_ART_AUDIT.md sections 5 and 6, PR 1): "Show the key" at every size by click, tap and keyboard (UA-05); the markers'
       drags by a real mouse, a lost capture, a cancelled touch, the touch scrub lane at 390 x 844 and 844 x 390 (UA-06); the coincident events by
       mouse, touch and keys (UA-17); the phase row and the caption at 1024, 1280 and 1440 px (UA-13); the panels' scrollbars (UA-12). Pages of its
       own (a mouse at 1600 x 900 resized through the sizes, a touch page, an iPhone's); judged in thresholds.js checkUx1 */
    AT="ux1";
    if(await has(first,"UX1","the map key and the timeline under real input (UI/UX roadmap step 1)")){
      const UX=require("./ux1.js");
      LIVE.ux1=await UX.runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" ux1"+(dev?" ("+dev+")":""),dev),settle,{selftestOnly:SELFTEST_ONLY,log:s=>console.log(s)}); }
    /* UI/UX roadmap step 2 (docs/UX_ART_AUDIT.md UA-01, UA-15; tools/visual/ux2.js; judged by thresholds.js checkUx2): the Landscape's label tiers
       and Watch's set while the clock plays, on pages of the block's own (a desktop's at 1440 x 900 and a phone's) */
    AT="ux2";
    if(await has(first,"MLT","the Landscape's label tiers (UI/UX roadmap step 2)")){
      const UX2=require("./ux2.js");
      LIVE.ux2=await UX2.runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" ux2"+(dev?" ("+dev+")":""),dev),settle,{selftestOnly:SELFTEST_ONLY,log:s=>console.log(s)}); }
    /* UI/UX roadmap step 3 (docs/UX_ART_AUDIT.md UA-02; tools/visual/ux3.js; judged by thresholds.js checkUx3): who moves the camera, by real input,
       on pages of the block's own (a desktop's at 1440 x 900, its reduced-motion pass, and a phone's for the coincident set's chooser) */
    AT="ux3";
    if(await has(first,"UX3","who moves the camera (UI/UX roadmap step 3)")){
      const UX3=require("./ux3.js");
      LIVE.ux3=await UX3.runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" ux3"+(dev?" ("+dev+")":""),dev),settle,{selftestOnly:SELFTEST_ONLY,log:s=>console.log(s)}); }
    /* UI/UX roadmap step 4 (docs/UX_ART_AUDIT.md UA-03, UA-04; tools/visual/ux4.js; judged by thresholds.js checkUx4): the first frame on fresh pages
       (1600 x 900, 1366 x 768, a phone's), its focus and ways out by real keys and clicks, and the key's grades on screen at every layout */
    AT="ux4";
    if(await has(first,"UX4","the first frame (UI/UX roadmap step 4)")){
      const UX4=require("./ux4.js");
      LIVE.ux4=await UX4.runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" ux4"+(dev?" ("+dev+")":""),dev),settle,{selftestOnly:SELFTEST_ONLY,log:s=>console.log(s)}); }
    /* the December 2026 audit's MA-18 (tools/visual/opencard.js, which judges it too): the opening's card over no formation its step names, in the rail from 1080 px */
    AT="opencard"; if(!LEGACY) LIVE.opencard=await require("./opencard.js").runBlock(vp=>openPage(browser,vp,vp.join("x")+" opencard"),{log:s=>console.log(s)});
    /* UI/UX roadmap step 5 (docs/UX_ART_AUDIT.md UA-08; tools/visual/ux5.js; judged by thresholds.js checkUx5): the paper plate entered by real clicks on
       fresh pages (1600 x 900, 1366 x 768, 1280 x 720; check:selftest 1366 x 768 and the window to 1280 x 720), a drag and the Overview's button, and a
       phone's paper map by taps */
    AT="ux5";
    if(await has(first,"UX5","the paper plate (UI/UX roadmap step 5)")){
      const UX5=require("./ux5.js");
      LIVE.ux5=await UX5.runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" ux5"+(dev?" ("+dev+")":""),dev),settle,{selftestOnly:SELFTEST_ONLY,log:s=>console.log(s)}); }
    /* the December 2026 audit's MA-23 (tools/visual/nowtab.js, which judges it too): the Now tab's title near the tab bar at every phase, 1280 x 720 */
    AT="nowtab"; if(!LEGACY) LIVE.nowtab=await require("./nowtab.js").runBlock(vp=>openPage(browser,vp,vp.join("x")+" nowtab"),{log:s=>console.log(s)});
    /* the December 2026 roadmap's PR 4 (MA-16, MA-32; tools/visual/paperframe.js, which judges it too): the paper map framed on the battle */
    AT="paperframe"; if(!LEGACY) LIVE.paperframe=await require("./paperframe.js").runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" paperframe"+(dev?" ("+dev+")":""),dev),{selftestOnly:SELFTEST_ONLY,log:s=>console.log(s)});
    /* the December 2026 roadmap's PR 5, part 1 (MA-19; tools/visual/smallwin.js, which judges it too): the small windows, by clicks, keys and taps */
    AT="smallwin"; if(!LEGACY) LIVE.smallwin=await require("./smallwin.js").runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" smallwin"+(dev?" ("+dev+")":""),dev),{log:s=>console.log(s)});
    /* the December 2026 audit's MA-05 and MA-17 (tools/visual/trail.js, which judges it too): from a formation to its source and back, 1280 x 720: every
       full dossier measured, the way back, the links, each plotted position's basis, and nothing of it under a reading that does not know the formation */
    AT="trail"; if(!LEGACY) LIVE.trail=await require("./trail.js").runBlock(vp=>openPage(browser,vp,vp.join("x")+" trail"),{log:s=>console.log(s)});
    /* the December 2026 roadmap's PR 5, parts 2 to 4 (MA-20, UA-14; tools/visual/phonemap.js, which judges it too): a phone's counters and events, by taps, keys and a pointer */
    AT="phonemap"; if(!LEGACY) LIVE.phonemap=await require("./phonemap.js").runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" phonemap"+(dev?" ("+dev+")":""),dev),{log:s=>console.log(s),selftestOnly:SELFTEST_ONLY});
    /* the December 2026 roadmap's PR 6 (MA-13; tools/visual/eyes.js, which judges it too): "Whose eyes?", what the enemy does and a headquarters does not know */
    AT="eyes"; if(!LEGACY) LIVE.eyes=await require("./eyes.js").runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" eyes"+(dev?" ("+dev+")":""),dev),{log:s=>console.log(s)});
    /* the phone's tall picture (docs/window-height-2027-01/README.md; tools/visual/winsize.js, which judges it too): the picture the window's size though the browser does not say so */
    AT="winsize"; if(!LEGACY) LIVE.winsize=await require("./winsize.js").runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" winsize"+(dev?" ("+dev+")":""),dev),{log:s=>console.log(s)});
    /* the December 2026 audit's MA-23 (tools/visual/tabtour.js, which judges it too): the Tab key twice round the page, by real presses */
    AT="tabtour"; if(!LEGACY) LIVE.tabtour=await require("./tabtour.js").runBlock(vp=>openPage(browser,vp,vp.join("x")+" tabtour"),{log:s=>console.log(s)});
    /* Stage 8, implementation PR 8C (decision 240 (a); docs/STAGE8_SPEC.md sections 3.5 and 15): the map layer in motion. On a page of its own at
       1600 x 900, the 16 motions of tools/stage8/label-motion.js driven through the app's own input and its own frame on a clock of its own
       (tools/visual/motion.js: 30 frames a second, the WebGL draw skipped, nothing set that the app does not set), each after a view reached
       without motion and followed by 30 frames at rest; then the four that real input can drive, by real input (the browser's own pointer
       and wheel events); two with Saint-Hilaire's division selected (a never-dropped item); three under a headquarters' reading; and a finger's
       pan with the page 390 px wide (the phone layout). Each motion's jumps, pops, level-of-detail switches, flickers, overlap frames,
       never-dropped items hidden, remnants out of rule, items drawn that the reading does not know, and the state it ends in. Judged in
       thresholds.js checkLive (MOTION) */
    AT="motion";
    if(await has(first,"MLS","the map layer in motion: the 16 motions and the four by real input")){
      /* the self-test's page (check:selftest, CI): two of the four by real input, the right-button drag and the wheel on the paper map (each
         real-input motion costs a round trip a frame); check:visual drives all four. The block itself is motion.js's (runBlock; since 8D also
         run by tools/stage8/motion-8d.js), with each run's formations' visibility (decision 257 (b)) */
      const MO=require("./motion.js"), mp=await openPage(browser,[1600,900],"1600x900 motion");
      try{ LIVE.motion=await MO.runBlock(mp,settle,{selftestOnly:SELFTEST_ONLY, log:s=>console.log(s)}); }
      finally { await mp.close(); } }
    /* Stage 8, implementation PR 8D (decision 249 (a); docs/STAGE8_SPEC.md section 16): culling in motion (tools/visual/cullmotion.js), on pages of
       its own (1280 x 720, the desktop's tier with its shadow pass, and a phone's 390 x 844): fourteen sequences of the app's own frames (a pan, an orbit, the wheel, Play under Follow, a
       glide, two formations taken out of the view by each edge, the eye level turned, 1x and 10.33x, the visual effects off, reduced motion, a
       low sun's long shadows, a lost and restored context) and a finger's pan on the phone, each frame's culling judged against its instances
       and every second frame compared pixel for pixel with the same state drawn without culling. Judged in thresholds.js checkLive (CULLMOTION);
       check:visual only (a few minutes of drawn frames under software WebGL) */
    AT="cull";
    if(!SELFTEST_ONLY&&await has(first,"CULL","culling in motion: the sequences compared with and without it")){
      const CM=require("./cullmotion.js");
      LIVE.cull=await CM.runBlock((vp,dev)=>openPage(browser,vp,vp.join("x")+" cull"+(dev?" ("+dev+")":""),dev),settle,{log:s=>console.log(s)}); }
    /* Stage 4D (docs/STAGE4_SPEC.md section D.4; decisions 74, 75): Play by a real key press runs at half speed, its button
       pressed; and the Watch view of the low Pratzen case held in a dwell at the phase-3 event start 09:00 keeps every threshold
       of its view (the darkness limit, map text at AA as rendered, drops within its limit), its event lit and named */
    AT="pacing";
    if(await has(first,"DWELL","Play by a real key press and the Watch view in a dwell")){
      const pr=[];
      await first.evaluate(()=>{ setPresentation("study"); stopPlay(); setClock(730,{instant:true,force:true,camera:false}); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      await first.keyboard.press(" "); await first.waitForFunction(()=>clock>730,null,{timeout:20000}).catch(()=>{});   /* a frame or two (software WebGL) */
      const pl=await first.evaluate(()=>({playing:playing,speed:speed,clock:clock,pressed:[].filter.call(document.querySelectorAll(".spd-btn"),b=>b.getAttribute("aria-pressed")==="true").map(b=>b.dataset.s)}));
      await first.keyboard.press(" "); const pl2=await first.evaluate(()=>playing);
      pr.push("Space: playing "+pl.playing+" at "+pl.speed+"x (pressed "+pl.pressed.join(",")+"), clock 12:10 -> "+pl.clock.toFixed(2)+"; Space again: playing "+pl2);
      LIVE.play={playing:pl.playing,speed:pl.speed,pressed:pl.pressed.join(","),clock:pl.clock,after:pl2};
      if(!SELFTEST_ONLY){
        const c=require("./cases.js").find(x=>x.name==="pratzen-low");
        await first.evaluate(s=>window.__aus.apply(s),Object.assign({},c,{t:538})); await settle(first);
        const dw=await first.evaluate(()=>{ DWELL.HOLD=1e9; playing=true; dwellReset(); DWELL.expect=clock; var n=0; while(!(DWELL.st&&DWELL.st.stage==="hold")&&n++<400) tickClock(50);
          return {E:DWELL.st&&DWELL.st.E,clock:clock,ev:(dwellEvents()||[]).map(e=>e.id)}; });
        await settle(first);
        const buf=await first.screenshot({timeout:180000}), b64=buf.toString("base64");
        const px=await first.evaluate(b=>window.__aus.pixels(b),b64), tc=await mapTextContrast(first,buf);
        const st2=await first.evaluate(()=>{ mlLayout(); var cap=document.querySelector("#tb-cap .ev.dwell"), lit=document.querySelectorAll("#evmarks .ev-mark.dw").length;
          var r={dropped:ML.stats.dropped,cap:cap?cap.textContent:null,lit:lit}; DWELL.HOLD=1.5; stopPlay(); return r; });
        LIVE.dwell={E:dw.E!==undefined?dw.E:null,clock:dw.clock,ev:dw.ev,solid:px.solidBlack,blocks:px.solidBlocks,belowAA:tc.belowAA,minContrast:tc.min,dropped:st2.dropped,cap:st2.cap,lit:st2.lit};
        pr.push("Watch held in the dwell at "+(dw.E!==null&&dw.E!==undefined?Math.floor(dw.E/60)+":"+String(dw.E%60).padStart(2,"0"):"-")+" ("+dw.ev.join(", ")+"): solid "+(100*px.solidBlack).toFixed(3)+"%, below AA "+tc.belowAA.length+", drops "+st2.dropped+" (limit "+T.DROP_LIMIT["pratzen-low"]+"), caption \""+st2.cap+"\", "+st2.lit+" marker lit"); }
      report.pacing=pr; console.log("pacing: "+pr.join("; ")); }
    /* Stage 3E (docs/STAGE3_SPEC.md section H): by real key presses, Space and Enter on a focused button press it and do not
       toggle play; a key with Ctrl does nothing; "?" opens the overlay, Tab stays in it, Esc closes it and focus returns */
    AT="keys 3E";
    if(await has(first,"KEYS","Space, Enter, the arrows, Ctrl+C and the \"?\" overlay by real key presses")){
      const kr=[], K={};
      await first.evaluate(()=>{ setPresentation("study"); stopPlay(); setSpeed(1); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      await first.focus('.spd-btn[data-s="2"]'); await first.keyboard.press(" ");
      let st3=await first.evaluate(()=>({speed:speed,playing:playing})); kr.push("Space on 2x: speed "+st3.speed+", playing "+st3.playing); K.space2=st3;
      await first.focus('.spd-btn[data-s="4"]'); await first.keyboard.press("Enter");
      st3=await first.evaluate(()=>({speed:speed,playing:playing})); kr.push("Enter on 4x: speed "+st3.speed+", playing "+st3.playing); K.enter4=st3;
      await first.evaluate(()=>{ setSpeed(1); setClock(600,{instant:true,force:true,camera:false}); });
      await first.focus("#play"); await first.keyboard.press("ArrowRight"); await first.keyboard.press("Shift+ArrowLeft");
      st3=await first.evaluate(()=>({clock:clock,playing:playing})); kr.push("arrows on the focused Play button: clock "+st3.clock); K.arrows=st3;
      await first.evaluate(()=>{ document.activeElement.blur(); });
      const c0=await first.evaluate(()=>layerOn.contours); await first.keyboard.press("Control+c"); const c1=await first.evaluate(()=>layerOn.contours);
      kr.push("Ctrl+C: contours "+c0+" -> "+c1); K.ctrlC={c0:c0,c1:c1};
      await first.focus("#tourbtn"); await first.keyboard.press("?");
      const h1=await first.evaluate(()=>({open:!document.getElementById("help").hidden,focus:document.activeElement&&document.activeElement.id}));
      await first.keyboard.press("Tab"); const h2=await first.evaluate(()=>document.activeElement&&document.activeElement.id);
      await first.keyboard.press("Tab"); const h3=await first.evaluate(()=>document.activeElement&&document.activeElement.id);
      await first.keyboard.press("Tab"); const h3b=await first.evaluate(()=>document.activeElement&&document.activeElement.id);   /* roadmap step 3: the switch is a stop */
      await first.keyboard.press("Escape"); const h4=await first.evaluate(()=>({open:!document.getElementById("help").hidden,focus:document.activeElement&&document.activeElement.id}));
      kr.push("? on the tour button: open "+h1.open+", focus "+h1.focus+"; Tab "+h2+", Tab "+h3+", Tab "+h3b+"; Esc: open "+h4.open+", focus "+h4.focus);
      K.help={h1:h1,h2:h2,h3:h3,h3b:h3b,h4:h4};
      await first.evaluate(()=>document.activeElement&&document.activeElement.blur());
      LIVE.keys3E=K; report.keys3E=kr; console.log("keys by real key presses: "+kr.join("; ")); }
    /* roadmap step 3 (decision 134 (a); docs/FINAL_AUDIT.md A-1, WCAG 2.1.4): the single-key shortcuts switch by real key presses: the "?"
       button, Tab to the switch, Space (off), Esc; then 2, M, ? and . from the page change nothing; Space still plays; the switch on again */
    AT="shortcuts";
    if(await has(first,"SHORTCUTS","the single-key shortcuts switch by real key presses")){
      const S={};
      await first.evaluate(()=>{ setPresentation("study"); stopPlay(); setClock(600,{instant:true,force:true,camera:false}); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      await first.focus("#helpbtn"); await first.keyboard.press("Enter");
      await first.keyboard.press("Tab"); S.onSwitch=await first.evaluate(()=>document.activeElement&&document.activeElement.id);
      await first.keyboard.press(" "); S.off=await first.evaluate(()=>({on:SHORTCUTS.on,pressed:document.getElementById("help-keys").getAttribute("aria-pressed")}));
      await first.keyboard.press("Escape"); S.closed=await first.evaluate(()=>({open:helpOpen(),focus:document.activeElement&&document.activeElement.id}));
      await first.evaluate(()=>document.activeElement&&document.activeElement.blur());
      const before=await first.evaluate(()=>[presentation,mode,layerOn.contours,clock,helpOpen(),playing].join("|"));
      for(const k of ["2","m","Shift+?",".","c","1"]) await first.keyboard.press(k);
      S.same=before===await first.evaluate(()=>[presentation,mode,layerOn.contours,clock,helpOpen(),playing].join("|"));
      await first.keyboard.press(" "); S.space=await first.evaluate(()=>playing); await first.evaluate(()=>stopPlay());
      await first.evaluate(()=>{ setShortcuts(true); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      LIVE.shortcuts=S;
      /* roadmap step 3 (docs/FINAL_AUDIT.md SW-2, SW-3): the window narrowed below 1080 px in Study: the rail hidden (and inert), never over the
         dispatch card; 2 then Esc by real key presses: the rail shown beside the card, not over it; at 700 px the card gives way to the rail;
         the page then given back its size */
      AT="narrow";
      const vp0=first.viewportSize(), NR=[];
      const look=()=>first.evaluate(()=>{ const r=document.querySelector(".rail"), d=document.querySelector(".dispatch"), a=r.getBoundingClientRect(), b=d.getBoundingClientRect();
        const rs=getComputedStyle(r).visibility!=="hidden"&&a.right>0, ds=getComputedStyle(d).display!=="none"&&b.width>0;
        /* docked, the dispatch is the rail's Now tab, inside it: not "over" */
        return {w:innerWidth,docked:docked,railShown:rs,railInert:!!r.inert,dispatchShown:ds,over:rs&&ds&&!r.contains(d)&&Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)}; });
      const size=async(w,h)=>{ await first.setViewportSize({width:w,height:h}); await first.evaluate(()=>window.dispatchEvent(new Event("resize"))); await first.waitForTimeout(700); };
      await first.evaluate(()=>{ closeFirst(null); setPresentation("study"); select(null,null); showEverything(); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      await size(1280,800); NR.push(Object.assign({at:"1280 Study"},await look()));
      await size(1000,800); NR.push(Object.assign({at:"narrowed to 1000"},await look()));
      await size(1280,800); NR.push(Object.assign({at:"widened back to 1280"},await look()));   /* the C7-C14 review's item 3: the docked rail shown and not inert */
      await size(1000,800);
      await first.keyboard.press("2"); await first.keyboard.press("Escape"); await first.waitForTimeout(700); NR.push(Object.assign({at:"2, Esc"},await look()));
      /* decision 164: the Panels button by real clicks at 1000 px: shown (not docked), it opens the rail (focus on its selected tab) and closes
         it again; with focus in the rail, closing hands it back to the button; at 1280 px it is not shown */
      if(await first.evaluate(()=>!!document.getElementById("panelsbtn"))){
        const pst=()=>first.evaluate(()=>{ const b=document.getElementById("panelsbtn"), r=document.querySelector(".rail");
          return {shown:getComputedStyle(b).display!=="none"&&b.getBoundingClientRect().width>0, exp:b.getAttribute("aria-expanded"), rail:!document.body.classList.contains("rail-hidden"), inert:!!r.inert,
            focus:document.activeElement&&(document.activeElement.id||document.activeElement.className), onTab:!!(document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains("tab-btn"))}; });
        await first.evaluate(()=>{ select(null,null); document.body.classList.add("rail-hidden"); syncInert(); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });   /* the rail hidden, as at load below 1080 px */
        const PB={}; PB.closed=await pst();
        await first.click("#panelsbtn"); await first.waitForTimeout(500); PB.opened=await pst();
        await first.click("#panelsbtn"); await first.waitForTimeout(500); PB.reclosed=await pst();
        await first.click("#panelsbtn"); await first.waitForTimeout(500);
        await first.evaluate(()=>{ const t=document.querySelector('.tab-btn[aria-selected="true"]'); if(t) t.focus(); setPanels(false); }); PB.back=await pst();
        await size(1280,800); PB.docked=await pst(); await size(1000,800);
        await first.click("#panelsbtn"); await first.waitForTimeout(500);   /* the rail shown again, as after 2 and Esc, for the steps after (the review of d114fe1) */
        NR.push({at:"panels",pb:PB}); }
      /* decision 165: a dossier opened at 1000 px stops above the timeline (its bottom at or above the timebar's top) */
      await first.evaluate(()=>{ select("f","sthilaire"); });
      NR.push(Object.assign({at:"dossier at 1000"},await first.evaluate(()=>{ const d=document.getElementById("drawer").getBoundingClientRect(), t=document.querySelector(".timebar").getBoundingClientRect();
        return {docked:docked,open:drawerShown(),bottom:+d.bottom.toFixed(1),tbTop:+t.top.toFixed(1)}; })));
      /* the final audits' Stage 5, WP-08 (CL-MAP-13): the rail hidden, as at load below 1080 px, the dossier open: the dispatch card gives way to it */
      NR.push(Object.assign({at:"dossier at 1000, rail hidden"},await first.evaluate(()=>{ setPanels(false); select("f","sthilaire");
        const d=document.querySelector(".dispatch"), b=d.getBoundingClientRect(), dr=document.getElementById("drawer").getBoundingClientRect();
        const card=getComputedStyle(d).display!=="none"&&b.width>0;
        /* and north (CL-MAP-04): the roses shown, the key's hidden with the key below 1080 px, the timeline's in its stead */
        const roses=["rose-needle","tb-rose-needle"].filter(id=>{ const g=document.getElementById(id), v=g&&g.closest("svg"); if(!v) return false; const r=v.getBoundingClientRect(); for(let n=v;n&&n.nodeType===1;n=n.parentElement){ const c=getComputedStyle(n); if(c.display==="none"||c.visibility==="hidden") return false; } return r.width>0&&r.height>0; });
        const out={docked:docked, open:drawerShown(), rail:!document.body.classList.contains("rail-hidden"), card:card, gap:card?+(dr.left-b.right).toFixed(1):null, roses:roses};
        select(null,null); setPanels(true); return out; })));
      await first.evaluate(()=>{ select(null,null); });
      /* the final audits' Stage 6, WP-09 (CL-UX-18): at 800 x 450 in Study with the Panels open, the tools (their vantage row wrapped to a third
         line) and the dispatch card do not overlap */
      await size(800,450);
      NR.push(Object.assign({at:"800x450 panels"},await first.evaluate(()=>{ setPanels(true); select(null,null);
        const t=document.getElementById("tools"), d=document.querySelector(".dispatch"), a=t.getBoundingClientRect(), b=d.getBoundingClientRect();
        const ts=getComputedStyle(t).display!=="none"&&a.width>0, ds=getComputedStyle(d).display!=="none"&&b.width>0;
        return {docked:docked, rail:!document.body.classList.contains("rail-hidden"), tools:ts, card:ds, toolsBottom:+a.bottom.toFixed(1), cardTop:+b.top.toFixed(1),
          over:ts&&ds&&Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)}; })));
      /* the December 2026 roadmap's PR 5 (the owner's word of 25 December 2026): in this window the tools stand behind the Menu. Its button, by a real click with the Panels open: shown and clear of the
         card before; then the tools shown, whole on the window, clear of the card, the rail and the timeline, and every one of them pressable; then closed again */
      if(await first.evaluate(()=>typeof SMALL!=="undefined"&&SMALL===true)){
        const box=()=>first.evaluate(()=>{ const g=e=>{ if(!e) return null; const c=getComputedStyle(e), r=e.getBoundingClientRect(); return c.display!=="none"&&c.visibility!=="hidden"&&r.width>0&&r.height>0?[r.left,r.top,r.right,r.bottom].map(v=>+v.toFixed(1)):null; };
          const T=document.getElementById("tools"), B=[].slice.call(T.querySelectorAll("button")).filter(b=>g(b));
          return {menu:g(document.getElementById("menubtn")), tools:g(T), card:g(document.querySelector(".dispatch")), rail:document.body.classList.contains("rail-hidden")?null:g(document.querySelector(".rail")), bar:g(document.querySelector(".timebar")), w:innerWidth, h:innerHeight,
            n:B.length, under:B.filter(b=>{ const r=b.getBoundingClientRect(), t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2); return !(t&&(t===b||b.contains(t))); }).map(b=>b.textContent.trim().slice(0,20))}; });
        await first.waitForTimeout(500);   /* the rail slid in */
        const M={shut:await box()}; await first.click("#menubtn",{timeout:120000}); await first.waitForTimeout(400); M.open=await box(); await first.click("#menubtn",{timeout:120000}); await first.waitForTimeout(400); M.end=await box(); NR[NR.length-1].menu=M; }
      await size(700,800);
      /* decision 174 (the owner's answer): at 700 px in Study at 05:00 (the plateau reading due), with the rail hidden, the dispatch card shows the
         reading whole inside it; the caption shows none cut */
      const capAt=await first.evaluate(()=>{ setPanels(false); setClock(300,{instant:true,force:true,camera:false}); _sitKey=""; paintSituation();
        const c=document.getElementById("tb-cap"), k=document.querySelector(".dispatch"), d=k&&k.querySelector(".tb-sit .der:not(.cut)"); if(!d) return {der:null};
        const kr=k.getBoundingClientRect(), r=d.getBoundingClientRect(), cs=getComputedStyle(d);
        const out={der:getComputedStyle(k).display!=="none"&&cs.display!=="none"&&r.width>0&&r.left>=kr.left-0.5&&r.right<=kr.right+0.5&&d.scrollWidth<=d.clientWidth+1, pres:presentation, hd:!!hideDispatch};
        /* the review of 4513ffb: at a minute where both readings are due, every reading is whole inside the box or given way whole */
        setPresentation("watch");   /* the caption shows its readings in Watch (the review of c76f7cc: in Study they are the card's) */
        out.both=null; for(let t=T_MIN;t<=T_MAX&&out.both===null;t+=5){ setClock(t,{instant:true,force:true,camera:false});
          if(!(curPhase<=PLATEAU_LAST&&plateauStrength("al")>0&&centreSeparation())) continue; _sitKey=""; paintSituation(); const c2=c.getBoundingClientRect();
          out.both={at:fmtClock(t),ok:[...c.querySelectorAll(".der")].every(x=>{ const s=getComputedStyle(x), q=x.getBoundingClientRect(); return s.display==="none"||(q.left>=c2.left-0.5&&q.right<=c2.right+0.5&&x.scrollWidth<=x.clientWidth+1); })}; }
        setPresentation("study"); setPanels(true); return out; });
      NR.push(Object.assign({at:"700",cap:capAt},await look()));
      /* the final audits' Stage 5, WP-08 (CL-MAP-06): the caption at T.CAPTION's sizes, in Study and Watch at its clocks, by real resizes: every
         part shown (the act, the phase, the event, each reading), its separators, which are given way, and whether the caption shows the readings
         there (Watch; Study without the Now tab); judged by thresholds.js checkLive (CAPTION) */
      const CAPS=[];
      for(const [cw,ch] of T.CAPTION.SIZES){ await size(cw,ch); CAPS.push(...await first.evaluate(clocks=>window.__aus.captionParts(clocks),T.CAPTION.CLOCKS)); }
      NR.push({at:"caption",caps:CAPS});
      await size(vp0.width,vp0.height); await first.evaluate(()=>{ setPresentation("study"); select(null,null); });
      LIVE.narrow=NR;
      /* roadmap step 6 item 3 Part B (docs/STEP6_SPEC.md section 4.5; decisions 223-225): the phone layout on this page, narrowed to 390 x 844
         (density 1, the mouse: the layout is the width's; the phone cases above have the device), by real clicks and keys: the Menu (its
         disclosure, focus into it, Esc closing it with focus back on its button, a tool's press closing it); the dispatch sheet's grip and its
         phase list (a phase by a click); the speed button through the four speeds; a dossier sheet above the timeline with the card given
         way; the rail sheet above the timeline, closed by its own button; each sheet within its height; then the page given back its size */
      if(await first.evaluate(()=>typeof setMenu==="function")){
        AT="phone"; const PH={};
        await size(390,844); await first.evaluate(()=>{ closeFirst(null); setPresentation("study"); select(null,null); setPanels(false); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
        const st=()=>first.evaluate(()=>{ const q=s=>document.querySelector(s), r=s=>{ const e=q(s); if(!e) return null; const b=e.getBoundingClientRect(), cs=getComputedStyle(e);
            return {shown:cs.display!=="none"&&cs.visibility!=="hidden"&&b.width>0&&b.height>0,top:+b.top.toFixed(1),bottom:+b.bottom.toFixed(1),h:+b.height.toFixed(1)}; }, a=document.activeElement;
          return {phone:PHONE,menu:menuOpen(),exp:q("#menubtn").getAttribute("aria-expanded"),menuBtn:r("#menubtn"),tools:r("#tools"),vmInTools:!!q("#tools-vm #viewmode"),
            focus:a&&a!==document.body?(a.id||a.className):"body",focusInTools:!!(a&&q("#tools").contains(a)),layers:!q("#layerpop").hidden,sheet:dsheetOpen(),grip:q("#dgrip").getAttribute("aria-expanded"),
            dispatch:r(".dispatch"),phlist:r("#phlist"),drawer:r(".drawer"),rail:r(".rail"),railInert:!!q(".rail").inert,card:r("#firstrun"),tb:r(".timebar"),vh:innerHeight,
            phase:curPhase,cur:(q('#phlist .ph-item[aria-current="true"]')||{}).textContent||null,speed:speed,speedName:q("#speedbtn").getAttribute("aria-label")}; });
        PH.start=await st();
        await first.click("#menubtn"); PH.menuOpen=await st();
        await first.keyboard.press("Escape"); PH.menuEsc=await st();
        await first.click("#menubtn"); await first.click("#layersbtn"); await first.waitForTimeout(300); PH.menuTool=await st();
        await first.keyboard.press("Escape"); await first.waitForTimeout(300);
        await first.click("#dgrip"); await first.waitForTimeout(300); PH.sheet=await st();
        await first.evaluate(()=>{ const d=document.querySelector(".dispatch"), b=document.querySelectorAll("#phlist .ph-item")[3]; if(d&&b) d.scrollTop=b.offsetTop-40; });
        await first.locator("#phlist .ph-item").nth(3).click(); await settle(first); PH.phase=await st();
        /* a phase pressed folds the sheet (its view is then seen); the grip opens it again and closes it */
        await first.click("#dgrip"); await first.waitForTimeout(300); PH.sheetAgain=await st();
        await first.click("#dgrip"); await first.waitForTimeout(300); PH.sheetClosed=await st();
        await first.evaluate(()=>setSpeed(0.5)); PH.speeds=[]; for(let i=0;i<4;i++){ await first.click("#speedbtn"); PH.speeds.push(await first.evaluate(()=>({speed:speed,name:document.getElementById("speedbtn").getAttribute("aria-label")}))); }
        await first.evaluate(()=>{ select("f","sthilaire"); }); await first.waitForTimeout(400); PH.dossier=await st();
        await first.evaluate(()=>{ select(null,null); }); await first.waitForTimeout(400);
        await first.click("#menubtn"); await first.click("#panelsbtn"); await first.waitForTimeout(400); PH.rail=await st();
        await first.evaluate(()=>{ select("f","sthilaire"); }); await first.waitForTimeout(400); PH.railDossier=await st();
        await first.evaluate(()=>{ select(null,null); }); await first.waitForTimeout(400);
        await first.click("#railclose"); await first.waitForTimeout(400); PH.railClosed=await st();
        await first.evaluate(()=>{ const fr=document.getElementById("firstrun"); fr.hidden=false; openFirstRun(); }); await first.waitForTimeout(300); PH.card=await st();
        await first.evaluate(()=>{ closeFirst(null); });
        await size(vp0.width,vp0.height); PH.back=await st();
        await first.evaluate(()=>{ setSpeed(0.5); setPresentation("study"); select(null,null); });
        LIVE.phone=PH; console.log("phone layout on this page: "+JSON.stringify({menu:PH.menuOpen.menu,esc:PH.menuEsc.focus,sheet:PH.sheet.sheet,phase:PH.phase.phase,dossier:PH.dossier.drawer,rail:PH.rail.rail}));
      }
      /* Stage 8, implementation PR 8H (docs/STAGE8_SPEC.md sections 9.6 and 20.5): the phase's message clear of the presentation switch and of
         every shown control at every size the harness measures (cases.js: 1600 x 900, 1366 x 768, 1280 x 720 and 1024 x 768, and the phones'
         390 x 844, 360 x 800, 430 x 932, 402 x 714 and 844 x 390; the layout is the width's and the height's, so this page is narrowed to each), in
         Study and in Watch: 08:45's message brought by a real PageDown on the time rail from 08:40, its box against the switch's (where it is shown)
         and every shown control's but the map layer's own (a button, a link, an input, a tab, a slider), measured, then hidden again */
      if(await first.evaluate(()=>typeof flash==="function"&&!!document.getElementById("timerail"))){
        AT="toast"; const TS=[];
        for(const sz of [[1600,900],[1366,768],[1280,720],[1024,768],[390,844],[360,800],[430,932],[402,714],[844,390]]) for(const pres of ["study","watch"]){
          await size(sz[0],sz[1]);
          await first.evaluate(p=>{ closeFirst(null); if(playing) stopPlay(); select(null,null); if(typeof setMenu==="function") setMenu(false); setPresentation(p);
            /* the message held for the read (as tools/stage8/toast-8h.js holds it): on a slow runner the frame the clock's change draws can take longer
               than the message's 3.4 s, and its hiding timer then fired before the read (CI, 30 October 2026: "844x390 watch NOT SHOWN"); its place
               is what this block judges, and the app's own flash() still places and shows it */
            if(!window.__flash0){ const f0=flash; window.__flash0=f0; flash=function(m){ f0(m); clearTimeout(flash._t); }; }
            setClock(520,{instant:true,force:true,camera:false}); clearTimeout(flash._t); document.getElementById("toast").classList.remove("on"); document.getElementById("timerail").focus(); },pres);
          await first.keyboard.press("PageDown"); await first.waitForTimeout(150);
          TS.push(Object.assign({at:sz.join("x")+" "+pres},await first.evaluate(()=>{
            const t=document.getElementById("toast"), v=document.getElementById("viewmode"), a=t.getBoundingClientRect();
            const shown=e=>{ if(!e) return false; const q=e.getBoundingClientRect(); if(!(q.width>0&&q.height>0)) return false; for(let n=e;n&&n.nodeType===1;n=n.parentElement){ const s=getComputedStyle(n); if(s.display==="none"||s.visibility==="hidden"||+s.opacity===0) return false; } return true; };
            const ov=(p,q)=>Math.round(Math.max(0,Math.min(p.right,q.right)-Math.max(p.left,q.left))*Math.max(0,Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top)));
            const vs=shown(v), others=[];
            document.querySelectorAll("button,a[href],input,select,[role=button],[role=tab],[role=slider]").forEach(e=>{ if(t.contains(e)||(v&&v.contains(e))||e.closest("#maplayer")||!shown(e)) return;
              const o=ov(a,e.getBoundingClientRect()); if(o>0) others.push({el:e.id?"#"+e.id:e.tagName.toLowerCase(), px:o}); });
            const out={on:t.classList.contains("on"), text:t.textContent, want:PHASES[3].flash, clock:Math.round(clock), box:[Math.round(a.left),Math.round(a.top),Math.round(a.width),Math.round(a.height)],
              switchShown:vs, overlapSwitch:vs?ov(a,v.getBoundingClientRect()):0, others:others};
            clearTimeout(flash._t); t.classList.remove("on"); return out; })));
        }
        await size(vp0.width,vp0.height); await first.evaluate(()=>{ if(window.__flash0){ flash=window.__flash0; delete window.__flash0; } setPresentation("study"); select(null,null); });
        LIVE.toast=TS; console.log("the phase's message: "+TS.map(c=>c.at+" "+(c.on?"shown":"NOT SHOWN")+" at "+c.box.join(",")+(c.overlapSwitch||c.others.length?" OVER "+c.overlapSwitch+" px of the switch, "+JSON.stringify(c.others):"")).join("; "));
      }
      /* Stage 8, the follow-up 8I (the audit of 8H's build): the phase's message shown first, then the layout changed under it, each change in both
         directions, by real clicks, real keys and real resizes: Watch to Study and back at 1600 x 900 (the audit's first two steps), 1600 x 900 to
         1024 x 768 and back in Study (its third), the Panels opened and closed at 1024 x 768, the paper map entered and left through the Layers panel
         at 1366 x 768, a phone turned (390 x 844 to 844 x 390 and back) and its Menu opened and closed. Each read: the message shown, its words
         08:45's, 0 px over the presentation switch and over every shown control, and placed again since the change (TOAST.placed). The message is held
         for these reads as the block above holds it; its own lifetime, unheld, is read after them */
      if(await first.evaluate(()=>typeof flash==="function"&&typeof toastRelayout==="function"&&!!document.getElementById("timerail"))){
        AT="toast layout";
        const READ=()=>{ const t=document.getElementById("toast"), v=document.getElementById("viewmode"), a=t.getBoundingClientRect();
          const shown=e=>{ if(!e) return false; const q=e.getBoundingClientRect(); if(!(q.width>0&&q.height>0)) return false; for(let n=e;n&&n.nodeType===1;n=n.parentElement){ const s=getComputedStyle(n); if(s.display==="none"||s.visibility==="hidden"||+s.opacity===0) return false; } return true; };
          const ov=(p,q)=>Math.round(Math.max(0,Math.min(p.right,q.right)-Math.max(p.left,q.left))*Math.max(0,Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top)));
          const vs=shown(v), others=[];
          document.querySelectorAll("button,a[href],input,select,[role=button],[role=tab],[role=slider]").forEach(e=>{ if(t.contains(e)||(v&&v.contains(e))||e.closest("#maplayer")||!shown(e)) return;
            const o=ov(a,e.getBoundingClientRect()); if(o>0) others.push({el:e.id?"#"+e.id:(e.className?e.tagName.toLowerCase()+"."+String(e.className).split(" ")[0]:e.tagName.toLowerCase()), px:o}); });
          return {on:t.classList.contains("on"), text:t.textContent, want:PHASES[3].flash, clock:Math.round(clock), vw:innerWidth, vh:innerHeight, presentation:presentation, mode:mode,
            box:[Math.round(a.left),Math.round(a.top),Math.round(a.width),Math.round(a.height)], switchShown:vs, overlapSwitch:vs?ov(a,v.getBoundingClientRect()):0, others:others, placed:TOAST.placed}; };
        const begin=async(w,h,pres,staff)=>{ await size(w,h);
          await first.evaluate(a=>{ closeFirst(null); if(playing) stopPlay(); select(null,null); if(typeof setMenu==="function") setMenu(false); if(typeof setLayerPop==="function") setLayerPop(false);
            if(typeof setPanels==="function"&&innerWidth<1080) setPanels(false); setMode(a.staff?"staff":"terrain"); setPresentation(a.pres);
            if(!window.__flash0){ const f0=flash; window.__flash0=f0; flash=function(m){ f0(m); clearTimeout(flash._t); }; }
            setClock(520,{instant:true,force:true,camera:false}); clearTimeout(flash._t); document.getElementById("toast").classList.remove("on"); document.getElementById("timerail").focus(); },{pres:pres,staff:!!staff});
          await first.waitForTimeout(300); await first.keyboard.press("PageDown"); await first.waitForTimeout(150); return first.evaluate(READ); };
        const after=async ms=>{ await first.waitForTimeout(ms||800); return first.evaluate(READ); };
        const TL=[];
        const run=async(name,w,h,pres,staff,steps)=>{ const c={name:name, reads:[]}; c.reads.push(Object.assign({step:"shown"},await begin(w,h,pres,staff)));
          for(const [label,act] of steps){ await act(); c.reads.push(Object.assign({step:label},await after())); } TL.push(c); };
        const click=sel=>async()=>{ await first.click(sel); };
        await run("watch-study 1600x900",1600,900,"watch",false,[["to Study",click('.vm-btn[data-vm="study"]')],["to Watch",click('.vm-btn[data-vm="watch"]')]]);
        await run("study-watch 1600x900",1600,900,"study",false,[["to Watch",click('.vm-btn[data-vm="watch"]')],["to Study",click('.vm-btn[data-vm="study"]')]]);
        await run("resize 1600x900-1024x768 study",1600,900,"study",false,[["to 1024x768",()=>size(1024,768)],["to 1600x900",()=>size(1600,900)]]);
        await run("resize 1024x768-1600x900 study",1024,768,"study",false,[["to 1600x900",()=>size(1600,900)],["to 1024x768",()=>size(1024,768)]]);
        await run("panels 1024x768 study",1024,768,"study",false,[["Panels open",click("#panelsbtn")],["Panels closed",click("#panelsbtn")]]);
        /* the Layers panel slides in: a software frame can take seconds, so the clicks wait up to 120 s for it to stand still (Playwright's 30 s timed out
           on a loaded machine here); the reads and their judgement are unchanged */
        await run("paper map 1366x768 study",1366,768,"study",false,[["to the paper map",async()=>{ await first.click("#layersbtn",{timeout:120000}); await first.click('.mode-btn[data-m="staff"]',{timeout:120000}); await first.keyboard.press("Escape"); }],
          ["to the landscape",async()=>{ await first.click("#layersbtn",{timeout:120000}); await first.click('.mode-btn[data-m="terrain"]',{timeout:120000}); await first.keyboard.press("Escape"); }]]);
        await run("phone turned 390x844",390,844,"study",false,[["to 844x390",()=>size(844,390)],["to 390x844",()=>size(390,844)]]);
        await run("phone menu 390x844",390,844,"study",false,[["Menu open",click("#menubtn")],["Menu closed",async()=>{ await first.keyboard.press("Escape"); }]]);
        await first.evaluate(()=>{ if(window.__flash0){ flash=window.__flash0; delete window.__flash0; } clearTimeout(flash._t); document.getElementById("toast").classList.remove("on"); });
        /* the lifetime, unheld (nothing held): setTimeout observed as it passes, each call made as asked, the one of flash()'s 3.4 s noted with its
           time; 08:45's message by a real PageDown at 1600 x 900 in Watch and, as soon as it shows, two changes of the layout under it, each while it
           shows (Study, then the window to 1366 x 768): flash()'s timer set once and neither set again nor cleared while it shows, the message hidden no
           earlier than 3.4 s after the timer was set, and each change made while it showed placing it again (the held reads above judge the places) */
        await size(1600,900);
        await first.evaluate(()=>{ closeFirst(null); if(playing) stopPlay(); select(null,null); setMode("terrain"); setPresentation("watch");
          setClock(520,{instant:true,force:true,camera:false}); clearTimeout(flash._t); const t=document.getElementById("toast"); t.classList.remove("on");
          const Lf=window.__toastLife={sched:[], cleared:0, off:null, timerAtOff:null}, st0=window.setTimeout, ct0=window.clearTimeout; window.__st0=st0; window.__ct0=ct0;
          window.setTimeout=function(f,d){ const id=st0.apply(window,arguments); if(d===3400) Lf.sched.push({id:id, t:performance.now()}); return id; };
          window.clearTimeout=function(id){ if(Lf.sched.some(q=>q.id===id)&&Lf.off===null&&t.classList.contains("on")) Lf.cleared++; return ct0.apply(window,arguments); };
          if(window.__toastMO) window.__toastMO.disconnect();
          window.__toastMO=new MutationObserver(()=>{ if(!t.classList.contains("on")&&Lf.sched.length&&Lf.off===null){ Lf.off=performance.now(); Lf.timerAtOff=flash._t; } });
          window.__toastMO.observe(t,{attributes:true,attributeFilter:["class"]}); document.getElementById("timerail").focus(); });
        await first.waitForTimeout(300);
        await first.keyboard.press("PageDown");
        const life={reads:[]};
        const lchange=async(label,act)=>{ const b0=await first.evaluate(()=>({on:document.getElementById("toast").classList.contains("on"), placed:TOAST.placed}));
          await act(); await first.waitForTimeout(250); life.reads.push(Object.assign({step:label, onAtChange:b0.on, placedBefore:b0.placed},await first.evaluate(READ))); };
        { const tw=Date.now(); while(Date.now()-tw<60000&&await first.evaluate(()=>!document.getElementById("toast").classList.contains("on"))) await first.waitForTimeout(50); }
        await lchange("to Study",()=>first.evaluate(()=>setPresentation("study")));
        await lchange("to 1366x768",async()=>{ await first.setViewportSize({width:1366,height:768}); await first.evaluate(()=>window.dispatchEvent(new Event("resize"))); });
        { const tw=Date.now(); while(Date.now()-tw<60000&&await first.evaluate(()=>window.__toastLife.off===null)) await first.waitForTimeout(100); }   /* patience only: the judgement is the timer's own time */
        Object.assign(life,await first.evaluate(()=>{ const Lf=window.__toastLife; window.__toastMO.disconnect(); delete window.__toastMO; window.setTimeout=window.__st0; window.clearTimeout=window.__ct0;
          const s0=Lf.sched[0]||null;
          return {set:Lf.sched.length, cleared:Lf.cleared, off:Lf.off!==null, lifeMs:(s0&&Lf.off!==null)?Math.round(Lf.off-s0.t):null, timerKept:!!s0&&Lf.timerAtOff===s0.id, expected:3400,
            text:document.getElementById("toast").textContent, want:PHASES[3].flash}; }));
        await size(vp0.width,vp0.height); await first.evaluate(()=>{ setMode("terrain"); setPresentation("study"); select(null,null); });
        LIVE.toastLayout={cases:TL, life:life};
        console.log("the phase's message under a layout's change: "+TL.map(c=>c.name+": "+c.reads.map(r=>r.step+" "+(r.on?"shown":"NOT SHOWN")+(r.overlapSwitch||r.others.length?" OVER "+r.overlapSwitch+" px, "+JSON.stringify(r.others):"")+" (placed "+r.placed+")").join(", ")).join("; ")+
          "; unheld: flash's timer set "+life.set+" time(s), cleared "+life.cleared+" while shown, hidden "+life.lifeMs+" ms after it was set (3400), the same timer "+life.timerKept+", reads "+
          life.reads.map(r=>r.step+(r.onAtChange?" while shown":" after it hid")+" "+(r.on?(r.overlapSwitch||r.others.length?"OVER":"clear"):"hidden")+" (placed again "+(r.placed-r.placedBefore)+")").join(", "));
      }
      /* Stage 8, implementation PR 8H (docs/FINAL_AUDIT.md A-6; docs/STAGE8_SPEC.md section 20.5): the focus ring as a keyboard user sees it. Play
         reached from the page's start by real Tab presses (Study, nothing open), then its ring read off a screenshot, not a style: from the middle
         of each of the button's four sides outward, the run of pixels within 60 of the ring's colour (its outline colour, the theme's accent) */
      if(await first.evaluate(()=>!!document.getElementById("play"))){
        AT="ring";
        await first.evaluate(()=>{ closeFirst(null); if(playing) stopPlay(); select(null,null); if(typeof setMenu==="function") setMenu(false); setPresentation("study"); if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
        let tabs=0; while(tabs<120&&await first.evaluate(()=>!(document.activeElement&&document.activeElement.id==="play"))){ await first.keyboard.press("Tab"); tabs++; }
        const B=await first.evaluate(()=>{ const e=document.getElementById("play"), r=e.getBoundingClientRect(), cs=getComputedStyle(e);
          return {x:r.left,y:r.top,w:r.width,h:r.height,focused:document.activeElement===e,fv:e.matches(":focus-visible"),color:cs.outlineColor,style:cs.outlineStyle,width:cs.outlineWidth,offset:cs.outlineOffset}; });
        const pad=10, clip={x:Math.max(0,Math.floor(B.x)-pad),y:Math.max(0,Math.floor(B.y)-pad),width:Math.ceil(B.w)+2*pad,height:Math.ceil(B.h)+2*pad};
        const b64=(await first.screenshot({clip:clip,timeout:180000,scale:"css"})).toString("base64");
        const R=await first.evaluate(a=>new Promise(res=>{ const im=new Image(); im.onload=()=>{ const cv=document.createElement("canvas"); cv.width=im.width; cv.height=im.height;
          const x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); const d=x.getImageData(0,0,cv.width,cv.height).data, m=/rgba?\(([^)]+)\)/.exec(a.color), c=m?m[1].split(",").map(parseFloat):[0,0,0];
          const near=(i,j)=>{ const o=(j*cv.width+i)*4; return Math.hypot(d[o]-c[0],d[o+1]-c[1],d[o+2]-c[2])<=60; };
          const L=Math.round(a.bx-a.cx), T=Math.round(a.by-a.cy), Rr=Math.round(a.bx-a.cx+a.bw)-1, Bb=Math.round(a.by-a.cy+a.bh)-1, mx=Math.round((L+Rr)/2), my=Math.round((T+Bb)/2);
          const run=(i,j,di,dj)=>{ let k=0, seen=0; for(;i>=0&&j>=0&&i<cv.width&&j<cv.height&&k<a.pad+2;i+=di,j+=dj,k++){ if(near(i,j)) seen++; else if(seen) break; } return seen; };
          res({top:run(mx,T-1,0,-1),bottom:run(mx,Bb+1,0,1),left:run(L-1,my,-1,0),right:run(Rr+1,my,1,0)}); }; im.src="data:image/png;base64,"+a.b64; }),
          {b64:b64,color:B.color,bx:B.x,by:B.y,bw:B.w,bh:B.h,cx:clip.x,cy:clip.y,pad:pad});
        const accent=await first.evaluate(()=>{ const p=document.createElement("div"); p.style.color=getComputedStyle(document.body).getPropertyValue("--accent")||""; document.body.appendChild(p); const c=getComputedStyle(p).color; p.remove(); return c; });
        LIVE.ring=Object.assign({tabs:tabs,accent:accent},B,{runs:R}); console.log("the focus ring by real Tab presses: "+JSON.stringify(LIVE.ring));
        await first.evaluate(()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); });
      }
      /* roadmap step 3 (docs/FINAL_AUDIT.md S-6): the reduced-motion preference turned on and off while the page is open (the audit's rm-live):
         the app follows it (RM) and the panels' slides stop (the rail's transition-duration) */
      AT="reduced motion";
      /* the harness's own "no transitions" style is lifted for this block (it would make every duration 0 s whatever the preference) */
      const rmS=()=>first.evaluate(()=>({rm:RM,rail:getComputedStyle(document.querySelector(".rail")).transitionDuration}));
      await first.evaluate(()=>{ const s=document.getElementById("harness-still"); if(s) s.disabled=true; });
      /* a media query's change is reported in a rendering update: one frame is asked for after each change (the page draws on demand) */
      const tick=()=>first.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
      await first.emulateMedia({reducedMotion:"reduce"}); await tick(); await first.waitForTimeout(300); const rm1=await rmS();
      await first.emulateMedia({reducedMotion:"no-preference"}); await tick(); await first.waitForTimeout(300); const rm0=await rmS();
      await first.evaluate(()=>{ const s=document.getElementById("harness-still"); if(s) s.disabled=false; });
      LIVE.rmLive={on:rm1,off:rm0}; console.log("reduced motion while open: on "+JSON.stringify(rm1)+", off "+JSON.stringify(rm0));
      console.log("narrow layout: "+NR.map(r=>r.pb?r.at+": "+JSON.stringify(r.pb):r.tbTop!==undefined?r.at+": open "+r.open+", its bottom "+r.bottom+" px, the timebar's top "+r.tbTop+" px":r.at+": rail "+(r.railShown?"shown":"hidden")+(r.railInert?" inert":"")+", card "+(r.dispatchShown?"shown":"hidden")+", over "+r.over).join("; "));
      console.log("shortcuts by real key presses: the switch "+S.onSwitch+", pressed "+S.off.pressed+"; Esc: open "+S.closed.open+", focus "+S.closed.focus+"; 2, M, ?, ., C, 1 changed nothing: "+S.same+"; Space played: "+S.space); }
    /* Stage 4B (docs/STAGE4_SPEC.md section A.6): the light through the day, without the shadow toe. The Field vantage and the low
       Pratzen view at 4x every hour 08:00-16:00, and three more views at 1x and 10.33x (the low Pratzen view has its own cases):
       solid near-black within the Stage 0 limit in each (a build with the computed sun) */
    AT="light";
    if(!SELFTEST_ONLY&&await has(first,"SUN_DAY","the day's light")){
      const sw=[]; LIVE.light=[];
      for(const [name,t,f] of T.LIGHT_SWEEP){
        const c=require("./cases.js").find(x=>x.name===name), spec=Object.assign({},c,t!==null?{t}:{},f!==null?{factor:f}:{});
        await first.evaluate(s=>window.__aus.apply(s),spec); await settle(first);
        const buf=await first.screenshot({timeout:180000}), px=await first.evaluate(b=>window.__aus.pixels(b),buf.toString("base64"));
        const tag=name+(t!==null?" at "+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"):"")+(f!==null?" at "+(f==="model"?"10.33":f)+"x":"");
        sw.push(tag+" "+(100*px.solidBlack).toFixed(3)+"%");
        LIVE.light.push({name:name,t:t,factor:f,tag:tag,solid:px.solidBlack,blocks:px.solidBlocks}); }
      report.lightSweep=sw; console.log("the day's light (solid near-black): "+sw.join("; ")); }
    /* Stage 4C (docs/STAGE4_SPEC.md section C.6): the valley fog's hours, the Field vantage at 08:00 and the low Pratzen view at 08:30
       at 4x: within the darkness limit, every map text at AA as rendered, drops within the case's limit, the figures under the fog
       still drawn, and the fog at most its cap over the ground (a build with the atmosphere) */
    AT="fog";
    if(!SELFTEST_ONLY&&await has(first,"ATMO","the valley fog's hours")){
      const fw=[]; LIVE.fog=[];
      for(const [name,t] of T.FOG_VIEWS){
        const c=require("./cases.js").find(x=>x.name===name);
        await first.evaluate(s=>window.__aus.apply(s),Object.assign({},c,{t,factor:4})); await settle(first);
        const buf=await first.screenshot({timeout:180000}), b64=buf.toString("base64");
        const px=await first.evaluate(b=>window.__aus.pixels(b),b64), tc=await mapTextContrast(first,buf);
        const st4=await first.evaluate(()=>{ mlLayout(); applyAtmo(); var C=ATMO.u.uAtmoC.value, fr=landFreeRect(), worst=0, n=0;
          for(var j=0;j<=6;j++) for(var i=0;i<=8;i++){ var g=groundAt(fr[0]+(fr[2]-fr[0])*i/8,fr[1]+(fr[3]-fr[1])*j/6); if(!g) continue; n++;
            worst=Math.max(worst,atmoAt(landCam.position,new THREE.Vector3(g[0],groundY(g[0],g[1]),g[1]))[1]); }
          var under=0; Object.keys(units).forEach(function(id){ var r=units[id]; if(r.block&&r.block.visible){ var m=GEOREF.DATUM_M+r.block.position.y/DISPLAY.factor*GEOREF.M_PER_WORLD; if(m<C.x) under++; } });
          return {dropped:ML.stats.dropped,cap:C.w,worst:worst,samples:n,under:under}; });
        const tag=name+" at "+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");
        fw.push(tag+": solid "+(100*px.solidBlack).toFixed(3)+"%, below AA "+tc.belowAA.length+", drops "+st4.dropped+", "+st4.under+" formations drawn under the fog, fog at most "+st4.worst.toFixed(3)+" (cap "+st4.cap.toFixed(2)+")");
        LIVE.fog.push({name:name,t:t,tag:tag,solid:px.solidBlack,belowAA:tc.belowAA,minContrast:tc.min,dropped:st4.dropped,under:st4.under,worst:st4.worst,cap:st4.cap,samples:st4.samples}); }
      report.fogViews=fw; console.log("the valley fog: "+fw.join("; ")); }
    /* UI/UX roadmap step 2 (the owner's decision of 15 November 2026; app.js MLT, mlSurface): the Landscape's label tiers as rendered, in the views
       the follow-up 8I read the far names' lighter plate in (decision 263 (a), superseded; thresholds.js TIER_VIEWS: the wall of formation names at
       three hours, the infantry's front, the low Pratzen view, the valley fog's two hours, the phase-8 Overview; a tier 3 name selected, one focused,
       Napoleon's reading, a phone held landscape, the Landscape with counters): every drawn label's tier, surface, size and contrast as rendered
       (measure.js tierNames) */
    AT="label tiers";
    if(!SELFTEST_ONLY&&await has(first,"MLT","the Landscape's label tiers")){
      const TV=await require("./ux2.js").tierViews(first,settle,T.TIER_VIEWS);   /* the block itself is ux2.js's, so that tools/ux-step2/tiers.js runs it alone */
      LIVE.tiers=TV.views; report.tiers=TV.lines; console.log("the Landscape's label tiers: "+TV.lines.join("; ")); }
    /* Stage 4E (docs/STAGE4_SPEC.md section F.2): in the low views the gap, if any, between the apron's far edge and the true
       horizon is drawn in the haze's colour (a pixel test along the horizon, in 32 columns of the free rectangle) */
    AT="horizon";
    if(!SELFTEST_ONLY&&await has(first,"SMOKE","the horizon in the low views")){
      const hv=[]; LIVE.horizon=[];
      for(const [name,fk] of T.HORIZON_VIEWS){
        const c=require("./cases.js").find(x=>x.name===name);
        await first.evaluate(s=>window.__aus.apply(s),Object.assign({},c,{factor:fk})); await settle(first);
        const cols=await first.evaluate(()=>{ landCam.updateMatrixWorld(true); var E=landCam.position, fr=landFreeRect(), W0=renderer.domElement.clientWidth||innerWidth, H0=viewH(), out=[], v=new THREE.Vector3();
          function sy(p){ v.copy(p).project(landCam); return v.z<1?[(v.x*0.5+0.5)*W0,(-v.y*0.5+0.5)*H0]:null; }
          for(var i=0;i<32;i++){ var sx=fr[0]+(i+0.5)/32*(fr[2]-fr[0]), r=new THREE.Vector3(sx/W0*2-1,0,0.5).unproject(landCam).sub(E); r.y=0; if(r.lengthSq()<1e-9) continue; r.normalize();
            var tx=r.x>0?(860-E.x)/r.x:(-860-E.x)/r.x, tz=r.z>0?(760-E.z)/r.z:(-760-E.z)/r.z, t=Math.min(tx,tz); if(!(t>0)) continue;
            var e=sy(new THREE.Vector3(E.x+r.x*t,-0.35,E.z+r.z*t)), h=sy(new THREE.Vector3(E.x+r.x*1800,E.y,E.z+r.z*1800)); if(!e||!h) continue;
            if(h[1]<fr[1]+10||e[1]>fr[3]) continue; out.push([Math.round(sx),Math.round(h[1]),Math.round(e[1])]); }
          return out; });
        await first.evaluate(()=>{ const m=document.getElementById("maplayer"); if(m) m.style.visibility="hidden"; });   /* the ground and the sky only: no map text */
        const buf=await first.screenshot({timeout:180000}), b64=buf.toString("base64");
        await first.evaluate(()=>{ const m=document.getElementById("maplayer"); if(m) m.style.visibility=""; });
        const r=await first.evaluate(([b,cols])=>new Promise(res=>{ const im=new Image(); im.onload=()=>{ const cv=document.createElement("canvas"); cv.width=im.width; cv.height=im.height;
          const x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); const d=x.getImageData(0,0,cv.width,cv.height).data;
          function mean(px,y0,y1){ let s=[0,0,0],n=0; for(let y=Math.max(0,y0);y<=Math.min(cv.height-1,y1);y++) for(let dx=-2;dx<=2;dx++){ const o=(y*cv.width+px+dx)*4; s[0]+=d[o]; s[1]+=d[o+1]; s[2]+=d[o+2]; n++; } return n?s.map(a=>a/n):null; }
          let worst=0, gaps=0; cols.forEach(([px,hy,ey])=>{ if(ey-hy<4) return; gaps++; const g=mean(px,hy+1,ey-2), k=mean(px,hy-8,hy-3); if(!g||!k) return;
            worst=Math.max(worst,Math.abs(g[0]-k[0]),Math.abs(g[1]-k[1]),Math.abs(g[2]-k[2])); });
          res({columns:cols.length,gaps:gaps,worst:+worst.toFixed(1)}); }; im.src="data:image/png;base64,"+b; }),[b64,cols]);
        const tag=name+" at "+(fk==="model"?"10.33":fk)+"x";
        hv.push(tag+": "+r.columns+" columns, "+r.gaps+" with a gap under the horizon, the gap within "+r.worst+" of the sky above it");
        LIVE.horizon.push({name:name,factor:fk,tag:tag,columns:r.columns,gaps:r.gaps,worst:r.worst}); }
      report.horizon=hv; console.log("the horizon: "+hv.join("; ")); }
    report.live=LIVE;
  }
  AT="compare";
  if(CMP){
    report.compare={};
    for(const c of CASES){
      const a=path.join(CMP,c.name+".png"), b=path.join(out,c.name+".png");
      if(!fs.existsSync(a)) continue;
      report.compare[c.name]=await first.evaluate(async([A,B])=>{
        const load=s=>new Promise(r=>{ const i=new Image(); i.onload=()=>r(i); i.src="data:image/png;base64,"+s; });
        const [ia,ib]=await Promise.all([load(A),load(B)]);
        if(ia.width!==ib.width||ia.height!==ib.height) return {sizeMismatch:true};
        /* read twice: {willReadFrequently:true}, or the run would warn on its own canvas (T-1) */
        const cv=document.createElement("canvas"); cv.width=ia.width; cv.height=ia.height; const x=cv.getContext("2d",{willReadFrequently:true});
        x.drawImage(ia,0,0); const da=x.getImageData(0,0,cv.width,cv.height).data;
        x.drawImage(ib,0,0); const db=x.getImageData(0,0,cv.width,cv.height).data;
        let sum=0,big=0; for(let i=0;i<da.length;i+=4){ const d=(Math.abs(da[i]-db[i])+Math.abs(da[i+1]-db[i+1])+Math.abs(da[i+2]-db[i+2]))/3; sum+=d; if(d>16) big++; }
        const n=da.length/4; return {meanAbsDiff:+(sum/n).toFixed(2), changedPx:+(big/n).toFixed(4)};
      },[fs.readFileSync(a).toString("base64"),fs.readFileSync(b).toString("base64")]);
      console.log("compare",c.name.padEnd(20),JSON.stringify(report.compare[c.name]));
    }
  }
  await browser.close();
  /* T-1, T-5: the run's messages, skips, pages and features; then (--test) every failure decided by thresholds.js judgeReport, as
     check-report.js decides it again */
  report.console=LOG; report.skipped=SKIPPED; report.pages=PAGES; report.features=BUILD_FEATURES;
  if(LOG.length) console.log("console messages: "+LOG.length+"; "+LOG.slice(0,6).map(T.consoleLine).join(" || "));
  if(SKIPPED.length) console.log("skipped (the build lacks what they need): "+SKIPPED.map(x=>x.at+": "+x.what).join("; "));
  if(TEST){
    let MAN=null; try{ MAN=JSON.parse(fs.readFileSync(MANIFEST_PATH,"utf8")); }catch(e){}
    report.failures=T.judgeReport(report,{cases:CASES, allCases:ALL_CASES, manifest:MAN, legacy:LEGACY});
    report.failures.forEach(f=>console.log("FAIL "+f));
    const cu=T.judgeConsole(T.consoleEntries(report)).used;
    if(Object.keys(cu).length) console.log("console messages allowed by name (thresholds.js CONSOLE_ALLOW): "+Object.entries(cu).map(([k,n])=>k+" "+n).join(", "));
  }
  fs.writeFileSync(path.join(out,"report.json"),JSON.stringify(report,null,1));
  if(TEST){
    if(LEGACY) console.log("LEGACY RUN: "+SKIPPED.length+" checks skipped; "+report.failures.length+" failures (an archived build: its gated checks only)");
    else console.log(report.failures.length?("STAGE0 FAILURES: "+report.failures.length):"STAGE0: all checks passed"+(SELFTEST_ONLY?" (the self-test only: npm run check:selftest)":""));
    process.exit(report.failures.length?1:0); }
})().catch(e=>{ console.error(e); process.exit(2); });

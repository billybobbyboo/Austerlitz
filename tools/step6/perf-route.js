/* Roadmap step 6 Part A (docs/STEP6_SPEC.md section 2): the measurement route for real hardware (question 139).
   Drives the built page, unchanged, through AUSTERLITZ_DEBUG and the app's own globals over a fixed route, and records frame times.
   Measurement code only: nothing here is the product, and nothing is written anywhere but the report it returns.

   Three ways to run it (docs/STEP6_SPEC.md section 2.3):
   - pasted whole into the browser console on the build's own page (desktop Chrome or Edge: F12, Console): it runs on that window and
     prints the report; AUS_PERF.last.text holds it afterwards;
   - loaded by tools/step6/perf-run.html, which opens the build in a same-origin frame and calls AUS_PERF.run(frame.contentWindow)
     (the phone: a hosted copy opened in Safari or Chrome; the report is shown with Copy and Share buttons);
   - by tools/step6/perf-local.js under Playwright here (software WebGL: it checks that the route runs; its numbers are not a GPU's).

   What it measures, per segment (a fixed view held or moved for a fixed number of seconds):
   - the interval between animation frames of the build's window (requestAnimationFrame timestamps): the frame time a visitor sees. While a
     segment runs the app draws every animation frame (a still view is kept drawing by requestRender, as an orbit keeps it drawing), so the
     interval is the frame time; a GPU-bound frame shows here, because the browser holds the next animation frame until the GPU catches up;
   - a long frame: an interval above 1.5 times the display's own refresh interval and above 25 ms, the refresh measured first with the app's
     loop paused by this script
     (on a visitor's page the app is never idle while smoke or dust drifts: it redraws at its ambient rate);
   - the app's JavaScript time per drawn frame (its loop() timed by a wrapper): the CPU side; a page cannot read the GPU's own time
     unless the timer query below is offered;
   - the GPU's own time per drawn frame where the browser offers WebGL2's timer query (EXT_disjoint_timer_query_webgl2); else "-";
   - draw calls and triangles of each drawn frame (renderer.info, which the app resets at the start of each frame: every pass, the shadow
     map's included).
   The developer readout's "frames drawn/s" (the ` key) is not a frame rate: the app renders on demand and idles; it is not used. */
(function(root){
  "use strict";
  var VERSION="step6-perf-route 5";   /* 4: the final audits' Stage 7, WP-12 (CL-PERF-03, -05, -07; below); 5: the December 2026 audit's PR 2: the order (routePlan) */
  /* the route: the views of the brief, with the harness's own camera for each (tools/visual/cases.js) */
  var OV=[-27,272,41,-27,0,9], FIELD=[-195,92,156,-33,4,-2];
  var PRATZEN={map:[285,289], dir:[-1.0,0.13,0.18], r:70};
  var VIEWS=[
    {id:"overview",       spec:{t:570, presentation:"watch", mode:"terrain", cam:OV},  move:"orbit", note:"the Overview vantage, 09:30, Watch (harness case overview-plan)"},
    {id:"pratzen-low-4x", spec:{t:590, presentation:"watch", mode:"terrain", aim:PRATZEN}, move:"orbit", note:"the low Pratzen view, 09:50, the 4x default (pratzen-low)"},
    {id:"pratzen-low-1x", spec:{t:590, presentation:"watch", mode:"terrain", aim:PRATZEN, factor:1}, move:"orbit", note:"the same at 1x: formations as footprints (pratzen-low-1x)"},
    {id:"pratzen-low-10x",spec:{t:590, presentation:"watch", mode:"terrain", aim:PRATZEN, factor:"model"}, move:"orbit", note:"the same at 10.33x (pratzen-low-10x)"},
    {id:"ph8-overview",   spec:{t:880, presentation:"watch", mode:"terrain", cam:OV},  move:"orbit", note:"phase 8, 14:40, the Overview, Watch (ph8-overview-watch)"},
    {id:"paper",          spec:{t:570, presentation:"study", mode:"staff", paper:"frame", cam:OV}, move:"pan", note:"the paper map as entered, 09:30, Study (paper-north-up)"},
    {id:"eye",            spec:{t:510, presentation:"watch", mode:"terrain", eyes:"fr", eye:true, cam:FIELD}, move:"look", note:"eye level at the Zuran, 08:30 (eye-zuran)"}
  ];
  /* the diagnostic segments: the same moving view with the figures and standards hidden (their materials' visible flag, set by this
     script and restored), and with Visual effects off (the visitor's own F toggle). They say what a dropped frame is spent on */
  var DIAG=["overview","pratzen-low-4x","ph8-overview"];
  /* the played segments: Play under Follow from 08:30. Ten clock minutes at 4x last a quarter of a second (MIN_PER_SEC 10 x 4 = 40 clock
     minutes a second), too few frames to measure; so each played segment runs for its seconds and records the clock it covered */
  var PLAYED=[{id:"play-4x", speed:4, t:510}, {id:"play-half", speed:0.5, t:510}];
  /* the ordinary route's segments in the order they run (the December 2026 audit's PR 2, docs/audit-2026-12/ROADMAP.md): each view held, moved and,
     for the DIAG views, moved without the figures and without the effects, then the played segments. reverse (?order=reverse in perf-run.html, or
     run(w,{reverse:true})): the same segments last to first, Play first and the Overview last. In one fixed order a view and how long the device has
     been running cannot be told apart; run both ways, a view that is slow in both is slow, and one slow only late is the device's. The refresh is
     measured first and last in either. The phone's and the bracketed routes have orders of their own and take no other */
  function routePlan(reverse){
    var P=[];
    VIEWS.forEach(function(v){ P.push({id:v.id,kind:"held",v:v}); P.push({id:v.id,kind:v.move,v:v});
      if(DIAG.indexOf(v.id)>=0){ P.push({id:v.id,kind:v.move+" -figures",v:v}); P.push({id:v.id,kind:v.move+" -effects",v:v}); } });
    PLAYED.forEach(function(p){ P.push({id:p.id,kind:"played",p:p}); });
    return reverse?P.reverse():P;
  }
  var SECS={idle:3, held:4, move:6, played:12, warm:0.5};
  /* decision 236's phone route (docs/STEP6_SPEC.md section 14): its version, the candidates in the order the rule reads them (the reference,
     the figures hidden, last), the warm-up and each block's seconds (design values), and the rounds */
  var PHONE_VERSION="step6-phone-route 2";
  var PHONE={order:["figShadow","shadowPass","density1","density1Pass","figures"], warm:45, secs:6, rounds:2};
  /* Stage 8, implementation PR 8D (decisions 249 (a), 250 (b); docs/STAGE8_SPEC.md sections 8.5 and 16): the bracketed routes, one switch of a
     build compared with itself: ?route=cull in perf-run.html (or run(w,{cull:true})): culling on and off; ?route=fx (run(w,{fx:true})): the visual
     effects on and off, decision 250 (b)'s diagnostic. In one view (the low Pratzen view, orbiting; for culling on a desktop also at 10.33x),
     after a warm-up, blocks A (the build as it is: culling on, or the effects on) and B (culling off, every block drawn in both passes as before
     8D; or the effects off, the F key) in the order A B A B A B A, twice, then after a rest B A B A B A B, twice: the protocol decision 250 asks
     for, as corrected (docs/STAGE8_SPEC.md section 0.3.1, item 10). The rule, stated before any run: in A B A B A B A each of the three Bs is
     compared with the two As beside it, in B A B A B A B each of the three As with the two Bs beside it; A is the faster when every one of those
     comparisons, in both rounds of both orders, says so (each B's median frame interval above both neighbouring As', each A's below both
     neighbouring Bs': "culling faster", "effects off slower"), the slower when every one says the opposite ("culling slower", "effects off
     faster"), else not shown. A build without the switch (before 8D, for culling) runs A alone and says so. The warm-up, the blocks' seconds and
     the rest are design values (a phone's as the phone route's: a 45 s warm-up, a 3-minute rest) */
  var CULL_VERSION="stage8-cull-route 2", FX_VERSION="stage8-fx-route 2", GAIT_VERSION="stage8-gait-route 2";
  /* Stage 8, implementation PR 8E (decision 244 (a); docs/STAGE8_SPEC.md section 17): ?route=gait (run(w,{gait:true})): the gait on and at rest,
     with the clock played, so that its cost is separated from the richer kit's (the kit and its level of detail the same in A and B). Block A
     the build as it is (Play at half speed under Follow from 08:30 at the Field vantage, as the played segment play-half: the formations marching
     step, their slopes written at each seating); block B the gait at rest (GAIT.KMH set past any march for the run, a measurement setting the app
     never makes: every amplitude eased to 0 before the block is sampled, no slope written, the hook's branch not taken). The same orders,
     rounds, warm-up, rest and rule as the culling route's: A "the gait costs" when every comparison says A is the slower, "the gait costs
     nothing seen" when none does either way; else not shown */
  var CULLR={views:{desk:["pratzen-low-4x","pratzen-low-10x"], phone:["pratzen-low-4x"]}, warm:{desk:10, phone:45}, rest:{desk:30, phone:180}, secs:6, rounds:2, orders:["ABABABA","BABABAB"]};
  var BRACKETS={
    cull:{version:CULL_VERSION, word:"cull", title:"CULLING", views:CULLR.views,
      has:function(w,G){ return typeof w.setCull==="function"&&!!G("typeof CULL!=='undefined'&&CULL"); }, set:function(w,k){ w.setCull(k==="A"); }, reset:function(w){ w.setCull(true); },
      on:function(G){ return !!G("CULL.on"); }, A:"culling on", B:"culling off (every block drawn)", faster:"culling faster", slower:"culling slower",
      none:"this build has no culling (before Stage 8's 8D): block A only, nothing compared"},
    fx:{version:FX_VERSION, word:"fx", title:"EFFECTS", views:{desk:["pratzen-low-4x"], phone:["pratzen-low-4x"]},
      has:function(w){ return typeof w.setFXEnabled==="function"; }, set:function(w,k){ w.setFXEnabled(k==="A"); }, reset:function(w){ w.setFXEnabled(true); },
      on:function(G){ return !!G("FX.on"); }, A:"the visual effects on", B:"the visual effects off (the F key)", faster:"effects off slower", slower:"effects off faster",
      none:"this build has no effects switch: block A only, nothing compared"},
    gait:{version:GAIT_VERSION, word:"gait", title:"GAIT", views:{desk:["play-half"], phone:["play-half"]}, played:true,
      has:function(w,G){ return !!G("typeof GAIT!=='undefined'&&typeof gaitStep==='function'"); },
      set:function(w,k){ w.eval("GAIT.KMH="+(k==="A"?"GAIT.KMH0||GAIT.KMH":"1e9")); }, reset:function(w){ w.eval("GAIT.KMH=GAIT.KMH0||GAIT.KMH"); },
      on:function(G){ return G("GAIT.KMH")<1e9; }, A:"the gait as built (Play at half speed)", B:"the gait at rest (every amplitude 0, no slope written)",
      faster:"the gait costs nothing (A faster)", slower:"the gait costs", none:"this build has no gait (before Stage 8's 8E): block A only, nothing compared"}};

  /* WP-12: the refresh measures of a segment's intervals dt against the refresh R (ms), pure, so that a check can run it on known intervals
     (tools/final-stage7/route-check.js --unit): over12R, over15R and missedPct in percent (none without R), iv (0.1 ms) and hist (1 ms) */
  function refreshStats(dt,R){
    var o={};
    if(R){ var over12=0, over15=0, miss=0, span=0;
      dt.forEach(function(d){ if(d>R*1.2) over12++; if(d>1.5*R) over15++; var k=Math.max(1,Math.round(d/R)); miss+=k-1; span+=k; });
      o.over12R=dt.length?r1(100*over12/dt.length):null; o.over15R=dt.length?r1(100*over15/dt.length):null; o.missedPct=span?r1(100*miss/span):null; }
    o.iv=dt.map(function(d){ return Math.round(d*10)/10; });
    var h={}; dt.forEach(function(d){ var b=d>=100?"100+":String(Math.floor(d)); h[b]=(h[b]||0)+1; }); o.hist=h;
    return o;
  }
  function pct(a,p){ if(!a.length) return null; var s=a.slice().sort(function(x,y){ return x-y; }); return s[Math.min(s.length-1,Math.floor(p*(s.length-1)+0.5))]; }
  function r1(v){ return v==null?null:Math.round(v*10)/10; }
  function wait(w,ms){ return new Promise(function(res){ w.setTimeout(res,ms); }); }

  function run(w,o){
    o=o||{};
    var scale=o.quick?0.5:1, only=o.only?String(o.only).split(","):null, log=o.log||function(){};
    var G=function(e){ return w.eval(e); };   /* the build's globals, var, function and lexical alike */
    var D=w.AUSTERLITZ_DEBUG;
    if(!D||!D.applyCase) return Promise.reject(new Error("AUSTERLITZ_DEBUG.applyCase not found: is this the built page, started?"));
    var THREE=w.THREE, renderer=G("renderer");
    /* measure.js's aimOf (tools/visual/measure.js), copied: an aim's camera from its map point */
    function aimOf(spec){
      var mp=spec.aim.map; if(typeof mp==="string") mp=w.posNow(mp);
      var p=w.W(mp[0],mp[1]), ty=w.height(p[0],p[1]);
      var d=new THREE.Vector3(spec.aim.dir[0],spec.aim.dir[1],spec.aim.dir[2]).normalize().multiplyScalar(spec.aim.r);
      return [p[0]+d.x,ty+d.y,p[1]+d.z, p[0],ty,p[1]];
    }
    function apply(spec){
      if(spec.factor==="model") spec=Object.assign({},spec,{factor:G("GEOREF.EXAG")});
      D.applyCase(spec,aimOf); D.settle(30);
    }
    /* ---- frame sampling: one requestAnimationFrame chain on the build's window ---- */
    var S={on:false, gen:0, last:0, t0:0, rows:[], step:null, keep:false, gpu:[]};
    var app={js:0, drew:false, paused:false};
    /* the app's loop() timed; renderFrame() marks a drawn frame (both looked up by name each frame, so a wrapper on the window is used) */
    var origLoop=w.loop, origRF=w.renderFrame;
    /* app.paused: the app's loop skipped (only the chain kept), so the idle sample is the display's own refresh: on a visitor's page the app is
       never idle while smoke, dust or a broken formation drifts (ambientNow redraws at AMBIENT_MS) */
    w.loop=function(){ if(app.paused){ w.requestAnimationFrame(w.loop); app.js=0; return; } var t=w.performance.now(); origLoop(); app.js=w.performance.now()-t; };
    /* the GPU's own time per drawn frame where the browser offers WebGL2's timer query (EXT_disjoint_timer_query_webgl2; whether a browser offers it is reported, not assumed):
       one TIME_ELAPSED query round renderFrame(), read back when available; a disjoint (a GPU reset or clock change) discards the frame's */
    var gl=renderer.getContext(), TQ=null;
    try{ if(renderer.capabilities.isWebGL2) TQ=gl.getExtension("EXT_disjoint_timer_query_webgl2"); }catch(e){ TQ=null; }
    var pendQ=[];
    w.renderFrame=function(){ var q=null;
      if(TQ&&S.on&&pendQ.length<8){ q=gl.createQuery(); gl.beginQuery(TQ.TIME_ELAPSED_EXT,q); }
      try{ origRF(); } finally{ if(q){ gl.endQuery(TQ.TIME_ELAPSED_EXT); pendQ.push({q:q, gen:S.gen, t:w.performance.now()}); } }
      app.drew=true; };
    function pollQ(){
      if(!TQ) return; var disjoint=gl.getParameter(TQ.GPU_DISJOINT_EXT);
      /* a result counts only for the segment that issued it, and not in its warm-up (as the frame intervals) */
      while(pendQ.length&&gl.getQueryParameter(pendQ[0].q,gl.QUERY_RESULT_AVAILABLE)){ var P=pendQ.shift();
        if(!disjoint&&S.on&&P.gen===S.gen&&P.t-S.t0>=SECS.warm*1000) S.gpu.push(gl.getQueryParameter(P.q,gl.QUERY_RESULT)/1e6); gl.deleteQuery(P.q); }
      if(disjoint){ pendQ.forEach(function(P){ gl.deleteQuery(P.q); }); pendQ=[]; } }
    /* one chain per segment: a chain left from the segment before (its next frame still pending when this one starts) stops at its generation,
       so no frame is counted twice (a first version counted some twice, as 0 ms frames) */
    function tick(ts,gen){
      if(!S.on||gen!==S.gen) return;
      w.requestAnimationFrame(function(t){ tick(t,gen); });
      if(S.last){
        var ri=renderer.info.render;
        S.rows.push({t:ts-S.t0, dt:ts-S.last, drew:app.drew, js:app.drew?app.js:null, calls:app.drew?ri.calls:null, tris:app.drew?ri.triangles:null});
        if(ts-S.t0>=SECS.warm*1000){ var ck=G("clock"); if(S.c0==null) S.c0=ck; S.c1=ck; }   /* WP-12: the clock the block covered */
      }
      S.last=ts; app.drew=false; pollQ();
      if(S.step) S.step((ts-S.t0)/1000);
      if(S.keep) w.requestRender(2);   /* the view kept drawing every frame */
    }
    /* the page hidden during a segment (a lock screen, a notification, another tab): the segment is flagged, its frames do not stand */
    function onVis(){ if(w.document.visibilityState!=="visible") S.hidden=true; }
    w.document.addEventListener("visibilitychange",onVis);
    function sample(secs,step,keep){
      return new Promise(function(res){
        S.hidden=w.document.visibilityState!=="visible";
        var gen=++S.gen;
        S.rows=[]; S.gpu=[]; S.last=0; S.step=step||null; S.keep=!!keep; S.on=true; S.c0=null; S.c1=null;
        w.requestAnimationFrame(function(ts){ if(gen!==S.gen) return; S.t0=ts; S.last=0; w.requestAnimationFrame(function(t){ tick(t,gen); }); });
        w.setTimeout(function(){ S.on=false; S.step=null; S.keep=false; var r=S.rows.slice(); r.gpu=S.gpu.slice(); r.hidden=S.hidden; r.c0=S.c0; r.c1=S.c1; res(r); }, secs*1000+100);
      });
    }
    var refresh=null;
    /* a long frame: above 1.5 refresh intervals (a missed refresh), and never under 25 ms, so that a display faster than 60 Hz does not make a
       steady 60 frames a second a run of long frames */
    function longMs(){ return Math.max(1.5*refresh,25); }
    /* the final audits' Stage 7, WP-12 (docs/FINAL_AUDIT_POST_STAGE8.md CL-PERF-03, -05, -07), beside the measures above, which are kept as
       they were (phone-rule.js and the earlier reports read them):
       - refreshes: the share of intervals above 1.2 refreshes (over12R: a refresh's jitter aside) and above 1.5 refreshes without the 25 ms floor (over15R), in percent; the
         missed refreshes (each interval of k refreshes, k = its length over the refresh rounded, misses k-1) over all the refreshes the
         segment spanned, missedPct, the share of refreshes that brought no new frame; longPct is the share of frames longer than longMs, not a
         drop rate;
       - the frame intervals themselves (iv, in 0.1 ms, after the warm-up) and a 1 ms histogram (hist: {ms: count}, 100 and over in "100+");
       - the counts' maxima over the drawn frames beside their medians (callsMax, trisMax: calls and tris are medians);
       - what the block ran with, read as it ends: the effects (fx), culling (cull), the sun casting a shadow (sunShadow), and the battle clock
         at its first and last sampled frame (clockFrom, clockTo; a played block's clock covered) */
    function refreshMeasures(dt,drawn,rows){
      var o=refreshStats(dt,refresh);
      var C=drawn.map(function(r){ return r.calls; }).filter(function(x){ return x!=null; }), T=drawn.map(function(r){ return r.tris; }).filter(function(x){ return x!=null; });
      o.callsMax=C.length?Math.max.apply(null,C):null; o.trisMax=T.length?Math.max.apply(null,T):null;
      try{ o.fx=!!G("FX.on"); }catch(e){ o.fx=null; }
      try{ o.cull=!!G("typeof CULL!=='undefined'&&CULL.on"); }catch(e){ o.cull=null; }
      try{ o.sunShadow=!!G("sun&&sun.castShadow&&renderer.shadowMap.enabled"); }catch(e){ o.sunShadow=null; }
      if(rows.c0!=null) o.clockFrom=r1(rows.c0); if(rows.c1!=null) o.clockTo=r1(rows.c1);
      return o;
    }
    function summarise(id,kind,rows,extra){
      var warm=rows.filter(function(r){ return r.t<SECS.warm*1000; }), R=rows.filter(function(r){ return r.t>=SECS.warm*1000; });
      var dt=R.map(function(r){ return r.dt; }), drawn=R.filter(function(r){ return r.drew; });
      var js=drawn.map(function(r){ return r.js; }), long=refresh?dt.filter(function(d){ return d>longMs(); }).length:null;
      var span=dt.reduce(function(a,b){ return a+b; },0);
      return Object.assign({id:id, kind:kind, frames:dt.length, drawn:drawn.length, fps:span?r1(dt.length/(span/1000)):null,
        p50:r1(pct(dt,0.5)), p90:r1(pct(dt,0.9)), p95:r1(pct(dt,0.95)), p99:r1(pct(dt,0.99)), max:r1(dt.length?Math.max.apply(null,dt):null),
        long:long, longPct:long==null||!dt.length?null:r1(100*long/dt.length),
        warmMax:r1(warm.length?Math.max.apply(null,warm.map(function(r){ return r.dt; })):null),
        js50:r1(pct(js,0.5)), js95:r1(pct(js,0.95)), gpu50:rows.gpu&&rows.gpu.length?r1(pct(rows.gpu,0.5)):null, gpu95:rows.gpu&&rows.gpu.length?r1(pct(rows.gpu,0.95)):null, gpuN:rows.gpu?rows.gpu.length:0,
        calls:pct(drawn.map(function(r){ return r.calls; }),0.5), tris:pct(drawn.map(function(r){ return r.tris; }),0.5), hidden:!!rows.hidden}, refreshMeasures(dt,drawn,rows), extra||{});
    }
    /* ---- the moves: the camera written each frame through the app's own camera and clamp (no pointer events) ---- */
    function orbitStep(){
      var L=G("landCam"), T=G("orbitTarget").clone(), off=L.position.clone().sub(T), r=Math.hypot(off.x,off.z), a0=Math.atan2(off.z,off.x), y=off.y;
      return function(s){ var a=a0+s*Math.PI/9;   /* 20 degrees a second about the target */
        L.position.set(T.x+r*Math.cos(a),T.y+y,T.z+r*Math.sin(a)); G("orbitTarget").copy(T); L.lookAt(T); w.clampCamera(); w.requestRender(2); };
    }
    function lookStep(){   /* at the eye: the direction of view turned about the eye, 20 degrees a second (eyeFollow keeps it) */
      var L=G("landCam"), E=L.position.clone(), d=G("orbitTarget").clone().sub(E), r=Math.hypot(d.x,d.z), a0=Math.atan2(d.z,d.x);
      return function(s){ var a=a0+s*Math.PI/9; G("orbitTarget").set(E.x+r*Math.cos(a),E.y+d.y,E.z+r*Math.sin(a)); L.lookAt(G("orbitTarget")); w.requestRender(2); };
    }
    function panStep(){   /* the paper map: the centre moved round a circle of a fifth of the view's width, one turn in 6 s */
      var M=G("MAPCAM"), q=M.state(), rad=0.2*w.innerWidth*q.wpp;
      return function(s){ var a=s*Math.PI/3; M.centreOn(q.x+rad*Math.cos(a)-rad,q.z+rad*Math.sin(a),q.wpp,true); w.requestRender(2); };
    }
    var MOVE={orbit:orbitStep, look:lookStep, pan:panStep};
    /* the figures and standards: every mesh of a formation's block (makeBlock: its body, the men, horses and guns, and its standards) */
    function kitMeshes(){
      var out=[], units=G("units");
      Object.keys(units).forEach(function(id){ var b=units[id].block, ud=b&&b.userData; if(!ud) return;
        [ud.body,ud.std].forEach(function(gr){ if(gr) gr.traverse(function(m){ if(m.isMesh) out.push(m); }); }); });
      return out;
    }
    function figuresHidden(on){ kitMeshes().forEach(function(m){ m.material.visible=!on; }); w.requestRender(3); }

    function device(){
      var gl=renderer.getContext(), ext=gl.getExtension("WEBGL_debug_renderer_info"), sz=new THREE.Vector2(); renderer.getDrawingBufferSize(sz);
      var n=w.navigator;
      return {ua:n.userAgent, platform:n.platform||null, cores:n.hardwareConcurrency||null, memoryGB:n.deviceMemory||null,
        dpr:w.devicePixelRatio, screen:[w.screen.width,w.screen.height], viewport:[w.innerWidth,w.innerHeight], inFrame:w!==w.top,
        glVendor:ext?gl.getParameter(ext.UNMASKED_VENDOR_WEBGL):gl.getParameter(gl.VENDOR), glRenderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
        webgl2:!!renderer.capabilities.isWebGL2, maxTexture:renderer.capabilities.maxTextureSize, pixelRatio:renderer.getPixelRatio(), buffer:[sz.x,sz.y],
        gpuTimer:!!TQ, lowTier:G("lowTier"), fx:G("FX.on"), fxScale:G("FX.scale"), shadowMap:G("renderer.shadowMap.enabled"),
        reducedMotion:!!G("RM"), visibility:w.document.visibilityState, version:VERSION, load:navTiming()};
    }
    /* the page's own load (Navigation Timing): to the DOM ready and the load event, and the bytes over the network (0 from the cache) */
    function navTiming(){ try{ var n=w.performance.getEntriesByType("navigation")[0]; if(!n) return null;
      return {domReadyMs:Math.round(n.domContentLoadedEventEnd), loadMs:Math.round(n.loadEventEnd), transferBytes:n.transferSize||0, bodyBytes:n.decodedBodySize||null}; }catch(e){ return null; } }
    function buildHash(){
      try{
        if(!(w.crypto&&w.crypto.subtle)||!w.fetch) return Promise.resolve(null);
        return w.fetch(w.location.href.split("#")[0]).then(function(r){ return r.arrayBuffer(); }).then(function(b){
          return w.crypto.subtle.digest("SHA-256",b).then(function(h){ return {bytes:b.byteLength, sha256:Array.prototype.map.call(new Uint8Array(h),function(x){ return ("0"+x.toString(16)).slice(-2); }).join("")}; }); })
          .catch(function(){ return null; });
      }catch(e){ return Promise.resolve(null); }
    }
    var BR=o.cull?BRACKETS.cull:o.fx?BRACKETS.fx:o.gait?BRACKETS.gait:null;
    var out={version:BR?BR.version:o.phone?PHONE_VERSION:VERSION, started:new Date().toISOString(), device:null, build:null, refreshMs:null, segments:[], notes:[]};
    if(o.phone) out.route="phone"; if(BR) out.route=BR.word;
    out.order=o.reverse&&!BR&&!o.phone?"reverse":"forward"; if(o.reverse&&out.order!=="reverse") out.notes.push("order=reverse is the ordinary route's: this route ran in its own order");
    function want(id){ return !only||only.indexOf(id)>=0; }
    var seq=Promise.resolve();
    function then(f){ seq=seq.then(f); }
    then(function(){ return buildHash().then(function(h){ out.build=h; }); });
    then(function(){
      if(G("RM")) out.notes.push("reduced motion is on: Follow moves only at event starts (turn it off for the played segments)");
      if(w.document.visibilityState!=="visible") out.notes.push("the page was not visible when the run began");
      w.setSpeed(0.5); apply(VIEWS[0].spec); log("refresh");
      return wait(w,800).then(function(){ app.paused=true; return wait(w,1500); }).then(function(){ return sample(SECS.idle*scale); }).then(function(rows){
        app.paused=false; w.requestRender(2);
        var dt=rows.map(function(r){ return r.dt; }); refresh=pct(dt,0.5);
        if(dt.length<20){ refresh=1000/60; out.notes.push("the refresh could not be measured ("+dt.length+" idle frames): 16.7 ms assumed"); }
        else if(refresh>25) out.notes.push("the display refreshed every "+r1(refresh)+" ms while idle (a 30 Hz cap: Low Power Mode on an iPhone, or a battery saver?)");
        out.refreshMs=r1(refresh); out.longMs=r1(longMs());
        out.segments.push(summarise("idle","idle",rows,{note:"the app's loop paused by this script: the display's own refresh"}));
        out.device=device(); });
    });
    if(BR) bracketRoute(BR); else if(o.phone) phoneRoute(); else routePlan(!!o.reverse).forEach(function(x){
      if(!want(x.id)) return;
      if(x.p) return played(x.p);
      var v=x.v;
      if(x.kind==="held") then(function(){ log(v.id); apply(v.spec); return wait(w,600).then(function(){ return sample(SECS.held*scale,null,true); })
        .then(function(rows){ out.segments.push(summarise(v.id,"held",rows,{note:v.note})); }); });
      else if(x.kind===v.move) then(function(){ log(v.id+" "+v.move); apply(v.spec); return wait(w,300).then(function(){ return sample(SECS.move*scale,MOVE[v.move](),true); })
        .then(function(rows){ out.segments.push(summarise(v.id,v.move,rows)); }); });
      else if(x.kind===v.move+" -figures")
        then(function(){ log(v.id+" no figures"); apply(v.spec); figuresHidden(true);
          return wait(w,300).then(function(){ return sample(SECS.move*scale,MOVE[v.move](),true); })
          .then(function(rows){ figuresHidden(false); out.segments.push(summarise(v.id,v.move+" -figures",rows,{note:"figures and standards hidden"})); }); });
      else
        then(function(){ log(v.id+" effects off"); apply(v.spec); var was=G("FX.on"); w.setFXEnabled(false);
          return wait(w,300).then(function(){ return sample(SECS.move*scale,MOVE[v.move](),true); })
          .then(function(rows){ w.setFXEnabled(was); out.segments.push(summarise(v.id,v.move+" -effects",rows,{note:"Visual effects off (the F key)"})); }); });
    });
    function played(p){
      then(function(){ log(p.id); apply({t:p.t, presentation:"watch", mode:"terrain", cam:FIELD}); w.setFollow(true); D.settle(30);
        w.setSpeed(p.speed); var c0=G("clock"); w.togglePlay();
        return sample(SECS.played*scale).then(function(rows){ var c1=G("clock"); if(G("playing")) w.stopPlay(); w.setSpeed(0.5);
          out.segments.push(summarise(p.id,"played",rows,{note:"Play at "+p.speed+"x under Follow from 08:30, Watch", clockFrom:r1(c0), clockTo:r1(c1), follow:!G("freeCam")})); }); });
    }
    /* ---- decision 236 (docs/STEP6_SPEC.md section 14): the phone route. The heavy view that dropped in every segment of P1 and P2 (phase 8's
       Overview, orbiting) and Play at the visitor's half speed under Follow, each drawn first as it is for PHONE.warm seconds until the phone
       slows, then in bracketed blocks, A C1 A C2 ... A, A the drawing as it is, each candidate between two As, twice: a candidate is compared
       with the two As beside it, so that the phone's slowing over time and the candidate are told apart. Each candidate set after the view is
       applied and undone before the next block */
    function phoneRoute(){
      var SM=renderer.shadowMap;
      var CAND={
        A:{note:"the drawing as it is", on:function(){}, off:function(){}},
        figShadow:{note:"the figures and standards cast no shadow", on:function(){ kitMeshes().forEach(function(m){ m._cs=m.castShadow; m.castShadow=false; }); w.requestRender(3); },
          off:function(){ kitMeshes().forEach(function(m){ if(m._cs!==undefined){ m.castShadow=m._cs; delete m._cs; } }); w.requestRender(3); }},
        /* the shadow map not drawn again (its last frame kept: no shader is rebuilt, as turning the light's shadow off would rebuild them) */
        shadowPass:{note:"the shadow pass skipped (the shadow map not redrawn)", on:function(){ SM.autoUpdate=false; SM.needsUpdate=false; }, off:function(){ SM.autoUpdate=true; SM.needsUpdate=true; }},
        density1:{note:"drawn at density 1.0 (lowTier's 1.5 otherwise)", on:function(){ setDensity(1); }, off:function(){ setDensity(null); }},
        density1Pass:{note:"density 1.0 and the shadow pass skipped", on:function(){ setDensity(1); SM.autoUpdate=false; SM.needsUpdate=false; },
          off:function(){ SM.autoUpdate=true; SM.needsUpdate=true; setDensity(null); }},
        figures:{note:"the figures and standards hidden (the reference: not a drawing to build)", on:function(){ figuresHidden(true); }, off:function(){ figuresHidden(false); }}
      };
      /* the drawing each block ran with, read from the page as the block starts (so the report shows each candidate took effect): the
         drawing buffer's density, whether the shadow map is redrawn, and the figures' meshes casting a shadow and drawn, of all */
      function drawing(){ var K=kitMeshes(); return {density:renderer.getPixelRatio(), shadowPass:!!SM.autoUpdate,
        figCast:K.filter(function(m){ return m.castShadow; }).length, figShown:K.filter(function(m){ return m.material.visible; }).length, fig:K.length}; }
      /* the drawing buffer's density as onResize sets it (app.js): null, the app's own pxRatio() */
      function setDensity(d){ renderer.setPixelRatio(d==null?w.pxRatio():d); renderer.setSize(w.innerWidth,w.innerHeight); w.sizeFX(); w.requestRender(3); }
      var KINDS={
        orbit:{id:"ph8-overview", start:function(){ apply(VIEWS[4].spec); }, sample:function(){ return sample(PHONE.secs*scale,MOVE.orbit(),true); }, stop:function(){}},
        played:{id:"play-half", start:function(){ apply({t:510, presentation:"watch", mode:"terrain", cam:FIELD}); w.setFollow(true); D.settle(30); w.setSpeed(0.5); w.togglePlay(); },
          sample:function(){ return sample(PHONE.secs*scale); }, stop:function(){ if(G("playing")) w.stopPlay(); w.setSpeed(0.5); }}
      };
      Object.keys(KINDS).forEach(function(k){ var K=KINDS[k];
        then(function(){ log(K.id+" warm-up"); K.start(); return sample(PHONE.warm*scale,k==="orbit"?MOVE.orbit():null,k==="orbit").then(function(rows){ K.stop();
          out.segments.push(summarise(K.id,"warm-up",rows,{cand:"A",note:"the drawing as it is, until the phone slows (not compared)"})); }); });
        for(var round=1;round<=PHONE.rounds;round++) PHONE.order.forEach(function(c,i){ var r=round;
          [ "A", c ].concat(i===PHONE.order.length-1?["A"]:[]).forEach(function(cc){
            then(function(){ log(K.id+" "+cc+" ("+r+")"); K.start(); CAND[cc].on(); var st=drawing();
              return wait(w,300).then(function(){ return K.sample(); }).then(function(rows){ CAND[cc].off(); K.stop();
                out.segments.push(summarise(K.id,cc+" "+r,rows,{cand:cc, round:r, note:CAND[cc].note, set:st})); }); }); }); });
      });
    }
    /* ---- Stage 8, 8D: the bracketed routes (BRACKETS above) ---- */
    function bracketRoute(B){
      var has=B.has(w,G), phone=!!G("lowTier"), dev=phone?"phone":"desk", fxWas=!!G("FX.on");
      if(!has) out.notes.push(B.none);
      out.bracket={kind:B.word, has:has, tier:dev, warm:CULLR.warm[dev], rest:CULLR.rest[dev], secs:CULLR.secs, rounds:CULLR.rounds, orders:CULLR.orders.slice()};
      if(B===BRACKETS.cull) out.cull=out.bracket;
      B.views[dev].forEach(function(id){ var v=VIEWS.concat(PLAYED).filter(function(x){ return x.id===id; })[0]; if(!v||!want(id)) return;   /* the gait's view is a played one (8E) */
        /* a played bracket (the gait's): each block plays the clock as the played segment play-half does, from its start; else the view orbits */
        var start=B.played?function(){ apply({t:510, presentation:"watch", mode:"terrain", cam:FIELD}); w.setFollow(true); D.settle(30); w.setSpeed(0.5); w.togglePlay(); }:function(){ apply(v.spec); },
            stop=B.played?function(){ if(G("playing")) w.stopPlay(); w.setSpeed(0.5); }:function(){}, move=function(){ return B.played?null:MOVE.orbit(); };
        if(B.played&&has) then(function(){ w.eval("GAIT.KMH0=GAIT.KMH0||GAIT.KMH"); });
        then(function(){ log(id+" warm-up"); if(has) B.set(w,"A"); start(); return sample(CULLR.warm[dev]*scale,move(),true).then(function(rows){ stop();
          out.segments.push(summarise(id,"warm-up",rows,{cand:"A",note:B.A+", until the device settles (not compared)"})); }); });
        (has?CULLR.orders:["A"]).forEach(function(ord,oi){
          if(oi>0) then(function(){ log(id+" rest"); return wait(w,CULLR.rest[dev]*1000*scale); });
          for(var round=1;round<=(has?CULLR.rounds:1);round++) ord.split("").forEach(function(k,bi){ var r=round;
            then(function(){ log(id+" "+k+" "+ord+" ("+r+")"); if(has) B.set(w,k); start(); if(B.played&&has) D.settle(40);   /* the amplitude eased to its block's */
              return wait(w,300).then(function(){ return sample(CULLR.secs*scale,move(),true); }).then(function(rows){
                var on=has?B.on(G):true; stop(); if(has) B.reset(w);
                out.segments.push(summarise(id,B.word+" "+k+" "+ord.slice(0,2)+" "+r+"."+bi,rows,{cand:k, order:ord, round:r, block:bi, setOn:on, note:k==="A"?B.A:B.B})); }); }); }); });
      });
      then(function(){ if(G("FX.on")!==fxWas) w.setFXEnabled(fxWas); out.bracketVerdict=has?bracketVerdict(out.segments,B):null; if(B===BRACKETS.cull) out.cullVerdict=out.bracketVerdict; });
    }
    /* the final audits' Stage 7, WP-12 (CL-PERF-07): the refresh measured again at the end, the app's loop paused as at the start (a
       display that changed its rate during the run, a phone's Low Power Mode or a laptop's battery saver, shows here) */
    then(function(){ log("refresh again"); app.paused=true; return wait(w,1500).then(function(){ return sample(SECS.idle*scale); }).then(function(rows){ app.paused=false; w.requestRender(2);
      var dt=rows.map(function(r){ return r.dt; }); out.refreshEndMs=dt.length>=20?r1(pct(dt,0.5)):null;
      if(out.refreshEndMs&&out.refreshMs&&Math.abs(out.refreshEndMs-out.refreshMs)>1) out.notes.push("the refresh moved during the run: "+out.refreshMs+" ms at the start, "+out.refreshEndMs+" ms at the end"); }); });
    return seq.then(function(){ pendQ.forEach(function(P){ gl.deleteQuery(P.q); }); pendQ=[]; w.document.removeEventListener("visibilitychange",onVis); w.loop=origLoop; w.renderFrame=origRF; out.finished=new Date().toISOString(); try{ out.wakeLock=o.wakeLock?String(o.wakeLock()):null; }catch(e){ out.wakeLock=null; } out.text=format(out); return out; },
      function(e){ app.paused=false; w.loop=origLoop; w.renderFrame=origRF; S.on=false; w.document.removeEventListener("visibilitychange",onVis);
        try{ figuresHidden(false); }catch(x){} try{ if(!G("FX.on")) w.setFXEnabled(true); }catch(x){}
        try{ renderer.shadowMap.autoUpdate=true; renderer.shadowMap.needsUpdate=true; kitMeshes().forEach(function(m){ if(m._cs!==undefined){ m.castShadow=m._cs; delete m._cs; } });
          if(renderer.getPixelRatio()!==w.pxRatio()){ renderer.setPixelRatio(w.pxRatio()); renderer.setSize(w.innerWidth,w.innerHeight); w.sizeFX(); } }catch(x){} try{ if(G("playing")) w.stopPlay(); w.setSpeed(0.5); }catch(x){}
        throw e; });
  }
  /* the bracketed routes' rule (BRACKETS): per view, every comparison of an inner block with its two neighbours, in both rounds of both orders */
  function cullVerdict(segs){ return bracketVerdict(segs,BRACKETS.cull); }
  function bracketVerdict(segs,BK){
    var by={}, V={};
    segs.forEach(function(s){ if(!s.order) return; var k=s.id+"|"+s.order+"|"+s.round; (by[k]=by[k]||[])[s.block]=s; });
    Object.keys(by).forEach(function(k){ var id=k.split("|")[0], ord=k.split("|")[1], B=by[k], X=V[id]||(V[id]={faster:0, slower:0, neither:0, missing:0, comparisons:[]});
      [1,3,5].forEach(function(i){ var a=B[i-1], b=B[i], c=B[i+1];
        if(!a||!b||!c||a.p50==null||b.p50==null||c.p50==null||a.hidden||b.hidden||c.hidden){ X.missing++; return; }
        var inner=ord[i], hi=b.p50>a.p50&&b.p50>c.p50, lo=b.p50<a.p50&&b.p50<c.p50;
        /* an inner B slower than both As, or an inner A faster than both Bs: A the faster (culling faster; effects off slower) */
        var res=inner==="B"?(hi?"faster":lo?"slower":"neither"):(lo?"faster":hi?"slower":"neither");
        X[res]++; X.comparisons.push(ord+" round "+k.split("|")[2]+" block "+i+": "+[a.p50,b.p50,c.p50].join(" / ")+" ms: "+res); }); });
    Object.keys(V).forEach(function(id){ var X=V[id], n=X.faster+X.slower+X.neither;
      X.verdict=X.missing?"not shown (a block missing or hidden: run again)":n&&X.faster===n?BK.faster:n&&X.slower===n?BK.slower:"not shown"; });
    return V;
  }
  function pad(s,n){ s=String(s==null?"-":s); while(s.length<n) s=" "+s; return s; }
  function format(r){
    var d=r.device||{}, L=[];
    L.push("Austerlitz step 6 frame-time route ("+r.version+"), "+r.started+(r.order==="reverse"?"; the views in reverse order, last to first":""));
    L.push("device: "+d.ua);
    L.push("GPU: "+d.glVendor+" / "+d.glRenderer+"; WebGL2 "+d.webgl2+"; cores "+d.cores+"; memory "+d.memoryGB+" GB");
    L.push("screen "+(d.screen||[]).join("x")+", viewport "+(d.viewport||[]).join("x")+", devicePixelRatio "+d.dpr+", drawn at "+d.pixelRatio+" ("+(d.buffer||[]).join("x")+
      "), lowTier "+d.lowTier+", effects "+d.fx+" (scale "+d.fxScale+"), in a frame "+d.inFrame);
    if(d.load) L.push("load: DOM ready "+d.load.domReadyMs+" ms, load event "+d.load.loadMs+" ms, "+d.load.transferBytes+" bytes transferred");
    L.push("build: "+(r.build?r.build.bytes+" bytes, sha256 "+r.build.sha256:"not read")+"; refresh "+r.refreshMs+" ms (at the end "+(r.refreshEndMs||"-")+"); long frame > "+(r.longMs||"-")+" ms; miss% the share of refreshes that brought no new frame; wake lock "+(r.wakeLock||"not reported"));
    r.notes.forEach(function(n){ L.push("NOTE: "+n); });
    r.segments.forEach(function(s){ if(s.hidden) L.push("NOTE: the page was hidden during "+s.id+" "+s.kind+": its numbers do not stand"); });
    L.push(pad("segment",16)+pad("kind",17)+pad("frames",7)+pad("fps",6)+pad("p50",8)+pad("p95",8)+pad("p99",8)+pad("max",8)+pad("long%",7)+pad("miss%",7)+pad("warm",8)+pad("js50",8)+pad("js95",8)+pad("gpu50",8)+pad("gpu95",8)+pad("calls",6)+pad("tris",9));
    r.segments.forEach(function(s){ L.push(pad(s.id,16)+pad(s.kind,17)+pad(s.frames,7)+pad(s.fps,6)+pad(s.p50,8)+pad(s.p95,8)+pad(s.p99,8)+pad(s.max,8)+pad(s.longPct,7)+pad(s.missedPct,7)+pad(s.warmMax,8)+pad(s.js50,8)+pad(s.js95,8)+pad(s.gpu50,8)+pad(s.gpu95,8)+pad(s.calls,6)+pad(s.tris,9)+
      (s.set?"  density "+s.set.density+", shadow pass "+(s.set.shadowPass?"on":"off")+", figures casting "+s.set.figCast+"/"+s.set.fig+", shown "+s.set.figShown+"/"+s.set.fig:"")); });
    if(r.bracketVerdict) Object.keys(r.bracketVerdict).forEach(function(id){ var X=r.bracketVerdict[id]; L.push((r.route==="fx"?"EFFECTS ":r.route==="gait"?"GAIT ":"CULLING ")+id+": "+X.verdict+" ("+X.faster+" comparisons with A the faster, "+X.slower+" with A the slower, "+X.neither+" neither, "+X.missing+" missing)"); });
    L.push("AUS_PERF_JSON "+JSON.stringify(r,function(k,v){ return k==="text"?undefined:v; }));
    return L.join("\n");
  }
  var API={run:run, format:format, VERSION:VERSION, PHONE_VERSION:PHONE_VERSION, PHONE:PHONE, CULL_VERSION:CULL_VERSION, FX_VERSION:FX_VERSION, GAIT_VERSION:GAIT_VERSION, CULLR:CULLR, BRACKETS:BRACKETS, cullVerdict:cullVerdict, bracketVerdict:bracketVerdict, VIEWS:VIEWS, DIAG:DIAG, PLAYED:PLAYED, SECS:SECS, last:null};
  API.refreshStats=refreshStats;   /* WP-12: for route-check.js --unit */
  API.routePlan=routePlan;         /* the order, for the same */
  root.AUS_PERF=API;
  /* pasted into the console of the build's own page: run there at once */
  if(root.AUSTERLITZ_DEBUG&&root.AUSTERLITZ_DEBUG.applyCase&&!root.AUS_PERF_NO_AUTORUN){
    console.log("AUS_PERF: running the route (about 3 minutes); keep this tab in front, the screen on, and do not touch the page");
    run(root,{log:function(m){ console.log("AUS_PERF: "+m); }}).then(function(r){ API.last=r; console.log(r.text); console.log("AUS_PERF: done; copy(AUS_PERF.last.text) copies the report"); },
      function(e){ console.error("AUS_PERF failed:",e); });
  }
})(typeof window!=="undefined"?window:this);

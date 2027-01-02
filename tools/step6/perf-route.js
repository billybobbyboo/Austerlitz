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
     map's included);
   - after the segments, since version 6, what each of four parts of a frame costs in each view: the shadow map, the ground, the rest of the
     world and the effects (PARTS below; the report's "parts"). No field above changed its name or its meaning.
   The developer readout's "frames drawn/s" (the ` key) is not a frame rate: the app renders on demand and idles; it is not used. */
(function(root){
  "use strict";
  var VERSION="step6-perf-route 6";   /* 6: the four parts of a frame (PARTS, below) in a field of their own, "parts"; 4: the final audits' Stage 7, WP-12 (CL-PERF-03, -05, -07; below); 5: the December 2026 audit's PR 2: the order (routePlan) */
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

  /* Version 6, the picture's own track (docs/ui-ux-audit-2026-12-31-dcf01b4/GRAPHICS.md, PR 17, step 1; docs/pr17-measure/README.md): what each part
     of a frame costs, so that the track can be held to its one budget. Four parts, told apart from outside the page by wrapping what every
     draw goes through (three r128's renderBufferDirect and shadowMap.render, the page's gdepthPass and pass), for the length of one block and no longer:
     - shadow: drawing the shadow map (its clear and every mesh that casts). Reading it is in the shaders of what it falls on;
     - ground: the field and the apron round it, and the ground's own depth, drawn a second time for the overlays (gdepthPass; "depth", of which);
     - world: every other draw: sky, water, roads, woods, buildings, troops, smoke, overlays, map symbols, and the clears of the picture itself;
     - fx: the seven passes over the finished picture (pass).
     Two methods, and the report says which one it used and why:
     - "timer", where the browser offers the graphics card's timer: of every four frames drawn as a visitor's are, two are timed whole by one query and two are cut into
       the parts by one query after another (one query may run at a time, so a frame cannot be both). Milliseconds of the card's own time;
     - "switch", where it does not (Safari): after each frame of the page, the same frame is drawn again whole, without each part in turn, without all four, and whole
       again, each to its last pixel (one pixel read back), so that a screen that waits for its refresh cannot hide a cost. A part's cost is
       the whole less the frame without it: milliseconds of script and card together. What is left with all four off ("rest") is the script, the
       clears, the wait, and one plain copy of the picture to the screen, which stands in for the effects when they are off.
       The order of the middle frames turns round from one cycle to the next, and a cycle ends on the whole frame, so nobody sees a part missing.
     Each view is measured as it moves (orbit, pan, look): a moving frame draws the ground's depth, a still one keeps it. Play is not measured in parts.
     A time is the mean of the middle eight tenths of its frames (mid): a mean, because parts have to add up and medians do not, and because Safari's clock ticks in
     whole milliseconds, which a median cannot see past.
     The sum: the parts, and the rest where there is one, against the whole frame, which was timed on frames of its own. They must agree within a tenth of the
     whole frame, or 0.5 ms where that is more (tolPct, tolMs). A tenth, because the parts are there to hold the track to "at most 10% more" and a table that loses more than that cannot say who used
     it; 0.5 ms, half the one limit in milliseconds this project has put on a frame (the December plan's PR 2: 1 ms). The draw calls and triangles of
     one frame must add up exactly, a part that draws must have been measured, and a part switched off must have taken its own draw calls and no others with it: a sum in
     time alone would let a part smaller than the tolerance go missing. Design values, stated before any device ran them; the secs and the least counts too */
  var PARTS={version:"parts 1", names:["shadow","ground","world","fx"], secs:6, tolPct:10, tolMs:0.5, least:{timer:8, cycles:3}, giveUp:300, pattern:[false,true,true,false]};
  /* the mean of the middle eight tenths; by: the order taken from another list (the split frames are kept or dropped whole, by their sum) */
  function mid(a,by){ var n=a.length; if(!n) return null; var ix=a.map(function(x,i){ return i; }), b=by||a; ix.sort(function(x,y){ return b[x]-b[y]; });
    var c=Math.floor(n*0.1); ix=ix.slice(c,n-c); return ix.reduce(function(s,i){ return s+a[i]; },0)/ix.length; }
  /* a view's times (ms) from its raw ones (hundredths of a ms), by method: what the report prints and a reader can work out again */
  function partsTimes(method,raw){
    var h=function(a){ return (a||[]).map(function(x){ return x/100; }); }, o={whole:mid(h(raw.whole))};
    if(method==="timer"){ var P={}; PARTS.names.concat("depth").forEach(function(k){ P[k]=h(raw[k]); });
      var sum=P.world.map(function(x,i){ return PARTS.names.reduce(function(s,k){ return s+P[k][i]; },0); });
      Object.keys(P).forEach(function(k){ o[k]=mid(P[k],sum); }); o.rest=0;
    } else { PARTS.names.forEach(function(k){ o[k]=raw[k]&&raw[k].length?o.whole-mid(h(raw[k])):0; }); o.rest=mid(h(raw.none)); }
    o.sum=PARTS.names.reduce(function(s,k){ return s+o[k]; },o.rest); o.left=o.whole-o.sum; o.tol=Math.max(PARTS.tolMs,o.whole*PARTS.tolPct/100);
    return o;
  }
  /* why a view's parts do not add up, or nothing */
  function partsFault(method,v){
    var t=partsTimes(method,v.raw), n=v.counts, bad=[], lack=method==="timer"?Math.min(v.raw.whole.length,v.raw.world.length)<PARTS.least.timer:v.cycles<PARTS.least.cycles;
    if(v.hidden) bad.push("the page was hidden"); if(lack) bad.push("too few frames");
    if(!(Math.abs(t.left)<=t.tol)) bad.push("the parts miss the whole frame by "+r2(t.left)+" ms, more than "+r2(t.tol));
    PARTS.names.forEach(function(k){ var a=v.raw[k]; if(n[k][0]&&!a.some(function(x){ return x>0; })) bad.push("the "+k+" draws and was never measured");
      if(n.own&&n.own[k][0]-(k==="fx"&&n.own.fx[0]?1:0)!==n[k][0]) bad.push("with the "+k+" off "+n[k][0]+" draw calls went, of its "+n.own[k][0]); });
    [0,1].forEach(function(i){ var s=PARTS.names.concat("rest").reduce(function(a,k){ return a+n[k][i]; },0); if(s!==n.whole[i]) bad.push("the parts hold "+s+" of the frame's "+n.whole[i]+(i?" triangles":" draw calls")); });
    return bad;
  }
  function r2(v){ return v==null?null:Math.round(v*100)/100; }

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
    w.loop=function(){ if(app.paused){ w.requestAnimationFrame(w.loop); app.js=0; return; } var t=w.performance.now(); origLoop(); app.js=w.performance.now()-t; if(PT&&PT.after&&app.drew) PT.after(); };
    /* the GPU's own time per drawn frame where the browser offers WebGL2's timer query (EXT_disjoint_timer_query_webgl2; whether a browser offers it is reported, not assumed):
       one TIME_ELAPSED query round renderFrame(), read back when available; a disjoint (a GPU reset or clock change) discards the frame's */
    var gl=renderer.getContext(), TQ=null;
    try{ if(renderer.capabilities.isWebGL2) TQ=gl.getExtension("EXT_disjoint_timer_query_webgl2"); }catch(e){ TQ=null; }
    var pendQ=[];
    var PT=null;   /* version 6: the block that measures the parts while it runs, else null */
    w.renderFrame=function(){ var q=null; if(PT){ if(PT.frame) PT.frame(); else origRF(); app.drew=true; return; }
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
      S.last=ts; app.drew=false; if(PT){ if(PT.poll) PT.poll(); } else pollQ();
      if(S.step) S.step((ts-S.t0)/1000);
      if(S.keep) w.requestRender(2);   /* the view kept drawing every frame */
    }
    /* the page hidden during a segment (a lock screen, a notification, another tab): the segment is flagged, its frames do not stand */
    function onVis(){ if(w.document.visibilityState!=="visible") S.hidden=true; }
    w.document.addEventListener("visibilitychange",onVis);
    function sample(secs,step,keep,more){   /* more(): still too little after secs (the parts on a slow machine): go on until there is enough, five minutes at most, and not once the page was hidden */
      return new Promise(function(res){
        S.hidden=w.document.visibilityState!=="visible";
        var gen=++S.gen;
        S.rows=[]; S.gpu=[]; S.last=0; S.step=step||null; S.keep=!!keep; S.on=true; S.c0=null; S.c1=null;
        w.requestAnimationFrame(function(ts){ if(gen!==S.gen) return; S.t0=ts; S.last=0; w.requestAnimationFrame(function(t){ tick(t,gen); }); });
        var t1=w.performance.now()+300000; w.setTimeout(function end(){ if(more&&more()&&!S.hidden&&w.performance.now()<t1) return w.setTimeout(end,100); S.on=false; S.step=null; S.keep=false; var r=S.rows.slice(); r.gpu=S.gpu.slice(); r.hidden=S.hidden; r.c0=S.c0; r.c1=S.c1; res(r); }, secs*1000+100);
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
    if(o.phone) out.route="phone"; if(BR) out.route=BR.word; if(o.partsOnly&&!BR&&!o.phone) out.route="parts";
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
    if(BR) bracketRoute(BR); else if(o.phone) phoneRoute(); else if(!o.partsOnly) routePlan(!!o.reverse).forEach(function(x){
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
    if(!BR&&!o.phone&&o.parts!=="off") partsRoute();
    /* ---- version 6: the four parts of a frame (PARTS above) ---- */
    function partsRoute(){
      var ask=o.parts==="timer"||o.parts==="switch"?o.parts:null, views=VIEWS.filter(function(v){ return want(v.id); }); if(o.reverse) views.reverse();
      if(!views.length) return;
      var P=out.parts={version:PARTS.version, method:TQ&&ask!=="switch"?"timer":"switch", why:null, tolPct:PARTS.tolPct, tolMs:PARTS.tolMs, views:[]};
      P.why=P.method==="timer"?"this browser offers the graphics card's timer (EXT_disjoint_timer_query_webgl2)":TQ?"the timer is offered; the comparison was asked for (parts=switch)":"this browser offers no timer for the graphics card";
      if(ask==="timer"&&!TQ) out.notes.push("parts=timer was asked for, but this browser offers no timer: the parts are compared by switching");
      var copy=new THREE.ShaderMaterial({uniforms:{t:{value:null}}, vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position,1.0); }",
        fragmentShader:"uniform sampler2D t; varying vec2 v; void main(){ gl_FragColor=texture2D(t,v); }", depthTest:false, depthWrite:false});
      views.forEach(function(v){
        then(function(){ log(v.id+" parts"); return partsView(v,P.method); });
        then(function(){ var V=P.views[P.views.length-1];   /* a timer that is offered and never answers */
          if(P.views.length===1&&P.method==="timer"&&!V.raw.whole.length&&!V.raw.world.length){ P.views.pop(); P.method="switch"; P.why="the graphics card's timer is offered but gave no answer"; return partsView(v,P.method); } });
      });
      then(function(){ copy.dispose(); });
      function partsView(v,method){
        apply(v.spec);
        var H=partsHooks(copy), T=method==="timer"?timed():switched();
        PT=H.st; PT.undo=H.undo; PT.frame=T.frame; PT.after=T.after; PT.poll=T.poll;
        return wait(w,300).then(function(){ return sample(PARTS.secs*scale,MOVE[v.move](),true,T.more); }).then(function(rows){
          PT=null; H.undo(); var R=T.done(); w.requestRender(3);
          P.views.push(Object.assign({id:v.id, move:v.move, hidden:!!rows.hidden},R)); });
        /* the card's timer: of every four drawn frames two whole, two cut (W S S W, so that nothing the page does every second frame falls on one kind alone) */
        function timed(){
          var st=H.st, i=0, pend=[], ok=[], ns={}, min=Infinity, last=null, thin=Math.max(1,Math.round(1000/60/refresh));   /* on a screen faster than 60 Hz every second (third, ...) four, so that the report stays short enough to paste */
          function frame(){
            var g=(i>>2)%thin, cut=PARTS.pattern[i++%4], F={cut:cut, t:w.performance.now(), q:[]};
            if(g||pend.length>=12){ origRF(); return; }   /* (12 frames waiting: the card is far behind, and this one is not timed) */
            H.start(); if(cut) st.cut=F; else { var q=gl.createQuery(); gl.beginQuery(TQ.TIME_ELAPSED_EXT,q); F.q.push(["whole",q]); }
            try{ origRF(); } finally{ if(cut) H.stop(); else gl.endQuery(TQ.TIME_ELAPSED_EXT); st.cut=null; F.n=H.counts(); pend.push(F); }
          }
          function poll(){
            var off=gl.getParameter(TQ.GPU_DISJOINT_EXT);
            while(pend.length&&(off||gl.getQueryParameter(pend[0].q[pend[0].q.length-1][1],gl.QUERY_RESULT_AVAILABLE))){ var F=pend.shift(), sum={};
              F.q.forEach(function(x){ if(!off){ var r=gl.getQueryParameter(x[1],gl.QUERY_RESULT); ns[r]=1; sum[x[0]]=(sum[x[0]]||0)+r; } gl.deleteQuery(x[1]); });
              if(!off&&S.on&&F.t-S.t0>=SECS.warm*1000) ok.push({cut:F.cut, ms:sum, n:F.n, q:F.q.length}); }
          }
          function kinds(c){ return ok.filter(function(F){ return F.cut===c; }); }
          return {frame:frame, poll:poll, more:function(){ return Math.min(kinds(true).length,kinds(false).length)<PARTS.least.timer&&!(i>=PARTS.giveUp&&!ok.length); },
            done:function(){
              pend.forEach(function(F){ F.q.forEach(function(x){ gl.deleteQuery(x[1]); }); });
              var W=kinds(false), C=kinds(true), h=function(F,k){ return Math.round((F.ms[k]||0)/1e4); }, raw={whole:W.map(function(F){ return h(F,"whole"); })};
              raw.depth=C.map(function(F){ return h(F,"depth"); }); raw.ground=C.map(function(F){ return h(F,"ground")+h(F,"depth"); });
              ["shadow","world","fx"].forEach(function(k){ raw[k]=C.map(function(F){ return h(F,k); }); });
              /* the timer's own step: the least difference between two results (ns), so that a reader sees how fine it reads */
              Object.keys(ns).map(Number).sort(function(a,b){ return a-b; }).forEach(function(x){ if(last!=null&&x>last) min=Math.min(min,x-last); last=x; });
              var M=C[C.length>>1], n=M?{whole:M.n.total, shadow:M.n.shadow, ground:[M.n.ground[0]+M.n.depth[0],M.n.ground[1]+M.n.depth[1]], depth:M.n.depth, world:M.n.world, fx:M.n.fx, rest:[0,0]}:null;
              return {queries:M?M.q:null, stepNs:isFinite(min)?min:null, counts:n||H.none(), raw:raw}; }};
        }
        /* no timer: the frame just drawn drawn again, whole and with one part switched off at a time, each to its last pixel */
        function switched(){
          var st=H.st, px=new Uint8Array(4), cycles=0, raw={whole:[],shadow:[],ground:[],world:[],fx:[],none:[]}, seen=[];
          var casts=!!G("sun&&sun.castShadow&&renderer.shadowMap.enabled"), order=PARTS.names.filter(function(k){ return k==="shadow"?casts:k==="fx"?!!G("FX.on"):true; }).concat("none");
          function pixel(){ renderer.setRenderTarget(null); gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px); }
          function one(k){ H.start(); H.off(k); var t=w.performance.now(); try{ origRF(); pixel(); } finally{ H.off(null); } t=w.performance.now()-t; return [t,H.counts()]; }
          function after(){
            if(!S.on) return;
            pixel();   /* the page's own frame, just drawn, finished first */
            var got=[["whole",one(null)]]; (cycles%2?order.slice().reverse():order).forEach(function(k){ got.push([k,one(k)]); }); got.push(["whole",one(null)]);
            if(cycles++===0) return;   /* the first one compiles and uploads */
            var c={own:got[0][1][1]}; got.forEach(function(x){ raw[x[0]].push(Math.round(x[1][0]*100)); c[x[0]]=x[1][1].total; }); seen.push(c);
          }
          return {after:after, more:function(){ return seen.length<PARTS.least.cycles; },
            done:function(){ var c=seen[seen.length>>1], n=H.none(); if(c){ n.whole=c.whole; n.rest=c.none; n.depth=c.own.depth; n.own={shadow:c.own.shadow, ground:[c.own.ground[0]+c.own.depth[0],c.own.ground[1]+c.own.depth[1]], world:c.own.world, fx:c.own.fx}; PARTS.names.forEach(function(k){ if(c[k]) n[k]=[c.whole[0]-c[k][0],c.whole[1]-c[k][1]]; }); }
              return {cycles:seen.length, drawn:order.slice(0,-1), counts:n, raw:raw}; }};
        }
      }
      /* the wrappers that tell the parts apart: every draw counted under its part, cut into queries while st.cut is set, left out while its part is off */
      function partsHooks(copy){
        var sm=renderer.shadowMap, rbd=renderer.renderBufferDirect, smr=sm.render, ps=w.pass, gd=w.gdepthPass, ri=renderer.info.render, GD=G("GDEPTH"), FXo=G("FX");
        var ground=[G("groundMesh"),G("apronMesh")], cur="world", qk=null, off={}, N=null, st={cut:null};
        function none(){ return {shadow:[0,0], ground:[0,0], depth:[0,0], world:[0,0], fx:[0,0], rest:[0,0], whole:[0,0]}; }
        function stop(){ if(qk!==null){ gl.endQuery(TQ.TIME_ELAPSED_EXT); qk=null; } }
        function enter(k){ cur=k; if(!st.cut||k===qk) return; stop(); var q=gl.createQuery(); gl.beginQuery(TQ.TIME_ELAPSED_EXT,q); st.cut.q.push([k,q]); qk=k; }
        sm.render=function(lights,sc,cam){
          if(!(sm.enabled&&(sm.autoUpdate||sm.needsUpdate)&&lights.length)) return smr.call(sm,lights,sc,cam);   /* three returns at once: no map drawn */
          if(off.shadow) return; enter("shadow"); smr.call(sm,lights,sc,cam); enter("world"); };
        w.gdepthPass=function(a,b){ if(off.ground){ GD.u.uGroundOn.value=0; return false; } enter("depth"); var r=gd(a,b); enter("world"); return r; };
        w.pass=function(mat,target){
          if(off.fx){ if(target) return; copy.uniforms.t.value=FXo.rtScene.texture; cur="rest"; ps(copy,null); cur="world"; return; }
          enter("fx"); ps(mat,target); cur="world"; };   /* the next pass goes on in the same query; the next draw of the world ends it */
        renderer.renderBufferDirect=function(cam,sc,geo,mat,obj,grp){
          var k=cur; if(k==="world"){ if(ground.indexOf(obj)>=0) k="ground"; if(off[k]) return; enter(k); cur="world"; }
          var c=ri.calls, t=ri.triangles; rbd.call(renderer,cam,sc,geo,mat,obj,grp); if(N){ N[k][0]+=ri.calls-c; N[k][1]+=ri.triangles-t; } };
        return {st:st, none:none, stop:stop,
          start:function(){ N=none(); cur="world"; GD.key=null; },   /* the ground's depth drawn again, as in any frame whose eye has moved */
          off:function(k){ off={}; if(k==="none") PARTS.names.forEach(function(x){ off[x]=true; }); else if(k) off[k]=true; },
          counts:function(){ var n=N; n.total=[ri.calls,ri.triangles]; N=null; return n; },
          undo:function(){ sm.render=smr; w.gdepthPass=gd; w.pass=ps; renderer.renderBufferDirect=rbd; }};
      }
    }
    /* the final audits' Stage 7, WP-12 (CL-PERF-07): the refresh measured again at the end, the app's loop paused as at the start (a
       display that changed its rate during the run, a phone's Low Power Mode or a laptop's battery saver, shows here) */
    then(function(){ log("refresh again"); app.paused=true; return wait(w,1500).then(function(){ return sample(SECS.idle*scale); }).then(function(rows){ app.paused=false; w.requestRender(2);
      var dt=rows.map(function(r){ return r.dt; }); out.refreshEndMs=dt.length>=20?r1(pct(dt,0.5)):null;
      if(out.refreshEndMs&&out.refreshMs&&Math.abs(out.refreshEndMs-out.refreshMs)>1) out.notes.push("the refresh moved during the run: "+out.refreshMs+" ms at the start, "+out.refreshEndMs+" ms at the end"); }); });
    return seq.then(function(){ pendQ.forEach(function(P){ gl.deleteQuery(P.q); }); pendQ=[]; w.document.removeEventListener("visibilitychange",onVis); w.loop=origLoop; w.renderFrame=origRF; out.finished=new Date().toISOString(); try{ out.wakeLock=o.wakeLock?String(o.wakeLock()):null; }catch(e){ out.wakeLock=null; } out.text=format(out); return out; },
      function(e){ app.paused=false; if(PT&&PT.undo) PT.undo(); PT=null; w.loop=origLoop; w.renderFrame=origRF; S.on=false; w.document.removeEventListener("visibilitychange",onVis);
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
  /* version 6: the parts as the report prints them (an older report has none, and prints as it did) */
  function partsLines(P){
    var L=["PARTS of a frame, in ms, by "+(P.method==="timer"?"the graphics card's own timer: the card's time alone":"switching one part off at a time: script and card together, to the last pixel")+" ("+P.why+")",
      pad("view",16)+pad("moved",7)+["whole","shadow","ground","(depth)","world","effects","rest","left","frames"].map(function(x){ return pad(x,9); }).join("")+"  the parts add up"];
    P.views.forEach(function(v){ var t=partsTimes(P.method,v.raw), bad=partsFault(P.method,v), f=function(x){ return pad(x==null||isNaN(x)?"-":x.toFixed(2),9); };
      L.push(pad(v.id,16)+pad(v.move,7)+f(t.whole)+f(t.shadow)+f(t.ground)+f(t.depth)+f(t.world)+f(t.fx)+f(P.method==="timer"?null:t.rest)+f(t.left)+pad(P.method==="timer"?v.raw.whole.length+"+"+v.raw.world.length:v.cycles,9)+"  "+(bad.length?"NO: "+bad.join("; "):"yes")); });
    return L;
  }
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
    if(r.parts) partsLines(r.parts).forEach(function(x){ L.push(x); });
    L.push("AUS_PERF_JSON "+JSON.stringify(r,function(k,v){ return k==="text"?undefined:v; }));
    return L.join("\n");
  }
  var API={run:run, format:format, VERSION:VERSION, PHONE_VERSION:PHONE_VERSION, PHONE:PHONE, CULL_VERSION:CULL_VERSION, FX_VERSION:FX_VERSION, GAIT_VERSION:GAIT_VERSION, CULLR:CULLR, BRACKETS:BRACKETS, cullVerdict:cullVerdict, bracketVerdict:bracketVerdict, VIEWS:VIEWS, DIAG:DIAG, PLAYED:PLAYED, SECS:SECS, last:null};
  API.refreshStats=refreshStats;   /* WP-12: for route-check.js --unit */
  API.routePlan=routePlan;         /* the order, for the same */
  API.PARTS=PARTS; API.partsTimes=partsTimes; API.partsFault=partsFault;   /* version 6: for the reader (tools/post-audit/device-read.js --parts) */
  root.AUS_PERF=API;
  /* pasted into the console of the build's own page: run there at once */
  if(root.AUSTERLITZ_DEBUG&&root.AUSTERLITZ_DEBUG.applyCase&&!root.AUS_PERF_NO_AUTORUN){
    console.log("AUS_PERF: running the route (about 4 minutes); keep this tab in front, the screen on, and do not touch the page");
    run(root,{log:function(m){ console.log("AUS_PERF: "+m); }}).then(function(r){ API.last=r; console.log(r.text); console.log("AUS_PERF: done; copy(AUS_PERF.last.text) copies the report"); },
      function(e){ console.error("AUS_PERF failed:",e); });
  }
})(typeof window!=="undefined"?window:this);

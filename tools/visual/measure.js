/* In-page driver and measurements for the Stage 0 harness. Uses the application's own globals,
   so the same measurements run against the pre-Stage-0 build and later builds. Independent of
   the code under test where it matters: the ground surface is read from the ground mesh's own
   vertex buffer, not from any helper in the app. */
(function(){
  var V=THREE.Vector3, M4=THREE.Matrix4;
  var D=function(){ return window.AUSTERLITZ_DEBUG||null; };
  function effVisible(o){ while(o){ if(!o.visible) return false; o=o.parent; } return true; }

  /* ---- the rendered ground: the triangles of the terrain mesh as drawn ---- */
  var SW=360/280, SH=310/240;
  /* the ground the app means to draw: the display height since Stage 2B, the model height before it */
  function drawnH(x,z){ return (typeof displayHeight==="function")?displayHeight(x,z):height(x,z); }
  function rg(x,z){
    var P=groundMesh.geometry.attributes.position.array;
    var fx=(x+180)/SW, fz=(z+155)/SH;
    if(fx<0||fz<0||fx>280||fz>240) return drawnH(x,z);
    var ix=Math.min(279,Math.floor(fx)), iz=Math.min(239,Math.floor(fz)), u=fx-ix, v=fz-iz;
    var o0=(iz*280+ix)*18, o1=o0+9;
    var ha=P[o0+1], hb=P[o0+4], hd=P[o0+7], hc=P[o1+4];
    return (u+v<=1) ? ha+u*(hd-ha)+v*(hb-ha) : hc+(1-u)*(hb-hc)+(1-v)*(hd-hc);
  }
  function groundMax(x,z,r){
    var m=rg(x,z);
    for(var k=0;k<8;k++){ var a=k/8*Math.PI*2; m=Math.max(m,rg(x+Math.cos(a)*r,z+Math.sin(a)*r)); }
    return m;
  }
  function selfCheckGround(){
    var worst=0;
    for(var i=0;i<200;i++){
      var ix=(i*37)%280, iz=(i*53)%240, x=-180+ix*SW, z=-155+iz*SH;
      worst=Math.max(worst,Math.abs(rg(x,z)-drawnH(x,z)));
    }
    return worst;
  }

  /* ---- drive the app into a case ---- */
  function aimOf(spec){
    var mp=spec.aim.map;
    if(typeof mp==="string") mp=posNow(mp);
    var w=W(mp[0],mp[1]), ty=height(w[0],w[1]);
    var d=new V(spec.aim.dir[0],spec.aim.dir[1],spec.aim.dir[2]).normalize().multiplyScalar(spec.aim.r);
    return [w[0]+d.x,ty+d.y,w[1]+d.z, w[0],ty,w[1]];
  }
  function apply(spec){
    var dbg=D();
    if(spec.factor==="model") spec=Object.assign({},spec,{factor:GEOREF.EXAG});
    /* roadmap step 1 (T-6): any glide applyCase began (eyeEnter's) finished, then the camera snapshot the case's state is held to
       (thresholds.js expectState: the camera after the harness's own settling within CAM_TOL of it) */
    if(dbg&&dbg.applyCase){ var ok=dbg.applyCase(spec, aimOf); if(dbg.settle) dbg.settle(1,true); window.__applied=camState(); return ok; }
    /* pre-Stage-0 build: set the same state through its globals */
    var fr=document.getElementById("firstrun"); if(fr) fr.hidden=true;
    if(typeof stopPlay==="function") stopPlay();
    if(typeof tourStep!=="undefined"&&tourStep>=0) exitTour();
    setPresentation(spec.presentation||"study");
    if(mode!==(spec.mode||"terrain")) setMode(spec.mode||"terrain");
    setClock(spec.t,{instant:true,force:true,camera:false});
    select(null,null);
    if(spec.select) select(spec.select[0],spec.select[1]);
    var c=spec.cam||aimOf(spec);
    freeCam=true; tween=null;
    camera.position.set(c[0],c[1],c[2]); orbitTarget.set(c[3],c[4],c[5]); camera.lookAt(orbitTarget);
    window.__applied=camState();
    return true;
  }

  /* ---- roadmap step 1 (T-6): the state a case stands in, and (T-5) what the build has ---- */
  function g(f,d){ try{ var v=f(); return v===undefined?d:v; }catch(e){ return d; } }
  /* the camera: on the paper map the plan camera's centre and scale, on the landscape the eye and the orbit target */
  function camState(){
    if(g(function(){ return mode; },null)==="staff"&&typeof MAPCAM!=="undefined"){ var q=MAPCAM.state(); return {kind:"map",x:q.x,z:q.z,wpp:q.wpp}; }
    var L=(typeof landCam!=="undefined"&&landCam)?landCam:camera;
    return {kind:"land",pos:L.position.toArray(),tgt:orbitTarget.toArray()};
  }
  /* where the case's cam or aim puts the camera, [eye x, y, z, target x, y, z] (reframing and the floor move only the heights) */
  function wantCam(spec){ return spec.cam||aimOf(spec); }
  function state(spec){
    spec=spec||{};
    var land=g(function(){ return mode; },null)!=="staff", aimErr=null, paperFocus=null;
    /* on the landscape: a case with a cam or an aim, not the Overview (fitted into the free rectangle, Stage 3D), not the eye level (it stands at
       the headquarters, 5E), not the interaction case (real input moves it on purpose), not a fresh page */
    if(land&&!spec.fresh&&!spec.eye&&!spec.interact&&(spec.cam||spec.aim)&&!(spec.cam&&typeof isOverview==="function"&&isOverview(spec.cam))){
      var c=wantCam(spec), L=(typeof landCam!=="undefined"&&landCam)?landCam:camera;
      aimErr=+Math.max(Math.abs(L.position.x-c[0]),Math.abs(L.position.z-c[2]),Math.abs(orbitTarget.x-c[3]),Math.abs(orbitTarget.z-c[5])).toFixed(6); }
    /* on the paper map: a case centred on a cam or an aim (not framed): the point at the free rectangle's centre (px) */
    if(!land&&!spec.fresh&&spec.paper!=="frame"&&(spec.cam||spec.aim)&&typeof MAPCAM!=="undefined"&&MAPCAM.toScreen){
      var c2=wantCam(spec), p=MAPCAM.toScreen(c2[3],c2[5]), fr=MAPCAM.freeRect();
      paperFocus=+Math.hypot(p[0]-(fr[0]+fr[2])/2,p[1]-(fr[1]+fr[3])/2).toFixed(3); }
    return {clock:g(function(){ return clock; },null), presentation:g(function(){ return presentation; },null), mode:g(function(){ return mode; },null),
      factor:g(function(){ return DISPLAY.factor; },null), defaultFactor:g(function(){ return DISPLAY.defaultFactor; },null), exag:g(function(){ return GEOREF.EXAG; },null),
      selection:g(function(){ return selection?selection.kind+":"+selection.id:null; },null), commandView:g(function(){ return commandView; },null),
      plan:g(function(){ return planSide; },null), eye:g(function(){ return EYE.on; },null), tour:g(function(){ return tourStep; },null),
      opening:g(function(){ return OPENING.on; },null), openingPlay:g(function(){ return !!OPENING.play; },null), firstRun:g(function(){ return firstRunOpen; },null),
      playing:g(function(){ return playing; },null), freeCam:g(function(){ return freeCam; },null), tween:g(function(){ return !!tween; },null),
      cam:camState(), applied:window.__applied||null, aimErr:aimErr, paperFocus:paperFocus,
      layers:g(function(){ return {confidence:layerOn.confidence, routes:layerOn.routes, skeleton:layerOn.skeleton}; },{}),
      confNone:g(function(){ return !!CONF.none; },null), skelDay:g(function(){ return !!SKEL.day; },null),
      viewport:[window.innerWidth,window.innerHeight],
      /* roadmap step 6 item 3 Part B (the review's item 5): the phone layout's state, which a phone case asks for (thresholds.js expectState) */
      phone:g(function(){ return {on:PHONE, menu:menuOpen(), sheet:dsheetOpen(), layers:!document.getElementById("layerpop").hidden,
        drawer:document.body.classList.contains("drawer-open"), rail:!document.body.classList.contains("rail-hidden")}; },null),
      /* the vertex layout rg() reads: 280 x 240 cells, two triangles each, 18 floats */
      groundLayout:g(function(){ return groundMesh.geometry.attributes.position.array.length===280*240*18&&!groundMesh.geometry.index; },false)};
  }
  /* read-only: what the build has (thresholds.js REQUIRED_FEATURES); safe on any build */
  function features(){
    var d=D()||{};
    return {LANDCAM:typeof LANDCAM!=="undefined", syncViewOffset:typeof syncViewOffset==="function", displayHeight:typeof displayHeight==="function",
      ML:hasLayer(), MAPCAM:typeof MAPCAM!=="undefined", OPENING:typeof OPENING!=="undefined", CONF:typeof CONF!=="undefined",
      ROUTES:typeof ROUTES!=="undefined", SKEL:typeof SKEL!=="undefined", EYE:typeof EYE!=="undefined", frButtons:typeof frButtons==="function",
      timelineRow:!!document.getElementById("tb-vm"), nowTab:!!document.getElementById("tab-now"), DWELL:typeof DWELL!=="undefined",
      KEYS:typeof KEYS!=="undefined", SUN_DAY:typeof SUN_DAY!=="undefined", ATMO:typeof ATMO!=="undefined", SMOKE:typeof SMOKE!=="undefined",
      settle:!!d.settle, applyCase:!!d.applyCase, selfTest:!!d.selfTest, SHORTCUTS:typeof SHORTCUTS!=="undefined", TIPS:typeof tipSync==="function",
      MLS:typeof MLS!=="undefined"&&typeof mlStabBegin==="function", CULL:typeof CULL!=="undefined"&&typeof setCull==="function", ANIM:typeof ANIM!=="undefined"&&typeof animHook==="function",
      MLT:typeof MLT!=="undefined"&&typeof mlSurface==="function"&&typeof mlTierPrep==="function",   /* UI/UX roadmap step 2: the Landscape's label tiers (they supersede 8I's far plate) */
      TOAST:typeof toastRelayout==="function",   /* Stage 8, the follow-up 8I */
      UX1:typeof showKeyFromCard==="function"&&typeof evPickOpen==="function"&&typeof fitPhaseLabels==="function",   /* UI/UX roadmap step 1 */
      UX3:typeof followProfile==="function"&&typeof followFlow==="function",
      UX4:!!document.querySelector("#fr-key .fr-row")&&!!document.querySelector('#lg-rows [data-lg="grade-a"]'),
      UX5:typeof plateSync==="function"&&!!document.getElementById("neatline")};   /* UI/UX roadmap step 4: the first frame (UA-03, UA-04) */   /* UI/UX roadmap step 3: Follow fitted to the action, the seeks keeping the eye */
  }

  /* ---- roadmap step 1 (T-1): an app canvas's pixels are read through a canvas the harness owns ----
     getImageData on a canvas the app created (a sprite's texture) read it again at every case, and Chromium warned at each read after the first
     ("Canvas2D: Multiple readback operations ..."); asking the app's canvas for {willReadFrequently:true} returns its existing context, so the
     option would be ignored. The canvas is copied same-size at integer offsets, so alpha and opaque colour come back exactly */
  var _rb=null;
  function readCanvas(src){
    if(!_rb) _rb=document.createElement("canvas");
    _rb.width=src.width; _rb.height=src.height;
    var x=_rb.getContext("2d",{willReadFrequently:true}); x.clearRect(0,0,src.width,src.height); x.drawImage(src,0,0);
    return x.getImageData(0,0,src.width,src.height).data;
  }

  /* ---- sprites on screen ---- */
  var inkCache=new WeakMap();
  function inkBox(tex){
    if(!tex||!tex.image||!tex.image.getContext) return [0,0,1,1];
    var cv=tex.image; if(inkCache.has(cv)) return inkCache.get(cv);
    var w=cv.width,h=cv.height,d=readCanvas(cv);
    var x0=w,y0=h,x1=-1,y1=-1;
    for(var y=0;y<h;y++) for(var x=0;x<w;x++){ if(d[(y*w+x)*4+3]>24){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } }
    var r = x1<0 ? [0.5,0.5,0.5,0.5] : [x0/w,y0/h,(x1+1)/w,(y1+1)/h];
    inkCache.set(cv,r); return r;
  }
  function rectOfSprite(sp){
    var cam=camera, W0=window.innerWidth, H0=window.innerHeight;
    var p=sp.getWorldPosition(new V()), v=p.clone().applyMatrix4(cam.matrixWorldInverse);
    if(v.z>-cam.near) return null;
    var ndc=p.clone().project(cam); if(Math.abs(ndc.x)>1.05||Math.abs(ndc.y)>1.05) return null;
    var ppw=H0/(2*(-v.z)*Math.tan(cam.fov*Math.PI/360));
    var sx=sp.scale.x*ppw, sy=sp.scale.y*ppw, cx=(ndc.x*0.5+0.5)*W0, cy=(-ndc.y*0.5+0.5)*H0;
    var b=inkBox(sp.material&&sp.material.map);
    return [cx-sx/2+b[0]*sx, cy-sy/2+b[1]*sy, cx-sx/2+b[2]*sx, cy-sy/2+b[3]*sy];
  }
  function labelSet(){
    var L=[];
    function add(sp,cat,id){ if(sp&&effVisible(sp)&&(!sp.material||sp.material.opacity>0.05)) L.push({sp:sp,cat:cat,id:id}); }
    Object.keys(units).forEach(function(k){ add(units[k].sprite,"counter",k); add(units[k].nameLabel,"name",k); });
    Object.keys(aggregates).forEach(function(k){ add(aggregates[k].sprite,"counter",k); });
    (eventMarks||[]).forEach(function(m){ add(m.ls,"event",m.e.id); });
    if(typeof plateauLabel!=="undefined") add(plateauLabel,"plateau","plateau");
    (overlayLabels||[]).forEach(function(s,i){ add(s,"overlay",i); });
    (featureSprites||[]).forEach(function(o){ add(o.sprite,"feature",o.ft.id); });
    (analysisSprites||[]).forEach(function(o){ add(o.sprite,"analysis",o.tl.n); });
    return L;
  }
  /* Stage 2D: the map layer's rendered boxes (getBoundingClientRect of every item drawn), not projected sprites */
  function hasLayer(){ return typeof ML!=="undefined"&&ML.root&&!ML.canvas; }
  function layerBoxes(){
    var R=[];
    Object.keys(ML.items).forEach(function(k){ var it=ML.items[k]; if(!it.on||!it.disp) return;
      var b=it.el.getBoundingClientRect(); if(b.width>0&&b.height>0) R.push({o:{cat:it.cat,id:k},r:[b.left,b.top,b.right,b.bottom]}); });
    return R;
  }
  function overlaps(){
    camera.updateMatrixWorld(true);
    if(hasLayer()) return layerOverlaps();
    var L=labelSet(), R=[];
    L.forEach(function(o){ var r=rectOfSprite(o.sp); if(r) R.push({o:o,r:r}); });
    var pairs={}, list=[], P=panelRects();
    /* an overlap wholly under an opaque interface panel cannot be seen, so it is not counted */
    function hidden(x0,y0,x1,y1){ for(var k=0;k<P.length;k++){ var c=P[k]; if(x0>=c[0]&&y0>=c[1]&&x1<=c[2]&&y1<=c[3]) return true; } return false; }
    for(var i=0;i<R.length;i++) for(var j=i+1;j<R.length;j++){
      var a=R[i].r,b=R[j].r, ix=Math.min(a[2],b[2])-Math.max(a[0],b[0]), iy=Math.min(a[3],b[3])-Math.max(a[1],b[1]);
      if(ix>4&&iy>4&&!hidden(Math.max(a[0],b[0]),Math.max(a[1],b[1]),Math.min(a[2],b[2]),Math.min(a[3],b[3]))){
        var k=[R[i].o.cat,R[j].o.cat].sort().join("x");
        pairs[k]=(pairs[k]||0)+1;
        if(list.length<40) list.push(R[i].o.cat+":"+R[i].o.id+" / "+R[j].o.cat+":"+R[j].o.id);
      }
    }
    return {visible:R.length, pairs:pairs, examples:list};
  }

  /* Stage 2D, stricter than the sprite test above (which allowed 4 px either way): any two drawn boxes that share more
     than half a pixel in both directions overlap; so does a box on an interface panel or on an arrow head */
  function layerOverlaps(){
    var R=layerBoxes(), P=panelRects(), H=headRects(), pairs={}, list=[], overPanel=[], overHead=[];
    function cross(a,b){ return Math.min(a[2],b[2])-Math.max(a[0],b[0])>0.5&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>0.5; }
    for(var i=0;i<R.length;i++){
      for(var j=i+1;j<R.length;j++) if(cross(R[i].r,R[j].r)){ var k=[R[i].o.cat,R[j].o.cat].sort().join("x");
        pairs[k]=(pairs[k]||0)+1; if(list.length<40) list.push(R[i].o.cat+":"+R[i].o.id+" / "+R[j].o.cat+":"+R[j].o.id); }
      P.forEach(function(p){ if(cross(R[i].r,p)) overPanel.push(R[i].o.id); });
      H.forEach(function(h){ if(cross(R[i].r,h.r)) overHead.push(R[i].o.id+" on the "+h.side+" head of phase "+curPhase); });
    }
    return {visible:R.length, pairs:pairs, examples:list, overPanel:overPanel, overHead:overHead, heads:H.length};
  }
  /* the arrow heads as drawn: every vertex of each head mesh (the casing, the larger) projected, independently of the
     layer's own obstacle list */
  function headRects(){
    var out=[], v=new V(), W0=window.innerWidth, H0=window.innerHeight;
    if(typeof curOv==="undefined"||!curOv||!layerOn.arrows) return out;
    curOv.updateMatrixWorld(true);
    curOv.traverse(function(o){ var d=o.userData&&o.userData.drape; if(!d||d.kind!=="head"||!o.geometry||!effVisible(o)) return;
      if(o.material&&o.material.opacity<0.05) return;
      var P=o.geometry.attributes.position, r=[1e9,1e9,-1e9,-1e9], ok=true;
      for(var i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld).project(camera); if(v.z>1||v.z<-1){ ok=false; break; }
        var x=(v.x*0.5+0.5)*W0, y=(-v.y*0.5+0.5)*H0; r[0]=Math.min(r[0],x); r[1]=Math.min(r[1],y); r[2]=Math.max(r[2],x); r[3]=Math.max(r[3],y); }
      if(ok&&r[2]>0&&r[0]<W0&&r[3]>0&&r[1]<H0) out.push({r:r,side:o.userData.side||"casing"}); });
    return out;
  }
  /* every text in the layer: its size against its floor (decision 16: 12 px for battle information, 10.5 px for the
     echelon, nation tag, badge, place and terrain-study names) */
  function layerTexts(){
    var out=[];
    if(!hasLayer()) return out;
    Object.keys(ML.items).forEach(function(k){ var it=ML.items[k]; if(!it.on||!it.disp) return;
      var els=[it.el].concat(Array.prototype.slice.call(it.el.querySelectorAll("*")));
      els.forEach(function(e){ var own="", rg=document.createRange(), b=null;
        for(var c=0;c<e.childNodes.length;c++){ var tn=e.childNodes[c]; if(tn.nodeType!==3||!tn.textContent.trim()) continue; own+=tn.textContent;
          rg.selectNodeContents(tn); var rr=rg.getBoundingClientRect();   /* the words' own box: not a mark or an icon beside them */
          b=b?{left:Math.min(b.left,rr.left),top:Math.min(b.top,rr.top),right:Math.max(b.right,rr.right),bottom:Math.max(b.bottom,rr.bottom)}:rr; }
        own=own.replace(/\s+/g," ").trim(); if(!own||!b) return;
        var eb=e.getBoundingClientRect();   /* clipped to the element: a line box can be shorter than the font's ascent and descent */
        b={left:Math.max(b.left,eb.left),top:Math.max(b.top,eb.top),right:Math.min(b.right,eb.right),bottom:Math.min(b.bottom,eb.bottom)};
        var cs=getComputedStyle(e), cls=typeof e.className==="string"?e.className:"";
        var tert=/mlc-ech|mlc-tag|mlc-badge/.test(cls)||/mlt-small/.test(it.el.className);
        /* UI/UX roadmap step 2: a tier 3 label's own words are cased, on no plate (app.js mlSurface, style.css .ml-q): read against the casing */
        out.push({cat:it.cat,id:k,text:own.slice(0,40),px:parseFloat(cs.fontSize),weight:cs.fontWeight,color:cs.color,floor:tert?10.5:12,
          cased:e===it.el&&it.el.classList.contains("ml-q"),bx:[b.left,b.top,b.right,b.bottom]}); });
    });
    return out;
  }
  /* the pass: the layer's own counts, and its time (median of five passes over the settled view) */
  function layer(){
    if(!hasLayer()) return null;
    var t=[]; for(var i=0;i<5;i++){ var a=performance.now(); mlLayout(); t.push(performance.now()-a); } t.sort(function(x,y){ return x-y; });
    var s=ML.stats, T=layerTexts();
    return {items:s.items,placed:s.placed,leaders:s.leaders,dropped:s.dropped,droppedIds:s.dropped_.slice(),occluded:s.occluded,offscreen:s.offscreen,
            underPanel:s.underPanel,withheld:s.withheld||0,keepMissing:s.keepMissing.slice(),nodes:s.nodes,ms:+t[2].toFixed(2),
            texts:T.length,belowFloor:T.filter(function(x){ return x.px<x.floor; }).map(function(x){ return x.id+" "+x.px+"px<"+x.floor; }),
            minPx:T.length?Math.min.apply(null,T.map(function(x){ return x.px; })):null};
  }
  /* section H: the share of the viewport not under the interface panels (4 px grid), the harness's panel list */
  function unobstructed(){
    var sel=[".rail",".dispatch",".legend",".timebar",".tools","#viewmode","#firstrun",".drawer","#tourbar","#selchip","#layerpop","#vsbadge"];
    var railHidden=document.body.classList.contains("rail-hidden"), R=[];
    sel.forEach(function(s){ document.querySelectorAll(s).forEach(function(e){
      var cs=getComputedStyle(e); if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity<0.05||e.hidden) return;
      if((e.classList.contains("rail")&&railHidden)||(e.classList.contains("drawer")&&!e.classList.contains("on"))) return;
      var r=e.getBoundingClientRect(); if(r.width>0&&r.height>0) R.push([r.left,r.top,r.right,r.bottom]); }); });
    var G=4, nx=Math.ceil(innerWidth/G), ny=Math.ceil(innerHeight/G), free=0;
    for(var j=0;j<ny;j++) for(var i=0;i<nx;i++){ var x=i*G+G/2, y=j*G+G/2, cov=false;
      for(var k=0;k<R.length;k++){ var r=R[k]; if(x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3]){ cov=true; break; } } if(!cov) free++; }
    return +(free/(nx*ny)).toFixed(4);
  }
  /* the December 2026 roadmap's PR 5 (MA-19): the map's share of the window, the largest clear rectangle over it (the audit's measure,
     docs/audit-2026-12/evidence/walk-scripts/j3.js), where unobstructed() counts every pixel no panel covers */
  function mapShare(){ var f=landFreeRect(); return +((f[2]-f[0])*(f[3]-f[1])/(innerWidth*innerHeight)).toFixed(4); }
  /* decision 29: the legend never over the dispatch (the area they share, px) */
  function legendOverDispatch(){
    var lg=document.querySelector(".legend"), dp=document.querySelector(".dispatch");
    function box(e){ if(!e) return null; var cs=getComputedStyle(e); if(cs.display==="none"||cs.visibility==="hidden") return null; var r=e.getBoundingClientRect(); return r.width>0&&r.height>0?r:null; }
    var a=box(lg), b=box(dp); if(!a||!b) return 0;
    return Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
  }
  /* Stage 3B (docs/STAGE3_SPEC.md section H): the legend never over the rail, the dossier or the timebar (the area it shares
     with them, px): stricter than "never over the dispatch", which is vacuous once the dispatch is in the rail */
  function legendOverPanels(){
    var lg=document.querySelector(".legend"); if(!lg) return 0;
    var cs=getComputedStyle(lg); if(cs.display==="none"||cs.visibility==="hidden") return 0;
    var a=lg.getBoundingClientRect(); if(!(a.width>0&&a.height>0)) return 0;
    var sum=0, railHidden=document.body.classList.contains("rail-hidden");
    [".rail",".drawer",".timebar"].forEach(function(q){ var e=document.querySelector(q); if(!e) return; var c=getComputedStyle(e);
      if(c.display==="none"||c.visibility==="hidden") return;
      if((e.classList.contains("rail")&&railHidden)||(e.classList.contains("drawer")&&!e.classList.contains("on"))) return;
      var b=e.getBoundingClientRect(); sum+=Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)); });
    return sum;
  }
  /* Stage 3B: where the dispatch stands (in the rail's Now tab, or a card), and whether the legend is open */
  function docking(){
    var dp=document.querySelector(".dispatch"), lg=document.querySelector(".legend");
    return {hasNowTab:!!document.getElementById("tab-now"), dispatchInRail:!!(dp&&dp.closest&&dp.closest(".rail")), docked:document.body.classList.contains("docked"),
      legendOpen:!!(lg&&!lg.classList.contains("collapsed")), tab:(document.querySelector('.tab-btn[aria-selected="true"]')||{dataset:{}}).dataset.t||null};
  }
  /* Stage 3C (docs/STAGE3_SPEC.md sections D and H): the timeline's height; where the presentation switch stands and whether
     the caption's derived reading is shown; and, made current in turn, whether every phase's label is whole */
  function timeline(){
    var tb=document.querySelector(".timebar"), vm=document.getElementById("viewmode"), d=document.querySelector("#tb-cap .der");
    var shown=function(e){ if(!e) return false; var cs=getComputedStyle(e); return cs.display!=="none"&&cs.visibility!=="hidden"&&e.getBoundingClientRect().width>0; };
    return {height:shown(tb)?+tb.getBoundingClientRect().height.toFixed(1):null, hasRow:!!document.getElementById("tb-vm"),
      switchInRow:!!(vm&&vm.closest&&vm.closest(".tb-top")), switchOpacity:vm?+getComputedStyle(vm).opacity:null,
      /* roadmap step 3 (decision 159): shown and not cut: inside the caption's box and whole (no ellipsis of its own) */
      capDerived:d?(shown(d)&&(function(){ var c=document.getElementById("tb-cap").getBoundingClientRect(), r=d.getBoundingClientRect();
        return r.left>=c.left-0.5&&r.right<=c.right+0.5&&d.scrollWidth<=d.clientWidth+1; })()):null,
      /* roadmap step 3 (handed on by step 2: the narrow layout's event tag): every event tag shown in the caption whole, inside the caption's
         box and its event's (null where none is shown) */
      capTag:(function(){ var c=document.getElementById("tb-cap"), G=c?[].filter.call(c.querySelectorAll("small.evn"),shown):[]; if(!G.length) return null;
        var cr=c.getBoundingClientRect(); return G.every(function(g){ var r=g.getBoundingClientRect(), e=g.parentNode.getBoundingClientRect();
          return r.left>=cr.left-0.5&&r.right<=cr.right+0.5&&r.right<=e.right+0.5; }); })()};
  }
  /* Stage 8, the integration pass (question 267's caption line; docs/STAGE8_SPEC.md section 22): the caption's two derived readings as the
     model gives them at the clock, beside what the caption shows. The plateau reading applies through PLATEAU_LAST's phase with an Allied
     strength on the heights, the centre separation where centreSeparation() finds a French formation across the line joining the Allied
     groups north and south of the Pratzeberg (paintSituation's own conditions); null on a build without them */
  function derivedModel(){
    if(typeof centreSeparation!=="function"||typeof plateauStrength!=="function"||typeof PLATEAU_LAST==="undefined") return null;
    var onH=plateauStrength("al"), cap=document.getElementById("tb-cap"), D=cap?[].slice.call(cap.querySelectorAll(".der")):[];
    return {clock:clock, phase:curPhase, plateau:curPhase<=PLATEAU_LAST&&onH>0, plateauAl:onH, separation:!!centreSeparation(),
      shown:D.map(function(e){ return e.classList.contains("cut")?"separation":"plateau"; })};
  }
  function phaseLabels(){
    if(!document.getElementById("tb-vm")||typeof setClock!=="function") return null;
    var t0=clock, cut=[], S=document.querySelectorAll("#phases .step");
    for(var i=0;i<PHASES.length;i++){ setClock(PHASES[i].t0+1,{instant:true,camera:false}); var b=S[i], l=b.querySelector(".step-l")||b; if(l.scrollWidth>l.clientWidth+1) cut.push(PHASES[i].label); }   /* roadmap step 3 (decision 166): the label's own box where it has one */
    setClock(t0,{instant:true,camera:false});
    return {width:window.innerWidth, cut:cut};
  }
  /* the section E method on the layer, refined for DOM text (Stage 2D). In each text's box on the rendered frame, the pixels
     at least half the largest RGB distance from its ink are its surround, and the contrast reported is the 10th percentile
     over them. Two refinements: only pixels wholly inside the box are read (section E added 2 px round a sprite's estimated
     box; a DOM box is exact, and its rounded-out edge is ground, not the plate), and the ink's anti-aliased fringe (the
     pixels within 1 px of one nearer the ink than half) is left out of the surround. Without them the 10th percentile
     falls on the fringe: 3.8-4.0:1 for text measured 6.49:1 at the median on its opaque plate (hybrid-dimmed).
     AA: 4.5:1 below 18 px (14 px bold), else 3:1. */
  /* UI/UX roadmap step 2 (docs/UX_ART_AUDIT.md UA-01; app.js mlSurface, style.css .ml-q): a tier 3 label of the Landscape has no plate; its ink is
     cased by the keyline, opaque to 2 px round every letter. Such a text is read on two frames of one state: the frame as rendered (b64) and the
     same with the layer's ink transparent (inkOff64; inkOff() below; the casings and the plates stay). Its ink is the pixels the ink changed by
     half or more (exact: the half-distance rule below reads pale fog as ink where no plate stands under the words), and its contrast the 10th
     percentile over the first whole pixel round the ink beyond its 1 px fringe: what the letters stand against (WCAG technique G18's note: a
     border wide enough to fill a letter's inner details is its background). A plated text is read as before, on the first frame alone. A cased
     text with no second frame is not read and counted (casedUnread: a failure under --test) */
  function inkOff(off){ var s=document.getElementById("aus-inkoff");
    if(off&&!s){ s=document.createElement("style"); s.id="aus-inkoff"; s.textContent="#maplayer .ml-item{color:transparent!important}"; document.head.appendChild(s); } else if(!off&&s) s.remove(); }
  function casedCount(){ return layerTexts().filter(function(t){ return t.cased; }).length; }
  var CASE_RING=2;
  function casedContrast(A,B,t,ink,L){
    var x0=Math.max(0,Math.ceil(t.bx[0])), y0=Math.max(0,Math.ceil(t.bx[1])), x1=Math.min(A.w,Math.floor(t.bx[2])), y1=Math.min(A.h,Math.floor(t.bx[3]));
    var P=CASE_RING+1, X0=Math.max(0,x0-P), Y0=Math.max(0,y0-P), X1=Math.min(A.w,x1+P), Y1=Math.min(A.h,y1+P), w=X1-X0, h=Y1-Y0; if(w<2||h<2) return null;
    var dist=new Float32Array(w*h), i, j, o, n=0;
    for(j=0;j<h;j++) for(i=0;i<w;i++){ o=((Y0+j)*A.w+X0+i)*4; var inB=i+X0>=x0&&i+X0<x1&&j+Y0>=y0&&j+Y0<y1;
      var dAB=Math.hypot(A.d[o]-B.d[o],A.d[o+1]-B.d[o+1],A.d[o+2]-B.d[o+2]), dIB=Math.hypot(ink[0]-B.d[o],ink[1]-B.d[o+1],ink[2]-B.d[o+2]);
      if(inB&&dIB>24&&dAB/dIB>=0.5){ dist[j*w+i]=0; n++; } else dist[j*w+i]=1e6; }
    if(n<4) return null;
    for(j=0;j<h;j++) for(i=0;i<w;i++){ o=j*w+i; if(i>0) dist[o]=Math.min(dist[o],dist[o-1]+1); if(j>0) dist[o]=Math.min(dist[o],dist[o-w]+1); if(i>0&&j>0) dist[o]=Math.min(dist[o],dist[o-w-1]+1.4142); if(i<w-1&&j>0) dist[o]=Math.min(dist[o],dist[o-w+1]+1.4142); }
    for(j=h-1;j>=0;j--) for(i=w-1;i>=0;i--){ o=j*w+i; if(i<w-1) dist[o]=Math.min(dist[o],dist[o+1]+1); if(j<h-1) dist[o]=Math.min(dist[o],dist[o+w]+1); if(i<w-1&&j<h-1) dist[o]=Math.min(dist[o],dist[o+w+1]+1.4142); if(i>0&&j<h-1) dist[o]=Math.min(dist[o],dist[o+w-1]+1.4142); }
    var li=L(ink), cs=[];
    for(j=0;j<h;j++) for(i=0;i<w;i++){ var d=dist[j*w+i]; if(d<1.5||d>CASE_RING+0.001) continue;   /* the ink and its 1 px fringe aside; the first whole pixel beyond */
      var q=((Y0+j)*A.w+X0+i)*4, lq=L([B.d[q],B.d[q+1],B.d[q+2]]); cs.push((Math.max(li,lq)+0.05)/(Math.min(li,lq)+0.05)); }
    if(!cs.length) return null; cs.sort(function(a,b){ return a-b; }); return cs[Math.floor(cs.length*0.10)];
  }
  function textContrast(b64,inkOff64){
    var T=layerTexts();
    return new Promise(function(res){
      var im=new Image(), im2=inkOff64?new Image():null, left=im2?2:1;
      var go=function(){ if(--left) return;
        var cv=document.createElement("canvas"); cv.width=im.width; cv.height=im.height;
        var x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); var d=x.getImageData(0,0,cv.width,cv.height).data, d2=null;
        if(im2){ x.clearRect(0,0,cv.width,cv.height); x.drawImage(im2,0,0); d2=x.getImageData(0,0,cv.width,cv.height).data; }
        function lin(v){ v/=255; return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4); }
        function L(c){ return 0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]); }
        var below=[], min=99, n=0, raw=99, cased=0, casedMin=99, casedUnread=0;
        T.forEach(function(t){
          var m=/rgba?\(([^)]+)\)/.exec(t.color); if(!m) return; var ink=m[1].split(",").map(parseFloat);
          if(t.cased){ if(!d2){ casedUnread++; return; }
            var cc=casedContrast({w:cv.width,h:cv.height,d:d},{w:cv.width,h:cv.height,d:d2},t,ink,L); if(cc===null) return;
            var nd=(t.px>=18||(t.px>=14&&+t.weight>=600))?3:4.5; n++; cased++; if(cc<min) min=cc; if(cc<casedMin) casedMin=cc;
            if(cc<nd) below.push(t.id+" \""+t.text+"\" (cased) "+cc.toFixed(2)+"<"+nd); return; }
          var x0=Math.max(0,Math.ceil(t.bx[0])), y0=Math.max(0,Math.ceil(t.bx[1])), x1=Math.min(cv.width,Math.floor(t.bx[2])), y1=Math.min(cv.height,Math.floor(t.bx[3]));
          var w=x1-x0, h=y1-y0; if(w<2||h<2) return;
          var px=[], dist=[], mx=0, i, j;
          for(j=0;j<h;j++) for(i=0;i<w;i++){ var o=((y0+j)*cv.width+x0+i)*4, q=[d[o],d[o+1],d[o+2]], dd=Math.hypot(q[0]-ink[0],q[1]-ink[1],q[2]-ink[2]);
            px.push(q); dist.push(dd); if(dd>mx) mx=dd; }
          var near=new Uint8Array(w*h);   /* the ink and its 1 px fringe */
          for(j=0;j<h;j++) for(i=0;i<w;i++) if(dist[j*w+i]<0.5*mx) for(var b2=-1;b2<=1;b2++) for(var a2=-1;a2<=1;a2++){ var ii=i+a2, jj=j+b2; if(ii>=0&&jj>=0&&ii<w&&jj<h) near[jj*w+ii]=1; }
          var li=L(ink), cs=[], cr=[];
          for(var k=0;k<px.length;k++){ if(dist[k]<0.5*mx) continue; var lq=L(px[k]), c=(Math.max(li,lq)+0.05)/(Math.min(li,lq)+0.05); cr.push(c); if(!near[k]) cs.push(c); }
          if(!cs.length) return;
          cs.sort(function(a,b){ return a-b; }); cr.sort(function(a,b){ return a-b; });
          var c=cs[Math.floor(cs.length*0.10)], need=(t.px>=18||(t.px>=14&&+t.weight>=600))?3:4.5; n++;
          if(c<min) min=c; raw=Math.min(raw,cr[Math.floor(cr.length*0.10)]);
          if(c<need) below.push(t.id+" \""+t.text+"\" "+c.toFixed(2)+"<"+need);
        });
        res({texts:n, min:n?+min.toFixed(2):null, belowAA:below, rawSectionE:n&&raw<99?+raw.toFixed(2):null, cased:cased, casedMin:cased?+casedMin.toFixed(2):null, casedUnread:casedUnread});
      };
      im.onload=go; if(im2){ im2.onload=go; im2.src="data:image/png;base64,"+inkOff64; }
      im.src="data:image/png;base64,"+b64;
    });
  }

  /* UI/UX roadmap step 2 (the owner's decision of 15 November 2026, which supersedes decision 263 (a)'s far plate; app.js MLT, mlSurface): every label
     drawn on the frame, with its tier, the surface it is drawn on as computed ("accent": the accent fill; "plate": another fill; "none": no fill, with
     whether it is cased), its size, whether the keyboard's focus stands on it or forces its place, whether the layer protects it, and its own words'
     contrast as rendered (a cased label on the two frames, casedContrast; a plated one by textContrast's method on the first). Measurement only; a
     build without tiers: null */
  function tierNames(b64,inkOff64){
    if(typeof MLT==="undefined"||typeof mlSurface!=="function") return Promise.resolve(null);
    var tmp=document.createElement("i"); tmp.style.background=TOKENS.theme.dark.accent; document.body.appendChild(tmp); var ACC=getComputedStyle(tmp).backgroundColor; tmp.remove();
    var foc=document.activeElement, N=[], T=layerTexts(), byId={};
    T.forEach(function(t){ if(!byId[t.id]&&/^(n|e|t|a|o|p|pl):/.test(t.id)&&!/mlc/.test(t.cat||"")) byId[t.id]=t; });
    for(var k in ML.items){ var it=ML.items[k]; if(it.eFrame!==ML.frame||it.state!=="on"||!it.el||it.cat==="counter") continue;
      var cs=getComputedStyle(it.el), m=/rgba?\(([^)]+)\)/.exec(cs.backgroundColor), al=m?(m[1].split(",").length>3?parseFloat(m[1].split(",")[3]):1):0;
      N.push({id:k, cat:it.cat, tier:it.tier||0, surface:al<0.05?"none":cs.backgroundColor===ACC?"accent":"plate", cased:cs.textShadow!=="none", keyline:it.el.classList.contains("ml-t2"),
        px:parseFloat(cs.fontSize), grown:!!it.grow, focus:it.el===foc||!!it.forced, prot:!!it.keep, live:!!(it.pick&&it.pick.kind==="e"&&MLT.live[it.pick.id]), named:!!(it.fid&&MLT.ev[it.fid]), t:byId[k]||null}); }
    return new Promise(function(res){ var im=new Image(), im2=inkOff64?new Image():null, left=im2?2:1;
      var go=function(){ if(--left) return;
        var cv=document.createElement("canvas"); cv.width=im.width; cv.height=im.height; var x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); var d=x.getImageData(0,0,cv.width,cv.height).data, d2=null;
        if(im2){ x.clearRect(0,0,cv.width,cv.height); x.drawImage(im2,0,0); d2=x.getImageData(0,0,cv.width,cv.height).data; }
        function lin(v){ v/=255; return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4); } function L(c){ return 0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]); }
        N.forEach(function(q){ var t=q.t; q.contrast=null; delete q.t; if(!t) return; var m=/rgba?\(([^)]+)\)/.exec(t.color); if(!m) return; var ink=m[1].split(",").map(parseFloat);
          if(t.cased){ if(d2){ var cc=casedContrast({w:cv.width,h:cv.height,d:d},{w:cv.width,h:cv.height,d:d2},t,ink,L); q.contrast=cc===null?null:+cc.toFixed(2); } return; }
          var x0=Math.max(0,Math.ceil(t.bx[0])), y0=Math.max(0,Math.ceil(t.bx[1])), x1=Math.min(cv.width,Math.floor(t.bx[2])), y1=Math.min(cv.height,Math.floor(t.bx[3])), w=x1-x0, h=y1-y0; if(w<2||h<2) return;
          var px=[], dist=[], mx=0, i, j; for(j=0;j<h;j++) for(i=0;i<w;i++){ var o=((y0+j)*cv.width+x0+i)*4, c=[d[o],d[o+1],d[o+2]], dd=Math.hypot(c[0]-ink[0],c[1]-ink[1],c[2]-ink[2]); px.push(c); dist.push(dd); if(dd>mx) mx=dd; }
          var near=new Uint8Array(w*h); for(j=0;j<h;j++) for(i=0;i<w;i++) if(dist[j*w+i]<0.5*mx) for(var b2=-1;b2<=1;b2++) for(var a2=-1;a2<=1;a2++){ var ii=i+a2, jj=j+b2; if(ii>=0&&jj>=0&&ii<w&&jj<h) near[jj*w+ii]=1; }
          var li=L(ink), c2=[]; for(var q2=0;q2<px.length;q2++){ if(dist[q2]<0.5*mx||near[q2]) continue; var lq=L(px[q2]); c2.push((Math.max(li,lq)+0.05)/(Math.min(li,lq)+0.05)); }
          if(c2.length){ c2.sort(function(a,b){ return a-b; }); q.contrast=+c2[Math.floor(c2.length*0.10)].toFixed(2); } });
        res({on:MLT.on, calm:MLT.calm, width:innerWidth, items:N}); };
      im.onload=go; if(im2){ im2.onload=go; im2.src="data:image/png;base64,"+inkOff64; } im.src="data:image/png;base64,"+b64; });
  }

  /* Stage 2E: the paper map's geometry, read from the page as drawn (docs/STAGE2_SPEC.md section J, 2E): the bearing of
     GEOREF.NORTH on screen, screen pixels per true kilometre (east-west, from GEOREF) at four places, the scale bar against
     them, the share of the modelled ground (360 x 310 world units, sampled every 10) on screen and in the unobstructed area,
     and what is drawn and hidden. Runs on any build in staff mode (the perspective staff map before 2E, for comparison). */
  function paperMap(){
    if(typeof mode==="undefined"||mode!=="staff") return null;
    camera.updateMatrixWorld(true);
    var VW=window.innerWidth, VH=window.innerHeight, v=new V();
    function scr(mp){ var w=W(mp[0],mp[1]); v.set(w[0],rg(w[0],w[1]),w[1]).project(camera); return [(v.x*0.5+0.5)*VW,(-v.y*0.5+0.5)*VH]; }
    function perKm(mp){ var g=GEOREF.toGeo(mp[0],mp[1]), dl=0.5/(111.32*Math.cos(g[0]*Math.PI/180)), a=scr(GEOREF.toMap(g[0],g[1]-dl)), b=scr(GEOREF.toMap(g[0],g[1]+dl));
      return +Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(3); }
    var GT=GEOREF.GT, pb=GT.pratzeberg.map, g=GEOREF.toGeo(pb[0],pb[1]), c=scr(pb), u=scr(GEOREF.toMap(g[0]+0.01,g[1]));
    var brg=Math.atan2(u[0]-c[0],-(u[1]-c[1]))*180/Math.PI;
    var K={pratzeberg:perKm(pb),sokolnitz:perKm(GT.sokolnitz.map),santon:perKm(GT.santon.map),satschan:perKm(GT.satschan.map)}, KV=Object.values(K);
    var kmax=Math.max.apply(null,KV), kmin=Math.min.apply(null,KV), kmean=KV.reduce(function(a,b){ return a+b; },0)/KV.length;
    var lab=(document.getElementById("sb-label")||{}).textContent||"", km=/km/.test(lab)?parseFloat(lab):parseFloat(lab)/1000;
    var sb=document.getElementById("sb-fill"), bw=sb?sb.getBoundingClientRect().width:0;
    /* the harness's own panel list, as unobstructed() reads it */
    var R=[], railHidden=document.body.classList.contains("rail-hidden");
    [".rail",".dispatch",".legend",".timebar",".tools","#viewmode","#firstrun",".drawer","#tourbar","#selchip","#layerpop","#vsbadge"].forEach(function(q){ document.querySelectorAll(q).forEach(function(e){
      var cs=getComputedStyle(e); if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity<0.05||e.hidden) return;
      if((e.classList.contains("rail")&&railHidden)||(e.classList.contains("drawer")&&!e.classList.contains("on"))) return;
      var r=e.getBoundingClientRect(); if(r.width>0&&r.height>0) R.push([r.left,r.top,r.right,r.bottom]); }); });
    var n=0, onS=0, inF=0;
    for(var i=0;i<=36;i++) for(var j=0;j<=31;j++){ var x=-180+i*10, z=-155+j*10; v.set(x,rg(x,z),z).project(camera); var sx=(v.x*0.5+0.5)*VW, sy=(-v.y*0.5+0.5)*VH; n++;
      if(sx<0||sy<0||sx>VW||sy>VH) continue; onS++; var cov=false; for(var k=0;k<R.length;k++){ var q=R[k]; if(sx>=q[0]&&sx<=q[2]&&sy>=q[1]&&sy<=q[3]){ cov=true; break; } } if(!cov) inF++; }
    var hidden=[];
    [["trees",world.trees],["conifers",world.conifers],["scrub",world.scrub],["houses",world.houses],["roofs",world.roofs],["spires",world.spires],["chimneys",world.chimneys],["mist",world.mist],["dome",world.dome]]
      .forEach(function(q){ if(q[1]&&effVisible(q[1])) hidden.push(q[0]); });
    Object.keys(units).forEach(function(id){ var r=units[id]; if(r.block&&effVisible(r.block)) hidden.push("figures:"+id); if(r.smoke&&effVisible(r.smoke)) hidden.push("smoke:"+id); if(r.dust&&effVisible(r.dust)) hidden.push("dust:"+id); });
    var drapes=0; if(typeof curOv!=="undefined"&&curOv) curOv.traverse(function(o){ if(o.userData&&o.userData.drape&&o.userData.drape.kind!=="head"&&effVisible(o)) drapes++; });
    var counters=hasLayer()?Object.keys(ML.items).filter(function(k){ return ML.items[k].mode==="counter"&&ML.items[k].on; }).length:0;
    var P=world.paper;
    var drawn={hillshade:(typeof groundPalette!=="undefined"&&groundPalette==="paper"&&effVisible(groundMesh)),contours:!layerOn.contours||effVisible(world.contours),
      villageFootprints:!!(P&&effVisible(P)&&P.userData.villages>0),woods:!!(P&&effVisible(P)&&P.userData.woods>0),
      water:world.water.every(function(w){ return effVisible(w); }),drapedArrows:drapes>0,counters:counters>0};
    var ym=0, GP=groundMesh.geometry.attributes.position.array; for(var q2=1;q2<GP.length;q2+=3) ym=Math.max(ym,Math.abs(GP[q2]));
    return {camera:camera.isOrthographicCamera?"orthographic":"perspective "+camera.fov+"\u00b0", northBearing:+brg.toFixed(3), pxPerKm:K,
      spread:+((kmax-kmin)/kmax).toFixed(5), scaleBar:{label:lab,px:+bw.toFixed(1),want:+(km*kmean).toFixed(1),err:km?+(Math.abs(bw-km*kmean)/(km*kmean)).toFixed(5):null},
      frameOnScreen:+(onS/n).toFixed(4), frameInFree:+(inF/n).toFixed(4), hidden:hidden, drawn:drawn, groundMaxY:+ym.toFixed(4),
      hillshade:(typeof PAPER_HILLSHADE!=="undefined")?PAPER_HILLSHADE:null};
  }

  /* ---- figures on the ground ---- */
  /* the figure kit's geometries, read from the app: since Stage 6C every class's (kitGeos), before it the five of the one kit */
  function figureGeos(){ if(typeof kitGeos==="function") return kitGeos(); var K=(typeof figKit==="function")?figKit():FIG; return [K.infCoat,K.infFixed,K.horse,K.rider,K.riderFixed]; }
  /* the final audits' Stage 6, WP-10 (CL-VIS-01): on a mere the figures stand on its ice disc, drawn above the mere's bed (the drawn ground rg
     reads); a build with the ice's level (world.js iceTop: the drawn discs' own heights, inside their own outlines) is measured against it there.
     A build without it (before Stage 6), or a point off every disc, against the drawn ground as before */
  function onIce(h,x,z){ return (typeof iceTop==="function")?iceTop(h,x,z):h; }
  function figures(){
    var geos=figureGeos(), m=new M4(), p=new V(), n=0, worst=0, sum=0, bad=0, worstId=null;
    Object.keys(units).forEach(function(id){
      var b=units[id].block; if(!b||!effVisible(b)) return;
      b.updateMatrixWorld(true);
      b.traverse(function(o){
        if(!o.isInstancedMesh||geos.indexOf(o.geometry)<0||!effVisible(o)) return;
        for(var i=0;i<o.count;i++){
          o.getMatrixAt(i,m); p.set(0,0,0).applyMatrix4(m).applyMatrix4(o.matrixWorld);
          var e=p.y-onIce(rg(p.x,p.z),p.x,p.z), a=Math.abs(e);
          n++; sum+=a; if(a>0.05) bad++; if(a>worst){ worst=a; worstId=id+(e>0?" floats ":" sinks ")+a.toFixed(2); }
        }
      });
    });
    return {count:n, maxErr:+worst.toFixed(4), meanErr:n?+(sum/n).toFixed(4):0, over005:bad, worst:worstId};
  }
  /* standards: the foot of each pole */
  function standards(){
    var m=new M4(), p=new V(), worst=0, n=0;
    Object.keys(units).forEach(function(id){
      var b=units[id].block, u=b&&b.userData; if(!b||!effVisible(b)||!u||!u.poles) return;
      b.updateMatrixWorld(true);
      for(var i=0;i<u.poles.count;i++){
        u.poles.getMatrixAt(i,m);
        p.set(0,-2.6,0).applyMatrix4(m).applyMatrix4(u.poles.matrixWorld);  /* pole geometry is 5.2 long, centred */
        var a=Math.abs(p.y-onIce(rg(p.x,p.z),p.x,p.z)); n++; if(a>worst) worst=a;
      }
    });
    return {count:n, maxErr:+worst.toFixed(3)};
  }

  /* ---- sprite textures and mist (the mist sheets are gone since Stage 4C: on a build since then world.mist is absent and the measure
     returns {visible:false}; it is kept for the archived builds a --legacy run reads, docs/FINAL_AUDIT.md R-7, roadmap step 5) ---- */
  function edgeAlpha(tex){
    if(!tex||!tex.image||!tex.image.getContext) return null;
    var c=tex.image, w=c.width, h=c.height, d=readCanvas(c), mx=0;
    for(var x=0;x<w;x++){ mx=Math.max(mx,d[(x)*4+3],d[((h-1)*w+x)*4+3]); }
    for(var y=0;y<h;y++){ mx=Math.max(mx,d[(y*w)*4+3],d[(y*w+w-1)*4+3]); }
    return mx;
  }
  function mistEdge(){
    if(!world||!world.mist||!world.mist.visible) return {visible:false};
    var worst=0, band=0;
    world.mist.children.forEach(function(ms){
      if(!ms.visible||!ms.geometry.parameters) return;
      var gp=ms.geometry.parameters, pw=gp.width, ph=gp.height, op=ms.material.opacity;
      var col=ms.geometry.attributes.color, nx=gp.widthSegments||1, ny=gp.heightSegments||1;
      for(var j=0;j<=24;j++) for(var i=0;i<=24;i++){
        var lx=(i/24-0.5)*pw, ly=(j/24-0.5)*ph, x=ms.position.x+lx, z=ms.position.z-ly;
        var r=Math.min(1,Math.hypot(lx/(pw/2),ly/(ph/2)));
        var ta = r<0.6 ? 0.86+(0.52-0.86)*(r/0.6) : 0.52*(1-(r-0.6)/0.4);
        if(ms.userData.haze) ta=ta; 
        var va=1;
        if(col&&col.itemSize===4){
          var fx=(lx/pw+0.5)*nx, fy=(0.5-ly/ph)*ny, ix=Math.min(nx-1,Math.floor(fx)), iy=Math.min(ny-1,Math.floor(fy)), u=fx-ix, v=fy-iy;
          var A=col.array, idx=function(a,b){ return ((b*(nx+1))+a)*4+3; };
          va=(A[idx(ix,iy)]*(1-u)+A[idx(ix+1,iy)]*u)*(1-v)+(A[idx(ix,iy+1)]*(1-u)+A[idx(ix+1,iy+1)]*u)*v;
        }
        var g=rg(x,z), dy=ms.position.y-g;
        if(dy<0.45&&dy>-0.05){ band++; worst=Math.max(worst,ta*op*va); }
      }
    });
    return {visible:true, crossingSamples:band, maxAlphaAtCrossing:+worst.toFixed(3)};
  }

  /* ---- everything for one case ---- */
  function metrics(){
    camera.updateMatrixWorld(true);
    var c=camera.position;
    return {
      clock:(typeof fmtClock==="function")?fmtClock(clock):null, phase:curPhase, mode:mode, presentation:presentation,
      camera:{pos:[+c.x.toFixed(2),+c.y.toFixed(2),+c.z.toFixed(2)], clearance:+(c.y-groundMax(c.x,c.z,1.5)).toFixed(3)},
      groundSelfCheck:+selfCheckGround().toFixed(6),
      figures:figures(), standards:standards(), labels:overlaps(),
      smokeEdgeAlpha:(typeof _smokeTex!=="undefined")?edgeAlpha(_smokeTex):null,
      dustEdgeAlpha:(typeof _dustTex!=="undefined")?edgeAlpha(_dustTex):null,
      mist:mistEdge(),
      selection:selection?selection.kind+":"+selection.id:null,
      highlightOn:!!highlight,
      drawerVisible:(function(){ var d=document.getElementById("drawer"); if(!d) return false; var cs=getComputedStyle(d); return d.classList.contains("on")&&cs.display!=="none"; })(),
      chipVisible:(function(){ var d=document.getElementById("selchip"); if(!d) return null; return !d.hidden&&getComputedStyle(d).display!=="none"; })(),
      firstRunVisible:(function(){ var d=document.getElementById("firstrun"); return !!d&&!d.hidden; })(),
      dispatchVisible:(function(){ var d=document.querySelector(".dispatch"); return !!d&&getComputedStyle(d).display!=="none"&&d.getBoundingClientRect().width>0; })(),
      /* Stage 7B: the two boxes, for the overlap test that replaces "first-run card stacked on the dispatch card" (thresholds.js) */
      firstRunBox:(function(){ var d=document.getElementById("firstrun"); if(!d||d.hidden) return null; var r=d.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; })(),
      dispatchBox:(function(){ var d=document.querySelector(".dispatch"); if(!d||getComputedStyle(d).display==="none") return null; var r=d.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; })(),
      stats:(D()&&D().stats)?D().stats():null,
      layer:layer(), unobstructed:unobstructed(), mapShare:mapShare(), legendOverDispatch:legendOverDispatch(), paper:paperMap(),
      legendOverPanels:legendOverPanels(), docking:docking(), viewport:[window.innerWidth,window.innerHeight], timeline:timeline(), derived:derivedModel(),
      heads:headsHidden(), focus:focusOffset(), smoke:smokeShare(), smokePuffs:(typeof SMOKE!=="undefined")
    };
  }
  /* Stage 4E (docs/STAGE4_SPEC.md section E.3; the measure of tools/stage4/extras-probe.js): the smoke's share of the free
     rectangle, each visible smoke sprite's projected square (its own scale, at its distance), clipped to the rectangle, overlaps
     counted twice; read from the scene, not from the app's own cap. A build with one sprite per formation or with puffs. */
  function smokeShare(){
    if(typeof units==="undefined"||camera.isOrthographicCamera) return null;
    camera.updateMatrixWorld(true);
    var fr=(typeof landFreeRect==="function")?landFreeRect():MAPCAM.freeRect(), A=(fr[2]-fr[0])*(fr[3]-fr[1]), H=window.innerHeight, t=Math.tan(camera.fov*Math.PI/360), S=0, n=0, v=new V();
    Object.keys(units).forEach(function(id){ var g=units[id].smoke; if(!g||!g.visible) return;
      (g.isSprite?[g]:g.children).forEach(function(s){ if(!s.visible||s.material.opacity<0.02) return;
        var p=s.getWorldPosition(new V()), c=p.clone().applyMatrix4(camera.matrixWorldInverse); if(c.z>-1) return;
        v.copy(p).project(camera); var x=(v.x*0.5+0.5)*window.innerWidth, y=(-v.y*0.5+0.5)*H, w=s.scale.x*H/(2*(-c.z)*t), h=s.scale.y*H/(2*(-c.z)*t);
        var x0=Math.max(fr[0],x-w/2), x1=Math.min(fr[2],x+w/2), y0=Math.max(fr[1],y-h/2), y1=Math.min(fr[3],y+h/2); n++;
        if(x1>x0&&y1>y0) S+=(x1-x0)*(y1-y0)/A; }); });
    return {sprites:n, share:+S.toFixed(4)};
  }
  /* Stage 5B (docs/STAGE5_SPEC.md section A.5; the measure of tools/stage5/confidence-probe.js): the share of the free rectangle
     (outside every panel and map-layer item, sampled every 2 px) whose pixels differ by more than 8 (of 255) between two frames of
     the same view, one with the position-confidence marks and one without: what the marks cover, as rendered */
  function confShare(a,b){
    var fr=(camera.isOrthographicCamera||typeof landFreeRect!=="function")?MAPCAM.freeRect():landFreeRect(), R=panelRects();
    document.querySelectorAll("#maplayer .ml-item.on").forEach(function(e){ var r=e.getBoundingClientRect(); if(r.width>0) R.push([r.left,r.top,r.right,r.bottom]); });
    function img(s){ return new Promise(function(res){ var im=new Image(); im.onload=function(){ var cv=document.createElement("canvas"); cv.width=im.width; cv.height=im.height;
      var x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); res({w:im.width,d:x.getImageData(0,0,im.width,im.height).data}); }; im.src="data:image/png;base64,"+s; }); }
    return Promise.all([img(a),img(b)]).then(function(I){ var A=I[0].d, B=I[1].d, W=I[0].w, n=0, ch=0;
      for(var y=Math.ceil(fr[1]);y<Math.floor(fr[3]);y+=2) for(var x=Math.ceil(fr[0]);x<Math.floor(fr[2]);x+=2){
        var inP=false; for(var k=0;k<R.length;k++){ var r=R[k]; if(x>=r[0]&&x<r[2]&&y>=r[1]&&y<r[3]){ inP=true; break; } } if(inP) continue;
        var o=(y*W+x)*4; n++; if(Math.max(Math.abs(A[o]-B[o]),Math.abs(A[o+1]-B[o+1]),Math.abs(A[o+2]-B[o+2]))>8) ch++; }
      return {samples:n, share:n?+(ch/n).toFixed(4):0}; });
  }
  /* Stage 3D (docs/STAGE3_SPEC.md section H; the measure of tools/stage3/dock-probe.js): the arrow heads on screen, and those
     more than a quarter hidden, under one panel or off the screen's edge (a box partly off screen counts its off-screen part) */
  function headsHidden(){
    var H=headRects(), P=panelRects(), W0=window.innerWidth, H0=window.innerHeight, n=0, list=[];
    H.forEach(function(h){ var r=h.r, a=Math.max(1e-9,(r[2]-r[0])*(r[3]-r[1])), worst=0;
      P.forEach(function(q){ var ix=Math.max(0,Math.min(r[2],q[2])-Math.max(r[0],q[0])), iy=Math.max(0,Math.min(r[3],q[3])-Math.max(r[1],q[1])); worst=Math.max(worst,ix*iy); });
      var on=Math.max(0,Math.min(r[2],W0)-Math.max(r[0],0))*Math.max(0,Math.min(r[3],H0)-Math.max(r[1],0)), hid=Math.min(a,worst+(a-on));
      if(hid>0.25*a){ n++; list.push(h.side+" head "+Math.round(100*hid/a)+"% hidden"); } });
    return {heads:H.length, hiddenOverQuarter:n, list:list};
  }
  /* Stage 3D: the landscape's orbit target against the free rectangle's centre (px), on a build with the view offset */
  function focusOffset(){
    if(typeof syncViewOffset!=="function"||camera.isOrthographicCamera) return null;
    var fr=(typeof landFreeRect==="function")?landFreeRect():MAPCAM.freeRect(), v=new V().copy(orbitTarget); camera.updateMatrixWorld(true); v.project(camera);
    var x=(v.x*0.5+0.5)*window.innerWidth, y=(-v.y*0.5+0.5)*window.innerHeight;
    return +Math.hypot(x-(fr[0]+fr[2])/2,y-(fr[1]+fr[3])/2).toFixed(3);
  }

  /* ---- pixels of a screenshot, outside the interface panels ---- */
  function panelRects(){
    var sel=[".rail",".dispatch",".legend",".timebar",".tools","#viewmode","#firstrun",".drawer","#tourbar","#selchip","#devstats","#restore","#layerpop","#vsbadge","#toast"];
    var railHidden=document.body.classList.contains("rail-hidden");
    var R=[];
    sel.forEach(function(s){ document.querySelectorAll(s).forEach(function(e){
      var cs=getComputedStyle(e); if(cs.display==="none"||cs.visibility==="hidden"||+cs.opacity<0.05||e.hidden) return;
      if((e.classList.contains("rail")&&railHidden)||(e.classList.contains("drawer")&&!e.classList.contains("on"))) return;
      var r=e.getBoundingClientRect(); if(r.width>0&&r.height>0) R.push([r.left,r.top,r.right,r.bottom]); }); });
    return R;
  }
  function pixels(b64){
    return new Promise(function(res){
      var im=new Image();
      im.onload=function(){
        var cv=document.createElement("canvas"); cv.width=im.width; cv.height=im.height;
        var x=cv.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0);
        var d=x.getImageData(0,0,cv.width,cv.height).data, R=panelRects(), n=0, blk=0, lum=0;
        function inUI(xx,y){ for(var k=0;k<R.length;k++){ var r=R[k]; if(xx>=r[0]&&xx<r[2]&&y>=r[1]&&y<r[3]) return true; } return false; }
        for(var y=0;y<cv.height;y+=2) for(var xx=0;xx<cv.width;xx+=2){
          if(inUI(xx,y)) continue;
          var o=(y*cv.width+xx)*4, mx=Math.max(d[o],d[o+1],d[o+2]); n++;
          if(mx<16) blk++; lum+=0.2126*d[o]+0.7152*d[o+1]+0.0722*d[o+2];
        }
        /* a slope clipped to black forms solid regions; a shako, a letter or a pole does not.
           Count 8x8 blocks outside the panels that are at least 90% near-black. */
        var B=8, solid=0, blocks=0;
        for(var by=0;by+B<=cv.height;by+=B) for(var bx=0;bx+B<=cv.width;bx+=B){
          if(inUI(bx,by)||inUI(bx+B-1,by+B-1)) continue;
          blocks++; var c=0;
          for(var yy=by;yy<by+B;yy++) for(var x2=bx;x2<bx+B;x2++){ var o2=(yy*cv.width+x2)*4; if(Math.max(d[o2],d[o2+1],d[o2+2])<16) c++; }
          if(c>=0.9*B*B) solid++;
        }
        res({samples:n, nearBlack:n?+(blk/n).toFixed(4):0, solidBlack:blocks?+(solid/blocks).toFixed(5):0, solidBlocks:solid, meanLum:n?+(lum/n).toFixed(1):0});
      };
      im.src="data:image/png;base64,"+b64;
    });
  }

  /* ---- Stage 8, implementation PR 8D (decisions 249 (a), 250 (b); docs/STAGE8_SPEC.md sections 8.3 and 16): the census of one whole frame,
     a harness measure (roadmap step 6's tools/step6/census.js, adapted to the pipeline since 8B) ----
     Every draw call of one frame where three r128 issues it (renderer.renderBufferDirect, wrapped for the frame and restored), by pass: "shadow"
     (the sun's map: a call with no scene, inside the world's render), "depth" (8B's ground depth for the overlays, GDEPTH's own scene, drawn
     only when its key changed), "world" (the app's scene through the world layer; with the effects off the one pass, the label layer in it),
     "labels" (the map symbols over the graded frame, the label layer), "post" (the effects' quad passes); and by what is drawn, as step 6
     labelled it (a block's figures: men and horses by the kit's geometries, guns and gear, standards; the ground, the trees, the rest by
     name). Triangles as three counts them (the geometry's index or position count within its draw range and group, times the instances of an
     instanced mesh; sprites as info counts them). The sums are reconciled with renderer.info for the same frame (the app resets it as the
     frame begins). o.cold: the depth pass's key cleared first, so the frame draws it (as a frame whose eye moved); else the cache as the view
     left it (a still eye reuses it), so that like is compared with like. o.cull: CULL.on for the frame (false: every block drawn in both passes,
     as before 8D); a build without CULL draws as it does */
  function census(o){
    o=o||{}; var hasCull=typeof CULL!=="undefined"&&typeof setCull==="function", keepCull=hasCull?CULL.on:null;
    if(hasCull&&o.cull!==undefined&&o.cull!==CULL.on) setCull(o.cull);
    if(o.cold&&typeof GDEPTH!=="undefined") GDEPTH.key=null;
    var label=new Map(), blockOf=new Map(), geos=typeof kitGeos==="function"?kitGeos():[];
    function tag(root,l,blk){ if(!root) return; root.traverse(function(x){ if(!label.has(x)){ label.set(x,l); if(blk) blockOf.set(x,blk); } }); }
    Object.keys(units).forEach(function(id){ var r=units[id], b=r.block, ud=b&&b.userData;
      if(ud){ if(ud.std) tag(ud.std,"figures: standards",b);
        if(ud.body) ud.body.traverse(function(x){ if(!x.isMesh) return; label.set(x,geos.indexOf(x.geometry)>=0?"figures: men and horses":"figures: guns and gear"); blockOf.set(x,b); }); tag(b,"figures: block other",b); }
      tag(r.smoke,"smoke"); tag(r.pad,"formation pads"); tag(r.dust,"dust"); tag(r.trail,"trails"); tag(r.conf,"ground cues: filled marks"); tag(r.foot,"ground cues: footprints (1x)"); tag(r.line,"ground cues: outlines"); });
    [["groundMesh","ground"],["apronMesh","ground"],["treeMesh","trees"],["coniferMesh","trees"],["scrubMesh","scrub"],["houseMesh","houses"],["roofMesh","roofs"],["chimneyMesh","chimneys"],["barnMesh","houses"],["plinthMesh","houses"],["thatchMesh","roofs"],["stoneMesh","walls and fences"],["fenceMesh","walls and fences"],
     ["spireMesh","spires"],["domeMesh","sky"],["sunDisc","sky"],["contourGroup","contours"],["marshGroup","marsh"],["paperGroup","paper map"],["mistGroup","mist"],
     ["analysisGroup","analysis overlay"],["eventGroup","event glyphs"],["overlayRoot","overlays (arrows)"],["planGroup","plans"],["selRing","selection ring"]].forEach(function(p){
      var x; try{ x=eval(p[0]); }catch(e){ x=null; } if(x&&x.traverse) tag(x,p[1]); });
    try{ (DRAPED||[]).forEach(function(m){ tag(m,"draped: "+((m.userData.drape&&m.userData.drape.kind)||"line")); }); }catch(e){}
    try{ (waterMeshes||[]).forEach(function(m){ tag(m,"water and ice"); }); (iceRims||[]).forEach(function(m){ tag(m,"water and ice"); }); }catch(e){}
    try{ if(SKEL.grp) tag(SKEL.grp,"evidence skeleton"); }catch(e){}
    try{ if(ROUTES.grp) tag(ROUTES.grp,"ordered routes"); }catch(e){}
    var DS=(typeof GDEPTH!=="undefined"&&GDEPTH.scene)||null, QS=(typeof FX!=="undefined"&&FX.quadScene)||null, LL=1<<(typeof LAYER_LABEL!=="undefined"?LAYER_LABEL:1);
    var rows=[], empty=0, orig=renderer.renderBufferDirect, n0=typeof GDEPTH!=="undefined"?GDEPTH.n:0;
    renderer.renderBufferDirect=function(c,sc,g,mat,obj,grp){
      var n=g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0);
      var s=Math.max(0,g.drawRange.start), e=Math.min(n,g.drawRange.start+g.drawRange.count); if(grp){ s=Math.max(s,grp.start); e=Math.min(e,grp.start+grp.count); }
      var cnt=Math.max(0,e-s), inst=obj.isInstancedMesh?obj.count:1, tri=((obj.isMesh||obj.isSprite)&&!mat.wireframe)?Math.floor(cnt/3)*inst:0;
      var pass=sc===null?"shadow":sc===DS?"depth":sc===QS?"post":sc===scene?((c.layers.mask===LL)?"labels":"world"):"other";
      /* an instanced mesh with no instance reaches three's draw but issues no call (r128's renderInstances returns at a count of 0, and
         renderer.info counts nothing): counted apart, as what an unculled frame still sets up */
      if(obj.isInstancedMesh&&inst===0){ empty++; return orig.apply(this,arguments); }
      rows.push({pass:pass, what:label.get(obj)||("other: "+(obj.name||obj.type)), tri:tri, inst:inst, fig:blockOf.has(obj), cull:!!(obj.userData&&obj.userData.cull)});
      return orig.apply(this,arguments); };
    var cf=null;
    try{ renderFrame(); cf=hasCull?{tests:CULL.frame.tests, culled:CULL.frame.culled, refresh:CULL.frame.refresh, inst:CULL.frame.inst, ms:+CULL.frame.ms.toFixed(3)}:null; }
    finally{ renderer.renderBufferDirect=orig; if(hasCull&&CULL.on!==keepCull) setCull(keepCull); }
    var info=renderer.info.render, out={calls:rows.length, empty:empty, tris:0, infoCalls:info.calls, infoTris:info.triangles, byPass:{}, byWhat:{}, figures:{calls:0,tris:0}, figByPass:{},
      depthDrawn:typeof GDEPTH!=="undefined"?GDEPTH.n>n0:false, cull:cf, cullOn:hasCull?(o.cull!==undefined?!!o.cull:keepCull):null, cold:!!o.cold,
      fx:typeof FX!=="undefined"?!!FX.on:null, lowTier:typeof lowTier!=="undefined"?!!lowTier:null, shadow:!!(typeof sun!=="undefined"&&sun.castShadow&&renderer.shadowMap.enabled),
      factor:typeof DISPLAY!=="undefined"?DISPLAY.factor:null, mode:typeof mode!=="undefined"?mode:null, buffer:[renderer.getContext().drawingBufferWidth,renderer.getContext().drawingBufferHeight]};
    function add(t,k,r){ var x=t[k]||(t[k]={calls:0,tris:0}); x.calls++; x.tris+=r.tri; }
    rows.forEach(function(r){ out.tris+=r.tri; add(out.byPass,r.pass,r); add(out.byWhat,r.pass+" | "+r.what,r); if(r.fig){ out.figures.calls++; out.figures.tris+=r.tri; add(out.figByPass,r.pass,r); } });
    out.reconciled=out.calls===out.infoCalls&&out.tris===out.infoTris;
    return out;
  }
  /* the frame with and without culling, drawn from the same state and read from the drawing buffer at once (the frame the canvas shows); twice
     with it, so that a view whose two renders differ is told apart from a culling that changes the picture. Pixels differing in any channel.
     Since 8E's prerequisite (the audit of 8D: a count of differing pixels was excused by an equal count of repeat differences anywhere else) the
     differences are located, not only counted: px the pixels where the culled frame differs from the unculled, repeatPx those where two renders
     of the culled frame differ; outside the pixels of px where the two culled renders agree (a difference the repeat cannot explain), shared the
     pixels in both, worse those of shared where the culled-unculled difference exceeds the repeat's own at that pixel; and the first pixels of
     each set by coordinates (x, y from the top) and their channels, for whoever must investigate */
  function cullEquiv(){
    if(typeof CULL==="undefined"||typeof setCull!=="function") return null;
    var gl=renderer.getContext(), keep=CULL.on, w=gl.drawingBufferWidth, h=gl.drawingBufferHeight;
    function grab(){ renderFrame(); var b=new Uint8Array(w*h*4); gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b); return b; }
    function at(i){ return [(i>>2)%w, h-1-Math.floor((i>>2)/w)]; }
    function locate(A,B,A2){ var px=0, max=0, rep=0, out=0, sh=0, worse=0, so=[], sr=[];
      for(var i=0;i<A.length;i+=4){ var e=Math.max(Math.abs(A[i]-B[i]),Math.abs(A[i+1]-B[i+1]),Math.abs(A[i+2]-B[i+2])), r=Math.max(Math.abs(A[i]-A2[i]),Math.abs(A[i+1]-A2[i+1]),Math.abs(A[i+2]-A2[i+2]));
        if(r){ rep++; if(sr.length<8) sr.push(at(i).concat([A[i],A[i+1],A[i+2],A2[i],A2[i+1],A2[i+2]])); }
        if(!e) continue; px++; if(e>max) max=e;
        if(r){ sh++; if(e>r) worse++; } else { out++; if(so.length<8) so.push(at(i).concat([A[i],A[i+1],A[i+2],B[i],B[i+1],B[i+2]])); } }
      return {px:px, max:max, repeatPx:rep, outside:out, shared:sh, worse:worse, firstOutside:so, firstRepeat:sr}; }
    try{ setCull(true); var A=grab(), A2=grab(), cu=CULL.frame.culled, te=CULL.frame.tests; setCull(false); var B=grab(); setCull(true);
      var L=locate(A,B,A2); L.w=w; L.h=h; L.culled=cu; L.tests=te; return L; }
    finally{ setCull(keep); }
  }

  /* the final audits' Stage 5, WP-08 (CL-MAP-06): the caption's parts at each clock in Study and Watch, read as shown (judged by thresholds.js
     checkLive's narrow block, CAPTION): each part (the act, the phase, each event's name, each reading) shown, given way (fit-off) or neither, the
     width of it the caption shows, whether it is cut; the shown children's sequence (a separator or a part); whether the caption shows the
     readings at this presentation (Watch; Study without the Now tab) */
  function captionParts(clocks){ var out=[];
    ["study","watch"].forEach(function(pres){ clocks.forEach(function(t){ setPresentation(pres); setClock(t,{instant:true,force:true,camera:false}); _sitKey=""; paintSituation();
      var c=document.getElementById("tb-cap"), cr=c.getBoundingClientRect(), sh=function(e){ return getComputedStyle(e).display!=="none"; };
      var part=function(e,kind){ var r=e.getBoundingClientRect(), box=e.closest(".ev"), b=box?box.getBoundingClientRect():r, off=!!e.closest(".fit-off");
        return {kind:kind, shown:sh(e)&&!off&&!(box&&!sh(box)), off:off, w:+Math.max(0,Math.min(r.right,b.right,cr.right)-Math.max(r.left,cr.left)).toFixed(1),
          cut:e.scrollWidth>e.clientWidth+1||r.right>cr.right+0.5||(!!box&&r.right>b.right+0.5)}; };
      var P=[], act=c.querySelector(".act"), ph=c.querySelector(".cap-ph");
      if(act) P.push(part(act,"act")); if(ph) P.push(part(ph,"phase"));
      [].forEach.call(c.querySelectorAll(".ev .evt"),function(e){ P.push(part(e,"event")); });
      [].forEach.call(c.querySelectorAll(".der"),function(e){ P.push(part(e,"reading")); });
      var seq=[].filter.call(c.children,sh).map(function(k){ return k.classList.contains("sep")?"sep":"part"; });
      /* where the act or the phase is shown: the first of the first reading, the event and the second reading given way (decision 159's order; the
         first reading skipped where it cannot stand whole in the box alone), shown in their room (the act and the phase given way, the parts shown
         kept, the separators as the parts need them), read and put back: whether it would end inside the box, any reading cut, its names' widths */
      var room=null, kids=[].slice.call(c.children), act2=c.querySelector(".act"), ph2=c.querySelector(".cap-ph");
      if([act2,ph2].some(function(e){ return e&&sh(e); })){
        var all=[].slice.call(c.querySelectorAll("*")), keep=all.map(function(e){ return e.className; });
        var D=[].slice.call(c.querySelectorAll(".der")), ev=c.querySelector(".ev");
        var seps=function(){ kids.forEach(function(k){ if(k.classList.contains("sep")) k.classList.remove("fit-off"); }); var V=kids.filter(sh);
          for(var j=0;j<V.length;j++){ if(!V[j].classList.contains("sep")) continue; if(j===0||j===V.length-1||V[j+1].classList.contains("sep")){ V[j].classList.add("fit-off"); V.splice(j,1); j--; } } };
        var read=function(){ var last=null; for(var j=kids.length-1;j>=0;j--) if(sh(kids[j])){ last=kids[j]; break; }
          var b=c.getBoundingClientRect(); return {over:!!last&&last.getBoundingClientRect().right>b.right+0.5, readingCut:D.some(function(d){ return sh(d)&&!d.closest(".fit-off")&&d.scrollWidth>d.clientWidth+1; }),
            names:ev&&sh(ev)?[].map.call(ev.querySelectorAll(".evt"),function(e){ var r=e.getBoundingClientRect(), er=ev.getBoundingClientRect(); return {w:+Math.max(0,Math.min(r.right,er.right,b.right)-r.left).toFixed(1), cut:e.scrollWidth>e.clientWidth+1||r.right>er.right+0.5}; }):[]}; };
        var restore=function(){ all.forEach(function(e,i){ e.className=keep[i]; }); };
        var X=null, d0alone=null;
        if(D[0]&&D[0].classList.contains("fit-off")){ kids.forEach(function(k){ k.classList.add("fit-off"); }); D[0].classList.remove("fit-off"); seps(); d0alone=read(); restore(); }
        [[D[0],"reading"],[ev,"event"],[D[1],"reading"]].forEach(function(q){ if(X||!q[0]) return; if(!q[0].classList.contains("fit-off")) return;
          if(q[0]===D[0]&&d0alone&&(d0alone.over||d0alone.readingCut)) return; X=q; });
        if(X){ [act2,ph2].forEach(function(e){ if(e) e.classList.add("fit-off"); }); X[0].classList.remove("fit-off"); seps(); room=Object.assign({kind:X[1]},read()); restore(); } }
      out.push({w:innerWidth, h:innerHeight, pres:presentation, clock:fmtClock(t), readings:presentation==="watch"||document.body.classList.contains("no-dispatch"), parts:P, seq:seq.join(","), room:room}); }); });
    setPresentation("study"); return out; }

  window.__aus={apply:apply, metrics:metrics, pixels:pixels, rg:rg, groundMax:groundMax, figures:figures, census:census, cullEquiv:cullEquiv,
                overlaps:overlaps, aimOf:aimOf, effVisible:effVisible, unobstructed:unobstructed, textContrast:textContrast, tierNames:tierNames, inkOff:inkOff, casedCount:casedCount, layerTexts:layerTexts,
                legendOverDispatch:legendOverDispatch, headRects:headRects, paperMap:paperMap, legendOverPanels:legendOverPanels, docking:docking, timeline:timeline, derivedModel:derivedModel, phaseLabels:phaseLabels, headsHidden:headsHidden, focusOffset:focusOffset, smokeShare:smokeShare, confShare:confShare,
                state:state, features:features, camState:camState, readCanvas:readCanvas, captionParts:captionParts};
})();

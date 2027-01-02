/* The phone's tall picture (docs/window-height-2027-01/README.md): the live block "winsize" (check:selftest and check:visual; alone on any build by
   tools/post-audit/blocks.js --only winsize). A phone's page, 390 x 844, its window made shorter by 160 px, as Safari's bars make it, four times over:
     told    as browsers do it: the page hears "resize" once, from the browser, and says none itself
     lost    the browser's "resize" never reaches the page
     stale   it does, but the height read then, and for 300 ms after, is the old one
     pinched the page zoomed by two fingers, the window's size read as the part in sight: the picture must stay as it is
   After each: the picture (renderer.getSize, the canvas, the camera's shape) against the window; every event's mark in sight at four hours looked for where the picture shows it, as
   a tap looks (mlPhoneGlyphs); one of them tapped by a finger; the "resize" the page said itself. judge() below holds them. What Safari does is emulated: no Safari is run */
"use strict";
const TR=require("./three-route.js");
const W=390, TALL=844, SHORT=684, CLOCKS=[525,600,720,870];
/* in the page: the browser's own "resize" kept from it, or its height held back; what the page says itself counted */
const LIB=`window.__ws=(function(){ var mode="told", until=0, own=0, heard=0, D=Object.getOwnPropertyDescriptor(window,"innerHeight"), DW=Object.getOwnPropertyDescriptor(window,"innerWidth"), V=window.visualViewport, S=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(V),"scale");
  Object.defineProperty(window,"innerHeight",{configurable:true,get:function(){ var h=D.get.call(window); return mode==="pinched"?Math.round(h/2):performance.now()<until?${TALL}:h; }});
  Object.defineProperty(window,"innerWidth",{configurable:true,get:function(){ var w=DW.get.call(window); return mode==="pinched"?Math.round(w/2):w; }});
  Object.defineProperty(V,"scale",{configurable:true,get:function(){ return mode==="pinched"?2:S.get.call(V); }});
  window.addEventListener("resize",function(e){ if(!e.isTrusted){ own++; return; } heard++; if(mode==="lost") e.stopImmediatePropagation(); if(mode==="stale"&&D.get.call(window)===${SHORT}) until=performance.now()+300; },true);
  return { set:function(m){ mode=m; own=0; heard=0; until=0; }, real:function(){ return [DW.get.call(window),D.get.call(window)]; }, said:function(){ return {own:own,heard:heard}; } }; })();`;
function read(clocks){ const r=renderer.getSize(new THREE.Vector2()), c=renderer.domElement.getBoundingClientRect(), v=new THREE.Vector3(), o={window:__ws.real(), picture:[r.x,r.y], canvas:[c.left,c.top,c.width,c.height].map(Math.round), aspect:+landCam.aspect.toFixed(4), said:__ws.said(), marks:0, found:0, tap:null};
  const foot=document.querySelector(".timebar").getBoundingClientRect().top;
  clocks.forEach(t=>{ setClock(t,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(3); updateEventLayer(); landCam.updateMatrixWorld();
    eventMarks.forEach(k=>{ if(!k.sp.visible||!(k.m.opacity>0.05)) return; v.copy(k.sp.position).project(camera); const x=c.left+(v.x*.5+.5)*c.width, y=c.top+(-v.y*.5+.5)*c.height; if(v.z>1||x<4||x>innerWidth-4||y<4||y>foot-4) return;
      o.marks++; const g=mlPhoneGlyphs(x,y); if(g.some(e=>e.id===k.e.id)) o.found++;
      if(document.elementFromPoint(x,y)===renderer.domElement&&!mlHit(x,y)) o.tap={t:t,id:k.e.id,x:x,y:y}; }); });   /* a mark under no name, so that the tap's answer is the mark's */
  return o; }
/* waited for in the page's own animation frames, never for a time alone: while software drawing is behind, a page has no frame for seconds, and then neither hears nor does anything
   (on GitHub, 2 January 2027, the picture was still short 0.7 s after the window was made tall, and the case that came next judged nothing). real: the window itself has that height;
   same: and the picture with it, or 120 frames and 3 s have passed without (the judge says so); frames: 40 frames and a second */
const real=(p,h)=>p.waitForFunction(x=>__ws.real()[1]===x,h,{timeout:120000,polling:50});
const waits=(p,same)=>p.evaluate(q=>new Promise(r=>{ const t=performance.now(), v=new THREE.Vector2(); let n=0; (function f(){ const d=performance.now()-t, s=renderer.getSize(v), w=__ws.real(); n++;
  if(q?(s.x===w[0]&&s.y===w[1])||n>120&&d>3000:n>40&&d>1000) r(); else requestAnimationFrame(f); })(); }),!!same);
const same=p=>waits(p,true), frames=p=>waits(p,false);
async function runBlock(open,o){ const p=await open([W,TALL],"ios"), R={};
  try{ await p.addInitScript(LIB); await p.reload({waitUntil:"commit"}); await TR.waitBoot(p);   /* ahead of the page's own listeners, or nothing could be kept from it */
    await p.tap("#fr-close",{timeout:120000});
    await p.evaluate(()=>{ window.__wr=renderer.render; renderer.render=function(s,c){ s.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; AUSTERLITZ_DEBUG.applyCase({t:600,presentation:"watch",mode:"terrain",cam:VANTAGE.plan},null); AUSTERLITZ_DEBUG.settle(4); });   /* no picture drawn: nothing below reads one */
    for(const m of ["told","lost","stale","pinched"]){ await p.evaluate(x=>{ select(null,null); __ws.set("told"); },m); await p.setViewportSize({width:W,height:TALL}); await real(p,TALL); await same(p); await frames(p);
      const before=await p.evaluate(()=>{ const s=renderer.getSize(new THREE.Vector2()); return [s.x,s.y]; }); await p.evaluate(x=>__ws.set(x),m);
      if(m!=="pinched"){ await p.setViewportSize({width:W,height:SHORT}); await real(p,SHORT); await same(p); } await frames(p);
      if(m==="pinched"){ R[m]=await p.evaluate(b=>{ const s=renderer.getSize(new THREE.Vector2()); return {before:b,picture:[s.x,s.y],said:__ws.said(),read:[innerWidth,innerHeight]}; },before); }
      else { const r=await p.evaluate(read,CLOCKS); r.before=before; if(r.tap){ await p.evaluate(t=>{ setClock(t,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(3); },r.tap.t); await p.touchscreen.tap(r.tap.x,r.tap.y);
          await p.waitForFunction(()=>!!selection||!document.getElementById("evpick").hidden,null,{timeout:60000,polling:50}).catch(()=>{});
          r.opened=await p.evaluate(()=>({sel:selection&&selection.kind+":"+selection.id, choice:!document.getElementById("evpick").hidden})); } R[m]=r; }
      o.log("winsize "+m+": "+JSON.stringify(R[m])); }
    await p.evaluate(()=>{ __ws.set("told"); renderer.render=window.__wr; }); }
  finally { await p.context().close(); }
  return R; }
function judge(R){ const f=[], w="the picture and the window: ";
  if(!R) return [w+"not run"];
  for(const m of ["told","lost","stale"]){ const r=R[m], n=w+m+": "; if(!r){ f.push(n+"not run"); continue; }
    if(r.before.join()!==[W,TALL].join()||r.window.join()!==[W,SHORT].join()) f.push(n+"the window was not made shorter: "+r.before+" to "+r.window);
    if(r.picture.join()!==r.window.join()||r.canvas.join()!==[0,0].concat(r.window).join()) f.push(n+"a picture of "+r.picture.join(" x ")+" in a window of "+r.window.join(" x "));
    if(Math.abs(r.aspect-r.window[0]/r.window[1])>0.001) f.push(n+"the camera's shape "+r.aspect+" is not the window's");
    if(!(r.marks>=4)) f.push(n+"only "+r.marks+" marks in sight: nothing was tested"); else if(r.found!==r.marks) f.push(n+(r.marks-r.found)+" of "+r.marks+" events' marks are not where a tap looks");
    if(!r.opened||!(/^e:/.test(r.opened.sel||"")||r.opened.choice)) f.push(n+"a finger on "+(r.tap&&r.tap.id)+"'s mark opened "+(r.opened&&r.opened.sel||"nothing"));
    if(m==="told"?r.said.own!==0||r.said.heard!==1:!(r.said.own>=1&&r.said.own<=2)) f.push(n+"the page said \"resize\" "+r.said.own+" times itself and heard the browser's "+r.said.heard); }
  const q=R.pinched; if(!q) f.push(w+"pinched: not run"); else { if(q.read.join()===q.before.join()) f.push(w+"pinched: the window's size not read as the part in sight: nothing was tested"); if(q.picture.join()!==q.before.join()||q.said.own) f.push(w+"pinched larger, the picture went from "+q.before.join(" x ")+" to "+q.picture.join(" x ")); }
  return f; }
module.exports={runBlock,judge};

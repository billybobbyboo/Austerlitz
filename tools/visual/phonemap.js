/* The December 2026 roadmap's PR 5, parts 2 to 4 (docs/audit-2026-12/ROADMAP.md; MA-20, UA-14): the live block "phonemap" (check:selftest and check:visual; alone on any
   build by tools/post-audit/blocks.js --only phonemap). A phone's map, by real taps, keys and a real pointer, on emulated phones (Chromium's emulation: a coarse
   pointer, an iPhone's user agent) and in a desktop's window as narrow:
     cover   390 x 844 and 844 x 390, the Landscape with counters and the paper map, at 04:00, 09:00 and 16:00: the share of the free map under the counters and their
             name plates (the audit's j12.js: a grid of 2 px); each drawn counter's name plate against the rule, worked out here from the data (named()); each
             counter's echelon, nation, grade, status, spoken name and target
     events  every ten minutes of the day on the three maps, and while the clock plays, frame by frame: never two events' words at once, those of the event
             that leads the caption; every other event's mark drawn, on the screen at least 20 px across, and a tap on it opens it (at once, or by the chooser where a finger
             cannot tell two apart)
     reading "Whose eyes?", each headquarters: no name and no event's words that would tell what it does not know
     press   a tap on a counter selects it and its name shows; a key's focus and a pointer's hover show it, and it goes when they leave
     turned  the phone turned while the clock plays, both ways, with the focus on the grip, the Menu's button, Play and a counter; the sheet and the Menu by the keyboard
   judge() below holds them. Nothing here is a time. */
"use strict";
const PF=require("./paperframe.js");
const COVER=0.25, HOURS=[240,540,960], MAPS=["hybrid","staff"];
/* one view has a limit of its own since 26 December 2026, on the owner's word ("Yes.", asked with the number named): the upright phone's paper map at 09:00, the same 14 counters over a free map
   16 px shorter, since the sheet under it now says "plotted strength unchanged" (Kamensky's brigade climbs the heights later; CHANGELOG.md, the history audit's open questions). GitHub's measure
   (Chromium 141), the same in two runs on cc74135; 0.246 until then. A second since 28 December 2026, on the owner's word ("Yep change them", asked with the number named): the phone held
   sideways, the same map and hour. d'Hautpoul and Bagration go further north at 12:45, the map framed on the day's ground is drawn smaller, and a fourteenth counter finds room (CHANGELOG.md, the
   last of the history audit). GitHub's measure, the same in two runs on e84e41d; 0.213 until then.
   On 29 December 2026, on the owner's word ("Yes", asked with both numbers named), the first went from 0.2546 to 0.2561 and the second was given up: the II Column's place at nightfall is no
   longer the southern edge of that ground, the map is drawn 2.4% larger, and the sideways phone's fourteenth counter no longer finds room, so that view measures 0.205 and keeps COVER again.
   GitHub's measure (Chromium 141), the same in two runs on faadcce. Every other view keeps COVER.
   On 2 January 2027, on the owner's word ("Yes", asked with both numbers named), 0.2561 to 0.2562: Vandamme forms across the redrawn Goldbach at phase 2, 0.22 km east, so at 09:00 his counter
   stands elsewhere on his climb; the same 14 counters. GitHub's measure, the same in three runs (e8381cf1 twice, 373d2c02); 0.2557 on main.
   On 2 January 2027, the owner's word of 2 January 2027 ("yes to all six"), the sideways phone's Landscape with counters at 09:00 gets a line of its own, 0.2536: on the
   real ground its 14 counters stand slightly otherwise. GitHub's measure 0.2535, the same in four runs (c6d942f the last) */
const COVER_AT={"390x844 staff 540":0.2562, "844x390 hybrid 540":0.2536};
const still=p=>p.evaluate(()=>{ if(window.__swr) return; window.__swr=renderer.render; renderer.render=function(s,c){ s.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; });
const stay=(p,n)=>p.evaluate(k=>AUSTERLITZ_DEBUG.settle(k),n||4);
const close=async p=>{ const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); };
/* in the page: what the block reads, once */
const LIB=`window.__pm=(function(){
  function sel(k,id){ return !!selection&&selection.kind===k&&selection.id===id; }
  function live(){ return EVENTS.filter(function(e){ return evWeight(e,clock)>0.3; }); }
  /* the counters the rule names, from the data: for each formation a live event names, the first of it and its superiors whose counter is on the map, a superior headquarters
     excepted; under a reading only by an event of the side it commands, once begun */
  function named(){ var o={}; live().forEach(function(e){ if(commandView!=="none"&&!(e.side===commandView&&evWindow(e)[0]<=clock)) return;
    (e.forms||[]).forEach(function(id){ var x=id; while(x){ var it=ML.items["c:"+x], up=it&&it.eFrame===ML.frame; if(up&&(x===id||FORMATIONS[x].arm!=="hq")){ o[x]=1; return; } x=FORMATIONS[x].parent; } }); }); return o; }
  function counters(){ return Object.keys(ML.items).filter(function(k){ var it=ML.items[k]; return k.slice(0,2)==="c:"&&it.eFrame===ML.frame&&it.el.classList.contains("on"); }).map(function(k){ return k.slice(2); }); }
  function vis(e){ if(!e) return false; var c=getComputedStyle(e), r=e.getBoundingClientRect(); return c.display!=="none"&&c.visibility!=="hidden"&&r.width>0&&r.height>0; }
  function plate(id){ return vis(ML.items["c:"+id].el.querySelector(".mlc-text")); }
  function words(){ return Object.keys(ML.items).filter(function(k){ var it=ML.items[k]; return k.slice(0,2)==="e:"&&vis(it.el)&&(it.el.classList.contains("on")||it.el.classList.contains("ml-fading"))&&+getComputedStyle(it.el).opacity>0; }).map(function(k){ return k.slice(2); }); }
  function marks(){ return eventMarks.filter(function(k){ return k.sp.visible&&k.m.opacity>0.05; }).map(function(k){ var v=k.sp.position.clone().project(camera); return {id:k.e.id, x:(v.x*0.5+0.5)*innerWidth, y:(-v.y*0.5+0.5)*innerHeight, px:2*k.r/worldPerPx(k.world), labelOn:k.labelOn}; }); }
  function read(){ mlLayout();
    var f=mode==="staff"?MAPCAM.freeRect():landFreeRect(), L=counters(), B=L.map(function(id){ return ML.items["c:"+id].el.getBoundingClientRect(); }), n=0, c=0, x, y, i;
    for(x=f[0]+1;x<f[2];x+=2) for(y=f[1]+1;y<f[3];y+=2){ n++; for(i=0;i<B.length;i++) if(x>=B[i].left&&x<B[i].right&&y>=B[i].top&&y<B[i].bottom){ c++; break; } }
    var R=named(), bad=[];
    L.forEach(function(id,j){ var it=ML.items["c:"+id], e=it.el, F=FORMATIONS[id], q=function(s){ return e.querySelector(s); }, st=liveStatus(id,curPhase), cf=aggConf(id,curPhase), P=plate(id);
      if(P!==!!(R[id]||sel("f",id))) bad.push(id+(P?": its name shown outside the rule":": its name missing"));
      if(P){ var t=q(".mlc-text"); if(t.scrollWidth>t.clientWidth+1||t.textContent.indexOf(shortName(F))<0) bad.push(id+": its name cut"); }
      if(ECHELON[F.ech]&&!vis(q(".mlc-ech"))) bad.push(id+": no echelon"); if(!vis(q(".mlc-tag"))) bad.push(id+": no nation");
      if(commandView==="none"){ if(cf&&cf!=="A"&&!(vis(q(".mlc-badge"))&&q(".mlc-badge").textContent===cf)) bad.push(id+": no grade letter "+cf); if(st&&STATUS[st]&&!vis(q(".mlc-ic"))&&!vis(q(".mlc-st"))) bad.push(id+": no status"); }
      var a=e.getAttribute("aria-label")||""; if(a.indexOf(F.name)!==0||(st&&STATUS[st]&&commandView==="none"&&a.indexOf(STATUS[st].label.toLowerCase())<0)||a.indexOf("position grade")<0) bad.push(id+": spoken as \\""+a+"\\"");
      if(B[j].width<24||B[j].height<24) bad.push(id+": "+Math.round(B[j].width)+" x "+Math.round(B[j].height)+" px");
      [].forEach.call(e.querySelectorAll(".mlc-ech,.mlc-badge,.mlc-ic,.mlc-frame,.mlc-text"),function(k){ if(!vis(k)) return; var r=k.getBoundingClientRect(); if(r.left<B[j].left-1||r.right>B[j].right+1||r.top<B[j].top-1||r.bottom>B[j].bottom+1) bad.push(id+": "+k.className+" outside its box"); }); });
    return {clock:clock, map:mode, cover:+(c/n).toFixed(4), n:L.length, names:L.filter(plate), rule:Object.keys(R), bad:bad}; }
  function one(){ mlLayout(); var W=words(), e=leadEvent(clock), M=marks(), f=mode==="staff"?MAPCAM.freeRect():landFreeRect(); var lead=e&&M.filter(function(m){ return m.id===e.id; })[0];
    return {clock:clock, words:W, lead:e?e.id:null, leadOn:!!(lead&&lead.labelOn&&lead.x>f[0]&&lead.x<f[2]&&lead.y>f[1]&&lead.y<f[3]), marks:M}; }
  return {read:read, one:one, words:words, plate:plate, counters:counters, sel:sel, named:named, live:live, marks:marks};
})();`;
const focusNow=()=>{ const a=document.activeElement; return !a||a===document.body||a===document.documentElement?null:{id:a.id||a.getAttribute("aria-label")||a.className||a.tagName, item:a.className.indexOf("mlc")>=0, shown:shown(a)&&!a.closest("[inert]")}; };
async function start(open,vp,dev){ const p=await open(vp,dev); await still(p); await p.evaluate(LIB); await stay(p,4); await (dev?p.tap("#fr-close",{timeout:120000}):p.click("#fr-close",{timeout:120000})); await stay(p,4); return p; }
async function toMap(p,m){ if(await p.isVisible("#menubtn")) await p.tap("#menubtn",{timeout:120000}); await p.tap("#layersbtn",{timeout:120000}); await p.tap('.mode-btn[data-m="'+m+'"]',{timeout:120000}); await p.tap("#layerclose",{timeout:120000}); await stay(p,4); }
/* the phase chosen as a visitor does (the sheet's list on a phone held upright, the timeline's phases else), which glides the eye to its view; then the clock, by the rail's keys */
async function seek(p,t,mouse){
  const ph=await p.evaluate(t=>phaseAt(t),t), up=await p.isVisible("#dgrip"), press=l=>mouse?l.click({timeout:120000}):l.tap({timeout:120000});
  if(up){ await press(p.locator("#dgrip")); await stay(p,2); await press(p.locator("#phlist .ph-item").nth(ph)); await stay(p,2); if(await p.evaluate(()=>document.body.classList.contains("dsheet-open"))) await press(p.locator("#dgrip")); }
  else await press(p.locator("button.step").nth(ph));
  await stay(p,120); const c=await PF.railTo(p,t); await stay(p,60); return c;
}
/* the counters' cover and names, the marks and what a tap on each opens */
async function cover(p,vp,log){
  const R={vp:vp.join("x"), at:[], taps:[], day:[], reading:[], press:null}, up=vp[0]<vp[1];
    for(const m of MAPS){ await toMap(p,m);
      for(const t of HOURS){ await seek(p,t); R.at.push(await p.evaluate(()=>__pm.read())); }
      /* the marks: 09:20, four live, and noon, three on one place */
      for(const t of (up?[560,720]:[560])){ await seek(p,t); const M=await p.evaluate(()=>{ const f=mode==="staff"?MAPCAM.freeRect():landFreeRect(), lead=(leadEvent(clock)||{}).id; return __pm.one().marks.filter(k=>k.id!==lead&&k.x>f[0]&&k.x<f[2]&&k.y>f[1]&&k.y<f[3]); });
        for(const k of M){ const at=await p.evaluate(id=>{ mlLayout(); const L=__pm.marks(), k=L.filter(q=>q.id===id)[0]; return k&&[k.x,k.y,L.filter(q=>q!==k&&Math.hypot(q.x-k.x,q.y-k.y)<=11).length]; },k.id); await p.touchscreen.tap(at[0],at[1]); await stay(p,2);
          const r=await p.evaluate(()=>({sel:selection&&selection.kind==="e"?selection.id:null, pick:document.getElementById("evpick").hidden?null:[].map.call(document.querySelectorAll("#evpick .evp-b"),b=>b.getAttribute("data-ev")), clock:clock}));
          let via=null, box=null; if(r.pick){ box=await p.evaluate(()=>{ const r=document.getElementById("evpick").getBoundingClientRect(); return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight; }); await p.tap('#evpick .evp-b[data-ev="'+k.id+'"]',{timeout:60000}).catch(()=>{}); await stay(p,2); via=await p.evaluate(()=>selection&&selection.kind==="e"?selection.id:null); }
          const w=await p.evaluate(()=>{ mlLayout(); return {words:__pm.words(), title:(document.querySelector("#drawer h2")||{}).textContent||"", open:shown(document.getElementById("drawer")), clock:clock}; });
          R.taps.push({map:m, t:t, id:k.id, px:+k.px.toFixed(1), near:at[2], sel:r.sel, pick:r.pick, box:box, via:via, words:w.words, open:w.open, same:w.clock===t}); await p.evaluate(()=>{ select(null,null); }); await stay(p,30); } }
    }
    /* the day on the three maps, every ten minutes; then each headquarters' reading */
    for(const m of ["terrain","hybrid","staff"]){ if(m!==(await p.evaluate(()=>mode))) await toMap(p,m);
      R.day=R.day.concat(await p.evaluate(m=>{ const o=[]; for(let t=T_MIN;t<=T_MAX;t+=10){ setClock(t,{camera:false}); AUSTERLITZ_DEBUG.settle(2); const q=__pm.one(); o.push({map:m, clock:t, words:q.words, lead:q.lead, leadOn:q.leadOn, small:q.marks.filter(k=>k.px<20).map(k=>k.id+" "+k.px.toFixed(1))}); } return o; },m));
      if(up) for(const v of ["fr","al"]) R.reading=R.reading.concat(await p.evaluate(([m,v])=>{ const o=[]; setCommandView(v); for(let t=T_MIN;t<=T_MAX;t+=20){ setClock(t,{camera:false}); AUSTERLITZ_DEBUG.settle(2); mlLayout(); const n=m==="terrain"?null:__pm.read();
          const L=__pm.live().filter(e=>e.side===v&&evWindow(e)[0]<=t).map(e=>e.id), ok={}; L.forEach(id=>EVENTS.find(e=>e.id===id).forms.forEach(f=>{ for(let x=f;x;x=FORMATIONS[x].parent) ok[x]=1; }));
          o.push({map:m, view:v, clock:t, words:__pm.words().filter(id=>L.indexOf(id)<0), names:n?n.names.filter(id=>!ok[id]):[], bad:n?n.bad.filter(b=>/rule|missing/.test(b)):[], of:n?n.names.length:0}); } setCommandView("none"); return o; },[m,v])); }
    /* a tap on a counter whose name does not show: its dossier, and its name on the map where the dossier leaves its place clear (the tap moves nothing). Its place is read from the
       ground, not from it.sx, which the layer leaves as it last was for an item that has gone off the screen (December 2026: a counter 25 px outside it was called clear). Up to
       five, until three stand clear */
    await toMap(p,"hybrid"); await seek(p,540); R.press=[];
    for(let i=0;i<5&&R.press.filter(q=>q.clear).length<3;i++){ const id=await p.evaluate(D=>{ mlLayout(); const f=landFreeRect(); return __pm.counters().filter(id=>{ const r=ML.items["c:"+id].el.getBoundingClientRect(); return D.indexOf(id)<0&&!__pm.plate(id)&&r.left>f[0]&&r.right<f[2]&&r.top>f[1]&&r.bottom<f[3]; }).sort((a,b)=>ML.items["c:"+a].sy-ML.items["c:"+b].sy)[0]||null; },R.press.map(q=>q.id)); if(!id) break;
      const at=await p.evaluate(id=>{ const r=ML.items["c:"+id].el.getBoundingClientRect(); return [r.left+20,r.top+27]; },id); await p.touchscreen.tap(at[0],at[1]); await stay(p,12);
      const r=await p.evaluate(id=>{ mlLayout(); const it=ML.items["c:"+id], f=landFreeRect(), P=mlPanels(), b=it.el.getBoundingClientRect(), g=it.world.clone().project(camera), gx=(g.x*0.5+0.5)*(renderer.domElement.clientWidth||innerWidth), gy=(-g.y*0.5+0.5)*viewH(), clear=gx>f[0]&&gx<f[2]&&gy>f[1]&&gy<f[3]; return {id:id, sel:__pm.sel("f",id), name:it.state==="on"&&__pm.plate(id), clear:clear, title:(document.getElementById("drawer").textContent||"").indexOf(FORMATIONS[id].name)>=0, open:shown(document.getElementById("drawer")), under:it.state==="on"&&P.some(q=>b.left<q[2]-1&&b.right>q[0]+1&&b.top<q[3]-1&&b.bottom>q[1]+1)}; },id);
      if(r.open) await p.tap("#drawer-close",{timeout:60000}); else await p.evaluate(()=>select(null,null)); await p.waitForTimeout(700); await stay(p,6); r.after=await p.evaluate(id=>{ mlLayout(); return __pm.plate(id)&&!__pm.sel("f",id); },id); R.press.push(r); }
    log("  phonemap "+R.vp+": "+R.at.map(a=>a.map+" "+PF_hm(a.clock)+" "+(100*a.cover).toFixed(1)+"% ("+a.n+")").join(", ")+"; "+R.taps.length+" marks tapped");
  return R;
}
const PF_hm=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.round(t%60)).padStart(2,"0");
/* the clock played by its button, every frame the app itself lays out read as it is drawn */
async function play(p,vp,m,t0,min,log){
    if(m!==(await p.evaluate(()=>mode))) await toMap(p,m); await PF.railTo(p,t0); await stay(p,20);
    for(let i=0;i<4&&!(await p.evaluate(()=>speed>=2));i++) await (await p.isVisible("#speedbtn")?p.tap("#speedbtn"):p.locator(".spd").last().tap());
    await p.evaluate(()=>{ window.__fr=[]; if(window.__frOn) return; __frOn=1; const L=mlLayout; mlLayout=function(){ const r=L.apply(this,arguments); if(playing){ const e=leadEvent(clock); __fr.push([+clock.toFixed(2),__pm.words(),e&&e.id,mode==="terrain"?null:__pm.counters().filter(id=>__pm.plate(id)!==!!__pm.named()[id])]); } return r; }; });
    await p.tap("#play"); await p.waitForFunction(t=>clock>=t||!playing,t0+min,{timeout:60000,polling:200}).catch(()=>{}); const s=await p.evaluate(()=>({clock:clock, playing:!!playing, fr:__fr})); await p.tap("#play");
    const F=s.fr, R={vp:vp.join("x"), map:m, from:t0, to:+s.clock.toFixed(1), playing:s.playing, frames:F.length, two:F.filter(f=>f[1].length>1).slice(0,4), wrong:F.filter(f=>f[1].some(id=>id!==f[2])).slice(0,4), withWords:F.filter(f=>f[1].length).length, leads:[...new Set(F.map(f=>f[2]))], names:F.filter(f=>f[3]&&f[3].length).slice(0,4)};
    log("  phonemap Play "+R.vp+" "+m+" from "+PF_hm(t0)+": "+R.frames+" frames to "+PF_hm(R.to)+", words in "+R.withWords+", leads "+R.leads.join(", ")); return R;
}
/* a panel opened over a still eye: the picture shifts to the new free middle, and one pass of the names laid out at each of its moments, the machine's pace left out. Whatever that
   pass did, the names at rest are those of the same view reached without a shift, each in its place. "hard" counts the moments that put it to the test: a name sent to its other
   side, another dropped */
async function shift(p,log){
  const R=await p.evaluate(()=>{ const out={at:[], moments:0, hard:0, lost:[], moved:[]}, click=s=>document.querySelector(s).click(), still=()=>{ lastInput=-1e9; panelMoveUntil=0; }, now=()=>{ lastInput=performance.now(); };
    const place=(x,y)=>{ VOFF.x=x; VOFF.y=y; landCam.setViewOffset(VOFF.W,VOFF.H,x,y,VOFF.W,VOFF.H); landCam.updateProjectionMatrix(); landCam.updateMatrixWorld(); }, go=()=>{ syncViewOffset(true); landCam.updateMatrixWorld(); };
    const names=()=>{ const o={}; Object.keys(ML.items).forEach(k=>{ const q=ML.items[k]; if(q.eFrame===ML.frame&&q.state==="on"&&q.mem) o[k]=[q.mem.dx,q.mem.dy]; }); return o; }, fresh=()=>{ go(); still(); mlReset("test"); mlLayout(); mlLayout(); };
    const m0=mode, t0=clock; AUSTERLITZ_DEBUG.settle(2);
    for(const m of ["terrain","hybrid"]){ if(mode!==m) setMode(m);
      for(const t of [570,660,840]){ setClock(t,{instant:true,force:true}); AUSTERLITZ_DEBUG.settle(6); click("#layersbtn"); fresh(); const want=names(); click("#layerclose"); fresh(); out.at.push(m+" "+t+" ("+Object.keys(want).length+")");
        for(let i=0;i<=200;i++){ go(); fresh(); const x0=VOFF.x, y0=VOFF.y; click("#layersbtn"); now(); VOFF.key=""; syncViewOffset(false); const u=i/200; place(x0+(VOFF.tx-x0)*u,y0+(VOFF.ty-y0)*u); mlLayout(); const mid=names(); out.moments++;
          if(Object.keys(mid).some(k=>want[k]&&(Math.abs(mid[k][0]-want[k][0])>4||Math.abs(mid[k][1]-want[k][1])>4))&&Object.keys(want).some(k=>!mid[k])) out.hard++;
          go(); still(); mlLayout(); mlLayout(); const end=names(), lost=Object.keys(want).filter(k=>!end[k]); if(lost.length) out.lost.push(m+" "+t+" at "+u.toFixed(3)+": "+lost.join(", ")); const off=Object.keys(end).filter(k=>!want[k]||Math.abs(end[k][0]-want[k][0])>1||Math.abs(end[k][1]-want[k][1])>1); if(off.length) out.moved.push(m+" "+t+" at "+u.toFixed(3)+": "+off.join(", ")); click("#layerclose"); } } }
    if(mode!==m0) setMode(m0); setClock(t0,{instant:true,force:true}); AUSTERLITZ_DEBUG.settle(4); return out; });
  log("  phonemap shift: "+R.at.join(", ")+"; "+R.moments+" moments, "+R.hard+" hard, "+R.lost.length+" with a name lost, "+R.moved.length+" with one elsewhere"); return R;
}
/* a desktop's window as narrow as a phone (a fine pointer): the hover; and the keyboard's focus on a counter */
async function pointer(open,log){
  const p=await start(open,[390,844],null), R={};
  try{ await p.click("#menubtn",{timeout:120000}); await p.click("#layersbtn",{timeout:120000}); await p.click('.mode-btn[data-m="staff"]',{timeout:120000}); await p.click("#layerclose",{timeout:120000}); await seek(p,540,true); await p.mouse.move(4,4); await stay(p,6);
    const L=await p.evaluate(()=>{ mlLayout(); return __pm.counters().filter(id=>!__pm.plate(id)).slice(0,3).map(id=>{ const r=ML.items["c:"+id].el.getBoundingClientRect(); return [id,r.left+20,r.top+27]; }); }); R.of=L.length; R.hover=[];
    for(const [id,x,y] of L){ await p.mouse.move(x-6,y); await p.mouse.move(x,y); await p.waitForFunction(id=>ML.hover===id,id,{timeout:3000,polling:50}).catch(()=>{}); await stay(p,2); const on=await p.evaluate(id=>{ mlLayout(); return {hover:ML.hover===id, name:__pm.plate(id)}; },id); await p.mouse.move(4,4); await p.waitForFunction(()=>!ML.hover,null,{timeout:3000,polling:50}).catch(()=>{}); await stay(p,20); on.after=await p.evaluate(id=>{ mlLayout(); return __pm.plate(id); },id); R.hover.push(Object.assign({id:id},on)); }
    /* the keyboard: into the map layer, then through its counters */
    await p.focus("#maplayer"); R.focus=[];
    for(let i=0;i<40&&R.focus.length<3;i++){ await p.keyboard.press("Tab"); await stay(p,2); const r=await p.evaluate(()=>{ mlLayout(); const a=document.activeElement, k=Object.keys(ML.items).filter(k=>ML.items[k].el===a)[0]; if(!k||k.slice(0,2)!=="c:") return {k:k||null}; const id=k.slice(2), r=a.getBoundingClientRect(); return {k:k, id:id, rule:!!__pm.named()[id], name:__pm.plate(id), on:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight, under:mlPanels().some(q=>r.left<q[2]-1&&r.right>q[0]+1&&r.top<q[3]-1&&r.bottom>q[1]+1)}; });
      if(r.id&&!r.rule){ await p.keyboard.press("Tab"); await stay(p,2); r.after=await p.evaluate(id=>{ mlLayout(); const it=ML.items["c:"+id]; return document.activeElement===it.el||__pm.plate(id); },r.id); await p.keyboard.press("Shift+Tab"); await stay(p,2); R.focus.push(r); } }
    log("  phonemap pointer: hovered "+R.hover.map(h=>h.id+(h.name?" named":" not named")).join(", ")+"; focused "+R.focus.map(h=>h.id+(h.name?" named":" not named")).join(", "));
  } finally { await close(p); }
  return R;
}
/* the phone turned while it plays; the sheet and the Menu by the keyboard */
const sizeTo=async(p,vp)=>{ await p.setViewportSize({width:vp[0],height:vp[1]}); await p.waitForFunction(v=>innerWidth===v[0]&&innerHeight===v[1]&&Math.abs(landCam.aspect-v[0]/v[1])<1e-9,vp,{timeout:120000,polling:100}); await new Promise(r=>setTimeout(r,60)); };
async function turned(p,log){
  const R={turns:[], keys:{}}, size=vp=>sizeTo(p,vp);
    const st=()=>p.evaluate(()=>[document.body.classList.contains("dsheet-open"),document.body.classList.contains("menu-open")]), K=R.keys;
    await p.focus("#dgrip"); await p.keyboard.press("Enter"); K.open=[await st(),await p.evaluate(focusNow)]; await p.keyboard.press("Space"); K.shut=[await st(),await p.evaluate(focusNow)];
    await p.focus("#menubtn"); await p.keyboard.press("Enter"); K.menu=[await st(),await p.evaluate(()=>!!document.activeElement.closest("#tools"))]; await p.keyboard.press("Escape"); K.esc=[await st(),await p.evaluate(focusNow)];
    await toMap(p,"hybrid"); await PF.railTo(p,540); await p.tap("#play");
    for(const w of ["grip","menu","play","counter"]) for(const vp of [[844,390],[390,844]]){
      if(vp[0]===844){ await p.evaluate(()=>{ if(!playing) document.getElementById("play").click(); });
        if(w==="grip"){ await p.focus("#dgrip"); } else if(w==="menu") await p.focus("#menubtn"); else if(w==="play") await p.focus("#play"); else await p.evaluate(()=>{ mlLayout(); ML.items["c:"+__pm.counters()[0]].el.focus(); }); }
      const a=await p.evaluate(focusNow), c=await p.evaluate(()=>clock); await size(vp); await p.waitForFunction(c=>clock!==c,c,{timeout:20000,polling:100}).catch(()=>{});
      const r=await p.evaluate(()=>{ mlLayout(); return {phone:PHONE, side:typeof SIDE!=="undefined"&&SIDE, rule:typeof MLP!=="undefined"&&MLP.on, playing:!!playing, clock:clock, words:__pm.words(), wrong:__pm.counters().filter(id=>{ const f=ML.items["c:"+id].el===document.activeElement; return __pm.plate(id)!==!!(__pm.named()[id]||f); })}; });
      R.turns.push(Object.assign({on:w, to:vp.join("x"), before:a, after:await p.evaluate(focusNow), ran:r.clock!==c},r)); }
    await p.tap("#play"); log("  phonemap turned: "+R.turns.map(t=>t.on+" to "+t.to+": "+(t.after?t.after.id:"none")).join("; "));
  return R;
}
async function runBlock(open,o){
  o=o||{}; const log=o.log||(()=>{}), so=!!o.selftestOnly;
  /* three pages side by side, each used for all it can serve (a page's load is most of the block's time): none draws a picture and none reads a time */
  const up=async()=>{ const p=await start(open,[390,844],"ios"); try{ const c=await cover(p,[390,844],log); const y=await play(p,[390,844],"staff",685,so?20:50,log); await toMap(p,"terrain"); return [c,y,await shift(p,log)]; } finally { await close(p); } };
  const side=async()=>{ const p=await start(open,[844,390],"ios"); try{ const c=await cover(p,[844,390],log), y=await play(p,[844,390],"hybrid",540,so?20:40,log); await sizeTo(p,[390,844]); await stay(p,20);
      const t=await turned(p,log); return [c,y,t,await play(p,[390,844],"terrain",520,so?25:50,log)]; } finally { await close(p); } };
  const [A,B,C]=await Promise.all([["up",up],["side",side],["pointer",()=>pointer(open,log)]].map(q=>o.only&&o.only.indexOf(q[0])<0?null:q[1]()));   /* o.only: the negative controls' (tools/post-audit/small-mutate.js), never the harness's: judge() fails what did not run */
  return {cover:[A&&A[0],B&&B[0]].filter(Boolean), shift:A&&A[2], pointer:C, turned:B&&B[2], play:[B&&B[3],A&&A[1],B&&B[1]].filter(Boolean)};
}
function judge(R){
  const f=[], w0="a phone's map (PR 5) "; if(!R||!R.cover) return [w0+"not measured"]; if(R.cover.length!==2) f.push(w0+"on "+R.cover.length+" of the 2 phones");
  R.cover.forEach(C=>{ const w=w0+"at "+C.vp+", "; if(C.at.length!==MAPS.length*HOURS.length) f.push(w+C.at.length+" views measured");
    C.at.forEach((a,i)=>{ const v=w+(a.map==="staff"?"paper map":"Landscape with counters")+" at "+PF_hm(a.clock)+": "; if(a.map!==MAPS[Math.floor(i/HOURS.length)]||a.clock!==HOURS[i%HOURS.length]) f.push(v+"not the view asked for");
      if(!(a.n>=4)) f.push(v+a.n+" counters drawn"); const lim=COVER_AT[C.vp+" "+a.map+" "+a.clock]||COVER; if(!(a.cover<=lim)) f.push(v+"the counters cover "+(100*a.cover).toFixed(2)+"% of the free map, over "+(100*lim).toFixed(2)+"%"); if(a.bad.length) f.push(v+a.bad.slice(0,5).join("; ")); });
    if(!C.at.some(a=>a.names.length)) f.push(w+"no counter named at any hour");
    C.day.forEach(d=>{ const v=w+d.map+" at "+PF_hm(d.clock)+": "; if(d.words.length>1) f.push(v+"two events' words at once: "+d.words.join(", ")); if(d.words.some(x=>x!==d.lead)) f.push(v+"the words of "+d.words.join(", ")+", not of the event that leads ("+d.lead+")");
      if(d.leadOn&&!d.words.length) f.push(v+"the leading event's words not drawn ("+d.lead+")"); if(d.small.length) f.push(v+"a mark under 20 px: "+d.small.join(", ")); });
    if(C.day.length<200||!C.day.some(d=>d.words.length)) f.push(w+"the day not read");
    if(!(C.taps.length>=(C.vp==="390x844"?6:2))) f.push(w+C.taps.length+" marks tapped"); if(C.vp==="390x844"&&!C.taps.some(t=>t.near&&t.pick)) f.push(w+"no tap where several marks stand on one place");
    C.taps.forEach(t=>{ const v=w+t.map+" at "+PF_hm(t.t)+", a tap on the mark of "+t.id+": "; if(t.pick?!(t.pick.indexOf(t.id)>=0&&t.via===t.id&&t.box):t.sel!==t.id) f.push(v+"opened "+(t.pick?"the chooser with "+t.pick.join(", ")+", then "+t.via+(t.box?"":", off the screen"):t.sel)); if(t.near&&!t.pick) f.push(v+"opened without asking, though "+t.near+" more stand under the same finger"); if(!t.open||!t.same) f.push(v+"its dossier not open, or the clock moved"); if(t.words.length>1) f.push(v+"two events' words: "+t.words.join(", ")); }); });
  R.cover.forEach(C=>{ const P=C.press||[]; if(P.length<3||P.some(p=>!p.sel||!p.open||!p.title||p.after||p.under||(p.clear&&!p.name))||P.filter(p=>p.clear&&p.name).length<2) f.push(w0+"at "+C.vp+", a tap on a counter: "+JSON.stringify(P)); });
  const U=R.cover[0]||{}, rd=U.reading||[]; if(rd.length<200) f.push(w0+"the readings not read ("+rd.length+")"); if(!rd.some(r=>r.of)) f.push(w0+"no name under any reading");
  rd.forEach(r=>{ const v=w0+"under "+(r.view==="fr"?"Napoleon's":"the Allied")+" reading, "+r.map+" at "+PF_hm(r.clock)+": "; if(r.words.length) f.push(v+"the words of an event it does not know of: "+r.words.join(", ")); if(r.names.length||r.bad.length) f.push(v+"a name it must not tell: "+r.names.concat(r.bad).join("; ")); });
  const Z=R.shift||{at:[],lost:[],moved:[]}; if(Z.at.length!==6||!(Z.moments>=1000)||!(Z.hard>=1)) f.push(w0+"the names round a panel not put to the test: "+JSON.stringify([Z.at,Z.moments,Z.hard]));
  if(Z.lost.length) f.push(w0+"a name lost at rest after a panel opened, at "+Z.lost.length+" of "+Z.moments+" moments of the shift: "+Z.lost.slice(0,4).join("; "));
  if(Z.moved.length) f.push(w0+"a name elsewhere at rest after a panel opened, at "+Z.moved.length+" of "+Z.moments+" moments of the shift: "+Z.moved.slice(0,4).join("; "));
  const Q=R.pointer||{}; if(!Q.hover||Q.hover.length<3||Q.hover.some(h=>!h.hover||!h.name||h.after)) f.push(w0+"a pointer's hover does not show the name, or leaves it: "+JSON.stringify(Q.hover));
  if(!Q.focus||Q.focus.length<3||Q.focus.some(h=>!h.name||h.after||!h.on||h.under)) f.push(w0+"the keyboard's focus does not show the name, or leaves it: "+JSON.stringify(Q.focus));
  (R.play||[]).forEach(p=>{ const v=w0+"Play at "+p.vp+", "+p.map+" from "+PF_hm(p.from)+": "; if(!p.playing||!(p.frames>=20)||!(p.withWords>=5)) f.push(v+p.frames+" frames to "+PF_hm(p.to)+", words in "+p.withWords); if(p.two.length) f.push(v+"two events' words at once: "+JSON.stringify(p.two)); if(p.wrong.length) f.push(v+"another event's words than the leading one's: "+JSON.stringify(p.wrong)); if(p.names.length) f.push(v+"a name outside the rule or missing: "+JSON.stringify(p.names)); });
  if(!R.play||R.play.length!==3||!R.play.some(p=>p.leads.filter(Boolean).length>1)) f.push(w0+"no Play in which the leading event changes");
  const T=R.turned||{turns:[],keys:{}}, K=T.keys, is=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  if(T.turns.length!==8) f.push(w0+T.turns.length+" turns"); T.turns.forEach(t=>{ const v=w0+"turned to "+t.to+" while it plays (the focus on the "+t.on+"): "; if(!t.ran||!t.playing) f.push(v+"the clock stopped"); if(!t.before) f.push(v+"no focus before it"); if(!t.after||!t.after.shown) f.push(v+"the focus lost: "+JSON.stringify(t.after)); if(!t.rule||t.phone!==(t.to==="390x844")||t.side!==(t.to==="844x390")) f.push(v+"not the phone's rule ("+t.phone+", "+t.side+")"); if(t.words.length>1||t.wrong.length) f.push(v+"words "+t.words.join(", ")+"; names "+t.wrong.join(", ")); });
  if(!K.open||!is(K.open[0],[true,false])||!K.open[1]||K.open[1].id!=="dgrip"||!is(K.shut[0],[false,false])||!K.shut[1]||K.shut[1].id!=="dgrip") f.push(w0+"the sheet by the keyboard: "+JSON.stringify([K.open,K.shut]));
  if(!K.menu||!K.menu[0][1]||!K.menu[1]||K.esc[0][1]||!K.esc[1]||K.esc[1].id!=="menubtn") f.push(w0+"the Menu by the keyboard: "+JSON.stringify([K.menu,K.esc]));
  return f;
}
module.exports={runBlock, judge, COVER, COVER_AT, parts:{start,toMap,seek,stay}};

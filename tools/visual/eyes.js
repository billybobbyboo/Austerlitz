/* The December 2026 roadmap's PR 6 (docs/audit-2026-12/AUDIT.md MA-13): the live block "eyes" (check:selftest and check:visual; alone on any build by
   tools/post-audit/blocks.js --only eyes). "Whose eyes?": what the enemy does and this headquarters does not know is told by nothing on the map and by no
   row of "What changed". On a desktop's page (1600 x 900) and a phone's (390 x 844), the Landscape, the Landscape with counters and the paper map:
     sweep  every five minutes from 04:00 to 18:00, under each headquarters' reading: the events drawn (label, glyph), every name on the page a visitor can
            read, reach or hear, what a press at the event's place opens, the formations named or raised for an event, the rows of "What changed"
     none   the same clocks with nobody's eyes chosen: every event and every row as the data gives them
     minute every minute of the day: the events drawn are exactly those the rule leaves, so one is back at the minute one of its formations is known
     follow every five minutes: the goal of Follow is the goal without the hidden events; and Play past a hidden event's start under reduced motion
     play   Play by a real press through a hidden event: the labels, the glyphs, the tiers and the rise, frame by frame
     open   a hidden event opened from the timeline by a real press: nothing on the map, and its dossier says why
     focus  the focus on an event's label at the minute the reading loses it: the message names nothing
     cards  since the roadmap of 1 January 2027's PR 6 (F-18): at the ten phases' starts, under each reading, every enemy formation's card and full dossier as the page shows them: no objective, no
            next move and no order on a card or under "Now"; one pill, "Not known", on the card of one the reading does not know; the eyes changed on an open dossier; the line under the phase's title
   What is hidden is worked out here (LIB hidden()) from the guarded rule for who knows what (knowledgeOf) and the data, not from the app's own test:
   an event of the other side that is a decision, or whose hour has not come (since the roadmap of 1 January 2027's PR 6), or whose every formation the reading does not know at the clock's minute. judge() holds the counts at 0. */
"use strict";
const still=p=>p.evaluate(()=>{ if(window.__swr) return; window.__swr=renderer.render; renderer.render=function(s,c){ s.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; });
const close=async p=>{ const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); };
const LIB=`window.__we=(function(){
  var K={}, kk="";
  /* the reading at the clock's minute, by the guarded rule alone; the app's cache left as the app fills it. A formation with a track of its own (a column's commander) is
     read by itself, one without by those under it */
  function know(){ var c=clock, m=Math.floor(c+1e-9), k=commandView+"|"+m; if(k===kk) return K; kk=k; K={}; knowKey=""; clock=m;
    try{ Object.keys(FORMATIONS).forEach(function(id){ if(FORMATIONS[id].track) K[id]=posNow(id)?knowledgeOf(id):"off"; }); } finally { clock=c; } knowKey=""; EYES.min=""; knowAtClock(); return K; }
  function kids(id,o){ var f=FORMATIONS[id]; if(f.track) o.push(id); (f.children||[]).forEach(function(c){ kids(c,o); }); return o; }
  function unknown(id){ if(commandView==="none"||!FORMATIONS[id]) return false; var R=know(); if(FORMATIONS[id].track) return R[id]==="unknown"; var L=kids(id,[]).filter(function(k){ return R[k]!=="off"; }); return L.length>0&&L.every(function(k){ return R[k]==="unknown"; }); }
  function hidden(e){ return commandView!=="none"&&e.side!==commandView&&(e.kind==="decision"||evWindow(e)[0]>clock+1e-9||(e.forms.length>0&&e.forms.every(unknown))); }
  function seen(x){ if(!x||!x.getClientRects().length) return false; var c=getComputedStyle(x); return c.display!=="none"&&c.visibility!=="hidden"; }
  function labels(){ return Object.keys(ML.items).filter(function(k){ var it=ML.items[k], c=it.el.classList; return k.slice(0,2)==="e:"&&seen(it.el)&&(c.contains("on")||c.contains("ml-fading"))&&+getComputedStyle(it.el).opacity>0; }).map(function(k){ return k.slice(2); }); }
  function glyphs(){ return eventGroup&&eventGroup.visible?eventMarks.filter(function(k){ return k.sp.visible&&k.m.opacity>0; }).map(function(k){ return k.e.id; }):[]; }
  /* every word and name on the page but the map's own account: the timeline's markers and its chooser, the acts' and the phases' names, the phase's own time, title, text and list, the tour's bar */
  var OWN="#evmarks,#evpick,#tltip,#d-clock,#d-title,#d-lede,#d-events,#live-phase,#tourbar,#phases,.act-btn,#drawer,#sources,#keys,#analysis,script,style";
  function names(H){ var o={}; if(!H.length) return o;
    var W=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT), x; while((x=W.nextNode())){
      var T=[x.getAttribute("aria-label"),x.getAttribute("title")]; [].forEach.call(x.childNodes,function(n){ if(n.nodeType===3) T.push(n.nodeValue); }); T=T.filter(Boolean).join(" "); if(!T) continue;
      H.forEach(function(e){ if(T.indexOf(e.n)<0||x.closest(OWN)) return; if(seen(x)||x.id==="live-map") o[e.id]=(x.id||String(x.className).slice(0,40)||x.tagName); }); }
    return o; }
  function at(p){ var v=new THREE.Vector3(p.x,p.y,p.z).project(camera); return v.z<1&&v.z>-1?[(v.x*0.5+0.5)*innerWidth,(-v.y*0.5+0.5)*innerHeight]:null; }
  /* what a press on the event's place, or near it, opens */
  function presses(H){ var o={}; if(!H.length) return o; var ids={}; H.forEach(function(e){ ids[e.id]=1; });
    H.forEach(function(e){ var m=eventMarks.filter(function(k){ return k.e===e; })[0], q=at(m.sp.position); if(!q||q[0]<0||q[1]<0||q[0]>innerWidth||q[1]>innerHeight) return;
      [[0,0],[10,0],[-10,0],[0,10],[0,-10],[20,-20],[-20,-20]].forEach(function(d){ var r=pickAt(q[0]+d[0],q[1]+d[1]); if(r&&r.kind==="e"&&ids[r.id]) o[r.id]=1; (r&&r.set||[]).forEach(function(s){ if(ids[s.id]) o[s.id]=1; });
        mlPhoneGlyphs(q[0]+d[0],q[1]+d[1]).forEach(function(s){ if(ids[s.id]) o[s.id]=1; }); }); });
    return o; }
  function up(E){ var o={}; E.forEach(function(e){ e.forms.forEach(function(id){ for(var x=id;x;x=FORMATIONS[x].parent) o[x]=1; }); }); return o; }
  /* the formations the map names or raises for an event: the Landscape's tier 2 and its accent plates, a phone's name plates, Play's rise; each has a live event that is
     not hidden, or the selection, to stand on */
  function named(H,V){ var o=[], hs={}, ok=up(V); H.forEach(function(e){ hs[e.id]=1; });
    Object.keys(MLT.live).forEach(function(id){ if(hs[id]) o.push("tier 1 "+id); }); if(!MLT.cast) Object.keys(MLT.ev).forEach(function(id){ if(!ok[id]) o.push("tier 2 "+id); });
    Object.keys(MLAGE.ev).forEach(function(id){ if(!ok[id]) o.push("risen "+id); });
    if(MLP.on) Object.keys(MLP.ev).forEach(function(id){ if(!ok[id]) o.push("plate "+id); });
    var one=mlPhone()?mlPhoneEvent():null; if(one&&hs[one]) o.push("the phone's event "+one);
    return o; }
  /* "What changed", worked out from the tracks: seven rows, both sides' in turn from the French (until the roadmap of 1 January 2027's PR 6 the phase's first seven); on each side those with an
     act before those with a status alone, among them those the phase's own events name first; each its formation and words, and whether it is an enemy's move that has not begun or an enemy's order */
  function want(){ var ph=phaseAt(clock), S={fr:[],al:[]}, o=[], lead=[]; PHASE_LEAD[ph].lead.forEach(function(k,i){ EVENTS.filter(function(e){ return e.id===k; })[0].forms.forEach(function(id){ if(!lead.some(function(q){ return q[0]===id; })) lead.push([id,i]); }); });
      Object.keys(FORMATIONS).forEach(function(id,i){ var f=FORMATIONS[id], e=f.track&&f.track[ph]; if(!e) return;
      var t=e.act||(e.st&&STATUS[e.st]?f.name+" "+STATUS[e.st].label.toLowerCase():null), sd=f.nation==="fr"?"fr":"al", foe=commandView!=="none"&&sd!==commandView, held=false; if(!t) return; var a=anchorList(id).filter(function(q){ return q.ph===ph; })[0];
      if(a&&a.w&&a.w[0]>PHASES[ph].t0){ t="From "+fmtClock(a.w[0])+": "+t; held=foe&&clock<a.w[0]; } if(foe&&["gqg@0","gqg@3","gqg@7","ahq@0","ahq@3","lich@0","rg_inf@0"].indexOf(id+"@"+ph)>=0) held=true; var l=lead.filter(function(q){ return q[0]===id; })[0];
      S[sd].push({id:id,t:t,held:held,k:[e.act?0:1,l?l[1]:99,i]}); }); ["fr","al"].forEach(function(s){ S[s].sort(function(x,y){ return x.k[0]-y.k[0]||x.k[1]-y.k[1]||x.k[2]-y.k[2]; }); });
      while(o.length<7&&(S.fr.length||S.al.length)) ["fr","al"].forEach(function(s){ if(S[s].length&&o.length<7) o.push(S[s].shift()); }); return o; }
  var SAY={fr:"Napoleon's headquarters",al:"Allied headquarters"};
  function rows(){ var R=[].map.call(document.querySelectorAll("#d-changes li"),function(li){ var i=li.querySelector("i"); return {t:li.querySelector("span").textContent,c:i?i.style.background:""}; }), Q=want(), bad=[], leak=[], says=[], none=0;
    var hid=Q.filter(function(q){ return q.held||unknown(q.id); }), S="Not known to "+SAY[commandView]+" at "+fmtClock(clock);
    hid.forEach(function(q){ if(R.some(function(r){ return r.t===q.t; })) leak.push(q.id); });
    R.forEach(function(r,i){ if(r.t.indexOf("Not known")>=0) says.push(r); else if(!Q.some(function(q){ return q.t===r.t; })) bad.push("a row of no formation: "+r.t.slice(0,60)); });
    says.forEach(function(r){ if(r.t!==S) bad.push("the sentence reads "+JSON.stringify(r.t)+", not "+JSON.stringify(S)); if(r.c) bad.push("the sentence carries a nation's colour, "+r.c); });
    if(says.length!==(hid.length?1:0)) bad.push("the sentence stands "+says.length+" times for "+hid.length+" hidden rows");
    var K=Q.filter(function(q){ return !q.held&&!unknown(q.id); }).map(function(q){ return q.t; }), G=R.filter(function(r){ return r.t.indexOf("Not known")<0; }).map(function(r){ return r.t; });
    if(!leak.length&&K.join("|")!==G.join("|")) bad.push("the rows it knows are not the phase's own, in their order");
    return {n:R.length,hid:hid.length,leak:leak,bad:bad}; }
  function read(all){ if(all!==false) mlLayout(); var L=EVENTS.filter(function(e){ return evWeight(e,clock)>0.02; }), H=L.filter(hidden), V=L.filter(function(e){ return !hidden(e); }), g=glyphs(), l=labels(), hs={}, big=V.filter(function(e){ return evWeight(e,clock)>0.3; });
    H.forEach(function(e){ hs[e.id]=1; }); var off=EVENTS.filter(hidden);
    return {t:clock, at:fmtClock(clock), hidden:H.map(function(e){ return e.id; }), label:l.filter(function(k){ return hs[k]; }), glyph:g.filter(function(k){ return hs[k]; }), missing:V.filter(function(e){ return g.indexOf(e.id)<0; }).map(function(e){ return e.id; }),
      extra:g.filter(function(k){ return !V.some(function(e){ return e.id===k; })&&!hs[k]; }), name:names(off), press:presses(H), named:named(H,big), rows:rows()}; }
  return {read:read,hidden:hidden,unknown:unknown,glyphs:glyphs,labels:labels,names:names,named:named,at:at,rows:rows,up:up};
})();`;
const MAPS=["terrain","hybrid","staff"];
/* the clocks of the sweep under one reading on one map; one frame a clock, so the page draws what a visitor stopped there sees */
const sweep=(p,m,v)=>p.evaluate(({m,v})=>{ if(mode!==m) setMode(m); setCommandView(v); const o=[]; for(let t=T_MIN;t<=1080;t+=5){ setClock(t,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(1,true); o.push(__we.read()); } setCommandView("none"); return o; },{m,v});
function sum(R){ const pairs=R.map(x=>x.rows), byPhase={}; let lab=0,gly=0,nam=0,pre=0,nmd=0,clk=0; const ev={};
  R.forEach(x=>{ lab+=x.label.length?1:0; gly+=x.glyph.length?1:0; nam+=Object.keys(x.name).length?1:0; pre+=Object.keys(x.press).length?1:0; nmd+=x.named.length?1:0; clk+=x.hidden.length?1:0;
    x.hidden.forEach(id=>{ const e=ev[id]=ev[id]||{clocks:0,label:0,glyph:0,from:x.at}; e.clocks++; e.to=x.at; if(x.label.includes(id)) e.label++; if(x.glyph.includes(id)) e.glyph++; }); });
  return {clocks:R.length, live:clk, label:lab, glyph:gly, name:nam, press:pre, named:nmd, rowClocks:pairs.filter(r=>r.leak.length).length, rowReads:pairs.reduce((a,r)=>a+r.n,0), rowLeaks:pairs.reduce((a,r)=>a+r.leak.length,0), events:ev}; }
async function start(open,vp,dev){ const p=await open(vp,dev); await still(p); await p.evaluate(LIB); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(4)); await (dev?p.tap("#fr-close",{timeout:120000}):p.click("#fr-close",{timeout:120000})); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(4)); return p; }
/* "What changed" at each phase's first minute: the count the audit made (G-05) */
const phaseRows=p=>p.evaluate(()=>{ const o={}; ["al","fr"].forEach(v=>{ setCommandView(v); let n=0,h=0; const l=[]; PHASES.forEach(q=>{ setClock(q.t0,{camera:false,instant:true,force:true}); const r=__we.rows(); n+=r.n; h+=r.leak.length; r.leak.forEach(id=>l.push(fmtClock(clock)+" "+id)); }); o[v]={rows:n,leaks:h,which:l}; }); setCommandView("none"); return o; });
async function minutes(p){ return p.evaluate(()=>{ const o={}; ["al","fr"].forEach(v=>{ setCommandView(v); const W=[], back=[]; let was=null, n=0;
    for(let t=T_MIN;t<=T_MAX;t++){ setClock(t,{camera:false,instant:true}); updateEventLayer(); const L=EVENTS.filter(e=>evWeight(e,t)>0.02), g=__we.glyphs(), H={}; L.forEach(e=>{ H[e.id]=__we.hidden(e); }); n++;
      L.forEach(e=>{ const on=g.includes(e.id); if(on===H[e.id]) W.push(fmtClock(t)+" "+e.id+(on?" drawn":" not drawn")); if(was&&was[e.id]!==undefined&&was[e.id]!==H[e.id]) back.push({id:e.id,at:fmtClock(t),now:H[e.id]?"hidden":"back",drawn:on}); }); was=H; }
    o[v]={n:n,wrong:W,turns:back}; }); setCommandView("none"); return o; }); }
async function follow(p){
  const o=await p.evaluate(()=>{ if(mode!=="terrain") setMode("terrain"); const app=liveEvents, out={n:0,bad:[],smoke:[]};
    ["al","fr"].forEach(v=>{ setCommandView(v); for(let t=T_MIN;t<=1080;t+=5){ setClock(t,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(1,true); const H={}; EVENTS.forEach(e=>{ if(__we.hidden(e)) H[e.id]=1; });
        const a=followGoal(); let b; liveEvents=function(q){ return app(q).filter(x=>!H[x.e.id]); }; try{ b=followGoal(); } finally { liveEvents=app; }
        out.n++; const d=!a.T!==!b.T?1e3:a.T?a.T.distanceTo(b.T)+Math.abs(a.dist-b.dist):0; if(d>1e-6) out.bad.push(v+" "+fmtClock(t)+" "+Math.round(d*10)/10+" units");
        /* recorded, not judged: the smoke of the formations the reading knows, with and without the hidden events (it shows that troops in sight fight, and names nothing) */
        Object.keys(units).forEach(id=>{ if(__we.unknown(id)||!posNow(id)) return; const E=smokeEvents(id), w=smokeAmount(id,t), S=SMOKE.ev[id]; if(!E.some(e=>H[e.id])) return; SMOKE.ev[id]=E.filter(e=>!H[e.id]); const w2=smokeAmount(id,t); SMOKE.ev[id]=S; if(Math.abs(w-w2)>1e-9) out.smoke.push(v+" "+fmtClock(t)+" "+id+" "+w.toFixed(2)+" / "+w2.toFixed(2)); }); } });
    setCommandView("none"); return out; });
  /* reduced motion: Play over the start, 11:20, of "Napoleon moves forward" (the Allied reading does not know it) moves the eye with nobody's eyes chosen, not under that reading */
  await p.emulateMedia({reducedMotion:"reduce"}); await p.waitForFunction(()=>RM===true,null,{timeout:60000});
  o.rm={}; for(const v of ["none","al"]) o.rm[v]=await p.evaluate(v=>{ setCommandView(v); setClock(676,{camera:false,instant:true}); setFollow(true); AUSTERLITZ_DEBUG.settle(2,true); const e0=landCam.position.clone(); let n=0, jumps=[]; let at=e0.clone(); FOLLOW.ev=null; playing=true; dwellReset(); DWELL.expect=clock;
      while(clock<684&&n++<2000){ const c=clock; tickClock(100); followStep(100); if(landCam.position.distanceTo(at)>0.5){ jumps.push(fmtClock(c)); at=landCam.position.clone(); } } stopPlay(); setCommandView("none"); return {jumps:jumps,to:fmtClock(clock)}; },v);
  await p.emulateMedia({reducedMotion:"no-preference"}); await p.waitForFunction(()=>RM===false,null,{timeout:60000});
  return o; }
/* Play by a real press through hidden events: 11:10 to 11:40 under the Allied reading, 11:55 to 12:20 under the French; every frame's drawn events, tiers and rise */
async function play(p,v,m,from,to){ await p.evaluate(({v,m,from})=>{ if(mode!==m) setMode(m); setCommandView(v); setClock(from,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(3,true); },{v,m,from}); await p.click("#play");
  return p.evaluate(({v,m,to})=>{ const o={v,m,frames:0,hid:0,bad:[],on:playing}; const add=s=>{ if(o.bad.length<12) o.bad.push(fmtClock(clock)+" "+s); };
    while(playing&&clock<to&&o.frames<4000){ tickClock(100); AUSTERLITZ_DEBUG.settle(1); const r=__we.read(false); o.frames++;
      if(r.hidden.length) o.hid++; r.label.forEach(x=>add("label "+x)); r.glyph.forEach(x=>add("glyph "+x)); Object.keys(r.name).forEach(x=>add("name "+x+" in "+r.name[x])); r.named.forEach(add); }
    o.to=fmtClock(clock); if(playing) stopPlay(); setCommandView("none"); return o; },{v,m,to}); }
/* a hidden event opened from the timeline, by a real press on its marker; the focus on a label the reading then loses */
async function opened(p){ const o={};
  await p.evaluate(()=>{ if(mode!=="terrain") setMode("terrain"); setCommandView("al"); setClock(690,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(3,true); });
  await p.evaluate(()=>{ const k=_evTicks.filter(q=>q.e.id==="hq-forward")[0]; k.el.setAttribute("data-we","1"); k.el.focus(); }); await p.keyboard.press("Enter"); await p.evaluate(()=>{ setClock(690,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(3,true); });
  o.sel=await p.evaluate(()=>{ const r=__we.read(), d=document.getElementById("drawer-body"); return {sel:selection&&selection.kind+":"+selection.id,label:r.label,glyph:r.glyph,press:Object.keys(r.press),says:d.textContent.indexOf("Not known to Allied headquarters at 11:30")>=0,first:[].slice.call(d.firstElementChild.children,0,3).map(x=>x.textContent.slice(0,60)),name:selection?eventById(selection.id).n:"",shown:document.getElementById("drawer").classList.contains("on")}; });
  o.later=await p.evaluate(()=>{ setClock(695,{camera:false,instant:true}); return document.getElementById("drawer-body").textContent.indexOf("Not known to Allied headquarters at 11:35")>=0; });
  o.everyone=await p.evaluate(()=>{ setCommandView("none"); AUSTERLITZ_DEBUG.settle(2,true); mlLayout(); return {says:document.getElementById("drawer-body").textContent.indexOf("Not known to")>=0,glyph:__we.glyphs().includes("hq-forward"),label:__we.labels().includes("hq-forward")}; });
  /* until 27 December 2026 the clock lost it: under the French reading "Buxhowden does not yet know" left at 12:03. With Napoleon on the plateau by noon no event drawn under a
     reading is lost to it by the clock on any minute of the day, so the reading is given to a focused label, as when a tour ends and gives the visitor's back */
  await p.evaluate(()=>{ select(null,null); setCommandView("none"); setClock(690,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(3,true); mlLayout(); });
  o.focus=await p.evaluate(()=>{ const it=ML.items["e:hq-forward"], lm=document.getElementById("live-map"), ev=EVENTS.filter(e=>e.id==="hq-forward")[0]; lm.textContent=""; if(!it||!it.el.classList.contains("on")) return {drawn:false}; const short=mlShortName(it); it.el.focus(); const had=document.activeElement===it.el; mlLayout(); setCommandView("al"); AUSTERLITZ_DEBUG.settle(1,true); mlLayout();
      return {drawn:true,had:had,hidden:__we.hidden(ev),gone:!__we.labels().includes("hq-forward"),said:lm.textContent,names:!short||lm.textContent.indexOf(short)>=0||lm.textContent.indexOf(ev.n)>=0}; });
  await p.evaluate(()=>{ setCommandView("none"); select(null,null); }); return o; }
/* the cards and the full dossiers, in the drawer as a visitor has them */
async function cards(p){ return p.evaluate(()=>{ const o={n:0,unknown:0,orders:0,bad:[],eyes:null,own:{}}, add=s=>{ if(o.bad.length<20) o.bad.push(s); }, B=document.getElementById("drawer-body"), P=document.getElementById("d-own"), ORD=["gqg@0","gqg@3","gqg@7","ahq@0","ahq@3","lich@0","rg_inf@0"]; if(mode!=="terrain") setMode("terrain");
    const text=x=>x?x.textContent:"", dts=x=>[].map.call(x?x.querySelectorAll("dt"):[],d=>d.textContent), pills=()=>[].map.call(B.querySelectorAll(".pillrow .pill"),q=>q.textContent), order="Its orders are not shown under this reading.";
    o.own.none=P.getClientRects().length>0;
    for(const v of ["al","fr"]){ setCommandView(v); o.own[v]=P.textContent; PHASES.forEach(ph=>{ setClock(ph.t0,{camera:false,instant:true,force:true}); const at=v+" "+fmtClock(clock)+" ";
        Object.keys(FORMATIONS).filter(id=>(FORMATIONS[id].nation==="fr")!==(v==="fr")&&posNow(id)).forEach(id=>{ const u=__we.unknown(id), f=FORMATIONS[id]; o.n++; select("f",id); let D=dts(B), L=pills();
          if(D.indexOf("Objective")>=0) add(at+id+": its card gives an objective"); if(D.some(d=>/^From /.test(d))) add(at+id+": its card gives its next move"); if(u){ o.unknown++; if(L.join()!=="Not known") add(at+id+": not known, its card's pills are "+L.join(", ")); } else if(L.indexOf("Not known")>=0) add(at+id+": known, and its card says not");
          const ord=!u&&!!f.track&&ORD.indexOf(id+"@"+stateAt(id,textPhase(id,clock)).actPhase)>=0; if(ord) o.orders++; if(ord!==(text(B).indexOf(order)>=0)) add(at+id+": "+(ord?"its order told on its card":"no order, withheld on its card"));
          dossierExpanded=true; paintDrawer(); const now=document.getElementById("dpart-now"), day=document.getElementById("dpart-day"); D=dts(now); L=pills(); const no=D.filter(d=>/^(Objective|Timing|Dated by|Next move|Ordered route|Plotted positions)$/.test(d)); if(no.length) add(at+id+": under Now its dossier gives "+no.join(", "));
          if([].some.call(now.querySelectorAll("li b"),b=>/^From /.test(b.textContent))) add(at+id+": under Now its dossier gives the hour of its next move"); if(u&&(L.length!==1||!/^Not known( \(|$)/.test(L[0]))) add(at+id+": not known, its dossier's pills are "+L.join(", "));
          if(text(day.children[1])!=="This map's own account of its day, not what "+(v==="al"?"Allied headquarters":"Napoleon's headquarters")+" knew at "+fmtClock(clock)+".") add(at+id+": its day opens with "+text(day.children[1]).slice(0,80)); dossierExpanded=false; }); }); }
    /* 04:00, Saint-Hilaire's full dossier open, the eyes changed from everyone's to the Allied */
    select(null,null); setCommandView("none"); setClock(T_MIN,{camera:false,instant:true,force:true}); select("f","sthilaire"); dossierExpanded=true; paintDrawer(); const a={pills:pills(),obj:dts(B).indexOf("Objective")>=0}; setCommandView("al"); const nw=document.getElementById("dpart-now"), b={pills:pills(),now:dts(nw).indexOf("Objective")>=0,day:dts(document.getElementById("dpart-day")).indexOf("Objective")>=0};
    o.eyes={before:a,after:b}; dossierExpanded=false; select(null,null); setCommandView("none"); return o; }); }
/* o.only: "desktop" or "phone", one page alone; "desktop:sweep", ":none", ":minute", ":follow", ":play", ":cards" or ":open", one part of it, for the negative controls (eyes-mutate.js) */
async function runBlock(open,o){ const R={sweeps:[],rows:null}, [page,bit]=(o.only||"").split(":"), doing=k=>!bit||bit===k;
  for(const [dev,vp] of [[null,[1600,900]],["ios",[390,844]]]){ if(page&&page!==(dev?"phone":"desktop")) continue;
    const p=await start(open,vp,dev), where=dev?"phone":"desktop"; try{
      if(doing("sweep")&&(!dev||page==="phone")) R.rows=await phaseRows(p);
      if(doing("sweep")) for(const m of bit?["terrain"]:MAPS) for(const v of bit?["al"]:["al","fr"]){ const r=await sweep(p,m,v), s=sum(r); R.sweeps.push({where,map:m,view:v,sum:s,bad:r.filter(x=>x.label.length||x.glyph.length||Object.keys(x.name).length||Object.keys(x.press).length||x.named.length||x.missing.length||x.extra.length||x.rows.leak.length||x.rows.bad.length).slice(0,40)});
        o.log("eyes "+where+" "+m+" "+v+": hidden events live at "+s.live+" of "+s.clocks+" clocks; told by a label at "+s.label+", a glyph at "+s.glyph+", a name at "+s.name+", a press at "+s.press+", a formation named for one at "+s.named+"; rows "+s.rowLeaks+" of "+s.rowReads); }
      if(!dev&&doing("none")) R.none=await p.evaluate(()=>{ setCommandView("none"); const b=[]; let n=0; for(let t=T_MIN;t<=1080;t+=5){ setClock(t,{camera:false,instant:true}); AUSTERLITZ_DEBUG.settle(1,true); const r=__we.read(), L=EVENTS.filter(e=>evWeight(e,t)>0.02).map(e=>e.id).sort().join(), g=__we.glyphs().sort().join(); n++; if(L!==g||r.hidden.length||r.rows.bad.length||r.rows.leak.length) b.push(fmtClock(t)+" "+L+" / "+g+" "+r.rows.bad.join("; ")); } return {n:n,bad:b,rest:document.getElementById("cmdbody").textContent}; });
      if(!dev&&doing("minute")){ R.minute=await minutes(p); o.log("eyes minute by minute: "+["al","fr"].map(v=>v+" "+R.minute[v].wrong.length+" wrong of "+R.minute[v].n+", "+R.minute[v].turns.length+" turns ("+R.minute[v].turns.map(t=>t.id+" "+t.now+" "+t.at).join(", ")+")").join("; ")); }
      if(!dev&&doing("follow")){ R.follow=await follow(p); o.log("eyes follow: "+R.follow.bad.length+" of "+R.follow.n+" goals moved by a hidden event; reduced motion, 11:16 to 11:24: "+JSON.stringify(R.follow.rm)+"; recorded only: the smoke of a known formation fuller at "+R.follow.smoke.length); }
      if(!dev&&doing("play")){ R.play=[await play(p,"al","terrain",670,700),await play(p,"al","hybrid",488,515),await play(p,"fr","terrain",716,740)]; R.play.forEach(q=>o.log("eyes play "+q.v+" "+q.m+": "+q.frames+" frames to "+q.to+", "+q.hid+" with a hidden event, "+q.bad.length+" bad"+(q.bad.length?": "+q.bad.slice(0,4).join("; "):""))); }
      if(!dev&&doing("cards")){ R.cards=await cards(p); o.log("eyes cards: "+R.cards.n+" enemy cards and dossiers at the phases' starts, "+R.cards.unknown+" not known, "+R.cards.orders+" orders withheld, "+R.cards.bad.length+" wrong"+(R.cards.bad.length?": "+R.cards.bad.slice(0,4).join("; "):"")+"; the eyes changed on an open dossier: "+JSON.stringify(R.cards.eyes)); }
      if(!dev&&doing("open")){ R.open=await opened(p); o.log("eyes opened from the timeline: "+JSON.stringify(R.open)); }
    } finally { await close(p); } }
  if(R.rows) o.log("eyes What changed at the ten phases' starts: al "+R.rows.al.leaks+" of "+R.rows.al.rows+", fr "+R.rows.fr.leaks+" of "+R.rows.fr.rows);
  return R; }
function judge(R){ const f=[], S=R&&R.sweeps||[], w="\"Whose eyes?\" (MA-13): ";
  if(S.length!==12) f.push(w+S.length+" sweeps, not 12 (two pages, three maps, two readings)");
  S.forEach(s=>{ const n=w+s.where+", "+s.map+", "+(s.view==="al"?"the Allied":"the French")+" reading: ", q=s.sum;
    if(q.clocks!==169) f.push(n+q.clocks+" clocks, not 169"); if(!(q.live>0)) f.push(n+"no hidden event live at any clock: nothing was tested");
    [["label","a label"],["glyph","a glyph"],["name","a name on the page"],["press","a press on the map"],["named","a formation named or raised for it"]].forEach(k=>{ if(q[k[0]]) f.push(n+"a hidden event told by "+k[1]+" at "+q[k[0]]+" clocks, the first "+JSON.stringify((s.bad.filter(x=>k[0]==="name"||k[0]==="press"?Object.keys(x[k[0]]).length:x[k[0]].length)[0]||{})[k[0]])+" at "+((s.bad.filter(x=>k[0]==="name"||k[0]==="press"?Object.keys(x[k[0]]).length:x[k[0]].length)[0]||{}).at)); });
    if(q.rowLeaks) f.push(n+"\"What changed\" told of a formation it does not know in "+q.rowLeaks+" rows at "+q.rowClocks+" clocks");
    s.bad.forEach(x=>{ if(x.missing.length) f.push(n+"at "+x.at+" not drawn though known: "+x.missing.join()); if(x.extra.length) f.push(n+"at "+x.at+" drawn and not live: "+x.extra.join()); x.rows.bad.forEach(b=>f.push(n+"at "+x.at+" \"What changed\": "+b)); }); });
  if(!R||!R.rows) f.push(w+"the rows at the phases' starts not read"); else ["al","fr"].forEach(v=>{ if(R.rows[v].leaks) f.push(w+R.rows[v].leaks+" of "+R.rows[v].rows+" rows at the phases' starts under "+v+" tell of a formation it does not know: "+R.rows[v].which.slice(0,4).join(", ")); });
  if(!R||!R.none||R.none.n!==169) f.push(w+"nobody's eyes: not read at 169 clocks"); else R.none.bad.slice(0,6).forEach(b=>f.push(w+"nobody's eyes chosen, at "+b));
  ["al","fr"].forEach(v=>{ const m=R&&R.minute&&R.minute[v]; if(!m||m.n<780) f.push(w+v+": not read at every minute"); else { m.wrong.slice(0,6).forEach(b=>f.push(w+v+" at "+b)); if(m.wrong.length>6) f.push(w+v+": "+m.wrong.length+" event-minutes wrong"); } });
  if(R&&R.minute&&!["al","fr"].some(v=>R.minute[v].turns.some(t=>t.now==="back"))) f.push(w+"no event came back at the minute one of its formations is known: nothing was tested");
  const F=R&&R.follow; if(!F||F.n!==338) f.push(w+"Follow's goal not read at 338 clocks"); else { if(F.bad.length) f.push(w+"Follow's goal moved by a hidden event at "+F.bad.length+" clocks: "+F.bad.slice(0,3).join(", ")); 
    if(!F.rm.none.jumps.length) f.push(w+"reduced motion, nobody's eyes: the eye did not move at that event: nothing was tested"); if(F.rm.al.jumps.length) f.push(w+"reduced motion: the eye moved for an event the reading does not know, at "+F.rm.al.jumps.join()); }
  (R&&R.play||[]).forEach(q=>{ if(!q.on||q.frames<20||!q.hid) f.push(w+"Play under "+q.v+": "+q.frames+" frames, "+q.hid+" with a hidden event: nothing was tested"); q.bad.slice(0,4).forEach(b=>f.push(w+"while the clock plays, "+q.v+", "+q.m+": "+b)); }); if(!R||!R.play||R.play.length!==3) f.push(w+"Play not run");
  const C=R&&R.cards; if(!C||!(C.n>300)||!C.unknown||!C.orders) f.push(w+"the cards not read, or no order among them: "+JSON.stringify(C&&{n:C.n,unknown:C.unknown,orders:C.orders})); else { C.bad.slice(0,8).forEach(b=>f.push(w+"a card or a dossier, "+b));
    const q=C.eyes; if(!q.before.obj||q.after.pills.length!==1||!/^Not known/.test(q.after.pills[0])||q.after.now||!q.after.day) f.push(w+"the eyes changed on an open dossier: "+JSON.stringify(q)); if(C.own.none||C.own.al!==C.own.fr||!/^This text is the map's own account/.test(C.own.al)) f.push(w+"the line under the phase's title: "+JSON.stringify(C.own)); }
  const O=R&&R.open; if(!O) f.push(w+"no hidden event opened from the timeline"); else { const s=O.sel; if(s.sel!=="e:hq-forward"||!s.shown) f.push(w+"the timeline's marker did not open its event: "+s.sel); if(s.label.length||s.glyph.length||s.press.length) f.push(w+"an event opened from the timeline is drawn on the map under a reading that does not know it");
    if(!s.says) f.push(w+"its dossier does not say that the reading does not know it"); if(!/^Not known to Allied headquarters at 11:30/.test(s.first[0])||s.first[1]!=="This map's account"||s.first[2].indexOf(s.name.slice(0,20))<0) f.push(w+"an opened event the reading does not know begins with "+JSON.stringify(s.first)+", not the sentence, whose account it is, and then its name"); if(!O.later) f.push(w+"its dossier's sentence does not follow the clock"); if(O.everyone.says||!O.everyone.glyph||!O.everyone.label) f.push(w+"with nobody's eyes chosen the opened event is not as before: "+JSON.stringify(O.everyone));
    const c=O.focus; if(!c.drawn||!c.had||!c.hidden) f.push(w+"no focused label lost to the reading: nothing was tested: "+JSON.stringify(c)); else if(!c.gone||c.names) f.push(w+"a focused label lost to the reading: "+JSON.stringify(c)); }
  return f; }
module.exports={runBlock,judge,LIB,still};

/* The December 2026 roadmap's PR 5, part 1 (docs/audit-2026-12/ROADMAP.md; MA-19, UA-07): the live block "smallwin" (check:selftest and check:visual; alone on any
   build by tools/post-audit/blocks.js --only smallwin). A small window, 721 to 1079 px wide and 431 to 600 px tall (app.js SMALL_Q), by real clicks, keys and taps:
     windows  800 x 450 and 1024 x 600, on fresh pages: the welcome whole on the screen; Study at 04:00 and 09:00 with the sheet closed to its title: the map's share
              of the window (app.js landFreeRect, the largest clear rectangle, over the window); each feature's presses, in every state, against the build before
              PR 5 (WAS); the panels that overlap, the presses covered, the text cut off; the sheet opened and closed by the pointer and by the
              keyboard, its text whole (every word on the screen or a scroll away), the focus kept; the Menu likewise, and Esc; the two never open together; the
              Layers, the Panels, a dossier (the selected formation in the clear map, its sources at the head), the paper map, the opening, the tour, Watch and Clean
     touch    800 x 450 with a finger: the grip, the Menu, a tool behind it
     edges    one page, the clock playing: across every edge of the range, both ways, with the focus on the grip, on the Menu's button, on a tool behind the Menu and on a
              control the larger window alone shows; after each the clock still runs, the layout is the window's own, and the focus is on a control that is shown
   judge() below holds them. Nothing here is a time. */
"use strict";
const fs=require("fs"), path=require("path"), PF=require("./paperframe.js"), PH=fs.readFileSync(path.join(__dirname,"phone-measure.js"),"utf8");
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* the owner's bar */
const SHARE=0.45;
/* each feature's presses on the build before PR 5 (386ffcb8..., docs/pr5-small-windows/README.md), the same at both windows; at most one more is accepted */
const ZERO={play:0,clock:0,phases:0,presentation:0,layers:0,paperMap:0,panels:0,follow:0,vantages:0,help:0,sources:1,tour:0,events:0,eyes:0,speeds:0};
const WAS={"study-0400":ZERO, study:ZERO, "sheet-open":ZERO, layers:ZERO, paper:ZERO, dossier:ZERO, tour:ZERO, panels:Object.assign({},ZERO,{sources:0}),
  watch:Object.assign({},ZERO,{layers:1,paperMap:1,panels:1,vantages:1,sources:2,tour:1})};
const BEHIND=["presentation","layers","paperMap","panels","vantages","tour"];
/* the text cut in these windows before PR 5 and still so: the timeline's act names and phase labels, each whole in its tip and its accessible name (decision 166, UA-13) */
const CUT_OK=/^(button\.act-btn|span\.step-l)/;
/* no picture is drawn while the block works (the figures cost seconds a frame here, and nothing read below comes from the picture); the map layer is laid out as ever */
const still=p=>p.evaluate(()=>{ if(window.__swr) return; window.__swr=renderer.render; renderer.render=function(s,c){ s.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; });
const stay=(p,n)=>p.evaluate(k=>AUSTERLITZ_DEBUG.settle(k),n||4);
const active=()=>{ const a=document.activeElement; return !a||a===document.body||a===document.documentElement?null:{id:a.id||a.className||a.tagName, shown:shown(a)&&!a.closest("[inert]")}; };
/* in the page: the state read once */
function read(){
  const f=mode==="staff"?MAPCAM.freeRect():landFreeRect(), s=window.__ph.summary(), d=document.getElementById("dispatch"), h=document.getElementById("d-title"), vh=innerHeight, vw=innerWidth;
  const box=e=>{ const r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom].map(Math.round); }, on=e=>!!e&&shown(e)&&e.getBoundingClientRect().height>0;
  const inside=r=>r[0]>=-1&&r[1]>=-1&&r[2]<=vw+1&&r[3]<=vh+1;
  return {small:typeof SMALL!=="undefined"&&SMALL, phone:PHONE, clock:clock, share:+((f[2]-f[0])*(f[3]-f[1])/(vw*vh)).toFixed(4), free:f.map(Math.round),
    reach:Object.keys(s.reach).reduce((o,k)=>{ o[k]=s.reach[k].depth; return o; },{}), overlaps:s.overlaps.map(o=>o.a+"/"+o.b),
    covered:s.covered.filter(t=>!/timerail|act-btn|button\.step|lp-row/.test(t)), under24:s.fail2_5_8, outside:s.outside, tb:+document.querySelector(".timebar").getBoundingClientRect().height.toFixed(0), small10:s.small, cut:s.cut.map(c=>({el:c.el,text:c.text,why:c.why})), srcHead:s.srcHead,
    sheet:on(d)?{box:box(d), open:document.body.classList.contains("dsheet-open"), title:on(h)&&h.scrollWidth<=h.clientWidth+1&&inside(box(h))&&box(h)[3]<=box(d)[3]+1, titleText:h.textContent,
      others:[].filter.call(d.children,e=>e.id!=="dgrip"&&e!==h&&on(e)).map(e=>e.id||e.className), scroll:[d.scrollHeight,d.clientHeight,d.scrollTop], overflow:getComputedStyle(d).overflowY,
      expanded:(document.getElementById("dgrip")||{getAttribute(){}}).getAttribute("aria-expanded")}:null,
    menu:document.body.classList.contains("menu-open"), tools:on(document.getElementById("tools"))?box(document.getElementById("tools")):null, panels:s.panels};
}
/* the selected formation's place and the live event's, on the clear map (landFreeRect), under no panel */
function onMap(id){
  const f=landFreeRect(), P=mlPanels(); mlLayout();
  const at=it=>it&&it.eFrame===ML.frame?{state:it.state, clear:it.sx>=f[0]&&it.sx<=f[2]&&it.sy>=f[1]&&it.sy<=f[3]&&!P.some(q=>it.sx>q[0]&&it.sx<q[2]&&it.sy>q[1]&&it.sy<q[3])}:null;
  const L=EVENTS.filter(e=>eventMarks.some(k=>k.e===e&&k.labelOn)).map(e=>({id:e.id, at:at(ML.items["e:"+e.id])}));
  return {sel:id?at(ML.items["n:"+id]||ML.items["c:"+id]):null, live:L};
}
async function windowsAt(open,vp,log){
  const p=await open(vp,null), R={vp:vp.join("x"), st:{}, keys:{}};
  const rec=async n=>{ await p.mouse.move(2,2); await stay(p,6); R.st[n]=await p.evaluate(read); };
  const press=async q=>{ if(!(await p.isVisible(q))&&await p.isVisible("#menubtn")) await p.click("#menubtn",{timeout:120000}); await p.click(q,{timeout:120000}); await stay(p,4); };
  const sheet=()=>p.evaluate(()=>({open:document.body.classList.contains("dsheet-open"), menu:document.body.classList.contains("menu-open")}));
  try{
    await p.evaluate(PH); await still(p); await stay(p,4);
    R.welcome=await p.evaluate(()=>{ const c=document.getElementById("firstrun"), b=e=>{ const r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom].map(Math.round); }, C=b(c), rows=c.querySelector(".fr-rows"), a=document.activeElement;
      const inC=e=>{ const r=b(e); return r[0]>=C[0]-1&&r[1]>=C[1]-1&&r[2]<=C[2]+1&&r[3]<=C[3]+1; };
      return {card:C, screen:C[0]>=0&&C[1]>=0&&C[2]<=innerWidth&&C[3]<=innerHeight, title:inC(document.getElementById("fr-title")), actions:[].every.call(c.querySelectorAll(".fr-act button,.fr-more button,.fr-more a"),inC), focus:a&&a.id,
        rows:rows?{scrolls:rows.scrollHeight>rows.clientHeight+1, by:getComputedStyle(rows).overflowY}:null}; });
    R.st.welcome=await p.evaluate(read);
    await p.click("#fr-close",{timeout:120000}); await rec("study-0400");
    await PF.railTo(p,540); await rec("study"); R.map0900=await p.evaluate(onMap,null);
    /* the sheet, by the pointer, then by the keyboard */
    if(await p.isVisible("#dgrip")){
      await p.click("#dgrip"); await rec("sheet-open"); await p.click("#dgrip"); R.keys.pointer=await sheet();
      await p.focus("#dgrip"); await p.keyboard.press("Enter"); R.keys.enter=Object.assign(await sheet(),{focus:await p.evaluate(active)});
      R.keys.end=await p.evaluate(()=>{ const d=document.getElementById("dispatch"), k=[].filter.call(d.querySelectorAll("p,li,small,h2,#d-clock,button"),e=>shown(e)&&e.getBoundingClientRect().height>0), last=k[k.length-1]; if(!last) return null; d.scrollTop=1e6;
        const r=last.getBoundingClientRect(), q=d.getBoundingClientRect(), o={text:k.length, whole:r.bottom<=q.bottom+1&&r.right<=q.right+1&&r.left>=q.left-1}; return o; });
      await p.keyboard.press("Space"); R.keys.space=Object.assign(await sheet(),{focus:await p.evaluate(active), top:await p.evaluate(()=>document.getElementById("dispatch").scrollTop)}); }
    /* the Menu, by the pointer, by the keyboard, by Esc; it and the open sheet never together */
    if(await p.isVisible("#menubtn")){
      await p.click("#menubtn"); await rec("menu"); await p.click("#menubtn"); R.keys.menuClick=await sheet();
      await p.focus("#menubtn"); await p.keyboard.press("Enter"); const o=await sheet(); await p.keyboard.press("Tab"); const t=await p.evaluate(()=>{ const a=document.activeElement; return !!(a&&a.closest("#tools")); });
      await p.keyboard.press("Escape"); R.keys.menuKey={open:o.menu, inside:t, after:await sheet(), focus:await p.evaluate(active)};
      await p.focus("#dgrip"); await p.keyboard.press("Enter"); await p.focus("#menubtn"); await p.keyboard.press("Enter"); const m=await sheet(); await p.focus("#dgrip"); await p.keyboard.press("Enter"); const d=await sheet(); await p.keyboard.press("Enter");
      R.keys.together=[m,d,await sheet()]; await p.evaluate(()=>document.activeElement.blur()); }
    await press("#layersbtn"); await rec("layers"); R.layers=await p.evaluate(()=>{ const l=document.getElementById("layerpop"), r=l.getBoundingClientRect(); l.scrollTop=1e6; const k=l.querySelectorAll(".lp-row"), z=k[k.length-1].getBoundingClientRect(); const o={box:[r.left,r.top,r.right,r.bottom].map(Math.round), last:z.bottom<=r.bottom+1}; l.scrollTop=0; return o; });
    await press('.mode-btn[data-m="staff"]'); await press("#layerclose"); await rec("paper"); await press("#layersbtn"); await press('.mode-btn[data-m="terrain"]'); await press("#layerclose");
    await press("#panelsbtn"); await rec("panels"); R.railClosed=null; if(await p.isVisible("#railclose")){ await p.click("#railclose"); R.railClosed=await p.evaluate(()=>document.body.classList.contains("rail-hidden")); } else await press("#panelsbtn");
    /* a dossier by a press on the name on the map */
    await p.evaluate(()=>{ select("f","sthilaire"); }); await p.waitForTimeout(900); await stay(p,60); await rec("dossier"); R.sel=await p.evaluate(onMap,"sthilaire"); await p.click("#drawer-close"); await stay(p,10);
    await press("#openingbtn"); await p.waitForTimeout(300); await rec("opening"); R.bar=await p.evaluate(()=>{ const r=document.getElementById("tourbar").getBoundingClientRect(); return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight; }); await p.click("#tour-exit"); await stay(p,6);
    await press("#tourbtn"); await p.waitForTimeout(300); await rec("tour"); R.bar=R.bar&&await p.evaluate(()=>{ const r=document.getElementById("tourbar").getBoundingClientRect(); return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight; }); await p.click("#tour-exit"); await stay(p,6);
    await press('.vm-btn[data-vm="watch"]'); await rec("watch"); await p.click('.vm-btn[data-vm="map"]'); await stay(p,4); R.clean=await p.evaluate(()=>({presentation:presentation, menu:shown(document.getElementById("menubtn")), sheet:shown(document.getElementById("dispatch")), back:shown(document.getElementById("restore"))}));
    await p.click("#restore"); await stay(p,4); R.back=await p.evaluate(()=>presentation);
    const s=R.st; log("  smallwin "+R.vp+": the map "+(100*s["study-0400"].share).toFixed(1)+"% at 04:00, "+(100*s.study.share).toFixed(1)+"% at 09:00; the sheet "+JSON.stringify(s.study.sheet&&s.study.sheet.box)+"; most presses "+Math.max(...Object.values(s.study.reach)));
  } finally { const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); }
  return R;
}
async function touch(open,log){
  const p=await open([800,450],"touch"), R={};
  try{ await still(p); await stay(p,4); await p.tap("#fr-close",{timeout:120000}); await stay(p,4); const st=()=>p.evaluate(()=>[document.body.classList.contains("dsheet-open"),document.body.classList.contains("menu-open"),!document.getElementById("layerpop").hidden]);
    if(await p.isVisible("#dgrip")){ await p.tap("#dgrip"); R.sheet=await st(); await p.tap("#dgrip"); R.closed=await st(); }
    if(await p.isVisible("#menubtn")){ await p.tap("#menubtn"); R.menu=await st(); await p.tap("#layersbtn"); R.tool=await st(); await p.tap("#layerclose"); R.end=await st(); }
    log("  smallwin touch 800x450: "+JSON.stringify(R));
  } finally { const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); }
  return R;
}
/* [from, to, where the focus is before]: each edge of the range both ways; "tool": a tool behind the open Menu */
const EDGES=[[[800,450],[720,450],"grip"],[[720,450],[721,450],"menu"],[[800,450],[1080,450],"menu"],[[1080,450],[1079,450],"tool"],[[1024,600],[1024,601],"grip"],[[1024,601],[1024,600],"tool"],[[800,450],[800,430],"menu"],[[800,430],[800,431],"tool"],
  [[900,500],[700,500],"tool"],[[700,500],[900,500],"grip"],[[1000,560],[1200,700],"tool"],[[1200,700],[1000,560],"tool"]];
const layoutOf=vp=>vp[0]<=720?"phone":vp[0]<1080&&vp[1]>430&&vp[1]<=600?"small":"wide";
async function edges(open,log){
  const p=await open([800,450],null), R=[];
  const size=async vp=>{ await p.setViewportSize({width:vp[0],height:vp[1]}); await p.waitForFunction(v=>{ return innerWidth===v[0]&&innerHeight===v[1]&&Math.abs(landCam.aspect-v[0]/v[1])<1e-9; },vp,{timeout:120000,polling:100}); await sleep(60); };
  try{ await still(p); await stay(p,4); await p.click("#fr-close",{timeout:120000}); await stay(p,4); await p.click("#play"); 
    for(const [a,b,w] of EDGES){
      await size(a); await p.evaluate(()=>{ if(!playing) document.getElementById("play").click(); });
      if(w==="grip"){ if(await p.isVisible("#dgrip")){ await p.focus("#dgrip"); if(!(await p.evaluate(()=>document.body.classList.contains("dsheet-open")))) await p.keyboard.press("Enter"); } }
      else if(w==="menu") await p.focus("#menubtn").catch(()=>{});
      else { if(!(await p.isVisible("#layersbtn"))&&await p.isVisible("#menubtn")) await p.click("#menubtn"); await p.focus("#layersbtn"); }
      const f0=await p.evaluate(active), c0=await p.evaluate(()=>clock);
      await size(b); await p.waitForFunction(c=>clock!==c,c0,{timeout:20000,polling:100}).catch(()=>{});
      const r=await p.evaluate(()=>{ const d=document.getElementById("dispatch"), t=document.getElementById("tools"), T=t.getBoundingClientRect(), D=d.getBoundingClientRect(); return {layout:PHONE?"phone":typeof SMALL!=="undefined"&&SMALL?"small":"wide", playing:!!playing, clock:clock, menuOpen:document.body.classList.contains("menu-open"), sheetOpen:document.body.classList.contains("dsheet-open"),
          menubtn:shown(document.getElementById("menubtn")), tools:shown(t), both:shown(t)&&shown(d)&&T.left<D.right&&T.right>D.left&&T.top<D.bottom&&T.bottom>D.top}; });
      const f1=await p.evaluate(active); R.push(Object.assign({from:a.join("x"), to:b.join("x"), want:layoutOf(b), on:w, before:f0, after:f1, ran:r.clock!==c0},r)); }
    log("  smallwin edges: "+R.length+" crossings while it plays, the focus after each: "+R.map(r=>r.after?r.after.id:"none").join(", "));
  } finally { const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); }
  return R;
}
async function runBlock(open,o){
  o=o||{}; const log=o.log||(()=>{}), out={windows:[], touch:null, edges:null};
  /* four pages at once: none draws a picture and none reads a time */
  const T=await Promise.all([["800",()=>windowsAt(open,[800,450],log)],["1024",()=>windowsAt(open,[1024,600],log)],["touch",()=>touch(open,log)],["edges",()=>edges(open,log)]].map(q=>o.only&&o.only.indexOf(q[0])<0?null:q[1]()));   /* o.only: the negative controls' (tools/post-audit/small-mutate.js), never the harness's: judge() fails what did not run */
  out.windows=[T[0],T[1]].filter(Boolean); out.touch=T[2]; out.edges=T[3];
  return out;
}
function judge(R,so){
  const f=[], w0="small windows (PR 5) ", W=R&&R.windows||[]; if(W.length!==2) f.push(w0+W.length+" windows measured, not 2");
  W.forEach(r=>{ const w=w0+"at "+r.vp+": ", S=r.st||{}, K=r.keys||{}, c=r.welcome||{};
    ["study-0400","study"].forEach(k=>{ const s=S[k]||{}; if(!(s.share>=SHARE)) f.push(w+k+": the map has "+(100*(s.share||0)).toFixed(1)+"% of the window, under "+100*SHARE+"%");
      const d=s.sheet; if(!d||d.open||!d.title||d.others.length||!(d.box[3]-d.box[1]<=60)) f.push(w+k+": the sheet not closed to its title line, whole: "+JSON.stringify(d)); });
    if(!(S.study&&S.study.tb<=92)) f.push(w+"the timeline "+(S.study&&S.study.tb)+" px tall in Study, not the one row it had (92)");
    if(!S.study||S.study.clock!==540) f.push(w+"not at 09:00");
    Object.keys(S).forEach(k=>{ const s=S[k]; if(!s.small||s.phone) f.push(w+k+": not the small window's layout");
      const ov=s.overlaps; if(ov.length) f.push(w+k+": panels over one another: "+ov.join(", "));
      if(s.covered.length) f.push(w+k+": a control under something else: "+s.covered.slice(0,4).join("; "));
      if(s.outside.length) f.push(w+k+": a control off the window's edge: "+s.outside.slice(0,4).join("; "));
      const u=s.under24; if(u.length) f.push(w+k+": under 24 x 24 px: "+u.slice(0,4).join("; ")); if(s.small10.length) f.push(w+k+": text under 10.5 px: "+s.small10.slice(0,3).join("; "));
      const cut=s.cut.filter(q=>!CUT_OK.test(q.el)); if(cut.length) f.push(w+k+": text cut off: "+cut.slice(0,4).map(q=>q.el+" \""+q.text+"\" ("+q.why+")").join("; "));
      if(WAS[k]) Object.keys(WAS[k]).forEach(q=>{ const d=s.reach[q]; if(d===null||d===undefined||d>WAS[k][q]+1) f.push(w+k+": "+q+" "+(d===null||d===undefined?"not reached":d+" presses away")+", "+WAS[k][q]+" before PR 5"); }); });
    ["study-0400","study","sheet-open","menu","layers","paper","panels","dossier","opening","tour","watch"].forEach(k=>{ if(!S[k]) f.push(w+"no state "+k); });
    const o=(S["sheet-open"]||{}).sheet; if(!o||!o.open||!o.title||o.others.length<3||!(o.scroll[0]<=o.scroll[1]+1||o.overflow==="auto")||o.box[1]<0||o.expanded!=="true") f.push(w+"the sheet opened by its grip not whole: "+JSON.stringify(o));
    if(!K.pointer||K.pointer.open) f.push(w+"the grip did not close the sheet"); if(!K.enter||!K.enter.open||!K.enter.focus||K.enter.focus.id!=="dgrip") f.push(w+"Enter on the grip: "+JSON.stringify(K.enter));
    if(!K.end||!(K.end.text>3)||!K.end.whole) f.push(w+"the end of the sheet's text not reached by scrolling: "+JSON.stringify(K.end));
    if(!K.space||K.space.open||!K.space.focus||K.space.focus.id!=="dgrip"||K.space.top!==0) f.push(w+"Space on the grip: "+JSON.stringify(K.space));
    if(!S.menu||!S.menu.menu||!S.menu.tools||!K.menuClick||K.menuClick.menu) f.push(w+"the Menu not opened and closed by its button");
    /* the presses above are counted by the control that opens each place; here the Menu is open, by its button, and everything said to stand behind it must stand there */
    if(S.menu) BEHIND.forEach(q=>{ if(S.menu.reach[q]!==0) f.push(w+q+" not in the open Menu"); });
    const m=K.menuKey; if(!m||!m.open||!m.inside||m.after.menu||!m.focus||m.focus.id!=="menubtn"||!m.focus.shown) f.push(w+"the Menu by the keyboard, and Esc: "+JSON.stringify(m));
    const t=K.together||[]; if(t.length!==3||t[0].open||!t[0].menu||!t[1].open||t[1].menu||t[2].open) f.push(w+"the sheet and the Menu open together: "+JSON.stringify(t));
    if(!c.screen||!c.title||!c.actions||c.focus!=="fr-tour"||(c.rows&&c.rows.scrolls&&!/auto|scroll/.test(c.rows.by))) f.push(w+"the welcome not whole on the screen: "+JSON.stringify(c));
    if(!r.layers||!r.layers.last) f.push(w+"the Layers' last row not reached: "+JSON.stringify(r.layers));
    if(r.railClosed!==true) f.push(w+"the Panels not closed by their own button");
    if(!r.sel||!r.sel.sel||r.sel.sel.state!=="on"||!r.sel.sel.clear) f.push(w+"the selected formation not on the clear map beside its dossier: "+JSON.stringify(r.sel));
    const L=(r.map0900||{}).live||[]; if(!L.length||L.some(e=>!e.at||e.at.state!=="on"||!e.at.clear)) f.push(w+"a live event at 09:00 under a panel or not drawn: "+JSON.stringify(L));
    const h=(S.dossier||{}).srcHead; if(!h||!h.open||!h.found||!h.inView) f.push(w+"\"How this is sourced\" not at the dossier's head: "+JSON.stringify(h));
    if(!r.bar) f.push(w+"the opening's or the tour's bar runs off the screen");
    if(!r.clean||r.clean.presentation!=="map"||r.clean.menu||r.clean.sheet||!r.clean.back||r.back==="map") f.push(w+"Clean: "+JSON.stringify(r.clean)+", back to "+r.back);
  });
  const T=R&&R.touch||{}, is=(a,b)=>a&&a.join()===b.join(); if(!is(T.sheet,[true,false,false])||!is(T.closed,[false,false,false])||!is(T.menu,[false,true,false])||!is(T.tool,[false,false,true])||!is(T.end,[false,false,false])) f.push(w0+"by a finger: "+JSON.stringify(T));
  const E=R&&R.edges||[]; if(E.length!==EDGES.length) f.push(w0+E.length+" crossings, not "+EDGES.length);
  E.forEach(e=>{ const w=w0+e.from+" to "+e.to+" (the focus on the "+e.on+"): "; if(!e.before) f.push(w+"no focus before it");
    if(e.layout!==e.want) f.push(w+"the "+e.layout+" layout, not the "+e.want+" one"); if(!e.ran||!e.playing) f.push(w+"the clock stopped");
    if(!e.after||!e.after.shown) f.push(w+"the focus lost: "+JSON.stringify(e.after)); if(e.layout==="wide"&&(e.menuOpen||e.sheetOpen||e.menubtn||!e.tools)) f.push(w+"the small layout's pieces left behind"); if(e.layout==="small"&&e.menuOpen&&e.sheetOpen) f.push(w+"the Menu and the sheet both open");
    if(e.both&&e.layout!=="phone") f.push(w+"the tools over the sheet"); });
  return f;
}
module.exports={runBlock, judge, SHARE, WAS, EDGES};

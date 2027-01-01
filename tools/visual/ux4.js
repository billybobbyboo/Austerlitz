/* UI/UX roadmap step 4 (docs/UX_ART_AUDIT.md UA-03, UA-04): the first frame, by real input. Shared by the harness's live block "ux4"
   (check:selftest and check:visual; judged in thresholds.js checkUx4) and tools/ux-step4/block.js (any build: the base build's record is the
   reproduction). Every press is the browser's own input (Playwright's mouse, keyboard and touchscreen); page.evaluate only opens the card again
   and reads the result. Emulated touch (density 3, an iPhone's user agent) is not a physical device.
   - grades (UA-04): at every layout (the docked widths, the undocked, a short window, 430 px tall, a phone upright and held landscape), the card's
     key button ("Every symbol: the key") pressed: the key shown (the key panel, or the "?" sheet where the panel is not), and each of CONF_TEXT's
     three sentences on screen, inside the viewport and topmost at its middle; none of TIMING_TEXT's;
   - focus (decisions 117, 118): on a fresh page at 1600 x 900, 1366 x 768 and a phone's 390 x 844, the primary action focused at load, Tab, Tab, Tab
     and Shift+Tab kept inside the card in its order (the primary, the stay, the key's button), Esc and the stay button closing it where it stands
     (the clock and the eye unmoved) with the focus on Play;
   - first (UA-03): on those fresh pages, the card's box, the rail's and the unobstructed share (the harness's measure, tools/visual/measure.js,
     injected), whether the card scrolls, and the battle area's luminance at 04:00 (the canvas alone, every element over it hidden but the vignette,
     sampled on the drawn ground inside the app's actionExtent());
   - card (roadmap of 1 January 2027, PR 0, docs/ui-ux-audit-2026-12-31-dcf01b4/ROADMAP.md; F-29, F-30): on a fresh page at each of CARD_VIEWS (a short
     laptop window, a phone upright and held sideways) the card's title and its three buttons whole inside the card and the window, each topmost at its
     middle, the focus on the primary action, read before any tool scrolls to a button; and in the smallest windows (FLOOR_VIEWS), where the card itself
     scrolls, the focused button in sight, at load and at each Tab;
   - keys: on a phone upright the keys that scroll text (READ_KEYS) scroll the card's, the card open and the focus on the primary action; a key that does
     nothing does nothing; the keys that act close the card and act; and in the opening the same: a key that does nothing leaves it on, one that acts ends it;
   - turn: a phone turned sideways and back with the card open, and a laptop's window made short: the buttons whole, the focused one in sight. */
"use strict";
const fs=require("fs"), path=require("path");
const MEASURE=fs.readFileSync(path.join(__dirname,"measure.js"),"utf8");
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const GRADE_VIEWS=[[1600,900],[1366,768],[1280,720],[1080,800],[1024,768],[800,450],[1280,430]];
const GRADE_VIEWS_SO=[[1366,768],[1024,768],[1280,430]];
const PHONE_VIEWS=[[390,844],[844,390]];
/* the card's twelve sizes (F-29) and the smallest phone held sideways, the third item "ios" a phone by emulated touch; the self-test's page reads the four named in CARD_SO. Two smaller windows,
   where the card's fixed parts alone are taller than it (a desktop page at 400 %, 1280 x 720 and 1280 x 1024) */
const CARD_VIEWS=[[1600,900],[1366,768],[1280,720],[1366,640],[1280,600],[1280,430],[844,390,"ios"],[667,375,"ios"],[915,412,"ios"],[390,844,"ios"],[360,740,"ios"],[320,568,"ios"],[568,320,"ios"]];
const CARD_SO=["1366x640","1280x430","844x390","390x844"], FLOOR_VIEWS=[[400,225],[320,256]];
const READ_KEYS=["PageDown","ArrowDown","End","ArrowUp","PageUp","Home"], IDLE_KEYS=["a","x","0","Insert"];
/* each key that acts, and what it must have done once the card is closed */
const ACT_KEYS=[["1","study"],["2","watch"],["3","map"],["h","map"],["m","staff"],["d","hidden"],["?","help"]];
const noDraw=page=>page.evaluate(()=>{ if(!window.__uxDraw){ window.__uxDraw=renderer.render; renderer.render=function(){}; } });
const draw=page=>page.evaluate(()=>{ if(window.__uxDraw){ renderer.render=window.__uxDraw; window.__uxDraw=null; } });

/* in the page: each grade's sentence on screen (an element showing it, inside the viewport and topmost at its middle), and the timing grades' */
function gradesOnScreen(){
  const out={on:{}, timing:[]}, vw=innerWidth, vh=innerHeight;
  function seen(want){ let hit=null;
    document.querySelectorAll("body *").forEach(e=>{ if(hit||e.closest("#maplayer")) return;
      if([].some.call(e.childNodes,n=>n.nodeType===3&&n.textContent.indexOf(want)>=0)===false) return;
      if(e.checkVisibility&&!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})) return;
      const r=e.getBoundingClientRect(); if(!(r.width>0&&r.height>0)) return;
      if(r.top<-0.5||r.left<-0.5||r.bottom>vh+0.5||r.right>vw+0.5) return;
      /* every line box of the text topmost at its middle (a wrapped inline element's box middle can fall between its lines, on its parent) */
      const lines=[].filter.call(e.getClientRects(),q=>q.width>0&&q.height>0);
      if(lines.length&&lines.every(q=>{ const h=document.elementFromPoint((q.left+q.right)/2,(q.top+q.bottom)/2); return !!h&&(h===e||e.contains(h)); })) hit=[r.left,r.top,r.right,r.bottom].map(Math.round); });
    return hit; }
  ["A","B","C"].forEach(g=>{ out.on[g]=seen(CONF_TEXT[g]); if(seen(TIMING_TEXT[g])) out.timing.push(g); });
  const hp=document.getElementById("help"), a=document.activeElement;
  out.where=hp&&!hp.hidden?"help":"legend"; out.focus=a?(a.id||a.className||a.tagName):null; out.card=firstRunOpen;
  return out;
}
/* in the page: the battle area's luminance. One frame drawn by the app (renderFrame) and its drawing buffer read in the same task (gl.readPixels: the
   canvas alone, the post-processing included, no element over it, not the CSS vignette), sampled at the drawn ground's points on a 4-unit grid
   inside actionExtent() that project into the viewport (Rec. 709 luma of the sRGB values, 0-255); and the whole frame's median */
function battleLum(){
  var X=actionExtent(), v=new THREE.Vector3(), cv=renderer.domElement, VW=cv.clientWidth, VH=cv.clientHeight, pts=[];
  syncViewOffset(true); landCam.updateMatrixWorld(true);
  for(var x=X[0];x<=X[2];x+=4) for(var z=X[1];z<=X[3];z+=4){ v.set(x,groundY(x,z),z).project(landCam); if(v.z<-1||v.z>1) continue;
    var sx=(v.x*0.5+0.5)*VW, sy=(-v.y*0.5+0.5)*VH; if(sx>=0&&sy>=0&&sx<VW&&sy<VH) pts.push([sx,sy]); }
  renderFrame();
  var gl=renderer.getContext(), W=gl.drawingBufferWidth, H=gl.drawingBufferHeight, d=new Uint8Array(W*H*4);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,d);
  var k=W/VW, L=[], all=[];
  function lum(o){ return 0.2126*d[o]+0.7152*d[o+1]+0.0722*d[o+2]; }
  pts.forEach(function(q){ var px=Math.min(W-1,Math.floor(q[0]*k)), py=Math.min(H-1,Math.floor(q[1]*k)); L.push(lum(((H-1-py)*W+px)*4)); });
  for(var y=0;y<H;y+=4) for(var xx=0;xx<W;xx+=4) all.push(lum((y*W+xx)*4));
  function srt(A){ return A.slice().sort(function(a,b){ return a-b; }); }
  var sL=srt(L), sA=srt(all); requestRender(2);
  return {samples:L.length, median:+sL[Math.floor(sL.length/2)].toFixed(1), mean:+(L.reduce(function(a,b){ return a+b; },0)/L.length).toFixed(1),
    p10:+sL[Math.floor(sL.length*0.1)].toFixed(1), p90:+sL[Math.floor(sL.length*0.9)].toFixed(1), frameMedian:+sA[Math.floor(sA.length/2)].toFixed(1), clock:clock};
}
async function reopenCard(page){
  await page.evaluate(()=>{ if(typeof setHelp==="function") setHelp(false); if(typeof stopPlay==="function") stopPlay(); if(typeof select==="function") select(null,null);
    ML.legendOpen=false; const fr=document.getElementById("firstrun"); fr.hidden=false; openFirstRun(); });
  await sleep(300);
}
async function gradeCase(page,vp,tap){
  await reopenCard(page);
  if(tap) await page.tap("#fr-grades",{timeout:60000}); else await page.click("#fr-grades",{timeout:60000});
  await sleep(400);
  const r=await page.evaluate(gradesOnScreen);
  await page.keyboard.press("Escape"); await sleep(250);
  return Object.assign({vp:vp.join("x"),how:tap?"tap":"click"},r);
}
/* the first frame on a fresh page: focus and the ways out by real keys and clicks, then the frame's measures */
function pose(){ return {p:landCam.position.toArray(), t:orbitTarget.toArray(), clock:clock}; }
function moved(a,b){ return Math.max(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2]),Math.hypot(a.t[0]-b.t[0],a.t[1]-b.t[1],a.t[2]-b.t[2]))+Math.abs(a.clock-b.clock); }
async function firstCase(page,vp,phone,o){
  const R={vp:vp.join("x"), phone:!!phone};
  const aid=()=>page.evaluate(()=>{ const a=document.activeElement; return a&&a!==document.body?(a.id||a.tagName):"body"; });
  await page.evaluate(MEASURE);
  R.atLoad=await aid();
  R.boxes=await page.evaluate(()=>{ function b(q){ const e=document.querySelector(q); if(!e||e.hidden||getComputedStyle(e).display==="none") return null; const r=e.getBoundingClientRect(); return r.width>0&&r.height>0?[r.left,r.top,r.right,r.bottom].map(Math.round):null; }
    const fr=document.getElementById("firstrun");
    return {card:b("#firstrun"), rail:document.body.classList.contains("rail-hidden")?null:b(".rail"), timebar:b(".timebar"), docked:document.body.classList.contains("docked"),
      scrolls:fr.scrollHeight>fr.clientHeight+1, rowsScroll:(function(){ const k=document.getElementById("fr-key"); return k.scrollHeight>k.clientHeight+1; })(),
      buttonsInCard:["fr-tour","fr-close","fr-grades"].every(id=>{ const e=document.getElementById(id).getBoundingClientRect(), c=fr.getBoundingClientRect(); return e.top>=c.top-0.5&&e.bottom<=c.bottom+0.5&&e.bottom<=innerHeight; }),
      unobstructed:window.__aus.unobstructed()}; });
  if(o&&o.lum) R.lum=await o.lum(page);
  const p0=await page.evaluate(pose);
  const tab=[]; for(const sh of [false,false,false,true]){ await page.keyboard.press(sh?"Shift+Tab":"Tab"); tab.push(await aid()); }
  R.tab=tab;
  await page.evaluate(()=>{ const b=document.getElementById("fr-tour"); b.focus({preventScroll:true}); });
  await page.keyboard.press("Escape"); await sleep(250);
  R.esc={card:await page.evaluate(()=>firstRunOpen), focus:await aid(), moved:+(moved(p0,await page.evaluate(pose))).toFixed(6)};
  await reopenCard(page); const p1=await page.evaluate(pose);
  if(phone) await page.tap("#fr-close",{timeout:60000}); else await page.click("#fr-close",{timeout:60000});
  await sleep(250);
  R.stay={card:await page.evaluate(()=>firstRunOpen), focus:await aid(), moved:+(moved(p1,await page.evaluate(pose))).toFixed(6)};
  return R;
}
/* in the page: the card as it stands, nothing scrolled for it: its box, its title and each button (whole inside the card and the window; topmost at its middle),
   what scrolls, how far, and the focused control in sight */
function cardNow(){
  const fr=document.getElementById("firstrun"), k=document.getElementById("fr-key"), a=document.activeElement, c=fr.getBoundingClientRect(), box=r=>[r.left,r.top,r.right,r.bottom].map(v=>Math.round(v*10)/10);
  const whole=e=>{ const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&r.top>=c.top-0.5&&r.left>=c.left-0.5&&r.bottom<=c.bottom+0.5&&r.right<=c.right+0.5&&r.top>=-0.5&&r.left>=-0.5&&r.bottom<=innerHeight+0.5&&r.right<=innerWidth+0.5; };
  const top=e=>{ const r=e.getBoundingClientRect(), h=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2); return !!h&&(h===e||e.contains(h)); };
  const last=k.lastElementChild.getBoundingClientRect(), kb=k.getBoundingClientRect();
  return {open:firstRunOpen===true&&!fr.hidden, card:box(c), window:[innerWidth,innerHeight], title:whole(document.getElementById("fr-title")),
    buttons:["fr-tour","fr-close","fr-grades"].map(id=>{ const e=document.getElementById(id); return {id:id,box:box(e.getBoundingClientRect()),whole:whole(e),top:top(e)}; }),
    focus:a&&a!==document.body?(a.id||a.tagName):"body", focusIn:!!(a&&fr.contains(a)&&whole(a)&&top(a)),
    rows:{top:Math.round(k.scrollTop), shown:k.clientHeight, all:k.scrollHeight, lastIn:last.bottom<=Math.min(kb.bottom,c.bottom)+1}, cardTop:Math.round(fr.scrollTop), cardScrolls:fr.scrollHeight>fr.clientHeight+1};
}
async function closePage(p){ const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); }
async function cardBlock(open,settle,o){
  /* o.only: some of the sizes alone, and "opening" (tools/post-audit/card-mutate.js) */
  const out={sizes:[],floor:[],keys:null,turn:[],opening:null}, SO=o.SO, log=o.log, ONLY=o.only||null, skip=n=>!!ONLY&&ONLY.indexOf(n)<0, name=v=>v[0]+"x"+v[1], tell=r=>["fr-tour","fr-close","fr-grades"].filter((id,i)=>r.buttons[i].whole&&r.buttons[i].top).length+" of 3 buttons, the title "+(r.title?"in":"cut")+", focus "+r.focus+(r.focusIn?"":" out of sight");
  const now=p=>p.evaluate(cardNow), turnTo=async(p,vp)=>{ await p.setViewportSize({width:vp[0],height:vp[1]}); await sleep(500); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(3)); return now(p); };
  const fresh=async v=>{ const p=await open([v[0],v[1]],v[2]||null); await settle(p); await noDraw(p); return p; };
  for(const v of CARD_VIEWS){ if((SO&&CARD_SO.indexOf(name(v))<0)||skip(name(v))) continue;
    const p=await fresh(v);
    try{ const r=await now(p); out.sizes.push(Object.assign({vp:name(v)},r)); log("  ux4 card "+name(v)+": "+tell(r));
      if(name(v)==="390x844"){ const K=out.keys={read:[],idle:[],act:[]};
        for(const k of READ_KEYS){ const was=await now(p); await p.keyboard.press(k); await sleep(60); const is=await now(p); K.read.push({key:k,open:is.open,focus:is.focus,from:was.rows.top,to:is.rows.top,end:is.rows.all-is.rows.shown,lastIn:is.rows.lastIn}); if(!is.open) await reopenCard(p); }
        for(const k of IDLE_KEYS){ const c0=await p.evaluate(()=>clock+presentation+mode); await p.keyboard.press(k); await sleep(60); const is=await now(p); K.idle.push({key:k,open:is.open,focus:is.focus,same:c0===await p.evaluate(()=>clock+presentation+mode)}); if(!is.open) await reopenCard(p); }
        for(const [k,want] of ACT_KEYS){ await p.evaluate(()=>{ setHelp(false); if(presentation!=="study") setPresentation("study"); if(mode!=="terrain") setMode("terrain"); setDispatchVisible(true); }); await reopenCard(p); await p.keyboard.press(k); await sleep(250);
          K.act.push({key:k,want:want,open:await p.evaluate(()=>firstRunOpen),did:await p.evaluate(w=>w==="staff"?mode===w:w==="hidden"?hideDispatch===true:w==="help"?helpOpen():presentation===w,want)}); }
        log("  ux4 keys: "+K.read.map(x=>x.key+" "+(x.open?x.from+">"+x.to:"CLOSED")).join(", ")+"; idle "+K.idle.map(x=>x.key+(x.open?"":" CLOSED")).join(", ")+"; act "+K.act.map(x=>x.key+(x.did&&!x.open?"":" NOT")).join(", "));
        await p.evaluate(()=>{ setHelp(false); if(mode!=="terrain") setMode("terrain"); if(presentation!=="study") setPresentation("study"); setDispatchVisible(true); }); await reopenCard(p);
        for(const q of [[844,390],[390,844]]){ const r2=await turnTo(p,q); out.turn.push(Object.assign({vp:name(v)+" turned to "+name(q)},r2)); log("  ux4 turn to "+name(q)+": "+tell(r2)); } }
      if(name(v)==="1366x768"||(SO&&name(v)==="1366x640")) for(const q of [[1366,560],[1366,768]]){ const r2=await turnTo(p,q); out.turn.push(Object.assign({vp:name(v)+" made "+name(q)},r2)); log("  ux4 window made "+name(q)+": "+tell(r2)); }
    } finally { await closePage(p); } }
  for(const v of FLOOR_VIEWS){ if(skip(name(v))) continue; const p=await fresh(v);
    try{ const r=await now(p), R={vp:name(v),load:r,tabs:[]}; for(let i=0;i<3;i++){ await p.keyboard.press("Tab"); await sleep(60); const q=await now(p); R.tabs.push({focus:q.focus,focusIn:q.focusIn}); }
      await p.keyboard.press("End"); await sleep(60); const e=await now(p); await p.keyboard.press("Home"); await sleep(60); const h=await now(p); R.end={open:e.open,at:e.cardTop+e.rows.top}; R.home={open:h.open,at:h.cardTop+h.rows.top,title:h.title};
      out.floor.push(R); log("  ux4 card "+name(v)+": focus "+r.focus+(r.focusIn?"":" OUT OF SIGHT")+", Tab "+R.tabs.map(x=>x.focus+(x.focusIn?"":" OUT OF SIGHT")).join(", ")+"; End "+JSON.stringify(R.end)+", Home "+JSON.stringify(R.home)); } finally { await closePage(p); } }
  if(!skip("opening")){ const p=await fresh([1366,768]);
    try{ const st=()=>p.evaluate(()=>({on:OPENING.on,k:OPENING.k,focus:(document.activeElement||{}).id||"body",pres:presentation})), O=out.opening={idle:[],act:null};
      await p.click("#fr-tour",{timeout:60000}); await sleep(300); O.begun=await st();
      for(const k of ["PageDown","End","Home","a","x"]){ await p.keyboard.press(k); await sleep(80); O.idle.push(Object.assign({key:k},await st())); if(!O.idle[O.idle.length-1].on){ await p.evaluate(()=>openingStart()); await p.focus("#tour-next"); } }
      await p.keyboard.press("2"); await sleep(250); O.act=Object.assign({key:"2"},await st()); log("  ux4 opening: "+O.idle.map(x=>x.key+(x.on?"":" ENDED IT")).join(", ")+"; 2 "+(O.act.on?"DID NOT END IT":"ends it, "+O.act.pres)); } finally { await closePage(p); } }
  return out;
}
async function runBlock(open,settle,opts){
  opts=opts||{}; const log=opts.log||(()=>{}), SO=!!opts.selftestOnly, out={grades:[],first:[]};
  const lum=page=>page.evaluate(battleLum);
  /* fresh pages: the first frame */
  for(const [vp,dev] of [[[1600,900],null],[[1366,768],null],[[390,844],"ios"]]){ if(SO&&vp[0]===1600) continue;
    const pg=await open(vp,dev);
    try{ await settle(pg); const r=await firstCase(pg,vp,!!dev,{lum:(SO||dev)?null:lum}); out.first.push(r);
      log("  ux4 first "+r.vp+": focus "+r.atLoad+", Tab "+r.tab.join(">")+", Esc "+JSON.stringify(r.esc)+", stay "+JSON.stringify(r.stay)+", free "+r.boxes.unobstructed+(r.lum?", battle median "+r.lum.median:""));
    } finally { const cx=pg.context(); await pg.close(); await cx.close().catch(()=>{}); } }
  /* the grades with the key open: a mouse page through the desktop sizes, then a phone's */
  const pm=await open([1600,900],null);
  try{ await settle(pm); if(SO) await noDraw(pm);
    for(const vp of (SO?GRADE_VIEWS_SO:GRADE_VIEWS)){ await pm.setViewportSize({width:vp[0],height:vp[1]}); await sleep(500); await pm.evaluate(()=>AUSTERLITZ_DEBUG.settle(3));
      const r=await gradeCase(pm,vp,false); out.grades.push(r); log("  ux4 grades "+r.vp+" ("+r.where+"): "+["A","B","C"].map(g=>g+(r.on[g]?"":" NOT")).join(", ")+(r.timing.length?"; timing "+r.timing:"")); }
    if(SO) await draw(pm);
  } finally { const cx=pm.context(); await pm.close(); await cx.close().catch(()=>{}); }
  const pp=await open([390,844],"ios");
  try{ await settle(pp); if(SO) await noDraw(pp);
    for(const vp of PHONE_VIEWS){ await pp.setViewportSize({width:vp[0],height:vp[1]}); await sleep(500); await pp.evaluate(()=>AUSTERLITZ_DEBUG.settle(3));
      const r=await gradeCase(pp,vp,true); out.grades.push(r); log("  ux4 grades "+r.vp+" tap ("+r.where+"): "+["A","B","C"].map(g=>g+(r.on[g]?"":" NOT")).join(", ")+(r.timing.length?"; timing "+r.timing:"")); }
    if(SO) await draw(pp);
  } finally { const cx=pp.context(); await pp.close(); await cx.close().catch(()=>{}); }
  out.card=await cardBlock(open,settle,{SO:SO,log:log});
  return out;
}
module.exports={runBlock, cardBlock, cardNow, gradesOnScreen, firstCase, battleLum, GRADE_VIEWS, PHONE_VIEWS, CARD_VIEWS, CARD_SO, FLOOR_VIEWS, READ_KEYS, IDLE_KEYS, ACT_KEYS};

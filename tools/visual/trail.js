/* The December 2026 roadmap's PR 3, "The source trail" (docs/audit-2026-12/ROADMAP.md; findings MA-05, MA-17): its measures in the page. */
"use strict";
/* the open dossier: how long it is, where its day-track stands in it, and its narrowest column of text. A column is the content width of the block a
   run of text is laid in: every term, value, paragraph, list item and caption, and any other block whose text takes two lines or more; a button, a pill,
   a tag and what is not shown are none */
function dossierMeasure(){
  const body=document.getElementById("drawer-body"), top0=body.scrollTop; body.scrollTop=0;
  const B=body.getBoundingClientRect(), dt=body.querySelector(".daytrack"), map=body.querySelector(".dt-map"), r=dt?dt.getBoundingClientRect():null, m=map?map.getBoundingClientRect():null;
  const out={viewport:[innerWidth,innerHeight],panel:Math.round(document.getElementById("drawer").getBoundingClientRect().width),screen:Math.round(body.clientHeight),length:Math.round(body.scrollHeight),
    screens:+(body.scrollHeight/body.clientHeight).toFixed(1),dayTrackTop:r?Math.round(r.top-B.top):null,dayTrackBottom:r?Math.round(r.bottom-B.top):null,mapBottom:m?Math.round(m.bottom-B.top):null,dayTracks:body.querySelectorAll(".daytrack").length};
  const cols=[], seen=new Set(), W=document.createTreeWalker(body,NodeFilter.SHOW_TEXT); let t;
  while((t=W.nextNode())){ if(!t.nodeValue.trim()) continue; let e=t.parentElement; if(e.closest("svg,button,.pill,.ltag,.sr-only")) continue;
    while(e&&/^inline/.test(getComputedStyle(e).display)) e=e.parentElement; if(!e||seen.has(e)) continue; seen.add(e);
    const s=getComputedStyle(e), b=e.getBoundingClientRect(); if(!(b.width>0&&b.height>0)) continue;
    const w=b.width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth);
    const g=document.createRange(); g.selectNodeContents(e); const lines=new Set([...g.getClientRects()].map(q=>Math.round(q.bottom/4))).size;
    if(/^(DT|DD|P|LI|FIGCAPTION)$/.test(e.tagName)||lines>1) cols.push([Math.round(w),e.tagName.toLowerCase()+(e.className?"."+String(e.className).split(" ")[0]:""),e.textContent.trim().slice(0,40)]); }
  cols.sort((a,b)=>a[0]-b[0]); out.columns=cols.length; out.narrowest=cols[0]||null; out.under200=cols.filter(c=>c[0]<200).length;
  body.scrollTop=top0; return out; }
/* the day-track's anchors: each one's box to press, in CSS px, and how many boxes cross another's */
function anchorMeasure(){
  const A=[...document.querySelectorAll("#drawer-body .dt-a")], q=A.map(a=>{ const h=a.querySelector(".dt-hit")||a.querySelector("circle"), r=h.getBoundingClientRect(); return [r.left,r.top,r.width,r.height]; });
  let cross=0; for(let i=0;i<q.length;i++) for(let j=i+1;j<q.length;j++){ const a=q[i], b=q[j]; if(a[0]<b[0]+b[2]-0.5&&b[0]<a[0]+a[2]-0.5&&a[1]<b[1]+b[3]-0.5&&b[1]<a[1]+a[3]-0.5) cross++; }
  return {anchors:A.length,smallest:q.length?+Math.min(...q.map(r=>Math.min(r[2],r[3]))).toFixed(1):null,crossing:cross}; }
/* the sources sheet: its length, its links and those of the dossier's own statements at its head */
function sheetMeasure(){
  const m=document.getElementById("modal"), s=m.querySelector(".sheet")||m, h=document.getElementById("claims-here"), ul=h?h.parentNode.querySelector("#claims-here ~ ul"):null, a=ul?[...ul.querySelectorAll("a[href]")]:[];
  return {open:m.classList.contains("on"),length:s.scrollHeight,links:m.querySelectorAll("a[href]").length,here:ul?ul.children.length:0,hereLinks:a.length,first:a[0]?{name:a[0].getAttribute("aria-label")||a[0].textContent.trim(),href:a[0].href,top:Math.round(a[0].getBoundingClientRect().top)}:null}; }
/* ---- the live block "trail" (the harness's check:selftest and check:visual; tools/post-audit/blocks.js on any build) ----
   On a page of its own at 1280 x 720, the size the audit walked: every formation's full dossier measured; the way back by real clicks and keys, with the
   camera moved off the phase's view first; the sources sheet and a link pressed with its site out of reach; every plotted position's basis counted, and
   under each headquarters' reading none of a formation it does not know. Each number below is the brief's (docs/audit-2026-12/ROADMAP.md PR 3) */
const SIZE=[1280,720], MIN_COL=200, MIN_HIT=24, PLOTTED=178, LEAVES=32,   /* 178 since 30 December 2026: Kienmayer has a place again after dark (register S19.3); 177 since 24 December 2026: no place of its own for Kutuzov at 14:30, nor for Kamensky from 12:45 to dusk; 179 until then, and 180 before Kienmayer had none after dark; the owner's word for it as it stands, 31 December 2026 (CHANGELOG.md, the release audit) */
  NONE="No source is named for this position; it is this map's plot.", READ=/^The reading for this place: \S.*\S\.$/,
  AREA=/^A reading gives this area, not the exact place: \S.*?\S\.( Another puts it elsewhere: \S.*\S\.)?$/;   /* since 24 December 2026 (the owner's word): one link for the area's reading, one more for the reading elsewhere */
function readAll(src){                                                                     /* in the page */
  const [dm,am]=src.map(s=>(0,eval)("("+s+")")), out=[];
  Object.keys(FORMATIONS).forEach(k=>{ select("f",k); dossierExpanded=true; paintDrawer(); const D=dm(), A=am(), body=document.getElementById("drawer-body"), h=body.querySelector(".src-head button"), b=body.getBoundingClientRect(), r=h?h.getBoundingClientRect():null;
    const pos=[...body.querySelectorAll(".pos-list > li")].map(li=>{ const e=li.querySelector(".pos-basis"), q=e?e.getBoundingClientRect():null; return {k:e?e.dataset.anchor:null,t:e?e.innerText.replace(/\s+/g," ").trim():null,shown:!!(q&&q.width>0&&q.height>0),links:e?e.querySelectorAll("a[href]").length:0}; });
    out.push({id:k,leaf:!!FORMATIONS[k].track,plotted:anchorList(k).filter(a=>a.p!==null).map(a=>k+"@"+a.ph),screen:D.screen,bottom:D.dayTrackBottom,tracks:D.dayTracks,column:D.narrowest,under:D.under200,anchors:A.anchors,smallest:A.smallest,crossing:A.crossing,
      head:!!(r&&r.height>0&&r.top>=b.top-0.5&&r.bottom<=b.bottom+0.5),pos:pos}); });
  return out; }
function readEyes(){                                                                       /* in the page: both readings, every hour and a half of the day */
  const out={hidden:0,known:0,bad:[]};
  ["fr","al"].forEach(v=>{ setCommandView(v);
    for(let t=T_MIN;t<=T_MAX;t+=90){ setClock(t,{instant:true,force:true,camera:false});
      Object.keys(FORMATIONS).filter(k=>FORMATIONS[k].track).forEach(k=>{ select("f",k); dossierExpanded=true; paintDrawer(); const B=document.getElementById("drawer-body"), n=B.querySelectorAll(".pos-basis,.pos-list,.dt-a,.dt-back").length, w=v+" "+fmtClock(clock)+" "+k;
        if(!readHidden(k)){ out.known++; if(B.querySelectorAll(".pos-list .pos-basis").length!==anchorList(k).filter(a=>a.p!==null).length) out.bad.push(w+": known, its positions not listed"); return; }
        out.hidden++; if(n) out.bad.push(w+": "+n+" of its places or their basis shown");
        const day=document.getElementById("dpart-day"); if(!day||day.textContent.indexOf(readUnknown())<0) out.bad.push(w+": its day does not say that the reading does not know it"); }); } });
  setCommandView("none"); return out; }
const state=()=>({clock:clock,eye:landCam.position.toArray(),target:orbitTarget.toArray(),sel:selection?selection.id:null,back:(document.querySelector("#drawer-body .dt-back")||{}).textContent||null,
  focus:(function(a){ return a&&a.closest&&a.closest(".dt-a")?"anchor":a&&a.classList&&a.classList.contains("dt-back")?"back":a?a.tagName.toLowerCase():null; })(document.activeElement)});
async function runBlock(open,o){
  const p=await open(SIZE), R={}; try{
    await p.evaluate(()=>{ window.renderFrame=function(){}; }); await p.click("#fr-close"); await p.waitForTimeout(300);
    await p.evaluate(()=>setClock(570,{instant:true,force:true}));
    R.all=await p.evaluate(readAll,[dossierMeasure.toString(),anchorMeasure.toString()]);
    R.eyes=await p.evaluate(readEyes);
    /* the way back: a clock between two minutes, an eye no phase has; an anchor clicked, another, then the button; then the same by keys */
    await p.evaluate(()=>{ setFollow(false); setClock(570.25,{instant:true,force:true,camera:false}); landCam.position.x+=31; landCam.position.y+=17; orbitTarget.x+=9; landCam.lookAt(orbitTarget); select("f","sthilaire"); dossierExpanded=true; paintDrawer(); });
    await p.waitForTimeout(200); const click=async(sel,n)=>{ const l=p.locator(sel).nth(n); await l.scrollIntoViewIfNeeded(); const q=await l.boundingBox(); await p.mouse.click(q.x+q.width/2,q.y+q.height/2); await p.waitForTimeout(150); return p.evaluate(state); };
    R.home=await p.evaluate(state); R.press=await click("#drawer-body .dt-a .dt-hit, #drawer-body .dt-a:not(:has(.dt-hit)) circle",4); R.press2=await click("#drawer-body .dt-a .dt-hit, #drawer-body .dt-a:not(:has(.dt-hit)) circle",5);
    if(R.press2.back) R.back=await click("#drawer-body .dt-back",0);
    if(await p.locator("#drawer-body .dt-a").count()>5){ await p.locator("#drawer-body .dt-a").nth(5).focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(150); R.enter=await p.evaluate(state); }
    if(R.enter&&R.enter.back){ await p.locator("#drawer-body .dt-back").focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(150); R.backKey=await p.evaluate(state); }
    /* the sources: the button at the dossier's head, the first linked work of the dossier's own statements, its site refused */
    await p.evaluate(()=>{ document.getElementById("drawer-body").scrollTop=0; }); const h=p.locator("#drawer-body .src-head button").first(); if(await h.count()) await h.click();
    await p.waitForTimeout(200); R.sheet=await p.evaluate(sheetMeasure);
    R.links=await p.evaluate(()=>[...document.querySelectorAll("#modal a[href]")].map(a=>({h:a.getAttribute("href"),n:a.getAttribute("aria-label"),t:a.target,r:a.rel})));
    if(R.sheet.hereLinks){ const c=p.context(), stop=r=>r.abort(); await c.route(/^https?:\/\//,stop);
      const w=c.waitForEvent("page",{timeout:30000}).catch(()=>null); await p.locator("#claims-here ~ ul a[href]").first().click(); const q=await w;
      R.link={opened:!!q,opener:q?await q.evaluate(()=>window.opener!==null).catch(()=>null):null}; if(q) await q.close(); await c.unroute(/^https?:\/\//,stop); R.link.sheet=await p.evaluate(()=>document.getElementById("modal").classList.contains("on")); }
    await p.keyboard.press("Escape"); await p.waitForTimeout(200); R.after=await p.evaluate(state); R.focusBack=await p.evaluate(()=>!!document.activeElement.closest(".src-head"));
    const n=R.all.reduce((a,x)=>a+x.pos.length,0); o.log("the source trail at 1280x720: "+R.all.length+" dossiers, the day-track's end "+Math.max(...R.all.map(x=>x.bottom||0))+" px of "+R.all[0].screen+", the narrowest column "+Math.min(...R.all.map(x=>x.column?x.column[0]:1e9))+
      " px, the smallest anchor "+Math.min(...R.all.map(x=>x.smallest||1e9))+" px, "+n+" positions with their basis, "+R.eyes.hidden+" dossiers withheld, "+R.links.length+" links");
    return R;
  } finally { await p.close(); } }
function judge(R){
  const f=[], N=R&&R.all||[], w="the source trail (PR 3): "; if(!N.length) return [w+"nothing measured"];
  const same=(a,b)=>JSON.stringify([a.eye,a.target,a.sel])===JSON.stringify([b.eye,b.target,b.sel]);
  N.forEach(x=>{ const q=w+x.id+": ";
    if(x.tracks!==1) f.push(q+x.tracks+" day-tracks, not one"); else if(!(x.bottom>0&&x.bottom<=x.screen)) f.push(q+"the day-track ends "+x.bottom+" px down a first screen of "+x.screen);
    if(!x.head) f.push(q+"\"How this is sourced\" is not visible as the dossier opens");
    if(!(x.column&&x.column[0]>=MIN_COL)) f.push(q+"a column of text "+JSON.stringify(x.column)+", under "+MIN_COL+" px");
    if(!x.leaf) return;
    if(!(x.anchors>0&&x.smallest>=MIN_HIT)) f.push(q+"an anchor "+x.smallest+" px to press, under "+MIN_HIT); if(x.crossing) f.push(q+x.crossing+" pairs of anchors cross");
    if(JSON.stringify(x.pos.map(y=>y.k))!==JSON.stringify(x.plotted)) f.push(q+"the positions listed are not its plotted ones: "+x.pos.map(y=>y.k).join(" "));
    x.pos.forEach(y=>{ const m=AREA.exec(y.t||""); if(!y.shown||!(y.t===NONE&&!y.links||READ.test(y.t||"")&&y.links||m&&y.links>=(m[1]?2:1))) f.push(q+y.k+" shows none of the three basis sentences: "+JSON.stringify(y.t)); }); });
  const S3=[y=>y.t===NONE,y=>READ.test(y.t||""),y=>AREA.test(y.t||"")].map(t=>N.reduce((a,x)=>a+(x.leaf?x.pos.filter(t).length:0),0)); if(S3.some(c=>!c)) f.push(w+"a basis sentence never met: "+S3.join(", ")+" (none, a place, an area)");
  const L=N.filter(x=>x.leaf), n=L.reduce((a,x)=>a+x.pos.length,0); if(L.length!==LEAVES||n!==PLOTTED) f.push(w+n+" plotted positions over "+L.length+" formations with their basis, not "+PLOTTED+" over "+LEAVES);
  const E=R.eyes||{}; if(!(E.hidden>0&&E.known>0)) f.push(w+"no formation withheld or none known under a reading: "+E.hidden+", "+E.known); (E.bad||[]).slice(0,12).forEach(x=>f.push(w+x));
  const H=R.home, at="Back to 09:30";
  [["a click",R.press],["a second",R.press2],["Enter",R.enter]].forEach(([k,s])=>{ if(!s||s.clock===H.clock) f.push(w+k+" on an anchor did not move the clock"); else { if(s.back!==at) f.push(w+"after "+k+" on an anchor the way back reads "+JSON.stringify(s.back)); if(!same(s,H)) f.push(w+k+" on an anchor moved the camera or the selection"); } });
  [["by a click",R.back],["by a key",R.backKey]].forEach(([k,s])=>{ if(!s) f.push(w+"no way back to press "+k); else { if(s.clock!==H.clock) f.push(w+"the way back "+k+" gives "+s.clock+", not "+H.clock); if(!same(s,H)) f.push(w+"the way back "+k+" moved the camera or the selection"); if(s.back!==null) f.push(w+"the way back is still offered after it is taken "+k); if(s.focus!=="anchor") f.push(w+"after the way back "+k+" the focus is on "+s.focus); } });
  const S=R.sheet||{}; if(!S.open||!S.hereLinks) f.push(w+"the sources sheet has no link at the dossier's statements: "+JSON.stringify(S));
  const K=R.links||[], by={}; K.forEach(a=>{ if(!/^https:\/\//.test(a.h)||a.t!=="_blank"||a.r!=="noopener noreferrer"||!/opens in a new tab$/.test(a.n||"")) f.push(w+"a link out of rule: "+JSON.stringify(a)); (by[a.n]=by[a.n]||new Set()).add(a.h); });
  Object.keys(by).forEach(k=>{ if(by[k].size>1) f.push(w+"one name for "+by[k].size+" addresses: "+k); });
  if(!R.link||!R.link.opened||R.link.opener!==false||!R.link.sheet) f.push(w+"a link pressed with its site out of reach: "+JSON.stringify(R.link||null));
  const A=R.after; if(!A||A.clock!==H.clock||!same(A,H)||!R.focusBack) f.push(w+"closing the sources did not return to the same clock, camera, selection and button: "+JSON.stringify([A,R.focusBack]));
  return f; }
module.exports={dossierMeasure,anchorMeasure,sheetMeasure,runBlock,judge,NONE,READ,AREA,PLOTTED};

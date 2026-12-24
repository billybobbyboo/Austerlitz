/* The December 2026 roadmap's PR 4 (docs/audit-2026-12/ROADMAP.md; MA-16, MA-32; the owner's decision D4): the paper map framed on the battle, read from
   the page and from the picture. The harness's live block "paperframe" (check:selftest and check:visual; its own judge, below) and
   tools/post-audit/blocks.js (any build); its readers also serve the live block "ux5", the harness's paper cases and tools/post-audit/paper-frame.js.
   - entered: on a fresh page at 1600 x 900, 1366 x 768 and 1280 x 720 (check:selftest: 1280 x 720), the card closed, the paper map entered by real clicks
     and the clock brought to 09:30 by the rail's keys (the live block "ux5" enters at 09:30): every formation at every quarter hour and the twelve villages against the neatline, the neatline
     against the free rectangle for that ground, the scale against the whole sheet's fit;
   - outside: the screen outside the neatline, from the picture;
   - hours: the map framed afresh at every full hour of the day and at 08:45 and 09:30: the names as laid out, the cartouche;
   - sheet: the real wheel turned out to the zoom's limit, the whole sheet inside the free map, then the Overview's button by a real click;
   - drag: a real drag, after which the plate stands down and the map is drawn past the neatline it had, from the picture;
   - phone: a phone's page at 390 x 844 by taps, the map in its free rectangle.
   The WebGL draw is skipped but where a picture is read (software drawing takes seconds a frame); the app's own input, camera and layout run as always. */
"use strict";
/* in the page. The formations and the twelve villages against the frame, at every quarter hour of the day, from the data themselves (posAtClock, FEATURES,
   VILLAGES), never from the app's own frame: whatever lies beyond the neatline's inner side (without a neatline, the free rectangle the map is framed in) is
   named with its hour. free: the largest free rectangle for that ground (every formation's position at every minute of the day, and the twelve), which the
   neatline must stand round; whole: the free rectangle for the whole modelled ground, and wppWhole the scale that fits it there, the framing until PR 4, so
   that times (wppWhole over the scale drawn) says how much larger the battle is drawn. */
function frameRead(){
  if(mode!=="staff") return {paper:false};
  mlLayout();
  function shownBox(id){ var e=document.getElementById(id); if(!e||e.hidden||getComputedStyle(e).display==="none") return null; var r=e.getBoundingClientRect(); return r.width>0?[r.left,r.top,r.right,r.bottom]:null; }
  var nb=shownBox("neatline"), E=MAPCAM.east, N=MAPCAM.north, TW=["Sokolnitz","Telnitz","Augezd","Blasowitz","Kobelnitz","Puntowitz","Austerlitz","Pratzen village","Krzenowitz","Holubitz","Krug","Girzikowitz"], V={};
  FEATURES.forEach(function(f){ if(f.kind==="village"||f.kind==="town") V[f.name]=f.p; }); VILLAGES.forEach(function(v){ if(!V[v[0]]) V[v[0]]=[v[1],v[2]]; });
  function ext(P){ var a0=1e9,a1=-1e9,b0=1e9,b1=-1e9; P.forEach(function(q){ var a=q[0]*E.x+q[1]*E.z, b=q[0]*N.x+q[1]*N.z; a0=Math.min(a0,a); a1=Math.max(a1,a); b0=Math.min(b0,b); b1=Math.max(b1,b); }); return [a1-a0,b1-b0]; }
  function there(id,t){ return FORMATIONS[id].track&&!goneAt(id,t)&&!notYetAt(id,t)?posAtClock(id,t):null; }
  var day=[], id, t; for(id in FORMATIONS) for(t=T_MIN;t<=T_MAX;t++){ var d=there(id,t); if(d) day.push(W(d[0],d[1])); } TW.forEach(function(v){ if(V[v]) day.push(W(V[v][0],V[v][1])); });
  var free=MAPCAM.freeRect(ext(day)), whole=MAPCAM.freeRect(ext(MAPCAM.field)), we=ext(MAPCAM.field), wppWhole=Math.max(we[0]/(whole[2]-whole[0]),we[1]/(whole[3]-whole[1]));
  var R=nb?[nb[0]+5,nb[1]+5,nb[2]-5,nb[3]-5]:MAPCAM.frame?MAPCAM.frame().rect:whole, bad={}, n=0;
  /* and under a panel of the interface as the page draws it (measure.js unobstructed()'s list) */
  var cov={}, P=[]; [".rail",".dispatch",".legend",".timebar",".tools","#viewmode","#firstrun",".drawer","#tourbar","#selchip","#layerpop","#vsbadge"].forEach(function(q){ document.querySelectorAll(q).forEach(function(e){
    var c=getComputedStyle(e); if(e.hidden||c.display==="none"||c.visibility==="hidden"||+c.opacity<0.05||(e.classList.contains("rail")&&document.body.classList.contains("rail-hidden"))||(e.classList.contains("drawer")&&!e.classList.contains("on"))) return;
    var r=e.getBoundingClientRect(); if(r.width>0&&r.height>0) P.push([r.left,r.top,r.right,r.bottom]); }); });
  function test(p,name,at){ var w=W(p[0],p[1]), s=MAPCAM.toScreen(w[0],w[1]); n++; if(!(s[0]>=R[0]&&s[1]>=R[1]&&s[0]<=R[2]&&s[1]<=R[3])) (bad[name]=bad[name]||[]).push(at);
    if(P.some(function(q){ return s[0]>=q[0]&&s[0]<=q[2]&&s[1]>=q[1]&&s[1]<=q[3]; })) cov[name]=1; }
  for(t=T_MIN;t<=T_MAX;t+=15) for(id in FORMATIONS){ var p=there(id,t); if(p) test(p,id,fmtClock(t)); }
  TW.forEach(function(v){ if(!V[v]) (bad[v]=bad[v]||[]).push("no place"); else test(V[v],v,"place"); });
  var out=Object.keys(bad).map(function(k){ return k+" "+bad[k][0]+(bad[k].length>1?"-"+bad[k][bad[k].length-1]+" ("+bad[k].length+")":""); });
  return {paper:true, wpp:+MAPCAM.state().wpp.toFixed(5), wppWhole:+wppWhole.toFixed(5), times:+(wppWhole/MAPCAM.state().wpp).toFixed(3), max:MAPCAM.limits.max,
    free:free.slice(), whole:whole.slice(), neatline:nb, tested:n, out:out, covered:Object.keys(cov)};
}
/* in the page. The names as drawn now: whether the Pratzen Heights and the Goldbach are lettered, and each village's name the map shows more than once, a
   label that is only the name, or the name and a note after a dash, whoever draws it (the base lettering, the layer's places, the objectives) */
function namesRead(){
  if(mode!=="staff") return {};
  var TW=["Sokolnitz","Telnitz","Augezd","Blasowitz","Kobelnitz","Puntowitz","Austerlitz","Pratzen village","Krzenowitz","Holubitz","Krug","Girzikowitz"];
  var L=[]; document.querySelectorAll("#paperletters .pl-name").forEach(function(e){ var c=getComputedStyle(e); if(e.hidden||c.display==="none"||c.visibility==="hidden") return; L.push({by:"base",s:e.textContent.trim()}); });
  for(var k in ML.items){ var it=ML.items[k]; if(it.eFrame===ML.frame&&it.state==="on"&&it.cat!=="counter") L.push({by:k,s:it.el.textContent.trim()}); }
  function named(v){ return L.filter(function(x){ return x.s===v||x.s.indexOf(v+" \u2014")===0; }); }
  var twice=TW.concat(["Pratzen Heights","Goldbach stream"]).filter(function(v){ return named(v).length>1; }).map(function(v){ return v+": "+named(v).map(function(x){ return x.by; }).join(" + "); });
  return {heights:named("Pratzen Heights").length>0, goldbach:named("Goldbach stream").length>0, twice:twice, labels:L};
}
/* in the page. The base lettering's names a leader line of the layer runs through, by the boxes and the lines as drawn (see STRUCK) */
function struckRead(){
  var L=[], out=[]; document.querySelectorAll("#maplayer .ml-lines path").forEach(function(p){ var m=/^M(\S+) (\S+)L(\S+) (\S+)$/.exec(p.getAttribute("d")); if(m) L.push(m.slice(1).map(Number)); });
  document.querySelectorAll("#paperletters .pl-name").forEach(function(e){ var c=getComputedStyle(e), b=e.getBoundingClientRect(); if(e.hidden||c.display==="none"||c.visibility==="hidden") return;
    if(L.some(function(q){ for(var i=0;i<=200;i++){ var x=q[0]+(q[2]-q[0])*i/200, y=q[1]+(q[3]-q[1])*i/200; if(x>b.left&&x<b.right&&y>b.top&&y<b.bottom) return true; } return false; })) out.push(e.textContent.trim()); });
  return {lines:L.length, struck:out};
}
/* in the page. The map framed afresh at each hour (a new layout, nothing kept from the hour before), the names and the plate as drawn: src, the readers' own text */
function hoursRead(src){
  var plateRead=eval("("+src.plate+")"), namesRead=eval("("+src.names+")"), struckRead=eval("("+src.struck+")"), keep=clock, out=[];
  src.at.forEach(function(t){ setClock(t,{instant:true,force:true,camera:false}); for(var i=0;tween&&i<4;i++) tween(performance.now()+1e7);
    MAPCAM.frameField(true); updateVisibility(); mlReset("an hour of the live block"); var r=plateRead(src.twelve), n=namesRead();
    out.push({t:t, at:fmtClock(t), twelve:r.twelveDrawn, missing:r.twelve.filter(function(x){ return !x.drawn; }).map(function(x){ return x.name; }), heights:n.heights, goldbach:n.goldbach, twice:n.twice, struck:struckRead().struck,
      counters:r.counters, outside:r.itemsOutside, dropped:r.dropped, cartouche:r.cartouche, words:JSON.stringify(r.cartWords)===JSON.stringify(r.cartWant), wpp:MAPCAM.state().wpp}); });
  setClock(keep,{instant:true,force:true,camera:false}); MAPCAM.frameField(true); updateVisibility(); mlReset("an hour of the live block"); mlLayout();
  return out;
}
/* the clock to minute t by the time rail's own keys, the fewest presses: Home and PageDown to a phase's start, then Shift and the arrows (an hour) and the
   arrows (ten minutes), either way. The caller reads the clock it returns (a minute no such path reaches is left at the start of the day) */
async function railTo(page,t){
  const T=await page.evaluate(()=>PHASES.map(p=>p.t0)); let best=null;
  T.forEach((c,i)=>{ const d=t-c; if(d%10) return; const h=Math.round(d/60), m=(d-h*60)/10, n=i+Math.abs(h)+Math.abs(m); if(!best||n<best.n) best={n,i,h,m}; });
  await page.focus("#timerail"); await page.keyboard.press("Home"); if(!best) return page.evaluate(()=>clock);
  for(let i=0;i<best.i;i++) await page.keyboard.press("PageDown");
  for(let i=0;i<Math.abs(best.h);i++) await page.keyboard.press(best.h>0?"Shift+ArrowRight":"Shift+ArrowLeft");
  for(let i=0;i<Math.abs(best.m);i++) await page.keyboard.press(best.m>0?"ArrowRight":"ArrowLeft");
  await page.evaluate(()=>{ if(document.activeElement) document.activeElement.blur(); AUSTERLITZ_DEBUG.settle(2); });
  return page.evaluate(()=>clock);
}
async function leavePaper(page,phone){
  if(phone) for(const q of ["#menubtn","#layersbtn",'.mode-btn[data-m="terrain"]',"#layerclose"]){ await page.tap(q,{timeout:120000}); await page.evaluate(()=>AUSTERLITZ_DEBUG.settle(4)); }
  else { await page.click("#layersbtn",{timeout:120000}); await page.click('.mode-btn[data-m="terrain"]',{timeout:120000}); await page.keyboard.press("Escape"); await page.mouse.move(2,2); }
  await page.evaluate(()=>AUSTERLITZ_DEBUG.settle(2));
}
/* from the picture: the page photographed twice with every panel of the interface, the neatline and the cartouche hidden, as it stands (the canvas, the map
   layer and the base lettering) and with nothing in the scene but one plain sheet of the surround's own material over the whole screen, and no lettering; outside the neatline's outer edge (without a neatline,
   outside the free rectangle) the two must be the same picture. share: the pixels that differ by more than TOL of 255 in any channel, of those outside; max: the largest
   difference there; at: the box they lie in. The panels the map was framed among are held while they are hidden (a panel that goes gives the map room, and it
   would be framed again, decision 238); a neatline that moved all the same is an error. A phone's page has no neatline and is not asked */
const TOL=3;
const HIDE="body>*:not(#stage):not(#map-main):not(#paperletters):not(script){visibility:hidden!important}";
async function outsidePicture(page,held){   /* held: a box to read outside of, once no neatline stands (the drag, below) */
  const box=held||await page.evaluate(()=>{ const e=document.getElementById("neatline"); if(e&&!e.hidden&&getComputedStyle(e).display!=="none"){ const r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; }
    return null; });
  if(!box) return null;
  await page.evaluate(h=>{ const P=mlPanels(), s=document.createElement("style"); window.__pfpanels=mlPanels; mlPanels=function(){ return P.map(q=>q.slice()); }; s.id="__pfhide"; s.textContent=h; document.head.appendChild(s); requestRender(3); AUSTERLITZ_DEBUG.settle(3); },HIDE);
  const A=(await page.screenshot({timeout:120000})).toString("base64");
  await page.evaluate(()=>{ const K=window.__pfkeep=[]; scene.traverse(o=>{ if(o.isMesh||o.isLine||o.isPoints||o.isSprite){ K.push([o,o.layers.mask]); o.layers.mask=0; } });
    const g=new THREE.PlaneGeometry(4000,4000); g.rotateX(-Math.PI/2); const m=window.__pfsheet=new THREE.Mesh(g,PLATE.surr.mat); m.frustumCulled=false; scene.add(m);
    document.getElementById("__pfhide").textContent+=" #maplayer,#paperletters{visibility:hidden!important} #maplayer *,#paperletters *{visibility:hidden!important}"; requestRender(3); AUSTERLITZ_DEBUG.settle(3); });
  const B=(await page.screenshot({timeout:120000})).toString("base64");
  const box2=held||await page.evaluate(()=>{ const r=document.getElementById("neatline").getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; });
  if(box2.some((v,i)=>Math.abs(v-box[i])>0.5)) throw new Error("the neatline moved while the picture was taken: "+box+" to "+box2);
  await page.evaluate(()=>{ mlPanels=window.__pfpanels; scene.remove(window.__pfsheet); window.__pfsheet.geometry.dispose(); window.__pfkeep.forEach(q=>{ q[0].layers.mask=q[1]; }); window.__pfkeep=null; document.getElementById("__pfhide").remove(); requestRender(3); AUSTERLITZ_DEBUG.settle(3); });
  return page.evaluate(async([A,B,box,TOL])=>{ const px=async b=>{ const im=new Image(); im.src="data:image/png;base64,"+b; await im.decode(); const c=document.createElement("canvas"); c.width=im.width; c.height=im.height; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); return x.getImageData(0,0,c.width,c.height); };
    const a=await px(A), b=await px(B), k=a.width/innerWidth; let n=0,d=0,m=0,X=[1e9,1e9,-1,-1];
    for(let y=0;y<a.height;y++) for(let x=0;x<a.width;x++){ const cx=(x+0.5)/k, cy=(y+0.5)/k; if(cx>=box[0]&&cx<=box[2]&&cy>=box[1]&&cy<=box[3]) continue; n++; const i=4*(y*a.width+x);
      const v=Math.max(Math.abs(a.data[i]-b.data[i]),Math.abs(a.data[i+1]-b.data[i+1]),Math.abs(a.data[i+2]-b.data[i+2])); if(v>m) m=v; if(v>TOL){ d++; X=[Math.min(X[0],x),Math.min(X[1],y),Math.max(X[2],x),Math.max(X[3],y)]; } }
    return {share:+(d/n).toFixed(5), px:d, of:n, max:m, at:d?X:null}; },[A,B,box,TOL]);
}
/* from the picture: at each corner of the modelled ground (screen points C), the sheet drawn 6% of the way in, against the plain surround 4% of the way out; true where */
/* they differ by more than TOL */
async function sheetPicture(page,C){
  const mx=(C[0][0]+C[2][0])/2, my=(C[0][1]+C[2][1])/2, at=C.map(c=>[[c[0]+(mx-c[0])*0.06,c[1]+(my-c[1])*0.06],[c[0]-(mx-c[0])*0.04,c[1]-(my-c[1])*0.04]]);
  await page.evaluate(h=>{ const s=document.createElement("style"); s.id="__pfhide"; s.textContent=h+" #map-main,#map-main *,#paperletters *{visibility:hidden!important}"; document.head.appendChild(s); },HIDE);
  const A=(await page.screenshot({timeout:120000})).toString("base64"); await page.evaluate(()=>document.getElementById("__pfhide").remove());
  return page.evaluate(async([A,at,TOL])=>{ const im=new Image(); im.src="data:image/png;base64,"+A; await im.decode(); const c=document.createElement("canvas"); c.width=im.width; c.height=im.height; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0);
    const px=q=>{ const d=x.getImageData(Math.round(q[0]*im.width/innerWidth)-2,Math.round(q[1]*im.width/innerWidth)-2,5,5).data, m=[0,0,0]; for(let i=0;i<d.length;i++) if(i%4<3) m[i%4]+=d[i]/25; return m; };
    return at.map(q=>{ const a=px(q[0]), b=px(q[1]); return Math.max(...a.map((v,i)=>Math.abs(v-b[i])))>TOL; }); },[A,at,TOL]);
}
/* ---- the live block ---- */
const draws=(p,on)=>p.evaluate(v=>{ if(!window.__pfr){ window.__pfr=renderer.render; renderer.render=function(){ if(window.__pfd) return window.__pfr.apply(renderer,arguments); }; } window.__pfd=v; if(v) requestRender(4); },on);
const HOURS=[240,300,360,420,480,525,540,570,600,660,720,780,840,900,960,1020,1080];
/* MEAN: the owner's bars for the villages named over 08:45, 09:30, 13:00 and 16:00; TODAY: the count at each of those hours before PR 4 (d94d273c...), under which none may fall */
const MEAN={"1600x900":8,"1280x720":6}, TODAY={"1600x900":{525:5,570:8,780:6,960:6},"1366x768":{525:3,570:5,780:3,960:5},"1280x720":{525:3,570:7,780:3,960:2}};   /* before PR 4: the higher of two builds measured, df7e253 and a53d489 */
async function runBlock(open,o){
  o=o||{}; const X=require("./ux5.js"), log=o.log||(()=>{}), out={desk:[], phone:null}, stale=async(p,n)=>p.evaluate(k=>AUSTERLITZ_DEBUG.settle(k),n);
  for(const vp of o.selftestOnly?[[1280,720]]:[[1600,900],[1366,768],[1280,720]]){ const p=await open(vp,null), R={vp:vp.join("x")};
    try{ await draws(p,false); await stale(p,6); await X.closeCard(p,false); await X.enterPaper(p,false); await X.toClock(p,570);
      R.clock=await p.evaluate(()=>clock); R.frame=await p.evaluate(frameRead); R.cartouche=(await p.evaluate(X.plateRead,X.TWELVE)).cartouche;
      await draws(p,true); await stale(p,6); R.outside=await outsidePicture(p); await draws(p,false);
      R.hours=await p.evaluate(hoursRead,{plate:X.plateRead.toString(),names:namesRead.toString(),struck:struckRead.toString(),twelve:X.TWELVE,at:HOURS});
      const s0=await p.evaluate(()=>MAPCAM.state()), c=await p.evaluate(()=>{ const r=MAPCAM.freeRect(); return [(r[0]+r[2])/2,(r[1]+r[3])/2]; });
      await p.mouse.move(c[0],c[1]); for(let i=0,w=0;i<60;i++){ await p.mouse.wheel(0,240); const n=await p.evaluate(()=>MAPCAM.state().wpp); if(n===w) break; w=n; }
      await p.mouse.move(2,2); await stale(p,6);
      R.sheet=await p.evaluate(()=>{ const f=MAPCAM.freeRect(), C=MAPCAM.field.map(q=>MAPCAM.toScreen(q[0],q[1])), e=document.getElementById("neatline"); mlLayout();
        return {wpp:MAPCAM.state().wpp, max:MAPCAM.limits.max, whole:C.every(q=>q[0]>=f[0]&&q[1]>=f[1]&&q[0]<=f[2]&&q[1]<=f[3]), corners:C, neatline:!!(e&&!e.hidden), framed:MAPCAM.framed()}; });
      await draws(p,true); await stale(p,6); R.sheet.drawn=await sheetPicture(p,R.sheet.corners); await draws(p,false);
      await p.click('.van-btn[data-v="plan"]',{timeout:120000}); await p.mouse.move(2,2); await stale(p,60); await p.waitForTimeout(1000); await stale(p,10);
      const s1=await p.evaluate(()=>MAPCAM.state()), b=await p.evaluate(()=>{ mlLayout(); const e=document.getElementById("neatline"); return {neatline:!!(e&&!e.hidden), framed:MAPCAM.framed()}; });
      R.back=Object.assign(b,{same:Math.abs(s1.x-s0.x)<1e-3&&Math.abs(s1.z-s0.z)<1e-3&&Math.abs(s1.wpp-s0.wpp)<1e-6});
      /* a real drag: the plate stands down and the sheet is whole again, drawn past the neatline it had */
      const nb=await p.evaluate(()=>{ const r=document.getElementById("neatline").getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; });
      await p.mouse.move(c[0],c[1]); await p.mouse.down(); for(let i=1;i<=8;i++) await p.mouse.move(c[0]+15*i,c[1]+10*i); await p.mouse.up(); await p.mouse.move(2,2); await stale(p,6);
      R.drag=await p.evaluate(()=>{ mlLayout(); const e=document.getElementById("neatline"); return {neatline:!!(e&&!e.hidden), framed:MAPCAM.framed()}; });
      await draws(p,true); await stale(p,6); R.drag.past=await outsidePicture(p,nb); await draws(p,false);
      out.desk.push(R); const H=R.hours, m=f=>Math.min(...H.map(f))+"-"+Math.max(...H.map(f));
      log("  paperframe "+R.vp+": "+R.frame.tested+" places, "+(R.frame.out.length+R.frame.covered.length)+" beyond the frame, "+R.frame.times+" times the whole sheet's fit"+(R.outside?", drawn outside "+R.outside.px+" px":"")+
        "; of the twelve "+m(x=>x.twelve)+" over "+H.length+" hours, a line through "+H.reduce((a,x)=>a+x.struck.length,0)+" names; the whole sheet in reach "+R.sheet.whole+", back "+R.back.same+"; dragged, drawn past the frame it had: "+Math.round(100*R.drag.past.share)+"% of the screen there");
    } finally { const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); } }
  const q=await open([390,844],"ios");
  try{ await draws(q,false); await stale(q,6); await X.closeCard(q,true); await X.enterPaper(q,true); await X.toClock(q,570); out.phone=await q.evaluate(frameRead); out.phone.clock=await q.evaluate(()=>clock); out.phone.names=await q.evaluate(struckRead);
    log("  paperframe phone 390x844: "+out.phone.tested+" places, "+out.phone.out.length+" beyond the free rectangle, "+out.phone.times+" times the whole sheet's fit; names a leader runs through: "+(out.phone.names.struck.join(", ")||"none"));
  } finally { const cx=q.context(); await q.close(); await cx.close().catch(()=>{}); }
  return out;
}
/* SCALE: the owner's bar for the frame, the battle at least this many times larger than the whole modelled ground's fit in the same window (decision D4's roadmap entry) */
const SCALE=1.5;
/* STRUCK: the share of the base lettering's names, over the hours, that a leader line of the layer may run through. A name moves clear of the lines where it finds room (app.js
   plateClear); measured over 17 hours: 5%, 11% and 25% at the three sizes, 18%, 22% and 36% without that, and 40%, 60% and 58% before PR 4 */
const STRUCK=0.30;
/* PAST: after a drag, at least this share of the screen outside the neatline that stood must show the map again (none of it while the map stayed cut) */
const PAST=0.2;
/* the judge: each of PR 4's five parts has its own lines here, set apart so that a part taken out takes its own lines with it and no others */
function judge(R,so){
  const f=[], D=R&&R.desk||[], w0="the paper map's frame (PR 4) "; if(D.length!==(so?1:3)) f.push(w0+D.length+" sizes measured, not "+(so?1:3));
  D.forEach(r=>{ const w=w0+"at "+r.vp+": ", F=r.frame||{}, H=r.hours||[], hs=(k,t)=>H.filter(k).map(x=>x.at).join(", ")+" "+t;
    if(r.clock!==570||!F.paper) f.push(w+"not on the paper map at 09:30 ("+r.clock+")");
    if(!(F.tested>1500)) f.push(w+F.tested+" places tested, not every formation's at every quarter hour");
    if(H.length!==HOURS.length) f.push(w+H.length+" hours read, not "+HOURS.length);
    /* part 1, the frame */
    if((F.out||["?"]).length) f.push(w+"beyond the neatline: "+(F.out||["?"]).slice(0,6).join("; "));
    const n=F.neatline, e=F.free; if(!n||!e||[e[0]-7,e[1]-7,e[2]+7,e[3]+7].some((v,i)=>Math.abs(v-n[i])>1)) f.push(w+"the neatline "+JSON.stringify(n)+" not 7 px round the free rectangle for the battle's ground "+JSON.stringify(e));
    if(!(F.times>=SCALE)) f.push(w+"the battle drawn "+F.times+" times the whole sheet's fit, under "+SCALE);
    const T=TODAY[r.vp]||{}, Q=H.filter(x=>T[x.t]!==undefined), mean=Q.reduce((a,x)=>a+x.twelve,0)/Q.length;
    if(Q.length!==4||Q.some(x=>x.twelve<T[x.t])) f.push(w+"fewer of the twelve villages named than before PR 4: "+Q.filter(x=>x.twelve<T[x.t]).map(x=>x.at+" "+x.twelve+" of "+T[x.t]).join(", "));
    if(MEAN[r.vp]&&!(mean>=MEAN[r.vp])) f.push(w+"over the four hours "+mean.toFixed(2)+" of the twelve named, under "+MEAN[r.vp]);
    if((F.covered||["?"]).length) f.push(w+"under a panel: "+(F.covered||["?"]).slice(0,6).join(", "));
    if(H.some(x=>Math.abs(x.wpp-F.wpp)>1e-4)) f.push(w+"the frame changes with the hour: "+hs(x=>Math.abs(x.wpp-F.wpp)>1e-4,""));
    /* part 2, the cut at the neatline: from the picture, as entered, zoomed out and dragged */
    if(!r.outside||r.outside.px) f.push(w+"drawn outside the neatline, from the picture: "+JSON.stringify(r.outside));
    if(!(r.sheet&&r.sheet.drawn)||r.sheet.drawn.some(x=>!x)) f.push(w+"zoomed out, a corner of the sheet not drawn: "+JSON.stringify(r.sheet&&r.sheet.drawn));
    if(!(r.drag&&r.drag.past&&r.drag.past.share>=PAST)) f.push(w+"dragged by the mouse, the sheet still cut at the neatline it had: "+JSON.stringify(r.drag));
    if(!r.cartouche||H.some(x=>!x.cartouche||!x.words)) f.push(w+"no cartouche, or not the moment's words, at "+hs(x=>!x.cartouche||!x.words,"(or as entered)"));
    if(H.some(x=>x.outside.length)) f.push(w+"items of the layer beyond the neatline: "+hs(x=>x.outside.length,""));
    /* part 3, the heights and the stream, and the names clear of the leader lines */
    if(H.some(x=>!(x.t%60)&&!x.heights)) f.push(w+"the Pratzen Heights not lettered at "+hs(x=>!(x.t%60)&&!x.heights,""));
    if(H.some(x=>!(x.t%60)&&!x.goldbach)) f.push(w+"the Goldbach not lettered at "+hs(x=>!(x.t%60)&&!x.goldbach,""));
    const K=H.reduce((a,x)=>a+(x.struck||[]).length,0), A=H.reduce((a,x)=>a+x.twelve+(x.heights?1:0)+(x.goldbach?1:0),0);
    if(H.some(x=>!x.struck)||!(K<=STRUCK*A)) f.push(w+"a leader line runs through "+K+" of the "+A+" names over the hours, more than "+100*STRUCK+"%");
    const S=r.sheet||{}, B=r.back||{}, G=r.drag||{}; if(!S.whole||S.neatline||S.framed) f.push(w+"zoomed out by the wheel to its limit the whole sheet is not in the free map, or the plate still stands: "+JSON.stringify(S));
    if(!B.same||!B.neatline||!B.framed) f.push(w+"the Overview's button did not bring the frame back: "+JSON.stringify(B));
    if(G.neatline!==false||G.framed!==false) f.push(w+"dragged by the mouse, the plate still stands: "+JSON.stringify(G));
    /* part 4, one name for one village */
    if(H.some(x=>x.twice.length)) f.push(w+"named twice: "+H.filter(x=>x.twice.length).map(x=>x.at+" "+x.twice.join(", ")).join("; "));
  });
  const P=R&&R.phone; if(!P||!P.paper||P.clock!==570) f.push(w0+"on a phone: the paper map not entered by its taps");
  else { if(!(P.tested>1500)||P.out.length||P.covered.length) f.push(w0+"on a phone: beyond the free rectangle or under a panel: "+P.out.concat(P.covered).slice(0,6).join("; "));
    /* part 5, the phone's frame */
    if(!P.names||!(P.names.lines>0)||P.names.struck.length) f.push(w0+"on a phone: a name a leader line runs through: "+JSON.stringify(P.names));
    if(!(P.times>=1.15)) f.push(w0+"on a phone: drawn "+P.times+" times the whole sheet's fit, under 1.15");
  }
  return f;
}
module.exports={frameRead, namesRead, struckRead, hoursRead, railTo, leavePaper, outsidePicture, runBlock, judge, TOL, SCALE};

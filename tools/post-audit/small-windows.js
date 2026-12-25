#!/usr/bin/env node
/* The December 2026 roadmap's PR 5 (docs/audit-2026-12/ROADMAP.md; MA-19, MA-20; UA-07, UA-14): small windows and phones, measured on any build by real
   clicks and taps.
   windows   at each window (800 x 450, 1024 x 600; 1024 x 768 beside them, outside the range), Study at 09:00: the card closed by "Explore on my own", the
             clock set by a press on the time rail; the map's share of the window (landFreeRect, the largest clear rectangle, over the window: the
             audit's measure, docs/audit-2026-12/evidence/walk-scripts/j3.js), the harness's unobstructed share (every uncovered pixel), each feature's
             presses (tools/visual/phone-measure.js reach), the text cut off and the panels that overlap; then the same with the sheet open, in Watch,
             Clean, on the paper map, with a dossier, the Layers, the Panels and the tour open.
   cover     on a phone's page (iPhone 13's emulation, density 2, as the audit's j12.js) of 390 x 844 and 844 x 390, on the Landscape with counters and
             on the paper map, at 04:00, 09:00 and 16:00, the glide finished: the share of the free map under the counters and their name plates (a grid
             of 2 px, j12.js's own), and under every item of the layer; the counters drawn, those named, and each full event label.
   node tools/post-audit/small-windows.js <out-dir> <label>=<build.html> [...] [--only windows|cover] [--windows 800x450,...] [--phones 390x844,...] [--maps hybrid,staff] [--no-states] [--fast] [--no-shots]
   Measurement only. */
"use strict";
const fs=require("fs"), path=require("path"), cp=require("child_process");
const L4=require("../ux-step4/lib.js"), { devices } = require("playwright"), TR=L4.TR;
const PH=fs.readFileSync(path.join(L4.ROOT,"tools","visual","phone-measure.js"),"utf8");
const argv=process.argv.slice(2), take=f=>{ const i=argv.indexOf(f); if(i<0) return null; const v=argv[i+1]; argv.splice(i,2); return v; }, flag=f=>{ const i=argv.indexOf(f); if(i<0) return false; argv.splice(i,1); return true; };
const ONLY=take("--only"), NOSHOT=flag("--no-shots"), STATES=!flag("--no-states"), FAST=flag("--fast");   /* --fast: density 1 and few frames a state, the scene not drawn, for the layout alone (the boxes do not depend on either) */
const szs=(d,f)=>{ const v=take(f); return v?v.split(",").map(q=>q.split("x").map(Number)):d; };
const WINDOWS=szs([[800,450],[1024,600],[1024,768]],"--windows"), PHONES=szs([[390,844],[844,390]],"--phones"), MAPS=(take("--maps")||"hybrid,staff").split(","), HOURS=[[0,240],[3,540],[8,960]];
const hm=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.round(t%60)).padStart(2,"0");
async function open(b,html,ctxo){ TR.checkIntegrity(html); const cx=await b.newContext(ctxo), p=await cx.newPage(); p.setDefaultTimeout(120000);
  p.__errs=[]; p.on("pageerror",e=>p.__errs.push(e.message)); p.on("console",m=>{ if(m.type()==="error"||m.type()==="warning") p.__errs.push(m.text()); });
  await TR.routeThree(p); await p.goto("file://"+path.resolve(html)+"?harness=1",{waitUntil:"commit",timeout:180000}); await TR.waitBoot(p,240000);
  await p.evaluate(()=>document.fonts.ready); await p.evaluate(L4.MEASURE); await p.evaluate(PH);
  await p.addStyleTag({content:"*,*::before,*::after{transition:none!important;animation:none!important}"}); if(FAST) await p.evaluate(()=>{ renderer.render=function(sc,cam){ sc.updateMatrixWorld(); if(cam.parent===null) cam.updateMatrixWorld(); }; }); await L4.settle(p,FAST?2:20); return p; }
const share=p=>p.evaluate(()=>{ var f=landFreeRect(); if(mode==="staff"&&MAPCAM.freeRect) f=MAPCAM.freeRect();
  return {free:f.map(Math.round), share:+((f[2]-f[0])*(f[3]-f[1])/(innerWidth*innerHeight)).toFixed(4), unobstructed:window.__aus.unobstructed()}; });
const reach=p=>p.evaluate(()=>{ var s=window.__ph.summary(), o={}; Object.keys(s.reach).forEach(function(k){ o[k]={depth:s.reach[k].depth, state:s.reach[k].state, via:s.reach[k].via||null}; });
  return {reach:o, cut:s.cut, overlaps:s.overlaps, panels:s.panels, small:s.small, under24:s.fail2_5_8, covered:s.covered, outside:s.outside}; });
/* j12.js's measure: a grid of 2 px over the free map, a point covered when it lies in the box of an item drawn; counters: the .mlc items */
const cover=p=>p.evaluate(()=>{ var f=mode==="staff"&&MAPCAM.freeRect?MAPCAM.freeRect():landFreeRect(), g=landFreeRect();
  var b=[].map.call(document.querySelectorAll("#maplayer .ml-item.on"),function(e){ return [e.getBoundingClientRect(),e.className,e.innerText.slice(0,60),e]; });
  function cov(fr,re){ var n=0,c=0; for(var x=fr[0]+1;x<fr[2];x+=2) for(var y=fr[1]+1;y<fr[3];y+=2){ n++; for(var i=0;i<b.length;i++){ var q=b[i]; if(re&&!re.test(q[1])) continue; var r=q[0]; if(x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom){ c++; break; } } } return +(c/n).toFixed(4); }
  var C=b.filter(function(q){ return /mlc/.test(q[1]); }), named=C.filter(function(q){ var t=q[3].querySelector(".mlc-text b,.mlc-name,.mlc-text"); return t&&t.getBoundingClientRect().width>0&&/\w/.test(q[2].replace(/^(XXX+|XX|X|HQ|A|F|R|[BC?])$/gm,"")); });
  return {free:g.map(Math.round), counters:cov(g,/mlc/), all:cov(g), countersFrame:f===g?null:cov(f,/mlc/), n:C.length, items:b.length, dropped:ML.stats.dropped, names:C.map(function(q){ return q[2].replace(/\s+/g," ").trim(); }), named:named.length,
    events:b.filter(function(q){ return /mlt-event|ml-event|t-event/.test(q[1])||/^e:/.test(q[3].dataset&&q[3].dataset.k||""); }).map(function(q){ return q[2]; }) }; });
async function shot(p,f){ if(NOSHOT) return; const png=f+".png"; fs.writeFileSync(png,await p.screenshot({timeout:180000})); try{ cp.execFileSync("ffmpeg",["-y","-loglevel","error","-i",png,"-q:v","3",f+".jpg"]); fs.unlinkSync(png); }catch(e){} }
/* the clock by the time rail's own keys (paperframe.js railTo: a press on the rail at 09:00 lands on an event's marker in these windows) */
const F=require("../visual/paperframe.js");
(async()=>{
  const out=path.resolve(argv.shift()), builds=argv.map(a=>{ const i=a.indexOf("="); return {label:a.slice(0,i), html:path.resolve(a.slice(i+1))}; });
  fs.mkdirSync(out,{recursive:true}); const R={chromium:null, builds:builds.map(B=>Object.assign({label:B.label},L4.buildInfo(B.html))), windows:[], cover:[]};
  const jobs=[]; for(const B of builds){
    if(ONLY!=="cover") for(const vp of WINDOWS) jobs.push(async()=>{ const b=await L4.launch(); R.chromium=b.version(); const p=await open(b,B.html,{viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:FAST?1:2}), tag=B.label+"-"+vp.join("x");
      const row={build:B.label, vp:vp.join("x"), states:{}}; const N=FAST?4:40; const rec=async n=>{ await L4.settle(p,N); row.states[n]=Object.assign(await share(p),await reach(p)); const s=row.states[n]; console.log(row.build.padEnd(7),row.vp.padEnd(9),n.padEnd(11),"share",(100*s.share).toFixed(1)+"%","unobstructed",(100*s.unobstructed).toFixed(1)+"%","free",s.free.join(","),"cut",s.cut.length,"overlaps",s.overlaps.map(o=>o.a+"/"+o.b).join(",")||0);
        await shot(p,path.join(out,tag+"-"+n)); };
      await rec("welcome"); await p.click("#fr-close"); await p.mouse.move(2,2); await L4.settle(p,N); await rec("study-0400"); row.railClock=await F.railTo(p,540); await p.evaluate(()=>{ if(document.activeElement) document.activeElement.blur(); }); await p.mouse.move(2,2);
      await rec("study");
      const vis=q=>p.isVisible(q);
      const press=async q=>{ if(!(await vis(q))&&await vis("#menubtn")) await p.click("#menubtn"); await p.click(q); await p.mouse.move(2,2); await L4.settle(p,FAST?2:20); };
      if(STATES){
        if(await vis("#dgrip")){ await p.click("#dgrip"); await rec("sheet-open"); await p.click("#dgrip"); }
        if(await vis("#menubtn")){ await p.click("#menubtn"); await rec("menu"); await p.click("#menubtn"); }
        await press("#layersbtn"); await rec("layers"); await press('.mode-btn[data-m="staff"]'); await press("#layerclose"); await rec("paper");
        await press("#layersbtn"); await press('.mode-btn[data-m="terrain"]'); await press("#layerclose");
        await press("#panelsbtn"); await rec("panels"); await p.evaluate(()=>{ if(!document.body.classList.contains("rail-hidden")){ var c=document.getElementById("railclose"); (shown(c)?c:document.getElementById("panelsbtn")).click(); } });
        await p.evaluate(()=>select("f","sthilaire")); await rec("dossier"); await p.click("#drawer-close");
        await press("#tourbtn"); await rec("tour"); await press("#tour-exit");
        await press('.vm-btn[data-vm="watch"]'); await rec("watch"); await press('.vm-btn[data-vm="map"]'); await rec("clean"); }
      row.errors=p.__errs.filter(e=>!/GPU stall|GL Driver|willReadFrequently/.test(e)); R.windows.push(row); await b.close();
      const d=row.states.study.reach; console.log("  presses:",Object.keys(d).map(k=>k+" "+d[k].depth).join(", ")); });
    if(ONLY!=="windows") for(const vp of PHONES) for(const m of MAPS) jobs.push(async()=>{ const b=await L4.launch(); R.chromium=b.version(); const p=await open(b,B.html,Object.assign({},devices["iPhone 13"],{viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:2}));
      await p.tap("#fr-close"); await L4.settle(p,20); if(await p.isVisible("#menubtn")) await p.tap("#menubtn"); await p.tap("#layersbtn"); await L4.settle(p,10); await p.tap('.mode-btn[data-m="'+m+'"]'); await L4.settle(p,20); await p.tap("#layerclose"); await L4.settle(p,20);
      for(const [ph,t] of HOURS){ await p.evaluate(([ph,t])=>{ setPhase(ph); setClock(t,{camera:false}); },[ph,t]); await L4.settle(p,90); await p.waitForTimeout(400); await L4.settle(p,10);
        const c=Object.assign({build:B.label, vp:vp.join("x"), map:m, at:hm(t)},await cover(p)); R.cover.push(c); await shot(p,path.join(out,B.label+"-"+c.vp+"-"+m+"-"+c.at.replace(":","")));
        console.log(c.build.padEnd(7),c.vp.padEnd(8),m.padEnd(7),c.at,"counters",(100*c.counters).toFixed(1)+"%",c.countersFrame===null?"":"(of the paper map's own free area "+(100*c.countersFrame).toFixed(1)+"%)","all",(100*c.all).toFixed(1)+"%","n",c.n,"dropped",c.dropped); }
      await b.close(); });
  }
  /* a browser a page, three at a time: nothing here is a time */
  await Promise.all([0,1,2].map(async()=>{ while(jobs.length) await jobs.shift()(); }));
  fs.writeFileSync(path.join(out,"small-windows.json"),JSON.stringify(R,null,1));
})().catch(e=>{ console.error(e); process.exit(1); });

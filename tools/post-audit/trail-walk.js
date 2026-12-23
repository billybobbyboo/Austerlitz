#!/usr/bin/env node
/* The December 2026 roadmap's PR 3, "The source trail" (docs/audit-2026-12/ROADMAP.md; findings MA-05, MA-17): the owner's walk, on any build, by real
   input. Saint-Hilaire selected on the map at 08:45, played to 09:30 (--seek: sought instead, for the captures), paused; the full dossier; the day-track
   found; an anchor pressed; the way back to 09:30 looked for; the sources opened, a link looked for, the sheet closed. What each step finds is printed
   and written (--json), a capture a step (--shots dir). Measurement only.
   node tools/post-audit/trail-walk.js [build.html] [--phone] [--seek] [--shots dir] [--json out.json] */
"use strict";
const fs=require("fs"), path=require("path"), L=require("../ux-step3/lib.js"), T=require("../visual/trail.js");
const argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; }, has=f=>argv.indexOf(f)>=0;
const html=path.resolve(argv.find((a,i)=>a.endsWith(".html"))||path.join(L.ROOT,"austerlitz-command-map.html")), SH=opt("--shots"), OUT=opt("--json"), PHONE=has("--phone");
const vp=PHONE?[390,844]:[1280,720], R={build:L.buildInfo(html),viewport:vp,steps:[]};
(async()=>{
  const b=await L.launch(), p=await L.open(b,html,{vp:vp,phone:PHONE}); await p.evaluate(()=>document.fonts.ready);
  if(SH) fs.mkdirSync(SH,{recursive:true});
  let n=0; const t0=Date.now();
  const st=()=>p.evaluate(()=>({clock:+clock.toFixed(3),cam:landCam.position.toArray().map(v=>+v.toFixed(2)),target:orbitTarget.toArray().map(v=>+v.toFixed(2)),sel:selection&&selection.id,playing:!!playing}));
  const step=async(name,v)=>{ n++; const s=await st(); R.steps.push(Object.assign({n:n,name:name,state:s},v||{})); console.log(n+". "+name+"  "+JSON.stringify(v||{})+"  "+Math.round((Date.now()-t0)/1000)+" s");
    if(SH) await p.screenshot({path:path.join(SH,String(n).padStart(2,"0")+"-"+name.replace(/\W+/g,"-")+".png"),timeout:120000}); };
  const press=async(loc)=>{ await loc.scrollIntoViewIfNeeded({timeout:60000}); if(PHONE) await loc.tap({timeout:60000}); else await loc.click({timeout:60000}); await p.waitForTimeout(500); await L.settle(p,4); };
  await L.closeCard(p); await L.settle(p,20);
  await p.evaluate(()=>{ setPhase(3); }); await L.settle(p,30); await p.waitForTimeout(400); await L.settle(p,30);
  const at=await p.evaluate(()=>{ const e=[...document.querySelectorAll("#maplayer .ml-item")].find(x=>/^Saint-Hilaire/.test(x.innerText.trim())&&getComputedStyle(x).display!=="none"); if(!e) return null; const r=e.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2]; });
  if(at&&!PHONE) await p.mouse.click(at[0],at[1]); else if(at) await p.touchscreen.tap(at[0],at[1]);
  await p.waitForTimeout(600); let sel=await p.evaluate(()=>selection&&selection.id);
  if(sel!=="sthil"){ const id=await p.evaluate(()=>Object.keys(FORMATIONS).find(k=>/Saint-Hilaire/.test(FORMATIONS[k].name+FORMATIONS[k].commander)&&FORMATIONS[k].track)); await p.evaluate(k=>select("f",k),id); sel=id; }
  await L.settle(p,10); await step("selected at 08:45",{byMap:!!at,sel:sel});
  if(has("--seek")) await p.evaluate(()=>setClock(570,{camera:false}));
  else { const l=await p.evaluate(()=>typeof AUSTERLITZ_DEBUG); await p.click("#play"); await p.waitForFunction(()=>clock>=570,null,{timeout:900000,polling:200}); await p.click("#play"); await p.evaluate(()=>{ if(playing) stopPlay(); }); }
  if(PHONE) await p.mouse.move(2,2).catch(()=>{}); else await p.mouse.move(2,2);
  await L.settle(p,30); const home=await st(); await step("paused at 09:30");
  /* the full dossier */
  await press(p.locator("#drawer-body button",{hasText:"Full dossier"}).first());
  const d0=await p.evaluate(T.dossierMeasure); await step("the full dossier",d0);
  /* the day-track */
  await p.evaluate(()=>{ const s=document.querySelector("#drawer-body .daytrack"); if(s) s.scrollIntoView({block:"nearest"}); }); await step("the day-track in view",await p.evaluate(T.anchorMeasure));
  /* an anchor pressed: the one at 11:15, where the audit's press landed */
  const an=p.locator('#drawer-body .dt-a'), k=await p.evaluate(()=>{ const a=[...document.querySelectorAll("#drawer-body .dt-a")]; const i=a.findIndex(x=>+x.dataset.t>clock+30); return i<0?a.length-1:i; });
  const bb=await an.nth(k).boundingBox(), lab=await an.nth(k).getAttribute("aria-label");
  if(PHONE) await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2); else await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);
  await p.waitForTimeout(600); await L.settle(p,10);
  const back=p.locator("#drawer-body button.dt-back"); const nb=await back.count();
  await step("an anchor pressed",{anchor:lab,wayBack:nb?await back.first().innerText():null});
  if(nb){ await press(back.first()); const s=await st(); await step("the way back pressed",{clock:s.clock===home.clock,camera:JSON.stringify(s.cam)===JSON.stringify(home.cam)&&JSON.stringify(s.target)===JSON.stringify(home.target),selection:s.sel===home.sel,focus:await p.evaluate(()=>{ const a=document.activeElement; return a?a.tagName+"."+(a.getAttribute("class")||""):null; })}); }
  else { await p.evaluate(()=>setClock(570,{camera:false})); await L.settle(p,10); }
  /* why he stands there: his places' basis */
  const bs=await p.evaluate(()=>{ const b=[...document.querySelectorAll("#drawer-body .pos-basis")]; if(b[0]) b[0].closest(".pos-list,.kv,li").scrollIntoView({block:"start"}); return {basisLines:b.length,first:b.length?b[0].innerText:null}; }); await step("why he stands there",bs);
  /* the sources, from the dossier's head */
  await p.evaluate(()=>{ document.getElementById("drawer-body").scrollTop=0; });
  const before=await st(); await press(p.locator("#drawer-body .src-head button").first());
  await step("the sources sheet",await p.evaluate(T.sheetMeasure));
  await p.keyboard.press("Escape"); await p.waitForTimeout(500); await L.settle(p,6);
  const after=await st(); await step("back from the sources",{clock:after.clock===before.clock,camera:JSON.stringify(after.cam)===JSON.stringify(before.cam),selection:after.sel===before.sel,focus:await p.evaluate(()=>document.activeElement&&document.activeElement.textContent.trim().slice(0,40))});
  R.errors=p.__errs; R.seconds=Math.round((Date.now()-t0)/1000); await b.close();
  if(OUT){ fs.mkdirSync(path.dirname(path.resolve(OUT)),{recursive:true}); fs.writeFileSync(OUT,JSON.stringify(R,null,1)+"\n"); }
  console.log("build "+R.build.md5+", "+R.seconds+" s, errors "+R.errors.length+(R.errors.length?" "+R.errors.slice(0,2).join(" | "):""));
})().catch(e=>{ console.error(e); process.exit(2); });

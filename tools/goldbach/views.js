/* "The streams' true courses", step one (January 2027): the same views of two builds, for the before and after. Girzikowitz, Kobelnitz with its pond, Telnitz,
   the Santon and the whole field on the landscape, and Kobelnitz and the whole field on the paper map; each the same camera, clock and state on both.
     node tools/goldbach/views.js BUILD.html OUTDIR NAME [--scale 2] [--only a,b]     writes OUTDIR/<view>-NAME.jpg
   Reads the builds; nothing is written to a source file. */
"use strict";
const path=require("path"), fs=require("fs"), TR=require("../visual/three-route.js"), L=require("../stage7/lib.js");
const argv=process.argv.slice(2), [HTML,OUT,NAME]=argv, opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; }, SCALE=+(opt("--scale")||1), ONLY=opt("--only")&&opt("--only").split(",");
const VP=[1600,900], land=(map,dir,r)=>({viewport:VP,t:720,presentation:"clean",mode:"terrain",aim:{map,dir,r}});
const V={
  girzikowitz:land([229,161],[-0.10,0.62,0.78],46),
  kobelnitz:land([200,283],[-0.05,0.70,0.71],62),
  telnitz:land([208,411],[-0.05,0.62,0.78],50),
  santon:land([212,88],[-0.35,0.45,0.82],62),
  field:{viewport:VP,t:720,presentation:"study",mode:"terrain",cam:[-195,92,156,-33,4,-2]},
  "kobelnitz-paper":{viewport:VP,t:720,presentation:"study",mode:"staff",paper:[200,283,0.28]},
  "field-paper":{viewport:VP,t:720,presentation:"study",mode:"staff"}
};
(async()=>{ const b=await L.launch(), page=await b.newPage({viewport:{width:VP[0],height:VP[1]},deviceScaleFactor:SCALE}); page.on("pageerror",e=>console.log("PAGE ERROR",e.message));
  await TR.routeThree(page); await page.goto("file://"+path.resolve(HTML)+"?harness=1",{waitUntil:"commit",timeout:180000}); await TR.waitBoot(page,240000,250);
  await page.evaluate(fs.readFileSync(path.join(L.ROOT,"tools","visual","measure.js"),"utf8")); await page.addStyleTag({content:"*,*::before,*::after{transition:none!important;animation:none!important}"});
  await page.evaluate(()=>{ window.__fin=function(){ var n=0; while(tween&&n<4){ tween(performance.now()+1e7); n++; } }; });
  fs.mkdirSync(OUT,{recursive:true});
  for(const k of Object.keys(V)){ if(ONLY&&!ONLY.includes(k)) continue; const v=V[k];
    await L.applyCase(page,v);
    if(v.paper) await page.evaluate(([x,y,r])=>{ var w=W(x,y); tween=null; freeCam=true; MAPCAM.frameField(true); var q=MAPCAM.toScreen(w[0],w[1]); MAPCAM.zoomAt(q[0],q[1],r); q=MAPCAM.toScreen(w[0],w[1]); MAPCAM.pan(innerWidth/2-q[0],innerHeight/2-q[1]); requestRender(3); },v.paper);
    await L.settle(page); await page.screenshot({type:"jpeg",quality:84,path:path.join(OUT,k+"-"+NAME+".jpg"),timeout:180000}); console.log(k); }
  await b.close(); })().catch(e=>{ console.error(e); process.exit(1); });

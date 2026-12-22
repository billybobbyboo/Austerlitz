/* What loses the page in the long Play run "hybrid-3600" on this browser: the 3,600 frames of the map, or the one message that returns them.
   Disposable probe, run in the isolated copy; it changes nothing in the page but what the project's own motion driver does. */
"use strict";
const path=require("path"), fs=require("fs"), R=process.argv[2], mode=process.argv[3];
const {chromium}=require("playwright"), TR=require(path.join(R,"tools/visual/three-route.js")), MO=require(path.join(R,"tools/visual/motion.js"));
const MEASURE=fs.readFileSync(path.join(R,"tools/visual/measure.js"),"utf8");
const html=path.join(R,"austerlitz-command-map.html"), t0=Date.now(), say=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(1)+"s",...a);
(async()=>{
  const b=await chromium.launch(process.env.AUSTERLITZ_CHROME?{executablePath:process.env.AUSTERLITZ_CHROME,args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]}:{});
  say("browser",b.version(),"mode",mode); b.on("disconnected",()=>say("EVENT browser disconnected"));
  const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
  p.on("crash",()=>say("EVENT page crash")); p.on("close",()=>say("EVENT page close"));
  p.on("framenavigated",f=>say("EVENT frame navigated",f.url().slice(0,40)+"...")); p.on("pageerror",e=>say("EVENT page error",e.message));
  p.on("console",m=>{ if(m.type()!=="log") say("EVENT console",m.type(),m.text().slice(0,160)); });
  if(mode==="blank"){   /* no map: one returned array of plain records, grown until something gives */
    await p.goto("about:blank");
    for(const n of [500,1560,2000,2500,3000,3600,4500,6000]){
      try{ const mb=await p.evaluate(n=>{ const mk=f=>{ const o={}; for(let i=0;i<110;i++) o["k:"+i]={st:"on",x:f+i+0.1,y:i+0.2,w:80.5,h:20.5,sx:f+0.3,sy:i+0.4,cat:"name",keep:false,fid:"form"+i,ck:null,rem:false,fa:null,far:false,unk:false}; return {items:o,t:f}; };
          window.F=[]; for(let f=0;f<n;f++) window.F.push(mk(f)); return +(JSON.stringify(window.F).length/1048576).toFixed(1); },n);
        const r=await p.evaluate(()=>window.F); say("blank page:",n,"frames,",mb,"MB as JSON: returned",r.length); }
      catch(e){ say("blank page:",n,"frames: LOST:",String(e.message).split("\n")[0]); break; } }
    await b.close(); return; }
  await TR.routeThree(p); await p.goto("file://"+html+"?harness=1",{waitUntil:"commit",timeout:180000}); await TR.waitBoot(p); await p.evaluate(MEASURE);
  await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(90)); await p.evaluate(()=>closeFirst(null)); await p.evaluate(()=>{ select(null,null); stopPlay(); });
  await p.evaluate(s=>window.__aus.apply(s),MO.VIEWS.hybrid); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(90,true)); await p.evaluate(MO.inPage);
  const A={kind:"play",n:3600,amt:0.5,from:540,to:null,gl:false,room:false,select:null,rest:30,pre:8,reading:null,touch:false,point:false};
  const heap=()=>p.evaluate(()=>performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(0):null);
  say("ready; heap MB",await heap());
  const s=await p.evaluate(new Function("a","window.__R=("+MO.RUN.toString()+")(a); return {frames:window.__R.F.length, clock:clock, ctxLost:renderer.getContext().isContextLost(), items:Object.keys(window.__R.F[0].items).length};"),A);
  say("the 3,600 frames ran to their end in the page, nothing returned but this:",JSON.stringify(s),"heap MB",await heap());
  say("size of the result:",await p.evaluate(()=>{ let n=0; for(const f of window.__R.F) n+=JSON.stringify(f).length; return +(n/1048576).toFixed(1); }),"MB as JSON");
  let got=0; for(let i=0;i<s.frames;i+=300) got+=(await p.evaluate(i=>window.__R.F.slice(i,i+300),i)).length;
  say("returned in messages of 300 frames:",got,"of",s.frames);
  try{ const r=await p.evaluate(()=>window.__R); say("returned in one message:",r.F.length); }
  catch(e){ say("returned in one message: LOST:",String(e.message).split("\n")[0]); }
  try{ say("the page afterwards:",JSON.stringify(await p.evaluate(()=>({map:typeof window.camera!=="undefined",driver:!!window.__md,result:!!window.__R,clock:typeof clock!=="undefined"?clock:null})))); } catch(e){ say("the page afterwards: gone:",String(e.message).split("\n")[0]); }
  await b.close();
})().catch(e=>{ say("FAILED",e.message); process.exit(1); });

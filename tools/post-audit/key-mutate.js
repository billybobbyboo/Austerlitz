#!/usr/bin/env node
/* The controls of the repaired press in UA-05 (tools/visual/ux1.js keyCase; 31 December 2026): the welcome card's "Every symbol: the key" by tap at 1366 x 768, drawn for real,
   judged by thresholds.js checkUx1's own line. As it is the key must come within KEY_MS. A key that the page itself opens late must still fail: the repair hides no delay of the
   page's. A finger that stays down long enough for a frame to start must be seen as such (split) and taken again, and, split every time, still fail: it is never let through.
   node tools/post-audit/key-mutate.js [--only word] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), ROOT=path.resolve(__dirname,"..",".."), {chromium}=require("playwright");
const TR=require(path.join(ROOT,"tools","visual","three-route.js")), UX=require(path.join(ROOT,"tools","visual","ux1.js")), T=require(path.join(ROOT,"tools","visual","thresholds.js"));
const i0=process.argv.indexOf("--only"), ONLY=i0>=0?process.argv[i0+1]:null, VP=[1366,768], sleep=ms=>new Promise(r=>setTimeout(r,ms)), over=r=>T.checkUx1({key:[r]},false).filter(f=>f.indexOf("not visible and focused within")>=0);
const LATE=["function showKeyFromCard(){\n","function showKeyFromCard(){ if(!showKeyFromCard.late){ showKeyFromCard.late=true; setTimeout(function(){ showKeyFromCard(); showKeyFromCard.late=false; },900); return; }\n"];
/* [name, the page's change, a slow finger, what must be so] */
const CASES=[
  ["the page as it is",null,false,r=>!over(r).length&&!r.split],
  ["a key the page opens late",LATE,false,r=>over(r).length===1&&(r.ms===null||r.ms>T.UX1.KEY_MS)&&!r.split],
  ["a finger that a frame splits from its click",null,true,r=>r.split&&r.retaken===2&&over(r).length===1]
];
(async()=>{ const b=await chromium.launch({executablePath:process.env.AUSTERLITZ_CHROME||undefined,args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]}), tmp=fs.mkdtempSync(path.join(os.tmpdir(),"key-")); let bad=0, n=0;
  for(const [name,m,slow,ok] of CASES.filter(c=>!ONLY||c[0].indexOf(ONLY)>=0)){ n++; let t=fs.readFileSync(path.join(ROOT,"austerlitz-command-map.html"),"utf8"), h=path.join(tmp,n+".html");
    if(m){ if(t.split(m[0]).length!==2){ console.log("WRONG "+name+": the text to break is not there once"); bad++; continue; } t=t.replace(m[0],()=>m[1]); } fs.writeFileSync(h,t);
    const c=await b.newContext({viewport:{width:VP[0],height:VP[1]},hasTouch:true}), p=await c.newPage(); await TR.routeThree(p); await p.goto("file://"+h+"?harness=1",{waitUntil:"commit",timeout:180000}); await TR.waitBoot(p,240000);
    await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(30));
    if(slow){ const cd=await c.newCDPSession(p); p.tap=async s=>{ const x=await p.locator(s).boundingBox(), P=[{x:x.x+x.width/2,y:x.y+x.height/2}], a=cd.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:P}); await sleep(80);
      await Promise.all([a,cd.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]})]); }; }
    const r=await UX.keyCase(p,"tap",VP), g=ok(r); if(!g) bad++; console.log((g?"ok    ":"WRONG ")+name+": "+JSON.stringify({ms:r.ms,split:r.split,retaken:r.retaken||0,rows:r.rows,focusHolds:r.focusHolds})+" "+(over(r)[0]||"within "+T.UX1.KEY_MS+" ms")); await c.close(); }
  await b.close(); fs.rmSync(tmp,{recursive:true,force:true}); console.log(bad||!n?bad+" of "+n+" WRONG":"all "+n+" as they must be"); process.exit(bad||!n?1:0); })().catch(e=>{ console.error(e); process.exit(1); });

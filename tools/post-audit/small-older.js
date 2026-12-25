#!/usr/bin/env node
/* The December 2026 roadmap's PR 5: the two older checks whose question changed with it, on the owner's word of 25 December 2026, each run on the page as it is (must pass) and on
   broken ones (must fail):
     narrow  CL-UX-18 at 800 x 450 with the Panels open (tools/visual/harness.js's narrow block, judged by thresholds.js checkLive): where the tools stand behind the Menu it asks the
             same of the Menu's button and of the tools it opens. Broken: the tools over the timeline, the card over the rail and the Menu, the vantages gone.
     ux2     its phone part (tools/visual/ux2.js evShare, judged by checkUx2): a formation a live event names counts while the event is live. Broken: no formation's name drawn.
   The parts are read from the harness's own source, so that this runs what the check runs.
   node tools/post-audit/small-older.js [build.html] [--set narrow|ux2]
   Measurement only; the broken page is written to a temporary directory. */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), cp=require("child_process"), ROOT=path.resolve(__dirname,"..",".."), L=require("../ux-step3/lib.js");
const argv=process.argv.slice(2), i=argv.indexOf("--set"), SET=i>=0?argv[i+1]:null, HTML=path.resolve(argv.find(a=>a.endsWith(".html"))||path.join(ROOT,"austerlitz-command-map.html"));
const rd=f=>fs.readFileSync(path.join(ROOT,"tools","visual",f),"utf8"), part=(s,a,b)=>{ const x=s.indexOf(a), y=s.indexOf(b,x+1); if(x<0||y<0) throw new Error("no part from "+a.trim()); return s.slice(x,y); };
let bad=0; const say=(name,must,f)=>{ const ok=must==="pass"?!f.length:f.length>0; if(!ok) bad++; console.log((ok?"ok    ":"WRONG ")+name+" (must "+must+"): "+(f.length?f.join(" | ").slice(0,220):"passes")); };
async function narrow(){
  const run=new (Object.getPrototypeOf(async function(){}).constructor)("first","size","NR",part(rd("harness.js"),"      await size(800,450);","      await size(700,800);").replace(/timeout:120000/g,"timeout:20000"));   /* a covered button is pressed in vain: 20 s is enough to know it */
  const judge=new Function("by","opts","f",part(rd("thresholds.js"),'    if(!opts.legacy){ const n8=by["800x450 panels"];',"    /* the final audits' Stage 5, WP-08 (CL-MAP-06"));
  const b=await L.launch();
  await Promise.all([["the page as it is",null],["the tools over the timeline","#tools{top:240px!important}"],["the card over the rail and the Menu",".dispatch{top:0!important;left:0!important}"],["the vantages gone","#tools .van-btn{display:none}"]].map(async([name,css])=>{
    const first=await L.open(b,HTML,{vp:[1366,768]}), NR=[], f=[]; first.setDefaultTimeout(120000);
    /* the scene not drawn: the boxes do not depend on it */
    await first.evaluate(()=>{ renderer.render=function(sc,c){ sc.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; closeFirst(null); setPresentation("study"); }); if(css) await first.addStyleTag({content:css});
    const size=async(w,h)=>{ await first.setViewportSize({width:w,height:h}); await first.evaluate(()=>window.dispatchEvent(new Event("resize"))); await first.waitForTimeout(700); };
    await size(1000,800);
    try{ await run(first,size,NR); judge({"800x450 panels":NR[0]},{},f); }catch(e){ if(!/Timeout/.test(e.message)) throw e; f.push(String(e.message).split("\n")[0]); }
    say("narrow: "+name,css?"fail":"pass",f); await first.context().close(); }));
  await b.close(); }
async function ux2(){
  let s=fs.readFileSync(HTML,"utf8"); for(const v of ["it","jt"]){ const a="plateMidAt("+v+"); if(calm("+v+")){"; if(s.split(a).length!==2) throw new Error("the text to break is not there once: "+a); s=s.replace(a,"plateMidAt("+v+"); if(calm("+v+")||"+v+'.cat==="name"){'); }
  const d=fs.mkdtempSync(path.join(os.tmpdir(),"small-older-")), broken=path.join(d,"broken.html"); fs.writeFileSync(broken,s);
  await Promise.all([["the page as it is",HTML],["no formation's name drawn",broken]].map(async([name,f])=>{ const r=await new Promise(ok=>cp.execFile(process.execPath,[path.join(ROOT,"tools","ux-step2","block.js"),f,"--only","phone"],{encoding:"utf8",maxBuffer:1<<26},(e,stdout,stderr)=>ok({stdout:stdout,stderr:stderr})));
    const L1=String(r.stdout).split("\n"); console.log("      "+(L1.find(l=>/^ux2 a phone/.test(l))||"no record: "+r.stderr.slice(0,200))); say("ux2: "+name,f===HTML?"pass":"fail",L1.filter(l=>/^ {2}ux2 a phone/.test(l)).concat(L1.some(l=>/^ux2 a phone/.test(l))?[]:["not run"])); }));
  fs.rmSync(d,{recursive:true}); }
(async()=>{ if(SET!=="ux2") await narrow(); if(SET!=="narrow") await ux2(); console.log(bad?bad+" WRONG":"all as they must be"); process.exit(bad?1:0); })().catch(e=>{ console.error(e); process.exit(2); });

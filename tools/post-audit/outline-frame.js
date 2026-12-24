#!/usr/bin/env node
/* The self-test's check of the outlines' extents (app.js, confDayChecks: Stage 5B, 8B), alone on a page of its own: as it is on a fresh page and with every outline's buffer grown first, and
   on pages with one thing broken; not in the suite. A patch keeps its buffers and only grows them (8B), and until 24 December 2026 the check read the patch's last row at the end of
   the buffer: with room beyond the cells in use it read nothing (not a number, which passed) or another node, and GitHub's self-test failed once on an outline that was right.
   Exits 1 unless the check passes as it is, both ways, and fails, saying so, each time something is broken.
   node tools/post-audit/outline-frame.js [--html build.html] */
"use strict";
const fs=require("fs"), path=require("path"), L=require("../ux-step3/lib.js"), R=path.resolve(__dirname,"../.."), at=process.argv.indexOf("--html");
const HTML=at<0?path.join(R,"austerlitz-command-map.html"):path.resolve(process.argv[at+1]), GROWN=["groundPatch","PA.count<nv||","PA.count<nv+7||",["cv=Math.max(nv,PA?PA.count:0)","cv=nv+7"]];   /* seven nodes of room beyond the cells in use */
const CASES=[["as it is",null,null], ["every buffer with room to spare",GROWN,null],
  ["an outline drawn a tenth too wide",["outlinePlace","groundPatch(m,U,x,z,yaw,w+2*mg,","groundPatch(m,U,x,z,yaw,w*1.1+2*mg,"],/outlined round/],
  ["the same, with room to spare",["outlinePlace","groundPatch(m,U,x,z,yaw,w+2*mg,","groundPatch(m,U,x,z,yaw,w*1.1+2*mg,"],/outlined round/,GROWN],
  ["an outline a unit off its formation",["outlinePlace","groundPatch(m,U,x,z,","groundPatch(m,U,x+1,z,"],/the outline centred/,GROWN]];
(async()=>{ const src=fs.readFileSync(path.join(R,"app.js"),"utf8"), i=src.indexOf("  function drawnFrame(m){"), k=src.indexOf("  function confDayChecks(){",i), j=src.indexOf("    /* the text carrier:",k); if(i<0||k<0||j<0) throw new Error("the self-test's check is not where it was");
  const block=src.slice(i,j)+"\n return out; }\n confDayChecks();", b=await L.launch(); let wrong=0;
  for(const [name,edit,want,also] of CASES){ const p=await L.open(b,HTML,{vp:[1366,768]}); p.setDefaultTimeout(600000); await L.closeCard(p); await L.settle(p,4);
    const got=await p.evaluate(([block,edits])=>{ window.finishTween=()=>{ let n=0; while(tween&&n<4){ tween(performance.now()+1e7); n++; } }; window.settle=AUSTERLITZ_DEBUG.settle; window.renderFX=function(){};
      window.texData=im=>{ const c=document.createElement("canvas"); c.width=im.width; c.height=im.height; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(im,0,0); return x.getImageData(0,0,c.width,c.height); };
      for(const e of edits){ let s=window[e[0]].toString(); for(const [a,z] of [[e[1],e[2]]].concat(e.slice(3))){ if(s.split(a).length!==2) return "NOT APPLIED: "+a; s=s.replace(a,()=>z); } (0,eval)("window."+e[0]+"="+s); }
      try{ const r=eval("(function(){"+block.replace(/confDayChecks\(\);$/,"return confDayChecks();")+"})()"); return (r[0].ok?"PASS ":"FAIL ")+r[0].detail; }catch(x){ return "THREW "+x.message; } },[block,[edit,also].filter(Boolean)]);
    const good=want?/^FAIL/.test(got)&&want.test(got):/^PASS/.test(got); if(!good) wrong++; console.log((good?"ok    ":"WRONG ")+name+": "+got.slice(0,5)+got.replace(/^.*?(; WRONG: |$)/,"").slice(0,170)); await p.context().close(); }
  await b.close(); process.exit(wrong?1:0); })().catch(e=>{ console.error(e); process.exit(1); });

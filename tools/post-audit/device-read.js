#!/usr/bin/env node
/* The December 2026 plan's PR 2 (MA-10): the owner's device runs of 28 December 2026, read by the rules of docs/pr2-clean-ground/device/PROTOCOL.md.
   Reads only docs/pr2-clean-ground/device/runs/ (or the folder given): {desk,phone}-{before-fwd,after-fwd,after-rev,before-rev,current-fwd}.{txt,json}.
   (1) each .txt is the route's own format() of its .json, character for character, and each .json its .txt's AUS_PERF_JSON line: else exit 1;
   (2) each run in the order run: the rest before it, the load, the mean of its views' frames a second and script time, its long frames;
   (3) the cost of the 24-bit depth: each view's median frame, "after" less "before", forwards with forwards and reverse with reverse (the stop rule:
       more than 1 ms), the page published that day (current-fwd) less "before" beside it, and on the desktop the graphics card's own time the same way, without the "-effects"
       views, which do not draw into the target that has the 24 bits.
   Whether a report is whole is tools/final-stage7/route-check.js's to say.   node tools/post-audit/device-read.js [folder] [--views] */
"use strict";
const fs=require("fs"), path=require("path"), vm=require("vm"), ROOT=path.resolve(__dirname,"..","..");
const A=process.argv.slice(2), VIEWS=A.includes("--views"), DIR=path.resolve(A.find(a=>!a.startsWith("--"))||path.join(ROOT,"docs","pr2-clean-ground","device","runs"));
const box={console:{log(){},error(){}}}; vm.createContext(box); vm.runInContext(fs.readFileSync(path.join(ROOT,"tools","step6","perf-route.js"),"utf8"),box);
const RUNS=["before-fwd","after-fwd","after-rev","before-rev","current-fwd"], bad=[], key=s=>s.id+" "+s.kind, mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
for(const dev of ["phone","desk"]){
  const R={}; let last=null; console.log("\n"+dev);
  for(const n of RUNS){ const f=path.join(DIR,dev+"-"+n), txt=fs.readFileSync(f+".txt","utf8").replace(/\n$/,""), j=JSON.parse(fs.readFileSync(f+".json","utf8"));
    if(box.AUS_PERF.format(j)!==txt) bad.push(dev+"-"+n+": the .txt is not the route's format() of its .json");
    const V=j.segments.filter(s=>s.kind!=="idle"), D=j.device; R[n]={}; V.forEach(s=>{ R[n][key(s)]=s; });
    console.log("  "+n.padEnd(12)+" "+j.started.slice(11,19)+" UTC, rest before it "+(last?Math.round((new Date(j.started)-last)/1000)+" s":"-").padEnd(6)+" load "+(D.load.domReadyMs/1000).toFixed(1).padStart(4)+" s"
      +"  mean fps "+mean(V.map(s=>s.fps)).toFixed(1).padStart(5)+"  script "+mean(V.map(s=>s.js50)).toFixed(1).padStart(4)+" ms  long frames "+String(V.reduce((a,s)=>a+s.long,0)).padStart(4)
      +"  longest "+Math.max(...V.map(s=>s.max))+" ms  calls "+Math.max(...V.map(s=>s.callsMax))+"  triangles "+Math.max(...V.map(s=>s.trisMax))+"  build "+j.build.bytes);
    last=new Date(j.finished); }
  const K=Object.keys(R["before-fwd"]);
  for(const [a,b,t] of [["before-fwd","after-fwd","after - before, forwards"],["before-rev","after-rev","after - before, in reverse"],["before-fwd","current-fwd","that day's page - before"],["before-fwd","before-rev","before: reverse - forwards"]]){
    const d=K.map(k=>R[b][k].p50-R[a][k].p50), g=K.filter(k=>!/-effects/.test(k)&&R[a][k].gpu50!=null).map(k=>R[b][k].gpu50-R[a][k].gpu50);
    console.log("  "+t.padEnd(30)+"median frame "+mean(d).toFixed(1).padStart(5)+" ms on average, over 1 ms in "+d.filter(x=>x>1).length+" of "+d.length+" views"
      +(g.length?"; the graphics card's time "+mean(g).toFixed(2)+" ms on average, from "+Math.min(...g).toFixed(1)+" to "+Math.max(...g).toFixed(1):"")); }
  if(VIEWS){ console.log("  "+"median frame, ms (frames a second)".padEnd(36)+RUNS.map(n=>n.padStart(13)).join(""));
    K.forEach(k=>console.log("  "+k.padEnd(36)+RUNS.map(n=>(R[n][k].p50+" ("+R[n][k].fps+")").padStart(13)).join(""))); }
}
if(bad.length){ bad.forEach(b=>console.log("FAIL "+b)); process.exit(1); }
console.log("\nevery .txt is the route's own text of its .json");

#!/usr/bin/env node
/* The December 2026 plan's PR 2 (MA-10): the owner's device runs of 28 December 2026, read by the rules of docs/pr2-clean-ground/device/PROTOCOL.md.
   Reads only docs/pr2-clean-ground/device/runs/ (or the folder given): {desk,phone}-{before-fwd,after-fwd,after-rev,before-rev,current-fwd}.{txt,json}.
   (1) each .txt is the route's own format() of its .json, character for character, and each .json its .txt's AUS_PERF_JSON line: else exit 1;
   (2) each run in the order run: the rest before it, the load, the mean of its views' frames a second and script time, its long frames;
   (3) the cost of the 24-bit depth: each view's median frame, "after" less "before", forwards with forwards and reverse with reverse (the stop rule:
       more than 1 ms), the page published that day (current-fwd) less "before" beside it, and on the desktop the graphics card's own time the same way, without the "-effects"
       views, which do not draw into the target that has the 24 bits.
   Whether a report is whole is tools/final-stage7/route-check.js's to say.   node tools/post-audit/device-read.js [folder] [--views]

   --parts (docs/pr17-measure/README.md): what the shadow map, the ground, the rest of the world and the effects cost, each apart, in each view of every report
   given (.txt as pasted, or .json; files or a folder, docs/pr17-measure/runs without one): version 6 of the route and later. Worked out here
   again from the report's raw times, not read off its table: a time is the mean of the middle eight tenths of its frames. Each report must be the route's own
   format() of its JSON line, and in each view the parts must add up to the whole frame: in time within PARTS.tolPct of the whole or PARTS.tolMs, whichever is more
   (why: tools/step6/perf-route.js, PARTS), in draw calls and triangles exactly;
   a part that draws was measured, and a part switched off took its own draw calls and no others with it. Else exit 1. An older report is named and passed over. The negative control is
   tools/post-audit/parts-mutate.js.   node tools/post-audit/device-read.js --parts [folder | file ...] */
"use strict";
const fs=require("fs"), path=require("path"), vm=require("vm"), ROOT=path.resolve(__dirname,"..","..");
const A=process.argv.slice(2), VIEWS=A.includes("--views"), DIR=path.resolve(A.find(a=>!a.startsWith("--"))||path.join(ROOT,"docs","pr2-clean-ground","device","runs"));
const box={console:{log(){},error(){}}}; vm.createContext(box); vm.runInContext(fs.readFileSync(path.join(ROOT,"tools","step6","perf-route.js"),"utf8"),box);
const RUNS=["before-fwd","after-fwd","after-rev","before-rev","current-fwd"], bad=[], key=s=>s.id+" "+s.kind, mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
if(A.includes("--parts")) process.exit(parts(A.filter(a=>!a.startsWith("--"))));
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

/* --parts: every report's table and the sum; the exit code */
function parts(args){
  const P=box.AUS_PERF.PARTS, N=P.names, NAME={shadow:"shadow map",ground:"ground",world:"rest of the world",fx:"effects",rest:"what is left"}, fail=[], given=args.length?args:[path.join(ROOT,"docs","pr17-measure","runs")];
  let files=[]; for(const a of given){ const f=path.resolve(a); if(!fs.existsSync(f)){ if(args.length){ console.log("FAIL no such file or folder: "+a); return 1; } continue; }
    files=files.concat(fs.statSync(f).isDirectory()?fs.readdirSync(f).filter(x=>/\.(txt|json)$/.test(x)).sort().map(x=>path.join(f,x)):[f]); }
  files=files.filter(f=>!(f.endsWith(".json")&&files.includes(f.replace(/json$/,"txt"))));   /* a report kept both ways is read once, from its text */
  if(!files.length){ console.log("no report yet in "+given.map(g=>path.relative(ROOT,path.resolve(g))).join(", ")); return 0; }
  const f2=x=>x==null?"-":x.toFixed(2), cell=(x,w)=>f2(x).padStart(6)+(" ("+Math.round(100*x/w)+"%)").padEnd(7), sd=a=>{ const m=mean(a); return a.length>1?Math.sqrt(a.reduce((s,x)=>s+(x-m)*(x-m),0)/(a.length-1)/a.length):null; };
  /* the middle eight tenths: a's values whose order (by, or a itself) is neither in the lowest tenth nor in the highest */
  const middle=(a,by)=>{ const ord=(by||a).map((x,i)=>[x,i]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]), c=Math.floor(a.length/10); return mean(ord.slice(c,a.length-c).map(i=>a[i])); };
  for(const f of files){ const name=path.basename(f).replace(/\.(txt|json)$/,""), raw=fs.readFileSync(f,"utf8"); let j;
    if(f.endsWith(".txt")){ const from=raw.indexOf("Austerlitz step 6 frame-time route"), line=/^AUS_PERF_JSON (.*)$/m.exec(raw); if(from<0||!line){ fail.push(name+": not a report of the route"); continue; }
      try{ j=JSON.parse(line[1]); }catch(e){ fail.push(name+": its AUS_PERF_JSON line is cut short"); continue; }
      if(box.AUS_PERF.format(j)!==raw.slice(from,line.index+line[0].length).replace(/\r/g,"")) fail.push(name+": the text is not the route's format() of its JSON line"); }
    else { j=JSON.parse(raw); if(j.text!==undefined&&j.text!==box.AUS_PERF.format(Object.assign({},j,{text:undefined,local:undefined}))) fail.push(name+": its text is not the route's format() of it"); }
    const D=j.device||{};
    console.log("\n"+name+": "+j.version+", "+j.started+(j.order==="reverse"?", in reverse order":"")+"\n  "+D.glRenderer+"; "+(D.viewport||[]).join(" x ")+", drawn at "+(D.buffer||[]).join(" x ")+", lowTier "+D.lowTier+"; refresh "+j.refreshMs+" ms; build "+(j.build?j.build.bytes+" bytes, sha256 "+j.build.sha256.slice(0,8):"not read"));
    if(/SwiftShader|llvmpipe|Software/i.test(D.glRenderer||"")) console.log("  SOFTWARE DRAWING: these times are a processor's and decide nothing");
    (j.notes||[]).forEach(n=>console.log("  NOTE "+n));
    if(!j.parts){ console.log("  no parts in this report (they came with version 6 of the route, and only on the ordinary route and route=parts)"); continue; }
    const Q=j.parts, timer=Q.method==="timer"; if(Q.tolPct!==P.tolPct||Q.tolMs!==P.tolMs) fail.push(name+": the report was made with another tolerance ("+Q.tolPct+"%, "+Q.tolMs+" ms)");
    console.log("  method: "+(timer?"the graphics card's own timer; the card's time alone":"one part switched off at a time; script and card together, to the last pixel")+" ("+Q.why+")");
    console.log("  "+"ms (share of the frame)".padEnd(24)+"whole".padStart(9)+"  "+N.map(k=>NAME[k].padEnd(18)).join("")+(timer?"":"what is left".padEnd(18))+"missed by   +-     frames   the parts add up");
    for(const v of Q.views){ const R={}; Object.keys(v.raw).forEach(k=>{ R[k]=v.raw[k].map(x=>x/100); });
      const T={whole:middle(R.whole)}, se=[]; let few;
      if(timer){ const sum=R.world.map((x,i)=>N.reduce((s,k)=>s+R[k][i],0)); N.forEach(k=>{ T[k]=middle(R[k],sum); se.push(sd(R[k])); }); T.rest=0; few=Math.min(R.whole.length,R.world.length)<P.least.timer; }
      else { const pair=R.whole.filter((x,i)=>i%2===0).map((x,i)=>(x+R.whole[2*i+1])/2); N.forEach(k=>{ if(!R[k].length){ T[k]=0; return; } T[k]=T.whole-middle(R[k]); se.push(sd(R[k].map((x,i)=>pair[i]-x))); }); T.rest=middle(R.none); few=v.cycles<P.least.cycles; }
      const miss=T.whole-T.rest-N.reduce((s,k)=>s+T[k],0), tol=Math.max(P.tolMs,T.whole*P.tolPct/100), n=v.counts, why=[], own=box.AUS_PERF.partsTimes(Q.method,v.raw);
      if(v.hidden) why.push("the page was hidden"); if(few) why.push("too few frames");
      if(!(Math.abs(miss)<=tol)) why.push("the parts miss the whole frame by "+f2(miss)+" ms, more than "+f2(tol));
      N.forEach(k=>{ if(n[k][0]&&!R[k].some(x=>x>0)) why.push("the "+NAME[k]+" draws and was never measured");
        if(n.own&&n.own[k][0]-(k==="fx"&&n.own.fx[0]?1:0)!==n[k][0]) why.push("with the "+NAME[k]+" off "+n[k][0]+" draw calls went, of its "+n.own[k][0]); });   /* the effects' place is taken by one copy */
      [0,1].forEach(i=>{ const s=N.concat("rest").reduce((a,k)=>a+n[k][i],0); if(s!==n.whole[i]) why.push("the parts hold "+s+" of the frame's "+n.whole[i]+(i?" triangles":" draw calls")); });
      if(N.concat("whole","rest").some(k=>Math.abs(own[k]-T[k])>0.005)) why.push("the route works these times out differently");
      console.log("  "+(v.id+" "+v.move).padEnd(24)+f2(T.whole).padStart(9)+"  "+N.map(k=>(k==="shadow"&&!n.shadow[0]?"     - (none)":cell(T[k],T.whole)).padEnd(18)).join("")+(timer?"":cell(T.rest,T.whole).padEnd(18))+f2(miss).padStart(9)+f2(Math.max(...se)).padStart(7)+(timer?R.whole.length+"+"+R.world.length:String(v.cycles)).padStart(9)+"   "+(why.length?"NO: "+why.join("; "):"yes"));
      why.forEach(x=>fail.push(name+", "+v.id+": "+x)); }
    console.log("  "+"calls / triangles".padEnd(24)+"whole".padStart(14)+N.concat("rest").map(k=>NAME[k].padStart(20)).join("")+"   the ground's depth, in the ground");
    for(const v of Q.views){ const c=k=>v.counts[k][0]+" / "+v.counts[k][1]; console.log("  "+(v.id+" "+v.move).padEnd(24)+c("whole").padStart(14)+N.concat("rest").map(k=>c(k).padStart(20)).join("")+"   "+c("depth")); }
  }
  if(fail.length){ console.log(""); fail.forEach(x=>console.log("FAIL "+x)); return 1; }
  console.log("\nin every view the parts add up: in time within "+P.tolPct+"% of the whole frame or "+P.tolMs+" ms, in draw calls and triangles exactly"); return 0;
}

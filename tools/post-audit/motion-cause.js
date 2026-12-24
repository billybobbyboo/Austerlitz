#!/usr/bin/env node
/* The December 2026 roadmap's PR 4: why the motion block's paper-map runs differ between two builds. From tools/ux-step5/motion-paper.js's records of
   each (--json <dir>/<name>.json --frames <dir>/<name>.frames.json, the same browser): the two builds' counts run by run, then for each run which
   formations are drawn, hidden by the layout, or off the screen or under a panel, in how many frames on each build, and at which frames the level of
   detail switched (an item there in one frame and not in the next: the corps' counters to their divisions').
   node tools/post-audit/motion-cause.js <dir> <before> <after>   Measurement only: it judges nothing. */
"use strict";
const fs=require("fs"), path=require("path"), [dir,a,b]=process.argv.slice(2), rd=f=>JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"));
const T={[a]:rd(a+".json"),[b]:rd(b+".json")}, D={[a]:rd(a+".frames.json"),[b]:rd(b+".frames.json")}, seen=s=>s&&s[0]!=="offscreen"&&s[0]!=="panel";
console.log("before: "+a+" ("+T[a].md5+"); after: "+b+" ("+T[b].md5+"); Chromium "+T[a].chromium+" and "+T[b].chromium);
console.log("the block's four of the 16 (pan, zoom, glide, play), before and after: "+["jumps","pops","lod","flicker"].map(k=>k+" "+T[a].totals[k]+" -> "+T[b].totals[k]).join(", ")+"\n");
const line=r=>r?"jumps "+r.jumps+", pops "+r.pops+", switches "+r.lod+", flickers "+r.flicker+", drawn "+r.track.on+" of "+r.track.inView+" ("+(100*r.track.on/r.track.inView).toFixed(1)+"%), longest hidden "+r.track.longestMs+" ms":"not run";
function read(F){ const by={}, sw=[]; F.forEach((A,i)=>{ const P=i?F[i-1]:null; new Set(Object.values(A).map(s=>s[3]).filter(Boolean)).forEach(id=>{ const s=A["c:"+id]||A["n:"+id]; if(!s) return; const q=by[id]=by[id]||[0,0,0]; q[s[0]==="on"?0:seen(s)?1:2]++; });
    if(P){ let n=0; new Set(Object.keys(A).concat(Object.keys(P))).forEach(k=>{ if(!!P[k]!==!!A[k]&&(seen(P[k])||seen(A[k]))) n++; }); if(n) sw.push("frame "+i+": "+n); } }); return {by,sw,n:F.length}; }
T[a].runs.forEach(r=>{ const q=T[b].runs.find(x=>x.key===r.key); console.log("== "+r.key+"\n   before "+line(r)+"\n   after  "+line(q)); if(!q||!D[a][r.key]||!D[b][r.key]) return;
  const x=read(D[a][r.key]), y=read(D[b][r.key]), ids=[...new Set(Object.keys(x.by).concat(Object.keys(y.by)))], g=(o,id)=>o.by[id]||[0,0,0], less=ids.filter(id=>g(y,id)[0]<g(x,id)[0]), more=ids.filter(id=>g(y,id)[0]>g(x,id)[0]);
  console.log("   switches: before "+(x.sw.join(", ")||"none")+"; after "+(y.sw.join(", ")||"none")+"; formations on the map: "+Object.keys(x.by).length+" -> "+Object.keys(y.by).length);
  const w=id=>id+" "+g(x,id)[0]+" -> "+g(y,id)[0]+" (hidden by the layout "+g(x,id)[1]+" -> "+g(y,id)[1]+", off the screen or under a panel "+g(x,id)[2]+" -> "+g(y,id)[2]+(x.by[id]&&y.by[id]?"":", not on the map's level of detail at all "+(x.by[id]?"after":"before"))+")";
  console.log("   drawn in fewer of "+x.n+" frames ("+less.length+"): "+(less.map(w).join("; ")||"none")+"\n   drawn in more ("+more.length+"): "+(more.map(id=>id+" "+g(x,id)[0]+" -> "+g(y,id)[0]).join("; ")||"none")); });

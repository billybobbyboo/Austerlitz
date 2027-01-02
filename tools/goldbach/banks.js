/* "The streams' true courses", step one (January 2027): who stands on which bank of the Goldbach, and which marches and roads cross it where, on a tree
   before the step and on one after it. Measured on the live sources of each; nothing is written but OUT.
     node tools/goldbach/banks.js BASE CAND [OUT.json]     two trees with _clock.js (node tools/mk-helpers.js), e.g. git archive copies */
"use strict";
const fs=require("fs"), path=require("path"), L=require("../audit-post8/geography/lib.js"), [BASE,CAND]=process.argv.slice(2,4).map(p=>path.resolve(p)), OUT=process.argv[4];
const G=[BASE,CAND].map(r=>L.load(r)), N=G[1], M=u=>Math.round(u*N.GEOREF.KM_PER_MAP*1000), r1=v=>+v.toFixed(1), LN=G.map(g=>g.GOLDBACH_M);
/* which side: how often a line due west from the point crosses the brook, its two ends carried on straight up and down (docs/streams-evidence/scripts/disturb.js): odd, the
   point lies east of it, on its left bank */
const side=(line,p)=>{ const S=[[line[0][0],-1e4]].concat(line,[[line[line.length-1][0],1e4]]); let n=0; for(let i=0;i<S.length-1;i++){ const a=S[i], b=S[i+1]; if((a[1]>p[1])!==(b[1]>p[1])&&a[0]+(p[1]-a[1])*(b[0]-a[0])/(b[1]-a[1])<p[0]) n++; } return (n%2?"east":"west")+" "+M(L.polyDist(p,line).d)+" m"; };
const out={villages:{},positions:[],legs:[],roads:{}};
N.VILLAGES.concat([["Sokolnitz castle",212.9,344.3]]).forEach(v=>{ const p=[v[1],v[2]], s=LN.map(l=>side(l,p)); if(Math.min(...s.map(q=>+q.split(" ")[1]))<1500) out.villages[v[0]]=s; });
Object.keys(N.FORMATIONS).forEach(id=>{ const f=N.FORMATIONS[id]; if(!f.track) return; const A=N.anchorList(id);
  A.forEach(a=>{ if(!a.p||a.p[1]>440) return; const s=LN.map(l=>side(l,a.p)), d=s.map(q=>+q.split(" ")[1]); if(Math.min(...d)<1300&&(s[0].split(" ")[0]!==s[1].split(" ")[0]||Math.min(...d)<160)) out.positions.push({at:id+"@"+a.ph,p:a.p,grade:f.track[a.ph]&&f.track[a.ph].cf,act:f.track[a.ph]&&f.track[a.ph].act,obj:f.track[a.ph]&&f.track[a.ph].obj,was:s[0],is:s[1],changes:s[0].split(" ")[0]!==s[1].split(" ")[0]}); });
  for(let i=0;i<A.length-1;i++){ const a=A[i], b=A[i+1]; if(!a.p||!b.p) continue; const q=N.legPath(a,b); if(q.len<.01) continue; const X=LN.map(l=>L.polyX(q.pts,l).map(x=>x.p.map(r1))); if(X[0].length||X[1].length) out.legs.push({leg:id+" "+a.ph+"->"+b.ph,window:N.legWindow(a,b).map(N.fmtClock).join("-"),was:X[0],is:X[1]}); } });
/* the roads: where each crosses the brook as drawn, and how far it runs under the ribbon's own width (73 m from the brook's line) */
[0,1].forEach(k=>{ const o=out.roads[k?"is":"was"]={crossings:[],beside:{}}; G[k].ROADS.forEach(r=>{ L.polyX(r.p,LN[k]).forEach(x=>o.crossings.push([r.n,x.p.map(r1)])); let n=0; for(let i=0;i<r.p.length-1;i++){ const a=r.p[i], b=r.p[i+1], q=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])*2)); for(let j=0;j<q;j++) if(L.polyDist([a[0]+(b[0]-a[0])*(j+.5)/q,a[1]+(b[1]-a[1])*(j+.5)/q],LN[k]).d<2.3) n+=Math.hypot(b[0]-a[0],b[1]-a[1])/q; } if(n*N.GEOREF.KM_PER_MAP>.1) o.beside[r.n]=+(n*N.GEOREF.KM_PER_MAP).toFixed(2)+" km"; }); });
if(OUT) fs.writeFileSync(OUT,JSON.stringify(out,null,1).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g,"[$1,$2]")+"\n");
console.log("villages (was, is):"); for(const k in out.villages) console.log("  "+k.padEnd(18)+out.villages[k].join("   ->   "));
console.log("positions whose bank changes, or within 160 m of the brook:"); out.positions.forEach(q=>console.log("  "+(q.changes?"* ":"  ")+q.at.padEnd(14)+JSON.stringify(q.p).padEnd(14)+(q.grade||"-")+"  "+q.was+" -> "+q.is+"   "+(q.act||"").slice(0,90)));
console.log("marches that cross it:"); out.legs.forEach(q=>console.log("  "+q.leg.padEnd(20)+q.window+"  "+JSON.stringify(q.was)+" -> "+JSON.stringify(q.is)));
console.log("roads: was "+JSON.stringify(out.roads.was)+"\n       is "+JSON.stringify(out.roads.is));

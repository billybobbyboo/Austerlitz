#!/usr/bin/env node
/* Places the seven outlines on the First Military Survey's sheets by local fits (the survey has no geodetic frame of its own: its errors
   reach hundreds of metres, and differ from place to place). For each wood: an affine fit over its sheet's control points
   (data/first-survey-control.json), each weighted by 1/(d^2 + 1.5 km^2), d its distance from the wood; the error given is the weighted
   RMS of the residuals, and, as a sterner test, the error at the three nearest points when each is left out of its own fit.
     node docs/pr11-woods-evidence/scripts/first-survey.js      writes data/first-survey-fit.json */
"use strict";
const fs=require("fs"), path=require("path"), D=path.join(__dirname,"..","data"), K=require("../../stage8-evidence/8h/geo/krovak.js");
const C=JSON.parse(fs.readFileSync(path.join(D,"first-survey-control.json"))), O=JSON.parse(fs.readFileSync(path.join(D,"outlines.json")));
const SHEET={W1:"90",W2:"91",W3:"78",W4:"91",W5:"91",W6:"91",W7:"91"};
function solve(A,b){ const n=b.length, M=A.map((r,i)=>r.concat([b[i]])); for(let i=0;i<n;i++){ let p=i; for(let r=i+1;r<n;r++) if(Math.abs(M[r][i])>Math.abs(M[p][i])) p=r; [M[i],M[p]]=[M[p],M[i]];
  for(let r=0;r<n;r++) if(r!==i){ const f=M[r][i]/M[i][i]; for(let c=i;c<=n;c++) M[r][c]-=f*M[i][c]; } } return M.map((r,i)=>r[n]/r[i]); }
function affine(P,at){ const A=[[0,0,0],[0,0,0],[0,0,0]], bx=[0,0,0], by=[0,0,0];
  P.forEach(p=>{ const d=Math.hypot(p.m[0]-at[0],p.m[1]-at[1])/1000, w=1/(d*d+1.5*1.5), v=[1,(p.m[0]-at[0])/1000,(p.m[1]-at[1])/1000]; p.w=w;
    for(let i=0;i<3;i++){ for(let j=0;j<3;j++) A[i][j]+=w*v[i]*v[j]; bx[i]+=w*v[i]*p.s[0]; by[i]+=w*v[i]*p.s[1]; } });
  const a=solve(A,bx), b=solve(A,by); return {a,b,at, f:q=>{ const v=[1,(q[0]-at[0])/1000,(q[1]-at[1])/1000]; return [a[0]*v[0]+a[1]*v[1]+a[2]*v[2], b[0]*v[0]+b[1]*v[1]+b[2]*v[2]]; }}; }
const out={what:"the seven outlines on the First Military Survey, in each sheet's frame (pixels of the captures)", woods:{}};
for(const [w,sid,key] of O.woods.map(w=>[w,SHEET[w.id],"woods"]).concat(O.woods.map(w=>[w,"1806","plan1806"]))){ const s=C.sheets[sid], P=s.points.map(p=>{ const o=s.captures[p.c]; return {n:p.n, s:[p.px[0]+o[0],p.px[1]+o[1]], m:p.jtsk||K.toJTSK(p.wgs[0],p.wgs[1])}; });
  const b=w.box_jtsk, at=[(b[0]+b[2])/2,(b[1]+b[3])/2], F=affine(P,at), det=Math.abs(F.a[1]*F.b[2]-F.a[2]*F.b[1]), mpp=1000/Math.sqrt(det);
  const err=(G,p)=>{ const q=G.f(p.m); return Math.hypot(q[0]-p.s[0],q[1]-p.s[1])*mpp; };
  let sw=0, se=0; const near=P.map(p=>{ const e=err(F,p); sw+=p.w; se+=p.w*e*e; return {n:p.n, km:+(Math.hypot(p.m[0]-at[0],p.m[1]-at[1])/1000).toFixed(2), m:Math.round(e), p}; }).sort((x,y)=>x.km-y.km);
  near.slice(0,3).forEach(q=>{ q.left_out_m=Math.round(err(affine(P.filter(x=>x!==q.p),at),q.p)); });
  out[key]=out[key]||{}; out[key][w.id]={sheet:sid, m_per_px:+mpp.toFixed(2), rms_m:Math.round(Math.sqrt(se/sw)), points:P.length, near:near.slice(0,5).map(({p,...r})=>r), centre:F.f(at).map(v=>+v.toFixed(1)),
    ring:w.ring.filter(r=>r.area_km2>0.001).map(r=>r.jtsk.map(q=>F.f(q).map(v=>+v.toFixed(1)))), affine:{at,a:F.a,b:F.b}};
  const o=out[key][w.id]; console.log(w.id,"sheet",o.sheet,"centre",o.centre.join(","),"|",o.m_per_px,"m/px | weighted rms",o.rms_m,"m |",o.near.map(n=>n.n+" "+n.km+" km: "+n.m+(n.left_out_m?" (left out "+n.left_out_m+")":"")).join("; ")); }
fs.writeFileSync(path.join(D,"first-survey-fit.json"),JSON.stringify(out)+"\n");

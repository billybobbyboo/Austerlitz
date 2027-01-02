/* "The streams' true courses", step one (January 2027): what the new line, the pond and the relief's new fit move, between a tree before the step and one after
   it (each with node_modules, _world_mod.js and _clock.js: node tools/mk-world-mod.js, node tools/mk-helpers.js). After tools/final-stage4-wp04b/consequences.js,
   in parts that can run side by side:
     node tools/goldbach/consequences.js BASE CAND cover|beds|eyes|plan|heights [OUT.json]
   cover    the land cover's classes on a 1-unit world grid
   beds     every stream's rises against its flow of 1 m or more, every 0.5 world units, outside the meres' and the pond's ice; the Goldbach's largest at the
            line's own corners too (the reading docs/streams-evidence/README.md section 11 gives)
   eyes     "Whose eyes?": app.js's own knowledgeOf for every formation from both headquarters every 10 minutes, 04:00 to 17:00
   plan     the buildings and the trees, village by village and wood by wood: which are identical; planned with the meres' ice in place, as the page plans them
            (the planner keeps off the ice, and no tree is drawn on it: without the ice the first run of this missed that Telnitz had lost its church), and
            whether every church and chapel is there
   heights  km2 of the frame that change by more than 5 and 10 m, the formations' ground, the surveyed places */
"use strict";
const fs=require("fs"), path=require("path"), vm=require("vm"), [BASE,CAND]=process.argv.slice(2,4).map(p=>path.resolve(p)), PART=process.argv[4], OUT=process.argv[5];
const L=require("../audit-post8/geography/lib.js"), A=L.load(BASE), B=L.load(CAND), KM=A.GEOREF.KM_PER_MAP, out={part:PART};
const N=["field","meadow","marsh","water","wood","village","vineyard","track"], r1=v=>+v.toFixed(1), el=(G,p)=>{ const w=G.W(p[0],p[1]); return G.GEOREF.elevM(G.height(w[0],w[1])); };
if(PART==="cover"){ let n=0, ch=0; const mv={}, a={}, b={}; for(let z=-125;z<=125;z++) for(let x=-170;x<=170;x++){ const p=N[A.coverClass(x,z,A.localHeight(x,z))], q=N[B.coverClass(x,z,B.localHeight(x,z))]; n++; a[p]=(a[p]||0)+1; b[q]=(b[q]||0)+1; if(p!==q){ ch++; mv[p+" -> "+q]=(mv[p+" -> "+q]||0)+1; } } Object.assign(out,{points:n,changed:ch,moves:mv,before:a,after:b}); }
if(PART==="beds"){ const ice=(G,w)=>{ const M=[[G.SATS,28,10.5],[G.MENI,23,9]]; if(M.some(m=>Math.hypot((w[0]-m[0][0])/m[1],(w[1]-m[0][1])/m[2])<1)) return true; return G.pondIn?G.pondIn(w[0],w[1])>0:false; };
  const rises=(G,P)=>{ const o=[]; let lo=1e9, loP=null, run=null, big=0, prev=false; for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))); for(let k=0;k<n;k++){ const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n], w=G.W(p[0],p[1]); if(ice(G,w)){ lo=1e9; run=null; continue; } const e=G.GEOREF.elevM(G.height(w[0],w[1])); if(e<=lo){ lo=e; loP=p; run=null; } else { if(!run){ run={from:loP.map(r1),rise:0}; o.push(run); } if(e-lo>run.rise){ run.rise=e-lo; run.to=p.map(r1); } } } } return o.filter(q=>q.rise>=1).map(q=>({from:q.from,to:q.to,rise_m:r1(q.rise)})).concat([{largest_m:r1(Math.max(0,...o.map(q=>q.rise)))}]); };
  const S=G=>[["Goldbach",G.GOLDBACH_M],["Littawa",G.LITAVA_M]].concat(G.BROOKS_M.map((b,i)=>["brook from "+b[0],b])); out.before={}; out.after={}; S(A).forEach(([n,P])=>out.before[n]=rises(A,P)); S(B).forEach(([n,P])=>out.after[n]=rises(B,P));
  out.goldbach_at_its_corners_m=[A,B].map(G=>{ let lo=1e9, r=0; G.GOLDBACH_M.filter(p=>p[1]>100&&!ice(G,G.W(p[0],p[1]))).forEach(p=>{ const e=el(G,p); if(e<lo) lo=e; else r=Math.max(r,e-lo); }); return r1(r); }); }
if(PART==="eyes"){ const grab=(R,re)=>{ const m=fs.readFileSync(path.join(R,"app.js"),"utf8").match(re); if(!m) throw new Error(String(re)); return m[0]; };
  [[A,BASE],[B,CAND]].forEach(([G,R])=>vm.runInContext(grab(R,/\nvar EYE_OBSERVER_M=[^\n]*/)+"\n"+grab(R,/\nfunction hasLOS\([\s\S]*?\n\}\n/)+"\nvar knowCache={}, knowKey='', commandView='none', curPhase=0;\n"+grab(R,/\nfunction knowledgeOf\([\s\S]*?\n\}\n/),G));
  const know=(G,v,id,t)=>{ vm.runInContext("clock="+t+"; curPhase=phaseAt(clock); commandView='"+v+"'; knowKey='';",G); return G.knowledgeOf(id); };
  ["fr","al"].forEach(v=>{ let n=0, d=0; const mv={}, by={}; for(let t=240;t<=1020;t+=10) Object.keys(A.FORMATIONS).forEach(id=>{ const a=know(A,v,id,t), b=know(B,v,id,t); if(a==="own"&&b==="own") return; n++; if(a!==b){ d++; mv[a+" -> "+b]=(mv[a+" -> "+b]||0)+1; (by[id]=by[id]||[]).push(A.fmtClock(t)+" "+a+" -> "+b); } }); out[v]={readings:n,changed:d,moves:mv,by}; }); }
if(PART==="plan"){ const run=G=>{ vm.runInContext("groundMesh={geometry:groundGeometry()}; waterMeshes.length=0; iceRims.length=0; buildWater({add:function(){}}); var __WP=woodsPlan(); var __B=planBuildings8g(__WP.broad.concat(__WP.conif));",G); const b={}, t={village:{},wood:{}};
    G.__B.forEach(q=>{ if(q.R) (b[q.village]=b[q.village]||[]).push([q.part||"",+q.R.x.toFixed(3),+q.R.z.toFixed(3),+q.R.t.toFixed(3)].join(" ")); });
    /* the villages' trees come village by village from the plan's own order: VILLAGES with three trees a size */
    let k=0; const V=G.__WP.broad.filter(q=>q[4]==="village"); G.VILLAGES.forEach(v=>{ if(v[3]<7) return; const n=Math.round(v[3]*1.1); t.village[v[0]]=V.slice(k,k+n).filter(q=>!G.inMereDisc(q[0],q[2])).map(q=>q[0].toFixed(3)+" "+q[2].toFixed(3)); k+=n; });
    const W=G.__WP.broad.concat(G.__WP.conif).filter(q=>q[4]==="wood"); W.forEach(q=>{ let best=null; G.WOODS.forEach((w,i)=>{ const c=G.W(w.c[0],w.c[1]), d=Math.hypot(c[0]-q[0],c[1]-q[2]); if(!best||d<best.d) best={d,n:String(w.c)}; }); (t.wood[best.n]=t.wood[best.n]||[]).push(q[0].toFixed(3)+" "+q[2].toFixed(3)); }); return {b,t}; };
  const a=run(A), b=run(B), cmp=(x,y)=>{ const o={same:[],changed:{}}; [...new Set(Object.keys(x).concat(Object.keys(y)))].forEach(k=>{ const p=(x[k]||[]).slice(), q=y[k]||[]; let n=0; q.forEach(r=>{ const i=p.indexOf(r); if(i>=0) p.splice(i,1); else n++; }); if(!n&&!p.length) o.same.push(k); else o.changed[k]={was:(x[k]||[]).length,is:q.length,kept:q.length-n}; }); return o; };
  Object.assign(out,{buildings:cmp(a.b,b.b),village_trees:cmp(a.t.village,b.t.village),woods:cmp(a.t.wood,b.t.wood),churches_missing:[A,B].map(G=>G.CHURCHES.concat(G.CHAPELS).filter(n=>!G.__B.places[n]||!G.__B.places[n].church))}); }
if(PART==="heights"){ let c5=0, c10=0, big={d:0}; for(let y=0;y<=500;y+=2) for(let x=0;x<=680;x+=2){ const d=el(B,[x,y])-el(A,[x,y]); if(Math.abs(d)>5) c5++; if(Math.abs(d)>10) c10++; if(Math.abs(d)>Math.abs(big.d)) big={d:r1(d),at:[x,y]}; } out.km2_by_more_than_5m=r1(c5*4*KM*KM); out.km2_by_more_than_10m=r1(c10*4*KM*KM); out.largest=big;
  const F=[]; Object.keys(B.FORMATIONS).forEach(id=>{ const f=B.FORMATIONS[id]; if(f.track) Object.keys(f.track).forEach(k=>{ const p=f.track[k]&&f.track[k].p; if(p) F.push([id+"@"+k,r1(el(B,p)-el(A,p))]); }); }); out.positions=F.length; out.positions_by_more_than_5m=Object.fromEntries(F.filter(q=>Math.abs(q[1])>5).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])));
  out.places=Object.fromEntries(Object.entries(B.GEOREF.GT).map(([k,g])=>[k,[r1(el(A,g.map)),r1(el(B,g.map))]]).filter(q=>Math.abs(q[1][0]-q[1][1])>=0.3)); }
if(OUT) fs.writeFileSync(OUT,JSON.stringify(out,null,1).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g,"[$1,$2]")+"\n");
console.log(JSON.stringify(out).slice(0,6000));

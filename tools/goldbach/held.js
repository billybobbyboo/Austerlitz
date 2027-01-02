/* "The streams' true courses", step one (January 2027): the ground tools/relief-fit.js holds where the fit has no better witness, read once on the relief
   before this step and kept in docs/goldbach-2027-01/relief/held.json: the valley's grid points north of map y 80, the hills by
   Horrakow and above the Santon, which no fit has reached (WP-04b's began at y 150) and the beds of the Littawa and of BROOKS[0] to [2] away from both lines of the Goldbach.
     node tools/goldbach/held.js BASE     BASE: a tree with the sources before this step (git archive 5863793) and its _world_mod.js (node tools/mk-world-mod.js) */
"use strict";
const fs=require("fs"), path=require("path"), ROOT=path.join(__dirname,"..",".."), BASE=path.resolve(process.argv[2]);
const B=require(path.join(BASE,"_world_mod.js")), N=require(path.join(ROOT,"_world_mod.js")), G=require(path.join(ROOT,"geo.js")), D=path.join(ROOT,"docs","goldbach-2027-01");
const at=p=>{ const w=B.W(p[0],p[1]); return +G.elevM(B.height(w[0],w[1])).toFixed(2); }, near=(p,L)=>N.polyDist(p[0],p[1],L);
const inMere=p=>{ const a=(p[0]-268)/62, b=(p[1]-421)/26, c=(p[0]-187)/52, d=(p[1]-457)/22; return a*a+b*b<1||c*c+d*d<1; };   /* as WP-04b left the meres' beds out */
const north=JSON.parse(fs.readFileSync(path.join(D,"dem","req-valley.json"))).map(p=>p.map).filter(p=>p[1]<80&&near(p,N.GOLDBACH_M)>=8).map(p=>[p[0],p[1],at(p)]);
const beds=[]; [["LITAVA_M",B.LITAVA_M]].concat([0,1,2].map(i=>["BROOKS_M["+i+"]",B.BROOKS_M[i]])).forEach(([n,L])=>{ for(let i=0;i<L.length-1;i++){ const a=L[i], b=L[i+1], m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);
  for(let k=0;k<=m;k++){ const p=[a[0]+(b[0]-a[0])*k/m, a[1]+(b[1]-a[1])*k/m]; if(near(p,N.GOLDBACH_M)<14||near(p,B.GOLDBACH_M)<14||inMere(p)) continue; beds.push([+p[0].toFixed(2),+p[1].toFixed(2),at(p),n]); } } });
fs.writeFileSync(path.join(D,"relief","held.json"),JSON.stringify({what:"metres on the relief before the step, at map points: [x, y, m]",base:"5863793 (world.js before the step)",north,beds}).replace(/\],\[/g,"],\n[")+"\n");
console.log("held: "+north.length+" points north of y 80, "+beds.length+" on the other streams' beds");

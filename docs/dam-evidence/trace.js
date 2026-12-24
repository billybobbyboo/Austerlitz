/* The dam between the Satschan and Menitz meres (data task, 24 December 2026): the road traced on the Second Military Survey (1836-52), pixel by pixel,
   to WGS84 and to map units (geo.js), with each point's distance to the nearest of today's roads and tracks (OpenStreetMap). Writes trace.json.
   node docs/dam-evidence/trace.js [--osm raw.xml]   (raw.xml: the OSM extract of 16.70,49.08,16.76,49.10; without it the distances of the last run are kept)
   The survey: CENIA's WMTS (tiles in trace.json with their sizes and sha256), level 9, 2.00025 m a pixel, in S-JTSK; its mosaic of rows 246-248, columns
   324-328 begins at E0, N0. The transform is docs/stage8-evidence/8h/geo/krovak.js. Nothing here is read by the map. */
"use strict";
const fs=require("fs"), path=require("path"), K=require("../stage8-evidence/8h/geo/krovak.js"), G=require("../../geo.js"), OUT=path.join(__dirname,"trace.json");
const old=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,"utf8")):{};
const E0=-593182.528, N0=-1171935.488, RES=2.00025;
/* px, py on the mosaic: the road from the sheet's northern edge to the dam, then the dam from its western bridge to Satschan */
const APPROACH=[[850,380],[765,540],[760,660]], DAM=[[735,768],[752,775],[800,777],[860,783],[920,798],[980,815],[1018,824],[1060,838],[1130,857],[1200,869],[1240,873],[1285,848]];
const oi=process.argv.indexOf("--osm"), osm=oi>0?fs.readFileSync(process.argv[oi+1],"utf8"):null, ROADS=[];
if(osm){ const N={}; for(const m of osm.matchAll(/<node id="(\d+)"[^>]*?lat="([-\d.]+)" lon="([-\d.]+)"/g)) N[m[1]]=K.toJTSK(+m[2],+m[3]);
  for(const m of osm.matchAll(/<way id="(\d+)"[^>]*>([\s\S]*?)<\/way>/g)){ const c=/<tag k="highway" v="(primary|secondary|tertiary|unclassified|track|residential)"/.exec(m[2]), r=/<tag k="ref" v="(\d+)"/.exec(m[2]);
    if(c) ROADS.push({ref:r?"II/"+r[1]:c[1], p:[...m[2].matchAll(/<nd ref="(\d+)"/g)].map(a=>N[a[1]]).filter(Boolean)}); } }
const dSeg=(p,a,b)=>{ const x=b[0]-a[0], y=b[1]-a[1], t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1))); return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y); };
const row=(kind,was)=>(q,i)=>{ const j=[E0+q[0]*RES,N0-q[1]*RES], w=K.fromJTSK(j[0],j[1]), m=G.toMap(w[0],w[1]); let b=null;
  ROADS.forEach(r=>{ for(let k=1;k<r.p.length;k++){ const d=dSeg(j,r.p[k-1],r.p[k]); if(!b||d<b.m) b={m:d,ref:r.ref}; } });
  return {px:q, wgs84:w.map(v=>+v.toFixed(6)), map:m.map(v=>+v.toFixed(1)), today:b?{road:b.ref,m:Math.round(b.m)}:((was||[])[i]||{}).today}; };
const approach=APPROACH.map(row("approach",old.approach)), dam=DAM.map(row("dam",old.dam));
let km=0; dam.forEach((o,i)=>{ if(i) km+=G.kmBetween(dam[i-1].map,o.map); });
const res=Object.assign({},old,{survey:"Second Military Survey, 1836-52 (CENIA)", level:9, mPerPx:RES, origin:[E0,N0], approach, dam, damKm:+km.toFixed(2), damWorstToToday:Math.max(...dam.map(o=>o.today?o.today.m:NaN))});
fs.writeFileSync(OUT,JSON.stringify(res,null,1)+"\n");
console.log("the dam "+res.damKm+" km, at most "+res.damWorstToToday+" m from today's road"); approach.concat(dam).forEach(o=>console.log(o.px.join(),o.wgs84.join(),o.map.join(),JSON.stringify(o.today)));

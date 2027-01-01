#!/usr/bin/env node
/* The streams as world.js draws them (GOLDBACH_M, LITAVA_M, BROOKS_M, read from the file, nothing typed here), the meres' and the villages' places, and today's
   watercourses (ZABAGED, CUZK's topographic base, layer 93, asked for the field's box on 1 January 2027 and given on the command line), each in map units
   (GEOREF) and in EPSG:5514 (docs/stage8-evidence/8h/geo/krovak.js), the frame of every map read here.
     node docs/streams-evidence/scripts/lines.js [zabaged_93.json]      writes data/drawn.json and, with the file, data/today.json */
"use strict";
const fs=require("fs"), path=require("path"), R=path.join(__dirname,"..","..",".."), D=path.join(__dirname,"..","data"), K=require(path.join(R,"docs/stage8-evidence/8h/geo/krovak.js")), G=require(path.join(R,"geo.js"));
const src=fs.readFileSync(path.join(R,"world.js"),"utf8"), grab=n=>{ const i=src.search(new RegExp("var "+n+"\\s*=\\s*\\[")), a=src.indexOf("[",i); let d=0,j=a; for(;;j++){ if(src[j]==="[") d++; else if(src[j]==="]"&&--d===0) break; else if(src.startsWith("/*",j)) j=src.indexOf("*/",j)+1; } return (new Function("return "+src.slice(a,j+1)))(); };
const r1=v=>+v.toFixed(1), j=p=>{ const g=G.toGeo(p[0],p[1]); return K.toJTSK(g[0],g[1]).map(r1); }, m=q=>{ const g=K.fromJTSK(q[0],q[1]); return G.toMap(g[0],g[1]).map(v=>+v.toFixed(2)); };
const B=grab("BROOKS_M"), L={goldbach:grab("GOLDBACH_M"), littawa:grab("LITAVA_M")}; B.forEach((b,i)=>{ L["brook"+i]=b; });
const V=grab("VILLAGES").map(v=>({n:v[0], map:[v[1],v[2]], jtsk:j([v[1],v[2]])}));
const GT=Object.keys(G.GT).map(k=>({k, n:G.GT[k].n, jtsk:K.toJTSK(G.GT[k].lat,G.GT[k].lon).map(r1), map:G.toMap(G.GT[k].lat,G.GT[k].lon).map(v=>+v.toFixed(2))}));
const roads=grab("ROADS").map(r=>({n:r.n, map:r.p, jtsk:r.p.map(j)}));
const flat=s=>s.replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g,"[$1,$2]");
fs.writeFileSync(path.join(D,"drawn.json"),flat(JSON.stringify({what:"the streams as world.js draws them, in map units and EPSG:5514", streams:Object.fromEntries(Object.keys(L).map(k=>[k,{map:L[k],jtsk:L[k].map(j)}])), villages:V, gt:GT, roads},null,1))+"\n");
console.log(Object.keys(L).map(k=>k+" "+L[k].length).join("; "),"| villages",V.length);
if(process.argv[2]){ const z=JSON.parse(fs.readFileSync(process.argv[2])), o={};
  z.features.forEach(f=>{ const n=f.attributes.jmeno; if(!n) return; f.geometry.paths.forEach(p=>{ const q=p.map(a=>[r1(a[0]),r1(a[1])]); if(q.some(a=>{ const w=m(a); return w[0]>0&&w[0]<680&&w[1]>0&&w[1]<500; })) (o[n]=o[n]||[]).push(q); }); });
  const keep=["Říčka (Zlatý potok)","Roketnice","Tvaroženský potok","Pracký potok","Litava (Cézava)","Rakovec","Dunávka","Křenovický potok","Holubický potok","Blažovický potok","Mlýnský náhon","Romza"]; const named=Object.keys(o);
  const all=z.features.filter(f=>!f.attributes.jmeno).map(f=>f.geometry.paths.map(p=>p.map(a=>[r1(a[0]),r1(a[1])]))).flat().filter(p=>p.some(a=>{ const w=m(a); return w[0]>100&&w[0]<560&&w[1]>20&&w[1]<500; }));
  fs.writeFileSync(path.join(D,"today.json"),JSON.stringify({what:"today's watercourses (ZABAGED layer 93, CUZK), EPSG:5514; unnamed ones within the field's middle", named:o, unnamed:all})+"\n"); console.log(named.join(", "),"| unnamed",all.length); }

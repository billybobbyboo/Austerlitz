#!/usr/bin/env node
/* PR 11, the reading part: the seven woods that name no source (WOODS in world.js, all but the first), each as the LANDSCAPE draws it:
   the region where drawnCover(x, z) is class 4 (wood), traced with world.js's own coverRings, as the paper map traces it. Nothing is
   typed here: the outlines come from the code. Each ring is written in map units, in WGS 84 (GEOREF.toGeo) and in S-JTSK / Krovak East
   North, EPSG:5514 (docs/stage8-evidence/8h/geo/krovak.js), the frame of CENIA's tiles.
     node docs/pr11-woods-evidence/scripts/outlines.js      writes data/outlines.json */
"use strict";
const fs=require("fs"), path=require("path"), R=path.join(__dirname,"..","..","..");
const W=require(path.join(R,"tools/stage2/wmodel.js")).load(["buildCover","buildCoverMl","drawnCover","covAt","covWood","covVill","coverRings","ringInside","WOODS","W","GEOREF","ell"]);
const K=require(path.join(R,"docs/stage8-evidence/8h/geo/krovak.js")), G=W.GEOREF;
W.buildCover(); W.buildCoverMl();
/* short ids, used in every file of this folder; the comment beside each entry of WOODS gives the name */
const ID={"76,396":["W1","Raigern woods"],"229,253":["W2","copse west of the plateau"],"235,64":["W3","copse behind the Santon"],"461,151":["W4","east of Krzenowitz"],
  "198,478":["W5","below the Menitz mere"],"611,305":["W6","far east"],"394,423":["W7","south-east"]};
const toMap=p=>[p[0]*G.MAP_PER_WORLD+G.WORLD_ORIGIN[0],p[1]*G.MAP_PER_WORLD+G.WORLD_ORIGIN[1]];
const area=r=>{ let s=0; for(let i=0,j=r.length-1;i<r.length;j=i++) s+=r[j][0]*r[i][1]-r[i][0]*r[j][1]; return Math.abs(s)/2; };
const rings=W.coverRings(null,0,(x,z)=>W.covAt(W.covWood,x,z)>0.5&&W.drawnCover(x,z)===4);
const out={what:"the seven woods of WOODS that name no source, as the landscape draws them", from:"world.js: WOODS, coverClass, drawnCover, coverRings", woods:[]};
W.WOODS.slice(1).forEach(wd=>{
  const id=ID[wd.c[0]+","+wd.c[1]]; if(!id) throw new Error("a wood without an id: "+wd.c);
  /* the ring belongs to the wood whose ellipse holds its first point most nearly */
  const own=rings.filter(r=>{ const e=W.WOODS.slice(1).map(o=>W.ell(r[0][0],r[0][1],o.c,o.rx,o.ry)); return W.WOODS.slice(1)[e.indexOf(Math.min(...e))]===wd&&Math.min(...e)<1.3; });
  const conv=r=>r.map(p=>{ const m=toMap(p), g=G.toGeo(m[0],m[1]), j=K.toJTSK(g[0],g[1]); return {m,g,j}; });
  const rr=own.map(r=>{ const c=conv(r); return {area_km2:+(area(c.map(q=>q.j))/1e6).toFixed(4),
    map:c.map(q=>q.m.map(v=>+v.toFixed(2))), wgs84:c.map(q=>q.g.map(v=>+v.toFixed(6))), jtsk:c.map(q=>q.j.map(v=>+v.toFixed(1)))}; }).sort((a,b)=>b.area_km2-a.area_km2);
  const all=[].concat(...rr.map(r=>r.jtsk)), xs=all.map(p=>p[0]), ys=all.map(p=>p[1]);
  const c=G.toGeo(wd.c[0],wd.c[1]), cj=K.toJTSK(c[0],c[1]);
  /* an outer ring minus the rings inside it */
  let A=0; own.forEach(r=>{ const inside=own.filter(o=>o!==r&&W.ringInside(r[0],o)).length%2; A+=(inside?-1:1)*area(conv(r).map(q=>q.j)); });
  out.woods.push({id:id[0], name:id[1], declared:{c:wd.c,rx:wd.rx,ry:wd.ry,rot:wd.rot,n:wd.n,conifer:wd.conifer}, centre_wgs84:c.map(v=>+v.toFixed(6)), centre_jtsk:cj.map(v=>+v.toFixed(1)),
    drawn_km2:+(A/1e6).toFixed(3), rings:rr.length, box_jtsk:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)].map(v=>+v.toFixed(1)), ring:rr});
  const o=out.woods[out.woods.length-1];
  console.log(o.id,o.name,"| centre",c.map(v=>v.toFixed(5)).join(", "),"| drawn",o.drawn_km2,"km2 in",rr.length,"ring(s):",rr.map(r=>r.area_km2).join(", "),"| box",(o.box_jtsk[2]-o.box_jtsk[0]).toFixed(0)+" x "+(o.box_jtsk[3]-o.box_jtsk[1]).toFixed(0)+" m");
});
console.log("rings in all",rings.length);
fs.writeFileSync(path.join(__dirname,"..","data","outlines.json"),JSON.stringify(out,null,1).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g,"[$1,$2]")+"\n");

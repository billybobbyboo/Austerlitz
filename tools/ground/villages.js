/* The villages as the page plans them on a tree: for each, the farmsteads the build asks for (VILLAGES) and holds, and every kind of building part; the churches and chapels
   missing. Planned with the meres' ice in place, as at boot (after tools/goldbach/consequences.js, "plan").
     node tools/ground/villages.js [TREE]      a tree with node_modules; prints, writes nothing */
"use strict";
const path=require("path"), vm=require("vm"), L=require("../audit-post8/geography/lib.js"), R=path.resolve(process.argv[2]||path.join(__dirname,"..","..")), G=L.load(R,{clock:false});
vm.runInContext("buildCover(); groundMesh={geometry:groundGeometry()}; waterMeshes.length=0; iceRims.length=0; buildWater({add:function(){}}); var __WP=woodsPlan(); var __B=planBuildings8g(__WP.broad.concat(__WP.conif));",G);
const V={}; G.VILLAGES.forEach(v=>V[v[0]]={want:v[3],farms:0,parts:{}}); G.__B.forEach(q=>{ const v=V[q.village]; if(!v) return; const k=q.part||q.church||"?"; v.parts[k]=(v.parts[k]||0)+1; if(q.part==="long range") v.farms++; });
Object.keys(V).forEach(k=>console.log((V[k].farms===V[k].want?"  ":"! ")+k.padEnd(20)+V[k].farms+" of "+V[k].want+" farmsteads   "+Object.keys(V[k].parts).map(p=>p+" "+V[k].parts[p]).join(", ")));
const has=n=>G.__B.some(q=>q.village===n&&(q.church||q.part==="church"||q.part==="chapel")); console.log("without the church or chapel the list gives them: "+(G.CHURCHES.concat(G.CHAPELS||[]).map(c=>typeof c==='string'?c:c.v||c.village||c[0]).filter(n=>!has(n)).join(", ")||"none"));

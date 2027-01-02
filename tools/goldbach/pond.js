/* "The streams' true courses", step one (January 2027): how near the Kobelnitz pond's ice, as the landscape shows it, comes to the outline of 1825 it is made
   from, and where the brook as drawn meets the Menitz mere's ice. On the drawn ground at the default factor, with world.js's own buildWater.
     node tools/goldbach/pond.js        prints; nothing is written */
"use strict";
const fs=require("fs"), path=require("path"); process.chdir(path.join(__dirname,"..",".."));
global.GEOREF=require("../../geo.js"); global.THREE=require("three"); (0,eval)(["data.js","tokens.js","world.js"].map(f=>fs.readFileSync(f,"utf8")).join("\n;\n")+`
;buildCover(); buildGrid(); groundMesh={geometry:groundGeometry()}; scaleGround(groundMesh.geometry); var __S={o:[],add:function(m){ this.o.push(m); }}; buildWater(__S);`);
const P=POND.poly.map(p=>W(p[0],p[1])), M=GEOREF.M_PER_WORLD, ice=MERE_ICE.find(m=>m.userData.mere[4]), lev=ice.position.y, back=p=>[+(p[0]*2+340).toFixed(1),+(p[1]*2+250).toFixed(1)];
/* the shore the eye sees: from each of 360 points of the outline inward (toward the nearest of a fine grid of the ice), how far the ground still hides the ice */
let nIn=0, nIce=0, br=0; const st=0.1, bx=polyWorld(POND).box, seen=[]; for(let x=bx[0];x<=bx[2];x+=st) for(let z=bx[1];z<=bx[3];z+=st){ if(!inPolyW(x,z,polyWorld(POND))) continue; nIn++; if(groundY(x,z)<lev){ nIce++; seen.push([x,z]); } else if(polyDist(x,z,GOLDBACH)<4.6*RIBBON_W.land.stream/2) br++; }
const ha=n=>+(n*st*st*M*M/1e4).toFixed(1), d=[]; for(let k=0;k<360;k++){ const s=k/360*P.length, i=Math.floor(s), u=s-i, a=P[i], b=P[(i+1)%P.length], p=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]; let q=1e9; for(const c of seen){ const e=(c[0]-p[0])**2+(c[1]-p[1])**2; if(e<q) q=e; } d.push([Math.sqrt(q)*M,p]); }
const v=d.map(x=>x[0]).sort((a,b)=>a-b), worst=d.reduce((a,b)=>b[0]>a[0]?b:a);
console.log("the outline of 1825: "+ha(nIn)+" ha, 33 points, none left out; its ice as the landscape shows it "+ha(nIce)+" ha; under the brook's own ribbon "+ha(br)+" ha");
console.log("from the outline inward to the ice seen: median "+v[180].toFixed(0)+" m, nine tenths within "+v[324].toFixed(0)+" m, at most "+worst[0].toFixed(0)+" m at map "+back(worst[1]));
console.log("the pond's ice at "+(GEOREF.elevM(lev/displayScale())).toFixed(1)+" m, the Menitz mere's at "+GEOREF.elevM(MERE_ICE[1].position.y/displayScale()).toFixed(1)+", the Satschan mere's at "+GEOREF.elevM(MERE_ICE[0].position.y/displayScale()).toFixed(1)+" m, each at the default factor");
console.log("the brook as drawn: "+goldbachShown().map(g=>back(g[0])+" to "+back(g[g.length-1])).join(" and ")+"; on the landscape on to the ice, "+goldbachMouths().map(g=>back(g[0])+" to "+back(g[g.length-1])).join(" and "));
console.log("the outline's nearest to the brook's line: "+(Math.min(...d.map(x=>polyDist(x[1][0],x[1][1],GOLDBACH)))*M).toFixed(0)+" m; the brook drawn "+(4.6*RIBBON_W.land.stream*M).toFixed(0)+" m wide");

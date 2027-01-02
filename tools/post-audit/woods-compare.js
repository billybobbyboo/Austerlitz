#!/usr/bin/env node
/* The roadmap of 1 January 2027's PR 11 (docs/ui-ux-audit-2026-12-31-dcf01b4/GRAPHICS.md; F-43, F-44): what a change of WOODS does to everything else, headless. Two builds' trees,
   bushes, buildings, drawn cover and headquarters' readings are written out and compared. From each build's repository root, its bundle.js built (python3 build.py):
     node tools/post-audit/woods-compare.js --dump <out.json>
   and then, anywhere:
     node tools/post-audit/woods-compare.js <before.json> <after.json>    exit 1 if a building, a village's or garden's tree, a bank bush or a reading moved
   Measurement code only; not strict, because runtime-test.js's prelude, which it runs, is not. */
const fs=require("fs"), argv=process.argv.slice(2);
if(argv[0]!=="--dump"){
  const [A,B]=argv.map(f=>JSON.parse(fs.readFileSync(f,"utf8"))), J=JSON.stringify, N=["field","meadow","marsh","water","wood","village","vineyard","track"]; let bad=0;
  const same=(what,a,b,n)=>{ const ok=J(a)===J(b); if(!ok) bad++; console.log((ok?"same    ":"MOVED   ")+what+" ("+n+")"); };
  const of=(o,k)=>o.trees.concat(o.scrub).filter(t=>t[0]===k).map(t=>J(t.slice(1,5))).sort();
  same("the buildings, to the last coordinate",A.bldg,B.bldg,A.bldg.length); [["village","the villages' trees, their places and sizes"],["garden","the garden's trees"],["stream","the bushes along the streams"]].forEach(q=>same(q[1],of(A,q[0]),of(B,q[0]),of(A,q[0]).length+", "+of(B,q[0]).length));
  same("who knows whom and where every formation stands, both readings, every ten minutes",A.readings,B.readings,A.readings);
  const kinds=o=>{ const k={wood:0,village:0,conifer:o.conifers.length,edge:0,stream:0,garden:0}; o.trees.concat(o.scrub).forEach(t=>k[t[0]]++); return k; }; console.log("trees and bushes by kind, was "+J(kinds(A))+"\n                          is  "+J(kinds(B)));
  const ch={}; let n=0; for(let i=0;i<A.cover.length;i++) if(A.cover[i]!==B.cover[i]){ n++; const k=N[A.cover[i]]+" to "+N[B.cover[i]]; ch[k]=(ch[k]||0)+1; } console.log("the drawn cover at "+A.cover.length+" points, one a world unit: "+n+" changed, "+J(ch));
  process.exit(bad?1:0);
}
require=require("module").createRequire(process.cwd()+"/runtime-test.js");
const src=fs.readFileSync("runtime-test.js","utf8"), pre=src.split("/* ---- drive the whole application")[0], OUT=argv[1];
eval(pre+"\n"+(function(){
  const M=new THREE.Matrix4(), P=new THREE.Vector3(), Q=new THREE.Quaternion(), S=new THREE.Vector3(), r=x=>Math.round(x*1e4)/1e4, C=[];
  const inst=im=>{ const a=[], K=im.userData.kinds||[]; for(let i=0;i<im.count;i++){ im.getMatrixAt(i,M); M.decompose(P,Q,S); a.push([K[i],r(P.x),r(P.y),r(P.z),r(S.x)]); } return a; };
  for(let z=-150;z<=150;z++) for(let x=-170;x<=170;x++) C.push(drawnCover(x,z));
  const H=require("crypto").createHash("md5"); ["fr","al"].forEach(v=>{ setCommandView(v); for(let t=T_MIN;t<=1080;t+=10){ setClock(t,{instant:true,camera:false}); Object.keys(FORMATIONS).forEach(id=>{ if(FORMATIONS[id].track&&posNow(id)) H.update(id+t+v+knowledgeOf(id)+JSON.stringify(posNow(id))); }); } });
  fs.writeFileSync(OUT,JSON.stringify({trees:[].concat(...world.trees.children.map(inst)), conifers:[].concat(...world.conifers.children.map(inst)), scrub:inst(world.scrub), cover:C.join(""), readings:H.digest("hex"),
    bldg:(BLDG||[]).map(b=>{ const R=b.R||{}; return [b.village,b.part,R.x,R.z,R.a,R.b,R.t]; })}));
}).toString().replace(/^function\(\)\{|\}$/g,"")+"\nconsole.warn=origWarn; console.log('written '+OUT);");

#!/usr/bin/env node
/* The negative controls of the dam between the Satschan and Menitz meres (a data task, 24 December 2026; docs/dam-evidence/): each rule that holds it, run
   on a copy with the one thing it guards broken, must fail and say so; the tree as it is must pass. "geo": geo-test.js on a changed copy of the
   tree. "page": the self-test's own measure of the roads (AUSTERLITZ_DEBUG.cover.roads, its check "roads and streams: every vertex stands at its lift")
   on a changed copy of the built page, at 1x, 4x and 10.33x. The working tree is only read. About a minute.
   node tools/post-audit/dam-mutate.js [--only word] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process"), {chromium}=require("playwright"), TR=require("../visual/three-route.js");
const ROOT=path.resolve(__dirname,"..",".."), HTML="austerlitz-command-map.html", oi=process.argv.indexOf("--only"), ONLY=oi>0?process.argv[oi+1]:"", TMP=fs.mkdtempSync(path.join(os.tmpdir(),"dam-"));
/* [name, file, was, is, the failure expected (null: the control, which passes)] */
const GEO=[
  ["the tree as it is",null,null,null,null],
  ["a point of the dam 0.2 km off the survey's line","world.js","[238.1,454.5],[245.4,453.6]","[238.1,460],[245.4,453.6]",/the road over the dam as the survey/],
  ["the road short of Satschan","world.js","[254.1,449.2],[262,444]]","[254.1,449.2]]",/one road on an embankment/],
  ["the road no embankment","world.js","w:1.2, bank:true,","w:1.2,",/one road on an embankment/],
  ["Dokhturov over the ice again","data.js","9:{p:[276,458],cf:\"C\",st:\"retreating\",via:[[225,413],[214,431],[216.3,444.4],[219,451.5],[220.3,458.4],[227.9,456.1],[238.1,454.5],[249.7,452.6],[254.1,449.2],[262,446]]","9:{p:[276,458],cf:\"C\",st:\"retreating\",via:[[262,446]]",/dok@9 marches over the dam/],
  ["the survey's line moved","docs/dam-evidence/trace.json","49.087121","49.089121",/the road over the dam as the survey/]
], PAGE=[
  ["the page as it is",[],null],
  ["the road no embankment",[["w:1.2, bank:true,","w:1.2,"]],/on the ice 0/],
  ["the ice ignored",[["return D.bank?iceTop(h,x,z):h;","return h;"]],/off its lift/],
  ["draped before the meres' levels",[["  DRAPED.forEach(drape);   /* after the meres' levels","  /* after the meres' levels"],["  waterMeshes.concat(iceRims).forEach(function(m){ if(m.userData.mere) m.position.y","  DRAPED.forEach(drape);\n  waterMeshes.concat(iceRims).forEach(function(m){ if(m.userData.mere) m.position.y"]],/off its lift/]
];
const change=(f,was,is)=>{ const t=fs.readFileSync(f,"utf8"), n=t.split(was).length-1; if(n!==1) throw new Error("the text to break stands "+n+" times: "+was.slice(0,60)); fs.writeFileSync(f,t.replace(was,()=>is)); };
const say=(name,want,failed,out)=>{ const hit=want&&want.exec(out), ok=want?failed&&!!hit:!failed; console.log((ok?"ok    ":"WRONG ")+name+(want?" (must fail): "+(hit?hit[0]:out.slice(-300)):" (must pass)"+(ok?"":": "+out.slice(-300)))); return ok; };
async function geo([name,file,was,is,want],i){ const dir=path.join(TMP,"g"+i); fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)});
  if(file) change(path.join(dir,file),was,is);
  const r=await new Promise(ok=>{ const c=spawn(process.execPath,["geo-test.js"],{cwd:dir}); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({x,s})); });
  fs.rmSync(dir,{recursive:true,force:true}); return say("geo   "+name,want,r.x!==0,r.s.split("\n").filter(l=>/^ {2}(FAIL|!)|passed|Error/.test(l)).join("\n")); }
async function page(b,[name,E,want],i){ const f=path.join(TMP,"p"+i+".html"); fs.copyFileSync(path.join(ROOT,HTML),f); E.forEach(e=>change(f,e[0],e[1]));
  const p=await b.newPage({viewport:{width:800,height:600}}); await TR.routeThree(p); await p.goto("file://"+f+"?harness=1"); await TR.waitBoot(p,60000);
  const R=await p.evaluate(()=>[1,4,10.33].map(k=>{ setDisplayFactor(k); return Object.assign({k:k},AUSTERLITZ_DEBUG.cover.roads()); })); await p.close(); fs.unlinkSync(f);
  const bad=[]; R.forEach(r=>{ if(!(r.worst<=0.05)) bad.push(r.k+"x: "+r.worst.toFixed(2)+" off its lift"); if(!(r.onIce>0)) bad.push(r.k+"x: on the ice "+r.onIce); }); return say("page  "+name,want,bad.length>=3,bad.join("; ")||JSON.stringify(R)); }
(async()=>{ const G=GEO.map((c,i)=>[c,i]).filter(q=>q[0][0].includes(ONLY)), P=PAGE.map((c,i)=>[c,i]).filter(q=>q[0][0].includes(ONLY)), R=[], b=await chromium.launch({executablePath:process.env.AUSTERLITZ_CHROME||undefined,args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"]});
  await Promise.all([(async()=>{ while(G.length) R.push(await geo(...G.shift())); })(),(async()=>{ while(P.length) R.push(await page(b,...P.shift())); })()]);
  await b.close(); fs.rmSync(TMP,{recursive:true,force:true}); const bad=R.filter(x=>!x).length; console.log(bad||!R.length?bad+" of "+R.length+" WRONG":"all "+R.length+" as they must be"); process.exit(bad||!R.length?1:0);
})().catch(e=>{ console.log("ERROR "+e.message); fs.rmSync(TMP,{recursive:true,force:true}); process.exit(1); });

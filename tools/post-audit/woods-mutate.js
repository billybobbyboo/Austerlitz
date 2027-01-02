#!/usr/bin/env node
/* The negative controls of the roadmap of 1 January 2027's PR 11 (F-43, F-44): every wood names its sources, and its conifers are drawn as declared. Each broken copy must fail and
   say so; the tree as it is must pass. The working tree is only read.   node tools/post-audit/woods-mutate.js [--only word|word] [--jobs n] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; }, ONLY=opt("--only"), JOBS=+(opt("--jobs")||3), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"woods-"));
const FLOOR=["(rnd()<wd.conifer?conif:broad)","(rnd()<Math.max(0.28,wd.conifer)?conif:broad)"];
/* [name, [was, is] in world.js or null, the failure expected, the suite] */
const CASES=[
  ["the tree as it is",null,null,"test.js"],
  ["a wood without a source put back",["\nvar WOODS=[","\nvar WOODS=[\n {c:[229,253], rx:13, ry:9, rot:0.4, n:48, conifer:0.45},"],/WOODS\[0\].*(no outline traced|names no source)/,"test.js"],
  ["its map not in the table of works",['src:"mza_sokolnitz1825", at:"section III','src:"somemap1825", at:"section III'],/names no source with its place/,"test.js"],
  ["its trees' reading not in a register",['rd:"wolny1837.p463-465.pheasantry-species"','rd:"wolny1837.p463-465.firs"'],/names no reading of a register/,"test.js"],
  ["the floor of 28% put back: the code",FLOOR,/does not draw a wood's share of conifers as WOODS declares it/,"test.js"],
  ["the floor of 28% put back: the trees",FLOOR,/tree kit incomplete|conifers drawn, 0\.0 declared/,"runtime-test.js"]
];
const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
async function one([name,m,want,suite],i){ const dir=path.join(TMP,String(i)); let no=null, r;
  fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive|docs)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); ["node_modules","docs","archive"].forEach(d=>fs.symlinkSync(path.join(ROOT,d),path.join(dir,d)));
  if(m){ const f=path.join(dir,"world.js"), t=fs.readFileSync(f,"utf8"), n=t.split(m[0]).length-1; if(n!==1) no="the text to break stands "+n+" times: "+m[0]; else fs.writeFileSync(f,t.split(m[0]).join(m[1])); }
  if(!no){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
  r=no?{status:-1,out:no}:await run(process.execPath,[suite],{cwd:dir,env:process.env}); const hit=want&&want.exec(r.out), ok=want?r.status>0&&!!hit:r.status===0; fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+" ("+suite+")  exit "+r.status+(want?" (must fail): ":" (must pass)")+(hit?r.out.slice(Math.max(0,hit.index-40),hit.index+160).replace(/\s+/g," "):ok?"":r.out.slice(-500))); return ok; }
(async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||ONLY.split("|").some(w=>q[0][0].indexOf(w)>=0)), all=Q.length; let bad=0;
  await Promise.all(Array.from({length:JOBS},async()=>{ while(Q.length){ const q=Q.shift(); if(!await one(q[0],q[1])) bad++; } }));
  fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!all?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!all?1:0); })();

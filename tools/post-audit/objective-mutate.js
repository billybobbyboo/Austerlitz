#!/usr/bin/env node
/* The negative controls of a card's objective and "Doing now" (the release audit of 30 December 2026, docs/release-audit-2026-12/README.md, rows 12 and 13): a formation's card gives the
   last objective stated for it until the formation is plotted at a new place, and none after that; and the last words of what it does, after that under the hour they are of. runtime-test.js's dry run of it, alone (--part), on a copy with the rule broken must fail
   and say so; the build as it is must pass. The working tree is only read. Three run at a time.
   node tools/post-audit/objective-mutate.js [--only word|word] [--jobs n]      node tools/post-audit/objective-mutate.js --part (the dry run, from a built root) */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process"), argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
if(argv.includes("--part")) part(); else main();
function part(){ const src=fs.readFileSync("runtime-test.js","utf8"), pre=src.split("/* ---- drive the whole application")[0].replace(/^"use strict";?/m,"");
  const cut=(a,b)=>{ const i=src.indexOf(a), j=src.indexOf(b,i); if(i<0||j<0) throw new Error("runtime-test.js holds no part from "+a); return src.slice(i,j); };
  const f=path.join(process.cwd(),"_objective-part.js"); fs.writeFileSync(f,pre+"\ntry{ const bad=[], mk=document.createElement; let made=[];\n"+cut("    const OBJ_NOW=","    /* since 27 December 2026 every statement has a claim")+"\n"+cut("    /* the objective line (","    /* decision 203 (roadmap step 4b part C)")+
    "\nbad.forEach(b=>errs.push(b)); }catch(e){ errs.push('DRIVE: '+e.message+'\\n'+e.stack); }\nconsole.warn=origWarn; console.log('errors:',errs.length); errs.slice(0,6).forEach(e=>console.log('  E '+e)); process.exitCode=errs.length?1:0;");
  try{ require(f); } finally { fs.unlinkSync(f); } }
function main(){
  const ROOT=path.resolve(__dirname,"..",".."), ONLY=opt("--only"), JOBS=+(opt("--jobs")||3), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"objective-")), RULE="for(var i=ph;i>=0;i--) if(t[i]){ if(t[i].obj) return i; if(\"p\" in t[i]) return -1; } return -1; }",
    HOLDS="for(var i=ph;i>s.actPhase;i--) if(t[i]&&\"p\" in t[i]) return false; return true; }";
  const CASES=[   /* [name, was, is, the failure expected (null: the control)] */
    ["the tree as it is",null,null,null],
    ["the last one stated, however old",RULE,"for(var i=ph;i>=0;i--) if(t[i]&&t[i].obj) return i; return -1; }",/shows 1, want none/],
    ["in its own phase alone",RULE,"return t[ph]&&t[ph].obj?ph:-1; }",/shows 0, want one/],
    ["ended by a new status alone",RULE,"for(var i=ph;i>=0;i--) if(t[i]) return t[i].obj?i:-1; return -1; }",/(gqg|santon) at [\d:]+ shows 0, want one/],
    ["none at all",RULE,"return -1; }",/shows 0, want one/],
    ["the next entry's, while the formation still waits","function objRow(id){ var k=objPhaseOf(id,textPhase(id,clock));","function objRow(id){ var k=objPhaseOf(id,curPhase);",/shows \d, want|is not "/],
    ["old words under Doing now",HOLDS,"return true; }",/what it does: \w+ at [\d:]+ reads Doing now: .*want Last recorded/],
    ["words of the phase alone under Doing now",HOLDS,"return s.actPhase===ph; }",/what it does: \w+ at [\d:]+ reads Last recorded.*want Doing now/],
    ["the words' hour wrong","LABELS.dossier.last.replace(\"%c\",fmtClock(PHASES[s2.actPhase].t0))","LABELS.dossier.last.replace(\"%c\",fmtClock(PHASES[s2.actPhase].t1))",/what it does: \w+ at [\d:]+ reads Last recorded/],
    ["the card without its row","  if(s2&&!foe) body+=objRow(id);\n","",/shows 0, want one/]
  ];
  const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
  async function one([name,was,is,want],i){ const dir=path.join(TMP,String(i)); let r=null, no=null; fs.mkdirSync(dir);
    fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive|docs)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(dir,"node_modules")); fs.symlinkSync(path.join(ROOT,"docs"),path.join(dir,"docs"));
    if(was){ const f=path.join(dir,"app.js"), t=fs.readFileSync(f,"utf8"), n=t.split(was).length-1; if(n!==1) no="the text to break stands "+n+" times in app.js: "+was.slice(0,70); else fs.writeFileSync(f,t.split(was).join(is)); }
    if(!no){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
    if(!no) r=await run(process.execPath,[path.join("tools","post-audit","objective-mutate.js"),"--part"],{cwd:dir,env:process.env}); if(no) r={status:-1,out:no};
    const hit=want&&want.exec(r.out), ok=want?r.status>0&&!!hit:r.status===0; fs.rmSync(dir,{recursive:true,force:true});
    console.log((ok?"ok    ":"WRONG ")+name+"  exit "+r.status+(want?" (must fail): "+(hit?r.out.slice(Math.max(0,hit.index-60),hit.index+60).replace(/\s+/g," "):r.out.slice(-500)):" (must pass)"+(ok?" "+(/the objective line: .*/.exec(r.out)||[""])[0]:": "+r.out.slice(-600)))); return ok; }
  (async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||ONLY.split("|").some(w=>q[0][0].indexOf(w)>=0)), all=Q.length; let bad=0;
    await Promise.all(Array.from({length:JOBS},async()=>{ while(Q.length){ const q=Q.shift(); if(!await one(q[0],q[1])) bad++; } }));
    fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!all?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!all?1:0); })(); }

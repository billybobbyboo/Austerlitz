#!/usr/bin/env node
/* The negative controls of the first card's way in (the roadmap of 1 January 2027, PR 0, docs/ui-ux-audit-2026-12-31-dcf01b4/ROADMAP.md; F-29, F-30): the live block "ux4"'s card part
   (tools/visual/ux4.js cardBlock, judged by thresholds.js checkCard) on a copy with the one thing it guards broken must fail and say so; the build as it is must pass. Each broken copy
   on the page that shows it. The page before PR 0 fails all of it (docs/pr0-way-in/README.md). The working tree is only read. One browser at a time.
   node tools/post-audit/card-mutate.js [--only word|word] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawnSync}=require("child_process"), argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const ROOT=path.resolve(__dirname,"..",".."), ONLY=opt("--only"), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"card-"));
const CASES=[   /* [name, the file, was, is, the pages, the failure expected (null: the control)] */
  ["the build as it is",null,null,null,"1366x640,844x390,400x225,opening",null],
  ["the text not shrinking","style.css","flex:0 1 auto;min-height:40px;overflow:hidden auto}","flex:0 0 auto}","1366x640",/card 1366x640: fr-close cut or out of sight/],
  ["the card as tall as it likes","style.css","bottom:calc(var(--tb) + 18px);max-height:calc(100vh - var(--tb) - 26px);","bottom:calc(var(--tb) + 18px);","844x390",/card 844x390: the title cut/],
  ["every key closing the card","app.js","if(firstRunOpen && !r){ if(frScroll(e.key)) e.preventDefault(); return; }","if(firstRunOpen && !r){ closeFirst(\"explore\"); return; }","390x844",/keys: PageDown closed the card/],
  ["the text not moved by its keys","app.js","  s.scrollTop=k===\"Home\"?0:","  if(0) s.scrollTop=k===\"Home\"?0:","390x844",/keys: PageDown \(the text from 0 to 0/],
  ["a shortcut that leaves the card open","app.js","if(firstRunOpen && r.id!==\"esc\" && r.id!==\"dev\") closeFirst(\"explore\");","","390x844",/keys: m on the card: the card still open/],
  ["the focused button left out of sight","app.js","function frReveal(){\n","function frReveal(){ return;\n","400x225",/card 400x225: at load the focus \(fr-tour\) out of sight/],
  ["any key ending the opening","app.js","    if(keyIdle(e)) return;","","opening",/opening: PageDown, which does nothing there, ended it/],
  ["no key ending the opening","app.js","    if(keyIdle(e)) return;","    return;","opening",/opening: 2 did not end it/]
];
let bad=0, n=0;
for(const [name,file,was,is,pages,want] of CASES){ if(ONLY&&!ONLY.split("|").some(w=>name.indexOf(w)>=0)) continue; n++;
  const dir=path.join(TMP,String(n)); let no=null, out="", status=-1; fs.mkdirSync(dir);
  fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive|docs)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); fs.symlinkSync(path.join(ROOT,"docs"),path.join(dir,"docs"));
  if(was){ const f=path.join(dir,file), t=fs.readFileSync(f,"utf8"), k=t.split(was).length-1; if(k!==1) no="the text to break stands "+k+" times in "+file+": "+was.slice(0,70); else fs.writeFileSync(f,t.replace(was,()=>is)); }
  if(!no){ const b=spawnSync("python3",["-B","build.py"],{cwd:dir,encoding:"utf8"}); if(b.status) no="the build failed: "+(b.stdout+b.stderr).slice(-300); }
  if(!no){ const b=spawnSync(process.execPath,[path.join(ROOT,"tools","ux-step4","block.js"),path.join(dir,"austerlitz-command-map.html"),"--card","--only",pages],{encoding:"utf8",env:process.env,maxBuffer:1e8}); out=b.stdout+b.stderr; status=b.status; } else out=no;
  const hit=want&&want.exec(out), ok=want?status===1&&!!hit:/ux4: every check passed/.test(out);   /* judged on the checks: a newer Chromium than the pinned one also logs its graphics driver's notes, which the block counts */ if(!ok) bad++; fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+" ("+pages+")  exit "+status+(want?" (must fail): "+(hit?out.slice(hit.index,hit.index+110).replace(/\s+/g," "):out.slice(-500)):" (must pass)"+(ok?"":": "+out.slice(-900)))); }
fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!n?bad+" of "+n+" WRONG":"all "+n+" as they must be"); process.exit(bad||!n?1:0);

#!/usr/bin/env node
/* The negative controls of the roadmap of 1 January 2027's PR 5a ("The tablet's text folds"; F-13): each check it adds, run on a copy with the one thing it guards broken, must fail
   and say so; the build as it is must pass. Three sets: "live", the live block "tabfold" (tools/visual/tabfold.js), a broken copy on the one part that shows it, one browser at a
   time; "css", css-test.js; "runtime", runtime-test.js's dry run of the layouts alone (small-rt.js). The working tree is only read.
   node tools/post-audit/tabfold-mutate.js [--set live|css|runtime] [--only word|word] [--jobs n] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), HTML="austerlitz-command-map.html", argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const SET=opt("--set")||"live", ONLY=opt("--only"), JOBS=+(opt("--jobs")||(SET==="live"?1:3)), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"tabfold-"));
const OPEN=["TAB=false, TAB_OPEN=false;","TAB=false, TAB_OPEN=true;"], FORGET=["  if(TAB) TAB_OPEN=open;\n","\n"], PLACE=["  if(keeps&&was&&!open) DS_TOP=ds.scrollTop||0;\n","\n"], MID=["  dsheetTop();   /* PR 5a: a new phase's text is read from its top */\n","\n"],
  ROW=[":root{--dr:78px}",":root{--dr:104px}"], MORE=["  body:not(.dsheet-open) .dispatch>*:not(.dgrip):not(.clock):not(h2){display:none}\n",""], RANGE=["and (min-height:600.99px)\", TAB=false","and (min-height:700px)\", TAB=false"];
/* [name, [was, is] or null (the control), the failure expected, the block's part (live) or the file (css, runtime)] */
const CASES={ live:[
  ["the build as it is",null,null,""],
  ["the text open at first",OPEN,/not folded to one row/,"sizes"],
  ["a second line in the row",ROW,/not folded to one row/,"sizes"],
  ["the text shown in the folded row",MORE,/not folded to one row/,"sizes"],
  ["the title cut",["  body:not(.dsheet-open) .dispatch h2{font-size:var(--t-h2);","  body:not(.dsheet-open) .dispatch h2{font-size:34px;"],/not folded to one row/,"sizes"],
  ["the row in the middle of the map",["  body:not(.dsheet-open) .dispatch{box-sizing:border-box;height:var(--dr);","  body:not(.dsheet-open) .dispatch{box-sizing:border-box;bottom:45vh!important;height:var(--dr);"],/the map has [\d.]+% of the window, under/,"sizes"],
  ["the visitor's choice forgotten",FORGET,/the visitor's choice forgotten/,"slide"],
  ["the reader's place lost",PLACE,/the reader's place not kept/,"slide"],
  ["a new phase read from the middle",MID,/a new phase not read from its top/,"slide"],
  ["the eye moved by the fold",["  toastRelayout();   /* Stage 8, 8I: the dispatch sheet raised or folded on a phone */","  toastRelayout(); landCam.position.x+=0.5;"],/the eye or the clock moved/,"slide"],
  ["the map not slid back",["VOFF.tx=W/2-c[0]; VOFF.ty=H/2-c[1]; }","VOFF.tx=dsheetOpen()?W/2-c[0]:(VOFF.n=(VOFF.n||0)+1)*9; VOFF.ty=H/2-c[1]; }"],/folded again, a formation stands/,"slide"],
  ["the open text's grip too low",["margin:0 -18px 2px;background:rgba(var(--scrim-rgb),1)}","margin:0 -18px 2px;background:rgba(var(--scrim-rgb),1);height:18px}"],/the grip under 24 px/,"slide"],
  ["the sightline's badge over the row",["  body.pm-study:not(.no-dispatch):not(.drawer-open):not(.dsheet-open) #vsbadge{","  body.nowhere #vsbadge{"],/the sightline's badge over the folded row/,"states"],
  ["the tools over the row",["  :root{--dr:78px}","  :root{--dr:78px} .tools{top:auto!important;bottom:calc(var(--tb) + 74px);left:30px}"],/faults these windows did not have/,"states"],
  ["the row over the open panels",["  :root{--dr:78px}","  :root{--dr:78px} body:not(.rail-hidden):not(.docked) .dispatch{left:16px!important}"],/panels: \d+ faults these windows did not have: over (dispatch\/rail|rail\/dispatch)/,"states"],
  ["a finger's tap dead",["open=!!open&&(PHONE||SMALL||TAB||shortSheet());","open=!!open&&(PHONE||SMALL||shortSheet());"],/by a finger: /,"touch"]
 ], css:[
  ["the tree as it is",null,null],
  ["the two queries apart",RANGE,/TAB_Q is not the tablet's query/,"app.js"],
  ["the text open at first",OPEN,/does not start folded/,"app.js"],
  ["a second line in the row",ROW,/not one row of 78 px/,"style.css"],
  ["the text shown in the folded row",MORE,/more than its hour and its title/,"style.css"],
  ["a tool restyled",["  :root{--dr:78px}","  :root{--dr:78px} .tools{display:none}"],/changed on a tablet/,"style.css"],
  ["two layouts at once",["tab=!want&&!small&&is(TAB_Q)","tab=is(TAB_Q)"],/can be true together/,"app.js"]
 ], runtime:[
  ["the tree as it is",null,null],
  ["the text open at first",OPEN,/at first, the phase text open/,"app.js"],
  ["the visitor's choice forgotten",FORGET,/back from a wide window, the phase text folded/,"app.js"],
  ["the choice lost with the layout",["  if(!want&&!small&&!tab&&!TAB&&dsheetOpen()","  if(!want&&!small&&!tab&&dsheetOpen()"],/back from a wide window, the phase text folded/,"app.js"],
  ["the reader's place lost",PLACE,/opened again at 0, not where the reader was/,"app.js"],
  ["a new phase read from the middle",MID,/a new phase read from|a phase that began while/,"app.js"]
 ] }[SET];
const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
async function one([name,m,want,at],i){ const live=SET==="live", dir=path.join(TMP,String(i)), target=live||!at?HTML:at; let r=null, no=null; fs.mkdirSync(dir);
  const change=f=>{ const t=fs.readFileSync(f,"utf8"), n=t.split(m[0]).length-1; if(n!==1) return "the text to break stands "+n+" times in "+target+": "+m[0].slice(0,70); fs.writeFileSync(f,t.split(m[0]).join(m[1])); return null; };
  if(live){ const h=path.join(dir,"page.html"); fs.copyFileSync(path.join(ROOT,HTML),h); if(m) no=change(h); if(!no) r=await run(process.execPath,[path.join(ROOT,"tools","post-audit","blocks.js"),h,"--only","tabfold"].concat(at?["--part",at]:[]),{cwd:ROOT,env:process.env}); }
  else { fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive|docs)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); ["node_modules","docs"].forEach(d=>fs.symlinkSync(path.join(ROOT,d),path.join(dir,d)));
    if(m) no=change(path.join(dir,target)); if(!no){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
    if(!no) r=await run(process.execPath,[SET==="css"?"css-test.js":path.join("tools","post-audit","small-rt.js")],{cwd:dir,env:process.env}); }
  if(no) r={status:-1,out:no}; const hit=want&&want.exec(r.out), pass=live?/tabfold: passed/.test(r.out):r.status===0, ok=want?r.status>0&&!!hit:pass; fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+"  exit "+r.status+(want?" (must fail): "+(hit?r.out.slice(Math.max(0,hit.index-50),hit.index+130).replace(/\s+/g," "):r.out.slice(-500)):" (must pass)"+(ok?"":": "+r.out.slice(-500)))); return ok; }
(async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||ONLY.split("|").some(w=>q[0][0].indexOf(w)>=0)), all=Q.length; let bad=0;
  await Promise.all(Array.from({length:JOBS},async()=>{ while(Q.length){ const q=Q.shift(); if(!await one(q[0],q[1])) bad++; } }));
  fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!all?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!all?1:0); })();

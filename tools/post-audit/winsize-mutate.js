#!/usr/bin/env node
/* The negative controls of the phone's tall picture (docs/window-height-2027-01/README.md): windowWatch (app.js) broken one way at a time on a copy of the built page, and the check
   that holds it must fail and say so; the page as it is must pass.
     headless (a minute and a half)   runtime-test.js's dry run "the window's size (windowWatch)" alone, on a broken copy of the two functions in bundle.js (built first: python3 build.py)
     live (--live)        the block winsize (tools/visual/winsize.js) on a broken copy of the page, about 50 s each; one browser at a time
   node tools/post-audit/winsize-mutate.js [--live] [--only word] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), cp=require("child_process"), ROOT=path.resolve(__dirname,"..",".."), argv=process.argv.slice(2), LIVE=argv.includes("--live"), ONLY=(i=>i>=0?argv[i+1]:null)(argv.indexOf("--only"));
const ASK="  windowWatch();\n", PINCH="||(v&&Math.abs(v.scale-1)>0.01)", SAY="WIN_ODD=null; window.dispatchEvent(new Event(\"resize\"));", TMP=fs.mkdtempSync(path.join(os.tmpdir(),"winsize-"));
const CASES=LIVE?[   /* [name, was, is, the failure expected (null: the control)] */
  ["the page as it is",null,null,null],
  ["the window never asked",ASK,"",/lost: a picture of 390 x 844 in a window of 390 x 684/],
  ["asked while pinched larger",PINCH,"",/pinched larger, the picture went from 390 x 844 to 195 x 422/],
  ["the width alone compared","s.x===w&&s.y===h","s.x===w",/stale: a picture of 390 x 844 in a window of 390 x 684/],
  ["the picture alone sized, nothing else told",SAY,"WIN_ODD=null; renderer.setSize(w,h);",/(lost|stale): the camera's shape 0\.4621 is not the window's/]   /* in one of them at least: three's setViewOffset mends the shape when a panel's move calls it */
]:[
  ["the page as it is",null,null,null],
  ["the window never asked",ASK,"",/other for longer: 0 resizes said, want 1/],
  ["asked in drawn frames alone",ASK,"",/other for longer: 0 resizes said, want 1/,"  DEV.state=state; lastAmbient=now;\n"],
  ["said at once","now-WIN_ODD.t>=WIN_WAIT_MS","true",/less than a quarter of a second: \d+ resizes said, want 0/],
  ["said while the bars slide","if(!WIN_ODD||WIN_ODD.w!==w||WIN_ODD.h!==h)","if(!WIN_ODD)",/sliding bars, no two frames alike: \d+ resizes said, want 0/],
  ["asked while pinched larger",PINCH,"",/pinched larger: \d+ resizes said, want 0/],
  ["a window of no height taken","||!(w>0&&h>0)","",/no window at all: \d+ resizes said, want 0/],
  ["the height alone compared","s.x===w&&s.y===h","s.y===h",/the width alone: 0 resizes said, want 1/]
];
/* the page started once in runtime-test.js's stand-in for a browser (a minute and a half), then for each case windowWatch and loop given anew, broken, and the dry run made */
function headless(list){ const t=fs.readFileSync(path.join(ROOT,"runtime-test.js"),"utf8"), pre=t.split("/* ---- drive the whole application")[0], i=t.indexOf("    /* the phone's tall picture"), j=t.indexOf("    /* CL-SIM-08",i);
  if(i<0||j<0) throw new Error("runtime-test.js does not hold the dry run"); const f=path.join(TMP,"part.js");
  fs.writeFileSync(f,pre.replace(/require\('\.\//g,"require('"+ROOT+"/")+"\nlet T=Date.now()+5e6; performance.now=()=>T; const wp=(n,fn)=>fn(), out=[];\nfor(const src of "+JSON.stringify(list)+"){ eval(src); let e=''; try{\n"+t.slice(i,j)+
    "\n}catch(x){ e=x.message; } out.push(e); }\nconsole.log('CASES '+JSON.stringify({start:errs,out:out})); process.exit(0);\n");
  const r=cp.spawnSync(process.execPath,[f],{cwd:ROOT,encoding:"utf8",maxBuffer:1<<26,env:Object.assign({},process.env,{NODE_PATH:path.join(ROOT,"node_modules")})}), m=/^CASES (.*)$/m.exec(r.stdout); if(!m) throw new Error("the dry run did not run: "+(r.stdout+r.stderr).slice(-600));
  const o=JSON.parse(m[1]); if(o.start.length) throw new Error("the page did not start cleanly: "+o.start[0]); return o.out; }
function live(src){ const f=path.join(TMP,"page.html"); fs.writeFileSync(f,src); return cp.spawnSync(process.execPath,[path.join(ROOT,"tools","post-audit","blocks.js"),f,"--only","winsize"],{cwd:ROOT,encoding:"utf8",timeout:600000}); }
const SRC=fs.readFileSync(path.join(ROOT,LIVE?"austerlitz-command-map.html":"bundle.js"),"utf8"), A=SRC.indexOf("function windowWatch(){"), Z=SRC.indexOf("\n}\n",SRC.indexOf("\nfunction loop(){",A))+3;
let bad=0; const say=(ok,name,t)=>{ if(!ok) bad++; console.log((ok?"ok    ":"WRONG ")+name+": "+t); }, RUN=[];
for(const [name,was,is,want,into] of CASES){ if(ONLY&&!name.includes(ONLY)) continue; let s=SRC; const k=was?s.split(was).length-1:1;   /* into: where the text goes instead */
  if(A<0||k!==1||into&&s.split(into).length!==2){ say(false,name,"the text to break stands "+k+" times, or has no one place to go"); continue; }
  if(was) s=s.replace(was,()=>is); if(into) s=s.replace(into,()=>into+was); RUN.push({name,want,src:LIVE?s:s.slice(A,Z+s.length-SRC.length)}); }
const judge=(c,failed,out)=>{ const hit=c.want&&c.want.exec(out); say(c.want?failed&&!!hit:!failed,c.name,c.want?"(must fail) "+(hit?hit[0]:out.slice(-400)||"passed"):"(must pass)"+(failed?" "+out.slice(-600):"")); };
if(LIVE) RUN.forEach(c=>{ const r=live(c.src); judge(c,r.status!==0,r.stdout+r.stderr); }); else headless(RUN.map(c=>c.src)).forEach((e,i)=>judge(RUN[i],!!e,e));
fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!RUN.length?bad+" WRONG":"all "+RUN.length+" as they must be"); process.exit(bad||!RUN.length?1:0);

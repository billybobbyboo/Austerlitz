#!/usr/bin/env node
/* The December 2026 roadmap's PR 2: its live blocks (tools/visual/nowtab.js, opencard.js, tabtour.js) on their own, on any build, each judged by its own
   judge. On PR 1's build (e527b29e...) the record is the reproduction. Pages as the harness opens them (?harness=1, software WebGL, CSS transitions off).
   node tools/post-audit/blocks.js [build.html] [--only nowtab,opencard,tabtour,trail,paperframe,smallwin,tabfold,phonemap,eyes] [--selftest] [--part 800|1024|touch|edges|up|side|pointer] [--json out.json]
   --part: one of smallwin's, tabfold's or phonemap's pages alone, for their negative controls (small-mutate.js, tabfold-mutate.js); the judge fails the rest as not run */
"use strict";
const fs=require("fs"), path=require("path"), L=require("../ux-step3/lib.js");
const argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; }, OUT=opt("--json"), SO=argv.includes("--selftest"), ONLY=(opt("--only")||"nowtab,opencard,tabtour,trail,paperframe,smallwin,tabfold,phonemap,eyes").split(",").filter(k=>opt("--only")||fs.existsSync(path.join(L.ROOT,"tools","visual",k+".js")));
const html=path.resolve(argv.find((a,i)=>a.endsWith(".html")&&argv[i-1]!=="--json")||path.join(L.ROOT,"austerlitz-command-map.html"));
(async()=>{
  const b=await L.launch(), pages=[], live={}; let f=[];
  /* the harness's own device names (harness.js PHONE_DEVICES), so that a block that passes here is one the harness can open: "Whose eyes?" (PR 6) once named a phone the
     harness does not know, passed here and stopped check:selftest on GitHub */
  const DEVS=(fs.readFileSync(path.join(__dirname,"..","visual","harness.js"),"utf8").match(/const PHONE_DEVICES=\{([\s\S]*?)\n\};?/)||["",""])[1].split("\n").map(l=>(l.match(/^\s*(\w+):\{/)||[])[1]).filter(Boolean);
  if(!DEVS.includes("ios")) throw new Error("harness.js's phone devices not read: "+DEVS.join(", "));
  async function open(vp,dev){ if(dev&&!DEVS.includes(dev)) throw new Error("no phone device "+dev+" in harness.js: "+DEVS.join(", ")); const p=await L.open(b,html,{vp:vp,phone:!!dev}); await p.evaluate(()=>document.fonts.ready); await p.addStyleTag({content:"*,*::before,*::after{transition:none!important;animation:none!important}"}); pages.push(p); return p; }
  for(const k of ONLY){ const M=require(path.join(L.ROOT,"tools","visual",k+".js")), t0=Date.now(); live[k]=await M.runBlock(open,{log:s=>console.log(s),selftestOnly:SO,only:opt("--part")}); const g=M.judge(live[k],SO); f=f.concat(g); console.log("  "+k+": "+(g.length?g.length+" failures":"passed")+", "+Math.round((Date.now()-t0)/1000)+" s"); }
  const errs=[].concat(...pages.map(p=>p.__errs)); await b.close();
  const info=L.buildInfo(html); console.log("build "+info.md5+" ("+info.bytes+" bytes), page errors and console messages "+errs.length+(errs.length?": "+errs.slice(0,3).join(" | "):""));
  if(f.length) console.log("FAILED ("+f.length+"):\n  "+f.slice(0,24).join("\n  "));
  if(OUT){ fs.mkdirSync(path.dirname(path.resolve(OUT)),{recursive:true}); fs.writeFileSync(OUT,JSON.stringify({build:info,live,failures:f,errors:errs},null,1)); }
  process.exit(f.length||errs.some(e=>!/GL Driver Message/.test(e))?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });

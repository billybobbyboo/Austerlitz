#!/usr/bin/env node
/* The negative controls of check:data's guard on the guarded names (tools/visual/data-invariance.js names(); the independent audit's MA-26,
   December 2026). Each case is a copy of the built page in a temporary directory with one line put into its script; check:data's script then
   compares it with the page itself, so the only difference is the line. The page itself must pass, every mutation must fail, and the controls,
   which touch no guarded name, must pass. The page is only read.
   node tools/post-audit/guard-mutate.js [page.html] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawnSync}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), PAGE=path.resolve(process.argv[2]||path.join(ROOT,"austerlitz-command-map.html"));
const html=fs.readFileSync(PAGE,"utf8"), dir=fs.mkdtempSync(path.join(os.tmpdir(),"guard-"));
const atEnd=line=>{ const j=html.lastIndexOf("</script>"); return html.slice(0,j)+"\n"+line+"\n"+html.slice(j); };
const CASES=[
  ["the page itself",null,true],
  ["a second declaration of CONF_TEXT",'var CONF_TEXT={A:"changed"};',false],
  ["a plain assignment to CONF_TEXT",'CONF_TEXT={A:"changed"};',false],
  ["an assignment inside a function",'(function(){ if(true){ PHASES=[]; } })();',false],
  ["a second declaration inside a block",'if(true){ var EVENTS=[]; }',false],
  ["a guarded function declared again",'function confAt(){ return "A"; }',false],
  ["one name of a joined declaration declared again",'var T_MAX=1;',false],
  ["a property written",'FORMATIONS.dok.strength=1;',false],
  ["a property of window written",'window.CONF_TEXT={};',false],
  ["a destructuring assignment",'[TOUR]=[[]];',false],
  ["a loop's variable",'for(ACTS of [[]]){}',false],
  ["a fill outside its function",'gridH=null;',false],
  ["a control: a local variable of a guarded name",'(function(){ var CONF_TEXT={}; CONF_TEXT={A:1}; CONF_TEXT.B=2; })();',true],
  ["a control: a parameter and a block's own let",'(function(PHASES){ PHASES=[]; { let EVENTS=1; EVENTS=2; } })([]);',true]
];
let bad=0;
CASES.forEach(([name,line,pass],i)=>{ const f=path.join(dir,"case-"+i+".html"); fs.writeFileSync(f,line===null?html:atEnd(line));
  const r=spawnSync(process.execPath,[path.join(ROOT,"tools","visual","data-invariance.js"),PAGE,f],{encoding:"utf8"}), ok=(r.status===0)===pass&&(r.status===0||r.status===1)&&!r.stderr;
  if(!ok) bad++; const n=/^NAMES.*$/m.exec(r.stdout||"");
  console.log((ok?"ok    ":"WRONG ")+name+(line?"  "+line:"")+"\n        exit "+r.status+(pass?" (must pass)":" (must fail)")+(r.status?": "+(n?n[0].replace(/; none written to but.*|\s+but the \d+ fills.*/,""):(r.stderr||"").split("\n")[0]):"")); });
fs.rmSync(dir,{recursive:true,force:true});
console.log(bad?"\n"+bad+" of "+CASES.length+" WRONG":"\nall "+CASES.length+" as they must be");
process.exit(bad?1:0);

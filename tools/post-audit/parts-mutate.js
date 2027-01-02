#!/usr/bin/env node
/* Negative controls for the check that the four parts of a frame add up to the whole (tools/post-audit/device-read.js --parts; docs/pr17-measure/README.md).
   Without --live (seconds): copies of the two reports recorded in a container (docs/pr17-measure/local/, one a method), each broken in one way; the
   reader must pass the report as it is and name every view that the break spoils, and no other. A break in time shows in the views where what is
   lost or counted twice is more than the tolerance, which is worked out here beforehand. Where it is less than that in every view the line says NOT SEEN: that is
   the limit of a sum in time; a part lost whole is given away by its draw calls and by having no time at all.
   With --live (about four minutes of software drawing): copies of the route itself (tools/step6/perf-route.js), each broken in one way, run on the page.
   Never beside another browser check.   node tools/post-audit/parts-mutate.js [--live [--only <words of a name>]]   Exit 1 if anything is not as expected */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), vm=require("vm"), cp=require("child_process"), ROOT=path.resolve(__dirname,"..","..");
const SRC=fs.readFileSync(path.join(ROOT,"tools","step6","perf-route.js"),"utf8"), box={console:{log(){},error(){}}}; vm.createContext(box); vm.runInContext(SRC,box);
const A=box.AUS_PERF, N=Array.from(A.PARTS.names), DIR=fs.mkdtempSync(path.join(os.tmpdir(),"parts-")), LOCAL=path.join(ROOT,"docs","pr17-measure","local");
let wrong=0;
function read(f){ const r=cp.spawnSync("node",[path.join(ROOT,"tools","post-audit","device-read.js"),"--parts",f],{encoding:"utf8"}); return {code:r.status, fails:r.stdout.split("\n").filter(l=>/^FAIL /.test(l)), out:r.stdout+r.stderr}; }
function say(ok,name,detail){ if(!ok) wrong++; console.log((ok?"as expected ":"UNEXPECTED  ")+name+": "+detail); }
/* j as the route would have printed it, so that only the break itself can be at fault */
function put(j,name){ const f=path.join(DIR,name+".txt"); fs.writeFileSync(f,A.format(Object.assign({},j,{text:undefined,local:undefined}))); return f; }
if(!process.argv.includes("--live")){
  for(const file of ["desktop-timer.json","phone-switch.json"]){
    const text=fs.readFileSync(path.join(LOCAL,file),"utf8"), fresh=()=>JSON.parse(text), j0=fresh(), m=j0.parts.method; console.log("\n"+file+" ("+m+")");
    const r0=read(put(j0,"none")); say(r0.code===0&&!r0.fails.length,"the report as it is",r0.code===0?"the parts add up in "+j0.parts.views.length+" views":r0.fails.join("; ")||r0.out.slice(-300));
    const T=v=>A.partsTimes(m,v.raw), all=j0.parts.views.map(v=>v.id);
    /* break every view the same way; want: the views that must fail; word: what the reader must say of them */
    const run=(name,brk,want,word)=>{ const j=fresh(); j.parts.views.forEach(brk); const r=read(put(j,"x")), got=all.filter(id=>r.fails.some(l=>l.includes(", "+id+": ")&&l.includes(word)));
      const stray=r.fails.filter(l=>!want.some(id=>l.includes(", "+id+": "))); say(r.code===(want.length?1:0)&&got.join()===want.join()&&!stray.length,name,want.length?"fails in "+got.length+" of "+all.length+" views ("+want.length+" expected)":"NOT SEEN, as expected: within the tolerance in every view here"); };
    for(const k of N){ const on=v=>v.counts[k][0]>0; if(!j0.parts.views.some(on)){ console.log("            "+k+": not drawn in this report"); continue; }
      /* counted twice, or half of it lost: in the timer's report its own times, in the other the frames without it */
      const shift=(v,f)=>{ if(!on(v)) return; if(m==="timer") v.raw[k]=v.raw[k].map(x=>Math.round(x*f)); else { const w=T(v).whole*100; v.raw[k]=v.raw[k].map(x=>Math.round(w-(w-x)*f)); } };
      for(const [f,t] of [[2,"counted twice"],[0.5,"half of its time lost"]]){ const want=j0.parts.views.filter(v=>{ const c=JSON.parse(JSON.stringify(v)); shift(c,f); const t2=T(c); return on(v)&&Math.abs(t2.left)>t2.tol; }).map(v=>v.id); run(k+", "+t,v=>shift(v,f),want,"the parts miss the whole frame by"); }
      run(k+", its draw calls lost",v=>{ if(on(v)) v.counts[k]=[0,v.counts[k][1]]; },j0.parts.views.filter(on).map(v=>v.id),"draw calls");
      run(k+", never measured",v=>{ if(on(v)) v.raw[k]=m==="timer"?v.raw[k].map(()=>0):[]; },j0.parts.views.filter(on).map(v=>v.id),"never measured");
    }
    run("the page hidden",v=>{ v.hidden=true; },all,"the page was hidden");
    run("too few frames",v=>{ if(m==="timer") v.raw.whole=v.raw.whole.slice(0,2); else v.cycles=2; },all,"too few frames");
    const f=put(j0,"y"), s=fs.readFileSync(f,"utf8"); fs.writeFileSync(f,s.replace(/^( *overview +orbit +)(\d)/m,(x,a,b)=>a+(b==="9"?"8":+b+1))); const r=read(f);
    say(r.code===1&&r.fails.length===1&&/format\(\)/.test(r.fails[0]),"one digit of the printed table changed by hand",r.fails.join("; ")||"not seen");
  }
} else {
  const W='if(off[k]) return; enter(k); cur="world"; }';
  const LIVE=[
    {name:"the route as it is", way:"timer", rep:null},
    {name:"the ground's draws in no query", way:"timer", rep:[W,'if(off[k]) return; if(k==="ground") stop(); else enter(k); cur="world"; }'], word:"the parts miss the whole frame by"},
    {name:"the ground's draws not counted", way:"timer", rep:['if(N){ N[k][0]+=ri.calls-c;','if(N&&k!=="ground"){ N[k][0]+=ri.calls-c;'], word:"draw calls"},
    {name:"the route as it is", way:"switch", rep:null},
    {name:"the ground off takes every drawn line with it", way:"switch", rep:[W,'if(off[k]||(off.ground&&obj.isLine)) return; enter(k); cur="world"; }'], word:"draw calls"},
    {name:"the ground's depth stays on while the ground is off", way:"switch", rep:['if(off.ground){ GD.u.uGroundOn.value=0; return false; }',''], word:"draw calls went"}];
  const ONLY=(i=>i>0?process.argv[i+1]:null)(process.argv.indexOf("--only"));
  LIVE.forEach((L,i)=>{ if(ONLY&&!(L.way+", "+L.name).includes(ONLY)) return; let s=SRC; if(L.rep){ const n=s.split(L.rep[0]).length-1; if(n!==1){ say(false,L.way+", "+L.name,"NOT APPLIED ("+n+" times)"); return; } s=s.replace(L.rep[0],()=>L.rep[1]); }
    const f=path.join(DIR,"route"+i+".js"), o=path.join(DIR,"live"+i+".json"); fs.writeFileSync(f,s);
    const r=cp.spawnSync("node",[path.join(ROOT,"tools","step6","perf-local.js"),"--way","paste","--device","iphone","--parts-only","--only","pratzen-low-1x","--parts",L.way,"--route",f,"--json",o],{encoding:"utf8",timeout:600000});
    if(r.status!==0){ say(false,L.way+", "+L.name,"the route did not run: "+(r.stdout+r.stderr).slice(-300)); return; }
    const x=read(o), hit=x.fails.filter(l=>L.word&&l.includes(L.word)); say(L.rep?x.code===1&&hit.length>0:x.code===0,L.way+", "+L.name,L.rep?(hit[0]||"not seen: "+x.fails.join("; ")):x.code===0?"the parts add up":x.fails.join("; ")); });
}
fs.rmSync(DIR,{recursive:true,force:true});
console.log(wrong?"\n"+wrong+" NOT as expected":"\nevery control as expected"); process.exit(wrong?1:0);

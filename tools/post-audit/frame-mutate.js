#!/usr/bin/env node
/* The negative controls of the December 2026 roadmap's PR 4 ("The paper map, framed on the battle"; MA-16, MA-32): each check it adds, run on a copy with
   the one thing it guards broken, must fail and say so; the build as it is must pass. Four sets: "live", the live block "paperframe"
   (tools/visual/paperframe.js) at 1280 x 720 and on a phone; "self", the self-test's checks of the plate alone (ux5Checks, oneNameChecks); "css", css-test.js; "runtime",
   runtime-test.js's dry run of the frame alone (frame-rt.js). The working tree is only read. Three run at a time (one a set's machine must bear).
   node tools/post-audit/frame-mutate.js [--set live|self|css|runtime] [--only word] [--jobs n] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), HTML="austerlitz-command-map.html", argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const SET=opt("--set")||"live", ONLY=opt("--only"), JOBS=+(opt("--jobs")||3), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"frame-"));
const WHOLE=["if(PHONE&&!PLATE.PHONE) return {pts:MAPCAM.field","if(true) return {pts:MAPCAM.field"], NOMESH=["C.mesh.visible=!!q;","C.mesh.visible=false;"], ALLDAY=["for(var t=T_MIN;t<=T_MAX;t++) if(!notYetAt(id,t)&&!goneAt(id,t)) add(posAtClock(id,t)); });","for(var t=450;t<=930;t++) if(!notYetAt(id,t)&&!goneAt(id,t)) add(posAtClock(id,t)); });"];
const NOTWICE=["function plateNamed(it){ var v=mode===\"staff\"&&!it.keep?plateVillageOf(it):null;","function plateNamed(it){ var v=mode===\"staff\"&&!it.keep&&it.cat===\"place\"?plateVillageOf(it):null;"];
const TWICE=["if(it.words&&(it.cat===\"place\"||it.cat===\"objective\"))","if(it.words&&it.cat===\"place\")"];   /* the fault as it was: the layer's objectives not looked at */
/* [name, [was, is] or null (the control), the failure expected, the file (the built page if none)] */
const CASES={ live:[
  ["the build as it is",null,null],
  ["the whole sheet framed again",WHOLE,/the battle drawn 1 times the whole sheet's fit, under 1.5/],
  ["framed on 07:30 to 15:30 alone",ALLDAY,/beyond the neatline: /],
  ["the frame drawn past its rectangle",["GAP:10, PAD:[12,9],","GAP:10, PAD:[-30,-30],"],/beyond the neatline: /],
  ["the frame following the clock",["  if(PLATE.battle) return PLATE.battle;\n","  PLATE.F=(PLATE.F||0)+1;\n",[ALLDAY[0],ALLDAY[0].replace("t=T_MIN;t<=T_MAX","t=Math.floor(clock);t<=clock+1")]],/the frame changes with the hour/],
  ["the neatline round another rectangle",["function plateFrame(){ return MAPCAM.frame().rect; }","function plateFrame(){ return MAPCAM.freeRect(MAPCAM.fieldExt()); }"],/not 7 px round the free rectangle for the battle's ground/],
  ["the cartouche without its corner",["    if(!S.some(function(s){ return s[0]>q[0]-c","    if(false&&!S.some(function(s){ return s[0]>q[0]-c"],/no cartouche, or not the moment's words/],
  ["the zoom's limit the battle's",["lim.max=Math.max(0.8,fit(FIELD).wpp*1.5);","lim.max=0.5;"],/the whole sheet is not in the free map/],
  ["the Overview's button to another view",["if(v===VANTAGE.plan) MAPCAM.frameField(); else","if(false) MAPCAM.frameField(); else"],/the Overview's button did not bring the frame back/],
  ["the sheet not cut at the neatline",NOMESH,/drawn outside the neatline, from the picture/],
  ["the sheet still cut with the plate down",["return plateOn()&&b?[","return b?[",["PLATE.box=PLATE.frame=PLATE.cart=null; PLATE.nk=PLATE.pk=\"\"; plateClip(VW,VH); return; }","PLATE.nk=PLATE.pk=\"\"; plateClip(VW,VH); return; }"]],/the sheet still cut at the neatline it had/],
  ["the heights not lettered",["var PLATE_FIRST=[{id:\"pratzen\",area:true},","var PLATE_FIRST=["],/the Pratzen Heights not lettered at/],
  ["the stream not lettered",[",{id:\"goldbach\",line:true}];","];"],/the Goldbach not lettered at/],
  ["the names after the layer",["PLATE.NAMES=\"counters\";","PLATE.NAMES=\"after\";"],/not lettered at|fewer of the twelve villages|of the twelve named, under/],
  ["an objective's name beside its village's",TWICE,/named twice: /],
  ["a name left under a leader line",["  if(plMid) plateClear(elig,VW,VH,panels,obst);\n","\n"],/a leader line runs through \d+ of the \d+ names/],
  ["a phone's name under a leader line",["||lines&&plateStruck(lines,[x0,y0,x1,y1])",""],/a name a leader line runs through/],
  ["the phone's old frame",["PHONE:true","PHONE:false"],/on a phone: drawn 1 times/]
 ], self:[
  ["the build as it is",null,null],
  ["the whole sheet framed again",WHOLE,/FAIL the paper map framed on the battle/],
  ["framed on 07:30 to 15:30 alone",ALLDAY,/FAIL the paper map framed on the battle/],
  ["the zoom's limit the battle's",["lim.max=Math.max(0.8,fit(FIELD).wpp*1.5);","lim.max=0.5;"],/FAIL the paper map framed on the battle/],
  ["the cartouche over a place",["    if(!S.some(function(s){ return s[0]>q[0]-c","    if(q[2]===\"bottom left\"||false&&!S.some(function(s){ return s[0]>q[0]-c"],/FAIL the cartouche/],
  ["the sheet not cut at the neatline",NOMESH,/FAIL the sheet ends at the neatline/],
  ["the cut one line too far out",["g=PLATE.IN+2.5;","g=-3;"],/FAIL the sheet ends at the neatline/],
  ["the label pass not cut",["  plateScissor(true);   /* PR 4","  /* PR 4"],/FAIL the sheet ends at the neatline/],
  ["the scissor left on",["  plateScissor(false);\n","\n"],/FAIL the sheet ends at the neatline/],
  ["the layer not cut",["e.style.clipPath=css; });","e.style.clipPath=\"\"; });"],/FAIL the sheet ends at the neatline/],
  ["the two names after the villages",["return PLATE_FIRST.concat(PLATE_TWELVE);","return PLATE_TWELVE.concat(PLATE_FIRST);"],/FAIL the Pratzen Heights and the Goldbach/],
  ["the heights' name off the plateau",["for(j=Math.min.apply(null,Y);j<=Math.max.apply(null,Y);j+=PLATE.STEP) if(onPlateau([i,j])) P.push([i,j]); }","P.push([i+260,Y[0]]); P.shift(); }"],/FAIL the Pratzen Heights and the Goldbach/],
  ["the stream's name off the stream",["else A.push([s[0]-6-w,s[1]-h/2],[s[0]+6,s[1]-h/2]); });","else A.push([s[0]+30,s[1]-h/2]); });"],/FAIL the Pratzen Heights and the Goldbach/],
  ["an objective's name beside its village's",TWICE,/FAIL no village of the paper map named twice/]
 ], css:[
  ["the tree as it is",null,null],
  ["the frame's hours typed",ALLDAY,/not every formation's place at every minute/,"app.js"],
  ["the zoom's limit not the sheet's",["lim.max=Math.max(0.8,fit(FIELD).wpp*1.5);","lim.max=Math.max(0.8,1.2);"],/the zoom's limit is not the whole modelled ground's/,"app.js"],
  ["the cut with depth",["depthTest:false, depthWrite:false, transparent:true, fog:false, side:THREE.DoubleSide","depthWrite:false, transparent:true, fog:false, side:THREE.DoubleSide"],/the cut is not drawn last, without depth/,"app.js"],
  ["the label pass not cut",["  plateScissor(true);   /* PR 4","  /* PR 4"],/the label pass alone is not the one cut/,"app.js"],
  ["the cut asking for a frame",["C.key=k; C.mesh.visible=!!q;","C.key=k; C.mesh.visible=!!q; requestRender(2);"],/the cut asks for a frame of its own/,"app.js"],
  ["the two names after the villages",["return PLATE_FIRST.concat(PLATE_TWELVE);","return PLATE_TWELVE.concat(PLATE_FIRST);"],/does not begin with the heights and the stream/,"app.js"],
  ["an objective's name beside its village's",NOTWICE,/a label of a village already named is not withheld/,"app.js"]
 ], runtime:[
  ["the tree as it is",null,null],
  ["framed on 07:30 to 15:30 alone",ALLDAY,/not the extent of the day's places/,"app.js"],
  ["a village left out",["  PLATE_TWELVE.forEach(function(v){ add(plateAt(v)); });","  PLATE_TWELVE.slice(0,6).forEach(function(v){ add(plateAt(v)); });"],/not the extent of the day's places/,"app.js"],
  ["the frame following the clock",["  if(PLATE.battle) return PLATE.battle;\n","",[ALLDAY[0],ALLDAY[0].replace("t=T_MIN;t<=T_MAX","t=Math.floor(clock);t<=clock+1")]],/the paper map's frame changes with the clock/,"app.js"],
  ["the frame drawn past its rectangle",["PLATE.PAD, rect:","[-20,-20], rect:"],/places outside it/,"app.js"],
  ["the zoom's limit the battle's",["lim.max=Math.max(0.8,fit(FIELD).wpp*1.5);","lim.max=0.3;"],/short of the whole sheet's fit/,"app.js"],
  ["a panel that opens moves the map",["if(s.wpp<st.wpp*0.99||more) showField(s,instant); },","if(s.wpp!==st.wpp) showField(s,instant); },"],/a panel opening over the framed field moved it/,"app.js"],
  ["a strip freed beside the map not taken",["if(s.wpp<st.wpp*0.99||more) showField","if(s.wpp<st.wpp*0.99) showField"],/a strip freed beside the field, at the same scale, not taken/,"app.js"]
 ] }[SET];
const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
/* the self-test's checks of the plate alone, the WebGL draw skipped (none of them reads a picture) */
async function plateChecks(html){ const U=require("../ux-step5/lib.js"), b=await U.launch();
  try{ const p=await U.open(b,html,{vp:[1280,720]}); await U.closeCard(p); const r=await p.evaluate(()=>{ const rr=renderer.render; renderer.render=function(){}; try{ return (typeof oneNameChecks==="function"?oneNameChecks():[]).concat(ux5Checks()); } finally { renderer.render=rr; } });
    return {status:r.length>=8&&r.every(x=>x.ok)?0:1, out:r.map(x=>(x.ok?"ok   ":"FAIL ")+x.name.slice(0,90)+(x.ok?"":": "+x.detail)).join("\n")};
  } catch(e){ return {status:2,out:String(e.stack||e)}; } finally { await b.close(); } }
async function one(c,i){
  const [name,m,want,file]=c, dir=path.join(TMP,String(i)), target=file&&/\./.test(file)?file:HTML; let r=null, no=null; fs.mkdirSync(dir);
  const change=f=>{ let t=fs.readFileSync(f,"utf8"); const P=[[m[0],m[1]]].concat(m.slice(2)); for(const q of P){ const n=t.split(q[0]).length-1; if(n!==1) return "the text to break stands "+n+" times in "+target+": "+q[0].slice(0,60); t=t.split(q[0]).join(q[1]); } fs.writeFileSync(f,t); return null; };
  if(SET==="live"||SET==="self"){ const h=path.join(dir,"page.html"); fs.copyFileSync(path.join(ROOT,HTML),h); if(m) no=change(h);
    if(!no) r=SET==="self"?await plateChecks(h):await run(process.execPath,[path.join(ROOT,"tools","post-audit","blocks.js"),h,"--only","paperframe","--selftest"],{cwd:ROOT,env:process.env}); }
  else { fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(dir,"node_modules"));
    if(m) no=change(path.join(dir,target)); if(!no){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
    if(!no) r=await run(process.execPath,[SET==="css"?"css-test.js":path.join("tools","post-audit","frame-rt.js")],{cwd:dir,env:process.env}); }
  if(no) r={status:-1,out:no}; const hit=want&&want.exec(r.out), ok=want?r.status===1&&!!hit:r.status===0; fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+"  exit "+r.status+(want?" (must fail): "+(hit?hit[0]:(r.out.split("\n").filter(l=>/^ {2}\S|!|FAIL|E /.test(l)).slice(0,3).join(" | ").slice(0,600)||r.out.slice(-300))):" (must pass)"+(ok?"":": "+r.out.slice(-600)))); return ok; }
(async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||q[0][0].indexOf(ONLY)>=0); let n=0, bad=0; const all=Q.length;
  await Promise.all(Array.from({length:JOBS},async()=>{ while(Q.length){ const q=Q.shift(); n++; if(!await one(q[0],q[1])) bad++; } }));
  fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!n?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!n?1:0); })();

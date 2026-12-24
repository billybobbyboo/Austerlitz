#!/usr/bin/env node
/* The negative controls of the December 2026 roadmap's PR 3 ("The source trail"; MA-05, MA-17): each check it adds, run on a copy with the one thing it
   guards broken, must fail and say so; the build as it is must pass. Three sets: "live", the live block "trail" (tools/visual/trail.js) on a changed copy
   of the built page; "test", test.js's part on the links and the positions' basis, on a changed copy of the tree; "runtime", runtime-test.js's
   (trail-rt.js: its two parts alone, about three minutes a run). Since the data task on the A grades (decision 272 (a)) also the rule that every
   position graded A names its reading, by three ways of breaking it and in the dossier; and since 24 December 2026 (the owner's word) the areas: POS_AREA against
   the registers and docs/a-grades-evidence/areas.md, and its sentence in the dossier. The working tree is only read. Three run at a time.
   node tools/post-audit/trail-mutate.js [--set live|test|runtime] [--only word] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), HTML="austerlitz-command-map.html", argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const AREAS="docs/a-grades-evidence/areas.md", SET=opt("--set")||"live", ONLY=opt("--only"), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"trail-"));
/* [name, file, was, is, the failure expected (null: the control, which passes)] */
const CASES={ live:[
  ["the build as it is",null,null,null,null],
  ["the day-track under the parts",HTML,"dsec.appendChild(dtk); wrap.appendChild(dsec);","dsec.appendChild(dtk); pSrc.appendChild(dsec);",/the day-track ends \d+ px down a first screen/],
  ["the day-track drawn twice",HTML,"dsec.appendChild(dtk); wrap.appendChild(dsec);","dsec.appendChild(dtk); wrap.appendChild(dsec); pDay.appendChild(dayTrackEl(id));",/2 day-tracks, not one/],
  ["the head's source button gone",HTML,"wrap.appendChild(srcButton(srcRefs,true));   /* Stage 8, 8A (decision 251): the sources at the head */\n\n  /* PR 3 (MA-17)","\n\n  /* PR 3 (MA-17)",/is not visible as the dossier opens/],
  ["a value beside its label",HTML,"#drawer-body .kv,#drawer-body ol.tl li{grid-template-columns:minmax(0,1fr);gap:2px}","",/a column of text .* under 200 px/],
  ["the anchors 14 px",HTML,"MERGE:8, HIT:24","MERGE:8, HIT:14",/px to press, under 24/],
  ["overlapping anchors not parted",HTML,"function dtHits(P){","function dtHits(P){ return P;",/pairs of anchors cross/],
  ["the way back to the nearest minute",HTML,"DTBACK=null; setClock(K.t,","DTBACK=null; setClock(Math.round(K.t),",/the way back by a click gives/],
  ["the way back takes the phase's view",HTML,"DTBACK=null; setClock(K.t,{camera:false});","DTBACK=null; setClock(K.t,{camera:false}); landCam.position.fromArray([0,300,300]);",/the way back by a click moved the camera or the selection/],
  ["the way back forgets the selection",HTML,"DTBACK=null; setClock(K.t,{camera:false});","DTBACK=null; setClock(K.t,{camera:false}); select('f','lich');",/the way back by a click moved the camera or the selection/],
  ["a second anchor becomes the way back",HTML,"if(!(DTBACK&&DTBACK.id===id&&Math.abs(clock-DTBACK.to)<1e-6)) DTBACK=","DTBACK=",/after a second on an anchor the way back reads/],
  ["a position without its sentence",HTML,"esc(B.none))+'</span>'; }","(k==='kollo@5'?'':esc(B.none)))+'</span>'; }",/kollo@5 shows none of the three basis sentences/],
  ["a position left out",HTML,"return a.p!==null; }).map(function(a){\n    return '<li><b>'","return a.p!==null&&!(id==='dok'&&a.ph===7); }).map(function(a){\n    return '<li><b>'",/the positions listed are not its plotted ones/],
  ["a reading without its link",HTML,"return x.urls?workHtml(x):esc(x.w);","return esc(x.w);",/shows none of the three basis sentences/],
  ["the reading elsewhere without its link",HTML,'(a.vs?" "+say(B.vs,a.vs):"")','(a.vs?" "+say(B.vs,a.vs).replace(/<[^>]+>/g,""):"")',/shows none of the three basis sentences/],
  ["an area said in a settled place's words",HTML,'area:"A reading gives this area, not the exact place: %w."','area:"The reading for this place: %w."',/a basis sentence never met/],
  ["the positions given under a reading",HTML,"if(readHidden(id)) return '<p class=\"prose\">'+esc(readUnknown())+'</p>';\n  return '<p class=\"dt-note\">'","return '<p class=\"dt-note\">'",/of its places or their basis shown/],
  ["the present position's basis under a reading",HTML,"var lgp=f.track&&!readHidden(id)&&","var lgp=f.track&&",/of its places or their basis shown/],
  ["a link with a handle on the page",HTML,'target="_blank" rel="noopener noreferrer"','target="_blank" rel="opener"',/a link out of rule/],
  ["two pages under one name",HTML,'esc((n>1?x.w+", "+t+" "+L.of.replace("%c",n):t)+", "+im+", "+L.tab)','esc(im+", "+L.tab)',/one name for \d+ addresses/]
 ], test:[
  ["the tree as it is",null,null,null,null],
  ["a reading that does not name the anchor","app.js",'"gqg@8":{src:','"sthilaire@4":{src:',/does not name this anchor/],
  ["a page that is not the entry's","app.js",'at:"p. 54", rd:"stut','at:"p. 55", rd:"stut',/is not on the entry's source line/],
  ["another work's name","app.js",'"lang@2":{src:"stutterheim1806de"','"lang@2":{src:"schoenhals1873"',/the reading is of stutterheim1806de, not schoenhals1873/],
  ["an address typed in the sources","app.js","var READING_LINKS=/*READING_LINKS*/{};","var READING_LINKS=/*READING_LINKS*/{}; /* https://archive.org/download/x/page/n1.jpg */",/types a source's address/],
  ["an address changed in the product",HTML,"derkriegindeuts00schgoog/page/n171.jpg","derkriegindeuts00schgoog/page/n172.jpg",/the product's READING_LINKS is not the registers'/],
  ["the generator a leaf out","tools/reading_links.py","for k in range(int(m.group(1)), int(m.group(2) or m.group(1)) + 1):","for k in range(int(m.group(1)) + 1, int(m.group(2) or m.group(1)) + 2):",/is in no register for it/],
  ["the generator without its second rule","tools/reading_links.py","for m in LEAF.finditer(","for m in [] and LEAF.finditer(",/none, though a register gives an address/],
  ["an A whose reading is taken out","app.js",'  "santon@0":{src:"corr11_1863", at:"pp. 441, 449", rd:"corr11.p441-449.santon-17e"},\n',"",/santon@0: graded A, and POS_BASIS names no reading for it/],
  ["a B raised to A without a reading","data.js",'p:[309,207],cf:"B",via:','p:[309,207],cf:"A",via:',/gqg@6: graded A, and POS_BASIS names no reading for it/],
  ["an A carried on to a position without a reading","data.js",'cf:"B",act:"Artillery of IV Corps and of','cf:"A",act:"Artillery of IV Corps and of',/heightguns@9: graded A, and POS_BASIS names no reading for it/],
  ["an area's page that is not the entry's","app.js",'"gqg@0":{src:"mikhailovsky1844", at:"p. 177"','"gqg@0":{src:"mikhailovsky1844", at:"p. 187"',/POS_AREA\["gqg@0"\]: page p\. 187 is not on the entry's source line/],
  ["an area under another work's name","app.js",'"bag@8":{src:"schoenhals1873"','"bag@8":{src:"stutterheim1806de"',/POS_AREA\["bag@8"\]: the reading is of schoenhals1873/],
  ["an area taken out of the page","app.js",'  "lich@0":{src:"stutterheim1806de", at:"p. 38", rd:"stutterheim1806de.p38.iii-iv-columns-1dec"},\n',"",/lich@0: graded B, and neither a reading's place nor its area is named for it/],
  ["the reading elsewhere taken out","app.js",', vs:{src:"stutterheim1806de", at:"p. 71", rd:"stut.p71.bagration-six"}}','}',/areas\.md has another reading put it elsewhere, POS_AREA has not/],
  ["a position graded C given an area","app.js",'  "gqg@0":{src:"mikhailovsky1844"','  "vandamme@0":{src:"mikhailovsky1844", at:"p. 177", rd:"md1844.p177.kurgan-sun"},\n  "gqg@0":{src:"mikhailovsky1844"',/POS_AREA\["vandamme@0"\]: graded C, not B/],
  ["words the reading does not have",AREAS,"на курганѣ при Шлапаницѣ","на курганѣ при Аустерлицѣ",/words that md1844\.p177\.kurgan-sun's entry does not have/],
  ["a C raised to B without a reading","data.js",'9:{p:[286,249],cf:"C",st:"holding"}','9:{p:[286,249],cf:"B",st:"holding"}',/guard_inf@9: graded B, and neither a reading's place nor its area is named for it/],
  ["a C raised to B on the list of those without","data.js",'p:[331,200],st:"withdrawing",cf:"C"','p:[331,200],st:"withdrawing",cf:"B"',/areas\.md has no reading for kollo@6, graded B, not C/],
  ["a grade carried on over a lowered one","data.js",'p:[261,268],cf:"B",','p:[261,268],',/POS_AREA\["c_gren@7"\]: graded C, not B/],
  ["a position judged twice",AREAS,"| `kollo@6` | ","| `lich@0` | It has one. |\n| `kollo@6` | ",/areas\.md has two rows for lich@0/]
 ], runtime:[
  ["the positions given under a reading","app.js","if(readHidden(id)) return '<p class=\"prose\">'+esc(readUnknown())+'</p>';\n  return '<p class=\"dt-note\">'","return '<p class=\"dt-note\">'",/dossier gives its plotted positions or their basis/],
  ["a position left out","app.js","return a.p!==null; }).map(function(a){\n    return '<li><b>'","return a.p!==null&&!(id==='dok'&&a.ph===7); }).map(function(a){\n    return '<li><b>'",/dok: lists/],
  ["a basis given on the march","app.js","if(lgp&&(!lgp.b||lgp.u<=0)) whr+=","if(lgp) whr+=",/marching from \d+, a plotted position's basis is given/],
  ["an A whose reading is taken out","app.js",'  "santon@0":{src:"corr11_1863", at:"pp. 441, 449", rd:"corr11.p441-449.santon-17e"},\n',"",/santon@0: graded A, and its dossier says that no source is named for it/],
  ["the reading elsewhere left out","app.js",'(a.vs?" "+say(B.vs,a.vs):"")','""',/none of the three sentences/]
 ] }[SET];
const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
async function one(c,i){
  const [name,file,was,is,want]=c, dir=path.join(TMP,String(i)); let cmd, args, cwd=ROOT;
  const change=f=>{ const t=fs.readFileSync(f,"utf8"), n=t.split(was).length-1; if(!n||n>1&&!/^(derkr|target)/.test(was)) return "the text to break stands "+n+" times in "+file; fs.writeFileSync(f,t.split(was).join(is)); return null; };
  fs.mkdirSync(dir); let no=null;
  if(SET==="live"){ fs.copyFileSync(path.join(ROOT,HTML),path.join(dir,"page.html")); if(file) no=change(path.join(dir,"page.html")); args=[path.join(ROOT,"tools","post-audit","blocks.js"),path.join(dir,"page.html"),"--only","trail"]; }
  else { fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(dir,"node_modules")); cwd=dir;
    if(file) no=change(path.join(dir,file)); if(!no&&file&&file!==HTML){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
    args=[SET==="test"?"test.js":path.join("tools","post-audit","trail-rt.js")]; }
  const r=no?{status:-1,out:no}:await run(process.execPath,args,{cwd:cwd,env:process.env}), hit=want&&want.exec(r.out), ok=want?r.status===1&&!!hit:r.status===0;
  fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+"  exit "+r.status+(want?" (must fail): "+(hit?hit[0]:(r.out.split("\n").filter(l=>/^ {2}\S|!|E /.test(l)).slice(0,3).join(" | ")||r.out.slice(-300))):" (must pass)"+(ok?"":": "+r.out.slice(-400)))); return ok; }
(async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||q[0][0].indexOf(ONLY)>=0); let n=0, bad=0; const all=Q.length;
  await Promise.all([0,1,2].map(async()=>{ while(Q.length){ const q=Q.shift(); n++; if(!await one(q[0],q[1])) bad++; } }));
  fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!n?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!n?1:0); })();

#!/usr/bin/env node
/* The negative controls of the December 2026 roadmap's PR 6 ("Whose eyes?" keeps the enemy's secrets; MA-13): each check it adds, run on a copy with the one thing it guards broken,
   must fail and say so; the build as it is must pass. Three sets: "live", the live block "eyes" (tools/visual/eyes.js), a broken copy on the one part that shows it; "css",
   css-test.js; "runtime", runtime-test.js's dry run alone (eyes-rt.js). The working tree is only read. Three run at a time.
   node tools/post-audit/eyes-mutate.js [--set live|css|runtime] [--only word|word] [--jobs n] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), HTML="austerlitz-command-map.html", argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const SET=opt("--set")||"live", ONLY=opt("--only"), JOBS=+(opt("--jobs")||3), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"eyes-"));
const NOHIDE=["  return e.forms.length>0&&e.forms.every(readHidden);","  return false;"], SOME=["  return e.forms.length>0&&e.forms.every(readHidden);","  return e.forms.some(readHidden);"],
  NODEC=["  if(e.kind===\"decision\") return true;\n","\n"], OWNSIDE=["if(commandView===\"none\"||!e||e.side===commandView) return false;","if(commandView===\"none\"||!e) return false;"],
  ALWAYS=["  if(commandView===\"none\"||!e||e.side===commandView) return false;\n  if(eventAhead(e))","  if(!e) return false;\n  if(eventAhead(e))"],
  LAYER=["var a=eventHidden(k.e)?0:sel?1:w;","var a=sel?1:w;"], OPENED=["var a=eventHidden(k.e)?0:sel?1:w;","var a=sel?1:eventHidden(k.e)?0:w;"], GLYPH=["k.sp.visible=a>0.02; k.labelOn=(a>0.45);","k.sp.visible=w>0.02; k.m.opacity=w*0.95; k.labelOn=(a>0.45);"], LABEL=["k.sp.visible=a>0.02; k.labelOn=(a>0.45);","k.sp.visible=a>0.02; k.labelOn=(w>0.45);"],
  TIER=["    if(eventHidden(e)) continue;","    "], GOAL=["function liveKnown(t){ return liveEvents(t).filter(function(x){ return !eventHidden(x.e); }); }","function liveKnown(t){ return liveEvents(t); }"],
  REDUCED=["if(j>j0&&!EVENTS.some(function(e){","if(false&&!EVENTS.some(function(e){"], ROWS=["var known=items.filter(function(it){ return !readHidden(it.id); });","var known=items;"],
  EACH=["(known.length<items.length?'<li><i></i><span>'+esc(readUnknown())+'</span></li>':\"\")","items.filter(function(it){ return readHidden(it.id); }).map(function(it){ return '<li><i style=\"background:'+NATION[FORMATIONS[it.id].nation].fill+'\"></i><span>'+esc(readUnknown())+'</span></li>'; }).join(\"\")"],
  SILENT=["(known.length<items.length?'<li><i></i><span>'+esc(readUnknown())+'</span></li>':\"\")","\"\""], STALE=["function changesFollow(){ if(changesKey()!==_chgKey) paintChanges(curPhase); }","function changesFollow(){}"],
  SAID=["  if(eventHidden(e)) wrap.appendChild(el(\"p\",\"hh read-note\"","  if(false) wrap.appendChild(el(\"p\",\"hh read-note\""], CLOCK=["(he?\"h|\"+Math.floor(clock+1e-9):\"-|\")","(he?\"h|\":\"-|\")"], MSG=["?null:mlShortName(it); };","?mlShortName(it):mlShortName(it); };"],
  PHONE=["if(s&&!eventHidden(s)) return s.id;","if(s) return s.id;"], LINKS=["    if(!hidAct) mine=mine.filter(function(x){ return !eventHidden(x.e); });","    "], CENTRE=["if(!eventHidden(e)) centreOnMap(e.p,96);","centreOnMap(e.p,96);"],
  NOTE=["</p><p class=\"eyes-note\" id=\"eyes-own\">'+esc(EYES.OWN)+'</p><p class=\"cmdwho\">'","</p><p class=\"cmdwho\">'"],
  /* the roadmap of 1 January 2027's PR 6: each of its rules put back alone */
  HOUR=["  if(eventAhead(e)) return true;","  "], MOVE=["!(isFoe(it.id)&&it.from!==null&&clock<it.from-1e-9)&&!orderAct","!orderAct"], DAWN=["\"gqg@0\":1,",""], DAWNAL=["\"ahq@0\":1,",""], RIDE=["\"lich@0\":1,",""], GUARD=[",\"rg_inf@0\":1}","}"], ORDER=["return isFoe(id)&&ORDER_ACTS.hasOwnProperty","return false&&ORDER_ACTS.hasOwnProperty"],
  PILLS=["  if(readHidden(id)) return '<span class=\"pill ghost\">'","  if(false) return '<span class=\"pill ghost\">'"], OBJ=["  if(s2&&!foe) body+=objRow(id);","  if(s2) body+=objRow(id);"], FROM=["act&&!foe) body+=row(\"From","act) body+=row(\"From"],
  TIMING=["    if(foe) moves+=tmh; else whr+=tmh;","    whr+=tmh;"], NEXT=["    if(foe) h+='<li class=\"next\">","    if(false) h+='<li class=\"next\">"], ARROW=["(readHidden(e.id)||(e.from!==null&&isFoe(e.id)&&clock<e.from-1e-9))","readHidden(e.id)"],
  SKEL=["if(readHidden(id)||(foe&&!posNow(id))) return;",""], SKELNEXT=["      if(foe&&i&&clock<(w?w[0]:b.arr)-1e-9) break;\n","\n"], TURN=["  items=changesTurn(items,phIdx);","  items.sort(function(a,b){ return a.rank-b.rank; }); items=items.slice(0,7);"],
  HEAD=["  if(eventHidden(e)) wrap.appendChild(el(\"h2\",\"own-head\",esc(LABELS.reading.account)));\n","\n"], REPORT=["(!card||(foe&&R.kn===\"uncertain\"))","(!card)"], LINE=["p.hidden=commandView===\"none\";","p.hidden=true;"],
  COUNT=["(commandView!==\"none\"?esc(LABELS.reading.count)+\" \":\"\")","\"\""], DAY=["  if(foe) pDay.appendChild(el(\"p\",\"own-note\",esc(ownDay)));\n","\n"], WORDS=["where they stand \"+","where they are \"+"];
/* [name, [was, is] or null (the control), the failure expected, the block's part (live) or the file (css, runtime)] */
const D="desktop:", CASES={ live:[
  ["the build as it is",null,null,""],
  ["no event hidden but the decisions",NOHIDE,/a hidden event told by a label/,D+"sweep"],
  ["one unknown formation enough",SOME,/not drawn/,D+"minute"],
  ["the enemy's decision shown",NODEC,/a hidden event told by a glyph/,D+"sweep"],
  ["the observer's own events hidden",OWNSIDE,/not drawn/,D+"minute"],
  ["hidden with nobody's eyes chosen",ALWAYS,/nobody's eyes chosen, at/,D+"none"],
  ["the glyph kept",GLYPH,/told by a glyph/,D+"sweep"],
  ["the glyph kept: a press opens it",GLYPH,/told by a press on the map/,D+"sweep"],
  ["the label kept",LABEL,/told by a label/,D+"sweep"],
  ["the label kept: its name on the page",LABEL,/told by a name on the page/,D+"sweep"],
  ["the label kept on a phone",LAYER,/phone, terrain, the Allied reading: a hidden event told by a glyph/,"phone:sweep"],
  ["the label kept while the clock plays",LABEL,/while the clock plays/,D+"play"],
  ["a formation stands out for it",TIER,/a formation named or raised for it/,D+"sweep"],
  ["Follow frames it",GOAL,/Follow's goal moved by a hidden event/,D+"follow"],
  ["reduced motion moves for it",REDUCED,/reduced motion: the eye moved/,D+"follow"],
  ["every row told",ROWS,/"What changed" told of a formation/,D+"sweep"],
  ["the sentence once a row, in the nation's colour",EACH,/the sentence stands \d+ times|carries a nation's colour/,D+"sweep"],
  ["the rows gone without a word",SILENT,/the sentence stands 0 times/,D+"sweep"],
  ["the rows not followed by the clock",STALE,/"What changed"/,D+"sweep"],
  ["an opened event drawn",OPENED,/opened from the timeline is drawn/,D+"open"],
  ["an opened event without a word why",SAID,/does not say that the reading does not know it/,D+"open"],
  ["its sentence not followed by the clock",CLOCK,/does not follow the clock/,D+"open"],
  ["a lost label named by the message",MSG,/a focused label lost to the reading/,D+"open"],
  ["an enemy event before its hour",HOUR,/told by a (label|glyph)/,D+"sweep"],
  ["both sides not in turn",TURN,/"What changed"/,D+"sweep"],
  ["an enemy's order told",ORDER,/its order told on its card/,D+"cards"],
  ["Napoleon's words of 04:00 told",DAWN,/al 08:00 gqg: its order told on its card/,D+"cards"],["Kutuzov's words of 04:00 told",DAWNAL,/fr 08:00 ahq: its order told on its card/,D+"cards"],
  ["Liechtenstein's words of 04:00 told",RIDE,/fr 04:00 lich: its order told on its card/,D+"cards"],["the Russian Guard's words of 04:00 told",GUARD,/fr 04:00 rg_inf: its order told on its card/,D+"cards"],
  ["the status of a formation not known",PILLS,/its card's pills are/,D+"cards"],
  ["an enemy's objective on its card",OBJ,/its card gives an objective/,D+"cards"],
  ["an enemy's timing under Now",TIMING,/under Now its dossier gives Timing/,D+"cards"],
  ["an enemy's day without whose account it is",DAY,/its day opens with/,D+"cards"],
  ["no line under the phase's title",LINE,/the line under the phase's title/,D+"cards"],
  ["an opened event without the account's name",HEAD,/begins with/,D+"open"]
 ], css:[
  ["the tree as it is",null,null],
  ["no event hidden but the decisions",NOHIDE,/does not ask readHidden/,"app.js"],["the enemy's decision shown",NODEC,/the enemy's decision is not hidden/,"app.js"],["hidden with nobody's eyes chosen",ALWAYS,/hides something with nobody's eyes chosen/,"app.js"],
  ["an opened event drawn",OPENED,/do not follow eventHidden first/,"app.js"],["an opened event without a word why",SAID,/does not say why the map shows nothing/,"app.js"],["a lost label named by the message",MSG,/names what the reading lost/,"app.js"],
  ["an order linked",LINKS,/links the enemy's decision/,"app.js"],["a phone's words for it",PHONE,/a phone's event not the one that leads/,"app.js"],["a formation stands out for it",TIER,/tiers name a formation for a hidden event/,"app.js"],
  ["Follow frames it",GOAL,/liveKnown keeps a hidden event/,"app.js"],["reduced motion moves for it",REDUCED,/under reduced motion Follow moves/,"app.js"],["\"Go to this moment\" centres on it",CENTRE,/centres on a hidden event/,"app.js"],
  ["every row told",ROWS,/the rows are not asked of readHidden/,"app.js"],["the sentence once a row, in the nation's colour",EACH,/the sentence does not stand once/,"app.js"],["the sentence missing beside the control",NOTE,/not said twice|not the control's/,"app.js"],
  ["the rule in other words",WORDS,/EYES\.RULE is not the rule/,"app.js"]
 ], runtime:[
  ["the tree as it is",null,null],
  ["no event hidden but the decisions",NOHIDE,/hidden false/,"app.js"],["one unknown formation enough",SOME,/hidden true/,"app.js"],["the enemy's decision shown",NODEC,/hidden false/,"app.js"],["an opened event drawn",OPENED,/drawn because it is opened/,"app.js"],
  ["the glyph kept",GLYPH,/'s glyph true/,"app.js"],["the label kept",LABEL,/'s label true/,"app.js"],["a formation stands out for it",TIER,/stands out for no event it may tell|a live label/,"app.js"],["Follow frames it",GOAL,/Follow frames/,"app.js"],
  ["every row told",ROWS,/What changed reads/,"app.js"],["the rows not followed by the clock",STALE,/What changed reads/,"app.js"],["an opened event without a word why",SAID,/does not say why the map shows nothing/,"app.js"],["an order linked",LINKS,/dossier links a hidden event/,"app.js"],
  ["a phone's words for it",PHONE,/'s words on a phone/,"app.js"],
  ["an enemy event before its hour",HOUR,/hidden false/,"app.js"],["an enemy's move before it begins in What changed",MOVE,/What changed reads/,"app.js"],["both sides not in turn",TURN,/one side's list|What changed reads/,"app.js"],["an enemy's order told",ORDER,/What changed reads|an order, told/,"app.js"],
  ["Napoleon's words of 04:00 told",DAWN,/gqg's act, an order, told/,"app.js"],["Kutuzov's words of 04:00 told",DAWNAL,/ahq's act, an order, told/,"app.js"],
  ["Liechtenstein's words of 04:00 told",RIDE,/What changed reads/,"app.js"],["the Russian Guard's words of 04:00 told",GUARD,/rg_inf's act, an order, told/,"app.js"],
  ["the status of a formation not known",PILLS,/, not known, has \d pills/,"app.js"],["an enemy's objective on its card",OBJ,/card gives an enemy's objective/,"app.js"],["an enemy's next move on its card",FROM,/card gives an enemy's next move/,"app.js"],["an enemy's timing under Now",TIMING,/gives, under Now/,"app.js"],
  ["an enemy's next move under Now",NEXT,/gives, under Now|does not say that its next move/,"app.js"],["an enemy's arrow before its move",ARROW,/arrow drawn before its move/,"app.js"],["the skeleton of troops not known",SKEL,/the skeleton marks/,"app.js"],["the skeleton of a known enemy's next move",SKELNEXT,/the skeleton (marks where|draws)/,"app.js"],
  ["an opened event without the account's name",HEAD,/its name stands/,"app.js"],["known by report only, not said",REPORT,/does not say that it is known by report/,"app.js"],["no line under the phase's title",LINE,/nothing under the phase's title/,"app.js"],["the plateau's figure without what it counts",COUNT,/does not say what it counts/,"app.js"],
  ["an enemy's day without whose account it is",DAY,/does not open with whose account/,"app.js"]
 ] }[SET];
const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
async function one(c,i){
  const [name,m,want,at]=c, live=SET==="live", dir=path.join(TMP,String(i)), target=live||!at?HTML:at; let r=null, no=null; fs.mkdirSync(dir);
  const change=f=>{ let t=fs.readFileSync(f,"utf8"); const n=t.split(m[0]).length-1; if(n!==1) return "the text to break stands "+n+" times in "+target+": "+m[0].slice(0,70); fs.writeFileSync(f,t.split(m[0]).join(m[1])); return null; };
  if(live){ const h=path.join(dir,"page.html"); fs.copyFileSync(path.join(ROOT,HTML),h); if(m) no=change(h);
    if(!no) r=await run(process.execPath,[path.join(ROOT,"tools","post-audit","blocks.js"),h,"--only","eyes"].concat(at?["--part",at]:[]),{cwd:ROOT,env:process.env}); }
  else { fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive|docs)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(dir,"node_modules")); fs.symlinkSync(path.join(ROOT,"docs"),path.join(dir,"docs"));
    if(m) no=change(path.join(dir,target)); if(!no){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
    if(!no) r=await run(process.execPath,[SET==="css"?"css-test.js":path.join("tools","post-audit","eyes-rt.js")],{cwd:dir,env:process.env}); }
  if(no) r={status:-1,out:no}; const hit=want&&want.exec(r.out), ok=want?r.status>0&&!!hit:r.status===0; fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+"  exit "+r.status+(want?" (must fail): "+(hit?r.out.slice(Math.max(0,hit.index-60),hit.index+140).replace(/\s+/g," "):(r.out.split("\n").filter(l=>/^ {2}\S|!|FAIL|E |rror/.test(l)).slice(0,4).join(" | ").slice(0,700)||r.out.slice(-300))):" (must pass)"+(ok?"":": "+r.out.slice(-500))));
  return ok; }
(async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||ONLY.split("|").some(w=>q[0][0].indexOf(w)>=0)); let n=0, bad=0; const all=Q.length;
  await Promise.all(Array.from({length:JOBS},async()=>{ while(Q.length){ const q=Q.shift(); n++; if(!await one(q[0],q[1])) bad++; } }));
  fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!n?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!n?1:0); })();

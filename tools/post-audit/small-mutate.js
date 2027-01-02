#!/usr/bin/env node
/* The negative controls of the December 2026 roadmap's PR 5 ("Small windows and phones"; MA-19, MA-20, UA-07, UA-14): each check it adds, run on a copy with the one thing it
   guards broken, must fail and say so; the build as it is must pass. Four sets: "small", the live block "smallwin" (tools/visual/smallwin.js), a broken copy on the one page that
   shows it; "phone", the live block "phonemap" (tools/visual/phonemap.js), likewise; "css", css-test.js; "runtime", runtime-test.js's dry runs alone (small-rt.js). The working
   tree is only read. Three run at a time.
   node tools/post-audit/small-mutate.js [--set small|phone|css|runtime] [--only word|word] [--jobs n] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {spawn}=require("child_process");
const ROOT=path.resolve(__dirname,"..",".."), HTML="austerlitz-command-map.html", argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const SET=opt("--set")||"small", ONLY=opt("--only"), JOBS=+(opt("--jobs")||3), TMP=fs.mkdtempSync(path.join(os.tmpdir(),"small-"));
const BARE=["var bare=MLP.on&&!(sel||MLP.ev[id]);","var bare=false;"], HQ=["if(drawn(x)&&(x===id||FORMATIONS[x].arm!==\"hq\")){","if(drawn(x)){"], NONE=["{ MLP.ev[x]=1; break; }","{ break; }"], EYES=["||(commandView!==\"none\"&&!(e.side===commandView&&evWindow(e)[0]<=clock))) return;\n    (e.forms",") return;\n    (e.forms"],
  TWO=["if(!k.labelOn||(ph&&k.e.id!==one)) return;","if(!k.labelOn) return;"], OTHER=["  var e=leadEvent(clock); return e?e.id:null; }","  var e=EVENTS.filter(function(x){ return evWeight(x,clock)>0.45; }).pop(); return e?e.id:null; }"],
  TOLD=["  var e=leadEvent(clock); return e?e.id:null; }","  var v=commandView; commandView=\"none\"; var e=leadEvent(clock); commandView=v; return e?e.id:null; }"],   /* both on the function as #127 left it (mended 31 December 2026: until then they no longer found their text) */ TINY=["var SYM_MIN_PHONE=28;","var SYM_MIN_PHONE=6;"], NOSIDE=["SIDE=!PHONE&&typeof window","SIDE=false&&typeof window"], STATUS=["(o.phone&&!o.full&&ic?","(false&&ic?"],
  BOTH=["  if(open&&SMALL) setMenu(false,true);","  "], NOGRIP=["open=!!open&&(PHONE||SMALL||TAB||shortSheet());","open=!!open&&(PHONE||shortSheet());"], END="  #tourbar{width:min(760px,calc(100vw - 20px));bottom:calc(var(--tb) + 8px);padding:11px 16px 10px}";
const add=css=>[END,END+css];
/* [name, [was, is, more pairs] or null (the control), the failure expected, the page (small, phone) or the file (css, runtime)] */
const CASES={ small:[
  ["the build as it is",null,null],
  ["the sheet as tall as the card was",["  :root{--ds:54px}","  :root{--ds:200px}"],/the map has [\d.]+% of the window, under 45%/,"800"],
  ["the sheet not closed at first",["  body:not(.dsheet-open) .dispatch>*:not(.dgrip):not(h2){display:none}",""],/the sheet not closed to its title line/,"800"],
  ["the title cut",["  .dispatch h2{font-size:var(--t-h3);line-height:22px;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  body:not(.dsheet-open) .dispatch>*:not(.dgrip):not(h2){display:none}","  .dispatch h2{font-size:var(--t-h3);line-height:22px;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:90px}\n  body:not(.dsheet-open) .dispatch>*:not(.dgrip):not(h2){display:none}"],/text cut off: h2/,"800"],
  ["the timeline's second row in Study",["  body.mode-staff .tb-cap{order:9}\n","  .tb-cap{order:9;flex-basis:300px}\n"],/the timeline \d+ px tall in Study/,"800"],
  ["the grip dead",NOGRIP,/the sheet opened by its grip not whole/,"800"],
  ["the open sheet cut at its foot",["max-height:min(66vh,calc(100vh - var(--tb) - 62px));padding-bottom:12px;overflow-y:auto}","max-height:min(66vh,calc(100vh - var(--tb) - 62px));padding-bottom:12px;overflow:hidden}"],/the sheet opened by its grip not whole|the end of the sheet's text not reached/,"800"],
  ["the sheet and the Menu together",BOTH,/the sheet and the Menu open together/,"800"],
  ["the Menu's button gone",add("\n  #menubtn{display:none!important}"),/not reached|the Menu not opened|Timeout/,"800"],
  ["the vantages out of reach",add("\n  #tools .van-btn{display:none}"),/vantages not in the open Menu/,"800"],
  ["the tools over the Menu's button",["  .tools{display:none;top:58px;right:10px;z-index:44;","  .tools{display:none;top:12px;right:10px;z-index:44;"],/a control under something else|panels over one another|not opened and closed by its button|Timeout/,"800"],
  ["the welcome off the screen",["max-height:calc(100vh - var(--tb) - 20px);padding:14px 20px 12px}","max-height:none;padding:14px 20px 12px}\n  #firstrun .fr-rows{min-height:420px!important}"],/the welcome not whole on the screen/,"800"],
  ["a dossier's sources far down",["function srcButton(refs,head){","function srcButton(refs,head){ head=false;"],/"How this is sourced" not at the dossier's head/,"1024"],
  ["the dossier over the tools",add("\n  .drawer{width:78vw!important}"),/panels over one another/,"800"],
  ["the view not moved clear of the dossier",["VOFF.tx=W/2-c[0]; VOFF.ty=H/2-c[1]; }","VOFF.tx=-300; VOFF.ty=0; }"],/the selected formation not on the clear map/,"800"],
  ["the view pushed under the sheet",["VOFF.tx=W/2-c[0]; VOFF.ty=H/2-c[1]; }","VOFF.tx=W/2-c[0]; VOFF.ty=H/2-c[1]-190; }"],/a live event at 09:00 under a panel or not drawn/,"800"],
  ["the range one row short",["and (min-height:430.02px) and (max-height:600.98px)\", SMALL=false;","and (min-height:430.02px) and (max-height:590px)\", SMALL=false;"],/the wide layout, not the small one/,"edges"],
  ["the Menu left open past the range",["  if(!want&&!small){ setMenu(false); setDSheet(tab&&TAB_OPEN); }","  if(false){ setMenu(false); setDSheet(false); }"],/the small layout's pieces left behind/,"edges"],
  ["the focus dropped by a resize",["  focusTo(PHONE||SMALL?[\"menubtn\",\"play\",\"restore\"]:[\"play\",\"restore\"]);\n  FOCUS_LOST=null;","  FOCUS_LOST=null; return;"],/the focus lost/,"edges"],
  ["a finger's tap on the grip dead",NOGRIP,/by a finger: /,"touch"]
 ], phone:[
  ["the build as it is",null,null],
  ["every name shown",BARE,/its name shown outside the rule/,"side"],
  ["every name shown, upright",BARE,/the counters cover [\d.]+% of the free map, over 25%/,"up"],
  ["no name a live event asks for",NONE,/its name missing/,"side"],
  ["the headquarters named for its corps",HQ,/its name shown outside the rule/,"up"],
  ["a name that tells a headquarters",EYES,/a name it must not tell/,"up"],
  ["every event's words",TWO,/two events' words at once/,"side"],
  ["the last event's words, not the leading one's",OTHER,/not of the event that leads|another event's words/,"side"],
  ["an event's words that tell a headquarters",TOLD,/the words of an event it does not know of/,"up"],
  ["the marks as small as before",TINY,/a mark under 20 px/,"side"],
  ["a tap on a mark dead",["  if(!mlPhone()||!eventGroup||!eventGroup.visible) return [];","  return [];"],/a tap on the mark of/,"side"],
  ["marks on one place, without the chooser",["if(!(hit&&hit.set&&hit.set.length>1&&evPickMap(hit.set,e.clientX,e.clientY)))","if(true)"],/a tap on the mark of/,"up"],
  ["the chosen formation without its name",["&&!(sel||MLP.ev[id]);","&&!MLP.ev[id];",["full:MLP.on?sel:","full:MLP.on?false:"]],/a tap on a counter/,"side"],
  ["the names kept from the middle of a panel's shift",["return MLS.shift&&VOFF.x===VOFF.tx","return false&&VOFF.x===VOFF.tx"],/a name lost at rest after a panel opened/,"up"],
  ["a shift in one frame missed",["else if(a.ox!==b.ox||a.oy!==b.oy) MLS.shift=true;","else if(VOFF.x!==VOFF.tx||VOFF.y!==VOFF.ty) MLS.shift=true;"],/a name lost at rest after a panel opened, at 2 of/,"up"],
  ["the hover without the name",["(it===fit||it.key===\"c:\"+ML.hover)&&","(it===fit)&&"],/a pointer's hover does not show the name/,"pointer"],
  ["the focus without the name",["(it===fit||it.key===\"c:\"+ML.hover)&&","(it.key===\"c:\"+ML.hover)&&"],/the keyboard's focus does not show the name/,"pointer"],
  ["the status gone from the frame",STATUS,/: no status/,"side"],
  ["the grade gone from the frame",["    (badge?'<span class=\"mlc-badge\"","    (badge&&!o.phone?'<span class=\"mlc-badge\""],/no grade letter/,"side"],
  ["the spoken name cut short",["ground:it.gp,acl:6,aria:counterLabel(f,o)});","ground:it.gp,acl:6,aria:shortName(f)});"],/spoken as/,"side"],
  ["a target under 24 px",[".mlc.mlc-bare{padding-right:8px}",".mlc.mlc-bare{padding-right:0;height:18px}"],/ x 18 px|outside its box/,"side"],
  ["a name cut off",[".mlc-wrap{white-space:normal;width:max-content;max-width:88px;",".mlc-wrap{white-space:nowrap;overflow:hidden;width:30px;max-width:88px;"],/its name cut/,"side"],
  ["the phone held sideways without the rule",NOSIDE,/at 844x390, Landscape with counters at 04:00: the counters cover/,"side"],
  ["the focus dropped when the phone turns",["  focusTo(PHONE||SMALL?[\"menubtn\",\"play\",\"restore\"]:[\"play\",\"restore\"]);\n  FOCUS_LOST=null;","  FOCUS_LOST=null; return;"],/the focus lost/,"side"]
 ], css:[
  ["the tree as it is",null,null],
  ["the two queries apart",["and (min-height:430.02px) and (max-height:600.98px)\", SMALL=false;","and (min-height:430.02px) and (max-height:590px)\", SMALL=false;"],/! .*(one query|SMALL_Q|quer)/,"app.js"],
  ["the sheet and the Menu together",BOTH,/can stand open together/,"app.js"],
  ["every name shown",BARE,/a counter's name by another rule/,"app.js"],
  ["a name that tells a headquarters",EYES,/a name that tells a headquarters/,"app.js"],
  ["a bare name not hidden",[".mlc.mlc-bare .mlc-text{display:none}",""],/a bare counter's name not hidden/,"style.css"],
  ["a name cut",[".mlc-wrap{white-space:normal;",".mlc-wrap{white-space:nowrap;overflow:hidden;"],/a phone's name cut/,"style.css"],
  ["the status on every screen's frame",["(o.phone&&!o.full&&ic?","(!o.full&&ic?"],/the status not on a phone's frame, or on a desktop's/,"symbols.js"],
  ["every event's words",TWO,/more than one event's words on a phone/,"app.js"],
  ["another event's words",OTHER,/not the one that leads the caption/,"app.js"],
  ["the marks as small as before",TINY,/a mark under 24 px or over 40/,"app.js"],
  ["a mouse's short window taken for a phone",["and (max-height:430px) and (pointer:coarse)\", SIDE=false;","and (max-height:430px)\", SIDE=false;"],/not a short window under a finger/,"app.js"]
 ], runtime:[
  ["the tree as it is",null,null],
  ["the grip dead",NOGRIP,/small window: the sheet opened over the open Menu/,"app.js"],
  ["the sheet and the Menu together",BOTH,/small window: the sheet opened over the open Menu/,"app.js"],
  ["the Menu left open past the range",["  if(!want&&!small){ setMenu(false); setDSheet(tab&&TAB_OPEN); }","  if(false){ setMenu(false); setDSheet(false); }"],/leaving the phone layout left the Menu or the sheet open/,"app.js"],
  ["the headquarters named for its corps",HQ,/named for its formations/,"app.js"],
  ["no name a live event asks for",NONE,/nothing named/,"app.js"],
  ["a name that tells a headquarters",EYES,/named by no live event it may tell/,"app.js"],
  ["the status on every screen's frame",["(o.phone&&!o.full&&ic?","(!o.full&&ic?"],/the phone's pieces in a desktop's counter/,"symbols.js"],
  ["another event's words",OTHER,/, the caption's /,"app.js"],
  ["the phone held sideways without the rule",NOSIDE,/its query does not set its flag alone/,"app.js"]
 ] }[SET];
const run=(cmd,args,o)=>new Promise(ok=>{ const c=spawn(cmd,args,o); let s=""; c.stdout.on("data",d=>s+=d); c.stderr.on("data",d=>s+=d); c.on("close",x=>ok({status:x,out:s})); });
async function one(c,i){
  const [name,m,want,at]=c, live=SET==="small"||SET==="phone", dir=path.join(TMP,String(i)), target=live||!at?HTML:at; let r=null, no=null; fs.mkdirSync(dir);
  const change=f=>{ let t=fs.readFileSync(f,"utf8"); for(const q of [[m[0],m[1]]].concat(m.slice(2))){ const n=t.split(q[0]).length-1; if(n!==1) return "the text to break stands "+n+" times in "+target+": "+q[0].slice(0,70); t=t.split(q[0]).join(q[1]); } fs.writeFileSync(f,t); return null; };
  if(live){ const h=path.join(dir,"page.html"); fs.copyFileSync(path.join(ROOT,HTML),h); if(m) no=change(h);
    if(!no) r=await run(process.execPath,[path.join(ROOT,"tools","post-audit","blocks.js"),h,"--only",SET==="small"?"smallwin":"phonemap","--selftest"].concat(at?["--part",at]:[]),{cwd:ROOT,env:process.env}); }
  else { fs.cpSync(ROOT,dir,{recursive:true,filter:s=>!/(^|\/)(\.git|node_modules|archive|docs)$|\.(png|jpe?g|gif|webp|mp4|webm)$/.test(s)}); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(dir,"node_modules")); fs.symlinkSync(path.join(ROOT,"docs"),path.join(dir,"docs"));
    if(m) no=change(path.join(dir,target)); if(!no){ const b=await run("python3",["-B","build.py"],{cwd:dir}); if(b.status) no="the build failed: "+b.out.slice(-300); }
    if(!no) r=await run(process.execPath,[SET==="css"?"css-test.js":path.join("tools","post-audit","small-rt.js")],{cwd:dir,env:process.env}); }
  if(no) r={status:-1,out:no}; const hit=want&&want.exec(r.out), ok=want?r.status>0&&!!hit:r.status===0; fs.rmSync(dir,{recursive:true,force:true});
  console.log((ok?"ok    ":"WRONG ")+name+"  exit "+r.status+(want?" (must fail): "+(hit?hit[0].slice(0,200):(r.out.split("\n").filter(l=>/^ {2}\S|!|FAIL|E |rror/.test(l)).slice(0,4).join(" | ").slice(0,700)||r.out.slice(-300))):" (must pass)"+(ok?"":": "+r.out.slice(-600)))); return ok; }
(async()=>{ const Q=CASES.map((c,i)=>[c,i]).filter(q=>!ONLY||ONLY.split("|").some(w=>q[0][0].indexOf(w)>=0)); let n=0, bad=0; const all=Q.length;
  await Promise.all(Array.from({length:JOBS},async()=>{ while(Q.length){ const q=Q.shift(); n++; if(!await one(q[0],q[1])) bad++; } }));
  fs.rmSync(TMP,{recursive:true,force:true}); console.log(bad||!n?bad+" of "+all+" WRONG":"all "+all+" as they must be"); process.exit(bad||!n?1:0); })();

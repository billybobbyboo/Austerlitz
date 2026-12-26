#!/usr/bin/env node
/* The December 2026 roadmap's PR 6 (MA-13): matched captures of two builds under a headquarters' reading, the first on the left, the second on the right: 1600 x 900 at density 2 and
   a phone's 390 x 844 at density 3 (Chromium's emulation), the page as a visitor has it: the welcome closed and the reading chosen by real presses on the timeline's control, the clock
   set to the minute, the eye where the page opens. Beside each: the events drawn, the labels and the rows of "What changed", read from the page.
   node tools/post-audit/eyes-captures.js <before.html> <after.html> --out folder [--at 04:30,08:20,08:50,12:10] [--view al|fr] [--page desktop|phone] [--quality 72] [--changes] the rail alone, scrolled to "What changed" */
"use strict";
const fs=require("fs"), path=require("path"), L=require("../ux-step3/lib.js"), E=require("../visual/eyes.js");
const argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; }, B=argv.filter(a=>a.endsWith(".html")), OUT=path.resolve(opt("--out")||"captures"), V=opt("--view")||"al", Q=+(opt("--quality")||72);
const AT=(opt("--at")||"04:30,08:20,08:50,12:10").split(",").map(s=>s.split(":")).map(a=>+a[0]*60+ +a[1]), CH=argv.includes("--changes"), PAGES=(opt("--page")||"desktop,phone").split(",");
/* only the frames captured are drawn: a software-drawn frame at density 2 takes seconds */
const draw=p=>p.evaluate(()=>{ if(window.__swr){ renderer.render=window.__swr; window.__swr=null; } AUSTERLITZ_DEBUG.settle(2); });
/* cmd: a file for the Command tab on the phone, the sentence beside the control */
async function shots(b,html,phone,cmd){ const o=[], p=await L.open(b,html,{vp:phone?[390,844]:[1600,900],phone}); await E.still(p); await p.evaluate(E.LIB); await p.evaluate(()=>document.fonts.ready); await L.settle(p,6); await L.closeCard(p); await L.settle(p,6);
  /* a phone's control stands in the Command tab, behind the Menu and the Panels */
  if(phone){ for(const q of ["#menubtn","#panelsbtn","#tab-command",'.cmd-btn[data-cv="'+V+'"]']){ await p.tap(q,{timeout:60000}); await L.settle(p,4); } if(cmd){ await draw(p); fs.writeFileSync(path.join(OUT,cmd),await p.screenshot({type:"jpeg",quality:Q,timeout:120000})); await E.still(p); } await p.tap("#railclose",{timeout:60000}); await L.settle(p,4); }
  else for(let i=0;i<4&&await p.evaluate(()=>commandView)!==V;i++) await p.click("#eyesbtn",{timeout:120000});
  if(await p.evaluate(()=>commandView)!==V) throw new Error("the reading was not chosen by the control"); if(!phone) await p.mouse.move(2,2);
  for(const t of AT){ await p.evaluate(t=>{ setClock(t,{camera:false,instant:true}); mlReset("captured"); for(let i=0;i<40;i++) if(!AUSTERLITZ_DEBUG.settle(20,true)) break; },t); await draw(p); await p.waitForTimeout(500);
    o.push({t,info:await p.evaluate(()=>({labels:__we.labels(),glyphs:__we.glyphs(),rows:[].map.call(document.querySelectorAll("#d-changes li span"),x=>x.textContent)})),png:(await p.screenshot(Object.assign({timeout:120000},CH?{clip:await p.evaluate(()=>{ document.getElementById("d-changes").scrollIntoView({block:"end"}); const q=document.getElementById("rail").getBoundingClientRect(); return {x:q.left,y:q.top,width:q.width,height:q.height}; })}:{}))).toString("base64")}); await E.still(p); }
  await p.context().close(); return o; }
(async()=>{ const b=await L.launch(), d=await b.newContext({viewport:{width:1600,height:900},deviceScaleFactor:1}), rec=[]; fs.mkdirSync(OUT,{recursive:true});
  /* a desktop's page at density 2: lib.js opens it at 1, so its context is asked for again here */
  const nc=b.newContext.bind(b); b.newContext=o=>nc(o&&!o.isMobile&&o.viewport&&o.viewport.width===1600?Object.assign({},o,{deviceScaleFactor:2}):o);
  for(const pg of PAGES){ const phone=pg==="phone", x=await shots(b,path.resolve(B[0]),phone), y=await shots(b,path.resolve(B[1]),phone,phone?"phone-390x844-command-after.jpg":null);
    for(let i=0;i<AT.length;i++){ const c=await d.newPage(); const jpg=await c.evaluate(async([a,z,q])=>{ const g=async s=>{ const i=new Image(); i.src="data:image/png;base64,"+s; await i.decode(); return i; }; const A=await g(a), Z=await g(z), k=document.createElement("canvas"); k.width=A.width+Z.width; k.height=A.height; const x=k.getContext("2d"); x.drawImage(A,0,0); x.drawImage(Z,A.width,0); return k.toDataURL("image/jpeg",q/100).split(",")[1]; },[x[i].png,y[i].png,Q]); await c.close();
      const hm=String(Math.floor(AT[i]/60)).padStart(2,"0")+String(AT[i]%60).padStart(2,"0")+(CH?"-what-changed":""), f=(phone?"phone-390x844-":"1600x900-")+(V==="al"?"allied-":"french-")+hm+".jpg"; fs.writeFileSync(path.join(OUT,f),Buffer.from(jpg,"base64")); rec.push({file:f,before:x[i].info,after:y[i].info}); console.log(f+": before "+JSON.stringify(x[i].info.labels)+" "+JSON.stringify(x[i].info.glyphs)+" "+x[i].info.rows.length+" rows; after "+JSON.stringify(y[i].info.labels)+" "+JSON.stringify(y[i].info.glyphs)+" "+y[i].info.rows.length+" rows"); } }
  if(!CH) fs.writeFileSync(path.join(OUT,"..","records","captures-"+V+".json"),JSON.stringify({builds:B.slice(0,2).map(h=>L.buildInfo(h)),chromium:b.version(),captures:rec},null,1)); await b.close(); })().catch(e=>{ console.error(e); process.exit(1); });

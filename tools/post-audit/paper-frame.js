#!/usr/bin/env node
/* The December 2026 roadmap's PR 4 (docs/audit-2026-12/ROADMAP.md; MA-16, MA-32): the paper map as entered by real clicks, on any build. At each size
   (1600 x 900, 1366 x 768 and 1280 x 720; a phone's page of 390 x 844 by taps) and each hour: the page on the landscape, the clock brought to the hour by the
   time rail's own keys, then Layers and Paper map pressed. Read, never set (tools/visual/ux5.js plateRead, tools/visual/paperframe.js frameRead and namesRead): the scale (true px per
   kilometre), north, the twelve villages lettered, the Pratzen Heights and the Goldbach, any name lettered twice, the formations and villages beyond the
   neatline, and, from the picture, the share of the screen outside the neatline that shows anything but the sheet's plain surround. A capture each.
   node tools/post-audit/paper-frame.js <out-dir> <label>=<build.html> [...] [--at 08:45,09:30,13:00,16:00] [--sizes 1600x900,1366x768,1280x720] [--no-picture] [--no-shots]
   Measurement only. */
"use strict";
const fs=require("fs"), path=require("path"), cp=require("child_process");
const U=require("../ux-step5/lib.js"), X=U.UX5, F=require("../visual/paperframe.js");
const argv=process.argv.slice(2), take=f=>{ const i=argv.indexOf(f); if(i<0) return null; const v=argv[i+1]; argv.splice(i,2); return v; }, flag=f=>{ const i=argv.indexOf(f); if(i<0) return false; argv.splice(i,1); return true; };
const AT=(take("--at")||"08:45,09:30,13:00,16:00").split(",").map(s=>{ const q=s.split(":").map(Number); return q[0]*60+(q[1]||0); });
const SIZES=(take("--sizes")||"1600x900,1366x768,1280x720").split(",").map(s=>s.split("x").map(Number)), NOPIC=flag("--no-picture"), NOSHOT=flag("--no-shots");
const out=path.resolve(argv.shift()), builds=argv.map(a=>{ const i=a.indexOf("="); return {label:a.slice(0,i), html:path.resolve(a.slice(i+1))}; });
const hm=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");
(async()=>{
  fs.mkdirSync(out,{recursive:true}); const R={chromium:null, builds:builds.map(B=>Object.assign({label:B.label},U.buildInfo(B.html))), rows:[]};
  const jobs=[]; builds.forEach(B=>SIZES.forEach(vp=>jobs.push([B,vp])));
  const one=async([B,vp])=>{ const b=await U.launch(); R.chromium=b.version(); const phone=vp[0]<720, p=await U.open(b,B.html,{vp,phone}); await U.closeCard(p); await U.settle(p,6);
    await X.enterPaper(p,phone);   /* the clock is moved on the paper map (a landscape frame takes seconds of software drawing), which is then left and entered again */
    for(const t of AT){
      const c=await F.railTo(p,t); if(c!==t) throw new Error(B.label+" "+vp+": the rail stands at "+c+", not "+t); await F.leavePaper(p,phone);
      await X.enterPaper(p,phone);
      const r=await p.evaluate(X.plateRead,X.TWELVE), q=Object.assign(await p.evaluate(F.frameRead),await p.evaluate(F.namesRead)), pic=NOPIC?null:await F.outsidePicture(p);
      const row={build:B.label, vp:vp.join("x"), at:hm(t), clock:c, pxPerKm:r.paperMap&&r.paperMap.pxPerKm.pratzeberg, wpp:q.wpp, times:q.times, north:r.paperMap&&r.paperMap.north, spread:r.paperMap&&r.paperMap.spread, neatline:r.neatline, cartouche:r.cartouche,
        twelve:r.twelveDrawn, named:r.twelve.filter(x=>x.drawn).map(x=>x.name), missing:r.twelve.filter(x=>!x.drawn).map(x=>x.name), heights:q.heights, goldbach:q.goldbach, twice:q.twice, counters:r.counters, countersOutside:r.countersOutside.length,
        itemsOutside:r.itemsOutside, placed:r.placed, dropped:r.dropped, out:q.out, outside:pic, errors:p.__errs.filter(e=>!/willReadFrequently/.test(e)).length};
      R.rows.push(row);
      if(!NOSHOT){ const f=path.join(out,B.label+"-"+vp.join("x")+"-"+hm(t).replace(":","")+".png"); fs.writeFileSync(f,await p.screenshot({timeout:120000})); try{ cp.execFileSync("ffmpeg",["-y","-loglevel","error","-i",f,"-q:v","3",f.replace(/png$/,"jpg")]); fs.unlinkSync(f); }catch(e){} }
      console.log([row.build.padEnd(6),row.vp.padEnd(9),row.at,"px/km",row.pxPerKm,"twelve",String(row.twelve).padStart(2),"heights",row.heights?"yes":"no ","goldbach",row.goldbach?"yes":"no ","twice",JSON.stringify(row.twice),"counters",row.counters+"/"+row.countersOutside,"cart",row.cartouche?"yes":"no","beyond",JSON.stringify(row.out),
        "drawn outside",pic?(100*pic.share).toFixed(2)+"% (max "+pic.max+")":"-","missing",row.missing.join(",")].join(" ")); }
    await b.close(); };   /* a browser a page: pages of one browser share one drawing process */
  const q=jobs.slice(); await Promise.all([0,1,2].map(async()=>{ while(q.length) await one(q.shift()); }));
  R.rows.sort((x,y)=>x.build.localeCompare(y.build)||x.vp.localeCompare(y.vp)||x.at.localeCompare(y.at)); fs.writeFileSync(path.join(out,"paper-frame.json"),JSON.stringify(R,null,1));
})().catch(e=>{ console.error(e); process.exit(1); });

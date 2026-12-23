#!/usr/bin/env node
/* The December 2026 roadmap's PR 3 (MA-05): whether every generated link opens, once, over the network. Not part of the suite: a site may be down for a
   day and nothing in the page depends on it. Each address of tools/reading_links.py's table is fetched whole by curl, four at a time, twice tried; it
   opens if the answer is 200 with an image (its first bytes a JPEG's or a PNG's) or, for a web page, HTML. A site the network refuses, or one that
   answers an automated request with a browser challenge, is listed so and not worked around.
   node tools/post-audit/links-open.js [--md out.md] [--json out.json] */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), {execFileSync,spawn}=require("child_process"), ROOT=path.resolve(__dirname,"..","..");
const argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; }, TMP=fs.mkdtempSync(path.join(os.tmpdir(),"links-"));
const T=JSON.parse(execFileSync("python3",["-B","tools/reading_links.py","--table"],{cwd:ROOT,maxBuffer:1<<26}).toString("utf8")), by=new Map();
Object.keys(T).forEach(r=>T[r].forEach(u=>{ if(!by.has(u)) by.set(u,[]); by.get(u).push(r); }));
const get=(u,f)=>new Promise(ok=>{ const c=spawn("curl",["-sS","-L","-m","60","-o",f,"-w","%{http_code} %{content_type}",u]); let o="", e=""; c.stdout.on("data",d=>o+=d); c.stderr.on("data",d=>e+=d); c.on("close",x=>ok({x,o:o.trim(),e:e.trim().slice(0,160)})); });
(async()=>{ const Q=[...by.keys()], R=[], n=Q.length; let i=0;
  await Promise.all([0,1,2,3].map(async w=>{ while(i<n){ const k=i++, u=Q[k], f=path.join(TMP,String(k)); let r, ok=false, size=0, wall=false;
    for(let t=0;t<2&&!ok;t++){ if(t) await new Promise(z=>setTimeout(z,3000)); r=await get(u,f); const b=fs.existsSync(f)?fs.readFileSync(f):Buffer.alloc(0); size=b.length; wall=/challenges\.cloudflare\.com|<title>Just a moment/.test(b.toString("latin1"));
      const img=b.length>5000&&(b[0]===0xFF&&b[1]===0xD8||b.slice(1,4).toString()==="PNG"); ok=/^200 /.test(r.o)&&(/image/.test(r.o)?img:/html/.test(r.o)&&!/\.jpg$/.test(u)); }
    R[k]={url:u,readings:by.get(u),opens:ok,challenge:wall||undefined,answer:r.o,bytes:size,error:r.e||undefined}; if(fs.existsSync(f)) fs.unlinkSync(f); } }));
  fs.rmSync(TMP,{recursive:true,force:true}); const bad=R.filter(r=>!r.opens), host=u=>new URL(u).host, H={}; R.forEach(r=>{ const h=H[host(r.url)]=H[host(r.url)]||[0,0]; h[0]++; if(r.opens) h[1]++; });
  console.log(R.length+" addresses of "+Object.keys(T).length+" readings: "+(R.length-bad.length)+" open"+(bad.length?", "+bad.length+" do not":"")); Object.keys(H).forEach(h=>console.log("  "+h+": "+H[h][1]+" of "+H[h][0])); bad.forEach(r=>console.log((r.challenge?"  NOT CHECKED (a browser challenge) ":"  NOT OPEN ")+r.url+"  "+r.answer+" "+(r.error||"")+"  ("+r.readings.join(", ")+")"));
  if(opt("--json")) fs.writeFileSync(opt("--json"),JSON.stringify(R,null,1)+"\n");
  if(opt("--md")) fs.writeFileSync(opt("--md"),"# Does every generated link open?\n\nChecked once, "+new Date().toISOString().slice(0,10)+", by `node tools/post-audit/links-open.js`; not part of the suite. **"+(R.length-bad.length)+" of "+R.length+" addresses open** ("+Object.keys(T).length+" readings).\n\n| Site | Addresses | Open |\n|---|---:|---:|\n"+Object.keys(H).map(h=>"| "+h+" | "+H[h][0]+" | "+H[h][1]+" |").join("\n")+
    "\n\n"+(bad.length?"Not opened here:\n\n"+bad.map(r=>"- "+r.url+": "+(r.challenge?"**could not be checked**. The site answers an automated request with a browser challenge (403); a person's browser is asked to pass it. Not worked around.":r.answer+" "+(r.error||""))).join("\n")+"\n\n":"")+"<details><summary>Every address</summary>\n\n| Address | Answer | Bytes | Readings |\n|---|---|---:|---|\n"+R.map(r=>"| "+r.url+" | "+(r.opens?"":r.challenge?"**not checked** ":"**not open** ")+r.answer+" | "+r.bytes.toLocaleString("en-GB")+" | "+r.readings.map(x=>"`"+x+"`").join(", ")+" |").join("\n")+"\n\n</details>\n");
  process.exit(bad.length?1:0); })();

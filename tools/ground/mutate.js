/* The real ground (January 2027): the negative controls. Each new rule broken alone on a copy of the sources, and the suite that holds it run there; a control passes when
   that suite fails with the rule's own message. The unbroken copy must pass. After tools/goldbach/mutate.js.
     node tools/ground/mutate.js [--out FILE.json]     nothing in the tree is written but FILE */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), cp=require("child_process"), ROOT=path.join(__dirname,"..","..");
const C=[
  {n:"N0a the tree as it is, the ground", t:"terrain-test.js", pass:true},
  {n:"N0b the tree as it is, the streams", t:"geo-test.js", pass:true},
  {n:"N1 one height in the grid wrong, and so every one after it", f:"ground.js", a:/ d:"(.{60000})./, b:' d:"$1~', keep:true, t:"terrain-test.js", want:/the real ground: .*WRONG/},
  {n:"N2 the Satschan mere's ice a metre too high", f:"ground.js", a:'n:"Satschan",level:188.5', b:'n:"Satschan",level:189.5', t:"terrain-test.js", want:/the Satschan mere's shore on its level's line: .*WRONG/},
  {n:"N3 the dead ground where the fitted hills had it", f:"world.js", a:"[[222.7,194.6],[220.6,196.5],", b:"[[214,367.8],[213.4,388.9],[222.7,194.6],[220.6,196.5],", t:"terrain-test.js", want:/dead-ground line .*DISAGREE/},
  {n:"N4 the Littawa on its old line", f:"world.js", a:/var LITAVA_M=\[[\s\S]*?\]\];/, b:"var LITAVA_M=[[552,128],[511,138],[351,313],[297,372],[262,444],[215,500],[209,508]];", t:"geo-test.js", want:/! the Litava on the course read/},
  {n:"N5 the Ricka 190 m off", f:"world.js", a:"[147.5,169.8],[153.6,170],", b:"[147.5,169.8],[153.6,176],", t:"geo-test.js", want:/! the five side brooks/},
  {n:"N6 the survey office not named", f:"data.js", a:"© Czech Office for Surveying, Mapping and Cadastre, CC BY 4.0; ", b:"", t:"css-test.js", want:/does not name the ground's source/},
  {n:"N7 the key's meres schematic again", f:"shell.html", a:"shores derived from today's ground, not recorded for 1805", b:"pond outlines schematic", t:"css-test.js", want:/the meres' legend row does not say/},
  {n:"N8 the key's streams as they were", f:"shell.html", a:/streams: from maps of 1825-26[^<]*/, b:"streams: the Goldbach from maps of 1825-26, its course in 1805 an inference; the others schematic", t:"css-test.js", want:/the streams' legend row does not say/}
];
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"ground-mutate-")), files=cp.execSync("git ls-files -c -o --exclude-standard",{cwd:ROOT,maxBuffer:1e8}).toString().trim().split("\n").filter(f=>!/^archive\/|^docs\//.test(f));
const run=c=>new Promise(res=>{ const d=path.join(dir,c.n.split(" ")[0]); files.forEach(f=>{ const o=path.join(d,f); fs.mkdirSync(path.dirname(o),{recursive:true}); fs.copyFileSync(path.join(ROOT,f),o); }); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(d,"node_modules")); fs.symlinkSync(path.join(ROOT,"docs"),path.join(d,"docs"));
  if(c.f){ const p=path.join(d,c.f), s=fs.readFileSync(p,"utf8"), q=c.keep?s.replace(c.a,c.b):s.replace(c.a,()=>c.b); if(q===s) throw new Error(c.n+": nothing to break"); fs.writeFileSync(p,q); }
  cp.execFile("node",[c.t],{cwd:d,maxBuffer:1e8},(e,out)=>{ const failed=!!e, hit=c.want?out.split("\n").find(l=>c.want.test(l)):null, ok=c.pass?!failed:failed&&!!hit; res({control:c.n,suite:c.t,ok,line:hit?hit.trim().slice(0,260):(failed?"failed":"passed")}); }); });
(async()=>{ const out=[]; for(let i=0;i<C.length;i+=3) out.push(...await Promise.all(C.slice(i,i+3).map(run))); fs.rmSync(dir,{recursive:true,force:true}); out.forEach(r=>console.log((r.ok?"ok   ":"BAD  ")+r.control+" ("+r.suite+"): "+r.line)); const i=process.argv.indexOf("--out"); if(i>0) fs.writeFileSync(process.argv[i+1],JSON.stringify(out,null,1)+"\n"); process.exitCode=out.every(r=>r.ok)?0:1; })();

/* "The streams' true courses", step one (January 2027): the negative controls. Each new rule broken alone on a copy of the sources, and the suite that holds it
   run there; a control passes when that suite fails with the rule's own message. The unbroken copy must pass.
     node tools/goldbach/mutate.js [--out FILE.json]     nothing in the tree is written but FILE */
"use strict";
const fs=require("fs"), os=require("os"), path=require("path"), cp=require("child_process"), ROOT=path.join(__dirname,"..","..");
const OLD="[[250,109],[240,160],[212,218],[208,256],[207,297],[211.8,309.8],[212.2,321.4],[213.4,321.9],[213.9,323.2],[213.6,325.4],[212.2,327.4],[212.5,337.7],[213.4,338.5],[217.4,338.9],[217,342.2],[218.2,342.5],[219.8,344.6],[221,349.4],[216.9,357.6],[214,367.8],[212.4,377.9],[214,410],[237,415],[276,415]]";
const C=[
  {n:"N0 the tree as it is", t:"terrain-test.js", pass:true},
  {n:"N1 the line drawn until January 2027", f:"world.js", a:/var GOLDBACH_M=\[[\s\S]*?\]\];/, b:"var GOLDBACH_M="+OLD+";", t:"terrain-test.js", want:/the banks of the Goldbach: WRONG for Girzikowitz, Kobelnitz, Telnitz.*BROKEN/},
  {n:"N2 the relief without its new fit", f:"world.js", a:"var F=GOLDBACH_FLOOR, s=0;", b:"return 0; var F=GOLDBACH_FLOOR, s=0;", t:"terrain-test.js", want:/the Goldbach's bed from the north edge.*BROKEN/},
  {n:"N3 the houses on any free ground", f:"world.js", a:/var BANK8G=\{[^}]*\};/, b:"var BANK8G={};", t:"terrain-test.js", want:/buildings and fences of the eastern villages, [1-9]\d* across it.*BROKEN/},
  {n:"N4 the Kobelnitz pond without its ice", f:"world.js", a:"var pw=polyWorld(POND).box; mere(POND_C,", b:"var pw=polyWorld(POND).box; if(0) mere(POND_C,", t:"terrain-test.js", want:/the meres drawn are not three/},
  {n:"N5 the pond's ice a tenth of a unit too high", f:"world.js", a:"return pond?lo-0.05:", b:"return pond?lo+0.05:", t:"terrain-test.js", want:/mere: Kobelnitz ice.*FLOATS/},
  {n:"N6 the key's streams as they were", f:"shell.html", a:/streams: the Goldbach from maps of 1825-26[^<]*/, b:"streams: traced from a period map at Sokolnitz only, elsewhere schematic; the brooks at Bosenitz and Schlapanitz not drawn", t:"css-test.js", want:/the streams' legend row does not say which stream is read/},
  {n:"N7 the key silent on the pond's size", f:"shell.html", a:"; the Kobelnitz pond as on a map of 1825, its size in 1805 not known", b:"", t:"css-test.js", want:/the meres' legend row does not say/}
];
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"goldbach-mutate-")), files=cp.execSync("git ls-files -c -o --exclude-standard",{cwd:ROOT,maxBuffer:1e8}).toString().trim().split("\n").filter(f=>!/^archive\/|^docs\//.test(f));
const run=c=>new Promise(res=>{ const d=path.join(dir,c.n.split(" ")[0]); files.forEach(f=>{ const o=path.join(d,f); fs.mkdirSync(path.dirname(o),{recursive:true}); fs.copyFileSync(path.join(ROOT,f),o); }); fs.symlinkSync(path.join(ROOT,"node_modules"),path.join(d,"node_modules")); fs.symlinkSync(path.join(ROOT,"docs"),path.join(d,"docs"));
  if(c.f){ const p=path.join(d,c.f), s=fs.readFileSync(p,"utf8"), q=s.replace(c.a,()=>c.b); if(q===s) throw new Error(c.n+": nothing to break"); fs.writeFileSync(p,q); }
  cp.execFile("node",[c.t],{cwd:d,maxBuffer:1e8},(e,out)=>{ const failed=!!e, hit=c.want?out.split("\n").find(l=>c.want.test(l)):null, ok=c.pass?!failed:failed&&!!hit; res({control:c.n,suite:c.t,ok,line:hit?hit.trim().slice(0,260):(failed?"failed":"passed")}); }); });
(async()=>{ const out=[]; for(let i=0;i<C.length;i+=3) out.push(...await Promise.all(C.slice(i,i+3).map(run))); fs.rmSync(dir,{recursive:true,force:true}); out.forEach(r=>console.log((r.ok?"ok   ":"BAD  ")+r.control+" ("+r.suite+"): "+r.line)); const i=process.argv.indexOf("--out"); if(i>0) fs.writeFileSync(process.argv[i+1],JSON.stringify(out,null,1)+"\n"); process.exitCode=out.every(r=>r.ok)?0:1; })();

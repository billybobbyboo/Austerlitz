#!/usr/bin/env node
/* The numbers README.md gives, read from the files that hold them (the December 2026 plan's PR 0, MA-30): the self-test's checks from its
   manifest, the fixed views from cases.js, check:data's reference build from package.json. In README.md each stands between two comments that
   GitHub does not show: <!--n:views-->43<!--/n-->.
   node tools/readme-numbers.js            writes them into README.md
   node tools/readme-numbers.js --check    writes nothing; exits 1 if README.md disagrees, or if CLAUDE.md is over 20,000 bytes (npm test) */
"use strict";
const fs=require("fs"), path=require("path"), ROOT=path.join(__dirname,".."), at=f=>path.join(ROOT,f), read=f=>fs.readFileSync(at(f),"utf8");
const CHECK=process.argv.includes("--check"), CLAUDE_MAX=20000, err=[];

const man=JSON.parse(read("tools/visual/selftest-manifest.json"));
if(man.count!==man.names.length) err.push("selftest-manifest.json: its count is "+man.count+" and it names "+man.names.length);
const ref=(JSON.parse(read("package.json")).scripts["check:data"].match(/archive\/[\w.-]+\.html/)||[])[0];
if(!ref||!fs.existsSync(at(ref))) err.push("package.json: check:data names no reference build in archive/ ("+ref+")");
const N={selftest:String(man.names.length), views:String(require(at("tools/visual/cases.js")).length), reference:"`"+ref+"`"};

const old=read("README.md"), seen=new Set();
const now=old.replace(/<!--n:(\w+)-->([\s\S]*?)<!--\/n-->/g,(all,k,v)=>{
  if(!(k in N)){ err.push("README.md: no number is called \""+k+"\""); return all; }
  seen.add(k);
  if(CHECK&&v!==N[k]) err.push("README.md says "+k+" "+v+", the file that holds it "+N[k]+" (node tools/readme-numbers.js writes it)");
  return "<!--n:"+k+"-->"+N[k]+"<!--/n-->"; });
for(const k in N) if(!seen.has(k)) err.push("README.md: the place for \""+k+"\" is gone");
const size=fs.statSync(at("CLAUDE.md")).size;
if(CHECK&&size>CLAUDE_MAX) err.push("CLAUDE.md is "+size+" bytes, over "+CLAUDE_MAX+": move what is history to CHANGELOG.md or docs/");

if(err.length){ console.log(err.map(e=>"FAIL "+e).join("\n")); process.exit(1); }
if(!CHECK&&now!==old) fs.writeFileSync(at("README.md"),now);
console.log("README.md: "+Object.keys(N).map(k=>k+" "+N[k]).join(", ")+(CHECK?"; CLAUDE.md "+size+" of "+CLAUDE_MAX+" bytes":now===old?" (nothing to write)":" (written)"));

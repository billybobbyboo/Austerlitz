/* The December 2026 roadmap's PR 6: runtime-test.js's prelude and PR 6's dry run alone (what a headquarters' reading hides), the rest of the suite skipped, for eyes-mutate.js's
   copies. Run from a repository root whose bundle.js is built. The suite itself (npm test) runs it in place */
require=require('module').createRequire(process.cwd()+'/runtime-test.js');
const fs=require('fs'), src=fs.readFileSync('runtime-test.js','utf8'), pre=src.split('/* ---- drive the whole application')[0];
const cut=(a,b)=>{ const i=src.indexOf(a), j=src.indexOf(b,i); if(i<0||j<0) throw new Error("runtime-test.js holds no part from "+a); return src.slice(i,j); };
eval(pre+'\ntry{\n'+cut("  /* the December 2026 roadmap's PR 6 (docs/audit-2026-12/AUDIT.md MA-13)","  /* Stage 8, implementation PR 8F (decisions 246 (a), 247 (a)")+'\n}catch(e){ errs.push("DRIVE: "+e.message+"\\n"+e.stack); }\nconsole.warn=origWarn; console.log("errors:",errs.length); errs.forEach(e=>console.log("  E "+e)); process.exitCode=errs.length?1:0;');

/* The December 2026 roadmap's PR 5: runtime-test.js's prelude and PR 5's dry runs alone (the small window; a phone's counters, events and the phone held sideways), the rest of the
   suite skipped, for small-mutate.js's copies. Run from a repository root whose bundle.js is built. The suite itself (npm test) runs them in place */
require=require('module').createRequire(process.cwd()+'/runtime-test.js');
const fs=require('fs'), src=fs.readFileSync('runtime-test.js','utf8'), pre=src.split('/* ---- drive the whole application')[0];
const cut=(a,b)=>{ const i=src.indexOf(a), j=src.indexOf(b,i); if(i<0||j<0) throw new Error("runtime-test.js holds no part from "+a); return src.slice(i,j); };
const Q=["  /* roadmap step 6 item 3 Part B (docs/STEP6_SPEC.md section 4.5): the phone layout's Menu","  /* the December 2026 roadmap's PR 5, part 2","  /* the December 2026 roadmap's PR 5, part 3","  /* the December 2026 roadmap's PR 5, part 4"],
  Z=["  /* the December 2026 roadmap's PR 4 (MA-16; decision D4)","  /* Stage 6B: the appearance table's resolution","  /* Stage 8, implementation PR 8F (decisions 246 (a), 247 (a)","  /* the final audits' Stage 3 (docs/ROADMAP_FINAL_AUDIT.md"];
eval(pre+'\ntry{\n'+Q.map((a,i)=>cut(a,Z[i])).join('')+'\n}catch(e){ errs.push("DRIVE: "+e.message+"\\n"+e.stack); }\nconsole.warn=origWarn; console.log("errors:",errs.length); errs.forEach(e=>console.log("  E "+e)); process.exitCode=errs.length?1:0;');

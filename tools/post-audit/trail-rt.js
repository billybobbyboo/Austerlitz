/* The December 2026 roadmap's PR 3: runtime-test.js's prelude and its two checks of the plotted positions alone (their basis; the dossiers under
   "Whose eyes?"), the rest of the suite skipped, for trail-mutate.js's copies. Run from a repository root whose bundle.js is built. The suite
   itself (npm test) runs them in place */
require=require('module').createRequire(process.cwd()+'/runtime-test.js');
const fs=require('fs'), src=fs.readFileSync('runtime-test.js','utf8'), pre=src.split('/* ---- drive the whole application')[0];
const part=(a,b)=>{ const i=src.indexOf(a), j=src.indexOf(b,i); if(i<0||j<0) throw new Error("runtime-test.js holds no part from "+a); return src.slice(i,j); };
const block=part("  /* the December 2026 roadmap's PR 3 (MA-05; the owner's decision D3)","  /* Stage 8, implementation PR 8A (decision 251): the sources sheet gives each claim as recorded");
const eyes=part("  { let nH=0, nK=0, nAgg=0","  /* the December 2026 roadmap's PR 3 (MA-05; the owner's decision D3)");
eval(pre+'\ntry{\n'+block+'\n'+eyes+'\n}catch(e){ errs.push("DRIVE: "+e.message+"\\n"+e.stack); }\nconsole.warn=origWarn; console.log("errors:",errs.length); errs.forEach(e=>console.log("  E "+e)); process.exitCode=errs.length?1:0;');

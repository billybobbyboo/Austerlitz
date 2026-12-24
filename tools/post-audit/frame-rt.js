/* The December 2026 roadmap's PR 4: runtime-test.js's prelude and its two dry runs of the paper map's frame alone (its ground; decision 238's panels), the rest of the suite skipped, for
   frame-mutate.js's copies. Run from a repository root whose bundle.js is built. The suite itself (npm test) runs them in place */
require=require('module').createRequire(process.cwd()+'/runtime-test.js');
const fs=require('fs'), src=fs.readFileSync('runtime-test.js','utf8'), pre=src.split('/* ---- drive the whole application')[0];
const a="  /* the December 2026 roadmap's PR 4 (MA-16; decision D4)", i=src.indexOf(a), j=src.indexOf("  /* Stage 6B: the appearance table's resolution",i); if(i<0||j<0) throw new Error("runtime-test.js holds no part from "+a);
eval(pre+'\ntry{\n'+src.slice(i,j)+'\n}catch(e){ errs.push("DRIVE: "+e.message+"\\n"+e.stack); }\nconsole.warn=origWarn; console.log("errors:",errs.length); errs.forEach(e=>console.log("  E "+e)); process.exitCode=errs.length?1:0;');

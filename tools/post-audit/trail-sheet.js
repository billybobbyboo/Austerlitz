/* The December 2026 roadmap's PR 3: the self-test's block on the sources sheet as a modal dialog (app.js, SW-4, SW-6), alone, twice on one page as it is and
   once on a fresh page for each rule broken. The sheet's text holds links since PR 3: each a stop, the round closed at both ends, the sheet opened at its
   head. Negative controls; not in the suite. Exits 1 unless the block passes as it is, both times, and fails each time it is broken.
   node tools/post-audit/trail-sheet.js [--only 0,3] */
const fs=require("fs"), path=require("path"), L=require("../ux-step3/lib.js"), R=path.resolve(__dirname,"../.."), at=process.argv.indexOf("--only"), only=at<0?null:process.argv[at+1].split(",").map(Number);
const CASES=[["as it is, twice",null],
  ["the links no stops","sheetTab",'querySelectorAll("a[href]")','querySelectorAll("a.none")'],
  ["the round open at its end","sheetTab",")%n]",")]||F[i]"],
  ["the last link lost","sheetTab","var i=F.indexOf","F.pop(); var i=F.indexOf"],
  ["Tab let through","sheetTab","{","{ return;"],
  ["the close left out of view","sheetTab","/-body$/.test(to.id)",'to.tagName!=="A"'],
  ["the sheet opened where it was left","openSources","sc.scrollTop=0; sheetOpened","sheetOpened"]];
(async()=>{ const src=fs.readFileSync(path.join(R,"app.js"),"utf8"), i=src.indexOf("/* roadmap step 3 (docs/FINAL_AUDIT.md SW-4, SW-6): the sources sheet"), k=src.indexOf("(function(){",i), e="    })();\n", j=src.indexOf(e,k)+e.length;
  if(i<0||k<0||j<e.length) throw new Error("the self-test's block on the sheets is not where it was"); const block=src.slice(k,j), b=await L.launch(); let wrong=0;
  const one=async(c,n)=>{ const p=await L.open(b,path.join(R,"austerlitz-command-map.html"),{vp:[1366,768]}); p.setDefaultTimeout(100000); await L.closeCard(p); await L.settle(p,4);
    const got=await p.evaluate(([block,c])=>{ window.finishTween=()=>{ let n=0; while(tween&&n<4){ tween(performance.now()+1e7); n++; } };
      if(c[1]){ const was=window[c[1]].toString(), now=was.replace(c[2],()=>c[3]); if(now===was) return ["NOT APPLIED"]; (0,eval)(c[1]+"="+now); }
      const out=[], ck=(name,ok,d)=>out.push((ok?"PASS ":"FAIL ")+d); for(let q=0;q<(c[1]?1:2);q++){ try{ eval(block); }catch(x){ out.push("FAIL threw "+x.message); } } return out; },[block,c]);
    const good=c[1]?got.length===1&&/^FAIL/.test(got[0]):got.length===2&&got.every(x=>/^PASS/.test(x)); if(!good) wrong++; console.log((good?"ok    ":"WRONG ")+c[0]+": "+got.map(x=>x.slice(0,210)).join(" | ")); await p.close(); };
  for(const [n,c] of CASES.entries()) if(!only||only.includes(n)) await one(c,n);
  await b.close(); process.exit(wrong?1:0); })().catch(e=>{ console.error(e); process.exit(1); });

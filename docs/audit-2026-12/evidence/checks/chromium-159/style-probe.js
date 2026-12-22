/* How this browser writes back style.background="transparent", on a blank page and on the map's own tier 3 labels. Read only. */
const {chromium}=require("playwright");
(async()=>{
  const page_url=process.argv[2];
  const b=await chromium.launch(process.env.AUSTERLITZ_CHROME?{executablePath:process.env.AUSTERLITZ_CHROME}:{});
  const out={browser:b.version()};
  const p=await b.newPage({viewport:{width:1366,height:768}});
  await p.goto("about:blank");
  out.blank=await p.evaluate(()=>{ const e=document.createElement("i"); e.textContent="x"; document.body.appendChild(e); e.style.background="transparent";
    return {shorthand:e.style.background,longhand:e.style.backgroundColor,cssText:e.style.cssText,computed:getComputedStyle(e).backgroundColor}; });
  if(page_url){
    const T=require(process.argv[3]); T.checkIntegrity(page_url); await T.routeThree(p);
    await p.goto("file://"+page_url,{timeout:240000}); await T.waitBoot(p);
    await p.waitForFunction(()=>document.querySelectorAll("#maplayer .ml-q").length>0,null,{timeout:240000});
    await p.waitForTimeout(4000);
    out.map=await p.evaluate(()=>{ const r={n:0,shorthand:{},longhand:{},computed:{},cased:0};
      document.querySelectorAll("#maplayer .ml-q").forEach(e=>{ if(e.style.visibility==="hidden"||getComputedStyle(e).visibility==="hidden") return; r.n++;
        const c=getComputedStyle(e), k=(o,v)=>{o[JSON.stringify(v)]=(o[JSON.stringify(v)]||0)+1;}; k(r.shorthand,e.style.background); k(r.longhand,e.style.backgroundColor); k(r.computed,c.backgroundColor); if(c.textShadow!=="none") r.cased++; }); return r; });
  }
  console.log(JSON.stringify(out,null,1)); await b.close();
})().catch(e=>{ console.error(e); process.exit(1); });

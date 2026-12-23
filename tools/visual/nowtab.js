/* The December 2026 audit's MA-23 (docs/audit-2026-12/ROADMAP.md, PR 2): the Now tab begins with the phase. The harness's live block "nowtab"
   (check:selftest and check:visual) and tools/post-audit/blocks.js (any build): a page of its own at 1280 x 720 in Study, the card closed, and at each
   phase's start, middle and last minute the distance from the tab bar's lower edge to the title's upper edge as laid out, and what stands where. */
"use strict";
const MAX=150, SIZE=[1280,720];
function read(){
  const tabs=document.querySelector(".tabs")||document.getElementById("tab-now").parentNode, base=tabs.getBoundingClientRect().bottom, out=[];
  const rs=document.querySelector(".railscroll"); if(rs) rs.scrollTop=0;
  PHASES.forEach(function(p,i){ const a=p.t0, b=i+1<PHASES.length?PHASES[i+1].t0:T_MAX;
    [a,Math.round((a+b)/2),b-1].forEach(function(t){ setClock(t,{instant:true,force:true,camera:false});
      const h=document.getElementById("d-title"), l=document.getElementById("d-lede"), s=document.getElementById("situation"), r=h.getBoundingClientRect(), q=s.getBoundingClientRect();
      out.push({p:i, at:fmtClock(t), title:h.textContent, want:p.title, px:Math.round((r.top-base)*10)/10, h:r.height,
        inside:!!s.closest(".dispatch"), after:!!(l.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING)&&(q.height===0||q.top>=l.getBoundingClientRect().bottom-0.5)}); }); });
  return {docked:document.body.classList.contains("docked"), rows:out};
}
async function runBlock(open,o){
  const p=await open(SIZE); try{
    await p.evaluate(()=>{ window.renderFrame=function(){}; }); await p.click("#fr-close"); await p.waitForTimeout(300);
    const r=await p.evaluate(read); o.log("the Now tab at 1280x720: the title "+Math.min(...r.rows.map(x=>x.px))+" to "+Math.max(...r.rows.map(x=>x.px))+" px below the tab bar over "+r.rows.length+" reads");
    return r;
  } finally { await p.close(); } }
function judge(R){
  const f=[], N=R&&R.rows||[]; if(!R||!R.docked) f.push("the Now tab (MA-23): not docked at 1280 x 720");
  if(new Set(N.map(x=>x.p)).size!==10||N.length!==30) f.push("the Now tab (MA-23): "+N.length+" reads over "+new Set(N.map(x=>x.p)).size+" phases, not 30 over 10");
  N.forEach(x=>{ const w="the Now tab at "+x.at+" (MA-23): ";
    if(!(x.h>0)||x.title!==x.want) f.push(w+"the title "+JSON.stringify(x.title)+", "+x.h+" px high, not "+JSON.stringify(x.want));
    if(!(x.px>=0&&x.px<=MAX)) f.push(w+"the title starts "+x.px+" px below the tab bar, over "+MAX);
    if(!x.inside) f.push(w+"#situation is not inside the dispatch"); if(!x.after) f.push(w+"the live readings do not follow the phase's text"); });
  return f; }
module.exports={runBlock,judge,MAX};

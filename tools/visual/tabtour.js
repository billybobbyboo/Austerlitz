/* The December 2026 audit's MA-23, its second half (docs/audit-2026-12/ROADMAP.md, PR 2): the stray Tab stop on the page's body. The harness's live
   block "tabtour" (check:selftest and check:visual) and tools/post-audit/blocks.js (any build): on a page of its own at 1280 x 720 the Tab key pressed,
   for real, from the page's start until it has gone round. What was found: after the last place name the focus leaves the document for the browser's own
   controls (window "blur", document.hasFocus() false), and only then is document.activeElement the body; a blank page does the same. Nothing in the page
   makes the body a stop. Held here: the body never has the focus while the document does; body and html carry no tabindex and are not editable or
   scrollable, the ways a page can make them one; every other stop is a shown control. The page's WebGL draw is skipped. */
"use strict";
const MAX=320;
async function runBlock(open,o){
  const p=await open([1280,720]); try{
    await p.evaluate(()=>{ window.renderFrame=function(){}; }); await p.click("#fr-close"); await p.waitForTimeout(300);
    const page=await p.evaluate(()=>{ document.activeElement.blur(); const q=e=>({tabindex:e.getAttribute("tabindex"), editable:e.isContentEditable, scroll:e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)});
      return {body:q(document.body), html:q(document.documentElement)}; });
    const S=[]; let left=0;
    for(let i=0;i<MAX&&left<2;i++){ await p.keyboard.press("Tab");
      const r=await p.evaluate(()=>{ const a=document.activeElement, b=a.getBoundingClientRect(); return {n:a===document.body?"BODY":a===document.documentElement?"HTML":a.id||a.getAttribute("aria-label")||a.textContent.trim().slice(0,30), page:a===document.body||a===document.documentElement, has:document.hasFocus(), shown:b.width>0&&b.height>0}; });
      if(!r.has) left++; S.push(r); }
    o.log("the Tab key at 1280x720: "+S.length+" presses, out of the document "+left+" times, on the page's body with the document focused "+S.filter(r=>r.page&&r.has).length);
    return {page,stops:S,left};
  } finally { await p.close(); } }
function judge(R){
  const f=[], S=R&&R.stops||[], w="the Tab key's round (MA-23): ";
  if(!R||R.left<2) f.push(w+"not twice round in "+S.length+" presses");
  if(S.filter(r=>!r.page).length<20) f.push(w+"only "+S.filter(r=>!r.page).length+" controls reached");
  S.forEach((r,i)=>{ if(r.page&&r.has) f.push(w+"press "+(i+1)+" stops on the page's "+r.n+(i?", after “"+S[i-1].n+"”":"")); else if(!r.page&&!r.shown) f.push(w+"press "+(i+1)+" stops on “"+r.n+"”, not shown"); });
  ["body","html"].forEach(k=>{ const e=R&&R.page&&R.page[k]; if(!e||e.tabindex!==null||e.editable||e.scroll) f.push(w+"the page's "+k+" can take the focus: "+JSON.stringify(e)); });
  return f; }
module.exports={runBlock,judge};

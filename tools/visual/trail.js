/* The December 2026 roadmap's PR 3, "The source trail" (docs/audit-2026-12/ROADMAP.md; findings MA-05, MA-17): its measures in the page. */
"use strict";
/* the open dossier: how long it is, where its day-track stands in it, and its narrowest column of text. A column is the content width of the block a
   run of text is laid in: every term, value, paragraph, list item and caption, and any other block whose text takes two lines or more; a button, a pill,
   a tag and what is not shown are none */
function dossierMeasure(){
  const body=document.getElementById("drawer-body"), top0=body.scrollTop; body.scrollTop=0;
  const B=body.getBoundingClientRect(), dt=body.querySelector(".daytrack"), map=body.querySelector(".dt-map"), r=dt?dt.getBoundingClientRect():null, m=map?map.getBoundingClientRect():null;
  const out={viewport:[innerWidth,innerHeight],panel:Math.round(document.getElementById("drawer").getBoundingClientRect().width),screen:Math.round(body.clientHeight),length:Math.round(body.scrollHeight),
    screens:+(body.scrollHeight/body.clientHeight).toFixed(1),dayTrackTop:r?Math.round(r.top-B.top):null,dayTrackBottom:r?Math.round(r.bottom-B.top):null,mapBottom:m?Math.round(m.bottom-B.top):null,dayTracks:body.querySelectorAll(".daytrack").length};
  const cols=[], seen=new Set(), W=document.createTreeWalker(body,NodeFilter.SHOW_TEXT); let t;
  while((t=W.nextNode())){ if(!t.nodeValue.trim()) continue; let e=t.parentElement; if(e.closest("svg,button,.pill,.ltag,.sr-only")) continue;
    while(e&&/^inline/.test(getComputedStyle(e).display)) e=e.parentElement; if(!e||seen.has(e)) continue; seen.add(e);
    const s=getComputedStyle(e), b=e.getBoundingClientRect(); if(!(b.width>0&&b.height>0)) continue;
    const w=b.width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth);
    const g=document.createRange(); g.selectNodeContents(e); const lines=new Set([...g.getClientRects()].map(q=>Math.round(q.bottom/4))).size;
    if(/^(DT|DD|P|LI|FIGCAPTION)$/.test(e.tagName)||lines>1) cols.push([Math.round(w),e.tagName.toLowerCase()+(e.className?"."+String(e.className).split(" ")[0]:""),e.textContent.trim().slice(0,40)]); }
  cols.sort((a,b)=>a[0]-b[0]); out.columns=cols.length; out.narrowest=cols[0]||null; out.under200=cols.filter(c=>c[0]<200).length;
  body.scrollTop=top0; return out; }
/* the day-track's anchors: each one's box to press, in CSS px, and how many boxes cross another's */
function anchorMeasure(){
  const A=[...document.querySelectorAll("#drawer-body .dt-a")], q=A.map(a=>{ const h=a.querySelector(".dt-hit")||a.querySelector("circle"), r=h.getBoundingClientRect(); return [r.left,r.top,r.width,r.height]; });
  let cross=0; for(let i=0;i<q.length;i++) for(let j=i+1;j<q.length;j++){ const a=q[i], b=q[j]; if(a[0]<b[0]+b[2]-0.5&&b[0]<a[0]+a[2]-0.5&&a[1]<b[1]+b[3]-0.5&&b[1]<a[1]+a[3]-0.5) cross++; }
  return {anchors:A.length,smallest:q.length?+Math.min(...q.map(r=>Math.min(r[2],r[3]))).toFixed(1):null,crossing:cross}; }
/* the sources sheet: its length, its links and those of the dossier's own statements at its head */
function sheetMeasure(){
  const m=document.getElementById("modal"), s=m.querySelector(".sheet")||m, h=document.getElementById("claims-here"), ul=h?h.parentNode.querySelector("#claims-here ~ ul"):null, a=ul?[...ul.querySelectorAll("a[href]")]:[];
  return {open:m.classList.contains("on"),length:s.scrollHeight,links:m.querySelectorAll("a[href]").length,here:ul?ul.children.length:0,hereLinks:a.length,first:a[0]?{name:a[0].getAttribute("aria-label")||a[0].textContent.trim(),href:a[0].href,top:Math.round(a[0].getBoundingClientRect().top)}:null}; }
module.exports={dossierMeasure,anchorMeasure,sheetMeasure};

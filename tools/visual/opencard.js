/* The December 2026 audit's MA-18 (docs/audit-2026-12/ROADMAP.md, PR 2): the opening's words never stand over what they describe. The harness's live block
   "opencard" (check:selftest and check:visual) and tools/post-audit/blocks.js (any build): on a page of its own the opening begun by its tools' button
   and stepped by its Next at 1600 x 900, 1366 x 768 and 1280 x 720 (docked), each step at its stop's own frame, then at 1024 x 768 (below 1080 px, where
   the card stays where it was). At each step: every drawn figure of the formations the step names, placed on the screen from its own instance, against
   the card's box; the card against the rail's; its words and buttons. The page's WebGL draw is skipped (nothing read here is drawn by it).
   NAMED is read off the stops' words: 2 "Saint-Hilaire and Vandamme" and "a column still filing off the heights" (the 4th Column); 3 "Buxhowden's
   columns" (out of the stop's own frame on every build) and, of the event it stops at, Saint-Hilaire's division; 4 "the French centre" and "the Allied left", with the guns "on ground the Allies held at dawn". Step 1 names no formation. */
"use strict";
const SIZES=[[1600,900],[1366,768],[1280,720],[1024,768]];
const NAMED=[[],["sthilaire","vandamme","milo","kollo"],["buxhowden","dok","lang","prz","sthilaire"],["sthilaire","vandamme","heightguns","dok","lang"]];
function read(ids){
  const box=e=>{ const r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom].map(v=>Math.round(v*10)/10); };
  const B=document.getElementById("tourbar"), R=document.querySelector(".rail"), b=box(B), W=innerWidth, H=innerHeight, v=new THREE.Vector3(), m=new THREE.Matrix4(), S=TOUR[OPENING.stops[OPENING.k]];
  const shown=id=>{ const e=document.getElementById(id), r=e.getBoundingClientRect(); return r.height>0&&r.top>=b[1]-0.5&&r.bottom<=b[3]+0.5&&r.left>=b[0]-0.5&&r.right<=b[2]+0.5; };
  camera.updateMatrixWorld(); const F={};
  ids.forEach(id=>{ const u=units[id]; let n=0, under=0; if(!u||!u.block||!u.block.visible){ F[id]=null; return; } u.block.updateMatrixWorld(true);
    u.block.traverseVisible(o=>{ if(!o.isInstancedMesh||!o.instanceMatrix) return; for(let i=0;i<o.count;i++){ o.getMatrixAt(i,m); v.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld).project(camera); if(v.z>1||v.z<-1) continue;
      const x=(v.x+1)/2*W, y=(1-v.y)/2*H; if(x<0||y<0||x>W||y>H) continue; n++; if(x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]) under++; } });
    F[id]={n,under}; });
  return {k:OPENING.k, vp:W+"x"+H, docked:document.body.classList.contains("docked"), bar:b, rail:document.body.classList.contains("rail-hidden")?null:box(R), overflow:B.scrollHeight-B.clientHeight,
    words:document.getElementById("tour-t").textContent===S.n&&document.getElementById("tour-x").textContent===S.x, wordsIn:shown("tour-t")&&shown("tour-x"),
    buttons:["tour-prev","tour-next","tour-exit"].filter(shown).length, focus:document.activeElement&&document.activeElement.id, F};
}
async function runBlock(open,o){
  const p=await open(SIZES[0]), out=[]; try{
    await p.evaluate(()=>{ window.renderFrame=function(){}; }); await p.click("#fr-close"); await p.waitForTimeout(300);
    for(const s of SIZES){ await p.setViewportSize({width:s[0],height:s[1]});
      /* the app's own resize handler run here, as the harness's narrow block runs it, and its layout waited for: the browser sends the event at a rendering
         step, and two of GitHub's three runs on 4a3c0b7 had sent none by the end of 1024 x 768's four steps (read in the 1280 px layout, "not reached") */
      await p.waitForFunction(([w,h])=>window.innerWidth===w&&window.innerHeight===h,s,{timeout:120000,polling:50}); await p.evaluate(()=>window.dispatchEvent(new Event("resize")));
      await p.waitForFunction(([w,h])=>Math.abs(landCam.aspect-w/h)<1e-9&&document.body.classList.contains("docked")===(w>=1080),s,{timeout:120000,polling:50}); await p.waitForTimeout(300);
      await p.evaluate(()=>{ document.getElementById("openingbtn").click(); endTweens(); });
      for(let k=0;k<4;k++){ if(k) await p.evaluate(()=>{ const n=document.getElementById("tour-next"); n.click(); if(OPENING.play) n.click(); endTweens(); });
        await p.waitForTimeout(120); await p.evaluate(()=>{ syncViewOffset(true); AUSTERLITZ_DEBUG.settle(6); }); out.push(await p.evaluate(read,NAMED[k])); }
      await p.evaluate(()=>{ openingEnd("skip"); endTweens(); }); }
    o.log("the opening's card: "+SIZES.map(s=>{ const L=out.filter(r=>r.vp===s.join("x")); return s.join("x")+" "+L.map(r=>Object.keys(r.F).reduce((a,i)=>a+(r.F[i]?r.F[i].under:0),0)).join("/"); }).join("; ")+" figures of the named formations under it, by step");
    return out;
  } finally { await p.close(); } }
function judge(R){
  const f=[]; if(!Array.isArray(R)||R.length!==SIZES.length*4) return ["the opening's card (MA-18): "+(R&&R.length)+" reads, not "+SIZES.length*4];
  R.forEach((r,i)=>{ const w="the opening's step "+(i%4+1)+" at "+r.vp+" (MA-18): ", want=SIZES[Math.floor(i/4)], ids=NAMED[i%4];
    if(r.k!==i%4||r.vp!==want.join("x")||r.docked!==(want[0]>=1080)){ f.push(w+"not reached ("+r.k+", "+r.docked+")"); return; }
    if(!r.words||!r.wordsIn||r.buttons!==3) f.push(w+"its words "+(r.words?"its stop's":"not its stop's")+(r.wordsIn?"":", outside its box")+", "+r.buttons+" of its three buttons in its box");
    if(r.focus!=="tour-next") f.push(w+"focus on "+r.focus+", not Next");
    if(want[0]<1080){ if(r.rail) f.push(w+"the rail shown"); else if(!(Math.abs((r.bar[0]+r.bar[2])/2-want[0]/2)<=1)) f.push(w+"below 1080 px the card moved: "+r.bar); return; }
    let seen=0; ids.forEach(id=>{ const q=r.F[id]; if(!q||!q.n) return; seen++; if(q.under) f.push(w+"the card stands over "+q.under+" of "+q.n+" figures of "+id); });
    if(ids.length&&!seen) f.push(w+"none of the formations it names in view: nothing judged");
    if(!r.rail||r.bar[0]<r.rail[0]-0.5||r.bar[2]>r.rail[2]+0.5||r.bar[1]<r.rail[1]||r.bar[3]>r.rail[3]+0.5) f.push(w+"the card "+r.bar+" is not inside the rail "+r.rail);
    if(r.overflow>1) f.push(w+"its words and buttons do not fit: "+r.overflow+" px to scroll"); });
  return f; }
module.exports={runBlock,judge,NAMED,SIZES};

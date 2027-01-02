/* The roadmap of 1 January 2027's PR 5a (docs/ui-ux-audit-2026-12-31-dcf01b4/ROADMAP.md; F-13): the live block "tabfold" (check:selftest and check:visual; alone on any build by
   tools/post-audit/blocks.js --only tabfold). A tablet held upright or a half-width window, 721 to 1079 px wide and over 600 px tall (app.js TAB_Q), by real clicks, keys and taps:
     sizes   five windows at the first minute of the eight phases from 07:00: the phase text folded to one row, its hour and title whole; the map's share of the window; how many of the
             formations in each phase's fight stand on the map, clear of every panel
     slide   three widths, three phases, the clock standing: the text opened and folded by the keys and by the pointer: the eye, its target and the clock as they were, every formation
             back where it stood, the reader's place in the text kept; a new phase read from its top; the choice kept through a small and a docked window; the docked window's eye the same
     states  two windows: every panel's state, the panels that overlap, the presses covered, the text cut off or too small
     touch   a finger on the folded row and on the bar
   judge() below holds them. Nothing here is a time. */
"use strict";
const fs=require("fs"), path=require("path"), PH=fs.readFileSync(path.join(__dirname,"phone-measure.js"),"utf8");
/* [width, height, the map's least share of the window (the plan's line), the formations of the fights on the clear map before PR 5a (main at 813e94a, 69bbe604..., the text open)] */
const SIZES=[[768,1024,0.65,16],[820,1180,0.65,16],[721,900,0.60,15],[1024,768,0.55,28],[1079,768,0.55,29]];
const ROW=78, BACK=2, MIN=24;
/* who is fighting in each phase's lead action from 07:00 (the audit's list, docs/ui-ux-audit-2026-12-31-dcf01b4/evidence/prototypes/common.js; a design choice, no claim about history) */
const CAST=[null,["kienmayer","legrand","dok"],["lang","prz","legrand","kienmayer"],["sthilaire","vandamme","milo","kollo","kamensky"],["sthilaire","vandamme","kamensky","milo","kollo"],["caffarelli","rivaud","suchet","kellermann","nansouty","bag","lich","rg_inf"],
  ["vandamme","drouet","guard_cav","rg_inf","rg_cav"],["sthilaire","vandamme","friant","legrand","dok","lang","prz"],["vandamme","heightguns","sthilaire","friant","legrand","dok","lang","prz","kienmayer"]];
/* what these windows had before PR 5a and still have (read on main at 813e94a), none of it the phase text's: [window or *, state or *, what]. Anything else fails */
const KNOWN=[["*","*",/^cut (button\.act-btn|span\.step-l)/],   /* the timeline's act names and phase labels, whole in the tip and the accessible name (decision 166, UA-13) */
  ["*","*",/^cut span\.(evt|cap-ph) .*\(ellipsis\)$/],   /* the caption's parts give way (decision 159) */
  ["*","layers",/^over tools\/layers$/],["1024x768","layers",/^covered button\.t\.van-btn '\w+' under div\.lp-head$/],   /* the Layers panel stands over the vantages while it is open */
  ["*","panels",/^covered button\.oob-row .* under (aside#rail\.rail|div\.railfoot)$/],   /* a row half past the lower edge of the rail's own scrolling list (a scroll away; which row depends on the browser's line heights); under anything else it fails */
  ["768x1024","dossier",/^over viewmode\/drawer$/],["768x1024","paper",/^cut span#sb-label /],
  ["768x1024","watch",/^(covered|outside) button\.t\.spd-btn /],["768x1024","watch",/^cut (button\.t\.spd-btn|span\.der|small) /]];   /* Watch's row is wider than the window: the speeds run off its edge */
const still=p=>p.evaluate(()=>{ if(window.__swr) return; window.__swr=renderer.render; renderer.render=function(s,c){ s.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; });
const size=async(p,w,h)=>{ await p.setViewportSize({width:w,height:h}); await p.waitForFunction(v=>innerWidth===v[0]&&innerHeight===v[1]&&Math.abs(landCam.aspect-v[0]/v[1])<1e-9,[w,h],{timeout:120000,polling:50}); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(30,true)); };
const phase=(p,i)=>p.evaluate(i=>{ document.querySelectorAll("button.step")[i].click(); document.activeElement.blur(); AUSTERLITZ_DEBUG.settle(90,true); },i);
/* in the page: every formation's place on the screen, the eye, the card */
const LIB=`window.__tf={
  at(ids){ camera.updateMatrixWorld(); const o={}; (ids||Object.keys(FORMATIONS)).forEach(id=>{ if(!FORMATIONS[id].track||!posNow(id)||notYetAt(id,clock)||goneAt(id,clock)) return; const q=posNow(id), g=W(q[0],q[1]), v=new THREE.Vector3(g[0],groundY(g[0],g[1]),g[1]).project(camera); o[id]=[(v.x+1)/2*innerWidth,(1-v.y)/2*viewH(),v.z<1]; }); return o; },
  card(){ const d=document.getElementById("dispatch"), g=document.getElementById("dgrip"), h=document.getElementById("d-title"), k=document.getElementById("d-clock"), b=e=>{ const r=e.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom].map(x=>+x.toFixed(1)); }, on=e=>!!e&&shown(e)&&e.getBoundingClientRect().height>0;
    if(!on(d)) return null; const D=b(d), inD=r=>r[0]>=D[0]-1&&r[1]>=D[1]-1&&r[2]<=D[2]+1&&r[3]<=D[3]+1, G=on(g)?b(g):null;
    return {box:D, open:document.body.classList.contains("dsheet-open"), grip:G&&[G[2]-G[0],G[3]-G[1]], named:g&&g.getAttribute("aria-label"), expanded:g&&g.getAttribute("aria-expanded"), title:on(h)&&h.scrollWidth<=h.clientWidth+1&&inD(b(h)), hour:on(k)&&inD(b(k)), text:h.textContent,
      others:[].filter.call(d.children,e=>e!==g&&e!==h&&e!==k&&on(e)).map(e=>e.id||e.className), top:d.scrollTop, scroll:[d.scrollHeight,d.clientHeight]}; },
  state(){ AUSTERLITZ_DEBUG.settle(90,true); const a=document.activeElement; return {at:this.at(), eye:landCam.position.toArray().concat(orbitTarget.toArray()).map(x=>+x.toFixed(4)).join(), clock:clock, card:this.card(), focus:a&&a!==document.body?a.id:null}; },
  share(){ const f=mode==="staff"?MAPCAM.freeRect():landFreeRect(); return +((f[2]-f[0])*(f[3]-f[1])/(innerWidth*innerHeight)).toFixed(4); },
  clear(ids){ const P=mlPanels(), o=this.at(ids); return Object.keys(o).filter(id=>{ const q=o[id]; return q[2]&&q[0]>=0&&q[0]<=innerWidth&&q[1]>=0&&q[1]<=viewH()&&!P.some(a=>q[0]>a[0]&&q[0]<a[2]&&q[1]>a[1]&&q[1]<a[3]); }); }
};`;
const gap=(a,b)=>Math.max(0,...Object.keys(a.at).map(k=>b.at[k]?Math.hypot(a.at[k][0]-b.at[k][0],a.at[k][1]-b.at[k][1]):1e9));
async function start(open,vp,dev){ const p=await open(vp,dev); await p.evaluate(LIB); await p.evaluate(PH); await still(p); if(dev) await p.tap("#fr-close",{timeout:120000}); else { await p.click("#fr-close",{timeout:120000}); await p.mouse.move(2,2); } await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(30,true)); return p; }
async function shut(p){ const cx=p.context(); await p.close(); await cx.close().catch(()=>{}); }
async function sizes(open,log){ const p=await start(open,[768,1024],null), R=[]; try{
    for(const [w,h] of SIZES){ await size(p,w,h); const r={size:w+"x"+h, phases:[]};
      for(let i=0;i<10;i++){ await phase(p,i); r.phases.push(await p.evaluate(ids=>({tab:typeof TAB!=="undefined"&&TAB, card:__tf.card(), share:__tf.share(), clear:ids?__tf.clear(ids).length:0, of:ids?Object.keys(__tf.at(ids)).length:0}),CAST[i]||null)); }
      R.push(r); log("  tabfold "+r.size+": the map "+(100*Math.min(...r.phases.slice(1,9).map(x=>x.share))).toFixed(1)+"% of the window at least, "+r.phases.reduce((a,x)=>a+x.clear,0)+" of "+r.phases.reduce((a,x)=>a+x.of,0)+" formations of the fights clear; the row "+JSON.stringify(r.phases[3].card&&r.phases[3].card.box)); }
  } finally { await shut(p); } return R; }
async function slide(open,log){ const p=await start(open,[768,1024],null), R={at:[]}, st=()=>p.evaluate(()=>__tf.state()), key=async k=>{ await p.focus("#dgrip"); await p.keyboard.press(k); return st(); }, press=async()=>{ await p.click("#dgrip",{timeout:120000}); await p.mouse.move(2,2); return st(); };
  try{ for(const [w,h] of [[768,1024],[1024,768],[1079,768]]){ await size(p,w,h);
      for(const i of [3,4,7]){ await phase(p,i); const a=await st(), o=await key("Enter"); await p.evaluate(()=>{ document.getElementById("dispatch").scrollTop=60; }); const o2=await st(), c=await key("Space"), d=await press(), e=await press(), eyes=new Set([a,o,c,d,e].map(x=>x.eye+"|"+x.clock));
        R.at.push({size:w+"x"+h, phase:i, moved:+gap(a,o).toFixed(1), back:[+gap(a,c).toFixed(2),+gap(a,e).toFixed(2)], eyes:eyes.size, open:[a,o,c,d,e].map(x=>!!(x.card&&x.card.open)), said:[a,o,c,d,e].map(x=>x.card&&x.card.expanded), grips:[a,o].map(x=>x.card&&x.card.grip), place:[o2.card&&o2.card.top,d.card&&d.card.top], focus:[o.focus,c.focus], others:o.card&&o.card.others.length}); } }
    /* a new phase from its top; the choice kept; the docked window's eye */
    await size(p,768,1024); await phase(p,3); await press(); await p.evaluate(()=>{ document.getElementById("dispatch").scrollTop=60; }); await phase(p,4); const n=await st(); R.fresh={open:n.card&&n.card.open, top:n.card&&n.card.top}; R.kept=[];
    for(const [w,h] of [[800,500],[768,1024],[1200,800],[768,1024],[600,900],[768,1024]]){ await size(p,w,h); const q=await st(); R.kept.push([w+"x"+h,!!(q.card&&q.card.open)]); } await press();
    await size(p,1079,768); await phase(p,3); const a=await st(); await size(p,1080,768); const b=await st(); R.docked={same:a.eye===b.eye&&a.clock===b.clock, docked:await p.evaluate(()=>docked)};
    log("  tabfold opened and folded in "+R.at.length+" places: the map slides "+Math.max(...R.at.map(x=>x.moved))+" px and comes back within "+Math.max(...R.at.map(x=>Math.max(...x.back)))+"; the choice "+JSON.stringify(R.kept));
  } finally { await shut(p); } return R; }
async function states(open,vp,log){ const p=await start(open,vp,null), R={vp:vp.join("x"),st:{}}, rec=async n=>{ await p.mouse.move(2,2); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(30,true)); R.st[n]=await p.evaluate(()=>{ const s=window.__ph.summary(); return {tab:typeof TAB!=="undefined"&&TAB, card:__tf.card(), overlaps:s.overlaps.map(o=>o.a+"/"+o.b), covered:s.covered.filter(t=>!/timerail|act-btn|button\.step|lp-row/.test(t)), small:s.small, under24:s.fail2_5_8, outside:s.outside, cut:s.cut.map(c=>({el:c.el,text:c.text,why:c.why}))}; }); }, press=async q=>{ await p.click(q,{timeout:120000}); await p.evaluate(()=>AUSTERLITZ_DEBUG.settle(10,true)); };
  try{ await phase(p,3); await rec("folded"); await press("#dgrip"); await rec("open"); await press("#dgrip"); await press("#layersbtn"); await rec("layers"); await press('.mode-btn[data-m="staff"]'); await press("#layerclose"); await rec("paper"); R.paper=await p.evaluate(()=>__tf.share()); await press("#layersbtn"); await press('.mode-btn[data-m="terrain"]'); await press("#layerclose");
    await press("#panelsbtn"); await rec("panels"); await press("#panelsbtn"); await p.evaluate(()=>select("f","sthilaire")); await p.waitForTimeout(700); await rec("dossier"); await press("#drawer-close"); await press("#tourbtn"); await p.waitForTimeout(300); await rec("tour"); await press("#tour-exit"); await press('.vm-btn[data-vm="watch"]'); await rec("watch"); await press('.vm-btn[data-vm="study"]');
    await p.evaluate(()=>{ vsOrigin=FEATURES.filter(f=>f.id==="vinohrady"||/Vinohrady/.test(f.name))[0].p; syncViewBadge(); }); await rec("sightline"); R.badge=await p.evaluate(()=>{ const a=document.getElementById("vsbadge").getBoundingClientRect(), c=document.getElementById("dispatch").getBoundingClientRect(); return {shown:a.height>0, clear:a.bottom<=c.top||a.left>=c.right}; }); await p.evaluate(()=>{ vsOrigin=null; syncViewBadge(); });
    await p.evaluate(()=>setCommandView("al")); await rec("reading"); await p.evaluate(()=>setCommandView("none")); await rec("back");
    log("  tabfold states at "+R.vp+": "+Object.keys(R.st).length+", "+Object.values(R.st).reduce((a,s)=>a+s.overlaps.length+s.covered.length+s.outside.length,0)+" panels or presses over one another");
  } finally { await shut(p); } return R; }
async function touch(open,log){ const p=await start(open,[820,1180],"touch"), R={}, st=()=>p.evaluate(()=>{ const c=__tf.card(); return c&&[c.open,c.expanded,Math.min(...c.grip)]; });
  try{ R.first=await st(); await p.tap("#dgrip"); R.open=await st(); await p.tap("#dgrip"); R.folded=await st(); log("  tabfold by a finger: "+JSON.stringify(R)); } finally { await shut(p); } return R; }
async function runBlock(open,o){ o=o||{}; const log=o.log||(()=>{}), want=k=>!o.only||o.only.indexOf(k)>=0;
  const T=await Promise.all([want("sizes")?sizes(open,log):null, want("slide")?slide(open,log):null, want("states")?states(open,[768,1024],log):null, want("states")?states(open,[1024,768],log):null, want("touch")?touch(open,log):null]);   /* pages at once: none draws a picture, none reads a time */
  return {sizes:T[0], slide:T[1], states:[T[2],T[3]].filter(Boolean), touch:T[4]}; }
function judge(R){ const f=[], w0="the tablet's text (PR 5a) ", S=R&&R.sizes||[], L=R&&R.slide, folded=c=>c&&!c.open&&c.expanded==="false"&&c.title&&c.hour&&!c.others.length&&c.top===0&&c.box[3]-c.box[1]<=ROW+1;
  if(S.length!==SIZES.length) f.push(w0+S.length+" windows measured, not "+SIZES.length);
  S.forEach((r,k)=>{ const [,,share,was]=SIZES[k], w=w0+"at "+r.size+": ", P=r.phases;
    P.forEach((x,i)=>{ if(!x.tab) f.push(w+"phase "+i+": not the tablet's layout"); if(!folded(x.card)) f.push(w+"phase "+i+": not folded to one row, its hour and its title whole: "+JSON.stringify(x.card)); });
    const least=Math.min(...P.slice(1,9).map(x=>x.share)), n=P.reduce((a,x)=>a+x.clear,0), of=P.reduce((a,x)=>a+x.of,0);
    if(!(least>=share)) f.push(w+"the map has "+(100*least).toFixed(1)+"% of the window, under "+100*share+"%"); if(of!==46||n<was) f.push(w+n+" of "+of+" formations of the fights clear of the panels, "+was+" of 46 before the fold"); });
  if(!L||L.at.length!==9) f.push(w0+"opened and folded in "+(L?L.at.length:0)+" places, not 9"); else { L.at.forEach(x=>{ const w=w0+"at "+x.size+", phase "+x.phase+": ";
      if(x.open.join()!=="false,true,false,true,false"||x.said.join()!==x.open.join()) f.push(w+"Enter, Space and two presses left it "+x.open.join()+", and its grip said "+x.said.join()); if(x.eyes!==1) f.push(w+"the eye or the clock moved"); if(!(x.moved>50)) f.push(w+"opened, the map slid "+x.moved+" px: nothing was tested");
      if(x.back.some(q=>!(q<=BACK))) f.push(w+"folded again, a formation stands "+Math.max(...x.back)+" px from its place"); if(x.place[0]!==60||Math.abs(x.place[1]-x.place[0])>BACK) f.push(w+"the reader's place not kept: "+JSON.stringify(x.place)); if(x.focus.join()!=="dgrip,dgrip") f.push(w+"the focus left the grip: "+x.focus.join());
      if(x.grips.some(g=>!g||Math.min(...g)<MIN)) f.push(w+"the grip under "+MIN+" px: "+JSON.stringify(x.grips)); if(!(x.others>=3)) f.push(w+"opened, its text not shown"); });
    if(!L.fresh.open||L.fresh.top!==0) f.push(w0+"a new phase not read from its top: "+JSON.stringify(L.fresh));
    L.kept.forEach((k,i)=>{ const want=k[0]==="768x1024"||k[0]==="1200x800"&&k[1]; if(k[0]==="768x1024"&&!k[1]) f.push(w0+"the visitor's choice forgotten after "+(i?L.kept[i-1][0]:"")); if(!want&&k[1]&&k[0]!=="1200x800") f.push(w0+"at "+k[0]+" the sheet stands open"); });
    if(!L.docked.same||!L.docked.docked) f.push(w0+"from 1079 to 1080 px the eye moved: "+JSON.stringify(L.docked)); }
  const Z=R&&R.states||[]; if(Z.length!==2) f.push(w0+Z.length+" windows' states read, not 2");
  Z.forEach(r=>{ ["folded","open","layers","paper","panels","dossier","tour","watch","sightline","reading","back"].forEach(k=>{ const s=r.st[k], w=w0+"at "+r.vp+", "+k+": "; if(!s){ f.push(w+"not read"); return; } if(!s.tab) f.push(w+"not the tablet's layout");
      const all=[].concat(s.overlaps.map(x=>"over "+x),s.covered.map(x=>"covered "+x),s.outside.map(x=>"outside "+x),s.under24.map(x=>"under 24 px "+x),s.small.map(x=>"small "+x),s.cut.map(q=>"cut "+q.el+" \""+q.text+"\" ("+q.why+")"));
      const bad=all.filter(x=>!KNOWN.some(q=>(q[0]==="*"||q[0]===r.vp)&&(q[1]==="*"||q[1]===k)&&q[2].test(x))); if(bad.length) f.push(w+bad.length+" faults these windows did not have: "+bad.slice(0,4).join("; "));
      const c=s.card, want={folded:1,layers:1,paper:1,panels:1,sightline:1,reading:1,back:1}[k]; if(want&&!folded(c)) f.push(w+"not folded to one row: "+JSON.stringify(c)); if(k==="open"&&!(c&&c.open&&c.others.length>=3)) f.push(w+"not open"); if((k==="dossier"||k==="watch"||k==="tour")&&c) f.push(w+"the phase text shown"); });
    if(!r.badge||!r.badge.shown||!r.badge.clear) f.push(w0+"at "+r.vp+": the sightline's badge over the folded row: "+JSON.stringify(r.badge)); });
  const T=R&&R.touch; if(!T||!T.first||T.first[0]||!T.open||!T.open[0]||T.open[1]!=="true"||!T.folded||T.folded[0]||[T.first,T.open,T.folded].some(x=>!(x[2]>=MIN))) f.push(w0+"by a finger: "+JSON.stringify(T));
  return f; }
module.exports={runBlock, judge, SIZES, ROW};

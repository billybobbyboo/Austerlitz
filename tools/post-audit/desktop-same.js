#!/usr/bin/env node
/* The December 2026 roadmap's PR 5: is a desktop's window (1080 px wide and more) as the build before drew it? Two builds, the same states on fresh pages, compared:
     dom      every element of the page but the map layer's: its box, its text, its attributes and its whole computed style (hidden ones too; the custom properties, which draw nothing themselves, left out)
     layer    every item of the map layer: its state, its markup and its spoken name; where it is drawn also its box, its classes and its leader line
     marks    every event's glyph: shown, its size, its opacity
     picture  the page's screenshot in the states marked so, pixel by pixel (a build compared with itself differs in a few pixels by at most 2 of 255; over 3 is a difference)
   The states, at each size: the welcome, then Study, Watch and Clean on the Landscape, the Landscape with counters and the paper map, at four clocks; a dossier, an event's dossier,
   the Layers, the Panels, the key, the tour, the opening; a counter hovered and one with the focus.
   node tools/post-audit/desktop-same.js <before.html> <after.html> [--sizes 1080x720,1440x900] [--pictures] [--only regexp] [--json out.json]
     [--phone] a phone's page (touch, density 3) at 390x844 and 844x390; [--every 5 --map terrain] one map in Study every so many minutes of the day instead of the states above;
     [--sheet] the sources sheet alone, with every element that differs (since PR 6: "Whose eyes?" with nobody's eyes chosen, element by element, on both)
   Measurement only; nothing is written to a source file. */
"use strict";
const fs=require("fs"), path=require("path"), L=require("../ux-step3/lib.js");
const argv=process.argv.slice(2), opt=f=>{ const i=argv.indexOf(f); return i>=0?argv[i+1]:null; };
const B=argv.filter(a=>a.endsWith(".html")), OUT=opt("--json"), PIC=argv.includes("--pictures"), ONLY=opt("--only")?new RegExp(opt("--only")):null, PH=argv.includes("--phone"), EVERY=+(opt("--every")||0), SHEET=argv.includes("--sheet"), SIZES=(opt("--sizes")||(PH?"390x844,844x390":EVERY||SHEET?"1440x900":"")||"1080x450,1080x720,1280x720,1440x900,1920x1080").split(",").map(s=>s.split("x").map(Number));
const MAP=opt("--map")||"terrain", READ=["a reading chosen and given up",{m:"terrain",v:"study",t:600,js:"setCommandView('al');setClock(610,{instant:true,camera:false});setCommandView('fr');setClock(600,{instant:true,camera:false});setCommandView('none')"}];
const STATES=EVERY?Array.from({length:Math.floor(840/EVERY)+1},(q,i)=>[MAP+" study "+(240+i*EVERY),{m:MAP,v:"study",t:240+i*EVERY},0]):SHEET?[["the sources sheet",{m:"terrain",v:"study",t:540,js:"document.getElementById('srcbtn').click()"}]]:[["welcome",null,1]].concat([].concat(...["terrain","hybrid","staff"].map(m=>[].concat(...["study","watch","map"].map(v=>[240,540,720,960].map(t=>[m+" "+v+" "+t,{m,v,t},v==="study"&&t===540?1:0]))))),
  [["a dossier",{m:"hybrid",v:"study",t:540,sel:["f","sthilaire"]},1],["an event",{m:"terrain",v:"study",t:540,sel:["e","soult"]}],["the Layers",{m:"terrain",v:"study",t:540,js:"document.getElementById('layersbtn').click()"},1],["the Panels",{m:"terrain",v:"study",t:540,js:"document.getElementById('layersbtn').click();document.getElementById('panelsbtn').click()"}],
   ["the tour",{m:"terrain",v:"study",t:540,js:"document.getElementById('panelsbtn').click();document.getElementById('tourbtn').click()"}],["the opening",{js:"document.getElementById('tour-exit').click();document.getElementById('openingbtn').click()"},1],
   ["a counter hovered",{m:"hybrid",v:"study",t:540,js:"document.getElementById('tour-exit').click();ML.hover=null",hover:1}],["a counter with the focus",{m:"staff",v:"study",t:540,focus:1}],READ]);
const AFTER=EVERY||SHEET?null:STATES[STATES.findIndex(q=>q[0]==="an event")+1][1];   /* the state that closes a dossier */
const NOISE=3;   /* the software drawing's own: a build against itself differs in a few pixels by at most 2 of 255 */
/* the map layer read as a view reached without motion: what stood where in the glide before it hangs on the machine's speed, not on the build */
const read=()=>{ mlReset("compared"); mlLayout(); const h=s=>{ let a=5381; for(let i=0;i<s.length;i++) a=(a*33^s.charCodeAt(i))>>>0; return a.toString(36); }, out={dom:{}, layer:{}, marks:{eye:camera.position.toArray().concat(camera.quaternion.toArray()).map(v=>v.toFixed(3)).join()}}, lay=document.getElementById("maplayer"); let n=0;
  document.querySelectorAll("body,body *").forEach(e=>{ if(lay&&lay.contains(e)&&e!==lay||/^(SCRIPT|STYLE)$/.test(e.tagName)||e.closest("svg")&&e.tagName!=="svg") return; const r=e.getBoundingClientRect(), c=getComputedStyle(e); let s=""; for(let i=0;i<c.length;i++) if(c[i].slice(0,2)!=="--") s+=c[i]+":"+c.getPropertyValue(c[i])+";";
    out.dom[(n++)+" "+e.tagName.toLowerCase()+(e.id?"#"+e.id:"")]=[[r.left,r.top,r.width,r.height].map(v=>+v.toFixed(2)).join(),h(s),h([].map.call(e.attributes,a=>a.name+"="+a.value).join("|")),h([].filter.call(e.childNodes,k=>k.nodeType===3).map(k=>k.nodeValue).join("|"))].join(" "); });
  Object.keys(ML.items).forEach(k=>{ const it=ML.items[k]; if(it.eFrame!==ML.frame) return; const r=it.el.getBoundingClientRect(); const D=it.state==="on";
    /* an item not drawn keeps the classes and the leader it was last drawn with: only its state is compared, and its words */
    out.layer[k]=[it.state,D?[r.left,r.top,r.width,r.height].map(v=>+v.toFixed(1)).join():"",D?it.el.className.split(/\s+/).sort().join(" "):"",h(it.el.innerHTML),h(it.el.getAttribute("aria-label")||""),D&&it.lead?1:0].join(" "); });
  eventMarks.forEach(k=>{ out.marks[k.e.id]=[k.sp.visible,k.sp.scale.x.toFixed(4),k.r.toFixed(4),k.m.opacity.toFixed(4)].join(" "); }); return out; };
async function record(b,html,vp){
  const p=await L.open(b,html,{vp,phone:PH}), R={};
  await p.evaluate(()=>document.fonts.ready); await p.addStyleTag({content:"*,*::before,*::after{transition:none!important;animation:none!important}"});
  /* the app's own loop runs only when asked, on a clock of its own: what a frame adds (a glide's passing level of detail, the tour's bar) hangs on the machine's speed otherwise,
     and a build compared with itself then differs */
  await p.evaluate(()=>{ let T=performance.now(), q=[]; performance.now=()=>T; window.requestAnimationFrame=f=>{ q.push(f); return q.length; }; window.__held=()=>q.length>0; window.__pump=n=>{ for(let i=0;i<n;i++){ T+=1000/60; const c=q; q=[]; c.forEach(f=>f(T)); } }; });
  for(let i=0;i<600&&!await p.evaluate(()=>__held());i++) await p.waitForTimeout(50);   /* the last frame asked of the browser itself */
  /* no picture but where one is asked for */
  await p.evaluate(()=>{ const rr=renderer.render; window.__off=true; renderer.render=function(s,c){ if(!__off) return rr.apply(this,arguments); s.updateMatrixWorld(); if(c.parent===null) c.updateMatrixWorld(); }; });
  for(const [name,s,pic] of STATES.filter(q=>!ONLY||ONLY.test(q[0]))){
    if(s) await p.evaluate(s=>{ if(typeof closeFirst==="function") closeFirst(null); if(s.v||s.sel) select(null,null); if(s.m) setMode(s.m); if(s.v) setPresentation(s.v); if(s.t) setClock(s.t,{instant:true,force:true}); if(s.js) (0,eval)(s.js); if(s.sel) select(s.sel[0],s.sel[1]); endTweens(); },s);
    if(!s||s.sel||s.js||AFTER&&s===AFTER){ await p.waitForTimeout(700); }   /* a dossier's closing runs on the wall's clock */
    await p.evaluate(()=>{ __pump(4); endTweens(); for(let i=0;i<40;i++) if(!AUSTERLITZ_DEBUG.settle(60,true)) break; AUSTERLITZ_DEBUG.settle(2); });   /* until nothing eases: a battery turns slowly */
    if(s&&(s.hover||s.focus)) await p.evaluate(s=>{ const L=Object.keys(ML.items).filter(k=>k.slice(0,2)==="c:"&&ML.items[k].state==="on").sort(); if(s.hover) ML.hover=L[0].slice(2); else ML.items[L[1]].el.focus(); AUSTERLITZ_DEBUG.settle(12); },s);
    R[name]=await p.evaluate(read);
    if(PIC&&pic){ await p.evaluate(()=>{ __off=false; AUSTERLITZ_DEBUG.settle(2); }); R[name].png=(await p.screenshot()).toString("base64"); await p.evaluate(()=>{ __off=true; }); }
  }
  await p.context().close().catch(()=>{}); return R;
}
async function pixels(p,a,b){ return p.evaluate(async([a,b])=>{ const g=async s=>{ const i=new Image(); i.src="data:image/png;base64,"+s; await i.decode(); const c=document.createElement("canvas"); c.width=i.width; c.height=i.height; const x=c.getContext("2d"); x.drawImage(i,0,0); const D=x.getImageData(0,0,c.width,c.height).data; D.w=c.width; return D; };
  const A=await g(a), C=await g(b); let n=0, m=0, X=[1e9,1e9,0,0]; for(let i=0;i<A.length;i+=4){ const d=Math.max(Math.abs(A[i]-C[i]),Math.abs(A[i+1]-C[i+1]),Math.abs(A[i+2]-C[i+2])); if(d){ n++; if(d>m) m=d; if(d>3){ const x=(i/4)%A.w, y=Math.floor(i/4/A.w); X=[Math.min(X[0],x),Math.min(X[1],y),Math.max(X[2],x),Math.max(X[3],y)]; } } } return [n,m,A.length/4,X.join()]; },[a,b]); }
(async()=>{
  const b=await L.launch(), res={builds:B.map(f=>L.buildInfo(f)), chromium:b.version(), sizes:{}}; let bad=0; const q=await b.newPage();
  for(const vp of SIZES){ const [x,y]=await Promise.all([record(b,path.resolve(B[0]),vp),record(b,path.resolve(B[1]),vp)]), D=[], N={states:0,dom:0,layer:0,marks:0,pictures:[]};
    for(const [n] of STATES.filter(q=>!ONLY||ONLY.test(q[0]))){ N.states++; for(const k of ["dom","layer","marks"]){ const a=x[n][k], c=y[n][k]; N[k]+=Object.keys(a).length;
        new Set(Object.keys(a).concat(Object.keys(c))).forEach(i=>{ if(a[i]!==c[i]) D.push(n+": "+k+" "+i+": "+a[i]+" / "+c[i]); }); }
      if(x[n].png){ const d=await pixels(q,x[n].png,y[n].png); N.pictures.push(n+" "+d[0]+" of "+d[2]+(d[0]?" (by at most "+d[1]+" of 255)":"")); if(d[1]>NOISE) D.push(n+": picture "+d[0]+" pixels differ, at most "+d[1]+", in "+d[3]); } }
    if(SHEET){ const a=x["the sources sheet"].dom, c=y["the sources sheet"].dom, w=Object.keys(a).filter(i=>c[i]&&a[i].split(" ").slice(2).join()!==c[i].split(" ").slice(2).join()); N.words=w; console.log("  its own words or attributes differ in "+w.length+" elements ("+w.join("; ")+"); every other difference is a place or a height below or around them"); }
    bad+=D.length; res.sizes[vp.join("x")]=Object.assign({differences:D.length,first:D.slice(0,40)},N);
    console.log(vp.join(" x ")+": "+N.states+" states, "+N.dom+" elements, "+N.layer+" map items, "+N.marks+" event marks: "+(D.length?D.length+" DIFFERENCES":"identical")+(N.pictures.length?"; pictures, pixels that differ: "+N.pictures.join(", "):"")); D.slice(0,12).forEach(d=>console.log("  "+d.slice(0,300))); }
  await b.close(); if(OUT){ fs.mkdirSync(path.dirname(path.resolve(OUT)),{recursive:true}); fs.writeFileSync(OUT,JSON.stringify(res,null,1)); }
  process.exit(bad?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });

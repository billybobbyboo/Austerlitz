// Saint-Hilaire 08:45 to 09:30 by Play, pause, dossier, day-track anchor, source, return: 1280x720
const H=require('./helpers');
require('./w')('j1d',{viewport:{width:1280,height:720}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(300);
await S('j1d-01',()=>p.locator('#phases .step').filter({hasText:'The Pratzen'}).first().click(),2500);
const L0=(await H.items(p)).find(q=>/Saint-Hilaire/.test(q.t)&&!/climb|wheel/.test(q.t));
await S('j1d-02-select',()=>p.mouse.click(L0.x,L0.y),1500);
// play to 09:30 by the button; sample the app's own state each frame
await p.evaluate(()=>{window._tr=[];let n=0;const f=()=>{if(window._stop)return;const it=[...document.querySelectorAll('#maplayer .ml-item.on')].map(e=>e.innerText.replace(/\n/g,' '));const cap=document.querySelector('#capbar,#caption,.capline');window._tr.push([+clock.toFixed(2),Math.round(performance.now()),it.some(t=>/^Saint-Hilaire/.test(t)),it.length,landCam.position.toArray().map(v=>+v.toFixed(1)),selection&&(selection.id||selection)]);requestAnimationFrame(f)};requestAnimationFrame(f)});
await S('j1d-03-play',async()=>{await p.click('#play');await p.waitForFunction(()=>clock>=570,null,{timeout:400000,polling:100});await p.click('#play');},800);
log('trace',await p.evaluate(()=>{window._stop=1;const t=window._tr;return {frames:t.length,first:t[0],last:t[t.length-1],labelShown:t.filter(x=>x[2]).length,sel:[...new Set(t.map(x=>String(x[5])))],sample:t.filter((x,i)=>i%Math.ceil(t.length/14)===0)}}));
log('paused',await st());
await S('j1d-04-full',()=>p.locator('#drawer-body button').filter({hasText:'Full dossier'}).first().click(),1200);
const pos=()=>p.evaluate(()=>{const d=document.getElementById('drawer'),b=document.getElementById('drawer-body');const r=d.getBoundingClientRect();const s=[...b.querySelectorAll('svg')].find(x=>/plotted day/.test(x.getAttribute('aria-label')||''));return {sc:d.scrollHeight,vh:d.clientHeight,top:Math.round(d.scrollTop),dt:s?Math.round(s.getBoundingClientRect().top-r.top+d.scrollTop):null,anch:s?[...s.querySelectorAll('[role=button],[tabindex],button')].map(a=>(a.getAttribute('aria-label')||'').slice(0,90)):[]}});
log('dossier',await pos());
await p.evaluate(()=>{const s=[...document.querySelectorAll('#drawer-body svg')].find(x=>/plotted day/.test(x.getAttribute('aria-label')||''));s.scrollIntoView({block:'center'})});
await S('j1d-05-daytrack',null,400);
const before=await st();
const an=p.locator('#drawer-body svg [role=button]');log('anchors',await an.count());
await S('j1d-06-anchor',async()=>{const k=Math.min(3,await an.count()-1);const a=an.nth(k);const l=await a.getAttribute('aria-label');const bb=await a.boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);return {l,bb}},1500);
log('after anchor',await st(),await pos());
await S('j1d-07-sources',()=>p.locator('#drawer-body button').filter({hasText:'How this is sourced'}).last().click(),1200);
log('modal',await p.evaluate(()=>{const m=document.getElementById('modal'),c=m.querySelector('[class*=box],[class*=sheet],.mbox')||m;let sc=0;m.querySelectorAll('*').forEach(e=>{if(e.scrollHeight>e.clientHeight+50&&/auto|scroll/.test(getComputedStyle(e).overflowY))sc=Math.max(sc,e.scrollHeight)});return {sc:Math.max(sc,m.scrollHeight),links:m.querySelectorAll('a[href]').length,txt:m.innerText.slice(0,4000)}}));
await S('j1d-08-back',()=>p.keyboard.press('Escape'),800);
log('returned',{before,after:await st()},await pos());
});

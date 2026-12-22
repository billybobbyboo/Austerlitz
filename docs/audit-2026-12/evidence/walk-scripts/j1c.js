const H=require('./helpers');
const [,,W,HH]=process.argv.map(Number);
require('./w')('j1c-'+W,{viewport:{width:W,height:HH}},async({p,S,log,st})=>{
const T='j1c-'+W+'-';
await p.click('#fr-close');await p.waitForTimeout(400);
await S(T+'01-phase',()=>p.locator('#phases .step').filter({hasText:'The Pratzen'}).first().click(),3500);
const it=await H.items(p);log('items',it);
const L0=it.find(q=>/Saint-Hilaire/.test(q.t)&&!/climb|wheel/.test(q.t));log('target',L0);
await S(T+'02-select',()=>p.mouse.click(L0.x,L0.y),2500);
const dr=()=>p.evaluate(()=>{const d=document.getElementById('drawer'),b=document.getElementById('drawer-body');const r=d.getBoundingClientRect();const f=[...b.querySelectorAll('svg')].map(s=>{const q=s.getBoundingClientRect();return {cls:s.getAttribute('class'),lab:(s.getAttribute('aria-label')||'').slice(0,60),y:Math.round(q.top-r.top+d.scrollTop),h:Math.round(q.height)}}).filter(q=>q.h>60);const hs=[...b.querySelectorAll('h2,h3,h4,.sec-h,.dh')].map(h=>[h.innerText.slice(0,40),Math.round(h.getBoundingClientRect().top-r.top+d.scrollTop)]);return {w:Math.round(r.width),sc:d.scrollHeight,vh:d.clientHeight,top:d.scrollTop,svgs:f,hs,btn:[...b.querySelectorAll('button')].map(x=>x.innerText.slice(0,50)),n:b.innerText.length,unchecked:(b.innerText.match(/Not yet checked/gi)||[]).length}});
log('card',await dr());
await S(T+'03-full',()=>p.locator('#drawer-body button').filter({hasText:'Full dossier'}).first().click(),1800);
log('full',await dr());
log('FULLTEXT',(await p.evaluate(()=>document.getElementById('drawer-body').innerText)).slice(0,12000));
// source of the position, by the head's button
await S(T+'04-sources',()=>p.locator('#drawer-body button').filter({hasText:'How this is sourced'}).first().click(),1800);
log('modal',await p.evaluate(()=>{const m=document.getElementById('modal');return {sc:m.scrollHeight,vh:m.clientHeight,links:m.querySelectorAll('a[href]').length,txt:m.innerText.slice(0,5000)}}));
await S(T+'05-back',()=>p.keyboard.press('Escape'),1200);
});

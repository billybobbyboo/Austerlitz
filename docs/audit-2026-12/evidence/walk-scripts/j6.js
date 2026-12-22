const [,,v,w,h]=process.argv;
const F={base:'app.html',tight:'proto/paper-tight.html',core:'proto/paper-core.html'}[v];const tag='j6-'+v+'-'+w;
const H=require('./helpers');
require('./w')(tag,{viewport:{width:+w,height:+h},file:'file://<audit-work>/walk/'+F},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(300);
for(const t of [570,525,780,960]){
await S(tag+'-'+t,async()=>{if(t===570){await p.evaluate(()=>{setPhase(4)});await p.click('#layersbtn');await p.click('.mode-btn[data-m=staff]');await p.waitForTimeout(300);await p.click('#layerclose');await p.locator('.van-btn[data-v=plan]').click();}
 else await p.evaluate(t=>setClock(t,{camera:false}),t);},2600);
log(t,await p.evaluate(()=>{const vis=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.5&&r.width>0};
 const n=[...document.querySelectorAll('.pl-name')].filter(vis).map(e=>e.textContent);
 const f=plateFrame(),W1=MAPCAM.state().wpp;
 const N=MAPCAM.toScreen(0,0),u=MAPCAM.toScreen(GEOREF.NORTH[0]*50,GEOREF.NORTH[1]*50),e=MAPCAM.toScreen(-GEOREF.NORTH[1]*50,GEOREF.NORTH[0]*50);
 const it=[...document.querySelectorAll('#maplayer .ml-item.on')].filter(vis);const cnt=it.filter(x=>/mlc|counter/.test(x.className));
 // leader length: distance of each counter's box centre from its anchor
 const L=[];Object.keys(ML.items).forEach(k=>{const q=ML.items[k];if(q&&q.on&&q.ax!==undefined)L.push(1)});
 return {villages:n.length,names:n,free:f,wpp:+W1.toFixed(4),kmPx:+(1/(W1)).toFixed(3),northDeg:+(Math.atan2(u[0]-N[0],-(u[1]-N[1]))*180/Math.PI).toFixed(4),anis:+(Math.hypot(u[0]-N[0],u[1]-N[1])/Math.hypot(e[0]-N[0],e[1]-N[1])).toFixed(5),items:it.length,counters:cnt.length,cls:[...new Set(it.map(x=>x.className))].slice(0,12),stats:ML.stats?JSON.parse(JSON.stringify(ML.stats)):null}}));
}
});

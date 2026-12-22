// phone: counters coverage at 04:00 and 09:00 (UA-14); share of the free map covered by the union of map-layer boxes
const {devices}=require('playwright');const [,,w,h]=process.argv.map(Number);
require('./w')('j12-'+w,{...devices['iPhone 13'],viewport:{width:w,height:h},deviceScaleFactor:2},async({p,S,log,st})=>{
await S('j12-'+w+'-first');
await p.tap('#fr-close');await p.waitForTimeout(500);
if(await p.locator('#menubtn').isVisible())await p.tap('#menubtn');
await p.tap('#layersbtn');await p.waitForTimeout(300);await p.tap('.mode-btn[data-m=hybrid]');await p.waitForTimeout(400);await p.tap('#layerclose');
for(const [ph,t] of [['0',240],['3',540],['8',960]]){
 await S('j12-'+w+'-'+t,()=>p.evaluate(([ph,t])=>{setPhase(+ph);setClock(t,{camera:false})},[ph,t]),3500);
 log(t,await p.evaluate(()=>{const f=landFreeRect(),b=[...document.querySelectorAll('#maplayer .ml-item.on')].map(e=>[e.getBoundingClientRect(),e.className,e.innerText.slice(0,40)]);const cov=(re)=>{let n=0,c=0;for(let x=f[0]+1;x<f[2];x+=2)for(let y=f[1]+1;y<f[3];y+=2){n++;for(const q of b){if(re&&!re.test(q[1]))continue;const r=q[0];if(x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom){c++;break}}}return +(c/n).toFixed(3)};return {free:f,all:cov(),counters:cov(/mlc/),n:b.length,cls:[...new Set(b.map(q=>q[1]))]}}));
}
});

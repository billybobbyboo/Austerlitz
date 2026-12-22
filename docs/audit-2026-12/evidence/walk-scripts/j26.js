// E-06: 20 rail drags of 15 moves across a phase boundary; drawing stubbed out so that only the interface is timed; plus the rail's fractional minutes (G-04)
require('./w')('j26',{viewport:{width:1280,height:720}},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);await p.keyboard.press('2');
await p.evaluate(()=>{renderer.render=function(){}});
const r=await p.evaluate(()=>{const b=document.getElementById('timerail').getBoundingClientRect();return {x:b.left,w:b.width,yt:b.top,h:b.height}});
const y=r.yt+r.h*0.5,X=t=>r.x+(t-240)/840*r.w;const st=()=>p.evaluate(()=>[+clock.toFixed(2),curPhase,document.getElementById('timerail').getAttribute('aria-valuenow'),(document.getElementById('tb-clock')||document.querySelector('.tb-clock')||{}).textContent]);
let ok=0,frac=0,n=0;const bad=[];for(let k=0;k<20;k++){const a=k%2?610:495,b=k%2?495:610;await p.mouse.move(X(a),y);await p.mouse.down();let good=1;for(let i=1;i<=15;i++){const t=a+(b-a)*i/15;await p.mouse.move(X(t),y);const s=await st();n++;if(s[0]%1)frac++;if(Math.abs(s[0]-t)>1.2)good=0;}await p.mouse.up();ok+=good;if(!good)bad.push([a,b,await st()]);}
log('drag ok',ok,'of 20; moves',n,'fractional',frac,JSON.stringify(bad));
const near=[];for(const t of [570,630,765,870]){const px=Math.round(X(t));for(const d of [-1,0,1]){await p.mouse.move(px+d,r.yt+3);await p.mouse.down();await p.mouse.up();near.push([t,d,...await st()]);}}
log('ticks',JSON.stringify(near));
});

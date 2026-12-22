// the rail: a press at each phase tick, then a 15-move drag across a phase boundary, forward and back (E-06, G-04)
require('./w')('j22',{viewport:{width:1280,height:720}},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);await p.keyboard.press('2');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const b=document.getElementById('timerail').getBoundingClientRect();return {x:b.left,w:b.width,y:b.top+b.height/2,yt:b.top,h:b.height}});
const st=()=>p.evaluate(()=>({c:clock,ph:curPhase,now:document.getElementById('timerail').getAttribute('aria-valuenow'),read:(document.querySelector('#clock,.tb-clock,#tb-time')||{}).textContent}));
const X=t=>r.x+(t-240)/840*r.w;const y=r.yt+r.h*0.5;log(JSON.stringify(r));
const bad=[];for(const [i,t] of [[1,420],[2,480],[3,525],[4,570],[5,630],[6,675],[7,765],[8,870],[9,1020]]){await p.mouse.move(X(t),y);await p.mouse.down();await p.mouse.up();const s=await st();bad.push([i,t,+s.c.toFixed(2),s.ph,s.now,s.read]);}
log('press',JSON.stringify(bad));
let ok=0;const N=10,rows=[];for(let k=0;k<N;k++){const a=k%2?600:500,b=k%2?500:600;await p.mouse.move(X(a),y);await p.mouse.down();let good=1;const tr=[];for(let i=1;i<=15;i++){const t=a+(b-a)*i/15;await p.mouse.move(X(t),y);const s=await st();tr.push(+s.c.toFixed(1));if(Math.abs(s.c-t)>1.2)good=0;}await p.mouse.up();ok+=good;if(!good)rows.push(tr);}
log('drag ok',ok,'of',N,JSON.stringify(rows));
});

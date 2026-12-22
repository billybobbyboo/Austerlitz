require('./w')('j24',{viewport:{width:1280,height:720}},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);await p.keyboard.press('2');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const b=document.getElementById('timerail').getBoundingClientRect();return {x:b.left,w:b.width,y:b.top+b.height/2}});const X=t=>r.x+(t-240)/840*r.w;
const st=()=>p.evaluate(()=>({c:+clock.toFixed(2),ph:curPhase,pick:!!(document.getElementById('evpick')&&!document.getElementById('evpick').hidden)}));
for(const t of [420,525,675,1020,1020]){const at=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return (e.id||e.className)+'|'+(e.getAttribute('aria-label')||'').slice(0,50)},[X(t),r.y]);await p.mouse.move(X(t),r.y);await p.mouse.down();await p.mouse.up();const a=await st();await p.waitForTimeout(1500);log(t,at,JSON.stringify(a),JSON.stringify(await st()));if(t===525)await S('j24-chooser');}
});

// the Guard action and the southern fighting: Study by the phase buttons' own authored views, then Watch, event density
const H=require('./helpers');
require('./w')('j13',{viewport:{width:1366,height:768}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
const M=()=>p.evaluate(()=>{const f=landFreeRect();const b=[...document.querySelectorAll('#maplayer .ml-item.on')].map(e=>[e.getBoundingClientRect(),e.className,e.innerText.replace(/\n/g,' ').slice(0,70)]);const T1=b.filter(q=>/ml-t1/.test(q[1])).map(q=>q[2]);return {free:f,n:b.length,ev:T1,all:b.map(q=>q[2]).slice(0,40),now:document.querySelector('.tab-btn[aria-selected=true]')&&document.querySelector('.tab-btn[aria-selected=true]').innerText,live:liveEvents(clock).map(e=>[(e.e||e.ev||e).id,+(e.w||0).toFixed(2)])}});
for(const [ph,t] of [['The Guard',720],['The ponds',930]]){
 await S('j13-'+t+'-study',async()=>{await p.locator('#phases .step').filter({hasText:ph}).first().click();await p.waitForTimeout(1200);await p.evaluate(t=>setClock(t,{camera:false}),t);},2500);log(await M());
}
await p.keyboard.press('2');await S('j13-930-watch',null,2000);log(await M());
});

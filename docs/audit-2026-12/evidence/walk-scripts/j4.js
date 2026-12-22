// STAGED scenes: clock set by a real click on the phase button nearest, then the app's own setClock (camera kept); vantage by real click. Study then Watch.
const [,,tag,times,van,pres]=process.argv;
require('./w')(tag,{viewport:{width:1600,height:900}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(500);
if(pres==='watch')await p.keyboard.press('2');
for(const t of times.split(',').map(Number)){
 await p.evaluate(t=>{setClock(t,{camera:false});},t);await p.waitForTimeout(400);
 await S(tag+'-'+t,()=>p.evaluate(v=>{const b=document.querySelector('.van-btn[data-v='+v+']');b.click();},van),3500);
 log(t,await p.evaluate(()=>({placed:[...document.querySelectorAll('#maplayer > *')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden'&&!e.hidden).length,cap:document.getElementById('tb-cap').innerText,ev:(typeof liveEvents==='function'?liveEvents(clock):[]).map(e=>[e.e?e.e.id:e.id,+(e.w||0).toFixed(2)])})));
}});

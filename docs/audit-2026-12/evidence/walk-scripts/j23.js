// the Guard action (Study, Watch), the eye level at the Zuran, and Follow while playing in Watch; 1366 x 768
require('./w')('j23',{viewport:{width:1366,height:768}},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
const n=()=>p.evaluate(()=>({labels:[...document.querySelectorAll('.ml-item.on')].map(e=>e.innerText.replace(/\s+/g,' ')),cap:document.getElementById('tb-cap').innerText.replace(/\s+/g,' '),live:liveEvents(clock).map(x=>x.e.id+':'+x.w.toFixed(2))}));
await p.evaluate(()=>{setPhase(6)});await p.waitForTimeout(9000);
for(const t of [720,750]){await p.evaluate(t=>setClock(t,{camera:false}),t);await S('j23-'+t+'-study',null,2500);log(JSON.stringify(await n()));}
await p.keyboard.press('2');await S('j23-750-watch',null,1500);log(JSON.stringify(await n()));
await p.keyboard.press('1');await p.evaluate(()=>{setClock(540,{camera:false})});await p.locator('.van-btn[data-v=zuran]').click();await S('j23-zuran-540',null,6000);
});

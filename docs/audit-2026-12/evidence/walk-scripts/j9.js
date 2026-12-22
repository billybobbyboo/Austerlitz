// what each headquarters' reading lets through: every visible string with Allied / French HQ eyes at 08:20, 08:50, 09:00
const H=require('./helpers');
require('./w')('j9',{viewport:{width:1280,height:720}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
const vis=()=>p.evaluate(()=>{const T=(id)=>{const e=document.getElementById(id);return e&&e.getBoundingClientRect().width?e.innerText.replace(/\s+/g,' ').slice(0,900):''};return {now:T('dispatch')||T('p-now')||'',bar:(document.querySelector('#timeline,#timebar')||{innerText:''}).innerText.replace(/\s+/g,' ').slice(0,260),live:[...document.querySelectorAll('[aria-live]')].map(e=>e.id+':'+e.innerText.slice(0,120)),tl:[...document.querySelectorAll('#timerail ~ * [aria-label], #timeline [role=button],[data-ev]')].map(e=>(e.getAttribute('aria-label')||'').slice(0,90)).slice(0,30)}});
for(const [t,cv] of [[500,'al'],[530,'al'],[540,'fr'],[540,'al']]){
 await S('j9-'+cv+'-'+t,async()=>{await p.evaluate(t=>setClock(t,{camera:false}),t);await p.locator('#tab-command').click();await p.locator('.cmd-btn[data-cv='+cv+']').first().click();await p.waitForTimeout(300);await p.locator('.van-btn[data-v=plan]').click();},2500);
 log('cmdtab',await p.evaluate(()=>document.querySelector('#p-command,#panel-command,[aria-labelledby=tab-command]').innerText.replace(/\s+/g,' ').slice(0,1500)).catch(e=>e.message.slice(0,120)));
 await p.locator('.tab-btn').first().click();await p.waitForTimeout(300);
 log('vis',await vis());log('map',(await H.items(p)).map(q=>q.t));
}
});

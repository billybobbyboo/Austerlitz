// Both plans at the Overview and on the paper map, 08:45
const H=require('./helpers');
require('./w')('j10',{viewport:{width:1366,height:768}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
await S('j10-plans-land',async()=>{await p.locator('#phases .step').filter({hasText:'Deployment'}).first().click();await p.waitForTimeout(500);await p.locator('.van-btn[data-v=plan]').click();await p.locator('.tab-btn').filter({hasText:'Plans'}).click();await p.locator('.plan-btn[data-p=both]').click();},3000);
log('items',(await H.items(p)).map(q=>q.t));log('tab',await p.evaluate(()=>{const b=document.querySelector('.plan-btn').closest('[role=tabpanel],.panel,section,div[id]');return b.innerText.replace(/\s+/g,' ').slice(0,1200)}));
await S('j10-plans-paper',async()=>{await p.click('#layersbtn');await p.click('.mode-btn[data-m=staff]');await p.waitForTimeout(300);await p.click('#layerclose');await p.locator('.van-btn[data-v=plan]').click();},3000);
log('items',(await H.items(p)).map(q=>q.t));
});

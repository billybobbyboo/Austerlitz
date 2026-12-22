// the paper map entered by real clicks at 09:30, three desktop sizes, then Both plans on it
const [,,w,h]=process.argv.map(Number);
require('./w')('j5-paper-'+w,{viewport:{width:w,height:h}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(400);
await p.locator('#phases .step').filter({hasText:'Pratzeberg'}).first().click();await p.waitForTimeout(2500);
await p.click('#layersbtn');await p.click('.mode-btn[data-m=staff]');await p.waitForTimeout(500);await p.click('#layerclose');
await S('j5-paper-'+w+'-0930',null,2500);
log(await p.evaluate(()=>{const n=[...document.querySelectorAll('.pl-name')].map(e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return [e.textContent,c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.5&&!e.hidden&&r.width>0,Math.round(r.x),Math.round(r.y)]});return {names:n,shown:n.filter(q=>q[1]).length,rot:GEOREF.ROT_DEG}}));
});

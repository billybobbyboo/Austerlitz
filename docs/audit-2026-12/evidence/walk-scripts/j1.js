require('./w')('j1-sthilaire',{viewport:{width:1600,height:900}},async({p,S,log,st})=>{
await p.keyboard.press('Escape');
await S('j1-01-phase-pratzen',()=>p.locator('#phases .step').filter({hasText:'The Pratzen'}).first().click(),5000);
await S('j1-02-select',async()=>{const e=p.locator('#maplayer').getByText('Saint-Hilaire',{exact:true}).first();const bb=await e.boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);return bb;},4000);
log('DRAWER-FIRST',await p.evaluate(()=>{const d=document.getElementById('drawer');return {open:!d.inert&&d.getBoundingClientRect().width,chip:document.getElementById('selchip').innerText,h:document.getElementById('drawer-body').scrollHeight,vis:d.clientHeight,text:d.innerText.slice(0,2500)}}));
await S('j1-03-play',()=>p.click('#play'),20000);
await S('j1-04-pause',()=>p.click('#play'),1500);
await S('j1-05-seek0930',async()=>{const r=await p.locator('#timerail').boundingBox();const x=r.x+r.width*(570-240)/840;await p.mouse.click(x,r.y+r.height/2);},2500);
log('after rail click',await st(), await p.evaluate(()=>({drawer:!document.getElementById('drawer').inert,evpick:!document.getElementById('evpick').hidden})));
});

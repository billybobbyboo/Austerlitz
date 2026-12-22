const {devices}=require('playwright');
require('./w')('j2-phone',{...devices['iPhone 13'],viewport:{width:390,height:844},deviceScaleFactor:2},async({p,S,log,st})=>{
await S('j2-01-first');
await S('j2-02-explore',()=>p.tap('#fr-close'),1500);
const cov=()=>p.evaluate(()=>{const f=(typeof landFreeRect==='function')?landFreeRect():null;return {free:f,freeShare:f?((f[2]-f[0])*(f[3]-f[1])/(innerWidth*innerHeight)):null}});
log('free',await cov());
await S('j2-03-tap0845',async()=>{const r=await p.locator('#timerail').boundingBox();await p.touchscreen.tap(r.x+r.width*(525-240)/840,r.y+r.height-6);return r;},2500);
await S('j2-04-menu',()=>p.tap('#menubtn'),800);
await S('j2-05-layers',()=>p.tap('#layersbtn'),800);
await S('j2-06-counters0845',async()=>{await p.tap('.mode-btn[data-m=hybrid]');await p.waitForTimeout(500);await p.tap('#layerclose');},2500);
await S('j2-07-dossier',async()=>{const e=p.locator('#maplayer').getByText('Saint-Hilaire',{exact:false}).first();const bb=await e.boundingBox();if(!bb)return 'no label';await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);return bb;},2500);
});

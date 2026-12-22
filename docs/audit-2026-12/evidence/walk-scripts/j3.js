require('./w')('j3-small',{viewport:{width:800,height:450}},async({p,S,log,st})=>{
const free=()=>p.evaluate(()=>{const f=landFreeRect();return {f:f.map(Math.round),share:+((f[2]-f[0])*(f[3]-f[1])/(innerWidth*innerHeight)).toFixed(3)}});
await S('j3-01-800-first');log(await free());
await S('j3-02-800-study',()=>p.click('#fr-close'),1500);log('800 study',await free());
await S('j3-03-800-0900',async()=>{const r=await p.locator('#timerail').boundingBox();await p.mouse.click(r.x+r.width*(540-240)/840,r.y+r.height/2);},2000);log('800 0900',await free());
await p.setViewportSize({width:1024,height:600});await S('j3-04-1024',null,2500);log('1024 study',await free());
await S('j3-05-1024-watch',()=>p.keyboard.press('2'),2000);log('1024 watch',await free());
await p.setViewportSize({width:800,height:450});await S('j3-06-800-watch',null,2000);log('800 watch',await free());
await p.keyboard.press('1');await p.setViewportSize({width:844,height:390});await S('j3-07-844x390',null,2500);log('844 study',await free());
await p.setViewportSize({width:1280,height:720});await S('j3-08-1280',null,2500);log('1280 study',await free());
await p.setViewportSize({width:1366,height:768});await S('j3-09-1366',null,2500);log('1366 study',await free());
});

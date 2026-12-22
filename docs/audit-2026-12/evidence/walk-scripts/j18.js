// the same playback camera (the pause of j1d at 09:30) and the ponds at 15:30, base v 24-bit depth; staged views
const [,,v]=process.argv;
require('./w')('j18-'+v,{viewport:{width:1280,height:720},file:'file://<audit-work>/walk/'+(v==='d24'?'proto/depth24.html':'app.html')},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);await p.evaluate(()=>{setPhase(4)});await p.waitForTimeout(1200);
const cam=(c,t,k)=>p.evaluate(([c,t,k])=>{setClock(k,{camera:false});landCam.position.set(...c);orbitTarget.set(...t);landCam.lookAt(orbitTarget);landCam.updateMatrixWorld(true);requestRender(4)},[c,t,k]);
await S('j18-'+v+'-follow570',()=>cam([-168.1,156.6,78.3],[-50.5,-1,41.8],570),2500);
await S('j18-'+v+'-ponds930',()=>cam([-150,175,150],[-45,-1,95],930),2500);
await p.keyboard.press('3');await S('j18-'+v+'-ponds930-clean',null,1500);
});

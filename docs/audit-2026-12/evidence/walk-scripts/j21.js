// two treatments of one scene, matched: same clock (08:55), camera (the phase's own view, then the playback camera), window, at 2x density
const [,,v]=process.argv;const F={base:'app.html',cast:'proto/cast.html',sand:'proto/sand.html'}[v];
require('./w')('j21-'+v,{viewport:{width:1600,height:900},deviceScaleFactor:2,file:'file://<audit-work>/walk/'+F},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);await p.evaluate(()=>{setPhase(3)});await p.waitForTimeout(9000);
await p.evaluate(()=>setClock(535,{camera:false}));await S('j21-'+v+'-assault',null,3000);
const n=()=>p.evaluate(()=>({labels:[...document.querySelectorAll('.ml-item.on')].map(e=>e.innerText.replace(/\s+/g,' ')),cap:document.getElementById('tb-cap').innerText,cam:landCam.position.toArray().map(x=>+x.toFixed(1))}));
log(JSON.stringify(await n()));
await p.evaluate(()=>{landCam.position.set(-168.1,156.6,78.3);orbitTarget.set(-50.5,-1,41.8);landCam.lookAt(orbitTarget);landCam.updateMatrixWorld(true);requestRender(4)});
await S('j21-'+v+'-play',null,3500);log(JSON.stringify(await n()));
});

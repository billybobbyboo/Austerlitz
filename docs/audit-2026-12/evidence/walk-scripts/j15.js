// Overview, matched: base v the relief prototype; 09:30 and 14:00, Study and Clean
const [,,v]=process.argv;const F={base:'app.html',relief:'proto/relief.html'}[v];
require('./w')('j15-'+v,{viewport:{width:1600,height:900},file:'file://<audit-work>/walk/'+F},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
await p.evaluate(()=>setPhase(4));await p.waitForTimeout(300);await p.locator('.van-btn[data-v=plan]').click();
for(const t of [570,840]){await S('j15-'+v+'-'+t,()=>p.evaluate(t=>setClock(t,{camera:false}),t),2500);}
await p.keyboard.press('3');await S('j15-'+v+'-840-clean',null,1500);
await p.evaluate(()=>setClock(570,{camera:false}));await S('j15-'+v+'-570-clean',null,1800);
// luma sampled on the drawn frame, clean: plateau v valley v field strips
log('proj',await p.evaluate(()=>{const P=(m)=>{const w=W(m[0],m[1]);const y=groundY(w[0],w[1]);const v=new THREE.Vector3(w[0],y,w[1]).project(landCam);return [Math.round((v.x*.5+.5)*innerWidth),Math.round((-v.y*.5+.5)*renderer.domElement.clientHeight)]};const G=(x,z)=>{const v=new THREE.Vector3(x,groundY(x,z),z).project(landCam);return [Math.round((v.x*.5+.5)*innerWidth),Math.round((-v.y*.5+.5)*renderer.domElement.clientHeight)]};const pts=[];for(let x=-150;x<=150;x+=6)for(let z=-112;z<=112;z+=6){const h=GEOREF.elevM(height(x,z));pts.push([...G(x,z),Math.round(h),coverClass?undefined:0])}return {pts}}).then(r=>JSON.stringify(r)));
});

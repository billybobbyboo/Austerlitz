// does the plateau read as high ground? base v strong tint, plan camera v an oblique one from the west; 14:00 and 09:30, Clean
const [,,v]=process.argv;const F={base:'app.html',relief2:'proto/relief2.html'}[v];
require('./w')('j17-'+v,{viewport:{width:1600,height:900},file:'file://<audit-work>/walk/'+F},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
await p.evaluate(()=>setPhase(7));await p.waitForTimeout(300);await p.locator('.van-btn[data-v=plan]').click();await p.waitForTimeout(1500);await p.keyboard.press('3');await p.waitForTimeout(500);
await p.evaluate(()=>setClock(840,{camera:false}));
const lum=()=>p.evaluate(()=>{const o=[];for(let x=-170;x<=170;x+=5)for(let z=-145;z<=145;z+=5){const v=new THREE.Vector3(x,groundY(x,z),z).project(landCam);o.push([Math.round((v.x*.5+.5)*innerWidth),Math.round((-v.y*.5+.5)*renderer.domElement.clientHeight),Math.round(GEOREF.elevM(height(x,z)))])}return o});
await S('j17-'+v+'-plan-840',null,1200);log('PTS',JSON.stringify(await lum()));
await S('j17-'+v+'-oblique-840',()=>p.evaluate(()=>{const T=[2,0,8],el=32*Math.PI/180,d=330;landCam.position.set(T[0]-Math.cos(el)*d,T[1]+Math.sin(el)*d,T[2]+40);orbitTarget.set(T[0],groundY(T[0],T[2]),T[2]);landCam.lookAt(orbitTarget);landCam.updateMatrixWorld(true);if(window.controls&&controls.update)controls.update();requestRender(4)}),2000);
await S('j17-'+v+'-oblique-570',()=>p.evaluate(()=>setClock(570,{camera:false})),2000);
});

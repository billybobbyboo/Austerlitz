// the depth question: 24-bit scene target, or a near plane that follows the eye; Overview, Clean, 09:30
const [,,v]=process.argv;
require('./w')('j16-'+v,{viewport:{width:1600,height:900},file:'file://<audit-work>/walk/'+(v==='d24'?'proto/depth24.html':'app.html')},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
await p.evaluate(()=>{setPhase(4)});await p.locator('.van-btn[data-v=plan]').click();await p.waitForTimeout(1500);await p.keyboard.press('3');await p.waitForTimeout(600);
if(v==='near')await p.evaluate(()=>{landCam.near=Math.max(1,landCam.position.distanceTo(orbitTarget)*0.05);landCam.updateProjectionMatrix();requestRender(4)});
await S('j16-'+v,null,1500);
log(await p.evaluate(()=>({near:landCam.near,far:landCam.far,depthTex:!!(FX.rtScene&&FX.rtScene.depthTexture),err:renderer.getContext().getError()})));
if(v==='near'){for(const n of [5,10]){await p.evaluate(n=>{landCam.near=n;landCam.updateProjectionMatrix();requestRender(4)},n);await S('j16-near'+n,null,1200);}}
});

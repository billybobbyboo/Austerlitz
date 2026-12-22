// G-01: does the apron hide the field at the Overview? 09:30, Clean, 1600x900, one camera
require('./w')('j14',{viewport:{width:1600,height:900}},async({p,S,log,st})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
await p.evaluate(()=>{setPhase(4)});await p.locator('.van-btn[data-v=plan]').click();await p.waitForTimeout(1500);await p.keyboard.press('3');await p.waitForTimeout(800);
const info=()=>p.evaluate(()=>{const gl=renderer.getContext();const P=(x,z)=>{const v=new THREE.Vector3(x,groundY(x,z),z).project(landCam);return [Math.round((v.x*.5+.5)*innerWidth),Math.round((-v.y*.5+.5)*renderer.domElement.clientHeight)]};return {def:gl.getParameter(gl.DEPTH_BITS),ver:gl.getParameter(gl.VERSION),fx:window.FX&&FX.on,field:[P(-180,-155),P(180,-155),P(180,155),P(-180,155)],hole:[P(-160,-120),P(160,-120),P(160,120),P(-160,120)],eye:landCam.position.toArray().map(v=>+v.toFixed(0)),GW:[GROUND_W,GROUND_D]}});
await S('j14-a-base',null,1200);log('info',await info());
await S('j14-b-noapron',()=>p.evaluate(()=>{world.apron.visible=false;requestRender(4)}),1500);
await S('j14-c-bias',()=>p.evaluate(()=>{world.apron.visible=true;const m=world.apron.material;m.polygonOffset=true;m.polygonOffsetFactor=4;m.polygonOffsetUnits=8;m.needsUpdate=true;requestRender(4)}),2500);
await S('j14-d-fxoff',async()=>{await p.evaluate(()=>{const m=world.apron.material;m.polygonOffset=false;m.needsUpdate=true;});await p.keyboard.press('f');},2500);log('info',await info());
});

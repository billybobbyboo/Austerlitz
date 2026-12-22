// the opening by real clicks: Begin, then Next twice per step (Next while playing goes straight there); 1366x768
const H=require('./helpers');
require('./w')('j7',{viewport:{width:1366,height:768}},async({p,S,log,st})=>{
const bar=()=>p.evaluate(()=>{const b=document.getElementById('tourbar'),r=b.getBoundingClientRect();return {box:[r.x,r.y,r.right,r.bottom].map(Math.round),t:b.innerText.slice(0,700)}});
await S('j7-1',()=>p.click('#fr-tour'),2500);log(await bar());
for(const n of [2,3,4]){await S('j7-'+n,async()=>{await p.click('#tour-next');await p.waitForTimeout(700);await p.click('#tour-next');},3000);log(await bar());
 log('covered',await p.evaluate(()=>{const b=document.getElementById('tourbar').getBoundingClientRect();return Object.keys(FORMATIONS).filter(id=>FORMATIONS[id].track).map(id=>{const q=posNow(id);if(!q)return null;const w=W(q[0],q[1]);const v=new THREE.Vector3(w[0],groundY(w[0],w[1]),w[1]).project(landCam);const x=(v.x*.5+.5)*innerWidth,y=(-v.y*.5+.5)*renderer.domElement.clientHeight;return x>b.x&&x<b.right&&y>b.y&&y<b.bottom?FORMATIONS[id].name:null}).filter(Boolean)}).catch(e=>e.message.slice(0,150)));}
await S('j7-end',()=>p.click('#tour-next'),2500);
});

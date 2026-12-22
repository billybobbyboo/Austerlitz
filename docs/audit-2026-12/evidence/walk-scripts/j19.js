// keyboard only: the Tab ring from the start, then a dossier by keys and back; reduced motion on
require('./w')('j19',{viewport:{width:1280,height:720},reducedMotion:'reduce'},async({p,S,log,st})=>{
const who=()=>p.evaluate(()=>{const e=document.activeElement,r=e.getBoundingClientRect();return (e.id||e.className||e.tagName)+'|'+((e.getAttribute('aria-label')||e.innerText||'').replace(/\s+/g,' ').slice(0,60))+'|'+Math.round(r.width)+'x'+Math.round(r.height)});
log('at load',await who());await p.keyboard.press('Escape');log('after Esc',await who());
const seq=[];for(let i=0;i<75;i++){await p.keyboard.press('Tab');const w=await who();seq.push(w);if(i>5&&w===seq[0])break;}log('ring',seq.length,seq);
log('bodystops',seq.filter(x=>/^BODY|docked/.test(x)).length);
await S('j19-ring');
});

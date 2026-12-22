require('./w')('j1b',{viewport:{width:1600,height:900}},async({p,S,log,st})=>{
const vis=t=>p.evaluate(t=>{const o=[];document.querySelectorAll('#maplayer *').forEach(e=>{if(e.children.length&&!/^(BUTTON|DIV)$/.test(e.tagName))return;const x=(e.getAttribute('aria-label')||e.textContent||'');if(!x.includes(t))return;const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(r.width<5)return;const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);o.push({tag:e.tagName,cls:e.className,id:e.dataset&&(e.dataset.id||e.dataset.k),x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),op:c.opacity,vis:c.visibility,disp:c.display,hit:!!h&&(h===e||e.contains(h)),lab:x.slice(0,140)});});return o.filter(q=>q.hit&&q.vis!=='hidden');},t);
await p.keyboard.press('Escape');
await S('j1b-01-phase',()=>p.locator('#phases .step').filter({hasText:'The Pratzen'}).first().click(),3500);
const v=await vis('Saint-Hilaire');log('visible labels',v);
const L0=v.find(q=>/Division|formation|Saint-Hilaire's/i.test(q.lab)&&!/climb/.test(q.lab))||v[0];
await S('j1b-02-select',()=>p.mouse.click(L0.x,L0.y),2500);
const dr=()=>p.evaluate(()=>{const d=document.getElementById('drawer'),b=document.getElementById('drawer-body');const dt=b.querySelector('.daytrack,svg[class*=dt],[class*=daytrack]');return {h:b.scrollHeight,sc:d.scrollHeight,vh:d.clientHeight,top:d.scrollTop,head:b.innerText.slice(0,200),dt:dt?Math.round(dt.getBoundingClientRect().top):null,n:b.innerText.length,tags:(b.innerText.match(/Not yet checked/g)||[]).length}});
log('card',await dr());
await S('j1b-03-full',()=>p.locator('#drawer-body button').filter({hasText:'Full dossier'}).first().click(),1800);
log('full',await dr());
log('FULLTEXT',(await p.evaluate(()=>document.getElementById('drawer-body').innerText)).slice(0,9000));
});

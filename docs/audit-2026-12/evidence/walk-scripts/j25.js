// UA-16: where the phase's title stands under the tab bar in the Now tab, by clock; UA-22: labels with both plans on
require('./w')('j25',{viewport:{width:1280,height:720}},async({p,S,log})=>{
await p.click('#fr-close');await p.waitForTimeout(200);
const out=[];for(const t of [430,500,535,570,650,720,750,780,840,900,1000]){out.push([t,await p.evaluate(t=>{setClock(t,{camera:false,instant:true});const tb=document.querySelector('.tabs,[role=tablist]').getBoundingClientRect();const h=document.querySelector('.dispatch h2,#ph-title,.dispatch .ph-title,.dispatch h3');const r=h&&h.getBoundingClientRect();return {tab:Math.round(tb.bottom),title:r?Math.round(r.top):null,txt:h?h.innerText:null}},t)]);await p.waitForTimeout(150);}
log('now',JSON.stringify(out));
});

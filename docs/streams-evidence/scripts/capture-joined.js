// node frame.js LAYERKEY res outdir [fmt] name:E:N ... ; frames 2400x1600 at res m/px centred on E,N (EPSG:5514), captured in the office's own viewer
const {chromium}=require('playwright'), fs=require('fs'); const [,,layer,res,out,...fr]=process.argv; fs.mkdirSync(out,{recursive:true});
const SW={muller:323,original:350,imprint:377,register:404,smo:431};
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1480,height:900}}); let fly=0,bad=0,tot=0; const isT=u=>/MapServer\/tile|\/export\?/.test(u);
 p.on('request',r=>{ if(isT(r.url())){fly++;tot++;} }); p.on('requestfinished',r=>{ if(isT(r.url())) fly--; }); p.on('requestfailed',r=>{ if(isT(r.url())){fly--;} }); p.on('response',r=>{ if(isT(r.url())&&r.status()>=400) bad++; });
 await p.goto('https://ags.cuzk.gov.cz/archiv/',{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(8000); await p.mouse.click(1456,180); await p.waitForTimeout(1500);
 const y=await p.evaluate(k=>{ const L={imprint:'Imperial imprints',original:'Original maps of stable cadastre',muller:"Müller's Map of Moravia",register:'Land register',smo:'SMD'}[k]; const w=n=>{for(const c of n.children||[]){ if(c.tagName==='LABEL'&&c.textContent.trim().startsWith(L)){const r=c.getBoundingClientRect(); if(r.width) return [r.x-28,r.y+8];} const q=(c.shadowRoot&&w(c.shadowRoot))||w(c); if(q) return q;} return null;}; return w(document.body); },layer);
 await p.mouse.click(1062,y[1]); await p.waitForTimeout(2500); await p.setViewportSize({width:2400,height:1665});
 await p.evaluate(()=>{ document.querySelectorAll('calcite-shell-panel').forEach(e=>{e.style.display='none'}); const s=document.createElement('style'); s.textContent='arcgis-zoom,arcgis-track,arcgis-compass,arcgis-scale-bar,arcgis-popup,arcgis-features-next{display:none!important}'; document.head.append(s); });
 for(const f of fr){ const [n,E,N]=f.split(':'); if(fs.existsSync(`${out}/${n}.jpg`)) continue; const t0=Date.now(), tot0=tot, bad0=bad;
  await p.evaluate(async([E,N,res])=>{ const v=document.querySelector('arcgis-map').view; try{v.closePopup&&v.closePopup()}catch(e){} v.map.allLayers.forEach(l=>{ if(/ZTM|AppAdd/.test(l.title)) l.visible=false; if(l.type==='graphics') l.visible=false; });
    const c=v.center.clone(); c.x=E; c.y=N; await v.goTo({target:c,scale:res*3779.52},{animate:false}); },[+E,+N,+res]);
  let q=0; while(q<6&&Date.now()-t0<30000){ await p.waitForTimeout(250); q=fly<=0?q+1:0; } await p.waitForTimeout(600);
  const inf=await p.evaluate(()=>{ const v=document.querySelector('arcgis-map').view, b=document.querySelector('arcgis-map').getBoundingClientRect(); return {xmin:v.extent.xmin,ymin:v.extent.ymin,xmax:v.extent.xmax,ymax:v.extent.ymax,res:v.resolution,w:v.width,h:v.height,box:[b.x,b.y,b.width,b.height],layer:v.map.allLayers.filter(l=>l.visible&&l.type==='tile').map(l=>l.title+' '+l.url).toArray()}; });
  await p.screenshot({path:`${out}/${n}.jpg`,type:'jpeg',quality:93,clip:{x:inf.box[0],y:inf.box[1],width:inf.box[2],height:inf.box[3]}});
  fs.writeFileSync(`${out}/${n}.json`,JSON.stringify({name:n,...inf,at:new Date().toISOString(),tiles:tot-tot0,bad:bad-bad0})); console.log(n,Date.now()-t0,'ms tiles',tot-tot0,'bad',bad-bad0,inf.layer.join()); }
 await b.close(); })();

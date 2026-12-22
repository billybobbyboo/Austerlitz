const {chromium}=require('playwright');const fs=require('fs');const L=require('./lib');const D='<audit-work>/walk/';
module.exports=async(tag,opts,fn)=>{fs.writeFileSync(D+tag+'.log','');const log=(...a)=>fs.appendFileSync(D+tag+'.log',a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')+'\n');
 const b=await chromium.launch({args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
 try{const p=await L.open(b,opts);p.setDefaultTimeout(120000);log('boot',p._boot,b.version());
 const st=()=>p.evaluate(()=>({clock:+(+window.clock).toFixed(2),sel:window.selection&&(window.selection.id||window.selection),cam:landCam.position.toArray().map(v=>+v.toFixed(1)),tgt:orbitTarget.toArray().map(v=>+v.toFixed(1)),mode:window.mode,playing:window.playing,focus:(document.activeElement.id||document.activeElement.className||document.activeElement.tagName)+'|'+(document.activeElement.getAttribute('aria-label')||document.activeElement.innerText||'').slice(0,60)}));
 const S=async(n,f,wait=600)=>{const t=Date.now();try{let r;if(f)r=await f();await p.waitForTimeout(wait);await L.shot(p,n);log(n,await st(),'dt',Date.now()-t,r===undefined?'':r);}catch(e){log(n,'ERR',e.message.split('\n')[0].slice(0,300));}};
 await fn({p,S,log,st,b});log('console',p._log.filter(x=>!/GPU stall|GL Driver/.test(x)));log('DONE');}catch(e){log('FATAL',e.message);}
 await b.close();process.exit(0);};

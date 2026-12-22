const {chromium}=require('playwright');const fs=require('fs');
const T=fs.readFileSync('<audit-work>/work-src/node_modules/three/build/three.min.js');
exports.route=async p=>p.route(/three(\.min)?\.js$/,r=>r.fulfill({status:200,contentType:'application/javascript',headers:{'access-control-allow-origin':'*'},body:T}));
exports.conn=async()=>{const b=await chromium.connectOverCDP('http://127.0.0.1:9333');return b;};
exports.open=async(b,o={})=>{const cx=await b.newContext(Object.assign({viewport:{width:1600,height:900},deviceScaleFactor:1},o));const p=await cx.newPage();
 p._log=[];p.on('console',m=>{if(['warning','error'].includes(m.type()))p._log.push(m.type()+': '+m.text().slice(0,300))});p.on('pageerror',e=>p._log.push('pageerror: '+e.message));
 await exports.route(p);const t=Date.now();await p.goto((o.file||'file://<audit-work>/walk/app.html'),{waitUntil:'load',timeout:120000});
 await p.waitForFunction(()=>{const b=document.getElementById('boot');return !b||b.hidden||getComputedStyle(b).display==='none'||getComputedStyle(b).opacity==='0'},null,{timeout:180000});p._boot=Date.now()-t;return p;};
exports.shot=async(p,n)=>{await p.screenshot({path:'<audit-work>/walk/shots/'+n+'.png',timeout:120000});};

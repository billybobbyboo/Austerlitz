require('<audit-work>/rev-history/model.js');const fs=require('fs');
const reg=fs.readFileSync('<audit-work>/work-src/docs/step4-evidence/readings.md','utf8');const named=new Set([...reg.matchAll(/\b([a-z_]+)@(\d)\b/g)].map(m=>m[1]+'@'+m[2]));
let n=0,g={A:[0,0],B:[0,0],C:[0,0]};for(const id in FORMATIONS){const t=FORMATIONS[id].track;if(!t)continue;let cf='B';for(const ph of Object.keys(t).sort((a,b)=>a-b)){const s=t[ph];if(s.cf)cf=s.cf;if(!s.p)continue;n++;g[cf][0]++;if(named.has(id+'@'+ph))g[cf][1]++;}}
console.log('RESULT positioned anchors',n,JSON.stringify(g));

/* "The streams' true courses", step one (January 2027): the elevation points the relief's new fit needs along the Goldbach's true course, asked of the
   two sets WP-04b used (docs/final-stage4-wp04b-evidence/dem/): Copernicus GLO-90 through the Open-Meteo elevation API and SRTM 30 m through OpenTopoData.
     node tools/goldbach/dem-request.js            writes docs/goldbach-2027-01/dem/req-line.json and req-valley.json and the two urls files
     node tools/goldbach/dem-request.js --fetch    fetches what raw/ does not hold yet and writes raw/manifest.tsv
   Nothing but coordinates is sent. No test fetches anything: tools/relief-fit.js reads the committed answers. */
"use strict";
const fs=require("fs"), path=require("path"), cp=require("child_process"), crypto=require("crypto");
const ROOT=path.join(__dirname,"..",".."), G=require("../../geo.js"), OUT=path.join(ROOT,"docs","goldbach-2027-01","dem"), RAW=path.join(OUT,"raw");
const P=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT,"docs","streams-evidence","data","proposal.json"))).reaches.map(r=>[r.key,r.points]));
const LINE=[].concat(P["GB-A"],P["GB-B"].slice(1),P["GB-C"].slice(1),P["GB-D"].slice(1),P["GB-E"].slice(1),P["GB-F"],P["GB-G"].slice(1));
const OLD=[[250,109],[240,160],[212,218],[208,256],[207,297]];   /* the line drawn until now, north of 8J's reach: its carve goes, so its ground is fitted too */
const seg=(p,a,b)=>{ const x=b[0]-a[0], y=b[1]-a[1], L=x*x+y*y, t=L?Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/L)):0; return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y); };
const dist=(p,L)=>Math.min(...L.slice(1).map((b,i)=>seg(p,L[i],b)));
const ll=m=>{ const k=G.toGeo(m[0],m[1]); return {map:m.map(v=>+v.toFixed(3)), lat:+k[0].toFixed(6), lon:+k[1].toFixed(6)}; };
const line=[]; { let need=0; const ST=0.1/G.KM_PER_MAP; for(let i=0;i<LINE.length-1;i++){ const a=LINE[i], b=LINE[i+1], d=Math.hypot(b[0]-a[0],b[1]-a[1]); let s=need; for(;s<d;s+=ST) line.push(ll([a[0]+(b[0]-a[0])*s/d,a[1]+(b[1]-a[1])*s/d])); need=s-d; } }
const ST=0.15/G.KM_PER_MAP, valley=[]; for(let y=60-12*ST;y<=495;y+=ST) for(let x=150-10*ST;x<=275;x+=ST){ if(y<0) continue; if(dist([x,y],LINE)<=20||dist([x,y],OLD)<=18) valley.push(ll([x,y])); }
const sets={line,valley}, U=[];
for(const k in sets){ fs.writeFileSync(path.join(OUT,"req-"+k+".json"),"["+sets[k].map(p=>JSON.stringify(p)).join(",\n")+"]\n");
  for(let i=0;i*100<sets[k].length;i++){ const c=sets[k].slice(i*100,i*100+100);
    U.push(["openmeteo-"+k+"-"+i,"https://api.open-meteo.com/v1/elevation?latitude="+c.map(p=>p.lat).join(",")+"&longitude="+c.map(p=>p.lon).join(",")]);
    U.push(["opentopodata-srtm30m-"+k+"-"+i,"https://api.opentopodata.org/v1/srtm30m?locations="+c.map(p=>p.lat+","+p.lon).join("|")]); } }
fs.writeFileSync(path.join(OUT,"urls.txt"),U.map(u=>u.join("\t")).join("\n")+"\n");
console.log("points: along the brook "+line.length+", the valley's 150 m grid "+valley.length+"; requests "+U.length);
if(process.argv.includes("--fetch")){ const mf=path.join(RAW,"manifest.tsv");
  for(const [n,u] of U){ const f=path.join(RAW,n+".json"); if(fs.existsSync(f)) continue;
    const code=cp.spawnSync("curl",["-s","-m","60","-o",f,"-w","%{http_code}",u]).stdout.toString();   /* 000: the connection was cut; run again */
    if(code!=="200"){ if(fs.existsSync(f)) fs.unlinkSync(f); console.log(n+": "+code+", not kept"); cp.execFileSync("sleep",["3"]); continue; }
    const b=fs.readFileSync(f);
    fs.appendFileSync(mf,[n,code,b.length,crypto.createHash("sha256").update(b).digest("hex"),new Date().toISOString().slice(0,19)+"Z",u].join("\t")+"\n"); cp.execFileSync("sleep",["1.5"]); }
  console.log("held: "+fs.readdirSync(RAW).filter(f=>f.endsWith(".json")).length+" of "+U.length); }

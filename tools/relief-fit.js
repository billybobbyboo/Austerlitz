/* Fit the relief's amplitudes to verified elevations (least squares, V_M_PER_UNIT and DATUM_M fixed: the fog's top, GEOREF.elevM(-0.8) = 238.2 m,
   and the 10.33x setting, GEOREF.EXAG, keep their values).
   The height function is linear in its amplitudes (before the x1.2 and the meres' clamp), so each fitted term's shape is evaluated at the
   targets and the amplitudes solved for; every other term (the noise, the grooves, the meres, the other bumps, the regional fall) is held at
   world.js's own value.
   WP-04b (the final audits' Stage 4; CL-GEO-01; owner decision 273 (a)) fitted eight amplitudes here: PBERG's, SCHLAP's and the first six RELIEF_DEM
   terms', against the twelve sourced anchors, Copernicus GLO-90 over the battle's centre and the drawn beds of the streams (CHANGELOG.md, WP-04b; the
   script as it then was: git show 5863793:tools/relief-fit.js; the data docs/audit-post8-evidence/geography/, docs/final-stage4-wp04b-evidence/dem/).
   They are HELD below at the values it found: the ground they stand on does not lie by the Goldbach.
   January 2027 ("The streams' true courses", step one; the owner's word to use this script again): the Goldbach redrawn takes its cut with it, so the
   ground along its old line and its new one is fitted again. Free: the Santon's amplitude, three RELIEF_DEM terms (the hollow east of Girzikowitz, where the
   cut lay until then; the basin of the Kobelnitz pond; the height between the brook and the Santon) and GOLDBACH_FLOOR, a chain of round bumps along the bed. Their places and sizes are world.js's (the
   chain one every 8 world units; the pond's basin chosen from some forty tried by what is left at the pond's shore and over the valley). Against:
     the bed   a falling profile, BED below (km along the line, metres), every 30 m, sigma 0.4 m: the lower of GLO-90 and SRTM 30 m read every 100 m along
               the brook (docs/goldbach-2027-01/dem/req-line.json) and made to fall, rounded; but
                 north of map y 60 lower than the data by up to 30 m, because the hills by Horrakow were never fitted and stand as much too low;
                 by Telnitz and Menitz 3 to 6 m above it, because the brook must come down to the Menitz mere's ice as drawn (195.2 m);
     the valley  GLO-90 on a 150 m grid within about 600 m of the new line and the old (req-valley.json), y 80 to 430, sigma 10 m as WP-04b's, the meres' and
               the pond's beds left out;
     held      today's ground (the relief before this step) at the grid's points north of y 80, sigma 10 m, and on the beds of the Littawa and
               BROOKS[0] to [2] away from the Goldbach, sigma 3 m (docs/goldbach-2027-01/relief/held.json, tools/goldbach/held.js);
     the sourced heights, sigma half their tolerance (the Santon and the Pratzeberg 0.5 m), and the sourced drop Kobylnice 211 -> Sokolnice 207, 4 m +/- 1.5;
     the pond's shore, 209 m (211 at its south end), sigma 3 m, so that its ice, level, reaches near its outline of 1825;
     a weak pull toward no change.
   Run: node tools/mk-world-mod.js && node tools/relief-fit.js   (it says whether world.js carries the fitted amplitudes, to 0.01; --write puts them there).
   The bed's rises and the tolerance lines are terrain-test.js's. */
const fs=require('fs'), path=require('path');
const M=require('../_world_mod.js'), G=require('../geo.js');
const ROOT=path.join(__dirname,'..'), D=path.join(ROOT,'docs','goldbach-2027-01'), V=G.V_M_PER_UNIT, WJ=path.join(ROOT,'world.js');
const A={pratzeberg:[324,5],vinohrady:[294,6],santon:[296,6],zuran:[290,6],bosenitz:[257,8],kobelnitz:[211,5],sokolnitz:[207,5],pratzen:[245,12],vinocol:[273,10],
  augezd:[195,8],          /* Újezd u Brna 195 m (municipal infobox) */
  krzenowitz:[210,8],      /* Křenovice: 203-216 m at the village (turistika.cz; municipal range 210-250) */
  austerlitz:[218,18]};    /* Slavkov: built-up area 200-237 m (jmk.cz) - only the range is sourced */
/* the bed's falling profile: [km along GOLDBACH_M, metres]; the last at the Menitz mere's north shore */
const BED=[[0,257],[1.6,252.5],[2.1,250.5],[2.9,247.5],[3.3,243.5],[3.7,238],[4.1,234],[4.9,228.5],[5.6,222.5],[6.8,219],[7.5,216.2],[8.5,213.8],[9.2,211.8],[9.7,209.6],
  [10.4,208.8],[11.3,207.8],[12.4,206.4],[12.9,203.2],[13.3,201.4],[14,199.8],[15,198.6],[15.9,197.5],["shore",196.6]], STUB=195.5;   /* STUB: by Menitz, below the mere */
const src=fs.readFileSync(WJ,'utf8'), santonRe=/(bump\(x,z,SANTON,7\.4,6\.4,)([\d.]+)(,0\.30\))/, mS=src.match(santonRe);
if(!mS) throw new Error("the Santon's bump is not where this script reads it");
const HELD=[["RELIEF_DEM",[6.09,5.58,5.77,-4.59,-3.90,-4.11]]];
HELD[0][1].forEach((h,i)=>{ if(M.RELIEF_DEM[i].h!==h) throw new Error('RELIEF_DEM['+i+'] is '+M.RELIEF_DEM[i].h+', held at '+h); });
if(!/bump\(x,z,PBERG,10,9\.5,2\.93,0\.26\)/.test(src)||!/bump\(x,z,SCHLAP,15,9,0\.22,0\.36\)/.test(src)) throw new Error("PBERG's or SCHLAP's amplitude is not WP-04b's");
/* the free terms: name, shape (amplitude 1), world.js's amplitude */
const T=[{n:'SANTON',f:(x,z)=>M.bump(x,z,M.SANTON,7.4,6.4,1,0.30),live:+mS[2]}];
[6,7,8].forEach(i=>{ const t=M.RELIEF_DEM[i], u=Object.assign({},t,{h:1}); T.push({n:'RELIEF_DEM['+i+'] ('+t.n+')',f:(x,z)=>M.tbump(x,z,u),live:t.h,dem:t.n,reg:true}); });
M.GOLDBACH_FLOOR.forEach((t,i)=>T.push({n:'GOLDBACH_FLOOR['+i+']',f:(x,z)=>{ const dx=x-t.c[0], dz=z-t.c[1], q=dx*dx+dz*dz; return q<t.r*t.r?1-M.smoothstep(0,1,Math.sqrt(q)/t.r):0; },live:t.h,floor:i}));
const n=T.length, rest=(x,z)=>M.height(x,z)-1.2*T.reduce((s,t)=>s+t.live*t.f(x,z),0);
/* the bed, every map unit along the line, to the mere and from it */
const L=M.GOLDBACH_M, B=[]; { let s=0; for(let i=0;i<L.length-1;i++){ const a=L[i], b=L[i+1], d=Math.hypot(b[0]-a[0],b[1]-a[1]), k=Math.max(1,Math.ceil(d)); for(let j=0;j<k;j++) B.push({p:[a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k],s:(s+d*j/k)*G.KM_PER_MAP}); s+=d; } B.push({p:L[L.length-1],s:s*G.KM_PER_MAP}); }
const onMenitz=p=>{ const w=M.W(p[0],p[1]); return M.mereR([M.MENI,23,9],w[0],w[1])<1; }, shore=B.findIndex(q=>onMenitz(q.p)); let out=B.length-1; while(!onMenitz(B[out].p)) out--; out++;
const KN=BED.map(k=>k[0]==='shore'?[B[shore].s,k[1]]:k), bedAt=s=>{ for(let i=1;i<KN.length;i++) if(s<=KN[i][0]){ const a=KN[i-1], b=KN[i]; return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0]); } return KN[KN.length-1][1]; };
const rd=f=>JSON.parse(fs.readFileSync(f,'utf8')), P=[], add=(map,target,sigma,kind)=>P.push({map,target,sigma,kind});
B.slice(0,shore+1).forEach(q=>add(q.p,bedAt(q.s),0.4,'bed')); B.slice(out).forEach(q=>add(q.p,STUB,0.5,'bed'));
const inMere=p=>{ const a=(p[0]-268)/62, b=(p[1]-421)/26, c=(p[0]-187)/52, d=(p[1]-457)/22; return a*a+b*b<1||c*c+d*d<1; }, inPond=p=>{ const w=M.W(p[0],p[1]); return M.polySd(w[0],w[1],M.polyWorld(M.POND))<0; };
{ const req=rd(path.join(D,'dem','req-valley.json')), E=[]; for(let i=0;i*100<req.length;i++) E.push(...rd(path.join(D,'dem','raw','openmeteo-valley-'+i+'.json')).elevation); if(E.length!==req.length) throw new Error(E.length+' heights for '+req.length+' points');
  req.forEach((q,i)=>{ if(q.map[1]<80||q.map[1]>430||inMere(q.map)||inPond(q.map)) return; add(q.map,E[i],10,'valley'); }); }
{ const H=rd(path.join(D,'relief','held.json')); H.north.forEach(q=>add([q[0],q[1]],q[2],10,'held')); H.beds.forEach(q=>add([q[0],q[1]],q[2],3,'held')); }
Object.keys(A).forEach(k=>add(G.GT[k].map,A[k][0],k==='santon'||k==='pratzeberg'?0.5:A[k][1]/2,'anchor'));
M.POND.poly.forEach(p=>add(p,p[1]>303?211:209,3,'pond'));
const rows=[], rhs=[];
P.forEach(p=>{ const w=M.W(p.map[0],p.map[1]); rows.push(T.map(t=>V*1.2*t.f(w[0],w[1])/p.sigma)); rhs.push((p.target-G.elevM(rest(w[0],w[1])))/p.sigma); });
{ const a=M.W(...G.GT.kobelnitz.map), b=M.W(...G.GT.sokolnitz.map); rows.push(T.map(t=>V*1.2*(t.f(a[0],a[1])-t.f(b[0],b[1]))/1.5)); rhs.push((4-V*(rest(a[0],a[1])-rest(b[0],b[1])))/1.5); }
const PRIOR=i=>i===0?5.24:0, PULL=0.37; for(let i=0;i<n;i++){ const r=Array(n).fill(0); r[i]=PULL; rows.push(r); rhs.push(PULL*PRIOR(i)); }
function lsq(A,b){ const m=A[0].length, N=Array.from({length:m},()=>new Float64Array(m+1)); A.forEach((r,ri)=>{ for(let i=0;i<m;i++){ if(!r[i]) continue; for(let j=0;j<m;j++) N[i][j]+=r[i]*r[j]; N[i][m]+=r[i]*b[ri]; } });
  for(let i=0;i<m;i++){ let p=i; for(let r=i+1;r<m;r++) if(Math.abs(N[r][i])>Math.abs(N[p][i])) p=r; [N[i],N[p]]=[N[p],N[i]]; for(let r=0;r<m;r++) if(r!==i){ const f=N[r][i]/N[i][i]; if(f) for(let c=i;c<=m;c++) N[r][c]-=f*N[i][c]; } } return N.map((r,i)=>r[m]/r[i]); }
const amp=lsq(rows,rhs).map(v=>{ const q=+v.toFixed(2); return q===0?0:q; });
const cnt=k=>P.filter(p=>p.kind===k).length;
console.log('targets: the bed '+cnt('bed')+', the valley '+cnt('valley')+', held ground '+cnt('held')+', sourced heights '+cnt('anchor')+', the pond\'s shore '+cnt('pond')+'; '+n+' amplitudes free, WP-04b\'s eight held; DATUM_M '+G.DATUM_M+', V_M_PER_UNIT '+V+' (fixed)');
let off=0; T.forEach((t,i)=>{ const d=Math.abs(amp[i]-t.live); if(d>0.011) off++; if(i<4||d>0.011) console.log('  '+t.n.padEnd(48)+' fitted '+amp[i].toFixed(2).padStart(6)+'   world.js '+t.live.toFixed(2).padStart(6)+(d>0.011?'   <-- world.js differs':'')); });
console.log(off?'world.js does not carry the fitted amplitudes ('+off+')':'world.js carries the fitted amplitudes (to 0.01)');
const solved=(x,z)=>rest(x,z)+1.2*T.reduce((s,t,i)=>s+amp[i]*t.f(x,z),0), el=p=>{ const w=M.W(p[0],p[1]); return G.elevM(solved(w[0],w[1])); };
Object.keys(A).forEach(k=>{ const m=el(G.GT[k].map); console.log('  '+k.padEnd(11)+m.toFixed(1)+' m   target '+A[k][0]+' ±'+A[k][1]+(Math.abs(m-A[k][0])>A[k][1]?'   <-- outside':'')); });
{ const d=P.filter(p=>p.kind==='valley').map(p=>el(p.map)-p.target); console.log('  the valley against GLO-90 ('+d.length+' points): mean '+(d.reduce((a,b)=>a+b,0)/d.length).toFixed(1)+' m, rms '+Math.sqrt(d.reduce((a,b)=>a+b*b,0)/d.length).toFixed(1)+' m, beyond 20 m '+d.filter(x=>Math.abs(x)>20).length);
  let lo=1e9, r=0, at=null; B.slice(0,shore+1).forEach(q=>{ const e=el(q.p); if(e<lo) lo=e; else if(e-lo>r){ r=e-lo; at=q.p; } }); console.log('  the bed to the mere\'s shore: '+el(B[0].p).toFixed(1)+' to '+el(B[shore].p).toFixed(1)+' m, its largest rise against the flow '+r.toFixed(2)+' m'+(at?' at map '+at.map(v=>v.toFixed(0)):'')); }
if(process.argv.includes('--write')){ let s=src.replace(santonRe,(m,a,b,c)=>a+amp[0].toFixed(2)+c);
  T.forEach((t,i)=>{ if(t.dem){ const re=new RegExp('(\\{n:"'+t.dem+'"[^}]*?h:)(-?[\\d.]+)(\\})'); if(!re.test(s)) throw new Error(t.dem); s=s.replace(re,(m,a,b,c)=>a+amp[i].toFixed(2)+c); } });
  const i0=s.indexOf('var GOLDBACH_FLOOR=['), i1=s.indexOf('].map(',i0), F=amp.slice(4), K=JSON.parse('['+s.slice(i0+'var GOLDBACH_FLOOR=['.length,i1)+']'); if(K.length!==F.length) throw new Error('GOLDBACH_FLOOR');
  const g=K.map((k,i)=>'['+k.slice(0,3).join(',')+','+F[i]+']'), LN=[]; for(let i=0;i<g.length;i+=8) LN.push('  '+g.slice(i,i+8).join(','));
  s=s.slice(0,i0)+'var GOLDBACH_FLOOR=[\n'+LN.join(',\n')+'\n'+s.slice(i1); fs.writeFileSync(WJ,s); console.log('written to world.js'); }
module.exports={amp};

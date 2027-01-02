/* geo-test.js - geographic and scale integrity, against the live code.
   Loads geo.js, the live world.js (through _world_mod.js, regenerated from world.js),
   data.js, analysis.js, and reads app.js as text for scale and bearing usage.
   Every threshold is in true distance or true elevation. */
const fs=require('fs');
require('./tools/fresh.js').regen('world');   /* _world_mod.js from the live world.js (since roadmap step 1 through tools/fresh.js, as every suite) */
const G=require('./geo.js'); global.GEOREF=G;
const M=require('./_world_mod.js'); M.buildCover(); M.buildGrid();
global.window={}; eval(fs.readFileSync('data.js','utf8')); eval(fs.readFileSync('analysis.js','utf8'));
const APP=fs.readFileSync('app.js','utf8'), WORLD=fs.readFileSync('world.js','utf8');
let pass=0, fail=0; const bad=[];
function check(name,ok,detail){ if(ok) pass++; else { fail++; bad.push(name+(detail?': '+detail:'')); } console.log((ok?'  ok   ':'  FAIL ')+name+(detail?'  ('+detail+')':'')); }
const km=(a,b)=>G.kmBetween(a,b);
function segDistKm(p,poly){ let d=1e9; for(let i=0;i<poly.length-1;i++){ const a=poly[i],b=poly[i+1],vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*vx+(p[1]-a[1])*vy)/(vx*vx+vy*vy))); d=Math.min(d,Math.hypot(p[0]-a[0]-t*vx,p[1]-a[1]-t*vy)); } return d*G.KM_PER_MAP; }
const MAPF=require('./tools/map-frame.js')(M.W), toMap=pw=>MAPF.toMap(pw[0],pw[1]);   /* roadmap step 5 (T-9 (e)): W's inverse, read, not typed */

console.log('-- transform --');
const AUD={pratzen:[276,243],pratzeberg:[285,289],vinohrady:[313,205],austerlitz:[507,126],augezd:[297,372],satschan:[262,444],
  schlapanitz:[163,177],sokolnitz:[208,365],kobelnitz:[205,277],zuran:[177,134],santon:[222,87],hostieradek:[342,309]};
let worstA=0; Object.keys(AUD).forEach(k=>worstA=Math.max(worstA,km(G.GT[k].map,AUD[k])));
check('the audited map positions are reproduced by the transform', worstA<0.03, 'worst '+(worstA*1000).toFixed(0)+' m, rounding only');
let rt=0; Object.values(G.GT).forEach(g=>{ const b=G.toGeo(g.map[0],g.map[1]); rt=Math.max(rt,Math.abs(b[0]-g.lat)*111130,Math.abs(b[1]-g.lon)*72900); });
check('geo -> map -> geo round trip is exact', rt<0.01, rt.toExponential(1)+' m');
check('scale: 31.65 map units per true km (0.0316 km per unit)', Math.abs(G.K-31.647)<0.01 && Math.abs(G.KM_PER_MAP-0.03160)<0.00002, G.KM_PER_MAP.toFixed(5)+' km/unit');
check('frame rotation 17.4 degrees', Math.abs(G.ROT_DEG-17.42)<0.05, G.ROT_DEG.toFixed(2)+' deg');
check('true north vector matches the rotation (a pin of geo.js:51; checked independently below)', Math.abs(G.NORTH[0]+Math.sin(G.ROT_DEG*Math.PI/180))<1e-9 && Math.abs(G.NORTH[1]+Math.cos(G.ROT_DEG*Math.PI/180))<1e-9);
check('true bearing Pratzen -> Pratzeberg is south (186 deg)', Math.abs(G.bearingDeg(G.GT.pratzen.map,G.GT.pratzeberg.map)-186)<2, G.bearingDeg(G.GT.pratzen.map,G.GT.pratzeberg.map).toFixed(0)+' deg');
check('Pratzeberg is about 1.46 km from Pratzen village', Math.abs(km(G.GT.pratzen.map,G.GT.pratzeberg.map)-1.46)<0.05, km(G.GT.pratzen.map,G.GT.pratzeberg.map).toFixed(2)+' km');

/* Roadmap step 1 (docs/FINAL_AUDIT.md T-6: until step 1 the north vector and the exaggeration were checked only by restating geo.js's own
   formulas, :26 and :37, kept as pins). Independent checks: the ground truth's latitudes and longitudes on a sphere (radius 6371.0088 km, the
   IUGG mean; every GT point, the two placed ones (approx) too, since what is checked is the transform, not their placing), the audited map
   positions typed above (AUD) and world.js's own W(); no formula of geo.js's transform is repeated. The vertical scale (elevM, fitted with the
   relief, tools/relief-fit.js) is geo.js's own: the exaggeration's check measures its horizontal part, the terrain anchors below the vertical. */
const R_KM=6371.0088, RAD=Math.PI/180, GTK=Object.keys(G.GT);
const havKm=(a,b)=>{ const p1=a.lat*RAD,p2=b.lat*RAD,dl=(b.lon-a.lon)*RAD,h=Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2; return 2*R_KM*Math.asin(Math.sqrt(h)); };
const sphBrg=(a,b)=>{ const p1=a.lat*RAD,p2=b.lat*RAD,dl=(b.lon-a.lon)*RAD; return (Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl))/RAD+360)%360; };
const angDiff=(x,y)=>((x-y)%360+540)%360-180;
const PAIRS=[]; GTK.forEach(i=>GTK.forEach(j=>{ if(i!==j&&havKm(G.GT[i],G.GT[j])>=2) PAIRS.push([i,j]); }));   /* every surveyed point, ordered pairs 2 km or more apart */
{ let w=0, wp=''; PAIRS.forEach(([i,j])=>{ const d=Math.abs(angDiff(G.bearingDeg(G.GT[i].map,G.GT[j].map),sphBrg(G.GT[i],G.GT[j]))); if(d>w){ w=d; wp=i+' -> '+j; } });
  check('true bearings on the map agree with the spherical bearings of the survey (every pair 2 km or more apart, within 0.5 deg)', PAIRS.length>=100&&w<=0.5, PAIRS.length+' ordered pairs of '+GTK.length+' points; worst '+w.toFixed(3)+' deg ('+wp+')'); }
{ const p=G.GT.pratzen.map, a=G.mapToEN(p[0],p[1]), b=G.mapToEN(p[0]+G.NORTH[0],p[1]+G.NORTH[1]);
  check('a step of one map unit along NORTH goes due north by KM_PER_MAP (no easting)', Math.abs(b[0]-a[0])<1e-9 && Math.abs((b[1]-a[1])-G.KM_PER_MAP)<1e-12, 'easting '+(b[0]-a[0]).toExponential(1)+' km, northing '+(b[1]-a[1]).toFixed(6)+' km'); }
{ /* NORTH against the audited positions alone: the true bearing of each audited pair measured on the map from NORTH (east is NORTH turned a
     quarter clockwise, y down) against the survey's spherical bearing; the audited positions are whole map units, so single pairs scatter */
  const N=G.NORTH, E=[-N[1],N[0]], K=Object.keys(AUD), d=[];
  K.forEach(i=>K.forEach(j=>{ if(i===j||havKm(G.GT[i],G.GT[j])<2) return; const v=[AUD[j][0]-AUD[i][0],AUD[j][1]-AUD[i][1]];
    d.push(angDiff((Math.atan2(v[0]*E[0]+v[1]*E[1],v[0]*N[0]+v[1]*N[1])/RAD+360)%360,sphBrg(G.GT[i],G.GT[j]))); }));
  const mean=d.reduce((s,x)=>s+x,0)/d.length, worst=Math.max(...d.map(Math.abs));
  check('NORTH points to true north on the audited map positions (mean within 0.1 deg, every pair within 0.5 deg)', d.length>=100&&Math.abs(mean)<=0.1&&worst<=0.5, d.length+' ordered pairs; mean '+mean.toFixed(3)+' deg, worst '+worst.toFixed(3)+' deg'); }
{ /* the horizontal scale and the exaggeration measured from the survey: true metres over world units (map positions through world.js's W) */
  let sm=0, sw=0, lo=1e9, hi=0; PAIRS.forEach(([i,j])=>{ if(i>j) return; const a=M.W(G.GT[i].map[0],G.GT[i].map[1]), b=M.W(G.GT[j].map[0],G.GT[j].map[1]), dw=Math.hypot(b[0]-a[0],b[1]-a[1]), dm=havKm(G.GT[i],G.GT[j])*1000;
    sm+=dm; sw+=dw; lo=Math.min(lo,dm/dw); hi=Math.max(hi,dm/dw); });
  const mpw=sm/sw, ex=mpw/(G.elevM(1)-G.elevM(0));
  check('the horizontal scale measured from the survey: every pair within 0.5% of M_PER_WORLD', Math.abs(lo/G.M_PER_WORLD-1)<=0.005&&Math.abs(hi/G.M_PER_WORLD-1)<=0.005, lo.toFixed(3)+'-'+hi.toFixed(3)+' m per world unit against '+G.M_PER_WORLD.toFixed(3));
  check('the vertical exaggeration measured from the survey within 0.5% of EXAG', Math.abs(ex/G.EXAG-1)<=0.005, ex.toFixed(4)+'x against '+G.EXAG.toFixed(4)+'x ('+((ex/G.EXAG-1)*100).toFixed(3)+'%)'); }

console.log('-- one scale --');
check('world.js takes UNITS_PER_KM from GEOREF', /var UNITS_PER_KM = GEOREF\.UNITS_PER_KM;/.test(WORLD) && Math.abs(M.UNITS_PER_KM-G.UNITS_PER_KM)<1e-12);
check('app.js takes KM_PER_MAP from GEOREF', /var KM_PER_MAP=GEOREF\.KM_PER_MAP;/.test(APP));
/* Stage 8, 8H (docs/FINAL_AUDIT.md G-2): the map-to-world factor and origin GEOREF's own, read by W and SUN_DAY (and by the fitted relief's regionalH until January 2027; each typed
   them until 8H; tools/stage8/g2-8h.js showed every coordinate, height and cover cell identical after the change) */
{ const wast=require('acorn').parse(WORLD,{ecmaVersion:2020}), fnSrc=(src,name)=>{ const n=wast.body.find(q=>q.type==='FunctionDeclaration'&&q.id.name===name); return n?src.slice(n.start,n.end):''; };
  const w=fnSrc(WORLD,'W'), gg=fnSrc(WORLD,'groundGrid');
  check('GEOREF exports the map-to-world factor and origin, consistent with its scale', G.MAP_PER_WORLD===2&&Array.isArray(G.WORLD_ORIGIN)&&G.WORLD_ORIGIN[0]===340&&G.WORLD_ORIGIN[1]===250&&Object.isFrozen(G.WORLD_ORIGIN)&&Math.abs(G.K/G.UNITS_PER_KM-G.MAP_PER_WORLD)<1e-12,
    'MAP_PER_WORLD '+G.MAP_PER_WORLD+', WORLD_ORIGIN '+JSON.stringify(G.WORLD_ORIGIN));
  check('world.js W reads them, no copy typed (G-2); the ground grid takes its metres and its datum from GEOREF alone', /GEOREF\.WORLD_ORIGIN/.test(w)&&/GEOREF\.MAP_PER_WORLD/.test(w)&&!/0\.5|340|250/.test(w)&&/GEOREF\.unitsFromM\(\(q\[k\]\+S\.base\)\*S\.q-GEOREF\.DATUM_M\)/.test(gg)&&!/6\.12|243/.test(gg),
    w.length&&gg.length?'W and groundGrid read GEOREF':'W or groundGrid not found');
  check("app.js SUN_DAY takes the field's centre from GEOREF, and no theme's length types the factor (G-2)", /GEOREF\.toGeo\(GEOREF\.WORLD_ORIGIN\[0\],GEOREF\.WORLD_ORIGIN\[1\]\)/.test(APP)&&!/toGeo\(340,250\)/.test(APP)&&!/len\*0\.5\/UNITS_PER_KM/.test(APP));
  const Wp=M.W(G.WORLD_ORIGIN[0],G.WORLD_ORIGIN[1]), W1=M.W(G.WORLD_ORIGIN[0]+G.MAP_PER_WORLD,G.WORLD_ORIGIN[1]);
  check("W maps GEOREF's origin to the world's and MAP_PER_WORLD map units to one world unit", Wp[0]===0&&Wp[1]===0&&W1[0]===1&&W1[1]===0); }
const stale=[]; [['app.js',APP],['world.js',WORLD],['redteam.js',fs.readFileSync('redteam.js','utf8')],['sim-test.js',fs.readFileSync('sim-test.js','utf8')],['audit.js',fs.readFileSync('audit.js','utf8')]]
  .forEach(([f,t])=>{ (t.match(/0\.019\d*|\b26\.1\b/g)||[]).forEach(m=>stale.push(f+':'+m)); });
check('no hard-coded legacy scale constants anywhere', stale.length===0, stale.join(', '));
check('the sources text derives the exaggeration, never types it', SOURCE_NOTE.body.some(p=>/\{EXAG\}/.test(p)) && !JSON.stringify(SOURCE_NOTE).match(/fivefold/i));
check('vertical exaggeration derived from the two scales (a pin of geo.js:46; measured from the survey above)', Math.abs(G.EXAG-G.M_PER_WORLD/G.V_M_PER_UNIT)<1e-9 && G.EXAG>8 && G.EXAG<13, G.EXAG.toFixed(1)+'x');
check('the location descriptor uses true distance and true bearing', /GEOREF\.kmBetween\(best\.p,p\)/.test(APP) && /GEOREF\.compass8\(GEOREF\.bearingDeg\(best\.p,p\)\)/.test(APP) && !/bd\*0\.019/.test(APP));
check('the compass rose is driven by true north', /function updateRose\(\)/.test(APP) && /GEOREF\.NORTH\[0\]/.test(APP) && /updateScaleBar\(\); updateRose\(\);/.test(APP));

console.log('-- places --');
const V={}; M.VILLAGES.forEach(v=>V[v[0]]=[v[1],v[2]]);
let worstV=0, wv=''; Object.keys(G.GT).filter(k=>G.GT[k].kind==='v'&&!G.GT[k].offmap).forEach(k=>{ const v=V[G.GT[k].n]; const d=v?km(v,G.GT[k].map):9; if(d>worstV){worstV=d;wv=G.GT[k].n;} });
check('every surveyed village within 0.5 km of ground truth', worstV<0.5, 'worst '+wv+' '+(worstV*1000).toFixed(0)+' m');
check('Raigern, Rausnitz and Kowalowitz are not drawn inside the frame', !V.Raigern && !V.Rausnitz && !V.Kowalowitz && !V.Posoritz);
check('Hostieradek and the Posoritz post house are present', !!V.Hostieradek && !!V['Posoritz post house'] && km(V['Posoritz post house'],G.GT.posthouse.map)<0.05);
const F={}; FEATURES.forEach(f=>F[f.id]=f);
let worstF=0, wf=''; [['telnitz','telnitz'],['sokolnitz','sokolnitz'],['kobelnitz','kobelnitz'],['pratzenv','pratzen'],['puntowitz','puntowitz'],['girzikowitz','girzikowitz'],['blasowitz','blasowitz'],['augezd','augezd'],['austerlitz','austerlitz'],['krzenowitz','krzenowitz'],['vinohrady','vinohrady'],['pratzeberg','pratzeberg'],['santon','santon'],['zuran','zuran'],['chapel','chapel'],['posthouse','posthouse']]
  .forEach(([fid,k])=>{ const d=F[fid]?km(F[fid].p,G.GT[k].map):9; if(d>worstF){worstF=d;wf=fid;} });
check('feature markers of named places within 0.5 km of ground truth', worstF<0.5, 'worst '+wf+' '+(worstF*1000).toFixed(0)+' m');
const onEdge=p=>p[0]<=2||p[0]>=678||p[1]<=8||p[1]>=498;
check('Raigern and Rausnitz are shown as markers at the frame edge', onEdge(F.viennaroad.p) && onEdge(F.rausnitz.p), JSON.stringify(F.viennaroad.p)+' '+JSON.stringify(F.rausnitz.p));

console.log('-- water --');
const LIT=M.LITAVA.map(toMap), GB=M.GOLDBACH.map(toMap), RAK=M.BROOKS[M.BROOKS.length-1].map(toMap);
/* January 2027: the Littawa on its read course (register S22.16 to S22.20). Until then a schematic line through the points of Augezd and Satschan, held within 0.1 km of each; the
   maps of 1825 and 1836-52 have it 0.27 km east of Augezd's point and lead it into the Satschan mere north of that village. Held now to the readings themselves: every point of the
   drawn line within 50 m of a point read or joined (docs/ground-2027-01/streams.json), and every side brook and the Goldbach above map y 125 within 80 m, the most the valley floor moved them */
{ const RD=JSON.parse(fs.readFileSync('docs/ground-2027-01/streams.json','utf8')), OG=JSON.parse(fs.readFileSync('docs/ground-2027-01/goldbach.json','utf8')), far2=(P,L)=>1000*Math.max(...P.map(q=>segDistKm(q,L)));
  check('the Litava on the course read on the maps of 1825 and 1836-52 (within 50 m), past Augezd and Hostieradek (each within 0.5 km)', far2(LIT,RD.LITAVA)<=50&&far2(RD.LITAVA,LIT)<=50&&segDistKm(G.GT.augezd.map,LIT)<0.5&&segDistKm(G.GT.hostieradek.map,LIT)<0.5, far2(LIT,RD.LITAVA).toFixed(0)+' m; Augezd '+(segDistKm(G.GT.augezd.map,LIT)*1000).toFixed(0)+' m');
  const BN=Object.keys(RD.BROOKS); check('the five side brooks and the Goldbach on the courses read (within 80 m)', BN.length===5&&M.BROOKS.length===5&&BN.every((n,i)=>far2(M.BROOKS[i].map(toMap),RD.BROOKS[n])<=80)&&far2(GB.filter(q=>q[1]<480),OG)<=80,
    BN.map((n,i)=>n+' '+far2(M.BROOKS[i].map(toMap),RD.BROOKS[n]).toFixed(0)).join(', ')+', Goldbach '+far2(GB.filter(q=>q[1]<480),OG).toFixed(0)+' m'); }
check('the Litava runs along the southern edge of Austerlitz (0.2-0.8 km from the centre)', segDistKm(G.GT.austerlitz.map,LIT)>0.2 && segDistKm(G.GT.austerlitz.map,LIT)<0.8, (segDistKm(G.GT.austerlitz.map,LIT)*1000).toFixed(0)+' m');
check('Krzenowitz stands on the Rakovec, not the Litava', segDistKm(G.GT.krzenowitz.map,RAK)<0.1 && segDistKm(G.GT.krzenowitz.map,LIT)>0.5, 'Rakovec '+(segDistKm(G.GT.krzenowitz.map,RAK)*1000).toFixed(0)+' m, Litava '+(segDistKm(G.GT.krzenowitz.map,LIT)*1000).toFixed(0)+' m');
['puntowitz','kobelnitz','sokolnitz','telnitz'].forEach(k=>check('the Goldbach passes '+G.GT[k].n+' (within 0.5 km)',segDistKm(G.GT[k].map,GB)<0.5,(segDistKm(G.GT[k].map,GB)*1000).toFixed(0)+' m'));

console.log('-- roads --');
const HW=M.ROADS.find(r=>r.cls==='highway').p;
const dS=segDistKm(G.GT.santon.map,HW);
check('the Olmutz highway passes the Santon\'s southern foot (0.2-0.6 km from the summit)', dS>=0.2&&dS<=0.6, (dS*1000).toFixed(0)+' m');
check('the highway runs through the Posoritz post house', segDistKm(G.GT.posthouse.map,HW)<0.05);
check('the highway leaves the frame north-east, toward Rausnitz', HW[HW.length-1][1]<0 && G.bearingDeg(HW[HW.length-2],HW[HW.length-1])>45 && G.bearingDeg(HW[HW.length-2],HW[HW.length-1])<90, 'true bearing '+G.bearingDeg(HW[HW.length-2],HW[HW.length-1]).toFixed(0)+' deg');
/* Stage 8, the follow-up 8K (decision 260 (a)): the highway on II/430's line, the road of 1826 and 1836-52, passes Holubitz about 0.7 km to its
   north, as those maps have it (docs/stage8-evidence/8h/geo/README.md 7.5). Until 8K this check held the correction pass's constructed line, which
   ran through its constructed post house "about 2 km north of Holubitz": 'Holubitz lies well south of the highway (> 1.5 km)' */
const hwY=x=>{ for(let i=0;i<HW.length-1;i++){ const a=HW[i], b=HW[i+1]; if(x>=a[0]&&x<=b[0]) return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]); } return null; };
check('Holubitz lies south of the highway, 0.5-1.0 km from it, as on the maps of 1826-52', segDistKm(G.GT.holubitz.map,HW)>0.5 && segDistKm(G.GT.holubitz.map,HW)<1.0 && hwY(G.GT.holubitz.map[0])<G.GT.holubitz.map[1], (segDistKm(G.GT.holubitz.map,HW)).toFixed(2)+' km');
check('no "Vienna post road" inside the frame', !M.ROADS.some(r=>/Vienna/.test(r.n)));
const RT=M.ROADS.find(r=>/Raigern-Telnitz/.test(r.n));
check('the Raigern-Telnitz road runs from the frame edge to Telnitz', !!RT && onEdge(RT.p[0]) && km(RT.p[RT.p.length-1],G.GT.telnitz.map)<0.05);

/* the dam between the Satschan and Menitz meres (a data task, 24 December 2026; docs/dam-evidence/): the road over it on the line traced on the survey of
   1836-52, whose WGS84 points trace.json holds; the two marches whose readings name the dam (Stutterheim; Schonhals, S7.33, S7.34) go along it, and no
   other road joins Telnitz to Satschan */
const DAMROAD=M.ROADS.filter(r=>r.bank), TRACE=JSON.parse(fs.readFileSync('docs/dam-evidence/trace.json','utf8')), OF=q=>G.toMap(q.wgs84[0],q.wgs84[1]);
const DP=DAMROAD.length===1?DAMROAD[0].p:[], DAM=TRACE.dam.map(OF), SURV=TRACE.approach.map(OF).concat(DAM), far=(P,L)=>L.length>1?1000*Math.max(...P.map(q=>segDistKm(q,L))):Infinity;
check('one road on an embankment, from Telnitz to Satschan', DP.length>1 && km(DP[0],G.GT.telnitz.map)<0.05 && km(DP[DP.length-1],G.GT.satschan.map)<0.05);
check('the road over the dam as the survey of 1836-52 has it (each way within 25 m; from its sheet\'s edge to Satschan)', far(DP.slice(1,-1),SURV)<=25 && far(SURV,DP)<=25, far(DP.slice(1,-1),SURV).toFixed(0)+' and '+far(SURV,DP).toFixed(0)+' m');
[['dok',9],['kienmayer',8]].forEach(([id,ph])=>{ const e=FORMATIONS[id].track[ph], L=(e.via||[]).concat([e.p]); check(id+'@'+ph+' marches over the dam (its whole length within 60 m of the way)', far(DAM,L)<=60, far(DAM,L).toFixed(0)+' m'); });
/* the drawn lines keep their points in 32-bit numbers, and the self-test holds each leg to its bends within 1e-6 units: a point it cannot hold fails there (the dam's bends of 24 December 2026, in tenths, did) */
{ const o=G.WORLD_ORIGIN, k=G.MAP_PER_WORLD, off=[]; Object.keys(FORMATIONS).forEach(id=>Object.keys(FORMATIONS[id].track||{}).forEach(ph=>{ const e=FORMATIONS[id].track[ph]; (e.via||[]).concat(e.p?[e.p]:[]).forEach(q=>{
  const w=[(q[0]-o[0])/k,(q[1]-o[1])/k]; if(Math.hypot(w[0]-Math.fround(w[0]),w[1]-Math.fround(w[1]))>=1e-6) off.push(id+'@'+ph+' '+q); }); }));
  check('every plotted point and bend is one a drawn line can hold (32 bits)', !off.length, off.slice(0,3).join('; ')||'all'); }

console.log('-- terrain anchors (m) --');
const mAt=k=>G.elevM(M.hAt(G.GT[k].map[0],G.GT[k].map[1]));
/* the Zuran against 286.7 m, the laser survey's height of its barrow (register S24.2), on the owner's word of 2 January 2027 ("Yes to all four limits"); until then 290, the middle of two sources, 286 m (official)
   and 293. On the real ground it reads 282.9 m at this map's point, 58 m from the barrow's top */
[['pratzeberg',324,5],['vinohrady',294,6],['santon',296,6],['zuran',286.7,6],['bosenitz',257,8],['kobelnitz',211,6],['sokolnitz',207,6],['telnitz',195,8],['augezd',195,8],['krzenowitz',210,8]]
  .forEach(([k,t,tol])=>check(G.GT[k].n+' '+t+' m (within '+tol+')',Math.abs(mAt(k)-t)<=tol,mAt(k).toFixed(0)+' m'));
check('Austerlitz within its sourced 200-237 m range', mAt('austerlitz')>=200 && mAt('austerlitz')<=237, mAt('austerlitz').toFixed(0)+' m');
check('the Pratzeberg is the highest ground, 25+ m above Santon, Stare Vinohrady and Zuran', mAt('pratzeberg')-Math.max(mAt('santon'),mAt('vinohrady'),mAt('zuran'))>=25);
check('Pratzen village lies below the crest it sits beside', mAt('pratzen')<mAt('vinocol') && mAt('pratzen')<mAt('vinohrady'));

console.log('-- re-anchored positions --');
const P=(id,ph)=>FORMATIONS[id].track[ph].p;
check('Napoleon starts on the Zuran', km(P('gqg',0),G.GT.zuran.map)<0.1, (km(P('gqg',0),G.GT.zuran.map)*1000).toFixed(0)+' m');
check('Napoleon moves to Stare Vinohrady (no chapel there)', km(P('gqg',6),G.GT.vinohrady.map)<0.3, (km(P('gqg',6),G.GT.vinohrady.map)*1000).toFixed(0)+' m');
check('Napoleon ends at the St Anthony chapel above Augezd', km(P('gqg',8),G.GT.chapel.map)<0.3, (km(P('gqg',8),G.GT.chapel.map)*1000).toFixed(0)+' m');
check('the Allied HQ is at Krzenowitz at 04:00', km(P('ahq',0),G.GT.krzenowitz.map)<0.5, (km(P('ahq',0),G.GT.krzenowitz.map)*1000).toFixed(0)+' m');
check('Friant starts at the frame edge on the road from Raigern', segDistKm(P('friant',0),RT.p)<0.1 && km(P('friant',0),RT.p[0])<0.5);
/* Stage 8, the follow-up 8K (decision 260 (a); docs/stage8-evidence/8k/register.md): the anchors re-plotted from their readings with the highway and
   the post as corrected. Until 8K one check held the correction pass's rule, every Suchet anchor and Bagration's from phase 5 within 0.1 km of
   its road and Bagration's dawn within 0.4 km ('Suchet and Bagration are plotted on the corrected highway'); the readings put Suchet's dawn
   right (south) of the road level with the Santon (the order of 1 December) and Bagration's attack on the heights by Bosenitz (Stutterheim), so
   the rule is now the register's, anchor by anchor */
const PHm=G.GT.posthouse.map, KOW=G.GT.kowalowitz.map, south=p=>hwY(p[0])!==null&&p[1]>hwY(p[0]), north=p=>hwY(p[0])!==null&&p[1]<hwY(p[0]);
check('Suchet at dawn south of the highway (0.1-0.4 km), level with the Santon (within 1 km of it): the order of 1 December', south(P('suchet',0)) && segDistKm(P('suchet',0),HW)>=0.1 && segDistKm(P('suchet',0),HW)<=0.4 && km(P('suchet',0),G.GT.santon.map)<1, (segDistKm(P('suchet',0),HW)*1000).toFixed(0)+' m off the road, '+(km(P('suchet',0),G.GT.santon.map)*1000).toFixed(0)+' m from the Santon');
check('Suchet from phase 5 astride the highway (within 0.1 km), at the post at nightfall (within 0.2 km of it)', [5,6,7,8,9].every(ph=>segDistKm(P('suchet',ph),HW)<0.1) && km(P('suchet',9),PHm)<0.2, (km(P('suchet',9),PHm)*1000).toFixed(0)+' m from the post');
check('Bagration at dawn astride the highway (within 0.3 km) between the post and Holubitz (within 0.8 km of the post, 1.0 km of Holubitz)', segDistKm(P('bag',0),HW)<0.3 && km(P('bag',0),PHm)<0.8 && km(P('bag',0),G.GT.holubitz.map)<1.0, (km(P('bag',0),PHm)*1000).toFixed(0)+' m from the post, '+(km(P('bag',0),G.GT.holubitz.map)*1000).toFixed(0)+' m from Holubitz');
check('Bagration at 10:30 north of the highway on the ground by Bosenitz (within 1.2 km of it): Stutterheim\'s heights by Dwaroschna', north(P('bag',5)) && km(P('bag',5),G.GT.bosenitz.map)<1.2, (km(P('bag',5),G.GT.bosenitz.map)*1000).toFixed(0)+' m from Bosenitz');
/* phase 7 left this check on 28 December 2026 for one of its own below: the owner moved the anchor off the road, to the line Sokolov gives him (t. II, p. 60, S15.8) */
check('Bagration at 12:45 north of the highway, on the line from the post to Kowalowitz (within 0.4 km of it), nearer to neither end than 0.9 km: Sokolov', north(P('bag',7)) && segDistKm(P('bag',7),[PHm,KOW])<0.4 && km(P('bag',7),PHm)>0.9 && km(P('bag',7),KOW)>0.9,
  (segDistKm(P('bag',7),[PHm,KOW])*1000).toFixed(0)+' m off the line, '+(km(P('bag',7),PHm)*1000).toFixed(0)+' m from the post');
/* phase 9 left this check on 30 December 2026 for one of its own below: by the owner's word he marches back to Austerlitz (Stutterheim, p. 71; register S19.1, S19.2). Until
   then: "from phase 8 astride the highway (within 0.1 km) ... toward Rausnitz after it" */
check('Bagration at phases 6 and 8 astride the highway (within 0.1 km); on the rise east of the post by phase 8', [6,8].every(ph=>segDistKm(P('bag',ph),HW)<0.1) && P('bag',8)[0]>PHm[0]);
check('Bagration at the end of the day behind Austerlitz: east of the town, within 1.0 km of its centre, on its side of the Litava, and off the highway: Stutterheim', P('bag',9)[0]>G.GT.austerlitz.map[0] && km(P('bag',9),G.GT.austerlitz.map)<1.0 && segDistKm(P('bag',9),LIT)>0.2 && P('bag',9)[1]<G.GT.austerlitz.map[1] && segDistKm(P('bag',9),HW)>2,
  (km(P('bag',9),G.GT.austerlitz.map)*1000).toFixed(0)+' m from the town, '+(segDistKm(P('bag',9),LIT)*1000).toFixed(0)+' m from the Litava');
check('no Allied formation stands in Pratzen village after the French cleared it (09:00)',
  Object.keys(FORMATIONS).filter(id=>FORMATIONS[id].nation!=='fr'&&FORMATIONS[id].track).every(id=>Object.keys(FORMATIONS[id].track).map(Number).filter(ph=>ph>=4).every(ph=>{ const e=FORMATIONS[id].track[ph]; return !e.p||km(e.p,G.GT.pratzen.map)>0.3; })));

console.log('\ngeo-test: '+pass+' passed, '+fail+' failed');
if(fail){ bad.forEach(b=>console.log('  ! '+b)); process.exitCode=1; }

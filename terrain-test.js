global.GEOREF=require('./geo.js');   /* the single geographic reference */
/* Exercise the real terrain functions on the real three r128 (the devDependency the build's own version): the drawn ground is its
   PlaneGeometry and the meres its CircleGeometry and RingGeometry (roadmap step 1, docs/FINAL_AUDIT.md T-2: until step 1 only THREE.Color,
   stubbed) */
global.THREE=require('three');
const fs=require('fs');
eval(fs.readFileSync('data.js','utf8'));
eval(fs.readFileSync('tokens.js','utf8'));   /* Stage 4E: world.js reads the paper map's ground colours from TOKENS, as in the build's order */
eval(fs.readFileSync('ground.js','utf8'));   /* the real ground (GROUND5G, MERES), which world.js reads (January 2027) */
eval(fs.readFileSync('world.js','utf8'));

let t=Date.now();
buildCover();  const tCov=Date.now()-t;
t=Date.now(); buildGrid(); const tGrid=Date.now()-t;
console.log("buildCover",tCov+"ms   buildGrid",tGrid+"ms");

/* land cover across a realistic sampling of the mesh */
t=Date.now();
const NX=281,NZ=241, names=["open field","meadow","marsh","water","wood","village","vineyard","track"];
const cov={}; let n=0;
for(let j=0;j<NZ;j++) for(let i=0;i<NX;i++){
  const x=-180+i*(360/(NX-1)), z=-155+j*(310/(NZ-1));
  const c=coverClass(x,z,localHeight(x,z));   /* the live classifier, on local relief */
  cov[c]=(cov[c]||0)+1; n++;
}
console.log("terrain sample",(Date.now()-t)+"ms");
if(100*(cov[1]||0)/n>15){ console.log("  ! meadow covers "+(100*cov[1]/n).toFixed(1)+"% - the land-cover thresholds are reading regional, not local, relief"); process.exitCode=1; }
console.log("\n-- land cover --");
Object.keys(cov).map(Number).sort((a,b)=>cov[b]-cov[a]).forEach(k=>
  console.log("  "+names[k].padEnd(12),(100*cov[k]/n).toFixed(1).padStart(5)+"%"));
/* the villages on their own ground (the final audits' Stage 4, WP-04b; CL-GEO-05): no village's centre and no building the planner lays
   (planBuildings8g, the buildings as tools/audit-post8/geography/buildings.js counts them) on the drawn marsh class (drawnCover). Until WP-04b
   the marsh came before the village in coverClass: Sokolnitz's centre stood on marsh, and 21 of Sokolnitz's 27 buildings, 20 of Telnitz's 25,
   9 of Kobelnitz's 16 and 2 of Satschan's 14 */
{ eval(fs.readFileSync("appearance.js","utf8"));   /* the buildings' table (BUILDINGS, CHAPELS), as in the build's order */
  buildCoverMl(); const wp=woodsPlan(), B=planBuildings8g(wp.broad.concat(wp.conif)), per={}; let bad=0;
  VILLAGES.forEach(v=>{ const w=W(v[1],v[2]); if(drawnCover(w[0],w[1])===2){ bad++; console.log("  ! the village "+v[0]+"'s centre stands on the drawn marsh class"); } });
  B.forEach(b=>{ if(!b.R||b.landmark&&!(b.church||b.part==="chapel"||b.part==="church")||b.part==="fence"||b.part==="churchyard wall") return;
    const q=per[b.village]=per[b.village]||{n:0,marsh:0,village:0}; q.n++; const c=drawnCover(b.R.x,b.R.z); if(c===2) q.marsh++; if(c===5) q.village++; });
  Object.keys(per).forEach(k=>{ if(per[k].marsh){ bad++; console.log("  ! "+per[k].marsh+" of "+k+"'s "+per[k].n+" buildings stand on the drawn marsh class"); } });
  const tot=Object.values(per).reduce((a,q)=>({n:a.n+q.n,v:a.v+q.village,m:a.m+q.marsh}),{n:0,v:0,m:0});
  console.log("  villages on their own ground: "+tot.n+" buildings, "+tot.v+" on the village class, "+tot.m+" on marsh; Sokolnitz "+per.Sokolnitz.village+"/"+per.Sokolnitz.n+
    ", Telnitz "+per.Telnitz.village+"/"+per.Telnitz.n+", Kobelnitz "+per.Kobelnitz.village+"/"+per.Kobelnitz.n+" on the village class"+(bad?"  BROKEN":"  OK"));
  /* the castle's own ground (WP-04b; CL-GEO-11): every corner and the centre of each castle and farm range castlePlan8g draws, and its site with
     a ring of 16 points 25 m round it, on the drawn village class (CASTLE_GROUND). Until WP-04b the site and 13 of the ring's 16 points were
     track, and of the ranges' 63 points 23 were track, 24 marsh, 6 water, 8 meadow and 2 village */
  { const N=["field","meadow","marsh","water","wood","village","vineyard","track"], cas=B.filter(b=>b.village==="Sokolnitz"&&b.landmark&&b.R&&/^(castle|farm) /.test(b.part||""));
    const s=W(LANDMARK_SITES.castle[0],LANDMARK_SITES.castle[1]), pts=[[s[0],s[1],"the site"]];
    for(let a=0;a<16;a++) pts.push([s[0]+Math.cos(a/16*2*Math.PI)*25/GEOREF.M_PER_WORLD, s[1]+Math.sin(a/16*2*Math.PI)*25/GEOREF.M_PER_WORLD, "25 m from the site"]);
    cas.forEach(b=>b.R.pts.concat([[b.R.x,b.R.z]]).forEach(p=>pts.push([p[0],p[1],b.part])));
    const off={}; pts.forEach(p=>{ const c=drawnCover(p[0],p[1]); if(c!==5){ const k=p[2]+": "+N[c]; off[k]=(off[k]||0)+1; } });
    const nOff=Object.values(off).reduce((a,b)=>a+b,0), ok=cas.length===7&&!nOff;
    console.log("  the castle's own ground: "+cas.length+" ranges (want 7), "+(pts.length-nOff)+" of "+pts.length+" points on the village class"+(nOff?"; off it "+JSON.stringify(off):"")+(ok?"  OK":"  BROKEN"));
    if(!ok) process.exitCode=1; }
  /* January 2027 ("The streams' true courses", step one): on which bank of the Goldbach each village stands (register S22.1, S22.10 to S22.14): Girzikowitz,
     Puntowitz, Kobelnitz and Telnitz east, Sokolnitz and its castle west; and every building planned for the four, with Menitz's (S22.15), east. The bank is
     read here from GOLDBACH_M itself, not by world.js's goldbachEast: how often a line due west from the point crosses the brook, its two ends carried
     on up and down the map (odd: east). The negative control is the line drawn until then, which must fail: it had three of the four on the other bank */
  { const OLD=[[250,109],[240,160],[212,218],[208,256],[207,297],[211.8,309.8],[212.2,321.4],[213.4,321.9],[213.9,323.2],[213.6,325.4],[212.2,327.4],[212.5,337.7],[213.4,338.5],[217.4,338.9],
      [217,342.2],[218.2,342.5],[219.8,344.6],[221,349.4],[216.9,357.6],[214,367.8],[212.4,377.9],[214,410],[237,415],[276,415]];
    const east=(L,p)=>{ const S=[[L[0][0],-1e4]].concat(L,[[L[L.length-1][0],1e4]]); let n=0; for(let i=0;i<S.length-1;i++){ const a=S[i], b=S[i+1]; if((a[1]>p[1])!==(b[1]>p[1])&&a[0]+(p[1]-a[1])*(b[0]-a[0])/(b[1]-a[1])<p[0]) n++; } return n%2===1; };
    const WANT={Girzikowitz:true,Puntowitz:true,Kobelnitz:true,Sokolnitz:false,Telnitz:true}, at=n=>{ const v=VILLAGES.find(q=>q[0]===n); return [v[1],v[2]]; }, back=q=>[q[0]*GEOREF.MAP_PER_WORLD+GEOREF.WORLD_ORIGIN[0],q[1]*GEOREF.MAP_PER_WORLD+GEOREF.WORLD_ORIGIN[1]];
    const wrong=L=>Object.keys(WANT).filter(n=>east(L,at(n))!==WANT[n]).concat(east(L,LANDMARK_SITES.castle)?["the Sokolnitz castle"]:[]);
    const now=wrong(GOLDBACH_M), old=wrong(OLD), E=B.filter(b=>b.R&&/^(Girzikowitz|Puntowitz|Kobelnitz|Telnitz|Menitz)$/.test(b.village)), off=E.filter(b=>!east(GOLDBACH_M,back([b.R.x,b.R.z])));
    const ok=!now.length&&E.length>50&&!off.length&&old.join()==="Girzikowitz,Kobelnitz,Telnitz";
    console.log("  the banks of the Goldbach: "+(now.length?"WRONG for "+now.join(", "):"Girzikowitz, Puntowitz, Kobelnitz and Telnitz east, Sokolnitz and its castle west")+"; "+E.length+" buildings and fences of the eastern villages, "+off.length+
      " across it; the line drawn until January 2027 fails for "+(old.join(", ")||"none")+" (want Girzikowitz, Kobelnitz, Telnitz)"+(ok?"  OK":"  BROKEN"));
    if(!ok) process.exitCode=1; }
  if(bad) process.exitCode=1; }

/* contours */
t=Date.now();
let fine=[],index=[],lv=0,levels=0;
for(let L=-5;L<=14.001;L+=CONTOUR_INTERVAL){ marchLevel(L,(lv%CONTOUR_INDEX===0)?index:fine); lv++; levels++; }
console.log("\ncontours: "+levels+" levels, "+
  ((fine.length+index.length)/6).toLocaleString()+" segments in "+(Date.now()-t)+"ms",
  "| index lines:",(index.length/6).toLocaleString());

/* viewshed comparison: the whole point of the Pratzen.
   Observers are placed at ground-truth positions with a 3 m eye (a mounted
   observer), the same convention the application uses. These shares are
   readings from the model's terrain, not historical facts. */
const G=GEOREF, P=k=>G.GT[k].map;
function vsPct(mp,eyeM){
  computeViewshed(mp,eyeM);
  let v=0; for(let i=0;i<vsMask.length;i++) v+=vsMask[i];
  return 100*v/vsMask.length;
}
console.log("\n-- sightlines (share of the field visible from a 3 m eye) --");
const VS={};
[["Pratzeberg","pratzeberg"],["Stare Vinohrady","vinohrady"],["Santon","santon"],["Zuran","zuran"],
 ["Puntowitz (valley)","puntowitz"],["Sokolnitz (valley)","sokolnitz"],["Augezd","augezd"]].forEach(q=>{
  VS[q[1]]=vsPct(P(q[1]),3.0); console.log("  "+q[0].padEnd(24), VS[q[1]].toFixed(1)+"%"); });
computeViewshed(P('pratzeberg'),3.0);
function seen(mp){ const w=W(mp[0],mp[1]); return sampleVS(w[0],w[1])?"visible":"dead ground"; }
console.log("\nFrom the Pratzeberg:  Sokolnitz is "+seen(P('sokolnitz'))+",  Telnitz is "+seen(P('telnitz'))+",  Kobelnitz is "+seen(P('kobelnitz')));
computeViewshed(P('puntowitz'),3.0);
console.log("From Puntowitz:       the Pratzeberg is "+seen(P('pratzeberg'))+",  Stare Vinohrady is "+seen(P('vinohrady')));
clearViewshed();
if(!(VS.pratzeberg>2*VS.puntowitz)) { console.log("  ! the plateau no longer sees much more than the valley floor"); process.exitCode=1; }

/* the tour quotes these two shares: they must be the live readings */
{ const fs2=require('fs'); eval(fs2.readFileSync('analysis.js','utf8'));
  const stop=TOUR.find(x=>/Pratzeberg summit can see/.test(x.x)); const m=stop.x.match(/about (\d+) per cent[^.]*under (\d+) per cent/);
  const ok=m && Math.abs(+m[1]-VS.pratzeberg)<=2 && VS.puntowitz<+m[2];
  console.log("  tour stop 5 quotes "+(m?m[1]+"% and under "+m[2]+"%":"?")+"; live readings "+VS.pratzeberg.toFixed(1)+"% and "+VS.puntowitz.toFixed(1)+"%: "+(ok?"agree":"DISAGREE"));
  if(!ok) process.exitCode=1; }
/* the final audits' Stage 4, WP-04b (owner decision 289 (a), "the texts follow the relief"): the other two sight readings a visitor is told, held to
   the live terrain as tour stop 5's are (tools/final-stage4-wp04b/sights.js measures them, before and after). (a) every "dead" terrain line ("Dead
   ground as seen from the Pratzeberg in this model's terrain"): at most 2% of its points, every 0.5 map units along it, in sight of the Pratzeberg
   (a 3 m eye; the lower Goldbach's line 1 of 188 on the refitted relief; the line before WP-04b, "Dead ground, Goldbach valley", 163 of 185 there,
   0 of 21 on the relief before it; on the real ground, January 2027, the line moved to where the bed is out of sight). (b) SOURCE_NOTE's sentence on the chapel of
   St Anthony's view of the meres' ice: sight lines from the chapel's surveyed point (GT.chapel, a 3 m eye) to the ice's level at every world unit of each mere inside its
   shore: "almost all" at least 0.9 of the Satschan mere's, "about three quarters" 0.70 to 0.80 of the Menitz mere's (until January 2027 the sentence read the fitted ground
   under the Satschan mere's centre, a margin of -2.9 m) */
{ const along=(L,st)=>{ const o=[]; for(let i=0;i<L.length-1;i++){ const a=L[i], b=L[i+1], k=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));
      for(let s=0;s<k;s++) o.push([a[0]+(b[0]-a[0])*s/k, a[1]+(b[1]-a[1])*s/k]); } o.push(L[L.length-1]); return o; };
  computeViewshed(P('pratzeberg'),3.0);
  TERRAIN_LINES.filter(t=>t.t==="dead").forEach(t=>{ const pts=along(t.p,0.5), v=pts.filter(p=>{ const w=W(p[0],p[1]); return !!sampleVS(w[0],w[1]); }).length, ok=v<=0.02*pts.length;
    console.log("  the dead-ground line \""+t.n+"\": "+v+" of its "+pts.length+" points in sight of the Pratzeberg (at most 2%): "+(ok?"agree":"DISAGREE"));
    if(!ok) process.exitCode=1; });
  clearViewshed();
  const from=P('chapel'), el=(x,y)=>G.elevM(hAt(x,y)), h0=el(from[0],from[1])+3, share=m=>{ let all=0, seen=0;
    for(let x=-180;x<=180;x++) for(let z=-155;z<=155;z++){ if(Math.abs(x-m.c[0])>70||Math.abs(z-m.c[1])>70||!(mereSd(m,x,z)<0)) continue; all++;
      const p=[x*G.MAP_PER_WORLD+G.WORLD_ORIGIN[0],z*G.MAP_PER_WORLD+G.WORLD_ORIGIN[1]], n=Math.ceil(Math.hypot(p[0]-from[0],p[1]-from[1])/0.8); let ok=true;
      for(let k=1;k<n&&ok;k++){ const f=k/n; if(el(from[0]+(p[0]-from[0])*f,from[1]+(p[1]-from[1])*f)>h0+(m.lev-h0)*f) ok=false; } if(ok) seen++; } return seen/all; };
  const sS=share(MERE[0]), sM=share(MERE[1]), said=/From the chapel of St Anthony almost all of the Satschan mere's ice is in sight on this ground, and about three quarters of the Menitz mere's/.test(SOURCE_NOTE.body.join(" ")), ok=said&&sS>=0.9&&sM>=0.7&&sM<=0.8;
  console.log("  the chapel of St Anthony sees "+(100*sS).toFixed(0)+"% of the Satschan mere's ice and "+(100*sM).toFixed(0)+"% of the Menitz mere's; SOURCE_NOTE says almost all and about three quarters: "+(said?(ok?"agree":"DISAGREE"):"nothing found"));
  if(!ok) process.exitCode=1; }

/* relief in metres at ground-truth positions, against the verified elevations */
console.log("\n-- relief (m, model | verified) --");
/* the Zuran: 286.7 m since 2 January 2027, as in geo-test.js, on the owner's word; 290 until then */
const TARGET={pratzeberg:[324,5],vinohrady:[294,6],santon:[296,6],zuran:[286.7,6],bosenitz:[257,8],kobelnitz:[211,6],sokolnitz:[207,6],pratzen:[245,12],vinocol:[273,10],
  telnitz:[195,8], augezd:[195,8], krzenowitz:[210,8], austerlitz:[218.5,18.5]};   /* Austerlitz: only its 200-237 m range is sourced */
let reliefBad=0;
Object.keys(TARGET).forEach(k=>{ const m=G.elevM(hAt(P(k)[0],P(k)[1])), t=TARGET[k];
  const ok=Math.abs(m-t[0])<=t[1]; if(!ok) reliefBad++;
  console.log("  "+G.GT[k].n.padEnd(30)+m.toFixed(0).padStart(4)+" | "+t[0]+" \u00b1"+t[1]+(ok?"":"   <-- outside")); });
const mAt=k=>G.elevM(hAt(P(k)[0],P(k)[1]));
/* the Pratzeberg's margin is geo-test.js's, 25 m (roadmap step 1, docs/FINAL_AUDIT.md T-9: until step 1 this check asked for 20 m, the two
   checks of one fact disagreeing; the stricter kept) */
const order=[mAt('pratzeberg')-Math.max(mAt('santon'),mAt('vinohrady'),mAt('zuran'))>=25,
             Math.min(mAt('santon'),mAt('vinohrady'),mAt('zuran'))>mAt('vinocol'),
             mAt('vinocol')>mAt('pratzen'), mAt('pratzen')>Math.max(mAt('kobelnitz'),mAt('sokolnitz'))];
console.log("  summit ordering (Pratzeberg 25+ m above Santon/Vinohrady/Zuran > col > Pratzen village > Goldbach): "+(order.every(x=>x)?"OK":"BROKEN "+order)+
  "  (the Pratzeberg "+(mAt('pratzeberg')-Math.max(mAt('santon'),mAt('vinohrady'),mAt('zuran'))).toFixed(1)+" m above the highest of the three)");
/* the Goldbach falls downstream: its bed, the model's height on GOLDBACH_M at the point nearest each village, by Kobelnitz, Sokolnitz and Telnitz.
   Until Stage 8's follow-up 8J this read the three villages' points, the brook drawn through them; with the bed corrected (decision 259 (a))
   Sokolnitz's point stands about 200 m west of it on the valley's side (its own elevation is held above against the verified one). On the 8H build
   the bed reads 209.9, 207.1 and 194.4 m, the points 210.2, 206.7 and 196.2: both fall there */
const bedAt=k=>{ const p=P(k); let best=null; for(let i=0;i<GOLDBACH_M.length-1;i++){ const a=GOLDBACH_M[i], b=GOLDBACH_M[i+1], dx=b[0]-a[0], dy=b[1]-a[1], L=dx*dx+dy*dy,
  t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L)), q=[a[0]+t*dx,a[1]+t*dy], d=Math.hypot(p[0]-q[0],p[1]-q[1]); if(!best||d<best.d) best={q:q,d:d}; }
  return G.elevM(hAt(best.q[0],best.q[1])); };
const down=bedAt('kobelnitz')>=bedAt('sokolnitz') && bedAt('sokolnitz')>=bedAt('telnitz');
console.log("  the Goldbach falls downstream, its bed by Kobelnitz >= by Sokolnitz >= by Telnitz: "+(down?"OK":"BROKEN")+"  ("+['kobelnitz','sokolnitz','telnitz'].map(k=>bedAt(k).toFixed(1)).join(" > ")+" m; the villages' points "+['kobelnitz','sokolnitz','telnitz'].map(k=>mAt(k).toFixed(1)).join(", ")+" m)");
/* the Goldbach's bed along its whole visible course, every 15 m or so, from the map's north edge to the Menitz mere's shore (January 2027, "The streams' true
   courses", step one): nowhere more than 5.5 m above its lowest point upstream, the owner's limit (1 January 2027): what the line drawn until then did, read
   at its own corners; read as here it rose by 9.4 m */
let bedBad=false;
{ const on=p=>{ const w=W(p[0],p[1]); return mereSd(MERE[1],w[0],w[1])<0; }; let lo=1e9, rise=0, at=null, n=0, first=null, last=null;
  for(let i=0;i<GOLDBACH_M.length-1;i++){ const a=GOLDBACH_M[i], b=GOLDBACH_M[i+1], k=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*2)); let end=false;
    for(let s=0;s<k;s++){ const p=[a[0]+(b[0]-a[0])*s/k,a[1]+(b[1]-a[1])*s/k]; if(on(p)){ end=true; break; } const e=G.elevM(hAt(p[0],p[1])); n++; if(first===null) first=e; last=[e,p]; if(e<lo) lo=e; else if(e-lo>rise){ rise=e-lo; at=p; } }
    if(end) break; }
  bedBad=!(n>500&&rise<=5.5&&last[1][1]>430);
  console.log("  the Goldbach's bed from the north edge to the Menitz mere: "+first.toFixed(1)+" to "+last[0].toFixed(1)+" m over "+n+" points, its largest rise against the flow "+rise.toFixed(2)+" m"+(at?" at map "+at.map(v=>v.toFixed(0)).join(","):"")+" (at most 5.5)"+(bedBad?"  BROKEN":"  OK")); }
/* the relief between the anchors (the final audits' Stage 4, WP-04b; CL-GEO-01's validation line, owner decision 273 (a)): the southern plateau's
   mean, the four profiles' worst, Slapanice and St Anthony's knoll against open elevation data, the twelve sourced anchors at relief-fit.js's
   tolerances, and no false summit by the Pratzeberg (tools/relief-tolerance.js, its values tools/relief-dem.json; nothing fetched). On the relief
   before WP-04b seven of these lines fail (the southern box -45.3 m, the profiles' worst -51.7 to -81.8 m, Slapanice +48.0 m, the knoll -41.8 m) */
let demBad=0;
{ const RT=require('./tools/relief-tolerance.js').check((x,y)=>G.elevM(hAt(x,y)),JSON.parse(fs.readFileSync('tools/relief-dem.json','utf8')),G);
  RT.rows.forEach(r=>{ if(!r.ok) demBad++; if(!r.ok||!/^anchor /.test(r.line)) console.log("  relief tolerance: "+r.text+(r.ok?"  OK":"   <-- OUTSIDE")); });
  console.log("  relief tolerance: the twelve sourced anchors "+(RT.rows.filter(r=>/^anchor /.test(r.line)&&r.ok).length)+" of 12 within relief-fit.js's tolerances"+(demBad?"; "+demBad+" line(s) OUTSIDE":"")); }
/* the real ground (January 2027): world.js's heights at 600 places drawn at random are the laser model's own there (docs/ground-2027-01/control.json, its 10 m samples; none
   where a stream's bed, the dam or a mere's bed changed the ground): half within 0.6 m, 95 in a hundred within 4 m (the 50 m step cuts steep small ground). The negative
   control: the same ground read one world unit (63 m) further east must fail */
let laserBad=false;
{ const CP=JSON.parse(fs.readFileSync('docs/ground-2027-01/control.json','utf8')).points, off=dx=>{ const d=CP.map(q=>Math.abs(G.elevM(hAt(q[0]+dx,q[1]))-q[2])).sort((a,b)=>a-b); return [d[Math.floor(d.length/2)],d[Math.floor(d.length*0.95)],d[d.length-1]]; },
    good=q=>q[0]<=0.6&&q[1]<=4, A_=off(0), B_=off(2); laserBad=!(CP.length===600&&good(A_)&&!good(B_));
  console.log("  the real ground: "+CP.length+" control points of the laser model, the model's heights off by "+A_[0].toFixed(2)+" m at the median (at most 0.6), "+A_[1].toFixed(1)+" at the 95th percentile (at most 4), "+A_[2].toFixed(1)+" at the most; read one unit east "+B_[0].toFixed(2)+" and "+B_[1].toFixed(1)+", which must fail"+(laserBad?"  WRONG":"  OK")); }
/* the two southern meres' shores are their level's own line on this ground (ground.js MERES; January 2027, "Let the ground shape them"): the ground at the shore's and the
   islands' points, the field's edge aside, within 0.3 m of the level at the median and 1 m at nine in ten */
let shoreBad=false;
MERE.slice(0,2).forEach(m=>{ const d=[].concat(...[m.shore].concat(m.isles)).filter(q=>Math.abs(q[0])<179&&Math.abs(q[1])<154).map(q=>Math.abs(G.elevM(height(q[0],q[1]))-m.lev)).sort((a,b)=>a-b), md=d[d.length>>1], p9=d[Math.floor(d.length*0.9)], ok=d.length>40&&md<=0.3&&p9<=1;
  if(!ok) shoreBad=true; console.log("  the "+m.n+" mere's shore on its level's line: the ground at its "+d.length+" points off "+m.lev+" m by "+md.toFixed(2)+" m at the median (at most 0.3), "+p9.toFixed(2)+" at nine in ten (at most 1)"+(ok?"  OK":"  WRONG")); });
/* the meres: no edge of the ice, nor of its shore ice, may hang above the DRAWN ground (docs/STAGE4_SPEC.md section F.1; roadmap step 1, docs/FINAL_AUDIT.md T-2). Every
   part is the live code's: the meres as buildWater makes them, each laid by layMere at each factor on the ground groundGeometry builds and scaleGround draws, read by
   groundY. Since January 2027 (the real ground) the shores are the ground's own, islands and all, and the edge is every edge of the mesh that belongs to one triangle
   alone (until then the 48 corners of an ellipse, or of the Kobelnitz pond's outline): all of an ice's, and of a shore ice's those at or past the shore (its inner
   edges lie over the ice). groundY is linear on each ground triangle, so the ground less the edge is lowest at an end or where the edge crosses a grid line or a cell's
   diagonal: found exactly there. One ice and one shore ice for each of the three, at 1x, 4x and 10.33x: 18 surfaces (the owner's line 6). Then: the ice shows over most
   of each mere (at least 0.8 of its own area at 4x and 10.33x: a mere drawn under its ground would pass the first rule), and the check is shown not vacuous: every
   surface lifted a further 0.1 units, at least one must float. */
let floatBad=0;
{ groundMesh={geometry:groundGeometry()};   /* buildWorld's ground: groundY reads it */
  const M_=[], scene={add(o){ if(o.userData&&o.userData.mere) M_.push(o); }};
  waterMeshes.length=0; iceRims.length=0; MERE_ICE.length=0; buildWater(scene);
  const cw=GROUND_W/GROUND_NX, cd=GROUND_D/GROUND_NZ;
  function edgeLow(a,b){   /* a, b: [x,y,z]; the least of the drawn ground less the edge */
    const fx=t=>(a[0]+(b[0]-a[0])*t+GROUND_W/2)/cw, fz=t=>(a[2]+(b[2]-a[2])*t+GROUND_D/2)/cd, ts=[0,1];
    [[fx(0),fx(1)],[fz(0),fz(1)],[fx(0)+fz(0),fx(1)+fz(1)]].forEach(([p,q])=>{ if(p===q) return;
      for(let k=Math.ceil(Math.min(p,q));k<=Math.floor(Math.max(p,q));k++) ts.push((k-p)/(q-p)); });
    let lo=1e9; ts.forEach(t=>[t-1e-9,t,t+1e-9].forEach(u=>{ u=Math.max(0,Math.min(1,u)); lo=Math.min(lo,groundY(a[0]+(b[0]-a[0])*u,a[2]+(b[2]-a[2])*u)-(a[1]+(b[1]-a[1])*u)); }));
    return lo; }
  function rim(m){ const I=m.geometry.index.array, E=new Map(); for(let t=0;t<I.length;t+=3) for(let k=0;k<3;k++){ const a=I[t+k], b=I[t+(k+1)%3], key=Math.min(a,b)+"_"+Math.max(a,b); E.set(key,E.has(key)?null:[a,b]); } return [...E.values()].filter(Boolean); }
  const isRim=m=>m.userData.mereLift>0&&iceRims.includes(m), inside=(q,x,z)=>inPolyW(x,z,q.shore)&&!q.isles.some(o=>inPolyW(x,z,o));
  function measure(extra){ const out=[];
    for(const f of DISPLAY.settings){ DISPLAY.factor=f; DISPLAY.flat=false; scaleGround(groundMesh.geometry);
      M_.forEach(m=>{ layMere(m); const P=m.geometry.attributes.position, q=m.userData.mere, v=k=>[P.getX(k)+m.position.x,P.getY(k)+m.position.y+extra,P.getZ(k)+m.position.z], R=rim(m); let lo=1e9, n=0;
        R.forEach(([a,b])=>{ const A=v(a), B=v(b); if(isRim(m)&&(mereSd(q,A[0],A[2])<0||mereSd(q,B[0],B[2])<0)) return; n++; lo=Math.min(lo,edgeLow(A,B)); });
        let all=0, seen=0; if(!isRim(m)){ for(let x=-180;x<180;x+=0.5) for(let z=-155;z<155;z+=0.5) if(Math.abs(x-q.c[0])<70&&Math.abs(z-q.c[1])<70&&inside(q,x,z)){ all++; if(groundY(x,z)<m.position.y) seen++; } }
        out.push({name:q.n+" "+(isRim(m)?"shore ice":"ice"),f,y:m.position.y,n,lo,share:all?seen/all:null,ok:n>20&&lo>0&&(!all||f<4||seen/all>=0.8)}); }); }
    DISPLAY.factor=DISPLAY.defaultFactor; scaleGround(groundMesh.geometry); M_.forEach(layMere); return out; }
  const per={}; M_.forEach(m=>{ const r=per[m.userData.mere.n]=per[m.userData.mere.n]||{ice:0,rim:0}; if(isRim(m)) r.rim++; else if(!m.userData.mereLift&&waterMeshes.includes(m)) r.ice++; });
  const shape=Object.keys(per).sort().join()==="Kobelnitz,Menitz,Satschan"&&Object.values(per).every(r=>r.ice===1&&r.rim===1)&&M_.length===6;
  if(!shape){ console.log("  ! the meres drawn are not three (Satschan, Menitz and the Kobelnitz pond), each one ice and one shore ice: "+JSON.stringify(per)); floatBad++; }
  const R=measure(0);
  R.forEach(r=>{ if(!r.ok) floatBad++; console.log("  mere: "+r.name+" at "+(+r.f.toFixed(2))+"x: level "+r.y.toFixed(3)+", "+r.n+" drawn edges, the nearest "+r.lo.toFixed(4)+" under the drawn ground"+(r.share==null?"":", the ice in sight over "+(100*r.share).toFixed(0)+"% of it")+(r.ok?"  OK":"  WRONG")); });
  if(R.length!==18){ console.log("  ! "+R.length+" mere surfaces checked, want 18 (two meres, the Kobelnitz pond and their shore ice at three factors)"); floatBad++; }
  const C=measure(0.1), nC=C.filter(r=>!(r.lo>0)).length;
  console.log("  mere: the check is not vacuous: lifted a further 0.1, "+nC+" of "+C.length+" surfaces would float (want at least 1)");
  if(!nC){ console.log("  ! the mere check cannot fail: lifted a further 0.1, no surface floats"); floatBad++; }
  groundMesh=null;   /* the rest of the suite reads the model, as before */
}
if(reliefBad||!order.every(x=>x)||!down||bedBad||floatBad||demBad||laserBad||shoreBad) process.exitCode=1;
console.log("  vertical exaggeration (derived): "+G.EXAG.toFixed(1)+"x");

/* --- crop distribution: the field must actually contain all four holdings. Since roadmap step 5 (docs/FINAL_AUDIT.md T-9 (d)) counted on the
   ground's faces as buildFaceFacts samples them (FACE.crop, through world.js's own fieldStrip, the table the ground shader draws per point
   from; on the ground groundGeometry built above), and since the review of b588b37 only on the faces whose class is field (FACE.cover 0,
   COVER_KEYS); until step 5 the field pattern's hash and thresholds were typed again here and sampled on a grid of their own --- */
(function(){
  const counts=[0,0,0,0], C=FACE.crop, K=FACE.cover; let field=0;
  for(let f=0;f<C.length;f++){ if(K[f]!==0) continue; const k=C[f]; if(k>=0&&k<=3){ counts[k]++; field++; } }
  const pct=counts.map(c=>Math.round(100*c/field));
  console.log("crop distribution (stubble/plough/pasture/sowing): "+pct.join("/")+" % of "+field+" field faces");
  if(!field||counts.some(c=>c===0)) { console.log("  ! a crop type never occurs"); process.exitCode=1; }
})();

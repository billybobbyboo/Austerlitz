/* Run the whole battle and check it holds together: continuity, activation,
   event/position agreement, and whether the causal chain is actually legible. */
const fs=require('fs');
require('./tools/fresh.js').regen('world','helpers');   /* roadmap step 1 (docs/FINAL_AUDIT.md T-9): the generated modules read below are regenerated from the live sources first, also when this suite runs on its own */
const M=require('./_world_mod.js');
global.W=M.W; global.height=M.height; global.hAt=M.hAt; global.smoothstep=M.smoothstep;
global.covAt=M.covAt; global.SATS=M.SATS; global.MENI=M.MENI; global.VILLAGES=M.VILLAGES;
M.buildCover(); M.buildGrid();
Object.defineProperty(global,'covWater',{get:()=>M.covWater});
Object.defineProperty(global,'covRoad',{get:()=>M.covRoad});
Object.defineProperty(global,'covMarsh',{get:()=>M.covMarsh});
Object.defineProperty(global,'covPond',{get:()=>M.covPond});   /* January 2027: the Kobelnitz pond, read by wetAt */
eval(fs.readFileSync('data.js','utf8'));
eval(fs.readFileSync('analysis.js','utf8'));
global.leavesOf=function(id,out){out=out||[];const f=FORMATIONS[id];if(f.track)out.push(id);
  if(f.children)f.children.forEach(k=>leavesOf(k,out));return out;};
eval(fs.readFileSync('_clock.js','utf8'));
global.units={}; Object.keys(FORMATIONS).forEach(id=>{ if(FORMATIONS[id].track) units[id]={}; });
global.clock=T_MIN;
eval(fs.readFileSync('_derived.js','utf8'));
eval(fs.readFileSync('_events.js','utf8'));

let errs=[], warns=[];
const STEP=2;

/* ---- 1. continuity and activation across the whole battle ---- */
let lastPhase=-1, prev={}, maxJump={id:null,km:0,t:0};
for(let t=T_MIN;t<=T_MAX;t+=STEP){
  clock=t;
  const ph=phaseAt(t);
  if(ph<lastPhase) errs.push(`phase went backwards at ${fmtClock(t)}`);
  lastPhase=ph;
  Object.keys(units).forEach(id=>{
    const A=anchorList(id);
    const first=A.length?PHASES[A[0].ph].t0:T_MIN;
    const p=(goneAt(id,t)||notYetAt(id,t))?null:posAtClock(id,t);
    if(p && t<first-0.001) errs.push(`${id} is on the field before its first anchor`);
    if(p&&prev[id]){
      const km=Math.hypot(p[0]-prev[id][0],p[1]-prev[id][1])*KM_PER_MAP;
      const kmh=km/(STEP/60);
      const ceil=(SPEED_CEIL[FORMATIONS[id].arm]||5)*1.35;   /* allow for path curvature */
      if(kmh>ceil) errs.push(`${id} moved at ${kmh.toFixed(1)} km/h at ${fmtClock(t)}`);
      if(km>maxJump.km) maxJump={id,km,t};
    }
    prev[id]=p;
  });
}
console.log(`swept ${fmtClock(T_MIN)}-${fmtClock(T_MAX)} at ${STEP}-minute resolution`);
console.log(`  largest single step: ${maxJump.id} ${(maxJump.km*1000).toFixed(0)} m at ${fmtClock(maxJump.t)}`);

/* ---- 2. does the reconstruction put the named formations where the event says? ----
   True distance (KM_PER_MAP comes from geo.js). Default: some named formation within
   1.0 km of the marker at some moment in the event's window (a point event: at its
   time). An event may carry its own tolKm only with a written tolWhy, and never above
   2 km. Events naming no plotted formation are reported, not silently passed. */
const EV_TOL_KM=1.0, EV_TOL_CAP=2.0;
let far=0, excepted=[], unplotted=[], worst={km:0};
EVENTS.forEach(e=>{
  const w=Array.isArray(e.t)?e.t:[e.t,e.t];
  if(e.tolKm!==undefined && !e.tolWhy){ errs.push(`event "${e.id}": tolKm without a written reason`); }
  if(e.tolKm!==undefined && e.tolKm>EV_TOL_CAP){ errs.push(`event "${e.id}": tolerance ${e.tolKm} km exceeds the ${EV_TOL_CAP} km cap`); }
  const tol=e.tolKm!==undefined?Math.min(e.tolKm,EV_TOL_CAP):EV_TOL_KM;
  /* T-6 (docs/FINAL_AUDIT.md): an unknown id fails (it was skipped). The candidates stay the named tracked formations; an aggregate's
     tracked formations stand in only for an event that names no tracked formation (none today), so no event's existing test is
     weakened by extra candidates (the step-1 critic's violation 2) */
  e.forms.filter(f=>!FORMATIONS[f]).forEach(f=>errs.push(`event "${e.id}": names ${f}, which is not a formation`));
  const named=e.forms.filter(f=>FORMATIONS[f]&&FORMATIONS[f].track);
  const cand=named.length?named:[...new Set([].concat(...e.forms.filter(f=>FORMATIONS[f]).map(f=>leavesOf(f,[]))))];
  let best=null;
  for(let t=w[0];t<=w[1];t+=2){ clock=t;
    cand.forEach(fid=>{ const p=posNow(fid); if(!p) return;
      const km=Math.hypot(p[0]-e.p[0],p[1]-e.p[1])*KM_PER_MAP; if(!best||km<best.km) best={km,fid,t}; }); }
  if(!best){ unplotted.push(e.id); return; }
  if(best.km>tol){ errs.push(`event "${e.id}": nearest named formation (${best.fid}) is ${best.km.toFixed(2)} km from its marker (tolerance ${tol} km)`); far++; }
  if(e.tolKm!==undefined) excepted.push(`${e.id} ${best.km.toFixed(2)} km (allowed ${tol}): ${e.tolWhy}`);
  if(e.tolKm===undefined && best.km>worst.km) worst={km:best.km,id:e.id};
});
console.log(`  ${EVENTS.length} events checked against formation positions (true distance, ${EV_TOL_KM} km default): ${far} disagreements`);
console.log(`  worst agreement under the default tolerance: ${worst.id} ${worst.km.toFixed(2)} km`);
excepted.forEach(x=>console.log('  explicit tolerance: '+x));
if(unplotted.length) console.log('  events naming no plotted formation (not tested): '+unplotted.join(', '));

/* ---- 1b. troops are counted once: no side ever has more men on the field than its army ---- */
{ const armyOf=id=>+String(FORMATIONS[id].army.men).replace(/[^\d]/g,'');
  const AL=armyOf('ahq'), FR=armyOf('gqg'); let worst={al:0,fr:0};
  for(let t=T_MIN;t<=T_MAX;t+=10){ worst.al=Math.max(worst.al,sideOnFieldAt('al',t)); worst.fr=Math.max(worst.fr,sideOnFieldAt('fr',t)); }
  let raw=0; Object.keys(FORMATIONS).forEach(id=>{ const f=FORMATIONS[id]; if(f.track&&f.nation!=='fr') raw+=f.strength||0; });
  console.log(`  most men on the field at once: Allied ${worst.al} of ${AL}, French ${worst.fr} of ${FR} (naive sum of tracked Allied strengths would be ${raw})`);
  if(worst.al>AL) errs.push(`Allied men on the field (${worst.al}) exceed the Allied army (${AL}): a parent is being counted with its children`);
  if(worst.fr>FR) errs.push(`French men on the field (${worst.fr}) exceed the French army (${FR}): a parent is being counted with its children`); }

/* ---- 2b. the tour quotes derived plateau figures: they must be the live figures ---- */
{ const stop=TOUR.find(x=>/plateau outline/.test(x.x)); const nums=(stop.x.match(/about ([\d,]+)/g)||[]).map(m=>+m.replace(/[^\d]/g,''));
  clock=240; const dawn=plateauStrength('al'); let low=1e9; for(let t=240;t<=525;t+=5){ clock=t; low=Math.min(low,plateauStrength('al')); }
  const ok=nums.length===2 && Math.abs(nums[0]-dawn)<=600 && Math.abs(nums[1]-low)<=600;
  console.log(`  tour stop 4 quotes ${nums.join(' and ')}; live figures ${dawn} at 04:00 and ${low} before the attack: ${ok?'agree':'DISAGREE'}`);
  if(!ok) errs.push('tour stop 4 quotes plateau figures that no longer match the live computation'); }

/* ---- 3. acts must cover every phase, contiguously and in order ---- */
let seen=[];
ACTS.forEach(a=>{ a.phases.forEach(p=>seen.push(p)); });
seen.sort((x,y)=>x-y);
for(let i=0;i<PHASES.length;i++) if(seen[i]!==i) errs.push(`acts do not cover phase ${i} contiguously`);

/* ---- 4. the causal chain: does the story show in the numbers? ---- */
console.log("\n-- the mechanism, read off the reconstruction --");
const marks=[[240,"04:00 deployment"],[420,"07:00 Telnitz"],[480,"08:00 Sokolnitz"],
             [525,"08:45 Soult attacks"],[570,"09:30"],[660,"11:00 Pratzeberg held"],
             [720,"12:00"],[840,"14:00 the wheel"],[960,"16:00"]];
let series=[];
marks.forEach(([t,lbl])=>{
  clock=t;
  const al=plateauStrength("al"), fr=plateauStrength("fr"), cut=centreSeparation();
  series.push({t,al,fr,cut});
  console.log(`  ${lbl.padEnd(22)} on the heights: Allied ${String(al).padStart(6)}  French ${String(fr).padStart(6)}  ${cut?"ARMY CUT":""}`);
});
const start=series[0].al, low=Math.min(...series.slice(0,4).map(s=>s.al));
if(!(low<start*0.55)) errs.push("the Allied centre never visibly empties before Soult attacks");
/* roadmap step 4b (question 176): the II and III Columns march at the disposition's seven, and the centre still empties before Soult
   attacks (above); and, as Thiébault has it at half past eight (1894, t. III, p. 504, reading thiebault3_1894.p504.half-past-eight),
   the 4th Column is still on the heights then. Thiébault has Kamensky's brigade there too; the map has it march at the rear of the II
   Column off the plateau (kamensky@2, from 08:00) and turn back up from 09:15, once the French are up (kamensky@3; in the 08:45 phase, a
   named conflict, until 26 December 2026), so it is not asserted here */
clock=510;
["milo","kollo"].forEach(id=>{ const p=posNow(id); if(!(p&&onPlateau(p))) errs.push(id+" is not on the plateau at 08:30, where Thiébault has the 4th Column still entire"); });
/* 24 December 2026, on what GitHub's visual check found: a formation whose own text puts it at the foot of the heights stands off them, or the
   derived reading ("on the heights: Allied") counts men the sources have down in the valley (kamensky@6, @7 since 29 December 2026, stood 1.4 m inside the outline) */
{ const foot=[]; Object.keys(units).forEach(id=>{ const T=FORMATIONS[id].track; Object.keys(T).forEach(k=>{ const a=T[k]; if(!a.p||!/\bfoot of the (heights|hill)\b/i.test(a.act||"")) return;
    foot.push(id+"@"+k); if(onPlateau(a.p)) errs.push(id+"@"+k+": its text has it at the foot of the heights, its point ["+a.p+"] is on them (PLATEAU_POLY)"); }); });
  ["ahq@6","kamensky@7"].forEach(k=>{ if(!foot.includes(k)) errs.push("the foot of the heights: "+k+" not read (the rule covers less than it should)"); });
  console.log("positions whose own text has them at the foot of the heights: "+foot.join(", ")); }
const frLate=series.find(s=>s.t===660);
if(!(frLate&&frLate.fr>4000)) errs.push("the French never hold the plateau in strength");
clock=T_MIN;
const early=Object.keys(units).filter(id=>posNow(id));
clock=900;
const late=Object.keys(units).filter(id=>posNow(id));
console.log(`\nformations on the field at 04:00: ${early.length}, at 15:00: ${late.length}`);
["kamensky","heightguns"].forEach(id=>{
  clock=T_MIN; const a=!!posNow(id);
  clock=900;   const b=!!posNow(id);
  if(a) errs.push(`${id} is present at 04:00 but should not appear until later`);
  if(!b&&id==="heightguns") errs.push(`${id} never appears`);
});
clock=240;
if(centreSeparation()) errs.push("the army is reported cut in two before the battle begins");
/* question 196 (b), roadmap step 4b part B: a formation waiting at an anchor for its next leg to begin is graded by that anchor, not by the
   phase it waits in (confAt). Pinned: gqg at the Zuran point from 11:15 until gqg@6's departure at 11:20 (12:00 until 27 December 2026), its anchor gqg@0 graded B (phase 6
   is A); friant at the Goldbach (friant@1, B) at 09:00 before the leg to the retaking; kienmayer's minute at 14:30; and the rule itself for
   every leaf formation at every ten minutes of the day */
eval(fs.readFileSync('_state.js','utf8'));
/* the headquarters' two later pins: 700 and 719 until its departure moved to 11:20 (27 December 2026, #132); the owner's word for it as it stands, 31 December 2026 (CHANGELOG.md, the release audit) */
{ const pin=[["gqg",675,"B"],["gqg",677,"B"],["gqg",679,"B"],["friant",540,"B"],["kienmayer",870,"C"]];   /* kienmayer@7 B until the final audits' Stage 4 (CL-HIS-08: its point this map's, C) */
  pin.forEach(([id,t,g])=>{ const c=confAt(id,t); if(!c||c.cf!==g||c.interp) errs.push("196: "+id+" at "+t+" graded "+JSON.stringify(c)+", want "+g+" at its anchor"); });
  let nW=0; Object.keys(FORMATIONS).filter(id=>FORMATIONS[id].track).forEach(id=>{ for(let t=T_MIN;t<=T_MAX;t+=10){ const L=legAt(id,t);
    if(L&&L.b&&L.u<=0){ nW++; const sa=stateAt(id,L.a.ph), c=confAt(id,t); if(!c||c.cf!==sa.cf||c.interp) errs.push("196: "+id+" waiting at "+t+" graded "+JSON.stringify(c)+", its anchor's "+sa.cf); } } });
  if(!nW) errs.push("196: no formation waits at an anchor in the day (the rule is untested)");
  console.log("question 196: a waiting formation graded by its anchor ("+pin.length+" pins; the rule held at "+nW+" waiting samples)"); }

/* ---- the final audits' Stage 4, WP-03 (docs/ROADMAP_FINAL_AUDIT.md; CL-HIS-04, -05, -10): three rules the movement audit (auditMovement:
   rate, ponds and marsh) does not test ----
   (a) Owner decision 285 (a), CL-HIS-05: an undated leg from an anchor whose status is offensive into one whose status is a retreat declares a
       hold (data.js hold:true), or a dated departure at or after its phase start, so that the formation holds at its attack place and retreats
       under the retreat's own status; and, read off the model every minute, no formation moves on a leg into a retreat-status anchor while the
       status it is shown with is offensive.
   (b) CL-HIS-04, CL-HIS-10: two opposing formations' drawn centres come within 0.5 km only inside a recorded fight (MELEE: the pair, a window,
       and the statements that record the contact, each a live narrative statement of tools/step4/statements.js); an entry no sample uses fails,
       so the register cannot outlive the drawing.
   (c) CL-HIS-10: no leg crosses the drawn Litava more than 0.5 km from a village on its bank or a drawn road (LITAVA_OK names an exception with
       its reason; none), and no anchor stands within 30 m of its line away from such a village. */
const MELEE=[
 {a:"legrand",b:"lang",from:"07:50",to:"08:55",refs:['FORMATIONS.legrand.track["2"].act','FORMATIONS.lang.track["2"].act'],why:"the fight for Sokolnitz village: Legrand's battalions in it, Langeron's column storming it"},
 {a:"friant",b:"lang",from:"10:00",to:"11:45",refs:['FORMATIONS.friant.track["5"].act','FORMATIONS.lang.track["2"].act'],why:"Lochet's and Kister's brigades take and retake Sokolnitz against Langeron's column"},
 /* to 11:15 until 29 December 2026: Langeron has Kamensky hold the heights until past noon (#136), and the drawing needs it until 12:50; the owner's word for it as it stands, 31 December 2026 (CHANGELOG.md, the release audit) */
 {a:"sthilaire",b:"kamensky",from:"09:10",to:"12:55",refs:['FORMATIONS.sthilaire.track["4"].act','FORMATIONS.kamensky.track["4"].act','FORMATIONS.kamensky.track["5"].act'],why:"the fight for the Pratzeberg's crest: Saint-Hilaire fights off Kamensky's brigade"},
 {a:"sthilaire",b:"kollo",from:"10:05",to:"10:30",refs:['FORMATIONS.kollo.track["4"].act','FORMATIONS.sthilaire.track["4"].act'],why:"Jurczek's Austrians attack the summit Saint-Hilaire holds"},
 {a:"nansouty",b:"lich",from:"10:40",to:"11:30",refs:['FORMATIONS.lich.track["5"].act','PHASES[#5].lede'],why:"the cavalry collision: Liechtenstein's charge met by Nansouty's cuirassiers, and his repulse"},
 {a:"dhautpoul",b:"lich",from:"11:00",to:"11:20",refs:['PHASES[#5].lede'],why:"Murat answers Liechtenstein's and Uvarov's charge with Nansouty's and d'Hautpoul's cuirassiers"},
 {a:"suchet",b:"bag",from:"11:15",to:"11:45",refs:['PHASES[#5].lede','FORMATIONS.bag.track["6"].act'],why:"Bagration falls back fighting; his line broken by Caffarelli's, Suchet's and d'Hautpoul's attacks"},
 {a:"rivaud",b:"rg_cav",from:"12:20",to:"12:45",refs:['FORMATIONS.rivaud.track["6"].act','PHASES[#6].lede'],why:"near Blasowitz the Russian Guard runs into Rivaud's skirmishers"},
 {a:"rivaud",b:"rg_inf",from:"12:30",to:"12:45",refs:['FORMATIONS.rivaud.track["6"].act','PHASES[#6].lede'],why:"near Blasowitz the Russian Guard runs into Rivaud's skirmishers"}];   /* a tenth, Vandamme and Langeron at dusk, went on 24 December 2026 with lang@9's place beside French-held Augezd */
const LITAVA_OK=[];
{ const OFF={attacking:1,charging:1,counterattack:1,advancing:1,pursuing:1}, BACK={repulsed:1,withdrawing:1,retreating:1,broken:1};
  const ids=Object.keys(units), stOf=(id,ph)=>stateAt(id,ph).st;
  /* (a) */
  let nLegs=0, nRun=0; const moving={};
  ids.forEach(id=>{ const A=anchorList(id); A.forEach((b,i)=>{ const a=A[i-1]; if(!a||!b.w||a.p===null||b.p===null) return;
    if(OFF[stOf(id,a.ph)]&&BACK[stOf(id,b.ph)]){ nLegs++; const tm=b.tm||{}, dep=tm.dep==null?null:(Array.isArray(tm.dep)?tm.dep[0]:tm.dep);
      if(!b.hold&&!(dep!==null&&dep>=PHASES[b.ph].t0)) errs.push("285: "+id+"@"+b.ph+": a leg from "+stOf(id,a.ph)+" into "+stOf(id,b.ph)+" declares no hold (it walks away under the offensive status)"); } }); });
  for(let t=T_MIN;t<=T_MAX;t++){ clock=t; const ph=phaseAt(t);
    ids.forEach(id=>{ const L=legAt(id,t); if(!L||!L.b||!(L.u>0&&L.u<1)) return;
      if(BACK[stOf(id,L.b.ph)]&&OFF[stOf(id,ph)]){ nRun++; if(!moving[id]) moving[id]={t,st:stOf(id,ph)}; } }); }
  Object.keys(moving).forEach(id=>errs.push("285: "+id+" moves on a leg into a retreat from "+fmtClock(moving[id].t)+" while shown "+STATUS[moving[id].st].label));
  /* (b) */
  const S=require('./tools/step4/statements.js').statements('.'), refs=new Set(S.map(x=>x.ref)), hm=x=>{ const m=/^(\d\d):(\d\d)$/.exec(x); return m?+m[1]*60+ +m[2]:NaN; };
  MELEE.forEach((m,i)=>{ const at="MELEE["+i+"] "+m.a+" x "+m.b;
    if(!FORMATIONS[m.a]||!FORMATIONS[m.b]||(FORMATIONS[m.a].nation==="fr")===(FORMATIONS[m.b].nation==="fr")) errs.push(at+": not two opposing formations");
    if(!(hm(m.from)<=hm(m.to))) errs.push(at+": a bad window "+m.from+"-"+m.to);
    if(!m.why) errs.push(at+": no reason");
    if(!Array.isArray(m.refs)||!m.refs.length) errs.push(at+": records no contact (no statement)");
    else m.refs.forEach(r=>{ if(!refs.has(r)) errs.push(at+": "+r+" is not a live narrative statement"); }); m.used=0; });
  const tracked=ids.filter(id=>FORMATIONS[id].arm!=="hq"), fr=tracked.filter(i=>FORMATIONS[i].nation==="fr"), al=tracked.filter(i=>FORMATIONS[i].nation!=="fr");
  const near={}; let nNear=0;
  for(let t=T_MIN;t<=T_MAX;t++){ clock=t; const P={}; tracked.forEach(i=>P[i]=posNow(i));
    fr.forEach(a=>{ if(!P[a]) return; al.forEach(b=>{ if(!P[b]) return; const km=Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1])*KM_PER_MAP; if(km>=0.5) return; nNear++;
      const m=MELEE.find(x=>((x.a===a&&x.b===b)||(x.a===b&&x.b===a))&&t>=hm(x.from)&&t<=hm(x.to));
      if(m){ m.used++; return; }
      const k=a+" x "+b; if(!near[k]) near[k]={t0:t,t1:t,km}; else { near[k].t1=t; near[k].km=Math.min(near[k].km,km); } }); }); }
  Object.keys(near).forEach(k=>errs.push("opposing formations "+k+" within 0.5 km outside a recorded fight: "+fmtClock(near[k].t0)+"-"+fmtClock(near[k].t1)+", "+Math.round(near[k].km*1000)+" m at the least (MELEE)"));
  MELEE.forEach((m,i)=>{ if(!m.used) errs.push("MELEE["+i+"] "+m.a+" x "+m.b+" "+m.from+"-"+m.to+": no sample within 0.5 km uses it (remove it)"); });
  /* (c) the drawn Litava in map units (W is a uniform scale and shift) */
  const w0=W(0,0), w1=W(1,0), k=1/(w1[0]-w0[0]), toMap=q=>[(q[0]-w0[0])*k,(q[1]-w0[1])*k];
  const LIT=M.LITAVA.map(toMap), segX=(p,q,r,s)=>{ const d=(q[0]-p[0])*(s[1]-r[1])-(q[1]-p[1])*(s[0]-r[0]); if(Math.abs(d)<1e-12) return null;
    const u=((r[0]-p[0])*(s[1]-r[1])-(r[1]-p[1])*(s[0]-r[0]))/d, v=((r[0]-p[0])*(q[1]-p[1])-(r[1]-p[1])*(q[0]-p[0]))/d;
    return u>=0&&u<=1&&v>=0&&v<=1?[p[0]+u*(q[0]-p[0]),p[1]+u*(q[1]-p[1])]:null; };
  const dSeg=(x,p,q)=>{ const vx=q[0]-p[0], vy=q[1]-p[1], t=Math.max(0,Math.min(1,((x[0]-p[0])*vx+(x[1]-p[1])*vy)/(vx*vx+vy*vy||1))); return Math.hypot(x[0]-p[0]-t*vx,x[1]-p[1]-t*vy); };
  const dLine=(x,L)=>{ let d=1e9; for(let i=1;i<L.length;i++) d=Math.min(d,dSeg(x,L[i-1],L[i])); return d; };
  const banks=M.VILLAGES.filter(v=>dLine([v[1],v[2]],LIT)*KM_PER_MAP<0.5), atBank=x=>banks.some(v=>Math.hypot(x[0]-v[1],x[1]-v[2])*KM_PER_MAP<0.5),
        onRoad=x=>M.ROADS.some(r=>dLine(x,r.p)*KM_PER_MAP<0.15);
  let nX=0;
  ids.forEach(id=>{ const A=anchorList(id); A.forEach((b,i)=>{ const a=A[i-1]; if(!a||a.p===null||b.p===null) return; const P=legPath(a,b).pts;
    for(let j=1;j<P.length;j++) for(let q=1;q<LIT.length;q++){ const x=segX(P[j-1],P[j],LIT[q-1],LIT[q]); if(!x) continue; nX++;
      if(atBank(x)||onRoad(x)||LITAVA_OK.some(o=>o.leg===id+"@"+b.ph)) continue;
      errs.push("Litava: "+id+"@"+b.ph+" crosses the drawn river at ["+x.map(v=>v.toFixed(1))+"], "+Math.round(Math.min(...banks.map(v=>Math.hypot(x[0]-v[1],x[1]-v[2])))*KM_PER_MAP*1000)+" m from a village on its bank, on no road (LITAVA_OK)"); } });
    A.forEach(b=>{ if(b.p===null||FORMATIONS[id].arm==="hq") return; if(dLine(b.p,LIT)*KM_PER_MAP<0.03&&!atBank(b.p)) errs.push("Litava: "+id+"@"+b.ph+" stands "+Math.round(dLine(b.p,LIT)*KM_PER_MAP*1000)+" m from the drawn river's line, at no village"); }); });
  /* (d) CL-HIS-11: Sokolnitz village is drawn held as its place records it ("Defended by Legrand, then Friant", FEATURES[#sokolnitz]; the
     readings of docs/step4-evidence/readings.md S7.55-S7.64): from phase 2 to the wheel one of the two divisions stands within 0.6 km of the
     village's point at every quarter hour (until this stage none of either side within 0.79 km from 09:00 to 13:15) */
  { const sk=FEATURES.find(f=>f.id==="sokolnitz"), out=[];
    if(!sk||!/Legrand, then Friant/.test(JSON.stringify(sk))) errs.push("CL-HIS-11: Sokolnitz's place no longer records its defenders; review this rule");
    /* "Legrand, then Friant": Legrand through phases 2 to 4, Friant (up from Telnitz, Davout's reports) from phase 5 to the wheel */
    [["legrand",PHASES[2].t0,PHASES[5].t0-1],["friant",PHASES[5].t0,PHASES[7].t0]].forEach(([id,t0,t1])=>{ let worst=0, at=null;
      for(let t=t0;t<=t1;t+=15){ clock=t; const p=posNow(id), d=p?Math.hypot(p[0]-sk.p[0],p[1]-sk.p[1])*KM_PER_MAP:9; if(d>worst){ worst=d; at=t; } }
      out.push(id+" within "+worst.toFixed(2)+" km "+fmtClock(t0)+"-"+fmtClock(t1));
      if(worst>0.6) errs.push("CL-HIS-11: Sokolnitz village drawn without "+id+" within 0.6 km at "+fmtClock(at)+" ("+worst.toFixed(2)+" km)"); });
    console.log("CL-HIS-11: Sokolnitz village held as its place records it: "+out.join("; ")); }
  console.log("WP-03 (the final audits' Stage 4): "+nLegs+" legs from an offensive status into a retreat, each held (decision 285 (a)); "+nRun+" minutes moving into a retreat under an offensive status; "+
    nNear+" opposing pair-minutes within 0.5 km, "+MELEE.length+" recorded fights; "+nX+" Litava crossings of legs, "+banks.map(v=>v[0]).join(", ")+" on its bank"); }

const cutEver=series.some(s=>s.cut);
if(!cutEver) warns.push("the derived reading never reports the Allied army as cut in two");

/* T-3 (docs/FINAL_AUDIT.md): a warning is an error unless it is acknowledged here by its exact text, with the reason it stands and where
   that is recorded ({w, why, see}); an acknowledged warning that is no longer raised is an error too, until its entry is removed. None
   today. */
const KNOWN_WARN=[];
{ const uw=[...new Set(warns)];
  uw.filter(w=>!KNOWN_WARN.some(k=>k.w===w)).forEach(w=>errs.push("warning not acknowledged in KNOWN_WARN: "+w));
  KNOWN_WARN.filter(k=>!uw.includes(k.w)).forEach(k=>errs.push("acknowledged warning no longer raised (remove it from KNOWN_WARN): "+k.w));
  KNOWN_WARN.forEach(k=>{ if(!k.why||!k.see) errs.push("KNOWN_WARN entry without its reason or its record: "+k.w); }); }

const uniq=[...new Set(errs)];
console.log("\nERRORS:",errs.length,uniq.length<errs.length?"("+uniq.length+" distinct)":"");
uniq.slice(0,40).forEach(e=>console.log("  ! "+e));
console.log("warnings:",warns.length,"("+KNOWN_WARN.length+" acknowledged)");
warns.forEach(w=>{ const k=KNOWN_WARN.find(x=>x.w===w); console.log("  ~ "+w+(k?"  [acknowledged: "+k.why+"]":"")); });
process.exitCode=errs.length?1:0;

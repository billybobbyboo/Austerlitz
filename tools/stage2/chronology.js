#!/usr/bin/env node
/* Stage 2 Part A, section M: the chronology audit. Reads the live data; changes nothing.
   node tools/stage2/chronology.js [--md out.md] [--json out.json] [--evidence] [--times] [--check] [--locate [--write]]
   --locate REVIEW's evidence column against the live lines of its cites (roadmap step 5; at the end of this file); --write rewrites it;
   --times  every explicit anchor time (tm, owner decisions 40-41): window, grade, basis, and each evidence quote resolved
            to its current file:line;
   --check  the regression (npm run check:chronology; since roadmap step 1, finding D-1 of docs/FINAL_AUDIT.md). It reads the
            live text, not only the hand-typed table, and exits 1 on any of these:
     verdicts  a move with a timed statement early or late (REVIEW, judged against the live engine window), other than the
               unresolved conflicts named in CONFLICTS (decision 42), each of which must be an anchor;
     times     an explicit anchor time without evidence, grade or basis, or quoting text that is not in the sources (--times);
     L1  a timed string literal or comment of data.js or analysis.js that the extractor below does not read and that no class of
         EXCLUDED_PATHS covers (an acorn inventory, by path); a class that covers nothing; an inventory path whose literal is not
         the model's value there;
     L2  a timed statement (one statement and one of its times) that no REVIEW row cites (REVIEW_CITES) and ALLOW_TIMED does
         not name; an ALLOW_TIMED entry that a row also cites;
     L3  a cite or an ALLOW_TIMED entry that does not resolve to exactly one live statement still carrying that time: a retimed
         sentence, a moved or renamed source (a new path, phase or id), or a free-text ref reworded within the beginning its
         cite names, fails here until its row (or its entry) is reviewed; a reword that keeps the time and the cited beginning
         was not detected until roadmap step 5 (the ledger was by ref and time alone): L9 now holds the text;
     L4  a REVIEW row with a kind whose text times (from, and to when set) are not times of the statements it cites; (L4b) a
         cite outside its row's text times;
     L5  a REVIEW or REVIEW_CITES key that is not a movement anchor, or a row of one table missing from the other;
     L6  a phase whose clock string is not its t0 - t1;
     (L7, the themes' and tour stops' moments and the one stop that keeps its own clock, is test.js's: not repeated here;)
     L8  a named conflict whose row does not cite SOURCE_NOTE's open question at its own time (the conflict stays disclosed);
     L9  (roadmap step 5, the step-1 hand-on) a cite or an ALLOW_TIMED entry whose statement's text is not the text it was reviewed
         against: tools/stage2/chronology-text.json keeps, for each, a hash of its statement's whole text; a reword fails here until
         the row (or the entry) is reviewed again and the file regenerated (--rehash --write); an entry for a cite no longer made fails;
     D1  a derived arrival other than at the tactical rate (a design value, unsourced), at the ceiling (flagged, and named in
         CEILING_FLAGGED) or at its own moveMin (named in MOVEMIN_DERIVED); a named leg whose arrival has another rule;
     F1  the dated legs forced to 80% of their ceiling or more by a following default not exactly FORCED_DATED;
     F2  a leg at 80% of its ceiling or more named in none of CEILING_FLAGGED, FORCED_DATED and NEAR_CEILING, or a
         NEAR_CEILING leg no longer there (80% is section M.13's line);
     M1  any finding of the movement audit (app.js auditMovement: a leg over its arm's ceiling, a crossing of open water or of
         the marshy bottom, an explicit time out of order or outside the day), run here on world.js's cover.

   The statements (the extractor; since step 1 one statement per string, each with a stable reference, "ref"):
     timeline <ph>: <text>       PHASES[].events, timed by the label (and by any time in the line's text)
     lede <ph> | phase <ph> title|label
     event <id> | event <id> n|why|dispute   EVENTS[]: t (the event's window), its name's, its reason's and its dispute's times (tolWhy
                                 excluded; dispute since roadmap step 2, decision 125 (a))
     formation <id> name|commander|staff|role|note|strengthNote|mixedNote
     anchor <id>@<ph> act|obj   the anchors' texts (tm, the engine's own timing input, is --times's and the movement audit's)
     chapter <id> text|n | tour <k> x|n | act <id> n|line
     feature <id> name|sub|story|why <i>|fact <label>
     command <sd>@<ph>: <text>   the Command tab's knowledge rows
     plan <path> | source-note <path>   every string of PLANS and SOURCE_NOTE
     comment data.js: <text>     comments in data.js
   Times in text: "08:45", "13:00-14:00", "after 11:00", "a quarter to nine", "seven o'clock", and since step 1 "noon" or
   "midday" (12:00). A chapter's or a stop's clock (its moment's, app.js momentOf) is kept as a weak statement for --evidence only.
   A cite is "<ref, or its beginning past the ': '> @HH:MM[-HH:MM][+]" ("+": "after"). REVIEW's evidence column (file:line;
   since roadmap step 5 regenerated from REVIEW_CITES by --locate --write) is a reader's aid; REVIEW_CITES is the live link.

   For every anchor (a track entry with a position) of every formation:
   - the engine's movement window: legWindow(previous anchor, anchor) (app.js), i.e. from the previous anchor's phase start
     (or moveMin before the anchor's phase start) to the anchor's phase start, PHASES[ph].t0, when the anchor is reached;
     since the chronology data task an anchor may carry its own time (tm.at, tm.dep), and legWindow returns the real window;
   - REVIEW below records, by hand, what the timed statements it cites date for this anchor's move (its kind and text
     times); the verdict is computed against the live window.
   Verdicts: consistent (the text's time falls in the engine's window, +-15 min); early (the engine arrives before the text
   says the movement or action happens; size = text time - arrival); late (the engine is still moving after the text says it
   arrived); undetermined (no timed statement about this action). Sizes in minutes. */
const {load}=require("./model.js"), fs=require("fs"), path=require("path"), acorn=require("acorn");
const MODEL_EXTRA=["wetAt","nearSettlement","crossingProblem","auditMovement","fmtClock","momentOf","evWindow","SPEED_CEIL"];
const X=load(MODEL_EXTRA), F=X.FORMATIONS, P=X.PHASES;
const ROOT=path.resolve(__dirname,"..","..");
const SRC={}; ["data.js","analysis.js","app.js"].forEach(f=>SRC[f]=fs.readFileSync(path.join(ROOT,f),"utf8").split("\n"));
function lineOf(text,files){ const raw=String(text).slice(0,60), esc=JSON.stringify(String(text)).slice(1,61);
  for(const f of files||["data.js","analysis.js"]){ const i=SRC[f].findIndex(l=>l.includes(raw)||l.includes(esc)); if(i>=0) return f+":"+(i+1); } return "?"; }
const hm=t=>{ const h=Math.floor(t/60), m=Math.round(t%60); return (h<10?"0":"")+h+":"+(m<10?"0":"")+m; };
const leavesIn=M=>id=>M.leavesOf(id,[]);
/* names a text can use for a formation (leaf ids); aggregates resolve to their tracked leaves */
const NAMES=[
 ["Napoleon",["gqg"]],["Emperor",["gqg"]],["Berthier",["gqg"]],
 ["Saint-Hilaire",["sthilaire"]],["St-Hilaire",["sthilaire"]],["Thiébault",["sthilaire"]],["10e Légère",["sthilaire"]],["Morand",["sthilaire"]],
 ["Vandamme",["vandamme"]],["4th Line",["vandamme"]],["Legrand",["legrand"]],["Levasseur",["legrand"]],
 ["Friant",["friant"]],["Heudelet",["friant"]],["Bourcier",["bourcier"]],["Davout",["friant","bourcier"]],
 ["Soult",["sthilaire","vandamme"]],["Caffarelli",["caffarelli"]],["Suchet",["suchet"]],["Lannes",["caffarelli","suchet"]],
 ["Santon",["santon"]],["Claparède",["santon"]],["Kellermann",["kellermann"]],["Nansouty",["nansouty"]],["d'Hautpoul",["dhautpoul"]],
 ["Walther",["walther"]],["Murat",["kellermann","nansouty","dhautpoul","walther"]],["Rivaud",["rivaud"]],["Drouet",["drouet"]],
 ["Bernadotte",["rivaud","drouet"]],["Bessières",["guard_cav"]],["Rapp",["guard_cav"]],["French Guard",["guard_inf","guard_cav"]],
 ["Oudinot",["c_gren"]],["grenadiers",["c_gren"]],["Grenadier",["c_gren"]],
 ["Kutuzov",["ahq"]],["the Tsar",["ahq"]],["emperors",["ahq"]],["Weyrother",["ahq"]],["Buxhowden",["buxhowden"]],
 ["Kienmayer",["kienmayer"]],["Dokhturov",["dok"]],["I Column",["dok"]],["1st Column",["dok"]],["First Column",["dok"]],
 ["Langeron",["lang"]],["II Column",["lang"]],["Second Column",["lang"]],["Kamensky",["kamensky"]],
 ["Przybyszewski",["prz"]],["III Column",["prz"]],["Third Column",["prz"]],
 ["4th Column",["milo","kollo"]],["IV Column",["milo","kollo"]],["Fourth Column",["milo","kollo"]],["Miloradovich",["milo"]],
 ["Kollowrat",["kollo"]],["Jurczek",["kollo"]],["Rottermund",["kollo"]],
 ["Liechtenstein",["lich"]],["Fifth Column",["lich"]],["Uvarov",["lich"]],["Bagration",["bag"]],
 ["Russian Guard",["rg_inf","rg_cav"]],["Russian Imperial Guard",["rg_inf","rg_cav"]],["Constantine",["rg_inf","rg_cav"]],["Chevalier Guard",["rg_cav"]],
 ["Guard cavalry",["rg_cav"]]
];
function namesIn(text){ const s=new Set(); NAMES.forEach(([k,ids])=>{ if(new RegExp("(^|[^A-Za-z])"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[^A-Za-z])").test(text)) ids.forEach(i=>s.add(i)); }); return s; }
/* times in free text: "08:45", "13:00-14:00", "about 08:30-09:00", "a quarter to nine", "seven o'clock", "after 11:00", "noon" */
const WORD={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12};
const hr=h=>h<4?h+12:h;   /* the day runs 04:00-18:00 */
function timesIn(text){
  const out=[]; let m; const t=String(text);
  const reI=/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/g; while((m=reI.exec(t))) out.push({a:+m[1]*60+ +m[2],b:+m[3]*60+ +m[4]});
  const stripped=t.replace(reI," ");
  const reP=/(after\s+)?(\d{1,2}):(\d{2})/g; while((m=reP.exec(stripped))){ const v=+m[2]*60+ +m[3]; out.push(m[1]?{a:v,b:null,after:true}:{a:v,b:v}); }
  const reQ=/(a quarter to|quarter to|a quarter past|quarter past|half past)\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)/gi;
  while((m=reQ.exec(t))){ const h=hr(WORD[m[2].toLowerCase()]), k=m[1].toLowerCase(); const v=/to/.test(k)?h*60-15:/half/.test(k)?h*60+30:h*60+15; out.push({a:v,b:v,words:m[0]}); }
  const reO=/(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) o'clock/gi; while((m=reO.exec(t))){ const v=hr(WORD[m[1].toLowerCase()])*60; out.push({a:v,b:v,words:m[0]}); }
  const reN=/\b(noon|midday)\b/gi; while((m=reN.exec(t))) out.push({a:720,b:720,words:m[0]});   /* since step 1 (D-1) */
  return out.filter(x=>x.a>=180&&x.a<=1140);
}
const tstr=s=>hm(s.a)+(s.b!=null&&s.b!==s.a?"-"+hm(s.b):"")+(s.after?"+":"");
const norm=t=>String(t).replace(/\s+/g," ").trim();
const short=(t,n)=>{ t=norm(t); n=n||72; return t.length>n?t.slice(0,n-1)+"…":t; };

/* ---- the inventory (rule L1): every string literal and comment of data.js and analysis.js, by its path in the model
   (PHASES.6.events.2.0, FORMATIONS.gqg.track.6.act; a comment "(comment) data.js:517") and its line ---- */
let INV_CACHE=null;
function inventory(){
  if(INV_CACHE) return INV_CACHE;
  const items=[], lines=new Map();
  ["data.js","analysis.js"].forEach(f=>{
    const src=SRC[f].join("\n"), cm=[];
    const ast=acorn.parse(src,{ecmaVersion:2020,locations:true,onComment:cm});
    (function walk(n,keys){
      if(!n||typeof n!=="object") return;
      if(Array.isArray(n)){ n.forEach(x=>walk(x,keys)); return; }
      const k=keys.join(".");
      if(n.type&&keys.length&&!lines.has(k)) lines.set(k,f+":"+n.loc.start.line);
      if(n.type==="Literal"){ if(typeof n.value==="string") items.push({path:k,f,line:n.loc.start.line,where:f+":"+n.loc.start.line,value:n.value}); return; }
      if(n.type==="ArrayExpression"){ n.elements.forEach((x,i)=>walk(x,keys.concat(i))); return; }
      if(n.type==="ObjectExpression"){ n.properties.forEach(p=>walk(p.value,keys.concat(p.key.type==="Identifier"?p.key.name:p.key.value))); return; }
      if(n.type==="VariableDeclarator"){ walk(n.init,[n.id.name]); return; }
      for(const q in n){ if(q==="loc") continue; const v=n[q]; if(v&&typeof v==="object") walk(v,keys); }
    })(ast,[]);
    cm.forEach(c=>items.push({path:"(comment) "+f+":"+c.loc.start.line,f,line:c.loc.start.line,where:f+":"+c.loc.start.line,value:c.value,comment:true}));
  });
  INV_CACHE={items,lines};
  return INV_CACHE;
}
/* ---- the statements (the extractor, v2 since step 1) ---- */
function extract(M){
  const S=[], refUnit=new Map(), INV=inventory(), leaves=leavesIn(M);
  const whereOf=p=>INV.lines.get(p)||"?";
  /* one statement per string; a ref already taken by another string gets " #2", " #3" */
  function refFor(ref,unit){ let r=ref, n=1; while(refUnit.has(r)&&refUnit.get(r)!==unit) r=ref+" #"+(++n); refUnit.set(r,unit); return r; }
  function add(ref,unit,p,text,times,forms,extra){ if(!times.length) return; const r=refFor(ref,unit);
    times.forEach(t=>S.push(Object.assign({ref:r,src:r,path:p,where:p&&p[0]==="("?p.slice(10):whereOf(p),text:String(text),a:t.a,b:t.b,after:!!t.after,forms:[...forms]},extra||{}))); }
  const str=(o,k)=>typeof o[k]==="string"?o[k]:null;
  M.PHASES.forEach((ph,i)=>{
    (ph.events||[]).forEach(([lab,txt],j)=>{ const u="PHASES."+i+".events."+j, ref="timeline "+i+": "+norm(txt), f=namesIn(txt);
      const m=/^(after\s+)?(\d{1,2}):(\d{2})(?:\s*[-–]\s*(\d{1,2}):(\d{2}))?/.exec(String(lab).replace(/^c\.\s*/,""));
      let tt=timesIn(lab); if(m){ const a=+m[2]*60+ +m[3]; tt=[m[1]?{a,b:null,after:true}:{a,b:m[4]?+m[4]*60+ +m[5]:a}]; }
      add(ref,u,u+".0",lab+" "+txt,tt,f); add(ref,u,u+".1",lab+" "+txt,timesIn(txt),f); });
    if(str(ph,"lede")) add("lede "+i,"PHASES."+i+".lede","PHASES."+i+".lede",ph.lede,timesIn(ph.lede),namesIn(ph.lede));
    ["title","label"].forEach(k=>{ if(str(ph,k)) add("phase "+i+" "+k,"PHASES."+i+"."+k,"PHASES."+i+"."+k,ph[k],timesIn(ph[k]),namesIn(ph[k])); });
  });
  M.EVENTS.forEach((e,i)=>{ const f=new Set((e.forms||[]).flatMap(leaves)); namesIn(e.n+" "+(e.why||"")).forEach(x=>f.add(x));
    const w=Array.isArray(e.t)?{a:e.t[0],b:e.t[1]}:{a:e.t,b:e.t}, u="EVENTS."+i;
    add("event "+e.id,u+".t",u+".t",e.n,[w],f,{kind:e.kind});
    ["n","why","dispute"].forEach(k=>{ if(str(e,k)) add("event "+e.id+" "+k,u+"."+k,u+"."+k,e[k],timesIn(e[k]),f); }); });   /* dispute: roadmap step 2, decision 125 (a) */
  Object.entries(M.FORMATIONS).forEach(([id,fm])=>{
    ["name","commander","staff","role","note","strengthNote","mixedNote"].forEach(k=>{ if(str(fm,k)){ const p="FORMATIONS."+id+"."+k;
      add("formation "+id+" "+k,p,p,fm[k],timesIn(fm[k]),new Set([...leaves(id),...namesIn(fm[k])])); } });
    if(fm.track) Object.entries(fm.track).forEach(([ph,e])=>["act","obj"].forEach(k=>{ if(str(e,k)){ const p="FORMATIONS."+id+".track."+ph+"."+k;
      add("anchor "+id+"@"+ph+" "+k,p,p,e[k],timesIn(e[k]),new Set([id])); } }));
  });
  M.ANALYSIS.forEach((c,i)=>{ const f=new Set((c.forms||[]).flatMap(leaves)), mo=M.momentOf(c.at);
    if(mo) add("chapter "+c.id+" (clock)","ANALYSIS."+i+".at",null,c.n,[{a:mo.t,b:mo.t}],f,{weak:true,where:whereOf("ANALYSIS."+i+".at")});
    ["text","n"].forEach(k=>{ if(str(c,k)) add("chapter "+c.id+" "+k,"ANALYSIS."+i+"."+k,"ANALYSIS."+i+"."+k,c[k],timesIn(c[k]),namesIn(c[k])); }); });
  M.TOUR.forEach((s,k)=>{ const mo=M.momentOf(s.at), t=s.t!==undefined?s.t:mo?mo.t:null, f=namesIn(s.x||"");
    if(t!=null) add("tour "+(k+1)+" (clock)","TOUR."+k+".at",null,s.n,[{a:t,b:t}],f,{weak:true,where:whereOf("TOUR."+k+(s.t!==undefined?".t":".at"))});
    ["x","n"].forEach(q=>{ if(str(s,q)) add("tour "+(k+1)+" "+q,"TOUR."+k+"."+q,"TOUR."+k+"."+q,s[q],timesIn(s[q]),namesIn(s[q])); }); });
  M.ACTS.forEach((a,i)=>["n","line"].forEach(k=>{ if(str(a,k)) add("act "+a.id+" "+k,"ACTS."+i+"."+k,"ACTS."+i+"."+k,a[k],timesIn(a[k]),namesIn(a[k])); }));
  M.FEATURES.forEach((ft,i)=>{ const u="FEATURES."+i;
    ["name","sub","story"].forEach(k=>{ if(str(ft,k)) add("feature "+ft.id+" "+k,u+"."+k,u+"."+k,ft[k],timesIn(ft[k]),namesIn(ft[k])); });
    (ft.why||[]).forEach((w,j)=>{ if(typeof w==="string") add("feature "+ft.id+" why "+j,u+".why."+j,u+".why."+j,w,timesIn(w),namesIn(w)); });
    (ft.facts||[]).forEach((q,j)=>{ const txt=q.join(": "), ref="feature "+ft.id+" fact "+norm(q[0]), uu=u+".facts."+j;
      q.forEach((part,z)=>{ if(typeof part==="string") add(ref,uu,uu+"."+z,txt,timesIn(part),namesIn(txt)); }); }); });
  Object.entries(M.COMMAND).forEach(([sd,byPh])=>Object.entries(byPh).forEach(([ph,rows])=>rows.forEach((r,j)=>{ const p="COMMAND."+sd+"."+ph+"."+j+".2";
    if(typeof r[2]==="string") add("command "+sd+"@"+ph+": "+norm(r[2]),p,p,r[2],timesIn(r[2]),namesIn(r[2])); })));
  [["plan","PLANS",M.PLANS],["source-note","SOURCE_NOTE",M.SOURCE_NOTE]].forEach(([name,root,obj])=>(function walk(o,keys){
    if(typeof o==="string"){ const p=[root].concat(keys).join("."); add(name+" "+keys.join("."),p,p,o,timesIn(o),namesIn(o)); return; }
    if(o&&typeof o==="object") Object.entries(o).forEach(([k,v])=>walk(v,keys.concat(k))); })(obj,[]));
  INV.items.filter(it=>it.comment&&it.f==="data.js").forEach(it=>{ const t=norm(it.value);
    /* the comment on Przybyszewski's phase-8 anchor names no formation: attach it to prz by its content */
    add("comment data.js: "+t,it.path,it.path,it.value,timesIn(it.value),/holds at Sokolnitz until it is surrounded/.test(t)?new Set(["prz"]):namesIn(t)); });
  return S;
}
const ST=extract(X);
module.exports={ST,X,hm,lineOf,namesIn,timesIn,extract,inventory};

/* ---- the review: what each timed statement dates, recorded by hand (docs/STAGE2_SPEC.md section M) ----
   [the verdict section M recorded (frozen, for comparison), kind, text time from, text time to (minutes; null = open),
    evidence (file:line: until roadmap step 5 where section M found it, a few rows corrected in steps 2 and 4; since step 5 the
    live line of each statement the row's REVIEW_CITES name, in their order, regenerated by `--locate --write`, below; the two rows
    that cite nothing, by UNCITED_AT; no check reads it, REVIEW_CITES is the live link), note, flag].
   kind says what the statement dates for THIS anchor's move; the verdict is then COMPUTED against the live engine window
   [start, arrival] (legWindow), so re-running the audit after a timing change re-derives every verdict:
     start    the move's beginning:    early if start <= from - 15;  late if start >= to + 15
     arrival  when the anchor is reached: early if arrival <= from - 15;  late if arrival >= to + 15
     during   an action that is (part of) the move: early if arrival <= from - 15;  late if start >= to + 15
     span     the move from beginning to end: early if arrival <= to - 15 or start <= from - 15;  late if start >= from + 15
              or arrival >= to + 15
   A difference of 15 minutes or more counts (section M's tolerance; its prose said "plus or minus 15"). Size = the text's
   time minus the engine's (positive = early). A kind of null: no timed statement about this move ("undetermined").
   Unlisted anchors: under 250 m of movement "minor"; phase 9 "nightfall"; otherwise "undetermined". Flag "creep": the engine
   spread the move from 04:00 although the text starts it later; it is reported while the engine still starts it 15 minutes
   or more before the text's time.
   The history audit, part 1 (25 December 2026): every timed statement that task reworded was read again against its row, before the rehash. No
   clock, window or anchor time changed with the words: the 08:45 of Soult's advance (now "eight to nine, disputed"), the 09:15 of the order on the
   heights, the 11:00 of the Pratzeberg, the 11:15 and 13:00 of the Guard's charge, noon for the plateau, the wheel's 13:00-14:00, the 14:00 of
   Sokolnitz ("now or soon after"), the 14:30 and 15:00 of Augezd and the ice are the ones the rows judged before. Two statements lost their hour and
   their cites (Stare Vinohrady's "Also" line, gqg@6; the Command row on the 4th Column, ahq@3). */
const T=(h,m)=>h*60+(m||0);
const REVIEW={
 "gqg@6":["consistent","arrival",T(12),T(12),"data.js:106; analysis.js:324; analysis.js:326; data.js:766","Ségur finds the Emperor on the plateau 'vers midi' (1877, t. II, p. 467), just come there with the Guard cavalry; the engine arrives 12:00 (tm.at, grade B). Reviewed again on 27 December 2026, when the owner had the ride moved: until then noon was read as the departure and the arrival derived, 12:40. The start, 11:20, is the ride's own 40 minutes (moveMin, a design value) and no text gives it as a source's hour; Stare Vinohrady is this map's placing"],
 "gqg@7":["undetermined",null,null,null,"analysis.js:55","the order to wheel is untimed; the wheel itself is 13:00-14:00"],
 "heightguns@8":["consistent","during",T(14,30),T(15),"data.js:122; analysis.js:350; analysis.js:355; analysis.js:357; data.js:123","the causeway under fire from c. 14:30; the engine's battery arrives 14:30"],
 "sthilaire@2":["undetermined",null,null,null,"data.js:71; analysis.js:281; analysis.js:284","the crossing is untimed; the release is 08:25-08:45"],
 "sthilaire@3":["early","start",T(8,45),T(9),"data.js:77; data.js:79; analysis.js:291; analysis.js:286; analysis.js:289; analysis.js:35; data.js:804","the climb starts c. 08:45 and Pratzen village is cleared c. 09:00; the engine climbs 08:00-08:45 (start 45 min early, arrival at least 15)"],
 "sthilaire@4":["consistent","during",T(9),T(9,45),"data.js:79; analysis.js:291; data.js:88; analysis.js:299; data.js:804","the 10e Légère pushes for the summit from c. 09:00 and is on the crest before 09:45; the engine arrives 09:30"],
 "sthilaire@7":["early","span",T(13),T(14),"data.js:115; analysis.js:341; analysis.js:55","the wheel is 13:00-14:00; the engine wheels 11:15-12:45 (arrival 75 min before the text's end, start 105 min before its start)"],
 "sthilaire@8":["consistent","during",T(13),T(14),"data.js:115; analysis.js:345; data.js:116","Sokolnitz falls c. 14:00, inside the engine's 12:45-14:30; note the act, shown in phase 8 (from 14:30), describes 13:00-14:00"],
 "vandamme@3":["early","start",T(8,45),T(9),"data.js:77; analysis.js:286; analysis.js:289; analysis.js:35; data.js:79","as Saint-Hilaire: the climb starts c. 08:45; the engine climbs 08:00-08:45"],
 "vandamme@6":["consistent","during",T(11),null,"data.js:104; analysis.js:314; data.js:704; data.js:746","the Guard attacks after 11:00 (hour not established); the engine arrives 11:15"],
 "vandamme@7":["early","start",T(13),T(14),"data.js:115; analysis.js:341; analysis.js:55","as Saint-Hilaire: the wheel is 13:00-14:00"],
 "vandamme@8":["consistent","arrival",T(14,30),T(14,30),"data.js:122; analysis.js:350; analysis.js:353","gains the height above Augezd c. 14:30; the engine arrives 14:30"],
 "legrand@1":["consistent","arrival",T(7),T(7),"data.js:63; analysis.js:260; data.js:785; analysis.js:263","Telnitz attacked c. 07:00; the engine's defenders are in place at 07:00"],
 "legrand@2":["consistent","arrival",T(8),T(8),"data.js:70; analysis.js:272","Sokolnitz attacked c. 08:00"],
 "legrand@7":["early","during",T(13),T(14),"data.js:115; analysis.js:55","the act ties the move to the trap closing, dated 13:00-14:00; the engine arrives 12:45 (at least 15 min early)"],
 "legrand@8":["early","arrival",T(15),T(15),"data.js:785","Telnitz changed hands until 15:00 and the act (phase 8) closes on it (until 25 December 2026 it retook it 'for good': Bigarré, who was there, gives the last taking to Vandamme's division; the anchor is left, the history audit's question 6); the engine arrives 14:30"],
 "friant@1":["early","span",T(5),T(9),"analysis.js:267; data.js:885; data.js:78","the march from Raigern: Davout sent the division off at five (his report of 2 December, no. 123) or between half past five and six (his report of 26 December, no. 127), Sokolov about six; the leading brigade came up to the Goldbach near Telnitz about nine (Stutterheim, 1806, p. 52; the Moniteur's remarks, Materialien 1806, pp. 109-110, have it in the same words, and Schönhals repeats it, attacking then: one report, not three). Since roadmap step 4b (question 177 (b)) the engine departs at 05:00 and reaches the anchor short of the stream at 09:00 (tm.dep and tm.at, grade B); in step 4 it moved the division from 04:00, a named conflict, and until then the row had no kind: the statement then matched to it (the leading brigade at the Goldbach c. 08:00) dated the leg into friant@2. Section M counted it early by 60 (re-reviewed in the chronology data task)"],
 "friant@3":["early","arrival",T(9,30),T(9,30),"data.js:81; analysis.js:277; analysis.js:279; data.js:885","Telnitz in French hands at half past nine in Davout's report of 26 December (no. 127, p. 204), then lost again. Since roadmap step 4b (question 177 (b)) the anchor is the phase-3 entry, reached at 09:30 (tm.at, grade A); until then it was friant@2, reached at 08:30 (tm.at since the chronology data task; a named conflict in step 4), and until step 4 the row judged this map's own c. 08:30 line"],
 "friant@7":["consistent","during",T(12,30),T(12,30),"data.js:270; data.js:108; analysis.js:332; analysis.js:335","the act itself says 'c. 12:30 on this map' (reviewed again 27 December 2026 with its rewording; 'at about 12:30' until then): no source read gives the hour; the engine arrives 12:45"],
 "friant@8":["consistent","during",T(14),T(14),"analysis.js:345; data.js:116; analysis.js:348","Sokolnitz falls c. 14:00, inside the engine's 12:45-14:30"],
 "bourcier@7":["consistent","during",T(12,30),T(12,30),"analysis.js:332","Davout resumes c. 12:30; the engine arrives 12:45"],
 "caffarelli@5":["consistent","during",T(9,30),T(10,40),"data.js:87; data.js:97; data.js:96; analysis.js:307","Lannes advances c. 09:30, Blasowitz, 0.8 km from this point, falls c. 10:30 on this map (the history audit, question 3, 26 December 2026; 11:15 until then), the cavalry collide c. 10:40; the engine arrives 10:30","creep"],
 "caffarelli@9":["consistent","start",T(16,30),T(16,30),"data.js:310","Sokolov has the detachments beyond the Rausnitz brook called back when the fire ceased, about 16:30 (2006, t. II, p. 61; no note of his own); the engine departs 16:30 (moveMin 30, a design value, back from the 17:00 of the nightfall phase). Row added 27 December 2026 with the anchor moved behind the brook"],
 "caffarelli@6":["consistent","start",T(10,30),T(10,30),"analysis.js:304; analysis.js:50; data.js:820","on from Blasowitz, which falls c. 10:30 on this map (the history audit, question 3, 26 December 2026; 11:15 until then); the engine departs 10:30"],
 "suchet@5":["consistent","during",T(9,30),T(10,40),"data.js:87; data.js:97","as Caffarelli","creep"],
 "suchet@6":["consistent","start",T(10,30),T(10,30),"analysis.js:304; analysis.js:50; data.js:820","as Caffarelli: on once Blasowitz has fallen, c. 10:30 on this map"],
 "kellermann@5":["consistent","during",T(10,40),T(10,40),"data.js:97","the collision c. 10:40; the engine arrives 10:30","creep"],
 "nansouty@5":["consistent","during",T(10,40),T(10,40),"data.js:97","the collision c. 10:40","creep"],
 "dhautpoul@5":["consistent","during",T(10,40),T(10,40),"data.js:97","the collision c. 10:40","creep"],
 "dhautpoul@7":["consistent","during",T(12),null,"analysis.js:50; analysis.js:306","the charge on Bagration's infantry toward noon (Schönhals 1873, pp. 165-166; Sokolov, t. II, p. 59, 'about noon'); the engine leaves at 11:00 (moveMin 105, a design value), is with Liechtenstein's horse to 11:15 and arrives 12:45. Row added 28 December 2026 with the anchor moved to the infantry's left"],
 "rivaud@3":["early","start",T(8,45),null,"data.js:77","the act (phase 3) 'Follows Soult onto the plateau'; Soult advances c. 08:45; the engine arrives 08:45 (at least 15 min early)","creep"],
 "drouet@3":["undetermined","start",T(8,45),null,"data.js:77","Bernadotte's corps crosses the brook at Girzikowitz at the same time as Soult's attack and takes its direction toward the heights by Blasowitz (Stutterheim 1806, pp. 55-56; read in roadmap step 2; the route drawn, toward Stare Vinohrady, is this reconstruction's), though Mikhailovsky-Danilevsky (1846, p. 229) has it across the evening before; Soult advances c. 08:45; the engine departs 08:45 (tm.dep since step 2, docs/FINAL_AUDIT.md H-2). Section M found no timed statement for it: the move crept from 04:00 and stood ahead of Vandamme at 08:45","creep"],
 "drouet@6":["consistent","during",T(11),null,"data.js:104; analysis.js:319","the Guard attack after 11:00; the engine forms the line by 11:15"],
 "guard_inf@6":["consistent","during",T(11),null,"data.js:104; analysis.js:314","committed as the Russian Guard attacks, after 11:00; the engine arrives 11:15"],
 "guard_inf@7":["early","span",T(13),T(14),"analysis.js:341","the wheel (which names the Guard infantry) is 13:00-14:00; the engine moves 11:15-12:45"],
 "guard_cav@6":["early","during",T(13),T(13),"analysis.js:317; data.js:105; data.js:885; data.js:452; analysis.js:322; data.js:104","Rapp's charge about 13:00 or after in Rapp's own memoirs (1823, pp. 60-62: 'Il était déjà une heure' before the Russian Guard's last effort) and in Ségur's (1877, t. II, pp. 467-469); the engine arrives 11:15. Since roadmap step 4 (decision 125 (b), question 161) the row judges the sources' side: until then it judged this map's own c. 11:45 timeline line against its 11:15 event. Schönhals (1873, pp. 164-165) has the Guard's fight over by about noon, an upper bound that agrees with the engine (allowed by name); the Bulletin's order puts it before one. The map keeps 11:15 (decision 42)"],
 "c_gren@6":["consistent","arrival",T(12),T(12),"data.js:464","about noon Ségur is back with the Emperor on the plateau from leading the grenadiers to the rise behind the brook (1877, t. II, pp. 467-468); the engine arrives 12:00 (tm.at, grade B). Row added 24 December 2026 with the anchor moved there and dated; until then no text dated the move, which ended across the brook at 11:15"],
 "c_gren@7":["early","start",T(13),T(14),"analysis.js:341","the wheel (which names the grenadiers) is 13:00-14:00, and Ségur and Mikhailovsky-Danilevsky set the grenadiers moving toward the lakes about one; the engine departs at 13:00 (tm.dep) and, since roadmap step 4b (question 181 (b)), derives the arrival at the tactical rate (13:29): the row judges the departure. Since 24 December 2026 it sets out from the rise behind the brook, further off, and arrives 14:00 at the same rate. Until step 4b the map dated the arrival at 14:00, its own, and the row judged the move as a span of the wheel (consistent at 13:00-14:00); the wheel's end is judged by c_gren@8 (during); the wheel\'s end is judged by c_gren@8, during"],
 "c_gren@8":["consistent","during",T(13),T(14),"analysis.js:341","the wheel 13:00-14:00 overlaps the engine's 13:29-14:30 (since roadmap step 4b c_gren@7 carries 13:00-13:29; until then 12:45-14:30, inside which the row had the wheel)"],
 "ahq@3":["consistent","during",T(8,30),T(9),"data.js:481; data.js:482","the emperors join the column about 08:30-09:00; the engine arrives 08:45; but the headquarters is 'at Krzenowitz' in phase 0 and the engine moves it from 04:00. Reviewed again on 25 December 2026 (the history audit, part 1): the Command row on the 4th Column gives no hour any more and is no longer cited; the act keeps the Russian Biographical Dictionary's (about 08:45). Berg, who led a brigade there, has the Tsar with them soon after Kutuzov, who came shortly before sunrise (1871, p. 186): his hour is in the act's claim note, not judged here","creep"],
 "ahq@6":["undetermined",null,null,null,"data.js:484","Kutuzov's going down to the foot of the heights is untimed; the hour in the act, half past three, is when he leaves it (ahq@9's row). Reviewed again on 24 December 2026 with the anchor moved there from the way to Krzenowitz; the verdict stands"],
 "ahq@9":["consistent","start",T(15,30),null,"data.js:484","Kutuzov's report has the two regiments he was with stand at the foot of the hill until half past three (Materialien 1806, p. 112); the engine departs at 15:30 (tm.dep, grade B: his letter of June 1806 has them there until evening). Row added 24 December 2026"],
 "buxhowden@7":["undetermined",null,null,null,"data.js:107; analysis.js:328","the statement (no news yet c. 12:00, by his own report) concerns knowledge, not the move; the event at 11:40-12:40, renamed on 29 December 2026, says that he fights on where he stands, on both men's accounts"],
 "kienmayer@1":["consistent","arrival",T(7),T(7),"data.js:63; analysis.js:260; data.js:785","attacks Telnitz c. 07:00; the engine arrives 07:00"],
 "kienmayer@8":["early","start",T(14,30),T(14,30),"data.js:122","Kienmayer goes ahead once the French hold Augezd (Stutterheim, 1806, pp. 75-77; Schönhals, 1873, p. 168), c. 14:30 on this map; the engine departs at 14:30, its arrival derived. Reviewed again on 24 December 2026 with the anchor moved from Augezd to the heights between Satschan and Ottnitz and its act rewritten; until then a span, 14:30-15:00, for an act that fell back over the neck at Augezd 'under artillery fire'. kienmayer@9, on the ice at nightfall, had a row until then. Since 30 December 2026 it has a place again after dark, on the height before Neudorf (S19.3), with no hour in any text and so no row"],
 "dok@1":["early","start",T(6,30),T(7),"data.js:64; data.js:885; analysis.js:253","the I Column leaves its camp at seven as the disposition ordered (Materialien 1806, pp. 101-106) and as Buxhowden's report gives it (Kutuzov, documents, 1951, pp. 241-242; Kutuzov's own, pp. 255-258, gives the hour for the whole army, and he was not with this column); Schönhals (1873, pp. 157-159) has the left wing off at half past six. Since roadmap step 4 (decision 125 (b)) the engine departs at 07:00 (tm.dep, grade A); section M's verdict (frozen) judged the timeline's c. 07:30 against the engine's descent from 04:00"],
 "dok@2":["consistent","during",T(7),T(9),"analysis.js:30; analysis.js:406; data.js:64","the columns descend into the villages between 07:00 and 09:00"],
 "dok@8":["early","span",T(14,30),T(15),"data.js:122; analysis.js:355; data.js:123","the column turns back once the French hold Augezd, c. 14:30, and is on the plain between Telnitz and the mere when the ice is fired on, c. 15:00 (the anchor moved there on 24 December 2026; Stutterheim, 1806, pp. 75-76); until the engine's times were dated it completed the move by 14:30. Schönhals has the whole left wing past the Satschan dam by half past two, which the engine's completion matches; Thiébault puts the drowning in the last half hour of the firing, which ended about half an hour after three (roadmap step 4)"],
 "dok@9":["consistent","arrival",T(16),T(16),"data.js:541; data.js:125","beyond the dam and forming again on the heights before Neuhof at about four, night beginning to fall (Stutterheim, 1806, p. 79, S7.37); the engine departs at 15:00 and arrives at 16:10 (tm). Reviewed on 30 December 2026 with the anchor moved from Satschan; until then judged by the ice at 15:00, inside a march of 15:00-17:00"],
 "lang@1":["consistent","start",T(7),T(8),"data.js:885; analysis.js:253; analysis.js:250; analysis.js:258","the II Column: the disposition ordered every column to march at seven (Materialien 1806, pp. 101-106); Schönhals has the II and III Columns leave their camps at half past seven (1873, p. 160), Buxhowden's report has the II Column come down at eight (Kutuzov, documents, 1951, pp. 241-242), Mikhailovsky-Danilevsky the first three columns between seven and eight. Since roadmap step 4b (question 176 (b)) the engine departs at 07:00 (tm.dep, grade B, the map's choice among them); until then it moved the column from 04:00, a named conflict in step 4. Section M's verdict (frozen) judged the event's 04:00-07:00, this map's own window then"],
 "lang@2":["consistent","arrival",T(8),T(8),"data.js:70; analysis.js:272; analysis.js:275","attacks Sokolnitz c. 08:00"],
 "lang@4":["consistent","arrival",T(10,30),T(10,30),"data.js:90; data.js:562","Langeron rides up to Kamensky about half past ten in his report to the Tsar (scan pp. 53-54, S17.7), an hour earlier in his memoirs; tm.at, grade B; the column itself does not move. Until 29 December 2026 the Kursk regiment's march, which Langeron puts after his return about half past twelve (lang@7)"],
 "lang@7":["consistent","during",T(12,30),T(12,30),"data.js:563; data.js:108; data.js:562; data.js:109; analysis.js:337; analysis.js:339","back in Sokolnitz about 12:30, Langeron sends the Kursk battalions up (his report, scan pp. 58-59, S17.8, S17.10); the act: driven back toward Sokolnitz; the engine arrives 12:45. Reviewed again on 29 December 2026 with the Kursk event moved here from 10:30"],
 "lang@9":["consistent","during",T(15,30),T(15,30),"data.js:566; analysis.js:360; analysis.js:363; data.js:124","what was left of the column crosses the canals by Augezd from about half past three in his report (scan p. 61, S18.3), about four in his memoirs (scan p. 38, S18.4); the engine departs 14:30 and arrives 17:00, over the canal at about 15:35. Added on 29 December 2026 with the way changed from the dam to the canals; the event and the phase line of 30 December 2026 say the same"],
 "kamensky@3":["early","start",T(9,15),T(9,15),"data.js:88; analysis.js:302; data.js:885","the turn begins c. 09:15, once the French are up (this map's hour; no account read gives one): the engine departs 09:15 and is about at 09:23. Settled 26 December 2026 (the history audit, question 5): until then the engine turned the brigade as the 08:45 phase opened, against the 09:45 of the timeline and the event, a named conflict"],
 "kamensky@4":["early","arrival",T(9,45),T(9,45),"data.js:88; analysis.js:299; data.js:885; analysis.js:302","attacks the French on the crest c. 09:45: the engine arrives 09:45 (09:30, a named conflict, until 26 December 2026)"],
 "kamensky@5":["consistent","during",T(10,15),T(12,30),"data.js:89; data.js:585","Jurczek's attack c. 10:15; the engine arrives 10:30 and the brigade fights on there until it leaves at 12:45: Langeron, with it, has it still holding out about 12:30 (his report, scan p. 58, S17.8), after nearly two hours in his memoirs, the two hours of Kutuzov's letter of June 1806 (C1.28). Reviewed again on 29 December 2026"],
 "kamensky@7":["consistent","start",T(12,30),null,"data.js:585; analysis.js:312","its flank turned, it goes back after Langeron has left it, about 12:30 (his report, scan pp. 58-60, S17.8, S17.10), to Kutuzov by Hostieradek (his memoirs, scan p. 33, S17.4); the engine departs 12:45 (tm.dep, grade B; the minute is this map's), the arrival derived. Until 29 December 2026 kamensky@6, off the crest from 10:30 and at the foot by 11:15"],
 "kamensky@9":["consistent","start",T(15,30),null,"data.js:587","as ahq@9: the two regiments stand at the foot of the heights until half past three in Kutuzov's report; the engine departs at 15:30. Row added 24 December 2026; kamensky@7, a retreat east 'after 11:15' that no reading has, had a row until then"],
 "prz@1":["consistent","start",T(7),T(7,30),"data.js:885; analysis.js:253","the III Column: Przybyszewski's report has it set out at seven (Kutuzov, documents, 1951, pp. 269-270), Schönhals at half past seven (1873, p. 160), and Stutterheim has it only just off the height by Pratzen at about nine (1806, p. 60); since roadmap step 4b (question 176 (b)) the engine departs at 07:00 (tm.dep, grade B); until then it moved the column from 04:00, a named conflict in step 4"],
 "prz@2":["consistent","arrival",T(8),T(8),"data.js:70; analysis.js:272","goes for the castle c. 08:00"],
 "prz@8":["consistent","during",T(14),T(14),"data.js:609; analysis.js:345; data.js:116","written for the engine's rule: holds until surrounded c. 14:00, 'now or soon after' since 25 December 2026, then 14:10-14:30. Its text time was typed 14:00-14:30 until roadmap step 1: 14:30 is the phase's start, not a time of any text (rule L4)"],
 "milo@2":["consistent","during",T(4,15),T(8),"analysis.js:255","held up by the counter-march 04:15-08:00"],
 "milo@3":["consistent","arrival",T(8,45),T(8,45),"data.js:77","caught as Soult appears c. 08:45; the engine arrives 08:45"],
 "milo@4":["consistent","during",T(9,15),T(9,15),"data.js:80; analysis.js:295","ordered to face the enemy c. 09:15 (this map's hour; no account read gives one), inside 08:45-09:30"],
 "kollo@2":["consistent","during",T(4,15),T(8),"analysis.js:255","held up by the counter-march 04:15-08:00"],
 "kollo@4":["early","arrival",T(10,15),T(10,15),"data.js:89","Jurczek attacks the Pratzeberg c. 10:15; the engine arrives 09:30"],
 "kollo@5":["consistent","during",T(10,15),T(11),"data.js:89; analysis.js:309; data.js:98; analysis.js:312; data.js:75; analysis.js:35; data.js:742; data.js:746; data.js:753","inside 09:30-10:30"],
 "lich@2":["consistent","during",T(4,15),T(8),"analysis.js:255; analysis.js:258","the counter-march 04:15-08:00"],
 "lich@5":["consistent","during",T(10,40),T(10,40),"data.js:97","the collision c. 10:40; the engine arrives 10:30"],
 "lich@6":["consistent","start",T(10,40),null,"data.js:97","repulsed after the collision of c. 10:40; the engine departs 11:15, a declared hold (decision 285 (a)). Until 26 December 2026 the row judged its arrival by Blasowitz's fall, then 11:15"],
 "bag@5":["consistent","during",T(9,30),null,"data.js:87","Lannes meets him from c. 09:30, inside the engine's 04:00-10:30 (until the history audit's part 2 the line had him counter-attack; Schönhals, 1822, p. 289, has him order a general advance, hardly begun when the French front moved too)","creep"],
 "bag@6":["early","start",T(12),null,"data.js:821; data.js:885; analysis.js:306; analysis.js:50","Schönhals has Caffarelli attack Bagration's left toward noon, after the Pratzen heights were lost and the 5th Column and the Guards had given way, and Bagration's battalions fall back after d'Hautpoul's charge (1873, pp. 165-166); the engine starts the falling back as phase 6 opens, 11:15, a declared hold that dates nothing (since 26 December 2026; until then a dated departure, tm.dep, with Blasowitz's fall, which this map now has at 10:30), kept (a named conflict since roadmap step 4, question 180). Until step 4 the row judged this map's own timeline line, which coupled the two; body.5's noon also stands for Schönhals's bound on Rapp's charge (guard_cav@6), which shares the key (the ledger is by ref and time)"],
 "bag@7":["consistent","during",T(12),null,"analysis.js:50; analysis.js:306","falling back after the attack on his left toward noon (Schönhals); the engine arrives 12:45, since 28 December 2026 on the line Sokolov gives him north of the road (t. II, p. 60), not on the road: the hour is unchanged. Until 26 December 2026 judged from Blasowitz's fall, then this map's 11:15"],
 "bag@8":["early",null,null,null,"data.js:124","the end of organised resistance, 16:30 on this map after Sokolov's end of the firing in the north, dates no move of Bagration's (docs/STAGE2_SPEC.md section M.6); since roadmap step 4b (question 180 (b)) the engine has no dated departure here and reaches the height toward Rausnitz at phase 8's start, 14:30 (Stutterheim has Bagration on the Rausnitz heights from the Guard's retreat). Until step 4b it departed at 16:30 (a flagged ceiling arrival, 16:45) and the row judged the end of resistance as its time. Schönhals has Bagration retreat on Austerlitz about six and Stutterheim behind it by six: since 30 December 2026 that march is bag@9's (question 180 (c), until then not now)"],
 "bag@9":["undetermined","span",T(16,30),T(18),"analysis.js:383; analysis.js:386; data.js:132; data.js:126","behind Austerlitz at six in Stutterheim (1806, p. 71, C2.20), which the map takes for the arrival; the start, 16:30, is this map's, after the Tsar's order (Langeron, S19.1; Czartoryski, S19.2) and with the end of the firing in the north. Schönhals has him set off about six. Row added on 30 December 2026 with the march drawn, by the owner's word (question 180 (c)); until then the anchor lay on the Rausnitz road, reached as phase 9 opened"],
 "rg_inf@6":["consistent","during",T(11),null,"data.js:704; data.js:104; data.js:746","committed after 11:00 (the hour is not established, since roadmap step 2 also in the corps' role); the engine arrives 11:15"],
 "rg_inf@7":["consistent","during",T(11,15),T(13,15),"data.js:105; analysis.js:319","driven off after Rapp's charge, inside 11:15-12:45 (since roadmap step 4 the timeline dates the charge 'after 11:15', this map's timing; its c. 11:45 was this map's own until then)"],
 "rg_cav@6":["consistent","during",T(11),null,"data.js:104; data.js:746","takes the eagle after 11:00; the engine arrives 11:15","creep"],
 "rg_cav@7":["consistent","during",T(11,15),T(13,15),"analysis.js:319","inside the event's window"]
};
/* ---- the cites (rules L2-L5, L8; since roadmap step 1): for each REVIEW row, the live statements it reviewed, each at the
   time(s) the row transcribes, "<ref, or its beginning past the ': '> @HH:MM[-HH:MM][+]". A row without a kind cites the
   statements it judged not to date its move. 136 cites are REVIEW's evidence column resolved to today's statements (file:line
   as of 4b5f14a, else 4d631bf or d91b9a4; two did not resolve: guard_cav@6's analysis.js:38, the old chapter clock 11:20, and
   ahq@6's data.js:414, an untimed act); 36 were added in step 1, each a sentence already in the sources at a time its row
   already records. A sentence retimed, a source moved or renamed (a new path, phase or id), or a free-text ref reworded
   within the beginning its cite names fails L3 until its row is reviewed again; a reword that keeps the time and the cited
   beginning is not detected (the ledger is by ref and time, not by full text). */
const REVIEW_CITES={
 "gqg@6":["timeline 6: Napoleon is on the conquered plateau @12:00","event hq-forward @11:20-12:00","event hq-forward why @12:00","feature zuran fact Vacated @12:00"],
 "gqg@7":["chapter wheel text @13:00","chapter wheel text @14:00"],
 "heightguns@8":["timeline 8: Vandamme gains the height above @14:30","event augezd @14:30","event ice @15:00","event ice dispute @15:00","timeline 8: French guns fire on the @15:00"],
 "sthilaire@2":["timeline 2: Napoleon asks Soult how long @08:30","event decision @08:25-08:45","event decision dispute @08:25-08:45"],
 "sthilaire@3":["timeline 3: Soult advances as the mist @08:45","timeline 3: Thiébault's brigade clears Pratzen village; @09:00","event pratzen-village @09:00","event soult @08:45-09:15","event soult dispute @08:45-09:15","chapter pratzen text @08:45","feature pratzenv fact Cleared by @09:00"],
 "sthilaire@4":["timeline 3: Thiébault's brigade clears Pratzen village; @09:00","event pratzen-village @09:00","timeline 4: Kamensky turns his brigade about @09:45","event kamensky @09:45","feature pratzenv fact Cleared by @09:00"],
 "sthilaire@7":["timeline 7: Soult and Davout launch the @13:00-14:00","event wheel @13:00-14:00","chapter wheel text @13:00","chapter wheel text @14:00"],
 "sthilaire@8":["timeline 7: Soult and Davout launch the @13:00-14:00","event sokolnitz-falls @14:00","timeline 7: Sokolnitz falls @14:00"],
 "vandamme@3":["timeline 3: Soult advances as the mist @08:45","event soult @08:45-09:15","event soult dispute @08:45-09:15","chapter pratzen text @08:45","timeline 3: Thiébault's brigade clears Pratzen village @09:00"],
 "vandamme@6":["timeline 6: The Russian Guard attacks Vandamme; @11:00+","event guard-attack @11:00-13:00","formation constantine role @11:00+","feature vinohrady fact Contested by @11:00"],
 "vandamme@7":["timeline 7: Soult and Davout launch the @13:00-14:00","event wheel @13:00-14:00","chapter wheel text @13:00","chapter wheel text @14:00"],
 "vandamme@8":["timeline 8: Vandamme gains the height above @14:30","event augezd @14:30","event augezd dispute @14:30"],
 "legrand@1":["timeline 1: Kienmayer's advance guard attacks Telnitz. @07:00","event telnitz @07:00","feature telnitz fact Changed hands @07:00","event telnitz dispute @07:00"],
 "legrand@2":["timeline 2: Langeron attacks Sokolnitz; Przybyszewski goes @08:00","event sokolnitz @08:00"],
 "legrand@7":["timeline 7: Soult and Davout launch the @13:00-14:00","chapter wheel text @13:00","chapter wheel text @14:00"],
 "legrand@8":["feature telnitz fact Changed hands @15:00"],
 "friant@1":["event raigern why @05:00","event raigern why @05:30","event raigern why @06:00","source-note body.5 @05:00","source-note body.5 @05:30","source-note body.5 @06:00","timeline 3: Friant's leading brigade comes up @09:00","source-note body.5 @09:00"],
 "friant@3":["timeline 3: Friant's leading troops retake Telnitz, @09:30","event telnitz-retaken @09:30","event telnitz-retaken why @09:30","source-note body.5 @09:30"],
 "friant@7":["anchor friant@7 act @12:30","timeline 6: Davout regroups and attacks; Langeron @12:30","event davout-resumes @12:30","event davout-resumes dispute @12:30"],
 "friant@8":["event sokolnitz-falls @14:00","timeline 7: Sokolnitz falls @14:00","event sokolnitz-falls dispute @14:00"],
 "bourcier@7":["event davout-resumes @12:30"],
 "caffarelli@5":["timeline 4: Lannes advances along the highway @09:30","timeline 5: The cavalry collision west of @10:40","timeline 5: Blasowitz falls. No source near the event @10:30","event blasowitz dispute @10:30","event blasowitz dispute @10:40"],
 "caffarelli@9":["comment data.js: @9 moved on 27 December 2026 @16:30"],
 "caffarelli@6":["event blasowitz @10:30","chapter north text @10:30","feature blasowitz fact Fell @10:30"],
 "suchet@5":["timeline 4: Lannes advances along the highway @09:30","timeline 5: The cavalry collision west of Blasowitz @10:40"],
 "suchet@6":["event blasowitz @10:30","chapter north text @10:30","feature blasowitz fact Fell @10:30"],
 "kellermann@5":["timeline 5: The cavalry collision west of @10:40"],
 "nansouty@5":["timeline 5: The cavalry collision west of @10:40"],
 "dhautpoul@5":["timeline 5: The cavalry collision west of @10:40"],
 "dhautpoul@7":["chapter north text @12:00","event blasowitz why @12:00"],
 "rivaud@3":["timeline 3: Soult advances as the mist @08:45"],
 "drouet@3":["timeline 3: Soult advances as the mist @08:45"],
 "drouet@6":["timeline 6: The Russian Guard attacks Vandamme; @11:00+","event guard-broken @11:15-13:15"],
 "guard_inf@6":["timeline 6: The Russian Guard attacks Vandamme; @11:00+","event guard-attack @11:00-13:00"],
 "guard_inf@7":["event wheel @13:00-14:00"],
 "guard_cav@6":["event guard-attack dispute @13:00","timeline 6: Bessières and Rapp charge and meet @13:00","source-note body.5 @13:00","anchor guard_cav@6 act @13:00","event guard-broken dispute @13:00","timeline 6: The Russian Guard attacks Vandamme; @13:00"],
 "c_gren@6":["anchor c_gren@6 act @12:00"],
 "c_gren@7":["event wheel @13:00-14:00"],
 "c_gren@8":["event wheel @13:00-14:00"],
 "ahq@3":["anchor ahq@0 act @08:30-09:00","anchor ahq@3 act @08:45"],
 "ahq@6":[],
 "ahq@9":["anchor ahq@6 act @15:30"],
 "buxhowden@7":["timeline 6: Buxhowden, by his own report, @12:00","event buxhowden-blind @11:40-12:40"],
 "kienmayer@1":["timeline 1: Kienmayer's advance guard attacks Telnitz. @07:00","event telnitz @07:00","feature telnitz fact Changed hands @07:00"],
 "kienmayer@8":["timeline 8: Vandamme gains the height above @14:30"],
 "dok@1":["timeline 1: Dokhturov's I Column leaves its camp @07:00","source-note body.5 @07:00","source-note body.5 @06:30","event columns-move dispute @07:00","event columns-move dispute @06:30"],
 "dok@2":["chapter commitment text @07:00","chapter commitment text @09:00","tour 4 x @07:00","timeline 1: Dokhturov's I Column leaves its camp @08:30"],
   /* tour 4 x @07:00 ("From seven o'clock the Allied left goes down into the villages") is left unmarked in roadmap step 2 (C6,
      question 144): it dates the arrival in the villages (this row; the telnitz event at 07:00), not the start of the columns'
      descent, so it takes neither side. Since roadmap step 4 the I Column departs at 07:00 (dok@1, as the disposition ordered); its
      head at Telnitz at half past eight in Mikhailovsky-Danilevsky (1844, p. 179) is inside this row's 07:00-09:00 */
 "dok@8":["timeline 8: Vandamme gains the height above @14:30","event ice @15:00","timeline 8: French guns fire on the @15:00","timeline 8: French guns fire on the @14:30"],
 "dok@9":["anchor dok@9 act @16:00","timeline 8: Night begins to fall, with wet snow (Langeron). @16:00"],
 "lang@1":["source-note body.5 @07:00","source-note body.5 @07:30","source-note body.5 @08:00","event columns-move dispute @07:00","event columns-move dispute @07:30","event columns-move dispute @08:00","event columns-move @07:00-08:00","event counter-march dispute @07:00"],
 /* the sokolnitz dispute's 08:00 is two hours at once: the map's (Przybyszewski's and Buxhowden's reports) and the bound in Davout's
    report, Sokolnitz not yet attacked about 08:00, which is the other side; the ledger runs by ref and time, so the one cite counts both */
 "lang@2":["timeline 2: Langeron attacks Sokolnitz; Przybyszewski goes @08:00","event sokolnitz @08:00","event sokolnitz dispute @08:00"],
 "lang@4":["timeline 4: Langeron leaves the attack on @10:30","anchor lang@4 act @10:30"],
 "lang@7":["anchor lang@7 act @12:30","timeline 6: Davout regroups and attacks; Langeron @12:30","anchor lang@4 act @12:30","timeline 6: Langeron, back in Sokolnitz, sends @12:30","event kursk @12:30","event kursk why @12:30"],
 "lang@9":["anchor lang@9 act @15:30","event canals @15:30","event canals dispute @15:30","timeline 8: What is left of Langeron's column @15:30"],
 "kamensky@3":["timeline 4: Kamensky turns his brigade about @09:15","event kamensky dispute @09:15","source-note body.5 @09:15"],
 "kamensky@4":["timeline 4: Kamensky turns his brigade about @09:45","event kamensky @09:45","source-note body.5 @09:45","event kamensky dispute @09:45"],
 "kamensky@5":["timeline 4: Jurczek's Austrians attack the Pratzeberg; @10:15","anchor kamensky@5 act @12:30"],
 "kamensky@7":["anchor kamensky@5 act @12:30","event pratzeberg dispute @12:30"],
 "kamensky@9":["anchor kamensky@7 act @15:30"],
 "prz@1":["source-note body.5 @07:00","source-note body.5 @07:30","event columns-move dispute @07:00","event columns-move dispute @07:30"],
 "prz@2":["timeline 2: Langeron attacks Sokolnitz; Przybyszewski goes @08:00","event sokolnitz @08:00"],
 "prz@8":["comment data.js: timing inferred: holds at Sokolnitz @14:00","event sokolnitz-falls @14:00","timeline 7: Sokolnitz falls @14:00"],
 "milo@2":["event counter-march @04:15-08:00"],
 "milo@3":["timeline 3: Soult advances as the mist @08:45"],
 "milo@4":["timeline 3: Kutuzov orders the 4th Column @09:15","event face-about @09:15"],
 "kollo@2":["event counter-march @04:15-08:00"],
 "kollo@4":["timeline 4: Jurczek's Austrians attack the Pratzeberg; @10:15"],
 "kollo@5":["timeline 4: Jurczek's Austrians attack the Pratzeberg; @10:15","event pratzeberg @11:00","timeline 5: The Pratzeberg is in French @11:00","event pratzeberg dispute @11:00","lede 3 @11:00","chapter pratzen text @11:00","feature pratzen story @11:00","feature vinohrady fact Taken by @11:00","feature pratzeberg fact Secure by @11:00"],
 /* the counter-march dispute's 08:00 is the readings' (Stutterheim's 4th Column ordered off toward eight, Miloradovich's report), the
    other side from the map's 04:15; it falls at the end of the map's window 04:15-08:00, so this row's cite counts it */
 "lich@2":["event counter-march @04:15-08:00","event counter-march dispute @04:15","event counter-march dispute @08:00"],
 "lich@5":["timeline 5: The cavalry collision west of @10:40"],
 "lich@6":["timeline 5: The cavalry collision west of @10:40"],
 "bag@5":["timeline 4: Lannes advances along the highway @09:30"],
 "bag@6":["feature blasowitz why 0 @12:00","source-note body.5 @12:00","event blasowitz why @12:00","chapter north text @12:00"],
 "bag@7":["chapter north text @12:00","event blasowitz why @12:00"],
 "bag@8":[],
 "bag@9":["event bagration-withdraws @18:00","event bagration-withdraws dispute @18:00","event bagration-withdraws dispute @16:30","timeline 9: Bagration is behind Austerlitz @18:00","timeline 8: Organised resistance ends, by this map's @16:30"],
 "rg_inf@6":["formation constantine role @11:00+","timeline 6: The Russian Guard attacks Vandamme; @11:00+","feature vinohrady fact Contested by @11:00"],
 "rg_inf@7":["timeline 6: Bessières and Rapp charge and meet @11:15+","event guard-broken @11:15-13:15"],
 "rg_cav@6":["timeline 6: The Russian Guard attacks Vandamme; @11:00+","feature vinohrady fact Contested by @11:00"],
 "rg_cav@7":["event guard-broken @11:15-13:15"]
};
/* ---- the timed statements not judged against a move (rule L2), each with its reason; an entry no longer in the text fails
   L3. The three H-12 entries (the Zuran's 06:00 twice, Blasowitz's 11:00) left with the step-2 data task (question 129): the Zuran's
   hour is marked not established and carries no time but the map's own 04:00 (the second entry, question 160), and Blasowitz's is a
   range cited by caffarelli@6, suchet@6 and lich@6. ---- */
const ALLOW_TIMED={   /* 52 entries, 44 on 22 December 2026, each with its reason; the owner's word for it as it stands, 31 December 2026 (CHANGELOG.md, the release audit) */
 "comment data.js: @7 moved on 28 December 2026 @11:15":"a minute on d'Hautpoul's road to dhautpoul@7 (the ground it charges over), read off the build before, no statement of a source: the charge on Bagration that the row judges is toward noon",
 "timeline 0: Weyrother reads the dispositions @01:00":"before the clock's day (04:00), at the Allied headquarters' first anchor: there is no move to date",
 "timeline 0: Napoleon mounted at one in the morning @04:00":"the headquarters' first anchor (gqg@0, on the height of his bivouac, taken to be the Zuran, from 04:00), restated as the map's own placing beside \"the hour he took post is not established\" (roadmap step 2, H-12; question 160): there is no move to date",
 "timeline 0: Napoleon mounted at one in the morning @07:30":"the dispositions' half past seven for the marshals at his bivouac (no. 9535, p. 443): an order of the evening before, not a movement",
 "tour 4 x @04:00":"the plateau reading's clock (a derived reading that sim-test.js checks), not a movement",
 "tour 4 x @07:25":"the plateau reading's clock (a derived reading that sim-test.js checks; 07:15 until roadmap step 4b, when the II and III Columns march at seven), not a movement",
 "event davout @08:45-09:15":"the event's window, the leading brigade's arrival about nine as Stutterheim and the Moniteur's remarks have it (question 177 (b)): friant@1's row judges 05:00-09:00 and L4b keeps its cites inside it; the window's start and end, a quarter of an hour either side of nine, are this map's",
 "event telnitz dispute @06:30":"Schönhals's left wing off at half past six (1873, pp. 157-159), one side of the event's dispute (question 201): it dates the wing's departure, not Kienmayer's attack, which legrand@1 and kienmayer@1 judge at 07:00",
 "event telnitz dispute @08:00":"Davout's Telnitz under vigorous attack by about eight (no. 127), a bound on the attack, one side of the event's dispute (question 201); legrand@1 and kienmayer@1 judge it at 07:00",
 "event sokolnitz dispute @08:30":"Mikhailovsky-Danilevsky's Langeron engaging at half past eight (1844, p. 179), one side of the event's dispute (question 201); lang@2 judges the attack at 08:00",
 "event sokolnitz dispute @09:00":"Schönhals's III Column at Sokolnitz only after the Pratzen attack began, about nine (1873, p. 160), one side of the event's dispute (question 201); prz@2 judges the attack at 08:00",
 "event pratzeberg dispute @09:00":"the start of the plateau fight about nine (Stutterheim; so Schönhals), from which the readings count its two or three hours: a side of the event's dispute (question 201), not the Pratzeberg's taking, which kollo@5 judges at 11:00",
 "event davout-resumes dispute @13:00":"Mikhailovsky-Danilevsky's one o'clock for Napoleon's order to Davout (1844, p. 196), one side of the event's dispute (question 201); friant@7 judges this map's 12:30",
 "event sokolnitz-falls dispute @16:00":"Przybyszewski's men fighting until four by his report (Kutuzov, documents, 1951, pp. 269-270), a bound, one side of the event's dispute (question 201); friant@8 and sthilaire@8 judge this map's 14:00",
 "event sokolnitz-falls dispute @15:00":"Thiébault wounded beyond the castle about three (1894, pp. 465-466), a bound, one side of the event's dispute (question 201); friant@8 and sthilaire@8 judge this map's 14:00",
 "event augezd dispute @14:00":"Vandamme's division entering Augezd towards two by Vincent, as Thiébault reports him (1894, p. 508), one side of the event's dispute (question 201); vandamme@8 judges this map's 14:30",
 "event raigern @04:00-04:45":"the division at Raigern at the day's start, the state the event names (since the night), not the departure that friant@1 dates",
 "command fr@4: Bernadotte's corps forward @12:00":"Ségur's noon for I Corps' advance (1877, t. II, pp. 467-468), one side of a disputed hour: the engine moves drouet@3 and rivaud@3 with Soult's attack (08:45), as Stutterheim has it (pp. 55-56); Mikhailovsky-Danilevsky has the corps with Soult from the start",
 "plan fr.cost @09:00":"a counterfactual (\"if Legrand had broken before nine o'clock\"), not a dated movement",
 "event decision dispute @08:30":"Thiébault's half past eight for the aide's report before the signal (1894, p. 504): the decision's hour in a source, one side of the event's dispute (the final audits' WP-01, CL-HIS-06; until then in its why), not a movement; the climb it releases is judged at 08:45 (sthilaire@3, vandamme@3)",
 "event decision dispute @08:00":"Ségur's divisions appearing at eight (t. II, p. 466), one side of the event's dispute (WP-01, CL-HIS-06): a memoir's hour, not a movement; sthilaire@3 and vandamme@3 judge the climb at 08:45",
 "event decision dispute @09:00":"Stutterheim's French columns moving about nine (pp. 60-61), the hour Schönhals gives the order to attack (pp. 159-161), one side of the event's dispute (WP-01, CL-HIS-06); sthilaire@3 and vandamme@3 judge the climb at 08:45",
 "event soult dispute @08:00":"Ségur's divisions appearing at eight (t. II, p. 466), one side of the climb's dispute (WP-01, CL-HIS-06): sthilaire@3 and vandamme@3 judge the climb at 08:45",
 "event soult dispute @08:30":"Thiébault's half past eight for the aide's report before the signal (1894, p. 504), one side of the climb's dispute (WP-01, CL-HIS-06): sthilaire@3 and vandamme@3 judge the climb at 08:45",
 "event soult dispute @09:00":"Stutterheim's French columns moving about nine (pp. 60-61), the hour Schönhals gives the order to attack (pp. 159-161), one side of the climb's dispute (WP-01, CL-HIS-06): sthilaire@3 and vandamme@3 judge the climb at 08:45",
 "event ice dispute @14:30":"Schönhals's whole left wing past the Satschan dam by half past two (1873, p. 169), one side of the ice's dispute (WP-01, CL-HIS-06; until then in PHASES[8]'s line alone); heightguns@8 judges the firing at 15:00",
 "event ice dispute @15:30":"Thiébault's end of the firing about half an hour after three (t. III, pp. 465-466), with the drowning in its last half hour (p. 466), one side of the ice's dispute (WP-01, CL-HIS-06); heightguns@8 judges the firing at 15:00",
 "source-note refs.3 @08:30":"Thiébault's half past eight for the aide's report before the signal, restated in the sources note (as event decision why @08:30)",
 "event kamensky dispute @09:30+":"when Langeron heard of the turn, just after half past nine in his memoirs (scan p. 30, S17.2), about half past ten in his report (scan pp. 53-54, S17.7): not the turn's own hour, which kamensky@3 judges at 09:15; his ride at 10:30 is lang@4's",
 "event kamensky dispute @10:30":"when Langeron heard of the turn, just after half past nine in his memoirs (scan p. 30, S17.2), about half past ten in his report (scan pp. 53-54, S17.7): not the turn's own hour, which kamensky@3 judges at 09:15; his ride at 10:30 is lang@4's",
 "timeline 4: Kamensky turns his brigade about @09:30+":"when Langeron heard of the turn, just after half past nine in his memoirs (scan p. 30, S17.2), about half past ten in his report (scan pp. 53-54, S17.7): not the turn's own hour, which kamensky@3 judges at 09:15; his ride at 10:30 is lang@4's",
 "timeline 4: Kamensky turns his brigade about @10:30":"when Langeron heard of the turn, just after half past nine in his memoirs (scan p. 30, S17.2), about half past ten in his report (scan pp. 53-54, S17.7): not the turn's own hour, which kamensky@3 judges at 09:15; his ride at 10:30 is lang@4's",
 "source-note body.5 @09:30+":"when Langeron heard of the turn, just after half past nine in his memoirs (scan p. 30, S17.2), about half past ten in his report (scan pp. 53-54, S17.7): not the turn's own hour, which kamensky@3 judges at 09:15; his ride at 10:30 is lang@4's",
 "source-note body.5 @10:30":"when Langeron heard of the turn, just after half past nine in his memoirs (scan p. 30, S17.2), about half past ten in his report (scan pp. 53-54, S17.7): not the turn's own hour, which kamensky@3 judges at 09:15; his ride at 10:30 is lang@4's",
 "event canals dispute @16:00":"Langeron's memoirs, about four for the crossing (scan p. 38, S18.4), the other side of the event's dispute: lang@9 judges his report's half past three",
 "event przybyszewski-taken @16:00":"the event's own clock, his capture by his own answer (1913, p. 34, S19.5): no move; the column's marker, broken by Kobelnitz since 14:30, leaves the map as phase 9 opens",
 "event przybyszewski-taken dispute @16:00":"the event's clock restated in its dispute: no move (as the event's clock)",
 "event przybyszewski-taken dispute @15:00":"General Lochet's surrender at three (Friant, 1857, p. 101, S17.11) and the adjutant's earliest (1912, p. 57, S19.6), sides of the event's dispute: no move",
 "event przybyszewski-taken dispute @17:00":"the adjutant's latest, the fifth hour (1912, p. 57, S19.6), a side of the event's dispute: no move",
 "event bagration-ordered @16:00":"the order's hour as Langeron gives it (scan p. 45, S19.1), when it reaches Bagration on the height toward Rausnitz: his march is bag@9's",
 "event field-ride @17:00-18:00":"the interval is this map's 'after dark' (phase 9): Ségur has the ride end about ten at night, past the day's clock, and no account read says when it began (until 31 December 2026 this said that none gave it an hour); the headquarters' marker does not move",
 "event end @16:30":"the end event's clock, this map's end of organised resistance (as the timeline 8 line): no move of Bagration's (question 180 (b))",
 "event end dispute @16:30":"the end event's dispute restating this map's 16:30: no move of Bagration's (question 180 (b))",
 "event end dispute @15:00":"the Allied report's northern front quiet from three (Materialien 1806, pp. 118-119), a side of the end's dispute: it dates no move of Bagration's (16:30 is this map's end of organised resistance, after Sokolov, and bag@8 has no dated departure since roadmap step 4b; question 180)",
 "source-note body.5 @11:15":"the other side of the named conflict guard_cav@6 (decision 42): the event's time, restated",
 "event guard-broken dispute @11:15":"the other side of the named conflict guard_cav@6 (decision 42), restated in the event's dispute: this map's 11:15",
 "event guard-attack dispute @12:00":"Schönhals's bound for the named conflict guard_cav@6, restated in the attack's dispute (as body.5's noon, which bag@6 cites; in its why until the final audits' WP-01, CL-HIS-06)",
 "event guard-broken dispute @12:00":"Schönhals's bound for the named conflict guard_cav@6, restated in the event's dispute (as body.5's noon, which bag@6 cites)",
 "timeline 6: The Russian Guard attacks Vandamme; @12:00":"Schönhals's bound for the named conflict guard_cav@6, restated in the phase line (as body.5's noon, which bag@6 cites)",
 "anchor guard_cav@6 act @11:15":"the other side of the named conflict guard_cav@6 (decision 42), restated in the act: this map's 11:15",
 /* roadmap step 2 (decision 125 (a)): the other sides restated where the disputed hours are now marked (the two events' dispute, the three
    phase lines); each conflict's own time is cited by its row. They follow the body.5 entries above rather than being cited by the conflict
    rows: a REVIEW row judges one side, its text time (L4b keeps every cite inside it), and the side restated here is the engine's own
    timing, which the move keeps (decision 42); citing it would mean changing the row's time and so its verdict */
 "timeline 0: The disposition orders the Allied columns @04:00":"the phase line's mark at the phase's start, not a time of any column's move: the line states the disposition's order to march at seven and the night's noise Thiébault records; the columns' departures are judged at seven by dok@1, lang@1 and prz@1 (question 176 (b))",
 "timeline 6: Bessières and Rapp charge and meet @11:15":"the other side of the named conflict guard_cav@6 (decision 42), restated in the phase line's text: the event's time, where guard_cav@6 arrives. Not cited by guard_cav@6 (as body.5 @11:15): that row judges the sources' 13:00, and L4b keeps its cites inside it"
};
/* ---- the timed strings the extractor does not read, by class (rule L1); a class that covers nothing fails ---- */
const EXCLUDED_PATHS=[   /* [name, path class, reason] */
 ["tm",/^FORMATIONS\.[^.]+\.track\.\d+\.tm\./,"the engine's own timing input and its evidence: --times (each quote resolved) and the movement audit judge it"],
 ["phase clocks",/^PHASES\.\d+\.clock$/,"the phase's window: rule L6 asserts it equals t0 - t1"],
 ["tolWhy",/^EVENTS\.\d+\.tolWhy$/,"the suite's tolerance reason (sim-test.js), never shown"],
 ["analysis.js comments",/^\(comment\) analysis\.js:/,"code documentation in analysis.js, never shown"]
];
/* the three internal disagreements of section M (owner decision 42): settled against the sources, or left unresolved,
   keeping today's timing, when the sources could not be read. Kamensky's drive off the crest (kamensky@4) is dated by the
   same timeline entry as his turn, so it stays with that conflict. Each must cite SOURCE_NOTE's open question (L8).
   Roadmap step 4 (decision 125 (b)) read the sources: dok@1 is settled (the I Column departs at 07:00, as the disposition
   ordered and Buxhowden's and Kutuzov's reports give it) and leaves the list; guard_cav@6 is now a disagreement between the
   sources and this map's 11:15 (Rapp and Ségur about 13:00; Schönhals by about noon), kept; it stands for the whole Guard fight
   (rg_cav@6, rg_inf@6, rg_inf@7 and guard_inf@6 move in the same window on this map, their rows judging this map's own phase lines, which
   name the sources' hours as disputed); kamensky@3 and @4 stay internal
   (no account read gives the hour of the turn). lang@1 and prz@1 joined it in step 4 (question 176's default) and left it in step 4b
   (question 176 (b)): the engine departs both at the disposition's seven, grade B; friant@1 and friant@2 joined it in step 4 (question 177's
   default) and left it in step 4b (question 177 (b)): the engine sends Friant's division from Raigern at five and has Telnitz retaken at half
   past nine (friant@3, the retaking anchor re-keyed to phase 3), as Davout's reports have it; and bag@6 (question 180): Schönhals has Bagration's battalions fall back after an attack
   toward noon, and this map keeps 11:15. body.5's 12:00 is cited by bag@6 (L8); the same sentence's noon for the Guard's fight (Schönhals's
   bound for guard_cav@6) shares that ref and time, so it is cited, not allowed (the ledger is by ref and time) */
/* kamensky@3 and kamensky@4 left it on 26 December 2026 (the history audit, question 5): the track turns the brigade from 09:15, once the French are up, and has it on the
   crest at 09:45, the event's hour, so the map's own texts agree; no account read gives either hour, which the event's dispute says */
const CONFLICTS=["bag@6","guard_cav@6"];
/* 2C precondition (docs/STAGE2_SPEC.md section M.13), rules D1, F1 and F2: a derived arrival (dated departure, no dated
   arrival) is at the tactical rate (a design value, unsourced), or at the ceiling only for the legs named here, flagged, or at
   its own moveMin only for the legs named in MOVEMIN_DERIVED. The two climbs are a dating question (the Kamensky
   passage), not a rate one: they wait on the sources. Bagration's withdrawal (bag@8) was one too until roadmap step 4b, when its dated
   departure, which no source gave, was dropped (question 180 (b)), and bag@9 with it left NEAR_CEILING. The dated legs forced to 80% of
   the ceiling or more by a following default stay open too (FORCED_DATED, computed and asserted; c_gren@8 left it in step 4b, its
   preceding arrival no longer dated, question 181 (b)), and every other leg at 80% or more is named with its reason (NEAR_CEILING). Any other rule, a named leg moving off its rule, or an unnamed leg reaching 80% fails --check. */
/* kamensky@3 joined it in the final audits' Stage 4 (owner decision 286 (a), CL-HIS-07): the brigade marches with the II Column until the
   08:45 phase opens and then turns (a declared hold, data.js); its status there, countermarch, is not battle order (BATTLE_ORDER), so its
   derived arrival is at the ceiling, 08:53, flagged; until then the default rule had it turn from 08:00, before the French climb its act
   names. Its named conflict (CONFLICTS) is unchanged: the turn stays early against the timeline's c. 09:45 */
const CEILING_FLAGGED=["sthilaire@3","vandamme@3","kamensky@3"];
const FORCED_DATED=["kollo@5"];
const MOVEMIN_DERIVED={   /* gqg@6 was the one named here (docs/STAGE2_SPEC.md section M.13) until 27 December 2026: its arrival is dated now */
};
const NEAR_CEILING={   /* prz@2 since 24 December 2026 (#121); the owner's word for it as it stands, 31 December 2026 (CHANGELOG.md, the release audit) */
 "prz@2":"its commander's report has the III Column leave its camp by Pratzen at seven, pass through the village and be in action from eight (Kutuzov, documents, 1951, pp. 269-270): with the camp and the village where that report and Stutterheim (1806, p. 38) put them since 24 December 2026, 3.6 km from the village to the castle in what is left of the hour, 4.5 km/h. The two hours are unchanged; Schönhals (1873, p. 160) has its head at Sokolnitz only about nine, a slower march",
 "guard_inf@6":"its own moveMin of 60, unchanged since Stage 1B (docs/STAGE2_SPEC.md section M.13, :1344)"
};
const NEAR_SHARE=0.8;
const TOL=15;
function judge(kind,from,to,w){
  const s=w[0], e=w[1], hi=to==null?Infinity:to;
  if(!kind) return ["undetermined",null];
  if(kind==="start"){ if(s<=from-TOL) return ["early",from-s]; if(s>=hi+TOL) return ["late",hi-s]; return ["consistent",null]; }
  if(kind==="arrival"){ if(e<=from-TOL) return ["early",from-e]; if(e>=hi+TOL) return ["late",hi-e]; return ["consistent",null]; }
  if(kind==="during"){ if(e<=from-TOL) return ["early",from-e]; if(s>=hi+TOL) return ["late",hi-s]; return ["consistent",null]; }
  if(kind==="span"){ if(e<=hi-TOL) return ["early",hi-e]; if(s<=from-TOL) return ["early",from-s];
    if(s>=from+TOL) return ["late",from-s]; if(e>=hi+TOL) return ["late",hi-e]; return ["consistent",null]; }
  throw new Error("unknown kind "+kind);
}
const MOTION=/\b(march|marches|marching|climbs|advances|falls back|retreats|escapes|pursues|moves|crosses|wheels|comes down|withdraws|follows|attacks|charges|presses|closes|breaks|retakes|seizes|turns)\b/i;
function audit(M){
  M=M||X; const rows=[];
  Object.entries(M.FORMATIONS).forEach(([id,f])=>{ if(!f.track) return; const A=M.anchorList(id);
    A.forEach((b,k)=>{ if(k===0||!b.p||!A[k-1].p) return; const a=A[k-1], w=M.legWindow(a,b);
      const m=Math.hypot(b.p[0]-a.p[0],b.p[1]-a.p[1])*M.GEOREF.KM_PER_MAP*1000, e=f.track[b.ph], key=id+"@"+b.ph, r=REVIEW[key];
      let v,from=null,to=null,size=null,ev="",note="",flag="",was=null,kind=null;
      if(r){ [was,kind,from,to,ev,note,flag]=r; [v,size]=judge(kind,from,to,w); }
      else if(m<250){ v="minor"; note="under 250 m of movement"; }
      else if(b.ph===9){ v="nightfall"; note="the phase-9 (after dark) position; reached at 17:00"; ev="data.js:125"; }
      else { v="undetermined"; note="no timed statement about this action"; }
      const actPhase=v==="undetermined"&&!!e.act&&MOTION.test(e.act);
      rows.push({key,id,side:f.nation==="fr"?"fr":"al",ph:b.ph,from:a.ph,start:w[0],end:w[1],moveMin:b.moveMin||null,metres:Math.round(m),
        act:(e.act||"").slice(0,140),actLine:e.act?lineOf(e.act.slice(0,50)):"",verdict:v,was:was||v,kind,textFrom:from,textTo:to,size,evidence:ev||"",note:note||"",
        creep:flag==="creep"&&from!=null&&w[0]<=from-TOL,creepResolved:flag==="creep"&&!(from!=null&&w[0]<=from-TOL),actPhase,
        tm:b.tm||null,arrDerived:!!b.arrDerived,conflict:CONFLICTS.includes(key)});
    }); });
  return rows;
}
Object.assign(module.exports,{audit,REVIEW,REVIEW_CITES,ALLOW_TIMED,EXCLUDED_PATHS,CONFLICTS,CEILING_FLAGGED,FORCED_DATED,MOVEMIN_DERIVED,NEAR_CEILING});
if(require.main===module&&!["--evidence","--times","--check"].some(a=>process.argv.includes(a))){
  const rows=audit(), cnt=(f)=>rows.filter(f).length, V=["consistent","early","late","undetermined","minor","nightfall"];
  console.log("movement anchors: "+rows.length);
  console.log("  "+V.map(v=>v+" "+cnt(r=>r.verdict===v)).join(", ")+"; creep "+cnt(r=>r.creep)+"; undetermined whose act describes the move in its phase "+cnt(r=>r.actPhase));
  ["fr","al"].forEach(sd=>console.log("  "+sd+": "+V.map(v=>v+" "+cnt(r=>r.side===sd&&r.verdict===v)).join(", ")));
  const byPh={}; rows.forEach(r=>{ const o=byPh[r.ph]=byPh[r.ph]||{}; o[r.verdict]=(o[r.verdict]||0)+1; });
  Object.keys(byPh).forEach(ph=>console.log("  phase "+ph+" ("+P[ph].clock+"): "+V.filter(v=>byPh[ph][v]).map(v=>v+" "+byPh[ph][v]).join(", ")));
  const early=rows.filter(r=>r.verdict==="early").map(r=>r.size); early.sort((a,b)=>a-b);
  console.log("  early by (min): "+early.join(", ")+"; median "+early[Math.floor(early.length/2)]);
  rows.filter(r=>r.verdict==="early"||r.verdict==="late").forEach(r=>console.log("   "+r.key.padEnd(15)+" "+r.verdict+" "+r.size+" min | engine "+hm(r.start)+"-"+hm(r.end)+" | text "+(r.textFrom!=null?hm(r.textFrom):"")+(r.textTo!=null&&r.textTo!==r.textFrom?"-"+hm(r.textTo):"")+" | "+r.evidence));
  const md=process.argv.indexOf("--md"); if(md>0){
    const L=["| anchor | side | engine window (departure-arrival) | explicit time | moved m | act (shown during the anchor's phase) | text time | what the text dates | verdict | minutes | section M verdict | evidence (when section M was written) | note |","|---|---|---|---|---:|---|---|---|---|---:|---|---|---|"];
    const tt=v=>v==null?"":Array.isArray(v)?v.map(hm).join("-"):hm(v);
    rows.forEach(r=>L.push("| "+r.key+" | "+r.side+" | "+hm(r.start)+"-"+hm(r.end)+(r.moveMin?" (moveMin "+r.moveMin+")":"")+(r.arrDerived?" (arrival derived)":"")+" | "+
      (r.tm?[r.tm.dep!=null?"dep "+tt(r.tm.dep):"",r.tm.at!=null?"at "+tt(r.tm.at):""].filter(Boolean).join(", ")+", grade "+r.tm.gr:"-")+" | "+r.metres+" | "+(r.act?r.act.replace(/\|/g,"/")+" ("+r.actLine+")":"-")+" | "+
      (r.textFrom!=null?hm(r.textFrom):"")+(r.textTo!=null&&r.textTo!==r.textFrom?"-"+hm(r.textTo):(r.textFrom!=null&&r.textTo==null?" onward":""))+" | "+(r.kind||"-")+" | "+r.verdict+(r.creep?" (creep)":"")+(r.creepResolved?" (creep resolved)":"")+(r.actPhase?" (act in phase)":"")+(r.conflict?" (unresolved conflict)":"")+" | "+(r.size==null?"":r.size)+" | "+r.was+" | "+r.evidence+" | "+r.note+" |"));
    fs.writeFileSync(process.argv[md+1],L.join("\n")+"\n"); }
  const j=process.argv.indexOf("--json"); if(j>0) fs.writeFileSync(process.argv[j+1],JSON.stringify(rows,null,1));
}

if(require.main===module&&process.argv.includes("--evidence")){
  Object.entries(F).forEach(([id,f])=>{ if(!f.track) return; const A=X.anchorList(id);
    A.forEach((b,k)=>{ if(k===0||!b.p||!A[k-1].p) return; const a=A[k-1], w=X.legWindow(a,b), t0=P[b.ph].t0, t1=P[b.ph].t1;
      const mine=ST.filter(s=>s.forms.includes(id)&&s.a>=t0&&s.a<t1);
      const inWin=ST.filter(s=>s.forms.includes(id)&&s.a>=w[0]&&s.a<t0);
      console.log(id+"@"+b.ph+"  move "+hm(w[0])+"-"+hm(w[1])+"  | "+(f.track[b.ph].act||"").slice(0,90));
      mine.forEach(s=>console.log("   in phase: "+hm(s.a)+(s.b&&s.b!==s.a?"-"+hm(s.b):"")+(s.after?"+":"")+" ["+short(s.src,60)+" "+s.where+"] "+s.text.slice(0,110)));
      inWin.forEach(s=>console.log("   in window: "+hm(s.a)+(s.b&&s.b!==s.a?"-"+hm(s.b):"")+" ["+short(s.src,60)+" "+s.where+"] "+s.text.slice(0,110)));
    }); });
}

/* ---- explicit times: evidence resolved to file:line (decision 41) ---- */
function quoteAt(q){   /* the statement itself, never the tm entry that quotes it */
  for(const f of ["data.js","analysis.js"]){ const i=SRC[f].findIndex(l=>l.includes(q)&&!l.includes("tm:{")); if(i>=0) return f+":"+(i+1); }
  return null; }
function times(M){
  M=M||X; const out=[];
  Object.entries(M.FORMATIONS).forEach(([id,f])=>{ if(!f.track) return; M.anchorList(id).forEach((b,k,A)=>{ if(!b.tm) return; const tm=b.tm;
    const ev=(tm.ev||[]).map(q=>({q,at:quoteAt(q)}));
    const bad=[]; if(!ev.length) bad.push("no evidence"); ev.forEach(e=>{ if(!e.at) bad.push("evidence not found in the sources: "+e.q); });
    if(!/^[ABC]$/.test(tm.gr||"")) bad.push("no timing grade"); if(!/^(source|app narrative, unsourced)$/.test(tm.basis||"")) bad.push("no basis");
    const tt=v=>v==null?null:Array.isArray(v)?v.map(hm).join("-"):hm(v);
    out.push({key:id+"@"+b.ph,dep:tt(tm.dep),at:tt(tm.at),window:hm(b.w[0])+"-"+hm(b.w[1]),arrDerived:!!b.arrDerived,gr:tm.gr,basis:tm.basis,ev,note:tm.note||"",bad}); }); });
  return out;
}
module.exports.times=times;
if(require.main===module&&process.argv.includes("--times")){
  times().forEach(t=>{ console.log(t.key.padEnd(14)+" "+t.window+(t.arrDerived?" (arrival derived)":"")+" | dep "+(t.dep||"-")+", at "+(t.at||"-")+" | grade "+t.gr+" | "+t.basis);
    t.ev.forEach(e=>console.log("    "+(e.at||"NOT FOUND")+"  \""+e.q+"\""));
    t.bad.forEach(x=>console.log("    ! "+x)); });
}

/* ---- the regression (--check): every rule named in the header, on a loaded model (the live one, or a copy under test) ---- */
function parseCite(c){ const m=/^(.*\S) @(\d\d):(\d\d)(?:-(\d\d):(\d\d))?(\+)?$/.exec(String(c)); if(!m) return null;
  const a=+m[2]*60+ +m[3], b=m[4]!==undefined?+m[4]*60+ +m[5]:(m[6]?null:a); return {ref:m[1],a,b,after:!!m[6]}; }
function citeTimes(q){ return q.b!=null&&q.b!==q.a?[q.a,q.b]:[q.a]; }
function resolve(L,c){
  const q=parseCite(c); if(!q) return {err:"malformed cite \""+c+"\" (\"<ref> @HH:MM[-HH:MM][+]\")"};
  const refs=[...new Set(L.filter(s=>s.ref.startsWith(q.ref)).map(s=>s.ref))];
  let ref=refs.includes(q.ref)?q.ref:null;
  if(!ref){ const free=refs.filter(r=>{ const i=r.indexOf(": "); return i>=0&&q.ref.length>i+2; });
    if(!free.length) return {err:"no live statement is \""+q.ref+"\""+(q.ref.indexOf(": ")>=0?" or begins so":"")};
    if(free.length>1) return {err:"\""+q.ref+"\" is ambiguous: it begins "+free.length+" statements"};
    ref=free[0]; }
  const hits=L.filter(s=>s.ref===ref), s=hits.find(s=>s.a===q.a&&s.b===q.b&&s.after===q.after);
  if(!s) return {err:"\""+short(ref,60)+"\" ("+hits[0].where+") no longer carries "+tstr(q)+" (it carries "+[...new Set(hits.map(tstr))].join(", ")+")"};
  return {s,q};
}
/* L9 (roadmap step 5): the text each cite and allowance resolves to, hashed (sha1, 12 hex digits), and the reviewed record of it */
const TEXT_PATH=path.join(__dirname,"chronology-text.json");
function citeTexts(M,L){ L=L||extract(M||X).filter(s=>!s.weak); const out={}, H=t=>require("crypto").createHash("sha1").update(String(t)).digest("hex").slice(0,12);
  Object.values(REVIEW_CITES).forEach(a=>a.forEach(c=>{ const r=resolve(L,c); if(!r.err) out[c]=H(r.s.text); }));
  Object.keys(ALLOW_TIMED).forEach(c=>{ const r=resolve(L,c); if(!r.err) out[c]=H(r.s.text); });
  return out; }
function citeTextFile(){ try{ return JSON.parse(fs.readFileSync(TEXT_PATH,"utf8")).texts||{}; }catch(e){ return {}; } }
function valueAt(M,p){ let v=M; for(const k of p.split(".")){ if(v==null) return undefined; v=v[k]; } return v; }
function checkModel(M){
  M=M||X; const bad=[], out=[], rows=audit(M), S=extract(M), L=S.filter(s=>!s.weak), INV=inventory();
  const key=s=>s.ref+" @"+tstr(s);
  /* the verdicts, the explicit times and the conflicts (since section M) */
  rows.filter(r=>(r.verdict==="early"||r.verdict==="late")&&!r.conflict).forEach(r=>bad.push(r.key+" is "+r.verdict+" by "+Math.abs(r.size)+" min (engine "+hm(r.start)+"-"+hm(r.end)+")"));
  const T=times(M); T.forEach(t=>t.bad.forEach(x=>bad.push(t.key+": "+x)));
  CONFLICTS.forEach(k=>{ if(!rows.find(r=>r.key===k)) bad.push("named conflict "+k+" is not an anchor"); });
  /* L1: every timed string literal and comment of data.js and analysis.js is read, or excluded by a class */
  const readPaths=new Set(S.map(s=>s.path).filter(Boolean)), classN=EXCLUDED_PATHS.map(()=>0); let timedN=0, readN=0;
  INV.items.forEach(it=>{ if(!timesIn(it.value).length) return; timedN++;
    if(!it.comment&&valueAt(M,it.path)!==it.value) bad.push("L1 "+it.where+" "+(it.path||"(no path)")+": the inventory's literal is not the model's value at that path: \""+short(it.value,50)+"\"");
    const c=EXCLUDED_PATHS.findIndex(([,re])=>re.test(it.path)); if(c>=0){ classN[c]++; return; }
    if(readPaths.has(it.path)) readN++; else bad.push("L1 "+it.where+" "+(it.path||"(no path)")+": a timed string the check does not read: \""+short(it.value,60)+"\""); });
  EXCLUDED_PATHS.forEach(([name,re,why],c)=>{ if(!classN[c]) bad.push("L1 the exclusion class \""+name+"\" ("+re+") covers no timed string: remove it"); if(!why) bad.push("L1 the exclusion class \""+name+"\" gives no reason"); });
  /* L3 and L5: every cite resolves; the two tables name the same movement anchors */
  const anchors=new Set(); Object.keys(M.FORMATIONS).filter(id=>M.FORMATIONS[id].track).forEach(id=>M.anchorList(id).forEach((b,k,A)=>{ if(k>0&&b.p&&A[k-1].p) anchors.add(id+"@"+b.ph); }));
  Object.keys(REVIEW).forEach(k=>{ if(!anchors.has(k)) bad.push("L5 REVIEW row "+k+" is not a movement anchor"); if(!REVIEW_CITES[k]) bad.push("L5 REVIEW row "+k+" has no REVIEW_CITES entry"); });
  Object.keys(REVIEW_CITES).forEach(k=>{ if(!REVIEW[k]) bad.push("L5 REVIEW_CITES names "+k+", which has no REVIEW row"); });
  const cited=new Map(), allowed=new Map(); let nCites=0;
  Object.entries(REVIEW_CITES).forEach(([k,a])=>a.forEach(c=>{ nCites++; const r=resolve(L,c); if(r.err) bad.push("L3 "+k+": "+r.err); else { const kk=key(r.s); cited.set(kk,(cited.get(kk)||[]).concat(k)); } }));
  Object.entries(ALLOW_TIMED).forEach(([c,why])=>{ if(!why) bad.push("L3 ALLOW_TIMED \""+c+"\" gives no reason");
    const r=resolve(L,c); if(r.err) bad.push("L3 ALLOW_TIMED: "+r.err+": remove or update the entry"); else allowed.set(key(r.s),c); });
  /* L9 (roadmap step 5): each cite's and allowance's statement is the text it was reviewed against */
  { const want=citeTextFile(), have=citeTexts(M,L);
    Object.keys(have).forEach(c=>{ if(!(c in want)) bad.push("L9 \""+short(c,70)+"\": no reviewed text recorded (review its row or entry, then --rehash --write)");
      else if(want[c]!==have[c]) bad.push("L9 \""+short(c,70)+"\": its statement's text has changed since it was reviewed (review its row or entry, then --rehash --write)"); });
    Object.keys(want).forEach(c=>{ if(!(c in have)) bad.push("L9 chronology-text.json names \""+short(c,70)+"\", which no row cites and no entry allows (or it no longer resolves): --rehash --write"); }); }
  /* L2: every live timed statement is cited or allow-listed, not both */
  const live=new Map(); L.forEach(s=>{ if(!live.has(key(s))) live.set(key(s),s); });
  live.forEach((s,kk)=>{ if(!cited.has(kk)&&!allowed.has(kk)) bad.push("L2 "+s.where+" \""+short(s.ref,70)+"\" @"+tstr(s)+": a timed statement no REVIEW row cites (REVIEW_CITES) and ALLOW_TIMED does not name");
    if(cited.has(kk)&&allowed.has(kk)) bad.push("L2 \""+allowed.get(kk)+"\" is allow-listed but cited by "+cited.get(kk).join(", ")+": remove the ALLOW_TIMED entry"); });
  /* L4: a row's text times are times of what it cites; L4b: every cite inside its row's text times */
  Object.entries(REVIEW).forEach(([k,r])=>{ const kind=r[1], from=r[2], to=r[3]; if(!kind) return;
    const qs=(REVIEW_CITES[k]||[]).map(parseCite).filter(Boolean), ts=new Set(qs.flatMap(citeTimes));
    if(!ts.has(from)) bad.push("L4 "+k+": its text time "+hm(from)+" is not a time of the statements it cites");
    if(to!=null&&to!==from&&!ts.has(to)) bad.push("L4 "+k+": its text time "+hm(to)+" is not a time of the statements it cites");
    qs.forEach(q=>{ const qb=q.b==null?Infinity:q.b; if(qb<from||(to!=null&&q.a>to)) bad.push("L4b "+k+": cites \""+q.ref+"\" @"+tstr(q)+", outside its text times "+hm(from)+(to!=null?(to!==from?"-"+hm(to):""):" onward")); }); });
  /* L6: the phase clocks */
  M.PHASES.forEach((p,i)=>{ if(/\d/.test(p.clock||"")&&p.clock!==hm(p.t0)+" - "+hm(p.t1)) bad.push("L6 phase "+i+": its clock \""+p.clock+"\" is not "+hm(p.t0)+" - "+hm(p.t1)); });
  /* L8: each named conflict stays disclosed */
  CONFLICTS.forEach(k=>{ const r=REVIEW[k]; if(!r){ bad.push("L8 named conflict "+k+" has no REVIEW row"); return; }
    if(!(REVIEW_CITES[k]||[]).some(c=>{ const q=parseCite(c); return q&&q.ref.startsWith("source-note ")&&q.a===r[2]; })) bad.push("L8 named conflict "+k+": its row does not cite SOURCE_NOTE at its own time "+hm(r[2])); });
  /* D1: the derived arrivals, by rule and by name */
  const ids=Object.keys(M.FORMATIONS).filter(id=>M.FORMATIONS[id].track);
  const derived=[]; ids.forEach(id=>M.anchorList(id).forEach(b=>{ if(b.arrDerived) derived.push({key:id+"@"+b.ph,b}); }));
  derived.forEach(d=>{ const rule=d.b.arrRule, flagged=CEILING_FLAGGED.includes(d.key);
    if(rule==="ceiling"&&!flagged) bad.push(d.key+": derived arrival at the ceiling, not named in CEILING_FLAGGED");
    if(rule==="ceiling"&&!d.b.arrFlag) bad.push(d.key+": at the ceiling without a flag");
    if(flagged&&rule!=="ceiling") bad.push(d.key+": named in CEILING_FLAGGED but its arrival is "+rule);
    if(rule==="moveMin"&&!MOVEMIN_DERIVED[d.key]) bad.push("D1 "+d.key+": derived arrival at its own moveMin, not named in MOVEMIN_DERIVED (a derived arrival is at the tactical rate unless named)");
    if(!["tactical","ceiling","moveMin"].includes(rule)) bad.push("D1 "+d.key+": derived arrival by an unknown rule "+rule); });
  CEILING_FLAGGED.forEach(k=>{ if(!derived.find(d=>d.key===k)) bad.push("flagged leg "+k+" has no derived arrival"); });
  Object.entries(MOVEMIN_DERIVED).forEach(([k,why])=>{ const d=derived.find(d=>d.key===k);
    if(!why) bad.push("D1 MOVEMIN_DERIVED "+k+" gives no reason");
    if(!d||d.b.arrRule!=="moveMin") bad.push("D1 "+k+": named in MOVEMIN_DERIVED but its arrival is "+(d?d.b.arrRule:"not derived")); });
  /* F1 and F2: the legs at 80% of their ceiling or more */
  const forced=[], near=[];
  ids.forEach(id=>{ const f=M.FORMATIONS[id], A=M.anchorList(id), ceil=M.SPEED_CEIL[f.arm]||5.0;
    A.forEach((b,k)=>{ if(!k||!b.p||!A[k-1].p) return; const a=A[k-1], w=M.legWindow(a,b);
      const km=M.legPath(a,b).len*M.GEOREF.KM_PER_MAP, min=w[1]-w[0], share=min>0?km/(min/60)/ceil:Infinity, kk=id+"@"+b.ph;
      if(share>=NEAR_SHARE){ near.push({key:kk,share}); if(!b.arrDerived&&a.tm&&a.tm.at!=null) forced.push(kk); } }); });
  forced.filter(k=>!FORCED_DATED.includes(k)).forEach(k=>bad.push("F1 "+k+": a dated leg forced to 80% of its ceiling or more, not named in FORCED_DATED"));
  FORCED_DATED.filter(k=>!forced.includes(k)).forEach(k=>bad.push("F1 "+k+": named in FORCED_DATED but no longer a dated leg at 80% of its ceiling or more"));
  near.filter(n=>!CEILING_FLAGGED.includes(n.key)&&!FORCED_DATED.includes(n.key)&&!NEAR_CEILING[n.key]).forEach(n=>bad.push("F2 "+n.key+": at "+Math.round(n.share*100)+"% of its ceiling, named nowhere (CEILING_FLAGGED, FORCED_DATED, NEAR_CEILING)"));
  Object.entries(NEAR_CEILING).forEach(([k,why])=>{ if(!why) bad.push("F2 NEAR_CEILING "+k+" gives no reason");
    if(!near.find(n=>n.key===k)) bad.push("F2 "+k+": named in NEAR_CEILING but below 80% of its ceiling");
    if(CEILING_FLAGGED.includes(k)||FORCED_DATED.includes(k)) bad.push("F2 "+k+": named in NEAR_CEILING and in CEILING_FLAGGED or FORCED_DATED"); });
  /* M1: the movement audit, on world.js's cover (built once per model) */
  if(!M.__coverBuilt){ M.buildCover(); M.__coverBuilt=true; }
  const mv=M.auditMovement(); mv.forEach(p=>bad.push("M1 movement audit: "+p.id+" "+p.leg+" "+p.why+(p.why==="rate"?" ("+p.kmh.toFixed(2)+" km/h over "+p.ceil+")":"")));
  /* the report */
  const early=rows.filter(r=>r.verdict==="early"), late=rows.filter(r=>r.verdict==="late"), withText=rows.filter(r=>r.kind);
  out.push("chronology: "+withText.length+" moves with a timed statement: "+rows.filter(r=>r.kind&&r.verdict==="consistent").length+" consistent, "+
    early.length+" early, "+late.length+" late; unresolved conflicts (decision 42, allowed by name): "+CONFLICTS.map(k=>{ const r=rows.find(q=>q.key===k); return k+" "+(r?r.verdict:"?"); }).join(", ")+
    "; explicit times "+T.length);
  const rowsCiting=Object.values(REVIEW_CITES).filter(a=>a.length).length, nCited=[...live.keys()].filter(k=>cited.has(k)).length, nAllowed=[...live.keys()].filter(k=>allowed.has(k)).length;
  out.push("timed statements: "+live.size+" (data.js and analysis.js; "+timedN+" timed strings and comments, "+readN+" read, "+classN.reduce((a,b)=>a+b,0)+" excluded by class: "+
    EXCLUDED_PATHS.map(([name],c)=>classN[c]+" "+name).join(", ")+")");
  out.push("  cited "+nCited+" by "+rowsCiting+" of "+Object.keys(REVIEW).length+" REVIEW rows ("+nCites+" cites), allow-listed "+nAllowed+" (ALLOW_TIMED, "+Object.keys(ALLOW_TIMED).length+" entries)");
  out.push("derived arrivals: "+derived.map(d=>d.key+" "+hm(d.b.w[0])+"-"+hm(d.b.w[1])+" "+d.b.arrRule+(d.b.arrFlag?" (flagged: "+d.b.arrFlag+")":"")+(MOVEMIN_DERIVED[d.key]?" (named in MOVEMIN_DERIVED)":"")).join("; "));
  out.push("forced dated legs: "+forced.join(", ")+"; at 80% of the ceiling or more: "+near.length+" ("+near.map(n=>n.key+" "+Math.round(n.share*1000)/10+"%").join(", ")+")"+(bad.some(x=>/^F[12] /.test(x))?"":", each named"));
  out.push("movement audit (auditMovement: rate, crossings, explicit times): "+mv.length+" findings");
  out.push("still open (a dating question, waiting on the sources): the ceiling-flagged legs "+CEILING_FLAGGED.join(", ")+"; the dated legs forced near the ceiling "+FORCED_DATED.join(", ")+"; the unresolved conflicts "+CONFLICTS.join(", "));
  return {bad,out};
}
module.exports.checkModel=checkModel; module.exports.MODEL_EXTRA=MODEL_EXTRA;
if(require.main===module&&process.argv.includes("--check")){
  const {bad,out}=checkModel(X);
  out.forEach(l=>console.log(l));
  console.log("errors: "+bad.length); bad.forEach(x=>console.log("  ! "+x));
  process.exitCode=bad.length?1:0;
}

/* ---- roadmap step 5 (docs/ROADMAP.md, step 2's and step 4's hand-ons to step 5): REVIEW's evidence column regenerated ----
   node tools/stage2/chronology.js --locate [--write]: each row's evidence is the file:line of the statements its REVIEW_CITES
   resolve to, in their order, each once; a row that cites nothing is located by the inventory path UNCITED_AT names (the
   statement section M judged not to date the move). Without --write it lists the rows whose column is not current; with it, it
   rewrites the column in this file (acorn finds each row's fifth element). A cite that does not resolve is --check's L3 to report. */
const UNCITED_AT={"ahq@6":"FORMATIONS.ahq.track.6.act","bag@8":"PHASES.8.events.2"};
function locate(){
  const L=extract(X).filter(s=>!s.weak), INV=inventory(), out={};
  Object.keys(REVIEW).forEach(k=>{ const cites=REVIEW_CITES[k]||[], w=[];
    if(!cites.length){ const at=UNCITED_AT[k]&&INV.lines.get(UNCITED_AT[k]); out[k]=at||null; return; }
    cites.forEach(c=>{ const r=resolve(L,c); if(!r.err&&!w.includes(r.s.where)) w.push(r.s.where); });
    out[k]=w.length?w.join("; "):null; });
  return out;
}
module.exports.locate=locate;
if(require.main===module&&process.argv.includes("--locate")){
  const live=locate(), me=fs.readFileSync(__filename,"utf8"), ast=acorn.parse(me,{ecmaVersion:2020,allowHashBang:true}), edits=[];
  const decl=ast.body.find(n=>n.type==="VariableDeclaration"&&n.declarations[0].id.name==="REVIEW").declarations[0].init;
  decl.properties.forEach(p=>{ const k=p.key.value, el=p.value.elements[4];
    if(!el||el.type!=="Literal"||typeof el.value!=="string"){ console.log("  ! "+k+": the fifth element is not a string"); return; }
    if(live[k]==null){ console.log("  ! "+k+": cannot be located (a cite does not resolve, or no UNCITED_AT path)"); return; }
    if(el.value!==live[k]){ console.log(k.padEnd(15)+" "+el.value+"  ->  "+live[k]); edits.push([el.start,el.end,JSON.stringify(live[k])]); } });
  console.log("REVIEW evidence: "+(decl.properties.length-edits.length)+" of "+decl.properties.length+" rows current");
  if(process.argv.includes("--write")&&edits.length){ let t=me; edits.sort((a,b)=>b[0]-a[0]).forEach(([a,b,v])=>{ t=t.slice(0,a)+v+t.slice(b); });
    fs.writeFileSync(__filename,t); console.log("rewritten: "+edits.length+" rows"); }
}

/* L9's record (roadmap step 5): node tools/stage2/chronology.js --rehash [--write]: lists the cites and allowances whose statement's text
   differs from the record; --write rewrites tools/stage2/chronology-text.json. Run it only after the rows those cites belong to are
   reviewed against the new text. */
if(require.main===module&&process.argv.includes("--rehash")){
  const have=citeTexts(X), want=citeTextFile(), ch=Object.keys(have).filter(c=>want[c]!==have[c]), gone=Object.keys(want).filter(c=>!(c in have));
  /* each changed cite with the text it now resolves to, for the review the record stands for (the review of b588b37) */
  const L=extract(X).filter(s=>!s.weak); ch.forEach(c=>{ const r=resolve(L,c); console.log("  changed or new: "+c+"\n     now: "+(r.err?r.err:short(r.s.text,240))); }); gone.forEach(c=>console.log("  gone: "+c));
  console.log("chronology-text: "+Object.keys(have).length+" cites and allowances, "+ch.length+" changed or new, "+gone.length+" gone");
  if(process.argv.includes("--write")){ const o={note:"tools/stage2/chronology-text.json (roadmap step 5, check:chronology's L9): each REVIEW_CITES cite's and ALLOW_TIMED entry's statement text, hashed (sha1, 12 hex digits), as its row or entry was last reviewed. Written by node tools/stage2/chronology.js --rehash --write; never by hand.",texts:{}};
    Object.keys(have).sort().forEach(c=>o.texts[c]=have[c]); fs.writeFileSync(TEXT_PATH,JSON.stringify(o,null,1)+"\n"); console.log("written: "+TEXT_PATH); }
}

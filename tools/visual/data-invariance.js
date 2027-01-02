#!/usr/bin/env node
/* Proves which parts of the build changed between two HTML files, declaration by declaration.
   node tools/visual/data-invariance.js <original.html> <patched.html>   (exit 1 if any DATA changed)
   The script is parsed with acorn; every top-level declaration is compared by its exact source
   text. DATA below is the historical, geographic and model foundation (the verified correction
   work): it must be byte-identical. Everything else is rendering or interface, and is listed.
   Since December 2026 each guarded name must also be declared once and never written to (names(), below). */
const fs=require("fs"), path=require("path");
let acorn; try{ acorn=require("acorn"); }catch(e){ acorn=require(path.join(__dirname,"node_modules","acorn")); }
const [A,B]=process.argv.slice(2).map(p=>path.resolve(p));
const DATA={
  "historical datasets":["ASSETS","GEOREF","NATION","CLAIM","CLAIM_FROM_CONF","STATUS","PHASES","FORMATIONS","FEATURES","SOURCE_NOTE",
    "ANALYSIS","COMMAND","KNOW_OVERRIDE","PLANS","ACTS","EVENTS","TOUR","OVERLAYS",
    /* Stage 6B: the historical appearance (appearance.js) */
    "APPEARANCE_GRADE","APPEARANCE_VOCAB","APPEARANCE_SOURCES","DRESS","COMPOSITION","COLOURS_CARRIED","STANDARD_MEASURES",
    /* Stage 8, implementation PR 8E (decision 243 (a)): the claims the drawn artillery rests on, each with its scope (appearance.js) */
    "ORDNANCE",
    /* Stage 8, implementation PR 8G (decision 248 (a)): the claims the drawn buildings rest on, each with its scope (appearance.js) */
    "BUILDINGS"],
  "geography and relief model":["W","M2W","UNITS_PER_KM","GOLDBACH_M","LITAVA_M","BROOKS_M","GOLDBACH,LITAVA,BROOKS","ROADS","WOODS","MARSH",
    "VINEYARD","VILLAGES","CHURCHES","CHAPELS","CREST_M","TERRAIN_LINES","hash2","vnoise","dist2","pnoise","segDist","polyDist","smoothstep","ell",
    /* January 2027, the real ground: the laser model's grid and the meres' shores (ground.js) and what reads them */
    "GROUND5G","MERES","KOBELNITZ_ICE","_GG","groundGrid","height","FLOOR,FLOOR_RULE","buildFloor","floorAt","localHeight","SATS,MENI","MERE","mereTable","mereSd",
    "coverClass","hAt","COV_NX,COV_NZ,COV_X0,COV_Z0,COV_DX,COV_DZ","covWood,covMarsh,covVill,covRoad,covWater,covVine,covWoodP,covPond","buildCover","covAt",
    "G_NX,G_NZ,G_X0,G_Z0,G_DX,G_DZ","gridH,gridCurv","buildGrid","gridAt","CONTOUR_INTERVAL,CONTOUR_INDEX",
    /* Stage 8, the follow-up 8J (decision 259 (a)): the landmarks' own sites, the château's garden, and the outlines a period map gives */
    "LANDMARK_SITES","GARDENS","polyWorld","inPolyW","polySd",
    /* the final audits' Stage 4, WP-04b (CL-GEO-11): the castle's own ground */
    "CASTLE_GROUND","castleGround","CHURCH_GROUND",
    /* January 2027 ("The streams' true courses", step one): the Kobelnitz pond's one definition */
    "POND","POND_C","polyBoxes"],
  "movement, strength and confidence model":["stateAt","leavesOf","posOf","aggStrength","aggStatus","trackedDescendants","activeAt","ownStrengthAt",
    "sideOnFieldAt","GRADE_RANK","worseGrade","confAt","liveConf","aggConf","aggInterp","T_MIN,T_MAX","KM_PER_MAP","phaseAt","anchorList",
    "legPath","pointOnPath","legWindow","legAt","posAtClock","notYetAt","goneAt","headingAt","marchRate","posNow","SPEED_CEIL","TACTICAL_RATE,BATTLE_ORDER","wetAt",
    "nearSettlement","crossingProblem","auditMovement"],
  "historical appearance model (Stage 6B)":["appearanceOf"],
  "derived readings, sight and knowledge":["evWindow","evWeight","liveEvents","actOf","PLATEAU_POLY","onPlateau","plateauStrength","PBERG_NORTHING",
    "SEP_KM","sideCentroid","centreSeparation","EYE_OBSERVER_M,EYE_TARGET_M,LOS_CLEAR_M","hasLOS","knowledgeOf","familyOf","sampleVS","computeViewshed"],
  /* roadmap step 2 (docs/FINAL_AUDIT.md D-5): seven data declarations in app.js, five since C1 and two since C28 (the values once typed into standardNotes and troopNotes are
     read from the table since D-5 (b); the painted patterns' typed words are checked against it by runtime-test.js). SUN_DAY: the sun's date (2 December 1805), place (the field's centre) and the clock read as local apparent time (decision
     69: a reading, not a finding; the clock basis of the sources' hours is not established); FEATURE_GT: which surveyed place
     (GEOREF.GT) a place's dossier quotes as "surveyed X m"; TIMING_TEXT, CONF_TEXT and CONF_INTERP: the timing and position grades as a
     visitor is told them. Since C28 (the completeness critic's item 6, after the reference moved to the step-2 build): POS_CLAIM, a
     formation's position grade as its pill words it (decision 128 (a)), and SRC_LABEL, the Command tab's source grades (DOCUMENTED,
     INFERRED until roadmap step 4b part B, since then THIS MAP'S READING (decision 187 (i)), ANECDOTE): the same class, what a visitor is told a statement's or a position's grade is */
  "data in app.js (roadmap step 2, D-5)":["SUN_DAY","FEATURE_GT","TIMING_TEXT","CONF_TEXT","CONF_INTERP","POS_CLAIM","SRC_LABEL"],
  /* roadmap step 4 (docs/FINAL_AUDIT.md H-6; decisions 128 (b), 130): narrative.js, each narrative statement's claim and the readings it
     rests on, and the claims' words */
  "narrative claims (roadmap step 4)":["CLAIM_WORDS","CLAIM_BY_CLASS","STATEMENT_CLAIMS"]
};
function split(file){
  const h=fs.readFileSync(file,"utf8");
  const i=h.indexOf("<script>/* Embedded ground textures"), j=h.lastIndexOf("</script>");
  if(i<0||j<0) throw new Error("script block not found in "+file);
  return {head:h.slice(0,i), script:h.slice(i+8,j), tail:h.slice(j)};
}
function decls(src){
  const ast=acorn.parse(src,{ecmaVersion:2020,sourceType:"script"}), m=new Map(), unnamed={};
  ast.body.forEach(n=>{
    let k;
    if(n.type==="FunctionDeclaration") k=n.id.name;
    else if(n.type==="VariableDeclaration") k=n.declarations.map(d=>d.id.name).join(",");
    else { unnamed[n.type]=(unnamed[n.type]||0)+1; k="<"+n.type+" #"+unnamed[n.type]+">"; }
    if(m.has(k)) k=k+" (again)";
    m.set(k,src.slice(n.start,n.end));
  });
  return m;
}
/* The names themselves (December 2026, the independent audit's MA-26): the comparison below reads each guarded name's first declaration, so a
   second "var CONF_TEXT=..." further down, or a plain "CONF_TEXT=...", replaced the protected data on the page and still passed. Now, in the
   patched build, every guarded name must have exactly one declaration at script level (a var or a function inside a block counts: it is the
   script's too), and nothing anywhere may write to it: assign to the name, to a property reached from it, or to it as a property of window.
   A local variable of the same name is another variable and is not counted (the scopes are followed). FILLS names the writes the build has
   always had, each in a guarded function whose text is itself compared byte for byte. The owner allowed exactly these
   (22 December 2026); any other fails. Not seen: a write through another name
   (var f=FORMATIONS.dok; f.x=1), a method that changes its object (push, Object.assign), eval. */
const FILLS={"groundGrid":["_GG"],"buildFloor":["FLOOR"],"mereTable":["MERE"],"buildCover":["covWood","covMarsh","covVill","covRoad","covWater","covVine","covWoodP","covPond"],"buildGrid":["gridH","gridCurv"],"castleGround":["CASTLE_GROUND"]};
function names(src,guarded){
  const ast=acorn.parse(src,{ecmaVersion:2020,sourceType:"script",locations:true}), G=new Set(guarded), decl=new Map(), writes=[], fills=[], all=new Map();
  const isFn=n=>n.type==="FunctionDeclaration"||n.type==="FunctionExpression"||n.type==="ArrowFunctionExpression";
  const kids=n=>Object.keys(n).filter(k=>k!=="loc").map(k=>n[k]).filter(x=>x&&typeof x==="object");
  const ids=(p,out)=>{ if(!p) return out;   /* the names and the member expressions a pattern writes */
    if(p.type==="Identifier"||p.type==="MemberExpression") out.push(p);
    else if(p.type==="ObjectPattern") p.properties.forEach(q=>ids(q.type==="RestElement"?q.argument:q.value,out));
    else if(p.type==="ArrayPattern") p.elements.forEach(q=>ids(q,out));
    else if(p.type==="AssignmentPattern") ids(p.left,out);
    else if(p.type==="RestElement") ids(p.argument,out);
    return out; };
  /* the var and function names of one function (or of the script), blocks included, inner functions not entered */
  const hoisted=(n,f)=>{ if(Array.isArray(n)){ n.forEach(x=>hoisted(x,f)); return; }
    if(n.type&&isFn(n)){ if(n.type==="FunctionDeclaration") f(n.id); return; }
    if(n.type==="VariableDeclaration"&&n.kind==="var") n.declarations.forEach(d=>ids(d.id,[]).forEach(f));
    kids(n).forEach(x=>hoisted(x,f)); };
  /* let, const and class names a block declares itself */
  const lexical=(list,f)=>list.forEach(n=>{ if(n.type==="VariableDeclaration"&&n.kind!=="var") n.declarations.forEach(d=>ids(d.id,[]).forEach(f)); else if(n.type==="ClassDeclaration") f(n.id); });
  const top=id=>{ const l=all.get(id.name)||[]; l.push(id.loc.start.line); all.set(id.name,l); };
  hoisted(ast.body,top); lexical(ast.body,top);
  all.forEach((l,k)=>{ if(G.has(k)) decl.set(k,l); });
  const glob=(n,sc)=>n.type==="ThisExpression"?sc.length===0:n.type==="Identifier"&&/^(window|self|globalThis|top|parent|frames)$/.test(n.name)&&!sc.some(s=>s.has(n.name));
  const prop=m=>!m.computed?m.property.name:m.property.type==="Literal"?String(m.property.value):null;
  (function walk(n,sc,where){
    if(Array.isArray(n)){ n.forEach(x=>walk(x,sc,where)); return; }
    let s=null; const add=id=>{ (s=s||new Set()).add(id.name); };
    if(n.type&&isFn(n)){ n.params.forEach(p=>ids(p,[]).forEach(add)); if(n.type==="FunctionExpression"&&n.id) add(n.id); hoisted(n.body,add); }
    else if(n.type==="BlockStatement") lexical(n.body,add);
    else if(n.type==="SwitchStatement") n.cases.forEach(c=>lexical(c.consequent,add));
    else if(n.type==="ForStatement"&&n.init) lexical([n.init],add);
    else if(n.type==="ForInStatement"||n.type==="ForOfStatement") lexical([n.left],add);
    else if(n.type==="CatchClause"&&n.param) ids(n.param,[]).forEach(add);
    const inner=s?sc.concat(s):sc;
    const hit=t=>{ let r=t, path=[]; while(r.type==="MemberExpression"){ path.unshift(r); r=r.object; }
      let name=null; if(r.type==="Identifier"&&G.has(r.name)&&!inner.some(x=>x.has(r.name))) name=r.name;
      else if(path.length&&glob(r,inner)&&G.has(prop(path[0]))) name=prop(path[0]);
      if(!name) return; const w={name,line:n.loc.start.line,where,text:src.slice(n.start,Math.min(n.end,n.start+70)).replace(/\s+/g," ")};
      ((FILLS[where]||[]).includes(name)?fills:writes).push(w); };
    if(n.type==="AssignmentExpression") ids(n.left,[]).forEach(hit);
    else if(n.type==="UpdateExpression") hit(n.argument);
    else if(n.type==="UnaryExpression"&&n.operator==="delete") hit(n.argument);
    else if((n.type==="ForInStatement"||n.type==="ForOfStatement")&&n.left.type!=="VariableDeclaration") ids(n.left,[]).forEach(hit);
    Object.keys(n).filter(k=>k!=="loc").forEach(k=>{ const x=n[k]; if(!x||typeof x!=="object") return;
      if(Array.isArray(x)) x.forEach(y=>{ if(y) walk(y,inner,n.type==="Program"&&y.type==="FunctionDeclaration"?y.id.name:where); }); else walk(x,inner,where); });
  })(ast,[],"the script");
  return {decl,writes,fills,twice:[...all].filter(([k,l])=>l.length>1&&!G.has(k))};
}
const a=split(A), b=split(B), da=decls(a.script), db=decls(b.script);
const changed=[], added=[], removed=[];
for(const [k,v] of da){ if(!db.has(k)) removed.push(k); else if(db.get(k)!==v) changed.push(k); }
for(const k of db.keys()) if(!da.has(k)) added.push(k);
let bad=0;
console.log("original "+path.basename(A)+": "+da.size+" top-level statements;  patched "+path.basename(B)+": "+db.size);
console.log("\nDATA (must be byte-identical):");
for(const [group,names] of Object.entries(DATA)){
  const miss=names.filter(n=>!da.has(n)), diff=names.filter(n=>da.has(n)&&db.get(n)!==da.get(n));
  bad+=miss.length+diff.length;
  let bytes=0; names.forEach(n=>{ if(da.has(n)) bytes+=da.get(n).length; });
  console.log("  "+(diff.length||miss.length?"CHANGED ":"identical ")+group+": "+names.length+" declarations, "+bytes.toLocaleString()+" bytes"+
    (diff.length?"  changed: "+diff.join(", "):"")+(miss.length?"  not found: "+miss.join(", "):""));
}
const dataSet=new Set([].concat(...Object.values(DATA)));
const tex=[...da.keys()].filter(k=>/^ASSETS$/.test(k));
console.log("\nRendering and interface declarations changed ("+changed.length+"): "+changed.filter(k=>!dataSet.has(k)).join(", "));
console.log("Added ("+added.length+"): "+added.join(", "));
console.log("Removed ("+removed.length+"): "+(removed.join(", ")||"none"));
const cssA=a.head.slice(a.head.indexOf("<style>"),a.head.indexOf("</style>")), cssB=b.head.slice(b.head.indexOf("<style>"),b.head.indexOf("</style>"));
console.log("\nOutside the script: CSS "+(cssA===cssB?"identical":"changed (+"+(cssB.length-cssA.length)+" bytes; the original rules are "+(cssB.startsWith(cssA.slice(0,-1))?"kept verbatim, additions appended":"edited")+")")+
  "; markup "+(a.head.slice(a.head.indexOf("</style>"))===b.head.slice(b.head.indexOf("</style>"))?"identical":"changed")+"; closing "+(a.tail===b.tail?"identical":"changed"));
/* the names: one declaration each, and no write but the fills named above */
const single=[].concat(...[...dataSet].map(k=>k.split(","))), N=names(b.script,single);
const twice=single.filter(k=>(N.decl.get(k)||[]).length>1), gone=single.filter(k=>!N.decl.has(k));
console.log("\nNAMES ("+single.length+" guarded): "+(twice.length?"DECLARED MORE THAN ONCE: "+twice.map(k=>k+" (script lines "+N.decl.get(k).join(", ")+")").join(", "):"each declared once")+
  (gone.length?"; NOT DECLARED: "+gone.join(", "):"")+"; "+(N.writes.length?"WRITTEN TO: "+N.writes.map(w=>w.name+" in "+w.where+", script line "+w.line+": "+w.text).join("; "):"none written to")+
  " but the "+N.fills.length+" fills in "+[...new Set(N.fills.map(w=>w.where))].join(", ")+
  "\n  unguarded names declared twice (reported only): "+(N.twice.map(([k,l])=>k+" (script lines "+l.join(", ")+")").join(", ")||"none"));
bad+=twice.length+gone.length+N.writes.length;
console.log(bad?"\nDATA CHANGED: "+bad:"\nAll "+dataSet.size+" DATA declarations are byte-identical to the original build.");
process.exit(bad?1:0);

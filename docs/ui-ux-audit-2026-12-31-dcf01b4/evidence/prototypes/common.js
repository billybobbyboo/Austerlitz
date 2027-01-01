/* Shared by both audit prototypes. Presentation only: it reads the page's own model (posNow, W, groundY, PHASE_LEAD, EVENTS) and writes no data.
   CAST: who is fighting in each phase's lead action. Seven rows are new; 08:45 is PHASE_LEAD's own. A design choice, no claim about history. */
window.PX=(function(){
  var CAST=[null,
    ["kienmayer","legrand","dok"],                                             /* 07:00 Telnitz */
    ["lang","prz","legrand","kienmayer"],                                      /* 08:00 Sokolnitz */
    ["sthilaire","vandamme","milo","kollo","kamensky"],                        /* 08:45 the assault (PHASE_LEAD) */
    ["sthilaire","vandamme","kamensky","milo","kollo"],                        /* 09:30 the crest */
    ["caffarelli","rivaud","suchet","kellermann","nansouty","bag","lich","rg_inf"], /* 10:30 the north. Rivaud with Caffarelli: who took Blasowitz is disputed */
    ["vandamme","drouet","guard_cav","rg_inf","rg_cav"],                       /* 11:15 the Guard */
    ["sthilaire","vandamme","friant","legrand","dok","lang","prz"],            /* 12:45 the wheel */
    ["vandamme","heightguns","sthilaire","friant","legrand","dok","lang","prz","kienmayer"],/* 14:30 Augezd */
    null];
  var PLACES=[["pratzen","goldbach"],["telnitz","goldbach"],["sokolnitz","goldbach","pratzen"],["pratzen","goldbach"],["pratzeberg","pratzen"],["blasowitz","santon"],["vinohrady","pratzen"],["sokolnitz","augezd"],["augezd","satschan","telnitz"],["austerlitz","pratzen"]];
  /* the action the view and the names belong to at a clock: the phase's own; the climb's already from 08:25, when Napoleon gives the order, so that under Play the eye, held
     to 150 px a second, has arrived when it starts. At the other phases no lead: at 10:10 it would take the view off the crest in the middle of its crisis */
  var LEAD={3:20}; function act(){ var p=phaseAt(clock); return LEAD[p+1]&&clock>=PHASES[p+1].t0-LEAD[p+1]?p+1:p; }
  function drawn(id){ return !!(FORMATIONS[id]&&!notYetAt(id,clock)&&!goneAt(id,clock)&&posNow(id)&&!readHidden(id)); }
  function cast(ph){ var c=CAST[ph]; return c?c.filter(drawn):[]; }
  /* on a phone the view is fitted to the clash itself, two or three formations; the rest of the cast may stand at the edge */
  var CORE=[null,["kienmayer","legrand"],["lang","prz","legrand"],["sthilaire","vandamme","milo"],["sthilaire","kamensky","kollo"],["caffarelli","rivaud","kellermann","lich","bag"],["vandamme","guard_cav","rg_inf","rg_cav"],["sthilaire","friant","lang","prz"],["vandamme","dok","lang","kienmayer"],null];
  function pts(ph,pad,phone){ var P=[], e=leadEvent(clock); (phone&&CORE[ph]?CORE[ph].filter(drawn):cast(ph)).forEach(function(id){ var p=posNow(id), g=W(p[0],p[1]), r=pad===undefined?9:pad; [[-r,0],[r,0],[0,-r],[0,r]].forEach(function(d){ var x=g[0]+d[0], z=g[1]+d[1]; P.push([x,groundY(x,z),z]); }); });
    /* at the climb a phone also keeps the crest: the hill is what the scene is about */
    if(phone&&P.length&&ph===3){ var h=W(285,289); P.push([h[0],groundY(h[0],h[1]),h[1]]); }
    if(P.length&&e&&e.kind!=="decision"&&(e.forms||[]).some(function(f){ return cast(ph).indexOf(f)>=0; })){ var w=W(e.p[0],e.p[1]); P.push([w[0],groundY(w[0],w[1]),w[1]]); } return P; }
  /* the page's own Follow fit (followGoal), for given points, direction and bounds */
  function fit(Q,az,elDeg,dmin,dmax,mg){ var el=elDeg*Math.PI/180, dir=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
    var r=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),dir).normalize(), u=new THREE.Vector3().crossVectors(dir,r).normalize(), g=new THREE.Vector3(-dir.x,0,-dir.z).normalize(), q=new THREE.Vector3();
    var fr=landFreeRect(), f=(viewH()/2)/Math.tan(THREE.MathUtils.degToRad(landCam.fov)/2), tx=(fr[2]-fr[0])/2*(1-mg)/f, ty=(fr[3]-fr[1])/2*(1-mg)/f;
    var cx=0,cz=0; Q.forEach(function(p){ cx+=p[0]; cz+=p[2]; }); cx/=Q.length; cz/=Q.length; var T=new THREE.Vector3(cx,groundY(cx,cz),cz), gu=Math.max(0.2,g.dot(u)), D=0;
    function need(){ var d=0; Q.forEach(function(p){ q.set(p[0]-T.x,p[1]-T.y,p[2]-T.z); var k=q.dot(dir); d=Math.max(d,Math.abs(q.dot(r))/tx+k,Math.abs(q.dot(u))/ty+k); }); return d; }
    for(var it=0;it<5;it++){ D=Math.max(need(),dmin*0.25); var a0=1e9,a1=-1e9,b0=1e9,b1=-1e9; Q.forEach(function(p){ q.set(p[0]-T.x,p[1]-T.y,p[2]-T.z); var z=Math.max(1e-3,D-q.dot(dir)), a=q.dot(r)/z, b=q.dot(u)/z; a0=Math.min(a0,a); a1=Math.max(a1,a); b0=Math.min(b0,b); b1=Math.max(b1,b); });
      T.addScaledVector(r,(a0+a1)/2*D).addScaledVector(g,(b0+b1)/2*D/gu); T.y=groundY(T.x,T.z); }
    D=Math.max(dmin,Math.min(dmax,need())); return {T:T,dist:D,dir:dir}; }
  function az(h){ var a=(h+180)*Math.PI/180; return Math.atan2(Math.sin(a),-Math.cos(a)); }   /* a compass heading of the view, as the page's own angle */
  function phaseAz(ph){ var c=reframe(PHASES[ph].cam); return Math.atan2(c[0]-c[3],c[2]-c[5]); }
  /* display names: the unit first, then the commander, his surname as FORMATIONS[].commander has it */
  var NAMES={gqg:"Napoleon\u2019s headquarters",dok:"I Column, Dokhturov",lang:"II Column, Langeron",prz:"III Column, Przybyszewski",milo:"IV Column, Miloradovich (Russians)",kollo:"IV Column, Kollowrat (Austrians)",
    lich:"V Column, Liechtenstein",bag:"Advance Guard of the Right, Bagration",buxhowden:"Left Wing Command, Buxhowden",rg_inf:"Russian Guard infantry",rg_cav:"Russian Guard cavalry",guard_inf:"French Guard infantry",guard_cav:"French Guard cavalry"};
  return {act:act,CAST:CAST,CORE:CORE,PLACES:PLACES,cast:cast,pts:pts,fit:fit,phaseAz:phaseAz,az:az,NAMES:NAMES,drawn:drawn};
})();

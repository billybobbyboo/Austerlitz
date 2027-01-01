/* Direction A, "One action in the frame": the present identity, with hierarchy. Each part can be switched off for the ablation: PA.cam, PA.names, PA.words, PA.ui */
window.PA=Object.assign({cam:true,names:true,words:true,ui:true,fold:false,EL:30,DMIN:105,DMAX:230,MG:0.16,P:{EL:44,DMIN:130,DMAX:460,MG:0.06}},window.PA||{});
(function(){ var P0=presetFrame, F0=followGoal, C0=mlCast, L0=mlCollect, N0=window.nameOf;
  function prof(){ return PHONE&&viewH()>(renderer.domElement.clientWidth||innerWidth)?PA.P:PA; }
  function view(ph){ var Q=PX.pts(ph,undefined,PHONE); if(!Q.length) return null; var p=prof(); return PX.fit(Q,PA.AZ===undefined?PX.phaseAz(ph):PX.az(PA.AZ),p.EL,p.DMIN,p.DMAX,p.MG); }
  /* 1. the camera: a phase's view and Follow both hold the lead action's formations in the free map, the phase's own heading kept */
  presetFrame=function(v){ var i=PHASES.findIndex(function(p){ return p.cam===v; }), g=PA.cam&&i>0&&i<9?view(i):null;
    /* the opening: steps 2 and 4 take their phase's view; step 3 ("The army divided", 11:00) holds PHASE_LEAD's own cast for it, both halves of the army */
    if(PA.cam&&!g&&OPENING.on&&tourStep>=0&&v===stopCam(TOUR[tourStep])&&curPhase>0){ if(curPhase===5){ var Q=[]; PHASE_LEAD[5].cast.forEach(function(id){ var q=posNow(id); if(!q) return; var w=W(q[0],q[1]); [[-9,0],[9,0],[0,-9],[0,9]].forEach(function(d){ Q.push([w[0]+d[0],groundY(w[0]+d[0],w[1]+d[1]),w[1]+d[1]]); }); }); var c=reframe(v), pr=prof();
        g=PX.fit(Q,PA.AZ===undefined?Math.atan2(c[0]-c[3],c[2]-c[5]):PX.az(PA.AZ),Math.max(pr.EL,38),pr.DMIN,pr===PA?420:600,pr.MG); } else g=view(curPhase); } if(!g) return P0(v); var E=g.T.clone().addScaledVector(g.dir,g.dist); return [E.x,E.y,E.z,g.T.x,g.T.y,g.T.z]; };
  followGoal=function(){ var a=PX.act(), g=PA.cam&&a>0&&a<9?view(a):null; return g?{T:g.T,dist:g.dist,dir:g.dir,fit:g.dist}:F0(); };
  /* 2. the names: the lead action's formations, its places and one event; every other name on hover, focus, selection or "All names" */
  mlCast=function(){ C0(); if(!PA.names||MLT.cast||!MLT.on) return; var c=PX.cast(PX.act()); if(!c.length) return; var o={}; c.forEach(function(id){ o[id]=1; }); MLT.cast=o; MLT.calm=true; MLT.ev=o; };
  mlCollect=function(){ var out=L0(); if(!PA.names||!MLT.on||!PX.cast(PX.act()).length) return out; var le=leadEvent(clock), pl=PX.PLACES[PX.act()]||[];
    /* the objectives' cross-hairs carry their names, once: a place of the same name stands down */
    var ob={}; out.forEach(function(it){ if(it.cat==="objective"){ ob[it.words]=1; it.tier=2; it.pri=Math.min(it.pri,3.6); } });
    return out.filter(function(it){ if(it.cat==="event") return (le&&it.key==="e:"+le.id)||(selection&&selection.kind==="e"&&it.key==="e:"+selection.id); if(it.cat==="plateau") return false;
      if(it.cat==="place"&&ob[it.words]&&!it.keep) return false;
      if(it.cat==="place"&&pl.indexOf(it.key.slice(2))>=0){ it.tier=2; it.pri=Math.min(it.pri,3.5); } return true; }); };
  /* a formation of the action is named at any distance (until now a division only within 300 units, a brigade within 170) */
  var U0=updateVisibility; updateVisibility=function(){ U0.apply(this,arguments); if(!PA.names||mode!=="terrain"||!textOn()) return; PX.cast(PX.act()).forEach(function(id){ var r=units[id]; if(r&&posNow(id)&&!readHidden(id)) r.nameShow=true; }); };
  /* 3. the words: the names the story uses, and the two Guards told apart */
  nameOf=function(f){ if(PA.words) for(var k in PX.NAMES) if(FORMATIONS[k]===f) return PX.NAMES[k]; return N0(f); };
  /* 4. the controls: Play is the filled button; Follow shows its state by a mark, not by the fill; */
  if(PA.ui){ var st=document.createElement("style"); st.id="pa-css"; st.textContent=
    "#play{background:var(--accent)!important;color:var(--on-accent)!important;font-weight:600}"+
    "#follow[aria-pressed=true]{background:transparent!important;color:var(--text-hi)!important;box-shadow:inset 0 -3px 0 var(--accent)}"+
    /* tried and dropped: the vantages and the two tours folded away (PA.fold) */
    (PA.fold?".tools .van-btn,.tools #openingbtn,.tools #tourbtn{display:none!important}":""); document.head.appendChild(st); }
  Object.keys(ML.items).forEach(function(k){ var it=ML.items[k]; it.ck=null; }); mlReset("at once"); VOFF.key=""; requestRender(3);
})();

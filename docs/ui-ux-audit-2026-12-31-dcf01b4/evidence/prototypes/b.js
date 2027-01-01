/* Direction B, "The fixed stage": the eye never moves. One heading and one frame hold the whole battle all day; the lead action is lit, the rest recedes; what moved
   is drawn as its last 30 minutes on the ground; the rail gives way to one sentence. It challenges the assumption that the camera must travel to follow the battle. */
window.PB=Object.assign({EL:38,AZ:75,TRAIL:30},window.PB||{});
(function(){ var C0=mlCast, L0=mlCollect, N0=window.nameOf;
  var h=(PB.AZ+180)*Math.PI/180, AZ=Math.atan2(Math.sin(h),-Math.cos(h));
  /* the ground the fighting covers: every formation's place each half hour, 07:00 to 15:00, without the marches in from and out to the map's edges */
  var pts=null, memo=null, mk="";
  function all(){ if(pts) return pts; pts=[];
    for(var t=420;t<=900;t+=30) Object.keys(FORMATIONS).forEach(function(id){
      if(!FORMATIONS[id].track||notYetAt(id,t)||goneAt(id,t)) return;
      var p=posAtClock(id,t); if(!p||p[0]<150||p[0]>340||p[1]<95||p[1]>425) return;
      var g=W(p[0],p[1]); pts.push([g[0],groundY(g[0],g[1]),g[1]]); });
    return pts; }
  function view(){ var k=VOFF.key+"|"+DISPLAY.factor; if(memo&&mk===k) return memo; mk=k; memo=PX.fit(all(),AZ,PB.EL,120,900,0.03); return memo; }
  function arr(g){ var E=g.T.clone().addScaledVector(g.dir,g.dist); return [E.x,E.y,E.z,g.T.x,g.T.y,g.T.z]; }
  presetFrame=function(){ return arr(view()); };
  followGoal=function(){ var g=view(); return {T:g.T,dist:g.dist,dir:g.dir}; };
  mlCast=function(){ C0(); if(!MLT.on) return; var c=PX.cast(curPhase); if(!c.length) return;
    var o={}; c.forEach(function(id){ o[id]=1; }); MLT.cast=o; MLT.calm=true; MLT.ev=o;
    var hk=c.join(); if(PB.hk!==hk){ PB.hk=hk; setHighlight(o); } };
  mlCollect=function(){ var out=L0(), pl=PX.PLACES[curPhase]||[]; if(!PX.cast(curPhase).length) return out;
    return out.filter(function(it){ if(it.cat==="event"||it.cat==="plateau") return false;
      if(it.cat==="place"&&pl.indexOf(it.key.slice(2))>=0){ it.tier=2; it.pri=3.5; } return true; }); };
  nameOf=function(f){ for(var k in PX.NAMES) if(FORMATIONS[k]===f) return PX.NAMES[k]; return N0(f); };
  var st=document.createElement("style");
  st.textContent="body.pb #viewmode,body.pb .tools,body.pb .rail,body.pb #rail,body.pb #dispatch,body.pb .dsheet{display:none!important}"+
    "#pb-sub{position:fixed;left:50%;transform:translateX(-50%);z-index:30;width:max-content;max-width:min(760px,92vw);padding:10px 16px;background:rgba(10,14,19,.86);color:#E7DFCC;font:15px/1.4 var(--serif);text-align:center}"+
    "#pb-sub b{display:block;font:600 11.5px/1.6 var(--sans);letter-spacing:.04em;color:#CABFA8}#pb-tr{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1}";
  document.head.appendChild(st); document.body.classList.add("pb");
  var sub=document.createElement("div"); sub.id="pb-sub"; document.body.appendChild(sub);
  var sv=document.createElementNS("http://www.w3.org/2000/svg","svg"); sv.id="pb-tr";
  var mlr=document.getElementById("maplayer"); mlr.parentNode.insertBefore(sv,mlr);
  function scr(p){ var g=W(p[0],p[1]), v=new THREE.Vector3(g[0],groundY(g[0],g[1])+0.5,g[1]).project(camera);
    return [(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*(renderer.domElement.clientHeight||innerHeight)]; }
  function paint(){ var out="", e=leadEvent(clock);
    PX.cast(curPhase).forEach(function(id){ var a=[], t0=Math.max(T_MIN,clock-PB.TRAIL);
      for(var t=t0;t<=clock+1e-6;t+=3){ if(notYetAt(id,t)||goneAt(id,t)) continue; var p=posAtClock(id,t); if(p) a.push(scr(p)); }
      var q=posNow(id); if(q) a.push(scr(q)); if(a.length<2) return;
      var s=a[0], f=a[a.length-1]; if(Math.hypot(f[0]-s[0],f[1]-s[1])<8) return;
      var col=TOKENS.sym.side[sideOfNation(FORMATIONS[id].nation)].light, P=a.map(function(x){ return x[0].toFixed(1)+","+x[1].toFixed(1); }).join(" ");
      out+='<polyline points="'+P+'" fill="none" stroke="#0A0E12" stroke-width="7" stroke-linejoin="round" opacity=".65"/><polyline points="'+P+'" fill="none" stroke="'+col+'" stroke-width="3.5" stroke-linejoin="round"/><circle cx="'+s[0]+'" cy="'+s[1]+'" r="6" fill="none" stroke="'+col+'" stroke-width="2.5"/>'; });
    sv.innerHTML=out;
    sub.innerHTML="<b>"+fmtClock(clock)+" \u00b7 "+PHASES[curPhase].title+"</b>"+(e?evMapText(e):"");
    var tb=document.querySelector(".timebar"); sub.style.bottom=(tb?innerHeight-tb.getBoundingClientRect().top+10:110)+"px"; }
  var R0=renderFrame; renderFrame=function(){ R0(); if(!window.__skip) paint(); };
  VOFF.key=""; syncViewOffset(true); mlReset("at once"); freeCam=false;
  var v=arr(view()); landCam.position.set(v[0],v[1],v[2]); orbitTarget.set(v[3],v[4],v[5]); landCam.lookAt(orbitTarget); requestRender(3);
})();

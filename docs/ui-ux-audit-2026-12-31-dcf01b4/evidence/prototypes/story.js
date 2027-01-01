/* One rule on top of direction A, loaded after it: the headline says when it is about another fight, and its box brings its own people. Presentation only.
   "Next": the leading event has not begun. "Meanwhile": it has, and none of the formations it names is on the action's list. No word otherwise. leadEvent and the event's own words stay */
(function(){
  function list(){ return PX.CAST[PX.act()]||null; }
  function word(e){ if(!e) return ""; if(evWindow(e)[0]>clock) return "Next"; var c=list(), f=e.forms||[]; return c&&f.length&&!f.some(function(x){ return c.indexOf(x)>=0; })?"Meanwhile":""; }
  /* while the word is "Meanwhile": the begun event of the action itself, the one with the largest share of its formations on the list, keeps its box too */
  function second(){ var c=list(), b=null, s=0; liveEvents(clock).forEach(function(x){ var f=x.e.forms||[], n=f.filter(function(i){ return c&&c.indexOf(i)>=0; }).length; if(x.w>=0.45&&evWindow(x.e)[0]<=clock&&n&&!eventHidden(x.e)&&n/f.length>s){ s=n/f.length; b=x.e.id; } }); return b; }
  window.PXS={word:function(){ return word(leadEvent(clock)); },second:second};
  var P0=paintSituation, last=null; paintSituation=function(){ var w=PXS.word(); if(w!==last){ _sitKey=""; last=w; } P0(); ["#tb-cap .ev","#situation .ev"].forEach(function(q){ var e=document.querySelector(q); if(!e) return; var o=e.querySelector(".pxs"); if(!w){ if(o) o.remove(); return; } if(!o){ o=document.createElement("small"); o.className="evn pxs"; e.insertBefore(o,e.firstChild); } o.textContent=w; }); };
  /* the people: the leading event's own are named too, and from 08:25 to 08:45 the phase's list beside the climb's */
  var C0=mlCast; mlCast=function(){ C0(); if(!MLT.on||!MLT.cast||OPENING.on) return; var e=leadEvent(clock); (e&&!eventHidden(e)?e.forms||[]:[]).concat(PX.act()!==curPhase?PX.cast(curPhase):[]).forEach(function(id){ if(PX.drawn(id)) MLT.cast[id]=1; }); };
  var L1=mlCollect; mlCollect=function(){ var out=L1(); if(PXS.word()!=="Meanwhile") return out; var s=second(); if(!s||out.some(function(i){ return i.key==="e:"+s; })) return out; PA.names=false; var all=L1(); PA.names=true; out=L1(); var it=all.filter(function(i){ return i.key==="e:"+s; })[0]; if(it) out.push(it); return out; };
  var s=document.createElement("style"); s.textContent=".pxs{border:1px solid currentColor;border-radius:2px;padding:0 4px;margin-right:6px;font-size:10.5px;color:var(--text-hi)}"; document.head.appendChild(s); _sitKey=""; paintSituation(); mlReset("at once"); requestRender(3);
})();

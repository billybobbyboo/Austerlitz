/* virtual time: the page's own rAF, performance.now, Date.now and timers advanced in exact steps, so playback is sampled at its true speed however slow the renderer */
(function(){ var rn=performance.now.bind(performance), rr=window.requestAnimationFrame.bind(window), rs=window.setTimeout.bind(window), rc=window.clearTimeout.bind(window);
 var V=window.__vt={on:false,t:0,off:0,q:[],tm:{},id:1e6,frames:0};
 V.real=rn; V.rs=rs;
 performance.now=function(){ return V.on?V.t:rn()+V.off; };
 window.requestAnimationFrame=function(f){ if(V.on){ V.q.push(f); return ++V.id; } return rr(function(){ if(V.on){ V.q.push(f); return; } f(rn()+V.off); }); };
 window.setTimeout=function(f,ms){ if(V.on&&typeof f==="function"){ var a=[].slice.call(arguments,2), id=++V.id; V.tm[id]={at:V.t+(ms||0),f:f,a:a}; return id; } return rs.apply(window,arguments); };
 window.clearTimeout=function(id){ if(V.tm[id]) delete V.tm[id]; else rc(id); };
 V.start=function(){ if(V.on) return; V.t=rn()+V.off; V.on=true; };
 V.stop=function(){ if(!V.on) return; V.off=V.t-rn(); V.on=false; var q=V.q; V.q=[]; q.forEach(function(f){ window.requestAnimationFrame(f); }); Object.keys(V.tm).forEach(function(i){ var x=V.tm[i]; delete V.tm[i]; rs(x.f,Math.max(0,x.at-V.t)); }); };
 V.step=function(ms){ V.t+=ms; Object.keys(V.tm).forEach(function(i){ var x=V.tm[i]; if(x&&x.at<=V.t){ delete V.tm[i]; x.f.apply(window,x.a); } }); var q=V.q; V.q=[]; q.forEach(function(f){ f(V.t); }); V.frames++; };
 /* n steps of ms each, one real animation frame between so each is drawn and composited */
 V.run=function(n,ms,each){ return new Promise(function(res){ var i=0; (function go(){ rr(function(){ if(i>=n){ res(i); return; } V.step(ms); i++; if(each) each(i); go(); }); })(); }); };
})();

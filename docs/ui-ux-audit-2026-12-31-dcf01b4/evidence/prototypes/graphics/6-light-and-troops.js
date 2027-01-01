/* Graphics study, last of six files: daylight, air, shadows, the troops and the smoke, laid over the page. window.GX={light:0,shadows:0,troops:0,smoke:0} leaves a part out.
   NOT product code. It writes no data and no guarded name; every value is a design value. Landscape only: the paper map keeps its own light */
window.GX=Object.assign({light:1,relief:0,cloud:0,shadows:1,troops:1,smoke:1},window.GX||{});   /* relief: an earlier form of 5-ground.js's own correction, off; cloud: an overcast evening, off */
/* 1. daylight by day, from about 08:00 to about 16:00: a little more exposure and sun, a lighter vignette. The night and dusk rows stay */
(function(){ if(!GX.light) return; var K=function(){ return mode==="staff"?0:smoothstep(470,560,clock)*(1-smoothstep(900,985,clock)); };
 var G0=applyGrade; applyGrade=function(g){ var k=K(); G0([g[0].slice(),g[1].slice(),g[2]+0.05*k,g[3]+0.05*k,g[4],g[5]*(1+0.30*k)]); if(FX.matComp) FX.matComp.uniforms.vignette.value=0.26-0.14*k; };
 var L0=applyLight; applyLight=function(f){ var r=L0(f); if(r) sun.intensity*=1+0.18*K(); return r; };
 /* the paper map: the study's own meshes hidden there, as syncLandscapeLayers hides the landscape's */
 var S0=syncLandscapeLayers; syncLandscapeLayers=function(){ S0(); var on=landscapeVisible(); if(window.ARCH) ARCH.show(on); if(window.PLOTS) PLOTS.show(on); if(window.VG_BANK) VG_BANK.visible=on; }; syncLandscapeLayers(); })();
/* 2. light and air. 2a the ground keeps its slopes (the counter-light taken as on level ground, on the ground alone); 2b the valley fog a body of air, its
   top, hours and opacity as they are; 2c the haze warm toward the sun, bluer away; 2d after sunset the light fades where the sun went, then the night light;
   2e roads, water and ice take the shadows the ground beside them takes */
(function(){ if(!GX.light) return; var A=ATMO.u, C=THREE.ShaderChunk;
 var F={uPD:{value:new THREE.Vector3(0,1,0)},uPF:{value:new THREE.Color(0)},uPK:{value:new THREE.Vector3(1.22,0.80,0.80)}};
 if(GX.relief!==0) [groundMesh,apronMesh].forEach(function(g){ var m=g.material, old=m.onBeforeCompile, k0=m.customProgramCacheKey;
  m.onBeforeCompile=function(sh){ old.call(m,sh); for(var k in F) sh.uniforms[k]=F[k]; sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nuniform vec3 uPD; uniform vec3 uPF; uniform vec3 uPK;").replace("#include <lights_fragment_end>","#include <lights_fragment_end>\n{ vec3 pW=inverseTransformDirection(normal,viewMatrix), pF=uPF*material.diffuseColor; reflectedLight.directDiffuse=(reflectedLight.directDiffuse-clamp(dot(pW,uPD),0.0,1.0)*pF)*uPK.x+uPD.y*pF*uPK.y; reflectedLight.indirectDiffuse*=uPK.z; }"); };
  m.customProgramCacheKey=function(){ return "gx-relief|"+k0.call(m); }; });
 var P0=placeLights; placeLights=function(){ P0(); F.uPD.value.copy(fillLight.position).normalize(); F.uPF.value.copy(fillLight.color).multiplyScalar(mode==="staff"?0:fillLight.intensity); if(mode==="staff") F.uPK.value.set(1,1,1); else F.uPK.value.set(1.22,0.80,0.80); };
 A.uPS={value:new THREE.Vector3(0,1,0)}; A.uPC={value:new THREE.Color(0)}; A.uGC={value:new THREE.Color(0)};
 C.fog_pars_fragment=C.fog_pars_fragment.replace("uniform vec3 uAtmoV;","uniform vec3 uAtmoV; uniform vec3 uPS; uniform vec3 uPC; uniform vec3 uGC; float pH(vec2 p){vec3 q=fract(vec3(p.xyx)*0.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float pN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(pH(i),pH(i+vec2(1.0,0.0)),f.x),mix(pH(i+vec2(0.0,1.0)),pH(i+vec2(1.0,1.0)),f.x),f.y);}");
 C.fog_fragment=C.fog_fragment.replace("vec3 fgC = mix( gl_FragColor.rgb, fogColor, ( 1.0 - exp( - tauH ) ) * uAtmoB.w );","float fgP=max(dot(fgD/max(fgLen,1e-6),uPS),0.0); vec3 fgH=fogColor+uGC*pow(fgP,8.0); \n#define GX_HZ fgH\nvec3 fgC=mix(gl_FragColor.rgb,fgH,(vec3(1.0)-exp(-tauH*vec3(0.85,1.0,1.25)))*uAtmoB.w);")
  .replace("fgC = mix( fgC, uAtmoV, min(","float pD=exp(-max(tp-mw,0.0)/18.0); vec3 pV=uAtmoV*(0.66+0.34*pD+0.16*(1.0-0.5*pD)*(0.6*pN(vFogW.xz*0.045)+0.4*pN(vFogW.xz*0.13)-0.5)+0.25*pow(fgP,4.0)*uPC); fgC = mix( fgC, pV, min(");
 var A0=applyAtmo; applyAtmo=function(){ A0(); if(LIGHT_NOW&&LIGHT_NOW.sun){ A.uPS.value.copy(LIGHT_NOW.discDir); A.uPC.value.copy(LIGHT_NOW.c).multiplyScalar(LIGHT_NOW.twilight); A.uGC.value.copy(LIGHT_NOW.c).multiplyScalar(0.35*LIGHT_NOW.twilight); } };
 var dm=world.dome.material, oD=dm.onBeforeCompile, kD=dm.customProgramCacheKey; dm.onBeforeCompile=function(sh){ oD.call(dm,sh); sh.uniforms.uPS=A.uPS; sh.uniforms.uGC=A.uGC; sh.vertexShader=sh.vertexShader.replace("void main() {","varying vec3 vDr;\nvoid main() { vDr=position;"); sh.fragmentShader=sh.fragmentShader.replace("void main() {","varying vec3 vDr; uniform vec3 uPS; uniform vec3 uGC;\nvoid main() {").replace("#include <premultiplied_alpha_fragment>","gl_FragColor.rgb+=uGC*pow(max(dot(normalize(vDr),uPS),0.0),8.0);\n#include <premultiplied_alpha_fragment>"); }; dm.customProgramCacheKey=function(){ return "gx-dome|"+kD.call(dm); };
 /* 2d the evening. The light keeps the sun's bearing until it is out; then a weak night light. The sky's share is set so that level ground, exposure included, loses
    about a fifth from 16:05 to 18:00 and never gains. With GX.cloud a cloud gathers from 15:30 and is closed by 16:15, the sunset: no disc, no gold (modelled; the accounts differ) */
 var L0=lightAt, yy=function(c){ return 0.2126*c.r+0.7152*c.g+0.0722*c.b; }, SK=yy(lin(LIGHT_RIG.hemiSky)), FL=yy(fillLight.color)*Math.sin(Math.atan(60/130)), T0=965, T1=1080;
 function cloudy(t){ var R=L0(t), v=GX.cloud&&t>930?0.92*smoothstep(930,975,t):0; if(v<=0) return R; var g=lin(0x3E444A), k=new THREE.Color(0x565D63);
  R.i*=1-0.9*v; R.fill*=1-0.5*v; R.hemi+=0.34*v; R.c=R.c.clone().lerp(new THREE.Color(0xC9D0D6),v); R.vis=1/((1-v)/R.vis+v/16); R.fogC=R.fogC.clone().lerp(g,v); R.sky=R.sky.map(function(c){ return c.clone().lerp(k,0.8*v); }); R.disc*=1-v; R.grade=R.grade.slice(); R.grade[1]=R.grade[1].map(function(x){ return x+(1-x)*v; });
  R.hemi=Math.max(0.05,R.hemi+(0.96*level(L0(t))-level(R))/(R.grade[5]*SK)*Math.min(1,v*4)); return R; }   /* never brighter than the clear evening */
 function level(R){ return (R.i*yy(R.c)*Math.max(0,R.dir.y)+R.hemi*SK+R.fill*FL)*R.grade[5]; } var B0=null;
 lightAt=function(t){ var R=cloudy(t), s=R.sun; if(s.am||t<T0) return R;
  var w=smoothstep(-6,0,s.geo), f=w>0.5?smoothstep(0.5,1,w):smoothstep(0.5,0,w); R.dir=w>0.5?sunWorldDir(s.az,drawnAltitude(Math.max(0.5,s.alt))):NIGHT_DIR.clone(); R.i*=f; if(w<=0.5){ R.c=new THREE.Color(0x8FA2B6); R.i*=0.45; }
  if(B0===null||B0[0]!==GX.cloud) B0=[GX.cloud,level(cloudy(T0))]; var want=B0[1]*(1-0.20*clamp01((t-T0)/(T1-T0))); R.hemi=Math.max(0.05,R.hemi+(want-level(R))/(R.grade[5]*SK)); return R; };
 GX.level=function(t){ return level(lightAt(t)); };
 /* 2f the ice does not mirror the counter-light: its highlight is the white patch of 15:00 (the sun is behind the eye there). The sun's own sheen stays */
 if(WATER_MATS&&WATER_MATS.land.ice) [WATER_MATS.land.ice].forEach(function(m){ var old=m.onBeforeCompile, k0=m.customProgramCacheKey; m.onBeforeCompile=function(sh){ old.call(m,sh); sh.uniforms.uPD=F.uPD; sh.uniforms.uPF=F.uPF; sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nuniform vec3 uPD; uniform vec3 uPF;").replace("#include <lights_fragment_end>","#include <lights_fragment_end>\n{ IncidentLight cl; cl.direction=normalize((viewMatrix*vec4(uPD,0.0)).xyz); cl.color=uPF; cl.visible=true; vec3 ir=saturate(dot(geometry.normal,cl.direction))*cl.color; ir*=PI; reflectedLight.directSpecular=max(vec3(0.0),reflectedLight.directSpecular-ir*BRDF_Specular_GGX(cl,geometry.viewDir,geometry.normal,material.specularColor,material.specularRoughness)); }"); }; m.customProgramCacheKey=function(){ return "gx-ice|"+k0.call(m); }; });
 world.roads.concat(world.water,world.iceRims||[]).forEach(function(m){ m.receiveShadow=true; });
 var seen=new Set(); scene.traverse(function(o){ [].concat(o.material||[]).forEach(function(m){ if(seen.has(m)) return; seen.add(m); m.defines=Object.assign({},m.defines,{GX_AIR:1}); m.needsUpdate=true; }); });
 _lightKey=""; applyLight(true); placeLights(); applyAtmo(); requestRender(3); })();
/* 3. the troops, the same men and the same cloths. 3a a battalion on the move stands in files (4 by 6, 3 by 8), in the fight in line (8 by 3) as now; 3b broken
   and repulsed men stand out of their ranks, none fallen and none fewer; 3c the standards hang; 3d the bayonet sits on its muzzle; 3e no dust */
(function(){ if(!GX.troops) return;
 var DIS={broken:1,repulsed:0.6,encircled:0.4,retreating:0.25,withdrawing:0.25};
 Object.keys(units).forEach(function(id){ var b=units[id].block, u=b&&b.userData; if(!u||!u.layout||!u.batFigs||!u.batFigs.length||u.batFigs[0].horse||u.perBat!==24) return;
  u.batFigs.forEach(function(g){ g.b0=g.base.slice(); g.r0=g.rots.slice(); }); var old=u.layout, last="";
  u.layout=function(sw,sd,force){ var q=sd/sw, cf=q<1.85?8:q<4.5?4:3, d=DIS[liveStatus(id,curPhase)]||0, key=cf+"|"+d;
   if(key!==last){ last=key; u.batFigs.forEach(function(g){ for(var k=0;k<g.n;k+=24){ var cx=0, cz=0, i; for(i=0;i<24;i++){ cx+=g.src[k+i][0]/24; cz+=g.src[k+i][2]/24; }
      for(i=0;i<24;i++){ var j=k+i, f=i%cf, r=(i-f)/cf, x=cf===8?g.b0[j*3]:cx+2.7*((f+0.5)/cf-0.5)+(srnd(j)-0.5)*0.06, z=cf===8?g.b0[j*3+2]:cz-1.6*((r+0.5)/(24/cf)-0.5)+(srnd(j+41)-0.5)*0.05;
       g.base[j*3]=x+(srnd(j*3+1)-0.5)*1.1*d; g.base[j*3+2]=z+(srnd(j*3+2)-0.5)*1.5*d; g.rots[j]=g.r0[j]+(srnd(j*5+3)-0.5)*2.6*d; g.rs[j]=Math.sin(g.rots[j]); g.rc[j]=Math.cos(g.rots[j]); } } }); }
   return old(sw,sd,force); }; units[id].seated=false; });
 (function(){ var P=GEO.flag.attributes.position, n=10, W=2.4; for(var i=0;i<P.count;i++){ var q=(P.getX(i)+1.2)/W, y=P.getY(i); P.setX(i,-1.2+W*0.56*(q-0.10*Math.sin(6.2832*1.5*q)/6.2832)); P.setZ(i,0.25*Math.sin(3*Math.PI*q)*(0.3+0.7*q)); P.setY(i,y-0.59*q*q*(y>0?1:0.55)); } P.needsUpdate=true; GEO.flag.computeVertexNormals(); })();
 (function(){ var a0=[0.346,1.663,0.031], a1=[0.314,1.977,0.089], b0=[0.208,1.732,0.231], b1=[0.183,1.975,0.275], N=0;
  function dir(p,q){ var d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]], L=Math.hypot(d[0],d[1],d[2]); return [d[0]/L,d[1]/L,d[2]/L,L]; } var A=dir(a0,a1), B=dir(b0,b1);
  kitGeos().forEach(function(g){ var P=g.attributes.position; if(!P||P.gx) return; P.gx=1; for(var i=0;i<P.count;i++){ var v=[P.getX(i),P.getY(i),P.getZ(i)], r=[v[0]-a0[0],v[1]-a0[1],v[2]-a0[2]], t=r[0]*A[0]+r[1]*A[1]+r[2]*A[2], e=[r[0]-t*A[0],r[1]-t*A[1],r[2]-t*A[2]]; if(t<-0.02||t>A[3]+0.02||Math.hypot(e[0],e[1],e[2])>0.035) continue; N++; var s=t/A[3]*B[3]; P.setXYZ(i,b0[0]+B[0]*s+e[0],b0[1]+B[1]*s+e[1],b0[2]+B[2]*s+e[2]); } P.needsUpdate=true; }); GX.bayonet=N; })();
 var S0=smokePlace; smokePlace=function(){ Object.keys(units).forEach(function(k){ if(units[k].dust) units[k].dust.visible=false; }); S0.apply(this,arguments); };
 requestRender(3); })();
/* 4. shadows nearer the season's length: men, trees and poles cast to at most 2.6 times their height, never longer than the true sun's (today about a quarter of it) */
(function(){ if(!GX.shadows) return; var S={value:1}; CULL.on=false;
 function hook(d,key){ var old=d.onBeforeCompile, k0=d.customProgramCacheKey; d.onBeforeCompile=function(sh){ if(old) old.call(d,sh); sh.uniforms.uSt=S; sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nuniform float uSt;").replace("#include <project_vertex>","transformed.y*=uSt;\n#include <project_vertex>"); }; d.customProgramCacheKey=function(){ return key+"|"+k0.call(d); }; d.needsUpdate=true; }
 var seen=new Set(); CULL.meshes.forEach(function(m){ var d=m.customDepthMaterial; if(d&&!seen.has(d)){ seen.add(d); hook(d,"gx-sh"); } });
 treeMesh.children.concat(coniferMesh.children).forEach(function(m){ if(!m.castShadow) return; var d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide}); hook(d,"gx-sht"); m.customDepthMaterial=d; });
 var P0=placeLights; placeLights=function(){ P0(); if(!LIGHT_NOW||!LIGHT_NOW.sun) return; var a=Math.max(0.5,LIGHT_NOW.sun.alt)*Math.PI/180, tru=1/Math.tan(a), drawn=tru/DISPLAY.factor; S.value=Math.max(1,Math.min(DISPLAY.factor,Math.min(tru,2.6)/drawn)); }; GX.S=S; placeLights(); requestRender(3); })();
/* 5. powder smoke lying low along the firing line: who smokes and when are as they are (smokeAmount); more and smaller puffs, flat, in the light of the hour, drifting with the battle's clock */
(function(){ if(!GX.smoke) return; var N=9;
 Object.keys(units).forEach(function(id){ var g=units[id].smoke; if(!g||!g.children.length) return; while(g.children.length<N){ var q=g.children[0], s=new THREE.Sprite(q.material.clone()); s.renderOrder=q.renderOrder; g.add(s); } });
 var W0=smokeWant; smokeWant=function(rec,id,f,p,dim){ var n=SMOKE.want.length; W0(rec,id,f,p,dim); var c=Math.cos(rec.yaw||0), sn=Math.sin(rec.yaw||0); for(var i=n;i<SMOKE.want.length;i++){ var w=SMOKE.want[i], j=i-n, h=srnd(j*7+rec.delay*97), h2=srnd(j*11+rec.delay*53), off=(h-0.3)*3.2, al=(h2-0.5)*1.8; w.x+=sn*off+c*al; w.z+=c*off-sn*al; w.s*=0.62+0.55*h; w.op*=0.62+0.5*h2; } };
 var P0=smokePlace; smokePlace=function(){ smokeT=clock*0.35; P0.apply(this,arguments); var L=LIGHT_NOW; if(!L) return; var k=Math.min(1,0.30+0.55*L.i/1.0), col=new THREE.Color(0xC9C6BE).convertSRGBToLinear(); col.r*=k*(0.75+0.25*L.c.r); col.g*=k*(0.75+0.25*L.c.g); col.b*=k*(0.80+0.25*L.c.b);
  Object.keys(units).forEach(function(id){ var g=units[id].smoke; if(!g||!g.visible) return; g.children.forEach(function(sp){ sp.material.color.copy(col); sp.position.y-=sp.scale.y*0.20; sp.scale.y*=0.60; }); }); }; requestRender(3); })();

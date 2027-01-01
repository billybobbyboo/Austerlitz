/* Prototype: streams as water, not as roads. Laid over the running page (landscape only). window.PW={core,col,reed,meander,soft,shadow}. Undo: PW_OFF(). NOT product code.
   Nothing guarded is read for writing: the courses, the ribbons' widths (RIBBON_W) and the meshes stay; only the ribbons' materials, two attributes and flags change. */
(function(){
  var P=Object.assign({core:0.62,col:0x232F35,reed:0x6E6545,meander:0.34,soft:true,shadow:true,road:true},window.PW||{}), keep=[], FREE=6, kSeed=0;
  function attrs(o,join){ var D=o.userData.drape, C=D.c, n=C.length/2, q=1; while(q<n&&C[2*q]===C[0]&&C[2*q+1]===C[1]) q++;
    var rows=n/q, L=[0], A=new Float32Array(n*4), i, k; for(i=1;i<rows;i++) L.push(L[i-1]+Math.hypot(C[2*i*q]-C[2*(i-1)*q],C[2*i*q+1]-C[2*(i-1)*q+1]));
    for(i=0;i<rows;i++) for(k=0;k<q;k++){ var t=Math.min(join[0]?1:smoothstep(0,FREE,L[i]),join[1]?1:smoothstep(0,FREE,L[rows-1]-L[i])), a=(i*q+k)*4;
      A[a]=-1+2*k/(q-1); A[a+1]=L[i]+kSeed; A[a+2]=ribbonWidth(D)/2; A[a+3]=t; }
    kSeed+=137; o.geometry.setAttribute("aSt",new THREE.BufferAttribute(A,4)); }
  var ALL=[GOLDBACH,LITAVA].concat(BROOKS);
  function joins(o){ var C=o.userData.drape.c, n=C.length, ends=[[C[0],C[1]],[C[n-2],C[n-1]]], own=null, best=1e9;
    ALL.forEach(function(l){ var d=Math.hypot(l[0][0]-ends[0][0],l[0][1]-ends[0][1])+Math.hypot(l[l.length-1][0]-ends[1][0],l[l.length-1][1]-ends[1][1]); if(d<best){ best=d; own=l; } });
    return ends.map(function(e){ return inMereDisc(e[0],e[1])||Math.abs(e[1])>124||ALL.some(function(l){ return l!==own&&polyDist(e[0],e[1],l)<0.8; }); }); }
  function mat(kind,color,rough,env){ var m=new THREE.MeshStandardMaterial({color:lin(color),roughness:rough,metalness:0,envMapIntensity:env,side:THREE.DoubleSide,transparent:true,depthWrite:false});
    m.onBeforeCompile=function(sh){ atmoUniforms(sh);
      sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nattribute vec4 aSt; varying vec4 vSt; varying vec3 vSw;")
        .replace("#include <begin_vertex>","#include <begin_vertex>\nvSt=aSt; vSw=(modelMatrix*vec4(transformed,1.0)).xyz;");
      var body= kind==="stream" ?
        "float sD=vSt.x*vSt.z, sU=fwidth(sD), sM=(wNoise(vec2(vSt.y*0.42,3.7))-0.5)*2.0*vSt.z*"+glslF(P.meander)+";\n"+
        "float sW=max(vSt.z*"+glslF(P.core)+"*(0.8+0.4*wNoise(vec2(vSt.y*0.9,8.1))),1.25*sU)*vSt.w;\n"+
        "diffuseColor.a*=(1.0-smoothstep(sW-0.6*sU-0.03,sW+0.6*sU+0.03,abs(sD-sM)))*smoothstep(0.0,0.25,vSt.w);\n"+
        "diffuseColor.rgb*=0.9+0.2*wFbm(vSw.xz*1.3);"
      : "diffuseColor.a*=(1.0-smoothstep("+(kind==="bank"?"0.45":"0.72")+",1.0,abs(vSt.x)+(wFbm(vSw.xz*1.7)-0.5)*"+(kind==="bank"?"0.7":"0.35")+"))*"+(kind==="bank"?"0.75":kind==="road edge"?"0.55":"1.0")+"*vSt.w;\n"+
        "diffuseColor.rgb*=0.8+0.4*wNoise(vSw.xz*5.0);";
      sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec4 vSt; varying vec3 vSw;\n"+WATER_GLSL)
        .replace("#include <color_fragment>","#include <color_fragment>\n"+body)
        .replace("#include <lights_fragment_maps>","#include <lights_fragment_maps>\n"+(kind==="stream"?"{ float sG=1.0-max(normalize(cameraPosition-vSw).y,0.0); radiance*=1.0+2.0*sG*sG*sG; }":"")); };
    m.customProgramCacheKey=function(){ return "pw-"+kind+JSON.stringify(P); }; return m; }
  var M={stream:mat("stream",P.col,0.6,0.5), bank:mat("bank",P.reed,0.96,0.3)};
  waterMeshes.concat(roadMeshes).forEach(function(o){ var D=o.userData.drape; if(!D){ keep.push([o,o.material,o.receiveShadow,o.renderOrder]); if(P.shadow) o.receiveShadow=true; return; }
    keep.push([o,o.material,o.receiveShadow,o.renderOrder]); if(P.shadow) o.receiveShadow=true;
    var road=D.group==="road"; if(road&&!P.road||!P.soft){ if(!road&&!P.soft){ o.material=o.material.clone(); o.material.color.copy(lin(D.kind==="bank"?P.reed:P.col)); } return; }
    attrs(o,road?[true,true]:joins(o));
    o.material=road?mat(D.kind,0xffffff,0.95,0.32):M[D.kind]; if(road) o.material.color.copy(keep[keep.length-1][1].color);
    o.renderOrder=-10+({bank:0,stream:1,"road edge":2,road:3}[D.kind]); });   /* transparent now: drawn before the ice (which writes no depth) and in their own order */
  /* the paper map keeps its own water and roads: the study's taken off there and put back after it, as waterPresentation and roadPresentation swap the page's */
  var on=keep.map(function(k){ var o=k[0]; return [o,o.material,o.receiveShadow,o.renderOrder]; });
  function swap(staff){ keep.forEach(function(k,i){ var s=staff?k:on[i], o=k[0]; o.receiveShadow=s[2]; o.renderOrder=s[3]; if(!staff||roadMeshes.indexOf(o)>=0) o.material=s[1]; }); }
  var W0=waterPresentation, R0=roadPresentation; waterPresentation=function(s){ W0(s); swap(s); }; roadPresentation=function(s){ R0(s); swap(s); };
  window.PW_OFF=function(){ keep.forEach(function(k){ k[0].material=k[1]; k[0].receiveShadow=k[2]; k[0].renderOrder=k[3]; }); requestRender(3); };
  requestRender(3);
})();

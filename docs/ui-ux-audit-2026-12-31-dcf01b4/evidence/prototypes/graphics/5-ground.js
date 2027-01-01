/* Prototype, laid over the running page (desktop, WebGL 2, Landscape): the ground's four changes, each with its switch. window.PG={strips:0,...} before loading to leave one out. Not product code. */
(function(){
  var P=window.PG=Object.assign({strips:1,fill:1,relief:1,rim:1},window.PG||{}), N=GROUND_NX, i;
  /* relative relief: the model ground's height less its mean over about 3 km (three box passes), in metres, saturating; into the colour attribute's unused blue */
  function box(a,w,h,r,hor){ var o=new Float32Array(a.length), n=hor?w:h, m=hor?h:w, st=hor?1:w, sl=hor?w:1;
    for(var l=0;l<m;l++){ var s=0, at=function(k){ return a[l*sl+Math.max(0,Math.min(n-1,k))*st]; }; for(var k=-r;k<=r;k++) s+=at(k); for(k=0;k<n;k++){ o[l*sl+k*st]=s/(2*r+1); s+=at(k+r+1)-at(k-r); } } return o; }
  var mean=Float32Array.from(gridH); for(i=0;i<3;i++) mean=box(box(mean,G_NX,G_NZ,39,true),G_NX,G_NZ,39,false);
  var kM=GEOREF.elevM(1)-GEOREF.elevM(0), rel=new Float32Array(gridH.length); for(i=0;i<rel.length;i++) rel[i]=Math.tanh((gridH[i]-mean[i])*kM/20);
  var pos=groundMesh.geometry.attributes.position.array, mk0=makePalette;
  function put(o){ for(var q=0;q<o.length/3;q++){ var x=pos[q*3], z=pos[q*3+2], e=Math.max(Math.abs(x)/180,Math.abs(z)/155); o[q*3+2]=gridAt(rel,x,z)*(1-smoothstep(0.90,1,e)); } return o; }
  makePalette=function(kind){ var o=mk0(kind); return kind==="natural"?put(o):o; }; Object.keys(_palNat).forEach(function(k){ put(_palNat[k]); });
  /* the apron's normals averaged over its shared corners (it ships one flat normal a triangle) */
  (function(){ var g=apronMesh.geometry, p=g.attributes.position.array, n=g.attributes.normal.array, S={}; for(var q=0;q<p.length;q+=3){ var k=p[q]+","+p[q+2], s=S[k]||(S[k]=[0,0,0]); s[0]+=n[q]; s[1]+=n[q+1]; s[2]+=n[q+2]; }
    for(q=0;q<p.length;q+=3){ var v=S[p[q]+","+p[q+2]], L=Math.hypot(v[0],v[1],v[2])||1; n[q]=v[0]/L; n[q+1]=v[1]/L; n[q+2]=v[2]/L; } g.attributes.normal.needsUpdate=true; })();
  var U={uPG:{value:new THREE.Vector4(P.strips,P.fill,P.relief,P.rim)}, uFD:{value:new THREE.Vector3()}, uFC:{value:new THREE.Vector3()}};
  function fill(){ var c=fillLight.color, k=fillLight.intensity; U.uFD.value.copy(fillLight.position).normalize(); U.uFC.value.set(c.r*k,c.g*k,c.b*k); }
  var HEAD=["uniform vec4 uPG; uniform vec3 uFD; uniform vec3 uFC; uniform float uAp;",
    "float gH(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }",
    "vec3 gCr(float r){ return r<0.42?vec3(0.502,0.478,0.408):r<0.68?vec3(0.420,0.384,0.333):r<0.88?vec3(0.435,0.443,0.349):vec3(0.424,0.435,0.341); }",   /* stubble, plough, pasture, winter sowing: design values */
    /* furlongs 330 x 570 m, brick-laid in generic zones of about 2 km with one bearing each; strips 17 m wide (the 1825 sketches: about 7 to 22 m); averaged where finer than a pixel */
    "float gFurCrop=0.0, gFw=0.0; vec3 gFur(vec2 w){ const float Z0=34.0; vec2 g=floor(w/Z0), zb=vec2(0.0), c0=vec2(0.0); float b=1e9, b2=1e9;",
    "  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 c=g+vec2(float(i),float(j)), q=(c+0.5+0.8*(vec2(gH(c),gH(c+vec2(57.0,13.0)))-0.5))*Z0; float d=distance(w,q); if(d<b){ b2=b; b=d; zb=c; c0=q; } else b2=min(b2,d); }",
    "  float a=gH(zb+vec2(5.0,2.0))*3.14159, s0=zb.x*13.0+zb.y*29.0; vec2 d=w-c0; float p=d.x*cos(a)+d.y*sin(a), q=-d.x*sin(a)+d.y*cos(a);",
    "  float i=floor(p/5.2), of=gH(vec2(i+s0,5.0))*9.0, j=floor((q+of)/9.0), u=p-i*5.2, v=q+of-j*9.0, sw=(gH(vec2(i+s0+3.0,j+17.0))<0.35?v:u)/0.27, sid=floor(sw);",
    "  float fw=gFw, r=gH(vec2(floor(i/3.0)+21.0+s0,floor(j/2.0)+4.0)), h=gH(vec2(sid+i*31.0+s0,j*13.0+7.0)), h2=gH(vec2(sid+i*7.0+s0,j*3.0+1.0)), fd=1.0-smoothstep(0.30,0.85,fw/0.27);",
    "  gFurCrop=r<0.42?0.0:r<0.68?1.0:r<0.88?2.0:3.0; vec3 base=gCr(r), mn=vec3(0.445,0.435,0.358), c=mix(mix(base,mn,0.24),(h2<0.24?gCr(fract(r+0.3+h2)):base)*(0.90+0.20*h),fd);",
    "  c*=0.965+0.07*gH(vec2(i+77.0+s0,j+5.0)); c=mix(c,mn,0.45*smoothstep(0.25,0.60,fw));",
    "  float e=min(min(min(u,5.2-u),min(v,9.0-v)),(b2-b)*0.5), wd=max(0.07,fw); return c*(1.0-0.16*min(1.0,0.07/wd)*(1.0-smoothstep(wd*0.5,wd*1.2,e))); }"].join("\n");
  function hook(mesh,ap){ var m=mesh.material, old=m.onBeforeCompile; m.onBeforeCompile=function(sh){ old.call(m,sh); for(var k in U) sh.uniforms[k]=U[k]; sh.uniforms.uAp={value:ap};
      var miss=[], f=sh.fragmentShader, R=function(a,b){ if(f.indexOf(a)<0) miss.push(a.slice(0,40)); f=f.replace(a,function(){ return b; }); };
      R("void main() {",HEAD+"\nvoid main() {\n  gFw=length(fwidth(vWxz))*0.7071;");
      R("  float hollow=max(0.0,0.94-ao)*2.4","  if(paper<0.5&&uPG.x>0.5){ if(gCls==0.0){ bc=gFur(vWxz)*(0.95+0.07*e); gCrop=gFurCrop; } else if(gCls==1.0) bc=vec3(0.400,0.424,0.329)*t; else if(gCls==2.0) bc=vec3(0.333,0.369,0.314)*t; }\n  float hollow=max(0.0,0.94-ao)*2.4");
      R("  gCol=clamp(gLin(bc),0.0,1.0);","  if(paper<0.5) bc*=1.0+uPG.z*vColor.b*vec3(0.18,0.15,0.07);\n  gCol=clamp(gLin(bc),0.0,1.0);");
      R("float gCell=","if(uAp>0.5&&uPG.x>0.5){ gCol=gLin(gFur(vWxz)*0.985); }\nfloat gCell=");
      R("(uMode>0.5?gCol:vColor)","((uMode>0.5||(uAp>0.5&&uPG.x>0.5))?gCol:vColor)");
      R("  diffuseColor*=texelColor;","  if(uPG.x>0.5&&((uMode>0.5&&uMode<1.5&&gCls<2.5)||uAp>0.5)) texelColor.rgb=vec3(0.25,0.225,0.18)*dot(texelColor.rgb,vec3(0.2126,0.7152,0.0722))/max(uCellLum[int(gCell+0.5)],0.001);\n  diffuseColor*=texelColor;");
      /* the fill opposite the sun lights the ground as if it were level, so it lifts the shade without washing out the slopes */
      R("#include <lights_fragment_end>","#include <lights_fragment_end>\n  if(uMode<1.5) reflectedLight.directDiffuse+=uPG.y*(uFD.y-max(0.0,dot(inverseTransformDirection(normal,viewMatrix),uFD)))*uFC*diffuseColor.rgb;");
      R("#include <fog_fragment>","#include <fog_fragment>\n#ifdef USE_FOG\n#ifndef GX_HZ\n#define GX_HZ fogColor\n#endif\n  if(uAp>0.5) gl_FragColor.rgb=mix(gl_FragColor.rgb,GX_HZ,uPG.w*smoothstep(0.50,0.90,length(vWxz/vec2(860.0,760.0))));\n#endif");
      sh.fragmentShader=f; if(miss.length) console.warn("proto-ground: not found",miss); };
    m.customProgramCacheKey=function(){ return "proto-ground-"+ap; }; m.needsUpdate=true; mesh.onBeforeRender=fill; }
  hook(groundMesh,0); hook(apronMesh,1); fill(); applyGround(); requestRender(4);
  P.set=function(k,v){ U.uPG.value[{strips:"x",fill:"y",relief:"z",rim:"w"}[k]]=v; requestRender(3); };   /* PG.set("fill",0) to compare */
})();

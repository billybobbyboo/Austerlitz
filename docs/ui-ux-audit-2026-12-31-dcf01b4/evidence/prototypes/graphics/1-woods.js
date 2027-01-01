/* A prototype laid over the running page: the vegetation. window.VG switches its parts: woods (the seven woods no map read supports not drawn), crowns (sprays for
   shells), gardens (fruit trees behind the farmsteads for the ring of 184), floor (leaf litter under a wood), banks (bushes at the drawn banks). Changes no file */
window.VG=Object.assign({woods:false,crowns:true,gardens:true,floor:true,banks:true,MINPX:1.3,KEEP:0.28,BARE:[0x564C41,0x5C5246,0x4F473D,0x625749,0x4C453C]},window.VG||{});
(function(){
  var U={uVgPx:{value:0.0006}}, prevR=window.requestRender;
  /* 1. a crown as sprays: today's trunk, limbs as thin prisms, the twig mass as long thin triangles up and out; each vertex keeps its axis point, rank and the crown's normal */
  var HAB=[{T:1.1,n:348,cr:[[[0,2,0],[1.3,1.08,1.3]],[[0.55,2.35,0.2],[0.78,0.72,0.78]],[[-0.5,2.25,-0.3],[0.73,0.64,0.73]]]},{T:1.5,n:254,cr:[[[0,2.4,0],[0.98,1.12,0.98]],[[0.1,3.4,0.1],[0.72,0.87,0.72]]]},
    {T:0.8,n:348,cr:[[[0,1.6,0],[1.6,0.88,1.5]],[[0.8,1.7,0],[0.72,0.56,0.72]],[[-0.75,1.65,0.3],[0.67,0.52,0.67]]]},{T:1.2,n:254,cr:[[[0,2.4,0],[0.64,1.52,0.64]],[[0,3.5,0],[0.46,0.82,0.46]]]},
    {T:0.7,n:110,cr:[[[0,1.45,0],[1.15,0.8,1.15]]]},{T:0.05,n:64,cr:[[[0,0.5,0],[1,0.62,0.9]],[[0.6,0.4,0.2],[0.6,0.46,0.55]]]}];   /* the last two: a fruit tree, a bush */
  function spray(h,vi){ var P=[],N=[],A=[],C=[],K=[], sd=vi*997+13, rnd=function(){ sd=(sd*16807)%2147483647; return sd/2147483647; }, c0=h.cr[0], top=c0[0][1]+c0[1][1];
    function prism(a,b,r0,r1,n){ var Q=[]; treePrism(Q,a,b,r0,r1,n,0); for(var i=0;i<Q.length;i+=9){ var u=new THREE.Vector3(Q[i+3]-Q[i],Q[i+4]-Q[i+1],Q[i+5]-Q[i+2]).cross(new THREE.Vector3(Q[i+6]-Q[i],Q[i+7]-Q[i+1],Q[i+8]-Q[i+2])).normalize();
      for(var k=0;k<9;k+=3){ P.push(Q[i+k],Q[i+k+1],Q[i+k+2]); A.push(Q[i+k],Q[i+k+1],Q[i+k+2]); N.push(u.x,u.y,u.z); C.push(.6,.6,.6); K.push(0); } } }
    prism([0,0,0],[0,h.T,0],0.17,0.10,5); h.cr.forEach(function(q,ci){ for(var k=0,n=ci?2:5;k<n;k++){ var a=6.283*(k+0.35*rnd())/n+ci, rr=0.45+0.2*rnd(); prism([0,h.T*0.92,0],[q[0][0]+Math.cos(a)*q[1][0]*rr,q[0][1]+0.5*rnd()*q[1][1],q[0][2]+Math.sin(a)*q[1][2]*rr],0.075,0.032,3); } });
    var V=h.cr.map(function(q){ return q[1][0]*q[1][1]*q[1][2]; }), sum=V.reduce(function(a,b){ return a+b; },0);
    while(P.length/9<h.n){ var q=rnd()*sum, ci=0; while(ci<V.length-1&&q>V[ci]){ q-=V[ci]; ci++; } var c=h.cr[ci][0], s=h.cr[ci][1], a=rnd()*6.283, y=Math.min(0.97,-0.6+1.55*rnd()), r=Math.sqrt(1-y*y), k1=0.92+0.14*rnd(), k0=k1-0.34-0.26*rnd(), a2=a+(rnd()-0.5)*0.9;
      var tip=new THREE.Vector3(c[0]+Math.cos(a)*r*s[0]*k1,c[1]+y*s[1]*k1,c[2]+Math.sin(a)*r*s[2]*k1), root=new THREE.Vector3(c[0]+Math.cos(a2)*r*s[0]*k0,c[1]+y*s[1]*k0-0.16*s[1],c[2]+Math.sin(a2)*r*s[2]*k0);
      var n=new THREE.Vector3((tip.x-c[0])/s[0]*0.8,(tip.y-c[1])/s[1]*0.8+0.4,(tip.z-c[2])/s[2]*0.8).normalize(), b=tip.clone().sub(root).cross(n).normalize(), t=rnd()*3.1416, hw=0.036+0.02*rnd(), rk=0.001+0.999*rnd();
      b.multiplyScalar(Math.cos(t)*hw).addScaledVector(n,Math.sin(t)*hw);
      [[root.clone().sub(b),root],[root.clone().add(b),root],[tip,tip]].forEach(function(e){ var p=e[0], m=0.62+0.38*Math.min(1,0.45*Math.hypot((p.x-c0[0][0])/c0[1][0],(p.z-c0[0][2])/c0[1][2])+0.65*Math.max(0,(p.y-h.T)/(top-h.T))); P.push(p.x,p.y,p.z); A.push(e[1].x,e[1].y,e[1].z); N.push(n.x,n.y,n.z); C.push(m,m,m); K.push(rk); }); }
    var g=new THREE.BufferGeometry(); [["position",P,3],["normal",N,3],["aAxis",A,3],["color",C,3],["aRank",K,1]].forEach(function(e){ g.setAttribute(e[0],new THREE.Float32BufferAttribute(e[1],e[2])); }); return g; }
  /* 2. the hook: a twig never thinner than MINPX pixels; as the eye draws off fewer twigs stand, each wider, their cover the same; its normal not turned on a back face */
  function mat(){ var m=matte({color:0xFFFFFF,vertexColors:true,side:THREE.DoubleSide}); m.onBeforeCompile=function(sh){ atmoUniforms(sh); sh.uniforms.uVgPx=U.uVgPx;
      sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nattribute vec3 aAxis; attribute float aRank; uniform float uVgPx;")
        .replace("#include <begin_vertex>","#include <begin_vertex>\nif(aRank>0.0){ float vgS=length(instanceMatrix[0].xyz), vgD=distance((modelMatrix*instanceMatrix*vec4(aAxis,1.0)).xyz,cameraPosition);"+
          " float vgG=max(1.0,uVgPx*vgD/(0.092*vgS)); transformed=aRank>max("+glslF(VG.KEEP)+",1.0/vgG)?vec3(0.0):aAxis+(transformed-aAxis)*vgG; }");
      sh.fragmentShader=sh.fragmentShader.replace("#include <normal_fragment_begin>","#include <normal_fragment_begin>\nnormal=normalize(vNormal);"); };
    m.customProgramCacheKey=function(){ return "vg-"+VG.KEEP; }; return m; }
  function inst(list,geo,cols,sy,cast){ var im=new THREE.InstancedMesh(geo,mat(),Math.max(1,list.length)), d=new THREE.Object3D(), c=new THREE.Color(); im.count=list.length; im.castShadow=cast; im.receiveShadow=!cast;
    list.forEach(function(t,k){ d.position.set(t[0],displayHeight(t[0],t[2]),t[2]); d.rotation.set(0,(k*2.399)%6.283,0); d.scale.set(t[3],t[3]*sy*(0.94+0.2*hash2(k,7)),t[3]); d.updateMatrix(); im.setMatrixAt(k,d.matrix); c.setHex(cols[k%cols.length]).convertSRGBToLinear().multiplyScalar(0.9+0.2*hash2(k,31)); im.setColorAt(k,c); });
    im.userData.kinds=list.map(function(t){ return t[4]; }); return seatInstances(im); }
  /* 3. fruit trees behind each farmstead, in the gardens the sketches of 1825-26 draw there: three rows of three beyond its long range, clear of everything drawn */
  function gardens(){ var out=[], S=BLDG.filter(function(b){ return b.R; }), st={}; BLDG.forEach(function(b){ if(b.part==="street range") st[b.village+b.farm]=b; });
    S.filter(function(b){ return b.part==="long range"; }).forEach(function(b,i){ var R=b.R, N=[Math.cos(R.t),Math.sin(R.t)], T=[-N[1],N[0]], q=st[b.village+b.farm], sg=v8NearSegs([R.x+N[0]*(R.a+1.5),R.z+N[1]*(R.a+1.5)],6); if(q&&(q.R.x-R.x)*T[0]+(q.R.z-R.z)*T[1]<0) T=[-T[0],-T[1]];
      for(var r=0;r<3;r++) for(var c=0;c<3;c++){ var h=hash2(i*13+r*5+c,61), al=-0.3+c*0.72+(h-0.5)*0.22, off=R.a+0.55+r*0.72+(hash2(i*7+c*3,r+17)-0.5)*0.2, x=R.x+N[0]*off+T[0]*al, z=R.z+N[1]*off+T[1]*al, s=0.34+0.14*h, lt=VILL8G.clear.tree+0.45*s, cv=drawnCover(x,z);
        if(inMereDisc(x,z)||cv===2||cv===3||cv===4||cv===7) continue; if(S.some(function(k){ return Math.hypot(k.R.x-x,k.R.z-z)<k.R.a+k.R.b+lt&&v8BoxPt(k.R,x,z)<lt; })||sg.some(function(o){ return segDist(x,z,o.ax,o.az,o.bx,o.bz)<o.h+o.c+0.45*s; })||out.some(function(o){ return Math.hypot(o[0]-x,o[2]-z)<0.5; })) continue; out.push([x,0,z,s,"orchard"]); } }); return out; }
  /* the page */
  var P=woodsPlan(), keep=function(t){ return !VG.woods||t[4]!=="wood"||inPolyW(t[0],t[2],polyWorld(WOODS[0])); }, B=P.broad.concat(gardenTrees(BLDG)).filter(keep), F=P.conif.filter(keep);
  if(VG.gardens) B=B.filter(function(t){ return t[4]!=="village"; }); if(VG.woods){ B=B.concat(F); F=[]; }   /* the pheasantry all broadleaf: its one reading names horse chestnuts */
  B=B.filter(function(t){ return !inMereDisc(t[0],t[2]); }); window.VG_N={trees:B.length,conifers:F.length,gardens:0,banks:0};
  if(VG.crowns){ while(treeMesh.children.length) treeMesh.remove(treeMesh.children[0]); var L=[[],[],[],[]]; B.forEach(function(t,i){ L[((i*7+Math.floor(t[0]*3))%4)&3].push(t); }); L.forEach(function(l,v){ treeMesh.add(inst(l,spray(HAB[v],v),VG.BARE,1,true)); }); if(!F.length) while(coniferMesh.children.length) coniferMesh.remove(coniferMesh.children[0]); }   /* taken out, not hidden: syncLandscapeLayers shows the group again */
  if(VG.gardens){ var G=gardens(); VG_N.gardens=G.length; treeMesh.add(inst(G,spray(HAB[4],9),VG.BARE,1,true)); }
  if(VG.banks){ var b=[], seed=1805; [GOLDBACH,LITAVA].concat(BROOKS).forEach(function(l,li){ var hw=ribbonWidth({base:li===0?4.6:li===1?5.0:2.4,group:"stream"})/2; for(var i=0;i<l.length-1;i++){ var p=l[i], q=l[i+1], d=Math.hypot(q[0]-p[0],q[1]-p[1])||1, nx=-(q[1]-p[1])/d, nz=(q[0]-p[0])/d;
      for(var u=0;u<d;u+=0.55) for(var sd=-1;sd<2;sd+=2){ if(vnoise((p[0]+u)*0.21+sd*40,(p[1]+li*9)*0.21)<0.60) continue; var s=0.22+0.22*hash2(seed++,3), o=hw+0.05+0.35*hash2(seed,9), x=p[0]+(q[0]-p[0])*u/d+nx*sd*o, z=p[1]+(q[1]-p[1])*u/d+nz*sd*o; if(inMereDisc(x,z)||drawnCover(x,z)===5||drawnCover(x,z)===7) continue; b.push([x,0,z,s,"stream"]); } } });
    VG_N.banks=b.length; scene.remove(scrubMesh); scene.add(window.VG_BANK=inst(b,spray(HAB[5],5),VG.BARE,1.1,false)); }
  if(VG.woods){ WOODS.length=1; var ca=covWood.slice(); buildCover(); var t=groundTextures(), a=t.a.image.data; for(var k=0;k<covWood.length;k++) a[k*4+2]=covWood[k]; t.a.needsUpdate=true; }
  if(VG.floor){ COVER_COL.natural[4]=0x4F4335; if(typeof _gPal!=="undefined") _gPal={}; applyGround(); }
  function px(){ var c=camera; U.uVgPx.value=VG.MINPX*2*Math.tan((c.fov||37)*Math.PI/360)/(renderer.domElement.height*(FX.on?FX.scale:1)); }
  var R0=renderFrame; renderFrame=function(){ px(); return R0.apply(this,arguments); }; renderer.shadowMap.needsUpdate=true; if(prevR) requestRender(4);
})();

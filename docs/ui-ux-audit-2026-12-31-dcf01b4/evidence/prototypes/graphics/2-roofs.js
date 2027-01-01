/* Prototype A (architecture): laid over the running page, or run headless in world.js's scope. Presentation only; no data read but BLDG's own records.
   1 the roofs' courses run along the ridge (today they run from eave to ridge); 2 the gable ends are wall, not roof; 3 the eight spired churches' and the chapel's naves get the
   tiled roof the sources sheet already says they have; 4 no window or door painted on a flat top; 5 quieter thatch and tile. ARCH.off() undoes it. */
var ARCH=(function(){
  var M=BLDG.meshes, sc=M.roofs.parent, V=THREE.Vector3, m=new THREE.Matrix4(), P=new V(), Q=new THREE.Quaternion(), S=new V(), R90=new THREE.Quaternion().setFromAxisAngle(new V(0,1,0),Math.PI/2), C=new THREE.Color();
  var g0=M.roofs.geometry, u0=Float32Array.from(M.houses.geometry.attributes.uv.array), lay0=layBuildings;
  function geo(p,u,idx){ var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); g.setAttribute("uv",new THREE.Float32BufferAttribute(u,2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  /* the two slopes alone: u along the ridge, v from eave to ridge, so a canvas row is a course */
  var slopes=geo([.5,0,-.5, 0,.5,-.5, 0,.5,.5, .5,0,.5, -.5,0,.5, 0,.5,.5, 0,.5,-.5, -.5,0,-.5],[0,0,0,1,1,1,1,0, 0,0,0,1,1,1,1,0],[0,1,2,0,2,3,4,5,6,4,6,7]);
  var gable=geo([-.5,0,.5, .5,0,.5, 0,.5,.5, .5,0,-.5, -.5,0,-.5, 0,.5,-.5],[0,0,1,0,.5,1,0,0,1,0,.5,1],[0,1,2,3,4,5]);
  var L=[]; BLDG.forEach(function(b){ if(b.ir!=null) L.push([M.roofs,b.ir,b]); else if(b.it!=null) L.push([M.thatch,b.it,b]); });
  var N=BLDG.filter(function(b){ return b.church==="spired"||b.church==="chapel"; });
  function im(g,mat,n,shadow){ var x=new THREE.InstancedMesh(g,mat,n); x.castShadow=shadow; x.receiveShadow=true; x.frustumCulled=false; x.visible=M.roofs.visible; sc.add(x); return x; }
  var nave=im(slopes,M.roofs.material,N.length,true), gab=im(gable,matte({color:0xFFFFFF,flatShading:true}),L.length+N.length,false);
  var PAL={thatch:[0x7A7262,0x867C69,0x6F685A,0x81796A], roofs:[0x7B4D3E,0x70483A,0x664B40,0x82543F,0x5A4B42], plaster:0xD9D2C2};
  function wallCol(i,out){ M.houses.getColorAt(i,out); C.setHex(PAL.plaster).convertSRGBToLinear(); return out.multiply(C); }
  function seat(){
    L.forEach(function(q,i){ q[0].getMatrixAt(q[1],m); m.decompose(P,Q,S); S.z*=1.004/BLD8G.over[1]; m.compose(P,Q,S); gab.setMatrixAt(i,m); });
    N.forEach(function(b,i){ M.houses.getMatrixAt(b.iw[0],m); m.decompose(P,Q,S); var along=S.x, across=S.z, rise=BLD8G.pitch.tile*across*BLD8G.over[0]/2; P.y+=S.y/2; Q.multiply(R90);
      m.compose(P,Q,new V(across*BLD8G.over[0],rise/0.5,along*1.03)); nave.setMatrixAt(i,m); m.compose(P,Q,new V(across*BLD8G.over[0],rise/0.5,along*1.002)); gab.setMatrixAt(L.length+i,m); });
    nave.instanceMatrix.needsUpdate=gab.instanceMatrix.needsUpdate=true; }
  var tc=new THREE.Color(), keepT=M.thatch.instanceColor.array.slice(), keepR=M.roofs.instanceColor.array.slice();
  function on(){ M.roofs.geometry=M.thatch.geometry=slopes; var uv=M.houses.geometry.attributes.uv; for(var i=8;i<16;i++) uv.setXY(i,0.02,0.6); uv.needsUpdate=true;
    BLDG.forEach(function(b,i){ var k=(b.farm!=null?b.farm*7+b.village.length*13:i*5);
      if(b.it!=null) M.thatch.setColorAt(b.it,tc.setHex(PAL.thatch[(k*5)%4]).convertSRGBToLinear().multiplyScalar(0.88+0.22*((k*11)%7)/7));
      if(b.ir!=null) M.roofs.setColorAt(b.ir,tc.setHex(PAL.roofs[(k*7)%5]).convertSRGBToLinear().multiplyScalar(0.86+0.26*((k*13)%7)/7)); });
    M.thatch.instanceColor.needsUpdate=M.roofs.instanceColor.needsUpdate=true;
    L.forEach(function(q,i){ var b=q[2]; if(b.ib!=null) M.barns.getColorAt(b.ib,tc); else if(b.iw!=null) wallCol(b.iw,tc); else tc.setHex(LAND_COL.stone).convertSRGBToLinear(); gab.setColorAt(i,tc); });
    N.forEach(function(b,i){ gab.setColorAt(L.length+i,wallCol(b.iw[0],tc)); nave.setColorAt(i,tc.setHex(PAL.roofs[i%5]).convertSRGBToLinear()); });
    seat(); layBuildings=function(){ lay0(); seat(); }; }
  on();
  return {nave:nave, gables:gab, slopes:slopes, off:function(){ M.roofs.geometry=M.thatch.geometry=g0; M.houses.geometry.attributes.uv.array.set(u0); M.houses.geometry.attributes.uv.needsUpdate=true;
    M.thatch.instanceColor.array.set(keepT); M.roofs.instanceColor.array.set(keepR); M.thatch.instanceColor.needsUpdate=M.roofs.instanceColor.needsUpdate=true; sc.remove(nave); sc.remove(gab); layBuildings=lay0; },
    show:function(v){ nave.visible=gab.visible=v; }};
})();
if(typeof requestRender==="function") requestRender(4);

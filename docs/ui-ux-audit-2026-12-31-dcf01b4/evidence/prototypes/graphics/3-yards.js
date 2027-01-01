/* Prototype B (architecture): the villages' ground. One mesh of the drawn ground's own triangles under each village's place, lifted 0.05, textured from one canvas painted
   from the farmsteads' plots as planned (BLDG.plans): the yard behind the house trodden earth, a garden strip behind the yard, as the sketches of 1825-1826 show them
   (readings-cadastre.md 1.1-1.3; for 1805 an inference). Depths and colours are design values. PLOTS.show(false) hides it. */
var PLOTS=(function(){
  var T=256, NX=5, NY=4, cv=document.createElement("canvas"); cv.width=T*NX; cv.height=T*NY; var x=cv.getContext("2d"), sc=BLDG.meshes.roofs.parent;
  var COL={yard:"rgba(112,102,84,",garden:"rgba(70,68,46,",edge:"rgba(40,38,28,"}, stat={gardens:0,short:0,none:0,plots:0}, GD=[2.9,2.3,1.7,1.2];
  var allPlots=[]; VILLAGES.forEach(function(v){ BLDG.plans[v[0]].farms.forEach(function(f){ allPlots.push(f.plot.R); }); });
  var solid=BLDG.filter(function(b){ return b.R&&b.part!=="fence"; }).map(function(b){ return b.R; }), WP=woodsPlan(), trees=WP.broad.concat(WP.conif), gardens=[];
  function clear(R,own){ var i, q; for(i=0;i<allPlots.length;i++){ q=allPlots[i]; if(q!==own&&Math.abs(q.x-R.x)<7&&Math.abs(q.z-R.z)<7&&v8Overlap(R,q,-0.03)) return false; }
    for(i=0;i<solid.length;i++){ q=solid[i]; if(Math.abs(q.x-R.x)<8&&Math.abs(q.z-R.z)<8&&v8Overlap(R,q,0.02)) return false; }
    for(i=0;i<gardens.length;i++){ q=gardens[i]; if(Math.abs(q.x-R.x)<7&&Math.abs(q.z-R.z)<7&&v8Overlap(R,q,-0.03)) return false; }
    var S=v8NearSegs([R.x,R.z],4); for(i=0;i<S.length;i++) if(v8SegBox(R,S[i].ax,S[i].az,S[i].bx,S[i].bz)<S[i].h+0.1) return false;
    for(i=0;i<R.pts.length;i++) if(v8Mere(R.pts[i][0],R.pts[i][1])||drawnCover(R.pts[i][0],R.pts[i][1])===4) return false;
    return true; }
  var pos=[], uv=[], idx=[], cw=GROUND_W/GROUND_NX, cd=GROUND_D/GROUND_NZ, LIFT=0.05, xz=[];
  VILLAGES.forEach(function(v,n){ var cc=W(v[1],v[2]), SPAN=Math.max(14,2*(2.6+v[3]*0.46)+6), k=T/SPAN, mine=[], ox=(n%NX)*T, oy=Math.floor(n/NX)*T, P=BLDG.plans[v[0]];
    function poly(R,col,a){ x.beginPath(); R.corners.forEach(function(c,i){ var px=ox+(c[0]-cc[0]+SPAN/2)*k, py=oy+(c[1]-cc[1]+SPAN/2)*k; if(i) x.lineTo(px,py); else x.moveTo(px,py); }); x.closePath(); x.fillStyle=col+a+")"; x.fill(); }
    x.save(); x.beginPath(); x.rect(ox+1,oy+1,T-2,T-2); x.clip();
    P.farms.forEach(function(f,i){ var R=f.plot.R, t=f.long.R.t, nx=Math.cos(t), nz=Math.sin(t), g=null; stat.plots++;
      /* the yard: from the plot's front to its back; then the garden: the plot's width, behind it */
      mine.push(R); poly(R,COL.yard,(0.62+0.12*hash2(i,5)).toFixed(2));
      for(var d=0;d<GD.length&&!g;d++){ var q=v8Rect(R.x+nx*(R.b+GD[d]/2+0.04),R.z+nz*(R.b+GD[d]/2+0.04),R.t,R.a-0.06,GD[d]/2); if(clear(q,R)){ g=q; if(d) stat.short++; } }
      if(!g){ stat.none++; return; } stat.gardens++; gardens.push(g); mine.push(g); poly(g,COL.garden,(0.55+0.2*hash2(i,9)).toFixed(2));
      /* the beds: rows along the plot, and the garden's edge */
      x.lineWidth=1; for(var r=1;r<6;r++){ var w=-g.a+2*g.a*r/6, ca=Math.cos(g.t), sa=Math.sin(g.t), a=[g.x+ca*w+sa*g.b,g.z+sa*w-ca*g.b], b=[g.x+ca*w-sa*g.b,g.z+sa*w+ca*g.b];
        x.strokeStyle=COL.edge+"0.22)"; x.beginPath(); x.moveTo(ox+(a[0]-cc[0]+SPAN/2)*k,oy+(a[1]-cc[1]+SPAN/2)*k); x.lineTo(ox+(b[0]-cc[0]+SPAN/2)*k,oy+(b[1]-cc[1]+SPAN/2)*k); x.stroke(); } });
    /* contact: each building's footprint widened, soft and dark, so the village sits on its ground where no shadow map is drawn (a phone) */
    BLDG.forEach(function(b){ if(b.village!==v[0]||!b.R||b.part==="fence") return; [[0.34,"0.10"],[0.2,"0.14"],[0.08,"0.18"]].forEach(function(q){ poly(v8Rect(b.R.x,b.R.z,b.R.t,b.R.a+q[0],b.R.b+q[0]),"rgba(24,21,16,",q[1]); }); mine.push(b.R); });
    x.restore();
    /* the ground's own triangles under the tile (its grid's cells, its diagonal) */
    var i0=Math.max(0,Math.ceil((cc[0]-SPAN/2+GROUND_W/2)/cw)), i1=Math.min(GROUND_NX,Math.floor((cc[0]+SPAN/2+GROUND_W/2)/cw)), j0=Math.max(0,Math.ceil((cc[1]-SPAN/2+GROUND_D/2)/cd)), j1=Math.min(GROUND_NZ,Math.floor((cc[1]+SPAN/2+GROUND_D/2)/cd)), b0=pos.length/3, w=i1-i0+1;
    for(var j=j0;j<=j1;j++) for(var i=i0;i<=i1;i++){ var gx=-GROUND_W/2+i*cw, gz=-GROUND_D/2+j*cd; pos.push(gx,groundY(gx,gz)+LIFT,gz); uv.push((ox+(gx-cc[0]+SPAN/2)*k)/cv.width,1-(oy+(gz-cc[1]+SPAN/2)*k)/cv.height); }
    for(j=0;j<j1-j0;j++) for(i=0;i<i1-i0;i++){ var qx=-GROUND_W/2+(i0+i+0.5)*cw, qz=-GROUND_D/2+(j0+j+0.5)*cd; if(!mine.some(function(R){ return v8BoxPt(R,qx,qz)<0.95; })) continue; var A=b0+j*w+i, B=A+1, C=A+w, D=C+1; idx.push(A,C,B, C,D,B); } });
  var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
  var mat=matte({color:0xFFFFFF,map:ctexS(cv),transparent:true,depthWrite:false,roughness:0.95}), mesh=new THREE.Mesh(g,mat); mesh.receiveShadow=true; mesh.renderOrder=-1; sc.add(mesh);
  var lay0=layBuildings; layBuildings=function(){ lay0(); var p=g.attributes.position; for(var i=0;i<p.count;i++) p.setY(i,groundY(p.getX(i),p.getZ(i))+LIFT); p.needsUpdate=true; g.computeVertexNormals(); };
  return {mesh:mesh, stat:stat, gardens:gardens, canvas:cv, tris:idx.length/3, show:function(v){ mesh.visible=v; }, off:function(){ sc.remove(mesh); layBuildings=lay0; }};
})();
if(typeof requestRender==="function") requestRender(4);

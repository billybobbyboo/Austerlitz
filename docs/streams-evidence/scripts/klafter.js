/* The sheet grid of the stable cadastre in Moravia, put into today's frame. Each sheet at 1:2880 is 1000 x 800 Vienna fathoms (Klafter), ruled from the tower of
   St Stephen's in Vienna along its meridian and square to it (Cassini and Soldner's projection). So a sheet's frame gives its place, its turn and its scale by itself,
   without a single place read on the map, once it is known which cell of the grid it fills. A fathom is 1.896484 m. The tower: 48.20849 N, 16.37308 E (WGS 84).
   The old net was measured on another earth (Zach's figure) and with errors of its own: its offset from today's net in this district is not known here beforehand and is
   MEASURED against buildings that still stand (place.js), not assumed.
     cellToWgs(east, north): fathoms from the tower -> [lat, lon]; wgsToCell(lat, lon): the other way. */
"use strict";
const A=6378137, F=1/298.257223563, E2=F*(2-F), R=Math.PI/180, LAT0=48.20849*R, LON0=16.37308*R, KL=1.896484;
const M=p=>{ const e4=E2*E2,e6=e4*E2; return A*((1-E2/4-3*e4/64-5*e6/256)*p-(3*E2/8+3*e4/32+45*e6/1024)*Math.sin(2*p)+(15*e4/256+45*e6/1024)*Math.sin(4*p)-(35*e6/3072)*Math.sin(6*p)); }, M0=M(LAT0);
function wgsToM(lat,lon){ const p=lat*R, l=lon*R, N=A/Math.sqrt(1-E2*Math.sin(p)**2), T=Math.tan(p)**2, a=(l-LON0)*Math.cos(p), C=E2*Math.cos(p)**2/(1-E2);
  return [N*(a-T*a**3/6-(8-T+8*C)*T*a**5/120), M(p)-M0+N*Math.tan(p)*(a*a/2+(5-T+6*C)*a**4/24)]; }
function mToWgs(x,y){ let lat=LAT0/R+y/111200, lon=LON0/R+x/(111320*Math.cos(LAT0)); for(let i=0;i<12;i++){ const q=wgsToM(lat,lon); lat+=(y-q[1])/111200; lon+=(x-q[0])/(111320*Math.cos(lat*R)); } return [lat,lon]; }
module.exports={KL, wgsToCell:(lat,lon)=>wgsToM(lat,lon).map(v=>v/KL), cellToWgs:(e,n)=>mToWgs(e*KL,n*KL)};
if(require.main===module){ const P={"Schlapanitz church":[49.169658,16.726577],"Sokolnitz castle":[49.119172,16.726282],"Telnitz church":[49.102113,16.718287],"Kobelnitz":[49.138134,16.73193],"Puntowitz":[49.152257,16.742391]};
  for(const k in P){ const c=module.exports.wgsToCell(...P[k]); console.log(k,c.map(v=>v.toFixed(1)).join(", "),"| cell",Math.floor(c[0]/1000),Math.floor(c[1]/800),"| inside it",(c[0]-1000*Math.floor(c[0]/1000)).toFixed(0),(c[1]-800*Math.floor(c[1]/800)).toFixed(0)); } }

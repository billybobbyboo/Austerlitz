#!/usr/bin/env node
/* The two sketches' whole-sheet thumbnails (level 0 of the Moravian Land Archive's viewer, archived on 29 October 2026 in
   docs/stage8-evidence/8h/geo/raw/mza/<ID>/map.jpg), with today's commune boundaries (RUIAN, raw/ruian/territories_4326.json.gz) and the
   drawn outlines W2 and W3 in one metric frame (metres east and north in S-JTSK turned to true north at the sheet), for sketch-fit.py.
     node docs/pr11-woods-evidence/scripts/sketch-sheets.js      writes data/sketch-frames.json */
"use strict";
const fs=require("fs"), zlib=require("zlib"), path=require("path"), R=path.join(__dirname,"..","..",".."), GEO=path.join(R,"docs/stage8-evidence/8h/geo");
const T=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(GEO,"raw/ruian/territories_4326.json.gz")))), O=JSON.parse(fs.readFileSync(path.join(__dirname,"..","data","outlines.json")));
const ter=n=>T.features.find(f=>f.attributes.nazev===n).geometry.rings[0];
/* local metres, true north up, as geo.js's plane does it */
function frame(lat0,lon0){ const kx=111320*Math.cos(lat0*Math.PI/180), ky=111130; return (lat,lon)=>[+((lon-lon0)*kx).toFixed(1),+((lat-lat0)*ky).toFixed(1)]; }
const S={
 MOR102418250:{title:"Kobelnitz samt Enclave Puntowitz, 1825", origin:[49.119172,16.726282], ter:["Kobylnice u Brna","Ponětovice"], woods:["W2"], grid:[5,6]},
 MOR273018260:{title:"Bosenitz (Tvarožná), 1826", origin:[49.19187,16.771563], ter:["Tvarožná"], woods:["W3"], grid:[5,12]}};
const out={};
for(const id in S){ const s=S[id], f=frame(...s.origin);
  out[id]={title:s.title, origin_wgs84:s.origin, grid:s.grid, territories:Object.fromEntries(s.ter.map(n=>[n,ter(n).map(p=>f(p[1],p[0]))])),
    outlines:Object.fromEntries(s.woods.map(w=>[w,O.woods.find(o=>o.id===w).ring.map(r=>r.wgs84.map(p=>f(p[0],p[1])))]))}; }
fs.writeFileSync(path.join(__dirname,"..","data","sketch-frames.json"),JSON.stringify(out)+"\n"); console.log(Object.keys(out).map(k=>k+" "+Object.values(out[k].territories).map(r=>r.length)).join("; "));

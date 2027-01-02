/* ============================================================
   WORLD v2 — terrain, land cover, hydrography, settlement
   map (0..680, 0..500) -> world (x -170..170, z -125..125)
   1 world unit = 2 map units = GEOREF.M_PER_WORLD m (~63 m); the relief is drawn at DISPLAY.factor (since Stage 2B; GEOREF.EXAG
   is the model's own exaggeration)
   ============================================================ */

/* One matte helper for the whole scene: rough, non-metallic, lit by the sun
   and by the sky environment. */
function matte(o){
  if(o.roughness===undefined) o.roughness=0.88;
  if(o.metalness===undefined) o.metalness=0.0;
  if(o.envMapIntensity===undefined) o.envMapIntensity=0.32;
  if(typeof o.color==="number") o.color=lin(o.color);
  return new THREE.MeshStandardMaterial(o);
}
/* r128 stores a hex handed to a material as if it were already linear, and the
   post chain converts linear to sRGB on output. Every colour in these files was
   designed as an sRGB value, so it is decoded once here; a Color object is
   assumed to be linear already. */
function lin(c){ return (typeof c==="number") ? new THREE.Color(c).convertSRGBToLinear() : c; }
/* canvas textures that carry colour (sky, mist, smoke, coats) are sRGB and are
   decoded on sample; label sprites bypass the chain and stay as painted */
function ctexS(cv){
  var t=ctex(cv); t.encoding=THREE.sRGBEncoding;
  /* every canvas that reaches this path is a power of two, so mipmaps are safe on any context */
  t.generateMipmaps=true; t.minFilter=THREE.LinearMipmapLinearFilter; t.anisotropy=4;
  return t;
}
function ctex(cv){
  var t=new THREE.CanvasTexture(cv);
  t.minFilter=THREE.LinearFilter; t.magFilter=THREE.LinearFilter;
  t.generateMipmaps=false; t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  return t;
}
function W(mx,my){ var o=GEOREF.WORLD_ORIGIN, k=GEOREF.MAP_PER_WORLD; return [(mx-o[0])/k, (my-o[1])/k]; }   /* since 8H (G-2) GEOREF's factor and origin, not typed: the same numbers (a division by 2 is exact as the product by 0.5 was) */
function M2W(pts){ return pts.map(function(p){ return W(p[0],p[1]); }); }

var UNITS_PER_KM = GEOREF.UNITS_PER_KM;   /* from geo.js: the only scale */

/* ---------------- hydrography ---------------- */
/* "The streams' true courses", step one (January 2027; the owner's decisions of 1 January 2027, docs/streams-evidence/README.md section 12): the
   Goldbach redrawn from the map's north edge to Menitz on the readings of docs/streams-evidence/ (register section S22), reach by reach, downstream.
   Read on the fair copies of the cadastre of 1825 and 1826 (1:2880), so B for that date; the First Survey of 1764-83 has the same banks. For 1805 every
   reach is an inference (C): high for the bank each village stands on, medium for each bend. The errors are the readings', the points
   data/proposal.json's (each simplified by at most 11 m).
   GB-A   by Horrakow and Wellatitz to the high road, 1826: good to 30 m. Its springs lie north of the frame; a second head from the east is not drawn.
   GB-B   the high road to the mill north of Girzikowitz, 1826: 30 m. LOW in its last 200 m or so: the communes' boundary, where no water is drawn
          beside the mill's race.
   GB-C   past Girzikowitz's west and Puntowitz's west and north to Kobelnitz's meadow, 1825-26: 15 m. The bed is itself the communes' boundary there.
   GB-D   between Kobelnitz and its pond to the head of the avenue, 1825: 15 m. The western arm round the meadow, «Mühlbach», the larger.
   8J     the pheasantry's avenue, the castle and Sokolnitz, y 309.8 to 377.9: unchanged since Stage 8's follow-up 8J (decision 259 (a);
          docs/stage8-evidence/8h/geo/proposal.md G3): today's channel of the Ricka ("Zlatý potok", OSM ways 102596825, 532819718, 884299950, 884299951,
          simplified within 0.5 units), a median 8 m from the sheets of 1825. Which of the two channels north of the castle was the brook, 8J left
          open: for 1825 it is settled, the avenue's is lettered «Goldbach», the western «Mühlbach», the mill race (S22.13); the survey of 1764-83
          draws the avenue's alone (S22.3). For 1805 the avenue's is an inference from both.
   GB-E   its last two points only, y 379.9 and 383.5, where 8J's line ended: 15 m.
   GB-F   the eastern arm past Telnitz's north-west, 1825: 15 m. The western arm with the mill (GB-Fw) is not drawn (the owner's line 5).
   GB-G   below Telnitz to Menitz, 1825: 15 m. LOW in its last 330 m, along Menitz's west side.
   The joints are JOINED, NOT READ (the owner's line 8): GB-A / GB-B 16 m, GB-B / GB-C 20 m, GB-C / GB-D 20 m, GB-D / 8J 7 m, GB-E / GB-F 39 m (the
   seam of two sheets: no sheet shows where the eastern arm leaves the other), GB-F / GB-G 13 m, all less than the brook's drawn width (145 m). Where the
   next reach begins beside the last one's end, its first point is left out.
   The visible brook ends at the Menitz mere's shore, south-west of the village (streamShown), where the survey of 1764-83 has it run by Menitz's west side to
   the mere's west arm (S22.8). No map has it run to Satschan (S22.8, S22.15).
   Until this step [250,109], [240,160], [212,218], [208,256], [207,297] above 8J's reach and [214,410], [237,415], [276,415] below it, a course on no map:
   it began east of the Santon, had Girzikowitz, Kobelnitz and Telnitz on the wrong bank and ran into the Satschan mere */
var GOLDBACH_M=[
  /* GB-A, GB-B; above map y 125 seated on the valley floor of the laser ground (January 2027, tools/ground/seat.py: moved by 44 m at most, the median 9 to 13 m where moved) */
  [163.4,3.9],[168.1,7.9],[174.3,11.8],[175.8,12.9],[178.8,16.1],[176.8,23.3],[173.7,28.7],[173.6,34.1],[178.7,42.2],[180.1,46.1],[183.2,49.2],[185.5,53.6],[188.3,58.8],
  [189.6,59.7],[192.8,65.5],[192,68.1],[192.3,69.8],[195.8,73.1],[196.8,74.8],[198.6,79.2],[199.2,82.6],[199.3,83.5],[201.8,91.9],[202.1,97],[206.8,102],[209.7,107.3],
  [209.9,107.5],[211.1,108.6],[212,110.2],[214.8,116.8],[212.8,122.1],[212.9,124.1],
  [213.6,133.3],[212.3,133.9],[216.2,140.9],
  /* GB-C */
  [216.9,143.9],[218.2,144.6],[219.5,144.5],[220.5,145.6],[221.2,148.5],[220.4,152],[222.4,154.2],[224.3,158.2],[225.7,159.3],[226,160.7],[225.2,164.7],[225.3,167.4],[222.9,170.9],[221.7,174],
  [222.5,175.9],[224,176.3],[224.9,177.2],[223.6,181],[223.7,182.4],[224.3,184.4],[226.1,186.6],[224.7,189.5],[224.9,190.5],[223.9,190.5],[224.1,191.5],[222.7,194.6],[220.6,196.5],[220.2,198.5],
  [219.3,199.3],[220.6,203],[220.2,203.7],[218.7,205],[217.4,205.1],[214.8,208.1],[213.9,210.4],[211.7,212.1],[210.5,216],[209.3,217.7],[203.2,223.1],[204.1,233.5],[203.4,237.3],[204.2,238],
  [204.3,240.4],[205.6,241.5],[207.4,248.7],
  /* GB-D */
  [202.7,248.6],[199.8,255.6],[196.6,256],[195.7,258.7],[197.9,264.4],[199.8,272.9],[201.3,275.9],[204.3,277.9],[204.7,279.6],[204,280.9],[206.4,287.6],[206.7,290.1],[205.9,293],[203.1,298.4],
  [202.8,300.1],[203.6,301.3],[205,301.4],[205.8,302.9],[206.7,303],[207.5,307.1],[211.6,309.9],
  /* 8J */
  [211.8,309.8],[212.2,321.4],[213.4,321.9],[213.9,323.2],[213.6,325.4],[212.2,327.4],[212.5,337.7],[213.4,338.5],[217.4,338.9],[217,342.2],[218.2,342.5],[219.8,344.6],[221,349.4],[216.9,357.6],
  [214,367.8],[212.4,377.9],
  /* GB-E, its end */
  [213.5,379.9],[211.4,383.5],
  /* GB-F */
  [211.7,384.7],[212.8,386],[213.4,388.9],[212.2,389.9],[211.1,394.6],[210,395.6],[209.4,401],[209.8,405],[202.8,415.5],[201.5,420],[201.8,422.3],[201,423.2],[200.6,426.6],[198.9,428.7],
  [198.4,431],[193.9,440.5],
  /* GB-G */
  [191.1,442.3],[189.9,445.3],[190.2,446.5],[188.8,451],[188.5,455.3],[185,459.9],[179,466.3],[175.4,471.5],[175,473.6],[175.5,481.7],
  /* on to the Menitz mere: 530 m joined, not read, to the bed the cadastre of 1825 has for the meres' outlet by Menitz (LI-5), and along it */
  [179.5,497.7],[181.5,512.7]];
/* The Littawa and the side brooks (January 2027, with the real ground; the owner's word of 2 January 2027, "Yes, all together", which replaces "the Littawa
   stays schematic for now"): on the courses read in docs/streams-evidence/ (register section S22), joined by tools/ground/streams.py. What the maps show is a
   fact for their dates; for 1805 every reach is an inference (C). The joints are JOINED, NOT READ; docs/ground-2027-01/streams.json has each with its length.
   Littawa: the survey of 1836-52 from the east to Klein Hostieradek (50 m; east of Austerlitz and for the brook's mouth the second reader alone, L1-12), the
     cadastre of 1825 to the Satschan mere (30 m), and its outlet below the dam to the Menitz mere (30 m). Joined: 360 m at Klein Hostieradek, between the two
     maps; 2.2 km under the Satschan mere's ice, where nothing is drawn. This river's beds were altered more than any other's: medium at best. No map's course
     is known below the Menitz mere, full in 1764-83 and dry in 1825: the line ends at its shore.
   Until then one schematic line: [552,128], [511,138], [351,313], [297,372], [262,444], [215,500], [209,508]; on the real ground it would rise 46 m against
   its flow */
var LITAVA_M=[
  [571.6,132.6],[554.2,134.2],[550,133.6],[539.9,134.9],[538,139.2],[532.1,141],[527.3,144.3],[523.3,144.3],[519.6,142.8],[517.1,140.8],[514.4,141.6],[513.9,142.4],
  [489.3,157.3],[483.2,166.8],[474.4,178.4],[469.2,188.4],[468,191.5],[470.2,202.6],[474.4,216.3],[474.6,219.2],[474.8,223],[469.7,229.8],[468.1,235.3],[466.3,239.5],
  [465.5,240],[458.5,243],[455,241.1],[448.7,246.4],[443.8,246.8],[439.7,243.4],[432.6,244.8],[431.5,245.7],[431.3,245.4],[426.8,243.6],[420.7,247],[400.2,252.1],
  [385.6,250.1],[376.9,261.4],[376.4,265.5],[373,271.5],[362.1,283.1],[362.2,286.8],[357.3,291.2],[356,297.1],[353.3,301.3],[351.9,304.9],[346.8,314.1],[346.4,321.3],
  [345.1,327.2],[343.6,330.6],[342.9,339.9],[342.4,341.7],[344,349.8],[342,353.8],[332.8,353.9],[323.2,352.9],[317,355.2],[316.1,358],[315.2,361.8],[311.1,368.2],
  [301.8,379.8],[296.9,393.4],[295.1,399.5],[289.9,403.3],[285.9,408.1],[275.5,417.2],[274.6,418.7],[268.5,422],[250,424],[231,432],[227,448],[234.8,457.6],[227.8,459.1],
  [220.7,463.7],[213.2,470.8]];
var BROOKS_M=[
  /* of Bosenitz, through the village and along the Santon's north foot, 1826 (30 m); above the village no bed is drawn on the sheet */
  [[249.6,59.4],[249.2,62.7],[247.9,64.8],[243.4,68.7],[235.4,71.7],[222.6,78.6],[221.2,81.9],[218.8,84.2],[213.9,92.3],[211.1,94.2],[209.1,94],[204.5,92],[201.7,92]],
  /* the Ricka, by Kritschen and Schlapanitz to the Goldbach west of Puntowitz, 1825-26 (30 m) */
  [[95.3,32.3],[92.9,36.1],[86.6,35.7],[84.5,37.3],[82.8,43],[83.2,48.8],[86.3,52.2],[89.6,53.7],[96.4,52.9],[100.9,54.3],[102,59.4],[100.4,66.1],[101.3,69.3],
  [104.2,74.8],[108.5,80.1],[110.4,86.5],[111.8,91.1],[115.1,94.3],[120.2,95.8],[121.4,95.5],[123.1,97.8],[128.2,101.8],[133.2,102.6],[134.5,103.3],[137.7,113],
  [139.2,120.2],[138.3,125.5],[137.9,131.1],[138.9,136.8],[141.1,139.1],[141.6,140.8],[142.1,142.6],[139.1,156.4],[141.6,162],[142.9,162.2],[145.4,166],[146.4,168.7],
  [147.5,169.8],[153.6,170],[155.8,173.9],[158.3,175.4],[158.5,178.4],[159.9,179.9],[161.6,180.7],[164.5,177.9],[167.6,179.1],[168,181.1],[167.2,182.4],[167.2,184],
  [170.3,185.2],[174.4,189.1],[175.7,191.1],[179.9,204.3],[183.9,210.2],[203.1,225.5],[203.4,225.7]],
  /* of Pratzen, 1825 (15 m); joined through the village, 200 m, where no water is drawn between the houses */
  [[298.1,248.8],[294,249],[289.6,247.5],[285.4,247.5],[282,248.3],[280.2,249.4],[279.8,250.3],[274.1,252.8],[271,252.6],[263.8,250],[252.8,243.8],[247.7,242.6],
  [243.4,243.1],[240.9,244.4],[238,248.2],[235.6,249.7],[232.6,250.7],[222.9,250],[215.1,250.3],[212.2,248.9],[209.1,249.7],[207.7,250.8],[206.8,248.7]],
  /* of Blasowitz, to Girzikowitz, 1826 (15 m); joined through Blasowitz, 260 m, and across the pond at Girzikowitz, 240 m. LOW from that pond to the Goldbach:
     one reader of two saw a bed there in 1826, both on the survey of 1764-83 */
  [[319.1,149.8],[313.3,147],[301.2,146.9],[292.9,147.1],[284.2,149.7],[279.8,149.3],[276.7,149.9],[270.8,152.1],[263.3,150.5],[240.4,153.6],[232.7,153.2],[224.1,157.6]],
  /* of Krzenowitz (the Rakovec), 1826 (15 m), and from below the village to the Littawa on the survey of 1836-52 (50 m, the second reader alone) */
  [[384,151.7],[386.2,152.1],[387.1,154.5],[386.3,155.9],[387,158],[391.3,163.7],[391.4,165.7],[398.1,168.4],[398.7,167.4],[398.4,165.8],[399.2,165.5],[400.7,166.5],
  [400.5,167.7],[402.4,167.9],[406.1,171.1],[406.4,172.4],[405.1,175],[410.3,183.8],[410.1,185.9],[408.9,188.5],[408.9,191.3],[413.4,193.4],[415.6,195.3],[416.6,196.9],
  [416.8,199.6],[420.9,201.2],[424.9,204],[426.8,202.8],[427.9,204.7],[434.6,210.5],[437.1,211.5],[441.6,214],[444.5,214.6],[444.7,217.1],[446.4,218.6],[447.3,220.8],
  [445.5,221.9],[444.6,224.2],[444.8,227],[448.6,228.9],[449.3,231.5],[447.4,234.9],[444.9,237.5],[439.7,241.3],[439.7,243.4]]
];   /* Until then [[275,147],[256,185],[225,236]] for Blasowitz's and [[283,237],[247,257],[208,275]] for Pratzen's, on no map; [[277,318],[251,341],[214.8,365.2]] south of
        the Pratzeberg, where no map read has a stream (S22.11, S22.17); [[401,150],[415,196],[439,217]] for Krzenowitz's; the Ricka and Bosenitz's brook not drawn */
var GOLDBACH=M2W(GOLDBACH_M), LITAVA=M2W(LITAVA_M), BROOKS=BROOKS_M.map(M2W);

/* The Kobelnitz pond (the owner's line 3 of 1 January 2027): drawn as schematic, on the outline of 1825, its size in 1805 not known. The sheets of the
   stable cadastre's fair copy (Kobelnitz 1825, 1227-1_1 and _3; register S22.12), placed by their own frames to about 15 m, are the georeferenced source
   decision 27 asks for before a pond's outline is drawn: a basin of 49 ha west of the village, a pale wash with reeds in its north; docs/streams-evidence/
   data/reading-1.json, ponds "kobelnitz-pond", its 33 points as read, none left out. The survey of 1764-83 has a pond of about 20 ha there and a second
   of 6 (S22.2); the Allied order and the accounts of the III Column's end name it, frozen (S4 S14.1, C2.26). B for 1825; for 1805 that it was there
   is high, its outline low (C). poly in map units; the ONE definition of the pond: height() (its bed), coverClass() and the ground shader (covPond, made
   from it), wetAt(), the ice (buildWater), what stands on it, and the day-track's small map all read it (MERE). Since the real ground its bed is in the grid
   (ground.js, tools/ground/make_ground.py) and its ice lies at KOBELNITZ_ICE, the level a quarter of the ground along its outline lies below: there a low
   bank is raised to hold it, and along the brook, 4 m from the outline at the nearest and drawn about 145 m wide (decision 253), the ground stays above the
   ice, so that the brook is seen to run between the pond and the village */
var POND={n:"Kobelnitz", poly:[
  [190.5,267.6],[198.2,266.8],[199.1,270.6],[199.5,273.5],[201.1,276],[200.8,277.6],[200.9,279.1],[203.6,280.6],[204.6,283.8],[206.3,287.7],[206.3,290.3],[205.4,293],[203.6,295.9],[202.1,298.5],
  [201.4,301.7],[200.9,304],[200.9,308.1],[201.2,310.6],[198.7,310.9],[196.4,309.1],[195.2,306.5],[192.7,301.9],[192.5,298.3],[191.5,296.7],[192.9,293.3],[191.9,290.3],[190.7,288.8],[188.9,286.9],
  [187.8,283.8],[188.1,281.6],[187.4,278.8],[189,276.6],[189,271.9]]};
var POND_C=W(196,291.25);

/* ---------------- roads and tracks ---------------- */
var ROADS=[
 {n:"Brunn-Olmutz highway", cls:"highway", w:2.9,
  p:[[30,154],[142,128],[224,103.8],[232,97.7],[256,87.3],[336,66.5],[358,57.6],[364,54.3],[382,41.6],[412,15.3],[414,12.2],[422,4.7],[432,-8]]},
  /* west: legacy course. From the Santon's foot east: II/430's line, the road of the cadastral sketches of 1826 and the Second Military Survey
     (1836-52), south of Tvarožná, past the Holubitz inn and the post north of it at Kovalovice No. 109, leaving the frame toward Rausnitz (Stage 8,
     the follow-up 8K, decision 260 (a): docs/stage8-evidence/8h/geo/consequences.json highway.rows, the line simplified to 0.6 map units; B for
     1826-52, for 1805 an inference, C: no realignment between 1805 and 1826 is recorded and the First Survey, which would test it, was not
     reached). The legacy western part now meets it at the Santon's foot, [224,103.8]. Until 8K [225,97],[239,80],[324,36],[401,-4]: the
     correction pass's line through its constructed post house, 0.2 to 1.2 km north of this one */
 {n:"Pratzen-Austerlitz road", cls:"post", w:2.0, p:[[276,243],[360,199],[433,158],[507,126]]},   /* legacy shape re-anchored on its two villages; course unverified */
 {n:"Krzenowitz road", cls:"track", w:1.5, p:[[415,196],[348,217],[276,243]]},
 {n:"Sokolnitz-Telnitz track", cls:"track", w:1.5, p:[[208,365],[208,376],[212,408]]},
 {n:"Telnitz-Augezd track", cls:"track", w:1.5, p:[[212,408],[247,397],[297,372]]},
 {n:"Augezd causeway", cls:"track", w:1.6, p:[[297,372],[285,409],[262,444]]},
 {n:"Telnitz-Satschan road over the dam", cls:"track", w:1.2, bank:true,
  p:[[212,408],[217.1,433],[216.3,444.4],[219,451.5],[220.3,458.4],[224.3,457.3],[227.9,456.1],[231.7,455.5],[238.1,454.5],[245.4,453.6],[249.7,452.6],[252.2,451.8],[254.1,449.2],[262,444]]},
  /* the dam between the two meres, the last way of retreat left to the I Column and Kienmayer's corps (Stutterheim 1806, Schönhals, Mikhailovsky-Danilevsky:
     register S7.33 to S7.35). The data task of 24 December 2026, the owner's word. The dam, [220.3,458.4] to [254.1,449.2], and the road to it from
     [217.1,433] traced on the Second Military Survey (1836-52), where a road closes the Satschan pond's southern side and a drained basin,
     read as the Menitz pond's bed, reaches up to it from the south; today's
     roads (II/416; where it meets II/380, that road and a field track) lie within 17 m of the dam so traced. B for 1836-52, for 1805 an inference (C): no earlier map was reached. North of [217.1,433] the
     survey's sheet is missing and the road is drawn straight to Telnitz; from [254.1,449.2] it runs to the village's point. bank: a road on an embankment, laid
     on a mere's drawn ice where that lies over the ground (drape): the Menitz mere's outline is schematic and reaches over the dam's western end.
     docs/dam-evidence/README.md */
 {n:"Kobelnitz-Sokolnitz track", cls:"track", w:1.3, p:[[205,277],[211,312],[208,365]]},
 {n:"Puntowitz-Kobelnitz track", cls:"track", w:1.3, p:[[213,222],[215,247],[205,277]]},
 {n:"Blasowitz-Krzenowitz track", cls:"track", w:1.4, p:[[296,147],[339,139],[415,196]]},
 {n:"Schlapanitz-Girzikowitz track", cls:"track", w:1.4, p:[[163,177],[177,163],[233,162]]},
 {n:"Bosenitz-Blasowitz track", cls:"track", w:1.3, p:[[236,69],[261,114],[296,147]]},
 {n:"Pratzen-Sokolnitz track", cls:"track", w:1.4, p:[[276,243],[271,292],[238,334]]},
 {n:"Menitz track", cls:"track", w:1.3, p:[[212,408],[187,427],[182,464]]},
 {n:"Holubitz-Posoritz track", cls:"track", w:1.3, p:[[340,89],[333.5,67.1]]},   /* 8K: the legacy course to the highway as corrected; beyond it the
   track ran on to the constructed post house, [332,62],[324,36], in fields on the Second Survey */
 {n:"Raigern-Telnitz road", cls:"track", w:1.2, p:[[18,500],[115,443],[212,408]]}   /* local road via Otmarov; Raigern itself is off the map */
];

/* ---------------- woodland ---------------- */
var WOODS=[
/* Stage 8, the follow-up 8J (decision 259 (a); proposal G2): the Sokolnitz pheasantry, the "Fasangarten" of the stable cadastre's sketch of 1825
   (MZA D9 MOR246318250, section III, parcels 366-378), traced on its pieces A03D-A05E and georeferenced (docs/stage8-evidence/8h/geo/README.md
   section 6.1; places.json period1825.fasangarten_1825, simplified within 0.25 units, 8 m): 0.246 km2, from the castle's north side to 49.1275 N,
   its avenue and the field in its oval loop left out as the sketch leaves them. B for 1825; for 1805 an inference (C): the garden is the castle's
   of the 18th century and no change before 1825 is read. Not today's woodland, which lies 170-490 m further north over the 1825 meadow and strip
   fields. A wood traced from a period map (poly) is drawn to its outline and stands over a stream's wet bottom and the marsh (coverClass).
   src and at: the map its outline is traced from; rd: the register's reading for its share of conifers (test.js holds every wood to both). Until 8J
   an ellipse 1.9 km south-south-east (c [236,385], rx 24, ry 17), on the 1825 fields of Sokolnitz and Telnitz: no support. Its trees at the build's
   density for it (190 over its drawn 1.01 km2: 46). The Austerlitz park (c [551,151], rx 30, ry 22), 1.6 km south-east of the town on fields and
   meadows in 1836-52, is no longer drawn (proposal G6): the château's garden is drawn as a garden (GARDENS) */
 {poly:[[219.3,311.7],[220,311.7],[220.1,312.2],[220.1,331.6],[221,340.4],[219.2,340.9],[218.6,340.7],[218.5,340.4],[220.6,339.9],[220.2,338.4],[219,338.4],
   [217.9,339],[218.1,340.3],[215.8,341.7],[215.8,342],[215.4,341.6],[214.3,341.9],[214.2,341.5],[215.4,339.3],[215.2,338.3],[213,338.3],[212.7,337.6],
   [212,337.9],[212,338.3],[209.5,338.9],[207.8,330.2],[207.4,321.9],[208.1,320.2],[208.2,318.2],[211.2,317.9],[211.3,321.2],[210.4,322.4],[210,324.6],
   [211.4,327],[211.7,328.9],[212.5,328.8],[212.4,327.3],[213.8,325.4],[213.8,324],[213.4,322.2],[212.3,320.6],[212.3,318],[217.3,317.5],[219.3,314.5]],
  c:[214.6,328.5], n:46, conifer:0,
  src:"mza_sokolnitz1825", at:"section III, parcels 366-378, pieces A03D-A05E", rd:"wolny1837.p463-465.pheasantry-species"}   /* Sokolnitz pheasantry: the 1825 Fasangarten. No conifer since 2 January 2027 (the owner's word: "Yes, draw the pheasantry without firs"):
                                        Wolny (1837, pp. 463-465) has it planted with "many" horse chestnuts and names no conifer: for 1805 an inference, from a book's silence (S21.20). Until then
                                        0.12, drawn as a third by woodsPlan's floor of 28% */
 /* the "wood above Holubitz" (c [353,55], rx 28, ry 13, 110 trees), a legacy wood, is not drawn since Stage 8's follow-up 8K (decision 260 (a)): the
    highway and the post as corrected run through it, and the Second Military Survey (1836-52) has fields there, the road between its rows of trees,
    the post's buildings north of it (docs/stage8-evidence/8h/geo/fig/ii_survey_posthouse.jpg); no source for the wood was found */
 /* since the data task of 2 January 2027 (the roadmap of 1 January 2027's PR 11; the owner's word of 1 January: "Agree, remove all seven woods") seven more legacy woods that
    named no source are not drawn: Raigern (c [76,396]), the copse west of the plateau ([229,253]), the copse behind the Santon ([235,64]), east of Krzenowitz ([461,151]), below
    the Menitz mere ([198,478]), the far east ([611,305]) and the south-east ([394,423]). On the First Military Survey (1764-83) none of them is a wood, nor on the cadastral
    sketches of 1825-26 or the Second Survey (1836-52), which cover all but Raigern's; a tenth of the far-eastern one lay on the edge of a great wood. B for those dates; that none
    stood in 1805 is an inference (docs/pr11-woods-evidence/README.md; register section S21). The woods the accounts name (by Bosenitz, at Turas, left of Sokolnitz) are not
    drawn: their outlines are not known (S21.18) */
];

/* ---------------- marshy bottoms ---------------- */
/* January 2027 ("The streams' true courses", step one): the ellipses that follow the Goldbach gone through against its true course. The one below Telnitz
   moved onto it; the one on the old line's last reach removed; the three from Kobelnitz to Telnitz kept: they lie on the true bed (43, 61 and 81 m from
   their middles; 42, 176 and 178 m from the old line). How wet any of them was in December 1805 is not read */
var MARSH=[
 {c:[214,383], rx:15, ry:45},   /* lower Goldbach, Sokolnitz down to Telnitz. Stage 8, the follow-up 8J (decision 259 (a)): on the corrected bed, from the castle's row
                                    down to Telnitz as before (its reach at the cover's 0.45 y 345-421 for 323-421): its label's reach, so that it no longer lies over the
                                    pheasantry, the castle and its park, which the 1825 sketch draws as wood, buildings, park and meadow; [207,372], rx 15, ry 58 until 8J.
                                    Whether the bottom was marshy in December 1805 rests on the Goldbach bottom's note, not re-examined */
 {c:[201,424], rx:10, ry:22},   /* the brook below Telnitz, down to the Menitz mere: a narrow meadow along it on the survey of 1764-83 (S22.8), its width a design value. Until
                                    January 2027 c [227,418], rx 38, ry 26, a "confluence below Telnitz" on the old line, 680 m from any stream: no map has one there */
 {c:[272,418], rx:76, ry:26},   /* Satschan fringe */
 {c:[224,470], rx:34, ry:14},   /* the wet meadow between the dam and the Menitz mere, on the survey of 1764-83 (S22.8's sheet); its outline a design value. Until the real ground c [188,457], rx 62, ry 24, round the mere as it was drawn then, partly over a hill */
 {c:[202,273], rx:13, ry:44},   /* Kobelnitz bottom */
 {c:[324,343], rx:30, ry:22},   /* Litava bottom, Hostěrádky to Újezd */
 {c:[202,271], rx:12, ry:44},   /* Kobelnitz reach, where the bottom first turns wet */
 /* until January 2027 also c [252,415], rx 34, ry 16, along the old line's last reach into the Satschan mere, 566 m from any stream. It lay wholly within
    the Satschan fringe above, so no ground changes with it; the bogs between Telnitz and Augezd that Langeron crossed (S18.3) are that fringe's */
 {c:[415,243], rx:34, ry:14}   /* Litava bottom below Slavkov */
];

var VINEYARD={c:[313,205], rx:23, ry:16};

/* ---------------- settlements ---------------- */
var VILLAGES=[   /* from GEOREF ground truth; Bellowitz is not in the register and keeps its warped legacy place. Turas is
                    GEOREF.GT.turas since roadmap step 4b (owner decision 191; [89,372], its warped legacy place, until then). Krug is
                    GEOREF.GT.krug since the final audits' Stage 4, WP-04b (CL-GEO-07: the Kruh tract beside Holubice, where the Second
                    Military Survey labels "Kruch"; C for 1805), [339,139], its warped legacy place, 1.58 km south-south-east of it, until then.
                    Raigern, Rausnitz and Kowalowitz lie beyond the frame and are shown as edge markers */
 ["Bosenitz",236,69,7],["Girzikowitz",233,162,9],["Puntowitz",213,222,8],
 ["Kobelnitz",205,277,9],["Sokolnitz",208,365,13],["Telnitz",212,408,12],
 ["Augezd",297,372,9],["Blasowitz",296,147,10],["Krug",318,94,5],
 ["Holubitz",340,89,7],["Pratzen",276,243,11],["Bellowitz",164,113,7],
 ["Schlapanitz",163,177,9],["Krzenowitz",415,196,10],["Austerlitz",507,126,24],
 ["Menitz",181,489,7],["Satschan",262,444,7],["Turas",44,294,5],
 ["Hostieradek",342,309,7],["Posoritz post house",363,54,3]
];
/* the villages drawn with a church: where a source read names one standing on 2 December 1805 (Stage 8, implementation PR 8G's data task,
   decision 248 (a): appearance.js BUILDINGS.churches holds each one's claim). Until 8G Girzikowitz, Kobelnitz, Sokolnitz, Telnitz, Augezd,
   Blasowitz, Pratzen, Schlapanitz, Krzenowitz, Austerlitz, Bosenitz and Holubitz: of these Girzikowitz, Kobelnitz, Sokolnitz and Blasowitz
   had none (BUILDINGS.noChurch) and Holubitz a chapel (CHAPELS), and Satschan's and Menitz's churches were not drawn */
var CHURCHES=["Telnitz","Augezd","Pratzen","Schlapanitz","Krzenowitz","Austerlitz","Bosenitz","Satschan","Menitz"];
/* a chapel standing in 1805 where no church stood, drawn smaller than a church (BUILDINGS.chapels) */
var CHAPELS=["Holubitz"];
/* Stage 8, the follow-up 8J (decision 259 (a); docs/stage8-evidence/8h/geo/proposal.md G1, G7): the landmarks drawn at their own sites (map units).
   castle: the Sokolnitz castle, today's (RÚIAN building 13158571) and the 1825 sketch's closed quadrangle on one site (B for 1825, the
   georeference resting on it, its far checks holding to 7-15 m; for 1805 B by the texts: Schwoy 1793 names the castle, Mikhailovsky-Danilevsky
   1844 has the road cross the brook beside it); the planner drew it until 8J by the build's legacy place [226,355], 535 m south-east, east of the
   drawn brook. church.Pratzen: the church of 1728-1730 outside the village (Schwoy 1793, read on the page: A for "outside the village"), on the
   1826 sketch in its round churchyard 276 m south-south-west of the street's midpoint, where today's church stands (RÚIAN building 46052721; B),
   399 m at 193 degrees from the village's point, where the planner drew it until 8J */
var LANDMARK_SITES={castle:[212.9,344.3], church:{Pratzen:[277.0,255.6]}};
/* January 2027 (with the brook of Pratzen on its read course): the churchyard's own ground for the church outside its village. Until then the church stood at the edge of the
   village's place, 170 m north-east of its site, where the brook now runs. Its site itself lies under the drawn edge of the Pratzen-Sokolnitz track, wider than the track was;
   this is the nearest ground to it clear of the track, 140 m east. The village class to 160 m about the point, as the castle has its ground (CASTLE_GROUND); map units, a design value */
var CHURCH_GROUND={Pratzen:[281.4,256.0]};
/* The final audits' Stage 4, WP-04b (CL-GEO-11): the castle's own ground. Its site (8J) lay on the drawn track class: the Kobelnitz-Sokolnitz
   track runs 118 m west of it, and the cover raster's road band (covRoad above 0.6) reaches it, so the quadrangle and its farm stood on a track's
   colour (13 of 16 points within 25 m of the site; of the drawn ranges' corners and centres 23 of 63 on track, 24 on marsh, 6 on water, 8 on
   meadow, 2 on village). An ellipse about the castle and its farm as castlePlan8g draws them (their corners at most 1.27 times the box's
   half-sides from its centre, and 0.15 units more): the village class, the ground the cover gives to buildings, before the track, the marsh, the
   meadow and the brook's bed (whose cover band reached six of the castle ranges' points; the brook's ribbon is drawn as before), after a traced
   wood and the meres (coverClass and the ground shader's gClass). c in map units, rx and rz in world units. Nothing else
   reads it: the track (ROADS), its ribbon, the cover rasters and what the movement model reads of them are unchanged */
var CASTLE_GROUND={c:[213.0,345.6], rx:1.4, rz:2.0};
function castleGround(x,z){ if(!CASTLE_GROUND.w) CASTLE_GROUND.w=W(CASTLE_GROUND.c[0],CASTLE_GROUND.c[1]); var u=(x-CASTLE_GROUND.w[0])/CASTLE_GROUND.rx, v=(z-CASTLE_GROUND.w[1])/CASTLE_GROUND.rz; return u*u+v*v<1; }
/* Stage 8, the follow-up 8J (decision 259 (a); proposal G6): the château's garden at Austerlitz, west of the château: Wolny (1836) "an den w. ein
   herrlicher ... Garten anstoßt", Prince Wenzel Kaunitz's creation (he died in 1794: the garden predates 1805, an inference); a formal garden of
   compartments with rows of trees on an east-west axis on the 1826 sketch and on the Second Military Survey (1836-52), its outline there today's
   (OSM way 27326751, 16.9 ha; simplified within 0.15 units): B for 1826-52, for 1805 an inference (C). poly its outline, axis its long axis's two
   ends, both in map units. Drawn as rows of trees along its axis west of the château as drawn (buildWoods, gardenTrees): the rows' number and the
   trees' spacing a design convention, the planting in 1805 not established. Its ground the town's place, as the town's footprint covers it */
var GARDENS=[{n:"the château's garden at Austerlitz", poly:[[480.7,127.3],[483.4,133.7],[498.7,127.4],[498.6,127.2],[504,125],[505.1,123.7],[505.5,121.5],
  [505.4,120.8],[504,119.6],[503.2,117.9]], axis:[[482.05,130.5],[504.4,121.6]]}];

/* The Pratzen crest: Stare Vinohrady -> the col between them -> the Pratzeberg (GEOREF ground truth;
   the col is PeakVisor's key col of Stare Vinohrady). Used by the relief and the terrain line. */
/* January 2027: along the real ground's own divide, the highest way from Stare Vinohrady to the Pratzeberg and its southern knoll (tools/ground/ridges.py); until then
   [[309,193],[313,205],[323,231],[332,257],[309,273],[285,289],[281,302]], up to 14 m below that divide */
var CREST_M=[[312.8,200.5],[312.8,205.3],[336.8,227.6],[336.8,246.8],[330.4,259.6],[311.2,278.8],[306.4,282],[300,282],[293.6,288.4],[286.5,290],[288.8,297.9],[282.4,304.3]];

/* ---------------- named terrain analysis ---------------- */
var TERRAIN_LINES=[
 {t:"ridge", n:"Pratzen crest", p:CREST_M,
  note:"The dominant ground of the field. Whoever held it held the centre and the interior lines."},
 {t:"ridge", n:"Santon spur", p:[[213,80],[222,87],[227,94]],
  note:"Short steep spur north of the highway, scarped and entrenched before the battle."},
 {t:"ridge", n:"Holubitz ridge", p:[[343.2,113],[336,119],[330.4,119],[320,129.5],[309.6,139.7]],   /* January 2027: on the ridge itself, by Krug's hill ([384,91], [349,108], [330,125], [309,139] until then, its east end across the valley of Krzenowitz's brook) */
  note:"Bagration's shelf along the highway. Low, but enough to anchor the Allied right."},
 {t:"ridge", n:"Zuran rise", p:[[167.2,125.4],[175.2,133.4],[181.6,134.9],[192.8,142.9]],
  note:"Napoleon's first command post. Low, but more than half of the French front is in sight from it on this map's ground."},
 {t:"scarp", n:"Western escarpment", p:[[273,188],[259,233],[245,280],[248,324],[258,349]],
  note:"The face Soult's divisions climbed. At true scale the plateau is a gentle rise, about 115 m from the Goldbach to the Pratzeberg over some 2.5 km; on the morning of the battle it was the fog in the valley at its foot that hid his divisions."},
 {t:"valley", n:"Goldbach bottom", p:[[226,160.7],[224.3,184.4],[218.7,205],[203.2,223.1],[204.3,240.4],[195.7,258.7],[201.3,275.9],[206.7,290.1],[202.8,300.1],
   [211.8,309.8],[213.4,321.9],[212.5,337.7],[217.4,338.9],[221,349.4],[214,367.8],[213.4,388.9],[209.8,405],[201.5,420],[198.4,431]],   /* January 2027: on the true bed's own vertices, from Girzikowitz to below Telnitz ([240,160], [213,222], [203,277], [214.8,365], [212,408], [239,413] until then) */
  note:"Drawn marshy beside the lower brook; how wet it was in December 1805 is an open question (the meres were frozen). The villages hold the crossings for guns and formed cavalry."},
 {t:"valley", n:"Litava bottom", p:[[517.1,140.8],[489.3,157.3],[474.4,178.4],[468,191.5],[474.6,219.2],[465.5,240],[443.8,246.8],[420.7,247],[400.2,252.1],[385.6,250.1],[376.4,265.5],[362.1,283.1],[351.9,304.9],[343.6,330.6],[344,349.8],[342,353.8],[317,355.2],[311.1,368.2],[301.8,379.8],[295.1,399.5],[275.5,417.2]],   /* on the redrawn bed's own vertices, to the Satschan mere ([511,138], [351,313], [297,372], [262,444] until January 2027) */
  note:"Frames the south-east of the field and funnels the Allied retreat toward the meres."},
 {t:"defile", n:"Augezd defile", p:[[297,372],[280,408],[262,444]],
  note:"The way south past Augezd, over the Littawa between the village and the Satschan mere. The head of the I Column got away here; the bridge gave way under the guns (Mikhailovsky-Danilevsky), and the French held the village."},
 {t:"defile", n:"Satschan dam", p:[[220.3,458.4],[227.9,456.1],[238.1,454.5],[249.7,452.6],[254.1,449.2]],
  note:"The narrow dam between the two meres, in Stutterheim's account two men wide: the last way of retreat left to the I Column. Drawn where a survey of 1836-52 has it; that it ran so in 1805 is an inference. The meres' shores are derived from today's ground."},
 /* January 2027, the real ground (tools/ground/sights.js): from the Pratzeberg the Goldbach's bed is out of sight for 1.3 km at Puntowitz, 0.8 km above Girzikowitz and
    0.7 km at Sokolnitz; of the whole bed from Girzikowitz to the meres 72% is in sight. The line lies on the longest of the three, along the bed's own vertices, where none of it is in sight. Until then
    "Dead ground, lower Goldbach" from the Sokolnitz castle to Telnitz, out of sight on the fitted relief (WP-04b, owner decision 289 (a)) and 62% in sight on the real ground;
    before WP-04b "Dead ground, Goldbach valley", [[221,192],[210,242],[201,281]], which the real ground half confirms */
 {t:"dead", n:"Dead ground north of Puntowitz", p:[[222.7,194.6],[220.6,196.5],[220.2,198.5],[219.3,199.3],[220.6,203],[220.2,203.7],[218.7,205],[217.4,205.1],[214.8,208.1],[213.9,210.4],[211.7,212.1],[210.5,216],[209.3,217.7]],
  note:"Dead ground as seen from the Pratzeberg on this map's ground - a derived reading: the Goldbach's bottom between Girzikowitz and Puntowitz lies out of the summit's sight for about a kilometre, as do shorter reaches further up and at Sokolnitz. Vandamme's and Saint-Hilaire's divisions formed at its two ends, on ground the summit sees in part; on the morning of the battle it was the fog that hid them."}
];

/* ---------------- noise and relief ---------------- */
function hash2(i,j){
  var n=Math.imul(i,374761393)+Math.imul(j,668265263);
  n=Math.imul(n^(n>>>13),1274126177);
  return ((n^(n>>>16))>>>0)/4294967295;
}
function vnoise(x,z){
  var xi=Math.floor(x), zi=Math.floor(z), xf=x-xi, zf=z-zi;
  var u=xf*xf*(3-2*xf), v=zf*zf*(3-2*zf);
  var a=hash2(xi,zi), b=hash2(xi+1,zi), c=hash2(xi,zi+1), d=hash2(xi+1,zi+1);
  return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v;
}
function dist2(ax,az,bx,bz){ var dx=ax-bx, dz=az-bz; return Math.sqrt(dx*dx+dz*dz); }
function pnoise(x,z,P){
  var xi=Math.floor(x), zi=Math.floor(z), xf=x-xi, zf=z-zi;
  var u=xf*xf*(3-2*xf), v=zf*zf*(3-2*zf);
  var x0=((xi%P)+P)%P, x1=(x0+1)%P, z0=((zi%P)+P)%P, z1=(z0+1)%P;
  var a=hash2(x0,z0), b=hash2(x1,z0), c=hash2(x0,z1), d=hash2(x1,z1);
  return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v;
}
function segDist(px,pz,ax,az,bx,bz){
  var vx=bx-ax, vz=bz-az, wa=px-ax, wb=pz-az;
  var c1=wa*vx+wb*vz; if(c1<=0) return dist2(px,pz,ax,az);
  var c2=vx*vx+vz*vz; if(c2<=c1) return dist2(px,pz,bx,bz);
  var t=c1/c2; return dist2(px,pz,ax+t*vx,az+t*vz);
}
/* near: a distance past which the caller reads nothing (near itself is then given); without it the distance whatever it is */
function polyDist(px,pz,pts,near){
  var d=near||1e9, n=pts.length-1, B=n>16?polyBoxes(pts):null, i, b, u, v;
  if(B){ b=B.all; u=px<b[0]?b[0]-px:px>b[2]?px-b[2]:0; v=pz<b[1]?b[1]-pz:pz>b[3]?pz-b[3]:0; if(u*u+v*v>=d*d) return d; }
  for(i=0;i<n;i++){
    /* a long line (the Goldbach since January 2027, 137 segments) by runs of eight: a run whose box lies no nearer than the least distance found holds
       no nearer segment and is passed over, so the distance is the same number, found sooner */
    if(B&&i%8===0){ b=B[i/8]; u=px<b[0]?b[0]-px:px>b[2]?px-b[2]:0; v=pz<b[1]?b[1]-pz:pz>b[3]?pz-b[3]:0; if(u*u+v*v>=d*d){ i+=7; continue; } }
    var s=segDist(px,pz,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1]);
    if(s<d) d=s;
  }
  return d;
}
/* the boxes of a line's runs of eight segments, kept on it (as ell keeps a centre) */
function polyBoxes(pts){
  if(!pts._bx){ var O=[], all=[1e9,1e9,-1e9,-1e9]; for(var i=0;i<pts.length-1;i+=8){ var b=[1e9,1e9,-1e9,-1e9]; for(var k=i;k<=Math.min(pts.length-1,i+8);k++){ b[0]=Math.min(b[0],pts[k][0]); b[1]=Math.min(b[1],pts[k][1]); b[2]=Math.max(b[2],pts[k][0]); b[3]=Math.max(b[3],pts[k][1]); } O.push(b);
    all[0]=Math.min(all[0],b[0]); all[1]=Math.min(all[1],b[1]); all[2]=Math.max(all[2],b[2]); all[3]=Math.max(all[3],b[3]); } O.all=all; pts._bx=O; }
  return pts._bx;
}
function smoothstep(a,b,x){ var t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); }
function ell(x,z,cm,rx,ry){
  if(!cm._w) cm._w=W(cm[0],cm[1]);
  var a=(x-cm._w[0])/(rx*0.5), b=(z-cm._w[1])/(ry*0.5);
  return Math.sqrt(a*a+b*b);
}
/* Stage 8, the follow-up 8J: an outline given in map units (a wood traced from a period map, a garden), in world units once (kept on it, as ell
   keeps a centre), with its box; whether a point lies inside it; its signed distance in world units (negative inside) */
function polyWorld(o){ if(!o._pw){ var P=M2W(o.poly), b=[1e9,1e9,-1e9,-1e9]; P.forEach(function(q){ b[0]=Math.min(b[0],q[0]); b[1]=Math.min(b[1],q[1]); b[2]=Math.max(b[2],q[0]); b[3]=Math.max(b[3],q[1]); }); P.box=b; o._pw=P; } return o._pw; }
function inPolyW(x,z,P){ var c=false; for(var i=0,j=P.length-1;i<P.length;j=i++){ var a=P[i], b=P[j]; if(((a[1]>z)!==(b[1]>z))&&(x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])) c=!c; } return c; }
function polySd(x,z,P){ var d=1e9; for(var i=0,j=P.length-1;i<P.length;j=i++) d=Math.min(d,segDist(x,z,P[j][0],P[j][1],P[i][0],P[i][1])); return inPolyW(x,z,P)?-d:d; }
/* ---------------- the real ground (January 2027; the owner's word of 2 January 2027: "do the elevation") ----------------
   The model's height is the Czech laser model of the bare ground, DMR 5G (GROUND5G in ground.js, made by tools/ground/make_ground.py, which says what it
   changed: the streams' beds, the dam, the beds under the ice). It is TODAY'S ground, not 1805's. Until then the relief was a model fitted to twelve sourced
   elevations and to satellite data between them: smooth mounds (RELIEF_DEM, GOLDBACH_FLOOR, the crest's arc), a fall to the north, cuts along the streams
   and a noise. Over the whole field half of it lay more than 23 m from this ground, over the battle's centre 7 m, at most 46; north of map y 80 up to 175
   (docs/ground-2027-01/README.md). Metres and the vertical scale are GEOREF's, as before.
   groundGrid decodes the grid once: heights in model units (GEOREF.unitsFromM above its datum). height reads it between the nodes by Catmull-Rom (bicubic, the
   4 x 4 nodes round the point), so that slopes and the contours run smooth */
var _GG=null;
function groundGrid(){
  if(_GG) return _GG;
  var S=GROUND5G, nx=S.nx, nz=S.nz, M=S.al.length, half=(M-1)>>1, code={}, q=new Int32Array(nx*nz), a=new Float32Array(nx*nz), p=0, i, j;
  for(i=0;i<M;i++) code[S.al[i]]=i;
  for(j=0;j<nz;j++) for(i=0;i<nx;i++){
    var c=code[S.d[p++]], v=c-half; if(c===M-1){ v=code[S.d[p]]*M+code[S.d[p+1]]-((M*M)>>1); p+=2; }
    var k=j*nx+i; q[k]=v+(i?q[k-1]:0)+(j?q[k-nx]:0)-(i&&j?q[k-nx-1]:0);
    a[k]=GEOREF.unitsFromM((q[k]+S.base)*S.q-GEOREF.DATUM_M); }
  return (_GG=a);
}
function height(x,z){
  var a=_GG||groundGrid(), nx=GROUND5G.nx, nz=GROUND5G.nz;
  var fi=Math.max(0,Math.min(nx-1,(x+180)/360*(nx-1))), fj=Math.max(0,Math.min(nz-1,(z+155)/310*(nz-1)));
  var i=Math.min(nx-2,Math.floor(fi)), j=Math.min(nz-2,Math.floor(fj)), t=fi-i, u=fj-j;
  var x0=0.5*(-t*t*t+2*t*t-t), x1=0.5*(3*t*t*t-5*t*t+2), x2=0.5*(-3*t*t*t+4*t*t+t), x3=0.5*(t*t*t-t*t);
  var z0=0.5*(-u*u*u+2*u*u-u), z1=0.5*(3*u*u*u-5*u*u+2), z2=0.5*(-3*u*u*u+4*u*u+u), z3=0.5*(u*u*u-u*u);
  var i0=i>0?i-1:0, i3=i<nx-2?i+2:nx-1, r0=(j>0?j-1:0)*nx, r1=j*nx, r2=(j+1)*nx, r3=(j<nz-2?j+2:nz-1)*nx;
  var h=z0*(x0*a[r0+i0]+x1*a[r0+i]+x2*a[r0+i+1]+x3*a[r0+i3])+z1*(x0*a[r1+i0]+x1*a[r1+i]+x2*a[r1+i+1]+x3*a[r1+i3])+
         z2*(x0*a[r2+i0]+x1*a[r2+i]+x2*a[r2+i+1]+x3*a[r2+i3])+z3*(x0*a[r3+i0]+x1*a[r3+i]+x2*a[r3+i+1]+x3*a[r3+i3]);
  if(x>=-180&&x<=180&&z>=-155&&z<=155) return h;
  var d=Math.hypot(Math.max(0,-180-x,x-180),Math.max(0,-155-z,z-155)); return h+(-0.5-h)*smoothstep(0,34,d);   /* beyond the field no relief is drawn (decision 80): its edge eases out to 240 m over two kilometres (over ten, each hill and valley of the edge ran on as a streak to the horizon) */
}
/* The streams' level under the land (model units): at each node of a coarse grid the beds' heights, the nearest counting most (the inverse fourth power of the
   distance), and how far the nearest lies. localHeight is then how high a point stands above its stream, on the scale the land cover's three thresholds were
   set on (coverClass): -2.6 half a metre above the bed (water), -1.2 three metres (meadow), 0.4 five and a half (the marshy bottoms). From 8 units (half a
   kilometre) of a drawn stream out it rises with the distance, so that no meadow is drawn along a valley whose stream is not. A design rule, as the
   thresholds are; until January 2027 it was the fitted relief less its regional part */
var FLOOR={nx:91, nz:79, x0:-180, z0:-155, s:4, lev:null, far:null}, FLOOR_RULE={base:-2.9, perM:0.6, near:8, perUnit:0.25};
function buildFloor(){
  var F=FLOOR, P=[], i, j, k; F.lev=new Float32Array(F.nx*F.nz); F.far=new Float32Array(F.nx*F.nz);
  [GOLDBACH,LITAVA].concat(BROOKS).forEach(function(l){ for(var i=0;i<l.length-1;i++){ var a=l[i], b=l[i+1], n=Math.max(1,Math.ceil(dist2(a[0],a[1],b[0],b[1])/2));
    for(var k=0;k<n;k++){ var x=a[0]+(b[0]-a[0])*k/n, z=a[1]+(b[1]-a[1])*k/n; P.push([x,z,height(x,z)]); } } });
  for(j=0;j<F.nz;j++) for(i=0;i<F.nx;i++){ var x=F.x0+i*F.s, z=F.z0+j*F.s, sw=0, sh=0, lo=1e9;
    for(k=0;k<P.length;k++){ var dx=x-P[k][0], dz=z-P[k][1], d=dx*dx+dz*dz; if(d<lo) lo=d; var w=1/((d+1)*(d+1)); sw+=w; sh+=w*P[k][2]; }
    F.lev[j*F.nx+i]=sh/sw; F.far[j*F.nx+i]=Math.sqrt(lo); }
}
function floorAt(a,x,z){
  var F=FLOOR, fi=Math.max(0,Math.min(F.nx-1.001,(x-F.x0)/F.s)), fj=Math.max(0,Math.min(F.nz-1.001,(z-F.z0)/F.s)), i=Math.floor(fi), j=Math.floor(fj), u=fi-i, v=fj-j, k=j*F.nx+i;
  return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+F.nx]*(1-u)+a[k+F.nx+1]*u)*v;
}
function localHeight(x,z){
  if(!FLOOR.lev) buildFloor();
  var R=FLOOR_RULE; return R.base+R.perM*GEOREF.V_M_PER_UNIT*(height(x,z)-floorAt(FLOOR.lev,x,z))+R.perUnit*Math.max(0,floorAt(FLOOR.far,x,z)-R.near);
}
/* The meres (January 2027, with the real ground; the owner's word of 2 January 2027: "Let the ground shape them"): the Satschan and Menitz meres' shores are
   the ice's level on this ground (MERES, ground.js), the Kobelnitz pond's its outline of 1825 (POND). One list, MERE, read by the land cover, the movement model
   (covPond), the ice, what stands on it and the small map: c the middle the names use, lev the ice in metres, shore and isles in world units. Until then two
   ellipses, 56 x 21 map units about [268,421] and 46 x 18 about [187,457]: the second lay partly on a hill, and north of Menitz, where the survey of
   1764-83 has the mere south and east of the village.
   mereSd: the signed distance to the shore in world units, negative on the ice (from a table of 0.8 units, made once; beyond 4 units of the mere 9) */
var SATS=W(268,421), MENI=W(212,500);
var MERE=MERES.map(function(m,i){ return {n:m.n, c:i?MENI:SATS, lev:m.level, shore:M2W(m.shore), isles:m.isles.map(M2W)}; }).concat([{n:POND.n, c:POND_C, lev:KOBELNITZ_ICE, shore:M2W(POND.poly), isles:[]}]);
function mereTable(m){
  if(m.t) return m.t;
  var b=[1e9,1e9,-1e9,-1e9]; m.shore.forEach(function(q){ b[0]=Math.min(b[0],q[0]); b[1]=Math.min(b[1],q[1]); b[2]=Math.max(b[2],q[0]); b[3]=Math.max(b[3],q[1]); });
  var s=0.8, x0=b[0]-4, z0=b[1]-4, nx=Math.ceil((b[2]+4-x0)/s)+1, nz=Math.ceil((b[3]+4-z0)/s)+1, a=new Float32Array(nx*nz);
  for(var j=0;j<nz;j++) for(var i=0;i<nx;i++){ var x=x0+i*s, z=z0+j*s, d=polySd(x,z,m.shore); m.isles.forEach(function(o){ d=Math.max(d,-polySd(x,z,o)); }); a[j*nx+i]=d; }
  return (m.t={x0:x0,z0:z0,nx:nx,nz:nz,s:s,a:a});
}
function mereSd(m,x,z){
  var T=m.t||mereTable(m), fi=(x-T.x0)/T.s, fj=(z-T.z0)/T.s; if(fi<0||fj<0||fi>=T.nx-1||fj>=T.nz-1) return 9;
  var i=Math.floor(fi), j=Math.floor(fj), u=fi-i, v=fj-j, k=j*T.nx+i, a=T.a; return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+T.nx]*(1-u)+a[k+T.nx+1]*u)*v;
}
/* is a point on a mere's ice, or within by units of it? */
function onMere(x,z,by){ for(var i=0;i<MERE.length;i++) if(mereSd(MERE[i],x,z)<by) return true; return false; }
/* The land-cover classifier: one definition, used by the terrain build and by the tests.
   ml is LOCAL relief, the height above the stream (localHeight): the thresholds are set on it.
   0 field, 1 meadow, 2 marsh, 3 water, 4 wood, 5 village, 6 vineyard, 7 track */
function coverClass(mx,mz,ml){
  var water=covAt(covWater,mx,mz), marsh=covAt(covMarsh,mx,mz), wood=covAt(covWood,mx,mz),
      vill=covAt(covVill,mx,mz), road=covAt(covRoad,mx,mz), vine=covAt(covVine,mx,mz), woodP=covAt(covWoodP,mx,mz);
  if(covAt(covPond,mx,mz)>0.5) return 3;   /* the three meres (MERE) */
  /* Stage 8, the follow-up 8J: a wood traced from a period map (WOODS[].poly) is drawn to its outline over a stream's wet bottom and the marsh
     (the Sokolnitz pheasantry, its brook along its avenue: the 1825 sketch's wood on both sides of it); a mere's water is the mere's. Elsewhere,
     where no such wood lies (woodP 0), the classes are as before */
  if(woodP>0.5) return 4;
  if(castleGround(mx,mz)) return 5;   /* WP-04b (CL-GEO-11): the castle's own ground (CASTLE_GROUND), before the brook's bed beside it */
  if(water>0.55&&ml<-2.6) return 3;
  /* the final audits' Stage 4, WP-04b (CL-GEO-05): inside a village's place (its cover above 0.55) the village before the marsh, so that Sokolnitz,
     Telnitz and Kobelnitz stand on their own ground with the marsh beside them; until WP-04b the marsh came first and 21 of Sokolnitz's 27 buildings,
     20 of Telnitz's 25 and 9 of Kobelnitz's 16 stood on it. The marsh's extent (MARSH, covMarsh), which the movement model reads (wetAt), is unchanged */
  if(vill>0.55) return 5;
  if(marsh>0.45&&ml<0.4) return 2;
  if(wood>0.5) return 4;
  if(road>0.6) return 7;
  if(vine>0.55) return 6;
  if(ml<-1.2||water>0.35) return 1;
  return 0;
}
function hAt(mx,my){ var w=W(mx,my); return height(w[0],w[1]); }

/* ---------------- coarse land-cover raster ---------------- */
var COV_NX=168, COV_NZ=146, COV_X0=-180, COV_Z0=-155, COV_DX=360/167, COV_DZ=310/145;
var covWood, covMarsh, covVill, covRoad, covWater, covVine, covWoodP, covPond;   /* covWoodP (8J): the woods traced from a period map alone; covPond: the three meres (MERE) */

function buildCover(){
  var n=COV_NX*COV_NZ;
  var yards=Object.keys(CHURCH_GROUND).map(function(n){ return W(CHURCH_GROUND[n][0],CHURCH_GROUND[n][1]); });
  covWood=new Float32Array(n); covMarsh=new Float32Array(n); covVill=new Float32Array(n);
  covRoad=new Float32Array(n); covWater=new Float32Array(n); covVine=new Float32Array(n); covWoodP=new Float32Array(n); covPond=new Float32Array(n);
  var roadPts=ROADS.map(function(r){ return {p:M2W(r.p), w:r.w}; });
  var villW=VILLAGES.map(function(v){ var c=W(v[1],v[2]); return [c[0],c[1],2.6+v[3]*0.46]; });
  for(var j=0;j<COV_NZ;j++){
    var z=COV_Z0+j*COV_DZ;
    for(var i=0;i<COV_NX;i++){
      var x=COV_X0+i*COV_DX, k=j*COV_NX+i, s, t;
      s=0; var sp=0;
      for(t=0;t<WOODS.length;t++){
        var wd=WOODS[t];
        if(wd.poly){   /* 8J: a wood traced from a period map, 0.5 on its outline, eased over 2 units either side (the raster's cell is 2.16) */
          var pw=polyWorld(wd), bx=pw.box; if(x<bx[0]-2||x>bx[2]+2||z<bx[1]-2||z>bx[3]+2) continue;
          var vp=1-smoothstep(-2,2,polySd(x,z,pw)); s=Math.max(s,vp); sp=Math.max(sp,vp); }
        else s=Math.max(s,1-smoothstep(0.62,1.16,ell(x,z,wd.c,wd.rx,wd.ry)));
      }
      covWood[k]=s; covWoodP[k]=sp;
      s=0;
      for(t=0;t<MARSH.length;t++){
        var mr=MARSH[t];
        s=Math.max(s,1-smoothstep(0.6,1.05,ell(x,z,mr.c,mr.rx,mr.ry)));
      }
      covMarsh[k]=s;
      s=0;
      for(t=0;t<villW.length;t++){
        var vv=villW[t], dv=Math.hypot(x-vv[0],z-vv[1]);
        s=Math.max(s,1-smoothstep(vv[2]*0.72,vv[2]*1.35,dv));
      }
      for(t=0;t<yards.length;t++) s=Math.max(s,1-smoothstep(2.0,3.2,Math.hypot(x-yards[t][0],z-yards[t][1])));
      covVill[k]=s;
      var dr=1e9;
      for(t=0;t<roadPts.length;t++) dr=Math.min(dr,polyDist(x,z,roadPts[t].p)-roadPts[t].w*0.5);
      covRoad[k]=1-smoothstep(0.4,2.6,dr);
      var dw=Math.min(polyDist(x,z,GOLDBACH),polyDist(x,z,LITAVA));
      for(t=0;t<BROOKS.length;t++) dw=Math.min(dw,polyDist(x,z,BROOKS[t]));
      covWater[k]=1-smoothstep(1.0,3.0,dw);
      covVine[k]=1-smoothstep(0.75,1.06,ell(x,z,VINEYARD.c,VINEYARD.rx,VINEYARD.ry));
      for(t=0;t<MERE.length;t++) covPond[k]=Math.max(covPond[k],1-smoothstep(-2.4,1.0,mereSd(MERE[t],x,z)));   /* the pond's water: 0.5 at 0.7 units (44 m) inside its outline, where its bed is under the ice, as the meres' class ends inside their shores */
    }
  }
}
function covAt(a,x,z){
  var fi=(x-COV_X0)/COV_DX, fj=(z-COV_Z0)/COV_DZ;
  var i=Math.max(0,Math.min(COV_NX-2,Math.floor(fi))), j=Math.max(0,Math.min(COV_NZ-2,Math.floor(fj)));
  var u=Math.max(0,Math.min(1,fi-i)), v=Math.max(0,Math.min(1,fj-j));
  var k=j*COV_NX+i;
  return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+COV_NX]*(1-u)+a[k+COV_NX+1]*u)*v;
}

/* ---------------- analysis grid ---------------- */
var G_NX=301, G_NZ=259, G_X0=-180, G_Z0=-155, G_DX=360/300, G_DZ=310/258;
var gridH=null, gridCurv=null;
function buildGrid(){
  gridH=new Float32Array(G_NX*G_NZ);
  gridCurv=new Float32Array(G_NX*G_NZ);
  var i,j;
  for(j=0;j<G_NZ;j++) for(i=0;i<G_NX;i++)
    gridH[j*G_NX+i]=height(G_X0+i*G_DX, G_Z0+j*G_DZ);
  for(j=1;j<G_NZ-1;j++) for(i=1;i<G_NX-1;i++){
    var k=j*G_NX+i;
    gridCurv[k]=gridH[k-1]+gridH[k+1]+gridH[k-G_NX]+gridH[k+G_NX]-4*gridH[k];
  }
}
function gridAt(a,x,z){
  var fi=(x-G_X0)/G_DX, fj=(z-G_Z0)/G_DZ;
  var i=Math.max(0,Math.min(G_NX-2,Math.floor(fi))), j=Math.max(0,Math.min(G_NZ-2,Math.floor(fj)));
  var u=Math.max(0,Math.min(1,fi-i)), v=Math.max(0,Math.min(1,fj-j)), k=j*G_NX+i;
  return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+G_NX]*(1-u)+a[k+G_NX+1]*u)*v;
}

/* ---------------- the land cover as drawn (Stage 2F; decision 28; docs/STAGE2_SPEC.md sections J and K) ----------------
   The classes are the model's own, coverClass on the cover rasters (buildCover, covAt) and the local relief: nothing here
   changes a class. Until 2F each 81 m triangle of the ground was drawn in the class of its centroid, so every edge was a
   saw-tooth of triangles, up to 156 m from the model's edge (tools/stage2/cover-2f.js). Now the ground shader evaluates the
   same rule at every drawn point (atlasShader): the six rasters (seven since 8J: covWoodP) are uploaded as they are and interpolated as covAt does,
   and the local relief is read from COVER_ML, the model's localHeight on a grid of 0.25 world units (16 m), interpolated
   bicubically (coverMlAt). The local relief matters only at coverClass's three thresholds (-2.6, 0.4, -1.2), and on a flat
   valley floor a small error there moves the edge far: from the 81 m vertices meadow would be 234 m out, bilinear on a 0.5
   grid 44 m, bilinear on this grid 24.5 m (one island a centimetre of relief high), bicubic 7.2 m. So the
   grid is built coarse to fine: localHeight exactly every 1.0 unit; each node of the 0.5 and then the 0.25 lattice
   interpolated from the coarser one, and evaluated exactly where that value lies within COVER_ML.near of a threshold
   (3, then 0.8; 0.5 and 0.2 on the fitted relief, whose slopes were gentler: on the real ground those put 1 node in 650 on the wrong side and the meadow's edge
   190 m out). Every node then lies on the same side of every threshold as localHeight itself (250,000 nodes drawn at random, none wrong), for about 0.28
   million evaluations instead of 1.81 million.
   drawnCover(x, z) is the same rule on the CPU, for what is placed by class (the trees and scrub of the woods, the paper
   map's woods). The going layer is not this: it stays per triangle, from FACE.cover and the model slope (decision 32). */
var COVER_ML={step:0.25, nx:1449, nz:1249, x0:-181, z0:-156, near:[3,0.8], a:null, exact:0};   /* one node beyond the field all round */
function buildCoverMl(){
  var M=COVER_ML, nx=M.nx, nz=M.nz, a=new Float32Array(nx*nz), n=0, i, j;
  function exact(i,j){ n++; return localHeight(M.x0+i*M.step,M.z0+j*M.step); }
  for(j=0;j<nz;j+=4) for(i=0;i<nx;i+=4) a[j*nx+i]=exact(i,j);
  [[2,M.near[0]],[1,M.near[1]]].forEach(function(L){ var s=L[0], d=L[1], S=2*s;
    for(j=0;j<nz;j+=s) for(i=0;i<nx;i+=s){ if(i%S===0&&j%S===0) continue;
      var i0=i-i%S, j0=j-j%S, i1=Math.min(nx-1,i0+S), j1=Math.min(nz-1,j0+S), u=(i-i0)/S, v=(j-j0)/S;
      var val=(a[j0*nx+i0]*(1-u)+a[j0*nx+i1]*u)*(1-v)+(a[j1*nx+i0]*(1-u)+a[j1*nx+i1]*u)*v;
      a[j*nx+i]=(Math.abs(val+2.6)<d||Math.abs(val+1.2)<d||Math.abs(val-0.4)<d)?exact(i,j):val; } });
  M.a=a; M.exact=n;
}
/* between the nodes, Catmull-Rom (bicubic, the 4 x 4 nodes around the point): it follows a rounded crest or hollow that
   bilinear interpolation cuts, which matters where the relief only just crosses a threshold */
function crWeights(t){ var t2=t*t, t3=t2*t; return [0.5*(-t3+2*t2-t),0.5*(3*t3-5*t2+2),0.5*(-3*t3+4*t2+t),0.5*(t3-t2)]; }
function coverMlAt(x,z){
  var M=COVER_ML, fi=(x-M.x0)/M.step, fj=(z-M.z0)/M.step;
  var i=Math.max(1,Math.min(M.nx-3,Math.floor(fi))), j=Math.max(1,Math.min(M.nz-3,Math.floor(fj)));
  var wx=crWeights(Math.max(0,Math.min(1,fi-i))), wz=crWeights(Math.max(0,Math.min(1,fj-j))), a=M.a, r=0;
  for(var b=0;b<4;b++){ var k=(j-1+b)*M.nx+i-1; r+=wz[b]*(wx[0]*a[k]+wx[1]*a[k+1]+wx[2]*a[k+2]+wx[3]*a[k+3]); }
  return r;
}
function drawnCover(x,z){ return coverClass(x,z,coverMlAt(x,z)); }

/* ---------------- the ground as drawn ----------------
   Anything that must stand on the visible ground - figures, standards, the camera floor, mist
   edges - reads the terrain mesh's own triangles, not the analytic height(), which the 81 m
   triangulation departs from by up to a few tenths of a unit on steep ground. The layout matches
   PlaneGeometry(360,310,280,240) turned flat: cell (ix,iz) is triangles (a,b,d) and (b,c,d). */
var GROUND_W=360, GROUND_D=310, GROUND_NX=280, GROUND_NZ=240;

/* ---------------- display height (Stage 2B; owner decisions 19 and 35) ----------------
   The ground is DRAWN at s times the model height, s = DISPLAY.factor / GEOREF.EXAG. DISPLAY.factor is a
   view setting stated relative to true scale: 1 is true scale, 4 the default, GEOREF.EXAG (10.33) the
   model's own vertical scale, i.e. the drawing before Stage 2B. It is presentation state, not a second
   scale: metres, kilometres and the vertical scale still come only from GEOREF, s is always derived from
   GEOREF.EXAG, and height(), hAt(), the viewshed, line of sight, the contour levels, dossier elevations,
   land cover, the going classes and the march audit stay in model units. Everything placed on the drawn
   ground reads displayHeight() or groundY() (the mesh itself); tools/stage2/height-sites.js --check,
   run by tools/run-all.sh, fails if presentation code calls height() or hAt(). Symbols (figures,
   standards, buildings, trees) are never rescaled: only their seat on the ground moves. */
var DISPLAY={factor:4, defaultFactor:4, settings:[1,4,GEOREF.EXAG], flat:false};
/* Stage 2E (decision 19, docs/STAGE2_SPEC.md section G.2): the paper map draws the ground FLAT, whatever the setting:
   DISPLAY.flat is set while it is shown, and the drawn scale is then 0 (the setting, DISPLAY.factor, is kept for the
   landscape). Its relief is read from its own cartographic hillshade (PAPER_HILLSHADE), never from the drawn height. */
function displayScale(){ return DISPLAY.flat ? 0 : DISPLAY.factor/GEOREF.EXAG; }
function displayY(h){ return h*displayScale(); }
function displayHeight(x,z){ return displayY(height(x,z)); }
/* The camera presets (PHASES, ANALYSIS and TOUR cameras, VANTAGE, the staff view, the harness cases) were
   authored over the ground drawn at GEOREF.EXAG, i.e. over the model height. They are never edited; at use
   each point keeps its height above its own ground: y' = y + authoredLift(x, z). */
function authoredLift(x,z){ var h=height(x,z); return displayY(h)-h; }
function reframe(c){ return [c[0],c[1]+authoredLift(c[0],c[2]),c[2], c[3],c[4]+authoredLift(c[3],c[5]),c[5]]; }

/* things built once on the ground keep their height above it when the factor changes */
function seatGeometry(o){   /* a mesh or line whose vertices are in world space */
  var P=o.geometry.attributes.position, off=new Float32Array(P.count);
  for(var i=0;i<P.count;i++) off[i]=P.getY(i)-displayHeight(P.getX(i),P.getZ(i));
  o.userData.seatOff=off; return o;
}
function reseatGeometry(o){
  var P=o.geometry.attributes.position, off=o.userData.seatOff;
  for(var i=0;i<P.count;i++) P.setY(i,displayHeight(P.getX(i),P.getZ(i))+off[i]);
  P.needsUpdate=true;
  if(o.isMesh&&o.geometry.attributes.normal) o.geometry.computeVertexNormals();
  if(o.geometry.computeBoundingSphere) o.geometry.computeBoundingSphere(); if(o.geometry.boundingBox) o.geometry.computeBoundingBox();
}
var _seatM=null, _seatP, _seatQ, _seatS;   /* made on first use: the suites load this file with a minimal THREE */
function seatScratch(){ if(!_seatM){ _seatM=new THREE.Matrix4(); _seatP=new THREE.Vector3(); _seatQ=new THREE.Quaternion(); _seatS=new THREE.Vector3(); } }
function seatInstances(im){
  seatScratch();
  var off=new Float32Array(im.count);
  for(var i=0;i<im.count;i++){ im.getMatrixAt(i,_seatM); _seatM.decompose(_seatP,_seatQ,_seatS); off[i]=_seatP.y-displayHeight(_seatP.x,_seatP.z); }
  im.userData.seatOff=off; SEATED.push(im); return im;
}
function reseatInstances(im){
  seatScratch();
  var off=im.userData.seatOff;
  for(var i=0;i<im.count;i++){
    im.getMatrixAt(i,_seatM); _seatM.decompose(_seatP,_seatQ,_seatS);
    _seatP.y=displayHeight(_seatP.x,_seatP.z)+off[i]; _seatM.compose(_seatP,_seatQ,_seatS); im.setMatrixAt(i,_seatM);
  }
  im.instanceMatrix.needsUpdate=true;
}
var SEATED=[], SEATED_GEO=[];

function groundY(x,z){
  if(!groundMesh) return displayHeight(x,z);
  var P=groundMesh.geometry.attributes.position.array, cw=GROUND_W/GROUND_NX, cd=GROUND_D/GROUND_NZ;
  var fx=(x+GROUND_W/2)/cw, fz=(z+GROUND_D/2)/cd;
  if(fx<0||fz<0||fx>GROUND_NX||fz>GROUND_NZ) return displayHeight(x,z);
  var ix=Math.min(GROUND_NX-1,Math.floor(fx)), iz=Math.min(GROUND_NZ-1,Math.floor(fz)), u=fx-ix, v=fz-iz;
  var o0=(iz*GROUND_NX+ix)*18, o1=o0+9;
  var ha=P[o0+1], hb=P[o0+4], hd=P[o0+7], hc=P[o1+4];
  return (u+v<=1) ? ha+u*(hd-ha)+v*(hb-ha) : hc+(1-u)*(hb-hc)+(1-v)*(hd-hc);
}

/* Stage 8, implementation PR 8F's prerequisite 2 (the audit of 8E: the contact): the drawn ground's heights at its grid's vertices in one compact
   array (GROUND_NX+1 by GROUND_NZ+1, each the value the ground mesh's own triangles carry there), for the gait's slopes, which read the drawn
   ground ten or twelve times a figure as a block is seated (layoutFigs): groundYFast(H,x,z) is groundY's own arithmetic on it, value for value
   the same (runtime-test.js and the self-test compare the two), about a third cheaper a lookup where a figure's lookups lie together. Made
   again whenever the mesh's positions change (a display factor, the flat paper map: scaleGround marks it stale; the attribute's array or
   version, for any other writer) */
var GHEIGHTS={h:null, arr:null, ver:-1};
function groundHeights(){
  if(!groundMesh) return null;
  var A=groundMesh.geometry.attributes.position; if(GHEIGHTS.h&&GHEIGHTS.arr===A.array&&GHEIGHTS.ver===A.version) return GHEIGHTS.h;
  var P=A.array, NX=GROUND_NX, NZ=GROUND_NZ, N1=NX+1, H=(GHEIGHTS.h&&GHEIGHTS.h.length===N1*(NZ+1))?GHEIGHTS.h:new Float32Array(N1*(NZ+1));
  for(var iz=0;iz<NZ;iz++) for(var ix=0;ix<NX;ix++){ var o0=(iz*NX+ix)*18, o1=o0+9;
    H[iz*N1+ix]=P[o0+1]; H[(iz+1)*N1+ix]=P[o0+4]; H[iz*N1+ix+1]=P[o0+7]; H[(iz+1)*N1+ix+1]=P[o1+4]; }
  GHEIGHTS.h=H; GHEIGHTS.arr=P; GHEIGHTS.ver=A.version; return H;
}
function groundYFast(H,x,z){
  var cw=GROUND_W/GROUND_NX, cd=GROUND_D/GROUND_NZ, fx=(x+GROUND_W/2)/cw, fz=(z+GROUND_D/2)/cd;
  if(!H||fx<0||fz<0||fx>GROUND_NX||fz>GROUND_NZ) return groundY(x,z);
  var ix=Math.min(GROUND_NX-1,Math.floor(fx)), iz=Math.min(GROUND_NZ-1,Math.floor(fz)), u=fx-ix, v=fz-iz, N1=GROUND_NX+1, k=iz*N1+ix;
  var ha=H[k], hb=H[k+N1], hd=H[k+1], hc=H[k+N1+1];
  return (u+v<=1) ? ha+u*(hd-ha)+v*(hb-ha) : hc+(1-u)*(hb-hc)+(1-v)*(hd-hc);
}

/* ---------------- state ---------------- */
var scrubMesh=null;
var groundMesh=null, domeMesh=null, mistGroup=null, treeMesh=null, coniferMesh=null,
    roofMesh=null, houseMesh=null, spireMesh=null, waterMeshes=[], iceRims=[], roadMeshes=[],
    contourGroup=null, marshGroup=null, analysisGroup=null;
var FACE={n:0,x:null,z:null,h:null,slope:null,shade:null,cover:null,ao:null,nz:null};
var palNatural=null, palPaper=null, palGoing=null, apronMesh=null, chimneyMesh=null, _palNat={};
/* Stage 2E (decision 19; docs/STAGE2_SPEC.md section G.2): the paper map's cartographic hillshade has its own factor,
   stated in its legend, whatever the relief setting of the landscape. Relative to true scale, as the setting is: the
   model's normals (FACE.baseN, on its own vertical scale GEOREF.EXAG) are re-scaled by PAPER_HILLSHADE / GEOREF.EXAG.
   A design value, chosen on the renders (CHANGELOG.md, Stage 2E), not a scale: nothing is measured with it. */
var PAPER_HILLSHADE=6;
function paperShade(){
  var s=PAPER_HILLSHADE/GEOREF.EXAG, B=FACE.baseN, n=B.length/3, out=new Float32Array(n);
  var LX=-0.52, LY=0.70, LZ=-0.49, ln=Math.sqrt(LX*LX+LY*LY+LZ*LZ); LX/=ln; LY/=ln; LZ/=ln;
  for(var q=0;q<n;q++){ var nx=B[q*3]*s, ny=B[q*3+1], nz=B[q*3+2]*s, L=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
    out[q]=Math.max(0,(nx*LX+ny*LY+nz*LZ)/L); }
  FACE.psh=out;
}
var groundPalette="natural", vsMask=null, vsOrigin=null;

/* ---------------- build ---------------- */
/* the ground's geometry: built on the model surface, then drawn at the display factor. buildWorld's, and terrain-test.js's, which reads
   the drawn ground through groundY over it (roadmap step 1, docs/FINAL_AUDIT.md T-2: until step 1 these lines stood inside buildWorld,
   unchanged, and the suite checked the meres against a ground of its own). Needs buildCover and buildGrid first; sets FACE */
function groundGeometry(){
  var geo=new THREE.PlaneGeometry(GROUND_W,GROUND_D,GROUND_NX,GROUND_NZ);   /* groundY() reads this layout */
  geo.rotateX(-Math.PI/2);
  /* the ground is first built on the MODEL surface (the drawing before 2B): land cover, the elevation tint
     and the going classes are read from it, so they are the same at every display factor; then it is
     drawn at the display factor (scaleGround) */
  var pos=geo.attributes.position;
  for(var i=0;i<pos.count;i++) pos.setY(i, height(pos.getX(i),pos.getZ(i)));
  geo.computeVertexNormals();      /* averaged across faces, so slopes are continuous */
  geo=geo.toNonIndexed();          /* then split, keeping those smooth normals per vertex */
  /* world-space UVs for the grain texture: one tile per 7 world units (about 270 m) */
  (function(){
    var pa=geo.attributes.position, uv=new Float32Array(pa.count*2);
    for(var i=0;i<pa.count;i++){ uv[i*2]=pa.getX(i)/11.0; uv[i*2+1]=pa.getZ(i)/11.0; }
    geo.setAttribute("uv",new THREE.BufferAttribute(uv,2));
  })();
  buildFaceFacts(geo);
  FACE.baseY=new Float32Array(geo.attributes.position.count);
  for(var bi=0;bi<FACE.baseY.length;bi++) FACE.baseY[bi]=geo.attributes.position.array[bi*3+1];
  FACE.baseN=Float32Array.from(geo.attributes.normal.array);
  FACE.gslope=Float32Array.from(FACE.slope); FACE.gshade=Float32Array.from(FACE.shade);   /* model slope: the going classes */
  groundVertexFacts(geo);
  scaleGround(geo);
  return geo;
}
/* Stage 8, 8H (docs/FINAL_AUDIT.md P-4): buildWorld's phases timed once at the start, in milliseconds (read by app.js's BOOTMS) */
var WORLDMS={};
function buildWorld(scene){
  var tw=(typeof performance!=="undefined")?performance.now():0, wm=function(k){ if(typeof performance!=="undefined") WORLDMS[k]=Math.round((performance.now()-tw)*10)/10; };
  buildCover(); wm("cover");
  buildGrid(); wm("grid");
  buildCoverMl(); wm("coverMl");

  var sc=document.createElement("canvas"); sc.width=4; sc.height=256;
  var sctx=sc.getContext("2d");
  var g=sctx.createLinearGradient(0,0,0,256);
  LAND_COL.skyInit.forEach(function(q){ g.addColorStop(q[0],hexCss(q[1])); });   /* the dome's first texture; the light table repaints it (paintSky) */
  sctx.fillStyle=g; sctx.fillRect(0,0,4,256);
  domeMesh=new THREE.Mesh(new THREE.SphereGeometry(1400,32,20),   /* beyond the apron and the fog */
    new THREE.MeshBasicMaterial({map:ctex(sc),side:THREE.BackSide,fog:false,depthWrite:false}));
  scene.add(domeMesh);

  var geo=groundGeometry(); wm("groundGeometry");
  (function(){
    var cov=new Float32Array(FACE.n*3);
    for(var f=0;f<FACE.n;f++){
      var cell=FACE.cover[f];
      if(cell===0){ var cr=FACE.crop[f]; cell = cr===1?8 : cr===2?9 : cr===3?10 : 0; }
      cov[f*3]=cov[f*3+1]=cov[f*3+2]=cell;
    }
    geo.setAttribute("cover",new THREE.BufferAttribute(cov,1));
  })();
  palNatural=_palNat[displayScale()]=makePalette("natural");
  paperShade();
  palPaper=makePalette("paper");
  geo.setAttribute("color",new THREE.BufferAttribute(new Float32Array(FACE.n*9),3));
  groundMesh=new THREE.Mesh(geo,atlasShader(matte({vertexColors:true,flatShading:false,
    map:coverAtlas(), normalMap:coverNormalAtlas(), envMapIntensity:0.28,
    normalScale:new THREE.Vector2(0.45,0.45), roughness:0.94, metalness:0.0})));
  groundMesh.material.userData.grain=groundMesh.material.map;
  groundMesh.receiveShadow=true;
  scene.add(groundMesh);
  applyGround(); wm("ground");

  buildWater(scene); wm("water");
  buildRoads(scene); wm("roads");
  buildSettlements(scene); wm("settlements");
  buildWoods(scene); wm("woods");
  apronMesh=buildApron(scene);
  buildContours(scene);
  buildMarshSymbols(scene);
  buildAnalysis(scene);
  buildMist(scene);
  buildPaperSymbols(scene); wm("rest");

  return {ground:groundMesh, apron:apronMesh, dome:domeMesh, mist:mistGroup, trees:treeMesh, conifers:coniferMesh, scrub:scrubMesh,
          houses:houseMesh, roofs:roofMesh, spires:spireMesh, chimneys:chimneyMesh, water:waterMeshes, iceRims:iceRims, roads:roadMeshes,
          barns:barnMesh, plinths:plinthMesh, thatch:thatchMesh, stone:stoneMesh, fences:fenceMesh,   /* Stage 8, 8G */
          contours:contourGroup, marsh:marshGroup, analysis:analysisGroup, paper:paperGroup};
}

/* Stage 2F: what the ground shader interpolates between the vertices to colour each point (atlasShader): the elevation tint
   (from the model height, in metres), the curvature (the hollows' occlusion and the field tint), and the frame of the field
   pattern (fieldStrip's strips and blocks, turned by the angle at the vertex). Read once, on the model surface (FACE.baseY). */
function groundVertexFacts(geo){
  var pa=geo.attributes.position.array, n=pa.length/3, g=new Float32Array(n*4), cw=GROUND_W/GROUND_NX, cd=GROUND_D/GROUND_NZ, L={};
  for(var q=0;q<n;q++){ var x=pa[q*3], z=pa[q*3+2], key=Math.round((x+GROUND_W/2)/cw)*1000+Math.round((z+GROUND_D/2)/cd), c=L[key];
    if(!c){ var ang=0.5+1.7*vnoise(x/88+3.1,z/88+7.7), ca=Math.cos(ang), sa=Math.sin(ang);
      c=L[key]=[Math.max(0,Math.min(1,(GEOREF.elevM(FACE.baseY[q])-200)/123)),gridAt(gridCurv,x,z),x*ca+z*sa,-x*sa+z*ca]; }
    g[q*4]=c[0]; g[q*4+1]=c[1]; g[q*4+2]=c[2]; g[q*4+3]=c[3]; }
  geo.setAttribute("gnd",new THREE.BufferAttribute(g,4));
}
/* draw the model-built ground at the display factor: y = s * h; the smooth normals of a surface scaled
   vertically by s are (s nx, ny, s nz), normalised; the baked shade, frost and drawn slope follow them */
function scaleGround(geo){
  var s=displayScale(), P=geo.attributes.position.array, N=geo.attributes.normal.array, B=FACE.baseN;
  for(var i=0;i<FACE.baseY.length;i++){
    P[i*3+1]=FACE.baseY[i]*s;
    if(s===1){ N[i*3]=B[i*3]; N[i*3+1]=B[i*3+1]; N[i*3+2]=B[i*3+2]; continue; }
    var nx=B[i*3]*s, ny=B[i*3+1], nz=B[i*3+2]*s, L=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
    N[i*3]=nx/L; N[i*3+1]=ny/L; N[i*3+2]=nz/L;
  }
  geo.attributes.position.needsUpdate=true; geo.attributes.normal.needsUpdate=true;
  GHEIGHTS.ver=-1;   /* the slopes' compact heights made again at their next read (groundHeights), whatever the attribute's version does */
  if(geo.computeBoundingSphere) geo.computeBoundingSphere(); if(geo.boundingBox) geo.computeBoundingBox();
  var LX=-0.52, LY=0.70, LZ=-0.49, ln=Math.sqrt(LX*LX+LY*LY+LZ*LZ); LX/=ln; LY/=ln; LZ/=ln;
  for(var q=0;q<FACE.n*3;q++){ var a=N[q*3],b=N[q*3+1],c=N[q*3+2]; FACE.vsh[q]=Math.max(0,a*LX+b*LY+c*LZ); FACE.vnz[q]=c; }
  for(var f=0;f<FACE.n;f++){
    var o=f*9;
    var ux=P[o+3]-P[o], uy=P[o+4]-P[o+1], uz=P[o+5]-P[o+2], vx=P[o+6]-P[o], vy=P[o+7]-P[o+1], vz=P[o+8]-P[o+2];
    var nx2=uy*vz-uz*vy, ny2=uz*vx-ux*vz, nz2=ux*vy-uy*vx, nl=Math.sqrt(nx2*nx2+ny2*ny2+nz2*nz2)||1;
    nx2/=nl; ny2/=nl; nz2/=nl; if(ny2<0){ nx2=-nx2; ny2=-ny2; nz2=-nz2; }
    FACE.slope[f]=Math.acos(Math.max(-1,Math.min(1,ny2)));
    FACE.shade[f]=Math.max(0,nx2*LX+ny2*LY+nz2*LZ);
    FACE.nz[f]=nz2;
  }
}
/* a change of display factor: everything built once is redrawn or re-seated on the new ground; the app
   then rebuilds its overlays and moves the camera (setDisplayFactor in app.js) */
function rescaleWorld(){
  scaleGround(groundMesh.geometry);
  /* palGoing reads the model slope and palPaper its own hillshade (Stage 2E): neither changes. The landscape's palette
     follows the drawn slope: kept per drawn scale, and not made at all for the flat paper map, which never shows it */
  palNatural=DISPLAY.flat?null:(_palNat[displayScale()]||(_palNat[displayScale()]=makePalette("natural")));
  applyGround();
  apronMesh.geometry.dispose(); apronMesh.geometry=apronGeometry();
  SEATED.forEach(reseatInstances);
  SEATED_GEO.forEach(reseatGeometry);
  layBuildings();   /* Stage 8, 8G: each building on the drawn ground again */
  waterMeshes.concat(iceRims).forEach(function(m){ if(m.userData.mere) layMere(m); });
  DRAPED.forEach(drape);   /* after the meres' levels: the road over the dam lies on the ice where that is above the ground (drapeBase) */
  rebuildContours();
  TERRAIN_LINES.forEach(function(tl){ if(tl._midXZ) tl._mid=[tl._midXZ[0],displayHeight(tl._midXZ[0],tl._midXZ[1])+4.2,tl._midXZ[1]]; });
}
function buildFaceFacts(geo){
  var p=geo.attributes.position.array;
  var nf=geo.attributes.position.count/3;
  FACE.n=nf;
  FACE.x=new Float32Array(nf); FACE.z=new Float32Array(nf); FACE.h=new Float32Array(nf);
  FACE.slope=new Float32Array(nf); FACE.shade=new Float32Array(nf);
  FACE.cover=new Uint8Array(nf); FACE.ao=new Float32Array(nf);
  FACE.crop=new Uint8Array(nf);       /* 0 stubble, 1 plough, 2 pasture, 3 winter sowing */
  FACE.nz=new Float32Array(nf);
  FACE.vsh=new Float32Array(nf*3); FACE.vnz=new Float32Array(nf*3);   /* per vertex */
  var LX=-0.52, LY=0.70, LZ=-0.49;
  var ln=Math.sqrt(LX*LX+LY*LY+LZ*LZ); LX/=ln; LY/=ln; LZ/=ln;
  var vn=geo.attributes.normal.array;
  for(var q=0;q<nf*3;q++){
    var qx=vn[q*3],qy=vn[q*3+1],qz=vn[q*3+2];
    FACE.vsh[q]=Math.max(0,qx*LX+qy*LY+qz*LZ);
    FACE.vnz[q]=qz;
  }
  for(var f=0;f<nf;f++){
    var o=f*9;
    var ax=p[o],ay=p[o+1],az=p[o+2], bx=p[o+3],by=p[o+4],bz=p[o+5], cx=p[o+6],cy=p[o+7],cz=p[o+8];
    var ux=bx-ax, uy=by-ay, uz=bz-az, vx=cx-ax, vy=cy-ay, vz=cz-az;
    var nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
    var nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1; nx/=nl; ny/=nl; nz/=nl;
    if(ny<0){ nx=-nx; ny=-ny; nz=-nz; }
    var mx=(ax+bx+cx)/3, mz=(az+bz+cz)/3, mh=(ay+by+cy)/3;
    var ml=localHeight(mx,mz);   /* local relief, the height above the stream: what the land-cover thresholds are set on */
    FACE.x[f]=mx; FACE.z[f]=mz; FACE.h[f]=mh;
    FACE.slope[f]=Math.acos(Math.max(-1,Math.min(1,ny)));
    FACE.shade[f]=Math.max(0,nx*LX+ny*LY+nz*LZ);
    FACE.nz[f]=nz;

    FACE.cover[f]=coverClass(mx,mz,ml);   /* per triangle: the going layer's classes (the ground itself draws per point, Stage 2F) */

    var curvAO=gridAt(gridCurv,mx,mz);
    FACE.ao[f]=Math.max(0.62,Math.min(1.10, 1 - curvAO*0.40));
    var ang=0.5+1.7*vnoise(mx/88+3.1,mz/88+7.7);
    var ca=Math.cos(ang), sa=Math.sin(ang);
    var u1=mx*ca+mz*sa, v1=-mx*sa+mz*ca;
    FACE.crop[f]=fieldStrip(Math.floor(u1/5.2),Math.floor(v1/30))[1];   /* the going layer's atlas cell */
  }
}
/* The field pattern: strips 5.2 world units wide in blocks 30 deep, turned with the lie of the land (the angle is read at
   each point; buildFaceFacts, and the vertex attribute "gnd" the ground shader interpolates). A block is one holding:
   stubble, plough, pasture or a winter sowing (crop 0-3); a strip has its own tint (t). Presentation, not data: the
   pattern is drawn, and read by nothing. The shader reads this table from a texture (groundTextures), and draws the baulks
   between strips and the headlands between blocks itself (atlasShader). */
function fieldStrip(strip,block){
  var id=hash2(strip,block*17+3);
  var bh=hash2(block*3+1,(strip>>2)*7+5);
  var crop = bh<0.42?0 : bh<0.68?1 : bh<0.88?2 : 3;
  var blockTint=[1.00,0.92,0.98,0.96][crop]*(0.975+0.05*hash2(block,strip>>2));
  var t=(0.955+0.09*id)*blockTint;
  if(id>0.84) t*=0.93;
  return [t,crop];
}

/* the base colour of each cover class (sRGB), in coverClass's order (field, meadow, marsh, water, wood, village, vineyard, track).
   Since Stage 4E (docs/STAGE4_SPEC.md section G.2; owner decision 79) the landscape's are this table's, the paper map's are its
   symbology's, TOKENS.sym.paperMap.ground (values unchanged); the landscape's other colours are LAND_COL's (below) */
var COVER_KEYS=["field","meadow","marsh","water","wood","village","vineyard","track"];
var COVER_COL={
  natural:[0x686659,0x5C5F50,0x4E5650,0x3A4850,0x33402E,0x6A665A,0x62634F,0x5F5A4A],
  paper:  COVER_KEYS.map(function(k){ return hexNumW(TOKENS.sym.paperMap.ground[k]); })
};
/* Stage 4E (section G.2; decision 79): the landscape's terrain, building, vegetation and contour colours, one table (values
   unchanged from the literals they replace); the water's are WATER_COL (buildWater), the light's and the sprites' are app.js's
   LIGHT, LIGHT_RIG and SPRITE_COL */
var LAND_COL={
  skyInit:[[0,0x18242E],[0.55,0x47575F],[0.83,0x959E9C],[1,0xC6B9A0]],
  /* the December 2026 audit's MA-10: until its 24-bit depth buffer the ground cut through the roads and hid about half of each; drawn whole, the
     highway was the brightest line on the landscape (luma 179 at the Overview against the field's 48 and the arrows' about 140). On the landscape
     each colour is now 0.7 of what it was (sRGB; the highway's luma 127); the paper map keeps its own (roadPresentation). Design values */
  road:{highway:0x6D6554, post:0x5D5545, track:0x514A3E, edge:0x3C352B, paper:{highway:0x9C9078, post:0x857A63, track:0x736A58, edge:0x554C3E}},
  wallTex:{plaster:0xD9D2C2, plinth:0x8E8474, window:0x2E2A26, frame:0xB9B2A2, door:0x5A4C3E, doorway:0x3A3028,
    /* the canvas's translucent strokes (roadmap step 1, docs/FINAL_AUDIT.md T-6: until step 1 literals in wallTexture, text unchanged):
       the plaster's mottle (its rgb; the alpha varies per mark), the band above the plinth, the eave's shadow (top, bottom) */
    mottle:"120,110,95", band:"rgba(70,62,52,.35)", eave:["rgba(0,0,0,.42)","rgba(0,0,0,0)"]},
  roofTex:0xC8C0B0, chimney:0x4A3E36, spire:0x4E4136,
  roofCourse:"60,40,30",   /* the roof texture's tile courses, their rgb (the alpha alternates per course; until step 1 a literal in roofTexture) */
  /* Stage 8, implementation PR 8G (decision 248 (a)): the buildings' new materials, each a design value (no source read gives a colour): the
     thatch (its instances' colours; its texture's ground, the straw's strokes and the courses, their rgb), the timber of the buildings the
     sketches draw in yellow (wooden, by the 1824 Instruction: its instances' colours; its texture's boards, seams, door and the eave's
     shadow), the stone of the churchyard's wall and the portico's columns, the fences' wood */
  thatch:[0x8B7D5E,0x9A8A66,0x857858,0x938262], thatchTex:{ground:0xE6E0D2, straw:"255,248,230", course:"70,60,40"},
  timber:[0x6E5E4A,0x76644E,0x665844], timberTex:{board:0xCFC6B4, seam:"40,32,24", door:0x4A3C2E, eave:["rgba(0,0,0,.4)","rgba(0,0,0,0)"]},
  stone:0xB9AF9D, fence:0x6B5A44,
  walls:[0xC9BFAA,0xBDB39F,0xD1C7B2,0xB2A894],
  roofs:[0x8A4A38,0x7C4536,0x6E4C3E,0x93553F,0x5F4E42],
  bare:[0x45423C,0x4A4741,0x403E39,0x4E4A43,0x474540],
  conifer:[0x2C3A2C,0x27332A,0x30402F],
  scrub:[0x4E4A3E,0x574F42,0x46433A],
  contour:{fine:0x2A2418, index:0x17140C}, marsh:0x5D7C8C,
  /* the ground shader's own colours, linear RGB in 0-1 as GLSL takes them (roadmap step 5, the step-1 hand-on: until step 5 vec3 literals
     in atlasShader's source, the same numbers): the field's crop tints (crops 1-3, multiplied), the frost the hollows take on, and the
     "Whose eyes?" viewshed's tints (in sight, in sight under the fog, out of sight: each a multiplier and an addition) */
  glsl:{crop:[[1.025,0.99,0.97],[0.98,1.015,0.985],[0.99,1.01,0.995]], frost:[0.70,0.73,0.78],
    vs:[[[0.86,0.88,0.70],[0.20,0.17,0.03]],[[0.60,0.64,0.70],[0.14,0.15,0.17]],[[0.40,0.42,0.52],[0.035,0.055,0.10]]],
    /* the elevation tint, base + slope x e (the point's relative elevation), on the paper map and on the landscape (the review of b588b37:
       until then vec3 expressions in the shader's source, which the palette rule did not read) */
    elev:{paper:[[0.90,0.92,0.98],[0.16,0.10,-0.20]], land:[[0.90,0.90,0.92],[0.14,0.14,0.12]]}}
};
/* a GLSL vec3 from three numbers, each written as a float */
function glslV3(a){ return "vec3("+a.map(function(v){ var t=String(v); return /[.e]/.test(t)?t:t+".0"; }).join(",")+")"; }
function hexNumW(h){ return parseInt(String(h).replace("#",""),16); }
function hexCss(n){ return "#"+("000000"+n.toString(16)).slice(-6).toUpperCase(); }
/* Stage 2F: the ground is coloured per point by its shader (atlasShader), from the class at that point and the palette's
   colour for it (COVER_COL), the elevation tint, the field pattern, the damp and trodden ground, the hollows and the light.
   What the vertices still carry is the light, which comes from the drawn slope and so changes with the display factor:
   per vertex, the baked hillshade and how far the slope faces north (the frost). The paper map carries its own hillshade
   (paperShade) and no frost. Until 2F this function returned each triangle's finished colour. */
function makePalette(kind){
  var n=FACE.n*3, out=new Float32Array(n*3), paper=(kind==="paper");
  for(var q=0;q<n;q++){
    out[q*3]=paper?FACE.psh[q]:FACE.vsh[q];
    out[q*3+1]=paper?0:Math.max(0,-FACE.vnz[q]);
  }
  return out;
}
/* the going thresholds in true degrees: 9 and 17 degrees of model slope, divided back by GEOREF.EXAG */
var GOING_TRUE_DEG=[9,17].map(function(d){ return Math.atan(Math.tan(d*Math.PI/180)/GEOREF.EXAG)*180/Math.PI; });
function makeGoingPalette(){
  var n=FACE.n, out=new Float32Array(n*9), c=new THREE.Color(), GOING_HEX={};
  TOKENS.sym.going.forEach(function(g){ GOING_HEX[g.key]=parseInt(g.hex.slice(1),16); });
  for(var f=0;f<n;f++){
    var cov=FACE.cover[f], deg=FACE.gslope[f]*180/Math.PI, sh=FACE.gshade[f], hex;
    /* the classes and their colours are one table, TOKENS.sym.going, which the legend also reads. The slope is
       the MODEL slope (owner decision 32), so the layer is the same at every display factor: 9 and 17 degrees
       on the model's own vertical scale are GOING_TRUE_DEG in true degrees, provisional and unsourced */
    var gk = cov===3 ? "water" : cov===2 ? "marsh" : deg>17 ? "severe" : (deg>9||cov===4||cov===5) ? "hard" : cov===6 ? "vine" : "good";
    hex=GOING_HEX[gk];
    c.setHex(hex);
    var rel=(0.70+0.46*sh)*FACE.ao[f];
    c.r*=rel; c.g*=rel; c.b*=rel;
    var o=f*9;
    c.convertSRGBToLinear();
    var R=Math.max(0,Math.min(1,c.r)),
        G=Math.max(0,Math.min(1,c.g)),
        B=Math.max(0,Math.min(1,c.b));
    for(var k=0;k<3;k++){ out[o+k*3]=R; out[o+k*3+1]=G; out[o+k*3+2]=B; }
  }
  return out;
}
function applyGround(){
  if(!groundMesh) return;
  var U=groundMesh.material.userData.U, going=(groundPalette==="going");
  var base = groundPalette==="paper" ? palPaper
           : going ? (palGoing||(palGoing=makeGoingPalette()))
           : (palNatural||(palNatural=_palNat[displayScale()]=makePalette("natural")));
  var arr=groundMesh.geometry.attributes.color.array;
  var i,f,k;
  /* the going layer: each triangle's colour, its class from the model slope and FACE.cover (unchanged by 2F); the natural
     ground and the paper map: the light at each vertex, the shader colouring each point (atlasShader) */
  U.uMode.value = going ? 0 : groundPalette==="paper" ? 2 : 1;
  U.uPal.value = groundPal(groundPalette==="paper"?"paper":"natural");
  U.uVSOn.value = (vsMask&&!going) ? 1 : 0;
  if(vsMask&&!going) viewshedTexture();
  if(!vsMask||!going){
    for(i=0;i<arr.length;i++) arr[i]=base[i];
  } else {
    for(f=0;f<FACE.n;f++){
      var vis=sampleVS(FACE.x[f],FACE.z[f]);
      var o=f*9;
      for(k=0;k<3;k++){
        var q=o+k*3;
        var r=base[q], gg=base[q+1], b=base[q+2];
        if(vis){ r=r*0.86+0.20; gg=gg*0.88+0.17; b=b*0.70+0.03; }
        else   { r=r*0.40+0.035; gg=gg*0.42+0.055; b=b*0.52+0.10; }
        arr[q]=r; arr[q+1]=gg; arr[q+2]=b;
      }
    }
  }
  groundMesh.geometry.attributes.color.needsUpdate=true;
}
function setGround(name){
  groundPalette=name;
  /* the staff map is a sheet of paper, not a field */
  [groundMesh,apronMesh].forEach(function(o){ var m=o&&o.material;
    if(m){ m.map=(name==="paper")?null:m.userData.grain; m.needsUpdate=true; } });
  if(apronMesh) apronMesh.material.userData.U.uMode.value=0;
  applyGround();
}
/* 8 ground types in a 4x2 atlas. Each 256px cell holds a 240px periodic
   pattern with an 8px gutter of the same pattern, so linear filtering at a
   cell edge never reads the neighbouring cell. */
/* domain-warped patterns, shared by the colour atlas and the normal atlas */
var _pats=null;
function coverPatterns(){
  if(_pats) return _pats;
  var P=8;
  function n(u,v,s,o){ return pnoise((u*P*s+o)%(P*s+1e9),(v*P*s+o*0.7)%(P*s+1e9),P*s); }
  function warp(u,v,amt,o){ return [u+(n(u,v,2,o)-0.5)*amt, v+(n(u,v,2,o+17)-0.5)*amt]; }
  function base(u,v){ return 0.55*n(u,v,1,3.1)+0.30*n(u,v,2,7.7)+0.15*n(u,v,4,1.3); }
  _pats=[
    /* 0 open field: ploughed furrows drifting across a warped mottle */
    function(u,v){ var w=warp(u,v,0.05,3.3);
      var f=0.5+0.5*Math.sin((w[0]*11+w[1]*3.2)*Math.PI*2);
      return 0.84+(base(w[0],w[1])-0.5)*0.22+(f-0.5)*0.09; },
    /* 1 meadow: soft tussock, no furrows */
    function(u,v){ var w=warp(u,v,0.07,8.1); return 0.92+(base(w[0],w[1])-0.5)*0.20; },
    /* 2 marsh: wet blotches with reed dashes */
    function(u,v){ var w=warp(u,v,0.09,2.2), b=base(w[0],w[1]);
      var wet=b<0.42?-0.11:0;
      var reed=(Math.sin(u*Math.PI*2*23)>0.86&&Math.abs(Math.sin(v*Math.PI*2*9))<0.45)?0.10:0;
      return 0.86+(b-0.5)*0.26+wet+reed; },
    /* 3 water: faint ripple */
    function(u,v){ return 0.92+0.05*Math.sin((u*6+v*2)*Math.PI*2)+(base(u,v)-0.5)*0.10; },
    /* 4 wood: dense canopy, high contrast */
    function(u,v){ var w=warp(u,v,0.10,5.5);
      var b=0.5*n(w[0],w[1],3,5.5)+0.5*n(w[0],w[1],6,2.2); return 0.78+(b-0.5)*0.46; },
    /* 5 village: yards and gardens */
    function(u,v){ var w=warp(u,v,0.06,9.1);
      var b=0.6*n(w[0],w[1],2,9.1)+0.4*n(w[0],w[1],5,4.4); return 0.86+(b-0.5)*0.28; },
    /* 6 vineyard: rows at an angle */
    function(u,v){ var r=0.5+0.5*Math.sin((u*7-v*5)*Math.PI*2);
      return 0.86+(base(u,v)-0.5)*0.16+(r>0.5?0.045:-0.045); },
    /* 7 track: ruts along the way */
    function(u,v){ var rut=(Math.abs(v-0.36)<0.03||Math.abs(v-0.64)<0.03)?-0.11:0;
      return 0.88+(base(u,v)-0.5)*0.18+rut; },
    /* 8 plough: deep furrows */
    function(u,v){ var w=warp(u,v,0.03,4.4);
      var f=0.5+0.5*Math.sin((w[0]*14+w[1]*2.0)*Math.PI*2);
      return 0.84+(base(w[0],w[1])-0.5)*0.18+(f-0.5)*0.16; },
    /* 9 pasture: soft tussock */
    function(u,v){ var w=warp(u,v,0.07,6.1); return 0.92+(base(w[0],w[1])-0.5)*0.20; },
    /* 10 winter sowing: faint drill rows */
    function(u,v){ var r=0.5+0.5*Math.sin((u*22+v*1.5)*Math.PI*2);
      return 0.88+(base(u,v)-0.5)*0.16+(r-0.5)*0.06; },
    /* 11 trodden ground */
    function(u,v){ var w=warp(u,v,0.10,2.9); return 0.86+(base(w[0],w[1])-0.5)*0.24; }
  ];
  return _pats;
}
var _atlas=null, _atlasCanvas=null;
var ATLAS_PHOTO={colour:false, normal:false};   /* 8G's prerequisite 1: the photographs painted into each atlas (the self-test's check of the mapping reads the atlas as repainted) */
/* Stage 8, implementation PR 8G's prerequisite 1 (the audit of 8F; docs/STAGE8_SPEC.md section 19.1): the atlases are uploaded as painted, rows
   from the canvas's top (flipY false), so that the shader's cell k, (k mod 4, floor(k/4)) with tuv's v from the texture's first row, is the
   canvas's cell k, and the pattern within it is painted's own way up: v = fract(vUv.y) is the canvas's row j = G + IN v of that cell. Until 8G
   three uploaded the canvases flipped (CanvasTexture's default), so the shader drew for cell k the canvas's cell (k mod 4, 2 - floor(k/4)),
   upside down: the open field, meadow, marsh and water wore the plough's, the pasture's, the winter sowing's and the trodden ground's grain and
   the other way round (2F's drawing, found in 8F: tools/stage8/atlas-8f.js). The cell painters, made once for the canvases and again, unchanged,
   by the self-test's check of the mapping (the procedural atlas as painted, without reading a canvas back) */
function paintAtlasCells(d,CW){
  var R=512, IN=480, G=16, pats=coverPatterns();
  for(var k=0;k<12;k++){ var cx=k%4, cy=Math.floor(k/4), fn=pats[k];
    for(var j=0;j<R;j++) for(var i=0;i<R;i++){
      var u=(i-G)/IN, v=(j-G)/IN;               /* 0..1 across the period */
      var g=fn(u,v);
      var val=Math.max(0,Math.min(255,g*255))|0;
      var o=((cy*R+j)*CW+(cx*R+i))*4;
      d[o]=val; d[o+1]=val; d[o+2]=val; d[o+3]=255;
    } }
}
function coverAtlas(){
  if(_atlas) return _atlas;
  var CW=2048, CH=1536;
  var c=document.createElement("canvas"); c.width=CW; c.height=CH;
  var x=c.getContext("2d"), img=x.createImageData(CW,CH), d=img.data;
  paintAtlasCells(d,CW);
  x.putImageData(img,0,0);
  _atlasCanvas=c;
  _atlas=new THREE.CanvasTexture(c);
  _atlas.flipY=false;   /* 8G's prerequisite 1: the rows as painted (above) */
  _atlas.wrapS=_atlas.wrapT=THREE.ClampToEdgeWrapping;
  _atlas.anisotropy=8;
  atlasLum(d,CW);   /* Stage 8, 8F: each cell's mean grey, for the near detail (from the pixels in hand: no readback of the canvas) */
  photoAtlas();
  return _atlas;
}
/* When the embedded photograph decodes, every land cell is repainted as the
   photograph tinted for its ground type, with the procedural pattern multiplied
   over it so furrows, ruts and vine rows survive. The texture object is the same,
   so the material simply updates. */
function photoAtlas(){
  if(typeof ASSETS==="undefined"||!ASSETS.grass) return;
  /* cell -> [source, r, g, b, pattern weight]. 8G's prerequisite 1: the water cell (3) given a photograph of its own, the mud the trodden
     ground's entry (11) paints, its tint set so that the class's mean tone is what 8F's flip showed for it (the trodden ground's cell, which
     every review since 2F saw at the streams, 8A's widths and 8F's stream tones among them, decisions 253 (b), 246 (a)); drawn correctly
     without one, its pale procedural ripple made the ground beside each stream read as a wide blue band (docs/STAGE8_SPEC.md section 19.1). A
     design value */
  var CELL={0:["grass",0.94,0.92,0.86,0.55], 1:["grass",1.00,1.00,0.92,0.35], 2:["grass",0.78,0.82,0.78,0.60], 3:["mud",0.86,0.84,0.80,0.50],
            4:["litter",0.72,0.70,0.64,0.50], 5:["mud",1.06,1.02,0.96,0.45], 6:["litter",0.96,0.94,0.86,0.60],
            7:["mud",0.98,0.94,0.88,0.65], 8:["litter",0.80,0.76,0.70,0.70], 9:["grass",0.96,1.02,0.88,0.40],
            10:["litter",0.86,0.86,0.76,0.55], 11:["mud",0.92,0.90,0.86,0.50]};
  var srcs={}, pending=3;
  ["grass","mud","litter"].forEach(function(n){
    var im=new Image();
    im.onload=function(){ srcs[n]=im; if(--pending===0) paint(); };
    im.src=ASSETS[n].diff;
  });
  function tileOf(img){
    var R=512, IN=480, G=16, t=document.createElement("canvas"); t.width=t.height=R;
    var tx=t.getContext("2d");
    for(var oy=-1;oy<=1;oy++) for(var ox=-1;ox<=1;ox++) tx.drawImage(img, G+ox*IN, G+oy*IN, IN, IN);
    return tx.getImageData(0,0,R,R).data;
  }
  function paint(){
    var c=_atlasCanvas, x=c.getContext("2d"), R=512;
    var pattern=x.getImageData(0,0,c.width,c.height), d=pattern.data;
    var tiles={grass:tileOf(srcs.grass), mud:tileOf(srcs.mud), litter:tileOf(srcs.litter)};
    Object.keys(CELL).forEach(function(kk){
      var k=+kk, t=CELL[kk], photo=tiles[t[0]];
      var cx=(k%4)*R, cy=Math.floor(k/4)*R;
      for(var j=0;j<R;j++) for(var i=0;i<R;i++){
        var o=((cy+j)*c.width+(cx+i))*4, p=(j*R+i)*4;
        var proc=d[o]/255, mix=1+(proc-0.86)*t[4]*2.2;
        d[o]  =Math.max(0,Math.min(255,photo[p]  *t[1]*mix));
        d[o+1]=Math.max(0,Math.min(255,photo[p+1]*t[2]*mix));
        d[o+2]=Math.max(0,Math.min(255,photo[p+2]*t[3]*mix));
      }
    });
    x.putImageData(pattern,0,0);
    _atlas.needsUpdate=true; ATLAS_PHOTO.colour=true;
    atlasLum(d,c.width);   /* Stage 8, 8F: the means again, of the photographs (the pixels just painted) */
    if(typeof requestRender==="function") requestRender(2);
    photoNormal();
  }
}
function photoNormal(){
  if(!_nrmAtlas||!ASSETS.grass) return;
  var SRC={0:"grass",1:"grass",2:"grass",3:"mud",4:"litter",5:"mud",6:"litter",7:"mud",8:"litter",9:"grass",10:"litter",11:"mud"};   /* 3: 8G's prerequisite 1 (photoAtlas) */
  var KEEP={0:0.55,6:0.5,7:0.45,8:0.4,10:0.5};      /* how much of the procedural furrow/rut normal survives */
  var srcs={}, pending=3;
  ["grass","mud","litter"].forEach(function(n){
    var im=new Image();
    im.onload=function(){ srcs[n]=im; if(--pending===0) paint(); };
    im.src=ASSETS[n].nor;
  });
  function paint(){
    var c=_nrmAtlas.image, x=c.getContext("2d"), R=512, IN=480, G=16;
    var base=x.getImageData(0,0,c.width,c.height), d=base.data;
    var tiles={};
    ["grass","mud","litter"].forEach(function(n){
      var t=document.createElement("canvas"); t.width=t.height=R; var tx=t.getContext("2d");
      for(var oy=-1;oy<=1;oy++) for(var ox=-1;ox<=1;ox++) tx.drawImage(srcs[n], G+ox*IN, G+oy*IN, IN, IN);
      tiles[n]=tx.getImageData(0,0,R,R).data;
    });
    /* 8G's prerequisite 1: the photographs' normals are OpenGL's, their green toward the image's top (each a gradient field that way: its curl
       a fifth of what the other way leaves, tools/stage8/atlas-8g.js), the procedural atlas's toward its foot, as coverNormalAtlas paints it; the
       atlas uploaded as painted, the shader's v (three's tangent B, where vUv.y grows) runs down the canvas, so the photographs' green is
       turned over as they are blended in, and the two conventions are one */
    Object.keys(SRC).forEach(function(kk){
      var k=+kk, ph=tiles[SRC[kk]], w=1-(KEEP[kk]||0.25);
      var cx=(k%4)*R, cy=Math.floor(k/4)*R;
      for(var j=0;j<R;j++) for(var i=0;i<R;i++){
        var o=((cy+j)*c.width+(cx+i))*4, p=(j*R+i)*4;
        d[o]  =Math.round(d[o]  *(1-w)+ph[p]  *w);
        d[o+1]=Math.round(d[o+1]*(1-w)+(255-ph[p+1])*w);
      }
    });
    x.putImageData(base,0,0);
    _nrmAtlas.needsUpdate=true; ATLAS_PHOTO.normal=true;
    if(typeof requestRender==="function") requestRender(2);
  }
}
/* the same eight patterns, differentiated into a tangent-space normal map so
   the ground catches the low winter light instead of reading as tinted paper */
var _nrmAtlas=null;
/* the normals' painter (8G's prerequisite 1: made again, unchanged, by the self-test's check of the mapping): each cell's pattern
   differentiated along the canvas's rows and down its columns, so its green is the normal's part toward the canvas's foot, the way the
   shader's v runs with the atlas uploaded as painted (coverAtlas) */
function paintNormalCells(d,CW){
  var R=512, IN=480, G=16, pats=coverPatterns(), STR=[2.6,1.5,2.2,0.8,3.2,2.4,2.0,2.2,3.0,1.4,1.8,2.4];
  for(var k=0;k<12;k++){
    var cx=k%4, cy=Math.floor(k/4), fn=pats[k], s=STR[k];
    for(var j=0;j<R;j++) for(var i=0;i<R;i++){
      var u=(i-G)/IN, v=(j-G)/IN, e=1/IN;
      var hL=fn(u-e,v), hR=fn(u+e,v), hD=fn(u,v-e), hU=fn(u,v+e);
      var nx=-(hR-hL)*s, ny=-(hU-hD)*s, nz=1.0;
      var L=Math.sqrt(nx*nx+ny*ny+nz*nz); nx/=L; ny/=L; nz/=L;
      var o=((cy*R+j)*CW+(cx*R+i))*4;
      d[o]=(nx*0.5+0.5)*255|0; d[o+1]=(ny*0.5+0.5)*255|0; d[o+2]=(nz*0.5+0.5)*255|0; d[o+3]=255;
    }
  }
}
function coverNormalAtlas(){
  if(_nrmAtlas) return _nrmAtlas;
  var CW=2048, CH=1536;
  var c=document.createElement("canvas"); c.width=CW; c.height=CH;
  var x=c.getContext("2d"), img=x.createImageData(CW,CH), d=img.data;
  paintNormalCells(d,CW);
  x.putImageData(img,0,0);
  _nrmAtlas=new THREE.CanvasTexture(c);
  _nrmAtlas.flipY=false;   /* 8G's prerequisite 1: the rows as painted, as the colour atlas (coverAtlas) */
  _nrmAtlas.wrapS=_nrmAtlas.wrapT=THREE.ClampToEdgeWrapping;
  _nrmAtlas.anisotropy=8;
  return _nrmAtlas;
}

/* ---- the ground shader (Stage 2F; decision 28) ----
   The standard material, with the ground's own colour: each drawn point is classified by coverClass's rule (the same tests,
   in the same order, on the same rasters: gClass below), then coloured as the palette colours that class (the colour of
   the class in COVER_COL, the elevation tint, the field pattern, the damp and trodden ground, the hollows' occlusion, the
   frost and the hillshade: makePalette before 2F). Since Stage 4B the landscape carries no baked hillshade (every point is
   coloured as the flat ground, 0.994): it is lit by the computed sun, its altitude corrected to the display factor (app.js
   applyLight), and a baked light from the north-west was a second light that contradicted it (docs/STAGE4_SPEC.md A.5; until
   4B it was kept narrow, 0.70-1.12, Stage 0's temporary correction). The paper map is not sun-lit and keeps its full
   cartographic hillshade (0.66-1.12). The map
   and the normal map sample the atlas cell of that class. uMode:
   0 the going layer (each triangle's colour and cell, as before 2F), 1 the natural ground, 2 the paper map. The pond radii
   below are coverClass's own; the self-test renders the classes (uDebug) and checks them against drawnCover and coverClass.
   The atlas is sampled with the gradients of the continuous texture coordinate, so neither a cell's wrap nor a class edge
   draws a seam of the atlas's smallest mip. */
var GROUND_VERT_HEAD="\nattribute float cover;\nvarying float vCover;\nattribute vec4 gnd;\nvarying vec4 vGnd;\nvarying vec2 vWxz;";
var GROUND_FRAG_HEAD=[
  "varying float vCover; varying vec4 vGnd; varying vec2 vWxz;",
  "uniform sampler2D uCovA; uniform sampler2D uCovB; uniform sampler2D uMl; uniform sampler2D uField; uniform sampler2D uVS;",
  "uniform vec4 uCovG; uniform vec2 uCovN; uniform vec4 uMlG; uniform vec2 uMlN; uniform vec4 uVSG; uniform vec2 uVSN; uniform vec4 uFieldG;",
  "uniform vec4 uCastle; uniform vec3 uPal[8]; uniform float uMode; uniform float uVSOn; uniform float uDebug; uniform float uDebugCell;",
  "uniform vec4 uDetail; uniform vec2 uDetailR; uniform vec2 uDetailC; uniform float uCellLum[12];",   /* Stage 8, 8F: the near detail (GDETAIL) */
  /* COVER_ML, four nodes along x to a texel (uMlT its size in texels): nodes i0 to i0+3 of row j, and coverMlAt */
  "uniform vec2 uMlT;",
  "vec4 gMlRow(float i0,float j){ float I=floor(i0/4.0), c=i0-4.0*I; vec2 r=(vec2(I,j)+0.5)/uMlT;",
  "  vec4 a=texture2D(uMl,r), b=texture2D(uMl,r+vec2(1.0/uMlT.x,0.0)); return c<0.5?a:c<1.5?vec4(a.yzw,b.x):c<2.5?vec4(a.zw,b.xy):vec4(a.w,b.xyz); }",
  "vec4 gCR(float t){ float t2=t*t, t3=t2*t; return 0.5*vec4(-t3+2.0*t2-t,3.0*t3-5.0*t2+2.0,-3.0*t3+4.0*t2+t,t3-t2); }",
  "float gMl(vec2 p){ vec2 f=(p-uMlG.xy)/uMlG.zw, i=clamp(floor(f),vec2(1.0),uMlN-3.0); vec4 wx=gCR(clamp(f.x-i.x,0.0,1.0)), wz=gCR(clamp(f.y-i.y,0.0,1.0));",
  "  return wz.x*dot(wx,gMlRow(i.x-1.0,i.y-1.0))+wz.y*dot(wx,gMlRow(i.x-1.0,i.y))+wz.z*dot(wx,gMlRow(i.x-1.0,i.y+1.0))+wz.w*dot(wx,gMlRow(i.x-1.0,i.y+2.0)); }",
  /* covAt: bilinear between the four raster nodes around the point, clamped at the edge */
  "vec4 gBil(sampler2D t,vec2 n,vec4 g,vec2 p){ vec2 f=(p-g.xy)/g.zw, i=clamp(floor(f),vec2(0.0),n-2.0), u=clamp(f-i,0.0,1.0), c=(i+0.5)/n, d=1.0/n;",
  "  return mix(mix(texture2D(t,c),texture2D(t,c+vec2(d.x,0.0)),u.x),mix(texture2D(t,c+vec2(0.0,d.y)),texture2D(t,c+d),u.x),u.y); }",
  /* coverClass: A = water, marsh, wood, village; B = road, vineyard, the woods traced from a period map (8J); ml the local relief */
  "float gClass(vec2 p,float ml,vec4 A,vec4 B){",
  "  if(B.w>0.5) return 3.0;",   /* B.w: the three meres, covPond (MERE) */
  "  if(B.z>0.5) return 4.0;",
  "  if(length((p-uCastle.xy)/uCastle.zw)<1.0) return 5.0;",   /* WP-04b (CL-GEO-11): the castle's own ground, as coverClass */
  "  if(A.x>0.55&&ml< -2.6) return 3.0;",
  "  if(A.w>0.55) return 5.0;",   /* WP-04b (CL-GEO-05): the village before the marsh, as coverClass */
  "  if(A.y>0.45&&ml<0.4) return 2.0;",
  "  if(A.z>0.5) return 4.0;",
  "  if(B.x>0.6) return 7.0;",
  "  if(B.y>0.55) return 6.0;",
  "  if(ml< -1.2||A.x>0.35) return 1.0;",
  "  return 0.0; }",
  "vec3 gPalOf(float c){ return c<0.5?uPal[0]:c<1.5?uPal[1]:c<2.5?uPal[2]:c<3.5?uPal[3]:c<4.5?uPal[4]:c<5.5?uPal[5]:c<6.5?uPal[6]:uPal[7]; }",
  "vec3 gLin(vec3 c){ return mix(c*0.0773993808,pow(max(c*0.9478672986+0.0521327014,vec3(0.0)),vec3(2.4)),step(vec3(0.04045),c)); }"
].join("\n");
var GROUND_FRAG_ATLAS=[
  "#ifdef USE_UV",
  "vec4 gAtlas(sampler2D t,vec2 uv){",
  "#if __VERSION__ >= 300",
  "  vec2 k=vec2(0.234375,0.3125); return textureGrad(t,uv,dFdx(vUv)*k,dFdy(vUv)*k);",
  "#else",
  "  return texture2D(t,uv);",
  "#endif",
  "}",
  "#endif"
].join("\n");
/* Stage 8, 8F: the near detail (GDETAIL), the texel scaled by a finer sample of its own cell, near the eye, on the natural ground only (WebGL 2's
   textureGrad: its own gradients, so no mip seam at a tile's wrap). 8G's prerequisite 2 (docs/STAGE8_SPEC.md section 19.2): the gradients are
   taken where every fragment of a draw takes the same way (the test of uniforms alone), before the fade's test, which differs from fragment to
   fragment and between the fragments of one quad at the fade's far edge, where a derivative taken inside it is undefined (8F took them there);
   the texture is still sampled only where the fade is on, through textureGrad with those gradients */
var GROUND_FRAG_DETAIL=[
  "  vec3 gDbgD=vec3(0.0);",   /* 8G's prerequisite 1: the detail's own sample, whatever the eye's distance, for the self-test (uDebug 5) */
  "#if __VERSION__ >= 300",
  "  if(uMode>0.5&&uMode<1.5&&(uDetail.x>0.0||uDebug>4.5)){",
  "    vec2 gDu=mat2(uDetailR.x,uDetailR.y,-uDetailR.y,uDetailR.x)*vUv*uDetail.w, gDk=vec2(0.234375,0.3125), gDgx=dFdx(gDu)*gDk, gDgy=dFdy(gDu)*gDk;",
  "    float gDf=uDetail.x*(1.0-smoothstep(uDetail.y,uDetail.z,length(vViewPosition)));",
  "    if(gDf>0.002||uDebug>4.5){",
  "      vec2 gDt=vec2(fract(gDu.x)*0.234375+0.0078125+ci*0.25, fract(gDu.y)*0.3125+0.0104167+cj*0.3333333);",
  "      vec3 gDc=mapTexelToLinear(textureGrad(map,gDt,gDgx,gDgy)).rgb;",
  "      if(uDebug>4.5) gDbgD=gDc; else {",
  "      float gDl=dot(gDc,vec3(0.2126,0.7152,0.0722))/max(uCellLum[int(gCell+0.5)],0.001);",
  "      texelColor.rgb*=mix(1.0,clamp(gDl,uDetailC.x,uDetailC.y),gDf); } } }",
  "#endif",""].join("\n");
var GROUND_FRAG_MAIN=[
  "float gCls=vCover, gCrop=0.0; vec3 gCol=vec3(1.0);",
  "if(uMode>0.5){",
  "  vec4 A=gBil(uCovA,uCovN,uCovG,vWxz), B=gBil(uCovB,uCovN,uCovG,vWxz);",
  "  gCls=gClass(vWxz,gMl(vWxz),A,B);",
  /* the field pattern (fieldStrip): the strip's tint and the block's crop; the baulks and headlands drawn here, averaged where
     they are finer than a pixel */
  "  float su=vGnd.z/5.2, sv=vGnd.w/30.0;",
  "  vec2 sb=clamp(floor(vec2(su,sv))+uFieldG.xy,vec2(0.0),uFieldG.zw-1.0);",
  "  vec4 F=texture2D(uField,(sb+0.5)/uFieldG.zw);",
  "  float t=F.x, curv=vGnd.y; gCrop=F.y;",
  "  t*=mix(abs(fract(su)-0.5)>0.46?0.965:1.0,1.0-0.08*0.035,smoothstep(0.02,0.08,fwidth(su)));",
  "  t*=mix(abs(fract(sv)-0.5)>0.475?0.90:1.0,1.0-0.05*0.10,smoothstep(0.02,0.08,fwidth(sv)));",
  "  t*=1.0-clamp(curv*0.10,-0.05,0.06);",
  "  t*=1.0-min(0.35,A.x)*0.30;",
  "  if(A.w>0.15&&A.w<0.55) t*=1.04;",
  "  float ao=clamp(1.0-curv*0.40,0.62,1.10), e=vGnd.x, paper=step(1.5,uMode);",
  "  vec3 bc=gPalOf(gCls);",
  "  bc*=paper>0.5?("+glslV3(LAND_COL.glsl.elev.paper[0])+"+"+glslV3(LAND_COL.glsl.elev.paper[1])+"*e):("+glslV3(LAND_COL.glsl.elev.land[0])+"+"+glslV3(LAND_COL.glsl.elev.land[1])+"*e);",
  "  if(gCls!=3.0&&gCls!=4.0){ bc*=t;",
  "    if(gCls==0.0) bc*=gCrop==1.0?"+glslV3(LAND_COL.glsl.crop[0])+":gCrop==2.0?"+glslV3(LAND_COL.glsl.crop[1])+":gCrop==3.0?"+glslV3(LAND_COL.glsl.crop[2])+":vec3(1.0); }",
  "  float hollow=max(0.0,0.94-ao)*2.4, sh=vColor.r;",
  "  if(paper<0.5&&gCls!=3.0){ float frost=min(0.30,vColor.g*0.26+hollow*0.22+(gCls==1.0?0.08:0.0)+(gCls==2.0?0.06:0.0));",
  "    if(frost>0.01) bc+=("+glslV3(LAND_COL.glsl.frost)+"-bc)*frost; }",
  "  float shL=paper>0.5?sh:0.70;",   /* Stage 4B: the landscape carries no baked hillshade, every point the flat ground's (0.70) */
  "  bc*=(paper>0.5?(0.66+0.46*shL):(0.70+0.42*shL))*ao;",
  "  if(paper<0.5){ float wc=(shL-0.55)*0.07; bc.r*=1.0+wc; bc.b*=1.0-wc; }",
  "  gCol=clamp(gLin(bc),0.0,1.0);",
  "  if(uVSOn>0.5){ vec2 q=floor((vWxz-uVSG.xy)/uVSG.zw+0.5); float vis=0.0;",   /* sampleVS: the nearest node of the analysis grid */
  "    if(q.x>=0.0&&q.y>=0.0&&q.x<uVSN.x&&q.y<uVSN.y) vis=texture2D(uVS,(q+0.5)/uVSN).x;",
  "    gCol=vis>0.75?gCol*"+glslV3(LAND_COL.glsl.vs[0][0])+"+"+glslV3(LAND_COL.glsl.vs[0][1])+":vis>0.25?gCol*"+glslV3(LAND_COL.glsl.vs[1][0])+"+"+glslV3(LAND_COL.glsl.vs[1][1])+":gCol*"+glslV3(LAND_COL.glsl.vs[2][0])+"+"+glslV3(LAND_COL.glsl.vs[2][1])+"; }",   /* Stage 5E: in sight, in sight under the fog, out of sight */
  "}",
  /* 8G's prerequisite 1: the self-test's check of the atlas's mapping draws one cell over the whole ground (uDebug 2 to 4, uDebugCell) */
  "float gCell=uDebug>1.5?uDebugCell:(uMode>0.5?(gCls==0.0?(gCrop==1.0?8.0:gCrop==2.0?9.0:gCrop==3.0?10.0:0.0):gCls):vCover);",
  "float ci=mod(gCell,4.0), cj=floor(gCell/4.0);",
  "#ifdef USE_UV",
  "vec2 tuv=vec2(fract(vUv.x)*0.234375+0.0078125+ci*0.25, fract(vUv.y)*0.3125+0.0104167+cj*0.3333333);",
  "#endif",
  "vec4 diffuseColor = vec4( diffuse, opacity );"
].join("\n");
/* Stage 8, implementation PR 8F (decision 247 (a): "a finer near-ground detail layer"; docs/STAGE8_SPEC.md sections 7.4 and 18): near the eye
   the ground's texture is given a second, finer sample of its own cell of the atlas (each class its own texture, so no new class and no new
   colour: the sample's grey over the cell's mean grey scales the texel, clamped, so the class's tone is kept on average), turned and scaled so
   that its tiles fall neither on the coarse sample's nor on the grid's; full to `near` units from the eye, fading to nothing at `far`; in world
   co-ordinates (anchored: it does not swim as the eye moves). Only the landscape's natural ground (uMode 1): not the paper map, not the going
   layer, not the apron. Not on a low tier (lowTier, decision 236: the phone's frame kept as P5 measured it; groundDetail). The classes, the
   frost, the strips and the hollows are the shader's as before (they colour gCol, not the texel). Every value a design value */
var GDETAIL={amount:0.55, near:14, far:60, k:7.3, rot:0.61, lo:0.62, hi:1.38, lum:[0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5]};
/* each shader cell's mean grey (linear, as the shader reads the texel), over its period, by the shader's own cell index (gCell): the shader's
   row cj (tuv's v from the texture's first row) is the canvas's row cj since 8G's prerequisite 1 uploads the atlas as painted (flipY false),
   and was the canvas's row 2-cj while three uploaded it flipped (its default, 8F's build): the flip is read from the texture, so the means
   follow the upload either way; made again when the photographs repaint the atlas, from the pixels the painter holds (d, the canvas's width
   W: a readback of the canvas would be one more than the photographs' own, and Chrome warns of repeated readbacks) */
function atlasLum(d,W){
  var R=512, IN=480, G=16, srgb=_atlas&&_atlas.encoding===THREE.sRGBEncoding, flip=!(_atlas&&_atlas.flipY===false);
  var lin1=function(v){ v/=255; return srgb?(v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4)):v; };
  for(var k=0;k<12;k++){ var cx=(k%4)*R, cy=(flip?2-Math.floor(k/4):Math.floor(k/4))*R, sum=0, n=0;
    for(var j=G;j<G+IN;j+=4) for(var i=G;i<G+IN;i+=4){ var o=((cy+j)*W+(cx+i))*4; sum+=0.2126*lin1(d[o])+0.7152*lin1(d[o+1])+0.0722*lin1(d[o+2]); n++; }
    GDETAIL.lum[k]=Math.max(1e-3,sum/n); }
  if(typeof requestRender==="function") requestRender(2);
}
/* the detail on or off (app.js: off under lowTier) */
function groundDetail(on){ if(groundMesh&&groundMesh.material.userData.U) groundMesh.material.userData.U.uDetail.value.x=on?GDETAIL.amount:0; }
/* the data the shader reads, made once: the eight cover rasters (as covAt reads them; covWoodP in B.z since 8J, covPond in B.w since January 2027), the local relief (COVER_ML), the
   field-strip table, and the viewshed (refreshed when one is drawn) */
var _gTex=null;
function groundTextures(){
  if(_gTex) return _gTex;
  function tex(d,w,h,type){ var t=new THREE.DataTexture(d,w,h,THREE.RGBAFormat,type);
    t.magFilter=t.minFilter=THREE.NearestFilter; t.generateMipmaps=false; t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping; t.needsUpdate=true; return t; }
  var n=COV_NX*COV_NZ, A=new Float32Array(n*4), B=new Float32Array(n*4), k;
  for(k=0;k<n;k++){ A[k*4]=covWater[k]; A[k*4+1]=covMarsh[k]; A[k*4+2]=covWood[k]; A[k*4+3]=covVill[k]; B[k*4]=covRoad[k]; B[k*4+1]=covVine[k]; B[k*4+2]=covWoodP[k]; B[k*4+3]=covPond[k]; }
  var M=COVER_ML, MT=Math.ceil(M.nx/4), ml=new Float32Array(MT*M.nz*4);
  for(var j=0;j<M.nz;j++) for(var i=0;i<M.nx;i++) ml[(j*MT)*4+i]=M.a[j*M.nx+i];   /* texel (i/4, j), channel i%4 */
  var FX=128, FZ=32, fd=new Float32Array(FX*FZ*4);
  for(var b=0;b<FZ;b++) for(var s=0;s<FX;s++){ var fs=fieldStrip(s-64,b-16); k=(b*FX+s)*4; fd[k]=fs[0]; fd[k+1]=fs[1]; }
  _gTex={a:tex(A,COV_NX,COV_NZ,THREE.FloatType), b:tex(B,COV_NX,COV_NZ,THREE.FloatType), ml:tex(ml,MT,M.nz,THREE.FloatType),
    field:tex(fd,FX,FZ,THREE.FloatType), vs:tex(new Uint8Array(G_NX*G_NZ*4),G_NX,G_NZ,THREE.UnsignedByteType)};
  return _gTex;
}
function viewshedTexture(){
  var t=groundTextures().vs, d=t.image.data;
  for(var i=0;i<vsMask.length;i++) d[i*4]=vsMask[i]===2?128:(vsMask[i]?255:0);   /* Stage 5E: 2, in sight but under the valley fog's top */
  t.needsUpdate=true;
}
var _gPal={};
function groundPal(kind){ return _gPal[kind]||(_gPal[kind]=COVER_COL[kind].map(function(h){ var c=new THREE.Color(h); return new THREE.Vector3(c.r,c.g,c.b); })); }
function groundUniforms(){
  var T=groundTextures(), M=COVER_ML;
  return {uCovA:{value:T.a}, uCovB:{value:T.b}, uCovN:{value:new THREE.Vector2(COV_NX,COV_NZ)}, uCovG:{value:new THREE.Vector4(COV_X0,COV_Z0,COV_DX,COV_DZ)},
    uMl:{value:T.ml}, uMlN:{value:new THREE.Vector2(M.nx,M.nz)}, uMlT:{value:new THREE.Vector2(Math.ceil(M.nx/4),M.nz)}, uMlG:{value:new THREE.Vector4(M.x0,M.z0,M.step,M.step)},
    uField:{value:T.field}, uFieldG:{value:new THREE.Vector4(64,16,128,32)},
    uVS:{value:T.vs}, uVSN:{value:new THREE.Vector2(G_NX,G_NZ)}, uVSG:{value:new THREE.Vector4(G_X0,G_Z0,G_DX,G_DZ)},
    uCastle:{value:(function(){ var w=W(CASTLE_GROUND.c[0],CASTLE_GROUND.c[1]); return new THREE.Vector4(w[0],w[1],CASTLE_GROUND.rx,CASTLE_GROUND.rz); })()},   /* WP-04b (CL-GEO-11) */
    uPal:{value:groundPal("natural")}, uMode:{value:1}, uVSOn:{value:0}, uDebug:{value:0}, uDebugCell:{value:0},
    uDetail:{value:new THREE.Vector4(GDETAIL.amount,GDETAIL.near,GDETAIL.far,GDETAIL.k)}, uDetailR:{value:new THREE.Vector2(Math.cos(GDETAIL.rot),Math.sin(GDETAIL.rot))},
    uDetailC:{value:new THREE.Vector2(GDETAIL.lo,GDETAIL.hi)}, uCellLum:{value:GDETAIL.lum}};
}
function atlasShader(mat){
  var U=groundUniforms(); mat.userData.U=U;
  mat.onBeforeCompile=function(sh){
    Object.keys(U).forEach(function(k){ sh.uniforms[k]=U[k]; });
    if(typeof atmoUniforms==="function") atmoUniforms(sh);   /* Stage 4C: the atmosphere's uniforms (app.js) */
    sh.vertexShader=sh.vertexShader
      .replace("#include <common>","#include <common>"+GROUND_VERT_HEAD)
      .replace("#include <uv_vertex>","#include <uv_vertex>\nvCover=cover; vGnd=gnd; vWxz=(modelMatrix*vec4(position,1.0)).xz;");
    sh.fragmentShader=sh.fragmentShader
      .replace("#include <common>","#include <common>\n"+GROUND_FRAG_HEAD)
      .replace("void main() {",GROUND_FRAG_ATLAS+"\nvoid main() {")
      .replace("vec4 diffuseColor = vec4( diffuse, opacity );",GROUND_FRAG_MAIN)
      .replace("#include <map_fragment>",
        "#ifdef USE_MAP\n"+
        "  vec4 texelColor=gAtlas(map,tuv);\n"+
        "  vec4 gDbgT=texelColor;\n"+   /* 8G's prerequisite 1: the atlas's texel as sampled, for uDebug 2 */
        "  texelColor=mapTexelToLinear(texelColor);\n"+
        GROUND_FRAG_DETAIL+
        "  diffuseColor*=texelColor;\n"+
        "#endif")
      .replace("#include <color_fragment>",
        "#if defined( USE_COLOR )\n  diffuseColor.rgb*=(uMode>0.5?gCol:vColor);\n#endif")
      .replace("#include <normal_fragment_maps>",
        "#ifdef USE_NORMALMAP\n"+
        "  vec3 gDbgN=gAtlas(normalMap,tuv).xyz;\n"+   /* the normal atlas's texel as sampled, for uDebug 3 */
        "  vec3 mapN=gDbgN*2.0-1.0;\n"+
        "  mapN.xy*=normalScale;\n"+
        "  normal=perturbNormal2Arb(-vViewPosition,normal,mapN,faceDirection);\n"+
        "#endif")
      /* the self-test's outputs (uDebug): 1 the class, the crop and the mode (2F's cover checks); 8G's prerequisite 1, with the cell forced
         (uDebugCell), 2 the colour atlas's texel, 3 the normal atlas's, 4 the shading normal in world space (the tangent frame applied), 5 the
         near detail's own sample of its cell (GROUND_FRAG_DETAIL, at any distance) */
      .replace("#include <dithering_fragment>","#include <dithering_fragment>\n  if(uDebug>0.5&&uDebug<1.5) gl_FragColor=vec4(gCls/255.0,gCrop/255.0,uMode/255.0,1.0);\n"+
        "#ifdef USE_MAP\n  if(uDebug>1.5&&uDebug<2.5) gl_FragColor=vec4(gDbgT.rgb,1.0);\n  if(uDebug>4.5) gl_FragColor=vec4(gDbgD,1.0);\n#endif\n"+
        "#ifdef USE_NORMALMAP\n  if(uDebug>2.5&&uDebug<3.5) gl_FragColor=vec4(gDbgN,1.0);\n  if(uDebug>3.5&&uDebug<4.5) gl_FragColor=vec4(inverseTransformDirection(normal,viewMatrix)*0.5+0.5,1.0);\n#endif");
  };
  return mat;
}

function sampleVS(x,z){
  var i=Math.round((x-G_X0)/G_DX), j=Math.round((z-G_Z0)/G_DZ);
  if(i<0||j<0||i>=G_NX||j>=G_NZ) return 0;
  return vsMask[j*G_NX+i];
}
/* What an observer can see of the ground. The eye height is real metres through
   the vertical scale (default: a mounted observer, 3 m); the relief's uniform
   exaggeration does not change what is visible, but an eye height typed in world
   units would put the observer on a tower. */
function computeViewshed(mapPt,eyeM){
  var w=W(mapPt[0],mapPt[1]);
  var oi=Math.round((w[0]-G_X0)/G_DX), oj=Math.round((w[1]-G_Z0)/G_DZ);
  oi=Math.max(0,Math.min(G_NX-1,oi)); oj=Math.max(0,Math.min(G_NZ-1,oj));
  var oh=gridH[oj*G_NX+oi]+GEOREF.unitsFromM(eyeM||3.0);
  vsMask=new Uint8Array(G_NX*G_NZ);
  vsOrigin=mapPt.slice();
  var RAYS=900, MAXR=170;
  for(var r=0;r<RAYS;r++){
    var a=r/RAYS*Math.PI*2, dx=Math.cos(a), dz=Math.sin(a), best=-1e9;
    for(var s=1;s<MAXR;s++){
      var x=w[0]+dx*s*1.2, z=w[1]+dz*s*1.2;
      var i=Math.round((x-G_X0)/G_DX), j=Math.round((z-G_Z0)/G_DZ);
      if(i<0||j<0||i>=G_NX||j>=G_NZ) break;
      var k=j*G_NX+i, ang=(gridH[k]-oh)/(s*1.2);
      if(ang>=best-0.0006){ vsMask[k]=1; if(ang>best) best=ang; }
    }
  }
  vsMask[oj*G_NX+oi]=1;
  applyGround();
}
function clearViewshed(){ vsMask=null; vsOrigin=null; applyGround(); }

/* Roads and streams (Stage 2F; decision 28): flat ribbons draped on the drawn ground, as the 2C overlays are. Every vertex
   stands at its lift above groundY, the ground mesh itself, not the analytic height between its vertices; the vertices are
   RIBBON_STEP (0.5 world units, 31 m) apart along the line and across it, so the ribbon follows the 81 m triangles instead of
   cutting through them (at 1 unit, 30 edge midpoints still dipped under the ground at 10.33x; at 0.5, none: drape-2f.js); and
   when the ground is redrawn (a display factor, the flat paper map) each vertex is draped again (drape).
   Stage 8, implementation PR 8A (decision 253): each ribbon keeps its centre line (c, x and z per vertex) and each vertex's offset across it
   per unit of half-width (n), and its base width (the width it was built with until 8A); drape lays it at the base width times RIBBON_W's
   factor for its group (the streams with their banks, the roads with their edges) and for the ground drawn (the flat paper map, or the
   landscape: both perspective presentations), so one mesh serves both. RIBBON_W's factors are DISPLAY CONVENTIONS, chosen for reading at the
   distances each presentation is seen from, and not measured widths of the streams or the roads (docs/STAGE8_SPEC.md section 13.2): half the
   widths they were built with, in both presentations, chosen against x1, x0.7 and x0.35 in matching views (tools/stage8/ribbon-widths.js; at
   x1 the roads were wider than the houses beside them at 4x and the banks a band across the paper map's close view, at x0.35 the streams
   threads at the Overview and on the whole paper map) */
var DRAPED=[], RIBBON_STEP=0.5;
var RIBBON_W={land:{stream:0.5, road:0.5}, paper:{stream:0.5, road:0.5}};
function ribbonWidth(D){ return D.base*RIBBON_W[DISPLAY.flat?"paper":"land"][D.group]; }
/* January 2027, the real ground: in the narrow northern valleys a brook's ribbon lies over a steep foot, and there some of its edges, straight between two points on the ground, cut under
   the fold between (62 edge midpoints of 257,000 at 4x, 710 at 10.33x). Each such edge gets a point at its middle, on the ground like every other, and both triangles on it are
   divided there; again until no edge dips, six times at most. Read on the ground mesh at its full height (the largest factor), where a dip is deepest: what clears it there clears it at
   every factor. A finer step everywhere would have needed 3.5 times the points and still left 180 */
function meshHeight(x,z){ var s=displayScale(); return s>0?groundY(x,z)/s:0; }
function ribbonSplit(C,N,idx,hw,lift){
  var c=Array.prototype.slice.call(C), n=Array.prototype.slice.call(N), H=[], i;
  function X(k){ return c[2*k]+n[2*k]*hw; } function Z(k){ return c[2*k+1]+n[2*k+1]*hw; }
  function h(k){ if(H[k]===undefined) H[k]=meshHeight(X(k),Z(k)); return H[k]; }
  for(var pass=0;pass<6&&displayScale()>0;pass++){ var mid={}, any=false, out=[];
    var at=function(a,b){ var key=a<b?a+"_"+b:b+"_"+a; if(mid[key]!==undefined) return mid[key];
      if(!(meshHeight((X(a)+X(b))/2,(Z(a)+Z(b))/2)+0.01>(h(a)+h(b))/2+lift)) return (mid[key]=-1);   /* divided only where it dips: on a ground with no heights, never */
      var k=c.length/2; c.push((c[2*a]+c[2*b])/2,(c[2*a+1]+c[2*b+1])/2); n.push((n[2*a]+n[2*b])/2,(n[2*a+1]+n[2*b+1])/2); any=true; return (mid[key]=k); };
    for(i=0;i<idx.length;i+=3){ var a=idx[i], b=idx[i+1], d=idx[i+2], p=at(a,b), q=at(b,d), r=at(d,a), m=(p>=0?1:0)+(q>=0?1:0)+(r>=0?1:0);
      if(!m){ out.push(a,b,d); continue; }
      if(m===3){ out.push(a,p,r,p,b,q,r,q,d,p,q,r); continue; }
      while(p<0||(m===2&&r>=0)){ var t=a; a=b; b=d; d=t; t=p; p=q; q=r; r=t; }   /* turned, the winding kept: the one point on (a,b), or the two on (a,b) and (b,d) */
      if(m===1) out.push(a,p,d,p,b,d); else out.push(a,p,d,p,b,q,p,q,d); }
    idx=out; if(!any) break; }
  return {c:new Float32Array(c),n:new Float32Array(n),idx:idx};
}
function ribbon(scene,pts,width,yoff,mat,store,kind,group,bank){
  pts=resample(pts,RIBBON_STEP);
  var wmax=width*Math.max(1,RIBBON_W.land[group],RIBBON_W.paper[group]), m=Math.max(1,Math.ceil(wmax/RIBBON_STEP)), nv=pts.length*(m+1);
  var C=new Float32Array(nv*2), N=new Float32Array(nv*2), idx=[], q=0;
  for(var i=0;i<pts.length;i++){
    var a=pts[Math.max(0,i-1)], b=pts[Math.min(pts.length-1,i+1)];
    var dx=b[0]-a[0], dz=b[1]-a[1], L=Math.sqrt(dx*dx+dz*dz)||1, nx=-dz/L, nz=dx/L;
    for(var k=0;k<=m;k++){ var f=-1+2*k/m; C[q]=pts[i][0]; C[q+1]=pts[i][1]; N[q]=nx*f; N[q+1]=nz*f; q+=2; }
  }
  /* Stage 8, implementation PR 8A (decision 253; docs/STAGE8_SPEC.md section 9.5): each triangle wound facing up (counter-clockwise seen from
     above: its normal, and so its light, up), and its materials draw both faces (buildWater, buildRoads). Until 8A the order was (o, p, o+1):
     every triangle faced down whatever the course's direction, and the front-sided materials let the renderer cull every road, bank and stream
     ribbon in every view, the paper map's too */
  /* January 2027: where a course bends sharper than the ribbon is wide (the Goldbach's own windings) the ribbon folds on the inside of the bend, and a folded
     triangle faces down and is lit from below, a black speck on the water. Each lies over ground its neighbours cover, so it is left out */
  var hw=width*RIBBON_W.land[group]/2, X=function(i){ return C[2*i]+N[2*i]*hw; }, Z=function(i){ return C[2*i+1]+N[2*i+1]*hw; }, tri=function(a,b,c){ if((Z(b)-Z(a))*(X(c)-X(a))-(X(b)-X(a))*(Z(c)-Z(a))>1e-9) idx.push(a,b,c); };
  for(var j=0;j<pts.length-1;j++) for(k=0;k<m;k++){ var o=j*(m+1)+k, p=o+m+1; tri(o,o+1,p); tri(o+1,p+1,p); }
  var R=ribbonSplit(C,N,idx,hw,yoff); C=R.c; N=R.n; idx=R.idx; nv=C.length/2;
  var g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(new Float32Array(nv*3),3));
  g.setIndex(idx);
  var mesh=new THREE.Mesh(g,mat); scene.add(mesh); if(store) store.push(mesh);
  mesh.userData.drape={lift:yoff,kind:kind,group:group,base:width,c:C,n:N,bank:!!bank,lat:pts.length*(m+1)};   /* lat: the lattice's vertices, row by row; after them those ribbonSplit added */
  drape(mesh);
  DRAPED.push(mesh);
  return mesh;
}
/* what a ribbon lies on: the drawn ground, and for a road on an embankment (ROADS' bank, the dam between the meres) a mere's ice where that is
   drawn above the ground (iceTop) */
function drapeBase(D,x,z){ var h=groundY(x,z); return D.bank?iceTop(h,x,z):h; }
function drape(o){
  var D=o.userData.drape, P=o.geometry.attributes.position, lift=D.lift, hw=ribbonWidth(D)/2, C=D.c, N=D.n;
  for(var i=0;i<P.count;i++){ var x=C[2*i]+N[2*i]*hw, z=C[2*i+1]+N[2*i+1]*hw; P.setXYZ(i,x,drapeBase(D,x,z)+lift,z); }
  P.needsUpdate=true; o.geometry.computeVertexNormals(); if(o.geometry.computeBoundingSphere) o.geometry.computeBoundingSphere();
}
function resample(pts,step){
  var out=[pts[0]];
  for(var i=0;i<pts.length-1;i++){
    var a=pts[i], b=pts[i+1], L=dist2(a[0],a[1],b[0],b[1]);
    var n=Math.max(1,Math.round(L/step));
    for(var k=1;k<=n;k++) out.push([a[0]+(b[0]-a[0])*k/n, a[1]+(b[1]-a[1])*k/n]);
  }
  return out;
}
/* a mere's level as drawn: its ice's own height above the sea (MERE), on the display ground; the flat paper map (Stage 2E): the water lies on the sheet, under the
   roads and streams. Until January 2027 a legacy level carried with the fitted relief, never above the lowest ground of an ellipse's edge */
function mereLevel(m){ return DISPLAY.flat?0.12:displayY(GEOREF.unitsFromM(m.lev-GEOREF.DATUM_M)); }
/* the final audits' Stage 6, WP-10 (CL-VIS-01): what stands on a mere stands on its ice. The ice is drawn as a flat disc at its mere's level
   (mereLevel), and the drawn ground under it lies up to 0.9 units below at 4x and 2.3 at 10.33x, so a figure seated on the drawn ground there was
   drawn sunk through the ice (Kienmayer's riders on their phase-1 via, Dokhturov's men and Buxhowden's camp in the ponds' phase): a visual claim of
   the drowning story the narrative keeps disputed. iceTop(h,x,z) is the height h (the drawn ground's at x,z) or, inside a mere's drawn disc where
   its ice lies above h, the ice's own level as drawn at the factor (its mesh's height); on the flat paper map h. Presentation only: no position,
   track or level changes; a figure's place is the model's, its seat the surface drawn there */
var MERE_ICE=[];   /* the meres' ice discs (buildWater), read live: rescaleWorld moves them */
function iceTop(h,x,z){
  if(DISPLAY.flat) return h;
  for(var i=0;i<MERE_ICE.length;i++){ var m=MERE_ICE[i];
    if(m.position.y>h&&mereSd(m.userData.mere,x,z)<0) return m.position.y; }
  return h;
}
/* the final audits' Stage 6, WP-10 (CL-VIS-02): inside a mere's drawn disc (its trunk or stem there), where no tree or bush stands on the ice */
function inMereDisc(x,z){
  for(var i=0;i<MERE_ICE.length;i++) if(mereSd(MERE_ICE[i].userData.mere,x,z)<0.3) return true;   /* 0.3: on a shore read from a table (mereSd), a foot of dry ground (19 m) to spare */
  return false;
}
/* Stage 4E (docs/STAGE4_SPEC.md sections F.1 and G.2; owner decision 79): the water's palette, one table. The meres are ice (the
   data: the Satschan mere "frozen on 2 December"; the phase-8 texts' guns firing "down on the ice"): smoother than before, taking
   the computed sun's sheen and the sky (the environment map), with a lighter rim where the shore ice meets the bank. Their
   outlines stay schematic (decision 27); no cracks, holes, snow or figures in the water. The banks and streams are unchanged. */
/* Stage 8, implementation PR 8F (decision 246 (a); docs/STAGE8_SPEC.md sections 5 and 18): the meres' ice and the streams by their material
   and light alone. Their outlines, their levels, the shore ice's ring and the streams' lines and widths are 4E's and 8A's, unchanged. On the
   landscape the ice is clearer, darker and glossier toward the middle (iceClear) and rimed toward the shore (iceFrost: "ce miroir, blanchi par
   les frimas", Segur 1877, t. II p. 473, a memoir, grade C: the one description of the ice's look read, section 5.2), its margin subdued toward the field's own tones so that it does not stand out
   as a bright plate's edge (the owner: "Tune the bright ice margins so they integrate with the surrounding terrain"), a broad variation of
   tone of low contrast (no line, crack, hole, open water or snow: docs/STAGE4_SPEC.md section F.1's rule as 4E built it), the sky reflected
   more at a grazing view over the clear ice; the shore ice a band feathered at both its edges (no hard ring), drawn after the ice (its render
   order) over the ice, which writes no depth (so the band never fights it for the pixel at a grazing view, and only the drawn ground hides
   it: the shore where 4E drew it). The streams still (nothing in them moves: no clock and no time is read, so an idle page
   draws no frame for them), darker and less blue (streamLand), their banks darker (bankLand), the sky reflected at a grazing view. Every value
   a design value. The paper map draws the water as before 8F (ice, stream, bank; waterPresentation) */
var WATER_COL={ice:0x4E5C66, iceRim:0x75838B, bank:0x4E5A4C, stream:0x587A8E,   /* the paper map's (and the landscape's until 8F) */
  iceClear:0x3E494F, iceFrost:0x5E6664, iceBand:0x494F4C, bankLand:0x454C40, streamLand:0x3E4A51};   /* the landscape's since 8F; iceBand 0x5A615E until January 2027, two thirds of its light since: the real
                              shore lies in the open, and the old band stood at 1.15 to 1.19 times the field beside it (the bound 1.10, decision 246 (a): the shore merges into the ground) */
var ICE={roughness:0.32, env:0.42, rim:0.86, rimLift:0.02,
  clear:0.20, rime:0.62,   /* since 8F: the landscape's roughness over the clear middle and the rimed margin */
  margin:[0.38,1.0],       /* the rimed margin, from 0.38 of the mere's radius to its shore (the disc's and the ring's own radius) */
  patch:0.11, fine:0.37,   /* the broad patches' and the rime's scales, in cycles per world unit (anchored to the ground: nothing moves) */
  tone:0.10,               /* the broad variation of tone, its whole span */
  dull:0.92,               /* January 2027: the roughness of the shore band and of the margin at its very shore, near the field's own: there the sun's sheen, not the ice's tone, made it stand out */
  shore:0.50,              /* January 2027: the rimed margin darker toward its very shore, from 0.75 of the way out, as the band over it (WATER_COL.iceBand) */
  sky:1.4,                 /* the sky's reflection added at a grazing view over the clear ice (its weight at the horizon) */
  band:[0.35,0.55]};       /* the shore band's opacity: up from its inner edge over 0.35 of its width, down to nothing at the shore from 0.55 */
/* the final audits' Stage 6, WP-10 (CL-VIS-05): rough 0.30 to 0.60. At 0.30 the low sun's specular glint saturated the streams toward white in the
   grazing and low-sun views, the brightest thing in the frame (the brook by Sokolnitz at 15:00, p99 luminance 244 against its field's 177; Saint-Hilaire's
   climb at 09:00, 240 against 209); the grazing sky term (sky) adds little (1 to 7 at p99), the post-processing about 20; at 0.60, the rimed ice's own
   roughness, 185 and 179 (tools/final-stage6/streams.js, docs/final-stage6-evidence/wp10/streams.json). A design value */
var STREAM={rough:0.60, env:0.40, tone:0.10, scale:1.3, sky:2.0};   /* since 8F: the landscape's streams (roughness, the environment's weight,
                                                                       a still variation of tone and its scale, the sky at a grazing view) */
/* the noise the water's tones read: a value noise over the world plane, three octaves; a hash with no sine (stable at mediump) */
var WATER_GLSL=["float wHash(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }",
  "float wNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(wHash(i),wHash(i+vec2(1.0,0.0)),f.x),mix(wHash(i+vec2(0.0,1.0)),wHash(i+vec2(1.0,1.0)),f.x),f.y); }",
  "float wFbm(vec2 p){ return 0.55*wNoise(p)+0.28*wNoise(p*2.1+3.7)+0.17*wNoise(p*4.3+9.1); }"].join("\n");
function glslF(v){ var t=String(v); return /[.e]/.test(t)?t:t+".0"; }
/* the meres' ice (the disc) and the shore ice (the band) on the landscape */
function iceHook(mat,band){
  var U={uIceA:{value:lin(WATER_COL.iceClear)}, uIceF:{value:lin(band?WATER_COL.iceBand:WATER_COL.iceFrost)}};
  mat.onBeforeCompile=function(sh){
    if(typeof atmoUniforms==="function") atmoUniforms(sh);   /* the atmosphere's uniforms (app.js), as every material gets them */
    sh.uniforms.uIceA=U.uIceA; sh.uniforms.uIceF=U.uIceF;
    sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vIceUv; varying vec3 vIceW;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\nvIceUv=uv; vIceW=(modelMatrix*vec4(transformed,1.0)).xyz;");
    sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec2 vIceUv; varying vec3 vIceW; uniform vec3 uIceA, uIceF;\n"+WATER_GLSL)
      .replace("#include <color_fragment>","#include <color_fragment>\n"+
        "float iR=length(vIceUv-0.5)*2.0, iP=wFbm(vIceW.xz*"+glslF(ICE.patch)+"), iM=1.0;\n"+
        (band?"float iT=clamp((iR-"+glslF(ICE.rim)+")/"+glslF(1-ICE.rim)+",0.0,1.0); diffuseColor.a*=smoothstep(0.0,"+glslF(ICE.band[0])+",iT)*(1.0-smoothstep("+glslF(ICE.band[1])+",1.0,iT));\n"
             :"iM=clamp(smoothstep("+glslF(ICE.margin[0])+","+glslF(ICE.margin[1])+",iR)+0.40*(iP-0.5)+0.18*(wFbm(vIceW.xz*"+glslF(ICE.fine)+"+7.0)-0.5),0.0,1.0);\n")+
        "diffuseColor.rgb=mix(uIceA,uIceF,iM)*("+glslF(1-ICE.tone/2)+"+"+glslF(ICE.tone)+"*iP);"+(band?"":"\ndiffuseColor.rgb*=1.0-"+glslF(ICE.shore)+"*smoothstep(0.75,1.0,iR);"))
      .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(mix("+glslF(ICE.clear)+","+glslF(ICE.rime)+",iM),"+glslF(ICE.dull)+","+(band?"1.0":"smoothstep(0.75,1.0,iR)")+");")
      .replace("#include <lights_fragment_maps>","#include <lights_fragment_maps>\n"+
        "{ float iG=1.0-max(normalize(cameraPosition-vIceW).y,0.0); radiance*=1.0+"+glslF(ICE.sky)+"*(1.0-iM)*iG*iG*iG*iG; }");
  };
  mat.customProgramCacheKey=function(){ return band?"ice8f-band":"ice8f"; };   /* its own program: never another material's */
  return mat;
}
/* the streams on the landscape: their tone still, the sky at a grazing view */
function streamHook(mat){
  mat.onBeforeCompile=function(sh){
    if(typeof atmoUniforms==="function") atmoUniforms(sh);
    sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vStW;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\nvStW=(modelMatrix*vec4(transformed,1.0)).xyz;");
    sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vStW;\n"+WATER_GLSL)
      .replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb*="+glslF(1-STREAM.tone/2)+"+"+glslF(STREAM.tone)+"*wFbm(vStW.xz*"+glslF(STREAM.scale)+");")
      .replace("#include <lights_fragment_maps>","#include <lights_fragment_maps>\n"+
        "{ float sG=1.0-max(normalize(cameraPosition-vStW).y,0.0); radiance*=1.0+"+glslF(STREAM.sky)+"*sG*sG*sG; }");
  };
  mat.customProgramCacheKey=function(){ return "stream8f"; };
  return mat;
}
/* A mere's ice, and its shore ice (band): since January 2027 two shapes each, one for the landscape and one for the flat paper map (layMere puts the right one in
   place). The landscape's: a net of MERE_NET units over the mere and one step past its shore, level on the ice; the vertices past the shore hang down under the
   lowest drawn ground round them, so that the ice goes into its bank and no edge of it can stand over the ground (the rule of docs/STAGE4_SPEC.md section F.1).
   So the drawn ground itself draws the shore. The paper map's: the shore's own line, islands cut out. uv carries how far in a point lies, 1 at the shore
   and 0 mereIn units in, for the ice's margin and the band (iceHook): MERE_IN, or in a narrower mere its deepest point's distance, so that each has its clear middle as the
   ellipses had (the Satschan mere, 6 units, had none at 10); the shore band is as wide on each, 1.4 units */
var MERE_NET=1.25, MERE_IN=10;
function mereIn(m){ var T=mereTable(m); if(!T.deep){ var lo=0; for(var i=0;i<T.a.length;i++) lo=Math.min(lo,T.a[i]); T.deep=-lo; } return Math.min(MERE_IN,T.deep); }
function mereGeometry(m,band){
  var T=mereTable(m), IN=band?MERE_IN:mereIn(m), s=MERE_NET, x0=T.x0+4-2*s, z0=T.z0+4-2*s, nx=Math.ceil((T.nx*T.s-8)/s)+5, nz=Math.ceil((T.nz*T.s-8)/s)+5, D=[], id={}, P=[], U=[], N=[], I=[], out=[], i, j;
  for(j=0;j<nz;j++) for(i=0;i<nx;i++) D.push(mereSd(m,x0+i*s,z0+j*s));
  function v(i,j){ var k=j*nx+i; if(id[k]!==undefined) return id[k]; var x=x0+i*s, z=z0+j*s, d=D[k], n=P.length/3;
    P.push(x-m.c[0],0,z-m.c[1]); N.push(0,1,0); U.push(0.5+0.5*Math.max(0,1+Math.min(d,IN)/IN),0.5); if(d>=0) out.push(n); return (id[k]=n); }
  var in1=-(1-ICE.rim)*IN-s;   /* the band's net: the cells its width reaches */
  function t(a,b,c){ var d=[D[a[1]*nx+a[0]],D[b[1]*nx+b[0]],D[c[1]*nx+c[0]]]; if(Math.min.apply(null,d)>=0||band&&Math.max.apply(null,d)<in1) return; I.push(v(a[0],a[1]),v(b[0],b[1]),v(c[0],c[1])); }
  for(j=0;j<nz-1;j++) for(i=0;i<nx-1;i++){ t([i,j],[i,j+1],[i+1,j]); t([i,j+1],[i+1,j+1],[i+1,j]); }
  var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3)); g.setAttribute("uv",new THREE.Float32BufferAttribute(U,2)); g.setIndex(I);
  g.userData={out:out}; return g;
}
function mereFlat(m){
  var V=function(l){ return l.map(function(q){ return new THREE.Vector2(q[0]-m.c[0],q[1]-m.c[1]); }); }, S=V(m.shore), H=m.isles.map(V), F=THREE.ShapeUtils.triangulateShape(S,H), A=S.concat.apply(S,H), P=[], U=[], N=[], I=[];
  A.forEach(function(q){ P.push(q.x,0,q.y); N.push(0,1,0); U.push(1,0.5); });
  F.forEach(function(f){ var a=A[f[0]], b=A[f[1]], c=A[f[2]], up=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<0; I.push(f[0],up?f[1]:f[2],up?f[2]:f[1]); });
  var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3)); g.setAttribute("uv",new THREE.Float32BufferAttribute(U,2)); g.setIndex(I); return g;
}
/* a mere's mesh at the display factor: its height, its shape, and the net's outer vertices under the drawn ground round them */
function layMere(o){
  var m=o.userData.mere; o.position.y=mereLevel(m)+(o.userData.mereLift||0);
  o.geometry=DISPLAY.flat?o.userData.flat:o.userData.land; if(DISPLAY.flat) return;
  var g=o.geometry, P=g.attributes.position, L=g.userData.out, r=MERE_NET;
  L.forEach(function(k){ var x=P.getX(k)+m.c[0], z=P.getZ(k)+m.c[1], lo=1e9;
    for(var a=-2;a<=2;a++) for(var b=-2;b<=2;b++) lo=Math.min(lo,groundY(x+a*r/2,z+b*r/2)); P.setY(k,Math.min(0,lo-0.05-o.position.y)); });
  P.needsUpdate=true; if(g.computeBoundingSphere) g.computeBoundingSphere();
}
/* a stream's line as drawn: what of it lies under a mere's ice is left out (from MERE_UNDER units inside the shore on, so that the brook runs into the ice's bank
   and no gap shows), each remaining piece a line of its own. The line itself, the relief, the cover and the buildings' clearance keep the whole course */
var MERE_UNDER=0.8;
function streamShown(l){
  var P=resample(l,0.5), out=[], run=null;
  for(var i=0;i<P.length;i++){ var on=MERE.some(function(m){ return mereSd(m,P[i][0],P[i][1])<-MERE_UNDER; }); if(on){ run=null; continue; } if(!run) out.push(run=[]); run.push(P[i]); }
  return out.filter(function(r){ return r.length>1; });
}
var WATER_MATS=null;   /* {land, paper}: the landscape's materials (8F's) and the paper map's (8E's, as before 8F); waterPresentation puts them in place */
function buildWater(scene){
  var iceMat=iceHook(new THREE.MeshStandardMaterial({color:lin(WATER_COL.ice),roughness:ICE.roughness,metalness:0.0,envMapIntensity:ICE.env,
    transparent:true,opacity:0.96,depthWrite:false}),false);   /* 8F: no depth written (the band over it; nothing visible lies under the ice) */
  var rimMat=iceHook(new THREE.MeshStandardMaterial({color:lin(WATER_COL.iceRim),roughness:ICE.roughness+0.2,metalness:0.0,envMapIntensity:ICE.env*0.6,
    transparent:true,opacity:0.96}),true);
  MERE.forEach(function(q){
    function put(mat,band){ var m=new THREE.Mesh(mereGeometry(q,band),mat); m.position.set(q.c[0],0,q.c[1]); m.userData.mere=q; m.userData.land=m.geometry; m.userData.flat=mereFlat(q);
      if(band){ m.userData.mereLift=ICE.rimLift; m.renderOrder=1; }   /* 8F: the shore ice drawn after its mere's ice whatever the eye (both transparent), so that its feathered edges show the ice under them, not the ground */
      layMere(m); scene.add(m); return m; }
    var m=put(iceMat,false); waterMeshes.push(m); MERE_ICE.push(m);
    iceRims.push(put(rimMat,true));   /* not water: the landscape's ice surface only (hidden on the paper map) */
  });
  /* Stage 8, implementation PR 8A (decision 253): the ribbons drawn on both faces (ribbon(): wound facing up), so that a sliver lifted over a
     crest and facing away from the eye, which the 10.33x relief makes, is drawn as the rest of its ribbon is */
  var bankMat=matte({color:WATER_COL.bankLand,roughness:0.96,side:THREE.DoubleSide});
  var streamMat=streamHook(new THREE.MeshStandardMaterial({color:lin(WATER_COL.streamLand),roughness:STREAM.rough,metalness:0.0,envMapIntensity:STREAM.env,side:THREE.DoubleSide}));
  /* the paper map's water: 8E's materials, so that the paper map draws it as before 8F */
  WATER_MATS={land:{ice:iceMat, bank:bankMat, stream:streamMat},
    paper:{ice:new THREE.MeshStandardMaterial({color:lin(WATER_COL.ice),roughness:ICE.roughness,metalness:0.0,envMapIntensity:ICE.env,transparent:true,opacity:0.96}),
      bank:matte({color:WATER_COL.bank,roughness:0.96,side:THREE.DoubleSide}),
      stream:new THREE.MeshStandardMaterial({color:lin(WATER_COL.stream),roughness:0.48,metalness:0.0,envMapIntensity:0.18,side:THREE.DoubleSide})}};
  /* each stream's pieces outside the meres' ice (streamShown) */
  streamShown(GOLDBACH).forEach(function(p){
    ribbon(scene,p,4.6,0.16,bankMat,waterMeshes,"bank","stream");
    ribbon(scene,p,2.8,0.26,streamMat,waterMeshes,"stream","stream"); });
  streamShown(LITAVA).forEach(function(p){
    ribbon(scene,p,5.0,0.16,bankMat,waterMeshes,"bank","stream");
    ribbon(scene,p,3.2,0.26,streamMat,waterMeshes,"stream","stream"); });
  BROOKS.forEach(function(b){
    ribbon(scene,b,2.4,0.16,bankMat,waterMeshes,"bank","stream");
    ribbon(scene,b,1.4,0.26,streamMat,waterMeshes,"stream","stream");
  });
}
/* the water's presentation (since 8F): each water mesh given the landscape's material (8F's) or the paper map's (8E's: the paper map draws the
   water as before 8F); app.js setMode calls it, before it sets the water's opacity as before */
function waterKind(m){ return m.userData.mere?"ice":(m.userData.drape&&m.userData.drape.kind); }
function waterPresentation(staff){
  if(!WATER_MATS) return;
  var S=staff?WATER_MATS.paper:WATER_MATS.land;
  waterMeshes.forEach(function(m){ var k=waterKind(m); if(S[k]) m.material=S[k]; });
}
/* the roads' materials given the landscape's colours or the paper map's (MA-10): one mesh serves both; app.js setMode calls it */
var ROAD_MATS=null;
function roadPresentation(staff){
  if(!ROAD_MATS) return;
  var C=staff?LAND_COL.road.paper:LAND_COL.road;
  for(var k in ROAD_MATS) ROAD_MATS[k].color.setHex(C[k]).convertSRGBToLinear();
}
function buildRoads(scene){
  var hi=matte({color:LAND_COL.road.highway,roughness:0.94,side:THREE.DoubleSide});   /* Stage 8, 8A: both faces, as the streams' (buildWater) */
  var po=matte({color:LAND_COL.road.post,roughness:0.94,side:THREE.DoubleSide});
  var tr=matte({color:LAND_COL.road.track,roughness:0.95,side:THREE.DoubleSide});
  var edge=matte({color:LAND_COL.road.edge,roughness:0.97,side:THREE.DoubleSide});
  ROAD_MATS={highway:hi, post:po, track:tr, edge:edge};
  ROADS.forEach(function(r){
    var mat = r.cls==="highway"?hi : r.cls==="post"?po : tr;
    var pts=M2W(r.p);
    ribbon(scene, pts, r.w+1.1, 0.26, edge, roadMeshes, "road edge", "road", r.bank);
    ribbon(scene, pts, r.w, 0.34, mat, roadMeshes, "road", "road", r.bank);
  });
}
var _wallTex=null, _roofTex=null;
function wallTexture(){
  if(_wallTex) return _wallTex;
  var c=document.createElement("canvas"); c.width=256; c.height=128;
  var x=c.getContext("2d");
  var WC=LAND_COL.wallTex;
  x.fillStyle=hexCss(WC.plaster); x.fillRect(0,0,256,128);
  for(var i=0;i<900;i++){ x.fillStyle="rgba("+WC.mottle+","+(0.03+hash2(i,7)*0.05)+")";
    x.fillRect(hash2(i,1)*256,hash2(i,2)*128,2+hash2(i,3)*6,2+hash2(i,4)*4); }
  x.fillStyle=hexCss(WC.plinth); x.fillRect(0,104,256,24);
  x.fillStyle=WC.band; x.fillRect(0,100,256,6);
  x.fillStyle=hexCss(WC.window); x.fillRect(52,40,26,30); x.fillRect(178,40,26,30);
  x.fillStyle=hexCss(WC.frame); x.fillRect(64,40,2,30); x.fillRect(52,54,26,2); x.fillRect(190,40,2,30); x.fillRect(178,54,26,2);
  x.fillStyle=hexCss(WC.door); x.fillRect(114,58,26,46); x.fillStyle=hexCss(WC.doorway); x.fillRect(116,60,22,42);
  var g=x.createLinearGradient(0,0,0,18); g.addColorStop(0,WC.eave[0]); g.addColorStop(1,WC.eave[1]);
  x.fillStyle=g; x.fillRect(0,0,256,18);
  _wallTex=ctexS(c); return _wallTex;
}
function roofTexture(){
  if(_roofTex) return _roofTex;
  var c=document.createElement("canvas"); c.width=128; c.height=128;
  var x=c.getContext("2d");
  x.fillStyle=hexCss(LAND_COL.roofTex); x.fillRect(0,0,128,128);
  for(var r=0;r<16;r++){
    x.fillStyle="rgba("+LAND_COL.roofCourse+","+(0.18+(r%2)*0.06)+")"; x.fillRect(0,r*8,128,2);
    for(var k=0;k<16;k++){ x.fillStyle="rgba(255,255,255,"+(hash2(r,k)*0.08)+")"; x.fillRect(k*8+(r%2)*4,r*8+2,7,5); }
  }
  _roofTex=ctexS(c); return _roofTex;
}
/* ---------------- Stage 8, implementation PR 8G (decision 248 (a); docs/STAGE8_SPEC.md section 19): the buildings ----------------
   The villages laid out on the pattern the stable cadastre's indication sketches of 1825-1826 show (BUILDINGS in appearance.js holds what
   they and the topographies of 1793-1861 say, each claim graded for 1805; the sketches' pattern applied to 1805 by inference): each village's
   farmsteads front onto the drawn roads through it, on both sides, from its point outward (where those do not hold them, onto its streams'
   banks, then a lane through or beside its point); each farmstead an L, a long range back along the plot's northern boundary and a range
   along the street (its long range alone where the street leaves the range along it no room: 27 of 177 on 8G's build, 26 since 8H, counted in the
   dossiers since 8H), with a building at the back of the yard on the share of plots its sketch shows. The build's number of houses (VILLAGES)
   is each village's number of farmsteads, at the first size where they stand and smaller only in the tight spots (v8Sizes); the ranges along
   the street and the buildings at the back are added. Every building's centre stands in the village's place (the paper map's footprint,
   covVill above PAPER_SYM.village.level) and its corners within that place's margin (VILL8G.margin), clear of the drawn roads, streams and
   meres' ice, the trees and each other, and off every other farmstead's plot (its yard and its access from the street); each is seated on
   the drawn ground at every factor, its plinth taking up the slope (layBuildings). The churches where the sources name one standing in 1805 (CHURCHES), the build's
   silhouette but Austerlitz's (a temple's front, its tower no higher than its roof), each moved the least step off the roads and streams
   drawn through its village's point, where the build stood it; Holubitz's chapel (CHAPELS) the build's silhouette at a chapel's size; the
   Sokolnitz castle the closed quadrangle of 1825 and 1837 by the map's legacy place, with its farm; the château at Austerlitz by its church;
   Telnitz's walled churchyard; the fences round Telnitz and Sokolnitz. No wall round the castle, its orchard or its pheasantry (disputed or
   unread: BUILDINGS). Every size, height, roof, colour and spacing here is a DESIGN VALUE at the building scale (about ten to fifteen times
   life, the sources sheet's words), the roofs a convention by a share (no source read names the villages' roofing; a building's walls never
   choose its roof) */
var VILL8G={
  plot:[1.9,2.2],       /* a plot's frontage along its street; the sketches' plots are narrow and deep (about 22 m by 85-110 m) */
  small:{plot:[1.75,1.95], long:[2.05,2.45]},   /* a plot where one at the first size does not stand (v8Sizes) */
  tiny:{plot:[1.5,1.7], long:[1.75,2.05], w:[0.9,1.0], d:[0.85,0.95]},   /* and where one at those does not (the tightest spots) */
  front:0.15,           /* from the street's edge (a road's ribbon or a stream's bank, with its clearance) to the buildings */
  side:{w:[1.0,1.12], l:[2.3,2.8]},       /* the long range back along a side boundary: its width, its length from the street */
  street:{d:[0.95,1.1]},                  /* the range along the street: its depth */
  h:[0.95,1.08],                          /* the eaves' height */
  north:0.85,           /* the share of plots whose long range is on their northern boundary (the sketches' majority) */
  yard:[0.55,0.95],
  rear:{d:[0.9,1.05], h:[0.82,0.95], share:0.2},   /* a building at the back of the yard; its share where no sketch of the 1820s was read */
  gap:0.16,             /* the least gap between two buildings */
  touch:0.01,           /* how far a building may reach onto another farmstead's plot (their boundaries touch) */
  clear:{road:0.25, stream:0.35, tree:0.2},
  lane:0.8,             /* a lane's half-width (not drawn: the gap between its fronts) */
  margin:0.40,          /* every corner within the village's place's margin (covVill 0.40; its footprint is the 0.55 contour) */
  mere:0.25,            /* how far above a mere's ice the ground under a building stands at least (display units) */
  church:{dx:-0.22, a:1.95, b:1.25}       /* the church's footprint (nave and tower) about its point, for the plan */
};
var BLD8G={
  pitch:{thatch:1.15, tile:0.84},          /* a roof's rise over its half-width */
  over:[1.16,1.06],                        /* a roof's overhang, across its ridge and along it */
  tile:0.17,                               /* the share of farmsteads roofed with tile in the villages (no share read: DESIGN) */
  chimney:0.7,                             /* the share of long ranges with a chimney near their street end */
  plinth:0.04,                             /* how far a plinth reaches below the lowest drawn ground under its building */
  fence:{len:0.62, h:0.3, inset:0.3},      /* a fence's panel, its height, its line inside the village's edge */
  wall:{h:0.34, th:0.12, margin:0.45},     /* the churchyard's wall: height, thickness, its distance from the church */
  castle:{w:7.6, d:5.8, west:1.35, east:2.3, ns:1.2, h:[1.15,2.05]},   /* the Sokolnitz castle (79.6 by 60.0 m in 1825, its east range the deepest) */
  chateau:{w:5.6, d:1.5, wing:[1.4,2.6], h:2.0, near:10, bearing:236, tol:22.5}
  /* the Austerlitz château: its main range, its wings, how far from its church it is sought, its bearing from the church today (places.md:
     143 m at 236 degrees, RÚIAN buildings 13846744, 39712834) and how far from that bearing it may be drawn. Since 8H (docs/STAGE8_SPEC.md section
     20.3) an octant, half a compass point each way: the sources name the two's relation in words ("nahe am Schloße", the church at the square's
     north side, 1860; the château's front "gegen SW.", 1836) and the survey's centroids put it within a few degrees (a few metres on 143 m); the
     symbols, at the building scale, cannot stand 143 m apart, so their distance is a convention and their bearing is what is kept. 8G drew it within
     a quarter-turn, which admitted 86.5 degrees off (north-west of the church) */
};
var BLDG=null;   /* the buildings drawn (buildSettlements): one record each, read by layBuildings and the self-test */
function v8Rnd(seed){ var s=seed>>>0; return function(){ s=(s*1664525+1013904223)%4294967296; return s/4294967296; }; }
function v8Corners(x,z,t,a,b){ var c=Math.cos(t), s=Math.sin(t); return [[x+c*a-s*b,z+s*a+c*b],[x-c*a-s*b,z-s*a+c*b],[x-c*a+s*b,z-s*a-c*b],[x+c*a+s*b,z+s*a-c*b]]; }
/* a rectangle: its centre, the angle of its a-axis, its half-lengths; its corners and its edges' midpoints (the eight points that stand
   for it in the place's test: a place is convex but where two villages' places meet) */
function v8Rect(x,z,t,a,b){ var C=v8Corners(x,z,t,a,b), P=C.slice(); for(var i=0;i<4;i++){ var q=C[(i+1)%4]; P.push([(C[i][0]+q[0])/2,(C[i][1]+q[1])/2]); }
  return {x:x,z:z,t:t,a:a,b:b,corners:C,pts:P}; }
function v8BoxPt(R,x,z){ var c=Math.cos(R.t), s=Math.sin(R.t), dx=x-R.x, dz=z-R.z, u=Math.abs(dx*c+dz*s)-R.a, v=Math.abs(-dx*s+dz*c)-R.b;
  return (u<=0&&v<=0)?0:Math.hypot(Math.max(0,u),Math.max(0,v)); }
function v8Cross(ax,az,bx,bz,cx,cz,dx,dz){ var d1=(bx-ax)*(cz-az)-(bz-az)*(cx-ax), d2=(bx-ax)*(dz-az)-(bz-az)*(dx-ax), d3=(dx-cx)*(az-cz)-(dz-cz)*(ax-cx), d4=(dx-cx)*(bz-cz)-(dz-cz)*(bx-cx);
  return ((d1>0)!==(d2>0))&&((d3>0)!==(d4>0)); }
/* the distance from a rectangle to a segment, exact (0 where they meet): between two convex shapes that do not meet, the least distance
   joins a vertex of one to an edge of the other */
function v8SegBox(R,ax,az,bx,bz){ var d=Math.min(v8BoxPt(R,ax,az),v8BoxPt(R,bx,bz)); if(d===0) return 0;
  var C=R.corners;
  for(var i=0;i<4;i++){ var q=C[i], r=C[(i+1)%4]; if(v8Cross(ax,az,bx,bz,q[0],q[1],r[0],r[1])) return 0; var e=segDist(q[0],q[1],ax,az,bx,bz); if(e<d) d=e; }
  return d; }
/* separating axes: are two rectangles closer than g? */
function v8Overlap(A,B,g){ var ax=[A.t,A.t+Math.PI/2,B.t,B.t+Math.PI/2];
  for(var i=0;i<4;i++){ var c=Math.cos(ax[i]), s=Math.sin(ax[i]), a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;
    A.corners.forEach(function(p){ var q=p[0]*c+p[1]*s; if(q<a0) a0=q; if(q>a1) a1=q; }); B.corners.forEach(function(p){ var q=p[0]*c+p[1]*s; if(q<b0) b0=q; if(q>b1) b1=q; });
    if(a1+g<b0||b1+g<a0) return false; }
  return true; }
/* the drawn obstacles: the roads (their edge ribbons' half-widths as drawn on the landscape, RIBBON_W) and the streams (their banks'),
   each with its clearance */
var _v8Obs=null;
function v8Obstacles(){ if(_v8Obs) return _v8Obs;
  var L=[]; ROADS.forEach(function(r,i){ L.push({p:M2W(r.p), h:(r.w+1.1)*RIBBON_W.land.road/2, c:VILL8G.clear.road, kind:"road", i:i, name:r.n}); });
  L.push({p:GOLDBACH, h:4.6*RIBBON_W.land.stream/2, c:VILL8G.clear.stream, kind:"stream", name:"Goldbach"});
  L.push({p:LITAVA, h:5.0*RIBBON_W.land.stream/2, c:VILL8G.clear.stream, kind:"stream", name:"Littawa"});
  BROOKS.forEach(function(b,i){ L.push({p:b, h:2.4*RIBBON_W.land.stream/2, c:VILL8G.clear.stream, kind:"stream", name:"brook "+i}); });
  return (_v8Obs=L); }
/* the obstacles' segments within reach of a place, gathered once for its plan */
function v8NearSegs(cc,R){ var L=[];
  v8Obstacles().forEach(function(o){ for(var k=0;k<o.p.length-1;k++){ var a=o.p[k], b=o.p[k+1];
    if(segDist(cc[0],cc[1],a[0],a[1],b[0],b[1])>R+o.h+o.c+1) continue;
    L.push({ax:a[0],az:a[1],bx:b[0],bz:b[1],x0:Math.min(a[0],b[0]),x1:Math.max(a[0],b[0]),z0:Math.min(a[1],b[1]),z1:Math.max(a[1],b[1]),h:o.h,c:o.c,kind:o.kind,name:o.name}); } });
  return L; }
/* on a mere's ice as it is drawn: inside its disc (buildWater's meres, their own centres, radii and levels) where the drawn ground lies below
   the ice's level, with a margin (VILL8G.mere): the ice shows there (measured, it reaches 0.6 to 0.99 of a mere's radii by the bearing, within
   0.01 at 4x and at 10.33x). The drawn ground read through its compact heights (groundYFast), at the factor drawn */
var _v8Ice=null, _v8H=null;
function v8Mere(x,z){
  if(!_v8Ice){ _v8Ice=waterMeshes.filter(function(m){ return m.userData.mere; }).map(function(m){ var q=m.userData.mere; return {q:q, lev:mereLevel(q)}; }); _v8H=groundHeights(); }
  for(var i=0;i<_v8Ice.length;i++){ var M=_v8Ice[i]; if(mereSd(M.q,x,z)<0.2&&groundYFast(_v8H,x,z)<M.lev+VILL8G.mere) return true; }
  return false; }
function v8Foot(x,z){ return covAt(covVill,x,z)>PAPER_SYM.village.level; }
/* January 2027 ("The streams' true courses", step one): the villages laid out again by the redrawn Goldbach, each on its one bank: the old maps have the
   brook west of all five (Girzikowitz, Puntowitz, Kobelnitz, Telnitz, Menitz: S22.1, S22.10 to S22.12, S22.14, S22.15), so no house, church or fence of theirs is
   planned across it. Without this rule the planner, which looks for free ground alone, put 17 buildings of four of them on the other bank. Sokolnitz, west
   of it, is not in the list: its brook is 8J's, unchanged, and the few farmsteads 8J's plan has across it stay as they were. goldbachEast: whether a point lies
   east of the brook, on its left bank: how often a line due west from it crosses the brook, its two ends carried on up and down the map (odd: east) */
/* each name's number is added to the village's own seed: 0 but for Kobelnitz, whose half of its place east of the brook, crossed by the loose end of BROOKS[1],
   holds its nine farmsteads from one of sixty seeds tried (eight from its own); a layout, as every village's. Menitz's, on its spur between the brook and the mere where the real
   ground has it, holds its seven farmsteads from 3, and six from its own (six at most while the undocumented wood below the mere was still drawn beside them) */
var BANK8G={Girzikowitz:0, Puntowitz:0, Kobelnitz:24, Telnitz:0, Menitz:3};
function goldbachEast(x,z){ var G=GOLDBACH, n=G.length, c=0; for(var i=-1;i<n;i++){ var a=i<0?[G[0][0],-1e4]:G[i], b=i===n-1?[G[n-1][0],1e4]:G[i+1]; if((a[1]>z)!==(b[1]>z)&&a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1])<x) c++; } return c%2===1; }
/* why a rectangle cannot stand (null if it can): outside its village's place, on the brook's other bank, against a building, on another farmstead's plot, on a road or a
   stream, by a tree, on a mere's ice (the costliest test last: it reads the drawn ground) */
function v8Why(R,ctx){
  if(!v8Foot(R.x,R.z)) return "outside the footprint";
  if(ctx.east&&!goldbachEast(R.x,R.z)) return "the other bank";
  for(var i=0;i<R.pts.length;i++){ var p=R.pts[i]; if(covAt(covVill,p[0],p[1])<VILL8G.margin) return "outside the footprint"; }
  var rr=R.a+R.b;
  for(var q=0;q<ctx.placed.length;q++){ var Q=ctx.placed[q].R; if(ctx.placed[q]!==ctx.skip&&v8Near2(R,Q,rr,VILL8G.gap)&&v8Overlap(R,Q,VILL8G.gap)) return "building"; }
  if(ctx.plots) for(var y=0;y<ctx.plots.length;y++){ var Y=ctx.plots[y].R; if(ctx.plots[y]!==ctx.own&&v8Near2(R,Y,rr,0)&&v8Overlap(R,Y,-VILL8G.touch)) return "yard"; }
  var O=ctx.segs;
  for(var k=0;k<O.length;k++){ var o=O[k], lim=o.h+o.c;
    if(o.x0>R.x+rr+lim||o.x1<R.x-rr-lim||o.z0>R.z+rr+lim||o.z1<R.z-rr-lim) continue;
    if(v8SegBox(R,o.ax,o.az,o.bx,o.bz)<lim) return o.kind; }
  for(var j=0;j<ctx.trees.length;j++){ var t=ctx.trees[j], lt=VILL8G.clear.tree+0.45*t[3]; if(Math.abs(t[0]-R.x)<rr+lt&&Math.abs(t[2]-R.z)<rr+lt&&v8BoxPt(R,t[0],t[2])<lt) return "tree"; }
  for(i=0;i<R.pts.length;i++) if(v8Mere(R.pts[i][0],R.pts[i][1])) return "mere";
  if(!ctx.landmark&&v8Garden(R)) return "garden";   /* Stage 8, 8J: no house of the town in the château's garden. The church and the château,
     whose places are a layout of their symbols (their distance a convention, docs/STAGE8_SPEC.md section 20.3), may stand over its outline: the
     garden's rows are drawn west of the château as drawn (gardenTrees), as the garden lies west of the château */
  return null; }
/* Stage 8, the follow-up 8J: does a rectangle stand in a garden (GARDENS: its centre or a corner inside the outline)? */
function v8Garden(R){ for(var g=0;g<GARDENS.length;g++){ var P=polyWorld(GARDENS[g]), b=P.box, rr=R.a+R.b;
    if(R.x<b[0]-rr||R.x>b[2]+rr||R.z<b[1]-rr||R.z>b[3]+rr) continue;
    if(inPolyW(R.x,R.z,P)) return true; for(var i=0;i<R.pts.length;i++) if(inPolyW(R.pts[i][0],R.pts[i][1],P)) return true; }
  return false; }
/* can two rectangles come within g of each other? (their centres' distance on each axis against their half-diagonals' bound: false only
   where they cannot) */
function v8Near2(A,B,ra,g){ var r=ra+B.a+B.b+g; return Math.abs(A.x-B.x)<r&&Math.abs(A.z-B.z)<r; }
/* the lines a village's plots front onto: each drawn road's runs through its place (the longest first), then its streams' runs, then a
   lane through its point (across its main road where a road runs through it, else along the nearest road: the build's own lane until 8G),
   then lanes at other bearings through and beside its point, used only where the first do not hold the village's farmsteads */
function v8Fronts(cc,R,laneDir){
  var out=[];
  function runs(P0,kind,half,name){ var P=resample(P0,0.25), run=null;
    for(var i=0;i<P.length;i++){ if(Math.hypot(P[i][0]-cc[0],P[i][1]-cc[1])<R){ if(!run) run={pts:[],kind:kind,half:half,name:name}; run.pts.push(P[i]); } else if(run){ out.push(run); run=null; } }
    if(run) out.push(run); }
  v8Obstacles().forEach(function(o){ if(polyDist(cc[0],cc[1],o.p)<R) runs(o.p,o.kind,o.h+o.c,o.name); });
  function lane(d,o,name){ var c=Math.cos(d), s=Math.sin(d), P=[]; for(var k=-R;k<=R;k+=0.25) P.push([cc[0]+c*k-s*o,cc[1]+s*k+c*o]); return {pts:P,kind:"lane",half:VILL8G.lane,name:name}; }
  out.forEach(function(f){ f.cum=[0]; for(var i=1;i<f.pts.length;i++) f.cum.push(f.cum[i-1]+Math.hypot(f.pts[i][0]-f.pts[i-1][0],f.pts[i][1]-f.pts[i-1][1])); f.len=f.cum[f.cum.length-1]; });
  out=out.filter(function(f){ return f.len>=2.0; }).sort(function(a,b){ return (a.kind===b.kind?0:a.kind==="road"?-1:1)||(b.len-a.len); });
  var ld=out.length&&out[0].kind==="road"?laneDir+Math.PI/2:laneDir, more=[lane(ld,0,"lane")];
  [Math.PI/4,-Math.PI/4,Math.PI/2].forEach(function(da){ [0,-2.6,2.6].forEach(function(o){ more.push(lane(ld+da,o,"lane "+Math.round((ld+da)*57.3)+(o?" beside":""))); }); });
  more.forEach(function(f){ f.cum=f.pts.map(function(p,i){ return i*0.25; }); f.len=(f.pts.length-1)*0.25; });
  return out.concat(more); }
function v8At(F,a){ var P=F.pts; a=Math.max(0,Math.min(F.len,a)); var k=1; while(k<P.length-1&&F.cum[k]<a) k++;
  var f=(a-F.cum[k-1])/((F.cum[k]-F.cum[k-1])||1); return [P[k-1][0]+(P[k][0]-P[k-1][0])*f, P[k-1][1]+(P[k][1]-P[k-1][1])*f]; }
function v8Tan(F,a,w){ var p=v8At(F,a-w/2), q=v8At(F,a+w/2), dx=q[0]-p[0], dz=q[1]-p[1], L=Math.hypot(dx,dz)||1; return [dx/L,dz/L]; }
function v8Nearest(F,x,z){ var best=1e9, at=0; for(var i=0;i<F.pts.length;i++){ var d=Math.hypot(F.pts[i][0]-x,F.pts[i][1]-z); if(d<best){ best=d; at=F.cum[i]; } } return at; }
/* the lane's direction where no road runs through a village: the nearest road's within 14 units, else one seeded by its place (the build's
   rule until 8G, laneDir in buildSettlements) */
function v8LaneDir(cc){ var best=1e9, dir=0.3;
  ROADS.forEach(function(r){ var pts=M2W(r.p); for(var k=0;k<pts.length-1;k++){ var dd=segDist(cc[0],cc[1],pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1]); if(dd<best){ best=dd; dir=Math.atan2(pts[k+1][1]-pts[k][1],pts[k+1][0]-pts[k][0]); } } });
  return best<14 ? dir : 0.3+hash2(Math.floor(cc[0]),Math.floor(cc[1]))*3.1; }
/* a village's rear buildings, as its claim gives them (BUILDINGS.villages): their share of the plots and their walls; the design share
   and plastered walls where no sketch of the 1820s was read */
function v8Rear(name){ var B=(typeof BUILDINGS!=="undefined"&&BUILDINGS.villages)||{}, c=B[name]&&B[name].rear;
  return (c&&!c.gen&&typeof c.n==="number")?{share:c.n, timber:c.wall==="timber"}:{share:VILL8G.rear.share, timber:false}; }
/* how far a rectangle stands clear of the drawn roads and streams (each with its clearance) and of the trees: the least margin */
function v8Margin(R,ctx){ var m=Infinity, O=ctx.segs;
  for(var k=0;k<O.length;k++){ var o=O[k], d=v8SegBox(R,o.ax,o.az,o.bx,o.bz)-o.h-o.c; if(d<m) m=d; }
  for(var j=0;j<ctx.trees.length;j++){ var t=ctx.trees[j], d2=v8BoxPt(R,t[0],t[2])-VILL8G.clear.tree-0.45*t[3]; if(d2<m) m=d2; }
  return m; }
/* a place near a point for a footprint (mk(x,z) makes it): the point itself if the footprint stands clear there (why(R) null), else the
   least move, a quarter unit at a time on 24 bearings, that clears it; of the places clear at that distance the one standing farthest clear
   (v8Margin). No bearing is preferred: the move is the least the drawn roads and streams ask, not a correction toward another place */
/* every place clear within maxR, the nearest first and, at one distance, the farthest clear first; with cap, the rings out to the one that
   brings the places found to cap (the first cap places the same as without it) */
function v8NearAll(cc,mk,why,ctx,maxR,cap){ var out=[];
  for(var r=0;r<=maxR+1e-9&&!(cap&&out.length>=cap);r+=0.25) for(var q=0;q<(r?24:1);q++){ var ang=q/24*Math.PI*2, x=cc[0]+Math.cos(ang)*r, z=cc[1]+Math.sin(ang)*r, R=mk(x,z);
    if(!why(R)) out.push({R:R,x:x,z:z,off:r,m:v8Margin(R,ctx),dx:x-cc[0],dz:z-cc[1]}); }
  return out.sort(function(a,b){ return (a.off-b.off)||(b.m-a.m); }); }
/* a village's church or chapel (CHURCHES, CHAPELS): the build's silhouette at the village's point, as before 8G, where it stands clear there;
   the build's churches stood at their villages' points, on the roads and streams drawn through them (at Telnitz in the Goldbach), so most are
   moved the least step that clears them (v8NearAll), in the village's place. Austerlitz's the temple (templeParts8g) on its north-south axis;
   Holubitz's a chapel, the build's silhouette at CHAPEL8G of its size; Telnitz's with its churchyard's wall about it */
var CHAPEL8G=0.5;
var V8CANDS=24;   /* the church's places tried for its village's plan, the nearest first */
function churchPlan8g(v,trees,extra){
  /* since 8J a church whose own site is read (LANDMARK_SITES.church: Pratzen's, outside the village) is sought round that site, else round its
     village's point, as before */
  var site=LANDMARK_SITES.church[v[0]], cc=site?W(site[0],site[1]):W(v[1],v[2]), Rv=2.6+v[3]*0.46, kind=v[0]==="Austerlitz"?"temple":(CHAPELS.indexOf(v[0])>=0?"chapel":(CHURCHES.indexOf(v[0])>=0?"spired":null));
  if(!kind) return null;
  var ctx={placed:(extra||[]).slice(), segs:site?v8NearSegs(cc,Rv*1.45):v8Village(v).segs, trees:trees.filter(function(t){ return Math.hypot(t[0]-cc[0],t[2]-cc[1])<Rv*1.6+3; }), skip:null, landmark:true, east:BANK8G[v[0]]!==undefined};
  var C8=VILL8G.church, k=kind==="chapel"?CHAPEL8G:1, yard=v[0]==="Telnitz"?BLD8G.wall.margin+BLD8G.wall.th:0, n=v8North(), tN=Math.atan2(n[1],n[0]);
  var mk=kind==="temple"?function(x,z){ return v8Rect(x,z,tN,2.75,1.25); }   /* the temple whole (templeParts8g): its pediment's front 2.72 south of its point, its tower's back 2.70 north */
    :function(x,z){ return v8Rect(x+C8.dx*k*Math.cos(0.1),z-C8.dx*k*Math.sin(0.1),-0.1,C8.a*k+yard,C8.b*k+yard); };
  /* the temple's every clear place within 5 units (since 8H: the town's church takes the least move that leaves its château a place within
     its tolerance, planBuildings8g); the others' nearest V8CANDS */
  var all=v8NearAll(cc,mk,function(R){ return v8Why(R,ctx); },ctx,5.0,kind==="temple"?0:V8CANDS);
  all.forEach(function(c){ c.kind=kind; c.scale=k; });
  return all; }
/* a village's fronts and the drawn obstacles' segments within its reach: pure functions of its place, kept for its plans */
var _v8VC={};
function v8Village(v){ var k=v.join("|"); if(_v8VC[k]) return _v8VC[k]; var cc=W(v[1],v[2]), Rv=2.6+v[3]*0.46;
  return (_v8VC[k]={segs:v8NearSegs(cc,Rv*1.45), fronts:v8Fronts(cc,Rv*1.02,v8LaneDir(cc))}); }
/* one village's plan from a size (opt.size, v8Sizes' index): its church (placed first, churchPlan8g), then its farmsteads along its fronts
   from its point outward, each at that size where it stands clear and on its own plot and, where it does not, at the next smaller there (a
   tight spot takes a smaller farmstead, not the whole village); then, while the village lacks farmsteads, the fronts walked again at the next
   smaller size, filling the gaps left. A farmstead's plot runs from the street's edge (its access) to the back of its yard or its long range:
   no building of another stands on it (VILL8G.touch), and it takes no plot where another's building stands */
function v8PlanAt(v,trees,extra,opt){
  var cc=W(v[1],v[2]), n=v[3], Rv=2.6+n*0.46, rnd=v8Rnd(1805+Math.round(v[1]*7+v[2]*13)+(BANK8G[v[0]]||0)), rear=v8Rear(v[0]), VC=v8Village(v), SZ=v8Sizes(), s0=opt.size||0;
  var ctx={placed:(extra||[]).slice(), segs:VC.segs, trees:trees.filter(function(t){ return Math.hypot(t[0]-cc[0],t[2]-cc[1])<Rv*1.6+3; }), skip:null, plots:[], own:null, east:BANK8G[v[0]]!==undefined};
  var out={name:v[0], cc:cc, farms:[], church:null, skipped:{}, fronts:VC.fronts, sizes:SZ.map(function(){ return 0; })};
  function skip(w){ out.skipped[w]=(out.skipped[w]||0)+1; }
  function at(r,u){ return r[0]+u*(r[1]-r[0]); }
  /* Telnitz's church keeps its plots off its churchyard's wall too, which stands on the edge of the church's rectangle and so half its thickness outside it (January 2027: until the
     church had to stand among the farmsteads, no plot came that near) */
  if(opt.church){ var CR=opt.church.R, cw=v[0]==="Telnitz"?BLD8G.wall.th/2:0; out.church=opt.church; ctx.placed.push({R:cw?v8Rect(CR.x,CR.z,CR.t,CR.a+cw,CR.b+cw):CR,kind:"church"}); }
  var fronts=VC.fronts;
  for(var pass=s0; pass<SZ.length&&out.farms.length<n; pass++)
  for(var fi=0; fi<fronts.length&&out.farms.length<n; fi++){ var F=fronts[fi], a0=v8Nearest(F,cc[0],cc[1]);
    var next={"1":[a0,a0], "-1":[a0,a0]}, open={"1":[true,true], "-1":[true,true]};
    for(var step=0; out.farms.length<n && step<600; step++){
      if(!open["1"][0]&&!open["1"][1]&&!open["-1"][0]&&!open["-1"][1]) break;
      var side=(step%2)?1:-1, ahead=(Math.floor(step/2)%2)===0, key=String(side), dir=ahead?1:0;
      if(!open[key][dir]) continue;
      /* the plot's draws, one set whatever its size: each value its size's range at the same fraction */
      var u=[]; for(var q=0;q<12;q++) u.push(rnd());
      var got=null, why=null, fits=false;
      for(var sz=pass; sz<SZ.length&&!got; sz++){ var Z=SZ[sz], pw=at(Z.plot,u[0]), a1=ahead?next[key][1]:next[key][0]-pw, a2=a1+pw;
        if(a1<0||a2>F.len) continue;
        fits=true;
        var am=(a1+a2)/2, T=v8Tan(F,am,pw), N=[-T[1]*side,T[0]*side], P0=v8At(F,am), e0=F.half+VILL8G.front;
        var pt=(function(P0,T,N){ return function(al,off){ return [P0[0]+T[0]*al+N[0]*off, P0[1]+T[1]*al+N[1]*off]; }; })(P0,T,N);
        /* the long range on the plot's northern boundary (the side of the plot toward north along the street) on most plots */
        var tn=T[0]*GEOREF.NORTH[0]+T[1]*GEOREF.NORTH[1], hand=(u[1]<VILL8G.north)?(tn>=0?1:-1):(tn>=0?-1:1);
        var sw=at(Z.w,u[2]), sl=at(Z.long,u[3]), sd=at(Z.d,u[4]), wantRear=u[6]<rear.share, yd=at(VILL8G.yard,u[7]), bd=at(VILL8G.rear.d,u[8]);
        var al=hand*(pw/2-sw/2-0.08), lc=pt(al,e0+sl/2), LR=v8Rect(lc[0],lc[1],Math.atan2(N[1],N[0]),sl/2,sw/2);
        why=v8Why(LR,ctx);
        if(!why){ var plotD=Math.max(sl,sd+(wantRear?yd+bd:0)), pc=pt(0,(F.half+e0+plotD)/2), PR=v8Rect(pc[0],pc[1],Math.atan2(T[1],T[0]),pw/2,(e0+plotD-F.half)/2);
          for(var yq=0;yq<ctx.placed.length&&!why;yq++) if(v8Overlap(PR,ctx.placed[yq].R,-VILL8G.touch)) why="plot: a building on it"; }
        if(!why) got={size:sz, pw:pw, a1:a1, a2:a2, tT:Math.atan2(T[1],T[0]), pt:pt, e0:e0, hand:hand, al:al, sw:sw, sd:sd, wantRear:wantRear, yd:yd, bd:bd, LR:LR, PR:PR}; }
      if(!fits){ open[key][dir]=false; continue; }
      if(!got){ skip(why); if(ahead) next[key][1]+=0.5; else next[key][0]-=0.5; continue; }
      var g=got; if(ahead) next[key][1]=g.a2; else next[key][0]=g.a1;
      var farm={front:F.kind+" "+F.name, side:side, hand:g.hand, size:g.size, h:at(VILL8G.h,u[5]), roof:u[10], chimney:u[11]<BLD8G.chimney, long:{R:g.LR}, street:null, rear:null, plot:{R:g.PR}};
      ctx.plots.push(farm.plot); ctx.placed.push(farm.long); out.farms.push(farm); out.sizes[g.size]++;
      /* the range along the street, from the long range across the plot's frontage */
      var wl=g.pw-g.sw-0.18;
      if(wl>0.5){ var wc=g.pt(g.al-g.hand*(g.sw/2+wl/2),g.e0+g.sd/2), WR=v8Rect(wc[0],wc[1],g.tT,wl/2,g.sd/2); ctx.skip=farm.long; ctx.own=farm.plot; var ww=v8Why(WR,ctx); ctx.skip=null; ctx.own=null;
        if(!ww){ farm.street={R:WR}; ctx.placed.push(farm.street); } else skip("street range: "+ww); }
      /* a building at the back of the yard on the share of plots the village's claim gives */
      if(g.wantRear){ var bl=g.pw-g.sw-0.4, bc=g.pt(g.al-g.hand*(g.sw/2+VILL8G.gap+0.02+bl/2),g.e0+g.sd+g.yd+g.bd/2), BR=v8Rect(bc[0],bc[1],g.tT,bl/2,g.bd/2), bw;
        ctx.own=farm.plot; bw=bl>0.5?v8Why(BR,ctx):"narrow"; ctx.own=null;
        if(!bw){ farm.rear={R:BR, h:at(VILL8G.rear.h,u[9]), timber:rear.timber}; ctx.placed.push(farm.rear); } else skip("rear: "+bw); }
    }
  }
  return out; }
/* the farmsteads' sizes, the first and then the smaller ones a tight spot takes */
function v8Sizes(){ var T=VILL8G.small, U=VILL8G.tiny;
  return [{plot:VILL8G.plot, long:VILL8G.side.l, w:VILL8G.side.w, d:VILL8G.street.d}, {plot:T.plot, long:T.long, w:VILL8G.side.w, d:VILL8G.street.d}, {plot:U.plot, long:U.long, w:U.w, d:U.d}]; }
function villagePlan8g(v,trees,extra,church,size){ var P=v8PlanAt(v,trees,extra,{church:church, size:size||0}); P.size=size||0; return P; }
/* true north and east in the world's frame (W keeps the map's axes; GEOREF.NORTH is north there) */
function v8North(){ return [GEOREF.NORTH[0],GEOREF.NORTH[1]]; }
function v8East(){ var n=v8North(); return [-n[1],n[0]]; }
/* a landmark's place: its own point, else the nearest clear of the drawn roads, streams, meres and trees (the village's place not asked) */
function v8Clear(R,ctx){
  var rr=R.a+R.b;
  for(var q=0;q<ctx.placed.length;q++){ var Q=ctx.placed[q].R; if(v8Near2(R,Q,rr,VILL8G.gap)&&v8Overlap(R,Q,VILL8G.gap)) return "building"; }
  var O=ctx.segs;
  for(var k=0;k<O.length;k++){ var o=O[k], lim=o.h+o.c; if(o.x0>R.x+rr+lim||o.x1<R.x-rr-lim||o.z0>R.z+rr+lim||o.z1<R.z-rr-lim) continue; if(v8SegBox(R,o.ax,o.az,o.bx,o.bz)<lim) return o.kind; }
  for(var j=0;j<ctx.trees.length;j++){ var t=ctx.trees[j], lt=VILL8G.clear.tree+0.45*t[3]; if(Math.abs(t[0]-R.x)<rr+lt&&Math.abs(t[2]-R.z)<rr+lt&&v8BoxPt(R,t[0],t[2])<lt) return "tree"; }
  for(var i=0;i<R.pts.length;i++) if(v8Mere(R.pts[i][0],R.pts[i][1])) return "mere";
  return null; }
/* a group of rectangles (each {R}) moved together by the least step that clears every one, a quarter unit at a time on 24 bearings; of the
   places clear at that distance the one standing farthest clear (v8Margin), no bearing preferred */
function v8Settle(parts,ctx,maxR){
  for(var r=0;r<=maxR+1e-9;r+=0.25){ var cand=null;
    for(var q=0;q<(r?24:1);q++){ var ang=q/24*Math.PI*2, dx=Math.cos(ang)*r, dz=Math.sin(ang)*r, ok=true, moved=[], m=Infinity;
      for(var i=0;i<parts.length&&ok;i++){ var P=parts[i].R, R=v8Rect(P.x+dx,P.z+dz,P.t,P.a,P.b); if(v8Clear(R,ctx)) ok=false; else { moved.push(R); m=Math.min(m,v8Margin(R,ctx)); } }
      if(ok&&(!cand||m>cand.m+1e-9)) cand={dx:dx,dz:dz,off:r,m:m,moved:moved}; }
    if(cand){ parts.forEach(function(p,i){ p.R=cand.moved[i]; }); return {dx:cand.dx,dz:cand.dz,off:cand.off}; } }
  return null; }
/* the Sokolnitz castle as the 1825 sketch and Wolny (1837) give it: a closed quadrangle round a court, its east range the deepest and two
   storeys high, the other three one storey (BUILDINGS.sokolnitz.castle); south of it its farm, three ranges round a yard (the sketch's two
   yards drawn as one, DESIGN). Since 8J at the castle's own site (LANDMARK_SITES.castle; until 8J by the map's legacy place, W(226,355), about
   535 m from it, moved the least step off the drawn brook it stood on). There the drawn track west of it and the drawn brook east of it (their
   ribbons' widths a display convention, decision 253 (b)) leave its building-scale size no room: it is drawn at the largest of its sizes
   (BLD8G.castle's, then smaller by CASTLE8J.step, not below CASTLE8J.floor: as a farmstead takes a smaller size in a tight spot) at which its
   quadrangle stands clear of the drawn roads, streams and trees and covers its own site (moved the least step, v8Settle, at most half its
   shorter side); its farm at the same size. The size is kept with each range (scale); the storeys' heights are not scaled */
var CASTLE8J={step:0.05, floor:0.15};
function castlePlan8g(trees){
  var B=BLD8G.castle, n=v8North(), e=v8East(), c=W(LANDMARK_SITES.castle[0],LANDMARK_SITES.castle[1]), tE=Math.atan2(e[1],e[0]), tN=Math.atan2(n[1],n[0]);
  var ctx={placed:[], segs:v8NearSegs(c,14), trees:trees.filter(function(t){ return Math.hypot(t[0]-c[0],t[2]-c[1])<18; })};
  for(var k=0;;k++){ var s=Math.round((1-k*CASTLE8J.step)*1000)/1000; if(s<CASTLE8J.floor-1e-9) break;
    var parts=[];
    var at=function(de,dn){ return [c[0]+e[0]*de+n[0]*dn, c[1]+e[1]*de+n[1]*dn]; };
    var range=function(de,dn,t,a,b,h,part){ var p=at(de*s,dn*s); parts.push({R:v8Rect(p[0],p[1],t,a*s,b*s), h:h, part:part, scale:s}); };
    var inner=B.d-2*B.ns;
    range(0, B.d/2-B.ns/2, tE, B.w/2, B.ns/2, B.h[0], "castle north range");
    range(0,-B.d/2+B.ns/2, tE, B.w/2, B.ns/2, B.h[0], "castle south range");
    range(-B.w/2+B.west/2, 0, tN, inner/2-0.02/s, B.west/2, B.h[0], "castle west range");
    range( B.w/2-B.east/2, 0, tN, inner/2-0.02/s, B.east/2, B.h[1], "castle east range");
    /* the farm: its north range 1.6 south of the castle, its west range and its south range round a yard open to the east */
    var f0=-B.d/2-1.6-0.5;
    range(-0.4, f0, tE, 3.0, 0.5, 0.95, "farm north range");
    range(-3.0, f0-2.3, tN, 1.8, 0.5, 0.95, "farm west range");
    range(-0.6, f0-4.6, tE, 2.7, 0.5, 0.95, "farm south range");
    /* the castle moved the least step that clears the drawn brook, roads and trees, its site still inside its quadrangle; the ranges of each
       group touch, so they are tested against the world and the other group, not each other */
    var cas=parts.slice(0,4), farm=parts.slice(4), m1=v8Settle(cas,ctx,Math.min(B.w,B.d)*s/2);
    if(!m1) continue;
    farm.forEach(function(p){ p.R=v8Rect(p.R.x+m1.dx,p.R.z+m1.dz,p.R.t,p.R.a,p.R.b); });
    ctx.placed=cas.slice();
    /* the farm stays south of the castle: moved the least step southward and sideways that clears it (at the castle's size) */
    var m2=null, steps=[];
    for(var ds=0;ds<=8;ds+=0.5) for(var de=-8;de<=8;de+=0.5) steps.push([ds*s,de*s,Math.hypot(ds,de)*s]);
    steps.sort(function(p,q){ return p[2]-q[2]; });
    for(var si=0;si<steps.length&&!m2;si++){ var dx=-n[0]*steps[si][0]+e[0]*steps[si][1], dz=-n[1]*steps[si][0]+e[1]*steps[si][1], ok=true, mv=[];
      for(var fi=0;fi<farm.length&&ok;fi++){ var Q=farm[fi].R, R2=v8Rect(Q.x+dx,Q.z+dz,Q.t,Q.a,Q.b); if(v8Clear(R2,ctx)) ok=false; else mv.push(R2); }
      if(ok){ farm.forEach(function(p,fi){ p.R=mv[fi]; }); m2={dx:dx,dz:dz,off:steps[si][2]}; } }
    return {parts:cas.concat(m2?farm:[]), moved:m1, farmMoved:m2, scale:s}; }
  return {parts:[], moved:null, farmMoved:null, scale:null}; }
/* the château at Austerlitz as Wolny (1836) gives it: its main front to the south-west, a wing at each end (drawn running back from the
   front), three storeys; the church stands "nahe am Schloße" at the north side of the square (the church topography, 1860), the château today
   west-south-west of it (places.md, the modern cadastre: BLD8G.chateau.bearing). Drawn at the nearest place within BLD8G.chateau.tol of that
   bearing (since 8H an octant; 8G's quarter-turn admitted the château north-west of its church) that clears the drawn roads, streams, trees and
   the church, its centre in the town's place, and no drawn road or stream between it and its church (they stand together at the square's north
   end): a quarter unit at a time on 96 bearings; at one distance the bearing nearest its own, then the place standing farthest clear
   (v8Margin): a layout. None (empty parts) where no such place lies within BLD8G.chateau.near: planBuildings8g then tries the church's next place */
function chateauPlan8g(ch,trees){
  var B=BLD8G.chateau, n=v8North(), e=v8East(), sw=[-(e[0]+n[0])/Math.SQRT2,-(e[1]+n[1])/Math.SQRT2], along=[-sw[1],sw[0]], tF=Math.atan2(along[1],along[0]), tW=Math.atan2(sw[1],sw[0]);
  function parts(c){ var P=[{R:v8Rect(c[0],c[1],tF,B.w/2,B.d/2), h:B.h, part:"chateau main range"}];
    [-1,1].forEach(function(s){ var x=c[0]+along[0]*s*(B.w/2-B.wing[0]/2)-sw[0]*(B.d/2+B.wing[1]/2), z=c[1]+along[1]*s*(B.w/2-B.wing[0]/2)-sw[1]*(B.d/2+B.wing[1]/2);
      P.push({R:v8Rect(x,z,tW,B.wing[1]/2,B.wing[0]/2), h:B.h, part:"chateau wing"}); });
    return P; }
  var segs=v8NearSegs([ch.x,ch.z],B.near+8), ctx={placed:[{R:ch.R}], segs:segs, trees:trees.filter(function(t){ return Math.hypot(t[0]-ch.x,t[2]-ch.z)<B.near+12; })};
  for(var r=0.25;r<=B.near+1e-9;r+=0.25){ var best=null;
    for(var q=0;q<96;q++){ var a=q/96*Math.PI*2, de=Math.cos(a)*r, dn=Math.sin(a)*r, az=(Math.atan2(de,dn)*180/Math.PI+360)%360, dev=Math.abs(((az-B.bearing)%360+540)%360-180);
      if(dev>B.tol+1e-9) continue;   /* within the tolerance of its bearing today */
      var c=[ch.x+e[0]*de+n[0]*dn, ch.z+e[1]*de+n[1]*dn];
      if(!v8Foot(c[0],c[1])) continue;   /* its centre in the town's place */
      if(v8Between(ch.x,ch.z,c[0],c[1],segs)) continue;   /* no drawn road or stream between it and its church */
      var P=parts(c), m=Infinity, ok=true;
      for(var i=0;i<P.length&&ok;i++){ if(v8Clear(P[i].R,ctx)) ok=false; else m=Math.min(m,v8Margin(P[i].R,ctx)); }
      if(ok&&(!best||dev<best.dev-1e-9||(Math.abs(dev-best.dev)<=1e-9&&m>best.m+1e-9))) best={P:P, m:m, dev:dev, moved:{dx:c[0]-ch.x, dz:c[1]-ch.z, off:r, de:de, dn:dn, az:az, dev:dev}}; }
    if(best) return {parts:best.P, moved:best.moved}; }
  return {parts:[], moved:null}; }
/* does a drawn road's or stream's centre line (v8NearSegs) cross the segment between two points? */
function v8Between(ax,az,bx,bz,segs){ for(var k=0;k<segs.length;k++){ var s=segs[k]; if(v8Cross(ax,az,bx,bz,s.ax,s.az,s.bx,s.bz)) return true; } return false; }
/* the church at Austerlitz as the church topography (1860) describes it, finished in 1790: a temple's front, six columns under a pediment,
   its portico to the south and its altar to the north, its one tower behind the altar no higher than its tiled roof; drawn in place of the
   build's spired church there (BUILDINGS.austerlitz.church). Sizes DESIGN; its axis true north-south */
function templeParts8g(x,z){
  var n=v8North(), tN=Math.atan2(n[1],n[0]), L=3.6, Wd=2.3, h=1.9, P=[];
  function at(dn,de){ var e=v8East(); return [x+n[0]*dn+e[0]*de, z+n[1]*dn+e[1]*de]; }
  var nave=at(0,0); P.push({R:v8Rect(nave[0],nave[1],tN,L/2,Wd/2), h:h, part:"church nave", roof:"tile"});
  var tw=at(L/2+0.45,0); P.push({R:v8Rect(tw[0],tw[1],tN,0.45,0.5), h:h+BLD8G.pitch.tile*Wd/2*BLD8G.over[0]*0.98, part:"church tower", roof:null});
  for(var i=0;i<6;i++){ var c=at(-L/2-0.42,(i-2.5)*Wd/6); P.push({R:v8Rect(c[0],c[1],tN,0.08,0.08), h:h, part:"church column", roof:null}); }
  var pe=at(-L/2-0.42,0); P.push({R:v8Rect(pe[0],pe[1],tN+Math.PI/2,Wd/2,0.5), h:0, base:h, part:"church pediment", roof:"tile", gable:true});
  return P; }
/* the churchyard's wall at Telnitz (BUILDINGS.telnitz.churchyard: walled in 1805, the French defending it): round the church at a design
   distance, a gate in its side toward the village's point */
function churchyard8g(ch,cc){
  var B=BLD8G.wall, R=ch.R, a=R.a, b=R.b, c=Math.cos(R.t), s=Math.sin(R.t), segs=[];
  var sides=[[[a,-b],[a,b]],[[a,b],[-a,b]],[[-a,b],[-a,-b]],[[-a,-b],[a,-b]]].map(function(q){ return q.map(function(p){ return [R.x+c*p[0]-s*p[1], R.z+s*p[0]+c*p[1]]; }); });
  var gate=-1, gd=1e9; sides.forEach(function(q,i){ var mx=(q[0][0]+q[1][0])/2, mz=(q[0][1]+q[1][1])/2, d=Math.hypot(mx-cc[0],mz-cc[1]); if(d<gd){ gd=d; gate=i; } });
  sides.forEach(function(q,i){ var dx=q[1][0]-q[0][0], dz=q[1][1]-q[0][1], L=Math.hypot(dx,dz), t=Math.atan2(dz,dx);
    var pieces=i===gate?[[0,L/2-0.35],[L/2+0.35,L]]:[[0,L]];
    pieces.forEach(function(pc){ var m=(pc[0]+pc[1])/2, l=pc[1]-pc[0]; segs.push({R:v8Rect(q[0][0]+dx/L*m,q[0][1]+dz/L*m,t,l/2,B.th/2), h:B.h, part:"churchyard wall"}); }); });
  return segs; }
/* the fences round Telnitz and Sokolnitz (BUILDINGS.fences: Schönhals, "mit Zäunen und Gräben umgeben"): panels along the edge of the
   village's place (its footprint's contour, found along rays from its point; a design inset inside it), broken where a road or a stream
   crosses it and where a building, a tree or a mere stands; the fences' course is not read, so this line is a convention */
function fences8g(name,cc,placed,trees){
  var F=BLD8G.fence, out=[], ring=[], NR=240, R0=(2.6+30*0.46)*1.6;
  for(var i=0;i<NR;i++){ var a=i/NR*Math.PI*2, c=Math.cos(a), s=Math.sin(a), lo=0, hi=R0;
    if(v8Foot(cc[0]+c*hi,cc[1]+s*hi)) continue;   /* the place runs on into another's: no edge on this ray */
    for(var k=0;k<24;k++){ var m=(lo+hi)/2; if(v8Foot(cc[0]+c*m,cc[1]+s*m)) lo=m; else hi=m; }
    ring.push([cc[0]+c*(lo-F.inset),cc[1]+s*(lo-F.inset)]); }
  if(ring.length<NR*0.8) return out;
  ring.push(ring[0]);
  var ctx={placed:placed, segs:v8NearSegs(cc,24), trees:trees.filter(function(t){ return Math.hypot(t[0]-cc[0],t[2]-cc[1])<26; })};
  var Q=resample(ring,F.len);
  for(var j=0;j<Q.length-1;j++){ var p=Q[j], q=Q[j+1], dx=q[0]-p[0], dz=q[1]-p[1], L=Math.hypot(dx,dz); if(L<0.2) continue;
    var R=v8Rect((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(dz,dx),L/2,0.05);
    if(v8Clear(R,ctx)||BANK8G[name]!==undefined&&!goldbachEast(R.x,R.z)) continue;   /* January 2027: none on the brook's other bank (BANK8G) */
    out.push({R:R, h:F.h, part:"fence", ends:[p,q]}); }
  return out; }
/* the buildings' records: the castle and its farm, then each village (its church, its farmsteads), Austerlitz's château and church, Telnitz's
   churchyard, the fences. Each record: its footprint (R), its walls' height (h), its roof (thatch, tile or none), its walls' material, what it is
   (part) and where (village) */
function planBuildings8g(trees){
  var L=[], landmark=[];
  _v8Ice=null; _v8H=null;   /* the meres' ice as drawn at the factor the plan is made at (the default, at boot) */
  var cas=castlePlan8g(trees);
  cas.parts.forEach(function(p){ L.push({R:p.R, h:p.h, roof:"tile", wall:"plaster", part:p.part, village:"Sokolnitz", landmark:true, scale:p.scale}); landmark.push({R:p.R}); });
  VILLAGES.forEach(function(v){
    var cc=W(v[1],v[2]), extra=v[0]==="Sokolnitz"?landmark.slice():[];
    /* the church at the least move that clears it and leaves the village its farmsteads (of its places clear, the nearest first; at
       Austerlitz the château with it), the farmsteads planned from their first size where one of those places lets the village hold them all,
       else from the next (v8PlanAt: each plot smaller only where it must be): the farmsteads' size kept before the church's least move */
    var cands=churchPlan8g(v,trees,extra)||[], ch=null, chat=null, P=null, done=false, cts=[];
    if(!(cands.length&&cands[0].kind==="temple")) cands=cands.slice(0,V8CANDS);
    /* at Austerlitz (since 8H) a place of the church is taken only where its château finds a place within its tolerance (chateauPlan8g) */
    for(var k=0; k<3&&!done; k++) for(var ci=0; ci<Math.max(1,cands.length)&&!done; ci++){ var c=cands[ci]||null, ex=extra.slice(), ct=null;
      if(c&&c.kind==="temple"){ ct=cts[ci]||(cts[ci]=chateauPlan8g(c,trees)); if(!ct.parts.length) continue; ct.parts.forEach(function(p){ ex.push({R:p.R}); }); }
      var Q=villagePlan8g(v,trees,ex,c,k);
      if(!P||Q.farms.length>P.farms.length){ P=Q; ch=c; chat=ct; }
      if(P.farms.length>=v[3]) done=true; }
    if(!P){ ch=cands[0]||null; chat=null; P=villagePlan8g(v,trees,extra.slice(),ch,0); }   /* no place of the church leaves the château one: the town without it (the self-test fails it) */
    if(chat) chat.parts.forEach(function(p){ extra.push({R:p.R}); });
    if(chat) chat.parts.forEach(function(p){ L.push({R:p.R, h:p.h, roof:"tile", wall:"plaster", part:p.part, village:v[0], landmark:true}); });
    if(ch){
      if(ch.kind==="temple") templeParts8g(ch.x,ch.z).forEach(function(q){ q.village=v[0]; q.wall=q.part==="church column"?"stone":"plaster"; q.church=true; q.landmark=true; if(q.part==="church nave") q.templeR=ch.R; L.push(q); });
      else L.push({church:ch.kind, scale:ch.scale, x:ch.x, z:ch.z, off:ch.off, village:v[0], part:ch.kind==="chapel"?"chapel":"church", R:ch.R, landmark:true});
      if(v[0]==="Telnitz") churchyard8g(ch,cc).forEach(function(q){ q.village=v[0]; q.wall="stone"; q.roof=null; q.landmark=true; L.push(q); }); }
    L.places=(L.places||{}); L.places[v[0]]={church:ch?{kind:ch.kind,dx:ch.dx,dz:ch.dz,off:ch.off}:null, chateau:chat&&chat.moved?{dx:chat.moved.dx,dz:chat.moved.dz,off:chat.moved.off}:null};
    var town=v[0]==="Austerlitz";
    P.farms.forEach(function(f,i){ var roof=town?"tile":(f.roof<BLD8G.tile?"tile":"thatch");
      L.push({R:f.long.R, h:f.h, roof:roof, wall:"plaster", part:"long range", village:v[0], farm:i, chimney:f.chimney, street:f.front, side:f.side});
      if(f.street) L.push({R:f.street.R, h:f.h, roof:roof, wall:"plaster", part:"street range", village:v[0], farm:i});
      if(f.rear) L.push({R:f.rear.R, h:f.rear.h, roof:roof, wall:f.rear.timber?"timber":"plaster", part:"rear building", village:v[0], farm:i}); });
    var B=(typeof BUILDINGS!=="undefined"&&BUILDINGS.fences)||{};
    if(B[v[0]]&&!B[v[0]].gen){ var placed=L.filter(function(q){ return q.village===v[0]&&q.R; }).map(function(q){ return {R:q.R}; });
      fences8g(v[0],cc,placed,trees).forEach(function(q){ q.village=v[0]; q.wall="fence"; q.roof=null; L.push(q); }); }
    L.plans=(L.plans||{}); L.plans[v[0]]=P; });
  return L; }
/* the timber of the buildings the sketches draw in yellow (wooden, by the 1824 Instruction): boards, a wide door; and the thatch: a straw
   ground with its courses. Colours in LAND_COL; DESIGN */
var _barnTex=null, _thatchTex=null;
function timberTexture(){
  if(_barnTex) return _barnTex;
  var c=document.createElement("canvas"); c.width=128; c.height=64; var x=c.getContext("2d"), T=LAND_COL.timberTex;
  x.fillStyle=hexCss(T.board); x.fillRect(0,0,128,64);
  for(var i=0;i<16;i++){ x.fillStyle="rgba("+T.seam+","+(0.35+hash2(i,3)*0.25)+")"; x.fillRect(i*8,0,1,64);
    x.fillStyle="rgba(255,255,255,"+(hash2(i,5)*0.07)+")"; x.fillRect(i*8+1,0,7,64); }
  x.fillStyle=hexCss(T.door); x.fillRect(46,22,36,42);
  x.fillStyle="rgba("+T.seam+",0.5)"; x.fillRect(63,22,2,42);
  var g=x.createLinearGradient(0,0,0,10); g.addColorStop(0,T.eave[0]); g.addColorStop(1,T.eave[1]); x.fillStyle=g; x.fillRect(0,0,128,10);
  _barnTex=ctexS(c); return _barnTex;
}
function thatchTexture(){
  if(_thatchTex) return _thatchTex;
  var c=document.createElement("canvas"); c.width=128; c.height=128; var x=c.getContext("2d"), T=LAND_COL.thatchTex;
  x.fillStyle=hexCss(T.ground); x.fillRect(0,0,128,128);
  for(var i=0;i<1400;i++){ x.fillStyle="rgba("+T.straw+","+(0.05+hash2(i,11)*0.10)+")"; x.fillRect(hash2(i,12)*128,hash2(i,13)*128,1,3+hash2(i,14)*7); }
  for(var r=0;r<8;r++){ x.fillStyle="rgba("+T.course+","+(0.10+(r%2)*0.05)+")"; x.fillRect(0,r*16+12,128,4); }
  _thatchTex=ctexS(c); return _thatchTex;
}
var barnMesh=null, plinthMesh=null, thatchMesh=null, stoneMesh=null, fenceMesh=null;
function buildSettlements(scene){
  var t0=(typeof performance!=="undefined")?performance.now():0;
  var WP=woodsPlan(), trees=WP.broad.concat(WP.conif);   /* the woods' and the villages' trees, as buildWoods places them */
  BLDG=planBuildings8g(trees);
  var wallGeo=new THREE.BoxGeometry(1,1,1);
  /* a gable roof: a triangular prism the width of the house, ridge along its length */
  var roofGeo=(function(){
    var sh=new THREE.Shape(); sh.moveTo(-0.5,0); sh.lineTo(0.5,0); sh.lineTo(0,0.5); sh.lineTo(-0.5,0);
    var g=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false});
    g.translate(0,0,-0.5);
    g.computeVertexNormals();
    return g;
  })();
  var chimneyGeo=new THREE.BoxGeometry(0.22,0.5,0.22), spireGeo=new THREE.ConeGeometry(0.62,3.2,6);
  /* a fence's panel along its local x: two rails and three posts, merged (one draw call for every panel) */
  var fenceGeo=mergeParts([{geo:new THREE.BoxGeometry(1,0.035,0.03),p:[0,0.62,0],s:[1,1,1]},{geo:new THREE.BoxGeometry(1,0.035,0.03),p:[0,0.3,0],s:[1,1,1]},
    {geo:new THREE.BoxGeometry(0.05,1,0.05),p:[-0.47,0.5,0],s:[1,1,1]},{geo:new THREE.BoxGeometry(0.05,1,0.05),p:[0,0.5,0],s:[1,1,1]},{geo:new THREE.BoxGeometry(0.05,1,0.05),p:[0.47,0.5,0],s:[1,1,1]}]);
  var n={wall:0,barn:0,plinth:0,tile:0,thatch:0,chim:0,spire:0,stone:0,fence:0};
  BLDG.forEach(function(b){
    if(b.church==="spired"||b.church==="chapel"){ b.iw=[n.wall++,n.wall++]; b.ip=[n.plinth++,n.plinth++]; b.is=n.spire++; return; }
    if(b.wall==="fence"){ b.iF=n.fence++; return; }
    if(b.wall==="stone"){ b.iS=n.stone++; return; }
    if(b.part==="church pediment"){ b.ir=n.tile++; return; }
    if(b.wall==="timber") b.ib=n.barn++; else b.iw=n.wall++;
    b.ip=n.plinth++;
    if(b.roof==="tile") b.ir=n.tile++; else if(b.roof==="thatch") b.it=n.thatch++;
    if(b.chimney) b.ic=n.chim++; });
  function im(geo,mat,k,shadow){ var m=new THREE.InstancedMesh(geo,mat,Math.max(1,k)); m.count=Math.max(1,k); m.castShadow=!!shadow; m.receiveShadow=true; if(!k) m.visible=false; scene.add(m); return m; }
  houseMesh=im(wallGeo,matte({color:0xFFFFFF,flatShading:true,map:wallTexture()}),n.wall,true);   /* colour comes from each instance */
  barnMesh=im(wallGeo,matte({color:0xFFFFFF,flatShading:true,map:timberTexture()}),n.barn,true);
  plinthMesh=im(wallGeo,matte({color:LAND_COL.wallTex.plinth,flatShading:true}),n.plinth,true);
  roofMesh=im(roofGeo,matte({color:0xFFFFFF,flatShading:true,map:roofTexture(),side:THREE.DoubleSide}),n.tile,true);
  thatchMesh=im(roofGeo,matte({color:0xFFFFFF,flatShading:true,map:thatchTexture(),side:THREE.DoubleSide}),n.thatch,true);
  chimneyMesh=im(chimneyGeo,matte({color:LAND_COL.chimney,flatShading:true}),n.chim,true);
  spireMesh=im(spireGeo,matte({color:LAND_COL.spire,flatShading:true}),n.spire,true);
  stoneMesh=im(wallGeo,matte({color:LAND_COL.stone,flatShading:true}),n.stone,true);
  fenceMesh=im(fenceGeo,matte({color:LAND_COL.fence,flatShading:true}),n.fence,false);
  var C=new THREE.Color();
  BLDG.forEach(function(b,i){
    var k=(b.farm!=null?b.farm*7+b.village.length*13:i*5);
    if(b.iw!=null){ (Array.isArray(b.iw)?b.iw:[b.iw]).forEach(function(w,j){ C.setHex(LAND_COL.walls[(k+j)%4]).convertSRGBToLinear().multiplyScalar((b.part==="rear building"?0.9:1)*(0.88+0.18*((k*37+j)%11)/11)); houseMesh.setColorAt(w,C); }); }
    if(b.ib!=null){ C.setHex(LAND_COL.timber[k%3]).convertSRGBToLinear().multiplyScalar(0.88+0.2*((k*13)%7)/7); barnMesh.setColorAt(b.ib,C); }
    if(b.ir!=null){ C.setHex(LAND_COL.roofs[(k*7)%5]).convertSRGBToLinear().multiplyScalar(0.86+0.26*((k*13)%7)/7); roofMesh.setColorAt(b.ir,C); }
    if(b.it!=null){ C.setHex(LAND_COL.thatch[(k*5)%4]).convertSRGBToLinear().multiplyScalar(0.88+0.22*((k*11)%7)/7); thatchMesh.setColorAt(b.it,C); } });
  [houseMesh,barnMesh,roofMesh,thatchMesh].forEach(function(m){ if(m.instanceColor) m.instanceColor.needsUpdate=true; });
  BLDG.meshes={houses:houseMesh,barns:barnMesh,plinths:plinthMesh,roofs:roofMesh,thatch:thatchMesh,chimneys:chimneyMesh,spires:spireMesh,stone:stoneMesh,fences:fenceMesh};
  layBuildings();
  BLDG.ms=(typeof performance!=="undefined")?performance.now()-t0:0;
}
/* each building seated on the drawn ground (groundY) under its footprint, at the factor drawn: its floor between the ground's mean and its
   highest point (never sunk more than 0.45 of its walls' height into the slope), its plinth from below the lowest point up to the floor;
   a fence's panel and a wall's run laid from end to end on the ground. Called when built and when the drawn ground changes (rescaleWorld) */
var _bM=null, _bP=null, _bQ=null, _bS=null, _bE=null;
/* the drawn ground under a footprint: its lowest and highest points exactly (groundY is linear on each of its triangles, so they lie at the
   footprint's corners, where its edges cross a grid line or a cell's diagonal, or at a grid vertex inside it: each read), and its mean over a
   lattice of half a unit */
function bldGround(R){
  var c=Math.cos(R.t), s=Math.sin(R.t), cw=GROUND_W/GROUND_NX, cd=GROUND_D/GROUND_NZ, g0=1e9, g1=-1e9, sum=0, k=0, C=R.corners||v8Corners(R.x,R.z,R.t,R.a,R.b);
  function rd(x,z){ var y=groundY(x,z); if(y<g0) g0=y; if(y>g1) g1=y; }
  for(var e=0;e<4;e++){ var A=C[e], B=C[(e+1)%4], ax=(A[0]+GROUND_W/2)/cw, az=(A[1]+GROUND_D/2)/cd, bx=(B[0]+GROUND_W/2)/cw, bz=(B[1]+GROUND_D/2)/cd, ts=[0,1];
    [[ax,bx],[az,bz],[ax+az,bx+bz]].forEach(function(pq){ var p=pq[0], q=pq[1]; if(p===q) return; for(var kk=Math.ceil(Math.min(p,q));kk<=Math.floor(Math.max(p,q));kk++) ts.push((kk-p)/(q-p)); });
    for(var ti=0;ti<ts.length;ti++){ var u=Math.max(0,Math.min(1,ts[ti])); rd(A[0]+(B[0]-A[0])*u, A[1]+(B[1]-A[1])*u); } }
  var x0=Math.min(C[0][0],C[1][0],C[2][0],C[3][0]), x1=Math.max(C[0][0],C[1][0],C[2][0],C[3][0]), z0=Math.min(C[0][1],C[1][1],C[2][1],C[3][1]), z1=Math.max(C[0][1],C[1][1],C[2][1],C[3][1]);
  for(var i=Math.ceil((x0+GROUND_W/2)/cw);i<=Math.floor((x1+GROUND_W/2)/cw);i++) for(var j=Math.ceil((z0+GROUND_D/2)/cd);j<=Math.floor((z1+GROUND_D/2)/cd);j++){
    var gx=-GROUND_W/2+i*cw, gz=-GROUND_D/2+j*cd; if(v8BoxPt(R,gx,gz)===0) rd(gx,gz); }
  var na=Math.max(1,Math.ceil(2*R.a/0.5)), nb=Math.max(1,Math.ceil(2*R.b/0.5));
  for(i=0;i<=na;i++) for(j=0;j<=nb;j++){ var u2=-R.a+2*R.a*i/na, v2=-R.b+2*R.b*j/nb; sum+=groundY(R.x+c*u2-s*v2,R.z+s*u2+c*v2); k++; }
  return {g0:g0, g1:g1, mean:sum/k}; }
function layBuildings(){
  if(!BLDG) return;
  if(!_bM){ _bM=new THREE.Matrix4(); _bP=new THREE.Vector3(); _bQ=new THREE.Quaternion(); _bS=new THREE.Vector3(); _bE=new THREE.Euler(); }
  var M=BLDG.meshes;
  function put(mesh,i,x,y,z,ry,sx,sy,sz){ _bE.set(0,ry,0); _bQ.setFromEuler(_bE); _bP.set(x,y,z); _bS.set(sx,sy,sz); _bM.compose(_bP,_bQ,_bS); mesh.setMatrixAt(i,_bM); }
  function ridgeY(R,ridge){ var c=Math.cos(R.t), s=Math.sin(R.t); return ridge==="b"?-R.t:Math.atan2(c,s); }
  function run(mesh,i,a,b,h,th,sink){ /* a box or a panel from end a to end b on the ground, h high: its length along the slope, its height plumb
                                         (the matrix sheared, so its foot follows the ground from end to end and its posts stand upright) */
    var ya=groundY(a[0],a[1])-sink, yb=groundY(b[0],b[1])-sink, dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz)||1, w=th<0?1:th;
    _bM.set(dx,0,-dz/L*w,(a[0]+b[0])/2, yb-ya,h,0,(ya+yb)/2+(th<0?0:h/2), dz,0,dx/L*w,(a[1]+b[1])/2, 0,0,0,1); mesh.setMatrixAt(i,_bM); }
  BLDG.forEach(function(b){
    if(b.church==="spired"||b.church==="chapel"){ /* the build's church: its nave and tower boxes about its point, turned 0.1 rad, the spire on the tower (a chapel the same at its scale) */
      var k=b.scale||1, parts=[[b.x,b.z,3.4*k,2.0*k,2.4*k],[b.x-1.4*k,b.z,1.5*k,4.2*k,1.5*k]], tops=[];
      parts.forEach(function(p,j){ var R=v8Rect(p[0],p[1],-0.1,p[2]/2,p[4]/2), G=bldGround(R), floor=Math.max(G.mean,G.g1-0.45*p[3]);
        put(M.houses,b.iw[j],p[0],floor+p[3]/2,p[1],0.1,p[2],p[3],p[4]);
        var ph=Math.max(0.002,floor-G.g0+BLD8G.plinth); put(M.plinths,b.ip[j],p[0],floor-ph/2,p[1],0.1,p[2]*0.995,ph,p[4]*0.995); tops.push(floor+p[3]); });
      put(M.spires,b.is,b.x-1.4*k,tops[1]+1.4*k,b.z,0.4,k,k,k); b.floor=tops[0]-2.0*k; return; }
    if(b.iF!=null){ var ends=b.ends||[b.R.corners[0],b.R.corners[1]]; run(M.fences,b.iF,ends[0],ends[1],b.h,-1,0.03); return; }
    if(b.iS!=null&&b.part!=="church column"){ var c=Math.cos(b.R.t), s=Math.sin(b.R.t); run(M.stone,b.iS,[b.R.x-c*b.R.a,b.R.z-s*b.R.a],[b.R.x+c*b.R.a,b.R.z+s*b.R.a],b.h,2*b.R.b,0.04); return; }
    var R=b.R, G=bldGround(R), ry=ridgeY(R,b.ridge), across=b.ridge==="b"?2*R.a:2*R.b, along=b.ridge==="b"?2*R.b:2*R.a, floor=Math.max(G.mean,G.g1-0.45*Math.max(b.h,0.6));
    /* the temple on one floor, its nave's, taken over its whole footprint (so its tower stands no higher than its roof) */
    if(b.templeR){ var GT=bldGround(b.templeR); floor=Math.max(GT.mean,GT.g1-0.45*b.h); }
    else if(b.church&&b.part!=="church nave"){ var nv=BLDG.filter(function(q){ return q.village===b.village&&q.part==="church nave"; })[0]; if(nv&&nv.floor!=null) floor=nv.floor; }
    if(b.part==="church pediment"){ var nave=BLDG.filter(function(q){ return q.village===b.village&&q.part==="church nave"; })[0];
      var fl=nave?nave.floor:floor, rise=BLD8G.pitch.tile*across/2;
      put(M.roofs,b.ir,R.x,fl+b.base,R.z,ry,across,rise/0.5,along); return; }
    b.floor=floor;
    if(b.iS!=null){ put(M.stone,b.iS,R.x,floor+b.h/2,R.z,ry,2*R.b,b.h,2*R.a); return; }   /* a column */
    var walls=b.ib!=null?M.barns:M.houses, wi=b.ib!=null?b.ib:b.iw;
    put(walls,wi,R.x,floor+b.h/2,R.z,ry,across,b.h,along);
    var ph=Math.max(0.002,floor-G.g0+BLD8G.plinth); put(M.plinths,b.ip,R.x,floor-ph/2,R.z,ry,across*0.995,ph,along*0.995);   /* its top at the floor */
    if(b.ir!=null||b.it!=null){ var pitch=BLD8G.pitch[b.ir!=null?"tile":"thatch"], rise=pitch*across*BLD8G.over[0]/2;
      put(b.ir!=null?M.roofs:M.thatch,b.ir!=null?b.ir:b.it,R.x,floor+b.h,R.z,ry,across*BLD8G.over[0],rise/0.5,along*BLD8G.over[1]);
      if(b.ic!=null){ /* near the street end of the long range, on its ridge (the long range's a-axis points away from the street) */
        var c2=Math.cos(R.t), s2=Math.sin(R.t), f=-0.55*R.a; put(M.chimneys,b.ic,R.x+c2*f,floor+b.h+rise*0.78+0.18,R.z+s2*f,ry,1,1,1); } } });
  for(var k in M) if(M[k]) M[k].instanceMatrix.needsUpdate=true;
}
/* the woods' and the villages' trees, placed as 2F placed them: the seed's first draws (Stage 8, implementation PR 8G: taken out of
   buildWoods unchanged, so that the buildings' plan stands clear of the trees buildWoods draws; buildWoods draws on from the seed returned) */
var _woodsPlan=null;
/* Stage 8, the follow-up 8J: the woods' random sequence (seed 77, one sequence through every wood and then the villages' trees) as 8H drew it:
   its state at the start of each wood 8H drew, keyed by the wood's centre (map units), and at the start of the villages' trees. A wood kept as 8H
   had it starts from its own state again, a wood traced or added since draws on from where the sequence stands, and the villages' trees start
   from theirs: so an edit of one wood (8J's pheasantry, 8J's park, 8K's wood above Holubitz) leaves every other wood's trees and the villages'
   trees where they were, and with them the buildings' plans, which keep clear of those trees (planBuildings8g). Until 8J the sequence ran on
   through the woods, so that a change to any one of them moved every later wood's trees, the villages' trees and, through them, the buildings
   of villages far from it (measured: 10 villages re-planned by 8J's woods alone, 11 by 8K's). The trees' habits, turns and the scrub, drawn from
   the sequence's end in buildWoods, are not held (a presentation only; the buildings do not read them). Read from 8H's world.js
   (tools/stage8/woods-rs-8j.js). banks: the state where the streams' bank scrub starts (buildWoods), as the build before the seven woods went drew it
   (2 January 2027; tools/post-audit/woods-compare.js): the bushes along the Goldbach and the Litava stay where they were; 366914749 on #149's ground, 3765887741 on the
   real ground's build (8e762f9f) */
var WOODS_RS={"236,385":77, "551,151":2241407629, "353,55":2344916145, "76,396":2762469959, "229,253":567140043, "235,64":2664461513, "461,151":1510807815,
  "198,478":665407533, "611,305":1369736033, "394,423":3987622831, villages:698511017, banks:3765887741};
function woodsPlan(){
  if(_woodsPlan) return _woodsPlan;
  var seed=77; function rnd(){ seed=(seed*1664525+1013904223)%4294967296; return seed/4294967296; }
  var broad=[],conif=[];
  /* Stage 2F (owner, on the 2E review): a wood's trees stand inside the wood as the model's land cover has it, where
     drawnCover is wood, so the landscape, the ground's cover and the paper map's woods agree. That cover is buildCover's
     unrotated ellipse, ending at about 0.89 of the wood's radii, less what a village, water or marsh takes from it (coverClass);
     before 2F the trees filled the ellipse turned by WOODS.rot, to its radii. The same number of trees per wood (WOODS.n). */
  WOODS.forEach(function(wd){
    var rs=WOODS_RS[wd.c[0]+","+wd.c[1]]; if(rs!==undefined) seed=rs;   /* 8J: a wood kept as 8H drew it starts from its state in 8H's sequence */
    var c=W(wd.c[0],wd.c[1]), guard=0, pw=wd.poly?polyWorld(wd):null;   /* 8J: a wood traced from a period map, inside its outline */
    for(var i=0;i<wd.n;i++){
      var u=rnd()*2-1, v=rnd()*2-1, x, z;
      if(pw){ x=(pw.box[0]+pw.box[2])/2+u*(pw.box[2]-pw.box[0])/2; z=(pw.box[1]+pw.box[3])/2+v*(pw.box[3]-pw.box[1])/2; }
      else { x=c[0]+u*wd.rx*0.5; z=c[1]+v*wd.ry*0.5; }
      if((pw?!inPolyW(x,z,pw):u*u+v*v>1)||drawnCover(x,z)!==4){ if(++guard<wd.n*20){ i--; } continue; }
      var s=0.7+rnd()*0.65;
      (rnd()<wd.conifer?conif:broad).push([x,displayHeight(x,z),z,s,"wood"]);
    }
  });
  seed=WOODS_RS.villages;   /* 8J: the villages' trees from their state in 8H's sequence */
  VILLAGES.forEach(function(v){
    if(v[3]<7) return;
    var cc=W(v[1],v[2]), R=2.6+v[3]*0.46;
    for(var i=0;i<Math.round(v[3]*1.1);i++){
      var a=rnd()*Math.PI*2, r=R*(1.05+rnd()*0.45);
      var x=cc[0]+Math.cos(a)*r, z=cc[1]+Math.sin(a)*r*0.75;
      var tr=0.5+rnd()*0.3, yd=CHURCH_GROUND[v[0]]; if(yd){ yd=W(yd[0],yd[1]); if(Math.hypot(x-yd[0],z-yd[1])<3.2) continue; }   /* none on the churchyard's ground (January 2027) */
      broad.push([x,displayHeight(x,z),z,tr,"village"]);   /* a village's trees and orchards, round it: not a wood */
    }
  });
  return (_woodsPlan={broad:broad, conif:conif, seed:seed});
}
/* Stage 8, the follow-up 8J (decision 259 (a); GARDENS): the château's garden at Austerlitz drawn as rows of trees on its long axis: four rows, two
   along its long sides and two flanking its middle walk, a tree every 0.9 units, inside its outline, west of the château as the planner draws it
   (its parts' farthest west along the axis, less 1 unit: the château stands at the garden's east end, its place a layout of the town's), clear of
   every building and of the drawn roads and streams as a farmstead keeps clear of a tree (VILL8G.clear.tree). The rows, their number and the
   spacing are a design convention (DESIGN): the 1826 sketch and the Second Survey draw rows of trees in compartments, not counted here, and the
   planting in 1805 is not established. Kind "garden": not a wood's, not a village's */
function gardenTrees(bldg){
  var out=[], B=(bldg||[]).filter(function(b){ return b&&b.R; });
  GARDENS.forEach(function(g){
    var P=polyWorld(g), a=W(g.axis[0][0],g.axis[0][1]), b=W(g.axis[1][0],g.axis[1][1]), L=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L, vx=-uz, vz=ux, hw=0;
    P.forEach(function(q){ hw=Math.max(hw,Math.abs((q[0]-a[0])*vx+(q[1]-a[1])*vz)); });
    var end=L; B.forEach(function(q){ if(!/^chateau/.test(q.part||"")) return; q.R.pts.forEach(function(p){ var u=(p[0]-a[0])*ux+(p[1]-a[1])*uz; if(u>0&&u<end) end=u; }); });
    var segs=v8NearSegs([(a[0]+b[0])/2,(a[1]+b[1])/2],L/2+hw+2);
    [-0.82,-0.28,0.28,0.82].forEach(function(f,row){ for(var u=0.6;u<=end-1;u+=0.9){
      var x=a[0]+ux*u+vx*f*hw, z=a[1]+uz*u+vz*f*hw, sc=0.6+0.2*hash2(row*131+Math.round(u*10),977), lt=VILL8G.clear.tree+0.45*sc, ok=inPolyW(x,z,P);
      for(var i=0;ok&&i<B.length;i++){ var R=B[i].R; if(Math.abs(R.x-x)<R.a+R.b+lt&&Math.abs(R.z-z)<R.a+R.b+lt&&v8BoxPt(R,x,z)<lt) ok=false; }
      for(var k=0;ok&&k<segs.length;k++){ var o=segs[k]; if(segDist(x,z,o.ax,o.az,o.bx,o.bz)<o.h+o.c+0.45*sc) ok=false; }
      if(ok) out.push([x,displayHeight(x,z),z,sc,"garden"]); } });
  });
  return out;
}
function buildWoods(scene){
  var P=woodsPlan(), seed=P.seed; function rnd(){ seed=(seed*1664525+1013904223)%4294967296; return seed/4294967296; }
  var broad=P.broad.concat(gardenTrees(BLDG)), conif=P.conif;   /* 8J: and the château's garden, after the buildings are planned (buildSettlements) */
  var d=new THREE.Object3D();
  /* ---- silhouettes: a small kit, merged so each variant is one draw call.
     Deciduous crowns in December are bare wood: a dense mass of twig, grey-brown,
     darker than the field but never green. Conifers keep their green. ---- */
  var kit=treeKit();
  var tcol=new THREE.Color();
  var byVar=[[],[],[],[]], conVar=[[],[]];
  broad.forEach(function(t,i){ byVar[(i*7+Math.floor(t[0]*3))%4 & 3].push(t); });
  conif.forEach(function(t,i){ conVar[(i*5)%2].push(t); });
  treeMesh=new THREE.Group(); coniferMesh=new THREE.Group();
  var BARE=LAND_COL.bare;
  /* the final audits' Stage 6, WP-10 (CL-VIS-02): no tree or bush on a mere's ice. A tree or a bush whose trunk stands inside a mere's drawn disc
     (inMereDisc: four village trees and seventeen bank bushes by Satschan, none by Menitz) is not drawn; its draws are still taken from the
     sequence and every other keeps its variant, its turn, its size and its colour (its index in its list), so that every other tree and bush is
     drawn exactly as before, and nothing planned changes (the buildings are planned before the woods are drawn) */
  byVar.forEach(function(list,vi){
    var keep=list.filter(function(t){ return !inMereDisc(t[0],t[2]); });
    var im=new THREE.InstancedMesh(kit.broad[vi],matte({color:0xFFFFFF,flatShading:true,side:THREE.DoubleSide}),Math.max(1,list.length));   /* 8F: both faces (the open shells) */
    treeNear(im.material,1/TREE8F.shrink);   /* 8H: the crowns closing near the eye */
    im.castShadow=true; im.count=Math.max(1,keep.length);
    var n=0;
    list.forEach(function(t,k){
      var turn=rnd()*6.28, h=0.92+rnd()*0.22;
      if(inMereDisc(t[0],t[2])) return;
      d.position.set(t[0],t[1],t[2]); d.rotation.set(0,turn,0);
      d.scale.set(t[3],t[3]*h,t[3]); d.updateMatrix(); im.setMatrixAt(n,d.matrix);
      tcol.setHex(BARE[(k*7+vi)%5]).convertSRGBToLinear().multiplyScalar(0.84+0.30*((k*11)%9)/9);
      im.setColorAt(n,tcol); n++;
    });
    if(im.instanceColor) im.instanceColor.needsUpdate=true;
    im.userData.kinds=keep.map(function(t){ return t[4]; });
    if(keep.length) treeMesh.add(im);
  });
  var EVER=LAND_COL.conifer;
  conVar.forEach(function(list,vi){
    var im=new THREE.InstancedMesh(kit.conifer[vi],matte({color:0xFFFFFF,flatShading:true}),Math.max(1,list.length));
    var keep=list.filter(function(t){ return !inMereDisc(t[0],t[2]); }), n=0;   /* none on the ice, as above (January 2027: the Menitz mere's real shore reaches the wood beside it) */
    im.castShadow=true; im.count=Math.max(1,keep.length);
    list.forEach(function(t,k){
      var turn=rnd()*6.28, h=0.9+rnd()*0.3;
      if(inMereDisc(t[0],t[2])) return;
      d.position.set(t[0],t[1],t[2]); d.rotation.set(0,turn,0);
      d.scale.set(t[3],t[3]*h,t[3]); d.updateMatrix(); im.setMatrixAt(n,d.matrix);
      tcol.setHex(EVER[(k*5+vi)%3]).convertSRGBToLinear().multiplyScalar(0.84+0.30*((k*13)%7)/7);
      im.setColorAt(n,tcol); n++;
    });
    if(im.instanceColor) im.instanceColor.needsUpdate=true;
    im.userData.kinds=keep.map(function(t){ return t[4]; });
    if(keep.length) coniferMesh.add(im);
  });
  /* scrub: low thorn and hazel along the water and at the wood edges */
  var scrub=[], B8=(BLDG||[]).filter(function(b){ return b&&b.R; });
  function nearBuilding(x,z,lt){ for(var i=0;i<B8.length;i++){ var R=B8[i].R; if(Math.abs(R.x-x)<R.a+R.b+lt&&Math.abs(R.z-z)<R.a+R.b+lt&&v8BoxPt(R,x,z)<lt) return true; } return false; }
  /* at the wood's edge, inside it (Stage 2F): in the outer band of its cover, 0.72 to 0.89 of the radii, where drawnCover is
     wood (before 2F: a ring just outside the turned ellipse, 1.02 to 1.24 of its radii) */
  WOODS.forEach(function(wd){
    var c=W(wd.c[0],wd.c[1]), want=Math.round(wd.n*0.35), got=0, guard=0, pw=wd.poly?polyWorld(wd):null;
    while(got<want&&guard++<want*40){
      var x, z;
      if(pw){   /* 8J: a traced wood's edge, 0.25-0.85 units inside its outline */
        var e=Math.floor(rnd()*pw.length), a2=pw[e], b2=pw[(e+1)%pw.length], f=rnd(), ex=a2[0]+(b2[0]-a2[0])*f, ez=a2[1]+(b2[1]-a2[1])*f,
            L=Math.hypot(b2[0]-a2[0],b2[1]-a2[1])||1, nx=-(b2[1]-a2[1])/L, nz=(b2[0]-a2[0])/L, off=0.25+rnd()*0.6;
        x=ex+nx*off; z=ez+nz*off; if(!inPolyW(x,z,pw)){ x=ex-nx*off; z=ez-nz*off; } if(!inPolyW(x,z,pw)) continue; }
      else { var a=rnd()*6.28, r=0.72+rnd()*0.17; x=c[0]+Math.cos(a)*wd.rx*0.5*r; z=c[1]+Math.sin(a)*wd.ry*0.5*r; }
      if(drawnCover(x,z)!==4) continue;
      scrub.push([x,displayHeight(x,z),z,0.5+rnd()*0.5,"edge"]); got++;
    }
  });
  seed=WOODS_RS.banks;   /* the bank scrub from its own state, whatever woods are drawn */
  [GOLDBACH,LITAVA].forEach(function(line){
    for(var q=0;q<160;q++){
      var t=rnd(), k=Math.floor(t*(line.length-1)), p0=line[k], p1=line[Math.min(line.length-1,k+1)];
      var f=t*(line.length-1)-k, x=p0[0]+(p1[0]-p0[0])*f, z=p0[1]+(p1[1]-p0[1])*f;
      var side=rnd()<0.5?-1:1, off=2.2+rnd()*2.6;
      var dx=p1[0]-p0[0], dz=p1[1]-p0[1], L=Math.hypot(dx,dz)||1;
      x+=(-dz/L)*side*off; z+=(dx/L)*side*off;
      if(covAt(covVill,x,z)>0.3) continue;
      var sc=0.45+rnd()*0.45;
      if(line===GOLDBACH&&polyDist(x,z,line)<4.6*RIBBON_W.land.stream/2+0.45*sc) continue;   /* January 2027: off the brook itself, which now winds: a bush set off one bend may fall on the next */
      if(nearBuilding(x,z,VILL8G.clear.tree+0.45*sc)) continue;   /* 8J: clear of the buildings as drawn (the castle's at its site by the corrected brook), as the garden's rows keep clear */
      scrub.push([x,displayHeight(x,z),z,sc,"stream"]);   /* bank scrub along the streams: not a wood */
    }
  });
  var scrubKeep=scrub.filter(function(t){ return !inMereDisc(t[0],t[2]); });   /* CL-VIS-02: none on a mere's ice (above) */
  scrubMesh=new THREE.InstancedMesh(kit.scrub,matte({color:0xFFFFFF,flatShading:true,side:THREE.DoubleSide}),Math.max(1,scrubKeep.length));   /* 8F: both faces */
  treeNear(scrubMesh.material,1/TREE8F.scrubShrink);   /* 8H: the crowns closing near the eye */
  scrubMesh.castShadow=false; scrubMesh.receiveShadow=true;
  var ns=0;
  scrub.forEach(function(t,k){
    var turn=rnd()*6.28;
    if(inMereDisc(t[0],t[2])) return;
    d.position.set(t[0],t[1],t[2]); d.rotation.set(0,turn,0);
    d.scale.set(t[3],t[3]*0.8,t[3]); d.updateMatrix(); scrubMesh.setMatrixAt(ns,d.matrix);
    tcol.setHex(LAND_COL.scrub[k%3]).convertSRGBToLinear().multiplyScalar(0.85+0.3*((k*7)%5)/5);
    scrubMesh.setColorAt(ns,tcol); ns++;
  });
  if(scrubMesh.instanceColor) scrubMesh.instanceColor.needsUpdate=true;
  scrubMesh.userData.kinds=scrubKeep.map(function(t){ return t[4]; });
  scene.add(treeMesh); scene.add(coniferMesh); scene.add(scrubMesh);
  treeMesh.children.concat(coniferMesh.children,[scrubMesh]).forEach(seatInstances);
}

/* geometry kit: low-poly crowns merged with their trunks; four bare deciduous
   habits, two conifers, one bush.
   Stage 8, implementation PR 8F (decision 247 (a): "airier deciduous silhouettes, restrained variation"; docs/STAGE8_SPEC.md sections 7.3 and 18):
   the four deciduous habits and the bush bare and open, as the woods stand in December. Each crown a twig shell: the build's crown (its
   icosahedron and its jitter, so that its envelope, and a wood's mass from afar, are 8E's), a share of its faces kept by a seeded choice
   (TREE8F.keep) and each shrunk toward its centre (TREE8F.shrink), so that the shell is perforated and its far side, the sky, the ground and
   the troops beyond show through; inside it the trunk forks into four main limbs toward the crown, one into each lesser crown, each limb ending
   in two twigs toward the shell. Drawn on both faces (the shell's inside is seen through its gaps), opaque: nothing sorted, no alpha, its
   shadow its own shape. Each habit's triangles fewer than 8E's (the self-test holds them against 8E's kit). The conifers are 8E's (their
   shares the build's, pending evidence). Design values, chosen from the prototypes measured first (tools/stage8/protos/woods.js's t-airy;
   tools/stage8/woods-8f.js; docs/STAGE8_SPEC.md section 18) */
var TREE8F={keep:0.42, shrink:0.7, scrubKeep:0.45, scrubShrink:0.72};
function mergeParts(parts){
  var P=[],N=[];
  parts.forEach(function(pt){
    var g=pt.geo.index ? pt.geo.toNonIndexed() : pt.geo;   /* icosahedra arrive non-indexed */
    g.computeVertexNormals();
    var pa=g.attributes.position.array, na=g.attributes.normal.array;
    var sx=pt.s[0],sy=pt.s[1],sz=pt.s[2], ox=pt.p[0],oy=pt.p[1],oz=pt.p[2];
    for(var i=0;i<pa.length;i+=3){
      P.push(pa[i]*sx+ox, pa[i+1]*sy+oy, pa[i+2]*sz+oz);
      var nx=na[i]/sx, ny=na[i+1]/sy, nz=na[i+2]/sz, L=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
      N.push(nx/L,ny/L,nz/L);
    }
  });
  var out=new THREE.BufferGeometry();
  out.setAttribute("position",new THREE.Float32BufferAttribute(P,3));
  out.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));
  return out;
}
var _kit=null;
function treeKit(){
  if(_kit) return _kit;
  var trunk=new THREE.CylinderGeometry(0.11,0.16,1,5), cone=new THREE.ConeGeometry(1,1,7);
  var T=function(h){ return {geo:trunk,p:[0,h/2,0],s:[1,h,1]}; };
  /* 8F: the habits' crowns as 8E drew them (the seed of each crown's jitter, its centre and its radii) and their trunks' heights */
  var HAB=[{T:1.1, cr:[[1,[0,2.0,0],[1.25,1.05,1.25]],[2,[0.55,2.35,0.2],[0.75,0.7,0.75]],[3,[-0.5,2.25,-0.3],[0.7,0.62,0.7]]]},   /* round-headed oak */
           {T:1.5, cr:[[2,[0,2.4,0],[0.95,1.1,0.95]],[3,[0.1,3.4,0.1],[0.7,0.85,0.7]]]},                                      /* tall lime, two storeys of crown */
           {T:0.8, cr:[[3,[0,1.6,0],[1.55,0.85,1.45]],[1,[0.8,1.7,0],[0.7,0.55,0.7]],[2,[-0.75,1.65,0.3],[0.65,0.5,0.65]]]}, /* squat, wide-spreading */
           {T:1.2, cr:[[2,[0,2.4,0],[0.62,1.5,0.62]],[3,[0,3.5,0],[0.45,0.8,0.45]]]}];                                     /* poplar-like, narrow and tall */
  _kit={
    broad:HAB.map(function(h,vi){ var P=[]; treeLimbs(P,h,vi); var a=P.length; h.cr.forEach(function(C){ treeShell(P,C[0],C[1],C[2],TREE8F.keep,TREE8F.shrink); }); return treeNearGeo(treeGeo(P),P,a); }),
    conifer:[
      mergeParts([T(0.6),{geo:cone,p:[0,2.3,0],s:[0.95,3.4,0.95]},{geo:cone,p:[0,1.35,0],s:[1.25,1.4,1.25]}]),
      mergeParts([T(0.9),{geo:cone,p:[0,3.0,0],s:[0.8,4.2,0.8]}])
    ],
    scrub:(function(){ var P=[]; treePrism(P,[0,0,0],[0.05,0.55,0],0.05,0.02,3); treePrism(P,[0.1,0,0.05],[0.55,0.45,0.2],0.04,0.016,3); var a=P.length;
      treeShell(P,1,[0,0.5,0],[1,0.6,0.9],TREE8F.scrubKeep,TREE8F.scrubShrink); treeShell(P,1,[0.6,0.4,0.2],[0.6,0.45,0.55],TREE8F.scrubKeep,TREE8F.scrubShrink); return treeNearGeo(treeGeo(P),P,a); })()
  };
  return _kit;
}
/* 8F: a tapered prism from p0 to p1 (radii r0, r1, n sides, turned by tw), its triangles wound outward */
function treePrism(P,p0,p1,r0,r1,n,tw){
  var ax=p1[0]-p0[0], ay=p1[1]-p0[1], az=p1[2]-p0[2], L=Math.hypot(ax,ay,az)||1; ax/=L; ay/=L; az/=L;
  var hx=Math.abs(ay)<0.9?0:1, hy=Math.abs(ay)<0.9?1:0, ux=hy*az, uy=-hx*az, uz=hx*ay-hy*ax, ul=Math.hypot(ux,uy,uz)||1; ux/=ul; uy/=ul; uz/=ul;
  var vx=ay*uz-az*uy, vy=az*ux-ax*uz, vz=ax*uy-ay*ux, ring=function(p,r,i){ var a=2*Math.PI*i/n+(tw||0), c=Math.cos(a)*r, s=Math.sin(a)*r; return [p[0]+ux*c+vx*s, p[1]+uy*c+vy*s, p[2]+uz*c+vz*s]; };
  for(var i=0;i<n;i++){ var a0=ring(p0,r0,i), a1=ring(p0,r0,i+1), b0=ring(p1,r1,i), b1=ring(p1,r1,i+1);
    P.push(a0[0],a0[1],a0[2], a1[0],a1[1],a1[2], b1[0],b1[1],b1[2], a0[0],a0[1],a0[2], b1[0],b1[1],b1[2], b0[0],b0[1],b0[2]); }
}
/* 8F: a crown's twig shell: 8E's crown (crown(seed): the icosahedron, detail 2, pushed in and out by the same hash), its faces kept by a seeded
   choice (a share keep) and each shrunk toward its own centre (shrink), placed at c with the radii s */
function treeShell(P,seed,c,s,keep,shrink){
  var g=new THREE.IcosahedronGeometry(1,2), pa=g.attributes.position.array.slice(); g.dispose();
  for(var i=0;i<pa.length;i+=3){ var k=0.78+0.44*hash2(Math.round(pa[i]*13+seed),Math.round(pa[i+1]*7+pa[i+2]*11)); pa[i]*=k; pa[i+1]*=k*0.92; pa[i+2]*=k; }
  for(var f=0;f<pa.length/9;f++){ if(hash2(f*7+seed*131,seed*17+3)>keep) continue;
    var o=f*9, cx=(pa[o]+pa[o+3]+pa[o+6])/3, cy=(pa[o+1]+pa[o+4]+pa[o+7])/3, cz=(pa[o+2]+pa[o+5]+pa[o+8])/3;
    for(var v=0;v<3;v++){ var q=o+v*3; P.push(c[0]+s[0]*(cx+(pa[q]-cx)*shrink), c[1]+s[1]*(cy+(pa[q+1]-cy)*shrink), c[2]+s[2]*(cz+(pa[q+2]-cz)*shrink)); } }
}
/* 8F: the trunk to its fork, four main limbs into the main crown and one into each lesser crown, each limb ending in two twigs toward its shell;
   each limb's direction a seeded jitter (vi the habit) */
function treeLimbs(P,h,vi){
  var F=[0,h.T,0]; treePrism(P,[0,0,0],F,0.16,0.11,6);
  h.cr.forEach(function(C,ci){ var c=C[1], s=C[2], nL=ci===0?4:1;
    for(var k=0;k<nL;k++){ var a=(ci===0?Math.PI/4+k*Math.PI/2:Math.atan2(c[2],c[0]))+0.5*(hash2(vi*17+ci*5+k,11)-0.5), e=ci===0?0.55+0.25*hash2(vi*13+k,5):0.0;
      var tip=ci===0?[c[0]+Math.cos(a)*s[0]*0.55, c[1]+(e-0.2)*s[1]*0.6, c[2]+Math.sin(a)*s[2]*0.55]:[c[0],c[1],c[2]];
      treePrism(P,F,tip,0.085,0.045,4,a);
      for(var t=0;t<2;t++){ var b=a+(t?0.6:-0.6)+0.3*(hash2(vi*29+ci*7+k*3+t,23)-0.5), up=0.35+0.4*hash2(vi*31+k*5+t,41);
        treePrism(P,tip,[c[0]+Math.cos(b)*s[0]*0.88*(ci===0?1:0.7), c[1]+up*s[1]*0.8, c[2]+Math.sin(b)*s[2]*0.88*(ci===0?1:0.7)],0.04,0.014,3,b); } } });
}
function treeGeo(P){ var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); g.computeVertexNormals(); return g; }
/* Stage 8, implementation PR 8H (docs/STAGE8_SPEC.md section 20.10; 8F's item 4, the crowns close to the eye): near the eye each kept face of a
   crown grows back toward its full size about its own centre, so that close up a crown reads as a volume of facets rather than separate shards
   and shimmers less under a small move (the frame's pixels changed by half a pixel's move, 8F's measure taken over the whole frame, 10,616 to
   7,663 in a view among the crowns, section 20.10): the face at 8F's shrink (TREE8F.shrink, scrubShrink) beyond TREE8H.far units from the eye,
   at its full size within TREE8H.near, eased between; in the vertex shader, the same triangles, instances and draw calls (8F's triangles a tree
   kept). The shadows are the built crowns' (the depth material is three's own: the sun's eye is never near). Design values */
var TREE8H={near:5, far:16, U:{uTreeNear:{value:1}}};   /* U: the hook's one uniform, shared (1 as built; the self-test sets it to 0 for a frame to compare) */
/* each crown triangle's centre (its face's: 8F's shrink about the face's own centre keeps it), the limbs' and the trunk's vertices their own
   (from the shells' first float, a, on) */
function treeNearGeo(g,P,a){ var C=new Float32Array(P.length); C.set(P);
  for(var i=a;i+8<P.length;i+=9) for(var k=0;k<3;k++){ var c=(P[i+k]+P[i+3+k]+P[i+6+k])/3; C[i+k]=c; C[i+3+k]=c; C[i+6+k]=c; }
  g.setAttribute("aFC",new THREE.Float32BufferAttribute(C,3)); return g; }
/* the hook on a crown's material: the vertex moved from its face's centre by mix(1, 1/shrink, g), g the eye's nearness (0 beyond far, 1 within near) */
/* the final audits' Stage 6, WP-10 (CL-VIS-08; owner decision 308): near the eye the closed faces showed as large faceted shards ("broken glass");
   within the same nearness each face keeps only thin twigs through its centre (two strips, TREE6.W wide, at a turn of the face's own hash), the rest
   discarded, a face at a time as the eye nears (its hash under the nearness): an alpha test in the opaque pass, nothing sorted, nothing beyond far.
   The main pass only: the sun's depth pass keeps the faces (the shadows soft). Design values */
var TREE6={W:0.035, U:{uTwig:{value:1}}};
function treeNear(mat,inv){
  mat.onBeforeCompile=function(sh){
    if(typeof atmoUniforms==="function") atmoUniforms(sh);   /* the atmosphere's uniforms (app.js), as every material gets them */
    sh.uniforms.uTreeNear=TREE8H.U.uTreeNear; sh.uniforms.uTwig=TREE6.U.uTwig;
    sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nattribute vec3 aFC; uniform float uTreeNear; varying vec3 vTnC; varying vec3 vTnP; varying float vTnG;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 tnW=modelMatrix*instanceMatrix*vec4(aFC,1.0);\n#else\nvec4 tnW=modelMatrix*vec4(aFC,1.0);\n#endif\n"+
        "float tnG=clamp(("+glslF(TREE8H.far)+"-distance(tnW.xyz,cameraPosition))/"+glslF(TREE8H.far-TREE8H.near)+",0.0,1.0); tnG=tnG*tnG*(3.0-2.0*tnG);\n"+
        "transformed=aFC+(transformed-aFC)*mix(1.0,"+glslF(+inv.toFixed(6))+",tnG*uTreeNear);\n"+
        "#ifdef USE_INSTANCING\nvTnP=(modelMatrix*instanceMatrix*vec4(transformed,1.0)).xyz;\n#else\nvTnP=(modelMatrix*vec4(transformed,1.0)).xyz;\n#endif\nvTnC=tnW.xyz; vTnG=tnG*uTreeNear;");
    sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nuniform float uTwig; varying vec3 vTnC; varying vec3 vTnP; varying float vTnG;")
      .replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\n"+
        "if(vTnG*uTwig>0.001){ vec3 tD=vTnP-vTnC; float tH=fract(sin(dot(vTnC,vec3(12.9898,78.233,37.719)))*43758.5453);\n"+
        "  vec3 tA=normalize(vec3(cos(tH*6.2832),0.6,sin(tH*6.2832))), tB=normalize(vec3(-sin(tH*6.2832),-0.3,cos(tH*6.2832)+0.2));\n"+
        "  float tL=min(length(tD-tA*dot(tD,tA)),length(tD-tB*dot(tD,tB)));\n"+
        "  if(tL>"+glslF(TREE6.W)+"&&fract(tH*7.13)<vTnG*uTwig) discard; }");
  };
  mat.customProgramCacheKey=function(){ return "tree-near-"+inv.toFixed(6); };
  return mat; }

var CONTOUR_INTERVAL=1.5, CONTOUR_INDEX=4;
/* the ground continues beyond the field, coarsely, until the fog takes it */
function buildApron(scene){
  /* its own material (Stage 2F): the ground's shader, always in its per-triangle mode (uMode 0), its colours its own */
  var mat=atlasShader(matte({vertexColors:true,flatShading:false,map:coverAtlas(),normalMap:coverNormalAtlas(),envMapIntensity:0.28,
    normalScale:new THREE.Vector2(0.45,0.45),roughness:0.94,metalness:0.0}));
  mat.userData.grain=mat.map; mat.userData.U.uMode.value=0;
  var m=new THREE.Mesh(apronGeometry(),mat);
  m.position.y=-0.35;            /* tucked just under the field's own edge */
  m.receiveShadow=true;
  scene.add(m);
  return m;
}
function apronGeometry(){
  /* January 2027: its lattice laid on the field's own edge, 6 units apart along it and close together just outside, so that the real ground's hills and valleys meet it there. Until then
     20 units everywhere, its first cells reaching up to 15 units in under the field: on the fitted relief under it everywhere, on the real ground it would stand out of the valleys */
  function lines(e,far){ var o=[], k; [0,5,11,18,26,35].forEach(function(d){ o.push(e+d); }); for(k=e+55;k<far;k+=20) o.push(k); o.push(far);
    var n=Math.round(2*e/6), L=o.slice().reverse().map(function(q){ return -q; }); for(k=1;k<n;k++) L.push(-e+2*e*k/n); return L.concat(o); }
  var LX=lines(180,860), LZ=lines(155,760), NX=LX.length-1, NZ=LZ.length-1;
  var P=[],N=[],U=[],C=[],COV=[],GN=[], s=displayScale();
  var base=lin(COVER_COL.natural[0]);
  function v(x,z){ return [x,displayHeight(x,z),z]; }
  function push(a,b,c){
    var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2], vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    var nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, L=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
    nx/=L; ny/=L; nz/=L;
    if(ny<0){ nx=-nx; ny=-ny; nz=-nz; }
    var sh=Math.max(0,(nx*-0.52+ny*0.70+nz*-0.49)/1.0);
    /* elevation from the model height: the drawn height over the drawn scale; on the flat paper map (Stage 2E) the drawn
       scale is 0, and the model height is read directly (a colour, not a drawn position) */
    var mid=s?(a[1]+b[1]+c[1])/3/s:height((a[0]+b[0]+c[0])/3,(a[2]+b[2]+c[2])/3);
    var k=0.50+0.62*(s?0.70:sh), e=Math.max(0,Math.min(1,(GEOREF.elevM(mid)-200)/123));   /* Stage 4B: no baked hillshade on the landscape's apron */
    var r=base.r*k*(0.88+0.24*e), g=base.g*k*(0.90+0.20*e), bb=base.b*k*(0.94+0.06*e);
    [a,b,c].forEach(function(q){
      P.push(q[0],q[1],q[2]); N.push(nx,ny,nz); U.push(q[0]/11,q[2]/11); C.push(r,g,bb); COV.push(0); GN.push(0,0,0,0);
    });
  }
  for(var j=0;j<NZ;j++) for(var i=0;i<NX;i++){
    var x0=LX[i], x1=LX[i+1], z0=LZ[j], z1=LZ[j+1];
    var cx=(x0+x1)/2, cz=(z0+z1)/2;
    if(Math.abs(cx)<180 && Math.abs(cz)<155) continue;     /* the field itself */
    var a=v(x0,z0), b=v(x1,z0), c=v(x1,z1), d=v(x0,z1);
    push(a,c,b); push(a,d,c);          /* counter-clockwise seen from above */
  }
  var g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));
  g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(U,2));
  g.setAttribute("color",new THREE.Float32BufferAttribute(C,3));
  g.setAttribute("cover",new THREE.Float32BufferAttribute(COV,1));
  g.setAttribute("gnd",new THREE.Float32BufferAttribute(GN,4));
  return g;
}
function buildContours(scene){
  contourGroup=new THREE.Group();
  var fine=[], index=[], n=0;
  var hmin=1e9, hmax=-1e9; for(var gi=0;gi<gridH.length;gi++){ if(gridH[gi]<hmin) hmin=gridH[gi]; if(gridH[gi]>hmax) hmax=gridH[gi]; }
  var k0=Math.floor((hmin+5)/CONTOUR_INTERVAL), k1=Math.ceil((hmax+5)/CONTOUR_INTERVAL);
  for(var kk=k0; kk<=k1; kk++){   /* the legacy lattice (-5 + k x interval) and its index lines, over the real range */
    var L=-5+kk*CONTOUR_INTERVAL;
    marchLevel(L, (((kk%CONTOUR_INDEX)+CONTOUR_INDEX)%CONTOUR_INDEX===0)?index:fine);
    n++;
  }
  function mk(arr,col,op){
    if(!arr.length) return null;
    var g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute(arr,3));
    var l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op}));
    contourGroup.add(l);
    return l;
  }
  contourGroup.userData.fine=mk(fine,LAND_COL.contour.fine,0.30);
  contourGroup.userData.index=mk(index,LAND_COL.contour.index,0.50);
  scene.add(contourGroup);
}
/* the contour lattice is model data (gridH, CONTOUR_INTERVAL); only its drawn height follows the factor */
function rebuildContours(){
  var fine=[], index=[];
  var hmin=1e9, hmax=-1e9; for(var gi=0;gi<gridH.length;gi++){ if(gridH[gi]<hmin) hmin=gridH[gi]; if(gridH[gi]>hmax) hmax=gridH[gi]; }
  var k0=Math.floor((hmin+5)/CONTOUR_INTERVAL), k1=Math.ceil((hmax+5)/CONTOUR_INTERVAL);
  for(var kk=k0; kk<=k1; kk++) marchLevel(-5+kk*CONTOUR_INTERVAL, (((kk%CONTOUR_INDEX)+CONTOUR_INDEX)%CONTOUR_INDEX===0)?index:fine);
  [["fine",fine],["index",index]].forEach(function(q){ var l=contourGroup.userData[q[0]]; if(!l) return;
    l.geometry.dispose(); var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(q[1],3)); l.geometry=g; });
}
function marchLevel(L,out){
  var lift=0.30;
  for(var j=0;j<G_NZ-1;j++){
    var z0=G_Z0+j*G_DZ, z1=z0+G_DZ;
    for(var i=0;i<G_NX-1;i++){
      var x0=G_X0+i*G_DX, x1=x0+G_DX;
      var k=j*G_NX+i;
      var a=gridH[k], b=gridH[k+1], c=gridH[k+1+G_NX], d=gridH[k+G_NX];
      var idx=(a>L?1:0)|(b>L?2:0)|(c>L?4:0)|(d>L?8:0);
      if(idx===0||idx===15||onMere((x0+x1)/2,(z0+z1)/2,0)) continue;   /* none on a mere's ice: a contour is the ground's (January 2027) */
      var t;
      t=(L-a)/((b-a)||1e-6); var ABx=x0+(x1-x0)*t, ABz=z0;
      t=(L-b)/((c-b)||1e-6); var BCx=x1,            BCz=z0+(z1-z0)*t;
      t=(L-d)/((c-d)||1e-6); var CDx=x0+(x1-x0)*t, CDz=z1;
      t=(L-a)/((d-a)||1e-6); var DAx=x0,            DAz=z0+(z1-z0)*t;
      var y=displayY(L)+lift;
      switch(idx){
        case 1: case 14: out.push(DAx,y,DAz, ABx,y,ABz); break;
        case 2: case 13: out.push(ABx,y,ABz, BCx,y,BCz); break;
        case 3: case 12: out.push(DAx,y,DAz, BCx,y,BCz); break;
        case 4: case 11: out.push(BCx,y,BCz, CDx,y,CDz); break;
        case 6: case 9:  out.push(ABx,y,ABz, CDx,y,CDz); break;
        case 7: case 8:  out.push(DAx,y,DAz, CDx,y,CDz); break;
        case 5:  out.push(DAx,y,DAz, ABx,y,ABz, BCx,y,BCz, CDx,y,CDz); break;
        case 10: out.push(ABx,y,ABz, BCx,y,BCz, CDx,y,CDz, DAx,y,DAz); break;
      }
    }
  }
}
function setContourStyle(paper){
  var f=contourGroup.userData.fine, x=contourGroup.userData.index;
  var PM=TOKENS.sym.paperMap;
  if(f){ f.material.color.copy(lin(paper?hexNumW(PM.contour.fine):LAND_COL.contour.fine)); f.material.opacity=paper?0.42:0.30; }
  if(x){ x.material.color.copy(lin(paper?hexNumW(PM.contour.index):LAND_COL.contour.index)); x.material.opacity=paper?0.62:0.50; }
  if(marshGroup&&marshGroup.userData.mat){
    marshGroup.userData.mat.color.copy(lin(paper?hexNumW(PM.marsh):LAND_COL.marsh));
    marshGroup.userData.mat.opacity=paper?0.7:0.55;
  }
  if(analysisGroup) analysisGroup.children.forEach(function(o){ if(o.userData.t) o.material.color.setHex(analysisCol(o.userData.t,paper)); });
}
function buildMarshSymbols(scene){
  marshGroup=new THREE.Group();
  var pts=[], seed=404;
  function rnd(){ seed=(seed*1664525+1013904223)%4294967296; return seed/4294967296; }
  for(var j=0;j<COV_NZ;j+=2) for(var i=0;i<COV_NX;i+=2){
    var x=COV_X0+i*COV_DX+(rnd()-0.5)*2.4, z=COV_Z0+j*COV_DZ+(rnd()-0.5)*2.4;
    if(covAt(covMarsh,x,z)<0.55) continue;
    if(rnd()>0.42) continue;
    var h=displayHeight(x,z), hl=localHeight(x,z);   /* where: the model's local relief; drawn on the display ground */
    if(hl>0.6||hl<-4.4||onMere(x,z,1)) continue;   /* none on a mere's ice (January 2027: the Satschan fringe's ellipse covers its real shore) */
    for(var r=0;r<3;r++){
      var len=1.5-r*0.42, zz=z+(r-1)*0.62;
      pts.push(x-len/2,h+0.34,zz, x+len/2,h+0.34,zz);
    }
  }
  var g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
  var m=new THREE.LineBasicMaterial({color:lin(LAND_COL.marsh),transparent:true,opacity:0.55});
  var ls=new THREE.LineSegments(g,m); marshGroup.add(ls); SEATED_GEO.push(seatGeometry(ls));
  marshGroup.userData.mat=m;
  scene.add(marshGroup);
}
/* line colours come from TOKENS.sym.analysis (with paper variants); the patterns are terrain notation */
var ANALYSIS_STYLE={
  ridge: {dash:false, tick:true},
  scarp: {dash:false, tick:true},
  valley:{dash:true,  tick:false},
  defile:{dash:false, tick:false},
  dead:  {dash:true,  tick:false}
};
function analysisCol(t,paper){ var a=TOKENS.sym.analysis[t]; return parseInt((paper?a.paper:a.line).slice(1),16); }
function buildAnalysis(scene){
  analysisGroup=new THREE.Group();
  analysisGroup.visible=false;
  TERRAIN_LINES.forEach(function(tl){
    var st=ANALYSIS_STYLE[tl.t];
    var pts=resample(M2W(tl.p),2.2);
    var verts=[];
    for(var i=0;i<pts.length-1;i++){
      if(st.dash && i%2===1) continue;
      verts.push(pts[i][0],displayHeight(pts[i][0],pts[i][1])+1.5,pts[i][1],
                 pts[i+1][0],displayHeight(pts[i+1][0],pts[i+1][1])+1.5,pts[i+1][1]);
    }
    var g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));
    var lm=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:analysisCol(tl.t,false),transparent:true,opacity:0.92}));
    lm.userData.t=tl.t; analysisGroup.add(lm); SEATED_GEO.push(seatGeometry(lm));
    if(st.tick){
      var tv=[];
      for(var k=1;k<pts.length-1;k+=2){
        var a=pts[k-1], b=pts[k+1];
        var dx=b[0]-a[0], dz=b[1]-a[1], L=Math.sqrt(dx*dx+dz*dz)||1;
        var nx=-dz/L, nz=dx/L;
        var h1=displayHeight(pts[k][0]+nx*2,pts[k][1]+nz*2), h2=displayHeight(pts[k][0]-nx*2,pts[k][1]-nz*2);
        var s=(h1<h2)?1:-1;
        var ex=pts[k][0]+nx*2.4*s, ez=pts[k][1]+nz*2.4*s;
        tv.push(pts[k][0],displayHeight(pts[k][0],pts[k][1])+1.5,pts[k][1], ex,displayHeight(ex,ez)+1.1,ez);
      }
      var g2=new THREE.BufferGeometry();
      g2.setAttribute("position",new THREE.Float32BufferAttribute(tv,3));
      var tm=new THREE.LineSegments(g2,new THREE.LineBasicMaterial({color:analysisCol(tl.t,false),transparent:true,opacity:0.6}));
      tm.userData.t=tl.t; analysisGroup.add(tm); SEATED_GEO.push(seatGeometry(tm));
    }
    var mid=pts[Math.floor(pts.length/2)];
    tl._midXZ=[mid[0],mid[1]]; tl._mid=[mid[0],displayHeight(mid[0],mid[1])+4.2,mid[1]];
  });
  scene.add(analysisGroup);
}
/* ---------------- the paper map's own symbology (Stage 2E; docs/STAGE2_SPEC.md section G.2; decisions 25 and 31) ----------------
   Drawn only on the flat paper map: the villages as flat footprints and the woods as map symbology (a tint, tree marks
   and an outline), in place of roofs, houses and 3D trees. Each is traced from the model's own land cover, so it marks the
   ground the model calls village or wood: the outline is the level of the cover field built from VILLAGES and WOODS
   (buildCover) at coverClass's threshold (village 0.55, wood 0.5), traced on a grid four times finer than the cover
   raster, which covAt interpolates. A footprint is the village's extent in the model, as schematic as the cover it comes
   from (VILLAGES gives a place and a size, not a plan); where coverClass gives water or marsh priority, the footprint is
   still drawn (owner, on the 2E review: the footprints stay the model's cover disc). Since 2F the woods are traced from the
   drawn wood class itself (drawnCover), where the ground draws wood and the trees of the landscape stand: the cover field
   less what a village, water or marsh takes from it. Nothing here is drawn on the landscape, and nothing is seated: the
   paper map's ground is flat (y 0). */
var paperGroup=null, PAPER_SYM={wood:{level:0.5,lift:0.05}, village:{level:0.55,lift:0.08}, markPx:26};
/* closed outlines of {field > level}, as rings of world [x, z]; the raster is padded with 0 so every ring closes */
/* Stage 2F: with inside(x, z) given, the outline of the region where it holds (a class of drawnCover): the grid marks each
   node in or out, and each crossing is found on its edge by bisection, to 1/256 of the step (about 0.1 m) */
function coverRings(field,level,inside){
  var st=4, nx=(COV_NX-1)*st+3, nz=(COV_NZ-1)*st+3, dx=COV_DX/st, dz=COV_DZ/st, x0=COV_X0-dx, z0=COV_Z0-dz;
  var v=new Float32Array(nx*nz), i, j;
  for(j=1;j<nz-1;j++) for(i=1;i<nx-1;i++){ var gx=x0+i*dx, gz=z0+j*dz; v[j*nx+i]=inside?(inside(gx,gz)?1:0):covAt(field,gx,gz); }
  if(inside) level=0.5;
  var pts={}, nb={};
  function P(a,b){ var k=a<b?a+"_"+b:b+"_"+a; if(!pts[k]){ var t=(level-v[a])/((v[b]-v[a])||1e-9), ia=a%nx, ja=(a-ia)/nx, ib=b%nx, jb=(b-ib)/nx;
    if(inside){ var lo=0, hi=1, ina=v[a]>level; for(var it=0;it<8;it++){ var m=(lo+hi)/2;
      if(inside(x0+(ia+(ib-ia)*m)*dx, z0+(ja+(jb-ja)*m)*dz)===ina) lo=m; else hi=m; } t=(lo+hi)/2; }
    pts[k]=[x0+(ia+(ib-ia)*t)*dx, z0+(ja+(jb-ja)*t)*dz]; } return k; }
  function S(p,q){ (nb[p]=nb[p]||[]).push(q); (nb[q]=nb[q]||[]).push(p); }
  /* corners a (i,j), b (i+1,j), c (i+1,j+1), d (i,j+1); edges 0 ab, 1 bc, 2 cd, 3 da; each case joins two edges */
  var T={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],6:[[0,2]],7:[[2,3]],8:[[2,3]],9:[[0,2]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[3,0]]};
  for(j=0;j<nz-1;j++) for(i=0;i<nx-1;i++){
    var a=j*nx+i, b=a+1, c=a+nx+1, d=a+nx, m=(v[a]>level?1:0)|(v[b]>level?2:0)|(v[c]>level?4:0)|(v[d]>level?8:0);
    if(m===0||m===15) continue;
    var E=[[a,b],[b,c],[d,c],[a,d]], L=T[m];
    if(m===5||m===10){ var mid=inside?inside(x0+(i+0.5)*dx,z0+(j+0.5)*dz):(v[a]+v[b]+v[c]+v[d])/4>level;   /* a saddle: the centre decides which corners join */
      L=(m===5)===mid?[[0,1],[2,3]]:[[3,0],[1,2]]; }
    L.forEach(function(q){ S(P(E[q[0]][0],E[q[0]][1]),P(E[q[1]][0],E[q[1]][1])); });
  }
  var seen={}, rings=[];
  Object.keys(nb).forEach(function(k0){ if(seen[k0]) return;
    var ring=[], prev=null, k=k0;
    while(k&&!seen[k]){ seen[k]=1; ring.push(pts[k]); var n=nb[k], nx2=(n[0]!==prev)?n[0]:n[1]; prev=k; k=nx2; }
    if(ring.length>=3) rings.push(ring); });
  return rings;
}
function ringInside(p,R){ var c=false; for(var i=0,j=R.length-1;i<R.length;j=i++){ var a=R[i], b=R[j];
  if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; }
/* rings to one flat mesh (outer rings with the rings nested in them as holes), and their outline */
function ringMeshes(rings,lift,fill,edge,uvOf){
  var depth=rings.map(function(r,i){ var n=0; rings.forEach(function(o,j){ if(i!==j&&ringInside(r[0],o)) n++; }); return n; });
  var P=[], U=[], I=[], Lp=[];
  rings.forEach(function(r,i){ if(depth[i]%2) return;
    var holes=rings.filter(function(o,j){ return depth[j]===depth[i]+1&&ringInside(o[0],r); });
    var V=[r].concat(holes), base=P.length/3;
    var tri=THREE.ShapeUtils.triangulateShape(r.map(function(q){ return new THREE.Vector2(q[0],q[1]); }),
      holes.map(function(h){ return h.map(function(q){ return new THREE.Vector2(q[0],q[1]); }); }));
    V.forEach(function(R){ R.forEach(function(q){ P.push(q[0],lift,q[1]); if(uvOf){ var uv=uvOf(q); U.push(uv[0],uv[1]); } }); });
    tri.forEach(function(t){ I.push(base+t[0],base+t[1],base+t[2]); });
  });
  rings.forEach(function(r){ for(var k=0;k<r.length;k++){ var a=r[k], b=r[(k+1)%r.length]; Lp.push(a[0],lift+0.01,a[1],b[0],lift+0.01,b[1]); } });
  var g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); if(uvOf) g.setAttribute("uv",new THREE.Float32BufferAttribute(U,2)); g.setIndex(I);
  var lg=new THREE.BufferGeometry(); lg.setAttribute("position",new THREE.Float32BufferAttribute(Lp,3));
  var m=new THREE.Mesh(g,fill), l=new THREE.LineSegments(lg,edge);
  m.renderOrder=l.renderOrder=2;
  return [m,l];
}
/* the tree mark: a map symbol on a transparent tile, upright on the north-up paper map */
function woodMarkTexture(){
  var cv=document.createElement("canvas"); cv.width=cv.height=64;
  var x=cv.getContext("2d"), col=TOKENS.sym.paperMap.wood.mark;
  x.strokeStyle=col; x.fillStyle=col; x.lineWidth=2.2; x.lineCap="round";
  [[18,22],[50,54]].forEach(function(c){ x.beginPath(); x.arc(c[0],c[1]-3,6.5,0,Math.PI*2); x.stroke();
    x.beginPath(); x.moveTo(c[0],c[1]+3.5); x.lineTo(c[0],c[1]+9); x.stroke(); });
  var t=ctexS(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}
function buildPaperSymbols(scene){
  paperGroup=new THREE.Group(); paperGroup.visible=false;
  var T=TOKENS.sym.paperMap, N=[GEOREF.NORTH[0],GEOREF.NORTH[1]], E=[-N[1],N[0]];
  function basic(hex,op){ return new THREE.MeshBasicMaterial({color:lin(parseInt(hex.slice(1),16)),transparent:op<1,opacity:op,depthWrite:false,fog:false,side:THREE.DoubleSide}); }
  function line(hex,op){ return new THREE.LineBasicMaterial({color:lin(parseInt(hex.slice(1),16)),transparent:op<1,opacity:op}); }
  /* woods: the tint, then the tree marks (texture coordinates east and north, so the marks stand upright), then the outline */
  var wr=coverRings(null,0,function(x,z){ return covAt(covWood,x,z)>PAPER_SYM.wood.level&&drawnCover(x,z)===4; });   /* Stage 2F: the drawn wood class */
  var wt=ringMeshes(wr,PAPER_SYM.wood.lift,basic(T.wood.fill,0.72),line(T.wood.edge,0.9));
  var marks=new THREE.MeshBasicMaterial({map:woodMarkTexture(),transparent:true,opacity:0.85,depthWrite:false,fog:false,side:THREE.DoubleSide});
  var wm=ringMeshes(wr,PAPER_SYM.wood.lift+0.005,marks,line(T.wood.edge,0),function(q){ return [q[0]*E[0]+q[1]*E[1],q[0]*N[0]+q[1]*N[1]]; });
  wm[0].userData.marks=true;
  /* villages: the footprint and its edge */
  var vr=coverRings(covVill,PAPER_SYM.village.level);
  var vt=ringMeshes(vr,PAPER_SYM.village.lift,basic(T.village.fill,0.88),line(T.village.edge,0.95));
  wt[0].userData.cover=4; vt[0].userData.cover=5;   /* the class each fill draws (the self-test's cover render, Stage 2F) */
  [wt[0],wm[0],wt[1],vt[0],vt[1]].forEach(function(o){ paperGroup.add(o); });
  paperGroup.userData={woods:wr.length, villages:vr.length, marks:wm[0], rings:{wood:wr,village:vr}};
  scene.add(paperGroup);
}
/* the tree marks keep one size on screen (PAPER_SYM.markPx px a tile) at every zoom: wpp is world units per pixel */
function paperMarkScale(wpp){ var m=paperGroup&&paperGroup.userData.marks; if(!m||!m.material.map) return;
  var k=1/(PAPER_SYM.markPx*wpp); if(Math.abs(m.material.map.repeat.x-k)>1e-6*k){ m.material.map.repeat.set(k,k); } }

/* Stage 4C: the mist sheets (Stage 0: twenty textured squares in the bottoms and one broad haze sheet, faded where the ground rose
   through them) are gone. The valley fog and the haze are drawn by every material's fog (app.js, ATMO), from the clock; the group
   stays, empty and hidden, so world.mist keeps its place. */
function buildMist(scene){
  mistGroup=new THREE.Group(); mistGroup.visible=false;
  scene.add(mistGroup);
}

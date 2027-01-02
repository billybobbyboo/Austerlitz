/* ============================================================
   AUSTERLITZ — historical dataset
   Map frame: x 0..680 (west->east, ~21.5 km), y 0..500 (north->south, ~15.8 km); GEOREF.KM_PER_MAP is the scale
   conf: A = well documented · B = sector documented, frontage approximate
         C = reconstructed from narrative, position conjectural
   ============================================================ */

var NATION = {
  fr: {name:"France",  fill:"#2E5496", edge:"#16274A", ink:"#EAF0FA", tag:"FR"},
  ru: {name:"Russia",  fill:"#3E6B4A", edge:"#1C3222", ink:"#E9F2E9", tag:"RU"},
  at: {name:"Austria", fill:"#D9D2BF", edge:"#4A4638", ink:"#2A2720", tag:"AT"}
};

/* What kind of statement a datum is. Distinct from positional confidence:
   a position can be an ESTIMATE while the event itself is a FACT. */
var CLAIM = {
  fact:  {label:"Fact",          note:"Attested in the standard accounts of the battle."},
  est:   {label:"Estimate",      note:"The event is attested; the figure or frontage shown is an estimate."},
  recon: {label:"Reconstruction",note:"Inferred from the narrative. Treat as indicative, not as evidence."},
  disputed:{label:"Disputed",    note:"The event is attested, but its hour, or the hour of part of it, is disputed: the accounts read disagree with each other or with this map's timing, or give none while this map's own texts differ; each is named, and the map keeps its timing."}
};
var CLAIM_FROM_CONF = {A:"fact", B:"est", C:"recon"};

var STATUS = {
  concealed:      {label:"Concealed",       tone:"quiet"},
  reserve:        {label:"In reserve",      tone:"quiet"},
  forming:        {label:"Forming up",      tone:"quiet"},
  observing:      {label:"Observing",       tone:"quiet"},
  fortifying:     {label:"Fortifying",      tone:"quiet"},
  holding:        {label:"Holding",         tone:"steady"},
  march:          {label:"On the march",    tone:"steady"},
  delayed:        {label:"Delayed",         tone:"warn"},
  countermarch:   {label:"Counter-marching",tone:"warn"},
  advancing:      {label:"Advancing",       tone:"active"},
  attacking:      {label:"Attacking",       tone:"active"},
  charging:       {label:"Charging",        tone:"active"},
  counterattack:  {label:"Counter-attacking",tone:"active"},
  engaged:        {label:"Heavily engaged", tone:"warn"},
  surprised:      {label:"Surprised",       tone:"warn"},
  supporting:     {label:"Supporting",      tone:"steady"},
  repulsed:       {label:"Repulsed",        tone:"bad"},
  withdrawing:    {label:"Withdrawing",     tone:"bad"},
  retreating:     {label:"Retreating",      tone:"bad"},
  encircled:      {label:"Encircled",       tone:"bad"},
  broken:         {label:"Broken",          tone:"bad"},
  captured:       {label:"Captured",        tone:"gone"},
  pursuing:       {label:"Pursuing",        tone:"active"}
};

/* ---------------- phases ---------------- */
var PHASES = [
{ id:0, t0:240, t1:420, clock:"04:00 - 07:00", label:"Deployment", title:"Dispositions in the dark",
  lede:"Napoleon has let the Pratzen plateau go, on purpose by Thiébault's account, and his right, along the lower Goldbach, is thin. Weyrother's Allied orders, read out at Krzenowitz after midnight to commanders many of whom understood them poorly, send four of five columns south-west across the French front. Fog fills the Goldbach valley. Soult's two assault divisions are standing in it, invisible from the heights.",
  events:[
    ["c. 01:00","Weyrother reads the dispositions at Kutuzov's quarters, Krzenowitz. Kutuzov dozes (Langeron)."],
    ["c. 04:00","The disposition orders the Allied columns to march at seven; Thiébault records reports through the night of the Allied left moving, judged by the noise. Liechtenstein's cavalry, misplaced on the left, must counter-march north across the front of the 4th Column; the Materialien has it ordered off only at dawn."],
    ["before dawn","Napoleon mounted at one in the morning to ride round his posts (the 30th Bulletin), and Thiébault has him on horseback long before day; the dispositions called his marshals to his bivouac for half past seven. His post, 'la butte' of the orders, is taken here to be the Zuran; the map places him there from 04:00, and the hour he took post is not established."]],
  cam:[-230,132,211,-28,0,1], mist:1.0 },

{ id:1, t0:420, t1:480, clock:"07:00 - 08:00", label:"Telnitz", title:"The Allied left opens the battle",
  lede:"Kienmayer's Austrian advance guard attacks Telnitz, the southernmost village on the Goldbach. Legrand's thin line holds the buildings and the vineyard bank above them, and the village changes hands repeatedly. Behind Kienmayer, Dokhturov's I Column is coming down off the southern end of the plateau.",
  events:[
    ["c. 07:00","Kienmayer's advance guard attacks Telnitz. According to Stutterheim the musket fire there grew very murderous, and the Szekler infantry regiment lost two thirds of its men, dead and wounded."],
    ["c. 07:00","Dokhturov's I Column leaves its camp as the disposition ordered; Kutuzov's report has it force the enemy back to Telnitz about eight, and Mikhailovsky-Danilevsky has Dokhturov begin the attack on Telnitz at half past eight."]],
  cam:[-167,62,162,-55,4,62], mist:0.98 },

{ id:2, t0:480, t1:525, clock:"08:00 - 08:45", label:"Sokolnitz", title:"Sokolnitz and the castle",
  lede:"Langeron and Przybyszewski attack Sokolnitz and its castle. On the plateau the 4th Column, which was to follow them down, still stands: in Mikhailovsky-Danilevsky cavalry crosses its path, then Kutuzov keeps it there. A gap opens between it and the 3rd Column.",
  events:[
    ["c. 08:00","Langeron attacks Sokolnitz; Przybyszewski goes for the castle."],
    ["c. 08:30","Napoleon asks Soult how long he needs to reach the heights. Twenty minutes at most, Soult answers in Thiébault's memoirs (ten in Ségur's), and Napoleon waits a further quarter of an hour. The hour is disputed: about eight in Ségur, the aide's report at half past eight in Thiébault, about nine in Stutterheim."]],
  cam:[-144,52,130,-56,4,46], mist:0.90 },

{ id:3, t0:525, t1:570, clock:"08:45 - 09:30", label:"The Pratzen", title:"Soult storms the heights",
  lede:"Saint-Hilaire and Vandamme climb out of the fog into sunlight onto a plateau the 4th Column is still crossing. Saint-Hilaire makes for the Pratzeberg south of Pratzen village, Vandamme for Stare Vinohrady, the 'old vineyards', north-east of the village. Kutuzov, riding with the 4th Column, sees the danger and begins pulling troops back. The Allied centre is being broken, but the plateau will not be firmly French until about 11:00.",
  events:[
    ["c. 08:45","Soult advances as the mist lifts: eight to nine, disputed."],
    ["c. 09:00","Friant's leading brigade comes up to the Goldbach near Telnitz: about nine in Stutterheim, in words the Moniteur's remarks of 1806 share and Schönhals repeats, after Telnitz had fallen in Mikhailovsky-Danilevsky; Davout's report has word of the attack reach him on the march about eight and gives no hour for the brigade's arrival. The division had reached Raigern overnight: about 115 km from Vienna in under two days in Sokolov, thirty-six leagues in forty-eight hours in Thiers."],
    ["c. 09:00","Thiébault's brigade clears Pratzen village; the 10e Légère pushes on for the Pratzeberg."],
    ["c. 09:15","Kutuzov orders the 4th Column to face the enemy (Stutterheim); that all of it turned about is this map's reading. Schönhals has him order its Austrian brigades to take the height; none read gives the hour; part of the II Column is recalled."],
    ["c. 09:30","Friant's leading troops retake Telnitz, then lose it again in the fog: Davout's report has the village in French hands at 09:30."]],
  cam:[-136,46,31,-6,8,-3], mist:0.16, flash:"The sun of Austerlitz, as memoirs call it" },

{ id:4, t0:570, t1:630, clock:"09:30 - 10:30", label:"Pratzeberg", title:"The crisis on the Pratzeberg",
  lede:"Kamensky's brigade, marching for Sokolnitz at the tail of Langeron's column, sees the French climbing behind it, turns about and attacks. Jurczek's Austrians join in and Saint-Hilaire is pushed back toward the crest. In the same hour, and independently, Lannes begins his advance astride the Olmütz highway in the north.",
  events:[
    ["c. 09:30","Lannes advances along the highway and meets Bagration. The two battles now run in parallel."],
    ["c. 09:45","Kamensky turns his brigade about and attacks the French on the crest. Langeron has Kamensky's word of it just after 09:30 in his memoirs, about 10:30 in his report; this map begins it at 09:15, once the French are up."],
    ["c. 10:15","Jurczek's Austrians attack the Pratzeberg; French and Austrians briefly mistake each other's identity. No source read gives the hour; Schönhals makes the attack simultaneous with Kamensky's."],
    ["c. 10:30","Langeron leaves the attack on Sokolnitz to Olsufiev, rides up to Kamensky's brigade and stays with it under fire (his report; about an hour earlier in his memoirs)."]],
  cam:[-75,38,42,7,8,12], mist:0.05 },

{ id:5, t0:630, t1:675, clock:"10:30 - 11:15", label:"Olmütz road", title:"The northern battle decided",
  lede:"Blasowitz falls. Liechtenstein's and Uvarov's horse charge the French cavalry screen and Murat answers with Nansouty's and d'Hautpoul's cuirassiers. The Santon and its eighteen guns hold the flank; in Thiers, Lannes then carries Holubitz and Krug and parts Bagration's infantry from Liechtenstein's cavalry, while in Schönhals Bagration's line is broken later, by Caffarelli's, Suchet's and d'Hautpoul's attacks. On the plateau, Saint-Hilaire's brigades carry their part of the Pratzen heights with their own charge, as Thiébault tells it, and Schönhals has Soult send Levasseur's brigade to support their right.",
  events:[
    ["c. 10:30","Blasowitz falls. No source near the event gives the hour, and the order is disputed: before Liechtenstein's uhlans charge in the Allied report printed in 1806 and in Mikhailovsky-Danilevsky, during the cavalry fights in Schönhals, after them in Thiers."],
    ["c. 10:40","The cavalry collision west of Blasowitz. Kellermann falls back through his infantry and reforms."],
    ["c. 11:00","The Pratzeberg is in French hands."]],
  cam:[-120,58,-150,34,6,-66], mist:0.0 },

{ id:6, t0:675, t1:765, clock:"11:15 - 12:45", label:"The Guard", title:"The Russian Guard's attack",
  lede:"Grand Duke Constantine commits the Guard, which Stutterheim calls the reserve of the Allied right, against the French on the plateau. In Mikhailovsky-Danilevsky the Guard infantry overthrows the first two French columns with the bayonet; in Schönhals the Life Guard Horse cuts down a battalion of the 4th Line and a light battalion of the 24th and takes the 4th's eagle, which an Allied official report, first printed in the Materialien of 1806, calls the only trophy of the day; its captor is disputed (the Life Guard Horse in Stutterheim, Chevalier Guards and cuirassiers in Marbot). Bessières brings up the Guard cavalry and Rapp charges with the chasseurs and Mamelukes; a division of Bernadotte's corps, Drouet's by his own memoir as Sokolov quotes it, meets the attack, though Thiébault counts I Corps' 2nd division among the troops that took no part.",
  events:[
    ["after 11:00","The Russian Guard attacks Vandamme; the 4th Line loses its eagle. The hour is disputed: before one by the order of the 30th Bulletin's and Mikhailovsky-Danilevsky's narratives, by about noon in Schönhals, about 13:00 in Rapp's memoirs and Ségur's."],
    ["after 11:15","Bessières and Rapp charge and meet the Chevalier Guard; Prince Repnin captured. The hour is disputed: the map draws the charge from 11:15; Rapp and Ségur put the Guard's last effort about 13:00."],
    ["c. 12:00","Napoleon is on the conquered plateau (Ségur)."],
    ["c. 12:00","Buxhowden, by his own report, has no news yet of the collapse behind him."],
    ["c. 12:30","Davout regroups and attacks; Langeron is forced back toward Sokolnitz, by Davout only in this map's reading. The hour is this map's; Mikhailovsky-Danilevsky has Napoleon order the attack at one in the afternoon."],
    ["c. 12:30","Langeron, back in Sokolnitz, sends two battalions of the Kursk regiment up to Kamensky, who still holds out on the heights; they come too late and are broken (his report). The regiment's loss is disputed: up to 1,600 men in Mikhailovsky-Danilevsky, 1,276 killed and missing in the army's return."]],
  cam:[-76,36,-1,26,6,-31], mist:0.0 },

{ id:7, t0:765, t1:870, clock:"12:45 - 14:30", label:"The wheel", title:"The centre turns south",
  lede:"With the plateau secure and the Allied right pushed back beyond Blasowitz, Napoleon turns his centre to the right. Saint-Hilaire and Vandamme come down off the heights onto the back of Buxhowden's three columns, the Guard and the grenadiers behind them, while Davout resumes the offensive from the west. Przybyszewski's column, caught between them in Sokolnitz, is surrounded.",
  events:[
    ["c. 13:00-14:00","Soult and Davout launch the converging assault on the Allied left."],
    ["c. 14:00","Sokolnitz falls, now or soon after. Most of Przybyszewski's men are lost."]],
  cam:[-160,112,-55,-20,0,59], mist:0.0 },

{ id:8, t0:870, t1:1020, clock:"14:30 - 17:00", label:"The ponds", title:"Augezd, the ponds and the ice",
  lede:"By the afternoon two ways out for the Allied left run south: past Augezd, and over the narrow dam between the frozen meres. This map reads them as ways left open, and the retreat the disposition ordered for the left, by the Turas wood, Kobelnitz and Puntowitz, as running through ground the French held. French guns on the heights fire down on the ice. The 30th Bulletin claimed twenty thousand Russians drowned here, Thiébault three to four thousand, Langeron 'many'; Schönhals, on the Telnitz priest's word, has sixty to at most a hundred. From the drained pond near Augezd General Suchet's report of 16 December 1805, in Sokolov, has thirty-six guns, 138 horses and three bodies; Napoleon's 36th Bulletin, two days earlier, forty guns and 'a great quantity of corpses'. Napoleon comes to the chapel of St Anthony above Augezd (Schönhals).",
  events:[
    ["c. 14:30","Vandamme gains the height above Augezd; the causeway comes under fire."],
    ["c. 15:00","French guns fire on the retreat over the Satschan ice. The accounts differ on the hour: Schönhals has the whole left wing past the Satschan dam by half past two; Thiébault puts the drowning in the last half hour of the firing, which ended about half an hour after three."],
    ["c. 15:30","What is left of Langeron's column struggles through the canals by Augezd; about four in his memoirs."],
    ["c. 16:00","Night begins to fall, with wet snow (Langeron). Beyond the dam some 8,000 men of the left form again (Stutterheim). Near Kobelnitz Przybyszewski is taken, at four by his own account; General Lochet has the surrender at three. The Tsar orders Bagration back to Austerlitz."],
    ["c. 16:30","Organised resistance ends, by this map's reckoning after Sokolov's end of the firing in the north; the accounts end the fighting from the Bulletin's victory decided at one to Mikhailovsky-Danilevsky's last shots between five and six. Bagration sets off for Austerlitz, by this map's reckoning; Mikhailovsky-Danilevsky has him still at Rausnitz at dusk, and Schönhals has him set off about six. The Guard stands before Austerlitz in Kutuzov's report, behind it in Mikhailovsky-Danilevsky."]],
  cam:[-122,96,2,-18,0,68], mist:0.22 },

{ id:9, t0:1020, t1:1080, clock:"After dark", label:"Reckoning", title:"The reckoning",
  lede:"The loss figures differ widely. Mikhailovsky-Danilevsky has the Russians lose up to 21,000 killed, wounded and taken and 133 guns; Schönhals has 5,922 Austrians lost, about 15,000 Russian prisoners and 5,000 to 6,000 killed and wounded; an unsigned official report, first printed in the Materialien of 1806, has 3,000 to 4,000 killed and wounded and 8,000 to 10,000 prisoners. Kutuzov's return adds up to 19,886 killed or missing, 4,579 of whom came back. The French reports, in Sokolov, count 1,305 killed, 6,940 wounded and 573 taken or missing; Sokolov himself puts the French loss at 9,000 to 9,500 and the Allied at 30,000 to 35,000. Austria signs at Pressburg on 26 December. The Confederation of the Rhine follows in July, and on 6 August 1806 Francis II lays down the imperial crown, ending the Holy Roman Empire.",
  events:[
    ["c. 18:00","Bagration is behind Austerlitz (Stutterheim); Schönhals has him set off only then."],
    ["After dark","Napoleon rides over the field and has the wounded taken up (Savary, who was with him; the 31st Bulletin), until about ten in Ségur."],
    ["2 Dec","The Allied army, beaten and in disorder, retreats by night on the road to Hungary."],
    ["26 Dec","Treaty of Pressburg: Austria cedes Venetia, Istria, Dalmatia, Tyrol and Vorarlberg."],
    ["6 Aug 1806","Francis II abdicates as Holy Roman Emperor."]],
  cam:[-220,158,206,-28,0,6], mist:0.30 }
];

/* ---------------- formations ----------------
   track keys are phase ids; values carry forward until changed.
   p = [mapX, mapY] · st = status key · obj = objective · act = what it is doing
   cf = confidence for that position
   TIMING (owner decision 40; the rule is set out above anchorList in app.js). An entry with a position is an anchor, and
   by default it is reached at its phase's START: the move into it is complete as the phase opens. An anchor reached later,
   or whose move is dated to begin at a stated time, carries tm = {at, dep (minutes of the day), gr (timing grade A/B/C),
   basis ("source" or "app narrative, unsourced"), ev (the dated statements it follows, quoted), note}. No tm is written
   without a dated statement; a range is kept as a range. moveMin = the minutes a move takes ("holds, then marches").
   THE POSITION'S GRADE (owner decision 272 (a), 8K's rule for every anchor): A only where a reading of its own documents the position then; B where a reading
   places the formation then relative to a named place (a sector); C where none does and the point is this map's sequence between documented places.
   Applied to the 44 carried A grades in the final audits' Stage 4, and on 23 December 2026 to the 37 A grades left, 36 of which named no reading
   (docs/a-grades-evidence/grades.md: each anchor's grade before and after, its reason and its readings; CHANGELOG.md). An A now names its
   reading in app.js's POS_BASIS, which test.js requires. No point, timing or text moved with the grades. */

var FORMATIONS = {

/* ======================= FRENCH ======================= */
gqg:{ ech:"army", nation:"fr", arm:"hq", desig:"G.Q.G.",
  name:"Imperial Headquarters", commander:"Emperor Napoleon I",
  staff:"Marshal Berthier, chief of staff. Gen. Songis commanding the artillery.",
  strength:null, parent:null,
  army:{men:"about 73,000", guns:139, src:"Duffy 1977, nominal; Sokolov 2006, 72,500"},
  role:"Direction of the army. Napoleon directed the battle from the height of his bivouac, taken here to be the Zuran, then from the plateau, and in the last phase from the height above Augezd by the chapel of St Anthony.",
  note:"About 73,000 French of all arms with 139 guns: an army total, not the headquarters' own. Duffy (1977) gives a nominal 73,000-75,000 with 139 pieces and an effective force perhaps as low as 60,000 (read on his text layer); Sokolov estimates 72,500 for 2 December from the returns of 22 November; Schönhals reports the French giving 65,000, and Mikhailovsky-Danilevsky has up to 90,000. Smith (1998) is cited, not read.",
  track:{
    0:{p:[177,134],st:"observing",cf:"B",obj:"Hold the right; break the Allied centre once it has committed",act:"On the height of his bivouac, taken here to be the Zuran: 'la butte' of the orders of 1 December, 'the barrow by Schlapanitz' in Mikhailovsky-Danilevsky. The dispositions call his marshals to his bivouac for the morning's orders"},
    3:{st:"observing",act:"Releases Soult against the heights; a memoir anecdote, as Thiébault tells it, has him wait a further quarter of an hour first"},
    6:{tm:{at:720,gr:"B",basis:"source",ev:["Napoleon is on the conquered plateau (Ségur)."],note:"Ségur found him there about noon (Histoire et mémoires, t. II, p. 467): the arrival. The ride's 40 minutes, and so its start, are this map's (a design value)"},
       p:[309,207],cf:"B",via:[[215,154],[236,165]],moveMin:40,act:"Moves forward from the Zuran to the plateau"},
    7:{p:[307,227],cf:"B",act:"Orders the centre to wheel south onto Buxhowden's rear"},
    8:{p:[294,352],cf:"B",act:"At the chapel of St Anthony above Augezd, having come from the Pratzen with the Guard cavalry and artillery (Schönhals; a note of 1806, by Thiébault's word Napoleon's own, names only the Guard cavalry); Mikhailovsky-Danilevsky has him place the Guard artillery on the Augezd heights in person"}}},

c_iv:{ ech:"corps", nation:"fr", arm:"inf", desig:"IV Corps",
  name:"IV Corps", commander:"Marshal Nicolas Soult", parent:null,
  strength:23600, strengthNote:"23,600 is Sokolov's estimate for 2 December from the returns of 22 November, when he counts 24,690 present: Saint-Hilaire 8,128 (Varé's brigade within it), Vandamme 7,913, Legrand 7,361, Margaron's light cavalry 953, the park 307 and the staff 28. The three divisions' working figures here (6,600, 6,700 and 7,000, summing to 20,300) are not from a source read. Guns: 35 in Duffy's list, a nominal figure; 36 in Sokolov's tables at the Rhine crossing",
  role:"The centre assault. Two divisions storm the Pratzen; the third holds the lower Goldbach.",
  children:["sthilaire","vandamme","legrand","heightguns"]},

heightguns:{ ech:"bde", nation:"fr", arm:"art", desig:"Batteries on the plateau",
  name:"French guns on the heights", commander:"Corps and Guard artillery", parent:"c_iv",
  strength:null, guns:null,
  strengthNote:"The number of pieces brought onto the plateau in the wheel is not recorded. For the guns turned on the Allied left at the meres at the end, no account read gives a count at the chapel: Schönhals names the artillery of IV Corps and the Guard on the height, Mikhailovsky-Danilevsky the Guard artillery on the Augezd heights; the 30th Bulletin has twenty guns with which the Emperor went against the corps backed against a lake, Thiébault's memoirs 24 pieces of the Guard that broke the ice, and Sokolov 24 guns of the Guard horse artillery under Colonel Couin, none of them placing their guns at the chapel. '24 guns of the Guard and IV Corps' by the chapel is found in this reading only on a tourist website. At the Rhine crossing Sokolov's tables give IV Corps 36 guns and the Guard 24; Duffy's list has 35 and 24, nominal",
  role:"Fires from the captured plateau into the rear of the Allied left, and later onto the Augezd defile and the ice.",
  note:"That French artillery fired from the height above Augezd onto the retreating Allied left and the ice of the Satschan mere is documented (Schönhals, Mikhailovsky-Danilevsky); Stutterheim has it fire on the fugitives without saying where it stood. Its place on the plateau in the wheel is reconstructed; by the chapel the sector is documented and the point estimated, not surveyed.",
  track:{
    7:{p:[275,283],st:"holding",cf:"C",claim:"recon",
       obj:"Beat the ground behind Buxhowden's columns",
       act:"Unlimbers on the southern shoulder of the plateau as the centre wheels"},
    8:{p:[288,357],st:"attacking",claim:"est",moveMin:45,
       obj:"Command the Augezd defile and the meres",
       cf:"B",act:"Artillery of IV Corps and of the Guard, brought onto the height above Augezd (Schönhals), fires down onto the causeway and the frozen mere; Mikhailovsky-Danilevsky has the Guard artillery placed on the Augezd heights by Napoleon in person. That it stood by the chapel of St Anthony is this map's inference"},
    9:{p:[288,357],st:"holding",act:"Ceases fire at nightfall"}}},

sthilaire:{ ech:"div", nation:"fr", arm:"inf", desig:"1re Div., IV Corps",
  name:"Saint-Hilaire's Division", commander:"Gen. de division Louis Vincent de Saint-Hilaire",
  staff:"Brigades: Morand · Thiébault · Varé", parent:"c_iv",
  strength:6600, strengthNote:"about 6,600, this map's working figure, not from a source read; Sokolov counts 8,128 present on 22 November, Varé's brigade (the 43e and 55e) within it. This map also lists that brigade with Vandamme, as attached from Saint-Hilaire", guns:null,
  role:"Right-hand assault division against the Pratzeberg; later the hinge of the wheel south.",
  track:{
    0:{p:[201,221],st:"concealed",cf:"B",obj:"Await the signal in the Goldbach valley",act:"In the valley by Puntowitz or Kobelnitz, in the fog; Ségur has it burst out to attack"},
    2:{p:[206,231],cf:"B",st:"forming",act:"Forms in the Goldbach valley for the attack, drawn here just across the brook. When the French crossed it is disputed: by dawn in Mikhailovsky-Danilevsky, in the French relation of about 1810 and in Ségur; only at the attack in Schönhals"},   /* January 2027 (the owner's decision of 1 January 2027): the place kept; on the brook as redrawn it stands 67 m east of it (146 m west of the old line), so the text names the dispute. "Forms in the Goldbach valley for the attack" until then */
    3:{tm:{dep:525,gr:"C",basis:"app narrative, unsourced",ev:["Soult advances as the mist lifts: eight to nine, disputed.","At about 08:45 they climbed the western slope","Thiébault's brigade clears Pratzen village; the 10e Légère pushes on for the Pratzeberg."],note:"the climb begins c. 08:45 on this map, inside the sources' range (about eight in Ségur, the aide's report at half past eight in Thiébault, about nine in Stutterheim and Schönhals), and passes Pratzen village c. 09:00; no source read dates its end, so the arrival is derived"},
       p:[267,275],st:"attacking",cf:"B",via:[[218,230]],obj:"Seize the Pratzeberg",act:"Climbs the western slope; Thiébault clears Pratzen village, the 10e Légère pushes for the summit"},
    4:{p:[283,287],st:"engaged",cf:"B",obj:"Hold the Pratzeberg",act:"Fights off Kamensky's brigade, then Jurczek's Austrians; as Thiébault tells it, Saint-Hilaire proposed falling back before Colonel Pouzet objected and the brigades' own charge carried their part of the heights"},
    5:{p:[287,282],cf:"B",st:"holding",act:"Holds the summit; in Schönhals, Levasseur supports its right"},
    6:{p:[288,272],cf:"B",st:"holding",obj:"Cover the right of the plateau",act:"Faces east while Vandamme is attacked to the north"},
    7:{tm:{dep:780,at:840,gr:"B",basis:"app narrative, unsourced",ev:["Between about 13:00 and 14:00 Napoleon turned his centre to the right and brought it down off the plateau","Soult and Davout launch the converging assault on the Allied left."],note:"the wheel is dated as a range, and the move is shown across all of it"},
       p:[285,324],st:"advancing",cf:"C",obj:"Take Buxhowden's columns in the rear",act:"Wheels south off the heights toward Sokolnitz"},
    8:{p:[236,352],st:"attacking",cf:"B",act:"Closes on Sokolnitz from the east while Davout presses from the west"},
    9:{p:[255,390],st:"pursuing",act:"Holds the ground between Telnitz and Augezd"}}},

vandamme:{ ech:"div", nation:"fr", arm:"inf", desig:"2e Div., IV Corps",
  name:"Vandamme's Division", commander:"Gen. de division Dominique Vandamme",
  staff:"43e and 55e de Ligne attached from Saint-Hilaire", parent:"c_iv",
  strength:6700, strengthNote:"about 6,700, this map's working figure, not from a source read; Sokolov counts 7,913 present on 22 November (its lines add to 7,895), without Varé's brigade, which this map lists here as attached from Saint-Hilaire",
  role:"Left-hand assault division against Stare Vinohrady; receives the Russian Guard counterattack.",
  track:{
    0:{p:[216,194],st:"concealed",cf:"C",obj:"Await the signal",act:"In the Goldbach valley between Puntowitz and Girzikowitz, on Saint-Hilaire's left, hidden by the fog. Where it stood is disputed: Stutterheim has Soult's two divisions in the valley by Kobelnitz, Mikhailovsky-Danilevsky already across the brook. The ground behind Girzikowitz was Bernadotte's (Stutterheim; Schönhals). The place drawn is this map's"},   /* the data task on the A grades' second part (24 December 2026, the owner's word): [217,171], "behind Girzikowitz", until then: on Bernadotte's ground */
    2:{p:[228,182],cf:"C",st:"forming",act:"Forms in the Goldbach valley before Girzikowitz, drawn here just across the brook, on the same bank as Saint-Hilaire: no account read has one of them across without the other. When they crossed is disputed: by dawn in Mikhailovsky-Danilevsky, in the French relation of about 1810 and in Ségur; only at the attack in Schönhals"},   /* January 2027 (the owner's word of 2 January 2027, "whatever is most accurate"): [221,182], "Forms in the Goldbach valley", until then, which the brook as redrawn leaves 84 m west of it and Saint-Hilaire east. The French relation sets his three brigades "en avant de Girschikowitz" (p. 202), Du Casse past its defile with the village on his left (II, pp. 154-155). Neither gives a point: still C */
    3:{tm:{dep:525,gr:"C",basis:"app narrative, unsourced",ev:["Soult advances as the mist lifts: eight to nine, disputed.","At about 08:45 they climbed the western slope"],note:"the climb begins c. 08:45 on this map, inside the sources' range (about eight in Ségur, the aide's report at half past eight in Thiébault, about nine in Stutterheim and Schönhals); no source read dates its end, so the arrival is derived"},
       p:[282,209],st:"attacking",cf:"B",obj:"Seize Stare Vinohrady",act:"Climbs toward Stare Vinohrady, the 'old vineyards' (whether vines stood there in 1805 is not established)"},   /* January 2027: the way point [232,173] is gone. It lay 49 m from the brook's old line and took him over it; he now starts from the far bank */
    4:{p:[309,207],cf:"B",st:"holding",act:"Consolidates on the Old Vineyards, facing east"},
    6:{p:[296,206],st:"engaged",cf:"B",obj:"Hold the plateau",act:"Struck by the Russian Imperial Guard; two battalions broken, and the eagle of the 4th Line taken by the Guard cavalry"},
    7:{tm:{dep:780,gr:"B",basis:"app narrative, unsourced",ev:["Between about 13:00 and 14:00 Napoleon turned his centre to the right and brought it down off the plateau","Soult and Davout launch the converging assault on the Allied left."],note:"the wheel begins c. 13:00. Its end, c. 14:00, cannot be the arrival here: the next plotted position, the height above Augezd c. 14:30, is 3.3 km on, 40 minutes at the ceiling; so the arrival is derived"},
       p:[289,243],cf:"B",st:"advancing",obj:"Wheel south along the plateau",act:"Turns south with Saint-Hilaire toward the Allied rear"},
    8:{p:[270,347],st:"attacking",cf:"B",obj:"Take the height above Augezd",act:"Takes the height by the chapel above Augezd and then the village, closing the way south past it (Stutterheim; Schönhals)"},
    9:{p:[287,365],cf:"B",st:"pursuing",act:"Holds the Augezd defile"}}},

legrand:{ ech:"div", nation:"fr", arm:"inf", desig:"3e Div., IV Corps",
  name:"Legrand's Division", commander:"Gen. de division Claude Legrand",
  staff:"Brigades: Merle · Levasseur (Sokolov, 22 November); the situation of 28 October gives Levasseur, Merle and Brouard. Duffy and Smith (Smith not read) were transcribed here with Féry, who is Vandamme's brigadier in both. Colonel Schobert's 3e de Ligne and the Tirailleurs du Pô in Telnitz", parent:"c_iv",
  strength:7000, strengthNote:"about 7,000, this map's working figure, not from a source read; 7,361 present on 22 November (Sokolov); 5,000 to 6,000 in Stutterheim (1806)",
  role:"Two brigades, one in reserve by a French note of 1806, cover roughly four kilometres of the lower Goldbach.",
  track:{
    0:{p:[208,312],st:"holding",cf:"B",obj:"Hold the lower Goldbach from Kobelnitz to Telnitz",act:"Along the stream; Telnitz left and reoccupied in the night"},
    1:{p:[211,379],st:"engaged",cf:"B",obj:"Hold Telnitz",act:"Holds Telnitz and Sokolnitz with strong detachments (Stutterheim); at Telnitz the 3e de Ligne meets the attack (Davout)"},
    2:{p:[206,366],cf:"B",st:"engaged",obj:"Hold Sokolnitz",act:"Fights for Sokolnitz village and the castle"},
    4:{p:[192,365],st:"supporting",cf:"B",act:"Behind Sokolnitz, on the left of Davout's line (Davout's report); Levasseur's brigade marches up onto the Pratzeberg from the Kobelnitz side: Schönhals has Soult send it, held in reserve, to support Saint-Hilaire's right, and Thiébault has it hidden between Kobelnitz and his brigade"},   /* the final audits' Stage 4
       (CL-HIS-04): the division's marker behind (west of) the village, 0.5 km west of its point, where Davout has the division formed; until then
       [220,321], 0.7 km north of the castle, so that its leg from @2 passed over the castle and through the III Column storming it (37 m at the least).
       No reading routes any of Legrand's troops through the castle; Levasseur's brigade alone went up, by the Kobelnitz side (S7.58, S7.62, S7.65, S7.66) */
    7:{tm:{dep:780,at:840,gr:"C",basis:"app narrative, unsourced",ev:["Presses east to the stream at Sokolnitz as the trap closes","Between about 13:00 and 14:00 Napoleon turned his centre to the right and brought it down off the plateau"],note:"the act ties the move to the trap closing, dated 13:00-14:00"},
       p:[213,371],st:"attacking",via:[[208,365]],act:"Presses east to the stream at Sokolnitz as the trap closes"}   /* route inferred: the west-bank road through Sokolnitz, not a documented march.
       Stage 8, the follow-up 8J (decision 259 (a)): "across the stream" until 8J, when the drawn brook ran west of the village and this place stood
       east of it; with the bed corrected the place stands at the stream's west bank (15 m from it) and the route on the west bank throughout: the act
       says where the anchor is. No source read gives this move */,
    8:{tm:{at:900,gr:"C",basis:"app narrative, unsourced",ev:["Several times between 07:00 and 15:00","Closes on Telnitz"],note:"Telnitz changed hands until about 15:00; the closing on it is timed by that"},
       p:[217,387],cf:"C",st:"attacking",via:[[206,372],[210,377]],act:"Closes on Telnitz"},
    9:{p:[228,393],st:"holding"}}},

c_iii:{ ech:"corps", nation:"fr", arm:"inf", desig:"III Corps",
  name:"III Corps (detachment)", commander:"Marshal Louis-Nicolas Davout", parent:null,
  strength:5300, strengthNote:"5,300, Sokolov's estimate for 2 December from the returns of 22 November (Friant 7,037 and Bourcier 1,900 on 22 November, presumed 3,800 and 1,500), with 12 guns; he writes that after the march Davout could have had no more than 3,500-4,000 of Friant's men and 1,200-1,500 of Bourcier's. Thiers has Friant's division reduced to 6,000 at most. Duffy's order of battle, which gives the French their nominal establishments, prints Friant 3,800 with 9 guns and Bourcier 2,500 with 3 (1977, p. 180). Smith (1998) is cited, not read. Until the final audits' Stage 2 this map drew 4,300 (Friant 3,470, Bourcier 830), credited to Duffy and Smith, who do not print it", guns:12,
  role:"Holds the extreme right for most of the morning against forces several times its number: Thiers gives seven to eight thousand foot, with the 3e de Ligne, which this map has in IV Corps, and 2,800 horse against 35,000 Russians on the Goldbach, and Davout's report speaks of extremely strong columns. Derived from Thiers's figures, that is about 3.2 to 3.6 to one against foot and horse, 4.4 to 5 to one against the foot alone.",
  children:["friant","bourcier"],
  note:"Caffarelli's division, normally of III Corps, fought under Lannes on the opposite flank."},

friant:{ ech:"div", nation:"fr", arm:"inf", desig:"2e Div., III Corps",
  name:"Friant's Division", commander:"Gen. de division Louis Friant",
  staff:"Brigades: Kister · Lochet · Heudelet", parent:"c_iii",
  strength:3800, strengthNote:"3,800, Sokolov's estimate for 2 December: 7,037 under arms on 22 November, and after the march no more than 3,500-4,000 at Davout's disposal; only part of the division reached the field. The general's life by his son counts 207 officers and 3,363 men, gunners among them, going into action (1857, p. 101). Thiers has it reduced to 6,000 at most; Duffy's order of battle, by nominal establishment, prints 3,800 with 9 guns (1977, p. 180). Until the final audits' Stage 2 this map drew 3,470",
  role:"Arrives straight from the march and counterattacks without resting.",
  track:{
    0:{p:[26,495],st:"march",cf:"B",obj:"Reach the lower Goldbach",act:"At Raigern since the night of 1 December, 8 km south-west of Telnitz and just beyond the map edge, after about 115 km from Vienna in under two days in Sokolov, thirty-six leagues in forty-eight hours in Thiers, a march whose figures vary between the sources"},
    1:{tm:{dep:300,at:540,gr:"B",basis:"source",ev:["Davout's reports send the division on from Raigern at 05:00","Friant's leading brigade comes up to the Goldbach near Telnitz: about nine in Stutterheim"],note:"the departure from Raigern at five in Davout's report of 2 December (no. 123), between half past five and six in his report of 26 December (no. 127), about six in Sokolov; the leading brigade up to the Goldbach near Telnitz about nine in Stutterheim (1806, p. 52) and the Moniteur's remarks (Materialien 1806, pp. 109-110), attacking about nine in Schönhals: the plotted position, short of the stream, is reached then."},
       p:[167,410],st:"march",act:"Marching from Raigern toward Telnitz"},
    3:{tm:{at:570,gr:"A",basis:"source",ev:["Friant's leading troops retake Telnitz, then lose it again in the fog: Davout's report has the village in French hands at 09:30."],note:"Telnitz in French hands at half past nine in Davout's report of 26 December (no. 127, p. 204), then lost again."},
       p:[198,402],st:"counterattack",cf:"C",obj:"Retake Telnitz",act:"Heudelet's brigade retakes Telnitz, then loses it again: in Davout's report a French regiment, not recognising it in the fog, fired on it, and the Russians took the village again with fresh troops. Friant's own report, in his son's book, has this first attack at Sokolnitz"},
    5:{p:[208,365],cf:"B",st:"engaged",obj:"Hold Sokolnitz",act:"Lochet's and Kister's brigades take and retake Sokolnitz against Langeron's and Przybyszewski's columns, Heudelet's brigade before Telnitz (Davout's reports)"},
    7:{p:[208,365],st:"attacking",cf:"B",obj:"Press east across the Goldbach",act:"Attacks again as the trap closes, c. 12:30 on this map"},
    8:{p:[208,365],cf:"B",st:"attacking",act:"At Sokolnitz: the 48e holds nearly the whole village, the rest on the height before it, the Russians still in the castle and its park (Davout's notes)"},
    9:{p:[222,412],cf:"B",st:"holding",act:"Where it stood at nightfall is disputed: Davout's report takes his divisions through Menitz to a league beyond on the Neuhof road, beyond this map's edge; Mikhailovsky-Danilevsky has Davout at Telnitz and Sokolnitz. Drawn by Telnitz"}}},
    /* the final audits' Stage 4 (CL-HIS-11): @5, @7 and @8 at Sokolnitz, where Davout's reports have Lochet's and Kister's brigades take and
       retake the village and the 48e hold it in the afternoon (docs/step4-evidence/readings.md S7.16-S7.18, S7.62-S7.64, C6.15); until then [200,398]
       (B), [204,390] (A) and [214,410] (A carried), by Telnitz, so that no formation was drawn at Sokolnitz village from phase 2 to the wheel */

bourcier:{ ech:"div", nation:"fr", arm:"cav", desig:"4e Div. Dragons",
  name:"Bourcier's Dragoons", commander:"Gen. de division François Bourcier", parent:"c_iii",
  strength:1500, strengthNote:"1,500 sabres, Sokolov's estimate for 2 December: 1,900 on 22 November, and no more than 1,200-1,500 at Davout's disposal after the march; only part of the division reached the field. Duffy's order of battle, by nominal establishment, prints 2,500 with 3 guns (1977, p. 180). Until the final audits' Stage 2 this map drew 830, which no source read gives",
  role:"Covers Davout's open southern flank and the Vienna road.",
  track:{
    0:{p:[22,489],st:"march",cf:"C"},
    3:{tm:{dep:300,gr:"B",basis:"source",ev:["Davout's reports send the division on from Raigern at 05:00","Up from Raigern with Friant's division"],note:"Mikhailovsky-Danilevsky has Davout come from Raigern with Friant's infantry and Bourcier's cavalry (1844, pp. 178-179); the departure is Davout's for the division he brought, at five in his report of 2 December (no. 123), between half past five and six in his report of 26 December (no. 127). No reading gives the dragoons' own hour."},
       p:[184,420],st:"holding",obj:"Cover the right of the Goldbach line",act:"Up from Raigern with Friant's division, as Mikhailovsky-Danilevsky has Davout come; the screen south of Telnitz is this map's"},
    7:{p:[201,416],cf:"B",st:"advancing"},
    8:{p:[201,416],cf:"B",st:"attacking",act:"On Davout's right before Telnitz, covered by a brook; its first line charges there, two regiments sent to a defile on Friant's left (Davout's reports)"},
    9:{p:[201,416],cf:"C",st:"holding",act:"Its place at nightfall is this map's: Davout's report takes his divisions through Menitz to a league beyond, and Sokolov has Bourcier move on Menitz with Friant"}}},   /* the final
       audits' Stage 4 (CL-HIS-10): Davout's three reports keep the division on his right before Telnitz (S7.71-S7.73); until then @8 [253,393] (via
       Telnitz) and @9 [297,374] (by Augezd), "Pursues along the Telnitz to Augezd track", which no reading gives, drawn through Kienmayer's and
       Dokhturov's retreating columns (26 m and 12 m) */

c_v:{ ech:"corps", nation:"fr", arm:"inf", desig:"V Corps",
  name:"V Corps", commander:"Marshal Jean Lannes", parent:null,
  strength:13800, strengthNote:"about 13,800: Sokolov's estimate for Lannes on 2 December, from 13,673 on 22 November; Duffy's order of battle has 12,700 with 20 guns (1977, p. 181)",
  role:"Holds and then advances along the Brünn–Olmütz highway; forbidden to press too hard early.",
  children:["caffarelli","suchet"]},

caffarelli:{ ech:"div", nation:"fr", arm:"inf", desig:"1re Div., III Corps, with V Corps",
  name:"Caffarelli's Division", commander:"Gen. de division Marie-François de Caffarelli du Falga",
  staff:"Attached from III Corps for the battle", parent:"c_v",
  note:"Its number: the 1st division of III Corps in the situation of 28 October 1805, then under Bisson (Alombert and Colin, t. IV, pp. 723-724); in the same work, in its account of 2 November, Caffarelli replaces the wounded Bisson and commands the division to the end of the campaign (p. 69). Neither is a return of 2 December; this map draws the division with Lannes's V Corps, as its staff line says.",
  strength:6500, strengthNote:"about 6,500",
  track:{
    0:{p:[240,115],st:"holding",cf:"B",obj:"Hold south of the highway; do not press",act:"Forward, to the right of the road and level with the Santon, by the order of 1 December; in second line behind Suchet, astride the road, in Friant's life by his son"},
    5:{tm:{dep:570,gr:"B",basis:"app narrative, unsourced",ev:["Lannes advances along the highway and meets Bagration."],note:"Lannes's advance is dated c. 09:30; before it the division holds"},
       p:[296,122],st:"attacking",cf:"B",obj:"Advance on Blasowitz",act:"Sent toward Blasowitz, to cut Bagration off from the centre (Mikhailovsky-Danilevsky)"},
    6:{p:[321,120],cf:"B",st:"advancing"},
    7:{p:[347,114],cf:"B",st:"advancing",obj:"Attack Bagration's left at Krug and Holubitz",act:"Back with Lannes, attacks Bagration's left; the jägers holding Krug and Holubitz are driven out (Stutterheim; Mikhailovsky-Danilevsky; Schönhals)"},
    8:{p:[392,105],cf:"C",st:"pursuing",obj:"Follow Bagration toward Rausnitz",act:"Follows Bagration's withdrawal toward Rausnitz with Suchet (Schönhals; Mikhailovsky-Danilevsky); the Allied report has a French line from the Rausnitz post house southward. The route drawn, along the highway, is this map's: no reading gives it"},
    9:{p:[368,88],cf:"C",st:"holding",moveMin:30,act:"Back behind the Rausnitz brook by Holubitz (Sokolov); point estimated"}}},   /* @9 moved on
       27 December 2026 by the owner's word: Sokolov (t. II, p. 61, S7.19) has the detachments beyond the Rausnitz brook called back when the fire ceased, about 16:30, and the
       French right along the brook before Holubitz. The point is 0.2 km west of today's Rakovec, which passes 1.1 km east of the village (that it ran there in 1805 is an
       inference), C as before; moveMin has the division stay beyond the brook until 16:30. Until then [423,96], 1.2 km beyond the brook. The final audits' Stage 4 (CL-HIS-09):
       until then @7's objective "Push Bagration off the highway", shown from phase 7 to nightfall while the division is drawn 1.5-2.2 km from the highway and moving
       away, with no acts and an A carried from @5; the objectives and acts now the readings' (CHANGELOG.md, Stage 4), the route kept and said to be this map's */

suchet:{ ech:"div", nation:"fr", arm:"inf", desig:"3e Div., V Corps",
  name:"Suchet's Division", commander:"Gen. de division Louis-Gabriel Suchet", parent:"c_v",
  note:"Its number in V Corps: the two French returns of October 1805 read number it the 3rd (the situation of V Corps of 26 October and the situation of 28 October; Alombert and Colin, t. IV, pp. 756 and 732), and so does Sokolov's order of battle built on the returns of 22 November (t. II, pp. 183-185); none is of 2 December.",
  strength:7000, strengthNote:"about 7,000: Sokolov's estimate for the day, from 6,827 on 22 November (t. II, p. 183); 6,977 fit to fight on 6 November (Alombert and Colin, t. IV, p. 765); its 17e Légère is on the Santon",
  children:["santon"],
  track:{
    0:{p:[235,103],st:"holding",cf:"B",obj:"Hold the highway on the Santon's flank",act:"Formed south of the road, on its right as ordered the evening before, level with the fortified hill"},
    5:{tm:{dep:570,gr:"B",basis:"app narrative, unsourced",ev:["Lannes advances along the highway and meets Bagration."],note:"Lannes's advance is dated c. 09:30; before it the division holds"},
       p:[254,88],st:"attacking",cf:"C",act:"Advances along the highway toward the post house"},
    6:{p:[279,81],st:"advancing"},
    7:{p:[300,76],st:"advancing"},
    8:{p:[348,62],st:"pursuing"},
    9:{p:[364,54],st:"holding",cf:"B"}}   /* Stage 8, the follow-up 8K (decision 260 (a)): re-plotted from the readings with the highway and the post as
       corrected (docs/stage8-evidence/8k/register.md). Phase 0 on the right (south) of the road level with the Santon, as the order of 1 December
       puts Suchet's and Caffarelli's divisions (Correspondance, no. 9534), B: the order's sector, whether it was carried out by dawn not
       established. Phases 5 to 7 this map's advance astride the road, at its distances along it from the Santon's foot (0.8, 1.6 and 2.3 km), C:
       no reading places the division then. Phase 8 west of the post, as Schönhals has Suchet attack Bagration on the height beyond it, C: the
       hour and the point this map's. Phase 9 at the post, B: Napoleon's order of 3 December is dated there, and Schönhals has Suchet beyond
       it. Until 8K [225,97] (A), [242,78] (B), [264,67], [284,57], [309,43], [321,38]: by the correction pass's along(), on its constructed road */},

santon:{ ech:"bde", nation:"fr", arm:"inf", desig:"17e Légère with the Santon battery", battery:18, guns:18,
  name:"The Santon detachment", commander:"Gen. de brigade Michel Claparède", parent:"suchet",
  strength:1450, strengthNote:"1,450 infantry of the 17e Légère, under arms on 22 November (Sokolov, t. II, p. 183), with 18 guns taken from the Austrian arsenals (p. 184); no return of 2 December is read. Duffy's order of battle names the 17e Légère on the Santon without its strength or guns (1977, p. 181). Stutterheim (1806), present in the Allied army, names the 27th; the Materialien of 1806 keep his 27th in their translation but give the 17th light infantry in an editor's note (Zusatz 6, pp. 100-101), which the French situation of 28 October lists in Suchet's division (Alombert and Colin, t. IV, p. 732)",
  role:"The anchor of the French left. Its slopes were scarped on the enemy's side (Ségur) and the crest entrenched before the battle.",
  track:{
    0:{p:[222,87],st:"fortifying",cf:"A",obj:"Anchor the army's left; the position is not to be given up",act:"Holding the fortified hill north of the highway with eighteen guns"},
    1:{st:"holding"},
    5:{st:"holding",act:"Its guns help repel an attack to the north (Sokolov)"},
    9:{st:"holding",act:"Held the hill from first light to last without being taken"}}},

c_cav:{ ech:"corps", nation:"fr", arm:"cav", desig:"Réserve de cavalerie",
  name:"Cavalry Reserve", commander:"Marshal Joachim Murat", parent:null,
  strength:7100, strengthNote:"7,100 sabres, Sokolov's estimate for 2 December (8,729 on 22 November); 7,400 in Duffy's order of battle (1977, p. 181), which gives the reserve no guns; its 36 guns are cited from Duffy and Smith but are not on Duffy's page. Beaumont's dragoons and Milhaud's light brigade are not plotted: the four plotted divisions account for 5,100 of the 7,100 (Sokolov presumes 1,300 for Beaumont's, 400 for Milhaud's and 300 for Treillard's brigade). Until the final audits' Stage 2 this map drew 7,400", guns:36,
  role:"Operates between Lannes and Soult; fights the cavalry battle in the north.",
  children:["kellermann","nansouty","dhautpoul","walther"],
  note:"Beaumont's dragoon division was also with the reserve but is not plotted separately, because no position for it can be given with confidence. Some orders of battle attribute Kellermann's light cavalry to I Corps rather than to Murat."},

kellermann:{ ech:"div", nation:"fr", arm:"cav", desig:"Div. Cavalerie Légère",
  name:"Kellermann's Light Cavalry", commander:"Gen. de division François Étienne Kellermann", parent:"c_cav",
  strength:1500, strengthNote:"1,500, Sokolov's estimate for 2 December: 2,021 under arms on 22 November (t. II, p. 191). Until the final audits' Stage 2 this map drew 2,400, above the return",
  track:{
    0:{p:[242,135],st:"holding",cf:"B",obj:"Screen the front between Lannes and Soult",act:"Forward of the infantry on the open ground"},
    5:{p:[284,134],st:"engaged",cf:"B",act:"First into the cavalry melee; falls back through the infantry to reform"},
    6:{p:[312,131],cf:"B",st:"advancing"},
    7:{p:[343,127],cf:"B",st:"pursuing"},
    9:{p:[383,118],cf:"C",st:"holding"}}},

nansouty:{ ech:"div", nation:"fr", arm:"cav", desig:"1re Div. Cuirassiers",
  name:"Nansouty's Cuirassiers", commander:"Gen. de division Étienne de Nansouty", parent:"c_cav",
  strength:1300, strengthNote:"1,300, Sokolov's estimate for 2 December: 1,496 on 22 November, the six regiments 1,387 (derived) and 92 gunners (t. II, p. 189). Duffy's order of battle lists the six regiments without their strengths (1977, p. 181), so the sum of about 1,580 once credited to Duffy and Smith is not his. Until the final audits' Stage 2 this map drew about 1,600, above the return",
  track:{
    0:{p:[219,138],st:"reserve",cf:"B"},
    5:{p:[277,146],st:"charging",cf:"C",obj:"Break the Allied horse",act:"Charges Liechtenstein's and Uvarov's cavalry"},
    6:{p:[307,142],cf:"C",st:"advancing"},
    7:{p:[339,139],cf:"C",st:"pursuing"},
    9:{p:[376,128],cf:"C",st:"holding"}}},

dhautpoul:{ ech:"div", nation:"fr", arm:"cav", desig:"2e Div. Cuirassiers",
  name:"d'Hautpoul's Cuirassiers", commander:"Gen. de division Jean-Joseph d'Hautpoul", parent:"c_cav",
  strength:1100, strengthNote:"1,100, Sokolov's estimate for 2 December: 1,136 under arms on 22 November (t. II, p. 190). Until the final audits' Stage 2 this map drew 1,300, above the return",
  track:{
    0:{p:[201,146],st:"reserve",cf:"B"},
    5:{p:[265,155],st:"charging",cf:"C",act:"Charges horse in Thiers, foot in Schönhals"},
    7:{p:[304,38],via:[[287,153],[260,115],[282,45]],moveMin:105,cf:"C",st:"pursuing",act:"Brought over to the left against Bagration's infantry (Thiers; Sokolov); point estimated"},
    9:{p:[364,138],cf:"C",st:"holding"}}},   /* @7 moved on 28 December 2026 by the owner's word, from [332,150] south-east of Blasowitz: Thiers
       (t. VI, pp. 319-320, S16.3) has Lannes bring the division from the right of the plain to its left and launch it on Bagration's infantry, and
       Sokolov (t. II, pp. 54 and 59, S16.1 and S16.2) has it on the infantry's left, charging toward Siwitz and Kowalowitz. The point, between
       that place on his sketch map, [282,45], and Bagration's line, is this map's, and so is the road there, behind Walther's dragoons and
       Suchet's infantry. It charges Liechtenstein's horse with Nansouty first, as Thiers has it: the road begins with [287,153], where the
       division stood at 11:15 on its way to the old point, and moveMin, a design value, brings it there at that minute */

walther:{ ech:"div", nation:"fr", arm:"cav", desig:"Div. Dragons",
  name:"Walther's Dragoons", commander:"Gen. de division Frédéric Walther", parent:"c_cav",
  strength:1200, strengthNote:"1,200, Sokolov's estimate for 2 December: 1,340 under arms on 22 November (t. II, p. 190). Until the final audits' Stage 2 this map drew 1,500, above the return",
  track:{
    0:{p:[189,125],st:"reserve",cf:"C"},
    5:{p:[255,128],st:"advancing",cf:"C"},
    7:{p:[321,120],st:"pursuing"},
    9:{p:[344,110],st:"holding"}}},

c_i:{ ech:"corps", nation:"fr", arm:"inf", desig:"I Corps",
  name:"I Corps", commander:"Marshal Jean-Baptiste Bernadotte", parent:null,
  strength:11500, strengthNote:"11,500, Sokolov's estimate for 2 December (11,642 on 22 November); 13,000 with 24 guns in Duffy's order of battle (1977, p. 179). Until the final audits' Stage 2 this map drew 13,000",
  role:"The centre, between Murat's cavalry and Soult, in the 30th Bulletin, Stutterheim and Marbot; no source read calls it the general reserve. Where it stood at dawn and how much of it fought are disputed; Drouet's memoir, as Sokolov quotes it, has his division called up at the crisis.",
  note:"No account of the time read calls the corps the general reserve. The 30th Bulletin gives Bernadotte the command of the centre, with Rivaud's division on his left and Drouet's on his right (p. 449); Stutterheim (1806), an Austrian officer present at the battle, writes that the corps formed the centre of the French army (p. 41); Mikhailovsky-Danilevsky has Napoleon order Bernadotte and Soult together to seize the heights of Pratzen (1846, pp. 238-239); Marbot's memoirs have the centre formed by the troops of Soult and Bernadotte (vol. I, p. 260). Thiébault's memoirs count the 2nd division of I Corps, with the Guard and the reserve, among the troops that took no part in the fighting (vol. III, p. 466; the reserve is the grenadiers' on p. 504, in a boast he imputes to Napoleon). A note in the Materialien of 1806, by its lettering one of an unnamed French officer's (an attribution read on the text layer only), has half of the corps' battalions fire no cartridge and the other half take little part (p. 93); Savary has one of its divisions break the Russian Guard's infantry (1828, pp. 205-208).",
  children:["rivaud","drouet"]},

rivaud:{ ech:"div", nation:"fr", arm:"inf", desig:"1re or 2e Div., I Corps",
  name:"Rivaud's Division", commander:"Gen. de division Olivier Rivaud", parent:"c_i",
  strength:5200, strengthNote:"5,200, this map's working figure at Sokolov's return of 22 November, 5,216 under arms (t. II, pp. 183-185): a strength that could only have fallen by 2 December. Until the final audits' Stage 2 this map drew 6,000, above the return",
  note:"Its number in I Corps differs between two French returns of October 1805, neither of 2 December: the situation of 28 October numbers Rivaud's division the 2nd (Alombert and Colin, t. IV, p. 717); the force return of 26 October numbers its regiments (the 8e and 45e de ligne, the 54e detached, then under Pacthod) the 1st division, which this map reads as Rivaud's (an inference from its regiments and its brigade general). The two group the corps differently: on 26 October it also had an advance-guard division under Kellermann. Sokolov's order of battle built on the returns of 22 November has Rivaud the 1st and Drouet the 2nd (t. II, pp. 183-185). Thiébault's memoirs have I Corps' 1st division reinforce Lannes and its 2nd take no part; which of the two each is follows only from which fought, itself disputed.",
  track:{
    0:{p:[189,164],st:"reserve",cf:"B",obj:"Close up behind Vandamme",act:"Behind Girzikowitz on I Corps' left (Stutterheim; the 30th Bulletin for the left); the place drawn, west of the village, is this map's"},
    3:{tm:{dep:525,gr:"C",basis:"app narrative, unsourced",ev:["Crosses the brook by Girzikowitz with Soult's attack","Soult advances as the mist lifts: eight to nine, disputed."],note:"with Soult's attack (Stutterheim), c. 08:45 on this map; the arrival is derived"},
       p:[243,179],st:"advancing",via:[[222,162],[236,166]],act:"Crosses the brook by Girzikowitz with Soult's attack, toward the heights by Blasowitz (Stutterheim); Mikhailovsky-Danilevsky has part of the division sent ahead to Pratzen"},
    6:{p:[284,183],st:"supporting",act:"Near Blasowitz the Russian Guard runs at once into its skirmishers and Kellermann's light cavalry (Stutterheim); Schönhals has the Guard's fight against French infantry near Blasowitz, unnamed; Thiébault counts I Corps' 2nd division, perhaps this one, among the troops that took no part"},
    7:{p:[317,205],st:"holding"},
    9:{p:[334,186],st:"holding"}}},

drouet:{ ech:"div", nation:"fr", arm:"inf", desig:"2e or 1re Div., I Corps",
  name:"Drouet d'Erlon's Division", commander:"Gen. de division Jean-Baptiste Drouet d'Erlon", parent:"c_i",
  strength:6300, strengthNote:"6,300, this map's working figure at Sokolov's return of 22 November, 6,318 under arms (t. II, pp. 183-185): a strength that could only have fallen by 2 December. Until the final audits' Stage 2 this map drew 7,000, above the return",
  note:"Its number in I Corps differs between two French returns of October 1805, neither of 2 December: the 2nd division in the force return of 26 October (the 94e and 95e de ligne with two hussar regiments; the 27e légère then in Kellermann's advance-guard division), the 1st in the situation of 28 October (the 27e légère, 94e and 95e; Alombert and Colin, t. IV, pp. 762 and 716-717). Sokolov's order of battle built on the returns of 22 November has it the 2nd (t. II, pp. 183-185). Thiébault's memoirs have I Corps' 1st division reinforce Lannes and its 2nd take no part; which of the two each is follows only from which fought, itself disputed.",
  track:{
    0:{p:[179,177],st:"reserve",cf:"B",act:"Where I Corps stood at dawn is disputed: in the second line behind Soult on 1 December (Savary), behind Girzikowitz (Stutterheim), in the Goldbach ravine with Soult's troops (Marbot), across the brook since the evening before (Mikhailovsky-Danilevsky); the place drawn is this map's"},
    3:{tm:{dep:525,gr:"C",basis:"app narrative, unsourced",ev:["Soult advances as the mist lifts: eight to nine, disputed."],note:"this map holds the division at its dawn position until Soult's advance. Stutterheim (1806), an Austrian officer present at the battle, has Bernadotte cross the brook at Girzikowitz at the same time as Soult's attack, Rivaud on the left and Drouet on the right, and has the corps take its direction toward the heights by Blasowitz; Mikhailovsky-Danilevsky (1846) instead has Soult and Bernadotte across the brook from the evening before. The hour is this map's for Soult's advance, c. 08:45, the arrival is derived and the route drawn, toward Stare Vinohrady, is this reconstruction's. The 30th Bulletin has Bernadotte's centre advance at the moment the Russian Guard was routed; the accounts are not reconciled here"},
       p:[232,194],st:"advancing",via:[[215,177],[221,192]]},
    6:{p:[290,206],st:"engaged",cf:"B",obj:"Restore the line on the plateau",act:"Meets the Russian Guard: Drouet's own memoir, as Sokolov quotes it, has his division called up to support the centre; Thiébault counts I Corps' 2nd division among the troops that took no part"},
    7:{p:[313,217],st:"holding",act:"Takes Vandamme's place on the plateau as Vandamme wheels toward Augezd (Schönhals; Ségur has Bernadotte left on the plateau); Savary has one of Bernadotte's divisions, unnamed, break the Russian Guard infantry, then go back to its morning place"},
    9:{p:[329,205],st:"holding"}}},

c_gd:{ ech:"corps", nation:"fr", arm:"guard", desig:"Garde impériale",
  name:"Imperial Guard", commander:"Marshal Jean-Baptiste Bessières", parent:null,
  strength:5500, strengthNote:"about 5,500, Sokolov's estimate for 2 December from the returns of 22 November. No return read gives its guns on the day: the 30th Bulletin puts forty guns served by the Guard's gunners in the reserve (so Schönhals, with the grenadiers), and Sokolov has 24 guns of the Guard horse artillery fire at the meres",
  role:"Held in reserve with the Emperor and the grenadiers (the 30th Bulletin); its cavalry charges and breaks the Russian Guard, its artillery fires, and its infantry moves up onto the plateau, not engaged in the Bulletin; Coignet, in its ranks, has it break the Russian second line in the attack on the Pratzen, but not engaged against the Russian Guard.",
  children:["guard_inf","guard_cav"]},

guard_inf:{ ech:"div", nation:"fr", arm:"guard", desig:"Infanterie de la Garde",
  name:"Guard Infantry", commander:"Gen. de brigade Jérôme Soulès",
  staff:"Grenadiers and Chasseurs à pied; Italian Royal Guard", parent:"c_gd",
  strength:3000, strengthNote:"3,000, this map's working figure, below Sokolov's return of 22 November: the foot chasseurs 1,270, the foot grenadiers 1,346 and the Italian Royal Guard 693 under arms (3,309 by addition), and 5,500 presumed for the whole Guard on 2 December (t. II, p. 193)",
  track:{
    0:{p:[187,149],st:"reserve",cf:"B",obj:"Remain in hand near the Zuran",act:"Formed in reserve around Napoleon's command post"},
    6:{p:[276,213],st:"advancing",via:[[225,163],[225,196]],moveMin:60,act:"Moves up onto the plateau behind the Guard cavalry; not engaged in the 30th Bulletin and Thiébault; Coignet, a grenadier of the foot Guard, claims it helped break the Russian second line in the attack on the Pratzen, but of the Russian Guard's attack writes that they thought their turn had come, and the enemy fell back"},
    7:{tm:{dep:780,at:840,gr:"B",basis:"app narrative, unsourced",ev:["Between about 13:00 and 14:00 Napoleon turned his centre to the right and brought it down off the plateau","Soult and Davout launch the converging assault on the Allied left."],note:"the wheel names the Guard in support; shown across the range. Savary has the grenadiers and the Guard's foot division support the wheel; Ségur has the Guard on foot left on the plateau with Bernadotte"},
       p:[291,232],st:"supporting"},
    9:{p:[281,336],cf:"B",st:"holding",act:"At dusk in Soult's second line near Augezd, with the grenadiers, in Mikhailovsky-Danilevsky. Coignet, in its ranks, has it sleep on the position the Russian Guard had held in the morning; Ségur leaves it on the plateau with Bernadotte"}}},
    /* the data task on the six positions plotted against the readings (24 December 2026, the owner's word): until then @9 by Pratzen, [286,249] (C) */

guard_cav:{ ech:"div", nation:"fr", arm:"cav", desig:"Cavalerie de la Garde",
  name:"Guard Cavalry", commander:"Marshal Bessières; charge led by Gen. Rapp",
  staff:"Horse Grenadiers, Chasseurs à cheval, Mamelukes", parent:"c_gd",
  strength:1000, strengthNote:"1,000, this map's working figure at Sokolov's return of 22 November: the horse chasseurs 376, the Mamelukes 48 and the horse grenadiers 599 under arms (1,023 by addition), with the horse artillery's 298 (t. II, p. 193): a strength that could only have fallen by 2 December. Until the final audits' Stage 2 this map drew 2,500, about 2.4 times the return",
  track:{
    0:{p:[201,154],st:"reserve",cf:"B"},
    6:{p:[289,209],st:"charging",cf:"B",via:[[230,161],[235,188]],moveMin:45,obj:"Break the Russian Guard",act:"Rapp's counter-charge shatters the Chevalier Guard; Prince Repnin taken prisoner (the hour is disputed: about 13:00 or after in Rapp's own memoirs, before one by the order of the Bulletin's narrative; the map draws it from 11:15)"},
    7:{p:[303,226],cf:"B",st:"holding"},
    9:{p:[301,237],cf:"C",st:"holding"}}},

c_gren:{ ech:"div", nation:"fr", arm:"inf", desig:"Div. de Grenadiers",
  name:"Grenadier Division", commander:"Gen. de division Nicolas Oudinot",
  staff:"Oudinot, recovered, in command (Stutterheim); Duroc led part", parent:null,
  strength:5700, strengthNote:"about 5,500 to 5,700 (5,700 is Sokolov's estimate for 2 December; 5,016 present on 22 November); elite companies drawn from regiments on garrison duty. Sokolov's order of battle lists a foot and a horse artillery company with the division, without a gun count, and the situation of V Corps of 26 October 1805 lists horse and foot artillery with it (Alombert and Colin, t. IV, p. 755); the 30th Bulletin has forty guns in the reserve served by the Guard's gunners; Schönhals, from it, gives them to Oudinot's ten battalions",
  role:"General reserve with the Guard in the 30th Bulletin; Napoleon's dispositions put the grenadiers under Lannes's orders. It joins the wheel south in the afternoon.",
  track:{
    0:{p:[175,155],st:"reserve",cf:"B",obj:"Remain in general reserve",act:"Formed near the Zuran with the Guard"},
    6:{tm:{at:720,gr:"B",basis:"source",ev:["Led about noon to a rise behind the brook and the plateau"],note:"Ségur came back to the Emperor on the plateau about noon, from leading the grenadiers behind it (Histoire et mémoires, t. II, p. 467): the arrival; no account read gives the hour of their departure"},
       p:[186,223],cf:"B",st:"advancing",moveMin:60,act:"Led about noon to a rise behind the brook and the plateau, by the Emperor's order (Ségur, who led them); Savary has part of them sent up behind Saint-Hilaire from the first"},
    /* the data task on the six positions plotted against the readings (24 December 2026, the owner's word): until then @6 across the brook, [254,223] (C), as the phase opened. @8 follows from it: with
       more than a kilometre further to come since one, the division is drawn 0.7 km shorter of Augezd as phase 8 opens, on the same march (until then [248,345]) */
    7:{tm:{dep:780,gr:"B",basis:"app narrative, unsourced",ev:["Between about 13:00 and 14:00 Napoleon turned his centre to the right and brought it down off the plateau","Soult and Davout launch the converging assault on the Allied left."],note:"the wheel names the grenadier division in support. Ségur and Mikhailovsky-Danilevsky set the grenadiers moving toward the lakes about one; the arrival is derived."},
       p:[261,268],cf:"B",st:"advancing",via:[[213,222]],obj:"Support the wheel south",act:"Crosses the brook; whom it supported is disputed"},
    8:{p:[258,325],st:"attacking",act:"Comes down toward the meres in support; whether the grenadiers fought is disputed: Schönhals has a brigade bar the Kobelnitz pond, but also, after the 30th Bulletin, not in action, as in Thiébault"},
    9:{p:[248,363],st:"holding"}}},

/* ======================= ALLIED ======================= */
ahq:{ ech:"army", nation:"ru", arm:"hq", desig:"Allied H.Q.",
  name:"Allied Headquarters", commander:"Gen. Mikhail Kutuzov (commander-in-chief in name)",
  staff:"Tsar Alexander I and Emperor Francis II (Francis I of Austria) present; plan by Gen. Franz von Weyrother",
  strength:null, parent:null,
  army:{men:"about 83,600", guns:278, src:"Schönhals 1822, 83,645; Duffy 1977, 80,000-87,000 with 278 pieces"},
  role:"Russian and Soviet accounts hold that Kutuzov opposed the plan and was overruled by the Tsar; at the council itself he reportedly dozed rather than objecting. He rode with the 4th Column and was lightly wounded in the face.",
  note:"Allied strength is variously given: Schönhals's table sums to 82,575, Sokolov has about 80,000 with 318 guns, then 330, and Duffy 80,000-87,000 with 278 (read on his text layer); the 30th Bulletin claims 105,000, 25,000 of them Austrian. Roughly 16,000 were Austrian, by Schönhals's table (derived).",
  track:{
    0:{p:[408,198],st:"observing",obj:"Execute Weyrother's dispositions",cf:"B",act:"Kutuzov's headquarters at Krzenowitz, where the dispositions were read overnight. The emperors join the 4th Column on the plateau about 08:30-09:00"},
    3:{p:[293,240],st:"surprised",cf:"B",act:"The Tsar has just ridden up and ordered the 4th Column forward (about 08:45; Russian Biographical Dictionary, 1903). Soult appears on the heights; in Stutterheim Kutuzov orders the enemy faced and the height occupied; part of the II Column is recalled"},
    4:{p:[303,235],st:"engaged",cf:"B",act:"Kutuzov wounded in the cheek"},
    6:{p:[333,305],cf:"B",st:"holding",via:[[295,283]],moveMin:90,act:"Kutuzov, cut off from Austerlitz, goes down toward Hostieradek into the Littawa valley, with Kamensky's two regiments in Mikhailovsky-Danilevsky; in Langeron they come to him there later. They stand at the foot of the heights until half past three in his report, until evening in his letters of June 1806. The marker follows Kutuzov"},
    9:{tm:{dep:930,gr:"B",basis:"source",ev:["at the foot of the heights until half past three in his report"],note:"Kutuzov's report has the two regiments stand at the foot of the hill until half past three (Materialien 1806, p. 112; Kutuzov, documents, 1951, p. 258); his letter of June 1806 has them there until evening (p. 267)"},
       /* January 2027: [452,236] until the Littawa was drawn on its read course, which bends south here and would have put them back on the bank they had left; 0.6 km south-east, across it as before */
       p:[458,254],cf:"C",st:"withdrawing",via:[[352,316],[372,306],[396,299],[436,262]],act:"At dusk on the way to the road to Hungary with the two regiments (Mikhailovsky-Danilevsky). How far they had come is this map's"}}},
    /* the data task on the six positions plotted against the readings (24 December 2026, the owner's word): until then @6 [404,220], @8 [454,190] and @9 [480,148]
       (C each), "Headquarters falls back toward Krzenowitz" and before Austerlitz at nightfall, which no reading has. The way drawn from Hostieradek is the road
       the I Column had come by on 1 December, Herspitz, Waschan, Klein-Hostieradek (Schönhals, register S7.21): an inference; it keeps off the Litava's drawn marsh. moveMin sends him
       by the crest, where his letters have him with the two regiments: the clock's interpolation, no reading's hour. Until 29 December 2026 they came down with him; since then they
       join him there (kamensky@7): Langeron saw neither him nor his staff while they fought, and has him with the IV Column's remains by Hostieradek */

buxhowden:{ ech:"corps", nation:"ru", arm:"hq", desig:"Left Wing",
  name:"Left Wing Command", commander:"Gen. Friedrich Wilhelm von Buxhowden", parent:null,
  strength:40000, strengthNote:"Columns I–III with Kienmayer's advance guard: roughly 38,000–40,000 (Schönhals's table 38,480, Sokolov's 39,520, both by addition)",
  role:"Commands the whole southern attack. His own report has the news of the defeat behind him reach him between one and two in the afternoon; Langeron, a hostile witness, has him warned at eleven and alleged that he was drunk.",
  children:["kienmayer","dok","lang","prz"],
  track:{
    0:{p:[305,323],st:"forming",cf:"C"},
    2:{p:[274,347],st:"attacking",cf:"C",obj:"Turn the French right and cut the Vienna road",act:"Feeding all three columns into the Goldbach villages"},
    7:{p:[263,376],st:"engaged",act:"Only now learns, by his own report, that the plateau is lost"},
    8:{p:[300,369],st:"withdrawing",cf:"B",via:[[271,375]],act:"At the head of the left wing, gets past Augezd with the leading battalions (Schönhals; two of them in Mikhailovsky-Danilevsky)"},
    9:{p:[372,314],cf:"B",st:"retreating",via:[[321,381],[352,355]],act:"At dusk, with Langeron and two battalions, over the Litava and along its left bank toward Austerlitz (Mikhailovsky-Danilevsky). How far they had come is this map's"}}},
    /* the data task on the six positions plotted against the readings (24 December 2026, the owner's word): until then @9 by the Satschan mere, [280,429] (C), over its ice */

kienmayer:{ ech:"div", nation:"at", arm:"mixed", desig:"Advance Guard, I Column",
  name:"Kienmayer's Advance Guard", commander:"Feldmarschall-Leutnant Michael von Kienmayer",
  staff:"Grenz infantry (Broder Nr. 7, 1st and 2nd Szekler Nr. 14 and 15) with chevau-legers, hussars and Cossacks", parent:"buxhowden",
  strength:6340, strengthNote:"6,340, used here, is Schönhals's table, its lines making about 3,400 foot and 2,940 horse (its total line prints 2,440 horses), with two cavalry batteries, undated; Sokolov 6,380 (3,440 foot and 2,940 horse with 12 guns; the sum derived). Duffy's order of battle heads it 6,780 with 12 light pieces, but its rows make 3,440 foot (with 340 pioneers) and 3,440 horse, 6,880 (1977, p. 182; the sum derived); his narrative calls the figure, like the others, over-optimistic and nominal (read on its text layer). Smith (1998) is cited, not read", guns:12,
  role:"Opens the battle. The Allied extreme left.",
  track:{
    0:{p:[291,367],st:"forming",cf:"B",obj:"Take Telnitz and turn the French right",act:"Formed near Augezd before first light"},
    1:{p:[236,398],st:"attacking",cf:"B",via:[[272,378],[247,397],[228,409]],obj:"Take Telnitz",act:"Attacks the height in front of Telnitz, to open the defile for the I Column (Stutterheim)"},
    2:{p:[222,402],cf:"B",st:"engaged"},
    7:{p:[242,400],cf:"C",st:"holding",act:"Its cavalry formed beyond the Telnitz defile, west of the Goldbach, its battalions and guns in Telnitz (Stutterheim; Schönhals), until the French came down behind the column. The point drawn, between Telnitz and the Satschan mere, is where Schönhals has Carneville's brigade face Vandamme's descent: this map's"},   /* the final audits' Stage 4 (CL-HIS-08): until then "Holding west of the Goldbach as the trap closes
       behind it" (B, since Stage 0), the act right by the readings and the point 0.9 km east of the drawn brook; the point kept (moving it west would need
       a hold, which decision 285 (a) does not cover), the act saying both, graded C */
    8:{tm:{dep:870,gr:"C",basis:"app narrative, unsourced",ev:["Vandamme gains the height above Augezd; the causeway comes under fire."],note:"goes ahead once the French hold Augezd (Stutterheim; Schönhals), c. 14:30 on this map; the arrival is derived"},
       p:[300,445],st:"withdrawing",cf:"B",via:[[225,413],[214,431],[216.25,444.5],[219,451.5],[220.25,458.5],[228,456],[238,454.5],[249.75,452.5],[254,449.25],[262,446]],ice:true,obj:"Keep the dam between the meres open",
       act:"Kienmayer goes ahead with the Hessen-Homburg hussars to the heights between Satschan and Ottnitz, to keep open the one way of retreat left, the narrow dam between the two meres (Stutterheim; Schönhals). Carneville's brigade comes back over the dam; his other cavalry stays to cover Dokhturov (Schönhals). The place on the heights is this map's"},
    9:{p:[279,455],cf:"B",st:"withdrawing",
       act:"The Austrian cavalry stands on the height before Neudorf to cover the others (Schönhals), and is the rearguard of the march through the night; the French stay on the dam (Stutterheim). The point is this map's"}}},   /* the battle's evening
       (30 December 2026, the owner's word; register S19.3): until then no place of its own, drawn where it last stood */
    /* the data task on the A grades' second part (24 December 2026, the owner's word): until then @8 at Augezd, [296,377] (C), "Escape by the Augezd
       defile", which every reading has in French hands by then, and @9 on the ice of the Satschan mere, [269,436] (C), which no reading has at nightfall */

dok:{ ech:"div", nation:"ru", arm:"inf", desig:"I Column",
  name:"First Column", commander:"Lt.-Gen. Dmitry Dokhturov", parent:"buxhowden",
  strength:13490, strengthNote:"13,490, this map's working figure (13,240 infantry and 250 cavalry, a transcription no source read prints), with 64 guns: Sokolov has 13,800 infantry and 200 Cossacks with 64 guns; Schönhals's table 12,730 in its recapitulation (13,730 on its own sum line); Duffy's order of battle 13,650 with 40 light and 24 heavy pieces, its rows making 13,050 infantry with 250 Cossacks and 240 pioneers (1977, pp. 182-183; the sums derived)", guns:64,
  role:"Main weight of the attack on Telnitz.",
  track:{
    0:{p:[291,332],st:"forming",cf:"B",obj:"Follow Kienmayer through Telnitz and wheel north",act:"At the southern end of the Pratzen plateau"},
    1:{tm:{dep:420,gr:"A",basis:"source",ev:["Dokhturov's I Column leaves its camp as the disposition ordered"],note:"the departure at seven as the disposition ordered (Materialien 1806 pp. 101-106) and as Buxhowden's and Kutuzov's reports give it (Kutuzov, documents, 1951, pp. 241-242, 255-258); the arrival is derived"},
       p:[258,371],st:"advancing",cf:"C",act:"Leaves its camp at seven, as the disposition ordered, and descends toward the Goldbach (Buxhowden's report)"},
    2:{p:[232,397],st:"attacking",cf:"B",obj:"Force the crossing at Telnitz",act:"Pushes into Telnitz behind Kienmayer"},
    7:{p:[226,404],cf:"B",st:"engaged",act:"Attacked from the west by Davout and from the rear off the heights"},
    8:{tm:{dep:870,at:900,gr:"C",basis:"app narrative, unsourced",ev:["Vandamme gains the height above Augezd; the causeway comes under fire.","French guns fire on the retreat over the Satschan ice."],note:"turned back once the French hold Augezd, c. 14:30, and on the plain when the ice is fired on, c. 15:00; shown across that range"},
       p:[236,395],st:"retreating",cf:"B",act:"Turned back from Augezd, which the French hold, it gathers on the plain between Telnitz and the Satschan mere, covered by the Austrian cavalry (Stutterheim; Schönhals)"},
    9:{tm:{dep:900,at:970,gr:"B",basis:"source",ev:["Beyond the dam some 8,000 men of the left form again (Stutterheim)."],note:"on the plain when the ice is fired on, about three on this map; beyond the dam and forming again about four, as night begins to fall, in Stutterheim, who was there. The ten minutes more are this map's: 4.6 km from the plain, over the dam"},
       p:[285,468],cf:"B",st:"retreating",via:[[225,413],[214,431],[216.25,444.5],[219,451.5],[220.25,458.5],[228,456],[238,454.5],[249.75,452.5],[254,449.25],[262,446]],ice:true,
       act:"Falls back by the narrow dam between the two meres, part of it over the ice, which gives way in places (Stutterheim; Mikhailovsky-Danilevsky). Past it by about 16:00, at least 8,000 men form again on the heights before Neuhof (Stutterheim), here taken for Schönhals's Neudorf, now Nesvačilka, 3 km from Satschan. The point is this map's. They march on through the night, which is not drawn"}}},
    /* the data task on the A grades' second part (24 December 2026, the owner's word): until then @8 1.0 km west of Augezd, [268,384] (C), and @9 on the
       ice at nightfall, [265,429] (C), by way of Augezd, [292,377]: against every reading. The battle's evening (30 December 2026, the owner's word; register S19.3, S19.4):
       until then @9 [276,458] (C), by Satschan, reached only as phase 9 opened */

lang:{ ech:"div", nation:"ru", arm:"inf", desig:"II Column",
  name:"Second Column", commander:"Lt.-Gen. Louis de Langeron",
  staff:"A French émigré in Russian service", parent:"buxhowden",
  strength:11700, strengthNote:"11,700 with 30 guns, as Duffy's order of battle prints them (1977, p. 183); Schönhals's table gives 10,840 infantry, and so Sokolov, with 300 cavalry and 30 guns. The figure includes Kamensky's brigade, drawn on its own",
  role:"Attacks Sokolnitz. Warned by Kamensky, Langeron rode up to his brigade on the heights, then back to Sokolnitz, and sent two battalions of the Kursk regiment to its help, too late (his memoirs and report); Schönhals instead has that regiment left in reserve behind Sokolnitz.",
  children:["kamensky"],
  track:{
    0:{p:[291,308],st:"forming",cf:"B",obj:"Pass the brook",act:"Formed on the plateau beside Dokhturov"},
    1:{tm:{dep:420,gr:"B",basis:"source",ev:["the disposition ordered all the columns to march at 07:00","the II and III Columns at 07:30","the II Column coming down at 08:00"],note:"the departure at seven as the disposition ordered (Materialien 1806 pp. 101-106); Schönhals has the II and III Columns leave at half past seven (1873, p. 160), Buxhowden's report the II Column come down at eight (Kutuzov, documents, 1951, pp. 241-242), Mikhailovsky-Danilevsky the first three columns between seven and eight (1844, p. 177): grade B, the map's choice among them; the arrival is derived."},
       p:[268,328],cf:"C",st:"advancing"},
    2:{p:[214,367],st:"attacking",cf:"B",obj:"Take Sokolnitz village",act:"Storms Sokolnitz; Kamensky's brigade marches at the rear of the column"},   /* the final audits' Stage 4 (CL-HIS-11): at the
       village's brook crossing, the drawn Goldbach's nearest point to the village's, where the readings have Langeron himself and Olsufiev's brigade in
       the village (S7.56, S7.60, C1.c4); until then [235,350] (A), 0.98 km east of the village across the brook. @4 stays there too (it was
       [247,336], up the slope): the column holds the village while Langeron rides back with the reinforcements its act names, so that its
       marker no longer drifts back from the village under "Attacking" through phases 2 and 3 */
    4:{tm:{at:630,gr:"B",basis:"source",ev:["Langeron leaves the attack on Sokolnitz to Olsufiev, rides up to Kamensky's brigade and stays with it under fire"],note:"Langeron's ride up to Kamensky, about half past ten by his report: a dragoon officer comes to him about ten and again half an hour later, with word of the French, and Kamensky's own word a minute after that; his memoirs have both just after half past nine"},
       p:[214,367],st:"engaged",cf:"C",act:"Fights on in Sokolnitz under Olsufiev while Langeron is with Kamensky's brigade on the heights, from about 10:30 to about 12:30 in his report"},
    7:{p:[233,357],st:"engaged",act:"Back in Sokolnitz about 12:30, Langeron sends two battalions of the Kursk regiment up to Kamensky (his report): too late, they are surrounded, half killed and half taken in his memoirs. The column is driven back toward Sokolnitz; that Davout did it is this map's reading"},
    8:{p:[253,378],st:"retreating"},
    9:{p:[334,404],st:"retreating",via:[[288,386],[304,387]],
       act:"About 15:30 what is left of it struggles through the canals by Augezd, Langeron among the last (his report). Schönhals has it go by the dam with Dokhturov, Mikhailovsky-Danilevsky has Langeron with Buxhowden. The place drawn, beyond the canals, is this map's"}}},
    /* the owner's word, 29 December 2026: Langeron's report (scan pp. 60-61, S18.3) and memoirs (scan pp. 37-38, S18.4) have what was left of his column cross the canals by the
       bad bridge near Augezd and make for the road to Hungary. The crossing, 0.6 km from the village, and the place beyond it, 1.5 km from it, are this map's (C). Until then
       [283,466] (C), 1.0 km south-east of Satschan, over the dam and the ice, after Schönhals (24 December 2026); before that [284,378] (C), beside the French in Augezd */

kamensky:{ ech:"bde", nation:"ru", arm:"inf", desig:"Brigade, II Column",
  name:"Kamensky's Brigade", commander:"Maj.-Gen. Sergey Kamensky", parent:"lang",
  strength:4250, strengthRange:[4000,4500], strengthNote:"the Fanagoria Grenadier and Ryazhsk Musketeer regiments, as Mikhailovsky-Danilevsky names them (1844, pp. 167, 179, 187-189, 198, 205, p. 187 citing Langeron's report to Kutuzov; its French translation of 1846 the same), who places the Ryazan regiment in Tolstoy's corps sent to Swedish Pomerania (1844, p. 257). The other reading, kept: Ryazan in the Materialien of 1806 (its list of the columns and its translation of Kutuzov's report; its translation of Stutterheim prints 'Rhiäsky') and in Duffy's order of battle (1977, p. 183). Mikhailovsky-Danilevsky forms the brigade of these two regiments; Stutterheim (1806) and Thiébault have them reinforce it (disputed). About 2,000 each, as Schönhals's table prints them (1873, p. 177), its brace taking in the Kursk regiment too; Sokolov gives each three battalions (t. II, p. 195); Duffy's rows add 200 dragoons, 100 Cossacks and 150 pioneers, 4,450 in all (1977, p. 183; the sum derived), and keep the Kursk regiment in Olsuvev's brigade",
  role:"Allied initiative on the plateau: Langeron, who commanded the column, has Kamensky turn it about on his own judgement and denies that Kutuzov ordered it. The other accounts are kept: sent by Langeron in Schönhals; ordered onto the ridge by Kutuzov in his official report; no order of his named in his private relation of March 1806.",
  track:{
    2:{p:[259,316],st:"march",cf:"B",obj:"Follow the II Column to Sokolnitz",act:"Marching at the rear of Langeron's column"},
    3:{p:[269,298],st:"countermarch",cf:"B",
       tm:{dep:555,gr:"C",basis:"app narrative, unsourced",ev:["this map begins it at 09:15, once the French are up"],note:"Kamensky's word reaches Langeron just after half past nine in Langeron's memoirs, about half past ten in his report; this map begins the turn as its climb ends, 09:15; the arrival is derived"},
       obj:"Retake the Pratzeberg",act:"Kamensky sends word to Langeron that the French are taking the heights and turns his brigade about before any order reaches him (Langeron; Mikhailovsky-Danilevsky after him). In Schönhals Langeron sends it, in Kutuzov's official report Kutuzov orders it"},   /* the history audit,
       question 5 (26 December 2026, the owner's word; MA-07): the turn follows the climb and begins as it ends on this map. Until then a declared hold (decision 286 (a), CL-HIS-07) turned the
       brigade as phase 3 opened, before any Frenchman was on the crest he is said to see, while his event dated it an hour later */
    4:{p:[279,289],st:"counterattack",cf:"B",moveMin:9,
       tm:{at:585,gr:"C",basis:"app narrative, unsourced",ev:["Kamensky turns his brigade about and attacks the French on the crest."],note:"the attack reaches the crest at 09:45, this map's hour; until then the brigade halts and forms, as Mikhailovsky-Danilevsky has it (1844, p. 187)"},
       obj:"Drive Saint-Hilaire off the crest",act:"Attacks up to the crest; in Thiébault the 10e Légère, alone, faces the whole brigade"},
    5:{p:[291,279],cf:"B",st:"engaged",act:"Fights on, two to three hundred paces from the French and a little below them, for nearly two hours; more than 1,200 killed, it still holds out at about 12:30 (Langeron)"},
    7:{tm:{dep:765,gr:"B",basis:"source",ev:["it still holds out at about 12:30 (Langeron)"],note:"about half past twelve in Langeron's report the brigade could not hold much longer; its flank is turned and it goes back after that. That it leaves at 12:45 is this map's; the arrival is derived"},
       p:[326,306],st:"holding",cf:"B",via:[[296,286],[306,300]],act:"Its flank turned, it goes back by its right to Kutuzov and what is left of the IV Column by Hostieradek (Langeron). At the foot of the heights it faces the French until half past three in Kutuzov's report, until evening in his letter of June 1806; Schönhals instead has it driven back over Augezd"},
    9:{tm:{dep:930,gr:"B",basis:"source",ev:["it faces the French until half past three in Kutuzov's report"],note:"Kutuzov's report has the two regiments stand at the foot of the hill until half past three (Materialien 1806, p. 112; Kutuzov, documents, 1951, p. 258); his letter of June 1806 has them there until evening (p. 267)"},
       /* January 2027: [446,244] until the Littawa was drawn on its read course (as the headquarters); 0.4 km south, across it as before */
       p:[448,258],st:"withdrawing",cf:"C",via:[[350,318],[372,309],[396,302],[434,265]],act:"At dusk on the way to the road to Hungary with Kutuzov (Mikhailovsky-Danilevsky). How far it had come is this map's"}}},
    /* the data task on the six positions plotted against the readings (24 December 2026, the owner's word): the readings that place Kutuzov place these two
       regiments with him. Until then @6 [305,279] "broken", @7 [371,254] and @8 [397,221], falling back east toward Krzenowitz (C each), which no reading has. The way down from the
       crest is in no reading: of those measured, the one over the gentler ground, south of the spur, is drawn. The same day, on what GitHub's visual check found: @6 was
       [327,301], just inside PLATEAU_POLY, so the derived reading counted the brigade "on the heights" that every reading here has it leave; [326,306] is off them, 160 m on.
       On 29 December 2026, by the owner's word and Langeron's memoirs and report (S17): the brigade holds at @5 until phase 7 opens, and the place at the foot is @7's, no longer @6's. No point moved */

prz:{ ech:"div", nation:"ru", arm:"inf", desig:"III Column",
  name:"Third Column", commander:"Lt.-Gen. Ignacy Przybyszewski", parent:"buxhowden",
  strength:7700, strengthNote:"7,700, this map's working figure, with 30 guns: Schönhals's table gives 8,570 with 500 horse, Sokolov 8,000 infantry with 30 guns, and Duffy's order of battle 7,770 (1977, p. 183)",
  role:"Attacks the Sokolnitz castle; surrounded and destroyed as a formation.",
  track:{
    0:{p:[284,228],st:"forming",cf:"B",obj:"Reach the Sokolnitz castle",act:"Camped by Pratzen, on the heights to the right of the village (Stutterheim; its commander's report has the camp by the village). How far from it no account says: the place drawn, to the north-east, is this map's"},   /* the data task on the A
       grades' second part (24 December 2026, the owner's word): until then on the Pratzeberg, [290,282] (C), 1.3 km south of the village */
    1:{tm:{dep:420,gr:"B",basis:"source",ev:["the disposition ordered all the columns to march at 07:00","as did the III Column in Przybyszewski's report","the II and III Columns at 07:30"],note:"the departure at seven as the disposition ordered (Materialien 1806 pp. 101-106) and as Przybyszewski's report gives it (Kutuzov, documents, 1951, pp. 269-270); Schönhals has the II and III Columns leave at half past seven (1873, p. 160), and Stutterheim has the III Column only just off the height by Pratzen at about nine (1806, p. 60): grade B; the arrival is derived."},
       p:[276,243],cf:"B",st:"advancing",act:"Leaves its camp at seven and passes through Pratzen, then goes over ploughland cut by ditches, not by the road (its commander's report)"},   /* the village it passes through; until 24 December 2026 a waypoint
       of this map's off that route, [266,296] (C) */
    2:{p:[215,341],st:"attacking",cf:"B",obj:"Take the castle",act:"Storms the castle grounds"},
    4:{p:[215,341],st:"engaged"},
    7:{p:[215,341],st:"encircled",cf:"B",obj:"Break out toward Kobelnitz",act:"Cut off by Soult from the east and Davout from the west"},
    8:{p:[227,309],st:"broken",cf:"B",moveMin:20,act:"Attempts to break out north toward Kobelnitz; the column disintegrates"}   /* timing inferred: holds at Sokolnitz until it is surrounded (~14:00, the file's own event), then breaks out */
    /* Stage 8, the follow-up 8J (decision 259 (a)): phases 2, 4 and 7 re-plotted at the castle and the pheasantry as corrected (LANDMARK_SITES.castle,
       WOODS[0]), where the acts put the column ("Storms the castle grounds", with "and the pheasantry" until 27 December 2026, no account read naming a fight for it; until the final audits' WP-01 "the walled castle grounds and the pheasant enclosure"; the objective arrow's words that the
       model has the column there from phase 2 on, "Cut off by Soult from the east and Davout from the west"; Schönhals 1873, p. 160: its head "rückte
       in Sokolnitz ein"): one place for the three, the column holding at Sokolnitz until it is surrounded (the correction pass's inference), graded B: the
       sector documented, the frontage an approximation, the castle's and the pheasantry's sites in 1805 the 1825 sketch's carried back. Until 8J
       [238,332] (A), [233,344] and [227,338] (A): by the build's castle, 535 m south-east of its site, east of the drawn brook */,
    9:{p:null,st:"captured",act:"Broken near Kobelnitz, most of it lost. Przybyszewski was later court-martialled."}}},

col4:{ ech:"corps", nation:"at", arm:"inf", desig:"IV Column",
  name:"Fourth Column", commander:"FML Graf Kollowrat and Lt.-Gen. Mikhail Miloradovich", parent:null,
  strength:16115, strengthRange:[12000,23900], mixedNote:"Austrian and Russian: fifteen Austrian battalions and twelve Russian (Stutterheim 1806; Schönhals 1873)",
  strengthNote:"16,115, the recapitulation of Schönhals's table (1873, p. 178; the Russian wing 6,965, the Austrians 9,150, p. 177, whose own sum line prints 16,118), with 52 light and 24 heavy guns; Sokolov gives 15,900 infantry and 300 cavalry with 76 guns in 27 battalions. Duffy's order of battle heads it 23,900 with 52 light and 24 heavy pieces, but its rows make 16,065, the Russians 6,625 and the Austrians 9,440 (1977, pp. 183-184; the sums derived). Smith (1998) is cited, not read. Other figures: about 12,000 with fourteen Russian battalions (WarHistory; Stutterheim 1806 and Schönhals 1873 count twelve); 17,000 (Napoleon-Empire); 23,900 (Chandler 1966, p. 417). Until the final audits' Stage 2 this map drew 13,900, credited to Duffy and Smith, who do not print it",
  role:"Was to follow the others down by Kobelnitz. Delayed, then caught in the open by Soult.",
  children:["milo","kollo"],
  note:"Its objective was Kobelnitz. Liechtenstein's cavalry, misplaced on the left, crossed its line of march riding north-west and held it up; Russian accounts put the delay chiefly on Kutuzov's reluctance to leave the heights."},

milo:{ ech:"div", nation:"ru", arm:"inf", desig:"Russian wing, IV Column",
  name:"Miloradovich's Russians", commander:"Lt.-Gen. Mikhail Miloradovich", parent:"col4",
  strength:6965, strengthRange:[4800,7000],
  strengthNote:"6,965 is Schönhals's table (1873, p. 177): until the final audits' Stage 2 this map drew 4,800, its 13,900 for the column less the Austrian brigades' 9,100; Schönhals (1873) gives the Russian wing twelve battalions and 6,965 men, including two pioneer companies and two squadrons of Austrian dragoons (Smolensk's figures not printed), and Stutterheim (1806) twelve battalions; WarHistory has fourteen, which at 350-500 men would give 4,900-7,000. The earlier 10,000 had no source",
  track:{
    0:{p:[325,230],st:"forming",cf:"B",obj:"Advance on Kobelnitz",act:"In two lines behind the III Column, which camped on the heights by Pratzen (Stutterheim; Schönhals); its distance from the village is this map's"},   /* the final audits' Stage 4 (CL-REC-06, the prior audit's G-3): until then
       A, "Formed on the plateau near Pratzen village", plotted 1.6 km from it; the readings give the sector, not the point */
    2:{p:[299,238],st:"delayed",cf:"B",obj:"Advance on Kobelnitz",act:"Held up while Liechtenstein's cavalry crosses its front from left to right"},
    3:{p:[290,237],st:"surprised",cf:"B",act:"Arrives on the ground where the III Column had camped as the French are seen in a hollow before Pratzen (Stutterheim)"},
    4:{p:[315,237],st:"counterattack",cf:"B",act:"Rallied by Kutuzov, fights by Pratzen and is pushed back"},
    6:{p:[392,232],cf:"C",st:"withdrawing",hold:true},   /* the final audits' Stage 4, owner decision 285 (a): the column holds through its counterattack and withdraws as phase 6 opens (a design rule, no hour read) */
    8:{p:[461,161],cf:"C",st:"retreating",act:"Back across the brook, withdrawing on Austerlitz, where the Tsar orders Miloradovich to hold the town (his report; Mikhailovsky-Danilevsky). The point, halfway from Krzenowitz to Austerlitz, is this map's"},
    9:{p:[475,170],cf:"B",st:"holding"}}},   /* the final audits' Stage 4 (CL-HIS-10): @8 was [446,210] (B carried from @4), 19 m from the drawn Litava's
       line, its legs crossing the river twice where no road or reading puts a crossing; his report takes the column into Austerlitz and
       Mikhailovsky-Danilevsky has it between Austerlitz and Krzenowitz at dusk: the point now on that line, C; @9 B on that basis */

kollo:{ ech:"div", nation:"at", arm:"inf", desig:"Austrian wing, IV Column",
  name:"Kollowrat's Austrians", commander:"FML Graf Kollowrat",
  staff:"Brigades: Jurczek · Rottermund", parent:"col4",
  strength:9150, strengthNote:"9,150 infantry, the lines of Rottermund's and Jurczek's brigades in Schönhals's table (1873, p. 177); until the final audits' Stage 2 this map drew about 9,100",
  track:{
    0:{p:[355,226],st:"forming",cf:"B",obj:"Follow the Russian wing toward Kobelnitz"},
    2:{p:[325,229],st:"delayed",cf:"C",act:"Waiting for Liechtenstein's cavalry to clear its front"},
    3:{p:[324,233],cf:"C",st:"surprised"},
    4:{tm:{at:615,gr:"C",basis:"app narrative, unsourced",ev:["Jurczek's Austrians attack the Pratzeberg; French and Austrians briefly mistake each other's identity."],note:"the attack on the summit, c. 10:15 on this map, is the arrival at this plotted position; no source read gives the hour, and the sources tie the attack to Kamensky's"},
       p:[298,275],st:"counterattack",cf:"B",obj:"Retake the Pratzeberg",act:"Jurczek and Rottermund attack the summit; each side for a moment takes the other for friends"},
    5:{p:[332,257],st:"engaged",cf:"B",act:"Fighting for the crest by the Pratzeberg; where each brigade stood no account read says. The accounts differ: Schönhals has the Austrians and Kamensky climb the height in a second bayonet attack before Boyer's dragoons drive them off; Thiébault has them dispersed by his guns"},
    6:{p:[331,200],st:"withdrawing",cf:"C",act:"Both brigades fall back east off the plateau"},
    8:{p:[454,196],cf:"C",st:"retreating"},
    9:{p:[478,153],cf:"B",st:"holding",act:"At dusk between Austerlitz and Krzenowitz with the rest of the column (Mikhailovsky-Danilevsky); Stutterheim has the column go on to Hodiegitz"}}},

lich:{ ech:"corps", nation:"ru", arm:"cav", desig:"V Column", mix:{nation:"at", share:0.2},
  name:"Fifth Column (cavalry)", commander:"FML Prince Johann von Liechtenstein",
  staff:"Mixed, mostly Russian: the Austrian cuirassier brigades of Caramelli and Weber (about 1,100; Schönhals 1873; Duffy 1977; Smith 1998) and the Russian brigades of Shepelev, under Lt.-Gen. Essen, and Penitsky, under Lt.-Gen. Uvarov (Schönhals 1873); Mikhailovsky-Danilevsky has Uvarov's three regiments sent to Bagration's left the evening before (disputed). Duffy's order of battle heads one Russian brigade 'Lt.-Gens. Essen II, Gladkov' (1977, p. 184); no Gladkov is found in the text layers of Schönhals, Stutterheim, the Materialien, Mikhailovsky-Danilevsky, Sokolov and the other works read, nor on the Fifth Column's pages read on their images, so the name rests on Duffy alone. Uvarov's brigadier is Penitsky in Schönhals and Gizhitsky in Sokolov", parent:null,
  strength:5400, strengthNote:"5,400 is this map's working figure, inside the range read: 5,600 in 69 squadrons, the Austrians 1,100 (Schönhals, undated); 4,600 with 24 guns (Sokolov; Stutterheim gives 4,600 horses on 27 November); about 3,600 without Uvarov's three regiments, which Mikhailovsky-Danilevsky sends to Bagration the evening before (derived).", guns:24,
  role:"Camped behind the 3rd Column, it had to cross the infantry's path to reach the right; who held up whom is disputed.",
  track:{
    0:{p:[296,243],st:"forming",cf:"B",obj:"Join the Allied right beyond Blasowitz",act:"Camped behind the 3rd Column; must ride north-west across the army's line of march"},
    2:{p:[319,214],st:"countermarch",cf:"C",obj:"Reach the right wing",act:"Crosses the infantry's path; who waited is disputed"},
    3:{p:[317,191],cf:"C",st:"march"},
    5:{p:[298,156],st:"charging",cf:"B",obj:"Break the French cavalry screen",act:"Its Uhlans charge Kellermann's light horse through the French infantry and are met by the cavalry behind it, between Caffarelli's line and Rivaud's (Stutterheim)"},
    6:{p:[341,152],cf:"C",st:"repulsed",hold:true},   /* decision 285 (a): holds through its charge, falls back as phase 6 opens */
    7:{p:[387,145],cf:"C",st:"withdrawing"},
    8:{p:[382,206],cf:"B",st:"holding",act:"Covers the IV Column's retreat: until nightfall the cavalry holds the foot of the Pratzen heights, between that village and Krzenowitz (Stutterheim). Mikhailovsky-Danilevsky has it between Krzenowitz and Austerlitz at dusk. The point is this map's"},   /* the battle's
       evening (30 December 2026, the owner's word; S7.31): until then [437,129] (C), 2.2 km north of Krzenowitz */
    9:{p:[469,110],cf:"B",st:"withdrawing",hold:true,act:"Goes back after dark to the heights before Austerlitz, where its Austrian cavalry stands at six (Stutterheim)"}}},   /* a declared hold: it leaves as phase 9 opens, "until nightfall" */

bag:{ ech:"corps", nation:"ru", arm:"inf", desig:"Advance Guard",
  name:"Advance Guard of the Right", commander:"Lt.-Gen. Prince Pyotr Bagration", parent:null,
  strength:13700, strengthNote:"about 13,000 to 14,000: 13,000 in Schönhals (1873, p. 178), 13,700 with 42 guns in Duffy (1977, p. 184); 10,500 with 42 in Sokolov (II, p. 198)", guns:42,
  role:"Holds the Brünn–Olmütz highway. Driven back from Holubitz and Kruh, it re-forms on the height toward Rausnitz and withdraws toward Austerlitz in the evening (Stutterheim; Schönhals).",
  track:{
    0:{p:[352,64],st:"holding",obj:"Hold the highway and cover the Allied right",cf:"B",act:"Astride the Olmütz highway by the Posoritz post house, from which Stutterheim has him advance; his line reaches south toward Holubitz, held with Krug by Ulanius's jägers. The exact line is not established"},
    5:{tm:{dep:570,gr:"B",basis:"app narrative, unsourced",ev:["Lannes advances along the highway and meets Bagration."],note:"Bagration's counter-attack is dated c. 09:30; before it he holds"},
       p:[262,68],st:"attacking",cf:"B",obj:"Drive Lannes back on Brünn",act:"Seeks to occupy the heights by Bosenitz, north of the highway (Stutterheim); cannot get past the Santon battery"},
    6:{p:[300,76],st:"holding",cf:"C",hold:true,act:"Falls back fighting after Blasowitz is lost (this map's sequence; Schönhals has its line broken later)"},   /* the history audit,
       question 3 (26 December 2026, the owner's word): until then a dated departure at the same minute, "with Blasowitz's fall". Blasowitz falls earlier now, so nothing dates
       this move: it begins as phase 6 opens, as before, by the declared hold, which dates nothing (still a named conflict with Schönhals, who has it later) */
    7:{p:[338,30],st:"withdrawing",act:"Falls back from the line Sokolov gives him, between the post house and Kowalowitz; point estimated"},
    8:{p:[386,38],st:"retreating",cf:"B",act:"On the height toward Rausnitz, covering the Allied right (Schönhals); he is behind Austerlitz at six in Stutterheim, the hour Schönhals has him set off"},
    9:{tm:{dep:990,at:1080,gr:"B",basis:"source",ev:["Bagration is behind Austerlitz (Stutterheim); Schönhals has him set off only then."],note:"behind Austerlitz at six in Stutterheim: the arrival. The start is this map's: after the order, which Langeron, who was not there, has reach him at four, and with the end of the firing in the north. Schönhals has him set off about six"},
       p:[533,119],st:"retreating",cf:"B",via:[[450,84],[510,100]],act:"The Tsar orders him back: he leaves the high road and marches on Austerlitz, to hold it and cover the army (Langeron; Czartoryski). At six he is behind the town (Stutterheim); his own report has him join the Guard there at night. The way drawn is this map's"}}   /* the battle's evening (30 December
       2026, the owner's word; register S19.1, S19.2, C2.20): until then @9 [414,13] (C), by the Rausnitz road, and no march. Stage 8, the follow-up 8K (decision 260 (a)): re-plotted from the readings with the highway and the post
       as corrected (docs/stage8-evidence/8k/register.md). Phase 0 astride the road between the post and Holubitz, B: Stutterheim has him advance
       from the post house with Krug and Holubitz held by Ulanius's jägers; the line itself not established. Phase 5 kept: the ground east of
       Bosenitz, north of the road as corrected, taken for Stutterheim's "Anhöhen bey Dwaroschna", B (the identification this map's). Phases 6
       and 7 this map's falling back along the road, at its distances from the Santon's foot (2.3 and 3.0 km), C; phase 7 moved on 28 December
       2026 by the owner's word, from [321,70] on the road to [338,30] north of it, C still: Sokolov (t. II, p. 60, S15.8) has his line stand
       aslant to the road, its left on the post house and its right a little before Kowalowitz. The point is halfway between the middle of
       that line in his words, [345,24], and on his sketch map, [330,34] (p. 54, S16.1). Phase 8 astride the road on the
       rise east of the post, Schönhals's height between Rausnitz and the post house ("right of" the road read as neither side), B (that the
       point is that height this map's inference). Phase 9 on the road toward Rausnitz, 0.4 km inside the frame, C: Mikhailovsky-Danilevsky has
       him by Rausnitz at dusk, Schönhals and Stutterheim send him toward Austerlitz by six (question 180 (c) kept). Until 8K [319,49] (B),
       [262,68] (B), [284,57], [304,46], [337,29] (B), [366,14]: by the correction pass's along(), on its constructed road */},

constantine:{ ech:"corps", nation:"ru", arm:"guard", desig:"Imperial Guard",
  name:"Russian Imperial Guard", commander:"Grand Duke Constantine Pavlovich", parent:null,
  strength:10500, strengthNote:"Duffy gives the Guard 10,530 men and 40 pieces; his rows give 6,730 infantry, the Guard grenadier regiment's 2,300 'in reserve' among them, 2,900 horse and 100 pioneers, 9,730 in all, so 800 of his total is in no row (1977, pp. 184-185). This map draws the 4,430 infantry with the Tsesarevich and the 2,900 horse. Smith (1998) is cited, not read. Narrative accounts often give about 8,500", guns:40,
  role:"The reserve of the Allied right (Stutterheim); the disposition posts it at daybreak behind Blasowitz and Kruh, to reinforce Liechtenstein's cavalry and the left of Bagration's advance guard. Engaged after 11:00; the hour and the aim are disputed.",
  children:["rg_inf","rg_cav"]},

rg_inf:{ ech:"div", nation:"ru", arm:"guard", desig:"Guard Infantry",
  name:"Guard Infantry", commander:"Not established on the day", parent:"constantine",
  strength:4430, strengthNote:"4,430: the seven battalions with the Tsesarevich in Duffy's order of battle, the Izmailovsky 1,000, Semenovsky 1,400 and Preobrazhensky 1,500, two battalions each, the Guard jägers 530 (1977, pp. 184-185; Schönhals's rows, 1873). Duffy's 6,730 for the Guard infantry adds a Guard grenadier regiment of three battalions, 2,300, 'in reserve', which this map does not draw; Sokolov puts the Life Grenadiers in Maliutin's separate column. Smith (1998) is cited, not read. Who commanded it on 2 December is not established by the sources read. Maliutin commanded the Guard infantry at Olmütz and on the march (Mikhailovsky-Danilevsky; the Chevalier Guard's history), and Sokolov's order of battle for 2 December still titles him commanding all the Guard infantry; but on the day he led a separate column, the Life Grenadiers and the Chevalier Guard, which came up late, the Chevalier Guard sent ahead (Sokolov; the Chevalier Guard's history; the Allied report printed in 1806). The Guard infantry with the Tsesarevich is under Depreradovich 1st, commander of the 1st Guard infantry brigade, in Sokolov alone, with no source on his page",
  track:{
    0:{p:[413,202],st:"reserve",cf:"B",obj:"Take post at daybreak behind Blasowitz and Kruh",act:"In camp on the height between Austerlitz and Krzenowitz (the official report; Stutterheim; Schönhals). The disposition orders it at daybreak to the position behind Blasowitz and Kruh, to support Liechtenstein's cavalry and Bagration's left"},
    5:{p:[378,196],st:"advancing",cf:"C",act:"Where it stood is divided: on the heights by Blasowitz and Krug, its jägers in Blasowitz, in Stutterheim, Schönhals and the official report; across the brook at the Walk-Mühle and about a verst beyond, toward Blasowitz, in Mikhailovsky-Danilevsky. The point drawn is this map's. In the official report and Mikhailovsky-Danilevsky Blasowitz falls before Liechtenstein's uhlans charge, as on this map"},
    /* the final audits' Stage 4 (CL-HIS-03): the Guard's divided register made visible (S7.42-S7.54, C6.21, C6.c6). Until then @0 A, "Remain in
       reserve near Krzenowitz", "On the high ground near Allied headquarters", and @5 A carried; @6 A. The readings put the camp on the height
       between Austerlitz and Krzenowitz, and the official report's "height of Krzenowitz" is the afternoon's order, not the morning's place */
    6:{p:[327,194],st:"counterattack",cf:"B",obj:"Retake the plateau",act:"Attacks Vandamme and overthrows the first two French columns with the bayonet (Mikhailovsky-Danilevsky); the Life Guard Horse cuts down a battalion of the 4th Line and one of the 24th Light and takes the 4th's eagle (Schönhals)"},
    /* the final audits' Stage 4, owner decision 285 (a) (CL-HIS-05): the Guard holds at its attack place through phase 6 and is driven off as
       phase 7 opens (a declared hold; no hour read); until then the default rule walked it east from phase 6's start under "Counter-attacking" */
    7:{p:[397,196],cf:"B",st:"repulsed",hold:true,act:"Driven off the plateau by the French Guard cavalry; Ségur has Bernadotte about to complete its defeat, and Savary one of his divisions break the Guard infantry"},
    8:{p:[447,178],cf:"B",st:"retreating"},
    9:{p:[475,144],cf:"B",st:"holding",act:"Stands before Austerlitz almost until midnight (Kutuzov's report); behind the town at dusk in Mikhailovsky-Danilevsky"}}},

rg_cav:{ ech:"div", nation:"ru", arm:"cav", desig:"Guard Cavalry",
  name:"Guard Cavalry", commander:"Lt.-Gen. Andrei Kologrivov", parent:"constantine",
  strength:2900, strengthNote:"2,900 horse: Duffy's rows, the Chevalier Garde 800, the Gardes du Corps 1,000, the Life Guard Hussars 800 and the Life Guard Cossacks 300 (1977, p. 185), rows of Schönhals's table (1873, p. 178), not a second count. Smith (1998) is cited, not read. Kologrivov's command on 2 December is in Sokolov's order of battle, with no source on his page; Schönhals's table names a Lieutenant-General 'Kollowrizow' over the whole Guard (1873, p. 178), and Duffy's heading a Lieutenant-General of Cavalry Kologrivov among the reserve's generals; Mikhailovsky-Danilevsky and the Chevalier Guard's history have him command the Guard cavalry at Olmütz and on the march, and the Chevalier Guard came up in Maliutin's separate column. The first name 'Andrei' is cited, not read",
  track:{
    0:{p:[423,193],st:"reserve",cf:"B",act:"In camp with the Guard infantry on the height between Austerlitz and Krzenowitz. The Chevalier Guard, with the Life Grenadiers in Maliutin's column, is a march behind and comes up only as the Guard falls back (the official report; Sokolov); the strength drawn counts it from the start: this map's"},
    6:{p:[321,189],st:"charging",cf:"B",obj:"Break the French line on the plateau",act:"The Guard cavalry takes the eagle of the 4th Line (the Life Guard Horse in Stutterheim and an Allied report of 1806, Chevalier Guards and cuirassiers in Marbot). The Chevalier Guard's charge is then broken by Bessières and Rapp; Prince Repnin captured"},
    7:{p:[406,188],cf:"B",st:"repulsed",hold:true},   /* decision 285 (a), as the Guard infantry's @7 */
    8:{p:[452,164],cf:"B",st:"retreating"},
    9:{p:[481,132],cf:"B",st:"holding",act:"With the Guard infantry before Austerlitz almost until midnight (Kutuzov's report); behind the town at dusk in Mikhailovsky-Danilevsky"}}}
};

/* ---------------- terrain and settlement features ---------------- */
var FEATURES = [
{id:"pratzen", p:[302,249], kind:"height", name:"Pratzen Heights",
 sub:"Dominant central plateau: a crest about 3 km long from Stare Vinohrady to the Pratzeberg",
 facts:[["Relief","Summit about 115 m above the Goldbach by Kobelnitz (324 m against 207 m); Pratzen village lies in a hollow at 247 m"],["Extent","Runs north–south between Blasowitz and the Litava"],["Held at dawn by","Allied 4th Column and the departing I–III Columns"]],
 why:["The dominant ground of the central battlefield, well above the Goldbach crossings",
      "Whoever holds it holds the centre, and can come down into the rear of anything fighting in the valley",
      "The Allied plan required vacating it in order to attack the French right"],
 story:"Napoleon's army had stood west of it since 29 November; on 1 December his outposts let it go. When the Allies marched off it in the morning he took it back with two divisions; by about 11:00, on this map, it was French from end to end."},

{id:"vinohrady", p:[313,205], kind:"height", name:"Stare Vinohrady",
 sub:"The Old Vineyards — northern high point of the plateau",
 facts:[["Taken by","Vandamme's division in the course of the morning; the plateau was French from end to end by about 11:00"],["Contested by","Russian Imperial Guard, after about 11:00 (the hour is not established)"],["Also","Napoleon's second post, by this map's placing"]],
 why:["Northern shoulder of the plateau, linking the centre to the Olmütz road sector",
      "In this map's interpretation, a counterfactual: losing it would have reopened the Allied army's severed halves"],
 story:"The Russian Guard's attack near here broke two of Vandamme's battalions, and its cavalry took the eagle of the 4th Line, credited to the Life Guard Horse by Stutterheim and the Chevalier Guards' history and to the Chevalier Guards by Marbot; an Allied official report, first printed in the Materialien of 1806, calls it the only trophy of the day. Rapp's charge with the Guard cavalry met that attack."},

{id:"pratzeberg", p:[285,289], kind:"height", name:"Pratzeberg",
 sub:"Southern summit of the plateau, above Pratzen village",
 facts:[["Taken by","Saint-Hilaire's division"],["Counterattacked by","Kamensky's brigade, then Jurczek's Austrians"],["Secure by","About 11:00"]],
 why:["This map reads it as the hinge of the French plan: Mikhailovsky-Danilevsky has Napoleon order Bernadotte and Soult to seize the Pratzen heights and cut the Allied army in two, and Marbot calls the Pratzen the key of the battlefield; from here the centre could turn south onto Buxhowden's rear"],
 story:"Saint-Hilaire's brigades of Morand and Thiébault fought Kamensky's brigade here. As Thiébault tells it, Saint-Hilaire proposed falling back to a position they could defend; Colonel Pouzet of the 10e Légère objected, and after half an hour the brigades' own charge carried that part of the heights. Schönhals has Soult send Levasseur's brigade to support Saint-Hilaire's right."},

{id:"santon", p:[222,87], kind:"height", name:"The Santon",
 sub:"Fortified hill north of the Brünn–Olmütz highway",
 facts:[["Garrison","Claparède's 17e Légère with eighteen guns"],["Preparation","Foot scarped on the enemy's side before the battle (Ségur); crest entrenched"],["Result","Never taken"]],
 why:["Anchors the extreme French left and enfilades the highway",
      "This map reads the fortified Santon as anchoring the northern flank, freeing Lannes to attack"],
 story:"Veterans of Egypt named it the Santon, Marbot says, because the small chapel on its top had a roof like a minaret; Ségur reports it was said to be named for a tomb the Turks had left there. Bagration could not get past it, which is a large part of why the northern battle stayed a holding action."},

{id:"zuran", p:[177,134], kind:"height", name:"Zuran mound",
 sub:"Ancient barrow west of the Goldbach",
 facts:[["Occupied by","Napoleon and Berthier on the morning of the battle, by identification: the orders of 1 December send headquarters to 'la butte', and Mikhailovsky-Danilevsky has Napoleon on 'the barrow by Schlapanitz'; Sokolov names it the Zuran, and the hour they took post is not established"],["Vacated","Before noon, for the plateau"]],
 why:["On this map's ground, a view over more than half of the French front and most of the western face of the plateau"],
 story:"Mikhailovsky-Danilevsky has Napoleon, on the barrow by Schlapanitz with his marshals, see the heights being stripped of troops when the sun lit the hilltops, and give his final orders, the attack to begin half an hour after them; a memoir anecdote, as Thiébault tells it, has him wait a further quarter of an hour after Soult said he needed twenty minutes at most."},

{id:"goldbach", p:[201,273], kind:"water", name:"Goldbach stream",
 sub:"Small stream in its valley, the armies' dividing line",
 facts:[["Course","North to south past Puntowitz, Kobelnitz, Sokolnitz and Telnitz"],["Obstacle value","Marshy in places and hard for columns to cross (Schönhals)"]],
 why:["Its valley held the fog that hid Soult's two divisions until they stepped onto the plateau",
      "Its villages hold the crossings for guns and formed cavalry; this map reads the southern battle as a fight for those crossings"],
 story:"The Allies spent the morning forcing crossings that led nowhere while the battle was decided on the high ground behind them."},

{id:"litava", p:[439,217], kind:"water", name:"Litava river",
 sub:"Also Littawa — flows south-west from Austerlitz past the plateau to the meres",
 facts:[["Joins","The Goldbach amongst the meres in the south"]],
 why:["Frames the south-eastern edge of the battlefield and funnels the Allied retreat"],
 story:""},

{id:"telnitz", p:[212,408], kind:"village", name:"Telnitz",
 sub:"Southernmost village on the Goldbach",
 facts:[["Attacked by","Kienmayer, then Dokhturov"],["Defended by","Colonel Schobert's 3e de Ligne and the Tirailleurs du Pô (Legrand); later Friant"],["Changed hands","Several times between 07:00 and 15:00"]],
 why:["The southern hinge of the French line and the road to the Vienna highway",
      "The I Column's first objective in Weyrother's disposition, which has it take the village and then cover its left beyond the defile"],
 story:"Mikhailovsky-Danilevsky has Kienmayer's Austrians twice break into the village and fail to hold it, then take it with Lewis once Dokhturov's column was up. According to Davout's report the 3e de Ligne left the village only after the finest resistance, Heudelet retook it, and superior forces took it again; according to Stutterheim the musket fire was very murderous. Marbot calls the thin right a trap, laid so that the Allies could take Telnitz easily."},

{id:"sokolnitz", p:[208,365], kind:"village", name:"Sokolnitz",
 sub:"Village with a castle and a pheasantry",
 facts:[["Attacked by","Langeron (village) and Przybyszewski (castle)"],["Defended by","Legrand, then Friant"],["Fell finally","Afternoon, to the converging attack"]],
 why:["A castle and a pheasantry stand beside the village on the lower Goldbach; Davout reported the village taken and retaken several times"],
 story:"Przybyszewski's column was surrounded here in the afternoon and tried to break out north toward Kobelnitz. It came apart, and most of it was lost."},

{id:"kobelnitz", p:[205,277], kind:"village", name:"Kobelnitz",
 sub:"Village on the Goldbach north of Sokolnitz",
 facts:[["Objective of","The Allied 4th Column, which never reached it"]],
 why:["The link between Legrand's thin southern line and Soult's assault divisions"],
 story:"Kollowrat and Miloradovich were ordered here from the Pratzen. They were still on the plateau when Soult arrived: held up by Liechtenstein's cavalry crossing their line of march and, in the Russian Biographical Dictionary's account (1903), chiefly by Kutuzov's reluctance to leave the heights."},

{id:"pratzenv", p:[276,243], kind:"village", name:"Pratzen village",
 sub:"Village on the western side of the plateau, north of the Pratzeberg, in a hollow at about 245 m",
 facts:[["Cleared by","Thiébault's brigade, about 09:00"]],
 why:["Sits between the two summits and covers the approach from Krzenowitz"],
 story:""},

{id:"puntowitz", p:[213,222], kind:"village", name:"Puntowitz",
 sub:"Goldbach village behind which Saint-Hilaire formed",
 facts:[["Occupied by","Saint-Hilaire's division before dawn"]],
 why:["One of the two crossing points from which the assault on the plateau was launched"], story:""},

{id:"girzikowitz", p:[233,162], kind:"village", name:"Girzikowitz",
 sub:"Goldbach village behind which Bernadotte's corps stood",
 facts:[["Occupied by","Strongly held at dawn, Bernadotte's I Corps behind it (Stutterheim; Schönhals)"]],   /* since 24 December 2026; until then "behind which Vandamme formed" and "Vandamme's division; Bernadotte's corps closing up behind" */
 why:["The northern launch point for the assault on Stare Vinohrady"], story:""},

{id:"blasowitz", p:[296,147], kind:"village", name:"Blasowitz",
 sub:"Village between the plateau and the Olmütz road",
 facts:[["Contested by","The Russian Guard held it in Stutterheim, Schönhals, Mikhailovsky-Danilevsky and Thiers, and in Thiébault the Grand Duke's reserve contests it, while the Chevalier Guard's history has the French occupy it without hindrance; its attackers are disputed: Lannes's V Corps in Thiébault's memoirs (vol. III, p. 462), Bernadotte's I Corps in Stutterheim (1806, p. 68), troops of both ordered onto it in Mikhailovsky-Danilevsky (1846, p. 255). Liechtenstein's part is disputed too: his cavalry arrives as the Guard occupies the village in Stutterheim (p. 56), only once the village is lost in Mikhailovsky-Danilevsky (p. 257)"],["Fell","About 10:30, an inference; the hour is not established"]],
 why:["This map reads it as the hinge of the Allied right onto the centre; in Thiers its loss is followed by Lannes parting Bagration's infantry from Liechtenstein's cavalry, while Schönhals has Bagration's line broken later, by Caffarelli's attack toward noon and d'Hautpoul's charge"], story:""},

{id:"augezd", p:[297,372], kind:"village", name:"Augezd",
 sub:"Village on the Littawa, just above the Satschan mere",
 facts:[["Height above it","Taken by Vandamme in the afternoon"],["Function","A way out for the Allied left; according to the disposition the left was to retire, if the attack failed, by the Turas wood, Kobelnitz and Puntowitz, and the army, in the worst case, on Niemtschan, Hodjegitz and Herspitz"]],
 why:["This map reads it as the defile over which part of the Allied left escaped, under the French guns",
      "Schönhals has the guns of IV Corps and of the Guard, brought onto the height, fire on the retreating column"],
 story:"The chapel of St Anthony on the hill above the village - where Schönhals has Napoleon come with the Guard cavalry and artillery at the end - still overlooks the ground the Allied left had to cross."},

{id:"satschan", p:[268,421], kind:"water", name:"Satschan mere",
 sub:"Large shallow fishpond, frozen on 2 December",
 facts:[["The claim","The 30th Bulletin: twenty thousand Russians drowned"],["Recovered when drained","36 guns, 138 horses and three bodies in Suchet's report of 16 December 1805, as Sokolov quotes it; forty guns and 'a great quantity of corpses' in Napoleon's 36th Bulletin, 14 December; neither guns nor dead in Wolny (1836)"],
        ["The dam","The road from Telnitz to Satschan crosses between this mere and the Menitz mere on a narrow dam, two men wide in Stutterheim's account, the last way of retreat left to the I Column. It is drawn where the military survey of 1836-52 has it; that it ran so in 1805 is an inference"],
         ["Its shore","Not recorded for 1805. Drawn as the hollow of today's ground filled to the level at which it covers what the cadastre of 1825 has; the survey of 1764-83 shows no mere here"]],
 why:["Narrows the way south to a dam and the defile at Augezd"],
 story:"French gunners did fire on the ice, and some men died there. The mass drowning is the 30th Bulletin's claim, twenty thousand; Marbot's memoirs tell of thousands drowned, Thiébault's of three to four thousand and Lejeune's of more than six thousand; Langeron has many drown in the Menitz ponds; Stutterheim (1806) has some die in the pond, and Schönhals, on the Telnitz priest's word, sixty to at most a hundred, calling the mass drowning a French exaggeration. Suchet's count from the drained pond, three bodies, is by inference a minimum; the 36th Bulletin has 'a great quantity'. This map reads the Bulletin's figure as propaganda and the catastrophe as encirclement rather than drowning: an interpretation."},

{id:"menitz", p:[212,500], kind:"water", name:"Menitz mere",
 sub:"The southern of the two meres",
 facts:[["Crossed by","Part of Dokhturov's column in the retreat"],["Its shore","Not recorded for 1805. Drawn as the hollow of today's ground filled to the highest level it holds; the survey of 1764-83 has a great mere here, the cadastre of 1825 fields"]],
 why:["Between it and the Satschan mere only a dam is left"], story:""},

{id:"austerlitz", p:[507,126], kind:"town", name:"Austerlitz",
 sub:"Slavkov u Brna — the town that named the battle",
 facts:[["Role","Allied rear area; the Guard withdrew on it"],["Note","Almost no fighting took place in the town itself"]],
 why:["On the road to Hungary, the Allied line of retreat"],
 story:"On 4 December Napoleon met Emperor Francis at Napoleon's bivouac by the outposts, by a mill in Savary's account, and the two agreed on an armistice (the 31st Bulletin); the 32nd Bulletin, dated 6 December, has Prince Johann of Liechtenstein come to the Emperor at the castle here and conclude it with Marshal Berthier."},

{id:"krzenowitz", p:[415,196], kind:"village", name:"Krzenowitz",
 sub:"Allied headquarters on the night of 1–2 December",
 facts:[["Role","Where Weyrother read out the dispositions after midnight"]],
 why:["The Allied command centre and the Guard's assembly area"],
 story:"The orders were read in German to an audience of largely Russian commanders, late; copies came toward morning or later."},

{id:"olmutzroad", p:[264,75], kind:"road", name:"Brünn–Olmütz highway",
 sub:"The road across the northern battlefield: east-north-east from Brünn past the Santon to the Posoritz post house and Rausnitz",
 facts:[["Held by","Lannes' V Corps and Murat's cavalry against Bagration"]],
 why:["The Allied line of advance from Olmütz and the axis of the northern battle"], story:""},

{id:"viennaroad", p:[18,500], kind:"road", name:"To Raigern and the Vienna road",
 sub:"Rajhrad (Raigern), on the Brünn-Vienna road, lies about 1.6 km beyond this corner of the map and 8 km from Telnitz",
 facts:[["Used by","Friant's division, which reached Raigern on the night of 1 December"],["Distance covered","About 115 km from Vienna in under two days (Sokolov); thirty-six leagues in forty-eight hours (Thiers)"]],
 why:["This map reads Friant's arrival as what kept the French right from giving way"],
 story:"Thiers (1847) wrote of Friant's division that no troops on foot had made so astonishing a march: by his count, thirty-six leagues from Vienna to Gross-Raigern in forty-eight hours, one of the figures that vary between the sources."},
{id:"chapel", p:[291,354], kind:"landmark", name:"Chapel of St Anthony",
 sub:"On the hill at the northern edge of Augezd (Újezd u Brna); position approximate",
 facts:[["In 1805","Napoleon came here at the end from the Pratzen with the Guard cavalry and artillery, and artillery of IV Corps and the Guard fired from the height (Schönhals); a note of 1806, by Thiébault's word Napoleon's own, names only the Guard cavalry"],["The chapel","Completed in May 1703, closed in 1785, it lost its roof about the time of the battle and was in ruins by 1814, reconsecrated on 5 July 1863 (the town's account, a modern web text); a tourist website says it burned in 1805, and local tradition has the first cannon shot fired from it"]],
 why:["The view from here covers the defile and the mere the Allied left had to cross"], story:""},
{id:"posthouse", p:[363,54], kind:"landmark", name:"Posoritz post house",
 sub:"Post station on the Olmütz highway north-east of Holubitz, named after Posoritz, whose parish included Holubitz and Kruh; drawn where the maps of 1826-52 show the post",
 facts:[["Role","The Allied right's line of retreat ran past it toward Rausnitz"]],
 why:["Marks where the highway leaves the field for Rausnitz and Olmütz"], story:""},
{id:"rausnitz", p:[423,4], kind:"road", name:"To Rausnitz",
 sub:"Rousínov (Rausnitz) lies about 2 km beyond this edge of the map on the Olmütz highway",
 facts:[["Role","Bagration's line of withdrawal"]], why:[], story:""}
];

var SOURCE_NOTE = {
 title:"On accuracy and uncertainty",
 body:[
  "Positions here are reconstructed from standard accounts of the battle. Village-level locations and the sequence of attacks follow the accounts; the hours are partly dated in the sources read, partly disputed between them, and mostly this map's own, as each move's timing grade, and each event's timing and dispute, say. Exact frontages, the spacing between formations and the precise placement of cavalry reserves are not — a Napoleonic corps occupied a shifting area of ground, not a point.",
  "Every formation marker therefore carries a confidence grade. A means the position is documented; B means the sector is documented but the frontage shown is an approximation; C means the position is reconstructed from the narrative and should be treated as indicative only.",
  "Strengths are the hardest figures of all. The Allied column organisation split and intermingled regiments, and reputable orders of battle disagree substantially: the IV Column is 16,115 in Schönhals, 16,200 in Sokolov, but 23,900 in Duffy's heading. Where sources conflict, the dossier shows a working figure and the range.",
  "Terrain relief is exaggerated about {EXAG} times: one map unit is {M_PER_UNIT} m on the ground, and heights follow a separate vertical scale. The ground is the Czech state's laser survey of the bare ground (DMR 5G, flown from 2009 to 2013 and revised since; © Czech Office for Surveying, Mapping and Cadastre, CC BY 4.0; changed as this note says), read every 50 m. That is today's ground, not the ground of 1805, for which no survey of heights was found: today's motorway, railways and quarries are in it, softened, and banks, ditches and hollows lost since are not. So wide a step lowers small steep ground; only the Santon and the Zuran's barrow keep their measured tops. This map changes three things: each stream has a bed cut so that it runs downhill, the dam between the two southern meres is raised, and the meres have beds under their ice. That moves 2 of the field's 446 square kilometres by more than 3 m, the most 20 m, where a brook runs at the foot of a steep bank. At true scale the Pratzen plateau reads as a gentle rise, about 115 m from the Goldbach to the Pratzeberg over some 2.5 km. The relief setting cannot be changed while the battle plays, because redrawing the ground can take longer than a frame; the ground switch (Landscape, Paper map, Landscape with counters) can, and a slow frame while it redraws advances the battle clock by at most 1.2 minutes at 1× (4.8 at four times speed).",
  "Villages are placed from the Czech municipality register; Turas, which it does not list, at the Czech address register's point for Tuřany, its name in Wolny's topography of 1836; Krug at the Czech geographic names register's point for the Kruh tract beside Holubice, where the military survey of 1836-52 names 'Kruch' (that this was the village of 1805 is an inference); Bellowitz, which no register read places, is not; summits from terrain-model data. The streams are traced from period maps: the cadastral sheets of 1825 and 1826, good to about 15 to 30 m for their own date, and, for the Littawa above Klein Hostieradek and the mouth of Krzenowitz's brook, the military survey of 1836-52, good to about 50 m. Where a line ran above the floor of its valley in today's ground it is moved onto it, by 76 m at most. Through Sokolnitz the Goldbach keeps today's channel, which those sheets match to about 10 m, at most 40. They have Girzikowitz, Puntowitz, Kobelnitz and Telnitz east of the brook, Sokolnitz and its castle west of it, and so has the military survey of 1764-83; north of the castle they write 'Goldbach' on the channel in the pheasantry's avenue, which is the one drawn, and 'Mühlbach', the mill race, on the western one. That it all ran so in 1805 is an inference: strong for the Goldbach's banks, weaker for each bend, weakest for its last 200 m above the mill north of Girzikowitz and its last 300 m by Menitz, for the brook of Blasowitz below the pond at Girzikowitz, and for the Littawa, whose beds were altered more than any other's. Gaps between the pieces read are joined by this map: 530 m where the Goldbach enters the Menitz mere, 360 m on the Littawa at Klein Hostieradek, and shorter ones; under a mere's ice no water is drawn. The Satschan and Menitz meres are not drawn from a record of 1805: each is the hollow of today's ground filled to one level. The period maps contradict each other: the survey of 1764-83 has a great mere south and east of Menitz and none at Satschan, the cadastre of 1825 a pond of 171 hectares at Satschan and fields where the other had been, while the accounts of 1805 have two meres with a dam between them. Satschan's level is the one at which it covers what it covered in 1825; Menitz's is the highest its hollow holds, about 550 hectares, and may be too high. The pond west of Kobelnitz is drawn as schematic on its outline of 1825; the Allied order and the accounts of the day name a pond there, and its size in 1805 is not known. One wood is drawn, the pheasantry at Sokolnitz, to its outline on the cadastral sketch of 1825; its trees are drawn broadleaved, because a topography of 1837 names many horse chestnuts in it and no conifer, which for 1805 is an inference. The woods that the accounts name by Bosenitz (Schönhals), at Turas (the Allied disposition) and left of Sokolnitz (Friant's report) are not drawn: their outlines are not known. The map keeps its historical frame, which lies about {ROT} degrees off true north. The compass rose shows true north for the current view. Raigern, Rausnitz and Kowalowitz lie beyond the frame and are shown as markers at its edge.",
  "Open questions, left unresolved rather than guessed: the pattern of Russian infantry flags; whether Grenz infantry wore brown in 1805; whether vines stood at Stare Vinohrady in 1805 (they did at Telnitz, in Stutterheim); the upper bound of the Russian Guard's attack; Bagration's exact line at dawn; whether the Posoritz post house stood in 1805 where the maps of 1826-52 show the post; Krug's position in 1805, and Bellowitz's, which no source read fixes; how wet the Goldbach's bottom was in December 1805 (the map draws marsh beside the lower brook from the land as recorded, not from an account of the day, which had the meres frozen); whether the pheasantry at Sokolnitz was enclosed (the park had walls, in Davout; none is drawn); how large the Kobelnitz pond was in 1805 (49 hectares on the sheet of 1825, which is drawn; about 20, with a second of 6, on the survey of 1764-83); whether the highway east of the Santon ran in 1805 where the cadastral sketches of 1826 and the survey of 1836-52 draw it, as the map draws it; Kologrivov's command of the Guard cavalry on 2 December, which Sokolov's order of battle gives, Schönhals's table only over the whole Guard and Duffy's heading only among the reserve's generals (Mikhailovsky-Danilevsky and the Chevalier Guard's history have him command the Guard cavalry at Olmütz and on the march, and the Chevalier Guard came up in Maliutin's separate column); when Blasowitz fell; when Napoleon took post on the Zuran; when Bernadotte's corps, Drouet's division with it, crossed the Goldbach; how many guns stood by the chapel of St Anthony, and whose; how many men drowned in the meres; how Suchet's and Caffarelli's divisions were numbered on the day (Suchet's the 3rd of V Corps in both October returns read, Gazan's the 2nd on 26 October; Caffarelli's, under Bisson on 28 October, the 1st of III Corps); the brigade of Gladkov, which Duffy's order of battle names and no other source read does; whether Uvarov's regiments were with Liechtenstein's column or had gone to Bagration the evening before; the numbers of Rivaud's and Drouet's divisions in I Corps, which the October returns give differently; and the hours on which the accounts read disagree with each other or with this map's timing: when the columns left the plateau (at 07:00 as the disposition ordered, the I Column at seven in Buxhowden's report and so on the map, half past six for the left wing in Schönhals, between seven and eight in Mikhailovsky-Danilevsky; the II and III Columns at 07:30 in Schönhals, the III at 07:00 in Przybyszewski's report and only just off the height by Pratzen at about nine in Stutterheim (1806, p. 60), and the II coming down at 08:00 in Buxhowden's; all three from 07:00 on the map), when Kamensky turned his brigade about (his word reaches Langeron just after 09:30 in Langeron's memoirs, about 10:30 in his report; from 09:15 on the map, on the crest at 09:45), when Rapp's counter-charge went in (by about noon in Schönhals, before one by the order of the Bulletin's narrative, about 13:00 in Rapp's and Ségur's memoirs; from 11:15 on the map), when Friant's division left Raigern (at 05:00, or between 05:30 and 06:00, in Davout's two reports, about 06:00 in Sokolov; at 05:00 on the map, with its leading brigade at the Goldbach about 09:00, as in Stutterheim, echoed by the Moniteur's remarks, and Telnitz in French hands at 09:30, then lost again, as in Davout's report), and when Bagration's corps fell back (11:15 on the map; after an attack on its left toward noon in Schönhals). The map keeps its timing for Rapp's charge and Bagration's corps. Of Duffy (1977) only pp. 179-185 were read; Smith (1998) was not. Kamensky's musketeer regiment is named here as Mikhailovsky-Danilevsky names it, Ryazhsk; the Materialien of 1806 give Ryazan, as this map earlier cited from Duffy, which is kept as the other reading. One known limit of the ground is left as it is rather than reshaped to fit: between its 50 m points the beds of the streams are not downhill everywhere (the Ricka's rises against its flow by up to about 5 m at Schlapanitz, the others' by about 3 m at most). From the chapel of St Anthony almost all of the Satschan mere's ice is in sight on this ground, and about three quarters of the Menitz mere's. Lejeune has Napoleon at the end on a knoll above Augezd facing the lakes, which this map takes to be the chapel's height.",
  "Two figures on the situation line are computed from the plotted reconstruction rather than taken from a source. The holding on the heights is the sum of the strengths of formations whose plotted positions fall inside the plateau outline; because the reconstruction plots formations and not losses, a figure that does not change does not mean the fighting there has stopped. Centre separation is a spatial test, not a historical statistic: it reports whether a French formation stands across the line joining the Allied groups north and south of the plateau. When it stops being reported the geometry no longer holds, which is not the same as the Allied army having reunited."],
 layers:[
  ["Historical record","What the sources attest: who was there, roughly how many, which villages were attacked and when. Marked as fact in an event's dossier."],
  ["Reconstruction","How this map represents the record: a plotted position, a route between plotted positions, a frontage. Graded A, B or C for confidence; a formation's dossier names the grade as its position's: documented, estimated or reconstructed."],
  ["Derived reading","What the engine computes from the plot, such as the holding on the heights or the centre-separation test. Never a source figure; the holding on the heights and the centre-separation test are marked derived wherever they are shown."]],
 refs:["Order-of-battle figures are this map's working figures, many first from Duffy (1977, pp. 179-185) and Smith (1998, not read); where a formation's note names a source or gives what the sources read, it says so, and a figure without a note is this map's.",
       "Narrative of the fight for the Pratzeberg draws on Thiébault's and Langeron's memoirs, with Mikhailovsky-Danilevsky and Schönhals, whose French side is the Bulletins'; of Duffy only the order of battle was read.",
       "Figures for the meres: General Suchet's report of 16 December 1805, as Sokolov quotes it (2006, t. II, pp. 70-71, his note 88 citing Alombert and Colin, Paris, 2002, t. 5, p. 297; the French text was not read), has the pond near Augezd drained over five days and 36 Russian guns, 138 horse carcasses and three bodies taken from it; the 36th Bulletin (Correspondance, t. XI, p. 479) has forty guns and 'une grande quantité de cadavres'.",
       "Soult's 'less than twenty minutes' and Napoleon's further quarter of an hour stand in a French relation of about 1810, probably official (printed 1831, p. 206), and in Thiébault's memoirs (vol. III, 1894, pp. 456-458), which draw on such a relation; both have the signal follow an aide's report at half past eight. Ségur tells the exchange with ten minutes and has the divisions appear at eight (vol. II, 1877, p. 466). The hour this map gives it is its own.",
       "Marbot's and Thiébault's memoirs tell of thousands drowned when the Guard's guns broke the ice of the Satschan mere (Marbot, vol. I, pp. 262-263, in the 27th edition read, first published 1891; Thiébault, vol. III, 1894, p. 466, three to four thousand), and Lejeune of more than six thousand (1895, vol. I, pp. 39-40); Stutterheim has some die (1806, pp. 74-75), and the editor of the Materialien prefers his word to the Bulletin's twenty thousand (1806, p. 121); Schönhals, on the Telnitz priest's statement, has sixty to at most a hundred and calls the mass drowning a French exaggeration (1873, pp. 169-170); all against the count from the drained pond.",
       "'The sun of Austerlitz' is a phrase the memoirs use: Thiébault puts it in quotation marks for the rising sun, which in his telling greets the attack on Telnitz and Sokolnitz and then lights the climb onto the Pratzen (vol. III, 1894, p. 461); Marbot has it appear in all its brilliance as the centre climbs toward Pratzen, and calls it the sun Napoleon so liked to recall (vol. I, p. 260, the 27th edition); neither gives that climb a clock hour. Participants put daybreak or the sun about eight (Thiébault: 'le jour ne venait qu'à huit heures'; Lejeune: 'il était huit heures du matin lorsque le soleil se leva'); this map computes its sun and takes no hour from them."]
};

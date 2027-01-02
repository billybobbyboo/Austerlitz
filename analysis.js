/* ============================================================
   ANALYSIS — ten themes of the day (the rail's Analysis tab),
   the two command views, and documented limits on what was known.
   src: "doc" = attested decision or report · "inf" = labelled inference · "anec" = a memoir anecdote, its teller named in the text (roadmap step 2, H-7)
   ============================================================ */

/* The spine data task (docs/STAGE3_SPEC.md sections C.2-C.3; owner decisions 52, 59, 64-67): a chapter is a theme. It names the
   moments it concerns (moments: "ph:<phase>" or "ev:<event id>") and the principal moment it opens on (at); its clock is that
   moment's (a phase's start, an event's start). It keeps its own camera (cam) only where no phase's view shows its subject:
   plan, deception, weakness, and cut (whose moment, the Pratzeberg taken at 11:00, falls in phase 5, whose view looks north). */
var ANALYSIS = [
{ id:"plan", n:"The Allied plan", at:"ph:0", moments:["ph:0"], cam:[-27,262,41,-27,0,9],
  forms:["kienmayer","dok","lang","prz","col4","milo","kollo","lich","bag","constantine"],
  feats:["pratzen","goldbach","telnitz","sokolnitz","kobelnitz"],
  text:"Weyrother's dispositions send four of the five Allied columns south-west off the Pratzen plateau to turn the French right. Bagration holds the highway in the north, Liechtenstein's cavalry links the two, and the Russian Guard, the reserve, is to take post at daybreak behind Blasowitz and Kruh. The plan supposes the French standing behind the stream, where many of them no longer were."},

{ id:"deception", n:"The French deception", at:"ph:0", moments:["ph:0"], cam:[-129,44,27,-7,8,-5],
  forms:["gqg","legrand","sthilaire","vandamme","c_gd","c_gren"],
  feats:["pratzen","vinohrady","pratzeberg","goldbach"],
  text:"Napoleon's army had stood behind the Goldbach since 29 November; on 1 December he let the plateau go. He asked for an armistice interview and let his outposts be pushed in. His proclamation to the army that day says in terms that the enemy, marching to turn his right, will present its flank; the 30th Bulletin says everything tended to confirm the Russian general in his ill-calculated operation, and Marbot calls the thin right a trap. This map reads the thinness of the right as meant to draw the Allies off the high ground in the centre."},

{ id:"weakness", n:"The apparent weakness on the right", at:"ev:telnitz", moments:["ev:raigern","ev:davout","ev:telnitz"], cam:[-160,58,157,-56,4,59],
  forms:["legrand","friant","bourcier","c_iii"],
  feats:["telnitz","sokolnitz","goldbach","viennaroad"],
  text:"Legrand's division alone held the lower Goldbach, one brigade in reserve. Davout's III Corps detachment, some 5,300 men in Sokolov's estimate, reached Raigern, 8 km from the villages, only on the night of 1 December after a forced march from Vienna. Against them the Allies committed about 38,000 to 40,000. This map reads the weakness as real; the 30th Bulletin tells of a retreat made to look like a defeat."},

{ id:"commitment", n:"The commitment of the Allied left", at:"ph:1", moments:["ev:telnitz","ev:sokolnitz","ev:telnitz-retaken"],
  forms:["buxhowden","kienmayer","dok","lang","prz"],
  feats:["telnitz","sokolnitz","augezd","goldbach"],
  text:"Between 07:00 and 09:00 the three left-hand columns and Kienmayer's advance guard descended into the Goldbach villages and fed themselves into the fight for them. Each column that went down was a column no longer on the plateau. This map reads the Allies as having thinned the centre of their position themselves by the time Soult moved; Stutterheim and Thiébault have the 4th Column still on the plateau when the French appeared."},

{ id:"pratzen", n:"The attack on the Pratzen", at:"ev:soult", moments:["ev:decision","ev:soult","ev:pratzen-village","ev:face-about","ev:kamensky","ev:pratzeberg"],
  forms:["sthilaire","vandamme","c_iv","milo","kollo","ahq"],
  feats:["pratzen","pratzeberg","vinohrady","puntowitz","girzikowitz"],
  text:"Saint-Hilaire and Vandamme had been standing in fog in the Goldbach valley, invisible from the heights. At about 08:45 they climbed the western slope and struck the 4th Column, which was still on the plateau. The disposition set every column off at seven; Stutterheim has the 4th Column ordered off only toward eight, to give the left wing's columns time, and Schönhals has it leave half an hour after the first three; Mikhailovsky-Danilevsky has it held up by Liechtenstein's cavalry crossing its line of march and then by Kutuzov standing still, though the disposition ordered him forward. The fight for both summits lasted about two hours in Stutterheim (so Schönhals), three in Thiébault; on this map the plateau is French from end to end by about 11:00."},

{ id:"cut", n:"The cutting of the Allied army", at:"ev:pratzeberg", moments:["ev:pratzeberg","ev:buxhowden-blind"], cam:[-75,38,42,7,8,12],
  forms:["sthilaire","vandamme","buxhowden","dok","lang","prz","constantine","bag"],
  feats:["pratzen","pratzeberg","goldbach"],
  text:"With the plateau taken, the Allied army was in two halves that could no longer support one another. Buxhowden's columns, roughly 38,000 to 40,000 men, were west and south of the heights; Bagration and the Guard were north and east of them. Buxhowden's own report has the news reach him between one and two in the afternoon; Mikhailovsky-Danilevsky has him fight on with the order to retire already in hand, not knowing for certain that the centre was lost. From this point the French hold the interior lines on their enemy's own battlefield."},

{ id:"guard", n:"The Russian Guard counterattack", at:"ph:6", moments:["ev:guard-attack","ev:guard-broken","ev:hq-forward"],
  forms:["constantine","rg_inf","rg_cav","vandamme","guard_cav","guard_inf","drouet"],
  feats:["vinohrady"],
  text:"Grand Duke Constantine threw the Guard, which Stutterheim calls the reserve of the Allied right, at the French on the plateau. In Mikhailovsky-Danilevsky the Guard infantry overthrew the first two French columns with the bayonet; in Schönhals the Life Guard Horse cut down a battalion of the 4th Line and a light battalion of the 24th and took the 4th's eagle, which an Allied official report, first printed in the Materialien of 1806, calls the only trophy of the day; its taker is disputed (the Life Guard Horse in Stutterheim, Chevalier Guards and cuirassiers in Marbot). The French Guard horse charged before this, under Bessières (Stutterheim), or after, Rapp leading (Ségur); a division of Bernadotte's corps, Drouet's by his own memoir as Sokolov quotes it, met the attack, though Thiébault counts I Corps' 2nd division among the troops that took no part. Prince Repnin was taken prisoner."},

{ id:"north", n:"Lannes, Murat and Bagration", at:"ph:5", moments:["ev:blasowitz"],
  forms:["c_v","caffarelli","suchet","santon","c_cav","kellermann","nansouty","dhautpoul","bag","lich"],
  feats:["santon","olmutzroad","blasowitz"],
  text:"The northern battle was a holding action that Lannes turned into an advance. This map reads the Santon, scarped and carrying eighteen guns, as anchoring the flank, so that Bagration could not get past it. Nansouty's cuirassiers met Liechtenstein's and Uvarov's horse; d'Hautpoul's charged Bagration's foot (Schönhals). Blasowitz fell, about 10:30 by this map's reckoning (Sokolov's: before 10:30); in Thiers, Lannes then carries Holubitz and Krug and parts Bagration's infantry from Liechtenstein's cavalry, while Schönhals has Bagration's battalions thrown into disorder after an attack on his left toward noon, when the Guards had given way, then gathered again, somewhat, on the height by Rausnitz."},

{ id:"wheel", n:"The French wheel", at:"ev:wheel", moments:["ev:davout-resumes","ev:wheel","ev:sokolnitz-falls"],
  forms:["sthilaire","vandamme","c_gren","guard_inf","heightguns","friant","legrand","prz","lang","dok"],
  feats:["pratzen","sokolnitz","telnitz"],
  text:"Between about 13:00 and 14:00 Napoleon turned his centre to the right and brought it down off the plateau onto the back of Buxhowden's columns, while Davout attacked from the west. Przybyszewski's column was surrounded in Sokolnitz and mostly lost. The Allied left was now being attacked from the direction of its own rear."},

{ id:"collapse", n:"The destruction of the Allied left", at:"ev:augezd", moments:["ev:augezd","ev:ice","ev:end"],
  forms:["dok","kienmayer","lang","buxhowden","vandamme","sthilaire","heightguns"],
  feats:["augezd","satschan","menitz","telnitz"],
  text:"This map reads two ways left to the Allied left: south past Augezd, until the French took the village, and the narrow dam between the two meres to Satschan, both under French guns; and the retreat the disposition had ordered for the left, by the Turas wood, Kobelnitz and Puntowitz, as running through ground the French held. Some formations broke south across the frozen water. The 30th Bulletin claimed twenty thousand drowned, Thiébault three to four thousand, Langeron 'many', Schönhals at most a hundred; from the drained pond near Augezd General Suchet's report of 16 December 1805, in Sokolov, has thirty-six guns, 138 horses and three bodies, Napoleon's 36th Bulletin forty guns and 'a great quantity of corpses'. The catastrophe was real; this map reads it as encirclement rather than drowning, an interpretation."}
];

/* ---- what each headquarters knew, saw, ordered and expected ---- */
var COMMAND = {
fr:{
 0:[["saw","doc","The Allied bivouac fires, which he rode out at one in the morning to see from his posts (the 30th Bulletin); Thiébault has reports of the Allied left's movement through the night, judged by the noise of its artillery."],
    ["knew","doc","That those around the Tsar led him (his letter to Talleyrand, 30 November 1805)."],
    ["didnt","inf","The exact column boundaries and the order of march. Inferred from French accounts; Dolgorukov told the Tsar the French knew the plan."],
    ["ordered","doc","The army placed by seven in the morning as the dispositions of 1 December set out, Soult's three divisions beyond the ravine, ready for an advance in echelons, right wing forward, and held there until new orders, to be given to the marshals at his bivouac."],
    ["expected","doc","That the enemy would march across his front to turn his right. His proclamation of 1 December says in terms that they will march to turn his right and so present their flank; that they would leave the plateau is this map's inference."]],
 1:[["saw","doc","Only fog on the far right, where guns were heard."],
    ["knew","doc","That Davout's detachment had reached Raigern overnight and would come up to the Goldbach during the morning."],
    ["ordered","doc","The right to hold and draw the enemy on (Thiébault)."]],
 2:[["saw","doc","Allied columns descending off the plateau in strength."],
    ["knew","anec","Soult's answer that his troops needed twenty minutes at most to reach the heights: a memoir anecdote, as Thiébault tells it; Ségur tells the same exchange with ten minutes."],
    ["ordered","anec","A further quarter of an hour, the signal given as an aide reported the heights abandoned (a little prematurely, Thiébault adds): a memoir anecdote. In Savary he waits for the fight on the right."]],
 3:[["saw","doc","The crest of the Pratzen as the mist lifted, emptying of troops (Ségur)."],
    ["didnt","inf","How strong the force still on the plateau was. Inferred: the attack went in with Soult's two divisions; the reserve, the Guard and the grenadiers, was not committed (the 30th Bulletin); whether Bernadotte's corps moved with it is disputed."],
    ["ordered","doc","Soult to take the heights of Pratzen."]],
 4:[["knew","doc","Thiébault: that Saint-Hilaire was in difficulty."],
    ["ordered","inf","Bernadotte's corps forward between Soult and Lannes, toward the heights by Blasowitz (Stutterheim); no dated order to it is printed, and the hour is disputed, from the start of Soult's attack (Mikhailovsky-Danilevsky) to about noon (Ségur). Lannes to advance in the north."]],
 5:[["saw","inf","The northern battle from the Zuran. Inferred from the model's terrain, not documented: the Santon and about half of the Olmütz road and the ground beside it are in view from that mound."],
    ["ordered","doc","Murat's horse to charge through Lannes's intervals."]],
 6:[["saw","doc","The Russian Guard's advance (Ségur)."],
    ["ordered","doc","Bessières to commit the Guard cavalry."],
    ["knew","doc","That the enemy centre was pierced; the plateau had still to be held."]],
 7:[["knew","doc","That Buxhowden's columns were still fighting in the villages, cut off from the beaten centre."],
    ["ordered","doc","The centre to wheel south on their rear; Savary adds the Guard and the grenadiers."]],
 8:[["saw","doc","Allied troops throwing themselves into the lakes (his Bulletin)."],
    ["ordered","doc","Artillery fire on the ice (Marbot's word)."]]
},
al:{
 0:[["knew","doc","That the French had given up the Pratzen plateau and pulled back behind the Goldbach."],
    ["didnt","doc","That French divisions stood across the stream. Smoke and fog hid them in the valley."],
    ["didnt","inf","That Bernadotte's corps and part of Davout's had joined the army the evening before (Stutterheim, who has the Allied staff believe the French at Brünn few, and plan without exact knowledge of their strength, before the advance from Olmütz, about 19 to 24 November). Inferred: the Allied estimate of French strength was too low."],
    ["ordered","doc","Weyrother's dispositions: four columns south-west against the French right, Bagration to hold the highway."],
    ["expected","doc","A French army in retreat that would be turned and cut off from Vienna."]],
 1:[["didnt","inf","How Telnitz was faring."],
    ["ordered","doc","The left-hand columns to press on across the Goldbach and wheel north."]],
 2:[["knew","doc","That the 4th Column was still on the plateau: in Mikhailovsky-Danilevsky, from Prince Volkonsky, Kutuzov held it back until the Tsar ordered it on."],
    ["knew","doc","That the outposts' attacks had gained nothing yet (Czartoryski)."]],
 3:[["saw","doc","French infantry on the crest of the Pratzen, at close range, from the 4th Column's own position."],
    ["ordered","doc","Kutuzov: to face the enemy and take the height (Stutterheim); that the whole 4th Column turned about is this map's reading. Schönhals has him order its Austrian brigades to take the height; who turned the II Column's regiments, recalled up the slope, is disputed (below)."]],
 4:[["ordered","doc","Kamensky's brigade turned about against the French; the accounts differ on who ordered it: Kamensky on his own judgement (Langeron, who commanded the column, and Mikhailovsky-Danilevsky after him), Langeron (Schönhals; Buxhowden's letter to Kutuzov of January 1806), Kutuzov (his official report; Stutterheim's regiments come on the commander-in-chief's order), or no order named (Kutuzov's private relation of March 1806)."],
    ["didnt","doc","Buxhowden, commanding the three left-hand columns, had not been told that the centre was gone."]],
 5:[["knew","doc","That Bagration could not pass the Santon."],
    ["ordered","doc","Bagration to hold until the left wing got round."]],
 6:[["ordered","doc","The Guard, by its report, to close on the left and take the height before Krzenowitz."],
    ["didnt","inf","That the French Guard was in hand and uncommitted close by, Napoleon near Blasowitz ahead of his reserve (Schönhals). Inferred from the speed with which Bessières answered."],
    ["knew","doc","That Blasowitz had fallen."]],
 7:[["knew","doc","That the plateau was lost and the army was cut in two."],
    ["didnt","doc","On the left, the scale of it. Przybyszewski's word that he was being turned never got through."]],
 8:[["ordered","doc","A retreat of the left. Buxhowden reports his order to the I Column: Dokhturov with nine battalions to cover it through Telnitz, then leftward past that village; the troops still with him went near Augezd over the canal. The disposition had named Kobelnitz and Puntowitz."],
    ["knew","doc","That the heights and every way of retreat were in enemy hands: so Buxhowden, who commanded the left, reports. The guns on the height above Augezd are named by Mikhailovsky-Danilevsky; whether the command knew of them is inferred."]]
}
};

/* Limits on what a headquarters could know about a specific formation, documented except where marked an interpretation.
   [phaseFrom, state]; state: seen | uncertain | unknown */
var KNOW_OVERRIDE = {
 al:{
  sthilaire:[[0,"unknown"],[3,"seen"]],
  vandamme: [[0,"unknown"],[3,"seen"]],
  guard_inf:[[0,"unknown"],[6,"seen"]],
  guard_cav:[[0,"unknown"],[6,"seen"]],
  /* roadmap step 4: Stutterheim has a column of Bernadotte's corps in view by Pratzen at the opening of the plateau fight, its division
     not named (p. 62); "uncertain" from phase 3 for both divisions is this map's interpretation, not a documented limit */
  drouet:   [[0,"unknown"],[3,"uncertain"],[6,"seen"]],
  rivaud:   [[0,"unknown"],[3,"uncertain"],[6,"seen"]],
  /* roadmap step 4b (decision 177 (b)): Friant reaches the Goldbach about 09:00, phase 3, in Stutterheim and the Moniteur's remarks;
     "seen" from phase 3 follows the march, as "seen" from phase 2 followed its earlier c. 08:00 arrival */
  friant:   [[0,"unknown"],[3,"seen"]],
  /* roadmap step 4b, question 202 (b): Bourcier marches with Friant from Raigern, his screen reached in phase 3 */
  bourcier: [[0,"unknown"],[3,"uncertain"]],
  c_gren:   [[0,"unknown"],[7,"seen"]],
  heightguns:[[0,"unknown"],[8,"seen"]]
 },
 fr:{
  constantine:[[0,"uncertain"],[6,"seen"]],
  rg_inf:[[0,"uncertain"],[6,"seen"]],
  rg_cav:[[0,"uncertain"],[6,"seen"]],
  kamensky:[[0,"unknown"],[4,"seen"]],
  prz:[[0,"uncertain"],[2,"seen"]]
 }
};

/* ============================================================
   THE TWO PLANS
   Weyrother's dispositions column by column, and the counter-plan
   Napoleon set out on 1 December. Routes are intended lines of march,
   not what actually happened.
   ============================================================ */
var PLANS = {
al:{
  name:"The Allied plan",
  author:"Drafted by Gen. Franz von Weyrother, Quartermaster-General. Read aloud at Krzenowitz after midnight, in German, to an audience largely of Russian officers; copies came late and few.",
  intent:"Turn the French right with overwhelming weight, force the Goldbach at the southern villages, then wheel the left wing north-west to envelop the French as they fall back toward Brünn - severing their line to Vienna - and roll them up against the hills. The centre is to follow the attack, not hold the plateau.",
  assumed:[
   "That the French were retreating and would not stand.",
   "That the Pratzen plateau could safely be vacated because the decisive ground was the French right.",
   "That five columns could set off together, cross one another's paths and arrive in order."],
  cost:"All three assumptions were wrong. Execution compounded them: the 4th Column, ordered off only toward eight in Stutterheim and leaving half an hour after the first three in Schönhals, was held up by the cavalry column's counter-march and then by Kutuzov standing still (Mikhailovsky-Danilevsky), and was still on the plateau when Soult arrived.",
  staging:[
   {n:"Columns I-III on the plateau", c:[288,298], rx:62, ry:80},   /* the III Column's camp by Pratzen inside it since 24 December 2026; "southern plateau", c [288,308], ry 70 until then */
   {n:"IV Column at Pratzen", c:[327,231], rx:52, ry:44},
   {n:"Guard camp before Austerlitz", c:[417,198], rx:46, ry:38},   /* the final audits' Stage 4 (CL-HIS-03): "Reserve behind Krzenowitz" until then; the readings put the Guard's camp on the height between Austerlitz and Krzenowitz (S7.42, S7.44, S7.46) */
   {n:"Bagration on the highway", c:[352,64], rx:70, ry:30}],
  objectives:[
   {n:"Telnitz", p:[212,408]},{n:"Sokolnitz", p:[208,365]},
   {n:"Kobelnitz", p:[205,277]},{n:"Envelop toward Brünn", p:[138,334]}],
  cols:[
   {n:"Advance Guard - Kienmayer", forms:["kienmayer"], obj:[212,408], ord:"Precede the 1st Column, open the Telnitz defile to it, then cover the outer flank toward Menitz.",
    route:[[291,367],[247,397],[218,409],[200,402]]},
   {n:"1st Column - Dokhturov", forms:["dok"], obj:[171,372], ord:"Descend from the southern plateau, force the crossing at Telnitz, then wheel north-west toward the Turas wood (the disposition's name for it).",
    route:[[291,332],[269,362],[234,395],[198,395],[171,372]]},
   {n:"2nd Column - Langeron", forms:["lang"], obj:[190,354], ord:"Cross between Sokolnitz and Telnitz, on Dokhturov's right.",
    route:[[291,308],[265,325],[227,356],[190,354]]},
   {n:"3rd Column - Przybyszewski", forms:["prz"], obj:[196,332], ord:"Pass by the Sokolnitz castle, between the Sokolnitz and Kobelnitz ponds, into the line.",
    route:[[284,228],[276,243],[234,332],[196,332]]},   /* from the camp by Pratzen, through the village (its commander's report), since 24 December 2026; [290,282],[264,301] until then */
   {n:"4th Column - Kollowrat and Miloradovich", forms:["milo", "kollo"], obj:[205,277], ord:"Cross by the Kobelnitz ponds, level with the others; its vanguard to Schlapanitz.",
    route:[[335,229],[293,245],[256,265],[207,277]]},
   {n:"5th Column - Liechtenstein", forms:["lich"], obj:[288,145], ord:"Cavalry. Stand between Blasowitz and Krug, then on both sides of the high road.",
    route:[[296,243],[316,218],[308,177],[288,145]]},
   {n:"Advance Guard of the Right - Bagration", forms:["bag"], obj:[266,85], ord:"Hold his ground; when the left comes up, attack and join the columns.",
    route:[[351,60],[309,74],[288,79],[266,85]]},   /* Stage 8, the follow-up 8K: on the highway as corrected, from Bagration's place at dawn
    to 1.2 km along it from the Santon's foot, as the correction pass's rule had it on its own road ([315,41] to [253,73] until 8K) */
   {n:"Reserve - Constantine", forms:["rg_inf", "rg_cav"], obj:[404,198], ord:"The Imperial Guard to occupy at daybreak the position behind Blasowitz and Kruh, in support of Liechtenstein's cavalry and of Bagration's left.",
    route:[[417,198],[380,195],[347,192]]}
  ]},
fr:{
  name:"Napoleon's plan",
  author:"Set out in the proclamation to the army and the orders of 1 December, and in the written dispositions of that evening, which placed Soult's three divisions beyond the ravine at seven and called the marshals to his bivouac for the morning. The moment of the last orders differs: at the first rays of the sun in the 30th Bulletin; in Mikhailovsky-Danilevsky once the sun lit the hilltops, the marshals having been summoned to the barrow by Schlapanitz before dawn; in Savary only once the attack on the right was pronounced.",
  intent:"Invite the attack on the right by giving up the Pratzen plateau and holding the lower Goldbach thin. When the enemy centre has marched off the heights to join that attack, take the heights with two divisions held concealed in the valley, cut the Allied army in half, then wheel south onto the rear of everything that has gone down into the Goldbach. In Ségur and Mikhailovsky-Danilevsky Bernadotte is to assail the plateau from the left at the same time; the written dispositions do not say so: they put I Corps onto Caffarelli's ground of 1 December, its left behind the Santon, in column until new orders.",
  assumed:[
   "That the Allies would read the abandoned plateau and the withdrawn outposts as weakness.",
   "That Davout could reach the lower Goldbach from Vienna in time to keep the right alive.",
   "That Legrand could hold roughly four kilometres of stream on his own for several hours."],
  cost:"The risk was carried entirely on the right. In this map's interpretation, a counterfactual: if Davout had not arrived, or if Legrand had broken before nine o'clock, the wing would have been swallowed with the army behind it.",
  staging:[
   {n:"Soult concealed in the Goldbach valley", c:[210,205], rx:40, ry:66},
   {n:"Reserve behind the Zuran", c:[189,161], rx:50, ry:40},
   {n:"Lannes and Murat on the highway", c:[227,114], rx:64, ry:34},
   {n:"Davout coming up from Raigern", c:[118,422], rx:80, ry:34}],
  objectives:[
   {n:"Pratzeberg", p:[285,289]},{n:"Stare Vinohrady", p:[313,205]},
   {n:"Hold the Santon", p:[222,87]},{n:"Close the Augezd defile", p:[297,372]}],
  cols:[
   {n:"The right - Legrand and Davout", forms:["legrand", "friant"], obj:[212,410], ord:"Hold the villages on the lower Goldbach. Giving ground is told only after the battle.",
    route:[[208,312],[207,371],[214,390],[212,410]]},
   {n:"The concealed centre - Soult", forms:["sthilaire"], obj:[285,289], ord:"Saint-Hilaire behind Puntowitz, Vandamme on his left toward Girzikowitz, out of sight in the valley. On the signal, take the heights of Pratzen.",
    route:[[204,218],[228,236],[254,260],[271,274],[285,287]]},
   {n:"The second axis - Vandamme", forms:["vandamme"], obj:[309,207], ord:"Climb the northern shoulder of the plateau and take the Old Vineyards, linking the assault to Lannes.",
    route:[[221,179],[236,191],[267,200],[309,207]]},
   {n:"The pivot - Lannes and Murat", forms:["suchet", "caffarelli", "santon"], obj:[321,70], ord:"Hold the Olmütz highway with the Santon fortified and entrenched. Advance only when the centre has gone in.",
    route:[[231,98],[260,86],[291,78],[321,70]]},   /* Stage 8, the follow-up 8K: on the highway as corrected, 0, 1, 2 and 3 km along it from
    the Santon's foot, as the correction pass's rule had it on its own road ([225,97] to [304,46] until 8K) */
   {n:"The reserve - the Guard and the grenadiers", forms:["guard_inf", "guard_cav", "c_gren"], obj:[300,211], ord:"The Guard and the grenadiers the reserve with the Emperor (the 30th Bulletin), the grenadiers under Lannes's orders in the dispositions of 1 December. The route drawn is this map's.",
    route:[[189,161],[230,185],[263,201],[300,211]]},
   {n:"The wheel", forms:["sthilaire", "vandamme"], obj:[294,369], ord:"Once the plateau is held from Pratzen to the highway, turn the centre to the right and come down on the rear of the Allied left.",
    route:[[288,249],[276,293],[286,341],[290,366],[294,369]]}
  ]}
};

/* ============================================================
   ACTS — five genuinely different battlefield situations,
   grouping the ten clock phases.
   ============================================================ */
var ACTS = [
 {id:"deception", n:"The Deception",      phases:[0],
  line:"Napoleon has given up the plateau and left his right thin. The Allies form to attack it."},
 {id:"advance",   n:"The Allied Advance", phases:[1,2],
  line:"Kienmayer's advance guard and three columns go down into the Goldbach villages. The centre of the Allied position empties behind them."},
 {id:"strike",    n:"The Pratzen Strike", phases:[3,4],
  line:"Soult climbs out of the fog onto a plateau three Allied columns have left and a fourth is still crossing, and holds it against everything sent back."},
 {id:"divided",   n:"The Army Divided",   phases:[5,6],
  line:"With the plateau lost the Allied army is in two halves. The Guard, which Stutterheim calls the reserve of the Allied right, attacks to take it back and is thrown back."},
 {id:"collapse",  n:"The Collapse",       phases:[7,8,9],
  line:"The French centre turns south onto the rear of an Allied left that is still attacking westward."}
];

/* ============================================================
   EVENTS — what happened, when, and what followed from it.
   t may be a single minute or an interval where the hour is not fixed.
   claim "disputed" (roadmap step 2, decision 125 (a)): this reconstruction's own texts give different hours; dispute then says what,
   who gives each, and that neither is yet settled. t keeps the event's existing clock; the tracks keep the map's timing (decision 42).
   kind: decision | attack | capture | arrival | engagement | movement |
         withdrawal | collapse
   ============================================================ */
var EVENTS = [
{id:"columns-move", t:[420,480], n:"The Allied columns begin to leave the plateau", side:"al", kind:"movement",
 p:[291,276], forms:["kienmayer","dok","lang","prz"], cf:"B", claim:"disputed",
 why:"Every column that goes down into the valley is a column no longer holding the centre.",
 dispute:"When the columns left the plateau: the disposition ordered all the columns to march at 07:00, and the I Column left its camp at seven (Buxhowden's report), as did the III Column in Przybyszewski's report; Schönhals has the left wing off at half past six and the II and III Columns at 07:30, Buxhowden's report the II Column coming down at 08:00, and Mikhailovsky-Danilevsky the first three columns between seven and eight. Stutterheim has the III Column only just off the height by Pratzen at about nine. The map moves the three columns from 07:00, the disposition's hour."},

{id:"counter-march", t:[255,480], n:"Liechtenstein's horse crosses the infantry columns", side:"al", kind:"movement",
 p:[311,227], forms:["lich","milo","kollo"], cf:"B", claim:"disputed",
 why:"The cavalry column had camped behind the 3rd Column overnight; in Mikhailovsky-Danilevsky its crossing of the line of march held up the 4th Column at the set hour, and Kutuzov then stood still, though the disposition ordered him forward. Stutterheim has the 4th Column ordered off only toward eight, to give the left wing's columns time, and Schönhals has it leave half an hour after the first three.",
 dispute:"When the cavalry column crossed: from 04:15 on this map, its own reckoning; Langeron has it ride off only as he marched at 07:00, cut through his column and hold him up more than an hour; the Materialien's editor has it ordered off only at dawn, Mikhailovsky-Danilevsky has its crossing hold up the 4th Column at the set hour, and Stutterheim has the 4th Column ordered off only toward 08:00, and Miloradovich's report has him set out at 08:00; Ermolov has the army set out before dawn, the columns crossing in the dark, which may be the night move into the disposition's places rather than the columns' departure."},

{id:"telnitz", t:420, n:"Kienmayer attacks Telnitz", side:"al", kind:"attack",
 p:[212,408], forms:["kienmayer","legrand"], cf:"B", claim:"disputed",
 why:"The battle opens here, on the Allied left, after a night of outpost contact along the Goldbach: the flank attack Napoleon had foreseen.",
 dispute:"When Kienmayer attacked Telnitz: 07:00 on this map, with Savary's Russians beginning to debouch on Legrand about seven and attacking soon after; the other readings bound the hour rather than give it: Schönhals has the left wing set off at 06:30, Stutterheim the hussars sent forward to reconnoitre between seven and eight, and Davout's report Telnitz under vigorous attack by about 08:00."},

{id:"raigern", t:[240,285], n:"Friant's division at Raigern since the night", side:"fr", kind:"arrival",
 p:[18,500], forms:["friant","bourcier"], cf:"B", claim:"est",
 why:"Davout and Friant reached Raigern on the night of 1 December: about 115 km from Vienna in under two days in Sokolov, thirty-six leagues in forty-eight hours in Thiers. Davout's reports send the division on from Raigern at 05:00 (2 December) or between 05:30 and 06:00 (26 December, and so Sokolov, about six); this map moves it from 05:00. Raigern lies just beyond this corner of the map."},
{id:"davout", t:[525,555], n:"Friant's leading brigade reaches the Goldbach", side:"fr", kind:"arrival",
 p:[198,402], forms:["friant"], cf:"B", claim:"fact",
 why:"About nine near Telnitz in Stutterheim, in words the Moniteur's remarks of 1806 share and Schönhals repeats, after Telnitz had fallen in Mikhailovsky-Danilevsky. Davout's report has word of the attack reach him on the march about eight and gives no hour for the arrival. In this map's interpretation, a counterfactual: without it the French right does not survive the morning."},

{id:"sokolnitz", t:480, n:"Langeron and Przybyszewski attack Sokolnitz", side:"al", kind:"attack",
 p:[208,365], forms:["lang","prz","legrand"], cf:"B", claim:"disputed",
 why:"The fight for the village and the castle absorbs two columns; Davout reported the village taken and retaken several times.",
 dispute:"When the attack on Sokolnitz began: 08:00 on this map, with Przybyszewski's report (his column in action from eight) and Buxhowden's (the II Column coming down at eight); Davout's report has Sokolnitz not yet attacked about 08:00, Mikhailovsky-Danilevsky Langeron engaging at 08:30, Langeron's own report the head of his column not yet over the brook about 09:00, and Schönhals the III Column at Sokolnitz only after the attack on the Pratzen began, about 09:00."},

{id:"telnitz-retaken", t:570, n:"Friant retakes Telnitz, then loses it again", side:"fr", kind:"attack",
 p:[214,406], forms:["friant"], cf:"A", claim:"fact",
 why:"Heudelet's brigade throws itself into the village straight off the march. Davout's report has it in French hands at 09:30, then lost again when a French regiment, not recognising the brigade in the fog, fired on it and the Russians came back with fresh troops; Stutterheim has Davout's reinforcement up about nine, Schönhals attacking then. Friant's own report, in his son's book of 1857, has this attack at Sokolnitz. Corporal Blaise of the brigade (in Chandler) names no village, but the Austrian hussars he has take 160 of its men stood at Telnitz (Stutterheim)."},

{id:"decision", t:[505,525], n:"Napoleon releases Soult against the heights", side:"fr", kind:"decision",
 p:[177,134], forms:["gqg","c_iv","sthilaire","vandamme"], cf:"B", claim:"disputed",
 why:"Asked how long his troops needed to crown the plateau, Soult is reported to have answered twenty minutes at most (Thiébault) or ten (Ségur), and Napoleon to have waited a further quarter of an hour, giving the signal only once an aide reported the heights abandoned (a little prematurely, Thiébault adds). A memoir anecdote.",
 dispute:"When Napoleon released Soult: 08:25-08:45 on this map; Ségur has the divisions appear at 08:00, Thiébault the aide's report at 08:30, and Stutterheim the French columns moving about 09:00, the hour Schönhals gives the order."},

{id:"soult", t:[525,555], n:"Saint-Hilaire and Vandamme climb the slope", side:"fr", kind:"attack",
 p:[262,262], forms:["sthilaire","vandamme"], cf:"C", claim:"disputed",
 why:"Two divisions that had been standing in fog, invisible from the crest, climb onto a plateau the 4th Column has not yet left (Stutterheim; Thiébault).",
 dispute:"When the two divisions climbed: 08:45-09:15 on this map; Ségur has them appear at 08:00, Thiébault the signal given on an aide's report at 08:30, Stutterheim the French columns moving about 09:00 (Schönhals the order)."},

{id:"pratzen-village", t:540, n:"Thiébault's brigade clears Pratzen village", side:"fr", kind:"capture",
 p:[276,243], forms:["sthilaire"], tolKm:1.5, tolWhy:"Thiébault\u2019s brigade is not plotted separately: the marker is the village it cleared, and at about 09:00 the division\u2019s plotted centre is still climbing the western slope below it", cf:"C", claim:"est",
 why:"Opens the way to the Pratzeberg. No source read gives its hour: the Allied accounts have the 4th Column's advance guard occupy the village as the French moved off, and Thiébault expected only posts there."},

{id:"face-about", t:555, n:"Kutuzov orders the 4th Column to face Soult", side:"al", kind:"decision",
 p:[290,237], forms:["ahq","milo","kollo"], cf:"C", claim:"recon",
 why:"The Allied commander, riding with the column, orders the enemy faced and the height occupied (Stutterheim). Which orders turned its troops is disputed: Schönhals has Kutuzov order the Austrian brigades of Jurczek and Rottermund to take the height, and Stutterheim has Kollowrath ordered to hold the enemy and send the same brigades forward; in Mikhailovsky-Danilevsky Kutuzov rides to the left wing and Kamensky turns his brigade on his own; in Kutuzov's own public report he orders Kamensky's regiments onto the ridge; his private relation names no order. That the whole column faced about is this map's reading."},

{id:"kamensky", t:585, n:"Kamensky turns his brigade about and attacks the French on the crest", side:"al", kind:"engagement",
 p:[285,289], forms:["kamensky","sthilaire","lang"], cf:"B", claim:"disputed",
 why:"Allied initiative on the plateau, but whose is disputed: Langeron, who commanded the column, has Kamensky send him word of the French and turn his brigade against them before any order, as Mikhailovsky-Danilevsky tells it after him, and denies that Kutuzov gave one; Schönhals, and Buxhowden's letter to Kutuzov of January 1806, have Langeron send it; Kutuzov's official report has Kutuzov order Kamensky to occupy the ridge, and Stutterheim has the two regiments come on the commander-in-chief's order; Kutuzov's private relation of March 1806 has them turn from the column and names no order of his.",
 dispute:"When Kamensky turned his brigade about: his word of it reaches Langeron just after 09:30 in Langeron's memoirs, about 10:30 in his report to the Tsar. This map begins it at 09:15, once the French are up, and has him on the crest at 09:45."},

{id:"blasowitz", t:630, n:"The French take Blasowitz from the Russian Guard", side:"fr", kind:"capture",
 p:[296,147], forms:["caffarelli","rivaud","rg_inf"], cf:"C", claim:"disputed",
 why:"The Russian Guard's jägers held the village in Stutterheim, Schönhals and Mikhailovsky-Danilevsky; the Chevalier Guard's history instead has the French occupy it without hindrance. Its attackers are disputed: Bernadotte's corps, Rivaud on the left and Drouet on the right, in Stutterheim; the 1st division of Lannes's V Corps in Thiébault; part of Rivaud's division ordered onto it with Caffarelli and Kellermann in Mikhailovsky-Danilevsky; Caffarelli's 13e Légère in Sokolov; Marbot has Lannes throw the Russians back from the Santon as far as Blasowitz. Bagration's separation is a later action: Schönhals has his battalions thrown into disorder after an attack on his left toward noon, when the Guards had given way, then gathered again, somewhat, on the height by Rausnitz.",
 dispute:"When Blasowitz fell: 10:30 on this map, an inference, since no account near the event gives an hour. The Allied report printed in 1806, Mikhailovsky-Danilevsky, the Chevalier Guard's history and Sokolov, whose headings put it before 10:30, have it lost before Liechtenstein's uhlans charge; Thiers has it taken after the cavalry fight, about 10:40 on this map, and Schönhals during the cavalry fights; Stutterheim tells of its loss after them."},

{id:"pratzeberg", t:660, n:"The Pratzeberg is firmly in French hands", side:"fr", kind:"capture",
 p:[285,289], forms:["sthilaire","legrand"], cf:"B", claim:"disputed",
 why:"From here the French centre holds the high ground above the Goldbach valley and, in time, comes down into the back of the Allied columns fighting in it.",
 dispute:"When the Pratzeberg was firmly French: 11:00 on this map, Ségur's 'towards eleven'; Stutterheim (so Schönhals) has the plateau fight last about two hours from about 09:00, Thiébault three, with no start given; Langeron has Kamensky's brigade still holding out on the heights at about 12:30."},

{id:"guard-attack", t:[660,780], n:"The Russian Guard takes the eagle of the 4th Line", side:"al", kind:"attack",
 p:[313,205], forms:["rg_inf","rg_cav","constantine","vandamme"], cf:"B", claim:"disputed",
 why:"The Guard, which Stutterheim calls the reserve of the Allied right, takes the eagle of the 4th Line, which an Allied official report, first printed in the Materialien of 1806, calls the only trophy of the day.",
 dispute:"When the Guard's attack was spent: 13:00 on this map, the end of its window, as Rapp and Ségur put the Guard's last effort about 13:00; Schönhals has the fight over by about 12:00."},

{id:"guard-broken", t:[675,795], n:"Rapp's charge meets the Chevalier Guard", side:"fr", kind:"engagement",
 p:[308,210], forms:["guard_cav","drouet","rg_cav"], cf:"B", claim:"disputed",
 why:"Prince Repnin is taken prisoner, by Rapp's charge in the 30th Bulletin. With the reserve spent, nothing remains to retake the plateau.",
 dispute:"When Rapp's charge went in: before one by the order of the narrative in the 30th Bulletin and in Mikhailovsky-Danilevsky (an inference: neither dates the charge itself), by about noon in Schönhals, about 13:00 or after in Rapp's own memoirs and Ségur's; the map draws it from 11:15, a timing it has kept."},

{id:"hq-forward", t:[680,720], n:"Napoleon moves forward onto the plateau", side:"fr", kind:"decision",
 p:[309,207], forms:["gqg"], cf:"B", claim:"est",
 why:"Ségur has him there about noon; the ride's start and his place, Stare Vinohrady, are this map's. The Allied left fights on along the Goldbach. Later he moves to St Anthony's chapel above Augezd (Schönhals); Lejeune has him at the end on a knoll there facing the lakes, which this map takes to be the chapel's."},

{id:"buxhowden-blind", t:[700,760], n:"Buxhowden fights on, the centre gone behind him", side:"al", kind:"movement",
 p:[263,376], forms:["buxhowden","dok","lang"], cf:"B", claim:"est",
 why:"Buxhowden's report has the news reach him between one and two; Langeron's has adjutants ride to warn him at eleven. Mikhailovsky-Danilevsky has him fight on after an order to retire. The interval is this map's. Three columns attack westward while the army behind them is taken apart."},

{id:"davout-resumes", t:750, n:"Davout resumes the offensive", side:"fr", kind:"attack",
 p:[204,392], forms:["friant","bourcier"], cf:"B", claim:"disputed",
 why:"The anvil becomes a hammer. That Langeron is pushed back onto Sokolnitz from the west is this map's reading; no account read says so.",
 dispute:"When Davout resumed the offensive: 12:30 on this map; Mikhailovsky-Danilevsky has Napoleon order Davout against the first three columns at 13:00."},

{id:"kursk", t:750, n:"Langeron's reinforcements come too late for the crest", side:"al", kind:"engagement",
 p:[290,282], forms:["lang","kamensky"], cf:"C", claim:"est",
 why:"Back in Sokolnitz about 12:30, Langeron sent two battalions of the Kursk regiment up to Kamensky, too late: the French came down and surrounded them below the heights, half killed and half taken with their guns and colours in his memoirs, broken and thrown back on the I Column in his report. Mikhailovsky-Danilevsky has him bring the regiment up, losing up to 1,600 men (1,276 killed and missing in the army's return); Schönhals has it left in reserve behind Sokolnitz and mostly taken there."},

{id:"wheel", t:[780,840], n:"The French centre turns south", side:"fr", kind:"movement",
 p:[277,303], forms:["sthilaire","vandamme","c_gren","guard_inf"], cf:"B", claim:"est",
 why:"Off the heights, to the right, into the rear of Buxhowden's three columns."},

{id:"sokolnitz-falls", t:840, n:"Przybyszewski's column is surrounded at Sokolnitz", side:"fr", kind:"capture",
 p:[217,352], forms:["prz","friant","sthilaire"], cf:"B", claim:"disputed",
 why:"The column tries to break out toward Kobelnitz, comes apart, and most of it is lost.",
 dispute:"When Sokolnitz fell: 14:00 on this map, as in General Lochet's report, which has the fight before the village last until toward two and the Russians lay down their arms at three; Przybyszewski's report has his men fighting until 16:00, Thiébault is wounded beyond the castle about 15:00, and Stutterheim has the fight decided about two."},

{id:"augezd", t:870, n:"Vandamme takes the height above the Augezd defile", side:"fr", kind:"capture",
 p:[297,372], forms:["vandamme","heightguns"], cf:"B", claim:"disputed",
 why:"A way out for the Allied left over the Augezd defile now lies under French guns; this map reads the retreat the disposition ordered for the left, by the Turas wood, Kobelnitz and Puntowitz, as running through ground the French held.",
 dispute:"When Vandamme took the height above Augezd: 14:30 on this map; his division was entering Augezd towards 14:00 by his aide Vincent, as Thiébault reports him, and Stutterheim has the fight decided about two when Vandamme's division finished it."},

{id:"ice", t:900, n:"French guns fire on the retreat over the Satschan ice", side:"fr", kind:"collapse",
 p:[268,421], forms:["heightguns","dok","kienmayer"], tolKm:1.5, tolWhy:"the marker is the target of a bombardment: the guns fire from the chapel height about 2 km away, and the retreating columns are converging on the ice", cf:"B", claim:"disputed",
 dispute:"When the guns fired on the ice: 15:00 on this map; Schönhals has the whole left wing past the Satschan dam by 14:30, and Thiébault puts the drowning in the last half hour of the firing, which ended about 15:30.",
 why:"The 30th Bulletin claimed twenty thousand drowned, Thiébault three to four thousand; Langeron has many drown in the Menitz ponds, and many of Przybyszewski's men by Sokolnitz and Kobelnitz. Schönhals calls the mass drowning a French exaggeration: sixty to at most a hundred, on the Telnitz priest's word. From the drained pond near Augezd General Suchet's report of 16 December 1805, in Sokolov, has thirty-six guns, 138 horses and three bodies, by inference a lower bound; Napoleon's 36th Bulletin, two days earlier, forty guns and 'a great quantity of corpses'. This map reads the catastrophe as encirclement rather than drowning, an interpretation."},

{id:"canals", t:930, n:"What is left of Langeron's column crosses the canals", side:"al", kind:"withdrawal",
 p:[288,390], forms:["lang"], cf:"B", claim:"disputed",
 why:"The road by Augezd is cut, and an Austrian gun has broken the bad bridge there: the men throw themselves into the canals and leave their guns and horses on the plain (Langeron, among the last).",
 dispute:"When they crossed: 15:30 on this map, as in Langeron's report; his memoirs have it about 16:00, dark already, in wet snow. Schönhals has them go by the dam with Dokhturov."},

{id:"przybyszewski-taken", t:960, n:"Przybyszewski is taken prisoner near Kobelnitz", side:"fr", kind:"collapse",
 p:[222,300], forms:["prz"], cf:"B", claim:"disputed",
 why:"Cut off, he makes north along the marsh with the men he can gather. French horse rides into them and takes him and those with him: the end of the III Column.",
 dispute:"When he was taken: 16:00 on this map, as in his own answer to the court that tried him; his adjutant has it between 15:00 and 17:00. General Lochet, whose brigade had fought at Sokolnitz, has the surrender there at 15:00."},

{id:"bagration-ordered", t:960, n:"The Tsar orders Bagration back to Austerlitz", side:"al", kind:"decision",
 p:[386,38], forms:["bag"], cf:"B", claim:"est",
 why:"Wintzingerode takes him the order to fall back on the town and hold it as long as he can (Czartoryski, who was with the Tsar). It takes him off the Brünn high road, his line of operations. The hour is Langeron's, who was not there."},

{id:"end", t:990, n:"Organised resistance ends", side:"fr", kind:"collapse",
 p:[290,366], forms:[], cf:"B", claim:"disputed",
 why:"Bagration holds the height toward Rausnitz, then withdraws on Austerlitz, the Guard on Austerlitz; of the broken left some 8,000 men retreat by Neuhof.",
 dispute:"When the fighting ended: this map puts the end of organised resistance at 16:30, after Sokolov's end of the firing in the north; an Allied report printed in 1806 has the northern front quiet from 15:00, Thiébault the firing over about half an hour after three, and Mikhailovsky-Danilevsky the last shots between five and six; the 30th Bulletin has the victory decided at one."},

{id:"field-ride", t:[1020,1080], n:"Napoleon rides over the field after dark", side:"fr", kind:"movement",
 p:[292,328], forms:["gqg"], cf:"C", claim:"est",
 why:"He comes back along the line where the regiments fought, has all with him keep silent so as to hear the wounded, and gets down to them (Savary, who was with him). Ségur has it end about ten, at Posoritz; the interval shown is this map's, and the ride is not drawn."},

{id:"bagration-withdraws", t:1080, n:"Bagration is back at Austerlitz", side:"al", kind:"withdrawal",
 p:[533,119], forms:["bag"], cf:"C", claim:"disputed",
 why:"His retreat uncovers the road to Wischau, where most of the army's baggage is taken (Stutterheim; Schönhals).",
 dispute:"When Bagration came back: 18:00 on this map, when Stutterheim has him behind Austerlitz; he sets off at 16:30 here, a derived hour. Schönhals has him set off only about 18:00; his own report has him join the Guard at night, and Mikhailovsky-Danilevsky late in the evening."}
];

/* ============================================================
   GUIDED TOUR — nine stops (their nine texts read in about 2 min 17 s, docs/STAGE7_SPEC.md section 0.4, item 4).
   Every stop reuses an existing chapter, plan or feature; none of the
   text asserts anything the reconstruction does not already carry.
   ============================================================ */
/* A stop names one moment (at), and as before a theme, plan or feature; it takes the moment's clock and its theme's camera, or the
   moment's phase's. Exceptions, each from the stop's own text: stop 4 keeps its own clock (t), because its text quotes the plateau
   reading at 07:25 (sim-test.js checks it); stops 2 and 5 keep their own cameras (the plan's overview; the Pratzen, which phase
   2's view does not show). */
var TOUR = [
{n:"The battlefield", at:"ph:0",
 x:"Ten kilometres of open Moravian farmland. The French army, marked in blue, is to the west; to the east are the Russians and the Austrians, marked in amber. Between them runs the Goldbach, a small stream in its valley, and behind it stands the Pratzen plateau, the high ground in the centre of the field."},
{n:"The Allied plan", at:"ph:0", plan:"al", cam:[-27,262,41,-27,0,9],
 x:"Weyrother's orders send four of the five Allied columns south-west, off the plateau, to turn the French right. The heavy arrows are the intended lines of march. Note what they all have in common: they lead away from the centre."},
{n:"The French deception", at:"ph:0", chapter:"deception",
 x:"Napoleon's army had stood behind the Goldbach since 29 November; on 1 December its outposts left the plateau. On his right one division held four kilometres of stream. This map reads that weakness as real."},
{n:"The Allied advance", at:"ph:1", t:445, chapter:"commitment",
 x:"From seven o'clock the Allied left goes down into the villages and stays there. Watch the figure on the plateau outline, a reading derived from the plotted positions with every man counted once: the Allied strength on the heights falls from about 41,000 at 04:00 to about 21,500 by 07:25, on this map's timing, about half of it gone before a shot is fired at the plateau."},
{n:"Why the Pratzen matters", at:"ph:2", feature:"pratzen", cam:[-136,46,31,-6,8,-3],
 x:"In this model's terrain an observer on the Pratzeberg summit can see about 41 per cent of the field, and one on the valley floor at Puntowitz under 4 per cent. That is a reading from the model, not a record of what anyone saw: on the morning of the battle the valley lay in fog, and it was the fog, more than the ground, that hid Soult's divisions forming at the foot of the slope."},
{n:"The French strike", at:"ev:soult", chapter:"pratzen",
 x:"Between eight and nine Saint-Hilaire and Vandamme climb out of the fog onto a plateau the Allies are leaving. Two divisions, the Guard held back, against a column still filing off the heights."},
{n:"The army divided", at:"ev:pratzeberg", chapter:"cut",
 x:"With the plateau gone the Allied army is in two halves that can no longer help one another. Buxhowden's columns are still attacking westward. His own report has the news that the others were beaten reach him between one and two in the afternoon."},
{n:"The collapse", at:"ev:augezd", chapter:"collapse",
 x:"The French centre turns to the right and comes down off the heights into the rear of the Allied left. The ways out for them, past Augezd and over the dam between the meres, lie under guns on ground the Allies held at dawn."},
{n:"What it cost", at:"ph:9", chapter:null,
 x:"The accounts put the Allied losses anywhere from about eleven thousand to forty-five thousand; the French reports count near nine thousand, the bulletins far fewer. Everything you have watched today is a reconstruction: positions are graded A, B or C, strengths carry their ranges, and two figures on the situation line are computed rather than recorded. The sources panel says which is which."}
];

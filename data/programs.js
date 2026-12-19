/* data/programs.js – 6-Wochen-Programme (PLANS). Der Nachtrag aus 3.6 am Ende muss NACH PLANS laufen: Die Skill-Programme rechnen mit den Profilen vor 3.6. */

/* ---------- Mehrwöchige Programme (6 Wochen, 3 Einheiten pro Woche, 12 Min.) ---------- */
function mixF(){ var o = {}; for(var i=0;i<arguments.length;i++){ var a = arguments[i]; for(var k in a){ o[k] = (o[k]||0) + a[k]; } } return o; }
var PLANS = [
  {id:"p_post", g:"reg", n:"Hintere Kette", d:"Beinrückseite. Hilft bei Deadlift, Toes-to-Bar und tiefer Hocke.", f:{post:3, lback:0.5, glute:0.5}},
  {id:"p_lback", g:"reg", n:"Unterer Rücken", d:"Sanft entlasten und mobilisieren. Hilft nach schweren Deadlifts, Rudern und vielen Kettlebell Swings.", f:{lback:3, glute:1, hipflex:0.5}},
  {id:"p_glute", g:"reg", n:"Gesäß", d:"Gesäß beweglich und aktiv. Hilft bei Kniebeuge, Lunges und Box Jumps.", f:{glute:3, hiprot:1}},
  {id:"p_add", g:"reg", n:"Adduktoren", d:"Innenseite der Oberschenkel. Hilft bei breiter Hocke, Sumo und Cossack.", f:{add:3, hiprot:1}},
  {id:"p_hipflex", g:"reg", n:"Hüftbeuger", d:"Vorderseite der Hüfte. Hilft bei Lunges, Split Jerk und aufrechter Haltung.", f:{hipflex:3, tspine:0.5}},
  {id:"p_hiprot", g:"reg", n:"Hüftrotation", d:"Tiefe Hüftmuskeln und Hüftdrehung. Hilft bei Kniebeuge und Pistol.", f:{hiprot:3, add:1, glute:0.5}},
  {id:"p_quad", g:"reg", n:"Oberschenkel vorn & Knie", d:"Quadrizeps und Knie belastbar und beweglich. Hilft bei Wall Balls, Thrustern und Pistols.", f:{quad:3, hipflex:1}},
  {id:"p_ankle", g:"reg", n:"Sprunggelenk", d:"Wade und Knöchel. Hilft bei tiefer Hocke, Pistol und Double Unders.", f:{ankle:3}},
  {id:"p_tspine", g:"reg", n:"Brustwirbelsäule", d:"Oberer Rücken. Hilft bei Overhead, Front Rack und aufrechtem Oberkörper.", f:{tspine:3, shoulder:1}},
  {id:"p_shoulder", g:"reg", n:"Schulter & Overhead", d:"Schulterbeweglichkeit über Kopf und in der Rotation.", f:{shoulder:3, tspine:1}},
  {id:"p_neck", g:"reg", n:"Nacken", d:"Nacken locker und aufgerichtet. Hilft bei Handstand, Front Rack und langem Sitzen.", f:{neck:3, tspine:1}},
  {id:"p_wrist", g:"reg", n:"Handgelenke", d:"Handgelenke und Unterarme. Hilft bei Front Rack, Handstand und Push-ups.", f:{wrist:3, shoulder:0.5}},
  {id:"s_ohs", g:"skill", n:"Overhead Squat & Snatch", d:"Stabile Overhead-Position in tiefer Hocke.", f:mixF(PROF.OH, PROF.SN)},
  {id:"s_hs", g:"skill", n:"Handstand & HSPU", d:"Schulter über Kopf und belastbare Handgelenke.", f:mixF(PROF.HS, {tspine:1})},
  {id:"s_pistol", g:"skill", n:"Pistol Squat", d:"Tiefe einbeinige Hocke mit Ferse am Boden.", f:PROF.PISTOL},
  {id:"s_mu", g:"skill", n:"Muscle-Up", d:"Schulterrotation, Brust und Handgelenke für den Übergang.", f:mixF(PROF.MU, {tspine:1})},
  {id:"s_rack", g:"skill", n:"Front Rack & Clean", d:"Ellbogen hoch im Front Rack, ohne Handgelenkschmerz.", f:mixF(PROF.FS, {wrist:1})},
  {id:"s_squat", g:"skill", n:"Tiefe Kniebeuge", d:"Unter parallel mit aufrechtem Oberkörper.", f:PROF.SQ},
  {id:"s_t2b", g:"skill", n:"Toes-to-Bar & L-Sit", d:"Beinrückseite und Hüftbeuger für hohe Beine.", f:PROF.LSIT},
  {id:"s_split", g:"skill", n:"Split Jerk & Lunges", d:"Hüftbeuger, Overhead und tiefer Ausfallschritt.", f:PROF.SPJ}
];
var PLAN = {};
PLANS.forEach(function(x){ PLAN[x.id] = x; });
var PSESS = 18, PPERWK = 3;

/* ---------- Neue Bereiche (Version 3.6) ---------- */
(function(){
  var AUG = {
    SQ:{glute:2, quad:2, lback:1}, FS:{quad:3, glute:1}, OH:{quad:1, glute:1, neck:1}, SN:{glute:1, quad:1, lback:1}, PSN:{lback:1}, CL:{quad:2, glute:1, lback:1},
    PCL:{lback:1}, CJ:{quad:2, glute:1, lback:1}, CJS:{quad:1, lback:1}, JK:{neck:1}, SPJ:{quad:1, neck:1}, SPC:{quad:1, lback:1}, SPS:{lback:1},
    SNB:{quad:2, glute:1}, SOTS:{quad:2, glute:1, neck:1}, ZERCH:{quad:2, glute:1, lback:2}, DL:{lback:3, glute:2}, SUMO:{lback:2, glute:2},
    SDHP:{lback:2, glute:1}, GOOD:{lback:3, glute:1}, LUNGE:{quad:2, glute:2}, FRL:{quad:2, glute:2}, OHL:{quad:2, glute:1}, STEP:{quad:2, glute:2},
    PISTOL:{quad:3, glute:2}, PULL:{neck:1}, KIP:{lback:1, neck:1}, T2B:{lback:1}, MU:{neck:1}, KIPB:{lback:1}, ROPE:{neck:1}, LPULL:{lback:1},
    HS:{neck:2}, STR:{neck:1, lback:1}, DIP:{neck:1}, ROLL:{neck:2}, ROLLB:{neck:1, lback:1}, SHOOT:{neck:1}, SIT:{lback:1}, GHDS:{lback:1},
    GHDB:{lback:3, glute:2}, WW:{lback:1}, SCALE:{lback:2, glute:1}, TGU:{neck:1}, KBS:{lback:2, glute:3}, KBSN:{lback:1, glute:2},
    THR:{quad:3, glute:2}, WB:{quad:3, glute:2}, SBAL:{lback:3, glute:2, quad:1}, CARRY:{neck:1, lback:1}, BURPEE:{quad:1}, BBJ:{quad:1},
    JUMP:{quad:2, glute:2}, ROW:{lback:2, quad:1, glute:1}, RUN:{quad:1, glute:1}, BIKE:{quad:3, glute:1}, SKI:{lback:2}
  };
  for(var k in AUG){ if(PROF[k]) Object.assign(PROF[k], AUG[k]); }
  var MADD = {pigeon:{glute:0.9}, fig4:{glute:1}, hip9090:{glute:0.5}, bridge:{glute:0.7, quad:0.3}, catcow:{lback:0.8, neck:0.3}, twist:{lback:0.7},
    jcurl:{lback:0.6}, slrdl:{lback:0.3, glute:0.3}, fold:{lback:0.4}, inchworm:{lback:0.3}, couch:{quad:0.9}, quadstand:{quad:1.1}, kneelhf:{quad:0.4},
    rollquad:{quad:1}, atgsplit:{quad:0.7}, squathold:{lback:0.3, quad:0.3}, cossack:{glute:0.3}, lat:{lback:0.3}, carspine:{lback:0.6, neck:0.5},
    carhip:{glute:0.6}, thread:{neck:0.3}, lizard:{glute:0.3}, wgs:{glute:0.3}, legswing:{glute:0.3}};
  for(var m in MADD){ if(META[m]) Object.assign(META[m].r, MADD[m]); }
})();

/* data/wod.js – WOD-Bewegungen von crossfit.com plus gängige Box-Bewegungen (MOVELIST → MV) mit Bereichsprofilen PROF. */

/* ---------- Warm-up / Cool-down passend zum Workout ---------- */
var PROF = {
  SQ:{ankle:2, hiprot:2, post:1, tspine:1, add:1}, FS:{ankle:2, hiprot:1, tspine:2, wrist:2, shoulder:1, add:1},
  OH:{shoulder:3, tspine:3, ankle:2, hiprot:1, wrist:1, add:1}, SN:{shoulder:3, tspine:2, post:2, ankle:2, wrist:1},
  PSN:{shoulder:3, tspine:2, post:2, wrist:1, ankle:1}, CL:{post:2, ankle:2, wrist:2, tspine:1, hiprot:1},
  PCL:{post:2, wrist:2, tspine:1, ankle:1}, CJ:{post:2, ankle:2, wrist:2, tspine:2, shoulder:2, hiprot:1, hipflex:1},
  CJS:{post:2, wrist:2, tspine:2, shoulder:2, hipflex:2, ankle:1}, JK:{shoulder:2, tspine:2, wrist:1},
  SPJ:{shoulder:2, tspine:2, wrist:1, hipflex:2}, SPC:{post:2, wrist:2, hipflex:2, ankle:2, tspine:1},
  SPS:{shoulder:3, tspine:2, post:2, hipflex:2, ankle:1, wrist:1}, SNB:{shoulder:3, tspine:3, ankle:2, hiprot:1, wrist:1},
  SOTS:{shoulder:3, tspine:3, ankle:3, hiprot:2}, ZERCH:{ankle:2, hiprot:2, tspine:2, add:1},
  DL:{post:3, hiprot:1}, SUMO:{post:2, add:3, hiprot:2}, SDHP:{post:2, add:3, hiprot:2, shoulder:1}, GOOD:{post:3},
  LUNGE:{hipflex:3, ankle:1}, FRL:{hipflex:3, ankle:1, wrist:2, tspine:1}, OHL:{hipflex:3, shoulder:3, tspine:2, ankle:1},
  STEP:{hipflex:2, ankle:1}, PISTOL:{ankle:3, hiprot:2, post:2},
  PULL:{shoulder:2, tspine:1, wrist:1}, KIP:{shoulder:3, tspine:1, wrist:1, hipflex:1}, RROW:{shoulder:1, tspine:1},
  T2B:{shoulder:2, post:2, hipflex:1}, MU:{shoulder:3, wrist:2, tspine:1}, KIPB:{shoulder:3, wrist:2, post:2, hipflex:1},
  ROPE:{shoulder:2, wrist:1}, LPULL:{shoulder:2, post:3, hipflex:2, wrist:1}, SKIN:{shoulder:3, wrist:1, post:1},
  PULLOVER:{shoulder:3, hipflex:1},
  HS:{shoulder:3, wrist:3, tspine:1}, STR:{shoulder:3, wrist:3, post:3, add:2}, PUSH:{wrist:2, shoulder:1}, DIP:{shoulder:2, wrist:1},
  BENCH:{shoulder:1, wrist:1}, ROLL:{tspine:1, wrist:2, shoulder:2}, ROLLB:{post:2, shoulder:2, wrist:2, tspine:1},
  SHOOT:{shoulder:2, wrist:3, post:2, hipflex:1},
  LSIT:{post:3, hipflex:1, wrist:2}, LSITH:{post:3, hipflex:2, shoulder:1}, LSITS:{post:3, hipflex:2, shoulder:2, tspine:1, wrist:1},
  SIT:{hipflex:2}, GHDS:{hipflex:2, tspine:1}, GHDB:{post:2, tspine:1}, WW:{tspine:2, post:2, hipflex:1},
  SCALE:{post:2, hipflex:2, shoulder:1}, TGU:{shoulder:2, tspine:2, hiprot:1, wrist:1},
  KBS:{post:3, shoulder:1}, KBSN:{post:2, shoulder:2, wrist:1}, THR:{ankle:2, shoulder:2, tspine:1, wrist:1, hiprot:1},
  WB:{ankle:1, shoulder:1, hiprot:1}, SBAL:{post:2, shoulder:1}, CARRY:{wrist:1, shoulder:1},
  BURPEE:{wrist:1, post:1, hipflex:1}, BBJ:{wrist:1, post:1, hipflex:1, ankle:2}, JUMP:{ankle:2, hipflex:1, post:1},
  DU:{ankle:3}, SU:{ankle:2}, ROW:{post:2, hipflex:1, ankle:1}, RUN:{ankle:2, hipflex:2, post:1}, BIKE:{hipflex:2},
  SKI:{shoulder:1, post:2, tspine:1},
  /* ab 5.4.2 */
  DEVIL:{shoulder:2, post:2, wrist:1, tspine:1, hipflex:1, lback:1}, MANM:{shoulder:2, wrist:2, ankle:1, hiprot:1, tspine:1, quad:2},
  BPU:{shoulder:3, wrist:1, tspine:1, hipflex:1, lback:1}, CRAWL:{wrist:3, shoulder:2, hipflex:1},
  CLU:{ankle:2, wrist:3, shoulder:2, tspine:2, hiprot:1, quad:3, glute:1}, BROW:{post:2, lback:2, shoulder:1, tspine:1}, HIPT:{glute:3, hipflex:2, lback:1},
  KBCL:{post:2, glute:1, wrist:1, shoulder:1}, KBCJ:{post:2, shoulder:2, wrist:1, tspine:1, glute:1}, RENE:{wrist:2, shoulder:2, tspine:1, lback:1},
  OHC:{shoulder:3, tspine:2, wrist:1, neck:1}, JLU:{hipflex:3, ankle:2, quad:2, glute:2}, JSQ:{ankle:2, quad:3, glute:2, hiprot:1},
  COSS:{add:3, hiprot:2, ankle:3, glute:1}, WSIT:{quad:3}, JPU:{shoulder:2, wrist:1}, HKR:{shoulder:2, hipflex:2}, PLANK:{shoulder:1, wrist:1, hipflex:1},
  HOLL:{hipflex:2, lback:1}, VUP:{hipflex:2, post:2, lback:1}, LEGR:{hipflex:2, post:1, lback:1}, RTW:{tspine:2, hipflex:2, lback:1}, MCL:{wrist:2, hipflex:2, shoulder:1},
  SUPM:{lback:2, glute:1}, SBCL:{post:2, lback:3, glute:2, hiprot:1, quad:1}, SLED:{ankle:2, hipflex:2, quad:3, glute:1}, SLEDP:{post:2, lback:1, shoulder:1, quad:1},
  TIRE:{post:3, lback:3, glute:2, hiprot:1}, JJ:{ankle:2, shoulder:1}, SWIM:{shoulder:3, tspine:2, neck:1}
};
/* Liste nach crossfit.com/crossfit-movements, ergänzt um Laufen, Bike und SkiErg */
var MOVELIST = [
  ["AbMat Sit-up","SIT"],["Air Squat","SQ"],["Back Scale","SCALE"],["Back Squat","SQ"],
  ["Bench Press","BENCH","bankdrücken"],["Box Jump","JUMP"],["Box Step-up","STEP"],["Burpee","BURPEE"],["Burpee Box Jump-over","BBJ"],
  ["Clean","CL"],["Clean and Jerk","CJ","c&j"],["Clean and Push Jerk","CJ"],
  ["Deadlift","DL"],["Dip","DIP"],["Double-under","DU","du"],["Dumbbell Clean","PCL"],["Dumbbell Deadlift","DL"],
  ["Dumbbell Farmers Carry","CARRY","tragen"],["Dumbbell Front Squat","FS"],["Dumbbell Hang Clean","CL"],
  ["Dumbbell Hang Power Clean","PCL"],["Dumbbell Overhead Squat","OH"],["Dumbbell Power Clean","PCL"],
  ["Dumbbell Power Snatch","PSN"],["Dumbbell Push Jerk","JK"],["Dumbbell Push Press","JK"],["Dumbbell Squat Snatch","SN"],
  ["Dumbbell Thruster","THR"],["Dumbbell Turkish Get-up","TGU","tgu"],["Forward Roll From Support","ROLL","rolle"],
  ["Front Scale","SCALE"],["Front Squat","FS"],["GHD Back Extension","GHDB"],
  ["GHD Hip and Back Extension","GHDB"],["GHD Hip, Back, and Hip-back Extension","GHDB"],["GHD Hip Extension","GHDB"],["GHD Sit-up","GHDS"],
  ["Glide Kip","KIPB"],["Good Morning","GOOD"],["Handstand","HS"],["Handstand Pirouette","HS"],
  ["Handstand Walk","HS","handstandlaufen"],["Hang Clean","CL"],["Hang Clean and Push Jerk","CJ"],["Hanging L-sit","LSITH"],
  ["Hang Power Clean","PCL"],["Hang Power Snatch","PSN"],["Hang Snatch","SN"],["Inverted Burpee","ROLLB"],["Kettlebell Snatch","KBSN"],
  ["Kettlebell Swing","KBS"],
  ["L Pull-up","LPULL"],["L-sit","LSIT"],["L-sit on Rings","LSIT","ringe"],["L-sit Rope Climb","LPULL"],
  ["L-sit to Shoulder Stand","LSITS"],["Medicine-ball Clean","CL","medball"],["Muscle Snatch","PSN"],
  ["Overhead Squat","OH","ohs"],["Power Clean","PCL"],["Power Clean and Split Jerk","CJS"],["Power Snatch","PSN"],["Pull-over","PULLOVER"],
  ["Push Jerk","JK"],["Push Press","JK"],["Push-up","PUSH"],["Ring Dip","DIP","ringe"],["Ring Push-up","PUSH","ringe"],["Ring Row","RROW","ringe rudern"],
  ["Row","ROW","rudern rower ergometer"],["Shoot-through","SHOOT"],
  ["Shoulder Press","JK","strict press"],["Single-leg Squat (Pistol)","PISTOL","pistol"],["Single-under","SU"],["Skin the Cat","SKIN","ringe"],
  ["Slam Ball","SBAL"],["Snatch","SN"],["Snatch Balance","SNB"],["Sots Press","SOTS"],["Split Clean","SPC"],["Split Jerk","SPJ"],
  ["Split Snatch","SPS"],["Straddle Press to Handstand","STR"],
  ["Sumo Deadlift","SUMO"],["Sumo Deadlift High Pull","SDHP","sdhp"],
  ["Swing to Backward Roll to Support","ROLL","rolle ringe"],["Thruster","THR"],["Wall-ball Shot","WB","wallball"],
  ["Wall Walk","HS"],["Windshield Wiper","WW"],["Zercher Squat","ZERCH"],
  ["Laufen (Run)","RUN","rennen joggen sprint"],["Bike (Assault, Echo)","BIKE","fahrrad airbike rad"],["SkiErg","SKI","ski"],
  /* ab 5.4.2: Varianten zusammengelegt, alte Namen bleiben Suchwörter und alte Kürzel laufen über MVALIAS */
  ["Pull-up","KIP","kipping butterfly strict chest-to-bar c2b ctb"],["Toes-to-bar","T2B","kipping strict knees-to-elbows k2e toes-to-rings ringe"],
  ["Muscle-up","MU","kipping strict bar ring ringe bmu rmu"],["Handstand Push-up","HS","kipping strict deficit chest-to-wall freestanding variations"],
  ["Rope Climb","ROPE","legless modified basket wrapping"],["Lunge","LUNGE","walking back rack kettlebell kb goblet"],
  ["Front-rack Lunge","FRL","barbell dumbbell langhantel db kurzhantel"],["Overhead Lunge","OHL","walking dumbbell db kurzhantel"],
  /* ab 5.4.2: gängige Bewegungen aus der Box, die crossfit.com nicht führt */
  ["Devil Press","DEVIL","devils dumbbell db kurzhantel"],["Man Maker","MANM","manmaker dumbbell db kurzhantel"],["Burpee over Bar","BBJ","lateral bar-facing facing"],
  ["Burpee Pull-up","BPU"],["Bear Crawl","CRAWL","bärengang"],
  ["Cluster","CLU","squat clean thruster"],["Ground to Overhead","CJ","gto g2o"],["Shoulder to Overhead","JK","sto s2o"],["Romanian Deadlift","DL","rdl"],
  ["Box Squat","SQ"],["Bent-over Row","BROW","pendlay barbell rudern vorgebeugt"],["Hip Thrust","HIPT","glute bridge"],
  ["Goblet Squat","SQ","kettlebell kb"],["Kettlebell Clean","KBCL"],["Kettlebell Clean and Jerk","KBCJ"],["Kettlebell Deadlift","DL"],
  ["Dumbbell Clean and Jerk","KBCJ"],["Dumbbell Bench Press","BENCH","bankdrücken"],["Dumbbell Row","BROW","rudern"],["Renegade Row","RENE","dumbbell db kurzhantel rudern"],
  ["Dumbbell Box Step-over","STEP"],["Overhead Carry","OHC","tragen dumbbell kettlebell"],
  ["Box Step-over","STEP"],["Box Jump-over","JUMP"],["Bulgarian Split Squat","LUNGE"],["Jumping Lunge","JLU","sprung"],["Jumping Squat","JSQ","squat jump sprung"],
  ["Cossack Squat","COSS"],["Wall Sit","WSIT","wandsitz"],
  ["Jumping Pull-up","JPU"],["Hanging Knee Raise","HKR","knie heben"],["Plank","PLANK","unterarmstütz"],["Hollow Hold","HOLL","rock"],["V-up","VUP","tuck-up"],
  ["Lying Leg Raise","LEGR","beinheben"],["Russian Twist","RTW"],["Mountain Climber","MCL","bergsteiger"],["Superman","SUPM"],
  ["Sandbag Clean","SBCL","sandsack"],["Sandbag Carry","CARRY","sandsack tragen"],["D-Ball over Shoulder","SBCL","atlas stone sandbag"],["Sled Push","SLED","schlitten"],
  ["Sled Pull","SLEDP","schlitten"],["Tire Flip","TIRE","reifen"],
  ["Shuttle Run","RUN","laufen pendellauf"],["Jumping Jack","JJ","hampelmann"],["Schwimmen","SWIM","swim"]
];
var AUTOALIAS = [
  [/squat/i,"kniebeuge hocke"],[/pull-up/i,"klimmzug pullup"],[/push-up/i,"liegestütz pushup"],[/handstand push-up/i,"hspu"],
  [/deadlift/i,"kreuzheben"],[/lunge/i,"ausfallschritt"],[/snatch/i,"reißen reissen"],[/clean/i,"umsetzen"],[/jerk/i,"stoßen stossen"],
  [/press/i,"drücken"],[/dumbbell/i,"kurzhantel hantel db"],[/kettlebell/i,"kb"],[/rope climb/i,"seilklettern seil"],[/under/i,"seilspringen springseil"],
  [/toes-to-bar/i,"t2b ttb"],[/chest-to-bar/i,"c2b ctb"],[/muscle-up/i,"mu"],[/sit-up/i,"situp bauch"],[/box/i,"kasten"],
  [/handstand|wall walk/i,"handstand"],[/l-sit|l pull/i,"lsit"],[/burpee/i,"burpee"]
];
function normS(t){ return String(t).toLowerCase().replace(/[^a-z0-9äöüß]+/g,""); }
var MV = {}, MOVES = [];
MOVELIST.forEach(function(x){
  var id = normS(x[0]); while(MV[id]){ id += "x"; }
  var al = x[2] || "";
  AUTOALIAS.forEach(function(a){ if(a[0].test(x[0])) al += " "+a[1]; });
  var m = {id:id, n:x[0], p:x[1], r:PROF[x[1]], hay:normS(x[0]), al:al.toLowerCase().split(/\s+/).map(normS).filter(Boolean)};
  MV[id] = m; MOVES.push(m);
});
/* Kürzel bis 5.4.1 → neuer Eintrag, damit ein schon eingetragenes WOD nach dem Update erhalten bleibt */
var MVALIAS = {butterflypullup:"pullup", kippingchesttobarpullup:"pullup", kippingpullup:"pullup", strictchesttobarpullup:"pullup", strictpullup:"pullup",
  kippingtoestobar:"toestobar", stricttoestobar:"toestobar", strictkneestoelbows:"toestobar", stricttoestorings:"toestobar",
  kippingbarmuscleup:"muscleup", kippingmuscleup:"muscleup", strictbarmuscleup:"muscleup", strictmuscleup:"muscleup",
  chesttowallhandstandpushup:"handstandpushup", freestandinghandstandpushup:"handstandpushup", handstandpushupvariations:"handstandpushup",
  kippingdeficithandstandpushup:"handstandpushup", kippinghandstandpushup:"handstandpushup", stricthandstandpushup:"handstandpushup",
  leglessropeclimb:"ropeclimb", modifiedropeclimb:"ropeclimb", ropeclimbbasket:"ropeclimb", ropeclimbwrapping:"ropeclimb",
  barbellfrontracklunge:"frontracklunge", dumbbellfrontracklunge:"frontracklunge", walkinglunge:"lunge", dumbbelloverheadwalkinglunge:"overheadlunge"};
function fixMoves(a){ var o = []; (a||[]).forEach(function(id){ id = MVALIAS[id] || id; if(MV[id] && o.indexOf(id)<0) o.push(id); }); return o; }
function searchMoves(q){
  var toks = q.toLowerCase().split(/\s+/).map(normS).filter(Boolean); if(!toks.length) return [];
  var out = [];
  MOVES.forEach(function(m){
    if(wod.mv.indexOf(m.id)>=0) return;
    var all = m.hay+" "+m.al.join(" "), ok = toks.every(function(t){ return all.indexOf(t)>=0; });
    if(!ok) return;
    var rank = m.hay.indexOf(toks[0])===0 ? 0 : (m.hay.indexOf(toks[0])>=0 ? 1 : 2);
    if(POPULAR.indexOf(m.id)>=0){ rank -= 1.1; }
    if(normS(q).length<=3 && m.al.indexOf(normS(q))>=0){ rank -= 3; } /* Kürzel genau getroffen, z. B. sto, gto, rdl */
    out.push({m:m, rank:rank});
  });
  out.sort(function(a,b){ return a.rank-b.rank || a.m.n.length-b.m.n.length || (a.m.n<b.m.n?-1:1); });
  return out.slice(0,8).map(function(o){ return o.m; });
}
var POPULAR = ["pullup","toestobar","muscleup","handstandpushup","ropeclimb","pushup","airsquat","backsquat","frontsquat","overheadsquat","deadlift","snatch","clean","cleanandjerk","thruster","wallballshot","kettlebellswing","row","doubleunder","burpee","boxjump","pushpress","pushjerk","powerclean","powersnatch","laufenrun","lunge","handstandwalk","ringdip"];

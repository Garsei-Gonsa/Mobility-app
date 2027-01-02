/* js/routine.js – Routinen: Workout-Auswahl, buildRoutine/buildDaily, Schwerpunkte, Wochenminuten, Check-in, Empfehlung auf „Heute“ (heroPick), Zuhause/Box, Kraft in der Dehnung. */

/* ---------- Daten ---------- */
var PROGS = {};

/* ---------- Warm-up / Cool-down passend zum Workout ---------- */
var wod = store.get("mob.wod",{mode:"w", min:10, mv:[], date:""});
if(wod.date!==dayKey()){ wod.mv = []; }
var wq = "";
function suggHtml(){
  if(!wq.trim()) return "";
  var res = searchMoves(wq);
  if(!res.length) return '<p class="muted small m8-0">Keine passende Übung gefunden.</p>';
  return res.map(function(m){ return '<button class="sugg" data-act="wadd" data-v="'+m.id+'">'+esc(m.n)+'</button>'; }).join("");
}
wod.mv = fixMoves(wod.mv);
function latestTest(){
  if(!tests.length) return null;
  return tests.slice().sort(function(a,b){ return a.date<b.date?-1:(a.date>b.date?1:a.id-b.id); })[tests.length-1];
}
function weakness(){
  var t = latestTest(), w = {}, src = {}, scm = {};
  if(!t) return {w:w, src:src, sc:scm, test:null};
  TESTS.forEach(function(x){
    var sc = t.scores[x.id]; if(sc==null) return;
    (TESTREG[x.id]||[]).forEach(function(r){
      if(scm[r]==null || sc<scm[r]) scm[r] = sc;
      var v = Math.max(0, 3 - sc)/1.5;
      if(v>0 && (w[r]==null || v>w[r])){ w[r] = v; src[r] = x.name+" "+RAMP[sc]; }
    });
  });
  return {w:w, src:src, sc:scm, test:t};
}
function rng(seed){
  var h = 1779033703 ^ seed.length;
  for(var i=0;i<seed.length;i++){ h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h<<13 | h>>>19; }
  return function(){ h = Math.imul(h ^ h>>>16, 2246822507); h = Math.imul(h ^ h>>>13, 3266489909); h ^= h>>>16; return (h>>>0)/4294967296; };
}
var lvlOv = store.get("mob.lvl",{});
function mainReg(id){ var r = META[id] ? META[id].r : {}, best = null, bv = -1; for(var k in r){ if(r[k]>bv){ bv = r[k]; best = k; } } return best; }
function autoLevel(id,wk){ if(LVSTART[id]!=null) return LVSTART[id]; if(!wk.test || !wk.sc) return 2; var s = wk.sc[mainReg(id)]; return s==null ? 2 : Math.max(0, Math.min(4, s)); }
function levelOf(id,wk){ id = LVOF[id]||id; return lvlOv[id]!=null ? lvlOv[id] : autoLevel(id,wk); }
/* Gegenspieler für den Check-in, nur diese Paare. OPPMAX = höchste interne Teststufe, die als schwach gilt (angezeigt Stufe 1 und 2) */
var OPP = {post:["quad"], quad:["post"], glute:["hipflex"], hipflex:["glute"]}, OPPMAX = 1;
/* ab 5.9: Kraft hinten am Oberschenkel, ab 5.13.1 Brücke mit Rauslaufen (2 × 6, 1 Min. Pause) statt Beinbeuger mit Handtuch, weil der eine glatte Fläche braucht. Nur am Wochenende, am Sonntag nur ohne Ruhetag-Einheit am Samstag. SLIDES = eingeplante Sekunden */
var SLIDES = 170;
function slideDay(k){ var d = keyToDate(k||dayKey()), w = d.getDay(); if(w===6) return true; if(w!==0) return false; d.setDate(d.getDate()-1); return !isDone(dayKey(d),"R"); }
function slideItem(wk){ return {ex:"walkout", lv:levelOf("walkout",wk), dose:"2 × 6", steps:[{l:"Satz 1 von 2", r:6},{l:"Satz 2 von 2", r:6, rest:60}], why:"Kraft hinten am Oberschenkel, einmal pro Wochenende"}; }
/* Beine heben: Schritte je Stufe (Stufe 1 und 2 mit einem Bein im Wechsel, dann 3 je Seite). COMPS = eingeplante Sekunden */
var COMPS = 100;
function compItem(wk){
  var lv = levelOf("legcomp",wk), one = lv<2, n = one ? 6 : 5, st = [];
  for(var i=0;i<n;i++){ st.push({l:one ? (i%2 ? "Rechtes Bein" : "Linkes Bein") : "Halten", s:10, rest:i ? 10 : 0}); }
  return {ex:"legcomp", lv:lv, dose:one ? "3 × 10 Sek. pro Bein" : "5 × 10 Sek.", steps:st, why:"Kraft in der Endposition, nach dem Dehnen"};
}
/* ab 5.15: Was ging heute und an den letzten Tagen wirklich durch? mob.dayex = {Tag:{Kürzel:{n:Reihenfolge, ex:[ids], s:{Bereich:Sek. pro Seite}}}}, höchstens 4 Tage, nur auf diesem Gerät.
   Geschrieben beim Abschluss einer gezählten Routine. Spätere Routinen zählen das mit und meiden diese Übungen. Die eigene Routine bleibt unverändert: Für sie gilt nur, was vorher fertig war. */
var dayEx = store.get("mob.dayex",{});
function noteDay(key,items){
  var k = dayKey(), d = dayEx[k] = dayEx[k]||{}; if(d[key]) return;
  var s = {};
  items.forEach(function(it){ if(!isHold(it.ex)) return; var sec = it.steps.reduce(function(a,x){ return a+(x.s||0); },0); if(EX[it.ex].side) sec /= 2; for(var r in META[it.ex].r){ if(META[it.ex].r[r]>=0.5) s[r] = (s[r]||0)+sec; } });
  d[key] = {n:Object.keys(d).length+1, ex:items.map(function(it){ return it.ex; }), s:s};
  Object.keys(dayEx).sort().slice(0,-4).forEach(function(x){ delete dayEx[x]; });
  store.set("mob.dayex",dayEx);
}
function dayBefore(key){
  var d = dayEx[dayKey()]||{}, own = d[key], out = {ex:{}, s:{}}; if(!key) return out;
  for(var k in d){ if(k===key || (own && d[k].n>own.n)) continue; d[k].ex.forEach(function(id){ out.ex[id] = 1; }); for(var r in d[k].s){ out.s[r] = (out.s[r]||0)+d[k].s[r]; } }
  return out;
}
/* ab 5.15: Morgengrenzen, siehe MCAP und MOUT */
function isMorn(key){ return key==="A" || key==="K"; }
function dayLevel(id,wk,key){ var l = levelOf(id,wk); return isMorn(key) && MCAP[id]!=null ? Math.min(l,MCAP[id]) : l; }
function buildRoutine(o){
  var day = o.day || dayKey(), mode = o.mode, wk = weakness(), demand = {}, sc = {}, rand = rng(o.tag+"|"+day);
  var prevIds = {};
  if(!o.noPrev){ [1,2,3].forEach(function(back){ var yd = new Date(day+"T12:00:00"); yd.setDate(yd.getDate()-back); var real = (dayEx[dayKey(yd)]||{})[o.key], pr = real ? {items:real.ex.map(function(id){ return {ex:id}; })} : buildRoutine({mode:o.mode, min:o.min, mv:o.mv, tag:o.tag, morn:isMorn(o.key), day:dayKey(yd), noPrev:true, noChk:true, home:o.home, focus:null, prio:o.prio}); var pen = [0,0.35,0.6,0.8][back]; pr.items.forEach(function(it){ prevIds[it.ex] = Math.min(prevIds[it.ex]||1, pen); }); }); }
  (o.mv||[]).forEach(function(id){ var m = MV[id]; if(!m) return; for(var r in m.r){ demand[r] = (demand[r]||0) + m.r[r]; } });
  var bef = dayBefore(o.key), wkSec = function(){ var w = weekSecs(true); for(var x in bef.s){ w[x] = (w[x]||0)+bef.s[x]; } return w; };
  for(var r in REG){
    var d = demand[r]||0, wv = wk.w[r]||0;
    sc[r] = mode==="w" ? d*(1+0.5*wv) : mode==="c" ? d + wv*1.5 : 0.4 + wv*1.5;
  }
  if(o.focus){ for(var rf in REG){ sc[rf] = sc[rf]*0.3 + (o.focus[rf]||0)*2; } }
  var chk = o.noChk ? [] : todayCheck();
  if(mode!=="w" && !o.focus){
    var wsec = wkSec();
    for(var rr in REG){ var tg = regTarget(rr,wk), def = Math.max(0, tg-(wsec[rr]||0))/tg; sc[rr] *= (0.15 + 1.5*def); }
  }
  var order = mode==="w" ? ORDW : mode==="c" ? ORDC : ORDM;
  chk.forEach(function(r){ sc[r] = (sc[r]||0)*1.5 + 2.2; });
  /* ab 5.4.2: Gegenspieler eines heute steifen Bereichs mitdehnen, aber nur, wenn er im Selbsttest schwach ist. Die Dauer bleibt gleich. */
  var opp = {};
  if(mode!=="w" && !o.focus){ chk.forEach(function(r){ (OPP[r]||[]).forEach(function(x){ if(chk.indexOf(x)<0 && !opp[x] && wk.sc[x]!=null && wk.sc[x]<=OPPMAX){ opp[x] = r; sc[x] = (sc[x]||0)*1.3 + 1.6; } }); }); }
  var jit = {}; order.forEach(function(id){ jit[id] = (0.5 + rand()) * (prevIds[id] || 1) * (o.hold ? (isHold(id) ? 1.8 : 0.7) : 1); });
  /* ab 5.15: heute schon gemachte Übungen hinten anstellen. Zählt nur für die Reihenfolge, nicht für die Schwelle thr, sonst würde die Routine kürzer */
  var again = function(id){ return bef.ex[id] ? 0.15 : 1; };
  var mi = Math.max(0, MINS.indexOf(o.min));
  var dside = mode==="m" ? 45 : DUR[mode].side[mi], done1 = mode==="m" ? 60 : DUR[mode].one[mi];
  var budget = o.min*60, total = 0, picked = [], tried = {}, thr = mode==="m" ? 0.15 : (mode==="c" && Object.keys(bef.s).length) ? 0.2 : 0.5; /* heute schon Gedehntes senkt den Bedarf, der Cool-down soll trotzdem gleich lang bleiben */
  var carId = null, carTop = null;
  order.forEach(function(id){ if((o.home && EQ[id]) || (mode!=="w" && META[id].wo) || ((o.morn || isMorn(o.key)) && MOUT[id])) tried[id] = 1; });
  if(o.cars){ var regOrd = Object.keys(REG).sort(function(a,b){ return o.focus ? ((o.focus[b]||0)-(o.focus[a]||0)) || ((sc[b]||0)-(sc[a]||0)) : (sc[b]||0)-(sc[a]||0); }); if(mode!=="w"){ regOrd = regOrd.filter(function(r){ return !bef.ex[CARS[r]]; }).concat(regOrd); } regOrd = chk.filter(function(r){ return !!REG[r]; }).concat(regOrd); regOrd.some(function(rc){ if(CARS[rc]){ carTop = rc; carId = CARS[rc]; return true; } return false; }); if(carId){ budget -= (EX[carId].side ? 74 : 64); } }
  var withBreath = (mode==="c" || o.breath);
  if(withBreath){ budget -= 64; }
  /* ab 5.5: Beine heben im Langsitz, 5 × 10 Sek. im Cool-down ab 10 Min. Die Zeit geht vom Dehnen ab, der Cool-down wird nicht länger. */
  var withComp = mode==="c" && o.min>=10; if(withComp){ budget -= COMPS; }
  if(o.slide){ budget -= SLIDES; } /* ab 5.9: Zeit geht vom Dehnen ab, die Einheit wird nicht länger */
  /* Zwei Schwerpunkte aus dem Selbsttest: feste Haltezeit, bis das Wochenziel erreicht ist. Zuerst der mit dem größeren Rückstand. */
  var foc = o.prio ? focusRegs() : [];
  if(foc.length){
    var fw = o.noPrev ? {} : wkSec(), fLeft = {}, fNum = mode==="c" ? (o.min>=15 ? 4 : o.min>=10 ? 3 : 1) : (o.min>=12 ? 3 : 1);
    foc.forEach(function(r){ fLeft[r] = FOCUS_T - (fw[r]||0); });
    while(fNum-- > 0){
      var fr = foc.filter(function(r){ return fLeft[r]>0; }).sort(function(a,b){ return fLeft[b]-fLeft[a]; })[0];
      if(!fr) break;
      var fid = order.filter(function(id){ return !tried[id] && isStretch(id) && (META[id].r[fr]||0)>=0.8; }).sort(function(a,b){ return jit[b]*again(b)-jit[a]*again(a); })[0]; /* ab 5.15 ohne Nachteil für Dehnungen pro Seite, sonst wechseln die Schwerpunkt-Übungen kaum */
      if(!fid){ fLeft[fr] = 0; fNum++; continue; }
      var fs = Math.min(60, META[fid].cap||60), fsd = !!EX[fid].side, fc = fsd ? 2*fs+14 : fs+4;
      tried[fid] = 1;
      if(total + fc > budget + 20){ fNum++; continue; }
      picked.push({id:fid, s:fs, sided:fsd, top:fr, foc:true}); total += fc;
      foc.forEach(function(r){ if((META[fid].r[r]||0)>=0.5) fLeft[r] -= fs; });
      for(var r4 in META[fid].r){ sc[r4] = (sc[r4]||0) * (1 - 0.65*Math.min(1,META[fid].r[r4])); }
    }
  }
  while(true){
    var best = null, bv = 0;
    order.forEach(function(id){
      if(tried[id]) return;
      var v = 0, mr = META[id].r; for(var r in mr){ v += mr[r]*(sc[r]||0); }
      v *= jit[id]; if(mode!=="w" && EX[id].side){ v *= 0.85; } v *= again(id); /* beidseitig gleichzeitig ist zeitsparender */
      if(v>bv){ bv = v; best = id; }
    });
    if(!best || bv/again(best)<thr) break;
    tried[best] = 1;
    var sided = !!EX[best].side, s = sided ? dside : done1;
    if(META[best].cap && s>META[best].cap){ s = META[best].cap; }
    var cost = sided ? 2*s+14 : s+4;
    if(total + cost > budget + 20) continue;
    var top = null, tv = -1, mr2 = META[best].r;
    for(var r2 in mr2){ var c = mr2[r2]*(sc[r2]||0); if(c>tv){ tv = c; top = r2; } }
    picked.push({id:best, s:s, sided:sided, top:top});
    total += cost;
    for(var r3 in mr2){ sc[r3] = (sc[r3]||0) * (1 - (chk.indexOf(r3)>=0 ? 0.4 : 0.65)*Math.min(1,mr2[r3])); }
  }
  picked.sort(function(a,b){ return order.indexOf(a.id) - order.indexOf(b.id); });
  /* ab 5.15: morgens nicht mit dem Inchworm einsteigen */
  if(isMorn(o.key) && picked.length>1 && picked[0].id==="inchworm"){ picked.splice(1,0,picked.shift()); }
  var items = picked.map(function(pk){
    var parts = [], mvs = (o.mv||[]).filter(function(id){ return (MV[id].r[pk.top]||0)>=2; });
    if(!mvs.length){ mvs = (o.mv||[]).filter(function(id){ return (MV[id].r[pk.top]||0)>=1; }); }
    if(mvs.length){ parts.push("für "+mvs.slice(0,3).map(function(id){ return MV[id].n; }).join(", ")); }
    if(wk.src[pk.top]){ parts.push("Selbsttest: "+wk.src[pk.top]); }
    if(pk.foc){ parts.unshift("dein Schwerpunkt"); }
    if(chk.indexOf(pk.top)>=0){ parts.unshift("heute steif"); }
    if(dayLevel(pk.id,wk,o.key)<levelOf(pk.id,wk)){ parts.push("morgens leichter"); }
    if(chk.indexOf(pk.top)<0 && opp[pk.top]){ parts.unshift("Gegenspieler von "+REG[opp[pk.top]]); }
    var own = levelOf(pk.id,wk), dl = dayLevel(pk.id,wk,o.key);
    return {ex:pk.id, lv:dl, own:dl<own ? own : undefined, dose: pk.sided ? pk.s+" Sek. pro Seite" : (pk.s%60===0 ? (pk.s/60)+" Min." : pk.s+" Sek."),
      steps: pk.sided ? [{l:"Links",s:pk.s},{l:"Rechts",s:pk.s}] : [{l:isHold(pk.id)?"Halten":"In Bewegung bleiben",s:pk.s}],
      why: REG[pk.top] + (parts.length ? " · "+parts.join(" · ") : "")};
  });
  if(withComp && items.length){
    var ci = items.length; for(var q5=items.length-1;q5>=0;q5--){ if((META[items[q5].ex].r.post||0)>=0.8){ ci = q5+1; break; } }
    items.splice(ci,0,compItem(wk)); total += items[ci].steps.length*20;
  }
  if(o.slide && items.length){ items.unshift(slideItem(wk)); total += SLIDES; }
  if(carId){
    var cs = !!EX[carId].side;
    items.unshift({ex:carId, lv:levelOf(carId,wk), dose: cs ? "30 Sek. pro Seite" : "1 Min.", steps: cs ? [{l:"Links",s:30},{l:"Rechts",s:30}] : [{l:"In Bewegung bleiben",s:60}], why:"Gelenkkreise zum Start · "+REG[carTop]});
    total += cs ? 74 : 64;
    if(chk.indexOf(carTop)>=0){ items[0].why += " · heute steif"; }
  }
  if(withBreath && items.length){
    var brS = Math.max(60, Math.min(120, Math.floor((o.min*60 - total - 4)/10)*10));
    items.push({ex:"breath", lv:2, dose:durTxt(brS), steps:[{l:"Atmen",s:brS}], why:"Entspannung zum Abschluss"}); total += brS+4;
  }
  return {name:o.name, when:o.when, min:Math.max(1,Math.round(total/60)), items:items, wk:wk, total:total, home:!!o.home};
}
function wodMin(){ return (wod.mins && wod.mins[wod.mode]) || wod.min || 10; }
function buildWod(){
  var r = buildRoutine({key:wod.mode==="c"?"C":"W", mode:wod.mode, min:wodMin(), prio:wod.mode==="c", mv:wod.mv, cars:wod.mode==="w", home:placeOf("W")==="home", tag:wod.mode+"|"+wodMin()+"|"+placeOf("W")+"|"+wod.mv.join(","),
    name: wod.mode==="w" ? "Warm-up" : "Cool-down", when: wod.mode==="w" ? "Vor dem Workout" : "Nach dem Workout"});
  PROGS.W = r;
  return {prog:r, wk:r.wk, total:r.total};
}
function buildDaily(){
  PROGS.A = buildRoutine({key:"A", mode:"m", min:7, cars:true, prio:true, home:placeOf("A")==="home", tag:"A|"+placeOf("A"), name:"Morgenroutine", when:"Morgens"});
  PROGS.R = buildRoutine({key:"R", mode:"m", min:15, cars:true, breath:true, hold:true, prio:true, slide:slideDay(), home:placeOf("R")==="home", tag:"R|"+placeOf("R"), name:"Ruhetag-Einheit", when:"Wochenende"});
  PROGS.K = buildRoutine({key:"K", mode:"m", min:3, home:placeOf("K")==="home", tag:"K|"+placeOf("K"), name:"Kurzversion", when:"Wenig Zeit"});
  PROGS.S = buildStrength();
}
function saveWod(){ wod.date = dayKey(); store.set("mob.wod",wod); histSet(wod.date,"mv",wod.mv); }
function lvlRow(id,cur){
  id = LVOF[id]||id; var wk = weakness(), au = autoLevel(id,wk), h = '<span class="lvrow"><span class="small muted">Stufe</span>';
  [0,1,2,3,4].forEach(function(v){ h += '<button class="lvb" data-act="lvl" data-ex="'+id+'" data-v="'+v+'" aria-pressed="'+(cur===v)+'" aria-label="'+LVN[v]+'">'+lvIcon(v)+(v+1)+'</button>'; });
  h += '<span class="small muted">'+(lvlOv[id]!=null ? 'von dir geändert' : (wk.test && LVSTART[id]==null ? 'aus Selbsttest' : 'Standard'))+'</span></span>';
  return h;
}

/* ---------- Wochenminuten pro Bereich (nur gehaltene Dehnungen) ---------- */
var mlog = store.get("mob.log",{});

/* ---------- Zwei Schwerpunkte aus dem letzten Selbsttest ---------- */
var FOCUS_T = 480;
 /* 8 Min. pro Seite und Woche */
var FOCUS_ORD = ["post","shoulder","hiprot","hipflex","tspine","ankle","add","glute","quad","lback","wrist","neck"];
 /* Gleichstand: nach CrossFit-Nutzen */
var focusMan = store.get("mob.focusMan",null);
 /* von Hand: {test:id, regs:[..]}, gilt bis zum nächsten Test */
function isStretch(id){ return isHold(id) && META[id].m!=="w"; }
function focusAuto(){
  var t = latestTest(); if(!t) return [];
  var sum = {}, n = {};
  TESTS.forEach(function(x){ var s = t.scores[x.id]; if(s==null) return; (TESTREG[x.id]||[]).forEach(function(r){ sum[r] = (sum[r]||0)+s; n[r] = (n[r]||0)+1; }); });
  return FOCUS_ORD.filter(function(r){ return n[r] && sum[r]/n[r]<3; }).map(function(r,i){ return {r:r, v:sum[r]/n[r], i:i}; }).sort(function(a,b){ return a.v-b.v || a.i-b.i; }).slice(0,2).map(function(x){ return x.r; });
}
function focusIsMan(){ var t = latestTest(); return !!(t && focusMan && focusMan.test===t.id); }
function focusRegs(){ return focusIsMan() ? focusMan.regs.filter(function(r){ return REG[r]; }) : focusAuto(); }
function focusNames(){ return focusRegs().map(function(r){ return REG[r]; }).join(" und "); }
function focusCard(){
  var t = latestTest(), f = focusRegs(), man = focusIsMan();
  var h = '<div class="card"><h3>Schwerpunkte</h3>';
  if(!t){ return h + '<p class="muted small m4-10">Noch offen. Dein erster Selbsttest legt die zwei schwächsten Bereiche fest. Sie bekommen dann feste Zeit in Morgenroutine, Cool-down und Ruhetag-Einheit.</p><button data-act="gotest" class="w100">Zum Selbsttest</button></div>'; }
  h += '<p class="muted small m4-10">'+(man ? 'Von dir gewählt. Nach dem nächsten Selbsttest gilt wieder das Ergebnis.' : 'Die zwei schwächsten Bereiche aus dem Selbsttest vom '+esc(fmt(t.date))+'.'+(f.length<2 ? ' Bereiche ab Stufe 4 werden kein Schwerpunkt.' : ''))+' Ziel: 8 Min. pro Seite und Woche.</p><div class="dates">';
  [0,1].forEach(function(i){ h += '<div><label for="foc'+i+'">Schwerpunkt '+(i+1)+'</label><select id="foc'+i+'" data-foc="'+i+'" style="width:100%;min-height:48px"><option value="">Keiner</option>'+Object.keys(REG).map(function(r){ return '<option value="'+r+'"'+(f[i]===r?' selected':'')+(f[1-i]===r?' disabled':'')+'>'+esc(REG[r])+'</option>'; }).join('')+'</select></div>'; });
  h += '</div>';
  if(man){ h += '<button class="small ghost mt10" data-act="focauto">Wieder nach Selbsttest</button>'; }
  return h + '</div>';
}
function isHold(id){ return !!META[id] && (META[id].m==="c" || !!HOLD_EXTRA[id]); }
function logStep(id, secs){
  if(!isHold(id) || !secs) return;
  if(EX[id].side){ secs = secs/2; } /* ab 4.2: Minuten pro Seite, nicht links und rechts zusammen */
  var k = dayKey(), r = META[id].r; mlog[k] = mlog[k]||{};
  for(var reg in r){ if(r[reg]>=0.5){ mlog[k][reg] = (mlog[k][reg]||0) + secs; } }
  store.set("mob.log",mlog);
}
function weekSecs(excludeToday){
  var out = {}, today = dayKey();
  weekDays(0).forEach(function(k){ if(excludeToday && k===today) return; var d = mlog[k]; if(!d) return; for(var r in d){ out[r] = (out[r]||0) + d[r]; } });
  return out;
}
function regTarget(r,wk){ if(focusRegs().indexOf(r)>=0) return FOCUS_T; return !wk.test || (wk.w[r]||0)>0 ? 300 : 180; }
function minutesCard(){
  var wk = weakness(), ws = weekSecs(false), h = '<div class="card"><div class="row between"><h3>Dehnminuten diese Woche</h3><span class="muted small">Mo bis So</span></div>';
  h += '<p class="muted small m4-10">Zählt gehaltene Dehnungen, pro Seite gerechnet. Ziel: 8 Min. für deine Schwerpunkte, sonst 5 Min. (ab Stufe 4: 3 Min.).'+(wk.test ? '' : ' Deine Schwerpunkte ergeben sich aus dem ersten Selbsttest.')+'</p><div class="mins">';
  for(var r in REG){
    var t = regTarget(r,wk), v = ws[r]||0, pct = Math.min(100, Math.round(v/t*100)), okk = v>=t, wv = wk.w[r]||0;
    h += '<div class="mrow"><span class="mname">'+esc(REG[r])+(focusRegs().indexOf(r)>=0?' <span class="tag">Schwerpunkt</span>':'')+(wk.test && wv?' <span class="tag '+scCls(wk.sc[r])+'">'+RAMP[wk.sc[r]]+'</span>':'')+'</span><span class="mval'+(okk?' ok':'')+'">'+Math.floor(v/60)+' / '+(t/60)+' Min.</span><div class="bar sm"><i style="width:'+pct+'%'+(okk?';background:var(--good)':'')+'"></i></div></div>';
  }
  var sn = strengthWeek();
  h += '</div><div class="crow mt12"><span><b>Kraft in der Dehnung</b><br><span class="small muted">RDL in der Box, zählt extra</span></span><span class="mval'+(sn>=SGOAL?' ok':'')+'">'+sn+' / '+SGOAL+'</span></div>';
  return h + '</div>';
}

/* ---------- Teilwerte im Selbsttest: 8 Bereiche ---------- */
function regScores(t){
  var out = {};
  TESTS.forEach(function(x){ var sc = t.scores[x.id]; if(sc==null) return; (TESTREG[x.id]||[]).forEach(function(r){ if(out[r]==null || sc<out[r]) out[r] = sc; }); });
  return out;
}

/* ---------- Aktive Mobility: Gelenkkreise, Lift-offs, Atmung ---------- */
function hasPails(st){ return !!st && st.lv>=3 && !!PAILS[st.ex] && st.s>=40; }
function pailsPhase(st,left){ if(!hasPails(st)) return 0; return left>20 ? 0 : left>10 ? 1 : 2; }

/* ---------- Check-in und Ruhetag ---------- */
function todayCheck(){ var c = store.get("mob.check",null); return (c && c.date===dayKey()) ? c.regs : []; }
function setCheck(regs){ store.set("mob.check",{date:dayKey(), regs:regs}); histSet(dayKey(),"regs",regs); }
var BODYZ = [
  ["neck",80,50],["shoulder",50,64],["shoulder",110,64],["wrist",20,160],["wrist",140,160],["hipflex",62,135],["hipflex",98,135],["add",80,168],["quad",58,205],["quad",102,205],["ankle",63,262],["ankle",97,262],
  ["neck",240,50],["shoulder",210,64],["shoulder",270,64],["tspine",240,88],["lback",240,126],["hiprot",200,144],["hiprot",280,144],["glute",223,170],["glute",257,170],["post",221,214],["post",259,214]
];
function bodyFig(x){
  return '<g class="bm" aria-hidden="true"><circle cx="'+x+'" cy="26" r="16"/><rect x="'+(x-28)+'" y="50" width="56" height="98" rx="15"/>'+
    '<polyline points="'+(x-28)+',62 '+(x-49)+',111 '+(x-60)+',159"/><polyline points="'+(x+28)+',62 '+(x+49)+',111 '+(x+60)+',159"/>'+
    '<polyline points="'+(x-14)+',143 '+(x-17)+',211 '+(x-17)+',276"/><polyline points="'+(x+14)+',143 '+(x+17)+',211 '+(x+17)+',276"/></g>';
}
/* Tipp neben einen Kreis: der nächste Bereich zählt, wenn er nah genug ist */
function nearestZone(svg, cx, cy){
  var bx = svg.getBoundingClientRect(), k = 320/bx.width, x = (cx-bx.left)*k, y = (cy-bx.top)*k, best = null, bd = 32;
  BODYZ.forEach(function(z){ var d = Math.sqrt((z[1]-x)*(z[1]-x)+(z[2]-y)*(z[2]-y)); if(d<bd){ bd = d; best = z[0]; } });
  return best;
}
function bodyMap(sel){
  var h = '<svg class="bodymap" viewBox="0 0 320 304" role="group" aria-label="Körperkarte von vorn und hinten">'+bodyFig(80)+bodyFig(240);
  h += '<text x="80" y="300" text-anchor="middle" class="bml">Vorn</text><text x="240" y="300" text-anchor="middle" class="bml">Hinten</text>';
  BODYZ.forEach(function(z){ h += '<circle class="bz'+(sel.indexOf(z[0])>=0?' on':'')+'" cx="'+z[1]+'" cy="'+z[2]+'" r="16" aria-hidden="true"/><circle class="bzh" cx="'+z[1]+'" cy="'+z[2]+'" r="21" data-act="chk" data-v="'+z[0]+'" role="button" tabindex="0" aria-label="'+esc(REG[z[0]])+(sel.indexOf(z[0])>=0?', ausgewählt':'')+'"><title>'+esc(REG[z[0]])+'</title></circle>'; });
  return h + '</svg>';
}
function checkCard(){
  var sel = todayCheck();
  var h = '<details class="ex chk"'+op("chk")+'><summary><span><h3>Was ist heute steif?</h3><span class="muted small">'+(sel.length?'Heute steif: '+sel.map(function(r){ return esc(REG[r]); }).join(', '):'Antippen, dann passen sich alle Routinen heute an')+'<br>Dazu: Body Battery am Morgen'+(histGet(dayKey(),"gr")!==undefined?' ('+histGet(dayKey(),"gr")+')':'')+'</span></span></summary><div class="body">';
  h += bodyMap(sel)+'<p class="small muted center m6-0">'+(sel.length?'Ausgewählt: <b>'+sel.map(function(r){ return esc(REG[r]); }).join(', ')+'</b>':'Tippe auf die Kreise. Links siehst du dich von vorn, rechts von hinten.')+'</p>'+(sel.length?'<button class="small ghost mt8" data-act="chkclear">Zurücksetzen</button>':'')+readyHtml()+'<button class="small ghost mt8 w100" data-act="pain">Schmerzt es? Wenn etwas zwickt ›</button></div></details>';
  return h;
}

/* ---------- Heute: was ist gerade dran? ---------- */
var MORNING_END = 11;
function progDue(){
  if(!prog || !PLAN[prog.id] || prog.sessions.length>=PSESS || progDoneToday()) return false;
  var wk = weekDays(0); return prog.sessions.filter(function(d){ return wk.indexOf(d)>=0; }).length < PPERWK;
}
function heroPick(){
  var now = new Date(), key = dayKey(), we = isWeekend(now), morning = now.getHours() < MORNING_END, any = anyDone(key);
  if(isDone(key,"W") && !isDone(key,"C")) return {kind:"cool"};
  if(we && !isDone(key,"R")) return {p:"R", eye:"Wochenende, freiwillig", title:"Ruhetag-Einheit"};
  if(!we && morning && !isDone(key,"A") && !isDone(key,"K") && !isDone(key,"C")) return {p:"A", eye:"Guten Morgen", title:"Morgenroutine"};
  if(progDue()){ PROGS.P = progSession(); return {p:"P", eye:"6-Wochen-Programm · Einheit "+(prog.sessions.length+1)+" von "+PSESS, title:PLAN[prog.id].n}; }
  /* ab 5.4: verpasster Morgen lässt sich am selben Tag nachholen */
  if(!we && !morningDone(key)) return {p:"A", eye:"Morgen noch offen", title:"Morgenroutine nachholen", late:true};
  if(!any) return {p:"K", eye:"Heute noch nichts gemacht", title:"Kurzversion"};
  if(!isDone(key,"W") && !isDone(key,"C")) return {kind:"wod"};
  return {kind:"done"};
}
function strengthBtn(){ return strengthDue() ? '<button data-act="start" data-p="S">Kraft in der Dehnung ('+(strengthWeek()+1)+' von '+SGOAL+')</button>'+rdlHintHtml() : ''; }
function infoHero(pick){
  if(pick.kind==="cool"){
    var has = wod.mv.length>0;
    return '<div class="card hero"><p class="eyebrow m0">Warm-up erledigt</p><h2 class="m2-0">Nach der CrossFit-Stunde: Cool-down</h2><p class="muted small m4-0">'+(has ? 'Passend zu: '+wod.mv.map(function(id){ return esc(MV[id].n); }).join(', ') : 'Passend zu deinem WOD.')+'</p><div class="herobtns">'+(has ? '<button class="primary big-btn" data-act="coolstart">Starten</button><button data-act="gowod" data-v="c">Dauer oder WOD ändern</button>' : '<button class="primary big-btn" data-act="gowod" data-v="c">Zum Cool-down</button>')+strengthBtn()+'</div></div>';
  }
  if(pick.kind==="wod"){
    return '<div class="card hero"><p class="eyebrow m0">Heute schon geschafft · '+(isDone(dayKey(),"A")?'Morgenroutine':'Routine')+' erledigt</p>'+(isTrainDay() ? '<h2 class="m2-0">CrossFit-Stunde um '+timeTxt()+'</h2><p class="muted small m4-0">Ab 1 Std. vorher startest du hier Skill und Warm-up.</p>' : '<h2 class="m2-0">CrossFit-Stunde heute?</h2><p class="muted small m4-0">Passend zu deinem WOD.</p>')+'<div class="herobtns"><div class="two"><button class="primary" data-act="gowod" data-v="w">Warm-up</button><button class="primary" data-act="gowod" data-v="c">Cool-down</button></div>'+(!isTrainDay() && !trainOffToday() ? '<button data-act="trainextra">Zusätzliche CrossFit-Stunde</button>' : '')+strengthBtn()+'</div></div>';
  }
  var t = new Date(); t.setDate(t.getDate()+1);
  return '<div class="card hero"><p class="eyebrow m0">Für heute erledigt</p><h2 class="m2-0">Stark gemacht</h2><p class="muted small m4-0">Morgen, '+DAYS[t.getDay()]+': '+(isWeekend(t)?'Ruhetag-Einheit, freiwillig':'Morgenroutine')+'.</p></div>';
}
function moreList(pick){
  var key = dayKey(), rows = [];
  function row(act, p, title, meta){ return '<button class="mrowbtn" data-act="'+act+'" '+(act==="start"?'data-p="'+p+'"':'data-v="'+p+'"')+'><span><b>'+esc(title)+'</b><span class="small muted">'+meta+'</span></span><span class="chev" aria-hidden="true">›</span></button>'; }
  var we0 = isWeekend(new Date()); /* ab 5.4.1: was im Tagesplan steht, fehlt hier */
  if(pick.p!=="A" && we0) rows.push(row("start","A","Morgenroutine","ca. "+PROGS.A.min+" Min."+(isDone(key,"A")?" · geschafft":"")));
  if(pick.p!=="K" && pick.p!=="A") rows.push(row("start","K","Kurzversion","ca. "+PROGS.K.min+" Min."+(isDone(key,"K")?" · geschafft":"")));
  if(pick.p!=="R" && !we0) rows.push(row("start","R","Ruhetag-Einheit","ca. "+PROGS.R.min+" Min."+(isDone(key,"R")?" · geschafft":"")));
  if(pick.kind!=="wod") rows.push(row("gotab","wod","Zum WOD","Warm-up"+(isDone(key,"W")?" (geschafft)":"")+" und Cool-down"+(isDone(key,"C")?" (geschafft)":"")));
  rows.push(row("start","S","Kraft in der Dehnung","RDL in der Box"+(rdl.wt ? ", "+kg(rdl.wt) : "")+", ca. "+PROGS.S.min+" Min. · "+strengthWeek()+" von "+SGOAL+" diese Woche"+(rdlHint() ? "<br>"+rdlHint() : "")));
  if(pick.p!=="P") rows.push(row("goplan","prog", prog && PLAN[prog.id] ? PLAN[prog.id].n : "6-Wochen-Programme", prog && PLAN[prog.id] ? "Einheit "+Math.min(PSESS,prog.sessions.length+1)+" von "+PSESS+(progDoneToday()?" · heute geschafft":"") : "20 Programme für einzelne Bereiche"));
  return '<details class="ex more"'+op("more")+'><summary><span><h3>Mehr</h3><span class="muted small">'+rows.length+' weitere Routinen und Programme</span></span></summary><div class="body mlist">'+rows.join('')+'</div></details>';
}
/* ---------- 5.4.1: Tagesplan „Dein Tag“ unter der Empfehlung ---------- */
/* Zeilen: k = Kürzel, t = Titel, m = Hinweis, ok = geschafft, opt = freiwillig, a/v = Aktion (ohne a: nur Info) */
function dayPlan(){
  var key = dayKey(), we = isWeekend(new Date()), rows = [];
  if(we){ rows.push({k:"R", t:"Ruhetag-Einheit", m:isDone(key,"R")?"geschafft":"freiwillig, ca. "+PROGS.R.min+" Min.", ok:isDone(key,"R"), a:"start", v:"R"}); }
  else { var mA = isDone(key,"A"), mK = isDone(key,"K"); rows.push({k:"A", t:"Morgenroutine", m:mA?"geschafft":mK?"Kurzversion geschafft":new Date().getHours()<MORNING_END?"ca. "+PROGS.A.min+" Min., Kurzversion "+PROGS.K.min+" Min.":"noch offen, nachholen", ok:mA||mK, a:"start", v:"A"}); }
  if(prog && PLAN[prog.id] && (progDue() || progDoneToday())){ var pd = progDoneToday(); if(!pd){ PROGS.P = progSession(); } rows.push({k:"P", t:PLAN[prog.id].n, m:pd?"geschafft":"Programm, Einheit "+(prog.sessions.length+1)+" von "+PSESS, ok:pd, a:pd?"goplan":"start", v:pd?"prog":"P"}); }
  if(isTrainDay()){
    var ts = todaySkill(), xt = xToday(), ex = train.ovr[key]==="extra", tx = !ex || !!train.xt[key], now = new Date(), m = now.getHours()*60+now.getMinutes();
    var st = skStage(ts.id), sOk = skDoneToday(ts.id);
    rows.push({k:"X", t:skUnit(ts.id), h:sOk?"":swapHint(ts), m:sOk?"geschafft":st==null?"Startstufe wählen":st>=6?"Leiter geschafft":"ca. "+skillProg(ts.id).min+" Min., Stufe "+(st+1)+" von 6", ok:sOk, a:"goskill", v:ts.id});
    rows.push({k:"Z", t:"Zusatz "+xt.b, m:xDoneToday()?"geschafft":"freiwillig, nach dem Skill", ok:xDoneToday(), opt:true, a:"xgo", v:xt.b});
    rows.push({k:"W", t:"Warm-up zum WOD", m:isDone(key,"W")?"geschafft":"vor der CrossFit-Stunde, "+wodMinOf("w")+" Min.", ok:isDone(key,"W"), a:"gowod", v:"w"});
    rows.push({k:"T", t:"CrossFit-Stunde", m:(tx?timeTxt():"ohne Uhrzeit")+(ex?", heute zusätzlich · Uhrzeit ändern":""), ok:isDone(key,"C") || (tx && m >= trainMin()+TRAIN_LEN), a:ex?"trainextra":"", v:"1"});
    rows.push({k:"C", t:"Cool-down", m:isDone(key,"C")?"geschafft":"nach der CrossFit-Stunde, "+wodMinOf("c")+" Min.", ok:isDone(key,"C"), a:"gowod", v:"c"});
  }
  return rows;
}
/* Welche Zeile ist gerade dran: das, was oben empfohlen wird */
function dayNow(pick, ph){
  if(ph==="pre") return skDoneToday() || skStage(todaySkill().id)>=6 ? "W" : "X";
  if(ph==="post" || pick.kind==="cool") return "C";
  return pick.p==="A" || pick.p==="R" || pick.p==="P" ? pick.p : "";
}
function dayPlanCard(pick, ph){
  var rows = dayPlan(), canX = !isTrainDay() && !trainOffToday(); if(rows.length<2 && !canX) return "";
  var cur = dayNow(pick, ph);
  var h = '<div class="card dplan"><div class="row between"><h3>Dein Tag</h3></div>';
  rows.forEach(function(r){
    var isNow = !r.ok && r.k===cur, ic = r.ok ? '<span class="dpi ok" aria-hidden="true">✓</span>' : isNow ? '<span class="dpi now" aria-hidden="true"></span>' : '<span class="dpi" aria-hidden="true"></span>';
    var sr = r.ok ? 'geschafft' : isNow ? 'jetzt dran' : r.opt ? 'freiwillig' : 'offen';
    var inner = ic+'<span class="mt"><b>'+esc(r.t)+'</b>'+(isNow?' <span class="tag">jetzt</span>':'')+'<br><span class="small muted">'+esc(r.m)+'</span>'+(r.h?'<span class="small dph">'+r.h+'</span>':'')+'</span>';
    if(r.a){ var attr = r.a==="start" ? 'data-p="'+r.v+'"' : 'data-v="'+r.v+'"'; h += '<button class="dprow'+(r.ok?' done':'')+'" data-act="'+r.a+'" '+attr+' aria-label="'+esc(r.t+', '+sr)+'">'+inner+'<span class="chev" aria-hidden="true">›</span></button>'; }
    else { h += '<div class="dprow info'+(r.ok?' done':'')+'">'+inner+'</div>'; }
    if(isNow && ph){ h += nowBtn(r.k); } /* ab 5.10: rund um die CrossFit-Stunde startet man direkt hier */
  });
  if(isTrainDay() && rpeDue(dayKey())){ h += rpeBox(dayKey()); } /* ab 5.13, unter dem Startknopf des Cool-downs */
  if(xtOpen && (canX || train.ovr[dayKey()]==="extra")){ h += extraForm(); }
  else if(canX){ h += '<button class="dprow" data-act="trainextra" data-v="1"><span class="dpi add" aria-hidden="true">+</span><span class="mt"><b>Zusätzliche CrossFit-Stunde</b><br><span class="small muted">mit Uhrzeit eintragen</span></span><span class="chev" aria-hidden="true">›</span></button>'; }
  return h + '</div>';
}
function bigCard(p,eyebrow,title){
  var P = PROGS[p], ok = isDone(dayKey(),p), st = streakNow(), todayOk = anyDone(dayKey()), wkend = isWeekend(new Date());
  var h = '<div class="card hero">'+(p==="A" && !ok && anchorTxt() && new Date().getHours() < MORNING_END ? '<p class="anchor">'+esc(anchorTxt())+'</p>' : '')+'<div class="row between topal nw"><div><p class="eyebrow m0">'+esc(eyebrow)+'</p><h2 class="m2-0">'+esc(title)+'</h2><p class="muted small m2-0">'+(ok?'<span class="tag ok">Geschafft</span> ':'')+'ca. '+P.min+' Min. · '+P.items.length+' Übungen</p></div>'+(p==="P"?placeChip(p):'')+'</div>';
  if(pausedOn(dayKey())){ h += '<p class="small muted m10-0">Streak-Pause bis '+esc(fmt(pauseEnd(dayKey())))+'. Heute ist alles freiwillig.</p>'; }
  else if(!todayOk && !wkend && st>0){ var sh = streakInfo().shields; h += '<p class="small warnline">'+(sh ? 'Heute noch offen. Ohne Routine kostet es einen Streak-Schutz.' : 'Heute noch offen. Ohne Routine ist die Streak morgen weg.')+'</p>'; }
  if(p==="A"){ var kOk = isDone(dayKey(),"K"); h += '<div class="two mk mt12"><button class="primary big-btn stk" data-act="start" data-p="A">'+(ok?'Nochmal starten':'Starten')+'<span class="small">ca. '+P.min+' Min.</span></button><button class="big-btn stk" data-act="start" data-p="K">Kurzversion<span class="small">'+(kOk?'geschafft':'Wenig Zeit? ca. '+PROGS.K.min+' Min.')+'</span></button></div>'+(!wkend ? habitLine() : ''); }
  else h += '<button class="primary big-btn mt12" data-act="start" data-p="'+p+'">'+(ok?'Nochmal starten':'Starten')+'</button>';
  h += '<details class="peek m8-0"'+op("peek"+p)+'><summary>Übungen ansehen</summary>'+itemList(P,p)+'</details>';
  return h + '</div>';
}

/* ---------- Zuhause ohne Gym-Ausrüstung ---------- */
var placeOv = store.get("mob.place",{});
/* ab 5.4.2: Morgenroutine, Kurzversion und Ruhetag immer zuhause, Warm-up und Cool-down immer in der Box. Der Schalter gilt nur noch für Programme. */
function placeOf(p){ if(p==="A" || p==="K" || p==="R") return "home"; if(p==="W") return "box"; return placeOv.all || placeOv.A || "home"; }
var HOUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>';
var DUMB = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/></svg>';
function placeChip(p){
  var cur = placeOf(), k = "all", nx = cur==="home" ? "box" : "home", nm = {home:"Zuhause", box:"Box"};
  return '<button class="chip placechip" data-act="place" data-p="'+k+'" data-v="'+nx+'" aria-label="Ort: '+nm[cur]+'. Antippen für '+nm[nx]+'">'+(cur==="home"?HOUSE:DUMB)+'<span>'+nm[cur]+'</span><span class="swap" aria-hidden="true">⇄</span></button>';
}
function placeToggle(p){ return '<div class="row gap8"><span class="muted small">Ort</span>'+placeChip(p)+'</div>'; }

/* ---------- Neue Übungen (Version 3.2) ---------- */
if(!store.get("mob.lv5",false)){ for(var lk5 in lvlOv){ if([0,1,2].indexOf(lvlOv[lk5])>=0){ lvlOv[lk5] = lvlOv[lk5]+1; } } store.set("mob.lvl",lvlOv); store.set("mob.lv5",true); }

/* ---------- 4.2: Kraft in der Dehnung, Streak-Pause, Fortsetzen, Bewegungsfiguren ---------- */
/* ab 5.14: Steht im heutigen WOD schon viel für die hintere Kette (HINGE = Profile), rät die App beim RDL zu einem anderen Tag. Nur ein Hinweis */
var HINGE = {DL:1, SUMO:1, GOOD:1, KBS:1, GHDB:1, TIRE:1, SBCL:1};
function rdlHint(){
  if(wod.date!==dayKey() || isDone(dayKey(),"S")) return "";
  var n = wod.mv.filter(function(id){ return MV[id] && HINGE[MV[id].p]; }).map(function(id){ return MV[id].n; });
  if(!n.length) return "";
  var nd = nextTrainDay(), inWk = nd && weekDays(0).indexOf(dayKey(nd))>=0;
  return 'Im WOD '+(n.length>1?'sind':'ist')+' heute schon '+esc(n.slice(0,2).join(" und "))+'. Das belastet die hintere Kette stark. '+(inWk ? 'Mach den RDL lieber am '+DAYS[nd.getDay()]+'.' : 'Lass den RDL heute lieber weg oder nimm deutlich weniger Gewicht.');
}
function rdlHintHtml(){ var t = strengthDue() ? rdlHint() : ""; return t ? '<p class="small muted m0">'+t+'</p>' : ''; }
var SGOAL = 2, SSETS = 4, SREST = 120, SSTEP = 2.5;
/* mob.rdl (ab 5.5): {wt: Gewicht in kg für das nächste Mal, log:[{date, wt, ok}]}, nur vom Nutzer eingegeben, bleibt auf dem Gerät und in der Sicherung */
var rdl = store.get("mob.rdl",null) || {};
if(!(typeof rdl.wt==="number" && rdl.wt>0)) rdl.wt = null;
if(!Array.isArray(rdl.log)) rdl.log = [];
function saveRdl(){ store.set("mob.rdl",rdl); }
/* Aufwärmsatz: etwa 80 %, auf 2,5 kg gerundet, nicht leichter als die leere Stange (20 kg) */
function rdlWarm(w){ return Math.max(Math.min(20,w), Math.round(w*0.8/2.5)*2.5); }
function parseKg(t){ var v = parseFloat(String(t).replace(",",".")); return v>0 && v<400 ? Math.round(v*100)/100 : null; }
function buildStrength(){
  var w = rdl.wt, lv = levelOf("rdl",weakness()), steps = [{l:"Aufwärmsatz · 5 Wdh."+(w ? " · "+kg(rdlWarm(w)) : " · leichter"), s:20, set:0}], secs = 30;
  for(var i=1;i<=SSETS;i++){ var rs = i>1 ? SREST : 60; steps.push({l:"Satz "+i+" von "+SSETS+" · 8 Wdh."+(w ? " · "+kg(w) : ""), s:32, set:i, rest:rs}); secs += 32 + rs; }
  return {name:"Kraft in der Dehnung", when:"In der Box", min:Math.round(secs/60), home:false, kg:w, items:[{ex:"rdl", lv:lv, dose:SSETS+" × 8 Wdh.", steps:steps, why:"Hintere Kette · 3 Sek. runter, 1 Sek. hoch"}]};
}
/* Vor dem Start: Gewicht zeigen und ändern */
function rdlPreHtml(){
  var P = PROGS.S, w = g.w, l = rdl.log[rdl.log.length-1], lv = P.items[0].lv;
  var h = '<div class="wrap"><div class="row between nw"><span class="muted small">'+esc(P.name)+' · ca. '+P.min+' Min.</span><button class="small ghost" data-act="close">Beenden</button></div><div class="grow center"><h1 class="gname">RDL mit Langhantel</h1><p class="muted glabel">'+SSETS+' × 8 langsam, 2 Min. Pause</p>';
  h += '<p class="m14-6"><label for="rdlw"><b>Gewicht heute, mit Stange</b></label></p><div class="cnt"><button data-act="rdlstep" data-v="-1" aria-label="2,5 kg weniger"'+(w && w>SSTEP?'':' disabled')+'>−</button><span class="kgin"><input type="text" inputmode="decimal" id="rdlw" value="'+(w?String(w).replace(".",","):'')+'" placeholder="–" autocomplete="off"><span>kg</span></span><button data-act="rdlstep" data-v="1" aria-label="2,5 kg mehr">+</button></div>';
  h += '<p class="small mt12" id="rdlwarm">'+rdlWarmTxt(w)+'</p>';
  h += '<p class="small muted mt10">'+(l && l.wt ? 'Letztes Mal ('+esc(fmt(l.date))+'): '+kg(l.wt)+(l.ok===true?', alle sauber':l.ok===false?', nicht alle sauber':'') : LVN[lv]+': '+esc(LV.rdl[lv]))+'</p>'+(rdlHint() ? '<div class="note tl">'+rdlHint()+'</div>' : '');
  return h + '</div><button class="primary big-btn" data-act="rdlgo">Starten</button></div>';
}
function rdlWarmTxt(w){ return w ? 'Aufwärmsatz: 5 Wdh. mit <b>'+kg(rdlWarm(w))+'</b>, danach auf '+kg(w)+' laden.' : 'Trag dein Gewicht ein, dann merkt es sich die App. Ohne Angabe geht es auch.'; }
/* Nach dem letzten Satz: sauber? Bei Ja Vorschlag +2,5 kg */
function rdlAskHtml(){
  var w = PROGS.S.kg, nw = w + SSTEP;
  if(g.rq===1) return '<div class="wrap"><div class="grow center"><h1>Alle 4 × 8 sauber?</h1><p class="muted mt8">'+kg(w)+'. Sauber heißt: Rücken gerade, 3 Sek. runter, und mindestens 2 weitere Wiederholungen wären noch gegangen.</p></div><div class="herobtns"><button class="primary big-btn" data-act="rdlok" data-v="1">Ja, alle sauber</button><button class="big-btn" data-act="rdlok" data-v="0">Nein</button></div></div>';
  return '<div class="wrap"><div class="grow center"><h1>Nächstes Mal '+kg(nw)+'?</h1><p class="muted mt8">Alles war sauber, also sind 2,5 kg mehr dran. Du kannst auch noch dabei bleiben.</p></div><div class="herobtns"><button class="primary big-btn" data-act="rdlup" data-v="1">Auf '+kg(nw)+' erhöhen</button><button class="big-btn" data-act="rdlup" data-v="0">Bei '+kg(w)+' bleiben</button></div></div>';
}
function strengthWeek(){ return weekDays(0).filter(function(k){ return isDone(k,"S"); }).length; }
function strengthDue(){ return strengthWeek()<SGOAL && !isDone(dayKey(),"S"); }

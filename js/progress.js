/* js/progress.js – Dranbleiben: Streak, Wochenziel, Streak-Schutz und -Pause, Abzeichen, Lob, Diagramme. Die ersten Abzeichen werden beim allerersten Start gezählt, bevor BADGES.push die späteren ergänzt: Reihenfolge nicht ändern. */

/* ---------- Dranbleiben: Streak, Wochenziel, Abzeichen ---------- */
var goal = store.get("mob.goal",5);
var seenBadges = store.get("mob.badges",null);
function anyDone(k){ var d = done[k]; if(!d) return false; for(var p in d){ if(d[p]) return true; } return false; }
function keyToDate(k){ return new Date(k+"T12:00:00"); }
function isWeekend(d){ var w = d.getDay(); return w===0 || w===6; }
function weekKeyOf(d){ var m = new Date(d); m.setDate(d.getDate()-((d.getDay()+6)%7)); return dayKey(m); }
var pauses = store.get("mob.pause",[]);
function pausedOn(k){ return pauses.some(function(x){ return x.from<=k && k<=x.to; }); }
function pauseEnd(k){ var e = null; pauses.forEach(function(x){ if(x.from<=k && k<=x.to && (!e || x.to>e)) e = x.to; }); return e; }
var _si = null, _siKey = "";
function streakInfo(){
  var keys = allDoneKeys(), today = dayKey(), sig = today+"|"+goal+"|"+keys.join(",")+"|"+JSON.stringify(pauses);
  if(_si && _siKey===sig) return _si;
  var r = {cur:0, best:0, shields:0, used:[]};
  if(keys.length){
    var d = keyToDate(keys[0]), run = 0, sh = 0, wk = {}, guard = 0;
    while(guard++ < 6000){
      var k = dayKey(d);
      if(anyDone(k)){ run++; var wkey = weekKeyOf(d); wk[wkey] = (wk[wkey]||0)+1; if(wk[wkey]===goal){ sh = Math.min(2, sh+1); } }
      else if(!isWeekend(d) && k!==today && !pausedOn(k)){ if(run>0 && sh>0){ sh--; r.used.push(k); } else { run = 0; } }
      if(run>r.best) r.best = run;
      if(k>=today) break;
      d.setDate(d.getDate()+1);
    }
    r.cur = run; r.shields = sh;
  }
  _si = r; _siKey = sig; return r;
}
function streakNow(){ return streakInfo().cur; }
function allDoneKeys(){ return Object.keys(done).filter(anyDone).sort(); }
function bestStreak(){ return streakInfo().best; }
function weekDays(offset){
  var now = new Date(), wd = now.getDay(), mon = new Date(now); mon.setDate(now.getDate() - ((wd+6)%7) - 7*(offset||0));
  var out = []; for(var i=0;i<7;i++){ var d = new Date(mon); d.setDate(mon.getDate()+i); out.push(dayKey(d)); } return out;
}
function weekCount(offset){ return weekDays(offset).filter(anyDone).length; }
function goalWeeksInRow(){
  var n = 0; for(var o=1;o<520;o++){ if(weekCount(o)>=goal){ n++; } else if(!weekDays(o).some(pausedOn)) break; }
  if(weekCount(0)>=goal) n++;
  return n;
}
function goalWeeksTotal(){
  var keys = allDoneKeys(); if(!keys.length) return 0;
  var first = keyToDate(keys[0]), n = 0;
  for(var o=0;o<520;o++){ var wk = weekDays(o); if(keyToDate(wk[6]) < first) break; if(wk.filter(anyDone).length>=goal) n++; }
  return n;
}
function totalRoutines(){ var n = 0; for(var k in done){ for(var p in done[k]){ if(done[k][p]) n++; } } return n; }
function sortedTests(){ return tests.slice().sort(function(a,b){ return a.date<b.date?-1:(a.date>b.date?1:a.id-b.id); }); }
function improvements(a,b){
  var out = []; if(!a||!b) return out;
  TESTS.forEach(function(t){ var x = a.scores[t.id], y = b.scores[t.id]; if(x!=null && y!=null && y>x){ out.push(t.name+": "+RAMP[x]+" → "+RAMP[y]); } });
  return out;
}
function anyImprovementEver(){ var s = sortedTests(); for(var i=1;i<s.length;i++){ for(var j=i-1;j>=0;j--){ if((keyToDate(s[i].date)-keyToDate(s[j].date))/86400000>=21){ if(improvements(s[j],s[i]).length) return true; break; } } } return false; }
function latestFull(){ var s = sortedTests(); for(var i=s.length-1;i>=0;i--){ if(TESTS.every(function(t){ return s[i].scores[t.id]!=null; })) return s[i]; } return null; }
function noRed(){ var t = latestFull(); return !!t && TESTS.every(function(x){ return t.scores[x.id]>0; }); }
function allGreen(){ var t = latestFull(); return !!t && TESTS.every(function(x){ return t.scores[x.id]>=3; }); }
function usedW(){ for(var k in done){ if(done[k].W || done[k].C) return true; } return false; }
var BADGES = [
  {id:"first", n:"Erster Schritt", d:"Erste Routine geschafft", ok:function(){ return totalRoutines()>=1; }},
  {id:"wod", n:"Gut vorbereitet", d:"Erstes Warm-up oder Cool-down zum WOD", ok:usedW},
  {id:"s5", n:"Eine volle Woche", d:"Streak von 5 Tagen", ok:function(){ return bestStreak()>=5; }},
  {id:"s10", n:"Zwei Wochen am Stück", d:"Streak von 10 Tagen", ok:function(){ return bestStreak()>=10; }},
  {id:"s20", n:"Ein Monat", d:"Streak von 20 Tagen", ok:function(){ return bestStreak()>=20; }},
  {id:"s40", n:"Gewohnheit", d:"Streak von 40 Tagen", ok:function(){ return bestStreak()>=40; }},
  {id:"g1", n:"Ziel erreicht", d:"Wochenziel zum ersten Mal geschafft", ok:function(){ return goalWeeksTotal()>=1; }},
  {id:"g4", n:"Vier Wochen stark", d:"Wochenziel 4 Wochen in Folge", ok:function(){ return goalWeeksInRow()>=4; }},
  {id:"r25", n:"25 Routinen", d:"25 Routinen insgesamt", ok:function(){ return totalRoutines()>=25; }},
  {id:"r50", n:"50 Routinen", d:"50 Routinen insgesamt", ok:function(){ return totalRoutines()>=50; }},
  {id:"r100", n:"100 Routinen", d:"100 Routinen insgesamt", ok:function(){ return totalRoutines()>=100; }},
  {id:"t1", n:"Standort bestimmt", d:"Ersten Selbsttest gespeichert", ok:function(){ return tests.length>=1; }},
  {id:"imp", n:"Spürbar besser", d:"Ein Bereich hat sich im Selbsttest verbessert", ok:anyImprovementEver},
  {id:"nored", n:"Raus aus dem Keller", d:"Kompletter Selbsttest ohne Stufe 1", ok:noRed},
  {id:"green", n:"Alles im grünen Bereich", d:"Kompletter Selbsttest nur mit Stufe 4 oder 5", ok:allGreen},
  {id:"prog1", n:"Durchgezogen", d:"Ein 6-Wochen-Programm abgeschlossen", ok:function(){ return typeof progHist!=="undefined" && progHist.length>=1; }}
];
function earnedIds(){ return BADGES.filter(function(b){ try{ return b.ok(); }catch(e){ return false; } }).map(function(b){ return b.id; }); }
if(seenBadges===null){ seenBadges = earnedIds(); store.set("mob.badges",seenBadges); }
function newBadges(){
  var e = earnedIds(), fresh = e.filter(function(id){ return seenBadges.indexOf(id)<0; });
  if(fresh.length){ seenBadges = seenBadges.concat(fresh); store.set("mob.badges",seenBadges); }
  return BADGES.filter(function(b){ return fresh.indexOf(b.id)>=0; });
}
function daysSinceTest(){ var s = sortedTests(); if(!s.length) return null; return Math.round((keyToDate(dayKey()) - keyToDate(s[s.length-1].date))/86400000); }
var FLAME = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>';
function motivationCard(){
  var st = streakNow(), best = bestStreak(), key = dayKey(), wk = weekDays(0), cnt = weekCount(0), pct = Math.min(100, Math.round(cnt/goal*100));
  var todayOk = anyDone(key), wkend = isWeekend(new Date());
  var html = '<div class="card"><div class="row between" style="align-items:flex-start"><div class="row" style="gap:8px"><span class="flame'+(st?' on':'')+'">'+FLAME+'</span><div><div class="score">'+st+'<span class="muted" style="font-size:20px"> '+(st===1?'Tag':'Tage')+'</span></div><span class="muted small">Streak · Rekord '+best+'</span></div></div>';
  html += '<span class="tag'+(todayOk?' ok':'')+'">'+(todayOk?'Heute geschafft':(pausedOn(key)?'Pause: freiwillig':wkend?'Wochenende: freiwillig':'Heute noch offen'))+'</span></div>';
  if(!todayOk && !wkend && st>0 && !pausedOn(key)){ html += '<p class="small" style="margin:8px 0 0">'+(streakInfo().shields?'Mach heute eine Routine, sonst kostet es morgen einen Streak-Schutz. Die Kurzversion reicht.':'Mach heute eine Routine, sonst ist die Streak morgen weg. Die Kurzversion reicht.')+'</p>'; }
  html += '<div class="row between" style="margin-top:14px"><h3>Wochenziel</h3><b>'+cnt+' von '+goal+' Tagen</b></div>';
  html += '<div class="bar" style="margin-top:8px" role="progressbar" aria-valuemin="0" aria-valuemax="'+goal+'" aria-valuenow="'+cnt+'"><i style="width:'+pct+'%'+(cnt>=goal?';background:var(--good)':'')+'"></i></div>';
  var names = ["Mo","Di","Mi","Do","Fr","Sa","So"], strip = "";
  wk.forEach(function(k,i){ var ok = anyDone(k); var us = streakInfo().used.indexOf(k)>=0; strip += '<div class="day'+(ok?" done":"")+(us?" shd":"")+(!ok&&pausedOn(k)?" pz":"")+(k===key?" today":"")+(i>4?" we":"")+'"><b>'+names[i]+'</b><div class="dot" role="img" aria-label="'+names[i]+(ok?", erledigt":us?", durch Streak-Schutz gerettet":pausedOn(k)?", Pause":", offen")+'"></div></div>'; });
  html += '<div class="week w7" style="margin-top:12px">'+strip+'</div>';
  if(cnt>=goal){ html += '<p class="small" style="margin:10px 0 0;color:var(--good);font-weight:600">Wochenziel geschafft.</p>'; }
  var shn = streakInfo().shields;
  html += '<div class="shieldrow"><span class="shi">'+SHIELD+'</span><div><b>'+(shn===1?'1 Streak-Schutz':shn+' Streak-Schutz')+'</b><span class="small muted">Jedes erreichte Wochenziel bringt einen Schutz, höchstens 2. Er rettet die Streak an einem verpassten Werktag.</span></div></div></div>';
  return html;
}
function testDueCard(){
  var ds = daysSinceTest();
  if(ds!==null && ds<28) return "";
  return '<button class="banner" data-act="gotest"><span class="bic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span><span class="bt"><b>'+(ds===null?'Ersten Selbsttest machen':'Selbsttest ist fällig')+'</b><span class="small muted">'+(ds===null?'Legt deine 2 Schwerpunkte und die Stufen fest':'Letzter Test vor '+ds+' Tagen')+'</span></span><span class="chev" aria-hidden="true">›</span></button>';
}

/* ---------- Diagramme ---------- */
function lineChart(list){
  var n = list.length, W = 320, H = 170, pl = 34, pr = 18, pt = 16, pb = 28;
  var iw = W-pl-pr, ih = H-pt-pb;
  function X(i){ return n===1 ? pl+iw/2 : pl + iw*i/(n-1); }
  function Y(v){ return pt + ih*(100-v)/100; }
  var s = '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Ergebnis der Selbsttests von '+pctOf(list[0])+' auf '+pctOf(list[n-1])+' Prozent">';
  [0,25,50,75,100].forEach(function(v){ s += '<line class="grid" x1="'+pl+'" y1="'+Y(v)+'" x2="'+(W-pr)+'" y2="'+Y(v)+'"/><text x="'+(pl-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>'; });
  if(n>1){ s += '<polyline class="ln" points="'+list.map(function(r,i){ return X(i)+","+Y(pctOf(r)); }).join(" ")+'"/>'; }
  list.forEach(function(r,i){
    s += '<circle class="pt" cx="'+X(i)+'" cy="'+Y(pctOf(r))+'" r="'+(i===n-1?6:4.5)+'"><title>'+esc(fmt(r.date))+': '+pctOf(r)+' %</title></circle>';
    if(n<=6 || i===0 || i===n-1){ s += '<text x="'+X(i)+'" y="'+(H-8)+'" text-anchor="middle">'+short(r.date)+'</text>'; }
  });
  s += '<text class="endv" x="'+X(n-1)+'" y="'+(Y(pctOf(list[n-1]))-12)+'" text-anchor="'+(n===1?"middle":"end")+'">'+pctOf(list[n-1])+' %</text>';
  return s + '</svg>';
}
function heatTable(list){
  var h = '<div class="scroll"><table class="heat"><thead><tr><th class="rl"></th>';
  list.forEach(function(r){ h += '<th>'+short(r.date)+'</th>'; });
  h += '</tr></thead><tbody>';
  TESTS.forEach(function(t){
    h += '<tr><th class="rl" scope="row">'+esc(t.name)+'</th>';
    list.forEach(function(r){
      var v = r.scores[t.id]; if(v==null){ h += '<td class="na" title="Damals noch nicht getestet">–</td>'; return; }
      var sd = r.sides && r.sides[t.id], asym = sd && sd.l!==sd.r;
      h += '<td class="s'+v+'" title="'+esc(t.name+": "+RAMP[v]+(asym?" (links "+RAMP[sd.l]+", rechts "+RAMP[sd.r]+")":""))+'">'+(v+1)+(asym?'*':'')+'</td>';
    });
    h += '</tr>';
  });
  return h + '</tbody></table></div><p class="muted small" style="margin:6px 0 0">Zahl = Stufe von 1 bis 5. * = Seiten unterschiedlich, die schlechtere zählt. – = damals noch nicht getestet.</p>';
}

/* ---------- Lob nach jeder Routine und mehr Abzeichen ---------- */
var stats = store.get("mob.stats",{early:0, late:0, eyes:0, pails:0, secs:0, cool:0, warm:0, ruhe:0, chk:0});
function recordStats(){
  var hr = new Date().getHours(), secs = g.flat.reduce(function(a,x){ return a + (x.s||0); }, 0);
  stats.secs += secs; if(hr<8) stats.early++; if(hr>=21) stats.late++;
  if(eyesOn()) stats.eyes++;
  if(g.flat.some(function(x){ return hasPails(x); })) stats.pails++;
  if(g.key==="C") stats.cool++; else if(g.key==="W") stats.warm++;
  if(g.p==="R") stats.ruhe++;
  if(todayCheck().length) stats.chk++;
  store.set("mob.stats",stats);
  return {secs:secs, hr:hr};
}
function maxPerDay(){ var m = 0; for(var k in done){ var n = 0; for(var p in done[k]){ if(done[k][p]) n++; } if(n>m) m = n; } return m; }
function fullWeekEver(need){ var keys = allDoneKeys(); if(!keys.length) return false; var first = keyToDate(keys[0]); for(var o=0;o<520;o++){ var wk = weekDays(o); if(keyToDate(wk[6]) < first) break; if(need(wk)) return true; } return false; }
BADGES.push(
  {id:"early1", n:"Frühaufsteher", d:"Eine Routine vor 8 Uhr", ok:function(){ return stats.early>=1; }},
  {id:"early10", n:"Morgenmensch", d:"10 Routinen vor 8 Uhr", ok:function(){ return stats.early>=10; }},
  {id:"late1", n:"Nachteule", d:"Eine Routine nach 21 Uhr", ok:function(){ return stats.late>=1; }},
  {id:"double", n:"Doppelt hält besser", d:"2 Routinen an einem Tag", ok:function(){ return maxPerDay()>=2; }},
  {id:"weekend", n:"Wochenend-Held", d:"Samstag und Sonntag derselben Woche", ok:function(){ return fullWeekEver(function(w){ return anyDone(w[5]) && anyDone(w[6]); }); }},
  {id:"week7", n:"Volle Woche", d:"An allen 7 Tagen einer Woche", ok:function(){ return fullWeekEver(function(w){ return w.every(anyDone); }); }},
  {id:"s60", n:"Drei Monate", d:"Streak von 60 Tagen", ok:function(){ return bestStreak()>=60; }},
  {id:"s100", n:"Hundert", d:"Streak von 100 Tagen", ok:function(){ return bestStreak()>=100; }},
  {id:"r250", n:"250 Routinen", d:"250 Routinen insgesamt", ok:function(){ return totalRoutines()>=250; }},
  {id:"m60", n:"Erste Stunde", d:"60 Minuten Mobility insgesamt", ok:function(){ return stats.secs>=3600; }},
  {id:"m300", n:"Fünf Stunden", d:"300 Minuten Mobility insgesamt", ok:function(){ return stats.secs>=18000; }},
  {id:"m1000", n:"Tausend Minuten", d:"1.000 Minuten Mobility insgesamt", ok:function(){ return stats.secs>=60000; }},
  {id:"cool10", n:"Cool-down-Profi", d:"10 Cool-downs nach dem WOD", ok:function(){ return stats.cool>=10; }},
  {id:"warm10", n:"Immer warm", d:"10 Warm-ups vor dem WOD", ok:function(){ return stats.warm>=10; }},
  {id:"ruhe5", n:"Ruhetag-Genießer", d:"5 Ruhetag-Einheiten", ok:function(){ return stats.ruhe>=5; }},
  {id:"pails1", n:"Volle Spannung", d:"Erste Routine mit Anspannen in der Endposition", ok:function(){ return stats.pails>=1; }},
  {id:"eyes1", n:"Blind vertraut", d:"Eine Routine ohne Hinschauen", ok:function(){ return stats.eyes>=1; }},
  {id:"chk1", n:"Gut hingehört", d:"Eine Routine nach dem Check-in", ok:function(){ return stats.chk>=1; }},
  {id:"prog3", n:"Programm-Sammler", d:"3 Programme abgeschlossen", ok:function(){ return progHist.length>=3; }}
);
var HEADS = ["Stark!","Geschafft!","Sauber!","Richtig gut!","Klasse!","Bärenstark!","Top!"];
var PRAISE = ["Deine Hüften sagen danke.","Jede Minute zählt, und du hast sie genutzt.","So baut man Beweglichkeit auf: Tag für Tag.","Konsequent. Genau so geht's.","Wieder ein Baustein für tiefere Squats und stabilere Overheads.","Dein Körper merkt sich das. Stark gemacht.","Das war ein echter Pluspunkt für deine Beweglichkeit.","Disziplin schlägt Motivation, und du hast beides gezeigt."];
var STREAKMS = [5,10,20,40,60,100];
function praiseFor(info, st, cw, wasGoal, gotShield){
  var pick = function(a){ return a[Math.floor(Math.random()*a.length)]; };
  if(totalRoutines()===1) return ["Der erste Schritt!","Deine erste Routine. Der wichtigste Schritt ist gemacht."];
  if(STREAKMS.indexOf(st)>=0) return ["Meilenstein!", st+" Tage am Stück. Das ist keine Phase mehr, das ist eine Gewohnheit."];
  if(cw===goal && !wasGoal) return ["Wochenziel erreicht!","Alles, was diese Woche noch kommt, ist Bonus."+(gotShield?" Dazu gibt es einen Streak-Schutz für den Notfall.":"")];
  if(info.hr<8) return [pick(HEADS),"Noch vor 8 Uhr erledigt. Der Tag kann kommen."];
  if(isWeekend(new Date())) return [pick(HEADS),"Auch am Wochenende drangeblieben. Respekt."];
  if(g.flat.some(function(x){ return hasPails(x); })) return [pick(HEADS),"Mit Anspannen in der Endposition. Das ist die Königsklasse."];
  return [pick(HEADS), pick(PRAISE)];
}
function nextStreakGoal(st){ var b = BADGES.filter(function(x){ return /^s\d+$/.test(x.id); }).map(function(x){ return {n:+x.id.slice(1), name:x.n}; }).filter(function(x){ return x.n>st; }).sort(function(a,b){ return a.n-b.n; })[0]; return b ? {left:b.n-st, name:b.name} : null; }
function cheer(){
  try{ if(navigator.vibrate) navigator.vibrate([40,40,40,40,120]); }catch(e){}
  try{ beep(660,0.12); setTimeout(function(){ beep(880,0.12); }, 140); setTimeout(function(){ beep(1175,0.25); }, 280); }catch(e){}
}
function confettiHtml(){
  var cols = ["#1F4E79","#7FB0E0","#F2B134","#E0605A","#4CAF7A","#9B6BD3"], h = '<div class="confetti" aria-hidden="true">';
  for(var i=0;i<36;i++){ h += '<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+cols[i%cols.length]+';animation-delay:'+(Math.random()*0.6).toFixed(2)+'s;animation-duration:'+(2.2+Math.random()*1.4).toFixed(2)+'s;transform:rotate('+Math.round(Math.random()*180)+'deg)"></i>'; }
  return h + '</div>';
}
function tomorrowHtml(){
  var t = new Date(); t.setDate(t.getDate()+1);
  var txt = isWeekend(t) ? 'Ruhetag-Einheit, freiwillig' : 'Morgenroutine'+(PROGS.A && PROGS.A.min ? ', ca. '+PROGS.A.min+' Min.' : '');
  return '<div class="tmrw"><span class="small muted">Morgen, '+DAYS[t.getDay()]+'</span><b>'+esc(txt)+'</b></div>';
}
function celebrateHtml(P){
  var c = g.cele, st = streakNow(), cw = weekCount(0), nx = nextStreakGoal(st);
  var h = confettiHtml()+'<div class="wrap cele"><div class="grow center">';
  h += '<div class="medal" aria-hidden="true"><svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>';
  h += '<h1 class="ch">'+esc(c.head)+'</h1><p class="cp">'+esc(c.text)+'</p>';
  h += '<div class="cstats"><div><b>'+Math.round(c.secs/60)+'</b><span>Minuten</span></div><div><b>'+st+'</b><span>'+(st===1?'Tag':'Tage')+' Streak</span></div><div><b>'+cw+'/'+goal+'</b><span>Wochenziel</span></div></div>';
  if(nx){ h += '<p class="small muted" style="margin:12px 0 0">Noch '+nx.left+' '+(nx.left===1?'Tag':'Tage')+' bis „'+esc(nx.name)+'“</p>'; }
  if(c.nb && c.nb.length){ h += c.nb.map(function(b,i){ return '<div class="newbadge" style="animation-delay:'+(0.5+i*0.25)+'s"><span class="bi" aria-hidden="true">★</span><div><span class="small">Neues Abzeichen</span><b>'+esc(b.n)+'</b><span class="small muted">'+esc(b.d)+'</span></div></div>'; }).join(''); }
  h += tomorrowHtml()+'<p class="small muted" style="margin:14px 0 0">'+esc(P.name)+' ist gespeichert.</p></div><div class="ctrl two" style="grid-template-columns:1fr"><button class="primary" data-act="finish">Weiter so</button></div></div>';
  return h;
}

/* ---------- 4.2: Kraft in der Dehnung, Streak-Pause, Fortsetzen, Bewegungsfiguren ---------- */
function pauseCard(){
  var key = dayKey(), act = pausedOn(key), fut = pauses.filter(function(x){ return x.from>key; }).sort(function(a,b){ return a.from<b.from?-1:1; })[0];
  var h = '<details class="ex"'+op("pause")+'><summary><span><h3>Streak-Pause</h3><span class="muted small">'+(act?'Pause bis '+esc(fmt(pauseEnd(key))):fut?'Geplant ab '+esc(fmt(fut.from)):'Für Ferien und Krankheit')+'</span></span></summary><div class="body">';
  h += '<p class="small muted" style="margin:10px 0 0">Tage in der Pause unterbrechen die Streak nicht und kosten keinen Schutz. Routinen zählen trotzdem. Geht im Voraus und nachträglich.</p>';
  h += '<div class="dates"><div><label for="pzfrom">Erster Tag</label><input type="date" id="pzfrom" value="'+key+'"></div><div><label for="pzto">Letzter Tag</label><input type="date" id="pzto"></div></div>';
  h += '<button class="primary" data-act="pzadd" style="width:100%;margin-top:10px">Pause eintragen</button>';
  pauses.map(function(x,i){ return {x:x,i:i}; }).sort(function(a,b){ return a.x.from<b.x.from?1:-1; }).slice(0,6).forEach(function(o){
    var on = o.x.from<=key && key<=o.x.to;
    h += '<div class="crow"><span>'+esc(fmt(o.x.from))+' bis '+esc(fmt(o.x.to))+'</span><button class="small ghost" data-act="pzdel" data-i="'+o.i+'">'+(on?'Beenden':'Entfernen')+'</button></div>';
  });
  return h + '</div></details>';
}
function addPause(){
  var f = document.getElementById("pzfrom").value, t = document.getElementById("pzto").value;
  if(!f || !t){ toast("Bitte beide Tage wählen"); return; }
  if(t<f){ toast("Der letzte Tag liegt vor dem ersten"); return; }
  if((keyToDate(t)-keyToDate(f))/86400000>90){ toast("Höchstens 90 Tage am Stück"); return; }
  pauses.push({from:f, to:t}); store.set("mob.pause",pauses); openMap.pause = true; keepScroll(render); toast("Pause eingetragen");
}
function delPause(i){
  var x = pauses[i], key = dayKey(); if(!x) return;
  if(x.from<key && key<=x.to){ var y = keyToDate(key); y.setDate(y.getDate()-1); x.to = dayKey(y); toast("Pause beendet, ab heute zählt die Streak wieder"); }
  else { pauses.splice(i,1); toast("Pause entfernt"); }
  store.set("mob.pause",pauses); keepScroll(render);
}

/* ---------- 5.4: Gewohnheit Morgen (66 Tage nach Lally u. a. 2010) und Wenn-dann-Satz ---------- */
var HABIT_N = 66;
var ANCHOR_DEF = "Nach dem Aufstehen: als Erstes die Morgenroutine.";
var anchor = store.get("mob.anchor",null);
function anchorTxt(){ return typeof anchor==="string" ? anchor : ANCHOR_DEF; }
/* Ein Morgen zählt an Werktagen mit Morgenroutine oder Kurzversion, egal zu welcher Uhrzeit */
function morningDone(k){ var d = done[k]; return !!d && !!(d.A || d.K) && !isWeekend(keyToDate(k)); }
function habitDays(){ var n = 0; for(var k in done){ if(morningDone(k)) n++; } return n; }
function weekMornings(){ return weekDays(0).filter(morningDone).length; }
function habitBar(n){ return '<div class="hbar" role="progressbar" aria-label="Gewohnheit Morgen" aria-valuemin="0" aria-valuemax="'+HABIT_N+'" aria-valuenow="'+Math.min(n,HABIT_N)+'"><b style="width:'+Math.min(100,Math.round(n/HABIT_N*100))+'%"></b></div>'; }
/* kurze Zeile für die Morgen-Karte auf Heute */
function habitLine(){
  var n = habitDays();
  if(n>=HABIT_N) return '<p class="small muted hline">Gewohnheit gefestigt · '+n+' Morgen insgesamt</p>';
  return '<div class="hline"><p class="small muted" style="margin:0">Gewohnheit Morgen: '+n+' von '+HABIT_N+' geschafft</p>'+habitBar(n)+'</div>';
}
function habitCard(){
  var n = habitDays(), wm = weekMornings(), h = '<div class="card"><div class="row between"><h3>Gewohnheit Morgen</h3><span class="tag">'+(n>=HABIT_N?'gefestigt':n+' von '+HABIT_N)+'</span></div>';
  h += n>=HABIT_N ? '<p class="small" style="margin:6px 0 0"><b>'+n+' Morgen insgesamt.</b> Die Morgenroutine ist jetzt Teil deines Tages.</p>' : habitBar(n);
  h += '<p class="small muted" style="margin:8px 0 0">Diese Woche: '+wm+' von 5 Morgen. Es zählen Werktage mit Morgenroutine oder Kurzversion, auch nachgeholt. Ein ausgelassener Tag setzt nichts zurück. Im Mittel dauert es 66 Tage, bis etwas von allein läuft.</p>';
  return h + '</div>';
}
BADGES.push({id:"h66", n:"Gewohnheit gefestigt", d:"66 Morgen mit Morgenroutine oder Kurzversion", ok:function(){ return habitDays()>=HABIT_N; }});

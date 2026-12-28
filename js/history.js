/* js/history.js – Verlauf (ab 5.13): Zustand mob.hist (pro Tag WOD, Check-in, Härte, Body Battery am Morgen, Toe Touch), Frage zur Härte der CrossFit-Stunde, Karte „Was wirkt“ unter Fortschritt. */

/* ---------- Zustand ----------
   {Tag:{mv:[WOD-Bewegungen], regs:[steife Bereiche], rpe:1–10 (0 = keine Stunde), gr:0–100 (Body Battery am Morgen), tt:cm (Toe Touch zwischendurch)}}, alle Felder optional */
var hist = store.get("mob.hist",null), HDAY = /^\d{4}-\d{2}-\d{2}$/;
if(!hist || typeof hist!=="object" || Array.isArray(hist)){
  hist = {};
  /* erster Start mit 5.13: letztes gespeichertes WOD und letzten Check-in übernehmen */
  (function(){
    var w = store.get("mob.wod",null), c = store.get("mob.check",null);
    if(w && HDAY.test(w.date||"") && Array.isArray(w.mv) && fixMoves(w.mv).length){ histSet(w.date,"mv",fixMoves(w.mv)); }
    if(c && HDAY.test(c.date||"") && Array.isArray(c.regs) && c.regs.length){ histSet(c.date,"regs",c.regs); }
  })();
}
function histGet(k,f){ return hist[k] ? hist[k][f] : undefined; }
function histSet(k,f,v){
  if(v==null || (Array.isArray(v) && !v.length)){ if(!hist[k] || hist[k][f]===undefined) return; delete hist[k][f]; if(!Object.keys(hist[k]).length){ delete hist[k]; } }
  else { hist[k] = hist[k]||{}; hist[k][f] = Array.isArray(v) ? v.slice() : v; }
  store.set("mob.hist",hist);
}
function numIn(v,a,b){ return typeof v==="number" && v>=a && v<=b; }
/* Einlesen: nur Felder, die an dem Tag auf diesem Gerät noch fehlen */
function mergeHist(d){
  for(var k in d){
    var s = d[k]; if(!HDAY.test(k) || !s || typeof s!=="object") continue;
    var o = {};
    if(Array.isArray(s.mv)){ o.mv = s.mv.filter(function(x){ return MV[x]; }); }
    if(Array.isArray(s.regs)){ o.regs = s.regs.filter(function(x){ return REG[x]; }); }
    if(numIn(s.rpe,0,10)){ o.rpe = Math.round(s.rpe); }
    if(numIn(s.gr,0,100)){ o.gr = Math.round(s.gr); }
    if(numIn(s.tt,0,99)){ o.tt = s.tt; }
    for(var f in o){ if(histGet(k,f)===undefined){ histSet(k,f,o[f]); } }
  }
}
function dayPlus(k,n){ var d = keyToDate(k); d.setDate(d.getDate()+n); return dayKey(d); }
function daysBetween(a,b){ return Math.round((keyToDate(b)-keyToDate(a))/86400000); }

/* ---------- Tageswechsel, wenn die App im Hintergrund offen bleibt ----------
   Ohne das würde das WOD von gestern als WOD von heute gespeichert. */
var viewDay = dayKey();
if(wod.date!==viewDay){ wod.mv = []; wod.date = viewDay; }
function dayFresh(){
  if(viewDay===dayKey()) return false;
  viewDay = dayKey(); wod.mv = []; wod.date = viewDay; rpeEdit = ""; ttEdit = false;
  return true;
}
document.addEventListener("visibilitychange", function(){ if(document.visibilityState==="visible" && viewDay!==dayKey() && appIdle()){ render(); } });

/* ---------- Härte der CrossFit-Stunde (1–10) ---------- */
var rpeEdit = "";
function rpeDue(k){
  if(k===dayKey()){
    if(isDone(k,"C")) return true;
    if(!isTrainDay(k) || (train.ovr[k]==="extra" && !train.xt[k])) return false;
    var n = new Date(); return n.getHours()*60+n.getMinutes() >= trainMin()+TRAIN_LEN;
  }
  /* gestern: nur, wenn die App da benutzt wurde */
  return k===dayPlus(dayKey(),-1) && !pausedOn(k) && (isDone(k,"C") || (isTrainDay(k) && (anyDone(k) || !!hist[k])));
}
function rpeBox(k){
  var v = histGet(k,"rpe"), y = k!==dayKey(), h = '<div class="rpe" data-day="'+k+'">';
  if(v!==undefined && rpeEdit!==k){
    return h + '<div class="row between nw"><span class="small">'+(v ? 'Härte '+(y?'gestern':'der CrossFit-Stunde')+': <b>'+v+' von 10</b>' : 'Keine CrossFit-Stunde')+'</span><button class="small ghost" data-act="rpeedit">Ändern</button></div></div>';
  }
  h += '<p class="m0"><b>Wie hart war die CrossFit-Stunde'+(y?' gestern':'')+'?</b></p><div class="rpeg" role="group" aria-label="Härte von 1 bis 10">';
  for(var i=1;i<=10;i++){ h += '<button data-act="rpe" data-v="'+i+'" aria-pressed="'+(v===i)+'">'+i+'</button>'; }
  return h + '</div><div class="row between nw small muted" aria-hidden="true"><span>1 sehr leicht</span><span>10 maximal</span></div>'+(y || !isDone(k,"C") ? '<button class="small ghost mt6" data-act="rpe" data-v="0">Ich war nicht da</button>' : '')+'</div>';
}
/* Eigene Karte: gestern noch offen, oder heute Cool-down ohne Trainingstag (dann fehlt die Zeile in „Dein Tag“) */
function rpeCard(){
  var h = "", t = dayKey(), y = dayPlus(t,-1);
  if(rpeDue(t) && !isTrainDay(t)){ h += '<div class="card">'+rpeBox(t)+'</div>'; }
  if(rpeDue(y) && (histGet(y,"rpe")===undefined || rpeEdit===y)){ h += '<div class="card">'+rpeBox(y)+'</div>'; }
  return h;
}
function rpeRefresh(el,k){ if(g){ el.outerHTML = rpeBox(k); } else { keepScroll(render); } }

/* ---------- Body Battery am Morgen von der Garmin-Uhr, nur gespeichert und angezeigt ---------- */
function readyHtml(){
  var v = histGet(dayKey(),"gr");
  return '<label class="blk mt12" for="grin"><b>Body Battery am Morgen</b><span class="small muted blk">Höchster Wert nach dem Aufwachen, 0 bis 100. In Garmin Connect die Zahl an der Spitze der Kurve. Freiwillig, dein Training ändert sich dadurch nicht.</span></label><input type="text" id="grin" class="mt6" inputmode="numeric" autocomplete="off" maxlength="3" placeholder="z. B. 70" value="'+(v===undefined?'':v)+'">';
}

/* ---------- Toe Touch in cm: aus dem Selbsttest und zwischendurch ---------- */
var TTGAP = 14, TTSAME = 2, ttEdit = false; /* Tage bis zur nächsten Messung; Unterschiede unter 2 cm gelten als gleich */
function parseCm(t){ var m = /^\s*(\d{1,2}(?:[.,]\d+)?)\s*(?:cm)?\s*$/i.exec(String(t)); return m ? Math.round(parseFloat(m[1].replace(",","."))*10)/10 : null; }
function cmTxt(v){ return String(v).replace(".",","); }
function sortedByDate(m){ return Object.keys(m).sort().map(function(k){ return {date:k, v:m[k]}; }); }
function cmPts(){
  var m = {};
  for(var k in hist){ if(hist[k].tt!==undefined){ m[k] = hist[k].tt; } }
  sortedTests().forEach(function(t){ var v = t.vals && t.vals.t1!=null ? parseCm(t.vals.t1) : null; if(v!=null){ m[t.date] = v; } });
  return sortedByDate(m);
}
function stepPts(r){ var m = {}; sortedTests().forEach(function(t){ var v = regScores(t)[r]; if(v!=null){ m[t.date] = v; } }); return sortedByDate(m); }
function ttHtml(){
  var p = cmPts(), l = p[p.length-1], t = dayKey(), own = histGet(t,"tt");
  if(own!==undefined && !ttEdit){ return '<div class="row between nw mt10"><span class="small">Heute gemessen: <b>'+cmTxt(own)+' cm</b></span><button class="small ghost" data-act="ttedit">Ändern</button></div>'; }
  if(own===undefined && l && daysBetween(l.date,t)<TTGAP){ return '<p class="small muted m10-0">Nächste Messung zwischendurch ab '+esc(fmt(dayPlus(l.date,TTGAP)))+'.</p>'; }
  return '<div class="ttbox mt10"><label for="ttin"><b>Toe Touch messen</b><span class="small muted blk">Steh mit gestreckten Knien und führe die Finger langsam zum Boden. Miss den Abstand in cm, der bessere von zwei Versuchen zählt. Finger am Boden = 0. Am besten zur gleichen Tageszeit und nicht direkt nach dem Workout.</span></label><div class="ttrow"><input type="text" id="ttin" inputmode="decimal" autocomplete="off" placeholder="cm" value="'+(own===undefined?'':cmTxt(own))+'"><button class="primary" data-act="ttsave">Speichern</button></div></div>';
}
function ttSave(){
  var el = document.getElementById("ttin"), v = el ? parseCm(el.value) : null;
  if(v==null){ toast("Bitte den Abstand in cm eingeben, zum Beispiel 7"); return; }
  histSet(dayKey(),"tt",v); ttEdit = false; keepScroll(render); toast("Toe Touch: "+cmTxt(v)+" cm");
}

/* ---------- „Was wirkt“ ---------- */
/* Punkte für den Vergleich: die letzten 120 Tage, mindestens die letzten drei */
function trendPts(p){ if(p.length<3) return p; var from = dayPlus(p[p.length-1].date,-120), q = p.filter(function(x){ return x.date>=from; }); return q.length>=3 ? q : p.slice(-3); }
/* Mittlere Dehnminuten pro Woche zwischen zwei Tagen, ohne Streak-Pausen. null = kein ausreichender Zeitraum */
function avgMins(r,a,b){
  var first = Object.keys(mlog).sort()[0]; if(!first) return null; if(first>a) a = first;
  var s = 0, n = 0; for(var k=a;k<=b;k=dayPlus(k,1)){ if(mlog[k] && mlog[k][r]){ s += mlog[k][r]; } if(!pausedOn(k)){ n++; } }
  return n>=7 ? s/60/(n/7) : null;
}
/* Einordnung in einem Satz. dir: 1 besser, 0 gleich, -1 schlechter, null = zu wenig Daten */
function judge(r){
  var cm = r==="post" ? cmPts() : [], st = stepPts(r), useCm = cm.length>=3 && !(cm.slice(-3).every(function(x){ return x.v===0; }) && st.length>=3);
  var p = useCm ? cm : st;
  if(p.length<3){ var c = Math.max(cm.length,st.length); return {dir:null, txt:"Noch zu wenig Daten: "+c+" von 3 Messpunkten."}; }
  p = trendPts(p);
  var a = p[0], b = p[p.length-1], d = useCm ? a.v-b.v : b.v-a.v, dir = useCm ? (Math.abs(d)<TTSAME ? 0 : d>0 ? 1 : -1) : (d>0 ? 1 : d<0 ? -1 : 0);
  var m = avgMins(r,a.date,b.date), goalM = regTarget(r,weakness())/60, enough = m!=null && m>=goalM*0.8;
  var t = "Seit "+fmt(a.date)+(dir>0?" besser":dir<0?" schlechter":" gleich geblieben")+". ";
  if(m==null){ t += "Für diesen Zeitraum fehlen Dehnminuten."; }
  else {
    t += "Gedehnt im Schnitt "+(m<1 ? "unter 1" : Math.round(m))+" Min. pro Woche (Ziel "+goalM+"). ";
    t += dir>0 ? (enough ? "Das passt zusammen, weiter so." : "Es ging auch mit weniger als dem Ziel.")
       : dir===0 ? (enough ? "Die Zeit stimmt, der Test bewegt sich noch nicht."+(r==="post" ? " Mehr könnte der RDL bringen." : "") : "Mehr Dehnzeit wäre der nächste Schritt.")
       : (enough ? "Einzelne Messungen schwanken, warte die nächste ab." : "Es war auch weniger Dehnzeit als geplant.");
  }
  return {dir:dir, txt:t};
}
function dirMark(d){ return d>0 ? '<span class="up" aria-label="besser">▲</span>' : d<0 ? '<span class="down" aria-label="schlechter">▼</span>' : ''; }
function ptsHtml(r){
  var h = "", cm = r==="post" ? cmPts().slice(-6) : [], st = stepPts(r).slice(-6);
  if(cm.length){ h += '<p class="small m6-0"><b>Toe Touch:</b> '+cm.map(function(x){ return cmTxt(x.v); }).join(' → ')+' cm <span class="muted">('+esc(short(cm[0].date))+(cm.length>1?' bis '+esc(short(cm[cm.length-1].date)):'')+', weniger ist besser)</span></p>'; }
  h += st.length ? '<p class="small m6-0"><b>Selbsttest:</b> Stufe '+st.map(function(x){ return x.v+1; }).join(' → ')+'</p>' : '<p class="small muted m6-0">Noch kein Selbsttest für diesen Bereich.</p>';
  return h;
}
function weekSum(r,o){ var s = 0; weekDays(o).forEach(function(k){ if(mlog[k] && mlog[k][r]) s += mlog[k][r]; }); return s/60; }
function weeksHtml(r){
  var goalM = regTarget(r,weakness())/60, v = [5,4,3,2,1,0].map(function(o){ return {o:o, m:weekSum(r,o), s:weekDays(o).filter(function(k){ return isDone(k,"S"); }).length}; });
  var mx = Math.max.apply(null,v.map(function(x){ return x.m; }).concat(goalM));
  var h = '<p class="small mt10 m10-0"><b>Dehnminuten pro Woche</b> <span class="muted">(Ziel '+goalM+')</span></p><div class="wkb" role="img" aria-label="'+v.map(function(x){ return (x.o?'vor '+x.o+(x.o===1?' Woche ':' Wochen '):'diese Woche ')+Math.floor(x.m)+' Minuten'; }).join(', ')+'">';
  v.forEach(function(x){ h += '<div><b>'+Math.floor(x.m)+'</b><span class="wkc"><i'+(x.m>=goalM?' class="on"':'')+' style="height:'+Math.round(x.m/mx*100)+'%"></i></span><span>'+(x.o?esc(short(weekDays(x.o)[0])):'jetzt')+'</span></div>'; });
  h += '</div>';
  if(r==="post"){
    var lw = rdl.log.filter(function(l){ return l.wt && l.date>=weekDays(5)[0]; });
    h += '<p class="small m6-0"><b>RDL pro Woche:</b> '+v.map(function(x){ return x.s; }).join(' · ')+' <span class="muted">(Ziel '+SGOAL+')</span>'+(lw.length>1?', Gewicht '+kg(lw[0].wt)+' → '+kg(lw[lw.length-1].wt):'')+'</p>';
  }
  return h;
}

/* ---------- Letzte 4 Wochen ---------- */
function avg(a){ return a.reduce(function(s,x){ return s+x; },0)/a.length; }
function de1(v){ return (Math.round(v*10)/10).toFixed(1).replace(".",","); }
function topOf(days,f,n){ var c = {}; days.forEach(function(k){ (histGet(k,f)||[]).forEach(function(x){ c[x] = (c[x]||0)+1; }); }); return Object.keys(c).sort(function(a,b){ return c[b]-c[a]; }).slice(0,n).map(function(x){ return {id:x, n:c[x]}; }); }
/* geplant und gemacht: nur ganze Tage bis gestern, seit der ersten Nutzung, ohne Streak-Pausen und ohne Tage „nicht da“ */
function planDone(){
  var first = allDoneKeys()[0], t = dayKey(), days = [];
  if(!first) return [];
  for(var i=28;i>=1;i--){ var k = dayPlus(t,-i); if(k>=first && !pausedOn(k)) days.push(k); }
  var wd = days.filter(function(k){ return !isWeekend(keyToDate(k)); }), tr = days.filter(function(k){ return isTrainDay(k) && histGet(k,"rpe")!==0; });
  var sk = skills.log.map(function(l){ return l.date; }), out = [];
  function add(n,list,ok){ if(list.length){ out.push({n:n, of:list.length, d:list.filter(ok).length}); } }
  add("Morgenroutine oder Kurzversion",wd,function(k){ return isDone(k,"A")||isDone(k,"K"); });
  if(sk.length){ add("Skill-Einheit",tr,function(k){ return sk.indexOf(k)>=0; }); }
  add("Warm-up",tr,function(k){ return isDone(k,"W"); });
  add("Cool-down",tr,function(k){ return isDone(k,"C"); });
  var rd = Math.min(Math.round(days.length/7*SGOAL),SGOAL*4), rs = days.filter(function(k){ return isDone(k,"S"); }).length;
  if(rd && (rs || rdl.log.length)){ out.push({n:"RDL", of:rd, d:Math.min(rs,rd)}); }
  return out;
}
/* Grenze für „eher niedrig“: der mittlere Wert (Median) an Tagen mit bewerteter Stunde, aufgerundet auf eine ganze Zahl */
function median(a){ var s = a.slice().sort(function(x,y){ return x-y; }), m = s.length>>1; return s.length%2 ? s[m] : (s[m-1]+s[m])/2; }
function monthHtml(){
  var t = dayKey(), days = []; for(var i=27;i>=0;i--){ days.push(dayPlus(t,-i)); }
  var rp = days.filter(function(k){ return histGet(k,"rpe")>0; }), gr = days.filter(function(k){ return histGet(k,"gr")!==undefined; });
  var R = function(k){ return histGet(k,"rpe"); }, h = '<h3 class="mt16">Letzte 4 Wochen</h3><ul class="plain small mt6">';
  h += '<li><b>Härte der Stunden:</b> '+(rp.length ? 'im Schnitt '+de1(avg(rp.map(R)))+' von 10 ('+rp.length+(rp.length===1?' Stunde)':' Stunden)') : 'noch nichts eingetragen')+'</li>';
  if(gr.length){
    h += '<li><b>Body Battery am Morgen:</b> im Schnitt '+Math.round(avg(gr.map(function(k){ return histGet(k,"gr"); })))+' ('+gr.length+(gr.length===1?' Tag)':' Tage)');
    var both = rp.filter(function(k){ return histGet(k,"gr")!==undefined; }), cut = both.length ? Math.ceil(median(both.map(function(k){ return histGet(k,"gr"); }))) : 0;
    var lo = both.filter(function(k){ return histGet(k,"gr")<cut; }), hi = both.filter(function(k){ return histGet(k,"gr")>=cut; });
    if(lo.length>=3 && hi.length>=3){ h += '. Unter '+cut+' (dein mittlerer Wert) fühlten sich Stunden im Schnitt wie '+de1(avg(lo.map(R)))+' an, ab '+cut+' wie '+de1(avg(hi.map(R))); }
    h += '</li>';
  }
  var sr = topOf(days,"regs",3), mv = topOf(days,"mv",3);
  h += '<li><b>Oft steif:</b> '+(sr.length ? sr.map(function(x){ return esc(REG[x.id]||x.id)+' '+x.n+'×'; }).join(', ') : 'noch nichts eingetragen')+'</li>';
  h += '<li><b>Oft im WOD:</b> '+(mv.length ? mv.map(function(x){ return esc(MV[x.id] ? MV[x.id].n : x.id)+' '+x.n+'×'; }).join(', ') : 'noch nichts eingetragen')+'</li></ul>';
  var pl = planDone();
  if(pl.length){
    /* Warm-up zählt hier nicht: geplant ist es nur etwa vor jeder zweiten Stunde */
    var worst = pl.filter(function(x){ return x.n!=="Warm-up"; }).sort(function(a,b){ return a.d/a.of-b.d/b.of; })[0];
    h += '<p class="small m12-0"><b>Gemacht von geplant</b></p><div class="mins mt8">'+pl.map(function(x){ return '<div class="mrow"><span class="small">'+x.n+'</span><span class="mval">'+x.d+' von '+x.of+'</span><div class="bar sm"><i style="width:'+Math.round(x.d/x.of*100)+'%"></i></div></div>'; }).join('')+'</div>';
    if(worst && worst.of>=4 && worst.d/worst.of<0.7){ h += '<p class="small m10-0">Am ehesten fällt aus: <b>'+worst.n+'</b>.</p>'; }
  }
  return h;
}
/* ---------- Ruhiger Wiedereinstieg (ab 5.14): nach 7 Tagen ohne CrossFit-Stunde, Skill-Einheit oder RDL ---------- */
/* mob.back = letzter Tag vor der Pause, für die der Hinweis weggetippt ist. Nur auf diesem Gerät, nicht in der Sicherung */
var BACKD = 7;
function dayDiff(a,b){ return Math.round((keyToDate(b)-keyToDate(a))/86400000); }
function boxDays(){
  var s = {}, k, now = dayKey();
  for(k in done){ if(done[k] && (done[k].W || done[k].C || done[k].S)) s[k] = 1; }
  for(k in hist){ if((hist[k].mv||[]).length || hist[k].rpe>0) s[k] = 1; }
  skills.log.forEach(function(l){ s[l.date] = 1; });
  return Object.keys(s).filter(function(d){ return d<=now; }).sort();
}
/* null oder {from: letzter Tag vor der Pause, n: Tage bis heute bzw. bis zur Rückkehr, back: Tag der Rückkehr oder null} */
function backInfo(){
  var d = boxDays(), now = dayKey(); if(!d.length) return null;
  var l = d[d.length-1]; if(dayDiff(l,now)>=BACKD) return {from:l, n:dayDiff(l,now), back:null};
  for(var i=d.length-1;i>0 && dayDiff(d[i],now)<BACKD;i--){ if(dayDiff(d[i-1],d[i])>=BACKD) return {from:d[i-1], n:dayDiff(d[i-1],d[i]), back:d[i]}; }
  return null;
}
function backCard(){
  var b = backInfo(); if(!b || store.get("mob.back","")===b.from) return "";
  return '<div class="card" id="backcard"><h3>Ruhig wieder einsteigen</h3><p class="small m4-0">'+(b.back ? 'Vor deiner Rückkehr am '+esc(fmt(b.back))+' lagen '+b.n+' Tage Pause.' : 'Seit '+b.n+' Tagen ist keine CrossFit-Stunde, Skill-Einheit und kein RDL eingetragen.')+' Mach die erste Woche leichter: weniger Gewicht und weniger Wiederholungen als sonst.</p><p class="small muted m4-0">Vorsicht bei GHD Sit-ups, Jumping Pull-ups und langsamem Ablassen. Deine Stufen bleiben, wie sie sind.</p><button class="w100 mt10" data-act="backok" data-v="'+b.from+'">Verstanden</button></div>';
}
function effectCard(){
  var f = focusRegs(), h = '<div class="card" id="effect"><h3>Was wirkt</h3><p class="small muted m4-10">Test, Dehnzeit und Kraft nebeneinander. Das zeigt Zusammenhänge, keinen Beweis.</p>';
  if(!latestTest()){ h += '<p class="m0">Der erste Selbsttest ist dein Startwert.</p><button class="w100 mt10" data-act="gotest">Zum Selbsttest</button>'; }
  f.forEach(function(r){ var j = judge(r); h += '<div class="effr"><div class="row between nw"><b>'+esc(REG[r])+'</b><span>'+dirMark(j.dir)+' <span class="tag">Schwerpunkt</span></span></div><p class="small m4-0">'+esc(j.txt)+'</p>'+ptsHtml(r)+weeksHtml(r)+(r==="post"?ttHtml():'')+'</div>'; });
  if(latestTest()){
    h += '<details class="peek"'+op("effx")+'><summary>'+(f.length?'Weitere':'Alle')+' Bereiche</summary>';
    for(var r in REG){ if(f.indexOf(r)>=0) continue; var j = judge(r); h += '<div class="effr"><div class="row between nw"><b>'+esc(REG[r])+'</b>'+dirMark(j.dir)+'</div><p class="small m4-0">'+esc(j.txt)+'</p>'+ptsHtml(r)+(r==="post"?weeksHtml(r)+ttHtml():'')+'</div>'; }
    h += '</details>';
  }
  return h + monthHtml() + '</div>';
}

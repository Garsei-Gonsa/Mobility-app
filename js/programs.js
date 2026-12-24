/* js/programs.js – Programme: Fortschritt, Einheiten, Ansicht. */

/* ---------- Mehrwöchige Programme (6 Wochen, 3 Einheiten pro Woche, 12 Min.) ---------- */
var prog = store.get("mob.prog",null), progHist = store.get("mob.progHist",[]), progArm = null;
function progWeek(n){ return Math.min(6, Math.floor(n/PPERWK)+1); }
function progShift(n){ var w = progWeek(n); return w<=2 ? 0 : w<=4 ? 1 : 2; }
function progSession(){
  if(!prog || !PLAN[prog.id]) return null;
  var n = prog.sessions.length; if(n>=PSESS) return null;
  var pl = PLAN[prog.id], sh = progShift(n);
  var r = buildRoutine({mode:"m", min:12, cars:true, focus:pl.f, home:placeOf("P")==="home", tag:"P:"+prog.id+":"+n+":"+placeOf("P"), day:"s"+n, noPrev:true, name:pl.n+" · Einheit "+(n+1), when:"Programm"});
  r.items.forEach(function(it){ it.lv = Math.min(4, it.lv + sh); });
  return r;
}
function progDoneToday(){ return !!prog && prog.sessions.indexOf(dayKey())>=0; }
function planRecs(){
  var wk = weakness(); if(!wk.test) return [];
  return PLANS.map(function(p){ var tot = 0, sum = 0; for(var r in p.f){ tot += p.f[r]; sum += p.f[r]*(wk.w[r]||0); } return {id:p.id, v:sum/tot}; })
    .filter(function(x){ return x.v>=0.8; }).sort(function(a,b){ return b.v-a.v; }).slice(0,3).map(function(x){ return x.id; });
}
function planCard(p,recs){
  var act = prog && prog.id===p.id;
  var regs = Object.keys(p.f).sort(function(a,b){ return p.f[b]-p.f[a]; }).slice(0,3).map(function(r){ return REG[r]; }).join(', ');
  var h = '<div class="card plan"><div class="row between"><h3>'+esc(p.n)+'</h3>'+(act?'<span class="tag ok">Aktiv</span>':(recs.indexOf(p.id)>=0?'<span class="tag">Empfohlen</span>':''))+'</div><p class="small" style="margin:4px 0 0">'+esc(p.d)+'</p><p class="muted small" style="margin:4px 0 0">Bereiche: '+esc(regs)+'</p>';
  if(!act){ h += '<button class="small" data-act="pstart" data-v="'+p.id+'" aria-label="'+esc(p.n)+(prog?' stattdessen':'')+' starten" style="margin-top:12px">'+(prog?(progArm===p.id?'Wirklich wechseln? Fortschritt geht verloren':'Stattdessen starten'):'Starten')+'</button>'; }
  return h + '</div>';
}
function progView(){
  var h = '', recs = planRecs();
  if(prog && PLAN[prog.id]){
    var pl = PLAN[prog.id], n = prog.sessions.length, pct = Math.round(n/PSESS*100);
    h += '<div class="card"><p class="eyebrow" style="margin:0">Aktives Programm</p><h2 style="margin:2px 0 6px">'+esc(pl.n)+'</h2>';
    h += '<div class="row between"><span class="small">'+(n>=PSESS?'Alle Einheiten geschafft':'Woche '+progWeek(n)+' von 6 · Einheit '+((n%PPERWK)+1)+' von 3')+'</span><span class="muted small">'+n+' / '+PSESS+'</span></div><div class="bar" style="margin-top:6px"><i style="width:'+pct+'%"></i></div>';
    h += '<p class="muted small" style="margin:8px 0 0">Stufe: Woche 1 bis 2 wie im Selbsttest, Woche 3 bis 4 eine Stufe höher, Woche 5 bis 6 Schwer mit Anspannen in der Endposition.</p>';
    if(n>=PSESS){
      h += '<div class="note" style="margin-top:10px"><b>Zum Abschluss:</b> Mach den kompletten Selbsttest. Danach siehst du den Vergleich mit dem Start.</div><button class="primary big-btn" data-act="gotest" style="margin-top:12px">Selbsttest starten</button>';
    } else {
      var S = progSession();
      PROGS.P = S;
      h += '<div style="margin-top:10px">'+placeToggle("P")+'</div>';
      h += '<details class="peek"'+op("peekP")+'><summary>Nächste Einheit: '+S.items.length+' Übungen, ca. '+S.min+' Min.</summary>'+itemList(S,"P")+'</details>';
      h += progDoneToday() ? '<p class="small" style="margin:6px 0 0"><b>Heutige Einheit geschafft.</b> Die nächste Einheit gibt es ab morgen.</p>' : '<button class="primary big-btn" data-act="start" data-p="P">Starten</button>';
      h += '<p class="muted small" style="margin:8px 0 0">Plane 3 Einheiten pro Woche, am besten an Tagen ohne CrossFit. Pro Tag zählt eine Einheit.</p>';
    }
    h += '<button class="small ghost" data-act="pstop" style="margin-top:10px">'+(progArm==="stop"?'Wirklich beenden? Fortschritt geht verloren':'Programm beenden')+'</button></div>';
  } else {
    h += '<div class="card"><h3>6-Wochen-Programme</h3><p class="muted small" style="margin:4px 0 0">3 Einheiten pro Woche, je 12 Minuten. Die Stufe steigt alle 2 Wochen, am Ende steht ein kompletter Selbsttest mit Vergleich zum Start. Morgenroutine und die anderen Routinen laufen normal weiter.</p>'+(tests.length?'':'<p class="small" style="margin:8px 0 0"><b>Tipp:</b> Mach vor dem Start den Selbsttest, damit du am Ende vergleichen kannst.</p>')+'</div>';
  }
  if(progHist.length){
    h += '<div class="card"><h3>Abgeschlossen</h3>'+progHist.slice().reverse().map(function(x){ return '<div class="crow"><span>'+esc(PLAN[x.id]?PLAN[x.id].n:x.id)+'</span><span class="muted small">'+esc(fmt(x.start))+' bis '+esc(fmt(x.end))+'</span></div>'; }).join('')+'</div>';
  }
  var regP = PLANS.filter(function(p){ return p.g==="reg"; }), skP = PLANS.filter(function(p){ return p.g==="skill"; }), lst = '';
  if(recs.length){ lst += '<h3 class="sect">Empfohlen nach deinem Selbsttest</h3>' + PLANS.filter(function(p){ return recs.indexOf(p.id)>=0; }).map(function(p){ return planCard(p,recs); }).join(''); }
  lst += '<h3 class="sect">Körperbereiche</h3>' + regP.filter(function(p){ return recs.indexOf(p.id)<0; }).map(function(p){ return planCard(p,recs); }).join('');
  lst += '<h3 class="sect">CrossFit-Skills</h3>' + skP.filter(function(p){ return recs.indexOf(p.id)<0; }).map(function(p){ return planCard(p,recs); }).join('');
  if(prog && PLAN[prog.id]){ h += '<details class="ex"'+op("plist")+'><summary><span><h3>Anderes Programm wählen</h3><span class="muted small">'+PLANS.length+' Programme</span></span></summary><div class="body stack" style="margin-top:10px">'+lst+'</div></details>'; }
  else { h += lst; }
  return h;
}
function progOnTestSaved(newT){
  if(!prog || prog.sessions.length<PSESS) return null;
  var startT = prog.startTest ? tests.filter(function(t){ return t.id===prog.startTest; })[0] : null;
  var res = {name:PLAN[prog.id].n, imp: startT ? improvements(startT,newT) : null};
  progHist.push({id:prog.id, start:prog.start, end:dayKey(), startTest:prog.startTest, endTest:newT.id});
  store.set("mob.progHist",progHist); prog = null; store.set("mob.prog",null);
  return res;
}
function plansView(){
  return '<div class="stack">'+progView()+'</div>';
}

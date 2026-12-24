/* js/views.js – Ansichten: Design, Heute, Mobility (Routinen mit Workout und Programmen, Übungen, Selbsttest), Einstellungen, Einführung, „Was ist neu“, render. */

/* ---------- Unterbereiche, Design, Einstellungen ---------- */
var sub = store.get("mob.sub",{today:"heute", ex:"all", test:"test"});
var theme = store.get("mob.theme","auto");
var tstep = 0, exq = "", exreg = "", openMap = {};
function op(k){ return ' data-k="'+k+'"'+(openMap[k]?' open':''); }
document.addEventListener("toggle", function(ev){ var d = ev.target; if(d && d.tagName==="DETAILS" && d.getAttribute("data-k")){ openMap[d.getAttribute("data-k")] = d.open; } }, true);
var toastT = null;
function toast(msg){ var t = document.getElementById("toast"); if(!t) return; t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove("on"); }, 2200); }
function applyTheme(){ var r = document.documentElement; if(theme==="auto"){ r.removeAttribute("data-theme"); } else { r.setAttribute("data-theme",theme); } }
applyTheme();
function subnav(key, opts, cur){
  return '<div class="subnav" role="tablist">'+opts.map(function(o){ return '<button role="tab" data-act="sub" data-k="'+key+'" data-v="'+o[0]+'" aria-selected="'+(cur===o[0])+'">'+o[1]+'</button>'; }).join('')+'</div>';
}
/* ---------- Unterreiter oben (Mobility, Training, Einstellungen; ab 5.2/5.3) ---------- */
function topnav(key, opts, cur, label){
  return '<div class="mobnav'+(opts.length>3?' four':'')+'" role="tablist" aria-label="'+esc(label)+'">'+opts.map(function(o){ return '<button role="tab" data-act="sub" data-k="'+key+'" data-v="'+o[0]+'" aria-selected="'+(cur===o[0])+'">'+esc(o[1])+'</button>'; }).join('')+'</div>';
}
/* ---------- Mobility: Routinen, Programme, Übungen, Selbsttest ---------- */
var MOBT = {wod:"routines", plans:"progs", ex:"ex", test:"test"};
if(!sub.mob) sub.mob = "routines";
if(!sub.set) sub.set = "training";
function mobView(){
  var cur = sub.mob;
  if(["routines","progs","ex","test"].indexOf(cur)<0){ cur = "routines"; }
  var h = topnav("mob",[["routines","Routinen"],["progs","Programme"],["ex","Übungen"],["test","Selbsttest"]],cur,"Mobility");
  if(cur==="ex") return h + exView();
  if(cur==="test") return h + testView();
  if(cur==="progs") return h + plansView();
  return h + wodView();
}
function itemList(P,ctx){
  var h = '<div class="ilist">';
  P.items.forEach(function(it){
    h += '<details class="itm"'+op((ctx||"x")+":"+it.ex)+'><summary><span class="nm">'+esc(EX[it.ex].name)+'</span><span class="meta"><span class="tag">'+lvIcon(it.lv)+' '+LVN[it.lv]+'</span> '+esc(it.dose)+'</span></summary><div class="ib">';
    h += '<p class="small muted" style="margin:0">'+esc(it.why)+'</p>';
    if(LV[it.ex]){ h += '<p class="small" style="margin:6px 0 0"><b>'+LVN[it.lv]+':</b> '+esc(LV[it.ex][it.lv])+'</p>'; }
    h += lvlRow(it.ex,it.lv)+'</div></details>';
  });
  return h + '</div>';
}
var SHIELD = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg>';
function streakLine(){
  var si = streakInfo(), st = si.cur, key = dayKey(), cnt = weekCount(0), names = ["Mo","Di","Mi","Do","Fr","Sa","So"], dots = "";
  weekDays(0).forEach(function(k,i){ var ok = anyDone(k), us = si.used.indexOf(k)>=0; dots += '<i class="'+(ok?'ok':us?'sh':pausedOn(k)?'pz':'')+(k===key?' now':'')+'"></i>'; });
  return '<button class="streakline" data-act="sub" data-k="today" data-v="fort" aria-label="'+st+' '+(st===1?'Tag':'Tage')+' Streak, '+si.shields+' Streak-Schutz, Woche '+cnt+' von '+goal+'. Fortschritt anzeigen"><span class="flame'+(st?' on':'')+'">'+FLAME+'</span><b>'+st+'</b><span>'+(st===1?'Tag':'Tage')+'</span>'+(si.shields?'<span class="shc">'+SHIELD+si.shields+'</span>':'')+'<span class="wdots" aria-hidden="true">'+dots+'</span><span class="wk">'+cnt+'/'+goal+'</span></button>';
}
function todayView(){
  buildDaily();
  var key = dayKey(), wd = new Date().getDay(), cur = sub.today;
  if(cur!=="fort"){ cur = "heute"; }
  var html = topnav("today",[["heute","Heute"],["fort","Fortschritt"]],cur,"Heute")+'<div class="stack">';
  if(badgeMsg){ html += '<div class="card good"><b>Neues Abzeichen:</b> '+esc(badgeMsg)+'</div>'; badgeMsg = ""; }
  if(cur==="fort"){
    html += motivationCard() + habitCard() + extraWeekCard() + pauseCard() + minutesCard();
    var e = earnedIds();
    var nextB = BADGES.filter(function(b){ return e.indexOf(b.id)<0; })[0];
    html += '<details class="ex"'+op("badges")+'><summary><span><h3>Abzeichen</h3><span class="muted small">'+e.length+' von '+BADGES.length+' erreicht'+(nextB?' · Nächstes: '+esc(nextB.n):'')+'</span></span></summary><div class="body"><div class="badges">';
    BADGES.forEach(function(b){ var ok = e.indexOf(b.id)>=0; html += '<div class="badge'+(ok?' on':'')+'"><span class="bi" aria-hidden="true">'+(ok?'★':'☆')+'</span><div><b>'+esc(b.n)+'</b><span class="small muted">'+esc(b.d)+'</span></div></div>'; });
    html += '</div></div></details><p class="muted small" style="margin:0">Insgesamt '+totalRoutines()+' Routinen geschafft.</p>';
    return html + '</div>';
  }
  var pick = heroPick(), ph = trainPhase();
  html += resumeCard();
  /* ab 5.3: an Trainingstagen vor und nach der Stunde steht die WOD-Eingabe oben, ab 5.10 direkt über „Dein Tag“ */
  var wodTop = !!ph || wodOpen || pick.kind==="cool" || (pick.kind==="wod" && wod.mv.length>0);
  var wodLow = !wodTop && (isTrainDay() || wod.mv.length>0);
  if(wodTop){ html += wodCard(); }
  var rs = getResume(), same = rs && (pick.kind==="cool" ? rs.g.key==="C" : rs.g.p===pick.p);
  if(ph){ /* ab 5.10: Skill, Warm-up und Cool-down starten direkt in „Dein Tag“ */ }
  else if(same){ /* die Fortsetzen-Karte ersetzt die Empfehlung */ }
  else if(pick.p){ html += bigCard(pick.p, pick.eye, pick.title); }
  else { html += infoHero(pick); }
  html += trainNote();
  html += dayPlanCard(pick, ph);
  if(wodLow){ html += wodCard(); }
  html += testDueCard();
  html += checkCard();
  html += moreList(pick);
  return html + '</div>';
}
function wodView(){
  var res = buildWod(), P = res.prog, wk = res.wk;
  var html = subnav("wod",[["w","Warm-up"],["c","Cool-down"]],wod.mode)+'<div class="stack">';
  html += '<div class="card"><div class="row between"><h3>Dauer</h3><div class="seg three tight">';
  MINS.forEach(function(m){ html += '<button data-act="wmin" data-v="'+m+'" aria-pressed="'+(wodMin()===m)+'">'+m+' Min.</button>'; });
  html += '</div></div>';
  html += '<div class="row between" style="margin-top:14px;flex-wrap:nowrap"><div><p class="eyebrow" style="margin:0">WOD heute</p><p style="margin:2px 0 0">'+(wod.mv.length ? wod.mv.map(function(id){ return esc(MV[id].n); }).join(', ') : '<span class="muted">Noch nichts eingetragen</span>')+'</p></div>'+(wod.mv.length?'<button class="small ghost" data-act="wodedit">Ändern</button>':'')+'</div>';
  html += '</div>';
  if(!wod.mv.length){
    html += '<div class="card"><p class="muted" style="margin:0">Trag auf „Heute“ ein, was im WOD drankommt. Dann erscheint hier dein '+(wod.mode==="w"?"Warm-up":"Cool-down")+'.</p><button class="primary" data-act="wodedit" style="margin-top:12px">WOD eintragen</button></div>';
  } else if(!P.items.length){
    html += '<div class="card"><p class="muted" style="margin:0">Für diese Auswahl gibt es keine passende Übung. Wähle mehr Bewegungen oder eine längere Dauer.</p></div>';
  } else {
    html += '<div class="card"><div class="row between"><h3>Dein '+esc(P.name)+'</h3><span class="tag">ca. '+P.min+' Min.</span></div>'+itemList(P,"W"+wod.mode);
    html += '<button class="primary big-btn" data-act="start" data-p="W">Starten</button></div>';
  }
  var wl = Object.keys(wk.w).sort(function(a,b){ return wk.w[b]-wk.w[a]; });
  html += '<details class="ex"'+op("weak")+'><summary><span><h3>Deine Schwachstellen</h3><span class="muted small">'+(!wk.test?'Noch kein Selbsttest':(wl.length?wl.length+' Bereiche bekommen mehr Gewicht':'Alles ab Stufe 4'))+'</span></span></summary><div class="body">';
  if(!wk.test){ html += '<p class="muted small" style="margin:10px 0 0">Mach den Selbsttest, damit deine Schwachstellen mitzählen.</p>'; }
  else if(wl.length){ html += '<p class="muted small" style="margin:10px 0 8px">Aus dem Selbsttest vom '+esc(fmt(wk.test.date))+'.</p><div class="chips">'+wl.map(function(r){ return '<span class="tag '+scCls(wk.sc[r])+'">'+esc(REG[r])+': '+RAMP[wk.sc[r]]+'</span>'; }).join('')+'</div>'; }
  else { html += '<p class="muted small" style="margin:10px 0 0">Selbsttest vom '+esc(fmt(wk.test.date))+': alles ab Stufe 4.</p>'; }
  html += '</div></details>';
  return html + '</div>';
}
/* WOD-Eingabe (ab 5.3 auf „Heute“): gilt für Warm-up, Cool-down und die Wahl des Skills */
/* ab 5.4.2: Der obere Teil wird beim Hinzufügen allein erneuert, damit das Suchfeld und die Tastatur offen bleiben (wodPatch) */
function wodTopHtml(){
  var html = '<div class="row between"><h3>WOD heute</h3><span class="row" style="gap:6px">'+(wod.mv.length?'<button class="small ghost" data-act="wclear">Alle entfernen</button>':'')+(isTrainDay()?'<button class="small ghost" data-act="trainoff">Keine Stunde</button>':'')+'</span></div>';
  if(wod.mv.length){
    html += '<p class="small muted" style="margin:6px 0 6px">'+wod.mv.length+' ausgewählt, zum Entfernen antippen</p><div class="chips" id="wsel">';
    wod.mv.forEach(function(id){ html += '<button class="chip" data-act="wmv" data-v="'+id+'" aria-label="'+esc(MV[id].n)+' entfernen">'+esc(MV[id].n)+' <span aria-hidden="true">×</span></button>'; });
    html += '</div>';
  }
  return html;
}
function wodPh(){ return wod.mv.length ? 'Weitere Bewegung suchen' : 'Suchen, z. B. Snatch, Klimmzug, Rudern'; }
function wodCard(){
  var html = '<div class="card" id="wodcard"><div id="wodtop">'+wodTopHtml()+'</div>';
  html += '<label class="vh" for="wsearch">Bewegung suchen</label><input type="search" id="wsearch" placeholder="'+wodPh()+'" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" value="'+esc(wq)+'" style="margin-top:10px">';
  html += '<div id="wsugg" class="suggs">'+suggHtml()+'</div>';
  if(!wod.mv.length){ html += '<p class="small muted" id="wodcnt" style="margin:8px 0 0">'+MOVES.length+' Bewegungen, Suche auf Englisch oder Deutsch.</p>'; }
  html += '<p class="small muted" style="margin:8px 0 0">Gilt für Warm-up, Cool-down und die Wahl des Skills.</p>';
  return html + '</div>';
}
/* Rest der Ansicht (Empfehlung, Skill-Tausch) zieht nach, sobald das Suchfeld verlassen wird (wodDirty, js/events.js) */
var wodDirty = false;
function wodPatch(){
  var t = document.getElementById("wodtop"), i = document.getElementById("wsearch"), s = document.getElementById("wsugg"), c = document.getElementById("wodcnt");
  if(!t || !i || !s) return false;
  t.innerHTML = wodTopHtml(); i.value = ""; i.placeholder = wodPh(); s.innerHTML = ""; if(c){ c.remove(); }
  wodDirty = true;
  if(i.scrollIntoView){ try{ i.scrollIntoView({block:"nearest"}); }catch(e){} }
  return true;
}
function exMatches(id){
  var mm = META[id] && META[id].m; if(mm==="x") mm = "w"; if(mm==="s" && (sub.ex==="w" || sub.ex==="c")) return false;
  if(sub.ex==="w" && mm==="c") return false;
  if(sub.ex==="c" && mm==="w") return false;
  if(exreg && !((META[id].r[exreg]||0)>=0.5)) return false;
  if(exq.trim()){ var e = EX[id], hay = normS(e.name+" "+e.area), toks = exq.toLowerCase().split(/\s+/).map(normS).filter(Boolean); if(!toks.every(function(t){ return hay.indexOf(t)>=0; })) return false; }
  return true;
}
function exCard(id,wk){
  var e = EX[id], mm = META[id]&&META[id].m; if(mm==="x") mm = "w"; var tags = mm==="s" ? '<span class="tag">Kraft</span>' : (mm&&mm!=="c"?'<span class="tag">Warm-up</span>':'')+(mm&&mm!=="w"?'<span class="tag">Cool-down</span>':'');
  var fr = FIG[id] ? FIG[id][FIG[id].length-1] : null;
  var html = '<details class="ex exrow"'+op("ex:"+(LVOF[id]||id))+'><summary><span class="thumb" aria-hidden="true">'+(fr?fig(fr.p):'')+'</span><span class="exm"><h3>'+esc(e.name)+'</h3><span class="muted small">'+esc(e.area)+'</span><span class="etags">'+tags+'</span></span></summary><div class="body">';
  html += figsHtml(id);
  html += '<h3 style="margin-top:14px">Startposition</h3><p style="margin:6px 0 0">'+esc(e.start)+'</p>';
  html += '<h3 style="margin-top:14px">Ausführung</h3><ol class="plain">'+e.how.map(function(h){ return '<li>'+esc(h)+'</li>'; }).join('')+'</ol>';
  if(e.side){ html += '<p class="muted small" style="margin:8px 0 0">Seitenangabe: Links = '+esc(e.side[0])+'. Rechts = '+esc(e.side[1])+'.</p>'; }
  html += '<h3 style="margin-top:14px">Das solltest du spüren</h3><p style="margin:6px 0 0">'+esc(e.feel)+'</p>';
  html += '<div class="note"><b>Typischer Fehler:</b> '+esc(e.mistake)+'</div>'+(e.tip ? '<div class="note"><b>Tiefe:</b> '+esc(e.tip)+'</div>' : '');
  if(HOMENOTE[id]){ html += '<p class="small" style="margin:10px 0 0"><b>'+esc(HOMENOTE[id])+'</b></p>'; }
  if(EQ[id]){ html += '<p class="small muted" style="margin:10px 0 0">Braucht '+(EQ[id]==="bb"?'eine Langhantel':EQ[id]==="roll"?'eine Faszienrolle':'eine Klimmzugstange')+' und kommt deshalb in Routinen für Zuhause nicht vor.</p>'; }
  if(LV[id]){ var cl = levelOf(id,wk); html += '<h3 style="margin-top:14px">Stufen</h3><ul class="plain" style="margin-top:6px">'+[0,1,2,3,4].map(function(v){ return '<li'+(v===cl?' style="font-weight:600"':'')+'><b>'+lvIcon(v)+' '+LVN[v]+':</b> '+esc(LV[id][v])+'</li>'; }).join('')+'</ul><div style="margin-top:6px">'+lvlRow(id,cl)+'</div>'; }
  html += '<p style="margin:14px 0 0"><a class="btn primary" href="'+yt(e.q)+'" target="_blank" rel="noopener noreferrer">Video auf YouTube ansehen</a></p></div></details>';
  return html;
}
function exListHtml(){
  var wk = weakness(), ids = ORDM.concat(["carhip","carshoulder","carspine","carankle","rdl","legcomp","slidecurl"]).filter(exMatches);
  if(!ids.length) return '<p class="muted">Keine Übung passt zu Suche und Filter.</p>';
  return '<p class="muted small" style="margin:0">'+ids.length+' Übungen</p>'+ids.map(function(id){ return exCard(id,wk); }).join('');
}
function exView(){
  var html = subnav("ex",[["all","Alle"],["w","Warm-up"],["c","Cool-down"]],sub.ex)+'<div class="stack">';
  html += '<div><label class="vh" for="exsearch">Übung suchen</label><input type="search" id="exsearch" placeholder="Übung oder Bereich suchen" autocomplete="off" value="'+esc(exq)+'">';
  html += '<div class="chips scrollx" style="margin-top:10px"><button class="chip" data-act="exreg" data-v="" aria-pressed="'+(!exreg)+'">Alle Bereiche</button>';
  for(var r in REG){ html += '<button class="chip" data-act="exreg" data-v="'+r+'" aria-pressed="'+(exreg===r)+'">'+esc(REG[r])+'</button>'; }
  html += '</div></div><div id="exlist" class="stack">'+exListHtml()+'</div>';
  return html + '</div>';
}
function settingsView(){
  var cur = sub.set; if(["training","habit","app","daten"].indexOf(cur)<0){ cur = "training"; }
  var html = topnav("set",[["training","Training"],["habit","Gewohnheit"],["app","App"],["daten","Daten"]],cur,"Einstellungen")+'<div class="stack">';
  if(cur==="training"){
    html += trainDaysCard();
    html += bestsCard();
    html += focusCard();
    html += '<div class="card"><div class="row between" style="flex-wrap:nowrap"><div><h3>Ort für Programme</h3><span class="muted small">Morgenroutine, Kurzversion und Ruhetag laufen immer zuhause, Warm-up und Cool-down immer in der Box.</span></div>'+placeChip("P")+'</div></div>';
    html += '<button class="card mini" data-act="pain"><span class="mt"><b>Wenn etwas zwickt</b><br><span class="small muted">Wie viel Schmerz in Ordnung ist und wann du zum Arzt gehst</span></span><span class="chev" aria-hidden="true">›</span></button>';
  } else if(cur==="habit"){
    html += '<div class="card"><div class="row between"><div><h3>Wochenziel</h3><span class="muted small">Tage pro Woche mit einer Routine</span></div><span class="row" style="gap:6px"><button class="small ghost" data-act="goal" data-v="-1" aria-label="Wochenziel verringern"'+(goal<=2?' disabled':'')+'>−</button><b style="min-width:2ch;text-align:center">'+goal+'</b><button class="small ghost" data-act="goal" data-v="1" aria-label="Wochenziel erhöhen"'+(goal>=7?' disabled':'')+'>+</button></span></div></div>';
    html += '<div class="card"><h3>Morgenroutine</h3><label for="anchor" class="muted small" style="display:block;margin:4px 0 8px">Dein Wenn-dann-Satz, steht morgens auf „Heute“</label><input type="text" id="anchor" maxlength="90" value="'+esc(anchorTxt())+'" placeholder="'+esc(ANCHOR_DEF)+'"><p class="muted small" style="margin:8px 0 0">Ein fester Auslöser hilft, dass die Routine von allein läuft. Leer lassen, um den Satz auszublenden.</p></div>';
    html += '<div class="card"><h3>So zählt die Streak</h3><ul class="plain muted small" style="margin-top:6px"><li>Eine Routine zählt nur, wenn alle Übungen bis zum Ende laufen. Auslassen macht sie ungültig.</li><li>Montag bis Freitag muss jeden Tag eine Routine gemacht werden. Samstag und Sonntag unterbrechen die Streak nicht.</li><li>Jedes erreichte Wochenziel bringt einen Streak-Schutz, du kannst höchstens 2 sammeln. Verpasst du einen Werktag, rettet ein Schutz die Streak automatisch.</li><li>Für Ferien und Krankheit trägst du unter Heute, Fortschritt eine Streak-Pause ein, auch im Voraus oder nachträglich. Diese Tage unterbrechen die Streak nicht.</li><li>Skill-Einheiten und Zusatzblöcke zählen nicht für Streak und Wochenziel.</li><li>Die Übungen wechseln täglich und richten sich nach deinen Schwachstellen aus dem Selbsttest.</li><li>Abzeichen für Verbesserungen im Selbsttest gibt es nur, wenn zwischen zwei Tests mindestens 3 Wochen liegen.</li></ul></div>';
  } else if(cur==="app"){
    html += '<div class="card"><h3>Design</h3><p class="muted small" style="margin:4px 0 10px">Automatisch folgt der Einstellung deines Geräts.</p><div class="seg three">';
    [["auto","Automatisch"],["light","Hell"],["dark","Dunkel"]].forEach(function(o){ html += '<button data-act="theme" data-v="'+o[0]+'" aria-pressed="'+(theme===o[0])+'">'+o[1]+'</button>'; });
    html += '</div></div>';
    html += '<div class="card"><h3>Ansagen</h3><p class="muted small" style="margin:4px 0 10px">'+(canSpeak()?'Zeit: Dauer und Seitenwechsel. Ohne Hinschauen: zusätzlich Übung, Merksatz, Anspannen und Atmung, mit 15 Sek. zwischen den Übungen.':'Auf diesem Gerät nicht verfügbar.')+'</p><div class="seg three">';
    ["off","time","eyes"].forEach(function(m){ html += '<button data-act="vmset" data-v="'+m+'" aria-pressed="'+(vmode()===m)+'"'+(canSpeak()?'':' disabled')+'>'+VMN[m]+'</button>'; });
    html += '</div></div>';
    html += '<button class="card mini" data-act="introshow"><span class="mt"><b>Einführung</b><br><span class="small muted">Die App in 5 Schritten</span></span><span class="chev" aria-hidden="true">›</span></button>';
    html += '<button class="card mini" data-act="changes"><span class="mt"><b>Was ist neu</b><br><span class="small muted">Version '+esc(APPVER)+' vom '+esc(CHANGELOG[0].d)+' · alle Versionen und Änderungen</span></span><span class="chev" aria-hidden="true">›</span></button>';
  } else {
  html += backupCard();
  html += persistCard();
  html += '<p class="muted small" style="margin:0">Alle Daten liegen nur in diesem Browser auf diesem Gerät. Eine Sicherung schützt sie, falls der Browser-Speicher gelöscht wird.</p>';
  }
  return html + '</div>';
}

/* ---------- Einführung beim ersten Start ---------- */
var INTRO = [
  {t:"Willkommen", b:"Die App stellt dir jeden Tag eine kurze Mobility-Routine zusammen, passend zu deinen Schwachstellen und deinem Workout."},
  {t:"1. Selbsttest", b:"11 kurze Tests, etwa 10 Minuten. Sie zeigen für jeden Bereich eine Stufe von 1 bis 5. Die zwei schwächsten werden deine Schwerpunkte. Wiederhole ihn alle 4 Wochen."},
  {t:"2. Jeden Tag", b:"Morgens die Morgenroutine (7 Min.) oder die Kurzversion (3 Min.). Das WOD trägst du auf „Heute“ ein, Warm-up und Cool-down dazu findest du unter Mobility, Routinen. In der Box 2-mal pro Woche: Kraft in der Dehnung. Für gezielten Fortschritt: ein 6-Wochen-Programm unter Mobility, Programme."},
  {t:"3. Training", b:"Unter Training übst du zwei Skills im Wechsel, Stufe für Stufe, je etwa 10 Minuten vor der CrossFit-Stunde. An deinen Trainingstagen (Einstellungen) startest du beides ab 1 Std. vorher in „Dein Tag“ auf „Heute“. Skill-Einheiten zählen nicht für die Streak."},
  {t:"4. Dranbleiben", b:"Jede vollständig durchlaufene Routine zählt für Streak und Wochenziel. Am Wochenende und in einer Streak-Pause kannst du die Streak nicht verlieren."}
];
var introStep = 0, introOn = !store.get("mob.intro",false);
if(introOn && (tests.length || allDoneKeys().length)){ introOn = false; store.set("mob.intro",true); }

/* ---------- Versionshistorie ---------- */
var verSeen = store.get("mob.ver", null);
if(introOn && !verSeen){ verSeen = APPVER; store.set("mob.ver", APPVER); }
function verList(entries, max){
  return entries.map(function(c){ return '<div class="vrow"><div class="row between"><h3>Version '+esc(c.v)+' · '+esc(c.t)+'</h3><span class="muted small">'+esc(c.d)+'</span></div><ul class="plain small" style="margin-top:6px">'+c.items.slice(0,max||99).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul></div>'; }).join('');
}
function changesView(){
  return '<div class="stack"><button class="small ghost" data-act="settings" style="align-self:flex-start">‹ Einstellungen</button><div class="card vcard">'+verList(CHANGELOG)+'</div></div>';
}
/* ---------- Wenn etwas zwickt (ab 5.7): nur Text zum Nachlesen, keine Abfrage, nichts wird gespeichert ---------- */
var painFrom = "settings";
function painView(){
  var li = function(a){ return '<ul class="plain">'+a.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>'; };
  return '<div class="stack"><button class="small ghost" data-act="painback" style="align-self:flex-start">‹ '+(painFrom==="today"?'Heute':'Einstellungen')+'</button>'+
    '<div class="card"><h3>1. Bis 5 von 10 ist in Ordnung</h3><p style="margin:6px 0 0">0 heißt kein Schmerz, 10 der stärkste, den du dir vorstellen kannst. Über 5: weniger Gewicht, weniger Tiefe oder eine leichtere Stufe. Hilft das nicht, lass die Übung heute weg.</p></div>'+
    '<div class="card"><h3>2. Der nächste Morgen entscheidet</h3><p style="margin:6px 0 0">Ist es am nächsten Morgen wieder wie vorher, passt die Belastung. Ist es schlimmer, war es zu viel. Mach beim nächsten Mal weniger.</p></div>'+
    '<div class="card"><h3>3. Sehnen: belasten statt nur schonen</h3><p style="margin:6px 0 0">Zum Beispiel an Knie, Ferse oder Ellbogen. Ganz pausieren macht die Sehne nicht belastbarer. Steigere in dieser Reihenfolge:</p>'+li(["Position halten, ohne Bewegung","langsame Wiederholungen, nach und nach schwerer","Sprünge und schnelle Bewegungen zuletzt"])+'</div>'+
    '<div class="card"><h3>4. Wann zum Arzt</h3>'+
    '<div class="note"><b>Sofort, Notruf 112:</b> Rückenschmerz zusammen mit Taubheit im Schritt, Problemen mit Blase oder Darm oder Schwäche in beiden Beinen.</div>'+
    '<p style="margin:14px 0 0"><b>Noch am selben Tag</b></p>'+li(["nach einem Unfall, Sturz oder plötzlichem Knall, zum Beispiel in der Wade","du kannst nicht auftreten oder das Gelenk nicht bewegen","stark geschwollen, heiß oder verformt, oder dazu Fieber"])+
    '<p style="margin:14px 0 0"><b>Termin machen</b></p>'+li(["das Knie blockiert oder gibt nach","Taubheit, Kribbeln oder weniger Kraft in Arm oder Bein","Schmerz in Ruhe oder nachts, ohne dass du belastest","nach etwa zwei Wochen nicht besser"])+'</div>'+
    '<p class="muted small" style="margin:0">Das sind allgemeine Regeln, keine Diagnose. Im Zweifel lass es ansehen.</p></div>';
}
function newSince(v){ var out = []; for(var i=0;i<CHANGELOG.length;i++){ if(CHANGELOG[i].v===v) break; out.push(CHANGELOG[i]); } return out.slice(0,3); }
function renderWhatsNew(){
  var el = document.getElementById("whatsnew"); if(!el) return;
  if(introOn || verSeen===APPVER){ el.hidden = true; el.innerHTML = ""; return; }
  var list = newSince(verSeen);
  el.hidden = false;
  el.innerHTML = '<div class="introbox" role="dialog" aria-modal="true" aria-labelledby="wnT"><p class="eyebrow" style="margin:0">Update</p><h2 id="wnT" style="margin:4px 0 8px">Was ist neu</h2><div class="wnlist">'+verList(list)+'</div><div class="ctrl two" style="margin-top:16px"><button data-act="wnall">Alle Versionen</button><button class="primary" data-act="wnclose">Alles klar</button></div></div>';
}
function seeVer(){ verSeen = APPVER; store.set("mob.ver", APPVER); renderWhatsNew(); }
function renderIntro(){
  var el = document.getElementById("intro"); if(!el) return;
  if(!introOn){ el.hidden = true; el.innerHTML = ""; return; }
  var it = INTRO[introStep], last = introStep===INTRO.length-1;
  el.hidden = false;
  el.innerHTML = '<div class="introbox" role="dialog" aria-modal="true" aria-labelledby="introT"><p class="eyebrow" style="margin:0">'+(introStep+1)+' von '+INTRO.length+'</p><h2 id="introT" style="margin:4px 0 8px">'+esc(it.t)+'</h2><p style="margin:0">'+esc(it.b)+'</p><div class="ctrl two" style="margin-top:18px"><button data-act="introskip">'+(introStep>0?'Zurück':'Überspringen')+'</button><button class="primary" data-act="'+(last?'introdone':'intronext')+'">'+(last?(tests.length?'Los geht\'s':'Selbsttest starten'):'Weiter')+'</button></div></div>';
}

/* ---------- Render ---------- */
function render(){
  wodDirty = false;
  var now = new Date();
  document.getElementById("dateline").textContent = DAYS[now.getDay()]+", "+fmt(dayKey(now));
  /* Ab 5.2: Workout, Programme, Übungen und Selbsttest liegen unter „Mobility“. Alte Ziele werden hier umgelenkt. */
  if(MOBT[tab]){ sub.mob = MOBT[tab]; tab = "mob"; store.set("mob.sub",sub); }
  var titles = {today:"Heute", mob:"Mobility", train:"Training", settings:"Einstellungen", changes:"Was ist neu", pain:"Wenn etwas zwickt"};
  document.getElementById("title").textContent = titles[tab];
  document.getElementById("app").setAttribute("data-tab",tab);
  document.getElementById("hdrx").innerHTML = tab==="today" ? streakLine() : "";
  var v = document.getElementById("view");
  v.innerHTML = tab==="today" ? todayView() : tab==="mob" ? mobView() : tab==="train" ? trainView() : tab==="settings" ? settingsView() : tab==="pain" ? painView() : changesView();
  var gb = document.getElementById("gear"); if(gb){ if(tab==="settings"||tab==="changes"||tab==="pain"&&painFrom!=="today"){ gb.setAttribute("aria-current","page"); } else { gb.removeAttribute("aria-current"); } }
  var bs = document.querySelectorAll("#tabs button");
  for(var i=0;i<bs.length;i++){ if(bs[i].getAttribute("data-tab")===tab){ bs[i].setAttribute("aria-current","page"); } else { bs[i].removeAttribute("aria-current"); } }
  navSync();
}
function keepScroll(fn){ var y = window.scrollY; fn(); window.scrollTo(0,y); }

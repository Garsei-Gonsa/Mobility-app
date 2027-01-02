/* js/guide.js – Geführter Ablauf: Timer, Ansagen, Bildschirm anlassen, Fortsetzen unterbrochener Routinen. */

/* ---------- 4.2: Kraft in der Dehnung, Streak-Pause, Fortsetzen, Bewegungsfiguren ---------- */

/* Unterbrochene Routine: gilt nur am selben Tag, setzt am Anfang des aktuellen Schritts wieder ein */
function hasProgress(){ return !!g && (g.i>0 || Object.keys(g.ok).length>0); }
function saveResume(){ if(!g || g.fin) return; store.set("mob.resume",{day:dayKey(), P:PROGS[g.p], g:{p:g.p, key:g.key, flat:g.flat, i:g.i, ok:g.ok, cnt:g.cnt||{}, skipped:g.skipped, home:g.home}}); }
function clearResume(){ try{ localStorage.removeItem("mob.resume"); }catch(e){} }
function getResume(){ var r = store.get("mob.resume",null); return r && r.day===dayKey() && r.g && r.P && r.g.flat[r.g.i] ? r : null; }
function resumeCard(){
  var r = getResume(); if(!r) return "";
  var s = r.g.flat[r.g.i];
  return '<div class="card"><p class="eyebrow m0">Unterbrochen</p><h3 class="m2-0">'+esc(r.P.name)+'</h3><p class="small muted m2-0">Weiter bei Übung '+(s.exi+1)+' von '+s.exn+': '+esc(EX[s.ex].name)+'</p><div class="ctrl two mt12"><button data-act="resumedel">Verwerfen</button><button class="primary" data-act="resume">Fortsetzen</button></div></div>';
}
function resumeGuide(){
  var r = getResume(); if(!r){ render(); return; }
  audioOn();
  PROGS[r.g.p] = r.P;
  openGuide(Object.assign({phase:"ready", left:3, running:true, fin:false, how:false}, r.g));
}

/* ---------- Sprachansage ---------- */
function canSpeak(){ return !!("speechSynthesis" in window && window.SpeechSynthesisUtterance); }
function say(text){
  if(!voiceOn) return;
  try{ if(window.speechSynthesis){ speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = "de-DE"; speechSynthesis.speak(u); } }catch(e){}
}
function sayStop(){ try{ if(window.speechSynthesis){ speechSynthesis.cancel(); } }catch(e){} }
function amount(s){
  if(s.s){ if(s.s===60) return "eine Minute"; if(s.s%60===0) return (s.s/60===2?"zwei":s.s/60)+" Minuten"; return s.s+" Sekunden"; }
  return /Wechsel/.test(s.label) ? "" : s.r+" Wiederholungen";
}
var eyesFree = store.get("mob.eyes",false);
var VMN = {off:"Aus", time:"Zeit", eyes:"Ohne Hinschauen"};
function vmode(){ return (!canSpeak() || !voiceOn) ? "off" : (eyesFree ? "eyes" : "time"); }
function setVmode(m){ voiceOn = m!=="off"; eyesFree = m==="eyes"; store.set("mob.voice",voiceOn); store.set("mob.eyes",eyesFree); if(!voiceOn){ sayStop(); } }
function eyesOn(){ return eyesFree && voiceOn && canSpeak(); }
function announce(i){
  var s = g.flat[i], parts = [], e = EX[s.ex];
  if(PROGS[g.p] && (PROGS[g.p].sk || PROGS[g.p].mini)){ /* Skill-Einheit: Dauer bzw. Wiederholungen, Pause und Seitenwechsel; ohne Hinschauen dazu Name und Hinweis */
    if(eyesOn() && s.si===0){ parts.push(e.name+"."); parts.push(e.cue); }
    if(s.rest){ parts.push("Pause."); } else if(g.sw){ parts.push("Seite wechseln."); }
    if(eyesOn()){ var sl1 = sideLine(s,e); if(sl1){ parts.push(sl1+"."); } }
    var am1 = amount(s); if(am1){ parts.push(am1+"."); }
    say(parts.join(" ")); return;
  }
  if(eyesOn()){
    var sl = sideLine(s,e);
    if(s.si===0){ parts.push(e.name+"."); parts.push(e.cue); if(placeNote(s.ex)){ parts.push(placeNote(s.ex)); } if(sl){ parts.push(sl+"."); } }
    else if(/^(Links|Rechts)/.test(s.label)){ parts.push("Seite wechseln."); if(sl){ parts.push(sl+"."); } }
    if(s.set===0){ parts.push("Aufwärmsatz, 5 langsame Wiederholungen."); }
    if(/^(Linkes|Rechtes) Bein/.test(s.label)){ parts.push(s.label+"."); }
    if(s.set>1){ parts.push("Pause. Danach Satz "+s.set+"."); }
    var am0 = amount(s); if(am0){ parts.push(am0+"."); }
    say(parts.join(" "));
    return;
  }
  if(s.set===0){ say("Aufwärmsatz. 5 langsame Wiederholungen."); return; }
  if(s.set){ say((s.set>1 ? "Pause. Danach Satz "+s.set+"." : "Satz eins.")+" 8 langsame Wiederholungen."); return; }
  if(s.si>0 && /^(Links|Rechts)/.test(s.label)){ parts.push("Seite wechseln."); }
  if(/^(Linkes|Rechtes) Bein/.test(s.label)){ parts.push(s.label+"."); }
  var am = amount(s);
  if(am){ parts.push(am+"."); }
  else if(!parts.length){ parts.push(s.label+"."); }
  say(parts.join(" "));
}

/* ---------- Geführte Routine ---------- */
var g = null, tick = null, ac = null;
/* ---------- Töne (ab 5.12) ----------
   Klangschalen, aus Teiltönen gerechnet und einmal je Ton im Speicher gehalten.
   p = [Frequenz, Anteil, Ausklingzeit in Sek., Einschwingen in Sek.], l = Länge in Sek., m = Tonhöhe, k = so viel länger. Spitze 0,9, damit es in der Box laut genug ist.
   tick = letzte drei Sekunden, start = Übung beginnt, sig = Signal während der Übung, end = Routine zu Ende */
var BOWL = [[880,1,0.13,0.004],[889,0.4,0.13,0.004],[2430,0.35,0.07,0.003]];
var TONES = {
  tick:{p:BOWL, l:0.6, m:1, k:1}, start:{p:BOWL, l:1.5, m:1.335, k:2.5}, sig:{p:BOWL, l:0.9, m:0.75, k:1.5},
  end:{p:[[587,1,0.7,0.004],[593,0.5,0.7,0.004],[1620,0.45,0.4,0.004],[3100,0.15,0.18,0.004]], l:2.6, m:1, k:1}
};
var toneBuf = {};
function toneData(t, rate){
  var n = Math.round(t.l*rate), d = new Float32Array(n), top = 0, i, v;
  for(i=0;i<n;i++){
    var s = i/rate; v = 0;
    for(var j=0;j<t.p.length;j++){ var q = t.p[j]; v += q[1]*Math.min(1,s/q[3])*Math.exp(-s/(q[2]*t.k))*Math.sin(2*Math.PI*q[0]*t.m*s); }
    d[i] = v*Math.min(1,(t.l-s)/0.05); top = Math.max(top,Math.abs(d[i]));
  }
  for(i=0;i<n;i++){ d[i] *= 0.9/top; }
  return d;
}
/* bei jedem Start aufrufen: der Browser erlaubt Ton erst nach einem Tippen. Rechnet die Töne vorab */
function audioOn(){
  try{ var C = window.AudioContext||window.webkitAudioContext; if(C && !ac){ ac = new C(); setTimeout(function(){ try{ Object.keys(TONES).forEach(toneOf); }catch(e){} }, 50); } if(ac && ac.resume){ ac.resume(); } }catch(e){}
}
function toneOf(id){
  if(!toneBuf[id]){ var d = toneData(TONES[id], ac.sampleRate), b = ac.createBuffer(1, d.length, ac.sampleRate); b.getChannelData(0).set(d); toneBuf[id] = b; }
  return toneBuf[id];
}
function tone(id){
  try{ if(ac){ var o = ac.createBufferSource(); o.buffer = toneOf(id); o.connect(ac.destination); o.start(); } }catch(e){}
  try{ if(navigator.vibrate){ navigator.vibrate(id==="sig"?60:120); } }catch(e){}
}
/* Ansage am Ende erst nach 1 Sek., damit die Klangschale sie nicht überdeckt */
function doneSay(run){ setTimeout(function(){ if(g===run){ say("Geschafft. "+PROGS[run.p].name+" ist durch."); } }, 1000); }
/* leiser, weicher Ton für die Atmung */
function breathTone(){
  try{ if(ac){ var o=ac.createOscillator(), gx=ac.createGain(), t0=ac.currentTime, d=0.15, v=0.25; o.connect(gx); gx.connect(ac.destination);
    o.type = "sine"; o.frequency.value = 440;
    gx.gain.setValueAtTime(0.0001,t0); gx.gain.linearRampToValueAtTime(v,t0+0.01); gx.gain.setValueAtTime(v,t0+d-0.02); gx.gain.linearRampToValueAtTime(0.0001,t0+d);
    o.start(t0); o.stop(t0+d); } }catch(e){}
  try{ if(navigator.vibrate){ navigator.vibrate(60); } }catch(e){}
}
function startGuide(p, go){
  audioOn();
  var flat = [];
  PROGS[p].items.forEach(function(it,ei){ it.steps.forEach(function(st,si){ flat.push({ex:it.ex, lv:it.lv, exi:ei, exn:PROGS[p].items.length, label:st.l, s:st.s, r:st.r, p:st.p, rest:st.rest, set:st.set, si:si, sn:it.steps.length, bk:st.bk, q:st.q}); }); });
  if(p==="S" && !go){ openGuide({p:p, key:p, flat:flat, i:0, pre:true, w:rdl.wt, phase:"ready", left:10, running:false, fin:false, ok:{}}); return; } /* ab 5.5: erst das Gewicht */
  clearResume();
  openGuide({p:p, key:(p==="W" && wod.mode==="c") ? "C" : p, flat:flat, i:0, phase:"ready", left:3, running:true, fin:false, how:false, ok:{}, cnt:{}, skipped:false, home:!!PROGS[p].home});
}
function openGuide(ng){
  g = ng; g.t = Date.now();
  wakeOn();
  if(!g.pre){ enter(g.i); }
  document.getElementById("guide").hidden = false;
  document.body.style.overflow = "hidden";
  navSync();
  renderGuide();
  clearInterval(tick); tick = setInterval(onTick, 250);
}
function enter(i){
  g.i = i; var s = g.flat[i], speak = voiceOn && canSpeak();
  g.sw = s.si>0 && /^(Links|Rechts)/.test(s.label) && !s.rest;
  if(s.s){ g.phase = "ready"; g.left = s.rest ? s.rest : (eyesOn() && !g.sw ? 15 : 10); } else if(s.rest){ g.phase = "ready"; g.left = s.rest; } else { g.phase = "reps"; g.left = 0; } g.ltot = g.left; g.t = Date.now();
  if(hasProgress()){ saveResume(); }
  announce(i);
}
/* ab 5.16.1: „Auslassen“ liegt an derselben Stelle wie „Starten“. In der ersten Sekunde nach dem Start zählt ein Tipp dort als Doppeltipp */
function justStarted(){ var d = Date.now()-(g.t0||0); return d>=0 && d<1000; }
function next(){
  if(g.i+1 >= g.flat.length){ g.fin = true; g.phase = "fin"; clearInterval(tick); wakeOff(); tone("end"); doneSay(g); renderGuide(); return; }
  enter(g.i+1); renderGuide();
}
/* ab 5.4.2 wie beim Musikplayer: läuft die Seite oder der Satz schon länger als 3 Sek., geht es zu dessen Anfang, sonst einen Schritt zurück */
function prev(){
  var s = g.flat[g.i];
  if(g.phase==="run" && s.s-g.left >= 3){ enter(g.i); } else { enter(Math.max(0,g.i-1)); }
  renderGuide();
}
/* Die Zeit läuft nach der Uhr. War die App im Hintergrund eingefroren, wird höchstens die laufende Übung zu Ende gezählt. */
function onTick(){
  if(!g || g.fin) return;
  var now = Date.now(); if(!g.running || g.phase==="reps" || now<g.t){ g.t = now; return; }
  var n = Math.floor((now-g.t)/1000); if(n<1) return;
  g.t += n*1000;
  if(n>3){ g.left = Math.max(1, g.left-(n-1)); g.t = now; n = 1; if(g.left>1){ tickOne(); if(g && !g.fin){ renderGuide(); } return; } }
  var i0 = g.i, ph0 = g.phase;
  while(n-- > 0 && g && !g.fin && g.i===i0 && g.phase===ph0){ tickOne(); }
}
function tickOne(){
  if(g.phase==="ready"){ g.left--; if(g.left<=0 && !g.flat[g.i].s){ g.phase="reps"; g.left=0; g.t0=Date.now(); tone("start"); renderGuide(); return; } if(g.left<=0){ g.phase="run"; g.t=g.t0=Date.now(); g.left=g.flat[g.i].s; tone("start"); if(g.flat[g.i].ex==="breath" && eyesOn()){ say("Einatmen"); } renderGuide(); return; } }
  else if(g.phase==="run"){
    g.left--; if(g.left<=0){ g.ok[g.i] = true; try{ logStep(g.flat[g.i].ex, g.flat[g.i].s); }catch(e){} next(); return; }
    var st = g.flat[g.i], el = st.s - g.left;
    if(st.p && el>0 && el%st.p===0 && g.left>3){ tone("sig"); }
    if(hasPails(st) && (g.left===20 || g.left===10)){ tone("sig"); if(eyesOn()){ say(g.left===20 ? "Dagegen drücken. "+PAILS[st.ex][0] : "In die Dehnung ziehen. "+PAILS[st.ex][1]); } renderGuide(); return; }
    if(st.ex==="breath"){ var bp = el % 14; if(g.left>3 && (bp===0 || bp===4 || bp===8)){ if(eyesOn()){ say(bp===0?"Einatmen":bp===4?"Halten":"Ausatmen"); } else { breathTone(); } } breathUpdate(st); }
    if(g.left===10 && st.s>=30 && !hasPails(st) && st.ex!=="breath"){ say("Noch zehn Sekunden."); }
    if(g.left<=3){ tone("tick"); }
  }
  var t = document.getElementById("gtime"); if(t){ t.textContent = g.phase==="ready" ? String(g.left) : mmss(g.left); } ringUpd();
}
function breathUpdate(st){
  var pos = (st.s - g.left) % 14, c = document.getElementById("bcirc"), t = document.getElementById("bph");
  if(!c || !t) return;
  c.className = "bc " + (pos<4?"in":pos<8?"hold":"out"); t.textContent = pos<4?"Einatmen":pos<8?"Halten":"Ausatmen";
}
function closeGuide(){
  clearInterval(tick); wakeOff(); sayStop(); g = null;
  document.getElementById("guide").hidden = true; document.body.style.overflow = "";
  navSync();
}
function sideLine(s,e){
  if(!e.side) return "";
  var m = /^(Links|Rechts)/.exec(s.label); if(!m) return "";
  var t = m[1]+": "+(m[1]==="Links" ? e.side[0] : e.side[1]);
  if(g && g.home){ t = t.replace("an der Wand","an der Lehne"); }
  return t;
}
/* Leiste: ein Abschnitt je Übung, geteilt in Sätze oder, bei nur einem Satz, in links und rechts (ab 5.4.2) */
function segParts(k){
  var st = g.flat.filter(function(x){ return x.exi===k; }), sides = st.some(function(x){ return /^Rechts/.test(x.label); }) ? 2 : 1;
  return st.length>sides && st.length%sides===0 ? st.length/sides : st.length;
}
function segBar(s,pct){
  var h = '<div class="segbar parts" role="progressbar" aria-label="Fortschritt der Routine" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'">';
  for(var k=0;k<s.exn;k++){
    var n = segParts(k), per = k===s.exi ? s.sn/n : 1; h += '<span>';
    for(var p=0;p<n;p++){ var w = k<s.exi ? 100 : k>s.exi ? 0 : Math.max(0,Math.min(100,Math.round((s.si-p*per)/per*100))), cur = k===s.exi && Math.floor(s.si/per)===p; h += '<i'+(cur?' class="cur"':'')+'><b style="width:'+w+'%"></b></i>'; }
    h += '</span>';
  }
  return h + '</div>';
}
var RC = 2*Math.PI*54;
function ringTot(){ return g.phase==="ready" ? (g.ltot||10) : g.flat[g.i].s; }
function ringHtml(sm,sub){
  var fr = Math.max(0,g.left)/ringTot();
  return '<div class="ring'+sm+(g.phase==="ready"?' ready':'')+(g.running?'':' paused')+'"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="rt" cx="60" cy="60" r="54"/><circle class="rp" id="gring" cx="60" cy="60" r="54" stroke-dasharray="'+RC.toFixed(1)+'" stroke-dashoffset="'+(RC*(1-fr)).toFixed(1)+'"/></svg><div class="rin"><div class="rnum" id="gtime" aria-live="off">'+(g.phase==="ready"?g.left:mmss(g.left))+'</div>'+(sub?'<div class="rsub">'+esc(sub)+'</div>':'')+'</div></div>';
}
function ringUpd(){ var r = document.getElementById("gring"); if(!r || !g) return; r.setAttribute("stroke-dashoffset",(RC*(1-Math.max(0,g.left)/ringTot())).toFixed(1)); }
function durTxt(sec){ return sec<60 ? sec+" Sek." : (sec%60===0 ? (sec/60)+" Min." : Math.floor(sec/60)+":"+z(sec%60)+" Min."); }
function nextHtml(){
  var n = g.flat[g.i+1], s = g.flat[g.i], t;
  if(!n){ t = '<b>Danach:</b> geschafft!'; }
  else if(n.exi===s.exi){ t = '<b>Als Nächstes:</b> '+(n.set && !/^Satz/.test(n.label)?'Satz '+n.set+' · ':'')+esc(n.label)+' · '+(n.s?durTxt(n.s):n.r+' Wdh.'); }
  else { t = '<b>Als Nächstes:</b> '+esc(EX[n.ex].name)+' · '+(n.s?durTxt(n.s)+(EX[n.ex].side?' pro Seite':''):n.r+' Wdh.'); }
  return '<p class="gnext">'+t+'</p>';
}
function lvIcon(lv){ var s = '<svg class="lvi" viewBox="0 0 19 12" aria-hidden="true">'; for(var i=0;i<5;i++){ s += '<rect x="'+(i*4)+'" y="'+(10-i*2.5)+'" width="2.8" height="'+(2+i*2.5)+'" rx=".8"'+(i<=lv?'':' class="off"')+'/>'; } return s + '</svg>'; }
var ICOPAUSE = '<svg class="pico" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>', ICOPLAY = '<svg class="pico" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.2v11.6a.8.8 0 0 0 1.2.7l9-5.8a.8.8 0 0 0 0-1.4l-9-5.8a.8.8 0 0 0-1.2.7z"/></svg>';
/* Hinweis zum Ort: zuhause HOMENOTE, in der Box BOXNOTE (ab 5.15) */
function placeNote(id){ return (g.home ? HOMENOTE : BOXNOTE)[id] || ""; }
function renderGuide(){
  var el = document.getElementById("guide"), s = g.flat[g.i], P = PROGS[g.p];
  if(g.pre){ el.innerHTML = rdlPreHtml(); return; }
  if(g.fin && P.sk){ clearResume(); el.innerHTML = skillFinHtml(); return; }
  if(g.fin && P.xb){ clearResume(); el.innerHTML = extraFinHtml(); return; }
  if(g.fin && P.mini){ clearResume(); el.innerHTML = miniFinHtml(); return; }
  if(g.fin){
    var valid = g.flat.every(function(x,ix){ return g.ok[ix]; });
    clearResume();
    if(!valid){
      el.innerHTML = '<div class="wrap"><div class="grow center"><h1>Nicht gezählt</h1><p class="muted mt8">Du hast Übungen ausgelassen. Für Streak und Wochenziel zählt eine Routine nur, wenn alle Übungen bis zum Ende laufen.</p></div><div class="ctrl two onecol"><button class="primary" data-act="finish">Schließen</button></div></div>';
      return;
    }
    if(!g.saved){ var wasGoal = weekCount(0)>=goal, shB = streakInfo().shields; var kf=dayKey(); done[kf]=done[kf]||{}; done[kf][g.key]=true; noteDay(g.key,P.items); clearResume(); store.set("mob.done",done); if(g.p==="P" && prog && prog.sessions.indexOf(kf)<0){ prog.sessions.push(kf); store.set("mob.prog",prog); } g.saved=true;
      var info = recordStats(), pr = praiseFor(info, streakNow(), weekCount(0), wasGoal, streakInfo().shields>shB); g.cele = {head:pr[0], text:pr[1], secs:info.secs, nb:newBadges()}; if(g.key==="S" && P.kg){ rdl.log.push({date:kf, wt:P.kg, ok:null}); if(rdl.log.length>400) rdl.log = rdl.log.slice(-400); saveRdl(); g.rq = 1; } }
    if(g.rq){ el.innerHTML = rdlAskHtml(); return; }
    if(!g.cheered){ g.cheered = true; cheer(); }
    el.innerHTML = celebrateHtml(P);
    return;
  }
  if(g.ask){
    el.innerHTML = '<div class="wrap"><div class="grow center"><h1>Routine unterbrechen?</h1><p class="muted mt8">'+esc(P.name)+', Übung '+(s.exi+1)+' von '+s.exn+'. Dein Stand ist gespeichert, du kannst heute jederzeit weitermachen.</p></div><div class="herobtns"><button class="primary big-btn" data-act="askback">Weitermachen</button><button data-act="asklater">Später fortsetzen</button><button class="ghost" data-act="askdrop">Routine verwerfen</button></div></div>';
    return;
  }
  var pct = Math.round(g.i / g.flat.length * 100), e = EX[s.ex], sl = sideLine(s,e), sm = g.how ? " sm" : "";
  /* ab 5.15: Kopf und Knöpfe stehen fest, nur der Teil dazwischen (.gs) scrollt. Die Stelle bleibt beim Neuzeichnen derselben Übung erhalten */
  var old = el.querySelector(".gs"), top = old && g.gsAt===g.i ? old.scrollTop : 0; g.gsAt = g.i;
  var h = '<div class="wrap run"><div class="row between nw"><span class="muted small">'+esc(P.name)+' · Übung '+(s.exi+1)+' von '+s.exn+'</span><button class="small ghost" data-act="close">Beenden</button></div>';
  h += segBar(s,pct);
  h += '<div class="grow center gs"><h1 class="gname">'+esc(e.name)+'</h1><p class="muted glabel">'+esc(s.label)+(s.sn>1 && s.bk==null && !P.xb && !P.mini && !/^(Aufwärmsatz|Satz \d)/.test(s.label)?' · '+(s.si+1)+' von '+s.sn:'')+(s.lv!=null && LV[s.ex] && s.ex!=="breath" && !P.kg ? ' · '+lvIcon(s.lv)+' '+LVN[s.lv] : '')+'</p>';
  if(sl){ h += '<p class="small m2-0"><b>'+esc(sl)+'</b></p>'; }
  var showFig = !g.how && FIG[s.ex] && !(g.phase==="run" && s.ex==="breath");
  h += '<div class="gstage'+(g.phase==="reps" && P.sk && s.q ? ' cntm' : '')+'">';
  if(showFig){ var fa = FIG[s.ex], mvg = !isHold(s.ex) && fa.length>1; h += mvg ? '<div class="gfig mv">'+fig(fa[0].p)+fig(fa[fa.length-1].p)+'</div>' : '<div class="gfig">'+fig(fa[fa.length-1].p)+'</div>'; }
  if(g.phase==="reps"){ h += '<div class="big'+sm+'">'+s.r+'<span style="font-size:36px"> Wdh.</span></div>'; }
  if(g.phase==="reps" && P.sk && s.q){ var cv = g.cnt && g.cnt[g.i]!=null ? g.cnt[g.i] : s.r; h += '<p class="small" style="margin:8px 0 6px"><b>'+esc(s.q)+'</b></p><div class="cnt" role="group" aria-label="Sauber gezählt"><button data-act="cnt" data-v="'+(cv-1)+'" aria-label="Eine weniger"'+(cv<=0?' disabled':'')+'>−</button><output aria-live="polite"><b>'+cv+'</b> von '+s.r+'</output><button data-act="cnt" data-v="'+(cv+1)+'" aria-label="Eine mehr"'+(cv>=s.r?' disabled':'')+'>+</button></div><p class="small muted m4-0">Stimmt die Zahl, einfach „Fertig“.</p>'; }
  else if(g.phase!=="reps"){ h += ringHtml(sm, !g.running ? "Pausiert" : g.phase==="ready" ? (g.sw?'Seite wechseln':s.rest?'Pause':'Gleich geht\'s los') : ''); }
  h += '</div>';
  if(s.p && e.paceNote){ h += '<p class="small m6-0"><b>'+esc(e.paceNote)+'</b></p>'; }
  if(g.phase==="run" && s.ex==="breath"){ var bpos = (s.s-g.left)%14; setTimeout(function(){ if(g && !g.fin) breathUpdate(g.flat[g.i]); }, 60); h += '<div class="breath"><div id="bcirc" class="bc '+(bpos===0?'':bpos<4?'in':bpos<8?'hold':'out')+'"></div><p id="bph" class="bph">'+(bpos<4?'Einatmen':bpos<8?'Halten':'Ausatmen')+'</p></div>'; }
  if(g.phase==="run" && hasPails(s)){ var ph = pailsPhase(s,g.left); h += ph ? '<div class="pails"><b>'+(ph===1?'Dagegen drücken':'In die Dehnung ziehen')+'</b><br>'+esc(PAILS[s.ex][ph-1])+'</div>' : '<p class="small muted m6-0">Ab 0:20 folgt Anspannen in der Endposition.</p>'; }
  h += '<p class="gcue">'+esc(e.cue)+'</p>';
  if(placeNote(s.ex)){ h += '<p class="small m6-0"><b>'+esc(placeNote(s.ex))+'</b></p>'; }
  if(g.how){
    h += '<div class="card tl mt14">'+figsHtml(s.ex)+'<p class="m12-0"><b>Startposition</b></p><p style="margin:2px 0 10px">'+esc(e.start)+'</p><b>Ausführung</b><ol class="plain">';
    e.how.forEach(function(x){ h += '<li>'+esc(x)+'</li>'; });
    h += '</ol>'+(s.lv!=null && LV[s.ex] ? '<p class="m8-0"><b>'+LVN[s.lv]+':</b> '+esc(LV[s.ex][s.lv])+'</p>' : '')+'<div class="note"><b>Typischer Fehler:</b> '+esc(e.mistake)+'</div>'+(e.easier ? '<div class="note"><b>Leichter:</b> '+esc(e.easier)+'</div>' : '')+(e.tip ? '<div class="note"><b>Tiefe:</b> '+esc(e.tip)+'</div>' : '')+'</div>';
  }
  h += '<div class="row" style="justify-content:center;margin-top:10px"><button class="small ghost" data-act="how">'+(g.how?"Ausführung verbergen":"Ausführung anzeigen")+'</button>';
  if(canSpeak()){ var vm = vmode(); h += '<button class="small ghost" data-act="vmode" aria-label="Ansage wechseln, aktuell '+VMN[vm]+'">Ansage: '+VMN[vm]+'</button>'; }
  h += '</div>';
  if(g.skipped && g.phase!=="reps" && !P.sk && !P.xb && !P.mini){ h += '<p class="small center m8-0" style="color:var(--bad)">Ausgelassen: Diese Routine zählt nicht für die Streak.</p>'; }
  h += '<p class="m8-0 muted small center'+(wakeState==="api"||wakeState==="nosleep"?' wok':'')+'" id="gwake">'+wakeText()+'</p></div>';
  h += nextHtml();
  if(g.phase==="reps"){
    h += '<div class="ctrl"><button data-act="prev">Zurück</button><button class="primary" data-act="next">Fertig</button><button data-act="skip">Auslassen</button></div>';
  } else {
    h += '<div class="ctrl"><button data-act="prev">Zurück</button><button class="'+(g.running?'primary':'resume')+'" data-act="pause">'+(g.running?ICOPAUSE+"Pause":ICOPLAY+"Weiter")+'</button>'+(g.phase==="ready"?'<button data-act="go">Starten</button>':'<button data-act="skip">Auslassen</button>')+'</div>';
  }
  el.innerHTML = h + '</div>';
  /* Passt es nicht ganz, stehen Figur und Ring nebeneinander. Gilt dann für die ganze Übung, damit nichts hin und her springt */
  var gs = el.querySelector(".gs"); if(g.tight===s.exi || (!g.how && gs.scrollHeight>gs.clientHeight+2)){ g.tight = s.exi; el.firstChild.classList.add("tight"); }
  if(top){ gs.scrollTop = top; }
}

/* ---------- Bildschirm anlassen ---------- */
var wl = null, ns = null, wakeState = "pending";
function wakeText(){
  if(wakeState==="api"||wakeState==="nosleep") return "Der Bildschirm bleibt während der Routine an.";
  if(wakeState==="pending") return "Prüfe Bildschirm-Sperre …";
  return "Dein Browser lässt die Sperre nicht zu. Stell die Display-Zeit am Handy vorübergehend auf 5 Minuten.";
}
function wakeUpd(){ var el=document.getElementById("gwake"); if(el){ el.textContent = wakeText(); el.classList.toggle("wok", wakeState==="api"||wakeState==="nosleep"); } }
function wakeFallback(){
  try{
    if(window.NoSleep){
      ns = ns || new window.NoSleep();
      var r = ns.enable();
      if(r && r.then){ r.then(function(){ wakeState="nosleep"; wakeUpd(); }, function(){ wakeState="none"; wakeUpd(); }); }
      else { wakeState="nosleep"; wakeUpd(); }
      return;
    }
  }catch(e){}
  wakeState="none"; wakeUpd();
}
function wakeOn(){
  wakeState = "pending";
  try{
    if(navigator.wakeLock && navigator.wakeLock.request){
      navigator.wakeLock.request("screen").then(function(l){
        wl = l; wakeState = "api"; wakeUpd();
        l.addEventListener("release", function(){ if(wl===l){ wl=null; } });
      }, function(){ wakeFallback(); });
      return;
    }
  }catch(e){}
  wakeFallback();
}
function wakeOff(){
  try{ if(wl){ wl.release(); wl=null; } }catch(e){}
  try{ if(ns){ ns.disable(); } }catch(e){}
}
document.addEventListener("visibilitychange", function(){
  if(g && !g.fin && document.visibilityState==="hidden" && hasProgress()){ saveResume(); }
  if(g && !g.fin && document.visibilityState==="visible"){ onTick(); }
  if(g && !g.fin && document.visibilityState==="visible" && wakeState==="api" && !wl){ wakeOn(); }
});

/* js/training.js – Reiter Training (ab 5.3): Trainingstage, Wahl des Skills (mit Tausch nach WOD), Pfad je Skill, Check,
   Skill-Einheit für den geführten Ablauf (PROGS.X), Karte „Vor der Stunde“ für Heute, Trainingstage in den Einstellungen.
   Skill-Einheiten zählen nicht für Streak und Wochenziel und landen nicht in mob.done. */

/* ---------- Zustand ---------- */
/* mob.train: days = Wochentage (0 = Sonntag), time = Beginn der Stunde, ovr[Tag] = "off" (kein Training) oder "extra" (zusätzlich),
   xt[Tag] = Uhrzeit des zusätzlichen Trainings (ab 5.4.2, fehlt bei älteren Einträgen) */
var train = store.get("mob.train",null) || {};
if(!Array.isArray(train.days)) train.days = [1,3,5];
if(!/^\d{2}:\d{2}$/.test(train.time||"")) train.time = "17:00";
if(!train.ovr || typeof train.ovr!=="object") train.ovr = {};
if(!train.xt || typeof train.xt!=="object") train.xt = {};
/* mob.skills: pair = aktive Skills, st[id] = Stufe 0–5 (6 = Leiter geschafft), since[id] = seit wann auf dieser Stufe,
   wt[id:stufe] = gewähltes Gegengewicht, checks = [{id, st, date, ok, l, r}], log = [{id, st, date, wt, c, n, all}],
   mini = [{date, st}] = 5 Min. Handstand (ab 5.6), jart = Art des Jerks ("jk" oder "sj"), oh = [{date, r}] Überkopf-Check,
   best = Bestwerte in kg (BESTS), bestLog = [{k, kg, date}] mit Verlauf, date null = aus der Zeit vor 5.8 */
var skills = store.get("mob.skills",null) || {};
if(!Array.isArray(skills.pair) || skills.pair.length!==2 || !SKILLS[skills.pair[0]] || !SKILLS[skills.pair[1]]) skills.pair = SKORDER.slice(0,2);
if(!skills.best || typeof skills.best!=="object") skills.best = {}; /* ab 5.3: eigene Bestwerte in kg, nur auf diesem Gerät */
["st","since","wt"].forEach(function(k){ if(!skills[k] || typeof skills[k]!=="object") skills[k] = {}; });
["checks","log","mini","oh","bestLog"].forEach(function(k){ if(!Array.isArray(skills[k])) skills[k] = []; });
if(!skills.pairSince) skills.pairSince = null;
function saveTrain(){ store.set("mob.train",train); }
function saveSkills(){ store.set("mob.skills",skills); }
var skView = null, skOpen = "", skChk = {}, skMsg = null, wodOpen = false;
var TRAIN_LEN = 60, TRAIN_PRE = 60;

/* ---------- Trainingstage ---------- */
function isRegDay(k){ return train.days.indexOf(keyToDate(k||dayKey()).getDay())>=0; }
function isTrainDay(k){ k = k||dayKey(); var o = train.ovr[k]; if(o==="off") return false; if(o==="extra") return true; return isRegDay(k); }
function trainOffToday(){ return isRegDay(dayKey()) && train.ovr[dayKey()]==="off"; }
/* Beginn heute: bei zusätzlichem Training die eigene Uhrzeit */
function trainAt(){ var k = dayKey(); return (train.ovr[k]==="extra" && train.xt[k]) || train.time; }
function trainMin(){ var p = trainAt().split(":"); return parseInt(p[0],10)*60 + parseInt(p[1],10); }
function timeTxt(t){ var p = (t||trainAt()).split(":"); return parseInt(p[0],10)+(p[1]!=="00"?":"+p[1]:"")+" Uhr"; }
/* null = keine Trainings-Empfehlung, "pre" = ab 1 Std. vor der Stunde, "post" = nach der Stunde bis zum Cool-down */
function trainPhase(){
  var k = dayKey(); if(!isTrainDay(k) || isDone(k,"C")) return null;
  if(train.ovr[k]==="extra" && !train.xt[k]) return isDone(k,"W") ? "post" : "pre"; /* zusätzliches Training ohne Uhrzeit (bis 5.4.1) */
  var now = new Date(), m = now.getHours()*60 + now.getMinutes(), t0 = trainMin();
  if(isDone(k,"W") || m >= t0 + TRAIN_LEN) return "post";
  if(m >= t0 - TRAIN_PRE) return "pre";
  return null;
}
/* Eingabe der Uhrzeit in „Dein Tag“. Vorbelegt: gespeicherte Uhrzeit, sonst die übliche Stunde, sonst die nächste volle Stunde */
var xtOpen = false;
function extraForm(){
  var k = dayKey(), now = new Date(), p = train.time.split(":"), late = now.getHours()*60+now.getMinutes() > parseInt(p[0],10)*60+parseInt(p[1],10);
  var t = train.xt[k] || (late ? z(Math.min(23,now.getHours()+1))+":00" : train.time), on = train.ovr[k]==="extra";
  return '<div class="xform" id="xform"><label for="xtime"><b>Zusätzliches Training heute um</b></label><input type="time" id="xtime" value="'+esc(t)+'" step="300"><div class="ctrl two" style="margin-top:10px"><button data-act="'+(on?'trainoff':'xtcancel')+'">'+(on?'Kein Training':'Abbrechen')+'</button><button class="primary" data-act="xtsave">'+(on?'Speichern':'Eintragen')+'</button></div></div>';
}
function nextTrainDay(){ var d = new Date(); for(var i=1;i<=7;i++){ var x = new Date(d); x.setDate(d.getDate()+i); if(isTrainDay(dayKey(x))) return x; } return null; }

/* ---------- Welcher Skill heute ---------- */
function skStage(id){ var v = skills.st[id]; return typeof v==="number" ? v : null; }
function skLogsToday(id){ var k = dayKey(); return skills.log.filter(function(l){ return l.date===k && (!id || l.id===id); }); }
function skDoneToday(id){ return skLogsToday(id).length>0; }
function skOther(id){ return skills.pair[0]===id ? skills.pair[1] : skills.pair[0]; }
/* Im Wechsel: der Skill, der zuletzt nicht dran war */
function skPlanned(){
  var last = null;
  for(var i=skills.log.length-1;i>=0;i--){ var l = skills.log[i]; if(l.date!==dayKey() && skills.pair.indexOf(l.id)>=0){ last = l.id; break; } }
  return last ? skOther(last) : skills.pair[0];
}
function wodLoad(grp){ var s = 0; wod.mv.forEach(function(id){ var m = MV[id], lp = m && LOADP[m.p]; if(lp && lp[grp]) s += lp[grp]; }); return s; }
function wodLoaders(grp){ return wod.mv.filter(function(id){ var m = MV[id], lp = m && LOADP[m.p]; return lp && (lp[grp]||0)>=2; }).map(function(id){ return MV[id].n; }); }
/* {id, swapped, why}: heute schon gemacht hat Vorrang, sonst Plan, getauscht wenn das WOD die Gruppe stark belastet */
function todaySkill(){
  var dl = skLogsToday(); if(dl.length) return {id:dl[dl.length-1].id, swapped:false};
  var p = skPlanned(), o = skOther(p), gp = SKILLS[p].grp, go = SKILLS[o].grp, lp = wodLoad(gp);
  if(lp >= SKSWAP && wodLoad(go) < lp){ return {id:o, swapped:true, planned:p, why:wodLoaders(gp)}; }
  return {id:p, swapped:false};
}
function swapHint(ts){
  if(!ts.swapped) return "";
  var nd = nextTrainDay(), w = ts.why.slice(0,2).join(" und ");
  return '<div class="hint">Getauscht: Im WOD '+(ts.why.length>1?'sind ':'ist ')+esc(w||SKGRP[SKILLS[ts.planned].grp])+', deshalb heute '+esc(SKILLS[ts.id].n)+'. '+esc(SKILLS[ts.planned].n)+' kommt '+(nd?'am '+DAYS[nd.getDay()]:'beim nächsten Training')+'.</div>';
}

/* ---------- Bereitschaft und Check ---------- */
function skSince(id){ return skills.since[id] || null; }
function daysFrom(k){ return k ? Math.floor((keyToDate(dayKey())-keyToDate(k))/86400000) : 0; }
function skCheckDue(id){ var s = skSince(id); return skStage(id)!=null && skStage(id)<6 && !!s && daysFrom(s) >= SKCHECK; }
function skCheckDate(id){ var s = skSince(id); if(!s) return null; var d = keyToDate(s); d.setDate(d.getDate()+SKCHECK); return dayKey(d); }
/* Bereit, wenn in der letzten Einheit auf dieser Stufe mindestens 90 % der gezählten Wiederholungen in den Ziel-Übungen sauber waren */
function skRatio(l){ var c = 0, n = 0, st = SKILLS[l.id].st[l.st]; if(!st) return 0; st.sess.forEach(function(b,bi){ if(b.crit && l.n && l.n[bi]){ c += l.c[bi]||0; n += l.n[bi]; } }); return n ? c/n : 0; }
function skReady(id){
  var st = skStage(id); if(st==null || st>=6) return false;
  var ls = skills.log.filter(function(l){ return l.id===id && l.st===st; });
  return ls.length>0 && skRatio(ls[ls.length-1]) >= 0.9;
}
function skWeight(id){ var st = skStage(id), S = SKILLS[id].st[st]; if(!S || !S.wt) return null; var w = skills.wt[id+":"+st]; return typeof w==="number" ? w : S.wt; }
function kg(w){ return String(w).replace(".",",")+" kg"; }

/* ---------- Skill-Einheit als Ablauf (PROGS.X) ---------- */
/* Aufwärmen: feste Übungen, dazu ab 5.6 prepIf bei Schwäche (unter Stufe 4) im letzten Selbsttest */
function prepItems(id){
  var S = SKILLS[id], t = latestTest(), sc = t ? regScores(t) : {};
  return (S.prepIf||[]).filter(function(p){ return sc[p.reg]!=null && sc[p.reg]<3; }).map(function(p){ return {ex:p.ex, lv:null, steps:[{l:p.l, s:45}]}; })
    .concat(S.prep.map(function(ex){ return {ex:ex, lv:null, steps:prepSteps(ex)}; }))
    .concat((S.prepSets||[]).map(function(b){ return blockItem(b,null,null).item; })); /* ab 5.8: Aufwärmen mit Sätzen */
}
function prepSteps(ex){ return EX[ex].side ? [{l:"Links", s:30},{l:"Rechts", s:30}] : [{l:"Zum Aufwärmen", s:45}]; }
function buildSkill(id){ PROGS.X = skillProg(id); return PROGS.X; }
/* Gewicht eines Bausteins: feste kg (Open-Rx) oder Prozent vom eigenen OHS-Bestwert, auf 2,5 kg gerundet */
function blockKg(b){
  if(b.kg) return kg(b.kg);
  if(b.pct){
    var ref = bRef(b), bw = skills.best[ref], r = function(p){ return Math.round(bw*p/100/2.5)*2.5; };
    if(!bw) return b.no || b.pct+(b.pct2?" bis "+b.pct2:"")+" % vom "+BESTS.filter(function(x){ return x[0]===ref; })[0][2]+"-Bestwert";
    return b.pct2 && r(b.pct2)!==r(b.pct) ? String(r(b.pct)).replace(".",",")+" bis "+kg(r(b.pct2)) : kg(r(b.pct));
  }
  return "";
}
/* ab 5.8: Jerk nach Wahl, Übung und Bestwert je nach gewählter Art */
var JART = {jk:["Push/Power Jerk","sk_pjerk"], sj:["Split Jerk","sk_sjerk"]};
function jart(){ return JART[skills.jart] ? skills.jart : "jk"; }
function bRef(b){ return b.art ? jart() : b.ref||"ohs"; }
function bEx(b){ return b.art ? JART[jart()][1] : b.ex; }
function skillProg(id){
  var S = SKILLS[id], st = skStage(id), L = S.st[Math.min(st==null?0:st,5)], items = [], w = skWeight(id), secs = 0;
  prepItems(id).forEach(function(it){ items.push(it); it.steps.forEach(function(x){ secs += (x.s ? x.s+10 : 15+x.r*6) + (x.rest||0); }); });
  L.sess.forEach(function(b,bi){ var r = blockItem(b,bi,w); items.push(r.item); secs += r.secs; });
  return {name:S.s+"-Einheit", min:Math.max(5,Math.round(secs/60)), items:items, sk:id, st:st, wt:w, art:L.art?jart():null, home:false};
}
/* Ein Baustein mit Sätzen, Seiten und Pausen. bi = Nummer für skills.log, null = wird nicht gezählt */
function blockItem(b, bi, w){
  var secs = 0;
  var steps = [], sides = b.side ? ["Links","Rechts"] : [""];
  for(var n=1;n<=b.sets;n++){
    sides.forEach(function(sd,si){
      var parts = [sd, b.sets>1 ? "Satz "+n+" von "+b.sets : "", b.lab||"", blockKg(b)].filter(Boolean);
      if(b.ex==="sk_pistolcw" && w) parts.push(kg(w));
      var lab = parts.length ? parts.join(" · ") : (b.r ? (b.r>1?"Am Stück":"Versuch") : "Halten");
      var x = {l:lab, bk:bi, q:b.q||null}; if(b.s){ x.s = b.s; secs += b.s + 10; } else { x.r = b.r; secs += 15 + b.r*(b.rt || (b.ex==="sk_kickup"||b.ex==="sk_freehs"||b.ex==="sk_hswalk"||b.ex==="sk_walkstop"?12:5)); }
      if(n>1 && si===0 && b.rest){ x.rest = b.rest; secs += b.rest; }
      if(n===1 && si===0 && b.pre){ x.rest = b.pre; secs += b.pre; }
      steps.push(x);
    });
  }
  return {item:{ex:bEx(b), lv:LV[b.ex] && bi!=null ? levelOf(b.ex,weakness()) : null, steps:steps, bonus:!!b.bonus}, secs:secs};
}
function startSkill(id){ buildSkill(id); startGuide("X"); }
/* ---------- 5 Min. Handstand (ab 5.6, PROGS.H): freiwillig nach der Einheit des anderen Skills ---------- */
function miniDone(k){ k = k||dayKey(); return skills.mini.some(function(m){ return m.date===k; }); }
/* Nicht nach einer Handstand-Einheit, nicht ohne gewählte Stufe und nicht, wenn das WOD viel Drücken über Kopf hat (gleiche Grenze wie beim Tausch) */
function miniOk(){ return skills.pair.indexOf("hsw")>=0 && skStage("hsw")!=null && todaySkill().id!=="hsw" && !skDoneToday("hsw") && !miniDone() && wodLoad("push")<SKSWAP; }
function miniProg(){
  var st = Math.min(skStage("hsw")||0,5), items = [], secs = 0;
  HSMINI[Math.min(st,HSMINI.length-1)].forEach(function(b){ var r = blockItem(b,null,null); items.push(r.item); secs += r.secs; });
  return {name:"5 Min. Handstand", min:Math.round(secs/60), items:items, mini:true, st:st, home:false};
}
function startMini(){ PROGS.H = miniProg(); startGuide("H"); }
function miniOfferBtn(){ return miniOk() ? '<button class="big-btn stk" data-act="ministart">+ 5 Min. Handstand<span class="small">'+esc(miniProg().items.slice(1).map(function(it){ return EX[it.ex].name; }).join(", "))+'</span></button>' : ''; }
function miniFinHtml(){
  var P = PROGS.H, all = g.flat.every(function(x,ix){ return g.ok[ix]; });
  if(!g.saved){ if(all && !miniDone()){ skills.mini.push({date:dayKey(), st:P.st}); if(skills.mini.length>400) skills.mini = skills.mini.slice(-400); saveSkills(); } g.saved = true; }
  var h = '<div class="wrap"><div class="grow center"><p class="eyebrow" style="margin:0">'+esc(P.name)+'</p>';
  h += all ? '<h1>Handstand geschafft</h1><p class="muted" style="margin-top:8px">Steht im Verlauf unter Training, HSW, Übungen.</p>' : '<h1>Nicht gezählt</h1><p class="muted" style="margin-top:8px">Du hast Übungen ausgelassen. In den Verlauf kommt nur, was bis zum Ende läuft.</p>';
  h += '<p class="muted small" style="margin-top:12px">Zählt nicht für Streak, Wochenziel und Stufen-Check.</p></div>';
  return h + '<div class="herobtns">'+xOfferBtn()+'<button class="primary big-btn" data-act="finish">Schließen</button></div></div>';
}

/* Ende der Einheit: Zählung speichern (einmal), kein Eintrag in mob.done, keine Streak */
function saveSkillLog(){
  var P = PROGS.X, c = {}, n = {};
  g.flat.forEach(function(s,i){ if(s.bk==null || !s.q) return; if(g.cnt && g.cnt[i]!=null){ c[s.bk] = (c[s.bk]||0) + g.cnt[i]; n[s.bk] = (n[s.bk]||0) + s.r; } });
  var all = g.flat.every(function(x,ix){ return g.ok[ix]; });
  var l = {id:P.sk, st:P.st, date:dayKey(), c:c, n:n, all:all}; if(P.wt) l.wt = P.wt; if(P.art) l.art = P.art;
  skills.log.push(l); if(skills.log.length>400) skills.log = skills.log.slice(-400);
  if(!skills.pairSince) skills.pairSince = dayKey();
  saveSkills();
  return l;
}
function skillFinHtml(){
  var P = PROGS.X, S = SKILLS[P.sk], L = S.st[P.st];
  if(!g.saved){ g.log = saveSkillLog(); g.saved = true; }
  var l = g.log, h = '<div class="wrap"><div class="grow center"><p class="eyebrow" style="margin:0">'+esc(S.n)+' · Stufe '+(P.st+1)+' von 6</p><h1>Einheit geschafft</h1>';
  var rows = L.sess.map(function(b,bi){ if(!l.n[bi]) return ''; return '<div class="crow"><span>'+esc(EX[g.flat.filter(function(x){ return x.bk===bi; })[0].ex].name)+'</span><b>'+l.c[bi]+' von '+l.n[bi]+'</b></div>'; }).join('');
  h += rows ? '<div class="card" style="text-align:left;margin-top:14px"><h3>Sauber gezählt</h3>'+rows+'</div>' : '<p class="muted" style="margin-top:8px">Ohne Zählung gespeichert.</p>';
  var ready = skReady(P.sk);
  if(ready){ h += '<div class="hint" style="text-align:left;margin-top:12px">Du hast das Ziel der Stufe heute fast oder ganz erreicht. Mach den Check, wenn du frisch bist, gern gleich beim nächsten Mal vor der Stunde.</div>'; }
  h += '<p class="muted small" style="margin-top:12px">Skill-Einheiten zählen nicht für Streak und Wochenziel.</p></div>';
  h += '<div class="herobtns">'+(ready?'<button class="primary big-btn" data-act="skchkgo" data-v="'+P.sk+'">Check ansehen</button>':'')+miniOfferBtn()+xOfferBtn()+'<button class="'+(ready?'':'primary big-btn')+'" data-act="finish">Schließen</button></div></div>';
  return h;
}

/* ---------- Heute: Karte vor und nach der Stunde ---------- */
var ICO = {skill:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/></svg>',
  mob:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M4 9l8 2 8-2M12 11v4l-4 6M12 15l4 6"/></svg>'};
function recRow(ic, title, meta, act, v, ok){ return '<button class="recrow" data-act="'+act+'" data-v="'+v+'"><span class="ic">'+ICO[ic]+'</span><span class="mt"><b>'+esc(title)+'</b><br><span class="muted small">'+esc(meta)+'</span></span>'+(ok?'<span class="tag ok">Geschafft</span>':'<span class="go" aria-hidden="true">›</span>')+'</button>'; }
function skRow(ts){
  var id = ts.id, st = skStage(id), ok = skDoneToday(id);
  var meta = ok ? "heute geschafft" : st==null ? "Startstufe wählen, ca. 10 Min." : st>=6 ? "Leiter geschafft" : "ca. "+skillProg(id).min+" Min. · Stufe "+(st+1)+" von 6";
  return recRow("skill", SKILLS[id].s+"-Einheit", meta, "goskill", id, ok);
}
function trainHero(ph){
  var k = dayKey(), ts = todaySkill(), wOk = isDone(k,"W");
  var h = '<div class="card hero" style="padding-bottom:4px">';
  if(ph==="pre"){
    h += '<p class="eyebrow" style="margin:0">'+(train.ovr[k]==="extra"?'Zusätzliches Training'+(train.xt[k]?' · '+timeTxt():''):'Vor der Stunde · '+timeTxt())+'</p><h2 style="margin:2px 0 4px">Skill und Warm-up</h2>';
    h += skRow(ts);
    if(skDoneToday()) h += xRow();
    h += recRow("mob","Warm-up zum WOD", wodMinOf("w")+" Min. · danach in die Stunde"+(wod.mv.length?"":" · WOD oben eintragen"), "gowod", "w", wOk);
  } else {
    h += '<p class="eyebrow" style="margin:0">Nach der Stunde</p><h2 style="margin:2px 0 4px">Cool-down</h2>';
    h += recRow("mob","Cool-down zum WOD", wodMinOf("c")+" Min."+(wod.mv.length?" · passend zu "+wod.mv.slice(0,3).map(function(id){ return MV[id].n; }).join(", "):" · WOD oben eintragen"), "gowod", "c", false);
    if(skDoneToday()) h += recRow("skill", SKILLS[ts.id].n+"-Einheit", "heute geschafft", "goskill", ts.id, true);
    if(skDoneToday() || xDoneToday()) h += xRow();
    if(wOk) h += recRow("mob","Warm-up","heute geschafft","gowod","w",true);
  }
  h += '</div>';
  if(ph==="pre" && !skDoneToday()) h += swapHint(ts);
  return h;
}
function wodMinOf(m){ return (wod.mins && wod.mins[m]) || wod.min || 10; }
/* Hinweis auf Trainingstagen ohne Training und auf anderen Tagen */
function trainNote(){
  var k = dayKey();
  if(trainOffToday()){ var nd = nextTrainDay(); return '<div class="card"><div class="row between" style="flex-wrap:nowrap"><p class="small" style="margin:0"><b>Heute kein Training.</b> '+esc(SKILLS[todaySkill().id].n)+' kommt '+(nd?'am '+DAYS[nd.getDay()]:'beim nächsten Training')+'.</p><button class="small ghost" data-act="trainon">Doch Training</button></div></div>'; }
  return "";
}

/* ---------- Reiter Training ---------- */
function segbar6(id){ var st = skStage(id)||0, h = '<div class="segbar" aria-hidden="true">'; for(var i=0;i<6;i++){ h += '<i'+(i===st?' class="cur"':'')+'><b style="width:'+(i<st?100:0)+'%"></b></i>'; } return h+'</div>'; }
function skTag(id){
  var ts = todaySkill();
  if(isTrainDay() && ts.id===id) return skDoneToday(id) ? '<span class="tag ok">heute geschafft</span>' : '<span class="tag">heute dran</span>';
  var wk = weekPlan().filter(function(d){ return d.k>dayKey() && d.id===id; })[0];
  return wk ? '<span class="tag grp">'+DAYS[keyToDate(wk.k).getDay()]+'</span>' : '';
}
function trainView(){
  var ids = skills.pair.slice(), cur = sub.train;
  if(cur!=="all" && cur!=="extra" && ids.indexOf(cur)<0){ cur = isTrainDay() ? todaySkill().id : ids[0]; }
  var h = topnav("train", ids.map(function(id){ return [id, SKILLS[id].s]; }).concat([["extra","Zusatz"],["all","Alle Skills"]]), cur, "Training");
  if(cur==="all") return h + allSkillsView();
  if(cur==="extra") return h + extraView();
  if(skView && skView.id===cur){ return h + (skView.k==="chk" ? checkView(cur) : skView.k==="oh" ? ohView(cur) : skExView(cur)); }
  return h + pathView(cur);
}
function pickStageView(id){
  var S = SKILLS[id], h = '<div class="stack"><div class="card"><p class="eyebrow" style="margin:0">'+esc(SKGRP[S.grp])+'</p><h3 style="margin:2px 0 4px">Wo stehst du gerade?</h3><p class="muted small" style="margin:0">Wähl die erste Stufe, deren Ziel du noch nicht sicher schaffst. Du kannst das später am Pfad ändern.</p></div><div class="card" style="padding-top:6px;padding-bottom:6px">';
  S.st.forEach(function(s,i){ h += '<button class="recrow" data-act="skpick" data-k="'+id+'" data-v="'+i+'"><span class="pdot" style="flex:0 0 36px">'+(i+1)+'</span><span class="mt"><b>'+esc(s.n)+'</b><br><span class="small muted">'+esc(s.c)+'</span></span><span class="go" aria-hidden="true">›</span></button>'; });
  return h + '</div></div>';
}
function mobHint(id){
  var S = SKILLS[id], t = latestTest(); if(!t) return '';
  var sc = regScores(t), regs = [S.mob.reg, S.mob.reg2].filter(Boolean), low = regs.filter(function(r){ return sc[r]!=null && sc[r]<3; });
  if(!low.length) return '';
  return '<div class="hint">'+esc(S.n)+' braucht '+esc(S.mob.t)+'. Im letzten Selbsttest: '+low.map(function(r){ return esc(REG[r])+' '+RAMP[sc[r]]; }).join(', ')+'. Das kann bremsen. Die Schwerpunkte legt weiter der Selbsttest fest.</div>';
}
function pathView(id){
  var S = SKILLS[id], st = skStage(id);
  if(st==null) return pickStageView(id);
  var ts = todaySkill(), isToday = isTrainDay() && ts.id===id, okToday = skDoneToday(id);
  var h = '<div class="row between" style="margin:-4px 0 8px"><span class="muted small">'+esc(SKGRP[S.grp])+'</span>'+skTag(id)+'</div>';
  if(skMsg && skMsg.id===id){ h += '<div class="card good" style="margin-bottom:12px">'+skMsg.h+'</div>'; skMsg = null; }
  h += '<div class="path">';
  S.st.forEach(function(s,i){
    var c = i<st ? 'done' : i===st ? 'cur' : 'lock';
    h += '<div class="pnode '+c+'"><span class="pdot" aria-hidden="true">'+(i<st?'✓':i+1)+'</span><div class="pbody">';
    if(c==='cur'){
      h += '<div class="card" style="padding:12px 14px"><p class="eyebrow" style="margin:0">Stufe '+(i+1)+' · jetzt · Einheit ca. '+skillProg(id).min+' Min.</p><h3 style="margin:2px 0 4px">'+esc(s.n)+'</h3><p class="small" style="margin:0"><b>Ziel:</b> '+esc(s.c)+'</p>';
      if(S.oh && !skills.oh.length && !skills.log.some(function(l){ return l.id===id; })){ h += '<div class="hint" style="margin-top:10px">Vor der ersten Einheit: Der Überkopf-Check zeigt in 2 Min., was deine Arme über Kopf bremst. Freiwillig.</div>'; }
      if(s.art){ h += '<div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap"><span class="small muted">Heute</span>'+["jk","sj"].map(function(a){ return '<button class="chip" data-act="skart" data-v="'+a+'" aria-pressed="'+(jart()===a)+'" style="padding:4px 12px">'+JART[a][0]+'</button>'; }).join('')+'</div>'; }
      h += bestCard(id, i);
      if(s.wt){ var w = skWeight(id); h += '<div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap"><span class="small muted">Gegengewicht</span>'+SKWT.map(function(x){ return '<button class="chip" data-act="skwt" data-k="'+id+'" data-v="'+x+'" aria-pressed="'+(w===x)+'" style="padding:4px 12px">'+kg(x)+'</button>'; }).join('')+'</div>'; }
      var P = skillProg(id);
      if(okToday){ h += '<p class="small" style="margin:10px 0 0"><span class="tag ok">Heute geschafft</span></p><button class="big-btn" data-act="skstart" data-v="'+id+'" style="margin-top:8px">Nochmal starten</button>'; }
      else { h += '<button class="'+(isToday?'primary ':'')+'big-btn" data-act="skstart" data-v="'+id+'" style="margin-top:10px">'+(isToday?'Einheit starten':'Einheit jetzt starten')+'</button>'; }
      var rd = skReady(id), due = skCheckDue(id);
      if(rd){ h += '<p class="small" style="margin:10px 0 0"><b>Bereit für den Check:</b> Die letzte Einheit lag am Ziel.</p>'; }
      else if(due){ h += '<p class="small" style="margin:10px 0 0"><b>Check fällig:</b> 4 Wochen auf dieser Stufe.</p>'; }
      h += '<div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="small'+(rd||due?' primary':'')+'" data-act="skchkgo" data-v="'+id+'">Check machen</button><button class="small ghost" data-act="skexgo" data-v="'+id+'">Übungen</button>'+(S.oh?'<button class="small ghost" data-act="skohgo" data-v="'+id+'">Überkopf-Check</button>':'')+'</div></div>';
    } else {
      var open = skOpen===id+":"+i;
      h += '<button class="pnt" data-act="sknode" data-v="'+id+':'+i+'" aria-expanded="'+open+'"><b'+(c==='lock'?' class="muted"':'')+'>'+esc(s.n)+'</b>'+(open?'<span class="small muted" style="display:block;margin-top:2px">Ziel: '+esc(s.c)+'</span>':'')+'</button>';
      if(open){ h += '<button class="small ghost" data-act="skpick" data-k="'+id+'" data-v="'+i+'" style="margin:4px 0 6px">Hier weitermachen</button>'; }
    }
    h += '</div></div>';
  });
  h += '</div>';
  if(st>=6){ h += '<div class="card good"><h3>Leiter geschafft</h3><p style="margin:4px 0 0">Alle 6 Stufen erreicht. Halte den Skill mit Laufversuchen oder Wiederholungen im WOD frisch.</p></div>'; }
  var cd = skCheckDate(id);
  h += mobHint(id);
  if(st<6) h += '<p class="muted small" style="margin:8px 0 0">'+(cd && !skCheckDue(id) ? 'Nächster Check spätestens '+esc(fmt(cd))+'. ' : '')+'Stufe antippen zeigt das Ziel.</p>';
  return h;
}
function skExView(id){
  var S = SKILLS[id], st = Math.min(skStage(id)||0,5), L = S.st[st], wk = weakness();
  var h = '<div class="stack"><div class="row between"><button class="small ghost" data-act="skback">‹ Zurück</button><span class="tag grp">Stufe '+(st+1)+' von 6</span></div>';
  h += '<div class="card"><h3>'+esc(L.n)+'</h3><p class="small" style="margin:4px 0 0"><b>Ziel:</b> '+esc(L.c)+'</p></div>';
  h += '<p class="eyebrow" style="margin:4px 0 0">Aufwärmen</p>'+prepItems(id).map(function(it){ return exCard(it.ex,wk); }).join('');
  h += '<p class="eyebrow" style="margin:8px 0 0">Einheit</p>';
  L.sess.forEach(function(b){ h += '<p class="small muted" style="margin:6px 0 -4px">'+b.sets+' × '+(b.s?b.s+' Sek.':b.r+(b.r===1?' Wdh.':' Wdh.'))+(b.side?' pro Seite':'')+(b.rest?' · '+b.rest+' Sek. Pause':'')+(b.bonus?' · nur wenn Zeit ist':'')+'</p>'+exCard(bEx(b),wk); });
  var ch = skills.checks.filter(function(c){ return c.id===id; }).slice(-5).reverse();
  var ls = skills.log.filter(function(l){ return l.id===id; }).slice(-5).reverse(), mi = id==="hsw" ? skills.mini.slice(-5).reverse() : [];
  if(ch.length || ls.length || mi.length){
    h += '<div class="card"><h3>Verlauf</h3>';
    ch.forEach(function(c){ h += '<div class="crow"><span>Check Stufe '+(c.st+1)+'</span><span class="small '+(c.ok?'':'muted')+'">'+esc(fmt(c.date))+' · '+(c.ok?'geschafft':'noch nicht')+'</span></div>'; });
    ls.forEach(function(l){ var r = skRatio(l); h += '<div class="crow"><span>Einheit Stufe '+(l.st+1)+(l.wt?' · '+kg(l.wt):'')+(JART[l.art]?' · '+JART[l.art][0]:'')+'</span><span class="small muted">'+esc(fmt(l.date))+(r?' · '+Math.round(r*100)+' % sauber':'')+'</span></div>'; });
    mi.forEach(function(m){ h += '<div class="crow"><span>5 Min. Handstand</span><span class="small muted">'+esc(fmt(m.date))+'</span></div>'; });
    h += '</div>';
  }
  return h + '</div>';
}
function checkView(id){
  var S = SKILLS[id], st = skStage(id), L = S.st[st], two = !!L.side;
  var h = '<div class="stack"><div class="row between"><button class="small ghost" data-act="skback">‹ Zurück</button><span class="tag grp">Check</span></div>';
  h += '<div class="card"><p class="eyebrow" style="margin:0">Stufe '+(st+1)+' von 6</p><h3 style="margin:2px 0 6px">'+esc(L.n)+'</h3><p style="margin:0"><b>Kriterium:</b> '+esc(L.c)+'</p><p class="muted small" style="margin:8px 0 0">Aufgewärmt und frisch testen, am besten vor der Stunde. Zählt nur, was sauber war.</p></div>';
  h += '<div class="card"><h3>Geschafft?</h3>';
  if(two){ h += '<div class="seg" style="margin-top:10px"><button data-act="skck" data-v="l" aria-pressed="'+!!skChk.l+'">Linkes Bein</button><button data-act="skck" data-v="r" aria-pressed="'+!!skChk.r+'">Rechtes Bein</button></div><p class="muted small" style="margin:8px 0 0">Beide Beine müssen es schaffen.</p>'; }
  else { h += '<div class="seg" style="margin-top:10px"><button data-act="skck" data-v="y" aria-pressed="'+(skChk.y===true)+'">Ja, geschafft</button><button data-act="skck" data-v="n" aria-pressed="'+(skChk.y===false)+'">Noch nicht</button></div>'; }
  var can = two || skChk.y!=null;
  h += '<button class="primary big-btn" data-act="sksave" data-v="'+id+'" style="margin-top:12px"'+(can?'':' disabled')+'>Ergebnis speichern</button></div>';
  return h + '</div>';
}
function saveCheck(id){
  var st = skStage(id), L = SKILLS[id].st[st], ok = L.side ? !!(skChk.l && skChk.r) : skChk.y===true;
  var c = {id:id, st:st, date:dayKey(), ok:ok}; if(L.side){ c.l = !!skChk.l; c.r = !!skChk.r; }
  skills.checks.push(c);
  if(ok){ skills.st[id] = st+1; skills.since[id] = dayKey(); var N = SKILLS[id].st[st+1];
    skMsg = {id:id, h: N ? '<p class="eyebrow" style="margin:0">Stufe '+(st+2)+' freigeschaltet</p><h3 style="margin:2px 0 4px">'+esc(N.n)+'</h3><p style="margin:0">Ab der nächsten Einheit gelten die neuen Übungen.</p>' : '<h3>Leiter geschafft</h3><p style="margin:4px 0 0">Alle 6 Stufen von '+esc(SKILLS[id].n)+' erreicht.</p>'}; }
  else { skills.since[id] = dayKey(); skMsg = {id:id, h:'<h3>Noch nicht</h3><p style="margin:4px 0 0">Du bleibst auf Stufe '+(st+1)+'. Nächster Check spätestens in 4 Wochen, früher, wenn die Einheiten am Ziel liegen.</p>'}; }
  saveSkills(); skChk = {}; skView = null;
}
/* Wochenplan: erledigte Einheiten, heute, danach im Wechsel */
function weekPlan(){
  var days = weekDays(0), out = [], today = dayKey(), nxt = null;
  days.forEach(function(k){
    var d = {k:k, tr:isTrainDay(k), id:null};
    var l = skills.log.filter(function(x){ return x.date===k; });
    if(l.length){ d.id = l[l.length-1].id; d.done = true; }
    else if(k===today && d.tr){ d.id = todaySkill().id; }
    else if(k>today && d.tr){ if(!nxt){ nxt = skPlanned(); } d.id = nxt; nxt = skOther(nxt); }
    if(k===today && d.id){ nxt = skOther(d.id); }
    out.push(d);
  });
  return out;
}
function allSkillsView(){
  var today = dayKey(), wp = weekPlan();
  var h = '<div class="stack">';
  var due = skPairEdit ? null : skPairDue(), sg = due ? skSuggest() : null;
  if(due){
    h += '<div class="card"><p class="eyebrow" style="margin:0">'+esc(due)+'</p><h3 style="margin:2px 0 4px">Zeit für ein neues Paar?</h3>';
    if(sg){ h += '<p class="small" style="margin:0">Vorschlag: <b>'+esc(SKILLS[sg[0]].n)+'</b> und <b>'+esc(SKILLS[sg[1]].n)+'</b>, zwei Gruppen, die zuletzt am längsten nicht dran waren.</p><button class="primary big-btn" data-act="skpairset" data-v="'+sg.join(",")+'" style="margin-top:10px">Vorschlag übernehmen</button>'; }
    h += '<div class="row" style="margin-top:8px"><button class="small" data-act="skpairedit">Selbst wählen</button><button class="small ghost" data-act="skpairkeep">Weiter wie bisher</button></div></div>';
  }
  h += '<div class="card" style="padding:12px"><p class="eyebrow" style="margin:0 0 8px">Diese Woche</p><div class="skweek">';
  wp.forEach(function(d){ var dt = keyToDate(d.k); h += '<div class="'+(d.tr?'tr ':'')+(d.k===today?'today':'')+'">'+DAYS[dt.getDay()].slice(0,2)+'<br>'+dt.getDate()+'.<i>'+(d.id?(d.done?'✓ ':'')+esc(SKILLS[d.id].s2):'')+'</i></div>'; });
  h += '</div><p class="muted small" style="margin:8px 0 0">Im Wechsel, eine Einheit pro Training. Belastet das WOD die Gruppe des geplanten Skills, tauscht die App. Trainingstage in den Einstellungen.</p></div>';
  h += '<div class="card" style="padding-bottom:4px"><h3>Aktives Paar</h3>';
  skills.pair.forEach(function(id){ var st = skStage(id); h += '<button class="recrow" data-act="sub" data-k="train" data-v="'+id+'"><span class="mt"><b>'+esc(SKILLS[id].n)+'</b> <span class="muted small">· '+(st==null?'Startstufe wählen':st>=6?'geschafft':'Stufe '+(st+1)+' von 6')+(skReady(id)||skCheckDue(id)?' · Check':'')+'</span><span style="display:block;margin-top:6px">'+segbar6(id)+'</span></span><span class="go" aria-hidden="true">›</span></button>'; });
  h += '</div>';
  if(skPairEdit) return h + pairEditCard() + '</div>';
  h += '<div class="card"><div class="row between"><h3>Weitere Skills</h3>'+(due?'':'<button class="small ghost" data-act="skpairedit">Paar wählen</button>')+'</div><p class="muted small" style="margin:4px 0 2px">Kommen ins Paar, wenn ein Skill geschafft ist oder nach '+SKPAIRWK+' Wochen. Immer zwei aus verschiedenen Gruppen, damit sich die Belastung verteilt.</p>';
  SKORDER.filter(function(id){ return skills.pair.indexOf(id)<0; }).forEach(function(id){ var st = skStage(id); h += '<div class="crow"><span>'+esc(SKILLS[id].n)+(st!=null?' <span class="small muted">· '+(st>=6?'geschafft':'Stufe '+(st+1))+'</span>':'')+'</span><span class="tag grp">'+esc(SKGRP[SKILLS[id].grp])+'</span></div>'; });
  SKLATER.forEach(function(l){ h += '<div class="crow"><span class="muted">'+esc(l[0])+' <span class="small">· kommt später</span></span><span class="tag grp">'+esc(SKGRP[l[1]])+'</span></div>'; });
  return h + '</div></div>';
}

/* ---------- Paarwechsel: Vorschlag, selbst wählen oder weiter wie bisher ---------- */
var skPairEdit = false, skPairSel = [];
function skLastAct(id){ for(var i=skills.log.length-1;i>=0;i--){ if(skills.log[i].id===id) return skills.log[i].date; } return ""; }
function skPairDue(){
  var done6 = skills.pair.filter(function(id){ return skStage(id)>=6; })[0];
  if(done6) return SKILLS[done6].n+" ist geschafft";
  var ps = skills.pairSince; if(ps && daysFrom(ps) >= SKPAIRWK*7) return "Das Paar läuft seit "+SKPAIRWK+" Wochen";
  return "";
}
/* Zwei noch nicht geschaffte Skills aus verschiedenen Gruppen, die am längsten nicht dran waren (nie geübt zuerst) */
function skSuggest(){
  var c = SKORDER.filter(function(id){ return (skStage(id)||0) < 6; }).sort(function(a,b){ var x = skLastAct(a), y = skLastAct(b); return x===y ? SKORDER.indexOf(a)-SKORDER.indexOf(b) : (x<y?-1:1); });
  var a = c[0]; if(!a) return null;
  var b = c.filter(function(id){ return SKILLS[id].grp!==SKILLS[a].grp; })[0];
  return b ? [a,b] : null;
}
function pairEditCard(){
  var h = '<div class="card"><h3>Paar wählen</h3><p class="muted small" style="margin:4px 0 8px">Zwei Skills aus verschiedenen Gruppen. Wählst du einen aus derselben Gruppe, ersetzt er den anderen.</p>';
  SKORDER.forEach(function(id){ var on = skPairSel.indexOf(id)>=0, st = skStage(id); h += '<button class="recrow" data-act="skpairtog" data-v="'+id+'" aria-pressed="'+on+'"><span class="pdot" style="flex:0 0 36px;'+(on?'background:var(--accent);border-color:var(--accent);color:var(--accent-ink)':'')+'">'+(on?'✓':'')+'</span><span class="mt"><b>'+esc(SKILLS[id].n)+'</b><br><span class="small muted">'+esc(SKGRP[SKILLS[id].grp])+(st!=null?' · '+(st>=6?'geschafft':'Stufe '+(st+1)+' von 6'):'')+'</span></span></button>'; });
  h += '<div class="ctrl two" style="margin-top:12px"><button data-act="skpaircancel">Abbrechen</button><button class="primary" data-act="skpairset" data-v="'+skPairSel.join(",")+'"'+(skPairSel.length===2?'':' disabled')+'>Paar übernehmen</button></div>';
  return h + '</div>';
}
function skPairToggle(id){
  var i = skPairSel.indexOf(id);
  if(i>=0){ skPairSel.splice(i,1); return; }
  skPairSel = skPairSel.filter(function(x){ return SKILLS[x].grp!==SKILLS[id].grp; });
  skPairSel.push(id); if(skPairSel.length>2) skPairSel.shift();
}
function skPairSet(ids){
  if(ids.length!==2 || !SKILLS[ids[0]] || !SKILLS[ids[1]] || SKILLS[ids[0]].grp===SKILLS[ids[1]].grp) return false;
  skills.pair = ids; skills.pairSince = dayKey(); saveSkills(); skPairEdit = false; skPairSel = []; sub.train = ids[0]; store.set("mob.sub",sub);
  return true;
}

/* ---------- Überkopf-Check (ab 5.8): Supine Lat Stretch Screen nach Squat University, freiwillig, danach sofort noch einmal prüfen ---------- */
var OHR = {
  ok:{t:"Der Latissimus bremst eher nicht", b:"Deine Arme kommen auch mit angezogenen Knien zum Boden. Arbeite vor allem an der Stabilität über Kopf.", ex:["sk_erpress"]},
  lat:{t:"Der Latissimus bremst wahrscheinlich", b:"Mit gestreckten Beinen ist er entspannter, und die Arme kommen ganz zum Boden.", ex:["lat","rollts"]},
  mix:{t:"Der Latissimus und noch etwas anderes", b:"Gestreckte Beine helfen, reichen aber nicht. Fang mit der Brustwirbelsäule an, dann Latissimus und Brust.", ex:["rollts","lat","pec"]},
  other:{t:"Eher nicht der Latissimus", b:"Gestreckte Beine ändern nichts. Fang mit der Brustwirbelsäule an, dann die Brust.", ex:["rollts","pec"]}
};
function ohRes(){ return skChk.a==="y" ? "ok" : skChk.a==="n" && skChk.b ? skChk.b : null; }
function ohView(id){
  var r = ohRes(), wk = weakness(), last = skills.oh.slice(-5).reverse();
  var bt = function(k,v,t){ return '<button data-act="skoh" data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(skChk[k]===v)+'">'+t+'</button>'; };
  var h = '<div class="stack"><div class="row between"><button class="small ghost" data-act="skback">‹ Zurück</button><span class="tag grp">Überkopf-Check</span></div>';
  h += '<div class="card"><h3>Was bremst über Kopf?</h3><p class="small" style="margin:4px 0 10px">Leg dich auf den Rücken, Arme gestreckt über dem Kopf, Handflächen zur Decke. Der untere Rücken bleibt die ganze Zeit flach am Boden.</p>'+figsHtml("ohchk")+'</div>';
  h += '<div class="card"><h3>1. Zieh die Knie zur Brust</h3><p class="small muted" style="margin:4px 0 8px">Liegen die Arme ganz am Boden?</p><div class="seg">'+bt("a","y","Ja")+bt("a","n","Nein")+'</div>';
  if(skChk.a==="n"){ h += '<h3 style="margin-top:16px">2. Streck jetzt die Beine aus</h3><p class="small muted" style="margin:4px 0 8px">Wo sind die Arme?</p><div class="seg three">'+bt("b","lat","Am Boden")+bt("b","mix","Etwas tiefer")+bt("b","other","Gleich")+'</div>'; }
  h += '</div>';
  if(r){
    h += '<div class="card good"><h3>'+OHR[r].t+'</h3><p style="margin:4px 0 0">'+OHR[r].b+'</p><button class="primary big-btn" data-act="skohsave" data-v="'+r+'" style="margin-top:12px">Ergebnis speichern</button></div>';
    h += '<p class="small" style="margin:0"><b>So geht es weiter:</b> Mach eine der Übungen etwa 1 Min. und prüfe sofort noch einmal. Was die Arme tiefer bringt, machst du vor der Einheit. Ob es auch auf Dauer hilft, zeigt erst die Zeit.</p>'+OHR[r].ex.map(function(x){ return exCard(x,wk); }).join('');
  }
  if(last.length){ h += '<div class="card"><h3>Verlauf</h3>'+last.map(function(o){ return '<div class="crow"><span class="small">'+(OHR[o.r]?OHR[o.r].t:'')+'</span><span class="small muted">'+esc(fmt(o.date))+'</span></div>'; }).join('')+'</div>'; }
  return h + '<p class="muted small" style="margin:0">Ein grober Test, keine Diagnose. Bei Schmerz abbrechen.</p></div>';
}
function saveOh(r){ if(!OHR[r]) return; var k = dayKey(), l = skills.oh[skills.oh.length-1]; if(l && l.date===k){ l.r = r; } else { skills.oh.push({date:k, r:r}); } saveSkills(); }

/* ---------- Eigene Bestwerte, nur auf diesem Gerät. Ab 5.8 mit Verlauf und Karte in den Einstellungen ---------- */
function bestHist(k){ return skills.bestLog.filter(function(l){ return l.k===k; }); }
/* v = kg oder null (leer). Am selben Tag wird der Eintrag ersetzt. Leeren löscht nur den aktuellen Wert, der Verlauf bleibt */
function setBest(k, v){
  var old = skills.best[k], day = dayKey(), h = bestHist(k);
  if(v==null){ delete skills.best[k]; saveSkills(); return; }
  if(old===v) return;
  if(old!=null && !h.length){ skills.bestLog.push({k:k, kg:old, date:null}); }
  var t = h.filter(function(l){ return l.date===day; })[0];
  if(t){ t.kg = v; } else { skills.bestLog.push({k:k, kg:v, date:day}); }
  skills.best[k] = v; saveSkills();
}
function delBest(k, i){
  var h = bestHist(k), l = h[i]; if(!l) return;
  skills.bestLog.splice(skills.bestLog.indexOf(l),1);
  if(i===h.length-1 && skills.best[k]===l.kg){ if(i>0){ skills.best[k] = h[i-1].kg; } else { delete skills.best[k]; } }
  saveSkills();
}
var bestDel = "";
function bestInput(k, n, pre){ return '<div class="row between"><label for="'+pre+k+'">'+esc(n)+'</label><span style="white-space:nowrap"><input type="number" id="'+pre+k+'" data-best="'+k+'" inputmode="decimal" min="0" max="400" step="2.5" value="'+(skills.best[k]||'')+'"> kg</span></div>'; }
function bestsCard(){
  var n = BESTS.filter(function(b){ return skills.best[b[0]]; }).length;
  var row = function(b){
    var k = b[0], hs = bestHist(k), h = '<div style="border-top:1px solid var(--line);padding:8px 0">'+bestInput(k,b[1],"pr-");
    if(hs.length){
      var l = hs[hs.length-1];
      h += '<details class="peek"'+op("pr:"+k)+'><summary class="small">'+(l.date?esc(fmt(l.date)):'ohne Datum')+' · Verlauf ('+hs.length+')</summary>';
      for(var i=hs.length-1;i>=0;i--){ var d = i>0 ? Math.round((hs[i].kg-hs[i-1].kg)*10)/10 : 0, id = k+":"+i;
        h += '<div class="crow"><span>'+kg(hs[i].kg)+(d?' <span class="small muted">'+(d>0?'+':'−')+kg(Math.abs(d))+'</span>':'')+'<br><span class="small muted">'+(hs[i].date?esc(fmt(hs[i].date)):'ohne Datum')+'</span></span><button class="small ghost" data-act="bestdel" data-v="'+id+'">'+(bestDel===id?'Wirklich löschen?':'Löschen')+'</button></div>'; }
      h += '</details>';
    }
    return h + '</div>';
  };
  return '<details class="ex"'+op("bests")+'><summary><span><h3>Bestwerte (PRs)</h3><span class="muted small">'+n+' von '+BESTS.length+' eingetragen</span></span></summary><div class="body best" style="margin:0;border:0"><p class="eyebrow" style="margin:0 0 6px">Damit rechnet die App</p>'+BESTS.filter(function(b){ return b[2]; }).map(row).join('')+'<p class="eyebrow" style="margin:14px 0 6px">Zum Nachsehen</p>'+BESTS.filter(function(b){ return !b[2]; }).map(row).join('')+'<p class="small muted" style="margin:8px 0 0">Ein neuer Wert bekommt das heutige Datum. Alles bleibt auf diesem Handy und kommt in die Sicherung.</p></div></details>';
}
/* Eingabe am Pfad: nur die Werte, mit denen diese Stufe rechnet */
function bestCard(id, st){
  if(!SKILLS[id].best) return '';
  var L = SKILLS[id].st[Math.min(st==null?0:st,5)], refs = [];
  L.sess.forEach(function(x){ if(x.pct){ var r = bRef(x); if(refs.indexOf(r)<0) refs.push(r); } });
  if(!refs.length) return '';
  return '<div class="best">'+refs.map(function(r){ return bestInput(r, "Dein Bestwert "+BESTS.filter(function(x){ return x[0]===r; })[0][1], "skb-"); }).join('')+'<p class="small muted" style="margin:4px 0 0">Daraus rechnet die App die Gewichte. Darf geschätzt sein. Alle Bestwerte findest du unter Einstellungen, Training.</p></div>';
}

/* ---------- Einstellungen: Trainingstage ---------- */
function trainDaysCard(){
  var ord = [1,2,3,4,5,6,0];
  var h = '<div class="card"><h3>Trainingstage</h3><div class="daygrid" style="margin-top:10px">';
  ord.forEach(function(d){ h += '<button class="chip" data-act="tday" data-v="'+d+'" aria-pressed="'+(train.days.indexOf(d)>=0)+'" aria-label="'+DAYS[d]+'">'+DAYS[d].slice(0,2)+'</button>'; });
  h += '</div><div class="row between" style="margin-top:12px"><label for="ttime">Beginn der Stunde</label><input type="time" id="ttime" value="'+esc(train.time)+'" step="300" style="width:auto"></div>';
  return h + '<p class="muted small" style="margin:8px 0 0">Ab 1 Std. vorher empfiehlt „Heute“ Skill und Warm-up, nach der Stunde (60 Min.) den Cool-down. Einzelne Tage änderst du auf „Heute“.</p></div>';
}

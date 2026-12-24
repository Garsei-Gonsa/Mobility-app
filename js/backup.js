/* js/backup.js – Sicherung als Datei oder Text und Einlesen (backupObj, mergeBackup). Format nicht ändern, alte Sicherungen müssen einlesbar bleiben. */

/* ---------- Sicherung: Export und Import ---------- */
var bakMsg = "", bakText = "";
function backupObj(){
  return {app:"mobility-routine", v:2, created:new Date().toISOString(),
    data:{done:done, tests:tests, lvl:lvlOv, goal:goal, voice:voiceOn, theme:theme, badges:seenBadges, log:mlog, prog:prog, progHist:progHist, eyes:eyesFree, pause:pauses, focusMan:focusMan, train:train, skills:skills, anchor:anchor, extra:extra, rdl:rdl}};
}
function backupJSON(){ return JSON.stringify(backupObj()); }
function markExport(){ store.set("mob.lastExport", dayKey()); }
function doDownload(){
  var fname = "Mobility-Sicherung-"+dayKey()+".json", data = JSON.stringify(backupObj(),null,1);
  try{
    var blob = new Blob([data],{type:"application/json"}), url = URL.createObjectURL(blob);
    var a = document.createElement("a"); a.href = url; a.download = fname; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(url); a.remove(); }, 1500);
    markExport(); bakMsg = "Sicherungsdatei erstellt. Falls kein Download erscheint, nutze „Als Text kopieren“.";
  }catch(e){ bakMsg = "Download hat nicht geklappt. Nutze „Als Text kopieren“."; }
  keepScroll(render);
}
function doCopy(){
  var txt = backupJSON();
  function fallback(){ bakText = txt; bakMsg = "Kopieren ging nicht automatisch. Markiere den Text unten und kopiere ihn selbst."; keepScroll(render); var ta = document.getElementById("baktext"); if(ta){ ta.focus(); ta.select(); } }
  try{
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){ markExport(); bakText = ""; bakMsg = "Sicherung kopiert. Füge sie z. B. in eine Notiz oder E-Mail an dich ein."; keepScroll(render); toast("Sicherung kopiert"); }, fallback);
    } else { fallback(); }
  }catch(e){ fallback(); }
  markExport();
}
function mergeBackup(raw){
  var obj;
  try{ obj = JSON.parse(String(raw).trim()); }catch(e){ return "Das ist keine gültige Sicherung. Bitte den ganzen Text einfügen."; }
  if(!obj || obj.app!=="mobility-routine" || !obj.data){ return "Diese Datei ist keine Sicherung der Mobility-App."; }
  var d = obj.data, nDays = 0, nTests = 0, nLv = 0;
  if(d.done && typeof d.done==="object"){
    for(var k in d.done){ if(!/^\d{4}-\d{2}-\d{2}$/.test(k)) continue; var src = d.done[k]||{}; var had = anyDone(k); done[k] = done[k]||{}; for(var p in src){ if(src[p]===true){ done[k][p] = true; } } if(!had && anyDone(k)) nDays++; }
    store.set("mob.done",done);
  }
  if(Array.isArray(d.tests)){
    var ids = {}; tests.forEach(function(t){ ids[t.id] = 1; });
    d.tests.forEach(function(t){ if(t && t.id && t.date && t.scores && !ids[t.id]){ tests.push(t); ids[t.id] = 1; nTests++; } });
    migrateTests(tests); store.set("mob.tests",tests);
  }
  if(d.lvl && typeof d.lvl==="object"){ for(var x in d.lvl){ var lvv = (obj.v||1)<2 && [0,1,2].indexOf(d.lvl[x])>=0 ? d.lvl[x]+1 : d.lvl[x]; if(EX[x] && lvlOv[x]==null && [0,1,2,3,4].indexOf(lvv)>=0){ lvlOv[x] = lvv; nLv++; } } store.set("mob.lvl",lvlOv); }
  if(d.log && typeof d.log==="object"){ for(var lk2 in d.log){ var dl = d.log[lk2]||{}; mlog[lk2] = mlog[lk2]||{}; for(var rg in dl){ if(typeof dl[rg]==="number"){ mlog[lk2][rg] = Math.max(mlog[lk2][rg]||0, dl[rg]); } } } store.set("mob.log",mlog); }
  if(Array.isArray(d.pause)){ d.pause.forEach(function(x){ if(x && /^\d{4}-\d{2}-\d{2}$/.test(x.from) && /^\d{4}-\d{2}-\d{2}$/.test(x.to) && !pauses.some(function(y){ return y.from===x.from && y.to===x.to; })){ pauses.push({from:x.from, to:x.to}); } }); store.set("mob.pause",pauses); }
  if(!focusMan && d.focusMan && d.focusMan.test && Array.isArray(d.focusMan.regs)){ focusMan = {test:d.focusMan.test, regs:d.focusMan.regs.filter(function(r){ return REG[r]; }).slice(0,2)}; store.set("mob.focusMan",focusMan); }
  if(Array.isArray(d.progHist)){ var ph = {}; progHist.forEach(function(x){ ph[x.id+"|"+x.start] = 1; }); d.progHist.forEach(function(x){ if(x && x.id && x.start && !ph[x.id+"|"+x.start]){ progHist.push(x); } }); store.set("mob.progHist",progHist); }
  if(!prog && d.prog && d.prog.id && PLAN[d.prog.id] && Array.isArray(d.prog.sessions)){ prog = d.prog; store.set("mob.prog",prog); }
  /* ab 5.3: Trainingstage und Skills. Eigene Einstellungen auf diesem Gerät haben Vorrang, Verläufe werden zusammengeführt. */
  if(d.train && typeof d.train==="object" && !store.get("mob.train",null)){
    if(Array.isArray(d.train.days)){ train.days = d.train.days.filter(function(x){ return [0,1,2,3,4,5,6].indexOf(x)>=0; }); }
    if(/^\d{2}:\d{2}$/.test(d.train.time||"")){ train.time = d.train.time; }
    saveTrain();
  }
  /* ab 5.5: RDL-Gewicht nur, wenn hier noch keins steht, Verlauf ohne Dubletten nach Tag */
  if(d.rdl && typeof d.rdl==="object"){
    if(rdl.wt==null && typeof d.rdl.wt==="number" && d.rdl.wt>0 && d.rdl.wt<400){ rdl.wt = d.rdl.wt; }
    if(Array.isArray(d.rdl.log)){ var rk = {}; rdl.log.forEach(function(x){ rk[x.date] = 1; }); d.rdl.log.forEach(function(x){ if(x && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && typeof x.wt==="number" && !rk[x.date]){ rdl.log.push({date:x.date, wt:x.wt, ok:x.ok===true||x.ok===false?x.ok:null}); } }); rdl.log.sort(function(x,y){ return x.date<y.date?-1:x.date>y.date?1:0; }); }
    saveRdl();
  }
  /* ab 5.4.2: zusätzliches Training mit Uhrzeit, nur für Tage, die auf diesem Gerät noch nicht geändert wurden */
  if(d.train && d.train.xt && typeof d.train.xt==="object"){
    for(var xk in d.train.xt){ if(/^\d{4}-\d{2}-\d{2}$/.test(xk) && /^\d{2}:\d{2}$/.test(d.train.xt[xk]) && !train.ovr[xk] && d.train.ovr && d.train.ovr[xk]==="extra"){ train.ovr[xk] = "extra"; train.xt[xk] = d.train.xt[xk]; } }
    saveTrain();
  }
  if(d.skills && typeof d.skills==="object"){
    var ds = d.skills;
    if(ds.st && typeof ds.st==="object"){ for(var sid in ds.st){ if(SKILLS[sid] && typeof ds.st[sid]==="number" && ds.st[sid]>=0 && ds.st[sid]<=6 && (skStage(sid)==null || ds.st[sid]>skStage(sid))){ skills.st[sid] = ds.st[sid]; if(ds.since && ds.since[sid]){ skills.since[sid] = ds.since[sid]; } } } }
    if(ds.wt && typeof ds.wt==="object"){ for(var wk2 in ds.wt){ if(skills.wt[wk2]==null && typeof ds.wt[wk2]==="number"){ skills.wt[wk2] = ds.wt[wk2]; } } }
    if(Array.isArray(ds.checks)){ var ck = {}; skills.checks.forEach(function(c){ ck[c.id+"|"+c.st+"|"+c.date] = 1; }); ds.checks.forEach(function(c){ if(c && SKILLS[c.id] && c.date && !ck[c.id+"|"+c.st+"|"+c.date]){ skills.checks.push(c); } }); skills.checks.sort(function(x,y){ return x.date<y.date?-1:x.date>y.date?1:0; }); }
    if(Array.isArray(ds.log)){ var lk = {}; skills.log.forEach(function(l){ lk[l.id+"|"+l.st+"|"+l.date] = 1; }); ds.log.forEach(function(l){ if(l && SKILLS[l.id] && l.date && !lk[l.id+"|"+l.st+"|"+l.date]){ skills.log.push(l); } }); skills.log.sort(function(x,y){ return x.date<y.date?-1:x.date>y.date?1:0; }); }
    if(Array.isArray(ds.mini)){ ds.mini.forEach(function(m){ if(m && /^\d{4}-\d{2}-\d{2}$/.test(m.date||"") && !miniDone(m.date)){ skills.mini.push(m); } }); skills.mini.sort(function(x,y){ return x.date<y.date?-1:x.date>y.date?1:0; }); }
    if(!skills.pairSince && ds.pairSince){ skills.pairSince = ds.pairSince; }
    if(ds.best && typeof ds.best==="object"){ BESTS.forEach(function(x){ var k = x[0]; if(skills.best[k]==null && typeof ds.best[k]==="number"){ skills.best[k] = ds.best[k]; } }); }
    /* ab 5.8: Verlauf der Bestwerte und Überkopf-Check, ohne Dubletten */
    if(Array.isArray(ds.bestLog)){ var bl = {}; skills.bestLog.forEach(function(l){ bl[l.k+"|"+l.date] = 1; }); ds.bestLog.forEach(function(l){ if(l && BESTS.some(function(x){ return x[0]===l.k; }) && typeof l.kg==="number" && (l.date===null || /^\d{4}-\d{2}-\d{2}$/.test(l.date||"")) && !bl[l.k+"|"+l.date]){ skills.bestLog.push({k:l.k, kg:l.kg, date:l.date}); } }); skills.bestLog.sort(function(x,y){ var a = x.date||"", b = y.date||""; return a<b?-1:a>b?1:0; }); }
    if(Array.isArray(ds.oh)){ var ohd = {}; skills.oh.forEach(function(o){ ohd[o.date] = 1; }); ds.oh.forEach(function(o){ if(o && OHR[o.r] && /^\d{4}-\d{2}-\d{2}$/.test(o.date||"") && !ohd[o.date]){ skills.oh.push({date:o.date, r:o.r}); } }); skills.oh.sort(function(x,y){ return x.date<y.date?-1:x.date>y.date?1:0; }); }
    if(!skills.jart && JART[ds.jart]){ skills.jart = ds.jart; }
    if(Array.isArray(ds.pair) && ds.pair.length===2 && SKILLS[ds.pair[0]] && SKILLS[ds.pair[1]] && !store.get("mob.skills",null)){ skills.pair = ds.pair; }
    saveSkills();
  }
  /* ab 5.4: Wenn-dann-Satz (nur, wenn hier noch keiner gesetzt ist) und Zusatzblöcke */
  if(typeof d.anchor==="string" && anchor===null){ anchor = d.anchor.slice(0,90); store.set("mob.anchor",anchor); }
  if(d.extra && typeof d.extra==="object"){ mergeExtra(d.extra); }
  if(Array.isArray(d.badges)){ d.badges.forEach(function(b){ if(seenBadges.indexOf(b)<0) seenBadges.push(b); }); store.set("mob.badges",seenBadges); }
  return "Sicherung vom "+(obj.created?fmt(obj.created.slice(0,10)):"unbekannten Datum")+" eingelesen: "+nDays+(nDays===1?" neuer Tag, ":" neue Tage, ")+nTests+(nTests===1?" neuer Test":" neue Tests")+(nLv?", "+nLv+(nLv===1?" Stufe":" Stufen"):"")+" übernommen. Dein bisheriger Stand bleibt erhalten.";
}
function backupCard(){
  var last = store.get("mob.lastExport",null);
  var h = '<div class="card"><h3>Daten sichern</h3><p class="muted small" style="margin:4px 0 10px">Sichert Verlauf, Tests, Streak, Minuten, Stufen, Abzeichen und Skills. '+(last?'Letzte Sicherung: '+esc(fmt(last))+'.':'Noch keine Sicherung erstellt.')+'</p>';
  h += '<div class="seg"><button data-act="bakfile">Als Datei</button><button data-act="bakcopy">Als Text kopieren</button></div>';
  if(bakText){ h += '<label class="small muted" for="baktext" style="display:block;margin-top:10px">Sicherung zum Kopieren</label><textarea id="baktext" readonly rows="4" style="width:100%;margin-top:4px">'+esc(bakText)+'</textarea>'; }
  h += '<h3 style="margin-top:16px">Sicherung einlesen</h3><p class="muted small" style="margin:4px 0 10px">Wird mit deinem aktuellen Stand zusammengeführt, es geht nichts verloren.</p>';
  h += '<label class="btn" for="impfile" style="width:100%">Datei auswählen</label><input type="file" id="impfile" accept=".json,application/json,text/plain" class="vh">';
  h += '<details class="peek"'+op("imptext")+'><summary>Oder Text einfügen</summary><label class="vh" for="imptext">Sicherungstext</label><textarea id="imptext" rows="4" style="width:100%" placeholder="Kopierten Sicherungstext hier einfügen"></textarea><button class="primary" data-act="bakpaste" style="width:100%;margin-top:8px">Text einlesen</button></details>';
  if(bakMsg){ h += '<p class="small" role="status" style="margin:10px 0 0"><b>'+esc(bakMsg)+'</b></p>'; }
  return h + '</div>';
}

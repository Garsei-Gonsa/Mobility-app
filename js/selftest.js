/* js/selftest.js – Selbsttest: Bewertung, Ansicht, Schritte, Verlauf pro Bereich. */

/* ---------- Test-Logik ---------- */
function isRated(t){ var d = draft[t.id]; if(d==null) return false; return t.sides ? (typeof d==="object" && d.l!=null && d.r!=null) : typeof d==="number"; }
function scoreOf(t,d){ if(t.sides){ return Math.min(d.l,d.r); } return d; }
function pctOf(r){ var n = 0; for(var k in r.scores){ if(r.scores[k]!=null) n++; } return n ? Math.round(100*r.total/(4*n)) : 0; }
function liveTotal(){ var s = 0; TESTS.forEach(function(t){ if(isRated(t)) s += scoreOf(t,draft[t.id]); }); return s; }
function openCount(){ return TESTS.filter(function(t){ return !isRated(t); }).length; }
function isDone(key,p){ return !!(done[key] && done[key][p]); }

/* ---------- Ansicht: Selbsttest ---------- */
function ratingButtons(t,side,cur){
  var h = '<div class="rate">';
  [4,3,2,1,0].map(function(v){ return ["s"+v, v, "Stufe "+(v+1), t.lv[v]]; }).forEach(function(o){
    h += '<button class="'+o[0]+'" data-act="rate" data-id="'+t.id+'" data-side="'+side+'" data-v="'+o[1]+'" aria-pressed="'+(cur===o[1])+'"><span class="pt">'+o[2]+'</span><span>'+esc(o[3])+'</span></button>';
  });
  return h + '</div>';
}
function testView(){
  var tm = '';
  if(testMsg){
    tm = '<div class="card good"><h3>Test gespeichert</h3>';
    if(testMsg.first){ tm += '<p style="margin:6px 0 0">Das ist dein Startwert. In 4 Wochen siehst du hier, was sich verbessert hat.</p>'; }
    else if(testMsg.imp.length){ tm += '<p style="margin:6px 0 4px">Verbessert seit dem letzten Test:</p><ul class="plain" style="margin:0">'+testMsg.imp.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul>'; }
    else { tm += '<p style="margin:6px 0 0">Diesmal keine Verbesserung. Bleib dran, Beweglichkeit braucht oft mehrere Wochen.</p>'; }
    if(testMsg.soon){ tm += '<p class="small muted" style="margin:6px 0 0">Der letzte Test ist weniger als 3 Wochen her. Für Abzeichen zählen nur Tests mit mindestens 3 Wochen Abstand.</p>'; }
    if(testMsg.prog){ tm += '<p style="margin:10px 0 4px"><b>Programm „'+esc(testMsg.prog.name)+'“ abgeschlossen.</b></p>'+(testMsg.prog.imp===null?'<p class="small muted" style="margin:0">Vor dem Start gab es keinen Selbsttest, deshalb kein Vergleich.</p>':(testMsg.prog.imp.length?'<p class="small" style="margin:0 0 4px">Besser als zu Beginn:</p><ul class="plain" style="margin:0">'+testMsg.prog.imp.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul>':'<p class="small" style="margin:0">Gegenüber dem Start keine Farbe verbessert. Messwerte in cm können trotzdem besser geworden sein, schau unter Messwerte.</p>')); }
    var fnm = focusNames(); tm += '<p style="margin:8px 0 0"><b>'+(focusRegs().length===1?'Dein Schwerpunkt':'Deine Schwerpunkte')+':</b> '+(fnm ? esc(fnm)+'. Sie bekommen ab jetzt feste Zeit in deinen Routinen. Ändern kannst du das in den Einstellungen.' : 'keine, alle Bereiche sind ab Stufe 4.')+'</p>';
    if(testMsg.nb.length){ tm += '<p style="margin:8px 0 0"><b>Neues Abzeichen:</b> '+testMsg.nb.map(function(b){ return esc(b.n); }).join(', ')+'</p>'; }
    tm += '</div>'; testMsg = null;
  }
  var html = subnav("test",[["test","Test machen"],["hist","Verlauf"]],sub.test)+'<div class="stack">'+tm;
  if(sub.test==="test"){ return html + '<div>'+testStep()+'</div></div>'; }
  var asc = tests.slice().sort(function(a,b){ return a.date<b.date?-1:(a.date>b.date?1:a.id-b.id); });
  if(asc.length){
    html += '<div class="card"><h3>Ergebnis</h3><p class="muted small" style="margin:0 0 6px">In Prozent der möglichen Punkte. So bleiben ältere Tests mit weniger Übungen vergleichbar.</p>'+lineChart(asc);
    html += '<p class="muted small" style="margin:14px 0 6px">Jeder Test im Verlauf</p>'+heatTable(asc)+'</div>';
    html += '<details class="ex"'+op("regs")+'><summary><span><h3>Bereiche und Messwerte</h3><span class="muted small">Verlauf pro Körperbereich</span></span></summary><div class="body stack" style="margin-top:10px">'+regionHistoryCard(asc).replace(/<div class="card">/g,'<div>')+'</div></details>';
  }

  html += '<div class="card"><h3 style="margin-bottom:10px">Gespeicherte Tests</h3>';
  if(!tests.length){ html += '<p class="muted" style="margin:0">Noch kein Test gespeichert. Mach den ersten Test als Startwert.</p>'; }
  else {
    var list = asc.slice().reverse();
    html += '<div class="stack" style="gap:0">';
    list.forEach(function(r,i){
      if(i===2){ html += '<details class="peek"'+op("oldtests")+'><summary>Ältere Tests ('+(list.length-2)+')</summary>'; }
      var prev = list[i+1], diff = prev ? pctOf(r) - pctOf(prev) : null;
      var dots = TESTS.map(function(t){ return '<i class="s'+(r.scores[t.id]==null?'n':r.scores[t.id])+'"></i>'; }).join("");
      html += '<div style="border-top:1px solid var(--line);padding:12px 0"><div class="row between"><b>'+fmt(r.date)+'</b><span><b>'+pctOf(r)+' %</b>';
      if(diff!==null){ html += ' <span class="delta '+(diff>0?"up":diff<0?"down":"muted")+'">'+(diff>0?"+":"")+diff+' Pkt.</span>'; }
      html += '</span></div><div class="row between" style="margin-top:6px"><div class="dots" aria-hidden="true">'+dots+'</div>';
      html += '<button class="small ghost" data-act="del" data-i="'+r.id+'">'+(delArm===r.id?"Sicher löschen?":"Löschen")+'</button></div>';
      var asym = TESTS.filter(function(t){ var sd = r.sides && r.sides[t.id]; return sd && sd.l!==sd.r; }).map(function(t){ var sd = r.sides[t.id]; return esc(t.name)+" (links "+RAMP[sd.l]+", rechts "+RAMP[sd.r]+")"; });
      if(asym.length){ html += '<p class="small" style="margin:6px 0 0"><b>Seitenunterschied:</b> '+asym.join(", ")+'</p>'; }
      var extra = TESTS.filter(function(t){ return r.vals && r.vals[t.id]; }).map(function(t){ return esc(t.name)+": "+esc(r.vals[t.id]); }).join(" · ");
      if(extra){ html += '<p class="muted small" style="margin:6px 0 0">'+extra+'</p>'; }
      html += '</div>';
    });
    if(list.length>2){ html += '</details>'; }
    html += '</div><div class="row" style="margin-top:10px"><button class="small ghost" data-act="copy">Verlauf kopieren</button><span class="muted small" id="copymsg">'+esc(copyMsg)+'</span></div>';
  }
  html += '<p class="muted small" style="margin:8px 0 0">Der Verlauf liegt nur in diesem Browser. Kopiere den Verlauf ab und zu, falls du ihn behalten willst.</p></div></div>';
  return html;
}

/* ---------- Unterbereiche, Design, Einstellungen ---------- */
function tfig(id){
  var F = function(k,i){ var a = FIG[k]; return a ? a[i<0 ? a.length+i : i].p : null; };
  var BENCH = '<line class="prop" x1="12" y1="72" x2="98" y2="72" style="stroke-width:5"/><line class="prop" x1="20" y1="72" x2="20" y2="110"/><line class="prop" x1="90" y1="72" x2="90" y2="110"/>'+GROUND;
  var M = {
    t1: F("fold",-1), t4: F("hip9090",0), t11: F("cossack",-1), t9: F("thread",-1), t8: F("towel",0),
    t3: FIG.ankrock ? Object.assign({}, F("ankrock",-1), {bg:GROUND+'<line class="prop" x1="120" y1="10" x2="120" y2="110" style="stroke-width:4"/>', alt:"Kniender Stand vor der Wand, das vordere Knie berührt die Wand, die Ferse bleibt am Boden"}) : null,
    t10: {bg:BENCH, h:[24,60], ex:[[[34,64],[92,64]],[[92,64],[78,42],[98,44]],[[44,64],[62,50],[77,43]],[[92,64],[118,67],[120,100]]], hl:[106,66], alt:"Rückenlage auf einer Bank, ein Knie zur Brust gezogen, das andere Bein hängt über die Kante"},
    t5: {bg:WALL, p:[30,62], n:[30,30], h:[31,19], ex:[[[30,62],[30,86],[30,108],[44,108]]], arm:[[30,32],[26,16],[24,2]], hl:[31,34], alt:"Stand mit dem Rücken an der Wand, die Arme gestreckt nach oben an der Wand entlang"},
    t7: {bg:GROUND, h:[80,22], ex:frontBody().concat([[[64,36],[56,48],[60,58],[80,58],[80,46]],[[96,36],[104,48],[100,58],[80,58]]]), hl:[80,56], alt:"Person von vorn, die Handflächen liegen vor der Brust zusammen, die Unterarme sind waagerecht"},
    t6: {bg:GROUND+'<circle class="prop" cx="80" cy="9" r="5"/>', p:[70,94], n:[82,62], h:[88,52], ex:[[[70,94],[98,82],[80,108],[96,108]]], arm:[[82,64],[82,36],[80,12]], hl:[72,96], alt:"Tiefe Hocke von der Seite, die Arme halten einen Stab gestreckt über dem Kopf"}
  };
  return M[id] || null;
}
function testStep(){
  var n = STEPS.length, nt = TESTS.length, html = '';
  if(tstep>=n){
    var open = openCount();
    html += '<div class="card"><h2>Übersicht</h2><div class="ilist">';
    TESTS.forEach(function(t,ix){
      var ok = isRated(t), sc = ok ? scoreOf(t,draft[t.id]) : null;
      html += '<button class="trow" data-act="tgo" data-v="'+stepOf(t)+'"><span>'+(stepOf(t)+1)+'. '+esc(t.name)+'</span>'+(ok?'<span class="tag '+scCls(sc)+'">'+RAMP[sc]+'</span>':'<span class="tag">offen</span>')+'</button>';
    });
    html += '</div><div class="row between" style="margin-top:14px"><div><div class="score">'+liveTotal()+'<span class="muted" style="font-size:21px"> / '+(nt*4)+'</span></div><span class="muted small">'+Math.round(100*liveTotal()/(nt*4))+' % der möglichen Punkte</span></div>';
    html += '<button class="primary" data-act="save"'+(open?' disabled':'')+'>'+(open?'Noch '+open+' offen':'Test speichern')+'</button></div></div>';
    html += '<button class="ghost" data-act="tstep" data-v="-1">Zurück zum letzten Test</button>';
    return html;
  }
  var t = STEPS[tstep], d = draft[t.id], pct = Math.round(tstep/n*100), subs = subsOf(t);
  html += '<div class="row between"><span class="muted small">Test '+(tstep+1)+' von '+n+'</span><button class="small ghost" data-act="tgo" data-v="'+n+'">Übersicht</button></div>';
  html += '<div class="bar" style="margin:6px 0 12px"><i style="width:'+pct+'%"></i></div>';
  if(tstep===0){ html += '<details class="ex" style="margin-bottom:12px"'+op("howto")+'><summary><span><h3>So testest du</h3><span class="muted small">'+STEPS.length+' Tests, etwa 12 Minuten, alle 4 Wochen</span></span></summary><div class="body"><ul class="plain muted" style="margin-top:10px"><li>Immer zur gleichen Tageszeit, nicht direkt nach dem Workout.</li><li>Bei Tests mit zwei Seiten bewertest du links und rechts getrennt. Die schlechtere Seite zählt.</li><li>Thomas-Test, Wand-Reach und Overhead Squat am besten per Handyvideo von der Seite prüfen.</li></ul></div></details>'; }
  html += '<div class="card"><div class="row between"><div><h2 style="margin:0">'+esc(t.name)+'</h2><span class="muted small">'+esc(t.area)+'</span></div><a class="btn small ghost" href="'+yt(t.q)+'" target="_blank" rel="noopener noreferrer">Video</a></div>'+(tfig(t.id)?'<div class="tfig">'+fig(tfig(t.id))+'</div>':'')+'<p style="margin:8px 0 0">'+esc(t.how)+'</p>';
  [t].concat(subs).forEach(function(tt, si){
    var d2 = draft[tt.id];
    if(subs.length){ html += '<h3 class="subtest">'+(si+1)+'. '+esc(tt.part||tt.name)+'</h3>'+(si>0?'<p class="small muted" style="margin:2px 0 0">'+esc(tt.how)+'</p>':''); }
    if(tt.sides){
      var dd = (d2 && typeof d2==="object") ? d2 : {};
      html += '<p class="sidehead">Links</p>'+ratingButtons(tt,"l",dd.l)+'<p class="sidehead">Rechts</p>'+ratingButtons(tt,"r",dd.r);
      if(dd.l!=null && dd.r!=null && dd.l!==dd.r){ html += '<div class="note">Seitenunterschied: links '+RAMP[dd.l]+', rechts '+RAMP[dd.r]+'. Die schlechtere Seite zählt.</div>'; }
    } else { html += ratingButtons(tt,"",d2); }
  });
  if(t.unit){ html += '<label class="small muted" for="val-'+t.id+'" style="display:block;margin-top:10px">Messwert (optional): '+esc(t.unit)+'</label><input type="text" id="val-'+t.id+'" data-val="'+t.id+'" value="'+esc(vals[t.id]||"")+'" inputmode="decimal" autocomplete="off">'; }
  html += '</div><div class="ctrl two" style="margin-top:12px"><button data-act="tstep" data-v="-1"'+(tstep===0?' disabled':'')+'>Zurück</button><button class="primary" data-act="tstep" data-v="1"'+([t].concat(subs).every(isRated)?'':' disabled')+'>'+(tstep===n-1?'Zur Übersicht':'Weiter')+'</button></div>';
  return html;
}

/* ---------- Teilwerte im Selbsttest: 8 Bereiche ---------- */
function regionHistoryCard(asc){
  if(!asc.length) return "";
  var last = asc.slice(-6), lastT = asc[asc.length-1], prevT = asc.length>1 ? asc[asc.length-2] : null;
  var cur = regScores(lastT), prv = prevT ? regScores(prevT) : {};
  var h = '<div class="card"><h3>Bereiche</h3><p class="muted small" style="margin:4px 0 10px">Schlechtester Test pro Bereich. Punkte: die letzten '+last.length+' Tests von alt nach neu.</p><div class="ilist">';
  for(var r in REG){
    var c = cur[r], p = prv[r], ch = (c!=null && p!=null) ? (c>p?'<span class="up" aria-label="besser">▲</span>':c<p?'<span class="down" aria-label="schlechter">▼</span>':'') : '';
    var dots = last.map(function(t){ var v = regScores(t)[r]; return '<i class="s'+(v==null?'n':v)+'" title="'+esc(fmt(t.date))+'"></i>'; }).join('');
    h += '<div class="rrow"><span>'+esc(REG[r])+'</span><span class="dots">'+dots+'</span><span class="rstat">'+(c==null?'<span class="tag">offen</span>':'<span class="tag '+scCls(c)+'">'+RAMP[c]+'</span>')+ch+'</span></div>';
  }
  h += '</div></div>';
  var withVals = TESTS.filter(function(x){ return x.unit && asc.some(function(t){ return t.vals && t.vals[x.id]; }); });
  if(withVals.length){
    h += '<div class="card"><h3>Messwerte</h3><p class="muted small" style="margin:4px 0 10px">Deine eingetragenen Werte, die letzten '+last.length+' Tests.</p><div class="scroll"><table class="heat"><thead><tr><th scope="col">Test</th>'+last.map(function(t){ return '<th scope="col">'+esc(fmt(t.date).replace(/ \d{4}$/,''))+'</th>'; }).join('')+'</tr></thead><tbody>';
    withVals.forEach(function(x){ h += '<tr><th scope="row">'+esc(x.name)+'</th>'+last.map(function(t){ var v = t.vals && t.vals[x.id]; return '<td>'+(v?esc(v):'–')+'</td>'; }).join('')+'</tr>'; });
    h += '</tbody></table></div><p class="muted small" style="margin:6px 0 0">Einheiten: '+withVals.map(function(x){ return esc(x.name)+': '+esc(x.unit); }).join('; ')+'</p></div>';
  }
  return h;
}

/* ---------- Neue Bereiche (Version 3.6) ---------- */
var tfigBase = tfig;
tfig = function(id){ return TFIG2[id] || tfigBase(id); };

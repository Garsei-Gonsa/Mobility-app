/* js/extra.js – Zusatzblöcke (ab 5.4): Zustand mob.extra, Wahl des Blocks (Wechsel A → B → C, Tausch je nach WOD und Skill), Ablauf PROGS.Z, Abschluss, Unterreiter „Zusatz“ im Reiter Training, Zeile unter Fortschritt, Zusammenführen beim Einlesen einer Sicherung. Zählt nicht für Streak und Wochenziel, nie in mob.done. */

/* ---------- Zustand ---------- */
var extra = store.get("mob.extra",null) || {};
if(!Array.isArray(extra.log)) extra.log = [];
function saveExtra(){ store.set("mob.extra",extra); }
function xDoneToday(){ var k = dayKey(); return extra.log.some(function(l){ return l.date===k; }); }
function xWeek(){ var wk = weekDays(0); return extra.log.filter(function(l){ return wk.indexOf(l.date)>=0; }).length; }

/* ---------- Welcher Block ---------- */
function xPlanned(){
  for(var i=extra.log.length-1;i>=0;i--){ var l = extra.log[i]; if(l.date!==dayKey() && XBLK[l.b]){ return XORDER[(XORDER.indexOf(l.b)+1)%XORDER.length]; } }
  return XORDER[0];
}
function xJumpLoad(){ var s = 0; wod.mv.forEach(function(id){ var m = MV[id]; if(m && XJUMP[m.p]) s += XJUMP[m.p]; }); return s; }
function xPullWhy(){
  if(wodLoad("pull")>=SKSWAP) return "im WOD viel Zug ist";
  if(isTrainDay()){ var ts = todaySkill(); if(SKILLS[ts.id].grp==="pull") return "heute "+SKILLS[ts.id].n+" dran ist"; }
  return "";
}
/* Gründe, warum ein Block heute nicht passt: A nicht bei viel Zug (WOD oder Zug-Skill), C nicht bei vielen Sprüngen im WOD */
function xBlockedWhy(b){
  if(b==="A") return xPullWhy();
  if(b==="C" && xJumpLoad()>=XSWAP) return "im WOD viele Sprünge sind";
  return "";
}
/* ab 5.6: Übungen eines Blocks heute, an Tagen mit viel Zug Band Pull-Aparts statt Ring Rows */
function xEx(b){ var why = xPullWhy(); return XBLK[b].ex.map(function(id){ return why && XPULLALT[id] ? XPULLALT[id] : id; }); }
/* {b, swapped, planned, why}: heute schon gemacht hat Vorrang */
function xToday(){
  var k = dayKey();
  for(var i=extra.log.length-1;i>=0;i--){ if(extra.log[i].date===k) return {b:extra.log[i].b, swapped:false}; }
  var p = xPlanned(), why = xBlockedWhy(p);
  if(!why) return {b:p, swapped:false};
  for(var j=1;j<XORDER.length;j++){ var c = XORDER[(XORDER.indexOf(p)+j)%XORDER.length]; if(!xBlockedWhy(c)) return {b:c, swapped:true, planned:p, why:why}; }
  return {b:p, swapped:false};
}
function xSwapHint(xt){ return xt.swapped ? '<div class="hint">Getauscht: Weil '+esc(xt.why)+', heute Block '+xt.b+' statt '+xt.planned+'. Block '+xt.planned+' kommt beim nächsten Mal.</div>' : ''; }

/* ---------- Ablauf (PROGS.Z) ---------- */
function extraProg(b){
  var items = [], secs = 0, wk = weakness();
  xEx(b).forEach(function(id){
    var lv = levelOf(id,wk), d = XL[id][lv], steps = [];
    var sides = (EX[id].side || (XSIDE[id] && XSIDE[id].indexOf(lv)>=0)) ? ["Links","Rechts"] : [""], alts = XALT[id] || [""];
    for(var n=1;n<=d.sets;n++){
      sides.forEach(function(sd,si){ alts.forEach(function(al,ai){
        var lab = [sd, al, d.sets>1 ? "Satz "+n+" von "+d.sets : ""].filter(Boolean).join(" · ") || (d.r ? "Am Stück" : "Halten");
        var x = {l:lab}; if(d.s){ x.s = d.s; secs += d.s + 10; } else { x.r = d.r; secs += 8 + d.r*(d.rt||3); }
        if(n>1 && si===0 && ai===0 && d.rest){ x.rest = d.rest; secs += d.rest; }
        steps.push(x);
      }); });
    }
    items.push({ex:d.ex||id, lv:lv, steps:steps});
  });
  return {name:"Zusatz "+b+" · "+XBLK[b].n, min:Math.max(3,Math.round(secs/60)), items:items, xb:b, home:false};
}
function startExtra(b){ PROGS.Z = extraProg(b || xToday().b); startGuide("Z"); }
function extraFinHtml(){
  var P = PROGS.Z, all = g.flat.every(function(x,ix){ return g.ok[ix]; });
  if(!g.saved){
    if(all){ var lv = {}; P.items.forEach(function(it){ lv[it.ex] = it.lv; }); extra.log.push({b:P.xb, date:dayKey(), lv:lv}); if(extra.log.length>400) extra.log = extra.log.slice(-400); saveExtra(); }
    g.saved = true;
  }
  var h = '<div class="wrap"><div class="grow center"><p class="eyebrow" style="margin:0">'+esc(P.name)+'</p>';
  if(all){
    var nx = XORDER[(XORDER.indexOf(P.xb)+1)%XORDER.length];
    h += '<h1>Zusatz geschafft</h1><div class="card" style="text-align:left;margin-top:14px"><div class="crow"><span>Diese Woche</span><b>'+xWeek()+(xWeek()===1?' Block':' Blöcke')+'</b></div><div class="crow"><span>Insgesamt</span><b>'+extra.log.length+'</b></div></div>';
    h += '<p class="muted" style="margin-top:12px">Nächstes Mal: Block '+nx+', '+esc(XBLK[nx].n)+'.</p>';
  } else {
    h += '<h1>Nicht gezählt</h1><p class="muted" style="margin-top:8px">Du hast Übungen übersprungen. Ein Zusatzblock zählt nur, wenn alle Übungen bis zum Ende laufen.</p>';
  }
  h += '<p class="muted small" style="margin-top:12px">Zusatzblöcke zählen nicht für Streak und Wochenziel.</p></div>';
  return h + '<div class="herobtns"><button class="primary big-btn" data-act="finish">Schließen</button></div></div>';
}
/* Angebot auf dem Abschluss der Skill-Einheit und vor der Stunde */
function xOfferBtn(){
  if(xDoneToday()) return '';
  var xt = xToday(), P = extraProg(xt.b);
  return '<button class="big-btn stk" data-act="xstart" data-v="'+xt.b+'">+ Zusatz anhängen<span class="small">Block '+xt.b+': '+esc(XBLK[xt.b].n)+' · ca. '+P.min+' Min.</span></button>';
}
function xRow(){
  var xt = xToday(), ok = xDoneToday();
  return recRow("skill","Zusatz "+xt.b+": "+XBLK[xt.b].n, ok ? "heute geschafft" : "freiwillig, ca. "+extraProg(xt.b).min+" Min. · zählt nicht für die Streak", "xgo", xt.b, ok);
}

/* ---------- Unterreiter „Zusatz“ im Reiter Training ---------- */
function extraView(){
  var xt = xToday(), ok = xDoneToday(), P = extraProg(xt.b), wk = weakness();
  var h = '<div class="stack"><div class="card hero"><p class="eyebrow" style="margin:0">'+(ok?'Heute geschafft':isTrainDay()?'Heute dran':'Als Nächstes')+' · Block '+xt.b+'</p><h2 style="margin:2px 0 0">'+esc(XBLK[xt.b].n)+'</h2><p class="muted small" style="margin:2px 0 0">ca. '+P.min+' Min. · '+P.items.length+' Übungen · in der Box</p>';
  h += '<p class="small" style="margin:8px 0 0">'+esc(XBLK[xt.b].why)+'</p>';
  h += '<button class="'+(ok?'':'primary ')+'big-btn" data-act="xstart" data-v="'+xt.b+'" style="margin-top:12px">'+(ok?'Nochmal starten':'Zusatz starten')+'</button>';
  h += '<details class="peek"'+op("xpeek")+' style="margin:8px 0 0"><summary>Übungen ansehen</summary><ul class="plain small" style="margin-top:6px">'+P.items.map(function(it){ return '<li><b>'+esc(EX[it.ex].name)+':</b> '+esc(LV[it.ex][it.lv])+'</li>'; }).join('')+'</ul></details></div>';
  h += xSwapHint(xt);
  if(xt.b==="B" && xPullWhy()) h += '<div class="hint">Weil '+esc(xPullWhy())+', heute Band Pull-Aparts statt Ring Rows.</div>';
  h += '<p class="muted small" style="margin:0">Freiwillig nach der Skill-Einheit, im Wechsel A, B, C. Zählt nicht für Streak und Wochenziel. Diese Woche: '+xWeek()+(xWeek()===1?' Block':' Blöcke')+'.</p>';
  XORDER.forEach(function(b){
    h += '<h3 style="margin:8px 0 0">Block '+b+': '+esc(XBLK[b].n)+'</h3>';
    h += XBLK[b].ex.map(function(id){ var d = XL[id][levelOf(id,wk)]; return exCard(d.ex||id,wk)+(XPULLALT[id] ? '<p class="small muted" style="margin:6px 0 -4px">An Tagen mit viel Zug stattdessen:</p>'+exCard(XPULLALT[id],wk) : ''); }).join('');
  });
  return h + '</div>';
}
function extraWeekCard(){
  if(!extra.log.length) return '';
  var n = xWeek();
  return '<div class="card"><div class="row between"><h3>Zusatzblöcke</h3><span class="tag">'+n+' diese Woche</span></div><p class="small muted" style="margin:6px 0 0">Insgesamt '+extra.log.length+'. Freiwillig, zählt nicht für Streak und Wochenziel.</p></div>';
}

/* ---------- Sicherung einlesen: Verlauf ohne Dubletten zusammenführen ---------- */
function mergeExtra(dx){
  if(!Array.isArray(dx.log)) return;
  var seen = {}; extra.log.forEach(function(l){ seen[l.b+"|"+l.date] = 1; });
  dx.log.forEach(function(l){ if(l && XBLK[l.b] && /^\d{4}-\d{2}-\d{2}$/.test(l.date||"") && !seen[l.b+"|"+l.date]){ extra.log.push(l); seen[l.b+"|"+l.date] = 1; } });
  extra.log.sort(function(x,y){ return x.date<y.date?-1:x.date>y.date?1:0; });
  saveExtra();
}

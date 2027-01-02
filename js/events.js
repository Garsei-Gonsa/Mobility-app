/* js/events.js – Alle Knöpfe (data-act) und der Start der App (render). */

/* ---------- Events ---------- */
document.addEventListener("input", function(ev){
  if(ev.target && ev.target.id==="rdlw" && g && g.pre){ g.w = parseKg(ev.target.value); var rwt = document.getElementById("rdlwarm"); if(rwt){ rwt.innerHTML = rdlWarmTxt(g.w); } return; }
  if(ev.target && ev.target.id==="exsearch"){ exq = ev.target.value; var xl=document.getElementById("exlist"); if(xl){ xl.innerHTML = exListHtml(); } }
  if(ev.target && ev.target.id==="wsearch"){ wq = ev.target.value; var sg=document.getElementById("wsugg"); if(sg){ sg.innerHTML = suggHtml(); } }
});
document.addEventListener("keydown", function(ev){
  if(ev.target && ev.target.id==="wsearch" && ev.key==="Enter"){ ev.preventDefault(); var f=document.querySelector("#wsugg .sugg"); if(f){ f.click(); } else { ev.target.blur(); } }
});
/* Vorschlag antippen, ohne dass das Suchfeld den Fokus (und damit die Tastatur) verliert */
document.addEventListener("mousedown", function(ev){ if(ev.target.closest && ev.target.closest("#wsugg .sugg")){ ev.preventDefault(); } });
/* Suchfeld verlassen: Rest der Ansicht nachziehen. Etwas später, damit ein Tipp auf einen anderen Knopf noch ankommt. */
document.addEventListener("focusout", function(ev){
  if(!wodDirty || !ev.target || ev.target.id!=="wsearch") return;
  setTimeout(function(){ var x = document.activeElement; if(wodDirty && !(x && x.id==="wsearch")){ keepScroll(render); } }, 400);
});
document.addEventListener("click", function(ev){
  var tb = ev.target.closest("#tabs button");
  if(tb){ tab = tb.getAttribute("data-tab"); render(); window.scrollTo(0,0); return; }
  var b = ev.target.closest("[data-act]");
  var bmap = !b && ev.target.closest(".bodymap");
  if(bmap){ var nz = nearestZone(bmap, ev.clientX, ev.clientY); b = nz && bmap.querySelector('[data-act="chk"][data-v="'+nz+'"]'); }
  if(!b) return;
  var a = b.getAttribute("data-act");
  /* Tageswechsel bei offener App: erst die Ansicht erneuern, sonst landet das WOD von gestern im neuen Tag */
  if(!g && viewDay!==dayKey() && appIdle()){ render(); return; }
  if(a==="start"){ var sp=b.getAttribute("data-p"); if(sp==="W"){ buildWod(); } else { buildDaily(); } startGuide(sp); }
  else if(a==="chk"){ var cr=b.getAttribute("data-v"), cl=todayCheck().slice(), ci=cl.indexOf(cr); if(ci>=0){ cl.splice(ci,1); } else { cl.push(cr); } setCheck(cl); openMap.chk=true; keepScroll(render); toast(ci>=0 ? REG[cr]+" entfernt" : "Heute steif: "+REG[cr]); }
  else if(a==="pstart"){ var pid=b.getAttribute("data-v"); if(prog && progArm!==pid){ progArm=pid; keepScroll(render); return; } var lt=sortedTests().slice(-1)[0]; prog={id:pid, start:dayKey(), startTest: lt?lt.id:null, sessions:[]}; store.set("mob.prog",prog); progArm=null; render(); window.scrollTo(0,0); toast("Programm gestartet: "+PLAN[pid].n); }
  else if(a==="pstop"){ if(progArm!=="stop"){ progArm="stop"; keepScroll(render); return; } prog=null; store.set("mob.prog",null); progArm=null; keepScroll(render); toast("Programm beendet"); }
  else if(a==="rpe" || a==="rpeedit"){ var rb=b.closest(".rpe"), rd=rb.getAttribute("data-day"); if(a==="rpe"){ histSet(rd,"rpe",parseInt(b.getAttribute("data-v"),10)); rpeEdit=""; } else { rpeEdit=rd; } rpeRefresh(rb,rd); if(a==="rpe"){ toast("Gespeichert"); } }
  else if(a==="ttsave"){ ttSave(); }
  else if(a==="ttedit"){ ttEdit=true; keepScroll(render); }
  else if(a==="chkclear"){ setCheck([]); keepScroll(render); }
  else if(a==="sub"){ var sk=b.getAttribute("data-k"), sv=b.getAttribute("data-v"); if(sk==="wod"){ wod.mode=sv; saveWod(); } else { sub[sk]=sv; store.set("mob.sub",sub); } if(sk==="train"){ skView=null; skChk={}; if(tab!=="train"){ tab="train"; } } if(tab!=="today" && sk==="today"){ tab="today"; } render(); window.scrollTo(0,0); }
  else if(a==="bakfile"){ doDownload(); }
  else if(a==="bakcopy"){ doCopy(); }
  else if(a==="bakpaste"){ var ta=document.getElementById("imptext"); bakMsg = mergeBackup(ta?ta.value:""); keepScroll(render); }
  else if(a==="gotest"){ tab="test"; sub.test="test"; tstep=0; store.set("mob.sub",sub); render(); window.scrollTo(0,0); }
  else if(a==="settings"){ tab="settings"; render(); window.scrollTo(0,0); }
  else if(a==="theme"){ theme=b.getAttribute("data-v"); store.set("mob.theme",theme); applyTheme(); keepScroll(render); toast("Design: "+b.textContent); }
  else if(a==="place"){ placeOv = {all:b.getAttribute("data-v")}; store.set("mob.place",placeOv); keepScroll(render); toast(b.getAttribute("data-v")==="home" ? "Programme zuhause: ohne Gym-Ausrüstung" : "Programme in der Box: alle Übungen"); }
  else if(a==="vmset"){ setVmode(b.getAttribute("data-v")); keepScroll(render); toast("Ansage: "+VMN[vmode()]); }
  else if(a==="persist"){ persistAsk(true); }
  else if(a==="vmode"){ var nm2 = {off:"time", time:"eyes", eyes:"off"}[vmode()]; setVmode(nm2); renderGuide(); if(nm2==="eyes" && g){ announce(g.i); } }
  else if(a==="goplan"){ tab="plans"; sub.plans=b.getAttribute("data-v"); store.set("mob.sub",sub); render(); window.scrollTo(0,0); }
  else if(a==="intronext"){ introStep++; renderIntro(); }
  else if(a==="introskip"){ if(introStep>0){ introStep--; renderIntro(); } else { introOn=false; store.set("mob.intro",true); renderIntro(); } }
  else if(a==="introdone"){ introOn=false; store.set("mob.intro",true); renderIntro(); renderWhatsNew(); if(!tests.length){ tab="test"; sub.test="test"; tstep=0; render(); window.scrollTo(0,0); } }
  else if(a==="introshow"){ introStep=0; introOn=true; renderIntro(); }
  else if(a==="wnclose"){ seeVer(); }
  else if(a==="wnall"){ seeVer(); tab="changes"; render(); window.scrollTo(0,0); }
  else if(a==="pain"){ painFrom = tab==="today" ? "today" : "settings"; tab="pain"; render(); window.scrollTo(0,0); }
  else if(a==="painback"){ tab=painFrom; render(); window.scrollTo(0,0); }
  else if(a==="changes"){ tab="changes"; render(); window.scrollTo(0,0); }
  else if(a==="exreg"){ exreg=b.getAttribute("data-v"); var el2=document.getElementById("exlist"); keepScroll(render); }
  else if(a==="tstep"){ tstep=Math.max(0,Math.min(STEPS.length,tstep+parseInt(b.getAttribute("data-v"),10))); render(); window.scrollTo(0,0); }
  else if(a==="tgo"){ tstep=parseInt(b.getAttribute("data-v"),10); render(); window.scrollTo(0,0); }
  else if(a==="lvl"){ var lid=b.getAttribute("data-ex"), lv=parseInt(b.getAttribute("data-v"),10); if(lv===autoLevel(lid,weakness())){ delete lvlOv[lid]; } else { lvlOv[lid]=lv; } store.set("mob.lvl",lvlOv); keepScroll(render); toast(EX[lid].name+": "+LVN[lv]); }
  else if(a==="gowod"){ wod.mode=b.getAttribute("data-v"); saveWod(); tab="wod"; render(); window.scrollTo(0,0); }
  else if(a==="coolstart" || a==="warmstart"){ wod.mode=a==="warmstart"?"w":"c"; saveWod(); buildWod(); if(PROGS.W.items.length){ startGuide("W"); } else { tab="wod"; render(); } }
  else if(a==="resume"){ resumeGuide(); }
  else if(a==="resumedel"){ clearResume(); keepScroll(render); toast("Routine verworfen"); }
  else if(a==="askback"){ g.ask=false; g.running=g.wasRun; g.t=Date.now(); renderGuide(); }
  else if(a==="asklater"){ saveResume(); closeGuide(); render(); window.scrollTo(0,0); }
  else if(a==="askdrop"){ clearResume(); closeGuide(); render(); }
  else if(a==="focauto"){ focusMan = null; store.set("mob.focusMan",null); keepScroll(render); toast("Schwerpunkte nach Selbsttest"); }
  else if(a==="backok"){ store.set("mob.back",b.getAttribute("data-v")); keepScroll(render); }
  else if(a==="pzadd"){ addPause(); }
  else if(a==="pzdel"){ delPause(parseInt(b.getAttribute("data-i"),10)); }
  else if(a==="wodedit"){ tab="today"; sub.today="heute"; store.set("mob.sub",sub); wodOpen=true; render(); var wc=document.getElementById("wodcard"); if(wc && wc.scrollIntoView){ try{ wc.scrollIntoView({block:"start"}); }catch(e){} } var wi=document.getElementById("wsearch"); if(wi){ try{ wi.focus({preventScroll:true}); }catch(e){} } }
  else if(a==="trainoff"){ var tk=dayKey(); xtOpen=false; if(train.ovr[tk]==="extra"){ delete train.ovr[tk]; delete train.xt[tk]; } else { train.ovr[tk]="off"; } saveTrain(); keepScroll(render); toast("Heute keine CrossFit-Stunde"); }
  else if(a==="trainon"){ delete train.ovr[dayKey()]; saveTrain(); keepScroll(render); toast("Heute CrossFit-Stunde"); }
  else if(a==="trainextra"){ xtOpen=true; keepScroll(render); var xf=document.getElementById("xform"); if(xf && xf.scrollIntoView){ try{ xf.scrollIntoView({block:"center"}); }catch(e){} } }
  else if(a==="xtcancel"){ xtOpen=false; keepScroll(render); }
  else if(a==="xtsave"){ var xi=document.getElementById("xtime"), xv=xi?xi.value:""; if(!/^\d{2}:\d{2}$/.test(xv)){ toast("Bitte eine Uhrzeit wählen"); return; } train.ovr[dayKey()]="extra"; train.xt[dayKey()]=xv; xtOpen=false; saveTrain(); render(); window.scrollTo(0,0); toast("Zusätzliche CrossFit-Stunde um "+timeTxt()); }
  else if(a==="tday"){ var td=parseInt(b.getAttribute("data-v"),10), ti=train.days.indexOf(td); if(ti>=0){ train.days.splice(ti,1); } else { train.days.push(td); train.days.sort(); } saveTrain(); keepScroll(render); toast(DAYS[td]+(ti>=0?": kein Trainingstag":": Trainingstag")); }
  else if(a==="ministart"){ if(g){ closeGuide(); } startMini(); }
  else if(a==="xstart"){ if(g){ closeGuide(); } startExtra(b.getAttribute("data-v")); }
  else if(a==="xgo"){ tab="train"; sub.train="extra"; store.set("mob.sub",sub); skView=null; render(); window.scrollTo(0,0); }
  else if(a==="goskill"){ tab="train"; sub.train=b.getAttribute("data-v"); store.set("mob.sub",sub); skView=null; render(); window.scrollTo(0,0); }
  else if(a==="skstart"){ startSkill(b.getAttribute("data-v")); }
  else if(a==="skpick"){ var spk=b.getAttribute("data-k"), spv=parseInt(b.getAttribute("data-v"),10); skills.st[spk]=spv; skills.since[spk]=dayKey(); if(!skills.pairSince){ skills.pairSince=dayKey(); } saveSkills(); skOpen=""; keepScroll(render); toast(SKILLS[spk].n+": Stufe "+(spv+1)); }
  else if(a==="skwt"){ var swk=b.getAttribute("data-k"); skills.wt[swk+":"+skStage(swk)]=parseFloat(b.getAttribute("data-v")); saveSkills(); keepScroll(render); toast("Gegengewicht: "+kg(parseFloat(b.getAttribute("data-v")))); }
  else if(a==="sknode"){ var snv=b.getAttribute("data-v"); skOpen = skOpen===snv ? "" : snv; keepScroll(render); }
  else if(a==="skchkgo"){ var scid=b.getAttribute("data-v"); if(g){ closeGuide(); } tab="train"; sub.train=scid; store.set("mob.sub",sub); skChk={}; skView={k:"chk", id:scid}; render(); window.scrollTo(0,0); }
  else if(a==="skexgo"){ skView={k:"ex", id:b.getAttribute("data-v")}; render(); window.scrollTo(0,0); }
  else if(a==="skart"){ skills.jart=b.getAttribute("data-v"); saveSkills(); keepScroll(render); toast("Heute: "+JART[jart()][0]); }
  else if(a==="skohgo"){ skChk={}; skView={k:"oh", id:b.getAttribute("data-v")}; render(); window.scrollTo(0,0); }
  else if(a==="skoh"){ var ohk=b.getAttribute("data-k"); skChk[ohk]=b.getAttribute("data-v"); if(ohk==="a"){ delete skChk.b; } keepScroll(render); }
  else if(a==="skohsave"){ saveOh(b.getAttribute("data-v")); keepScroll(render); toast("Ergebnis gespeichert"); }
  else if(a==="bestdel"){ var bdv=b.getAttribute("data-v"), bdp=bdv.split(":"); if(bestDel===bdv){ bestDel=""; delBest(bdp[0],parseInt(bdp[1],10)); keepScroll(render); toast("Eintrag gelöscht"); } else { bestDel=bdv; keepScroll(render); } }
  else if(a==="skback"){ skView=null; skChk={}; render(); window.scrollTo(0,0); }
  else if(a==="skck"){ var ckv=b.getAttribute("data-v"); if(ckv==="l"||ckv==="r"){ skChk[ckv]=!skChk[ckv]; } else { skChk.y = ckv==="y"; } keepScroll(render); }
  else if(a==="sksave"){ saveCheck(b.getAttribute("data-v")); render(); window.scrollTo(0,0); }
  else if(a==="skpairedit"){ skPairEdit=true; skPairSel=skills.pair.slice(); keepScroll(render); }
  else if(a==="skpaircancel"){ skPairEdit=false; skPairSel=[]; keepScroll(render); }
  else if(a==="skpairtog"){ skPairToggle(b.getAttribute("data-v")); keepScroll(render); }
  else if(a==="skpairset"){ var pids=(b.getAttribute("data-v")||"").split(","); if(skPairSet(pids)){ render(); window.scrollTo(0,0); toast("Neues Paar: "+SKILLS[pids[0]].s+" und "+SKILLS[pids[1]].s); } }
  else if(a==="skpairkeep"){ skills.pairSince=dayKey(); saveSkills(); keepScroll(render); toast("Weiter mit diesem Paar"); }
  else if(a==="gotab"){ tab=b.getAttribute("data-v"); render(); window.scrollTo(0,0); }
  else if(a==="wmin"){ wod.mins=wod.mins||{w:wod.min,c:wod.min}; wod.mins[wod.mode]=parseInt(b.getAttribute("data-v"),10); saveWod(); keepScroll(render); }
  else if(a==="wmv"){ var mid=b.getAttribute("data-v"), ix=wod.mv.indexOf(mid); if(ix>=0){ wod.mv.splice(ix,1); toast(MV[mid].n+" entfernt"); } else { wod.mv.push(mid); } saveWod(); keepScroll(render); }
  else if(a==="wadd"){ var aid=b.getAttribute("data-v"); if(wod.mv.indexOf(aid)<0){ wod.mv.push(aid); } wq=""; saveWod(); var wa=document.activeElement; if(!(wa && wa.id==="wsearch" && wodPatch())){ keepScroll(render); } toast(MV[aid].n+" hinzugefügt"); }
  else if(a==="wclear"){ wod.mv=[]; saveWod(); keepScroll(render); toast("Auswahl geleert"); }
  else if(a==="close"){ if(!g.fin && hasProgress()){ g.ask=true; g.wasRun=g.running; g.running=false; sayStop(); saveResume(); renderGuide(); } else { closeGuide(); } }
  else if(a==="pause"){ g.running=!g.running; g.t=Date.now(); if(!g.running){ sayStop(); } renderGuide(); }
  else if(a==="next"){ if(g.phase==="reps"){ g.ok[g.i] = true; } /* ab 5.16.1 in jeder Routine, vorher fehlten die normalen */ if(PROGS[g.p] && PROGS[g.p].sk && g.phase==="reps"){ var cs = g.flat[g.i]; if(cs && cs.q){ g.cnt = g.cnt||{}; if(g.cnt[g.i]==null) g.cnt[g.i] = cs.r; } } next(); }
  else if(a==="cnt"){ g.cnt = g.cnt||{}; var cmax = g.flat[g.i].r; g.cnt[g.i] = Math.max(0, Math.min(cmax, parseInt(b.getAttribute("data-v"),10))); saveResume(); renderGuide(); }
  else if(a==="rdlstep"){ var rw = parseKg(document.getElementById("rdlw").value), rs = parseInt(b.getAttribute("data-v"),10)*SSTEP; g.w = rw ? Math.max(SSTEP, Math.min(397.5, rw+rs)) : 20; renderGuide(); }
  else if(a==="rdlgo"){ var gw = parseKg(document.getElementById("rdlw").value); if(!gw && document.getElementById("rdlw").value.trim()){ toast("Bitte ein Gewicht in kg eingeben"); return; } if(gw!==rdl.wt){ rdl.wt = gw; saveRdl(); } PROGS.S = buildStrength(); startGuide("S",true); }
  else if(a==="rdlok"){ var rl = rdl.log[rdl.log.length-1], rok = b.getAttribute("data-v")==="1"; if(rl){ rl.ok = rok; } saveRdl(); g.rq = rok ? 2 : 0; renderGuide(); }
  else if(a==="rdlup"){ if(b.getAttribute("data-v")==="1"){ rdl.wt = PROGS.S.kg + SSTEP; saveRdl(); } g.rq = 0; renderGuide(); }
  else if(a==="skip"){ if(justStarted()) return; if(!g.ok[g.i]){ g.skipped = true; } next(); }
  else if(a==="go"){ if(g.phase==="ready" && !g.flat[g.i].s){ g.phase="reps"; g.left=0; g.t0=Date.now(); renderGuide(); } else if(g.phase==="ready"){ g.phase="run"; g.t0=Date.now(); g.left=g.flat[g.i].s; g.t=Date.now(); tone("start"); renderGuide(); } }
  else if(a==="prev"){ prev(); }
  else if(a==="how"){ g.how=!g.how; renderGuide(); }
  else if(a==="finish"){ closeGuide(); render(); }
  else if(a==="goal"){ goal=Math.max(2,Math.min(7,goal+parseInt(b.getAttribute("data-v"),10))); store.set("mob.goal",goal); keepScroll(render); toast("Wochenziel: "+goal+" Tage"); }
  else if(a==="rate"){
    var id = b.getAttribute("data-id"), sd = b.getAttribute("data-side"), v = parseInt(b.getAttribute("data-v"),10);
    if(sd){ if(!draft[id] || typeof draft[id]!=="object"){ draft[id] = {}; } draft[id][sd] = v; } else { draft[id] = v; }
    keepScroll(render);
  }
  else if(a==="save"){
    if(openCount()>0) return;
    var vv = {}; for(var k3 in vals){ if(vals[k3]) vv[k3]=vals[k3]; }
    var scores = {}, sides = {};
    TESTS.forEach(function(t){ scores[t.id] = scoreOf(t,draft[t.id]); if(t.sides){ sides[t.id] = {l:draft[t.id].l, r:draft[t.id].r}; } });
    var tot = 0; for(var kk in scores){ tot += scores[kk]; }
    var prevT = sortedTests().slice(-1)[0];
    var newT = {id:Date.now(), date:dayKey(), scores:scores, sides:sides, vals:vv, total:tot, s5:true};
    tests.push(newT);
    store.set("mob.tests",tests); draft={}; vals={};
    var soon = !!prevT && (keyToDate(newT.date)-keyToDate(prevT.date))/86400000 < 21;
    var prDone = progOnTestSaved(newT);
    testMsg = {imp:improvements(prevT,newT), nb:newBadges(), first:!prevT, soon:soon, prog:prDone};
    tstep = 0; sub.test = "hist"; store.set("mob.sub",sub);
    render(); window.scrollTo(0,0);
  }
  else if(a==="del"){
    var did = parseInt(b.getAttribute("data-i"),10);
    if(delArm===did){ tests = tests.filter(function(t){ return t.id!==did; }); store.set("mob.tests",tests); delArm=null; } else { delArm=did; }
    keepScroll(render);
  }
  else if(a==="copy"){
    var txt = tests.slice().sort(function(x,y){ return x.date<y.date?-1:1; }).map(function(r){
      return fmt(r.date)+": "+pctOf(r)+" % ("+TESTS.filter(function(t){ return r.scores[t.id]!=null; }).map(function(t){ return t.name+" "+RAMP[r.scores[t.id]]; }).join(", ")+")";
    }).join("\n");
    try{ navigator.clipboard.writeText(txt).then(function(){ setMsg("copymsg","Kopiert"); }, function(){ setMsg("copymsg","Kopieren nicht möglich"); }); }catch(e){ setMsg("copymsg","Kopieren nicht möglich"); }
  }
});
function setMsg(id,m){ if(id==="copymsg"){ copyMsg = m; } var el=document.getElementById(id); if(el){ el.textContent=m; } }
document.addEventListener("input", function(ev){ var id = ev.target.getAttribute && ev.target.getAttribute("data-val"); if(id){ vals[id] = ev.target.value; } });
document.addEventListener("change", function(ev){
  var fi = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-foc");
  if(fi!=null && latestTest()){ var fa2 = focusRegs().slice(); fa2[+fi] = ev.target.value; fa2 = [fa2[0],fa2[1]].filter(Boolean); focusMan = {test:latestTest().id, regs:fa2}; store.set("mob.focusMan",focusMan); keepScroll(render); toast(fa2.length ? "Schwerpunkte: "+focusNames() : "Keine Schwerpunkte"); return; }
  var bk = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-best");
  if(bk){ var bv = parseFloat(String(ev.target.value).replace(",",".")); bestDel = "";
    if(bv>0 && bv<=400){ setBest(bk, Math.round(bv*10)/10); toast("Bestwert gespeichert"); }
    else if(String(ev.target.value).trim()==="" && !(ev.target.validity && ev.target.validity.badInput)){ setBest(bk, null); toast("Bestwert geleert, der Verlauf bleibt"); }
    else { toast("Bitte 1 bis 400 kg eingeben"); }
    keepScroll(render); return; }
  if(ev.target && ev.target.id==="grin"){ var gv=String(ev.target.value).trim(), gn=/^\d{1,3}$/.test(gv) ? parseInt(gv,10) : -1; if(gv===""){ histSet(dayKey(),"gr",null); toast("Body Battery entfernt"); } else if(gn>=0 && gn<=100){ histSet(dayKey(),"gr",gn); toast("Body Battery: "+gn); } else { toast("Bitte 0 bis 100 eingeben"); } openMap.chk=true; keepScroll(render); return; }
  if(ev.target && ev.target.id==="anchor"){ anchor = String(ev.target.value).trim().slice(0,90); store.set("mob.anchor",anchor); keepScroll(render); toast(anchor ? "Satz gespeichert" : "Satz ausgeblendet"); return; }
  if(ev.target && ev.target.id==="ttime" && /^\d{2}:\d{2}$/.test(ev.target.value)){ train.time = ev.target.value; saveTrain(); keepScroll(render); toast("Beginn der CrossFit-Stunde: "+timeTxt(train.time)); return; }
  if(ev.target && ev.target.id==="impfile" && ev.target.files && ev.target.files[0]){
    var fr = new FileReader(); fr.onload = function(){ bakMsg = mergeBackup(fr.result); keepScroll(render); }; fr.onerror = function(){ bakMsg = "Die Datei konnte nicht gelesen werden."; keepScroll(render); }; fr.readAsText(ev.target.files[0]); return;
  }
});
render();
renderIntro();
renderWhatsNew();

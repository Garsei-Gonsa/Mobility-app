/* js/events.js – Alle Knöpfe (data-act) und der Start der App (render). */

/* ---------- Events ---------- */
document.addEventListener("input", function(ev){
  if(ev.target && ev.target.id==="exsearch"){ exq = ev.target.value; var xl=document.getElementById("exlist"); if(xl){ xl.innerHTML = exListHtml(); } }
  if(ev.target && ev.target.id==="wsearch"){ wq = ev.target.value; var sg=document.getElementById("wsugg"); if(sg){ sg.innerHTML = suggHtml(); } }
});
document.addEventListener("keydown", function(ev){
  if(ev.target && ev.target.id==="wsearch" && ev.key==="Enter"){ ev.preventDefault(); var f=document.querySelector("#wsugg .sugg"); if(f){ f.click(); } else { ev.target.blur(); } }
});
document.addEventListener("click", function(ev){
  var tb = ev.target.closest("#tabs button");
  if(tb){ tab = tb.getAttribute("data-tab"); render(); window.scrollTo(0,0); return; }
  var b = ev.target.closest("[data-act]");
  var bmap = !b && ev.target.closest(".bodymap");
  if(bmap){ var nz = nearestZone(bmap, ev.clientX, ev.clientY); b = nz && bmap.querySelector('[data-act="chk"][data-v="'+nz+'"]'); }
  if(!b) return;
  var a = b.getAttribute("data-act");
  if(a==="start"){ var sp=b.getAttribute("data-p"); if(sp==="W"){ buildWod(); } else { buildDaily(); } startGuide(sp); }
  else if(a==="chk"){ var cr=b.getAttribute("data-v"), cl=todayCheck().slice(), ci=cl.indexOf(cr); if(ci>=0){ cl.splice(ci,1); } else { cl.push(cr); } setCheck(cl); openMap.chk=true; keepScroll(render); toast(ci>=0 ? REG[cr]+" entfernt" : "Heute Fokus: "+REG[cr]); }
  else if(a==="pstart"){ var pid=b.getAttribute("data-v"); if(prog && progArm!==pid){ progArm=pid; keepScroll(render); return; } var lt=sortedTests().slice(-1)[0]; prog={id:pid, start:dayKey(), startTest: lt?lt.id:null, sessions:[]}; store.set("mob.prog",prog); progArm=null; render(); window.scrollTo(0,0); toast("Programm gestartet: "+PLAN[pid].n); }
  else if(a==="pstop"){ if(progArm!=="stop"){ progArm="stop"; keepScroll(render); return; } prog=null; store.set("mob.prog",null); progArm=null; keepScroll(render); toast("Programm beendet"); }
  else if(a==="chkclear"){ setCheck([]); keepScroll(render); }
  else if(a==="sub"){ var sk=b.getAttribute("data-k"), sv=b.getAttribute("data-v"); if(sk==="wod"){ wod.mode=sv; saveWod(); } else { sub[sk]=sv; store.set("mob.sub",sub); } if(sk==="train"){ skView=null; skChk={}; if(tab!=="train"){ tab="train"; } } if(tab!=="today" && sk==="today"){ tab="today"; } render(); window.scrollTo(0,0); }
  else if(a==="bakfile"){ doDownload(); }
  else if(a==="bakcopy"){ doCopy(); }
  else if(a==="bakpaste"){ var ta=document.getElementById("imptext"); bakMsg = mergeBackup(ta?ta.value:""); keepScroll(render); }
  else if(a==="gotest"){ tab="test"; sub.test="test"; tstep=0; store.set("mob.sub",sub); render(); window.scrollTo(0,0); }
  else if(a==="settings"){ tab="settings"; render(); window.scrollTo(0,0); }
  else if(a==="theme"){ theme=b.getAttribute("data-v"); store.set("mob.theme",theme); applyTheme(); keepScroll(render); toast("Design: "+b.textContent); }
  else if(a==="place"){ placeOv = {all:b.getAttribute("data-v")}; store.set("mob.place",placeOv); keepScroll(render); toast(b.getAttribute("data-v")==="home" ? "Überall Zuhause: ohne Gym-Ausrüstung" : "Überall Box: alle Übungen"); }
  else if(a==="vmset"){ setVmode(b.getAttribute("data-v")); keepScroll(render); toast("Ansage: "+VMN[vmode()]); }
  else if(a==="vmode"){ var nm2 = {off:"time", time:"eyes", eyes:"off"}[vmode()]; setVmode(nm2); renderGuide(); if(nm2==="eyes" && g){ announce(g.i); } }
  else if(a==="goplan"){ tab="plans"; sub.plans=b.getAttribute("data-v"); store.set("mob.sub",sub); render(); window.scrollTo(0,0); }
  else if(a==="intronext"){ introStep++; renderIntro(); }
  else if(a==="introskip"){ if(introStep>0){ introStep--; renderIntro(); } else { introOn=false; store.set("mob.intro",true); renderIntro(); } }
  else if(a==="introdone"){ introOn=false; store.set("mob.intro",true); renderIntro(); renderWhatsNew(); if(!tests.length){ tab="test"; sub.test="test"; tstep=0; render(); window.scrollTo(0,0); } }
  else if(a==="introshow"){ introStep=0; introOn=true; renderIntro(); }
  else if(a==="wnclose"){ seeVer(); }
  else if(a==="wnall"){ seeVer(); tab="changes"; render(); window.scrollTo(0,0); }
  else if(a==="changes"){ tab="changes"; render(); window.scrollTo(0,0); }
  else if(a==="eyesset"){ eyesFree = b.getAttribute("data-v")==="1"; if(eyesFree){ voiceOn=true; store.set("mob.voice",true); } store.set("mob.eyes",eyesFree); keepScroll(render); toast(eyesFree?"Ohne Hinschauen: an":"Ohne Hinschauen: aus"); }
  else if(a==="voiceset"){ voiceOn = b.getAttribute("data-v")==="1"; store.set("mob.voice",voiceOn); keepScroll(render); }
  else if(a==="exreg"){ exreg=b.getAttribute("data-v"); var el2=document.getElementById("exlist"); keepScroll(render); }
  else if(a==="tstep"){ tstep=Math.max(0,Math.min(STEPS.length,tstep+parseInt(b.getAttribute("data-v"),10))); render(); window.scrollTo(0,0); }
  else if(a==="tgo"){ tstep=parseInt(b.getAttribute("data-v"),10); render(); window.scrollTo(0,0); }
  else if(a==="lvl"){ var lid=b.getAttribute("data-ex"), lv=parseInt(b.getAttribute("data-v"),10); if(lv===autoLevel(lid,weakness())){ delete lvlOv[lid]; } else { lvlOv[lid]=lv; } store.set("mob.lvl",lvlOv); keepScroll(render); toast(EX[lid].name+": "+LVN[lv]); }
  else if(a==="gowod"){ wod.mode=b.getAttribute("data-v"); saveWod(); tab="wod"; render(); window.scrollTo(0,0); }
  else if(a==="coolstart"){ wod.mode="c"; saveWod(); buildWod(); if(PROGS.W.items.length){ startGuide("W"); } else { tab="wod"; render(); } }
  else if(a==="resume"){ resumeGuide(); }
  else if(a==="resumedel"){ clearResume(); keepScroll(render); toast("Routine verworfen"); }
  else if(a==="askback"){ g.ask=false; g.running=g.wasRun; g.t=Date.now(); renderGuide(); }
  else if(a==="asklater"){ saveResume(); closeGuide(); render(); window.scrollTo(0,0); }
  else if(a==="askdrop"){ clearResume(); closeGuide(); render(); }
  else if(a==="focauto"){ focusMan = null; store.set("mob.focusMan",null); keepScroll(render); toast("Schwerpunkte nach Selbsttest"); }
  else if(a==="pzadd"){ addPause(); }
  else if(a==="pzdel"){ delPause(parseInt(b.getAttribute("data-i"),10)); }
  else if(a==="wodedit"){ tab="today"; sub.today="heute"; store.set("mob.sub",sub); wodOpen=true; render(); var wc=document.getElementById("wodcard"); if(wc && wc.scrollIntoView){ try{ wc.scrollIntoView({block:"start"}); }catch(e){} } var wi=document.getElementById("wsearch"); if(wi){ try{ wi.focus({preventScroll:true}); }catch(e){} } }
  else if(a==="trainoff"){ var tk=dayKey(); if(train.ovr[tk]==="extra"){ delete train.ovr[tk]; } else { train.ovr[tk]="off"; } saveTrain(); keepScroll(render); toast("Heute kein Training"); }
  else if(a==="trainon"){ delete train.ovr[dayKey()]; saveTrain(); keepScroll(render); toast("Heute Training"); }
  else if(a==="trainextra"){ train.ovr[dayKey()]="extra"; saveTrain(); wodOpen=true; render(); window.scrollTo(0,0); toast("Heute zusätzlich Training"); }
  else if(a==="tday"){ var td=parseInt(b.getAttribute("data-v"),10), ti=train.days.indexOf(td); if(ti>=0){ train.days.splice(ti,1); } else { train.days.push(td); train.days.sort(); } saveTrain(); keepScroll(render); toast(DAYS[td]+(ti>=0?": kein Trainingstag":": Trainingstag")); }
  else if(a==="goskill"){ tab="train"; sub.train=b.getAttribute("data-v"); store.set("mob.sub",sub); skView=null; render(); window.scrollTo(0,0); }
  else if(a==="skstart"){ startSkill(b.getAttribute("data-v")); }
  else if(a==="skpick"){ var spk=b.getAttribute("data-k"), spv=parseInt(b.getAttribute("data-v"),10); skills.st[spk]=spv; skills.since[spk]=dayKey(); if(!skills.pairSince){ skills.pairSince=dayKey(); } saveSkills(); skOpen=""; keepScroll(render); toast(SKILLS[spk].n+": Stufe "+(spv+1)); }
  else if(a==="skwt"){ var swk=b.getAttribute("data-k"); skills.wt[swk+":"+skStage(swk)]=parseFloat(b.getAttribute("data-v")); saveSkills(); keepScroll(render); toast("Gegengewicht: "+kg(parseFloat(b.getAttribute("data-v")))); }
  else if(a==="sknode"){ var snv=b.getAttribute("data-v"); skOpen = skOpen===snv ? "" : snv; keepScroll(render); }
  else if(a==="skchkgo"){ var scid=b.getAttribute("data-v"); if(g){ closeGuide(); } tab="train"; sub.train=scid; store.set("mob.sub",sub); skChk={}; skView={k:"chk", id:scid}; render(); window.scrollTo(0,0); }
  else if(a==="skexgo"){ skView={k:"ex", id:b.getAttribute("data-v")}; render(); window.scrollTo(0,0); }
  else if(a==="skback"){ skView=null; skChk={}; render(); window.scrollTo(0,0); }
  else if(a==="skck"){ var ckv=b.getAttribute("data-v"); if(ckv==="l"||ckv==="r"){ skChk[ckv]=!skChk[ckv]; } else { skChk.y = ckv==="y"; } keepScroll(render); }
  else if(a==="sksave"){ saveCheck(b.getAttribute("data-v")); render(); window.scrollTo(0,0); }
  else if(a==="skpairedit"){ skPairEdit=true; skPairSel=skills.pair.slice(); keepScroll(render); }
  else if(a==="skpaircancel"){ skPairEdit=false; skPairSel=[]; keepScroll(render); }
  else if(a==="skpairtog"){ skPairToggle(b.getAttribute("data-v")); keepScroll(render); }
  else if(a==="skpairset"){ var pids=(b.getAttribute("data-v")||"").split(","); if(skPairSet(pids)){ render(); window.scrollTo(0,0); toast("Neues Paar: "+SKILLS[pids[0]].s+" und "+SKILLS[pids[1]].s); } }
  else if(a==="skpairkeep"){ skills.pairSince=dayKey(); saveSkills(); keepScroll(render); toast("Weiter mit diesem Paar"); }
  else if(a==="gotab"){ tab=b.getAttribute("data-v"); render(); window.scrollTo(0,0); }
  else if(a==="wmode"){ wod.mode=b.getAttribute("data-v"); saveWod(); keepScroll(render); }
  else if(a==="wmin"){ wod.mins=wod.mins||{w:wod.min,c:wod.min}; wod.mins[wod.mode]=parseInt(b.getAttribute("data-v"),10); saveWod(); keepScroll(render); }
  else if(a==="wmv"){ var mid=b.getAttribute("data-v"), ix=wod.mv.indexOf(mid); if(ix>=0){ wod.mv.splice(ix,1); toast(MV[mid].n+" entfernt"); } else { wod.mv.push(mid); } saveWod(); keepScroll(render); }
  else if(a==="wadd"){ var aid=b.getAttribute("data-v"); if(wod.mv.indexOf(aid)<0){ wod.mv.push(aid); } wq=""; saveWod(); try{ if(document.activeElement){ document.activeElement.blur(); } }catch(e){} keepScroll(render); toast(MV[aid].n+" hinzugefügt"); var ws=document.getElementById("wsel"); if(ws && ws.scrollIntoView){ try{ ws.scrollIntoView({block:"nearest"}); }catch(e){} } }
  else if(a==="wclear"){ wod.mv=[]; saveWod(); keepScroll(render); toast("Auswahl geleert"); }
  else if(a==="close"){ if(!g.fin && hasProgress()){ g.ask=true; g.wasRun=g.running; g.running=false; sayStop(); saveResume(); renderGuide(); } else { closeGuide(); } }
  else if(a==="pause"){ g.running=!g.running; g.t=Date.now(); if(!g.running){ sayStop(); } renderGuide(); }
  else if(a==="next"){ if(PROGS[g.p] && PROGS[g.p].sk && g.phase==="reps"){ g.ok[g.i] = true; var cs = g.flat[g.i]; if(cs && cs.q){ g.cnt = g.cnt||{}; if(g.cnt[g.i]==null) g.cnt[g.i] = cs.r; } } next(); }
  else if(a==="cnt"){ g.cnt = g.cnt||{}; var cmax = g.flat[g.i].r; g.cnt[g.i] = Math.max(0, Math.min(cmax, parseInt(b.getAttribute("data-v"),10))); saveResume(); renderGuide(); }
  else if(a==="skip"){ if(!g.ok[g.i]){ g.skipped = true; } next(); }
  else if(a==="go"){ if(g.phase==="ready" && !g.flat[g.i].s){ g.phase="reps"; g.left=0; renderGuide(); } else if(g.phase==="ready"){ g.phase="run"; g.left=g.flat[g.i].s; g.t=Date.now(); beep(); renderGuide(); } }
  else if(a==="prev"){ prev(); }
  else if(a==="how"){ g.how=!g.how; renderGuide(); }
  else if(a==="voice"){ voiceOn=!voiceOn; store.set("mob.voice",voiceOn); if(!voiceOn){ sayStop(); } renderGuide(); }
  else if(a==="eyes"){ eyesFree=!eyesOn(); if(eyesFree){ voiceOn=true; store.set("mob.voice",true); } store.set("mob.eyes",eyesFree); if(g){ renderGuide(); if(eyesFree){ announce(g.i); } } else { keepScroll(render); } }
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
  if(bk){ var bv = parseFloat(String(ev.target.value).replace(",",".")); if(bv>0 && bv<400){ skills.best[bk] = Math.round(bv*10)/10; } else { delete skills.best[bk]; } saveSkills(); keepScroll(render); toast("Bestwert gespeichert"); return; }
  if(ev.target && ev.target.id==="ttime" && /^\d{2}:\d{2}$/.test(ev.target.value)){ train.time = ev.target.value; saveTrain(); keepScroll(render); toast("Beginn der Stunde: "+timeTxt()); return; }
  if(ev.target && ev.target.id==="impfile" && ev.target.files && ev.target.files[0]){
    var fr = new FileReader(); fr.onload = function(){ bakMsg = mergeBackup(fr.result); keepScroll(render); }; fr.onerror = function(){ bakMsg = "Die Datei konnte nicht gelesen werden."; keepScroll(render); }; fr.readAsText(ev.target.files[0]); return;
  }
});
render();
renderIntro();
renderWhatsNew();

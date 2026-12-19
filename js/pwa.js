/* js/pwa.js – PWA: Service Worker und Updates, dauerhafter Speicher, Nachladen von NoSleep. Wird als letzte Datei geladen. */

/* ---------- Offline und Updates (Service Worker, Datei sw.js) ---------- */

/* Eine neue Version wartet im Hintergrund. Sie wird nur übernommen, wenn gerade nichts läuft:
   beim Öffnen der App oder wenn sie aus dem Hintergrund zurückkommt. Nie während einer Routine
   und nie mitten im Selbsttest. Danach lädt die Seite einmal neu. */
var swReg = null, swReload = false;
function appIdle(){
  if(g) return false;
  if(Object.keys(draft).length || Object.keys(vals).length) return false;
  var it = document.getElementById("imptext"); if(it && it.value) return false;
  return true;
}
function swApply(){
  if(!swReg || !swReg.waiting || !navigator.serviceWorker.controller || !appIdle()) return;
  swReload = true; swReg.waiting.postMessage("skipWaiting");
}
if("serviceWorker" in navigator && (location.protocol==="https:" || location.hostname==="localhost" || location.hostname==="127.0.0.1")){
  navigator.serviceWorker.addEventListener("controllerchange", function(){ if(swReload){ swReload = false; location.reload(); } });
  navigator.serviceWorker.register("sw.js").then(function(r){
    swReg = r; swApply();
  }, function(){});
  document.addEventListener("visibilitychange", function(){
    if(!swReg) return;
    if(document.visibilityState==="visible"){ swApply(); try{ swReg.update().catch(function(){}); }catch(e){} }
  });
}

/* ---------- Dauerhafter Speicher ---------- */

/* Bittet den Browser, die Daten nicht von selbst zu löschen, wenn der Speicher knapp wird.
   Beim ersten Start einmal automatisch, danach nur über den Knopf in den Einstellungen. */
var persistState = "pending";
function persistCard(){
  var t = persistState==="yes" ? "Aktiv. Der Browser löscht deine Daten nicht von selbst, auch wenn der Speicher knapp wird."
        : persistState==="no" ? "Nicht aktiv. Wird der Speicher knapp, darf der Browser die Daten löschen. Eine Sicherung schützt dich trotzdem."
        : persistState==="na" ? "Dieser Browser kennt keinen dauerhaften Speicher. Mach regelmäßig eine Sicherung."
        : "Wird geprüft …";
  var h = '<div class="card"><div class="row between"><h3>Dauerhafter Speicher</h3><span class="small'+(persistState==="yes"?'':' muted')+'"><b>'+(persistState==="yes"?"Aktiv":persistState==="no"?"Aus":persistState==="na"?"Nicht verfügbar":"…")+'</b></span></div><p class="muted small" style="margin:4px 0 0">'+t+'</p>';
  if(persistState==="no"){ h += '<button data-act="persist" style="width:100%;margin-top:10px">Dauerhaft speichern anfordern</button>'; }
  return h + '</div>';
}
function persistShow(){ if(tab==="settings"){ keepScroll(render); } }
function persistAsk(byHand){
  try{
    store.set("mob.persistAsked", true);
    navigator.storage.persist().then(function(ok){
      persistState = ok ? "yes" : "no"; persistShow();
      if(byHand){ toast(ok ? "Dauerhafter Speicher ist aktiv" : "Der Browser hat abgelehnt"); }
    }, function(){ persistState = "no"; persistShow(); });
  }catch(e){ persistState = "na"; persistShow(); }
}
(function(){
  try{
    if(!(navigator.storage && navigator.storage.persisted && navigator.storage.persist)){ persistState = "na"; return; }
    navigator.storage.persisted().then(function(p){
      persistState = p ? "yes" : "no"; persistShow();
      if(!p && !store.get("mob.persistAsked", false)){ persistAsk(false); }
    }, function(){ persistState = "na"; persistShow(); });
  }catch(e){ persistState = "na"; }
})();

/* ---------- Nachladen: Wach-Halten erst nach dem ersten Anzeigen ---------- */
(function(){
  function later(fn){ if(window.requestIdleCallback){ requestIdleCallback(fn,{timeout:1500}); } else { setTimeout(fn,300); } }
  later(function(){
    try{ if(!window.NoSleep){ var sc = document.createElement("script"); sc.src = "vendor/NoSleep.min.js"; sc.async = true; document.head.appendChild(sc); } }catch(e){}
  });
})();

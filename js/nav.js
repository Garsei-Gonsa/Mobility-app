/* js/nav.js – Zurück-Taste des Handys (ab 5.4.2). Jede Ansicht bekommt einen Eintrag im Browser-Verlauf.
   Zurück führt zur vorigen Ansicht, im geführten Ablauf zur Rückfrage, bei offener Tastatur nur zum Schließen der Tastatur.
   Ab 5.13.1 bleibt die installierte App auf „Heute“ offen: Firefox zeigte beim Verlassen teils ein leeres Fenster. */

/* Eintrag im Verlauf: {i: Tiefe, k: Ansicht als Text, v: Ansicht, gd: geführter Ablauf}. „Heute“ hat i = 0.
   Darunter liegt in der installierten App ein Wächter (i = -1). Er entsteht beim ersten Öffnen, der Eintrag für „Heute“ erst beim ersten Tippen:
   Browser überspringen beim Zurückgehen Einträge, auf denen nie getippt wurde. n = Fassung dieser Einträge (2 ab 5.13.1). */
var navBusy = false, navTimer = null;
var NAVSUB = {today:"today", mob:"mob", train:"train", settings:"set"};
function navView(){ var k = NAVSUB[tab]; return {tab:tab, sub:k ? (sub[k]||"") : "", sk:tab==="train" ? skView : null}; }
function navHome(){ return !g && tab==="today" && sub.today!=="fort"; }
function navKey(){ return g ? "guide" : navHome() ? "home" : JSON.stringify(navView()); }
function navState(){ var s = history.state; return s && typeof s.i==="number" && (s.n===2 || !NAVAPP) ? s : null; }
var NAVAPP = !!window.matchMedia && !matchMedia("(display-mode: browser)").matches; /* installiert, nicht im Browser-Tab */
function navTap(){ var s = navState(); if(s && s.i<0 && !navBusy){ history.pushState({i:0, k:"home", n:2},""); } }
document.addEventListener("click", navTap, true);
/* Tastatur offen? Dann ist die sichtbare Höhe deutlich kleiner als der Bildschirm. kbEnd = wann sie zuletzt zuging, falls das System sie beim selben Tastendruck schließt */
var kbWas = false, kbEnd = 0;
function kbOpen(){
  var a = document.activeElement; if(!a || !/^(INPUT|TEXTAREA)$/.test(a.tagName) || /^(checkbox|radio|range|file|button)$/.test(a.type)) return false;
  var v = window.visualViewport; return Math.min(window.innerHeight, v ? v.height*v.scale : 9999) < screen.height*0.7;
}
function kbCheck(){ var o = kbOpen(); if(kbWas && !o){ kbEnd = Date.now(); } kbWas = o; }
window.addEventListener("resize", kbCheck); if(window.visualViewport){ visualViewport.addEventListener("resize", kbCheck); }
function navWait(){ navBusy = true; clearTimeout(navTimer); navTimer = setTimeout(function(){ navBusy = false; navSync(); }, 1000); }
/* Nach jedem Zeichnen: Verlauf an die Ansicht angleichen */
function navSync(){
  if(navBusy || !window.history || !history.pushState) return;
  try{
    var st = navState(), k = navKey();
    if(!st){ history.replaceState({i:NAVAPP?-1:0, k:"home", n:2},""); st = navState(); if(!st) return; }
    if(st.i<0) return; /* noch nichts angetippt */
    if(st.k===k) return;
    if(k==="home"){ navWait(); history.go(-st.i); return; }
    if(st.gd && !g){ navWait(); history.back(); return; }
    history.pushState({i:st.i+1, k:k, v:g ? null : navView(), gd:!!g, n:2},"");
  }catch(e){}
}
function navShow(st){
  if(st.k==="home" || !st.v){ tab = "today"; sub.today = "heute"; skView = null; }
  else { tab = st.v.tab; var k = NAVSUB[tab]; if(k && st.v.sub){ sub[k] = st.v.sub; } skView = st.v.sk || null; }
  skChk = {}; store.set("mob.sub",sub); render(); window.scrollTo(0,0);
}
window.addEventListener("popstate", function(){
  if(navBusy){ navBusy = false; clearTimeout(navTimer); navSync(); return; }
  if(kbOpen() || Date.now()-kbEnd<400){ kbEnd = 0; navWait(); history.forward(); if(document.activeElement) document.activeElement.blur(); return; }
  var st = navState(); if(!st) return;
  if(st.i<0 && !g){ navWait(); history.forward(); toast("Zum Verlassen die Home-Taste drücken"); return; }
  if(g){
    if(g.fin){ closeGuide(); navShow(st); return; }
    if(!g.ask && !hasProgress()){ closeGuide(); navShow(st); return; }
    navWait(); history.forward(); /* Ablauf bleibt offen, sein Eintrag wird wieder der aktuelle */
    if(g.ask){ g.ask = false; g.running = g.wasRun; g.t = Date.now(); }
    else { g.ask = true; g.wasRun = g.running; g.running = false; sayStop(); saveResume(); }
    renderGuide(); return;
  }
  if(st.gd){ navSync(); return; } /* Vorwärts auf einen beendeten Ablauf */
  navShow(st);
});

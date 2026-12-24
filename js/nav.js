/* js/nav.js – Zurück-Taste des Handys (ab 5.4.2). Jede Ansicht bekommt einen Eintrag im Browser-Verlauf.
   Zurück führt zur vorigen Ansicht, im geführten Ablauf zur Rückfrage, auf „Heute“ aus der App. */

/* Eintrag im Verlauf: {i: Tiefe, k: Ansicht als Text, v: Ansicht, gd: geführter Ablauf}. „Heute“ ist immer der unterste Eintrag (i = 0). */
var navBusy = false, navTimer = null;
var NAVSUB = {today:"today", mob:"mob", train:"train", settings:"set"};
function navView(){ var k = NAVSUB[tab]; return {tab:tab, sub:k ? (sub[k]||"") : "", sk:tab==="train" ? skView : null}; }
function navHome(){ return !g && tab==="today" && sub.today!=="fort"; }
function navKey(){ return g ? "guide" : navHome() ? "home" : JSON.stringify(navView()); }
function navState(){ var s = history.state; return s && typeof s.i==="number" ? s : null; }
function navWait(){ navBusy = true; clearTimeout(navTimer); navTimer = setTimeout(function(){ navBusy = false; navSync(); }, 1000); }
/* Nach jedem Zeichnen: Verlauf an die Ansicht angleichen */
function navSync(){
  if(navBusy || !window.history || !history.pushState) return;
  try{
    var st = navState(), k = navKey();
    if(!st){ history.replaceState({i:0, k:"home"},""); st = navState(); if(!st) return; }
    if(st.k===k) return;
    if(k==="home"){ navWait(); history.go(-st.i); return; }
    if(st.gd && !g){ navWait(); history.back(); return; }
    history.pushState({i:st.i+1, k:k, v:g ? null : navView(), gd:!!g},"");
  }catch(e){}
}
function navShow(st){
  if(st.k==="home" || !st.v){ tab = "today"; sub.today = "heute"; skView = null; }
  else { tab = st.v.tab; var k = NAVSUB[tab]; if(k && st.v.sub){ sub[k] = st.v.sub; } skView = st.v.sk || null; }
  skChk = {}; store.set("mob.sub",sub); render(); window.scrollTo(0,0);
}
window.addEventListener("popstate", function(){
  if(navBusy){ navBusy = false; clearTimeout(navTimer); navSync(); return; }
  var st = navState(); if(!st) return;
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

/* js/core.js – Grundlagen: Hilfsfunktionen, Speicher (localStorage, Schlüssel mob.*), gemeinsamer Zustand. Wird als erste Datei geladen. */

/* ---------- Hilfen ---------- */
var yt = function(q){ return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q); };
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function z(n){ return String(n).padStart(2,"0"); }
function dayKey(d){ d=d||new Date(); return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate()); }
var DAYS = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
var MONTHS = ["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."];
function fmt(key){ var p=key.split("-"); return parseInt(p[2],10)+". "+MONTHS[parseInt(p[1],10)-1]+" "+p[0]; }
function short(key){ var p=key.split("-"); return p[2]+"."+p[1]+"."; }
function mmss(s){ return z(Math.floor(s/60))+":"+z(s%60); }
var RAMP = ["Stufe 1","Stufe 2","Stufe 3","Stufe 4","Stufe 5"];
function scCls(v){ return v>=3 ? "ok" : v===2 ? "warn" : "bad"; }

/* ---------- Speicher (nur dieses Gerät, Browser) ---------- */
var store = {
  get:function(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
var done = store.get("mob.done",{});
var tests = store.get("mob.tests",[]);
function migrateTests(list){ var ch = false, M = [0,2,3]; list.forEach(function(t){ if(!t || t.s5) return; var k; for(k in t.scores){ if(t.scores[k]!=null) t.scores[k] = M[t.scores[k]]; } if(t.sides){ for(k in t.sides){ var sd = t.sides[k]; if(sd){ if(sd.l!=null) sd.l = M[sd.l]; if(sd.r!=null) sd.r = M[sd.r]; } } } var tot = 0; for(k in t.scores){ if(t.scores[k]!=null) tot += t.scores[k]; } t.total = tot; t.s5 = true; ch = true; }); return ch; }
if(migrateTests(tests)){ store.set("mob.tests",tests); }
var voiceOn = store.get("mob.voice",true);
var draft = {}, vals = {}, delArm = null, copyMsg = "", badgeMsg = "", testMsg = null;
var tab = "today";

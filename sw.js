/* Service Worker der Mobility Routine.
   Hält alle Dateien der App im Speicher, damit sie komplett offline läuft.
   Bei jeder neuen Version VERSION erhöhen (gleich wie APPVER in data/changelog.js),
   sonst bleibt auf dem Handy die alte Fassung. */
var VERSION = "5.13.1";
var CACHE = "mobility-" + VERSION;
var FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/app.css",
  "js/core.js",
  "data/figures.js",
  "data/exercises.js",
  "data/tests.js",
  "data/wod.js",
  "data/programs.js",
  "data/skills.js",
  "data/skillfigs.js",
  "data/extra.js",
  "data/extrafigs.js",
  "data/changelog.js",
  "js/routine.js",
  "js/selftest.js",
  "js/progress.js",
  "js/programs.js",
  "js/training.js",
  "js/extra.js",
  "js/history.js",
  "js/views.js",
  "js/backup.js",
  "js/guide.js",
  "js/nav.js",
  "js/events.js",
  "js/pwa.js",
  "vendor/NoSleep.min.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/favicon-32.png",
  "fonts/barlow-latin-400-normal.woff2",
  "fonts/barlow-latin-500-normal.woff2",
  "fonts/barlow-latin-600-normal.woff2",
  "fonts/barlow-latin-ext-400-normal.woff2",
  "fonts/barlow-latin-ext-500-normal.woff2",
  "fonts/barlow-latin-ext-600-normal.woff2",
  "fonts/barlow-condensed-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/barlow-condensed-latin-ext-600-normal.woff2",
  "fonts/barlow-condensed-latin-ext-700-normal.woff2"
];

/* Neue Version komplett laden. cache:"reload" umgeht den HTTP-Cache von GitHub Pages,
   damit nicht versehentlich die alte index.html in den neuen Speicher kommt.
   Kein skipWaiting hier: Die neue Version wartet, bis die Seite sagt, dass gerade nichts läuft. */
self.addEventListener("install", function(ev){
  ev.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(FILES.map(function(f){
      return fetch(new Request(f, {cache:"reload"})).then(function(r){
        if(!r.ok) throw new Error(f + ": " + r.status);
        return c.put(f, r);
      });
    }));
  }));
});

/* Alte Speicher dieser App entfernen, sobald die neue Version übernimmt. */
self.addEventListener("activate", function(ev){
  ev.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf("mobility-")===0 && k!==CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

/* Die Seite meldet „gerade frei“ (keine Routine, kein angefangener Selbsttest). */
self.addEventListener("message", function(ev){
  if(ev.data==="skipWaiting"){ self.skipWaiting(); }
});

/* Immer zuerst aus dem Speicher. Seitenaufrufe bekommen die gespeicherte index.html.
   Fremde Adressen (z. B. Video-Links) gehen unverändert ins Netz. */
self.addEventListener("fetch", function(ev){
  var req = ev.request;
  if(req.method!=="GET" || new URL(req.url).origin!==self.location.origin) return;
  if(req.mode==="navigate"){
    ev.respondWith(caches.open(CACHE).then(function(c){
      return c.match("index.html").then(function(r){ return r || fetch(req); });
    }));
    return;
  }
  ev.respondWith(caches.open(CACHE).then(function(c){
    return c.match(req, {ignoreSearch:true}).then(function(r){ return r || fetch(req); });
  }));
});

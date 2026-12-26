# PWA-Test für die Mobility-App (ab Version 5.0, Stand 5.1)
# Prüft: keine Zugriffe ins Internet, Offline-Start, Update einer alten auf eine neue Version
# (nie während einer Routine), echtes Update von der letzten veröffentlichten Version (aus git),
# Übernahme der Daten aus einer Version ohne Service Worker,
# Sicherung als Datei speichern und einlesen, dauerhafter Speicher in den Einstellungen.
# Aufruf:  python3 pwatest.py              (im Ordner mit index.html)
#          python3 pwatest.py <alte_index.html>   (optional: alte Fassung für den Datentest,
#                                                  sonst wird die letzte Version vor 5.0 aus git genommen)
# Braucht: Playwright mit Chromium. Dauer: etwa 1 Minute. Erwartet am Ende: "ALLE TESTS OK".
# Die App läuft dabei unter http://localhost:<port>/mobility-app/ wie später auf GitHub Pages.
# Alle Testdaten sind erfunden.
import sys, os, json, shutil, subprocess, tempfile, threading, re, functools, http.server, socketserver
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ["index.html", "sw.js", "manifest.webmanifest", "css", "js", "data", "fonts", "vendor", "icons"]
CHANGELOG_FILE = "data/changelog.js"
fails = []

def check(ok, msg):
    print(("ok   " if ok else "FAIL ") + msg)
    if not ok: fails.append(msg)

def old_index():
    if len(sys.argv) > 1: return open(sys.argv[1], encoding="utf-8").read()
    rev = subprocess.run(["git", "-C", HERE, "log", "--format=%H", "-S", "var APPVER", "--", "index.html"], capture_output=True, text=True).stdout.split()
    for r in rev:
        txt = subprocess.run(["git", "-C", HERE, "show", r + ":index.html"], capture_output=True, text=True).stdout
        if "var APPVER" in txt and "serviceWorker" not in txt: return txt
    raise SystemExit("Keine alte Fassung ohne Service Worker gefunden. Pfad als Argument angeben.")

# ---------- Testserver: Ordner tmp/mobility-app ----------
root = tempfile.mkdtemp(prefix="pwatest-")
app = os.path.join(root, "mobility-app")
def deploy(patch=None):
    """Kopiert die aktuelle Fassung auf den Testserver. patch: Version für einen simulierten Nachfolger."""
    if os.path.exists(app): shutil.rmtree(app)
    os.makedirs(app)
    for f in FILES:
        s = os.path.join(HERE, f)
        (shutil.copytree if os.path.isdir(s) else shutil.copy)(s, os.path.join(app, f))
    if patch:
        for f in (CHANGELOG_FILE, "sw.js"):
            p = os.path.join(app, f); t = open(p, encoding="utf-8").read()
            t = t.replace('var CHANGELOG = [\n', 'var CHANGELOG = [\n  {v:"%s", d:"Test", t:"Testversion", items:["Testversion %s"]},\n' % (patch, patch), 1) if f == CHANGELOG_FILE \
                else re.sub(r'var VERSION = "[^"]+";', 'var VERSION = "%s";' % patch, t, count=1)
            open(p, "w", encoding="utf-8").write(t)
def git(*a):
    return subprocess.run(["git", "-C", HERE] + list(a), capture_output=True, text=True).stdout
def prev_release():
    """Letzter Commit, dessen sw.js eine andere VERSION hat als jetzt: die zuletzt veröffentlichte Fassung."""
    cur = re.search(r'var VERSION = "([^"]+)"', open(os.path.join(HERE, "sw.js"), encoding="utf-8").read()).group(1)
    for r in git("log", "--format=%H", "--", "sw.js").split():
        m = re.search(r'var VERSION = "([^"]+)"', git("show", r + ":sw.js"))
        if m and m.group(1) != cur: return r, m.group(1)
    return None, None
def deploy_rev(rev):
    if os.path.exists(app): shutil.rmtree(app)
    os.makedirs(app)
    tar = subprocess.run(["git", "-C", HERE, "archive", rev], capture_output=True).stdout
    subprocess.run(["tar", "-x", "-C", app], input=tar, check=True)
def deploy_old(html):
    if os.path.exists(app): shutil.rmtree(app)
    os.makedirs(app); open(os.path.join(app, "index.html"), "w", encoding="utf-8").write(html)

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header("Cache-Control", "max-age=600")   # wie GitHub Pages
        super().end_headers()
srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(H, directory=root))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = "http://localhost:%d/mobility-app/" % srv.server_address[1]

# Konsistenz: Version im Service Worker = Version in der App
idx = open(os.path.join(HERE, "index.html"), encoding="utf-8").read()
clog = open(os.path.join(HERE, CHANGELOG_FILE), encoding="utf-8").read()
appver = re.search(r'\{v:"([^"]+)"', clog[clog.index("var CHANGELOG"):]).group(1)
code = "".join(open(os.path.join(HERE, d, f), encoding="utf-8").read() for d in ("js", "data") for f in sorted(os.listdir(os.path.join(HERE, d))))
css = open(os.path.join(HERE, "css/app.css"), encoding="utf-8").read()
for f in re.findall(r'<script src="([^"]+)"', idx) + re.findall(r'<link rel="stylesheet" href="([^"]+)"', idx):
    check(('"%s"' % f) in open(os.path.join(HERE, "sw.js"), encoding="utf-8").read(), "Datei aus index.html im Offline-Speicher: " + f)
swver = re.search(r'var VERSION = "([^"]+)"', open(os.path.join(HERE, "sw.js"), encoding="utf-8").read()).group(1)
check(appver == swver, "Version in sw.js (%s) = APPVER (%s)" % (swver, appver))
sw = open(os.path.join(HERE, "sw.js"), encoding="utf-8").read()
for f in re.findall(r'"((?:fonts|vendor|icons)/[^"]+)"', sw):
    check(os.path.exists(os.path.join(HERE, f)), "Datei aus sw.js vorhanden: " + f)
for f in os.listdir(os.path.join(HERE, "fonts")):
    if f.endswith(".woff2"): check(("fonts/" + f) in sw, "Schrift im Offline-Speicher: " + f)
check(not re.search(r'(src|href)="/', idx), "keine absoluten Pfade in index.html")
check(not re.search(r'url\(/', css), "keine absoluten Pfade in css/app.css")
check("claude.use" not in code, "kein claude.use mehr")
check(not re.search(r'https?://(?!www\.youtube\.com|www\.crossfit\.com)', code), "keine Adressen im Internet im Code (außer Video- und Bewegungs-Links)")

SEED = """()=>{ localStorage.clear();
 localStorage.setItem('mob.done',JSON.stringify({'2026-12-07':{A:true},'2026-12-08':{A:true,W:true},'2026-12-09':{K:true}}));
 localStorage.setItem('mob.tests',JSON.stringify([{id:1,date:'2026-11-01',scores:{t1:0,t3:2,t4:2,t6:1,t7:2,t8:0,t9:1,t10:1,t11:0,t12:2,t13:3,t14:2,t15:1},sides:{},vals:{},total:17,s5:true}]));
 localStorage.setItem('mob.lvl',JSON.stringify({}));
 localStorage.setItem('mob.log',JSON.stringify({'2026-12-08':{post:120,hipflex:60}}));
 localStorage.setItem('mob.pause',JSON.stringify([{from:'2026-12-10',to:'2026-12-11'}]));
 localStorage.setItem('mob.goal',JSON.stringify(4)); localStorage.setItem('mob.badges',JSON.stringify(['first']));
 localStorage.setItem('mob.intro',JSON.stringify(true)); localStorage.setItem('mob.ver',JSON.stringify(APPVER)); }"""
MOB = "()=>{ var o={}; for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k.indexOf('mob.')===0) o[k]=localStorage.getItem(k); } return o; }"

with sync_playwright() as p:
    b = p.chromium.launch()
    def ctx_new():
        c = b.new_context(viewport={"width": 412, "height": 915}, accept_downloads=True)
        c.external = []
        c.on("request", lambda r: c.external.append(r.url) if not r.url.startswith(("http://localhost", "blob:", "data:")) else None)
        return c
    errs = []
    def page(c):
        pg = c.new_page(); pg.on("pageerror", lambda e: errs.append(str(e))); return pg

    # ---------- 1. Daten aus der alten App (ohne Service Worker) bleiben erhalten ----------
    print("\n1. Alte Fassung ohne Service Worker -> %s" % appver)
    c = ctx_new(); pg = page(c)
    old = old_index(); oldver = re.search(r'\{v:"([^"]+)"', old[old.index("var CHANGELOG"):]).group(1)
    deploy_old(old); pg.goto(URL); pg.evaluate(SEED); pg.reload()
    before = pg.evaluate(MOB)
    old_backup = json.loads(pg.evaluate("()=>backupJSON()"))
    deploy(); pg.goto(URL + "?nach-update")   # umgeht den 10-Minuten-Cache des Servers (wie GitHub Pages)
    pg.wait_for_function("()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.active)", timeout=15000)
    check(pg.evaluate("APPVER") == appver, "alte Fassung %s -> neue Fassung %s beim nächsten Laden" % (oldver, appver))
    after = pg.evaluate(MOB)
    lost = [k for k in before if k not in ("mob.ver",) and after.get(k) != before[k]]
    check(not lost, "alle mob.*-Daten unverändert (geändert: %s)" % lost)
    new_keys = sorted(set(after) - set(before))
    print("     neue Schlüssel:", new_keys)
    check(set(new_keys) <= {"mob.persistAsked", "mob.sub"}, "nur erwartete neue Schlüssel")
    new_backup = json.loads(pg.evaluate("()=>backupJSON()"))
    check(sorted(new_backup) == sorted(old_backup) and new_backup["v"] == old_backup["v"] and new_backup["app"] == old_backup["app"], "Sicherungsformat gleich (Kopf)")
    added = set(new_backup["data"]) - set(old_backup["data"])   # ab 5.3: train, skills; ab 5.4: anchor, extra
    check(set(old_backup["data"]) <= set(new_backup["data"]) and added <= {"train", "skills", "anchor", "extra", "rdl", "hist"}, "Sicherungsformat gleich, nur erwartete neue Felder (%s)" % sorted(added))
    for k in old_backup["data"]:
        check(new_backup["data"][k] == old_backup["data"][k], "Sicherung Feld %s gleicher Inhalt" % k)
    c.close()

    # ---------- 2. Erster Start, keine Zugriffe ins Internet, Offline-Start ----------
    print("\n2. Installation und Offline-Start")
    c = ctx_new(); pg = page(c); deploy()
    pg.goto(URL); pg.evaluate(SEED); pg.reload()
    pg.wait_for_function("()=>navigator.serviceWorker.controller", timeout=15000)
    keys = pg.evaluate("()=>caches.keys()")
    check(keys == ["mobility-" + appver], "ein Offline-Speicher mobility-%s (%s)" % (appver, keys))
    n = pg.evaluate("()=>caches.open('mobility-%s').then(c=>c.keys()).then(k=>k.length)" % appver)
    check(n == len(re.findall(r'^  "', sw, re.M)), "alle %d Dateien im Offline-Speicher" % n)
    man = pg.evaluate("()=>fetch('manifest.webmanifest').then(r=>r.json())")
    check(man["name"] == "Mobility Routine" and man["display"] == "standalone" and any(i["purpose"] == "maskable" for i in man["icons"]), "Manifest: Name, Anzeige, maskable Symbol")
    for i in man["icons"]:
        sz = pg.evaluate("(s)=>new Promise(r=>{var im=new Image(); im.onload=()=>r(im.naturalWidth+'x'+im.naturalHeight); im.onerror=()=>r('fehlt'); im.src=s;})", i["src"])
        check(sz == i["sizes"], "Symbol %s hat %s" % (i["src"], sz))
    c.set_offline(True)
    for attempt in ("index", "start_url", "Unterseite mit ?"):
        u = URL + ("index.html" if attempt == "index" else "?source=pwa" if attempt == "Unterseite mit ?" else "")
        pg.goto(u)
        ok = pg.evaluate("()=>document.getElementById('view').innerHTML.length>500")
        check(ok, "offline gestartet: " + attempt)
    pg.wait_for_timeout(2500)   # Nachladen von NoSleep
    check(pg.evaluate("()=>!!window.NoSleep"), "NoSleep offline geladen")
    check(pg.evaluate("()=>document.fonts.check('600 20px \"Barlow Condensed\"') && document.fonts.check('400 17px Barlow')"), "Schriften offline geladen")
    pg.evaluate("()=>startGuide('A')"); pg.wait_for_timeout(500)
    check(pg.evaluate("()=>!document.getElementById('guide').hidden && !!g"), "Routine läuft offline")
    pg.evaluate("()=>closeGuide()")
    c.set_offline(False)
    check(not c.external, "keine Zugriffe ins Internet (%s)" % c.external[:3])

    # ---------- 3. Update: nie während einer Routine, danach automatisch ----------
    print("\n3. Update %s -> Testversion" % appver)
    pg.goto(URL); pg.wait_for_function("()=>navigator.serviceWorker.controller")
    pg.evaluate("()=>startGuide('A')")
    pg.wait_for_function("()=>g && g.phase==='run'", timeout=20000)   # nach 10 Sek. Vorbereitung läuft die erste Übung
    pg.evaluate("()=>{ window.__mark='alt'; }")
    left0 = pg.evaluate("()=>g.left")
    gi = pg.evaluate("()=>g.i+'/'+g.phase")
    deploy(patch="9.9")
    pg.evaluate("()=>swReg.update()")
    pg.wait_for_function("()=>swReg.waiting", timeout=15000)
    # App kommt aus dem Hintergrund zurück, während die Routine läuft
    pg.evaluate("()=>{ document.dispatchEvent(new Event('visibilitychange')); swApply(); }"); pg.wait_for_timeout(1500)
    check(pg.evaluate("()=>window.__mark==='alt' && !!g && !document.getElementById('guide').hidden"), "keine Unterbrechung während der Routine (vorher %s, jetzt %s)" % (gi, pg.evaluate("()=>g&&g.i+'/'+g.phase")))
    check(pg.evaluate("()=>APPVER") == appver and pg.evaluate("()=>!!swReg.waiting"), "neue Version wartet")
    check(pg.evaluate("()=>g.phase==='run' && g.left<%d" % left0), "Übung läuft weiter, Timer zählt (%s -> %s Sek.)" % (left0, pg.evaluate("()=>g.left")))
    # angefangener Selbsttest blockiert ebenfalls
    pg.evaluate("()=>{ closeGuide(); draft={t1:2}; document.dispatchEvent(new Event('visibilitychange')); }"); pg.wait_for_timeout(1500)
    check(pg.evaluate("()=>window.__mark==='alt'"), "keine Unterbrechung mitten im Selbsttest")
    # jetzt frei: zurück aus dem Hintergrund übernimmt das Update
    pg.evaluate("()=>{ draft={}; document.dispatchEvent(new Event('visibilitychange')); }")
    pg.wait_for_function("()=>typeof APPVER!=='undefined' && APPVER==='9.9'", timeout=15000)
    check(pg.evaluate("()=>window.__mark===undefined"), "Seite einmal neu geladen")
    keys = pg.evaluate("()=>caches.keys()")
    check(keys == ["mobility-9.9"], "alter Offline-Speicher entfernt (%s)" % keys)
    # Update beim nächsten Öffnen der App
    print("\n3b. Update beim nächsten Öffnen")
    deploy(patch="9.10")
    pg.evaluate("()=>swReg.update()"); pg.wait_for_function("()=>swReg.waiting", timeout=15000)
    pg.close(); pg = page(c); pg.goto(URL)
    pg.wait_for_function("()=>typeof APPVER!=='undefined' && APPVER==='9.10'", timeout=15000)
    check(True, "nach dem Öffnen läuft 9.10")
    c.set_offline(True); pg.reload()
    check(pg.evaluate("()=>APPVER") == "9.10" and pg.evaluate("()=>document.getElementById('view').innerHTML.length>500"), "neue Version startet offline")
    c.set_offline(False)
    after = pg.evaluate(MOB)
    check(json.loads(after["mob.done"]).get("2026-12-08") == {"A": True, "W": True}, "Daten nach den Updates erhalten")
    c.close()

    # ---------- 3c. Echtes Update von der letzten veröffentlichten Version ----------
    rev, prevver = prev_release()
    if rev and prevver != appver:
        print("\n3c. Update %s (git %s) -> %s" % (prevver, rev[:7], appver))
        c = ctx_new(); pg = page(c); deploy_rev(rev)
        pg.goto(URL); pg.evaluate(SEED); pg.reload()
        pg.wait_for_function("()=>navigator.serviceWorker.controller && APPVER===%r" % prevver, timeout=15000)
        before = pg.evaluate(MOB)
        deploy()
        pg.evaluate("()=>swReg.update()"); pg.wait_for_function("()=>swReg.waiting", timeout=15000)
        pg.evaluate("()=>document.dispatchEvent(new Event('visibilitychange'))")
        pg.wait_for_function("()=>typeof APPVER!=='undefined' && APPVER===%r" % appver, timeout=15000)
        check(True, "%s läuft nach dem Update" % appver)
        check(pg.evaluate("()=>caches.keys()") == ["mobility-" + appver], "nur noch der Offline-Speicher von %s" % appver)
        after = pg.evaluate(MOB)
        check(all(after.get(k) == v for k, v in before.items() if k != "mob.ver"), "alle mob.*-Daten nach dem Update unverändert")
        c.set_offline(True); pg.reload(); pg.wait_for_timeout(1500)
        check(pg.evaluate("()=>APPVER") == appver and pg.evaluate("()=>document.getElementById('view').innerHTML.length>500") and pg.evaluate("()=>!!window.NoSleep"), "nach dem Update offline vollständig")
        c.set_offline(False); check(not c.external, "keine Zugriffe ins Internet")
        c.close()
    else:
        print("\n3c. übersprungen: keine frühere veröffentlichte Version in git gefunden")

    # ---------- 4. Sicherung speichern und einlesen ----------
    print("\n4. Sicherung")
    deploy(); c = ctx_new(); pg = page(c)
    pg.goto(URL); pg.evaluate(SEED); pg.reload()
    pg.evaluate("()=>{ tab='settings'; sub.set='daten'; render(); }")
    with pg.expect_download() as dl:
        pg.click("[data-act=bakfile]")
    path = dl.value.path(); data = json.load(open(path, encoding="utf-8"))
    check(dl.value.suggested_filename.startswith("Mobility-Sicherung-") and data["app"] == "mobility-routine" and data["v"] == 2, "Datei-Download: %s" % dl.value.suggested_filename)
    check("Sicherungsdatei erstellt" in pg.inner_text("#view"), "Meldung nach dem Speichern")
    # leere App, Sicherung aus der alten Fassung einlesen
    tmpf = os.path.join(root, "alte-sicherung.json"); json.dump(old_backup, open(tmpf, "w", encoding="utf-8"))
    pg.evaluate("()=>{ localStorage.clear(); localStorage.setItem('mob.ver',JSON.stringify(APPVER)); localStorage.setItem('mob.intro',JSON.stringify(true)); }"); pg.reload()
    pg.evaluate("()=>{ tab='settings'; sub.set='daten'; render(); }")
    pg.set_input_files("#impfile", tmpf); pg.wait_for_timeout(800)
    msg = pg.inner_text("#view")
    check("eingelesen: 3 neue Tage, 1 neuer Test" in msg, "Sicherung der alten App per Datei eingelesen")
    mob = pg.evaluate(MOB)
    check(json.loads(mob["mob.done"]) == old_backup["data"]["done"], "Verlauf übernommen")
    check(len(json.loads(mob["mob.tests"])) == 1 and json.loads(mob["mob.log"]) == old_backup["data"]["log"] and json.loads(mob["mob.pause"]) == old_backup["data"]["pause"], "Tests, Minuten, Pausen übernommen")
    # per Text einfügen, doppelt einlesen ändert nichts
    pg.click("summary:has-text('Oder Text einfügen')"); pg.fill("#imptext", json.dumps(old_backup)); pg.click("[data-act=bakpaste]"); pg.wait_for_timeout(500)
    check("0 neue Tage, 0 neue Tests" in pg.inner_text("#view"), "Text einfügen: zweites Einlesen ohne Doppelungen")
    # Dauerhafter Speicher
    t = pg.inner_text("#view")
    check("Dauerhafter Speicher" in t and ("Aktiv" in t or "Aus" in t or "Nicht verfügbar" in t), "Einstellungen zeigen dauerhaften Speicher")
    print("     Status in Chromium:", pg.evaluate("persistState"), "| einmal gefragt:", pg.evaluate("()=>localStorage.getItem('mob.persistAsked')"))
    check(not c.external, "keine Zugriffe ins Internet")
    c.close()

    check(not errs, "keine JavaScript-Fehler %s" % errs[:3])
    b.close()
srv.shutdown(); shutil.rmtree(root, ignore_errors=True)
print("\nALLE TESTS OK" if not fails else "\n%d FEHLER:\n  " % len(fails) + "\n  ".join(fails))
sys.exit(1 if fails else 0)

# Klicktest für die Mobility-App (Stand 5.4.2)
# Tippt jeden Knopf in jeder Ansicht einmal an und meldet JavaScript-Fehler.
# Aufruf:  python3 klicktest.py /pfad/zur/index.html
# Braucht: pip install playwright --break-system-packages && python3 -m playwright install chromium
# Dauer: etwa 5 bis 8 Minuten. Schneller in Teilen nebeneinander: python3 klicktest.py index.html 1/4 (dann 2/4, 3/4, 4/4).
# Erwartet: "errors: []".
# "NO CHANGE" bei bereits gewählten Stufen, Kreisen in zugeklappten Bereichen und "pzadd" (ohne Enddatum) ist normal.
import sys, hashlib
from playwright.sync_api import sync_playwright

PATH = sys.argv[1] if len(sys.argv) > 1 else "index.html"
URL = "file://" + __import__("os").path.abspath(PATH)

# Testdaten: ein paar erledigte Tage, ein alter Selbsttest, ein WOD, eine Streak-Pause, eine unterbrochene Routine.
SEED = """()=>{ localStorage.clear(); localStorage.setItem('mob.ver',JSON.stringify(APPVER)); var d={}; ['2026-12-07','2026-12-08','2026-12-09'].forEach(k=>d[k]={A:true});
 localStorage.setItem('mob.done',JSON.stringify(d));
 localStorage.setItem('mob.tests',JSON.stringify([{id:1,date:'2026-11-01',scores:{t1:0,t3:2,t4:2,t6:1,t7:2,t8:0,t9:1,t10:1,t11:0,t12:2,t13:3,t14:2,t15:1},sides:{},vals:{},total:17,s5:true}]));
 localStorage.setItem('mob.pause',JSON.stringify([{from:'2026-12-10',to:'2026-12-11'}]));
 buildDaily(); var P=PROGS.A, fl=[]; P.items.forEach((it,ei)=>it.steps.forEach((st,si)=>fl.push({ex:it.ex,lv:it.lv,exi:ei,exn:P.items.length,label:st.l,s:st.s,si:si,sn:it.steps.length})));
 localStorage.setItem('mob.resume',JSON.stringify({day:dayKey(),P:P,g:{p:'A',key:'A',flat:fl,i:1,ok:{0:true},skipped:false,home:true}}));
 localStorage.setItem('mob.wod',JSON.stringify({mode:'w',min:10,mv:['snatch','pullup'],date:'2026-12-10'}));
 localStorage.setItem('mob.skills',JSON.stringify({pair:['hsw','pistol'],st:{hsw:1,pistol:3},since:{hsw:'2026-11-01',pistol:'2026-12-01'},wt:{},checks:[{id:'pistol',st:2,date:'2026-12-01',ok:true,l:true,r:true}],log:[{id:'hsw',st:1,date:'2026-12-09',c:{0:10},n:{0:10},all:true}],pairSince:'2026-11-01'})); }"""

# (tab, Unternavigation, Wert)
VIEWS = [("today","today","heute"),("today","today","fort"),("wod","wod","w"),("wod","wod","c"),
         ("plans",None,None),("ex","ex","all"),("ex","ex","w"),("ex","ex","c"),
         ("test","test","test"),("test","test","hist"),("settings","set","training"),("settings","set","habit"),("settings","set","app"),("settings","set","daten"),("pain",None,None),
         ("mob","mob","progs"),("train","train","hsw"),("train","train","pistol"),("train","train","all"),
         ("train","train","pistol","skView={k:'ex',id:'pistol'};"),("train","train","hsw","skView={k:'chk',id:'hsw'};"),
         ("train","train","pistol","skills.st={};"),
         ("train","train","all","skills.pairSince='2026-09-01';"),("train","train","all","skPairEdit=true;skPairSel=skills.pair.slice();"),
         ("train","train","ohs","skills.pair=['t2b','ohs'];skills.st.ohs=3;skills.st.t2b=2;"),("train","train","t2b","skills.pair=['t2b','ohs'];skills.st.t2b=2;skView={k:'ex',id:'t2b'};"),("today","today","heute","train.ovr[dayKey()]='extra';"),
         ("train","train","jerk","skills.pair=['jerk','pistol'];skills.st.jerk=4;skills.best.jk=100;"),("train","train","jerk","skills.pair=['jerk','pistol'];skills.st.jerk=5;skView={k:'oh',id:'jerk'};skChk={a:'n',b:'mix'};"),
         ("settings","set","training","openMap.bests=true;openMap['pr:jk']=true;skills.best.jk=100;skills.bestLog=[{k:'jk',kg:90,date:'2026-10-01'},{k:'jk',kg:100,date:'2026-12-01'}];"),
         ("train","train","extra"),("train","train","extra","extra.log=[{b:'A',date:'2026-12-01',lv:{}}];wod.mv=[];"),("today","today","fort","extra.log=[{b:'A',date:dayKey(),lv:{}}];"),
         ("today","today","heute","train.days=[0,1,2,3,4,5,6];train.ovr={};"),
         ("today","today","heute","train.days=[0,1,2,3,4,5,6];train.ovr={};train.time='00:00';TRAIN_LEN=0;histSet(dayPlus(dayKey(),-1),'mv',['snatch']);histSet(dayPlus(dayKey(),-1),'rpe',null);openMap.chk=true;"),
         ("today","today","fort","focusMan={test:1,regs:['post','add']};openMap.effx=true;histSet(dayKey(),'tt',7);")]

if len(sys.argv) > 2:
    _k, _n = map(int, sys.argv[2].split('/')); VIEWS = VIEWS[_k-1::_n]

with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width":390,"height":800}, is_mobile=True, has_touch=True, device_scale_factor=1)
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith("file") else r.abort())
    errs = []
    def newpage():
        pg = ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(URL); return pg
    pg = newpage(); pg.evaluate(SEED); pg.reload()

    def goto(v):
        tab, k, val = v[:3]
        extra = "" if not k else (f"wod.mode={val!r};" if k == "wod" else f"sub[{k!r}]={val!r};")
        if len(v) > 3: extra += v[3]
        pg.evaluate(f"()=>{{ tab={tab!r}; {extra} render(); }}")
    def state():
        return hashlib.md5(pg.evaluate("document.getElementById('view').innerHTML+'|'+tab+'|'+!document.getElementById('guide').hidden").encode()).hexdigest()

    report = []; count = 0
    for v in VIEWS:
        goto(v)
        n = pg.evaluate("document.querySelectorAll('#view [data-act], #view a.btn').length")
        for i in range(n):
            count += 1
            if count % 50 == 0:          # Seite neu anlegen, sonst wächst der Speicher
                pg.close(); pg = newpage()
            pg.evaluate(SEED); pg.reload(); goto(v)
            el = pg.locator('#view [data-act], #view a.btn').nth(i)
            if el.count() == 0: continue
            desc = pg.evaluate("(e)=>(e.getAttribute('data-act')||'link')+':'+(e.getAttribute('data-v')||e.getAttribute('data-p')||'')+' '+e.textContent.trim().slice(0,30)", el.element_handle())
            if desc.startswith('link'): report.append((v[0], v[2], desc, 'link ok')); continue
            disabled = el.is_disabled(); before = state(); e0 = len(errs)
            try:
                el.scroll_into_view_if_needed(timeout=2000); el.tap(timeout=2000, force=True)
            except Exception as ex:
                report.append((v[0], v[2], desc, 'TAP FAIL ' + str(ex)[:60])); continue
            pg.wait_for_timeout(50)
            st = 'ERR ' + errs[-1][:80] if len(errs) > e0 else ('disabled' if disabled else ('changed' if state() != before else 'NO CHANGE'))
            report.append((v[0], v[2], desc, st))
            if not pg.evaluate("document.getElementById('guide').hidden"): pg.evaluate("closeGuide()")

    for r in report:
        if r[3] not in ('changed', 'link ok', 'disabled') and 'outside of the viewport' not in r[3]:
            print("!!", r)
    print("checked", len(report), "controls;", sum(1 for r in report if r[3] == 'changed'), "changed")
    print("errors:", errs)
    b.close()

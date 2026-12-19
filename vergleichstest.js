// Vergleichstest: hält den Zustand der App fest, um zwei Fassungen zu vergleichen (z. B. vor und nach einem Umbau).
// Aufruf:  node vergleichstest.js <ordner-oder-index.html> <ausgabe.json>
//          node vergleichstest.js --diff <alt.json> <neu.json>
// Festgehalten werden: alle globalen Variablen (Inhalte wie Übungen, Stufen, Tests, Programme), der Quelltext
// jeder Funktion, und für mehrere Testdaten und Uhrzeiten die Routinen, die Empfehlung auf „Heute“,
// das HTML jeder Ansicht und der Speicher nach dem Start. Alle Testdaten sind erfunden.
const fs = require('fs'), path = require('path');
if (process.argv[2] === '--diff') {
  const a = JSON.parse(fs.readFileSync(process.argv[3])), b = JSON.parse(fs.readFileSync(process.argv[4]));
  const ign = (process.env.IGNORE || '').split(',').filter(Boolean);
  let n = 0;
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    if (ign.some(x => k === x || k.startsWith(x + '.'))) continue;
    if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) { n++; if (n <= 30) console.log('UNTERSCHIED', k, '\n  alt:', JSON.stringify(a[k]).slice(0, 160), '\n  neu:', JSON.stringify(b[k]).slice(0, 160)); }
  }
  console.log(keys.size + ' Einträge verglichen, ' + n + ' Unterschiede'); process.exit(n ? 1 : 0);
}
const { chromium } = require('playwright');
let target = path.resolve(process.argv[2]); if (fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
const URL = 'file://' + target, OUT = process.argv[3];
const SEEDS = {
  leer: null,
  daten: `()=>{ localStorage.clear(); var d={}; ['2026-12-07','2026-12-08','2026-12-09','2026-12-10','2026-12-14','2026-12-15'].forEach((k,i)=>d[k]=i%2?{A:true,C:true}:{A:true});
    localStorage.setItem('mob.done',JSON.stringify(d));
    localStorage.setItem('mob.tests',JSON.stringify([{id:1,date:'2026-11-01',scores:{t1:0,t3:2,t4:2,t6:1,t7:2,t8:0,t9:1,t10:1,t11:0,t12:2,t13:3,t14:2,t15:1},sides:{t10:{l:1,r:2}},vals:{},total:17,s5:true},{id:2,date:'2026-12-01',scores:{t1:1,t3:2,t4:3,t6:1,t7:2,t8:1,t9:1,t10:2,t11:1,t12:2,t13:3,t14:2,t15:2},sides:{},vals:{},total:23,s5:true}]));
    localStorage.setItem('mob.log',JSON.stringify({'2026-12-14':{post:300,hipflex:120},'2026-12-15':{glute:200}}));
    localStorage.setItem('mob.pause',JSON.stringify([{from:'2026-12-11',to:'2026-12-11'}]));
    localStorage.setItem('mob.prog',JSON.stringify({id:Object.keys(PLAN)[0],start:'2026-12-07',sessions:['2026-12-07','2026-12-09']}));
    localStorage.setItem('mob.wod',JSON.stringify({mode:'w',min:10,mv:['snatch','kippingpullup'],date:'2026-12-16'}));
    localStorage.setItem('mob.check',JSON.stringify({day:'2026-12-16',regs:['shoulder']}));
    localStorage.setItem('mob.place',JSON.stringify('home'));
    localStorage.setItem('mob.ver',JSON.stringify(APPVER)); localStorage.setItem('mob.intro',JSON.stringify(true)); }`
};
const TIMES = ['2026-12-16T07:30:00', '2026-12-16T18:00:00', '2026-12-19T10:00:00'];
const VIEWS = [["today","today","heute"],["today","today","fort"],["wod","wod","w"],["wod","wod","c"],["plans",null,null],["ex","ex","all"],["ex","ex","w"],["ex","ex","c"],["test","test","test"],["test","test","hist"],["settings",null,null],["changes",null,null]];
(async () => {
  const b = await chromium.launch(); const out = {}; const errs = [];
  for (const [sn, seed] of Object.entries(SEEDS)) for (const t of TIMES) {
    const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
    await ctx.route('**/*', r => r.request().url().startsWith('file') ? r.continue() : r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(sn + ' ' + t + ': ' + e.message));
    await p.clock.install({ time: new Date(t) });
    await p.goto(URL);
    if (seed) { await p.evaluate(seed); await p.reload(); }
    const pre = sn + '@' + t + '.';
    if (sn === 'leer' && t === TIMES[0]) {
      // Globale Variablen und Funktionen (nur einmal nötig)
      Object.assign(out, await p.evaluate(() => {
        const o = {}, skip = new Set(Object.getOwnPropertyNames(window.open ? Object.getPrototypeOf(window) : {}));
        const base = new Set(Object.getOwnPropertyNames(document.createElement('iframe').constructor.prototype));
        const ifr = document.createElement('iframe'); document.body.appendChild(ifr); const clean = new Set(Object.getOwnPropertyNames(ifr.contentWindow)); ifr.remove();
        const seen = new WeakSet();
        const rep = (k, v) => typeof v === 'function' ? 'fn:' + v.toString() : v;
        for (const k of Object.getOwnPropertyNames(window)) {
          if (clean.has(k) || k === 'NoSleep') continue;
          let v; try { v = window[k]; } catch (e) { continue; }
          if (typeof v === 'function') { o['fn.' + k] = v.toString(); continue; }
          try { o['var.' + k] = JSON.parse(JSON.stringify(v, rep) || 'null'); } catch (e) { o['var.' + k] = 'nicht serialisierbar'; }
        }
        return o;
      }));
    }
    for (const v of VIEWS) {
      const [tab, k, val] = v;
      const extra = !k ? '' : (k === 'wod' ? `wod.mode=${JSON.stringify(val)};` : `sub[${JSON.stringify(k)}]=${JSON.stringify(val)};`);
      out[pre + 'view.' + v.join('/')] = await p.evaluate(`(()=>{ tab=${JSON.stringify(tab)}; ${extra} render(); return document.getElementById('view').innerHTML + '|' + document.getElementById('hdrx').innerHTML; })()`);
    }
    out[pre + 'progs'] = await p.evaluate(() => { buildDaily(); return JSON.parse(JSON.stringify(PROGS)); });
    out[pre + 'hero'] = await p.evaluate(() => JSON.stringify(heroPick()));
    out[pre + 'storage'] = await p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== 'mob.ver') o[k] = localStorage.getItem(k); } return o; });
    out[pre + 'guide'] = await p.evaluate(() => { startGuide('A'); const h = document.getElementById('guide').innerHTML; closeGuide(); return h; });
    out[pre + 'intro'] = await p.evaluate(() => document.getElementById('intro').innerHTML + '|' + document.getElementById('whatsnew').innerHTML);
    await ctx.close();
  }
  out.errors = errs;
  fs.writeFileSync(OUT, JSON.stringify(out));
  console.log(Object.keys(out).length + ' Einträge, Fehler: ' + JSON.stringify(errs));
  await b.close();
})();

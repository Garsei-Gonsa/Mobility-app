// Ablauftest (ab 5.16.1): spielt jede Routine, jedes Programm, jede Skill-Einheit und jeden Zusatzblock komplett durch,
// nur mit „Starten“ und „Fertig“, und prüft, ob sie danach zählt. Dazu: Auslassen zählt nicht, Doppeltipp auf „Starten“ überspringt nichts.
// Aufruf: node ablauftest.js [ordner]   (braucht Node-Playwright, unter 1 Min.). Alle Testdaten sind erfunden.
const path = require('path'), { chromium } = require('playwright');
const url = 'file://' + path.resolve(process.argv[2] || '.') + '/index.html';
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const say = (ok, t) => { n++; if (!ok) { bad++; console.log('FEHLER', t); } };
  const open = async day => {
    const c = await b.newContext({ viewport: { width: 412, height: 807 } }), p = await c.newPage();
    p.on('pageerror', e => say(false, 'Skriptfehler ' + e.message));
    await p.clock.install({ time: new Date(day) });
    await p.addInitScript(() => { localStorage.setItem('mob.intro', 'true'); });
    await p.goto(url);
    await p.evaluate(() => {
      store.set('mob.ver', APPVER); document.querySelectorAll('.modal').forEach(x => x.remove());
      window.klick = a => { const e = document.querySelector('#guide [data-act="' + a + '"]'); if (e) e.click(); return !!e; };
      window.spiele = () => {
        let k = 0;
        while (!g.fin && k++ < 600) {
          if (g.phase === 'ready') klick('go');
          else if (g.phase === 'reps') klick('next');
          else { const i = g.i; while (!g.fin && g.i === i && g.phase === 'run') tickOne(); }
        }
        return g.fin && g.flat.every((x, i) => g.ok[i]) && !g.skipped;
      };
    });
    return p;
  };
  // Samstag, Sonntag, Montag, Mittwoch: alle Routinen in jeder Stufe
  await Promise.all([['Sa', '2027-01-02'], ['So', '2027-01-03'], ['Mo', '2027-01-04'], ['Mi', '2027-01-06']].map(async ([nm, d]) => {
    const p = await open(d + 'T10:00:00');
    for (const r of await p.evaluate(() => {
      const out = [];
      for (let lv = 0; lv < 5; lv++) for (const k of ['A', 'K', 'R', 'W', 'C', 'S']) {
        Object.keys(EX).forEach(id => { lvlOv[id] = lv; }); done = {}; mlog = {}; store.set('mob.dayex', {});
        wod.mv = [searchMoves('deadlift')[0].id]; wod.mode = k === 'C' ? 'c' : 'w';
        if (k === 'W' || k === 'C') buildWod(); else if (k === 'S') { rdl.wt = 60; PROGS.S = buildStrength(); } else buildDaily();
        startGuide(k === 'C' ? 'W' : k, true); const ok = spiele();
        out.push([k + ' Stufe ' + (lv + 1), ok && !!(done[dayKey()] || {})[k]]); closeGuide();
      }
      return out;
    })) say(r[1], nm + ' ' + r[0]);
  }));
  const p = await open('2027-01-04T10:00:00');
  for (const r of await p.evaluate(() => {
    const out = [];
    for (const pl of PLANS) for (const s of [0, 9, 17]) {
      done = {}; prog = { id: pl.id, start: dayKey(), startTest: null, sessions: Array.from({ length: s }, (x, i) => '2026-11-' + String(i + 1).padStart(2, '0')) };
      PROGS.P = progSession(); startGuide('P'); const ok = spiele(); out.push(['Programm ' + pl.id + ' ' + (s + 1), ok && !!(done[dayKey()] || {}).P && prog.sessions.length === s + 1]); closeGuide();
    }
    for (const id of SKORDER) for (let st = 0; st < 6; st++) { skills.st[id] = st; skills.log = []; startSkill(id); const ok = spiele(); out.push(['Skill ' + id + ' ' + (st + 1), ok && skills.log.length === 1]); closeGuide(); }
    for (const x of XORDER) { extra.log = []; startExtra(x); const ok = spiele(); out.push(['Zusatzblock ' + x, ok && extra.log.length === 1]); closeGuide(); }
    return out;
  })) say(r[1], r[0]);
  // Doppeltipp auf „Starten“ und echtes Auslassen
  const q = await open('2027-01-04T10:00:00');
  await q.evaluate(() => { buildDaily(); startGuide('A'); klick('go'); klick('skip'); });
  say(await q.evaluate(() => g.i === 0 && g.phase === 'run' && !g.skipped), 'Doppeltipp auf Starten überspringt die Übung');
  await q.clock.runFor(1200);
  await q.evaluate(() => klick('skip'));
  say(await q.evaluate(() => g.i === 1 && g.skipped === true), 'Auslassen nach 1 Sek. geht nicht');
  await q.evaluate(() => { spiele(); });
  say(await q.evaluate(() => g.fin && !(done[dayKey()] || {}).A), 'Routine mit ausgelassener Übung zählt');
  await q.evaluate(() => { closeGuide(); buildDaily(); startGuide('A'); });
  await q.clock.runFor(10300);
  say(await q.evaluate(() => { klick('skip'); return g.i === 0 && g.phase === 'run' && !g.skipped; }), 'Tipp beim automatischen Start überspringt die Übung');
  await b.close();
  console.log(n + ' Prüfungen, ' + bad + ' Fehler' + (bad ? '' : ' – ALLES OK')); process.exit(bad ? 1 : 0);
})();

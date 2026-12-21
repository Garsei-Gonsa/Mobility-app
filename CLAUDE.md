# Mobility Routine – Projektkontext für Claude Code

**Stand: Version 5.4 (21. Dez. 2026, noch nicht gemergt). 5.3 ist gemergt.** Diese Datei wird bei jeder neuen Version mit aktualisiert (Versionsnummer, Kurzstand, Datei-Karte). Das Repository ist öffentlich: keine persönlichen Daten hier eintragen (siehe Regel 9).

## 1. Was, wer, wo
- Persönliche Mobility-App, Ersatz für **GOWOD** (zu teuer). Der Nutzer trainiert 3× pro Woche CrossFit (Mo/Mi/Fr, jeweils 17 Uhr; er ist vorher in der Box und arbeitet an Skills). Sprache Deutsch, Anrede mit „du“. Er spricht oft per Sprache ein, Transkriptionsfehler sind möglich (z. B. „Jeffrey“ statt „jedes“).
- Gerät: **Google Pixel 10 Pro**, App als **installierte PWA in Firefox**. Veröffentlicht über **GitHub Pages** aus `main`, `/ (root)`, unter `/mobility-app/`. Deshalb sind alle Pfade relativ.
- Bis 4.3 lief die App als claude.ai-Artifact. Seit 5.0 nutzt der Nutzer nur noch die PWA und hat dort frisch angefangen (keine Daten aus dem Artifact übernommen).
- **Ziel:** die App über Mobility hinaus zum Trainingsbegleiter für CrossFit ausbauen. 5.3 brachte den Reiter Training mit Skills, 5.4 Gewohnheitshilfen und Zusatzblöcke; KI und Garmin warten auf Klärung, siehe Abschnitt 4.

## 2. Arbeitsregeln (immer einhalten)
1. **Vor dem Bauen Fragen stellen.** Bei jeder neuen Funktion, größeren Änderung oder Unsicherheit erst Rückfragen (gebündelt, mit Empfehlung und Begründung), dann ein kurzer Plan, dann Umsetzung nach Okay. Keine eigenmächtigen Entscheidungen, besonders bei Plattform, Hosting und Architektur.
2. **Jede Änderung an der App bekommt eine neue Versionsnummer** und einen Changelog an zwei Stellen:
   - in der App: neuer Eintrag ganz oben in `var CHANGELOG` in `data/changelog.js` (2 bis 5 kurze Punkte, nur was der Nutzer merkt). `APPVER` wird aus dem obersten Eintrag gelesen, die App zeigt danach einmal „Was ist neu“.
   - in `CHANGELOG.md`: ausführlich, mit Gründen, Tests und Quellen.
3. **Gespeicherte Daten dürfen nie verloren gehen.** Schlüssel `mob.*` im `localStorage` nicht umbenennen oder löschen, Speicherformat nur mit Migration ändern. Ältere Sicherungsdateien müssen einlesbar bleiben. Neue Felder auch in `backupObj` und `mergeBackup` aufnehmen (außer reinen Geräte-Einstellungen wie `mob.lastExport`, `mob.persistAsked`).
4. Nach jeder Version die Cache-Version im Service Worker erhöhen (`VERSION` in `sw.js`, gleich wie `APPVER`), sonst bleibt auf dem Handy die alte Fassung. Neue Dateien auch in `FILES` in `sw.js` eintragen, neue Skripte zusätzlich als `<script src>` in `index.html` an der passenden Stelle der Ladereihenfolge (siehe Abschnitt 8).
5. Nach jeder Version diese Datei aktualisieren (Stand, Kurzstand, Datei-Karte), dann committen.
6. Neue Übungen oder Tests vorher recherchieren (Technik, Stufen, Normwerte) und Quellen nennen.
7. Zuhause gibt es: Matte, Handtuch, Stuhl/Sofa/Bett, Türrahmen, Treppenstufe, Besenstiel oder Band. **Keine freie Wand, keine Stange, keine Faszienrolle.** In der Box gibt es alles inkl. Stab, Band, Faszienrolle; keine Kettlebell in Mobility-Übungen.
8. Keine Takt-Töne. Ansagen nur für Dauer und „Seite wechseln“, im Modus „Ohne Hinschauen“ mehr.
9. Keine persönlichen Daten (Name, Beruf, Körper- und Kraftwerte) und keine Sicherungsdateien ins Repository.
10. **Entfernt in 4.0, nicht ohne Nachfrage wieder einbauen:** eigene Routinen, Squat-Videos, Favoriten, gesperrte Übungen.
11. Knappe, konkrete Antworten ohne Füllsätze. Annahmen offen nennen. Was nicht auf dem echten Gerät getestet werden konnte, ausdrücklich sagen.

## 3. Was die App heute kann (Kurzstand 5.4)
- **App:** installierbare PWA, läuft komplett offline. Seit 5.1 ist der Code auf Themen-Dateien verteilt (ohne Build), für den Nutzer ohne sichtbare Änderung. Updates kommen im Hintergrund und werden nur übernommen, wenn keine Routine und kein Selbsttest läuft. Dauerhafter Speicher (`navigator.storage.persist()`) wird beim ersten Start angefragt, Status in Einstellungen → Daten.
- **Navigation (seit 5.3):** unten drei Reiter. **Heute** (Seitentitel „Heute“, Unterreiter Heute/Fortschritt, ebenfalls `topnav`), **Mobility** mit vier Unterreitern oben (**Routinen** = Warm-up/Cool-down zum WOD, **Programme**, **Übungen**, **Selbsttest**, `sub.mob`), **Training** mit einem Unterreiter je aktivem Skill plus „Zusatz“ (ab 5.4) und „Alle Skills“ (`sub.train`: Skill-id, `extra`, `all`). Einstellungen am Zahnrad mit Unterreitern Training/App/Daten (`sub.set`). Alle Unterreiter oben über `topnav()` (Linie unter dem gewählten). `subnav()` (Segment-Schalter) nur zum Filtern: Übungen, Warm-up/Cool-down, Selbsttest/Verlauf. Alte Ziele (`tab` = wod/plans/ex/test) lenkt `render()` über `MOBT` auf `tab="mob"` um.
- **Training (seit 5.3):** 2 Skills gleichzeitig aus verschiedenen Belastungsgruppen (`SKGRP`), Sechs Leitern (`SKORDER`: Handstand Walk, Pistol, Toes-to-Bar, Bar Muscle-Up, Rope Climb bis Legless, OHS/Snatch), je 6 Stufen mit Kriterium. Start Handstand Walk + Pistol. Eine Einheit pro Trainingstag im Wechsel; belastet das WOD die Gruppe des geplanten Skills (≥ `SKSWAP` Punkte über `LOADP` je WOD-Profil), tauscht die App („Getauscht“). Startstufe wählt der Nutzer selbst, „Hier weitermachen“ am Pfad. Geführte Einheit mit Sätzen, Pausen und Zählen sauberer Wiederholungen (− und +, vorbelegt mit dem Ziel, „Fertig“ ohne Änderung = alle sauber, „Weiter“ = nicht gezählt); zählt nicht für Streak/Wochenziel, nicht in `mob.done`. Check spätestens nach 28 Tagen, früher vorgeschlagen, wenn die letzte Einheit ≥ 90 % sauber war. Pistol-Gegengewicht wählbar (2,5–10 kg). OHS/Snatch: Bestwerte OHS und Snatch nur auf dem Gerät (`skills.best`), Stufe 3 = 50 % Snatch, Stufe 4 = 75 % OHS, Stufe 5/6 fest 40/60 kg (Open-Rx gerundet). Paarwechsel unter „Alle Skills“: nach `SKPAIRWK` = 6 Wochen oder fertiger Leiter Vorschlag (übernehmen / selbst wählen / weiter wie bisher). Ring Muscle-Up nur als „kommt später“ (`SKLATER`).
- **Heute an Trainingstagen:** WOD-Eingabe steht auf Heute (über der Empfehlung, außerhalb der Trainingszeit unter ihr). Ab 1 Std. vor der Stunde Karte „Vor der Stunde“ mit Zeilen Skill → Training und Warm-up → Mobility; nach der Stunde (60 Min.) oder nach dem Warm-up „Nach der Stunde“ mit Cool-down. „Kein Training“ / „Doch Training“, an anderen Tagen „Heute zusätzlich Training“ (dann ohne Uhrzeit sofort „Vor der Stunde“).
- **Gewohnheit Morgen (seit 5.4):** Ziel des Nutzers 5 Morgen pro Woche. Morgen-Karte zeigt bis 11 Uhr den Wenn-dann-Satz (`mob.anchor`, Einstellungen → Training, leer = aus), Morgenroutine und Kurzversion gleichwertig nebeneinander und die Leiste „Gewohnheit Morgen“ (`habitDays()`: Werktage mit A oder K aus `mob.done`, bis `HABIT_N` = 66, kein Zurücksetzen, danach Abzeichen `h66` und Gesamtzahl). Nach 11 Uhr werktags „Morgenroutine nachholen“, solange weder A noch K gemacht sind. Wochenziel unverändert.
- **Zusatzblöcke (seit 5.4):** freiwillig nach der Skill-Einheit in der Box, im Wechsel A Schulter + Griff, B Schulter + Rumpf + Handgelenk, C Schulter + Beine + Gleichgewicht (`XBLK`, je 3–4 Übungen `x_…`, 5 Stufen mit Dosis in `XL`, Stufen über `mob.lvl`, Start Stufe 3). Tausch: A nicht bei viel Zug (WOD oder Zug-Skill), C nicht bei vielen Sprüngen (`XJUMP`). Angebot auf dem Abschluss der Skill-Einheit und in der Karte vor/nach der Stunde; Unterreiter Training → Zusatz. Läuft als `PROGS.Z` (`xb`), zählt nur komplett, nicht für Streak/Wochenziel, nicht in `mob.done`, Verlauf in `mob.extra`.
- **Heute:** eine Empfehlung je nach Lage (nach einem Warm-up immer zuerst der Cool-down; werktags bis 11 Uhr Morgenroutine; Wochenende Ruhetag-Einheit; danach Programm-Einheit, werktags dann „Morgenroutine nachholen“, sonst Kurzversion, sonst „Training heute?“ zum WOD, sonst „erledigt“). Unterbrochene Routinen lassen sich am selben Tag fortsetzen.
- **Zwei Schwerpunkte** = die zwei schwächsten Bereiche des letzten Selbsttests (unter Stufe 4, Gleichstand nach CrossFit-Nutzen). Ohne Test offen. In den Einstellungen änderbar bis zum nächsten Test. Feste Haltezeit in Morgenroutine, Cool-down und Ruhetag-Einheit, bis 8 Min. pro Seite und Woche erreicht sind. Dehnminuten zählen pro Seite.
- **Kraft in der Dehnung:** RDL mit Langhantel in der Box, 4 × 8 langsam, Ziel 2-mal pro Woche. Alles andere unter „Mehr“. Check-in „Was ist heute steif?“ über eine Körperkarte (12 Bereiche). Hinweis, wenn der Selbsttest fällig ist (alle 4 Wochen).
- **Routinen** werden täglich neu zusammengestellt (Schwachstellen aus dem Selbsttest, Check-in, Wochenminuten pro Bereich, Abwechslung: Übungen der letzten 3 Tage seltener). Gelenkkreise (CARs), Anspannen in der Endposition (PAILs/RAILs ab Stufe 4), Atem-Abschluss flexibel 1–2 Min.
- **Geführter Ablauf:** große Strichfigur (bis 240 px, beim Zählen neben der Zahl), Zeit-Ring, „Als Nächstes“, bewegte Figur bei Bewegungsübungen, Timer nach der Uhr, Rückfrage beim Beenden, 10 Sek. Vorbereitung vor jeder Übung und jedem Seitenwechsel (Ohne Hinschauen: 15 Sek.), Bildschirm bleibt an. Eine Routine zählt nur, wenn alle Übungen bis zum Ende laufen.
- **Workout:** Warm-up oder Cool-down passend zum WOD (118 Bewegungen von crossfit.com plus Laufen, Bike, SkiErg), 5/10/15 Min. Eingabe des WOD seit 5.3 auf Heute (`wodCard`).
- **Programme:** 20 Programme über 6 Wochen (3 Einheiten pro Woche), Stufe steigt in Woche 3–4 und 5–6.
- **Übungen:** 73 Übungen, jede mit Figur, Anleitung, typischem Fehler, Video-Suche und 5 Stufen. Filter Warm-up/Cool-down/Bereich, Suche.
- **Selbsttest:** 11 Schritte, 13 Bewertungen in 5 Stufen (Thomas-Test liest Hüftbeuger + Oberschenkel vorn, 90/90 liest Hüftrotation + Gesäß). Verlauf als Prozent und Tabelle, Verlauf pro Bereich.
- **Motivation:** Streak (Wochenende unterbricht nicht), Wochenziel, Streak-Schutz (pro erreichtem Wochenziel 1, max. 2), Streak-Pause für Ferien und Krankheit (Heute → Fortschritt), 36 Abzeichen, Lob-Bildschirm nach jeder Routine.
- **UI-Standards (seit 5.3):** Tippflächen mindestens 44 px (Körperkarte über unsichtbare Kreise `.bzh`), Schrift mindestens 13 px, Kontrast nach WCAG 2.2 AA, `prefers-reduced-motion` beachtet. Neue Ansichten daran messen.
- **Sonstiges:** ein Schalter Zuhause/Box für die ganze App, helles/dunkles Design, Sicherung als Datei/Text, Einführung, Versionshistorie.
- **Auf dem Pixel bestätigt (19. Dez. 2026):** Installation, dauerhafter Speicher (Firefox fragt, danach „Aktiv“), Bildschirm bleibt an, deutsche Sprachansage, Offline-Start.

## 4. Offene Entscheidungen und Ideen
- **Neue Funktionen (Richtung CrossFit-Trainingsbegleiter), Priorität:**
  1. **5.4 gebaut (Gewohnheit Morgen, Zusatzblöcke, siehe Abschnitt 3).** Wartet auf Durchsicht und Merge. Später: Ring-Muscle-Up-Leiter.
  2. **Trainingstagebuch und PRs** zurückgestellt: Die Box nutzt Octiv, PRs sammelt der Nutzer in einem eigenen Dokument. Kalender-/Octiv-Anbindung nicht jetzt (keine bekannte Octiv-Schnittstelle für Mitglieder; Google-Kalender bräuchte OAuth und eigenes Cloud-Projekt).
- **Wartet auf externe Klärung durch den Nutzer:** KI-Coach (API-Schlüssel, Kosten, nur online) und Garmin-Daten (keine offene Schnittstelle für Privatpersonen; in der PWA nur Datei-Import, automatisch nur per APK über Health Connect).
- **Verworfen (19. Dez. 2026), nicht wieder vorschlagen:** nur 4 Reiter / Programme unter „Mehr“, Stufenwahl hinter „Stufe ändern“, Streak/Wochenziel/Schutz bündeln, Programme- und Übungen-Seite kürzen, weniger Abzeichen, Dehnminuten zugeklappt, Routine zählt ab 80 %, Erinnerungen (Sicherung, täglich).
- Erledigt: 5.0 PWA statt APK, Hosting GitHub Pages, dauerhafter Speicher, Schriften und NoSleep lokal, `claude.use` entfernt. 5.1 Aufteilen in Dateien ohne Build. 5.2 Navigation Heute/Mobility. 5.3 Reiter Training. 5.4 Gewohnheit Morgen und Zusatzblöcke (Nordic Hamstring und Copenhagen Adduction vom Nutzer abgewählt).

## 5. Technik (PWA)
- `index.html`: nur das Gerüst (ca. 50 Zeilen), lädt `css/app.css` und die Skripte in fester Reihenfolge (Abschnitt 8). Normale `<script src>`, keine Module, kein Build, keine Abhängigkeiten aus dem Internet. Alle Skripte teilen sich den globalen Namensraum (`var`, `function`).
- `sw.js`: Service Worker. Legt alle Dateien aus `FILES` in den Speicher `mobility-<VERSION>`, liefert immer zuerst aus dem Speicher. Kein automatisches `skipWaiting`: Die Seite schickt `"skipWaiting"`, wenn `appIdle()` stimmt (keine Routine offen, kein angefangener Selbsttest, kein eingetippter Sicherungstext). Das prüft sie beim Öffnen und bei Rückkehr aus dem Hintergrund, danach lädt sie einmal neu.
- `manifest.webmanifest` (`standalone`, Leiste #1F4E79, Start #F2F4F3), `icons/` (weißes M auf #1F4E79, auch maskable), `fonts/` (Barlow, Barlow Condensed, OFL), `vendor/NoSleep.min.js` (0.12.0, MIT), `.nojekyll`.
- Ansagen über `speechSynthesis` (de-DE), Sicherung als Blob-Download, Bildschirm anlassen über `navigator.wakeLock` mit NoSleep als Rückfall.
- GitHub Pages liefert Dateien mit 10 Minuten Cache aus. Eine neue Version kommt meist beim zweiten Öffnen an.

## 6. So arbeitest du im Repo (Tokens sparen)
1. **Große Dateien nie ganz lesen** (`data/exercises.js`, `data/figures.js`, `data/changelog.js`). Mit der Datei-Karte unten die richtige Datei wählen, dann mit `grep -n` suchen (`grep -n "^function name" js/*.js`, Abschnitte: `grep -n "^/\* -----" js/*.js data/*.js`) und gezielt lesen.
2. Alle Knöpfe laufen über `data-act` in `js/events.js`.
3. **Ladereihenfolge beachten:** Funktionen dürfen in beliebigen Dateien stehen. Anweisungen, die beim Laden laufen (Variablen mit Inhalt, `Object.assign`, Migrationen), brauchen alles, was sie benutzen, aus einer früher geladenen Datei. Eine Funktion aus einer später geladenen Datei ist beim Laden noch nicht da.
4. Änderungen mit dem Edit-Werkzeug oder Python-Ersetzungen. Danach Syntax prüfen: `for f in js/*.js data/*.js sw.js; do node --check $f; done`.
5. Testen vor jedem Abschluss:
   - Klicktest: `python3 klicktest.py index.html`, braucht Playwright mit Chromium (`pip install playwright --break-system-packages`), etwa 5 bis 8 Minuten. Erwartet wird `errors: []`. „NO CHANGE“ bei bereits gewählten Knöpfen, Kreisen in zugeklappten Bereichen, `pzadd` und `persist` ist normal.
   - PWA-Test: `python3 pwatest.py`, etwa 1,5 Minuten. Prüft Offline-Start, Update ohne Unterbrechung einer Routine, echtes Update von der letzten veröffentlichten Version (aus git), Datenübernahme aus der letzten Version ohne Service Worker und das Einlesen einer Sicherung. Erwartet wird „ALLE TESTS OK“.
   - Vergleichstest für Umbauten ohne sichtbare Änderung: `node vergleichstest.js <alter-ordner> alt.json`, `node vergleichstest.js . neu.json`, `node vergleichstest.js --diff alt.json neu.json` (braucht Node-Playwright). Vergleicht alle Inhalte, den Quelltext jeder Funktion, Routinen zu festen Zeiten und das HTML jeder Ansicht. Erwartet: „0 Unterschiede“ (bis auf gewollte, z. B. `IGNORE=var.CHANGELOG,var.APPVER`).
   - Für Uhrzeiten `page.clock.install(time=...)`. In Testdaten `mob.ver` auf `APPVER` setzen, sonst verdeckt das „Was ist neu“-Fenster die Knöpfe.
6. Nach jeder Version: `var CHANGELOG`, `CHANGELOG.md`, `VERSION` in `sw.js`, diese Datei. Dann committen.

## 7. Datenmodell
- Alles im Browser (`localStorage`), Schlüssel `mob.*`: done (erledigte Routinen pro Tag, z. B. `{"2026-12-14":{"A":true}}`), tests, lvl (eigene Stufen), check, prog, progHist, wod, place, goal, theme, voice, eyes, stats, badges, log (Dehnsekunden, ab 4.2 pro Seite), ver (gesehene Version), lv5 (Migration erledigt), focusMan (Schwerpunkte von Hand, `{test:id, regs:[..]}`, nur gültig, solange dieser Test der letzte ist; `focus` aus 4.2 wird ignoriert), pause (Streak-Pausen als `[{from,to}]`), resume (unterbrochene Routine, nur am selben Tag gültig), sub (gewählte Unterreiter, ab 5.2 auch `mob`: routines/ex/test), intro, lastExport, persistAsked (ab 5.0, ob persist schon einmal angefragt wurde), **anchor** (ab 5.4: Wenn-dann-Satz als String, fehlt = Standardsatz, leer = aus), **extra** (ab 5.4: `{log:[{b:"A"|"B"|"C", date, lv:{id:stufe}}]}`), **train** (ab 5.3: `{days:[1,3,5], time:"17:00", ovr:{Tag:"off"|"extra"}}`, days = getDay), **skills** (ab 5.3: `{pair, st:{id:0–6}, since:{id:Tag}, wt:{"id:stufe":kg}, checks:[{id,st,date,ok,l,r}], log:[{id,st,date,wt,c:{block:sauber},n:{block:möglich},all}], pairSince, best:{ohs,sn}}` in kg, nur vom Nutzer eingegeben).
- Sicherung (`backupObj`): `{app:"mobility-routine", v:2, created, data:{done, tests, lvl, goal, voice, theme, badges, log, prog, progHist, eyes, pause, focusMan, train, skills, anchor, extra}}`. Beim Einlesen: höhere Skill-Stufe gewinnt, Logs/Checks nach id|st|date ohne Dubletten, Trainingstage nur, wenn auf dem Gerät noch keine gesetzt sind, Bestwerte und Paar nur, wenn lokal noch keine da sind. `anchor` nur, wenn lokal keiner gesetzt ist, `extra.log` ohne Dubletten nach Block|Tag.
- Routinen-Kürzel in `done`: A Morgenroutine, K Kurzversion, R Ruhetag, W Warm-up, C Cool-down (bis 4.1 ebenfalls W), P Programm-Einheit, S Kraft in der Dehnung. Skill-Einheiten laufen als `PROGS.X` (`key` "X"), werden aber nie in `done` gespeichert. Zusatzblöcke laufen als `PROGS.Z` (`xb` = Block), ebenfalls nie in `done`. Im Code läuft der Cool-down als `PROGS.W` mit `wod.mode==="c"`, gespeichert wird `g.key`.
- `wod.mins` = Dauer getrennt für w und c, gelesen über `wodMin()`.
- Schritte einer Übung: `{l, s}` oder `{l, r}`, optional `rest` (Pause davor in Sek., ab 5.3 auch vor Wiederholungs-Schritten), `set` (Satznummer, nur RDL), ab 5.3 `bk` (Baustein der Skill-Einheit) und `q` (Frage zum Zählen).
- **Stufen:** intern 0–4, angezeigt als Stufe 1–5 (`LVN`). Teststufen ebenfalls 0–4 (`RAMP`), Prozent = Summe / (4 × Anzahl).
- **Bereiche (`REG`, 12):** post, lback, glute, add, hipflex, quad, hiprot, ankle, tspine, neck, shoulder, wrist.
- **Eine Übung** besteht aus: `EX[id]` (name, area, cue, side, start, how, feel, mistake, easier, q), `META[id]` (m: w/c/b für Warm-up/Cool-down/beides, r: Gewicht pro Bereich, optional cap), `LV[id]` (5 Texte), `FIG[id]` (1–2 Figuren), dazu `ORDW`/`ORDC` (Reihenfolge), optional `HOMENOTE`, `EQ` (bar/roll/bb = nicht zuhause), `PAILS`, `HOLD_EXTRA`.
- **Ein Test:** Eintrag in `TESTS` (id, name, area, sides, how, unit, q, lv[5], optional join = Teil-Ablesung eines anderen Tests, part = Überschrift), `TESTREG[id]` = Bereiche. `STEPS` = Tests ohne join.
- WOD-Bewegungen: `MOVELIST` → `MV` (ab 5.3 mit `p` = Profilname), Bereichsgewichte über Profile `PROF`, Belastung für Skills über `LOADP[p]`.
- Skills: `SKILLS[id]` (n, s = Kurzname für Reiter, s2 = sehr kurz für die Wochenleiste, grp, prep = Aufwärm-Übungen aus EX, q, mob = Bereiche für den Hinweis, best, st[6] = {n, c = Kriterium, side, wt, sess:[{ex, sets, r|s, side, rest, q, crit, lab, bonus, rt = Sek. pro Wdh. für die Zeitschätzung, kg = festes Gewicht, pct = Prozent von `skills.best[ref]`, ref "ohs" (Standard) oder "sn"}]}), Übungen `SKEX` und `SKEX2` (in EX übernommen), Figuren in `data/skillfigs.js`.
- Programme: `PLANS` (id, g, n, d, f = Bereichsgewichte).

## 8. Datei-Karte (Stand 5.4, in Ladereihenfolge)
Jede Datei beginnt mit einem Kopfkommentar, der sagt, was drinsteht. Die alten Abschnittsmarken `/* ---------- … ---------- */` sind erhalten.
- `css/app.css` – Design, Farben, helles/dunkles Design, `@font-face` (Pfade `../fonts/`)
- `js/core.js` – esc, dayKey, fmt, mmss, RAMP, `store` (localStorage), done, tests, migrateTests, gemeinsamer Zustand (draft, vals, tab)
- `data/figures.js` – Zeichenhilfen pose, fig, frontPose, frontBody, Requisiten (GROUND, WALL, FLOOR, CHAIR, …), **FIG** mit allen Nachträgen, FIGNOTE, figsHtml, TFIG2 (Test-Figuren)
- `data/exercises.js` – **EX**, **LV**, LVN, REG, **META**, ORDW/ORDC/ORDM, DUR, MINS, HOLD_EXTRA, CARS, PAILS, EQ, HOMENOTE, jeweils mit Nachträgen aus 3.2, 3.6 und 4.2 (EX.rdl)
- `data/tests.js` – **TESTS**, STEPS, stepOf, subsOf, TESTREG
- `data/wod.js` – PROF, MOVELIST, AUTOALIAS, normS, MV/MOVES, searchMoves, POPULAR
- `data/programs.js` – mixF, **PLANS**, PLAN, PSESS; danach Nachtrag 3.6 (Profile und META-Gewichte ergänzen, muss nach PLANS laufen)
- `data/skills.js` – SKGRP, LOADP, SKSWAP, SKCHECK, **SKILLS** (6 Leitern, Einheiten), SKORDER, SKLATER, SKPAIRWK, SKWT, **SKEX**, **SKEX2** (→ EX)
- `data/skillfigs.js` – Zeichenhilfen skIk, skBody, skHs, skPistol, skHang, skOhs, skHangBar, Requisiten SKW/SKBOX/SKPLATE/SKRING/SKBAR/SKPB/SKROPE/SKBB/SKPVC, FIG für alle `sk_`-Übungen
- `data/extra.js` – Zusatzblöcke: **XBLK**, XORDER, XJUMP, XSWAP, **XL** (Dosis und Text je Stufe), XSIDE, XALT, **XEX** (→ EX, LV)
- `data/extrafigs.js` – Figuren der Zusatzübungen (xDb, xDbF, XBENCH), nutzt FIG.bander, FIG.sk_barhang, FIG.scappush
- `data/changelog.js` – **CHANGELOG**, APPVER
- `js/routine.js` – wod-Zustand, weakness, autoLevel/levelOf, **buildRoutine** (mit Schwerpunkt-Block), wodMin, buildWod, **buildDaily**, Schwerpunkte (FOCUS_T, focusAuto, focusRegs, focusCard), Wochenminuten (logStep, weekSecs, regTarget, minutesCard), regScores, PAILS-Phasen, Check-in (BODYZ, bodyMap, checkCard), **heroPick**, infoHero, moreList, Zuhause/Box (placeOf, placeChip), Kraft in der Dehnung (buildStrength, strengthDue), Migration `mob.lv5`
- `js/selftest.js` – isRated, scoreOf, pctOf, testView, testStep, tfig (wird für TFIG2 überschrieben), regionHistoryCard
- `js/progress.js` – Streak (pausedOn, **streakInfo**, bestStreak), Wochenziel, **BADGES** und Abzeichen-Start, motivationCard, testDueCard, lineChart, heatTable, Lob (recordStats, praiseFor, celebrateHtml), Streak-Pause (pauseCard, addPause), ab 5.4 Gewohnheit Morgen (HABIT_N, anchor/anchorTxt, morningDone, **habitDays**, habitLine, habitCard, Abzeichen h66)
- `js/programs.js` – progWeek, progSession, planCard, progView, plansView, progOnTestSaved
- `js/training.js` – Zustand train/skills, Trainingstage (isTrainDay, **trainPhase**), Wahl des Skills (skPlanned, **todaySkill** mit Tausch, swapHint), Bereitschaft/Check (skReady, skCheckDue, saveCheck), blockKg, **skillProg**/buildSkill/startSkill, saveSkillLog, skillFinHtml, Heute (**trainHero**, recRow, trainNote), **trainView** (pathView, bestCard, pickStageView, skExView, checkView, weekPlan, allSkillsView), Paarwechsel (skLastAct, skPairDue, skSuggest, pairEditCard, skPairToggle, skPairSet), trainDaysCard
- `js/extra.js` – Zustand `extra` (mob.extra), xPlanned/**xToday** (Wechsel und Tausch), **extraProg**/startExtra, extraFinHtml, xOfferBtn, xRow, **extraView** (Unterreiter Zusatz), extraWeekCard, mergeExtra
- `js/views.js` – applyTheme, toast, subnav, topnav, Mobility (MOBT, **mobView**), todayView, wodView, **wodCard**, exView, **settingsView**, Einführung (INTRO, renderIntro), „Was ist neu“ (changesView, renderWhatsNew), **render**
- `js/backup.js` – **backupObj**, doDownload, doCopy, **mergeBackup**, backupCard
- `js/guide.js` – Fortsetzen (saveResume, resumeGuide), Sprachansage (canSpeak, say, announce), geführter Ablauf (**startGuide**, openGuide, enter, **onTick**, tickOne, closeGuide, **renderGuide**), Bildschirm anlassen (wakeOn, wakeOff)
- `js/events.js` – alle `data-act`-Knöpfe, Eingaben, Start (render, renderIntro, renderWhatsNew)
- `js/pwa.js` – appIdle, swApply, Registrierung von `sw.js`, dauerhafter Speicher (persistCard, persistAsk), Nachladen von NoSleep

## 9. Bekannte Eigenheiten
- Lange Playwright-Läufe: Seite alle ~50 Aktionen neu öffnen (Speicher), das macht der Klicktest schon.
- Headless-Chromium lehnt `persist()` ab, im Test steht dort deshalb „Aus“.
- Auf dem Pixel bisher nicht geprüft: Sicherung als Datei aus der installierten App.

## 10. Trainingskontext (warum die App so ist, wie sie ist)
- **Ziele:** allgemeine Fitness, Langlebigkeit, drei Skills: Handstand Walk, Muscle-Up, Pistol Squat. Außerdem soll die Lücke zwischen Überkopf-Stabilität und absoluter Kraft schrumpfen. Mehrjährige CrossFit-Erfahrung, die meisten WODs Rx.
- **Diagnose:** Die **hintere Kette** (posterior chain) ist der gemeinsame Begrenzer für Overhead Squat, Snatch, T2B, Handstand Walk, Muscle-Up und Pistol. Overhead- und Front-Squat-Verhältnis sowie die olympischen Lifts liegen deutlich unter den Zielwerten. In GOWOD blieb der Wert für die hintere Kette trotz täglicher Nutzung niedrig, Sprunggelenk war kein Problem. Folgerung: tägliches Allgemein-Mobility reicht nicht, gezielte Zusatzarbeit ist nötig. Das ist der Grund für Schwerpunkte, feste Haltezeiten und den RDL.
- **Nutzung:** Mo–Fr jeden Morgen und nach jedem Workout (Cool-down 10–15 Min.), vor ungefähr jedem zweiten Workout (Warm-up). Morgens und am Wochenende zuhause ohne Geräte. 2× pro Woche RDL in der Box. Das RDL-Einstiegsgewicht „etwa ein Viertel des Deadlift-Maximums“ ist eine vorsichtige Schätzung.
- **Haltung:** Einfach und nachhaltig schlägt umfassend, wenn die Arbeitsbelastung hoch ist („ohne viel nachzudenken“). Routinen müssen im Alltag überleben. Dranbleiben ist die größte Lücke zwischen Diagnose und Verbesserung.
- **Wissenschaftliche Grundlagen** (Details im `CHANGELOG.md`): Ingram u. a. 2025 (kein Zusatznutzen über 10 Min. Dehnen pro Muskelgruppe und Woche), Konrad u. a. 2022 (Rollen nur für Oberschenkel, nicht Wade), Studie PMC11212372 (Straight-Leg Deadlift und Jefferson Curl), Carlisle u. a. 2021 (Wahlmöglichkeit und Dranbleiben).

## 11. Dateien
- `index.html` – Gerüst, `css/`, `js/`, `data/` – App-Code (siehe Abschnitt 8)
- `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`, `vendor/`, `.nojekyll` – PWA (siehe Abschnitt 5)
- `klicktest.py` – automatischer Klicktest, `pwatest.py` – PWA-Test (beide Python-Playwright), `vergleichstest.js` – Vergleich zweier Fassungen (Node-Playwright)
- `CHANGELOG.md` – ausführlicher Changelog mit allen Entscheidungen und Begründungen (bei „warum ist das so?“ dort nachsehen)

# Mobility Routine – Projektkontext für Claude Code

**Stand: Version 5.16.1 (2. Jan. 2027). Weitere Beobachtungen kommen in `SAMMELLISTE.md`, größere Ideen in `IDEEN.md`.** Diese Datei wird bei jeder neuen Version mit aktualisiert (Versionsnummer, Kurzstand, Datei-Karte). Das Repository ist öffentlich: keine persönlichen Daten hier eintragen (siehe Regel 9).

## 1. Was, wer, wo
- Persönliche Mobility-App, Ersatz für **GOWOD** (zu teuer). Der Nutzer trainiert 3× pro Woche CrossFit (Mo/Mi/Fr, jeweils 17 Uhr; er ist vorher in der Box und arbeitet an Skills). Sprache Deutsch, Anrede mit „du“. Er spricht oft per Sprache ein, Transkriptionsfehler sind möglich (z. B. „Jeffrey“ statt „jedes“).
- Gerät: **Google Pixel 10 Pro**, App als **installierte PWA in Firefox**. Veröffentlicht über **GitHub Pages** aus `main`, `/ (root)`, unter `/Mobility-app/` (großes M, sonst 404). Deshalb sind alle Pfade relativ.
- Bis 4.3 lief die App als claude.ai-Artifact. Seit 5.0 nutzt der Nutzer nur noch die PWA und hat dort frisch angefangen (keine Daten aus dem Artifact übernommen).
- **Ziel:** die App über Mobility hinaus zum Trainingsbegleiter für CrossFit ausbauen. Offenes in Abschnitt 4.

## 2. Arbeitsregeln (immer einhalten)
1. **Vor dem Bauen Fragen stellen.** Bei jeder neuen Funktion, größeren Änderung oder Unsicherheit erst Rückfragen (gebündelt, mit Empfehlung und Begründung), dann ein kurzer Plan, dann Umsetzung nach Okay. Keine eigenmächtigen Entscheidungen, besonders bei Plattform, Hosting und Architektur.
2. **Jede Änderung an der App bekommt eine neue Versionsnummer** und einen Changelog an zwei Stellen:
   - in der App: neuer Eintrag ganz oben in `var CHANGELOG` in `data/changelog.js` (2 bis 5 kurze Punkte, nur was der Nutzer merkt). `APPVER` wird aus dem obersten Eintrag gelesen, die App zeigt danach einmal „Was ist neu“.
   - in `CHANGELOG.md`: ausführlich, mit Gründen, Tests und Quellen.
3. **Gespeicherte Daten dürfen nie verloren gehen.** Schlüssel `mob.*` im `localStorage` nicht umbenennen oder löschen, Speicherformat nur mit Migration ändern. Ältere Sicherungsdateien müssen einlesbar bleiben. Neue Felder auch in `backupObj` und `mergeBackup` aufnehmen (außer reinen Geräte-Einstellungen wie `mob.lastExport`, `mob.persistAsked`, `mob.back`, `mob.dayex`).
4. Nach jeder Version die Cache-Version im Service Worker erhöhen (`VERSION` in `sw.js`, gleich wie `APPVER`), sonst bleibt auf dem Handy die alte Fassung. Neue Dateien auch in `FILES` in `sw.js` eintragen, neue Skripte zusätzlich als `<script src>` in `index.html` an der passenden Stelle der Ladereihenfolge (siehe Abschnitt 8).
5. Nach jeder Version diese Datei aktualisieren (Stand, Kurzstand, Datei-Karte), dann committen.
6. Neue Übungen oder Tests vorher recherchieren (Technik, Stufen, Normwerte) und Quellen nennen.
7. Zuhause gibt es: Matte, Handtuch, Stuhl/Sofa/Bett, Türrahmen, Treppenstufe, Besenstiel oder Band. Der Boden ist rau, nichts Rutschendes einplanen. **Keine freie Wand, keine Stange, keine Faszienrolle.** In der Box gibt es alles inkl. Stab, Band, Faszienrolle; keine Kettlebell in Mobility-Übungen.
8. Keine Takt-Töne. Ansagen nur für Dauer und „Seite wechseln“, im Modus „Ohne Hinschauen“ mehr.
9. Keine persönlichen Daten (Name, Beruf, Körper- und Kraftwerte) und keine Sicherungsdateien ins Repository.
10. **Entfernt in 4.0, nicht ohne Nachfrage wieder einbauen:** eigene Routinen, Squat-Videos, Favoriten, gesperrte Übungen.
11. Knappe, konkrete Antworten ohne Füllsätze. Annahmen offen nennen. Was nicht auf dem echten Gerät getestet werden konnte, ausdrücklich sagen.

## 3. Was die App heute kann (Kurzstand 5.16.1)
Einzelheiten stehen im Code (Datei-Karte in Abschnitt 8), Gründe im `CHANGELOG.md`. Hier nur, was man vor einer Änderung wissen muss.
- **App:** installierbare PWA, komplett offline. Updates werden nur übernommen, wenn keine Routine und kein Selbsttest läuft.
- **Navigation:** unten **Heute** (Heute/Fortschritt), **Mobility** (Routinen/Programme/Übungen/Selbsttest, `sub.mob`), **Training** (ein Unterreiter je aktivem Skill, „Zusatz“, „Alle Skills“, `sub.train`). Einstellungen am Zahnrad (Training/Gewohnheit/App/Daten, `sub.set`). Unterreiter über `topnav()`, `subnav()` nur zum Filtern. Alte Ziele lenkt `render()` über `MOBT` um.
- **Heute:** eine Empfehlung (`heroPick`): nach Warm-up zuerst Cool-down, werktags bis 11 Uhr Morgenroutine, Wochenende Ruhetag-Einheit, danach Programm-Einheit, „Morgenroutine nachholen“, Kurzversion, sonst „CrossFit-Stunde heute?“ zum WOD. Darunter „Dein Tag“ (`dayPlan`): Ab 1 Std. vor der CrossFit-Stunde bis zum Cool-down gibt es oben keine Karte, die Zeile „jetzt“ hat den Startknopf (`nowBtn`). WOD-Eingabe (`wodCard`) steht auf Heute. „Keine Stunde“, „Doch Stunde“ und eine zusätzliche Stunde gelten nur für den Tag.
- **Gewohnheit Morgen:** Ziel 5 Morgen pro Woche. Wenn-dann-Satz, Morgenroutine und Kurzversion gleichwertig, Leiste bis 66 Tage ohne Zurücksetzen (`habitDays`).
- **Skills:** 2 gleichzeitig aus verschiedenen Belastungsgruppen (`SKGRP`), sieben Leitern (`SKORDER`) mit je 6 Stufen. Eine Einheit pro Trainingstag im Wechsel, Tausch bei gleicher Belastung im WOD (`SKSWAP`). Startstufe wählt der Nutzer. Check spätestens nach 28 Tagen, Paarwechsel-Vorschlag nach 6 Wochen. „Fertig“ ohne Änderung = alle sauber, „Weiter“ = nicht gezählt. Ring Muscle-Up nur als „kommt später“. Handstand Walk und Jerk sind dieselbe Gruppe, laufen also nie zusammen. Stufe 5/6 beim Jerk: Art frei wählbar.
- **Freiwillig nach der Skill-Einheit:** 5 Min. Handstand (`HSMINI`) und Zusatzblöcke A/B/C (`XBLK`, je nach WOD getauscht). Angebot auf dem Abschluss der Skill-Einheit, Zusatzblöcke auch als Zeile in „Dein Tag“ und unter Training → Zusatz.
- **Zählt nicht** für Streak, Wochenziel und `mob.done`: Skill-Einheiten, 5 Min. Handstand, Zusatzblöcke.
- **Bestwerte:** 12 Lifts (`BESTS`) in Einstellungen → Training, nur auf dem Gerät. Gerechnet wird mit OHS, Snatch, Push Press, Push/Power Jerk und Split Jerk. Ab 5.14 „Kraft über Kopf“: OHS in % des Back Squats mit Verlauf, keine Note (`ohsGap`).
- **Schwerpunkte:** die zwei schwächsten Bereiche des letzten Selbsttests (unter Stufe 4). Feste Haltezeit, bis 8 Min. pro Seite und Woche erreicht sind. Dehnminuten zählen pro Seite.
- **Verlauf und „Was wirkt“ (ab 5.13, `js/history.js`):** `mob.hist` speichert pro Tag WOD, Check-in, Härte der CrossFit-Stunde (1–10, bis zum nächsten Tag), Body Battery am Morgen (Feld `gr`, nur Anzeige, Vergleich am eigenen Median) und Toe Touch in cm. Einordnung erst ab drei Messpunkten, unter 2 cm gilt als gleich.
- **Kraft in der Dehnung:** RDL in der Box, 4 × 8 langsam, Ziel 2-mal pro Woche, Gewicht mit Vorschlag +2,5 kg (`mob.rdl`), etwa 10 Min. Ab 5.14 Hinweis auf einen anderen Tag, wenn das WOD die hintere Kette stark belastet (`rdlHint`).
- **Wiedereinstieg (ab 5.14):** Nach 7 Tagen ohne CrossFit-Stunde, Skill-Einheit oder RDL Karte auf Heute, bis eine Woche nach der Rückkehr, wegtippbar (`backCard`).
- **Routinen** täglich neu (Schwachstellen, Check-in, Wochenminuten, Abwechslung). Ab 5.15: Spätere Routinen zählen mit, was heute schon gedehnt ist, und meiden diese Übungen (`noteDay`, `dayBefore`), eine erledigte Routine ändert sich nicht mehr. Morgens (A, K) ohne Jefferson Curl, Schneidersitz-Vorbeuge und Squat to Stand (`MOUT`), zehn Übungen höchstens Stufe 2 (`MCAP`). Ab 5.16 hat jeder Bereich zuhause mindestens 5 Dehnungen, die als Schwerpunkt zählen (Gewicht ab 0,8), Nacken 4, Handgelenk 3. Die stehende Vorbeuge bleibt morgens (Entscheidung des Nutzers). Fest dabei ohne Verlängerung: Beine heben im Langsitz im Cool-down ab 10 Min. (`legcomp`), Brücke mit Rauslaufen einmal pro Wochenende (`walkout`, ab 5.13.1; `slidecurl` nur noch unter Übungen, Boden zuhause zu rau).
- **Geführter Ablauf:** zählt nur, wenn alle Übungen bis zum Ende laufen („Fertig“ bei Wiederholungen gilt als erledigt). „Auslassen“ reagiert in der ersten Sekunde nach dem Start nicht (`justStarted`). 10 Sek. Vorbereitung vor jeder Übung und jedem Seitenwechsel (Ohne Hinschauen 15). Unterbrochenes lässt sich am selben Tag fortsetzen. Ab 5.15 stehen Kopf und Knöpfe fest, nur `.gs` scrollt. Zurück-Taste: Rückfrage. Töne (`tone`, ab 5.12, vom Nutzer nach Hörproben gewählt): kleine Klangschale bei 3, 2, 1 und Start, tiefer als Signal in der Übung, große am Ende.
- **Umfang:** 149 WOD-Bewegungen, 20 Programme über 6 Wochen, 105 Übungen, Selbsttest mit 11 Schritten und 13 Bewertungen (alle 4 Wochen), 36 Abzeichen, Streak mit Schutz und Pause.
- **Wenn etwas zwickt** (`painView`): reine Textseite, Schmerzgrenze 5 von 10 (Entscheidung des Nutzers), kein Schmerz-Knopf, nichts gespeichert.
- **Ort** fest: Morgenroutine, Kurzversion, Ruhetag zuhause, Warm-up und Cool-down in der Box. Schalter nur für Programme.
- **UI-Standards:** Tippflächen mindestens 44 px, Schrift nur 13, 14, 15, 17, 19, 21, 26, 30 px plus große Zahlen, Kontrast nach WCAG 2.2 AA, `prefers-reduced-motion` beachtet.
- **Begriffe:** CrossFit-Stunde (nie „Training“ oder nur „Stunde“, außer auf Knöpfen), Schwerpunkt (nie „Fokus“), Startknöpfe „Starten“, WOD-Bewegungen (nicht „Übungen“), „HSW“ nur in Reitern und Wochenleiste (`skUnit`).
- **Auf dem Pixel bestätigt (19. Dez. 2026):** Installation, dauerhafter Speicher, Bildschirm bleibt an, deutsche Sprachansage, Offline-Start, seit 26. Dez. 2026 auch Sicherung als Datei speichern und einlesen. Noch offen: Liste in `SAMMELLISTE.md`.

## 4. Offene Entscheidungen und Ideen
- **Testphase und Ideen (Entscheidung des Nutzers, 28. Dez. 2026, ersetzt die vom 26. Dez.):** Die Ideen aus `IDEEN.md` werden direkt umgesetzt, wie immer nach Rückfragen, Plan und Okay. Nur `SAMMELLISTE.md` läuft über die mehrwöchige Testphase weiter: Beobachtungen sammeln, erst danach umsetzen. Bei Fehlern, die stören oder Daten gefährden, nachfragen, ob eine Korrekturversion kommen soll.
- **Als Nächstes:** keine Version geplant, alle Ideen außer den wartenden sind gebaut. Die 4 Wochen ab 5.14 laufen weiter (APK-Gespräch frühestens 25. Jan. 2027). Die Korrekturversion 5.16.1 setzt sie nicht zurück (Entscheidung des Nutzers, 2. Jan. 2027). Kommt ein neuer Fehler dazu, nachfragen. **Es warten (Entscheidung des Nutzers, 28. Dez. 2026):** „Teilen an Claude“ (Idee 36) und Garmin, bis Testphase und Sammelliste zeigen, welche Daten sich lohnen. Ring Muscle-Up, bis der Bar Muscle-Up klappt. APK frühestens nach 4 Wochen ab 5.14.
- **Langfristig (Entscheidung des Nutzers, 26. Dez. 2026):** PWA, bis alles rund läuft, danach APK, auch für Garmin-Daten (Idee 37). Bis dahin nichts bauen, was den Umstieg erschwert.
- **Zurückgestellt:** Trainingstagebuch (die Box nutzt Octiv, keine bekannte Schnittstelle für Mitglieder), Kalender-Anbindung (bräuchte OAuth und eigenes Cloud-Projekt).
- **KI:** zuerst „Teilen an Claude“ (Idee 36), direkt in der App erst bei echter Nutzung und mit Kostenabsicherung.
- **Verworfen, nicht wieder vorschlagen:** nur 4 Reiter / Programme unter „Mehr“, Stufenwahl hinter „Stufe ändern“, Streak/Wochenziel/Schutz bündeln, Programme- und Übungen-Seite kürzen, weniger Abzeichen, Dehnminuten zugeklappt, Routine zählt ab 80 %, Erinnerungen (Sicherung, täglich), Nordic Hamstring, Copenhagen Adduction, Step-downs, Schmerz-Knopf, Hook Grip, Front Rack, Handpflege, frühere Handstand-Erklärung, Frog Stand, Scapula Dips am Stuhl, Curl-up nach McGill, Good Morning im Sitzen, Rückwärtsgehen, Sprunggelenk-Frage, eigene Fußkraft-Übungen.

## 5. Technik (PWA)
- `index.html`: nur das Gerüst (ca. 50 Zeilen), lädt `css/app.css` und die Skripte in fester Reihenfolge (Abschnitt 8). Normale `<script src>`, keine Module, kein Build, keine Abhängigkeiten aus dem Internet. Alle Skripte teilen sich den globalen Namensraum (`var`, `function`).
- `sw.js`: Service Worker. Legt alle Dateien aus `FILES` in den Speicher `mobility-<VERSION>`, liefert immer zuerst aus dem Speicher. Kein automatisches `skipWaiting`: Die Seite schickt `"skipWaiting"`, wenn `appIdle()` stimmt (keine Routine offen, kein angefangener Selbsttest, kein eingetippter Sicherungstext). Das prüft sie beim Öffnen und bei Rückkehr aus dem Hintergrund, danach lädt sie einmal neu.
- `manifest.webmanifest` (`standalone`, Leiste #1F4E79, Start #F2F4F3), `icons/` (weißes M auf #1F4E79, auch maskable), `fonts/` (Barlow, Barlow Condensed, OFL), `vendor/NoSleep.min.js` (0.12.0, MIT), `.nojekyll`.
- **Abstände und Formatierung (ab 5.11):** keine einzelnen `style=`-Angaben für feste Werte, sondern Klassen in `css/app.css`. Für Abstände gibt es Hilfsklassen am Dateiende (`mt12`, `m4-0` = oben 4, unten 0, `w100` usw.). `style=` nur für berechnete Werte (Balkenbreiten) und echte Einzelfälle.
- Ansagen über `speechSynthesis` (de-DE), Sicherung als Blob-Download, Bildschirm anlassen über `navigator.wakeLock` mit NoSleep als Rückfall.
- GitHub Pages liefert Dateien mit 10 Minuten Cache aus. Eine neue Version kommt meist beim zweiten Öffnen an.

## 6. So arbeitest du im Repo (Tokens sparen)
1. **Große Dateien nie ganz lesen** (`data/exercises.js`, `data/figures.js`, `data/changelog.js`). Mit der Datei-Karte unten die richtige Datei wählen, dann mit `grep -n` suchen (`grep -n "^function name" js/*.js`, Abschnitte: `grep -n "^/\* -----" js/*.js data/*.js`) und gezielt lesen.
2. Alle Knöpfe laufen über `data-act` in `js/events.js`.
3. **Ladereihenfolge beachten:** Funktionen dürfen in beliebigen Dateien stehen. Anweisungen, die beim Laden laufen (Variablen mit Inhalt, `Object.assign`, Migrationen), brauchen alles, was sie benutzen, aus einer früher geladenen Datei. Eine Funktion aus einer später geladenen Datei ist beim Laden noch nicht da.
4. Änderungen mit dem Edit-Werkzeug oder Python-Ersetzungen. Danach Syntax prüfen: `for f in js/*.js data/*.js sw.js; do node --check $f; done`.
5. Testen vor jedem Abschluss:
   - Klicktest: `python3 klicktest.py index.html`, braucht Playwright mit Chromium (`pip install playwright --break-system-packages`), etwa 5 bis 8 Minuten; schneller in vier Teilen nebeneinander (`python3 klicktest.py index.html 1/4` bis `4/4`). Erwartet wird `errors: []`. „NO CHANGE“ bei bereits gewählten Knöpfen, Kreisen in zugeklappten Bereichen, `pzadd` und `persist` ist normal.
   - PWA-Test: `python3 pwatest.py`, etwa 1,5 Minuten. Prüft Offline-Start, Update ohne Unterbrechung einer Routine, echtes Update von der letzten veröffentlichten Version (aus git), Datenübernahme aus der letzten Version ohne Service Worker und das Einlesen einer Sicherung. Erwartet wird „ALLE TESTS OK“.
   - Ablauftest: `node ablauftest.js` (ab 5.16.1, etwa 10 Sek.). Spielt alle Routinen, Programme, Skill-Einheiten und Zusatzblöcke komplett durch und prüft, ob sie zählen. Erwartet wird „ALLES OK“.
   - Vergleichstest für Umbauten ohne sichtbare Änderung: `node vergleichstest.js <alter-ordner> alt.json`, `node vergleichstest.js . neu.json`, `node vergleichstest.js --diff alt.json neu.json` (braucht Node-Playwright). Vergleicht alle Inhalte, den Quelltext jeder Funktion, Routinen zu festen Zeiten und das HTML jeder Ansicht. Erwartet: „0 Unterschiede“ (bis auf gewollte, z. B. `IGNORE=var.CHANGELOG,var.APPVER`).
   - Für Uhrzeiten `page.clock.install(time=...)`. In Testdaten `mob.ver` auf `APPVER` setzen, sonst verdeckt das „Was ist neu“-Fenster die Knöpfe.
6. Nach jeder Version: `var CHANGELOG`, `CHANGELOG.md`, `VERSION` in `sw.js`, diese Datei. Dann committen.

## 7. Datenmodell
- Alles im Browser (`localStorage`), Schlüssel `mob.*`: done (erledigte Routinen pro Tag, z. B. `{"2026-12-14":{"A":true}}`), tests, lvl (eigene Stufen), check, prog, progHist, wod, place, goal, theme, voice, eyes, stats, badges, log (Dehnsekunden, ab 4.2 pro Seite), ver (gesehene Version), lv5 (Migration erledigt), focusMan (Schwerpunkte von Hand, `{test:id, regs:[..]}`, nur gültig, solange dieser Test der letzte ist; `focus` aus 4.2 wird ignoriert), pause (Streak-Pausen als `[{from,to}]`), resume (unterbrochene Routine, nur am selben Tag gültig), sub (gewählte Unterreiter, ab 5.2 auch `mob`: routines/ex/test), intro, lastExport, persistAsked (ab 5.0, ob persist schon einmal angefragt wurde), back (ab 5.14: letzter Tag vor der Pause, deren Hinweis weggetippt ist, nur Gerät), dayex (ab 5.15: `{Tag:{Kürzel:{n:Reihenfolge, ex:[ids], s:{Bereich:Sek. pro Seite}}}}` der gezählten Routinen, höchstens 4 Tage, nur Gerät), **anchor** (ab 5.4: Wenn-dann-Satz als String, fehlt = Standardsatz, leer = aus), **extra** (ab 5.4: `{log:[{b:"A"|"B"|"C", date, lv:{id:stufe}}]}`), **train** (ab 5.3: `{days:[1,3,5], time:"17:00", ovr:{Tag:"off"|"extra"}, xt:{Tag:"HH:MM"}}`, days = getDay, xt ab 5.4.2 = Uhrzeit des zusätzlichen Trainings, fehlt bei älteren Einträgen), **skills** (ab 5.3: `{pair, st:{id:0–6}, since:{id:Tag}, wt:{"id:stufe":kg}, checks:[{id,st,date,ok,l,r}], log:[{id,st,date,wt,c:{block:sauber},n:{block:möglich},all}], mini:[{date,st}] (ab 5.6, 5 Min. Handstand), pairSince, best:{ohs,sn,pp,jk,sj,cl,cj,sp,bs,fs,dl,bp}, bestLog:[{k,kg,date}] (ab 5.8, date null = vor 5.8), oh:[{date,r}] (Überkopf-Check: ok/lat/mix/other), jart:"jk"|"sj"}` in kg, nur vom Nutzer eingegeben; log-Einträge ab 5.8 optional mit `art`), **rdl** (ab 5.5: `{wt:kg fürs nächste Mal, log:[{date, wt, ok:true|false|null}]}`, nur vom Nutzer eingegeben), **hist** (ab 5.13: `{Tag:{mv:[WOD-Kürzel], regs:[Bereiche], rpe:0–10 (0 = nicht da), gr:0–100 (Body Battery am Morgen), tt:cm}}`, alle Felder optional).
- Sicherung (`backupObj`): `{app:"mobility-routine", v:2, created, data:{done, tests, lvl, goal, voice, theme, badges, log, prog, progHist, eyes, pause, focusMan, train, skills, anchor, extra, rdl, hist}}`. Beim Einlesen: höhere Skill-Stufe gewinnt, Logs/Checks nach id|st|date ohne Dubletten, Trainingstage nur, wenn auf dem Gerät noch keine gesetzt sind, Bestwerte und Paar nur, wenn lokal noch keine da sind. `bestLog` ohne Dubletten nach Lift|Tag, `oh` nach Tag. `anchor` nur, wenn lokal keiner gesetzt ist, `extra.log` ohne Dubletten nach Block|Tag, `rdl.wt` nur, wenn lokal keins da ist, `rdl.log` ohne Dubletten nach Tag, `hist` je Tag nur Felder, die lokal fehlen.
- Routinen-Kürzel in `done`: A Morgenroutine, K Kurzversion, R Ruhetag, W Warm-up, C Cool-down (bis 4.1 ebenfalls W), P Programm-Einheit, S Kraft in der Dehnung. Skill-Einheiten laufen als `PROGS.X` (`key` "X"), werden aber nie in `done` gespeichert. Zusatzblöcke laufen als `PROGS.Z` (`xb` = Block), ebenfalls nie in `done`. 5 Min. Handstand läuft als `PROGS.H` (`mini`), ebenso. Im Code läuft der Cool-down als `PROGS.W` mit `wod.mode==="c"`, gespeichert wird `g.key`.
- `wod.mins` = Dauer getrennt für w und c, gelesen über `wodMin()`.
- Schritte einer Übung: `{l, s}` oder `{l, r}`, optional `rest` (Pause davor in Sek., ab 5.3 auch vor Wiederholungs-Schritten), `set` (Satznummer, nur RDL, 0 = Aufwärmsatz), ab 5.3 `bk` (Baustein der Skill-Einheit) und `q` (Frage zum Zählen).
- **Stufen:** intern 0–4, angezeigt als Stufe 1–5 (`LVN`). Teststufen ebenfalls 0–4 (`RAMP`), Prozent = Summe / (4 × Anzahl).
- **Bereiche (`REG`, 12):** post, lback, glute, add, hipflex, quad, hiprot, ankle, tspine, neck, shoulder, wrist.
- **Eine Übung** besteht aus: `EX[id]` (name, area, cue, side, start, how, feel, mistake, easier, q, optional tip = Hinweis „Tiefe“), `META[id]` (m: w/c/b für Warm-up/Cool-down/beides, r: Gewicht pro Bereich, optional cap, wo = nur Warm-up zum WOD), `LV[id]` (5 Texte), `FIG[id]` (1–2 Figuren), dazu `ORDW`/`ORDC` (Reihenfolge), optional `HOMENOTE`, `BOXNOTE` (ab 5.15, Hinweis für die Box), `EQ` (bar/roll/bb/band = nicht zuhause), `PAILS`, `HOLD_EXTRA`.
- **Ein Test:** Eintrag in `TESTS` (id, name, area, sides, how, unit, q, lv[5], optional join = Teil-Ablesung eines anderen Tests, part = Überschrift), `TESTREG[id]` = Bereiche. `STEPS` = Tests ohne join.
- WOD-Bewegungen: `MOVELIST` → `MV` (ab 5.3 mit `p` = Profilname), alte Kürzel aus `mob.wod` über `MVALIAS`/`fixMoves`, Bereichsgewichte über Profile `PROF`, Belastung für Skills über `LOADP[p]`.
- Skills: `SKILLS[id]` (n, s = Kurzname für Reiter, s2 = sehr kurz für die Wochenleiste, grp, prep = Aufwärm-Übungen aus EX, ab 5.8 prepSets = Aufwärm-Bausteine mit Sätzen, prepIf = [{reg, ex, l}] zusätzlich bei Teststufe unter 4, q, mob = Bereiche für den Hinweis, best, st[6] = {n, c = Kriterium, side, wt, sess:[{ex, sets, r|s, side, rest, q, crit, lab, bonus, rt = Sek. pro Wdh. für die Zeitschätzung, kg = festes Gewicht, pct = Prozent von `skills.best[ref]`, ref aus `BESTS` (Standard "ohs"); ab 5.8 pct2 = obere Grenze, no = Text ohne Bestwert, pre = Pause vor dem ersten Satz, art = Übung und ref nach `skills.jart`; ab 5.14 alt = andere Übung ab Teststufe 4 in alt.regs}], ab 5.14 optional ord = Reihenfolge im Ablauf (`sessOf`)}), Übungen `SKEX` und `SKEX2` (in EX übernommen), Figuren in `data/skillfigs.js`.
- Programme: `PLANS` (id, g, n, d, f = Bereichsgewichte).

## 8. Datei-Karte (Stand 5.16.1, in Ladereihenfolge)
Jede Datei beginnt mit einem Kopfkommentar. Abschnitte: `grep -n "^/\* -----"`.
- `css/app.css` – Design, helles/dunkles Design, `@font-face`; am Ende **Hilfsklassen** (ab 5.11)
- `js/core.js` – esc, dayKey, fmt, `store` (localStorage), done, tests, migrateTests, gemeinsamer Zustand (draft, vals, tab)
- `data/figures.js` – Zeichenhilfen (pose, fig, frontPose, frontBody), Requisiten, **FIG**, FIGNOTE, figsHtml, TFIG2
- `data/exercises.js` – **EX**, **LV**, LVN, REG, **META**, ORDW/ORDC/ORDM, DUR, MINS, HOLD_EXTRA, CARS, PAILS, EQ, HOMENOTE, BOXNOTE, LVSTART, LVOF, MCAP/MOUT (Morgengrenzen)
- `data/tests.js` – **TESTS**, STEPS, stepOf, subsOf, TESTREG
- `data/wod.js` – PROF, MOVELIST, MV/MOVES, MVALIAS/fixMoves, searchMoves, POPULAR
- `data/programs.js` – **PLANS**, PLAN, PSESS; Nachtrag 3.6 muss nach PLANS laufen
- `data/skills.js` – SKGRP, LOADP, SKSWAP, SKCHECK, **SKILLS**, **BESTS**, SKORDER, HSMINI, SKLATER, SKPAIRWK, **SKEX**, **SKEX2** (→ EX). Neue Bausteine einer Einheit immer hinten anfügen, `skills.log` speichert nach Nummer. Reihenfolge im Ablauf über `ord`
- `data/skillfigs.js` – Figuren aller `sk_`-Übungen und `ohchk`
- `data/extra.js` – Zusatzblöcke: **XBLK**, XORDER, XJUMP, XSWAP, **XL** (Dosis und Text je Stufe), XSIDE, XALT, **XEX** (→ EX, LV)
- `data/extrafigs.js` – Figuren der Zusatzübungen
- `data/changelog.js` – **CHANGELOG**, APPVER
- `js/routine.js` – levelOf, **buildRoutine**, buildWod, **buildDaily**, Schwerpunkte (focusRegs), Wochenminuten, Check-in (bodyMap, checkCard), **heroPick**, Tagesplan (**dayPlan**, dayNow, dayPlanCard), Zuhause/Box, RDL (buildStrength, rdlPreHtml, rdlAskHtml)
- `js/selftest.js` – scoreOf, pctOf, testView, testStep, regionHistoryCard
- `js/progress.js` – **streakInfo**, Wochenziel, **BADGES**, Lob (celebrateHtml), Streak-Pause, Gewohnheit Morgen (**habitDays**, habitCard)
- `js/programs.js` – progSession, planCard, progView, plansView
- `js/training.js` – Trainingstage (**trainPhase**), **todaySkill** mit Tausch, Check, **skillProg**/startSkill, 5 Min. Handstand, skillFinHtml, **nowBtn**, skAsk, **trainView** (pathView, ohView, **bestsCard**, checkView, allSkillsView), Paarwechsel, trainDaysCard
- `js/extra.js` – **xToday** (Wechsel und Tausch), **extraProg**/startExtra, extraFinHtml, **extraView**, mergeExtra
- `js/history.js` – ab 5.13: **hist** (histSet, mergeHist), Tageswechsel (**dayFresh**), Härte (rpeBox), Toe Touch (ttHtml), Wiedereinstieg (**backInfo**, backCard), **effectCard** (judge, monthHtml, planDone)
- `js/views.js` – topnav, subnav, **mobView**, todayView, **wodCard**, exView, **settingsView**, Einführung, painView, „Was ist neu“, **render**
- `js/backup.js` – **backupObj**, **mergeBackup**, backupCard
- `js/guide.js` – Fortsetzen, Sprachansage, Töne (TONES, **tone**), geführter Ablauf (**startGuide**, enter, **onTick**, **renderGuide**), Bildschirm anlassen
- `js/nav.js` – Zurück-Taste: navSync (nach jedem render, openGuide, closeGuide), popstate, ab 5.13.1 Wächter unter „Heute“ (nur installierte App) und kbOpen (Tastatur)
- `js/events.js` – alle `data-act`-Knöpfe, Eingaben, Start
- `js/pwa.js` – appIdle, swApply, Registrierung von `sw.js`, dauerhafter Speicher, Nachladen von NoSleep

## 9. Bekannte Eigenheiten
- Lange Playwright-Läufe: Seite alle ~50 Aktionen neu öffnen (Speicher), das macht der Klicktest schon.
- Headless-Chromium lehnt `persist()` ab, im Test steht dort deshalb „Aus“.

## 10. Trainingskontext (warum die App so ist, wie sie ist)
- **Ziele:** allgemeine Fitness, Langlebigkeit, drei Skills: Handstand Walk, Muscle-Up, Pistol Squat. Außerdem soll die Lücke zwischen Überkopf-Stabilität und absoluter Kraft schrumpfen. Mehrjährige CrossFit-Erfahrung, die meisten WODs Rx.
- **Diagnose:** Die **hintere Kette** (posterior chain) ist der gemeinsame Begrenzer für Overhead Squat, Snatch, T2B, Handstand Walk, Muscle-Up und Pistol. Overhead- und Front-Squat-Verhältnis sowie die olympischen Lifts liegen deutlich unter den Zielwerten. In GOWOD blieb der Wert für die hintere Kette trotz täglicher Nutzung niedrig, Sprunggelenk war kein Problem. Folgerung: tägliches Allgemein-Mobility reicht nicht, gezielte Zusatzarbeit ist nötig. Das ist der Grund für Schwerpunkte, feste Haltezeiten und den RDL.
- **Nutzung:** Mo–Fr jeden Morgen und nach jedem Workout (Cool-down 10–15 Min.), vor ungefähr jedem zweiten Workout (Warm-up). Morgens und am Wochenende zuhause ohne Geräte. 2× pro Woche RDL in der Box. Das RDL-Einstiegsgewicht „etwa ein Viertel des Deadlift-Maximums“ ist eine vorsichtige Schätzung.
- **Haltung:** Einfach und nachhaltig schlägt umfassend, wenn die Arbeitsbelastung hoch ist („ohne viel nachzudenken“). Routinen müssen im Alltag überleben. Dranbleiben ist die größte Lücke zwischen Diagnose und Verbesserung.
- **Wissenschaftliche Grundlagen** (Details im `CHANGELOG.md`): Ingram u. a. 2025 (kein Zusatznutzen über 10 Min. Dehnen pro Muskelgruppe und Woche), Konrad u. a. 2022 (Rollen nur für Oberschenkel, nicht Wade), Studie PMC11212372 (Straight-Leg Deadlift und Jefferson Curl), Carlisle u. a. 2021 (Wahlmöglichkeit und Dranbleiben).

## 11. Weitere Dateien
- `klicktest.py`, `pwatest.py`, `ablauftest.js`, `vergleichstest.js` – Tests (Abschnitt 6)
- `SAMMELLISTE.md` – Beobachtungen des Nutzers für die nächste Version, Prüfliste fürs Pixel
- `IDEEN.md` – offene und gestrichene größere Ideen mit Studien. Gebaute Ideen dort entfernen, Quellen in den `CHANGELOG.md` übernehmen
- `CHANGELOG.md` – Entscheidungen, Gründe, Quellen und Tests je Version (bei „warum ist das so?“ dort nachsehen), vor 5.0 als Kurzfassung

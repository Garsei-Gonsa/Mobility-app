# Mobility Routine – Projektkontext für Claude Code

**Stand: Version 5.0 (19. Dez. 2026).** Diese Datei wird bei jeder neuen Version mit aktualisiert (Versionsnummer, Kurzstand, Code-Karte). Das Repository ist öffentlich: keine persönlichen Daten hier eintragen (siehe Regel 9).

## 1. Was, wer, wo
- Persönliche Mobility-App, Ersatz für **GOWOD** (zu teuer). Der Nutzer trainiert 3× pro Woche CrossFit (Mo/Mi/Fr). Sprache Deutsch, Anrede mit „du“. Er spricht oft per Sprache ein, Transkriptionsfehler sind möglich (z. B. „Jeffrey“ statt „jedes“).
- Gerät: **Google Pixel 10 Pro**, App als **installierte PWA in Firefox**. Veröffentlicht über **GitHub Pages** aus `main`, `/ (root)`, unter `/mobility-app/`. Deshalb sind alle Pfade relativ.
- Bis 4.3 lief die App als claude.ai-Artifact. Seit 5.0 nutzt der Nutzer nur noch die PWA und hat dort frisch angefangen (keine Daten aus dem Artifact übernommen).
- **Nächstes Ziel:** die App über Mobility hinaus zum Trainingsbegleiter für CrossFit ausbauen (neue Skills, KI, Garmin-Daten). Noch nichts entschieden, siehe Abschnitt 4.

## 2. Arbeitsregeln (immer einhalten)
1. **Vor dem Bauen Fragen stellen.** Bei jeder neuen Funktion, größeren Änderung oder Unsicherheit erst Rückfragen (gebündelt, mit Empfehlung und Begründung), dann ein kurzer Plan, dann Umsetzung nach Okay. Keine eigenmächtigen Entscheidungen, besonders bei Plattform, Hosting und Architektur.
2. **Jede Änderung an der App bekommt eine neue Versionsnummer** und einen Changelog an zwei Stellen:
   - in der App: neuer Eintrag ganz oben in `var CHANGELOG` (2 bis 5 kurze Punkte, nur was der Nutzer merkt). `APPVER` wird aus dem obersten Eintrag gelesen, die App zeigt danach einmal „Was ist neu“.
   - in `CHANGELOG.md`: ausführlich, mit Gründen, Tests und Quellen.
3. **Gespeicherte Daten dürfen nie verloren gehen.** Schlüssel `mob.*` im `localStorage` nicht umbenennen oder löschen, Speicherformat nur mit Migration ändern. Ältere Sicherungsdateien müssen einlesbar bleiben. Neue Felder auch in `backupObj` und `mergeBackup` aufnehmen (außer reinen Geräte-Einstellungen wie `mob.lastExport`, `mob.persistAsked`).
4. Nach jeder Version die Cache-Version im Service Worker erhöhen (`VERSION` in `sw.js`, gleich wie `APPVER`), sonst bleibt auf dem Handy die alte Fassung. Neue Dateien auch in `FILES` in `sw.js` eintragen.
5. Nach jeder Version diese Datei aktualisieren (Stand, Kurzstand, Code-Karte), dann committen.
6. Neue Übungen oder Tests vorher recherchieren (Technik, Stufen, Normwerte) und Quellen nennen.
7. Zuhause gibt es: Matte, Handtuch, Stuhl/Sofa/Bett, Türrahmen, Treppenstufe, Besenstiel oder Band. **Keine freie Wand, keine Stange, keine Faszienrolle.** In der Box gibt es alles inkl. Stab, Band, Faszienrolle; keine Kettlebell in Mobility-Übungen.
8. Keine Takt-Töne. Ansagen nur für Dauer und „Seite wechseln“, im Modus „Ohne Hinschauen“ mehr.
9. Keine persönlichen Daten (Name, Beruf, Körper- und Kraftwerte) und keine Sicherungsdateien ins Repository.
10. **Entfernt in 4.0, nicht ohne Nachfrage wieder einbauen:** eigene Routinen, Squat-Videos, Favoriten, gesperrte Übungen.
11. Knappe, konkrete Antworten ohne Füllsätze. Annahmen offen nennen. Was nicht auf dem echten Gerät getestet werden konnte, ausdrücklich sagen.

## 3. Was die App heute kann (Kurzstand 5.0)
- **App:** installierbare PWA, läuft komplett offline. Updates kommen im Hintergrund und werden nur übernommen, wenn keine Routine und kein Selbsttest läuft. Dauerhafter Speicher (`navigator.storage.persist()`) wird beim ersten Start angefragt, Status in Einstellungen → Daten.
- **Heute:** eine Empfehlung je nach Lage (nach einem Warm-up immer zuerst der Cool-down; werktags bis 11 Uhr Morgenroutine; Wochenende Ruhetag-Einheit; danach Programm-Einheit, sonst Kurzversion, sonst „Training heute?“ zum WOD, sonst „erledigt“). Unterbrochene Routinen lassen sich am selben Tag fortsetzen.
- **Zwei Schwerpunkte** = die zwei schwächsten Bereiche des letzten Selbsttests (unter Stufe 4, Gleichstand nach CrossFit-Nutzen). Ohne Test offen. In den Einstellungen änderbar bis zum nächsten Test. Feste Haltezeit in Morgenroutine, Cool-down und Ruhetag-Einheit, bis 8 Min. pro Seite und Woche erreicht sind. Dehnminuten zählen pro Seite.
- **Kraft in der Dehnung:** RDL mit Langhantel in der Box, 4 × 8 langsam, Ziel 2-mal pro Woche. Alles andere unter „Mehr“. Check-in „Was ist heute steif?“ über eine Körperkarte (12 Bereiche). Hinweis, wenn der Selbsttest fällig ist (alle 4 Wochen).
- **Routinen** werden täglich neu zusammengestellt (Schwachstellen aus dem Selbsttest, Check-in, Wochenminuten pro Bereich, Abwechslung: Übungen der letzten 3 Tage seltener). Gelenkkreise (CARs), Anspannen in der Endposition (PAILs/RAILs ab Stufe 4), Atem-Abschluss flexibel 1–2 Min.
- **Geführter Ablauf:** Strichfigur, Zeit-Ring, „Als Nächstes“, bewegte Figur bei Bewegungsübungen, Timer nach der Uhr, Rückfrage beim Beenden, 10 Sek. Vorbereitung vor jeder Übung und jedem Seitenwechsel (Ohne Hinschauen: 15 Sek.), Bildschirm bleibt an. Eine Routine zählt nur, wenn alle Übungen bis zum Ende laufen.
- **Workout:** Warm-up oder Cool-down passend zum WOD (118 Bewegungen von crossfit.com plus Laufen, Bike, SkiErg), 5/10/15 Min.
- **Programme:** 20 Programme über 6 Wochen (3 Einheiten pro Woche), Stufe steigt in Woche 3–4 und 5–6.
- **Übungen:** 73 Übungen, jede mit Figur, Anleitung, typischem Fehler, Video-Suche und 5 Stufen. Filter Warm-up/Cool-down/Bereich, Suche.
- **Selbsttest:** 11 Schritte, 13 Bewertungen in 5 Stufen (Thomas-Test liest Hüftbeuger + Oberschenkel vorn, 90/90 liest Hüftrotation + Gesäß). Verlauf als Prozent und Tabelle, Verlauf pro Bereich.
- **Motivation:** Streak (Wochenende unterbricht nicht), Wochenziel, Streak-Schutz (pro erreichtem Wochenziel 1, max. 2), Streak-Pause für Ferien und Krankheit (Heute → Fortschritt), 35 Abzeichen, Lob-Bildschirm nach jeder Routine.
- **Sonstiges:** ein Schalter Zuhause/Box für die ganze App, helles/dunkles Design, Sicherung als Datei/Text, Einführung, Versionshistorie.
- **Auf dem Pixel bestätigt (19. Dez. 2026):** Installation, dauerhafter Speicher (Firefox fragt, danach „Aktiv“), Bildschirm bleibt an, deutsche Sprachansage, Offline-Start.

## 4. Offene Entscheidungen und Ideen
- **Code-Struktur:** Der Nutzer will die Datei aufteilen, **ohne Build-Schritt**. Plan noch nicht freigegeben.
- **Neue Funktionen:** Richtung CrossFit-Trainingsbegleiter: neue Skills freischalten (Ziele: Handstand Walk, Muscle-Up, Pistol Squat), KI einbinden, Fortschritt mit Garmin verfolgen, Weiteres. Noch nichts entschieden: erst fragen, was genau gewünscht ist.
- **Verworfen (19. Dez. 2026), nicht wieder vorschlagen:** nur 4 Reiter / Programme unter „Mehr“, Stufenwahl hinter „Stufe ändern“, Streak/Wochenziel/Schutz bündeln, Programme- und Übungen-Seite kürzen, weniger Abzeichen, Dehnminuten zugeklappt, Routine zählt ab 80 %, Erinnerungen (Sicherung, täglich).
- Erledigt in 5.0: PWA statt APK, Hosting GitHub Pages, dauerhafter Speicher, Schriften und NoSleep lokal, `claude.use` entfernt.

## 5. Technik (PWA)
- `index.html`: die App (CSS Zeilen 1–414 inkl. `@font-face`, Skript ab 415). Kein Build, keine Abhängigkeiten aus dem Internet.
- `sw.js`: Service Worker. Legt alle Dateien aus `FILES` in den Speicher `mobility-<VERSION>`, liefert immer zuerst aus dem Speicher. Kein automatisches `skipWaiting`: Die Seite schickt `"skipWaiting"`, wenn `appIdle()` stimmt (keine Routine offen, kein angefangener Selbsttest, kein eingetippter Sicherungstext). Das prüft sie beim Öffnen und bei Rückkehr aus dem Hintergrund, danach lädt sie einmal neu.
- `manifest.webmanifest` (`standalone`, Leiste #1F4E79, Start #F2F4F3), `icons/` (weißes M auf #1F4E79, auch maskable), `fonts/` (Barlow, Barlow Condensed, OFL), `vendor/NoSleep.min.js` (0.12.0, MIT), `.nojekyll`.
- Ansagen über `speechSynthesis` (de-DE), Sicherung als Blob-Download, Bildschirm anlassen über `navigator.wakeLock` mit NoSleep als Rückfall.
- GitHub Pages liefert Dateien mit 10 Minuten Cache aus. Eine neue Version kommt meist beim zweiten Öffnen an.

## 6. So arbeitest du im Repo (Tokens sparen)
1. **`index.html` nie ganz lesen.** Mit der Code-Karte unten gezielt Zeilen lesen (`sed -n 'von,bisp' index.html` oder Read mit offset/limit), mit `grep -n` suchen. Abschnitte: `grep -n "^/\* -----" index.html`, Funktionen: `grep -n "^function name" index.html`.
2. Alle Knöpfe laufen über `data-act` im Abschnitt „Events“.
3. Änderungen mit dem Edit-Werkzeug oder Python-Ersetzungen. Danach Syntax prüfen: letzten `<script>`-Block herausziehen und `node --check`, ebenso `node --check sw.js`.
4. Testen vor jedem Abschluss:
   - Klicktest: `python3 klicktest.py index.html`, braucht Playwright mit Chromium (`pip install playwright --break-system-packages`), etwa 5 bis 8 Minuten. Erwartet wird `errors: []`. „NO CHANGE“ bei bereits gewählten Knöpfen, Kreisen in zugeklappten Bereichen, `pzadd` und `persist` ist normal.
   - PWA-Test: `python3 pwatest.py`, etwa 1 Minute. Prüft Offline-Start, Update ohne Unterbrechung einer Routine, Datenübernahme aus der letzten Version ohne Service Worker und das Einlesen einer Sicherung. Erwartet wird „ALLE TESTS OK“.
   - Für Uhrzeiten `page.clock.install(time=...)`. In Testdaten `mob.ver` auf `APPVER` setzen, sonst verdeckt das „Was ist neu“-Fenster die Knöpfe.
5. Nach jeder Version: `var CHANGELOG`, `CHANGELOG.md`, `VERSION` in `sw.js`, diese Datei. Dann committen.

## 7. Datenmodell
- Alles im Browser (`localStorage`), Schlüssel `mob.*`: done (erledigte Routinen pro Tag, z. B. `{"2026-12-14":{"A":true}}`), tests, lvl (eigene Stufen), check, prog, progHist, wod, place, goal, theme, voice, eyes, stats, badges, log (Dehnsekunden, ab 4.2 pro Seite), ver (gesehene Version), lv5 (Migration erledigt), focusMan (Schwerpunkte von Hand, `{test:id, regs:[..]}`, nur gültig, solange dieser Test der letzte ist; `focus` aus 4.2 wird ignoriert), pause (Streak-Pausen als `[{from,to}]`), resume (unterbrochene Routine, nur am selben Tag gültig), sub (gewählte Unterreiter), intro, lastExport, persistAsked (ab 5.0, ob persist schon einmal angefragt wurde).
- Sicherung (`backupObj`): `{app:"mobility-routine", v:2, created, data:{done, tests, lvl, goal, voice, theme, badges, log, prog, progHist, eyes, pause, focusMan}}`.
- Routinen-Kürzel in `done`: A Morgenroutine, K Kurzversion, R Ruhetag, W Warm-up, C Cool-down (bis 4.1 ebenfalls W), P Programm-Einheit, S Kraft in der Dehnung. Im Code läuft der Cool-down als `PROGS.W` mit `wod.mode==="c"`, gespeichert wird `g.key`.
- `wod.mins` = Dauer getrennt für w und c, gelesen über `wodMin()`.
- Schritte einer Übung: `{l, s}`, optional `rest` (Pause davor in Sek.) und `set` (Satznummer).
- **Stufen:** intern 0–4, angezeigt als Stufe 1–5 (`LVN`). Teststufen ebenfalls 0–4 (`RAMP`), Prozent = Summe / (4 × Anzahl).
- **Bereiche (`REG`, 12):** post, lback, glute, add, hipflex, quad, hiprot, ankle, tspine, neck, shoulder, wrist.
- **Eine Übung** besteht aus: `EX[id]` (name, area, cue, side, start, how, feel, mistake, easier, q), `META[id]` (m: w/c/b für Warm-up/Cool-down/beides, r: Gewicht pro Bereich, optional cap), `LV[id]` (5 Texte), `FIG[id]` (1–2 Figuren), dazu `ORDW`/`ORDC` (Reihenfolge), optional `HOMENOTE`, `EQ` (bar/roll/bb = nicht zuhause), `PAILS`, `HOLD_EXTRA`.
- **Ein Test:** Eintrag in `TESTS` (id, name, area, sides, how, unit, q, lv[5], optional join = Teil-Ablesung eines anderen Tests, part = Überschrift), `TESTREG[id]` = Bereiche. `STEPS` = Tests ohne join.
- WOD-Bewegungen: `MOVELIST` → `MV`, Bereichsgewichte über Profile `PROF`.
- Programme: `PLANS` (id, g, n, d, f = Bereichsgewichte).

## 8. Code-Karte `index.html` (Zeilennummern Stand 5.0; CSS Zeilen 1–414, Skript ab 415)
- 416 Hilfen: esc, dayKey, fmt, mmss, RAMP, scCls
- 429 Figuren: pose, fig, GROUND, WALL, FIG (474), figsHtml
- 517 Daten: EX (518), PROGS (584), TESTS (586), STEPS/stepOf/subsOf (601)
- 606–909 weitere Übungen (EX-Ergänzungen), FLOOR (774)
- 910 LV (alle Stufentexte), 984 LVN
- 986 Speicher, migrateTests (993)
- 999 Workout-Logik: REG (1000), META (1002), ORDW/ORDC/ORDM (1039), TESTREG (1042), PROF (1047), MOVELIST (1076), MV (1114), searchMoves, weakness (1151), autoLevel/levelOf (1171), **buildRoutine (1173, mit Schwerpunkt-Block)**, wodMin (1262), buildWod, buildDaily (1269), lvlRow
- 1282 Test-Logik: isRated, scoreOf, pctOf, isDone
- 1290 Streak/Wochenziel/Abzeichen: pauses/pausedOn (1298), streakInfo (1301), weekDays, BADGES (1350), motivationCard, testDueCard
- 1400 Diagramme: lineChart, heatTable
- 1432 Selbsttest-Ansicht: ratingButtons, testView (1440)
- 1488 Ansichten: toast (1495), subnav, itemList, streakLine, todayView (1518), wodView (1544), exCard (1584), exView, tfig (1613), testStep (1626), settingsView (1658)
- 1682 Sicherung: backupObj (1684), doDownload (1690), mergeBackup (1710), backupCard (1733)
- 1745 Wochenminuten und **Schwerpunkte (1747: FOCUS_T, FOCUS_ORD, focusAuto, focusRegs, focusCard)**, HOLD_EXTRA, logStep, weekSecs, regTarget, minutesCard (1786)
- 1797 Verlauf pro Bereich
- 1823 Aktive Mobility: CARS (1897), PAILS (1899)
- 1927 Check-in: todayCheck/setCheck, BODYZ (1930), nearestZone, bodyMap, checkCard
- 1957 Heute-Logik: MORNING_END, progDue, **heroPick (1963)**, infoHero, moreList, bigCard
- 2006 Programme: PLANS (2008), progSession, progView
- 2100 Einführung (INTRO)
- 2109 Versionshistorie: **CHANGELOG (2110)**, APPVER (2198), renderWhatsNew (2208)
- 2223 Zuhause: EQ, HOMENOTE, placeOf, placeChip
- 2276 Übungen aus 3.2, 2419 Bereiche/Übungen/Test-Figuren aus 3.6 (TFIG2 2536)
- 2543 Lob/Abzeichen-Erweiterung: praiseFor (2582), celebrateHtml
- 2619 Neu in 4.2: EX.rdl, Bewegungsfiguren, buildStrength (2675), pauseCard (2683), saveResume/resumeCard (2711), resumeGuide
- 2726 render (2727), 2742 Sprachansage (canSpeak, say, sayStop), 2777 geführter Ablauf (startGuide 2783, openGuide, enter, onTick 2812, tickOne, ringHtml, renderGuide 2871)
- 2924 Bildschirm anlassen (wakeOn 2944), 2967 Events (alle Knöpfe über `data-act`)
- 3085 Offline und Updates (appIdle, swApply, Registrierung von `sw.js`), 3111 Dauerhafter Speicher (persistCard, persistAsk), 3144 Nachladen von NoSleep

## 9. Bekannte Eigenheiten
- Unten im Ablauf ist Platz frei gelassen, weil der Ton-Knopf der Artifact-Ansicht sonst einen Knopf verdeckt. In der PWA könnte das entfallen, aber erst fragen.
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
- `index.html` – App-Code
- `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`, `vendor/`, `.nojekyll` – PWA (siehe Abschnitt 5)
- `klicktest.py` – automatischer Klicktest, `pwatest.py` – PWA-Test (beide Playwright)
- `CHANGELOG.md` – ausführlicher Changelog mit allen Entscheidungen und Begründungen (bei „warum ist das so?“ dort nachsehen)

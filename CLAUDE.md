# Mobility Routine

Persönliche Mobility-App (Ersatz für GOWOD), genutzt auf einem Pixel 10 Pro als installierte PWA in Firefox, veröffentlicht über GitHub Pages unter `/mobility-app/` (darum alle Pfade relativ). Die App selbst steckt in `index.html` (ca. 3.200 Zeilen, HTML + CSS + JavaScript, kein Build-Schritt). Dazu kommen `sw.js` (Service Worker, offline), `manifest.webmanifest`, `icons/`, `fonts/` und `vendor/NoSleep.min.js`. Nichts wird aus dem Internet nachgeladen. Oberfläche und Antworten auf Deutsch, Ansprache mit „du“.

## Arbeitsregeln (immer einhalten)
1. **Vor dem Bauen Fragen stellen.** Bei jeder neuen Funktion, größeren Änderung oder Unklarheit erst fragen, dann umsetzen.
2. **Jede Änderung bekommt eine neue Versionsnummer** und einen Changelog an zwei Stellen:
   - in der App: neuer Eintrag ganz oben in `var CHANGELOG` (2 bis 5 kurze Punkte, nur was der Nutzer merkt)
   - in `CHANGELOG.md`: ausführlich, mit Gründen, Tests und Quellen
3. **Gespeicherte Daten dürfen nie verloren gehen.** Schlüssel `mob.*` im `localStorage` nicht umbenennen oder löschen. Neue Felder auch in `backupObj` und `mergeBackup` aufnehmen.
4. Nach jeder Version die Cache-Version im Service Worker erhöhen (`VERSION` in `sw.js`, gleich wie `APPVER`), sonst bleibt auf dem Handy die alte Fassung. Neue Dateien auch in `FILES` in `sw.js` eintragen.
5. Neue Übungen oder Tests vorher recherchieren (Technik, Stufen, Normwerte) und Quellen nennen.
6. Zuhause gibt es: Matte, Handtuch, Stuhl/Sofa/Bett, Türrahmen, Treppenstufe, Besenstiel oder Band. Keine freie Wand, keine Stange, keine Faszienrolle. In der Box gibt es alles; keine Kettlebell in Mobility-Übungen.
7. Keine Takt-Töne. Ansagen nur für Dauer und „Seite wechseln“, im Modus „Ohne Hinschauen“ mehr.
8. In 4.0 entfernt und nicht ohne Nachfrage wieder einbauen: eigene Routinen, Squat-Videos, Favoriten, gesperrte Übungen.
9. Keine persönlichen Daten und keine Sicherungsdateien ins Repository.

## Zurechtfinden
- `index.html` nicht komplett lesen. Abschnitte finden: `grep -n "^/\* -----" index.html`, Funktionen: `grep -n "^function name" index.html`.
- Wichtige Stellen: `buildRoutine` (stellt Routinen zusammen), `heroPick` (Empfehlung auf „Heute“), `focusAuto`/`focusRegs` (zwei Schwerpunkte aus dem letzten Selbsttest), `streakInfo`, `startGuide`/`onTick`/`renderGuide` (geführter Ablauf), `backupObj`/`mergeBackup` (Sicherung), `render` (Ansichten).
- Alle Knöpfe laufen über `data-act` im Abschnitt „Events“.

## Datenmodell
- `mob.done`: erledigte Routinen pro Tag, z. B. `{"2026-12-14":{"A":true}}`. Kürzel: A Morgenroutine, K Kurzversion, R Ruhetag, W Warm-up, C Cool-down, P Programm, S Kraft in der Dehnung.
- `mob.tests`: Selbsttests. `mob.log`: Dehnsekunden pro Seite. `mob.lvl`: eigene Stufen. `mob.pause`: Streak-Pausen. `mob.focusMan`: Schwerpunkte von Hand, gültig bis zum nächsten Test. `mob.resume`: unterbrochene Routine, nur am selben Tag gültig. `mob.ver`: zuletzt gesehene Version.
- Stufen intern 0 bis 4, angezeigt als 1 bis 5.
- 12 Bereiche in `REG`: post, lback, glute, add, hipflex, quad, hiprot, ankle, tspine, neck, shoulder, wrist.
- Eine Übung besteht aus `EX`, `META`, `LV` (5 Stufentexte) und `FIG` (Strichfiguren), dazu `ORDW`/`ORDC` für die Reihenfolge und `EQ`, wenn sie zuhause nicht geht.

## Testen
- Syntax: letzten `<script>`-Block herausziehen und `node --check` ausführen.
- Klicktest: `python3 klicktest.py index.html`, braucht Playwright mit Chromium und etwa 5 bis 8 Minuten. Erwartet wird `errors: []`. „NO CHANGE“ bei bereits gewählten Knöpfen ist normal.
- PWA-Test: `python3 pwatest.py`, etwa 1 Minute. Prüft Offline-Start, Update ohne Unterbrechung einer Routine, Datenübernahme aus der letzten Version ohne Service Worker und das Einlesen einer Sicherung. Erwartet wird „ALLE TESTS OK“.
- In Testdaten `mob.ver` auf `APPVER` setzen, sonst verdeckt das „Was ist neu“-Fenster die Knöpfe.

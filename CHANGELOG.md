# Changelog

Alle Versionen der Mobility Routine. Die kurze Fassung für die App steht in `var CHANGELOG` in `index.html`. Hier steht die ausführliche, mit Gründen, Tests und Quellen.
Die Einträge bis 4.3 sind aus `var CHANGELOG` übernommen. Ausführlichere Notizen gab es für diese Versionen noch nicht.

## 5.0 · Als App installierbar (19. Dez. 2026)

**In der App**
- Du kannst die App in Firefox auf dem Startbildschirm installieren. Sie startet dann mit eigenem Symbol und ohne Browserleiste.
- Sie läuft komplett offline. Schrift und Bildschirm-Anlassen kommen nicht mehr aus dem Internet.
- Neue Versionen lädt die App im Hintergrund. Aktiv werden sie beim nächsten Öffnen, nie während einer Routine.
- Unter Einstellungen, Daten siehst du, ob dauerhafter Speicher aktiv ist. Dann löscht der Browser deine Daten nicht von selbst.

**Was geändert wurde und warum**
- **Neue Dateien:** `manifest.webmanifest` (Name „Mobility Routine“, Anzeige `standalone`, Farbe der Leiste #1F4E79, Hintergrund beim Start #F2F4F3), `sw.js` (Service Worker), `icons/` (weißes „M“ auf #1F4E79: 192 px, 512 px, 512 px maskable, 32 px Favicon), `fonts/` (Barlow 400/500/600, Barlow Condensed 600/700, je Zeichensatz latin und latin-ext, aus Fontsource 5.3.1), `vendor/NoSleep.min.js` (0.12.0, aus npm), `.nojekyll`, `pwatest.py`.
  - `standalone` statt `fullscreen`: Uhr und Akku bleiben sichtbar, und Firefox auf Android unterstützt es sicher.
  - Das maskable Symbol hat ein kleineres „M“, damit es in der sicheren Zone (Kreis mit 80 % Durchmesser) liegt und Android nichts abschneidet.
- **Offline:** Der Service Worker legt beim Installieren alle 18 Dateien in einen Speicher `mobility-<Version>`. Er liefert immer zuerst aus diesem Speicher. Seitenaufrufe bekommen die gespeicherte `index.html`, auch mit angehängtem `?…`. Fremde Adressen (Video-Links) gehen unverändert ins Netz.
  - Beim Installieren lädt er mit `cache: "reload"`, damit der 10-Minuten-Cache von GitHub Pages keine alte `index.html` in den neuen Speicher bringt.
- **Updates:** Der Browser prüft `sw.js` bei jedem Öffnen, die App zusätzlich, wenn sie aus dem Hintergrund zurückkommt. Eine neue Version installiert sich im Hintergrund und wartet (kein automatisches `skipWaiting`). Übernommen wird sie erst, wenn die App frei ist: keine Routine offen (auch nicht der Erfolgs-Bildschirm), kein angefangener Selbsttest, kein eingetippter Sicherungstext. Das prüft die App beim Öffnen und wenn sie aus dem Hintergrund zurückkommt. Dann lädt die Seite einmal neu und zeigt „Was ist neu“. Der alte Speicher wird gelöscht.
  - Grund: Eine laufende Routine darf nie abbrechen. Ein Neuladen mitten im Selbsttest würde die Eingaben verwerfen.
  - Folge: Nach dem Veröffentlichen kommt eine neue Version meist erst beim zweiten Öffnen an (beim ersten wird sie geladen). GitHub Pages kann bis zu 10 Minuten lang noch die alte `sw.js` ausliefern.
  - Wichtig für jede künftige Version: `VERSION` in `sw.js` muss gleich `APPVER` sein. Sonst merkt der Browser kein Update. `pwatest.py` prüft das.
- **Schriften und NoSleep lokal:** Die Schriften stehen als `@font-face` mit relativen Pfaden im `<style>`. Dank `unicode-range` lädt der Browser nur die Dateien, die er braucht. Das Nachladen von Google Fonts ist entfernt. NoSleep wird wie bisher erst nach dem ersten Anzeigen nachgeladen, jetzt aus `vendor/`.
- **claude.use entfernt:** `claude.use("tts")` und `claude.use("downloads")` sind entfernt, ebenso die Variablen `tts` und `dlNs`.
  - Ansagen laufen nur noch über die Web Speech API (`speechSynthesis`, Sprache `de-DE`). Das war schon der Ersatz im Code, er ist unverändert.
  - Sicherung als Datei läuft nur noch über einen Blob-Download (`<a download>`). Auch das war schon der Ersatz.
- **Dauerhafter Speicher:** Beim ersten Start fragt die App einmal `navigator.storage.persist()` an. Danach nur noch über den Knopf „Dauerhaft speichern anfordern“ in den Einstellungen unter Daten. Die Karte zeigt „Aktiv“, „Aus“ oder „Nicht verfügbar“.
  - Neuer Schlüssel `mob.persistAsked`, damit die automatische Anfrage nur einmal kommt. Er gilt nur für das Gerät und gehört deshalb nicht in die Sicherung (wie `mob.lastExport`).
- **Pfade:** alle relativ (`sw.js`, `manifest.webmanifest`, `fonts/…`, `icons/…`, `vendor/…`, `start_url` und `scope` = `./`). So läuft die App unter `/mobility-app/`.
- **Unverändert:** alle `mob.*`-Schlüssel, `backupObj` und `mergeBackup` (Sicherung weiter `app: "mobility-routine"`, `v: 2`, dieselben 13 Felder), Aussehen und Funktionen.

**Tests**
- Syntax: `node --check` für das Skript in `index.html` und für `sw.js`. Ohne Fehler.
- Klicktest: `python3 klicktest.py index.html`, 1138 Knöpfe, `errors: []`. Die 25 „NO CHANGE“ sind bereits gewählte Knöpfe, Fenster außerhalb der Ansicht und der neue Knopf „Dauerhaft speichern anfordern“ (Chromium lehnt ohne Installation ab, der Zustand bleibt „Aus“).
- `python3 pwatest.py` (neu): Chromium 158, App unter `http://localhost/mobility-app/`. Der Server schickt wie GitHub Pages einen 10-Minuten-Cache mit. Ergebnis: „ALLE TESTS OK“. Geprüft wurde:
  - Daten aus 4.3: 4.3 mit erfundenen Daten geladen, dann auf 5.0 umgestellt. Alle `mob.*`-Werte gleich, die Sicherung hat dasselbe Format und denselben Inhalt.
  - Offline-Start über `index.html`, `./` und `./?source=pwa`. Schriften und NoSleep wurden geladen, eine Routine startet.
  - Keine einzige Anfrage an einen fremden Server.
  - Update 5.0 → Testversion: Es greift nicht während einer laufenden Übung (der Timer zählt weiter) und nicht mitten im Selbsttest. Danach wird es automatisch übernommen, der alte Speicher ist weg.
  - Update beim nächsten Öffnen, auch danach noch offline. Die Daten sind nach beiden Updates erhalten.
  - Sicherung als Datei gespeichert (Download `Mobility-Sicherung-<Datum>.json`). Die Sicherung aus 4.3 per Datei in die leere App eingelesen, dann noch einmal per Text eingefügt, ohne Doppelungen.
  - Die Karte für den dauerhaften Speicher wird angezeigt. Headless-Chromium lehnt ab und zeigt „Aus“.
- Nicht getestet (kein Gerät, kein Firefox in der Testumgebung): Installation und Symbol auf dem Pixel 10 Pro, Verhalten von Firefox für Android (Rückfrage bei `persist()`, Download der Sicherungsdatei, Sprachansagen über die Android-Sprachausgabe, Wake Lock/NoSleep) und GitHub Pages selbst.

**Quellen**
- Web App Manifest: https://developer.mozilla.org/de/docs/Web/Progressive_web_apps/Manifest
- Maskable Icons, sichere Zone: https://web.dev/articles/maskable-icon
- Service-Worker-Lebenszyklus, `skipWaiting`, Update-Prüfung: https://web.dev/articles/service-worker-lifecycle
- `navigator.storage.persist()`: https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist
- Fontsource Barlow / Barlow Condensed (SIL Open Font License 1.1): https://fontsource.org/fonts/barlow
- NoSleep.js 0.12.0 (MIT): https://github.com/richtr/NoSleep.js

## 4.3 · Zwei Schwerpunkte aus dem Selbsttest (17. Dez. 2026)

- Die zwei schwächsten Bereiche aus deinem letzten Selbsttest bekommen feste Zeit in Morgenroutine, Cool-down und Ruhetag-Einheit, bis 8 Min. pro Seite und Woche erreicht sind.
- Jeder neue Selbsttest legt sie neu fest. Bis zum ersten Test bleiben sie offen.
- In den Einstellungen kannst du sie ändern. Das gilt bis zum nächsten Selbsttest.
- Dehnungen für beide Seiten gleichzeitig kommen öfter dran, und Bereiche mit wenig Zeit rücken schneller nach. Die Routinen werden dadurch nicht länger.

## 4.2 · Mehr für die hintere Kette (17. Dez. 2026)

- Schwerpunkt: Morgenroutine und Cool-down enthalten feste Haltezeit für die hintere Kette, bis 10 Min. pro Seite und Woche erreicht sind. Änderbar in den Einstellungen. Dehnminuten zählen jetzt pro Seite.
- Neu: Kraft in der Dehnung. 4 Sätze langsame RDLs in der Box, 2-mal pro Woche, ca. 5 Min.
- Nach dem Warm-up schlägt „Heute“ jetzt den Cool-down vor. Beide haben eine eigene Dauer.
- Unterbrochene Routinen kannst du am selben Tag fortsetzen. Der Timer läuft richtig weiter, wenn das Handy die App kurz anhält.
- Streak-Pause für Ferien und Krankheit, bewegte Figuren im Ablauf und größere Kreise auf der Körperkarte.

## 4.1 · Kürzerer Selbsttest (17. Dez. 2026)

- 13 Bewertungen in 11 Schritten statt 15 Tests: Thomas-Test liest Hüftbeuger und Oberschenkel vorn zugleich ab, der 90/90-Sitz Hüftrotation und Gesäß.
- Couch Stretch, Ferse zum Gesäß, Figur 4 im Sitzen und Wand-Reach als eigene Tests entfallen; der Overhead Squat prüft die Arme über Kopf mit.
- „Was ist heute steif?“ nur noch mit der Körperkarte, ohne die zusätzlichen Auswahlknöpfe.

## 4.0 · Entschlackt (17. Dez. 2026)

- Heute zeigt nur noch eine Empfehlung: morgens die Morgenroutine, danach das, was gerade passt (Programm-Einheit, Kurzversion, WOD oder „erledigt“).
- Alles Weitere findest du unter „Mehr“ auf der Startseite.
- Ein Schalter Zuhause/Box gilt jetzt für die ganze App.
- Entfernt: Eigene Routinen, Squat-Videos, Favoriten und gesperrte Übungen.
- Aufgeräumter Code: kleiner und schneller geladen, ohne sichtbare Änderungen.

## 3.6 · 4 neue Körperbereiche (17. Dez. 2026)

- Neue Bereiche: Unterer Rücken, Gesäß, Oberschenkel vorn und Knie, Nacken – im Check-in, in der Körperkarte, bei den Dehnminuten und in den Workouts.
- 12 neue Übungen, u. a. Knie zur Brust, Becken kippen, Sphinx, Nacken-Seitdehnung, Figur 4 im Sitzen, Hydrant, Fersensitz und Reverse Nordic.
- 4 neue Selbsttests: Seitneigung im Stand, Nackenrotation, Figur 4 im Sitzen, Ferse zum Gesäß.
- 4 neue 6-Wochen-Programme für die neuen Bereiche.
- Im Check-in gewählte Bereiche bekommen jetzt mehr passende Übungen (im Schnitt 2 bis 3).

## 3.5 · Flexible Atemübung (16. Dez. 2026)

- Die Atemübung am Ende dauert zwischen 1 und 2 Minuten, je nachdem, wie viel Zeit in der Routine übrig ist.
- Die Dauer wird in 10-Sekunden-Schritten angepasst, zum Beispiel 1:30 Min.

## 3.4 · Längere Atemübung (16. Dez. 2026)

- Die Atemübung am Ende dauert 2 Minuten, wenn die Routine 10 Minuten oder länger ist (Ruhetag-Einheit, Cool-down ab 10 Min.).
- Beim kurzen Cool-down mit 5 Minuten bleibt es bei 1 Minute.

## 3.3 · 5 Stufen (16. Dez. 2026)

- Jede Übung hat jetzt 5 Stufen statt 3. Deine bisherigen Stufen wurden übernommen (Leicht = Stufe 2, Mittel = 3, Schwer = 4).
- Der Selbsttest bewertet jeden Test in 5 Stufen statt Rot, Gelb, Grün, mit genaueren Kriterien (z. B. Knee-to-Wall in cm).
- Alte Testergebnisse wurden umgerechnet: Rot = Stufe 1, Gelb = Stufe 3, Grün = Stufe 4.
- Die Stufe der Übungen folgt direkt deiner Teststufe im jeweiligen Bereich; Anspannen in der Endposition gibt es ab Stufe 4.

## 3.2 · 15 neue Übungen (16. Dez. 2026)

- Hüfte und Adduktoren: Frosch-Dehnung, Adduktoren-Wippen, Copenhagen Plank, Echse.
- Schulter: Boden-Engel, Bauchlage-Schwimmer, Band-Außenrotation.
- Sprunggelenk und Knie: Schienbein-Heben, Fersen absenken an der Stufe, Knie-über-Zeh Split Squat.
- Rücken und Handgelenke: Jefferson Curl, Offenes Buch, Handballen-Lift-offs; neu mit Faszienrolle (nur Box): Brustwirbelsäule über die Rolle, Oberschenkel vorn ausrollen.
- Mehr Abwechslung: Übungen der letzten 3 Tage werden seltener vorgeschlagen.

## 3.1 · Versionshistorie (16. Dez. 2026)

- Neu: Seite „Was ist neu“ mit allen Versionen, erreichbar über die Einstellungen.
- Nach jedem Update zeigt die App einmal kurz, was sich geändert hat.

## 3.0 · Neues Design (16. Dez. 2026)

- Routine: Strichmännchen immer sichtbar, Zeit-Ring um den Timer, Vorschau auf die nächste Übung, Fortschritt pro Übung.
- Heute: eine Karte „Heute dran“, Streak als Zeile im Kopf, Ort Zuhause/Box als kleiner Umschalter.
- Streak-Schutz: Jedes erreichte Wochenziel bringt einen Schutz (höchstens 2), er rettet einen verpassten Werktag.
- Übungsliste mit Mini-Figuren, Favoriten stehen oben.
- Selbsttest mit Figur zu jedem Test, Stufen mit Balken-Symbol, Einstellungen in Gruppen.

## 2.3 · Lob und Abzeichen (16. Dez. 2026)

- Erfolgs-Bildschirm mit Lob, Konfetti und Statistik nach jeder Routine.
- 20 neue Abzeichen, insgesamt 36.
- 10 Sekunden Vorbereitung auch vor der ersten Übung.
- Knöpfe unten rechts werden nicht mehr vom Ton-Knopf verdeckt.

## 2.2 · Zuhause und Box (12. Dez. 2026)

- Umschalter Zuhause/Box: Zuhause nur Übungen ohne Gym-Ausrüstung und ohne freie Wand.
- Neue Ersatzübungen für Zuhause, etwa Dehnung am Türrahmen.
- 10 Sekunden Pause bei jedem Übungs- und Seitenwechsel, ohne Hinschauen 15 Sekunden.

## 2.1 · Großes Funktions-Update (12. Dez. 2026)

- Morgenroutine, Kurzversion und Ruhetag-Einheit wechseln täglich.
- Check-in „Was ist heute steif?“, eigene Routinen, Favoriten und gesperrte Übungen.
- 16 Programme über 6 Wochen.
- Gelenkkreise, Anspannen in der Endposition und Atem-Abschluss.
- Modus „Ohne Hinschauen“ mit Sprachansagen, Dehnminuten pro Bereich, Einführung beim ersten Start.

## 2.0 · Dranbleiben (Dez. 2026)

- Streak, Wochenziel und Abzeichen.
- Eine Routine zählt nur, wenn alle Übungen bis zum Ende laufen.
- Helles und dunkles Design, Einstellungen-Seite.
- Sicherung als Datei oder Text, schnelleres Laden.

## 1.1 · Workout und Selbsttest (Dez. 2026)

- Warm-up und Cool-down passend zum WOD, Suche über die Übungen von crossfit.com.
- Selbsttest mit 11 Tests für den ganzen Körper.
- 3 Stufen pro Übung und mehr Dehnungen.

## 1.0 · Erste Version (Dez. 2026)

- Geführte Routinen mit Timer und Seitenwechsel-Ansage.
- Übungen mit Beschreibung, Strichfiguren und Video-Link.
- Bildschirm bleibt während der Routine an.

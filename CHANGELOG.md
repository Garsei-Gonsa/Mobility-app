# Mobility Routine – Versionshistorie und Changelog

App: über GitHub Pages unter `/Mobility-app/` (großes M), installiert als PWA in Firefox (ab 5.0). Bis 4.3 lief sie als claude.ai-Artifact.
Diese Datei ist die ausführliche Fassung. In der App steht unter Einstellungen → Über die App → „Was ist neu“ eine Kurzfassung (`var CHANGELOG` in `data/changelog.js`, bis 5.0 in `index.html`).

**Quellenangaben ab 5.4.2:** „Idee 1“ bis „Idee 34“ sind die Nummern aus der Ideensammlung (`IDEEN.md`). Seitenzahlen: bei „Overcoming Gravity“ (Steven Low, 2. Auflage) und „Olympic Weightlifting“ (Greg Everett, 2. Auflage) die gedruckten, bei „Starting Strength“ (Mark Rippetoe, 3. Auflage) und „Complete Calisthenics“ (Ashley Kalym, 2014) die der PDF-Datei. „KOT“ = Knees Over Toes Guy (Ben Patrick). Belege sind eine eigene Einschätzung: **mittel** = Studien passen in etwa zur Frage, haben aber Schwächen, **schwach** = vor allem Erfahrung. „Nur Abstract“ oder „nur Suchzusammenfassung“ = nicht im Volltext gelesen. Für die Ideen 22 bis 34 gilt das für alle Studien außer Kinoshita 2023 und Smith 2017.

Hinweis zu den Daten: Für die Versionen ab 12. Dezember 2026 stammen die Daten aus der Veröffentlichungshistorie der App. Die Versionen 1.0 bis 2.0 wurden nachträglich zusammengefasst; der genaue Tag ist dort nicht mehr bekannt.

---

## 5.16.1 – Ruhetag zählt wieder (2. Jan. 2027)

**In der App**
- Behoben: Die Ruhetag-Einheit zählt auch am Wochenende, wenn alle Übungen gemacht sind.
- „Auslassen“ reagiert in der ersten Sekunde nach dem Start einer Übung nicht.

**Was geändert wurde und warum**
- **Ursache:** Übungen mit Wiederholungen beendet man mit „Fertig“ (`next`). Als erledigt (`g.ok`) galt das nur bei Skill-Einheiten, Zusatzblöcken und 5 Min. Handstand, nicht in normalen Routinen. Dort gibt es Wiederholungen nur am Wochenende: seit 5.9 beim Beinbeuger mit Handtuch, seit 5.13.1 bei der Brücke mit Rauslaufen. Der RDL war nicht betroffen, seine Sätze laufen nach Zeit. Jetzt gilt „Fertig“ überall als erledigt.
- **Doppeltipp:** „Starten“ und „Auslassen“ liegen an derselben Stelle. Ein zweiter Tipp, auch genau beim automatischen Start, übersprang die Übung (`justStarted`).
- **Nicht nachgetragen:** frühere Ruhetag-Einheiten vom Wochenende. Die App hat nicht gespeichert, ob sie vollständig waren.
- **Neuer Test** `ablauftest.js`: spielt jede Routine an vier Wochentagen in allen Stufen, alle Programme, Skill-Einheiten und Zusatzblöcke komplett durch und prüft, ob sie zählen. Die bisherigen Tests hatten das nicht geprüft.
- **Speicher:** unverändert.

**Tests:** Ablauftest: mit 5.16 zwölf Fehler (genau diese beiden Ursachen), mit 5.16.1 keiner. Klicktest `errors: []` in allen vier Teilen, PWA-Test: ALLE TESTS OK. Alles in Chromium, nicht in Firefox auf dem Pixel.

---

## 5.16 – Große Auswahl (2. Jan. 2027)

**In der App**
- 19 neue Übungen, zusammen 105. Bewegungen (auch im Warm-up): Squat to Stand, Hocke mit Drehung, Handkreise am Boden. Gehalten: Trizeps-Dehnung, Welpenstellung, umgekehrter Tisch, Oberschenkel in Seitlage und in Bauchlage, Happy Baby, Knie zur Gegenschulter, Schmetterling im Liegen, seitlicher Ausfallschritt, Hüftbeuger im Stand, Wade an der Stufe mit gestrecktem Knie, Nacken schräg nach vorn, Hals seitlich vorn, Kinn zur Brust, Handrücken am Boden, Handflächen zusammen.
- Kniende Hüftbeuger-Dehnung: Die Seitneigung stand ab Stufe 4 schon im Stufentext, jetzt auch in der Ausführung.
- Morgenroutine und Kurzversion: ohne Squat to Stand. Hocke mit Drehung, umgekehrter Tisch, seitlicher Ausfallschritt, Wade an der Stufe und Handrücken am Boden höchstens Stufe 2.
- Ablauf: Der freie Platz verteilt sich wieder gleichmäßig oben und unten.

**Was geändert wurde und warum**
- **Auswahl** (Idee 45, vom Nutzer bestätigt): Der Selbsttest kann jeden der 12 Bereiche zum Schwerpunkt machen. Ziel waren mindestens 5 gehaltene Dehnungen zuhause pro Bereich (Gewicht ab 0,8), bei Nacken und Handgelenk 4 Übungen. Erreicht: alle 5, Schulter 6, Nacken 4, Handgelenk 3 gehaltene und die Handkreise.
- **Gesichtet:** GOWOD (alle 49 öffentlich gezeigten Übungen und die Übungen aus 133 Artikeln, die App selbst nennt über 300), Bend (alle 100 Routinen mit 200 Übungen), Pliability (460 Artikel, daraus die Übungsnamen aus den Überschriften, nicht jede Beschreibung), dazu acht Artikel zu Pliability-Routinen bei Coach und Fit&Well. Nicht gesichtet: Inhalte hinter Anmeldung, GMB (Seite lehnt automatische Abrufe ab), The Ready State und StretchIt (keine öffentliche Übungsliste gefunden).
- **Squat to Stand morgens weggelassen** (Entscheidung des Nutzers): beugt den Rücken wiederholt stark, siehe die Studien bei 5.15.
- **Stufen:** eigene Einschätzung, vom Nutzer bestätigt.
- **Studien (nur Abstracts):**
  - Nacken: [Levator-Dehnung 2017](https://pubmed.ncbi.nlm.nih.gov/28578252/) (24 Studierende: im Sitzen wirksamer als im Vierfüßlerstand oder in Bauchlage). Dagegen [Studie 2022](https://pubmed.ncbi.nlm.nih.gov/35859360/) (48 ältere Frauen, 12 Wochen: Schulter beweglicher, Nacken nicht).
  - Hüftbeuger: [Dosis 2021](https://pubmed.ncbi.nlm.nih.gov/31232167/) (26 Männer: schon 1 Min. senkt die Steifigkeit, 5 × 1 Min. mehr).
  - Oberschenkel vorn: [Messung 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12935568/) (Hüfte gestreckt und Knie gebeugt spannt alle Abschnitte). Spricht dafür, in Seit- und Bauchlage die Hüfte gestreckt zu halten.
  - Handgelenk: [Studie 2025](https://pubmed.ncbi.nlm.nih.gov/40015283/) (ältere Frauen: 30 Sek. machen sofort beweglicher, ohne Verlust an Griffkraft).
  - Squat to Stand: [Pilotstudie 2013](https://pubmed.ncbi.nlm.nih.gov/23412177/) (8 Erwachsene, 4 Wochen täglich 2 × 5 Wiederholungen mit 5 Sek. Halten: Finger-Boden-Abstand im Mittel 22 cm besser, ohne Kontrollgruppe). [Sofortwirkung 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8190268/) (12 Personen, 3 × 20 Sek.: Knie weiter streckbar). [Vergleich 2019](https://pubmed.ncbi.nlm.nih.gov/31136870/) (randomisiert, nur Titel lesbar: gleich gut wie aktives Kniestrecken).
  - Trizeps-Dehnung: keine Studie zur Wirkung auf die Beweglichkeit über Kopf gefunden.
  - Welpenstellung: keine Studie zu genau dieser Übung. [Messung 2021](https://pubmed.ncbi.nlm.nih.gov/33618168/) (14 Männer: Latissimus mit Arm oben am stärksten gedehnt, wenn der Oberkörper zur Gegenseite dreht, unterer Teil auch bei Seitneigung). Spricht für eine Variante mit Händen zur Seite und stützt die Seitneigung im Ausfallschritt. [Übersicht Yoga 2024](https://pubmed.ncbi.nlm.nih.gov/39593648/) (8 Studien: zur Schulter nur wenig Belege).
  - Schulter nach hinten: [Studie 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10235143/) (38 Personen, 7 Wochen, 3 × 15 Min. Brustdehnung pro Woche: Schulter etwa 6 % weiter nach hinten). Geprüft wurden Brustdehnungen, nicht der umgekehrte Tisch.
  - Hocke mit Drehung: keine Studie gefunden.
- **Belege:** Squat to Stand schwach bis mittel, die anderen schwach oder gar nicht. Sie bringen vor allem Auswahl.
- **Abstand im Ablauf:** In 5.15 stand der Hinweis zum Bildschirm als letztes Element im scrollenden Teil, sein fester unterer Abstand hob das Zentrieren auf. Jetzt teilen sich zwei unsichtbare Flächen (`.gs::before`, `.gs::after`) den Platz, egal welches Element zuletzt steht.
- **Speicher:** unverändert.

**Tests:** Klicktest `errors: []` in allen vier Teilen. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.15. Sechs simulierte Wochen mit sechs Schwerpunkt-Paaren und ohne Selbsttest: keine Übung doppelt am selben Tag, keine vom Vortag in der Morgenroutine, Morgengrenzen immer eingehalten, Schwerpunkte über 8 Min. pro Seite und Woche, Cool-down so lang wie in 5.14. Squat to Stand kam im Modell im Warm-up regelmäßig vor, in der Ruhetag-Einheit gar nicht, weil dort gehaltene Dehnungen Vorrang haben. Abstand im Ablauf: alle Übungen in vier Bildschirmgrößen, oben und unten gleich. Alles in Chromium, nicht in Firefox auf dem Pixel.

---

## 5.15 – Mehr Abwechslung (2. Jan. 2027)

**In der App**
- Neun neue gehaltene Dehnungen: Halber Spagat im Knien, Ferse auf dem Stuhl, Beinrückseite am Türrahmen, Drehung im Fersensitz, Strecken über der Handtuchrolle, Knie über die Zehen halten, Wade an der Stufe mit gebeugtem Knie, Vorbeuge im Schneidersitz, Drehsitz am Boden. Zusammen 86 Übungen.
- Die Dehnungen für die Schwerpunkte wechseln. Haltezeit und Ziel (8 Min. pro Seite und Woche) bleiben.
- Spätere Routinen am selben Tag zählen mit, was schon gedehnt ist, und meiden diese Übungen.
- Morgenroutine und Kurzversion: ohne Jefferson Curl und Vorbeuge im Schneidersitz. Inchworm, Halber Spagat, Ferse auf dem Stuhl, Knie über die Zehen und Wade an der Stufe höchstens Stufe 2, der Inchworm nie als erste Übung nach den Gelenkkreisen.
- Ablauf: Kopf und Knöpfe stehen fest, nur der Inhalt dazwischen scrollt. „Jetzt starten“ heißt „Starten“.

**Was geändert wurde und warum**
- **Neue Dehnungen** (Idee 44): Auswahl, Technik und Stufen sind vom Nutzer bestätigt, die Stufen eine eigene Einschätzung. Sie laufen auch im Cool-down in der Box, mit eigenen Hinweisen für dort (`BOXNOTE`). Die liegende Drehdehnung zählt beim unteren Rücken jetzt auch als Schwerpunkt-Übung (Gewicht 0,8 statt 0,7).
  - Hintere Kette: [Sullivan 1992](https://pubmed.ncbi.nlm.nih.gov/1470022/) (20 Personen: nur mit nach vorn gekipptem Becken deutlich beweglicher, die Methode war weniger wichtig), [Dosis-Auswertung 2026](https://pubmed.ncbi.nlm.nih.gov/42551249/) (84 Studien), [Übersicht 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10407730/) (27 Studien, langfristig gehalten besser als dynamisch), [Decoster 2004](https://pmc.ncbi.nlm.nih.gov/articles/PMC535525/) (Stehen und Liegen gleich gut). **Belege: mittel.**
  - Sprunggelenk: [Übersicht 2018](https://pubmed.ncbi.nlm.nih.gov/29223884/) (20 Studien, im Mittel etwa 5 Grad mehr). **Belege: mittel**, kein Vergleich der beiden Übungen gefunden.
  - Brustwirbelsäule: [Vergleich 2024](https://pubmed.ncbi.nlm.nih.gov/38902213/) (39 Personen, ohne Gruppe ohne Übung), [Messung 2011](https://pubmed.ncbi.nlm.nih.gov/21335925/) (40 Personen). **Belege: schwach.**
  - Unterer Rücken: [Studie 2026](https://pubmed.ncbi.nlm.nih.gov/42617536/) (22 Männer, ohne Kontrollgruppe), [MRT-Studie 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2223353/) (die Lendenwirbelsäule dreht selbst nur wenig). Zu Schneidersitz und Drehsitz keine Studie zur Beweglichkeit gefunden. **Belege: schwach.**
  - Abwechslung: [Studie 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6934277/) (21 trainierte Männer, Krafttraining: mehr Motivation bei gleichem Kraftzuwachs). Nur auf Dehnen übertragen. **Belege: schwach.** Alle Studien nur Abstract.
- **Morgengrenzen** (`MCAP`, `MOUT`, `dayLevel`): [Adams 1987](https://pubmed.ncbi.nlm.nih.gov/3589804/) (21 Personen und Präparate: Biegebelastung der Bandscheiben morgens deutlich höher), [Snook 1998](https://pubmed.ncbi.nlm.nih.gov/9854759/) (85 Personen mit Rückenschmerzen: weniger Schmerzen ohne Beugen am Morgen), [Tagesverlauf 2010](https://pubmed.ncbi.nlm.nih.gov/20508446/) (direkt nach dem Aufwachen am steifsten). Zu sanftem Dehnen bei Gesunden nichts gefunden, also Vorsicht und kein Beweis. Die stehende Vorbeuge bleibt morgens drin (Entscheidung des Nutzers). Eigene niedrigere Stufen gelten weiter, Ruhetag-Einheit, Warm-up und Cool-down sind nicht betroffen.
- **Abgleich am selben Tag** (`noteDay`, `dayBefore`): Gezählte Routinen merken sich Übungen und Sekunden pro Bereich. Eine erledigte Routine ändert sich nachträglich nicht, für sie gilt nur, was vorher fertig war. Gelenkkreise wechseln ebenfalls, außer im Warm-up und bei heute steifen Bereichen. Der Cool-down füllt seine Zeit weiter auf, obwohl schon Gedehntes den Bedarf senkt.
- **Abwechslung von Tag zu Tag:** zählt jetzt, was wirklich gemacht wurde. Vorher wurden die Vortage nur nachgerechnet und trafen die echten Routinen oft nicht. Dehnungen pro Seite sind in der Auswahl kaum noch im Nachteil (0,85 statt 0,7, bei Schwerpunkten gar nicht mehr).
- **Knöpfe:** Passt der Inhalt nicht auf den Bildschirm, stehen Figur und Ring nebeneinander.
- **Stufen morgens:** Bei begrenzten Übungen zeigen die Stufen-Knöpfe in der Morgenroutine die eigene Stufe, mit Hinweis auf die Grenze.
- **Speicher:** neu ist nur `mob.dayex` (höchstens 4 Tage, nur auf dem Gerät, nicht in der Sicherung).
- **Nicht geändert:** Der Hinweis „Becken nach vorn kippen“ für vorhandene Dehnungen wurde geprüft. Im Grätschsitz steht er schon, in der hängenden Vorbeuge und im Liegen passt er nicht zur Ausführung.

**Tests:** Klicktest `errors: []` in allen vier Teilen. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.14. Sechs simulierte Wochen, alt gegen neu, mit zwei Schwerpunkt-Paaren und ohne Selbsttest: Wiederholungen am selben Tag vorher etwa jede vierte Übung, jetzt keine. In der Morgenroutine keine Übung vom Vortag (vorher etwa jede zehnte). Jede Schwerpunkt-Dehnung kommt etwa halb so oft wie vorher, dafür sind es neun statt vier. Morgengrenzen immer eingehalten, Dauer der Routinen gleich bis etwa 1 Min. länger im Cool-down. Die Minuten für die Schwerpunkte bleiben über dem Ziel von 8, schwanken aber leicht (hintere Kette im Modell 9,8 statt 10,5). Knöpfe: 1224 Zustände aller Übungen in drei Bildschirmgrößen, immer dieselbe Höhe. Auf 412 × 821 und 412 × 870 ist ohne geöffnete Ausführung kein Scrollen nötig, auf 360 × 640 bei einigen Übungen schon. Abschluss, Unterbrechen, Neuladen und Fortsetzen geprüft. Alles in Chromium, nicht in Firefox auf dem Pixel.

---

## 5.14 – Kraft über Kopf (28. Dez. 2026)

**In der App**
- Bestwerte: neue Zeile „Kraft über Kopf“, der Overhead Squat in Prozent des Back Squats, mit Verlauf.
- Heute: Karte „Ruhig wieder einsteigen“ nach 7 Tagen ohne eingetragene CrossFit-Stunde, Skill-Einheit oder RDL. „Verstanden“ blendet sie für diese Pause aus.
- RDL: Hinweis auf einen anderen Tag, wenn im heutigen WOD schon viel für die hintere Kette steht. Starten geht weiter.
- Neue Übung im Warm-up: „Vorbeuge mit Band und Knie-Strecken“ mit fünf Stufen. Lat-Dehnung: Variante mit Stab und gedrehtem Arm.
- OHS/Snatch-Leiter: Stufe 1 mit einem Satz Pass-Throughs in der Hocke, Stufe 2 mit Snatch-Drücken in der Hocke bei guten Testwerten, Stufe 3 mit Mid-Hang Snatch Pull und Tall Snatch.
- Einbeinstand: Hinweis „gern barfuß“.

**Was geändert wurde und warum**
- **Kraft über Kopf** (Idee 38, `ohsGap`): Der CrossFit Level 1 Guide (S. 116) nutzt den Vergleich mit der Kniebeuge: Nähern sich die Werte an, kommt mehr Kraft über Kopf an. Einen Zielwert nennt er nicht, deshalb keine Note. Gerechnet wird nur mit dem Back Squat, nicht mit dem Mittel aus Back und Front Squat (vom Nutzer so bestätigt). **Belege: schwach.**
- **Wiedereinstieg** (Idee 39, `backInfo`, `backCard`): Der Level 1 Guide (S. 151–153) zählt Rückkehrer zu den Gefährdeten für Rhabdomyolyse (selten, aber ernst) und nennt GHD Sit-ups, Jumping Pull-ups und langsames Ablassen. Die 7 Tage hat der Nutzer festgelegt, im Buch steht keine Zahl. Die Karte bleibt bis eine Woche nach der Rückkehr. Morgenroutine und Ruhetag-Einheit zählen nicht. **Belege: schwach.**
- **RDL passend zum WOD** (Idee 40, `HINGE`, `rdlHint`): gilt für Deadlift-Varianten, Good Morning, Kettlebell Swing, GHD-Rückenstrecker, Tire Flip und schwere Sandsack-Übungen. Kommt in dieser Woche noch ein Trainingstag, nennt die App ihn, sonst rät sie zu weniger Gewicht oder Weglassen. Die Auswahl ist eine eigene Einschätzung. Grundlage: Schlegel 2020, S. 675 und 677. **Belege: schwach.**
- **Vorbeuge mit Band** (Idee 41, `bandhinge`): nur im Warm-up in der Box (`META.wo`). Starrett S. 1027–1034, [Guillot 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6370967) (23 Rugbyspieler, 5 Wochen Bandübungen), [Metaanalyse 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11801537) zu verwandten Techniken (13 Studien, verkürzte Beinrückseite). Beide nur Abstract. Ob das Band selbst etwas bringt, ist offen. **Belege: schwach bis mittel.**
- **Lat-Dehnung** (Idee 42): Starrett S. 754–757, keine passende Studie gefunden. Deshalb nur ein Zusatz, keine neue Übung. **Belege: schwach.**
- **Zug-Übungen in Stufe 3** (Idee 6): Everett S. 86–93. Der Nutzer wollte sie zusätzlich zum Hang Power Snatch, die Einheit dauert damit etwa 22 Min. Laut Everett bleiben die Arme beim Strecken locker, die Schultern werden nicht bewusst hochgezogen. Keine Studie zum Snatch gefunden. **Belege: schwach.**
- **Snatch-Drücken in der Hocke** (Idee 9): Everett S. 366. Ersetzt das Snatch-Grip-Press nur, wenn Schulter und Brustwirbelsäule im letzten Selbsttest mindestens Stufe 4 haben. Mit Stab. [Afonso u. a. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8067745/) stützt nur das Prinzip (Kraft über den vollen Weg macht beweglicher). **Belege: mittel für das Prinzip, keine Studie zur Übung.**
- **Pass-Throughs in der Hocke:** Level 1 Guide S. 112–114, als zusätzlicher Satz. **Belege: schwach.**
- **Gern barfuß** (aus Idee 33): [Übersicht 2025](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12609320/). **Belege: schwach.**
- **Technik:** Neue Bausteine stehen in `sess` hinten, die Reihenfolge im Ablauf regelt `ord`. So passen ältere Einträge in `skills.log` weiter. `alt` tauscht eine Übung nach Testwerten (`sessOf`).
- **Speicher:** neu ist nur `mob.back` (weggetippter Hinweis, nur auf dem Gerät, nicht in der Sicherung).
- **Einmalig:** Weil eine Übung dazukam, würfelt die App die Routinen am Tag des Updates neu.

**Tests:** Klicktest `errors: []` in allen vier Teilen. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.13.1. Gezielte Prüfungen: Reihenfolge der Bausteine in Stufe 1 bis 3, Snatch-Drücken mit guten, schwachen und fehlenden Testwerten, Verlauf der Bestwerte, Pausen von 6 und 7 Tagen, Rückkehr und Wegtippen, RDL-Hinweis mitten in der Woche und am Freitag, Band-Übung nur im Warm-up. Alles in Chromium, nicht in Firefox auf dem Pixel.

---

## 5.13.1 – Body Battery am Morgen (26. Dez. 2026)

**In der App**
- Das Feld beim Check-in heißt jetzt „Body Battery am Morgen“ (höchster Wert nach dem Aufwachen).
- „Was wirkt“ vergleicht die Härte der CrossFit-Stunden unter und ab dem eigenen mittleren Wert.
- Zurück-Taste: Bei offener Tastatur schließt sie nur die Tastatur. Auf „Heute“ bleibt die installierte App offen, zum Verlassen dient die Home-Taste.
- Ruhetag-Einheit: „Brücke mit Rauslaufen“ (2 × 6) statt Beinbeuger mit Handtuch.

**Was geändert wurde und warum**
- **Anlass:** Die Garmin-Uhr des Nutzers zeigt keine Trainingsbereitschaft an. Das wurde vor 5.13 nicht geprüft. Die Body Battery hat dieselbe Skala und wird dort angezeigt.
- **Höchstwert am Morgen:** Der Wert sinkt über den Tag. Nur ein fester Zeitpunkt macht die Tage vergleichbar.
- **Grenze:** Die festen 50 trennen am Morgen kaum, weil die Werte dann meist darüber liegen (Annahme). Jetzt gilt der Median der Tage mit bewerteter Stunde, angezeigt ab je drei Stunden auf beiden Seiten.
- **Zurück-Taste** (`js/nav.js`): Auf dem Pixel erschien bei offener Tastatur ein leeres Fenster. Vermutete Ursache: „Heute“ war der unterste Eintrag, ein weiteres Zurück verließ die App, und Firefox zeigte die leere Seite darunter ([Fehlerbericht 1967825](https://bugzilla.mozilla.org/show_bug.cgi?id=1967825), dort um Version 140 als behoben geprüft). Jetzt liegt unter „Heute“ ein Wächter-Eintrag, der zurück in die App führt, nur in der installierten App und nicht im Browser-Tab. Er wirkt erst nach dem ersten Tippen, weil Browser Einträge ohne Nutzeraktion überspringen. Die Tastatur wird an der sichtbaren Höhe erkannt (unter 70 % des Bildschirms bei aktivem Textfeld).
- **Brücke mit Rauslaufen** (`walkout`): Der Boden zuhause ist zu rau für das Handtuch. Gleicher Platz und gleiche Zeit in der Einheit, Start auf Stufe 1. Der Beinbeuger mit Handtuch bleibt unter „Übungen“, gespeicherte Stufen bleiben erhalten. Zum Rauslaufen selbst wurde keine Studie gefunden. Verwandte Brücken lagen bei Leichtathletinnen im mittleren Bereich, der Handtuch-Beinbeuger ist intensiver ([Tsaklis u. a. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4492645), nur Suchzusammenfassung). Stufen und 2 × 6 sind eine eigene Festlegung. **Belege: schwach.**
- **Speicher:** Feld `gr` in `mob.hist` und die Sicherung sind unverändert.

**Tests:** Klicktest `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.13. Gezielte Prüfungen aus 5.13 erneut, dazu Median bei gerader und ungerader Anzahl, gleichen Werten und zu wenigen Tagen. Zurück-Taste mit und ohne Tastatur, auf Unterseiten, im Ablauf, nach dem Neuladen und mit Einträgen aus 5.13, alles nur in Chromium mit nachgestellter Tastatur. Nicht in Firefox auf dem Pixel getestet.

---

## 5.13 – Was wirkt (26. Dez. 2026)

**In der App**
- Neue Karte „Was wirkt“ unter Heute, Fortschritt: Testwerte, Dehnminuten und RDL nebeneinander, dazu die letzten 4 Wochen (Härte, Trainingsbereitschaft, oft steif, oft im WOD, gemacht von geplant).
- WOD und Check-in werden pro Tag gespeichert.
- Nach der CrossFit-Stunde ein Tipp von 1 bis 10, auch noch am nächsten Tag.
- Beim Check-in ein Feld für die Trainingsbereitschaft der Garmin-Uhr.
- Toe Touch in cm: im Selbsttest deutlicher, zwischendurch alle 2 Wochen.

**Was geändert wurde und warum**
- **Anlass:** Der Nutzer will sehen, was wirkt. WOD und Check-in gab es bis 5.12 nur für den aktuellen Tag, nachträglich war nichts auswertbar. Plan mit vier Empfehlungen bestätigt.
- **Neuer Schlüssel `mob.hist`** (`js/history.js`), ein Eintrag pro Tag, alle Felder optional: `mv`, `regs`, `rpe` (0 = nicht da), `gr`, `tt`. In `backupObj` und `mergeBackup` aufgenommen (beim Einlesen gewinnt das Gerät je Tag und Feld, ungültige Werte werden verworfen). Beim ersten Start werden das letzte WOD und der letzte Check-in übernommen. Bestehende Schlüssel sind unverändert.
- **Härte:** auf dem Abschluss des Cool-downs, sonst nach der Stunde in „Dein Tag“ unter dem Startknopf. Für gestern nur, wenn die App da benutzt wurde. Kein Nachtragen danach, weil die Erinnerung ungenau wird.
- **Trainingsbereitschaft:** wird nur gespeichert und angezeigt, ändert kein Training. Ob die App etwas daraus ableiten soll, wird nach etwa 6 Wochen entschieden.
- **Einordnung:** erst ab drei Messpunkten, verglichen über höchstens 120 Tage. Beim Toe Touch gelten Unterschiede unter 2 cm als gleich (eigene Schätzung, keine passende Studie gefunden). „Genug gedehnt“ heißt mindestens 80 % des Wochenziels, Streak-Pausen zählen nicht mit. Die Karte sagt ausdrücklich, dass das kein Beweis ist.
- **„Am ehesten fällt aus“** lässt das Warm-up weg, weil es nur etwa vor jeder zweiten Stunde geplant ist.
- **Tageswechsel** (`dayFresh`): Blieb die App über Nacht im Hintergrund offen, galt das WOD von gestern weiter als WOD von heute. Jetzt erneuert sich die Ansicht, sonst wäre der Verlauf falsch.

**Quellen** (nur als Zusammenfassung aus der Suche bekannt)
- Rückmeldung bei Selbstbeobachtung: etwas mehr Bewegung, d = 0,29 ([Metaanalyse 2023](https://ijbnpa.biomedcentral.com/articles/10.1186/s12966-023-01555-6)).
- Frage zur Härte der Einheit bei funktionellem Training brauchbar ([2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6162408/)). Laut einer Studie von 2025 (24 Personen) prägt das Ende der Stunde den Wert stark.

**Tests:** Klicktest: 1805 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.12. Gezielte Prüfungen: Übernahme aus 5.12, alle Eingaben mit ungültigen Werten, Grenze bei 2 cm, Tageswechsel, Nachtragen, Sicherung hin und zurück samt alter und fehlerhafter Datei, 360 und 412 px Breite. Nicht auf dem Pixel getestet.

---

## 5.12 – Angenehmere Töne (26. Dez. 2026)

**In der App**
- Neue Töne im Ablauf: kleine Klangschale für die letzten drei Sekunden und den Start, große Klangschale am Ende der Routine.
- Signale während einer Übung klingen genauso weich, nur etwas tiefer. Die drei Jubeltöne am Ende fallen weg.
- Jede Übung zeigt, wie es leichter geht: unter Übungen und im Ablauf unter „Ausführung anzeigen“.

**Was geändert wurde und warum**
- **Anlass:** Der Rechteck-Ton aus 5.4.2 (1320 Hz) war laut genug, aber sehr unangenehm. Der Nutzer hat die neuen Töne nach zwei Runden Hörproben auf dem Handy ausgewählt. Plan vorher bestätigt.
- **Töne** (`TONES`, `toneData`, `tone` in `js/guide.js`, ersetzt `beep`): aus Teiltönen gerechnet, keine Tondateien. `tick` (880, 889, 2430 Hz) bei 3, 2, 1. `start` ist derselbe Klang, 1,335-mal so hoch und 2,5-mal so lang. `sig` ist 0,75-mal so hoch, einmal angetippt, für Anspannen in der Endposition und Wechsel innerhalb einer Übung. `end` (587, 593, 1620, 3100 Hz) klingt etwa 2,5 Sek. nach. Sie werden beim ersten Start einmal vorab gerechnet.
- **Lautstärke:** Spitze 0,9. Nach Gehör gewichtet gerechnet etwa 3 bis 4 dB leiser als der alte Ton, aber etwa 14 dB lauter als der weiche Ton vor 5.4.2, der in der Box zu leise war. Weiterhin keine Takt-Töne.
- **Ende:** Die drei Jubeltöne (`cheer`) entfallen, weil sie in die ausklingende Klangschale gepiept hätten. Konfetti und Vibration bleiben. Die Ansage „Geschafft“ kommt 1 Sek. später (`doneSay`), damit man sie versteht.
- **Atemton:** unverändert (`breathTone`).
- **„Leichter“** (`EX[id].easier`): Die Texte gab es schon, sie wurden nie angezeigt. Sechs davon nannten nur Rack, Wand oder Bank und passen jetzt auch zuhause (Stuhllehne, Türrahmen, gefaltetes Handtuch) oder sind klarer.
- **Daten:** kein Speicherformat geändert.

**Tests:** Klicktest: 1735 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.11. Gezielte Prüfungen (13): Töne gleich den Hörproben, ganze Morgenroutine durchgelaufen (drei Töne je Zeit-Übung, ein Startton je Schritt, einmal Klangschale am Ende), Signal in der Endposition, Ansage, „Leichter“ bei jeder Übung. Klang und Lautstärke im Ablauf nicht auf dem Pixel getestet.

---

## 5.11 – Hinter den Kulissen (24. Dez. 2026)

**In der App**
- Intern aufgeräumt, für den Nutzer ändert sich nichts.

**Was geändert wurde und warum**
- **Anlass:** zweiter Teil des Aufräumens nach 5.10, nur Code und Doku. Plan vorher bestätigt.
- **Formatierung:** 266 einzelne `style=`-Angaben in den Skripten sind jetzt Klassen, 34 Hilfsklassen am Ende von `css/app.css` (z. B. `mt12` = 12 px Abstand oben). Sie tragen `!important`, weil die Angaben im HTML vorher auch jede andere Regel übersteuert haben. Übrig sind berechnete Werte wie Balkenbreiten und echte Einzelfälle. Die ungenutzte Klasse `mobh` ist weg.
- **Doku:** `CLAUDE.md` gekürzt, zwei seit 5.10 veraltete Stellen berichtigt. `IDEEN.md` enthält nur noch offene und gestrichene Ideen, die Studien der gebauten Ideen stehen jetzt hier bei der jeweiligen Version. Die Versionen vor 5.0 sind auf Entscheidungen, Gründe und Quellen gekürzt.
- **Gefunden, nicht geändert:** Der Text, wie eine Übung leichter geht (`EX[id].easier`), wird nirgends angezeigt. Steht in `SAMMELLISTE.md`.
- **Daten:** kein Speicherformat geändert.

**Tests:** 5.10 und 5.11 verglichen, je 52 Ansichten in 6 Lagen (Morgen, vor der CrossFit-Stunde, Wochenende, jeweils hell und dunkel): Lage, Größe und Formatierung aller Elemente gleich, Bilder pixelgleich. Einzige Ausnahme ist der Startbildschirm der Morgenroutine mit einem Flimmern von 3 × 6 Pixeln in der Figur, das 5.10 gegen sich selbst genauso zeigt. Vergleichstest: Unterschiede nur in Klassen und Formatierung sowie im neuen Versionseintrag, Übungen, Routinen und gespeicherte Daten gleich. Klicktest: 1631 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.10. Nicht auf dem Pixel getestet.

---

## 5.10 – Aufgeräumt (24. Dez. 2026)

**In der App**
- Heute: Vor und nach der CrossFit-Stunde startest du Skill, Warm-up und Cool-down direkt in „Dein Tag“. Die doppelte Karte ist weg.
- Einstellungen: neuer Unterreiter Gewohnheit (Wochenziel, Morgenroutine, Streak-Regeln), Ansagen jetzt unter App.
- Klarere Begriffe, einheitlichere Schriftgrößen, größere Tippflächen.

**Was geändert wurde und warum**
- **Anlass:** Wunsch des Nutzers nach Einheitlichkeit, Eindeutigkeit und Vereinfachung, ohne neue Funktionen. Aufteilung: 5.10 alles Sichtbare, 5.11 später Code und Doku. Plan vorher bestätigt.
- **Heute:** Skill und Warm-up standen vor der Stunde in der Karte „Vor der Stunde“ und gleich darunter noch einmal in „Dein Tag“. Die Karte (`trainHero`) ist entfernt, die Zeile „jetzt“ hat dafür einen Startknopf (`nowBtn`). Braucht der Skill vorher eine Auswahl (Startstufe, Check, Gegengewicht, Jerk-Art, fehlender Bestwert), führt der Knopf zum Skill (`skAsk`). Ohne WOD führt er bei Warm-up und Cool-down zur WOD-Eingabe. Der Tausch-Hinweis steht in der Skill-Zeile, das doppelte Datum ist weg. Ist die Leiter fertig, ist gleich das Warm-up dran. Zu anderen Zeiten bleibt die Empfehlung oben unverändert.
- **Begriffe:** „Training“ hieß Reiter, Stunde und Einstellungen. Jetzt: Training = Reiter, CrossFit-Stunde = Stunde in der Box, „Keine Stunde“ / „Doch Stunde“. „Schwerpunkt“ statt „Fokus“, beim Check-in „Heute steif“, bei Programmen „Bereiche“. Startknöpfe heißen „Starten“, WOD-Suche „Bewegungen“, Selbsttest-Verlauf „Ergebnis“ und „Gespeicherte Tests“, am Ende einer Routine „Schließen“. „HSW“ nur noch in Reitern und der Wochenleiste (`skUnit`).
- **Einstellungen:** vier Unterreiter Training, Gewohnheit (`habit`), App, Daten. Unter Training lagen vorher sieben Karten.
- **Optik:** Textgrößen auf 13, 14, 15, 17, 19, 21, 26 und 30 px zusammengefasst, dazu große Zahlen. Alle Tippflächen mindestens 44 px, Uhrzeit-Feld wie die übrigen Felder, einheitliche Pfeile und Abstände.
- **Daten:** kein Speicherformat geändert.

**Tests:** Klicktest: 1630 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.9. Gezielte Prüfungen (38): Startknopf je Lage und Skill-Stufe, Tausch, Uhrzeiten, Keine Stunde / Doch Stunde, zusätzliche Stunde, Unterreiter Gewohnheit. Alle Hauptansichten auf Schriftgröße und Tippflächen gemessen, dazu Breite 360 px und dunkles Design. Nicht auf dem Pixel getestet.

---

## 5.9 – Hintere Kette und Hüftkontrolle (24. Dez. 2026)

**In der App**
- Ruhetag-Einheit: neu mit Beinbeuger mit Handtuch, 2 × 8 mit 1 Min. Pause, einmal pro Wochenende. Start auf Stufe 1, die Einheit bleibt bei etwa 15 Min.
- Zusatzblock C: Stufe 4 und 5 des Einbeinstands sind jetzt Standwaage (2 × 10 Sek.) und Hip Airplane (5 Drehungen), beide mit den Fingerspitzen am Rig. Stufe 1 bis 3 sind gleich geblieben.

**Was geändert wurde und warum**
- **Anlass:** Ideen 28 und 29 aus `IDEEN.md`. Idee 27 (Step-downs) entfällt, weil Box-Pistol und langsames Absenken fast dasselbe üben. Alles vom Nutzer vorher bestätigt.
- **Beinbeuger** (`slidecurl`, `slideItem`, `slideDay`): Bisher wurde die hintere Kette nur über die Hüfte gekräftigt (RDL), das Beugen im Knie fehlte. Direkt nach den Gelenkkreisen, die Zeit (`SLIDES`, etwa 3 Min.) geht vom Dehnen ab, die Schwerpunkte behalten ihre Haltezeit. Samstags immer, sonntags nur, wenn samstags keine Ruhetag-Einheit gemacht wurde, unter der Woche nicht (Muskelkater vor dem WOD). Zählt nicht als Dehnminuten.
- **Startstufe** (`LVSTART`): Stufe 1 unabhängig vom Selbsttest, weil der Beweglichkeit misst und keine Kraft.
- **Grundlage Beinbeuger:** Knees Over Toes Guy („Ham Curl“, Pappe auf glattem Boden), das Handtuch ist der eigene Ersatz. Die fünf Stufen, 2 × 8 und die Pause sind eine eigene Festlegung. Studien, alle nur Suchzusammenfassungen: [Tsaklis u. a. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4492645) (20 Leichtathletinnen, Muskelmessung) stuft die Übung wie den Nordic als sehr intensiv ein. In einer [Messung an 19 Freizeitsportlern](https://eprints.glos.ac.uk/8862/1/8862-Cronin-%282019%29-High-density-electromyography-activity.pdf) war sie eine von neun Übungen. Langsames Ablassen verlängert die Muskelfasern, Belege begrenzt bis mittel ([Übersicht](https://pmc.ncbi.nlm.nih.gov/articles/PMC7249279/)). Eine Trainingsstudie zu genau dieser Übung wurde nicht gefunden. **Belege: schwach bis mittel.**
- **Standwaage und Hip Airplane** (`x_scale`, `x_airplane`): eigene Figuren und Anleitungen, die Stufe gehört aber weiter zu `x_balance` (`LVOF`), deshalb keine Migration. Wer dort Stufe 4 oder 5 eingestellt hatte, behält die Zahl und bekommt die neue Übung. Grundlage: [Squat University](https://squatuniversity.com/2018/05/06/the-hip-airplane/), dort 10 Sek. Halten, dann 3 bis 5 Drehungen am Stück. Song und Yoo (20 Männer, nur Zusammenfassung): Der seitliche Gesäßmuskel arbeitet mehr als bei einbeiniger Kniebeuge. **Belege: schwach.**

**Quellen und Belege** (aus `IDEEN.md` übernommen, „heute“ meint den Stand vor dieser Version)
- **Hip Airplane** (Idee 28)
  - **Grund:** Der Einbeinstand übt nur ruhiges Stehen. Hier kommt die Kontrolle der Hüfte dazu, die auch der Pistol braucht.
  - **Grundlage:** Squat University ([The Hip Airplane](https://squatuniversity.com/2018/05/06/the-hip-airplane/)). Studien: Bei 20 gesunden Männern arbeitete der seitliche Gesäßmuskel mehr als bei einbeiniger Kniebeuge und Beckensenken ([Song und Yoo](https://citedrive.com/en/discovery/effects-of-modified-hip-airplane-exercise-on-gluteal-muscle-activation-in-healthy-individuals)). Mehr Muskelarbeit ist noch kein Beleg für mehr Stabilität. **Belege: schwach.**
- **Beinbeuger mit Handtuch auf glattem Boden** (Idee 29)
  - **Grund:** RDL und Dehnungen kräftigen die hintere Kette nur über die Hüfte. Das Beugen im Knie fehlt. Den Nordic Hamstring hast du abgewählt, das hier ist leichter dosierbar und braucht keinen Halt für die Füße.
  - **Grundlage:** KOT ([Ham Curl](https://kneesovertoesguy.substack.com/p/updated-atg-ham-curl-nordic-system), [Pappe auf glattem Boden](https://kneesovertoesguy.substack.com/p/atg-every-regression-counts-1f5); das Handtuch ist mein Ersatz dafür). Studien: nicht gesucht. **Belege: schwach.**

**Tests:** PWA-Test: ALLE TESTS OK, mit echtem Update von 5.8. Gezielte Prüfungen (46): Samstag, Sonntag mit und ohne Einheit am Samstag, Werktag, Dauer, Schwerpunkte, Startstufe, Pause, Zählen, Stufen und Karten des Einbeinstands. Klicktest: 1628 Bedienelemente, `errors: []`. Nicht auf dem Pixel getestet.

---

## 5.8 – Jerk-Leiter und Bestwerte (24. Dez. 2026)

**In der App**
- Neuer Skill „Jerk und Überkopf-Stabilität“ in 6 Stufen: Position, Push Press, Power Jerk, Split-Position, Jerk mit Last, Schwer und im WOD. Wählbar unter Training → Alle Skills. Das aktive Paar bleibt, bis der Nutzer wechselt.
- Stufe 5 und 6: vor jeder Einheit Split Jerk oder Push/Power Jerk wählen, gerechnet wird mit dem Bestwert der gewählten Art.
- Jede Jerk-Einheit beginnt mit Schulter-Gelenkkreisen und Außenrotation mit Drücken (Band, 2 × 10).
- Freiwilliger Überkopf-Check im Liegen am Jerk-Pfad, mit passenden Übungen je Ergebnis.
- Bestwerte (PRs) zentral unter Einstellungen → Training: 12 Lifts, jeder neue Wert mit Datum, Verlauf zum Aufklappen, einzelne Einträge löschbar.

**Was geändert wurde und warum**
- **Anlass:** Nächste Leiter und Ideen 25 und 26 aus `IDEEN.md`, dazu der Wunsch nach einer zentralen Stelle für PRs. Stufen, Gewichte und Umfang hat der Nutzer vorher bestätigt.
- **Leiter** (`SKILLS.jerk`): Gruppe „Drücken über Kopf“ wie Handstand Walk, beide laufen deshalb nie gleichzeitig. Dauer 14 bis 25 Min. (geschätzt). Pausen und Aufwärmsätze sind eigene Festlegungen, vor den Arbeitssätzen gibt es eine Pause (`pre`) zum Auflegen.
- **Gewichte:** Push Press 65 % des Push-Press-Bestwerts, Power und Split Jerk zum Lernen 50 %, Stufe 5 75 %, Stufe 6 85 bis 90 %, Zehner-Serie 60 % vom Push/Power-Jerk-Bestwert. Ohne Bestwert steht in Stufe 2 bis 4 „leicht“, bei der Zehner-Serie „mittelschwer“, sonst der Prozentwert.
- **Grundlage:** Everett (S. 157–176, 207–212, 356), Rippetoe (S. 116, 313–315), Soriano u. a. 2019 ([PMC6548056](https://pmc.ncbi.nlm.nih.gov/articles/PMC6548056/)) für die Reihenfolge, [Soriano u. a. 2024](https://eprints.chi.ac.uk/id/eprint/7743/) für das Verhältnis der Lifts, [PMC11433488](https://pmc.ncbi.nlm.nih.gov/articles/PMC11433488/) für die Stabilität im Split. Einschätzung der Belege unten. Die Leiter selbst ist nicht in einer Studie geprüft.
- **Außenrotation mit Drücken** (`sk_erpress`): nach Squat University. Dort einarmig, 10 × 5 Sek. Halten. Hier beide Arme zugleich und 3 Sek., damit das Aufwärmen bei etwa 2 Min. bleibt.
- **Überkopf-Check** (`ohView`, `OHR`): „Supine Lat Stretch Screen“ nach Squat University und Gray Cook. Arme am Boden mit angezogenen Knien: Latissimus eher frei. Erst mit gestreckten Beinen am Boden: Latissimus wahrscheinlich. Sonst zuerst Brustwirbelsäule, dann Latissimus und Brust. Danach gleich noch einmal prüfen. Grober Test, nicht im Selbsttest, damit alte Prozentwerte vergleichbar bleiben.
- **Bestwerte:** `skills.best` bleibt der aktuelle Wert, neu ist `skills.bestLog` mit Verlauf. OHS und Snatch aus älteren Versionen bleiben und stehen nach der ersten Änderung als „ohne Datum“ im Verlauf. Gleicher Tag ersetzt den Eintrag. Leeren entfernt nur den aktuellen Wert. Die App rechnet mit OHS, Snatch, Push Press, Push/Power Jerk und Split Jerk, die anderen sieben sind zum Nachsehen. Der RDL behält sein eigenes Gewicht.
- **Sicherung:** Verlauf und Überkopf-Check werden ohne Dubletten zusammengeführt, ältere Sicherungen bleiben lesbar.

**Quellen und Belege** (aus `IDEEN.md` übernommen, „heute“ meint den Stand vor dieser Version)
- **Jerk-Leiter**
  - Bücher: Everett S. 157–176 (Lernreihenfolge, Split-Position, Jerk Balance), S. 207–212 (Fehler), S. 356 (schwere Stange 3–5 Sek. halten). Rippetoe S. 116 und 313–315 (Push Press ergänzt das strikte Drücken, ersetzt es nicht; Dip nicht auf die Zehen).
  - Reihenfolge: Übersicht von Soriano 2019 ([PMC6548056](https://pmc.ncbi.nlm.nih.gov/articles/PMC6548056/), 13 Studien) empfiehlt Drücken, Push Press, Push Jerk, Split Jerk. Sie stützt sich dabei auf Lehrbücher, **Trainingsstudien über mehrere Wochen gab es keine**, und auch die eigene Suche fand keine. **Schwach.**
  - Lernen von vorn nach hinten: Moore und Quintero 2019 (nur Zusammenfassung), 4 Anfänger aus einem CrossFit-Programm lernten Clean und Snatch genauer, wenn die Teile in der Reihenfolge der Bewegung geübt wurden. Nicht am Jerk geprüft. **Schwach.** Die Leiter folgt dem nur teilweise: Dip und Antrieb kommen zuerst, die Position über Kopf wird aber schon in Stufe 1 geübt.
  - Senkrechter, kontrollierter Dip: Nagao 2026 (nur Zusammenfassung), 13 japanische Nationalheber. Bei Fehlversuchen beugten die Knie schneller, bei gelungenen kam die Stange beim Fangen weiter nach hinten. Passt zu den Büchern, aber nur Elite und nur ein Vergleich. **Schwach bis mittel.**
  - Gewichte: [Soriano 2024](https://eprints.chi.ac.uk/id/eprint/7743/), 18 trainierte Männer, darunter CrossFitter. Bestwerte im Mittel: Push Jerk etwa 7 %, Split Jerk etwa 15 % über Push Press. In einer Studie mit 46 Männern (Soriano 2020, nur Abstract) waren die Abstände bei CrossFittern kleiner als bei Gewichthebern. Taugt als grober Vergleich, wo es fehlt, nicht als Ziel. **Mittel.**
  - Split oder ohne Split: [PMC11433488](https://pmc.ncbi.nlm.nih.gov/articles/PMC11433488/), 32 Elite-Heber. Der Split steht nach vorn und hinten deutlich stabiler als der Jerk in die tiefe Hocke. Kein Vergleich mit dem Power Jerk. **Mittel für den Split bei schweren Gewichten**, nur an Elite gemessen.
  - Belastung: [Lake 2006](https://ojs.ub.uni-konstanz.de/cpa/article/view/275/234), 7 Freizeit-Heber bei 80 %. Der vordere Fuß landet mit etwa dem 3,4-Fachen des Körpergewichts, die Autoren raten bei Unerfahrenen zur Vorsicht. Spricht für die Split-Position erst in Stufe 4. **Schwach.**
  - Schwere Stange über Kopf halten: keine Studie gefunden, nur Everett. **Schwach.**
- **Bewusst weggelassen**
  - **Drücken im Nacken**, obwohl Everett damit beginnt und auch die Übersicht von 2019 es für Einsteiger als leichter zu lernen beschreibt. Rippetoe (S. 314) hält die Schulterposition für ungünstig, und dieselbe Übersicht rät bei eingeschränkter Schulter-Beweglichkeit davon ab. In einer Messung an 8 Bodybuildern ([PMC9354811](https://pmc.ncbi.nlm.nih.gov/articles/PMC9354811/)) arbeitete die mittlere und hintere Schulter mehr, zur Sicherheit sagt das nichts.
  - **Wackelnde Lasten** (Kettlebell am Band, schwingende Scheiben): Keine Studie zeigt mehr Stabilität über Kopf. Beim Drücken arbeitete die vordere Schulter mit der Kettlebell sogar etwas weniger als mit der Kurzhantel ([PMC6033506](https://pmc.ncbi.nlm.nih.gov/articles/PMC6033506/)).
- **Außenrotation mit Drücken über Kopf (External Rotation Press)** (Idee 25)
  - **Grund:** Verbindet die Rotatorenmanschette mit der Position über Kopf, um die es bei der Jerk-Leiter geht. Heute übt die App beides getrennt.
  - **Grundlage:** Squat University ([Scapular Stability 2](https://squatuniversity.com/2016/07/08/the-squat-fix-scapular-stability-pt-2/), [Shoulder Blade](https://squatuniversity.com/2018/10/06/stabilizing-the-shoulder-blade-joint/)). KOT nennt Außenrotation mit 10 % des Körpergewichts × 8 als Ziel ([Shoulder Tests](https://kneesovertoesguy.substack.com/p/atg-4-shoulder-health-tests-and-skills), eigene Zahl). Studien: Ein Aufwärmprogramm mit Außenrotation und Schulterblatt-Kraft senkte Schulterprobleme bei 660 Handballern ([Andersson 2017](https://bjsm.bmj.com/content/bjsports/51/14/1073.full.pdf)), eine andere Studie bei Juniorinnen fand keinen Effekt. In CrossFit ist die Schulter am häufigsten verletzt ([Übersicht](https://pmc.ncbi.nlm.nih.gov/articles/PMC10072928/)). Zur Übung selbst nichts gefunden. **Belege: mittel für das Prinzip, schwach für die Übung.**
- **Überkopf-Check: Was bremst, und was hilft sofort** (Idee 26)
  - **Grund:** Der Selbsttest hat keinen eigenen Test für die Arme über Kopf. Er steckt nur im Overhead Squat, wo auch Sprunggelenk und Hüfte mitspielen.
  - **Grundlage:** Squat University ([Screening](https://squatuniversity.com/2016/07/29/the-squat-fix-screening-overhead-mobility/), [Overhead Mobility](https://squatuniversity.com/2016/08/05/the-squat-fix-overhead-mobility/), [Lat und Brust](https://squatuniversity.com/2018/09/14/improving-lat-pec-flexibility/)). Studien: Für das Sprunggelenk ist der Zusammenhang mit der Tiefe belegt ([2014](https://pubmed.ncbi.nlm.nih.gov/25144599/)), für Schulter und Brustwirbelsäule fand ich keine. Ob „hilft sofort“ auch „hilft auf Dauer“ heißt, ist nicht belegt. **Belege: schwach.**

**Tests:** PWA-Test: ALLE TESTS OK, mit echtem Update von 5.7. Gezielte Prüfungen (48): Übernahme alter Bestwerte, Verlauf, Löschen, Leeren, unsinnige Eingaben, Sicherung doppelt und aus älterer Version, Dauer und Gewichte aller Stufen mit und ohne Bestwert, beide Jerk-Arten, Überkopf-Check, Abschluss der Einheit. Klicktest: 1622 Bedienelemente, `errors: []`. Nicht auf dem Pixel getestet.

---

## 5.7 – Waden und Regeln bei Schmerz (24. Dez. 2026)

**In der App**
- Zusatzblock C: neu mit Wadenheben, einmal mit gestrecktem und einmal mit gebeugtem Knie, oben je 5 Sek. halten. Der Block dauert dadurch etwa 8 Min.
- Neue Seite „Wenn etwas zwickt“: wie viel Schmerz in Ordnung ist, wie du Sehnen belastest und wann du zum Arzt gehst. Unter Einstellungen → Training und bei „Was ist heute steif?“.
- Knie-über-Zeh Split Squat: neue Reihenfolge der Stufen. Ein erhöhter vorderer Fuß ist jetzt der leichte Einstieg, am schwersten ist flach ohne Halt mit 5 Sek. Halten unten. Die eigene Stufe bleibt gespeichert.

**Was geändert wurde und warum**
- **Anlass:** Ideen 22 bis 24 aus `IDEEN.md` (Auswertung von Squat University und Knees Over Toes Guy, „KOT“). Alle offenen Punkte hat der Nutzer vorher entschieden, die Schmerzgrenze 5 statt der empfohlenen 3.
- **Wadenheben** (`x_calf`, `x_calfb`): zwei Übungen statt einer, damit jede ihre eigene Figur, Ansage und Stufe hat. Zusätzlich in Block C, nichts fällt weg. Geschätzte Dauer von Block C: 6 bis 8 Min. auf Stufe 1 bis 3, 9 bis 10 Min. auf Stufe 4 und 5. Grundlage: Kinoshita u. a. 2023 (PMC10753835, Volltext: 14 Untrainierte, stehend wuchs die Wade deutlich mehr, der Soleus ähnlich). Dort waren es 5 × 10 mit 70 % des Maximums. 5 × 5 Sek. Halten stammt nur von KOT. Fersenheben sinkt im Alter stark (PMC9246404, nur Suchzusammenfassung). Belege: mittel für Kraft, schwach für Vorbeugung. Stufen: eigener Entwurf nach KOT.
- **Seite „Wenn etwas zwickt“** (`painView`): nur Text, keine Abfrage, nichts wird gespeichert. Der verworfene Schmerz-Knopf bleibt verworfen. Grundlage: Smith u. a. 2017 (PMC5739826, Volltext, 7 Studien, keine zum Knie): Wo eine Grenze genannt war, lag sie bei bis zu 5 von 10. Silbernagel u. a. 2007 (Achillessehne, nur Suchzusammenfassung), Squat University (24-Stunden-Regel). Reihenfolge Halten, langsam und schwer, Sprünge: Squat University. Halten ist dabei der Einstieg, nicht nachweislich besser als normales Krafttraining. Belege: mittel.
- **Arzt-Hinweise:** nach Seiten des britischen Gesundheitsdienstes zu [Knie](https://www.nhs.uk/symptoms/knee-pain/), [Schulter](https://www.nhs.uk/conditions/shoulder-pain/) und [Cauda equina](https://royalfree.nhs.uk/patients-and-visitors/patient-information-leaflets/cauda-equina-syndrome) sowie einem [schottischen Leitfaden zur Wirbelsäule](https://www.rightdecisions.scot.nhs.uk/dgrefhelp-nhs-dumfries-galloway/musculoskeletal-system/spinal-pathway/) (Nachtschmerz), alles nur Suchzusammenfassung. Der plötzliche Knall in der Wade (Verdacht auf Riss der Achillessehne) ist allgemeines Wissen ohne geprüfte Quelle.
- **Split Squat** (`LV.atgsplit`): Laut KOT macht ein erhöhter vorderer Fuß die Übung leichter, in der App war er die schwerste Stufe. Stufe 3 und 4 sind gleich geblieben, deshalb keine Migration von `mob.lvl`. Belege: schwach, nur der Urheber.

**Quellen und Belege** (aus `IDEEN.md` übernommen, „heute“ meint den Stand vor dieser Version)
- **Waden: hochdrücken und oben halten, gestreckt und gebeugt** (Idee 22)
  - **Grund:** Die App dehnt die Wade und senkt die Fersen ab (`heeldrop`), kräftigt sie aber nicht gezielt nach oben und nie mit gebeugtem Knie. Wadenkraft nimmt im Alter stark ab: beim einbeinigen Fersenheben im Mittel 28,7 Wdh. unter 40 Jahren, 11,8 über 60 ([Übersicht](https://pmc.ncbi.nlm.nih.gov/articles/PMC9246404/)).
  - **Grundlage:** KOT ([Lower Legs Simplified](https://kneesovertoesguy.substack.com/p/atg-lower-legs-simplified)), Squat University ([Achillessehne](https://squatuniversity.com/2019/01/06/rehabbing-achilles-tendinopathy/), nur Auszug). Studien: Stehend wuchs die Wade deutlich mehr als sitzend, der tiefe Wadenmuskel (Soleus) in beiden ähnlich ([Kinoshita 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835/), Volltext: 14 Untrainierte, 12 Wochen, 2-mal pro Woche 5 × 10 mit 70 % des Maximums an Geräten). Das ist viel mehr Umfang als hier geplant, die 5 × 5 Sek. stammen nur von KOT. Das gestreckte Knie ist also Pflicht, das gebeugte eine Ergänzung. Bei schmerzender Achillessehne halfen langsames schweres Training und reines Absenken gleich gut ([Beyer 2015](https://pubmed.ncbi.nlm.nih.gov/26018970/), 58 Personen). Zur Beweglichkeit widersprüchlich: [Übersicht 2013](https://link.springer.com/doi/10.1186/1757-1146-6-46) mit Gewinn, bei [jungen Fußballern](https://pure.eur.nl/en/publications/effects-of-eccentric-exercises-on-improving-ankle-dorsiflexion-in/) keiner. Dass es Gesunde vor Beschwerden schützt, fand ich nicht belegt. **Belege: mittel für Kraft, schwach für Vorbeugung.**
- **„Wenn etwas zwickt“: feste Regeln zum Nachlesen** (Idee 23)
  - **Grundlage:** Squat University ([Knie-Sehnen](https://squatuniversity.com/2018/01/04/fixing-patellar-quad-tendon-pain/), [Achillessehne](https://squatuniversity.com/2019/01/06/rehabbing-achilles-tendinopathy/), beide nur Auszug), KOT (immer auf schmerzfreier Stufe üben). Studien: Bei der Achillessehne schadete Laufen und Springen bis 5 von 10 mit Kontrolle am Folgetag nicht ([Silbernagel 2007](https://search.pedro.org.au/search-results/record-detail/18389)). Üben mit etwas Schmerz war bei Dauerbeschwerden kurzfristig leicht besser als schmerzfrei, später gleich ([Smith 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5739826/), Volltext, 7 Studien zu Rücken, Schulter, Achillessehne und Fußsohle, keine zum Knie). Wo eine Grenze genannt war, lag sie bei bis zu 5 von 10, und der Schmerz musste je nach Studie sofort, bis zur nächsten Einheit oder bis zum nächsten Tag abklingen. Die Grenze 3 von 10 ist also vorsichtig. **Punkt 4** passt beim Knie zu den Hinweisen des [britischen Gesundheitsdienstes](https://www.nhs.uk/symptoms/knee-pain/) (nur Suchzusammenfassung): nicht belastbar, heiß und geschwollen, blockiert oder gibt nach, nach einigen Wochen nicht besser. Taubheit, Kraftverlust und Schmerz in Ruhe oder nachts sind noch ein eigener Vorschlag und vor dem Bauen zu prüfen. **Belege: mittel.**
- **Knie-über-Zeh Split Squat: Stufen in der richtigen Reihenfolge** (Idee 24)
  - **Befund:** In der App ist „vorderer Fuß erhöht, ganz tief“ die **schwerste** Stufe. Beim Urheber macht der erhöhte vordere Fuß die Übung **leichter**, das Ziel ist flach am Boden.
  - **Grundlage:** KOT ([Lunge Coaching Guide](https://kneesovertoesguy.substack.com/p/knees-over-toes-lunge-coaching-guide), [Top 8](https://kneesovertoesguy.substack.com/p/atg-my-top-8-exercises-for-school)). Studien: Kraft über den vollen Weg macht im Mittel so beweglich wie Dehnen ([Afonso 2021](https://pubmed.ncbi.nlm.nih.gov/33917036/)), nur mit Körpergewicht fand eine andere Übersicht aber keinen Gewinn ([Alizadeh 2023](https://pubmed.ncbi.nlm.nih.gov/36622555/)). Zu dieser Übung selbst fand ich keine Studie. **Belege: schwach**, die Reihenfolge folgt nur dem Urheber.

**Tests:** PWA-Test: ALLE TESTS OK, mit echtem Update von 5.6. Gezielte Prüfungen: Stufen, Seitenwechsel, Reihenfolge und Dauer von Block C, Schmerz-Seite mit beiden Wegen und Zurück-Taste, gespeicherte Split-Squat-Stufe. Klicktest: 1558 Bedienelemente, `errors: []`. Nicht auf dem Pixel getestet.

---

## 5.6 – Handstand öfter, Rudern im Zusatz (24. Dez. 2026)

**In der App**
- Ist der andere Skill dran, kannst du am Ende der Einheit 5 Min. Handstand anhängen, passend zu deiner Stufe. Freiwillig, und nicht bei viel Drücken über Kopf im WOD.
- Zusatzblock B: Ring Rows statt Band Pull-Aparts, mit fünf Stufen. An Tagen mit viel Zug bleiben die Pull-Aparts.
- Tiefe Hocke und Overhead Squat: neuer Hinweis, erst Stand und Knie zu prüfen und dann zu dehnen.
- Aufwärmen vor OHS/Snatch: Brustwirbelsäule und tiefe Hocke kommen dazu, wenn der Selbsttest dort eine Schwäche zeigt.

**Was geändert wurde und warum**
- **Anlass:** Runde 2 aus `IDEEN.md` (Seitenzahlen und Einschätzung der Belege unten). Alle offenen Punkte hat der Nutzer vorher entschieden.
- **5 Min. Handstand** (`HSMINI`, `PROGS.H`): Knopf auf dem Abschluss der Skill-Einheit neben dem Zusatzblock. Stufe 1 Halten an der Wand und Ausstieg, Stufe 2 Aufschwünge und Gewicht verlagern, ab Stufe 3 Aufschwünge und Zehen von der Wand lösen. Entfällt ab `SKSWAP` Punkten Druck im WOD (wie beim Skill-Tausch), ohne gewählte Handstand-Stufe und wenn Handstand Walk nicht zum Paar gehört. Keine Erinnerung, kein Punkt in „Dein Tag“. Komplett gelaufene Einheiten stehen in `mob.skills.mini` und im Verlauf (Training → HSW → Übungen), nicht in `skills.log`, damit sie weder den Check noch den Wechsel der Skills beeinflussen. Grundlage: Overcoming Gravity, Kalym, Hänninen u. a. 2025 (vergleicht keine Häufigkeiten). Belege: schwach. 30 Sek. Handgelenke am Anfang, Sätze und Pausen sind eine eigene Setzung.
- **Ring Rows** (`x_ringrow`): Waagerechtes Ziehen mit Last fehlte. Tausch gegen Pull-Aparts nach derselben Regel wie Block A (`xPullWhy`, `XPULLALT`). Grundlage: Overcoming Gravity, Everett, Rippetoe, Kalym. Belege: mittel für Kraft allgemein, keiner für weniger Schulterverletzungen (PMC12099121). Je flacher der Körper, desto schwerer, Füße erhöht als schwerste Form: [CrossFit](https://games.crossfit.com/article/ring-row-beginning-pulls-rings), [Invictus](https://invictusfitness.com/blog/case-for-ring-rows) (nur Suchzusammenfassung gelesen). Winkel, Wiederholungen und Pausen sind ein eigener Entwurf.
- **Hinweis „Tiefe“** (`EX[id].tip`) bei `squathold`, `sk_ohspvc` und `sk_ohs`, in der Übungsansicht und unter „Ausführung anzeigen“. Nur Text, weil der Selbsttest keinen eigenen Hocke-Test hat. Grundlage: Rippetoe, Everett (Trainererfahrung). Belege: schwach.
- **Aufwärmen OHS/Snatch** (`prepIf`): `rollts` bei Brustwirbelsäule unter Stufe 4, `squathold` mit Gewicht abwechselnd auf einem Knie bei Sprunggelenk unter Stufe 4, je 45 Sek. Ohne Selbsttest bleibt alles wie bisher. Grundlage: Everett, PMC7276781 (klein). Belege: schwach bis mittel.

**Quellen und Belege** (aus `IDEEN.md` übernommen, „heute“ meint den Stand vor dieser Version)
- **Handstand öfter, dafür kurz** (Idee 1)
  - **Grund:** Jeder Skill kommt nur etwa 1,5-mal pro Woche dran, das Buch empfiehlt Handstand fast täglich. Kalym plant ihn ebenfalls in fast jeder Einheit mit 5–10 Min. ein. Studien, die verschiedene Häufigkeiten vergleichen, nicht gefunden. Was es gibt:
    - 41 Freizeitsportler übten 12 Wochen lang 2-mal pro Woche etwa 45 Min. Die freie Haltezeit stieg im Mittel von 1,9 auf 6,5 Sek., bei großer Streuung. Zwei Wochen mit Drück-Krafttraining statt Handstand schadeten nicht ([Hänninen u. a. 2025](https://journals.uni-lj.si/sgj/article/view/20130)). Es gab keine Gruppe ohne Training, die Gruppen waren am Anfang ungleich gut.
    - Folgerung: Fast tägliches Üben ist nicht nötig, um besser zu werden. Der Umfang zählt vermutlich mit: 90 Min. pro Woche in der Studie sind deutlich mehr als die kurzen Einheiten der App. Das spricht für die zusätzlichen 5 Min., beweist sie aber nicht.
  - **Grundlage:** Overcoming Gravity S. 318–319 (fast täglich üben), S. 347, Kalym PDF-S. 870–873 (5–10 Min. in fast jeder Einheit). Studien: Hänninen 2025 (Volltext, prüft die Häufigkeit nicht). **Belege: schwach.**
- **Rudern in Zusatzblock B** (Idee 5)
  - **Grund:** Waagerechtes Ziehen mit echter Last fehlt in der App. Das ist ein Argument für ausgewogene Kraft, **nicht** für weniger Schulterverletzungen: Krafttraining senkt Sportverletzungen insgesamt um etwa 30 %, an der Schulter war aber kein Effekt zu sehen ([Metaanalyse 2025, 16 Studien aus Kontaktsportarten](https://pmc.ncbi.nlm.nih.gov/articles/PMC12099121/)). Dehnen allein schützt nicht ([Lauersen u. a. 2014](https://pubmed.ncbi.nlm.nih.gov/24100287/), nur Abstract).
  - **Alternative:** Langhantelrudern vom Boden (beide Kraftbücher).
  - **Grundlage:** Overcoming Gravity S. 182, 292 und 302 (waagerechtes Ziehen als Ausgleich), Everett S. 343–344, Rippetoe Kap. 7, PDF-S. 324–327, Kalym PDF-S. 229 (Rudern als Einstieg ins Ziehen). Studien: Metaanalyse 2025 (Volltext), Lauersen 2014 (nur Abstract). **Belege: mittel für Kraft allgemein, kein Beleg für die Schulter.**
- **Aufwärmen für OHS/Snatch erweitern** (Idee 7)
  - **Grund:** Laut Buch bremst oft die Brustwirbelsäule und nicht die Schulter, und das Sprunggelenk ist eine der wenigen Stellen, die man vor dem Training statisch dehnen soll. Studien: Mehr Beweglichkeit im Sprunggelenk geht mit weniger Vorlage in der Kniebeuge einher ([Übersicht](https://www.strongerbyscience.com/research-spotlight-ankle-mobility/), nur Zusammenfassung), und die Tiefe der Hocke hing in einer kleinen Studie mit dem Sprunggelenk zusammen, nicht mit der Beinkraft ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC7276781/)). Ist das Sprunggelenk im Selbsttest gut, bringt der Teil vermutlich wenig. Ob Rollen der Brustwirbelsäule die Überkopf-Position verbessert, ist nicht gut belegt.
  - **Grundlage:** Everett S. 394 (vor dem Training statisch nur in Ausnahmen, dazu Sprung- und Handgelenk), S. 401 und 405 (Brustwirbelsäule), S. 402 (Hocke mit Gewicht auf einem Knie). Studien: PMC7276781 (Volltext, klein), Sprunggelenk-Übersicht (nur Zusammenfassung). **Belege: schwach bis mittel.**
- **Knie nach außen als erster Tiefen-Hinweis** (Idee 13)
  - **Grund:** Laut Buch fehlt die Tiefe meist wegen Stand und Knien, nicht wegen kurzer Beinrückseiten. Das ist die Erfahrung des Autors, keine Studie dazu geprüft. Seine Übung dafür: unten in der Hocke die Knie mit den Ellbogen nach außen drücken, Everett zeigt dieselbe Dehnung. Tiefe Kniebeugen gelten bei gesunden Knien und guter Technik als unbedenklich ([Übersicht 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11618833/): 14 von 15 Studien ohne Schaden).
  - **Grundlage:** Rippetoe Kap. 2, PDF-S. 28, 36, 55 und 61, Everett S. 399. Studien: Übersicht 2024 (Volltext). **Belege: schwach für den Hinweis, mittel für die Sicherheit tiefer Kniebeugen.**

**Tests:** Klicktest 1529 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.5. 24 gezielte Prüfungen (Angebot, Sperre bei Druck im WOD, Unterbrechen, Verlauf, Sicherung alt und neu, Tausch der Ring Rows, Aufwärmen je nach Selbsttest). Nicht auf dem Pixel getestet.

---

## 5.5 – Mehr Kraft in der Dehnung (24. Dez. 2026)

**In der App**
- Kraft in der Dehnung: Die App merkt sich dein RDL-Gewicht, rechnet den Aufwärmsatz aus und schlägt nach sauberen 4 × 8 die nächsten 2,5 kg vor. Die Pause ist jetzt 2 Min., zusammen etwa 10 Min.
- Cool-down mit 10 oder 15 Min.: neu mit Beine heben im Langsitz, 5 × 10 Sek. nach dem Dehnen. Der Cool-down wird dadurch nicht länger.
- Skills: Knie heben ohne Schwung bei Toes-to-Bar, L-Sit und Klimmzug-Negative beim Rope Climb, 2 Min. Pause bei strikten Zügen.
- Im Ablauf sitzt Pause immer in der Mitte. Pausiert sieht jetzt deutlich anders aus, und der rechte Knopf heißt immer „Auslassen“.

**Was geändert wurde und warum**
- **Anlass:** Runde 1 aus `IDEEN.md` (Seitenzahlen und Einschätzung der Belege unten) und der Pause-Knopf aus der Sammelliste. Alle offenen Punkte hat der Nutzer vorher entschieden.
- **RDL mit Gewicht:** Neuer Schlüssel `mob.rdl` (`wt`, `log`), nur vom Nutzer eingegeben, in der Sicherung. Vor dem Start fragt ein eigener Bildschirm das Gewicht ab (− und + in 2,5-kg-Schritten oder eintippen, auch ohne Angabe möglich). Nach dem letzten Satz „Alle 4 × 8 sauber?“, bei Ja die Wahl zwischen +2,5 kg und gleichem Gewicht. Die Einheit ist schon vor der Frage gespeichert. Grund: In der Studie hinter Tempo und Wiederholungen wurde das Gewicht laufend gesteigert (PMC11212372, 6 Personen pro Gruppe), dazu Rippetoe, „Starting Strength“. Belege: mittel.
- **Aufwärmsatz:** ein Satz mit etwa 80 %, auf 2,5 kg gerundet, nicht unter 20 kg (Ribeiro u. a. 2020, PMC7558980). 5 Wiederholungen und 60 Sek. Pause danach sind eine eigene Setzung.
- **Pause 2 Min.** beim RDL, bei strikten Chest-to-Bar, L-Sit-Klimmzügen und Negativen (Overcoming Gravity, Everett, Grgic u. a. 2018 nur Abstract; die Metaanalyse PMC13869586 zeigt nur eine Tendenz). Belege: mittel.
- **Beine heben im Langsitz** (`legcomp`): im Cool-down ab 10 Min. fest eingeplant (`COMPS` = 100 Sek. vom Zeitbudget), direkt nach der letzten Dehnung der hinteren Kette. Kommt dort an dem Tag keine vor, steht es nach den anderen Dehnungen vor dem Atmen. Zählt nicht als Dehnminute. Stufe 1 und 2 mit einem Bein im Wechsel (3 je Seite). Grundlage: Overcoming Gravity, Ferri-Caruana u. a. 2020 (18 junge Turnerinnen). Belege: mittel für stärkere Hüftbeuger, keiner für den Übertrag auf Skills. Stufen: Entwurf nach Turn-Anleitungen (Rückenlage als Einstieg, gymnasticbodies.com, stretch-rayner; nur Suchzusammenfassung gelesen), die Handposition ist eigenes Wissen.
- **L-Sit** (`sk_lsit`) in Seil-Stufe 3, 3 × 10 Sek., fünf Stufen nach Kalym und fitnessvolt.com (nur Suchzusammenfassung gelesen). Belege: schwach. Skill-Übungen mit Stufen in `LV` nutzen jetzt die eigene Stufe (`mob.lvl`), Standard Stufe 3.
- **Klimmzug-Negative** in Seil-Stufe 4 (2 × 3 zusätzlich) und Stufe 5 (3 × 3 statt L-Sit-Klimmzügen). Grundlage: Kalym, Kletterstudie 2024 (PMC10813506). Belege: mittel für Zugkraft, keiner fürs Seil.
- **Knie heben ohne Schwung** (`sk_kneestrict`) in Toes-to-Bar Stufe 1 und 2, 2 × 5. Nur Kalym, Belege schwach.
- **Verlauf bleibt gültig:** Zusätzliche Bausteine stehen am Ende der Einheit, weil die Einträge in `skills.log` nach der Nummer des Bausteins gespeichert sind.
- **Pause-Knopf:** „Überspringen“ war breiter als seine Spalte und schob den Knopf etwa 25 px nach links. Die äußeren Spalten sind jetzt immer gleich breit, das Wort ist kürzer („Auslassen“, vorher „Überspringen“ oder „Weiter“). Pausiert: weißer Knopf mit blauem Rand und ▶, blasser Ring mit „Pausiert“.

**Dauer der Skill-Einheiten** (geschätzt von der App): Toes-to-Bar Stufe 1/2 13/14 Min., Bar Muscle-Up Stufe 1 17 Min., Rope Climb Stufe 3 bis 6 17 bis 21 Min., alle unter der Grenze von 30 Min.

**Quellen und Belege** (aus `IDEEN.md` übernommen, „heute“ meint den Stand vor dieser Version)
- **Längere Pausen bei strikter Kraft** (Idee 2)
  - **Grund:** Beide Kraftbücher raten zu langen Pausen (Everett 2–3 Min. bei Kraft, 1–2 Min. bei Technik). Die Studien sind schwächer: Eine ältere Übersicht fand für Trainierte Vorteile über 2 Min. ([Grgic u. a. 2018](https://www.pubmed.gov/28933024/), nur Abstract). Die neuere Metaanalyse mit 21 Studien zeigt nur eine Tendenz zu längeren Pausen, keinen gesicherten Unterschied ([2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13869586/)).
  - **Sätze im Wechsel:** Gegenspieler im Wechsel sparen Zeit und erlauben eher mehr Wiederholungen, ähnliche Muskeln im Wechsel kosten Wiederholungen. Klimmzüge und Dips passen also. „Gleiche Zuwächse“ stützt sich nur auf 3 von 19 Studien ([Metaanalyse 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12011898/)).
  - **Grundlage:** Overcoming Gravity S. 104–107 und 114 (3 Min. Pause, Paarsätze Drücken und Ziehen), Everett S. 228, Rippetoe Kap. 8, PDF-S. 352. Studien: Grgic 2018 (nur Abstract), Metaanalysen 2025 und 2026 (Volltext). **Belege: mittel.**
- **Aktive Kompression** (Idee 3)
  - **Grund:** Kraft in der Endposition für Toes-to-Bar und das freie Bein beim Pistol. Studien nur zu verwandten Fragen:
    - 6 Wochen Hüftbeuger-Training mit Band, 3-mal pro Woche etwa 10 Min., brachten 33 gesunden Erwachsenen rund 17 % mehr Kraft ([Thorborg u. a. 2016](https://pubmed.ncbi.nlm.nih.gov/22763117/), nur Abstract). Nicht im Langsitz und nicht in der Endposition geprüft.
    - 18 junge Turnerinnen (etwa 13 Jahre) machten 7 Wochen lang 4-mal pro Woche aktives oder statisches Dehnen. Aktiv hieß: Bein in Rückenlage aus eigener Kraft heben, 5 Sek. hoch, 5 Sek. in der Endposition halten, 5 Sek. ab, je 5-mal. Das kommt der Idee am nächsten. Die Kraft der Hüftbeuger stieg damit deutlich mehr als mit statischem Dehnen, die Beweglichkeit war nur teilweise besser, die Sprünge nicht ([Ferri-Caruana u. a. 2020](https://journals.uni-lj.si/sgj/article/view/11647)). Kleine Gruppe, Kinder, etwa 20 Min. pro Einheit.
    - Keine Studie gefunden, ob das bei Toes-to-Bar oder Pistol hilft.
  - **Grundlage:** Overcoming Gravity S. 55, 111 und 114 (Kompression 3 × 10 Sek., Kraft in der Endposition). Studien: Ferri-Caruana 2020 (Volltext), Thorborg 2016 (nur Abstract). **Belege: mittel für stärkere Hüftbeuger, kein Beleg für den Übertrag auf die Skills.**
- **RDL mit Gewichtsverlauf und Steigerung** (Idee 11)
  - **Grund:** Der Kern des Buchs: Ohne geplante Steigerung passt sich der Körper nicht weiter an. Die App beschreibt nur die Anstrengung und schlägt zum Einstieg etwa ein Viertel des Deadlift-Maximums vor. Das Buch nennt für schwere RDLs 65–75 % bei 5–10 Wiederholungen, normal schnell. Für das langsame Tempo der App ist das zu viel und kein direktes Ziel. Schwere Lasten bringen mehr Maximalkraft als leichte, zwischen schwer und mittel ist der Unterschied nicht gesichert ([Lopez u. a. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8126497/), drei Viertel Untrainierte).
  - **Wichtigster Fund:** In der Studie, auf der Tempo und Wiederholungen des RDL in der App beruhen, wurde das Gewicht laufend gesteigert, bis jeder Satz anstrengend war (8 von 10). Alle standen erhöht auf einer Kiste, 3-mal pro Woche ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC11212372/)). Genau diese Steigerung fehlt der App. Einschränkung: nur 6 Personen pro Gruppe, alle ohne Erfahrung im Kreuzheben, und eine der zwei Übungen war ein Jefferson Curl.
  - **Technik-Ergänzung aus dem Buch:** Stange bleibt am Bein, mit dem Latissimus nach hinten drücken. Knie wandern auf dem Weg nach unten nicht mehr nach vorn. Blick 3–4 m vor dir auf den Boden, oben neu einatmen und nicht ins Hohlkreuz.
  - **Grundlage:** Rippetoe Kap. 7, PDF-S. 302–308 (RDL) und Kap. 8, PDF-S. 343 und 356 (Steigerung). Studien: PMC11212372 (Volltext, 6 Personen pro Gruppe), Lopez 2021 (Volltext). **Belege: mittel, von allen Ideen am besten belegt.**
- **Aufwärmsätze ausrechnen** (Idee 12)
  - **Grund:** Beide Bücher steigern in Stufen und wollen dabei nicht ermüden. Die App sagt nur „leicht ansteigend“. Für die Leistung bringt es laut Studien wenig: Bei Trainierten machten 1–2 Aufwärmsätze gegenüber keinem keinen Unterschied ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC13818914/)). Wenn, dann ist ein Satz mit 80 % des Arbeitsgewichts besser als viele leichte ([Ribeiro u. a. 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7558980/), 40 Männer).
  - **Grundlage:** Everett S. 38–39, Rippetoe Kap. 8, PDF-S. 350–352. Studien: PMC13818914 und Ribeiro 2020 (beide Volltext). **Belege: mittel, spricht eher gegen viele Aufwärmsätze.**
- **L-Position vorbereiten, vor allem für die Seil-Leiter** (Idee 16)
  - **Grund:** Stufe 4 der Seil-Leiter verlangt 5 strikte L-Sit-Klimmzüge, davor übt die App die L-Position nirgends. Als leichtere Form gibt es nur „Knie angezogen“ als Hinweis. Eine Studie zum L-Sit-Training habe ich nicht gefunden. Verwandt ist das Hüftbeuger-Training aus Idee 3, beide Ideen gehören zusammen: Idee 3 ist die Übung zuhause, diese hier die Anwendung in der Box.
  - **Dosis laut Buch:** 30 Sek. Halten insgesamt, verteilt auf so viele Sätze wie nötig, dann immer weniger und längere Sätze. Gehen 30 Sek. am Stück, folgt die nächste Stufe. Einfache Regel, aber eine Setzung des Autors ohne Studie.
  - **Grundlage:** Kalym PDF-S. 621–631 (Stufen), 282 (L-Klimmzug), 532 und 856 (30-Sekunden-Regel). Studien: keine direkte, verwandt Ferri-Caruana 2020 und Thorborg 2016 (Idee 3). **Belege: schwach.**
- **Klimmzug-Negative auch in der Seil-Leiter** (Idee 17)
  - **Grund:** Das Buch nennt zwei Wege zu mehr Zugkraft: langsames Ablassen und Halten in drei Ellbogenwinkeln. Eine Studie hat beides bei starken Kletterern verglichen, 5 Wochen lang 2-mal pro Woche 6 Sätze ([2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10813506/), Volltext):
    - Das Klimmzug-Maximum mit Zusatzgewicht stieg mit Ablassen um 5,0 %, mit Halten um 2,2 %. Beide lagen über der Gruppe ohne Zusatztraining, untereinander war der Unterschied nicht gesichert.
    - Schneller und kräftiger im Zug wurde nur die Gruppe mit Ablassen (und die mit Sprung-Klimmzügen). Dem Halten bescheinigen die Autoren mit reinem Körpergewicht sehr wenig Wirkung.
    - Schwächen: nur 6–9 Personen pro Gruppe, 11 von 41 brachen ab, und zum Ablassen gehörten explosive Klimmzüge. Nicht am Seil geprüft.
  - **Folge:** Ablassen ja, das Halten in drei Winkeln aus dem Buch eher nicht. Halten wirkt außerdem vor allem in dem Winkel, in dem man übt ([Oranchuk u. a. 2019](https://pubmed.ncbi.nlm.nih.gov/30580468/), nur Abstract und Zitat in der Kletterstudie).
  - **Grundlage:** Kalym PDF-S. 242 und 249 (Ablassen), 247 (Halten), 269 (Zugübungen als Hilfe fürs Seil). Studien: Kletterstudie 2024 (Volltext), Oranchuk 2019 (nur Abstract). **Belege: mittel für Zugkraft, kein Beleg fürs Seil.**
- **Strikte Vorstufen bei Toes-to-Bar** (Idee 18)
  - **Grund:** Die Leiter arbeitet von Anfang an mit Kip-Schwung. Das Buch baut umgekehrt auf: erst strikt Knie, dann gestreckte Beine, dann bis zur Stange, den Schwung durch Druck der gestreckten Arme auf die Stange bremsen. Dasselbe Prinzip nutzt die App beim Bar Muscle-Up schon (erst strikte Kraft, dann Kip). Eine Studie, die strikt und mit Schwung vergleicht, habe ich nicht gefunden.
  - **Grundlage:** Kalym PDF-S. 705–706 (Knie heben), 714 (Beine heben), 150 (ohne Schwung). Studien: keine gefunden. **Belege: schwach (nur Buch).**

**Tests:** Klicktest: 1517 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.4.2 (`rdl` als erwartetes neues Sicherungsfeld eingetragen). 23 gezielte Prüfungen (RDL-Ablauf, Sicherung, Knopf mittig bei 360, 390 und 412 px). Cool-down, 28 simulierte Tage: Beine heben an 28 von 28 Tagen bei 10 und 15 Min., im Mittel 609 statt 603 bzw. 897 statt 895 Sek.; an 7 von 28 Tagen ging eine Dehnung der hinteren Kette voraus, sonst andere Dehnungen. Nicht auf dem Pixel getestet.

---

## 5.4.2 – Korrekturen aus dem Alltag (24. Dez. 2026)

**In der App**
- Zusätzliches Training trägst du morgens unter „Dein Tag“ mit Uhrzeit ein. Die Morgenroutine bleibt bis 1 Std. vorher oben.
- WOD: 149 Bewegungen, neu z. B. Devil Press und Goblet Squat. Varianten wie die Pull-ups sind zusammengelegt, und die Tastatur bleibt beim Eintragen offen.
- Die Zurück-Taste des Handys geht zur vorigen Ansicht. Im Ablauf fragt sie, ob du unterbrechen willst. „Zurück“ im Ablauf springt zuerst an den Anfang der laufenden Seite.
- Im Ablauf: lautere Töne, die Leiste zeigt Seiten und Sätze, bei Wiederholungen läuft keine Zeit mehr, Schulter-Taps im Wechsel.
- Morgenroutine, Kurzversion und Ruhetag laufen immer zuhause, Warm-up und Cool-down immer in der Box. Ist heute etwas steif, kommt ein schwacher Gegenspieler dazu.

**Was geändert wurde und warum**
- **Anlass:** Beobachtungen des Nutzers aus dem Alltag mit 5.4/5.4.1, gesammelt in `SAMMELLISTE.md`. Alle Punkte sind vorher mit dem Nutzer entschieden worden.
- **Zusätzliches Training:** Der Knopf stand nur ganz unten unter „Mehr“, ohne Uhrzeit, und schob die Morgenroutine sofort weg. Jetzt letzte Zeile in „Dein Tag“ (auch an Tagen mit nur einem Punkt). Die Uhrzeit liegt in `train.xt[Tag]`; `trainMin`/`timeTxt` lesen den Beginn über `trainAt()`. Nur für denselben Tag (Entscheidung). Alte Einträge ohne Uhrzeit verhalten sich wie bisher. In der Sicherung enthalten.
- **WOD-Liste:** 25 Varianten zu 6 Einträgen zusammengelegt (Pull-up, Toes-to-bar, Muscle-up, Handstand Push-up, Rope Climb, Front-rack Lunge), „Walking Lunge“ heißt „Lunge“, 47 Bewegungen neu. Alte Namen bleiben Suchwörter, alte Kürzel in `mob.wod` leitet `MVALIAS`/`fixMoves` um. Genau getroffene Kürzel bis 3 Zeichen (sto, gto, rdl) stehen in der Suche oben. Neue Namen, Bereichsprofile (`PROF`), Skill-Belastung (`LOADP`) und Sprünge (`XJUMP`) sind Einschätzungen aus allgemeinem Wissen, keine Messwerte und ohne Quelle.
- **Tastatur:** Nach dem Hinzufügen erneuert `wodPatch()` nur Auswahl und Vorschläge, das Suchfeld behält den Fokus. Der Rest der Ansicht zieht nach, sobald das Feld verlassen wird. „Fertig“ bei leerem Feld schließt die Tastatur.
- **Zurück-Taste:** Die App hatte keine Einträge im Browser-Verlauf, „Zurück“ verließ sie daher sofort. Neu `js/nav.js`: ein Eintrag je Ansicht, „Heute“ ist immer der unterste. Im Ablauf öffnet „Zurück“ die Rückfrage, noch einmal „Zurück“ macht weiter; ohne Fortschritt schließt der Ablauf direkt. Die Ursache der gelegentlich leeren Anzeige ist damit nicht bewiesen, nur der wahrscheinliche Auslöser beseitigt.
- **„Zurück“ im Ablauf:** wie beim Musikplayer. Läuft die Seite oder der Satz mindestens 3 Sek., geht es an dessen Anfang, sonst einen Schritt zurück.
- **Zeit bei Wiederholungen:** Nach Rückkehr aus dem Hintergrund setzte `onTick` die Restzeit auf 1 Sek., und Schritte ohne Zählfrage zeigten den Ring (0:01). Jetzt steht die Uhr in dieser Phase, und es gibt keinen Ring.
- **Töne:** Rechteck statt Sinus, Lautstärke 0,4 statt 0,08, höher (1320 statt 880 Hz) und länger (0,25 statt 0,18 Sek.), ohne Schalter (Entscheidung). Der Atemton bleibt weich. Weiterhin keine Takt-Töne.
- **Leiste:** je Übung geteilt in Sätze, bei nur einem Satz in links und rechts.
- **Ort:** Der Schalter stand unbemerkt auf „Box“, dadurch kamen Scap Pulls in die Morgenroutine. Jetzt fest: A, K, R zuhause, W und C in der Box. Der Schalter gilt nur noch für Programme (am Programm und in den Einstellungen).
- **Gegenspieler:** Ist beim Check-in ein Bereich steif und sein Gegenspieler im letzten Selbsttest auf Stufe 1 oder 2, bekommt dieser mehr Gewicht (`OPP`, `OPPMAX`). Paare: hintere Kette ↔ Oberschenkel vorn, Gesäß ↔ Hüftbeuger. Nicht im Warm-up und nicht in Programmen. Das Zeitbudget bleibt gleich. Die Grundlage (Janda, gekreuzte Syndrome) ist schwach belegt, deshalb nur dieser kleine Schritt.
- **Schulter-Taps:** ein Schritt pro Satz, 10 Taps im Wechsel, gemeinsam gezählt. Alte Einträge bleiben gültig, weil der Anteil sauberer Wiederholungen zählt.
- **Texte:** Zwei Balance-Hinweise im Handstand waren vertauscht (Finger gegen Kippen Richtung Rücken, Handballen und leicht gebeugte Ellbogen gegen Zurückfallen). „Schulterblätter hochdrücken“ steht jetzt bei Overhead Squat (Stab und Stange), Snatch Balance, Hang Squat Snatch und Squat Snatch (Vorgabe des Nutzers).

**Quellen und Belege** (aus `IDEEN.md` übernommen, „heute“ meint den Stand vor dieser Version)
- **Schulterblätter über Kopf: Ansage prüfen** (Idee 8)
  - **Grund:** Die Bücher widersprechen sich. Everett: Schulterblätter kräftig zusammenziehen, nur leicht anheben, Handgelenk locker nach hinten. Rippetoe (beim Drücken und beim Snatch): Schultern bewusst zur Stange hochziehen, Stange über dem Schultergelenk. Die App sagt nur „aktiv nach oben“. Eine Studie, die das entscheidet, habe ich nicht gefunden.
  - **Grundlage:** Everett S. 76–78, Rippetoe Kap. 3, PDF-S. 96 und 103, Kap. 6, PDF-S. 265. Studien: keine gefunden. **Belege: schwach (Bücher widersprechen sich).**

**Tests:** Klicktest: 1511 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.4.1. 49 gezielte Prüfungen (Zusatztraining zu vier Uhrzeiten, Sicherung, alte WOD-Kürzel, Suche, Fokus, Zurück-Taste, Ablauf). Gegenspieler, 28 simulierte Morgenroutinen mit steifem Gesäß und schwachem Hüftbeuger: Hüftbeuger an 28 statt 21 Tagen, Dauer unverändert (423 statt 425 Sek.). Zurück-Taste, Tastatur und Lautstärke sind nur im Testbrowser bzw. im Code geprüft, nicht auf dem Pixel in Firefox.

---

## 5.4.1 – Dein Tag auf einen Blick (21. Dez. 2026)

**In der App**
- Unter der Empfehlung auf Heute steht jetzt „Dein Tag“: alles, was heute ansteht, mit Haken für Geschafftes und einer Markierung für das, was gerade dran ist. Antippen startet oder führt hin.
- An Trainingstagen gehören Skill, Zusatz, Warm-up, die Stunde und der Cool-down dazu, sonst Morgenroutine bzw. Ruhetag-Einheit und eine fällige Programm-Einheit.
- Handstand Walk heißt in Reitern und Zeilen kurz HSW.

**Was geändert wurde und warum**
- **Anlass:** Auf dem Handy zeigte Heute nur die aktuelle Empfehlung, der Rest des Tages war nicht zu sehen. Wunsch des Nutzers: oben das Aktuelle bzw. Nächste, darunter alles andere für den Tag.
- **Karte „Dein Tag“** (`dayPlanCard`, Daten aus `dayPlan`): immer offen und kompakt (Entscheidung des Nutzers). Werktags die Morgenroutine (Morgenroutine oder Kurzversion zählt), am Wochenende die Ruhetag-Einheit; eine Programm-Einheit, wenn sie fällig ist oder heute gemacht wurde; an Trainingstagen Skill-Einheit, Zusatzblock (freiwillig), Warm-up, Stunde (nur Info, gilt nach Ende der Stunde oder nach dem Cool-down als vorbei) und Cool-down. Kraft in der Dehnung bleibt unter „Mehr“ (Entscheidung des Nutzers).
- **Status:** ✓ geschafft, gefüllter Kreis mit „jetzt“ für das, was oben empfohlen wird (`dayNow`: vor der Stunde Skill, danach Warm-up; nach der Stunde Cool-down; sonst Morgenroutine, Ruhetag oder Programm), leerer Kreis offen. Zeilen mindestens 52 px hoch, Status zusätzlich als Text für Screenreader.
- **Nur ab zwei Punkten:** An Tagen mit nur einem Punkt (Werktag ohne Training, Wochenende ohne Programm) erscheint die Karte nicht, weil die Empfehlung oben schon alles zeigt (Annahme).
- **„Mehr“:** Morgenroutine (werktags) und Ruhetag-Einheit (am Wochenende) stehen dort nicht mehr, weil sie im Tagesplan stehen.
- **Fehler vermieden:** Die Programm-Zeile baut die Einheit selbst (`PROGS.P`), weil die Empfehlung sie nicht immer vorher baut. Ist die Einheit heute schon gemacht, führt die Zeile zum Programm statt eine zweite Einheit zu starten.
- **HSW:** Kurzname `s` und `s2` von Handstand Walk auf „HSW“ (Wunsch des Nutzers), damit der Reiter einzeilig bleibt. Der volle Name bleibt in Überschriften.

**Tests:** Rauchtest zu fünf Zeitpunkten (Montag 7, 16:30 und 19 Uhr, Dienstag 13 Uhr, Samstag 10 Uhr) und mit laufendem Programm (Start aus der Zeile), Klicktest: 1513 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK. Nicht auf dem Pixel getestet.

---

## 5.4 – Dranbleiben und Zusatzblöcke (21. Dez. 2026)

**In der App**
- Morgens steht dein Wenn-dann-Satz oben auf Heute, daneben die Kurzversion für Tage mit wenig Zeit. Den Satz änderst du unter Einstellungen, Training.
- Verpasster Morgen: Nach 11 Uhr schlägt Heute vor, die Morgenroutine nachzuholen. Auch nachgeholt zählt sie als Morgen.
- Neue Leiste „Gewohnheit Morgen“: zählt Werktage mit Morgenroutine oder Kurzversion bis 66. Ein ausgelassener Tag setzt nichts zurück. Dazu ein neues Abzeichen.
- Nach der Skill-Einheit kannst du einen freiwilligen Zusatzblock anhängen (ca. 5 Min.): A Schulter und Griff, B Schulter, Rumpf, Handgelenk, C Schulter, Beine, Gleichgewicht. Alles unter Training, Zusatz.

**Was geändert wurde und warum**
- **Anlass:** Der Nutzer merkt, dass Motivation und Disziplin nachlassen (ein Grund für den Wechsel weg von GOWOD). Ziel: 5 Morgen pro Woche, dazu Skills und Mobility an Mo/Mi/Fr ans WOD angehängt. Hindernisse nach eigener Angabe: zu wenig Zeit und kein fester Auslöser. Das Wochenziel bleibt wie bisher (Entscheidung des Nutzers), Erinnerungen bleiben verworfen.
- **Wenn-dann-Satz (Implementation Intention):** vorbelegt mit dem Satz des Nutzers „Nach dem Aufstehen: als Erstes die Morgenroutine.“, änderbar, leer = ausgeblendet. Steht nur bis 11 Uhr auf der Morgen-Karte. Grundlage: Gollwitzer & Sheeran 2006 (Meta-Analyse zu Wenn-dann-Plänen, mittlerer Effekt; die genaue Effektgröße wurde in dieser Sitzung nicht erneut geprüft). Neuer Schlüssel `mob.anchor` (String), in der Sicherung; beim Einlesen nur übernommen, wenn auf dem Gerät noch keiner gesetzt ist.
- **Kurzversion gleichwertig neben der Morgenroutine:** Gegen „zu wenig Zeit“ hilft eine ausdrückliche Mini-Version, die voll zählt (die Kurzversion mit 3 Min. gab es schon, sie stand aber nur unter „Mehr“). Bewusst keine Regel „Routine zählt ab 80 %“ (verworfen am 19. Dez.). Ist die Kurzversion morgens gemacht, gilt der Morgen als erledigt.
- **Nachholen:** Werktags nach 11 Uhr empfiehlt Heute „Morgenroutine nachholen“, solange weder Morgenroutine noch Kurzversion gemacht sind (nach Cool-down-Vorrang, Ruhetag und fälligem Programm; an Trainingstagen hat die Karte vor und nach der Stunde Vorrang). Wunsch des Nutzers.
- **66-Tage-Leiste „Gewohnheit Morgen“:** zählt Werktage mit Morgenroutine (A) oder Kurzversion (K), egal zu welcher Uhrzeit, aus `mob.done` (kein neuer Speicher). Kein Zurücksetzen bei Ausfällen, Pausen spielen keine Rolle. Auf Heute als Zeile in der Morgen-Karte, unter Fortschritt als eigene Karte mit „Diese Woche: x von 5 Morgen“. Ab 66: Abzeichen „Gewohnheit gefestigt“ (`h66`), danach nur noch die Gesamtzahl (Entscheidung des Nutzers). Grundlage: Lally u. a. 2010 (European Journal of Social Psychology, doi 10.1002/ejsp.674): Bis eine Handlung automatisch läuft, dauert es im Mittel 66 Tage (18 bis 254); einzelne ausgelassene Gelegenheiten schaden kaum, sehr unregelmäßige Teilnehmer bildeten keine Gewohnheit. Harkin u. a. 2016 (Psychological Bulletin, 138 Studien): Fortschritt festhalten verbessert die Zielerreichung (d = 0,40), stärker, wenn er aufgezeichnet wird; das Messen des Verhaltens ändert das Verhalten. Deshalb zählt die Leiste das Verhalten (Morgen gemacht) und nicht ein Ergebnis. Die 66 sind Tage mit Wiederholung, hier nur Werktage, also etwa 13 Wochen.
- **Zusatzblöcke (freiwillig, nach der Skill-Einheit):** Drei Blöcke, je etwa 5–6 Min. auf Stufe 1–3 (bis 9 Min. auf Stufe 4–5), im Wechsel A → B → C pro Trainingstag. Jeder beginnt mit einer Schulterübung, weil die Schulter in CrossFit am häufigsten betroffen ist (Übersicht Rodríguez u. a. 2020, PubMed 33322981: Schulter 6,7–40,6 %, unterer Rücken 12,9–36 %, Hand/Handgelenk 4–32,7 %, Knie 4,7–21,4 %).
  - **A Schulter und Griff:** Band-Außenrotation (angelehnt an das Schulterprogramm aus dem Handball, Andersson u. a. 2017, BJSM), Totes Hängen, Farmer Hold (Halten statt Tragen ist eine Annahme, weil es in der Box weniger Platz braucht). Griffkraft hängt mit geringerer Sterblichkeit zusammen (Cooper u. a. 2010, BMJ, PubMed 20829298; Zusammenhang, kein Beleg für Ursache).
  - **B Schulter, Rumpf, Handgelenk:** Band Pull-Apart, Seitstütz, Bird Dog (aus McGills „Big 3“, Belege schwach, aber einfach und sicher), Handgelenk-Curls mit Kurzhantel (Handgelenk-Belastung im Turnen, Übersicht PubMed 28902754).
  - **C Schulter, Beine, Gleichgewicht:** Scap Push-up, Einbeinstand mit geschlossenen Augen (Araújo u. a. 2022, BJSM: wer 10 Sek. auf einem Bein nicht schafft, hatte ein höheres Sterberisiko; Zusammenhang), Aufstehen ohne Hände (angelehnt an den Sitting-Rising-Test; Studie dazu nicht im Original geprüft), Pogo-Sprünge um 50 Bodenkontakte (Sprungtraining und Knochendichte am Oberschenkelhals, PubMed 38305252).
  - **Nicht drin:** Nordic Hamstring und Copenhagen Adduction (gut belegt, BJSM 2019 und Harøy u. a. 2019, aber vom Nutzer abgewählt), Waden- und Schienbeinheben (keine Belege für Vorbeugung).
  - **Stufen:** jede Übung mit 5 Stufen wie bei Mobility (Text und Dosis in `XL`), Start auf Stufe 3, änderbar unter Training → Zusatz über die bekannten Stufenknöpfe (`mob.lvl`).
  - **Tausch:** Block A fällt aus, wenn das WOD viel Zug hat (`wodLoad("pull")` ≥ 3) oder heute ein Zug-Skill dran ist; Block C fällt aus bei vielen Sprüngen im WOD (Punkte je Profil in `XJUMP` ≥ 2). Dann nimmt die App den nächsten passenden Block und sagt es („Getauscht: …“).
  - **Angebot:** auf dem Abschluss der Skill-Einheit („+ Zusatz anhängen“) und als Zeile in der Karte vor/nach der Stunde, sobald der Skill erledigt ist. Eigener Unterreiter „Zusatz“ unter Training mit allen Übungen (Figur, Anleitung, Fehler, Stufen, Video).
  - **Zählen:** nicht für Streak und Wochenziel, nicht in `mob.done`. Zählt nur, wenn alle Übungen bis zum Ende laufen. Karte „Zusatzblöcke“ unter Fortschritt (diese Woche, insgesamt), sobald einer gemacht ist.
  - **Daten:** neuer Schlüssel `mob.extra` = `{log:[{b, date, lv:{Übung:Stufe}}]}`, in der Sicherung; beim Einlesen ohne Dubletten nach Block und Tag zusammengeführt.
  - **11 neue Übungen** (`x_…` in `data/extra.js`), Figuren in `data/extrafigs.js`; Band-Außenrotation, Totes Hängen und Scap Push-up nutzen vorhandene Figuren.
- **Kleinigkeiten:** Im Ablauf steht bei Zusatzblöcken kein doppelter Satzzähler; der Hinweis „Übersprungen: zählt nicht für die Streak“ entfällt dort.

**Tests:** Syntaxprüfung aller Dateien, Rauchtest (Morgen-Karte 7 Uhr, Nachholen 13 Uhr, Fortschritt, Skill-Einheit mit anschließendem Zusatzblock A, Speicherung in `mob.extra`, Sicherung mit `anchor` und `extra`, Tausch A bei Zug-WOD und C bei Sprung-WOD, Wenn-dann-Satz ändern/ausblenden, Einlesen einer Sicherung mit `anchor` und `extra`). Klicktest: 1498 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK (Update 5.3 → 5.4 ohne Datenverlust). Nicht auf dem Pixel getestet.

---

## 5.3 – Neuer Reiter Training (19. Dez. 2026)

**In der App**
- Unter Training übst du zwei Skills im Wechsel, Stufe für Stufe, je etwa 10 bis 15 Minuten vor der Stunde. Sechs Leitern: Handstand Walk, Pistol, Toes-to-Bar, Bar Muscle-Up, Rope Climb sowie Overhead Squat und Snatch.
- Nach 6 Wochen oder einer fertigen Leiter schlägt die App ein neues Paar vor. Du kannst übernehmen, selbst wählen oder weitermachen wie bisher. Für OHS/Snatch trägst du deine Bestwerte ein, daraus rechnet die App die Gewichte.
- Jede Skill-Einheit läuft geführt mit Sätzen und Pausen. Was sauber war, stellst du mit − und + ein, die Zahl steht schon auf dem Ziel. Liegst du am Ziel, schlägt die App den Check für die nächste Stufe vor. Die Figuren im Ablauf sind größer.
- Das WOD trägst du jetzt auf „Heute“ ein. An Trainingstagen zeigt „Heute“ ab 1 Std. vorher Skill und Warm-up, danach den Cool-down.
- Trainingstage stellst du unter Einstellungen → Training ein. Mobility hat jetzt vier Unterreiter: Routinen, Programme, Übungen und Selbsttest. Skill-Einheiten zählen nicht für Streak und Wochenziel.

**Was geändert wurde und warum**
- **Skills ausgewählt nach Zielen und Engpässen des Nutzers** (Handstand Walk, Muscle-Up, Pistol als Ziele; Toes-to-Bar, Overhead Squat, Rope Climb als Engpässe). Sieben Skills in vier Belastungsgruppen (sechs mit Leiter, Ring Muscle-Up folgt später als eigene Leiter): Ziehen (Muscle-Up, Toes-to-Bar, Rope Climb), Drücken über Kopf (Handstand Walk), Beine einbeinig (Pistol), Langhantel über Kopf (Overhead Squat und Snatch als eine Leiter). **Immer zwei Skills aus verschiedenen Gruppen**, damit sich die Belastung verteilt (Wunsch des Nutzers: Übertraining, Ermüdung und Überlastung vermeiden). Grundlage: Ermüdung ist muskel- und aufgabenspezifisch, Fertigkeiten lernen sich unter Vorermüdung schlechter (eLife 2019, PMC6443347), deshalb frisch vor der Stunde und nicht zwei Skills derselben Gruppe. Start mit Handstand Walk und Pistol (Wunsch des Nutzers).
- **Leiter und Plan kombiniert:** Jede Leiter hat 6 Stufen mit einem prüfbaren Kriterium (wo stehe ich), jede Stufe eine feste Einheit (was trainiere ich). Eine Einheit pro Trainingstag, im Wechsel (Mo A, Mi B, Fr A, nächste Woche umgekehrt). Ein ausgefallener Tag verschiebt nichts, ein zusätzlicher Tag nimmt den nächsten Skill der Reihe.
- **Tausch nach WOD:** Belastet das WOD die Gruppe des geplanten Skills stark (Summe ≥ 3 Punkte, Punkte je WOD-Profil in `LOADP`, z. B. Handstand Push-up 3, Thruster 2 für „Drücken“), nimmt die App den anderen Skill und sagt es („Getauscht: …“).
- **Handstand Walk, Stufen:** 1 Wand und Ausstieg (30 Sek. Brust zur Wand, Radwende beidseitig), 2 Aufschwung (5 von 5, Fersen tippen leicht), 3 Gleichgewicht an der Wand (10 Schulter-Taps pro Arm, 3 × 5 Sek. frei nach Zehen-Lösen), 4 Frei halten (5 Sek. frei in 3 von 5), 5 Laufen zuverlässig (3 m in 4 von 5), 6 Rx-Strecke (7,5 m in 2 von 3). Stufe 4 bewusst mit 5 statt 10 Sek.: Zum Laufen reicht kurzes, kontrolliertes Gleichgewicht, Laufversuche gibt es ab Stufe 3 (in Stufe 2 zwei Bonusversuche), weil kontrolliertes Fallen nach vorn Teil des Laufenlernens ist. Die Radwende steht in Stufe 1, weil sicheres Aussteigen die Voraussetzung für freies Üben ist. Quellen: crossfit.com „Handstand Walking Rx Plan“, BoxRox „5-Step Progression“, Boxlife Magazine Handstand-Walk-Guide, Breaking Muscle (Handstand-Drills, Dusty Hyland Virtuosity-Serie), Human Kinetics „Drills for Improving Handstands“, Jim Bathurst (Performance Menu), Fitnessvolt, GMB, Gymnastics BC Strength and Conditioning Manual 2020.
- **Pistol, Stufen:** 1 Box hoch (5 pro Seite, Kniehöhe, 3 Sek. runter), 2 Box tief (halbe Höhe), 3 Mit Halt (volle Tiefe, Ring/Band nur leicht), 4 Mit Gegengewicht (5 pro Seite mit 5 kg, Ferse unten), 5 Frei (3 pro Seite), 6 WOD-tauglich (10 im Wechsel). Gegengewicht in der Einheit wählbar (2,5/5/7,5/10 kg), das Kriterium bleibt 5 kg. Scheibe unter der Ferse bis Stufe 4 erlaubt. Zusatz „Freies Bein im Sitzen halten“, weil der Nutzer das freie Bein und das Sprunggelenk als Grenze nannte. Quellen: StrongFirst „Pistol Assessment and Correction“, CrossFit Journal „Gymnailing It: Pistols and Overhead Squats“, TrainHeroic „How to get your first pistol squat“, elitefts (Single-Leg-Squat-Progressionen), Rep Fitness, Sweat, BarBend „Pistol Squat Progression for Beginners“, Breaking Muscle (Pistol-Progression, Flexibility Drills).
- **Toes-to-Bar, Stufen:** 1 Kip-Schwung (3 × 10 zwischen Bogen und Hohlkörper), 2 Knie hoch (10 Knie zur Brust im Rhythmus), 3 Erste T2B (5 Singles), 4 Am Stück (10 unbroken), 5 Länger (15 unbroken), 6 WOD-tauglich (3 × 12 unbroken, 60 Sek. Pause). Hohlkörper und Kip-Schwung vor dem Beinheben, weil der Rhythmus aus dem Schwung kommt und nicht aus der Hüftbeugung allein. Quellen: crossfit.com „Toes-to-Bar Rx Plan“ und „Ask a Coach: Toes-to-Bar“, theprogrm (T2B-Progression), Fitnessvolt (Toes-to-Bar), Boxlife Magazine „10 Tips for Toes-to-Bar“.
- **Bar Muscle-Up, Stufen:** 1 Grundlage (8 strikte C2B + 10 Dips), 2 Kip und C2B (3 × 5 Kipping C2B), 3 Hüfte zur Stange (3 × 5 Hüfte an die Stange + 3 × 5 Übergänge von der Box), 4 Mit Hilfe (3 × 3 mit Band oder aus dem Sprung), 5 Frei (3 Singles in 5 Versuchen), 6 WOD-tauglich (3 am Stück). Die Hilfestufe 4 ist eine eigene Stufe, weil der Nutzer sich nicht bei Stufe 3–4 sah und die Quellen den Übergang mit Band, Box oder Sprung als eigene Zwischenstufe führen. Erst Bar, Ring Muscle-Up später als eigene Leiter (Entscheidung des Nutzers). Quellen: crossfit.com „Bar Muscle-Up Rx Plan“, WODprep (BMU-Progressionen, BMU-Übergang), CrossFit BC „First Bar Muscle-Up Progression“, The Battle Bunker, GORNATION, BarBend „Muscle-Up Progressions“, Breaking Muscle „5-Step Bar Muscle-Up“, TrainHeroic (BMU).
- **Rope Climb, Stufen:** 1 Beinklemme (halbes Seil hoch und runter), 2 Rx sicher (3 auf 4,5 m in 3 Min.), 3 Effizient (3 direkt hintereinander, wenige lange Züge), 4 Griff und Zug (5 strikte L-Sit-Klimmzüge + 45 Sek. am Seil hängen), 5 Halb Legless, 6 Legless 4,5 m. Endpunkt Legless (Entscheidung des Nutzers). Stufe 4 als Kraft-Brücke vor Legless, weil ohne Beine Griff und Zug aus dem L-Sitz die Grenze sind. Quellen: crossfit.com „Rope Climb (Basket)“ und „Legless Rope Climb“, BoxRox (Legless Rope Climbs), nocsy.fr (Progression Legless).
- **Overhead Squat und Snatch, eine Leiter:** 1 Position mit Stab (5 OHS mit 3 Sek. Pause), 2 Leere Stange (Snatch Balance + OHS mit Pause), 3 Technik (5 × 2 Hang Squat Snatch bei 50 % des Snatch-Bestwerts), 4 OHS mit Last (3 × 3 mit Pause bei 75 % des OHS-Bestwerts), 5 Open-Rx leicht (25 Squat Snatches mit 40 kg in höchstens 5 Sätzen), 6 Open-Rx schwer (10 Squat Snatches mit 60 kg). Gemessen an Position und eigenen Gewichten (Entscheidung des Nutzers). Die Rx-Werte orientieren sich an den Open (25.3: 95 lb ≈ 43 kg; 23.3: Leiter 95/135/185/225 lb, 135 lb ≈ 61 kg) und sind auf Wunsch des Nutzers auf 40/60 kg gerundet. Stufe 3 rechnet das Gewicht aus dem Snatch-Bestwert (50 %, leicht genug für saubere Technik; Entscheidung des Nutzers), Stufe 4 aus dem OHS-Bestwert (75 %), jeweils auf 2,5 kg gerundet, Aufwärmsätze nur „leicht ansteigend“. Einheiten mit Langhantel etwa 15 Min. Quellen: Chad Vaughn (Breaking Muscle, Snatch-Technik), Catalyst Athletics „Ultimate Punch“ und Snatch Balance, NSCA Position Statement Weightlifting, games.crossfit.com Open 25.3 und 23.3 (Scorecard).
- **Bestwerte nur auf dem Gerät:** OHS- und Snatch-Bestwert gibt der Nutzer am Pfad von OHS/Snatch ein (`skills.best`). Ohne Wert steht in der Einheit „50 % vom Snatch-Bestwert“ bzw. „75 % vom OHS-Bestwert“. Keine Kraftwerte im Repository (Regel 9).
- **Paarwechsel:** Nach 6 Wochen mit demselben Paar (`SKPAIRWK`) oder wenn ein Skill die letzte Stufe erreicht hat, zeigt „Alle Skills“ einen Vorschlag: die zwei nicht fertigen Skills aus verschiedenen Gruppen, die am längsten nicht dran waren (nie geübte zuerst). Der Nutzer kann übernehmen, selbst wählen (wählt er zwei aus derselben Gruppe, ersetzt der zweite den ersten) oder weitermachen wie bisher (setzt die 6 Wochen neu). Stufen und Verlauf der alten Skills bleiben erhalten. Entscheidung des Nutzers: Die App schlägt vor, der Nutzer bestätigt.
- **32 neue Übungen mit Strichfigur** (Hang, Stütz, Barren, Seil, Stab und Langhantel), im Stil der bisherigen Figuren. Aufwärmen weiter aus vorhandenen Übungen (Schulterblatt-Klimmzüge, Hängen, Pass-Throughs, Schulter-CARs).
- **Startstufe wählt der Nutzer selbst** (keine Körper- oder Leistungsdaten im Repository). Am Pfad lässt sich jede Stufe antippen (Ziel) und mit „Hier weitermachen“ korrigieren.
- **Geführte Einheit:** gleicher Ablauf wie Mobility (Figur, Ausführung, typischer Fehler, Video-Suche), dazu Sätze, Pausen vor Satz 2 ff. und Zählknöpfe „Wie viele waren sauber?“. Aufwärmen aus vorhandenen Mobility-Übungen (Handgelenk-Wippen, Handballen-Lift-offs bzw. Knie-über-Zeh-Wippen), keine doppelte Struktur. Ansagen nur Dauer bzw. Wiederholungen, Pause und Seitenwechsel, ohne Hinschauen zusätzlich Name und Hinweis (Regel 8). Keine 5 Stufen pro Skill-Übung, die Stufe der Leiter legt die Variante fest. Unterbrechen und Fortsetzen wie bei Routinen (Zählung bleibt erhalten).
- **Check:** spätestens alle 4 Wochen, früher vorgeschlagen, wenn in der letzten Einheit mindestens 90 % der gezählten Wiederholungen in den Ziel-Übungen sauber waren. Beim Pistol müssen beide Beine bestehen. Kein Bestehen setzt die 4 Wochen neu.
- **Skill-Einheiten zählen nicht für Streak und Wochenziel** und stehen nicht in `mob.done` (Wunsch des Nutzers). Kein Lob-Bildschirm, stattdessen eine Zusammenfassung der Zählung.
- **Mobility-Engpass:** Ist im letzten Selbsttest ein Bereich, den der Skill braucht (Handgelenke bzw. Sprunggelenk/Hüftbeuger), unter Stufe 4, zeigt der Pfad einen Hinweis. Die Schwerpunkte bleiben beim Selbsttest.
- **Heute:** Das WOD wird auf Heute eingetragen (Wunsch des Nutzers, die Eingabe steht über der Empfehlung). Außerhalb der Trainingszeit an Trainingstagen steht sie unter der Empfehlung, damit morgens die Morgenroutine oben bleibt (Annahme, in der UX-Durchsicht zu prüfen). Ab 1 Std. vor der Stunde eine Karte „Vor der Stunde“ mit zwei Zeilen, die weiterleiten: Skill → Training, Warm-up → Mobility. Nach der Stunde (Annahme 60 Min.) oder nach dem Warm-up „Nach der Stunde“ mit Cool-down, Skill und Warm-up abgehakt. „Kein Training“ / „Doch Training“, an anderen Tagen „Heute zusätzlich Training“ (dann sofort „Vor der Stunde“, ohne Uhrzeit).
- **Einheitliche Unterreiter** (Wunsch des Nutzers): Mobility, Training und Einstellungen nutzen dieselbe Leiste oben. Mobility mit 4 Unterreitern, Programme jetzt eigener Unterreiter; Routinen zeigt nur noch Warm-up/Cool-down mit „Ändern“ für das WOD. Einstellungen aufgeräumt: Training (Trainingstage und Uhrzeit, Wochenziel, Schwerpunkte, Ansagen), App (Design, Was ist neu, Einführung, Streak-Regeln), Daten (Sicherung, Speicher).
- **Daten:** neue Schlüssel `mob.train` und `mob.skills`, beide in der Sicherung. Einlesen führt zusammen: höhere Skill-Stufe gewinnt, Einheiten und Checks ohne Dubletten, Trainingstage nur, wenn auf dem Gerät noch keine gesetzt sind. Ältere Sicherungen ohne diese Felder bleiben einlesbar. `MV` bekommt den Profilnamen `p`.
- **UI/UX-Durchsicht vor dem Merge** (Wunsch des Nutzers: ähnliche Apps, Best Practices und Standards recherchieren). Grundlage: GOWOD und Pliability (Routine-Länge vorher sichtbar, Dauer und Bereiche vor dem Start), Strong und Hevy (Satz mit einem Tipp bestätigen, Werte vorbelegt), Skill-Tree-Apps für Calisthenics (Stufen mit Voraussetzungen und Detailkarte, das hat die App schon), Apple HIG „Workouts“ (aktive Einheit auf einen Blick, das Wichtigste in einer fokussierten Ansicht), Material Design und Android-Barrierefreiheit (Tippflächen 48 dp, mindestens 8 dp Abstand, Unterreiter oben), WCAG 2.2 (2.5.8 Tippflächen mindestens 24 px, AAA 44 px; 1.4.3 Kontrast 4,5:1; 2.3.3 und Technik C39 `prefers-reduced-motion`), NN/g (Tabs für Navigation, Segment-Schalter zum Filtern), web.dev/MDN PWA-Best-Practices (Safe Areas, eigenes Offline-Verhalten). Eigene Messung aller Hauptansichten im hellen und dunklen Design: Kontrast überall ausreichend (bis auf deaktivierte Knöpfe, die ausgenommen sind), vier Tippflächen unter 44 px, Schrift der Wochenleiste 11–12 px, im Ablauf abgeschnittene Knöpfe auf hohen Bildschirmen.
  - **Ablauf in der Box:** Figur etwa doppelt so groß (bis 240 px). Der freie Platz unten (gedacht für den Ton-Knopf der Artifact-Ansicht, Abschnitt 9 in CLAUDE.md) entfällt, weil die App nur noch als PWA läuft. Zählen über − und + (64 px) statt eines Knopfs pro Zahl (bis zu 16 Knöpfe bei 15 Wiederholungen), vorbelegt mit dem Ziel: „Fertig“ ohne Änderung zählt alle als sauber (Muster aus Strong/Hevy). „Weiter“ überspringt weiterhin ohne Zählung. Beim Zählen stehen Figur und Zahl nebeneinander, damit auf jedem Bildschirm alles ohne Scrollen sichtbar bleibt. Hinweise (Toast) erscheinen im Ablauf ganz oben statt über dem Übungsnamen. Der Ablauf kann bei sehr kleinen Bildschirmen scrollen statt Knöpfe abzuschneiden.
  - **Einheitlichkeit:** Heute/Fortschritt nutzt dieselbe Unterreiter-Linie wie Mobility, Training und Einstellungen. Segment-Schalter bleiben nur dort, wo gefiltert wird (Übungen, Warm-up/Cool-down, Selbsttest/Verlauf). Seitentitel „Heute“ statt „Mobility Routine“ (App-Name bleibt im Manifest). „Einheit jetzt starten“ statt „Einheit trotzdem starten“, die Dauer steht in der Zeile über der Stufe, der Knopf bleibt einzeilig.
  - **Mindestgrößen:** Kreise der Körperkarte mit unsichtbarer Tippfläche von etwa 46 px (sichtbar gleich groß), Uhrzeit-Feld und Wochenziel −/+ mindestens 44 px, Gegengewicht-Knöpfe 44 px, Schrift der Wochenleiste und der Übungs-Schlagworte 13 px, bei „Bewegung reduzieren“ auch keine Übergänge bei Toast und Knöpfen.
  - **Training-Seiten:** Der Bestwert steht in der aktuellen Stufe, und nur der, den die Stufe braucht (Stufe 3 Snatch, Stufe 4 OHS), statt als eigene Karte unter dem Pfad. Ein fälliger Paarwechsel steht unter „Alle Skills“ ganz oben.
- **Aufräumen vor dem Merge** (Wunsch des Nutzers: Redundanzen und Dopplungen suchen, verschlanken ohne Funktion einzubüßen). Geprüft: doppelt definierte oder unbenutzte Funktionen und Variablen (keine), Knöpfe ohne Handler und Handler ohne Knopf, doppelte CSS-Regeln, doppelte Übungsnamen, Skill-Übungen ohne Verwendung (keine), Übungen ohne Figur (nur die Atmung, gewollt), Dateiliste im Service Worker (vollständig), mehrfach vorkommende Texte (keine). Bewusst doppelt gelassen, weil verschiedene Aufgaben: Ansage im Ablauf und in den Einstellungen, Wochenziel einstellen (Einstellungen) und Stand ansehen (Fortschritt), WOD-Eingabe auf Heute und „Ändern“ unter Routinen.
  - **Fehler behoben:** Der Knopf „Dauerhaft speichern anfordern“ (Einstellungen → Daten, nur sichtbar bei „Nicht aktiv“) hatte seit 5.0 keine Funktion. Jetzt fragt er den Browser und meldet das Ergebnis. Die Wochenleiste im Training nutzte dieselbe CSS-Klasse wie die Streak-Wochenleiste unter Fortschritt und verstellte deren Kästchen; sie heißt jetzt `skweek`.
  - **Verschlankt:** fünf Knopf-Handler aus früheren Versionen entfernt (`eyes`, `eyesset`, `voice`, `voiceset`, `wmode`, ersetzt durch `vmode`/`vmset` und die Unterreiter). 19 doppelt vorhandene CSS-Regeln zusammengeführt (etwa 1 KB weniger). Unter Mobility → Routinen gab es ohne eingetragenes WOD zwei Knöpfe für dasselbe; „Eintragen“ entfällt, „WOD eintragen“ bleibt, „Ändern“ erscheint, sobald ein WOD eingetragen ist. Die Skill-Übung „Knie zur Brust“ heißt jetzt „Knie heben im Hang“, damit sie nicht mit der gleichnamigen Dehnung verwechselt wird.
  - **Prüfung:** Bildvergleich aller Hauptansichten (11 Ansichten, hell und dunkel) vor und nach dem Aufräumen: pixelgleich bis auf die zwei gewollten Stellen (Streak-Wochenleiste wieder wie in 5.2, ein Knopf weniger unter Routinen).
- Im Ablauf steht bei Skill-Sätzen nur noch „Satz 2 von 3“, nicht zusätzlich „2 von 3“.
- Neue Dateien `data/skills.js`, `data/skillfigs.js`, `js/training.js` (in `index.html` und `FILES` in `sw.js`), `VERSION` 5.3. Einführung um „Training“ ergänzt.

**Tests**
- Syntax: `node --check` für alle Skripte und `sw.js`, ohne Fehler.
- UI/UX: Bildschirmfotos bei 412 × 915 und 390 × 740 (Ablauf mit Zählen, Mobility-Ablauf, Heute, Fortschritt, OHS-Pfad, Alle Skills mit fälligem Paar, Körperkarte, Einstellungen). Zählen: − setzt 8 auf 7, „Fertig“ ohne Änderung speichert das Ziel. Körperkarte: Antippen wählt den Bereich. Keine JavaScript-Fehler.
- Durchlauf der neuen Leitern: ganze Einheiten Toes-to-Bar (Stufe 3) und OHS/Snatch (Stufe 5, mit 40 kg), Bestwert eintragen, Paar fällig nach 6 Wochen mit „Vorschlag übernehmen“, „Paar wählen“. Keine JavaScript-Fehler. Figuren-Übersicht aller neuen Übungen geprüft.
- Durchlauf im Browser mit fester Uhrzeit (Mo 16:20, Mo 18:30, Mo 7:30, Di 12:30): Startstufe wählen, Pfad, Gegengewicht, ganze Handstand-Walk-Einheit mit Zählen, Zusammenfassung, Check bestanden → Stufe 3, Karte „Vor der Stunde“ mit abgehaktem Skill, „Nach der Stunde“, Einstellungen → Training. Keine JavaScript-Fehler.
- Sicherung: Ausgeben, auf leerem Gerät einlesen (Stufen, Einheiten, Checks, Trainingstage, Uhrzeit übernommen, nach Neuladen erhalten), zweimal einlesen ohne Dubletten, Sicherung aus 5.2 ohne neue Felder eingelesen.
- Klicktest (um Training, Einstellungen-Unterreiter, Programme, Check, Übungen, Startstufe, zusätzliches Training, Trainingstag, Paarwechsel, „Paar wählen“, OHS-Pfad mit Bestwerten und T2B-Übungen erweitert): 1459 Knöpfe, 973 mit Änderung, `errors: []`. „NO CHANGE“ wie bisher bei schon gewählten Unterreitern, Knöpfen in zugeklappten Bereichen und schon gewähltem Gegengewicht.
- `python3 pwatest.py`: ALLE TESTS OK, darunter das echte Update 5.2 → 5.3 mit allen Daten. Angepasst: Sicherungstest erlaubt die neuen Felder `train` und `skills`, der Sicherungsknopf liegt jetzt unter Einstellungen → Daten.
- Nicht getestet: auf dem Pixel (Darstellung, Uhrzeit-Feld in Firefox, Ansagen in der Skill-Einheit, Zählknöpfe mit dem Daumen in der Box).

---

## 5.2 – Neue Aufteilung (19. Dez. 2026)

**In der App**
- Unten gibt es jetzt nur noch zwei Reiter: Heute und Mobility.
- Unter Mobility findest du oben Routinen (Warm-up, Cool-down und die 6-Wochen-Programme), Übungen und Selbsttest.
- Die App merkt sich, welchen Bereich unter Mobility du zuletzt offen hattest.
- Bald kommt ein dritter Reiter dazu: Training mit Skills für die Box.

**Was geändert wurde und warum**
- Vorbereitung für den Ausbau zum CrossFit-Trainingsbegleiter. Struktur nach Vorschlag des Nutzers: **Heute** (alles, was heute ansteht), **Mobility** (alles Bisherige), **Training** (Skills, später PRs). Mit fünf Reitern wäre für Training kein Platz mehr gewesen. Variante a gewählt: Bis 5.3 nur zwei Reiter, der Reiter Training kommt erst mit Inhalt.
- Mobility hat drei Unterreiter: **Routinen** (Warm-up/Cool-down zum WOD wie bisher, darunter die 6-Wochen-Programme), **Übungen**, **Selbsttest**. Warm-up/Cool-down und Programme liegen zusammen, weil beides Routinen sind, die man startet. Die Unterreiter von Mobility sehen anders aus (Linie unter dem gewählten Reiter) als die Umschalter innerhalb einer Seite (z. B. Warm-up/Cool-down, Test machen/Verlauf), damit die zwei Ebenen nicht verwechselt werden.
- Die Einstellungen bleiben am Zahnrad. „Heute“ mit dem Unterreiter „Fortschritt“ bleibt unverändert.
- Alle Verweise in der App führen an die neue Stelle: „Mehr“ → Programm springt unter Mobility → Routinen direkt zu den Programmen, „Zum WOD“ öffnet Routinen, „Selbsttest fällig“ und die Einführung öffnen den Selbsttest. Technisch lenkt `render()` die alten Ziele (`wod`, `plans`, `ex`, `test`) auf `tab="mob"` mit dem passenden Unterreiter um. So blieben alle bestehenden Knöpfe unverändert.
- Der Warm-up-Teil steht in einem eigenen Abschnitt, damit der klebende Umschalter Warm-up/Cool-down beim Weiterscrollen nicht über den Programmen stehen bleibt.
- Texte der Einführung angepasst („unter Mobility, Routinen“ statt „unter Workout“ bzw. „unter Programme“).
- Daten und Sicherung unverändert. Neu ist nur der Gerätewert `mob.sub.mob` (zuletzt gewählter Unterreiter), wie die anderen Unterreiter nicht in der Sicherung.
- `sw.js`: `VERSION` 5.2. Keine neuen Dateien.
- CLAUDE.md: Trainingszeit korrigiert (Mo/Mi/Fr jeweils 17 Uhr, Skills vorher in der Box), Navigation und Pläne für 5.3 eingetragen.

**Tests**
- Syntax: `node --check` für alle Skripte und `sw.js`, ohne Fehler.
- Vergleichstest 5.1 gegen 5.2: 419 Einträge, 59 Unterschiede, alle gewollt: `sub` (neuer Wert `mob`), `INTRO` (Text), `render` (Umlenkung), der Speicher (`mob.sub` mit `mob`) und 48 Ansichten unter Mobility. Für jede dieser Ansichten steckt das HTML von 5.1 **unverändert** in der neuen Ansicht, nur die Unterreiter (und bei Routinen die Programme darunter) kommen dazu. Heute, Fortschritt, Einstellungen, Routinen-Inhalte, Empfehlung und geführter Ablauf: 0 Unterschiede. Keine JavaScript-Fehler.
- Sichtprüfung per Bildschirmfoto (Pixel-Breite): Mobility → Routinen, Selbsttest, Sprung von „Mehr“ → Programm zu den Programmen, Weiterscrollen ohne klebenden Umschalter über den Programmen. Unterreiter wird nach Wechsel zu Heute und zurück gemerkt.
- `python3 pwatest.py`: ALLE TESTS OK, darunter das echte Update 5.1 → 5.2 mit allen Daten.
- Klicktest: 1207 Knöpfe, 808 mit Änderung, `errors: []`. Neue „NO CHANGE“ sind die schon gewählten Unterreiter (jetzt in jeder Mobility-Ansicht) und Knöpfe in zugeklappten Bereichen (Stufen, Körperkarte, Bewertung). Nachgeprüft: Der Test tippt bei unsichtbaren Knöpfen mit `force` auf eine Stelle, die in der unteren Leiste liegt. Bei 5.1 lag dort oft „Workout“ oder „Programme“ (zählte als Änderung), bei 5.2 liegt dort meist „Heute“ (keine Änderung). Kein Fehler der App.
- Nicht getestet: auf dem Pixel (Darstellung der Unterreiter, Daumenreichweite). Erwartet: Nach dem Update erscheint „Was ist neu“ mit 5.2, der zuletzt gewählte Unterreiter ist zunächst Routinen.

---

## 5.1 – Umbau im Hintergrund (19. Dez. 2026)

**In der App**
- Der Code der App ist jetzt auf mehrere Dateien verteilt. Das macht neue Funktionen leichter.
- Für dich ändert sich nichts: Aussehen, Routinen und deine Daten bleiben gleich.

**Was geändert wurde und warum**
- Die eine `index.html` mit rund 3.150 Zeilen wurde auf Themen-Dateien verteilt, **ohne Build-Schritt** (Entscheidung des Nutzers). `index.html` ist nur noch das Gerüst (51 Zeilen) und lädt `css/app.css` und 16 Skripte als normale `<script src>`, keine ES-Module. So läuft der Klicktest weiter direkt mit der Datei (`file://`), und alle Skripte teilen sich wie bisher den globalen Namensraum.
- Dateien: `css/app.css`, `js/core.js`, `data/figures.js`, `data/exercises.js`, `data/tests.js`, `data/wod.js`, `data/programs.js`, `data/changelog.js`, `js/routine.js`, `js/selftest.js`, `js/progress.js`, `js/programs.js`, `js/views.js`, `js/backup.js`, `js/guide.js`, `js/events.js`, `js/pwa.js`. Grund für etwa 16 statt 10 Dateien: Neue Funktionen wie Skill-Leitern oder Trainingstagebuch sollen eigene Dateien bekommen und nicht in eine große Datei wachsen.
- Der Code selbst ist unverändert. Ein Skript hat jede Anweisung einzeln verschoben und dabei die Ladereihenfolge geprüft: Funktionen dürfen überall stehen, Anweisungen, die beim Laden laufen, brauchen alles aus früher geladenen Dateien. Drei Stellen hängen von der Reihenfolge ab und sind in den Dateiköpfen vermerkt:
  - Die Skill-Programme (`PLANS`) rechnen mit den Bereichsprofilen vor dem Nachtrag aus 3.6. Der Nachtrag steht deshalb am Ende von `data/programs.js`.
  - Beim allerersten Start werden die Abzeichen gezählt, bevor `BADGES.push` die Abzeichen aus 2.3 ergänzt (`js/progress.js`).
  - `tfig` wird für die Test-Figuren aus 3.6 überschrieben, das muss nach der Funktion stehen (`js/selftest.js`).
- Nachträge zu Übungen und Figuren (3.2, 3.6, 4.2) stehen jetzt bei den Grunddaten, in der Reihenfolge ihrer Versionen. Die Reihenfolge der Einträge in `EX`/`META` beeinflusst die Auswahl in Routinen und bleibt deshalb gleich.
- `sw.js`: `VERSION` 5.1, alle neuen Dateien in `FILES` (35 Dateien im Offline-Speicher). Schriftpfade im CSS lauten jetzt `../fonts/`.
- Neuer Test `vergleichstest.js` (Node-Playwright) für Umbauten ohne sichtbare Änderung. `pwatest.py` prüft zusätzlich ein echtes Update von der zuletzt veröffentlichten Version aus git, ob jede Datei aus `index.html` im Offline-Speicher liegt, und dass der Code keine fremden Adressen lädt.
- CLAUDE.md: Datei-Karte statt Zeilen-Karte, Regeln zur Ladereihenfolge, nächste Ziele.

**Tests**
- Syntax: `node --check` für alle 16 Skripte und `sw.js`, ohne Fehler.
- Vergleichstest 5.0 gegen 5.1 (vor dem Changelog-Eintrag): 417 Einträge, **0 Unterschiede**. Verglichen wurden 112 globale Variablen (alle Übungen, Stufen, Figuren, Tests, Programme, Bewegungen, Abzeichen), der Quelltext aller 202 Funktionen, die Routinen und die Empfehlung auf „Heute“ für 2 Datenstände (leer und mit Verlauf) zu 3 Zeitpunkten, das HTML von 12 Ansichten, der geführte Ablauf und der Speicher nach dem Start. Keine JavaScript-Fehler, auch nicht beim ersten Start ohne Daten.
- Bildvergleich 5.0 gegen 5.1 (Heute hell und dunkel, Workout, Übungen, Selbsttest, Programme, Einstellungen, geführter Ablauf): pixelgleich bis auf „Version 5.1“ in den Einstellungen.
- `python3 pwatest.py`: ALLE TESTS OK, darunter das echte Update 5.0 → 5.1. Danach liegt nur noch der Speicher `mobility-5.1` vor, alle Daten sind erhalten, die App startet offline vollständig.
- Klicktest: 1138 Knöpfe, 762 mit Änderung, `errors: []`. Von den 25 „NO CHANGE“ sind 24 dieselben wie bei 5.0. Getauscht haben „Text einlesen“ und „Design: Automatisch“. Einzeln je dreimal in 5.0 und 5.1 nachgeprüft, verhalten sich beide Knöpfe in beiden Fassungen gleich. Die Abweichung kommt vom Timing im langen Testlauf (50 ms Wartezeit).
- Nicht getestet: das Update auf dem Pixel selbst. Erwartet: Beim ersten Öffnen nach der Veröffentlichung lädt die App 5.1 im Hintergrund, beim nächsten Öffnen oder bei der Rückkehr aus dem Hintergrund erscheint „Was ist neu“ mit Version 5.1.

---

## 5.0 – Als App installierbar (19. Dez. 2026)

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
- In der Testumgebung nicht testbar (kein Gerät, kein Firefox in der Testumgebung): Installation und Symbol auf dem Pixel 10 Pro, Verhalten von Firefox für Android (Rückfrage bei `persist()`, Download der Sicherungsdatei, Sprachansagen über die Android-Sprachausgabe, Wake Lock/NoSleep) und GitHub Pages selbst.
- Nachgeprüft auf dem Pixel 10 Pro (19. Dez. 2026, durch den Nutzer): GitHub Pages läuft, Installation klappt, Firefox fragt nach dauerhaftem Speicher, danach „Aktiv“. Bildschirm bleibt an, deutsche Sprachansage, Offline-Start. Noch offen: Sicherung als Datei aus der installierten App.

**Quellen**
- Web App Manifest: https://developer.mozilla.org/de/docs/Web/Progressive_web_apps/Manifest
- Maskable Icons, sichere Zone: https://web.dev/articles/maskable-icon
- Service-Worker-Lebenszyklus, `skipWaiting`, Update-Prüfung: https://web.dev/articles/service-worker-lifecycle
- `navigator.storage.persist()`: https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist
- Fontsource Barlow / Barlow Condensed (SIL Open Font License 1.1): https://fontsource.org/fonts/barlow
- NoSleep.js 0.12.0 (MIT): https://github.com/richtr/NoSleep.js

---

# Versionen 1.0 bis 4.3 (Kurzfassung)

Vor der installierbaren App. Hier stehen nur Entscheidungen, Gründe und Quellen, die noch gelten. Die ausführliche Fassung liegt in der Git-Historie (Stand 5.10).

## 4.3 – Zwei Schwerpunkte aus dem Selbsttest (17. Dez. 2026)
- Die zwei schwächsten Bereiche des letzten Tests werden Schwerpunkte, ohne Bonus für die hintere Kette. Lesen mehrere Tests denselben Bereich ab, zählt der Durchschnitt. Ab Stufe 4 kein Schwerpunkt.
- Gleichstand nach CrossFit-Nutzen: hintere Kette, Schulter, Hüftrotation, Hüftbeuger, BWS, Sprunggelenk, Adduktoren, Gesäß, Oberschenkel vorn, unterer Rücken, Handgelenke, Nacken. Eigene Einschätzung, kein Studienwert.
- Von Hand änderbar bis zum nächsten Test: Wahlmöglichkeit bringt weniger Abbrüche und mehr Dranbleiben (Meta-Analyse Carlisle u. a., Health Psychology Review 2021). Gegenbefund: Die kleine CHOICE-Studie (77 Personen) fand keinen Effekt auf die Motivation.
- Zeit: Ziel 8 Min. pro Seite und Woche je Schwerpunkt, feste Dehnungen je 60 Sek. pro Seite (Morgenroutine 1, Cool-down 1/3/4 bei 5/10/15 Min., Ruhetag-Einheit 3). Übrige Bereiche nur Anzeigeziel 5 bzw. 3 Min., weil 12 × 10 Min. nicht in rund 65 Min. Übungszeit pro Woche passen. Pragmatisch gewählt. Folge: Bereiche ohne Schwerpunkt bekommen oft nur 0 bis 4 Min.

## 4.2 – Mehr für die hintere Kette (17. Dez. 2026)
- Feste Haltezeit für den Schwerpunkt. Dehnminuten zählen pro Seite statt links und rechts addiert (Einträge davor nicht umgerechnet). Grund: Ingram u. a., Sports Medicine 2025, kein Zusatznutzen über 10 Min. pro Muskelgruppe und Woche.
- Neu „Kraft in der Dehnung“ (Kürzel S): RDL mit Langhantel, 4 × 8 langsam, 2-mal pro Woche, nur Box, zählt für die Streak. Studie: PMC11212372 (18 Personen, Straight-Leg Deadlift und Jefferson Curl, 3-mal pro Woche, 4 bis 8 Sätze, RPE 8, +6,6 cm Sit and Reach nach 8 Wochen). Der Umfang der App ist kleiner. Technik: NASM, NSCA, E3 Rehab. „Ein Viertel des Deadlift-Maximums“ zum Einstieg ist eine vorsichtige Schätzung.
- Cool-down als eigene Routine C (vorher beide W). Unterbrochene Routinen am selben Tag fortsetzen. Timer nach der Uhr: War die App eingefroren, zählt höchstens die laufende Übung zu Ende.
- Streak-Pause (höchstens 90 Tage am Stück). Bewegte Figuren, größere Kreise auf der Körperkarte.

## 4.1 – Kürzerer Selbsttest (17. Dez. 2026)
- 11 Schritte mit 13 Bewertungen statt 15 Tests: Thomas-Test liest Hüftbeuger und Oberschenkel vorn (ersetzt Couch Stretch und Ferse zum Gesäß), 90/90 liest Hüftrotation und Gesäß (ersetzt Figur 4 im Sitzen). Wand-Reach entfällt, weil der Overhead Squat die Arme über Kopf mitprüft und zuhause keine freie Wand ist.
- Alte Ergebnisse bleiben gespeichert und zählen im alten Prozentwert mit.
- Check-in nur noch über die Körperkarte.

## 4.0 – Entschlackt (17. Dez. 2026)
- „Heute“ zeigt eine Empfehlung statt vier Kacheln, der Rest steht unter „Mehr“. Die Programm-Einheit kommt nach der Morgenroutine, weil Programme für 3 Einheiten pro Woche gedacht sind.
- **Entfernt, weil kaum genutzt:** eigene Routinen, Squat-Videos, Favoriten, gesperrte Übungen. Ältere Sicherungen bleiben lesbar, die Felder werden ignoriert.

## 3.6 – 4 neue Körperbereiche (17. Dez. 2026)
- Unterer Rücken, Gesäß, Oberschenkel vorn und Nacken, zusammen 12 Bereiche. 12 neue Übungen, 4 neue Tests, 4 neue Programme (20).
- Unterer Rücken bewusst sanft, ohne schwere Endpositionen. Kopfkreise nur vorn. Nackenrotation: Kinn bis zur Schulter entspricht etwa 80° und gilt als normal. „Ferse zum Gesäß“ war an den Ely-Test angelehnt.
- Check-in wirkt stärker: 2 bis 3 passende Übungen in der Morgenroutine.

## 3.4 und 3.5 – Atemübung (16. Dez. 2026)
- Atem-Abschluss flexibel 1 bis 2 Min.: Die App plant erst die Übungen, die übrige Zeit geht in 10-Sekunden-Schritten an die Atmung.

## 3.3 – 5 Stufen (16. Dez. 2026)
- Übungen und Tests mit 5 statt 3 Stufen, automatisch umgerechnet (Übungen: Leicht → 2, Mittel → 3, Schwer → 4, Tests: Rot → 1, Gelb → 3, Grün → 4). PAILs/RAILs ab Stufe 4. Schwachstelle = Stufe 1 bis 3, ohne Test gilt Stufe 3.
- Knee-to-Wall: 10 cm gilt in der Literatur als normal, unter 4 cm als deutlich eingeschränkt.

## 3.2 – 15 neue Übungen (16. Dez. 2026)
- Bewusst kein Waden-Ausrollen: Nach mehrwöchigem Rollen wurde nur der Oberschenkel beweglicher, nicht die Wade (Meta-Analyse Konrad u. a., Sports Medicine 2022).
- Abwechslung: Übungen der letzten 3 Tage kommen seltener dran.

## 3.0 und 3.1 – Neues Design, Versionshistorie (16. Dez. 2026)
- Umbau nach Abgleich mit Material Design 3, Apple-Richtlinien für Workouts, Nielsen Norman Group, pliability, Apple Fitness und Duolingo: Zeit-Ring, „Als Nächstes“, Figur immer sichtbar, eine Karte „Heute dran“.
- Streak-Schutz: 1 pro erreichtem Wochenziel, höchstens 2.
- „Was ist neu“ nach jedem Update, gesehene Version in `mob.ver`.

## 2.0 bis 2.3 – Dranbleiben (Dez. 2026)
- 2.3: Lob-Bildschirm nach jeder vollständigen Routine, 36 Abzeichen, 10 Sek. Vorbereitung auch vor der ersten Übung.
- 2.2: Umschalter Zuhause/Box, 10 Sek. Pause bei jedem Wechsel (Ohne Hinschauen 15 Sek.), **Takt-Töne entfernt**.
- 2.1: täglich wechselnde Routinen, Check-in, 16 Programme über 6 Wochen, Gelenkkreise, PAILs/RAILs, „Ohne Hinschauen“, Dehnminuten pro Bereich.
- 2.0: Streak, Wochenziel, Abzeichen, Sicherung. Eine Routine zählt nur, wenn alle Übungen bis zum Ende laufen.

## 1.0 und 1.1 – Anfang (Dez. 2026)
- 1.0: kostenloser Ersatz für GOWOD, geführte Routinen mit Timer, Ansage nur für Dauer und „Seite wechseln“.
- 1.1: Warm-up und Cool-down zum WOD (118 Übungen von crossfit.com), Selbsttest mit 11 Tests.

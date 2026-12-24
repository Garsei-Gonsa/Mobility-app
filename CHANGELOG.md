# Mobility Routine – Versionshistorie und Changelog

App: über GitHub Pages unter `/mobility-app/`, installiert als PWA in Firefox (ab 5.0). Bis 4.3 lief sie als claude.ai-Artifact.
Diese Datei ist die ausführliche Fassung. In der App steht unter Einstellungen → Über die App → „Was ist neu“ eine Kurzfassung (`var CHANGELOG` in `data/changelog.js`, bis 5.0 in `index.html`).

Hinweis zu den Daten: Für die Versionen ab 12. Dezember 2026 stammen die Daten aus der Veröffentlichungshistorie der App. Die Versionen 1.0 bis 2.0 wurden nachträglich zusammengefasst; der genaue Tag ist dort nicht mehr bekannt.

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
- **Grundlage:** Everett (S. 157–176, 207–212, 356), Rippetoe (S. 116, 313–315), Soriano u. a. 2019 ([PMC6548056](https://pmc.ncbi.nlm.nih.gov/articles/PMC6548056/)) für die Reihenfolge, [Soriano u. a. 2024](https://eprints.chi.ac.uk/id/eprint/7743/) für das Verhältnis der Lifts, [PMC11433488](https://pmc.ncbi.nlm.nih.gov/articles/PMC11433488/) für die Stabilität im Split. Einschätzung der Belege in `IDEEN.md`. Die Leiter selbst ist nicht in einer Studie geprüft.
- **Außenrotation mit Drücken** (`sk_erpress`): nach Squat University. Dort einarmig, 10 × 5 Sek. Halten. Hier beide Arme zugleich und 3 Sek., damit das Aufwärmen bei etwa 2 Min. bleibt.
- **Überkopf-Check** (`ohView`, `OHR`): „Supine Lat Stretch Screen“ nach Squat University und Gray Cook. Arme am Boden mit angezogenen Knien: Latissimus eher frei. Erst mit gestreckten Beinen am Boden: Latissimus wahrscheinlich. Sonst zuerst Brustwirbelsäule, dann Latissimus und Brust. Danach gleich noch einmal prüfen. Grober Test, nicht im Selbsttest, damit alte Prozentwerte vergleichbar bleiben.
- **Bestwerte:** `skills.best` bleibt der aktuelle Wert, neu ist `skills.bestLog` mit Verlauf. OHS und Snatch aus älteren Versionen bleiben und stehen nach der ersten Änderung als „ohne Datum“ im Verlauf. Gleicher Tag ersetzt den Eintrag. Leeren entfernt nur den aktuellen Wert. Die App rechnet mit OHS, Snatch, Push Press, Push/Power Jerk und Split Jerk, die anderen sieben sind zum Nachsehen. Der RDL behält sein eigenes Gewicht.
- **Sicherung:** Verlauf und Überkopf-Check werden ohne Dubletten zusammengeführt, ältere Sicherungen bleiben lesbar.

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

**Tests:** PWA-Test: ALLE TESTS OK, mit echtem Update von 5.6. Gezielte Prüfungen: Stufen, Seitenwechsel, Reihenfolge und Dauer von Block C, Schmerz-Seite mit beiden Wegen und Zurück-Taste, gespeicherte Split-Squat-Stufe. Klicktest: 1558 Bedienelemente, `errors: []`. Nicht auf dem Pixel getestet.

---

## 5.6 – Handstand öfter, Rudern im Zusatz (24. Dez. 2026)

**In der App**
- Ist der andere Skill dran, kannst du am Ende der Einheit 5 Min. Handstand anhängen, passend zu deiner Stufe. Freiwillig, und nicht bei viel Drücken über Kopf im WOD.
- Zusatzblock B: Ring Rows statt Band Pull-Aparts, mit fünf Stufen. An Tagen mit viel Zug bleiben die Pull-Aparts.
- Tiefe Hocke und Overhead Squat: neuer Hinweis, erst Stand und Knie zu prüfen und dann zu dehnen.
- Aufwärmen vor OHS/Snatch: Brustwirbelsäule und tiefe Hocke kommen dazu, wenn der Selbsttest dort eine Schwäche zeigt.

**Was geändert wurde und warum**
- **Anlass:** Runde 2 aus `IDEEN.md` (dort stehen Seitenzahlen und Einschätzung der Belege). Alle offenen Punkte hat der Nutzer vorher entschieden.
- **5 Min. Handstand** (`HSMINI`, `PROGS.H`): Knopf auf dem Abschluss der Skill-Einheit neben dem Zusatzblock. Stufe 1 Halten an der Wand und Ausstieg, Stufe 2 Aufschwünge und Gewicht verlagern, ab Stufe 3 Aufschwünge und Zehen von der Wand lösen. Entfällt ab `SKSWAP` Punkten Druck im WOD (wie beim Skill-Tausch), ohne gewählte Handstand-Stufe und wenn Handstand Walk nicht zum Paar gehört. Keine Erinnerung, kein Punkt in „Dein Tag“. Komplett gelaufene Einheiten stehen in `mob.skills.mini` und im Verlauf (Training → HSW → Übungen), nicht in `skills.log`, damit sie weder den Check noch den Wechsel der Skills beeinflussen. Grundlage: Overcoming Gravity, Kalym, Hänninen u. a. 2025 (vergleicht keine Häufigkeiten). Belege: schwach. 30 Sek. Handgelenke am Anfang, Sätze und Pausen sind eine eigene Setzung.
- **Ring Rows** (`x_ringrow`): Waagerechtes Ziehen mit Last fehlte. Tausch gegen Pull-Aparts nach derselben Regel wie Block A (`xPullWhy`, `XPULLALT`). Grundlage: Overcoming Gravity, Everett, Rippetoe, Kalym. Belege: mittel für Kraft allgemein, keiner für weniger Schulterverletzungen (PMC12099121). Je flacher der Körper, desto schwerer, Füße erhöht als schwerste Form: [CrossFit](https://games.crossfit.com/article/ring-row-beginning-pulls-rings), [Invictus](https://invictusfitness.com/blog/case-for-ring-rows) (nur Suchzusammenfassung gelesen). Winkel, Wiederholungen und Pausen sind ein eigener Entwurf.
- **Hinweis „Tiefe“** (`EX[id].tip`) bei `squathold`, `sk_ohspvc` und `sk_ohs`, in der Übungsansicht und unter „Ausführung anzeigen“. Nur Text, weil der Selbsttest keinen eigenen Hocke-Test hat. Grundlage: Rippetoe, Everett (Trainererfahrung). Belege: schwach.
- **Aufwärmen OHS/Snatch** (`prepIf`): `rollts` bei Brustwirbelsäule unter Stufe 4, `squathold` mit Gewicht abwechselnd auf einem Knie bei Sprunggelenk unter Stufe 4, je 45 Sek. Ohne Selbsttest bleibt alles wie bisher. Grundlage: Everett, PMC7276781 (klein). Belege: schwach bis mittel.

**Tests:** Klicktest 1529 Bedienelemente, `errors: []`. PWA-Test: ALLE TESTS OK, mit echtem Update von 5.5. 24 gezielte Prüfungen (Angebot, Sperre bei Druck im WOD, Unterbrechen, Verlauf, Sicherung alt und neu, Tausch der Ring Rows, Aufwärmen je nach Selbsttest). Nicht auf dem Pixel getestet.

---

## 5.5 – Mehr Kraft in der Dehnung (24. Dez. 2026)

**In der App**
- Kraft in der Dehnung: Die App merkt sich dein RDL-Gewicht, rechnet den Aufwärmsatz aus und schlägt nach sauberen 4 × 8 die nächsten 2,5 kg vor. Die Pause ist jetzt 2 Min., zusammen etwa 10 Min.
- Cool-down mit 10 oder 15 Min.: neu mit Beine heben im Langsitz, 5 × 10 Sek. nach dem Dehnen. Der Cool-down wird dadurch nicht länger.
- Skills: Knie heben ohne Schwung bei Toes-to-Bar, L-Sit und Klimmzug-Negative beim Rope Climb, 2 Min. Pause bei strikten Zügen.
- Im Ablauf sitzt Pause immer in der Mitte. Pausiert sieht jetzt deutlich anders aus, und der rechte Knopf heißt immer „Auslassen“.

**Was geändert wurde und warum**
- **Anlass:** Runde 1 aus `IDEEN.md` (dort stehen Seitenzahlen und Einschätzung der Belege) und der Pause-Knopf aus der Sammelliste. Alle offenen Punkte hat der Nutzer vorher entschieden.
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

## 4.3 – Zwei Schwerpunkte aus dem Selbsttest (17. Dez. 2026)
**Auswahl** (Entscheidungen des Nutzers)
- Die zwei schwächsten Bereiche aus dem letzten Selbsttest werden Schwerpunkte. Nur der Test zählt, kein Bonus für die hintere Kette. Bis zum ersten Test bleiben sie offen. Die feste Voreinstellung „Hintere Kette“ aus 4.2 entfällt.
- Lesen mehrere Tests denselben Bereich ab (Schulter, Brustwirbelsäule, Sprunggelenk über den Overhead Squat), zählt der Durchschnitt. Sonst würde ein schwacher Overhead Squat allein z. B. das Sprunggelenk zum Schwerpunkt machen.
- Bereiche ab Stufe 4 werden kein Schwerpunkt, es können also auch nur einer oder keiner sein.
- Gleichstand nach CrossFit-Nutzen: hintere Kette, Schulter, Hüftrotation, Hüftbeuger, BWS, Sprunggelenk, Adduktoren, Gesäß, Oberschenkel vorn, unterer Rücken, Handgelenke, Nacken. Die Reihenfolge ist eine Einschätzung, kein Studienwert.
- Von Hand änderbar (Einstellungen), gilt bis zum nächsten Test. Gewünscht war eine Entscheidung nach Forschungslage: Eine Meta-Analyse (Carlisle u. a., Health Psychology Review 2021) fand mit Wahlmöglichkeit weniger Abbrüche und mehr Dranbleiben. Gegenbefund: Die kleine CHOICE-Studie (77 Personen) fand keinen Effekt auf die Motivation.

**Zeitverteilung**
- Ziel 8 Min. pro Seite und Woche je Schwerpunkt. Feste Dehnungen pro Einheit: Morgenroutine 1, Cool-down 1/3/4 (5/10/15 Min.), Ruhetag-Einheit 3, jeweils 60 Sek. pro Seite; zuerst der Bereich mit dem größeren Rückstand.
- Anzeigeziele der übrigen Bereiche: 5 Min. (Stufe 1 bis 3) bzw. 3 Min. (Stufe 4 und 5) statt 10 und 5. Grund: 12 × 10 Min. passen nicht in rund 65 Min. Übungszeit pro Woche. Die Werte sind pragmatisch gewählt.
- Dehnungen für beide Seiten gleichzeitig werden bevorzugt, Bereiche mit Rückstand rücken stärker nach.
- Simulation (24 Wochen, 5 Morgenroutinen, 3 Cool-downs à 10 Min., 6 Testprofile): Schwerpunkte im Schnitt 5,9 bis 8,6 Min. pro Seite und Woche. Dauer unverändert: Morgenroutine ca. 8, Cool-down ca. 11 Min. mit Wechselpausen.
- Folge: Bereiche ohne Schwerpunkt bekommen oft nur 0 bis 4 Min.

**Anzeige:** Meldung nach dem Selbsttest nennt die Schwerpunkte, Markierung „Fokus“ bei den Dehnminuten, Hinweis in den Einstellungen, solange kein Test da ist. Die Sicherung enthält die Auswahl von Hand.

**Geprüft:** 14 neue Funktionstests, Tests aus 4.2 wiederholt, Klicktest mit 1.085 Knöpfen ohne JavaScript-Fehler.

## 4.2 – Mehr für die hintere Kette (17. Dez. 2026)
Umsetzung der Punkte 1, 2, 3, 5.1, 5.3, 6, 8 und 9 aus dem Review der Version 4.1. Nicht beauftragt und nicht gebaut: 4 (Datensicherung), 5.2 (Routine zählt ab 80 %), 7 (Erinnerungen), 10 (Entschlacken).

**Schwerpunkt und Dosis**
- Neue Einstellung „Schwerpunkt“ (Standard: Hintere Kette, auch „Keiner“ möglich). Feste Haltezeit pro Seite: Morgenroutine 1 Min., Cool-down ab 10 Min. und Ruhetag-Einheit 2 Min., Cool-down mit 5 Min. 1 Min. Entfällt, sobald in der Woche 10 Min. pro Seite erreicht sind. Für die hintere Kette sind das Stehende Vorbeuge und Liegende Beinrückseiten-Dehnung im Wechsel.
- Dehnminuten zählen jetzt pro Seite. Vorher wurden links und rechts addiert, 10 angezeigte Minuten waren nur 5 pro Bein. Einträge vor 4.2 wurden nicht umgerechnet, die laufende Woche ist deshalb etwas zu hoch.
- Grund: Simulation über 8 Wochen (5 Morgenroutinen, 3 Cool-downs) ergab vorher 3 bis 7,5 Min. mit beiden Seiten zusammen, jetzt 11 bis 12 Min. pro Seite. Annahme: Toe Touch Stufe 3, übrige Testwerte geschätzt.
- Folge: weniger Zeit für andere Bereiche, z. B. Schulter 1,5 bis 6 Min. pro Seite und Woche.
- Quelle: Ingram u. a., Sports Medicine 2025 (kein Zusatznutzen über 10 Min. pro Muskelgruppe und Woche).

**Kraft in der Dehnung (neu, Kürzel S)**
- RDL mit Langhantel, 4 Sätze × 8 Wdh., 3 Sek. runter, 1 Sek. hoch, 60 Sek. Pause, ca. 5 Min., Ziel 2-mal pro Woche, nur Box. Zählt für die Streak, wird getrennt von den Dehnminuten gezählt.
- 5 Stufen nach Wiederholungen in Reserve. Das Einstiegsgewicht „etwa ein Viertel des Deadlift-Maximums“ ist eine vorsichtige Schätzung, kein Studienwert.
- Quellen: Studie mit 18 Personen, PMC11212372 (Straight-Leg Deadlift und Jefferson Curl, 3-mal pro Woche, 4 bis 8 Sätze, RPE 8, +6,6 cm Sit and Reach nach 8 Wochen). Der Umfang in der App ist kleiner, der Effekt kann also kleiner ausfallen. Technik: NASM, NSCA, E3 Rehab.

**Warm-up und Cool-down getrennt**
- Der Cool-down wird als eigene Routine C gespeichert (vorher beide W). Nach dem Warm-up schlägt „Heute“ den Cool-down mit denselben Übungen vor. Beide merken sich ihre eigene Dauer. Nach einem Cool-down wird die Morgenroutine nicht mehr vorgeschlagen (Freitag 7 Uhr).

**Ablauf**
- „Beenden“ fragt nach, sobald ein Schritt geschafft ist: Weitermachen, Später fortsetzen, Verwerfen. Fortsetzen geht am selben Tag und beginnt am Anfang des aktuellen Schritts, auch wenn die App geschlossen wurde.
- Der Timer läuft nach der Uhr. War die App eingefroren, wird höchstens die laufende Übung zu Ende gezählt, damit nichts ungesehen als geschafft gilt.

**Streak-Pause**
- Unter Heute → Fortschritt: Zeitraum eintragen, im Voraus oder nachträglich, höchstens 90 Tage am Stück. Pausentage unterbrechen die Streak nicht und kosten keinen Schutz. „Beenden“ lässt vergangene Pausentage gültig.

**Figuren und Körperkarte**
- Bewegungsübungen zeigen im Ablauf Start und Ende im Wechsel, gehaltene Dehnungen weiter nur die Endposition. Neue Figuren für Arme kreisen, Sprunggelenk-Kreise, Oberschenkel ausrollen, Fersen absenken, Split Squat, Kopf drehen, Gesäß ausrollen, Hydrant. Bei reduzierter Bewegung im System steht das Bild still.
- Kreise auf der Körperkarte: 35 statt 23 px (29 px auf 360 px breiten Geräten). Tippt man daneben, zählt der nächste Bereich.

**Sicherung:** enthält jetzt auch Streak-Pausen und Schwerpunkt.

**Geprüft:** Funktionstests für alle Punkte, Klicktest mit 1.085 Knöpfen ohne JavaScript-Fehler, Hell und Dunkel, 360 und 412 px. Nicht auf dem echten Pixel getestet.

## 4.1 – Kürzerer Selbsttest (17. Dez. 2026)
**Selbsttest: 11 Schritte statt 15 Tests**
- Thomas-Test (an Bank oder Bettkante) liest jetzt zwei Dinge in einer Position ab: liegt der Oberschenkel auf (Hüftbeuger) und wie hängt der Unterschenkel (Oberschenkel vorn). Ersetzt Couch Stretch und Ferse zum Gesäß.
- 90/90-Sitz liest das hintere Bein (Innenrotation, Hüftrotation) und das vordere Bein (Außenrotation, Gesäß) ab. Ersetzt Figur 4 im Sitzen.
- Wand-Reach entfällt; der Overhead Squat prüft die Arme über Kopf mit (und zuhause gibt es keine freie Wand).
- Overhead Squat bleibt als CrossFit-typischer Gesamttest.
- Ergebnis: 11 Testschritte mit 13 Bewertungen, etwa 12 statt 15 Minuten. Alle 12 Bereiche sind weiter abgedeckt.
- Neue Stufen-Kriterien für Thomas-Test (Oberschenkel bzw. Unterschenkel) und 90/90 (hinteres bzw. vorderes Bein).
- Verlauf bleibt vergleichbar: Die beiden Ablesungen werden weiter getrennt pro Bereich gespeichert (wie bisher Hüftbeuger/Oberschenkel vorn bzw. Hüftrotation/Gesäß). Alte Ergebnisse von Couch Stretch und Wand-Reach bleiben gespeichert und zählen im alten Prozentwert mit, werden in der Tabelle aber nicht mehr als eigene Zeile gezeigt.

**Check-in nur mit Körperkarte**
- Die 12 Auswahlknöpfe unter der Körperkarte sind weg. Unter der Karte steht, was ausgewählt ist; beim Antippen nennt eine kurze Meldung den Bereich.
- Die Kreise sind jetzt auch für Screenreader als Knöpfe mit Namen beschriftet.

## 4.0 – Entschlackt (17. Dez. 2026)
**Startseite mit einer Empfehlung**
- „Heute“ zeigt nur noch eine große Karte mit dem, was gerade dran ist:
  - Werktags vor 11 Uhr: Morgenroutine (nur morgens).
  - Wochenende: Ruhetag-Einheit, bis sie erledigt ist.
  - Danach, wenn ein 6-Wochen-Programm läuft und diese Woche noch Einheiten offen sind (höchstens 3 pro Woche, 1 pro Tag): die nächste Programm-Einheit.
  - Noch gar nichts gemacht: Kurzversion (3 Min.), damit die Streak hält.
  - Routine erledigt, aber noch kein WOD-Warm-up/Cool-down: „Training heute?“ mit Knopf zum WOD.
  - Alles erledigt: „Für heute erledigt“ mit Vorschau auf morgen.
- Alles Weitere steht unter „Mehr“ (zugeklappt): Morgenroutine, Kurzversion, Ruhetag-Einheit, Zum WOD und Programme – jeweils ohne die Routine, die gerade oben steht.
- Die vier Kacheln und die separate Programm-Karte sind dafür weggefallen.
- Das Programm ersetzt die Morgenroutine nicht, sondern erscheint danach, weil die Programme für 3 Einheiten pro Woche gedacht sind.

**Ein Ort-Schalter**
- Zuhause/Box gilt jetzt für die ganze App statt getrennt für Morgenroutine, Ruhetag, Workout und Programm. Übernommen wird die bisherige Einstellung der Morgenroutine.

**Entfernt** (wurden kaum genutzt)
- Eigene Routinen (inkl. „Als eigene Routine speichern“ und Unterreiter „Eigene“ bei Programme; der Programme-Reiter zeigt jetzt direkt die 6-Wochen-Programme).
- Squat-Videos im Selbsttest-Verlauf inkl. Video-Vergleich. Bereits gespeicherte Videos bleiben im Browser-Speicher, werden aber nicht mehr angezeigt.
- Favoriten und gesperrte Übungen. Bisher gesperrte Übungen können wieder vorgeschlagen werden.
- Abzeichen „Eigener Plan“ (jetzt 35 Abzeichen).
- Sicherungen enthalten diese Daten nicht mehr; ältere Sicherungen lassen sich weiter einlesen, die Felder werden ignoriert.

**Aufgeräumter Code** (keine sichtbaren Änderungen)
- Stufen-Texte, Selbsttests und Übungsreihenfolgen stehen jetzt direkt in ihrer endgültigen Form im Code, statt bei jedem Start aus mehreren Versions-Schichten zusammengesetzt zu werden (u. a. Umrechnung von 3 auf 5 Stufen, nachträgliches Einfügen neuer Übungen und Tests).
- Entfernt: alte Rot/Gelb/Grün-Texte der Tests, ungenutzte Funktionen und CSS-Regeln, der komplette Video-Speicher.
- Ergebnis: 3.082 → rund 2.840 Zeilen, trotz neuer Startseiten-Logik. Geprüft durch Vergleich aller Daten vor und nach dem Umbau (identisch) und automatischen Klicktest.

## 3.6 – 4 neue Körperbereiche (17. Dez. 2026)
**Neue Bereiche**
- Unterer Rücken, Gesäß, Oberschenkel vorn und Knie, Nacken – jetzt insgesamt 12 Bereiche.
- Überall eingebaut: Check-in „Was ist heute steif?“ (Chips und Körperkarte mit neuen Punkten für Nacken, unteren Rücken, Gesäß und Oberschenkel), Dehnminuten pro Bereich, Übungsfilter, Verlauf pro Bereich im Selbsttest, Gelenkkreise (Rücken und Nacken → Wirbelsäulen-Kreise, Gesäß und Oberschenkel → Hüftkreise).
- Workout-Zuordnung: Alle CrossFit-Bewegungsprofile wurden um die neuen Bereiche ergänzt, z. B. Deadlift, Good Morning, Kettlebell Swing und Rudern → unterer Rücken; Front Squat, Thruster, Wall Ball, Pistol und Bike → Oberschenkel vorn; Lunges, Step-ups und Box Jumps → Gesäß; Handstand, HSPU und Rollen → Nacken.
- Bestehende Übungen zählen jetzt auch für die neuen Bereiche, wo es passt (z. B. Taube und Figur 4 → Gesäß, Cat-Cow und Liegende Drehung → unterer Rücken, Couch Stretch und Quad-Dehnung → Oberschenkel vorn).

**12 neue Übungen** (alle mit Figur, Anleitung, typischem Fehler, Video-Suche und 5 Stufen)
- Unterer Rücken, bewusst sanft: Knie zur Brust, Becken kippen, Kindhaltung zur Seite, Sphinx. Keine schweren Endpositionen; bei Schmerz abbrechen.
- Nacken: Nacken-Seitdehnung, Kinn zurückschieben, Kopf drehen und Halbkreise (nur vorn, nicht nach hinten kreisen).
- Gesäß: Figur 4 im Sitzen (Stuhl), Hydrant (Aktivierung), Gesäß ausrollen (Faszienrolle, nur Box).
- Oberschenkel vorn und Knie: Fersensitz zurücklehnen, Reverse Nordic (Kraft in Dehnung, Stufe 1 mit Band oder Halt).

**4 neue Selbsttests** (jeweils 5 Stufen, beide Seiten)
- Seitneigung im Stand (unterer Rücken): Fingerspitzen von Mitte Oberschenkel bis deutlich unter das Knie.
- Nackenrotation: von weniger als einer Vierteldrehung bis Kinn über der Schulter ohne Schulterbewegung. Kinn bis zur Schulter entspricht etwa 80° und gilt als normal.
- Figur 4 im Sitzen (Gesäß): vom Knöchel, der nicht aufs Knie geht, bis waagerechter Unterschenkel mit weitem Vorlehnen.
- Ferse zum Gesäß in Bauchlage (Oberschenkel vorn, angelehnt an den Ely-Test): von mehr als 20 cm Abstand bis Ferse am Gesäß, ohne dass die Hüfte abhebt.
- Der Selbsttest hat damit 15 Tests (etwa 15 Minuten). Ältere Tests ohne diese Werte bleiben gültig; die neuen Bereiche gelten bis zum nächsten Test als „offen“.

**Programme**
- 4 neue 6-Wochen-Programme: Unterer Rücken, Gesäß, Oberschenkel vorn & Knie, Nacken (insgesamt 20).
- Beschreibungen von „Hintere Kette“ und „Hüftrotation“ angepasst, weil Gesäß jetzt ein eigener Bereich ist.

**Check-in wirkt stärker**
- Ein im Check-in gewählter Bereich bekommt jetzt im Schnitt 2 bis 3 passende Übungen in der Morgenroutine (vorher oft nur 1).
- Fix: Die Abwechslungs-Regel aus 3.2 hat die Übungen eines heute gewählten Bereichs fälschlich benachteiligt, weil auch die Vortage mit dem heutigen Check-in berechnet wurden.

## 3.5 – Flexible Atemübung (16. Dez. 2026)
- Die Atemübung am Ende dauert nicht mehr fest 1 oder 2 Minuten, sondern flexibel zwischen 1 und 2 Minuten.
- Die App plant zuerst die Übungen und gibt die übrige Zeit der Routine an die Atemübung, in 10-Sekunden-Schritten (z. B. 1:20 oder 1:30 Min.).
- Ist kaum Zeit übrig, bleibt es bei 1 Minute.
- Gilt für alle Routinen mit Atem-Abschluss: Ruhetag-Einheit und Cool-down (5, 10 und 15 Min.). Ersetzt die feste Regel aus 3.4.
- Test über 30 Tage: Beim Cool-down mit 10 Min. dauert die Atemübung je nach WOD 1:00 bis 2:00 Min.

## 3.4 – Längere Atemübung (16. Dez. 2026)
- Die Atemübung am Ende einer Routine dauert jetzt 2 Minuten statt 1, wenn die Routine 10 Minuten oder länger ist: Ruhetag-Einheit (15 Min.) sowie Cool-down mit 10 oder 15 Minuten.
- Beim Cool-down mit 5 Minuten bleibt es bei 1 Minute, damit die Zeit für Dehnungen reicht.
- Die zusätzliche Minute wird vom Zeitbudget der Routine abgezogen; die Gesamtdauer bleibt gleich.
- Eigene Routinen behalten die Dauer, die du dort eingestellt hast.

## 3.3 – 5 Stufen (16. Dez. 2026)
**Übungen**
- Alle 60 Übungen haben 5 Stufen statt 3. Die bisherigen Stufen Leicht, Mittel und Schwer sind jetzt Stufe 2, 3 und 4. Neu sind eine leichtere Stufe 1 (Einstieg, oft mit Stütze, Kissen oder kleinerer Bewegung) und eine schwerere Stufe 5 (längerer Halt, größerer Hebel, mehr Bewegungsumfang oder einbeinig).
- Anspannen in der Endposition (PAILs/RAILs) gibt es jetzt auf Stufe 4 und 5 statt nur auf „Schwer“.
- Stufen-Symbol mit 5 Balken; Stufenwahl als 5 Knöpfe (1 bis 5).
- Deine selbst gewählten Stufen wurden übernommen und um eins verschoben (Leicht → 2, Mittel → 3, Schwer → 4).
- 6-Wochen-Programme steigern jetzt bis Stufe 5 (Woche 3–4 eine Stufe höher, Woche 5–6 zwei Stufen höher).

**Selbsttest**
- Jeder der 11 Tests wird in 5 Stufen bewertet statt Rot, Gelb, Grün, mit eigenen Kriterien pro Stufe. Beispiele: Knee-to-Wall unter 4 / 4–6 / 7–9 / 10–12 / über 12 cm Fußabstand (10 cm gilt in der Literatur als normal, unter 4 cm als deutlich eingeschränkt); Toe Touch über 20 / 11–20 / 1–10 cm / Fingerspitzen am Boden / Handflächen am Boden; Overhead Squat nach Anzahl erfüllter Kriterien.
- Farben: Stufe 1 rot, 2 orange, 3 gelb, 4 hellgrün, 5 grün.
- Alte Ergebnisse wurden umgerechnet: Rot → Stufe 1, Gelb → Stufe 3, Grün → Stufe 4. Prozentwerte im Verlauf können sich dadurch leicht verschieben.
- Die Startstufe jeder Übung folgt direkt der Teststufe ihres Hauptbereichs. Ohne Test ist es Stufe 3.
- Als Schwachstelle zählen Bereiche mit Stufe 1 bis 3; Stufe 4 und 5 gelten als gut.
- Abzeichen umbenannt: „Raus aus dem Keller“ (keine Stufe 1) und „Alles im grünen Bereich“ (nur Stufe 4 und 5).
- Sicherungen aus älteren Versionen werden beim Einlesen automatisch umgerechnet.

## 3.2 – 15 neue Übungen (16. Dez. 2026)
**Neue Übungen** (alle mit Figur, Anleitung, typischem Fehler, Video-Suche und 5 Stufen)
- Hüfte und Adduktoren: Frosch-Dehnung (Cool-down), Adduktoren-Wippen (Warm-up), Copenhagen Plank mit kurzem Hebel (Kraft, Zuhause mit Sofa oder Stuhl), Echse (Cool-down).
- Schulter: Boden-Engel (Warm-up, ohne Wand machbar), Bauchlage-Schwimmer (Kraft in Endposition), Band-Außenrotation.
- Sprunggelenk und Knie: Schienbein-Heben (Tibialis), Fersen absenken an der Stufe (exzentrisch), Knie-über-Zeh Split Squat.
- Rücken und Handgelenke: Jefferson Curl mit Stab (langsam, ohne Gewicht), Offenes Buch, Handballen-Lift-offs.
- Faszienrolle (nur Box): Brustwirbelsäule über die Rolle, Oberschenkel vorn ausrollen. Bewusst kein Waden-Ausrollen, weil eine Meta-Analyse (Konrad u. a., Sports Medicine 2022) nach mehrwöchigem Rollen nur für Oberschenkel, nicht aber für die Wade mehr Beweglichkeit fand.
- Ausrüstung: Box mit Stab, Band, Faszienrolle; Zuhause nur Matte, Handtuch, Stuhl/Sofa, Türrahmen, Treppe, Besenstiel oder Band.

**Mehr Abwechslung**
- Übungen der letzten 3 Tage bekommen einen Abschlag (gestern stark, vorgestern mittel, vor 3 Tagen leicht).
- Test über 28 Tage: In der Morgenroutine kamen 49 statt 34 verschiedene Übungen vor, Wiederholungen vom Vortag sanken.

**Sonstiges**
- Gehaltene Kraftübungen (z. B. Copenhagen Plank) heißen im Ablauf „Halten“.
- Hinweis bei Rollen-Übungen: „Braucht eine Faszienrolle“.

## 3.1 – Versionshistorie (16. Dez. 2026)
**Neu**
- Seite „Was ist neu“ mit allen Versionen und Änderungen, erreichbar über Einstellungen → Über die App.
- Pop-up nach einem Update: Beim ersten Öffnen nach einer neuen Version zeigt die App die bis zu 3 neuesten Einträge seit deinem letzten Besuch. Knöpfe: „Alle Versionen“ und „Alles klar“.
- Neue Nutzer sehen das Pop-up nicht, weil zuerst die Einführung kommt. Die aktuelle Version gilt dann als gesehen.

**Technisch**
- Gesehene Version wird lokal unter `mob.ver` gespeichert.
- Versionsnummer kommt aus dem neuesten Changelog-Eintrag.

## 3.0 – Neues Design (16. Dez. 2026)
Umsetzung der UI/UX-Überprüfung (Abgleich mit Material Design 3, Apple-Richtlinien für Workouts, Nielsen Norman Group, pliability, Apple Fitness und Duolingo).

**Routine-Bildschirm**
- Strichmännchen der Endposition ist immer über dem Timer sichtbar.
- Kreisförmiger Zeit-Ring um den Timer, läuft sekundengenau ab, im Countdown grau, während der Übung blau.
- Leiste „Als Nächstes“ mit Übung oder Seite und Dauer, am Ende „Danach: geschafft!“.
- Fortschrittsleiste in Abschnitte pro Übung geteilt, die aktuelle Übung ist umrandet.
- Stufe steht mit Balken-Symbol in der Zeile unter dem Übungsnamen.
- Bei wenig Bildschirmhöhe (unter 820 px) stehen Figur und Ring nebeneinander, damit nichts gescrollt werden muss; der Hinweis zur Bildschirmsperre wird dann ausgeblendet, solange die Sperre funktioniert.

**Heute**
- Streak als schmale Zeile im Kopf: Flamme, Tage, Streak-Schutz, Wochenpunkte und Wochenziel; antippen öffnet den Fortschritt.
- Eine Karte „Heute dran“ mit Dauer, Anzahl der Übungen und großem Start-Knopf; die Übungsliste klappt darunter auf.
- Ort Zuhause/Box als kleiner Umschalter mit Symbol statt zwei großer Knöpfe (auch bei Workout und Programmen).
- Warnung „Heute noch offen“ steht in der Karte, mit Hinweis auf den Streak-Schutz.
- Fälliger Selbsttest als schmaler Hinweisbalken.
- Erklärtext am Ende der Seite entfernt, Inhalt jetzt unter Einstellungen → Regeln.

**Navigation und Kopf**
- Aktiver Reiter mit Pill-Markierung hinter dem Symbol und fetter Beschriftung (Material 3).
- Kompakterer Kopf; Datum nur noch auf Heute, Seitentitel auf den anderen Reitern kleiner.

**Übungen**
- Mini-Strichmännchen links in jeder Zeile.
- „Warm-up“ und „Cool-down“ ausgeschrieben statt W und C.
- Favoriten stehen oben in der Liste.

**Motivation**
- Streak-Schutz: Jedes erreichte Wochenziel bringt einen Schutz, höchstens 2 auf Vorrat. Ein verpasster Werktag verbraucht automatisch einen Schutz, die Streak bleibt erhalten. Gerettete Tage sind im Wochenstreifen gestrichelt markiert. Bereits erreichte Wochenziele zählen rückwirkend.
- Erfolgs-Bildschirm zeigt, was morgen dran ist, und erwähnt einen neu verdienten Streak-Schutz.

**Feinschliff**
- Stufen Leicht/Mittel/Schwer mit 1-, 2- oder 3-Balken-Symbol überall.
- Deaktivierte Knöpfe und Warnzeile mit besserem Kontrast; dunkleres Gelb-Braun im hellen Design.
- Jeder Selbsttest mit Strichmännchen; neu gezeichnet: Thomas-Test, Wand-Reach, Handgelenk-Test, Overhead Squat, Knee-to-Wall mit Wand.
- Einstellungen in Gruppen: Training, Anzeige, Daten, Regeln.

**Geprüft**: 835 Klicktests ohne Fehler, Hell- und Dunkelmodus, kleines Display (360 × 740).

## 2.3 – Lob und Abzeichen (16. Dez. 2026)
- Erfolgs-Bildschirm nach jeder vollständigen Routine: Medaille, Konfetti, Lob-Text, Statistik (Minuten, Streak, Wochenziel), neue Abzeichen, Abstand zum nächsten Streak-Meilenstein, Vibration und Töne.
- Lob passt sich an: erste Routine, Streak-Meilenstein, Wochenziel erreicht, vor 8 Uhr, Wochenende, Anspannen in der Endposition.
- 20 neue Abzeichen (insgesamt 36), u. a. Frühaufsteher, Nachteule, Doppelt hält besser, Volle Woche, Minuten-Meilensteine, Cool-down-Profi, Programm-Sammler.
- 10 Sekunden Vorbereitung auch vor der ersten Übung.
- Fix: Der Ton-Knopf der Ansicht verdeckte unten rechts einen App-Knopf; unten ist jetzt Platz reserviert.

## 2.2 – Zuhause und Box (12. Dez. 2026)
- Umschalter Zuhause/Box pro Routine (Morgenroutine, Kurzversion, Ruhetag, Workout, Programme).
- Zuhause nur Übungen ohne Gym-Ausrüstung und ohne freie Wand; Ersatzübungen wie Overhead-Dehnung am Türrahmen und Scap Push-ups; Hinweise, wie Sofa, Stuhl oder Türrahmen genutzt werden.
- 10 Sekunden Pause bei jedem Übungs- und Seitenwechsel, im Modus „Ohne Hinschauen“ 15 Sekunden.
- Takt-Töne entfernt.

## 2.1 – Großes Funktions-Update (12. Dez. 2026)
- Morgenroutine, Kurzversion und Ruhetag-Einheit wechseln täglich und berücksichtigen Schwachstellen und den Vortag.
- Check-in „Was ist heute steif?“ mit Körperkarte.
- Eigene Routinen, Favoriten, gesperrte Übungen.
- 16 Programme über 6 Wochen mit Abschluss-Selbsttest.
- Gelenkkreise (CARs), Anspannen in der Endposition (PAILs/RAILs) ab Stufe Schwer, Atem-Abschluss.
- Modus „Ohne Hinschauen“ mit Sprachansagen für Übung, Merksatz, Anspannen und Atmung.
- Dehnminuten pro Körperbereich pro Woche; Verlauf pro Bereich im Selbsttest.
- Einführung beim ersten Start.

## 2.0 – Dranbleiben (Dez. 2026)
- Streak, Wochenziel und Abzeichen.
- Anti-Schummeln: Eine Routine zählt nur, wenn alle Übungen bis zum Ende laufen.
- Helles und dunkles Design mit Automatik, eigene Einstellungen-Seite.
- Aufgeräumte Oberfläche mit Unterreitern gegen langes Scrollen.
- Sicherung als Datei oder Text, Einlesen mit Zusammenführen.
- Schnelleres Laden.
- Fix: Entfernen ausgewählter Workout-Übungen per Antippen.

## 1.1 – Workout und Selbsttest (Dez. 2026)
- Warm-up und Cool-down passend zum WOD; Suche über die 118 Übungen von crossfit.com plus Laufen, Bike, SkiErg.
- Selbsttest mit 11 Tests für den ganzen Körper, Ergebnis in Prozent.
- 3 Stufen pro Übung; zusätzliche Dehnungen.
- Programm „nach dem Workout“ (B) entfernt, ersetzt durch Cool-down.

## 1.0 – Erste Version (Dez. 2026)
- Kostenloser Ersatz für GOWOD: geführte Routinen mit Timer.
- Sprachansage nur für Dauer und „Seite wechseln“.
- Übungen mit Beschreibung, Strichfiguren und YouTube-Link; eigene Videos möglich.
- Bildschirm bleibt während der Routine an.

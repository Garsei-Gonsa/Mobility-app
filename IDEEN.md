# Ideen für ein späteres inhaltliches Update

Größere inhaltliche Vorschläge, ohne Versionsnummer. Runde 1 ist mit 5.5 gebaut, Runde 2 mit 5.6, Ideen 22 bis 24 mit 5.7, alles andere ist **nicht beschlossen**. Kleine Ungereimtheiten der App gehören in `SAMMELLISTE.md`, nicht hierher. Vor dem Bauen: Rückfragen, Plan, Okay.

**Stand der Prüfung (23. Dez. 2026):** Everett, Rippetoe und Kalym sind ganz gelesen (Kalym: Text ganz, von den Bildern nur drei der Trainingspläne), die meisten Studien jetzt im Volltext. Nicht frei zugänglich und deshalb nur als Abstract oder Zusammenfassung bekannt: Grgic 2018 (Idee 2), Lauersen 2014 (5), Sprunggelenk-Übersicht (7), Oranchuk (10), Thorborg 2016 (3), Schulter-Studie 2024 (4), Moesgaard 2022 (DUP), Oranchuk 2019 (17), West 2010 und Rønnestad 2011 (Hormone), EMG-Studie zum Hochdrücken (20), Nagao 2026, Moore und Quintero 2019, Soriano 2020 (Jerk-Leiter). Diese Stellen sind mit „(nur Abstract)“ markiert.

**Ergänzt am 24. Dez. 2026:** Squat University und Knees Over Toes Guy, nur ausgewählte kostenlose Artikel. Die Studien dazu (Ideen 22–34) sind bis auf Kinoshita 2023 und Smith 2017 nur aus Suchzusammenfassungen bekannt, nicht im Volltext.

**Quellen je Idee:** Unter jedem Vorschlag steht eine Zeile „Grundlage“ mit Buchstellen, Studien und einer Einschätzung der Belege. Wird über die Umsetzung einer Idee gesprochen, diese Grundlage immer zuerst nennen, auch wenn sie dünn ist. Die Einschätzung ist eine eigene: **mittel** = Studien passen in etwa zur Frage, haben aber Schwächen, **schwach** = vor allem Erfahrung aus Büchern. Seitenzahlen: bei „Overcoming Gravity“ und Everett die gedruckten, bei Rippetoe und Kalym die der PDF-Datei. Studien mit PMC-Nummer sind im Text verlinkt.

**Was die Volltexte geändert haben:** Idee 2, 5, 6 und 12 sind schwächer begründet als zuerst geschrieben, Idee 11 ist stärker. Die Suche zu 3, 4, 14 und 15 wurde am 23. Dez. 2026 nachgeholt: Idee 4 braucht eine Schmerzgrenze, Idee 14 mehr Schulter-Außenrotation, für 15 gibt es keine Studie zum Nutzen.

## Besprochen am 23. Dez. 2026: Plan für Runde 1
**Gebaut mit 5.5 am 24. Dez. 2026**, Einzelheiten im `CHANGELOG.md`. Grundlagen und Studien stehen bei der jeweiligen Idee.

**Zeitgrenzen:** Skill-Einheiten bis 30 Min., Mobility-Routinen höchstens 15 Min.

| Idee | Was gebaut wird |
|---|---|
| 11 + 12 | RDL: Startgewicht trägt der Nutzer ein, die App speichert und zeigt es und schlägt nach 4 × 8 sauberen Wiederholungen +2,5 kg vor. Ein Aufwärmsatz mit etwa 80 %. Pause 2 Min. statt 60 Sek. Neues Feld auch in `backupObj` und `mergeBackup`. |
| 17 | Klimmzug-Negative in der Seil-Leiter: Stufe 4 zusätzlich 2 × 3, Stufe 5 3 × 3 statt der L-Sit-Klimmzüge (damit der Zug-Umfang nicht zu groß wird). |
| 16 | L-Sit 3 × 10 Sek. zusätzlich in Seil-Stufe 3, in fünf Stufen vom angezogenen Knie bis zu gestreckten Beinen. |
| 3 | Beine heben im Langsitz, 5 × 10 Sek., im Cool-down in der Box nach dem Dehnen der hinteren Kette. Ersetzt Zeit im Cool-down, verlängert ihn nicht. Nicht am Wochenende, das wäre zu unregelmäßig. |
| 2 | 2 Min. Pause bei strikten Chest-to-Bar, L-Sit-Klimmzügen und Negativen (Bar Muscle-Up Stufe 1, Seil-Stufen 4 bis 6). |
| 18 | Knie heben ohne Schwung, 2 × 5, zusätzlich in Toes-to-Bar Stufe 1 und 2. |

- OHS/Snatch Stufe 6 bleibt unverändert (etwa 23 Min.).
- **Entfällt nach Rückfrage:** 4 (Schmerz-Knopf, der Nutzer entscheidet nach Körpergefühl), 10 (Hook Grip), 14 (Front Rack), 15 (Handpflege).
- **Entfällt auf Empfehlung, kein Einwand:** 21 (betrifft Stufe 2, der Nutzer ist weiter; der Textfehler steht in `SAMMELLISTE.md`).
- **Gestrichen vom Nutzer:** 19 (Frog Stand), 20 (Scapula Dips am Stuhl).
- **8 entschieden:** Schulterblätter über Kopf aktiv hochdrücken. Die Textänderung steht in `SAMMELLISTE.md`.

### Runde 2
**Gebaut mit 5.6 am 24. Dez. 2026**, Einzelheiten im `CHANGELOG.md`.

| Idee | Was gebaut wird |
|---|---|
| 1 | 5 Min. Handstand (Aufschwünge, Zehen von der Wand lösen) als freiwilliges Angebot, wenn der andere Skill dran ist. Zeit dafür ist nur manchmal, deshalb ohne Erinnerung und ohne offenen Punkt in „Dein Tag“. Entfällt bei viel Drücken über Kopf im WOD. Steht im Verlauf, zählt nicht für den Stufen-Check. |
| 5 | Ring Rows statt Band Pull-Aparts in Zusatzblock B, an Tagen mit viel Zug bleiben die Pull-Aparts. |
| 13 | Hinweis bei tiefer Hocke und Overhead Squat: erst Stand und Knie prüfen, dann dehnen (Empfehlung, kein Einwand). |
| 7 | Aufwärmen vor OHS/Snatch: zusätzlich Brustwirbelsäule und Sprunggelenk, jeweils nur bei Schwäche dort im Selbsttest. |

### Vorgemerkt: wenn der Nutzer die OHS/Snatch-Leiter startet
| Idee | Was gebaut wird |
|---|---|
| 6 | Zug-Übungen vor dem Hang Snatch (Mid-Hang Snatch Pull, Tall Snatch). Offen: Stufe 2 oder 3, und was dafür wegfällt. |
| 9 | Snatch-Drücken in der Hocke (Sots Press), erst mit Stab, später mit leerer Stange. Offen: ab welcher Teststufe in Schulter und Brustwirbelsäule. |

### Danach: nächste Leiter
- **Entschieden am 23. Dez. 2026: Jerk und Überkopf-Stabilität kommt vor dem Ring Muscle-Up**, gebaut nach Runde 1 und 2. Grund: Der Bar Muscle-Up klappt noch nicht regelmäßig, und die Studie von 2023 rät, ihn zuerst zu lernen. Entwurf, Studien und Absprachen: Abschnitt „Nächste Leiter: Jerk und Überkopf-Stabilität“.

## Aus der Auswertung von „Overcoming Gravity“ (Steven Low, 2. Auflage, 23. Dez. 2026)
Gelesen: Kapitel 1–11 ganz, dazu Teile zu Planung, Cross-Training, Übertraining, Verletzungen, Prehab, Handstand, L-Sit, Kipping, Muscle-Up und Pistol. Nicht gelesen: Beispielprogramme (Kap. 17–20) und die meisten Elite-Übungen.

### 1. Handstand öfter, dafür kurz
- **Idee:** 5 Min. leichte Handstand-Übungen als freiwilliger Einstieg, wenn in der Box der andere Skill dran ist.
- **Grund:** Jeder Skill kommt nur etwa 1,5-mal pro Woche dran, das Buch empfiehlt Handstand fast täglich. Kalym plant ihn ebenfalls in fast jeder Einheit mit 5–10 Min. ein. Studien, die verschiedene Häufigkeiten vergleichen, nicht gefunden. Was es gibt:
  - 41 Freizeitsportler übten 12 Wochen lang 2-mal pro Woche etwa 45 Min. Die freie Haltezeit stieg im Mittel von 1,9 auf 6,5 Sek., bei großer Streuung. Zwei Wochen mit Drück-Krafttraining statt Handstand schadeten nicht ([Hänninen u. a. 2025](https://journals.uni-lj.si/sgj/article/view/20130)). Es gab keine Gruppe ohne Training, die Gruppen waren am Anfang ungleich gut.
  - Folgerung: Fast tägliches Üben ist nicht nötig, um besser zu werden. Der Umfang zählt vermutlich mit: 90 Min. pro Woche in der Studie sind deutlich mehr als die kurzen Einheiten der App. Das spricht für die zusätzlichen 5 Min., beweist sie aber nicht.
- **Grundlage:** Overcoming Gravity S. 318–319 (fast täglich üben), S. 347, Kalym PDF-S. 870–873 (5–10 Min. in fast jeder Einheit). Studien: Hänninen 2025 (Volltext, prüft die Häufigkeit nicht). **Belege: schwach.**
- **Zu klären:** Welche Übungen je Stufe? Was gilt an Tagen, an denen das WOD viel Druck über Kopf hat? Zählt es im Verlauf?

### 2. Längere Pausen bei strikter Kraft
- **Idee:** Strikte Chest-to-Bar und L-Sit-Klimmzüge mit 2 Min. Pause (heute 60–90 Sek.). Bei Bar Muscle-Up Stufe 1 Klimmzüge und Dips im Wechsel, das spart Zeit.
- **Grund:** Beide Kraftbücher raten zu langen Pausen (Everett 2–3 Min. bei Kraft, 1–2 Min. bei Technik). Die Studien sind schwächer: Eine ältere Übersicht fand für Trainierte Vorteile über 2 Min. ([Grgic u. a. 2018](https://www.pubmed.gov/28933024/), nur Abstract). Die neuere Metaanalyse mit 21 Studien zeigt nur eine Tendenz zu längeren Pausen, keinen gesicherten Unterschied ([2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13869586/)).
- **Sätze im Wechsel:** Gegenspieler im Wechsel sparen Zeit und erlauben eher mehr Wiederholungen, ähnliche Muskeln im Wechsel kosten Wiederholungen. Klimmzüge und Dips passen also. „Gleiche Zuwächse“ stützt sich nur auf 3 von 19 Studien ([Metaanalyse 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12011898/)).
- **Grundlage:** Overcoming Gravity S. 104–107 und 114 (3 Min. Pause, Paarsätze Drücken und Ziehen), Everett S. 228, Rippetoe Kap. 8, PDF-S. 352. Studien: Grgic 2018 (nur Abstract), Metaanalysen 2025 und 2026 (Volltext). **Belege: mittel.**
- **Zu klären:** Wie lang darf die Einheit werden? Der geführte Ablauf kann bisher keine Übungen im Wechsel.

### 3. Aktive Kompression
- **Idee:** Im Langsitz die gestreckten Beine anheben, etwa 5 × 10 Sek., nach dem Dehnen der hinteren Kette. Geht zuhause ohne Geräte.
- **Grund:** Kraft in der Endposition für Toes-to-Bar und das freie Bein beim Pistol. Studien nur zu verwandten Fragen:
  - 6 Wochen Hüftbeuger-Training mit Band, 3-mal pro Woche etwa 10 Min., brachten 33 gesunden Erwachsenen rund 17 % mehr Kraft ([Thorborg u. a. 2016](https://pubmed.ncbi.nlm.nih.gov/22763117/), nur Abstract). Nicht im Langsitz und nicht in der Endposition geprüft.
  - 18 junge Turnerinnen (etwa 13 Jahre) machten 7 Wochen lang 4-mal pro Woche aktives oder statisches Dehnen. Aktiv hieß: Bein in Rückenlage aus eigener Kraft heben, 5 Sek. hoch, 5 Sek. in der Endposition halten, 5 Sek. ab, je 5-mal. Das kommt der Idee am nächsten. Die Kraft der Hüftbeuger stieg damit deutlich mehr als mit statischem Dehnen, die Beweglichkeit war nur teilweise besser, die Sprünge nicht ([Ferri-Caruana u. a. 2020](https://journals.uni-lj.si/sgj/article/view/11647)). Kleine Gruppe, Kinder, etwa 20 Min. pro Einheit.
  - Keine Studie gefunden, ob das bei Toes-to-Bar oder Pistol hilft.
- **Grundlage:** Overcoming Gravity S. 55, 111 und 114 (Kompression 3 × 10 Sek., Kraft in der Endposition). Studien: Ferri-Caruana 2020 (Volltext), Thorborg 2016 (nur Abstract). **Belege: mittel für stärkere Hüftbeuger, kein Beleg für den Übertrag auf die Skills.**
- **Zu klären:** Dosis: 5 × 10 Sek. halten (Buch) oder langsam heben und je 5 Sek. halten (Studie)? Morgenroutine, T2B-Leiter oder beides? Technik und 5 Stufen recherchieren, Figur zeichnen.

### 4. Schmerz-Knopf nach der Skill-Einheit
- **Idee:** Bei Schmerz in Schulter, Ellbogen oder Handgelenk schlägt die App eine leichtere Stufe oder einen anderen Skill vor. Bei anhaltendem Schmerz Hinweis auf Arzt oder Physio.
- **Grund:** Das Buch rät, reizende Übungen früh zu tauschen, statt ganz zu pausieren. Die Studien sprechen für eine Grenze statt für „jeder Schmerz = Tausch“:
  - Übungen mit erlaubtem Schmerz waren bei chronischen Beschwerden kurzfristig leicht besser als schmerzfreie, später gleich gut (7 Studien, 385 Personen, 3 davon zur Schulter, [Smith u. a. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5739826/)).
  - Bei chronischem Schulterschmerz war Üben in den Schmerz nicht nötig, um besser zu werden (43 Personen, [2024](https://pubmed.ncbi.nlm.nih.gov/39635498/), nur Abstract).
  - Übliche Grenze bei Sehnenschmerz: höchstens 5 von 10 während und direkt nach der Belastung, am nächsten Morgen wieder wie vorher. Quelle ist eine kleine Machbarkeitsstudie am Knie (15 Personen), kein Wirksamkeitsnachweis ([2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7905015/)).
  - Alle Studien betreffen Menschen in Behandlung, nicht frischen Schmerz im Training. Ob ein App-Hinweis Verletzungen verhindert, ist nicht untersucht.
  - Dass das Thema wichtig ist, zeigt eine Umfrage unter 93 Street-Workout-Sportlern: 62 % hatten im letzten Jahr eine Verletzung, am häufigsten an der Schulter, meist als Sehnenproblem. Als Ursache nannten sie vor allem zu viel Training ([2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8209839/)). Selbstauskunft, kleine Gruppe.
- **Folge für die Idee:** Der Knopf fragt nach der Stärke und danach, ob der Schmerz am nächsten Morgen noch da ist. Leicht und am Morgen weg: weiter. Stärker oder anhaltend: leichtere Stufe oder anderer Skill.
- **Grundlage:** Overcoming Gravity S. 197, 200, 206–207 und 268 (reizende Übung weglassen, sonst leichtere Stufe), Kalym PDF-S. 51–52 und 541 (bei Schmerz im Unterarm sofort weniger). Studien: Umfrage 2021 (Volltext), Smith 2017 und die Knie-Studie 2021 (Volltext), Schulter-Studie 2024 (nur Abstract). **Belege: mittel dafür, dass leichter Schmerz kein Stoppzeichen sein muss, schwach für den Knopf selbst.**
- **Zu klären:** Wie lange gilt der Tausch? Speicherformat und Sicherung (neues Feld).

### 5. Rudern in Zusatzblock B
- **Idee:** Ring Rows statt Band Pull-Aparts.
- **Grund:** Waagerechtes Ziehen mit echter Last fehlt in der App. Das ist ein Argument für ausgewogene Kraft, **nicht** für weniger Schulterverletzungen: Krafttraining senkt Sportverletzungen insgesamt um etwa 30 %, an der Schulter war aber kein Effekt zu sehen ([Metaanalyse 2025, 16 Studien aus Kontaktsportarten](https://pmc.ncbi.nlm.nih.gov/articles/PMC12099121/)). Dehnen allein schützt nicht ([Lauersen u. a. 2014](https://pubmed.ncbi.nlm.nih.gov/24100287/), nur Abstract).
- **Alternative:** Langhantelrudern vom Boden (beide Kraftbücher).
- **Grundlage:** Overcoming Gravity S. 182, 292 und 302 (waagerechtes Ziehen als Ausgleich), Everett S. 343–344, Rippetoe Kap. 7, PDF-S. 324–327, Kalym PDF-S. 229 (Rudern als Einstieg ins Ziehen). Studien: Metaanalyse 2025 (Volltext), Lauersen 2014 (nur Abstract). **Belege: mittel für Kraft allgemein, kein Beleg für die Schulter.**
- **Zu klären:** Ersetzen oder ergänzen? Tausch wie bei Block A an Tagen mit viel Zug? 5 Stufen, Figur.

### Für die geplante Ring-Muscle-Up-Leiter
- Basis laut Buch: 5 Klimmzüge mit der Brust zu den Ringen und 5 tiefe Ring-Dips. Danach False Grip, Übergang mit Fußhilfe, langsames Ablassen.
- Widerspruch: Rippetoe hält Ring-Dips für gefährlich, ohne Studie dazu. Er will 8–10 strikte Klimmzüge vor dem Kipping. Für die Leiter heißt das: Ring-Dips erst nach stabilem Stütz an den Ringen und nur so tief wie schmerzfrei.
- False Grip aufbauen (Kalym PDF-S. 402–409): erst beim Rudern, dann etwa 30 Sek. hängen, dann Klimmzüge damit. Den Übergang mit langsamem Ablassen üben. Er lehnt Schwung ganz ab, die Leitern der App nutzen ihn bewusst, weil er im CrossFit erlaubt ist.
- Studie mit 10 Männern: An den Ringen arbeiten Unterarm, Bizeps und Trizeps mehr als an der Stange. Die Autoren raten, zuerst den Bar Muscle-Up zu lernen und den False Grip gezielt zu kräftigen ([2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10824315/), Volltext, alle mit Schwung). Das stützt die geplante Reihenfolge Bar vor Ring.

### Geprüft und nicht empfohlen
- **Feste Deload-Woche:** In einer Studie kostete eine ganze trainingsfreie Woche etwas Beinkraft und brachte keinen Vorteil ([Coleman u. a. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10809978/)). 39 Teilnehmende, im Mittel etwa 22 Jahre. Muskelmasse und Sprungkraft waren gleich. Reduziertes Training wurde dort nicht geprüft. Everett plant leichtere Wochen alle 2–3 Wochen ein, aber für Gewichtheber mit viel mehr Umfang.
- **Wechselnde Belastungspläne (DUP):** Vorteil klein und unsicher ([Moesgaard u. a. 2022](https://pubmed.ncbi.nlm.nih.gov/35044672/), nur Abstract), eine weitere Auswertung findet ähnliche Kraftzuwächse ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC12999919/)). Dafür komplizierter.

## Aus der Auswertung von „Olympic Weightlifting“ (Greg Everett, 2. Auflage, 23. Dez. 2026)
Ganz gelesen, auch Clean, Jerk, Fehlerkorrektur, Beispielprogramme, Zusatzübungen, Beweglichkeit und Wettkampf. Das Buch liegt nur als Scan vor, die Texterkennung hat Fehler. Wettkampf, Jugendtraining, Gewichtsklassen und Nahrungsergänzung ergeben nichts für die App.

### 6. Zug-Übungen in der OHS/Snatch-Leiter
- **Idee:** In Stufe 2 oder 3 zwei kurze Technik-Übungen vor dem Hang Snatch: Mid-Hang Snatch Pull (strecken, Arme bleiben locker) und Tall Snatch (aus dem Stand unter die Stange ziehen).
- **Grund:** Das Buch baut in der Reihenfolge Position, Bewegung, Tempo, Last auf. In der App folgt auf die leere Stange direkt der Hang Squat Snatch mit 50 %, das Strecken und das Ziehen unter die Stange werden bis auf den Muscle Snatch nicht einzeln geübt. Rippetoe lehrt ebenfalls von oben nach unten (erst aus dem Hang, dann vom Boden), mit echter Stange statt Stab und nur 1–2 Wiederholungen. Studien helfen hier kaum: Zum Snatch habe ich keine gefunden. Die Übersicht zu Teil- und Ganzübung umfasst nur 3 Studien mit medizinischen Handgriffen, ohne gesicherten Unterschied ([Sattelmayer u. a. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4714441/)). Es bleibt also Trainerpraxis. Deshalb nur als kurzer Einstieg, der ganze Snatch bleibt der Hauptteil.
- **Für die Fehlertexte:** Everett sucht immer den frühesten Fehler zuerst. Stange vorn verloren: meist Gewicht zu weit vorn schon beim Start. Beim Aufstehen verloren: unten 2–3 Sek. halten, dann die Stange hochdrücken und mit dem Körper folgen.
- **Grundlage:** Everett S. 86–93 (Mid-Hang Pull, Tall Snatch) und S. 199–201 (Fehlerbilder), Rippetoe Kap. 6, PDF-S. 262–271. Studien: Sattelmayer 2016 (Volltext, keine Sportbewegungen). **Belege: schwach (Trainerpraxis).**
- **Zu klären:** Stufe 2 oder 3? Was fällt weg, damit die Einheit nicht länger wird? Zwei neue Figuren.

### 7. Aufwärmen für OHS/Snatch erweitern
- **Idee:** Vor der Einheit zusätzlich Brustwirbelsäule (Rolle, `rollts`) und Sprunggelenk (tiefe Hocke, Gewicht auf ein Knie). Heute sind es nur Schulter-Pass-Through und Schulter-Gelenkkreise.
- **Grund:** Laut Buch bremst oft die Brustwirbelsäule und nicht die Schulter, und das Sprunggelenk ist eine der wenigen Stellen, die man vor dem Training statisch dehnen soll. Studien: Mehr Beweglichkeit im Sprunggelenk geht mit weniger Vorlage in der Kniebeuge einher ([Übersicht](https://www.strongerbyscience.com/research-spotlight-ankle-mobility/), nur Zusammenfassung), und die Tiefe der Hocke hing in einer kleinen Studie mit dem Sprunggelenk zusammen, nicht mit der Beinkraft ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC7276781/)). Ist das Sprunggelenk im Selbsttest gut, bringt der Teil vermutlich wenig. Ob Rollen der Brustwirbelsäule die Überkopf-Position verbessert, ist nicht gut belegt.
- **Empfehlung:** Nur bei Schwäche im Selbsttest, dann bleibt das Aufwärmen kurz.
- **Grundlage:** Everett S. 394 (vor dem Training statisch nur in Ausnahmen, dazu Sprung- und Handgelenk), S. 401 und 405 (Brustwirbelsäule), S. 402 (Hocke mit Gewicht auf einem Knie). Studien: PMC7276781 (Volltext, klein), Sprunggelenk-Übersicht (nur Zusammenfassung). **Belege: schwach bis mittel.**
- **Entschieden:** Runde 2, nur wenn der Selbsttest dort eine Schwäche zeigt.

### 8. Schulterblätter über Kopf: Ansage prüfen
- **Idee:** Die Hinweise bei Overhead Squat und Snatch vereinheitlichen und um die Schulterblätter ergänzen.
- **Grund:** Die Bücher widersprechen sich. Everett: Schulterblätter kräftig zusammenziehen, nur leicht anheben, Handgelenk locker nach hinten. Rippetoe (beim Drücken und beim Snatch): Schultern bewusst zur Stange hochziehen, Stange über dem Schultergelenk. Die App sagt nur „aktiv nach oben“. Eine Studie, die das entscheidet, habe ich nicht gefunden.
- **Grundlage:** Everett S. 76–78, Rippetoe Kap. 3, PDF-S. 96 und 103, Kap. 6, PDF-S. 265. Studien: keine gefunden. **Belege: schwach (Bücher widersprechen sich).**
- **Entschieden vom Nutzer am 23. Dez. 2026:** Schulterblätter hochdrücken (wie Rippetoe). Gilt für Overhead Squat, Snatch und die Jerk-Leiter. Die Handstand-Ansage „Schultern zu den Ohren“ bleibt davon unberührt.

### 9. Snatch-Drücken in der Hocke (Sots Press)
- **Idee:** Mit Stab, später leerer Stange, als Wahlübung im Warm-up vor Snatch und Overhead Squat oder in Stufe 2.
- **Grund:** Trainiert Hüfte, Brustwirbelsäule und Schulter in genau der Position, die gebraucht wird. Everett nennt die Übung ausdrücklich als Aufwärmen vor dem Snatch. Krafttraining über den vollen Bewegungsumfang verbessert die Beweglichkeit ähnlich wie Dehnen ([Afonso u. a. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8067745/)). Das sind 11 sehr unterschiedliche Studien, viele mit Untrainierten oder Älteren. Zur Übung selbst keine Studie gefunden.
- **Einstieg laut Buch:** Die Stange in der Hocke zuerst nur über Kopf halten und ein Stück absenken.
- **Grundlage:** Everett S. 366. Studien: Afonso 2021 (Volltext). **Belege: mittel für das Prinzip, keine Studie zur Übung.**
- **Zu klären:** Sehr anspruchsvoll, ab welcher Teststufe in Schulter und Brustwirbelsäule anbieten?

### 10. Hook Grip
- **Idee:** Ein Satz in der Anleitung der Snatch-Übungen: Daumen unter die Finger, über Kopf lösen. Dazu eine kurze Daumendehnung.
- **Grund:** In einer kleinen Studie mit 11 trainierten Männern lag das Maximum im Power Clean mit Hook Grip höher ([Oranchuk u. a.](https://pubmed.ncbi.nlm.nih.gov/30204518/), nur Abstract). Zum Snatch keine eigene Studie gefunden. Über Kopf widersprechen sich die Bücher: Everett löst ihn, weil das Handgelenk sonst oft nicht nach hinten kommt, Rippetoe behält ihn.
- **Grundlage:** Everett S. 80, 118 und 199 (über Kopf lösen), S. 403 (Daumendehnung), Rippetoe Kap. 6, PDF-S. 225–226 und 265 (über Kopf behalten). Studien: Oranchuk (nur Abstract, 11 Männer). **Belege: schwach.**
- **Zu klären:** Nutzt du ihn schon? Dann reicht der Hinweis oder die Idee entfällt.

### 14. Front Rack: Beweglichkeit für Clean, Front Squat und Thruster
- **Idee:** Eigener kleiner Block im Warm-up, wenn das WOD Clean, Front Squat oder Thruster enthält: Handgelenk beugen und strecken, Schulter-Außenrotation, Trizeps und Latissimus mit gebeugtem Arm dehnen, dann 5 langsame Front Squats mit leerer Stange, unten 2–3 Sek. halten, Ellbogen hoch.
- **Grund:** Beide Kraftbücher sind sich einig: Die Stange liegt auf den Schultern, nicht in den Händen, die Ellbogenhöhe entscheidet, wenige Finger unter der Stange reichen. Scheitert das, nennen sie Handgelenk, Trizeps und Schulter als Grund. Die App hat Übungen für Handgelenk und Latissimus, aber keine für den Trizeps und keinen Front-Rack-Bezug. In einer Studie mit 20 CrossFit-Athleten hatten die mit sauberem Clean-Catch vor allem mehr Außenrotation der Schulter, Pronation des Unterarms und Streckung im Handgelenk ([2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9564783/)). Der Trizeps gehörte nicht zu den drei wichtigsten Werten. Schwächen: Nur 8 von 20 waren sauber, sie trainierten auch schon länger und mehr, und die Gradzahlen im Text widersprechen sich, also nicht als Zielwerte übernehmen. Ob Dehnen den Clean verbessert, lässt die Studie ausdrücklich offen.
- **Grundlage:** Everett S. 129–130 und 145–146, Rippetoe Kap. 6, PDF-S. 255–257. Studien: PMC9564783 (Volltext). **Belege: schwach (Zusammenhang gezeigt, Wirkung nicht).**
- **Zu klären:** Hast du damit überhaupt ein Problem? Wenn nicht, entfällt die Idee. Sonst auch im Selbsttest aufnehmen?

### 15. Hinweis zur Handpflege
- **Idee:** Ein Satz bei Toes-to-Bar, Bar Muscle-Up und Rope Climb: Hornhaut flach halten, Hände pflegen, bei Rissen die Stange meiden.
- **Grund:** Everett widmet dem einen eigenen Abschnitt, ein Riss kostet Trainingstage. Erfahrungswissen. Eine Studie, die Pflege oder Feilen prüft, habe ich nicht gefunden. Bekannt ist nur aus einer Umfrage unter 145 Ruderern: Etwa 69 % haben meistens Hornhaut und finden sie nicht schmerzhaft, Blasen kommen vor allem zu Saisonbeginn oder bei ungewohnter Belastung ([2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8779584/)). Das spricht eher für langsames Steigern der Stangenarbeit.
- **Ergänzung aus Kalym:** Hornhaut flach feilen, aber nicht ganz entfernen. Nach dem Training eincremen, vor allem nach Flüssigkreide, weil deren Alkohol austrocknet.
- **Grundlage:** Everett S. 278–279, Kalym PDF-S. 53–54. Studien: Ruder-Umfrage 2022 (Volltext, kein Beleg für den Nutzen). **Belege: schwach (nur Bücher).**
- **Zu klären:** Nützlich oder für dich selbstverständlich?

### Nächste Leiter: Jerk und Überkopf-Stabilität (Entwurf, Grundzüge abgestimmt)
**Ziel:** die Lücke zwischen Kraft und Stabilität über Kopf schließen. Die Beine bringen die Stange nach oben, der Körper drückt sich darunter, oben steht sie ruhig.

| Stufe | Inhalt | Vorschlag für „geschafft“ |
|---|---|---|
| 1 Position | Drücken von vorn, oben 3 Sek. halten, dazu langsames Eintauchen (Dip) mit Pause | 5 Wdh. mit leerer Stange, Schulterblätter hochgedrückt, Kopf durch die Arme, Rippen unten |
| 2 Push Press | Dip und Antrieb senkrecht, 2 Sek. Pause im Dip, danach normale Wdh. | 3 × 5, Fersen bleiben im Dip am Boden, Stange läuft nah am Gesicht |
| 3 Power Jerk | Tall Jerk (Stange auf halber Höhe, nur darunter drücken), dann Power Jerk | 5 × 3, Arme beim Landen gestreckt, kein Nachdrücken |
| 4 Split-Position | Fußarbeit ohne Stange, Jerk Balance, leichter Split Jerk | 5 × 3, vorderes Schienbein senkrecht, hinteres Knie gebeugt |
| 5 Jerk mit Last | Split oder Power/Push Jerk nach Wahl, ansteigend, danach schwere Stange 3–5 Sek. über Kopf halten | 5 × 2 bei etwa 75 % des Bestwerts der gewählten Art ohne Nachdrücken |
| 6 Schwer und im WOD | Einzelne schwere Jerks nach Wahl, dazu Push Jerk in Serie mit mittlerem Gewicht | 3 Einzelne bei etwa 85–90 % des Bestwerts der gewählten Art und eine saubere Zehner-Serie |

Die Aufteilung in 6 Stufen, die Kriterien, Sätze und Prozentwerte sind ein **eigener Vorschlag**, sie stehen so in keiner Quelle.

**Typische Fehler für die Hinweise in der App:**
- Im Dip nach vorn auf die Zehen kippen. Hilfe: Gewicht Richtung Ferse, Oberkörper aufrecht, Hände locker, Dip mit Pause üben.
- Stange nach vorn statt nach oben drücken. Hilfe: Gesicht nach hinten ziehen, Stange leicht nach hinten führen.
- Nachdrücken mit gebeugten Armen. Hilfe: Tall Jerk, aktiv unter die Stange drücken.
- Im Split nach vorn springen oder das hintere Knie durchstrecken. Hilfe: Hüfte unter die Stange, Jerk Balance. Aufstehen: erst vorderer Fuß ein Drittel zurück, dann hinterer Fuß nach vorn.

**Grundlage:**
- Bücher: Everett S. 157–176 (Lernreihenfolge, Split-Position, Jerk Balance), S. 207–212 (Fehler), S. 356 (schwere Stange 3–5 Sek. halten). Rippetoe S. 116 und 313–315 (Push Press ergänzt das strikte Drücken, ersetzt es nicht; Dip nicht auf die Zehen).
- Reihenfolge: Übersicht von Soriano 2019 ([PMC6548056](https://pmc.ncbi.nlm.nih.gov/articles/PMC6548056/), 13 Studien) empfiehlt Drücken, Push Press, Push Jerk, Split Jerk. Sie stützt sich dabei auf Lehrbücher, **Trainingsstudien über mehrere Wochen gab es keine**, und auch die eigene Suche fand keine. **Schwach.**
- Lernen von vorn nach hinten: Moore und Quintero 2019 (nur Zusammenfassung), 4 Anfänger aus einem CrossFit-Programm lernten Clean und Snatch genauer, wenn die Teile in der Reihenfolge der Bewegung geübt wurden. Nicht am Jerk geprüft. **Schwach.** Die Leiter folgt dem nur teilweise: Dip und Antrieb kommen zuerst, die Position über Kopf wird aber schon in Stufe 1 geübt.
- Senkrechter, kontrollierter Dip: Nagao 2026 (nur Zusammenfassung), 13 japanische Nationalheber. Bei Fehlversuchen beugten die Knie schneller, bei gelungenen kam die Stange beim Fangen weiter nach hinten. Passt zu den Büchern, aber nur Elite und nur ein Vergleich. **Schwach bis mittel.**
- Gewichte: [Soriano 2024](https://eprints.chi.ac.uk/id/eprint/7743/), 18 trainierte Männer, darunter CrossFitter. Bestwerte im Mittel: Push Jerk etwa 7 %, Split Jerk etwa 15 % über Push Press. In einer Studie mit 46 Männern (Soriano 2020, nur Abstract) waren die Abstände bei CrossFittern kleiner als bei Gewichthebern. Taugt als grober Vergleich, wo es fehlt, nicht als Ziel. **Mittel.**
- Split oder ohne Split: [PMC11433488](https://pmc.ncbi.nlm.nih.gov/articles/PMC11433488/), 32 Elite-Heber. Der Split steht nach vorn und hinten deutlich stabiler als der Jerk in die tiefe Hocke. Kein Vergleich mit dem Power Jerk. **Mittel für den Split bei schweren Gewichten**, nur an Elite gemessen.
- Belastung: [Lake 2006](https://ojs.ub.uni-konstanz.de/cpa/article/view/275/234), 7 Freizeit-Heber bei 80 %. Der vordere Fuß landet mit etwa dem 3,4-Fachen des Körpergewichts, die Autoren raten bei Unerfahrenen zur Vorsicht. Spricht für die Split-Position erst in Stufe 4. **Schwach.**
- Schwere Stange über Kopf halten: keine Studie gefunden, nur Everett. **Schwach.**

**Bewusst weggelassen:**
- **Drücken im Nacken**, obwohl Everett damit beginnt und auch die Übersicht von 2019 es für Einsteiger als leichter zu lernen beschreibt. Rippetoe (S. 314) hält die Schulterposition für ungünstig, und dieselbe Übersicht rät bei eingeschränkter Schulter-Beweglichkeit davon ab. In einer Messung an 8 Bodybuildern ([PMC9354811](https://pmc.ncbi.nlm.nih.gov/articles/PMC9354811/)) arbeitete die mittlere und hintere Schulter mehr, zur Sicherheit sagt das nichts.
- **Wackelnde Lasten** (Kettlebell am Band, schwingende Scheiben): Keine Studie zeigt mehr Stabilität über Kopf. Beim Drücken arbeitete die vordere Schulter mit der Kettlebell sogar etwas weniger als mit der Kurzhantel ([PMC6033506](https://pmc.ncbi.nlm.nih.gov/articles/PMC6033506/)).

**Besprochen am 23. Dez. 2026:**
- Der Nutzer macht bei schweren Gewichten Split Jerk und Power/Push Jerk, je nach Laune. Beide bleiben deshalb in der Leiter.
- Bestwerte für Push Press und Jerk gibt der Nutzer selbst ein. Sie bleiben wie bei OHS/Snatch nur auf dem Gerät und kommen in die Sicherung.
- Belastungsgruppe „Drücken über Kopf“ wie der Handstand Walk. Beide laufen also nie gleichzeitig als Paar.
- Stufe 5 und 6: Die Art (Split oder Power/Push Jerk) wird vor jeder Einheit frei gewählt, mit eigenem Bestwert je Art. Die Prozentwerte rechnen mit dem Bestwert der gewählten Art. Den Split übt Stufe 4 in jedem Fall.

**Vor dem Bauen zu erledigen:** Kriterien, Sätze und Prozentwerte abstimmen. Neue Strichfiguren und Übungen: Push Press, Tall Jerk, Power Jerk, Split-Position, Jerk Balance, Split Jerk, Halten über Kopf.

### Geprüft und nicht empfohlen (Everett)
- **Morgens nicht statisch dehnen:** Das Buch rät davon ab, weil es dann weniger wirke. Nach seinen eigenen Worten zählt aber vor allem, über lange Zeit dranzubleiben. Die feste Morgenroutine ist dafür wichtiger. Eigene Studien zur Tageszeit nicht gesucht. Er empfiehlt morgens sanfte, dynamische Bewegung, die Gelenkkreise der App decken das ab.
- **Anspannen und Nachdehnen als überlegene Methode:** Langfristig etwa gleich gut wie statisches Dehnen, beide besser als dynamisches ([Konrad u. a. 2024, 77 Studien](https://pmc.ncbi.nlm.nih.gov/articles/PMC10980866/)). Die App nutzt beides, so lassen.
- **Rollen gegen „Verklebungen“:** Die Erklärung ist nicht belegt. Kurzfristig wird man beweglicher, für Leistung und Erholung ist der Nutzen klein ([Metaanalyse 2019, 21 Studien](https://pmc.ncbi.nlm.nih.gov/articles/PMC6465761/)): Beweglichkeit +4 %, Sprint +0,7 %, Muskelkater danach −6 %, und das ohne Verblindung.
- **Eigene Bauch- und Rückentage, Sprungtraining:** Neben drei CrossFit-Stunden schon genug enthalten.

## Aus der Auswertung von „Starting Strength“ (Mark Rippetoe, 3. Auflage, 23. Dez. 2026)
Ganz gelesen, einschließlich aller Technikkapitel. Vieles darin ist die Erfahrung des Autors ohne Studie. Das Buch richtet sich an Kraft-Anfänger, nicht an CrossFit-Sportler.

### 11. RDL mit Gewichtsverlauf und Steigerung
- **Idee:** Gewicht nach jeder RDL-Einheit speichern, beim nächsten Mal anzeigen und kleine Schritte vorschlagen (z. B. +2,5 kg), wenn alle 4 × 8 sauber waren.
- **Grund:** Der Kern des Buchs: Ohne geplante Steigerung passt sich der Körper nicht weiter an. Die App beschreibt nur die Anstrengung und schlägt zum Einstieg etwa ein Viertel des Deadlift-Maximums vor. Das Buch nennt für schwere RDLs 65–75 % bei 5–10 Wiederholungen, normal schnell. Für das langsame Tempo der App ist das zu viel und kein direktes Ziel. Schwere Lasten bringen mehr Maximalkraft als leichte, zwischen schwer und mittel ist der Unterschied nicht gesichert ([Lopez u. a. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8126497/), drei Viertel Untrainierte).
- **Wichtigster Fund:** In der Studie, auf der Tempo und Wiederholungen des RDL in der App beruhen, wurde das Gewicht laufend gesteigert, bis jeder Satz anstrengend war (8 von 10). Alle standen erhöht auf einer Kiste, 3-mal pro Woche ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC11212372/)). Genau diese Steigerung fehlt der App. Einschränkung: nur 6 Personen pro Gruppe, alle ohne Erfahrung im Kreuzheben, und eine der zwei Übungen war ein Jefferson Curl.
- **Technik-Ergänzung aus dem Buch:** Stange bleibt am Bein, mit dem Latissimus nach hinten drücken. Knie wandern auf dem Weg nach unten nicht mehr nach vorn. Blick 3–4 m vor dir auf den Boden, oben neu einatmen und nicht ins Hohlkreuz.
- **Grundlage:** Rippetoe Kap. 7, PDF-S. 302–308 (RDL) und Kap. 8, PDF-S. 343 und 356 (Steigerung). Studien: PMC11212372 (Volltext, 6 Personen pro Gruppe), Lopez 2021 (Volltext). **Belege: mittel, von allen Ideen am besten belegt.**
- **Zu klären:** Neues Feld samt Sicherung, Werte nur auf dem Gerät. Pause von 60 Sek. auf 2 Min. verlängern (siehe Idee 2)?

### 12. Aufwärmsätze ausrechnen
- **Idee:** Bei Einheiten mit Last (OHS/Snatch ab Stufe 3, RDL) konkrete Aufwärmgewichte anzeigen, z. B. leere Stange, dann 2 bis 3 Schritte mit fallenden Wiederholungen.
- **Grund:** Beide Bücher steigern in Stufen und wollen dabei nicht ermüden. Die App sagt nur „leicht ansteigend“. Für die Leistung bringt es laut Studien wenig: Bei Trainierten machten 1–2 Aufwärmsätze gegenüber keinem keinen Unterschied ([Volltext](https://pmc.ncbi.nlm.nih.gov/articles/PMC13818914/)). Wenn, dann ist ein Satz mit 80 % des Arbeitsgewichts besser als viele leichte ([Ribeiro u. a. 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7558980/), 40 Männer).
- **Empfehlung:** Für den RDL nur ein Aufwärmsatz mit etwa 80 %. Für den Snatch 2–3 Schritte, dort geht es um Technik und Sicherheit, nicht um mehr Leistung.
- **Grundlage:** Everett S. 38–39, Rippetoe Kap. 8, PDF-S. 350–352. Studien: PMC13818914 und Ribeiro 2020 (beide Volltext). **Belege: mittel, spricht eher gegen viele Aufwärmsätze.**
- **Zu klären:** Reicht dir das so? Nach dem WOD ganz weglassen?

### 13. Knie nach außen als erster Tiefen-Hinweis
- **Idee:** Bei tiefer Hocke und Overhead Squat zuerst Stand und Knie prüfen lassen (Fußspitzen etwa 30 Grad außen, Knie folgen), erst dann Dehnübungen empfehlen.
- **Grund:** Laut Buch fehlt die Tiefe meist wegen Stand und Knien, nicht wegen kurzer Beinrückseiten. Das ist die Erfahrung des Autors, keine Studie dazu geprüft. Seine Übung dafür: unten in der Hocke die Knie mit den Ellbogen nach außen drücken, Everett zeigt dieselbe Dehnung. Tiefe Kniebeugen gelten bei gesunden Knien und guter Technik als unbedenklich ([Übersicht 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11618833/): 14 von 15 Studien ohne Schaden).
- **Grundlage:** Rippetoe Kap. 2, PDF-S. 28, 36, 55 und 61, Everett S. 399. Studien: Übersicht 2024 (Volltext). **Belege: schwach für den Hinweis, mittel für die Sicherheit tiefer Kniebeugen.**
- **Zu klären:** Nur als Text in der Anleitung oder als eigener Schritt vor dem Hocke-Test?

### Geprüft und nicht empfohlen (Rippetoe)
- **Das Programm selbst:** Dreimal pro Woche schwere Kniebeugen mit Steigerung in jeder Einheit ist für Anfänger gedacht und passt nicht neben drei CrossFit-Stunden.
- **Rund 2,2 g Eiweiß pro kg, 3.500–6.000 kcal und 4 Liter Milch am Tag:** Für Muskelaufbau ist ab etwa 1,6 g Eiweiß pro kg im Mittel kein weiterer Zuwachs zu sehen ([Morton u. a. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/), Streubereich 1,0–2,2 g). Der Rest zielt auf sehr dünne Anfänger.

## Aus der Auswertung von „Complete Calisthenics“ (Ashley Kalym, 2014, 23. Dez. 2026)
Text ganz gelesen (888 PDF-Seiten), die Übungsfotos nicht einzeln angesehen. Das Buch nennt **keine einzige Studie**, alles ist Erfahrung des Autors. Stark ist es bei klaren Übungsreihen ohne Geräte. Vieles hat die App schon: Ausstieg aus dem Handstand als eigene Stufe, Fersen von der Wand lösen, Klimmzug-Negative, Box-Pistol, Gegengewicht, Scheibe unter der Ferse, Hollow, Scap Pulls, Scap Push-ups, Handballen-Lift-offs, Anspannen in der Dehnung.

### 16. L-Position vorbereiten, vor allem für die Seil-Leiter
- **Idee:** L-Sit in kleinen Schritten: Knie angezogen, ein Bein gestreckt, beide Beine schräg, beide waagerecht. In der Box zwischen Boxen oder am Barren, zuhause zwischen zwei stabilen Stühlen oder mit den Fersen am Boden.
- **Grund:** Stufe 4 der Seil-Leiter verlangt 5 strikte L-Sit-Klimmzüge, davor übt die App die L-Position nirgends. Als leichtere Form gibt es nur „Knie angezogen“ als Hinweis. Eine Studie zum L-Sit-Training habe ich nicht gefunden. Verwandt ist das Hüftbeuger-Training aus Idee 3, beide Ideen gehören zusammen: Idee 3 ist die Übung zuhause, diese hier die Anwendung in der Box.
- **Dosis laut Buch:** 30 Sek. Halten insgesamt, verteilt auf so viele Sätze wie nötig, dann immer weniger und längere Sätze. Gehen 30 Sek. am Stück, folgt die nächste Stufe. Einfache Regel, aber eine Setzung des Autors ohne Studie.
- **Grundlage:** Kalym PDF-S. 621–631 (Stufen), 282 (L-Klimmzug), 532 und 856 (30-Sekunden-Regel). Studien: keine direkte, verwandt Ferri-Caruana 2020 und Thorborg 2016 (Idee 3). **Belege: schwach.**
- **Zu klären:** In Seil-Stufe 3 einbauen oder in Zusatzblock B? Was fällt dafür weg? Hält ein Stuhl zuhause sicher?

### 17. Klimmzug-Negative auch in der Seil-Leiter
- **Idee:** In den Stufen 4 und 5 (auf dem Weg zum Legless) ein Baustein Klimmzug-Negative. Heute gibt es sie nur in Stufe 1 des Bar Muscle-Up.
- **Grund:** Das Buch nennt zwei Wege zu mehr Zugkraft: langsames Ablassen und Halten in drei Ellbogenwinkeln. Eine Studie hat beides bei starken Kletterern verglichen, 5 Wochen lang 2-mal pro Woche 6 Sätze ([2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10813506/), Volltext):
  - Das Klimmzug-Maximum mit Zusatzgewicht stieg mit Ablassen um 5,0 %, mit Halten um 2,2 %. Beide lagen über der Gruppe ohne Zusatztraining, untereinander war der Unterschied nicht gesichert.
  - Schneller und kräftiger im Zug wurde nur die Gruppe mit Ablassen (und die mit Sprung-Klimmzügen). Dem Halten bescheinigen die Autoren mit reinem Körpergewicht sehr wenig Wirkung.
  - Schwächen: nur 6–9 Personen pro Gruppe, 11 von 41 brachen ab, und zum Ablassen gehörten explosive Klimmzüge. Nicht am Seil geprüft.
- **Folge:** Ablassen ja, das Halten in drei Winkeln aus dem Buch eher nicht. Halten wirkt außerdem vor allem in dem Winkel, in dem man übt ([Oranchuk u. a. 2019](https://pubmed.ncbi.nlm.nih.gov/30580468/), nur Abstract und Zitat in der Kletterstudie).
- **Grundlage:** Kalym PDF-S. 242 und 249 (Ablassen), 247 (Halten), 269 (Zugübungen als Hilfe fürs Seil). Studien: Kletterstudie 2024 (Volltext), Oranchuk 2019 (nur Abstract). **Belege: mittel für Zugkraft, kein Beleg fürs Seil.**
- **Zu klären:** Statt eines Satzes L-Sit-Klimmzüge oder zusätzlich? Ablassen macht Muskelkater, also nicht vor Tagen mit viel Zug im WOD.

### 18. Strikte Vorstufen bei Toes-to-Bar
- **Idee:** In Stufe 1 und 2 der T2B-Leiter ein Baustein ohne Schwung: Knie langsam zur Brust, später gestreckte Beine bis zur Waagerechten, 2 × 5 mit langsamem Ablassen.
- **Grund:** Die Leiter arbeitet von Anfang an mit Kip-Schwung. Das Buch baut umgekehrt auf: erst strikt Knie, dann gestreckte Beine, dann bis zur Stange, den Schwung durch Druck der gestreckten Arme auf die Stange bremsen. Dasselbe Prinzip nutzt die App beim Bar Muscle-Up schon (erst strikte Kraft, dann Kip). Eine Studie, die strikt und mit Schwung vergleicht, habe ich nicht gefunden.
- **Grundlage:** Kalym PDF-S. 705–706 (Knie heben), 714 (Beine heben), 150 (ohne Schwung). Studien: keine gefunden. **Belege: schwach (nur Buch).**
- **Zu klären:** Zusätzlich oder statt Hollow Hold? Kannst du schon strikte Toes-to-Bar? Dann bringt es dir wenig.

### 19. Hand-Balance zuhause ohne Wand (Frog Stand)
- **Gestrichen am 23. Dez. 2026**, nicht wieder vorschlagen.
- **Idee:** Freiwillige Übung für zuhause: Hände am Boden, Knie außen an die Ellbogen, Gewicht nach vorn, Füße lösen. Leichter Einstieg: Füße am Boden lassen und nur Gewicht verlagern. Kissen vor den Kopf legen.
- **Grund:** Zuhause gibt es keine freie Wand, deshalb fehlt dort jede Handstand-Übung. Der Frog Stand übt, das Gleichgewicht mit den Händen zu steuern. Genau das macht im Handstand die Hauptarbeit: 12 erfahrene Turner hielten ihn mehr als 75 % der Zeit über die Handgelenke ([Blenkinsop u. a. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5541526/), Volltext). Ob der Frog Stand den Handstand verbessert, hat niemand untersucht, soweit ich finde. Dagegen spricht: Die Arme sind gebeugt, die Linie ist eine andere. Er belastet die Handgelenke in voller Streckung.
- **Grundlage:** Kalym PDF-S. 545–546 (Frog Stand, 30 Sek. gesamt), 543 (Planche Lean als weitere Übung ohne Wand). Studien: Blenkinsop 2017 (nur die Steuerung im Handstand). **Belege: schwach.**
- **Zu klären:** Hast du morgens dafür überhaupt Lust? Dein Morgen soll einfach bleiben, deshalb höchstens am Wochenende oder unter „Mehr“.

### 20. Schulterblätter nach unten drücken, ohne Stange
- **Gestrichen am 23. Dez. 2026**, nicht wieder vorschlagen.
- **Idee:** Ersatz für Scap Pulls zuhause: im Stütz auf einem stabilen Stuhl oder zwischen zwei Stühlen, Arme gestreckt, den Körper sinken lassen und nur aus den Schultern wieder hochdrücken. Füße bleiben am Boden und nehmen Gewicht ab.
- **Grund:** Gleiche Bewegung der Schulterblätter wie beim Scap Pull (nach unten), nur aus dem Stütz statt aus dem Hang. In einer EMG-Studie mit 15 Gesunden arbeitete der untere Kapuzenmuskel beim Hochdrücken deutlich ([Volltext nicht frei abrufbar](https://pmc.ncbi.nlm.nih.gov/articles/PMC2953285/), nur Suchzusammenfassung). Der Latissimus wird vermutlich ebenfalls gebraucht, dafür fand ich keinen Beleg. Den Griff und die Dehnung im Hang ersetzt die Übung nicht.
- **Grundlage:** Kalym PDF-S. 63 (Scapula Dip). Studien: EMG-Studie (nur Suchzusammenfassung). **Belege: schwach.**
- **Zu klären:** Der Vorschlag von Scap Pulls zuhause lag sehr wahrscheinlich am Ort-Schalter (siehe `SAMMELLISTE.md`), nötig ist ein Ersatz also nicht. Willst du die Übung trotzdem?

### 21. Handstand: Finger und Ellbogen früher erklären
- **Idee:** Schon in Stufe 2 kurz erklären, womit man steuert: Kippst du Richtung Rücken, Finger fest in den Boden. Fällst du zurück auf die Füße, Ellbogen leicht beugen und Schultern nachschieben. Heute kommt die Arbeit mit den Fingern erst in Stufe 3, das Beugen der Ellbogen gar nicht vor.
- **Grund:** 25 Sportstudierende bekamen 5 Einheiten nur zur Arbeit mit Handgelenk und Fingern. Die schwächere Hälfte hielt danach länger frei, die bessere nicht ([Rohleder und Vogt 2019](https://journals.uni-lj.si/sgj/article/view/12275), Volltext). Der Gewinn war klein (0,4 auf 0,8 Sek.), und es gab keine Kontrollgruppe. Bei erfahrenen Turnern ist das Handgelenk die häufigste Steuerung, der Ellbogen die zweithäufigste (Blenkinsop 2017).
- **Wann:** Nur ganz am Anfang sinnvoll. Wer schon einige Sekunden frei steht, hat laut Studie nichts davon.
- **Grundlage:** Kalym PDF-S. 447 (Finger beim Überkippen, Ellbogen beim Zurückfallen). Studien: Rohleder und Vogt 2019, Blenkinsop 2017 (beide Volltext). **Belege: mittel für das Prinzip, schwach für den Nutzen.**
- **Zu klären:** Bist du über diese Stufe schon hinaus? Der Textfehler zu diesem Thema steht getrennt in `SAMMELLISTE.md`.

### Geprüft und nicht empfohlen (Kalym)
- **Viele kleine Sätze über den Tag („Greasing the Groove“):** Bei gleichem Wochenumfang bringt häufigeres Training nicht mehr Kraft ([Metaanalyse 2018, 12 Studien](https://pmc.ncbi.nlm.nih.gov/articles/PMC6081873/)). Es hilft höchstens, mehr Umfang unterzubringen. Ohne Stange zuhause ohnehin kaum machbar.
- **Leichtere Woche alle 8–12 Wochen:** Er nennt die Zahl selbst ungenau. Siehe oben unter „Feste Deload-Woche“.
- **Dehnungen nur 15–20 Sek. halten:** Für die App kein Grund zur Änderung, sie rechnet in Minuten pro Woche. Seine Regel „lieber täglich 10 Min. als selten lang“ passt zur Morgenroutine.
- **5 Min. und mehr in der tiefen Hocke sitzen:** Die tiefe Hocke gibt es schon. Eine Studie, ob langes Sitzen darin beweglicher macht, habe ich nicht gefunden.
- **Kein Schwung bei Klimmzug und Muscle-Up:** Passt nicht zum CrossFit. Erst strikte Kraft, dann Kip bleibt richtig.
- **Klimmzüge hinter dem Nacken, Planche, Front Lever, Human Flag:** Kein Nutzen für die gewählten Skills, dafür viel Last auf Schulter und Ellbogen.
- **Hamstring Curl am Boden:** Ist der Nordic Hamstring, den du abgewählt hast.

### Behauptungen im Buch, die nicht oder schlecht belegt sind
- **„Calisthenics verletzt kaum“:** Die Umfrage bei Idee 4 zeigt 62 % Verletzte im Jahr. Eine größere Umfrage mit 543 Personen habe ich bewusst nicht benutzt: Sie untersucht eine australische Turn- und Tanzsportart gleichen Namens.
- **„Beintraining macht über Hormone den ganzen Körper stärker“:** Widersprüchlich, eher nein. In einer Studie wuchs der Armmuskel mit und ohne vorheriges Beintraining gleich ([West u. a. 2010](https://pubmed.ncbi.nlm.nih.gov/19910330/)), eine andere fand Vorteile ([Rønnestad u. a. 2011](https://pubmed.ncbi.nlm.nih.gov/21327794/)). Beide nur als Abstract.
- **„Rollen löst Narbengewebe“:** Nicht belegt, siehe Rollen unter Everett.
- **„Sehnen brauchen bis zu 10-mal so lange wie Muskeln“:** Keine Quelle im Buch, keine Bestätigung gefunden. Langsam steigern bleibt trotzdem vernünftig.
- **Eiweiß etwa 2 g pro kg, Paleo, Verzicht auf Getreide, feste Schlafenszeit:** Zum Eiweiß siehe Morton 2018 unter Rippetoe. Den Rest habe ich nicht geprüft, er betrifft die App nicht.

## Aus der Auswertung von „Feeding the Frasers“ (Sammy Moniz, 23. Dez. 2026)
Reines Kochbuch. Gelesen: Einleitung, alle Rezepttexte und Tipps. Zutatenlisten und Kochschritte nur teilweise, weil sie nichts mit der App zu tun haben. Kein Training, keine Nährwerte, keine Mengenempfehlungen. **Keine Idee für die App.** Ernährung wäre ein neues Thema und müsste erst grundsätzlich entschieden werden.

## Aus der Auswertung von Squat University und Knees Over Toes Guy (24. Dez. 2026)
**Was gelesen wurde:** nur die kostenlosen Artikel, ausgewählt nach Thema.
- **Squat University** (Aaron Horschig, Blog, 98 Artikel gesichtet): 27 ganz gelesen (Overhead Squat, Schulter, Brustwirbelsäule, Hüfte, Sprunggelenk, Pistol, Knie, Rücken, Fuß), 7 nur in den praktischen Teilen (Sehnen an Knie und Ferse, Hamstring, McGill Big 3, Hüfte seitlich, Ellbogen), der Rest nicht.
- **Knees Over Toes Guy** (Ben Patrick, „KOT“, Substack, 108 Artikel gesichtet): 60 ganz gelesen, der Rest nicht.
- **Nicht gesehen:** Videos und Bilder, die Bücher beider Autoren (Squat Bible, Rebuilding Milo, Knee Ability Zero, ATG for Life) und bezahlte Inhalte.

**Stand der Studien:** Alle Studien in diesem Abschnitt sind **nur als Zusammenfassung aus der Suche** bekannt, außer Kinoshita 2023 (22) und Smith 2017 (23), die im Volltext gelesen sind. Vor dem Bauen einer Idee die wichtigste Studie ganz lesen.

**Einordnung:** KOT stützt sich fast nur auf eigene Erfahrung und verkauft passende Geräte (Schrägbretter, Schuhe, Laufband). Squat University zitiert mehr Studien, verkauft aber ebenfalls Bücher und Produkte. Prävention und Langlebigkeit sind ausdrücklich gewünscht. Die App kann nichts diagnostizieren, die Ideen sind Kräftigung und Regeln, keine Behandlung.

**Entschieden am 24. Dez. 2026:** Ideen 22, 23 und 24 sind **mit 5.7 gebaut**, Einzelheiten im `CHANGELOG.md`. Die Schmerzgrenze liegt auf Wunsch des Nutzers bei 5 von 10. Danach kommt die Jerk-Leiter mit den Ideen 25 und 26.

| Empfehlung | Ideen |
|---|---|
| Gebaut mit 5.7 | 22 Waden, 23 Regeln, wenn etwas zwickt, 24 Knie-über-Zeh-Stufen prüfen |
| Mit der Jerk-Leiter | 25 Außenrotation mit Drücken, 26 Überkopf-Check |
| Gut möglich | 27 Step-downs, 28 Hip Airplane, 29 Beinbeuger mit Handtuch |
| Eher nicht nötig | 30 Curl-up, 31 Good Morning im Sitzen, 32 Rückwärtsgehen, 33 Fußkraft, 34 Sprunggelenk-Hinweis |

### 22. Waden: hochdrücken und oben halten, gestreckt und gebeugt
- **Idee:** 5 Wdh., oben 5 Sek. halten, unten ganz in die Dehnung. Ein Satz mit gestrecktem, einer mit gebeugtem Knie. Stufen: beide Beine mit Halt, ohne Halt, ein Bein mit Halt, ein Bein ohne Halt, mit Gewicht. Geht auf der Treppenstufe oder auf einer Scheibe in der Box.
- **Grund:** Die App dehnt die Wade und senkt die Fersen ab (`heeldrop`), kräftigt sie aber nicht gezielt nach oben und nie mit gebeugtem Knie. Wadenkraft nimmt im Alter stark ab: beim einbeinigen Fersenheben im Mittel 28,7 Wdh. unter 40 Jahren, 11,8 über 60 ([Übersicht](https://pmc.ncbi.nlm.nih.gov/articles/PMC9246404/)).
- **Grundlage:** KOT ([Lower Legs Simplified](https://kneesovertoesguy.substack.com/p/atg-lower-legs-simplified)), Squat University ([Achillessehne](https://squatuniversity.com/2019/01/06/rehabbing-achilles-tendinopathy/), nur Auszug). Studien: Stehend wuchs die Wade deutlich mehr als sitzend, der tiefe Wadenmuskel (Soleus) in beiden ähnlich ([Kinoshita 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835/), Volltext: 14 Untrainierte, 12 Wochen, 2-mal pro Woche 5 × 10 mit 70 % des Maximums an Geräten). Das ist viel mehr Umfang als hier geplant, die 5 × 5 Sek. stammen nur von KOT. Das gestreckte Knie ist also Pflicht, das gebeugte eine Ergänzung. Bei schmerzender Achillessehne halfen langsames schweres Training und reines Absenken gleich gut ([Beyer 2015](https://pubmed.ncbi.nlm.nih.gov/26018970/), 58 Personen). Zur Beweglichkeit widersprüchlich: [Übersicht 2013](https://link.springer.com/doi/10.1186/1757-1146-6-46) mit Gewinn, bei [jungen Fußballern](https://pure.eur.nl/en/publications/effects-of-eccentric-exercises-on-improving-ankle-dorsiflexion-in/) keiner. Dass es Gesunde vor Beschwerden schützt, fand ich nicht belegt. **Belege: mittel für Kraft, schwach für Vorbeugung.**
- **Zu klären:** In Zusatzblock C vor den Pogo-Sprüngen (Empfehlung), dafür „Aufstehen ohne Hände“ im Wechsel? Oder zuhause auf der Treppenstufe?

### 23. „Wenn etwas zwickt“: feste Regeln zum Nachlesen
- **Idee:** Eine kurze Seite in den Einstellungen oder unter „Mehr“, ohne Abfrage und ohne Knopf im Ablauf. Inhalt:
  1. Leichter Schmerz bis 3 von 10 beim Üben ist in Ordnung.
  2. **24-Stunden-Regel:** Ist es am nächsten Tag schlimmer als vorher, war es zu viel. Dann weniger Gewicht, Tiefe oder Umfang.
  3. Sehnen brauchen Belastung, keine völlige Pause: erst halten, dann langsam und schwerer, Sprünge zuletzt.
  4. Zum Arzt: nach einem Unfall, bei Schwellung, Blockieren, Taubheit, Kraftverlust, Schmerz in Ruhe oder nachts, oder wenn es nach etwa zwei Wochen nicht besser wird.
- **Abgrenzung:** Der **Schmerz-Knopf bleibt gestrichen.** Das hier ist nur ein Text.
- **Grundlage:** Squat University ([Knie-Sehnen](https://squatuniversity.com/2018/01/04/fixing-patellar-quad-tendon-pain/), [Achillessehne](https://squatuniversity.com/2019/01/06/rehabbing-achilles-tendinopathy/), beide nur Auszug), KOT (immer auf schmerzfreier Stufe üben). Studien: Bei der Achillessehne schadete Laufen und Springen bis 5 von 10 mit Kontrolle am Folgetag nicht ([Silbernagel 2007](https://search.pedro.org.au/search-results/record-detail/18389)). Üben mit etwas Schmerz war bei Dauerbeschwerden kurzfristig leicht besser als schmerzfrei, später gleich ([Smith 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5739826/), Volltext, 7 Studien zu Rücken, Schulter, Achillessehne und Fußsohle, keine zum Knie). Wo eine Grenze genannt war, lag sie bei bis zu 5 von 10, und der Schmerz musste je nach Studie sofort, bis zur nächsten Einheit oder bis zum nächsten Tag abklingen. Die Grenze 3 von 10 ist also vorsichtig. **Punkt 4** passt beim Knie zu den Hinweisen des [britischen Gesundheitsdienstes](https://www.nhs.uk/symptoms/knee-pain/) (nur Suchzusammenfassung): nicht belastbar, heiß und geschwollen, blockiert oder gibt nach, nach einigen Wochen nicht besser. Taubheit, Kraftverlust und Schmerz in Ruhe oder nachts sind noch ein eigener Vorschlag und vor dem Bauen zu prüfen. **Belege: mittel.**
- **Zu klären:** Willst du so eine Seite, und wo soll sie stehen?

### 24. Knie-über-Zeh Split Squat: Stufen in der richtigen Reihenfolge?
- **Befund:** In der App ist „vorderer Fuß erhöht, ganz tief“ die **schwerste** Stufe. Beim Urheber macht der erhöhte vordere Fuß die Übung **leichter**, das Ziel ist flach am Boden.
- **Idee:** Neu ordnen: 1 vorderer Fuß hoch mit Halt, 2 niedriger mit Halt, 3 flach mit Halt, 4 flach ohne Halt, 5 flach ohne Halt mit 5 Sek. Pause unten. Hinweise: hinteres Knie legt nicht ab, vordere Ferse bleibt unten.
- **Grundlage:** KOT ([Lunge Coaching Guide](https://kneesovertoesguy.substack.com/p/knees-over-toes-lunge-coaching-guide), [Top 8](https://kneesovertoesguy.substack.com/p/atg-my-top-8-exercises-for-school)). Studien: Kraft über den vollen Weg macht im Mittel so beweglich wie Dehnen ([Afonso 2021](https://pubmed.ncbi.nlm.nih.gov/33917036/)), nur mit Körpergewicht fand eine andere Übersicht aber keinen Gewinn ([Alizadeh 2023](https://pubmed.ncbi.nlm.nih.gov/36622555/)). Zu dieser Übung selbst fand ich keine Studie. **Belege: schwach**, die Reihenfolge folgt nur dem Urheber.
- **Zu klären:** Umordnen ändert, was deine gespeicherte Stufe bedeutet. Stufe behalten oder einmalig neu wählen lassen?

### 25. Außenrotation mit Drücken über Kopf (External Rotation Press)
- **Idee:** Band heranziehen, Unterarme nach oben drehen, über Kopf drücken, oben 3–5 Sek. halten, 2 × 10. Als Aufwärmen für Jerk, Overhead Squat und Handstand oder als höchste Stufe der Band-Außenrotation.
- **Grund:** Verbindet die Rotatorenmanschette mit der Position über Kopf, um die es bei der Jerk-Leiter geht. Heute übt die App beides getrennt.
- **Grundlage:** Squat University ([Scapular Stability 2](https://squatuniversity.com/2016/07/08/the-squat-fix-scapular-stability-pt-2/), [Shoulder Blade](https://squatuniversity.com/2018/10/06/stabilizing-the-shoulder-blade-joint/)). KOT nennt Außenrotation mit 10 % des Körpergewichts × 8 als Ziel ([Shoulder Tests](https://kneesovertoesguy.substack.com/p/atg-4-shoulder-health-tests-and-skills), eigene Zahl). Studien: Ein Aufwärmprogramm mit Außenrotation und Schulterblatt-Kraft senkte Schulterprobleme bei 660 Handballern ([Andersson 2017](https://bjsm.bmj.com/content/bjsports/51/14/1073.full.pdf)), eine andere Studie bei Juniorinnen fand keinen Effekt. In CrossFit ist die Schulter am häufigsten verletzt ([Übersicht](https://pmc.ncbi.nlm.nih.gov/articles/PMC10072928/)). Zur Übung selbst nichts gefunden. **Belege: mittel für das Prinzip, schwach für die Übung.**
- **Zu klären:** Zusammen mit der Jerk-Leiter bauen (Empfehlung)?

### 26. Überkopf-Check: Was bremst, und was hilft sofort?
- **Idee:** Auf dem Rücken liegen, unterer Rücken flach, Knie zur Brust, Arme über Kopf zum Boden. Dann dasselbe mit gestreckten Beinen. Kommen die Arme bei gestreckten Beinen weiter, spricht das für den Latissimus. Danach eine Übung machen und **sofort noch einmal prüfen**: Was etwas ändert, kommt ins Aufwärmen. Reihenfolge laut Quelle: erst Brustwirbelsäule, dann Latissimus und Brust, dann Stabilität.
- **Grund:** Der Selbsttest hat keinen eigenen Test für die Arme über Kopf. Er steckt nur im Overhead Squat, wo auch Sprunggelenk und Hüfte mitspielen.
- **Grundlage:** Squat University ([Screening](https://squatuniversity.com/2016/07/29/the-squat-fix-screening-overhead-mobility/), [Overhead Mobility](https://squatuniversity.com/2016/08/05/the-squat-fix-overhead-mobility/), [Lat und Brust](https://squatuniversity.com/2018/09/14/improving-lat-pec-flexibility/)). Studien: Für das Sprunggelenk ist der Zusammenhang mit der Tiefe belegt ([2014](https://pubmed.ncbi.nlm.nih.gov/25144599/)), für Schulter und Brustwirbelsäule fand ich keine. Ob „hilft sofort“ auch „hilft auf Dauer“ heißt, ist nicht belegt. **Belege: schwach.**
- **Zu klären:** Als freiwilliger Check vor Jerk- und OHS-Leiter (Empfehlung) oder als 12. Schritt im Selbsttest? Letzteres verändert den Vergleich mit alten Prozentwerten.

### 27. Langsame Step-downs
- **Idee:** Seitlich auf einer Stufe stehen, das Knie langsam über die Zehen schieben, die freie Ferse tippt den Boden an, zügig wieder hoch. Steigern über Höhe und weniger Halt. In der Box als Aufwärmen für den Pistol oder in Zusatzblock C.
- **Grund:** Übt genau den Teil, in dem der Pistol auf der Box oft wegsackt. Box-Pistol und langsames Absenken gibt es schon, der Zusatznutzen ist deshalb begrenzt.
- **Grundlage:** KOT ([Step-ups](https://kneesovertoesguy.substack.com/p/atg-simplified-step-ups-for-knee), [letztes Viertel langsam](https://kneesovertoesguy.substack.com/p/atg-knee-ability-series-3-of-10)), Squat University ([6 Steps](https://squatuniversity.com/2016/06/24/6-steps-to-perfecting-your-pistol-squat/): von 5–10 cm bis etwa 35 cm Höhe). Studien: Eine Schräge ab 15° erhöht das Moment am Knie um etwa 40 % ([Messung](https://bjsm.bmj.com/content/bjsports/41/4/264.full.pdf)). Das ist mehr Reiz, aber auch mehr Last. Keine Studie zum Pistol. **Belege: schwach.**
- **Zu klären:** Brauchst du es, oder reichen die Box-Stufen?

### 28. Hip Airplane
- **Idee:** Standwaage auf einem Bein, dann das Becken langsam auf- und zudrehen. Als Stufe 4–5 des Einbeinstands in Zusatzblock C, vorher Standwaage 10 Sek. halten, mit Halt beginnen.
- **Grund:** Der Einbeinstand übt nur ruhiges Stehen. Hier kommt die Kontrolle der Hüfte dazu, die auch der Pistol braucht.
- **Grundlage:** Squat University ([The Hip Airplane](https://squatuniversity.com/2018/05/06/the-hip-airplane/)). Studien: Bei 20 gesunden Männern arbeitete der seitliche Gesäßmuskel mehr als bei einbeiniger Kniebeuge und Beckensenken ([Song und Yoo](https://citedrive.com/en/discovery/effects-of-modified-hip-airplane-exercise-on-gluteal-muscle-activation-in-healthy-individuals)). Mehr Muskelarbeit ist noch kein Beleg für mehr Stabilität. **Belege: schwach.**
- **Zu klären:** Als höhere Stufe einbauen (Empfehlung), ohne neue Übung?

### 29. Beinbeuger mit Handtuch auf glattem Boden
- **Idee:** Rückenlage, Fersen auf einem Handtuch, Becken hoch, Fersen langsam wegschieben. Stufen: beide Beine nur runter, beide Beine hin und zurück, zwei zurück und eins weg, einbeinig. 2 × 8–10.
- **Grund:** RDL und Dehnungen kräftigen die hintere Kette nur über die Hüfte. Das Beugen im Knie fehlt. Den Nordic Hamstring hast du abgewählt, das hier ist leichter dosierbar und braucht keinen Halt für die Füße.
- **Grundlage:** KOT ([Ham Curl](https://kneesovertoesguy.substack.com/p/updated-atg-ham-curl-nordic-system), [Pappe auf glattem Boden](https://kneesovertoesguy.substack.com/p/atg-every-regression-counts-1f5); das Handtuch ist mein Ersatz dafür). Studien: nicht gesucht. **Belege: schwach.**
- **Zu klären:** Ist das für dich zu nah am Nordic? Zuhause braucht es glatten Boden.

### 30. Curl-up nach McGill
- **Idee:** Ergänzt Seitstütz und Bird Dog in Zusatzblock B zu den „Big 3“: Hände unter dem unteren Rücken, Kopf und Schultern nur leicht heben, 10 Sek. halten.
- **Grundlage:** Squat University ([McGill Big 3](https://squatuniversity.com/2018/06/21/the-mcgill-big-3-for-core-stability/), nur Auszug). Studien: Bei Rückenschmerzen etwa so gut wie übliche Physiotherapie ([2018](https://pubmed.ncbi.nlm.nih.gov/29706690/)), kleine Studien mit gemischten Ergebnissen, kein Beleg für Vorbeugung. **Belege: schwach.**
- **Einschätzung:** Zwei der drei Übungen sind schon da, dazu Hollow Hold in den Skills. Nicht nötig.

### 31. Good Morning im Sitzen in der Grätsche
- **Idee:** Mit leichtem Gewicht aus der Grätsche nach vorn beugen und aufrichten, 10–20 Wdh. Für Adduktoren und hintere Kette.
- **Grundlage:** KOT ([Timeless Hamstring](https://kneesovertoesguy.substack.com/p/atg-jonathan-edwards-timeless-hamstring), [Low Back](https://kneesovertoesguy.substack.com/p/atg-biggest-low-back-misunderstanding)). Studien: Alizadeh 2023 und Afonso 2021 wie bei Idee 24. Sie stützen vor allem das, was es schon gibt: **RDL mit Gewicht**. **Belege: mittel für das Prinzip, schwach für die Übung.**
- **Einschätzung:** Erst den RDL zweimal pro Woche schaffen.

### 32. Rückwärtsgehen als Aufwärmen
- **Idee:** 3–5 Min. rückwärts gehen oder den Schlitten rückwärts ziehen.
- **Grundlage:** KOT (Anfang fast aller Programme). Studien: Bei Knie-Arthrose weniger Schmerz und mehr Kraft nach 2–4 Wochen ([Übersicht 2019](https://pubmed.ncbi.nlm.nih.gov/30229667/)). Für gesunde Knie kein Beleg gefunden. **Belege: mittel bei Arthrose, schwach für dich.**
- **Einschätzung:** Kann man in der Box einfach machen, braucht keine Funktion.

### 33. Fußkraft
- **Idee:** Fuß „kurz machen“ (Fußgewölbe heben, Zehen bleiben lang), großen Zeh dehnen, Einbeinstand barfuß.
- **Grundlage:** Squat University ([Foot Pain](https://squatuniversity.com/2021/10/28/foot-pain-how-to-fix-plantar-fasciitis-and-other-common-foot-problems/)), KOT ([Foot and Lower Leg](https://kneesovertoesguy.substack.com/p/atg-simplified-foot-and-lower-leg)). Studien: Barfuß und Minimalschuhe machen die Fußmuskeln kräftiger, bei Sportlern folgte daraus aber nicht immer mehr Leistung ([Übersicht 2025](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12609320/)). **Belege: schwach.**
- **Einschätzung:** Höchstens ein Hinweis „gern barfuß“ beim Einbeinstand.

### 34. Sprunggelenk: Zwickt es vorn oder zieht es hinten?
- **Idee:** Frage beim Knee-to-Wall-Test. Zwicken vorn: Wippen mit Band, das den Fuß nach hinten hält. Zug hinten: Wade dehnen.
- **Grundlage:** Squat University ([Ankle Mobility 2](https://squatuniversity.com/2015/11/12/the-squat-fix-ankle-mobility-pt-2/)). Studien zur Unterscheidung nicht gesucht. **Belege: schwach.**
- **Einschätzung:** Das Sprunggelenk ist nicht der Begrenzer. Nur wieder ansehen, wenn sich das ändert.

### Wo sich die beiden widersprechen
- **Runder Rücken unter Last:** KOT übt ihn bewusst, Squat University warnt davor. Eine Übersicht fand keinen Zusammenhang zwischen rundem Rücken beim Heben und Rückenschmerz, aber auf schwacher Datenlage ([Saraceni 2020](https://www.physio-network.com/review/to-flex-or-not-to-flex-is-there-a-relationship-between-lumbar-spine-flexion-during-lifting-and-low-back-pain-a-systematic-review-with-meta-analysis/), Zusammenfassung). Für die App: Jefferson Curl leicht und langsam lassen, RDL mit geradem Rücken.
- **Knie über die Zehen:** KOT sucht es, Squat University hält das Schienbein beim Lernen des Pistols lange senkrecht. In voller Tiefe geht es ohne Knie nach vorn nicht. Die Pistol-Leiter kann bleiben, wie sie ist.
- **Schulterblätter über Kopf:** Squat University warnt vor zu viel Hochziehen beim Armheben. Everett und der Nutzer wollen sie über Kopf aktiv hochgedrückt. **Keine Änderung:** Die Warnung gilt dem Heben der Arme, nicht dem Tragen einer Last.

### Was die App schon richtig macht
- Tiefe Hocke und Knie über den Zehen: In 14 von 15 Studien kein Zusammenhang mit Verletzungen ([Übersicht 2024](https://www.frontiersin.org/articles/10.3389/fspor.2024.1477796/full)).
- Dehnen im Warm-up kurz halten: bis 60 Sek. pro Muskel kostet es im vollständigen Aufwärmen praktisch keine Kraft ([Chaabene 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6895680/)).
- Kraft in der Dehnung mit Gewicht statt nur Dehnen (siehe Idee 24 und 31).

### Geprüft und nicht empfohlen (Squat University, KOT)
- **Schrägbrett, Schlitten, spezielle Schuhe, Rückenstrecker kaufen:** Nichts davon ist nötig, der Nutzen über das Vorhandene hinaus ist nicht belegt.
- **Nordic Hamstring:** abgewählt.
- **Turkish Get-up und Kettlebell-Drücken verkehrt herum:** keine Kettlebell in Mobility-Übungen, zu wackelnden Lasten siehe Jerk-Leiter.
- **Sleeper Stretch:** Squat University rät selbst eher zur Schulter-Querdehnung, die es schon gibt.
- **Unterschenkel-Drehung (Tibial Rotation):** kein Test in der App, Nutzen nicht geprüft und zu speziell.
- **Feste Kraftziele nach Körpergewicht (KOT-Standards):** eigene Zahlen des Autors, keine Norm.
- **Ganze Reha-Programme** für Sehnen, Rücken oder Hamstring: gehören nach einer Diagnose in die Physiotherapie. Die Regeln daraus stehen in Idee 23.

### Behauptungen, die nicht oder schlecht belegt sind
- **„Der Schienbeinmuskel ist die erste Verteidigungslinie gegen Verletzungen der Beine“** (KOT): keine Studie zu Schmerz oder Vorbeugung durch diese Übung gefunden. Als Übung in Ordnung.
- **„Ausdauer der Rückenstrecker sagt Rückenschmerz voraus und beugt vor“** (KOT): Eine [Übersicht 2007](https://pubmed.ncbi.nlm.nih.gov/17222512/) fand bei Erwachsenen starke Belege, dass es **keinen** Zusammenhang gibt.
- **„In Asien sind die Knie durch Rückwärtsgehen gesünder“** (KOT): nicht belegt. In Peking hatten ältere Frauen sogar öfter Knie-Arthrose als in den USA, und mehr Stunden täglichen Hockens gingen mit mehr Arthrose einher ([Peking-Studie](https://pesquisa.bvsalud.org/gim/resource/ar/wpr-232325)). Das betrifft stundenlanges Hocken im Alltag, nicht Kniebeugen im Training.
- **„Halten nimmt Sehnenschmerz bis zu 45 Min.“** (Squat University): stützt sich auf eine kleine Studie. Spätere Übersichten fanden Halten nicht besser als normales Krafttraining ([2020](https://pubmed.ncbi.nlm.nih.gov/32818059/)).
- **Heilungsversprechen bei Knie, Rücken und Fußform:** Einzelberichte, keine Vergleichsgruppen.

## Nebenbefund zur heutigen App
- **Dehnpause schadet wenig:** Nach 2–6 Wochen ohne Dehnen geht ein kleiner Teil der Beweglichkeit verloren, der größere bleibt. Wer dabei aktiv blieb, hielt sie ([Metaanalyse, 13 Studien](https://pmc.ncbi.nlm.nih.gov/articles/PMC12638565/)). Das passt zur Streak-Pause für Ferien und Krankheit, ein beruhigender Satz dort wäre möglich.

# Sammelliste für die nächste Version

Beobachtungen des Nutzers aus dem Alltag mit 5.4.2 bis 5.13.1. Gebaut wird erst, wenn der Nutzer es sagt: Punkte gebündelt mit Rückfragen klären, dann alles in einer Version umsetzen. Nur App-Beobachtungen, keine persönlichen Daten (Repository ist öffentlich).

Format: Datum · Bereich · Beobachtung · Status (offen / geklärt / erledigt)

## Offen
- 27.12.2026 · Streak-Ziele · „Noch x Tage bis 2 Wochen“ stimmt nicht, wenn auch am Wochenende geübt wird: Die Ziele rechnen 5 Tage als Woche, die Streak zählt aber Samstag und Sonntag mit (bei 7 Tagen pro Woche kommen „2 Wochen“ schon am Mittwoch der zweiten Woche). Betrifft alle Wochen- und Monatsziele samt Abzeichen (`nextStreakGoal`, s5 bis s60 in `js/progress.js`) · geklärt: für diese Ziele nur Werktage zählen, Text „Noch x Werktage bis …“, Streak selbst zählt weiter alle Tage, „Hundert“ bleibt bei Tagen, schon erreichte Abzeichen bleiben erhalten. Umsetzen nach der Testphase (vom Nutzer bestätigt)
- 28.12.2026 · WOD-Eingabe · Beim Eintippen der Bewegungen ging „Was ist heute steif?“ auf · Wahrscheinliche Ursache im Testbrowser nachgestellt: Nach dem Antippen eines Vorschlags verschwindet die Liste, die Seite rutscht hoch, und ein zweiter Tipp an derselben Stelle trifft die Karte darunter. Vorschlag: Tipps auf andere Karten kurz nach dem Hinzufügen ignorieren und den Platz der Liste bis zur nächsten Eingabe freihalten, noch nicht bestätigt
- 28.12.2026 · Skills · Bezeichnung vereinheitlichen: Jerk steht unter „Drücken über Kopf“, OHS/Snatch unter „Langhantel über Kopf“ (`SKGRP`, `grp` in `data/skills.js`) · geklärt (vom Nutzer bestätigt): Handstand Walk, Jerk und OHS/Snatch schließen sich künftig alle gegenseitig aus, höchstens einer davon ist aktiv. Umsetzen nach der Testphase. Gemeinsamer Gruppenname: „Über Kopf“ (bestätigt). Beim Bauen beachten: Der Tausch nach WOD rechnet weiter getrennt (Drücken über Kopf bei Handstand Walk und Jerk, Langhantel bei OHS/Snatch), Stufen und Verlauf bleiben erhalten. Läuft dann schon ein Paar aus dieser Gruppe: vorher nachfragen, welcher Skill bleibt
- 28.12.2026 · Morgenroutine · Inchworm auf Stufe 3 (gestreckte Beine bis zur Stützposition) ist direkt nach dem Aufstehen zu heftig · offen, Vorschlag: in Morgenroutine und Kurzversion höchstens Stufe 2 und erst nach den anderen dynamischen Übungen, im Warm-up in der Box unverändert. Rückfrage, ob das auch für ähnliche Übungen mit gestreckten Beinen gelten soll

## Auf dem Pixel zu prüfen (5.4.2 bis 5.13.1)
- Brücke mit Rauslaufen (ab 5.13.1): Stufe 1 passt, keine Krämpfe
- Härte-Frage nach dem Cool-down erscheint und ist gut bedienbar
- Neue Töne (ab 5.12): kleine und große Klangschale in der Box laut genug, Ansage am Ende verständlich
- RDL: Gewicht eintippen, Tastatur verdeckt „Starten“ nicht
- Zusatzblock C: Wadenheben auf der Hantelscheibe, Höhe und Halt am Rig passen, Dauer etwa 8 Min.
- Jerk-Einheit: Dauer und Gewichte passen, Außenrotation mit Band am Rig machbar
- „Dein Tag“ vor und nach der CrossFit-Stunde: Startknopf führt zum Richtigen, Uhrzeit-Feld in Firefox gut bedienbar

Auf dem Pixel bestätigt (26. Dez. 2026): Tastatur bleibt bei der WOD-Suche offen, Felder für cm, Body Battery und Bestwerte bleiben sichtbar, Sicherung als Datei gespeichert und wieder eingelesen. Mit 5.13.1: Zurück-Taste klappt, die App bleibt offen.
Erledigt mit 5.4.2: alle Punkte vom 21. bis 24.12.2026, siehe `CHANGELOG.md`.
Erledigt mit 5.5: Pause/Weiter-Knopf (mittig, Pausiert sichtbar anders).
Erledigt mit 5.12: angenehmere Töne im Ablauf, Text „Leichter“ bei jeder Übung.
Erledigt mit 5.13.1: Zurück-Taste bei offener Tastatur, Ersatz für den Beinbeuger mit Handtuch.

# Sammelliste für die nächste Version

Beobachtungen des Nutzers aus dem Alltag mit 5.4.2 bis 5.11. Gebaut wird erst, wenn der Nutzer es sagt: Punkte gebündelt mit Rückfragen klären, dann alles in einer Version umsetzen. Nur App-Beobachtungen, keine persönlichen Daten (Repository ist öffentlich).

Format: Datum · Bereich · Beobachtung · Status (offen / geklärt / erledigt)

## Offen
- 24.12.2026 · Übungen · Zu jeder Übung gibt es einen Text, wie sie leichter geht (`EX[id].easier`), die App zeigt ihn aber nirgends an. Vorschlag: unter „Ausführung anzeigen“ und in der Übungsansicht einblenden · offen (aus dem Aufräumen für 5.11, nächste sichtbare Version)
- 25.12.2026 · Ablauf · Der Piepton ist sehr unangenehm, gewünscht ist ein angenehmerer Ton. Hintergrund: `beep()` in `js/guide.js` nutzt seit 5.4.2 einen Rechteck-Ton mit 1320 Hz, damit er in der Box laut genug ist (vorher Sinus 880 Hz, zu leise). Vorschlag: weicher Klang mit sanftem Ausklingen (Gong oder Marimba), tiefer, aber weiter laut genug. Entschieden nach Hörproben: Klangschale am Ende der Routine und der Einheit (587, 593, 1620, 3100 Hz, Anteile 1/0,5/0,45/0,15, Ausklingen 0,7/0,7/0,4/0,18 Sek.). Letzte drei Sekunden und Start: kleine Klangschale (880, 889, 2430 Hz, Anteile 1/0,4/0,35, Ausklingen 0,13/0,13/0,07 Sek., Einschwingen 4/4/3 ms), Startton 1,335-mal so hoch und 2,5-mal so lang. Beide auf Spitze 0,9. Atemton bleibt · geklärt, noch zu bauen

## Auf dem Pixel zu prüfen (5.4.2 bis 5.11)
- Zurück-Taste: vorige Ansicht, Rückfrage im Ablauf, keine leere Anzeige mehr
- Töne in der Box laut genug
- Tastatur bleibt beim Eintragen mehrerer WOD-Übungen offen
- RDL: Gewicht eintippen, Tastatur verdeckt „Starten“ nicht
- Zusatzblock C: Wadenheben auf der Hantelscheibe, Höhe und Halt am Rig passen, Dauer etwa 8 Min.
- Bestwerte: Eingabe und Verlauf, Tastatur verdeckt das Feld nicht (Einlesen aus Datei bestätigt)
- Jerk-Einheit: Dauer und Gewichte passen, Außenrotation mit Band am Rig machbar
- Beinbeuger mit Handtuch: rutscht gut, Stufe 1 passt, Muskelkater am Montag hält sich in Grenzen
- „Dein Tag“ vor und nach der CrossFit-Stunde: Startknopf führt zum Richtigen, Uhrzeit-Feld in Firefox gut bedienbar

Erledigt mit 5.4.2: alle Punkte vom 21. bis 24.12.2026, siehe `CHANGELOG.md`.
Erledigt mit 5.5: Pause/Weiter-Knopf (mittig, Pausiert sichtbar anders).

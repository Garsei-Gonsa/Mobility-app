# Sammelliste für die nächste Version

Beobachtungen des Nutzers aus dem Alltag mit 5.4.2. Gebaut wird erst, wenn der Nutzer es sagt: Punkte gebündelt mit Rückfragen klären, dann alles in einer Version umsetzen. Nur App-Beobachtungen, keine persönlichen Daten (Repository ist öffentlich).

Format: Datum · Bereich · Beobachtung · Status (offen / geklärt / erledigt)

## Offen
- 24.12.2026 · Geführter Ablauf, Knopf „Pause/Weiter“ · Der Knopf ist nicht zentriert, und „Pause“ und „Weiter“ unterscheiden sich optisch nicht. Code-Sicht (`renderGuide` in `js/guide.js`, `.ctrl` in `css/app.css`): Die Spalten sind 1fr 2fr 1fr, aber „Überspringen“ ist breiter als seine Spalte und schiebt den mittleren Knopf nach links (gemessen bei 412 px Breite: 25 px neben der Mitte, bei „Jetzt starten“ mittig, er springt also beim Start). Beide Zustände nutzen denselben blauen Knopf, nur das Wort wechselt. Ideen: äußere Spalten gleich breit erzwingen (`minmax(0,1fr)`, evtl. kürzeres Wort oder kleinere Schrift); Symbole ⏸ und ▶ als SVG, dazu der pausierte Zustand sichtbar anders (z. B. andere Farbe, Ring abgeblendet mit „Pausiert“). Bei Wiederholungen heißt der rechte Knopf ebenfalls „Weiter“ (überspringen), das ist verwechselbar. · offen

## Auf dem Pixel zu prüfen (5.4.2)
- Zurück-Taste: vorige Ansicht, Rückfrage im Ablauf, keine leere Anzeige mehr
- Töne in der Box laut genug
- Tastatur bleibt beim Eintragen mehrerer WOD-Übungen offen

Erledigt mit 5.4.2: alle Punkte vom 21. bis 24.12.2026, siehe `CHANGELOG.md`.

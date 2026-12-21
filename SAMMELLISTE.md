# Sammelliste für 5.4.2

Beobachtungen des Nutzers aus dem Alltag mit 5.4/5.4.1, gesammelt bis zur nächsten Version (geplant in 1–3 Wochen). Erst wenn der Nutzer „5.4.2 bauen“ sagt: Punkte gebündelt mit Rückfragen klären, dann alles in einer Version umsetzen. Nur App-Beobachtungen, keine persönlichen Daten (Repository ist öffentlich).

Format: Datum · Bereich · Beobachtung · Status (offen / geklärt / erledigt)

## Offen
- 21.12.2026 · Training, HSW Stufe 3 · Schulter-Taps laufen in der App als getrennte Schritte links und rechts (3 Sätze × 5 pro Seite, `side:true`). Der Nutzer hat sie intuitiv in einem Satz abwechselnd gemacht, das ging gut. Idee: ein Schritt pro Satz „5 pro Arm im Wechsel“ (10 Taps), Zählen gemeinsam. Prüfen, ob andere Skill-Übungen mit Seiten ebenso besser im Wechsel laufen (z. B. Pistol nicht, Taps ja). · offen
- 21.12.2026 · Geführter Ablauf, Wiederholungs-Schritte · Bei manchen Übungen erscheint ein Countdown, obwohl die App auf die Eingabe der Wiederholungen wartet; vermutlich nach dem Wechsel in den Hintergrund. Erste Code-Sicht (nicht im Browser nachgestellt): (1) Bei Rückkehr nach mehr als 3 Sek. setzt `onTick` `g.left` auf mindestens 1, auch im Wiederholungs-Modus. (2) Wiederholungs-Schritte ohne Zählfrage (z. B. Zusatzblöcke, Routinen) zeigen statt der Zählung den Zeit-Ring (sonst 0:00, danach 0:01). Nachtrag Nutzer: war ein Zusatzblock, Ring zeigte 0:01. Das passt zu (1)+(2); eine Satzpause zeigt die Sekunden ohne Doppelpunkt („1“) und darunter „Pause“. Idee: im Wiederholungs-Modus nie Ring/Zeit zeigen und die Uhr nicht weiterzählen. · offen
- 21.12.2026 · App allgemein, Zurück-Taste des Handys · Hin und wieder landet der Nutzer nach „Zurück“ auf einer leeren Anzeige; wann genau, ist noch unklar. Code-Sicht: Die App behandelt die Zurück-Taste gar nicht (kein `history`/`popstate`), Reiter, Unterreiter und geführter Ablauf erzeugen keine Verlaufseinträge. „Zurück“ verlässt also die App-Seite, statt zur vorigen Ansicht zu gehen. Mögliche Auslöser: Neuladen nach Update, ein zuvor geöffnetes YouTube-Video, Firefox-Eigenheit bei installierten PWAs. Idee: Zurück-Taste in der App abfangen (Ablauf → Rückfrage, Unterreiter/Reiter → vorige Ansicht, auf „Heute“ → App schließen). Vor 5.4.2 klären, was „Zurück“ tun soll. Nutzer achtet auf die Situation. · offen

## Für 5.4.2 außerdem
- (nichts)

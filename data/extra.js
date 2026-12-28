/* data/extra.js – Zusatzblöcke (ab 5.4): freiwillige Übungen für Verletzungsprävention und Langlebigkeit nach der Skill-Einheit in der Box. Drei Blöcke im Wechsel, je etwa 5 Min., jede Übung mit 5 Stufen (Dosis in XL). Lädt nach data/skills.js, die Übungen werden in EX und LV übernommen. Quellen im CHANGELOG.md unter 5.4. */

/* ---------- Blöcke ---------- */
var XBLK = {
  A:{n:"Schulter und Griff", ex:["x_extrot","x_hang","x_farmer"], why:"Schultern sind in CrossFit am häufigsten verletzt. Griffkraft hängt mit gesundem Altern zusammen."},
  B:{n:"Schulter, Rumpf, Handgelenk", ex:["x_ringrow","x_sideplank","x_birddog","x_wristcurl"], why:"Oberer Rücken, seitlicher Rumpf für den unteren Rücken und Handgelenke für Stütz und Front Rack."},
  C:{n:"Schulter, Beine, Gleichgewicht", ex:["x_scappush","x_balance","x_getup","x_calf","x_calfb","x_pogo"], why:"Schulterblatt-Kontrolle, Gleichgewicht, Aufstehen vom Boden, kräftige Waden und kurze Sprünge für die Knochen."}
};
var XORDER = ["A","B","C"];
/* WOD-Profile mit vielen Sprüngen (Punkte); ab XSWAP fällt Block C an diesem Tag aus */
var XJUMP = {JUMP:2, BBJ:1, DU:2, SU:1, BURPEE:1, DEVIL:1, BPU:1, JLU:2, JSQ:2, JPU:1, JJ:1};
var XSWAP = 2;
/* ab 5.6: Ersatz innerhalb eines Blocks an Tagen mit viel Zug (WOD oder Zug-Skill) */
var XPULLALT = {x_ringrow:"x_pullapart"};

/* ---------- Dosis je Stufe: sets, r (Wdh.) oder s (Sek.), rest = Pause vor dem nächsten Satz, t = Text ---------- */
var XL = {
  x_extrot:[
    {sets:2, r:10, rest:30, t:"Leichtes Band, 2 × 10."},
    {sets:2, r:12, rest:30, rt:5, t:"Leichtes Band, 2 × 12, außen 2 Sek. halten."},
    {sets:2, r:12, rest:30, t:"Mittleres Band, 2 × 12."},
    {sets:2, r:12, rest:30, rt:5, t:"Mittleres Band, 2 × 12, außen 2 Sek. halten."},
    {sets:2, r:10, rest:30, rt:4, t:"Ellbogen auf Schulterhöhe (90° zur Seite), mittleres Band, 2 × 10."}
  ],
  x_hang:[
    {sets:2, s:20, rest:40, t:"Füße bleiben leicht auf einer Box, 2 × 20 Sek."},
    {sets:2, s:20, rest:40, t:"Frei hängen, 2 × 20 Sek."},
    {sets:2, s:30, rest:45, t:"Frei hängen, 2 × 30 Sek."},
    {sets:2, s:45, rest:45, t:"Frei hängen, 2 × 45 Sek."},
    {sets:2, s:60, rest:60, t:"Frei hängen, 2 × 60 Sek."}
  ],
  x_farmer:[
    {sets:2, s:20, rest:40, t:"Mittelschwere Kurzhanteln, 2 × 20 Sek."},
    {sets:2, s:30, rest:40, t:"Mittelschwere Kurzhanteln, 2 × 30 Sek."},
    {sets:2, s:30, rest:45, t:"Schwere Kurzhanteln, 2 × 30 Sek."},
    {sets:2, s:40, rest:45, t:"Schwere Kurzhanteln, 2 × 40 Sek."},
    {sets:2, s:45, rest:60, t:"Sehr schwer (zusammen etwa dein halbes Körpergewicht), 2 × 45 Sek."}
  ],
  x_pullapart:[
    {sets:2, r:12, rest:30, t:"Leichtes Band, 2 × 12."},
    {sets:2, r:15, rest:30, t:"Leichtes Band, 2 × 15."},
    {sets:2, r:15, rest:30, t:"Mittleres Band, 2 × 15, hinten 1 Sek. halten."},
    {sets:2, r:15, rest:30, rt:4, t:"Mittleres Band, 2 × 15, hinten 2 Sek. halten."},
    {sets:2, r:20, rest:30, t:"Stärkeres Band, 2 × 20, im Wechsel gerade und schräg nach oben."}
  ],
  x_ringrow:[
    {sets:2, r:8, rest:45, t:"Fast aufrecht, 2 × 8."},
    {sets:2, r:8, rest:45, t:"Körper etwa 45 Grad geneigt, 2 × 8."},
    {sets:2, r:10, rest:45, t:"Körper etwa 30 Grad über dem Boden, 2 × 10."},
    {sets:2, r:8, rest:60, rt:4, t:"Körper fast waagerecht, 2 × 8."},
    {sets:2, r:8, rest:60, rt:4, t:"Füße auf einer Box, etwa auf Höhe der Ringe, 2 × 8."}
  ],
  x_sideplank:[
    {sets:1, s:20, rest:0, t:"Auf den Knien, 20 Sek. pro Seite."},
    {sets:1, s:30, rest:0, t:"Auf den Füßen, 30 Sek. pro Seite."},
    {sets:1, s:40, rest:0, t:"Auf den Füßen, 40 Sek. pro Seite."},
    {sets:1, s:50, rest:0, t:"Auf den Füßen, 50 Sek. pro Seite."},
    {sets:1, s:40, rest:0, t:"Oberes Bein angehoben, 40 Sek. pro Seite."}
  ],
  x_birddog:[
    {sets:1, r:6, rest:0, rt:4, t:"Nur ein Arm oder ein Bein, 6 pro Seite."},
    {sets:1, r:6, rest:0, rt:5, t:"Arm und Bein, 6 pro Seite, 3 Sek. halten."},
    {sets:1, r:6, rest:0, rt:7, t:"Arm und Bein, 6 pro Seite, 5 Sek. halten."},
    {sets:1, r:5, rest:0, rt:10, t:"Arm und Bein, 5 pro Seite, 8 Sek. halten."},
    {sets:1, r:5, rest:0, rt:12, t:"Arm und Bein, 5 pro Seite, 10 Sek. halten (wie bei McGill)."}
  ],
  x_wristcurl:[
    {sets:1, r:12, rest:0, t:"Leichte Kurzhantel (2–4 kg), je 12 mit Handfläche oben und unten."},
    {sets:1, r:15, rest:0, t:"Leichte Kurzhantel, je 15."},
    {sets:1, r:15, rest:0, t:"Mittlere Kurzhantel (5–8 kg), je 15."},
    {sets:1, r:15, rest:0, rt:5, t:"Mittlere Kurzhantel, je 15, 3 Sek. absenken."},
    {sets:1, r:15, rest:0, rt:5, t:"Schwerere Kurzhantel (8–10 kg), je 15, 3 Sek. absenken."}
  ],
  x_scappush:[
    {sets:2, r:10, rest:30, t:"Auf den Knien, 2 × 10."},
    {sets:2, r:10, rest:30, t:"Auf den Füßen, 2 × 10."},
    {sets:2, r:12, rest:30, t:"Auf den Füßen, 2 × 12, oben und unten 1 Sek. halten."},
    {sets:2, r:12, rest:30, rt:5, t:"Auf den Füßen, 2 × 12, oben und unten 2 Sek. halten."},
    {sets:2, r:12, rest:30, t:"Füße erhöht auf einer Box, 2 × 12."}
  ],
  x_balance:[
    {sets:1, s:30, rest:0, t:"Augen offen, 30 Sek. pro Bein."},
    {sets:1, s:20, rest:0, t:"Augen zu, eine Hand am Rig, 20 Sek. pro Bein."},
    {sets:1, s:20, rest:0, t:"Augen zu, frei, 20 Sek. pro Bein."},
    /* ab 5.9: ex = eigene Übung (Figur, Anleitung) für diese Stufe, die Stufe gehört weiter zu x_balance (LVOF) */
    {ex:"x_scale", sets:2, s:10, rest:0, t:"Standwaage, Fingerspitzen am Rig, 2 × 10 Sek. pro Bein."},
    {ex:"x_airplane", sets:1, r:5, rest:0, rt:6, t:"Hip Airplane, Fingerspitzen am Rig, 5 langsame Drehungen pro Bein."}
  ],
  x_getup:[
    {sets:1, r:5, rest:0, rt:5, t:"Hinsetzen und Aufstehen, eine Hand darf helfen, 5 ×."},
    {sets:1, r:5, rest:0, rt:5, t:"Ohne Hände, 5 ×."},
    {sets:1, r:8, rest:0, rt:5, t:"Ohne Hände, 8 ×."},
    {sets:1, r:8, rest:0, rt:7, t:"Ohne Hände, 8 ×, langsam hinsetzen (3 Sek.)."},
    {sets:1, r:8, rest:0, rt:6, t:"Ohne Hände mit Kurzhantel vor der Brust, 8 ×."}
  ],
  /* ab 5.7: Waden, oben 5 Sek. halten (rt 8 = Halten plus Weg) */
  x_calf:[
    {sets:1, r:5, rest:0, rt:8, t:"Beide Beine, mit Halt, 5 ×."},
    {sets:1, r:5, rest:0, rt:8, t:"Beide Beine, ohne Halt, 5 ×."},
    {sets:1, r:5, rest:0, rt:8, t:"Ein Bein, mit Halt, 5 × pro Bein."},
    {sets:1, r:5, rest:0, rt:9, t:"Ein Bein, mit Halt, unten 1 Sek. in der Dehnung bleiben, 5 × pro Bein."},
    {sets:1, r:5, rest:0, rt:9, t:"Ein Bein, Kurzhantel in der freien Hand, mit Halt, 5 × pro Bein."}
  ],
  x_calfb:[
    {sets:1, r:5, rest:0, rt:8, t:"Beide Beine, mit Halt, 5 ×."},
    {sets:1, r:5, rest:0, rt:8, t:"Beide Beine, ohne Halt, 5 ×."},
    {sets:1, r:5, rest:0, rt:8, t:"Beide Beine, ohne Halt, Knie etwas tiefer gebeugt, 5 ×."},
    {sets:1, r:5, rest:0, rt:8, t:"Ein Bein, mit Halt, 5 × pro Bein."},
    {sets:1, r:5, rest:0, rt:8, t:"Ein Bein, mit Halt, Knie etwas tiefer gebeugt, 5 × pro Bein."}
  ],
  x_pogo:[
    {sets:2, r:15, rest:30, rt:1, t:"Kleine Sprünge, 2 × 15 Bodenkontakte."},
    {sets:2, r:20, rest:30, rt:1, t:"Kleine Sprünge, 2 × 20."},
    {sets:2, r:25, rest:30, rt:1, t:"Federnd, 2 × 25 (etwa 50 Bodenkontakte)."},
    {sets:2, r:25, rest:30, rt:1, t:"Höher und schneller vom Boden weg, 2 × 25."},
    {sets:2, r:12, rest:20, rt:1, t:"Einbeinig, 2 × 12 pro Bein."}
  ]
};
/* Stufen mit Seitenwechsel, die sonst ohne Seiten laufen */
var XSIDE = {x_pogo:[4], x_calf:[2,3,4], x_calfb:[3,4]};
/* Wechsel der Handhaltung statt Seiten */
var XALT = {x_wristcurl:["Handfläche oben","Handfläche unten"]};

/* ---------- Übungen (werden in EX übernommen) ---------- */
var XEX = {
  x_extrot:{ name:"Band-Außenrotation", area:"Schulter, Rotatorenmanschette",
    cue:"Ellbogen bleiben am Körper, nur die Unterarme drehen nach außen.",
    side:null,
    start:"Aufrecht stehen, ein Band mit beiden Händen greifen, Ellbogen 90° gebeugt am Körper, Handflächen nach oben.",
    how:["Schulterblätter leicht nach hinten unten ziehen.","Die Unterarme drehen nach außen und ziehen das Band auseinander, die Ellbogen bleiben am Körper.","Außen kurz halten, langsam zurück.","Ab Stufe 5: Ellbogen auf Schulterhöhe zur Seite, Band vorn fixiert, Unterarm von waagerecht nach oben drehen."],
    feel:"Arbeit hinten in der Schulter.",
    mistake:"Die Ellbogen wandern vom Körper weg und der Rücken macht ein Hohlkreuz. Korrektur: Handtuchrolle zwischen Ellbogen und Körper klemmen, leichteres Band.",
    easier:"Ohne Band oder mit sehr leichtem Band.", q:"band external rotation shoulder exercise" },
  x_hang:{ name:"Totes Hängen", area:"Griff und Schulter",
    cue:"Fest greifen, Schultern nicht hochziehen, ruhig atmen.",
    side:null,
    start:"Unter die Stange stellen, schulterbreit greifen, Daumen um die Stange.",
    how:["Die Füße lösen sich vom Boden, die Arme sind gestreckt.","Die Schultern bleiben leicht aktiv, sie rutschen nicht ganz zu den Ohren.","Die Beine hängen ruhig, kein Schwingen.","Zum Ende kontrolliert auf den Boden steigen."],
    feel:"Arbeit in Unterarmen und Händen, Zug in Schultern und Latissimus.",
    mistake:"Die Schultern sinken ganz ein, der Kopf verschwindet zwischen den Armen. Korrektur: Schultern leicht nach unten ziehen, Füße ruhig.",
    easier:"Füße leicht auf einer Box lassen.", q:"dead hang grip strength" },
  x_farmer:{ name:"Farmer Hold", area:"Griffkraft, Rumpf",
    cue:"Aufrecht stehen, Schultern runter, die Hanteln fest gegriffen.",
    side:null,
    start:"Zwei schwere Kurzhanteln stehen neben den Füßen.",
    how:["Mit geradem Rücken in die Knie gehen und die Hanteln greifen.","Aufstehen, die Arme hängen gestreckt neben dem Körper.","Schultern nach hinten unten, Bauch fest, ruhig atmen.","Zum Ende mit geradem Rücken abstellen."],
    feel:"Arbeit in Unterarmen, Händen und Schultern.",
    mistake:"Die Schultern ziehen hoch oder hängen nach vorn. Korrektur: groß machen, Brust leicht raus, leichteres Gewicht.",
    easier:"Leichtere Hanteln, kürzer halten.", q:"farmers hold grip strength" },
  x_pullapart:{ name:"Band Pull-Apart", area:"Oberer Rücken, Schulterblätter",
    cue:"Arme lang, das Band zur Brust ziehen, Schulterblätter zusammen.",
    side:null,
    start:"Aufrecht stehen, ein Band schulterbreit vor der Brust greifen, Arme gestreckt.",
    how:["Das Band auseinanderziehen, bis es die Brust berührt.","Die Schulterblätter gehen zusammen, die Schultern bleiben unten.","Kurz halten, langsam zurück.","Rippen unten lassen, kein Hohlkreuz."],
    feel:"Arbeit zwischen den Schulterblättern und hinten in der Schulter.",
    mistake:"Die Schultern ziehen zu den Ohren. Korrektur: breiter greifen oder leichteres Band.",
    easier:"Breiter greifen, leichteres Band.", q:"band pull apart technique" },
  x_ringrow:{ name:"Ring Rows", area:"Oberer Rücken, Lat, Arme",
    cue:"Körper gerade wie ein Brett, Ringe zur Brust ziehen.",
    side:null,
    start:"Die Ringe hängen etwa auf Hüft- bis Brusthöhe. Ringe greifen, Füße nach vorn stellen und mit gestreckten Armen zurücklehnen. Je flacher der Körper, desto schwerer.",
    how:["Gesäß und Bauch anspannen, der Körper ist gerade von Kopf bis Ferse.","Die Schulterblätter nach hinten unten ziehen, dann die Ellbogen nah am Körper nach hinten führen.","Oben berühren die Ringe fast die Brust, kurz halten.","Langsam ablassen, bis die Arme wieder gestreckt sind."],
    feel:"Arbeit zwischen den Schulterblättern, im Lat und in den Armen.",
    mistake:"Die Hüfte sackt durch oder holt Schwung. Korrektur: Gesäß fest, Füße etwas zurückstellen, damit du aufrechter stehst.",
    easier:"Aufrechter stehen.", q:"ring row technique strict" },
  x_sideplank:{ name:"Seitstütz", area:"Seitlicher Rumpf, unterer Rücken",
    cue:"Vom Kopf bis zu den Füßen eine Linie, die Hüfte bleibt oben.",
    side:["auf dem linken Unterarm","auf dem rechten Unterarm"],
    start:"Seitlage, Ellbogen unter der Schulter, Beine gestreckt übereinander.",
    how:["Hüfte heben, bis der Körper eine gerade Linie bildet.","Der obere Arm liegt an der Hüfte oder zeigt nach oben.","Ruhig atmen, die Hüfte sinkt nicht ab.","Seite wechseln."],
    feel:"Arbeit an der Rumpfseite unten und in der Schulter.",
    mistake:"Die Hüfte knickt nach hinten oder sinkt ab. Korrektur: Gesäß anspannen, auf die Knie gehen.",
    easier:"Auf den Knien.", q:"side plank technique" },
  x_birddog:{ name:"Bird Dog", area:"Rumpfstabilität, unterer Rücken",
    cue:"Rücken ruhig wie ein Tisch, Arm und Bein lang machen statt hoch.",
    side:["linkes Bein hinten, rechter Arm vorn","rechtes Bein hinten, linker Arm vorn"],
    start:"Vierfüßlerstand, Hände unter den Schultern, Knie unter der Hüfte.",
    how:["Bauch leicht anspannen, Rücken neutral.","Einen Arm nach vorn und das gegenüberliegende Bein nach hinten strecken.","Oben halten, das Becken bleibt waagerecht.","Langsam zurück, kurz absetzen, wiederholen."],
    feel:"Leichte Arbeit im Rücken und im Gesäß, der Rumpf hält alles ruhig.",
    mistake:"Das Bein geht zu hoch und der Rücken macht ein Hohlkreuz. Korrektur: Bein nur bis auf Hüfthöhe.",
    easier:"Nur ein Arm oder ein Bein.", q:"bird dog exercise mcgill" },
  x_wristcurl:{ name:"Handgelenk-Curls", area:"Handgelenke, Unterarme",
    cue:"Der Unterarm liegt ruhig, nur das Handgelenk bewegt sich.",
    side:null,
    start:"Auf einer Bank knien oder sitzen, Unterarme auf Bank oder Oberschenkeln, Hände hängen über die Kante, je eine leichte Kurzhantel.",
    how:["Handfläche oben: die Hantel mit dem Handgelenk hochrollen und langsam absenken.","Handfläche unten: den Handrücken nach oben ziehen und langsam absenken.","Ganzer Bewegungsweg, ohne Schwung.","Beide Hände gleichzeitig."],
    feel:"Arbeit in den Unterarmen.",
    mistake:"Der Unterarm hebt mit ab, Schwung statt Kontrolle. Korrektur: leichter nehmen, Unterarm fest auflegen.",
    easier:"Leichtere Hantel, weniger Wiederholungen.", q:"wrist curl reverse wrist curl dumbbell" },
  x_scappush:{ name:"Scap Push-up", area:"Schulterblätter, Serratus",
    cue:"Arme gestreckt, nur die Schulterblätter bewegen.",
    side:null,
    start:"Stützposition wie beim Liegestütz, Hände unter den Schultern, Körper gerade.",
    how:["Die Brust sinkt zwischen den Armen ab, die Schulterblätter gehen zusammen.","Den Boden wegdrücken, bis der obere Rücken rund wird.","Die Ellbogen bleiben gestreckt.","Bauch und Gesäß fest."],
    feel:"Arbeit seitlich am Brustkorb und zwischen den Schulterblättern.",
    mistake:"Die Ellbogen beugen sich mit. Korrektur: Arme fest durchstrecken, kleiner Bewegungsweg.",
    easier:"Auf den Knien.", q:"scapular push up technique" },
  x_balance:{ name:"Einbeinstand", area:"Gleichgewicht, Fuß und Hüfte",
    cue:"Groß machen, Fuß verwurzeln, kleine Wackler sind erlaubt.",
    side:["links stehen","rechts stehen"],
    start:"Aufrecht stehen, gern barfuß, Hände an der Hüfte, ein Rig oder eine Box in Griffweite.",
    how:["Ein Bein vom Boden lösen, das Knie etwa auf Hüfthöhe.","In Stufe 2 und 3 die Augen schließen.","Wenn du kippst, kurz abstützen und weitermachen.","Seite wechseln."],
    feel:"Viele kleine Ausgleichsbewegungen in Fuß, Knie und Hüfte.",
    mistake:"Die Hüfte kippt zur Seite des freien Beins. Korrektur: Gesäß des Standbeins anspannen.",
    easier:"Augen offen oder eine Hand am Rig.", q:"single leg balance eyes closed" },
  x_scale:{ name:"Standwaage", area:"Gleichgewicht, Hüfte",
    cue:"Körper und freies Bein bilden eine Linie, das Becken bleibt gerade.",
    side:["links stehen","rechts stehen"],
    start:"Auf einem Bein stehen, das Knie leicht gebeugt, die Fingerspitzen am Rig.",
    how:["Spann den Bauch an und kipp den Oberkörper aus der Hüfte nach vorn, das freie Bein geht gestreckt nach hinten.","Kopf bis Ferse bleiben eine Linie, wie eine Wippe.","Geh nur so weit vor, wie du ruhig stehst, und halte 10 Sekunden.","Ganzer Fuß am Boden, die Zehen greifen leicht."],
    feel:"Arbeit im Gesäß und hinten am Oberschenkel des Standbeins.",
    mistake:"Das Becken dreht zur Seite auf. Korrektur: beide Hüftknochen zeigen zum Boden.",
    easier:"Weniger weit vorbeugen.", q:"single leg superman hold hip airplane progression" },
  x_airplane:{ name:"Hip Airplane", area:"Gleichgewicht, Kontrolle der Hüfte",
    cue:"Langsam aus der Hüfte drehen: Bauchnabel zum Standbein, dann weit nach außen.",
    side:["links stehen","rechts stehen"],
    start:"Standwaage auf einem Bein, das Knie leicht gebeugt, die Fingerspitzen am Rig.",
    how:["Beug dich so weit vor, wie du ruhig stehst. Waagerecht ist nicht nötig.","Dreh Becken und Oberkörper zusammen zum Standbein.","Dreh dann langsam auf, der Bauchnabel zeigt zur Seite.","Hin und zurück ist eine Wiederholung, etwa 6 Sekunden."],
    feel:"Das Gesäß des Standbeins steuert die Drehung.",
    mistake:"Nur die Schultern drehen. Korrektur: Das Becken führt, der Rumpf bleibt fest.",
    easier:"Aufrechter bleiben. Zwickt es vorn in der Hüfte, nur nach außen drehen.", q:"hip airplane exercise squat university" },
  x_getup:{ name:"Aufstehen ohne Hände", area:"Beine, Hüfte, Alltagskraft",
    cue:"Ohne Hände runter und wieder hoch, kontrolliert statt schnell.",
    side:null,
    start:"Aufrecht auf der Matte stehen, die Füße gekreuzt.",
    how:["Mit gekreuzten Beinen in den Schneidersitz absenken, ohne Hände oder Knie aufzusetzen.","Kurz sitzen.","Ohne Hände wieder aufstehen, die Arme dürfen nach vorn zeigen.","Abwechselnd das linke und das rechte Bein vorn kreuzen."],
    feel:"Arbeit in Oberschenkeln und Gesäß, Beweglichkeit in der Hüfte.",
    mistake:"Plumpsen statt absenken. Korrektur: eine Hand zur Hilfe nehmen, langsamer.",
    easier:"Eine Hand darf helfen.", q:"sitting rising test" },
  x_calf:{ name:"Wadenheben, Knie gestreckt", area:"Waden, Achillessehne",
    cue:"Ganz hoch, oben 5 Sek. halten, langsam tief absenken.",
    side:null,
    start:"Mit den Fußballen auf eine Hantelscheibe stellen, die Fersen sind frei. Das Rig ist in Griffweite.",
    how:["Knie gestreckt lassen, aber nicht nach hinten durchdrücken.","Auf die Zehenspitzen hochdrücken, so hoch es geht.","Oben 5 Sekunden halten.","Langsam absenken, bis die Fersen tiefer sind als die Fußballen."],
    feel:"Arbeit oben in der Wade, unten eine Dehnung.",
    mistake:"Du wippst oder rollst auf die Außenkante. Korrektur: Druck auf den großen Zeh, langsamer.",
    easier:"Beide Beine, mehr Halt mit den Händen.", q:"single leg calf raise hold deficit" },
  x_calfb:{ name:"Wadenheben, Knie gebeugt", area:"Tiefe Wade (Soleus), Achillessehne",
    cue:"Knie bleiben gebeugt, oben 5 Sek. halten.",
    side:null,
    start:"Mit den Fußballen auf eine Hantelscheibe stellen, Knie leicht gebeugt. Das Rig ist in Griffweite.",
    how:["Knie beugen und die Beugung die ganze Zeit halten.","Die Fersen so hoch wie möglich heben.","Oben 5 Sekunden halten.","Langsam absenken, bis die Fersen tiefer sind als die Fußballen."],
    feel:"Arbeit tief unten in der Wade, etwas auch im Oberschenkel.",
    mistake:"Die Knie strecken sich beim Hochdrücken. Korrektur: Weniger beugen und die Oberschenkel fest anspannen.",
    easier:"Beide Beine, Knie nur leicht beugen.", q:"bent knee calf raise soleus" },
  x_pogo:{ name:"Pogo-Sprünge", area:"Waden, Sprunggelenk, Knochen",
    cue:"Kurz und federnd vom Fußballen, die Knie fast gestreckt.",
    side:null,
    start:"Aufrecht stehen, Füße hüftbreit.",
    how:["Aus den Fußgelenken springen, die Fersen berühren den Boden nicht.","So kurz wie möglich am Boden bleiben.","Arme locker mitschwingen.","Leise landen."],
    feel:"Arbeit in den Waden, Federn in den Fußgelenken.",
    mistake:"Tiefe Kniebeuge bei jeder Landung. Korrektur: Knie fast gestreckt, kleinere Sprünge.",
    easier:"Kleinere Sprünge, weniger Kontakte.", q:"pogo jumps technique" }
};
Object.assign(EX, XEX);
for(var xk in XL){ LV[xk] = XL[xk].map(function(x){ return x.t; }); }
/* ab 5.9: Übungen, deren Stufe zu einer anderen Übung gehört */
LVOF.x_scale = LVOF.x_airplane = "x_balance"; LV.x_scale = LV.x_airplane = LV.x_balance;

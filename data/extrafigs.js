/* data/extrafigs.js – Strichfiguren der Zusatzblöcke (ab 5.4). Lädt nach data/extra.js und data/skillfigs.js (nutzt FIG-Einträge und Helfer von dort und aus data/figures.js). */

/* Kante einer Scheibe unter dem Fußballen, wie bei heeldrop (ab 5.7) */
var XEDGE = '<polyline class="prop" points="8,110 78,110 78,96 152,96" style="fill:none"/>';
/* kleine Kurzhantel, von der Seite (Kreis) bzw. von vorn (Rechteck) */
function xDb(x,y){ return '<circle class="prop" cx="'+x+'" cy="'+y+'" r="5"/>'; }
function xDbF(x,y){ return '<rect class="prop" x="'+(x-6)+'" y="'+y+'" width="12" height="10" rx="2"/>'; }
var XBENCH = '<line class="prop" x1="28" y1="76" x2="78" y2="76" style="stroke-width:4"/><line class="prop" x1="32" y1="76" x2="32" y2="110"/><line class="prop" x1="74" y1="76" x2="74" y2="110"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>';

Object.assign(FIG, {
  x_extrot: FIG.bander,
  x_hang: FIG.sk_barhang,
  x_scappush: FIG.scappush,
  x_farmer:[
    {cap:"Aufrecht halten, Schultern unten", p:{bg:GROUND+xDbF(61,70)+xDbF(99,70), h:[80,22], ex:frontBody().concat([[[64,36],[62,54],[61,70]],[[96,36],[98,54],[99,70]]]), hl:[61,74], alt:"Von vorn: aufrechter Stand, in jeder Hand hängt eine schwere Kurzhantel neben dem Körper"}}
  ],
  x_pullapart:[
    {cap:"Start: Arme lang vor der Brust", p:{bg:GROUND+'<line class="prop" x1="74" y1="46" x2="86" y2="46"/>', h:[80,22], ex:frontBody().concat([[[64,36],[70,42],[74,46]],[[96,36],[90,42],[86,46]]]), alt:"Von vorn: die Arme sind gestreckt nach vorn, die Hände halten das Band vor der Brust"}},
    {cap:"Ende: Band zur Brust, Arme weit", p:{bg:GROUND+'<line class="prop" x1="30" y1="38" x2="130" y2="38"/>', h:[80,22], ex:frontBody().concat([[[64,36],[47,37],[30,38]],[[96,36],[113,37],[130,38]]]), hl:[80,40], alt:"Die Arme sind weit zur Seite gezogen, das Band liegt an der Brust"}}
  ],
  x_ringrow:[
    {cap:"Start: Arme lang, Körper gerade", p:{bg:GROUND+'<line class="prop" x1="104" y1="0" x2="104" y2="29"/><circle class="prop" cx="104" cy="34" r="5"/>', h:[118,60], ex:[[[28,107],[66,87],[106,66]],[[106,66],[105,50],[104,34]]], alt:"Von der Seite: der Körper lehnt gerade und schräg zurück, die gestreckten Arme halten die Ringe"}},
    {cap:"Ende: Ringe an der Brust", p:{bg:GROUND+'<line class="prop" x1="104" y1="0" x2="100" y2="39"/><circle class="prop" cx="100" cy="44" r="5"/>', h:[106,38], ex:[[[28,107],[61,78],[96,48]],[[96,48],[106,60],[100,44]]], alt:"Der gerade Körper ist nach oben gezogen, die Ringe sind an der Brust, die Ellbogen hinten"}}
  ],
  x_sideplank:[
    {cap:"Gerade Linie, Hüfte oben", p:{bg:GROUND, h:[39,81], ex:[[[138,108],[90,95],[50,84]],[[50,84],[50,108],[72,108]],[[50,84],[52,62],[54,42]]], hl:[90,95], alt:"Seitstütz von vorn gesehen: der Körper liegt schräg vom Fuß bis zur Schulter, der Unterarm liegt am Boden, der obere Arm zeigt nach oben"}}
  ],
  x_birddog:[
    {cap:"Start: Vierfüßlerstand", p:{bg:GROUND, h:[112,72], ex:[[[60,80],[100,80]],[[100,80],[100,95],[100,110]],[[60,80],[60,110],[34,110]]], alt:"Vierfüßlerstand von der Seite, der Rücken ist waagerecht"}},
    {cap:"Ende: Arm und Bein lang", p:{bg:GROUND, h:[112,72], leg2:[[60,80],[60,110],[34,110]], ex:[[[60,80],[100,80]],[[100,80],[100,95],[100,110]],[[60,80],[36,80],[12,80]],[[100,80],[118,78],[136,76]]], hl:[60,80], alt:"Ein Arm zeigt gestreckt nach vorn, das gegenüberliegende Bein gestreckt nach hinten, der Rücken bleibt waagerecht"}}
  ],
  x_wristcurl:[
    {cap:"Start: Handgelenk unten", p:{bg:XBENCH+xDb(104,84), h:[86,37], ex:[[[60,72],[78,46]],[[60,72],[92,72],[94,110]],[[78,46],[84,70],[100,72],[104,80]]], alt:"Sitz auf einer Bank, der Unterarm liegt auf dem Oberschenkel, die Hand mit der Hantel hängt über das Knie"}},
    {cap:"Ende: Handgelenk hochrollen", p:{bg:XBENCH+xDb(105,58), h:[86,37], ex:[[[60,72],[78,46]],[[60,72],[92,72],[94,110]],[[78,46],[84,70],[100,72],[104,63]]], hl:[100,72], alt:"Die Hand ist mit der Hantel nach oben gerollt, der Unterarm bleibt liegen"}}
  ],
  x_balance:[
    {cap:"Ein Bein hoch, Augen zu", p:{bg:GROUND, p:[80,60], n:[80,30], h:[80,19], ex:[[[80,60],[80,85],[80,110],[90,110]],[[80,60],[102,62],[100,86]],[[80,32],[92,46],[84,58]]], hl:[80,100], alt:"Stand auf einem Bein, das andere Knie ist auf Hüfthöhe angehoben, die Hände liegen an der Hüfte, die Augen sind geschlossen"}}
  ],
  x_getup:[
    {cap:"Unten: Schneidersitz ohne Hände", p:{bg:GROUND, h:[77,62], ex:[[[70,104],[74,73]],[[70,104],[96,96],[80,108]],[[74,75],[90,78],[106,78]]], alt:"Im Schneidersitz auf dem Boden, die Arme zeigen nach vorn, die Hände berühren den Boden nicht"}},
    {cap:"Oben: ohne Hände aufstehen", p:{bg:GROUND, h:[81,19], ex:[[[80,60],[80,30]],[[80,60],[83,85],[80,110],[90,110]],[[80,32],[96,36],[112,38]]], leg2:[[80,60],[76,85],[78,110],[86,110]], hl:[82,84], alt:"Aufrechter Stand, die Arme zeigen nach vorn"}}
  ],
  x_calf:[
    {cap:"Unten: Fersen tief, Waden gedehnt", p:FIG.heeldrop[1].p},
    {cap:"Oben: 5 Sek. halten", p:FIG.heeldrop[0].p}
  ],
  x_calfb:[
    {cap:"Unten: Knie gebeugt, Fersen tief", p:{bg:XEDGE, h:[77,34], ex:[[[73,73],[75,45]],[[73,73],[85,88],[72,101],[88,94]],[[75,47],[87,58],[98,48]]], alt:"Fußballen auf der Kante, Knie gebeugt, Fersen unter der Kante"}},
    {cap:"Oben: Knie bleiben gebeugt, 5 Sek. halten", p:{bg:XEDGE, h:[80,18], ex:[[[77,56],[79,28]],[[77,56],[90,70],[78,84],[90,94]],[[79,30],[91,42],[101,33]]], alt:"Fußballen auf der Kante, Fersen hoch, die Knie sind weiter gebeugt"}}
  ],
  x_pogo:[
    {cap:"Landen: kurz auf dem Fußballen", p:{bg:GROUND, h:[80,21], ex:[[[80,62],[80,32]],[[80,62],[81,86],[80,104],[88,110]],[[80,34],[70,46],[66,58]]], hl:[84,106], alt:"Aufrechter Stand auf den Fußballen, die Fersen sind leicht angehoben, die Knie fast gestreckt"}},
    {cap:"Abspringen: federnd nach oben", p:{bg:GROUND, h:[80,9], ex:[[[80,50],[80,20]],[[80,50],[81,74],[80,92],[86,100]],[[80,22],[86,34],[90,44]]], alt:"In der Luft, die Füße sind gestreckt, der Körper bleibt aufrecht"}}
  ]
});
/* ab 5.9: Standwaage und Hip Airplane (Stufe 4 und 5 des Einbeinstands). arm = freier Arm */
function xScale(arm, free, alt){ return {bg:GROUND+'<line class="prop" x1="134" y1="10" x2="134" y2="110"/>', h:[119,56], ex:[[[80,62],[107,59]],[[80,62],[84,86],[80,110],[89,110]],free,[[106,60],[119,70],[133,64]]].concat(arm?[arm]:[]), alt:alt}; }
FIG.x_scale = [{cap:"10 Sek. ruhig halten", p:xScale(null, [[80,62],[56,60],[32,60]], "Standwaage auf einem Bein, Oberkörper und freies Bein bilden eine Linie, eine Hand am Rig")}];
FIG.x_airplane = [
  {cap:"Zum Standbein drehen", p:xScale([[105,60],[104,76],[104,92]], [[80,62],[56,62],[32,64]], "Standwaage, das Becken ist zum Standbein gedreht, der freie Arm zeigt nach unten")},
  {cap:"Aufdrehen, Bauchnabel zur Seite", p:xScale([[105,58],[104,42],[104,26]], [[80,60],[57,54],[33,50]], "Standwaage, das Becken ist aufgedreht, der freie Arm zeigt nach oben")}
];
FIGNOTE.x_airplane = "Seitenansicht vereinfacht: Der freie Arm zeigt, wohin sich Becken und Oberkörper drehen.";

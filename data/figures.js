/* data/figures.js – Strichfiguren: Zeichenhilfen (pose, fig) und FIG für alle Übungen und Tests. Nachträge bleiben in der Reihenfolge ihrer Versionen (spätere greifen auf frühere zu, z. B. FIG.glroll). */

/* ---------- Figuren (Strichfiguren, Seitenansicht bzw. Draufsicht) ---------- */
function P2(pts){ return pts.map(function(q){ return q[0]+","+q[1]; }).join(" "); }
function pt(o,a,l){ var r=a*Math.PI/180; return [Math.round((o[0]+Math.cos(r)*l)*10)/10, Math.round((o[1]+Math.sin(r)*l)*10)/10]; }
function chain(o,segs){ var out=[o], c=o; segs.forEach(function(s){ c=pt(c,s[0],s[1]); out.push(c); }); return out; }
function pose(o){
  var n = pt(o.hip,o.ta,o.tl), p = {p:o.hip, n:n, h:o.head || pt(n,o.ta,11), bg:o.bg, alt:o.alt, hl:o.hl, near:[]};
  if(o.arm) p.arm = chain(n,o.arm);
  if(o.arm2) p.arm2 = chain(n,o.arm2);
  if(o.leg2) p.leg2 = chain(o.hip,o.leg2);
  (o.legs||[]).forEach(function(l){ p.near.push(chain(o.hip,l)); });
  return p;
}
function fig(p){
  var s = '<svg class="fig" viewBox="0 0 160 125" role="img" aria-label="'+esc(p.alt)+'">';
  if(p.bg) s += p.bg;
  if(p.leg2) s += '<polyline class="far" points="'+P2(p.leg2)+'"/>';
  if(p.arm2) s += '<polyline class="far" points="'+P2(p.arm2)+'"/>';
  if(p.tor) s += '<circle class="tor" cx="'+p.tor[0]+'" cy="'+p.tor[1]+'" r="'+p.tor[2]+'"/>'+(p.torlabel||'');
  (p.near||[]).forEach(function(c){ s += '<polyline class="near" points="'+P2(c)+'"/>'; });
  if(p.leg) s += '<polyline class="near" points="'+P2(p.leg)+'"/>';
  if(p.p && p.n) s += '<polyline class="near" points="'+P2([p.p,p.n])+'"/>';
  if(p.arm) s += '<polyline class="near" points="'+P2(p.arm)+'"/>';
  (p.ex||[]).forEach(function(c){ s += '<polyline class="near" points="'+P2(c)+'"/>'; });
  if(p.h) s += '<circle class="head" cx="'+p.h[0]+'" cy="'+p.h[1]+'" r="9"/>';
  if(p.hl) s += '<circle class="hl" cx="'+p.hl[0]+'" cy="'+p.hl[1]+'" r="7"/>';
  return s + '</svg>';
}
var GROUND = '<line class="prop" x1="8" y1="110" x2="152" y2="110"/>';
var WALL = '<line class="prop" x1="16" y1="14" x2="16" y2="110"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>';
function frontPose(mir, lean, alt){
  var X = function(x){ return mir ? 160-x : x; };
  var L = function(a){ return a.map(function(q){ return [X(q[0]),q[1]]; }); };
  var nk = lean ? [78,64] : [80,40], hd = lean ? [78,52] : [80,28], hp = [80,84];
  var sh = lean ? 16 : 18;
  var arms = lean
    ? [ [[nk[0]-sh,nk[1]+2],[52,82],[48,104]], [[nk[0]+sh,nk[1]+2],[106,84],[110,104]] ]
    : [ [[nk[0]-sh,nk[1]+2],[58,62],[62,88]], [[nk[0]+sh,nk[1]+2],[102,62],[98,88]] ];
  var ex = [ L([[nk[0]-sh,nk[1]+2],[nk[0]+sh,nk[1]+2]]), L([[72,84],[88,84]]), L([[72,84],[44,102],[94,108]]), L([[88,84],[122,100]]) ];
  arms.forEach(function(a){ ex.push(L(a)); });
  return {
    bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>',
    p:[X(hp[0]),hp[1]], n:[X(nk[0]),nk[1]], h:[X(hd[0]),hd[1]],
    ex:ex, leg2:L([[122,100],[132,90]]), alt:alt
  };
}
var FIG = {
  couch:[
    {cap:"Start: Hüfte noch hinten", p:pose({hip:[60,70], ta:-90, tl:34, bg:WALL, arm:[[60,20],[50,18]], legs:[[[118,36],[-125,42]],[[5,36],[92,32]]], alt:"Kniender Ausfallschritt, hinteres Schienbein an der Wand, Oberkörper aufrecht"})},
    {cap:"Ende: Hüfte nach vorn", p:pose({hip:[74,74], ta:-90, tl:34, bg:WALL, arm:[[55,20],[55,18]], legs:[[[128,36],[-135,42]],[[5,36],[92,32]]], hl:[69,92], alt:"Gleiche Haltung, Hüfte weiter vorn, Dehnung vorne am hinteren Oberschenkel"})}
  ],
  slrdl:[
    {cap:"Start: aufrecht auf einem Bein", p:pose({hip:[80,56], ta:-90, tl:30, bg:GROUND, arm:[[90,18],[90,16]], legs:[[[80,26],[100,26]]], leg2:[[100,26],[130,26]], alt:"Aufrechter Stand auf einem Bein"})},
    {cap:"Ende: Hüfte hinten, Rücken lang", p:pose({hip:[68,60], ta:5, tl:30, bg:GROUND, arm:[[90,18],[90,16]], legs:[[[55,26],[100,26]]], leg2:[[185,26],[185,26]], hl:[68,74], alt:"Oberkörper waagerecht, freies Bein gestreckt nach hinten"})}
  ],
  hipswitch:[
    {cap:"Links vorn", p:frontPose(false,false,"Sitzende Person von vorn: linkes Bein vorn mit Unterschenkel quer vor dem Körper, rechtes Bein seitlich mit Unterschenkel nach hinten")},
    {cap:"Rechts vorn", p:frontPose(true,false,"Sitzende Person von vorn: rechtes Bein vorn mit Unterschenkel quer vor dem Körper, linkes Bein seitlich mit Unterschenkel nach hinten")}
  ],
  fold:[
    {cap:"Start: aufrecht", p:pose({hip:[80,56], ta:-90, tl:30, bg:GROUND, arm:[[90,18],[90,16]], legs:[[[85,26],[95,26]]], alt:"Aufrechter Stand"})},
    {cap:"Ende: Oberkörper hängt", p:pose({hip:[72,58], ta:62, tl:30, bg:GROUND, legs:[[[85,26],[95,26]]], hl:[66,72], alt:"Vorbeuge, Knie leicht gebeugt, Oberkörper hängt nach unten"})}
  ],
  hip9090:[
    {cap:"Start: aufrecht", p:frontPose(false,false,"Sitzende Person von vorn in der 90/90-Position, Oberkörper aufrecht")},
    {cap:"Ende: nach vorn geneigt", p:frontPose(false,true,"Dieselbe Position, der Oberkörper neigt sich nach vorn über den vorderen Unterschenkel")}
  ],
  thread:[
    {cap:"Start: Vierfüßlerstand", p:pose({hip:[70,70], ta:0, tl:34, bg:GROUND, arm:[[90,20],[90,18]], legs:[[[90,36],[180,30]]], alt:"Vierfüßlerstand von der Seite"})},
    {cap:"Ende: Arm öffnen", p:pose({hip:[70,70], ta:0, tl:34, bg:GROUND, arm:[[-80,20],[-85,18]], arm2:[[90,20],[90,18]], legs:[[[90,36],[180,30]]], head:[113,60], hl:[88,66], alt:"Ein Arm zeigt zur Decke, der Blick folgt der Hand"})}
  ],
  hang:[
    {cap:"So hängst du", p:{bg:'<line class="prop" x1="40" y1="12" x2="120" y2="12" style="stroke-width:6"/>', h:[80,35], n:[80,46], p:[80,72], leg:[[80,72],[80,96],[79,118]], ex:[[[68,46],[92,46]],[[68,46],[66,29],[66,12]],[[92,46],[94,29],[94,12]]], alt:"Hängen an der Stange, Arme gestreckt, Schultern locker"}}
  ]
};
var FIGNOTE = {
  hipswitch:"Ansicht von vorn, wie im Spiegel: Dein linkes Bein ist links im Bild. Der vordere Unterschenkel liegt quer vor dir. Der hintere Unterschenkel zeigt weg vom Betrachter nach hinten (graue Linie).",
  hip9090:"Ansicht von vorn, wie im Spiegel: Dein linkes Bein ist links im Bild. Der vordere Unterschenkel liegt quer vor dir. Der hintere Unterschenkel zeigt weg vom Betrachter nach hinten (graue Linie). Im rechten Bild neigt sich der Oberkörper zum Betrachter hin, deshalb wirkt er kürzer."
};
function figsHtml(id){
  var arr = FIG[id]; if(!arr) return "";
  var h = '<div class="figs'+(arr.length===1?' one':'')+'">';
  arr.forEach(function(f){ h += '<figure>'+fig(f.p)+'<figcaption>'+esc(f.cap)+'</figcaption></figure>'; });
  h += '</div>';
  if(FIGNOTE[id]){ h += '<p class="muted small" style="margin:8px 0 0">'+esc(FIGNOTE[id])+'</p>'; }
  if(arr.some(function(f){ return f.p.hl; })){ h += '<p class="legend small muted"><i></i> Hier spürst du die Dehnung</p>'; }
  return h;
}

/* ---------- Warm-up / Cool-down: zusätzliche Übungen ---------- */
var BAR = '<line class="prop" x1="40" y1="12" x2="120" y2="12" style="stroke-width:6"/>';
function frontBody(){ return [[[64,36],[96,36]],[[80,31],[80,72]],[[72,72],[88,72]],[[74,72],[71,90],[70,108]],[[86,72],[89,90],[90,108]]]; }
Object.assign(FIG, {
  bandhinge:[
    {cap:"Knie gebeugt, Hände auf der Box", p:{bg:GROUND+'<rect class="prop" x="112" y="84" width="30" height="26" rx="2"/><line class="prop" x1="8" y1="60" x2="60" y2="62"/>', p:[62,62], n:[94,54], h:[105,50], leg2:[[62,62],[58,86],[52,108],[62,108]], ex:[[[62,62],[84,82],[74,108],[86,108]]], arm:[[94,54],[106,68],[118,83]], alt:"Vorgebeugt mit geradem Rücken, Hände auf einer Box, Band um die Hüfte zieht nach hinten, vorderes Knie gebeugt"}},
    {cap:"Knie gestreckt, Gesäß nach hinten", p:{bg:GROUND+'<rect class="prop" x="112" y="84" width="30" height="26" rx="2"/><line class="prop" x1="8" y1="60" x2="52" y2="56"/>', p:[54,56], n:[87,58], h:[98,59], leg2:[[54,56],[52,83],[50,108],[60,108]], ex:[[[54,56],[64,82],[74,108],[86,108]]], arm:[[87,58],[102,71],[118,83]], hl:[62,70], alt:"Gleiche Haltung, das vordere Knie ist gestreckt, das Gesäß weiter hinten"}}
  ],
  legswing:[
    {cap:"Bein schwingt nach vorn", p:{bg:GROUND, p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[98,74],[116,92]]], arm:[[80,28],[86,44],[90,58]], hl:[90,67], alt:"Stand auf einem Bein, das andere Bein schwingt gestreckt nach vorn"}},
    {cap:"Bein schwingt nach hinten", p:{bg:GROUND, p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[66,77],[52,96]]], arm:[[80,28],[86,44],[90,58]], hl:[76,62], alt:"Stand auf einem Bein, das andere Bein schwingt nach hinten"}}
  ],
  ankrock:[
    {cap:"Start: Schienbein senkrecht", p:{bg:GROUND, p:[66,76], n:[66,44], h:[66,33], leg2:[[66,76],[58,108],[30,108]], ex:[[[66,76],[94,76],[94,108],[106,108]]], arm:[[66,46],[78,62],[92,72]], alt:"Kniender Ausfallschritt, vorderes Schienbein senkrecht"}},
    {cap:"Ende: Knie über den Zehen", p:{bg:GROUND, p:[86,78], n:[86,46], h:[86,35], leg2:[[86,78],[70,108],[42,108]], ex:[[[86,78],[112,82],[94,108],[106,108]]], arm:[[86,48],[98,64],[110,80]], hl:[99,99], alt:"Vorderes Knie weit über den Zehen, Ferse bleibt am Boden"}}
  ],
  passthru:[
    {cap:"Start: Stab vor der Hüfte", p:{bg:GROUND+'<line class="prop" x1="34" y1="78" x2="126" y2="78" style="stroke-width:5"/>', h:[80,22], ex:frontBody().concat([[[64,36],[54,57],[48,78]],[[96,36],[106,57],[112,78]]]), alt:"Person von vorn, Stab mit weitem Griff vor der Hüfte"}},
    {cap:"Mitte: über dem Kopf, dann nach hinten", p:{bg:GROUND+'<line class="prop" x1="26" y1="6" x2="134" y2="6" style="stroke-width:5"/>', h:[80,22], ex:frontBody().concat([[[64,36],[50,21],[40,6]],[[96,36],[110,21],[120,6]]]), hl:[66,38], alt:"Person von vorn, Stab mit gestreckten Armen über dem Kopf"}}
  ],
  catcow:[
    {cap:"Katze: Rücken rund", p:{bg:GROUND, h:[113,82], ex:[[[66,70],[86,55],[104,70]],[[104,70],[104,89],[104,108]],[[66,70],[66,106],[36,106]]], hl:[86,57], alt:"Vierfüßlerstand, Rücken nach oben gewölbt, Kopf unten"}},
    {cap:"Kuh: Rücken lang", p:{bg:GROUND, h:[113,58], ex:[[[66,68],[86,79],[104,68]],[[104,68],[104,88],[104,108]],[[66,68],[66,106],[36,106]]], alt:"Vierfüßlerstand, Bauch sinkt nach unten, Blick nach vorn oben"}}
  ],
  wrist:[
    {cap:"Start: Schultern über den Händen", p:{bg:GROUND, p:[66,70], n:[102,70], h:[113,64], ex:[[[102,70],[102,89],[102,108],[114,108]],[[66,70],[66,106],[36,106]]], alt:"Vierfüßlerstand, Hände flach unter den Schultern"}},
    {cap:"Ende: Schultern vor den Händen", p:{bg:GROUND, p:[78,70], n:[114,70], h:[125,64], ex:[[[114,70],[108,89],[102,108],[114,108]],[[78,70],[66,106],[36,106]]], hl:[103,104], alt:"Körper nach vorn verlagert, Schultern vor den Händen"}}
  ],
  squathold:[
    {cap:"So sitzt du unten", p:{bg:GROUND, p:[70,94], n:[84,62], h:[89,51], ex:[[[70,94],[98,82],[80,108],[96,108]]], arm:[[84,64],[94,80],[104,70]], hl:[72,96], alt:"Tiefe Hocke von der Seite, Fersen am Boden, Hände vor der Brust"}}
  ],
  scappull:[
    {cap:"Start: Schultern locker oben", p:{bg:BAR, h:[80,37], n:[80,46], p:[80,72], leg:[[80,72],[80,96],[79,118]], ex:[[[68,44],[92,44]],[[68,44],[66,28],[66,12]],[[92,44],[94,28],[94,12]]], alt:"Lockerer Hang, Schultern nah an den Ohren"}},
    {cap:"Ende: Schultern nach unten", p:{bg:BAR, h:[80,25], n:[80,40], p:[80,66], leg:[[80,66],[80,90],[79,112]], ex:[[[68,40],[92,40]],[[68,40],[66,26],[66,12]],[[92,40],[94,26],[94,12]]], hl:[70,42], alt:"Aktiver Hang, Schultern weg von den Ohren, Arme bleiben gestreckt"}}
  ],
  lat:[
    {cap:"So liegst du an der Bank", p:{bg:GROUND+'<rect class="prop" x="104" y="80" width="42" height="30" rx="2"/>', p:[44,86], n:[78,90], h:[90,97], ex:[[[44,86],[64,108],[34,108]]], arm:[[78,90],[98,84],[118,80]], hl:[74,85], alt:"Kniend, Ellbogen auf einer Bank, Gesäß zu den Fersen, Brust sinkt nach unten"}}
  ],
  calf:[
    {cap:"So stehst du an der Wand", p:{bg:GROUND+'<line class="prop" x1="140" y1="10" x2="140" y2="110"/>', p:[82,62], n:[104,36], h:[110,26], leg2:[[82,62],[106,80],[102,108],[114,108]], ex:[[[82,62],[67,85],[52,108],[64,108]]], arm:[[104,38],[122,42],[138,36]], hl:[59,98], alt:"Hände an der Wand, hinteres Bein gestreckt mit Ferse am Boden, vorderes Knie gebeugt"}}
  ],
  pec:[
    {cap:"Unterarm am Rahmen", p:{bg:GROUND+'<line class="prop" x1="38" y1="4" x2="38" y2="110" style="stroke-width:5"/>', h:[80,22], ex:frontBody().concat([[[64,36],[43,36],[43,12]],[[96,36],[104,56],[108,76]]]), hl:[70,44], alt:"Person von vorn, ein Oberarm auf Schulterhöhe, Unterarm senkrecht am Türrahmen"}}
  ],
  wgs:[
    {cap:"Start: Ellbogen zum Fuß", p:{bg:GROUND, p:[74,84], n:[100,66], h:[108,72], ex:[[[74,84],[100,80],[100,108],[112,108]],[[74,84],[48,96],[22,106]]], arm:[[100,66],[96,86],[92,106]], arm2:[[100,66],[100,82],[98,94]], hl:[72,88], alt:"Tiefer Ausfallschritt, hinteres Bein gestreckt, Hand und Ellbogen innen am vorderen Fuß"}},
    {cap:"Ende: Arm zur Decke", p:{bg:GROUND, p:[74,84], n:[100,66], h:[110,58], ex:[[[74,84],[100,80],[100,108],[112,108]],[[74,84],[48,96],[22,106]]], arm:[[100,66],[102,46],[104,26]], arm2:[[100,66],[96,86],[92,106]], hl:[90,72], alt:"Gleicher Ausfallschritt, Oberkörper aufgedreht, ein Arm zeigt zur Decke"}}
  ]
});
Object.assign(FIG, {
  cossack:[
    {cap:"Start: breiter Stand", p:{bg:GROUND, h:[80,25], ex:[[[66,38],[94,38]],[[80,34],[80,70]],[[72,70],[88,70]],[[72,70],[56,89],[40,108]],[[88,70],[104,89],[120,108]],[[66,38],[70,52],[80,58]],[[94,38],[90,52],[80,58]]], alt:"Person von vorn im breiten Stand, Hände vor der Brust"}},
    {cap:"Ende: tief auf einer Seite", p:{bg:GROUND, h:[58,44], ex:[[[44,56],[72,56]],[[58,52],[62,88]],[[54,88],[70,88]],[[54,88],[32,80],[36,108]],[[70,88],[100,98],[130,108],[133,98]],[[44,56],[50,70],[58,74]],[[72,56],[66,70],[58,74]]], hl:[86,94], alt:"Tiefe Hocke auf dem linken Bein, rechtes Bein gestreckt zur Seite, Fußspitze zeigt nach oben"}}
  ],
  straddle:[
    {cap:"Start: aufrecht", p:{bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>', h:[80,40], ex:[[[66,54],[94,54]],[[80,51],[80,92]],[[72,92],[88,92]],[[72,92],[44,100],[16,108],[14,100]],[[88,92],[116,100],[144,108],[146,100]],[[66,54],[60,74],[58,94]],[[94,54],[100,74],[102,94]]], alt:"Person von vorn im Grätschsitz, Beine weit gespreizt, Oberkörper aufrecht"}},
    {cap:"Ende: nach vorn geneigt", p:{bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>', h:[80,62], ex:[[[66,72],[94,72]],[[80,72],[80,92]],[[72,92],[88,92]],[[72,92],[44,100],[16,108],[14,100]],[[88,92],[116,100],[144,108],[146,100]],[[66,72],[62,90],[64,108]],[[94,72],[98,90],[96,108]]], hl:[56,98], alt:"Gleiche Position, Oberkörper neigt sich nach vorn, Hände auf dem Boden"}}
  ]
});
FIGNOTE.cossack = "Ansicht von vorn. Im rechten Bild ist das linke Bein gebeugt, das rechte gestreckt. Die Dehnung spürst du innen am gestreckten Bein.";
FIGNOTE.straddle = "Ansicht von vorn. Im rechten Bild neigt sich der Oberkörper zum Betrachter hin, deshalb wirkt er kürzer.";

/* ---------- Weitere Dehnübungen (Runde 3) ---------- */
var FLOOR = '<line class="prop" x1="8" y1="110" x2="152" y2="110"/>';
Object.assign(FIG, {
  inchworm:[
    {cap:"Start: Hände am Boden", p:{bg:FLOOR, p:[72,54], n:[96,78], h:[101,88], ex:[[[72,54],[76,81],[78,108],[88,108]]], arm:[[96,78],[99,93],[102,108]], hl:[75,68], alt:"Vorbeuge im Stand, Beine gestreckt, Hände am Boden"}},
    {cap:"Ende: Stützposition", p:{bg:FLOOR, p:[62,92], n:[100,82], h:[110,78], ex:[[[62,92],[42,99],[22,106]]], arm:[[100,82],[100,95],[100,108]], alt:"Stützposition wie beim Liegestütz, Körper gerade"}}
  ],
  pedaldog:[
    {cap:"Start: umgedrehtes V", p:{bg:FLOOR, p:[70,46], n:[96,76], h:[100,87], ex:[[[70,46],[55,77],[40,108],[48,108]]], arm:[[96,76],[107,92],[118,108]], hl:[48,94], alt:"Hände und Füße am Boden, Hüfte hoch, Fersen zum Boden"}},
    {cap:"Ende: ein Knie beugt sich", p:{bg:FLOOR, p:[70,46], n:[96,76], h:[100,87], leg2:[[70,46],[55,77],[40,108],[48,108]], ex:[[[70,46],[66,78],[46,100],[52,106]]], arm:[[96,76],[107,92],[118,108]], hl:[47,94], alt:"Gleiche Position, ein Knie beugt sich, die andere Ferse drückt zum Boden"}}
  ],
  armcircle:[
    {cap:"Arme seitlich, kleine bis große Kreise", p:{bg:GROUND+'<circle class="arr" cx="22" cy="40" r="9"/><circle class="arr" cx="138" cy="40" r="9"/>', h:[80,22], ex:frontBody().concat([[[64,36],[44,38],[24,40]],[[96,36],[116,38],[136,40]]]), alt:"Person von vorn, Arme seitlich ausgestreckt, die Hände kreisen"}}
  ],
  forearm:[
    {cap:"Arm vorn, Finger nach hinten ziehen", p:{bg:GROUND, p:[70,56], n:[70,26], h:[70,15], leg2:[[70,56],[71,82],[70,108],[80,108]], ex:[[[70,56],[69,82],[70,108],[80,108]],[[70,28],[90,28],[110,28],[113,16]]], arm2:[[70,28],[86,40],[110,20]], hl:[98,30], alt:"Stand von der Seite, ein Arm gestreckt nach vorn, die andere Hand zieht die Finger nach hinten"}}
  ],
  bridge:[
    {cap:"Start: Rückenlage, Knie gebeugt", p:{bg:FLOOR, h:[24,100], ex:[[[34,104],[70,104]],[[70,104],[90,80],[100,108],[110,108]],[[36,104],[52,106],[66,107]]], alt:"Rückenlage, Füße aufgestellt"}},
    {cap:"Ende: Hüfte hoch", p:{bg:FLOOR, h:[24,100], ex:[[[34,104],[74,80]],[[74,80],[98,74],[100,108],[110,108]],[[36,104],[52,106],[66,107]]], hl:[78,82], alt:"Hüfte angehoben, Schultern bis Knie bilden eine Linie"}}
  ],
  kneelhf:[
    {cap:"Start: kniender Ausfallschritt", p:{bg:FLOOR, p:[64,74], n:[64,42], h:[64,31], ex:[[[64,74],[92,76],[92,108],[104,108]],[[64,74],[54,108],[28,108]]], arm:[[64,44],[74,60],[88,72]], alt:"Kniender Ausfallschritt, Oberkörper aufrecht"}},
    {cap:"Ende: Hüfte vor, Arm hoch", p:{bg:FLOOR, p:[74,76], n:[73,44], h:[73,33], ex:[[[74,76],[98,82],[94,108],[106,108]],[[74,76],[58,108],[32,108]]], arm:[[73,46],[71,28],[70,10]], hl:[70,84], alt:"Hüfte nach vorn geschoben, Arm der hinteren Seite zeigt nach oben"}}
  ],
  pigeon:[
    {cap:"Start: aufrecht", p:{bg:FLOOR, p:[66,96], n:[72,64], h:[74,53], ex:[[[66,96],[36,104],[8,108]],[[66,96],[92,104],[84,108]]], arm:[[72,64],[80,84],[84,106]], hl:[64,98], alt:"Vorderes Bein gebeugt vor dem Körper am Boden, hinteres Bein gestreckt nach hinten, Oberkörper aufrecht auf den Händen"}},
    {cap:"Ende: nach vorn ablegen", p:{bg:FLOOR, p:[66,96], n:[96,92], h:[106,98], ex:[[[66,96],[36,104],[8,108]],[[66,96],[92,104],[84,108]]], arm:[[96,92],[112,100],[128,106]], hl:[64,98], alt:"Oberkörper liegt vorn über dem vorderen Bein, Arme lang nach vorn"}}
  ],
  supham:[
    {cap:"Bein mit Handtuch nach oben", p:{bg:FLOOR+'<line class="prop" x1="58" y1="76" x2="80" y2="52"/>', h:[24,100], ex:[[[34,104],[72,104]],[[72,104],[100,106],[128,106]],[[72,104],[76,78],[80,52]]], arm:[[38,103],[50,88],[58,76]], hl:[81,82], alt:"Rückenlage, ein Bein gestreckt nach oben, ein Handtuch um den Fuß, das andere Bein liegt am Boden"}}
  ],
  fig4:[
    {cap:"Knöchel auf dem anderen Knie", p:{bg:FLOOR, h:[24,100], leg2:[[70,104],[84,76],[106,80]], ex:[[[34,104],[70,104]],[[70,104],[98,96],[86,78]]], arm:[[38,102],[60,86],[84,78]], hl:[68,100], alt:"Rückenlage, ein Knöchel liegt auf dem anderen Knie, beide Beine werden zur Brust gezogen"}}
  ],
  butterfly:[
    {cap:"Start: aufrecht", p:{bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>', h:[80,46], ex:[[[66,60],[94,60]],[[80,57],[80,96]],[[72,96],[88,96]],[[72,96],[42,98],[76,108]],[[88,96],[118,98],[84,108]],[[66,60],[66,82],[76,104]],[[94,60],[94,82],[84,104]]], hl:[56,99], alt:"Person von vorn im Sitz, Fußsohlen zusammen, Knie fallen nach außen"}},
    {cap:"Ende: nach vorn geneigt", p:{bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>', h:[80,64], ex:[[[66,76],[94,76]],[[80,76],[80,96]],[[72,96],[88,96]],[[72,96],[42,98],[76,108]],[[88,96],[118,98],[84,108]],[[66,76],[68,90],[76,104]],[[94,76],[92,90],[84,104]]], hl:[56,99], alt:"Gleiche Position, Oberkörper neigt sich nach vorn"}}
  ],
  quadstand:[
    {cap:"Ferse zum Gesäß", p:{bg:GROUND, p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[80,84],[64,64]]], arm:[[80,28],[72,46],[64,62]], arm2:[[80,28],[96,36],[110,30]], hl:[82,70], alt:"Stand auf einem Bein, das andere Knie gebeugt, die Hand hält den Fuß am Gesäß"}}
  ],
  crossbody:[
    {cap:"Arm quer vor die Brust", p:{bg:GROUND, h:[80,22], ex:frontBody().concat([[[64,36],[88,40],[112,42]],[[96,36],[102,54],[88,42]]]), hl:[62,38], alt:"Person von vorn, ein Arm gestreckt quer vor der Brust, die andere Hand drückt ihn heran"}}
  ],
  towel:[
    {cap:"Handtuch hinter dem Rücken", p:{bg:GROUND+'<polyline class="far" points="58,14 74,26"/><polyline class="far" points="104,56 86,62"/><line class="prop" x1="74" y1="26" x2="86" y2="62"/>', h:[80,22], ex:frontBody().concat([[[64,36],[58,14]],[[96,36],[104,56]]]), hl:[98,40], alt:"Person von vorn, eine Hand hinter dem Kopf, die andere hinter dem Rücken, beide halten ein Handtuch"}}
  ],
  twist:[
    {cap:"Ansicht von oben", p:{bg:'', h:[80,16], ex:[[[80,27],[80,66]],[[80,32],[50,34],[22,36]],[[80,32],[110,34],[138,36]],[[76,66],[74,88],[73,112]],[[84,66],[58,80],[72,98]]], hl:[86,62], alt:"Rückenlage von oben, Arme seitlich, ein Knie fällt über den Körper zur anderen Seite"}}
  ],
  latswing:[
    {cap:"Bein schwingt nach außen", p:{bg:GROUND, h:[80,22], ex:[[[64,36],[96,36]],[[80,31],[80,72]],[[72,72],[88,72]],[[86,72],[89,90],[90,108]],[[74,72],[58,88],[42,102]],[[64,36],[52,52],[42,62]],[[96,36],[110,50],[120,58]]], hl:[72,82], alt:"Person von vorn auf einem Bein, das andere Bein schwingt zur Seite nach außen"}},
    {cap:"Bein schwingt vor dem Körper", p:{bg:GROUND, h:[80,22], ex:[[[64,36],[96,36]],[[80,31],[80,72]],[[72,72],[88,72]],[[86,72],[89,90],[90,108]],[[74,72],[86,90],[100,102]],[[64,36],[52,52],[42,62]],[[96,36],[110,50],[120,58]]], alt:"Das schwingende Bein kreuzt vor dem Standbein zur anderen Seite"}}
  ]
});
FIGNOTE.twist = "Ansicht von oben: Kopf oben, das Knie fällt über den Körper zur Gegenseite. Die Schultern bleiben am Boden.";
FIGNOTE.towel = "Graue Linien liegen hinter dem Körper.";

/* ---------- Aktive Mobility: Gelenkkreise, Lift-offs, Atmung ---------- */
var LIFT2 = frontPose(false,false,"90/90 Sitz von vorn, das hintere Knie hebt vom Boden ab");
LIFT2.ex[3] = [[88,84],[120,92]];
LIFT2.leg2 = [[120,92],[131,83]];
LIFT2.hl = [116,92];
Object.assign(FIG, {
  carhip:[
    {cap:"Knie vorn hoch", p:{bg:GROUND, p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[104,58],[102,84]]], arm:[[80,28],[88,42],[84,56]], hl:[90,58], alt:"Stand auf einem Bein, das andere Knie ist vorn auf Hüfthöhe angehoben"}},
    {cap:"Über außen nach hinten kreisen", p:{bg:GROUND, p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[62,66],[48,54]]], arm:[[80,28],[88,42],[84,56]], hl:[74,60], alt:"Gleicher Stand, das Knie ist seitlich nach hinten gekreist, der Fuß zeigt nach hinten oben"}}
  ],
  carshoulder:[
    {cap:"Arm gestreckt nach oben", p:{bg:GROUND, p:[80,62], n:[80,32], h:[80,21], ex:[[[80,62],[81,86],[80,108],[90,108]]], arm:[[80,34],[87,19],[92,4]], hl:[83,32], alt:"Stand von der Seite, ein Arm gestreckt senkrecht nach oben"}},
    {cap:"Weiter nach hinten unten", p:{bg:GROUND, p:[80,62], n:[80,32], h:[80,21], ex:[[[80,62],[81,86],[80,108],[90,108]]], arm:[[80,34],[72,49],[64,63]], hl:[78,36], alt:"Gleicher Stand, der Arm kreist gestreckt nach hinten unten"}}
  ],
  carspine:[
    {cap:"Rund nach vorn einrollen", p:{bg:GROUND, h:[101,44], ex:[[[78,58],[88,40],[96,36]],[[78,58],[80,84],[80,108],[90,108]],[[96,36],[98,52],[98,68]]], hl:[88,42], alt:"Stand von der Seite, Oberkörper rund nach vorn eingerollt, Kopf unten"}},
    {cap:"Lang nach hinten aufrichten", p:{bg:GROUND, h:[68,17], ex:[[[80,58],[76,40],[72,28]],[[80,58],[81,84],[80,108],[90,108]],[[72,30],[74,46],[78,60]]], hl:[77,42], alt:"Gleicher Stand, Oberkörper leicht nach hinten gestreckt, Blick nach oben"}}
  ],
  carankle:[
    {cap:"Fuß langsam groß kreisen", p:{bg:GROUND+'<circle class="arr" cx="106" cy="90" r="10"/>', p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[96,72],[100,92],[110,90]]], arm:[[80,28],[88,42],[84,56]], hl:[100,92], alt:"Stand auf einem Bein, der andere Fuß ist leicht angehoben und kreist"}}
  ],
  lift9090:[
    {cap:"Start: 90/90 aufrecht", p:frontPose(false,false,"90/90 Sitz von vorn, aufrecht")},
    {cap:"Hinteres Knie anheben", p:LIFT2}
  ],
  pancakelift:[
    {cap:"Start: Grätschsitz aufrecht", p:{bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>', h:[80,40], ex:[[[66,54],[94,54]],[[80,51],[80,92]],[[72,92],[88,92]],[[72,92],[44,100],[16,108],[14,100]],[[88,92],[116,100],[144,108],[146,100]],[[66,54],[62,72],[66,90]],[[94,54],[98,72],[94,90]]], alt:"Grätschsitz von vorn, Hände neben der Hüfte"}},
    {cap:"Ein Bein gestreckt anheben", p:{bg:'<line class="prop" x1="8" y1="113" x2="152" y2="113"/>', h:[80,40], ex:[[[66,54],[94,54]],[[80,51],[80,92]],[[72,92],[88,92]],[[72,92],[44,96],[16,98],[14,90]],[[88,92],[116,100],[144,108],[146,100]],[[66,54],[62,72],[66,90]],[[94,54],[98,72],[94,90]]], hl:[44,98], alt:"Gleiche Position, das linke Bein hebt gestreckt ein paar Zentimeter vom Boden ab"}}
  ],
  proneoh:[
    {cap:"Start: Arme liegen vorn", p:{bg:FLOOR+'<line class="prop" x1="132" y1="98" x2="140" y2="112" style="stroke-width:5"/>', h:[108,98], ex:[[[14,106],[60,104],[98,102]],[[98,102],[116,104],[134,105]]], alt:"Bauchlage von der Seite, Arme gestreckt über dem Kopf auf dem Boden, Hände halten einen Stab"}},
    {cap:"Arme gestreckt anheben", p:{bg:FLOOR+'<line class="prop" x1="132" y1="86" x2="140" y2="98" style="stroke-width:5"/>', h:[108,97], ex:[[[14,106],[60,104],[98,102]],[[98,102],[116,96],[134,90]]], hl:[100,100], alt:"Gleiche Lage, die gestreckten Arme heben mit dem Stab vom Boden ab, der Kopf bleibt unten"}}
  ]
});

/* ---------- Zuhause ohne Gym-Ausrüstung ---------- */
var DOORFRAME = '<line class="prop" x1="112" y1="4" x2="112" y2="110" style="stroke-width:5"/><line class="prop" x1="108" y1="4" x2="152" y2="4" style="stroke-width:5"/>';
Object.assign(FIG, {
  doorhang:[
    {cap:"Hände oben am Türrahmen, Brust nach vorn", p:{bg:GROUND+DOORFRAME, p:[80,60], n:[90,32], h:[95,21], ex:[[[80,60],[79,84],[78,108],[88,108]]], arm:[[90,34],[100,19],[110,6]], hl:[92,36], alt:"Stand von der Seite vor einem Türrahmen, beide Hände greifen oben den Rahmen, die Brust schiebt nach vorn"}}
  ],
  scappush:[
    {cap:"Schulterblätter zusammen, Brust sinkt", p:{bg:FLOOR, h:[110,82], ex:[[[22,106],[42,99],[62,92]],[[62,92],[84,88],[100,88]],[[100,88],[100,98],[100,108]]], hl:[86,88], alt:"Stützposition von der Seite, die Brust sinkt zwischen den Armen leicht nach unten"}},
    {cap:"Boden wegdrücken, oberer Rücken rund", p:{bg:FLOOR, h:[110,76], ex:[[[22,106],[42,99],[62,92]],[[62,92],[84,78],[100,80]],[[100,80],[100,94],[100,108]]], hl:[84,80], alt:"Gleiche Stützposition, der obere Rücken drückt sich nach oben, die Arme bleiben gestreckt"}}
  ]
});

/* ---------- Neue Übungen (Version 3.2) ---------- */
var ROLLER = function(cx,cy){ return '<circle class="prop" cx="'+cx+'" cy="'+cy+'" r="8"/>'; };
var CHAIR = '<line class="prop" x1="114" y1="74" x2="152" y2="74" style="stroke-width:4"/><line class="prop" x1="118" y1="74" x2="118" y2="110"/><line class="prop" x1="148" y1="74" x2="148" y2="110"/>';
var STEP = '<polyline class="prop" points="8,110 60,110 60,96 152,96" style="fill:none"/>';
Object.assign(FIG, {
  frog:[{cap:"Auf den Unterarmen, Knie weit", p:{bg:FLOOR, h:[38,90], ex:[[[94,80],[50,88]],[[50,90],[52,108],[34,108]],[[94,80],[98,108],[128,108]]], hl:[96,94], alt:"Seitenansicht: Unterarmstütz, Hüfte hinten, Knie weit auseinander am Boden"}}],
  addrock:[
    {cap:"Start: Hüfte vorn", p:{bg:FLOOR, h:[34,66], ex:[[[44,74],[96,74]],[[44,74],[44,108]],[[96,74],[96,108],[124,108]],[[96,74],[118,100],[122,108]]], hl:[106,86], alt:"Vierfüßlerstand, ein Bein seitlich gestreckt"}},
    {cap:"Ende: Hüfte nach hinten", p:{bg:FLOOR, h:[38,74], ex:[[[48,80],[110,88]],[[48,80],[44,108]],[[110,88],[100,108],[128,108]],[[110,88],[126,102],[130,108]]], hl:[118,94], alt:"Hüfte nach hinten zur Ferse geschoben"}}],
  copen:[{cap:"Oberes Knie auf der Sitzfläche", p:{bg:GROUND+CHAIR, h:[24,74], ex:[[[34,80],[86,74],[124,70]],[[34,80],[36,108],[52,108]],[[86,74],[104,96],[110,108]]], hl:[104,72], alt:"Seitstütz auf dem Unterarm, oberes Knie auf einem Stuhl, Hüfte hoch"}}],
  lizard:[{cap:"Fuß neben den Händen, Hüfte tief", p:{bg:GROUND, h:[116,58], ex:[[[76,88],[106,64]],[[106,66],[104,108]],[[76,88],[108,80],[112,108],[122,108]],[[76,88],[50,104],[22,108]]], hl:[72,92], alt:"Tiefer Ausfallschritt, vorderer Fuß außen neben den Händen, Hüfte sinkt"}}],
  floorslide:[
    {cap:"Start: Arme in W-Form (von oben)", p:{h:[80,22], ex:frontBody().concat([[[64,36],[48,44],[46,24]],[[96,36],[112,44],[114,24]]]), hl:[80,40], alt:"Ansicht von oben: Rückenlage, Arme in W-Form"}},
    {cap:"Ende: Arme in Y-Form", p:{h:[80,22], ex:frontBody().concat([[[64,36],[50,20],[42,4]],[[96,36],[110,20],[118,4]]]), hl:[80,40], alt:"Ansicht von oben: Arme in Y-Form über dem Kopf"}}],
  swimmer:[
    {cap:"Arme vorn angehoben (von oben)", p:{h:[80,22], ex:frontBody().concat([[[64,36],[56,18],[52,2]],[[96,36],[104,18],[108,2]]]), hl:[80,40], alt:"Ansicht von oben: Bauchlage, Arme nach vorn"}},
    {cap:"Bogen bis zum Rücken", p:{h:[80,22], ex:frontBody().concat([[[64,36],[52,54],[70,68]],[[96,36],[108,54],[90,68]]]), hl:[64,40], alt:"Ansicht von oben: Hände auf dem unteren Rücken"}}],
  bander:[
    {cap:"Start: Hände vorn", p:{bg:GROUND+'<line class="prop" x1="74" y1="60" x2="86" y2="60"/>', h:[80,22], ex:frontBody().concat([[[64,36],[62,58],[74,60]],[[96,36],[98,58],[86,60]]]), alt:"Von vorn: Ellbogen am Körper, Hände vorn mit Band"}},
    {cap:"Ende: Band nach außen ziehen", p:{bg:GROUND+'<line class="prop" x1="40" y1="62" x2="120" y2="62"/>', h:[80,22], ex:frontBody().concat([[[64,36],[62,58],[40,62]],[[96,36],[98,58],[120,62]]]), hl:[64,40], alt:"Ellbogen bleiben am Körper, Unterarme nach außen gedreht"}}],
  rollts:[
    {cap:"Start: Rolle unter dem oberen Rücken", p:{bg:FLOOR+ROLLER(64,98), h:[44,82], ex:[[[100,104],[56,88]],[[100,104],[118,84],[132,108]],[[56,88],[54,70],[44,78]]], hl:[64,90], alt:"Rückenlage auf einer Rolle, Hände hinter dem Kopf"}},
    {cap:"Ende: über die Rolle strecken", p:{bg:FLOOR+ROLLER(64,98), h:[40,98], ex:[[[100,104],[66,90],[52,96]],[[100,104],[118,84],[132,108]],[[52,96],[46,82],[38,92]]], hl:[64,90], alt:"Oberer Rücken streckt sich über die Rolle nach hinten"}}],
  rollquad:[{cap:"Rolle unter dem Oberschenkel", p:{bg:FLOOR+ROLLER(104,100), h:[32,82], ex:[[[42,88],[84,90]],[[42,90],[44,108],[60,108]],[[84,90],[140,98]]], hl:[104,92], alt:"Unterarmstütz, Rolle quer unter einem Oberschenkel"}}],
  tibraise:[
    {cap:"Start: Füße flach", p:{bg:WALL, h:[30,20], ex:[[[32,62],[30,32]],[[32,62],[48,86],[62,108],[76,108]],[[30,34],[40,50],[42,64]]], alt:"Rücken an der Wand, Füße eine Fußlänge vor der Wand"}},
    {cap:"Ende: Zehen hoch", p:{bg:WALL, h:[30,20], ex:[[[32,62],[30,32]],[[32,62],[48,86],[62,108],[74,98]],[[30,34],[40,50],[42,64]]], hl:[56,96], alt:"Fersen am Boden, Zehen hochgezogen"}}],
  heeldrop:[{cap:"Fersen unter die Stufe absenken", p:{bg:STEP, h:[76,22], ex:[[[76,62],[76,32]],[[76,62],[76,80],[72,98],[84,94]],[[76,34],[86,48],[96,40]]], hl:[74,84], alt:"Fußballen auf einer Stufe, Fersen unter der Stufenkante"}}],
  atgsplit:[{cap:"Vorderes Knie weit über den Zehen", p:{bg:GROUND, h:[90,36], ex:[[[90,80],[90,48]],[[90,80],[122,80],[110,108],[124,108]],[[90,80],[66,100],[42,106]],[[90,50],[104,64],[118,78]]], hl:[112,96], alt:"Tiefer Split Squat, vorderes Knie weit vor den Zehen, Ferse am Boden"}}],
  jcurl:[
    {cap:"Start: aufrecht mit Stab", p:{bg:GROUND, h:[80,22], ex:[[[80,62],[80,34]],[[80,62],[80,86],[80,108],[92,108]],[[80,36],[84,52],[86,64]]], alt:"Aufrechter Stand, Stab vor den Oberschenkeln"}},
    {cap:"Ende: eingerollt nach unten", p:{bg:GROUND, h:[84,96], ex:[[[80,60],[92,64],[96,76],[90,88]],[[80,60],[80,86],[80,108],[92,108]],[[92,84],[88,96],[86,106]]], hl:[94,68], alt:"Wirbelsäule eingerollt, Arme hängen mit dem Stab bis zu den Füßen"}}],
  openbook:[
    {cap:"Start: Arme vorn (von oben)", p:{h:[38,62], ex:[[[50,62],[100,62]],[[100,62],[112,38],[136,44]],[[54,62],[56,40],[58,20]]], alt:"Ansicht von oben: Seitlage, Knie gebeugt, Arme vor dem Körper"}},
    {cap:"Ende: oberer Arm geöffnet", p:{h:[38,62], ex:[[[50,62],[100,62]],[[100,62],[112,38],[136,44]],[[54,62],[56,40],[58,20]],[[56,62],[58,86],[60,106]]], hl:[62,62], alt:"Oberer Arm liegt auf der anderen Seite, Knie bleiben zusammen"}}],
  wristpu:[
    {cap:"Start: Hände flach", p:{bg:FLOOR, h:[34,66], ex:[[[44,74],[100,74]],[[44,74],[44,108],[32,108]],[[100,74],[100,108],[130,108]]], alt:"Vierfüßlerstand, Hände flach unter den Schultern"}},
    {cap:"Ende: Handballen angehoben", p:{bg:FLOOR, h:[36,64], ex:[[[46,72],[100,74]],[[46,72],[46,102],[34,108]],[[100,74],[100,108],[130,108]]], hl:[46,102], alt:"Handballen angehoben, Gewicht auf den Fingern"}}]
});

/* ---------- Neue Bereiche (Version 3.6) ---------- */
var BENCHL = '<line class="prop" x1="44" y1="76" x2="86" y2="76" style="stroke-width:4"/><line class="prop" x1="48" y1="76" x2="48" y2="110"/><line class="prop" x1="82" y1="76" x2="82" y2="110"/><line class="prop" x1="44" y1="76" x2="44" y2="40"/>';
Object.assign(FIG, {
  kneehug:[{cap:"Beide Knie zur Brust", p:{bg:FLOOR, h:[24,96], ex:[[[34,100],[88,102]],[[88,102],[76,74],[98,68]],[[40,98],[60,84],[76,76]]], hl:[78,104], alt:"Rückenlage, beide Knie zur Brust gezogen, Hände an den Knien"}}],
  pelvtilt:[
    {cap:"Leichtes Hohlkreuz", p:{bg:FLOOR, h:[22,98], ex:[[[32,102],[60,98],[88,104]],[[88,104],[108,82],[126,108]],[[36,102],[62,106]]], hl:[62,100], alt:"Rückenlage, Knie gebeugt, kleines Hohlkreuz"}},
    {cap:"Rücken flach am Boden", p:{bg:FLOOR, h:[22,98], ex:[[[32,104],[88,104]],[[88,104],[108,82],[126,108]],[[36,104],[62,108]]], hl:[62,106], alt:"Unterer Rücken drückt flach auf den Boden"}}],
  childpose:[{cap:"Gesäß auf den Fersen, Arme vorn", p:{bg:FLOOR, h:[50,100], ex:[[[108,94],[62,98]],[[108,94],[102,108],[130,108]],[[62,98],[38,104],[16,106]]], hl:[96,94], alt:"Kindhaltung, Oberkörper abgelegt, Arme nach vorn"}}],
  sphinx:[{cap:"Auf den Unterarmen, Becken unten", p:{bg:FLOOR, h:[40,66], ex:[[[140,104],[86,104],[50,80]],[[50,82],[50,106],[30,106]]], hl:[78,100], alt:"Bauchlage auf den Unterarmen, Oberkörper aufgerichtet, Becken am Boden"}}],
  necklat:[{cap:"Kopf zur Seite neigen (von vorn)", p:{bg:GROUND, h:[70,25], ex:frontBody().concat([[[64,36],[60,56],[60,74]],[[96,36],[100,56],[100,74]]]), hl:[88,34], alt:"Von vorn: Kopf zur Seite geneigt, Schultern locker"}}],
  chintuck:[
    {cap:"Start: Kopf vorgeschoben", p:{bg:GROUND, h:[90,22], ex:[[[80,62],[80,32]],[[80,62],[80,86],[80,108],[92,108]],[[80,34],[80,50],[82,64]]], alt:"Seitenansicht: Kopf nach vorn geschoben"}},
    {cap:"Ende: Kinn zurück", p:{bg:GROUND, h:[80,20], ex:[[[80,62],[80,32]],[[80,62],[80,86],[80,108],[92,108]],[[80,34],[80,50],[82,64]]], hl:[80,28], alt:"Kinn waagerecht nach hinten geschoben"}}],
  neckrot:[{cap:"Kopf zur Seite drehen (von vorn)", p:{bg:GROUND+'<line class="prop" x1="80" y1="22" x2="93" y2="24"/>', h:[80,22], ex:frontBody().concat([[[64,36],[60,56],[60,74]],[[96,36],[100,56],[100,74]]]), hl:[80,32], alt:"Von vorn: Kopf zur Seite gedreht, Schultern bleiben ruhig"}}],
  glroll:[{cap:"Knöchel aufs Knie, auf der Rolle", p:{bg:FLOOR+ROLLER(80,100), h:[60,50], ex:[[[80,90],[64,62]],[[64,64],[52,84],[50,106]],[[80,90],[110,84],[118,108]],[[80,90],[102,74],[112,84]]], hl:[84,94], alt:"Sitz auf der Rolle, ein Knöchel auf dem anderen Knie, eine Hand stützt hinten"}}],
  chairfig4:[{cap:"Vorlehnen mit geradem Rücken", p:{bg:GROUND+BENCHL, h:[90,32], ex:[[[66,72],[84,44]],[[66,72],[98,74],[100,108]],[[66,72],[92,62],[104,72]],[[84,46],[94,56],[98,66]]], hl:[72,70], alt:"Sitz auf einem Stuhl, ein Knöchel auf dem Knie, Oberkörper gerade nach vorn gelehnt"}}],
  firehydrant:[{cap:"Knie seitlich anheben", p:{bg:FLOOR, h:[34,66], ex:[[[44,74],[100,74]],[[44,74],[44,108],[32,108]],[[100,74],[100,108],[128,108]],[[100,74],[110,62],[126,70]]], hl:[106,70], alt:"Vierfüßlerstand, ein Knie gebeugt seitlich angehoben"}}],
  heelsit:[{cap:"Auf den Fersen, zurücklehnen", p:{bg:FLOOR, h:[58,50], ex:[[[76,96],[62,62]],[[76,96],[110,104],[70,108]],[[62,64],[56,84],[52,106]]], hl:[94,100], alt:"Fersensitz, Hände hinten, Oberkörper zurückgelehnt"}}],
  revnordic:[
    {cap:"Start: hoher Kniestand", p:{bg:FLOOR, h:[100,32], ex:[[[100,74],[100,44]],[[100,74],[100,108],[70,108]],[[100,46],[114,56],[126,56]]], alt:"Hoher Kniestand, Körper gerade"}},
    {cap:"Ende: als Brett zurücklehnen", p:{bg:FLOOR, h:[70,40], ex:[[[92,78],[76,50]],[[92,78],[100,108],[70,108]],[[78,52],[92,58],[104,58]]], hl:[96,94], alt:"Körper gerade nach hinten gelehnt, Hüfte gestreckt"}}]
});
var TFIG2 = {
  t12:{bg:GROUND, h:[66,21], ex:[[[80,62],[70,32]],[[80,62],[72,108]],[[80,62],[88,108]],[[70,34],[60,56],[60,78]],[[70,34],[84,46],[90,58]]], hl:[86,50], alt:"Von vorn: Seitneigung im Stand, eine Hand gleitet am Oberschenkel nach unten"},
  t13:FIG.neckrot[0].p, t14:FIG.chairfig4[0].p,
  t15:{bg:FLOOR, h:[22,98], ex:[[[32,102],[90,104]],[[90,104],[124,104],[102,88]],[[40,102],[72,96],[100,88]]], hl:[110,102], alt:"Bauchlage, eine Hand zieht die Ferse zum Gesäß, die Hüfte bleibt am Boden"}
};

/* ---------- 4.2: Kraft in der Dehnung, Streak-Pause, Fortsetzen, Bewegungsfiguren ---------- */
(function(){
  var plate = function(x,y){ return GROUND+'<circle class="prop" cx="'+x+'" cy="'+y+'" r="11" style="fill:none"/>'; };
  var front = function(l,r){ return [[[64,36],[96,36]],[[80,31],[80,72]],[[72,72],[88,72]],[[74,72],[71,90],[70,108]],[[86,72],[89,90],[90,108]],l,r]; };
  var nose = function(x){ return GROUND+'<line class="prop" x1="80" y1="22" x2="'+x+'" y2="24"/>'; };
  var nArms = [[[64,36],[60,56],[60,74]],[[96,36],[100,56],[100,74]]];
  var RL = function(x,y){ return FLOOR+'<circle class="prop" cx="'+x+'" cy="'+y+'" r="8"/>'; };
  var EDGE = '<polyline class="prop" points="8,110 78,110 78,96 152,96" style="fill:none"/>';
  Object.assign(FIG, {
    rdl:[
      {cap:"Start: aufrecht, Stange am Oberschenkel", p:{bg:plate(88,62), h:[80,15], ex:[[[78,58],[80,26]],[[78,58],[83,82],[78,108],[90,108]],[[80,28],[85,45],[88,62]]], alt:"Aufrechter Stand mit Langhantel vor den Oberschenkeln"}},
      {cap:"Unten: Hüfte hinten, Rücken gerade", p:{bg:plate(90,86), h:[107,42], ex:[[[62,60],[96,47]],[[62,60],[80,82],[76,108],[88,108]],[[95,48],[92,67],[90,86]]], hl:[70,73], alt:"Hüfte weit hinten, Rücken gerade nach vorn geneigt, Langhantel nah am Schienbein"}}
    ],
    armcircle:[
      {cap:"Start: kleine Kreise", p:{bg:GROUND+'<circle class="arr" cx="22" cy="40" r="6"/><circle class="arr" cx="138" cy="40" r="6"/>', h:[80,22], ex:front([[64,36],[44,38],[24,40]],[[96,36],[116,38],[136,40]]), alt:"Person von vorn, Arme seitlich ausgestreckt, kleine Kreise"}},
      {cap:"Immer größer, bis die ganzen Arme kreisen", p:{bg:GROUND+'<circle class="arr" cx="26" cy="36" r="17"/><circle class="arr" cx="134" cy="36" r="17"/>', h:[80,22], ex:front([[64,36],[46,28],[30,20]],[[96,36],[114,28],[130,20]]), alt:"Gleicher Stand, Arme höher, große Kreise"}}
    ],
    carankle:[
      {cap:"Zehen zu dir ziehen", p:{bg:GROUND+'<circle class="arr" cx="106" cy="90" r="12"/>', p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[96,72],[100,92],[108,84]]], arm:[[80,28],[88,42],[84,56]], hl:[100,92], alt:"Stand auf einem Bein, die Zehen des anderen Fußes zeigen nach oben"}},
      {cap:"Im Kreis nach unten strecken", p:{bg:GROUND+'<circle class="arr" cx="106" cy="90" r="12"/>', p:[80,56], n:[80,26], h:[80,15], leg2:[[80,56],[81,82],[80,108],[90,108]], ex:[[[80,56],[96,72],[100,92],[107,102]]], arm:[[80,28],[88,42],[84,56]], hl:[100,92], alt:"Gleicher Stand, der Fuß ist nach unten gestreckt"}}
    ],
    rollquad:[
      {cap:"Start: Rolle über dem Knie", p:{bg:RL(120,102), h:[32,82], ex:[[[42,88],[84,90]],[[42,90],[44,108],[60,108]],[[84,90],[140,98]]], hl:[120,95], alt:"Unterarmstütz, Rolle unter dem Oberschenkel nahe am Knie"}},
      {cap:"Bis kurz unter die Hüfte rollen", p:{bg:RL(96,100), h:[32,82], ex:[[[42,88],[84,90]],[[42,90],[44,108],[60,108]],[[84,90],[140,98]]], hl:[96,92], alt:"Gleiche Lage, Rolle kurz unter der Hüfte"}}
    ],
    heeldrop:[
      {cap:"Hoch auf die Zehenspitzen", p:{bg:EDGE, h:[80,12], ex:[[[79,50],[80,22]],[[79,50],[81,68],[78,85],[90,94]],[[80,24],[90,38],[100,30]]], alt:"Fußballen auf der Stufe, Fersen hoch"}},
      {cap:"Fersen unter die Stufe absenken", p:{bg:EDGE, h:[76,26], ex:[[[75,64],[76,36]],[[75,64],[76,83],[72,101],[88,94]],[[76,38],[86,52],[96,44]]], hl:[75,88], alt:"Fußballen auf der Stufe, Fersen unter der Stufenkante"}}
    ],
    atgsplit:[
      {cap:"Start: aufrecht im Ausfallschritt", p:{bg:GROUND, h:[82,20], ex:[[[82,64],[82,32]],[[82,64],[104,84],[110,108],[124,108]],[[82,64],[64,86],[42,106]],[[82,34],[92,48],[100,60]]], alt:"Aufrechter Ausfallschritt, vorderes Knie leicht gebeugt"}},
      FIG.atgsplit[0]
    ],
    neckrot:[
      {cap:"Kopf zur einen Seite drehen (von vorn)", p:{bg:nose(93), h:[80,22], ex:front(nArms[0],nArms[1]), hl:[80,32], alt:"Von vorn: Kopf zu einer Seite gedreht"}},
      {cap:"Langsam zur anderen Seite", p:{bg:nose(67), h:[80,22], ex:front(nArms[0],nArms[1]), hl:[80,32], alt:"Von vorn: Kopf zur anderen Seite gedreht, Schultern ruhig"}}
    ],
    glroll:[
      FIG.glroll[0],
      {cap:"Langsam vor und zurück rollen", p:{bg:RL(90,100), h:[70,50], ex:[[[90,90],[74,62]],[[74,64],[58,84],[50,106]],[[90,90],[118,82],[118,108]],[[90,90],[112,72],[121,84]]], hl:[94,94], alt:"Gleiche Haltung, der Körper ist auf der Rolle nach vorn gerollt"}}
    ],
    firehydrant:[
      {cap:"Start: Vierfüßlerstand", p:{bg:FLOOR, h:[34,66], ex:[[[44,74],[100,74]],[[44,74],[44,108],[32,108]],[[100,74],[100,108],[128,108]]], alt:"Vierfüßlerstand, beide Knie am Boden"}},
      FIG.firehydrant[0]
    ]
  });
})();
/* ab 5.9: Beinbeuger mit Handtuch */
FIG.slidecurl = [
  {cap:"Start: Becken hoch, Fersen nah", p:{bg:FLOOR+'<rect class="prop" x="88" y="106" width="26" height="4" rx="2"/>', h:[24,100], ex:[[[34,104],[74,80]],[[74,80],[98,74],[100,104]],[[36,104],[52,106],[66,107]]], alt:"Rückenlage, das Becken ist oben, die Fersen stehen nah am Gesäß auf einem Handtuch"}},
  {cap:"Ende: Fersen langsam weg", p:{bg:FLOOR+'<rect class="prop" x="118" y="106" width="26" height="4" rx="2"/>', h:[24,100], ex:[[[34,104],[74,93]],[[74,93],[98,97],[130,103]],[[36,104],[52,106],[66,107]]], alt:"Die Beine sind fast gestreckt, die Fersen sind weggerutscht, das Becken schwebt knapp über dem Boden"}}
];
/* ab 5.13.1: Brücke mit Rauslaufen */
FIG.walkout = [
  {cap:"Start: Becken hoch, Fersen nah", p:{bg:FLOOR, h:[24,100], ex:[[[34,104],[74,80]],[[74,80],[98,74],[100,106],[107,99]],[[36,104],[52,106],[66,107]]], alt:"Rückenlage, das Becken ist oben, die Fersen stehen nah am Gesäß, die Zehen zeigen hoch"}},
  {cap:"Mit kleinen Schritten hinaus und zurück", p:{bg:FLOOR, h:[24,100], ex:[[[34,104],[74,90]],[[74,90],[100,92],[126,106],[131,98]],[[74,90],[97,87],[114,106],[119,98]],[[36,104],[52,106],[66,107]]], alt:"Die Fersen sind in Schritten nach vorn gelaufen, ein Fuß ist weiter vorn, das Becken bleibt oben"}}
];

/* ---------- 5.15: Neun Dehnungen (Idee 44) ---------- */
(function(){
  var CHAIR = FLOOR+'<polyline class="prop" points="98,110 98,82 128,82 128,110" style="fill:none"/><line class="prop" x1="128" y1="82" x2="128" y2="48"/>';
  var EDGE2 = '<polyline class="prop" points="8,122 78,122 78,98 152,98" style="fill:none"/><line class="prop" x1="112" y1="98" x2="112" y2="44"/>';
  Object.assign(FIG, {
    halfsplit:[
      {cap:"Start: aufrecht, Bein vorn", p:{bg:FLOOR, h:[62,27], ex:[[[62,74],[62,38]],[[62,74],[58,108],[30,108]],[[62,74],[88,90],[112,106],[116,96]],[[62,40],[70,58],[78,74]]], alt:"Kniestand, ein Bein nach vorn gestellt, Ferse am Boden, Oberkörper aufrecht"}},
      {cap:"Ende: Becken gekippt, Rücken lang", p:{bg:FLOOR, h:[101,50], ex:[[[60,72],[91,56]],[[60,72],[60,108],[32,108]],[[60,72],[88,90],[114,106],[118,96]],[[90,58],[88,82],[86,107]]], hl:[76,86], alt:"Oberkörper mit langem Rücken über das vordere Bein geneigt, Hände am Boden"}}],
    heelchair:[
      {cap:"Start: Ferse auf dem Stuhl", p:{bg:CHAIR, h:[56,15], ex:[[[56,60],[56,26]],[[56,60],[56,84],[54,108],[66,108]],[[56,60],[82,70],[106,78],[110,68]],[[56,28],[62,44],[66,58]]], alt:"Stand, eine Ferse liegt auf der Sitzfläche eines Stuhls"}},
      {cap:"Ende: aus der Hüfte vorbeugen", p:{bg:CHAIR, h:[88,31], ex:[[[54,60],[80,38]],[[54,60],[56,84],[54,108],[66,108]],[[54,60],[82,70],[106,78],[110,68]],[[79,40],[86,54],[90,68]]], hl:[72,72], alt:"Oberkörper mit geradem Rücken nach vorn geneigt, Ferse auf dem Stuhl"}}],
    doorham:[{cap:"Ein Bein am Rahmen, eins durch die Tür", p:{bg:FLOOR+'<line class="prop" x1="102" y1="12" x2="102" y2="98"/>', h:[24,99], ex:[[[34,104],[82,104]],[[82,104],[94,76],[98,44],[89,42]],[[82,104],[108,106],[136,106],[138,97]],[[40,103],[54,96],[68,104]]], hl:[90,86], alt:"Rückenlage in der Tür, ein Bein lehnt gestreckt am Türrahmen, das andere liegt durch die Tür"}}],
    heelrot:[
      {cap:"Start: Hand am Hinterkopf", p:{bg:FLOOR, h:[50,86], ex:[[[110,94],[64,86]],[[110,94],[92,108],[128,108]],[[66,88],[62,106],[42,106]],[[66,86],[62,102],[50,94]]], alt:"Fersensitz, Oberkörper nach vorn, ein Unterarm am Boden, andere Hand am Hinterkopf"}},
      {cap:"Ende: Ellbogen Richtung Decke", p:{bg:FLOOR, h:[50,80], ex:[[[110,94],[64,84]],[[110,94],[92,108],[128,108]],[[66,86],[62,106],[42,106]],[[65,83],[72,56],[54,71]]], hl:[80,87], alt:"Oberkörper aufgedreht, der Ellbogen zeigt zur Decke, Gesäß auf den Fersen"}}],
    towelroll:[{cap:"Rolle quer unter den Schulterblättern", p:{bg:FLOOR+'<circle class="prop" cx="56" cy="104" r="5" style="fill:none"/>', h:[28,99], ex:[[[38,97],[56,93],[94,104]],[[94,104],[112,80],[126,108]],[[42,96],[30,80],[18,92]]], hl:[56,92], alt:"Rückenlage über einer Handtuchrolle, Hände am Hinterkopf, Füße aufgestellt"}}],
    kneetoe:[
      {cap:"Start: Schienbein senkrecht", p:{bg:GROUND, h:[66,33], ex:[[[66,76],[66,44]],[[66,76],[58,108],[30,108]],[[66,76],[94,76],[94,108],[106,108]],[[66,46],[78,62],[92,72]]], alt:"Kniender Ausfallschritt, vorderes Schienbein senkrecht"}},
      {cap:"Ende: Knie vor, Ferse unten, halten", p:{bg:GROUND, h:[104,42], ex:[[[78,80],[97,52]],[[78,80],[62,108],[34,108]],[[78,80],[112,82],[92,108],[106,108]],[[96,54],[100,70],[112,78]]], hl:[96,99], alt:"Vorderes Knie weit über den Zehen, Oberkörper lehnt auf dem Knie, Ferse am Boden"}}],
    soleus:[{cap:"Ferse unter die Stufe, Knie gebeugt", p:{bg:EDGE2, h:[70,20], ex:[[[66,62],[69,31]],[[66,62],[86,80],[72,104],[88,96]],[[69,34],[84,48],[110,50]]], hl:[78,94], alt:"Fußballen auf der Stufe, Ferse tiefer als die Stufenkante, Knie gebeugt, Hand am Geländer"}}],
    crossfold:[
      {cap:"Start: aufrecht im Schneidersitz", p:{bg:FLOOR, h:[58,47], ex:[[[56,100],[58,58]],[[56,100],[92,94],[72,108]],[[58,62],[70,78],[86,90]]], alt:"Schneidersitz, Oberkörper aufrecht"}},
      {cap:"Ende: rund nach vorn sinken", p:{bg:FLOOR, h:[101,84], ex:[[[56,100],[62,78],[76,69],[91,74]],[[56,100],[92,96],[72,108]],[[88,75],[106,98],[126,107]]], hl:[59,86], alt:"Schneidersitz, Oberkörper sinkt mit rundem Rücken nach vorn, Hände am Boden"}}],
    sitrot:[{cap:"Zum aufgestellten Knie drehen", p:{bg:FLOOR, h:[58,43], ex:[[[60,103],[58,54]],[[60,103],[94,105],[130,106],[132,97]],[[60,103],[84,70],[94,107],[106,107]],[[58,58],[74,78],[90,68]],[[58,58],[44,80],[36,106]]], hl:[58,90], alt:"Sitz am Boden, ein Bein lang, das andere aufgestellt, Oberkörper dreht zum Knie"}}]
  });
})();

/* ---------- 5.16: 19 Übungen (Idee 45) ---------- */
(function(){
  var EDGE3 = '<polyline class="prop" points="8,122 78,122 78,98 152,98" style="fill:none"/><line class="prop" x1="112" y1="98" x2="112" y2="44"/>';
  var SEAT = FLOOR+'<polyline class="prop" points="44,110 44,84 82,84 82,110" style="fill:none"/><line class="prop" x1="44" y1="84" x2="44" y2="48"/>';
  Object.assign(FIG, {
    sqstand:[
      {cap:"Unten: tiefe Hocke, Hände am Fuß", p:{bg:GROUND, h:[101,61], ex:[[[64,93],[91,68]],[[64,93],[98,80],[80,108],[96,108]],[[90,70],[104,88],[96,105]]], alt:"Tiefe Hocke, Hände greifen die Füße"}},
      {cap:"Oben: Knie strecken, Hände bleiben", p:{bg:GROUND, h:[106,91], ex:[[[72,60],[98,82]],[[72,60],[83,84],[80,108],[96,108]],[[97,82],[92,95],[96,105]]], hl:[76,72], alt:"Gesäß oben, Knie fast gestreckt, Hände bleiben an den Füßen, Brust nah an den Oberschenkeln"}}],
    squatrot:[
      {cap:"Start: tiefe Hocke, Hand am Boden", p:{bg:GROUND, h:[100,56], ex:[[[68,93],[90,66]],[[68,93],[98,82],[80,108],[96,108]],[[90,68],[108,86],[112,106]],[[90,68],[88,84],[100,78]]], alt:"Tiefe Hocke, eine Hand am Boden"}},
      {cap:"Ende: Arm zur Decke drehen", p:{bg:GROUND, h:[101,55], ex:[[[68,93],[90,66]],[[68,93],[98,82],[80,108],[96,108]],[[90,68],[108,86],[112,106]],[[90,68],[85,44],[82,20]]], hl:[80,78], alt:"Tiefe Hocke, ein Arm zeigt zur Decke, Oberkörper aufgedreht"}}],
    handcirc:[{cap:"Gewicht im Kreis über die Hände", p:{bg:GROUND+'<ellipse class="prop" cx="102" cy="88" rx="18" ry="7" style="fill:none"/>', h:[113,60], ex:[[[66,70],[102,68]],[[102,68],[102,88],[102,108],[114,108]],[[66,70],[66,108],[36,108]]], hl:[102,104], alt:"Vierfüßlerstand, das Gewicht kreist über den flachen Händen"}}],
    tricep:[{cap:"Ellbogen oben, Hand am Rücken (von vorn)", p:{bg:GROUND, h:[80,22], ex:frontBody().concat([[[96,36],[104,8],[88,33]],[[64,36],[62,10],[101,8]]]), hl:[101,22], alt:"Von vorn: ein Ellbogen zeigt nach oben, die andere Hand zieht ihn sanft nach innen"}}],
    puppy:[{cap:"Hüfte über den Knien, Brust sinkt", p:{bg:FLOOR, h:[99,100], ex:[[[56,70],[88,94]],[[56,70],[56,108],[26,108]],[[88,94],[112,103],[140,107]]], hl:[88,94], alt:"Kniestand, Arme weit nach vorn, Brust sinkt zum Boden"}}],
    revtable:[{cap:"Hände hinten, Brust hoch", p:{bg:FLOOR, h:[58,51], ex:[[[84,102],[64,62]],[[84,102],[106,80],[118,108],[130,108]],[[64,64],[52,86],[44,107]]], hl:[66,68], alt:"Sitz am Boden, Füße aufgestellt, Hände hinter dem Körper, Brust angehoben"}}],
    quadside:[{cap:"Seitlage von oben, Ferse zum Gesäß", p:{bg:'', h:[22,58], ex:[[[34,58],[84,60]],[[84,58],[112,50],[140,50]],[[84,62],[112,72],[86,86]],[[40,60],[60,78],[85,86]]], hl:[98,66], alt:"Seitlage von oben gesehen, oberes Knie gebeugt, die Hand zieht den Fuß zum Gesäß"}}],
    quadprone:[{cap:"Handtuch um den Fuß, Becken unten", p:{bg:FLOOR+'<line class="prop" x1="62" y1="78" x2="100" y2="74"/>', h:[22,98], ex:[[[34,103],[84,104]],[[84,104],[138,107]],[[84,104],[118,106],[102,72]],[[38,102],[46,86],[62,78]]], hl:[102,105], alt:"Bauchlage, ein Knie gebeugt, ein Handtuch zieht die Ferse zum Gesäß"}}],
    happybaby:[{cap:"Knie zu den Achseln, Füße greifen", p:{bg:FLOOR, h:[24,98], ex:[[[34,103],[88,103]],[[88,103],[66,78],[76,46],[64,43]],[[40,101],[56,72],[73,50]]], hl:[86,98], alt:"Rückenlage, Knie Richtung Achseln, Hände an den Füßen"}}],
    kneeopp:[{cap:"Knie schräg zur Gegenschulter", p:{bg:FLOOR, h:[24,99], ex:[[[34,104],[80,104]],[[80,104],[108,106],[138,106]],[[80,104],[62,74],[86,64]],[[40,102],[48,82],[64,74]]], hl:[78,99], alt:"Rückenlage, ein Knie wird schräg zur Gegenschulter gezogen, das andere Bein liegt lang"}}],
    suppbfly:[{cap:"Rückenlage von oben, Knie sinken", p:{bg:'', h:[80,14], ex:[[[80,25],[80,62]],[[66,30],[94,30]],[[72,62],[88,62]],[[72,62],[42,78],[76,104]],[[88,62],[118,78],[84,104]],[[66,30],[56,48],[52,64]],[[94,30],[104,48],[108,64]]], hl:[57,71], alt:"Rückenlage von oben gesehen, Fußsohlen zusammen, Knie nach außen"}}],
    sidelunge:[{cap:"Ein Bein lang, Gesäß hinten", p:{bg:GROUND, h:[56,34], ex:[[[42,48],[70,48]],[[57,44],[62,80]],[[54,80],[72,80]],[[54,80],[34,82],[40,108],[30,108]],[[72,80],[102,94],[130,108],[140,106]],[[42,48],[42,62],[54,68]],[[70,48],[68,62],[54,68]]], hl:[88,88], alt:"Von vorn: seitlicher Ausfallschritt, ein Knie gebeugt, das andere Bein gestreckt"}}],
    hipstand:[{cap:"Schrittstellung, Becken kippen", p:{bg:GROUND, h:[78,17], ex:[[[79,58],[78,28]],[[79,58],[102,76],[100,108],[112,108]],[[79,58],[62,82],[42,100],[48,109]],[[78,30],[88,44],[84,56]]], hl:[75,64], alt:"Schrittstellung, hintere Ferse angehoben, Oberkörper aufrecht"}}],
    calfstep:[{cap:"Ferse unter die Stufe, Knie lang", p:{bg:EDGE3, h:[73,14], ex:[[[71,56],[72,25]],[[71,56],[73,80],[72,104],[88,96]],[[72,28],[88,44],[110,50]]], hl:[73,88], alt:"Fußballen auf der Stufe, Ferse tiefer als die Stufenkante, Knie gestreckt, Hand am Geländer"}}],
    levator:[{cap:"Im Sitzen, Nase Richtung Achsel", p:{bg:SEAT, h:[75,36], ex:[[[62,80],[62,46]],[[62,80],[96,82],[94,108],[106,108]],[[62,48],[70,62],[84,76]]], hl:[63,40], alt:"Sitz auf einem Stuhl, Kopf schräg nach vorn gesenkt"}}],
    scalene:[{cap:"Kopf neigen, Hand am Schlüsselbein", p:{bg:GROUND, h:[69,23], ex:frontBody().concat([[[64,36],[62,58],[86,42]],[[96,36],[100,56],[100,74]]]), hl:[88,31], alt:"Von vorn: Kopf zur Seite geneigt, eine Hand liegt auf dem Schlüsselbein der anderen Seite"}}],
    chinchest:[{cap:"Kinn sinkt zur Brust", p:{bg:GROUND, h:[91,29], ex:[[[80,62],[80,34]],[[80,62],[80,86],[80,108],[92,108]],[[80,36],[80,52],[82,66]]], hl:[80,30], alt:"Aufrechter Stand, der Kopf ist nach vorn gesenkt"}}],
    handback:[{cap:"Handrücken am Boden, Finger zu den Knien", p:{bg:FLOOR, h:[100,54], ex:[[[54,84],[88,64]],[[54,84],[70,108],[38,108]],[[88,66],[94,86],[100,106],[86,108]]], hl:[98,100], alt:"Kniestand, Handrücken am Boden, Finger zeigen zu den Knien"}}],
    palms:[{cap:"Handflächen vor der Brust (von vorn)", p:{bg:GROUND, h:[80,20], ex:frontBody().concat([[[64,36],[50,58],[78,58],[79,44]],[[96,36],[110,58],[82,58],[81,44]]]), hl:[80,60], alt:"Von vorn: Handflächen vor der Brust zusammen, Ellbogen nach außen"}}]
  });
})();

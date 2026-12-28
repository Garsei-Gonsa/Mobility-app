/* data/skillfigs.js – Strichfiguren der Skill-Übungen (ab 5.3). Seitenansicht, Blick nach rechts. Lädt nach data/skills.js (braucht fig-Helfer aus data/figures.js). */

/* ---------- Helfer: Gelenk aus zwei Endpunkten (zwei gleich lange Glieder), Körper aus Punkten ---------- */
function skIk(a, b, l1, l2, dir){
  var dx = b[0]-a[0], dy = b[1]-a[1], d = Math.min(Math.sqrt(dx*dx+dy*dy), l1+l2-0.01);
  var ca = (l1*l1 + d*d - l2*l2) / (2*l1*d), ang = Math.atan2(dy,dx) + dir*Math.acos(Math.max(-1,Math.min(1,ca)));
  return [Math.round((a[0]+Math.cos(ang)*l1)*10)/10, Math.round((a[1]+Math.sin(ang)*l1)*10)/10];
}
function skBody(o){
  var hip = o.hip, nk = o.neck, ux = nk[0]-hip[0], uy = nk[1]-hip[1], ul = Math.sqrt(ux*ux+uy*uy) || 1;
  var p = {p:hip, n:nk, h:o.head || [Math.round((nk[0]+ux/ul*11)*10)/10, Math.round((nk[1]+uy/ul*11)*10)/10], bg:o.bg, alt:o.alt, hl:o.hl, near:[]};
  var L = o.leg || 25, A = o.arm || 16;
  if(o.foot){ p.near.push([hip, skIk(hip,o.foot,L,L,o.kd==null?-1:o.kd), o.foot]); }
  if(o.foot2){ p.leg2 = [hip, skIk(hip,o.foot2,L,L,o.kd2==null?-1:o.kd2), o.foot2]; }
  if(o.hand){ p.arm = [nk, skIk(nk,o.hand,A,A,o.ad==null?1:o.ad), o.hand]; }
  if(o.hand2){ p.arm2 = [nk, skIk(nk,o.hand2,A,A,o.ad2==null?1:o.ad2), o.hand2]; }
  return p;
}
var SKW = '<line class="prop" x1="16" y1="4" x2="16" y2="110"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>';
var SKBOX = function(x,h){ return '<rect class="prop" x="'+x+'" y="'+(110-h)+'" width="30" height="'+h+'" rx="2"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>'; };
var SKPLATE = function(x,y){ return '<circle class="prop" cx="'+x+'" cy="'+y+'" r="7"/>'; };
var SKRING = '<line class="prop" x1="118" y1="4" x2="118" y2="40"/><circle class="prop" cx="118" cy="46" r="6"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>';

/* Handstand: Hände bei x, Neigung lean (Füße seitlich verschoben), Hintergrund bg */
function skHs(x, o){
  o = o || {};
  var hand = [x,110], neck = [x+(o.sh||0),78], hip = [x+(o.hp||0),51], foot = [x+(o.ft||0),5];
  return skBody({hip:hip, neck:neck, hand:hand, hand2:o.hand2||[x-2,110], ad:-1, ad2:-1, foot:foot, foot2:o.foot2||[foot[0]+2,6], kd:1, kd2:1, leg:24, bg:o.bg||GROUND, alt:o.alt, hl:o.hl});
}
/* Stand auf einem Bein bzw. Pistol: Tiefe d von 0 (stehen) bis 1 (ganz unten) */
function skPistol(d, o){
  o = o || {};
  var ankle = [86,110], hip = [86-d*26, 58+d*40], neck = [hip[0]+8+d*14, hip[1]-28+d*6];
  var free = o.free || [hip[0]+48, hip[1]+(d>0.5?-6:22)];
  var hand = o.hand || [neck[0]+30, neck[1]+4];
  return skBody({hip:hip, neck:neck, foot:ankle, kd:-1, foot2:free, kd2:-1, hand:hand, ad:1, leg:27, bg:o.bg||GROUND, alt:o.alt, hl:o.hl});
}

/* ---------- Figuren ---------- */
Object.assign(FIG, {
  sk_wallwalk:[
    {cap:"Start: Füße an der Wand", p:skBody({hip:[70,66], neck:[96,78], hand:[96,110], ad:1, foot:[20,52], kd:1, foot2:[22,54], kd2:1, leg:27, bg:SKW, alt:"Liegestütz, die Füße stehen unten an der Wand"})},
    {cap:"Ende: Bauch zur Wand", p:skHs(32, {ft:-12, hp:-4, bg:SKW, foot2:[20,8], alt:"Handstand, Bauch zur Wand, nur die Zehen berühren die Wand"})}
  ],
  sk_wallhold:[
    {cap:"Gerade Linie, Zehen an der Wand", p:skHs(32, {ft:-12, hp:-4, bg:SKW, foot2:[20,8], alt:"Handstand Brust zur Wand mit gerader Linie"})}
  ],
  sk_cartwheel:[
    {cap:"Kippen: eine Hand löst sich", p:skHs(70, {ft:22, hp:10, sh:2, hand2:[60,92], foot2:[94,8], alt:"Handstand kippt nach vorn, eine Hand löst sich vom Boden"})},
    {cap:"Landen: Füße nacheinander", p:skBody({hip:[84,62], neck:[80,34], hand:[60,10], ad:1, hand2:[100,12], ad2:-1, foot:[100,110], kd:1, foot2:[66,110], kd2:-1, leg:27, bg:GROUND, alt:"Landung im Stand, die Füße kommen nacheinander auf, die Arme sind oben"})}
  ],
  sk_kickup:[
    {cap:"Start: Ausfallschritt, Arme lang", p:skBody({hip:[100,68], neck:[98,40], hand:[94,6], ad:1, hand2:[96,6], foot:[118,110], kd:-1, foot2:[76,110], kd2:1, leg:27, bg:SKW, alt:"Ausfallschritt mit Blick weg von der Wand, die Arme gestreckt über dem Kopf"})},
    {cap:"Ende: Fersen tippen leicht", p:skHs(36, {ft:-16, hp:-5, bg:SKW, foot2:[20,8], alt:"Handstand mit dem Rücken zur Wand, die Fersen berühren die Wand leicht"})}
  ],
  sk_shift:[
    {cap:"Gewicht auf eine Hand", p:skHs(32, {ft:-12, hp:-4, sh:3, bg:SKW, hand2:[30,108], foot2:[20,8], alt:"Handstand Brust zur Wand, das Gewicht liegt mehr auf einer Hand"})}
  ],
  sk_taps:[
    {cap:"Start: Brust zur Wand", p:skHs(32, {ft:-12, hp:-4, bg:SKW, foot2:[20,8], alt:"Handstand Brust zur Wand"})},
    {cap:"Tap: Hand an die Schulter", p:skHs(32, {ft:-12, hp:-4, sh:2, bg:SKW, hand2:[40,80], foot2:[20,8], alt:"Eine Hand tippt an die Schulter, die andere trägt das Gewicht"})}
  ],
  sk_heelpull:[
    {cap:"Start: Fersen an der Wand", p:skHs(40, {ft:-20, hp:-6, bg:SKW, foot2:[20,8], alt:"Handstand mit dem Rücken zur Wand, die Fersen liegen an"})},
    {cap:"Fersen lösen", p:skHs(40, {ft:-10, hp:-3, bg:SKW, foot2:[32,6], hl:[40,106], alt:"Die Fersen lösen sich durch Fingerdruck von der Wand"})}
  ],
  sk_toepull:[
    {cap:"Start: Zehen an der Wand", p:skHs(32, {ft:-12, hp:-4, bg:SKW, foot2:[20,8], alt:"Handstand Brust zur Wand, die Zehen liegen an"})},
    {cap:"Frei: Zehen lösen sich", p:skHs(32, {ft:2, hp:1, bg:SKW, foot2:[35,6], alt:"Die Zehen lösen sich von der Wand, der Körper steht frei über den Händen"})}
  ],
  sk_freehs:[
    {cap:"Frei über den Händen", p:skHs(80, {alt:"Freier Handstand mit gerader Linie"})}
  ],
  sk_hswalk:[
    {cap:"Balance finden", p:skHs(70, {alt:"Freier Handstand vor dem ersten Schritt"})},
    {cap:"Kleiner Schritt", p:skHs(84, {ft:8, hp:4, sh:1, hand2:[74,110], foot2:[95,8], alt:"Handstand Walk, eine Hand setzt einen kleinen Schritt nach vorn"})}
  ],
  sk_walkstop:[
    {cap:"Schritte", p:skHs(60, {ft:8, hp:4, hand2:[50,110], foot2:[71,8], alt:"Handstand Walk mit kleinen Schritten"})},
    {cap:"Anhalten und halten", p:skHs(96, {alt:"Kurzer Stopp im freien Handstand"})}
  ],
  sk_boxpistol:[
    {cap:"Start: Stand auf einem Bein", p:skPistol(0, {bg:SKBOX(30,30), alt:"Stand auf einem Bein vor einer Box, das freie Bein leicht vorn"})},
    {cap:"Ende: auf der Box", p:skBody({hip:[58,78], neck:[74,52], hand:[104,58], ad:1, foot:[86,110], kd:-1, foot2:[110,72], kd2:-1, leg:27, bg:SKBOX(30,30), alt:"Einbeinig auf die Box gesetzt, das freie Bein gestreckt nach vorn"})}
  ],
  sk_negbox:[
    {cap:"Start: oben", p:skPistol(0, {bg:SKBOX(30,24), alt:"Stand auf einem Bein vor einer tiefen Box"})},
    {cap:"5 Sek. runter", p:skBody({hip:[60,84], neck:[78,58], hand:[108,62], ad:1, foot:[86,110], kd:-1, foot2:[112,80], kd2:-1, leg:27, bg:SKBOX(30,24), alt:"Langsam auf einem Bein bis auf die tiefe Box abgesenkt"})}
  ],
  sk_legraise:[
    {cap:"Bein gestreckt anheben", p:skBody({hip:[50,104], neck:[52,74], hand:[62,108], ad:-1, foot:[110,108], kd:1, foot2:[106,92], kd2:1, leg:28, bg:GROUND, hl:[58,98], alt:"Aufrechter Langsitz, ein gestrecktes Bein schwebt über dem Boden"})}
  ],
  sk_pistolassist:[
    {cap:"Mit Halt am Ring", p:skPistol(1, {bg:SKRING, hand:[114,50], alt:"Pistol in voller Tiefe, eine Hand hält leicht einen Ring"})}
  ],
  sk_bottomhold:[
    {cap:"Unten halten", p:skPistol(1, {hl:[86,104], alt:"Ganz unten im Pistol, die Ferse bleibt am Boden"})}
  ],
  sk_pistolcw:[
    {cap:"Start: Scheibe vor der Brust", p:skPistol(0, {hand:[104,66], alt:"Stand auf einem Bein, eine Hantelscheibe vor der Brust"})},
    {cap:"Ende: Arme nach vorn", p:(function(){ var b = skPistol(1, {alt:"Pistol in voller Tiefe, die Scheibe mit gestreckten Armen vorn"}); b.bg = GROUND + SKPLATE(b.arm[2][0]+4, b.arm[2][1]); return b; })()}
  ],
  sk_pistol:[
    {cap:"Start: Arme nach vorn", p:skPistol(0, {alt:"Stand auf einem Bein, Arme nach vorn"})},
    {cap:"Ende: volle Tiefe", p:skPistol(1, {alt:"Freier Pistol in voller Tiefe, das freie Bein in der Luft"})}
  ]
});
FIGNOTE.sk_cartwheel = "Seitenansicht vereinfacht: Beim Ausstieg drehst du die Hüfte zur Seite der gelösten Hand und landest seitlich.";

/* ---------- Figuren für Toes-to-Bar, Bar Muscle-Up, Rope Climb, Overhead Squat und Snatch ---------- */
var SKBAR = function(y){ return '<line class="prop" x1="40" y1="'+y+'" x2="140" y2="'+y+'"/><line class="prop" x1="40" y1="'+y+'" x2="40" y2="'+(y+8)+'"/><line class="prop" x1="140" y1="'+y+'" x2="140" y2="'+(y+8)+'"/>'; };
var SKPB = '<line class="prop" x1="62" y1="60" x2="122" y2="60"/><line class="prop" x1="66" y1="60" x2="66" y2="110"/><line class="prop" x1="118" y1="60" x2="118" y2="110"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>';
var SKROPE = '<path class="prop" d="M92 0 C 93 40, 91 80, 92 112"/>';
var SKROPEG = SKROPE+'<line class="prop" x1="8" y1="110" x2="152" y2="110"/>';
var SKBB = function(x,y){ return '<circle class="prop" cx="'+x+'" cy="'+y+'" r="8"/>'; };
var SKPVC = function(x,y){ return '<circle class="prop" cx="'+x+'" cy="'+y+'" r="2.5"/>'; };
function skHang(o){ o = o || {}; var hx = o.hx||90, hy = o.hy||10;
  return skBody({hip:o.hip||[hx,68], neck:o.neck||[hx,40], hand:[hx,hy], hand2:[hx-2,hy], ad:o.ad==null?1:o.ad, ad2:o.ad==null?1:o.ad, foot:o.foot||[hx,116], foot2:o.foot2||[(o.foot||[hx,116])[0]-2,(o.foot||[hx,116])[1]], kd:o.kd==null?1:o.kd, kd2:o.kd==null?1:o.kd, leg:o.leg||25, bg:(o.bg||SKBAR(hy)), alt:o.alt, hl:o.hl}); }
/* Kniebeuge mit Stange über dem Kopf: d 0 (stehen) bis 1 (ganz unten) */
function skOhs(d, o){ o = o || {};
  var foot = [92,110], hip = [92-d*24, 64+d*30], neck = [hip[0]+4+d*14, hip[1]-26+d*2], hand = o.hand || [neck[0]-7, neck[1]-31];
  var bg = (o.bg || GROUND) + (o.pvc ? SKPVC(hand[0],hand[1]) : SKBB(hand[0],hand[1]));
  return skBody({hip:hip, neck:neck, head:[neck[0]+5, neck[1]-10], foot:foot, foot2:[foot[0]-3,110], kd:-1, kd2:-1, hand:hand, hand2:[hand[0]-1,hand[1]], ad:-1, ad2:-1, leg:24, bg:bg, alt:o.alt, hl:o.hl});
}
/* Stand oder Hang-Position mit Stange auf Höhe der Oberschenkel */
function skHangBar(o){ o = o || {}; var hip = o.hip || [84,58], neck = o.neck || [96,32], hand = o.hand || [93,62];
  return skBody({hip:hip, neck:neck, foot:[90,110], foot2:[87,110], kd:-1, kd2:-1, hand:hand, hand2:[hand[0]-1,hand[1]], ad:1, ad2:1, leg:27, bg:GROUND+(o.pvc?SKPVC(hand[0],hand[1]):SKBB(hand[0],hand[1])), alt:o.alt});
}
Object.assign(FIG, {
  sk_hollow:[{cap:"Hohlkörper, Rücken am Boden", p:skBody({hip:[84,104], neck:[58,98], hand:[30,90], hand2:[32,92], ad:-1, ad2:-1, foot:[132,96], foot2:[132,98], kd:1, kd2:1, leg:25, bg:GROUND, alt:"Rückenlage, Schultern, Arme und Beine leicht angehoben, der untere Rücken bleibt am Boden"})}],
  sk_hollowrock:[
    {cap:"Nach hinten schaukeln", p:skBody({hip:[86,100], neck:[60,104], hand:[32,100], hand2:[34,102], ad:-1, ad2:-1, foot:[132,86], foot2:[132,88], kd:1, kd2:1, leg:25, bg:GROUND, alt:"Hohlkörper, auf den oberen Rücken geschaukelt"})},
    {cap:"Nach vorn schaukeln", p:skBody({hip:[80,104], neck:[56,92], hand:[30,82], hand2:[32,84], ad:-1, ad2:-1, foot:[128,104], foot2:[128,106], kd:1, kd2:1, leg:25, bg:GROUND, alt:"Hohlkörper, aufs Gesäß geschaukelt"})}
  ],
  sk_kipswing:[
    {cap:"Bogen: Brust durch die Arme", p:skHang({neck:[96,40], hip:[86,66], foot:[70,112], alt:"Hang an der Stange im Bogen, Brust vor, Beine hinten"})},
    {cap:"Hohlkörper: Stange nach unten drücken", p:skHang({neck:[82,40], hip:[90,68], foot:[112,110], alt:"Hang an der Stange im Hohlkörper, die Füße zeigen nach vorn"})}
  ],
  sk_barhang:[{cap:"Aktiv hängen", p:skHang({alt:"Gestreckter Hang an der Stange"})}],
  sk_kneeraise:[
    {cap:"Hohlkörper", p:skHang({neck:[84,40], hip:[90,68], foot:[108,112], alt:"Hang im Hohlkörper"})},
    {cap:"Knie zur Brust", p:skHang({neck:[82,40], hip:[86,66], foot:[100,82], kd:-1, alt:"Die Knie sind bis zur Brust gezogen"})}
  ],
  sk_t2b:[
    {cap:"Hohlkörper", p:skHang({neck:[84,40], hip:[90,68], foot:[108,112], alt:"Hang im Hohlkörper"})},
    {cap:"Füße an die Stange", p:skHang({neck:[78,38], hip:[82,62], foot:[100,12], alt:"Beide Füße berühren die Stange zwischen den Händen"})}
  ],
  sk_c2bstrict:[
    {cap:"Gestreckter Hang", p:skHang({alt:"Ruhiger, gestreckter Hang"})},
    {cap:"Brust an der Stange", p:skHang({neck:[96,14], hip:[94,42], foot:[96,90], ad:-1, alt:"Die Brust berührt die Stange, die Ellbogen zeigen nach hinten unten"})}
  ],
  sk_dip:[
    {cap:"Stütz", p:skBody({hip:[90,56], neck:[94,28], hand:[94,60], hand2:[92,60], ad:-1, ad2:-1, foot:[86,100], foot2:[84,100], kd:1, kd2:1, leg:24, bg:SKPB, alt:"Stütz am Barren mit gestreckten Armen"})},
    {cap:"Unten: Schultern unter den Ellbogen", p:skBody({hip:[86,76], neck:[100,52], hand:[94,60], hand2:[92,60], ad:-1, ad2:-1, foot:[80,106], foot2:[78,106], kd:1, kd2:1, leg:22, bg:SKPB, alt:"Tiefe Position, die Schultern sind etwas unter den Ellbogen"})}
  ],
  sk_pullneg:[
    {cap:"Oben starten", p:skHang({neck:[96,14], hip:[94,42], foot:[96,90], ad:-1, alt:"Oben mit der Brust an der Stange"})},
    {cap:"Langsam absenken", p:skHang({neck:[94,28], hip:[93,56], foot:[94,104], ad:-1, alt:"Auf halbem Weg nach unten"})}
  ],
  sk_c2bkip:[
    {cap:"Bogen", p:skHang({neck:[96,40], hip:[86,66], foot:[70,112], alt:"Kip-Schwung im Bogen"})},
    {cap:"Brust an der Stange", p:skHang({neck:[96,14], hip:[90,42], foot:[100,88], ad:-1, alt:"Die Brust berührt die Stange"})}
  ],
  sk_hippull:[
    {cap:"Bogen", p:skHang({neck:[96,40], hip:[86,66], foot:[70,112], alt:"Kip-Schwung im Bogen"})},
    {cap:"Hüfte an der Stange", p:skHang({neck:[118,30], hip:[94,16], foot:[52,24], kd:-1, alt:"Die Hüfte ist an der Stange, der Körper liegt fast waagerecht"})}
  ],
  sk_boxtrans:[
    {cap:"Stange an der Brust", p:skBody({hip:[80,84], neck:[90,56], hand:[94,56], hand2:[92,56], ad:-1, ad2:-1, foot:[64,104], foot2:[62,104], kd:-1, kd2:-1, leg:22, bg:SKBOX(50,6)+'<line class="prop" x1="60" y1="56" x2="140" y2="56"/>', alt:"Füße auf der Box, die Hände an der brusthohen Stange"})},
    {cap:"Über die Stange in den Stütz", p:skBody({hip:[92,62], neck:[96,32], hand:[95,56], hand2:[93,56], ad:-1, ad2:-1, foot:[82,104], foot2:[80,104], kd:1, kd2:1, leg:22, bg:SKBOX(50,6)+'<line class="prop" x1="60" y1="56" x2="140" y2="56"/>', alt:"Stütz über der Stange"})}
  ],
  sk_bmuband:[
    {cap:"Hüfte zur Stange, Band hilft", p:skHang({neck:[118,30], hip:[94,16], foot:[52,24], kd:-1, bg:SKBAR(10)+'<path class="prop" d="M84 10 L 70 40 L 66 28"/>', alt:"Hüfte an der Stange, ein Band unter dem Knie hilft"})},
    {cap:"Stütz auf der Stange", p:skBody({hip:[90,60], neck:[94,30], hand:[94,62], hand2:[92,62], ad:-1, ad2:-1, foot:[84,108], foot2:[82,108], kd:1, kd2:1, leg:25, bg:SKBAR(62), alt:"Stütz auf der Stange mit gestreckten Armen"})}
  ],
  sk_bmuneg:[
    {cap:"Stütz", p:skBody({hip:[90,60], neck:[94,30], hand:[94,62], hand2:[92,62], ad:-1, ad2:-1, foot:[84,108], foot2:[82,108], kd:1, kd2:1, leg:25, bg:SKBAR(62), alt:"Stütz auf der Stange"})},
    {cap:"Brust auf Stangenhöhe", p:skBody({hip:[84,76], neck:[102,58], hand:[94,62], hand2:[92,62], ad:-1, ad2:-1, foot:[78,118], foot2:[76,118], kd:1, kd2:1, leg:25, bg:SKBAR(62), alt:"Langsam abgesenkt, die Brust ist auf Höhe der Stange"})}
  ],
  sk_bmu:[
    {cap:"Hüfte zur Stange", p:skHang({neck:[118,30], hip:[94,16], foot:[52,24], kd:-1, alt:"Die Hüfte ist an der Stange"})},
    {cap:"Stütz auf der Stange", p:skBody({hip:[90,60], neck:[94,30], hand:[94,62], hand2:[92,62], ad:-1, ad2:-1, foot:[84,108], foot2:[82,108], kd:1, kd2:1, leg:25, bg:SKBAR(62), alt:"Stütz auf der Stange mit gestreckten Armen"})}
  ],
  sk_support:[{cap:"Stütz halten", p:skBody({hip:[90,60], neck:[94,30], hand:[94,62], hand2:[92,62], ad:-1, ad2:-1, foot:[84,108], foot2:[82,108], kd:1, kd2:1, leg:25, bg:SKBAR(62), alt:"Stütz auf der Stange, Schultern weg von den Ohren"})}],
  sk_ropeclamp:[
    {cap:"Knie hoch, Seil über den Fuß", p:skBody({hip:[84,62], neck:[86,34], hand:[92,6], hand2:[92,14], ad:-1, ad2:-1, foot:[92,82], kd:-1, foot2:[84,110], kd2:-1, leg:25, bg:SKROPEG, alt:"Stand am Seil, ein Knie ist hoch, das Seil läuft über den Fuß"})},
    {cap:"Festtreten und aufstehen", p:skBody({hip:[86,56], neck:[88,28], hand:[92,4], hand2:[92,12], ad:-1, ad2:-1, foot:[92,96], kd:-1, foot2:[90,98], kd2:-1, leg:22, bg:SKROPEG, alt:"Auf der Beinklemme stehen"})}
  ],
  sk_ropehalf:[
    {cap:"Klemmen", p:skBody({hip:[82,72], neck:[86,44], hand:[92,14], hand2:[92,24], ad:-1, ad2:-1, foot:[92,92], kd:-1, foot2:[90,94], kd2:-1, leg:20, bg:SKROPEG, alt:"Am Seil, die Knie sind hoch, die Füße klemmen"})},
    {cap:"Aufstehen, nachgreifen", p:skBody({hip:[88,52], neck:[90,24], hand:[92,0], hand2:[92,8], ad:-1, ad2:-1, foot:[92,94], kd:-1, foot2:[90,96], kd2:-1, leg:22, bg:SKROPEG, alt:"Auf der Klemme aufgestanden, die Hände greifen höher"})}
  ],
  sk_ropepull:[
    {cap:"Rückenlage, Seil greifen", p:skBody({hip:[62,104], neck:[80,92], hand:[92,70], hand2:[92,76], ad:1, ad2:1, foot:[24,108], foot2:[24,110], kd:1, kd2:1, leg:20, bg:SKROPEG, alt:"Rückenlage unter dem Seil, die Hände greifen das Seil"})},
    {cap:"Hand über Hand bis in den Stand", p:skBody({hip:[60,78], neck:[78,58], hand:[92,30], hand2:[92,40], ad:1, ad2:1, foot:[26,108], foot2:[26,110], kd:1, kd2:1, leg:24, bg:SKROPEG, alt:"Halb aufgerichtet, gestreckter Körper, die Fersen bleiben am Boden"})}
  ],
  sk_rope:[
    {cap:"Klemmen", p:skBody({hip:[82,72], neck:[86,44], hand:[92,14], hand2:[92,24], ad:-1, ad2:-1, foot:[92,92], kd:-1, foot2:[90,94], kd2:-1, leg:20, bg:SKROPE, alt:"Am Seil, die Knie sind hoch, die Füße klemmen"})},
    {cap:"Aufstehen, oben anschlagen", p:skBody({hip:[88,52], neck:[90,24], hand:[92,0], hand2:[92,8], ad:-1, ad2:-1, foot:[92,94], kd:-1, foot2:[90,96], kd2:-1, leg:22, bg:SKROPE, alt:"Aufgestanden, die Hände greifen weit oben"})}
  ],
  sk_ropehang:[{cap:"Am Seil hängen", p:skHang({hx:92, bg:SKROPE, alt:"Gestreckter Hang am Seil, die Hände übereinander"})}],
  sk_lpull:[
    {cap:"Hang im L", p:skHang({neck:[88,40], hip:[88,68], foot:[136,68], kd:-1, alt:"Hang an der Stange, die Beine waagerecht nach vorn"})},
    {cap:"Kinn über der Stange", p:skHang({neck:[92,14], hip:[92,42], foot:[140,42], kd:-1, ad:-1, alt:"Hochgezogen, das Kinn ist über der Stange, die Beine bleiben waagerecht"})}
  ],
  sk_leglesshalf:[
    {cap:"Aus dem Sitzen", p:skBody({hip:[88,104], neck:[88,76], hand:[92,46], hand2:[92,56], ad:-1, ad2:-1, foot:[136,106], foot2:[136,108], kd:1, kd2:1, leg:24, bg:SKROPEG, alt:"Sitz unter dem Seil, die Hände greifen hoch"})},
    {cap:"Nur mit den Armen", p:skBody({hip:[88,62], neck:[90,34], hand:[92,6], hand2:[92,18], ad:-1, ad2:-1, foot:[104,108], foot2:[106,110], kd:1, kd2:1, leg:25, bg:SKROPEG, alt:"Ohne Beine am Seil hochgezogen"})}
  ],
  sk_legless:[
    {cap:"Hand über Hand", p:skBody({hip:[88,64], neck:[90,36], hand:[92,8], hand2:[92,20], ad:-1, ad2:-1, foot:[100,112], foot2:[102,113], kd:1, kd2:1, leg:25, bg:SKROPE, alt:"Ohne Beine am Seil, Hand über Hand"})},
    {cap:"Oben anschlagen", p:skBody({hip:[88,52], neck:[90,24], hand:[92,0], hand2:[92,10], ad:-1, ad2:-1, foot:[100,100], foot2:[102,101], kd:1, kd2:1, leg:25, bg:SKROPE, alt:"Oben am Seil, die Beine hängen locker"})}
  ],
  sk_ohspvc:[
    {cap:"Stab über dem Kopf", p:skOhs(0, {pvc:true, alt:"Stand, Stab im breiten Griff über dem Kopf"})},
    {cap:"Unten: 3 Sek. halten", p:skOhs(1, {pvc:true, alt:"Tiefe Kniebeuge, der Stab bleibt über dem Mittelfuß"})}
  ],
  sk_musclesnatch:[
    {cap:"Hang: Stab an den Oberschenkeln", p:skHangBar({pvc:true, alt:"Stand, Stab im Snatch-Griff an den Oberschenkeln"})},
    {cap:"Über den Kopf, ohne Abtauchen", p:skOhs(0, {pvc:true, alt:"Stab gestreckt über dem Kopf, die Beine bleiben gestreckt"})}
  ],
  sk_snbal:[
    {cap:"Stange im Nacken", p:skBody({hip:[90,58], neck:[92,30], head:[95,19], hand:[80,30], hand2:[79,30], ad:1, ad2:1, foot:[92,110], foot2:[89,110], kd:-1, kd2:-1, leg:27, bg:GROUND+SKBB(80,30), alt:"Stand, die Stange liegt im Nacken"})},
    {cap:"Tief unter die Stange", p:skOhs(1, {alt:"Tief in der Kniebeuge, die Stange gestreckt über dem Kopf"})}
  ],
  sk_ohs:[
    {cap:"Stange über dem Kopf", p:skOhs(0, {alt:"Stand, die Stange im Snatch-Griff über dem Kopf"})},
    {cap:"Unten kurz halten", p:skOhs(1, {alt:"Tiefe Kniebeuge, die Stange bleibt über dem Mittelfuß"})}
  ],
  sk_sgpress:[
    {cap:"Stange im Nacken", p:skBody({hip:[90,58], neck:[92,30], head:[95,19], hand:[80,30], hand2:[79,30], ad:1, ad2:1, foot:[92,110], foot2:[89,110], kd:-1, kd2:-1, leg:27, bg:GROUND+SKBB(80,30), alt:"Stand, die Stange liegt im Nacken"})},
    {cap:"Gerade nach oben drücken", p:skOhs(0, {alt:"Die Stange ist gestreckt über dem Kopf"})}
  ],
  sk_hps:[
    {cap:"Hang: Stange am Oberschenkel", p:skHangBar({alt:"Leicht vorgebeugt, die Stange am Oberschenkel"})},
    {cap:"Fang in der Viertel-Kniebeuge", p:skOhs(0.35, {alt:"Fang mit gestreckten Armen in der Viertel-Kniebeuge"})}
  ],
  sk_hss:[
    {cap:"Hang: Stange am Oberschenkel", p:skHangBar({alt:"Leicht vorgebeugt, die Stange am Oberschenkel"})},
    {cap:"Fang in voller Tiefe", p:skOhs(1, {alt:"Fang in voller Kniebeuge, die Stange gestreckt über dem Kopf"})}
  ],
  sk_snatch:[
    {cap:"Start: Stange am Boden", p:skBody({hip:[70,82], neck:[96,66], hand:[98,96], hand2:[97,96], ad:1, ad2:1, foot:[92,110], foot2:[89,110], kd:-1, kd2:-1, leg:22, bg:GROUND+SKBB(98,99), alt:"Startposition, die Stange am Boden über dem Mittelfuß, Rücken gerade"})},
    {cap:"Fang in voller Tiefe", p:skOhs(1, {alt:"Fang in voller Kniebeuge, die Stange gestreckt über dem Kopf"})}
  ]
});
/* ---------- Ergänzungen 5.5 ---------- */
FIG.sk_kneestrict = [
  {cap:"Ruhig hängen", p:skHang({alt:"Ruhiger, gestreckter Hang an der Stange"})},
  {cap:"Knie zur Brust, ohne Schwung", p:skHang({neck:[88,40], hip:[88,67], foot:[102,84], kd:-1, alt:"Die Knie sind zur Brust gezogen, der Körper pendelt nicht"})}
];
FIG.sk_lsit = [{cap:"Beine halten, Arme gestreckt", p:skBody({hip:[70,72], neck:[68,42], hand:[72,74], hand2:[70,74], ad:-1, ad2:-1, foot:[120,72], foot2:[120,74], kd:1, kd2:1, leg:25, bg:'<rect class="prop" x="56" y="76" width="32" height="34" rx="2"/><line class="prop" x1="8" y1="110" x2="152" y2="110"/>', alt:"Stütz zwischen zwei Boxen, die gestreckten Beine sind waagerecht nach vorn"})}];
FIG.legcomp = [{cap:"Beine gestreckt anheben und halten", p:skBody({hip:[50,103], neck:[56,73], hand:[70,108], ad:-1, foot:[99,93], kd:1, foot2:[99,95], kd2:1, leg:25, bg:GROUND, alt:"Aufrechter Langsitz, die Hände neben den Oberschenkeln, beide gestreckten Beine schweben über dem Boden"})}];

/* ---------- Figuren der Jerk-Leiter und des Überkopf-Checks (ab 5.8) ---------- */
/* Stand mit Stange: d = Tiefe der Beugung 0–1, pos = "rack" (auf den Schultern), "head" (Stirnhöhe) oder "oh" (über Kopf); bar false = ohne Stange */
function skJk(d, pos, o){ o = o || {};
  var foot = o.foot || [92,110], foot2 = o.foot2 || [89,110], hip = o.hip || [90-d*6, 63+d*9], neck = [hip[0]+1+d*2, hip[1]-26];
  var hand = o.hand || (pos==="oh" ? [neck[0]-1, neck[1]-27] : pos==="head" ? [neck[0]+8, neck[1]-13] : [neck[0]+9, neck[1]+1]);
  return skBody({hip:hip, neck:neck, head:pos==="oh" ? [neck[0]+4, neck[1]-10] : [neck[0]-1, neck[1]-11], foot:foot, foot2:foot2, kd:-1, kd2:-1, hand:hand, hand2:[hand[0]-1,hand[1]], ad:pos==="oh"?-1:1, ad2:pos==="oh"?-1:1, arm:pos==="oh"?13.6:16, leg:24, bg:GROUND+(o.bar===false?"":SKBB(hand[0],hand[1])), alt:o.alt});
}
var SKSPLIT = {hip:[84,74], foot:[105,110], foot2:[54,108]}, SKSPLITS = {hip:[86,68], foot:[100,110], foot2:[66,109]};
Object.assign(FIG, {
  sk_erpress:[
    {cap:"Drehen: Hände zur Decke", p:{bg:GROUND, h:[80,22], ex:frontBody().concat([[[64,36],[46,38],[46,20]],[[96,36],[114,38],[114,20]]]), alt:"Von vorn: die Ellbogen sind auf Schulterhöhe, die Unterarme zeigen nach oben"}},
    {cap:"Drücken: 3 Sek. über Kopf", p:{bg:GROUND, h:[80,22], ex:frontBody().concat([[[64,36],[60,19],[62,2]],[[96,36],[100,19],[98,2]]]), alt:"Von vorn: die Arme sind über dem Kopf gestreckt"}}
  ],
  sk_press:[
    {cap:"Start: Stange auf den Schultern", p:skJk(0,"rack",{alt:"Aufrechter Stand, die Stange liegt vorn auf den Schultern"})},
    {cap:"Oben 3 Sek. halten", p:skJk(0,"oh",{alt:"Aufrechter Stand, die Stange mit gestreckten Armen über dem Kopf"})}
  ],
  sk_jdip:[
    {cap:"Start: aufrecht", p:skJk(0,"rack",{alt:"Aufrechter Stand, die Stange liegt vorn auf den Schultern"})},
    {cap:"Dip: 2 Sek. Pause, Fersen unten", p:skJk(0.9,"rack",{alt:"Knie leicht gebeugt, der Oberkörper bleibt senkrecht, die Fersen am Boden"})}
  ],
  sk_pushpress:[
    {cap:"Dip: Fersen unten", p:skJk(0.9,"rack",{alt:"Knie leicht gebeugt, die Stange auf den Schultern"})},
    {cap:"Oben: Knie und Arme gestreckt", p:skJk(0,"oh",{alt:"Aufrechter Stand, die Stange über dem Kopf"})}
  ],
  sk_talljerk:[
    {cap:"Start: Stange auf Stirnhöhe", p:skJk(0,"head",{alt:"Aufrechter Stand, die Stange auf Stirnhöhe"})},
    {cap:"Darunter: Arme gestreckt", p:skJk(0.9,"oh",{alt:"Knie gebeugt, die Arme sind über dem Kopf gestreckt"})}
  ],
  sk_pjerk:[
    {cap:"Dip: Fersen unten", p:skJk(0.9,"rack",{alt:"Knie leicht gebeugt, die Stange auf den Schultern"})},
    {cap:"Landen: Arme sind gestreckt", p:skJk(1,"oh",{alt:"Landung mit gebeugten Knien, die Stange mit gestreckten Armen über dem Kopf"})}
  ],
  sk_splitfoot:[
    {cap:"Start: hüftbreit", p:skJk(0,"rack",{hand:[97,58], bar:false, alt:"Aufrechter Stand, Hände an der Hüfte"})},
    {cap:"Split: Schienbein senkrecht", p:skJk(0.5,"rack",Object.assign({hand:[92,68], bar:false, alt:"Split-Stand, das vordere Schienbein ist senkrecht, das hintere Knie gebeugt"},SKSPLIT))}
  ],
  sk_jbal:[
    {cap:"Start: verkürzter Split", p:skJk(0,"rack",Object.assign({alt:"Kurzer Split-Stand, die Stange auf den Schultern"},SKSPLITS))},
    {cap:"Ende: Schritt vor, Hüfte unter der Stange", p:skJk(0,"oh",Object.assign({alt:"Voller Split-Stand, die Stange über dem Kopf"},SKSPLIT))}
  ],
  sk_sjerk:[
    {cap:"Dip: Fersen unten", p:skJk(0.9,"rack",{alt:"Knie leicht gebeugt, die Stange auf den Schultern"})},
    {cap:"Landen im Split", p:skJk(0,"oh",Object.assign({alt:"Split-Stand, das vordere Schienbein ist senkrecht, die Stange mit gestreckten Armen über dem Kopf"},SKSPLIT))}
  ],
  sk_ohhold:[
    {cap:"5 Sek. ruhig halten", p:skJk(0,"oh",{alt:"Aufrechter Stand, die Stange ruhig über dem Kopf"})}
  ],
  ohchk:[
    {cap:"1. Knie zur Brust, Arme zum Boden", p:skBody({hip:[92,102], neck:[62,104], head:[51,103], hand:[31,98], hand2:[32,100], ad:-1, ad2:-1, foot:[106,68], foot2:[108,70], kd:-1, kd2:-1, leg:24, bg:GROUND, alt:"Rückenlage, die Knie sind zur Brust gezogen, die Arme liegen gestreckt über dem Kopf"})},
    {cap:"2. Beine lang, Rücken bleibt flach", p:skBody({hip:[92,104], neck:[62,104], head:[51,103], hand:[31,104], hand2:[32,106], ad:-1, ad2:-1, foot:[140,106], foot2:[140,108], kd:1, kd2:1, leg:24, bg:GROUND, alt:"Rückenlage mit gestreckten Beinen, die Arme liegen gestreckt über dem Kopf"})}
  ]
});
/* ---------- Ergänzungen 5.14 ---------- */
FIG.sk_passsq = [
  {cap:"Halbe Höhe: Stab nach hinten führen", p:skOhs(0.5, {pvc:true, hand:[62,38], alt:"Halbe Kniebeuge, der Stab ist mit gestreckten Armen leicht hinter dem Kopf"})},
  {cap:"Unten: über dem Mittelfuß anhalten", p:skOhs(1, {pvc:true, alt:"Tiefe Kniebeuge, der Stab ruhig über dem Mittelfuß"})}
];
FIG.sk_midpull = [
  {cap:"Start: Stange am mittleren Oberschenkel", p:skHangBar({hip:[78,62], neck:[98,40], hand:[95,72], alt:"Vorgebeugt, die Stange am mittleren Oberschenkel, Arme gestreckt"})},
  {cap:"Strecken, Arme bleiben lang", p:skHangBar({hip:[91,57], neck:[86,29], hand:[94,60], alt:"Hüfte und Beine gestreckt, die Stange an der Hüfte, Arme gestreckt"})}
];
FIG.sk_tallsn = [
  {cap:"Start: aufrecht, Stange an der Hüfte", p:skHangBar({hip:[90,57], neck:[90,28], hand:[95,59], alt:"Aufrechter Stand, die Stange an der Hüfte"})},
  {cap:"Fang in der Viertel-Kniebeuge", p:skOhs(0.35, {alt:"Fang mit gestreckten Armen in der Viertel-Kniebeuge"})}
];
FIG.sk_sots = [
  {cap:"Unten sitzen, Stab abgesenkt", p:skOhs(1, {pvc:true, hand:[74,64], alt:"Tiefe Kniebeuge, der Stab ist hinter den Kopf abgesenkt"})},
  {cap:"Gerade nach oben drücken", p:skOhs(1, {pvc:true, alt:"Tiefe Kniebeuge, der Stab gestreckt über dem Kopf"})}
];

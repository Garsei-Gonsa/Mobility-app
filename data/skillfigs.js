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

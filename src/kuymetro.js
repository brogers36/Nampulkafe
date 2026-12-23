/* ============================================================
   THE METRO OF ANOTHER TIME, its own (Dec 13). Brandon: "make the metro unique to Kuyfi. Have the player confront
   Ngoymalchefe in the metro and have it be the form at the end credit scene of Kewün."
   Not Game 1's station recoloured: two maps of this game's own.
     kf_metro  the concourse: a hall of lit pillars, a line map whose stations have no names, blank boards, a row of
               turnstiles that tells you «Konlayaymi» until you tell it «Konan», the escalator down
     kf_m1     the platform: two platforms either side of the track pit, a lit footbridge, the tunnel mouth; at the
               far end, where the tunnel starts, Fütra Ngoymalchefe itself
   The form is the one the player saw through the tear in the air at the end of Kewün (src/finale.js there, FIN.ngw):
   hooded, horned, its rags cracked red like a wound that has not closed, floating over the towers of a future Santiago.
   Here it turns, as it turned then, and its eyes open; the fight plays Kewün's own song from that scene (riftDread).
   It is the LAST of the chase (plaza kn1, avenue kn2, market kn3, metro kn4). Beaten, it sinks between the rails, and the
   tower rises out of the metro (kmRaise: an animated cutaway from the platform up through the street to the crown).
   Then the emergency stairs lead up to the street between the glass towers, where the whole tower is seen for the first
   time (kmReveal), and the climb begins.
   Art: tools/kuyfi_extra.py -> src/kuyextra.js (the figure cut from Kewün's strip; the kuku at full size for battle).
   New Mapudungun, unverified: Ngoymayaymi, Ngoymalayan, Konlayaymi, Konan, Konlayan, Koni, Fey ta Ngoymalchefe.
   ============================================================ */
const KXEI={};
if(typeof KXE!=='undefined'){const ld=(u,f)=>{const i=new Image();i.onload=()=>{f(i);knWoundArt()};i.src=u;return i};
  KXEI.kuku=ld(KXE.kuku,()=>{});if(KXE.kukub)KXEI.kukub=KXE.kukub.map(u=>ld(u,()=>{}));KXEI.close=ld(KXE.close,()=>{});KXEI.map=ld(KXE.map,()=>{});KXEI.bat=KXE.bat.map(u=>ld(u,()=>{}))}
function knWoundArt(){if(typeof GEMI==='undefined'||!GEMI.en)return;const ok=i=>i&&i.complete&&i.naturalWidth;if(!KXEI.bat||!KXEI.bat.every(ok)||!ok(KXEI.map))return;
  if(GEMI.en.ng_wound===KXEI.bat[1])return;GEMI.en.ng_wound=KXEI.bat[1];GEMI.idl=GEMI.idl||{};GEMI.idl.ng_wound=[KXEI.bat[0],KXEI.bat[1],KXEI.bat[0]];GEMI.mp.ng_wound=KXEI.map;
  if(typeof ECACHE!=='undefined')for(const k in ECACHE)if(k.indexOf('ng_wound')>=0)delete ECACHE[k]}
setInterval(knWoundArt,1500);
/* ---- the form ---- */
ET.ng_wound={name:'Fütra Ngoymalchefe',hp:280,atk:15,xp:420,gold:[160,160],boss:true,bs:128,spres:1,ngw:1,forget:1};   // it is the forgetting itself: a fog, not a walker
if(typeof KY_HABIT!=='undefined')KY_HABIT.ng_wound={r:'ngoyma',pre:'',es:'Suele hacer olvidar.',en:'It usually makes people forget.'};
if(typeof BEST!=='undefined'&&Array.isArray(BEST))BEST.push(['ng_wound','Fütra Ngoymalchefe, herido: el mismo que se vio por la grieta del aire al final de Kewün, flotando sobre las torres de otro Santiago. Lo que quedaba de él después de la isla. Se juntaba los pedazos de la sombra con las manos.','Fütra Ngoymalchefe, wounded: the same one seen through the tear in the air at the end of Kewün, floating over the towers of another Santiago. What was left of it after the island. It held the pieces of its shadow together with its hands.']);
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};if(!T.ngw)return _ea.apply(this,arguments);e.wk=(e.wk||0)+1;
  if(e.wk%3===0&&e.hp<e.max){const h=Math.min(20,e.max-e.hp);e.hp+=h;fx.push('Fütra Ngoymalchefe se aprieta la herida y junta los pedazos de su sombra (+'+h+').');fxe.push('Fütra Ngoymalchefe presses on its wound and gathers the pieces of its shadow (+'+h+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+h,'#ff6070')});return true}
  if(e.wk%4===2){if((S.sp||0)>0)S.sp--;hitP(e,1.6,{es:' te mira con los ojos rojos, y por un momento olvidas qué ibas a decir',en:' looks at you with its red eyes, and for a moment you forget what you were going to say'});hitsFx.push(()=>{B.shake=8});return true}
  return _ea.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(party,o){if(party&&party.indexOf('ng_wound')>=0)o=Object.assign({},o,{song:SONGS.kfDread?'kfDread':'kfChase'});return _sb.call(this,party,o)}}
/* Kewün's own song for the moment it looked at the player (riftDread), a little faster for a fight */
SONGS.kfDread=mkSong({bpm:132,loop:1,ch:[
  {w:'sawtooth',v:.09,dist:1,soft:1,t:'D2 D2 . D2 D2 . D#2 . | D2 D2 . D2 D2 . C2 . | A#1 A#1 . A#1 A#1 . A1 . | G#1 - - - A1 - - -'},
  {w:'square',v:.045,t:'D4 - - - - - - - | D4 - - - - - - - | D4 - - - - - - - | D#4 - - - D4 - - -'},
  {w:'square',v:.04,t:'A4 - - - - - - - | G#4 - - - - - - - | F4 - - - - - - - | G#4 - - - A4 - - -'},
  {w:'triangle',v:.22,t:'D5 - - - F5 - E5 - | D#5 - - - - - - - | D5 - C5 - A#4 - A4 - | G#4 - - - A4 - - -'},
  {d:1,v:.6,t:'k . . k s . . . | k . . k s . k k | k . . k s . . . | k k s k s s k s'}]});
/* the metro's own music: the street song emptied out, an echo under the city */
{const j=a=>a.join(' | ');
  SONGS.kfMetro=mkSong({bpm:150,loop:1,ch:[
    {w:'sine',v:.16,t:j(['E2 - - - - - - - - - - - - - - -','C2 - - - - - - - - - - - - - - -','A1 - - - - - - - - - - - - - - -','B1 - - - - - - - - - - - - - - -'])},
    {w:'sine',v:.08,t:j(['B4 - - - - - - - G4 - - - - - - -','G4 - - - - - - - E4 - - - - - - -','E4 - - - - - - - C5 - - - - - - -','F#4 - - - - - - - D#4 - - - - - - -'])},
    {w:'square',v:.028,t:j(['E5 . . . B4 . . . G5 . . . . . . .','C5 . . . G4 . . . E5 . . . . . . .','A4 . . . E4 . . . C5 . . . . . . .','B4 . . . F#4 . . . D#5 . . . . . . .'])},
    {w:'triangle',v:.12,t:j(['. . . . . . . . . . . . E6 . . .','. . . . . . . . . . . . . . . .','. . . . . . . . . . . . A5 . . .','. . . . . . . . F#5 . . . . . . .'])},
    {d:1,v:.25,t:'k . . . . . . . s . . . . . . .'}]})}
/* ---- the eyes ---- */
function knEyes(done){const im=KXEI.close;if(!im||!im.naturalWidth){if(done)done();return}
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),W=LW,H=LH,ov=document.createElement('canvas');ov.width=W;ov.height=H;
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;pointer-events:none';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.imageSmoothingEnabled=false;let t=0;try{sfx('boom')}catch(e){}
  (function f(){t++;c.fillStyle='#05030a';c.fillRect(0,0,W,H);const z=1+Math.min(t,90)/260,w=im.naturalWidth*z,h=im.naturalHeight*z;
    if(t<100)c.drawImage(im,Math.round(W/2-w/2),Math.round(H/2-h/2),Math.round(w),Math.round(h));
    if(t>=70&&t<100){for(let k=0;k<7;k++){const y0=Math.floor(Math.random()*H),hh=2+Math.floor(Math.random()*12),dx=Math.floor((Math.random()-.5)*50);const sl=c.getImageData(0,y0,W,Math.min(hh,H-y0));c.putImageData(sl,dx,y0)}
      c.fillStyle='rgba('+(Math.random()<.5?'255,0,80':'0,220,255')+',.14)';c.fillRect(0,0,W,H);if(t===70)try{sfx('zap')}catch(e){}}
    if(t<108)return requestAnimationFrame(f);ov.remove();if(done)done()})()}
/* ---- the maps ---- */
const KM_C=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%", "%________________%__%%___S_%", "%__%__%__%__%____%_________%", "%________________%_________%", "%________________K_________%", "%________________%_________%", "%__%__%__%__%____%_________%", "%________________%___%%____%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%", "%%%%%%%%%%%%__%%%%%%%%%%%%%%"],KM_P=["%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%", "______________________________C%", "%___%_112_%____%_11_%____%_____%", "%______________________________%", "%______________________________%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%%%%%%__%%%%%%%%%%%%%%%%%%%%%%%%", "%______________________________%", "%______________________________%", "%___%_11__%2___%____%_11_%___S_%", "%______________________________%", "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%"];
const kmAdd=(id,d)=>{d.w=d.rows[0].length;d.h=d.rows.length;MAPS[id]=d};
const kmBase={region:'future',era:'future',fog:0,cyber:1,indoor:1,kuku:1,song:'kfMetro',floor:'_',bg:'cave',pal:'metro',dungeon:1,doors:{},signs:{},chests:{},konew:{},holo:[]};
kmAdd('kf_metro',Object.assign({},kmBase,{name:'Metro · ka antü',g:{es:'El metro, en otro tiempo: la estación',en:'The metro, in another time: the station'},rows:KM_C,
  screens:[[19,1],[22,7]],linemap:[2,8,9],
  edges:{down:{to:'kf_calle',x:31,y:7}},stairs:{to:'kf_m1',x:2,y:1},
  konew:{'17,4':{gram:1,sign:1,q:L('Ngoymalchefe','Konlayaymi.','Los torniquetes tienen pantallas en blanco. Cuando te acercas se encienden todas, con una sola frase: «no entrarás». Contéstales: «yo entraré».','The turnstiles have blank screens. As you come near they all light up, with a single phrase: "you will not enter". Answer them: "I will enter".'),
    okMsg:N('Las pantallas se quedan en blanco otra vez, y el torniquete gira solo.','The screens go blank again, and the turnstile turns by itself.'),
    opts:[{m:'Konan',es:'yo entraré',en:'I will enter',ok:1},{m:'Konlayaymi',es:'no entrarás',en:'you will not enter'},{m:'Konlayan',es:'no entraré',en:'I will not enter'},{m:'Koni',es:'entró',en:'it went in'}]}},
  ents:[{id:'kn_m_w1',kind:'npc',look:'walker',x:8,y:4,path:[[3,4],[14,4]],pause:24,talk:()=>say([N('Mira el plano de las líneas. Todas las estaciones están encendidas, y ninguna tiene nombre.','He is looking at the map of the lines. Every station on it is lit, and not one has a name.')])},
    {id:'kn_m_w2',kind:'npc',look:'gatherer',fem:1,x:23,y:5,dir:'left',fixed:1,talk:()=>say([N('«Bajo aquí todos los días», dice en castellano, bajito, «y todos los días se me olvida cómo se llama mi estación.»','"I come down here every day," she says in Spanish, quietly, "and every day I forget what my station is called."')])},
    {id:'kn_busker',kind:'npc',look:'walker',x:5,y:6,dir:'down',fixed:1,bub:['...'],talk:()=>{const F=S.flags;
      if(F.kn_h3)return say([L('Ülkantufe','♪ ...','(canta)','(he sings)'),N('Canta la línea que le quedó, una y otra vez. Dos personas se han parado a escuchar.','He sings the one line he has left, over and over. Two people have stopped to listen.')]);
      say([N('Un hombre con una guitarra sin cuerdas. Mueve los dedos como si tocara. «Yo sabía una canción», dice, «pero se me fue la letra. Me acuerdo de que no se cantaba solo.»','A man with a guitar that has no strings. He moves his fingers as if he were playing. "I used to know a song," he says, "but the words went. I remember it was not sung alone."'),
        N('Tu kuku se le para al lado y tararea, bajito. Te mira a ti.','Your kuku stands beside him and hums, softly. She looks at you.')],()=>kyAsk({m:'ülkantu___!',es:'A él: «¡Cantemos, los dos!» (tú y él)',en:'To him: "Let\'s sing, the two of us!" (you and he)'},[['ülkantuayu','cantemos los dos','let\'s sing, the two of us'],['ülkantunge','canta (tú)','sing (you)'],['ülkantuaiñ','cantemos todos','let\'s all sing']],'ülkantuayu',
          {ülkantunge:['-nge lo manda a él solo, y él dijo que no se cantaba solo: -ayu.','-nge sends him alone, and he said it was not sung alone: -ayu.'],_:['-aiñ son tres o más. Ahora son tú y él: -ayu.','-aiñ is three or more. Right now it is you and he: -ayu.']},
          ()=>{F.kn_h3=1;if(S.hp<maxHP()){S.hp=maxHP();sfx('heal')}persist();say([N('Cantan una línea. Es todo lo que alcanza a volverle, pero le vuelve entera.','You sing one line. It is all that comes back to him, but it comes back whole.'),L('Ülkantufe','Chaltu.','Gracias.','Thank you.')])}))}}]}));
const KM_TRAIN_NO=[N('La escalera de emergencia sube hacia la calle, pero la puerta de arriba está cerrada, y no se abre mientras eso siga ahí, en la boca del túnel.','The emergency stairs go up toward the street, but the door at the top is shut, and it will not open while that thing is still there, at the mouth of the tunnel.')];
kmAdd('kf_m1',Object.assign({},kmBase,{name:'Metro · andén',g:{es:'El metro, en otro tiempo: el andén',en:'The metro, in another time: the platform'},rows:KM_P,
  screens:[[7,1],[18,1],[12,12]],rails:[5,7,1,30],bridge:[6,7],tunnel:1,
  chests:{'30,1':'lawen1'},edges:{left:{to:'kf_metro',x:24,y:2}},
  stairs:{to:'kf_torres',x:18,y:9,req:'ky_raised',reqMsg:KM_TRAIN_NO},
  ents:[{kind:'enemy',x:12,y:3,party:['tromu','kuruf']},{kind:'enemy',x:16,y:9,party:['kuruf','tromu','kuruf']},
    {id:'kn_m_w3',kind:'npc',look:'walker',x:12,y:1,path:[[3,1],[24,1]],pause:30,talk:()=>say([N('Camina por el borde del andén contando los pasos con los labios, sin voz.','He walks along the edge of the platform counting his steps with his lips, with no voice.')])},
    {id:'kn_ng_wound',kind:'enemy',x:27,y:9,party:['ng_wound'],fixed:1,boss:1,req:'kn3',flag:'kn4',
      pre:[N('Al final del andén, donde empieza el túnel, algo flota un palmo sobre los rieles. Una capucha, dos cuernos, una capa hecha jirones, y en el pecho unas grietas rojas, como una herida que no se ha cerrado. Se aprieta la herida con las manos.','At the end of the platform, where the tunnel begins, something floats a hand\'s breadth above the rails. A hood, two horns, a cloak in rags, and across its chest red cracks, like a wound that has not closed. It is pressing on the wound with its hands.'),
        N('Ya lo viste una vez: por una grieta en el aire, sobre la isla, al final de todo. Flotaba sobre estas mismas torres.','You have seen it once before: through a tear in the air over the island, at the end of everything. It was floating over these same towers.'),
        L('Kuku','Fey ta Ngoymalchefe ürke, fey ta chi tati.','Así que ese es Ngoymalchefe. Es ese mismo.','So that is Ngoymalchefe. That is the one.'),
        N('Es el mismo que derrotaste en Ngoyman mapu, el que allá llamaban Fütra Ngoymalchefe. No murió esa vez: retrocedió, herido, y los juramentos lo siguieron alimentando. La herida del pecho es la tuya.','It is the same one you defeated at Ngoyman mapu, the one they called Fütra Ngoymalchefe there. It did not die that time: it drew back, wounded, and the oaths kept feeding it. The wound in its chest is the one you gave it.'),
        {...N('Se da vuelta, despacio, como esa vez. Y abre los ojos.','It turns, slowly, as it did that time. And it opens its eyes.'),fx:()=>knEyes()},
        L('Ngoymalchefe','Ngoymayaymi.','Vas a olvidar.','You will forget.'),
        L(S&&S.name||'','Ngoymalayan!','¡No voy a olvidar!','I will not forget!')],
      post:()=>kmRaise()}]}));
/* the ways in and out */
MAPS.kf_calle.metroGate={x:31,y:6,w:2,to:'kf_metro',tx:12,ty:10,req:'kn2'};   // Dec 18 playtest: not before the avenue's fight
MAPS.kf_feria.metroGate={x:7,y:3,w:2,to:'kf_m1',tx:3,ty:9,req:'kn3'};   // nor before the market's
MAPS.kf_torres.metroGate={x:19,y:6,w:2,to:'kf_m1',tx:28,ty:10};   // back down the emergency stairs
/* ---- how it looks: drawn once per map on the ground, and live over it ---- */
{const _kg=kcGround;kcGround=function(cv,f){const r=_kg.apply(this,arguments);if(!M||!M.indoor)return r;const c=cv.getContext('2d'),w=M.w,h=M.h,at=(x,y)=>x<0||y<0||x>=w||y>=h?'%':M.rows[y][x],q=cv.width===w*T*2?.5:1;   // q: a hairline, half a pixel on the 2x ground (src/kuystgo2x.js)
  /* pillars: a column of light on each */
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(at(x,y)==='%'&&at(x-1,y)!=='%'&&at(x+1,y)!=='%'){const X=x*T,Y=y*T,n=KC_NEON[(x+y)%2];
    c.fillStyle='#0c0e1e';c.fillRect(X+2,Y-6,T-4,T+6);c.fillStyle='rgba('+n.join(',')+',.9)';c.fillRect(X+5,Y-4,2,T+2);c.fillRect(X+9,Y-4,2,T+2);c.fillStyle='rgba('+n.join(',')+',.18)';c.fillRect(X,Y-8,T,T+10);
    if(q<1){c.fillStyle='rgba(255,255,255,.6)';c.fillRect(X+5.5,Y-4,q,T+2);c.fillRect(X+9.5,Y-4,q,T+2);c.fillStyle='rgba('+n.join(',')+',.45)';c.fillRect(X+2,Y-6,q,T+6);c.fillRect(X+T-2.5,Y-6,q,T+6);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(X+2,Y-6,T-4,q)}}
  /* the track pit: dark, two rails, sleepers, a lit footbridge */
  if(M.rails){const [y0,y1,x0,x1]=M.rails,Y0=y0*T,Y1=(y1+1)*T;c.fillStyle='#03030a';c.fillRect(x0*T,Y0,(x1-x0+1)*T,Y1-Y0);
    for(let x=x0*T;x<(x1+1)*T;x+=6){c.fillStyle='#1a1626';c.fillRect(x,Y0+10,4,Y1-Y0-20);if(q<1){c.fillStyle='#2a2438';c.fillRect(x,Y0+10,4,q)}}
    for(const ry of [Y0+14,Y1-14]){c.fillStyle='#46506a';c.fillRect(x0*T,ry,(x1-x0+1)*T,2);if(q<1){c.fillStyle='#9aa6c4';c.fillRect(x0*T,ry,(x1-x0+1)*T,q)}c.fillStyle='rgba(90,240,255,.3)';c.fillRect(x0*T,ry+2,(x1-x0+1)*T,q)}
    c.fillStyle='rgba(255,190,90,.8)';c.fillRect(x0*T,Y0,(x1-x0+1)*T,q);c.fillRect(x0*T,Y1-q,(x1-x0+1)*T,q);
    if(M.bridge){const [b0,b1]=M.bridge;c.fillStyle='#22263c';c.fillRect(b0*T,Y0,(b1-b0+1)*T,Y1-Y0);c.fillStyle='rgba(90,240,255,.85)';c.fillRect(b0*T,Y0,q,Y1-Y0);c.fillRect((b1+1)*T-q,Y0,q,Y1-Y0);
      for(let y=Y0;y<Y1;y+=4*q){c.fillStyle='rgba(90,240,255,.12)';c.fillRect(b0*T+1,y,(b1-b0+1)*T-2,q)}}
    if(M.tunnel){const g=c.createLinearGradient((x1-3)*T,0,(x1+1)*T,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');c.fillStyle=g;c.fillRect((x1-3)*T,Y0,4*T,Y1-Y0)}}
  return r}}
/* after the tower has risen (Dec 15, redrawn): the roof over the tunnel mouth is broken open. From above: a violet beam falls
   through the hole onto the tracks, slabs and rubble lie across the rails and the platform edge, the portal frame is bent,
   and dust rises in the light. (Before: a flat black box with a violet rectangle, at the old grain.) */
function kmShaft(c,cx,cy,y0,y1,x1){const fx=(x1-1)*T+6-cx,Y0=y0*T-cy,H=(y1-y0+1)*T,mx=fx-10,my=Y0+H/2,t=frame/60;
  c.save();
  // the hole's shadow edge and the light pool on the tracks
  let g=c.createRadialGradient(mx,my,4,mx,my,46);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(mx-50,my-50,100,100);
  c.globalCompositeOperation='lighter';
  g=c.createRadialGradient(mx,my+2,2,mx,my+2,34);g.addColorStop(0,'rgba(200,140,255,.55)');g.addColorStop(.55,'rgba(150,90,240,.22)');g.addColorStop(1,'rgba(120,60,220,0)');
  c.fillStyle=g;c.beginPath();c.ellipse(mx,my+2,36,H/2+6,0,0,6.3);c.fill();
  // the beam: from above the top platform edge down onto the pool, a little wavering
  const w=26+Math.sin(t*1.3)*2;g=c.createLinearGradient(0,Y0-28,0,my+10);g.addColorStop(0,'rgba(210,160,255,.0)');g.addColorStop(.25,'rgba(210,160,255,.28)');g.addColorStop(1,'rgba(190,130,255,.12)');
  c.fillStyle=g;c.beginPath();c.moveTo(mx-w*.6,Y0-28);c.lineTo(mx+w*.6,Y0-28);c.lineTo(mx+w,my+12);c.lineTo(mx-w,my+12);c.closePath();c.fill();
  // dust in the light
  for(let k=0;k<14;k++){const u=((t*0.35+k*0.137)%1),px=mx+Math.sin(k*2.3+t*.8)*w*.8,py=my+10-u*(H/2+38);c.fillStyle='rgba(235,215,255,'+(.55*(1-u)).toFixed(2)+')';c.fillRect(px,py,1,1)}
  c.globalCompositeOperation='source-over';
  // the portal frame, bent where the roof came down on it
  c.save();c.translate(fx+3.5,Y0-7);c.rotate(.16);c.fillStyle='#161a24';c.fillRect(-3.5,0,7,H*.55);c.fillStyle='#3c4658';c.fillRect(-3.5,0,2,H*.55);c.restore();
  c.save();c.translate(fx+3.5,Y0+H+5);c.rotate(-.1);c.fillStyle='#161a24';c.fillRect(-3.5,-H*.4,7,H*.4);c.fillStyle='#3c4658';c.fillRect(-3.5,-H*.4,2,H*.4);c.fillStyle='#ff3a3a';c.fillRect(-1.5,-5,3,2);c.restore();
  // slabs and rubble: fixed shapes (the same every frame), lit from the beam's side
  const R=[[-22,-14,9,6,.3],[-6,-18,12,7,-.2],[8,-9,10,8,.5],[-15,4,13,7,-.4],[2,10,8,6,.1],[16,16,7,5,.7],[-28,14,6,4,0],[-2,-2,7,5,.9],[12,-22,6,4,.2],[-30,-6,5,4,.4],[20,0,6,5,-.6],[-10,20,7,5,.3]];
  for(const [dx,dy,rw,rh,a] of R){const x=mx+dx,y=my+dy*(H/48);c.save();c.translate(x,y);c.rotate(a);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(1.5,rh/2+1.2,rw/2+1,2,0,0,6.3);c.fill();
    c.fillStyle='#1a1c26';c.beginPath();c.moveTo(-rw/2,-rh/2+1);c.lineTo(-rw/2+2,-rh/2);c.lineTo(rw/2,-rh/2+1.5);c.lineTo(rw/2-.5,rh/2);c.lineTo(-rw/2+1,rh/2-.5);c.closePath();c.fill();
    c.fillStyle='#4a4e62';c.beginPath();c.moveTo(-rw/2+.8,-rh/2+1.2);c.lineTo(-rw/2+2.2,-rh/2+.8);c.lineTo(rw/2-.8,-rh/2+2);c.lineTo(rw/2-1.5,rh/2-1.6);c.lineTo(-rw/2+1.6,rh/2-1.4);c.closePath();c.fill();
    c.fillStyle='rgba(200,150,255,.35)';c.fillRect(-rw/2+2,-rh/2+1,rw-4,1);   // the edge the beam catches
    if(rw>9){c.strokeStyle='#5a3a6a';c.lineWidth=.6;c.beginPath();c.moveTo(-rw/2+3,0);c.lineTo(-1,1.2);c.lineTo(2,-.5);c.stroke()}   // a bent rebar
    c.restore()}
  for(let k=0;k<18;k++){const x=mx-34+((k*37)%68),y=my-H/2+((k*23)%H);c.fillStyle=k%3?'#2e3242':'#555a70';c.fillRect(x,y,k%2?1.5:1,1)}
  c.restore()}
{const _ko=kcOver;kcOver=function(c){const r=_ko.apply(this,arguments);if(!M||!M.indoor)return r;const cx=CAM.x,cy=CAM.y-VY;
  /* light running along the rails, away from the footbridge */
  if(M.rails){const [y0,y1,x0,x1]=M.rails;c.save();c.globalCompositeOperation='lighter';
    for(let k=0;k<3;k++){const u=((frame*2.2+k*190)%((x1-x0+8)*T))+(x0-4)*T,X=u-cx;if(M.bridge&&u>M.bridge[0]*T-24&&u<(M.bridge[1]+1)*T+24)continue;
      for(const ry of [y0*T+14,(y1+1)*T-14]){const g=c.createLinearGradient(X-40,0,X,0);g.addColorStop(0,'rgba(90,240,255,0)');g.addColorStop(1,'rgba(160,250,255,.9)');c.fillStyle=g;c.fillRect(X-40,ry-cy-1,40,4)}}
    c.restore();
    /* after the tower has risen: where the tunnel mouth was, a shaft broken up through the roof, violet light falling down it */
    if(S.flags.ky_raised)kmShaft(c,cx,cy,y0,y1,x1)}

  /* the line map: a lit line, stations as rings, and where the names should be, nothing */
  if(M.linemap){const [lx0,ly,lw]=M.linemap,X=lx0*T-cx,Y=ly*T-cy+3,fine=typeof HDK!=='undefined'&&HDK===2;if(X>-lw*T&&X<LW){c.fillStyle='rgba(6,6,16,.92)';c.fillRect(X,Y,lw*T,11);c.strokeStyle='rgba(90,240,255,.8)';
    if(fine){c.save();c.lineWidth=.5;c.strokeRect(X+.25,Y+.25,lw*T-.5,10.5);c.strokeStyle='rgba(90,240,255,.3)';c.strokeRect(X+1.25,Y+1.25,lw*T-2.5,8.5);c.restore()}else c.strokeRect(X+.5,Y+.5,lw*T-1,10);
    c.fillStyle='rgba(255,80,200,.95)';c.fillRect(X+6,Y+5,lw*T-12,fine?.5:1);if(fine){c.fillStyle='rgba(255,80,200,.25)';c.fillRect(X+6,Y+4.5,lw*T-12,1.5)}
    for(let k=0;k<9;k++){const sx=X+8+k*((lw*T-16)/8),lit=(frame>>5)%9===k;
      if(fine){if(lit){c.fillStyle='rgba(255,232,144,.35)';c.beginPath();c.arc(sx,Y+5.25,3.5,0,6.3);c.fill()}c.fillStyle='#06060f';c.beginPath();c.arc(sx,Y+5.25,1.6,0,6.3);c.fill();c.strokeStyle=k===4?'#ffe890':'#f4fbff';c.lineWidth=.6;c.beginPath();c.arc(sx,Y+5.25,1.6,0,6.3);c.stroke()}
      else{c.fillStyle=k===4?'#ffe890':'#f4fbff';c.fillRect(Math.round(sx)-1,Y+4,3,3);if(lit){c.fillStyle='rgba(255,232,144,.5)';c.fillRect(Math.round(sx)-3,Y+2,7,7)}}}}}
  return r}}
/* the turnstile wall is the metro's own colour, not the street's */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(M&&M.indoor&&(id==='kf_metro'||id==='kf_m1'))knWoundArt();return r}}

/* ============================================================
   THE TOWER RISES OUT OF THE METRO (Dec 13). Brandon: "have the tower be raised out of the metro. Let's also have an
   animation of the raising. The players have to leave the metro to the surface, where they see the full extent of the
   tower and then begin the climb."
   kmRaise: the last words, then kmRaiseAnim (below), about 16 s, skippable: on the platform it sinks between the rails, the
   floor cracks and the crown breaks up through the track; then the street, where the real giant (Gemini's tw_giant_front,
   in parts) rises out of a dust cloud while the camera pulls back and up over the city; the arms swing down onto Santa
   Lucía and San Cristóbal; the oaths stream off the crown. Then the platform is a ruin with a shaft of violet light, and
   the emergency stairs are open.
   kmReveal: in the street between the glass towers, the whole tower (Gemini's ilu_future_tower), and the climb.
   ============================================================ */
function kmRaise(){const F=S.flags;F.kn4=1;persist();
  say([N('No cae. Las grietas rojas se encienden todas a la vez, y se hunde despacio entre los rieles, como en agua.','It does not fall. The red cracks all flare at once, and it sinks slowly between the rails, as if into water.'),
    L('Ngoymalchefe','Dungulayay.','No hablarán.','They will not speak.'),
    N('La voz que no es suya tiembla. Y el andén entero empieza a temblar con ella.','The voice that is not its own shakes. And the whole platform begins to shake with it.')],()=>
    kmRaiseAnim(()=>{F.ky_raised=1;persist();kyHidePanel&&kyHidePanel();
      say([N('Cuando el polvo baja, el andén ya no tiene techo. Donde estaba la boca del túnel hay un pozo, y por el pozo cae una luz violeta.','When the dust settles, the platform has no roof. Where the mouth of the tunnel was there is a shaft, and violet light falls down it.'),
        N('Y mientras subía, se iba vaciando. De cada anillo salía una luz, un «no hablarán» dicho alguna vez en una casa, y la niebla se lo llevaba volando hacia otro año.','And as it rose, it emptied. Out of each ring came a light, a "they will not speak" said once in some house, and the fog carried it off toward another year.'),
        L('Kuku','Rangiñ mew müley Kallfüray. Wenu mew.','Kallfüray está en el centro. Arriba.','Kallfüray is at the centre. Up there.'),
        N('Al fondo del andén, la puerta de la escalera de emergencia se abrió sola con el temblor. Sube hacia la calle.','At the end of the platform, the door of the emergency stairs has sprung open in the quake. It leads up to the street.')])}))}
function kmReveal(){const F=S.flags;if(F.kx_reveal)return;const fr=(F.kn_h1?1:0)+(F.kn_h2?1:0)+(F.kn_h3?1:0);
  say([{...N('Salen a la calle, entre dos torres de vidrio, y la ven entera por primera vez.','You come out into the street, between two glass towers, and you see it whole for the first time.'),fx:()=>kzPan('ilu_future_tower')},
    N('Sube desde el agujero del metro, anillo sobre anillo, más alta que todas las torres de la ciudad. Los brazos caen sobre los cerros. Más arriba, alrededor de la cabeza, giran las esferas. Y sobre las nubes, la corona, con una luz violeta en el centro.','It rises from the hole of the metro, ring on ring, taller than every tower in the city. Its arms come down on the hills. Higher up, around the head, the spheres turn. And above the clouds, the crown, with a violet light at its centre.')]
    .concat(fr?[N(fr>=2?'Detrás de ustedes, por la escalera, sube gente: los que liberaste, y otros que los siguieron. No dicen nada. Se quedan.':'Detrás de ustedes, por la escalera, sube gente que los siguió. No dicen nada. Se quedan.',fr>=2?'Behind you, up the stairs, people come: the ones you freed, and others who followed them. They say nothing. They stay.':'Behind you, up the stairs, come people who followed you. They say nothing. They stay.')]:[])
    .concat([N('«Lo que queda atrás es piedra sin juramento. La piedra se rompe. Tú la rompes, y yo canto. Y cuando lleguemos arriba, hablo yo.»','"What is left behind is stone with no oath in it. Stone breaks. You break it, and I sing. And when we reach the top, I am the one who speaks."')]),
    ()=>kyAsk({m:'püra___!',es:'«¡Subamos, los dos!» (tu kuku y tú)',en:'"Let\'s climb, the two of us!" (your kuku and you)'},[['pürayayu','subamos los dos','let\'s climb, the two of us'],['pürayaiñ','subamos todos','let\'s all climb'],['pürange','sube (tú)','climb (you)']],'pürayayu',
      {pürayaiñ:['-aiñ son tres o más. Son tu kuku y tú: -ayu.','-aiñ is three or more. It is your kuku and you: -ayu.'],_:['-nge la manda a ella sola. Suben juntos: -ayu.','-nge sends her alone. You climb together: -ayu.']},
      ()=>{F.kx_reveal=1;persist();kyHidePanel();say([L(S.name,'Pürayayu!','¡Subamos, los dos!','Let\'s climb, the two of us!')],()=>loadMap('kx1',10,38,true))}))}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(id==='kf_torres'&&F&&F.ky_raised&&!F.kx_reveal)setTimeout(()=>{if(CUR==='kf_torres'&&!active)kmReveal()},600);return r}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;MSET.kmrev=s=>{s.flags.kx_reveal=1};
  for(const c of MCHK)if(/^Kuyfi · Final [45]/.test(c.m)&&c.set&&c.set.includes('kyraised')&&!/superficie/.test(c.m)&&!c.set.includes('kmrev'))c.set=c.set.concat(['kmrev'])},0);
/* ---- the animation ---- */
/* ---- the rising ----
   The real giant (Gemini's tw_giant_front, cut into body, arms and spheres by tools/kuyfi_rise.py -> src/kuyrise.js)
   comes up through the city, drawn at four times the game's resolution in true perspective: buildings, street lights,
   the two hills and the Andes all sit at their own depth, so as the camera pulls back and up from the street the city
   moves past it the way a real one would. Under the street first: Ngoymalchefe sinks into the track and the crown breaks
   the floor (Gemini's ilu_rise_01/02 are used for this part if they are ever drawn; otherwise it is drawn here). */
const KRI={},KRC={};
if(typeof KRISE!=='undefined')for(const k of ['body','armL','armR','s_moon','s_sun','s_violet']){const i=new Image();i.src=KRISE[k].u;KRI[k]=i}
function kmRaiseAnim(done){
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),Q=4,W=LW*Q,H=LH*Q,ov=document.createElement('canvas');ov.width=W;ov.height=H;ov.id='kfov';
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;z-index:9000;touch-action:none;background:#000';
  document.body.appendChild(ov);const c=ov.getContext('2d');const en=S.gloss==='en';
  const sk=document.createElement('button');sk.textContent=en?'Skip ▶':'Saltar ▶';sk.style.cssText='position:fixed;right:'+(innerWidth-rc.right+8)+'px;top:'+(rc.top+8)+'px;z-index:9001;font:12px monospace;background:#1a1430;color:#f3ead2;border:1px solid #6a5a9a;padding:3px 8px';
  document.body.appendChild(sk);
  let fin=false;const end=()=>{if(fin)return;fin=true;ov.remove();sk.remove();try{playSong(mapSong())}catch(e){}if(done)done()};sk.onclick=end;
  const hh=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
  const cl=(v,a,b)=>v<a?a:v>b?b:v,ease=k=>{k=cl(k,0,1);return k*k*(3-2*k)},eout=k=>1-Math.pow(1-cl(k,0,1),3),lerp=(a,b,k)=>a+(b-a)*k;
  const mk=(w,h)=>{const e=document.createElement('canvas');e.width=Math.max(1,Math.round(w));e.height=Math.max(1,Math.round(h));return e};
  const ok=i=>i&&i.complete&&i.naturalWidth;
  const pan=k=>typeof kyCImg==='function'?kyCImg(k):null;   // Dec 15: the hero's own version when there is one
  const UG=170,EX=780,TZ=3000,SS=.687,f=2.6*H;   // frames under the street, frames above; the giant's depth; world units per source pixel; focal length
  /* ---------- things drawn once (kept between showings) ---------- */
  const spr=(r,stops)=>{const e=mk(r*2,r*2),g=e.getContext('2d'),gr=g.createRadialGradient(r,r,0,r,r,r);for(const [o,col] of stops)gr.addColorStop(o,col);g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);return e};
  if(!KRC.dust){
    KRC.dust=(()=>{const e=mk(160,160),g=e.getContext('2d');for(let i=0;i<14;i++){const x=80+(hh(i,1)-.5)*70,y=80+(hh(i,2)-.5)*60,r=28+hh(i,3)*30,gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,'rgba(66,56,86,.2)');gr.addColorStop(1,'rgba(66,56,86,0)');g.fillStyle=gr;g.fillRect(0,0,160,160)}return e})();
    KRC.dustT=(()=>{const e=mk(160,160),g=e.getContext('2d');for(let i=0;i<10;i++){const x=80+(hh(i,1)-.5)*50,y=80+(hh(i,2)-.5)*40,r=22+hh(i,3)*20,gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,'rgba(168,146,116,.3)');gr.addColorStop(1,'rgba(168,146,116,0)');g.fillStyle=gr;g.fillRect(0,0,160,160)}return e})();   // painted-dust brown, for the painted backdrop
    KRC.glowV=spr(64,[[0,'rgba(220,170,255,.9)'],[.35,'rgba(150,80,255,.35)'],[1,'rgba(120,60,255,0)']]);
    KRC.glowW=spr(16,[[0,'rgba(255,250,255,1)'],[.4,'rgba(230,200,255,.6)'],[1,'rgba(200,150,255,0)']]);
    KRC.glowA=spr(8,[[0,'rgba(255,214,150,1)'],[1,'rgba(255,180,90,0)']]);
    KRC.rocks=[0,1,2,3].map(s=>{const e=mk(32,32),g=e.getContext('2d');g.beginPath();for(let i=0;i<7;i++){const a=i/7*6.283,r=9+hh(s,i)*6;g.lineTo(16+Math.cos(a)*r,16+Math.sin(a)*r)}g.closePath();
      g.fillStyle='#2c2a36';g.fill();g.strokeStyle='#5a5668';g.lineWidth=2;g.stroke();g.fillStyle='rgba(170,110,255,.5)';g.fillRect(12,14,6,2);return e});
    /* the Andes: a ridge by midpoint displacement, snow above a line */
    KRC.mtn=(()=>{const MW=2400,MH=260,e=mk(MW,MH),g=e.getContext('2d');let p=[];for(let i=0;i<14;i++)p.push(hh(i,3)*260);for(let lv=0;lv<6;lv++){const q=[];for(let i=0;i<p.length-1;i++){q.push(p[i]);q.push((p[i]+p[i+1])/2+(hh(lv*977+i,7)-.5)*150/Math.pow(1.8,lv))}q.push(p[p.length-1]);p=q}
      let lo=1e9,hi=-1e9;for(const v of p){lo=Math.min(lo,v);hi=Math.max(hi,v)}
      const ht=x=>{const i=x/MW*(p.length-1),a=Math.floor(i),v=p[Math.min(a,p.length-1)]*(1-(i-a))+p[Math.min(a+1,p.length-1)]*(i-a);return 30+200*Math.pow((v-lo)/(hi-lo),1.4)};
      g.beginPath();g.moveTo(0,MH);for(let x=0;x<=MW;x+=2)g.lineTo(x,MH-ht(x));g.lineTo(MW,MH);g.closePath();   // one body for the whole range, so no seams between columns
      let rg=g.createLinearGradient(0,MH-230,0,MH);rg.addColorStop(0,'#2c2f4c');rg.addColorStop(.45,'#1b1d32');rg.addColorStop(1,'#111222');g.fillStyle=rg;g.fill();
      g.save();g.clip();for(let x=0;x<MW;x++){const hx=ht(x),sn=hx-178;if(sn<=0)continue;const top=MH-hx,sg=g.createLinearGradient(0,top,0,top+sn+4);sg.addColorStop(0,'rgba(196,200,228,.7)');sg.addColorStop(1,'rgba(150,156,196,0)');g.fillStyle=sg;g.fillRect(x,top,1,sn+4)}g.restore();
      const gr=g.createLinearGradient(0,MH-110,0,MH);gr.addColorStop(0,'rgba(50,34,70,0)');gr.addColorStop(1,'rgba(50,34,70,.9)');g.fillStyle=gr;g.fillRect(0,MH-110,MW,110);return e})();
    KRC.cloud=[0,1,2].map(s=>{const e=mk(400,120),g=e.getContext('2d');for(let i=0;i<22;i++){const x=40+hh(s*50+i,1)*320,y=50+(hh(s*50+i,2)-.5)*40,r=20+hh(s*50+i,3)*34,gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,'rgba(70,52,96,.5)');gr.addColorStop(1,'rgba(70,52,96,0)');g.fillStyle=gr;g.fillRect(0,0,400,120)}return e});
  }
  /* the hands come to rest on the two hills: find where each fingertip ends up, and put a hill under it */
  const AF=.62,AUP=1.12,P=typeof KRISE!=='undefined'?KRISE:null;
  const tipAt=(sg,ang)=>{const pv=sg<0?P.pivL:P.pivR,tip=sg<0?[320,1630]:[1728,1630],vx=tip[0]-pv[0],vy=tip[1]-pv[1],a=sg<0?ang:-ang;
    return [pv[0]+vx*Math.cos(a)-vy*Math.sin(a),pv[1]+vx*Math.sin(a)+vy*Math.cos(a)]};
  const HILL=[-1,1].map(sg=>{const t=P?tipAt(sg,AF):[1024+sg*1080,1420],x=(t[0]-1024)*SS,top=Math.min(-60,(t[1]-1560)*SS-60);return {x,top,hw:sg<0?330:420,sg}});
  if(!KRC.hills){KRC.hills=HILL.map(hl=>{const hw=hl.hw,hp=-hl.top,e=mk(hw*2+40,hp+30),g=e.getContext('2d'),bx=20,by=hp+20;
    g.beginPath();g.moveTo(bx,by);g.bezierCurveTo(bx+hw*.45,by-hp*.15,bx+hw*.6,by-hp*1.02,bx+hw,by-hp);g.bezierCurveTo(bx+hw*1.4,by-hp*1.0,bx+hw*1.55,by-hp*.2,bx+hw*2,by);g.closePath();g.save();g.clip();
    const gr=g.createLinearGradient(0,by-hp,0,by);gr.addColorStop(0,'#1a2a22');gr.addColorStop(1,'#080d0b');g.fillStyle=gr;g.fillRect(0,0,e.width,e.height);
    for(let i=0;i<700;i++){const x=hh(i,hl.sg+5)*e.width,y=by-hh(i,hl.sg+9)*hp*1.05,r=3+hh(i,hl.sg+13)*6;g.fillStyle=i%3?'rgba(14,30,22,.9)':'rgba(40,66,52,.7)';g.beginPath();g.arc(x,y,r,0,6.3);g.fill()}
    for(let i=0;i<16;i++){const k=i/16,x=bx+hw*(.35+k*1.3),y=by-hp*(.15+.6*Math.sin(k*3.1))*(.6+hh(i,4)*.3);g.fillStyle='rgba(255,200,120,.95)';g.fillRect(x,y,2,2)}
    if(hl.sg>0){g.fillStyle='#e8e6f0';g.fillRect(bx+hw*1.25,by-hp*.99-8,3,8)}   // San Cristóbal's statue, a white mark
    g.restore();return e})}
  /* the city: buildings at real depths, a clear avenue where the camera travels, a crater where the giant comes up */
  if(!KRC.city){const B=[],NE=['#3ff0ff','#ff4ac8','#ffb43c','#9a7bff'];
    for(let i=0;i<2400&&B.length<720;i++){const z=-1400+hh(i,1)*11400,x=(hh(i,2)*2-1)*(380+(z+1800)*.27)-30,w=26+hh(i,3)*74;let h=22+Math.pow(hh(i,4),2.3)*(Math.abs(x)<2000&&z>1500&&z<6000?260:170);
      if(Math.abs(x)<1600&&z>1900&&z<5200&&hh(i,5)<.2)h=300+hh(i,6)*190;   // the glass towers of the centre
      const mx=x+w/2;if(Math.abs(mx)<460+w/2&&Math.abs(z-TZ)<320)continue;
      if((z<2800&&Math.abs(mx-10)<300+w/2)||(z<1900&&Math.abs(mx)<520+w)){if(z>1400)continue;   // the camera's path: only roofs low enough to fly over
        const ap=cl((TZ-z-1100)/3700-.08,0,1);h=Math.min(h,.6*(5+325*ap));if(h<12)continue}
      if(z<-300&&h>280)h=120+hh(i,15)*120;
      let bad=0;for(const hl of HILL){if(Math.abs(mx-hl.x)<hl.hw+30+w/2&&Math.abs(z-TZ)<260)bad=1;if(z<TZ&&z>-1700){const fz=(TZ+1800)/(z+1800),xp=-50+(mx+50)*fz,yp=-330+(-h+330)*fz;if(Math.abs(xp-hl.x)<hl.hw*.95+w&&yp<10)bad=1}}if(bad)continue;
      const tw=Math.max(4,Math.round(w/2)),th=Math.max(6,Math.round(h/2)),e=mk(tw,th),g=e.getContext('2d'),base=10+Math.round(hh(i,7)*8);
      g.fillStyle='rgb('+base+','+(base+2)+','+(base+16)+')';g.fillRect(0,0,tw,th);g.fillStyle='rgba(120,130,190,.12)';g.fillRect(tw-Math.max(1,tw*.18),0,Math.max(1,tw*.18),th);
      const lit=.25+hh(i,8)*.45,glass=h>280;
      for(let y=3;y<th-2;y+=glass?3:5)for(let x2=2;x2<tw-2;x2+=glass?3:4){const q=hh(i*131+x2,y);if(q>lit)continue;g.fillStyle=q<lit*.15?'#bfe8ff':q<lit*.5?'#ffd9a0':'rgba(255,226,180,.55)';g.fillRect(x2,y,glass?2:2,2)}
      if(hh(i,9)<.3&&tw>8){const nc=NE[Math.floor(hh(i,10)*4)],py=Math.round(th*(.15+hh(i,11)*.6)),pw=Math.round(tw*(.5+hh(i,12)*.35)),ph=Math.max(3,Math.round(th*.06));g.fillStyle=nc;g.globalAlpha=.85;g.fillRect(Math.round((tw-pw)/2),py,pw,ph);g.globalAlpha=1}
      g.fillStyle='rgba(180,190,230,.35)';g.fillRect(0,0,tw,1);
      B.push({x,z,w,h,e,off:hh(i,13)<.35,ant:h>250&&hh(i,14)<.6,d:Math.hypot(mx,z-TZ)})}
    B.sort((a,b)=>b.z-a.z);KRC.city=B;
    const L=[];for(let ax=-6000;ax<=6000;ax+=230)for(let z=520;z<11000;z+=130){const x=ax+(hh(ax,z)-.5)*30;if(Math.hypot(x,z-TZ)<420)continue;L.push([x,z,hh(ax,z+1)])}
    for(let z=600;z<11000;z+=380)for(let x=-6000;x<6000;x+=110){if(Math.hypot(x,z-TZ)<420)continue;L.push([x,z,hh(x,z+2)])}KRC.lamps=L}
  const city=KRC.city,lamps=KRC.lamps;
  /* under the street (drawn once per screen size) */
  const VX=W/2,VY=H*.4,PW=W*.1,PH=H*.08,BT=VY+PH*.8,pL0=VX-PW*.55,pR0=VX+PW*.55,pL1=W*.28,pR1=W*.72;
  if(!KRC.ug||KRC.ug.width!==W){const e=mk(W,H),g=e.getContext('2d'),L=VX-PW,Rt=VX+PW,T=VY-PH;
    const poly=(pts,fs)=>{g.fillStyle=fs;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))g.lineTo(p[0],p[1]);g.closePath();g.fill()};
    g.fillStyle='#050409';g.fillRect(0,0,W,H);
    let gr=g.createLinearGradient(0,0,0,T);gr.addColorStop(0,'#1a1824');gr.addColorStop(1,'#0b0a12');poly([[0,0],[W,0],[Rt,T],[L,T]],gr);
    gr=g.createLinearGradient(0,0,L,0);gr.addColorStop(0,'#211f2c');gr.addColorStop(1,'#0c0b12');poly([[0,0],[L,T],[L,BT],[0,H*.72]],gr);
    gr=g.createLinearGradient(W,0,Rt,0);gr.addColorStop(0,'#211f2c');gr.addColorStop(1,'#0c0b12');poly([[W,0],[Rt,T],[Rt,BT],[W,H*.72]],gr);
    gr=g.createLinearGradient(0,BT,0,H);gr.addColorStop(0,'#121017');gr.addColorStop(1,'#2c2934');poly([[0,H*.72],[L,BT],[Rt,BT],[W,H*.72],[W,H],[0,H]],gr);
    for(let i=1;i<9;i++){const k=i/9;g.strokeStyle='rgba(60,56,74,.5)';g.lineWidth=1;g.beginPath();g.moveTo(0,H*.72*k);g.lineTo(L,T+(BT-T)*k);g.moveTo(W,H*.72*k);g.lineTo(Rt,T+(BT-T)*k);g.stroke()}
    poly([[pL0,BT],[pR0,BT],[pR1,H],[pL1,H]],'#08070b');
    for(let i=0;i<46;i++){const k=Math.pow(i/46,2.1),y=BT+(H-BT)*k,x0=lerp(pL0,pL1,k),x1=lerp(pR0,pR1,k);g.fillStyle='#17151c';g.fillRect(x0+(x1-x0)*.08,y,(x1-x0)*.84,Math.max(1,k*16))}
    for(const r of [.3,.7]){const a=lerp(pL0,pR0,r),b=lerp(pL1,pR1,r);poly([[a-1,BT],[a+1,BT],[b+7,H],[b-7,H]],'#5a5868')}
    g.strokeStyle='rgba(235,196,70,.85)';for(const [a,b] of [[pL0-6,pL1-28],[pR0+6,pR1+28]]){g.lineWidth=1;g.beginPath();g.moveTo(a,BT);g.lineTo(b,H);g.stroke();g.lineWidth=10;g.globalAlpha=.25;g.stroke();g.globalAlpha=1}
    poly([[L,T],[Rt,T],[Rt,BT],[L,BT]],'#020203');
    for(const s of [-1,1]){g.strokeStyle='rgba(90,240,255,.25)';g.lineWidth=18;g.beginPath();g.moveTo(VX+s*W*.32,0);g.lineTo(VX+s*PW*.55,T);g.stroke();g.strokeStyle='rgba(200,250,255,.95)';g.lineWidth=3;g.stroke()}
    for(let i=0;i<3;i++){const k0=.15+i*.24,k1=k0+.14,yT=k=>lerp(H*.72*.35,T+(BT-T)*.35,k),hT=k=>lerp(H*.16,(BT-T)*.18,k);   // blank screens on both walls
      poly([[lerp(W,Rt,k0),yT(k0)],[lerp(W,Rt,k1),yT(k1)],[lerp(W,Rt,k1),yT(k1)+hT(k1)],[lerp(W,Rt,k0),yT(k0)+hT(k0)]],'rgba(255,178,70,.75)');
      poly([[lerp(0,L,k0),yT(k0)],[lerp(0,L,k1),yT(k1)],[lerp(0,L,k1),yT(k1)+hT(k1)],[lerp(0,L,k0),yT(k0)+hT(k0)]],'rgba(80,220,255,.6)')}
    KRC.ug=e;
    KRC.cracks=[];for(let i=0;i<14;i++){const sd=i%2?1:-1,k=.15+hh(i,40)*.8,x=lerp(sd<0?pL0:pR0,sd<0?pL1:pR1,k)+sd*4,y=BT+(H-BT)*Math.pow(k,1.2),pts=[[x,y]];let px=x,py=y;
      for(let j=0;j<9;j++){px+=sd*(14+hh(i,j+50)*40)*(.4+k);py+=(hh(i,j+70)-.45)*30*(.4+k);pts.push([px,py])}KRC.cracks.push(pts)}
    const vg=mk(W,H),vgc=vg.getContext('2d'),vgr=vgc.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.85);vgr.addColorStop(0,'rgba(0,0,0,0)');vgr.addColorStop(1,'rgba(0,0,0,.55)');vgc.fillStyle=vgr;vgc.fillRect(0,0,W,H);KRC.vig=vg}
  const tc=mk(W,H),tg=tc.getContext('2d');   // the giant is drawn here first, then lit for the night and laid onto the scene
  const hero=ctCharSprite(heroLook(),'up',0),kuku=ctCharSprite('kuku','up',0);
  const ugA=pan('ilu_rise_01'),ugB=pan('ilu_rise_02');
  const stars=[];for(let i=0;i<220;i++)stars.push([hh(i,80)*W,hh(i,81)*H*.75,.2+hh(i,82)*.7,hh(i,83)>.92?2:1]);
  const rain=[];for(let i=0;i<150;i++)rain.push([hh(i,90)*W,hh(i,91)*H]);
  const dust=[],rocks=[],oaths=[],fall=[];
  try{playSong('kfDread');sfx('charge')}catch(e){}
  /* the shots: Gemini's keyframes where they exist (art/kuyfi/ilu_rise_0N), the live giant in between.
     01-02 under the street, 03-04 the street and the glass towers, then live from the pull-back (the hands land on the hills), then 06 above the clouds.
     05 (the arms on the hills) is not used: it shows the two watching from a lookout, but they are still on the platform. */
  const PIC={};for(const q of ['01','02','03','04','05','06','plate']){const im=pan('ilu_rise_'+q);if(im)PIC[q]=im}
  const FH=Math.min(H,W*9/16),FW=FH*16/9,FX=(W-FW)/2,FY=(H-FH)/2;
  const SEG=[];
  if(PIC['01']||PIC['02']){if(PIC['01'])SEG.push({pic:'01',d:130,mv:'push',fx:.72,fy:.42});if(PIC['02'])SEG.push({pic:'02',d:125,mv:'shake',fx:.62,fy:.35,boom:1})}else SEG.push({ug:1,d:UG});
  const early=!!(PIC['03']||PIC['04']);
  if(PIC['03'])SEG.push({pic:'03',d:135,mv:'up',boom:1,sh:3});
  if(PIC['04'])SEG.push({pic:'04',d:135,mv:'up',z:1.3,sh:5,deb:1,boom:1});
  {const L0=early?300:0,L1=PIC['05']?560:PIC['06']?700:EX;SEG.push({live:1,from:L0,d:L1-L0,last:!PIC['05']&&!PIC['06']})}
  if(PIC['05'])SEG.push({pic:'05',d:170,mv:'hit',boom:1});   // the hands land: the painted moment, the two of them painted out
  if(PIC['06'])SEG.push({pic:'06',d:240,mv:'up',z:1.16,fin:1});
  let TOT=0;for(const q of SEG){q.t0=TOT;TOT+=q.d}
  const t0=performance.now();let last=-1;
  (function frame(){if(fin)return;const T=(performance.now()-t0)/16.667;const step=Math.floor(T)!==last;last=Math.floor(T);
    c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
    let i=0;while(i<SEG.length-1&&T>=SEG[i].t0+SEG[i].d)i++;const sg=SEG[i],lt=T-sg.t0,nx=SEG[i+1],XF=sg.live?40:18;
    drawSeg(sg,lt,1,step);
    if(nx&&nx.pic&&lt>sg.d-XF)drawSeg(nx,0,(lt-(sg.d-XF))/XF,false);                 // each picture dissolves into the next
    if(nx&&nx.live&&!sg.live&&lt>sg.d-20){c.fillStyle='rgba(248,242,255,'+cl((lt-(sg.d-20))/20,0,1)+')';c.fillRect(0,0,W,H)}   // into the live part through white
    if(T>=TOT)return end();requestAnimationFrame(frame)})();
  /* Gemini's keyframes, letterboxed 16:9, each with its own camera move */
  function drawSeg(sg,lt,al,step){if(sg.ug)return under(lt,step);if(sg.live)return above(sg.from+lt,step,lt,sg);
    const im=PIC[sg.pic],k=cl(lt/sg.d,0,1),e=ease(k);
    c.fillStyle=al>=1?'#000':'rgba(0,0,0,'+al+')';if(al>=1)c.fillRect(0,0,W,H);else{c.fillRect(0,0,W,FY);c.fillRect(0,FY+FH,W,H-FY-FH)}
    let z=1.04,ax=.5,ay=.5;if(sg.mv==='push'){z=lerp(1.02,1.15,e);ax=lerp(.5,sg.fx,e);ay=lerp(.5,sg.fy,e)}else if(sg.mv==='shake'){z=lerp(1.13,1.04,e);ax=sg.fx;ay=sg.fy}else if(sg.mv==='up'){z=sg.z||1.24;ay=lerp(1,0,e)}else if(sg.mv==='hit'){z=lerp(1.07,1.0,eout(k))}
    const sc=Math.max(FW/im.naturalWidth,FH/im.naturalHeight)*z,w=im.naturalWidth*sc,h=im.naturalHeight*sc,amp=(sg.sh||0)+(sg.mv==='shake'?14*(1-k):0)+(sg.mv==='hit'?22*Math.pow(1-k,2):0);
    c.save();c.beginPath();c.rect(FX,FY,FW,FH);c.clip();c.globalAlpha=al;c.drawImage(im,FX+(FW-w)*ax+(Math.random()-.5)*amp,FY+(FH-h)*ay+(Math.random()-.5)*amp,w,h);c.globalAlpha=1;
    if(al>=1){
      if(step){const fl=Math.floor(lt);if(fl===0&&sg.boom)try{sfx('shatter')}catch(e){}if(fl%45===20&&!sg.fin)try{sfx('bad')}catch(e){}
        if(sg.deb)for(let j=0;j<3;j++)fall.push([FX+Math.random()*FW,FY-10,3+Math.random()*4,3+Math.random()*7,Math.random()<.5]);
        for(const d of fall){d[1]+=d[2];d[2]+=.3}while(fall.length&&fall[0][1]>H)fall.shift()}
      if(sg.deb)for(const d of fall){c.fillStyle=d[4]?'rgba(180,220,255,.8)':'#3a3644';c.fillRect(d[0],d[1],d[3],d[3]*(d[4]?1.8:1))}
      if(sg.mv==='shake'&&lt<14){c.fillStyle='rgba(240,225,255,'+(.75*(1-lt/14))+')';c.fillRect(FX,FY,FW,FH)}}
    c.restore();
    if(al>=1){c.drawImage(KRC.vig,0,0);
      if(sg.fin){if(k>.35){const bh=FH*.11;c.globalAlpha=cl((k-.35)*5,0,1);c.fillStyle='rgba(8,6,18,.72)';c.fillRect(FX,FY+FH-bh,FW,bh);c.fillStyle='#f3ead2';c.font='bold '+Math.round(FH*.06)+'px serif';c.textAlign='center';c.textBaseline='middle';
          c.fillText('Fütra Langümkewünfe',W/2,FY+FH-bh/2);c.globalAlpha=1}
        if(k>.8){c.fillStyle='rgba(246,240,255,'+cl((k-.8)*5,0,1)+')';c.fillRect(0,0,W,H)}}}}
  /* ---------- under the street ---------- */
  function under(T,step){const sh=T<60?2:T<120?2+(T-60)*.15:12,shx=(Math.random()-.5)*sh,shy=(Math.random()-.5)*sh;
    if(step&&T>50&&Math.floor(T)%38===0)try{sfx('bad')}catch(e){}
    if(ugA||ugB){const kb=(im,k,al,z0,z1)=>{if(!im)return;const s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*lerp(z0,z1,ease(k));c.globalAlpha=al;
        c.drawImage(im,(W-im.naturalWidth*s)/2+shx*(k>.5?1:.3),(H-im.naturalHeight*s)/2+shy*(k>.5?1:.3),im.naturalWidth*s,im.naturalHeight*s);c.globalAlpha=1};
      const A=ugA||ugB,Bm=ugB||ugA;kb(A,T/100,1,1.02,1.14);if(T>82)kb(Bm,(T-82)/(UG-82),cl((T-82)/18,0,1),1.1,1.04)}
    else{c.save();c.translate(shx,shy);c.drawImage(KRC.ug,-16,-16,W+32,H+32);
      const rg=cl((T-15)/70,0,1)*(.6+.4*Math.sin(T*.25));c.globalCompositeOperation='lighter';
      for(const r of [.3,.7]){const a=lerp(pL0,pR0,r),b=lerp(pL1,pR1,r);c.strokeStyle='rgba(170,90,255,'+(.5*rg)+')';c.lineWidth=14;c.beginPath();c.moveTo(a,BT);c.lineTo(b,H);c.stroke();c.strokeStyle='rgba(230,200,255,'+rg+')';c.lineWidth=3;c.stroke()}
      const ck=cl((T-55)/80,0,1);if(ck>0)for(const p of KRC.cracks){const n=Math.floor(ck*(p.length-1));c.strokeStyle='rgba(200,150,255,'+(.4+.5*ck)+')';c.lineWidth=3;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let j=1;j<=n;j++)c.lineTo(p[j][0],p[j][1]);c.stroke()}
      c.globalCompositeOperation='source-over';
      /* it sinks into the track, still looking at you */
      const nim=KXEI.bat&&ok(KXEI.bat[1])?KXEI.bat[1]:null,sk2=ease((T-12)/95);
      if(nim&&sk2<1){const hN=H*.36,wN=hN*nim.naturalWidth/nim.naturalHeight,top=BT-hN*.95+sk2*hN*1.05;c.save();c.beginPath();c.rect(0,0,W,BT+3);c.clip();c.imageSmoothingEnabled=false;
        c.drawImage(nim,VX-wN/2,top,wN,hN);c.imageSmoothingEnabled=true;c.globalCompositeOperation='lighter';const gl=KRC.glowV;c.globalAlpha=.5*(1-sk2);c.drawImage(gl,VX-hN*.3,top+hN*.05,hN*.6,hN*.6);c.globalAlpha=1;c.restore()}
      /* the two of them, from behind, on the platform */
      c.imageSmoothingEnabled=false;const hs=H/120;c.drawImage(kuku,W*.13,H*.985-kuku.height*hs,kuku.width*hs,kuku.height*hs);c.drawImage(hero,W*.05,H*.985-hero.height*hs,hero.width*hs,hero.height*hs);c.imageSmoothingEnabled=true;
      /* the crown breaks up through the track */
      const kc=ease((T-100)/62);
      if(kc>0&&ok(KRI.body)){const p=KRISE.body,m=W*1.5/p.w,top=H*.93-kc*H*1.05;c.save();c.beginPath();c.rect(0,0,W,H*.93);c.clip();c.globalAlpha=1;
        c.drawImage(KRI.body,VX-p.w*m/2,top,p.w*m,p.h*m);c.fillStyle='rgba(10,6,24,.3)';c.fillRect(0,0,W,H);c.restore();
        c.globalCompositeOperation='lighter';c.globalAlpha=.8*kc;c.drawImage(KRC.glowV,VX-W*.6,H*.65,W*1.2,H*.6);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
      if(step&&T>95&&T<UG)for(let i=0;i<3;i++)fall.push([Math.random()*W,-10,2+Math.random()*4,3+Math.random()*5]);
      for(const d of fall){d[1]+=d[2];d[2]+=.25;c.fillStyle='#3a3644';c.fillRect(d[0],d[1],d[3],d[3])}
      c.restore()}
    if(step&&Math.floor(T)===104)try{sfx('shatter')}catch(e){}
    c.drawImage(KRC.vig,0,0);
    if(T>138){c.fillStyle='rgba(248,242,255,'+cl((T-138)/28,0,1)+')';c.fillRect(0,0,W,H)}}
  /* ---------- above it: the city ---------- */
  function above(Te,step,lt,sg){
    const a=ease((Te-10)/600),b=ease((Te-40)/620),cm={x:lerp(60,-50,a),y:lerp(-5,-330,b),z:TZ-lerp(1100,4800,a),hz:lerp(.86,.58,ease(Te/560))};
    const Rr=1080*(1-eout(Te/520));                                  // how far below the street the giant still is
    const arm=Te<470?AUP:Te<560?lerp(AUP,AF,Math.pow((Te-470)/90,2)):AF+.035*Math.sin((Te-560)*.35)*Math.exp(-(Te-560)/22);
    const imp=Te>=560&&Te<640?(1-(Te-560)/80):0;
    /* PM: over Gemini's ilu_rise_plate (picture 5 without the giant). The giant is fitted to the one painted in picture 5:
       crown top y 95, ground under the coil (695,560), 0.352 picture px per source px (1400-wide picture); the hands end on the two hills. */
    const PM=!!(PIC.plate&&sg.live);let pA=null;
    if(PM){const pl=PIC.plate,pw=pl.naturalWidth,ph=pl.naturalHeight,bb=FW/pw,e2=ease((Te-sg.from)/sg.d),Zp=lerp(1.3,1,e2),Zg=Math.pow(Zp,1.2),ax=.4964*pw,ay=.7116*ph;
      pA={pl,pw,ph,bb,Zp,ax,ay,Ax:FX+ax*bb,Ay:FY+ay*bb,m:.352*(pw/1400)*bb*Zg}}
    const armAt=af=>Te<470?AUP:Te<560?lerp(AUP,af,Math.pow((Te-470)/90,2)):af+.035*Math.sin((Te-560)*.35)*Math.exp(-(Te-560)/22);
    const aL=PM?armAt(.06):arm,aR=PM?armAt(.2):arm;
    const HL=PM?[[-1,.06],[1,.2]].map(([sg2,af])=>{const t=tipAt(sg2,af);return {x:(t[0]-1024)*SS,top:(t[1]-1560)*SS,hw:220,sg:sg2}}):HILL;
    const sh=(Te<110?16*(1-Te/110)+4:Te<520?4:0)+22*imp,shx=(Math.random()-.5)*sh,shy=(Math.random()-.5)*sh;
    if(step){const fT=Math.floor(Te);if(fT===0||fT===562)try{sfx('shatter')}catch(e){}if(fT===564)try{sfx('hit')}catch(e){}if(fT>30&&fT<520&&fT%45===0)try{sfx('bad')}catch(e){}}
    const pr=PM?(x,y,z)=>{const k=pA.m/SS;return [pA.Ax+x*k+shx,pA.Ay+y*k+shy,k,1000]}:(x,y,z)=>{const d=z-cm.z,k=f/d;return [W/2+(x-cm.x)*k+shx,cm.hz*H+(y-cm.y)*k+shy,k,d]};
    const Yh=cm.hz*H+shy;                                            // the horizon
    const rw=60+Te*16;let gr;
    if(PM){c.fillStyle='#000';c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(FX,FY,FW,FH);c.clip();c.drawImage(pA.pl,pA.Ax-pA.ax*pA.bb*pA.Zp+shx,pA.Ay-pA.ay*pA.bb*pA.Zp+shy,pA.pw*pA.bb*pA.Zp,pA.ph*pA.bb*pA.Zp);c.restore()}
    else{
    /* sky */
    gr=c.createLinearGradient(0,0,0,Yh);gr.addColorStop(0,'#05040f');gr.addColorStop(.6,'#140d2a');gr.addColorStop(1,'#3a2244');c.fillStyle=gr;c.fillRect(0,0,W,H);
    for(const s of stars){if(s[1]>Yh-20)continue;c.fillStyle='rgba(235,230,255,'+s[2]+')';c.fillRect(s[0],s[1],s[3],s[3])}
    for(let i=0;i<9;i++){const [X,Y,k]=pr(((hh(i,60)*2-1)*7000+Te*.8)%9000,-1500-hh(i,61)*700,7000+hh(i,62)*9000);const im=KRC.cloud[i%3];c.globalAlpha=.8;c.drawImage(im,X-im.width*k*4,Y-im.height*k*2,im.width*k*8,im.height*k*4);c.globalAlpha=1}
    {const [X,Y,k]=pr(0,0,60000),im=KRC.mtn,mw=150000*k,mh=9500*k;c.drawImage(im,X-mw/2,Y-mh*.92,mw,mh)}
    /* the ground, its street lights, the shock going out across them */
    gr=c.createLinearGradient(0,Yh,0,H);gr.addColorStop(0,'#2a1c34');gr.addColorStop(.08,'#0d0a16');gr.addColorStop(1,'#06050a');c.fillStyle=gr;c.fillRect(0,Yh,W,H-Yh);
    c.globalCompositeOperation='lighter';
    for(const l of lamps){const d=l[1]-cm.z;if(d<30)continue;const k=f/d,X=W/2+(l[0]-cm.x)*k+shx;if(X<-4||X>W+4)continue;const Y=Yh+(-cm.y)*k;if(Y>H+4)continue;
      const dd=Math.hypot(l[0],l[1]-TZ),out=dd<rw&&l[2]<.35;if(out)continue;const fl=Math.abs(dd-rw)<180?.3:1,s=Math.min(5,Math.max(1,3*k));
      c.globalAlpha=Math.min(1,.35+3*k)*fl;if(s>2.5){c.drawImage(KRC.glowA,X-s*1.5,Y-s*1.5,s*3,s*3)}else{c.fillStyle=l[2]<.1?'#bfe8ff':'#ffc888';c.fillRect(X-s/2,Y-s/2,s,s)}}
    c.globalAlpha=1;
    if(Te<260){c.strokeStyle='rgba(190,130,255,'+(.55*(1-Te/260))+')';c.lineWidth=3;c.beginPath();let st=0;for(let i=0;i<=64;i++){const th=i/64*6.283,[X,Y,k,d]=pr(Math.cos(th)*rw,0,TZ+Math.sin(th)*rw);if(d<30){st=0;continue}if(!st){c.moveTo(X,Y);st=1}else c.lineTo(X,Y)}c.stroke()}
    c.globalCompositeOperation='source-over';}
    /* buildings behind the giant */
    const bld=(bb)=>{const [X,Yb,k,d]=pr(bb.x,0,bb.z);if(d<40)return;const w=bb.w*k,h=bb.h*k;if(X>W||X+w<0||Yb-h>H)return;
      c.globalAlpha=cl((d-40)/380,0,1);c.drawImage(bb.e,X,Yb-h,w,h);
      const hz=cl((d-1200)/13000,0,.62),flk=Math.abs(bb.d-rw)<160&&Te<300,off=bb.off&&bb.d<rw;
      if(hz>0||flk||off){c.fillStyle=flk?'rgba(10,8,20,'+(.3+Math.random()*.5)+')':off?'rgba(10,9,22,.6)':'rgba(30,22,52,'+hz+')';c.fillRect(X,Yb-h,w,h);if((off||flk)&&hz>0){c.fillStyle='rgba(30,22,52,'+hz+')';c.fillRect(X,Yb-h,w,h)}}
      if(bb.ant&&Math.floor(Te/30)%2){c.fillStyle='#ff3030';const s=Math.max(2,4*k);c.fillRect(X+w/2-s/2,Yb-h-s,s,s)}c.globalAlpha=1};
    if(!PM)for(const bb of city)if(bb.z>=TZ)bld(bb);
    /* the hills: Santa Lucía on the left, San Cristóbal on the right */
    if(!PM)for(let i=0;i<2;i++){const hl=HILL[i],im=KRC.hills[i],[X,Y,k]=pr(hl.x-hl.hw-20,20,TZ-30);c.drawImage(im,X,Y-im.height*k,im.width*k,im.height*k)}
    /* the giant, part by part, cut off at the street */
    const k=PM?pA.m/SS:f/(TZ-cm.z),m=PM?pA.m:SS*k,X0=PM?pA.Ax-1024*m+shx:W/2+(-1024*SS-cm.x)*k+shx,Y0=PM?pA.Ay+(-1560+Rr/SS)*m+shy:cm.hz*H+(-1560*SS+Rr-cm.y)*k+shy,Yg=PM?pA.Ay+shy:cm.hz*H+(-cm.y)*k+shy;
    tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='source-over';tg.clearRect(0,0,W,H);
    const dp=(key,ang,pv,ox,oy)=>{const p=P[key],im=KRI[key];if(!ok(im))return;if(!ang){tg.drawImage(im,X0+(p.x+(ox||0))*m,Y0+(p.y+(oy||0))*m,p.w*m,p.h*m);return}
      tg.save();tg.translate(X0+pv[0]*m,Y0+pv[1]*m);tg.rotate(ang);tg.drawImage(im,(p.x-pv[0])*m,(p.y-pv[1])*m,p.w*m,p.h*m);tg.restore()};
    if(P){if(PM){dp('armL',aL,P.pivL);dp('armR',-aR,P.pivR)}tg.save();tg.beginPath();tg.rect(0,0,W,Yg);tg.clip();if(!PM){dp('armL',aL,P.pivL);dp('armR',-aR,P.pivR)}dp('body');
      ['s_moon','s_sun','s_violet'].forEach((key,i)=>{const p=P[key],cx=p.x+p.w/2-1024,cy=p.y+p.h/2-640,th=.22*Math.sin(Te*.007+i*2.1),
        nx=cx*Math.cos(th)-cy*Math.sin(th)*.4,ny=cy+cx*Math.sin(th)*.3+14*Math.sin(Te*.03+i);tg.globalAlpha=cl((Te-170-i*25)/70,0,1);dp(key,0,null,nx-cx,ny-cy);tg.globalAlpha=1});tg.restore()}   // the spheres gather once the head is up
    tg.globalCompositeOperation='source-atop';tg.fillStyle=PM?'rgba(8,6,24,.1)':'rgba(8,6,24,.3)';tg.fillRect(0,0,W,H);
    const th=1000*k;gr=tg.createLinearGradient(0,Yg,0,Yg-th*.45);gr.addColorStop(0,PM?'rgba(150,80,255,.14)':'rgba(150,80,255,.32)');gr.addColorStop(1,'rgba(150,80,255,0)');tg.fillStyle=gr;tg.fillRect(0,0,W,H);
    const hz=PM?0:cl((TZ-cm.z-1500)/9000,0,.25);if(hz>0){tg.fillStyle='rgba(40,30,70,'+hz+')';tg.fillRect(0,0,W,H)}
    c.drawImage(tc,0,0);
    /* her face glows, and the base burns */
    c.globalCompositeOperation='lighter';
    {const fy=Y0+700*m;if(fy<Yg){c.globalAlpha=.35+.15*Math.sin(Te*.09);const r=190*m*4;c.drawImage(KRC.glowV,W/2+(-cm.x)*k+shx-r/2,fy-r/2,r,r)}}
    c.globalAlpha=PM?.18:(Te<520?.7:.4);{const r=1100*k;c.drawImage(KRC.glowV,W/2+(-cm.x)*k+shx-r/2,Yg-r*.18,r,r*.36)}
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    /* dust from the crater and from the hills, stones off its sides */
    if(step){if(!PM&&Te<420&&Math.floor(Te)%2===0){const sd=Math.random()<.5?-1:1;dust.push({x:sd*(240+Math.random()*260),y:-4-Math.random()*14,z:TZ+(Math.random()-.5)*240,vx:sd*(.5+Math.random()*.8),r:30+Math.random()*40,l:0,L:150+Math.random()*60})}
      if(Math.floor(Te)===561)for(const hl of HL)for(let i=0;i<7;i++)dust.push({x:hl.x+(Math.random()-.5)*hl.hw*.6,y:hl.top*(.6+Math.random()*.5),z:TZ-60,vx:(Math.random()-.5)*2.4,r:24+Math.random()*30,l:0,L:110+Math.random()*50});
      if(Te<500&&Math.floor(Te)%2===0){const sd=Math.random()<.5?-1:1,hy=-Math.random()*Math.min(600,Math.max(0,1000-Rr))*.6;rocks.push({x:sd*(300+Math.random()*160),y:hy,z:TZ-20,vx:sd*(1+Math.random()*3.5),vy:-1-Math.random()*5,s:5+Math.random()*13,r:Math.random()*6,i:Math.floor(Math.random()*4)})}
      if(Math.floor(Te)===561)for(const hl of HL)for(let i=0;i<14;i++)rocks.push({x:hl.x+(Math.random()-.5)*200,y:hl.top,z:TZ-60,vx:(Math.random()-.5)*7,vy:-3-Math.random()*6,s:5+Math.random()*12,r:Math.random()*6,i:i%4});
      if(Te>430&&Te<740&&Math.floor(Te)%2===0){const an=-Math.PI*Math.random(),sp=5+Math.random()*8;oaths.push({x:0,y:(700-1560)*SS+Rr,z:TZ,vx:Math.cos(an)*sp*1.3,vy:Math.sin(an)*sp-2,vz:(Math.random()-.5)*14,l:0})}
      for(const d of dust){d.x+=d.vx;d.l++;d.r+=.7}for(const r of rocks){r.x+=r.vx;r.y+=r.vy;r.vy+=.3;r.r+=.08}for(const o of oaths){o.x+=o.vx;o.y+=o.vy;o.z+=o.vz;o.vy-=.02;o.l++}
      while(dust.length&&dust[0].l>dust[0].L)dust.shift();for(let i=rocks.length-1;i>=0;i--)if(rocks[i].y>40)rocks.splice(i,1);while(oaths.length>260||oaths.length&&oaths[0].l>170)oaths.shift()}
    for(const d of dust){const [X,Y,kk]=pr(d.x,d.y,d.z),r=d.r*kk*2;if(PM&&d.l%1===0&&(d.x*7|0)%3===0)continue;c.globalAlpha=Math.sin(Math.PI*d.l/d.L)*(PM?.35:.75);c.drawImage(PM?KRC.dustT:KRC.dust,X-r,Y-r*(PM?.9:.7),r*2,r*(PM?1.5:1.1))}c.globalAlpha=1;
    for(const r of rocks){const [X,Y,kk]=pr(r.x,r.y,r.z),s=r.s*kk*2;if(Y>Yg+4)continue;c.save();c.translate(X,Y);c.rotate(r.r);c.drawImage(KRC.rocks[r.i],-s/2,-s/2,s,s);c.restore()}
    /* the city in front of it */
    if(!PM)for(const bb of city)if(bb.z<TZ)bld(bb);
    /* the oaths leave the crown, each a small light, to every side of the sky */
    c.globalCompositeOperation='lighter';
    for(const o of oaths){const [X,Y,kk,d]=pr(o.x,o.y,o.z);if(d<50)continue;const [X2,Y2]=pr(o.x-o.vx*7,o.y-o.vy*7,o.z-o.vz*7),al=Math.min(1,o.l/10)*(1-o.l/170);
      c.strokeStyle='rgba(220,190,255,'+(.5*al)+')';c.lineWidth=Math.max(1,3*kk);c.beginPath();c.moveTo(X2,Y2);c.lineTo(X,Y);c.stroke();const s=Math.max(6,30*kk);c.globalAlpha=al;c.drawImage(KRC.glowW,X-s/2,Y-s/2,s,s);c.globalAlpha=1}
    c.globalCompositeOperation='source-over';
    /* rain, light; the vignette; the name; white */
    c.strokeStyle='rgba(170,180,220,.16)';c.lineWidth=1.5;c.beginPath();for(const r of rain){if(step){r[1]+=34;r[0]+=7;if(r[1]>H){r[1]-=H+40;r[0]=Math.random()*W}}c.moveTo(r[0],r[1]);c.lineTo(r[0]-7,r[1]-30)}c.stroke();
    if(PM){c.fillStyle='#000';c.fillRect(0,0,W,FY);c.fillRect(0,FY+FH,W,H-FY-FH)}   // letterboxed like the pictures it sits between
    c.drawImage(KRC.vig,0,0);
    if(lt<34){c.fillStyle='rgba(248,242,255,'+(1-lt/34)+')';c.fillRect(0,0,W,H)}
    if(sg.last&&Te>600&&Te<770){const bh=H*.08;c.globalAlpha=cl((Te-600)/30,0,1);c.fillStyle='rgba(8,6,18,.72)';c.fillRect(0,H-bh,W,bh);c.fillStyle='#f3ead2';c.font='bold '+Math.round(H*.042)+'px serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText('Fütra Langümkewünfe',W/2,H-bh/2);c.globalAlpha=1}
    if(sg.last&&Te>720){c.fillStyle='rgba(246,240,255,'+cl((Te-720)/50,0,1)+')';c.fillRect(0,0,W,H)}}
}

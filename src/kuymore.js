/* ============================================================
   KUYFI MAPU: more of the first two stages
   1. the present: the dunes and the forest path as they are today (east of the lof), the pescadora, the teacher,
      the gatherer's daughters, the old palife; worn number stones, a pushed log, nooks and buried things
   2. the past: the snowy plain (lelfün) and the cliff (lil), south and east of the lof; the hunter and the fox's tracks,
      the weaver's daughter and her dyes, the kona's firewood, the hidden brothers, the grandmother's song, the lonko's word;
      the circle of persons, a riddle door, two stones on two plates
   ============================================================ */

/* ---------- tiles and spots that belong to these maps ---------- */
const KQ_PICK={   // 'x' spots: what each one is, by map and place
  'k_lelfun:20,3':'track','k_lelfun:23,2':'track','k_lelfun:27,3':'track',
  'k_menoko:10,11':'relfun','k_menoko:23,7':'relfun',
  'kp_lof:5,13':'word','kp_lof:27,13':'word','kp_rupu:8,3':'word'};
const KQ_WORDS={'kp_lof:5,13':'nge','kp_lof:27,13':'mu','kp_rupu:8,3':'mün'};
{const _ps=pickSpot;pickSpot=function(x,y){const kind=KQ_PICK[CUR+':'+x+','+y];if(!kind)return _ps.apply(this,arguments);const F=S.flags,k='pick:'+CUR+':'+x+','+y;
  if(kind==='track'){if(!F.kq_track_ask)return say([N('Huellas en la nieve: cuatro dedos y una uña, chiquitas. Un zorro pasó por aquí.','Tracks in the snow: four toes and a claw, small. A fox came this way.')]);
    setTileFlag(x,y);F[k]=1;F.kq_track=(F.kq_track||0)+1;persist();sfx('pick');
    if(F.kq_track>=3){F.kq_track3=1;persist();return say([L('','Ngürü ñi pünon','Las huellas se pierden junto a un matorral, al este, bajo la nieve. Algo cavó ahí.','The tracks end by a bush, to the east, under the snow. Something dug there.')])}
    return say([L('','Ngürü ñi pünon','Huellas frescas ('+F.kq_track+'/3). Siguen hacia el este.','Fresh tracks ('+F.kq_track+'/3). They go on eastward.')])}
  if(kind==='relfun'){if(!F.kq_dye_ask)return say([N('Entre la escarcha asoma una mata de relfün. Con su raíz se tiñe de rojo.','A relfün plant pokes through the frost. Its root dyes red.')]);
    if(F.kq_dye_relfun)return say([N('Ya tienes relfün.','You already have relfün.')]);
    setTileFlag(x,y);F[k]=1;F.kq_dye_relfun=1;persist();sfx('pick');
    return say([L('','Relfün','Sacas una raíz de relfün: rojo.','You dig up a relfün root: red.'),N(kqDyeCount()+' de 3 colores.',kqDyeCount()+' of 3 colours.')])}
  if(kind==='word'){if(!F.kq_word_ask)return say([N('Una piedra lisa, pintada. Tiene una terminación escrita: «-'+KQ_WORDS[CUR+':'+x+','+y]+'». Alguien la perdió.','A smooth painted stone. It has an ending written on it: "-'+KQ_WORDS[CUR+':'+x+','+y]+'". Someone lost it.')]);
    setTileFlag(x,y);F[k]=1;F.kq_word=(F.kq_word||0)+1;persist();sfx('pick');
    return say([L('','-'+KQ_WORDS[CUR+':'+x+','+y],'Una piedra de la pizarra del kimeltuchefe. Llevas '+F.kq_word+' de 3.','A stone from the teacher\'s board. You have '+F.kq_word+' of 3.')])}
  return _ps.apply(this,arguments)}}
function kqDyeCount(){const F=S.flags;return (F.kq_dye_michay?1:0)+(F.kq_dye_relfun?1:0)+(F.kq_dye_kulon?1:0)}
/* the bushes of the past: the külon of the snow forest and the michay of the plain give two of the three dyes */
{const _kb=kulonBush;kulonBush=function(x,y){if(MAPS[CUR]&&MAPS[CUR].region==='pukem'){const F=S.flags,mi=CUR==='k_lelfun';
    if(F.kq_dye_ask&&!F['kq_dye_'+(mi?'michay':'kulon')]){F['kq_dye_'+(mi?'michay':'kulon')]=1;persist();sfx('pick');
      return say([L('',mi?'Michay':'Külon',mi?'Cortas corteza de michay: amarillo.':'Juntas frutos helados de külon: morado.',mi?'You cut michay bark: yellow.':'You gather frozen maki from the külon: purple.'),N(kqDyeCount()+' de 3 colores.',kqDyeCount()+' of 3 colours.')])}
    return say(mi?[L('','Michay','Un arbusto espinoso de hojas duras: michay. Con su corteza se tiñe de amarillo.','A thorny bush with hard leaves: michay. Its bark dyes yellow.')]:[L('','Külon','Un külon (maqui) con los últimos frutos del invierno, escarchados.','A külon (maqui) with the last berries of the winter, frosted.')])}
  return _kb.apply(this,arguments)}}
/* how the new spots are drawn: a painted stone, a fox's print, a relfün plant */
{const _pc=pickCanvas;pickCanvas=function(style,v){if(style!=='kqword'&&style!=='kqtrack'&&style!=='kqrelfun')return _pc.apply(this,arguments);
  const k='pk'+style+v;if(PCACHE[k])return PCACHE[k];const [cvs,c]=mk(20,26);
  if(style==='kqword'){R(c,5,15,10,8,'#8a8070');R(c,6,14,8,1,'#a89e8c');R(c,6,16,8,6,'#9a9080');R(c,8,17,4,3,'#c03030');R(c,5,22,10,1,'#5a5048')}
  else if(style==='kqtrack'){for(const [x,y] of [[6,18],[9,16],[12,18],[9,21]])R(c,x,y,2,2,'#8aa0c8');R(c,8,19,3,2,'#7890b8')}
  else{R(c,9,20,2,4,'#6a7a40');for(const [x,y] of [[5,17],[8,14],[12,15],[14,18],[7,20],[12,20]])R(c,x,y,3,2,'#5f8c3a');R(c,9,17,2,2,'#c84040')}
  return PCACHE[k]=cvs}}
/* firewood in the past counts for the kona, not for the papay of the present */
{const _os=onStep;onStep=function(){
  if(mode==='map'&&!active&&M&&M.region==='pukem'&&grid[P.y]&&grid[P.y][P.x]==='y'){setTileFlag(P.x,P.y);S.flags.kq_wood=(S.flags.kq_wood||0)+1;sfx('pick');persist();grid[P.y][P.x]=M.floor;
    return say([L('','Mamüll','Un atado de leña seca. Llevas '+S.flags.kq_wood+' de 3 para el kona.','A bundle of dry firewood. You have '+S.flags.kq_wood+' of 3 for the kona.')])}
  return _os.apply(this,arguments)}}
/* buried things */
{const _df=digFind;digFind=function(dk,dv){
  if(dv&&dv.what==='kq_den'){S.flags['dig:'+CUR+':'+dk]=1;S.flags.kq_den=1;S.gold+=30;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');
    return say([N('Apartas la nieve del matorral: una cueva chica, con huesos, lana y cosas robadas del lof. El zorro no está.','You push the snow off the bush: a small den, with bones, wool and things stolen from the lof. The fox is not there.'),
      L('','Ngürü ñi lolo','Entre lo robado: dos lawen y küla mari (30) ngülliw. Vuelve con el cazador.','Among the loot: two lawen and küla mari (30) ngülliw. Go back to the hunter.')])}
  if(dv&&dv.what==='kq_net'){S.flags['dig:'+CUR+':'+dk]=1;S.flags.kq_net=1;persist();sfx('lvl');
    return say([N('Escarbas en la arena donde el perro olfateaba: una red de pescar enrollada, con algas secas.','You dig in the sand where the dog was sniffing: a rolled-up fishing net, with dry seaweed on it.'),
      L('','Ñeweñ','La red de la pescadora. Llévasela.','The fisherwoman\'s net. Take it back to her.')])}
  return _df.apply(this,arguments)}}
/* chests of these maps */
{const _oc=openChest;openChest=function(x,y,what){
  if(what==='kq_wino'){setTileFlag(x,y);S.flags.kq_wino=1;persist();sfx('pick');return say([L('','Wiño','Un wiño viejo, pulido por el uso, escondido entre las piedras. Alguien lo guardó aquí hace mucho.','An old wiño, polished by use, hidden among the stones. Someone put it here long ago.')])}
  if(what==='kq_gold'){setTileFlag(x,y);S.gold+=35;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('pick');return say([L('','Küla mari kechu ngülliw','Un lawen y küla mari kechu (35) ngülliw, guardados detrás del tronco.','A lawen and küla mari kechu (35) ngülliw, stowed behind the log.')])}
  return _oc.apply(this,arguments)}}

/* ============================================================
   PAPAY WENTELAO (Dec 15, Brandon): Lienkura's ñuke, in the lof of today, by the lower-left ruka.
   Her role: the one who recorded the old people. Forty years ago she taped her own ñuke's voice on a cassette,
   and now that the forgetting eats even what was kept, that tape is all she has of her. She lost it on the sea road;
   found, it plays with the endings eaten by the fog, and you put them back: person (-kefuiñ), the order to all (-mün),
   the negative future (-layay). If you play as Lienkura, she is your own ñuke.
   ============================================================ */
const kqIsLien=()=>typeof heroLook==='function'&&heroLook()==='lienkura';
function kqWenteTalk(){const F=S.flags,lien=kqIsLien(),W='Papay Wentelao';
  if(F.kq_tape_done)return say([L(W,'Allkütunge.','Escucha.','Listen.'),N(lien?'La radio suena bajito en la ventana. Tu ñuke tararea con la voz de la cinta, y te hace un lugar a su lado.':'La radio suena bajito en la ventana. La papay tararea con la voz de la cinta.',lien?'The radio plays softly in the window. Your ñuke hums along with the voice on the tape, and makes room for you beside her.':'The radio plays softly in the window. The papay hums along with the voice on the tape.')]);
  if(!F.kp_task)return say([L(W,lien?'Mari mari, tañi püñeñ!':'Mari mari.',lien?'¡Hola, hija mía!':'Hola.',lien?'Hello, my child!':'Hello.'),
    N(lien?'Tu ñuke tiene puesto su trapelakucha de plata, como en los días importantes. «Anda a ver a tu kuku primero», dice.':'Una mujer mayor de küpam negro y trapelakucha de plata. «Anda a ver a tu kuku primero», dice.',lien?'Your ñuke is wearing her silver trapelakucha, as on important days. "Go and see your kuku first," she says.':'An older woman in a black küpam and a silver trapelakucha. "Go and see your kuku first," she says.')]);
  if(!F.kq_tape){const first=!F.kq_tape_ask;F.kq_tape_ask=1;persist();
    const intro=lien?[L(W,'Mari mari, tañi püñeñ.','Hola, hija mía.','Hello, my child.')]:[L(W,'Mari mari. Iñche Wentelao pingen.','Hola. Me llamo Wentelao.','Hello. My name is Wentelao.'),
      L(W,'Iñche Lienkura ñi ñuke ngen.','Soy la mamá de Lienkura.','I am Lienkura\'s mother.'),
      N('«Mi hija vive en Santiago. Allá la gente se olvida más rápido, dice.»','"My daughter lives in Santiago. People forget faster there, she says."')];
    return say((first?intro:[]).concat([L(W,'Ñamüy tañi kasete.','Se me perdió el casete.','I lost my cassette.'),
      N('«Cuando era joven grabé a los viejos del lof: sus nütram, sus ül. A mi ñuke la grabé en un casete, hablando. Ahora que el olvido se lleva hasta lo que se guardó, ese casete es lo único que me queda de su voz.»','"When I was young I recorded the old people of the lof: their nütram, their ül. I recorded my ñuke on a cassette, talking. Now that the forgetting takes even what was kept, that cassette is all I have left of her voice."'),
      N('«Lo llevé al mar, para escucharlo donde a ella le gustaba sentarse, y a la vuelta se me cayó. En el camino del mar, entre los árboles de abajo, al fondo.»','"I took it to the sea, to listen to it where she liked to sit, and on the way back I dropped it. On the sea road, among the trees at the bottom, at the far end."')]))}
  // the tape is back: it plays with the endings eaten, and you put them back
  const G=[{m:'Kuyfi mew, ruka mew mapudungu___.',es:'«Antes, en la casa, (nosotros) hablábamos mapudungun.»',en:'"Long ago, at home, we used to speak Mapudungun."',o:['kefuiñ','kefun','kefuimi'],a:'kefuiñ',
      bad:{kefun:['-n es «yo». La voz habla de toda la familia: nosotros, -aiñ.','-n is "I". The voice is speaking of the whole family: we, -aiñ.'],kefuimi:['-imi es «tú». La voz habla de toda la familia: nosotros, -aiñ.','-imi is "you". The voice is speaking of the whole family: we, -aiñ.']}},
    {m:'Tañi pu püñeñ, mapudungu___!',es:'«¡Hijos míos, hablen mapudungun!» (a todos)',en:'"My children, speak Mapudungun!" (to all of them)',o:['mün','nge','mu'],a:'mün',
      bad:{nge:['-nge es a uno solo. Les habla a todos sus hijos: -mün.','-nge is to one. She is speaking to all her children: -mün.'],mu:['-mu es a dos. Les habla a todos sus hijos: -mün.','-mu is to two. She is speaking to all her children: -mün.']}},
    {m:'Mapudungun ñam___.',es:'«El mapudungun no se va a perder.»',en:'"Mapudungun will not be lost."',o:['layay','ay','küley'],a:'layay',
      bad:{ay:['-a- es «va a», pero falta el «no»: -la-. ñam-la-a-y.','-a- is "will", but the "not" is missing: -la-. ñam-la-a-y.'],küley:['ñamküley es «se está perdiendo». La voz dice que NO se va a perder: ñam-la-a-y.','ñamküley is "is being lost". The voice says it will NOT be lost: ñam-la-a-y.']}}];
  let i=0;const en=enL();
  const ask=()=>{if(i>=G.length){F.kq_tape_done=1;S.gold+=30;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');
      return say([L(W,'Ñamlayay.','No se va a perder.','It will not be lost.'),
        N('La papay rebobina y la cinta suena entera: la voz de una anciana, despacio, riéndose entre frase y frase. Wentelao cierra los ojos.','The papay rewinds and the tape plays whole: an old woman\'s voice, slow, laughing between sentences. Wentelao closes her eyes.'),
        N(lien?'«Ahora la voy a copiar, una vez para cada uno. Esta es para ti, hija. Un día se la vas a poner a tus hijos.» Te da küla mari (30) ngülliw y dos lawen, y te arregla el pelo como cuando eras chica.':'«Ahora la voy a copiar, una vez para cada uno. La primera se la mando a Lienkura, a Santiago.» Te da küla mari (30) ngülliw y dos lawen.',
          lien?'"Now I will copy it, once for each of you. This one is for you, daughter. One day you will play it for your children." She gives you küla mari (30) ngülliw and two lawen, and fixes your hair the way she did when you were little.':'"Now I will copy it, once for each of us. The first one goes to Lienkura, in Santiago." She gives you küla mari (30) ngülliw and two lawen.')])}
    const g=G[i];choose({m:g.m,es:g.es,en:g.en},kyShuf(g.o).map(o=>({m:'-'+o,v:o})),v=>{if(v===null)return;
      if(v!==g.a){sfx('bad');const b=g.bad[v];return say([N(b[0],b[1])],ask)}
      i++;sfx('ok');ask()},true)};
  say([L(W,'Tañi kasete! Chaltu may.','¡Mi casete! Gracias.','My cassette! Thank you.'),
    N('Lo pone en una radio vieja de la ventana. La voz de su ñuke sale a pedazos: al final de cada frase hay un silbido gris, como niebla. El olvido se comió las terminaciones.','She puts it in an old radio in the window. Her ñuke\'s voice comes out in pieces: at the end of each sentence there is a grey hiss, like fog. The forgetting has eaten the endings.'),
    N('«Tú sabes las terminaciones. Dímelas, y las vuelvo a grabar encima.»','"You know the endings. Tell them to me, and I will record them back over it."')],ask)}
/* the cassette: in a bundle among the trees at the bottom right of the sea road */
kpTile('kp_rupu',26,11,'C');MAPS.kp_rupu.chests=MAPS.kp_rupu.chests||{};MAPS.kp_rupu.chests['26,11']='kq_tape';   // Dec 19: two tiles left of the corner, so the screen's corner button does not cover it
{const _oc=openChest;openChest=function(x,y,what){
  if(what!=='kq_tape')return _oc.apply(this,arguments);
  if(!S.flags.kq_tape_ask)return say([N('Entre las raíces hay un casete viejo, con una etiqueta escrita a mano: «Ñuke». No es tuyo. Lo dejas donde está.','Among the roots is an old cassette with a handwritten label: "Ñuke". It is not yours. You leave it where it is.')]);
  setTileFlag(x,y);S.flags.kq_tape=1;persist();sfx('pick');
  return say([L('','Kasete','Un casete con una etiqueta escrita a mano: «Ñuke». La cinta está entera. Llévaselo a la papay Wentelao.','A cassette with a handwritten label: "Ñuke". The tape is whole. Take it back to Papay Wentelao.')])}}
/* Dec 19 (Brandon: "the item doesn't appear where she says it should. Maybe make it sparkle"): the tree canopy hides the bundle,
   so once Wentelao has asked, the cassette shows above the trees with a twinkle until you pick it up. Same for any other hidden quest item listed in KY_SPARK. */
const KY_SPARK=[{map:'kp_rupu',x:26,y:11,on:F=>F.kq_tape_ask&&!F.kq_tape,icon:'tape'}];
function kySparkles(c,cx,cy){if(!S||!M)return;const F=S.flags||{};
  for(const k of KY_SPARK){if(k.map!==CUR||!k.on(F))continue;
    const px=k.x*T+8-cx,py=k.y*T+8-cy+VY,t=frame/60,bob=Math.round(Math.sin(t*2.4)*1.5);
    c.save();const g=c.createRadialGradient(px,py+bob,1,px,py+bob,14);g.addColorStop(0,'rgba(255,240,170,'+(.45+.2*Math.sin(t*3))+')');g.addColorStop(1,'rgba(255,240,170,0)');
    c.fillStyle=g;c.fillRect(px-14,py-14+bob,28,28);
    if(k.icon==='tape'){const x=Math.round(px-5),y=Math.round(py-3+bob);   // a little cassette: case, label, two reels
      c.fillStyle='#1c1a20';c.fillRect(x,y,11,7);c.fillStyle='#e8dcc0';c.fillRect(x+1,y+1,9,2);c.fillStyle='#8a8478';c.fillRect(x+2,y+4,2,2);c.fillRect(x+7,y+4,2,2)}
    for(let i=0;i<3;i++){const a=t*1.3+i*2.09,ph=(Math.sin(t*4+i*1.7)+1)/2,r=9+3*Math.sin(t+i),sx=Math.round(px+Math.cos(a)*r),sy=Math.round(py+bob+Math.sin(a)*r*.7),L2=1+Math.round(ph*2);
      c.globalAlpha=.35+.65*ph;c.fillStyle='#fff8d8';c.fillRect(sx-L2,sy,L2*2+1,1);c.fillRect(sx,sy-L2,1,L2*2+1)}
    c.restore()}}
MAPS.kp_lof.ents.push({id:'kq_wente',kind:'npc',look:'wentelao',fem:1,x:6,y:11,dir:'down',fixed:1,talk:()=>kqWenteTalk(),bub:['Tañi kasete...','Mari mari.']});

/* ============================================================
   CARMEN LIENKURA (Dec 16, Brandon): in Pukem's lof, in the old time. She came to kuyfi looking for the one who made this
   game, whom she has never met. Her first words are hers, in Mapudungun only, untranslated (as Brandon wrote them); the
   mini quest after is translated. She sends her chillka to the frozen lake, because everyone says his eyes are like the
   lafken; the ice answers «Pewayu», and you tell her who will see whom: -ayu, the two of them. They meet in the third game.
   ============================================================ */
function kqCarmenTalk(){const F=S.flags,C='Carmen Lienkura';
  if(F.kq_carm_done)return say([L(C,'Pewayu.','Nos vamos a ver, los dos.','We two will see each other.'),N('Carmen mira hacia el lago, sonriendo, con la chillka de vuelta en la mano: «En el próximo juego. Puedo esperar.»','Carmen looks toward the lake, smiling, her letter back in her hand: "In the next game. I can wait."')]);
  if(!F.liwen)return say([L(C,'Mari mari.','Hola.','Hello.')]);
  if(!F.kq_carm_ask){F.kq_carm_ask=1;persist();
    return say([
      L(C,'Feychi dewmafilu fachi awkantun kimnielafiñ petu.','',''),
      L(C,'Feymu mülepan kuyfi mew ñi kintuafiel faw püle tati.','',''),
      L(C,'"\'Na küme lonko nierkey" pikeenew kom pu che. "Ñi nge ta lafken kechiley" pingeken tati.','',''),
      L(C,'Müley ñi kimnieafiel. Müley ñi leliñmayafiel feychi nge...','',''),
      L(C,'Re rakiduamfiel mew müten, pürümpürümkey ñi piwke.','',''),
      N('Se ríe, avergonzada, y te pone una carta doblada en la mano: una chillka.','She laughs, embarrassed, and puts a folded letter in your hand: a chillka.'),
      N('«Si sus ojos son como el lafken, el lafken lo tiene que conocer. Déjale esto en la orilla del lago helado, en la piedra de la marca roja. A lo mejor el agua se la lleva.»','"If his eyes are like the lafken, the lafken must know him. Leave this for him on the shore of the frozen lake, on the stone with the red mark. Maybe the water will carry it to him."')])}
  if(!F.kq_carm_left)return say([L(C,'Chillka!','¡La carta!','The letter!'),N('«En el lago helado, en la piedra de la marca roja. Anda, anda.»','"At the frozen lake, on the stone with the red mark. Go, go."')]);
  // the ice answered: who will see whom?
  say([L(C,'Chumley? Chem pi?','¿Y? ¿Qué dijo?','Well? What did it say?'),N('Le cuentas lo que viste escrito en la escarcha: «Pewayu».','You tell her what you saw written in the frost: "Pewayu".'),
    N('«Pewayu... ¿Quiénes se van a ver? Dímelo bien, que el corazón no me deja pensar.»','"Pewayu... Who is going to see whom? Tell me properly, my heart won\'t let me think."')],()=>{
    const ask=()=>choose({m:'pe-w-a-yu',es:'¿Quiénes se van a ver?',en:'Who is going to see whom?'},kyShuf([
        {m:'-ayu: los dos, él y tú',v:'yu'},{m:'-aiñ: todos nosotros',v:'in'},{m:'-imi: solo tú',v:'imi'}]),v=>{if(v===null)return;
      if(v!=='yu'){sfx('bad');return say([N(v==='in'?'-aiñ es «nosotros», tres o más. Aquí la terminación es -ayu: nosotros dos.':'-imi es «tú». Aquí la terminación es -ayu: nosotros dos.',v==='in'?'-aiñ is "we", three or more. Here the ending is -ayu: the two of us.':'-imi is "you". Here the ending is -ayu: the two of us.')],ask)}
      sfx('lvl');F.kq_carm_done=1;S.gold+=30;S.items.lawen=(S.items.lawen||0)+1;persist();
      say([L(C,'Pewayu! Eymi iñchiu!','¡Nos vamos a ver! ¡Tú y yo!','We will see each other! You and me!'),
        N('Carmen se tapa la cara con las manos y se ríe. «Y abajo decía algo más chico, ¿no? "En el próximo juego". Entonces lo voy a esperar.»','Carmen covers her face with her hands and laughs. "And underneath it said something smaller, didn\'t it? \'In the next game.\' Then I will wait for him."'),
        N('Te da küla mari (30) ngülliw y un lawen. «Por llevar la carta. No le cuentes a nadie.»','She gives you küla mari (30) ngülliw and a lawen. "For carrying the letter. Don\'t tell anyone."')])},true);
    ask()})}
MAPS.k_lof.ents.push({id:'kq_carmen',kind:'npc',look:'carmen',fem:1,x:12,y:4,dir:'down',fixed:1,talk:()=>kqCarmenTalk(),bub:['Pürümpürümkey ñi piwke...','Mari mari.']});
/* the stone with the red mark, on the shore of the frozen lake */
MAPS.k_lafken.rows=MAPS.k_lafken.rows.map((r,y)=>y===12?r.slice(0,13)+'x'+r.slice(14):r);   // Dec 18 playtest: on the shore's edge, not across the only path
MAPS.k_lafken.pickStyle='kqword';
KQ_PICK['k_lafken:13,12']='carm';
{const _ps=pickSpot;pickSpot=function(x,y){if(KQ_PICK[CUR+':'+x+','+y]!=='carm')return _ps.apply(this,arguments);const F=S.flags;
  if(!F.kq_carm_ask||F.kq_carm_done)return say([N('Una piedra plana en la orilla, con una marca roja. El hielo del lago brilla como un ojo.','A flat stone on the shore, with a red mark. The ice on the lake shines like an eye.')]);
  if(F.kq_carm_left)return say([N('En la escarcha, junto a la piedra, sigue escrito: «Pewayu». Y abajo, más chico: «en el próximo juego».','In the frost beside the stone it is still written: "Pewayu". And underneath, smaller: "in the next game".')]);
  F.kq_carm_left=1;persist();sfx('pick');
  say([N('Dejas la chillka de Carmen sobre la piedra. El viento la levanta y la lleva sobre el hielo, lejos, hasta que no se ve.','You leave Carmen\'s letter on the stone. The wind lifts it and carries it over the ice, far, until you cannot see it.'),
    N('El hielo cruje, despacio. En la escarcha, junto a la piedra, aparecen letras que nadie escribió: «Pewayu».','The ice creaks, slowly. In the frost beside the stone, letters appear that no one wrote: "Pewayu".'),
    N('Y abajo, más chico: «en el próximo juego». Vuelve con Carmen.','And underneath, smaller: "in the next game". Go back to Carmen.')])}}

/* ============================================================
   THE PRESENT: east of the lof
   ============================================================ */
MAPS.kp_lof.edges.right={to:'kp_kuyum',x:1,y:7,req:'kp_task',reqMsg:[N('Tu kuku te está llamando desde el kütral. Habla con ella primero.','Your kuku is calling you from the kütral. Talk to her first.')]};
MAPS.kp_lof.pickStyle='kqword';MAPS.kp_rupu.pickStyle='kqword';
MAPS.kp_lof.ents.push(
  {id:'kq_teach',kind:'npc',look:'elder',x:12,y:10,dir:'right',fixed:1,talk:()=>kqTeachTalk(),bub:['Chillkatuaiñ!','Kiñe, epu...']},
  {id:'kq_oldpal',kind:'npc',look:'elder',x:27,y:4,dir:'left',fixed:1,seated:1,talk:()=>kqOldPalTalk(),bub:['Kuyfi...','Tañi wiño...']});
kpTile('kp_lof',5,13,'x');kpTile('kp_lof',27,13,'x');kpTile('kp_rupu',8,3,'x');
MAPS.kp_lof.chests['31,1']='kq_wino';kpTile('kp_lof',31,1,'C');kpTile('kp_lof',30,1,'#');kpTile('kp_lof',30,2,'#');kpTile('kp_lof',31,2,'#');   // the old palife's wiño: walled in behind the rukas, reached from the top row
kpTile('kp_lof',32,1,',');
MAPS.kp_kuyum=KPR('kuyum',{name:'Kuyüm',g:{es:'Las dunas, hoy',en:'The dunes, today'},
  edges:{left:{to:'kp_lof',x:32,y:9},right:{to:'kp_mawida',x:1,y:7},down:{req:'_never',reqMsg:[N('El camino a los pantanos está inundado. No se pasa.','The path to the marshes is flooded. No way through.')]}},
  chests:{'23,5':'piwke','29,10':'murke2'},
  pz:{kind:'N',tiles:{'12,10':{lab:'kiñe',i:0},'28,4':{lab:'epu',i:1},'6,4':{lab:'küla',i:2},'20,8':{lab:'meli',i:3}},hint:N('Pista: los números están borrados. El kimeltuchefe del lof sabe el orden.','Hint: the numbers are worn away. The lof\'s teacher knows the order.')},
  signs:{'25,11':[N('La piedra tallada de los números está gastada por el viento. Apenas se lee: «...iñe, ...pu, ...la, ...li». Cuatro piedras con números hay en las dunas... pero los números se borraron.','The carved stone of the numbers is worn by the wind. You can just make out: "...iñe, ...pu, ...la, ...li". There are four numbered stones in the dunes... but the numbers have faded.')],
    '20,5':[N('Una piedra rayada: «Aquí el viento no deja pasar». Pero hoy no hay viento: solo piedras caídas y un hueco entre ellas.','A scratched stone: "Here the wind lets no one through". But today there is no wind: only fallen rocks and a gap between them.')]},
  digs:{'9,3':{what:'kq_net',req:'kq_net_ask'}},
  ents:[{id:'kq_pesc',kind:'npc',look:'fisherw',fem:1,x:3,y:6,dir:'down',fixed:1,talk:()=>kqPescTalk(),bub:['Ñeweñ...','Epu fotüm...']},
    {id:'kq_pdog',kind:'npc',look:'dog',x:9,y:2,path:[[9,2],[10,2],[10,3],[9,3]],pause:60,req:'kq_net_ask',talk:()=>say([L('Trewa','Wau! Wau!','¡Guau! ¡Guau!','Woof! Woof!'),N('El perro escarba la arena y te mira. Aquí hay algo enterrado.','The dog scratches at the sand and looks at you. Something is buried here.')])},
    {kind:'enemy',x:13,y:5,party:['kp_am','chonchon']},{kind:'enemy',x:15,y:9,party:['laftrache','kp_am']},{kind:'enemy',x:21,y:10,party:['kp_mewlen']},{kind:'enemy',x:8,y:10,party:['kp_am','kp_am']}]});
{const r=MAPS.kp_kuyum.rows.map(x=>x.split(''));
  r[5][2]='.';r[3][17]='~';r[10][18]='.';r[12][8]='T';            // the tablet, the whirlpool, the pali spot and the marsh path are gone
  for(let y=4;y<=6;y++)for(let x=22;x<=26;x++)if(r[y][x]==='X')r[y][x]='#';r[5][22]='.';   // the wind wall is rubble, with one gap
  MAPS.kp_kuyum.rows=r.map(x=>x.join(''))}
MAPS.kp_mawida=KPR('mawida',{name:'Mawida rüpü',g:{es:'El camino del monte, hoy',en:'The forest path, today'},floor:',',
  edges:{left:{to:'kp_kuyum',x:30,y:7},right:{req:'_never',reqMsg:[N('Hacia el este la niebla tapa la orilla de la laguna. No se ve nada.','To the east the fog covers the lagoon shore. Nothing can be seen.')]}},
  stones:{'27,10':'conj'},chests:{'29,13':'piwke','18,13':'kq_gold'},
  signs:{'13,11':[N('Un tronco caído cierra un rincón del bosque. Alguien rayó en la corteza: «Empújalo hasta la piedra plana».','A fallen log closes off a corner of the forest. Someone scratched on the bark: "Push it as far as the flat stone".')]},
  ents:[{id:'kq_gath',kind:'npc',look:'gatherer',fem:1,x:12,y:5,path:[[12,5],[12,3],[8,3],[8,5]],pause:120,talk:()=>kqGathTalk(),bub:['Tañi epu ñawe...','Külon!']},
    {id:'kq_dau1',kind:'npc',look:'childf',fem:1,x:24,y:5,dir:'down',fixed:1,req:'kq_dau_ask',talk:()=>kqDauTalk(),bub:['...']},
    {id:'kq_dau2',kind:'npc',look:'childf',fem:1,x:25,y:5,dir:'down',fixed:1,req:'kq_dau_ask',talk:()=>kqDauTalk(),bub:['...']},
    {kind:'enemy',x:5,y:2,party:['kp_am','kp_am']},{kind:'enemy',x:20,y:3,party:['chonchon','kp_mewlen']},{kind:'enemy',x:27,y:5,party:['laftrache','laftrache','kp_am']},
    {kind:'enemy',x:6,y:12,party:['kp_mewlen','kp_mewlen']},{kind:'enemy',x:17,y:11,party:['kp_toro']}]});
{const r=MAPS.kp_mawida.rows.map(x=>x.split(''));
  r[1][30]=',';r[5][6]=',';                                          // the pali spot and the second fire are gone
  for(let x=15;x<=19;x++)r[11][x]='#';for(let y=12;y<=13;y++)r[y][14]='#';r[12][14]='G';   // the walled corner, its gate
  r[9][11]='B';r[12][11]='O';r[11][13]='I';r[13][18]='C';r[12][16]='g';   // the log, the flat stone, the scratched bark, the prize
  MAPS.kp_mawida.rows=r.map(x=>x.join(''))}
/* the people */
function kqTeachTalk(){const F=S.flags;
  if(F.kq_word_done)return say([L('Kimeltuchefe','Chillkatuaiñ!','¡Estudiemos todos!','Let\'s all study!'),N('El maestro escribe en la pizarra: -nge, -mu, -mün. Los niños repiten. «Y las piedras de las dunas», te dice, «van kiñe, epu, küla, meli.»','The teacher writes on the board: -nge, -mu, -mün. The children repeat. "And the stones in the dunes," he tells you, "go kiñe, epu, küla, meli."')]);
  if(!F.kp_task)return say([L('Kimeltuchefe','Mari mari.','Hola.','Hello.'),N('Un hombre mayor mira una pizarra en blanco y suspira.','An older man looks at a blank board and sighs.')]);
  if((F.kq_word||0)<3){F.kq_word_ask=1;persist();return say([L('Kimeltuchefe','Ñamüy tañi küla kura.','Se me perdieron mis tres piedras.','I lost my three stones.'),
    N('«Les enseñaba a los niños con tres piedras pintadas: -nge, -mu, -mün. Las dejé en la pizarra y hoy no estaban. Alguien las tiró por ahí. Búscalas en el lof y en el camino del mar.» Llevas '+(F.kq_word||0)+' de 3.','"I taught the children with three painted stones: -nge, -mu, -mün. I left them on the board and today they were gone. Someone threw them about. Look for them in the lof and on the sea road." You have '+(F.kq_word||0)+' of 3.')])}
  const Q=[{q:['A un niño: «¡ven!»','To one child: "come!"'],a:'nge'},{q:['A dos niños: «¡vengan!»','To two children: "come!"'],a:'mu'},{q:['A todos los niños: «¡vengan!»','To all the children: "come!"'],a:'mün'}];
  let i=0;const ask=()=>{if(i>=Q.length){F.kq_word_done=1;S.items.lawen=(S.items.lawen||0)+1;S.items.kofke=(S.items.kofke||0)+2;persist();sfx('lvl');
      return say([L('Kimeltuchefe','Kümey! Chaltu may.','¡Bien! Gracias.','Good! Thank you.'),N('Pone las tres piedras en la pizarra y los niños se acercan a leer. Te da un lawen y dos kofke. «Y ya que andas por las dunas: las piedras de los números van kiñe, epu, küla, meli. Alguien las tiene que leer en orden.»','He sets the three stones on the board and the children come to read. He gives you a lawen and two kofke. "And since you walk the dunes: the number stones go kiñe, epu, küla, meli. Someone has to read them in order."')])}
    const q=Q[i];choose({m:'küpa___',es:q.q[0],en:q.q[1]},kyShuf(['nge','mu','mün']).map(o=>({m:'-'+o,v:o})),v=>{if(v===null)return;if(v!==q.a){sfx('bad');return say([N('El maestro niega con la cabeza. «Esa piedra no. Otra vez.»','The teacher shakes his head. "Not that stone. Again."')],ask)}i++;sfx('ok');ask()},true)};
  say([L('Kimeltuchefe','Küla kura! Fewla, pengelen.','¡Las tres piedras! Ahora, muéstrame.','The three stones! Now, show me.'),N('«Pon cada piedra donde va.»','"Put each stone where it belongs."')],ask)}
function kqOldPalTalk(){const F=S.flags;
  if(F.kq_wino_done)return say([L('Chachay','Tañi wiño!','¡Mi wiño!','My wiño!'),N('El viejo tiene el wiño sobre las rodillas y le pasa la mano. «Con este le ganamos al lof del norte», dice. Nadie le cree, y él se ríe.','The old man has the wiño across his knees and runs his hand along it. "With this one we beat the lof of the north," he says. No one believes him, and he laughs.')]);
  if(F.kq_wino){F.kq_wino_done=1;S.gold+=25;persist();sfx('lvl');return say([L('Chachay','Tañi wiño! Chaltu may!','¡Mi wiño! ¡Gracias!','My wiño! Thank you!'),N('Lo agarra con las dos manos y por un momento se le va la edad de la cara. Te da epu mari kechu (25) ngülliw.','He grabs it with both hands and for a moment the age leaves his face. He gives you epu mari kechu (25) ngülliw.')])}
  if(!F.kp_task)return say([L('Chachay','Kuyfi...','Antes...','In the old days...')]);
  say([L('Chachay','Kuyfi palife ngen. Tañi wiño... chew müley?','Yo fui palife. Mi wiño... ¿dónde está?','I was a palife once. My wiño... where is it?'),
    N('«Lo escondí para que los niños no lo rompieran. Entre piedras, detrás de las rukas de arriba. Y ahora no me acuerdo de qué piedras.»','"I hid it so the children would not break it. Among rocks, behind the rukas at the top. And now I cannot remember which rocks."')])}
function kqPescTalk(){const F=S.flags;
  if(F.kq_pesc_done)return say([L('Challwafe','Küpamu, epu fotüm!','¡Vengan, mis dos hijos!','Come, my two sons!'),N('La pescadora remienda la red al sol. Sus dos hijos pescan en la orilla.','The fisherwoman mends the net in the sun. Her two sons fish from the shore.')]);
  if(!F.kq_net){F.kq_net_ask=1;persist();return say([L('Challwafe','Ñamüy tañi ñeweñ.','Se me perdió la red.','My net is lost.'),
    N('«La dejé en la arena y la marea se la llevó, o la enterró. Mi perro anda olfateando por las dunas: síguelo.»','"I left it on the sand and the tide took it, or buried it. My dog is sniffing around the dunes: follow him."')])}
  const opts=kyShuf(['küpamu','küpange','küpamün']).map(o=>({m:o,v:o}));
  say([L('Challwafe','Tañi ñeweñ! Chaltu may.','¡Mi red! Gracias.','My net! Thank you.'),N('«Ahora tengo que llamar a mis dos hijos, que andan en la orilla, y no me sale. ¿Cómo les digo que vengan? A los dos.»','"Now I have to call my two sons, who are on the shore, and the word will not come. How do I tell them to come? Both of them."')],()=>
    choose({m:'küpa___',es:'¡Vengan! (a dos):',en:'Come! (to two):'},opts,v=>{
      if(v!=='küpamu'){sfx('bad');return say([N(v==='küpange'?'-nge es a uno solo. Son dos hijos.':'-mün es a tres o más. Son dos hijos.',v==='küpange'?'-nge is to one. There are two sons.':'-mün is to three or more. There are two sons.')],kqPescTalk)}
      F.kq_pesc_done=1;S.gold+=25;S.items.kofke=(S.items.kofke||0)+2;persist();sfx('lvl');
      say([L('Challwafe','Küpamu!','¡Vengan, los dos!','Come, you two!'),N('Dos muchachos llegan corriendo por la arena. Ella te da epu mari kechu (25) ngülliw y dos kofke de la mañana.','Two boys come running along the sand. She gives you epu mari kechu (25) ngülliw and two kofke from the morning.')])},true))}
function kqGathTalk(){const F=S.flags;
  if(F.kq_dau_done)return say([L('Domo','Chaltu may!','¡Gracias!','Thank you!'),N('La mujer junta maki con sus dos hijas.','The woman gathers maki with her two daughters.')]);
  if(!F.kp_task)return say([L('Domo','Külon...','Külon...','Külon...')]);
  F.kq_dau_ask=1;persist();
  say([L('Domo','Tañi epu ñawe... chew müleingu?','Mis dos hijas... ¿dónde están?','My two daughters... where are they?'),
    N('«Se fueron a buscar maki monte adentro y las llamo y las llamo, pero no me sale la palabra para dos. Búscalas, por favor: andan al este.»','"They went into the forest for maki and I call and call, but the word for two will not come. Find them, please: they are off to the east."')])}
function kqDauTalk(){const F=S.flags;
  if(F.kq_dau_done)return say([L('Pichi domo','Wüñoayu!','¡Volvamos!','Let\'s go back!')]);
  const opts=kyShuf(['wüñomu','wüñonge','wüñomün']).map(o=>({m:o,v:o}));
  say([N('Dos niñas con las manos moradas de maki te miran desde detrás de un árbol. ¿Cómo les dices que vuelvan? A las dos.','Two girls with maki-purple hands look at you from behind a tree. How do you tell them to go back? Both of them.')],()=>
    choose({m:'wüño___',es:'¡Vuelvan! (a dos):',en:'Go back! (to two):'},opts,v=>{
      if(v!=='wüñomu'){sfx('bad');return say([N(v==='wüñonge'?'-nge es a una sola. Son dos.':'-mün es a tres o más. Son dos.',v==='wüñonge'?'-nge is to one. There are two.':'-mün is to three or more. There are two.')],kqDauTalk)}
      F.kq_dau_done=1;persist();
      gainPiwke([L(nm(),'Wüñomu!','¡Vuelvan, las dos!','Go back, you two!'),N('Las dos salen corriendo por el camino hacia su madre. Una vuelve, te pone algo rojo en la mano y se va sin decir nada.','The two run off down the path to their mother. One comes back, puts something red in your hand and leaves without a word.')]);
      for(const id of ['kq_dau1','kq_dau2']){const e=ents.find(x=>x.id===id);if(e)ents.splice(ents.indexOf(e),1)}},true))}

/* ============================================================
   THE PAST: south and east of the lof
   ============================================================ */
MAPS.k_lof.edges.down={to:'k_lelfun',x:17,y:1,req:'kimke',reqMsg:KY_TALK1};
MAPS.k_lof.ents.push(
  {id:'ky_hid2',kind:'npc',look:'child',x:26,y:4,dir:'down',fixed:1,req:'kq_hid_ask',talk:()=>kqHid2Talk(),bub:['...']},
  {id:'ky_wdau',kind:'npc',look:'childf',fem:1,x:7,y:2,dir:'down',fixed:1,talk:()=>kqWdauTalk(),bub:['Kuñoll...','Kelü, chod, ...']});
MAPS.k_lof.rows=MAPS.k_lof.rows.map((r,y)=>y===4?r.slice(0,26)+'.'+r.slice(27):r);
{const g=MAPS.k_lof.ents.find(e=>e.id==='ky_child2');if(g)g.talk=()=>kqGirlTalk()}
{const k=MAPS.k_lof.ents.find(e=>e.id==='ky_kona');if(k)k.talk=()=>kqKonaTalk()}
{const g=MAPS.k_lof.ents.find(e=>e.id==='ky_gran');if(g)g.talk=()=>kqGranTalk()}
{const l=MAPS.k_lof.ents.find(e=>e.id==='ky_lonko');if(l)l.talk=()=>kqLonkoTalk()}
{const p=MAPS.k_lof.ents.find(e=>e.id==='ky_palin1');if(p)p.talk=()=>kqPalinTalk()}
MAPS.k_menoko.rows=MAPS.k_menoko.rows.map((r,y)=>y===11?r.slice(0,10)+'x'+r.slice(11):y===7?r.slice(0,23)+'x'+r.slice(24):r);MAPS.k_menoko.pickStyle='kqrelfun';
MAPS.k_mawida.rows=MAPS.k_mawida.rows.map((r,y)=>y===5?r.slice(0,3)+'y'+r.slice(4):r);
MAPS.k_winkul.rows=MAPS.k_winkul.rows.map((r,y)=>y===12?r.slice(0,24)+'y'+r.slice(25):r);
const KYK4={q:L('Konew','Pukem mew tripakey, antü mew ñamkey; lig ngey, welu pire no. Chem am ta tatey?','Sale en invierno y con el sol desaparece; es blanco, pero no es nieve. ¿Qué será?','It comes out in winter and vanishes with the sun; it is white, but it is not snow. What could it be?'),
  opts:[{m:'trangliñ',es:'escarcha',en:'frost',ok:1},{m:'kütral',es:'fuego',en:'fire'},{m:'mawün',es:'lluvia',en:'rain'},{m:'küyen',es:'luna',en:'moon'}],reward:'piwke'};
kyMap('k_lelfun',Object.assign({},KYOUT,{name:'Pire lelfün',g:{es:'La llanura nevada',en:'The snowy plain'},song:'pew',pickStyle:'kqtrack',
  edges:{up:{to:'k_lof',x:17,y:13},right:{to:'k_lil',x:1,y:5}},chests:{'4,2':'piwke','26,9':'piwke'},konew:{'26,8':KYK4},
  pz:{kind:'N',tiles:{'6,9':{lab:'iñche',i:0},'8,10':{lab:'iñchiw',i:1},'10,9':{lab:'iñchiñ',i:2}},hint:N('Pista: kiñe, epu, küla che. Uno, dos, todos.','Hint: one, two, three people. One, two, all.')},
  signs:{'8,8':[L('Kura','Kiñe wirintungechi kura pi: «Iñche, iñchiw, iñchiñ.»','Una piedra tallada: «yo; nosotros dos; todos nosotros». Tres piedras en círculo. El que cuenta gente en orden abre la puerta de arriba.','A carved stone: "I; we two; all of us". Three stones in a circle. Whoever counts people in order opens the door above.')]},
  digs:{'29,2':{what:'kq_den',req:'kq_track3'}},
  ents:[{id:'kq_hunt',kind:'npc',look:'walker',x:14,y:7,dir:'right',fixed:1,talk:()=>kqHuntTalk(),bub:['Ngürü...','Pünon!']},
    {kind:'enemy',x:9,y:5,party:['kuruf','tromu']},{kind:'enemy',x:22,y:9,party:['aliwen','pirepiru','pirepiru']},{kind:'enemy',x:26,y:4,party:['piretrewa','piretrewa','kilkil']},{kind:'enemy',x:5,y:7,party:['trangli','tromu']}]}));
kyMap('k_lil',Object.assign({},KYOUT,{name:'Lil',g:{es:'El acantilado: dos piedras, dos losas',en:'The cliff: two stones, two plates'},song:'pew',
  edges:{left:{to:'k_lelfun',x:30,y:6}},chests:{'20,3':'piwke','20,7':'murke2'},
  signs:{'18,2':[N('Rayado en la roca: «Lo que se guarda aquí es de quien empuja».','Scratched on the rock: "What is kept here belongs to whoever pushes".')]},
  ents:[{kind:'enemy',x:4,y:6,party:['trangli','llufken']},{kind:'enemy',x:12,y:2,party:['kuruf','kilkil','kilkil']}]}));
/* the people of the past */
function kqHuntTalk(){const F=S.flags;
  if(F.kq_hunt_done)return say([L('Kona','Inayayu!','¡Sigámoslo!','Let\'s follow it!'),N('El cazador afila una lanza corta. «El zorro ya no vuelve. Y si vuelve, lo seguimos los dos.»','The hunter sharpens a short spear. "The fox does not come back. And if it does, we follow it, you and I."')]);
  if(F.kq_den){const opts=kyShuf(['inayayu','inange','inamu']).map(o=>({m:o,v:o}));
    return say([L('Kona','Ngürü ñi lolo! Kümey.','¡La cueva del zorro! Bien.','The fox\'s den! Good.'),N('«Ahora sé dónde vive. Si vuelve por las ovejas, lo seguiremos. ¿Cómo me dices «sigámoslo, tú y yo»?»','"Now I know where it lives. If it comes back for the sheep, we will follow it. How do you tell me "let\'s follow it, you and I"?"')],()=>
      choose({m:'ina___',es:'Sigámoslo, tú y yo:',en:'Let\'s follow it, you and I:'},opts,v=>{
        if(v!=='inayayu'){sfx('bad');return say([N(v==='inange'?'-nge es una orden a otro: «síguelo tú».':'-mu les habla a otros dos.',v==='inange'?'-nge is an order to someone else: "you follow it".':'-mu speaks to two others.')],kqHuntTalk)}
        F.kq_hunt_done=1;S.gold+=20;persist();sfx('lvl');
        say([L(nm(),'Inayayu!','¡Sigámoslo, tú y yo!','Let\'s follow it, you and I!'),N('El cazador asiente y te da epu mari (20) ngülliw. «Con las huellas que leíste, el lof come este invierno.»','The hunter nods and gives you epu mari (20) ngülliw. "With the tracks you read, the lof eats this winter."')])},true))}
  if(!F.liwen)return say([L('Kona','Wütreley.','Hace frío.','It is cold.')]);
  F.kq_track_ask=1;persist();
  say([L('Kona','Kiñe ngürü weñekey ufisa.','Un zorro anda robando ovejas.','A fox is stealing sheep.'),
    N('«Viene de noche y se lleva corderos. Dejó huellas en la llanura: pünon. Síguelas hacia el este, hasta donde se acaban, y mira bien ahí.» Llevas '+(F.kq_track||0)+' de 3 huellas.','"It comes at night and takes lambs. It left tracks on the plain: pünon. Follow them east, to where they end, and look hard there." You have '+(F.kq_track||0)+' of 3 tracks.')])}
function kqWdauTalk(){const F=S.flags;
  if(F.kq_dye_done)return say([L('Pichi domo','Kelü, chod, kuñoll!','¡Rojo, amarillo, morado!','Red, yellow, purple!'),N('La hija de la tejedora tiñe lana en tres ollas y canta los colores.','The weaver\'s daughter dyes wool in three pots and sings the colours.')]);
  if(!F.liwen)return say([L('Pichi domo','Mari mari.','Hola.','Hello.')]);
  if(kqDyeCount()<3){const opts=kyShuf(['kintuayu','kintunge','kintumu']).map(o=>({m:o,v:o}));
    if(F.kq_dye_ask)return say([L('Pichi domo','Küla kolü duamün.','Necesito tres colores.','I need three colours.'),N('Relfün (rojo) en el humedal; michay (amarillo) en la llanura; külon (morado) en el monte nevado. Llevas '+kqDyeCount()+' de 3.','Relfün (red) in the wetland; michay (yellow) on the plain; külon (purple) in the snow forest. You have '+kqDyeCount()+' of 3.')]);
    return say([L('Pichi domo','Ngürekafe ñi ñawe iñche. Küla kolü duamün.','Soy la hija de la tejedora. Necesito tres colores.','I am the weaver\'s daughter. I need three colours.'),
      N('«Mi madre teje y yo tiño. Pero en pukem las plantas de teñir se esconden: la raíz de relfün (rojo) en el humedal, la corteza de michay (amarillo) en la llanura del sur, los frutos de külon (morado) en el monte nevado. ¿Las buscamos, tú y yo?»','"My mother weaves and I dye. But in pukem the dye plants hide: relfün root (red) in the wetland, michay bark (yellow) on the southern plain, külon berries (purple) in the snow forest. Shall we look for them, you and I?"')],()=>
      choose({m:'kintu___',es:'Busquémoslas, tú y yo:',en:'Let\'s look for them, you and I:'},opts,v=>{
        if(v!=='kintuayu'){sfx('bad');return say([N(v==='kintunge'?'-nge es una orden: «búscalas tú». Ella quería ir contigo.':'-mu les habla a otros dos.',v==='kintunge'?'-nge is an order: "you look for them". She wanted to go with you.':'-mu speaks to two others.')],kqWdauTalk)}
        F.kq_dye_ask=1;persist();sfx('ok');say([L(nm(),'Kintuayu!','¡Busquémoslas, tú y yo!','Let\'s look for them, you and I!'),N('«Yo busco por el lof. Tú por fuera. Relfün, michay, külon.»','"I will look around the lof. You outside. Relfün, michay, külon."')])},true))}
  F.kq_dye_done=1;S.gold+=20;persist();
  gainPiwke([L('Pichi domo','Kelü, chod, kuñoll! Chaltu may.','¡Rojo, amarillo, morado! Gracias.','Red, yellow, purple! Thank you.'),N('Pone las tres ollas al fuego. Esa noche te da epu mari (20) ngülliw y una lana roja atada en un nudo: dentro hay algo que brilla.','She sets the three pots on the fire. That night she gives you epu mari (20) ngülliw and a red wool tied in a knot: inside is something that shines.')])}
function kqKonaTalk(){const F=S.flags;
  if(F.kq_wood_done)return say([L('Weche','Chaltu may! Rume wütreley.','¡Gracias! Hace mucho frío.','Thank you! It is very cold.'),N('El kona apila la leña junto a cada ruka.','The kona stacks firewood beside each ruka.')]);
  if(!F.liwen)return kyKonaTalk();
  if((F.kq_wood||0)<3){F.kq_wood_ask=1;persist();return say([L('Weche','Mamüll yelen. Kelluen?','Llevo leña. ¿Me ayudas?','I am carrying firewood. Will you help me?'),
    N('«En pukem las rukas comen leña como los perros comen carne. Hay atados secos en el monte, en la loma y en la llanura. Tráeme tres.» Llevas '+(F.kq_wood||0)+' de 3.','"In pukem the rukas eat firewood like dogs eat meat. There are dry bundles in the forest, on the hill and on the plain. Bring me three." You have '+(F.kq_wood||0)+' of 3.')])}
  const opts=kyShuf(['yeayu','yenge','yemu']).map(o=>({m:o,v:o}));
  say([L('Weche','Küla mamüll! Kümey.','¡Tres atados! Bien.','Three bundles! Good.'),N('«Pesan. ¿Cómo me dices «llevémoslos, tú y yo»?»','"They are heavy. How do you tell me "let\'s carry them, you and I"?"')],()=>
    choose({m:'ye___',es:'Llevémoslos, tú y yo:',en:'Let\'s carry them, you and I:'},opts,v=>{
      if(v!=='yeayu'){sfx('bad');return say([N(v==='yenge'?'-nge es «llévalos tú». Él se queda mirando.':'-mu les habla a otros dos.',v==='yenge'?'-nge is "you carry them". He just stares.':'-mu speaks to two others.')],kqKonaTalk)}
      F.kq_wood_done=1;S.gold+=30;persist();sfx('lvl');
      say([L(nm(),'Yeayu!','¡Llevémoslos, tú y yo!','Let\'s carry them, you and I!'),N('Reparten la leña entre las rukas. Al final el kona te da küla mari (30) ngülliw de su parte.','You share the firewood out among the rukas. At the end the kona gives you küla mari (30) ngülliw from his share.')])},true))}
function kqGirlTalk(){const F=S.flags;
  if(F.kq_hid_done)return say([L('Pichi domo','Ellkawaiñ!','¡Escondámonos todos!','Let\'s all hide!'),N('La niña corre detrás de sus dos hermanos alrededor de las rukas.','The girl runs after her two brothers around the rukas.')]);
  if(!F.liwen)return say([L('Pichi domo','Iney eymi?','¿Quién eres?','Who are you?')]);
  F.kq_hid_ask=1;persist();
  say([L('Pichi domo','Tañi epu wentru lamngen ellkawküleingu.','Mis dos hermanos están escondidos.','My two brothers are hiding.'),N('«Jugamos a escondernos y ahora no salen. Están juntos, detrás de las rukas de arriba. Diles que salgan... a los dos.»','"We are playing hide-and-seek and now they will not come out. They are together, behind the upper rukas. Tell them to come out... both of them."')])}
function kqHid2Talk(){const F=S.flags;
  if(F.kq_hid_done)return say([L('Pichi che','Tripamu!','¡Salgan!','Come out!')]);
  const opts=kyShuf(['tripamu','tripange','tripamün']).map(o=>({m:o,v:o}));
  say([N('Dos niños acurrucados detrás de la ruka, uno encima del otro, se tapan la boca. ¿Cómo les dices que salgan? A los dos.','Two boys curled up behind the ruka, one on top of the other, cover their mouths. How do you tell them to come out? Both of them.')],()=>
    choose({m:'tripa___',es:'¡Salgan! (a dos):',en:'Come out! (to two):'},opts,v=>{
      if(v!=='tripamu'){sfx('bad');return say([N(v==='tripange'?'-nge es a uno. Son dos.':'-mün es a tres o más. Son dos.',v==='tripange'?'-nge is to one. There are two.':'-mün is to three or more. There are two.')],kqHid2Talk)}
      F.kq_hid_done=1;S.gold+=20;persist();sfx('lvl');
      say([L(nm(),'Tripamu!','¡Salgan, los dos!','Come out, you two!'),N('Salen rodando y gritando. Te dejan epu mari (20) ngülliw que encontraron escondidos.','They come out tumbling and shouting. They leave you epu mari (20) ngülliw they found while hiding.')],
        ()=>{const e=ents.find(x=>x.id==='ky_hid2');if(e){e.fixed=0;e.path=[[e.x,e.y],[20,1],[12,1]]}})},true))}
function kqGranTalk(){const F=S.flags;
  if(F.kq_gran_done)return say([L('Papay','Ülkantuaiñ!','¡Cantemos todos!','Let\'s all sing!'),N('La anciana hila y canta, y media ruka canta con ella.','The old woman spins and sings, and half the ruka sings with her.')]);
  if(!F.ky_kom)return kyGrandmaTalk();
  const opts=kyShuf(['ülkantuaiñ','ülkantuayu','ülkantumün']).map(o=>({m:o,v:o}));
  say([L('Papay','Füwkülen... ülkantuaiñ?','Estoy hilando... ¿cantamos?','I am spinning... shall we sing?'),N('«Esta canción es de todos. Dilo bien: «cantemos, todos nosotros».»','"This song belongs to everyone. Say it right: "let\'s sing, all of us"."')],()=>
    choose({m:'ülkantu___',es:'Cantemos, todos nosotros:',en:'Let\'s sing, all of us:'},opts,v=>{
      if(v!=='ülkantuaiñ'){sfx('bad');return say([N(v==='ülkantuayu'?'-ayu somos dos. Aquí canta todo el lof.':'-mün es una orden a otros. Tú también cantas.',v==='ülkantuayu'?'-ayu is two of us. Here the whole lof sings.':'-mün is an order to others. You sing too.')],kqGranTalk)}
      F.kq_gran_done=1;persist();
      gainPiwke([L(nm(),'Ülkantuaiñ!','¡Cantemos todos!','Let\'s all sing!'),N('La anciana canta la canción de tu kuku, entera, y todos la siguen. Al final te pone en la mano algo rojo que guardaba en el huso.','The old woman sings your kuku\'s song, whole, and everyone follows. At the end she puts in your hand something red she kept in the spindle.')])},true))}
function kqLonkoTalk(){const F=S.flags;
  if(F.kimke&&!F.kq_lonko_ask&&!F.kq_lonko_done){F.kq_lonko_ask=1;persist();
    return say([L('Lonko','Weche, pu palife mew amunge.','Joven, ve donde los palife.','Young one, go to the palin players.'),N('«Diles de mi parte, a todos: ¡jueguen palín! El lof está triste y el palín alegra. Palitu... y tú sabrás cómo termina.»','"Tell them from me, all of them: play palin! The lof is sad and palin cheers it. Palitu... and you will know how it ends."')])}
  if(F.kq_lonko_ask&&!F.kq_lonko_done)return say([L('Lonko','Pu palife mew amunge.','Ve donde los palife.','Go to the palin players.')]);
  kyLonkoTalk()}
function kqPalinTalk(){const F=S.flags;
  if(F.kq_lonko_ask&&!F.kq_lonko_done){const opts=kyShuf(['palitumün','palitumu','palituayu']).map(o=>({m:o,v:o}));
    return say([L('Palife','Lonko chem pi?','¿Qué dice el lonko?','What does the lonko say?'),N('Los palife, cinco o seis, dejan los wiño y te miran. El lonko les manda, a todos: ¡jueguen palín!','The palin players, five or six of them, put down their wiño and look at you. The lonko tells them, all of them: play palin!')],()=>
      choose({m:'palitu___',es:'¡Jueguen palín! (a todos):',en:'Play palin! (to all):'},opts,v=>{
        if(v!=='palitumün'){sfx('bad');return say([N(v==='palitumu'?'-mu es a dos. Son cinco o seis.':'-ayu es «tú y yo». Es una orden del lonko a ellos.',v==='palitumu'?'-mu is to two. There are five or six.':'-ayu is "you and I". It is the lonko\'s order to them.')],kqPalinTalk)}
        F.kq_lonko_done=1;S.gold+=25;persist();sfx('lvl');
        say([L(nm(),'Palitumün!','¡Jueguen palín!','Play palin!'),N('Gritan, agarran los wiño y salen a la cancha. El palife mayor te da epu mari kechu (25) ngülliw «por traer la palabra del lonko».','They shout, grab their wiño and run onto the field. The eldest palife gives you epu mari kechu (25) ngülliw "for bringing the lonko\'s word".')])},true))}
  kyPalinTalk()}

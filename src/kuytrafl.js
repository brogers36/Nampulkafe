/* ============================================================
   Dec 21 (Brandon: "the lof in trafkintuwe should be more populated with both more rukas and people. Make more rukas
   enterable and maybe a couple mini quests.")
   Trafkintuwe gets four new rukas, and the old one by the post now opens: five rukas to enter, with the families who came
   to the trafkintu from the coast, the mountains and the plain lodging in them; and more people outside (a salt seller,
   a fisherwoman, the cook at the fire, an old man, children at play, a dog and a horse).
   Two mini quests, on grammar the player already knows:
     KÜLA METAWE  the potter's three jars, carried to three rukas; each time you hand one over you say "eluaeyu" (te daré),
                  the trade talk of Pewün II.
     TRIPAMÜN     a grandmother's grandchildren are hiding: one alone, two together, three in a heap. Tell each group to
                  come out: tripange (to one), tripamu (to two), tripamün (to three or more), as in Wente lof.
   New Mapudungun is kept to what the game already uses (mari mari, chaltu may, X nien, küla metawe); flagged in review.md.
   ============================================================ */
(function(){const L0=MAPS.kf_traf;if(!L0)return;L0.doors=Object.assign({},L0.doors||{});
  const RUKAS=[[9,3,1],[20,3,1],[6,10,1],[11,11,0],[23,11,1]];   // door x, y, new ruka
  const IDS=['kf_ruka1','kf_ruka2','kf_ruka3','kf_ruka4','kf_ruka5'];
  const NAMES=[['Metawefe ñi ruka','La ruka de la alfarera','The potter\'s ruka'],['Lafkenche ñi ruka','La ruka de la familia de la costa','The ruka of the coast family'],
    ['Pewenche ñi ruka','La ruka de la familia de la cordillera','The ruka of the mountain family'],['Lonko ñi ruka','La ruka del lonko','The lonko\'s ruka'],['Chuchu ñi ruka','La ruka de la abuela','The grandmother\'s ruka']];
  const ROWS=[['%%%%%%%%%%%%%%','%____________%','%_U__U____Z__%','%______F_____%','%____________%','%_U__________%','%____________%','%____________%','%%%%%%__%%%%%%'],
    ['%%%%%%%%%%%%%%','%____________%','%__Z______U__%','%______F_____%','%____________%','%____________%','%__________U_%','%____________%','%%%%%%__%%%%%%'],
    ['%%%%%%%%%%%%%%','%____________%','%_U_____Z____%','%______F_____%','%____________%','%_________U__%','%____________%','%____________%','%%%%%%__%%%%%%'],
    ['%%%%%%%%%%%%%%','%____________%','%__U____U__Z_%','%______F_____%','%____________%','%____________%','%_U__________%','%____________%','%%%%%%__%%%%%%'],
    ['%%%%%%%%%%%%%%','%____________%','%_Z_______U__%','%______F_____%','%____________%','%____________%','%____________%','%____________%','%%%%%%__%%%%%%']];
  RUKAS.forEach(([dx,dy,nw],k)=>{if(nw)for(const yy of [dy-1,dy])for(const xx of [dx-1,dx,dx+1])KYL_PUT('kf_traf',xx,yy,'R');
    const id=IDS[k];MAPS[id]=Object.assign({},MAPS.l_trawun,{region:L0.region,era:L0.era,bg:L0.bg,song:'lof',pal:'rukain',wall:'ruka',interior:1,floor:'_',w:14,h:9,
      chests:{},signs:{},stones:{},konew:{},doors:{},sbt:undefined,name:NAMES[k][0],g:{es:NAMES[k][1],en:NAMES[k][2]},rows:ROWS[k],edges:{down:{to:'kf_traf',x:dx,y:dy+1}},ents:[]});
    L0.doors[dx+','+dy]={to:id,x:6,y:7}})})();
/* ---------- the people outside ---------- */
MAPS.kf_traf.ents=(MAPS.kf_traf.ents||[]).concat([
  {id:'kf_salt',kind:'npc',look:'seller',x:13,y:2,dir:'down',fixed:1,talk:()=>say([L('Chadife','Chadi nien.','Tengo sal.','I have salt.'),N('Un hombre de la costa con un saco de sal gruesa. Mete la mano y te deja caer unos granos en la palma: «Pruébala. Esta es de las pozas de mi abuelo.»','A man from the coast with a sack of coarse salt. He dips his hand in and lets a few grains fall into your palm: "Taste it. This is from my grandfather\'s pans."')]),bub:['Chadi!','Lafken mew.']},
  {id:'kf_cook',kind:'npc',look:'cook',fem:1,x:18,y:4,dir:'left',fixed:1,talk:()=>say([L('Domo','Kofke nien.','Tengo pan.','I have bread.'),N('Una mujer tuesta kofke en la ceniza del fuego grande. Te pasa un pedazo caliente sin preguntar nada.','A woman toasts kofke in the ashes of the big fire. She hands you a hot piece without asking anything.')]),bub:['Kofke!','...']},
  {id:'kf_fishw',kind:'npc',look:'fisherw',fem:1,x:27,y:4,dir:'down',fixed:1,talk:()=>say([L('Domo','Challwa nien.','Tengo pescado.','I have fish.'),N('Trae un canasto de pescado seco colgado del hombro. «Por una bolsa de fün te doy tres», dice, y te muestra los dedos.','She carries a basket of dried fish on her shoulder. "For a bag of fün I will give you three," she says, and shows you her fingers.')]),bub:['Challwa!']},
  {id:'kf_oldman',kind:'npc',look:'elder',x:13,y:5,dir:'right',fixed:1,seated:1,talk:()=>say([L('Füchakeche','Mari mari.','Buenas.','Hello.'),N('Un anciano mira el fuego. «Cuando yo era niño venían de más lejos todavía: de más allá del volcán, con caballos cargados. Se quedaban cuatro días, y nadie se peleaba.»','An old man watches the fire. "When I was a boy they came from farther still: from beyond the volcano, with laden horses. They stayed four days, and nobody fought."')]),bub:['Kuyfi...']},
  {id:'kf_kid1',kind:'npc',look:'child',x:3,y:5,path:[[3,5],[8,5]],pause:50,talk:()=>say([L('Pichi wentru','Mari mari!','¡Buenas!','Hello!'),N('Un niño corre con un palo y una pelota de lana. No se detiene a conversar.','A boy runs with a stick and a ball of wool. He does not stop to talk.')]),bub:['Palin!']},
  {id:'kf_kid2',kind:'npc',look:'childf',fem:1,x:14,y:13,path:[[14,13],[20,13]],pause:60,talk:()=>say([L('Pichi domo','Mari mari!','¡Buenas!','Hello!'),N('Una niña cuenta los puestos del trafkintu con los dedos y se equivoca a propósito para empezar de nuevo.','A girl counts the trafkintu stalls on her fingers and gets it wrong on purpose so she can start again.')]),bub:['Kiñe, epu...']},
  {id:'kf_dog',kind:'npc',look:'dog',x:9,y:12,path:[[9,12],[14,12]],pause:70,talk:()=>say([L('Trewa','Wau!','¡Guau!','Woof!'),N('El perro de alguien. Huele tu bolsa por si llevas challwa.','Somebody\'s dog. It sniffs your bag in case you carry challwa.')])},
  {id:'kf_horse',kind:'animal',look:'kawellu',x:31,y:10,dir:'left',still:1,talk:()=>say([N('Un caballo cargado con fardos de lana de la cordillera. Mastica tranquilo mientras sus dueños comercian.','A horse laden with bales of wool from the mountains. It chews calmly while its owners trade.')])}]);
/* ---------- inside the rukas ---------- */
const KFR_P={
 kf_ruka1:[{id:'kf_pot',kind:'npc',look:'kuku',fem:1,x:5,y:4,dir:'down',fixed:1,talk:()=>kfPotTalk(),bub:['Metawe...']}],
 kf_ruka2:[{id:'kf_jar1p',kind:'npc',look:'fisher',x:4,y:4,dir:'right',fixed:1,talk:()=>kfJarTalk(1),bub:['Mari mari.']},
   {kind:'npc',look:'childf',fem:1,x:9,y:5,dir:'left',fixed:1,talk:()=>say([N('Una niña ordena conchas de choro por tamaño, de la más chica a la más grande.','A girl sorts mussel shells by size, from the smallest to the biggest.')]),bub:['...']}],
 kf_ruka3:[{id:'kf_jar2p',kind:'npc',look:'weaver',fem:1,x:5,y:4,dir:'down',act:'weave',fixed:1,talk:()=>kfJarTalk(2),bub:['Kal...']},
   {kind:'npc',look:'kona',x:10,y:4,dir:'left',fixed:1,talk:()=>say([N('Un muchacho pewenche afila un cuchillo. «Mañana volvemos a la cordillera», dice. «Allá ya está nevando.»','A young pewenche man sharpens a knife. "Tomorrow we go back to the mountains," he says. "It is already snowing there."')]),bub:['...']}],
 kf_ruka4:[{id:'kf_jar3p',kind:'npc',look:'kuku',fem:1,x:4,y:4,dir:'right',fixed:1,talk:()=>kfJarTalk(3),bub:['Mari mari.']},
   {kind:'npc',look:'child',x:9,y:5,dir:'left',fixed:1,seated:1,talk:()=>say([N('El nieto del lonko practica nudos con una cuerda, como los de los tratos cerrados del poste de afuera.','The lonko\'s grandson practices knots on a cord, like the knots of closed deals on the post outside.')]),bub:['...']}],
 kf_ruka5:[{id:'kf_chuchu',kind:'npc',look:'kuku',fem:1,x:6,y:4,dir:'down',fixed:1,talk:()=>kfChuchuTalk(),bub:['Pichikeche...']},
   {kind:'npc',look:'elder2',x:10,y:4,dir:'left',fixed:1,seated:1,talk:()=>say([N('El abuelo duerme sentado, con el sombrero sobre los ojos. Ronca con mucha dignidad.','The grandfather sleeps sitting up, his hat over his eyes. He snores with great dignity.')]),bub:['Zzz...']}]};
for(const id in KFR_P)if(MAPS[id])MAPS[id].ents=KFR_P[id];
/* ---------- KÜLA METAWE: the potter's three jars ---------- */
const KF_JAR_WHO=['','la familia de la costa','la familia de la cordillera','la esposa del lonko'],KF_JAR_WHO_EN=['','the coast family','the mountain family','the lonko\'s wife'];
function kfPotTalk(){const F=S.flags;
  if(F.kf_jar_done)return say([L('Metawefe','Chaltu may.','Gracias.','Thank you.'),N('Sigue alisando un cántaro nuevo con una piedra redonda.','She goes on smoothing a new jar with a round stone.')]);
  if(F.kf_jar&&F.kf_jar1&&F.kf_jar2&&F.kf_jar3){F.kf_jar_done=1;S.gold+=60;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('lvl');
    return say([L('Metawefe','Chaltu may!','¡Gracias!','Thank you!'),N('«Tres cántaros, tres rukas, y nadie se confundió de quién daba a quién.» Te da kayu mari (60) ngülliw y un lawen.','"Three jars, three rukas, and nobody got confused about who gave to whom." She gives you kayu mari (60) ngülliw and a lawen.')])}
  if(F.kf_jar){const left=[1,2,3].filter(i=>!F['kf_jar'+i]);return say([N('Te faltan '+left.length+': '+left.map(i=>KF_JAR_WHO[i]).join(', ')+'.','You still have '+left.length+' to deliver: '+left.map(i=>KF_JAR_WHO_EN[i]).join(', ')+'.')])}
  F.kf_jar=1;persist();sfx('pick');
  say([L('Metawefe','Küla metawe nien.','Tengo tres cántaros.','I have three jars.'),
    N('Una alfarera con las manos grises de greda. Tres familias le encargaron un cántaro para el viaje de vuelta: la de la costa, la de la cordillera y la esposa del lonko. «Yo no puedo dejar el horno. Llévaselos tú. Y al entregarlo, di bien quién da a quién.»','A potter, her hands grey with clay. Three families ordered a jar for the trip home: the coast family, the mountain family and the lonko\'s wife. "I cannot leave the kiln. Take them. And when you hand one over, say properly who gives to whom."')])}
function kfJarTalk(i){const F=S.flags;
  const idle=[[L('Wentru','Mari mari.','Buenas.','Hello.'),N('Un pescador de la costa remienda una red en la penumbra de la ruka.','A fisherman from the coast mends a net in the dim ruka.')],
    [L('Domo','Mari mari.','Buenas.','Hello.'),N('Una tejedora pewenche ovilla la lana que trajeron a cambiar.','A pewenche weaver winds the wool they brought to trade.')],
    [L('Kuse','Mari mari.','Buenas.','Hello.'),N('La esposa del lonko pela papas junto al fuego.','The lonko\'s wife peels potatoes by the fire.')]][i-1];
  if(!F.kf_jar||F['kf_jar'+i])return say(idle);
  kyAsk3({m:'Kiñe metawe ___',es:'Le entregas el cántaro: «te daré un cántaro».',en:'You hand over the jar: "I will give you a jar".'},
    [['eluaeyu','te daré','I will give you'],['eluaen','me darás','you will give me'],['eluafiñ','le daré','I will give him/her']],'eluaeyu',
    {eluaen:['-en es de ti a mí: «me darás». Tú le das: -eyu.','-en is from you to me: "you will give me". You are the one giving: -eyu.'],eluafiñ:['-fiñ es a una tercera persona: «le daré». Le hablas a quien recibe: -eyu.','-fiñ is to a third person: "I will give him/her". You are talking to the one who receives: -eyu.']},
    ()=>{F['kf_jar'+i]=1;persist();sfx('ok');const n=[1,2,3].filter(k=>F['kf_jar'+k]).length;
      say([L(nm(),'Kiñe metawe eluaeyu.','Te daré un cántaro.','I will give you a jar.'),L(i===3?'Kuse':i===2?'Domo':'Wentru','Chaltu may!','¡Gracias!','Thank you!'),
        N(n<3?'Cántaros entregados: '+n+' de 3.':'Los tres cántaros están entregados. Vuelve donde la alfarera.',n<3?'Jars delivered: '+n+' of 3.':'All three jars are delivered. Go back to the potter.')])})}
/* ---------- TRIPAMÜN: the hidden grandchildren ---------- */
const KF_HID=[{n:1,ok:'tripange',at:[[29,1]]},{n:2,ok:'tripamu',at:[[29,10],[29,11]]},{n:3,ok:'tripamün',at:[[1,12],[1,13],[2,13]]}];
MAPS.kf_traf.ents=MAPS.kf_traf.ents.concat(KF_HID.flatMap((g,gi)=>g.at.map(([x,y],k)=>({id:'kf_hid'+gi+'_'+k,kind:'npc',look:k%2?'childf':'child',fem:k%2,x,y,dir:'down',fixed:1,req:'kf_hid_ask',
  when:()=>!S.flags['kf_hid'+gi],talk:()=>kfHidTalk(gi),bub:['...']}))));
function kfChuchuTalk(){const F=S.flags,found=[0,1,2].filter(i=>F['kf_hid'+i]).length;
  if(F.kf_hid_done)return say([L('Kuse','Chaltu may.','Gracias.','Thank you.'),N('Los seis nietos comen kofke en fila, contados.','The six grandchildren eat kofke in a row, counted.')]);
  if(F.kf_hid_ask&&found>=3){F.kf_hid_done=1;S.gold+=50;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('lvl');
    return say([L('Kuse','Chaltu may!','¡Gracias!','Thank you!'),N('«Seis. Están los seis.» Te da kechu mari (50) ngülliw y un lawen, y a cada nieto un coscorrón muy suave.','"Six. All six are here." She gives you kechu mari (50) ngülliw and a lawen, and each grandchild a very gentle rap on the head.')])}
  if(F.kf_hid_ask)return say([N('«Faltan '+(3-found)+'. Uno se esconde solo, dos juntos, y tres amontonados, siempre. Dile a cada grupo que salga, bien dicho: a uno, a dos, o a tres o más.»','"'+(3-found)+' groups are still missing. One always hides alone, two together, and three in a heap. Tell each group to come out, said right: to one, to two, or to three or more."')]);
  F.kf_hid_ask=1;persist();sfx('pick');
  say([L('Kuse','Mari mari.','Buenas.','Hello.'),N('Una abuela cuenta con los dedos y no le alcanzan. «Mis seis nietos se escondieron por todo el trafkintu. Uno se esconde solo, dos juntos, y tres amontonados, siempre. Dile a cada grupo que salga, y diles bien: a uno, a dos, o a tres o más.»','A grandmother counts on her fingers and runs out. "My six grandchildren have hidden all over the trafkintu ground. One always hides alone, two together, and three in a heap. Tell each group to come out, and say it right: to one, to two, or to three or more."')])}
function kfHidTalk(gi){const F=S.flags,g=KF_HID[gi];if(F['kf_hid'+gi])return;
  const desc=[['Un niño solo, agachado entre los árboles, aguanta la risa.','A boy alone, crouched among the trees, holds back a laugh.'],['Dos niños detrás de los árboles, uno encima del otro, se tapan la boca.','Two children behind the trees, one on top of the other, cover their mouths.'],['Tres niños amontonados en el rincón, con un makuñ encima, creen que nadie los ve.','Three children heaped in the corner under a makuñ think nobody can see them.']][gi];
  const why={tripange:['-nge es a uno.','-nge is to one.'],tripamu:['-mu es a dos.','-mu is to two.'],tripamün:['-mün es a tres o más.','-mün is to three or more.']};
  const w={};for(const k in why)if(k!==g.ok)w[k]=[why[k][0]+' Cuenta cuántos son.',why[k][1]+' Count how many there are.'];
  say([N(desc[0],desc[1])],()=>kyAsk3({m:'tripa___',es:'¡Sal! / ¡Salgan! — '+g.n+' niño'+(g.n>1?'s':''),en:'Come out! — '+g.n+' child'+(g.n>1?'ren':'')},
    [['tripange','sal (a uno)','come out (to one)'],['tripamu','salgan (a dos)','come out (to two)'],['tripamün','salgan (a tres o más)','come out (to three or more)']],g.ok,w,
    ()=>{F['kf_hid'+gi]=1;persist();sfx('ok');const n=[0,1,2].filter(i=>F['kf_hid'+i]).length;
      say([L(nm(),g.ok[0].toUpperCase()+g.ok.slice(1)+'!','¡'+(g.n>1?'Salgan':'Sal')+'!','Come out!'),N((g.n>1?'Salen corriendo':'Sale corriendo')+' hacia la ruka de la abuela. Grupos encontrados: '+n+' de 3.',(g.n>1?'They run':'He runs')+' off to the grandmother\'s ruka. Groups found: '+n+' of 3.')],
        ()=>{ents=ents.filter(e=>!(e.id&&e.id.indexOf('kf_hid'+gi+'_')===0))})}))}
/* the purple arrows of the optional tasks */
if(typeof KQM!=='undefined'){
  KQM.kf_pot=F=>!F.kf_jar_done&&(!F.kf_jar||(F.kf_jar1&&F.kf_jar2&&F.kf_jar3));
  KQM.kf_jar1p=F=>F.kf_jar&&!F.kf_jar1;KQM.kf_jar2p=F=>F.kf_jar&&!F.kf_jar2;KQM.kf_jar3p=F=>F.kf_jar&&!F.kf_jar3;
  KQM.kf_chuchu=F=>!F.kf_hid_done&&(!F.kf_hid_ask||(F.kf_hid0&&F.kf_hid1&&F.kf_hid2));
  for(const k of ['kf_pot','kf_jar1p','kf_jar2p','kf_jar3p','kf_chuchu'])KQS.add(k)}
/* the hidden grandchildren leave once found */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(id==='kf_traf')ents=ents.filter(e=>!e.when||e.when());return r}}
/* Dec 21 (Brandon: "some of the overworld enemy sprites in Lüpümngechi lelfün are glitchy when they move"):
   1) the kachilla's walk sheet has two different drawings in it (frames 1-2 with dark hair, 3-4 with light hair), so it
      flickered between them at every step: it now walks on its first two frames only, the ones that match its battle look;
   2) every walk frame is loaded at the start, so the first steps in a new direction no longer flash the standing sprite
      while the frame loads. */
{const _kf=kwFrame;kwFrame=function(t,sz,d,i,flip){if(t==='kachilla')i=i%2;return _kf.call(this,t,sz,d,i,flip)}}
if(typeof KWALK!=='undefined')setTimeout(()=>{for(const t in KWALK)for(const sk in KWALK[t])for(const d in KWALK[t][sk])KWALK[t][sk][d].forEach((u,i)=>{const key=t+sk+d+i;if(!KWI[key]){const im=new Image();im.src=u;KWI[key]=im}})},1500);

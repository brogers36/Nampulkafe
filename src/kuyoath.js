/* ============================================================
   KUYFI MAPU: KUYFI KUYFI, THE TIME BEFORE (Dec 11)
   The woman of the first oath. The carved stone by the frozen lake told it: in a time when children were beaten at school for
   speaking, a mother swore out loud that hers would never speak, so they would never be beaten. She did it out of love, and
   because she said it with words it had the strength of words: the first lan kewün, the first dead tongue in a house. From
   that oath the fog rose. Her name was Kallfüray ⚠. What the fog made of her is Langümkewünfe (Kewün Newen's drawings).
   After Mangiñ the river falls to its bed, and there lies an older stone with a whirl. It pulls the hero further back, alone,
   to Kallfüray's lof by the river. The player tries to save her (brings her children home, asks her to let them speak, gives
   the youngest a cord with a word on it) and fails, by design: that night she swears the oath anyway, the fog takes her shape,
   and the fight against it cannot be won: it gathers itself again while she means what she said, and then it rises into the
   tower. What the hero learns there is what Ngoymalchefe is made of, and how it can be undone (not by fighting).
   Flags: kz_* during the episode; ky_oath_done and ky_pewun1_done at the end.
   ============================================================ */
/* ---------- Langümkewünfe's drawings: frames for the battle and for the panel ---------- */
const KYLGI={};
if(typeof KYLG!=='undefined')for(const k in KYLG){const mk=u=>{const i=new Image();i.src=u;return i};KYLGI[k]=Array.isArray(KYLG[k])?KYLG[k].map(mk):mk(KYLG[k])}
{const put=()=>{if(typeof GEMI==='undefined'||!KYLGI.idle||!KYLGI.idle[0].complete||!KYLGI.idle[0].naturalWidth)return setTimeout(put,300);
  const f=KYLGI.idle[0];GEMI.en.langum=f;GEMI.idl.langum=KYLGI.idle;if(GEMI.mp)GEMI.mp.langum=f;if(GEMI.mm)GEMI.mm.langum=f;
  if(typeof GEMD!=='undefined'){GEMD.sz=GEMD.sz||{};GEMD.sz.langum={cw:f.naturalWidth+6,ch:f.naturalHeight+4,bw:f.naturalWidth,bh:f.naturalHeight}}};setTimeout(put,0)}
ET.langum={name:'Langümkewünfe',hp:40,atk:9,xp:0,gold:[0,0],boss:true,bs:120,spres:1,oath:1};
KY_HABIT.langum={r:'dungu',pre:'',es:'No tiene palabras propias.',en:'It has no words of its own.'};
/* a panel shot: frames played once, then the last one held; or one large still */
KY_SHOT.frames=function(g,t,sh){const m=kyCMood(sh.boss||'awkin');kyCBg(g,m);const fr=sh.fr||[],n=fr.length;if(!n)return;
  const i=Math.min(n-1,Math.floor(t*(sh.fps||7))),im=fr[i];if(!im||!im.naturalWidth)return;
  const k=sh.k||Math.min(320/im.naturalHeight,560/im.naturalWidth);g.imageSmoothingEnabled=!!sh.smooth;
  kyCGlow(g,320,200,170,m.glow,.18+.08*Math.sin(t*2));
  const w=im.naturalWidth*k,h=im.naturalHeight*k;g.drawImage(im,Math.round(320-w/2),Math.round(345-h),Math.round(w),Math.round(h))};
KY_CMOOD.langum={bg:'#24142c',glow:'190,150,255',mote:'motes'};

/* Gemini's illustrations of the time before, when they are in src/kuypanels.js (ilu_kz_river, ilu_kz_oath, ilu_kz_fog, ilu_kz_tower) */
function kzPan(key,fb){if(typeof kyCImg==='function'&&kyCImg(key))return kyCine({kind:'still',img:key,boss:'langum',mood:'motes',dir:1});if(fb)fb()}
/* ---------- the maps of the time before ---------- */
WXT.kuyfi2=[['antu',6],['tromu',1]];
const KYZ={floor:'.',bg:'field',pal:'nagche',wxk:'kuyfi2',trees:'koyam',era:'past',region:'kuyfi2',song:'pewLof',solo:1};
const KZ_NOWAY=[N('Más allá no hay nada que reconozcas. El remolino te trajo aquí; aquí es donde tienes que estar.','Beyond this there is nothing you recognize. The whirl brought you here; this is where you have to be.')];
kyMap('kz_lof',Object.assign({},KYZ,{name:'Kuyfi kuyfi',g:{es:'Un lof junto al río, mucho antes',en:'A lof by the river, long before'},
  edges:{left:{req:'_never',reqMsg:KZ_NOWAY},right:{req:'_never',reqMsg:KZ_NOWAY},up:{req:'_never',reqMsg:KZ_NOWAY},down:{req:'_never',reqMsg:KZ_NOWAY}},
  doors:{'5,4':{to:'kz_ruka',x:6,y:7}},
  signs:{'28,2':()=>say([N('Desde aquí se ve, al otro lado del río, una casa de tablas con una cruz y una campana. De ahí vuelven los niños por las tardes, callados.','From here you can see, across the river, a house of boards with a cross and a bell. The children come back from there in the afternoons, silent.')])},
  ents:[{id:'kz_kall',kind:'npc',look:'weaver',fem:1,x:6,y:6,dir:'down',fixed:1,talk:()=>kzKallTalk(),bub:['Tañi pu püñeñ...','Chew müley?']},
    {id:'kz_elder',kind:'npc',look:'elder',x:16,y:7,dir:'up',fixed:1,seated:1,talk:()=>kzElderTalk(),bub:['Kuyfi...','Amulepe.']},
    {id:'kz_neigh',kind:'npc',look:'cook',fem:1,x:24,y:6,act:'cook',fixed:1,talk:()=>say([L('Lamngen','Fey chi ruka mew, pu pichikeche dungulay. Dungule, trawatrawngekey.','En esa casa, los niños no hablan. Si hablan, les pegan.','In that house the children do not speak. If they speak, they are beaten.'),N('Señala con la barbilla, sin mirar, hacia el otro lado del río.','She points with her chin, without looking, across the river.')]),bub:['Iyael...']},
    {id:'kz_ch1',kind:'npc',look:'child',x:24,y:10,path:[[24,10],[27,10]],pause:60,talk:()=>kzKidsTalk(),bub:['Ülkantuan!','Ko!']},
    {id:'kz_ch2',kind:'npc',look:'childf',fem:1,x:26,y:9,path:[[26,9],[22,9]],pause:50,talk:()=>kzKidsTalk(),bub:['Inche ka!','Challwa!']},
    {id:'kz_ch1r',kind:'npc',look:'child',x:4,y:7,fixed:1,dir:'right',talk:()=>say([L('Antü','Wüle kimeltuwe mew amuan...','Mañana iré a la escuela...','Tomorrow I will go to the school...'),N('Lo dice mirando el suelo.','He says it looking at the ground.')]),bub:['...']},
    {id:'kz_ch2r',kind:'npc',look:'childf',fem:1,x:8,y:7,fixed:1,dir:'left',talk:()=>kzYoungTalk(),bub:['Chem am?','Amulepe...']}]}));
kyMap('kz_ruka',Object.assign({},MAPS.l_ruka1,{region:'kuyfi2',era:'past',name:'Kallfüray ñi ruka',g:{es:'La ruka de Kallfüray',en:'Kallfüray\'s ruka'},chests:{},solo:1,edges:{down:{to:'kz_lof',x:5,y:5}},ents:[{id:'kz_kall2',kind:'npc',look:'weaver',fem:1,x:7,y:4,dir:'down',fixed:1,seated:1,talk:()=>say([L('Kallfüray','...','...','...')]),bub:['...']},{id:'kz_ch1n',kind:'npc',look:'child',x:5,y:5,dir:'right',fixed:1,seated:1,talk:()=>say([L('Antü','...','...','...'),N('Esconde las manos.','He hides his hands.')])},{id:'kz_ch2n',kind:'npc',look:'childf',fem:1,x:9,y:5,dir:'left',fixed:1,seated:1,talk:()=>say([L('Ayün','...','...','...'),N('Aprieta algo en el puño.','She squeezes something in her fist.')])}]}));
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(!F)return r;
  if(id==='kz_lof'){if(F.kz_kids)ents=ents.filter(e=>e.id!=='kz_ch1'&&e.id!=='kz_ch2');else ents=ents.filter(e=>e.id!=='kz_ch1r'&&e.id!=='kz_ch2r')}
  if(id==='kv_leufu'&&F.ky_mangin&&!F.ky_oath_done&&grid[10])grid[10][21]='Ω';
  return r}}
/* the whirl stone in the riverbed */
var TILEX=TILEX||{};
TILEX['Ω']={draw(c,X,Y){R(c,X+1,Y+4,14,11,'#4a4650');R(c,X+2,Y+5,12,9,'#6a6672');
    const a=(frame/12)%(Math.PI*2);for(let i=0;i<10;i++){const r=1+i*.55,x=X+8+Math.cos(a+i*.7)*r,y=Y+9+Math.sin(a+i*.7)*r*.7;R(c,Math.round(x),Math.round(y),1,1,i%2?'#c8b8ff':'#8a78d8')}},
  act(){const F=S.flags;if(!F.ky_mangin)return;
    say([N('En el lecho del río, donde antes corría el agua, hay una piedra más vieja que cualquier otra que hayas visto. Tiene tallada una mujer con dos niños y, encima, un remolino que no está quieto: gira.','In the riverbed, where the water used to run, lies a stone older than any you have seen. Carved on it is a woman with two children and, above them, a whirl that is not still: it turns.'),
      L('Liwen','Fey ta kuyfi kura. Ngoymalchefe ñi wüne wefün?','Es una piedra antigua. ¿La primera aparición de Ngoymalchefe?','It is an old stone. Ngoymalchefe\'s first appearance?'),
      N('Te acercas. El remolino te toma de la mano, como el de la cueva del olvido. Liwen grita tu nombre, y la voz se le estira como un hilo.','You come closer. The whirl takes you by the hand, like the one in the cave of forgetting. Liwen calls your name, and her voice stretches out like a thread.')],kzStart)}};
function kzStart(){const F=S.flags;F.kz_on=1;F.ky_solo_kz_lof=1;F.ky_solo_kz_ruka=1;persist();sfx('enc');
  const go=()=>{loadMap('kz_lof',15,8);setTimeout(()=>say([{...N('Caes de pie, en un verano que no conoces. Hace calor; huele a humo y a pasto seco. Junto al río, unos niños gritan y se ríen en mapudungun, fuerte, como si nadie pudiera oírlos.','You land on your feet, in a summer you do not know. It is warm; it smells of smoke and dry grass. By the river some children shout and laugh in Mapudungun, loudly, as if no one could hear them.'),fx:()=>kzPan('ilu_kz_river')},
    N('Liwen no está. Aquí estás '+kySolo()+': «Dungun», «-chi · Femchi» y «-pe · Mütrümün».','Liwen is not here. Here you are alone: «Dungun», «-chi · Femchi» and «-pe · Mütrümün».'),
    N('En la piedra del río había una mujer con dos niños. Si es aquí donde empezó todo... quizá todavía se pueda impedir.','On the river stone there was a woman with two children. If this is where it all began... maybe it can still be stopped.')]),400)};
  if(typeof kyTimeTravel==='function')kyTimeTravel(go);else go()}
/* ---------- the people of the time before ---------- */
function kzKallTalk(){const F=S.flags;
  if(!F.kz_kids){F.kz_kask=1;persist();
    return say([L('Kallfüray','Tañi epu pichikeche... chew müley?','Mis dos niños... ¿dónde están?','My two children... where are they?'),
      N('Una mujer joven, con un telar a medio hacer, mira hacia el río. «Hoy no fueron a la escuela de los padres. Se fueron al río a jugar. Si los ven hablando así, a gritos... Tráemelos, por favor.»','A young woman, with a loom half done, looks toward the river. "Today they did not go to the fathers\' school. They went to the river to play. If they are seen talking like that, shouting... Bring them to me, please."')])}
  if(!F.kz_plead){const ask=()=>choose({m:'___ tami pu püñeñ.',es:'Dile: «Que tus hijos hablen.»',en:'Tell her: "Let your children speak."'},kyShuf(['Dungupe','Dungulayay','Dunguayu']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
      if(v==='Dungulayay'){sfx('bad');return say([N('Se te hiela la boca antes de terminar la palabra. «No hablarán»: eso es justo lo que no quieres que diga.','Your mouth freezes before you finish the word. "They will not speak": that is exactly what you do not want her to say.')],ask)}
      if(v!=='Dungupe'){sfx('bad');return say([N('Dunguayu es «hablemos, tú y yo». Es de sus hijos de quien hablas: -pe.','Dunguayu is "let\'s talk, you and I". It is her children you mean: -pe.')],ask)}
      F.kz_plead=1;persist();sfx('ok');
      say([L(S.name,'Dungupe tami pu püñeñ.','Que tus hijos hablen.','Let your children speak.'),
        N('Kallfüray te mira largo rato. Por un momento parece que sí.','Kallfüray looks at you for a long while. For a moment it seems she will.'),
        L('Kallfüray','Petu kimlan.','Todavía no sé.','I do not know yet.'),
        N('«Tú no sabes cómo vuelven. Con las manos hinchadas. Sin querer contar por qué.» Vuelve al telar, pero no teje.','"You do not know how they come back. With swollen hands. Not wanting to say why." She turns back to the loom, but she does not weave.')])},true);
    return say([L('Kallfüray','Chaltu may.','Gracias.','Thank you.'),
      N('Abraza a los dos niños y los manda adentro. Después, bajito: «Ayer al mayor le pegaron en las manos, en la escuela, por decir una palabra nuestra. Una sola. He pensado... si nunca la dicen, nunca les van a pegar.»','She hugs the two children and sends them inside. Then, quietly: "Yesterday they beat the older one on the hands, at the school, for saying a word of ours. Just one. I have been thinking... if they never say it, they will never be beaten."'),
      N('Esto es lo que contaba la piedra. Todavía no lo ha dicho. Todavía hay tiempo.','This is what the stone told. She has not said it yet. There is still time.')],ask)}
  if(!F.kz_thread)return say([L('Kallfüray','Petu kimlan...','Todavía no sé...','I do not know yet...'),N('Mira hacia el otro lado del río.','She looks across the river.')]);
  return say([L('Kallfüray','Pun mew akuy. Konpaymi.','Llegó la noche. Entra.','Night has come. Come in.'),N('El sol se esconde detrás del cerro. Kallfüray te hace pasar a su ruka.','The sun sets behind the hill. Kallfüray lets you into her ruka.')],kzNight)}
function kzKidsTalk(){const F=S.flags;if(!F.kz_kask)return say([L('Pichiche','Inche dunguken! Inche ka ülkantuken!','¡Yo hablo! ¡Y yo también canto!','I speak! And I sing too!'),N('Dos niños juegan en la orilla, gritándose en mapudungun, felices.','Two children play on the bank, shouting to each other in Mapudungun, happy.')]);
  const ask=()=>choose({m:'Küpa___!',es:'Llámalos a los dos: «¡vengan!»',en:'Call them both: "come!"'},kyShuf(['küpamu','küpange','küpayu']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
    if(v!=='küpamu'){sfx('bad');return say([N(v==='küpange'?'-nge le habla a uno solo, y se queda el otro.':'-ayu es «tú y yo». Son ellos dos los que vienen: -mu.',v==='küpange'?'-nge speaks to just one, and the other stays.':'-ayu is "you and I". It is the two of them who come: -mu.')],ask)}
    F.kz_kids=1;persist();sfx('ok');
    say([L(S.name,'Küpamu! Tami ñuke kintuenew.','¡Vengan los dos! Su mamá los busca.','Come, you two! Your mother is looking for you.'),
      L('Ayün','Ñuke? Feley!','¿Mamá? ¡Bueno!','Mom? All right!'),N('La niña chica se llama Ayün; el mayor, Antü. Corren delante de ti hasta la ruka, mojados hasta las rodillas.','The little girl is called Ayün; the older one, Antü. They run ahead of you to the ruka, wet to the knees.')],()=>loadMap('kz_lof',P.x,P.y,true))},true);
  say([N('Los dos niños se esconden detrás de una piedra al verte, riéndose. Son dos: -mu les habla a dos.','The two children hide behind a rock when they see you, laughing. They are two: -mu speaks to two.')],ask)}
function kzElderTalk(){const F=S.flags;
  if(!F.kz_kids)return say([L('Füchakeche','Kuyfi mew, kom che dungukefuy.','Antes, toda la gente hablaba.','Before, all the people spoke.'),N('Un viejo junto al fuego, tallando un palo. No te pregunta de dónde vienes.','An old man by the fire, carving a stick. He does not ask where you come from.')]);
  if(!F.kz_cord){F.kz_cord=1;persist();sfx('pick');
    return say([L('Füchakeche','Dungun fün reke ngey.','La palabra es como la semilla.','A word is like a seed.'),
      N('«Si la guardas, aunque sea enterrada, aunque sea un invierno entero, brota. Toma.» Te da un cordón tejido, rojo y negro, con un nudo en la punta. «Para alguien que tenga que guardar una palabra. Con el nudo se dice: Amulepe. Que siga.»','"If you keep it, even buried, even a whole winter, it sprouts. Here." He gives you a woven cord, red and black, with a knot at the end. "For someone who has to keep a word. With the knot one says: Amulepe. May it go on."')])}
  return say([L('Füchakeche','Amulepe.','Que siga.','May it go on.'),N('Sigue tallando.','He goes on carving.')])}
function kzYoungTalk(){const F=S.flags;if(!F.kz_cord||F.kz_thread)return say([L('Ayün',F.kz_thread?'Amulepe...':'Chem am tami pu dungu?',F.kz_thread?'Que siga...':'¿Qué palabras son las tuyas?',F.kz_thread?'May it go on...':'What words are yours?'),N(F.kz_thread?'Ayün aprieta el cordón en el puño y lo esconde en la manga.':'La niña chica te mira con curiosidad.',F.kz_thread?'Ayün squeezes the cord in her fist and hides it in her sleeve.':'The little girl looks at you curiously.')]);
  const ask=()=>choose({m:'___',es:'Dile la palabra del nudo, «que siga»:',en:'Tell her the word of the knot, "may it go on":'},kyShuf(['Amulepe','Amuley','Amulay']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
    if(v!=='Amulepe'){sfx('bad');return say([N(v==='Amuley'?'Amuley es «sigue». El nudo lo pide: -pe.':'Amulay es «no fue».',v==='Amuley'?'Amuley is "it goes on". The knot asks for it: -pe.':'Amulay is "it did not go".')],ask)}
    F.kz_thread=1;persist();sfx('lvl');
    say([L('Ayün','Amulepe.','Que siga.','May it go on.'),N('Lo repite despacio, tocando el nudo. Después lo esconde en la manga, como un secreto. «No le voy a decir a nadie», susurra. «Pero no me voy a olvidar.»','She repeats it slowly, touching the knot. Then she hides it in her sleeve, like a secret. "I will not tell anyone," she whispers. "But I will not forget."')])},true);
  say([N('Le das el cordón a Ayün. Lo mira, lo da vuelta. «¿Qué dice el nudo?»','You give Ayün the cord. She looks at it, turns it over. "What does the knot say?"')],ask)}
/* ---------- the night, the oath, the fight that cannot be won ---------- */
function kzNight(){const F=S.flags;loadMap('kz_ruka',6,5);
  setTimeout(()=>say([N('Es de noche. El fuego del centro de la ruka ilumina las caras. Antü, el mayor, está sentado lejos del fuego, con las manos escondidas. Cuando Kallfüray se las toma, las tiene hinchadas.','It is night. The fire in the middle of the ruka lights the faces. Antü, the older one, sits away from the fire, his hands hidden. When Kallfüray takes them, they are swollen.'),
    N('Nadie dice nada por un rato largo. Después Kallfüray se arrodilla delante de sus hijos, les pone una mano sobre cada boca, y habla. No te habla a ti. Le habla a la noche.','No one says anything for a long while. Then Kallfüray kneels in front of her children, puts a hand over each mouth, and speaks. She is not speaking to you. She is speaking to the night.'),
    {...L('Kallfüray','Dungulayay tañi pu püñeñ. Dungulayay, ka ñi pu püñeñ ñi pu püñeñ.','Mis hijos no hablarán. No hablarán, ni los hijos de mis hijos.','My children will not speak. They will not speak, nor my children\'s children.'),fx:()=>kzPan('ilu_kz_oath')}],()=>{
      const ask=()=>choose({m:'___!',es:'¡Detenla!',en:'Stop her!'},[{m:'Dungupe!',g:G(N('¡que hablen!','let them speak!')),v:1},{m:'Femkilnge!',g:G(N('¡no lo hagas!','don\'t do it!')),v:2},{m:'Ayükefiñ tami pu püñeñ!',g:G(N('¡quiero a tus hijos!','I love your children!')),v:3}],v=>{if(v===null)return ask();
        say([L(S.name,['','Dungupe!','Femkilnge!','Ayükefiñ tami pu püñeñ!'][v],'…','…'),
          N('No te oye. Nadie puede oír a alguien que todavía no ha nacido. Las palabras que dijo se quedan en el aire, y no se van: se juntan, se espesan, se vuelven niebla.','She does not hear you. No one can hear someone who has not been born yet. The words she spoke stay in the air, and do not go: they gather, thicken, turn to fog.'),
          {...N('La niebla sale de su boca y toma su forma: una mujer alta, de humo negro, con una cara blanca como una máscara y un cordón tejido que le da vueltas alrededor, apretado como una promesa.','The fog comes out of her mouth and takes her shape: a tall woman of black smoke, with a face white as a mask and a woven cord wound around her, tight as a promise.'),fx:()=>kzPan('ilu_kz_fog')}],()=>{kyHidePanel();startBattle(['langum'],{boss:1,lgOath:1,post:()=>{}})})},true);ask()}),400)}
{const _v=victory;victory=function(){
  if(B&&B.o&&B.o.lgOath){const e=B.en.find(x=>x.t==='langum');B.lgN=(B.lgN||0)+1;
    if(B.lgN===1){e.dead=false;e.fadeT=0;e.hp=e.max;e.hit=0;
      kyCine({kind:'frames',fr:KYLGI.reform,fps:6,boss:'langum',mood:'motes',id:'lg_reform'});
      return say([N('La niebla se deshace... y vuelve a juntarse, entera, como si no la hubieras tocado.','The fog comes apart... and gathers again, whole, as if you had never touched it.'),
        N('Está hecha de lo que ella dijo. Mientras ella lo diga en serio, no se puede romper.','It is made of what she said. While she means it, it cannot be broken.')],()=>{kyHidePanel();battleMenu()})}
    e.dead=false;e.fadeT=0;e.hp=e.max;
    kyCine({kind:'frames',fr:KYLGI.futra,fps:5,boss:'langum',mood:'motes',id:'lg_futra'});
    return say([N('Esta vez no se deshace. Se estira hacia arriba. El cordón se multiplica en anillos, uno sobre otro, y la mujer de humo se vuelve piedra, y la piedra se vuelve torre.','This time it does not come apart. It stretches upward. The cord multiplies into rings, one above another, and the woman of smoke turns to stone, and the stone to a tower.'),
      {...N('En el centro de la torre, encerrada en un círculo de luz, queda una cara. No es la cara de la niebla. Es la de Kallfüray, con la boca abierta, como si todavía estuviera hablando.','At the center of the tower, shut in a ring of light, a face remains. It is not the face of the fog. It is Kallfüray\'s, mouth open, as if she were still speaking.'),fx:()=>kyCine({kind:'frames',fr:[KYLGI.front],fps:1,smooth:1,boss:'langum',mood:'motes',id:'lg_front'})}],()=>{endBattle('story');kzTruth()})}
  return _v.apply(this,arguments)}}
function kzTruth(){const F=S.flags;mode='map';
  const side=()=>kzPan('ilu_kz_tower',()=>kyCine({kind:'frames',fr:[KYLGI.side],fps:1,smooth:1,boss:'langum',mood:'motes',id:'lg_side'}));
  const l=[{...N('Antü y Ayün corren hacia su madre. Ayün enrolla el cordón en los anillos y tira con todo el cuerpo; Antü la agarra de la ropa para que no se la lleven. Los dos gritan: «Ñuke! Ñuke!». El cordón se pone tenso... y los anillos se cierran igual.','Antü and Ayün run to their mother. Ayün winds the cord around the rings and pulls with her whole body; Antü grabs her clothes so they cannot take her. Both of them shout: "Ñuke! Ñuke!". The cord goes taut... and the rings close all the same.'),fx:()=>kzPan('ilu_kz_tower_frantic',side)},   /* Dec 12: the children trying */
    {...N('La torre no te ataca. No le haces falta. Te mira con la cara de Kallfüray, y lo entiendes de golpe, como se entiende una palabra que siempre supiste.','The tower does not attack you. It does not need you. It looks at you with Kallfüray\'s face, and you understand all at once, the way one understands a word one always knew.'),fx:()=>kzPan('ilu_kz_tower',side)},
    N('Ngoymalchefe no tiene cuerpo propio ni palabras propias. Su cuerpo son juramentos: cada anillo de esa torre es un «no hablarán» dicho en una casa, para proteger a un niño. El de Kallfüray es el primero, el del centro. Sobre él se fueron enrollando todos los demás.','Ngoymalchefe has no body of its own and no words of its own. Its body is oaths: each ring of that tower is a "they will not speak" said in a house, to protect a child. Kallfüray\'s is the first, the one at the center. All the others were wound on top of it.'),
    N('Lo que lo mantiene unido no es odio. Es amor con miedo. Por eso pelearle no sirve: cada golpe que le das, ella lo sigue queriendo decir, y la niebla vuelve a juntarse. Y por eso tampoco se puede cambiar lo que pasó: tú lo intentaste, y la torre creció.','What holds it together is not hatred. It is love with fear in it. That is why fighting it does not work: with every blow you land, she still means what she said, and the fog gathers again. And that is why what happened cannot be changed: you tried, and the tower grew.'),
    N('La cara del centro no es su cara: es la voz de ella, presa. Ngoymalchefe habla con esa voz porque no tiene otra. Si esa voz dijera lo contrario, con el mismo amor, el anillo del centro se soltaría, y todos los que se enrollaron encima.','The face at the center is not its face: it is her voice, imprisoned. Ngoymalchefe speaks with that voice because it has no other. If that voice said the opposite, with the same love, the center ring would come loose, and all those wound on top of it.'),
    N('Pero un juramento no se deshace desde afuera. Solo puede contestarlo alguien del mismo hilo: la hija de la hija de la hija. Alguien que le hable a ella en su lengua, la que juró que nadie hablaría, y le diga: Dungupe. Que hablen.','But an oath cannot be undone from outside. Only someone from the same thread can answer it: the daughter of the daughter of the daughter. Someone who speaks to her in her language, the one she swore no one would speak, and tells her: Dungupe. Let them speak.'),
    N('Y es largo en el tiempo, como decía la piedra de la loma. La golpeaste aquí, y se corre por su propio largo: hacia tu primavera, hacia tu presente, hacia la ciudad de torres del mañana. Allá es más grande. Allá también está su cara.','And it is long in time, as the stone on the hill said. You struck it here, and it slides along its own length: toward your spring, toward your present, toward the city of towers in tomorrow. There it is larger. There too is her face.'),
    {...N('Lo último que ves, antes de que la niebla te tape, es a los dos niños en el suelo, junto al fuego. Ayün abre la boca para llamar otra vez a su madre, y no le sale nada: el juramento se cerró sobre ella también. Antü la abraza, mudo. Ella no suelta el cordón. Mueve los labios sin voz: Amulepe.','The last thing you see, before the fog covers you, is the two children on the floor by the fire. Ayün opens her mouth to call her mother again, and nothing comes out: the oath has closed over her too. Antü holds her, mute. She does not let go of the cord. Her lips move without a sound: Amulepe.'),fx:()=>kzPan('ilu_kz_tower_quiet')},
    N('Nadie salvó a Kallfüray: ni tú, ni ellos. Pero el hilo no se cortó.','No one saved Kallfüray: not you, not them. But the thread was not cut.')];
  say(l,()=>{kyHidePanel();const back=()=>{loadMap('kv_leufu',20,10);F.ky_oath_done=1;F.ky_pewun1_done=1;delete F.kz_on;persist();
    setTimeout(()=>say([N('Abres los ojos en el lecho del río. Es de tarde. La piedra del remolino está partida en dos, y el remolino ya no gira.','You open your eyes in the riverbed. It is afternoon. The whirl stone is split in two, and the whirl no longer turns.'),
      L('Liwen','Wiñotuymi! Chumleymi?','¡Volviste! ¿Cómo estás?','You came back! How are you?'),
      N('Le cuentas todo: Kallfüray, los niños, el juramento, la torre, la cara del centro. Liwen escucha sin interrumpir. Al final mira la trutruka, y después sus propias manos.','You tell her everything: Kallfüray, the children, the oath, the tower, the face at the center. Liwen listens without interrupting. At the end she looks at the trutruka, and then at her own hands.'),
      L('Liwen','Tañi ülkantun... kiñe dungun ka duamfi. Feyta ñi dungun.','Mi canción... necesita una voz más. La de ella.','My song... needs one more voice. Hers.'),
      N('Ayün. El cordón. Amulepe. Tal vez, piensas, ese hilo llega más cerca de lo que crees.','Ayün. The cord. Amulepe. Perhaps, you think, that thread reaches closer than you believe.'),
      N('Pewün I terminó. Rayen, en los campos de la siembra, te espera para el trafkintu.','Pewün I is over. Rayen, in the planting fields, is waiting for you for the trafkintu.')]),500)};
    if(typeof kyTimeTravel==='function')kyTimeTravel(back);else back()})}
/* the quest list and the guide during the time before */
{const _ql=questLines;questLines=function(){const F=S.flags;if(!F.kz_on)return _ql.apply(this,arguments);
  QL=[];const ls=[],Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.push(L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  Q('Pichikeche',F.kz_kids,'Los dos hijos de Kallfüray juegan en el río. Llámalos: son dos.','Kallfüray\'s two children are playing at the river. Call them: they are two.');
  if(F.kz_kids)Q('Dungupe',F.kz_plead,'Pídele a Kallfüray que deje hablar a sus hijos.','Ask Kallfüray to let her children speak.');
  if(F.kz_kids)Q('Amulepe',F.kz_thread,'El viejo junto al fuego tiene algo para alguien que deba guardar una palabra.','The old man by the fire has something for someone who must keep a word.');
  if(F.kz_plead&&F.kz_thread)Q('Pun',0,'Cae la noche. Kallfüray te espera.','Night falls. Kallfüray is waiting for you.');
  return ls}}
{const _gt=guideTarget;guideTarget=function(){if(S.flags.kz_on)return{map:'kz_lof',q:'Kuyfi kuyfi',es:'El lof junto al río.',en:'The lof by the river.'};return _gt.apply(this,arguments)}}
/* the endBattle 'story' ending: no reward, no defeat */
{const _eb=endBattle;endBattle=function(how){if(how==='story'&&B){const o=B.o;mode='map';grace=30;B=null;persist();if(typeof playSong==='function'&&typeof mapSong==='function')playSong(mapSong());return}return _eb.apply(this,arguments)}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kvmangin=s=>{s.flags.ky_mangin=1;s.flags['inst_trutruka']=1};
  const i=MCHK.findIndex(c=>c.m==='Kuyfi · Pewün I · Mangiñ')+1;
  MCHK.splice(i,0,{m:'Kuyfi · Kuyfi kuyfi',es:'Tras Mangiñ: la piedra del remolino en el lecho del río; el tiempo de antes, Kallfüray',en:'After Mangiñ: the whirl stone in the riverbed; the time before, Kallfüray',lvl:14,at:['kv_leufu',21,11],set:['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kvmangin']})},0);

/* ============================================================
   KUYFI MAPU · RIMÜ, MORE TO FIND (Dec 12), around the pewen
   Brandon: work it in thematically to why the pewen is sacred (the reel he sent). What that draws on:
     - the pewen is sacred to the Mapuche-Pewenche; one asks permission before gathering, says why one has come, does not
       shout, leaves a little food for the tree; only ripe, fallen ngülliw are taken (unripe ones offend);
     - the legend of a hard winter when children and elders were dying, and an elder's words sent the people to the pewen,
       and they have not gone hungry since; gifts hung in its branches;
     - the pewen gives a great harvest only every few years; dried ngülliw keep for years;
     - the man who would not ask ("they are only trees") and found his sack full of lizards.
   Rimü
     - The ravine of the fox, west of the lof (new map): three riddle doors; behind them Fütra ngürü (secret, ky_sb13).
     - The pewen forest (new map): the piñoneo of a lean year. Offer first (Kofke eluaeyu), then ask (Ngülliw eluaen);
       take only what has fallen. The man with the sack of lizards. Fütra püdü among the fallen leaves (secret, ky_sb14).
     - The old pewen (new map): the end of the silent woman's thread. She is Ayün, Liwen's chuchu, silent since the
       oath night. Her cords hang in the old pewen's branches, one for every child of the lof. She cannot ask; the hero
       asks for her. At its roots, her store of ngülliw from the last great year: enough for the children and the elders.
       No fighting and no gathering here.
   Also: Fütra aliwen (Walüng II) was drawn as a walking pewen. The pewen is sacred, so it is now a dead, lightning-burnt
   koyam with a wekufü in its hollow (new art in).
   ============================================================ */

/* ---------- Fütra aliwen is no longer a pewen ---------- */
/* (its new art, a dead lightning-burnt koyam, came in Dec 12) */
{const _sbw=sbossWake;sbossWake=function(sb){if(sb.boss==='faliwen')return say([N('Un koyam muerto, quemado por un rayo hace muchos años, cruje entre los pewen. Algo se metió en su tronco hueco: se arranca las raíces de la tierra y da un paso hacia ustedes.','A dead koyam, burnt by lightning many years ago, creaks among the pewen. Something has crept into its hollow trunk: it pulls its roots from the earth and takes a step toward you.'),L('Liwen','Kiñe wekufü koyam mew konpay! Llükalaiñ!','¡Un wekufü se metió en el koyam! ¡No tenemos miedo!','A wekufü has got into the koyam! We are not afraid!')],()=>startBattle([sb.boss],{boss:1,sflag:sb.flag}));return _sbw.apply(this,arguments)}}

/* ---------- the two secret wekufü ---------- */
Object.assign(KY_ART,{fnguru:{src:'nguruvilu',hue:-10,sat:.35,br:1.05,k:1.7},fpudu:{src:'pire',hue:30,sat:1.6,br:.9,k:1.6}});
Object.assign(ET,{
  fnguru:{name:'Fütra ngürü',hp:270,atk:13,xp:320,gold:[140,140],boss:true,bs:92,secret:1,spres:1},
  fpudu:{name:'Fütra püdü',hp:290,atk:14,xp:320,gold:[140,140],boss:true,bs:96,secret:1,spres:1,hide:1}});
Object.assign(KY_HABIT,{fnguru:{r:'koyla',pre:'Epew mew ',es:'En los epew suele mentir.',en:'In the epew it usually lies.'},
  fpudu:{r:'ellkaw',pre:'Pu tapül lew ',es:'Entre las hojas suele esconderse.',en:'Among the leaves it usually hides.'}});
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const pt=B.pt;
  if(e.t==='fnguru'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0){const sp=S.sp||0;if(sp>0)S.sp=sp-1;e.parry=1;
      fx.push('Fütra ngürü te cuenta un epew tan bueno que te quedas escuchando'+(sp>0?' (−1 newen)':'')+', y mientras tanto se pone a salvo (se cubrirá del próximo golpe).');
      fxe.push('Fütra ngürü tells you an epew so good that you stop to listen'+(sp>0?' (−1 newen)':'')+', and meanwhile it gets itself to safety (it will guard the next blow).');hitsFx.push(()=>sfx('bad'));return true}
    return false}
  if(e.t==='fpudu'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0){hitP(e,.9,{es:' sacude las hojas sobre todos',en:' shakes its leaves over everyone'});if(pt&&pt.hp>0)pt.hp=Math.max(1,pt.hp-Math.round(ET.fpudu.atk*.7));e.hp=Math.min(e.max,e.hp+12);
      fx.push('Las hojas caídas vuelven a pegársele al cuerpo (+12).');fxe.push('The fallen leaves stick back onto its body (+12).');hitsFx.push(()=>sfx('bad'));return true}
    return false}
  return _act.apply(this,arguments)}}
{const _sbw=sbossWake;sbossWake=function(sb){
  const pre={fnguru:[N('Detrás de la tercera puerta, sobre un montón de cáscaras de kofke robado, está sentado un ngürü del tamaño de un hombre, con un makuñ que le queda grande. Sonríe con todos los dientes.','Behind the third door, on a heap of crusts of stolen kofke, sits a fox as big as a man, in a makuñ too big for it. It smiles with all its teeth.'),L('Fütra ngürü','Kiñe epew nütramkayayu?','¿Conversamos un epew?','Shall we share an epew?'),L('Nawel','Koylay. Kewayaiñ!','Mintió. ¡Peleemos todos!','It lied. Let\'s all fight!')],
    fpudu:[N('Un montón de hojas caídas se levanta del suelo. Tiene cuatro patas delgadas, cuernitos de ramas secas y dos ojos color de miel: un püdü del tamaño de un caballo, hecho de otoño.','A heap of fallen leaves rises from the ground. It has four thin legs, little antlers of dry twigs and two honey-coloured eyes: a pudú the size of a horse, made of autumn.'),L('Nawel','Fütra püdü! Kewayaiñ!','¡El gran püdü! ¡Peleemos todos!','The great pudú! Let\'s all fight!')]}[sb.boss];
  if(!pre)return _sbw.apply(this,arguments);say(pre,()=>startBattle([sb.boss],{boss:1,sflag:sb.flag}))}}
{const _eb=endBattle;endBattle=function(how){const sf=B&&B.o&&B.o.sflag;if(how==='win'&&(sf==='ky_sb13'||sf==='ky_sb14')){S.gold+=90;S.items.lawen=(S.items.lawen||0)+2}return _eb.apply(this,arguments)}}

/* ============================================================ the ravine of the fox ============================================================ */
const KYK15={q:L('Konew','Trewa reke ngey, welu trewa ngelay. Epew mew rumel koylakey. Iney am?','Es como un perro, pero no es perro. En los epew siempre miente. ¿Quién es?','It is like a dog, but it is not a dog. In the epew it always lies. Who is it?'),
  opts:[{m:'ngürü',es:'zorro',en:'fox',ok:1},{m:'trewa',es:'perro',en:'dog'},{m:'pangi',es:'puma',en:'puma'},{m:'ufisa',es:'oveja',en:'sheep'}]};
const KYK16={q:L('Konew','Kachilla mew tripay, kütral mew afüy. Ngürü ka iñche ayükefiyu. Chem am?','Salió del trigo, se coció en el fuego. Al zorro y a mí nos gusta. ¿Qué es?','It comes from wheat, it is cooked in the fire. The fox and I both like it. What is it?'),
  opts:[{m:'kofke',es:'pan',en:'bread',ok:1},{m:'ko',es:'agua',en:'water'},{m:'kachilla',es:'trigo',en:'wheat'},{m:'challwa',es:'pescado',en:'fish'}]};
const KYK17={q:L('Konew','Pewen ñi püñeñ; rimü mew mapu mew müley. Chem am?','Hijo del pewen; en otoño está en el suelo. ¿Qué es?','Child of the pewen; in autumn it lies on the ground. What is it?'),
  opts:[{m:'ngülliw',es:'piñón',en:'pine nut',ok:1},{m:'tapül',es:'hoja',en:'leaf'},{m:'kura',es:'piedra',en:'stone'},{m:'pire',es:'nieve',en:'snow'}]};
MAPS.kr_lof.edges=Object.assign({},MAPS.kr_lof.edges,{left:{to:'kr_rupu',x:32,y:6}});
kyMap('kr_rupu',Object.assign({},KYRM,{name:'Ngürü ñi rüpü',g:{es:'La quebrada del zorro',en:'The ravine of the fox'},bg:'forest',
  edges:{right:{to:'kr_lof',x:1,y:7},up:{to:'kr_pewen',x:4,y:12}},chests:{'3,5':'piwke'},konew:{'21,6':KYK15,'13,6':KYK16,'6,6':KYK17},
  signs:{'25,8':()=>say([N('Huellas de zorro, muchas, todas hacia el oeste. Entre ellas, migas de kofke.','Fox tracks, many of them, all heading west. Among them, crumbs of kofke.')]),
    '17,4':()=>say([N('Un montón de hojas escarbado. Debajo, cáscaras de pan y un hueso roído. Alguien esconde aquí lo que roba.','A heap of leaves, dug through. Underneath, crusts of bread and a gnawed bone. Someone hides what they steal here.')])},
  sbt:{t:['2,4','3,4','4,4','2,6','3,6','4,6'],boss:'fnguru',flag:'ky_sb13',req:'t:kr_rupu:6,6'},
  ents:[{kind:'enemy',x:28,y:5,party:['kolokolo','dewu']},{kind:'enemy',x:17,y:7,party:['laftrache','kilkil']}]}));

/* ============================================================ the pewen forest: the piñoneo ============================================================ */
function krNankuTalk(){const F=S.flags;
  if(F.kr_pewen_done)return say([L('Ñanku','Ayün ñi ngülliw mew, pukem mew ngüñülayaiñ.','Con los ngülliw de Ayün, en invierno no tendremos hambre.','With Ayün\'s ngülliw, in winter we will not go hungry.'),N('Ñanku muele ngülliw cocidos para hacer harina. Los niños le roban de a uno.','Ñanku is grinding boiled ngülliw into flour. The children steal them one at a time.')]);
  if(F.kr_pinon_done)return say([L('Ñanku','Pichin müten.','Muy poco, nada más.','Only a little.'),
    N('«Mi abuela contaba de un invierno así, hace mucho. Se murieron niños y viejos. Entonces una persona mayor habló, y la gente subió al pewen. Desde ese día no pasamos hambre. Pero este año no hay nadie que hable así.»','"My grandmother told of a winter like this, long ago. Children and old people died. Then an elder spoke, and the people went up to the pewen. Since that day we have not gone hungry. But this year there is no one who speaks like that."')]);
  if(!F.kr_pin0){F.kr_pin0=1;persist();
    return say([L('Ñanku','Mari mari, '+nm()+'. Fewla tripantu, pewen ngülliw elulay.','Hola, '+nm()+'. Este año el pewen no dio piñones.','Hello, '+nm()+'. This year the pewen gave no pine nuts.'),
      N('Es Ñanku, la tejedora pewenche del trafkintu. Bajó de la cordillera con su familia para el piñoneo. «Algunos años el pewen da muchísimo; después vienen años en que casi no da. Este es uno de esos. Igual vamos a subir: al oeste del lof, por la quebrada, está el bosque de pewen.»','It is Ñanku, the Pewenche weaver from the trafkintu. She has come down from the mountains with her family for the piñoneo. "Some years the pewen gives a great deal; then come years when it gives almost nothing. This is one of those. We will go up anyway: west of the lof, through the ravine, is the pewen forest."'),
      N('«Y acuérdate: al pewen se le pide permiso. No se grita. Se le dice a qué vienes. Y se le deja algo de comer.»','"And remember: you ask the pewen\'s permission. You do not shout. You tell it why you have come. And you leave it something to eat."')])}
  return say([L('Ñanku','Pewen mawida mew amuaimi.','Vas a ir al bosque de pewen.','You will go to the pewen forest.'),N('«Al oeste, por la quebrada. Pídele permiso antes de recoger.»','"West, through the ravine. Ask its permission before you gather."')])}
MAPS.kr_lof.ents=(MAPS.kr_lof.ents||[]).concat([{id:'kr_nanku',kind:'npc',look:'weaver',fem:1,x:10,y:6,dir:'down',fixed:1,req:'ky_rimu',talk:()=>krNankuTalk(),bub:['Ngülliw...','Pewen.']}]);
function krAsk(){const F=S.flags;
  if(F.kr_asked)return say([N('Aquí dejaste el kofke, junto a las raíces. Ya no está: el pewen lo recibió, o algún pájaro.','This is where you left the kofke, by the roots. It is gone now: the pewen received it, or some bird did.')]);
  if(!F.kr_pin0)return say([N('El borde del bosque de pewen. Los troncos suben derechos, y muy arriba se abren las ramas como manos.','The edge of the pewen forest. The trunks rise straight, and high above the branches open like hands.')]);
  const hasK=(S.items.kofke||0)>0;
  say([N('El borde del bosque de pewen. Liwen se para, baja la voz y te habla casi en secreto: «Aquí se pide permiso. Primero se le da algo. Después se le dice qué vienes a pedir.»','The edge of the pewen forest. Liwen stops, lowers her voice and speaks to you almost in a whisper: "Here you ask permission. First you give it something. Then you tell it what you have come to ask for."'),
    N(hasK?'Sacas un kofke de tu bolsa y lo dejas junto a las raíces.':'No te queda kofke. Liwen saca uno de su bolsa y te lo pasa, y lo dejas junto a las raíces.',hasK?'You take a kofke from your bag and leave it by the roots.':'You have no kofke left. Liwen takes one from her bag and hands it to you, and you leave it by the roots.')],
    ()=>kyAsk3({m:'Pewen, kiñe kofke ___',es:'Dile al pewen: «te daré un pan».',en:'Tell the pewen: "I will give you a bread".'},[['eluaeyu','te daré','I will give you'],['eluaen','me darás','you will give me'],['eluafiñ','le daré (a otro)','I will give (someone else)']],'eluaeyu',
      {eluaen:['Eso es lo que vas a pedir. Primero das tú: -eyu.','That is what you are going to ask for. First you give: -eyu.'],eluafiñ:['Le hablas al pewen mismo: de ti a él, -eyu.','You are talking to the pewen itself: from you to it, -eyu.']},
      ()=>{if(hasK)S.items.kofke--;sfx('ok');say([L(S.name,'Pewen, kiñe kofke eluaeyu.','Pewen, te daré un pan.','Pewen, I will give you a bread.'),N('Ahora dile a qué vienes.','Now tell it why you have come.')],
        ()=>kyAsk3({m:'Pewen, ngülliw ___',es:'Pídele: «me darás piñones».',en:'Ask it: "you will give me pine nuts".'},[['eluaen','me darás','you will give me'],['eluaeyu','te daré','I will give you'],['eluafiñ','le daré (a otro)','I will give (someone else)']],'eluaen',
          {_:['Ahora es el pewen el que da, a ti: -en.','Now it is the pewen that gives, to you: -en.']},
          ()=>{F.kr_asked=1;persist();sfx('lvl');say([L(S.name,'Pewen, ngülliw eluaen.','Pewen, me darás piñones.','Pewen, you will give me pine nuts.'),praise(),N('Arriba, las ramas se mueven sin viento. Liwen asiente: «Ahora sí.»','High above, the branches move with no wind. Liwen nods: "Now you may."')])}))}))}
const KR_CONE=[{at:'7,4',k:'kr_c1'},{at:'25,5',k:'kr_c2'},{at:'30,10',k:'kr_c3'}];
function krCone(i){return()=>{const F=S.flags,c=KR_CONE[i];
  if(F[c.k])return say([N('Ya recogiste lo que había caído aquí.','You have already gathered what had fallen here.')]);
  if(!F.kr_asked)return say([N('Bajo un pewen hay unas pocas piñas en el suelo.','Under a pewen there are a few cones on the ground.'),L('Liwen','Petu! Pewen mew ngillatulaimi.','¡Todavía no! No le has pedido al pewen.','Not yet! You have not asked the pewen.')]);
  say([N('Bajo el pewen hay pocas piñas en el suelo, maduras, abiertas. Arriba, en las ramas, cuelgan otras todavía verdes y cerradas.','Under the pewen there are a few cones on the ground, ripe and open. High in the branches hang others, still green and closed.')],
    ()=>choose({es:'¿Qué recoges?',en:'What do you gather?'},kyShuf([['Solo lo que cayó','Only what has fallen','ok'],['Bajar también las verdes','Knock down the green ones too','b']]).map(([es,en,v])=>({m:S.gloss==='en'?en:es,v})),v=>{if(v===null)return;
      if(v!=='ok'){sfx('bad');return say([L('Liwen','Ngelay!','¡No!','No!'),N('«Las verdes todavía no son para nosotros. Si se las arrancas, el pewen se ofende, y el año que viene no da. Solo lo que cae.»','"The green ones are not for us yet. If you tear them off, the pewen is offended, and next year it does not give. Only what falls."')],krCone(i))}
      F[c.k]=1;F.kr_pin=(F.kr_pin||0)+1;persist();sfx('pick');
      if(F.kr_pin>=3){F.kr_pinon_done=1;persist();
        return say([N('Recoges los ngülliw caídos. ('+F.kr_pin+'/3)','You gather the fallen ngülliw. ('+F.kr_pin+'/3)'),
          N('Entre los tres no juntan ni medio saco. Ñanku, que recoge un poco más allá con sus hijos, mira el saco y no dice nada. No alcanza para el invierno: no para todos.','Between the three of you, you have not gathered even half a sack. Ñanku, gathering a little way off with her children, looks at the sack and says nothing. It will not last the winter: not for everyone.'),
          ...(F.ky_rimu1_done?[N('Al norte, en el camino que sube, hay alguien parado mirándolos. Una anciana. No hace ningún gesto; solo espera.','To the north, on the path going up, someone is standing, watching you. An old woman. She makes no gesture; she just waits.')]:[])],()=>loadMap(CUR,P.x,P.y,true))}
      say([N('Recoges los ngülliw caídos, maduros. Dejas las piñas verdes en las ramas. ('+F.kr_pin+'/3)','You gather the fallen, ripe ngülliw. You leave the green cones on the branches. ('+F.kr_pin+'/3)')])},true))}}
/* the man who would not ask */
function krLizardTalk(){const F=S.flags;
  if(F.kr_lizard_done)return say([L('Wentru','Pewen mew ngillatuken.','Ahora le pido al pewen.','Now I ask the pewen.'),N('Te muestra su saco: unos pocos ngülliw, nada más. Parece contento.','He shows you his sack: a few ngülliw, no more. He looks pleased.')]);
  if(!F.kr_asked)return say([L('Wentru','Aliwen müten.','Son árboles nomás.','They are only trees.'),N('Un hombre de lejos, con un saco grande y un palo largo. Se ríe de los que le hablan a los árboles.','A man from far away, with a big sack and a long stick. He laughs at people who talk to trees.')]);
  say([N('El hombre que se reía está sentado en el suelo, pálido. Su saco se mueve solo. Lo abre un poco: está lleno de lagartijas, que se asoman y lo miran.','The man who was laughing is sitting on the ground, pale. His sack is moving by itself. He opens it a little: it is full of lizards, peering out at him.'),
    L('Wentru','Kom ngülliw lagartija ngey! Chem dewmayan?','¡Todos los piñones se volvieron lagartijas! ¿Qué hago?','All the pine nuts have turned into lizards! What shall I do?'),
    N('«Bajé las piñas verdes a palos. No pedí nada. Dije que eran árboles nomás.» Dile qué tiene que decirle al pewen: primero lo que va a dar.','"I knocked down the green cones with a stick. I asked for nothing. I said they were only trees." Tell him what he has to say to the pewen: first, what he will give.')],
    ()=>kyAsk3({m:'Pewen, kiñe kofke ___',es:'Primero, lo que él le dará.',en:'First, what he will give it.'},[['eluaeyu','te daré','I will give you'],['eluaen','me darás','you will give me'],['eluafiy','le dará','he will give']],'eluaeyu',
      {_:['Él le habla al pewen: «yo te daré»: -eyu.','He is speaking to the pewen: "I will give you": -eyu.']},
      ()=>kyAsk3({m:'Pewen, ngülliw ___',es:'Después, lo que viene a pedir.',en:'Then, what he has come to ask for.'},[['eluaen','me darás','you will give me'],['eluaeyu','te daré','I will give you'],['eluafiy','le dará','he will give']],'eluaen',
        {_:['Ahora da el pewen, a él: -en.','Now the pewen gives, to him: -en.']},
        ()=>{F.kr_lizard_done=1;S.gold+=60;persist();sfx('lvl');
          say([N('El hombre deja su último pan en las raíces y lo dice despacio, sin gritar: «Pewen, kiñe kofke eluaeyu. Ngülliw eluaen.» Después abre el saco del todo. Las lagartijas salen corriendo hacia el pasto, y en el fondo quedan unos pocos ngülliw.','The man leaves his last bread by the roots and says it slowly, without shouting: "Pewen, kiñe kofke eluaeyu. Ngülliw eluaen." Then he opens the sack all the way. The lizards run off into the grass, and a few ngülliw are left at the bottom.'),
            L('Wentru','Chaltu may.','Gracias.','Thank you.'),N('Te da sesenta ngülliw, lo que traía, y se va mirando hacia arriba.','He gives you sixty ngülliw, all he had brought, and walks off looking upward.')])})))}
kyMap('kr_pewen',Object.assign({},KYRM,{name:'Pewen mawida',g:{es:'El bosque de pewen',en:'The pewen forest'},bg:'mount',pal:'pewenche',trees:'pewen',wxk:'rimu',
  edges:{down:{to:'kr_rupu',x:28,y:1},up:{to:'kr_kuyfi',x:11,y:10,req:'kr_follow',reqMsg:[N('Un sendero angosto sube entre los pewen más viejos. Nadie sube por ahí a recoger: Liwen te detiene con la mano.','A narrow path climbs between the oldest pewen. No one goes up there to gather: Liwen stops you with her hand.')]}},
  chests:{'2,12':'lawen1'},
  signs:{'15,11':()=>krAsk(),'7,4':krCone(0),'25,5':krCone(1),'30,10':krCone(2)},
  sbt:{t:['9,9','10,9','11,9','9,8','10,8','11,8'],boss:'fpudu',flag:'ky_sb14',req:'kr_pinon_done'},
  ents:[{id:'kr_lizard',kind:'npc',look:'walker',x:27,y:12,dir:'left',fixed:1,req:'kr_pin0',talk:()=>krLizardTalk(),bub:['Aliwen müten.','...']},
    {id:'kr_silent',kind:'npc',look:'kuku',fem:1,x:16,y:2,dir:'down',fixed:1,req:'kr_pinon_done',flag:'kr_follow',talk:()=>krSilentBeckon(),bub:['...']},
    {kind:'enemy',x:22,y:7,party:['kilkil','dewu']},{kind:'enemy',x:5,y:7,party:['laftrache','laftrache']}]}));
function krSilentBeckon(){const F=S.flags;if(!F.ky_rimu1_done)return say([N('La anciana te mira y no hace nada. Todavía no.','The old woman looks at you and does nothing. Not yet.')]);
  F.kr_follow=1;persist();
  say([N('Es la anciana de la costa, la que te dio el nudo. No habla. Te toma de la muñeca, con fuerza para alguien tan vieja, y señala el sendero que sube entre los pewen más viejos. Después sube ella, despacio, sin mirar atrás.','It is the old woman from the coast, the one who gave you the knot. She does not speak. She takes you by the wrist, strongly for someone so old, and points at the path that climbs between the oldest pewen. Then she goes up herself, slowly, without looking back.'),
    L('Liwen','...','...','...'),N('Liwen la mira subir. Tiene los ojos muy abiertos.','Liwen watches her climb. Her eyes are very wide.')],()=>loadMap(CUR,P.x,P.y,true))}

/* ============================================================ the old pewen: the end of the thread ============================================================ */
function krOldCords(){const F=S.flags;
  if(F.mys5)return say([N('De las ramas bajas del pewen viejo cuelgan los cordones de Ayün, uno por cada niño del lof. Ahora también hay uno con tu nombre.','From the low branches of the old pewen hang Ayün\'s cords, one for every child of the lof. Now there is one with your name too.')]);
  F.mys5=1;persist();
  say([N('Arriba hay un claro, y en el claro un solo pewen, más viejo que todos: el tronco tan ancho que entre los tres no lo abrazan. De sus ramas bajas cuelgan cordones rojos y negros, cientos, cada uno con su nudo, moviéndose apenas.','Up above there is a clearing, and in the clearing a single pewen, older than all the others: its trunk so wide the three of you could not reach around it. From its low branches hang red and black cords, hundreds of them, each with its knot, barely moving.'),
    N('La anciana está debajo, amarrando uno nuevo. Así se hacía en el tiempo antiguo: a este árbol se le colgaban regalos en las ramas.','The old woman is underneath, tying a new one. That is how it was done in the old time: gifts were hung in this tree\'s branches.'),
    N('Liwen da un paso hacia ella. Le tiembla la voz, aunque habla bajito, como se habla aquí.','Liwen takes a step toward her. Her voice shakes, though she speaks softly, as one speaks here.'),
    L('Liwen','Chuchu?','¿Chuchu?','Chuchu?'),
    ...(F.ky_liwchu?[]:[N('Liwen era muy chica cuando su chuchu se fue del lof, una mañana, sin decirle nada a nadie. Nunca supo adónde.','Liwen was very small when her chuchu left the lof one morning, without a word to anyone. She never knew where she went.')]),
    N('La anciana se da vuelta. En la muñeca tiene un cordón tan gastado que casi no tiene color: rojo y negro, con un nudo al final. Lo conoces. Se lo diste tú, en una ruka, la noche del juramento, a una niña de seis años que no soltaba nada.','The old woman turns. On her wrist is a cord so worn it has almost no colour left: red and black, with a knot at the end. You know it. You gave it, in a ruka, on the night of the oath, to a six-year-old girl who would not let go of anything.'),
    L(S.name,'...Ayün.','...Ayün.','...Ayün.'),
    N('Ayün no puede contestar. Desde esa noche no ha podido decir ni una palabra. Pero te mira, y en la cara se le nota que ella también te reconoce: eres la persona que estaba en la ruka cuando se llevaron a su madre. No has envejecido ni un día.','Ayün cannot answer. Since that night she has not been able to say a single word. But she looks at you, and you can see in her face that she recognizes you too: you are the one who was in the ruka when they took her mother. You have not aged a day.'),
    N('Ayün deja un poco de comida entre las raíces. Después te mira, y mira el pewen, y abre la boca, y no sale nada. Te está pidiendo que hables tú. Que pidas tú lo que ella no puede pedir.','Ayün leaves a little food among the roots. Then she looks at you, and at the pewen, and opens her mouth, and nothing comes out. She is asking you to speak. To ask for what she cannot ask.')],
    ()=>kyAsk3({m:'Pewen, ngülliw ___',es:'Pídelo por ella, despacio.',en:'Ask for her, softly.'},[['eluaen','me darás','you will give me'],['eluaeyu','te daré','I will give you'],['eluafiñ','le daré (a otro)','I will give (someone else)']],'eluaen',
      {_:['Pides tú, por ella: el pewen da, a ti: -en.','You ask, for her: the pewen gives, to you: -en.']},
      ()=>{sfx('lvl');say([L(S.name,'Pewen, ngülliw eluaen. Chaltu may.','Pewen, me darás piñones. Gracias.','Pewen, you will give me pine nuts. Thank you.'),
        N('No pasa nada que se vea. Pero Ayün cierra los ojos, como alguien que oye por fin una palabra que esperaba hace setenta años.','Nothing visible happens. But Ayün closes her eyes, like someone finally hearing a word they have waited seventy years for.'),
        N('Después te toma la muñeca, como en el bosque, y te amarra un cordón rojo y negro, con su nudo. Uno más, para alguien de su mismo hilo.','Then she takes your wrist, as she did in the forest, and ties a red and black cord around it, with her knot. One more, for someone of her own thread.')])}))}
function krStore(){const F=S.flags;
  if(!F.mys5)return say([N('Entre las raíces del pewen viejo hay una piedra plana, puesta a propósito.','Among the roots of the old pewen there is a flat stone, placed there on purpose.')]);
  if(F.kr_pewen_done)return say([N('El hoyo bajo la piedra, ya vacío. Ayün lo volverá a llenar el próximo año grande.','The hole under the stone, empty now. Ayün will fill it again in the next great year.')]);
  F.kr_pewen_done=1;S.gold+=100;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');
  gainPiwke([N('Ayün mueve la piedra plana de las raíces. Debajo hay un hoyo forrado de hojas, y en el hoyo, ngülliw secos: sacos y sacos.','Ayün moves the flat stone from the roots. Underneath is a hole lined with leaves, and in the hole, dried ngülliw: sacks and sacks of them.'),
    N('Son del último año grande, hace tres otoños, cuando los pewen dieron tanto que no alcanzaban las manos. Secos, los ngülliw duran años. Ayün los fue guardando, año grande tras año grande, sin decírselo a nadie: no podía decírselo a nadie.','They are from the last great year, three autumns ago, when the pewen gave so much there were not hands enough. Dried, ngülliw keep for years. Ayün has been storing them, great year after great year, without telling anyone: she could not tell anyone.'),
    L('Liwen','Pu pichikeche ka pu kuyfikeche, pukem mew ngüñülayay.','Los niños y los viejos no van a pasar hambre en el invierno.','The children and the old ones will not go hungry this winter.'),
    N('Como en el invierno del que hablaba la abuela de Ñanku: una persona mayor mandó a la gente al pewen. Esta vez no hubo palabras. Hubo una anciana que guardó, y alguien de su mismo hilo que habló por ella.','Like the winter Ñanku\'s grandmother spoke of: an elder sent the people to the pewen. This time there were no words. There was an old woman who kept, and someone of her own thread who spoke for her.'),
    N('Bajan los sacos al lof entre todos. Ñanku te da cien ngülliw y dos lawen; Ayün no te da nada más: ya te dio el cordón.','You all carry the sacks down to the lof together. Ñanku gives you a hundred ngülliw and two lawen; Ayün gives you nothing more: she has already given you the cord.')])}
kyMap('kr_kuyfi',Object.assign({},KYRM,{name:'Kuyfi pewen',g:{es:'El pewen viejo',en:'The old pewen'},bg:'mount',pal:'pewenche',trees:'pewen',song:'pewLof',wxk:'rimu',
  edges:{down:{to:'kr_pewen',x:16,y:1}},
  signs:{'15,6':()=>krOldCords(),'8,6':()=>krStore()},
  ents:[{id:'kr_ayun',kind:'npc',look:'kuku',fem:1,x:13,y:7,dir:'up',fixed:1,talk:()=>S.flags.mys5?say([N('Ayün no habla. Te toca el cordón de la muñeca, y después el suyo.','Ayün does not speak. She touches the cord on your wrist, and then her own.')]):krOldCords(),bub:['...']}]}));
{const _ld=loadMap;loadMap=function(id){const r=_ld.apply(this,arguments);
  if(id==='kr_kuyfi'&&!S.flags.kr_kuyfi_seen){S.flags.kr_kuyfi_seen=1;persist();
    setTimeout(()=>say([N('Aquí no se pelea, no se recoge y no se grita. Liwen camina despacio, y tú también.','Here no one fights, no one gathers and no one shouts. Liwen walks slowly, and so do you.')]),400)}
  return r}}

/* ---------- quests, secrets, master ---------- */
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);
  const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(F.kr_pin0&&!F.kr_pewen_done){
    if(!F.kr_asked)Q('Ngülliw',0,'El bosque de pewen, al oeste del lof por la quebrada. Pídele permiso antes de recoger.','The pewen forest, west of the lof through the ravine. Ask its permission before you gather.');
    else if(!F.kr_pinon_done)Q('Ngülliw · '+(F.kr_pin||0)+'/3',0,'Recoge solo lo que cayó.','Gather only what has fallen.');
    else if(!F.ky_rimu1_done)Q('Ngülliw',0,'No alcanza para el invierno. (Sigue con los epew del lof.)','It will not last the winter. (Go on with the epew of the lof.)');
    else if(!F.mys5)Q('Ngülliw',0,'La anciana espera en el sendero que sube, al norte del bosque de pewen.','The old woman is waiting on the path that climbs, north of the pewen forest.');
    else Q('Ngülliw',0,'Al pie del pewen viejo, la piedra plana entre las raíces.','At the foot of the old pewen, the flat stone among the roots.')}
  return ls}}
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments);if(S.flags.mys5){const l=ls.find(x=>/Kiñe trarin\?/.test(x.m||''));if(l)l.m='■ Kiñe trarin? · Ayün'}return ls}}
if(typeof KS_LIST!=='undefined'){KS_LIST['Rimü I'].push(()=>S.flags.ky_sb13,()=>S.flags.ky_sb14,()=>S.flags['t:kr_rupu:3,5'],()=>S.flags['t:kr_pewen:2,12'],()=>S.flags.kr_lizard_done);
  KS_LIST['Rimü II'].push(()=>S.flags.kr_pewen_done)}
setTimeout(()=>{if(typeof MCHK==='undefined')return;const i=MCHK.findIndex(c=>c.m==='Kuyfi · Rimü I · Fütra llalliñ');const at=i>=0?i+1:MCHK.length;
  const b=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim'];
  MSET.kyayun=s=>{for(const f of ['mys1','mys2','mys3','mys4','kr_pin0','kr_asked','kr_c1','kr_c2','kr_c3','kr_pinon_done'])s.flags[f]=1;s.flags.kr_pin=3};
  MCHK.splice(at,0,{m:'Kuyfi · Rimü · quebrada del zorro',es:'La quebrada y las tres puertas',en:'The ravine and the three doors',lvl:21,at:['kr_rupu',31,6],set:b},
    {m:'Kuyfi · Rimü · Fütra ngürü',es:'Prueba: el gran zorro',en:'Test: the great fox',lvl:21,at:['kr_rupu',3,5],set:b,fight:['fnguru']},
    {m:'Kuyfi · Rimü · piñoneo',es:'El bosque de pewen y el piñoneo',en:'The pewen forest and the piñoneo',lvl:21,at:['kr_pewen',4,12],set:b},
    {m:'Kuyfi · Rimü · Fütra püdü',es:'Prueba: el gran püdü',en:'Test: the great pudú',lvl:22,at:['kr_pewen',10,9],set:b,fight:['fpudu']},
    {m:'Kuyfi · Rimü · pewen viejo',es:'El pewen viejo y Ayün',en:'The old pewen and Ayün',lvl:22,at:['kr_kuyfi',11,9],set:b.concat(['kyrim1d','kyayun'])})},0);

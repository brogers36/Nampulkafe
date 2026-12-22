/* ============================================================
   KUYFI MAPU · EACH SEASON PROPERLY DEVELOPED (Dec 12): more people in summer and autumn, deeper dungeons
   Walüng had seven people across both chapters, and its lof two rukas; Rimü's lof had two people outside the tellers.
   Walüng I, the wheat fields: two more family rukas; the baker of the harvest bread (call everyone to eat: -aiñ);
     the bird-scaring children (shoo a whole flock, then two: -mün and -mu); the water carrier; the old rope-braider.
   Walüng II, the veranada: the goat girl and her sick kid (-we-la- against petu); an old woman reading the clouds;
     a young herder at the camp fire.
   Rimü, the lof of the long evenings: a man re-thatching before the rains (call his son out here: -pa-); a woman drying
     ngülliw; a grandmother and a small girl who wants to help (-chi); a man bringing firewood; a fifth ruka.
   The dungeons: each of the six later bosses had one floor and the den. Each now has a second floor: two blocks onto
   two plates raise a gate, and a stone door opens only to the chapter's own grammar.
   ============================================================ */
const kyPushEnts=(id,es)=>{if(MAPS[id])MAPS[id].ents=(MAPS[id].ents||[]).concat(es)};
const kyAsk=(q,opts,ok,no,done)=>{const go=()=>choose(q,kyShuf(opts.map(o=>({m:o[0],g:G({es:o[1],en:o[2]}),v:o[0]}))),v=>{if(v===null)return;
  if(v!==ok){sfx('bad');return say([N((no[v]||no._)[0],(no[v]||no._)[1])],go)}done()},true);go()};

/* ---------------- Walüng I: the wheat fields ---------------- */
function kwBakerTalk(){const F=S.flags;
  if(F.kw_bread_done)return say([L('Kofkefe','Iyael! We kofke.','¡Comida! Pan nuevo.','Food! New bread.'),N('Te pasa un pedazo de pan caliente.','She hands you a piece of warm bread.'),KYHEAL()]);
  say([L('Kofkefe','Mari mari! We kofke!','¡Hola! ¡Pan nuevo!','Hello! New bread!'),
    N('Saca del rescoldo panes de trigo nuevo, uno detrás de otro. «Los trilladores no han comido desde el alba, y no me oyen. Llámalos tú: que comamos todos juntos, ellos y nosotros.»','She takes loaves of new wheat out of the embers, one after another. "The threshers have not eaten since dawn, and they cannot hear me. You call them: let us all eat together, them and us."')],()=>
    kyAsk({m:'i___!',es:'«¡Comamos todos!»',en:'"Let\'s all eat!"'},[['iaiñ','comamos todos','let\'s all eat'],['iayu','comamos los dos','let\'s eat, the two of us'],['ian','voy a comer','I will eat'],['iy','comió','he ate']],'iaiñ',
      {iayu:['-ayu son dos. Los trilladores son muchos.','-ayu is two. The threshers are many.'],ian:['-n eres tú solo. La panadera quiere que coman todos.','-n is you alone. The baker wants everyone to eat.'],_:['-y cuenta lo que hizo otro. Hay que llamar a todos: -aiñ.','-y tells what someone else did. You have to call everyone: -aiñ.']},
      ()=>{F.kw_bread_done=1;S.items.kofke=(S.items.kofke||0)+2;S.gold+=20;persist();sfx('lvl');
        say([L(S.name,'Iaiñ!','¡Comamos todos!','Let\'s all eat!'),praise(),N('Los trilladores dejan las horquetas y vienen. Comen todos a la sombra, y la panadera te da dos kofke para el camino y 20 de plata.','The threshers put down their forks and come. Everyone eats in the shade, and the baker gives you two kofke for the road and 20 silver.')])}))}
function kwBirdsTalk(){const F=S.flags;
  if(F.kw_birds_done)return say([L('Pichi che','Üñüm amuy!','¡Los pájaros se fueron!','The birds have gone!'),N('Los niños vigilan el trigo con unas ramas en la mano, muy serios.','The children guard the wheat with branches in their hands, very serious.')]);
  say([L('Pichi che','Üñüm! Fentren üñüm!','¡Pájaros! ¡Muchos pájaros!','Birds! Lots of birds!'),N('Una bandada de tordos se está comiendo las espigas que se secan. Los niños agitan los brazos, pero los pájaros no les hacen caso. «¡Échalos tú! ¡Diles a todos que se vayan!»','A flock of blackbirds is eating the drying ears of wheat. The children wave their arms, but the birds take no notice. "You chase them! Tell them all to go!"')],()=>
    kyAsk({m:'amutu___!',es:'A toda la bandada: «¡váyanse!»',en:'To the whole flock: "go away!"'},[['amutumün','váyanse (muchos)','go away (many)'],['amutunge','vete (uno)','go away (one)'],['amutumu','váyanse (dos)','go away (two)'],['amuaiñ','vámonos todos','let\'s all go']],'amutumün',
      {amutunge:['-nge le habla a uno solo. Se va un tordo; los demás siguen comiendo.','-nge speaks to one alone. One blackbird goes; the rest keep eating.'],amutumu:['-mu les habla a dos. Son muchos más.','-mu speaks to two. There are many more.'],_:['-aiñ es «nosotros todos»: ¡te irías tú con ellos!','-aiñ is "all of us": you would be going with them!']},
      ()=>say([L(S.name,'Amutumün!','¡Váyanse!','Go away!'),N('La bandada se levanta con un ruido de lluvia. Pero dos tordos tozudos se quedan en el montón de espigas.','The flock rises with a sound like rain. But two stubborn blackbirds stay on the heap of ears.')],()=>
        kyAsk({m:'amutu___!',es:'A los dos que quedan: «¡váyanse!»',en:'To the two that are left: "go away!"'},[['amutumu','váyanse (dos)','go away (two)'],['amutumün','váyanse (muchos)','go away (many)'],['amutunge','vete (uno)','go away (one)']],'amutumu',
          {amutumün:['-mün es para tres o más. Quedan dos.','-mün is for three or more. Two are left.'],_:['-nge le habla a uno solo. Quedan dos.','-nge speaks to one alone. Two are left.']},
          ()=>{F.kw_birds_done=1;S.gold+=25;persist();sfx('lvl');
            say([L(S.name,'Amutumu!','¡Váyanse, ustedes dos!','Go away, you two!'),praise(),N('Los dos tordos se van, ofendidos. Los niños aplauden y te dan 25 de plata que juntaron entre todos.','The two blackbirds leave, offended. The children clap and give you 25 silver they collected between them.')])}))))}
/* the two children share the errand */
const KW_PEOPLE=[
  {id:'kw_baker',kind:'npc',look:'cook',fem:1,x:6,y:4,dir:'down',fixed:1,act:'cook',talk:()=>kwBakerTalk(),bub:['We kofke!','Iyael!']},
  {id:'kw_birds',kind:'npc',look:'child',x:22,y:10,path:[[20,10],[25,10]],pause:80,talk:()=>kwBirdsTalk(),bub:['Üñüm!','Amumün!']},
  {id:'kw_birds2',kind:'npc',look:'childf',fem:1,x:5,y:9,path:[[3,9],[8,9]],pause:70,talk:()=>kwBirdsTalk(),bub:['Üñüm!']},
  {id:'kw_water',kind:'npc',look:'gatherer',fem:1,x:18,y:9,path:[[18,8],[18,12]],pause:100,talk:()=>say([L('Domo','Ko!','¡Agua!','Water!'),N('Lleva un cántaro de agua fría del estero para los trilladores. Te da de beber primero.','She carries a jug of cold water from the stream for the threshers. She lets you drink first.'),KYHEAL()]),bub:['Ko!']},
  {id:'kw_rope',kind:'npc',look:'elder',x:2,y:5,dir:'right',fixed:1,seated:1,talk:()=>say([L('Chachay','Kuyfi kom küdawkefuiñ.','Antes trabajábamos todos.','In the old days we all worked.'),N('Trenza una soga de paja para amarrar las gavillas. «Antes, en la trilla, venía todo el lof, y los de los otros lof. Nadie trillaba solo. Eso es -aiñ: todos nosotros.»','He braids a straw rope to bind the sheaves. "In the old days the whole lof came to the threshing, and people from the other lofs. Nobody threshed alone. That is -aiñ: all of us."')]),bub:['Kuyfi...']}];
kyPushEnts('kw_kellu',KW_PEOPLE);
MAPS.kw_kellu.doors=Object.assign({},MAPS.kw_kellu.doors,{'8,3':{to:'kw_ruka3',x:6,y:7},'30,5':{to:'kw_ruka4',x:6,y:7}});
kyMap('kw_ruka3',Object.assign({},MAPS.l_trawun,{region:'walung',era:'past',name:'Kalfüleo ñi ruka',g:{es:'La ruka de la familia de Kalfüleo',en:'Kalfüleo\'s family ruka'},chests:{},edges:{down:{to:'kw_kellu',x:8,y:4}},
  ents:[{id:'kw_r3a',kind:'npc',look:'weaver',fem:1,x:4,y:4,dir:'right',fixed:1,act:'weave',talk:()=>say([L('Domo','Tañi füta kachilla trülkey.','Mi marido suele trillar.','My husband usually threshes.'),N('«Y yo cuento los sacos, porque él se pierde.» Se ríe.','"And I count the sacks, because he loses track." She laughs.')]),bub:['Ngürekalen.']},
    {id:'kw_r3b',kind:'npc',look:'child',x:9,y:5,path:[[9,5],[10,6]],pause:60,talk:()=>say([L('Pichi che','Kiñe, epu, küla...','Uno, dos, tres...','One, two, three...'),N('Cuenta granos de trigo en el suelo, como su papá.','He counts grains of wheat on the floor, like his father.')]),bub:['Kiñe, epu...']}]}));
kyMap('kw_ruka4',Object.assign({},MAPS.l_ruka1,{region:'walung',era:'past',name:'Kiñe papay ñi ruka',g:{es:'La ruka de una abuela',en:'A grandmother\'s ruka'},chests:{'11,2':'lawen1'},edges:{down:{to:'kw_kellu',x:30,y:6}},
  ents:[{id:'kw_r4a',kind:'npc',look:'kuku',fem:1,x:5,y:4,dir:'down',fixed:1,seated:1,talk:()=>say([L('Papay','Walüng mew rume antü.','En verano, mucho sol.','In summer, a lot of sun.'),N('«Mi nieta anda diciendo que vio el fuego con ojos en el trigo. Yo también lo vi, hace muchos veranos. Siempre vuelve cuando la gente se olvida de cuidar el trigo entre todos.»','"My granddaughter goes around saying she saw the fire with eyes in the wheat. I saw it too, many summers ago. It always comes back when people forget to look after the wheat together."')]),bub:['Walüng...']}]}));

/* ---------------- Walüng II: the veranada ---------------- */
function kwGoatTalk(){const F=S.flags;
  if(F.kw_kid_done)return say([L('Pichi domo','Kutranwelay!','¡Ya no está enfermo!','He is not sick any more!'),N('El cabrito salta entre las piedras detrás de ella.','The kid goat jumps among the stones behind her.')]);
  if(!F.kw_kid_ask){F.kw_kid_ask=1;persist();
    return say([L('Pichi domo','Tañi pichi kapüra kutrani.','Mi cabrito está enfermo.','My little goat is sick.'),N('Una niña tiene en brazos un cabrito que tirita. «Comió algo malo en el humo. La abuela de la cocina tiene lawen. Si me traes lawen, se lo doy.»','A girl holds a shivering kid goat in her arms. "He ate something bad in the smoke. If you bring me lawen, I will give it to him."')])}
  if(!(S.items.lawen>0))return say([L('Pichi domo','Lawen?','¿Lawen?','Lawen?'),N('«Si tienes lawen, para mi cabrito...» (Necesitas un lawen.)','"If you have lawen, for my little goat..." (You need one lawen.)')]);
  S.items.lawen--;persist();
  say([N('Le das el lawen. La niña se lo da al cabrito, gota a gota. Esperan. Al rato, el cabrito se levanta y se sacude. Ella te mira: «¿Cómo se dice? Antes estaba enfermo, y ahora ya no.»','You give her the lawen. She gives it to the kid, drop by drop. You wait. After a while the kid stands up and shakes itself. She looks at you: "How do you say it? Before, he was sick, and now he is not any more."')],()=>
    kyAsk({m:'___',es:'«Ya no está enfermo»',en:'"He is not sick any more"'},[['kutranwelay','ya no está enfermo','he is not sick any more'],['petu kutrani','todavía está enfermo','he is still sick'],['kutranlay','no se enfermó','he did not get sick']],'kutranwelay',
      {'petu kutrani':['Petu es «todavía». Pero el cabrito ya salta.','Petu is "still". But the kid is already jumping.'],_:['-la- solo dice «no». Para «ya no»: -we-la-.','-la- only says "not". For "not any more": -we-la-.']},
      ()=>{F.kw_kid_done=1;S.gold+=30;persist();sfx('lvl');
        say([L(S.name,'Kutranwelay!','¡Ya no está enfermo!','He is not sick any more!'),praise(),N('La niña abraza al cabrito. Su abuelo, desde la ruka, te manda 30 de plata envueltos en un paño.','The girl hugs the kid. Her grandfather, from the ruka, sends you 30 silver wrapped in a cloth.')])}))}
kyPushEnts('kw_pewen',[
  {id:'kw_goat',kind:'npc',look:'childf',fem:1,x:24,y:9,path:[[22,9],[26,9]],pause:90,talk:()=>kwGoatTalk(),bub:['Tañi kapüra...']},
  {id:'kw_clouds',kind:'npc',look:'kuku',fem:1,x:29,y:4,dir:'down',fixed:1,talk:()=>say([L('Papay','Tromü pengey.','Se ven nubes.','Clouds can be seen.'),N('Mira el cielo sobre los pewen con la mano en la frente. «Nubes como lana peinada: viento mañana. Nubes como lana sucia: lluvia. Y ese humo que no sube recto... ese no es humo de fogón.»','She looks at the sky over the pewen with her hand to her brow. "Clouds like combed wool: wind tomorrow. Clouds like dirty wool: rain. And that smoke that does not rise straight... that is no hearth smoke."')]),bub:['Tromü...']},
  {id:'kw_camp',kind:'npc',look:'kona',x:21,y:8,dir:'left',fixed:1,talk:()=>say([L('Weche','Pun mew wangülen pengekey.','De noche se ven las estrellas.','At night the stars can be seen.'),N('Atiza el fuego del campamento. «Aquí arriba, de noche, hay más estrellas que ovejas. Y eso que tenemos muchas ovejas.»','He stirs the camp fire. "Up here, at night, there are more stars than sheep. And we have a lot of sheep."')]),bub:['Wangülen...']}]);

/* ---------------- Rimü: the lof of the long evenings ---------------- */
function krRoofTalk(){const F=S.flags;
  if(F.kr_roof_done)return say([L('Wentru','Mawüle, küme!','Si llueve, ¡bien!','If it rains, fine!'),N('El techo de la ruka está nuevo y apretado. «Ahora que llueva todo lo que quiera.»','The roof of the ruka is new and tight. "Now let it rain as much as it likes."')]);
  say([L('Wentru','Mawüayay...','Va a llover...','It is going to rain...'),N('Un hombre arregla el techo de su ruka antes de las lluvias. «Mi hijo tiene la paja y está durmiendo adentro de la ruka nueva. Llámalo: que salga para acá, conmigo.»','A man is mending the roof of his ruka before the rains. "My son has the straw and he is asleep inside the new ruka. Call him: tell him to come out here, to me."')],()=>
    kyAsk({m:'tripa___',es:'Al hijo: «¡sal para acá!»',en:'To the son: "come out here!"'},[['tripapange','sal para acá','come out here'],['tripamenge','sal para allá','go out there'],['tripange','sal','go out'],['tripapan','salí para acá','I came out here']],'tripapange',
      {tripamenge:['-me- es «para allá». El padre lo quiere acá: -pa-.','-me- is "thither". His father wants him here: -pa-.'],tripange:['Así sale, pero ¿hacia dónde? El padre lo quiere acá: -pa-.','That way he comes out, but toward where? His father wants him here: -pa-.'],_:['-n eres tú. Le hablas a él: -nge.','-n is you. You are speaking to him: -nge.']},
      ()=>{F.kr_roof_done=1;S.gold+=30;persist();sfx('lvl');
        say([L(S.name,'Tripapange!','¡Sal para acá!','Come out here!'),praise(),N('El muchacho sale con los ojos chicos y una gavilla de paja en cada brazo. Entre los tres, el techo queda listo antes de la primera lluvia. El hombre te da 30 de plata.','The boy comes out with sleepy eyes and a sheaf of straw under each arm. Between the three of you, the roof is done before the first rain. The man gives you 30 silver.')])}))}
function krHelpTalk(){const F=S.flags;
  if(F.kr_help_done)return say([L('Pichi domo','Kelluchi!','¡Que yo ayude!','Let me help!'),N('La niña pela piñones al lado de su abuela, muy concentrada.','The girl peels piñones next to her grandmother, very focused.')]);
  say([L('Papay','Ngülliw katrüaiñ.','Vamos a pelar piñones.','We are going to peel piñones.'),N('Una abuela pela ngülliw cocidos. La nieta la mira, quiere ayudar, pero no sabe cómo pedirlo. «Enséñale», te dice la abuela. «Para pedir para una misma se dice con -chi.»','A grandmother peels boiled ngülliw. Her granddaughter watches, wants to help, but does not know how to ask. "Teach her," the grandmother tells you. "To ask for yourself, you say it with -chi."')],()=>
    kyAsk({m:'kellu___',es:'Para la niña: «¡que yo ayude!»',en:'For the girl: "let me help!"'},[['kelluchi','que yo ayude','let me help'],['kellunge','¡ayuda! (tú)','help! (you)'],['kelluaiñ','ayudemos todos','let\'s all help'],['kellun','ayudé','I helped']],'kelluchi',
      {kellunge:['-nge le pide a otro. La niña quiere ayudar ella.','-nge asks someone else. The girl wants to help herself.'],kelluaiñ:['-aiñ es «todos nosotros». La niña pide para ella sola.','-aiñ is "all of us". The girl is asking for herself alone.'],_:['-n cuenta lo que ya hizo. Ella todavía no ha ayudado.','-n tells what she already did. She has not helped yet.']},
      ()=>{F.kr_help_done=1;S.items.kofke=(S.items.kofke||0)+1;persist();sfx('lvl');
        say([L('Pichi domo','Kelluchi!','¡Que yo ayude!','Let me help!'),praise(),N('La abuela le pasa un piñón. La niña lo pela con los dientes y se ríe. La abuela te da un kofke, de agradecida.','The grandmother passes her a piñón. The girl peels it with her teeth and laughs. The grandmother gives you a kofke, in thanks.')])}))}
kyPushEnts('kr_lof',[
  {id:'kr_roof',kind:'npc',look:'walker',x:12,y:4,dir:'up',fixed:1,talk:()=>krRoofTalk(),bub:['Mawüayay...']},
  {id:'kr_dry',kind:'npc',look:'gatherer',fem:1,x:20,y:5,path:[[18,5],[22,5]],pause:100,talk:()=>say([L('Domo','Ngülliw!','¡Piñones!','Piñones!'),N('Extiende ngülliw cocidos sobre una tela, para que se sequen y duren todo el invierno. Te da un puñado: están tibios.','She spreads boiled ngülliw on a cloth, so they dry and last all winter. She gives you a handful: they are warm.'),KYHEAL()]),bub:['Ngülliw!']},
  {id:'kr_kuku',kind:'npc',look:'kuku',fem:1,x:7,y:5,dir:'right',fixed:1,seated:1,talk:()=>krHelpTalk(),bub:['Ngülliw...']},
  {id:'kr_small',kind:'npc',look:'childf',fem:1,x:8,y:5,dir:'left',fixed:1,talk:()=>krHelpTalk(),bub:['Kellu...?']},
  {id:'kr_wood',kind:'npc',look:'kona',x:23,y:12,path:[[21,12],[26,12]],pause:110,talk:()=>say([L('Weche','Pukem küpayay.','Va a venir el invierno.','Winter will come.'),N('Carga leña para el fogón grande. «En las tardes largas el fuego come más que nosotros.»','He carries firewood for the big hearth. "In the long evenings the fire eats more than we do."')]),bub:['Mamüll!']}]);
MAPS.kr_lof.doors=Object.assign({},MAPS.kr_lof.doors,{'26,5':{to:'kr_ruka5',x:6,y:7}});
kyMap('kr_ruka5',Object.assign({},MAPS.l_trawun,{region:'rimu',era:'past',name:'Kiñe familia ñi ruka',g:{es:'La ruka nueva',en:'The new ruka'},chests:{},edges:{down:{to:'kr_lof',x:26,y:6}},
  ents:[{id:'kr_r5a',kind:'npc',look:'cook',fem:1,x:4,y:4,dir:'right',fixed:1,act:'cook',talk:()=>say([L('Domo','We ruka.','Ruka nueva.','A new ruka.'),N('«La levantamos este verano, entre todo el lof. Mi marido arregla el techo: dice que la primera lluvia es la que enseña dónde gotea.»','"We raised it this summer, the whole lof together. My husband is mending the roof: he says the first rain is the one that shows you where it leaks."')]),bub:['We ruka!']},
    {id:'kr_r5b',kind:'npc',look:'child',x:9,y:5,dir:'left',fixed:1,flag:'kr_roof_done',talk:()=>say([L('Pichi wentru','Umawtulen...','Estoy durmiendo...','I am sleeping...'),N('Un muchacho duerme abrazado a dos gavillas de paja.','A boy sleeps hugging two sheaves of straw.')]),bub:['Zzz...']}]}));

/* ---------------- the second floors ---------------- */
const KY_FLOOR2={
  kv1:{b:'kv1b',den:'kv_den',en:[['trayenko','kowek'],['kachu','kachu','nguruvilu'],['trayenko','tromu']],
    k:{q:L('Kura','Mawün ngelay.','Una piedra con un trigo seco tallado: no hay lluvia. ¿Qué le pides al cielo?','A stone carved with a dry stalk of wheat: there is no rain. What do you ask of the sky?'),
      opts:[{m:'mawünpe',es:'que llueva',en:'let it rain',ok:1},{m:'mawüny',es:'llovió',en:'it rained'},{m:'mawünlay',es:'no llovió',en:'it did not rain'},{m:'mawünkilpe',es:'que no llueva',en:'let it not rain'}]}},
  kf1:{b:'kf1b',den:'kf_den',en:[['kollof','kowek'],['trayenko','kollof'],['kuruf','kollof','tromu']],
    k:{q:L('Kura','Trafkintuaiñ.','Una piedra con un saco de sal y un pan tallados: un trueque. Ofreces la sal: «yo te daré». ¿Cómo lo dices?','A stone carved with a sack of salt and a loaf: a trade. You offer the salt: "I will give you". How do you say it?'),
      opts:[{m:'eluaeyu',es:'te daré',en:'I will give you',ok:1},{m:'eluaen',es:'me darás',en:'you will give me'},{m:'eluafiñ',es:'le daré',en:'I will give him/her'},{m:'eluaeymew',es:'te dará',en:'he will give you'}]}},
  kw1:{b:'kw1b',den:'kw_den',en:[['kachilla','kutral'],['fillkun','fillkun','llufken'],['kachilla','chakay']],
    k:{q:L('Kura','Liwen, Nawel ka eymi.','Una puerta de piedra en un paso angosto y oscuro. Dile a Liwen y a Nawel: «¡vamos todos!»','A stone door in a narrow, dark passage. Tell Liwen and Nawel: "let\'s all go!"'),
      opts:[{m:'amuaiñ',es:'vamos todos',en:'let\'s all go',ok:1},{m:'amuayu',es:'vamos los dos',en:'let\'s go, the two of us'},{m:'amun',es:'fui',en:'I went'},{m:'amumün',es:'vayan (todos)',en:'go, all of you'}]}},
  kw2:{b:'kw2b',den:'kw2_den',en:[['chakay','tromu'],['fillkun','chonchon','kachilla'],['tromu','chakay']],
    k:{q:L('Kura','Pengelay ti rüpü.','El humo tapa la puerta de piedra: no se ve. ¿Cómo pides «que se vea»?','The smoke covers the stone door: it cannot be seen. How do you ask "let it be seen"?'),
      opts:[{m:'pengepe',es:'que se vea',en:'let it be seen',ok:1},{m:'pengelay',es:'no se ve',en:'it is not seen'},{m:'pengewelay',es:'ya no se ve',en:'it is not seen any more'},{m:'pengey',es:'se vio',en:'it was seen'}]}},
  kr1:{b:'kr1b',den:'kr_den',en:[['changle','kilkil'],['foki','changle'],['laftrache','foki','dewu']],
    k:{q:L('Kura','Kiñe epew...','Una piedra cuenta un epew que no vio: «dicen que vino el zorro». ¿Cómo lo cuenta?','A stone tells an epew it did not see: "they say the fox came". How does it tell it?'),
      opts:[{m:'ngürü küparkey',es:'dicen que vino el zorro',en:'they say the fox came',ok:1},{m:'ngürü küpay',es:'vino el zorro',en:'the fox came'},{m:'ngürü küpalay',es:'no vino el zorro',en:'the fox did not come'},{m:'ngürü küpakey',es:'el zorro suele venir',en:'the fox usually comes'}]}},
  kr2:{b:'kr2b',den:'kr2_den',en:[['tapul','kuruf'],['tapul','changle','kilkil'],['foki','tapul']],
    k:{q:L('Kura','Kom dungu wiñotukey.','La piedra del eco da vuelta todo lo que oye. Para que te crea, dile «yo no vine».','The stone of the echo turns around everything it hears. For it to believe you, tell it "I did not come".'),
      opts:[{m:'küpalan',es:'no vine',en:'I did not come',ok:1},{m:'küpalay',es:'no vino',en:'he did not come'},{m:'küpalaymi',es:'no viniste',en:'you did not come'},{m:'küpan',es:'vine',en:'I came'}]}}};
for(const a in KY_FLOOR2){const f=KY_FLOOR2[a],A=MAPS[a];if(!A||!KYROWS[f.b])continue;
  const base=A.name,gs=A.g||{es:base,en:base};
  kyMap(f.b,Object.assign({},A,{name:base+' · 2',g:{es:gs.es+' (piso 2)',en:gs.en+' (floor 2)'},edges:{left:{to:a,x:19,y:9}},stairs:{to:f.den,x:8,y:9},
    chests:{'20,1':'lawen1','13,2':'murke2'},stones:{},signs:{},pz:undefined,konew:{'18,5':f.k},
    ents:f.en.map((p,i)=>({kind:'enemy',x:[1,12,16][i],y:[9,8,2][i],party:p}))}));
  A.name=base+' · 1';A.g={es:gs.es+' (piso 1)',en:gs.en+' (floor 1)'};
  A.stairs=Object.assign({},A.stairs,{to:f.b,x:1,y:5});
  if(MAPS[f.den])MAPS[f.den].stairs=Object.assign({},MAPS[f.den].stairs,{to:f.b,x:19,y:9})}
/* the dens share their rows (kd_den), so each den's own stairs are what point back up */
/* the grammar doors speak as stones, not riddles */
{const _kn=konew;konew=function(x,y,K){if(!K||!K.gram)return _kn.apply(this,arguments);
  const ask=()=>choose(L('','___?','¿Qué dices?','What do you say?'),kyShuf(K.opts.map((o,k)=>({m:o.m,g:G(o),v:k}))),v=>{if(v===null)return;
    if(K.opts[v].ok){setTileFlag(x,y);sfx('door');persist();return say([L(S.name,K.opts[v].m,K.opts[v].es,K.opts[v].en),praise(),N('La piedra te cree, y la puerta se abre.','The stone believes you, and the door opens.')])}
    sfx('bad');say([N('La piedra no se mueve. Mira bien qué terminación pide.','The stone does not move. Look carefully at which ending it asks for.')],ask)},true,true);
  say([K.q],ask)}}
for(const a in KY_FLOOR2)KY_FLOOR2[a].k.gram=1;
/* two enemies of the summer maps were standing inside trees */
for(const [id,x0,y0,x1,y1] of [['kw_kellu',26,2,24,2],['kw_pewen',12,12,14,12]]){const e=(MAPS[id].ents||[]).find(e=>e.kind==='enemy'&&e.x===x0&&e.y===y0);if(e){e.x=x1;e.y=y1}}

/* ---------------- the secrets of each chapter, counted in Küdaw as Pukem's are ---------------- */
/* the seasons already had their own lists (src/kuypewun.js, kuytraf.js, kuyseason.js and the "more to find" files): add the new errands to them */
{const f=k=>()=>!!ksF()[k];
  KS_LIST['Walüng I'].push(f('kw_bread_done'),f('kw_birds_done'));KS_LIST['Walüng II'].push(f('kw_kid_done'));
  KS_LIST['Rimü I'].push(f('kr_roof_done'),f('kr_help_done'))}
var KS_SHOW={'Pewün I':F=>!!F.ky_pewun,'Pewün II':F=>!!F.ky_pewun1_done,'Walüng I':F=>!!F.ky_walung,'Walüng II':F=>!!F.ky_walung1_done,'Rimü I':F=>!!F.ky_rimu,'Rimü II':F=>!!F.ky_rimu1_done};
/* the seasons' quest lists are built fresh (src/kuypewun.js), which dropped the secrets line after winter: add it back at the end */
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments);const F=ksF();if(!F.liwen||ls.some(l=>l&&/Secretos/.test(l.m||'')))return ls;
  const parts=Object.keys(KS_LIST).filter(ch=>ch==='Pukem I'||(KS_SHOW[ch]?KS_SHOW[ch](F):ch==='Pukem II'&&F.kq_arc2)).map(ch=>{const [n,t]=ksCount(ch);return ch+' '+n+'/'+t});
  const G2=[];for(let i=0;i<parts.length;i+=2)G2.push(parts.slice(i,i+2).join(' · '));G2.forEach((g,i)=>ls.push(L('',(i?'✦ ':'✦ Secretos · ')+g,'Cosas escondidas: nichos, cofres, cosas enterradas, voces, gente que necesita ayuda. No todas se ven a la primera.','Hidden things: nooks, chests, buried things, voices, people who need help. Not all of them show at first sight.')));return ls}}

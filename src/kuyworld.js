/* ============================================================
   KUYFI MAPU: the world
   1. the present: Game 1's places as they are today (the sea road, the lof, Ngoyman mapu and its cave, in ruins)
   2. the past, Pukem (winter): the lof of the ancestors, the snow forest, the frozen wetland, the hill, the frozen lake
      and the Ifünche's cave under the empty ruka
   ============================================================ */
WXT.pukem=[['pire',6],['tromu',3],['kuruf',1]];
{const _wk=wxKey;wxKey=function(){if(M&&M.wxk&&!M.interior)return M.wxk;return _wk()}}
SONGSET.pukem=SONGSET.pewenche;
WARPS.pukem=[{m:'Ifünche ñi lolo',es:'Entrada de la cueva (la ruka vacía)',en:'Cave entrance (the empty ruka)',to:['k_ruka2',7,5]},{m:'Pukem lof',es:'El lof de los antiguos',en:'The ancestors\' lof',to:['k_lof',14,6]},{m:'Winkul',es:'El kütral de la loma',en:'The kütral on the hill',to:['k_winkul',15,6]}];
const KYK1={q:L('Konew','Pukem mew küpakey; lig ngey, wütreley. Chem am ta tatey?','Suele venir en invierno; es blanca, está fría. ¿Qué será?','It usually comes in winter; it is white, it is cold. What could it be?'),
  opts:[{m:'pire',es:'nieve',en:'snow',ok:1},{m:'kütral',es:'fuego',en:'fire'},{m:'antü',es:'sol',en:'sun'},{m:'kura',es:'piedra',en:'stone'}],reward:'piwke'};
const KYK3={q:L('Konew','Epu che amuayu, kiñe che amuchi, küla che amuaiñ. Chem am ta -ayu?','Dos personas: amuayu; una: amuchi; tres: amuaiñ. ¿Qué dice -ayu?','Two people: amuayu; one: amuchi; three: amuaiñ. What does -ayu say?'),
  opts:[{m:'-ayu',es:'tú y yo',en:'you and I',ok:1},{m:'-chi',es:'yo solo',en:'just me'},{m:'-aiñ',es:'todos nosotros',en:'all of us'},{m:'-mu',es:'ustedes dos',en:'you two'}],reward:'piwke'};
STONES.ke={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chem dungu rumel femkey?»','Una piedra tallada pregunta: «¿Qué es lo que pasa siempre?»','A carved stone asks: "What is it that always happens?"'),
    N('-ke- dice lo que pasa siempre, la costumbre: küpakey «suele venir».','-ke- says what always happens, the habit: küpakey "it usually comes".')],
  qs:[{q:N('Pukem mew ___ (en invierno suele nevar).','In winter ___ (it usually snows).'),o:['pirey','pirekey','pireken'],a:'pirekey'},
      {q:N('Pun mew iñche umawtu___ (de noche suelo dormir).','At night I ___ sleep (I usually sleep).'),o:['umawtukey','umawtukeymi','umawtuken'],a:'umawtuken'},
      {q:N('Eymi pukem mew wütre___ (en invierno sueles tener frío).','In winter you usually ___ cold.'),o:['wütreken','wütrekey','wütrekeymi'],a:'wütrekeymi'}]};
STONES.yu={intro:[L('Kura','Kiñe wirintungechi kura pi: «Epu che ñi dungun.»','Una piedra tallada dice: «La palabra de dos personas.»','A carved stone says: "The word of two people."'),
    N('-ayu es «tú y yo, los dos». amuayu: «vamos, los dos».','-ayu is "you and I, the two of us". amuayu: "let\'s go, the two of us".')],
  qs:[{q:N('Liwen y tú quieren cantar juntos: ¡ülkantu___!','Liwen and you want to sing together: ülkantu___!'),o:['ülkantumu','ülkantunge','ülkantuayu'],a:'ülkantuayu'},
      {q:N('¿Cuál es «busquemos, los dos»?','Which one is "let\'s look for it, the two of us"?'),o:['kintuaiñ','kintuayu','kintumu'],a:'kintuayu'},
      {q:N('-mu le habla a...','-mu speaks to...'),o:['tú y yo','dos personas (ustedes dos)','todos nosotros'],a:'dos personas (ustedes dos)'}]};
function kyMap(id,def){def.region=def.region||'pukem';def.rows=KYROWS[id];def.w=def.rows[0].length;def.h=def.rows.length;MAPS[id]=def}
const KYOUT={floor:'.',bg:'mount',pal:'pewenche',wxk:'pukem',trees:'pewen',era:'past'};
RFLAG.pukem='ky_pukem_done';
const KY_NOWEST=[N('Hacia el oeste solo hay niebla. Por ahí llegaste; por ahí no se vuelve.','To the west there is only fog. That is how you came; that is not the way back.')];
const KY_TALK1=[N('Liwen te llama desde su ruka. Mejor habla con ella antes de salir del lof.','Liwen calls to you from her ruka. Better talk to her before leaving the lof.')];
kyMap('k_lof',Object.assign({},KYOUT,{name:'Pukem lof',g:{es:'El lof del pasado, en pukem (invierno)',en:'The lof of the past, in pukem (winter)'},song:'pewLof',
  doors:{'3,3':{to:'k_ruka1',x:6,y:7},'9,3':{to:'k_ruka3',x:6,y:7},'27,11':{to:'k_ruka2',x:6,y:7},'21,3':{to:'k_ruka4',x:6,y:7},'15,11':{to:'k_ruka5',x:6,y:7},'3,7':{to:'k_ruka6',x:6,y:7},'19,12':{to:'k_ruka8',x:6,y:7},'31,10':{to:'k_ruka7',x:6,y:7}},scenes:[{type:'palin',x:19,y:5,w:12,h:3}],
  edges:{left:{req:'_never',reqMsg:KY_NOWEST},up:{to:'k_mawida',x:16,y:13,req:'liwen',reqMsg:KY_TALK1},right:{to:'k_menoko',x:1,y:6,req:'liwen',reqMsg:KY_TALK1}},
  ents:[
   {id:'ky_liwen',kind:'npc',look:'liwen',fem:1,x:4,y:5,dir:'down',fixed:1,req:'ky_arrive',talk:()=>kyLiwenTalk(),bub:['Amuayu!','Mari mari!']},
   {id:'ky_kimche',kind:'npc',look:'kuku',fem:1,x:13,y:5,dir:'right',fixed:1,req:'ky_arrive',talk:()=>kyKimcheTalk(),bub:['Küpange...','Pukem mew...']},
   {id:'ky_weaver',kind:'npc',look:'weaver',fem:1,x:6,y:4,dir:'up',act:'weave',fixed:1,talk:()=>kyWeaverTalk(),bub:['Ngürekalen.']},
   {id:'ky_cook',kind:'npc',look:'cook',fem:1,x:21,y:10,act:'cook',fixed:1,talk:()=>kyCookTalk(),bub:['Iyael!']},
   {id:'ky_lonko',kind:'npc',look:'lonko',x:25,y:1,path:[[19,1],[29,1]],pause:160,talk:()=>kyLonkoTalk(),bub:['Mari mari!']},
   {id:'ky_kona',kind:'npc',look:'kona',x:8,y:9,path:[[8,9],[13,9]],pause:120,act:'wood',talk:()=>kyKonaTalk(),bub:['Wütreley!','Mamüll yelen.']},
   {id:'ky_child',kind:'npc',look:'child',x:18,y:12,path:[[18,12],[23,12]],pause:90,talk:()=>kyChildTalk(),bub:['Pire!','Awkantuayu!']},
   {id:'ky_child2',kind:'npc',look:'childf',fem:1,x:11,y:6,path:[[11,6],[11,5],[7,5]]   /* Dec 19: she used to run where the nemülwe now stands */,pause:70,talk:()=>say([L('Pichi domo','Liwen ñi wenüy eymi?','¿Eres amigo de Liwen?','Are you Liwen\'s friend?'),N('Una niña te sigue a saltitos y se esconde detrás de la ruka cuando la miras.','A little girl hops along behind you and hides behind the ruka when you look at her.')]),bub:['Iney eymi?']},
   {id:'ky_story',kind:'npc',look:'elder',x:16,y:6,dir:'left',fixed:1,seated:1,talk:()=>kyStoryTalk(),bub:['Kiñe epew...','Kuyfi...']},
   {id:'ky_herb',kind:'npc',look:'gatherer',fem:1,x:23,y:9,path:[[23,9],[27,9]],pause:100,talk:()=>kyHerbTalk(),bub:['Lawen...','Foye!']},
   {id:'ky_shep',kind:'npc',look:'walker',x:24,y:11,dir:'down',fixed:1,talk:()=>kyShepherdTalk(),bub:['Ufisa!','Ñamüy...']},
   {id:'ky_of1',kind:'animal',look:'ofisa',x:23,y:12,pen:[22,12,25,12]},{id:'ky_of2',kind:'animal',look:'ofisa',x:25,y:12,pen:[22,12,25,12]},
   {id:'ky_trader',kind:'npc',look:'seller',x:29,y:9,dir:'left',fixed:1,talk:()=>kyTraderTalk(),bub:['Trafkintuaiñ!']},
   {id:'ky_palin1',kind:'npc',look:'walker',x:31,y:6,dir:'left',fixed:1,talk:()=>kyPalinTalk(),bub:['Palituaiñ?','Kom pu che!']},
   {id:'ky_palin2',kind:'npc',look:'kona',x:20,y:4,path:[[20,4],[29,4]],pause:30,talk:()=>say([L('Weche','Pali! Pali!','¡La pali! ¡La pali!','The pali! The pali!'),N('Un joven corre por el borde de la cancha con el wiño al hombro.','A young man runs along the edge of the field with his wiño over his shoulder.')]),bub:['Küpange!']},
   {id:'ky_gran',kind:'npc',look:'kuku',fem:1,x:30,y:3,dir:'down',fixed:1,seated:1,talk:()=>kyGrandmaTalk(),bub:['♪ ...']},
   {id:'ky_mother',kind:'npc',look:'gatherer',fem:1,x:7,y:6,dir:'left',fixed:1,talk:()=>kyMotherTalk(),bub:['Umawtunge...']},
   {id:'ky_dog',kind:'npc',look:'dog',x:12,y:10,path:[[12,10],[16,10],[16,9],[12,9]],pause:40,talk:()=>kyDogTalk()}]}));
kyMap('k_mawida',Object.assign({},KYOUT,{name:'Pire mawida',g:{es:'El monte nevado',en:'The snowy forest'},song:'pew',
  edges:{down:{to:'k_lof',x:16,y:1,req:'ky_meet',reqMsg:[N('Alguien sigue cantando entre los árboles, al oeste. Y gritó pidiendo ayuda.','Someone is still singing among the trees, to the west. And cried out for help.')]},right:{to:'k_winkul',x:1,y:7,req:'ky_meet',reqMsg:[N('Alguien sigue cantando entre los árboles, al oeste. Y gritó pidiendo ayuda.','Someone is still singing among the trees, to the west. And cried out for help.')]}},
  chests:{'4,6':'lawen1','28,2':'piwke'},konew:{'28,4':KYK1},
  ents:[{id:'ky_liwen_m',kind:'npc',look:'liwen',fem:1,x:8,y:7,dir:'right',fixed:1,flag:'ky_meet',talk:()=>kyLiwenMeet(),bub:['♪ ...','Kelluen!']},
    {kind:'enemy',x:19,y:5,party:['piretrewa','piretrewa'],req:'ky_meet'},{kind:'enemy',x:12,y:8,party:['kilkil','kilkil'],req:'ky_meet'},
    {kind:'enemy',x:24,y:8,party:['aliwen','trangli'],req:'ky_meet'},{kind:'enemy',x:6,y:13,party:['piretrewa','piretrewa','piretrewa'],req:'ky_meet'},
    {id:'ky_sh1',kind:'animal',look:'ofisa',x:3,y:2,pen:[2,2,3,2],req:'ky_sheep_ask',talk:e=>kySheepTalk(e)},
    {id:'ky_fiura',kind:'enemy',x:12,y:12,party:['fiura'],fixed:1,mini:1,flag:'ky_fiura',req:'ky_q_foye_ask',pre:KY_FIURA_PRE,post:()=>kyFiuraWon()}]}));
kyMap('k_menoko',Object.assign({},KYOUT,{name:'Pukem menoko',g:{es:'El humedal helado',en:'The frozen wetland'},song:'pew',
  edges:{left:{to:'k_lof',x:32,y:8},up:{to:'k_winkul',x:26,y:13}},chests:{'16,2':'rune','7,11':'foye'},stones:{'12,5':'ke'},
  signs:{'20,7':[N('Junto al agua helada crece un árbol de hojas verdes y brillantes que no se le caen ni en pukem: un foye, canelo. Está más al oeste, bajo la roca.','By the frozen water grows a tree with bright green leaves that do not fall even in pukem: a foye, canelo. It is further west, under the rock.')]},
  ents:[{kind:'enemy',x:9,y:5,party:['tromu','kuchifilu']},{kind:'enemy',x:20,y:8,party:['kuchifilu']},{kind:'enemy',x:29,y:4,party:['pirepiru','pirepiru','pirepiru']},{kind:'enemy',x:5,y:7,party:['kuchifilu','tromu']}]}));
MAPS.k_menoko.rows=MAPS.k_menoko.rows.map((r,y)=>y===11?r.slice(0,7)+'C'+r.slice(8):y===7?r.slice(0,20)+'I'+r.slice(21):r);
kyMap('k_winkul',Object.assign({},KYOUT,{name:'Winkul',g:{es:'La loma',en:'The hill'},song:'pew',
  edges:{left:{to:'k_mawida',x:30,y:7},down:{to:'k_menoko',x:26,y:1},up:{to:'k_lafken',x:17,y:11}},chests:{'11,2':'piwke'},
  signs:{'7,5':[N('Un palo clavado en la nieve señala hacia el norte, loma arriba: «Pire lafken». El lago helado. Dicen que en el hielo no se camina: se resbala hasta chocar con algo.','A pole stuck in the snow points north, up the hill: «Pire lafken». The frozen lake. They say that on the ice you do not walk: you slide until you hit something.')]},
  ents:[{kind:'enemy',x:8,y:5,party:['kuruf','kilkil']},{kind:'enemy',x:22,y:9,party:['kuruf','llufken']},{kind:'enemy',x:5,y:12,party:['trangli','trangli']},{kind:'enemy',x:20,y:4,party:['llufken','llufken']}]}));
MAPS.k_winkul.rows=MAPS.k_winkul.rows.map((r,y)=>y===5?r.slice(0,7)+'I'+r.slice(8):r);
kyMap('k_lafken',Object.assign({},KYOUT,{name:'Pire lafken',g:{es:'El lago helado: en el hielo se resbala',en:'The frozen lake: on the ice you slide'},song:'pew',
  edges:{down:{to:'k_winkul',x:4,y:1}},chests:{'19,5':'piwke','27,3':'murke2'},   // the kullkull is retired (Dec 10): it returns as a spirit's instrument
  ents:[{kind:'enemy',x:12,y:11,party:['trangli','llufken']},{kind:'enemy',x:24,y:11,party:['pirepiru','pirepiru','trangli']},
    {id:'ky_ftrewa',kind:'enemy',x:3,y:11,party:['ftrewa','piretrewa'],fixed:1,mini:1,flag:'ky_ftrewa',pre:[N('En la orilla del lago, un perro blanco enorme, de ojos helados, se levanta de la nieve. Detrás de él aúlla la jauría.','On the lake shore a huge white dog with frozen eyes rises out of the snow. Behind it the pack howls.'),L('Liwen','Fütra pire trewa! Awkantuayu: rumel lefkey.','¡El gran perro de nieve! Juguemos, tú y yo: siempre corre.','The great snow dog! Let\'s play, you and I: it always runs.')],post:()=>{S.gold+=30;persist();sfx('lvl');say([N('El gran perro de nieve se sacude, gime y se pierde ventisca adentro con su jauría. En la nieve quedan küla mari (30) ngülliw.','The great snow dog shakes itself, whines and vanishes into the blizzard with its pack. Left in the snow: küla mari (30) ngülliw.')])}}]}));
kyMap('k_ruka1',Object.assign({},MAPS.l_ruka1,{region:'pukem',era:'past',name:'Liwen ñi ruka',g:{es:'La ruka de Liwen',en:'Liwen\'s ruka'},chests:{},edges:{down:{to:'k_lof',x:3,y:4}},ents:[]}));
kyMap('k_ruka3',Object.assign({},MAPS.l_trawun,{region:'pukem',era:'past',name:'Kimche ñi ruka',g:{es:'La ruka de la papay sabia',en:'The wise papay\'s ruka'},chests:{},signs:{},edges:{down:{to:'k_lof',x:9,y:4}},ents:[]}));
kyMap('k_ruka2',Object.assign({},MAPS.l_ruka2,{region:'pukem',era:'past',name:'Ñamkülechi ruka',g:{es:'La ruka vacía',en:'The empty ruka'},
  edges:{down:{to:'k_lof',x:27,y:12}},stairs:{to:'kd1',x:1,y:6,req:'kimke',reqMsg:[N('Un hoyo en el piso baja a la oscuridad. Desde abajo sube un olor a humedad y un ruido de saltos. Mejor hablar primero con la papay sabia.','A hole in the floor goes down into the dark. A damp smell and a sound of hopping come from below. Better speak with the wise papay first.')]},ents:[]}));
MAPS.k_ruka4=Object.assign({},MAPS.k_ruka3,{name:'Lawentuchefe ñi ruka',g:{es:'La ruka de la lawentuchefe',en:'The herbalist\'s ruka'},edges:{down:{to:'k_lof',x:21,y:4}},
  ents:[{id:'ky_sick',kind:'npc',look:'child',x:9,y:3,dir:'down',fixed:1,seated:1,talk:()=>say(S.flags.ky_q_foye?[L('Pichi che','Kümelkalen!','¡Estoy bien!','I am well!'),N('El niño ya juega sentado en su cama.','The child is already playing, sitting up in his bed.')]:[L('Pichi che','Are... arelen...','Fiebre... tengo fiebre...','Fever... I have a fever...'),N('Un niño con la cara hinchada tirita bajo un makuñ. Huele a monte y a algo podrido.','A child with a swollen face shivers under a makuñ. He smells of forest and of something rotten.')])}]});
MAPS.k_ruka6=Object.assign({},MAPS.k_ruka1,{name:'Kiñe ruka',g:{es:'Una ruka del lof',en:'A ruka of the lof'},edges:{down:{to:'k_lof',x:3,y:8}},chests:{'11,2':'murke2'},
  ents:[{id:'ky_fam1',kind:'npc',look:'weaver',fem:1,x:4,y:4,dir:'right',fixed:1,act:'weave',talk:()=>say([L('Domo','Konpange, anünge.','Pasa, siéntate.','Come in, sit down.'),N('Una mujer teje junto al fuego; dos niños duermen bajo un makuñ.','A woman weaves by the fire; two children sleep under a makuñ.')]),bub:['Ngürekalen.']},
    {id:'ky_fam2',kind:'npc',look:'child',x:9,y:5,dir:'left',fixed:1,seated:1,talk:()=>say([L('Pichi che','Umawtulen...','Estoy durmiendo...','I am sleeping...')])}]});
MAPS.k_ruka7=Object.assign({},MAPS.k_ruka3,{name:'Trafkintufe ñi ruka',g:{es:'La ruka del que cambia cosas',en:'The trader\'s ruka'},edges:{down:{to:'k_lof',x:31,y:11}},chests:{'11,2':'lawen1'},signs:{},
  ents:[{id:'ky_trw',kind:'npc',look:'cook',fem:1,x:4,y:4,dir:'right',fixed:1,act:'cook',talk:()=>say([L('Domo','Tañi füta trafkintukey.','Mi marido cambia cosas.','My husband trades things.'),N('«Trae cosas de lejos: sal del mar, ngülliw de la cordillera. Si necesitas algo, háblale afuera.»','"He brings things from far away: salt from the sea, ngülliw from the mountains. If you need something, talk to him outside."')]),bub:['Iyael!']}]});
MAPS.k_ruka8=Object.assign({},MAPS.k_ruka1,{name:'Pu palife ñi ruka',g:{es:'La ruka de los palife',en:'The palin players\' ruka'},edges:{down:{to:'k_lof',x:19,y:13}},chests:{},
  ents:[{id:'ky_pal3',kind:'npc',look:'kona',x:9,y:4,dir:'left',fixed:1,talk:()=>say([L('Palife','Tañi wiño!','¡Mi wiño!','My wiño!'),N('Un joven endereza un wiño nuevo al calor del fuego. Hay cinco más apoyados en la pared.','A young man straightens a new wiño in the heat of the fire. Five more lean against the wall.')]),bub:['Wiño...']}]});
MAPS.k_ruka5=Object.assign({},MAPS.k_ruka1,{name:'Epewtufe ñi ruka',g:{es:'La ruka del que cuenta epew',en:'The storyteller\'s ruka'},edges:{down:{to:'k_lof',x:15,y:12}},chests:{'11,2':'lawen1'},
  ents:[{id:'ky_oldw',kind:'npc',look:'kuku',fem:1,x:4,y:4,dir:'right',fixed:1,seated:1,talk:()=>say([L('Papay','Tañi füta rumel nütramkakey.','Mi marido siempre cuenta historias.','My husband is always telling stories.'),N('«Y yo siempre las escucho», se ríe.','"And I always listen," she laughs.')]),bub:['Nütramkakey...']}]});
const KYD={floor:'_',bg:'cave',song:'pewCave',pal:'wilcave',dungeon:1,era:'past'};
kyMap('kd1',Object.assign({},KYD,{name:'Ifünche ñi lolo · 1',g:{es:'La cueva del Ifünche (piso 1)',en:'The Ifünche\'s cave (floor 1)'},
  edges:{left:{to:'k_ruka2',x:7,y:5}},stairs:{to:'kd2',x:1,y:6},chests:{'8,9':'lawen1','20,1':'piwke'},
  pz:{kind:'J',tiles:{'14,2':{lab:'pukem',col:'#e8f0ff',i:0},'17,2':{lab:'pewün',col:'#60d070',i:1},'11,2':{lab:'walüng',col:'#f0b030',i:2}}},
  signs:{'13,8':[L('Kura','Kiñe wirintungechi kura pi: «Pukem, pewün, walüng.»','Una piedra tallada: «invierno, primavera, verano». El año camina en orden. Tres braseros esperan su fuego.','A carved stone: «winter, spring, summer». The year walks in order. Three braziers wait for their fire.')]},
  ents:[{kind:'enemy',x:4,y:3,party:['pirepiru','pirepiru','pirepiru']},{kind:'enemy',x:12,y:6,party:['tromu','trangli']},{kind:'enemy',x:16,y:8,party:['kilkil','piretrewa']}]}));
kyMap('kd2',Object.assign({},KYD,{name:'Ifünche ñi lolo · 2',g:{es:'La cueva del Ifünche (piso 2)',en:'The Ifünche\'s cave (floor 2)'},
  edges:{left:{to:'kd1',x:19,y:9}},stairs:{to:'kd3',x:1,y:6},chests:{'13,2':'lawen1','19,1':'rune','16,9':'piwke'},konew:{'16,8':K2},stones:{'14,5':'yu'},
  signs:{},
  ents:[{kind:'enemy',x:5,y:2,party:['piretrewa','piretrewa','tromu']},{kind:'enemy',x:12,y:8,party:['kuruf','kilkil']},
    {id:'kymini2',kind:'enemy',x:17,y:5,   /* Dec 19: in front of the stone door, so he cannot be walked around */party:['ngurufe'],fixed:1,mini:1,flag:'kymini2',
     pre:[N('Delante de la puerta de piedra, entre la paja y la lana robada, duerme un zorro negro, flaco y largo, con un collar de hilos de todos los colores. Abre un ojo amarillo: ¡el zorro ladrón!','In front of the stone door, among the straw and the stolen wool, sleeps a black fox, long and thin, with a collar of threads of every colour. It opens one yellow eye: the thief fox!'),
       L('Liwen','Eymi ta weñefe ürke ngürü!','¡Así que tú eras el zorro ladrón!','So you are the thief fox!')],post:()=>kyKoloWon()}]}));
kyMap('kd3',Object.assign({},KYD,{name:'Ifünche ñi lolo · 3',g:{es:'La cueva del Ifünche (piso 3)',en:'The Ifünche\'s cave (floor 3)'},
  pz:{kind:'N',tiles:{'17,2':{lab:'pukem',i:0},'3,2':{lab:'pewün',i:1},'10,6':{lab:'walüng',i:2}},hint:N('Pista: otra vez el año en orden: pukem, pewün, walüng.','Hint: the year in order again: pukem, pewün, walüng.')},
  edges:{left:{to:'kd2',x:19,y:3}},stairs:{to:'kd_den',x:8,y:9},chests:{'11,1':'lawen1'},konew:{'18,4':KYK3},
  ents:[{kind:'enemy',x:4,y:5,party:['tromu','tromu']},{kind:'enemy',x:11,y:3,party:['trangli','trangli']},
    {id:'kymini3',kind:'enemy',x:20,y:5,   /* Dec 19: in front of the konew that closes the stairs */party:['kilkil','kilkil','trangli'],fixed:1,mini:1,flag:'kymini3',
     pre:[N('Tres sombras cuidan la bajada a la cueva del Ifünche.','Three shadows guard the way down to the Ifünche\'s den.')]}]}));
/* Dec 19 (Brandon: "a door in the Ifünche's cave, where the kilkil miniboss is, that is just randomly there and blocks nothing"):
   the konew stood alone in the middle of the room. Now it closes the stairs: the three wekufü stand in front of it, and rock on both sides */
MAPS.kd3.rows=MAPS.kd3.rows.map((r,y)=>y===4?r.slice(0,18)+'_'+r.slice(19):y===5?r.slice(0,19)+'E'+r.slice(20):y===6?r.slice(0,19)+'%K'+r.slice(21):y===7?r.slice(0,19)+'%'+r.slice(20):r);   // the braziers' stone door moved too: it stood in the open; now it opens the way to the three
MAPS.kd3.konew={'20,6':MAPS.kd3.konew['18,4']};
kyMap('kd_den',Object.assign({},KYD,{name:'Ifünche ñi ruka',g:{es:'La cueva del Ifünche',en:'The Ifünche\'s den'},
  stairs:{to:'kd3',x:20,y:6},
  ents:[{id:'ifun',kind:'enemy',x:8,y:4,party:['ifunche'],fixed:1,boss:1,flag:'ky_ifun',
    pre:[N('En el fondo de la cueva, entre huesos y hilos de lana, algo salta en una sola pierna. Tiene la cabeza torcida hacia atrás y la boca cosida con un hilo rojo. Respira por la nariz, con silbidos, y en cada silbido se oyen palabras ajenas.','At the bottom of the cave, among bones and threads of wool, something hops on a single leg. Its head is twisted backward and its mouth is sewn shut with red thread. It breathes through its nose, whistling, and in every whistle there are other people\'s words.'),
         L('Liwen','Ifünche! Nütramkayayu: kimnieayu chem femkey.','¡El Ifünche! Conversemos, tú y yo: sabremos lo que hace.','The Ifünche! Let\'s talk it over, you and I: we will know what it does.')],
    post:()=>kyIfunWon()}]}));

/* ---------- the present: Game 1's places, seen in the present day, as the start of the story ---------- */
const KPR=(id,ov)=>{const d=Object.assign({},MAPS[id],{region:'kpres',sbt:null,dive:null,tablets:null,konew:null,digs:null,chests:{},stones:{},signs:{},scenes:[],pz:null,ents:[]},ov);d.rows=MAPS[id].rows.slice();d.w=d.rows[0].length;d.h=d.rows.length;return d};
const kpTile=(id,x,y,ch)=>{const r=MAPS[id].rows;r[y]=r[y].slice(0,x)+ch+r[y].slice(x+1)};
SONGSET.kpres=SONGSET.lafkenche||SONGSET.pewenche;
/* the shades of the present-day fog: Game 1's late wekufü, drawn as memories (fdungeon's violet wash) and weaker, for a hero who starts over */
ET.kp_am={name:'ngoyman ñi püllü',hp:16,atk:5,xp:10,gold:[6,9],bs:46,art:'ngoyam'};
ET.kp_mewlen={name:'mewlen ñi püllü',hp:18,atk:6,xp:12,gold:[7,10],bs:44,fly:true,art:'mewlen'};
ET.kp_toro={name:'kurü toro ñi püllü',hp:34,atk:7,xp:22,gold:[14,18],bs:72,armor:1,mini:1,art:'kurutoro'};
MAPS.kp_rupu=KPR('rupu',{name:'Lafken rüpü',g:{es:'El camino del mar, hoy',en:'The sea road, today'},
  edges:{right:{to:'kp_lof',x:1,y:9},left:{to:'kp_ngoyman',x:16,y:6,req:'kp_sent',reqMsg:[N('Al oeste, la niebla vuelve a juntarse donde estaba Ngoyman mapu. Tu kuku te está esperando en el lof (al este).','To the west, the fog is gathering again where Ngoyman mapu was. Your kuku is waiting for you in the lof (to the east).')]}},
  ents:[{kind:'enemy',x:11,y:4,party:['laftrache']},{kind:'enemy',x:20,y:7,party:['laftrache','chonchon']},
    {id:'kp_fisher',kind:'npc',look:'fisher',x:4,y:3,dir:'down',fixed:1,talk:()=>kpFisherTalk(),bub:['Challwa...','Ngoyman!']},
    {id:'kp_dog',kind:'npc',look:'dog',x:24,y:9,path:[[24,9],[27,9],[27,10],[24,10]],pause:50,req:'kp_dog_ask',talk:()=>kpDogTalk()}]});
kpTile('kp_rupu',14,3,'y');kpTile('kp_rupu',11,5,'y');   // Dec 18: was 2,10, hidden among the trees by the west way out

MAPS.kp_lof=KPR('lof',{name:'Lof',g:{es:'El lof, hoy',en:'The lof, today'},doors:{},scenes:(MAPS.lof.scenes||[]).map(x=>Object.assign({},x)),
  edges:{left:{to:'kp_rupu',x:28,y:6},right:{req:'_never',reqMsg:[N('Tu kuku te pidió ayudar en el lof, y después ir al oeste.','Your kuku asked you to help in the lof, and then to go west.')]},up:{req:'_never',reqMsg:[N('Tu kuku te pidió ayudar en el lof, y después ir al oeste.','Your kuku asked you to help in the lof, and then to go west.')]}},
  ents:[{id:'kp_kuku',kind:'npc',look:'kuku',fem:1,x:18,y:8,dir:'left',fixed:1,talk:()=>kpKukuTalk(),bub:['Küpange!','♪ ...']},
    {id:'kp_elder',kind:'npc',look:'elder',x:16,y:6,dir:'down',fixed:1,seated:1,talk:()=>kpElderTalk(),bub:['Kuyfi...']},
    {id:'kp_weaver',kind:'npc',look:'weaver',fem:1,x:6,y:3,dir:'up',act:'weave',fixed:1,talk:()=>kpWeaverTalk(),bub:['Mari mari!','Tañi trewa...']},
    {id:'kp_cook',kind:'npc',look:'cook',fem:1,x:24,y:8,act:'cook',fixed:1,talk:()=>kpCookTalk(),bub:['Wütreley...','Kütral...']},
    {id:'kp_lonko',kind:'npc',look:'lonko',x:29,y:5,dir:'down',fixed:1,seated:1,talk:()=>kpLonkoTalk(),bub:['Mari mari.']},
    {id:'kp_kids',kind:'npc',look:'child',x:14,y:13,path:[[14,13],[20,13]],pause:90,talk:()=>kpKidsTalk(),bub:['Chew müley?','Awkantuaiñ!']},
    {id:'kp_kids2',kind:'npc',look:'childf',fem:1,x:21,y:12,path:[[21,12],[16,12]],pause:60,talk:()=>kpKidsTalk(),bub:['Kintufinge!']},
    {id:'kp_hidden',kind:'npc',look:'child',x:31,y:3,dir:'down',fixed:1,req:'kp_kids_ask',talk:()=>kpHiddenTalk(),bub:['...']},
    {id:'kp_kona',kind:'npc',look:'kona',x:8,y:13,act:'wood',path:[[8,13],[12,13]],pause:100,talk:()=>say([L('Kona','Mamüll yelen.','Llevo leña.','I am carrying firewood.'),N('«Si necesitas leña, hay atados junto a las rukas», dice el joven.','"If you need firewood, there are bundles by the rukas," says the young man.')]),bub:['Mamüll yelen.']},
    {id:'kp_palife',kind:'npc',look:'walker',x:31,y:7,dir:'left',fixed:1,talk:()=>palinTalk(),bub:['Palituaiñ?','Kom pu che!']},
    {id:'kp_gath',kind:'npc',look:'gatherer',fem:1,x:9,y:7,path:[[9,7],[13,7]],pause:120,talk:()=>say([L('Domo','Ngoyman mapu...','Ngoyman mapu...','Ngoyman mapu...'),N('«Pensábamos que se había acabado», dice la mujer en voz baja.','"We thought it was over," the woman says quietly.')]),bub:['Niebla...']}]});
kpTile('kp_lof',10,12,'y');   // Dec 18 (Brandon): was 8,14, under the tree line
kpTile('kp_lof',26,6,'y');kpTile('kp_lof',32,1,',');
MAPS.kp_ngoyman=KPR('ngoyman',{name:'Ngoyman mapu',g:{es:'La tierra del olvido, hoy: la niebla vuelve',en:'The land of forgetting, today: the fog is back'},
  edges:{right:{to:'kp_rupu',x:1,y:6},left:{to:'kp_glafken',x:30,y:7}},
  signs:{'8,5':[L('','Kiñe wirintungechi kura pi: «Faw müley Ti Fütra Ngoymatulfe ñi wülngiñ».','La piedra tallada del umbral sigue aquí, pero alguien rayó encima, con letras torcidas: «...mu ...chi ...yu...».','The carved stone of the threshold is still here, but someone has scratched over it in crooked letters: «...mu ...chi ...yu...».')]},
  ents:[{kind:'enemy',x:12,y:3,party:['kp_am']},{kind:'enemy',x:5,y:9,party:['kp_am','kp_am']}]});
MAPS.kp_glafken=KPR('g_lafken',{name:'Ngoyman lafken',g:{es:'La costa robada, en ruinas',en:'The stolen coast, in ruins'},
  edges:{right:{to:'kp_ngoyman',x:1,y:6},left:{to:'kp_wulngin',x:16,y:7}},
  signs:{'24,3':[N('En la piedra donde estaba el konew hay una marca de garras y, rayado, un «-ayu» al revés.','On the stone where the konew stood there is a claw mark and, scratched backwards, a "-ayu".')]},
  ents:[{kind:'enemy',x:16,y:3,party:['kp_am','laftrache']},{kind:'enemy',x:24,y:8,party:['kp_mewlen','kp_am']},{kind:'enemy',x:8,y:8,party:['kp_am','kp_am','chonchon']}]});
MAPS.kp_glafken.rows=MAPS.kp_glafken.rows.map(r=>r.replace(/K/g,'I'));
MAPS.kp_wulngin=KPR('g_wulngin',{name:'Ngoyman ñi wülngiñ',g:{es:'La puerta del gran olvido, rota',en:'The gate of the great forgetting, broken'},
  edges:{right:{to:'kp_glafken',x:1,y:7}},stairs:{to:'kp_fd1',x:1,y:3},
  signs:{'8,5':[N('La puerta de niebla sólida ya no existe: queda un arco quebrado y, debajo, la boca de la cueva. Desde abajo sube un zumbido, como muchas voces hablando a la vez.','The door of solid fog is gone: only a broken arch is left and, below it, the mouth of the cave. From below rises a hum, like many voices talking at once.')]},ents:[]});
/* the cave of forgetting, five floors, as it is now: its doors broken, its braziers cold, its stones worn; the pages of the kuku's chillka scattered through it */
const KPD=(n,ov)=>{const id='kp_fd'+n,d=KPR('fd'+n,Object.assign({name:'Ngoyman ñi lolo · '+n,g:{es:'La cueva del olvido, hoy (piso '+n+')',en:'The cave of forgetting, today (floor '+n+')'},ruin:1,song:'ngoy'},ov));
  d.rows=d.rows.map(r=>r.replace(/[EGLKkO]/g,'_').replace(/H/g,'#'));MAPS[id]=d;return d};
KPD(1,{edges:{left:{to:'kp_wulngin',x:8,y:3}},stairs:{to:'kp_fd2',x:1,y:2},chests:{'2,8':'murke2'},
  signs:{'3,2':[N('La piedra tallada de los números está partida en dos. Las piedras del piso ya no tienen número: la niebla se los comió.','The carved stone of the numbers is split in two. The floor stones no longer have numbers: the fog ate them.')]},
  ents:[{kind:'enemy',x:3,y:4,party:['kp_am','kp_am']},{kind:'enemy',x:14,y:4,party:['kp_mewlen']},{kind:'enemy',x:12,y:8,party:['kp_am','chonchon']}]});
kpTile('kp_fd1',14,8,'w');
KPD(2,{edges:{left:{to:'kp_fd1',x:20,y:10}},stairs:{to:'kp_fd3',x:1,y:2},chests:{'9,9':'lawen1'},
  signs:{'4,1':[N('La piedra que hablaba está muda, rota por la mitad. Los bloques siguen donde los dejaste.','The speaking stone is mute, broken in half. The blocks are still where you left them.')]},
  ents:[{kind:'enemy',x:4,y:3,party:['kp_am','kp_am','kp_am']},{kind:'enemy',x:19,y:3,party:['kp_mewlen','kp_mewlen']},{kind:'enemy',x:12,y:8,party:['kp_am','kp_mewlen']}]});
kpTile('kp_fd2',5,8,'w');kpTile('kp_fd2',4,1,'I');
KPD(3,{edges:{left:{to:'kp_fd2',x:20,y:9}},stairs:{to:'kp_fd4',x:1,y:2},chests:{'15,8':'lawen1'},
  signs:{'8,5':[N('Cuatro braseros fríos. En la piedra, los nombres de los colores están borrados; solo queda «...lü».','Four cold braziers. On the stone, the names of the colours are erased; only "...lü" is left.')]},
  ents:[{kind:'enemy',x:4,y:2,party:['kp_am','kp_toro']},{kind:'enemy',x:12,y:3,party:['kp_mewlen','kp_am']},{kind:'enemy',x:12,y:8,party:['kp_am','kp_am']}]});
kpTile('kp_fd3',2,8,'w');
KPD(4,{edges:{left:{to:'kp_fd3',x:20,y:9}},stairs:{to:'kp_fd5',x:1,y:2},chests:{'2,8':'piwke'},
  signs:{'10,5':[N('Aquí había piedras con números grandes: warangka, pataka. Ahora dicen cualquier cosa: «ka...», «...ran...».','Here there were stones with big numbers: warangka, pataka. Now they say anything: "ka...", "...ran...".')]},
  ents:[{kind:'enemy',x:3,y:3,party:['kp_am','kp_am','kp_mewlen']},{kind:'enemy',x:19,y:4,party:['kp_toro']},{kind:'enemy',x:11,y:7,party:['kp_mewlen','kp_mewlen']}]});
kpTile('kp_fd4',14,8,'w');kpTile('kp_fd4',10,5,'I');
KPD(5,{edges:{left:{to:'kp_fd4',x:20,y:9}},stairs:{to:'kp_heart',x:8,y:10},chests:{'2,8':'lawen1'},
  signs:{'8,5':[N('Cinco braseros fríos y una piedra en blanco. Desde abajo, el zumbido ya es una voz: repite terminaciones sueltas, sin raíz. «-mu... -chi... -ayu...»','Five cold braziers and a blank stone. From below, the hum is already a voice: it repeats loose endings, with no root. "-mu... -chi... -ayu..."')]},
  ents:[{kind:'enemy',x:5,y:3,party:['kp_am','kp_am','kp_am']},{kind:'enemy',x:13,y:3,party:['kp_toro','kp_mewlen']},{kind:'enemy',x:12,y:8,party:['kp_mewlen','kp_am','kp_am']}]});
kpTile('kp_fd5',15,8,'w');
MAPS.kp_heart=KPR('g_ngoyman',{name:'Ti Fütra Ngoymatulfe ñi ruka',g:{es:'Donde peleaste con el gran olvido: en ruinas',en:'Where you fought the great forgetting: in ruins'},ruin:1,song:'ngoy',
  stairs:{to:'kp_fd5',x:20,y:8},ents:[]});
{const r=MAPS.kp_heart.rows.map(x=>x.split(''));
  for(let x=3;x<15;x++)r[9][x]=(x===5||x===8||x===12)?'_':'#';   // the wall of words, fallen: rubble with gaps
  for(const [x,y] of [[4,3],[12,2],[13,7],[10,4],[4,6],[14,5],[7,10],[11,7]])if(r[y][x]==='_')r[y][x]='#';
  r[5][8]='@';MAPS.kp_heart.rows=r.map(x=>x.join(''))}
/* the ruins are drawn grey and cold */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.ruin){c.save();c.globalCompositeOperation='saturation';c.fillStyle='rgba(128,128,128,'+(M.dungeon?.4:.55)+')';c.fillRect(0,0,LW,LH);c.globalCompositeOperation='source-over';if(!M.dungeon){c.fillStyle='rgba(20,24,40,.18)';c.fillRect(0,0,LW,LH)}else{c.globalCompositeOperation='lighter';c.fillStyle='rgba(30,26,40,1)';c.fillRect(0,0,LW,LH)}c.restore();return}return _et(c)}}

/* Dec 15 (the new opening): whoever plays Kuyfi Mapu has finished Kewün Newen and knew all of its verbs, but the thief
   has already been at work: in the present the player wakes from the nightmare with words missing (nagtu- among them).
   They all come back in the past, where the language is still whole, the moment Liwen's song is heard (kyAfterMeet).
   A save that already has a word keeps it: this only ever adds. */
const KY_KIT0=['amutu','küpa','umawtu','llüka','lef'];
function kyKit(){if(!S)return;const F=S.flags;
  if(F.liwen||F.ky_arrive||F.ky_woke){if(F.ky_kit)return;F.ky_kit=1;for(const r of Object.keys(ROOTS))if(!S.roots.includes(r))S.roots.push(r);if(!S.runes.includes('kil'))S.runes.push('kil');persist();return}
  if(!F.ky_kit0){F.ky_kit0=1;for(const r of KY_KIT0)if(!S.roots.includes(r))S.roots.push(r);persist()}}
function kyKomCheck(){const F=S.flags;if(F.ky_kom||!(F.ky_q_sheep&&F.ky_q_foye&&F.ky_q_epew))return;F.ky_kom=1;persist();sfx('lvl');
  say([N('Al volver al lof, la gente te rodea: el pastor, la lawentuchefe, el viejo de los epew, los jóvenes del palín. La papay sabia habla por todos.','When you come back to the lof the people gather round you: the shepherd, the herbalist, the old man of the epew, the palin players. The wise papay speaks for them all.'),
    L('Kimche papay','Kom iñchiñ. Mütrümmuiñ, küpayaiñ.','Todos nosotros. Llámennos, y vendremos.','All of us. Call us, and we will come.'),
    N('-aiñ es «todos nosotros», tres o más: wirarüaiñ «gritemos todos», kewayaiñ «peleemos todos». En las peleas, en «Trawün», -aiñ trae al lof entero, una vez por pelea.','-aiñ is "all of us", three or more: wirarüaiñ "let\'s all shout", kewayaiñ "let\'s all fight". In battle, in «Trawün», -aiñ brings the whole lof, once per fight.')])}
{const _lm=loadMap;loadMap=function(id){kyKit();const r=_lm.apply(this,arguments);
  if(id==='k_lof'){const w=()=>{if(active)return setTimeout(w,300);if(CUR==='k_lof')kyKomCheck()};setTimeout(w,600)}
  if(id==='kp_heart'){const w=()=>{if(active)return setTimeout(w,200);if(!S.flags.kp_heart)kpHeartEnter();else kpPagesDone()};setTimeout(w,400)}return r}}
function kyOpening(){
  $('title').style.display='none';mode='map';S.wtime=Math.round(.15*43200);
  loadMap('kp_rupu',26,6,true);P.dir='left';playSong('coast');const n=nm();S.save={map:'kp_lof',x:16,y:9};persist();   // Dec 18 playtest: saved at once, so Continuar never lands on Kewün's map
  say([N('Pasó un tiempo desde que cayó Ti Fütra Ngoymatulfe. Caminas '+kySolo()+' por el camino del mar.','Some time has passed since Ti Fütra Ngoymatulfe fell. You walk alone along the sea road.'),
    N('Anoche volviste a soñar con él. Y esta mañana faltan más palabras: las sabías, las usaste contra él... y ya no están.','Last night you dreamed of him again. And this morning more words are missing: you knew them, you used them against him... and they are gone.'),
    L('Kuku','Küpange, '+n+'!','¡Ven, '+n+'!','Come here, '+n+'!'),
    N('Es la voz de tu kuku, desde el lof (al este).','It is your kuku\'s voice, from the lof (to the east).')]);
  S.flags.ky_open=1;persist()}
/* entering the ruined heart: the voice */
function kpHeartEnter(){if(S.flags.kp_heart)return;S.flags.kp_heart=1;persist();
  say([N('La sala donde peleaste con el gran olvido está en ruinas: la pared de palabras caída, piedras por el suelo, la niebla gris y quieta. Pero en el centro algo gira.','The hall where you fought the great forgetting lies in ruins: the wall of words fallen, stones across the floor, the fog grey and still. But in the middle something is turning.'),
    N('Una voz repite tus propias palabras... mal. «Amutu-mu... küpa-chi... -ayu... -mu...» Las terminaciones cambiadas, los pedazos sueltos. No es un eco: se las está llevando.','A voice repeats your own words... wrong. "Amutu-mu... küpa-chi... -ayu... -mu..." The endings swapped, the pieces loose. It is not an echo: it is carrying them away.')],()=>kpPagesDone())}
{const _pm=portalMenu;portalMenu=function(){if(CUR!=='kp_heart')return _pm.apply(this,arguments);
  say([N('Te acercas al remolino. Las palabras que pasan volando tienen la voz de tu kuku.','You step up to the whirl. The words flying past have your kuku\'s voice.'),
    N('El remolino te jala hacia adentro.','The whirl pulls you in.')],
    ()=>kyTimeTravel(()=>{S.wtime=0;loadMap('k_mawida',16,12,true);P.dir='up';S.save={map:'k_lof',x:14,y:6};setTimeout(kyArrival,600)}))}}

/* the past: you wake in the snow forest and hear the song */
function kyArrival(){if(S.flags.ky_woke)return;S.flags.ky_woke=1;persist();
  const go=()=>{if(document.getElementById('kytt')||active)return setTimeout(go,200);
    say([N('Despiertas en la nieve, en un monte que no conoces. Hace frío: es pukem, el invierno.','You wake in the snow, in a forest you do not know. It is cold: it is pukem, winter.'),
      N('Entre los árboles alguien canta... la misma canción que tu kuku. Y alguien grita.','Somewhere among the trees someone is singing... the same song as your kuku. And someone cries out.')])};go()}
function kyLiwenMeet(){const n=nm();
  say([L('Liwen','Kelluen!','¡Ayúdame!','Help me!'),
    N('Una muchacha con un atado de leña está rodeada de dos perros blancos de ojos helados: pire trewa. Toma una rama.','A girl with a bundle of firewood is surrounded by two white dogs with frozen eyes: pire trewa. She grabs a branch.'),
    Object.assign(N('Ella se pone a tu lado.','She stands beside you.'),{fx:()=>{S.flags.liwen=1;persist()}})],
    ()=>startBattle(['piretrewa','piretrewa'],{kytut:1,ent:{post:()=>kyAfterMeet()}}))}
function kyAfterMeet(){const n=nm();S.flags.ky_meet=1;persist();
  say([L('Liwen','Chaltu may! Iney pingeymi?','¡Gracias! ¿Cómo te llamas?','Thank you! What is your name?'),
    L(n,'Iñche '+n+' pingen.','Me llamo '+n+'.','My name is '+n+'.'),
    L('Liwen','Iñche Liwen pingen.','Yo me llamo Liwen.','My name is Liwen.'),
    N('Recoge su leña y vuelve a tararear. Es la canción de tu kuku, entera, con todas sus palabras.','She picks up her firewood and starts humming again. It is your kuku\'s song, whole, with all its words.'),
    N('Liwen. Nunca habías oído el nombre de tu kuku: para ti siempre fue solo «kuku».','Liwen. You had never heard your kuku\'s name: to you she was always just "kuku".'),
    Object.assign(N('Y mientras la escuchas, algo se destraba en tu pecho: las palabras robadas vuelven, una por una, como si nunca se hubieran ido. Aquí todavía están todas.','And as you listen, something comes loose in your chest: the stolen words come back, one by one, as if they had never left. Here they are all still alive.'),{fx:()=>{kyKit();sfx('lvl')}}),
    N('Amu-yu: «vamos, los dos». En Kewün Newen aprendiste a darles órdenes a los wekufü (-nge, -mu, -mün). Aquí aprenderás a hablar CON otros: -ayu es «tú y yo».','Amu-yu: "let\'s go, the two of us". In Kewün Newen you learned to give orders to the wekufü (-nge, -mu, -mün). Here you will learn to speak WITH others: -ayu is "you and I".'),
    Object.assign(L('','Liwen kellueyu!','Liwen se une a ti.','Liwen joins you.'),{fx:()=>sfx('lvl')}),
    L('Liwen','Amuayu, tañi lof mew!','¡Vamos, tú y yo, a mi lof!','Let\'s go, you and I, to my lof!')],
    ()=>{loadMap('k_lof',16,2,true);P.dir='down';setTimeout(kyElders,500)})}
function kyElders(){
  say([N('En el lof, los mayores se acercan, te escuchan y conversan entre ellos. Hablas raro, les dicen sus ojos.','In the lof the elders come close, listen to you and talk among themselves. You speak strangely, their eyes say.'),
    N('Al final la más vieja, la kimche papay, decide: quien habla tan poco tiene que quedarse un año entero, y escuchar.','In the end the oldest, the kimche papay, decides: someone who speaks so little must stay a whole year, and listen.')],
    ()=>{S.flags.ky_arrive=1;persist();loadMap('k_lof',P.x,P.y,true)})}
/* Dec 15: the film is written in Mapudungun; the translation is a subtitle in the player's language (none with "Mapudungun only").
   [from, to, es, en] in seconds of intro.mp4 (Dec 15: the flashbacks of Kewün's last battle open the dream, +14.7 s) */
const KY_FILM_SUBS={'intro.mp4':[
 [4.2,8.2,'Otra vez soñaste ese sueño.','Once again you dreamed that dream.'],
 [16.05,19.35,'Debo vencerlo...','I must defeat him...'],
 [34.0,36.0,'¡Tú!','You!'],
 [38.5,45.1,'Despiertas. Otra vez.','You wake. Again.'],
 [46.15,53.0,'El olvido avanza. Ti Fütra Ngoymatulfe cayó, pero el kimün y las palabras siguen desapareciendo.','Forgetting advances. Ti Fütra Ngoymatulfe fell, but kimün and words keep disappearing.'],
 [53.15,61.2,'Nadie la ve. Pero quien conoció al Ngoymatulfe la reconoce: una fuerza maligna desconocida que roba kimün y nemül.','No one sees it. But whoever knew the Ngoymatulfe recognizes it: an unknown evil force that steals kimün and nemül.'],
 [61.35,70.4,'A este paso, el mapudungun solo existirá en el pasado. Ya hay quienes solo pueden buscarlo en lo escrito y lo contado de antes.','At this rate, Mapudungun will only exist in the past. Some can already seek it only in what was written and told long ago.'],
 [70.55,76.0,'Esta vez no puedes solo.','This time you cannot do it alone.'],
 [77.0,83.1,'La lengua es poder.','Language is power.']]};
/* the intro film plays once at the start of a new game (skippable), then the opening */
function kyPlayFilm(src,done){
  if(navigator.onLine===false){try{$('title').style.display='none'}catch(e){}mode='map';return done()}   // Dec 19: offline the film is not saved on the phone: straight on to the game
  let fin=false;const end=()=>{if(fin)return;fin=true;try{v.pause()}catch(e){}ov.remove();mode='map';done()};
  const ov=document.createElement('div');ov.id='kyfilm';ov.style.cssText='position:fixed;inset:0;background:#000;z-index:9999;display:flex;align-items:center;justify-content:center';
  const v=document.createElement('video');v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.style.cssText='width:100%;height:100%;object-fit:contain;background:#000';
  const vq=window.KY_FILM_V&&!/_ID$/.test(window.KY_FILM_V)?'?f='+window.KY_FILM_V:'';   // Dec 16: keyed to the film file itself, so a game update does not download the film again
  for(const u of [src+vq,'../www/'+src+vq]){const so=document.createElement('source');so.src=u;so.type='video/mp4';v.appendChild(so)}
  v.lastElementChild.addEventListener('error',()=>{if(v.currentTime>0.5)fix();else end()});
  /* Dec 16: a dropped or stalled stream on a phone resumes where it stopped instead of ending the film (it used to jump to the lafken rupu) */
  let tries=0,lastT=-1,still=0;
  /* Dec 19 (slow or no connection): a film that has not started after 7 s is skipped, not retried from the start */
  const fix=()=>{if(fin)return;if(++tries>4||v.currentTime<0.5)return end();const t=v.currentTime;
    const go=()=>{v.removeEventListener('loadedmetadata',go);try{v.currentTime=t}catch(e){}v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})};
    v.addEventListener('loadedmetadata',go);try{v.load()}catch(e){end()}};
  v.addEventListener('ended',()=>{if(v.duration&&isFinite(v.duration)&&v.currentTime<v.duration-1.5)fix();else end()});
  v.addEventListener('error',()=>{if(v.currentTime>0.5)fix()});
  const wd=setInterval(()=>{if(fin)return clearInterval(wd);if(v.paused||v.seeking){still=0;return}
    if(Math.abs(v.currentTime-lastT)<0.01){if(++still>=7){still=0;fix()}}else{still=0;lastT=v.currentTime}},1000);
  const sk=document.createElement('button');sk.textContent=((S&&S.gloss==='en')||LANG==='en')?'Skip ▶':'Saltar ▶';
  sk.style.cssText='position:absolute;right:14px;bottom:14px;padding:8px 14px;font:600 14px sans-serif;color:#f3ead2;background:rgba(0,0,0,.55);border:1px solid rgba(243,234,210,.5);border-radius:6px;opacity:.75';
  sk.onclick=e=>{e.stopPropagation();end()};
  const cues=KY_FILM_SUBS[src];let sb=null;
  if(cues&&!(S&&S.nogloss)){const en=((S&&S.gloss)||LANG)==='en';sb=document.createElement('div');
    sb.style.cssText='position:absolute;left:8%;right:8%;bottom:2.5%;text-align:center;font:600 clamp(10px,min(3.2vh,1.7vw),19px)/1.3 Georgia,serif;color:#f3ead2;text-shadow:0 0 4px #000,0 2px 3px #000;background:rgba(0,0,0,.5);padding:.15em .6em;border-radius:5px;left:50%;right:auto;transform:translateX(-50%);max-width:min(92%,62em);pointer-events:none;transition:opacity .4s;opacity:0';
    let cur=-1;const tick=()=>{if(fin)return;const tt=v.currentTime;let k=-1;for(let j=0;j<cues.length;j++)if(tt>=cues[j][0]&&tt<cues[j][1]){k=j;break}
      if(k!==cur){cur=k;if(k>=0){sb.textContent=cues[k][en?3:2];sb.style.opacity='1'}else sb.style.opacity='0'}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
  ov.appendChild(v);if(sb)ov.appendChild(sb);ov.appendChild(sk);document.body.appendChild(ov);$('title').style.display='none';
  if(typeof playSong==='function')playSong(null);if(typeof stopAmb==='function')stopAmb();mode='credits';
  const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{v.muted=true;v.play().catch(end)})}
startCut=function(){kyPlayFilm('intro.mp4',kyOpening)};

/* ---------- the people of the lof of the past ---------- */
function kyLiwenTalk(){const n=nm(),F=S.flags;
  if(!F.ky_lw1){F.ky_lw1=1;F.liwen=1;persist();
    return say([L('Liwen','Kimche papay mew amuayu.','Vamos donde la papay sabia.','Let\'s go to the wise papay.'),N('Liwen señala a la anciana junto al kütral.','Liwen points to the old woman by the kütral.')])}
  if(!F.kimke)return say([L('Liwen','Kimche papay mew amuayu.','Vamos donde la papay sabia.','Let\'s go to the wise papay.')]);
  if(!F.ky_ifun){const todo=[];if(!F.ky_q_sheep)todo.push(['las ovejas del pastor','the shepherd\'s sheep']);if(!F.ky_q_foye)todo.push(['el niño enfermo','the sick child']);if(!F.ky_q_epew)todo.push(['el epew del viejo','the old man\'s epew']);
    return say([L('Liwen','Ifünche... pun mew küpakey.','El Ifünche... viene de noche.','The Ifünche... it comes at night.'),N('Liwen mira hacia la ruka vacía, abajo a la derecha.'+(todo.length?' «Y en el lof hace falta ayuda: '+todo.map(x=>x[0]).join(', ')+'.»':''),'Liwen glances at the empty ruka, down on the right.'+(todo.length?' "And the lof needs help: '+todo.map(x=>x[1]).join(', ')+'."':''))])}
  say([L('Liwen','Chaltu may, '+n+'!','¡Gracias, '+n+'!','Thank you, '+n+'!'),N('«Cuando llegue pewün, la primavera, iremos más lejos», dice Liwen mirando al este.','"When pewün comes, the spring, we will go further," says Liwen, looking east.')])}
function kyKimcheTalk(){
  if(!S.flags.liwen)return say([L('Kimche papay','Mari mari, weche.','Hola, joven.','Hello, young one.'),N('La papay sabia te mira de arriba abajo y apunta con la barbilla hacia Liwen.','The wise papay looks you up and down and points her chin toward Liwen.')]);
  if(!S.flags.kimke){S.flags.kimke=1;persist();sfx('lvl');
    return say([L('Kimche papay','Pukem mew pirekey.','En invierno suele nevar.','In winter it usually snows.'),
      N('-ke- es lo que pasa siempre, la costumbre. Küpa-ke-y: «suele venir». Quien sabe lo que el otro hace siempre, sabe lo que va a hacer.','-ke- is what always happens, the habit. Küpa-ke-y: "it usually comes". Whoever knows what the other always does knows what it will do.'),
      Object.assign(L('','Kimün!','En las peleas, en «Newen», aparece «Kimün»: dices lo que un wekufü hace siempre (…key) y le ves venir los golpes.','In battle, in «Newen», «Kimün» appears: you say what a wekufü always does (…key) and you see its blows coming.'),{fx:()=>sfx('lvl')}),
      L('Kimche papay','Ifünche pun mew küpakey.','El Ifünche suele venir de noche.','The Ifünche usually comes at night.'),
      N('«Se mete en esa ruka vacía y les roba el aliento y las palabras a los que duermen. Por eso en este lof se nos olvidan las cosas. Búsquenlo los dos, pero primero ayuden en el lof: así se aprende a hablar.»','"It creeps into that empty ruka and steals the breath and the words of those who sleep. That is why in this lof we forget things. Seek it out, the two of you, but first help in the lof: that is how one learns to speak."')])}
  if(S.flags.ky_ifun)return say([L('Kimche papay','Kümey, weche. Pewün ka küpakey.','Bien, joven. La primavera también suele llegar.','Good, young one. Spring usually comes too.')]);
  say([L('Kimche papay','Pukem mew pirekey.','En invierno suele nevar.','In winter it usually snows.'),N('«El Ifünche está bajo la ruka vacía. Y si sabes lo que hace siempre, no te podrá sorprender.»','"The Ifünche is under the empty ruka. And if you know what it always does, it cannot surprise you."')])}
function kyCookTalk(){say([L('Papay','Iyael!','¡Comida!','Food!'),N('Revuelve una olla de mültrün y poñü. «Come, que afuera hiela.»','She stirs a pot of mültrün and poñü. "Eat, it is freezing outside."'),Object.assign(N('',''),{fx:()=>{if(S.hp<maxHP()){S.hp=Math.min(maxHP(),S.hp+4);sfx('heal')}}})])}
function kyKonaTalk(){say([L('Weche','Wütreley!','¡Hace frío!','It is cold!'),N('Se frota las manos y sigue cargando leña. «En el lago helado se resbala. Yo no subo.»','He rubs his hands and keeps carrying firewood. "On the frozen lake you slide. I am not going up there."')])}
function kyChildTalk(){
  if(S.flags.ky_q_child)return say([L('Pichi che','Awkantuayu!','¡Juguemos, tú y yo!','Let\'s play, you and I!'),N('El niño se ríe y te tira otra bola de nieve.','The child laughs and throws another snowball at you.')]);
  const opts=kyShuf(['awkantuayu','awkantumu','awkantunge']).map(o=>({m:o,v:o}));
  say([L('Pichi che','Awkantu...?','¿Jugamos...?','Shall we play...?'),N('El niño te mira con una bola de nieve en la mano. ¿Cómo le dices «juguemos, tú y yo»?','The child looks at you, a snowball in hand. How do you say "let\'s play, you and I"?')],()=>
    choose({m:'awkantu___',es:'Juguemos, tú y yo:',en:'Let\'s play, you and I:'},opts,v=>{
      if(v!=='awkantuayu'){sfx('bad');return say([N(v==='awkantumu'?'-mu les habla a otros dos. El niño mira a su alrededor buscando a quién le hablas.':'-nge es una orden a otro. El niño se cruza de brazos: «¿Y tú no juegas?»',v==='awkantumu'?'-mu speaks to two others. The child looks around for whoever you are talking to.':'-nge is an order to someone else. The child crosses his arms: "And you don\'t play?"')])}
      S.flags.ky_q_child=1;S.gold+=20;persist();sfx('lvl');
      say([L(nm(),'Awkantuayu!','¡Juguemos, tú y yo!','Let\'s play, you and I!'),
        N('Se tiran nieve hasta quedar sin aliento. Al final el niño te da algo que encontró en la nieve: epu mari (20) ngülliw.','You throw snow at each other until you are out of breath. At the end the child gives you something he found in the snow: epu mari (20) ngülliw.')])},true))}
function kyWeaverTalk(){
  if(S.flags.ky_kolo&&!S.flags.ky_q_wool){S.flags.ky_q_wool=1;persist();
    return gainPiwke([N('Liwen le trae a la tejedora la lana que el zorro ladrón se había robado.','Liwen brings the weaver the wool the thief fox had stolen.'),
      L('Ngürekafe','Chaltu may!','¡Gracias!','Thank you!'),
      N('Esa misma noche teje un trarilonko y te lo pone en la frente. Te sientes más fuerte.','That same night she weaves a trarilonko and ties it around your forehead. You feel stronger.')])}
  if(!S.flags.ky_kolo)return say([L('Ngürekafe','Ngürekalen... welu ñamüy tañi ufisa kal.','Estoy tejiendo... pero se me perdió la lana.','I am weaving... but my wool is lost.'),N('«Algo se la lleva de noche», dice, y mira hacia la ruka vacía.','"Something takes it at night," she says, and glances at the empty ruka.')]);
  say([L('Ngürekafe','Ngürekalen.','Estoy tejiendo.','I am weaving.'),N('Teje junto al fuego; en invierno se teje mucho.','She weaves by the fire; in winter there is much weaving.')])}
function kyLonkoTalk(){
  if(S.flags.ky_pukem_done&&!S.flags.ky_q_lonko){S.flags.ky_q_lonko=1;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');
    return say([L('Lonko','Mari mari, '+nm()+'.','Hola, '+nm()+'.','Hello, '+nm()+'.'),N('Ahora el lonko te saluda por tu nombre. Te regala dos lawen «para el camino que viene».','Now the lonko greets you by name. He gives you two lawen "for the road ahead".')])}
  say([L('Lonko','Mari mari.','Hola.','Hello.'),N(S.flags.ky_pukem_done?'El lonko asiente: ya eres parte del lof.':'El lonko te saluda serio. Todavía no sabe qué hacer contigo.',S.flags.ky_pukem_done?'The lonko nods: you are part of the lof now.':'The lonko greets you gravely. He does not yet know what to make of you.')])}
function kyKoloWon(){S.flags.ky_kolo=1;persist();sfx('lvl');
  say([N('El zorro ladrón gañe y se escurre por una grieta. Deja atrás un montón de lana: la de las tejedoras del lof.','The thief fox yelps and slips away through a crack. It leaves behind a heap of wool: the wool of the lof\'s weavers.'),
    L('Liwen','Ufisa kal! Ngürekafe ñi kal.','¡Lana! La lana de la tejedora.','Wool! The weaver\'s wool.'),
    N('Liwen hace un atado con la lana. «Pero el que roba el aliento no era este», dice, y mira la bajada.','Liwen bundles up the wool. "But this was not the one who steals breath," she says, looking at the way down.')])}
function kyIfunWon(){sfx('lvl');S.flags.ky_ifun=1;S.flags.ky_pukem_done=1;persist();
  say([N('El Ifünche cae de rodillas. El hilo rojo de su boca se corta solo, y de adentro salen, de golpe, todas las palabras robadas: alientos, nombres, cantos, una canción de cuna. La cueva se llena de voces y luego se calla.','The Ifünche falls to its knees. The red thread of its mouth snaps by itself, and out of it come, all at once, every stolen word: breaths, names, songs, a lullaby. The cave fills with voices and then goes quiet.'),
    N('El Ifünche, sin palabras ajenas adentro, es solo un niño torcido y viejo. Se mete por una grieta y no vuelve.','The Ifünche, with no one else\'s words inside it, is only a twisted old child. It slips into a crack and does not come back.'),
    L('Liwen','Chaltu may, '+nm()+'. Kom che ñi dungun wiñotuy.','Gracias, '+nm()+'. Volvieron las palabras de toda la gente.','Thank you, '+nm()+'. Everyone\'s words have come back.')],
    ()=>{loadMap('k_lof',14,6,true);setTimeout(()=>say([
      N('Esa noche, en el lof, nadie se olvida de nada. La papay sabia canta, y todos saben la letra.','That night, in the lof, no one forgets anything. The wise papay sings, and everyone knows the words.'),
      L('Kimche papay','Pukem mew pirekey. Welu pewün ka küpakey.','En invierno suele nevar. Pero la primavera también suele llegar.','In winter it usually snows. But spring usually comes too.'),
      N('La papay sabia mira hacia el este, donde la nieve empieza a ceder.','The wise papay looks east, where the snow is starting to give way.'),
      N('Pukem terminó. Cuando quieras seguir, la papay sabia te espera en el lof de abajo: ella sabe cuándo llega la primavera.','Pukem is over. When you want to go on, the wise papay is waiting for you in the lower lof: she knows when spring is coming.')]),500)})}

/* ---------- Liwen looks the same on the map as in battle: the heroine the player did not choose, re-dyed teal ---------- */
{const _kyCS=ctCharSprite;ctCharSprite=function(look,dir,fr){if(look!=='liwen')return _kyCS.apply(this,arguments);
  const base=heroLook()==='ayelen'?'millaray':'ayelen',key='KYL'+base+dir+fr+(arguments[3]?'s':'');if(CCACHE[key])return CCACHE[key];
  const a=[...arguments];a[0]=base;return CCACHE[key]=kyDye(_kyCS.apply(this,a))}}

/* ---------- Pukem's secret wekufü: a great trangliñ on the hill, after the Ifünche ---------- */
MAPS.k_winkul.sbt={t:['12,2','13,2','12,3'],boss:'ftrangli',flag:'ky_sb1',req:'ky_pukem_done'};
{const _sbw=sbossWake;sbossWake=function(sb){if(sb.boss!=='ftrangli')return _sbw.apply(this,arguments);
  say([N('En lo alto de la loma la escarcha se levanta sola de las piedras y se junta: brazos de hielo, un pecho de cristal, una cara sin ojos. Un Fütra trangliñ, el frío entero hecho cuerpo.','At the top of the hill the hoarfrost rises from the stones by itself and gathers: arms of ice, a chest of crystal, a face with no eyes. A great trangliñ, the whole cold made into a body.'),
       L('Liwen','Fütra trangliñ! Trawüayu, wütrekilnge!','¡El gran trangliñ! Juntémonos, ¡no tengas frío!','The great trangliñ! Let\'s stand together, do not be cold!')],()=>startBattle(['ftrangli'],{boss:1,sflag:sb.flag}))}}
/* Dec 19 (Brandon: the lost sheep were all in the same area): one stays in the snowy forest, one in the frozen wetland, one up on the hill */
MAPS.k_menoko.ents.push({id:'ky_sh2',kind:'animal',look:'ofisa',x:22,y:2,pen:[22,2,23,2],req:'ky_sheep_ask',talk:e=>kySheepTalk(e)});
MAPS.k_winkul.ents.push({id:'ky_sh3',kind:'animal',look:'ofisa',x:26,y:12,pen:[26,12,27,12],req:'ky_sheep_ask',talk:e=>kySheepTalk(e)});

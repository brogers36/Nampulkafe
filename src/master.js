/* ============================================================
   MASTER COPY (testing build only; never in the player build)
   Start at any region with the earlier ones already done,
   jump to any map, heal, skip battles.
   ============================================================ */
const MCHK=[
  {m:'Kuyfi · presente · rüpü',es:'Inicio: solo en el camino del mar; tu kuku te llama',en:'Start: alone on the sea road; your kuku calls you',lvl:4,at:['kp_rupu',26,6],set:['intro','pentu','kpres']},
  {m:'Kuyfi · presente · encargos',es:'El lof de hoy: la leña, el niño escondido y el perro',en:'Today\'s lof: the firewood, the hidden child and the dog',lvl:4,at:['kp_lof',16,9],set:['intro','pentu','kptask']},
  {m:'Kuyfi · presente · Ngoyman mapu',es:'Tu kuku ya te mandó: el umbral de la niebla',en:'Your kuku has sent you: the threshold of the fog',lvl:4,at:['kp_ngoyman',15,6],set:['intro','pentu','kpsent']},
  {m:'Kuyfi · presente · cueva',es:'La cueva del olvido en ruinas: las hojas de la chillka',en:'The ruined cave of forgetting: the pages of the chillka',lvl:5,at:['kp_fd1',1,3],set:['intro','pentu','kpsent']},
  {m:'Kuyfi · presente · ruina',es:'La sala en ruinas de Fütra Ngoymalchefe y el portal',en:'The ruined hall of Fütra Ngoymalchefe and the portal',lvl:5,at:['kp_heart',8,10],set:['intro','pentu','kpsent']},
  {m:'Kuyfi · Pukem · encuentro',es:'Recién llegado al pasado: oyes cantar a Liwen',en:'Just arrived in the past: you hear Liwen singing',lvl:5,at:['k_mawida',16,12],set:['intro','pentu','kypast']},
  {m:'Kuyfi · presente · dunas',es:'El lof de hoy con los encargos hechos; las dunas y el monte al este (la pescadora, el maestro, las hijas)',en:'Today\'s lof with the errands done; the dunes and the forest to the east (the fisherwoman, the teacher, the daughters)',lvl:5,at:['kp_lof',30,9],set:['intro','pentu','kpsent']},
  {m:'Kuyfi · Pukem · lof',es:'El lof del pasado, con Liwen: la papay, las ovejas, el niño enfermo, el epew',en:'The lof of the past, with Liwen: the papay, the sheep, the sick child, the epew',lvl:6,at:['k_lof',16,2],set:['intro','pentu','kyarr']},
  {m:'Kuyfi · Pukem · lelfün',es:'La llanura del sur y el acantilado: el cazador, el círculo de piedras, las dos losas',en:'The southern plain and the cliff: the hunter, the stone circle, the two plates',lvl:7,at:['k_lelfun',17,2],set:['intro','pentu','kylel']},
  {m:'Kuyfi · Pukem · lago helado',es:'Pire lafken: el hielo resbala; peleas solo',en:'Pire lafken: the ice slides; you fight alone',lvl:7,at:['k_lafken',17,11],set:['intro','pentu','kyarr','kimke']},
  {m:'Kuyfi · Pukem · cueva',es:'Entrada de la cueva del Ifünche, con Liwen y -ke-',en:'Entrance of the Ifünche\'s cave, with Liwen and -ke-',lvl:7,at:['kd1',1,6],set:['intro','pentu','kyarr','kimke']},
  {m:'Kuyfi · Pukem · Ifünche',es:'Prueba: Liwen, «kewayu» (-yu) y «Kimün» (-ke-) contra el Ifünche',en:'Test: Liwen, «kewayu» (-yu) and «Kimün» (-ke-) against the Ifünche',lvl:9,at:['kd_den',8,9],set:['intro','pentu','kyarr','kimke'],fight:['ifunche']},
  {m:'Kuyfi · Pukem II · río arriba',es:'Tras el Ifünche: la papay te manda a Wente lof; el camino de invierno al este del humedal',en:'After the Ifünche: the papay sends you to Wente lof; the winter road east of the wetland',lvl:9,at:['k_lof',14,6],set:['intro','pentu','kyarc2']},
  {m:'Kuyfi · Pukem II · Wente lof',es:'El lof de arriba: el lonko, la tejedora, la papay, la cocinera, los fogones (con lana y sal ya en mano)',en:'The upper lof: the lonko, the weaver, the papay, the cook, the hearths (wool and salt already in hand)',lvl:10,at:['k_wlof',2,7],set:['intro','pentu','kyarc2','kywlof']},
  {m:'Kuyfi · Pukem II · Trufken',es:'Prueba: la Ceniza, en el fondo de su cueva',en:'Test: the Ash, at the bottom of its cave',lvl:11,at:['kt_den',8,9],set:['intro','pentu','kyarc2','kywlof','kymakun'],fight:['trufken']},
  {m:'Lafkenche · inicio',es:'Desde el principio, sin la escena inicial',en:'From the start, skipping the opening scene',lvl:1,at:['rupu',1,6],set:[]},
  {m:'Lafkenche · lof',es:'Con el pentukuwün ya hecho',en:'With the pentukuwün already done',lvl:3,at:['lof',17,9],set:['intro','pentu']},
  {m:'Lafkenche · cueva',es:'Entrada de la cueva del trelke-wekufü',en:"Entrance of the trelke-wekufü's cave",lvl:4,at:['inaltu',21,5],set:['intro','pentu']},
  {m:'Lafkenche · jefe',es:'Frente a Trelke-wekufü',en:'Facing Trelke-wekufü',lvl:6,at:['ngen',8,9],set:['intro','pentu','lafcave']},
  {m:'Lafkenche · pantanos',es:'Fotra mapu: la diweñfe y la piedra -fe',en:'The marshes: the diweñfe and the -fe stone',lvl:5,at:['l_wapi',8,1],set:['intro','pentu','lafcave','lafdone']},
  {m:'Lafkenche · islotes (difícil)',es:'Külakura wapi: zona difícil, piedra -fu-',en:'The stone islets: hard area, the -fu- stone',lvl:12,at:['l_islote',5,1],set:['intro','pentu','lafcave','lafdone']},
  {m:'Lafkenche · wekufü secreto',es:'Junto al barro del Chiñifilu (pantanos): camina un paso al este para despertarlo',en:'Beside the Chiñifilu\'s mud (marshes): walk one step east to wake it',lvl:12,at:['l_wapi',19,11],set:['intro','pentu','lafcave','lafdone']},
  {m:'Nagche · inicio',es:'Lafkenche completa; camino a los llanos',en:'Lafkenche complete; road to the lowlands',lvl:7,at:['n_rupu',1,7],set:['intro','pentu','lafcave','lafdone']},
  {m:'Nagche · lof',es:'En el lof nagche, antes de hablar con el lonko',en:'In the Nagche lof, before talking to the lonko',lvl:7,at:['n_lof',17,9],set:['intro','pentu','lafcave','lafdone']},
  {m:'Nagche · guarida',es:'Entrada de la guarida del Witranalwe',en:"Entrance of the Witranalwe's lair",lvl:8,at:['n_mawida',28,4],set:['intro','pentu','lafcave','lafdone','naglof']},
  {m:'Nagche · jefe',es:'Frente al Witranalwe',en:'Facing the Witranalwe',lvl:10,at:['ngen2',8,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave']},
  {m:'Nagche · completa',es:'Dos trokiñ',en:'Two trokiñ',lvl:11,at:['n_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone']},
  {m:'Nagche · menoko',es:'El humedal: lawen y la trutruka',en:'The wetland: lawen and the trutruka',lvl:11,at:['n_menoko',5,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone']},
  {m:'Nagche · cerros (difícil)',es:'Winkul mapu: zona difícil, adjetivos en -ke',en:'The hill country: hard area, -ke adjectives',lvl:14,at:['n_winkul',16,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone']},
  {m:'Nagche · wekufü secreto',es:'Junto a la loma del Piwüchen (cerros): camina un paso al este para despertarlo',en:'Beside the Piwüchen\'s knoll (hills): walk one step east to wake it',lvl:15,at:['n_winkul',26,4],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone']},
  {m:'Pewenche · inicio',es:'Nagche completa; camino a la cordillera',en:'Nagche complete; road to the mountains',lvl:12,at:['p_rupu',1,7],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone']},
  {m:'Pewenche · lof',es:'En el lof pewenche, antes de hablar con el lonko',en:'In the Pewenche lof, before talking to the lonko',lvl:12,at:['p_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone']},
  {m:'Pewenche · morada',es:'Entrada de la morada del Cherufe',en:"Entrance of the Cherufe's lair",lvl:13,at:['p_pillan',28,4],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof']},
  {m:'Pewenche · jefe',es:'Frente al Cherufe',en:'Facing the Cherufe',lvl:15,at:['ngen3',8,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave']},
  {m:'Pewenche · completa',es:'Tres trokiñ',en:'Three trokiñ',lvl:16,at:['p_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone']},
  {m:'Pewenche · filo',es:'Wente degiñ: el konew del viento y ñam-',en:'The windy ridge: the wind konew and ñam-',lvl:16,at:['p_degin',6,11],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone']},
  {m:'Pewenche · riscos (difícil)',es:'Lil mapu: zona difícil, números grandes',en:'The lava crags: hard area, big numbers',lvl:18,at:['p_lil',16,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone']},
  {m:'Pewenche · wekufü secreto',es:'Junto al ojo de agua helado del Wallepeñ: camina un paso al oeste para despertarlo',en:'Beside the Wallepeñ\'s frozen pool: walk one step west to wake it',lvl:18,at:['p_pire',7,14],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone']},
  {m:'Williche · inicio',es:'Pewenche completa; camino al sur',en:'Pewenche complete; road south',lvl:17,at:['w_rupu',4,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone']},
  {m:'Williche · lof',es:'En el lof williche, antes de hablar con el lonko',en:'In the Williche lof, before talking to the lonko',lvl:17,at:['w_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone']},
  {m:'Williche · cueva',es:'Entrada de la cueva del Kaleuche',en:"Entrance of the Kaleuche's cave",lvl:18,at:['w_inaltu',24,6],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof']},
  {m:'Williche · jefe',es:'Frente al Kaleuche',en:'Facing the Kaleuche',lvl:20,at:['ngen4',8,10],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave']},
  {m:'Williche · isla',es:'Wapi: el kurantu y la piedra dual',en:'The island: the kurantu and the dual stone',lvl:18,at:['w_wapi',15,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave']},
  {m:'Williche · cascada (difícil)',es:'Trayen mapu: zona difícil, el konew de la cascada',en:'The waterfall gorge: hard area, the waterfall konew',lvl:20,at:['w_trayen',16,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone']},
  {m:'Williche · wekufü secreto',es:'Junto al puente del Trawko (cascada): camina un paso al oeste para despertarlo',en:'Beside the Trawko\'s bridge (waterfall gorge): walk one step west to wake it',lvl:21,at:['w_trayen',16,7],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone']},
  {m:'Williche · completa',es:'Cuatro trokiñ; listo para Puelmapu',en:'Four trokiñ; ready for Puelmapu',lvl:21,at:['w_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone']},
  {m:'Puelmapu · inicio',es:'Williche completa; la bajada al este de la cordillera',en:'Williche complete; the way down the east side',lvl:21,at:['e_rupu',1,7],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone']},
  {m:'Puelmapu · lof',es:'En el lof puelche, antes de hablar con el lonko',en:'In the Puelche lof, before talking to the lonko',lvl:21,at:['e_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone']},
  {m:'Puelmapu · mallín',es:'El humedal de la pampa: -me- y -pa-',en:'The wet meadow: -me- and -pa-',lvl:22,at:['e_mallin',16,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof']},
  {m:'Puelmapu · chenque',es:'Entrada del chenque del Walichu (meseta)',en:"Entrance of the Walichu's chenque (meseta)",lvl:22,at:['e_meseta',20,6],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof']},
  {m:'Puelmapu · jefe',es:'Frente al Walichu (lleva nepe-)',en:'Facing the Walichu (bring nepe-)',lvl:24,at:['ngen5',8,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave']},
  {m:'Puelmapu · salitral (difícil)',es:'Chadi mapu: zona difícil, la piedra -rke-',en:'The salt flat: hard area, the -rke- stone',lvl:24,at:['e_salitral',24,1],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone']},
  {m:'Puelmapu · wekufü secreto',es:'Junto a la poza sur del salitral: camina un paso al este, sobre la tierra agrietada',en:'Beside the southern salt-flat pool: walk one step east, onto the cracked ground',lvl:25,at:['e_salitral',14,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone']},
  {m:'Puelmapu · completa',es:'Kechu trokiñ: el trariwe COMPLETO',en:'Five trokiñ: the trariwe COMPLETE',lvl:25,at:['e_lof',17,9],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone']},
  {m:'Ngoyman mapu · umbral',es:'Con el trariwe completo, junto a la niebla del oeste',en:'With the complete trariwe, beside the western fog',lvl:26,at:['rupu',2,10],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone']},
  {m:'Ngoyman mapu · Epunamun',es:'La prueba del guerrero de dos caras, en el umbral de la niebla',en:"The two-faced warrior's trial, at the threshold of the fog",lvl:26,at:['ngoyman',6,8],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','sbosses']},
  {m:'Ngoyman mapu · tierras robadas',es:'Dentro de la niebla: cinco cautivos esperan en cinco tierras grises',en:'Inside the fog: five captives wait in five grey lands',lvl:26,at:['ngoyman',2,6],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone']},
  {m:'Ngoyman mapu · puerta',es:'Los cinco cautivos liberados; ante la puerta del gran olvido',en:'All five captives freed; before the gate of the great forgetting',lvl:27,at:['g_wulngin',8,7],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands']},
  {m:'Ngoyman mapu · kalku secreto',es:'La pampa robada: camina un paso al oeste, sobre la tierra agrietada',en:'The stolen plain: walk one step west, onto the cracked ground',lvl:27,at:['g_puel',25,8],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','sbosses']},
  {m:'Ngoyman mapu · jefe final',es:'El corazón de la niebla: Fütra Ngoymalchefe (tres formas)',en:'The heart of the fog: Fütra Ngoymalchefe (three forms)',lvl:28,at:['g_ngoyman',8,10],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','sbosses']},
  {m:'Münche lafken · jardines',es:'Bajo el lago: los shumpall y sus problemas',en:'Under the lake: the shumpall and their troubles',lvl:28,at:['u_garden',3,7],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon']},
  {m:'Münche lafken · jefe (5 formas)',es:'El salón de los shumpall: el Millalobo (cinco formas)',en:'The shumpall hall: the Millalobo (five forms)',lvl:29,at:['u_throne',8,5],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','chq']},
  {m:'Santiago · retorno',es:'Tras el jefe final: el portal a la waria',en:'After the final boss: the portal to the city',lvl:30,at:['l_ruka2',7,5],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','sbosses','kalkudone','epuwon','chq','chdone','stgocall']},
  {m:'Santiago · feria · jefe Ngoyngoyün',es:'Precios y radio resueltos: el ruido espera en la feria',en:'Prices and radio solved: the noise waits in the market',lvl:30,at:['s_feria',20,7],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','stgocall','stgoseen','sw1pre']},
  {m:'Santiago · metro · jefe Ngamkülen',es:'Tres hablantes encontrados: las cocheras',en:'Three speakers found: the depot',lvl:30,at:['s_m3',10,5],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','stgocall','stgoseen','sw2pre']},
  {m:'Santiago · blocks · jefe Mapudungukenoel fillantü',es:'Cena y teléfono resueltos: el patio de los blocks',en:'Dinner and phone solved: the blocks courtyard',lvl:31,at:['s_blocks',16,6],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','stgocall','stgoseen','sw3pre']},
  {m:'Santiago · Yewen',es:'La waria: las cinco personas ayudadas; el Yewen espera en la cancha',en:'The city: the five people helped; the Yewen waits on the cancha',lvl:31,at:['s_poblacion',14,6],set:['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','sbosses','kalkudone','epuwon','chq','chdone','stgocall','stgofive','swall']}];
{const yw=['intro','pentu','lafcave','lafdone','naglof','nagcave','nagdone','pewlof','pewcave','pewdone','willof','wilcave','wildone','puellof','puelcave','pueldone','ngoylands','finalwon','sbosses','kalkudone','epuwon','chq','chdone','stgocall','stgofive','swall','yewenwon'];
 MCHK.push({m:'Ngoymatuchi nemül mapu · secreto',es:'Todos los secretos hechos: tu sombra se va por una grieta en el camino del mar',en:'Every secret done: your shadow walks off through a crack on the sea road',lvl:32,at:['rupu',2,6],set:yw},
   {m:'Ngoymatuchi nemül mapu · jefe secreto (tu sombra)',es:'Camino y lof restaurados: tu sombra espera en la ruka de tu kuku',en:'Road and lof restored: your shadow waits in your kuku\'s ruka',lvl:32,at:['y_ruka',6,7],set:yw.concat(['ngoyrest'])})}
const MSET={kyarc2:s=>{for(const f of ['ky_arrive','ky_open','kp_sent','kp_heart','ky_woke','ky_meet','liwen','ky_lw1','kimke','ky_q_sheep','ky_q_foye','ky_q_epew','ky_kom','ky_kolo','ky_ifun','ky_pukem_done','ky_le'])s.flags[f]=1},
  kywlof:s=>{for(const f of ['kq_arc2','kq_peni_ask','kq_sack','kq_wool2','gate:k_wechun','kq_salt'])s.flags[f]=1;s.flags.kq_wood2=2},kymakun:s=>{for(const f of ['ky_a','kq_makun_ask','kq_hearth_ask','kq_dye2','kq_makun','kq_makun_done'])s.flags[f]=1},kylel:s=>{for(const f of ['ky_arrive','ky_open','kp_sent','kp_heart','ky_woke','ky_meet','liwen','ky_lw1','kimke'])s.flags[f]=1},kyarr:s=>{for(const f of ['ky_arrive','ky_open','kp_sent','kp_heart','ky_woke','ky_meet','liwen'])s.flags[f]=1},kpres:s=>{s.flags.ky_open=1},kptask:s=>{s.flags.ky_open=1;s.flags.kp_task=1},kpsent:s=>{s.flags.ky_open=1;s.flags.kp_task=1;s.flags.kp_q_fire=1;s.flags.kp_q_kids=1;s.flags.kp_q_dog=1;s.flags.kp_sent=1},kypast:s=>{for(const f of ['ky_open','kp_sent','kp_heart'])s.flags[f]=1},liwen:s=>{s.flags.liwen=1},kimke:s=>{s.flags.kimke=1},
  yewenwon:s=>{Object.assign(s.flags,{yewen_won:1,stgo_done:1,stgo_seen:1})},
  ngoyrest:s=>{Object.assign(s.flags,{llaw_seen:1,'yfull:y_rupu':1,'yfull:y_lof':1,'ng_in:y_rupu':1,'ng_in:y_lof':1});for(const k of ['4,4','13,5','20,4','27,4'])s.flags['yw:y_rupu:'+k]=1;for(const k of ['yteach','ycook','yweave','ylonko','ymom'])s.flags['yw:y_lof:'+k]=1},
  intro:s=>{s.flags.intro=1;s.roots.push('küpa')},
  pentu:s=>{Object.assign(s.flags,{pentu_prac:1,pentukun:1});s.roots.push('umawtu','nagtu');s.items.kulon+=2},
  lafcave:s=>{Object.assign(s.flags,{rune_kil:1,mini1:1,mini2:1,mini3:1,'pz:d1':1,'pz:d2':1});s.runes.push('kil');s.items.lawen+=2;s.items.kofke+=2},
  lafdone:s=>{Object.assign(s.flags,{ngen:1,dive:1,boss:1,awake_lafkenche:1});s.pieces.push('lafkenche');s.gear.trariwe=1;s.gear.makun=1},
  naglof:s=>{Object.assign(s.flags,{chuchu:1,nag_lonko:1,herd_task:1,herd:1,awar:1,'pz:n_lewfu':1});s.roots.push('llüka');s.piwke+=1},
  nagcave:s=>{Object.assign(s.flags,{root_winotu:1,nmini1:1,nmini2:1,nmini3:1,'pz:nd1':1,'pz:nd2':1});s.roots.push('wüñotreka');s.items.lawen+=2},
  willof:s=>{Object.assign(s.flags,{cheche:1,wil_lonko:1,wil_time:1,'pz:w_mawida':1});s.roots.push('lef')},
  wilcave:s=>{Object.assign(s.flags,{root_tripa:1,wmini1:1,wmini2:1,wmini3:1,'pz:wd1':1,'pz:wd2':1});s.roots.push('tripa');s.items.lawen+=2},
  wildone:s=>{Object.assign(s.flags,{ngen4:1,wind:1,boss4:1});s.pieces.push('williche')},
  pewlof:s=>{Object.assign(s.flags,{laku:1,pew_lonko:1,pew_ke:1,'pz:p_pewen':1});s.roots.push('trafo')},
  pewcave:s=>{Object.assign(s.flags,{root_wutre:1,pmini1:1,pmini2:1,pmini3:1,'pz:pd1':1,'pz:pd2':1,pew_ngu1:1,pew_ngu2:1,pew_chaiwe:1,pew_basket:1,pew_llawe:1});s.roots.push('wütre');s.items.lawen+=2},
  pewdone:s=>{Object.assign(s.flags,{ngen3:1,snow:1,boss3:1,root_nam:1});s.pieces.push('pewenche');if(!s.roots.includes('ñam'))s.roots.push('ñam')},
  nagdone:s=>{Object.assign(s.flags,{ngen2:1,bramble:1,boss2:1});s.pieces.push('nagche')},
  puellof:s=>{Object.assign(s.flags,{weku:1,puel_lonko:1,puel_dir:1,'pz:e_lelfun':1});s.roots.push('trana')},
  puelcave:s=>{Object.assign(s.flags,{root_nepe:1,emini1:1,emini2:1,emini3:1,'pz:ed1':1,'pz:ed2':1});s.roots.push('nepe');s.items.lawen+=2},
  pueldone:s=>{Object.assign(s.flags,{ngen5:1,lelfun:1,boss5:1});s.pieces.push('puelche')},
  sbosses:s=>{Object.assign(s.flags,{sb1:1,sb2:1,sb3:1,sb4:1,sb5:1})},
  ngoylands:s=>{Object.assign(s.flags,{gm1:1,gm2:1,gm3:1,gm4:1,gm5:1,gm_all:1,ngoy_open:1});s.pieces=s.pieces},
  finalwon:s=>{Object.assign(s.flags,{won:1,bossF:1})},
  chq:s=>{Object.assign(s.flags,{ch1:1,ch2:1,ch3:1,ch2q:1,ch_pearl:1})},
  chdone:s=>{Object.assign(s.flags,{chboss:1});s.gear.lafkenkura=1;if(!s.roots.includes('llako'))s.roots.push('llako')},
  epuwon:s=>{Object.assign(s.flags,{epu_won:1});s.gear.waiki=1},
  kalkudone:s=>{Object.assign(s.flags,{sb6:1})},
  stgocall:s=>{Object.assign(s.flags,{stgo_call:1});if(!s.roots.includes('llako'))s.roots.push('llako')},   // Santiago teaches llako- at the radio for anyone who skipped the lake
  stgoseen:s=>{Object.assign(s.flags,{stgo_seen:1})},
  sw1pre:s=>{Object.assign(s.flags,{feria_ok:1,radio_ok:1,feria_ready:1})},
  sw2pre:s=>{Object.assign(s.flags,{torno1:1,torno2:1,spk1:1,spk2:1,spk3:1,spk_all:1})},
  sw3pre:s=>{Object.assign(s.flags,{cena_ok:1,tel_ok:1,blocks_ready:1})},
  swall:s=>{Object.assign(s.flags,{feria_ok:1,radio_ok:1,feria_ready:1,torno1:1,torno2:1,spk1:1,spk2:1,spk3:1,spk_all:1,cena_ok:1,tel_ok:1,blocks_ready:1,sw1:1,sw2:1,sw3:1,sw3all:1,sw_all:1})},
  stgofive:s=>{Object.assign(s.flags,{stgo_seen:1,st1:1,st2:1,st3:1,st4:1,st5:1,st_all:1})}};
function mBuild(c){
  const s=newState(HERO);s.pieces=[];
  for(const k of c.set)MSET[k](s);
  s.roots=[...new Set(s.roots)];
  for(let l=1;l<c.lvl;l++){s.lvl++;s.baseMax+=HPQ;s.baseAtk+=1;if(s.lvl%2===0)s.baseDef+=1}
  s.gold=60*c.lvl;s.save={map:c.at[0],x:c.at[1],y:c.at[2]};
  /* Dec 18 (Brandon: "Liwen and kuku keep saying enfermate at the beginning of different boss battles"): kutrantu- is taught once, in
     the first fight beside Liwen; every checkpoint after Pukem's lof already knows it, so the lesson does not open each boss fight */
  {const i0=MCHK.findIndex(x=>x.m==='Kuyfi · Pukem · lof'),ic=MCHK.indexOf(c);if(i0>=0&&ic>i0&&/^Kuyfi · /.test(c.m)&&!/^Kuyfi · presente/.test(c.m)){s.flags.kc_kutr=1;if(!s.roots.includes('kutrantu'))s.roots.push('kutrantu')}}
  if(/jefe|secreto|Epunamun|Yewen/.test(c.m))s.items.mate=25;   // boss checkpoints: plenty of mate for testing
  return s}
function mStart(c){auInit();S=mBuild(c);S.gloss=LANG;S.hp=maxHP();S.sp=SPMAX;$('title').style.display='none';mode='map';AU.name=null;loadMap(c.at[0],c.at[1],c.at[2]);persist();if(c.fight)setTimeout(()=>{const e=ents.find(x=>x.kind==='enemy'&&x.party&&x.party[0]===c.fight[0]);if(e&&typeof engage==='function'){grace=0;engage(e)}else startBattle(c.fight,{boss:1})},400)}   // a boss on the map is engaged as itself, so its own ending plays
function mCheckpoints(back){
  choose({es:'Maestro '+(window.KEWUN_BUILD||'')+' · ¿Desde dónde empiezas?',en:'Master '+(window.KEWUN_BUILD||'')+' · Where do you start?'},MCHK.map((c,i)=>({m:c.m,g:G(c),v:i})).concat([{m:LANG==='en'?'Back':'Volver',v:'x'}]),v=>{
    if(v===null||v==='x')return back&&back();
    mStart(MCHK[v])},true);
}
/* Master saves made before a root was added to a checkpoint (or reached by 'go to a map') can lack words the
   region already taught. Backfill them from the story flags whenever a map loads or a battle starts. */
const MROOTFLAGS=[['intro','küpa'],['pentukun','umawtu'],['pentukun','nagtu'],['nag_lonko','llüka'],['root_winotu','wüñotreka'],
  ['pew_lonko','trafo'],['root_wutre','wütre'],['ngen3','ñam'],['root_nam','ñam'],['wil_lonko','lef'],['root_tripa','tripa'],
  ['puel_lonko','trana'],['root_nepe','nepe'],['chboss','llako'],['stgocall','llako']];
function mFixRoots(){if(!S||!S.roots)return;let add=0;for(const [f,r] of MROOTFLAGS)if(S.flags[f]&&!S.roots.includes(r)){S.roots.push(r);add=1}if(add)persist()}
const _mLoadMap=loadMap;loadMap=function(){mFixRoots();return _mLoadMap.apply(this,arguments)};
const _mStartBattle=startBattle;startBattle=function(){mFixRoots();return _mStartBattle.apply(this,arguments)};
let MNOENC=false;
const _mEngage=engage;
engage=function(e){if(MNOENC&&!e.boss&&!e.mini)return;_mEngage(e)};
function mMenu(){
  const en=S.gloss==='en';
  if(mode==='battle'){
    return choose({es:'Maestro',en:'Master'},[{m:en?'Win this battle':'Ganar esta pelea',v:'win'},{m:en?'Back':'Volver',v:'x'}],v=>{
      if(v==='win'&&B){B.en.forEach(e=>{e.hp=0;e.dead=true});victory()}else battleMenu()},true);
  }
  if(mode!=='map')return;
  choose({es:'Maestro',en:'Master'},[
    {m:en?'Start from a region':'Empezar desde una región',v:'chk'},
    {m:en?'Go to a map':'Ir a un mapa',v:'map'},
    {m:en?'Heal fully':'Sanar todo',v:'heal'},
    {m:en?'Call the afeluwuchi choñchoñ (test)':'Llamar al afeluwuchi choñchoñ (prueba)',v:'kch'},
    {m:'+100 ngülliw',v:'gold'},
    {m:en?'Learn every word':'Aprender todas las palabras',g:en?'All verb roots, for testing any fight':'Todas las raíces verbales, para probar cualquier pelea',v:'roots'},
    {m:'Lawentuwün',g:en?'Learn the self-heal word (resets its uses)':'Aprender la palabra de autocuración (reinicia sus usos)',v:'laww'},
    {m:(en?'Battles: ':'Peleas: ')+(MNOENC?(en?'off':'no'):(en?'on':'sí')),g:en?'Off: only minibosses and bosses fight':'No: solo pelean minijefes y jefes',v:'enc'},
    ...(typeof kxLite==='function'?[{m:(en?'Tower: ':'Torre: ')+(KXLITE?(en?'light':'liviana'):(en?'sharp (2x)':'nítida (2x)')),
      g:(en?'Speed test ':'Prueba de velocidad ')+(KXSPD==null?'—':Math.round(KXSPD)+' ms')+' · '+(navigator.deviceMemory?navigator.deviceMemory+' GB':'?')+(KXNOPRE?(en?' · building ahead off':' · sin construir antes'):'')+(en?' · tap to switch':' · toca para cambiar'),v:'tower'}]:[]),
    ...(typeof kxBend==='function'?[{m:(en?'Tower curve: ':'Curva de la torre: ')+({full:en?'full':'completa',coarse:en?'coarser strips':'franjas más anchas',flat:en?'flat':'plana'})[kxBend()]+(KXBENDU?'':(en?' (automatic)':' (automática)')),
      g:en?'Tap to switch: automatic → full → coarser → flat':'Toca para cambiar: automática → completa → más anchas → plana',v:'bend'}]:[]),
    {m:en?'Pause report':'Informe de pausas',g:(en?'Every stall over 0.1 s since the game opened, to copy and paste into the chat':'Cada pausa de más de 0,1 s desde que se abrió el juego, para copiar y pegar en el chat')+' ('+MPERF.ev.length+')',v:'perf'},
    {m:en?'Close':'Cerrar',v:'x'}],v=>{
    if(v==='bend'){const o=[null,'full','coarse','flat'];KXBENDU=o[(o.indexOf(KXBENDU)+1)%4];KX.key=[];return mMenu()}   // Dec 16: to try on his phone
    if(v==='perf')return mPerfShow();
    if(v==='tower'){KXLITE=!KXLITE;KX.scr2=null;KX.s2on=false;KX.ghost2=null;KX.k2s2=null;KX.key=[];return mMenu()}   // Dec 16: to compare the two on his phone
    if(v==='chk')return mCheckpoints(mMenu);
    if(v==='map')return choose({es:'¿A qué mapa?',en:'Which map?'},Object.keys(MAPS).filter(k=>typeof KYA_ERAS==='undefined'||KYA_ERAS.some(e=>e.reg.includes(MAPS[k].region))).map(k=>({m:MAPS[k].name,g:k,v:k})).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{
      if(!k||k==='x')return mMenu();const m=MAPS[k];sfx('cast');loadMap(k,Math.floor(m.w/2),Math.floor(m.h/2))},true);
    if(v==='kch'){if(typeof mKchTest==='function')mKchTest();return}
    if(v==='heal'){S.hp=maxHP();S.sp=SPMAX;S.curse=0;sfx('heal');persist();return mMenu()}
    if(v==='gold'){S.gold+=100;sfx('pick');persist();return mMenu()}
    if(v==='laww'){S.flags.lawW=1;S.lawuses=0;sfx('lvl');persist();return mMenu()}
    if(v==='roots'){for(const r of Object.keys(ROOTS))if(!S.roots.includes(r))S.roots.push(r);sfx('lvl');persist();return mMenu()}
    if(v==='enc'){MNOENC=!MNOENC;return mMenu()}
  },true);
}
(function(){
  menu.style.zIndex='20';
  const row=document.createElement('div');row.className='row';
  const b=document.createElement('button');b.id='bMaster';b.textContent='Maestro · Elegir región';row.appendChild(b);
  $('bNew').parentNode.after(row);
  b.onclick=()=>{auInit();mCheckpoints()};
  const pb=document.createElement('button');pb.className='sm';pb.id='pX';pb.textContent='MAE';$('ab').prepend(pb);
  const open=()=>{if(!S||!M)return;if(mode==='battle'&&active&&active.kind==='menu'){menu.style.display='none';active=null;return mMenu()}if(!active)mMenu()};
  pb.onclick=open;
  addEventListener('keydown',e=>{if(e.key==='g'||e.key==='G'){e.preventDefault();open()}});
  // the MAESTRO tag in the corner is also a button: on phones the pad (and the MAE button in it) is hidden, so tap this instead
  const tag=document.createElement('button');tag.id='mTag';tag.textContent='MAESTRO ▾';tag.style.cssText='position:fixed;top:max(6px,env(safe-area-inset-top));left:max(6px,env(safe-area-inset-left));font:bold 13px monospace;color:#ffd060;background:#000c;border:1px solid #ffd06088;padding:8px 12px;border-radius:6px;z-index:99;touch-action:manipulation;cursor:pointer';
  tag.onclick=e=>{e.stopPropagation();auInit();if(S&&M)open();else mCheckpoints()};['touchstart','pointerdown','mousedown'].forEach(ev=>tag.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));document.body.appendChild(tag);
})();

/* Dec 16 (Brandon's phone froze 15 s in the tower; it never did on a computer): the master copy times itself. Every call of the
   heavy functions that takes over 0.1 s, every frame that comes more than a quarter of a second late, and every map loaded, with
   what the game was doing; MAESTRO menu → Informe de pausas shows it to copy into the chat. */
const MPERF={t0:performance.now(),ev:[],busy:[],rec:[]};function mMem(){return performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):''}
{const now=()=>Math.round(performance.now()-MPERF.t0),push=e=>{MPERF.ev.push(e);if(MPERF.ev.length>400)MPERF.ev.splice(0,100)};
  const auto=Object.getOwnPropertyNames(window).filter(k=>/^(kx|ky|kf|kq|ks|kw)[A-Z0-9]/.test(k)&&typeof window[k]==='function'&&!/^[A-Z]/.test(k));
  const names=[...new Set(auto.concat(['updateMap','loopBody','playSong','sfx','mkSong','showCut','cutStart','startCut','drawCut','cine','loadMap','buildLayers','renderMap','drawHUD','present','say','choose','atmos','softenGround','startBattle','drawBattle']))];
  for(const n of names){const f=window[n];if(typeof f!=='function')continue;
    window[n]=function(){const a=performance.now();MPERF.busy.push(n);try{return f.apply(this,arguments)}finally{MPERF.busy.pop();const d=performance.now()-a;if(!MPERF.busy.length){MPERF.rec.push([performance.now(),d]);if(MPERF.rec.length>300)MPERF.rec.splice(0,100)}
      if(d>100)push({t:now(),k:'call',n,ms:Math.round(d),in:MPERF.busy.slice(-2).join('>'),map:typeof CUR!=='undefined'?CUR:'',mode:typeof mode!=='undefined'?mode:'',mem:mMem()});
      if(n==='loadMap')push({t:now(),k:'map',n:String(arguments[0]),ms:Math.round(d)})}}}
  let last=0;const tick=t=>{if(last&&!document.hidden&&t-last>250){const a=performance.now()-(t-last)-5,R=MPERF.rec.filter(r=>r[0]>=a);push({t:now(),k:'frame',ms:Math.round(t-last),map:typeof CUR!=='undefined'?CUR:'',mode:typeof mode!=='undefined'?mode:'',mem:mMem(),js:Math.round(R.reduce((x,r)=>x+r[1],0)),calls:R.length})}last=document.hidden?0:t;requestAnimationFrame(tick)};requestAnimationFrame(tick);
  document.addEventListener('visibilitychange',()=>{last=0})}
function mPerfText(){const nav=navigator,mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+'/'+Math.round(performance.memory.jsHeapSizeLimit/1048576)+' MB':'?';
  const head=['Ñampülekafe '+(window.KEWUN_BUILD||'')+' · pause report',
    'device: '+nav.userAgent,'screen '+screen.width+'x'+screen.height+' dpr '+(window.devicePixelRatio||1)+' · canvas '+cv.width+'x'+cv.height+' · memory '+(nav.deviceMemory||'?')+' GB · JS heap '+mem,
    'tower: '+(typeof KXLITE!=='undefined'?(KXLITE?'light':'sharp'):'?')+' · speed test '+(typeof KXSPD!=='undefined'&&KXSPD!=null?Math.round(KXSPD)+' ms':'not run')+(typeof KXNOPRE!=='undefined'&&KXNOPRE?' · building ahead off':'')+' · kept '+(typeof KXC!=='undefined'?Object.keys(KXC).join(','):'')+' · now '+(typeof CUR!=='undefined'?CUR:''),
    'time(s) kind ms what'];
  return head.concat(MPERF.ev.map(e=>(e.t/1000).toFixed(1).padStart(7)+' '+e.k.padEnd(5)+' '+String(e.ms).padStart(6)+' '+(e.k==='call'?e.n+(e.in&&e.in!==e.n?' (in '+e.in+')':'')+' · '+e.map+' '+e.mode:e.k==='map'?'→ '+e.n:e.map+' '+e.mode+' · game code '+e.js+' ms in '+e.calls+' calls')+(e.mem!==''&&e.mem!=null?' · heap '+e.mem+' MB':''))).join('\n')}
function mPerfShow(){const t=mPerfText(),o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(6,6,20,.94);display:flex;flex-direction:column;padding:12px;gap:8px';
  const ta=document.createElement('textarea');ta.value=t;ta.readOnly=true;ta.style.cssText='flex:1;width:100%;font:11px/1.35 monospace;color:#e8ecf8;background:#101028;border:1px solid #556;padding:6px';
  const row=document.createElement('div');row.style.cssText='display:flex;gap:8px';
  const btn=(l,f)=>{const b=document.createElement('button');b.textContent=l;b.style.cssText='flex:1;padding:12px;font:14px sans-serif;background:#2e3a78;color:#fff;border:1px solid #8890b8;border-radius:4px';b.onclick=f;row.appendChild(b)};
  btn(LANG==='en'?'Copy':'Copiar',()=>{ta.select();ta.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}try{navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{},()=>{})}catch(e){}});
  btn(LANG==='en'?'Clear':'Borrar',()=>{MPERF.ev.length=0;ta.value=mPerfText()});
  btn(LANG==='en'?'Close':'Cerrar',()=>o.remove());
  ['touchstart','pointerdown','mousedown','keydown'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  o.appendChild(ta);o.appendChild(row);document.body.appendChild(o)}
/* Dec 18 (Brandon: "for the master copy give the player unlimited murke and mate"): both are topped back up to 99 four times a
   second, so using one never runs them out. Master copy only (this file is not in the player build). */
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.items){if((S.items.murke||0)<99)S.items.murke=99;if((S.items.mate||0)<99)S.items.mate=99}}catch(e){}},250);

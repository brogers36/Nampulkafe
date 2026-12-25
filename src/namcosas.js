/* ============================================================
   ÑAMPULKAFE · THINGS (Dec 23): Brandon's two sheets, the old classroom and the country (art: tools/nam_cosas.py)
     placed  the school of the past, the dormitory lesson, the winter lof and its rukas, Kallfüray's ruka, the house in Puel mapu, the
             bakery and Zoila's house, the machine's room, the wheelhouse and the clearing of Concepción, and the open world
     words   the things you touch say their own name
     errand  the cook of Pire lof asks for five things by name, with no translation: the player learns the words by going to look
   Kept for the kimün chillka and the ending: the lectern, the open book, the quill, the stamped papers, the parchment
   ============================================================ */
const CZI={},CZWALL={reloj:26,lawen:13,llave:16},CZGLOW={farol:1,olla_fuego:1};
for(const k in NMCOSAS){const im=new Image();im.onload=()=>{CZI[k]={im,w:NMCOSAS[k][1],h:NMCOSAS[k][2]};KCAI.o['cz_'+k]=CZI[k]};im.src=NMCOSAS[k][0]}
{const _do=drawObj;drawObj=function(c,o,sx,sy,e){if(typeof o!=='string'||!o.startsWith('cz:'))return _do.apply(this,arguments);
  const k=o.slice(3),q=CZI[k],up=e&&e.wall?CZWALL[k]||0:0;if(!q)return;if(!up)ell(c,sx+8,sy+14.5,q.w*.42,2.6,'rgba(0,0,0,.28)');
  c.drawImage(q.im,Math.round(sx+8-q.w/2),Math.round(sy+16-q.h-up),q.w,q.h);
  if(CZGLOW[k]){const g=.5+.5*Math.sin(frame/8+sx);ell(c,sx+8,sy+5,20,14,'rgba(255,170,70,'+(.07+.05*g).toFixed(3)+')')}}}
KCA_ROCK.chi.push('cz_libros','cz_caja','cz_papeles');

/* what a thing is called: [Mapudungun, español, English] */
const CZW={nguilliw:['Ngülliw.','Piñones.','Pine nuts.'],c_nguilliw:['Ngülliw.','Piñones.','Pine nuts.'],pina:['Pewen.','Una piña de pewen.','A cone of the pewen tree.'],pinas:['Pewen.','Piñas de pewen.','Cones of the pewen tree.'],
  c_ngefun:['Ngefüñ.','Avellanas.','Hazelnuts.'],canasto:['Külko.','Un canasto.','A basket.'],metawe:['Metawe.','Un jarro de greda.','A clay jug.'],challa:['Challa.','Una olla.','A pot.'],ollita:['Challa.','Una olla.','A pot.'],olla_fuego:['Challa.','Una olla.','A pot.'],
  lena:['Mamüll.','Leña.','Firewood.'],ramas:['Mamüll.','Leña.','Firewood.'],balde:['Ko.','Agua.','Water.'],pontro:['Pontro.','Una frazada.','A blanket.'],c_maki:['Maki.','Maqui.','Maqui berries.'],lawen:['Lawen.','Remedio: hierbas.','Medicine: herbs.'],
  ponu:['Poñü.','Papas.','Potatoes.'],piso:['Wangku.','Un piso.','A stool.'],banqueta:['Wangku.','Una banca.','A bench.'],banca:['Wangku.','Una banca.','A bench.'],roca:['Kura.','Una piedra.','A stone.']};
const CZT={tocon:['Un tocón con musgo. Tiene más anillos de los que alcanzas a contar.','A mossy stump. It has more rings than you can count.'],tronco:['Un tronco caído. Adentro algo chico respira.','A fallen log. Something small is breathing inside.'],hongos:['Hongos. Están en ronda, como si conversaran.','Mushrooms. They stand in a ring, as if they were talking.'],helecho:['Un helecho. Una hoja nueva se está desenrollando.','A fern. A new leaf is uncurling.']};
const cz=(m,k,x,y,es,en,x2)=>{if(!MAPS[m])return;if(!es&&CZT[k])[es,en]=CZT[k];(MAPS[m].ents=MAPS[m].ents||[]).push(Object.assign({id:'cz_'+m+'_'+x+'_'+y,kind:'npc',obj:'cz:'+k,x,y,fixed:1,talk:()=>say([...(CZW[k]?[L('',...CZW[k])]:[]),...(es?[N(es,en)]:[])])},x2||{}))};

/* ---------- the school of the past ---------- */
cz('ki_sala','estante',3,2,'Un estante lleno. Hay libros de todas las tierras del mundo, y ninguno de esta.','A full bookcase. There are books about every land in the world, and none about this one.');
cz('ki_sala','reloj',9,2,'La una. Siempre es la una. En esta sala la mañana no se termina nunca.','One o\'clock. It is always one o\'clock. In this room the morning never ends.',{wall:1});
cz('ki_sala','abaco',1,5,'Un ábaco. Alguien cuenta las bolitas en voz muy baja: «kiñe, epu, küla, meli, kechu...» Hasta kechu se puede. Después hay que mirar la puerta.','An abacus. Somebody counts the beads in a very low voice: "kiñe, epu, küla, meli, kechu..." Up to kechu is safe. After that you have to look at the door.');
cz('ki_sala','bolso',5,7,'Un bolso de cuero, demasiado grande para quien lo carga. Adentro hay un cuaderno, un lápiz y una piedra del río de su casa.','A leather satchel, too big for the one who carries it. Inside there is a copybook, a pencil and a stone from the river back home.');
cz('ki_sala','papelero',13,4,'Papeles arrugados. En uno, a medio escribir: «Querida mamá, aquí nos tratan». Hasta ahí llega.','Crumpled papers. One of them, half written: "Dear mother, here they treat us". That is as far as it goes.');
cz('ki_coc','lena',1,3,'La de hoy. Mañana hay que traer otra.','Today\'s. Tomorrow more has to be brought.');
cz('ki_coc','balde',1,5,'Del pozo, con una capa finita de hielo.','From the well, with a thin skin of ice.');
cz('ki_coc','ponu',12,4,'Seis, para dieciocho niños. Llanka las corta muy delgadas para que parezcan más.','Six, for eighteen children. They are cut very thin so that they look like more.');
cz('ki_coc','challa',5,2,'','');
cz('ki_coc','banqueta',10,5,'De tanto sentarse, la madera tiene la forma de los niños.','So many have sat here that the wood has taken the shape of the children.');
cz('ki_patio','banca',25,6,'Mira hacia el camino. Es el lugar donde se espera a alguien.','It looks toward the road. It is the place for waiting for someone.');
cz('ki_patio','tocon',5,5,'Un árbol que estaba antes que la escuela. Los niños todavía le dicen buenos días.','A tree that was here before the school. The children still tell it good morning.');
cz('ki_alt','farol',8,4,'Un farol con la mecha muy baja. Da luz para cuatro caras y ni una más.','A lantern with its wick turned very low. It gives light for four faces and not one more.');
cz('ki_alt','pontro',12,3,'Si alguien sube, aquí abajo caben dos.','If anybody comes up, two people fit under here.');
cz('ki_alt','caja',3,4,'Libros viejos que nadie echó de menos. Los niños escriben en los márgenes.','Old books that nobody has missed. The children write in the margins.');

/* ---------- the lof in the snow ---------- */
cz('n1_ruka1','lena',8,1,'','');cz('n1_ruka1','canasto',11,5,'Vacío. Pewenray lo trenza y lo destrenza cuando no puede dormir.','Empty. Pewenray weaves it and unweaves it when she cannot sleep.');
cz('n1_ruka2','mortero',10,5,'Para moler. Hay un canto que lleva el ritmo de esta piedra.','For grinding. There is a song that keeps the time of this stone.');cz('n1_ruka2','metawe',11,6,'Tiene un pájaro pintado. Lo hizo la abuela de la papay.','It has a bird painted on it. The papay\'s grandmother made it.');
cz('n1_ruka2','baston',2,2,'El bastón de la papay. Espera al lado de la puerta, por si vuelve a salir.','The papay\'s walking stick. It waits by the door, in case she goes out again.');
cz('n1_ruka3','pontro',10,5,'Recién terminado. La tejedora dice que le falta un canto en una esquina.','Just finished. The weaver says one corner is missing a song.');cz('n1_ruka3','canasto',3,5,'Lana cruda, todavía con olor a oveja y a lluvia.','Raw wool, still smelling of sheep and rain.');
cz('kz_ruka','c_ngefun',11,5,'','');cz('kz_ruka','challa',10,1,'','');

/* ---------- the errand of the cook: five names, no translation ---------- */
const CKQ=['nguilliw','balde','mamull','lawen','metawe'],CKT={nguilliw:['c_nguilliw',12,3],balde:['balde',9,7],mamull:['lena',11,5],lawen:['lawen',14,10],metawe:['metawe',19,4],ponu:['ponu',12,11],pontro:['pontro',18,10]};
const CKN=k=>CZW[CKT[k][0]],ckOn=()=>{const F=S.flags;return F.n1_ck>0&&F.n1_ck<=5};
for(const k in CKT){const [o,x,y]=CKT[k];cz('n1_lof',o,x,y,'','',{id:'n1_ck_'+k,talk:()=>{const F=S.flags,w=CKN(k),l=[L('',w[0],w[1],w[2])];if(!ckOn()||F.n1_ckh===k)return say(l);
  F.n1_ckh=k;persist();sfx('ok');say([...l,N('Lo tomas para llevárselo a la cocinera.','You pick it up to take to the cook.')])}})}
const CKLINE={nguilliw:['«Pero no los de tu bolsillo», agrega, mirando tus monedas. «Los que se comen.»','"But not the ones in your pocket," she adds, looking at your coins. "The ones you eat."'],balde:['Mira el fondo de la olla, que empieza a sonar a seco.','She looks at the bottom of the pot, which is starting to sound dry.'],
  mamull:['El kütral está bajito, bajito. Ella le sopla.','The kütral is very, very low. She blows on it.'],lawen:['«Es para la papay», dice, y se toca la garganta.','"It is for the papay," she says, and touches her throat.'],metawe:['Está lista. Falta en qué servirla.','It is ready. All it needs is something to serve it in.']};
const ckAsk=k=>[L('Domo',CKN(k)[0].replace('.','')+' küpalelen!','',''),N(...CKLINE[k]),L(S.name,'Küpalelaeyu!','¡Te lo traeré!','I will bring it to you!')];
{const _c=n1Cook;n1Cook=function(){const F=S.flags,full=f=>{if(S.hp<maxHP()){S.hp=maxHP();sfx('heal')}persist();f&&f()};
  if(!F.nm_c1_lonko||F.n1_ck>5)return F.n1_ck>5?say([L('Domo','Iyael!','¡Comida!','Food!'),N('Te sirve un plato antes de que digas nada. «El que trae la leña come primero», dice.','She serves you a plate before you say anything. "Whoever brings the wood eats first," she says.')],()=>full()):_c.apply(this,arguments);
  if(!F.n1_ck){F.n1_ck=1;persist();return say([N('Una mujer cuida una olla en el kütral grande. Te sirve muday caliente, y te mira las manos.','A woman tends a pot on the big kütral. She serves you hot muday, and looks at your hands.'),N('«Están vacías», dice. «Hay siete cosas repartidas por el lof, y yo no puedo dejar la olla. Te digo el nombre, y tú me la traes. Si no lo conoces, anda a mirar: cada cosa te dice cómo se llama.»','"They are empty," she says. "There are seven things lying around the lof, and I cannot leave the pot. I tell you the name, and you bring it to me. If you do not know it, go and look: every thing tells you what it is called."'),...ckAsk(CKQ[0])],()=>full())}
  const q=CKQ[F.n1_ck-1],h=F.n1_ckh;if(!h)return say(ckAsk(q),()=>full());
  F.n1_ckh=0;const w=CKN(h);
  if(h!==q){persist();return say([L(S.name,w[0],w[1],w[2]),N('La mujer se ríe con toda la cara. «Eso es '+w[0].replace('.','').toLowerCase()+'», dice. «También sirve, pero no ahora.» Lo devuelve a su lugar.','The woman laughs with her whole face. "That is '+w[0].replace('.','').toLowerCase()+'," she says. "It is useful too, but not now." She puts it back where it was.'),...ckAsk(q)])}
  F.n1_ck++;persist();sfx('ok');const l=[L(S.name,w[0],w[1],w[2])];
  if(F.n1_ck<=5)return say([...l,...ckAsk(CKQ[F.n1_ck-1])],()=>full());
  gainPiwke([...l,L('Domo','Chaltu may.','Muchas gracias.','Thank you very much.'),N('Llena el metawe y te lo pone en las manos. Quema un poco. Es la primera cosa caliente de verdad en todo este invierno, y te sabe a cinco palabras.','She fills the metawe and puts it in your hands. It burns a little. It is the first truly warm thing in all this winter, and it tastes of five words.'),N('En el fondo del jarro hay algo que brilla: un pedazo de piwke.','At the bottom of the jug something shines: a piece of piwke.')]);full()}}
NM_TASKS.push(F=>F.n1_ck?[['Pire lof',F.n1_ck>5?1:0,F.n1_ck>5?'La cocinera tiene todo para la olla.':'La cocinera pide cosas por su nombre ('+(F.n1_ck-1)+'/5): '+CKN(CKQ[F.n1_ck-1])[0],F.n1_ck>5?'The cook has everything for the pot.':'The cook asks for things by name ('+(F.n1_ck-1)+'/5): '+CKN(CKQ[F.n1_ck-1])[0]]]:[]);

/* ---------- the present ---------- */
cz('nc_kofke','saco',12,3,'Harina. En la panadería de Anselmo, el saco siempre está abierto.','Flour. In Anselmo\'s bakery the sack is always open.');cz('nc_kofke','lena',1,3,'Anselmo no quiere horno eléctrico. «El pan sabe», dice.','Anselmo does not want an electric oven. "The bread can tell," he says.');cz('nc_kofke','piso',9,5,'','');
cz('nc_ruka','perchero',2,1,'Un perchero con una sola chalina. Los otros brazos esperan.','A coat stand with a single shawl. The other arms are waiting.');cz('nc_ruka','c_maki',11,5,'Del patio de Zoila. Mancha los dedos por tres días.','From Zoila\'s yard. It stains your fingers for three days.');cz('nc_ruka','lawen',6,1,'Cuelgan para secarse, atadas con lana roja.','They hang to dry, tied with red wool.',{wall:1});
cz('pu_ruka','lena',4,3,'','');cz('pu_ruka','canasto',13,3,'Ovillos de todos los colores del campo.','Balls of wool in every colour of the plain.');cz('pu_ruka','ponu',2,5,'','');cz('pu_ruka','piso',9,4,'','');
cz('pu_patio','azadon',23,7,'Un azadón, con el mango gastado justo donde va la mano.','A hoe, its handle worn down exactly where the hand goes.');cz('pu_patio','banca',14,5,'La banca de la tarde. Desde aquí se ve llegar a la gente media hora antes.','The afternoon bench. From here you can see people coming half an hour before they arrive.');cz('pu_patio','balde',20,5,'','');cz('pu_patio','tocon',12,12,'','');

/* ---------- the future ---------- */
cz('fu_bib','estante',9,2,'Libros de papel. Kimelfe los sabe todos de memoria, pero le gusta que alguien se los lea.','Paper books. Kimelfe knows them all by heart, but likes somebody to read them aloud.');cz('fu_bib','abaco2',8,6,'Un ábaco de una escuela muy antigua. Kimelfe lo cuida como si fuera su abuela.','An abacus from a very old school. Kimelfe looks after it as if it were a grandmother.');
cz('co_sala','esfera',4,2,'Una esfera de anillos. Señala dónde está el cielo. Para saber dónde está el suelo hubo que preguntarle a la gente.','A sphere made of rings. It shows where the sky is. To find out where the ground is, somebody had to ask the people.');cz('co_sala','herram',12,5,'Las herramientas de Ayinray. Ha arreglado de todo, menos el timón.','Ayinray\'s tools. She has mended everything except the wheel.');
cz('co_mawida','tronco',22,5,'Un árbol que se cayó hace mucho. Es la casa de medio bosque.','A tree that fell a long time ago. Half the forest lives in it.');cz('co_mawida','roca',4,5,'Con musgo de verdad. Wenuleo ya le hizo cariño.','With real moss on it. Wenuleo has already stroked it.');cz('co_mawida','hongos',10,6,'Salen donde el suelo está vivo.','They come up where the ground is alive.');cz('co_mawida','helecho',24,8,'','');cz('co_mawida','helecho',9,10,'','');cz('co_mawida','c_maki',7,8,'Millapan ya llenó uno. Le tomó mucho menos de once minutos.','Millapan has already filled one. It took him much less than eleven minutes.');

/* ---------- the open world ---------- */
const czw=(k,x,y,es,en)=>cz('nw_k',k,x,y,es||'',en||'');
czw('letrero',26,53,'Una tabla con una flecha. Alguien escribió «Escuela» y otra persona, más abajo y más chico, «Chillkatuwe ruka».','A board with an arrow. Somebody wrote "Escuela", and someone else, lower down and smaller, "Chillkatuwe ruka".');
czw('letrero2',40,55,'Una flecha para cada lado. «Ngulu püle: lafken. Puel püle: winkul.» Al oeste, el mar. Al este, los cerros.','An arrow for each side. "Ngulu püle: lafken. Puel püle: winkul." To the west, the sea. To the east, the hills.');
for(const [x,y] of [[56,3],[58,24],[57,33],[58,41],[57,66],[58,71]])czw('pinas',x,y,'Cayeron solas. El pewen da a su tiempo, y no antes.','They fell by themselves. The pewen gives in its own time, and not before.');
czw('c_nguilliw',52,33,'Un canasto lleno, a la salida de la ruka. Es para el que pase con hambre.','A full basket outside the ruka. It is for anyone who passes by hungry.');czw('olla_fuego',50,34,'Hierve despacio. Quien la puso a hervir está cerca, y no está preocupado.','It simmers slowly. Whoever put it on is close by, and not worried.');
czw('tocon',22,14);czw('tronco',18,33,'','');czw('hongos',19,46,'','');czw('helecho',18,56,'','');czw('roca',24,50);czw('c_ngefun',35,60,'','');czw('lena',31,45,'','');czw('tronco',20,82,'','');czw('hongos',36,84,'','');czw('helecho',21,71,'','');
const czq=(k,x,y,es,en)=>cz('nw_z',k,x,y,es||'',en||'');czq('tronco',18,33);czq('hongos',17,45);czq('roca',24,50);czq('helecho',18,56);czq('helecho',17,61);czq('hongos',19,70);czq('tronco',20,82);czq('pinas',58,41,'Hay más que en los otros años que conoces. Alguien plantó, y alguien esperó.','There are more than in the other years you know. Someone planted, and someone waited.');

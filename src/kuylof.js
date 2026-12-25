/* ============================================================
   KUYFI MAPU · THE LOFS THROUGH THE YEAR (Dec 12)
   Both lofs of Pukem (Liwen's lof and Wente lof, with their rukas and the two roads) stayed in winter all year:
   the child with a snowball in autumn, the cook saying it is freezing outside in summer. Now:
     - the Pukem maps take the look and the weather of the season (spring, summer, autumn), as the seasons' own maps do;
     - every villager has a line for each season (a short Mapudungun line, with what they are doing now), and their
       bubbles follow the season;
     - a villager whose winter errand is still open keeps the errand (the line of the season comes once it is done),
       except Liwen's lof's child, whose -ayu game no longer needs snow: he plays with a ball of wool.
   ============================================================ */
const kySeason=()=>{const F=S&&S.flags;if(!F)return null;return F.ky_rimu?'rimu':F.ky_walung?'walung':F.ky_pewun?'pewun':null};
/* the look of the Pukem maps in each season (called from the spring hook in src/kuypewun.js) */
function kySeasonLook(F){const s=F.ky_rimu?'rimu':F.ky_walung?'walung':'pewun';
  return s==='rimu'?{pal:'nagforest',wxk:'rimu',trees:'koyam',bg:'forest'}:s==='walung'?{pal:'nagche',wxk:'walung',trees:'koyam',bg:'field'}:{pal:'nagche',wxk:'pewun',trees:'koyam',bg:'field'}}

const KYHEAL=()=>Object.assign(N('',''),{fx:()=>{if(S.hp<maxHP()){S.hp=Math.min(maxHP(),S.hp+4);sfx('heal')}}});
/* who, the open errand (while it is open, their old talk stays), and per season: [Mapudungun, es, en, what they do (es), (en)] */
const KYLOF={
 ky_cook:{who:'Papay',heal:1,
  pewun:['Iyael! Pewün küpay.','¡Comida! Llegó la primavera.','Food! Spring has come.','Revuelve la olla: hojas tiernas y poñü. «Come, que ya no hiela.»','She stirs the pot: tender leaves and poñü. "Eat, it is not freezing any more."'],
  walung:['Iyael! We kofke.','¡Comida! Pan nuevo.','Food! New bread.','Saca del rescoldo un pan de trigo nuevo. «Come a la sombra, que el sol aprieta.»','She takes a loaf of new wheat out of the embers. "Eat in the shade, the sun is fierce."'],
  rimu:['Iyael! Ngülliw.','¡Comida! Piñones.','Food! Piñones.','Una olla de ngülliw cocidos humea junto al fuego. «Come, que ya oscurece temprano.»','A pot of boiled ngülliw steams by the fire. "Eat, it gets dark early now."']},
 ky_kona:{who:'Weche',open:F=>!F.kq_wood_done,bub:{pewun:['Wütrelay!'],walung:['Fentren antü!'],rimu:['Pukem küpayay.']},
  pewun:['Wütrelay!','¡Ya no hace frío!','It is not cold any more!','Corta coligües para un cerco nuevo. «La leña del invierno se junta con tiempo.»','He is cutting colihue canes for a new fence. "Winter firewood is gathered ahead of time."'],
  walung:['Fentren antü!','¡Cuánto sol!','So much sun!','Apila leña seca contra la ruka. «Con el monte seco, ahora es cuando.»','He stacks dry firewood against the ruka. "With the forest dry, now is the time."'],
  rimu:['Pukem küpayay.','Va a venir el invierno.','Winter will come.','La ruka ya tiene leña hasta el techo. «Esta vez el frío no nos pilla.»','The ruka has firewood up to the roof. "This time the cold will not catch us."']},
 ky_child:{who:'Pichi che',bub:{pewun:['Mawüny!','Awkantuayu!'],walung:['Antüngey!','Awkantuayu!'],rimu:['Rimü!','Awkantuayu!']},
  pewun:['Awkantuayu!','¡Juguemos, tú y yo!','Let\'s play, you and I!','Salta en los charcos y te salpica entero.','He jumps in the puddles and splashes you all over.'],
  walung:['Awkantuayu!','¡Juguemos, tú y yo!','Let\'s play, you and I!','Corre detrás de las gallinas entre el trigo.','He chases the hens through the wheat.'],
  rimu:['Awkantuayu!','¡Juguemos, tú y yo!','Let\'s play, you and I!','Te tira una hoja seca y se ríe.','He throws a dry leaf at you and laughs.']},
 ky_child2:{who:'Pichi domo',open:F=>!F.kq_hid_done,
  pewun:['Rayen!','¡Una flor!','A flower!','Te muestra una flor amarilla. «La encontré detrás de las rukas de arriba.»','She shows you a yellow flower. "I found it behind the rukas up the hill."'],
  walung:['Fentren kachilla!','¡Cuánto trigo!','So much wheat!','«El trigo es más alto que yo. Ahí sí que no me encuentran.»','"The wheat is taller than me. In there nobody finds me."'],
  rimu:['Tapül!','¡Hojas!','Leaves!','Junta hojas secas en un montón y se tira encima.','She heaps up dry leaves and jumps on top.']},
 ky_story:{who:'Epewtufe',intro:1,
  pewun:['Pewün mew epewkelan.','En primavera no cuento epew.','In spring I do not tell epew.','«Los epew son de las noches largas. Pero a ti te cuento uno igual.»','"Epew belong to the long nights. But I will tell you one anyway."'],
  walung:['Walüng mew epewkelan.','En verano no cuento epew.','In summer I do not tell epew.','«De día se trabaja. Pero siéntate, que uno cortito sí.»','"By day there is work. But sit down: a short one, yes."'],
  rimu:['Rimü küpay. Epewtuaiñ!','Llegó el otoño. ¡Contemos epew!','Autumn has come. Let us tell epew!','«Las noches se alargan: ahora sí es tiempo de epew.»','"The nights grow long: now it is the time for epew."']},
 ky_herb:{who:'Lawentuchefe',open:F=>!F.ky_q_foye,
  pewun:['Fentren lawen!','¡Cuántas hierbas!','So many herbs!','«Con la primavera vuelve todo: el foye, el natre, el palqui. Mi canasto no da abasto.»','"With spring everything comes back: foye, natre, palqui. My basket cannot keep up."'],
  walung:['Mari mari.','Hola.','Hello.','Cuelga atados de hierbas a secar a la sombra. «Lo que se junta en verano cura en invierno.»','She hangs bundles of herbs to dry in the shade. "What is gathered in summer heals in winter."'],
  rimu:['Mari mari.','Hola.','Hello.','Muele hojas secas en una piedra. «Ya vienen las toses del otoño. Hay que tener lawen listo.»','She grinds dry leaves on a stone. "The coughs of autumn are coming. Lawen has to be ready."']},
 ky_shep:{who:'Kamañ',open:F=>!F.ky_q_sheep,
  pewun:['Ufisa koñiy.','La oveja tuvo cría.','The ewe has lambed.','Tres corderos nuevos le saltan alrededor. «Este año no se me pierde ninguno.»','Three new lambs jump around him. "This year I will not lose a single one."'],
  walung:['Ufisa amuay.','Las ovejas se van a ir.','The sheep are going to go.','«Mañana subo con ellas a la veranada, donde el pasto sigue verde.»','"Tomorrow I take them up to the summer pasture, where the grass is still green."'],
  rimu:['Ufisa wiñotuy.','Las ovejas volvieron.','The sheep have come back.','«Bajaron gordas de la veranada, justo antes de las lluvias.»','"They came down fat from the summer pasture, just before the rains."']},
 ky_lonko:{who:'Lonko',open:F=>!F.kq_lonko_done,
  pewun:['Pewün küpay.','Llegó la primavera.','Spring has come.','«El lof despertó del invierno. Cuídalo: todavía anda el olvido por ahí.»','"The lof has woken from winter. Look after it: the forgetting is still about."'],
  walung:['Küme antü.','Buen día.','A good day.','«La cosecha se junta entre todos. Que nadie coseche solo.»','"The harvest is gathered by everyone together. Let no one harvest alone."'],
  rimu:['Rimü küpay.','Llegó el otoño.','Autumn has come.','«Ahora el lof se junta alrededor del fuego. Es tiempo de escuchar a los viejos.»','"Now the lof gathers around the fire. It is the time to listen to the old ones."']},
 ky_palin1:{who:'Palife',open:F=>!F.kq_lonko_done,
  pewun:['Palituaiñ!','¡Juguemos palín!','Let\'s play palín!','«La cancha está blanda con la lluvia. Mejor: duele menos caerse.»','"The field is soft with the rain. Good: falling hurts less."'],
  walung:['Palituaiñ!','¡Juguemos palín!','Let\'s play palín!','«Con este sol gana el que corre más. Y el que toma más agua.»','"In this sun, whoever runs most wins. And whoever drinks most water."'],
  rimu:['Palituaiñ!','¡Juguemos palín!','Let\'s play palín!','«Después de la cosecha viene el palín grande, lof contra lof.»','"After the harvest comes the great palín, lof against lof."']},
 ky_palin2:{who:'Weche',
  pewun:['Pali!','¡La pali!','The ball!','Corre por la cancha embarrada con el wiño al hombro.','He runs along the muddy field, wiño on his shoulder.'],
  walung:['Pali!','¡La pali!','The ball!','Corre por la cancha seca, levantando polvo.','He runs along the dry field, raising dust.'],
  rimu:['Pali!','¡La pali!','The ball!','Corre entre las hojas caídas con el wiño al hombro.','He runs through the fallen leaves, wiño on his shoulder.']},
 ky_gran:{who:'Papay',open:F=>!F.kq_gran_done,
  pewun:['Ülkantuaiñ.','Vamos a cantar.','We will sing.','Hila la lana de la primera esquila y canta bajito.','She spins the wool of the first shearing and sings softly.'],
  walung:['Ülkantuaiñ.','Vamos a cantar.','We will sing.','Hila a la sombra de la ruka, despacio, con el calor.','She spins in the shade of the ruka, slowly, in the heat.'],
  rimu:['Ülkantuaiñ.','Vamos a cantar.','We will sing.','Hila junto al fuego. «En las tardes largas se canta más.»','She spins by the fire. "In the long evenings there is more singing."']},
 ky_mother:{who:'Ñuke',open:F=>!F.ky_q_foye,
  pewun:['Umawtunge.','Duerme.','Sleep.','Mece a su guagua. Afuera, la lluvia suena en el techo.','She rocks her baby. Outside, the rain drums on the roof.'],
  walung:['Umawtunge.','Duerme.','Sleep.','Mece a su guagua a la sombra. Zumban las moscas.','She rocks her baby in the shade. The flies buzz.'],
  rimu:['Umawtunge.','Duerme.','Sleep.','Mece a su guagua junto al fuego. El viento silba en la quincha.','She rocks her baby by the fire. The wind whistles in the wattle.']},
 ky_dog:{who:'Trewa',
  pewun:['Wau!','¡Guau!','Woof!','El perro llega empapado y se sacude encima de ti.','The dog arrives soaked and shakes himself all over you.'],
  walung:['Wau!','¡Guau!','Woof!','El perro duerme a la sombra con la lengua afuera.','The dog sleeps in the shade with his tongue out.'],
  rimu:['Wau!','¡Guau!','Woof!','El perro persigue las hojas que se lleva el viento.','The dog chases the leaves the wind carries off.']},
 ky_wdau:{who:'Pichi domo',open:F=>!F.kq_dye_done,
  pewun:['Kelü, chod...','Rojo, amarillo...','Red, yellow...','Tiene los dedos de colores. «Ahora que todo florece, tiño con lo que encuentro.»','Her fingers are all colours. "Now that everything flowers, I dye with whatever I find."'],
  walung:['Kelü, chod...','Rojo, amarillo...','Red, yellow...','«Pongo la lana a secar al sol. Así el color agarra.»','"I put the wool out to dry in the sun. That is how the colour takes."'],
  rimu:['Kelü, chod...','Rojo, amarillo...','Red, yellow...','«Las hojas del otoño dan los mejores colores. Mi madre teje con ellos.»','"The autumn leaves give the best colours. My mother weaves with them."']},
 ky_weaver:{who:'Ngürekafe',open:F=>!F.ky_q_wool,
  pewun:['Ngürekalen.','Estoy tejiendo.','I am weaving.','«Un makuñ liviano, para la primavera.»','"A light makuñ, for the spring."'],
  walung:['Ngürekalen.','Estoy tejiendo.','I am weaving.','«Al sol los colores se ven mejor. Mira este rojo.»','"In the sun the colours show better. Look at this red."'],
  rimu:['Ngürekalen.','Estoy tejiendo.','I am weaving.','«Para el invierno que viene: un makuñ grueso para cada niño.»','"For the winter to come: a thick makuñ for every child."']},
 ky_sick:{who:'Pichi che',open:F=>!F.ky_q_foye,
  pewun:['Kümelkalen!','¡Estoy bien!','I am well!','El niño que tenía fiebre salta en el makuñ. «¡Ya me dejan salir!»','The child who had the fever bounces on the makuñ. "They let me go out now!"'],
  walung:['Kümelkalen!','¡Estoy bien!','I am well!','«Hoy fui al río. No me resfrié.»','"Today I went to the river. I did not catch cold."'],
  rimu:['Kümelkalen!','¡Estoy bien!','I am well!','«Al monte no voy solo. Nunca más.»','"I do not go to the forest alone. Never again."']},
 ky_fam1:{who:'Domo',
  pewun:['Mari mari.','Hola.','Hello.','Teje junto a la puerta abierta; entra olor a pasto mojado.','She weaves by the open door; the smell of wet grass comes in.'],
  walung:['Mari mari.','Hola.','Hello.','Teje afuera, a la sombra del maqui.','She weaves outside, in the shade of the maqui.'],
  rimu:['Mari mari.','Hola.','Hello.','Teje junto al fuego mientras los niños pelan piñones.','She weaves by the fire while the children peel piñones.']},
 ky_fam2:{who:'Pichi che',
  pewun:['Umawtulen...','Estoy durmiendo...','I am sleeping...','Se hace el dormido, pero te mira por debajo del makuñ.','He pretends to sleep, but watches you from under the makuñ.'],
  walung:['Umawtulen...','Estoy durmiendo...','I am sleeping...','Duerme la siesta con el calor.','He takes a nap in the heat.'],
  rimu:['Umawtulen...','Estoy durmiendo...','I am sleeping...','Se quedó dormido con un piñón en la mano.','He fell asleep with a piñón in his hand.']},
 ky_trw:{who:'Domo',
  pewun:['Mari mari.','Hola.','Hello.','«Mi marido fue al trafkintu. Volverá con semillas.»','"My husband went to the trafkintu. He will come back with seed."'],
  walung:['Mari mari.','Hola.','Hello.','«Mi marido anda en la cordillera. Volverá con sal y con historias.»','"My husband is up in the mountains. He will come back with salt and with stories."'],
  rimu:['Mari mari.','Hola.','Hello.','«Volvió con ngülliw de la cordillera. Este año hay para todos.»','"He came back with ngülliw from the mountains. This year there is enough for everyone."']},
 ky_pal3:{who:'Palife',
  pewun:['Tañi wiño!','¡Mi wiño!','My wiño!','Endereza un wiño nuevo al calor del fuego. «Madera cortada en invierno: no se tuerce.»','He straightens a new wiño over the fire. "Wood cut in winter: it does not warp."'],
  walung:['Tañi wiño!','¡Mi wiño!','My wiño!','Lija su wiño a la sombra, silbando.','He smooths his wiño in the shade, whistling.'],
  rimu:['Tañi wiño!','¡Mi wiño!','My wiño!','«Este es para el palín grande del otoño.»','"This one is for the great palín of autumn."']},
 ky_oldw:{who:'Papay',
  pewun:['Tañi füta epewkey.','Mi marido suele contar epew.','My husband usually tells epew.','«En primavera, menos: anda en la huerta.» Se ríe.','"In spring, less: he is out in the garden." She laughs.'],
  walung:['Tañi füta epewkey.','Mi marido suele contar epew.','My husband usually tells epew.','«En verano, de noche, afuera, mirando las estrellas.»','"In summer, at night, outside, looking at the stars."'],
  rimu:['Tañi füta epewkey.','Mi marido suele contar epew.','My husband usually tells epew.','«En otoño, todas las noches. Y yo siempre lo escucho.»','"In autumn, every night. And I always listen."']},
 kq_hunt:{who:'Kona',open:F=>!F.kq_hunt_done,
  pewun:['Ngürü lefkey.','El zorro suele correr.','The fox usually runs.','«Con el barro, las huellas se leen solas.»','"In the mud, the tracks read themselves."'],
  walung:['Ngürü lefkey.','El zorro suele correr.','The fox usually runs.','«En el polvo del verano también quedan huellas, si sabes mirar.»','"In the summer dust there are tracks too, if you know how to look."'],
  rimu:['Ngürü lefkey.','El zorro suele correr.','The fox usually runs.','«En otoño el zorro baja a los piñones. Y yo detrás.»','"In autumn the fox comes down to the piñones. And I go after him."']},
 kq_peni:{who:'Peñi',open:F=>!F.kq_salt_done,
  pewun:['Küme rüpü!','¡Buen camino!','A good road!','El derrumbe ya no está. El hombre de la sal pasa con su saco lleno. «Esta vez llego.»','The rockfall is gone. The salt man goes by with his sack full. "This time I will get there."'],
  walung:['Küme rüpü!','¡Buen camino!','A good road!','«Ahora paso la sal sin nieve. Y con la pierna buena.»','"Now I carry the salt with no snow. And with a good leg."'],
  rimu:['Küme rüpü!','¡Buen camino!','A good road!','«Bajo con sal y subo con ngülliw. Así es el año.»','"I go down with salt and come up with ngülliw. That is how the year goes."']},
 kq_wlonko:{who:'Lonko',
  pewun:['Pewün küpay.','Llegó la primavera.','Spring has come.','«Los fogones no se volvieron a apagar. La gente de abajo sube a vernos.»','"The hearths have not gone out again. The people from below come up to see us."'],
  walung:['Küme antü.','Buen día.','A good day.','«Este verano juntamos el trigo con la gente de abajo. Como antes.»','"This summer we gathered the wheat with the people from below. As before."'],
  rimu:['Rimü küpay.','Llegó el otoño.','Autumn has come.','«Ahora los viejos vuelven a contar alrededor del fuego.»','"Now the old ones tell their stories around the fire again."']},
 kq_weaver2:{who:'Ngürekafe',open:F=>!F.kq_makun,
  pewun:['Ngürekalen.','Estoy tejiendo.','I am weaving.','«La lana alcanzó para el makuñ del lonko. Ahora tejo para mi hija.»','"The wool was enough for the lonko\'s makuñ. Now I weave for my daughter."'],
  walung:['Ngürekalen.','Estoy tejiendo.','I am weaving.','Teje afuera; el telar proyecta una sombra a rayas.','She weaves outside; the loom casts a striped shadow.'],
  rimu:['Ngürekalen.','Estoy tejiendo.','I am weaving.','«Para el invierno. Este año nadie en Wente lof pasa frío.»','"For the winter. This year nobody in Wente lof goes cold."']},
 kq_papay2:{who:'Papay',open:F=>!F.kq_papay2_done,
  pewun:['Tañi füta küdawkey.','Mi marido suele trabajar.','My husband usually works.','«Ya me acuerdo de todo. Y en primavera trabaja el día entero.»','"I remember everything now. And in spring he works all day long."'],
  walung:['Tañi füta küdawkey.','Mi marido suele trabajar.','My husband usually works.','«Ahora cosecha. Yo le llevo agua.»','"Now he is harvesting. I take him water."'],
  rimu:['Tañi füta küdawkey.','Mi marido suele trabajar.','My husband usually works.','«Ahora junta leña. Yo lo miro y me acuerdo de todo.»','"Now he gathers firewood. I watch him and remember everything."']},
 kq_cook2:{who:'Papay',heal:1,open:F=>!F.kq_salt_done,
  pewun:['Iyael!','¡Comida!','Food!','«Con sal todo sabe mejor. Y ahora hay hojas tiernas.»','"With salt everything tastes better. And now there are tender leaves."'],
  walung:['Iyael!','¡Comida!','Food!','«Pan de trigo nuevo, con sal. Come.»','"Bread of new wheat, with salt. Eat."'],
  rimu:['Iyael!','¡Comida!','Food!','«Piñones con sal. Come, que oscurece.»','"Piñones with salt. Eat, it is getting dark."']},
 kq_kona2:{who:'Weche',open:F=>!F.kq_hearth_done,bub:{pewun:['Kütral!'],walung:['Fentren antü!'],rimu:['Pukem küpayay.']},
  pewun:['Kütral!','¡El fuego!','The fire!','«Los tres fogones siguen prendidos. Yo cuido que no les falte nada.»','"The three hearths are still burning. I see that they want for nothing."'],
  walung:['Fentren antü!','¡Cuánto sol!','So much sun!','«Con este calor, el fuego se cuida solo. Yo junto leña para el invierno.»','"In this heat the fire looks after itself. I gather firewood for the winter."'],
  rimu:['Pukem küpayay.','Va a venir el invierno.','Winter will come.','«Ahora sí hay leña. Nadie en Wente lof va a pasar frío.»','"Now there is firewood. Nobody in Wente lof will go cold."']},
 kq_wchild:{who:'Pichi che',open:F=>!F.kq_wchild_done,bub:{pewun:['Mawün!','Awkantuken!'],walung:['Leufü!','Awkantuken!'],rimu:['Tapül!','Awkantuken!']},
  pewun:['Mawün mew awkantuken!','¡Suelo jugar en la lluvia!','I usually play in the rain!','«Todos los días. ¿Ves? Ya sé decirlo.»','"Every day. See? I know how to say it now."'],
  walung:['Leufü mew awkantuken!','¡Suelo jugar en el río!','I usually play in the river!','«Todos los días, con este calor.»','"Every day, in this heat."'],
  rimu:['Tapül mew awkantuken!','¡Suelo jugar en las hojas!','I usually play in the leaves!','«Todos los días, hasta que oscurece.»','"Every day, until it gets dark."']},
 kq_wchild2:{who:'Pichi domo',
  pewun:['Wütrelay.','Ya no hace frío.','It is not cold any more.','Se calienta las manos junto al fogón igual, por costumbre, y se ríe.','She warms her hands at the hearth anyway, out of habit, and laughs.'],
  walung:['Fentren antü!','¡Cuánto sol!','So much sun!','Se moja los pies en la acequia.','She dips her feet in the ditch.'],
  rimu:['Rimü küpay.','Llegó el otoño.','Autumn has come.','Junta piñones caídos en la falda.','She gathers fallen piñones in her skirt.']},
 kq_wdog:{who:'Trewa',
  pewun:['Wau!','¡Guau!','Woof!','El perro ya no duerme junto al fogón frío: duerme al sol.','The dog no longer sleeps by the cold hearth: he sleeps in the sun.'],
  walung:['Wau!','¡Guau!','Woof!','El perro duerme a la sombra, gordo y contento.','The dog sleeps in the shade, fat and content.'],
  rimu:['Wau!','¡Guau!','Woof!','El perro duerme junto al fogón encendido, como debe ser.','The dog sleeps by the lit hearth, as it should be.']},
 kq_wfam1:{who:'Pichi domo',
  pewun:['Tañi ñuke ngürekakey.','Mi madre suele tejer.','My mother usually weaves.','«Y yo suelo mirar», dice, y se ríe. Afuera llueve.','"And I usually watch," she says, and laughs. Outside, it is raining.'],
  walung:['Tañi ñuke ngürekakey.','Mi madre suele tejer.','My mother usually weaves.','«Y yo suelo mirar», dice, y se ríe. Afuera hace calor.','"And I usually watch," she says, and laughs. Outside, it is hot.'],
  rimu:['Tañi ñuke ngürekakey.','Mi madre suele tejer.','My mother usually weaves.','«Y yo suelo mirar», dice, y se ríe. Afuera caen las hojas.','"And I usually watch," she says, and laughs. Outside, the leaves are falling.']},
 kq_wfam2:{who:'Domo',
  pewun:['Tañi füta dungukey.','Mi marido suele hablar.','My husband usually talks.','«Desde que volvió el fuego, habla otra vez. Demasiado.» Se ríe.','"Since the fire came back, he talks again. Too much." She laughs.'],
  walung:['Tañi füta dungukey.','Mi marido suele hablar.','My husband usually talks.','«Ahora habla de la cosecha. Todo el día.»','"Now he talks about the harvest. All day."'],
  rimu:['Tañi füta dungukey.','Mi marido suele hablar.','My husband usually talks.','«Ahora cuenta historias. Todas las noches.»','"Now he tells stories. Every night."']},
 kq_wfam3:{who:'Chachay',
  pewun:['Kütral wiñotuy.','El fuego volvió.','The fire came back.','El viejo ya no se tapa hasta la nariz. Mira las brasas vivas y sonríe.','The old man no longer pulls the blanket to his nose. He looks at the live coals and smiles.'],
  walung:['Küme antü.','Buen día.','A good day.','Toma mate afuera, al sol.','He drinks mate outside, in the sun.'],
  rimu:['Rimü küpay.','Llegó el otoño.','Autumn has come.','«Antes, en este lof, el fuego nunca se apagaba. Y ahora tampoco.»','"In the old days the fire never went out in this lof. And now it does not either."']}};

/* Liwen's lof's child: his -ayu game no longer needs snow */
function kyChildSeason(){const opts=kyShuf(['awkantuayu','awkantumu','awkantunge']).map(o=>({m:o,v:o}));
  say([L('Pichi che','Awkantu...?','¿Jugamos...?','Shall we play...?'),N('El niño te mira con una pelota de lana en la mano. ¿Cómo le dices «juguemos, tú y yo»?','The child looks at you, a ball of wool in his hand. How do you say "let\'s play, you and I"?')],()=>
    choose({m:'awkantu___',es:'Juguemos, tú y yo:',en:'Let\'s play, you and I:'},opts,v=>{if(v===null)return;
      if(v!=='awkantuayu'){sfx('bad');return say([N(v==='awkantumu'?'-mu les habla a otros dos. El niño mira a su alrededor buscando a quién le hablas.':'-nge es una orden a otro. El niño se cruza de brazos: «¿Y tú no juegas?»',v==='awkantumu'?'-mu speaks to two others. The child looks around for whoever you are talking to.':'-nge is an order to someone else. The child crosses his arms: "And you don\'t play?"')],kyChildSeason)}
      S.flags.ky_q_child=1;S.gold+=20;persist();sfx('lvl');
      say([L(S.name,'Awkantuayu!','¡Juguemos, tú y yo!','Let\'s play, you and I!'),praise(),N('El niño te tira la pelota y sale corriendo. Te ganaste 20 de plata por jugar con él.','The child throws you the ball and runs off. You earn 20 silver for playing with him.')])},true))}

/* the hook: on every map load, the villagers of the Pukem lofs speak for the season */
{const _lm=loadMap;loadMap=function(){const r=_lm.apply(this,arguments);const s=kySeason();
  if(s&&typeof ents!=='undefined')for(const e of ents){const d=KYLOF[e.id];if(!d||!d[s]||e._kyl===s)continue;e._kyl=s;
    if(d.bub&&d.bub[s])e.bub=d.bub[s].slice();
    const orig=e._kylOrig||e.talk;e._kylOrig=orig;
    e.talk=()=>{const F=S.flags,ss=kySeason(),x=d[ss];if(!x)return orig();
      if(e.id==='ky_child'&&!F.ky_q_child)return kyChildSeason();
      if(d.open&&d.open(F))return orig();
      const lines=[L(d.who,x[0],x[1],x[2]),N(x[3],x[4])];if(d.heal)lines.push(KYHEAL());
      if(d.intro){const k='kyl_'+e.id+'_'+ss;if(F[k])return orig();F[k]=1;persist();return say(lines,()=>orig())}
      say(lines)}}
  return r}}

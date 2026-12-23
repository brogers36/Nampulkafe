/* ============================================================
   ÑAMPULKAFE · THE SCHOOL, IN THE PAST: the first half of Kimlayay ("they will not know"). (Dec 22, Brandon: "yes, build it")
   A boarding school in the years when children were punished for their language. What was done to them is told in a few words and is
   never shown. Llankiray cooks there: nobody in the building knows that two of the pupils, Likan and Lemu, are hers. One night she
   swore over them: «Kimlayay tañi pu püñeñ», if they do not know it, nobody will take it out of them by force. Since then the children
   wake up every morning with one thing less, and the copybook where Likan writes it all down goes blank.
   A different kind of story from the other halves: by day you listen, by night you cross the corridor unseen (Adkintufe, the walking
   lantern) to the lesson the children give each other in the attic, and only then go down to where the copybooks are taken.
   Grammar, produced by the player: the causative -l- (kim-, know / kimel-, make known, teach; küpa-, come / küpal-, bring), told apart
   from -la- "not" (küpali / küpalay). -üm- is only mentioned (ñam- / ñamüm-), in the names of the wekufü.
     ki_patio the yard · ki_sala the classroom · ki_coc the kitchen · ki_pas the corridor at night · ki_alt the attic
     ki_d1, ki_d2, ki_den under the school
   Names, story and all new Mapudungun: Claude's drafts, docs/review.md. Art: tools/namfoes/foes.c, tools/nam_kim.py.
   ============================================================ */
const KIO=()=>NM_OATHS.find(O=>O.k==='kim'),kiNight=()=>!!(S&&S.flags&&S.flags.ki_noche&&!S.flags.ki_boss),KIF=f=>!!(S&&S.flags&&S.flags[f]);
Object.defineProperty(REGLV,'nm4',{enumerable:true,configurable:true,get:NWLV.get});SONGSET.nm4={battle:'nmBattle',boss:'nmOathK'};
Object.assign(LOOKS,{kiprofe:{t:'M',h:'#5a3a24',H:'#7a5434',p:'#34343e',P:'#22222a',b:'#e8e4d8',r:'#5a3a24',s:'#e0b088',S:'#b8845c',fixedSkin:1},
  kimadre:{t:'F',c:'#5a6a7a',C:'#3e4a58',r:'#e8e4d8',b:'#e8e4d8',B:'#ffffff'},kilikan:{t:'F',c:'#44546a',C:'#303c50',r:'#c83030',small:1},
  kilemu:{t:'M',p:'#44546a',P:'#303c50',b:'#e8e4d8',r:'#2a1a14',small:1},kinino:{t:'M',p:'#5a5048',P:'#403830',b:'#d8d0c0',r:'#2a1a14',small:1},kinina:{t:'F',c:'#5a5048',C:'#403830',r:'#d8d0c0',small:1}});
Object.assign(KYROWS,{ki_patio:[
 'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
 'T,,,T,,,,,,,,,,,,,,,,,,,,,T,,T',
 'T,,,,,,,,,,hhhhh,,,,,hhh,,,,,T',
 'T,,,,,,,,,,hhhhh,,,,,hhh,,,,,T',
 'T,,T,,,,.............,.,,,,,,T',
 'T,,,,,,.................,,,,,T',
 'T,,,,,,.................,,T,,T',
 'T,,,,,,.................,,,,,T',
 'T,,,,,,.................,,,,,T',
 'T,T,,,,,,..............,,,,,,T',
 'T,,,,,,,,,,,,...,,,,,,,,,,,,,T',
 'T,,,,,,,,,,,,...,,,,,,,,,T,,,T',
 'TTTTTTTTTTTTT...TTTTTTTTTTTTTT'],
 ki_sala:['%%%%%%%%%%%%%%%%','%%%%%%%%%%%%%%%%','%______________%','%______________%','%_______________','%______________%','%______________%','%______________%','%______________%','%%%%%%%__%%%%%%%','%%%%%%%__%%%%%%%'],
 ki_coc:['%%%%%%%%%%%%%%','%%%%%%%%%%%%%%','%____________%','%____________%','%____________%','%____________%','%____________%','%%%%%%__%%%%%%','%%%%%%__%%%%%%'],
 ki_pas:[
 '%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%',
 '%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%',
 '%__%%%%__%%%%%__%%%%%%__%%%%%__%%__%',
 '%__%%%%__%%%%%__%%%%%%__%%%%%__%%S_%',
 '%__________________________________%',
 '%__________________________________%',
 '%%%%__%%%%%__%%%%%%%__%%%%%%__%%%__%',
 '%%%%__%%%%%__%%%%%%%__%%%%%%__%%%__%',
 '%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%__%',
 '%__%%%%__%%%%%%__%%%%%%__%%%%%%__%__%',
 '%__%%%%__%%%%%%__%%%%%%__%%%%%%__%__%',
 '%__________________________________%',
 '___________________________________%',
 '%%%%%__%%%%%%__%%%%%%__%%%%%%%__%%%%',
 '%%%%%__%%%%%%__%%%%%%__%%%%%%%__%%%%',
 '%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%'],
 ki_alt:['%%%%%%%%%%%%%%%%','%%%%%%%%%%%%%%%%','%%%%________%%%%','%%____________%%','%______________%','%______________%','%_____________S%','%%%%%%%__%%%%%%%','%%%%%%%__%%%%%%%'],
 ki_d1:NMC_SPEC.ki_d1.rows.map(r=>r.replace(/./g,'%')),ki_d2:NMC_SPEC.ki_d2.rows.map(r=>r.replace(/./g,'%')),
 ki_den:['%%%%%%%%%%%%%%%%%%','%%%%%%%%%%%%%%%%%%','%%%✱__________✱%%%','%%______________%%','%%✱____________✱%%','%%______________%%','%%______________%%','%%%✱__________✱%%%','%%%%%%%____%%%%%%%','%%%%%%%____%%%%%%%','%%%%%%%_F__%%%%%%%','%%%%%%%_S_%%%%%%%%','%%%%%%%%%%%%%%%%%%']});
KYROWS.ki_pas=KYROWS.ki_pas.map(r=>(r+'%'.repeat(36)).slice(0,36));
const kiKc=(skin,x,y)=>({skin,smoke:0,warps:{},wcol:{},arch:{},boards:[],bOf:{},echo:[],vents:[],jars:0,alias:{},entry:[x,y],up:[x,y],den:1});
const kiTh=(o,x,y,es,en,id)=>({id:id||'ki_o'+x+'_'+y,kind:'npc',obj:'nm:'+o,x,y,fixed:1,talk:()=>say([N(es,en)])});
const kiPg=(i,x,y)=>({id:'ki_pg'+i,kind:'npc',obj:'nm:page',x,y,fixed:1,when:()=>!KIF('ki_p'+i),talk:()=>kiPage(i)});
KCA_ROCK.esc=['desk'];KCA_ROCK.chi=['chi0','chi1','chi2'];KDG_CAVE.chi='chi';KDG_CAVE.esc='chi';KC_SKIN.esc=KC_SKIN.chi={rock:KC_SKIN.term.rock,det(c,X,Y,v){c.save();c.translate(X+8,Y+9);c.rotate(v);R(c,-3,-2,6,4,'#e8e0c8');R(c,-2,-1,4,.7,'#5a6ab0');R(c,-2,.6,3,.7,'#5a6ab0');c.restore()}};
for(const s of ['c','o'])Object.defineProperty(KDGI,'chest_chi_'+s,{get(){return KDGI['chest_main_'+s]}});

/* ---------- the maps ---------- */
const KIDESK=['Un banco para dos. En la madera alguien raspó una rayita por cada día. Son muchas.','A bench for two. Someone has scratched a little line in the wood for each day. There are many.'];
kyMap('ki_patio',{region:'nm4',floor:',',bg:'field',pal:'nagche',trees:'koyam',nmtown:1,song:'nmKim',seed:33,name:'Chillkatuwe ruka',g:{es:'La escuela, hace mucho tiempo',en:'The school, long ago'},
  edges:{down:{to:'nw_k',x:29,y:53}},doors:{'13,3':{to:'ki_sala',x:7,y:8},'22,3':{to:'ki_coc',x:6,y:6}},
  bld:{'11,2':{mural:'s3',door:2},'21,2':{mural:'h3',door:1}},
  ents:[{id:'ki_bell',kind:'npc',obj:'nm:bellpost',x:8,y:5,fixed:1,talk:()=>say([N('El poste de una campana, sin campana. «Se fue sola, una noche», te dirán. «Hacia la nieve.» Tú sabes dónde terminó.','The post of a bell, with no bell. "It left by itself one night," they will tell you. "Toward the snow." You know where it ended up.')])},
    {id:'ki_wood',kind:'npc',obj:'nm:ka_wood',x:26,y:4,fixed:1,talk:()=>kiWood()},
    {id:'ki_lik',kind:'npc',look:'kilikan',fem:1,x:18,y:7,dir:'down',fixed:1,when:()=>!kiNight()&&!nmHas('kim',1)&&!KIF('ki_boss'),talk:()=>kiLikDay(),bub:['...']},
    {id:'ki_lem',kind:'npc',look:'kilemu',x:15,y:7,dir:'down',fixed:1,when:()=>!kiNight()&&!KIF('ki_boss'),talk:()=>say([N('El niño más chico de la fila mueve los labios sin voz. Cuenta algo, o se lo cuenta a sí mismo. Llega a la mitad, frunce el ceño y vuelve a empezar.','The smallest boy in the line moves his lips without a voice. He is telling something, or telling it to himself. He gets halfway, frowns, and starts again.')]),bub:['...']},
    {id:'ki_n1',kind:'npc',look:'kinino',x:12,y:7,dir:'down',fixed:1,when:()=>!kiNight()&&!KIF('ki_boss'),talk:()=>kiAntu(),bub:['...']},
    {id:'ki_n2',kind:'npc',look:'kinina',fem:1,x:9,y:7,dir:'down',fixed:1,when:()=>!kiNight()&&!KIF('ki_boss'),talk:()=>say([N('«Buenos días, señor», dice la niña de memoria, mirando el suelo. Después levanta los ojos y ve a Kallfütrewa. Se le olvida mirar el suelo.','"Good morning, sir," the girl recites, looking at the ground. Then she raises her eyes and sees Kallfütrewa. She forgets to look at the ground.')]),bub:['...']},
    {id:'ki_g1',kind:'npc',look:'kilikan',fem:1,x:12,y:7,path:[[12,7],[20,7],[20,9],[12,9]],pause:8,spd:9,when:()=>nmHas('kim',1),talk:()=>say([L('Likan','Kimün! Petu kimün!','¡Sé! ¡Todavía sé!','I know! I still know!'),N('Corre, y grita, en el patio donde no se podía hablar.','She runs, and shouts, in the yard where you could not speak.')]),bub:['Kimün!','Petu kimün!']},
    {id:'ki_g2',kind:'npc',look:'kilemu',x:20,y:9,path:[[20,9],[12,9],[12,7],[20,7]],pause:8,spd:9,when:()=>nmHas('kim',1),talk:()=>say([N('Lemu te cuenta el epew del zorro, entero, sin respirar. El final es el mejor que has oído. Mañana, dice, tendrá otro.','Lemu tells you the epew of the fox, all of it, without taking a breath. It is the best ending you have ever heard. Tomorrow, he says, it will have another one.')]),bub:['Epewaiñ!']},
    {id:'ki_chaw',kind:'npc',look:'walker',x:11,y:9,dir:'right',fixed:1,when:()=>!kiNight(),talk:()=>kiChaw(),bub:['Tañi fotüm...']},
    kiPg(0,3,8)]});
const KIR={region:'nm4',floor:'_',bg:'cave',pal:'rukain',interior:1,song:'nmKim'};
kyMap('ki_sala',Object.assign({},KIR,{name:'Chillkatuwe',g:{es:'La sala de clases',en:'The classroom'},kc:kiKc('esc',7,8),edges:{down:{to:'ki_patio',x:13,y:4},right:{to:'ki_pas',x:1,y:12}},
  ents:[kiTh('board',7,2,'En la pizarra dice cien veces lo mismo, con la misma letra: «No hablaré la lengua». La tiza está gastada hasta la uña.','The blackboard says the same thing a hundred times, in the same hand: "I will not speak the language". The chalk is worn down to the fingernail.'),
    kiTh('stove',1,2,'Una estufa. La leña la traen los niños.','A stove. The children bring the wood.'),kiTh('coats',13,2,'Los uniformes cuelgan de tres clavos. Los ponchos de verdad están bajo llave.','The uniforms hang from three nails. The real ponchos are under lock and key.'),
    kiTh('tdesk',11,3,'El escritorio del profesor. Un globo terráqueo que gira, y una regla.','The teacher\'s desk. A globe that turns, and a ruler.'),
    ...[[3,5],[6,5],[9,5],[12,5],[3,7],[11,7]].map(([x,y])=>kiTh('desk',x,y,KIDESK[0],KIDESK[1])),
    {id:'ki_prof',kind:'npc',look:'kiprofe',x:9,y:3,dir:'down',fixed:1,when:()=>!kiNight(),talk:()=>kiProf(),bub:['Silencio...','...']},
    {id:'ki_door',kind:'npc',obj:'nm:chidoor',x:15,y:4,fixed:1,when:()=>!KIF('ki_noche'),talk:()=>say([N('La puerta del pasillo, con llave. Del otro lado duermen los niños.','The corridor door, locked. The children sleep on the other side.')])},kiPg(1,1,8)]}));
kyMap('ki_coc',Object.assign({},KIR,{name:'Iyaelwe ruka',g:{es:'La cocina',en:'The kitchen'},kc:kiKc('esc',6,6),edges:{down:{to:'ki_patio',x:22,y:4}},
  ents:[kiTh('stove',3,2,'La estufa grande. Es el único lugar tibio de toda la escuela.','The big stove. It is the only warm place in the whole school.'),kiTh('shelf',10,2,'Pan, contado. Alguien ha dejado dos aparte, detrás de los otros.','Bread, counted. Someone has put two aside, behind the others.'),
    {id:'ki_llan',kind:'npc',look:'kimadre',fem:1,x:6,y:3,dir:'down',fixed:1,talk:()=>kiLlan(),bub:['...']},
    {id:'ki_c3',kind:'npc',look:'kinina',fem:1,x:4,y:4,dir:'right',fixed:1,when:()=>nmHas('kim',1),talk:()=>say([L('','Foye, triwe, küla, koywe...','Canelo, laurel, quila, coigüe...','Canelo, laurel, quila, coigüe...'),N('Ahora los dedos no le alcanzan, y le pide prestados los suyos al de al lado.','Now her fingers are not enough, and she borrows the ones of the boy next to her.')]),bub:['Foye, triwe...']},{id:'ki_c4',kind:'npc',look:'kinino',x:8,y:4,dir:'left',fixed:1,when:()=>nmHas('kim',1),talk:()=>kiAntu(),bub:['Kimün!']},
    {id:'ki_c1',kind:'npc',look:'kilikan',fem:1,x:4,y:4,dir:'right',fixed:1,when:()=>KIF('ki_boss')&&!nmHas('kim',1),talk:()=>say([N('«Está todo», dice Likan, y te muestra el cuaderno. «Está todo de vuelta.» Mira a su madre y espera.','"It is all there," says Likan, and shows you the copybook. "It is all back." She looks at her mother and waits.')])},
    {id:'ki_c2',kind:'npc',look:'kilemu',x:8,y:4,dir:'left',fixed:1,when:()=>KIF('ki_boss')&&!nmHas('kim',1),talk:()=>say([N('Lemu está comiendo pan con las dos manos. No sabe todavía cómo mirar a su madre delante de la gente.','Lemu is eating bread with both hands. He does not know yet how to look at his mother in front of people.')])}]}));
kyMap('ki_pas',Object.assign({},KIR,{song:'nmKimN',name:'Pun mew',g:{es:'El pasillo, de noche',en:'The corridor, at night'},kc:kiKc('esc',1,12),stealth:1,edges:{left:{to:'ki_sala',x:14,y:4}},stairs:{to:'ki_alt',x:7,y:6},
  ents:[{id:'ki_l1',kind:'npc',lam:1,x:16,y:12,path:[[10,12],[10,11],[29,11],[29,12]],pause:26,spd:17,talk:()=>kiCaught()},
    {id:'ki_l2',kind:'npc',lam:1,x:30,y:5,path:[[30,5],[30,4],[6,4],[6,5]],pause:26,spd:16,talk:()=>kiCaught()},
    {id:'ki_l3',kind:'npc',lam:1,x:34,y:6,path:[[34,5],[34,11]],pause:70,spd:18,talk:()=>kiCaught()},
    kiTh('coats',23,9,'Ponchos chicos, colgados. Detrás cabe una persona, si no respira.','Small ponchos, hanging. A person fits behind them, if they do not breathe.'),kiPg(2,1,2),kiPg(3,31,14)]}));
kyMap('ki_alt',Object.assign({},KIR,{song:'nmKimN',name:'Pun kimeltun',g:{es:'El entretecho: la clase de la noche',en:'The attic: the night lesson'},kc:kiKc('esc',7,6),edges:{down:{to:'ki_pas',x:34,y:4}},stairs:{to:'ki_d1',x:1,y:5,req:'ki_alt',reqMsg:[N('Un hueco entre dos tablas de la pared. Sube un olor a tinta. «Todavía no», dice Likan. «Primero la clase.»','A gap between two boards in the wall. A smell of ink comes up. "Not yet," says Likan. "First, the lesson."')]},
  ents:[{id:'ki_a1',kind:'npc',look:'kilikan',fem:1,x:7,y:3,dir:'down',fixed:1,when:()=>!KIF('ki_boss'),talk:()=>kiLikNight(),bub:['Shhh...']},
    {id:'ki_a2',kind:'npc',look:'kilemu',x:5,y:4,dir:'right',fixed:1,when:()=>!KIF('ki_boss'),talk:()=>say([L('Lemu','Kiñe ngürü...','Un zorro...','A fox...'),N('«...y el zorro llegó al río, y el zorro...» Se queda mirando el hueco donde estaba el final. «Ayer lo sabía.»','"...and the fox came to the river, and the fox..." He looks at the hole where the ending used to be. "Yesterday I knew it."')]),bub:['Kiñe ngürü...']},
    {id:'ki_a3',kind:'npc',look:'kinino',x:10,y:4,dir:'left',fixed:1,when:()=>!KIF('ki_boss'),talk:()=>kiAntu(),bub:['...']},
    {id:'ki_a4',kind:'npc',look:'kinina',fem:1,x:9,y:3,dir:'down',fixed:1,when:()=>!KIF('ki_boss'),talk:()=>say([L('','Foye, triwe...','Canelo, laurel...','Canelo, laurel...'),N('La niña cuenta plantas con los dedos. Antes le faltaban dedos. Ahora le sobran.','The girl counts plants on her fingers. She used to run out of fingers. Now there are fingers left over.')]),bub:['Foye, triwe...']},
    kiPg(4,2,3)]}));
const KID={region:'nm4',floor:'_',bg:'cave',pal:'rukain',dungeon:1,song:'nmKimD'};
kyMap('ki_d1',Object.assign({},KID,{name:'Chillka ñi eltun',g:{es:'Debajo de la escuela: las hojas',en:'Under the school: the pages'},edges:{left:{to:'ki_alt',x:13,y:6}},stairs:{to:'ki_d2',x:1,y:6},
  konew:{k1:{q:L('','Tañi ñuke kofke küpa___.','Una pizarra con letra de niño: «Mi mamá ___ pan». Trajo. ¿Qué falta?','A slate in a child\'s writing: "My mum ___ bread". Brought. What is missing?'),
    opts:[{m:'-li',es:'küpali: trajo',en:'küpali: she brought',ok:1},{m:'-lay',es:'küpalay: no vino',en:'küpalay: she did not come'},{m:'-y',es:'küpay: vino',en:'küpay: she came'}]}},
  ents:[{kind:'enemy',x:3,y:3,party:['n5dew','n5ink']},{kind:'enemy',x:3,y:4,party:['n5dew','n5dew']},{kind:'enemy',x:3,y:5,party:['n5ink','n1chi']},{kind:'enemy',x:3,y:6,party:['n5ink']},
    {id:'ki_m1',kind:'enemy',x:4,y:6,party:['n5gom'],fixed:1,mini:1,song:'nmMini',flag:'ki_m1',pre:[N('Una goma de borrar del tamaño de un buey. Frota una hoja, despacio, con cuidado, hasta que queda blanca. Le sopla las migas. Toma otra.','An eraser the size of an ox. It rubs a page, slowly, carefully, until it is white. It blows off the crumbs. It takes another.'),
      L('Ñamümfe','Iñche ñamümken.','Yo hago que las cosas se pierdan.','I make things get lost.')]}]}));
kyMap('ki_d2',Object.assign({},KID,{name:'Chillka ñi eltun',g:{es:'Debajo de la escuela: la tinta',en:'Under the school: the ink'},edges:{left:{to:'ki_d1',x:1,y:1}},stairs:{to:'ki_den',x:8,y:10},
  konew:{k2:{q:L('','Wekufü nemül ñam___i.','«El wekufü hizo que las palabras se perdieran.» ¿Qué falta?','"The wekufü made the words get lost." What is missing?'),
    opts:[{m:'-üm-',es:'ñamümi: hizo que se perdieran',en:'ñamümi: made them get lost',ok:1},{m:'-la-',es:'ñamlay: no se perdieron',en:'ñamlay: they did not get lost'},{m:'-ke-',es:'ñamkey: suelen perderse',en:'ñamkey: they usually get lost'}]}},
  ents:[{kind:'enemy',x:3,y:3,party:['n5ink','n5dew']},{kind:'enemy',x:3,y:4,party:['n5ink','n5ink']},{kind:'enemy',x:3,y:5,party:['n5dew','n5dew','n5ink']},{kind:'enemy',x:3,y:6,party:['n1chi','n5dew']},
    {id:'ki_m2',kind:'enemy',x:4,y:6,party:['n5reg'],fixed:1,mini:1,song:'nmMini',flag:'ki_m2',pre:[N('Una regla larga se despliega en el pasillo, tramo por tramo, como un ciempiés. Te mide de los pies a la cabeza y no le gusta el resultado.','A long ruler unfolds in the passage, piece by piece, like a centipede. It measures you from head to foot and does not like the result.'),
      L('Norümfe','Norümaeyu.','Te voy a enderezar.','I am going to straighten you out.')]}]}));
for(const id of ['ki_d1','ki_d2'])kcBuild(id,NMC_SPEC[id]);
kyMap('ki_den',Object.assign({},KID,{name:'Chillka ñi eltun',g:{es:'Donde guardan lo que ya no se sabe',en:'Where they keep what is no longer known'},stairs:{to:'ki_d2',x:MAPS.ki_d2.kc.up[0],y:MAPS.ki_d2.kc.up[1]},kc:kiKc('chi',8,10),
  ents:[{id:'ki_bossE',kind:'enemy',x:8,y:4,party:['n5sab'],fixed:1,boss:1,flag:'ki_boss',
    pre:[N('Una sala de clases sin ventanas. En los estantes, hasta el techo, están los cuadernos de todos los niños de todos los años. Alguien pasa lista, y nadie responde.','A classroom with no windows. On the shelves, up to the ceiling, are the copybooks of all the children of all the years. Someone is calling the register, and nobody answers.'),
      N('Tiene un globo terráqueo por cabeza, con dos orejas de burro. Está vestido de pizarras. En cada una había algo escrito, y en cada una se nota dónde.','It has a globe for a head, with two donkey\'s ears. It is dressed in slates. There was something written on each one, and on each one you can see where.'),
      N('Deja de pasar lista. Te mira, y lo dice con la voz de Llankiray.','It stops calling the register. It looks at you, and says it in Llankiray\'s voice.'),L('Kimlayay','Kimlayay.','No sabrán.','They will not know.')],
    post:()=>kiWon()}]}));

/* ---------- the way in, from the open map ---------- */
MAPS.nw_k.enter['29,52']={to:'ki_patio',x:14,y:11,dir:'up',m:'Chillkatuwe ruka'};
{const i=NW_HALF.findIndex(H=>H.k==='kim'&&H.h===1);NW_HALF[i].built=1;
 const _nn=nwNear;nwNear=function(){const F=S.flags;if(CUR==='nw_k'&&!F['nw_h'+i]&&Math.max(Math.abs(P.x-29),Math.abs(P.y-52))<=5){F['nw_h'+i]=1;persist();return say([DOGN('Kallfütrewa se agacha. Hay una casa larga, con muchas ventanas iguales, y adentro muchos niños. No se oye ni uno.','Kallfütrewa crouches. There is a long house with many windows, all the same, and many children inside. You cannot hear a single one.'),
   L('',nmHalfLine(KIO(),1),'«No sabrán mis hijos.» La primera mitad está ahí adentro.','"My children will not know." The first half is in there.')])}return _nn.apply(this,arguments)}}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(M&&M.region==='nm4'){ents=ents.filter(e=>!e.when||e.when());KIL=null;KIS=0;if(id==='ki_patio'&&S.flags&&!S.flags.ki_in){S.flags.ki_in=1;setTimeout(kiArrive,600)}
    if(id==='ki_pas'&&!S.flags.ki_pas){S.flags.ki_pas=1;setTimeout(kiPasIn,500)}}return r}}
function kiArrive(){if(active)return setTimeout(kiArrive,400);persist();say([N('Un patio de tierra barrida. Los niños están en fila, del más chico al más grande, y nadie dice nada. No es un juego.','A yard of swept earth. The children stand in line, from the smallest to the biggest, and nobody says anything. It is not a game.'),
  KUKU('Faw pu pichikeche ñüküfküley.','Aquí los niños están callados.','Here the children are silent.'),
  N('«Son los años de los castigos», canta tu kuku, muy bajito. «Lo que hables aquí, háblalo cerca del oído. Busca a la que cocina.»','"These are the years of the punishments," your kuku sings, very softly. "Whatever you say here, say it close to the ear. Look for the woman who cooks."')])}

/* ---------- the light of the lanterns ---------- */
let KIL=null,KIS=0;
function kiSee(ax,ay,bx,by){let n=Math.max(Math.abs(bx-ax),Math.abs(by-ay));for(let i=1;i<n;i++){const x=Math.round(ax+(bx-ax)*i/n),y=Math.round(ay+(by-ay)*i/n);if(!grid[y]||!WALK.has(grid[y][x]))return false}return true}
function kiLit(){const s=new Map();for(const e of ents)if(e.lam){const [dx,dy]=DV[e.dir||'left'];s.set(e.x+','+e.y,1);for(let k=1;k<=6;k++){const w=k<2?0:k<5?1:2;for(let q=-w;q<=w;q++){const x=e.x+dx*k-dy*q,y=e.y+dy*k+dx*q;if(!grid[y]||!WALK.has(grid[y][x])||!kiSee(e.x,e.y,x,y))continue;s.set(x+','+y,Math.max(s.get(x+','+y)||0,1-(k-1)*.12))}}}return s}
{const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);if(!(M&&M.stealth))return r;KIL=kiLit();if(active||mode!=='map'||grace>0){KIS=0;return r}
  if(KIL.has(P.x+','+P.y)||ents.some(e=>e.lam&&Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<=1)){if(++KIS===1)sfx('bad');if(KIS>16)kiCaught()}else KIS=0;return r}}
function kiCaught(){if(active)return;KIS=0;sfx('enc');const far=P.y<8||P.x>=33&&P.y<9,to=far?[32,9]:[1,12],n=S.flags.ki_cau=(S.flags.ki_cau||0)+1;
  say([L('Adkintufe','Iney am?','¿Quién anda ahí?','Who is there?'),n===1?N('La luz te da en la cara. Kallfütrewa te tira de la manga y corren, a ciegas, hasta volver atrás. (Quédate en los huecos de la pared mientras pasa la luz. No ve por la espalda.)','The light hits you in the face. Kallfütrewa pulls you by the sleeve and you run, blindly, until you are back. (Stay in the gaps in the wall while the light goes by. It cannot see behind it.)'):N('La luz te encuentra. Corren de vuelta, sin hacer ruido.','The light finds you. You run back, without a sound.')],
    ()=>{kcJump(to[0],to[1]);grace=50;for(const e of ents)if(e.lam&&Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<8){e.x=e.fx=e.path[0][0];e.y=e.fy=e.path[0][1]}})}
/* the lantern itself, drawn from its walking frames; and the night */
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr){if(look!=='kilam')return _dc.apply(this,arguments);const f=nmwFrame('n5lam',dir||'down',DCMV?Math.floor(frame/9)%4:0);if(!f)return;ell(c,x+8,y+15,7,2.4,'rgba(0,10,20,.35)');c.drawImage(f,Math.round(x+8-f.width/2),Math.round(y+17-f.height))}}
for(const e of MAPS.ki_pas.ents)if(e.lam)e.look='kilam';
LOOKS.kilam=LOOKS.walker;
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.region==='nm4'&&mode!=='battle'&&!M.dungeon){if(!(kiNight()||M.stealth))return;const st=M.stealth;
    c.save();c.beginPath();c.rect(0,0,LW,LH);c.rect(3,0,Math.round(LW*.268),Math.round(LH*.14));c.rect(Math.round(LW*.822),2,Math.round(LW*.17),Math.round(LH*.072));c.clip('evenodd');c.globalCompositeOperation='multiply';c.fillStyle=st?'#6676b8':CUR==='ki_coc'||CUR==='ki_alt'?'#a08ab0':'#6272b8';c.fillRect(0,0,LW,LH);c.globalCompositeOperation='lighter';
    if(st&&KIL){for(const [k,v] of KIL){const [x,y]=k.split(',').map(Number),X=Math.round(x*T-CAM.x),Y=Math.round(y*T-CAM.y+VY);if(X<-16||Y<-16||X>LW||Y>LH)continue;c.fillStyle='rgba(255,196,96,'+(.34*v+.03*Math.sin(frame/7+x)).toFixed(3)+')';c.fillRect(X,Y,16,16)}
      for(const e of ents)if(e.lam){const X=e.fx*T-CAM.x+8,Y=e.fy*T-CAM.y+VY-6,g=c.createRadialGradient(X,Y,2,X,Y,34);g.addColorStop(0,'rgba(255,214,130,.55)');g.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g;c.fillRect(X-36,Y-36,72,72)}}
    const lamp=(x,y,r,a)=>{const X=x*T-CAM.x+8,Y=y*T-CAM.y+VY+4,g=c.createRadialGradient(X,Y,3,X,Y,r);g.addColorStop(0,'rgba(255,190,100,'+a+')');g.addColorStop(1,'rgba(255,140,50,0)');c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)};
    if(CUR==='ki_coc')lamp(3,2,90,.4);if(CUR==='ki_alt')lamp(7,4,80,.38);if(CUR==='ki_patio')lamp(22,3,60,.4);
    {const X=P.fx*T-CAM.x+8,Y=P.fy*T-CAM.y+VY+8,g=c.createRadialGradient(X,Y,3,X,Y,46);g.addColorStop(0,'rgba(90,150,255,.26)');g.addColorStop(1,'rgba(60,110,255,0)');c.fillStyle=g;c.fillRect(X-46,Y-46,92,92)}
    c.restore();if(KIS>0&&!active){c.save();c.fillStyle='rgba(255,220,120,'+(KIS/40)+')';c.fillRect(0,0,LW,LH);c.restore();txt('!',P.fx*T-CAM.x+8,P.fy*T-CAM.y+VY-14,'#ffe060',14,'center')}return}
  return _et.apply(this,arguments)}}
function kiPasIn(){if(active)return setTimeout(kiPasIn,400);persist();say([N('El pasillo cruje. Lejos, algo camina con dos patas largas y una luz por cuerpo, abriendo puertas, contando camas.','The corridor creaks. Far off, something is walking on two long legs, with a light for a body, opening doors, counting beds.'),
  L('','Adkintufe','El que mira. Busca a los que están despiertos.','The one who watches. It is looking for whoever is awake.'),DOGN('Kallfütrewa baja su llama hasta dejarla del tamaño de una uña. (Que no te toque la luz: escóndete en los huecos de la pared. La escalera al entretecho está arriba, al fondo.)','Kallfütrewa turns his flame down until it is the size of a fingernail. (Do not let the light touch you: hide in the gaps in the wall. The stairs to the attic are at the top, at the far end.)')])}

/* ---------- pages, ink and slates: the engine's puzzles in this place's own things ---------- */
{const chi=()=>M&&M.kc&&M.kc.skin==='chi',im=(c,k,X,Y,w,h)=>{const o=KCAI.o[k];if(!o)return false;c.drawImage(o.im,X,Y,w||16,h||16);return true};
 const W=(ch,f)=>{const t=TILEX[ch],_d=t.draw;t.draw=function(c,X,Y,x,y){if(chi()&&f(c,X,Y,x,y)!==false)return;return _d&&_d.apply(this,arguments)}};
 const inkP=(c,X,Y,x,y)=>{R(c,X,Y,16,16,'#141a3c');const t=Math.floor(frame/16);for(let i=0;i<3;i++){const a=(x*5+y*3+i*6+t)%14;R(c,X+a,Y+3+i*5,3,1,i===1?'rgba(150,170,255,.5)':'rgba(70,86,170,.7)')}if((x*7+y*3)%5===0)ell(c,X+8,Y+8+Math.sin(frame/20+x),3,1.4,'rgba(120,140,230,.35)')};
 W('α',(c,X,Y)=>im(c,'page',X,Y));W('β',(c,X,Y)=>im(c,'pageink',X,Y));W('ω',inkP);
 W('δ',(c,X,Y,x,y)=>{R(c,X,Y,16,16,'rgba(20,24,64,.62)');ell(c,X+5+(x*3)%6,Y+8+(y*5)%4,4,2,'rgba(90,104,190,.4)')});
 W('λ',(c,X,Y,x,y)=>{inkP(c,X,Y,x,y);const b=Math.round(Math.sin(frame/30+x+y));R(c,X,Y+3+b,16,11,'#6a4426');R(c,X,Y+3+b,16,1,'#9a6c40');R(c,X+(x&1?0:1),Y+5+b,15,7,'#22383a');R(c,X+4,Y+8+b,8,1,'rgba(230,230,220,.5)')});
 W('γ',(c,X,Y,x,y)=>{R(c,X,Y,16,16,'#0a0c1e');R(c,X+1,Y+6,14,8,'#4a3020');R(c,X+2,Y+7,12,6,'#1a2a2c')});
 W('π',(c,X,Y)=>{const dr=!!(S&&S.flags['kc:'+CUR+':w']);ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.3)');R(c,X+2,Y+6,12,9,'#3a6a8c');R(c,X+3,Y+6,3,8,'#7ab0cc');if(!dr)R(c,X+3,Y+9,10,5,'#1a2050');R(c,X+4,Y+3,8,3,'#5a90ac');if(dr){R(c,X+11,Y-2,5,5,'#a06a3c');R(c,X+11,Y-2,5,1,'#c8905c')}else{R(c,X+5,Y-1,6,5,'#a06a3c');R(c,X+5,Y-1,6,1,'#c8905c')}});
 W('Δ',(c,X,Y)=>{const o=KCAI.o.chidoor;if(!o)return false;c.drawImage(o.im,X+8-o.w/2,Y+16-o.h,o.w,o.h)});
 const RW=[[/^La última ceniza/,'La última hoja recibe su paso. La tinta corre de una a otra, y por un momento se lee todo junto; después las hojas se ordenan solas contra la pared.','The last page takes its step. The ink runs from one to the next, and for a moment you can read it all together; then the pages stack themselves against the wall.'],
  [/^Cerca se oye correrse/,'Cerca se abre una puerta.','Nearby a door opens.'],[/^Las brasas te rodean/,'La tinta te rodea: no queda una hoja limpia donde pisar. Saltas hacia atrás, y las hojas se secan.','The ink is all around you: there is no clean page left to step on. You jump back, and the pages dry.'],
  [/^Pista: cada baldosa/,'Pista: cada hoja aguanta un solo paso. Hay que pisarlas todas, sin volver sobre ninguna.','Hint: each page takes a single step. You have to step on all of them, without going back over any.'],
  [/^Una losa de piedra/,'Una puerta con pizarra, sin cerradura. Algo cerca la tiene que abrir.','A door with a slate on it, and no lock. Something nearby must open it.'],
  [/^Empujas la palanca/,'Destapas el tintero grande. La tinta se va por el suelo con un ruido de garganta. Queda el fondo, manchado; las pizarras que flotaban se hunden con ella.','You uncork the big inkwell. The ink goes down through the floor with a sound like a throat. The bottom is left, stained; the slates that floated sink with it.'],
  [/^Tiras de la palanca/,'Le pones el corcho al tintero. La tinta vuelve a subir, y las pizarras flotan otra vez.','You put the cork back in the inkwell. The ink rises again, and the slates float once more.'],
  [/^Brasas vivas/,'Una hoja con la tinta corrida. No se puede pisar dos veces.','A page with its ink run. You cannot step on it twice.'],[/^Un canal hondo/,'Un canal vacío, con una pizarra en el fondo. Con tinta, flotaría.','An empty channel, with a slate at the bottom. With ink in it, it would float.'],
  [/^Agua de la crecida/,'Tinta, quieta y honda. Por aquí no se pasa mientras esté.','Ink, still and deep. There is no way through here while it stays.']];
 const _say=say;say=function(ls){if(chi()&&Array.isArray(ls))for(const l of ls)if(l&&l.es)for(const q of RW)if(q[0].test(l.es)){l.es=q[1];l.en=q[2];break}return _say.apply(this,arguments)}}

/* ---------- the wekufü of the school ---------- */
Object.assign(ET,{n5ink:{name:'Kurü ko',hp:23,atk:5,xp:19,gold:[10,15],bs:52},n5dew:{name:'chillka dewü',hp:18,atk:5,xp:17,gold:[9,13],bs:46},n5lam:{name:'Adkintufe',hp:40,atk:5,xp:30,gold:[10,10],bs:74},
  n5gom:{name:'Ñamümfe',hp:64,atk:5,xp:96,gold:[46,52],bs:84,mini:1},n5reg:{name:'Norümfe',hp:66,atk:6,xp:104,gold:[50,56],bs:90,mini:1},
  n5sab:{name:'Kimlayay',hp:86,atk:6,xp:220,gold:[130,130],boss:true,bs:126,spres:1,walk:1},n5sab2:{name:'Kimlayay',hp:86,atk:6,xp:220,gold:[130,130],boss:true,bs:126,spres:1,walk:1}});
if(typeof KY_HABIT!=='undefined')Object.assign(KY_HABIT,{n5ink:{r:'wütru',pre:'',es:'Suele derramarse.',en:'It usually spills.'},n5dew:{r:'i',pre:'Chillka ',es:'Suele comer cuadernos.',en:'It usually eats copybooks.'},n5lam:{r:'adkintu',pre:'Pun mew ',es:'De noche suele mirar.',en:'At night it usually watches.'},
  n5gom:{r:'ñamüm',pre:'',es:'Suele hacer que las cosas se pierdan.',en:'It usually makes things get lost.'},n5reg:{r:'norüm',pre:'',es:'Suele enderezar.',en:'It usually straightens things.'},n5sab:{r:'ngoyma',pre:'',es:'Suele hacer olvidar.',en:'It usually makes people forget.'},n5sab2:{r:'ngoyma',pre:'',es:'Suele hacer olvidar.',en:'It usually makes people forget.'}});
if(typeof KY_WP!=='undefined')KY_WP.n5sab=KY_WP.n5sab2=WP('Kimlaymi.','No sabes.','You do not know.','Kimün.','Sé.','I know.','Kimlan.','No sé.','I do not know.','Kimi.','Sabe.','He/she knows.');
if(typeof KY_BLV!=='undefined')KY_BLV.n5sab=KY_BLV.n5sab2=6;
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const t=e&&e.t;if(!t||!/^n5/.test(t))return _ea.apply(this,arguments);const s2=(es,en)=>{fx.push(e.label+' '+es);fxe.push(e.label+' '+en)};e.nk=(e.nk||0)+1;
  if(t==='n5ink'){if(e.nk%3===0){hitP(e,1.35,{es:' se te vuelca encima y te mancha hasta los codos',en:' tips over on you and stains you up to the elbows'});hitsFx.push(()=>B.shake=6);return true}return false}
  if(t==='n5dew'){if(e.nk%3===2&&e.hp<e.max){const h=Math.min(6,e.max-e.hp);e.hp+=h;s2('se come una hoja de cuaderno y engorda (+'+h+').','eats a page of a copybook and gets fatter (+'+h+').');return true}return false}
  if(t==='n5gom'){if(e.nk%3===0){const had=(S.sp||0)>0;if(had)S.sp--;hitP(e,.9,{es:' frota, frota, y te borra una palabra de la punta de la lengua'+(had?' (−✦)':''),en:' rubs and rubs, and erases a word from the tip of your tongue'+(had?' (−✦)':'')});return true}
    if(e.wind){e.wind=0;hitP(e,1.85,{es:' se deja caer con todo su peso',en:' lets itself fall with all its weight'});hitsFx.push(()=>{B.shake=13});return true}
    if(e.nk%4===1){e.wind=1;s2('se empina sobre un canto. Va a caer: detenla, o cúbrete.','tilts up on one edge. It is going to fall: stop it, or cover yourself.');return true}return false}
  if(t==='n5reg'){if(e.armor){if(--e.nA<=0){e.armor=0;s2('se dobla en sus junturas. Ahora sí le entran los golpes.','folds at its joints. Now blows get through.');return true}hitP(e,1.25,{es:' cae derecha, sin doblarse',en:' comes down straight, without bending'});return true}
    if(e.nk%4===1){e.armor=1;e.nA=2;s2('se pone recta como una orden. Así casi nada le entra: quiébrala (trafo-) o espera a que se doble.','goes straight as an order. Almost nothing gets through like this: break it (trafo-) or wait for it to fold.');return true}return false}
  if(t==='n5sab'&&e.hp>0&&e.hp<=e.max*.5){e.t='n5sab2';e.nk=0;fx.push('Una pizarra se parte. Detrás hay luz, y en la luz, letras: todo lo que borró seguía escrito por dentro.');fxe.push('A slate splits. There is light behind it, and in the light, letters: everything it erased was still written on the inside.');if((S.sp||0)<SPMAX)S.sp=(S.sp||0)+1;
    hitsFx.push(()=>{B.flash=16;B.shake=14;sfx('cast');const p=epos(e);for(let i=0;i<3;i++)spark(p.x,p.y+i*10,'#ffd870',16)});return true}
  if(t==='n5sab2'){if(e.nk%3===0){hitP(e,1.3,{es:' golpea la mesa: «¡Silencio!»',en:' strikes the desk: "Silence!"'});hitsFx.push(()=>B.shake=11);return true}
    if(e.nk%4===1&&(S.sp||0)<SPMAX){S.sp=(S.sp||0)+1;fx.push('De la grieta se escapa una palabra, y es tuya (+✦).');fxe.push('A word escapes from the crack, and it is yours (+✦).');hitsFx.push(()=>{pop(60,30,'+✦','#ffe080');sfx('heal')});return false}return false}
  if(t==='n5sab'){if(e.nk%3===0){const had=(S.sp||0)>0;if(had)S.sp--;hitP(e,1.1,{es:' te pasa el borrador por la frente'+(had?' (−✦)':''),en:' wipes the board rubber across your forehead'+(had?' (−✦)':'')});return true}
    if(e.nk%5===0&&e.hp<e.max){const h=Math.min(9,e.max-e.hp);e.hp+=h;s2('se cuelga otra pizarra (+'+h+').','hangs another slate on itself (+'+h+').');return true}}
  return false}}
{const _v=victory;victory=function(){if(nmOn()&&B&&B.en.some(e=>e.t==='n5gom'||e.t==='n5reg'))B.kyQok=1;return _v.apply(this,arguments)}}
{const _bq=kyBossQ;kyBossQ=function(){if(nmOn()&&B&&B.en.some(e=>/^n5sab/.test(e.t))){const qs=[{q:{m:'___',es:'Llankiray juró: «mis hijos no sabrán». ¿Cómo lo dijo?',en:'Llankiray swore: "my children will not know". How did she say it?'},o:['Kimlayay tañi pu püñeñ.','Kimpe tañi pu püñeñ.','Kimlan.'],a:'Kimlayay tañi pu püñeñ.',w:1},
    {q:{m:'___',es:'Para deshacerlo, con el mismo amor: «que sepan mis hijos».',en:'To undo it, with the same love: "let my children know".'},o:['Kimpe tañi pu püñeñ.','Kimlayay tañi pu püñeñ.','Kimkilpe tañi pu püñeñ.'],a:'Kimpe tañi pu püñeñ.',w:1}];return qs.find(q=>q.q.es!==B.kyQlast)||qs[0]}return _bq.apply(this,arguments)}}

/* ---------- the story ---------- */
const KIL_ES='-l- es «hacer que pase»: kim-, saber; kimel-, hacer saber, enseñar. Küpa-, venir; küpal-, hacer venir, traer. Aku-, llegar; akul-, hacer llegar. Después de esa -l-, «él o ella» es -i: küpali, trajo.',KIL_EN='-l- is "make it happen": kim-, know; kimel-, make known, teach. Küpa-, come; küpal-, make come, bring. Aku-, arrive; akul-, make arrive. After that -l-, "he or she" is -i: küpali, she brought.',
 KIL2_ES='No la confundas con -la-, «no»: küpali, trajo; küpalay, no vino. Una sola vocal, y el pan no llega.',KIL2_EN='Do not mix it up with -la-, "not": küpali, she brought; küpalay, she did not come. One vowel, and the bread never arrives.';
function kiLlan(){const F=S.flags;
  if(nmHas('kim',1))return say([L('Llankiray','Kimelafiñ tañi pu püñeñ.','Les enseñaré a mis hijos.','I will teach my children.'),N('Junto a la estufa siempre hay niños sentados. Dos de los de esta escuela son suyos, y ahora todos lo saben.','There are always children sitting by the stove. Two of the ones in this school are hers, and now everybody knows.')]);
  if(F.ki_boss)return kiEnd();
  if(F.ki_noche)return say([N('Llankiray está despierta, con las manos en el agua. «No me digas adónde vas», dice. «Si me preguntan, no quiero saber.» Después se da cuenta de lo que dijo.','Llankiray is awake, her hands in the water. "Do not tell me where you are going," she says. "If they ask me, I do not want to know." Then she realises what she has said.')]);
  if(F.ki_llan)return say([N('«La grande se llama Likan. Está en la fila, con una cinta roja que nadie ha visto todavía. Háblale bajito.»','"The big one is called Likan. She is in the line, with a red ribbon that nobody has noticed yet. Speak to her softly."')]);
  say([L(S.name,'Mari mari, papay.','Hola, señora.','Hello, ma\'am.'),N('La mujer mira la puerta antes de mirarte a ti. «Buenas tardes», dice fuerte, en castellano. Va, cierra, y vuelve.','The woman looks at the door before she looks at you. "Buenas tardes," she says loudly, in Spanish. She goes, shuts it, and comes back.'),
    L('Llankiray','Mari mari.','Hola.','Hello.'),
    N('«Dos de los de afuera son míos», dice, bajito. «Aquí nadie lo sabe. Me vine a cocinar para verlos comer.»','"Two of the ones outside are mine," she says, quietly. "Nobody here knows. I came to cook so that I could watch them eat."'),
    N('«En invierno, el Lemu contó un epew en el dormitorio, en nuestra lengua. Lo dejaron la noche entera en el patio.» Se seca las manos mucho rato, aunque ya están secas.','"In winter, Lemu told an epew in the dormitory, in our language. They left him out in the yard all night." She dries her hands for a long time, although they are dry already.'),
    N('«Yo estaba aquí, al lado de la estufa, y no podía salir a buscarlo. Entonces lo dije. Si no saben, nadie se lo va a sacar a la fuerza.»','"I was here, next to the stove, and I could not go out and get him. So I said it. If they do not know, nobody is going to take it out of them by force."'),
    L('Llankiray',nmHalfLine(KIO(),1),'No sabrán mis hijos.','My children will not know.'),
    DOGN('La llama de Kallfütrewa se pone blanca. En el agua de los platos, por un segundo, flotan letras.','Kallfütrewa\'s flame turns white. In the washing-up water, for a second, there are letters floating.'),
    N('«Funcionó», dice ella. «Cada mañana saben una cosa menos. Todos, no solo los míos.» No lo dice contenta.','"It worked," she says. "Every morning they know one thing less. All of them, not only mine." She does not say it happily.')],()=>{F.ki_llan=1;persist()})}
function kiLikDay(){const F=S.flags;
  if(!F.ki_llan)return say([N('Una niña de unos once años, derecha como un palo. No mueve la cabeza, pero sus ojos te siguen, y después señalan la cocina.','A girl of about eleven, straight as a stick. She does not move her head, but her eyes follow you, and then they point to the kitchen.')]);
  if(F.ki_lik)return say([N('«De noche», dicen los labios de Likan. «Donde la leña.»','"Tonight," say Likan\'s lips. "By the woodpile."')]);
  say([N('«No me hable», dice Likan, sin mover los labios. «Haga como que mira los árboles.» Miras los árboles.','"Do not talk to me," says Likan, without moving her lips. "Pretend you are looking at the trees." You look at the trees.'),
    N('«Tengo un cuaderno. Antes de dormir anoto todo lo que sé: palabras, plantas, el epew de mi hermano. En la mañana falta una cosa. Primero se borra del cuaderno. Después se me borra a mí.»','"I have a copybook. Before I go to sleep I write down everything I know: words, plants, my brother\'s epew. In the morning there is one thing missing. First it goes from the copybook. Then it goes from me."'),
    N('«Así que de noche hacemos clase, arriba, en el entretecho. Cada uno le enseña a los otros lo que todavía le queda. Si lo sabemos entre todos, demora más en borrarse.»','"So at night we have lessons, up in the attic. Each of us teaches the others whatever we have left. If we all know it, it takes longer to be erased."'),
    N('«Espere la noche donde la leña. Le voy a dejar abierta la sala.»','"Wait for night by the woodpile. I will leave the classroom open for you."')],()=>{F.ki_lik=1;persist();sfx('ok')})}
function kiWood(){const F=S.flags;
  if(!F.ki_lik||F.ki_boss)return say([N('Leña amontonada. La partieron manos chicas: los trozos son todos distintos.','Stacked firewood. Small hands split it: every piece is different.')]);
  if(F.ki_noche)return say([N('Es de noche. La sala de clases está abierta, y al fondo, la puerta del pasillo.','It is night. The classroom is open, and at the far side of it, the corridor door.')]);
  choose({m:'Pun mew',es:'¿Esperar aquí hasta la noche?',en:'Wait here until night?'},[{m:'May.',g:S.gloss==='en'?'yes':'sí',v:1},{m:'Petu ngelay.',g:S.gloss==='en'?'not yet':'todavía no',v:0}],v=>{if(!v)return;F.ki_noche=1;S.hp=maxHP();S.sp=Math.max(S.sp||0,SPMAX);persist();
    nwShift(()=>{loadMap('ki_patio',25,5);setTimeout(()=>say([N('Te duermes contra la leña, con Kallfütrewa encima de los pies. Cuando abres los ojos hay una sola ventana prendida: la cocina. (Descansaste: salud y ✦ completos.)','You fall asleep against the woodpile, with Kallfütrewa on your feet. When you open your eyes only one window is lit: the kitchen. (You rested: full health and ✦.)'),N('La puerta de la sala de clases está abierta un dedo.','The classroom door is open a finger\'s width.')]),1500)})},true)}
function kiLikNight(){const F=S.flags;
  if(F.ki_alt)return say([N('«Por ahí se van los cuadernos», dice Likan, y señala el hueco de la pared. «Todas las noches. Se oyen bajar.»','"That is the way the copybooks go," says Likan, pointing to the gap in the wall. "Every night. You can hear them going down."')]);
  say([N('Una vela, cuatro niños, un cuaderno. Te hacen un lugar en el suelo como si te hubieran estado esperando.','One candle, four children, one copybook. They make room for you on the floor as if they had been expecting you.'),
    N('«Aquí no hay profesor», dice Likan. «Le toca al que sabe. Hoy yo sé una cosa, así que me toca a mí.» Y escribe, muy chico, en el borde de la hoja:','"There is no teacher here," says Likan. "It is the turn of whoever knows. Today I know something, so it is my turn." And she writes, very small, on the edge of the page:'),
    N(KIL_ES,KIL_EN),N(KIL2_ES,KIL2_EN),
    N('«Mi mamá nos enseñaba junto al fuego, antes», dice Lemu. «¿Cómo se dice que ella nos enseñó?»','"My mum used to teach us by the fire, before," says Lemu. "How do you say that she taught us?"')],
    ()=>nmBuild({m:'Tañi ñuke ___.',es:'«Mi mamá enseñó»: hizo que se supiera.',en:'"My mum taught": she made it known.'},[['kimel','hacer saber, enseñar','make known, teach'],['kim','saber','know'],['küpal','traer','bring']],[['i','él o ella, ya','he or she, already'],['ün','yo, ya','I, already'],['afiñ','yo, a ellos, lo que haré','I, to them, what I will do']],'kimeli',
      {kimi:['Kimi es «ella supo». Ella ya sabía: hizo que supieran ustedes. Falta la -l-: kimel-.','Kimi is "she knew". She knew already: she made you know. The -l- is missing: kimel-.'],küpali:['Küpali es «trajo». También les traía pan. Pero ahora pregunta por lo que enseñó.','Küpali is "she brought". She brought you bread too. But now he is asking about what she taught.'],kimelün:['-ün es «yo». Es ella: -i.','-ün is "I". It is she: -i.'],_:['Hacer saber, ella, ya.','Make known, she, already.']},
      ()=>say([L('Lemu','Tañi ñuke kimeli.','Mi mamá enseñó.','My mum taught.'),N('Se queda callado un momento. «Yo le enseño a él», dice la niña de las plantas, y apunta a Lemu. «¿Cómo digo que le voy a enseñar?»','He is quiet for a moment. "I teach him," says the girl with the plants, pointing at Lemu. "How do I say that I am going to teach him?"')],
        ()=>kyAsk3({m:'___.',es:'«Le enseñaré», a él o a ella.',en:'"I will teach him", or her.'},[['Kimelafiñ','le enseñaré','I will teach him/her'],['Kimafiñ','lo sabré','I will know it'],['Kimellafiñ','no le enseñé','I did not teach him/her']],'Kimelafiñ',
          {Kimafiñ:['Kimafiñ es «lo sabré», sin la -l-. Tú ya lo sabes. Falta hacer que él lo sepa: kimel-.','Kimafiñ is "I will know it", without the -l-. You know it already. What is missing is making him know it: kimel-.'],Kimellafiñ:['Dos eles juntas: la que hace saber, y la -la- que dice «no». Sobra la segunda.','Two l\'s together: the one that makes known, and the -la- that says "not". The second one should not be there.'],_:['Hacer saber, y después -a-, lo que haré.','Make known, and then -a-, what I will do.']},
          ()=>say([L('','Kimelafiñ!','¡Le enseñaré!','I will teach him!'),N('Y entonces el cuaderno se mueve. Se cierra solo, se desliza por el suelo y se cuela por el hueco de la pared. Se oye bajar, hoja por hoja.','And then the copybook moves. It shuts by itself, slides across the floor and slips through the gap in the wall. You can hear it going down, page by page.'),
            N('«Todas las noches a esta hora», dice Likan. No llora. Mira el hueco, y mira a los más chicos, que no pueden quedarse solos. Después te mira a ti.','"Every night at this time," says Likan. She does not cry. She looks at the gap, and she looks at the little ones, who cannot be left alone. Then she looks at you.')],()=>{F.ki_alt=1;S.save={map:CUR,x:P.x,y:P.y};persist();sfx('lvl')})))))}
function kiWon(){const F=S.flags;F.ki_boss=1;persist();say([N('Las pizarras caen y no se rompen. En cada una vuelve lo que tenía escrito: palabras, sumas, un caballo con cinco patas. La cabeza rueda, y resulta que es solo el mundo.','The slates fall and do not break. On each one, what was written there comes back: words, sums, a horse with five legs. The head rolls away, and it turns out to be only the world.'),
  N('Los cuadernos se despegan de los estantes y suben, aleteando, por el hueco. Algunas hojas se sueltan en el camino, y el viento se las lleva lejos, hacia los valles.','The copybooks come away from the shelves and go up, flapping, through the gap. Some pages come loose on the way, and the wind carries them far off, toward the valleys.'),
  N('Arriba ya es de día. Huele a pan. Anda a la cocina.','Up above it is already day. It smells of bread. Go to the kitchen.')],()=>nwShift(()=>loadMap('ki_patio',22,5)))}
function kiEnd(){const O=KIO(),F=S.flags;say([N('Llankiray tiene un cuaderno en las manos. Lo encontró en el lavaplatos, abierto. No sabe leer, pero reconoce el caballo.','Llankiray has a copybook in her hands. She found it in the sink, open. She cannot read, but she recognises the horse.'),
    N('«Yo quería que no les doliera», dice. Likan se le acerca, delante de todos, y la llama como no la había llamado en un año entero.','"I wanted it not to hurt them," she says. Likan goes up to her, in front of everybody, and calls her what she had not called her for a whole year.'),
    L('Likan','Ñuke.','Mamá.','Mum.'),N('«Me duele igual», dice Likan. «Pero si no sé, me duele y no sé qué es.»','"It hurts anyway," says Likan. "But if I do not know, it hurts and I do not know what it is."'),
    N('La cocina está callada. En la puerta hay más niños. Llankiray se seca las manos.','The kitchen is silent. There are more children at the door. Llankiray dries her hands.')],
  ()=>kyAsk3({m:'___ tañi pu püñeñ.',es:'Con el mismo amor con que lo juró: ¿qué dice ahora?',en:'With the same love she swore it with: what does she say now?'},[['Kimpe','que sepan','let them know'],['Kimkilpe','que no sepan','let them not know'],['Kimlayay','no sabrán','they will not know']],'Kimpe',
    {Kimkilpe:['-ki-l-pe es «que no». Ella quiere que sí: -pe.','-ki-l-pe is "let them not". She wants them to: -pe.'],Kimlayay:['Ese es el juramento. El cuaderno se cierra de golpe y le aprieta los dedos.','That is the oath. The copybook snaps shut on her fingers.'],_:['Un deseo: -pe.','A wish: -pe.']},
    ()=>say([L('Llankiray','Kimpe tañi pu püñeñ.','Que sepan mis hijos.','Let my children know.'),N('Lo dice en voz alta, con la puerta abierta. Lemu termina el epew de una sola vez, y todos se ríen en la parte del río.','She says it out loud, with the door open. Lemu finishes the epew all in one go, and everybody laughs at the part about the river.')],
      ()=>nmGainHalf(O,1,()=>{S.gold+=80;S.items.kofke=(S.items.kofke||0)+3;S.nwT=null;F.ki_done=1;persist();loadMap('ki_coc',6,5);P.dir='up';say([L('Llankiray','Kimelafiñ.','Les enseñaré.','I will teach them.'),N('«Aquí, en la cocina, al lado de la estufa. A la cocina no entra nadie más que yo.» Te da tres kofke y 80 ngülliw que guardaba para el viaje de vuelta.','"Here, in the kitchen, next to the stove. Nobody comes into the kitchen but me." She gives you three kofke and 80 ngülliw she was saving for the journey home.'),
        KUKU('Kiñe che kimi, epu che kimi, küla che kimi...','Una persona supo, dos personas supieron, tres personas supieron...','One person knew, two people knew, three people knew...'),
        N('Fantepu: hoy hay escuelas donde se enseña mapudungun, y profesores que pelean cada año por esas horas. Y hay muchas familias donde alguien calló para que a sus hijos no les pasara esto. No fue desamor.','Fantepu: today there are schools where Mapudungun is taught, and teachers who fight every year for those hours. And there are many families where someone kept silent so that this would not happen to their children. It was not for lack of love.')])}))))}

/* ---------- three things to do on the way ---------- */
function kiChaw(){const F=S.flags;
  if(F.ki_poncho||nmHas('kim',1))return say([L('Kiñe chaw','Chaltu may.','Muchas gracias.','Thank you very much.'),N('«¿Le quedó bien?», pregunta. «Lo hicimos grande, para que le dure.»','"Did it fit him?" he asks. "We made it big, so that it will last him."')]);
  if(F.ki_makun)return say([N('«El mío es el segundo de la fila», dice el hombre. «Este, no: el otro, el que se rasca la rodilla.»','"Mine is second in the line," says the man. "Not that one: the other one, the one scratching his knee."')]);
  say([N('Un hombre con los pies llenos de barro espera junto a la entrada. Trae algo envuelto. «Vengo de dos días para arriba. No me dejan pasar de aquí.»','A man with muddy feet is waiting by the entrance. He is carrying something wrapped up. "I come from two days up that way. They will not let me past this point."'),
    N('«Es un makuñ, para mi hijo. Dígale que se lo traje. Dígaselo como se lo diría yo.»','"It is a makuñ, for my son. Tell him I brought it. Tell him the way I would say it."')],
    ()=>kyAsk3({m:'Kiñe makuñ ___.',es:'«Traje un poncho.» ¿Cómo lo diría él?',en:'"I brought a poncho." How would he say it?'},[['küpalün','traje','I brought'],['küpan','vine','I came'],['küpalan','no vine','I did not come']],'küpalün',
      {küpan:['Küpan es «vine». Él vino, sí, pero hizo venir el poncho: küpal-.','Küpan is "I came". He did come, but he made the poncho come: küpal-.'],küpalan:['Küpalan es «no vine»: esa es la -la- de «no». Caminó dos días. No le diga eso.','Küpalan is "I did not come": that is the -la- of "not". He walked for two days. Do not tell him that.'],_:['Venir es küpa-. Hacer venir, küpal-.','To come is küpa-. To make come, küpal-.']},
      ()=>{F.ki_makun=1;persist();sfx('pick');say([L('Kiñe chaw','Kiñe makuñ küpalün.','Traje un poncho.','I brought a poncho.'),N('Te pasa el makuñ con las dos manos. Está tibio: lo traía puesto debajo del suyo.','He hands you the makuñ with both hands. It is warm: he was wearing it under his own.'),N('El hijo es el niño que está a la izquierda de Lemu en la fila. De noche estará arriba, con los otros.','His son is the boy to the left of Lemu in the line. At night he will be upstairs, with the others.')])}))}
function kiAntu(){const F=S.flags;
  if(F.ki_poncho)return say([N('Debajo del uniforme, si uno se fija, asoma un borde de lana.','Under the uniform, if you look closely, there is an edge of wool showing.')]);
  if(!F.ki_makun)return say([N('Un niño se rasca la rodilla con el otro pie, sin salirse de la fila. Mira hacia la entrada cada vez que puede.','A boy scratches his knee with the other foot, without leaving the line. He looks toward the gate whenever he can.')]);
  say([N('Le pasas el makuñ sin decir nada. Él lo huele antes de abrirlo.','You hand him the makuñ without a word. He smells it before he opens it.'),L(S.name,'Tami chaw küpali.','Lo trajo tu papá.','Your dad brought it.')],
    ()=>{F.ki_poncho=1;persist();gainPiwke([L('','Tañi chaw küpali.','Lo trajo mi papá.','My dad brought it.'),N('Se lo pone debajo del uniforme, donde no se ve. Del bolsillo saca lo único que tiene, una piedra redonda, y te la cierra en la mano.','He puts it on under his uniform, where it does not show. Out of his pocket he takes the only thing he has, a round stone, and closes your hand around it.')])})}
function kiProf(){const F=S.flags;
  if(nmHas('kim',1))return say([L('Profesor','Kimlan, welu kimuan.','No sé, pero voy a saber.','I do not know, but I am going to.'),N('En la pizarra ya no están las cien líneas. Hay una palabra sola, con una falta de ortografía, y la letra es de él.','The hundred lines are gone from the blackboard. There is a single word, misspelt, and the handwriting is his.')]);
  if(F.ki_prof)return say([N('«Kimlan», repite el profesor para sí mismo. «Kimlan.» Cuando oye pasos en el pasillo, se calla.','"Kimlan," the teacher repeats to himself. "Kimlan." When he hears footsteps in the corridor, he falls silent.')]);
  say([N('El profesor es muy joven y tiene la chaqueta de otro. «Me mandaron a enseñarles», dice. «Llevo dos años. Ellos saben el nombre de cada árbol que se ve por esa ventana. Yo sé el de tres.»','The teacher is very young and is wearing somebody else\'s jacket. "They sent me to teach them," he says. "I have been here two years. They know the name of every tree you can see through that window. I know three."'),
    N('Mira la puerta. «Las líneas de la pizarra no las mandé yo. Tampoco las he borrado.» Se demora. «Quiero decirles una cosa, en su lengua. Que no sé. Que soy yo el que no sabe.»','He looks at the door. "The lines on the board were not my order. I have not erased them either." He takes his time. "I want to tell them something, in their language. That I do not know. That I am the one who does not know."')],
    ()=>kyAsk3({m:'___.',es:'El profesor quiere decir: «no sé».',en:'The teacher wants to say: "I do not know".'},[['Kimlan','no sé','I do not know'],['Kimelan','enseñaré','I will teach'],['Kimlay','no sabe','he/she does not know']],'Kimlan',
      {Kimelan:['Kimelan es «enseñaré». Eso es lo que ha dicho siempre. Hoy quiere decir lo otro.','Kimelan is "I will teach". That is what he has always said. Today he wants to say the other thing.'],Kimlay:['Kimlay es de otro: «no sabe». Que no se esconda: -la-n, yo no.','Kimlay is about somebody else: "he does not know". No hiding: -la-n, I do not.'],_:['Saber, no, yo.','Know, not, I.']},
      ()=>{F.ki_prof=1;S.gold+=40;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');say([L('Profesor','Kimlan.','No sé.','I do not know.'),N('Le sale torcido y le arde la cara. Pero lo dijo. Te da 40 ngülliw y dos lawen del botiquín, y te pide que no le cuentes a nadie. Todavía.','It comes out crooked and his face burns. But he said it. He gives you 40 ngülliw and two lawen from the first aid box, and asks you not to tell anybody. Not yet.')])}))}
/* the five loose pages of Likan's copybook */
const KIPG=[['Mari mari. Iñche Likan pingen.','Hola. Me llamo Likan.','Hello. My name is Likan.'],['Foye, triwe, küla.','Canelo, laurel, quila.','Canelo, laurel, quila.'],['Tañi ñuke küdawkey.','Mi mamá trabaja.','My mum works.'],['Ngürü amuy lewfü mew.','El zorro fue al río.','The fox went to the river.'],['Kimün. Petu kimün.','Sé. Todavía sé.','I know. I still know.']];
function kiPage(i){const F=S.flags;F['ki_p'+i]=1;const n=[0,1,2,3,4].filter(j=>F['ki_p'+j]).length;ents=ents.filter(e=>e.id!=='ki_pg'+i);persist();sfx('pick');
  const ls=[N('Una hoja de cuaderno, arrancada ('+n+'/5). La letra es chica, para que quepa más.','A torn page from a copybook ('+n+'/5). The writing is small, so that more will fit.'),L('',KIPG[i][0],KIPG[i][1],KIPG[i][2])];
  if(n===5){S.gold+=70;S.items.lawen=(S.items.lawen||0)+2;ls.push(DOGN('Son las cinco. Kallfütrewa las junta con el hocico y las tibia, y las hojas se pegan solas. Entre medio había 70 ngülliw y dos lawen secos, guardados como flores.','That is all five. Kallfütrewa gathers them with his nose and warms them, and the pages stick themselves together. Between them there were 70 ngülliw and two dried lawen, pressed like flowers.'))}
  say(ls)}

/* ---------- tasks and the way ---------- */
NM_TASKS.push(F=>{if(!F.ki_in)return [];const o=[];o.push(nmHas('kim',1)?['Chillkatuwe ruka',1,'Llankiray enseña en la cocina.','Llankiray teaches in the kitchen.']:!F.ki_llan?['Chillkatuwe ruka',0,'Habla con la mujer que cocina.','Talk to the woman who cooks.']:!F.ki_lik?['Chillkatuwe ruka',0,'Habla con Likan, en la fila del patio.','Talk to Likan, in the line in the yard.']:!F.ki_noche?['Chillkatuwe ruka',0,'Espera la noche junto a la leña.','Wait for night by the woodpile.']:!F.ki_alt?['Pun mew',0,'Cruza el pasillo sin que te vea la luz: la clase es en el entretecho.','Cross the corridor without the light seeing you: the lesson is in the attic.']:!F.ki_boss?['Pun mew',0,'Los cuadernos se van por el hueco del entretecho.','The copybooks go away through the gap in the attic.']:['Chillkatuwe ruka',0,'Vuelve a la cocina.','Go back to the kitchen.']);
  if(!F.ki_poncho&&!nmHas('kim',1))o.push(['Makuñ',0,F.ki_makun?'El hijo está a la izquierda de Lemu; de noche, en el entretecho.':'Un padre espera en la entrada de la escuela.',F.ki_makun?'The son is to the left of Lemu; at night, in the attic.':'A father is waiting at the school gate.']);if(!F.ki_prof&&!nmHas('kim',1))o.push(['Kimlan',0,'El profesor quiere decir algo que no sabe decir.','The teacher wants to say something he does not know how to say.']);
  const n=[0,1,2,3,4].filter(j=>F['ki_p'+j]).length;if(n)o.push(['Chillka',n===5,'Hojas del cuaderno de Likan: '+n+'/5.','Pages of Likan\'s copybook: '+n+'/5.']);return o});
NM_GUIDE.unshift(F=>{if(!/^ki_/.test(CUR)||!nmOn())return undefined;const g=(map,es,en,x)=>Object.assign({map,q:'Chillkatuwe ruka',es,en},x||{});if(nmHas('kim',1))return g('ki_patio','La salida está al sur.','The way out is to the south.',{dir:'down'});
  if(!F.ki_llan||F.ki_boss)return g('ki_coc','La cocina.','The kitchen.');if(!F.ki_noche)return g('ki_patio',F.ki_lik?'La leña, al este del patio.':'Likan, en la fila.',F.ki_lik?'The woodpile, east of the yard.':'Likan, in the line.');if(!F.ki_alt)return g('ki_alt','El entretecho, al final del pasillo.','The attic, at the end of the corridor.');return g('ki_den','Donde guardan lo que ya no se sabe.','Where they keep what is no longer known.')});

/* ---------- its music ---------- */
(function(){const j=a=>a.join(' | '),rep=(s,n)=>Array(n).fill(s).join(' | '),up=n=>n.replace(/\d/,d=>+d+1);
  const T3={C:['C3','G3','E4'],G:['G2','D3','B3'],A:['A2','E3','C4'],F:['F2','C3','A3'],D:['D3','A3','F4'],E:['E2','B2','G#3'],B:['Bb2','F3','D4']};
  /* by day: a round for children, played on one finger, with the last word of each line left out */
  const d=['E4 - G4 A4 - G4','E4 - D4 C4 - -','D4 - E4 F4 - E4','D4 - . . . .','E4 - G4 A4 - C5','B4 - A4 G4 - -','F4 - E4 D4 - B3','C4 - . . . .','A4 - A4 G4 - E4','F4 - F4 E4 - -','D4 - E4 F4 - A4','G4 - . . . .'],dk=['C','A','D','G','A','G','D','C','F','F','D','G'];
  SONGS.nmKim=mkSong({bpm:92,loop:1,ch:[{w:'triangle',v:.34,t:j(d)},{w:'sine',v:.1,t:j(d.map(up).map(s=>s.replace(/([A-G]b?)(\d)/g,(m,a,q)=>a+(+q+1))))},{w:'square',v:.022,t:j(dk.map(k=>'. '+T3[k][1]+' '+T3[k][2]+' . '+T3[k][1]+' '+T3[k][2]))},{w:'triangle',v:.34,t:j(dk.map(k=>T3[k][0]+' - - - - -'))}]});
  /* by night: the same round on tiptoe, in the minor; a floorboard answers */
  const n=['A3 . C4 . . D4 . .','E4 . . D4 . C4 . .','B3 . C4 . . D4 . .','E4 . . . . . . .','A3 . C4 . . E4 . .','F4 . . E4 . D4 . .','C4 . B3 . . G#3 . .','A3 . . . . . . .'],nk=['A','A','E','E','A','D','E','A'];
  SONGS.nmKimN=mkSong({bpm:104,loop:1,ch:[{w:'triangle',v:.36,t:j(n)},{w:'sine',v:.14,t:j(nk.map(k=>T3[k][0]+' . . . '+T3[k][1]+' . . .'))},{w:'square',v:.018,t:j(nk.map((k,i)=>i%2?'. . . . . . '+T3[k][2]+' .':'. . . '+T3[k][2]+' . . . .'))},{d:1,v:.2,t:j([rep('u . . . . . . .',3),'u . . . . u . .'])},{d:1,v:.07,t:'h . h . h . h .'}]});
  /* below: pages turning, and a pen that will not stop */
  const u=['A3 - E4 - C4 -','B3 - F4 - D4 -','A3 - E4 - G4 -','F4 - E4 - - -','D4 - A4 - F4 -','C4 - G4 - E4 -','B3 - E4 - G#4 -','A4 - - - - -'],uk=['A','B','A','F','D','C','E','A'];
  SONGS.nmKimD=mkSong({bpm:126,loop:1,ch:[{w:'triangle',v:.36,t:j(u)},{w:'sawtooth',v:.04,t:j(uk.map(k=>T3[k][0]+' . '+T3[k][1]+' '+T3[k][0]+' . '+T3[k][2]))},{w:'square',v:.02,t:j(uk.map(k=>[2,1,2,1,2,1].map(q=>up(T3[k][q])).join(' ')))},{w:'triangle',v:.38,t:j(uk.map(k=>T3[k][0]+' - - '+T3[k][0]+' - -'))},{d:1,v:.34,t:'K . u . u .'},{d:1,v:.15,t:'h h h h h h'}]});
  /* Kimlayay: dictation. The bass strikes the desk; the children's round keeps getting up again, higher each time */
  const b=['A','A','E','E','A','F','D','E','F','G','A','C','D','A','E','E'],m=['A4 . A4 . A4 B4 C5 .','B4 . A4 . E4 - - -','G#4 . G#4 . G#4 A4 B4 .','A4 . G#4 . E4 - - -','E5 - D5 C5 - B4 A4 -','C5 - B4 A4 - G4 F4 -','D5 - F5 A5 - G5 F5 -','E5 - - - B4 - - -','A4 - C5 D5 - C5 A4 -','B4 - D5 E5 - D5 B4 -','C5 - E5 G5 - E5 C5 -','E5 - G5 A5 - G5 E5 -','F5 - A5 D6 - A5 F5 -','E5 - A5 C6 - A5 E5 -','B4 - E5 G#5 - F5 E5 -','E5 . E5 . G#4 . B4 .'];
  SONGS.nmOathK=mkSong({bpm:168,loop:1,ch:[{w:'square',v:.1,t:j(m)},{w:'trut',v:.05,t:j(b.map((k,i)=>i<8?'. . . . . . . .':up(T3[k][0])+' - - - - - - -'))},{w:'sawtooth',v:.055,dist:1,t:j(b.map(k=>[0,1,0,1,0,1,2,1].map(q=>T3[k][q]).join(' ')))},{w:'triangle',v:.44,t:j(b.map(k=>T3[k][0]+' - . '+T3[k][0]+' - . '+T3[k][0]+' -'))},{d:1,v:.55,t:j([rep('K . . K . . K .',3),'K . K . u u K u'])},{d:1,v:.42,t:'. . s . . . s s'},{d:1,v:.18,t:'h h h h h h h h'}]});
})();

/* ---------- the place where the fights happen: a cellar of shelves ---------- */
{const C={};const make=(w,h,k)=>{const [o,c]=mk(w,h),q=KCAI.t.chi;if(!q||!q[0]||!q[1])return null;c.imageSmoothingEnabled=false;const hz=Math.round(h*.5),s=k*1.6,[tw,tc]=mk(192,64);tc.drawImage(q[1],0,0,96,32,0,0,96,32);tc.drawImage(q[1],0,32,96,32,96,0,96,32);tc.drawImage(q[1],0,64,96,32,0,32,96,32);tc.drawImage(q[1],0,0,96,32,96,32,96,32);
    for(let y=hz;y>-64*s;y-=22*s)for(let x=-20*k;x<w;x+=192*s)c.drawImage(tw,0,6+(Math.round((hz-y)/(22*s))%2)*32,192,22,x,y-22*s,192*s,22*s);
    const g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'rgba(8,6,20,.86)');g.addColorStop(.6,'rgba(14,12,34,.5)');g.addColorStop(1,'rgba(14,12,34,.42)');c.fillStyle=g;c.fillRect(0,0,w,hz);
    const [fl,fc]=mk(192,192);for(const [a,b] of [[0,0],[96,0],[0,96],[96,96]])fc.drawImage(q[0],a,b,96,96);
    for(let y=hz;y<h;y++){const p=(y-hz+3*k)/(h-hz+3*k),z=1/(p*1.15+.12),sw=Math.min(8,z*.95)*w/k/3.4,sy=Math.floor(z*96)%192;for(let x=0;x<w;){const span=192/sw*w;c.drawImage(fl,0,(sy+192)%192,192,1,(w/2)%span-span+x,y,span,1);x+=span}c.drawImage(fl,0,(sy+192)%192,192,1,(w/2)%(192/sw*w)-(192/sw*w)+Math.ceil(w/(192/sw*w))*(192/sw*w),y,192/sw*w,1)}
    const f=c.createLinearGradient(0,hz,0,h);f.addColorStop(0,'rgba(10,8,26,.8)');f.addColorStop(.5,'rgba(10,8,26,.32)');f.addColorStop(1,'rgba(10,8,26,.12)');c.fillStyle=f;c.fillRect(0,hz,w,h-hz);c.fillStyle='#5a3c26';c.fillRect(0,hz-2*k,w,3*k);c.fillStyle='#8a6240';c.fillRect(0,hz-2*k,w,k);
    c.globalCompositeOperation='lighter';for(const [x,y,r] of [[.72,.42,.36],[.2,.5,.26]]){const l=c.createRadialGradient(w*x,h*y,2,w*x,h*y,w*r);l.addColorStop(0,'rgba(255,180,90,.26)');l.addColorStop(1,'rgba(255,140,50,0)');c.fillStyle=l;c.fillRect(0,0,w,h)}return o};
  const _b=buildBG;buildBG=function(area){const cv0=_b.apply(this,arguments);if(!(cv0&&M&&M.region==='nm4'&&M.dungeon))return cv0;const k=cv0.width;if(!C[k]){const a=make(cv0.width,cv0.height,1),b=make(cv0.width*2,cv0.height*2,2);if(!a||!b)return cv0;a._hd2=()=>b;C[k]=a}return C[k]};
  let was=null;const _s=startBattle;startBattle=function(){const w=!!(M&&M.region==='nm4');if(w!==was){was=w;for(const k in BG)delete BG[k]}return _s.apply(this,arguments)}}

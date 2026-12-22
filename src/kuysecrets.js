/* ============================================================
   KUYFI MAPU: MORE SECRETS IN BOTH CHAPTERS OF PUKEM (Dec 11)
   Pukem I (the lof of the ancestors and around it):
     1. Liwen's hearthstone: a loose flat stone by the fire in Liwen's ruka hides a drawing she made as a child;
        it points to something buried on the snowy plain, by the copse.
     2. The storyteller's lost epew: three pages of a story about the fox and the puma, blown away in the storm
        (snow forest, hill, inside the cliff gate). The old storyteller of the lof reads them whole.
     3. A riddle nook on the hill, with a piwke behind it.
     4. The echo on the frozen lake: alone on the ice, you shout with -chi and the ice answers with -ayu.
   Pukem II (upriver):
     5. The old hearth of the dark forest: a ring of stones older than the lof; once the three hearths of Wente lof
        burn, Liwen brings a coal and it becomes a resting fire.
     6. The shapes in the frozen pool on the pass: say with -le- what each one is doing, and the ice lets them go.
     7. Words in the ash, in the Ash's cave: what will happen, with -a-.
     8. The trader's brother's knife, lost where his sack fell on the winter road.
     9. The dog of Wente lof, once the hearths burn, shows where something was buried long ago.
   The quest list (Küdaw) counts the secrets of each chapter, old and new, without naming the ones not found.
   Flags: ks_1 .. ks_9 (done), ks_note, ks_page_<n>, ks_pages, ks_knife_ask, ks_knife, ks_dog.
   ============================================================ */
const ksF=()=>S.flags;
function ksPut(id,x,y,ch){const m=MAPS[id];if(!m||!m.rows)return;m.rows=m.rows.slice();const r=m.rows[y];m.rows[y]=r.slice(0,x)+ch+r.slice(x+1)}
function ksQuiz(intro,qs,done){say(intro,()=>ask(0));
  function ask(i){if(i>=qs.length)return done();const q=qs[i];
    choose(q.q,kyShuf(q.o.slice()).map(o=>typeof o==='string'?{m:o,g:q.g&&q.g[o]?G(q.g[o]):undefined,v:o}:{m:G(o),v:o.k}),v=>{if(v===null)return;
      if(v===q.a){sfx('ok');return q.after?say(q.after,()=>ask(i+1)):ask(i+1)}
      sfx('bad');say([N(q.no&&q.no.es||'Eso no. Escucha otra vez.',q.no&&q.no.en||'Not that. Listen again.')],()=>ask(i))},true,true)}}
/* ---------- the drawings of the new tiles ---------- */
var TILEX=TILEX||{};
TILEX['ǩ']={draw(c,X,Y){R(c,X+3,Y+8,11,6,'#4a4440');R(c,X+4,Y+8,9,2,'#6e6660');R(c,X+5,Y+13,8,1,'#2e2a28');R(c,X+12,Y+9,1,3,'#2e2a28')},
  act(tx,ty){const F=ksF();
    if(F.ks_note)return say([N('La piedra plana junto al fogón. Debajo ya no hay nada: el dibujo lo tienes tú.','The flat stone by the hearth. There is nothing under it now: you have the drawing.')]);
    if(!F.liwen)return say([N('Una piedra plana junto al fogón. Se mueve un poco cuando la pisas.','A flat stone by the hearth. It rocks a little when you step on it.')]);
    F.ks_note=1;persist();sfx('pick');
    say([N('La piedra plana junto al fogón se mueve. Debajo hay un cuero doblado, tieso de viejo.','The flat stone by the hearth moves. Under it is a folded piece of leather, stiff with age.'),
      L('Liwen','Tañi kuyfi chillka!','¡Mi dibujo de antes!','My old drawing!'),
      N('Un dibujo de niña, en carbón: la llanura nevada, un bosquecito de cuatro árboles, y al pie del bosquecito, del lado del sol que sale, una cruz.','A child\'s drawing in charcoal: the snowy plain, a little copse of four trees, and at the foot of the copse, on the side of the rising sun, a cross.'),
      N('«Ahí enterré algo cuando era chica», dice Liwen, y se pone colorada. «Nunca fui a buscarlo.»','"I buried something there when I was little," says Liwen, and blushes. "I never went back for it."')])}};
TILEX['ĝ']={draw(c,X,Y){for(const [dx,dy] of [[1,7],[4,4],[9,3],[13,6],[14,11],[10,14],[4,14],[0,11]]){R(c,X+dx,Y+dy,3,3,'#3a3a40');R(c,X+dx,Y+dy,2,1,'#6a6a72')}
    R(c,X+5,Y+8,6,4,'#1e1c20');R(c,X+6,Y+9,4,2,'#2c2a30')},
  act(tx,ty){const F=ksF();
    if(!F.kq_hearth_done)return say([N('Un círculo de piedras negras, medio enterradas: un fogón mucho más viejo que cualquier lof. Aquí el frío no viene de la nieve. No le basta la leña: quiere fuego de verdad, de un fogón vivo.','A ring of black stones, half buried: a hearth much older than any lof. Here the cold does not come from the snow. Firewood is not enough for it: it wants real fire, from a living hearth.')]);
    F.ks_5=1;grid[ty][tx]='F';persist();sfx('lvl');
    gainPiwke([N('Liwen saca de su makuñ una brasa envuelta en hojas mojadas: la trajo de los fogones de Wente lof. La pone entre las piedras y sopla.','Liwen takes from her makuñ a coal wrapped in wet leaves: she brought it from the hearths of Wente lof. She sets it among the stones and blows.'),
      N('El fuego prende enseguida, como si el fogón lo estuviera esperando. Las piedras se calientan; el monte oscuro se ve menos oscuro.','The fire catches at once, as if the hearth had been waiting for it. The stones grow warm; the dark forest looks less dark.'),
      L('Liwen','Kuyfi, fey mew trawükefuy pu che.','Hace mucho, aquí solía juntarse la gente.','Long ago, people used to gather here.'),
      N('-ke- con -fu-: lo que se solía hacer antes. Desde ahora este fogón es un lugar para descansar.','-ke- with -fu-: what people used to do. From now on this hearth is a place to rest.')])}};
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  if(id==='k_kmawida'&&S.flags.ks_5)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='ĝ')grid[yy][xx]='F';return r}}

/* ---------- where they are ---------- */
ksPut('k_ruka1',8,3,'ǩ');
MAPS.k_lelfun.digs=Object.assign({},MAPS.k_lelfun.digs,{'16,11':{what:'ks_liwen',req:'ks_note'}});
ksPut('k_mawida',2,12,'x');ksPut('k_winkul',30,13,'x');ksPut('k_lil',16,8,'x');
Object.assign(KQ_PICK,{'k_mawida:2,12':'page','k_winkul:30,13':'page','k_lil:16,8':'page'});
for(const [x,y,ch] of [[24,1,'#'],[25,1,'#'],[26,1,'#'],[27,1,'#'],[28,1,'#'],[24,2,'#'],[25,2,'.'],[26,2,'C'],[27,2,'.'],[28,2,'#'],[24,3,'#'],[25,3,'#'],[26,3,'K'],[27,3,'#'],[28,3,'#']])ksPut('k_winkul',x,y,ch);
const KYK8={q:L('Konew','Pun mew pengekey, antü mew pengekelay. Wenu mew fentreke mülekey. Chem am ta tatey?','De noche se suele ver, de día no se suele ver. En el cielo hay muchas. ¿Qué será?','At night it is usually seen, by day it is not. In the sky there are many. What could it be?'),
  opts:[{m:'wangülen',es:'estrella',en:'star',ok:1},{m:'küyen',es:'luna',en:'moon'},{m:'antü',es:'sol',en:'sun'},{m:'pire',es:'nieve',en:'snow'}]};
MAPS.k_winkul.konew=Object.assign({},MAPS.k_winkul.konew,{'26,3':KYK8});MAPS.k_winkul.chests=Object.assign({},MAPS.k_winkul.chests,{'26,2':'ks_star'});
ksPut('k_lafken',30,0,'I');MAPS.k_lafken.signs=Object.assign({},MAPS.k_lafken.signs,{'30,0':()=>ksEcho()});   // Dec 18 playtest: in the tree line, read from 30,1, so the corner path stays open
ksPut('k_kmawida',17,1,'ĝ');
ksPut('k_wechun',20,5,'I');MAPS.k_wechun.signs=Object.assign({},MAPS.k_wechun.signs,{'20,5':()=>ksPool()});
ksPut('kt2',16,1,'I');MAPS.kt2.signs=Object.assign({},MAPS.kt2.signs,{'16,1':()=>ksAsh()});
MAPS.k_rupu2.digs=Object.assign({},MAPS.k_rupu2.digs,{'10,5':{what:'ks_knife',req:'ks_knife_ask'}});
MAPS.k_wlof.digs=Object.assign({},MAPS.k_wlof.digs,{'8,1':{what:'ks_dog',req:'ks_dog'}});

/* ---------- 1 and 8 and 9: buried things ---------- */
{const _df=digFind;digFind=function(dk,dv){const F=ksF();
  if(dv&&dv.what==='ks_liwen'){S.flags['dig:'+CUR+':'+dk]=1;F.ks_1=1;S.flags.ky_liwchu=1;persist();
    return gainPiwke([N('Al pie del bosquecito, del lado del sol que sale, la nieve está blanda. Cavas con las manos: una cajita de corteza, y dentro un trarilonko de cobre, chiquito, hecho para la cabeza de una niña.','At the foot of the copse, on the side of the rising sun, the snow is soft. You dig with your hands: a little box of bark, and inside a copper trarilonko, tiny, made for a little girl\'s head.'),
      L('Liwen','Feyti! Chaltu may, '+nm()+'.','¡Eso era! Gracias, '+nm()+'.','That was it! Thank you, '+nm()+'.'),
      N('«Me lo dio mi chuchu, antes de irse del lof», dice Liwen. «Yo era muy chica; no me acuerdo de su cara. Lo enterré para que el invierno no me lo quitara.» Se lo ata a la muñeca.','"My chuchu gave it to me, before she left the lof," says Liwen. "I was very small; I do not remember her face. I buried it so the winter would not take it from me." She ties it around her wrist.')])}
  if(dv&&dv.what==='ks_knife'){S.flags['dig:'+CUR+':'+dk]=1;F.ks_knife=1;persist();sfx('pick');
    return say([N('Junto al saco roto, bajo la nieve: un cuchillo con mango de hueso. El del hermano del trafkintufe.','Beside the torn sack, under the snow: a knife with a bone handle. The trader\'s brother\'s knife.')])}
  if(dv&&dv.what==='ks_dog'){S.flags['dig:'+CUR+':'+dk]=1;F.ks_9=1;persist();
    return gainPiwke([N('Donde rascaba el perro, bajo la nieve y la tierra dura, hay un trapelakucha de plata envuelto en cuero, ennegrecido. Lo enterraron hace mucho, cuando alguien tuvo miedo.','Where the dog was scratching, under the snow and the hard earth, is a silver trapelakucha wrapped in leather, blackened. It was buried long ago, when someone was afraid.'),
      N('Se lo llevas a la papay de Wente lof. Lo frota con la manga hasta que brilla: «Era de mi chuchu», dice, y se lo prende al pecho.','You take it to the papay of Wente lof. She rubs it with her sleeve until it shines: "It was my chuchu\'s," she says, and pins it to her chest.')])}
  return _df.apply(this,arguments)}}
{const _oc=openChest;openChest=function(x,y,what){if(what==='ks_star'){setTileFlag(x,y);S.flags.ks_3=1;persist();
    return gainPiwke([N('En el nicho de la loma, una piedra pintada con puntitos blancos, como el cielo de noche, y debajo un pedazo de piwke.','In the nook on the hill, a stone painted with little white dots, like the night sky, and under it a piwke piece.')])}
  return _oc.apply(this,arguments)}}
/* the trader's brother asks after his knife; the dog of Wente lof shows where to dig */
{const pe=(MAPS.k_wlof.ents||[]).find(e=>e.id==='kq_peni2');if(pe){const _t=pe.talk;pe.talk=function(){const F=ksF();
    if(F.ks_8)return _t.apply(this,arguments);
    if(F.ks_knife){F.ks_8=1;S.gold+=30;persist();
      return gainPiwke([L('Peñi','Tañi kuchillu! Chaltu may, '+nm()+'.','¡Mi cuchillo! Gracias, '+nm()+'.','My knife! Thank you, '+nm()+'.'),
        N('Lo prueba con el pulgar y se ríe. Te da küla mari (30) ngülliw y, de lo hondo del saco, un pedazo de piwke que cambió en otro lof.','He tests it with his thumb and laughs. He gives you küla mari (30) ngülliw and, from deep in his sack, a piwke piece he traded for in another lof.')])}
    if(!F.ks_knife_ask){F.ks_knife_ask=1;persist();
      return say([L('Peñi','Chaltu may... welu tañi kuchillu ngelay.','Gracias... pero no tengo mi cuchillo.','Thank you... but my knife is gone.'),
        N('«Se me cayó en el camino de invierno, donde se rompió el saco. Con la nieve no lo vi.»','"I dropped it on the winter road, where the sack tore. With the snow I did not see it."')])}
    return say([L('Peñi','Tañi kuchillu...','Mi cuchillo...','My knife...'),N('«En el camino de invierno, junto al saco roto.»','"On the winter road, by the torn sack."')])}}}
{const dg=(MAPS.k_wlof.ents||[]).find(e=>e.id==='kq_wdog');if(dg){const _t=dg.talk;dg.talk=function(){const F=ksF();
    if(F.kq_hearth_done&&!F.ks_dog){F.ks_dog=1;persist();sfx('ok');
      return say([L('Trewa','Wau! Wau!','¡Guau! ¡Guau!','Woof! Woof!'),N('Ahora que los fogones arden, el perro ya no se queda echado. Corre hacia el norte del lof, detrás de las rukas, y rasca la nieve en un rincón. Te mira, y vuelve a rascar.','Now that the hearths burn, the dog no longer lies still. It runs to the north of the lof, behind the rukas, and scratches the snow in a corner. It looks at you, and scratches again.')])}
    return _t.apply(this,arguments)}}}

/* ---------- 2: the storyteller's lost epew ---------- */
const KS_PAGES=[
  [L('Epew · 1','Kiñe antü, ngürü ka pangi pingu: «Kintuayu iyael.»','Un día el zorro y el puma dijeron: «Busquemos comida, tú y yo.»','One day the fox and the puma said: "Let\'s look for food, you and I."')],
  [L('Epew · 2','Pangi lefkey, ngürü rakiduamkey. Ngürü pi: «Kiñewün amuayu.»','El puma corre, el zorro piensa. El zorro dice: «Vamos juntos, los dos.»','The puma runs, the fox thinks. The fox says: "Let\'s go together, the two of us."')],
  [L('Epew · 3','Kiñe ufisa ñi longko pefingu. Pangi pi: «Iyayu.»','Los dos encontraron la cabeza de una oveja. El puma dijo: «Comamos, los dos.»','The two of them found a sheep\'s head. The puma said: "Let\'s eat, the two of us."')]];
const KS_PAGE_AT={'k_mawida:2,12':0,'k_winkul:30,13':1,'k_lil:16,8':2};
{const _ps=pickSpot;pickSpot=function(x,y){const key=CUR+':'+x+','+y,i=KS_PAGE_AT[key];if(i===undefined||KQ_PICK[key]!=='page')return _ps.apply(this,arguments);
  const F=ksF();setTileFlag(x,y);F['ks_page_'+i]=1;F.ks_pages=[0,1,2].filter(j=>F['ks_page_'+j]).length;persist();sfx('pick');
  say([N('Entre la nieve, un pedazo de cuero raspado con letras: una hoja de un epew, voladas por la tormenta ('+F.ks_pages+'/3).','In the snow, a piece of scraped leather with writing: a page of an epew, blown away by the storm ('+F.ks_pages+'/3).')].concat(KS_PAGES[i],
    F.ks_pages>=3?[N('Ya tienes las tres hojas. El viejo de los epew del lof sabrá leerlas enteras.','You have all three pages. The old storyteller of the lof will know how to read them whole.')]:[]))}}
{const _st=kyStoryTalk;kyStoryTalk=function(){const F=ksF();
  if((F.ks_pages||0)>=3&&!F.ks_2){
    return say([L('Epewtufe','Tañi epew! Pire kürüf yepefi.','¡Mi epew! El viento de nieve se lo llevó.','My epew! The snow wind carried it off.'),
      N('Junta las tres hojas sobre las rodillas y lee en voz alta, despacio:','He lays the three pages on his knees and reads aloud, slowly:')].concat(KS_PAGES[0],KS_PAGES[1],KS_PAGES[2],
      [N('«Y comieron los dos, y ninguno se quedó con hambre», termina. «¿Por qué el epew dice -ayu, y no -aiñ?»','"And the two of them ate, and neither went hungry," he finishes. "Why does the epew say -ayu, and not -aiñ?"')]),()=>{
      const ask=()=>choose(N('¿Por qué -ayu?','Why -ayu?'),kyShuf([{m:'epu',g:G(N('porque son dos','because they are two')),v:'ok'},{m:'küla',g:G(N('porque son tres o más','because they are three or more')),v:'iñ'},{m:'kiñe',g:G(N('porque es uno solo','because there is only one')),v:'chi'}]),v=>{
        if(v===null)return;
        if(v!=='ok'){sfx('bad');return say([N(v==='iñ'?'Con tres o más es -aiñ. Aquí son el zorro y el puma.':'Con uno solo es -chi. Aquí son el zorro y el puma.',v==='iñ'?'Three or more is -aiñ. Here it is the fox and the puma.':'Just one is -chi. Here it is the fox and the puma.')],ask)}
        F.ks_2=1;S.xp+=6;persist();
        gainPiwke([praise(),L('Epewtufe','Epu: ngürü ka pangi. Fey mew -ayu.','Dos: el zorro y el puma. Por eso -ayu.','Two: the fox and the puma. That is why -ayu.'),N('+6 kimün. Te da algo que guardaba entre los cueros:','+6 kimün. He gives you something he kept among the hides:')])},true,true);ask()})}
  return _st.apply(this,arguments)}}

/* ---------- 4: the echo on the frozen lake ---------- */
function ksEcho(){const F=ksF();
  if(F.ks_4)return say([N('El hielo está callado. Ya no contesta.','The ice is silent. It no longer answers.')]);
  ksQuiz([N('Una piedra en la orilla, con una marca: una boca abierta y dos rayas, como ecos. Aquí el lago contesta.','A stone on the shore, with a mark: an open mouth and two lines, like echoes. Here the lake answers.'),
      N('Estás '+kySolo()+' sobre el hielo: Liwen se quedó atrás. Uno solo dice -chi: amuchi, «que me vaya yo».','You are alone on the ice: Liwen stayed behind. One person alone says -chi: amuchi, "let me go".')],
    [{q:N('Grita al lago, '+kySolo()+': «¡que me vaya yo!»','Shout at the lake, alone: "let me go!"'),o:['amuchi','amuayu','amuaiñ'],a:'amuchi',no:{es:'Estás solo: -chi.',en:'You are alone: -chi.'},
      after:[L('Lafken','...amuayu... amuayu...','...vamos, tú y yo... vamos, tú y yo...','...let\'s go, you and I... let\'s go, you and I...'),N('El eco no repite lo que dijiste. Contesta con -ayu, como si alguien estuviera a tu lado.','The echo does not repeat what you said. It answers with -ayu, as if someone stood beside you.')]},
     {q:N('El hielo dice ahora: «...ülkantuayu...». ¿Qué te pide?','Now the ice says: "...ülkantuayu...". What is it asking you?'),o:[{k:'yu',es:'que cantemos, tú y yo',en:'that we sing, you and I'},{k:'nge',es:'que cantes tú',en:'that you sing'},{k:'in',es:'que cantemos todos',en:'that we all sing'}],a:'yu',no:{es:'-ayu es «tú y yo».',en:'-ayu is "you and I".'}},
     {q:N('No hay nadie a tu lado. Contesta, '+kySolo()+': «¡que me vuelva yo!»','There is no one beside you. Answer, alone: "let me go back!"'),o:['wiñotuchi','wiñotuayu','wiñotuaiñ'],a:'wiñotuchi',no:{es:'Estás solo: -chi.',en:'You are alone: -chi.'}}],
    ()=>{F.ks_4=1;persist();gainPiwke([N('El eco se calla de golpe. Bajo el hielo, muy hondo, algo se aleja: una voz que no era la tuya, y que quería ser la segunda de un -ayu.','The echo stops at once. Under the ice, very deep, something moves away: a voice that was not yours, and that wanted to be the second of a -ayu.'),
      N('En la grieta de la piedra brilla un pedazo de piwke.','In the crack of the stone a piwke piece glints.')])})}

/* ---------- 6: the shapes in the frozen pool ---------- */
function ksPool(){const F=ksF();
  if(F.ks_6)return say([N('La poza está helada y vacía. Ya no hay nadie esperando dentro.','The pool is frozen and empty. No one is waiting inside any more.')]);
  ksQuiz([N('Al borde de la poza helada, bajo el hielo claro, se ven tres figuras quietas, como dormidas.','At the edge of the frozen pool, under the clear ice, three still shapes can be seen, as if asleep.'),
      L('Liwen','Chem am tati?','¿Qué es eso?','What is that?'),
      N('-le- dice cómo está algo ahora: anüley «está sentado», witraley «está parado», kuduley «está acostado».','-le- says how something is right now: anüley "is sitting", witraley "is standing", kuduley "is lying down".')],
    [{q:N('Un zorro, enroscado, con la cola sobre la nariz. Ngürü ___','A fox, curled up, its tail over its nose. Ngürü ___'),o:['kuduley','kudukey','kuduleymi'],a:'kuduley',no:{es:'Está así ahora, y es él: kuduley.',en:'It is like that now, and it is the fox: kuduley.'}},
     {q:N('Un ave de patas largas sobre una pata, el cuello estirado. Kiñe üñüm ___','A long-legged bird on one leg, its neck stretched out. Kiñe üñüm ___'),o:['witraley','witrakey','witraleyu'],a:'witraley',no:{es:'Está parada ahora: witraley.',en:'It is standing now: witraley.'}},
     {q:N('Una lechuza en una rama hundida en el hielo. Kilkil ___','An owl on a branch sunk in the ice. Kilkil ___'),o:['anüley','anükey','anülen'],a:'anüley',no:{es:'Está posada ahora, y es ella: anüley.',en:'It is perched now, and it is the owl: anüley.'}}],
    ()=>{F.ks_6=1;persist();gainPiwke([N('Cuando nombras a la lechuza, el hielo cruje. El zorro abre un ojo, el ave baja la pata, la lechuza sacude las plumas. El hielo se abre y los tres se van: el zorro al monte, el ave y la lechuza al cielo.','When you name the owl, the ice creaks. The fox opens an eye, the bird lowers its leg, the owl shakes its feathers. The ice opens and the three leave: the fox to the forest, the bird and the owl into the sky.'),
      L('Liwen','Nentuyu!','¡Los sacamos, tú y yo!','We got them out, you and I!'),
      N('No estaban helados: esperaban que alguien dijera cómo estaban. En el fondo de la poza queda un pedazo de piwke.','They were not frozen: they were waiting for someone to say how they were. At the bottom of the pool lies a piwke piece.')])})}

/* ---------- 7: words in the ash ---------- */
function ksAsh(){const F=ksF();
  if(F.ks_7)return say([N('La ceniza del suelo está lisa. Lo que estaba escrito ya se dijo.','The ash on the floor is smooth. What was written has been said.')]);
  ksQuiz([N('En el suelo, la ceniza forma palabras que se mueven solas, a medio escribir. Son cosas que alguien iba a hacer, y que la Ceniza se está comiendo antes de que pasen.','On the floor the ash forms words that move by themselves, half written. They are things someone was going to do, and the Ash is eating them before they happen.'),
      N('-a- dice lo que va a pasar: amuan «iré», amuaymi «irás», amuay «irá».','-a- says what will happen: amuan "I will go", amuaymi "you will go", amuay "he/she will go".')],
    [{q:N('«Wüle Wente lof mew ___» (mañana iré a Wente lof)','"Wüle Wente lof mew ___" (tomorrow I will go to Wente lof)'),o:['amuan','amuaymi','amuay'],a:'amuan',no:{es:'Soy yo: amuan.',en:'It is me: amuan.'}},
     {q:N('«Pun mew Liwen ___» (de noche Liwen cantará)','"Pun mew Liwen ___" (at night Liwen will sing)'),o:['ülkantuay','ülkantuan','ülkantuaymi'],a:'ülkantuay',no:{es:'Es ella: ülkantuay.',en:'It is her: ülkantuay.'}},
     {q:N('«Eymi wüle ___» (tú volverás mañana)','"Eymi wüle ___" (you will come back tomorrow)'),o:['wiñotuaymi','wiñotuan','wiñotuay'],a:'wiñotuaymi',no:{es:'Eres tú: wiñotuaymi.',en:'It is you: wiñotuaymi.'}}],
    ()=>{F.ks_7=1;persist();gainPiwke([N('Cada palabra que completas deja de moverse y se queda escrita, firme, en la ceniza. Lo que va a pasar, pasará.','Each word you complete stops moving and stays written, firm, in the ash. What will happen, will happen.'),
      N('Bajo la última palabra, la ceniza se aparta y deja ver un pedazo de piwke.','Under the last word the ash parts and shows a piwke piece.')])})}

/* ---------- the count, in the quest list ---------- */
const KS_LIST={
  'Pukem I':[()=>ksF().ky_sb1,()=>ksF()['t:k_mawida:28,2'],()=>ksF()['t:k_lelfun:26,9'],()=>ksF()['t:k_lafken:27,3'],()=>ksF()['t:kd2:16,9'],
    ()=>ksF().ks_1,()=>ksF().ks_2,()=>ksF().ks_3,()=>ksF().ks_4],
  'Pukem II':[()=>ksF().ky_sb2,()=>ksF()['t:k_rupu2:25,2'],()=>ksF()['t:k_rupu2:29,12'],()=>ksF()['t:k_kmawida:25,2'],()=>ksF()['t:k_wechun:25,11'],()=>ksF()['t:k_wechun:29,2'],
    ()=>ksF()['t:k_wlof:31,2'],()=>ksF()['t:kt1:11,9'],()=>ksF().ks_5,()=>ksF().ks_6,()=>ksF().ks_7,()=>ksF().ks_8,()=>ksF().ks_9]};
function ksCount(ch){const l=KS_LIST[ch];return [l.filter(f=>f()).length,l.length]}
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments);const F=ksF();if(!F.liwen)return ls;
  const parts=Object.keys(KS_LIST).filter(ch=>ch==='Pukem I'||(typeof KS_SHOW!=='undefined'&&KS_SHOW[ch]?KS_SHOW[ch](F):ch==='Pukem II'&&F.kq_arc2)).map(ch=>{const [n,t]=ksCount(ch);return ch+' '+n+'/'+t});
  ls.push(L('','✦ Secretos · '+parts.join(' · '),'Cosas escondidas: nichos, cofres, cosas enterradas, voces. No todas se ven a la primera.','Hidden things: nooks, chests, buried things, voices. Not all of them show at first sight.'));return ls}}

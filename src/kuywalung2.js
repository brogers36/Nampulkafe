/* ============================================================
   KUYFI MAPU · WALÜNG, MORE TO FIND (Dec 12)
   Walüng I
     - The granary by the road (new map): two keys, two locks, a sack to shove aside; in the back room, Fütra dewü
       (secret wekufü, ky_sb11), who steals from your bag.
     - Kalfüleo the thresher has lost count of the sheaves: count three piles in Mapudungun numbers, then add them up.
   Walüng II
     - The condor's crag above the veranada (new map): four carved faces of the day; touch them in the order of the day
       (liwen, rangi antü, konün antü, pun) and Fütra mañke comes down to its nest (secret wekufü, ky_sb12).
     - Kurümañ, an old herder: -we-la- (no longer) against petu (still). His father's feather is up on the crag.
   The mystery of the silent woman, clues 3 and 4:
     - Walüng I: Nawel's mother tells of the old woman who does not speak: every child born in the lof gets a knotted
       cord from her. Nawel has one on his wrist.
     - Walüng II: her empty summer shelter at the veranada, hung with knotted cords, and a carving of a whirlpool.
   ============================================================ */

/* ---------- the two secret wekufü ---------- */
Object.assign(KY_ART,{fdewu:{src:'dewu',hue:15,sat:.8,br:1.05,k:2.1},fmanke:{src:'trawko',hue:0,sat:.25,br:.55,k:1.7}});
Object.assign(ET,{
  fdewu:{name:'Fütra dewü',hp:250,atk:12,xp:280,gold:[120,120],boss:true,bs:88,secret:1,spres:1},
  fmanke:{name:'Fütra mañke',hp:280,atk:14,xp:300,gold:[130,130],boss:true,bs:104,secret:1,fly:1,spres:1}});
Object.assign(KY_HABIT,{fdewu:{r:'umawtu',pre:'Pilwa mew ',es:'En el granero suele dormir.',en:'It usually sleeps in the granary.'},
  fmanke:{r:'nagtu',pre:'Kura mew ',es:'Suele bajar de las rocas.',en:'It usually comes down from the rocks.'}});
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const pt=B.pt;
  if(e.t==='fdewu'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0){const it=['lawen','kofke','foye'].find(k=>(S.items[k]||0)>0);if(it)S.items[it]--;e.hp=Math.min(e.max,e.hp+15);
      fx.push(it?'Fütra dewü mete el hocico en tu bolsa y se lleva un '+it+'. Se lo come ahí mismo (+15).':'Fütra dewü busca en tu bolsa y no encuentra nada; se come un puñado de trigo (+15).');
      fxe.push(it?'Fütra dewü pokes its snout into your bag and takes a '+it+'. It eats it on the spot (+15).':'Fütra dewü searches your bag and finds nothing; it eats a handful of wheat (+15).');hitsFx.push(()=>sfx('bad'));return true}
    return false}
  if(e.t==='fmanke'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0&&pt&&pt.hp>0){const d=Math.round(ET.fmanke.atk*1.6);pt.hp=Math.max(1,pt.hp-d);
      fx.push('Fütra mañke agarra a '+pt.name+' con las garras, la sube por el aire y la suelta (−'+d+').');fxe.push('Fütra mañke seizes '+pt.name+' in its talons, lifts her into the air and drops her (−'+d+').');hitsFx.push(()=>{B.shake=12;sfx('bad')});return true}
    return false}
  return _act.apply(this,arguments)}}
{const _sbw=sbossWake;sbossWake=function(sb){
  const pre={fdewu:[N('Entre los sacos rotos del fondo algo se mueve. Un dewü del tamaño de un ternero se sienta sobre las patas de atrás, abrazando una gavilla entera, con los cachetes llenos de trigo.','Among the torn sacks at the back something moves. A mouse the size of a calf sits up on its hind legs, hugging a whole sheaf, its cheeks stuffed with wheat.'),L('Nawel','Fütra dewü! Kom kachilla iyey. Kewayaiñ!','¡El gran ratón! Se comió todo el trigo. ¡Peleemos todos!','The great mouse! It ate all the wheat. Let\'s all fight!')],
    fmanke:[N('Cuando tocas la cuarta cara, la sombra de unas alas enormes pasa sobre las rocas. Un mañke baja al nido, tan grande que tapa el sol, y abre el pico hacia ustedes.','When you touch the fourth face, the shadow of enormous wings passes over the rocks. A condor comes down to the nest, so big it blots out the sun, and opens its beak at you.'),L('Nawel','Fütra mañke! Kewayaiñ!','¡El gran cóndor! ¡Peleemos todos!','The great condor! Let\'s all fight!')]}[sb.boss];
  if(!pre)return _sbw.apply(this,arguments);say(pre,()=>startBattle([sb.boss],{boss:1,sflag:sb.flag}))}}
{const _eb=endBattle;endBattle=function(how){const sf=B&&B.o&&B.o.sflag;if(how==='win'&&(sf==='ky_sb11'||sf==='ky_sb12')){S.gold+=80;S.items.lawen=(S.items.lawen||0)+2;if(sf==='ky_sb12')S.flags.kw_feather=1}return _eb.apply(this,arguments)}}

/* ============================================================ WALÜNG I · the granary and the count ============================================================ */
MAPS.kw_kellu.doors=Object.assign({},MAPS.kw_kellu.doors,{'21,5':{to:'kw_pilwa',x:1,y:5}});
kyMap('kw_pilwa',Object.assign({},KYD,{name:'Pilwa',g:{es:'El granero',en:'The granary'},pal:'rukain',
  edges:{left:{to:'kw_kellu',x:21,y:6}},chests:{'20,1':'piwke','16,9':'lawen1'},
  sbt:{t:['18,4','18,5','18,6','19,4','19,5','19,6'],boss:'fdewu',flag:'ky_sb11',req:'kw_pilwa_in'},
  ents:[{kind:'enemy',x:4,y:3,party:['dewu','dewu']},{kind:'enemy',x:11,y:6,party:['dewu','chonchon']}]}));
{const _ul=unlock;unlock=function(x,y){const r=_ul.apply(this,arguments);if(CUR==='kw_pilwa'&&x===15&&grid[y][x]!=='L'){S.flags.kw_pilwa_in=1;persist()}return r}}
{const _ld=loadMap;loadMap=function(id){const r=_ld.apply(this,arguments);
  if(id==='kw_pilwa'&&!S.flags.kw_pilwa_hint){S.flags.kw_pilwa_hint=1;persist();
    setTimeout(()=>say([N('El granero huele a trigo y a ratón. Hay dos puertas con candado, y sacos tirados por todas partes. En las paredes, agujeros chicos que se pierden en lo oscuro.','The granary smells of wheat and of mouse. There are two padlocked doors, and sacks lying everywhere. In the walls, small holes that vanish into the dark.')]),400)}
  return r}}
const KW_PILE=[{at:'30,2',k:'kw_p1',n:5,ok:'kechu'},{at:'14,6',k:'kw_p2',n:8,ok:'pura'},{at:'32,9',k:'kw_p3',n:12,ok:'mari epu'}];
const KW_NUM=['kiñe','epu','küla','meli','kechu','kayu','regle','pura','aylla','mari','mari kiñe','mari epu','mari küla'];
function kwPile(i){return()=>{const F=S.flags,P0=KW_PILE[i];
  const bars='▮'.repeat(P0.n);
  if(!F.kw_count||F[P0.k])return say([N('Un montón de gavillas atadas: '+bars,'A pile of tied sheaves: '+bars)]);
  const wrong=[P0.n-2,P0.n+1].map(n=>KW_NUM[n-1]);
  say([N('Cuentas las gavillas: '+bars,'You count the sheaves: '+bars)],()=>kyAsk3({m:'___ kachilla',es:'¿Cuántas son?',en:'How many are there?'},[[P0.ok,'',''],[wrong[0],'',''],[wrong[1],'','']],P0.ok,
    {_:['Cuéntalas otra vez, de una en una: kiñe, epu, küla...','Count them again, one by one: kiñe, epu, küla...']},
    ()=>{F[P0.k]=1;F.kw_piles=(F.kw_piles||0)+1;persist();say([L(S.name,P0.ok[0].toUpperCase()+P0.ok.slice(1)+' kachilla.','',''),praise(),N('('+F.kw_piles+'/3)','('+F.kw_piles+'/3)')])}))}}
function kwThreshTalk(){const F=S.flags;
  if(F.kw_count_done)return say([L('Kalfüleo','Epu mari kechu! Kimiyu ta.','¡Veinticinco! Los dos sabemos contar.','Twenty-five! The two of us know how to count.')]);
  if(!F.kw_count){F.kw_count=1;persist();
    return say([L('Kalfüleo','Mari mari! Kachilla ngünenkaenew...','¡Hola! El trigo me engañó...','Hello! The wheat has tricked me...'),
      N('Un hombre grande, cubierto de paja, sentado en el suelo junto a la era de la trilla. «Conté las gavillas tres veces y cada vez me salió un número distinto. Hay tres montones: uno junto al camino del norte, otro al lado de este fuego, otro al fondo del trigal, al este. ¿Me los cuentas? En nuestra lengua, que en la otra me confundo.»','A big man covered in straw, sitting on the ground by the threshing floor. "I counted the sheaves three times and got a different number each time. There are three piles: one by the north road, one beside this fire, one at the far end of the wheat, to the east. Will you count them for me? In our language; in the other one I get muddled."')])}
  if((F.kw_piles||0)<3)return say([L('Kalfüleo','Tunten?','¿Cuántos?','How many?'),N('('+(F.kw_piles||0)+'/3)','('+(F.kw_piles||0)+'/3)')]);
  say([N('Le dices los tres montones: kechu, pura, mari epu. Kalfüleo cuenta con los dedos y se le acaban.','You tell him the three piles: kechu, pura, mari epu. Kalfüleo counts on his fingers and runs out of them.'),L('Kalfüleo','Kom, tunten?','En total, ¿cuántas?','Altogether, how many?')],
    ()=>kyAsk3({m:'Kechu + pura + mari epu = ___',es:'Súmalas.',en:'Add them up.'},[['epu mari kechu','',''],['küla mari','',''],['epu mari meli','','']],'epu mari kechu',
      {_:['Cinco y ocho son trece; y doce más...','Five and eight are thirteen; and twelve more...']},
      ()=>{F.kw_count_done=1;S.gold+=50;S.items.kofke=(S.items.kofke||0)+3;persist();sfx('lvl');
        say([L(S.name,'Epu mari kechu.','Veinticinco.','Twenty-five.'),L('Kalfüleo','Epu mari kechu! Fey ta.','¡Veinticinco! Eso es.','Twenty-five! That\'s it.'),N('Te da tres kofke todavía calientes y cincuenta ngülliw. «Mari kofke ngelay, pero kom kofke küme ngey», se ríe.','He gives you three kofke still warm and fifty ngülliw. "It isn\'t ten loaves, but every loaf is good," he laughs.')])}))}
MAPS.kw_kellu.signs=Object.assign({},MAPS.kw_kellu.signs,{'30,2':kwPile(0),'14,6':kwPile(1),'32,9':kwPile(2)});
MAPS.kw_kellu.ents=(MAPS.kw_kellu.ents||[]).concat([{id:'kw_thresh',kind:'npc',look:'walker',x:12,y:5,dir:'down',fixed:1,req:'ky_walung',talk:()=>kwThreshTalk(),bub:['Tunten?','Kachilla...']}]);
/* the mystery, clue 3: Nawel's mother */
{const _nt=kwNukeTalk;kwNukeTalk=function(){const F=S.flags;
  if((F.mys1||F.mys2)&&F.ky_nawel&&!F.mys3){F.mys3=1;persist();
    return say([N('Le muestras a la madre de Nawel el nudo rojo y negro. Lo reconoce enseguida.','You show Nawel\'s mother the red and black knot. She recognizes it at once.'),
      L('Nawel ñi ñuke','Dungunolu papay ñi trarin.','Es el nudo de la anciana que no habla.','It is the knot of the old woman who does not speak.'),
      N('«Nadie sabe su nombre. Vive sola; en verano sube a la veranada con los animales. Cada niño que nace en el lof recibe un cordón de ella, con ese nudo. Nunca dice nada: llega, lo amarra, y se va.»','"No one knows her name. She lives alone; in summer she goes up to the veranada with the animals. Every child born in the lof gets a cord from her, with that knot. She never says anything: she comes, ties it, and goes."'),
      N('Nawel se sube la manga. En la muñeca tiene un cordón igual, gastado de tantos años.','Nawel pushes up his sleeve. On his wrist is the same cord, worn from so many years.'),
      L('Nawel','Iñche ka.','Yo también.','Me too.'),
      N('Liwen no dice nada. Se queda mirando el cordón de Nawel mucho rato.','Liwen says nothing. She looks at Nawel\'s cord for a long time.')])}
  return _nt.apply(this,arguments)}}

/* ============================================================ WALÜNG II · the crag and the old herder ============================================================ */
MAPS.kw_pewen.edges=Object.assign({},MAPS.kw_pewen.edges,{up:{to:'kw_manke',x:8,y:12}});
const KW_FACE=[{at:'29,8',w:'liwen',d:['Una cara tallada mirando al este, con los ojos recién abiertos.','A carved face looking east, its eyes just opened.']},
  {at:'16,2',w:'rangi antü',d:['Una cara tallada mirando hacia arriba, con la boca abierta, como si respirara calor.','A carved face looking straight up, its mouth open, as if breathing heat.']},
  {at:'3,6',w:'konün antü',d:['Una cara tallada mirando al oeste, con los ojos medio cerrados.','A carved face looking west, its eyes half closed.']},
  {at:'12,11',w:'pun',d:['Una cara tallada mirando al suelo, con los ojos cerrados.','A carved face looking at the ground, its eyes closed.']}];
function kwFace(i){return()=>{const F=S.flags,f=KW_FACE[i];
  if(F.kw_faces_done)return say([N(f.d[0]+' La roca todavía está tibia.',f.d[1]+' The rock is still warm.')]);
  const step=F.kw_face||0;
  if(!F.kw_face_hint){F.kw_face_hint=1;persist();say([N('En la roca, sobre las cuatro caras, hay una línea tallada: «Kiñe antü: liwen, rangi antü, konün antü, pun.»','On the rock, above the four faces, a line is carved: "Kiñe antü: liwen, rangi antü, konün antü, pun."'),N('Un día: la mañana, el mediodía, la puesta del sol, la noche.','One day: morning, noon, sunset, night.')])}
  if(i===step){F.kw_face=step+1;persist();sfx('ok');
    if(F.kw_face>=4){F.kw_faces_done=1;persist();return say([N(f.d[0],f.d[1]),N('La cara se calienta bajo tu mano. Las cuatro brillan un momento, juntas: '+KW_FACE.map(x=>x.w).join(', ')+'. Arriba, en el nido de ramas del centro, algo grande se acomoda.','The face warms under your hand. All four glow for a moment, together: '+KW_FACE.map(x=>x.w).join(', ')+'. Up in the nest of branches in the middle, something big settles in.')])}
    return say([N(f.d[0],f.d[1]),N('La cara se calienta bajo tu mano: «'+f.w+'». ('+F.kw_face+'/4)','The face warms under your hand: "'+f.w+'". ('+F.kw_face+'/4)')])}
  F.kw_face=0;persist();sfx('bad');
  say([N(f.d[0],f.d[1]),N('La roca sigue fría. Las otras caras se enfrían también: hay que empezar otra vez, por donde empieza el día.','The rock stays cold. The other faces go cold too: you have to start again, where the day begins.')])}}
kyMap('kw_manke',Object.assign({},KYWL,{name:'Mañke ñi kura',g:{es:'La roca del cóndor',en:'The condor\'s crag'},bg:'mount',pal:'nagche',trees:'pewen',
  edges:{down:{to:'kw_pewen',x:8,y:1}},chests:{'32,1':'piwke'},
  signs:{'29,8':kwFace(0),'16,2':kwFace(1),'3,6':kwFace(2),'12,11':kwFace(3)},
  sbt:{t:['17,5','18,5','19,5','17,6','18,6','19,6'],boss:'fmanke',flag:'ky_sb12',req:'kw_faces_done'},
  ents:[{kind:'enemy',x:24,y:5,party:['trawko','trawko']},{kind:'enemy',x:6,y:9,party:['kowek','trawko','chonchon']}]}));
function kwHerderTalk(){const F=S.flags;
  if(F.kw_herder_done)return say([L('Kurümañ','Tañi chaw ñi pichun... petu müley tañi ruka mew.','La pluma de mi padre... todavía está en mi ruka.','My father\'s feather... it is still in my ruka.')]);
  if(F.kw_herder2&&F.kw_feather){F.kw_herder_done=1;S.gold+=60;persist();sfx('lvl');
    return say([N('Le das la pluma negra con la punta blanca que encontraste en el nido. Kurümañ la toma con las dos manos.','You give him the black feather with the white tip that you found in the nest. Kurümañ takes it in both hands.'),
      L('Kurümañ','Tañi chaw feyti kura mew pürakefuy. Iñche ka, kuyfi.','Mi padre subía a esa roca. Yo también, antes.','My father used to climb that rock. So did I, long ago.'),N('Te da sesenta ngülliw y se queda mirando la pluma.','He gives you sixty ngülliw and stays looking at the feather.')])}
  if(F.kw_herder2)return say([L('Kurümañ','Mañke ñi kura mew, wenu püle.','En la roca del cóndor, hacia arriba.','At the condor\'s crag, up above.'),N('«Al norte de la veranada. El nido está en el medio de la roca.»','"North of the veranada. The nest is in the middle of the rock."')]);
  if(!F.kw_herder2){const first=!F.kw_herder;F.kw_herder=1;persist();
    return say([L('Kurümañ',first?'Mari mari. Iñche pürawelan.':'Iñche pürawelan.',first?'Buenas. Yo ya no subo.':'Yo ya no subo.',first?'Hello. I no longer climb.':'I no longer climb.'),
      N('Un pastor muy viejo, sentado en una piedra con las rodillas envueltas en un poncho. «Arriba, en la roca del cóndor, mi padre dejó una pluma en el nido, para que el mañke lo conociera. Yo ya no puedo subir a buscarla.»','A very old herder, sitting on a stone with his knees wrapped in a poncho. "Up on the condor\'s crag, my father left a feather in the nest, so the condor would know him. I can no longer climb up for it."')],
      ()=>kyAsk3({m:'Kurümañ ___',es:'Cuéntale a Nawel: «Kurümañ ya no sube».',en:'Tell Nawel: "Kurümañ no longer climbs".'},[['pürawelay','ya no sube','no longer climbs'],['pürawelan','ya no subo','I no longer climb'],['pürakey','suele subir','usually climbs']],'pürawelay',
        {pürawelan:['Pürawelan es «yo ya no subo». Hablas de él: -y.','Pürawelan is "I no longer climb". You are talking about him: -y.'],pürakey:['Pürakey es lo que suele hacer. Lo que ya no hace: -we-la-.','Pürakey is what he usually does. What he no longer does: -we-la-.']},
        ()=>{sfx('ok');say([L(S.name,'Kurümañ pürawelay.','Kurümañ ya no sube.','Kurümañ no longer climbs.'),L('Nawel','Eymi ka?','¿Y tú?','And you?')],
          ()=>kyAsk3({m:'Iñche ___',es:'Dile que tú todavía subes.',en:'Tell him you still climb.'},[['petu püran','todavía subo','I still climb'],['pürawelan','ya no subo','I no longer climb'],['pürawelay','ya no sube','he no longer climbs']],'petu püran',
            {_:['-we-la- es «ya no». «Todavía» es petu, y el verbo sin -la-.','-we-la- is "no longer". "Still" is petu, and the verb without -la-.']},
            ()=>{F.kw_herder2=1;persist();sfx('lvl');say([L(S.name,'Iñche petu püran.','Yo todavía subo.','I still climb.'),praise(),L('Kurümañ','Fey mew, mañke ñi kura mew amuaimi.','Entonces vas a ir a la roca del cóndor.','Then you will go to the condor\'s crag.')])}))}))}
}
MAPS.kw_pewen.ents=(MAPS.kw_pewen.ents||[]).concat([{id:'kw_herder',kind:'npc',look:'elder',x:22,y:7,dir:'down',fixed:1,talk:()=>kwHerderTalk(),bub:['Pürawelan.','Mañke...']}]);
/* the mystery, clue 4: the empty shelter */
function kwShelter(){const F=S.flags;
  if(!F.mys3)return say([N('Un refugio chico de ramas de pewen, vacío. Del techo cuelgan muchos cordones, rojos y negros.','A small shelter of pewen branches, empty. Many cords hang from its roof, red and black.')]);
  if(!F.mys4){F.mys4=1;persist();sfx('pick')}
  say([N('El refugio de la anciana que no habla. Está vacío, pero el fuego de la entrada todavía tiene brasas. Del techo cuelgan decenas de cordones rojos y negros, cada uno con su nudo, cada uno con una cuenta o una piedrita distinta: uno por cada niño del lof.','The shelter of the old woman who does not speak. It is empty, but the fire at the entrance still has embers. Dozens of red and black cords hang from the roof, each with its knot, each with a different bead or pebble: one for every child of the lof.'),
    N('En una piedra plana, junto a la cama de pieles, alguien talló un remolino. Lo conoces: es el remolino de la piedra del río, la que te llevó a la noche del juramento.','On a flat stone, beside the bed of skins, someone has carved a whirlpool. You know it: it is the whirl of the river stone, the one that took you to the night of the oath.'),
    L('Liwen','...','...','...'),N('Liwen no dice nada. Toca el remolino con la punta de los dedos, y sale del refugio antes que tú.','Liwen says nothing. She touches the whirl with her fingertips, and leaves the shelter before you do.')])}
MAPS.kw_pewen.signs=Object.assign({},MAPS.kw_pewen.signs,{'6,5':()=>kwShelter()});

/* ---------- quests, secrets, master ---------- */
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);
  const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(F.kw_count&&!F.kw_count_done)Q('Kalfüleo · '+(F.kw_piles||0)+'/3',0,'Cuenta los tres montones de gavillas en los trigales.','Count the three piles of sheaves in the wheat fields.');
  if(F.kw_herder&&!F.kw_herder_done)Q('Kurümañ',0,F.kw_feather?'Llévale la pluma al pastor viejo de la veranada.':'La pluma del padre de Kurümañ, en la roca del cóndor, al norte de la veranada.',F.kw_feather?'Take the feather to the old herder at the veranada.':'Kurümañ\'s father\'s feather, on the condor\'s crag, north of the veranada.');
  return ls}}
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments);const F=S.flags;const n=['mys1','mys2','mys3','mys4'].filter(k=>F[k]).length;
  const l=ls.find(x=>/Kiñe trarin\?/.test(x.m||''));if(l&&n>2)l.m='▶ Kiñe trarin? · '+n;return ls}}
if(typeof KS_LIST!=='undefined'){KS_LIST['Walüng I'].push(()=>S.flags.ky_sb11,()=>S.flags['t:kw_pilwa:20,1'],()=>S.flags['t:kw_pilwa:16,9'],()=>S.flags.kw_count_done);
  KS_LIST['Walüng II'].push(()=>S.flags.ky_sb12,()=>S.flags['t:kw_manke:32,1'],()=>S.flags.kw_herder_done)}
setTimeout(()=>{if(typeof MCHK==='undefined')return;const i=MCHK.findIndex(c=>c.m==='Kuyfi · Walüng II · Fitruñ');const at=i>=0?i+1:MCHK.length;
  const b=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1'];
  MCHK.splice(at,0,{m:'Kuyfi · Walüng · granero',es:'El granero y Kalfüleo',en:'The granary and Kalfüleo',lvl:18,at:['kw_kellu',21,6],set:b},
    {m:'Kuyfi · Walüng · Fütra dewü',es:'Prueba: el gran ratón',en:'Test: the great mouse',lvl:18,at:['kw_pilwa',17,5],set:b,fight:['fdewu']},
    {m:'Kuyfi · Walüng · roca del cóndor',es:'La roca del cóndor y Kurümañ',en:'The condor\'s crag and Kurümañ',lvl:20,at:['kw_manke',8,12],set:b.concat(['kywal1d'])},
    {m:'Kuyfi · Walüng · Fütra mañke',es:'Prueba: el gran cóndor',en:'Test: the great condor',lvl:20,at:['kw_manke',18,7],set:b.concat(['kywal1d']),fight:['fmanke']})},0);

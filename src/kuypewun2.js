/* ============================================================
   KUYFI MAPU · PEWÜN, MORE TO FIND (Dec 12, Brandon: "flesh out the existing regions")
   Pewün I
     - Menoko, the spring wetland east of the wet forest (new map), and the coypu's lodge on its island (new map):
       three logs onto three plates open the gnawed gate; behind it sleeps Fütra koypu (secret wekufü, ky_sb9).
     - Ñamku, Antünao's apprentice: "what does spring say?" Three signs in the wetland (frogs, swallows, the first flower),
       each told with -ke- (what usually happens). Then he tries his own -pe.
   Pewün II
     - The flowering meadow north of Trafkintuwe (new map): three closed flowers, each wants different weather (-pe).
       When all three are open, Fütra pinda comes to drink (secret wekufü, ky_sb10).
     - The messenger: Wenumañ (coast) and Ayllapan (meadow) will not speak to each other. You carry what each will give:
       "X eluaeymew" (X will give you).
   The mystery that runs through the seasons (the silent woman), first two clues:
     - Pewün I: an old cord tied to the reeds of the wetland, faded red and black, knotted like Ayün's.
     - Pewün II: on the coast, an old woman who does not speak looks at you for a long time and gives you a knot of cord.
   Placeholder art for the two wekufü until Gemini's sprites come (tinted from existing ones).
   ============================================================ */

/* ---------- the two secret wekufü ---------- */
Object.assign(KY_ART,{fkoypu:{src:'nguruvilu',hue:25,sat:.55,br:.85,k:1.5},fpinda:{src:'trawko',hue:110,sat:1.5,br:1.25,k:1.3}});
Object.assign(ET,{
  fkoypu:{name:'Fütra koypu',hp:230,atk:12,xp:240,gold:[110,110],boss:true,bs:96,secret:1,spres:1,walk:1,gdy:11},   // Dec 20: it walks; feet down on the ground, no hovering
  fpinda:{name:'Fütra pinda',hp:200,atk:10,xp:240,gold:[110,110],boss:true,bs:80,secret:1,fly:1,spres:1}});
Object.assign(KY_HABIT,{fkoypu:{r:'umawtu',pre:'Lolo mew ',es:'En su madriguera suele dormir.',en:'It usually sleeps in its lodge.'},
  fpinda:{r:'nagtu',pre:'Rayen mew ',es:'Suele bajar a las flores.',en:'It usually comes down to the flowers.'}});
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const pt=B.pt;
  if(e.t==='fkoypu'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0){const h=18;e.hp=Math.min(e.max,e.hp+h);if(pt&&pt.hp>0)pt.hp=Math.max(1,pt.hp-Math.round(ET.fkoypu.atk*.8));
      fx.push('Fütra koypu roe el borde de la orilla: el agua entra de golpe y moja a '+(pt?pt.name:'todos')+', y él se come las raíces (+'+h+').');fxe.push('Fütra koypu gnaws the edge of the bank: the water rushes in over '+(pt?pt.name:'everyone')+', and it eats the roots (+'+h+').');hitsFx.push(()=>{B.shake=6;sfx('bad')});return true}
    return false}
  if(e.t==='fpinda'){hitP(e,.65,{es:' pica, rapidísimo',en:' stabs, very fast'});hitP(e,.65,{es:' vuelve a picar antes de que lo veas',en:' stabs again before you see it'});hitsFx.push(()=>sfx('bad'));return true}
  return _act.apply(this,arguments)}}
{const _sbw=sbossWake;sbossWake=function(sb){
  const pre={fkoypu:[N('Detrás de la reja roída, sobre un colchón de juncos, duerme un koypu del tamaño de un buey. Los dientes, naranjas como brasas, le salen por encima del labio.','Behind the gnawed gate, on a bed of reeds, sleeps a coypu the size of an ox. Its teeth, orange as embers, stick out over its lip.'),L('Liwen','Fütra koypu! Inaltulelu lewfü itrofill ikey. Kewayayu!','¡El gran koypu! Se come todo lo que crece a la orilla del río. ¡Pelearemos los dos!','The great coypu! It eats everything along the river. The two of us will fight!')],
    fpinda:[N('Las tres flores abiertas zumban. Algo baja tan rápido que solo se ve un brillo verde: un pinda grande como un cóndor, con el pico como una lanza.','The three open flowers hum. Something comes down so fast that all you see is a green flash: a hummingbird as big as a condor, its beak like a spear.'),L('Liwen','Fütra pinda! Kewayayu!','¡El gran picaflor! ¡Pelearemos los dos!','The great hummingbird! The two of us will fight!')]}[sb.boss];
  if(!pre)return _sbw.apply(this,arguments);say(pre,()=>startBattle([sb.boss],{boss:1,sflag:sb.flag}))}}
{const _eb=endBattle;endBattle=function(how){const sf=B&&B.o&&B.o.sflag;if(how==='win'&&(sf==='ky_sb9'||sf==='ky_sb10')){S.gold+=70;S.items.lawen=(S.items.lawen||0)+2}return _eb.apply(this,arguments)}}

/* ============================================================ PEWÜN I · the wetland ============================================================ */
MAPS.kv_mawida.edges=Object.assign({},MAPS.kv_mawida.edges,{right:{to:'kv_menoko',x:1,y:7}});
const KV_SIGN=[
  {at:'4,3',k:'kv_sg1',v:'ülkantu',ok:'ülkantukey',es:'Pewün mew, llüngki ___',a:['En primavera, las ranas cantan (siempre).','In spring, the frogs sing (always).'],
   d:['Una poza llena de ranas verdes, todas cantando a la vez. Así es cada primavera.','A pool full of green frogs, all singing at once. That is how it is every spring.'],
   o:[['ülkantukey','suelen cantar','usually sing'],['ülkantuy','cantó (una vez)','sang (once)'],['ülkantulay','no cantó','did not sing']]},
  {at:'7,11',k:'kv_sg2',v:'wiño',ok:'wiñokey',es:'Pewün mew, pillmaykeñ ___',a:['En primavera, las golondrinas vuelven (siempre).','In spring, the swallows come back (always).'],
   d:['En un poste viejo hay barro pegado: nidos de golondrina. Ya están de vuelta, como cada año.','There is mud stuck to an old post: swallows\' nests. They are back already, like every year.'],
   o:[['wiñokey','suelen volver','usually come back'],['wiñoy','volvió (una vez)','came back (once)'],['wiñoaimi','volverás','you will come back']]},
  {at:'13,2',k:'kv_sg3',v:'tripa',ok:'tripakey',es:'Pewün mew, rayen ___',a:['En primavera, salen las flores (siempre).','In spring, the flowers come out (always).'],
   d:['En el islote de juncos se abrió la primera flor del año: chica, amarilla, sola.','On the reed islet the first flower of the year has opened: small, yellow, alone.'],
   o:[['tripakey','suelen salir','usually come out'],['tripay','salió (una vez)','came out (once)'],['tripalay','no salió','did not come out']]}];
function kvSign(i){return()=>{const F=S.flags,G0=KV_SIGN[i];
  if(!F.kv_appr||F[G0.k])return say([N(G0.d[0],G0.d[1])]);
  say([N(G0.d[0],G0.d[1]),N('Ñamku quiere saber qué dice la primavera: lo que pasa siempre, cada año. Para eso, -ke-.','Ñamku wants to know what spring says: what always happens, every year. For that, -ke-.')],
    ()=>kyAsk3({m:G0.es,es:G0.a[0],en:G0.a[1]},G0.o,G0.ok,{_:['Eso es una vez, o lo que no pasó. Lo que pasa cada primavera: -ke-.','That is once, or what did not happen. What happens every spring: -ke-.']},
      ()=>{F[G0.k]=1;F.kv_signs=(F.kv_signs||0)+1;persist();say([L(S.name,G0.es.replace('___',G0.ok)+'.','',''),praise(),N('Lo guardas para contárselo a Ñamku. ('+F.kv_signs+'/3)','You keep it to tell Ñamku. ('+F.kv_signs+'/3)')])}))}}
function kvApprTalk(){const F=S.flags;
  if(F.kv_appr_done)return say([L('Ñamku','Antünao kimeltuafiñ pewün ñi dungu.','A Antünao le voy a enseñar lo que dice la primavera.','I am going to teach Antünao what spring says.'),N('Se ríe solo de lo que acaba de decir.','He laughs at what he has just said.')]);
  if(!F.kv_appr){F.kv_appr=1;persist();
    return say([L('Ñamku','Mari mari! Iñche Antünao reke ngenean.','¡Hola! Yo voy a ser como Antünao.','Hello! I am going to be like Antünao.'),
      N('Un niño flaco con una varilla de colihue que mueve como si mandara a las nubes. «Antünao dice que primero hay que saber qué dice la primavera. Lo que pasa siempre. Yo no sé escucharla.»','A thin boy with a colihue stick that he waves as if he were giving orders to the clouds. "Antünao says first you have to know what spring says. What always happens. I do not know how to listen to it."'),
      N('«En el menoko, al este del monte mojado, hay tres señales: las ranas, las golondrinas y la primera flor. ¿Me las traes?»','"In the menoko, east of the wet forest, there are three signs: the frogs, the swallows and the first flower. Will you bring them to me?"')])}
  if((F.kv_signs||0)<3)return say([L('Ñamku','Petu? Menoko mew.','¿Todavía no? En el menoko.','Not yet? In the menoko.'),N('('+(F.kv_signs||0)+'/3)','('+(F.kv_signs||0)+'/3)')]);
  say([N('Le cuentas las tres: «Pewün mew, llüngki ülkantukey. Pillmaykeñ wiñokey. Rayen tripakey.» Ñamku las repite moviendo la varilla, y después se queda callado.','You tell him the three: "Pewün mew, llüngki ülkantukey. Pillmaykeñ wiñokey. Rayen tripakey." Ñamku repeats them waving his stick, and then goes quiet.'),
    N('«Ahora yo. Si lo que pasa siempre es -ke-... ¿qué digo para pedir que pase?»','"Now me. If what always happens is -ke-... what do I say to ask for it to happen?"')],
    ()=>kyAsk3({m:'Antü ___!',es:'Ayúdalo a pedir que salga el sol:',en:'Help him ask for the sun to come out:'},[['antüpe','que haya sol','let the sun shine'],['antükey','suele haber sol','the sun usually shines'],['antüngey','hubo sol','the sun shone']],'antüpe',
      {_:['Para pedir que pase, -pe. -ke- es lo que pasa siempre.','To ask for it to happen, -pe. -ke- is what always happens.']},
      ()=>{F.kv_appr_done=1;S.gold+=50;persist();
        gainPiwke([L('Ñamku','Antüpe!','¡Que haya sol!','Let the sun shine!'),N('Justo entonces se abre un hueco en las nubes. Ñamku no se mueve, con la varilla en alto, como si hubiera sido él. Te da cincuenta ngülliw «por la clase» y un piwke de su abuela.','Just then a gap opens in the clouds. Ñamku does not move, his stick held high, as if it had been him. He gives you fifty ngülliw "for the lesson" and a piwke from his grandmother.')])}))}
MAPS.kv_kellu.ents=(MAPS.kv_kellu.ents||[]).concat([{id:'kv_appr',kind:'npc',look:'child',x:17,y:5,path:[[17,5],[20,5]],pause:100,req:'ky_pe',talk:()=>kvApprTalk(),bub:['Mawünpe!','Antüpe!']}]);
/* the mystery, first clue */
function kvOldCord(){const F=S.flags;
  if(!F.ky_oath_done)return say([N('Un cordón viejo, amarrado a los juncos, desteñido por el agua. Rojo y negro. Alguien lo ató con un nudo apretado, hace mucho.','An old cord tied to the reeds, faded by the water. Red and black. Someone tied it with a tight knot, long ago.')]);
  if(!F.mys1){F.mys1=1;persist();sfx('pick')}
  say([N('Un cordón viejo, amarrado a los juncos. Rojo y negro, desteñido. El tejido es el mismo que el del cordón que le diste a Ayün: el mismo dibujo, el mismo nudo.','An old cord tied to the reeds. Red and black, faded. The weave is the same as the cord you gave Ayün: the same pattern, the same knot.'),
    L('Liwen','Fey trarin... tañi chuchu ka feyti trarin dewmakefi.','Ese nudo... mi chuchu también hace ese nudo.','That knot... my chuchu ties that knot too.'),
    N('Liwen lo mira un momento más. «Se fue del lof cuando yo era muy chica», dice bajito. «No me acuerdo de su cara. Solo del nudo.» Y sigue caminando.','Liwen looks at it a moment longer. "She left the lof when I was very small," she says softly. "I do not remember her face. Only the knot." And she walks on.')],()=>{S.flags.ky_liwchu=1;persist()})}
const KVM={floor:'.',bg:'lagoon',pal:'nagforest',wxk:'pewun',trees:'koyam',era:'past',region:'pewun',song:'pew'};
kyMap('kv_menoko',Object.assign({},KVM,{name:'Menoko',g:{es:'El menoko, el humedal de la vertiente',en:'The menoko, the spring wetland'},
  edges:{left:{to:'kv_mawida',x:30,y:7}},stairs:{to:'kv_koypu',x:1,y:5},chests:{'2,2':'lawen1'},
  signs:{'4,3':kvSign(0),'7,11':kvSign(1),'13,2':kvSign(2),'22,11':()=>kvOldCord()},
  ents:[{kind:'enemy',x:5,y:9,party:['nguruvilu','kowek']},{kind:'enemy',x:27,y:11,party:['kuchifilu','tromu']},{kind:'enemy',x:31,y:5,party:['kowek','kowek','nguruvilu']}]}));
kyMap('kv_koypu',Object.assign({},KYD,{name:'Koypu ñi lolo',g:{es:'La madriguera del koypu',en:'The coypu\'s lodge'},pal:'nagcave',
  edges:{left:{to:'kv_menoko',x:26,y:7}},chests:{'20,1':'piwke','1,1':'murke2'},
  signs:{},
  sbt:{t:['17,4','17,5','17,6','18,4','18,5','18,6'],boss:'fkoypu',flag:'ky_sb9',req:'gate:kv_koypu'},
  ents:[{kind:'enemy',x:4,y:2,party:['nguruvilu','nguruvilu']},{kind:'enemy',x:12,y:2,party:['kuchifilu','kowek']}]}));
{const _ld=loadMap;loadMap=function(id){const r=_ld.apply(this,arguments);
  if(id==='kv_koypu'&&!S.flags['gate:kv_koypu']&&!S.flags.kv_koypu_hint){S.flags.kv_koypu_hint=1;persist();
    setTimeout(()=>say([N('Adentro huele a barro y a raíz mordida. Tres troncos roídos quedaron tirados en el suelo, y en el suelo hay tres losas lisas. Al fondo, una reja hecha de palos entrelazados.','Inside it smells of mud and gnawed root. Three gnawed logs lie on the floor, and in the floor there are three smooth slabs. At the back, a gate made of woven sticks.')]),400)}
  return r}}

/* ============================================================ PEWÜN II · the meadow ============================================================ */
const KF_FLOWER=[
  {at:'8,4',k:'kf_fl1',ok:'mawünpe',d:['Una flor cerrada, con la tierra alrededor seca y partida. Tiene sed.','A closed flower, the earth around it dry and cracked. It is thirsty.']},
  {at:'17,3',k:'kf_fl2',ok:'antüpe',d:['Una flor cerrada, fría, a la sombra de una nube que no se mueve. Tiene frío.','A closed flower, cold, in the shade of a cloud that does not move. It is cold.']},
  {at:'26,5',k:'kf_fl3',ok:'kürüftupe',d:['Una flor ya pasada, llena de semillas maduras que no caen: el aire está quieto.','A flower already past its bloom, full of ripe seeds that do not fall: the air is still.']}];
function kfFlower(i){return()=>{const F=S.flags,f=KF_FLOWER[i];
  if(F[f.k])return say([N('La flor está abierta. Zumba.','The flower is open. It hums.')]);
  say([N(f.d[0],f.d[1])],()=>kyAsk3({m:'___!',es:'¿Qué le pides al tiempo?',en:'What do you ask of the weather?'},[['mawünpe','que llueva','let it rain'],['antüpe','que haya sol','let the sun shine'],['kürüftupe','que sople el viento','let the wind blow']],f.ok,
    {_:['Mira otra vez lo que le falta a la flor.','Look again at what the flower is missing.']},
    ()=>{F[f.k]=1;F.kf_bloom=(F.kf_bloom||0)+1;if(F.kf_bloom>=3)F.kf_bloom3=1;persist();sfx('ok');
      say([L(S.name,f.ok[0].toUpperCase()+f.ok.slice(1)+'!','',''),N({mawünpe:'Cae una lluvia corta, solo sobre la flor. Se abre, roja.',antüpe:'La nube se corre. La flor se calienta y se abre, amarilla.',kürüftupe:'Sopla una ráfaga. Las semillas vuelan, y detrás de ellas se abre otra flor, blanca.'}[f.ok]+' ('+F.kf_bloom+'/3)'+(F.kf_bloom>=3?' En el centro del prado, algo zumba muy fuerte.':''),
        {mawünpe:'A short rain falls, only over the flower. It opens, red.',antüpe:'The cloud moves off. The flower warms and opens, yellow.',kürüftupe:'A gust blows. The seeds fly, and behind them another flower opens, white.'}[f.ok]+' ('+F.kf_bloom+'/3)'+(F.kf_bloom>=3?' In the middle of the meadow, something hums very loudly.':''))])}))}}
/* the messenger: Wenumañ (coast, at Trafkintuwe) and Ayllapan (the meadow) */
function kfMsgAsk(who,thing,thingEs,thingEn,done){kyAsk3({m:who+' kiñe '+thing+' ___',es:'Dile: «'+who+' te dará '+thingEs+'».',en:'Tell them: "'+who+' will give you '+thingEn+'".'},
  [['eluaeymew','te dará','will give you'],['eluafiy','le dará (a otro)','will give him/her'],['eluaeyu','te daré','I will give you']],'eluaeymew',
  {eluafiy:['Eluafiy es «le dará» a un tercero. Aquí da a quien te escucha: eluaeymew, «te dará».','Eluafiy is "will give" a third person. Here it is to the one listening to you: eluaeymew, "will give you".'],eluaeyu:['Eluaeyu es «yo te daré». No das tú: da '+who+'.','Eluaeyu is "I will give you". You are not the one giving: '+who+' is.']},done)}
function kfWenuTalk(){const F=S.flags;
  if(F.kf_msg_done)return say([L('Wenumañ','Ayllapan ka iñche, kiñe trafkintu dewmayu.','Ayllapan y yo hicimos un trafkintu.','Ayllapan and I made a trafkintu.'),N('Se ríe, avergonzado.','He laughs, embarrassed.')]);
  if(F.kf_msg2)return kfMsgAsk('Ayllapan','rayen','una flor','a flower',()=>{F.kf_msg_done=1;S.gold+=60;persist();sfx('lvl');
    say([L(S.name,'Ayllapan kiñe rayen eluaeymew.','Ayllapan te dará una flor.','Ayllapan will give you a flower.'),N('Wenumañ se queda callado mucho rato. «Doce años sin hablarnos por una red rota», dice al fin. «Iré yo.» Antes de irse te da sesenta ngülliw.','Wenumañ is silent for a long time. "Twelve years without speaking because of a torn net," he says at last. "I will go myself." Before he goes he gives you sixty ngülliw.')])});
  if(F.kf_msg1)return say([L('Wenumañ','Ayllapan mew amuaimi?','¿Vas a ir donde Ayllapan?','Will you go to Ayllapan?'),N('«En el prado de las flores, al norte.»','"In the meadow of flowers, to the north."')]);
  F.kf_msg1=1;persist();
  say([L('Wenumañ','Mari mari. Ayllapan kiñe challwa eluafiñ.','Buenas. A Ayllapan le daré un pescado.','Hello. To Ayllapan I will give a fish.'),
    N('Un pescador de la costa, con la red al hombro. «Pero yo no le hablo. Ni él a mí. Díselo tú. Está en el prado de las flores, al norte de aquí.»','A fisherman from the coast, his net on his shoulder. "But I do not speak to him. Nor he to me. You tell him. He is in the meadow of flowers, north of here."')])}
function kfAyllaTalk(){const F=S.flags;
  if(F.kf_msg_done)return say([L('Ayllapan','Wenumañ küpay. Kiñe challwa iyiñ.','Vino Wenumañ. Comimos un pescado.','Wenumañ came. We ate a fish.')]);
  if(F.kf_msg2)return say([L('Ayllapan','Wenumañ mew amuaimi?','¿Vas a ir donde Wenumañ?','Will you go to Wenumañ?')]);
  if(!F.kf_msg1)return say([L('Ayllapan','Mari mari.','Buenas.','Hello.'),N('Un hombre de la cordillera, cuidando sus colmenas entre las flores. No parece querer conversar.','A man from the mountains, tending his hives among the flowers. He does not seem to want to talk.')]);
  say([N('Ayllapan te mira de reojo cuando nombras a Wenumañ.','Ayllapan glances at you sideways when you name Wenumañ.')],()=>kfMsgAsk('Wenumañ','challwa','un pescado','a fish',()=>{F.kf_msg2=1;persist();
    say([L(S.name,'Wenumañ kiñe challwa eluaeymew.','Wenumañ te dará un pescado.','Wenumañ will give you a fish.'),
      L('Ayllapan','...Iñche ka kiñe rayen eluafiñ. Fey pinge.','...Yo también le daré una flor. Díselo.','...I will give him a flower too. Tell him so.')])}))}
const KFR={floor:'.',bg:'field',pal:'nagche',wxk:'traf',trees:'koyam',era:'past',region:'pewun',song:'pewLof'};
kyMap('kf_rayen',Object.assign({},KFR,{name:'Rayen lelfün',g:{es:'El prado de las flores',en:'The meadow of flowers'},
  edges:{down:{to:'kf_traf',x:16,y:1}},chests:{'2,12':'lawen1'},
  signs:{'8,4':kfFlower(0),'17,3':kfFlower(1),'26,5':kfFlower(2),'30,11':()=>say([N('Un poste con cintas. En una dice, con carbón: «Wenumañ ka Ayllapan». Alguien raspó la «ka».','A post with ribbons. On one, in charcoal: "Wenumañ ka Ayllapan". Someone scraped off the "ka".')])},
  sbt:{t:['15,6','16,6','17,6','18,6','16,7','17,7'],boss:'fpinda',flag:'ky_sb10',req:'kf_bloom3'},
  ents:[{id:'kf_aylla',kind:'npc',look:'elder2',x:21,y:10,dir:'down',fixed:1,talk:()=>kfAyllaTalk(),bub:['...','Rayen.']},
    {kind:'enemy',x:6,y:10,party:['kowek','trawko']},{kind:'enemy',x:28,y:2,party:['trawko','trawko']}]}));
MAPS.kf_traf.edges=Object.assign({},MAPS.kf_traf.edges,{up:{to:'kf_rayen',x:16,y:12}});
MAPS.kf_traf.ents=(MAPS.kf_traf.ents||[]).concat([{id:'kf_wenu',kind:'npc',look:'fisher',x:28,y:8,dir:'left',fixed:1,req:'ky_koyla',talk:()=>kfWenuTalk(),bub:['Challwa!','...']}]);
/* the mystery, second clue: the woman who does not speak */
function kfSilentTalk(){const F=S.flags;if(F.mys2)return;F.mys2=1;persist();sfx('pick');
  say([N('Una anciana, sola en la orilla, mirando el mar. Cuando te acercas se da vuelta y te mira. Te mira mucho rato, como se mira a alguien que uno conoció hace muchísimo tiempo.','An old woman, alone on the shore, looking at the sea. When you come near she turns and looks at you. She looks at you for a long time, the way one looks at someone one knew a very long time ago.'),
    L(S.name,'Mari mari, papay. Chumleimi?','Buenas, abuela. ¿Cómo está?','Hello, grandmother. How are you?'),
    N('No contesta. Abre la boca, y la vuelve a cerrar. Después te toma la mano, te deja algo en la palma y te cierra los dedos encima.','She does not answer. She opens her mouth, and closes it again. Then she takes your hand, leaves something in your palm and closes your fingers over it.'),
    N('Un nudo de cordón, rojo y negro. Cuando levantas la vista, ella ya se va caminando por la arena, despacio, hacia el sur.','A knot of cord, red and black. When you look up, she is already walking away along the sand, slowly, toward the south.')],()=>loadMap(CUR,P.x,P.y,true))}
MAPS.kf_lafken.ents=(MAPS.kf_lafken.ents||[]).concat([{id:'kf_silent',kind:'npc',look:'kuku',fem:1,x:8,y:5,dir:'left',fixed:1,req:'ky_koyla',flag:'mys2',talk:()=>kfSilentTalk(),bub:['...']}]);

/* ---------- quests, secrets, master ---------- */
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);
  const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(F.kv_appr&&!F.kv_appr_done)Q('Ñamku · '+(F.kv_signs||0)+'/3',0,'Las tres señales de la primavera, en el menoko al este del monte mojado.','The three signs of spring, in the menoko east of the wet forest.');
  if(F.kf_msg1&&!F.kf_msg_done)Q('Wenumañ, Ayllapan',0,'Lleva lo que cada uno le dará al otro: la costa, el prado de las flores.','Carry what each will give the other: the coast, the meadow of flowers.');
  if(F.mys1||F.mys2)Q('Kiñe trarin?',0,'Un nudo rojo y negro, el mismo de Ayün. ¿Quién los ata?','A red and black knot, the same as Ayün\'s. Who ties them?');
  return ls}}
if(typeof KS_LIST!=='undefined'){KS_LIST['Pewün I'].push(()=>S.flags.ky_sb9,()=>S.flags['t:kv_menoko:2,2'],()=>S.flags['t:kv_koypu:20,1'],()=>S.flags['t:kv_koypu:1,1'],()=>S.flags.kv_appr_done);
  KS_LIST['Pewün II'].push(()=>S.flags.ky_sb10,()=>S.flags['t:kf_rayen:2,12'],()=>S.flags.kf_msg_done)}
setTimeout(()=>{if(typeof MCHK==='undefined')return;const i=MCHK.findIndex(c=>c.m==='Kuyfi · Pewün II · Koylatufe');const at=i>=0?i+1:MCHK.length;
  const b=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2'];
  MCHK.splice(at,0,{m:'Kuyfi · Pewün · menoko',es:'El menoko y la madriguera del koypu',en:'The menoko and the coypu\'s lodge',lvl:16,at:['kv_menoko',1,7],set:b},
    {m:'Kuyfi · Pewün · Fütra koypu',es:'Prueba: el gran koypu',en:'Test: the great coypu',lvl:16,at:['kv_koypu',17,5],set:b,fight:['fkoypu']},
    {m:'Kuyfi · Pewün · prado',es:'El prado de las flores',en:'The meadow of flowers',lvl:17,at:['kf_rayen',16,12],set:b},
    {m:'Kuyfi · Pewün · Fütra pinda',es:'Prueba: el gran picaflor',en:'Test: the great hummingbird',lvl:17,at:['kf_rayen',16,12],set:b,fight:['fpinda']})},0);

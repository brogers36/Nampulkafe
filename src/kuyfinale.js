/* ============================================================
   KUYFI MAPU · THE FINALE, STAGES 1-2 (Dec 12; docs/finale-plan.md)
   1. Kom ül, the whole song. On the storm hills, where Weda Awkiñ fell, the sky stays torn. Nawel stays in his own time
      (Brandon, Dec 12): his goodbye (pewkallal, and -n against -aiñ: he stays, you two go). Then the three of you sing
      (ülkantuaiñ, Nawel from this side), the eight instruments sound together, and the barrier into the very old time opens.
      Far off, something pulls the rings of the sworn oaths away, forward in time (the anchor: stage 3 makes it plain).
   2. Tromü mapu, the land of the very old time, long before Kallfüray, when the forgetting was only weather: a fog that
      came and went. An old man loses a word in it for a moment and gets it back. In a ring of stones the fog first holds
      together: Wüne tromü, the first form. It has no voice of its own yet (Wewpin meets silence), and being fog it keeps
      changing its shape in battle (it walks, it flies, it thins to a veil). The whole song, sung in battle, undoes it.
   What follows (the pull into the future, the passage between times) is still to be built: stage 3.
   Placeholder art (Game 1 figures re-tinted) until Gemini's: docs/gemini_prompts_final.txt.
   ============================================================ */

/* ---------------- 1. Kom ül: Nawel's goodbye and the barrier ---------------- */
function kfBarrier(){const F=S.flags;
  if(F.ky_barrier)return;
  say([N('Sobre la cumbre, la tormenta sigue abierta. Por el hueco entre las nubes no se ve cielo: se ve agua quieta, o niebla, o tiempo.','Over the summit the storm is still torn open. Through the gap in the clouds there is no sky: there is still water, or fog, or time.'),
    L('Liwen','Kom ül ngey. Ülkantuaiñ.','Es todo el canto. Vamos a cantar.','It is the whole song. We will sing.'),
    N('Nawel no se acerca. Se queda donde está, con la honda enrollada en la mano y el cordón rojo y negro en la muñeca.','Nawel does not come closer. He stays where he is, the sling coiled in his hand and the red and black cord on his wrist.'),
    L('Nawel','Iñche mülekayan faw.','Yo me voy a quedar aquí.','I am going to stay here.'),
    N('«Mi papá no volvió de la veranada. Si yo también me voy, mi ñuke y mi laku se quedan solos con el invierno. Ustedes vayan. Yo canto desde este lado.»','"My father did not come back from the summer pasture. If I go too, my ñuke and my laku are left alone with the winter. You two go. I will sing from this side."'),
    L('Liwen','Nawel...','Nawel...','Nawel...'),
    N('Busca en su bolsita y te pone en la mano una piedra de honda, lisa, del río de los trigales.','He searches in his little pouch and puts a sling stone in your hand, smooth, from the river of the wheat fields.'),
    L('Nawel','Kiñe kura eluaeyu.','Te daré una piedra.','I will give you a stone.')],()=>
    kyAsk({m:'___',es:'Despídete de Nawel',en:'Say goodbye to Nawel'},[['pewkallal','hasta pronto, nos vemos','see you, goodbye'],['amuaiñ','vamos todos','let\'s all go'],['mülekayan','yo me quedaré','I will stay']],'pewkallal',
      {amuaiñ:['-aiñ es «todos nosotros», y Nawel se queda. Despídete de él.','-aiñ is "all of us", and Nawel is staying. Say goodbye to him.'],_:['-n es «yo». El que se queda es él, no tú.','-n is "I". The one who stays is him, not you.']},
      ()=>{F.ky_nawel_stay=1;persist();
        say([L(S.name,'Pewkallal, Nawel.','Hasta pronto, Nawel.','See you, Nawel.'),L('Nawel','Pewkallal!','¡Hasta pronto!','See you!'),
          N('Se ríe, aunque le brillan los ojos. «Voy a contar el epew de ustedes dos al lado del fuego. Y lo voy a contar bien, con -rke-, porque no lo voy a ver.»','He laughs, though his eyes are bright. "I will tell the epew of you two by the fire. And I will tell it properly, with -rke-, because I will not see it."')],()=>kfSong())}))}
function kfSong(){const F=S.flags;
  say([N('Liwen pone los ocho en el suelo, en círculo: el kultrun, la pifilka, la trutruka, la kaskawilla, la trompe, el küllküll, la wada y el ñolkiñ. Nawel, desde el borde, levanta la mano.','Liwen sets the eight on the ground in a circle: the kultrun, the pifilka, the trutruka, the kaskawilla, the trompe, the küllküll, the wada and the ñolkiñ. Nawel, from the edge, raises his hand.'),
    L('Liwen','Kom!','¡Todos!','All of us!')],()=>
    kyAsk({m:'ülkantu___!',es:'«¡Cantemos todos!» (tú, Liwen y Nawel desde su lado)',en:'"Let\'s all sing!" (you, Liwen, and Nawel from his side)'},[['ülkantuaiñ','cantemos todos','let\'s all sing'],['ülkantuayu','cantemos los dos','let\'s sing, the two of us'],['ülkantun','canté','I sang']],'ülkantuaiñ',
      {ülkantuayu:['-ayu son dos. Nawel también canta, desde su lado: son tres.','-ayu is two. Nawel sings too, from his side: you are three.'],_:['-n eres tú solo. Este canto es de todos.','-n is you alone. This song belongs to everyone.']},
      ()=>{F.ky_barrier=1;persist();sfx('lvl');
        const l=L(S.name,'Ülkantuaiñ!','¡Cantemos todos!','Let\'s all sing!');l.fx=()=>{sfx('cast')};
        say([l,N('El kultrun marca el pulso y los otros siete entran uno detrás de otro, hasta que no se distingue cuál es cuál. Es un solo sonido, ancho como el valle. Por primera vez, el canto está entero.','The kultrun sets the pulse and the other seven come in one after another, until you cannot tell which is which. It is one sound, as wide as the valley. For the first time, the song is whole.'),
          {...N('El hueco en las nubes se abre como un ojo. Detrás no hay cielo: hay una niebla vieja, más vieja que todo.','The gap in the clouds opens like an eye. Behind it there is no sky: there is an old fog, older than everything.'),fx:()=>kzPan('ilu_barrier')},
          N('Y muy lejos, en otra parte, se oye algo como muchos anillos de piedra que se sueltan a la vez, y muchas voces que alguien arrastra hacia adelante, lejos, lejos.','And very far off, somewhere else, there is a sound like many rings of stone coming loose at once, and many voices being dragged forward, far, far away.'),
          N('Lo último que ves de este lado es a Nawel en la cumbre, con la mano en alto.','The last thing you see on this side is Nawel on the summit, his hand raised.')],()=>{loadMap('kd_deep',2,7,true);
          setTimeout(()=>say([{...N('Aterrizan en un llano gris. No hay lof, ni ruka, ni humo de fogón. Solo niebla que viene y se va, como el tiempo de un día cualquiera.','You land on a grey plain. No lof, no ruka, no hearth smoke. Only fog that comes and goes, like the weather on any day.'),fx:()=>kzPan('ilu_deep')},
            L('Liwen','Tromü mapu... Kallfüray lleglay petu.','La tierra de la niebla... Kallfüray todavía no ha nacido.','The land of the fog... Kallfüray has not been born yet.')],()=>kyHidePanel()),500)})}))}

/* ---------------- 2. Tromü mapu ---------------- */
WXT.deep=[['tromu',7],['kuruf',2]];
kyMap('kd_deep',{floor:'.',bg:'field',fog:1,pal:'ash',wxk:'deep',trees:'koyam',era:'deep',region:'deep',song:'pew',name:'Tromü mapu',g:{es:'La tierra de lo muy antiguo, cuando el olvido era solo clima',en:'The land of the very old time, when the forgetting was only weather'},
  edges:{},
  signs:{'2,5':()=>say([N('El lugar donde los dejó el canto. Todavía tiembla un poco, como el aire sobre el fuego.','The place where the song set you down. It still trembles a little, like the air over a fire.')],()=>{if(!S.flags.ky_first)return;
      choose({es:'¿Vuelven por el canto?',en:'Go back through the song?'},[{m:'Wiñotuayu',g:G({es:'volvamos los dos',en:'let\'s go back, the two of us'}),v:1},{m:'Mülekayayu faw',g:G({es:'quedémonos aquí',en:'let\'s stay here'}),v:0}],v=>{if(v)loadMap('kr_kuru',28,4,true)},true)}),
    '20,4':()=>say([N('Una piedra parada, lisa. Nadie ha tallado nada en ella todavía.','A standing stone, smooth. Nobody has carved anything on it yet.')])},
  ents:[{id:'kd_elder',kind:'npc',look:'elder',x:16,y:5,dir:'down',fixed:1,talk:()=>kfElder(),bub:['Tañi...?']},
    {id:'kd_child',kind:'npc',look:'childf',fem:1,x:19,y:10,path:[[17,10],[21,10]],pause:90,talk:()=>say([L('Pichi domo','Tromü küpay, tromü amuy!','¡La niebla vino, la niebla se fue!','The fog comes, the fog goes!'),N('Corre detrás de los jirones de niebla como si fueran mariposas. Cuando uno la toca, se queda quieta un momento, como quien olvidó para qué corría. Después se ríe y sigue.','She runs after the wisps of fog as if they were butterflies. When one touches her she stands still a moment, like someone who forgot why she was running. Then she laughs and runs on.')]),bub:['Tromü!']},
    {id:'kd_first',kind:'enemy',x:29,y:7,party:['nf_walk'],fixed:1,boss:1,flag:'ky_first',
     pre:[N('En el anillo de piedras la niebla no se va. Se junta, y se junta, como agua que encuentra un hoyo. No tiene cara. No tiene voz. Pero algo, por primera vez, se queda.','In the ring of stones the fog does not go. It gathers, and gathers, like water finding a hollow. It has no face. It has no voice. But something, for the first time, stays.'),
       L('Liwen','Fey ta... ñi wüne ngen.','Es eso... su primera forma.','That is it... its first form.'),
       N('Liwen baja la voz: «Todavía no es Ngoymalchefe. Es el olvido de siempre, el que viene y se va, que se quedó atrapado en un hoyo. No tiene voz. Un día una madre le va a prestar la suya, y entonces tendrá nombre.»','Liwen lowers her voice: "It is not Ngoymalchefe yet. It is the old forgetting, the kind that comes and goes, caught in a hollow. It has no voice. One day a mother will lend it hers, and then it will have a name."'),
       L('Liwen','Kom ül mew! Petu dungulay: ülkantuayu!','¡Con todo el canto! Todavía no habla: ¡cantemos los dos!','With the whole song! It cannot speak yet: let\'s sing, the two of us!')],post:()=>kfFirstWon()}]});
function kfElder(){const F=S.flags;
  if(F.kd_word)return say([L('Chachay','Tromü küpay, tromü amuy.','La niebla vino, la niebla se fue.','The fog comes, the fog goes.'),N('«Así ha sido siempre. Se te va una palabra, y vuelve. Nadie se queda sin palabras para siempre.» Mira hacia el anillo de piedras, al este, y frunce la frente.','"That is how it has always been. A word slips away, and comes back. Nobody is left without words forever." He looks toward the ring of stones, to the east, and frowns.')]);
  say([L('Chachay','Tañi... tañi...','Mi... mi...','My... my...'),N('Un anciano señala la loma, donde no hay nada. Un jirón de niebla le pasa por la cara y la palabra se le va. «Mi... eso, donde duermo, donde está el fuego...»','An old man points at the hill, where there is nothing. A wisp of fog crosses his face and the word slips away. "My... that, where I sleep, where the fire is..."')],()=>
    kyAsk({m:'Tami ___',es:'Dale la palabra',en:'Give him the word'},[['ruka','casa','house'],['kütral','fuego','fire'],['mapu','tierra','land']],'ruka',{_:['Él quiere el lugar donde duerme, y donde está el fuego.','He wants the place where he sleeps, and where the fire is.']},
      ()=>{F.kd_word=1;persist();sfx('ok');say([L('Chachay','Ruka! Fey! Tañi ruka.','¡Casa! ¡Eso! Mi casa.','House! That\'s it! My house.'),N('Se ríe. «La niebla viene y se va. A veces se lleva una palabra, y otro te la devuelve. Así es.» Su ruka, dice, está pasada la loma. Desde aquí no se ve.','He laughs. "The fog comes and goes. Sometimes it takes a word, and someone else gives it back. That is how it is." His ruka, he says, is past the hill. From here it cannot be seen.')])}))}

/* the first form: one wekufü that keeps changing its shape */
Object.assign(ET,{
  nf_walk:{name:'Wüne tromü',hp:340,atk:12,xp:400,gold:[160,160],boss:true,bs:104,spres:1,first:1},
  nf_fly:{name:'Wüne tromü',hp:340,atk:12,xp:400,gold:[160,160],boss:true,bs:104,spres:1,first:1,fly:true},
  nf_veil:{name:'Wüne tromü',hp:340,atk:12,xp:400,gold:[160,160],boss:true,bs:104,spres:1,first:1,thick:1}});
Object.assign(KY_ART,{nf_walk:{src:'ngoyam',hue:200,sat:.25,br:1.35,k:1.5},nf_fly:{src:'fmewlen',hue:220,sat:.2,br:1.45,k:1.2},nf_veil:{src:'ngoysum',hue:210,sat:.15,br:1.6,k:1}});
for(const t of ['nf_walk','nf_fly','nf_veil']){const a=KY_ART[t];
  if(typeof SPR2!=='undefined'&&SPR2[a.src]){SPR2[t]=SPR2[a.src];if(SPR2[a.src+'@b'])SPR2[t+'@b']=SPR2[a.src+'@b']}
  if(typeof GEMD!=='undefined'&&GEMD.sz&&GEMD.sz[a.src]&&!GEMD.sz[t]){const z=GEMD.sz[a.src];GEMD.sz[t]={cw:Math.round(z.cw*a.k),ch:Math.round(z.ch*a.k),bw:Math.round(z.bw*a.k),bh:Math.round(z.bh*a.k)}}}
Object.assign(KY_HABIT,{nf_walk:{r:'küpa',pre:'',es:'Suele venir, y suele irse.',en:'It usually comes, and usually goes.'},nf_fly:{r:'küpa',pre:'',es:'Suele venir, y suele irse.',en:'It usually comes, and usually goes.'},nf_veil:{r:'küpa',pre:'',es:'Suele venir, y suele irse.',en:'It usually comes, and usually goes.'}});
if(typeof BEST!=='undefined'){const b=['Wüne tromü, la primera niebla: el momento en que el olvido, que era solo clima, se juntó por primera vez. No tenía voz. Cambiaba de forma. Lo deshizo el canto entero.','Wüne tromü, the first fog: the moment when the forgetting, which was only weather, first held together. It had no voice. It kept changing shape. The whole song undid it.'];BEST.nf_walk=BEST.nf_fly=BEST.nf_veil=b}
const KF_FORMS=['nf_walk','nf_fly','nf_veil'];
const KF_FORMTXT={nf_walk:['La niebla se derrama hacia abajo y echa piernas: ahora camina.','The fog spills downward and grows legs: now it walks.'],nf_fly:['La niebla se levanta en jirones y se queda en el aire: ahora vuela.','The fog rises in wisps and stays in the air: now it flies.'],nf_veil:['La niebla se adelgaza hasta ser un velo: los golpes la atraviesan a medias.','The fog thins to a veil: blows pass half through it.']};
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){if(!ET[e.t]||!ET[e.t].first)return _ea.apply(this,arguments);
  e.nfT=(e.nfT||0)+1;
  if(e.nfT%2===0){const nt=KF_FORMS[(KF_FORMS.indexOf(e.t)+1)%3];e.t=nt;e.gr=0;fx.push(KF_FORMTXT[nt][0]);fxe.push(KF_FORMTXT[nt][1]);hitsFx.push(()=>{sfx('cast');B.flash=8});return true}
  if(e.nfT%5===0){if((S.sp||0)>0){S.sp--;fx.push('La niebla te pasa por la cara. Por un momento no sabes qué ibas a decir (−✦).');fxe.push('The fog crosses your face. For a moment you do not know what you were going to say (−✦).');hitsFx.push(()=>pop(60,30,'−✦','#c0b8ff'));return true}}
  return false}}
/* it has no voice yet: Wewpin meets silence */
{const _wu=kyWeupin;kyWeupin=function(){const bo=B&&aliveE().find(e=>ET[e.t].boss&&e.hp>0);
  if(bo&&ET[bo.t].first){B.wpCd=2;return say([N('Le hablas, y esperas que te conteste algo, lo que sea. No contesta. No es que no quiera: todavía no tiene voz. Ni siquiera una mentira.','You speak to it, and wait for it to answer something, anything. It does not. It is not that it will not: it has no voice yet. Not even a lie.')],enemyPhase)}
  return _wu.apply(this,arguments)}}
/* the whole song: once it is worn thin, the hero can call it */
const kfSongReady=()=>{const bo=B&&aliveE().find(e=>ET[e.t]&&ET[e.t].first&&e.hp>0);return bo&&bo.hp<=bo.max*.35?bo:null};
{const _mo=kyMenuOpts;kyMenuOpts=function(en){const o=_mo.apply(this,arguments);const bo=kfSongReady();
  if(bo)o.unshift({m:'Kom ül',g:en?'the whole song: all eight together':'todo el canto: los ocho juntos',v:'kykomul'});return o}}
{const _mp=kyMenuPick;kyMenuPick=function(v){if(v!=='kykomul')return _mp.apply(this,arguments);const bo=kfSongReady();if(!bo){battleMenu();return true}
  kyAsk({m:'ülkantu___!',es:'Con Liwen: «¡cantemos los dos!»',en:'With Liwen: "let\'s sing, the two of us!"'},[['ülkantuayu','cantemos los dos','let\'s sing, the two of us'],['ülkantuaiñ','cantemos todos','let\'s all sing'],['ülkantun','canté','I sang']],'ülkantuayu',
    {ülkantuaiñ:['-aiñ son tres o más, y Nawel se quedó del otro lado. Aquí son dos.','-aiñ is three or more, and Nawel stayed on the other side. Here you are two.'],_:['-n eres tú solo. Liwen canta contigo.','-n is you alone. Liwen sings with you.']},
    ()=>{const head=L(S.name,'Ülkantuayu!','¡Cantemos los dos!','Let\'s sing, the two of us!');head.fx=()=>{sfx('cast');B.flash=16;B.shake=8};
      bo.pend=bo.hp;bo.hp=0;
      const eff=N('Liwen toca el kultrun y tú cantas, y uno por uno los ocho vuelven a sonar: la pifilka, la trutruka, la kaskawilla, la trompe, el küllküll, la wada, el ñolkiñ. La niebla trata de cambiar de forma y no puede: el canto la llena entera, por dentro, como la luz llena un cuarto.','Liwen plays the kultrun and you sing, and one by one the eight sound again: the pifilka, the trutruka, the kaskawilla, the trompe, the küllküll, the wada, the ñolkiñ. The fog tries to change its shape and cannot: the song fills it all, from inside, as light fills a room.');
      eff.fx=kyHitFx;kyAfterHits([head,eff])});return true}}
function kfFirstWon(){const F=S.flags;F.ky_first=1;persist();
  say([{...N('La primera niebla se abre como un puño que se suelta. Adentro no hay nada: ni cara, ni voz, ni nombre. Solo un frío que se va.','The first fog opens like a fist letting go. Inside there is nothing: no face, no voice, no name. Only a cold that leaves.'),fx:()=>kzPan('ilu_first_end')},
    N('Pero no se va hacia atrás. Se va hacia adelante: un hilo gris, larguísimo, que tira hacia lo que todavía no ha pasado, como si alguien lo estuviera enrollando desde muy lejos.','But it does not go backward. It goes forward: a grey thread, endlessly long, pulling toward what has not happened yet, as if someone were winding it in from very far away.'),
    L('Liwen','Ngoymalchefe... kuyfi mew ngelay, fewla mew ka ngelay. Ka antü mew müley.','Ngoymalchefe... no está en lo antiguo, y tampoco en el ahora. Está en otro tiempo.','Ngoymalchefe... it is not in the old time, and not in the now either. It is in another time.')],()=>kfPull())}

/* the very old time is drawn pale and cold, like a memory nobody has told yet */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.era==='deep'){c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(150,170,190,.38)';c.fillRect(0,0,LW,LH);
    c.globalCompositeOperation='source-over';c.fillStyle='rgba(220,230,240,.10)';c.fillRect(0,0,LW,LH);c.restore();return}return _et.apply(this,arguments)}}

/* Nawel waits on the summit; the quest list and the guide */
kyPushEnts('kr_kuru',[{id:'kf_nawel',kind:'npc',look:'nawel',x:27,y:4,dir:'right',fixed:1,req:'ky_rimu2_done',flag:'ky_barrier',talk:()=>kfBarrier(),bub:['Kom ül...']}]);
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);if(!F.ky_rimu2_done)return ls;
  const i=ls.findIndex(l=>/Kom ül/.test(l.m||''));if(i>=0)ls.splice(i,1);
  const q=!F.ky_barrier?['Kom ül','En la cumbre de los cerros de la tormenta, Nawel espera junto al cielo roto.','On the summit of the storm hills, Nawel waits by the torn sky.']:!F.ky_first?['Wüne tromü','Al este del llano gris, un anillo de piedras donde la niebla no se va.','East of the grey plain, a ring of stones where the fog does not leave.']:!F.ky_pass?['Kom ül','El hilo gris tira hacia adelante.','The grey thread pulls forward.']:!F.ky_raised?['Santiago','Santiago, en otro tiempo. Tu kuku espera en la plaza.','Santiago, in another time. Your kuku waits in the plaza.']:!(F.ky_done||F.ky_cleared)?['Fütra Langümkewünfe','Sube la torre con tu kuku, parte por parte, hasta el anillo del centro. ('+kfStage()+'/5)','Climb the tower with your kuku, part by part, to the centre ring. ('+kfStage()+'/5)']:['Dungupe','Kallfüray habló, y te abrió una puerta. Tu kuku se quedó en la corona, cantando. El primer juramento: un lof, en la nieve.','Kallfüray spoke, and opened a door for you. Your kuku stayed on the crown, singing. The first oath: a lof, in the snow.'];
  ls.splice(Math.max(0,ls.length-1),0,L('',((F.ky_done||F.ky_cleared)?'■ ':'▶ ')+q[0],q[1],q[2]));return ls}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_rimu2_done&&!F.ky_first){if(!F.ky_barrier)return{map:'kr_kuru',q:'Kom ül',es:'Nawel, en la cumbre.',en:'Nawel, on the summit.'};return{map:'kd_deep',q:'Wüne tromü',es:'El anillo de piedras.',en:'The ring of stones.'}}
  return _gt.apply(this,arguments)}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kybar=s=>{for(const f of ['ky_rimu','ky_rimu1_done','ky_awkin','ky_rimu2_done','inst_ñolkiñ','ky_barrier','ky_nawel_stay'])s.flags[f]=1;s.flags.inst_n=8};
  const B0=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho'];
  MSET.kybar0=s=>{for(const f of ['ky_awkin','ky_rimu2_done','inst_ñolkiñ'])s.flags[f]=1;s.flags.inst_n=8};
  MCHK.push({m:'Kuyfi · Final 1 · Kom ül',es:'La cumbre: Nawel se despide, el canto abre la barrera',en:'The summit: Nawel says goodbye, the song opens the barrier',lvl:24,at:['kr_kuru',27,5],set:B0.concat(['kybar0'])},
    {m:'Kuyfi · Final 2 · Tromü mapu',es:'Lo muy antiguo, y la primera niebla',en:'The very old time, and the first fog',lvl:25,at:['kd_deep',2,7],set:B0.concat(['kybar0','kybar'])},
    {m:'Kuyfi · Final 2 · Wüne tromü',es:'Prueba: la primera forma',en:'Test: the first form',lvl:25,at:['kd_deep',25,7],set:B0.concat(['kybar0','kybar']),fight:['nf_walk']})},0);


/* ============================================================
   STAGE 3 (Dec 12): the pull, the present, the passage
   - The grey thread drags the hero and Liwen forward through time. Liwen's hand slips; she is flung back toward her own
     time, calling "Ka pewayu!" (we will see each other again, the two of us).
   - The pull passes through the present: the hero falls into today's lof, where the kuku sits by the kütral singing the
     whole song with her eyes closed. She knows it because she sang it as a girl. She shows the faded cord Ayün tied on her
     wrist, and says who she is: "Iñche Liwen. Eymi tañi kuku." (kuku goes both ways, between a woman and her son's child)
   - She grabs the hero's wrist as the thread pulls again ("Amuayu!"), and is carried along. In the passage between the
     times Ngoymalchefe throws what it has (broken rings, threads, hollows that swallow); the hero dodges while the kuku sings
     and calls out where each one comes from (wenu, minche, wele, man). Her song keeps the hero whole: you cannot lose.
   - They land in a Santiago of another time, grey and quiet. Stage 4 (the tower) is next.
   ============================================================ */
function kfPull(){const F=S.flags;
  say([N('El hilo gris se tensa. El suelo se inclina, como si todo el llano se fuera cuesta abajo hacia mañana.','The grey thread goes taut. The ground tilts, as if the whole plain were sliding downhill toward tomorrow.'),
    L('Liwen','Kelluaeyu!','¡Te voy a ayudar!','I will help you!'),
    N('Liwen te agarra de la mano. Y el hilo tira.','Liwen grabs your hand. And the thread pulls.')],()=>kfOverlay('pull',()=>{
      say([L('Liwen','Ka pewayu!','¡Nos vamos a volver a ver, los dos!','We will see each other again, the two of us!'),
        N('Su mano se te escapa de la tuya. La ves caer hacia atrás, hacia una luz tibia que huele a humo de fogón: su tiempo, su lof, sus tardes largas. Te quedas sin ella en el túnel, y el hilo tira, y tira.','Her hand slips from yours. You see her fall backward, toward a warm light that smells of hearth smoke: her time, her lof, her long evenings. You are left alone in the tunnel, and the thread pulls, and pulls.')],()=>kfPresent())}))}
function kfPresent(){const F=S.flags,n=nm();
  loadMap('kp_lof',17,9,true);P.dir='up';
  setTimeout(()=>say([N('Caes de rodillas en tierra conocida. Es el lof de hoy. El kütral está encendido.','You fall to your knees on ground you know. It is the lof of today. The kütral is lit.'),
    N('Junto al fuego está tu kuku, con los ojos cerrados, cantando. No es una canción cualquiera: es el canto entero, el de los ocho. Lo canta bajito, como quien lo sabe desde niña.','By the fire is your kuku, eyes closed, singing. It is not just any song: it is the whole song, the song of the eight. She sings it softly, like someone who has known it since she was a girl.'),
    N('Abre los ojos. Te mira como si te hubiera estado esperando mucho, mucho tiempo.','She opens her eyes. She looks at you as if she had been waiting for you a long, long time.'),
    L('Kuku','Fey ta eymi.','Eres tú.','It is you.'),
    N('Levanta la muñeca. Tiene un cordón rojo y negro, desteñido de tan viejo, con el mismo nudo que Ayün te amarró a ti en el pewen viejo.','She lifts her wrist. There is a red and black cord on it, faded with age, with the same knot Ayün tied on yours at the old pewen.'),
    L('Kuku','Ayün ñi trarin. Iñche ka.','El cordón de Ayün. Yo también.','Ayün\'s cord. Me too.'),
    L(S.name,'... Liwen?','... ¿Liwen?','... Liwen?'),
    L('Kuku','Iñche Liwen. Eymi tañi kuku.','Yo soy Liwen. Tú eres mi kuku.','I am Liwen. You are my kuku.'),
    N('Así se nombran la abuela y los hijos de su hijo: kuku, de ida y de vuelta. Todo este tiempo caminaste al lado de tu kuku, cuando era niña.','That is what a grandmother and her son\'s children call each other: kuku, both ways. All this time you walked beside your kuku, when she was a girl.'),
    N('El hilo gris vuelve a tensarse en tu espalda. El fuego se tuerce hacia un lado.','The grey thread goes taut at your back again. The fire bends to one side.'),
    L('Kuku','Kiñe rupa ka kelluaeyu. Amuayu!','Una vez más te voy a ayudar. ¡Vamos, los dos!','Once more I will help you. Let\'s go, the two of us!')],()=>
    kyAsk({m:'amu___!',es:'Contéstale como le contestabas en el lof antiguo',en:'Answer her as you did in the old lof'},[['amuayu','vamos los dos','let\'s go, the two of us'],['amuaiñ','vamos todos','let\'s all go'],['amun','fui','I went']],'amuayu',
      {amuaiñ:['-aiñ son tres o más. Esta vez son dos: ella y tú.','-aiñ is three or more. This time it is two: her and you.'],_:['-n eres tú solo. Ella viene contigo.','-n is you alone. She is coming with you.']},
      ()=>{F.ky_kuku_known=1;persist();
        say([L(S.name,'Amuayu!','¡Vamos, los dos!','Let\'s go, the two of us!'),{...N('Tu kuku te agarra de la muñeca, fuerte, como agarraba Liwen. El hilo tira, y esta vez arrastra a tu kuku contigo.','Your kuku grabs your wrist, hard, the way Liwen did. The thread pulls, and this time it drags your kuku along with you.'),fx:()=>kzPan('ilu_kuku_reveal')},
          N('(En el paso entre los tiempos, Ngoymalchefe les va a tirar lo que tenga. Tu kuku canta y te avisa de dónde viene cada cosa: wenu, arriba; minche, abajo; wele, a la izquierda; man, a la derecha. Muévete con las flechas, o arrastrando.)','(In the passage between the times Ngoymalchefe will throw whatever it has at you. Your kuku sings and warns you where each thing comes from: wenu, above; minche, below; wele, from the left; man, from the right. Move with the arrows, or by dragging.)')],
          ()=>kfOverlay('dodge',r=>kfArrive(r)))})),500)}
function kfArrive(r){const F=S.flags;F.ky_pass=1;F.ky_pass_hits=r&&r.hits||0;persist();
  loadMap('kf_stgo',17,3,true);P.dir='down';
  setTimeout(()=>say([{...N('Salen del túnel a una calle de Santiago. Es Santiago, pero no es el de hoy: las torres son más altas, los letreros brillan en blanco, sin palabras, y la gente camina rápido, callada, sin mirarse.','You come out of the tunnel onto a street in Santiago. It is Santiago, but not the Santiago of today: the towers are taller, the signs glow white with no words on them, and people walk fast, silent, not looking at each other.'),fx:()=>kzPan('ilu_future_street')},
    N(r&&r.hits<=2?'Tu kuku tiene la voz gastada de tanto cantar, pero no te dejó caer ni una vez.':'Tu kuku tiene la voz gastada de tanto cantar. Te alcanzaron varias veces, y llegas '+(S.fem?'herida':'herido')+', pero su canto te sostuvo.',r&&r.hits<=2?'Your kuku\'s voice is worn from so much singing, but she did not let you fall once.':'Your kuku\'s voice is worn from so much singing. Several things reached you, and you arrive hurt, but her song held you up.'),
    L('Kuku','Faw müley.','Aquí está.','It is here.'),
    N('Muy arriba, sobre las torres, un anillo de niebla violeta gira despacio, enorme. Algo, adentro, los está mirando.','High above, over the towers, a ring of violet fog turns slowly, enormous. Something inside it is watching you.'),
    N('Y baja. Se posa en medio de la plaza, a unos pasos, y todos los letreros se encienden a la vez.','And it comes down. It settles in the middle of the plaza, a few steps away, and every sign lights up at once.'),
    ],()=>{kyHidePanel()}),500)}
/* Santiago of another time: the plaza of the waria, grey and quiet, the shops shut, the signs blank */
MAPS.kf_stgo=Object.assign({},MAPS.s_plaza,{name:'Santiago · ka antü',g:{es:'Santiago, en otro tiempo',en:'Santiago, in another time'},region:'future',era:'future',fog:1,song:'waria',
  rows:MAPS.s_plaza.rows.map(r=>r.replace(/[@V]/g,',')),edges:{},doors:{},
  bld:Object.fromEntries(Object.entries(MAPS.s_plaza.bld||{}).filter(([k,v])=>!v.mural).map(([k,v])=>[k,Object.assign({},v,{door:undefined})])),
  signs:{'24,10':[N('Un letrero blanco que brilla. No dice nada. Donde antes había un nombre, hay luz.','A white sign that glows. It says nothing. Where a name used to be, there is light.')]},
  ents:[{id:'kf_kuku',kind:'npc',look:'kuku',fem:1,x:18,y:3,dir:'down',fixed:1,talk:()=>kfKukuStgo(),bub:['♪ ...']},
    {id:'kf_walk1',kind:'npc',look:'walker',x:8,y:3,path:[[4,3],[14,3]],pause:20,talk:()=>say([N('Pasa sin mirarte. Cuando le hablas, abre la boca, y no le sale nada.','He walks past without looking at you. When you speak to him, he opens his mouth, and nothing comes out.')])},
    {id:'kf_walk2',kind:'npc',look:'gatherer',fem:1,x:26,y:13,path:[[22,13],[32,13]],pause:30,talk:()=>say([N('Una mujer con un teléfono apagado en la mano. «Yo sabía una canción», dice en castellano, «pero no me acuerdo de cuál.»','A woman with a dark phone in her hand. "I used to know a song," she says in Spanish, "but I cannot remember which."')])}]});
/* another time is drawn grey and violet */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.cyber)return;if(M&&M.era==='future'){c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(120,100,160,.42)';c.fillRect(0,0,LW,LH);c.globalCompositeOperation='source-over';c.fillStyle='rgba(40,20,60,.12)';c.fillRect(0,0,LW,LH);c.restore();return}return _et.apply(this,arguments)}}

/* ---------------- the overlay: the pull (a short scene) and the passage (the dodge) ---------------- */
function kfOverlay(kind,done){
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),W=LW,H=LH;
  const ov=document.createElement('canvas');ov.width=W*2;ov.height=H*2;ov.id='kfov';   // Dec 18 (Brandon: clearer sprites): drawn at twice the detail, the same coordinates
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;touch-action:none';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.scale(2,2);c.imageSmoothingEnabled=false;
  const en=S.gloss==='en',hints=!!S.hints;
  const sk=document.createElement('button');sk.textContent=en?'Skip ▶':'Saltar ▶';
  sk.style.cssText='position:fixed;right:14px;bottom:14px;z-index:9001;padding:8px 14px;font:600 14px sans-serif;color:#f3ead2;background:rgba(0,0,0,.55);border:1px solid rgba(243,234,210,.5);border-radius:6px;opacity:.7';
  document.body.appendChild(sk);
  const pm=mode;mode='kfpass';let t=0,fin=false,hits=0;
  const okI=i=>i&&i.complete&&i.naturalWidth>0,GA=typeof GEMI!=='undefined'?GEMI:null;
  if(typeof kyHidePanel==='function')kyHidePanel();
  const TUN=kind==='dodge'&&typeof PBGI!=='undefined'&&okI(PBGI.passage)?PBGI.passage:GA&&GA.en&&okI(GA.en.tt_tunnel_cold)?GA.en.tt_tunnel_cold:null;
  const TT=GA&&GA.idl&&GA.idl.tt_attacks&&GA.idl.tt_attacks.length===3&&GA.idl.tt_attacks.every(okI)?GA.idl.tt_attacks:null;   /* Gemini's ring, thread and hollow */
  const heroC=(()=>{try{return ctCharSprite(heroLook(),'down',0)}catch(e){return null}})();
  const liwC=(()=>{try{return ctCharSprite('liwen','down',0)}catch(e){return null}})();
  const kukuC=(()=>{try{return ctCharSprite('kuku','down',0)}catch(e){return null}})();
  const end=()=>{if(fin)return;fin=true;ov.remove();sk.remove();mode=pm==='kfpass'?'map':pm;for(const k in held)held[k]=0;done&&done({hits})};
  sk.onclick=e=>{e.stopPropagation();end()};
  /* the tunnel: the passage art if it has come, else the time-travel tunnel, else rings of light */
  /* the tunnel (src/kuyvortex.js): the passage picture unrolled into walls that stream past, light tearing by, a crack of lightning now and then */
  let KZ=0;
  function bg(o){o=o||{};c.fillStyle='#120c1e';c.fillRect(0,0,W,H);
    const wob=Math.sin(t*.011)*.5+Math.sin(t*.0073+1.7)*.5,ex=o.ex!=null?o.ex:Math.sin(t*.013)*16+Math.sin(t*.0047+2)*9,ey=o.ey!=null?o.ey:Math.cos(t*.0097)*9,sp=o.sp||(kind==='pull'?1+Math.min(1,t/430)*2.2:1.1+.4*Math.sin(t*.01));
    KZ+=1.3*sp;kyVortex(c,W,H,{a:o.a||'passage',b:o.b,mix:o.mix,z:KZ,rot:t*.003+wob*.2+(o.rot||0),twist:o.twist==null?.1:o.twist,ex,ey,glow:o.glow||[236,226,255],eye:o.eye||.16,blur:o.blur==null?.35:o.blur,dark:1.2});
    kvStreaks(c,W,H,ex,ey,t,.6+sp*.5,o.col||'225,215,255',kind==='dodge'?30:60);
    const bs=Math.floor(t/(kind==='dodge'?120:64)),bl=1-(t%(kind==='dodge'?120:64))/12;if(bl>0&&bs%2)kvBolt(c,W,H,ex,ey,bs+7,bl,o.col||'220,200,255');
    if(kind==='dodge'){c.fillStyle='rgba(10,6,22,.45)';c.fillRect(0,0,W,H)}                       // what is thrown at you has to stay easy to see
    return [ex,ey]}
  function cap(s,sub,col){c.save();c.font='bold 11px sans-serif';c.textAlign='center';c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,H-(sub?34:22),W,sub?34:22);c.fillStyle=col||'#fff4d8';c.fillText(s,W/2,H-(sub?20:8));if(sub){c.font='9px sans-serif';c.fillStyle='#c8c0e0';c.fillText(sub,W/2,H-7)}c.restore()}
  const spr=(im,x,y,a)=>{if(!im)return;c.save();c.globalAlpha=a==null?1:a;c.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height/2));c.restore()};
  if(kind==='pull'){const D=7.2*60;
    (function loop(){if(fin)return;t++;bg();const k=Math.min(1,t/D);
      const hx=W/2-8+Math.sin(t/30)*6,hy=H/2+Math.cos(t/40)*5;if(!kyTumble(c,hx,hy,t,{phase:t<D*.5?0:1,s:.62,rot:t<D*.5?-.2:t*.02}))spr(heroC,hx,hy);
      /* Dec 18 (Brandon): Liwen tumbles too (src/kuyvortex.js kyTumbleWho): holding on in a panic, then falling away, steadier, toward her own time */
      if(t<D*.5){if(!kyTumbleWho(c,'liwen',hx+22,hy+4,t+37,{phase:0,s:.62,rot:.25}))spr(liwC,hx+14,hy+2)}
      else{const u=(t-D*.5)/(D*.5),lx=hx+22+u*120,ly=hy+4-u*70;c.save();c.fillStyle='rgba(255,200,120,'+(.25*u)+')';c.beginPath();c.arc(W-30,30,20+u*30,0,6.283);c.fill();c.restore();if(!kyTumbleWho(c,'liwen',lx,ly,t+37,{phase:u<.35?1:2,s:.62*(1-u*.45),a:1-u*.6,rot:u*3.2}))spr(liwC,lx,ly,1-u*.6)}
      if(t<D*.5)cap(en?'Liwen holds on to your hand.':'Liwen te tiene de la mano.');else cap('«Ka pewayu!»',hints?(en?'we will see each other again, the two of us':'nos volveremos a ver, los dos'):'');
      if(t>=D)return end();requestAnimationFrame(loop)})();return}
  /* the ending: Kallfüray's door. The kuku lets go and stays; the hero alone spirals down the years toward the first oath, a lof in the snow */
  if(kind==='spiral'){const D=17*60,ease=k=>k*k*(3-2*k),fallA=GA&&GA.idl&&GA.idl['fall_'+heroLook()],FALL=fallA&&fallA.length>=4&&fallA.every(okI)?fallA:null;
    const MEM=['ilu_kuku_reveal','ilu_barrier','ilu_first_end','ilu_scatter','ilu_dungupe'].map(k=>typeof kyCImg==='function'?kyCImg(k):null).filter(Boolean);
    const trail=[],flakes=[];for(let i=0;i<110;i++)flakes.push({a:Math.random()*6.283,z:Math.random(),sp:.006+Math.random()*.012});
    try{if(typeof sfx==='function')sfx('swirl')}catch(e){}
    (function loop(){if(fin)return;t++;const k=Math.min(1,t/D);
      if(t<=D){const fall=ease(Math.max(0,Math.min(1,(k-.18)/.6))),cold=ease(Math.max(0,Math.min(1,(k-.55)/.3))),open=ease(Math.max(0,(k-.78)/.22));
        const [ex,ey]=bg({a:'violet',b:'snow',mix:cold,sp:1+fall*3.4+.8*Math.pow(Math.max(0,Math.sin(t*.03)),5),twist:.1+fall*.22,rot:fall*fall*5,eye:.15+open*.75,glow:[Math.round(236+19*cold),Math.round(226+26*cold),255],blur:.3+fall*.5,col:cold>.5?'225,240,255':'225,210,255',ex:Math.sin(t*.011)*14*(1-open),ey:Math.cos(t*.009)*8*(1-open)});
        const cx=W/2+ex,cy=H/2+ey;
        /* the years already lived, flung past */
        MEM.forEach((im,i)=>{const ph=(k-.2-i*.085)/.2;if(ph>0&&ph<1)kvCard(c,W,H,ex,ey,im,ph,i*2.3+1,76)});
        /* snow blowing up out of the far end */
        if(cold>0){c.fillStyle='#fff';for(const f of flakes){f.z+=f.sp*(1+cold*2);if(f.z>1){f.z=0;f.a=Math.random()*6.283}const r=4+f.z*f.z*Math.max(W,H)*.7,a=f.a+f.z*1.5;c.globalAlpha=cold*f.z;c.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r*.84),f.z>.6?2:1,f.z>.6?2:1)}c.globalAlpha=1}
        /* the hero: held a moment, then down the spiral, turning, small, leaving a wake */
        const R=(1-fall)*10+(1-fall)*(1-fall)*48*Math.min(1,k/.18),ang=t*.035+fall*fall*16,hx=cx+Math.cos(ang)*R-(1-Math.min(1,k/.18))*6,hy=cy+Math.sin(ang)*R*.84,sc=(FALL?.6:1.4)*(1-fall*.84),rot=fall>0?ang*1.4:Math.sin(t/20)*.08,TS=kyTumbleSet(),ph=k<.3?0:cold<.4?1:2,im=TS?kyTumbleImg(TS,t,ph):heroC;
        /* the kuku lets go and stays behind, in the gold of the crown (Dec 18, Brandon: her own leaving, src/kuyfinale.js kyKukuLeave) */
        if(k<.3&&!kyKukuLeave(c,W,H,k/.3,t,hx,hy,kukuC)){const u=ease(k/.3),kx2=W/2+14+u*W*.42,ky2=H/2+4-u*H*.36;spr(kukuC,kx2,ky2,1-u*.75)}
        if(fall>0&&t%2===0){trail.push([hx,hy,sc,rot,im]);if(trail.length>10)trail.shift()}
        trail.forEach((q,i)=>{if(!q[4])return;c.save();c.globalAlpha=(i+1)/trail.length*.28;c.translate(q[0],q[1]);c.rotate(q[3]);c.scale(q[2],q[2]);c.drawImage(q[4],-q[4].width/2,-q[4].height/2);c.restore()});
        if(im&&sc>.05&&open<.9){if(!(TS&&kyTumble(c,hx,hy,t,{set:TS,im,phase:ph,s:sc,rot,a:1-open}))){c.save();c.globalAlpha=1-open;c.translate(hx,hy);c.rotate(rot);c.scale(sc,sc);c.drawImage(im,-im.width/2,-im.height/2);c.restore()}}
        if(open>0){c.fillStyle='rgba(246,250,255,'+open*open+')';c.fillRect(0,0,W,H)}
        if(k<.16)cap('Kuku: «Ka pewayu.»',hints?(en?'we will see each other again, the two of us':'nos volveremos a ver, los dos'):'','#ffe890');
        else if(k<.34)cap('Kuku: «♪ Allkütuaen.»',hints?(en?'you will listen to me':'me vas a escuchar'):'','#ffe890');
        else if(k>.4&&k<.6)cap('Ülkantulayay',hints?(en?'the first oath: "they will not sing"':'el primer juramento: «no cantarán»'):'','#d8c8ff');
        else if(k>.66&&k<.92)cap('Kiñe lof, pire mew.',hints?(en?'a lof, in the snow':'un lof, en la nieve'):'','#eaf4ff')}
      else{c.fillStyle='#f6faff';c.fillRect(0,0,W,H)}
      if(t>=D+30)return end();requestAnimationFrame(loop)})();return}
  /* the last card */
  if(kind==='fin'){const fl=[];for(let i=0;i<90;i++)fl.push([Math.random()*W,Math.random()*H,.3+Math.random()*.7]);
    (function loop(){if(fin)return;t++;const v=Math.max(0,Math.min(1,(t-200)/70)),w0=Math.max(0,1-Math.max(0,t-110)/80);c.fillStyle='#10121e';c.fillRect(0,0,W,H);if(w0>0){c.fillStyle='rgba(240,246,255,'+w0+')';c.fillRect(0,0,W,H);}c.fillStyle='#fff';for(const f of fl){f[1]=(f[1]+f[2]*.6)%H;f[0]=(f[0]+f[2]*.2)%W;c.globalAlpha=.25+.4*f[2];c.fillRect(Math.round(f[0]),Math.round(f[1]),1,1)}c.globalAlpha=1;
      /* Dec 18 (Brandon): the waking is a subtitle, in Mapudungun, with its gloss under it */
      if(t<200){c.save();c.globalAlpha=Math.min(1,t/30)*Math.min(1,(200-t)/30);cap('Neperkeimi. Pire...',en?'You open your eyes. Snow...':'Abres los ojos. Nieve...','#eaf4ff');c.restore()}
      c.save();c.textAlign='center';c.globalAlpha=v;c.fillStyle='#f3ead2';c.font='bold 18px serif';c.fillText('KUYFI MAPU',W/2,H/2-14);c.font='bold 11px sans-serif';c.fillStyle='#ffe890';c.fillText(en?'The end':'Fin',W/2,H/2+6);
      c.font='10px sans-serif';c.fillStyle='#c8c0e0';c.fillText(en?'The story goes on.':'La historia sigue.',W/2,H/2+24);c.restore();
      if(t>=9*60)return end();requestAnimationFrame(loop)})();return}
  /* the passage: dodge what Ngoymalchefe throws while the kuku sings */
  const DUR=40*60,SIDES={up:['Wenu!',en?'above':'arriba'],down:['Minche!',en?'below':'abajo'],left:['Wele!',en?'from the left':'por la izquierda'],right:['Man!',en?'from the right':'por la derecha']};
  let px=W/2,py=H/2,ptr=null,next=90,warn=null,flash=0,inv=0;const hz=[];
  ov.addEventListener('pointerdown',e=>{const b=ov.getBoundingClientRect();ptr={x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height};ov.setPointerCapture(e.pointerId)});
  ov.addEventListener('pointermove',e=>{if(!ptr)return;const b=ov.getBoundingClientRect();ptr={x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}});
  ov.addEventListener('pointerup',()=>{ptr=null});
  function spawn(side){const sp=1.25+Math.min(1.2,t/DUR*1.4),r=Math.random();
    if(r<.42){/* a thread lashing across */const y=Math.max(20,Math.min(H-40,py+(Math.random()-.5)*50)),x=side==='left'?-70:W+70;
      if(side==='left'||side==='right')hz.push({k:'thread',x,y,vx:side==='left'?sp*1.5:-sp*1.5,vy:0,len:64});
      else hz.push({k:'thread',x:Math.max(20,Math.min(W-20,px+(Math.random()-.5)*50)),y:side==='up'?-70:H+70,vx:0,vy:side==='up'?sp*1.5:-sp*1.5,len:64,vert:1})}
    else if(r<.8){/* a broken ring spinning in */const o={k:'ring',a:0};if(side==='left'){o.x=-12;o.y=py;o.vx=sp;o.vy=0}else if(side==='right'){o.x=W+12;o.y=py;o.vx=-sp;o.vy=0}else if(side==='up'){o.x=px;o.y=-12;o.vx=0;o.vy=sp}else{o.x=px;o.y=H+12;o.vx=0;o.vy=-sp}hz.push(o)}
    else{/* a hollow that pulls */hz.push({k:'hollow',x:side==='left'?10:side==='right'?W-10:px,y:side==='up'?10:side==='down'?H-30:py,life:200})}}
  /* Dec 18 (Brandon): a hit costs a fifth of your newen of life; at none, the kuku holds you up and starts her song again */
  const pops=[];let failT=0,hurtT=0;
  function kfHurt(){hits++;inv=50;flash=12;hurtT=16;const d=Math.max(1,Math.round(maxHP()*.2));S.hp=Math.max(0,S.hp-d);pops.push({x:px,y:py-16,l:45,s:'-'+d});try{sfx('bad')}catch(e){}
    if(S.hp<=0){failT=150;hz.length=0;warn=null}}
  (function loop(){if(fin)return;t++;bg();
    if(failT>0){failT--;c.fillStyle='rgba(40,0,10,'+Math.min(.6,failT/150)+')';c.fillRect(0,0,W,H);if(!kyTumble(c,W/2,H/2-10,t,{phase:0,s:.5}))spr(heroC,W/2,H/2-10);
      cap(en?'It hit you too many times. Your kuku holds you up and starts her song again.':'Te alcanzó demasiadas veces. Tu kuku te sostiene y vuelve a empezar su canto.','','#ffd0c0');
      if(failT===0){S.hp=maxHP();t=0;next=90;px=W/2;py=H/2;inv=60}requestAnimationFrame(loop);return}
    /* move */const spd=1.7;let dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0);
    if(ptr){const ax=ptr.x-px,ay=ptr.y-py,d=Math.hypot(ax,ay);if(d>2){dx=ax/d;dy=ay/d}}
    px=Math.max(18,Math.min(W-18,px+dx*spd));py=Math.max(18,Math.min(H-44,py+dy*spd));
    /* the kuku calls, then it comes */
    if(!warn&&t>=next&&t<DUR-120){const ss=Object.keys(SIDES);warn={side:ss[Math.floor(Math.random()*4)],t:40}}
    if(warn){warn.t--;const s=warn.side;c.fillStyle='rgba(255,230,140,'+(.35+.35*Math.sin(t/3))+')';
      if(s==='up')c.fillRect(0,0,W,4);if(s==='down')c.fillRect(0,H-40,W,4);if(s==='left')c.fillRect(0,0,4,H-36);if(s==='right')c.fillRect(W-4,0,4,H-36);
      if(warn.t<=0){spawn(s);if(t>DUR*.5&&Math.random()<.35)spawn(s);next=t+Math.max(42,90-Math.floor(t/DUR*48));warn.last=s;kfWarnLast=s;warn=null}}
    /* the hazards */
    for(const h of hz){if(h.dead)continue;
      if(h.k==='thread'&&TT){h.x+=h.vx;h.y+=h.vy;const im=TT[1];c.save();c.translate(h.x,h.y);if(h.vert)c.rotate(Math.PI/2);c.scale(1.6,1.6);c.drawImage(im,-im.width/2,-im.height/2+Math.sin(t/5)*2);c.restore();
        const hit=h.vert?Math.abs(px-h.x)<7&&Math.abs(py-h.y)<h.len/2:Math.abs(py-h.y)<7&&Math.abs(px-h.x)<h.len/2;if(hit&&!inv){kfHurt();h.dead=1}
        if(h.x<-120||h.x>W+120||h.y<-120||h.y>H+120)h.dead=1}
      else if(h.k==='thread'){h.x+=h.vx;h.y+=h.vy;c.strokeStyle='#b8b4c8';c.lineWidth=3;c.beginPath();
        if(h.vert){for(let i=0;i<=8;i++){const yy=h.y-h.len/2+i*h.len/8,xx=h.x+Math.sin(i+t/4)*4;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}}else{for(let i=0;i<=8;i++){const xx=h.x-h.len/2+i*h.len/8,yy=h.y+Math.sin(i+t/4)*4;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}}c.stroke();
        const hit=h.vert?Math.abs(px-h.x)<7&&Math.abs(py-h.y)<h.len/2:Math.abs(py-h.y)<7&&Math.abs(px-h.x)<h.len/2;if(hit&&!inv){kfHurt();h.dead=1}
        if(h.x<-120||h.x>W+120||h.y<-120||h.y>H+120)h.dead=1}
      else if(h.k==='ring'&&TT){h.x+=h.vx;h.y+=h.vy;h.a+=.15;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.drawImage(TT[0],-TT[0].width/2,-TT[0].height/2);c.restore();
        if(Math.hypot(px-h.x,py-h.y)<13&&!inv){kfHurt();h.dead=1}if(h.x<-30||h.x>W+30||h.y<-30||h.y>H+30)h.dead=1}
      else if(h.k==='ring'){h.x+=h.vx;h.y+=h.vy;h.a+=.15;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.strokeStyle='#6a5a48';c.lineWidth=4;c.beginPath();c.arc(0,0,9,0,4.4);c.stroke();c.strokeStyle='#b090ff';c.lineWidth=1;c.beginPath();c.arc(0,0,9,0,4.4);c.stroke();c.restore();
        if(Math.hypot(px-h.x,py-h.y)<13&&!inv){kfHurt();h.dead=1}if(h.x<-30||h.x>W+30||h.y<-30||h.y>H+30)h.dead=1}
      else{h.life--;const ax=px-h.x,ay=py-h.y,d=Math.hypot(ax,ay)||1;h.x+=ax/d*.55;h.y+=ay/d*.55;const r=8+Math.sin(t/6)*2;
        if(TT){const im=TT[2],k=(r+4)/(im.width/2);c.save();c.translate(h.x,h.y);c.rotate(t/20);c.scale(k,k);c.drawImage(im,-im.width/2,-im.height/2);c.restore()}else{
        c.fillStyle='rgba(90,90,110,.8)';c.beginPath();c.arc(h.x,h.y,r+4,0,6.283);c.fill();c.fillStyle='#0a0810';c.beginPath();c.arc(h.x,h.y,r-2,0,6.283);c.fill();}
        if(d<12&&!inv){kfHurt();h.dead=1}if(h.life<=0)h.dead=1}}
    /* the two of you, and her song around you */
    if(inv>0)inv--;const sh=.25+.15*Math.sin(t/8)+(flash>0?.4:0);if(flash>0)flash--;
    c.strokeStyle='rgba(255,232,150,'+sh+')';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.arc(px,py,14+i*4+Math.sin(t/7+i)*2,0,6.283);c.stroke()}
    {const al=inv%10>4?.5:1;   // Dec 18 (Brandon): in the passage the two of them fall through it, the hero steadied, the kuku singing; drawn at their art's own size (s .5 on the 2x canvas) on a dark halo so they read against the tunnel
      {const g=c.createRadialGradient(px+3,py,4,px+3,py,34);g.addColorStop(0,'rgba(8,4,18,.62)');g.addColorStop(1,'rgba(8,4,18,0)');c.fillStyle=g;c.fillRect(px-34,py-34,68,68)}
      if(hurtT>0){hurtT--;c.fillStyle='rgba(255,60,60,'+(hurtT/16*.35)+')';c.fillRect(0,0,W,H)}
      if(!kyTumble(c,px-7,py,t,{phase:2,s:.5,a:al,rot:Math.sin(t/50)*.15}))spr(heroC,px-5,py,al);
      if(!kyTumbleWho(c,'kuku',px+13,py+3,t+23,{phase:2,pose:2,s:.5,a:al,rot:Math.sin(t/43+1)*.18}))spr(kukuC,px+8,py+2,al)}
    /* the blows: what each one took, and your life */
    c.save();c.font='bold 10px sans-serif';c.textAlign='center';for(const q of pops){if(q.l<=0)continue;q.l--;q.y-=.4;c.fillStyle='rgba(255,90,90,'+Math.min(1,q.l/20)+')';c.fillText(q.s,q.x,q.y)}c.restore();
    {const bw=70,bx=W-bw-8,by=6,f=Math.max(0,S.hp/maxHP());c.fillStyle='rgba(0,0,0,.55)';c.fillRect(bx-2,by-2,bw+4,9);c.fillStyle='#3a1418';c.fillRect(bx,by,bw,5);c.fillStyle=f>.4?'#60d080':f>.2?'#e0c050':'#e05050';c.fillRect(bx,by,Math.round(bw*f),5);
      c.save();c.font='8px sans-serif';c.textAlign='right';c.fillStyle='#fff4d8';c.fillText(S.hp+'/'+maxHP(),bx-4,by+5);c.restore()}
    /* the song meter and her calls */
    const left=Math.max(0,Math.ceil((DUR-t)/60));c.save();c.font='bold 9px sans-serif';c.fillStyle='#fff4d8';c.fillText((en?'Kuku\'s song':'El canto de la kuku')+' · '+left+'s',6,12);c.restore();
    if(warn){const s=SIDES[warn.side];cap('Kuku: «'+s[0]+'»',hints?s[1]:'','#ffe890')}else cap(en?'Move with the arrows, or drag.':'Muévete con las flechas, o arrastrando.');
    if(t>=DUR)return end();requestAnimationFrame(loop)})()}
let kfWarnLast=null;
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kyfirst=s=>{for(const f of ['ky_first','kd_word'])s.flags[f]=1};
  const B0=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho','kybar0','kybar','kyfirst'];
  MCHK.push({m:'Kuyfi · Final 3 · el tirón y la kuku',es:'Tras la primera niebla: el hilo, Liwen, la kuku de hoy, el paso',en:'After the first fog: the thread, Liwen, the kuku of today, the passage',lvl:25,at:['kd_deep',25,7],set:B0})},0);

/* coming back to the very old time after the first fog (a reload, a checkpoint): the thread is still pulling */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(id==='kd_deep'&&F&&F.ky_first&&!F.ky_pass&&!kfPulling){kfPulling=1;setTimeout(()=>{kfPulling=0;if(CUR==='kd_deep'&&!active)kfPull()},700)}return r}}
let kfPulling=0;

/* Gemini's backdrop for the very old time (src/kuybgs.js): used once it has loaded, else the greyed field */
{const _lm=loadMap;loadMap=function(id){if(id==='kd_deep'&&MAPS.kd_deep&&typeof paintedBG==='function'&&paintedBG('deep')){MAPS.kd_deep.bg='deep';MAPS.kd_deep.fog=0}return _lm.apply(this,arguments)}}


/* ============================================================
   STAGES 4 AND 5 (Dec 12): the tower, the climb, the scattering, Dungupe
   - In the plaza, Ngoymalchefe does not fight. It raises Fütra Langümkewünfe over Santiago, the size of the city
     (ilu_future_tower), and begins to pull the oaths out of it to scatter them through time.
   - The climb: five floors (kx1-kx5), each with a ring carved with a "will not" (-la-a-y) that opens to its answer in -pe
     (the rehearsal of Dungupe), and one part of the tower to break: the coils, the two hands, the shoulder vent, a sphere
     (an oath being carried off: it cracks open and is already gone), the crown. The body the oaths leave behind is
     stone with no oath in it, and stone can be broken.
   - The kuku cannot fight. She sings every turn: her song heals a little each round and, if the hero falls, lifts
     the hero once more (there is no game over in the climb). On each floor she waits by the way in and heals.
   - The crown: when it is worn down, the hero brings the kuku to the centre ring and she says Dungupe. Only Kallfüray's
     oath comes loose (the others were stripped off and scattered). Her voice joins the song as the ninth.
     Ngoymalchefe loses the only voice it had, and survives spread through time: the third game. The kuku can hear
     where each oath went: she will be the one to ask about time.
   ============================================================ */
const KF_TW=['tw_coil','tw_hand_grab','tw_hand_crush','tw_vent','tw_sphere','tw_crown'];
const kfStage=()=>{const F=S.flags;return F.tw_crown?5:F.tw_sphere?4:F.tw_vent?3:(F.tw_grab&&F.tw_crush)?2:F.tw_coil?1:0};
Object.assign(ET,{
  tw_coil:{name:'Langüm ñi wechun',hp:250,atk:15,xp:260,gold:[90,90],boss:true,bs:110,twr:1},
  tw_hand_grab:{name:'Nüfe kuwü',hp:175,atk:15,xp:200,gold:[70,70],boss:true,bs:112,twr:1},
  tw_hand_crush:{name:'Trawaw kuwü',hp:175,atk:17,xp:200,gold:[70,70],boss:true,bs:112,twr:1},
  tw_vent:{name:'Kütral wechod',hp:260,atk:16,xp:280,gold:[100,100],boss:true,bs:100,twr:1},
  tw_sphere:{name:'Kiñe fütra dungu',hp:220,atk:15,xp:280,gold:[100,100],boss:true,bs:96,twr:1},
  tw_crown:{name:'Fütra Langümkewünfe',hp:380,atk:17,xp:600,gold:[200,200],boss:true,bs:128,twr:1,crown:1}});
for(const k of KF_TW)KY_HABIT[k]={r:'nagtu',pre:'Wenu mew ',es:'De arriba suele bajar.',en:'It usually comes down from above.'};
if(typeof BEST!=='undefined'){const b=(es,en)=>[es,en];
  BEST.tw_coil=b('Los anillos más bajos de la torre, enrollados por las calles. Se cierran como mandíbulas. Piedra sin juramento adentro: se rompe.','The lowest rings of the tower, wound through the streets. They close like jaws. Stone with no oath in it: it breaks.');
  BEST.tw_hand_grab=b('La mano sobre el cerro Santa Lucía. Agarra, y lo que agarra se queda sin aliento.','The hand over Cerro Santa Lucía. It grabs, and what it grabs is left breathless.');
  BEST.tw_hand_crush=b('La mano sobre el San Cristóbal. Se cierra en puño y cae.','The hand over San Cristóbal. It closes into a fist and falls.');
  BEST.tw_vent=b('La grieta del hombro, por donde sale el fuego violeta. Lo que toca sigue ardiendo.','The crack at the shoulder, where the violet fire comes out. What it touches keeps burning.');
  BEST.tw_sphere=b('Una de las esferas: un juramento que la torre se está llevando a otro tiempo. La alcanzas, la rompes, y adentro ya no hay nada.','One of the spheres: an oath the tower is carrying off to another time. You reach it, you break it, and inside there is already nothing.');
  BEST.tw_crown=b('Los anillos de la corona, alrededor de la cara de Kallfüray. No se rompen del todo: el del centro solo se suelta con una palabra.','The rings of the crown, around Kallfüray\'s face. They do not break entirely: the centre one comes loose only to a word.')}
/* what the parts do */
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};if(!T.twr)return _ea.apply(this,arguments);
  e.kt=(e.kt||0)+1;   /* Dec 13 ("the bosses on the tower need to be harder"): about half again as much life, harder blows, and their tricks every second turn, not every third */
  if(e.t==='tw_crown'&&e.kt%3===1&&e.kt>1&&B.en.filter(x=>!x.dead&&x.hp>0).length<3&&e.hp>e.max*.45){const ne=mkEnemy('tw_sphere');ne.hp=ne.max=Math.round(ne.max*.35);B.en.push(ne);relabel();fx.push('Una de las esferas se desprende de la corona y baja a pelear.');fxe.push('One of the spheres breaks away from the crown and comes down to fight.');hitsFx.push(()=>sfx('enc'));return true}
  if(e.kt%2!==0)return false;
  if(e.t==='tw_coil'){hitP(e,1.5,{es:' se cierra sobre ti como una mandíbula',en:' closes on you like a jaw'});return true}
  if(e.t==='tw_hand_grab'){if((S.sp||0)>0){S.sp--;hitP(e,.7,{es:' te agarra y te aprieta: te quedas sin aliento (−✦)',en:' grabs you and squeezes: you are left breathless (−✦)'})}else hitP(e,1.2,{es:' te agarra y te sacude',en:' grabs you and shakes you'});return true}
  if(e.t==='tw_hand_crush'){hitP(e,1.8,{es:' se cierra en puño y cae sobre ti',en:' closes into a fist and falls on you'});hitsFx.push(()=>{B.shake=10});return true}
  if(e.t==='tw_vent'){B.kyBurn=3;hitP(e,1,{es:' te echa encima su fuego violeta: sigue ardiendo',en:' pours its violet fire over you: it keeps burning'});return true}
  if(e.t==='tw_sphere'){if((S.sp||0)>0){S.sp--;fx.push('La esfera gira, y por un momento se te va una palabra (−✦).');fxe.push('The sphere turns, and for a moment a word slips from you (−✦).');hitsFx.push(()=>pop(60,30,'−✦','#c0b8ff'));return true}return false}
  if(e.t==='tw_crown'){hitP(e,1.4,{es:' hace girar sus anillos: uno te pasa por encima',en:' turns its rings: one sweeps over you'});hitsFx.push(()=>{B.shake=8});return true}
  return false}}
/* the chaff burn text says "kachilla": in the tower it is the violet fire. (The burn itself is shared.) */
/* the kuku in the climb: no partner turn; she stands by you and sings */
{const _st=kyStart;kyStart=function(){_st.apply(this,arguments);if(B&&M&&M.kuku){const mx=Math.max(8,Math.round(maxHP()*.8));B.pt={name:'Kuku',look:'kuku',ow:'kuku',max:mx,hp:mx,guard:0,hit:0};B.kuku=1;B.coverHero=99}}}
/* her turn: she sings (no menu). You stand in front of her, always: nothing reaches her */
{const _lm=kyLiwenMenu;kyLiwenMenu=function(){if(B&&B.kuku){B.actor=null;B.coverHero=99;if(S.hp>0&&S.hp<maxHP()){const h=Math.min(12,maxHP()-S.hp);S.hp+=h;B.kukuSing=70;pop(LW-70,70,'♪ +'+h,'#ffe890');sfx('heal')}return enemyPhase()}return _lm.apply(this,arguments)}}
{const _dp=kyDrawPartner;kyDrawPartner=function(c){if(B&&B.kuku){try{const KB=typeof KXEI!=='undefined'&&KXEI.kukub&&KXEI.kukub.every(i=>i.naturalWidth)?KXEI.kukub:null,big=KB?(B.kukuSing>0?KB[2]:KB[Math.floor(frame/40)%2]):typeof KXEI!=='undefined'&&KXEI.kuku&&KXEI.kuku.naturalWidth?KXEI.kuku:null,cv=big||ctCharSprite('kuku','left',Math.floor(frame/24)%2?1:0),k=(big?1:2)*(B.crownHead?.65:1),w=cv.width*k,h=cv.height*k,x=LW-92+(B.intro>0?Math.round(B.intro*1.2):0),base=138,bob=big&&!KB&&Math.floor(frame/30)%2?1:0;if(B.kukuSing>0)B.kukuSing--;
      ell(c,x+w/2,base,w*.4,3,'rgba(0,0,14,.3)');c.save();c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,cv.width,cv.height,x,base-h+bob,w,h-bob);
      c.strokeStyle='rgba(255,232,150,'+(.25+.15*Math.sin(frame/8))+')';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.arc(x+w/2,base-h*.75,10+i*5+((frame/3+i*4)%12),-2.6,-.5);c.stroke()}c.restore()}catch(e){}return}
  return _dp.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.kuku){B.coverHero=99;if(B.pt)B.pt.hp=B.pt.max}return r}}
{const _df=defeat;defeat=function(){if(B&&B.kuku){S.hp=Math.max(1,Math.round(maxHP()*.5));sfx('heal');
    return say([N('Caes. Y el canto de tu kuku te levanta, como te levantaba cuando eras '+(S.fem?'chica':'chico')+' y te caías en el patio.','You fall. And your kuku\'s song lifts you, the way it lifted you when you were small and fell in the yard.'),L('Kuku','Witrange!','¡Levántate!','Get up!')],battleMenu)}
  return _df.apply(this,arguments)}}
/* Wewpin against the tower: empty stone does not answer; the crown answers with her oath */
{const _wu=kyWeupin;kyWeupin=function(){const bo=B&&aliveE().find(e=>ET[e.t].boss&&e.hp>0);
  if(bo&&ET[bo.t].twr){B.wpCd=2;
    if(ET[bo.t].crown)return say([L('Kallfüray','Dungulayay tañi pu püñeñ.','No hablarán mis hijos.','My children will not speak.'),N('La cara del centro lo dice sin mirarte. No te lo dice a ti. A ti no te puede oír: a tu kuku, sí. Hay que llevarla hasta el anillo.','The face at the centre says it without looking at you. It is not saying it to you. It cannot hear you: it can hear your kuku. She has to be brought to the ring.')],enemyPhase);
    return say([N('Le hablas, y no contesta nada. El juramento que tenía adentro ya se lo llevaron: es piedra sola. Y la piedra se rompe.','You speak to it, and nothing answers. The oath it had inside has already been taken away: it is only stone. And stone breaks.')],enemyPhase)}
  return _wu.apply(this,arguments)}}
/* Dungupe: once the crown is worn down */
const kfDunguReady=()=>{const bo=B&&aliveE().find(e=>ET[e.t]&&ET[e.t].crown&&e.hp>0);return bo&&bo.hp<=bo.max*.35?bo:null};
{const _mo=kyMenuOpts;kyMenuOpts=function(en){const o=_mo.apply(this,arguments);if(kfDunguReady())o.unshift({m:'Kuku!',g:en?'bring your kuku to the centre ring':'lleva a tu kuku hasta el anillo del centro',v:'kydungu'});return o}}
{const _mp=kyMenuPick;kyMenuPick=function(v){if(v!=='kydungu')return _mp.apply(this,arguments);const bo=kfDunguReady();if(!bo){battleMenu();return true}
  say([N('Los anillos giran más lento. Tomas a tu kuku del brazo y la llevas, paso a paso, por la banda de bronce, hasta el anillo violeta del centro. La cara de Kallfüray, con la boca abierta, queda a un palmo de la suya.','The rings turn more slowly. You take your kuku by the arm and lead her, step by step, along the bronze band, to the violet ring at the centre. Kallfüray\'s face, mouth open, is a hand\'s breadth from hers.'),
    L('Kallfüray','Dungulayay tañi pu püñeñ. Dungulayay, ka ñi pu püñeñ ñi pu püñeñ.','No hablarán mis hijos. No hablarán, ni los hijos de mis hijos.','My children will not speak. They will not speak, nor my children\'s children.'),
    N('Tu kuku pone la mano en el anillo. Te mira. «¿Cómo era, kuku? Dímelo tú primero, que yo lo digo detrás.»','Your kuku lays her hand on the ring. She looks at you. "How did it go, kuku? You say it first, and I will say it after you."')],()=>
    kyAsk({m:'___',es:'«Que hablen.»',en:'"Let them speak."'},[['Dungupe','que hablen','let them speak'],['Dungulayay','no hablarán','they will not speak'],['Dunguayu','hablemos, tú y yo','let\'s talk, you and I'],['Dungun','hablé','I spoke']],'Dungupe',
      {Dungulayay:['Ese es el juramento: -la- (no) y -a- (futuro). Hay que contestarlo, no repetirlo.','That is the oath itself: -la- (not) and -a- (future). It has to be answered, not repeated.'],Dunguayu:['-ayu son tú y otra persona. Aquí se pide por ellos, por los hijos: -pe.','-ayu is you and one other. Here you are asking on behalf of them, the children: -pe.'],_:['-n cuenta lo que tú hiciste. Aquí se pide que ellos hablen: -pe.','-n tells what you did. Here you ask that they speak: -pe.']},
      ()=>{const head=L('Kuku','Dungupe, Kallfüray. Dungupe tami pu püñeñ.','Que hablen, Kallfüray. Que hablen tus hijos.','Let them speak, Kallfüray. Let your children speak.');head.fx=()=>{sfx('cast');B.flash=18;B.shake=6};
        bo.pend=bo.hp;bo.hp=0;for(const x of B.en)if(x!==bo&&!x.dead&&x.hp>0){x.pend=x.hp;x.hp=0}   // the spheres the crown called down go with it
        const eff=N('Lo dice en la lengua que Kallfüray juró que nadie hablaría, con la misma voz de niña con que cantaba en el lof. El anillo del centro se queda quieto. Y se suelta.','She says it in the language Kallfüray swore no one would speak, in the same girl\'s voice she sang with in the lof. The centre ring goes still. And it comes loose.');
        eff.fx=kyHitFx;kyAfterHits([head,eff])}));return true}}

/* ---------------- the plaza: the tower rises ---------------- */
function kfRaise(){const F=S.flags;if(F.ky_raised)return;
  say([N('Ya no se pone ninguna cara. Habla una vez más con la voz que no es suya, y esta vez la voz tiembla.','It puts on no face now. It speaks once more with the voice that is not its own, and this time the voice shakes.'),
    L('Ngoymalchefe','Dungulayay.','No hablarán.','They will not speak.'),
    {...N('Ya no pelea. La calle se abre. De abajo del Mapocho suben anillos de piedra y de bronce, uno sobre otro, más altos que las torres de vidrio: los brazos caen sobre los cerros, y arriba, sobre las nubes, gira la corona con la cara de Kallfüray en el centro. Fütra Langümkewünfe, del tamaño de la ciudad.','It fights no more. The street opens. From under the Mapocho rise rings of stone and bronze, one above another, taller than the glass towers: the arms come down on the hills, and above, over the clouds, turns the crown with Kallfüray\'s face at its centre. Fütra Langümkewünfe, the size of the city.'),fx:()=>{sfx('bad');kzPan('ilu_future_tower')}},
    N('Y mientras sube, se va vaciando. De cada anillo sale una luz, un «no hablarán» dicho alguna vez en una casa, y la niebla se lo lleva volando hacia otro año. Los está repartiendo por el tiempo, para que nadie pueda contestarlos todos en un solo lugar.','And as it rises, it empties. Out of each ring comes a light, a "they will not speak" said once in some house, and the fog carries it off toward another year. It is scattering them through time, so that no one can answer them all in one place.'),
    L('Kuku','Rangiñ mew müley Kallfüray. Wenu mew.','Kallfüray está en el centro. Arriba.','Kallfüray is at the centre. Up there.'),
    N('«Lo que queda atrás es piedra sin juramento. La piedra se rompe. Tú la rompes, y yo canto. Y cuando lleguemos arriba, hablo yo.»','"What is left behind is stone with no oath in it. Stone breaks. You break it, and I sing. And when we reach the top, I am the one who speaks."')],()=>
    kyAsk({m:'püra___!',es:'«¡Subamos, los dos!» (tu kuku y tú)',en:'"Let\'s climb, the two of us!" (your kuku and you)'},[['pürayayu','subamos los dos','let\'s climb, the two of us'],['pürayaiñ','subamos todos','let\'s all climb'],['pürange','sube (tú)','climb (you)']],'pürayayu',
      {pürayaiñ:['-aiñ son tres o más. Son tu kuku y tú: -ayu.','-aiñ is three or more. It is your kuku and you: -ayu.'],_:['-nge la manda a ella sola. Suben juntos: -ayu.','-nge sends her alone. You climb together: -ayu.']},
      ()=>{F.ky_raised=1;persist();kyHidePanel();say([L(S.name,'Pürayayu!','¡Subamos, los dos!','Let\'s climb, the two of us!')],()=>loadMap('kx1',10,38,true))}))}
function kfKukuStgo(){const F=S.flags;if(!F.ky_raised)return kfRaise();
  if(F.ky_done)return say([L('Kuku','Allküfiñ.','Los oigo.','I hear them.'),N('«Cada juramento, en su año. Los oigo como se oye llover lejos.»','"Each oath, in its year. I hear them the way you hear rain far off."')],()=>choose({es:'¿Vuelven al lof?',en:'Go back to the lof?'},[{m:'Wiñotuayu',g:G({es:'volvamos los dos',en:'let\'s go back, the two of us'}),v:1},{m:'Mülekayayu faw',g:G({es:'quedémonos aquí',en:'let\'s stay here'}),v:0}],v=>{if(v)loadMap('kp_lof',17,9,true)},true));
  const n=Math.min(5,kfStage()+1);
  say([L('Kuku','Pürayayu, kuku.','Subamos, kuku.','Let\'s climb, kuku.')],()=>choose({es:'¿Suben?',en:'Climb?'},[{m:'Pürayayu',g:G({es:'subir a la torre (parte '+n+')',en:'climb the tower (part '+n+')'}),v:1},{m:'Mülekayayu faw',g:G({es:'quedarse aquí',en:'stay here'}),v:0}],v=>{if(v)loadMap('kx'+n,10,38,true)},true))}

/* ---------------- the five floors ---------------- */
const KF_KUKU=(i,x,y)=>({id:'kx_kuku'+i,kind:'npc',look:'kuku',fem:1,x,y,dir:'down',fixed:1,bub:['♪ ...'],talk:()=>say([L('Kuku','♪ ...','(canta)','(she sings)'),{...N(['Tu kuku canta bajito, con la mano en la piedra. «Está hueca. ¿La oyes?»','«Estas manos agarraron mucho. Ya no tienen qué sostener.»','«Por esas grietas se le va el fuego. Y los juramentos.»','«Míralos irse. Cada uno a su año. No los podemos parar, kuku. Todavía no.»','«Aquí está. La abuela de mi chuchu. Llévame hasta ella.»'][i-1],['Your kuku sings softly, her hand on the stone. "It is hollow. Can you hear it?"','"These hands held a great deal. They have nothing left to hold."','"Through those cracks its fire is leaving. And the oaths."','"Watch them go. Each to its own year. We cannot stop them, kuku. Not yet."','"Here she is. My chuchu\'s grandmother. Take me to her."'][i-1]),fx:()=>{if(S.hp<maxHP()){S.hp=maxHP();sfx('heal')}}}])});
const KX_RING={kx1:'10,11',kx2:'16,31',kx3:'5,13',kx4:'10,21',kx5:'10,33'};
const kfRing=(no,yes,es,en,w1,w2)=>({gram:1,q:L('Kura',no+'.','Un anillo de piedra con un juramento tallado: «'+es[0]+'». Contéstale: «'+es[1]+'».','A ring of stone with an oath carved on it: "'+en[0]+'". Answer it: "'+en[1]+'".'),
  opts:[{m:yes,es:es[1],en:en[1],ok:1},{m:no,es:es[0],en:en[0]},{m:w1[0],es:w1[1],en:w1[2]},{m:w2[0],es:w2[1],en:w2[2]}]});
const KXD={floor:'_',bg:'cave',song:'pewCave',pal:'ngoycave',era:'future',region:'future',kuku:1};
const kxCh=(a,b)=>({[a]:'lawen1',[b]:'murke2'});
const kfBoss=(t,flag,x,y,pre,post)=>({id:'kx_'+t,kind:'enemy',x,y,party:[t],fixed:1,boss:1,flag,pre,post});
function kfWon(flag,lines,then){S.flags[flag]=1;persist();say(lines,then)}
const KF_NO=[N('Los anillos de arriba no dejan pasar. Primero hay que romper lo que la torre tiene aquí.','The rings above will not let you through. First what the tower has here must be broken.')];
kyMap('kx1',Object.assign({},KXD,{pbg:'tw_coil',name:'Langüm ñi wechun',g:{es:'La torre: los anillos de abajo, enrollados por las calles',en:'The tower: the lowest rings, wound through the streets'},
  climb:1,chests:kxCh('3,34','18,22'),edges:{down:{to:'kf_stgo',x:17,y:4},up:{to:'kx2',x:16,y:38,req:'tw_coil',reqMsg:KF_NO}},
  konew:{'10,11':kfRing('Ülkantulayay','Ülkantupe',['no cantarán','que canten'],['they will not sing','let them sing'],['Ülkantuayu','cantemos los dos','let\'s sing, the two of us'],['Ülkantun','canté','I sang'])},
  ents:[KF_KUKU(1,12,37),{kind:'enemy',x:10,y:23,party:['kuruf','tromu']},
    kfBoss('tw_coil','tw_coil',10,3,[N('El anillo más bajo se levanta del asfalto y se abre en dos, como una boca. Adentro no hay luz. Lo que tenía, ya se lo llevaron.','The lowest ring lifts out of the asphalt and opens in two, like a mouth. There is no light inside. What it held has already been taken.'),N('Tu kuku pone la mano en la piedra. «Estos anillos son las raíces de la torre: la tienen agarrada a la ciudad, y por aquí no se puede subir. Ya no guardan nada. Rómpelos, y el camino se abre.»','Your kuku lays her hand on the stone. "These rings are the tower\'s roots: they hold it fast to the city, and there is no way up through them. They hold nothing anymore. Break them, and the way opens."')],
      ()=>kfWon('tw_coil',[N('El anillo se parte, y toda la torre se inclina un poco hacia el río. Arriba, otra luz sale volando hacia otro año.','The ring splits, and the whole tower leans a little toward the river. Above, another light flies off toward another year.')]))]}));
kyMap('kx2',Object.assign({},KXD,{pbg:'tw_hands',name:'Epu kuwü',g:{es:'La torre: las dos manos, sobre los cerros',en:'The tower: the two hands, on the hills'},
  climb:2,chests:kxCh('7,17','25,17'),edges:{down:{to:'kx1',x:10,y:1},up:{to:'kx3',x:10,y:38,req:'tw_hands',reqMsg:KF_NO}},
  konew:{'16,31':kfRing('Nütramkalayay','Nütramkape',['no conversarán','que conversen'],['they will not talk together','let them talk together'],['Nütramkayayu','conversemos los dos','let\'s talk, the two of us'],['Nütramkan','conversé','I talked'])},
  ents:[KF_KUKU(2,17,36),{kind:'enemy',x:16,y:26,party:['tromu','kuruf']},
    kfBoss('tw_hand_grab','tw_grab',2,26,[N('La mano del Santa Lucía se abre sobre ti. Cada dedo es más largo que una calle.','The hand of Santa Lucía opens over you. Each finger is longer than a street.'),N('«Con las manos se sostiene de los cerros», dice tu kuku. «Mientras agarren, la torre no se cae, y sigue sacándole juramentos a la ciudad. Hay que hacer que suelten, las dos.»','"It holds on to the hills with its hands," your kuku says. "While they grip, the tower does not fall, and it keeps pulling oaths out of the city. Both of them have to let go."')],
      ()=>kfWon('tw_grab',[N('La mano suelta el cerro y queda abierta, quieta, como un puente.','The hand lets go of the hill and lies open and still, like a bridge.')],kfHands)),
    kfBoss('tw_hand_crush','tw_crush',30,26,[N('La mano del San Cristóbal se cierra en puño y se levanta.','The hand of San Cristóbal closes into a fist and rises.'),N('«La otra mano», dice tu kuku. «Esa no agarra: aplasta. Lo que se escapa de la torre, lo aprieta hasta que se calle.»','"The other hand," your kuku says. "That one does not grab: it crushes. Whatever slips away from the tower, it squeezes until it goes quiet."')],
      ()=>kfWon('tw_crush',[N('El puño se abre. Adentro no había nada.','The fist opens. There was nothing inside.')],kfHands))]}));
function kfHands(){const F=S.flags;if(F.tw_grab&&F.tw_crush&&!F.tw_hands){F.tw_hands=1;persist();say([N('Las dos manos soltaron. Los brazos quedan tendidos, quietos: ahora el camino sigue por el tronco y el cuello, hacia el hombro.','Both hands have let go. The arms lie stretched out, still: now the way goes on up the trunk and the neck, toward the shoulder.')])}}
kyMap('kx3',Object.assign({},KXD,{pbg:'tw_arm',name:'Falke',g:{es:'La torre: el hombro, junto al cuello',en:'The tower: the shoulder, beside the neck'},
  climb:3,chests:kxCh('16,33','18,5'),edges:{down:{to:'kx2',x:16,y:1},up:{to:'kx4',x:10,y:38,req:'tw_vent',reqMsg:KF_NO}},
  konew:{'5,13':kfRing('Kimlayay','Kimpe',['no sabrán','que sepan'],['they will not know','let them know'],['Kimayu','sepamos los dos','let us two know'],['Kimün','supe','I knew'])},
  ents:[KF_KUKU(3,12,37),{kind:'enemy',x:9,y:29,party:['tromu','kuruf','tromu']},
    kfBoss('tw_vent','tw_vent',10,3,[N('En el hombro, entre las bandas de bronce, una grieta respira fuego violeta.','At the shoulder, between the bronze bands, a crack breathes violet fire.'),N('«Por esa grieta sube el fuego de los juramentos, del cuerpo a la corona», dice tu kuku. «Es lo que llena las esferas allá arriba. Ciérrala, o se las va a llevar a todas.»','"The fire of the oaths rises through that crack, from the body to the crown," your kuku says. "It is what fills the spheres up there. Close it, or it will carry every one of them away."')],
      ()=>kfWon('tw_vent',[N('La grieta se apaga. Por un momento, desde aquí arriba, ves toda la ciudad a oscuras, y en una ventana, una sola, alguien prende una luz.','The crack goes dark. For a moment, from up here, you see the whole city in darkness, and in one window, just one, someone turns on a light.')]))]}));
kyMap('kx4',Object.assign({},KXD,{pbg:'tw_spheres',name:'Fütrake dungu',g:{es:'La torre: las esferas, los juramentos que se van',en:'The tower: the spheres, the oaths as they leave'},
  climb:4,chests:kxCh('5,6','15,19'),edges:{down:{to:'kx3',x:10,y:1},up:{to:'kx5',x:10,y:38,req:'tw_sphere',reqMsg:KF_NO}},
  konew:{'10,21':kfRing('Wiñolayay','Wiñope',['no volverán','que vuelvan'],['they will not come back','let them come back'],['Wiñoayu','volvamos los dos','let\'s go back, the two of us'],['Wiñon','volví','I came back'])},
  signs:{'2,28':()=>kfSphere(1),'18,24':()=>kfSphere(2)},
  ents:[KF_KUKU(4,12,37),
    kfBoss('tw_sphere','tw_sphere',10,3,[N('Una esfera pasa tan cerca que podrías tocarla. Adentro hay una voz, una sola frase, dicha una vez en una cocina. Si la alcanzas...','A sphere passes so close you could touch it. Inside there is a voice, a single sentence, said once in a kitchen. If you can reach it...'),N('«Cada esfera es un juramento que la torre se está llevando a otro año», dice tu kuku, muy bajito. «Si alcanzamos una antes de que se vaya, a lo mejor todavía se puede contestar.»','"Each sphere is an oath the tower is carrying off to another year," your kuku says, very quietly. "If we reach one before it goes, maybe it can still be answered."')],
      ()=>kfWon('tw_sphere',[{...N('La esfera se raja bajo tus golpes. Y está vacía. La luz que tenía adentro ya va lejos, hacia un año que no conoces. Rompiste la cáscara. El juramento se fue.','The sphere cracks under your blows. And it is empty. The light it held is already far off, heading for a year you do not know. You broke the shell. The oath is gone.'),fx:()=>kzPan('ilu_scatter')},
        L('Kuku','Amuy.','Se fue.','It is gone.'),
        N('Alrededor, todas las demás se sueltan a la vez. Docenas de luces, cada una hacia su tiempo: una a un lof con nieve, una a un trigal, una a una sala de clases. En la corona queda un solo anillo.','All around, the others tear loose at once. Dozens of lights, each toward its own time: one to a lof in snow, one to a wheat field, one to a classroom. In the crown a single ring is left.')],()=>kyHidePanel()))]}));
function kfSphere(n){const k='kx_sph'+n;if(S.flags[k])return say([N('Aquí pasó una esfera. Ya no está.','A sphere passed here. It is gone.')]);S.flags[k]=1;persist();
  say([N(n===1?'Una esfera pálida pasa flotando. Estiras la mano. Se raja como un huevo, sale una luz, y la luz se va por el aire hacia otro año. No alcanzaste ni a oír qué decía.':'Otra esfera, oscura, con una grieta violeta. Corres. Antes de que llegues se abre sola, y lo que tenía adentro se va. Tu kuku te pone la mano en el hombro.',n===1?'A pale sphere drifts past. You reach out. It cracks like an egg, a light comes out, and the light goes off through the air toward another year. You did not even hear what it said.':'Another sphere, dark, with a violet crack. You run. Before you reach it, it opens by itself, and what it held is gone. Your kuku lays her hand on your shoulder.')])}
kyMap('kx5',Object.assign({},KXD,{pbg:'tw_crown',name:'Rangiñ',g:{es:'La torre: la corona, y el anillo del centro',en:'The tower: the crown, and the centre ring'},
  climb:5,chests:kxCh('2,4','18,4'),edges:{down:{to:'kx4',x:10,y:1}},stairs:{to:'kf_stgo',x:17,y:4,req:'ky_done',reqMsg:[N('No hay más arriba. Solo el anillo del centro.','There is nothing higher. Only the centre ring.')]},
  konew:{'10,33':kfRing('Tukulpalayay','Tukulpape',['no recordarán','que recuerden'],['they will not remember','let them remember'],['Tukulpayayu','recordemos los dos','let us two remember'],['Tukulpan','recordé','I remembered'])},
  ents:[KF_KUKU(5,8,37),
    kfBoss('tw_crown','tw_crown',10,15,[N('Los anillos de la corona giran alrededor de ustedes, lentos, enormes. En el centro, en su círculo violeta, la cara de Kallfüray con la boca abierta. Es el único juramento que queda. El primero.','The rings of the crown turn around you, slow and enormous. At the centre, in its violet circle, Kallfüray\'s face with her mouth open. It is the only oath left. The first.'),
      N('«Ese no se lo pudo llevar: es el de ella, el primero, el que sostiene todo lo demás», dice tu kuku. «A ti no te va a oír. A mí, sí. Gasta los anillos, y llévame hasta el centro.»','"That one it could not carry off: it is hers, the first, the one that holds up all the rest," your kuku says. "It will not hear you. It will hear me. Wear the rings down, and take me to the centre."'),L('Kuku','Rangiñ mew amuayu.','Vamos al centro, los dos.','Let\'s go to the centre, the two of us.')],()=>kfEnd())]}));
/* the painted backdrops, once loaded (the cave stands in until then) */
{const _lm=loadMap;loadMap=function(id){const m=MAPS[id];if(m&&m.pbg&&typeof paintedBG==='function'&&paintedBG(m.pbg)){m.bg=m.pbg;m.fog=0}return _lm.apply(this,arguments)}}

/* ---------------- the ending ---------------- */
function kfEnd(){const F=S.flags;try{playSong(SONGS.ending?'ending':'ngen')}catch(e){}
  say([{...N('El anillo violeta se abre como una mano. De adentro sale una mujer de luz, con su makuñ oscuro, la boca todavía abierta. Y por primera vez en más de cien años, de esa boca sale su propia voz.','The violet ring opens like a hand. Out of it comes a woman of light, in her dark makuñ, her mouth still open. And for the first time in more than a hundred years, out of that mouth comes her own voice.'),fx:()=>{kzPan('ilu_finale_song_01');sfx('lvl')}},
    {...L('Kallfüray','Dungupe.','Que hablen.','Let them speak.'),fx:()=>kzPan('ilu_finale_song_02')},
    L('Kallfüray','Dungupe tañi pu püñeñ. Dungupe, ka ñi pu püñeñ ñi pu püñeñ.','Que hablen mis hijos. Que hablen, y los hijos de mis hijos.','Let my children speak. Let them speak, and my children\'s children.'),
    N('Y canta. No es ninguno de los ocho. Es una voz de mujer, sola, que entra en el canto como si siempre le hubieran guardado el lugar. El canto tiene nueve voces.','And she sings. It is none of the eight. It is a woman\'s voice, alone, that enters the song as if its place had always been kept for it. The song has nine voices.'),
    L('Kuku','Kallfüray... Iñche Liwen. Ayün ñi koñi ñi koñi.','Kallfüray... Yo soy Liwen. La hija de la hija de Ayün.','Kallfüray... I am Liwen. The daughter of Ayün\'s daughter.'),
    {...N('Kallfüray la mira. Mira el cordón rojo y negro en su muñeca, y el de la tuya. Sonríe. Y no se deshace: baja del anillo y pisa la piedra, una mujer de luz, con los bordes que se le van como humo.','Kallfüray looks at her. She looks at the red and black cord on her wrist, and at the one on yours. She smiles. And she does not come apart: she steps down from the ring onto the stone, a woman of light, her edges drifting off like smoke.'),fx:()=>kzPan('ilu_dungupe')},
    N('La torre se queda sin cara. Piedra y bronce, nada más. Empieza a deshacerse en niebla, anillo por anillo, desde arriba.','The tower is left without a face. Stone and bronze, nothing more. It begins to come apart into fog, ring by ring, from the top.'),
    N('Y de la niebla sale un sonido que no es una voz. Ngoymalchefe abre lo que tiene por boca, y no le sale nada. La única voz que tuvo era la de ella, y ella se la llevó.','And out of the fog comes a sound that is not a voice. Ngoymalchefe opens what it has for a mouth, and nothing comes out. The only voice it ever had was hers, and she has taken it with her.'),
    N('Pero no se acaba. Lo ves irse, delgado, por todos los hilos a la vez: hacia cada año donde dejó un juramento. Ya no está en un solo tiempo. Está en todos, un poco.','But it does not end. You see it go, thin, along all the threads at once: toward every year where it left an oath. It is no longer in one time. It is in all of them, a little.'),
    {...L('Kallfüray','Kimün chew ñi mülen.','Sé dónde están.','I know where they are.'),fx:()=>kzPan('ilu_kallfuray_tells')},   // the five years in their rings (Gemini, Dec 15)
    N('«Estuve adentro más de cien años. Con mi voz hizo cada uno de sus juramentos, y con mi voz les dijo adónde ir. Los oí salir, uno por uno.»','"I was inside it for more than a hundred years. With my voice it made each of its oaths, and with my voice it told them where to go. I heard them leave, one by one."'),
    L('Kallfüray','Ülkantulayay amuy kiñe lof mew, pire mew.','«No cantarán» se fue a un lof, en la nieve.','"They will not sing" went to a lof, in the snow.'),
    L('Kallfüray','Nütramkalayay amuy kiñe kachilla lelfün mew.','«No conversarán» se fue a un trigal.','"They will not talk together" went to a wheat field.'),
    L('Kallfüray','Kimlayay amuy kiñe chillkatuwe ruka mew.','«No sabrán» se fue a una escuela.','"They will not know" went to a school.'),
    L('Kallfüray','Wiñolayay amuy waria mew.','«No volverán» se fue a la ciudad.','"They will not come back" went to the city.'),
    L('Kallfüray','Tukulpalayay amuy kiñe ñüküf ruka mew.','«No recordarán» se fue a una casa callada.','"They will not remember" went to a quiet house.'),
    N('«A cada uno hay que contestarle allá, en su año, con la gente de su propia casa. Ngoymalchefe va detrás de ellos, delgado. Hay que llegar antes.»','"Each one has to be answered there, in its year, with the people of its own house. Ngoymalchefe is going after them, thin. Someone has to get there first."'),
    N('Levanta una mano. Ya casi no se le ve. «Me queda poco. Me alcanza para abrir una puerta, una vez, para una sola persona.»','She raises a hand. You can hardly see it now. "I have little left. Enough to open one door, once, for one person."'),
    L('Kallfüray','Kiñe müten.','Solo una.','Only one.'),
    N('Tu kuku no lo piensa. Te toma la cara con las dos manos.','Your kuku does not stop to think. She takes your face in both hands.'),
    L('Kuku','Eymi amuaimi. Iñche mülekayan faw.','Tú irás. Yo me quedo aquí.','You will go. I am staying here.'),
    {...N('«Esta corona está hueca ahora. Desde aquí se oyen todos los años, como se oye un valle desde un cerro. Yo me siento en el centro y canto. Donde estés vas a oír el canto, y en el canto te voy a decir por dónde.»','"This crown is hollow now. From here every year can be heard, the way a valley is heard from a hill. I will sit at the centre and sing. Wherever you are you will hear the song, and in the song I will tell you which way."'),fx:()=>kzPan('ilu_finale_dawn')},
    L('Kuku','Ülkantuan. Allkütuaen.','Voy a cantar. Me vas a escuchar.','I will sing. You will listen to me.'),
    {...N('Kallfüray junta las manos y las abre. Entre ellas el aire se raja de arriba abajo, y del otro lado sopla un viento frío que huele a leña y a nieve.','Kallfüray brings her hands together and opens them. Between them the air splits from top to bottom, and from the other side blows a cold wind that smells of firewood and snow.'),fx:()=>{sfx('swirl');kzPan('ilu_door')}},
    L(S.name,'Ka pewayu, kuku!','¡Nos vamos a volver a ver, kuku!','We will see each other again, kuku!'),
    L('Kuku','Ka pewayu.','Nos vamos a volver a ver.','We will see each other again.'),
    {...L('Kallfüray','Amunge!','¡Ve!','Go!'),fx:()=>kzPan('ilu_spiral')}],()=>{kyHidePanel();kfOverlay('spiral',()=>kfEpilogue())})}
/* what the kuku sings as you fall: not what happened, what is to come (Gemini's four epilogue pictures, Dec 13) */
function kfEpilogue(){const pan=k=>()=>kzPan(k);
  say([{...N('Caes. Y por encima del viento oyes a tu kuku, que canta desde la corona. No canta lo que pasó. Canta lo que viene, para que sepas hacia dónde vas.','You fall. And over the wind you hear your kuku, singing from the crown. She is not singing what happened. She is singing what is to come, so that you know what you are going toward.'),fx:()=>kzPan('ilu_kuku_stays',()=>kzPan('ilu_epilogue_city_walk'))},   // the kuku alone in the hollow crown, nine threads (Gemini, Dec 15)
    {...N('Una mañana, ustedes dos caminando junto al Mapocho. La torre, dormida, es un cerro más.','A morning, the two of you walking beside the Mapocho. The tower, asleep, is one more hill.'),fx:pan('ilu_epilogue_city_walk')},
    {...N('Una tarde de mate frente al valle, sin apuro.','An afternoon of mate looking out over the valley, in no hurry.'),fx:pan('ilu_epilogue_mate_overlook')},
    N('Una noche junto al kütral, tu cheche cuenta otra vez el epew que siempre cuenta: el de un muchacho con paja en el pelo, una niña con un cordón rojo y negro en la muñeca, y alguien que llegó de muy lejos. Se ríe, y por fin sabes de dónde conoces esa risa.','A night by the kütral, your cheche tells again the epew he always tells: about a young man with straw in his hair, a girl with a red and black cord on her wrist, and someone who came from very far away. He laughs, and at last you know where you know that laugh from.'),
    {...N('Un día en que la gente se junta otra vez, y todos tienen algo que decir.','A day when the people gather again, and everyone has something to say.'),fx:pan('ilu_epilogue_ngillatun')},
    {...N('Y una noche de estrellas en que apuntas hacia allá y dices: ahí fue.','And a night of stars when you point over there and say: that is where it was.'),fx:pan('ilu_epilogue_starlight')},
    L('Kuku','Ka pewayu.','Nos vamos a volver a ver.','We will see each other again.')],()=>{kyHidePanel();kfOverlay('fin',()=>kfAfter())})}
/* after the ending the game stays where the story can be picked up again: on the crown, before the centre ring */
function kfAfter(){const F=S.flags;F.ky_cleared=1;F.ky_done=1;persist();   // ky_done: the post-game reads it (Dec 18 playtest)
try{AU.name=null}catch(e){}loadMap('kx5',10,30,true);
  setTimeout(()=>{if(!active)say([N('(Fin de Kuyfi Mapu. Tu partida queda aquí, en la corona, antes del anillo del centro, por si quieres ver el final otra vez o seguir buscando secretos.)','(The end of Kuyfi Mapu. Your game stays here, on the crown, before the centre ring, in case you want to see the ending again or go on looking for secrets.)')])},700)}
/* the kuku of today, afterwards */
{const _kt=kpKukuTalk;kpKukuTalk=function(){if(S.flags.ky_done)return say([L('Kuku','Allküfiñ, kuku.','Los oigo, kuku.','I hear them, kuku.'),N('«Cada juramento en su año. Cuando quieras ir, pregúntame. Yo te digo dónde.»','"Each oath in its year. When you want to go, ask me. I will tell you where."'),KYHEAL()]);return _kt.apply(this,arguments)}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_pass&&!F.ky_done&&!F.ky_cleared){if(!F.ky_raised)return{map:'kf_stgo',q:'Santiago',es:'Tu kuku, en la plaza.',en:'Your kuku, in the plaza.'};const n=Math.min(5,kfStage()+1);return{map:'kx'+n,q:'Fütra Langümkewünfe',es:'La torre, parte '+n+'.',en:'The tower, part '+n+'.'}}return _gt.apply(this,arguments)}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kypass=s=>{for(const f of ['ky_pass','ky_kuku_known'])s.flags[f]=1};
  MSET.kyraised=s=>{s.flags.ky_raised=1};
  MSET.kytw4=s=>{for(const f of ['tw_coil','tw_grab','tw_crush','tw_hands','tw_vent','tw_sphere'])s.flags[f]=1;for(const m of ['kx1','kx2','kx3','kx4'])s.flags['t:'+m+':'+KX_RING[m]]=1};
  const B0=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho','kybar0','kybar','kyfirst','kypass'];
  MCHK.push({m:'Kuyfi · Final 4 · la torre se levanta',es:'Santiago: Ngoymalchefe levanta la torre',en:'Santiago: Ngoymalchefe raises the tower',lvl:26,at:['kf_stgo',17,4],set:B0},
    {m:'Kuyfi · Final 4 · la superficie',es:'Arriba, en la calle: la torre entera, por primera vez',en:'Up in the street: the whole tower, for the first time',lvl:26,at:['kf_torres',3,10],set:B0.concat(['kyraised'])},
    {m:'Kuyfi · Final 4 · la subida',es:'El pie de la torre: los anillos de abajo',en:'The foot of the tower: the lowest rings',lvl:26,at:['kx1',10,38],set:B0.concat(['kyraised','kmrev'])},
    {m:'Kuyfi · Final 5 · la corona',es:'Lo más alto: la corona y Dungupe',en:'The very top: the crown and Dungupe',lvl:28,at:['kx5',10,38],set:B0.concat(['kyraised','kytw4'])},
    {m:'Kuyfi · Final 5 · Fütra Langümkewünfe',es:'Prueba: la corona',en:'Test: the crown',lvl:28,at:['kx5',10,27],set:B0.concat(['kyraised','kytw4']),fight:['tw_crown']})},0);

/* Dec 18 (Brandon): the kuku leaving the time stream while the hero falls, in four beats over the first part of the spiral
   (p from 0 to 1): she holds the hero's wrist (her reaching frame, a warm glow where the hands meet); she lets go (hands to
   her chest, a burst of gold where the hands parted, the gap opening); she rises away into the crown's gold, singing (her
   singing frames), smaller and smaller, gold motes and little notes trailing back toward the hero; and she melts into the
   light with a ring of gold. Her own tumble sheet (tumble_kuku) when it has loaded, else her 2x battle poses. */
function kyKukuLeave(c,W,H,p,t,hx,hy,fb){const G=typeof GEMI!=='undefined'?GEMI:null,ok=i=>i&&i.complete&&i.naturalWidth>0,T=G&&G.idl&&G.idl.tumble_kuku,own=T&&T.length>=12&&T.every(ok);
  const St=kyKukuLeave.S&&kyKukuLeave.S.t0<=t&&p>0.005?kyKukuLeave.S:(kyKukuLeave.S={t0:t,parts:[],notes:[],rel:null,burst:0});
  const ease=x=>x*x*(3-2*x),eo=x=>1-(1-x)*(1-x)*(1-x),gx=W*.84,gy=H*.16,draw=(x,y,o)=>kyTumbleWho(c,'kuku',x,y,t,Object.assign({phase:2},o));   // kyTumbleWho keeps her own lean apart from the hero's
  const gold=(x,y,r,a)=>{c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,236,170,'+a+')');g.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
  // the crown's gold, growing as she goes toward it
  gold(gx,gy,18+Math.max(0,p-.2)*60,.25+Math.max(0,p-.3)*.5);
  let x,y,s,a=1,rot,im,pose;
  if(p<.24){// 1 · holding on: beside the hero, her hand on the wrist
    const w=Math.sin(t*.06)*1.5;x=hx+17;y=hy-3+w;s=.58;rot=-.35+Math.sin(t*.05)*.06;im=own?T[3]:null;pose=3;
    gold(hx+9,hy+1,7+Math.sin(t*.2)*1.5,.55)}
  else if(p<.38){// 2 · letting go: the gap opens, her hands come to her chest
    const u=ease((p-.24)/.14);x=hx+17+u*16;y=hy-3-u*10;s=.58;rot=-.35+u*.3;im=own?T[11]:null;pose=2;
    if(!St.burst){St.burst=1;for(let i=0;i<22;i++){const an=Math.random()*6.283,v=.4+Math.random()*1.4;St.parts.push({x:hx+10,y:hy,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:40+Math.random()*30,L:70})}}
    St.rel={x,y}}
  else{// 3 and 4 · rising into the gold, singing, then gone into the light
    const r0=St.rel||{x:hx+33,y:hy-13},u=eo((p-.38)/.62);x=r0.x+(gx-r0.x)*u+Math.sin(t*.04)*3*(1-u);y=r0.y+(gy-r0.y)*u;s=.58*(1-u*.62);rot=-.05+Math.sin(t*.03)*.08;
    a=p<.86?1:Math.max(0,1-(p-.86)/.12);im=own?T[8+Math.floor(t/14)%3]:null;pose=2;
    if(t%3===0&&a>.2)St.parts.push({x:x+(Math.random()-.5)*10,y:y+8,vx:(hx-x)*.004+(Math.random()-.5)*.3,vy:(hy-y)*.004+.2,l:50,L:50});
    if(t%24===0&&a>.3)St.notes.push({x:x+8,y:y-10,l:70});
    if(p>.84){const q=(p-.84)/.16;c.save();c.strokeStyle='rgba(255,230,160,'+(1-q)*.8+')';c.lineWidth=2;c.beginPath();c.arc(gx,gy,10+q*40,0,6.283);c.stroke();c.restore()}}
  // the motes and the notes
  c.save();c.globalCompositeOperation='lighter';for(const m of St.parts){if(m.l<=0)continue;m.x+=m.vx;m.y+=m.vy;m.vx*=.98;m.vy*=.98;m.l--;c.fillStyle='rgba(255,226,150,'+(m.l/m.L)+')';c.fillRect(Math.round(m.x),Math.round(m.y),m.l>m.L*.6?2:1,m.l>m.L*.6?2:1)}c.restore();
  St.parts=St.parts.filter(m=>m.l>0);
  c.save();c.font='9px sans-serif';c.textAlign='center';for(const n of St.notes){if(n.l<=0)continue;n.l--;n.y-=.35;n.x+=Math.sin(n.l*.12)*.3;c.fillStyle='rgba(255,232,150,'+Math.min(1,n.l/30)+')';c.fillText('♪',n.x,n.y)}c.restore();St.notes=St.notes.filter(n=>n.l>0);
  if(a<=0)return true;
  if(draw(x,y,{im,pose,s,rot,a}))return true;
  if(fb){c.save();c.globalAlpha=a;c.drawImage(fb,Math.round(x-fb.width/2),Math.round(y-fb.height/2));c.restore();return true}
  return false}

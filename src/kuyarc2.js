/* ============================================================
   KUYFI MAPU: Pukem, the second arc (upriver)
   After the Ifünche falls, the words of habit (-ke-) are still fading in the lof upriver, Wente lof, where the hearths
   go out by themselves: Trufken, the Ash, Ngoymalchefe's second servant of the winter, lives under a burnt ruka there.
   - four new overworld maps east of the frozen wetland: the winter road, the pass, the dark forest, Wente lof
   - the Ash's cave: two floors and the den
   - two new regulars (trufken wekufü, ayliñ wekufü) mixed with Game 1's old wekufü (pire, kura, mewlen, ko, ngürüfilu, kurü trewa,
     chonchon, laftrache, kolokolo, kütral, dewü), the boss (Trufken) and the secret wekufü of the arc (Fütra tromü)
   - three chains that cross the maps: the salt (the trader's brother, snowed in at the pass), the makuñ (wool from
     the shepherd, kolü from the dark forest, woven for the lonko of Wente lof, who then opens the burnt ruka), the
     three cold hearths (firewood from the road, the pass and the forest)
   - secrets: a riddle nook on the road, a second ice crossing, a frozen pool on the pass, the hidden grove of the dark
     forest, a chest in the trees of Wente lof, and the three fog stones that wake the Fütra tromü on the pass
   ============================================================ */

/* ---------- the wekufü of the second arc ---------- */
ET.trufkenw={name:'trufken wekufü',hp:30,atk:8,xp:20,gold:[10,14],bs:48,ash:1};
ET.ayling={name:'ayliñ wekufü',hp:26,atk:9,xp:22,gold:[11,15],bs:44,ember:1};
ET.trufken={name:'Trufken',hp:170,atk:10,xp:200,gold:[110,110],boss:true,bs:96,spres:1};
ET.ftromu={name:'Fütra tromü',hp:190,atk:12,xp:180,gold:[90,90],boss:true,bs:96,secret:1,fly:true,gust:1,forget:1,spres:1};
/* placeholders until Gemini's sheets arrive (see docs/Kuyfi_Mapu_arco2_Gemini.docx): Game 1 figures re-tinted */
Object.assign(KY_ART,{trufkenw:{src:'mawek',hue:0,sat:.05,br:.7,k:.9},ayling:{src:'kutral',hue:-10,sat:1.4,br:1.1,k:.7},
  trufken:{src:'cherrufe',hue:0,sat:.1,br:.55,k:1.5},ftromu:{src:'kowek',hue:200,sat:.15,br:1.6,k:1.6}});
for(const t of ['trufkenw','ayling','trufken','ftromu']){const a=KY_ART[t];
  if(typeof SPR2!=='undefined'&&SPR2[a.src]){SPR2[t]=SPR2[a.src];if(SPR2[a.src+'@b'])SPR2[t+'@b']=SPR2[a.src+'@b']}
  if(typeof GEMD!=='undefined'&&GEMD.sz&&GEMD.sz[a.src]&&!GEMD.sz[t]){const z=GEMD.sz[a.src];GEMD.sz[t]={cw:Math.round(z.cw*a.k),ch:Math.round(z.ch*a.k),bw:Math.round(z.bw*a.k),bh:Math.round(z.bh*a.k)}}}
/* the old wekufü of the land walk the second arc beside the new ones (Dec 10): Ngoymalchefe's servants wake what was always here */
Object.assign(KY_HABIT,{pire:{r:'küpa',pre:'Pukem mew ',es:'En invierno suele venir.',en:'In winter it usually comes.'},kura:{r:'trana',pre:'Winkul mew ',es:'Del cerro suele caerse.',en:'It usually tumbles down the hill.'},
  kowek:{r:'tripa',pre:'Leufü mew ',es:'Del río suele salir.',en:'It usually comes out of the river.'},nguruvilu:{r:'tripa',pre:'Ko mew ',es:'Del agua suele salir.',en:'It usually comes out of the water.'},
  mewlen:{r:'ñam',pre:'',es:'Suele desaparecer.',en:'It usually vanishes.'},kurutrewa:{r:'lef',pre:'Pun mew ',es:'De noche suele correr.',en:'At night it usually runs.'},
  chonchon:{r:'nagtu',pre:'Pun mew ',es:'De noche suele bajar.',en:'At night it usually comes down.'},trawko:{r:'tripa',pre:'Mawida mew ',es:'Del monte suele salir.',en:'It usually comes out of the forest.'},
  laftrache:{r:'tripa',pre:'Mawida mew ',es:'Del monte suele salir.',en:'It usually comes out of the forest.'},kolokolo:{r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'It usually comes at night.'},
  kutral:{r:'tripa',pre:'Trufken mew ',es:'De la ceniza suele salir.',en:'It usually comes out of the ash.'},dewu:{r:'lef',pre:'Lolo mew ',es:'En la cueva suele correr.',en:'In the cave it usually runs.'}});
Object.assign(KY_HABIT,{trufkenw:{r:'tripa',pre:'Kütral mew ',es:'Del fuego suele salir.',en:'It usually comes out of the fire.'},
  ayling:{r:'tripa',pre:'Trufken mew ',es:'De la ceniza suele salir.',en:'It usually comes out of the ash.'},
  trufken:{r:'tripa',pre:'Kütral mew ',es:'Del fuego suele salir.',en:'It usually comes out of the fire.'},
  ftromu:{r:'ñam',pre:'Puliwen ',es:'De madrugada suele desaparecer.',en:'At dawn it usually vanishes.'}});
/* what they do in the enemy phase */
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t];
  if(T.ash){e.kt=(e.kt||0)+1;const rd=aliveE().filter(x=>x.read>0);if(e.kt%3===0&&rd.length){const x=rd[rnd(rd.length)];x.read=0;   // Dec 10: one reading, not all
      fx.push(e.label+' te sopla ceniza en los ojos: se te borra lo que sabías de '+x.label+'.');fxe.push(e.label+' blows ash in your eyes: what you knew of '+x.label+' is wiped away.');hitsFx.push(()=>{spark(LW-60,100,'#a8a0a0',14);sfx('bad')});return true}
    return false}
  if(T.ember){e.kt=(e.kt||0)+1;if(e.kt%2===1){hitP(e,1.2,{es:' te quema con una brasa',en:' burns you with an ember'});hitsFx.push(()=>{B.flash=8});return true}return false}
  if(e.t==='trufken'){e.kt=(e.kt||0)+1;
    if(e.hidden){e.hidden=0;hitP(e,1.4,{es:' vuelve a juntarse de golpe y te cae encima, ardiendo por dentro',en:' gathers itself all at once and falls on you, burning inside'});hitsFx.push(()=>{B.shake=12});return true}
    if(e.kt%2===0&&e.hp<e.max/2&&e.read>0){e.read=0;   // Dec 10: only below half, and only its own reading
      fx.push('Trufken se derrama sobre el fuego: la ceniza apaga lo que sabías de él.');fxe.push('Trufken pours itself over the fire: the ash puts out what you knew of it.');
      hitsFx.push(()=>{spark(LW-60,100,'#a8a0a0',18);sfx('bad')});return true}
    if(e.kt%3===0&&!(e.read>0)){e.hidden=1;e.hideT=0;fx.push('Trufken se deshace en una nube de ceniza: no se ve dónde está.');fxe.push('Trufken scatters into a cloud of ash: you cannot see where it is.');return true}
    if(e.kt%6===0&&aliveE().length<2){const ne=mkEnemy('ayling');   /* Dec 18 (round-3 playtest): one ayliñ at a time, every sixth round (was two, every fifth) */
      B.en.push(ne);relabel();fx.push('Una brasa salta de la ceniza y se levanta: un ayliñ wekufü.');fxe.push('An ember leaps out of the ash and rises: an ayliñ wekufü.');hitsFx.push(()=>sfx('enc'));return true}
    return false}
  return _act.apply(this,arguments)}}

/* ---------- a new tile: the cold hearth ('h'), relit with a bundle of firewood ---------- */
var TILEX=TILEX||{};
TILEX['h']={draw(c,X,Y,x,y){R(c,X+2,Y+6,12,8,'#2a2428');R(c,X+4,Y+8,8,4,'#4a4246');R(c,X+5,Y+9,6,2,'#6a6266');
    for(const [dx,dy] of [[1,6],[5,4],[10,4],[14,6],[0,10],[15,10],[3,13],[8,14],[12,13]])R(c,X+dx,Y+dy,3,3,'#141014');
    for(const [dx,dy] of [[1,6],[5,4],[10,4],[14,6],[0,10],[15,10],[3,13],[8,14],[12,13]])R(c,X+dx,Y+dy,2,1,'#3a3236');
    R(c,X+3,Y+8,10,1,'#2a2024');R(c,X+6,Y+11,4,1,'#8a8286');if((frame>>5)%4===0)R(c,X+7,Y+3,1,3,'rgba(160,150,156,.6)')},
  act(tx,ty){const F=S.flags,k=tx+','+ty;
    if(!F.kq_hearth_ask)return say([N('Un fogón apagado: piedras negras y ceniza fría. En este lof los fuegos se apagan solos.','A dead hearth: black stones and cold ash. In this lof the fires go out by themselves.')]);
    if((F.kq_wood2||0)-(F.kq_lit||0)<=0)return say([N('Un fogón apagado. Te falta leña para encenderlo: hay atados secos en el camino, en el paso y en el monte oscuro.','A dead hearth. You need firewood to light it: there are dry bundles on the road, on the pass and in the dark forest.')]);
    F['lit:'+CUR+':'+k]=1;F.kq_lit=(F.kq_lit||0)+1;grid[ty][tx]='F';sfx('lvl');persist();
    const ls=[L('Liwen','Üyümayu kütral!','¡Encendamos el fuego, tú y yo!','Let\'s light the fire, you and I!'),N('Apilan la leña y Liwen sopla hasta que prende. Alrededor del fogón, la nieve empieza a derretirse. Fogones encendidos: '+F.kq_lit+' de 3.','You stack the wood and Liwen blows until it catches. Around the hearth the snow starts to melt. Hearths lit: '+F.kq_lit+' of 3.')];
    if(F.kq_lit>=3){F.kq_hearth_done=1;persist();return gainPiwke(ls.concat([N('Los tres fogones de Wente lof arden. La gente sale de las rukas a calentarse las manos, y alguien se acuerda de una palabra que había perdido.','The three hearths of Wente lof are burning. People come out of the rukas to warm their hands, and someone remembers a word they had lost.')]))}
    say(ls)}};
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='h'&&S.flags['lit:'+id+':'+xx+','+yy])grid[yy][xx]='F';return r}}
/* firewood on the second arc's maps feeds the hearths, not the kona */
const KY_ARC2=['k_rupu2','k_wechun','k_kmawida','k_wlof'];
{const _os=onStep;onStep=function(){
  if(mode==='map'&&!active&&M&&KY_ARC2.includes(CUR)&&grid[P.y]&&grid[P.y][P.x]==='y'){setTileFlag(P.x,P.y);S.flags.kq_wood2=(S.flags.kq_wood2||0)+1;sfx('pick');persist();grid[P.y][P.x]=M.floor;
    const left=(S.flags.kq_wood2||0)-(S.flags.kq_lit||0);
    return say([L('','Mamüll','Un atado de leña seca. '+(S.flags.kq_hearth_ask?'Para los fogones de Wente lof: llevas '+left+'.':'Pesa poco y arde bien.'),'A bundle of dry firewood. '+(S.flags.kq_hearth_ask?'For the hearths of Wente lof: you carry '+left+'.':'It weighs little and burns well.'))])}
  return _os.apply(this,arguments)}}
/* the külon of the dark forest gives the kolü for the makuñ */
{const _kb=kulonBush;kulonBush=function(x,y){if(CUR==='k_kmawida'){const F=S.flags;
    if(F.kq_makun_ask&&!F.kq_dye2){F.kq_dye2=1;persist();sfx('pick');return say([L('','Külon','Juntas frutos de külon, negros de tan maduros: kolü para la tejedora de Wente lof.','You gather maki from the külon, black with ripeness: kolü for the weaver of Wente lof.')])}
    return say([N('Un külon viejo, cargado de frutos oscuros. En este monte no llega la escarcha.','An old külon, heavy with dark berries. The frost does not reach into this forest.')])}
  return _kb.apply(this,arguments)}}
/* chests of these maps */
{const _oc=openChest;openChest=function(x,y,what){
  if(what==='kq_gold2'){setTileFlag(x,y);S.gold+=40;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('pick');return say([L('','Meli mari ngülliw','Un lawen y meli mari (40) ngülliw, escondidos en la arboleda detrás del derrumbe.','A lawen and meli mari (40) ngülliw, hidden in the grove behind the slide.')])}
  if(what==='kq_foye2'){setTileFlag(x,y);S.items.foye=(S.items.foye||0)+2;S.gold+=25;persist();sfx('pick');return say([L('','Epu foye','Dos ramas de foye envueltas en lana y epu mari kechu (25) ngülliw. Alguien las guardó para el invierno.','Two foye branches wrapped in wool and epu mari kechu (25) ngülliw. Someone kept them for the winter.')])}
  return _oc.apply(this,arguments)}}
/* the fog stones: three carved stones that name the great fog; whoever reads all three wakes it on the pass */
function kqFogStone(i,tx){return ()=>{const F=S.flags;const first=!F['kq_fog'+i];if(first){F['kq_fog'+i]=1;F.kq_fogn=(F.kq_fogn||0)+1;if(F.kq_fogn>=3)F.kq_fog3=1;persist();sfx('pick')}
  const ls=[L('Kura',tx[0],tx[1],tx[2]),N('Una piedra tallada con una nube de líneas onduladas. '+(first?'Piedras de la niebla leídas: '+F.kq_fogn+' de 3.':'Ya la leíste.'),'A carved stone with a cloud of wavy lines. '+(first?'Fog stones read: '+F.kq_fogn+' of 3.':'You have read it already.'))];
  if(first&&F.kq_fog3)ls.push(N('Al leer la tercera, el aire se enfría de golpe. Allá arriba, en la cornisa del paso, la niebla se está juntando.','As you read the third, the air turns cold all at once. Up there, on the ledge of the pass, the fog is gathering.'));
  say(ls)}}

/* ---------- the maps ---------- */
const KY_NOPASS=[N('El camino del paso está cerrado por un derrumbe de piedras y nieve. Dos losas en el suelo, arriba y abajo del camino, parecen hechas para algo pesado.','The road through the pass is closed by a slide of stones and snow. Two slabs in the ground, above and below the road, look made for something heavy.')];
MAPS.k_menoko.edges.right={to:'k_rupu2',x:1,y:6,req:'ky_pukem_done',reqMsg:[N('Río arriba, hacia el este, el camino sigue entre la niebla. Pero el Ifünche está más cerca: la papay sabia te espera.','Upriver, to the east, the road goes on into the fog. But the Ifünche is closer: the wise papay is waiting for you.')]};
MAPS.k_menoko.rows=MAPS.k_menoko.rows.map((r,y)=>y===6?r.slice(0,28)+'====':r);
const KYK5={q:L('Konew','Rumel amukey, welu turpu witralay. Pukem mew trangliñkey. Chem am ta tatey?','Siempre va, pero nunca se detiene. En invierno se escarcha. ¿Qué será?','It always goes, but it never stops. In winter it frosts over. What could it be?'),
  opts:[{m:'leufü',es:'río',en:'river',ok:1},{m:'kura',es:'piedra',en:'stone'},{m:'ruka',es:'casa',en:'house'},{m:'mamüll',es:'leña',en:'firewood'}],reward:'piwke'};
const KYK6={q:L('Konew','Pun mew pekey, antü mew umawtukey. Mawida mew wirarkey: «kil-kil». Chem am ta tatey?','De noche ve, de día duerme. En el monte grita: «kil-kil». ¿Qué será?','It sees at night, it sleeps by day. In the forest it cries: "kil-kil". What could it be?'),
  opts:[{m:'kilkil',es:'lechuza',en:'owl',ok:1},{m:'ngürü',es:'zorro',en:'fox'},{m:'ufisa',es:'oveja',en:'sheep'},{m:'trewa',es:'perro',en:'dog'}],reward:'piwke'};
const KYK7={q:L('Konew','Kütral chongle, fey mülekey. Kurü ngey, lig ngey, pichikey. Chem am ta tatey?','Cuando el fuego se apaga, ahí queda. Es negra, es gris, es liviana. ¿Qué será?','When the fire goes out, it stays behind. It is black, it is grey, it is light. What could it be?'),
  opts:[{m:'trufken',es:'ceniza',en:'ash',ok:1},{m:'pire',es:'nieve',en:'snow'},{m:'kura',es:'piedra',en:'stone'},{m:'ko',es:'agua',en:'water'}],reward:'piwke'};
STONES.ke2={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chem femkey pu che fill antü?»','Una piedra tallada pregunta: «¿Qué hace la gente todos los días?»','A carved stone asks: "What do people do every day?"'),
    N('-ke- va con quien hace la cosa: witrakey (él/ella suele), witraken (yo suelo), witrakeymi (tú sueles).','-ke- goes with whoever does the thing: witrakey (he/she usually), witraken (I usually), witrakeymi (you usually).')],
  qs:[{q:N('Kimche papay puliwen mew witra___ (suele levantarse temprano).','The wise papay ___ early in the morning (usually gets up).'),o:['witrakey','witraken','witrakeymi'],a:'witrakey'},
      {q:N('Iñche pun mew umawtu___ (yo suelo dormir de noche).','At night I ___ (I usually sleep).'),o:['umawtukey','umawtuken','umawtukeymi'],a:'umawtuken'},
      {q:N('Eymi kütral mew anü___ (tú sueles sentarte junto al fuego).','You ___ by the fire (you usually sit).'),o:['anükey','anüken','anükeymi'],a:'anükeymi'}]};
kyMap('k_rupu2',Object.assign({},KYOUT,{name:'Pire rüpü',g:{es:'El camino de invierno, río arriba',en:'The winter road, upriver'},song:'pew',
  edges:{left:{to:'k_menoko',x:30,y:6},right:{to:'k_wechun',x:1,y:7}},chests:{'25,2':'piwke','29,12':'murke2'},konew:{'25,3':KYK5},
  signs:{'9,4':()=>{const F=S.flags;if(!F.kq_sack){F.kq_sack=1;persist();sfx('pick')}
      say([N('Un saco de cuero tirado en la nieve, roto: sal, desparramada y medio derretida. Hay huellas de un hombre que cojea, hacia el este.','A leather sack dropped in the snow, torn: salt, spilled and half melted. There are tracks of a limping man, heading east.'),
        L('Liwen','Chadi! Trafkintufe ñi peñi ñi chadi.','¡Sal! La sal del hermano del trafkintufe.','Salt! The salt of the trader\'s brother.')])},
    '5,12':kqFogStone(1,['Kiñe wirintungechi kura pi: «Tromü puliwen küpakey, antü mew ñamkey.»','Una piedra tallada: «La niebla suele venir de madrugada y con el sol se va.»','A carved stone: "The fog usually comes at dawn and leaves with the sun."'])},
  ents:[{kind:'enemy',x:7,y:2,party:['trufkenw','pire']},{kind:'enemy',x:16,y:4,party:['tromu','kowek','trufkenw']},{kind:'enemy',x:26,y:7,party:['kuruf','nguruvilu']},{kind:'enemy',x:14,y:11,party:['ayling','pirepiru','pirepiru']},{kind:'enemy',x:24,y:12,party:['kuchifilu','pire','trufkenw']}]}));
kyMap('k_wechun',Object.assign({},KYOUT,{name:'Wechun',g:{es:'El paso: un derrumbe, dos losas',en:'The pass: a slide, two slabs'},song:'pew',
  edges:{left:{to:'k_rupu2',x:32,y:6},up:{to:'k_kmawida',x:16,y:11},right:{to:'k_wlof',x:1,y:7}},chests:{'29,2':'kq_foye2','25,11':'kq_gold2'},
  signs:{'4,5':kqFogStone(2,['Kiñe wirintungechi kura pi: «Tromü mew, che ñamkey; dungu ka ñamkey.»','Una piedra tallada: «En la niebla la gente se pierde; las palabras también se pierden.»','A carved stone: "In the fog people get lost; words get lost too."'])},
  sbt:{t:['2,1','3,1','4,1','5,1','6,1'],boss:'ftromu',flag:'ky_sb2',req:'kq_fog3'},
  ents:[{id:'kq_peni',kind:'npc',look:'seller',x:17,y:6,dir:'right',fixed:1,talk:()=>kqPeniTalk(),bub:['Chadi...','Tañi namun!']},
    {kind:'enemy',x:12,y:2,party:['trangli','kura']},{kind:'enemy',x:12,y:12,party:['piretrewa','kurutrewa','ayling']},{kind:'enemy',x:25,y:7,party:['mewlen','kuruf','tromu']},{kind:'enemy',x:5,y:8,party:['trufkenw','pire','pire']}]}));
kyMap('k_kmawida',Object.assign({},KYOUT,{name:'Kurü mawida',g:{es:'El monte oscuro: aquí no llega la escarcha',en:'The dark forest: the frost does not reach here'},song:'pew',
  edges:{down:{to:'k_wechun',x:16,y:1}},chests:{'25,2':'piwke','26,2':'murke2'},konew:{'25,4':KYK6},
  signs:{'12,3':kqFogStone(3,['Kiñe wirintungechi kura pi: «Fütra tromü wechun mew umawtukey. Küla kura dungule, nepekey.»','Una piedra tallada: «La gran niebla suele dormir en el paso. Cuando hablan tres piedras, despierta.»','A carved stone: "The great fog usually sleeps on the pass. When three stones speak, it wakes."'])},
  ents:[{kind:'enemy',x:5,y:3,party:['kilkil','chonchon','tromu']},{kind:'enemy',x:16,y:3,party:['aliwen','kolokolo']},{kind:'enemy',x:9,y:9,party:['ayling','ayling','laftrache']},{kind:'enemy',x:22,y:8,party:['chonchon','kilkil','trufkenw']},{kind:'enemy',x:3,y:8,party:['aliwen','kolokolo']}]}));
kyMap('k_wlof',Object.assign({},KYOUT,{name:'Wente lof',g:{es:'El lof de arriba: los fogones se apagan solos',en:'The upper lof: the hearths go out by themselves'},song:'pewLof',
  doors:{'5,3':{to:'k_wruka1',x:6,y:7},'15,3':{to:'k_wruka2',x:6,y:7},'25,3':{to:'k_wruka3',x:6,y:7},'5,11':{to:'k_wruka4',x:6,y:7},
    '27,11':{to:'k_bruka',x:6,y:7,req:'kq_makun_done',reqMsg:[N('La ruka quemada. Un kona del lonko está parado en la puerta y niega con la cabeza: aquí no entra nadie sin la palabra del lonko.','The burnt ruka. One of the lonko\'s kona stands in the doorway and shakes his head: no one goes in here without the lonko\'s word.')]}},
  edges:{left:{to:'k_wechun',x:30,y:7}},chests:{'31,2':'piwke'},
  signs:{},
  ents:[{id:'kq_wlonko',kind:'npc',look:'lonko',x:17,y:5,path:[[17,5],[12,5]],pause:160,talk:()=>kqWlonkoTalk(),bub:['Mari mari.','Trufken...']},
    {id:'kq_weaver2',kind:'npc',look:'weaver',fem:1,x:7,y:4,dir:'up',act:'weave',fixed:1,talk:()=>kqWeaver2Talk(),bub:['Ngürekalen.','Kal...']},
    {id:'kq_papay2',kind:'npc',look:'kuku',fem:1,x:27,y:4,dir:'down',fixed:1,seated:1,talk:()=>kqPapay2Talk(),bub:['Tañi füta...','Kuyfi...']},
    {id:'kq_cook2',kind:'npc',look:'cook',fem:1,x:22,y:10,act:'cook',fixed:1,talk:()=>kqCook2Talk(),bub:['Chadi!','Iyael...']},
    {id:'kq_kona2',kind:'npc',look:'kona',x:11,y:9,path:[[11,9],[16,9]],pause:120,talk:()=>kqKona2Talk(),bub:['Kütral chongi.','Wütreley!']},
    {id:'kq_wchild',kind:'npc',look:'child',x:24,y:12,path:[[24,12],[28,12]],pause:90,talk:()=>kqWchildTalk(),bub:['Pire!','Awkantuken!']},
    {id:'kq_wchild2',kind:'npc',look:'childf',fem:1,x:9,y:12,path:[[9,12],[14,12]],pause:70,talk:()=>say([L('Pichi domo','Wütreley. Kütral chongi.','Hace frío. El fuego se apagó.','It is cold. The fire went out.'),N('Una niña se sopla las manos y mira el fogón apagado.','A little girl blows on her hands and looks at the dead hearth.')]),bub:['Wütreley...']},
    {id:'kq_peni2',kind:'npc',look:'seller',x:20,y:8,dir:'down',fixed:1,req:'kq_salt_done',talk:()=>say([L('Peñi','Chaltu may, '+nm()+'. Wüle wüñotuan.','Gracias, '+nm()+'. Mañana vuelvo.','Thank you, '+nm()+'. Tomorrow I go back.'),N('El hermano del trafkintufe descansa la pierna junto al fogón.','The trader\'s brother rests his leg by the hearth.')]),bub:['Chaltu may!']},
    {id:'kq_wdog',kind:'npc',look:'dog',x:14,y:8,path:[[14,8],[18,8],[18,9],[14,9]],pause:40,talk:()=>say([L('Trewa','Wau!','¡Guau!','Woof!'),N('Un perro flaco te huele y vuelve a echarse junto al fogón frío, como si todavía diera calor.','A thin dog sniffs you and lies back down by the cold hearth, as if it still gave warmth.')])}]}));
kyMap('k_wruka1',Object.assign({},MAPS.l_ruka1,{region:'pukem',era:'past',name:'Ngürekafe ñi ruka',g:{es:'La ruka de la tejedora de Wente lof',en:'The ruka of the weaver of Wente lof'},chests:{'11,2':'lawen1'},edges:{down:{to:'k_wlof',x:5,y:4}},
  ents:[{id:'kq_wfam1',kind:'npc',look:'childf',fem:1,x:9,y:5,dir:'left',fixed:1,seated:1,talk:()=>say([L('Pichi domo','Tañi ñuke ngürekakey.','Mi madre suele tejer.','My mother usually weaves.'),N('«Y yo suelo mirar», dice la niña, y se ríe.','"And I usually watch," says the girl, and laughs.')])}]}));
kyMap('k_wruka2',Object.assign({},MAPS.l_trawun,{region:'pukem',era:'past',name:'Lonko ñi ruka',g:{es:'La ruka del lonko de Wente lof',en:'The ruka of the lonko of Wente lof'},chests:{},signs:{},edges:{down:{to:'k_wlof',x:15,y:4}},
  ents:[{id:'kq_wfam2',kind:'npc',look:'cook',fem:1,x:4,y:4,dir:'right',fixed:1,act:'cook',talk:()=>say([L('Domo','Tañi füta lonko ngey. Rumel nütramkakey.','Mi marido es el lonko. Siempre está hablando.','My husband is the lonko. He is always talking.'),N('«Y desde que se quemó esa ruka, habla menos», dice en voz baja.','"And since that ruka burned, he talks less," she says quietly.')])}]}));
kyMap('k_wruka3',Object.assign({},MAPS.l_trawun,{region:'pukem',era:'past',name:'Papay ñi ruka',g:{es:'La ruka de la papay de Wente lof',en:'The ruka of the papay of Wente lof'},chests:{'11,2':'murke2'},signs:{},edges:{down:{to:'k_wlof',x:25,y:4}},ents:[]}));
kyMap('k_wruka4',Object.assign({},MAPS.l_ruka1,{region:'pukem',era:'past',name:'Kiñe ruka',g:{es:'Una ruka de Wente lof',en:'A ruka of Wente lof'},chests:{},edges:{down:{to:'k_wlof',x:5,y:12}},
  ents:[{id:'kq_wfam3',kind:'npc',look:'elder',x:4,y:4,dir:'right',fixed:1,seated:1,talk:()=>say([L('Chachay','Kuyfi, tüfachi lof mew, kütral turpu chongkelafuy.','Antes, en este lof, el fuego nunca se apagaba.','In the old days, in this lof, the fire never went out.'),N('El viejo mira las brasas frías y se tapa con el makuñ hasta la nariz.','The old man looks at the cold embers and pulls the makuñ up to his nose.')])}]}));
kyMap('k_bruka',Object.assign({},MAPS.l_ruka2,{region:'pukem',era:'past',name:'Lüpümngechi ruka',g:{es:'La ruka quemada',en:'The burnt ruka'},ruin:1,chests:{},
  edges:{down:{to:'k_wlof',x:27,y:12}},stairs:{to:'kt1',x:1,y:5},
  signs:{},ents:[]}));
kyMap('kt1',Object.assign({},KYD,{name:'Trufken ñi lolo · 1',g:{es:'La cueva de la Ceniza (piso 1)',en:'The Ash\'s cave (floor 1)'},
  edges:{left:{to:'k_bruka',x:7,y:5}},stairs:{to:'kt2',x:1,y:5},chests:{'3,8':'lawen1','20,1':'piwke','11,9':'murke2'},konew:{'11,8':KYK7},
  pz:{kind:'J',tiles:{'11,2':{lab:'puliwen',col:'#ffe090',i:0},'14,2':{lab:'rangiantü',col:'#ffb040',i:1},'17,2':{lab:'pun',col:'#8090ff',i:2}}},
  signs:{'13,8':[L('Kura','Kiñe wirintungechi kura pi: «Puliwen, rangiantü, pun.»','Una piedra tallada: «mañana, mediodía, noche». El día camina en orden. Tres braseros esperan su fuego.','A carved stone: "morning, midday, night". The day walks in order. Three braziers wait for their fire.')]},
  ents:[{kind:'enemy',x:4,y:3,party:['trufkenw','kolokolo']},{kind:'enemy',x:13,y:5,party:['ayling','kutral']},{kind:'enemy',x:16,y:7,party:['dewu','dewu','trufkenw']}]}));
kyMap('kt2',Object.assign({},KYD,{name:'Trufken ñi lolo · 2',g:{es:'La cueva de la Ceniza (piso 2)',en:'The Ash\'s cave (floor 2)'},
  edges:{left:{to:'kt1',x:19,y:9}},stairs:{to:'kt_den',x:8,y:9},chests:{'13,2':'lawen1','19,1':'piwke'},stones:{'14,5':'ke2'},
  signs:{'16,8':[N('Rayado en la pared, con un dedo de ceniza: «Lo que la gente hace siempre, la Ceniza se lo come primero».','Scratched on the wall with an ashy finger: "What people always do, the Ash eats first".')]},
  ents:[{kind:'enemy',x:5,y:2,party:['kutral','ayling','dewu']},{kind:'enemy',x:12,y:8,party:['kolokolo','kolokolo','trufkenw']},
    {id:'ktmini',kind:'enemy',x:17,y:5,   /* Dec 19 (Brandon: you could walk around the minibosses): now in front of the stone door, the only way down */party:['ayling','ayling','ayling'],fixed:1,mini:1,flag:'ktmini',pre:[N('Tres brasas grandes cuidan la puerta de la bajada: ayliñ wekufü, encendidos por dentro.','Three big embers guard the door to the way down: ayliñ wekufü, burning inside.')]}]}));
kyMap('kt_den',Object.assign({},KYD,{name:'Trufken ñi ruka',g:{es:'La cueva de la Ceniza',en:'The Ash\'s den'},
  stairs:{to:'kt2',x:19,y:6},
  ents:[{id:'truf',kind:'enemy',x:8,y:4,party:['trufken'],fixed:1,boss:1,flag:'ky_truf',
    pre:[N('El fondo de la cueva es un fogón enorme y muerto. La ceniza se mueve sola: se levanta, se junta, toma forma de hombre encorvado con brasas por ojos. En cada brasa hay una palabra que alguien decía todos los días.','The bottom of the cave is one huge dead hearth. The ash moves by itself: it rises, gathers, takes the shape of a stooped man with embers for eyes. In each ember is a word someone used to say every day.'),
      L('Liwen','Trufken! Kütral mew tripakey: nütramkayayu.','¡La Ceniza! Del fuego suele salir: conversemos, tú y yo.','The Ash! It usually comes out of the fire: let\'s talk it over, you and I.')],
    post:()=>kyTrufWon()}]}));
WARPS.pukem.push({m:'Wente lof',es:'El lof de arriba (río arriba)',en:'The upper lof (upriver)',to:['k_wlof',2,7]},{m:'Wechun',es:'El kütral del paso',en:'The kütral on the pass',to:['k_wechun',6,9]});
/* the secret wekufü of the arc wakes on the ledge of the pass */
{const _sbw=sbossWake;sbossWake=function(sb){if(sb.boss!=='ftromu')return _sbw.apply(this,arguments);
  say([N('En la cornisa del paso la niebla se junta hasta hacerse cuerpo: una cara ancha y gris, sin boca, con dos ojos de agua. Donde pasa, la nieve se borra y las huellas también. Un Fütra tromü, la niebla entera.','On the ledge of the pass the fog gathers until it has a body: a broad grey face with no mouth and two eyes of water. Where it passes, the snow is erased, and the tracks too. A great tromü, the whole fog.'),
       (typeof kyfTwOpen!=='function'||kyfTwOpen('kintu')?L('Liwen','Fütra tromü! Kintuayu: ñamkey.','¡La gran niebla! Busquémosla, tú y yo: se desaparece.','The great fog! Let\'s look for it, you and I: it vanishes.'):L('Liwen','Fütra tromü! Ñamkey.','¡La gran niebla! Se desaparece.','The great fog! It vanishes.'))],()=>startBattle(['ftromu'],{boss:1,sflag:sb.flag}))}}
{const _eb=endBattle;endBattle=function(how){if(B&&B.o&&B.o.sflag==='ky_sb2'&&how==='win'){S.gold+=60;S.items.lawen=(S.items.lawen||0)+2}return _eb.apply(this,arguments)}}   // the generic secret-wekufü reward (a piwke) follows; the fog also leaves two lawen and 60 ngülliw

/* ---------- the people and their chains ---------- */
/* the wise papay sends you upriver once the Ifünche has fallen */
{const _kk=kyKimcheTalk;kyKimcheTalk=function(){const F=S.flags;
  if(F.ky_ifun&&!F.kq_arc2){F.kq_arc2=1;persist();sfx('lvl');
    return say([L('Kimche papay','Kümey, weche. Welu petu ñamkey dungu.','Bien, joven. Pero todavía se pierden palabras.','Good, young one. But words are still being lost.'),
      N('«Río arriba, al este del humedal, está Wente lof, el lof de arriba. Allá los fogones se apagan solos y la gente se olvida de lo que hace todos los días: witrakey, ikey, ngürekakey. El hermano del trafkintufe fue con sal hace días y no ha vuelto.»','"Upriver, east of the wetland, is Wente lof, the upper lof. There the hearths go out by themselves and people forget what they do every day: witrakey, ikey, ngürekakey. The trader\'s brother went up with salt days ago and has not come back."'),
      L('Kimche papay','Amumu, Liwen engu. Wente lof mew.','Vayan, los dos, tú y Liwen. A Wente lof.','Go, the two of you, you and Liwen. To Wente lof.'),
      L('Liwen','Amuayu!','¡Vamos, tú y yo!','Let\'s go, you and I!')])}
  if(F.kq_arc2&&!F.ky_truf)return say([L('Kimche papay','Wente lof mew kütral chongkey.','En Wente lof el fuego suele apagarse.','In Wente lof the fire usually goes out.'),N('«Lo que apaga el fuego se come primero lo que la gente hace siempre. Lean las piedras, enciendan los fogones, y no entren a esa ruka sin la palabra de su lonko.»','"What puts out the fire eats first what people always do. Read the stones, light the hearths, and do not enter that ruka without its lonko\'s word."')]);
  if(F.ky_truf)return say([L('Kimche papay','Pukem mew pirekey. Welu pewün ka küpakey.','En invierno suele nevar. Pero la primavera también suele llegar.','In winter it usually snows. But spring usually comes too.')]);
  return _kk.apply(this,arguments)}}
/* the trader of the lof asks after his brother */
{const _tt=kyTraderTalk;kyTraderTalk=function(){const F=S.flags;
  if(F.kq_arc2&&!F.kq_salt_done&&!F.kq_peni_ask){F.kq_peni_ask=1;persist();
    return say([L('Trafkintufe','Tañi peñi Wente lof mew amuy, chadi yeniey. Petu wüñolay.','Mi hermano fue a Wente lof con sal. Todavía no vuelve.','My brother went to Wente lof with salt. He has not come back yet.'),N('«Si lo ven por el camino, díganle que vuelva. Y si se le cayó la sal, que la recoja: en Wente lof la esperan.»','"If you see him on the road, tell him to come back. And if he dropped the salt, to pick it up: they are waiting for it in Wente lof."')])}
  if(F.kq_salt_done&&!F.kq_peni_thanks){F.kq_peni_thanks=1;S.gold+=30;persist();sfx('lvl');
    return say([L('Trafkintufe','Chaltu may! Tañi peñi mongeley.','¡Gracias! Mi hermano está vivo.','Thank you! My brother is alive.'),N('Te da küla mari (30) ngülliw «por la sal que llegó».','He gives you küla mari (30) ngülliw "for the salt that arrived".')])}
  return _tt.apply(this,arguments)}}
/* the shepherd gives wool for the makuñ, if you know what his sheep always do */
{const _st=kyShepherdTalk;kyShepherdTalk=function(){const F=S.flags;
  if(F.kq_makun_ask&&!F.kq_wool2){const opts=kyShuf(['ikey','iken','ikeymi']).map(o=>({m:'kachu '+o,v:o}));
    return say([L('Kamañ','Kal? May, müley. Welu kiñe dungu ramtuaeyu.','¿Lana? Sí, hay. Pero te pregunto una cosa.','Wool? Yes, there is. But let me ask you one thing.'),N('«¿Qué hace siempre la oveja? Come pasto. Dilo bien: la oveja suele comer pasto.»','"What does the sheep always do? It eats grass. Say it right: the sheep usually eats grass."')],()=>
      choose({m:'Ufisa kachu i___',es:'La oveja suele comer pasto:',en:'The sheep usually eats grass:'},opts,v=>{
        if(v!=='ikey'){sfx('bad');return say([N(v==='iken'?'-ken es «yo suelo». La oveja es ella.':'-keymi es «tú sueles». Hablas de la oveja.',v==='iken'?'-ken is "I usually". The sheep is "it".':'-keymi is "you usually". You are talking about the sheep.')],kyShepherdTalk)}
        F.kq_wool2=1;persist();sfx('lvl');
        say([L(nm(),'Ufisa kachu ikey.','La oveja suele comer pasto.','The sheep usually eats grass.'),N('El pastor se ríe y te da un atado grande de lana blanca. «Para la tejedora de arriba. Que no se la coma otra vez el zorro.»','The shepherd laughs and gives you a big bundle of white wool. "For the weaver up there. Do not let the fox eat it again."')])},true))}
  return _st.apply(this,arguments)}}
/* the trader's brother, snowed in at the pass */
function kqPeniTalk(){const F=S.flags;
  if(F.kq_salt_done)return say([L('Peñi','Wente lof mew amuan, pichi pichi.','Iré a Wente lof, de a poco.','I will go to Wente lof, little by little.')]);
  if(F.kq_salt)return say([L('Peñi','Chadi yenge! Wente lof mew.','¡Lleva la sal! A Wente lof.','Carry the salt! To Wente lof.'),N('«La que cocina junto al fogón grande la está esperando.»','"The woman who cooks by the big hearth is waiting for it."')]);
  if(!F['gate:k_wechun'])return say([L('Peñi','Rüpü ngelay. Tañi namun kutrani.','No hay camino. Me duele la pierna.','There is no road. My leg hurts.'),
    N('Un hombre sentado en la nieve, con un saco a medio llenar, señala el derrumbe. «Cayó anoche. Las dos losas de arriba y de abajo levantan las piedras, dicen, si les ponen algo pesado encima. Yo con esta pierna no empujo nada.»','A man sitting in the snow, with a half-filled sack, points at the slide. "It came down last night. The two slabs above and below lift the stones, they say, if something heavy is put on them. With this leg I cannot push anything."')]);
  const opts=kyShuf(['yeayu','yenge','yemu']).map(o=>({m:'chadi '+o,v:o}));
  say([L('Peñi','Rüpü wiñotuy! Kümey.','¡Volvió el camino! Bien.','The road is back! Good.'),N('«Yo no puedo cargar. ¿Cómo me dices «llevémosla, tú y yo»? Tú cargas, yo cojeo detrás.»','"I cannot carry. How do you tell me "let\'s carry it, you and I"? You carry, I limp along behind."')],()=>
    choose({m:'chadi ye___',es:'Llevémosla, tú y yo:',en:'Let\'s carry it, you and I:'},opts,v=>{
      if(v!=='yeayu'){sfx('bad');return say([N(v==='yenge'?'-nge es «llévala tú». Él quería ir contigo.':'-mu les habla a otros dos.',v==='yenge'?'-nge is "you carry it". He wanted to go with you.':'-mu speaks to two others.')],kqPeniTalk)}
      F.kq_salt=1;persist();sfx('ok');
      say([L(nm(),'Chadi yeayu!','¡Llevémosla, tú y yo!','Let\'s carry it, you and I!'),N('Te echas el saco al hombro. Pesa como una piedra. «La cocinera del fogón grande, en Wente lof», dice él, y se levanta apoyado en su palo.','You shoulder the sack. It weighs like a stone. "The cook at the big hearth, in Wente lof," he says, and gets up leaning on his stick.')])},true))}
/* Wente lof */
function kqWlonkoTalk(){const F=S.flags;
  if(F.ky_truf)return say([L('Lonko','Kümey, '+nm()+'. Kütral petu üyküley.','Bien, '+nm()+'. El fuego sigue encendido.','Good, '+nm()+'. The fire is still burning.'),N('El lonko de Wente lof te saluda con la mano en el pecho.','The lonko of Wente lof greets you with his hand on his chest.')]);
  if(F.kq_makun_done)return say([L('Lonko','Konmu. Trufken chi ruka mew müley.','Entren. La Ceniza está en esa ruka.','Go in. The Ash is in that ruka.'),N('«Bajo el piso quemado hay una cueva. Lo que apaga nuestros fuegos vive ahí.»','"Under the burnt floor there is a cave. What puts out our fires lives there."')]);
  if(F.kq_makun){F.kq_makun_done=1;persist();sfx('lvl');
    return say([L('Lonko','Makuñ! Chumngechi...?','¡Un makuñ! ¿Cómo...?','A makuñ! How...?'),N('Se lo pone sobre los hombros. Es el primer tejido nuevo que entra a Wente lof desde que se quemó la ruka. Te mira largo. «Ya eres de aquí. Entren a la ruka quemada: lo que apaga nuestros fuegos vive abajo.»','He puts it over his shoulders. It is the first new weaving to enter Wente lof since the ruka burned. He looks at you for a long time. "You are one of us now. Go into the burnt ruka: what puts out our fires lives below."')])}
  if(!F.kq_makun_ask){F.kq_makun_ask=1;F.kq_hearth_ask=1;persist();
    return say([L('Lonko','Mari mari. Iney eymu?','Hola. ¿Quiénes son ustedes dos?','Hello. Who are you two?'),
      N('El lonko de Wente lof te escucha con los brazos cruzados. «Esa ruka se quemó en una noche sin viento. Desde entonces los fogones se apagan solos y la gente se olvida de lo que hace todos los días. Nadie entra ahí sin mi palabra. Y mi palabra no la doy a cualquiera: mi lof tiene frío y no tiene ni un makuñ nuevo que ponerse.»','The lonko of Wente lof listens with his arms crossed. "That ruka burned on a night with no wind. Since then the hearths go out by themselves and people forget what they do every day. No one goes in there without my word. And I do not give my word to just anyone: my lof is cold and has not a single new makuñ to put on."'),
      L('Liwen','Makuñ... ngürekafe mew amuayu.','Un makuñ... vamos donde la tejedora, tú y yo.','A makuñ... let\'s go to the weaver, you and I.')])}
  say([L('Lonko','Makuñ ngelay, dungu ngelay.','Sin makuñ no hay palabra.','No makuñ, no word.'),N('«Enciendan los fogones, si quieren ayudar. Y traigan un makuñ.»','"Light the hearths, if you want to help. And bring a makuñ."')])}
function kqWeaver2Talk(){const F=S.flags;
  if(F.kq_makun)return say([L('Ngürekafe','Ngürekalen.','Estoy tejiendo.','I am weaving.'),N('La tejedora ya empezó otro makuñ, para la niña.','The weaver has already started another makuñ, for the girl.')]);
  if(!F.kq_makun_ask)return say([L('Ngürekafe','Ngürekalen... welu kal ngelay.','Estoy tejiendo... pero no hay lana.','I am weaving... but there is no wool.')]);
  if(F.kq_wool2&&F.kq_dye2){const opts=kyShuf(['ngürekakey','ngürekaken','ngürekakeymi']).map(o=>({m:o,v:o}));
    return say([L('Ngürekafe','Kal ka kolü! Fewla ngürekayan.','¡Lana y kolü! Ahora tejeré.','Wool and kolü! Now I will weave.'),N('«Mientras tejo, dime una cosa: ¿qué hago yo todos los días? Dilo de mí: ella suele tejer.»','"While I weave, tell me one thing: what do I do every day? Say it about me: she usually weaves."')],()=>
      choose({m:'Ngürekafe ngüreka___',es:'La tejedora suele tejer:',en:'The weaver usually weaves:'},opts,v=>{
        if(v!=='ngürekakey'){sfx('bad');return say([N(v==='ngürekaken'?'-ken es «yo suelo». Hablas de ella.':'-keymi es «tú sueles». Está bien si le hablas a ella, pero te pidió que lo dijeras de ella: -y.',v==='ngürekaken'?'-ken is "I usually". You are talking about her.':'-keymi is "you usually". Fine if you speak to her, but she asked you to say it about her: -y.')],kqWeaver2Talk)}
        F.kq_makun=1;persist();sfx('lvl');
        say([L(nm(),'Ngürekafe ngürekakey.','La tejedora suele tejer.','The weaver usually weaves.'),N('Teje dos días con sus noches. Al tercero te pone en los brazos un makuñ gris con una franja de kolü: para el lonko.','She weaves two days and their nights. On the third she puts in your arms a grey makuñ with a stripe of kolü: for the lonko.')])},true))}
  say([L('Ngürekafe','Kal duamün, ka kolü.','Necesito lana, y kolü.','I need wool, and kolü.'),N('«Lana: el pastor del lof de abajo tiene. Kolü: el külon del monte oscuro, al norte del paso, da frutos hasta en pukem.» Llevas: '+(F.kq_wool2?'lana':'sin lana')+', '+(F.kq_dye2?'kolü':'sin kolü')+'.','"Wool: the shepherd of the lower lof has some. Kolü: the külon of the dark forest, north of the pass, bears fruit even in pukem." You have: '+(F.kq_wool2?'wool':'no wool')+', '+(F.kq_dye2?'kolü':'no kolü')+'.')])}
function kqPapay2Talk(){const F=S.flags;
  if(F.kq_papay2_done)return say([L('Papay','Witrakey, kintukey, wüñokey.','Se levanta, busca, vuelve.','He gets up, he looks, he comes back.'),N('La papay repite las costumbres de su marido como una canción, para no perderlas otra vez.','The papay repeats her husband\'s habits like a song, so as not to lose them again.')]);
  if(!F.kq_makun_ask)return say([L('Papay','Tañi füta... chem femkey?','Mi marido... ¿qué es lo que hace?','My husband... what is it he does?'),N('Una anciana mira el fogón apagado con la cara de quien busca una palabra.','An old woman looks at the dead hearth with the face of someone searching for a word.')]);
  const Q=[{q:['Mi marido suele levantarse de madrugada: puliwen witra___','My husband usually gets up at dawn: puliwen witra___'],r:'witra',a:'key'},
    {q:['Yo suelo dormir de noche: pun mew umawtu___','I usually sleep at night: pun mew umawtu___'],r:'umawtu',a:'ken'},
    {q:['Tú sueles sentarte junto al fuego: kütral mew anü___','You usually sit by the fire: kütral mew anü___'],r:'anü',a:'keymi'}];
  let i=0;const ask=()=>{if(i>=Q.length){F.kq_papay2_done=1;persist();
      return gainPiwke([L('Papay','Fey! Witrakey, kintukey, wüñokey.','¡Eso! Se levanta, busca, vuelve.','That is it! He gets up, he looks, he comes back.'),N('«Se me habían ido las palabras de todos los días. Las tuyas me las devolvieron.» Te pone en la mano algo rojo que guardaba en el seno.','"The everyday words had left me. Yours brought them back." She puts in your hand something red she kept at her breast.')])}
    const q=Q[i];choose({m:q.r+'___',es:q.q[0],en:q.q[1]},kyShuf(['key','ken','keymi']).map(o=>({m:q.r+o,v:o})),v=>{if(v===null)return;if(v!==q.a){sfx('bad');return say([N(v==='key'?'-key es «él/ella suele».':v==='ken'?'-ken es «yo suelo».':'-keymi es «tú sueles». Mira quién hace la cosa.',v==='key'?'-key is "he/she usually".':v==='ken'?'-ken is "I usually".':'-keymi is "you usually". Look at who does the thing.')],ask)}i++;sfx('ok');ask()},true)};
  say([L('Papay','Tañi füta... chem femkey? Ngoymafiñ.','Mi marido... ¿qué es lo que hace? Se me olvidó.','My husband... what is it he does? I have forgotten.'),N('«Ayúdame a decirlo. Lo que él hace, lo que yo hago, lo que tú haces. Todos los días.»','"Help me say it. What he does, what I do, what you do. Every day."')],ask)}
function kqCook2Talk(){const F=S.flags;
  if(F.kq_salt_done)return say([L('Papay','Chadi mew, iyael kümey!','¡Con sal, la comida está buena!','With salt, the food is good!'),N('Revuelve una olla que por fin huele a algo. «Come.»','She stirs a pot that finally smells of something. "Eat."'),Object.assign(N('',''),{fx:()=>{if(S.hp<maxHP()){S.hp=Math.min(maxHP(),S.hp+4);sfx('heal')}}})]);
  if(!F.kq_salt)return say([L('Papay','Chadi ngelay. Iyael kümelay.','No hay sal. La comida no está buena.','There is no salt. The food is not good.'),N('La cocinera del fogón grande revuelve una olla sin ganas. «El de abajo iba a traer sal. No llegó.»','The cook at the big hearth stirs a pot without much heart. "The man from below was bringing salt. He did not arrive."')]);
  const opts=kyShuf(['ikey','iken','ikeymi']).map(o=>({m:'chadi mew '+o,v:o}));
  say([L('Papay','Chadi! Chaltu may.','¡Sal! Gracias.','Salt! Thank you.'),N('Mete la mano en el saco y prueba. «Mi marido siempre come con sal. Sin sal no come. Dilo de él: suele comer con sal.»','She puts her hand in the sack and tastes. "My husband always eats with salt. Without salt he does not eat. Say it about him: he usually eats with salt."')],()=>
    choose({m:'Tañi füta chadi mew i___',es:'Mi marido suele comer con sal:',en:'My husband usually eats with salt:'},opts,v=>{
      if(v!=='ikey'){sfx('bad');return say([N(v==='iken'?'-ken es «yo suelo». Es el marido quien come.':'-keymi es «tú sueles». Hablas del marido.',v==='iken'?'-ken is "I usually". It is the husband who eats.':'-keymi is "you usually". You are talking about the husband.')],kqCook2Talk)}
      F.kq_salt_done=1;S.gold+=25;S.items.kofke=(S.items.kofke||0)+3;persist();sfx('lvl');
      say([L(nm(),'Chadi mew ikey.','Suele comer con sal.','He usually eats with salt.'),N('Echa un puñado a la olla. Te da küla kofke y epu mari kechu (25) ngülliw. El hermano del trafkintufe llega cojeando detrás de ti y se sienta junto al fogón.','She throws a handful into the pot. She gives you three kofke and epu mari kechu (25) ngülliw. The trader\'s brother comes limping in behind you and sits down by the hearth.')],
        ()=>{const e=M.ents.find(x=>x.id==='kq_peni2');if(e&&!ents.find(x=>x.id==='kq_peni2'))loadMap(CUR,P.x,P.y,true)})},true))}
function kqKona2Talk(){const F=S.flags;
  if(F.kq_hearth_done)return say([L('Weche','Kütral üyküley!','¡El fuego está encendido!','The fire is lit!'),N('El kona cuida los tres fogones como si fueran tres guaguas.','The kona tends the three hearths as if they were three babies.')]);
  F.kq_hearth_ask=1;persist();
  say([L('Weche','Küla kütral chongi. Mamüll ngelay.','Tres fogones se apagaron. No hay leña.','Three hearths went out. There is no firewood.'),N('«Los prendemos y se apagan. Y ya no queda leña seca en el lof: hay que traerla del camino, del paso y del monte oscuro. Si traen, préndanlos ustedes: a nosotros se nos apagan.» Llevas '+((F.kq_wood2||0)-(F.kq_lit||0))+' atados.','"We light them and they go out. And there is no dry firewood left in the lof: it has to come from the road, the pass and the dark forest. If you bring some, light them yourselves: ours go out." You carry '+((F.kq_wood2||0)-(F.kq_lit||0))+' bundles.')])}
function kqWchildTalk(){const F=S.flags;
  if(F.kq_wchild_done)return say([L('Pichi che','Pire mew awkantuken!','¡Suelo jugar en la nieve!','I usually play in the snow!'),N('El niño te tira una bola de nieve y sale corriendo.','The child throws a snowball at you and runs off.')]);
  const opts=kyShuf(['awkantuken','awkantukey','awkantukeymi']).map(o=>({m:'pire mew '+o,v:o}));
  say([L('Pichi che','Eymi chem femkeymi?','¿Tú qué sueles hacer?','What do you usually do?'),N('«Yo juego en la nieve. Todos los días. ¿Cómo lo digo? Yo suelo jugar en la nieve.»','"I play in the snow. Every day. How do I say it? I usually play in the snow."')],()=>
    choose({m:'Iñche pire mew awkantu___',es:'Yo suelo jugar en la nieve:',en:'I usually play in the snow:'},opts,v=>{
      if(v!=='awkantuken'){sfx('bad');return say([N(v==='awkantukey'?'-key es «él suele». El niño habla de sí mismo: -n.':'-keymi es «tú sueles». El niño habla de sí mismo: -n.',v==='awkantukey'?'-key is "he usually". The child is talking about himself: -n.':'-keymi is "you usually". The child is talking about himself: -n.')],kqWchildTalk)}
      F.kq_wchild_done=1;S.gold+=20;persist();sfx('lvl');
      say([L('Pichi che','Pire mew awkantuken!','¡Suelo jugar en la nieve!','I usually play in the snow!'),N('Lo grita tres veces para no olvidarlo y te da epu mari (20) ngülliw que encontró en la nieve.','He shouts it three times so as not to forget it and gives you epu mari (20) ngülliw he found in the snow.')])},true))}

/* ---------- the end of the first arc now points upriver; the end of Pukem comes with the Ash ---------- */
function kyIfunWon(){sfx('lvl');S.flags.ky_ifun=1;S.flags.ky_pukem_done=1;persist();
  say([N('El Ifünche cae de rodillas. El hilo rojo de su boca se corta solo, y de adentro salen, de golpe, todas las palabras robadas: alientos, nombres, cantos, una canción de cuna. La cueva se llena de voces y luego se calla.','The Ifünche falls to its knees. The red thread of its mouth snaps by itself, and out of it come, all at once, every stolen word: breaths, names, songs, a lullaby. The cave fills with voices and then goes quiet.'),
    N('El Ifünche, sin palabras ajenas adentro, es solo un niño torcido y viejo. Se mete por una grieta y no vuelve.','The Ifünche, with no one else\'s words inside it, is only a twisted old child. It slips into a crack and does not come back.'),
    L('Liwen','Chaltu may, '+nm()+'. Kom che ñi dungun wiñotuy.','Gracias, '+nm()+'. Volvieron las palabras de toda la gente.','Thank you, '+nm()+'. Everyone\'s words have come back.')],
    ()=>{loadMap('k_lof',14,6,true);setTimeout(()=>say([
      N('Esa noche, en el lof, nadie se olvida de nada. La papay sabia canta, y todos saben la letra.','That night, in the lof, no one forgets anything. The wise papay sings, and everyone knows the words.'),
      N('Pero al amanecer la papay sabia te llama junto al kütral. Mira hacia el este, río arriba, donde el humo de otro lof ya no sube.','But at dawn the wise papay calls you to the kütral. She looks east, upriver, where the smoke of another lof no longer rises.'),
      L('Kimche papay','Wente lof mew kütral chongkey.','En Wente lof el fuego suele apagarse.','In Wente lof the fire usually goes out.')]),500)})}
function kyTrufWon(){sfx('lvl');S.flags.ky_truf=1;S.flags.ky_pukem2_done=1;persist();
  say([N('Trufken se desploma en un montón de ceniza. Las brasas de sus ojos ruedan por el suelo y, una por una, se apagan... y de cada una sube una voz: «witraken», «ngürekaken», «chadi mew iken». Las palabras de todos los días de Wente lof.','Trufken collapses into a heap of ash. The embers of its eyes roll across the floor and, one by one, go out... and from each one a voice rises: "witraken", "ngürekaken", "chadi mew iken". The everyday words of Wente lof.'),
    N('Arriba, en el lof, los tres fogones prenden solos. La ceniza que queda en la cueva es ceniza nada más.','Up in the lof the three hearths catch by themselves. The ash left in the cave is only ash.'),
    L('Liwen','Chaltu may, '+nm()+'. Fewla kütral üyküley, rumel.','Gracias, '+nm()+'. Ahora el fuego está encendido, siempre.','Thank you, '+nm()+'. Now the fire is lit, always.')],
    ()=>{loadMap('k_wlof',20,7,true);setTimeout(()=>say([
      N('Esa noche Wente lof come con sal alrededor de tres fuegos. El lonko lleva el makuñ gris, la papay canta las costumbres de su marido y el niño grita «awkantuken» hasta dormirse.','That night Wente lof eats with salt around three fires. The lonko wears the grey makuñ, the papay sings her husband\'s habits and the child shouts "awkantuken" until he falls asleep.'),
      L('Liwen','Pukem mew pirekey. Welu pewün ka küpakey.','En invierno suele nevar. Pero la primavera también suele llegar.','In winter it usually snows. But spring usually comes too.'),
      N('Liwen mira hacia el este, donde la nieve empieza a ceder.','Liwen looks east, where the snow is starting to give way.'),
      N('Pukem terminó. Cuando quieras seguir, la papay sabia te espera en el lof de abajo: ella sabe cuándo llega la primavera.','Pukem is over. When you want to go on, the wise papay is waiting for you in the lower lof: she knows when spring is coming.')]),500)})}
/* Liwen and the lonko of the lower lof, after the Ifünche */
{const _lt=kyLiwenTalk;kyLiwenTalk=function(){const F=S.flags;
  if(F.ky_ifun&&!F.ky_truf&&F.kq_arc2)return say([L('Liwen','Wente lof mew amuayu. Menoko püle, fey wente leufü.','Vamos a Wente lof, tú y yo. Por el humedal, y después río arriba.','Let\'s go to Wente lof, you and I. Through the wetland, and then upriver.'),N('«Allá los fogones se apagan solos», dice Liwen, y se arrebuja en su makuñ.','"Up there the hearths go out by themselves," says Liwen, and wraps herself tighter in her makuñ.')]);
  return _lt.apply(this,arguments)}}

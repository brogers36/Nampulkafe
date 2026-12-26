/* ============================================================
   KUYFI MAPU · PEWÜN II, THE TRAFKINTU (Dec 12)
   Spring, second arc. Grammar: -a- declarations in trade: eluaeyu (I will give you), eluaen (you will give me), eluafiñ (I will give him/her).
   Rayen gives three bags of seed for the trafkintu; on the coast Millakura trades salt for seed; at the gathering Ñanku trades wool for seed;
   the lonko opens the trafkintu with the three goods of the three lands (salt, wool, seed), and Koylatufe, the trader who sells false words,
   shows himself and runs into the hollow under his tent. Koylatufe → the kaskawilla.
   Secrets: three wind knots wake Fütra kürüf on the coast; a riddle nook in the cliff; two chests; the -a- stone in the hollow.
   Also here (shared by the later arcs): what the last five instruments do in the song.
   ============================================================ */

/* ---------- the instruments still to come: what each adds to ülkantuayu ---------- */
Object.assign(KY_INST.find(I=>I.k==='kaskawilla'),{es:'la kaskawilla',en:'the kaskawilla',fx:['suenan las kaskawilla: los wekufü que se escondían salen, y ninguno se cubre el turno siguiente','the kaskawilla rings: the hidden wekufü come out, and none can guard the next turn']});
Object.assign(KY_INST.find(I=>I.k==='trompe'),{es:'el trompe',en:'the trompe',fx:['el trompe zumba bajito: sanan un poco más, y se apaga lo que quema','the trompe hums softly: you heal a little more, and what burns goes out']});
Object.assign(KY_INST.find(I=>I.k==='küllküll'),{es:'el küllküll',en:'the küllküll',fx:['el küllküll llama: una vez por pelea, si Liwen cae, se levanta sola','the küllküll calls: once per fight, if Liwen falls, she gets up by herself']});
Object.assign(KY_INST.find(I=>I.k==='wada'),{es:'la wada',en:'the wada',fx:['la wada suena seca: los wekufü pegan más suave el turno siguiente','the wada rattles: the wekufü strike softer the next turn']});
Object.assign(KY_INST.find(I=>I.k==='ñolkiñ'),{es:'el ñolkiñ',en:'the ñolkiñ',fx:['el ñolkiñ cierra el canto: +2 newen','the ñolkiñ closes the song: +2 newen']});
{const _ks=kySong;kySong=function(fx,fxe,al,pt){_ks.apply(this,arguments);
  if(kyHas('kaskawilla')){for(const e of al)if(e.hp>0){e.hidden=0;e.hideT=0;e.parry=0;e.blk=0;e.wpOpen=Math.max(e.wpOpen||0,1)}
    fx.push('Suenan las kaskawilla: lo escondido sale, y ningún wekufü se cubre.');fxe.push('The kaskawilla rings: what hid comes out, and no wekufü can guard.')}
  if(kyHas('trompe')){const a=Math.ceil(maxHP()*.08),b=Math.ceil(pt.max*.08);S.hp=Math.min(maxHP(),S.hp+a);pt.hp=Math.min(pt.max,pt.hp+b);B.burn=0;S.burn=0;
    fx.push('El trompe zumba: +'+a+' y +'+b+', y se apaga lo que quema.');fxe.push('The trompe hums: +'+a+' and +'+b+', and what burns goes out.')}
  if(kyHas('wada')){for(const e of al)if(e.hp>0)e.soft=1;fx.push('La wada suena seca: los wekufü dudan, y pegarán más suave.');fxe.push('The wada rattles: the wekufü hesitate, and will strike softer.')}
  if(kyHas('ñolkiñ')){S.sp=Math.min(SPMAX,(S.sp||0)+2);fx.push('El ñolkiñ cierra el canto: +2 newen.');fxe.push('The ñolkiñ closes the song: +2 newen.')}}}
{const _rd=kyRedirect;kyRedirect=function(e,d){if(e&&e.soft>0)arguments[1]=Math.round(d*.7);return _rd.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B)for(const e of B.en)if(e.soft>0)e.soft--;return _post.apply(this,arguments)}}
/* the küllküll: once per fight, Liwen gets up by herself at the start of your turn */
{const _bm=battleMenu;battleMenu=function(){const pt=B&&B.pt;
  if(pt&&pt.hp<=0&&kyHas('küllküll')&&!B.kullUsed&&!B.actor&&!active){B.kullUsed=1;pt.hp=Math.ceil(pt.max*.4);
    return say([Object.assign(N('El küllküll suena solo, lejos, como un cuerno en el cerro. Liwen abre los ojos y se levanta (+'+pt.hp+').','The küllküll sounds by itself, far off, like a horn on the hill. Liwen opens her eyes and gets up (+'+pt.hp+').'),{fx:()=>sfx('heal')})],()=>_bm.apply(this,arguments))}
  return _bm.apply(this,arguments)}}

/* ---------- the bosses ---------- */
ET.koylatufe={name:'Koylatufe',hp:210,atk:12,xp:280,gold:[140,140],boss:true,bs:96,spres:1};
ET.fkuruf={name:'Fütra kürüf',hp:220,atk:12,xp:220,gold:[110,110],boss:true,bs:96,secret:1,fly:1,spres:1};
Object.assign(KY_WP,{koylatufe:{c:'Ngillaimi tañi dungu.',ce:['Compraste mis palabras.','You bought my words.'],a:'Ngillalan.',w:['Ngillan.','Ngillalaimi.'],g:{'Ngillalan.':['No compré.','I did not buy.'],'Ngillan.':['Compré.','I bought.'],'Ngillalaimi.':['No compraste.','You did not buy.']}}});
/* Koylatufe sells false words: every third turn he "trades" with you: a newen for some of his life; the right Wewpin answer gets it back */
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){
  if(e.t==='koylatufe'){e.kt=(e.kt||0)+1;
    if(e.wpOpen>0&&e.stole){S.sp=Math.min(SPMAX,(S.sp||0)+e.stole);fx.push('Con la guardia caída, a Koylatufe se le rompe una bolsa: '+(e.stole>1?'vuelven tus '+e.stole+' newen.':'vuelve tu newen.'));fxe.push('With his guard down, one of Koylatufe\'s bags tears: '+(e.stole>1?'your '+e.stole+' newen come back.':'your newen comes back.'));e.stole=0}
    if(e.kt%3===0&&(S.sp||0)>0){S.sp--;e.stole=(e.stole||0)+1;e.hp=Math.min(e.max,e.hp+14);
      fx.push('Koylatufe abre su bolsa: «Kiñe dungu eluaeyu...». Te cambia una palabra falsa por un newen (−1 newen), y se cura (+14).');fxe.push('Koylatufe opens his bag: "Kiñe dungu eluaeyu...". He trades you a false word for a newen (−1 newen), and heals (+14).');hitsFx.push(()=>sfx('bad'));return true}
    return false}
  if(e.t==='fkuruf'){e.kt=(e.kt||0)+1;if(e.kt%3===0){hitP(e,1.4,{es:' sopla con todo: los empuja hacia atrás',en:' blows with everything: it pushes you back'});if(B.pt&&B.pt.hp>0)B.pt.hp=Math.max(1,B.pt.hp-Math.round(B.pt.max*.12));hitsFx.push(()=>{B.shake=12;sfx('bad')});return true}return false}
  return _act.apply(this,arguments)}}
/* ---------- the start: Rayen and the trafkintu ---------- */
const kfGoods=()=>{const F=S.flags;return [F.kf_salt?'chadi':null,F.kf_wool?'kal':null,(F.kf_seed||0)>0?'fün':null].filter(Boolean)};
{const _rt=kvRayenTalk;kvRayenTalk=function(){const F=S.flags;
  if(F.ky_pewun1_done&&!F.ky_traf){const ask=()=>choose({m:'Küla wayaka fün eluaeyu.',es:'Rayen dice «eluaeyu». ¿Quién le da a quién?',en:'Rayen says "eluaeyu". Who gives to whom?'},kyShuf([['ella a ti','her to you','ok'],['tú a ella','you to her','b1'],['ella a otra persona','her to someone else','b2']]).map(([es,en,v])=>({m:S.gloss==='en'?en:es,v})),v=>{if(v===null)return;
      if(v!=='ok'){sfx('bad');return say([N(v==='b1'?'Eso sería «eluaen» (tú me darás). «-eyu» es: yo a ti.':'Eso sería «eluafiñ» (yo le daré a él o a ella). «-eyu» es: yo a ti.',v==='b1'?'That would be "eluaen" (you will give me). "-eyu" is: I to you.':'That would be "eluafiñ" (I will give him or her). "-eyu" is: I to you.')],ask)}
      F.ky_traf=1;F.kf_seed=3;persist();sfx('lvl');
      say([praise(),N('elu- es dar; -a-, lo que va a pasar; -eyu, de mí a ti. Eluaeyu: «te daré». Eluaen: «me darás». Eluafiñ: «le daré». En el trafkintu así se habla: cada uno dice lo que va a dar.','elu- is to give; -a-, what is going to happen; -eyu, from me to you. Eluaeyu: "I will give you". Eluaen: "you will give me". Eluafiñ: "I will give him or her". At the trafkintu that is how people talk: each one says what they will give.'),
        L('Rayen','Trafkintuwe ñi rüpü, ngulu püle.','El camino a Trafkintuwe, hacia el oeste.','The road to Trafkintuwe, to the west.'),
        N('«Lleva las tres bolsas. En la costa piden semilla, y de la cordillera bajan con lana. Cambia bien.»','"Take the three bags. On the coast they ask for seed, and from the mountains they come down with wool. Trade well."')])},true);
    return say([L('Rayen','Mari mari, '+nm()+'. Fün ka mansun mew, ketran mapu küme amuley.','Buenas, '+nm()+'. Con la semilla y el buey, el campo va bien.','Hello, '+nm()+'. With the seed and the ox, the field is going well.'),
      N('«Ahora viene el trafkintu: los lof de la costa, de la cordillera y del llano se juntan a cambiar lo que tienen. Este año sobró semilla. ¿Me ayudas?»','"Now comes the trafkintu: the lof of the coast, the mountains and the plain gather to exchange what they have. This year there is seed to spare. Will you help me?"'),
      L('Rayen','Küla wayaka fün eluaeyu.','','')],ask)}
  if(F.ky_traf&&!F.ky_pewun2_done)return say([L('Rayen','Trafkintuwe mew amuaimi.','Vas a ir a Trafkintuwe.','You will go to Trafkintuwe.'),N('«Al oeste, por el camino. Que te vaya bien.»','"West, along the road. Go well."')]);
  return _rt.apply(this,arguments)}}
MAPS.kv_kellu.edges=Object.assign({},MAPS.kv_kellu.edges,{left:{to:'kf_traf',x:32,y:7,req:'ky_traf',reqMsg:[N('Un camino hacia el oeste, entre los árboles. Por ahí se va al lugar del trafkintu, pero todavía no hay a qué ir.','A road to the west, through the trees. That way lies the trafkintu ground, but there is nothing to go for yet.')]}});

/* a trade: the other speaks; you answer with the form that says "I will give you" */
const KF_G={fün:['semilla','seed'],chadi:['sal','salt'],kal:['lana','wool']},kfCap=w=>w[0].toUpperCase()+w.slice(1);
function kfTrade(who,line,es,en,give,get,done){const F=S.flags,h=!!S.hints;
  const ask=()=>choose({m:give+' ___',es:'Dile que tú le darás '+give+' ('+KF_G[give][0]+'):',en:'Tell them you will give them '+give+' ('+KF_G[give][1]+'):'},kyShuf(['eluaeyu','eluaen','eluafiñ']).map(o=>({m:o,v:o,g:h?{eluaeyu:'te daré',eluaen:'me darás',eluafiñ:'le daré'}[o]:''})),v=>{if(v===null)return;
    if(v!=='eluaeyu'){sfx('bad');return say([N(v==='eluaen'?'Eluaen es «me darás»: así se pide. Aquí das tú, a quien te habla: -eyu.':'Eluafiñ es «le daré» a otra persona, que no está aquí. A quien te habla: -eyu.',v==='eluaen'?'Eluaen is "you will give me": that is how one asks. Here you are the one giving, to whoever is talking to you: -eyu.':'Eluafiñ is "I will give" someone else, who is not here. To the one talking to you: -eyu.')],ask)}
    sfx('pick');done();say([L(S.name,kfCap(give)+' eluaeyu.','Te daré '+KF_G[give][0]+'.','I will give you '+KF_G[give][1]+'.'),L(who,'Fey ta. '+kfCap(get)+' eluaeyu.','Eso es. Te daré '+KF_G[get][0]+'.','That is it. I will give you '+KF_G[get][1]+'.'),N('Cambian. Así se hace el trafkintu: lo que sobra en un lugar falta en otro.','You trade. That is how the trafkintu is done: what is left over in one place is missing in another.')])},true);
  say([L(who,line,es,en)],ask)}
function kfMillakuraTalk(){const F=S.flags;
  if(F.kf_salt)return say([L('Millakura','Chadi mew küme iyael.','Con sal, la comida es buena.','With salt, food is good.'),N('«Que tengas buen trafkintu. Y cuidado con el que vende palabras: anda por el lugar del trafkintu.»','"Have a good trafkintu. And watch out for the one who sells words: he goes about the trafkintu ground."')]);
  if(!F.ky_traf||(F.kf_seed||0)<1)return say([L('Millakura','Mari mari. Iñche chadi dewmakefun.','Buenas. Yo hacía sal.','Hello. I used to make salt.'),N('Un hombre de la costa con las manos blancas de sal, junto a las pozas. «Aquí no crece trigo: el viento trae sal.»','A man of the coast with hands white with salt, by the pans. "Wheat does not grow here: the wind brings salt."')]);
  kfTrade('Millakura','Chadi eluaeyu. Fün eluaen?','Te daré sal. ¿Me darás semilla?','I will give you salt. Will you give me seed?','fün','chadi',()=>{F.kf_seed--;F.kf_salt=1;persist()})}
function kfNankuTalk(){const F=S.flags;
  if(F.kf_wool)return say([L('Ñanku','Kal mew küme makuñ ngürekayan.','Con la lana tejeré un buen makuñ.','With the wool I will weave a good makuñ.'),N('Ñanku ya está cardando. «Allá arriba, en la cordillera, el pewen da piñones, pero no trigo.»','Ñanku is already carding. "Up there in the mountains the pewen gives piñones, but not wheat."')]);
  if(!F.ky_traf||(F.kf_seed||0)<1)return say([L('Ñanku','Mari mari. Pire mapu mew küpan.','Buenas. Vine de la tierra de la nieve.','Hello. I came from the land of the snow.'),N('Una mujer pewenche sentada sobre un fardo de lana gris, con el telar plegado al lado.','A Pewenche woman sitting on a bale of grey wool, her loom folded beside her.')]);
  kfTrade('Ñanku','Kal eluaeyu. Fün eluaen?','Te daré lana. ¿Me darás semilla?','I will give you wool. Will you give me seed?','fün','kal',()=>{F.kf_seed--;F.kf_wool=1;persist()})}
function kfLonkoTalk(){const F=S.flags;
  if(F.ky_pewun2_done)return say([L('Lonko','Trafkintu amuley.','El trafkintu sigue.','The trafkintu goes on.'),N('«Volvieron las palabras verdaderas. Gracias a ustedes dos.»','"The true words have come back. Thanks to you two."')]);
  if(F.kf_open)return say([L('Lonko','Koylatufe ñi ruka mew konpay.','Se metió en su tienda.','He went into his tent.'),N('«Bajo su tienda hay un hueco. Ahí guarda las palabras que compra.»','"Under his tent there is a hollow. That is where he keeps the words he buys."')]);
  const g=kfGoods();
  if(!(F.kf_salt&&F.kf_wool&&(F.kf_seed||0)>0))return say([L('Lonko','Mari mari. Trafkintu mew, küla mapu trawükey.','Buenas. En el trafkintu se juntan tres tierras.','Hello. At the trafkintu three lands come together.'),
    N('«La costa trae sal, la cordillera trae lana, el llano trae semilla. Cuando las tres están en el círculo, el trafkintu empieza. Este año falta todo: alguien anda comprando las palabras de la gente, y ya nadie se entiende al cambiar.»','"The coast brings salt, the mountains bring wool, the plain brings seed. When the three are in the circle, the trafkintu begins. This year everything is missing: someone goes about buying people\'s words, and no one understands each other when trading any more."'),
    N(g.length?'Llevas: '+g.join(', ')+'.':'No llevas nada todavía.',g.length?'You carry: '+g.join(', ')+'.':'You carry nothing yet.')]);
  const ask=()=>choose({m:'Kom ___',es:'Dile al lonko que se lo darás todo:',en:'Tell the lonko you will give him everything:'},kyShuf(['eluaeyu','eluaen','eluafiñ']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
    if(v!=='eluaeyu'){sfx('bad');return say([N('Al lonko, que te está hablando: de ti a él, -eyu.','To the lonko, who is talking to you: from you to him, -eyu.')],ask)}
    F.kf_open=1;persist();sfx('lvl');
    say([L(S.name,'Kom eluaeyu.','Te lo daré todo.','I will give you everything.'),
      N('Pones la sal, la lana y la semilla en el círculo de piedras. El lonko levanta las manos y la gente se acerca... y entonces, desde la tienda de la orilla, alguien aplaude despacio.','You lay the salt, the wool and the seed in the circle of stones. The lonko raises his hands and the people come closer... and then, from the tent at the edge, someone claps slowly.'),
      L('Koylatufe','Küme dungu, küme dungu! Kiñe dungu eluaeyu, kiñe newen eluaen...','¡Buenas palabras, buenas palabras! Te daré una palabra, me darás un newen...','Good words, good words! I will give you a word, you will give me a newen...'),
      N('Un comerciante de manto largo, con bolsas colgando por todo el cuerpo. De cada bolsa sale un murmullo. Liwen lo mira y se pone pálida.','A trader in a long cloak, bags hanging all over him. From every bag comes a murmur. Liwen looks at him and goes pale.'),
      L('Liwen','Koylatufe! Ñi dungu koylakey. Kewayayu!','¡Koylatufe! Sus palabras mienten. ¡Pelearemos los dos!','Koylatufe! His words lie. The two of us will fight!'),
      N('Koylatufe se ríe, se mete en su tienda, y la tienda queda vacía: abajo hay un hueco que baja a la tierra.','Koylatufe laughs, goes into his tent, and the tent is left empty: below it a hollow goes down into the earth.')],()=>loadMap(CUR,P.x,P.y,true))},true);
  say([L('Lonko','Küla mapu trawüy. Chem eluaen?','Las tres tierras se juntaron. ¿Qué me darás?','The three lands have come together. What will you give me?')],ask)}
/* the people whose words were bought */
const kfMixed=[[ 'Pichi wentru','Chadi... kal... fün... Chem am pingey?','Sal... lana... semilla... ¿Cómo se llamaba?','Salt... wool... seed... What was it called?','«Le compré una palabra al de las bolsas, y ahora no sé cuál era cuál.»','"I bought a word from the man with the bags, and now I do not know which was which."'],
  ['Papay','Eluaen... eluaeyu... Ngoymafiñ.','Me darás... te daré... Lo olvidé.','You will give me... I will give you... I forgot it.','«Toda la vida supe cambiar. Hoy no sé quién da y quién recibe.»','"All my life I knew how to trade. Today I do not know who gives and who receives."']];

/* the secret chain: three wind knots wake Fütra kürüf */
function kfKnot(n){return()=>{const F=S.flags,k='kf_knot_'+n;if(!F[k]){F[k]=1;F.kf_knots=(F.kf_knots||0)+1;if(F.kf_knots>=3)F.kf_wind3=1;persist();sfx('pick')}
  say([L('Trarin','Kürüf trarüngey.','El viento está amarrado.','The wind is tied up.'),N(F.kf_wind3?'Es el tercer nudo de viento. Sobre el acantilado, el aire se pone a dar vueltas.':'Un nudo de cuerda en un palo, apretado; el aire alrededor no se mueve. Nudo '+F.kf_knots+' de 3.',F.kf_wind3?'It is the third wind knot. Over the cliff, the air starts to turn.':'A knot of cord on a stick, pulled tight; the air around it does not move. Knot '+F.kf_knots+' of 3.')])}}
const KYK10={q:L('Konew','Ko mew müley, antü mew tripakey, iyael mew konkey. Chem am ta tatey?','Está en el agua, sale con el sol, entra en la comida. ¿Qué será?','It is in the water, comes out with the sun, goes into food. What could it be?'),
  opts:[{m:'chadi',es:'sal',en:'salt',ok:1},{m:'kofke',es:'pan',en:'bread'},{m:'challwa',es:'pescado',en:'fish'},{m:'kura',es:'piedra',en:'stone'}]};
STONES.a={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chem eluaimi?»','Una piedra tallada pregunta: «¿Qué darás?»','A carved stone asks: "What will you give?"'),
    N('-a- es lo que va a pasar: elun «di», eluan «daré». Con -eyu, de mí a ti; con -en, de ti a mí.','-a- is what is going to happen: elun "I gave", eluan "I will give". With -eyu, from me to you; with -en, from you to me.')],
  qs:[{q:N('A Liwen: «te ayudaré»','To Liwen: "I will help you"'),o:['kelluaeyu','kelluaen','kelluafiñ'],a:'kelluaeyu'},
      {q:N('Liwen te dice: «me ayudarás»','Liwen tells you: "you will help me"'),o:['kelluaen','kelluaeyu','kellufiñ'],a:'kelluaen'},
      {q:N('De Millakura: «le daré sal»','Of Millakura: "I will give him salt"'),o:['eluafiñ','eluaeyu','eluaen'],a:'eluafiñ'}]};

/* ---------- the maps ---------- */
WXT.traf=[['antu',5],['tromu',3],['mawun',2]];
const KYTF={floor:'.',bg:'field',pal:'nagche',wxk:'traf',trees:'koyam',era:'past',region:'pewun',song:'pewLof'};
kyMap('kf_traf',Object.assign({},KYTF,{name:'Trafkintuwe',g:{es:'El lugar del trafkintu',en:'The trafkintu ground'},
  edges:{right:{to:'kv_kellu',x:1,y:7},left:{to:'kf_lafken',x:32,y:7}},chests:{'2,12':'lawen1'},
  doors:{'25,3':{to:'kf1',x:1,y:5,req:'kf_open',reqMsg:[N('La tienda de un comerciante, cerrada. De adentro sale un murmullo de muchas voces bajitas.','A trader\'s tent, closed. From inside comes a murmur of many small voices.')]}},
  signs:{'30,12':kfKnot(1),'20,11':()=>say([N('Un poste con cintas de colores: aquí se cuelgan los nudos de los tratos cerrados. Hoy está vacío.','A post with coloured ribbons: the knots of closed deals are hung here. Today it is empty.')])},
  ents:[{id:'kf_lonko',kind:'npc',look:'elder2',x:16,y:5,dir:'down',fixed:1,talk:()=>kfLonkoTalk(),bub:['Trafkintu...','Küla mapu.']},
    {id:'kf_nanku',kind:'npc',look:'weaver',fem:1,x:7,y:4,dir:'down',fixed:1,act:'weave',talk:()=>kfNankuTalk(),bub:['Kal!','Pire mapu.']},
    ...kfMixed.map((m,i)=>({id:'kf_mix'+i,kind:'npc',look:i?'elder':'child',fem:0,x:i?21:12,y:i?6:9,path:i?null:[[12,9],[15,9]],fixed:i?1:0,pause:110,talk:()=>say([L(m[0],m[1],m[2],m[3]),N(m[4],m[5])]),bub:['Chem am?','...']})),
    {id:'kf_trader',kind:'npc',look:'walker',x:23,y:4,dir:'down',fixed:1,flag:'kf_open',talk:()=>say([L('Wentru','Kiñe dungu eluaeyu?','¿Te doy una palabra?','Shall I give you a word?'),N('Un hombre de manto largo, con bolsas colgadas. Sonríe sin mostrar los dientes. Liwen te tira de la manga: «No le compres nada.»','A man in a long cloak, hung with bags. He smiles without showing his teeth. Liwen tugs your sleeve: "Do not buy anything from him."')]),bub:['Dungu!','Ngillaimi?']}]}));
kyMap('kf_lafken',Object.assign({},KYTF,{name:'Lafken mapu',g:{es:'La costa de las pozas de sal',en:'The coast of the salt pans'},bg:'coast',pal:'williche',
  edges:{right:{to:'kf_traf',x:1,y:7}},chests:{'27,2':'piwke','31,11':'piwke'},konew:{'27,4':KYK10},
  signs:{'10,2':kfKnot(2),'18,11':kfKnot(3)},
  sbt:{t:['20,4','21,4','22,4','20,5','21,5','22,5'],boss:'fkuruf',flag:'ky_sb4',req:'kf_wind3'},
  ents:[{id:'kf_milla',kind:'npc',look:'elder',x:12,y:8,dir:'down',fixed:1,talk:()=>kfMillakuraTalk(),bub:['Chadi!','Lafken.']},
    {kind:'enemy',x:24,y:10,party:['kuruf','kowek']},{kind:'enemy',x:16,y:3,party:['tromu','nguruvilu','kowek']},{kind:'enemy',x:30,y:6,party:['kuruf','kuruf']}]}));
kyMap('kf1',Object.assign({},KYD,{name:'Koylatufe ñi lolo',g:{es:'El hueco de las palabras compradas',en:'The hollow of the bought words'},pal:'nagcave',
  edges:{left:{to:'kf_traf',x:25,y:4}},stairs:{to:'kf_den',x:8,y:9},chests:{'20,1':'lawen1','2,2':'murke2'},stones:{'14,5':'a'},
  ents:[{kind:'enemy',x:5,y:3,party:['kowek','nguruvilu']},{kind:'enemy',x:14,y:2,party:['tromu','kowek','kuchifilu']},{kind:'enemy',x:12,y:8,party:['nguruvilu','kuruf']}]}));
kyMap('kf_den',Object.assign({},KYD,{name:'Koylatufe ñi ruka',g:{es:'Donde guarda las palabras',en:'Where he keeps the words'},pal:'nagcave',
  stairs:{to:'kf1',x:19,y:9},
  ents:[{id:'koylatufe',kind:'enemy',x:8,y:4,party:['koylatufe'],fixed:1,boss:1,flag:'ky_koyla',
    pre:[N('El hueco está lleno de bolsas colgadas del techo, como frutas. Cada una murmura una palabra distinta. En el medio, Koylatufe cuenta monedas que no hacen ruido.','The hollow is full of bags hanging from the roof like fruit. Each one murmurs a different word. In the middle, Koylatufe counts coins that make no sound.'),
      L('Koylatufe','Ngillaimi tañi dungu. Fey mew, eluaen tami newen.','Compraste mis palabras. Por eso, me darás tu newen.','You bought my words. So you will give me your newen.'),
      L('Liwen','Ngillalayu! Kewayayu!','¡No le compramos! ¡Pelearemos los dos!','We did not buy! The two of us will fight!')],
    post:()=>kyKoylaWon()}]}));
RFLAG.trafkintu='ky_traf';WARPS.trafkintu=[{m:'Trafkintuwe',es:'El lugar del trafkintu',en:'The trafkintu ground',to:['kf_traf',16,8]},{m:'Lafken mapu',es:'La costa',en:'The coast',to:['kf_lafken',30,7]}];
/* after the Liar: the kaskawilla; the bags burst and the words go home */
function kyKoylaWon(){const F=S.flags;F.ky_koyla=1;persist();
  say([N('Koylatufe se deshace en un montón de mantos vacíos. Las bolsas revientan una tras otra, y de cada una sale una palabra que vuela hacia arriba, buscando a su dueño.','Koylatufe comes apart into a heap of empty cloaks. The bags burst one after another, and out of each comes a word that flies upward, looking for its owner.'),
    L('Liwen','Dungu wiñotuy.','Las palabras volvieron.','The words came back.')],()=>{F.ky_pewun2_done=1;persist();loadMap('kf_traf',16,6);
    setTimeout(()=>say([N('Arriba, el trafkintu ya empezó. La gente cambia riendo: «eluaeyu», «eluaen», y esta vez todos entienden quién da y quién recibe.','Above, the trafkintu has begun. People trade laughing: "eluaeyu", "eluaen", and this time everyone understands who gives and who receives.'),
      L('Lonko','Chaltu may. Kiñe makuñ eluaeyu.','Gracias. Te daré un makuñ.','Thank you. I will give you a makuñ.'),
      N('El lonko te da cien ngülliw y un lawen, y Ñanku le pone a Liwen en los hombros un makuñ recién tejido.','The lonko gives you a hundred ngülliw and a lawen, and Ñanku puts a freshly woven makuñ on Liwen\'s shoulders.')],()=>{S.gold+=100;S.items.lawen=(S.items.lawen||0)+1;persist()}),600)})}
{const _kw=kyKoylaWon;kyKoylaWon=function(){const self=this,a=arguments;kyGiveInst('kaskawilla',()=>_kw.apply(self,a),{out:'ilu_koylatufe_out',end:'ilu_koylatufe_end',boss:'koylatufe'})}}

/* ---------- quests, guide, secrets, master ---------- */
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);
  if(!F.ky_pewun1_done)return ls;
  const at=ls.findIndex(l=>/Pewün II/.test(l.m||''));if(at>=0){ls.splice(at,1);QL=QL.filter(q=>q.t!=='Pewün II')}
  const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(!F.ky_pewun2_done){
    if(!F.ky_traf)Q('Trafkintu',0,'Rayen, en los campos, prepara algo para el trafkintu.','Rayen, in the fields, is getting something ready for the trafkintu.');
    else if(!F.kf_open){Q('Trafkintu',0,'Lleva lo de tres tierras al círculo del lonko: sal de la costa, lana de la cordillera, semilla del llano.','Bring the goods of three lands to the lonko\'s circle: salt from the coast, wool from the mountains, seed from the plain.');
      Q('Chadi',F.kf_salt,'Millakura, en la costa, cambia sal por semilla.','Millakura, on the coast, trades salt for seed.');
      Q('Kal',F.kf_wool,'Ñanku, en Trafkintuwe, cambia lana por semilla.','Ñanku, at Trafkintuwe, trades wool for seed.')}
    else Q('Koylatufe',0,'El que vende palabras bajó al hueco bajo su tienda.','The one who sells words went down into the hollow under his tent.')}
  if(F.kf_knots)Q('Kürüf ñi trarin · '+(F.kf_knots||0)+'/3',F.ky_sb4,'Tres nudos de viento: en Trafkintuwe y en la costa.','Three wind knots: at Trafkintuwe and on the coast.');
  return ls}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_pewun1_done&&!F.ky_pewun2_done){
    if(!F.ky_traf)return{map:'kv_kellu',q:'Trafkintu',es:'Rayen, en los campos.',en:'Rayen, in the fields.'};
    if(!F.kf_salt)return{map:'kf_lafken',q:'Chadi',es:'Millakura, en la costa.',en:'Millakura, on the coast.'};
    if(!F.kf_wool)return{map:'kf_traf',q:'Kal',es:'Ñanku, en Trafkintuwe.',en:'Ñanku, at Trafkintuwe.'};
    if(!F.kf_open)return{map:'kf_traf',q:'Trafkintu',es:'El lonko, junto al fuego de Trafkintuwe.',en:'The lonko, by the fire at Trafkintuwe.'};
    return{map:'kf_den',q:'Koylatufe',es:'El hueco bajo la tienda.',en:'The hollow under the tent.'}}
  return _gt.apply(this,arguments)}}
if(typeof KS_LIST!=='undefined'){KS_LIST['Pewün II']=[()=>S.flags.ky_sb4,()=>S.flags['t:kf_lafken:27,2'],()=>S.flags['t:kf_lafken:31,11'],()=>S.flags['t:kf_traf:2,12'],()=>S.flags['t:kf1:2,2']];
  const _qs=questLines;questLines=function(){const ls=_qs.apply(this,arguments);const F=S.flags;if(F.ky_traf){const l=ls.find(x=>/Secretos/.test(x.m||''));if(l&&!/Pewün II/.test(l.m)){const [n,t]=ksCount('Pewün II');l.m+=' · Pewün II '+n+'/'+t}}return ls}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kypewun1=s=>{for(const f of ['ky_pewun','ky_pe','kv_low','ky_mangin','inst_trutruka','ky_oath_done','ky_pewun1_done','ky_amulepe','kv_seed','kv_seed_ask'])s.flags[f]=1;s.flags.inst_n=Math.max(s.flags.inst_n||0,3);s.flags.inst_kultrun=1;s.flags.inst_pifilka=1};
  MSET.kytraf=s=>{for(const f of ['ky_traf','kf_salt','kf_wool','kf_open'])s.flags[f]=1;s.flags.kf_seed=1};
  const i=MCHK.findIndex(c=>c.m==='Kuyfi · Kuyfi kuyfi');const at=i>=0?i+1:MCHK.length;
  const base=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1'];
  MCHK.splice(at,0,{m:'Kuyfi · Pewün II · trafkintu',es:'Tras Kuyfi kuyfi: Rayen y las tres bolsas de semilla; la costa y Trafkintuwe',en:'After Kuyfi kuyfi: Rayen and the three seed bags; the coast and Trafkintuwe',lvl:15,at:['kv_kellu',9,7],set:base},
    {m:'Kuyfi · Pewün II · Koylatufe',es:'Prueba: el Mentiroso, en su hueco',en:'Test: the Liar, in his hollow',lvl:16,at:['kf_den',8,9],set:base.concat(['kytraf']),fight:['koylatufe']})},0);

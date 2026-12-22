/* ============================================================
   KUYFI MAPU: PEWÜN, THE FIRST ARC OF SPRING (Dec 11)
   After the Ash, the kimche papay sees the snow go: pewün. Every Pukem map turns to spring (green, rain instead of snow).
   But the rain does not stop: south of the snowy plain the river has risen over the fields, and the people there cannot plant.
   Grammar: -pe, "let it...": the weather words (mawünpe, pirepe, kürüftupe, antüpe, mawünkilpe) and Amulepe ("may it go on").
   - three new overworld maps south of the plain: the fields (Ketrawe), the river in flood (Füta leufü), the wet forest (Mawün mawida)
   - Mangiñ's flooded cave under the riverbed (one floor and the den); Mangiñ, the Flood, a horse of brown water, holds the
     trutruka's awkiñ püllü
   - chains: Antünao teaches -pe; the rain stone of the river ("mawünkilpe") lowers the water, which opens the fords, the seed bag,
     the ox on the islet and the mouth of the cave; Rayen's seed (she teaches Amulepe when she plants) and her ox ("amupe")
   - secrets: a riddle nook in the wet forest, the chest behind the alders, the weather stone of the fields, a buried plough blade,
     and three mud eyes that wake Fütra kuchifilu in the mud pit of the wet forest
   - in battle: a new top menu, "-pe · Mütrümün", where the weather is called down (1 newen, three turns)
   After Mangiñ the river falls to its bed, and in the bed lies a carved stone with a whirl in it: src/kuyoath.js.
   ============================================================ */
WXT.pewun=[['mawun',5],['tromu',3],['antu',2]];
SONGSET.pewun=SONGSET.pukem;
/* ---------- spring: the Pukem maps turn green once the papay has seen the snow go ---------- */
{const _lm=loadMap;loadMap=function(id){const F=S&&S.flags,m=MAPS[id];
  if(m&&m.era==='past'&&m.region==='pukem'&&!m.interior&&!m.dungeon&&m.wxk){if(!m._pk)m._pk={pal:m.pal,wxk:m.wxk,trees:m.trees,bg:m.bg};
    if(F&&F.ky_pewun)Object.assign(m,typeof kySeasonLook==='function'?kySeasonLook(F):{pal:'nagche',wxk:'pewun',trees:'koyam',bg:'field'});else Object.assign(m,m._pk)}
  if(id==='kv_leufu'&&MAPS.kv_leufu)MAPS.kv_leufu.rows=KYROWS[F&&F.kv_low?'kv_leufu_low':'kv_leufu'];
  const r=_lm.apply(this,arguments);
  if(F){if(F.kv_ox)ents=ents.filter(e=>e.id!=='kv_ox');else ents=ents.filter(e=>e.id!=='kv_ox2')}
  return r}}
MAPS.k_lelfun.edges=Object.assign({},MAPS.k_lelfun.edges,{down:{to:'kv_kellu',x:16,y:1,req:'ky_pewun',reqMsg:[N('Al sur la nieve está tan honda que no se puede pasar. Habrá que esperar a que se derrita.','To the south the snow is so deep there is no way through. It will have to melt first.')]}});
MAPS.k_lelfun.rows=KYROWS.k_lelfun;

/* ---------- the wekufü ---------- */
ET.mangin={name:'Mangiñ',hp:190,atk:11,xp:240,gold:[130,130],boss:true,bs:100,spres:1,flood:1};
ET.fkuchifilu={name:'Fütra kuchifilu',hp:210,atk:12,xp:200,gold:[100,100],boss:true,bs:96,secret:1,armor:1,mud:1,spres:1};
Object.assign(KY_HABIT,{mangin:{r:'tripa',pre:'Mawün mew ',es:'Con la lluvia suele salir.',en:'With the rain it usually comes out.'},
  fkuchifilu:{r:'umawtu',pre:'Fotra mew ',es:'En el barro suele dormir.',en:'It usually sleeps in the mud.'}});
const KY_FIRE=['ayling','kutral','trufkenw','trufken','lupumfe'],KY_COLD=['pire','trangli','piretrewa','pirepiru','ftrangli'];

/* ---------- the weather words in battle: "-pe · Mütrümün" ---------- */
const KY_WX={mawun:{m:'mawün',f:['mawünpe','mawüny','mawünlay'],k:'mawun',es:'que llueva: tu newen sube cada turno; el fuego pega menos',en:'let it rain: your newen rises each turn; fire hits softer'},
  pire:{m:'pire',f:['pirepe','pirey','pirelay'],k:'pire',es:'que nieve: los wekufü a veces no actúan; los del frío pegan más',en:'let it snow: the wekufü sometimes do not act; the cold ones hit harder'},
  kuruftu:{m:'kürüftu',f:['kürüftupe','kürüftuy','kürüftulay'],k:'kuruf',es:'que sople el viento: se ve lo escondido; se acaba la guardia',en:'let the wind blow: the hidden shows; guards drop'},
  antu:{m:'antü',f:['antüpe','antüngey','antülay'],k:'antu',es:'que salga el sol: se va la escarcha y el silencio; el agua se seca',en:'let the sun shine: frost and silence go; water dries'},
  mawunkil:{m:'mawünkil',f:['mawünkilpe','mawünlay','mawünpe'],k:'nomawun',es:'que no llueva: se acaba el clima y no sube ninguna crecida',en:'let it not rain: the weather ends and no flood can rise'},
  amule:{m:'amule',f:['amulepe','amuley','amulay'],k:'amule',es:'que siga: el clima de ahora dura tres turnos más',en:'may it go on: the weather now lasts three more turns'}};
const KY_WXNAME={mawun:['lluvia','rain'],pire:['nieve','snow'],kuruf:['viento','wind'],antu:['sol','sun'],nomawun:['sin lluvia','no rain']};
{const _mo=kyMenuOpts;kyMenuOpts=function(en){const o=_mo.apply(this,arguments);const F=S.flags||{};
  if(F.ky_pe&&F.ky_open)o.push({m:'-pe · Mütrümün',g:(S.sp||0)<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'the calls: call the weather · 1 newen':'llamados: llama al clima · 1 newen'),v:'kype',dis:(S.sp||0)<1});
  return o}}
{const _mp=kyMenuPick;kyMenuPick=function(v){if(v==='kype'){kyPickWx();return true}return _mp.apply(this,arguments)}}
function kyPickWx(){const en=S.gloss==='en',F=S.flags,ks=Object.keys(KY_WX).filter(k=>k!=='amule'||F.ky_amulepe);
  const opts=ks.map(k=>({m:KY_WX[k].m+'-',g:en?KY_WX[k].en:KY_WX[k].es,v:k})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___-pe',es:'¿Qué clima llamas?',en:'What weather do you call?'},opts,k=>{if(!k||k==='x')return battleMenu();kyWxEnd(k)},true)}
function kyWxEnd(k){const W=KY_WX[k],en=S.gloss==='en',h=!!S.hints;
  const opts=kyShuf(W.f.slice()).map(f=>({m:f,g:h?(f===W.f[0]?(en?'let it...':'que...'):/lay$/.test(f)?(en?'it did not':'no pasó'):(en?'it did':'pasó')):'',v:f})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:W.m+'___',es:'Dilo con -pe («que...»).',en:'Say it with -pe ("let it...").'},opts,f=>{if(f===null||f==='x')return kyPickWx();
    if(f!==W.f[0]){sfx('bad');return say([L(S.name,f+'!','…','…'),N(/lay$/.test(f)?'-lay dice que no pasó. Para pedir que pase: -pe.':f===W.f[0].replace('kilpe','pe')?'Eso pide lluvia. Para pedir que no llueva: -kil- antes de -pe.':'-y cuenta lo que pasó. Para pedir que pase: -pe.',
      /lay$/.test(f)?'-lay says it did not happen. To ask that it happen: -pe.':f===W.f[0].replace('kilpe','pe')?'That asks for rain. To ask that it not rain: -kil- before -pe.':'-y tells what happened. To ask that it happen: -pe.')],enemyPhase)}
    S.sp=Math.max(0,(S.sp||0)-1);const fx=[],fxe=[];
    if(W.k==='amule'){if(B.wx&&B.wx.t>0){B.wx.t+=3;fx.push('Amulepe: la '+KY_WXNAME[B.wx.k][0]+' sigue tres turnos más.');fxe.push('Amulepe: the '+KY_WXNAME[B.wx.k][1]+' goes on three more turns.')}
      else{fx.push('Amulepe... pero no hay ningún clima que siga.');fxe.push('Amulepe... but there is no weather to go on.')}}
    else{B.wx={k:W.k,t:3};
      if(W.k==='kuruf'){for(const e of aliveE()){e.hidden=0;e.blk=0;if(e.t==='tromu'||e.t==='ftromu'){e.hp=Math.max(1,e.hp-10)}}fx.push('El viento barre el campo: lo escondido se ve, y nadie puede cubrirse.');fxe.push('The wind sweeps the field: what was hidden shows, and no one can take cover.')}
      if(W.k==='antu'){B.kyFrozen=0;if(B.pt)B.pt.mute=0;fx.push('Sale el sol: se va la escarcha y vuelve la voz.');fxe.push('The sun comes out: the frost goes and the voice comes back.')}
      if(W.k==='mawun'){fx.push('Empieza a llover, suave y parejo.');fxe.push('It starts to rain, soft and steady.')}
      if(W.k==='pire'){fx.push('Cae nieve de un cielo de primavera.');fxe.push('Snow falls from a spring sky.')}
      if(typeof kcWxHit==='function')kcWxHit(W.k,fx,fxe);   /* Dec 17: the weather is a blow to all when it comes (src/kuycore.js) */
      if(W.k==='nomawun'){fx.push('Las nubes se abren. No va a llover, y el agua no puede subir.');fxe.push('The clouds part. It will not rain, and the water cannot rise.')}}
    const head=L(S.name,f+'!',W.es.split(':')[0][0].toUpperCase()+W.es.split(':')[0].slice(1)+'.',W.en.split(':')[0][0].toUpperCase()+W.en.split(':')[0].slice(1)+'.');head.fx=()=>{sfx('ok');B.heroA=10};
    const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])},true)}
/* what the weather does */
{const _rd=kyRedirect;kyRedirect=function(e,d){const w=B&&B.wx&&B.wx.t>0?B.wx.k:null;
  if(w&&e){if(w==='mawun'&&KY_FIRE.includes(e.t))arguments[1]=Math.round(d*.6);
    if(w==='antu'&&KY_FIRE.includes(e.t))arguments[1]=Math.round(d*1.25);
    if(w==='pire'&&KY_COLD.includes(e.t))arguments[1]=Math.round(d*1.2);
    if(w==='mawun'&&e.t==='mangin')arguments[1]=Math.round(d*1.2)}
  return _rd.apply(this,arguments)}}
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const w=B&&B.wx&&B.wx.t>0?B.wx.k:null;
  if(w==='pire'&&!ET[e.t].boss&&Math.random()<.25){fx.push(e.label+' se queda quieto bajo la nieve.');fxe.push(e.label+' stands still under the snow.');return true}
  if(e.t==='mangin'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0){if(w==='nomawun'||w==='antu'){fx.push('Mangiñ levanta las patas para traer la crecida... pero no llueve, y el agua no sube.');fxe.push('Mangiñ rears to bring the flood... but it is not raining, and the water does not rise.');hitsFx.push(()=>sfx('ok'));return true}
      hitP(e,1.6,{es:' trae la crecida: el agua sube y los arrastra',en:' brings the flood: the water rises and drags you along'});if(B.pt&&B.pt.hp>0)B.pt.hp=Math.max(1,B.pt.hp-Math.round(B.pt.max*.15));hitsFx.push(()=>{B.shake=14;sfx('bad')});return true}
    return false}
  if(e.t==='fkuchifilu'){e.kt=(e.kt||0)+1;if(e.kt%3===0){e.blk=2;fx.push('Fütra kuchifilu se cubre de barro: los golpes se le hunden.');fxe.push('Fütra kuchifilu covers itself in mud: blows sink into it.');return true}return false}
  return _act.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.wx&&B.wx.t>0){const w=B.wx.k;
    if(w==='mawun')S.sp=Math.min(SPMAX,(S.sp||0)+1);
    const mg=aliveE().find(e=>e.t==='mangin');if(mg){if(w==='mawun')mg.hp=Math.min(mg.max,mg.hp+12);if(w==='antu')mg.hp=Math.max(1,mg.hp-12)}
    B.wx.t--;if(B.wx.t<=0)B.wx=null}return r}}
{const _hud=kyTurnHUD;kyTurnHUD=function(c,px,py,pw,ph){const r=_hud.apply(this,arguments);if(B&&B.wx&&B.wx.t>0){const en=S.gloss==='en',n=KY_WXNAME[B.wx.k];
    c.save();c.font='bold 9px sans-serif';const s=(en?n[1]:n[0])+' · '+B.wx.t;const w=c.measureText(s).width+10;c.fillStyle='rgba(16,24,40,.8)';c.fillRect(LW/2-w/2,2,w,13);c.fillStyle='#bfe0ff';c.textAlign='center';c.fillText(s,LW/2,12);c.restore()}return r}}
{const _sb=startBattle;startBattle=function(){const r=_sb.apply(this,arguments);if(B)B.wx=null;return r}}

/* ---------- the start: the kimche papay sees the snow go ---------- */
{const _kt=kyKimcheTalk;kyKimcheTalk=function(){const F=S.flags;
  if(F.ky_truf&&!F.ky_pewun){F.ky_pewun=1;persist();sfx('lvl');
    return say([L('Kimche papay','Pukem amuy. Pewün küpay.','El invierno se fue. Llegó la primavera.','Winter has gone. Spring has come.'),
      N('Mientras habla, gotea de los techos de las rukas. La nieve se vuelve barro, y el barro, pasto. Pero la lluvia que trae la primavera no para: lleva días cayendo.','As she speaks, the rukas\' roofs drip. The snow turns to mud, and the mud to grass. But the rain that spring brings does not stop: it has been falling for days.'),
      L('Kimche papay','Willi püle, leufü wenu mew ko kellu mapu mew müley.','Al sur, el río se salió sobre los campos.','To the south, the river has come up over the fields.'),
      N('«La gente de los campos no puede sembrar. El agua no se va, y dicen que en la crecida corre un caballo de barro. Por la llanura, hacia el sur: ahora que se fue la nieve, se puede pasar.»','"The people of the fields cannot plant. The water will not go, and they say a horse of mud runs in the flood. Across the plain, to the south: now that the snow is gone, the way is open."')],()=>loadMap(CUR,P.x,P.y,true))}
  return _kt.apply(this,arguments)}}

/* ---------- the people of the fields ---------- */
function kvAntunaoTalk(){const F=S.flags;
  if(!F.ky_pe){const ask=()=>choose({m:'Mawün___!',es:'«Que llueva», para la siembra:',en:'"Let it rain", for the planting:'},kyShuf(['mawünpe','mawüny','mawünlay']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
      if(v!=='mawünpe'){sfx('bad');return say([N(v==='mawüny'?'Mawüny es «llovió». Él quiere pedirla.':'Mawünlay es «no llovió».',v==='mawüny'?'Mawüny is "it rained". He wants to ask for it.':'Mawünlay is "it did not rain".')],ask)}
      F.ky_pe=1;persist();sfx('lvl');
      say([praise(),L('Antünao','Fey ta. Mawünpe, pirepe, kürüftupe, antüpe. Ka mawünkilpe.','Eso es. Que llueva, que nieve, que sople, que salga el sol. Y que no llueva.','That is it. Let it rain, let it snow, let it blow, let the sun shine. And let it not rain.'),
        N('«-pe es pedir que algo pase, a algo que no eres tú ni yo: al cielo, al río, a otro. Para que no pase, -kil- antes de -pe.»','"-pe is asking that something happen, of something that is not you or me: the sky, the river, someone else. For it not to happen, -kil- goes before -pe."'),
        N('Desde ahora, en las peleas, en «Newen» está «-pe · Mütrümün», los llamados: con -pe, Liwen llama el clima (y tú también, cuando peleas solo) por un newen; golpea a todos los wekufü y dura tres turnos. No es solo la lluvia: también la nieve, el viento, el sol...','From now on, in battle, «-pe · Mütrümün», the calls, is in «Newen»: with -pe, Liwen calls the weather (and so do you, when you fight alone) for one newen; it strikes all the wekufü and lasts three turns. Not only the rain: the snow, the wind, the sun too...'),
        L('Antünao','Leufü mew müley kiñe kura. Fey mew mawünkilpe pimi: ko ñamayay.','En el río hay una piedra. Ahí di «que no llueva»: el agua bajará.','In the river there is a stone. There say "let it not rain": the water will go down.')])},true);
    return say([L('Antünao','Mari mari. Iñche Antünao. Mawün ñi dungu kimken.','Buenas. Soy Antünao. Sé las palabras de la lluvia.','Hello. I am Antünao. I know the words of the rain.'),
      N('Un viejo con un bastón, los pies en el barro, mirando el cielo gris como quien mira a un pariente. «Al sembrar, los viejos le hablaban al cielo. ¿Cómo se pide «que llueva»?»','An old man with a staff, his feet in the mud, looking at the grey sky the way one looks at a relative. "When sowing, the old ones spoke to the sky. How do you ask "let it rain"?"')],ask)}
  if(!F.kv_low)return say([L('Antünao','Leufü mew, mawünkilpe pimi.','En el río, di «que no llueva».','At the river, say "let it not rain".'),N('«La piedra está en la orilla de este lado, arriba, junto al camino.»','"The stone is on this bank, up by the road."')]);
  if(!F.ky_mangin)return say([L('Antünao','Ko ñamüy. Welu Mangiñ petu müley.','El agua bajó. Pero Mangiñ sigue ahí.','The water went down. But Mangiñ is still there.'),N('«En el lecho del río se abrió una boca. De ahí sale el caballo de barro cuando llueve.»','"In the riverbed a mouth has opened. The horse of mud comes out of it when it rains."')]);
  return say([L('Antünao','Amulepe taiñ kellu.','Que siga nuestro trabajo.','May our work go on.')])}
function kvRayenTalk(){const F=S.flags;
  if(F.kv_seed&&!F.ky_amulepe){const ask=()=>choose({m:'Amu___ taiñ küdaw!',es:'«¡Que siga nuestro trabajo!»',en:'"May our work go on!"'},kyShuf(['amulepe','amuley','amulay']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
      if(v!=='amulepe'){sfx('bad');return say([N(v==='amuley'?'Amuley es «sigue» (ya está siguiendo). Ella lo pide: -pe.':'Amulay es «no fue».',v==='amuley'?'Amuley is "it goes on" (it already is). She is asking for it: -pe.':'Amulay is "it did not go".')],ask)}
      F.ky_amulepe=1;S.gold+=40;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('lvl');
      say([praise(),L('Rayen','Amulepe! Chaltu may, '+nm()+'.','¡Que siga! Gracias, '+nm()+'.','May it go on! Thank you, '+nm()+'.'),
        N('Rayen siembra el primer surco con las manos todavía mojadas. Te da meli mari (40) ngülliw y un lawen.','Rayen sows the first furrow with her hands still wet. She gives you meli mari (40) ngülliw and a lawen.'),
        N('Amulepe: -le- (lo que está pasando) y -pe (que siga así). En las peleas, «amule-» hace que el clima dure tres turnos más.','Amulepe: -le- (what is going on) and -pe (may it stay so). In battle, "amule-" makes the weather last three more turns.')])},true);
    return say([L('Rayen','Tañi fün! Feyti!','¡Mi semilla! ¡Esa es!','My seed! That is it!'),N('Abre la bolsa: la semilla está seca, envuelta en cuero. «Ahora sí se puede sembrar. Mi abuela decía algo al sembrar el primer surco. ¿Cómo era?»','She opens the bag: the seed is dry, wrapped in leather. "Now we can sow. My grandmother used to say something when she sowed the first furrow. How did it go?"')],ask)}
  if(F.kv_ox&&!F.kv_ox_done){F.kv_ox_done=1;S.gold+=30;persist();sfx('pick');
    return say([L('Rayen','Tañi mansun! Küpay!','¡Mi buey! ¡Volvió!','My ox! It came back!'),N('Te da küla mari (30) ngülliw. «Con el buey y la semilla, el campo va a estar listo antes de la luna nueva.»','She gives you küla mari (30) ngülliw. "With the ox and the seed, the field will be ready before the new moon."')])}
  if(!F.kv_seed_ask){F.kv_seed_ask=1;F.kv_ox_ask=1;persist();
    return say([L('Rayen','Mari mari. Ko yeñmarkeenew tañi fün.','Buenas. El agua se llevó mi semilla.','Hello. The water took my seed.'),
      N('Una mujer con barro hasta las rodillas, mirando el campo inundado. «Tenía la bolsa de semilla junto al río cuando subió el agua. Se fue, y el buey se quedó en el islote, en medio de la corriente. Si el agua bajara...»','A woman with mud to her knees, looking at the flooded field. "I had the seed bag by the river when the water rose. It went, and the ox was left on the islet, in the middle of the current. If the water went down..."')])}
  return say([L('Rayen','Tañi fün... tañi mansun...','Mi semilla... mi buey...','My seed... my ox...'),N('«Si el agua bajara, la bolsa estaría en algún banco de arena. Y el buey en el islote.»','"If the water went down, the bag would be on some sandbank. And the ox on the islet."')])}
function kvOxTalk(){const F=S.flags;const ask=()=>choose({m:'Amu___ ti mansun.',es:'Que el buey se vaya (a casa):',en:'Let the ox go (home):'},kyShuf(['amupe','amunge','amuayu']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
    if(v!=='amupe'){sfx('bad');return say([N(v==='amunge'?'Amunge le habla al buey, y no te entiende. Pide que se vaya: -pe.':'Amuayu son tú y Liwen. Es el buey el que se va: -pe.',v==='amunge'?'Amunge speaks to the ox, and it does not understand you. Ask that it go: -pe.':'Amuayu is you and Liwen. It is the ox that goes: -pe.')],ask)}
    F.kv_ox=1;persist();sfx('ok');ents=ents.filter(e=>e.id!=='kv_ox');
    say([L(S.name,'Amupe ti mansun!','¡Que se vaya el buey!','Let the ox go!'),N('Liwen le da una palmada en el anca y repite: «¡Amupe!». El buey resopla, cruza el vado sin apuro, y se va camino a los campos.','Liwen slaps its rump and repeats: "Amupe!". The ox snorts, crosses the ford unhurried, and heads for the fields.')])},true);
  say([L('Mansun','Muuu...','Muuu...','Moooo...'),N('El buey de Rayen, en el islote, con el agua todavía a los tobillos. No se mueve. Liwen dice: «A él no le hables: pídelo. Que se vaya: -pe.»','Rayen\'s ox, on the islet, the water still at its ankles. It does not move. Liwen says: "Do not talk to him: ask for it. Let him go: -pe."')],ask)}
/* the rain stone of the river: "let it not rain" lowers the water */
function kvRainStone(){const F=S.flags;
  if(F.kv_low)return say([N('La piedra de la lluvia. El río corre bajo, por un solo canal.','The rain stone. The river runs low, in a single channel.')]);
  if(!F.ky_pe)return say([N('Una piedra lisa en la orilla, con rayas talladas como lluvia. El agua le llega casi al borde. Alguien que sepa las palabras de la lluvia sabría qué decirle.','A smooth stone on the bank, carved with lines like rain. The water almost reaches its edge. Someone who knew the words of the rain would know what to say to it.')]);
  const ask=()=>choose({m:'___',es:'Que deje de llover:',en:'Let it stop raining:'},kyShuf(['mawünkilpe','mawünpe','mawünlay']).map(o=>({m:o,v:o})),v=>{if(v===null)return;
    if(v!=='mawünkilpe'){sfx('bad');return say([N(v==='mawünpe'?'Eso pide más lluvia: el agua sube un poco más.':'Mawünlay cuenta que no llovió. Hay que pedirlo: -kil- y -pe.',v==='mawünpe'?'That asks for more rain: the water rises a little more.':'Mawünlay tells that it did not rain. You have to ask for it: -kil- and -pe.')],ask)}
    F.kv_low=1;persist();sfx('lvl');
    say([L(S.name,'Mawünkilpe!','¡Que no llueva!','Let it not rain!'),N('La lluvia afloja. Afloja más. Las nubes se abren sobre el río y el agua empieza a bajar, despacio, hasta quedar en un solo canal. Aparecen bancos de arena, dos vados, el islote... y en el lecho, una boca negra en la piedra.','The rain eases. Eases more. The clouds open over the river and the water starts to fall, slowly, until it runs in a single channel. Sandbanks appear, two fords, the islet... and in the bed, a black mouth in the rock.')],()=>loadMap(CUR,P.x,P.y,true))},true);
  say([N('La piedra de la lluvia. Antünao dijo qué decirle.','The rain stone. Antünao told you what to say to it.')],ask)}
/* the seed bag, on a sandbank at low water */
KQ_PICK['kv_leufu:24,10']='seed';
{const _ps=pickSpot;pickSpot=function(x,y){if(KQ_PICK[CUR+':'+x+','+y]!=='seed')return _ps.apply(this,arguments);
  setTileFlag(x,y);S.flags.kv_seed=1;persist();sfx('pick');
  say([L('','Fün','En el banco de arena, enredada en ramas: una bolsa de cuero cosida, mojada por fuera. Dentro suena a semilla seca. La de Rayen.','On the sandbank, tangled in branches: a sewn leather bag, wet on the outside. Inside it rattles like dry seed. Rayen\'s.')])}}
/* the three mud eyes wake Fütra kuchifilu */
function kvMudEye(n,line){return()=>{const F=S.flags,k='kv_mud_'+n;if(!F[k]){F[k]=1;F.kv_mudn=(F.kv_mudn||0)+1;if(F.kv_mudn>=3)F.kv_mud3=1;persist();sfx('pick')}
  say([L('Fotra',line[0],line[1],line[2]),N(F.kv_mud3?'Es el tercer ojo de barro. En el monte mojado, en el pozo de barro, algo grande se da vuelta.':'Un ojo de barro, '+F.kv_mudn+' de 3. Parpadea y se cierra.',F.kv_mud3?'It is the third mud eye. In the wet forest, in the mud pit, something large turns over.':'A mud eye, '+F.kv_mudn+' of 3. It blinks and closes.')])}}
STONES.pe={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chem pipe ti mapu?»','Una piedra tallada pregunta: «¿Qué pide la tierra?»','A carved stone asks: "What does the land ask for?"'),
    N('-pe pide que algo pase, a alguien que no eres tú ni yo: mawünpe «que llueva», kürüftupe «que sople el viento».','-pe asks that something happen, of someone who is not you or me: mawünpe "let it rain", kürüftupe "let the wind blow".')],
  qs:[{q:N('Para la siembra: «¡que salga el sol!»','For the sowing: "let the sun shine!"'),o:['antüpe','antüngey','antülay'],a:'antüpe'},
      {q:N('Que Liwen cante: «Liwen ülkantu___»','Let Liwen sing: "Liwen ülkantu___"'),o:['ülkantupe','ülkantuayu','ülkantuy'],a:'ülkantupe'},
      {q:N('Que no venga la crecida: «küpa___»','Let the flood not come: "küpa___"'),o:['küpakilpe','küpalay','küpape'],a:'küpakilpe'}]};
const KYK9={q:L('Konew','Wenu mew küpakey, mapu mew ñamkey. Pewün mew fentren küpakey. Chem am ta tatey?','Suele venir del cielo y perderse en la tierra. En primavera viene mucha. ¿Qué será?','It usually comes from the sky and is lost in the earth. In spring much of it comes. What could it be?'),
  opts:[{m:'mawün',es:'lluvia',en:'rain',ok:1},{m:'pire',es:'nieve',en:'snow'},{m:'kürüf',es:'viento',en:'wind'},{m:'antü',es:'sol',en:'sun'}]};
function kvFieldStone(){const F=S.flags;if(F.kv_fstone)return say([N('La piedra del clima de los campos. Ya te dijo lo que sabía.','The weather stone of the fields. It has told you what it knew.')]);
  if(!F.ky_pe)return say([N('Una piedra con cuatro dibujos: una nube, un copo, un remolino, un sol. Debajo, un hueco para una palabra.','A stone with four pictures: a cloud, a flake, a whirl, a sun. Under them, a hollow for a word.')]);
  ksQuiz([N('La piedra del clima: una nube, un copo, un remolino, un sol. Pide la palabra de cada uno.','The weather stone: a cloud, a flake, a whirl, a sun. It asks for the word of each.')],
    [{q:N('El copo: «¡que nieve!»','The flake: "let it snow!"'),o:['pirepe','pirey','pirelay'],a:'pirepe'},
     {q:N('El remolino: «¡que sople el viento!»','The whirl: "let the wind blow!"'),o:['kürüftupe','kürüftuy','kürüftuayu'],a:'kürüftupe'},
     {q:N('El sol, tapado por la nube: «¡que no llueva!»','The sun, covered by the cloud: "let it not rain!"'),o:['mawünkilpe','mawünpe','mawünlay'],a:'mawünkilpe'}],
    ()=>{F.kv_fstone=1;persist();gainPiwke([N('La nube tallada se corre a un lado y deja ver el sol. Detrás de la piedra, en un hueco seco, hay un pedazo de piwke.','The carved cloud slides aside and shows the sun. Behind the stone, in a dry hollow, lies a piwke piece.')])})}

/* ---------- the maps ---------- */
const KYPW={floor:'.',bg:'field',pal:'nagche',wxk:'pewun',trees:'koyam',era:'past',region:'pewun',song:'pew'};
kyMap('kv_kellu',Object.assign({},KYPW,{name:'Ketrawe',g:{es:'Los campos de la siembra, bajo la lluvia',en:'The planting fields, under the rain'},
  edges:{up:{to:'k_lelfun',x:16,y:11},right:{to:'kv_leufu',x:1,y:7},down:{to:'kv_mawida',x:16,y:1}},
  doors:{'4,3':{to:'kv_ruka1',x:6,y:7},'11,3':{to:'kv_ruka2',x:6,y:7}},
  signs:{'13,5':kvMudEye(1,['Fütra kuchifilu umawtuley.','Fütra kuchifilu está durmiendo.','Fütra kuchifilu is sleeping.']),'29,5':()=>kvFieldStone()},
  digs:{'31,1':{what:'kv_blade'}},
  ents:[{id:'kv_antunao',kind:'npc',look:'elder2',x:14,y:4,dir:'down',fixed:1,talk:()=>kvAntunaoTalk(),bub:['Mawünpe...','Pewün...']},
    {id:'kv_rayen',kind:'npc',look:'gatherer',fem:1,x:9,y:8,path:[[9,8],[13,8]],pause:140,talk:()=>kvRayenTalk(),bub:['Tañi fün...','Ko!']},
    {id:'kv_ox2',kind:'animal',look:'waka',x:6,y:13,still:1,talk:()=>say([L('Mansun','Muuu.','Muuu.','Moo.'),N('El buey de Rayen, de vuelta, mascando pasto mojado.','Rayen\'s ox, back home, chewing wet grass.')])},
    {id:'kv_child',kind:'npc',look:'childf',fem:1,x:22,y:4,path:[[22,4],[26,4]],pause:90,talk:()=>say([L('Pichi domo','Tañi chachay kiñe chemkün rungkümi, wenu rüpü ka aliwen trawüle.','Mi abuelo enterró una cosa donde se juntan el camino de arriba y los árboles.','My grandfather buried something where the upper road meets the trees.'),N('«Dice que era de su abuelo. Ya no se acuerda dónde.»','"He says it was his grandfather\'s. He does not remember where any more."')]),bub:['Mawün!','Fotra!']},
    {kind:'enemy',x:24,y:2,party:['kuchifilu','kowek']},{kind:'enemy',x:6,y:11,party:['kuruf','tromu','nguruvilu']},{kind:'enemy',x:26,y:11,party:['kuchifilu','trawko']},{kind:'enemy',x:30,y:8,party:['kowek','kowek','tromu']}]}));
kyMap('kv_ruka1',Object.assign({},MAPS.l_ruka1,{region:'pewun',era:'past',name:'Rayen ñi ruka',g:{es:'La ruka de Rayen',en:'Rayen\'s ruka'},chests:{'11,2':'lawen1'},edges:{down:{to:'kv_kellu',x:4,y:4}},
  ents:[{id:'kv_grandpa',kind:'npc',look:'elder',x:4,y:4,dir:'right',fixed:1,seated:1,talk:()=>say([L('Chachay','Tañi chachay ñi tralkatun... wenu rüpü mew rungkümfiñ.','El arado de mi abuelo... lo enterré junto al camino de arriba.','My grandfather\'s plough... I buried it by the upper road.'),N('«En el rincón donde el camino se mete entre los árboles. O eso creo.»','"In the corner where the road goes into the trees. Or so I think."')]),bub:['Kuyfi...']}]}));
kyMap('kv_ruka2',Object.assign({},MAPS.l_trawun,{region:'pewun',era:'past',name:'Antünao ñi ruka',g:{es:'La ruka de Antünao',en:'Antünao\'s ruka'},chests:{},edges:{down:{to:'kv_kellu',x:11,y:4}},
  ents:[{id:'kv_antwife',kind:'npc',look:'weaver',fem:1,x:6,y:3,dir:'down',act:'weave',fixed:1,talk:()=>say([L('Kuse','Antünao rumel wenu mew dungukey.','Antünao siempre le habla al cielo.','Antünao always talks to the sky.'),N('«Y a veces el cielo le hace caso», dice, y sigue tejiendo.','"And sometimes the sky listens to him," she says, and keeps weaving.')]),bub:['Ngürekalen.']}]}));
kyMap('kv_leufu',Object.assign({},KYPW,{name:'Füta leufü',g:{es:'El río crecido',en:'The river in flood'},
  edges:{left:{to:'kv_kellu',x:32,y:7}},chests:{'31,11':'piwke'},
  stairs:{to:'kv1',x:1,y:5},
  signs:{'2,2':()=>kvRainStone(),'30,1':kvMudEye(2,['Fütra kuchifilu fotra mew kuduley.','Fütra kuchifilu está acostado en el barro.','Fütra kuchifilu is lying in the mud.'])},
  ents:[{id:'kv_ox',kind:'animal',look:'waka',x:16,y:7,still:1,talk:()=>kvOxTalk(),bub:['Muuu...']},
    {kind:'enemy',x:12,y:1,party:['kowek','nguruvilu']},{kind:'enemy',x:26,y:2,party:['kuchifilu','kuchifilu']},{kind:'enemy',x:3,y:11,party:['tromu','kuruf','kowek']}]}));
kyMap('kv_mawida',Object.assign({},KYPW,{name:'Mawün mawida',g:{es:'El monte mojado',en:'The wet forest'},
  edges:{up:{to:'kv_kellu',x:16,y:13}},chests:{'27,2':'piwke'},konew:{'27,4':KYK9},
  signs:{'19,9':kvMudEye(3,['Fütra kuchifilu fotra mew pepilkey.','Fütra kuchifilu suele poder salir del barro.','Fütra kuchifilu can usually come out of the mud.'])},
  sbt:{t:['5,5','6,5','7,5','5,6','6,6','7,6'],boss:'fkuchifilu',flag:'ky_sb3',req:'kv_mud3'},
  ents:[{kind:'enemy',x:9,y:6,party:['kuchifilu','trawko','laftrache']},{kind:'enemy',x:24,y:6,party:['kowek','kuruf']},{kind:'enemy',x:14,y:11,party:['kuchifilu','nguruvilu','tromu']},{kind:'enemy',x:28,y:9,party:['trawko','trawko']}]}));
kyMap('kv1',Object.assign({},KYD,{name:'Mangiñ ñi lolo',g:{es:'La cueva inundada de Mangiñ',en:'Mangiñ\'s flooded cave'},pal:'pewcave',
  edges:{left:{to:'kv_leufu',x:20,y:10}},stairs:{to:'kv_den',x:8,y:9},chests:{'20,1':'lawen1','2,2':'murke2'},stones:{'14,5':'pe'},
  ents:[{kind:'enemy',x:5,y:3,party:['kowek','nguruvilu']},{kind:'enemy',x:14,y:2,party:['kuchifilu','kowek','kowek']},{kind:'enemy',x:12,y:8,party:['nguruvilu','tromu']}]}));
kyMap('kv_den',Object.assign({},KYD,{name:'Mangiñ ñi ruka',g:{es:'Donde nace la crecida',en:'Where the flood is born'},pal:'pewcave',
  stairs:{to:'kv1',x:19,y:9},
  ents:[{id:'mangin',kind:'enemy',x:8,y:4,party:['mangin'],fixed:1,boss:1,flag:'ky_mangin',
    pre:[N('Al fondo de la cueva el agua no para de subir y bajar, como si respirara. De ella se levanta un caballo hecho de agua café y ramas, con crines de espuma. En el pecho le brilla una luz verde que zumba.','At the back of the cave the water keeps rising and falling, as if breathing. Out of it rises a horse made of brown water and branches, with a mane of foam. In its chest a green light glows and hums.'),
      L('Liwen','Mangiñ! Mawün mew tripakey. Mawünkilpe!','¡Mangiñ! Con la lluvia suele salir. ¡Que no llueva!','Mangiñ! It usually comes out with the rain. Let it not rain!')],
    post:()=>kyManginWon()}]}));
WARPS.pewun=[{m:'Ketrawe',es:'Los campos de la siembra',en:'The planting fields',to:['kv_kellu',16,2]},{m:'Füta leufü',es:'El río',en:'The river',to:['kv_leufu',2,7]}];
{const _df=digFind;digFind=function(dk,dv){if(dv&&dv.what==='kv_blade'){S.flags['dig:'+CUR+':'+dk]=1;S.flags.kv_blade=1;persist();
    return gainPiwke([N('En el rincón donde el camino se mete entre los árboles, la tierra mojada cede: la reja de hierro de un arado viejo, negra de óxido, y envuelto en ella un pedazo de piwke.','In the corner where the road goes into the trees, the wet earth gives: the iron blade of an old plough, black with rust, and wrapped in it a piwke piece.')])}
  return _df.apply(this,arguments)}}
/* after the Flood: the trutruka; the river goes back to its bed, and in the bed lies an older stone */
function kyManginWon(){const F=S.flags;F.ky_mangin=1;persist();
  say([N('Mangiñ se deshace en agua clara que corre hacia el río y se va. La cueva queda en silencio, goteando.','Mangiñ comes apart into clear water that runs off toward the river and is gone. The cave is left silent, dripping.'),
    L('Liwen','Leufü wiñotuy tañi rüpü mew.','El río volvió a su camino.','The river has gone back to its path.')],()=>loadMap('kv_leufu',20,10))}
{const _mw=kyManginWon;kyManginWon=function(){const self=this,a=arguments;kyGiveInst('trutruka',()=>_mw.apply(self,a),{out:'ilu_mangin_out',end:'ilu_mangin_end',boss:'mangin'})}}
/* the quest list */
{const _ql=questLines;questLines=function(){const F=S.flags;
  if(!F.ky_pewun||!F.ky_truf)return _ql.apply(this,arguments);
  const ls=_ql.apply(this,arguments);const at=ls.findIndex(l=>/^▶ Pewün$/.test(l.m||''));if(at>=0){ls.splice(at,1);QL=QL.filter(q=>q.t!=='Pewün')}
  const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(F.ky_pewun1_done)Q('Pewün II',0,'Pewün I terminó. Busca a Rayen en los campos de la siembra: tiene algo que darte para el trafkintu.','Pewün I is over. Find Rayen in the planting fields: she has something to give you for the trafkintu.');
  if(!F.ky_pewun1_done){
    if(!F.ky_pe)Q('Pewün',0,'Al sur de la llanura el río se salió sobre los campos. Busca a la gente de los campos.','South of the plain the river has come over the fields. Find the people of the fields.');
    else if(!F.kv_low)Q('Mawünkilpe',0,'Antünao dice que en el río hay una piedra: «que no llueva», y el agua bajará.','Antünao says there is a stone at the river: "let it not rain", and the water will go down.');
    else if(!F.ky_mangin)Q('Mangiñ',0,'En el lecho del río se abrió una boca. Ahí vive la crecida.','In the riverbed a mouth has opened. The flood lives there.');
    else if(!F.ky_oath_done)Q('Kuyfi kuyfi',0,'En el lecho del río hay una piedra con un remolino.','In the riverbed lies a stone with a whirl.');
    if(F.kv_seed_ask)Q('Fün',F.ky_amulepe,'La semilla de Rayen se la llevó el agua: estará en un banco de arena cuando baje.','The water took Rayen\'s seed: it will be on a sandbank when the water falls.');
    if(F.kv_ox_ask)Q('Mansun',F.kv_ox_done,'El buey de Rayen quedó en el islote. Que se vaya a casa: -pe.','Rayen\'s ox was left on the islet. Let it go home: -pe.');
    if(F.kv_mudn)Q('Fotra ñi ge · '+(F.kv_mudn||0)+'/3',F.ky_sb3,'Tres ojos de barro: en los campos, en el río, en el monte mojado.','Three mud eyes: in the fields, by the river, in the wet forest.')}
  return ls}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_truf&&!F.ky_pewun1_done){
    if(!F.ky_pewun)return{map:'k_lof',q:'Pewün',es:'La papay sabia te espera junto al kütral.',en:'The wise papay is waiting by the kütral.'};
    if(!F.ky_pe)return{map:'kv_kellu',q:'Pewün',es:'Por la llanura, hacia el sur: los campos.',en:'Across the plain, to the south: the fields.'};
    if(!F.kv_low)return{map:'kv_leufu',q:'Mawünkilpe',es:'La piedra de la lluvia, en la orilla del río.',en:'The rain stone, on the river bank.'};
    if(!F.ky_mangin)return{map:'kv_den',q:'Mangiñ',es:'La boca en el lecho del río.',en:'The mouth in the riverbed.'};
    return{map:'kv_leufu',q:'Kuyfi kuyfi',es:'La piedra del remolino, en el lecho del río.',en:'The whirl stone, in the riverbed.'}}
  return _gt.apply(this,arguments)}}
/* the secrets count: Pewün I */
if(typeof KS_LIST!=='undefined'){KS_LIST['Pewün I']=[()=>S.flags.ky_sb3,()=>S.flags['t:kv_mawida:27,2'],()=>S.flags['t:kv_leufu:31,11'],()=>S.flags.kv_fstone,()=>S.flags.kv_blade,()=>S.flags['t:kv1:2,2']];
  const _qs=questLines;questLines=function(){const ls=_qs.apply(this,arguments);const F=S.flags;if(F.ky_pewun){const l=ls.find(x=>/Secretos/.test(x.m||''));if(l&&!/Pewün I/.test(l.m)){const [n,t]=ksCount('Pewün I');l.m+=' · Pewün I '+n+'/'+t}}return ls}}
/* master: checkpoints for the arc */
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kytruf=s=>{for(const f of ['ky_truf','kq_hearth_done','kq_salt_done','ky_sb2'])s.flags[f]=1;s.flags.kq_lit=3};
  MSET.kypewun=s=>{for(const f of ['ky_pewun','ky_pe'])s.flags[f]=1};
  MSET.kvlow=s=>{for(const f of ['kv_low','kv_seed_ask','kv_ox_ask'])s.flags[f]=1};
  const i=MCHK.findIndex(c=>c.m==='Kuyfi · Pukem II · Trufken')+1;
  MCHK.splice(i,0,{m:'Kuyfi · Pewün I · campos',es:'Tras la Ceniza: la primavera; los campos al sur de la llanura, Antünao y Rayen',en:'After the Ash: spring; the fields south of the plain, Antünao and Rayen',lvl:12,at:['kv_kellu',16,2],set:['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun']},
    {m:'Kuyfi · Pewün I · río bajo',es:'El río ya bajó: vados, semilla, buey, la boca de la cueva',en:'The river is down: fords, seed, ox, the cave mouth',lvl:13,at:['kv_leufu',2,7],set:['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow']},
    {m:'Kuyfi · Pewün I · Mangiñ',es:'Prueba: la Crecida, con «-pe · Mütrümün»',en:'Test: the Flood, with "-pe · Mütrümün"',lvl:14,at:['kv_den',8,9],set:['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow'],fight:['mangin']})},0);
/* the trutruka, freed from Mangiñ: once per fight, the song's long call makes every wekufü lose a turn */
Object.assign(KY_INST.find(I=>I.k==='trutruka'),{es:'la trutruka',en:'the trutruka',fx:['la trutruka llama largo: una vez por pelea, todos los wekufü pierden un turno','the trutruka calls long: once per fight, every wekufü loses a turn']});
{const _ks=kySong;kySong=function(fx,fxe,al,pt){_ks.apply(this,arguments);if(kyHas('trutruka')&&B&&!B.truUsed){B.truUsed=1;for(const e of al)if(e.hp>0)e.sl=Math.max(e.sl||0,1);
  fx.push('La trutruka llama largo, desde lejos: los wekufü se quedan quietos, escuchando, un turno entero.');fxe.push('The trutruka calls long, from far away: the wekufü stand still, listening, a whole turn.')}}}

/* the oxen are animals (drawn as Game 1's waka); these two have something to say */
{const _at=animalTalk;animalTalk=function(e){if(e&&e.talk)return e.talk();return _at.apply(this,arguments)}}

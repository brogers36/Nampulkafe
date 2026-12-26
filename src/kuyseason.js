/* ============================================================
   KUYFI MAPU · WALÜNG AND RIMÜ (Dec 12): summer and autumn, the last four instruments
   Walüng I   the harvest. Nawel, the young cheche, joins: three in the party, and -aiñ (all of us) with him. Lüpümfe, the Burner → the trompe.
              Secret: Fütra llüfkeñ, the dry lightning, on the burnt plain.
   Walüng II  the veranada under the pewen: three animals lost in smoke; -nge-pe (pengepe, «let it be seen») and -we-la- (ñamwelay,
              «it is lost no more»). Nawel's story comes out. Fitruñ, the Smoke → the küllküll. Secret: Fütra aliwen, the great tree.
   Rimü I     the long evenings: four tellers, four epew; retelling with -rke-; -me- (thither), -pa- (hither), -chi (let me).
              Fütra llalliñ, the Spider, who weaves stolen endings → the wada. Secret: Fütra kilkil, the owl of the long nights.
   Rimü II    the storm front: an echo that turns your words; negatives in every person. Weda Awkiñ, the bad echo, the first face
              of Ngoymalchefe → the ñolkiñ, the eighth. The song is whole. Secret: Kurü trapial, the black puma of the storm.
   Stops before the finale (docs/finale-plan.md).
   ============================================================ */

/* ---------- the seasons on the plain: what lies south of Pire lelfün depends on the time of year ---------- */
RFLAG.pewun='ky_pewun1_done';RFLAG.walung='ky_walung';RFLAG.rimu='ky_rimu';
{const _ed=edge;edge=function(d){if(CUR==='k_lelfun'&&d==='down'){const F=S.flags;
    const to=F.ky_rimu?{to:'kr_lof',x:32,y:7}:F.ky_walung?{to:'kw_kellu',x:16,y:1}:{to:'kv_kellu',x:16,y:1,req:'ky_pewun',reqMsg:MAPS.k_lelfun.edges.down.reqMsg};
    M.edges=Object.assign({},M.edges,{down:Object.assign({},MAPS.k_lelfun.edges.down,to)})}
  return _ed.apply(this,arguments)}}
WXT.walung=[['antu',8],['kuruf',1]];WXT.rimu=[['tromu',4],['mawun',3],['kuruf',3],['antu',2]];WXT.rimu2=[['mawun',4],['kuruf',4],['tromu',2]];
const KYWL={floor:'.',bg:'field',pal:'nagche',wxk:'walung',trees:'koyam',era:'past',region:'walung',song:'pew'};
const KYRM={floor:'.',bg:'forest',pal:'nagforest',wxk:'rimu',trees:'koyam',era:'past',region:'rimu',song:'pewLof'};
const KYDN=(o)=>Object.assign({},KYD,o);

/* ============================================================ NAWEL, the third in the party ============================================================ */
/* He stands in the back row: the wekufü do not reach him. His turn comes after Liwen's.
   Pengenge («let yourself be seen»): his word, ×2 on those that hide in fog, dream or forgetting, and it brings the hidden out.
   With him there, -aiñ (all of us) is not only the lof's call once per fight: the three of you can say it again every four turns. */
const kyNw=()=>!!(B&&B.pt&&S.flags.ky_nawel&&!S.flags.ky_nawel_stay&&MAPS[CUR]&&MAPS[CUR].era==='past');   /* ky_nawel_stay: he stays in his time (the finale) */
KY_ROLE.nw={m:'Pengenge',kind:'fog',es:'«¡déjate ver!» · el doble a los que se esconden en niebla, sueño u olvido; los saca',en:'"let yourself be seen!" · double on those that hide in fog, dream or forgetting; brings them out'};
function kyNawelWord(){kyPickTarget(tg=>{const fx=[],fxe=[],dbl=kyKind(tg.t)==='fog';let d=Math.max(1,Math.round(atk()*.45+rnd(3)));if(dbl)d*=2;
  const head=L('Nawel','Pengenge!','¡Déjate ver!','Let yourself be seen!');head.fx=()=>sfx('cast');
  if(tg.hidden){tg.hidden=0;tg.hideT=0;fx.push(tg.label+' ya no puede esconderse.');fxe.push(tg.label+' can no longer hide.')}
  if(dbl){fx.push('¡Le llega! A los que se esconden, la voz de Nawel los alcanza el doble.');fxe.push('It reaches! Those that hide, Nawel\'s voice catches them twice as hard.')}
  kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}
function kyNawelMenu(){if(!B||!kyNw()){if(B)B.actor=null;return enemyPhase()}
  const en=S.gloss==='en',R=KY_ROLE.nw;B.actor='nw';B.turnOf='nw';B.cursor=null;
  const o=[{m:R.m,g:kyRoleGloss('nw',en),v:'kyrole'}];
  if(kyWpBoss())o.push(kyWpOpt(en));
  o.push({m:'?',g:en?'Help: what each one does':'Ayuda: qué hace cada una',v:'kyq'});
  const fr=kyFront(en);
  choose({es:'Nawel · '+(fr||'¿Qué hace Nawel?'),en:'Nawel · '+(fr||'What does Nawel do?')},o,v=>{
    if(v==='kyrole')return kyNawelWord();
    if(v==='kywp')return kyWeupin();
    if(v==='kyq')return say([N('Nawel está atrás: los wekufü no lo alcanzan. «Pengenge» vale el doble contra los que se esconden (niebla, sueño, olvido) y los saca de su escondite. Con él, el «-aiñ» de Trawün (todos nosotros) se puede decir otra vez cada cuatro turnos.','Nawel stands at the back: the wekufü cannot reach him. "Pengenge" counts double against those that hide (fog, dream, forgetting) and brings them out. With him there, Trawün\'s "-aiñ" (all of us) can be said again every four turns.')],kyNawelMenu);
    kyNawelMenu()},false)}
{const _ep=enemyPhase;enemyPhase=function(){
  if(B&&B.actor==='nw')B.actor=null;
  if(B&&kyNw()&&!B.nwActed&&!B.nwUsed&&(B.ptActed||B.ptUsed||!KY_PARTY())&&aliveE().some(e=>e.hp>0)){B.nwActed=1;return kyNawelMenu()}
  return _ep.apply(this,arguments)}}
{const _bm=battleMenu;battleMenu=function(){if(B&&B.actor==='nw')return kyNawelMenu();return _bm.apply(this,arguments)}}
{const _say=say;say=function(lines,cb){if(B&&B.actor==='nw'&&Array.isArray(lines))lines=lines.map(l=>l&&l.who===S.name?Object.assign({},l,{who:'Nawel'}):l);return _say.call(this,lines,cb)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B){B.nwActed=0;B.nwUsed=0;if(B.nwCd>0)B.nwCd--}return _post.apply(this,arguments)}}
{const _kw=kyKomWhy;kyKomWhy=function(r,en){const w=_kw.apply(this,arguments);
  if(w&&kyNw()&&B.komUsed&&S.flags.ky_kom&&KY_KOM[r]&&r!=='wirarü'){if(B.nwCd>0)return en?'the three of you again in '+B.nwCd+(B.nwCd>1?' turns':' turn'):'los tres otra vez en '+B.nwCd+(B.nwCd>1?' turnos':' turno');return ''}
  return w}}
{const _kk=kyKom;kyKom=function(){if(kyNw()){B.nwUsed=1;if(B.komUsed)B.nwCd=4}return _kk.apply(this,arguments)}}
{const _dp=kyDrawPartner;kyDrawPartner=function(c){if(kyNw()&&typeof kyDrawNawel==='function')kyDrawNawel(c);_dp.apply(this,arguments)}}   /* Nawel's figure: src/kuynawel.js (Dec 12) */

/* ============================================================ the bosses ============================================================ */
Object.assign(ET,{
  lupumfe:{name:'Lüpümfe',hp:250,atk:13,xp:320,gold:[150,150],boss:true,bs:100,spres:1},
  fitrun:{name:'Fitruñ',hp:260,atk:13,xp:360,gold:[160,160],boss:true,bs:100,spres:1,thick:1},
  fllallin:{name:'Fütra llalliñ',hp:280,atk:14,xp:400,gold:[170,170],boss:true,bs:100,spres:1},
  awkin:{name:'Weda Awkiñ',hp:320,atk:15,xp:480,gold:[200,200],boss:true,bs:110,spres:1,forget:1},
  fllufken:{name:'Fütra llüfkeñ',hp:240,atk:14,xp:260,gold:[120,120],boss:true,bs:96,secret:1,fly:1,spres:1},
  faliwen:{name:'Fütra aliwen',hp:290,atk:13,xp:280,gold:[130,130],boss:true,bs:104,secret:1,spres:1},
  fkilkil:{name:'Fütra kilkil',hp:260,atk:14,xp:300,gold:[140,140],boss:true,bs:92,secret:1,fly:1,spres:1,dream:1},
  ktrapial:{name:'Kurü trapial',hp:320,atk:16,xp:340,gold:[160,160],boss:true,bs:88,secret:1,spres:1}});
Object.assign(KY_WP,{
  lupumfe:{c:'Kom lüpümafiñ.',ce:['Lo voy a quemar todo.','I will burn it all.'],a:'Lüpümlayaimi.',w:['Lüpümlayan.','Lüpümaimi.'],g:{'Lüpümlayaimi.':['No lo vas a quemar.','You will not burn it.'],'Lüpümlayan.':['No lo voy a quemar.','I will not burn it.'],'Lüpümaimi.':['Lo vas a quemar.','You will burn it.']}},
  fitrun:{c:'Ñamaimi, tami chaw reke.',ce:['Te vas a perder, como tu padre.','You will get lost, like your father.'],a:'Ñamlayan.',w:['Ñaman.','Ñamlayaimi.'],g:{'Ñamlayan.':['No me voy a perder.','I will not get lost.'],'Ñaman.':['Me perdí.','I got lost.'],'Ñamlayaimi.':['No te vas a perder.','You will not get lost.']}},
  fllallin:{c:'Tripalayan.',ce:['No voy a salir.','I will not come out.'],a:'Tripapange.',w:['Tripange.','Tripapan.'],g:{'Tripapange.':['¡Sal para acá!','Come out here!'],'Tripange.':['¡Sal (para allá)!','Go out (away)!'],'Tripapan.':['Salí para acá.','I came out here.']}},
  awkin:{c:'Wiñotulayaimi.',ce:['No vas a volver.','You will not go back.'],a:'Wiñotuan.',w:['Wiñotulayan.','Wiñotuaimi.'],g:{'Wiñotuan.':['Voy a volver.','I will go back.'],'Wiñotulayan.':['No voy a volver.','I will not go back.'],'Wiñotuaimi.':['Vas a volver.','You will go back.']}}});
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const pt=B.pt;
  if(e.t==='lupumfe'){e.kt=(e.kt||0)+1;
    if(B.burnT>0){B.burnT--;const a=6;S.hp=Math.max(1,S.hp-a);if(pt&&pt.hp>0)pt.hp=Math.max(1,pt.hp-a);fx.push('El fuego sigue: −'+a+' a ti y a '+(pt?pt.name:'')+'.');fxe.push('The fire keeps burning: −'+a+' to you and to '+(pt?pt.name:'')+'.')}
    if(e.kt%3===0){B.burnT=2;hitP(e,1.1,{es:' sopla brasas sobre todos',en:' blows embers over everyone'});fx.push('Prende el pasto alrededor: el fuego quemará dos turnos más.');fxe.push('The grass around catches: the fire will burn two more turns.');hitsFx.push(()=>{B.flash=10;sfx('bad')});return true}
    return false}
  if(e.t==='fitrun'){e.kt=(e.kt||0)+1;if(e.kt%3===0){e.parry=1;if(pt&&pt.hp>0)pt.hp=Math.max(1,pt.hp-Math.round(ET[e.t].atk*1.1));fx.push('Fitruñ se espesa: se envuelve en su humo (se cubre del próximo golpe), y el humo le llena los ojos a '+(pt?pt.name:'')+'.');fxe.push('Fitruñ thickens: it wraps itself in its smoke (it will guard the next blow), and the smoke fills '+(pt?pt.name:'')+'\'s eyes.');hitsFx.push(()=>sfx('bad'));return true}return false}
  if(e.t==='fllallin'){e.kt=(e.kt||0)+1;if(e.kt%3===0&&pt&&pt.hp>0){pt.mute=2;hitP(e,.8,{es:' te enreda en su tela',en:' tangles you in her web'});fx.push('Teje un hilo sobre la boca de '+pt.name+': por dos turnos no puede cantar ni hablar.');fxe.push('She weaves a thread over '+pt.name+'\'s mouth: for two turns she cannot sing or speak.');hitsFx.push(()=>sfx('bad'));return true}return false}
  if(e.t==='awkin'){e.kt=(e.kt||0)+1;if(e.kt%3===0){hitP(e,1.3,{es:' te devuelve tus propias palabras, torcidas',en:' throws your own words back at you, twisted'});if(pt&&pt.hp>0)pt.hp=Math.max(1,pt.hp-Math.round(ET[e.t].atk*.9));hitsFx.push(()=>{B.shake=12;sfx('bad')});return true}return false}
  if(['fllufken','faliwen','fkilkil','ktrapial'].includes(e.t)){e.kt=(e.kt||0)+1;if(e.kt%3===0){hitP(e,1.4,{es:' golpea con todo',en:' strikes with everything'});hitsFx.push(()=>{B.shake=10;sfx('bad')});return true}return false}
  return _act.apply(this,arguments)}}
{const _ks=kySong;kySong=function(fx,fxe,al,pt){if(kyHas('trompe'))B.burnT=0;return _ks.apply(this,arguments)}}
{const _eb=endBattle;endBattle=function(how){const sf=B&&B.o&&B.o.sflag;if(how==='win'&&['ky_sb5','ky_sb6','ky_sb7','ky_sb8'].includes(sf)){S.gold+=80;S.items.lawen=(S.items.lawen||0)+2}return _eb.apply(this,arguments)}}
/* a question with three forms, a wrong form explained and asked again */
function kyAsk3(prompt,opts,ok,why,done){const h=!!S.hints;const ask=()=>choose(prompt,kyShuf(opts.map(o=>o[0])).map(m=>({m,v:m,g:h?(opts.find(o=>o[0]===m)[S.gloss==='en'?2:1]):''})),v=>{if(v===null)return;
  try{track('kuyfi',v===ok,prompt,opts.map(o=>o[0]),ok)}catch(e){}   // Dec 18: misses feed the review (afeluwuchi choñchoñ)
  if(v!==ok){sfx('bad');const w=why[v]||why._;return say([N(w[0],w[1])],ask)}sfx('ok');done(v)},true);ask()}

/* ============================================================ WALÜNG I · the harvest ============================================================ */
{const _kt=kyKimcheTalk;kyKimcheTalk=function(){const F=S.flags;
  if(F.ky_pewun2_done&&!F.ky_walung){F.ky_walung=1;persist();sfx('lvl');
    return say([L('Kimche papay','Pewün amuy. Walüng küpay.','La primavera se fue. Llegó el verano.','Spring has gone. Summer has come.'),
      N('El aire se vuelve tibio y pesado. En la llanura el pasto se seca en un día; al sur, el trigo de Rayen ya está alto y dorado.','The air turns warm and heavy. On the plain the grass dries in a day; to the south, Rayen\'s wheat already stands tall and golden.'),
      L('Kimche papay','Pun, kiñe che lüpümkey kachilla.','De noche, alguien quema el trigo.','At night, someone burns the wheat.'),
      N('«La familia de Nawel, en los campos del sur, no duerme cuidando la cosecha. Si se quema el trigo, el invierno será largo. Vayan.»','"Nawel\'s family, in the southern fields, do not sleep for watching the harvest. If the wheat burns, the winter will be long. Go."')],()=>loadMap(CUR,P.x,P.y,true))}
  if(F.ky_walung2_done&&!F.ky_rimu){F.ky_rimu=1;persist();sfx('lvl');
    return say([L('Kimche papay','Walüng amuy. Rimü küpay.','El verano se fue. Llegó el otoño.','Summer has gone. Autumn has come.'),
      N('Caen las hojas de los koyam. Las tardes se acortan, y en las rukas se encienden los fuegos temprano.','The koyam leaves fall. The afternoons grow short, and in the rukas the fires are lit early.'),
      L('Kimche papay','Rimü mew epewkeiñ.','En otoño contamos epew.','In autumn we tell epew.'),
      N('«En el lof del sur, cuatro rukas cuentan cada noche un epew. Este año los epew se quedan sin final: alguien se los lleva. Vayan a escuchar.»','"In the southern lof, four rukas each tell an epew every night. This year the epew are left without an ending: someone takes them. Go and listen."')],()=>loadMap(CUR,P.x,P.y,true))}
  return _kt.apply(this,arguments)}}
function kwNawelTalk(){const F=S.flags;
  if(F.ky_nawel)return say([L('Nawel','Amuaiñ!','¡Vamos (todos)!','Let\'s go (all of us)!'),N('Nawel ya tiene la honda en la mano.','Nawel already has his sling in his hand.')]);
  say([L('Nawel','Mari mari! Eymi am Liwen ñi wenüy?','¡Hola! ¿Tú eres el amigo de Liwen?','Hello! Are you Liwen\'s friend?'),
    N('Un muchacho alto, con la hoz al hombro y paja en el pelo. Se ríe fácil. Algo en su risa te resulta conocido, como una canción que oíste de muy niño.','A tall young man, a sickle on his shoulder and straw in his hair. He laughs easily. Something in his laugh feels familiar, like a song you heard as a very small child.'),
    L('Nawel','Pun kiñe kütral wekufü lüpümkey kachilla. Iñche ka amuan.','De noche un wekufü de fuego quema el trigo. Yo también voy a ir.','At night a fire wekufü burns the wheat. I will go too.'),
    L('Liwen','Fewla küla ngeiñ.','Ahora somos tres.','Now there are three of us.'),
    N('Con dos, se dice «-ayu»: amuayu, «vamos los dos». Con tres o más, «-aiñ»: amuaiñ, «vamos todos».','With two, you say "-ayu": amuayu, "let\'s go, the two of us". With three or more, "-aiñ": amuaiñ, "let\'s go, all of us".')],
    ()=>kyAsk3({m:'___!',es:'Dile a Nawel y a Liwen: «¡vamos todos!»',en:'Tell Nawel and Liwen: "let\'s all go!"'},[['amuaiñ','vamos todos','let\'s all go'],['amuayu','vamos los dos','let\'s go, the two of us'],['amun','fui','I went']],'amuaiñ',
      {amuayu:['Amuayu es solo para dos. Ahora son tres: -aiñ.','Amuayu is only for two. Now there are three: -aiñ.'],amun:['Amun es «fui», yo solo. Para todos: -aiñ.','Amun is "I went", you alone. For all of you: -aiñ.']},
      ()=>{F.ky_nawel=1;persist();sfx('lvl');say([L(S.name,'Amuaiñ!','¡Vamos todos!','Let\'s all go!'),praise(),N('Nawel se une. Desde ahora pelea con ustedes, desde atrás: su palabra es «Pengenge» (en el menú, «Nawel»), y con él, el «-aiñ» de Trawün es de los tres: «todos nosotros».','Nawel joins. From now on he fights with you, from the back: his word is "Pengenge" (in the menu, «Nawel»), and with him, the "-aiñ" in Trawün belongs to the three of you: "all of us".')])}))}
function kwBurn(n){return()=>{const F=S.flags,k='kw_f'+n;
  if(F[k])return say([N('Pasto quemado, ya frío. Las cenizas apuntan al este, hacia el llano seco.','Burnt grass, cold now. The ashes point east, toward the dry plain.')]);
  if(!F.ky_nawel)return say([N('Un círculo de trigo quemado. Huele a humo todavía. Alguien debería mirar con más ojos.','A circle of burnt wheat. It still smells of smoke. Someone should look with more eyes.')]);
  say([N('Un círculo de trigo quemado, todavía tibio. Entre los tres podrían buscar las huellas.','A circle of burnt wheat, still warm. The three of you could look for the tracks.')],
    ()=>kyAsk3({m:'___',es:'«¡Busquemos todos!»',en:'"Let\'s all look!"'},[['kintuaiñ','busquemos todos','let\'s all look'],['kintuayu','busquemos los dos','let\'s look, the two of us'],['kintuy','buscó','he looked']],'kintuaiñ',
      {kintuayu:['Son tres, no dos: -aiñ.','There are three of you, not two: -aiñ.'],kintuy:['Kintuy es «buscó» (él, ella). Para «busquemos todos»: -aiñ.','Kintuy is "he or she looked". For "let\'s all look": -aiñ.']},
      ()=>{F[k]=1;F.kw_fires=(F.kw_fires||0)+1;if(F.kw_fires>=3)F.kw_burnt3=1;persist();
        say([L(S.name,'Kintuaiñ!','¡Busquemos todos!','Let\'s all look!'),N(['Nawel encuentra huellas que no son de pie: marcas quemadas, cada una más al este.','Liwen encuentra una brasa que no se apaga, aunque la pise.','Entre los tres ven el camino de ceniza: va derecho al llano seco, al este.'][F.kw_fires-1]+' ('+F.kw_fires+'/3)',['Nawel finds tracks that are not feet: burnt marks, each one further east.','Liwen finds an ember that will not go out, even when she steps on it.','The three of you see the road of ash: it runs straight to the dry plain, to the east.'][F.kw_fires-1]+' ('+F.kw_fires+'/3)')])}))}}
function kwNukeTalk(){const F=S.flags;
  if(F.ky_walung1_done)return say([L('Nawel ñi ñuke','Kachilla ñamlay. Chaltu may.','El trigo no se perdió. Gracias.','The wheat was not lost. Thank you.'),N('«Este invierno habrá pan. Y mi hijo volvió entero, que no es poco.»','"This winter there will be bread. And my son came back whole, which is no small thing."')]);
  say([L('Nawel ñi ñuke','Kuyfi walüng mew, kachilla küme tremfuy.','El verano pasado, el trigo creció bien.','Last summer, the wheat grew well.'),
    N('Una mujer de manos fuertes, atando gavillas. «-fu- es lo que fue antes: creció bien, pero este año no sé. Cada noche se quema un poco más.»','A woman with strong hands, binding sheaves. "-fu- is what was before: it grew well, but this year I do not know. Every night a little more burns."')])}
const KYK11={q:L('Konew','Antü mew umawkey, pun trepekey; lig ngey, wenu mew müley. Chem am ta tatey?','Duerme de día, despierta de noche; es blanca, está en el cielo. ¿Qué será?','It sleeps by day, wakes at night; it is white, it is in the sky. What could it be?'),
  opts:[{m:'küyen',es:'luna',en:'moon',ok:1},{m:'antü',es:'sol',en:'sun'},{m:'pire',es:'nieve',en:'snow'},{m:'kürüf',es:'viento',en:'wind'}]};
STONES.in={intro:[L('Kura','Kiñe wirintungechi kura pi: «Tunten ngeimün?»','Una piedra tallada pregunta: «¿Cuántos son ustedes?»','A carved stone asks: "How many are you?"'),
    N('-ayu es «nosotros dos»; -aiñ, «nosotros, tres o más». Ülkantuayu: cantemos los dos. Ülkantuaiñ: cantemos todos.','-ayu is "we two"; -aiñ, "we, three or more". Ülkantuayu: let\'s sing, the two of us. Ülkantuaiñ: let\'s all sing.')],
  qs:[{q:N('Con Nawel y Liwen: «¡cantemos todos!»','With Nawel and Liwen: "let\'s all sing!"'),o:['ülkantuaiñ','ülkantuayu','ülkantun'],a:'ülkantuaiñ'},
      {q:N('Solo con Liwen: «juntémonos los dos»','With Liwen alone: "let\'s come together, the two of us"'),o:['trawüayu','trawüaiñ','trawüy'],a:'trawüayu'},
      {q:N('Todo el lof: «¡miremos todos!»','The whole lof: "let\'s all look!"'),o:['kintuaiñ','kintuayu','kintumün'],a:'kintuaiñ'}]};
kyMap('kw_kellu',Object.assign({},KYWL,{name:'Kachilla mapu',g:{es:'Los trigales del verano',en:'The summer wheat fields'},
  edges:{up:{to:'k_lelfun',x:16,y:11},right:{to:'kw_pampa',x:1,y:7}},
  doors:{'4,3':{to:'kw_ruka',x:6,y:7}},
  signs:{'24,3':kwBurn(1),'8,10':kwBurn(2),'28,11':kwBurn(3)},
  ents:[{id:'kw_nawel',kind:'npc',look:'kona',x:14,y:9,path:[[12,9],[15,9]],pause:120,flag:'ky_nawel',talk:()=>kwNawelTalk(),bub:['Mari mari!','Kachilla!']},
    {id:'kw_nuke',kind:'npc',look:'cook',fem:1,x:10,y:5,dir:'down',fixed:1,talk:()=>kwNukeTalk(),bub:['Kachilla...','Walüng.']},
    {id:'kw_child',kind:'npc',look:'childf',fem:1,x:21,y:8,path:[[20,8],[24,8]],pause:80,talk:()=>say([L('Pichi domo','Pun kütral purukey kachilla mew.','De noche el fuego baila en el trigo.','At night the fire dances in the wheat.'),N('«Yo lo vi desde la ruka. Tenía ojos.»','"I saw it from the ruka. It had eyes."')]),bub:['Kütral!','Pun...']},
    {id:'kw_horse',kind:'animal',look:'kawellu',x:28,y:5,still:1,talk:()=>say([L('Kawellu','Hiii.','Hiii.','Neigh.'),N('El caballo de la trilla, descansando a la sombra.','The threshing horse, resting in the shade.')])},
    {kind:'enemy',x:26,y:2,party:['kutral','dewu']},{kind:'enemy',x:6,y:12,party:['chonchon','kowek']},{kind:'enemy',x:30,y:12,party:['kutral','kutral','dewu']}]}));
kyMap('kw_ruka',Object.assign({},MAPS.l_ruka1,{region:'walung',era:'past',name:'Nawel ñi ruka',g:{es:'La ruka de la familia de Nawel',en:'Nawel\'s family ruka'},chests:{'11,2':'lawen1'},edges:{down:{to:'kw_kellu',x:4,y:4}},
  ents:[{id:'kw_chaw',kind:'npc',look:'elder',x:4,y:4,dir:'right',fixed:1,seated:1,talk:()=>say([L('Laku','Nawel rumel amukey, rumel wiñokey.','Nawel siempre se va, y siempre vuelve.','Nawel always goes, and always comes back.'),N('El abuelo de Nawel, con un mate entre las manos. «Su padre no volvió de la veranada. Él sí vuelve. Cuídenlo.»','Nawel\'s grandfather, a mate between his hands. "His father did not come back from the summer pasture. He does come back. Look after him."')]),bub:['Kuyfi...']}]}));
kyMap('kw_pampa',Object.assign({},KYWL,{name:'Lüpümngechi lelfün',g:{es:'El llano seco y quemado',en:'The dry, burnt plain'},bg:'pampa',pal:'puelmapu',
  edges:{left:{to:'kw_kellu',x:32,y:7},right:{to:'kw_pewen',x:1,y:7,req:'ky_walung1_done',reqMsg:[N('El camino sigue al este, cerro arriba, hacia la veranada. Primero, el fuego del trigal.','The road goes on east, uphill, toward the summer pasture. First, the fire in the wheat.')]}},
  stairs:{to:'kw1',x:1,y:5,req:'kw_burnt3',reqMsg:[N('Un hoyo quemado en la tierra, del que sale un aire caliente. No se ve nada abajo: primero hay que saber qué se busca.','A burnt hole in the earth, breathing hot air. Nothing can be seen below: first you need to know what you are looking for.')]},
  chests:{'4,2':'piwke','31,12':'lawen1'},konew:{'4,3':KYK11},
  signs:{'12,2':()=>say([N(S.flags.ky_walung1_done?'Un árbol partido en dos por un rayo sin lluvia. Alrededor, el pasto huele a hierro. Algo grande camina de noche por el sur del llano.':'Un árbol partido en dos por un rayo sin lluvia. La madera todavía está caliente.',S.flags.ky_walung1_done?'A tree split in two by lightning without rain. Around it the grass smells of iron. Something big walks the south of the plain at night.':'A tree split in two by lightning without rain. The wood is still warm.')])},
  sbt:{t:['14,11','15,11','16,11','14,12','15,12','16,12'],boss:'fllufken',flag:'ky_sb5',req:'ky_walung1_done'},
  ents:[{kind:'enemy',x:18,y:3,party:['kutral','llufken']},{kind:'enemy',x:10,y:9,party:['dewu','dewu','chonchon']},{kind:'enemy',x:28,y:12,party:['llufken','kutral']}]}));
kyMap('kw1',KYDN({name:'Lüpümfe ñi lolo',g:{es:'El hueco caliente',en:'The hot hollow'},pal:'puelcave',
  edges:{left:{to:'kw_pampa',x:26,y:8}},stairs:{to:'kw_den',x:8,y:9},chests:{'20,1':'lawen1','2,2':'murke2'},stones:{'14,5':'in'},
  ents:[{kind:'enemy',x:5,y:3,party:['kutral','kutral']},{kind:'enemy',x:14,y:2,party:['kutral','dewu','llufken']},{kind:'enemy',x:12,y:8,party:['chonchon','kutral']}]}));
kyMap('kw_den',KYDN({name:'Lüpümfe ñi ruka',g:{es:'Donde duerme el fuego',en:'Where the fire sleeps'},pal:'puelcave',stairs:{to:'kw1',x:19,y:9},
  ents:[{id:'lupumfe',kind:'enemy',x:8,y:4,party:['lupumfe'],fixed:1,boss:1,flag:'ky_lupum',
    pre:[N('La cueva está roja. En el medio, sentado sobre un montón de espigas negras, hay algo hecho de brasas, con una boca que sopla sin parar.','The cave is red. In the middle, sitting on a heap of black ears of wheat, is something made of embers, with a mouth that blows and blows.'),
      L('Lüpümfe','Kom lüpümafiñ. Pukem mew, ngüñüaimün.','Lo voy a quemar todo. En invierno, ustedes van a pasar hambre.','I will burn it all. In winter, you will go hungry.'),
      L('Nawel','Kewayaiñ!','¡Peleemos todos!','Let\'s all fight!')],post:()=>kyLupumWon()}]}));
function kyLupumWon(){const F=S.flags;F.ky_lupum=1;persist();
  say([N('Lüpümfe se apaga como un fogón al amanecer: primero el rojo, después el gris. Queda un montón de ceniza tibia.','Lüpümfe goes out like a hearth at dawn: first the red, then the grey. A heap of warm ash is left.'),
    L('Nawel','Kachilla lüpümwelay!','¡El trigo ya no se quema!','The wheat no longer burns!')],()=>{F.ky_walung1_done=1;persist();loadMap('kw_kellu',10,7);
    setTimeout(()=>say([N('Esa noche se cosecha a la luz de la luna. Nadie quema nada. La madre de Nawel les da kofke recién hecho y cien ngülliw.','That night they harvest by moonlight. No one burns anything. Nawel\'s mother gives you fresh kofke and a hundred ngülliw.'),
      L('Nawel','Iñche ka amulean. Iñchiñ küla.','Yo sigo con ustedes. Nosotros tres.','I am going on with you. The three of us.')],()=>{S.gold+=100;S.items.kofke=(S.items.kofke||0)+3;persist()}),600)})}
{const _w=kyLupumWon;kyLupumWon=function(){const self=this,a=arguments;kyGiveInst('trompe',()=>_w.apply(self,a),{out:'ilu_lupumfe_out',end:'ilu_lupumfe_end',boss:'lupumfe'})}}

/* ============================================================ WALÜNG II · the veranada ============================================================ */
const KW_AN=[{look:'ofisa',m:'ofisa',es:'la oveja',en:'the sheep',x:29,y:4,story:['Kuyfi, tañi chaw ka faw küpafuy, kulliñ yeal.','Hace mucho, mi padre también vino aquí, a traer los animales.','Long ago, my father came here too, to bring the animals.']},
  {look:'kawellu',m:'kawellu',es:'el caballo',en:'the horse',x:5,y:11,story:['Kiñe pun, fitruñ konpay. Tañi chaw wiñolay.','Una noche entró el humo. Mi padre no volvió.','One night the smoke came in. My father did not come back.']},
  {look:'waka',m:'waka',es:'la vaca',en:'the cow',x:25,y:11,story:['Fewla iñche ñamlayan. Eymün mew, ñamlayan.','Ahora yo no me voy a perder. Con ustedes, no me voy a perder.','Now I will not get lost. With you, I will not get lost.']}];
function kwSmoke(i){return()=>{const F=S.flags,a=KW_AN[i],k='kw_an'+(i+1);
  if(F[k])return say([N('El humo se fue. Solo quedan las huellas de '+a.es+', de vuelta al corral.','The smoke has gone. Only the tracks of '+a.en+' are left, heading back to the pen.')]);
  if(!F.kw_shep)return say([N('Un humo gris, quieto, pegado al suelo como un poncho mojado. No es humo de fogón.','A grey smoke, still, clinging to the ground like a wet poncho. It is not hearth smoke.')]);
  say([N('Dentro del humo se oye a '+a.es+', llamando, sin encontrar el camino. Hay que pedir que se vea: -nge- (ser...) + -pe (que...).','Inside the smoke you can hear '+a.en+', calling, unable to find the way. You must ask for it to be seen: -nge- (be ...-ed) + -pe (let it).')],
    ()=>kyAsk3({m:'___!',es:'«¡Que se vea!»',en:'"Let it be seen!"'},[['pengepe','que se vea','let it be seen'],['pepe','que vea (él)','let him see'],['pengey','se ve','it is seen']],'pengepe',
      {pepe:['Pepe es «que vea él». Lo que quieres es que el animal sea visto: pe- + -nge- + -pe.','Pepe is "let him see". What you want is for the animal to be seen: pe- + -nge- + -pe.'],pengey:['Pengey dice que ya se ve. Todavía no: pide que se vea, con -pe.','Pengey says it is already seen. Not yet: ask for it to be seen, with -pe.']},
      ()=>{sfx('lvl');say([L(S.name,'Pengepe!','¡Que se vea!','Let it be seen!'),N('El humo se abre como una cortina. Ahí está '+a.es+', temblando. Ahora dile que ya no está perdido: -we- (ya) + -la- (no).','The smoke parts like a curtain. There stands '+a.en+', trembling. Now tell it that it is lost no more: -we- (any more) + -la- (not).')],
        ()=>kyAsk3({m:a.m+' ___',es:'«Ya no está perdido.»',en:'"It is lost no more."'},[['ñamwelay','ya no está perdido','it is lost no more'],['ñamlay','no se perdió','it did not get lost'],['ñamay','se va a perder','it will get lost']],'ñamwelay',
          {ñamlay:['Ñamlay dice que nunca se perdió. Sí se perdió: ya no lo está. -we-la-.','Ñamlay says it never got lost. It did: now it is not any more. -we-la-.'],ñamay:['Ñamay es «se va a perder». Al revés: ya no está perdido, -we-la-.','Ñamay is "it will get lost". The other way round: it is lost no more, -we-la-.']},
          ()=>{F[k]=1;F.kw_lost=(F.kw_lost||0)+1;if(F.kw_lost>=3)F.kw_lost3=1;persist();sfx('ok');
            say([L(S.name,a.m[0].toUpperCase()+a.m.slice(1)+' ñamwelay.','Ya no está perdido.','It is lost no more.'),praise(),N(a.es[0].toUpperCase()+a.es.slice(1)+' sale del humo y trota hacia la ruka del pastor. Nawel se queda mirando el humo.',a.en[0].toUpperCase()+a.en.slice(1)+' comes out of the smoke and trots toward the shepherd\'s hut. Nawel stays looking at the smoke.'),
              L('Nawel',a.story[0],a.story[1],a.story[2]),
              ...(F.kw_lost>=3?[N('Los tres animales están en el corral. Donde estaba el humo más espeso, junto al pewen grande, se ve un hoyo en la tierra del que sale humo, como de una chimenea.','The three animals are in the pen. Where the smoke was thickest, by the great pewen, there is a hole in the earth breathing smoke, like a chimney.')]:[])])}))}))}}
const KYK12={q:L('Konew','Kütral ñi püñeñ, wenu püle amukey; nüngelay, ka pengekey. Chem am ta tatey?','Hijo del fuego, se va hacia arriba; no se puede agarrar, pero se ve. ¿Qué será?','Child of the fire, it goes upward; it cannot be caught, but it can be seen. What could it be?'),
  opts:[{m:'fitruñ',es:'humo',en:'smoke',ok:1},{m:'kürüf',es:'viento',en:'wind'},{m:'ko',es:'agua',en:'water'},{m:'tromü',es:'nube',en:'cloud'}]};
STONES.nge={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chem ngey ta tami dungu?»','Una piedra tallada pregunta: «¿Qué es tu palabra?»','A carved stone asks: "What is your word?"'),
    N('-nge- da vuelta el verbo: pen «vi», pengen «fui visto». Con -pe, «que sea...»: pengepe, «que se vea». Y -we-la-: ya no. Ñamwelay, «ya no está perdido».','-nge- turns the verb round: pen "I saw", pengen "I was seen". With -pe, "let it be ...": pengepe, "let it be seen". And -we-la-: no longer. Ñamwelay, "it is lost no more".')],
  qs:[{q:N('Del canto de Liwen: «¡que se oiga!»','Of Liwen\'s song: "let it be heard!"'),o:['allküngepe','allküpe','allküngey'],a:'allküngepe'},
      {q:N('De Nawel: «ya no tiene miedo»','Of Nawel: "he is no longer afraid"'),o:['llükawelay','llükalay','llükay'],a:'llükawelay'},
      {q:N('Del humo: «¡que se vea lo que esconde!»','Of the smoke: "let what it hides be seen!"'),o:['pengepe','pepe','pengelay'],a:'pengepe'}]};
kyMap('kw_pewen',Object.assign({},KYWL,{name:'Veranada',g:{es:'La veranada bajo los pewen',en:'The summer pasture under the pewen'},bg:'mount',pal:'nagche',trees:'pewen',
  edges:{left:{to:'kw_pampa',x:32,y:7}},doors:{'19,5':{to:'kw_ruka2',x:6,y:7}},
  stairs:{to:'kw2',x:1,y:5,req:'kw_lost3',reqMsg:[N('Un hoyo en la tierra, entre las raíces de un pewen, del que sale un humo gris. Primero, los animales perdidos.','A hole in the earth among the roots of a pewen, breathing grey smoke. First, the lost animals.')]},
  chests:{'32,13':'piwke'},
  signs:{'30,3':kwSmoke(0),'4,12':kwSmoke(1),'24,12':kwSmoke(2)},
  sbt:{t:['25,9','25,10','25,12','26,12','24,8'],boss:'faliwen',flag:'ky_sb6',req:'ky_fitrun'},
  ents:[...KW_AN.map((a,i)=>({id:'kw_anim'+i,kind:'animal',look:a.look,x:20+i*2,y:9,still:1,req:'kw_an'+(i+1),talk:()=>say([N(a.es[0].toUpperCase()+a.es.slice(1)+', de vuelta, comiendo tranquilo.',a.en[0].toUpperCase()+a.en.slice(1)+', back again, grazing quietly.')])})),
    {kind:'enemy',x:9,y:3,party:['chonchon','trawko']},{kind:'enemy',x:27,y:6,party:['kowek','tromu','trawko']},{kind:'enemy',x:12,y:12,party:['chonchon','chonchon']}]}));
kyMap('kw_ruka2',Object.assign({},MAPS.l_trawun,{region:'walung',era:'past',name:'Kamañ ñi ruka',g:{es:'La ruka del pastor',en:'The shepherd\'s hut'},chests:{},edges:{down:{to:'kw_pewen',x:19,y:6}},
  ents:[{id:'kw_shepherd',kind:'npc',look:'elder2',x:6,y:3,dir:'down',fixed:1,talk:()=>kwShepTalk(),bub:['Kulliñ...','Fitruñ!']}]}));
function kwShepTalk(){const F=S.flags;
  if(F.ky_walung2_done)return say([L('Kamañ','Kom kulliñ mülekay.','Todos los animales están.','All the animals are here.'),N('«Y el humo se fue con el viento de la tarde, como debe ser.»','"And the smoke has gone with the evening wind, as it should."')]);
  if(F.kw_shep)return say([L('Kamañ','Küla kulliñ ñamüy.','Se perdieron tres animales.','Three animals are lost.'),N('«Una oveja, un caballo, una vaca. Busquen donde el humo está quieto.» ('+(F.kw_lost||0)+'/3)','"A sheep, a horse, a cow. Look where the smoke lies still." ('+(F.kw_lost||0)+'/3)')]);
  F.kw_shep=1;persist();
  say([L('Kamañ','Mari mari. Nawel? Eymi am, Nawel?','Buenas. ¿Nawel? ¿Eres tú, Nawel?','Hello. Nawel? Is that you, Nawel?'),
    N('El pastor es un viejo flaco que mira a Nawel como si viera a otro.','The shepherd is a thin old man who looks at Nawel as if he were seeing someone else.'),
    L('Kamañ','Tami chaw reke ngeimi.','Eres igual a tu padre.','You are just like your father.'),
    N('«Este verano bajó un humo del cerro que no se va. Se metió entre los animales y tres se perdieron. Igual que aquella vez.» Nawel no dice nada.','"This summer a smoke came down the hill and will not leave. It got in among the animals and three went missing. Just like that other time." Nawel says nothing.')])}
kyMap('kw2',KYDN({name:'Fitruñ ñi lolo',g:{es:'La chimenea de tierra',en:'The earth chimney'},pal:'pewcave',
  edges:{left:{to:'kw_pewen',x:15,y:7}},stairs:{to:'kw2_den',x:8,y:9},chests:{'20,1':'lawen1','2,2':'murke2'},stones:{'14,5':'nge'},konew:{},
  ents:[{kind:'enemy',x:5,y:3,party:['tromu','chonchon']},{kind:'enemy',x:14,y:2,party:['tromu','tromu','trawko']},{kind:'enemy',x:12,y:8,party:['chonchon','kowek']}]}));
kyMap('kw2_den',KYDN({name:'Fitruñ ñi ruka',g:{es:'Donde nace el humo',en:'Where the smoke is born'},pal:'pewcave',stairs:{to:'kw2',x:19,y:9},
  ents:[{id:'fitrun',kind:'enemy',x:8,y:4,party:['fitrun'],fixed:1,boss:1,flag:'ky_fitrun',
    pre:[N('Abajo no se ve el techo ni el suelo: solo humo, gris y lento, que respira. Desde adentro, una voz que imita otra voz.','Below there is neither roof nor floor: only smoke, grey and slow, breathing. From inside, a voice that imitates another voice.'),
      L('Fitruñ','Nawel... Nawel... Küpange, faw müley tami chaw.','Nawel... Nawel... Ven, aquí está tu padre.','Nawel... Nawel... Come, your father is here.'),
      L('Nawel','Koylay. Kewayaiñ!','Mintió. ¡Peleemos todos!','It lied. Let\'s all fight!')],post:()=>kyFitrunWon()}]}));
function kyFitrunWon(){const F=S.flags;F.ky_fitrun=1;persist();
  say([N('El humo se deshace en hilos y sube por la chimenea de tierra, hacia el cielo, como el humo de cualquier fogón.','The smoke unravels into threads and rises up the earth chimney, toward the sky, like the smoke of any hearth.'),
    L('Nawel','Tañi chaw ñamfuy. Iñche ñamlan.','Mi padre se perdió. Yo no me perdí.','My father got lost. I did not get lost.')],()=>{F.ky_walung2_done=1;persist();loadMap('kw_pewen',16,8);
    setTimeout(()=>say([N('Arriba, el pastor cuenta los animales dos veces, por si acaso. Les da cien ngülliw y dos lawen.','Above, the shepherd counts the animals twice, just in case. He gives you a hundred ngülliw and two lawen.'),
      L('Kamañ','Tami chaw ayüafuy tami pengen.','A tu padre le habría gustado verte.','Your father would have liked to see you.')],()=>{S.gold+=100;S.items.lawen=(S.items.lawen||0)+2;persist()}),600)})}
{const _w=kyFitrunWon;kyFitrunWon=function(){const self=this,a=arguments;kyGiveInst('küllküll',()=>_w.apply(self,a),{out:'ilu_fitrun_out',end:'ilu_fitrun_end',boss:'fitrun'})}}
/* the riddle door of the veranada sits on the dry plain's way up: no konew on this map, so the smoke riddle is at the hollow's first floor */
MAPS.kw2.signs=Object.assign({},MAPS.kw2.signs,{'3,8':()=>say([N('Una piedra con un hueco: «Kütral ñi püñeñ...»','A stone with a hollow: "Child of the fire..."')],()=>kyAsk3({m:KYK12.q.m,es:KYK12.q.es,en:KYK12.q.en},KYK12.opts.map(o=>[o.m,o.es,o.en]),'fitruñ',{_:['No: es hijo del fuego y sube.','No: it is the fire\'s child and it rises.']},()=>{if(!S.flags.kw_rid){S.flags.kw_rid=1;S.gold+=40;persist()}say([praise(),N('Del hueco cae un saquito con cuarenta ngülliw.','Out of the hollow falls a little bag with forty ngülliw.')])}))});

/* ============================================================ RIMÜ I · the long evenings ============================================================ */
const KR_EPEW=[
  {who:'Papay Ayelwe',look:'kuku',fem:1,line:['Kiñe ngürü kiñe pangi ñi ruka mew amurkey...','Dicen que un zorro fue a la casa de un puma...','They say a fox went to a puma\'s house...'],end:['Pangi umawkülerkey; ngürü kom iyerkey ñi iyael.','Dicen que el puma estaba durmiendo, y el zorro se comió toda su comida.','They say the puma was sleeping, and the fox ate all his food.'],
   v:'amu',ok:'amurkey',opts:[['amurkey','fue (dicen)','went (they say)'],['amuy','fue (lo vi)','went (I saw it)'],['amukey','suele ir','usually goes']]},
  {who:'Chachay Kurüwal',look:'elder',line:['Kiñe chiñura kiñe lafken mew ülkanturkey...','Dicen que una muchacha cantaba junto al mar...','They say a girl sang by the sea...'],end:['Lafken ñi pu challwa allküfiyerkey; kom tripapayerkey.','Dicen que los peces del mar la oían, y salían todos a escuchar.','They say the fish of the sea heard her, and all came out to listen.'],
   v:'ülkantu',ok:'ülkanturkey',opts:[['ülkanturkey','cantaba (dicen)','sang (they say)'],['ülkantuy','cantó (lo vi)','sang (I saw it)'],['ülkantuaimi','cantarás','you will sing']]},
  {who:'Ñuke Millaneri',look:'gatherer',fem:1,line:['Kiñe choyke küyen mew trekarkey...','Dicen que un ñandú caminó hasta la luna...','They say a rhea walked to the moon...'],end:['Küyen ñi lig mew wiñotuyerkey, ka ñi kalül ligkülerkey.','Dicen que volvió con la luz de la luna, y que por eso sus plumas son claras.','They say it came back with the light of the moon, and that is why its feathers are pale.'],
   v:'treka',ok:'trekarkey',opts:[['trekarkey','caminó (dicen)','walked (they say)'],['trekay','caminó (lo vi)','walked (I saw it)'],['trekalay','no caminó','did not walk']]},
  {who:'Papay Amuyen',look:'weaver',fem:1,line:['Kiñe weñefe kiñe pewen mew pürarkey... pürarkey...','Dicen que un ladrón subió a un pewen... subió...','They say a thief climbed a pewen... climbed...'],end:['Pewen ñi ngülliw mew ñamürkey, ka fewla pewen ñi rayen ngey.','Dicen que se perdió entre los piñones, y que ahora es una flor del pewen.','They say he got lost among the piñones, and now he is a pewen flower.'],
   v:'püra',ok:'pürarkey',opts:[['pürarkey','subió (dicen)','climbed (they say)'],['püray','subió (lo vi)','climbed (I saw it)'],['pürapan','subí para acá','I climbed up here']],cut:1}];
function krTeller(i){return()=>{const F=S.flags,E=KR_EPEW[i],k='kr_ep'+(i+1);
  if(F[k]){const back=F.ky_llalin||!E.cut;return say([L(E.who,back?E.end[0]:'...',back?E.end[1]:'(el final del epew no está)',back?E.end[2]:'(the end of the epew is missing)'),N(back?'«Así termina. Ahora ustedes lo saben contar.»':'«Cada noche llego hasta ahí, y la palabra se me va. Como si alguien tirara de un hilo.»',back?'"That is how it ends. Now you know how to tell it."':'"Every night I get that far, and the word goes from me. As if someone were pulling a thread."')])}
  if(!F.ky_rimu)return say([L(E.who,'Mari mari.','Buenas.','Hello.')]);
  say([L(E.who,E.line[0],E.line[1],E.line[2]),
    ...(E.cut?[N('La papay se queda callada, con la boca abierta. Se toca los labios: el final no está. En el techo de la ruka, algo se mueve entre las vigas.','The papay falls silent, mouth open. She touches her lips: the ending is not there. In the roof of the ruka, something moves among the beams.')]:[L(E.who,E.end[0],E.end[1],E.end[2])]),
    N('Después, Nawel quiere que se lo cuentes otra vez a él. No lo viste: lo oíste. Para eso está -rke-: «dicen que».','Afterwards, Nawel wants you to tell it to him again. You did not see it: you heard it. That is what -rke- is for: "they say".')],
    ()=>kyAsk3({m:E.v+'___',es:'Cuéntaselo a Nawel: «dicen que...»',en:'Tell it to Nawel: "they say that..."'},E.opts,E.ok,
      {_:['Eso dice que tú lo viste, o algo que no pasó. Lo oíste en un epew: -rke-.','That says you saw it, or something that did not happen. You heard it in an epew: -rke-.']},
      ()=>{F[k]=1;F.kr_told=(F.kr_told||0)+1;persist();say([praise(),N('Nawel escucha y asiente. ('+F.kr_told+'/4)','Nawel listens and nods. ('+F.kr_told+'/4)'),
        ...(E.cut?[L('Liwen','Kiñe llalliñ nentuy ñi dungu. Pengengey ñi ruka: lof ñi ngulu püle, kiñe lolo mew.','Una araña sacó su palabra. Su casa se ve: al suroeste del lof, en un hoyo.','A spider took her word out. Its home can be seen: southwest of the lof, in a hole.')]:[])])}))}}
const KYK13={q:L('Konew','Rimü mew aliwen mew lüykey; karü ngekelay, chod ngey. Chem am ta tatey?','En otoño cae del árbol; no es verde, es amarilla. ¿Qué será?','In autumn it falls from the tree; it is not green, it is yellow. What could it be?'),opts:[{m:'tapül',es:'hoja',en:'leaf',ok:1},{m:'mamüll',es:'palo',en:'stick'},{m:'kura',es:'piedra',en:'stone'},{m:'pire',es:'nieve',en:'snow'}]};
STONES.me={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chew püle?»','Una piedra tallada pregunta: «¿Hacia dónde?»','A carved stone asks: "Which way?"'),
    N('-me- es «ir a hacer allá»; -pa-, «venir a hacer acá». Kintumeaiñ: vamos todos a mirar allá. Tripapange: sal para acá. Y -chi es «que yo...»: adkintuchi, «que yo mire con cuidado».','-me- is "go and do it there"; -pa-, "come and do it here". Kintumeaiñ: let\'s all go and look there. Tripapange: come out here. And -chi is "let me...": adkintuchi, "let me look closely".')],
  qs:[{q:N('A la araña escondida: «¡sal para acá!»','To the hidden spider: "come out here!"'),o:['tripapange','tripange','tripamenge'],a:'tripapange'},
      {q:N('A los tres: «¡vamos todos a cantar allá!»','To the three of you: "let\'s all go and sing there!"'),o:['ülkantumeaiñ','ülkantupayaiñ','ülkantuaiñ'],a:'ülkantumeaiñ'},
      {q:N('Para ti: «que yo mire con cuidado»','For yourself: "let me look closely"'),o:['adkintuchi','adkintunge','adkintuaiñ'],a:'adkintuchi'}]};
function krHole(){const F=S.flags;
  if(F.kr_hole)return say([N('El hilo de la araña, roto. Lleva al hoyo del suroeste.','The spider\'s thread, broken. It leads to the hole in the southwest.')]);
  if(!F.kr_ep4)return say([N('Un hilo de tela de araña, largo, que brilla con la luz del fuego. Va desde una ruka hasta el suroeste.','A long thread of spider web, shining in the firelight. It runs from one ruka to the southwest.')]);
  say([N('El hilo de la araña va a un hoyo, allá al suroeste. Hay que ir allá a mirar, los tres. -me- es «ir a hacer allá».','The spider\'s thread runs to a hole, over there in the southwest. The three of you must go there and look. -me- is "go and do it there".')],
    ()=>kyAsk3({m:'___!',es:'«¡Vamos todos a mirar allá!»',en:'"Let\'s all go and look there!"'},[['kintumeaiñ','vamos todos a mirar allá','let\'s all go and look there'],['kintupayaiñ','vengamos todos a mirar acá','let\'s all come and look here'],['kintuaiñ','miremos todos','let\'s all look']],'kintumeaiñ',
      {kintupayaiñ:['-pa- es venir para acá. El hoyo está allá: -me-.','-pa- is coming here. The hole is over there: -me-.'],kintuaiñ:['Bien para «miremos todos», pero hay que ir allá: -me-.','Good for "let\'s all look", but you must go over there: -me-.']},
      ()=>{F.kr_hole=1;persist();sfx('lvl');say([L(S.name,'Kintumeaiñ!','¡Vamos todos a mirar allá!','Let\'s all go and look there!'),N('Siguen el hilo hasta el hoyo y rompen la tela con un palo. Abajo hay un pasillo hecho de hilos.','You follow the thread to the hole and break the web with a stick. Below there is a passage made of threads.')],()=>loadMap('kr1',1,5))}))}
kyMap('kr_lof',Object.assign({},KYRM,{name:'Rimü lof',g:{es:'El lof de las tardes largas',en:'The lof of the long evenings'},
  edges:{right:{to:'k_lelfun',x:30,y:6},up:{to:'kr_kuru',x:1,y:7,req:'ky_rimu1_done',reqMsg:[N('Al norte, sobre los cerros, el cielo está negro de tormenta. Todavía no.','To the north, over the hills, the sky is black with storm. Not yet.')]}},
  doors:{'4,3':{to:'kr_ruka1',x:6,y:7},'13,3':{to:'kr_ruka2',x:6,y:7},'22,3':{to:'kr_ruka3',x:6,y:7},'29,11':{to:'kr_ruka4',x:6,y:7}},
  stairs:{to:'kr1',x:1,y:5,req:'kr_hole',reqMsg:[N('Un hoyo redondo en la tierra, tapado con una tela fina y brillante. Del fondo sube un murmullo de cuentos a medias. Un hilo largo sale de él, hacia el lof.','A round hole in the ground, covered with a fine, shining web. From the bottom rises a murmur of half-told stories. A long thread runs out of it, toward the lof.')]},
  signs:{'8,11':()=>krHole(),
    '31,4':()=>say([N(S.flags.kr_told>=4?'Una pluma gris, enorme, clavada en la tierra. De noche, algo grande mira el lof desde los koyam.':'Una pluma gris clavada en la tierra.',S.flags.kr_told>=4?'A huge grey feather, stuck in the earth. At night, something big watches the lof from the koyam.':'A grey feather stuck in the earth.')])},
  sbt:{t:['23,13','24,13','25,13','26,13'],boss:'fkilkil',flag:'ky_sb7',req:'ky_rimu1_done'},
  ents:[{id:'kr_nawel',kind:'npc',look:'kona',x:16,y:9,dir:'up',fixed:1,talk:()=>say([L('Nawel','Epew ayükefiñ. Kuyfi tañi chaw epewkefuy.','Me gustan los epew. Antes, mi padre contaba epew.','I like the epew. My father used to tell epew.')]),bub:['Epew!']},
    {id:'kr_kids',kind:'npc',look:'child',x:12,y:8,path:[[10,8],[14,8]],pause:90,talk:()=>say([L('Pichi wentru','Epew pünaley ñi rüpü mew!','¡Los epew se quedan pegados en el camino!','The epew get stuck on the way!'),N('«Mi abuela dice que una araña se los come.»','"My grandmother says a spider eats them."')]),bub:['Epew?']},
    {kind:'enemy',x:26,y:8,party:['kilkil','dewu']},{kind:'enemy',x:6,y:5,party:['laftrache','kolokolo']},{kind:'enemy',x:30,y:13,party:['kilkil','kilkil','dewu']}]}));
['kr_ruka1','kr_ruka2','kr_ruka3','kr_ruka4'].forEach((id,i)=>{const E=KR_EPEW[i],dx=[4,13,22,29][i],dy=[4,4,4,12][i];
  kyMap(id,Object.assign({},MAPS[i%2?'l_trawun':'l_ruka1'],{region:'rimu',era:'past',name:E.who+' ñi ruka',g:{es:'La ruka de '+E.who,en:E.who+'\'s ruka'},chests:i%2?{}:{'11,2':i?'piwke':'lawen1'},edges:{down:{to:'kr_lof',x:dx,y:dy}},
    ents:[{id:'kr_tell'+i,kind:'npc',look:E.look,fem:E.fem||0,x:6,y:4,dir:'down',fixed:1,seated:1,talk:krTeller(i),bub:['Epew...','Kuyfi...']}]}))});
kyMap('kr1',KYDN({name:'Llalliñ ñi rüpü',g:{es:'El pasillo de hilos',en:'The passage of threads'},pal:'nagcave',
  edges:{left:{to:'kr_lof',x:3,y:13}},stairs:{to:'kr_den',x:8,y:9},chests:{'20,1':'lawen1','2,2':'murke2'},stones:{'14,5':'me'},signs:{'3,8':()=>say([N('Una piedra con una hoja tallada.','A stone with a leaf carved into it.')],()=>kyAsk3({m:KYK13.q.m,es:KYK13.q.es,en:KYK13.q.en},KYK13.opts.map(o=>[o.m,o.es,o.en]),'tapül',{_:['No: cae del árbol en otoño, y es amarilla.','No: it falls from the tree in autumn, and it is yellow.']},()=>{if(!S.flags.kr_rid){S.flags.kr_rid=1;S.gold+=40;persist()}say([praise(),N('Debajo de la piedra hay cuarenta ngülliw envueltos en una hoja seca.','Under the stone there are forty ngülliw wrapped in a dry leaf.')])}))},
  ents:[{kind:'enemy',x:5,y:3,party:['kilkil','laftrache']},{kind:'enemy',x:14,y:2,party:['kolokolo','kilkil','dewu']},{kind:'enemy',x:12,y:8,party:['laftrache','laftrache']}]}));
kyMap('kr_den',KYDN({name:'Fütra llalliñ ñi ruka',g:{es:'Donde se tejen los finales',en:'Where the endings are woven'},pal:'nagcave',stairs:{to:'kr1',x:19,y:9},
  ents:[{id:'fllallin',kind:'enemy',x:8,y:4,party:['fllallin'],fixed:1,boss:1,flag:'ky_llalin',
    pre:[N('Una tela enorme cruza la cueva de lado a lado. En cada nudo hay una palabra atrapada, temblando: los finales de los epew. Arriba, en lo oscuro, ocho ojos.','An enormous web crosses the cave from side to side. In every knot a word is caught, trembling: the endings of the epew. Above, in the dark, eight eyes.'),
      L('Fütra llalliñ','Tripalayan.','No voy a salir.','I will not come out.'),
      L('Nawel','Pengenge!','¡Déjate ver!','Let yourself be seen!')],post:()=>kyLlalinWon()}]}));
function kyLlalinWon(){const F=S.flags;F.ky_llalin=1;persist();
  say([N('La tela se afloja. Uno por uno, los finales se sueltan de los nudos y salen volando por el hoyo, hacia las rukas.','The web goes slack. One by one, the endings slip from the knots and fly out through the hole, toward the rukas.'),
    L('Liwen','Feymew fewla pepi afkeafi pu che fillke epew.','Así que ahora la gente podrá terminar todos los epew.','So now people will be able to finish every epew.')],()=>{F.ky_rimu1_done=1;persist();loadMap('kr_lof',16,9);
    setTimeout(()=>say([N('Esa noche la papay Amuyen termina su epew por primera vez en todo el otoño, y los niños aplauden. Les dan cien ngülliw y un lawen.','That night papay Amuyen finishes her epew for the first time all autumn, and the children clap. They give you a hundred ngülliw and a lawen.'),
      N('Al norte, sobre los cerros, el cielo sigue negro. Algo allá imita el trueno, con una voz que no es de trueno.','To the north, over the hills, the sky is still black. Something up there imitates the thunder, in a voice that is not thunder.')],()=>{S.gold+=100;S.items.lawen=(S.items.lawen||0)+1;persist()}),600)})}
{const _w=kyLlalinWon;kyLlalinWon=function(){const self=this,a=arguments;kyGiveInst('wada',()=>_w.apply(self,a),{out:'ilu_llallin_out',end:'ilu_llallin_end',boss:'fllallin'})}}

/* ============================================================ RIMÜ II · the storm front ============================================================ */
const KR_ECHO=[{c:'Ngoymaimi tami kuku.',ce:['Olvidaste a tu kuku.','You forgot your kuku.'],ok:'Ngoymalan.',opts:[['Ngoymalan.','no olvidé','I did not forget'],['Ngoymalaimi.','no olvidaste','you did not forget'],['Ngoymalay.','no olvidó','she did not forget']],who:['tú: -n','you: -n']},
  {c:'Liwen ngoymay tami üy.',ce:['Liwen olvidó tu nombre.','Liwen forgot your name.'],ok:'Ngoymalay.',opts:[['Ngoymalay.','no olvidó','she did not forget'],['Ngoymalan.','no olvidé','I did not forget'],['Ngoymalaiñ.','no olvidamos','we did not forget']],who:['ella: -y','her: -y']},
  {c:'Kom ngoymaiñ.',ce:['Todos olvidamos.','We all forgot.'],ok:'Ngoymalaiñ.',opts:[['Ngoymalaiñ.','no olvidamos (todos)','we (all) did not forget'],['Ngoymalayu.','no olvidamos (los dos)','we two did not forget'],['Ngoymalan.','no olvidé','I did not forget']],who:['todos nosotros: -aiñ','all of us: -aiñ']}];
function krEcho(i){return()=>{const F=S.flags,E=KR_ECHO[i],k='kr_echo'+(i+1);
  if(F[k])return say([N('Una piedra que ya no repite nada. Solo el viento.','A stone that repeats nothing any more. Only the wind.')]);
  say([N('Una piedra alta, partida. Cuando te acercas, el viento se tuerce en ella y vuelve hecho voz.','A tall, split stone. When you come near, the wind twists through it and comes back as a voice.'),
    L('Kura','«'+E.c+'»','«'+E.ce[0]+'»','"'+E.ce[1]+'"'),N('El eco dice lo contrario de lo que es. Niégalo, con la persona justa ('+E.who[0]+').','The echo says the opposite of what is. Deny it, in the right person ('+E.who[1]+').')],
    ()=>kyAsk3({m:E.c,es:'Contesta: no es así.',en:'Answer: it is not so.'},E.opts,E.ok,{_:['La negación está bien, pero la persona no. El eco habla de '+E.who[0].split(':')[0]+'.','The negative is right, but the person is not. The echo is talking about '+E.who[1].split(':')[0]+'.']},
      ()=>{F[k]=1;F.kr_echo=(F.kr_echo||0)+1;if(F.kr_echo>=3)F.kr_echo3=1;persist();say([L(S.name,E.ok,'',''),praise(),N('La piedra se calla. ('+F.kr_echo+'/3)'+(F.kr_echo>=3?' Arriba, en lo alto del cerro, el trueno se queda sin voz, y se abre una grieta en la roca.':''),'The stone goes quiet. ('+F.kr_echo+'/3)'+(F.kr_echo>=3?' Up at the top of the hill, the thunder loses its voice, and a crack opens in the rock.':''))])}))}}
const KYK14={q:L('Konew','Wenu mew wirarükey; kiñe rume pengekelay, welu kom che allkükefi. Chem am ta tatey?','Grita en el cielo; nunca se ve, pero todos lo oyen. ¿Qué será?','It shouts in the sky; it is never seen, but everyone hears it. What could it be?'),
  opts:[{m:'tralkan',es:'trueno',en:'thunder',ok:1},{m:'llüfkeñ',es:'relámpago',en:'lightning'},{m:'kürüf',es:'viento',en:'wind'},{m:'mawün',es:'lluvia',en:'rain'}]};
STONES.rke={intro:[L('Kura','Kiñe wirintungechi kura pi: «Chem dungu allküfimi?»','Una piedra tallada pregunta: «¿Qué palabra oíste?»','A carved stone asks: "What word did you hear?"'),
    N('-rke- es lo que te contaron: küparkey, «dicen que vino». -la- es «no», en cualquier persona: küpalan, «no vine»; küpalaimi, «no viniste»; küpalaiñ, «no vinimos».','-rke- is what you were told: küparkey, "they say it came". -la- is "not", in any person: küpalan, "I did not come"; küpalaimi, "you did not come"; küpalaiñ, "we did not come".')],
  qs:[{q:N('Lo que te contaron: «dicen que vino la tormenta»','What you were told: "they say the storm came"'),o:['küparkey','küpay','küpalay'],a:'küparkey'},
      {q:N('A Liwen: «tú no viniste sola»','To Liwen: "you did not come alone"'),o:['küpalaimi','küpalan','küpalay'],a:'küpalaimi'},
      {q:N('Los tres: «no vamos a olvidar»','The three of you: "we will not forget"'),o:['ngoymalayaiñ','ngoymalayan','ngoymaaiñ'],a:'ngoymalayaiñ'}]};
kyMap('kr_kuru',Object.assign({},KYRM,{name:'Kurü mawida',g:{es:'Los cerros de la tormenta',en:'The storm hills'},bg:'mount',pal:'ash',wxk:'rimu2',
  edges:{left:{to:'kr_lof',x:16,y:1}},stairs:{to:'kr2',x:1,y:5,req:'kr_echo3',reqMsg:[N('Una grieta en la roca, cerrada por un viento que habla. Primero, hay que callar los ecos.','A crack in the rock, shut by a wind that speaks. First the echoes must be silenced.')]},
  chests:{'2,12':'piwke','30,6':'lawen1'},konew:{'28,7':KYK14},
  signs:{'8,4':krEcho(0),'28,12':krEcho(1),'12,12':krEcho(2)},
  sbt:{t:['20,11','21,11','22,11','20,12','21,12'],boss:'ktrapial',flag:'ky_sb8',req:'ky_awkin'},
  ents:[{kind:'enemy',x:24,y:3,party:['trangli','kuruf']},{kind:'enemy',x:6,y:9,party:['laftrache','kilkil','kuruf']},{kind:'enemy',x:30,y:10,party:['kuruf','kuruf','trangli']}]}));
kyMap('kr2',KYDN({name:'Awkiñ ñi rüpü',g:{es:'El pasillo del eco',en:'The passage of the echo'},pal:'ngoycave',
  edges:{left:{to:'kr_kuru',x:30,y:4}},stairs:{to:'kr2_den',x:8,y:9},chests:{'20,1':'lawen1','2,2':'murke2'},stones:{'14,5':'rke'},
  ents:[{kind:'enemy',x:5,y:3,party:['trangli','kilkil']},{kind:'enemy',x:14,y:2,party:['kuruf','trangli','laftrache']},{kind:'enemy',x:12,y:8,party:['kilkil','kolokolo']}]}));
kyMap('kr2_den',KYDN({name:'Weda Awkiñ ñi ruka',g:{es:'Donde vuelve la voz',en:'Where the voice comes back'},pal:'ngoycave',stairs:{to:'kr2',x:19,y:9},
  ents:[{id:'awkin',kind:'enemy',x:8,y:4,party:['awkin'],fixed:1,boss:1,flag:'ky_awkin',
    pre:[N('La cueva no tiene eco. Hablas, y tu voz no vuelve. Después vuelve, desde el fondo, con otra cara: la tuya, pero gris, como hecha de niebla.','The cave has no echo. You speak, and your voice does not come back. Then it does come back, from the far end, with another face: yours, but grey, as if made of fog.'),
      L('Weda Awkiñ','Wiñotulayaimi.','No vas a volver.','You will not go back.'),
      N('Liwen te toma del brazo. Tiembla. «Ese no es un servidor. Esa es su cara. La cara del olvido.»','Liwen takes your arm. She is trembling. "That is not a servant. That is its face. The face of the forgetting."'),
      L('Nawel','Kewayaiñ!','¡Peleemos todos!','Let\'s all fight!')],post:()=>kyAwkinWon()}]}));
function kyAwkinWon(){const F=S.flags;F.ky_awkin=1;persist();
  say([N('La cara gris se rompe en mil voces chiquitas que se apagan una por una. Al final queda solo una, la última, que no es tuya:','The grey face breaks into a thousand small voices that go out one by one. At the end there is only one left, the last, and it is not yours:'),
    L('???','Fewla kom ül... Kuyfi kuyfi mew pewaiñ.','Ahora todo el canto... Nos veremos en lo muy antiguo.','Now the whole song... We will meet in the very old time.'),
    N('Y se calla.','And it falls silent.')],()=>{F.ky_rimu2_done=1;persist();loadMap('kr_kuru',29,4);
    setTimeout(()=>say([N('La tormenta se abre. Por un momento, en el hueco entre las nubes, no se ve cielo: se ve otra cosa, muy lejos, que parece agua quieta, o niebla, o tiempo.','The storm tears open. For a moment, in the gap between the clouds, there is no sky: there is something else, far away, that looks like still water, or fog, or time.'),
      L('Liwen','Pura instrumento... Kom ül ngey.','Ocho instrumentos... Es todo el canto.','Eight instruments... It is the whole song.'),
      L('Nawel','Kom ülkantuaiñ.','Todos vamos a cantar.','We will all sing.'),
      N('Con los ocho, el canto está entero. Nawel se queda mirando el cielo roto, callado.','With the eight, the song is whole. Nawel stands looking at the torn sky, silent.')]),600)})}
{const _w=kyAwkinWon;kyAwkinWon=function(){const self=this,a=arguments;kyGiveInst('ñolkiñ',()=>_w.apply(self,a),{out:'ilu_wedaawkin_out',end:'ilu_wedaawkin_end',boss:'awkin'})}}

/* ============================================================ quests, guide, warps, secrets, master ============================================================ */
WARPS.walung=[{m:'Kachilla mapu',es:'Los trigales',en:'The wheat fields',to:['kw_kellu',16,2]},{m:'Lüpümngechi lelfün',es:'El llano quemado',en:'The burnt plain',to:['kw_pampa',2,7]},{m:'Veranada',es:'La veranada',en:'The summer pasture',to:['kw_pewen',2,7]}];
WARPS.rimu=[{m:'Rimü lof',es:'El lof de las tardes largas',en:'The lof of the long evenings',to:['kr_lof',16,8]},{m:'Kurü mawida',es:'Los cerros de la tormenta',en:'The storm hills',to:['kr_kuru',2,7]}];
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);if(!F.ky_pewun2_done)return ls;
  const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(!F.ky_walung)Q('Walüng',0,'La papay sabia, junto al kütral, siente que cambia la estación.','The wise papay, by the kütral, feels the season change.');
  else if(!F.ky_walung1_done){
    if(!F.ky_nawel)Q('Walüng',0,'Al sur de la llanura, en los trigales, la familia de Nawel cuida la cosecha.','South of the plain, in the wheat fields, Nawel\'s family watches the harvest.');
    else if((F.kw_fires||0)<3)Q('Kintuaiñ · '+(F.kw_fires||0)+'/3',0,'Tres círculos de trigo quemado: búsquenlos los tres.','Three circles of burnt wheat: look for them, the three of you.');
    else Q('Lüpümfe',0,'El camino de ceniza lleva a un hoyo caliente en el llano seco, al este.','The road of ash leads to a hot hole in the dry plain, to the east.')}
  else if(!F.ky_walung2_done){
    if(!F.kw_shep)Q('Veranada',0,'Al este del llano, cerro arriba: el pastor de la veranada.','East of the plain, uphill: the shepherd of the summer pasture.');
    else if((F.kw_lost||0)<3)Q('Pengepe · '+(F.kw_lost||0)+'/3',0,'Tres animales perdidos en el humo quieto.','Three animals lost in the still smoke.');
    else Q('Fitruñ',0,'Un hoyo con humo entre las raíces del pewen.','A smoking hole among the pewen roots.')}
  else if(!F.ky_rimu)Q('Rimü',0,'La papay sabia, junto al kütral: otra vez cambia la estación.','The wise papay, by the kütral: the season is changing again.');
  else if(!F.ky_rimu1_done){
    if((F.kr_told||0)<4)Q('Epew · '+(F.kr_told||0)+'/4',0,'Cuatro rukas cuentan epew en el lof del sur. Escucha, y cuéntaselos a Nawel.','Four rukas tell epew in the southern lof. Listen, and retell them to Nawel.');
    else Q('Fütra llalliñ',0,'El hoyo de la araña, al suroeste del lof: hay que ir allá a mirar.','The spider\'s hole, southwest of the lof: you must go there and look.')}
  else if(!F.ky_rimu2_done){
    if((F.kr_echo||0)<3)Q('Awkiñ · '+(F.kr_echo||0)+'/3',0,'Al norte del lof, en los cerros de la tormenta, tres piedras repiten lo contrario.','North of the lof, in the storm hills, three stones repeat the opposite.');
    else Q('Weda Awkiñ',0,'La grieta en lo alto del cerro.','The crack at the top of the hill.')}
  else Q('Kom ül',0,'Ocho instrumentos: el canto entero. Lo que sigue se está construyendo.','Eight instruments: the whole song. What comes next is being built.');
  return ls}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_pewun2_done){
    if(!F.ky_walung)return{map:'k_lof',q:'Walüng',es:'La papay sabia, junto al kütral.',en:'The wise papay, by the kütral.'};
    if(!F.ky_walung1_done){if(!F.ky_nawel)return{map:'kw_kellu',q:'Walüng',es:'Nawel, en los trigales.',en:'Nawel, in the wheat fields.'};
      if((F.kw_fires||0)<3)return{map:'kw_kellu',q:'Kintuaiñ',es:'Los círculos quemados.',en:'The burnt circles.'};return{map:'kw_den',q:'Lüpümfe',es:'El hoyo caliente del llano seco.',en:'The hot hole in the dry plain.'}}
    if(!F.ky_walung2_done){if(!F.kw_shep)return{map:'kw_ruka2',q:'Veranada',es:'El pastor, en su ruka.',en:'The shepherd, in his hut.'};
      if((F.kw_lost||0)<3)return{map:'kw_pewen',q:'Pengepe',es:'El humo quieto.',en:'The still smoke.'};return{map:'kw2_den',q:'Fitruñ',es:'El hoyo con humo.',en:'The smoking hole.'}}
    if(!F.ky_rimu)return{map:'k_lof',q:'Rimü',es:'La papay sabia, junto al kütral.',en:'The wise papay, by the kütral.'};
    if(!F.ky_rimu1_done){if((F.kr_told||0)<4)return{map:'kr_lof',q:'Epew',es:'Las cuatro rukas del lof.',en:'The four rukas of the lof.'};return{map:'kr_den',q:'Fütra llalliñ',es:'El hoyo de la araña.',en:'The spider\'s hole.'}}
    if(!F.ky_rimu2_done){if((F.kr_echo||0)<3)return{map:'kr_kuru',q:'Awkiñ',es:'Las piedras del eco.',en:'The echo stones.'};return{map:'kr2_den',q:'Weda Awkiñ',es:'La grieta en lo alto.',en:'The crack at the top.'}}}
  return _gt.apply(this,arguments)}}
if(typeof KS_LIST!=='undefined'){
  KS_LIST['Walüng I']=[()=>S.flags.ky_sb5,()=>S.flags['t:kw_pampa:4,2'],()=>S.flags['t:kw_pampa:31,12'],()=>S.flags['t:kw_ruka:11,2'],()=>S.flags['t:kw1:2,2']];
  KS_LIST['Walüng II']=[()=>S.flags.ky_sb6,()=>S.flags['t:kw_pewen:32,13'],()=>S.flags.kw_rid,()=>S.flags['t:kw2:2,2']];
  KS_LIST['Rimü I']=[()=>S.flags.ky_sb7,()=>S.flags['t:kr_ruka1:11,2'],()=>S.flags['t:kr_ruka3:11,2'],()=>S.flags['t:kr1:2,2'],()=>S.flags.kr_rid];
  KS_LIST['Rimü II']=[()=>S.flags.ky_sb8,()=>S.flags['t:kr_kuru:2,12'],()=>S.flags['t:kr_kuru:30,6'],()=>S.flags['t:kr2:2,2']];
  const _qs=questLines;questLines=function(){const ls=_qs.apply(this,arguments);const F=S.flags;const l=ls.find(x=>/Secretos/.test(x.m||''));
    if(l)for(const [k,f] of [['Walüng I','ky_walung'],['Walüng II','ky_walung1_done'],['Rimü I','ky_rimu'],['Rimü II','ky_rimu1_done']])if(F[f]&&l.m.indexOf(' '+k+' ')<0){const [n,t]=ksCount(k);l.m+=' · '+k+' '+n+'/'+t}
    return ls}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kypewun2=s=>{for(const f of ['ky_traf','kf_salt','kf_wool','kf_open','ky_koyla','ky_pewun2_done','inst_kaskawilla'])s.flags[f]=1;s.flags.inst_n=Math.max(s.flags.inst_n||0,4)};
  MSET.kywal1=s=>{for(const f of ['ky_walung','ky_nawel'])s.flags[f]=1};
  MSET.kywal1d=s=>{for(const f of ['kw_f1','kw_f2','kw_f3','kw_burnt3','ky_lupum','ky_walung1_done','inst_trompe'])s.flags[f]=1;s.flags.kw_fires=3;s.flags.inst_n=Math.max(s.flags.inst_n||0,5)};
  MSET.kywal2d=s=>{for(const f of ['kw_shep','kw_an1','kw_an2','kw_an3','kw_lost3','ky_fitrun','ky_walung2_done','inst_küllküll'])s.flags[f]=1;s.flags.kw_lost=3;s.flags.inst_n=Math.max(s.flags.inst_n||0,6)};
  MSET.kyrim=s=>{s.flags.ky_rimu=1};
  MSET.kyrim1d=s=>{for(const f of ['kr_ep1','kr_ep2','kr_ep3','kr_ep4','kr_hole','ky_llalin','ky_rimu1_done','inst_wada'])s.flags[f]=1;s.flags.kr_told=4;s.flags.inst_n=Math.max(s.flags.inst_n||0,7)};
  MSET.kyecho=s=>{for(const f of ['kr_echo1','kr_echo2','kr_echo3'])s.flags[f]=1;s.flags.kr_echo=3};
  const i=MCHK.findIndex(c=>c.m==='Kuyfi · Pewün II · Koylatufe');const at=i>=0?i+1:MCHK.length;
  const b=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2'];
  MCHK.splice(at,0,
    {m:'Kuyfi · Walüng I · cosecha',es:'Tras el trafkintu: el verano; los trigales y Nawel',en:'After the trafkintu: summer; the wheat fields and Nawel',lvl:17,at:['kw_kellu',16,2],set:b.concat(['kywal1'])},
    {m:'Kuyfi · Walüng I · Lüpümfe',es:'Prueba: el Quemador, con Nawel',en:'Test: the Burner, with Nawel',lvl:18,at:['kw_den',8,9],set:b.concat(['kywal1']),fight:['lupumfe']},
    {m:'Kuyfi · Walüng II · veranada',es:'La veranada: el pastor y los animales perdidos',en:'The summer pasture: the shepherd and the lost animals',lvl:19,at:['kw_pewen',2,7],set:b.concat(['kywal1','kywal1d'])},
    {m:'Kuyfi · Walüng II · Fitruñ',es:'Prueba: el Humo',en:'Test: the Smoke',lvl:20,at:['kw2_den',8,9],set:b.concat(['kywal1','kywal1d']),fight:['fitrun']},
    {m:'Kuyfi · Rimü I · epew',es:'El otoño: las cuatro rukas del epew',en:'Autumn: the four epew rukas',lvl:21,at:['kr_lof',16,8],set:b.concat(['kywal1','kywal1d','kywal2d','kyrim'])},
    {m:'Kuyfi · Rimü I · Fütra llalliñ',es:'Prueba: la Araña',en:'Test: the Spider',lvl:22,at:['kr_den',8,9],set:b.concat(['kywal1','kywal1d','kywal2d','kyrim']),fight:['fllallin']},
    {m:'Kuyfi · Rimü II · tormenta',es:'Los cerros de la tormenta y los ecos',en:'The storm hills and the echoes',lvl:23,at:['kr_kuru',2,7],set:b.concat(['kywal1','kywal1d','kywal2d','kyrim','kyrim1d'])},
    {m:'Kuyfi · Rimü II · Weda Awkiñ',es:'Prueba: el mal eco, la primera cara',en:'Test: the bad echo, the first face',lvl:24,at:['kr2_den',8,9],set:b.concat(['kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho']),fight:['awkin']})},0);
/* the secret wekufü of the last five arcs: how each one wakes */
{const _sbw=sbossWake;const KY_SBW={
  fkuruf:[N('El aire sobre el acantilado da vueltas, cada vez más rápido, hasta que se vuelve algo con alas: el viento que estaba amarrado.','The air over the cliff turns, faster and faster, until it becomes something with wings: the wind that was tied up.'),L('Liwen','Fütra kürüf! Kewayayu!','¡El gran viento! ¡Pelearemos los dos!','The great wind! The two of us will fight!')],
  fllufken:[N('Un rayo cae sin lluvia, tan cerca que te zumban los dientes. No se apaga: se queda parado en el pasto, mirándote.','Lightning falls without rain, so close your teeth buzz. It does not go out: it stays standing in the grass, looking at you.'),L('Nawel','Fütra llüfkeñ! Kewayaiñ!','¡El gran relámpago! ¡Peleemos todos!','The great lightning! Let\'s all fight!')],
  faliwen:[N('El pewen más viejo de la veranada cruje, se arranca las raíces de la tierra y da un paso hacia ustedes.','The oldest pewen of the summer pasture creaks, pulls its roots from the earth and takes a step toward you.'),L('Liwen','Fütra aliwen! Llükalaiñ!','¡El gran árbol! ¡No tenemos miedo!','The great tree! We are not afraid!')],
  fkilkil:[N('Desde los koyam baja volando, sin hacer ruido, un kilkil del tamaño de una ruka. Sus ojos son dos lunas.','Down from the koyam flies, without a sound, a kilkil the size of a ruka. Its eyes are two moons.'),L('Nawel','Fütra kilkil! Kewayaiñ!','¡El gran búho! ¡Peleemos todos!','The great owl! Let\'s all fight!')],
  ktrapial:[N('Entre los relámpagos se ve una sombra que camina sobre el cerro: un trapial negro, enorme, hecho de tormenta.','Between the lightning flashes a shadow walks over the hill: a black puma, enormous, made of storm.'),L('Liwen','Kurü trapial! Kewayaiñ!','¡El puma negro! ¡Peleemos todos!','The black puma! Let\'s all fight!')]};
  sbossWake=function(sb){const pre=KY_SBW[sb.boss];if(!pre)return _sbw.apply(this,arguments);say(pre,()=>startBattle([sb.boss],{boss:1,sflag:sb.flag}))}}

/* ============================================================
   KUYFI MAPU · THE TIME EDDY (Dec 17): the repeating day of Ellkachi Mapu, and its first district (-ke-)
   (Dec 20 note: all five districts, both minibosses and the heart are built: this file and src/kuyheart.js)
   Design: docs/Kuyfi_Mapu_remolino_diseno.docx. Brandon's rulings: the lof is Ellkachi Mapu, the girl Antüray, the door is
   in the time stream, -afu- is in (for the heart, later), and the names of the creatures (see ET below).
   - The door: once all seven carved stones are read (kq_walls), after any trip through time a small eddy is offered;
     going in remembers where you were (ed_ret), and the eddy's mouth (the carved stone at the south of the lof) takes
     you back there.
   - The day: puliwen (morning), rangiantü (noon), konün antü (evening). Only the kütral moves it on («Amulepe ti antü»);
     after the evening comes the night and the same morning again (ed_loop counts the turns). Flags that start with
     edl_ last one loop; everything else stays. The player, Antüray and what was made habitual stay outside the loop.
   - The rule (Antüray): what you say in time becomes time. Here, -ke-: a habit you state about something happens every
     loop from the next one on, at the time of day you gave it.
   - The -ke- district (ed_kelf, the pasture): the shepherd's dog lies across the only gap in the fence and never sleeps,
     and beyond it his sheep block the lane between the trees. Give each a habit and a time of day: the dog sleeps,
     the sheep run off, but only from the next loop, and only at the hour you said. Beyond: a piwke and the old count
     stone, where the future was carved before the day was stolen.
   - The creatures: eight of the eleven, each built around a battle word the player has (the minibosses and the heart
     come with their districts).
   ============================================================ */
Object.assign(KYROWS,{"ed_lof": ["TTTTTTTTTTTTTTTT.TTTTTTTTTTTTTTTTT", "T................................T", "T.RRR...RRR...........RRR..RRR...T", "T.RRR...RRR...........RRR..RRR...T", "T................................T", "T............\"...\"...............T", "T....\"......I................\"...T", "..................................", "T...............F................T", "T............\"...\"...............T", "T..RRR....................RRR....T", "T..RRR....................RRR....T", "T......\"........I.......\"........T", "TTT................\"...........TTT", "TTTTTTTTTTTTTTTT.TTTTTTTTTTTTTTTTT"], "ed_kelf": ["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT", "T................f..W..W.T.......T", "T.......\"........f.W..W..T.......T", "T................f..\"W...T.....C.T", "T....F...........f..W..W.T.......T", "T................f.W..W..T.......T", "T................f.......T..\"....T", ".........................T.......T", "T................f.......T....\"..T", "T................f.......T.......T", "T................f...............T", "T..\".............f.......T....I..T", "T...........\"....f....\"..T.......T", "T................f.......T.......T", "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"]});
RFLAG.eddy='ed_done';
const RM_OUT={floor:'.',bg:'field',pal:'nagche',wxk:'walung',trees:'koyam',era:'past',region:'eddy',song:'pew'};
const RM_PH=[['puliwen','de mañana','in the morning','mañana','morning'],['rangiantü','al mediodía','at noon','mediodía','noon'],['konün antü','al atardecer','in the evening','atardecer','evening']];
const rmF=()=>S.flags,rmPh=()=>rmF().ed_ph||0,rmLoop=()=>rmF().ed_loop||1;
const RM_STUCK=[N('Hacia allá el día sigue trabado: una niebla quieta, que no se mueve ni con el viento.','That way the day is still stuck: a still fog that does not move even with the wind.')];

/* ---------- the creatures (names: Brandon, 17 Dec) ---------- */
Object.assign(ET,{
  ed_echo:{name:'llampüdken wekufü',hp:40,atk:11,xp:34,gold:[15,19],bs:44,fly:true,echo:1},
  ed_rewind:{name:'füw wekufü',hp:48,atk:11,xp:36,gold:[15,19],bs:48,rewind:1},
  ed_late:{name:'inagkülelu',hp:52,atk:13,xp:38,gold:[16,20],bs:52,late:1},
  ed_stop:{name:'fütra witrakünulelu',hp:46,atk:11,xp:38,gold:[16,20],bs:48,stopped:1},
  ed_circle:{name:'miyawmiyawmekelu',hp:50,atk:12,xp:38,gold:[16,20],bs:46,circle:1},
  ed_rumor:{name:'rüngküyawlu',hp:36,atk:9,xp:34,gold:[15,19],bs:44,rumor:1},
  ed_dusk:{name:'konantü wekufü',hp:38,atk:10,xp:34,gold:[15,19],bs:44,fly:true,dusk:1},
  ed_morning:{name:'puliwen wekufü',hp:26,atk:6,xp:28,gold:[12,16],bs:40,morning:1},
  /* the two minibosses (fought in ed_leuf and ed_pilla, below) */
  ed_aeon:{name:'kuyfi kura wekufü',hp:70,atk:13,xp:44,gold:[18,22],bs:56,aeon:1},   /* Brandon's design and name */
  ed_noon:{name:'rangiantü wekufü',hp:220,atk:14,xp:220,gold:[90,90],bs:104,mini:true},
  ed_counter:{name:'rakikurafe',hp:240,atk:13,xp:240,gold:[100,100],bs:96,mini:true}});
Object.assign(KY_HABIT,{
  ed_echo:{r:'nagtu',pre:'Aliwen mew ',es:'Del árbol suele bajar.',en:'It usually comes down from the tree.'},
  ed_rewind:{r:'tripa',pre:'Ruka mew ',es:'De la ruka suele salir.',en:'It usually comes out of the ruka.'},
  ed_late:{r:'küpa',pre:'Konün antü mew ',es:'Al atardecer suele venir.',en:'It usually comes in the evening.'},
  ed_stop:{r:'tripa',pre:'Puliwen mew ',es:'De mañana suele salir.',en:'It usually comes out in the morning.'},
  ed_circle:{r:'lef',pre:'Lelfün mew ',es:'En el campo suele correr.',en:'In the field it usually runs.'},
  ed_rumor:{r:'tripa',pre:'Pun mew ',es:'De noche suele salir.',en:'It usually comes out at night.'},
  ed_dusk:{r:'küpa',pre:'Konün antü mew ',es:'Al atardecer suele venir.',en:'It usually comes in the evening.'},
  ed_morning:{r:'küpa',pre:'Puliwen mew ',es:'De mañana suele venir.',en:'It usually comes in the morning.'}});
if(typeof BEST!=='undefined')Object.assign(BEST,{
  ed_echo:['Una polilla gris con bocas en las alas. Te devuelve tu palabra si la dices dos veces seguidas.','A grey moth with mouths on its wings. It throws your word back at you if you say it twice in a row.'],
  ed_rewind:['Una figura de hilo enrollado. Al final de cada ronda se rebobina y recupera la mitad de lo que perdió.','A figure of wound thread. At the end of each round it winds itself back and gets back half of what it lost.'],
  ed_late:['Una sombra que se soltó de su cuerpo. Siempre llega una ronda tarde: primero se prepara, después pega fuerte.','A shadow come loose from its body. It is always a round late: first it gets ready, then it hits hard.'],
  ed_stop:['Quieto a medio paso, cubierto de escarcha de luz. La escarcha se cierra cada ronda.','Stopped in mid-stride, crusted with frost of light. The frost closes again every round.'],
  ed_circle:['Un perro hecho anillo. Da tres vueltas, y a la tercera embiste a todo el grupo.','A dog made into a ring. It goes round three times, and on the third it rams the whole party.'],
  ed_rumor:['Un hilo de humo que susurra. No se deja ver, y sus susurros les pegan a todos.','A whispering thread of smoke. It does not let itself be seen, and its whispers hit everyone.'],
  ed_dusk:['Una polilla color atardecer que se come la luz. Cada ronda se come un newen.','A dusk-coloured moth that eats the light. Each round it eats one newen.'],
  ed_morning:['Una figurita que carga la misma jarra de agua, una y otra vez. No pelea: cura a los demás.','A little figure carrying the same water jug, over and over. It does not fight: it heals the others.']});
if(typeof bestTips==='function'){const _bt=bestTips;bestTips=function(t){const r=_bt.apply(this,arguments),T=ET[t]||{},es=[],en=[];
  if(T.echo){es.push('no digas la misma raíz dos rondas seguidas');en.push('do not say the same root two rounds running')}
  if(T.rewind){es.push('kutrantu- o su costumbre (-ke-) lo detienen');en.push('kutrantu- or its habit (-ke-) stop it')}
  if(T.late){es.push('una promesa (-a-) pendiente le quita la mitad al golpe');en.push('a pending promise (-a-) takes half off the blow')}
  if(T.stopped){es.push('di lo que está haciendo (-le-), o rómpele la escarcha con trafo-');en.push('say what it is doing (-le-), or break its frost with trafo-')}
  if(T.circle){es.push('wüñotreka- le corta la vuelta');en.push('wüñotreka- breaks its circle')}
  if(T.rumor){es.push('búsquenlo juntos (kintuayu) o sácalo con tripa-');en.push('look for it together (kintuayu) or bring it out with tripa-')}
  if(T.dusk){es.push('con una promesa (-a-) pendiente no puede comer newen');en.push('with a pending promise (-a-) it cannot eat newen')}
  if(T.morning){es.push('su costumbre (-ke-) lo deja quieto; lef- lo manda a casa');en.push('its habit (-ke-) keeps it still; lef- sends it home')}
  if(!es.length)return r;if(!r)return{es:es.join(' · '),en:en.join(' · ')};
  return{es:r.es?r.es+' · '+es.join(' · '):es.join(' · '),en:r.en?r.en+' · '+en.join(' · '):en.join(' · ')}}}

/* the Stopped One: what it is doing right now is «witrale-» (standing still); saying it (-le-) breaks the frost for good */
KY_NOW.witrale=['está parado, quieto','it is standing still'];
{const _ns=kyNowState;kyNowState=function(e){if(e&&e.t==='ed_stop'&&!e.open){e.kimT=B.turn;return'witrale'}return _ns.apply(this,arguments)}}
{const _kh=kyHit;kyHit=function(e,d,fx,fxe){if(e&&e.t==='ed_stop'&&!e.open&&e.kimT===B.turn&&e.armor){e.armor=0;e.open=1;
    fx.push('Al nombrar lo que hace, la escarcha se le quiebra entera: ya no vuelve a cerrarse.');fxe.push('As you name what it is doing, its frost shatters whole: it will not close again.')}return _kh.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);
  if(B&&B.en)for(const e of B.en){if(e.t==='ed_stop')e.armor=1;if(e.t==='ed_rumor')e.hidden=1}return r}}
/* the Echo and the Circler watch the orders (src/kuycore.js: kcRootDmg runs for every order) */
{const _rd=kcRootDmg;kcRootDmg=function(r,targets,coll,kil,fx,fxe){
  if(!kil&&aliveE().some(e=>e.t==='ed_echo'&&e.hp>0)){if(B.rmLastR===r&&B.rmLastT===B.turn-1)B.rmEcho=r;B.rmLastR=r;B.rmLastT=B.turn}
  if(r==='wüñotreka'&&!kil)for(const e of targets)if(e.t==='ed_circle'&&e.cyc){e.cyc=0;fx.push(e.label+' pierde la vuelta: tiene que empezarla de nuevo.');fxe.push(e.label+' loses its circle: it has to start over.')}
  return _rd.apply(this,arguments)}}
{const _pre=kyEnemyPre;kyEnemyPre=function(fx,fxe,hitsFx){const r=_pre.apply(this,arguments);
  if(B.rmEcho){const w=B.rmEcho,d=Math.round(ET.ed_echo.atk*1.4);B.rmEcho=null;S.hp=Math.max(1,S.hp-d);
    fx.push('llampüdken wekufü abre todas las bocas de sus alas y te devuelve tu palabra, «'+w+'», dos veces más fuerte (−'+d+').');fxe.push('llampüdken wekufü opens all the mouths on its wings and throws your word, «'+w+'», back at you twice as loud (−'+d+').');
    hitsFx.push(()=>{B.heroHit=12;B.shake=6;pop(60,40,'-'+d,'#ff9070');sfx('bad')})}
  for(const e of aliveE()){
    if(e.t==='ed_rewind'&&e.hp>0&&e.h0!=null&&e.hp<e.h0){
      if(e.sick>0||e.read>0){fx.push(e.label+' intenta rebobinarse, pero '+(e.sick>0?'está enfermo':'ya le conoces la costumbre')+'.');fxe.push(e.label+' tries to wind itself back, but '+(e.sick>0?'it is sick':'you know its habit')+'.')}
      else{const k=Math.ceil((e.h0-e.hp)/2);e.hp+=k;fx.push(e.label+' se rebobina: el hilo vuelve a enrollarse (+'+k+').');fxe.push(e.label+' winds itself back: the thread rolls up again (+'+k+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+k,'#a8f0c0')})}}
    if(e.t==='ed_stop'&&!e.open&&!e.armor&&e.hp>0){e.armor=1;fx.push('La escarcha de '+e.label+' se vuelve a cerrar.');fxe.push(e.label+'\'s frost closes again.')}}
  return r}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.en)for(const e of B.en)if(e.t==='ed_rewind')e.h0=e.hp;return r}}
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{},pt=B.pt;
  if(T.late){e.lt=(e.lt||0)+1;
    if(e.lt%2===1){fx.push(e.label+' se estira hacia ustedes y se queda así, esperando: el golpe viene en la próxima ronda.');fxe.push(e.label+' stretches toward you and stays like that, waiting: the blow comes next round.');B.rmWarn=1;return true}
    hitP(e,B.promise?1:2,B.promise?{es:' llega tarde con todo, pero lo viste venir',en:' arrives late with everything, but you saw it coming'}:{es:' llega tarde con todo',en:' arrives late with everything'});hitsFx.push(()=>{B.shake=8});return true}
  if(T.circle){e.cyc=(e.cyc||0)+1;
    if(e.cyc<3){fx.push(e.label+' da una vuelta alrededor de ustedes ('+e.cyc+'/3).');fxe.push(e.label+' goes round you once ('+e.cyc+'/3).');return true}
    e.cyc=0;hitP(e,1.3,{es:' cierra la vuelta y embiste a todo el grupo',en:' closes the circle and rams the whole party'});
    if(pt&&pt.hp>0){const k=Math.max(2,Math.round(T.atk*.9));pt.hp=Math.max(0,pt.hp-k);fx.push(pt.name+' también (−'+k+').');fxe.push(pt.name+' too (−'+k+').');hitsFx.push(()=>{pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')})}
    hitsFx.push(()=>{B.shake=8});return true}
  if(T.rumor&&e.hidden){const k=Math.max(2,Math.round(T.atk*.6));S.hp=Math.max(1,S.hp-k);let pk=0;if(pt&&pt.hp>0){pk=Math.max(1,Math.round(T.atk*.5));pt.hp=Math.max(0,pt.hp-pk)}
    fx.push('Desde ningún lado, '+e.label+' susurra algo que no se entiende (tú −'+k+(pk?', '+pt.name+' −'+pk:'')+').');fxe.push('From nowhere, '+e.label+' whispers something you cannot make out (you −'+k+(pk?', '+pt.name+' −'+pk:'')+').');
    hitsFx.push(()=>{pop(60,40,'-'+k,'#ff9070');if(pk){pt.hit=10;pop(LW-70,60,'-'+pk,'#ff9070')}sfx('bad')});return true}
  if(T.dusk){if(!B.promise&&(S.sp||0)>0){S.sp--;fx.push(e.label+' bate las alas y la luz se oscurece: se come un newen (−✦).');fxe.push(e.label+' beats its wings and the light dims: it eats a newen (−✦).');hitsFx.push(()=>{pop(60,30,'−✦','#c0b8ff');sfx('bad')});return true}
    if(B.promise){fx.push(e.label+' busca tu newen, pero está guardado en tu promesa.');fxe.push(e.label+' looks for your newen, but it is kept in your promise.')}return false}
  if(T.morning){if(e.read>0){fx.push(e.label+' sigue con su jarra, como siempre. No hace nada más.');fxe.push(e.label+' goes on with its jug, as always. It does nothing else.');return true}
    const hurt=aliveE().filter(x=>x!==e&&x.hp>0&&x.hp<x.max).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
    if(hurt){const k=Math.min(hurt.max-hurt.hp,9);hurt.hp+=k;fx.push(e.label+' le echa agua de su jarra a '+hurt.label+' (+'+k+').');fxe.push(e.label+' pours water from its jug over '+hurt.label+' (+'+k+').');hitsFx.push(()=>{const p=epos(hurt);pop(p.x,p.y-10,'+'+k,'#a8f0c0')})}
    else{fx.push(e.label+' echa agua al suelo, como cada mañana.');fxe.push(e.label+' pours water on the ground, as every morning.')}return true}
  return _act.apply(this,arguments)}}

/* ---------- the maps ---------- */
const RM_HAB=(k)=>{const F=rmF();return F['ed_'+k]&&F['ed_'+k+'_at']<rmLoop()&&rmPh()===F['ed_'+k]-1};
const rmDogSleeps=()=>RM_HAB('dog'),rmSheepGone=()=>RM_HAB('sheep');
kyMap('ed_lof',Object.assign({},RM_OUT,{name:'Ellkachi Mapu',g:{es:'El día robado',en:'The stolen day'},
  edges:{right:{to:'ed_kelf',x:1,y:7},left:{to:'ed_leuf',x:32,y:7},up:{to:'ed_lafk',x:16,y:13},down:{to:'ed_pilla',x:16,y:1}},
  signs:{'12,6':()=>rmStones(),'16,12':()=>rmMouth()},
  ents:[{kind:'npc',look:'childf',x:11,y:6,dir:'down',fixed:1,talk:()=>rmAnturay(),bub:['Kiñe, epu, küla...']},
    {kind:'npc',look:'lonko',x:23,y:5,dir:'down',fixed:1,talk:()=>rmLonko(),bub:['Fachantü trawüiñ.']},
    {kind:'npc',look:'weaver',x:7,y:8,dir:'right',talk:()=>rmPerson(0)},{kind:'npc',look:'cook',x:25,y:8,dir:'left',talk:()=>rmPerson(1)},
    {kind:'enemy',x:6,y:4,party:['ed_morning','ed_echo']},{kind:'enemy',x:28,y:13,party:['ed_circle']}]}));
kyMap('ed_kelf',Object.assign({},RM_OUT,{name:'Ellkachi Mapu · kalel',g:{es:'El potrero',en:'The pasture'},
  edges:{left:{to:'ed_lof',x:32,y:7},right:{req:'_never',reqMsg:RM_STUCK},up:{req:'_never',reqMsg:RM_STUCK},down:{req:'_never',reqMsg:RM_STUCK}},
  chests:{'31,3':'piwke'},signs:{'30,11':()=>rmCountStone()},
  ents:[{kind:'npc',look:'child',x:10,y:9,dir:'right',fixed:1,talk:()=>rmShepherd(),bub:['Tañi ofisa...']},
    {kind:'npc',look:'dog',x:17,y:7,dir:'down',fixed:1,when:()=>!rmDogSleeps(),talk:()=>rmDog()},
    {kind:'npc',look:'dog',x:15,y:9,dir:'down',fixed:1,when:rmDogSleeps,talk:()=>say([N('El perro duerme a la sombra del cerco, con una oreja doblada. Es su costumbre a esta hora.','The dog sleeps in the shade of the fence, one ear folded. It is its habit at this hour.')])},
    {kind:'animal',look:'ofisa',x:25,y:10,still:1,fixed:1,when:()=>!rmSheepGone(),talk:()=>rmSheep()},
    {kind:'animal',look:'ofisa',x:24,y:11,still:1,fixed:1,when:()=>!rmSheepGone(),talk:()=>rmSheep()},
    {kind:'animal',look:'ofisa',x:26,y:9,still:1,fixed:1,when:()=>!rmSheepGone(),talk:()=>rmSheep()},
    {kind:'enemy',x:8,y:4,party:['ed_rewind','ed_morning']},{kind:'enemy',x:12,y:12,party:['ed_dusk','ed_echo']},
    {kind:'enemy',x:21,y:9,party:['ed_late','ed_rumor']},{kind:'enemy',x:29,y:6,party:['ed_stop','ed_circle']},{kind:'enemy',x:28,y:3,party:['ed_aeon']}]}));
/* Dec 19 (Brandon: "the ofisas are impossible to get because the dog then reblocks you"): the dog sleeps at its hour and the sheep run
   off at theirs; when the two hours differ, getting to the sheep at their hour meant crossing the dog's gap when it was awake again.
   Now the shepherd boy keeps a kütral inside the pasture (22,6): cross while the dog sleeps, rest there until the sheep's hour,
   and walk through. And when the sheep get an hour that is not the dog's, the game says so. */
{const r=MAPS.ed_kelf.rows;if(r&&r[6]&&r[6][22]!=='F')r[6]=r[6].slice(0,22)+'F'+r[6].slice(23)}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  if(M&&M.region==='eddy'){ents=ents.filter(e=>!e.when||e.when());
    const p=RM_PH[rmPh()];setTimeout(()=>{if(typeof showBanner==='function'&&M&&M.region==='eddy')showBanner(M.name+' · '+p[0],G({es:p[3],en:p[4]}))},60)}
  return r}}
/* the light of each part of the day, over a day seen through old glass */
{const _dh=drawHUD;drawHUD=function(c){if(M&&M.region==='eddy'&&mode==='map'){try{const ph=rmPh();
    c.fillStyle='rgba(120,92,60,.10)';c.fillRect(0,0,LW,LH);
    c.fillStyle=ph===0?'rgba(255,196,170,.10)':ph===1?'rgba(255,250,215,.07)':'rgba(255,130,50,.20)';c.fillRect(0,0,LW,LH)}catch(e){}}
  return _dh.apply(this,arguments)}}

/* ---------- the kütral moves the day on; after the evening, the night and the same morning ---------- */
{const _fs=fireSave;fireSave=function(){if(!(M&&M.region==='eddy'))return _fs.apply(this,arguments);
  S.hp=maxHP();S.sp=SPMAX;if(B&&B.pt)B.pt.hp=B.pt.max;S.save={map:CUR,x:P.x,y:P.y};persist();sfx('heal');const ph=rmPh(),nx=RM_PH[ph+1];
  choose({m:'Kütral mew ürkütun.',es:'Descansas junto al kütral y recuperas todo. Ahora es '+RM_PH[ph][3]+'. ¿Dejas que el día siga?',en:'You rest by the fire and recover everything. It is '+RM_PH[ph][4]+' now. Do you let the day go on?'},
    [{m:'Amulepe ti antü',g:nx?(S.gloss==='en'?'let the day go on: to '+nx[4]:'que siga el día: al '+nx[3]):(S.gloss==='en'?'let the day go on: night falls, and it starts again':'que siga el día: cae la noche, y vuelve a empezar'),v:'go'},
     {m:'Mülekayan faw',g:S.gloss==='en'?'I stay here (the hour does not change)':'me quedo aquí (la hora no cambia)',v:'no'}],v=>{
      if(v!=='go')return;
      if(nx){rmF().ed_ph=ph+1;persist();sfx('ok');return say([N(ph===0?'El sol sube hasta quedar sobre tu cabeza. Mediodía.':'Las sombras se alargan y el cielo se pone naranja. Atardece.',ph===0?'The sun climbs until it stands over your head. Noon.':'The shadows grow long and the sky turns orange. Evening.')],()=>loadMap(CUR,P.x,P.y,true))}
      rmNight()},true)}}
function rmNight(){const F=rmF();for(const k of Object.keys(F))if(k.startsWith('edl_'))delete F[k];
  F.ed_loop=rmLoop()+1;F.ed_ph=0;persist();sfx('door');
  say([N('Cae la noche. Por un momento no hay nada: ni estrellas, ni ruido, ni frío.','Night falls. For a moment there is nothing: no stars, no sound, no cold.'),
    N('Y otra vez es de mañana. La misma mañana. En el centro del lof, Antüray pone una piedra más en su montón, y esta vez te mira a ti.','And it is morning again. The same morning. In the middle of the lof, Antüray puts one more stone on her pile, and this time she looks at you.')],
    ()=>loadMap('ed_lof',14,7))}

/* ---------- the people of the day ---------- */
function rmAnturay(){const F=rmF();
  if(!F.ed_met){F.ed_met=1;F.ed_rule=1;persist();
    return say([N('Una niña está sentada junto a un montón de piedras chicas, todas iguales. Pone una más encima, despacio, y te mira como si te hubiera estado esperando.','A girl sits beside a pile of small stones, all alike. She puts one more on top, slowly, and looks at you as if she had been waiting for you.'),
      L('Antüray','Mari mari.','Hola.','Hello.'),
      N('«Tú no eres de este día», dice. «Te vi llegar por el remolino. Yo cuento los días: una piedra por cada uno. Pero hace mucho que pongo siempre la misma piedra. Aquí todos dicen lo que es, nunca lo que suele ser ni lo que será. Por eso el día no avanza: a la noche, vuelve a ser esta mañana.»','"You are not from this day," she says. "I saw you come through the eddy. I count the days: one stone for each. But for a long time now I have been putting down the same stone. Here everyone says what is, never what usually is or what will be. That is why the day does not move: at night, it is this morning again."'),
      N('«Aquí lo que dices del tiempo se vuelve tiempo. Si dices lo que algo suele hacer, con -ke-, desde el día siguiente lo hace siempre, a la hora que dijiste. Pero el día siguiente es este mismo día, otra vez.»','"Here what you say about time becomes time. If you say what something usually does, with -ke-, from the next day on it always does it, at the hour you said. But the next day is this same day, again."'),
      N('«Descansa en el kütral y el día avanza: puliwen, rangiantü, konün antü. Después viene la noche, y todo vuelve a empezar. Menos yo. Y menos tú, creo.»','"Rest by the kütral and the day moves on: puliwen, rangiantü, konün antü. Then comes the night, and everything starts again. Except me. And except you, I think."')])}
  const n=rmLoop(),lines=[N('Antüray tiene '+n+' piedra'+(n>1?'s':'')+' nuevas en su montón. «Esta es la vuelta '+n+'», dice.','Antüray has '+n+' new stone'+(n>1?'s':'')+' on her pile. "This is turn '+n+'," she says.')];
  if(!F.ed_dog)lines.push(N('«Al este, en el potrero, el perro del pastor no deja pasar a nadie. Nunca duerme: en este día no tiene costumbres. Dale una.»','"To the east, in the pasture, the shepherd\'s dog lets no one through. It never sleeps: in this day it has no habits. Give it one."'));
  else if(!F.ed_sheep)lines.push(N('«Más allá del perro, las ovejas tapan el camino entre los árboles. El niño pastor dice que antes salían corriendo a cierta hora.»','"Beyond the dog, the sheep block the path between the trees. The shepherd boy says they used to run off at a certain hour."'));
  else if(!S.flags['t:ed_kelf:31,3'])lines.push(N('«Las costumbres se cumplen a la hora que les diste. Piensa en qué hora vas a pasar.»','"Habits keep to the hour you gave them. Think about the hour you will go through."'));
  else if(!F.ed_le_ox)lines.push(N('«Al oeste, en el río, el buey nunca se queda quieto: se para en el vado, se echa en la orilla, se para otra vez. Aquí lo que dices de lo que algo está haciendo ahora, con -le-, se queda así hasta la noche. Míralo bien antes de hablar.»','"To the west, at the river, the ox never stays still: it stands in the ford, lies down on the bank, stands up again. Here what you say about what something is doing right now, with -le-, stays that way until night. Watch it closely before you speak."'));
  else if(!F.ed_noon_won)lines.push(N('«Al otro lado del río, en el paso entre los árboles, alguien sostiene el sol del mediodía y no lo suelta. Cuando lo sostiene, se queda quieto como piedra: dile lo que está haciendo.»','"Across the river, in the gap between the trees, someone holds up the noon sun and will not let it go. While it holds it, it stands still as stone: tell it what it is doing."'));
  else if(!F.ed_we)lines.push(N('«Al norte, en la laguna, el balsero dice que va a pescar y nunca vuelve: aquí nadie puede decir lo que hará. Dile tú lo que vas a hacer, con -a-, y a qué hora. En la isla vive alguien que se acuerda de cuando las cosas terminaban.»','"To the north, at the lake, the boatman says he is going fishing and never comes back: here no one can say what they will do. Tell him what you will do, with -a-, and at what hour. On the island lives someone who remembers when things used to end."'));
  else if(!S.flags['t:ed_pilla:27,9'])lines.push(N('«Al sur, por el camino viejo, una abuela cuenta de un sendero que ya nadie ve. Repite lo que cuenta, con -rke-: lo que dicen que fue. Y lo que abras, ciérralo como hecho, con -we-, para que la noche no te lo quite.»','"To the south, along the old road, a grandmother tells of a path no one sees anymore. Repeat what she tells, with -rke-: what they say was. And whatever you open, seal it as done, with -we-, so the night does not take it from you."'));
  else if(!F.ed_counter_won)lines.push(N('«Detrás del sendero, alguien está contando mis piedras. Cada vez que cuenta una, el día empieza otra vez. Dile que el día ya terminó.»','"Behind the path, someone is counting my stones. Every time it counts one, the day starts again. Tell it the day is already over."'));
  else lines.push(N('«Ahora el día tiene costumbres, quietud, lo que será, lo que dicen que fue y lo que ya está hecho. Solo falta llevarlo hasta la tarde, a la reunión. Pero en el centro del día hay algo que no quiere que llegue.»','"Now the day has habits, stillness, what will be, what they say was and what is already done. All that is left is to carry it to the evening, to the gathering. But at the heart of the day there is something that does not want it to come."'));
  say(lines)}
function rmStones(){const n=rmLoop();say([N('El montón de Antüray: piedras chicas, todas iguales, y '+n+' nueva'+(n>1?'s':'')+' encima, una por cada vez que el día volvió a empezar.','Antüray\'s pile: small stones, all alike, and '+n+' new one'+(n>1?'s':'')+' on top, one for each time the day started over.')])}
function rmLonko(){say([L('Antükura','Fachantü trawüiñ.','Hoy nos reunimos.','Today we gather.'),
  N('Antükura, el lonko de Ellkachi Mapu, mira el campo vacío donde iba a ser la reunión, para darles a los jóvenes las palabras del lof antes del invierno. «Fachantü trawüiñ», repite, como si ya estuviera pasando. Pero la tarde de la reunión nunca llega.','The lonko of Ellkachi Mapu looks at the empty field where the gathering was to be, to give the young ones the words of the lof before winter. «Fachantü trawüiñ», he repeats, as if it were already happening. But the evening of the gathering never comes.')])}
function rmPerson(i){say([i===0?N('Una mujer teje en el witral la misma vuelta que ayer, y que mañana. No levanta la vista.','A woman weaves the same row on the loom as yesterday, and as tomorrow. She does not look up.'):
  N('Un hombre revuelve la olla y dice, a nadie: «Iyael müley.» La comida está, siempre está, pero nadie viene a comer.','A man stirs the pot and says, to no one: «Iyael müley.» The food is there, it is always there, but no one comes to eat.')])}
function rmMouth(){choose({m:'Ñamlu antü',es:(rmF().ed_done?'Una piedra tallada en la boca del remolino: un sol dibujado dos veces, los dos terminados.':'Una piedra tallada en la boca del remolino: un sol dibujado dos veces, el segundo sin terminar.')+' Por aquí se vuelve a la corriente del tiempo. Lo que hiciste aquí se queda.',en:(rmF().ed_done?'A carved stone at the mouth of the eddy: a sun drawn twice, both finished.':'A carved stone at the mouth of the eddy: a sun drawn twice, the second one unfinished.')+' This is the way back to the current of time. What you did here stays.'},
  [{m:'Amutuan',g:S.gloss==='en'?'I will leave: back to where you came from':'me iré: de vuelta a donde estabas',v:'go'},{m:'Mülekayan faw',g:S.gloss==='en'?'I stay here':'me quedo aquí',v:'no'}],v=>{if(v==='go')rmLeave()},true)}

/* ---------- the -ke- district ---------- */
function rmHabitAsk(k){const F=rmF(),dog=k==='dog',V=dog?'umawtu':'lef',who=dog?'ti trewa':'ti ofisa',es=dog?['duerme','dormir']:['sale corriendo','salir corriendo'],en=dog?['sleeps','sleep']:['runs off','run off'];
  const opts=[[ 'Puliwen mew '+V+'key '+who,'De mañana suele '+es[1]+'.','It usually '+en[0]+' in the morning.'],['Rangiantü mew '+V+'key '+who,'Al mediodía suele '+es[1]+'.','It usually '+en[0]+' at noon.'],
    ['Puliwen mew '+V+'keymi '+who,'(-ymi: tú)','(-ymi: you)'],['Fewla '+V+'ley '+who,'Ahora '+(dog?'está durmiendo':'está corriendo')+'.','Right now it is '+(dog?'sleeping':'running')+'.']];
  const h=!!S.hints;
  choose({m:'___',es:'¿Qué costumbre le das? (-ke-: lo que suele hacer)',en:'What habit do you give it? (-ke-: what it usually does)'},kyShuf(opts).map(o=>({m:o[0],v:o[0],g:h?o[S.gloss==='en'?2:1]:''})).concat([{m:S.gloss==='en'?'Not now':'Ahora no',v:'x'}]),v=>{
    if(!v||v==='x')return;
    if(/keymi/.test(v)){sfx('bad');return say([N('-keymi le habla a él: «tú sueles...». Pero la costumbre la dices de él, para que el día la oiga: -key.','-keymi speaks to it: "you usually...". But you say the habit about it, so the day can hear it: -key.')],()=>rmHabitAsk(k))}
    if(/^Fewla/.test(v)){sfx('bad');return say([N('-le- dice lo que está pasando ahora, y '+(dog?'el perro está bien despierto':'las ovejas están bien quietas')+'. Una costumbre se dice con -ke-.','-le- says what is happening now, and '+(dog?'the dog is wide awake':'the sheep are standing quite still')+'. A habit is said with -ke-.')],()=>rmHabitAsk(k))}
    const ph=/^Puliwen/.test(v)?1:2;F['ed_'+k]=ph;F['ed_'+k+'_at']=rmLoop();persist();sfx('ok');
    const apart=!dog&&F.ed_dog&&F.ed_dog!==ph?[N('El perro duerme '+RM_PH[F.ed_dog-1][1]+' y las ovejas se irán '+RM_PH[ph-1][1]+': no a la misma hora. Cruza el cerco mientras el perro duerme y espera junto al kütral del potrero.','The dog sleeps '+RM_PH[F.ed_dog-1][2]+' and the sheep will run off '+RM_PH[ph-1][2]+': not at the same hour. Cross the fence while the dog sleeps and wait by the pasture\'s kütral.')]:[];
    say([L(S.name,v+'.',opts.find(o=>o[0]===v)[1],opts.find(o=>o[0]===v)[2]),
      N('La palabra se queda en el aire, como un eco que no termina de irse. Hoy no pasa nada. Pero cuando el día vuelva a empezar, '+(dog?'el perro':'las ovejas')+' ya tendr'+(dog?'á':'án')+' su costumbre: '+RM_PH[ph-1][1]+'.','The word hangs in the air, like an echo that will not quite leave. Nothing happens today. But when the day starts over, '+(dog?'the dog':'the sheep')+' will have '+(dog?'its':'their')+' habit: '+RM_PH[ph-1][2]+'.')].concat(apart))},true)}
function rmDog(){const F=rmF();
  const l=[N('El perro del pastor está echado justo en el hueco del cerco, despierto, con los ojos abiertos. Te gruñe bajito. No te deja pasar.','The shepherd\'s dog lies right across the gap in the fence, awake, eyes open. It growls low. It will not let you through.')];
  if(F.ed_dog&&F.ed_dog_at>=rmLoop())l.push(N('Todavía no: la costumbre que le diste empieza el próximo día.','Not yet: the habit you gave it starts on the next day.'));
  else if(F.ed_dog)l.push(N('Su costumbre es dormir '+RM_PH[F.ed_dog-1][1]+'. Ahora es '+RM_PH[rmPh()][3]+'.','Its habit is to sleep '+RM_PH[F.ed_dog-1][2]+'. It is '+RM_PH[rmPh()][4]+' now.'));
  if(!F.ed_rule)return say(l.concat([N('Algo no está bien en este perro: parece que nunca durmiera. Quizá alguien en el lof sepa por qué.','Something is not right with this dog: it seems never to sleep. Maybe someone in the lof knows why.')]));
  say(l,()=>rmHabitAsk('dog'))}
function rmSheep(){const F=rmF();
  const l=[N('Tres ovejas paradas en el único paso entre los árboles, mascando, sin moverse. No hay forma de pasar.','Three sheep standing in the only gap between the trees, chewing, not moving. There is no way through.')];
  if(F.ed_sheep&&F.ed_sheep_at>=rmLoop())l.push(N('Todavía no: la costumbre que les diste empieza el próximo día.','Not yet: the habit you gave them starts on the next day.'));
  else if(F.ed_sheep)l.push(N('Su costumbre es salir corriendo '+RM_PH[F.ed_sheep-1][1]+'. Ahora es '+RM_PH[rmPh()][3]+'.','Their habit is to run off '+RM_PH[F.ed_sheep-1][2]+'. It is '+RM_PH[rmPh()][4]+' now.'));
  if(!F.ed_rule)return say(l);
  say(l,()=>rmHabitAsk('sheep'))}
function rmShepherd(){const F=rmF();
  say([L('Kona','Tañi ofisa...','Mis ovejas...','My sheep...'),
    N('Un niño pastor, con una varilla en la mano. «Mis ovejas se quedan paradas en el paso de los árboles todo el día. Antes salían corriendo al estero a una hora, siempre a la misma... ¿cuál era? Ya no me acuerdo. Y mi perro ya no duerme nunca. Antes dormía a su hora, como todos.»','A shepherd boy, a switch in his hand. "My sheep stand in the gap between the trees all day. They used to run off to the stream at an hour, always the same one... which was it? I cannot remember. And my dog never sleeps anymore. It used to sleep at its hour, like everyone."')].concat(
    F.ed_dog&&F.ed_sheep?[N('«Tienen que dormir y correr a la hora que les diste. Si pasas, que sea cuando el perro duerme y las ovejas ya se fueron.»','"They will sleep and run at the hour you gave them. If you go through, make it when the dog is asleep and the sheep are already gone."')]:[]))}
function rmCountStone(){say([N('Un montón viejo de piedras chicas, de antes del día robado: muchas, muy ordenadas. La de arriba tiene rayado, con cuidado:','An old pile of small stones, from before the day was stolen: many, very neatly kept. The top one has scratched on it, with care:'),
  L('','Fachantü trawüaiñ.','Hoy nos vamos a reunir.','Today we will gather.'),
  N('Es la misma frase del lonko, pero con -a-: lo que será. Alguien la escribió aquí antes de que el olvido se llevara la tarde. Esa forma, aquí, todavía no la puede decir nadie.','It is the lonko\'s sentence, but with -a-: what will be. Someone wrote it here before the forgetting took the evening away. That form, here, no one can say yet.')])}

/* ---------- the door: in the time stream, once the seven stones are read ---------- */
let RM_SKIP=0;
function rmEnter(){const F=rmF();if(!F.ed_loop){F.ed_loop=1;F.ed_ph=0}persist();
  loadMap('ed_lof',14,7);
  if(!F.ed_seen){F.ed_seen=1;persist();setTimeout(()=>say([N('Caes en la mañana de un lof que no conoces. El aire tiene el color de una foto vieja, y todo se mueve un poco despacio, como si ya lo hubieras visto.','You land in the morning of a lof you do not know. The air has the colour of an old photograph, and everything moves a little slowly, as if you had seen it before.'),
    N('Alguien canta la misma frase de una canción, una y otra vez, sin pasar a la siguiente.','Someone sings the same line of a song, over and over, never moving on to the next.')]),500)}}
function rmLeave(){const r=rmF().ed_ret||{map:'k_lof',x:14,y:6};RM_SKIP=1;
  const go=()=>{RM_SKIP=0;loadMap(r.map,r.x,r.y)};if(typeof kyTimeTravel==='function')kyTimeTravel(go);else go()}
function rmOffer(){if(!(mode==='map'&&!active)){return setTimeout(rmOffer,700)}
  const F=rmF();if(!((F.kq_walls||0)>=7)||F.ed_done||F.ed_seen||(M&&M.region==='eddy'))return;   // Dec 18 playtest: all seven stones, as the text says. Dec 19: asked only the first time (then it is in every kütral's list), and «stay» comes first, so a quick tap after a time travel does not send you there
  choose({m:'Ñamlu antü',es:(F.ed_seen?'Otra vez, al pasar por la corriente del tiempo, viste el remolino pequeño de Ellkachi Mapu. ¿Vuelves a él?':'Mientras caías por el tiempo viste algo que no estaba antes: un remolino pequeño que se apartaba de la corriente, girando sobre sí mismo, como el sol tallado dos veces en la séptima piedra. ¿Vas hacia él?'),
    en:(F.ed_seen?'Again, passing through the current of time, you saw the little eddy of Ellkachi Mapu. Do you go back to it?':'As you fell through time you saw something that was not there before: a little eddy turning off the current, spinning on itself, like the sun carved twice on the seventh stone. Do you go to it?')},
    [{m:'Mülekayan faw',g:S.gloss==='en'?'I stay here (it will be in the kütral\'s list)':'me quedo aquí (quedará en la lista del kütral)',v:'no'},{m:'Amuan',g:S.gloss==='en'?'I will go':'iré',v:'go'}],v=>{
      if(v!=='go')return;F.ed_ret={map:CUR,x:P.x,y:P.y};persist();RM_SKIP=1;kyTimeTravel(()=>{RM_SKIP=0;rmEnter()})},true)}
{const _tt=kyTimeTravel;kyTimeTravel=function(done){if(RM_SKIP)return _tt.apply(this,arguments);
  return _tt.call(this,()=>{done();const F=S&&S.flags;if(F&&(F.kq_walls||0)>=7&&!F.ed_done)setTimeout(rmOffer,1500)})}}

/* ---------- MAESTRO: a checkpoint for the eddy ---------- */
function rmMaster(n){let ok=false;try{ok=typeof MSET!=='undefined'&&typeof MCHK!=='undefined'&&MCHK.length>0}catch(e){ok=false}
  if(!ok){if(n<40)setTimeout(()=>rmMaster(n+1),250);return}
  if(MCHK.some(c=>c.m==='Kuyfi · Remolino · Ellkachi Mapu'))return;
  MSET.edwalls=s=>{s.flags.kq_walls=7;for(let i=0;i<7;i++)s.flags['kq_wall_'+i]=1;s.flags.ed_loop=1;s.flags.ed_ph=0;s.flags.ed_ret={map:'k_lof',x:14,y:6}};
  const ks=MCHK.filter(c=>/^Kuyfi · /.test(c.m)&&!/Final/.test(c.m)&&c.at&&MAPS[c.at[0]]&&MAPS[c.at[0]].era==='past');const b=ks[ks.length-1];if(!b)return;
  MCHK.splice(MCHK.indexOf(b)+1,0,{m:'Kuyfi · Remolino · Ellkachi Mapu',es:'El remolino del tiempo: el día robado de Ellkachi Mapu, y el potrero (-ke-)',en:'The time eddy: the stolen day of Ellkachi Mapu, and the pasture (-ke-)',lvl:Math.max(b.lvl||20,22),at:['ed_lof',14,7],set:(b.set||[]).concat(['edwalls'])})}
setTimeout(()=>rmMaster(0),300);

/* ============================================================
   Brandon's three designs (Dec 17), redrawn on magenta from his concepts (docs/Kuyfi_Mapu_tres_disenos_Gemini.docx).
   Names (Brandon, 17 Dec): kuyfi kura wekufü, nüfe wekufü, lif kura wekufü.
     ed_aeon   Rusted Aeon, the oldest thing in the stolen day: a stone crust that only trafo- breaks (and it hits harder
               for it); every third round it hurls a stone at the whole party. Guards the piwke beyond the sheep.
     sg_gear   Gear-Stalker, future Santiago: a clock with an empty face. Every second round its pincers seize Liwen
               (no -ayu for two rounds). Top-heavy: trana- topples it, and it lies kicking for two rounds.
     sg_shard  Quantum Shard, future Santiago: crystal. trafo- strikes it double; at half its strength it splits in two.
   ============================================================ */
Object.assign(ET,{sg_gear:{name:'nüfe wekufü',hp:58,atk:13,xp:46,gold:[18,22],bs:54,gear:1},sg_shard:{name:'lif kura wekufü',hp:54,atk:12,xp:46,gold:[18,22],bs:56,shard:1}});
Object.assign(KY_HABIT,{ed_aeon:{r:'tripa',pre:'Mapu mew ',es:'De la tierra suele salir.',en:'It usually comes out of the earth.'},
  sg_gear:{r:'küpa',pre:'Rüpü mew ',es:'Por el camino suele venir.',en:'It usually comes along the road.'},sg_shard:{r:'nagtu',pre:'Wenu mew ',es:'De arriba suele bajar.',en:'It usually comes down from above.'}});
if(typeof BEST!=='undefined')Object.assign(BEST,{
  ed_aeon:['Lo más viejo del día robado: una costra de piedra con musgo, una lanza y raíces. Cada tres rondas les tira una piedra a todos.','The oldest thing in the stolen day: a crust of mossy stone, a spear and roots. Every third round it hurls a stone at everyone.'],
  sg_gear:['Un reloj con patas y la cara vacía: el olvido le borró los números. Con sus pinzas agarra a quien te acompaña.','A clock on legs with an empty face: the forgetting wiped its numbers. Its pincers seize whoever is with you.'],
  sg_shard:['Un cuerpo de cristal con líneas de luz por dentro. Si lo partes a medias, sigue peleando en dos.','A body of crystal with lines of light inside. Break it halfway and it fights on as two.']});
{const _bt=bestTips;bestTips=function(t){const r=_bt.apply(this,arguments),T=ET[t]||{},es=[],en=[];
  if(T.aeon){es.push('trafo- le rompe la costra');en.push('trafo- breaks its crust')}
  if(T.gear){es.push('trana- lo bota de espaldas');en.push('trana- knocks it on its back')}
  if(T.shard){es.push('trafo- le pega el doble; a la mitad se parte en dos');en.push('trafo- hits it double; at half it splits in two')}
  if(!es.length)return r;if(!r)return{es:es.join(' · '),en:en.join(' · ')};
  return{es:r.es?r.es+' · '+es.join(' · '):es.join(' · '),en:r.en?r.en+' · '+en.join(' · '):en.join(' · ')}}}
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);if(B&&B.en)for(const e of B.en)if(e.t==='ed_aeon')e.armor=1;return r}}
{const _rd=kcRootDmg;kcRootDmg=function(r,targets,coll,kil){B.rmRoot=kil?null:r;
  if(r==='trana'&&!kil)for(const e of targets)if(e.t==='sg_gear'&&e.hp>0)e.topple=2;
  const x=_rd.apply(this,arguments);B.rmRoot=null;return x}}
{const _kh=kyHit;kyHit=function(e,d){if(e&&e.t==='sg_shard'&&B.rmRoot==='trafo')arguments[1]=d*2;return _kh.apply(this,arguments)}}
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{},pt=B.pt;
  if(T.aeon){e.ak=(e.ak||0)+1;if(e.ak%3)return false;
    hitP(e,1.1,{es:' arranca una piedra de su costra y se la tira a todos',en:' tears a stone from its crust and hurls it at everyone'});
    if(pt&&pt.hp>0){const k=Math.max(2,Math.round(T.atk*.8));pt.hp=Math.max(0,pt.hp-k);fx.push(pt.name+' también (−'+k+').');fxe.push(pt.name+' too (−'+k+').');hitsFx.push(()=>{pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')})}
    hitsFx.push(()=>{B.shake=8});return true}
  if(T.gear){if(e.topple>0){e.topple--;fx.push(e.label+' está de espaldas, pataleando: no se puede parar.');fxe.push(e.label+' lies on its back, legs kicking: it cannot get up.');return true}
    e.gk=(e.gk||0)+1;if(e.gk%2===0&&pt&&pt.hp>0&&!(pt.mute>0)){pt.mute=2;fx.push(e.label+' agarra a '+pt.name+' con las pinzas: por dos rondas no pueden hacer nada juntos (-ayu).');fxe.push(e.label+' seizes '+pt.name+' in its pincers: for two rounds you cannot do anything together (-ayu).');hitsFx.push(()=>{pt.hit=10;sfx('bad')});return true}
    return false}
  if(T.shard&&!e.split&&e.hp>2&&e.hp<=e.max/2&&B.en.length<4){e.split=1;const ne=mkEnemy('sg_shard');ne.hp=ne.max=Math.max(2,Math.round(e.hp));ne.split=1;e.max=e.hp;B.en.push(ne);relabel();
    fx.push(e.label+' se parte en dos con un chasquido de vidrio: ahora son dos.');fxe.push(e.label+' splits in two with a crack of glass: now there are two.');hitsFx.push(()=>sfx('enc'));return true}
  return _act.apply(this,arguments)}}
/* where they are met: the metro's regulars, and one band each on the avenue and in the market */
for(const id of ['kf_metro','kf_m1'])if(MAPS[id]&&MAPS[id].ents)for(const e of MAPS[id].ents)if(e.kind==='enemy'&&!e.boss&&e.party&&e.party.every(t=>t==='tromu'||t==='kuruf'))e.party=e.party.length>2?['sg_gear','sg_shard','sg_gear']:['sg_shard','sg_gear'];
for(const [id,x,y,pa] of [['kf_calle',14,8,['sg_gear']],['kf_feria',12,6,['sg_shard','sg_gear']]])if(MAPS[id]&&MAPS[id].ents)MAPS[id].ents.push({kind:'enemy',x,y,party:pa});

/* the eddy's battle backdrops, by place and hour (docs/Kuyfi_Mapu_remolino_arte_Gemini.docx): bg_ed_<lof|kelf>_<morning|noon|evening>;
   until they come, Game 1's field */
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);
  if(B&&M&&M.region==='eddy'&&typeof PBGI!=='undefined'){const k='ed_'+(CUR==='ed_kelf'?'kelf':'lof')+'_'+['morning','noon','evening'][rmPh()];if(PBGI[k])B.area=k}return r}}

/* the three stones of the story (Dec 17, Gemini; tools/kuyfi_eddy_stones.py -> RMSTONE): Antüray's pile and the eddy's
   mouth in the lof, the old count stone in the pasture. They stand on their sign tiles as objects (sorted with the
   people), drawn at 2x where the 2x landscape is on and at half size otherwise; the wooden sign post under them is left out. */
const RM_STONES={ed_lof:{'12,6':'pile','16,12':'mouth'},ed_kelf:{'30,11':'count'}};
const RMSI={};
function rmStoneCv(k){if(typeof RMSTONE==='undefined'||!RMSTONE[k])return null;let q=RMSI[k];
  if(!q){const im=new Image();im.src=RMSTONE[k];q=RMSI[k]={im,cv:null}}
  if(!q.im.complete||!q.im.naturalWidth)return null;
  if(!q.cv){const w=Math.ceil(q.im.naturalWidth/2),h=Math.ceil(q.im.naturalHeight/2),[cv,c]=mk(w,h);c.imageSmoothingEnabled=true;c.drawImage(q.im,0,0,w,h);cv._hd2=()=>q.im;q.cv=cv}
  return q.cv}
function rmStoneProps(){const st=M&&RM_STONES[CUR];if(!st||typeof PROPS==='undefined')return;
  for(const k in st){const cv=rmStoneCv(st[k]);if(!cv){setTimeout(()=>{if(RM_STONES[CUR]&&!PROPS.some(p=>p.rm))rmStoneProps()},300);return}}
  for(const k in st){const [x,y]=k.split(',').map(Number),cv=rmStoneCv(st[k]);PROPS.push({y:y+.9,cvs:cv,dx:x*T+8-(cv.width>>1),dy:y*T+15-cv.height,sh:[x*T+8,y*T+14,8,2],rm:1})}}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(RM_STONES[id])rmStoneProps();return r}}
{const _dc=dynCanvas;dynCanvas=function(ch,f){if(ch==='I'&&M&&RM_STONES[CUR]&&typeof RMSTONE!=='undefined'){if(!dynCanvas._blank){const [cv]=mk(16,16);dynCanvas._blank=cv}return dynCanvas._blank}return _dc.apply(this,arguments)}}

/* ============================================================
   THE -le- DISTRICT (Dec 17): ed_leuf, the river, west of the lof.
   The rule here: what you say something is doing right now (-le-) stays that way until night.
   - The ox in the ford never keeps still: it stands in the ford (witrale-), then lies down on the bank (kudu-), then
     stands again. Say what it is doing at the moment you speak and it stays that way for the rest of the loop: lying on
     the bank, the ford is free; standing in the ford, it blocks the way until the day starts over (edl_ox).
   - Across the river, the Keeper of Noon (rangiantü wekufü) holds the noon sun in the only gap between the trees.
     In battle it turns between holding the sun still (frozen: nothing gets through, unless you say it with -le-, Kimün
     «witraley», or break it with trafo-) and letting it blaze (a heavy blow, which rain from -pe halves, and which rain
     strikes double). Beaten: the gap opens to a piwke and the carved stone of noon.
   ============================================================ */
Object.assign(KYROWS,{"ed_leuf": ["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT", "T.......T......~~~~..............T", "T.......TT.....~~~~..............T", "T.C.....T.T....~~~~...\"..........T", "T.......T......~~~~.......F......T", "T....\"..T......~~~~..............T", "T.......T......~~~~..............T", "T.................................", "T.......T......~~~~..............T", "T..\"....T......~~~~.....\"........T", "T.......T...\"..~~~~..............T", "T...I...TT.....~~~~.........\"....T", "T.......T..T...~~~~..............T", "T.......T......~~~~..............T", "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"]});
kyMap('ed_leuf',Object.assign({},RM_OUT,{name:'Ellkachi Mapu · leufü',g:{es:'El río',en:'The river'},
  edges:{right:{to:'ed_lof',x:1,y:7},left:{req:'_never',reqMsg:RM_STUCK},up:{req:'_never',reqMsg:RM_STUCK},down:{req:'_never',reqMsg:RM_STUCK}},
  chests:{'2,3':'piwke'},signs:{'4,11':()=>rmNoonStone()},
  ents:[{id:'ed_ox',kind:'animal',look:'waka',x:16,y:7,still:1,fixed:1,talk:()=>rmOx()},
    {id:'ed_noon',kind:'enemy',x:8,y:7,party:['ed_noon'],fixed:1,mini:1,flag:'ed_noon_won',
      pre:[N('En el paso entre los árboles hay una figura alta y delgada, con los brazos alzados. Entre las manos sostiene un sol chico y blanco, y no lo suelta. A su alrededor es mediodía, aunque no lo sea.','In the gap between the trees stands a tall, thin figure with its arms raised. Between its hands it holds a small white sun, and it does not let go. Around it it is noon, even when it is not.'),
        L('Antüray','Rangiantü wekufü!','¡El que sostiene el mediodía!','The one who holds the noon!')],
      post:()=>{S.gold+=90;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('lvl');say([N('El sol chico se le cae de las manos y rueda por el pasto hasta apagarse. En el paso, por fin, la sombra de los árboles se mueve.','The small sun falls from its hands and rolls through the grass until it goes out. In the gap, at last, the shade of the trees moves.'),N('Noventa ngülliw y un lawen quedan donde estaba.','Ninety ngülliw and a lawen are left where it stood.')])}},
    {kind:'enemy',x:24,y:3,party:['ed_stop','ed_morning']},{kind:'enemy',x:27,y:11,party:['ed_late','ed_echo']},{kind:'enemy',x:4,y:6,party:['ed_rewind','ed_circle']}]}));
/* the ox: stands in the ford, lies on the bank, stands again; until -le- holds it */
const RM_OX={st:'witrale',t:0};
function rmOxPlace(){const e=ents.find(x=>x.id==='ed_ox');if(!e)return;const st=rmF().edl_ox||RM_OX.st,[x,y]=st==='kudule'?[14,6]:[16,7];
  if(e.x===x&&e.y===y)return;if(P.x===x&&P.y===y)return;e.x=x;e.y=y;e.fx=x;e.fy=y;e.ox=x;e.oy=y}
setInterval(()=>{try{if(CUR!=='ed_leuf'||mode!=='map'||active||rmF().edl_ox)return;RM_OX.st=RM_OX.st==='witrale'?'kudule':'witrale';rmOxPlace()}catch(e){}},2600);
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(id==='ed_leuf')rmOxPlace();return r}}
function rmOx(){const F=rmF(),st=F.edl_ox||RM_OX.st,lying=st==='kudule';
  const look=N(lying?'El buey está echado en la orilla, mascando, con las patas dobladas.':'El buey está parado en medio del vado, con el agua hasta las rodillas, mirando a ninguna parte.',lying?'The ox is lying on the bank, chewing, legs folded.':'The ox is standing in the middle of the ford, water up to its knees, looking at nothing.');
  if(F.edl_ox)return say([look,N('Se queda así, tal como lo dijiste. No se va a mover hasta que el día vuelva a empezar.','It stays like that, just as you said. It will not move until the day starts over.')]);
  if(!F.ed_met)return say([look]);
  const h=!!S.hints,opts=[['Witraley ti waka','Está parado el buey.','The ox is standing.'],['Kuduley ti waka','Está echado el buey.','The ox is lying down.'],['Witrakey ti waka','Suele estar parado el buey.','The ox usually stands.'],['Kuduleymi ti waka','(-ymi: tú)','(-ymi: you)']];
  say([look],()=>choose({m:'___',es:'¿Qué dices de lo que está haciendo ahora? (-le-)',en:'What do you say about what it is doing right now? (-le-)'},kyShuf(opts).map(o=>({m:o[0],v:o[0],g:h?o[S.gloss==='en'?2:1]:''})).concat([{m:S.gloss==='en'?'Not now':'Ahora no',v:'x'}]),v=>{
    if(!v||v==='x')return;const o=opts.find(x=>x[0]===v);
    if(/key /.test(v)){sfx('bad');return say([N('-ke- dice lo que suele hacer, su costumbre. Aquí se trata de lo que está haciendo ahora: -le-.','-ke- says what it usually does, its habit. Here it is about what it is doing right now: -le-.')],rmOx)}
    if(/leymi/.test(v)){sfx('bad');return say([N('-leymi le habla a él: «tú estás...». Dilo de él, para que el día lo oiga: -ley.','-leymi speaks to it: "you are...". Say it about it, so the day can hear it: -ley.')],rmOx)}
    const said=/^Kudu/.test(v)?'kudule':'witrale',now=rmF().edl_ox||RM_OX.st;
    if(said!==now){sfx('bad');return say([L(S.name,v+'.',o[1],o[2]),N('Míralo otra vez: no es eso lo que está haciendo ahora.','Look again: that is not what it is doing right now.')])}
    rmF().edl_ox=said;if(said==='kudule')rmF().ed_le_ox=1;persist();sfx('ok');rmOxPlace();
    say([L(S.name,v+'.',o[1],o[2]),said==='kudule'?N('El buey se queda echado en la orilla, tal como lo dijiste. El vado queda libre, hasta que vuelva a empezar el día.','The ox stays lying on the bank, just as you said. The ford is free, until the day starts over.'):
      N('El buey se queda parado en medio del vado, tal como lo dijiste. Hoy ya no se mueve de ahí. (Mañana, que es hoy otra vez, podrás decirlo en otro momento.)','The ox stays standing in the middle of the ford, just as you said. It will not move from there today. (Tomorrow, which is today again, you can say it at another moment.)')])},true))}
function rmNoonStone(){say([N('Una piedra tallada, gastada: un sol con los rayos rectos, sin sombra debajo. Abajo, rayado:','A worn carved stone: a sun with straight rays, no shadow beneath it. Below, scratched:'),
  L('','Witraley ti antü.','El sol está parado.','The sun is standing still.'),
  N('Alguien vio esto antes que tú: el día que el sol se quedó quieto en el mediodía.','Someone saw this before you: the day the sun stood still at noon.')])}
/* the Keeper of Noon in battle */
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);if(B&&B.en)for(const e of B.en)if(e.t==='ed_noon'){e.frozen=1;e.armor=1}return r}}
{const _ns=kyNowState;kyNowState=function(e){if(e&&e.t==='ed_noon'&&e.frozen){e.kimT=B.turn;return'witrale'}return _ns.apply(this,arguments)}}
{const _kh=kyHit;kyHit=function(e,d,fx,fxe){if(e&&e.t==='ed_noon'&&e.frozen&&e.armor&&e.kimT===B.turn){e.armor=0;
    fx.push('Al nombrar que está quieto, el sol se le resbala de las manos un momento: ahora sí le llegan los golpes.');fxe.push('As you name it standing still, the sun slips in its hands for a moment: now the blows reach it.')}
  if(e&&e.t==='ed_noon'&&!e.frozen&&B.wx&&B.wx.k==='mawun'&&B.rmWxHit)arguments[1]=d*2;return _kh.apply(this,arguments)}}
{const _wx=kcWxHit;kcWxHit=function(k){B.rmWxHit=1;try{return _wx.apply(this,arguments)}finally{B.rmWxHit=0}}}
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){if(e.t!=='ed_noon')return _act.apply(this,arguments);e.nk=(e.nk||0)+1;
  if(e.nk%2===0){e.frozen=1;e.armor=1;fx.push(e.label+' alza el sol y se queda quieto: todo se detiene a su alrededor, y nada lo atraviesa.');fxe.push(e.label+' raises the sun and stands still: everything around it stops, and nothing gets through.');hitsFx.push(()=>{B.flash=8});return true}
  e.frozen=0;e.armor=0;const rain=B.wx&&B.wx.k==='mawun';
  hitP(e,rain?.6:1.6,rain?{es:' deja arder el sol, pero la lluvia lo apaga a medias',en:' lets the sun blaze, but the rain half puts it out'}:{es:' deja arder el sol sobre ustedes',en:' lets the sun blaze down on you'});hitsFx.push(()=>{B.flash=14;B.shake=6});return true}}
if(typeof BEST!=='undefined')BEST.ed_noon=['El que sostiene el sol del mediodía. Cuando lo alza, se queda quieto y nada lo atraviesa; cuando lo deja arder, quema.','The one who holds the noon sun. When it raises it, it stands still and nothing gets through; when it lets it blaze, it burns.'];

/* ============================================================
   THE -a-, -rke- AND -we- DISTRICTS (Dec 17)
   - ed_lafk, the lake (north, -a-): the boatman mends his nets and says he will go fishing; he never does, and no one
     ever says they will come. Tell him, with -a- and an hour, when you will come (in an earlier part of the day), and at
     that hour he waits at the jetty with his canoe (edl_boat). On the island: an old woman who remembers when things
     ended, and teaches -we- (ed_we): what is already done stays done when the day starts over. Then «Puwwey ti wampo»
     seals the crossing (ed_boat_sealed): from then on the canoe always waits.
   - ed_pilla, the old road (south, -rke-): a grandmother tells of a path behind the trees that no one sees anymore.
     Repeat it with -rke- (what they say was) and the path is there for the loop (edl_path); «Deumawey ti rüpü» seals it
     (ed_path_sealed). Behind: a piwke, the carved stone of the lost day, and Rakikurafe, the counter of days.
   - -we- in battle (Newen, «Afwey ti antü», 1 newen): the last blows the party took are already over (healed back),
     once per fight; against Rakikurafe, every round, it stops its count and a stone falls from it.
   ============================================================ */
Object.assign(KYROWS,{"ed_lafk": ["TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT", "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T", "T~~~~~~~~~~~.........~~~~~~~~~~~~T", "T~~~~~~~~~~........C..~~~~~~~~~~~T", "T~~~~~~~~~~..I........~~~~~~~~~~~T", "T~~~~~~~~~~~.........~~~~~~~~~~~~T", "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T", "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T", "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T", "T~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~T", "T.T............................T.T", "T..\"......................\"......T", "TT...F..\".......................TT", "T............................\"...T", "TTTTTTTTTTTTTTTT.TTTTTTTTTTTTTTTTT"], "ed_pilla": ["TTTTTTTTTTTTTTTT.TTTTTTTTTTTTTTTTT", "T...................TTT..........T", "T...................TTT..........T", "T...................TTT..........T", "T.......RRR.........TTT..\"....I..T", "T.......RRR.........TTT..........T", "T...................TTT..........T", "T...................TTT..........T", "T...................TTT..........T", "T...\"...............TTT....C.....T", "T...................TTT..........T", "T..F.........\"......TTT......\"...T", "T.....\".............TTT..........T", "T...................TTT..........T", "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"], "ed_pilla_open": ["TTTTTTTTTTTTTTTT.TTTTTTTTTTTTTTTTT", "T...................TTT..........T", "T...................TTT..........T", "T...................TTT..........T", "T.......RRR.........TTT..\"....I..T", "T.......RRR.........TTT..........T", "T...................TTT..........T", "T................................T", "T...................TTT..........T", "T...\"...............TTT....C.....T", "T...................TTT..........T", "T..F.........\"......TTT......\"...T", "T.....\".............TTT..........T", "T...................TTT..........T", "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"]});
kyMap('ed_lafk',Object.assign({},RM_OUT,{name:'Ellkachi Mapu · lafken',g:{es:'La laguna',en:'The lake'},
  edges:{down:{to:'ed_lof',x:16,y:1},left:{req:'_never',reqMsg:RM_STUCK},right:{req:'_never',reqMsg:RM_STUCK},up:{req:'_never',reqMsg:RM_STUCK}},
  chests:{'19,3':'piwke'},signs:{'13,4':()=>rmLakeStone()},
  ents:[{id:'ed_boatman',kind:'npc',look:'fisher',x:24,y:11,dir:'down',fixed:1,when:()=>!rmBoatHere(),talk:()=>rmBoatman(),bub:['Challwaan...']},
    {id:'ed_boat',kind:'npc',look:'fisher',x:16,y:10,dir:'up',fixed:1,when:()=>rmBoatHere(),talk:()=>rmCross(true),bub:['Amuayu!']},
    {id:'ed_boat2',kind:'npc',look:'fisher',x:16,y:5,dir:'down',fixed:1,talk:()=>rmCross(false)},
    {id:'ed_papay',kind:'npc',look:'elder2',x:15,y:3,dir:'down',fixed:1,talk:()=>rmPapay()},
    {kind:'enemy',x:8,y:11,party:['ed_dusk','ed_late']},{kind:'enemy',x:28,y:12,party:['ed_aeon','ed_echo']}]}));
const RM_PILLA_ROWS={closed:KYROWS.ed_pilla,open:KYROWS.ed_pilla_open};
kyMap('ed_pilla',Object.assign({},RM_OUT,{name:'Ellkachi Mapu · kuyfi rüpü',g:{es:'El camino viejo',en:'The old road'},
  edges:{up:{to:'ed_lof',x:16,y:13},left:{req:'_never',reqMsg:RM_STUCK},right:{req:'_never',reqMsg:RM_STUCK},down:{req:'_never',reqMsg:RM_STUCK}},
  chests:{'27,9':'piwke'},signs:{'30,4':()=>rmLostDayStone()},
  ents:[{id:'ed_kuse',kind:'npc',look:'elder',fem:1,x:9,y:7,dir:'down',fixed:1,talk:()=>rmKuse(),bub:['Kuyfi mew...']},
    {id:'ed_counter',kind:'enemy',x:27,y:7,party:['ed_counter'],fixed:1,mini:1,flag:'ed_counter_won',when:()=>!!rmF().ed_we,
      pre:[N('En el claro, sentado entre montones de piedras chicas, hay algo hecho de piedras: grande, encorvado, con dos brazos largos. Pone una piedra sobre otra, y otra, y otra. Las piedras de Antüray.','In the clearing, sitting among heaps of small stones, is something made of stones: big, hunched, with two long arms. It puts one stone on another, and another, and another. Antüray\'s stones.'),
        N('Cada vez que pone una, el aire se aclara como a la mañana.','Each time it puts one down, the air brightens as in the morning.')],
      post:()=>{S.gold+=100;persist();sfx('lvl');say([N('Rakikurafe se desarma en un montón de piedras chicas, todas iguales. Ya no cuenta. Por primera vez, la luz del claro sigue bajando hacia la tarde.','Rakikurafe falls apart into a heap of small stones, all alike. It no longer counts. For the first time, the light in the clearing keeps sinking toward the evening.'),N('Cien ngülliw entre las piedras.','A hundred ngülliw among the stones.')])}},
    {kind:'enemy',x:12,y:3,party:['ed_rumor','ed_stop']},{kind:'enemy',x:5,y:12,party:['ed_rewind','ed_rumor']},{kind:'enemy',x:28,y:12,party:['ed_circle','ed_aeon']}]}));
const rmPathOpen=()=>!!(rmF().edl_path||rmF().ed_path_sealed);
{const _lm=loadMap;loadMap=function(id){if(id==='ed_pilla'){const R=rmPathOpen()?RM_PILLA_ROWS.open:RM_PILLA_ROWS.closed;MAPS.ed_pilla.rows=R}return _lm.apply(this,arguments)}}

/* the lake: the boatman, -a-, and the island */
const rmBoatHere=()=>{const F=rmF();return !!(F.ed_boat_sealed||(F.edl_boat&&rmPh()===F.edl_boat-1))};
function rmBoatman(){const F=rmF(),ph=rmPh();
  const l=[L('Challwafe','Challwaan...','Voy a pescar...','I am going fishing...'),N('Un hombre remienda una red sentado junto a su canoa. Dice que va a pescar, y lo dice como si ya hubiera ido. Pero no se mueve.','A man mends a net sitting beside his canoe. He says he is going fishing, and he says it as if he had already gone. But he does not move.')];
  if(F.edl_boat)return say(l.concat([N('«Me dijiste que ibas a venir '+RM_PH[F.edl_boat-1][1]+'. Ahí voy a estar, en el muelle.»','"You told me you would come '+RM_PH[F.edl_boat-1][2]+'. I will be there, at the jetty."')]));
  if(!F.ed_met)return say(l);
  if(ph===2)return say(l.concat([N('«Ya es tarde para llevar a nadie. Si me dices temprano que vas a venir, te espero.»','"It is too late to take anyone now. If you tell me early that you will come, I will wait for you."')]));
  const h=!!S.hints,later=RM_PH.slice(ph+1),opts=[];
  for(const [i,q] of later.entries()){const name=q[0].replace(' ','')==='konünantü'?'Konün antü':q[0][0].toUpperCase()+q[0].slice(1);opts.push([name+' mew küpaan','Vendré '+q[1]+'.','I will come '+q[2]+'.',ph+1+i])}
  const nm=opts[0][0].split(' mew')[0];opts.push([nm+' mew küpan','(-n: vine, vengo)','(-n: I came, I come)',-1],[nm+' mew küpaymi','(-ymi: tú)','(-ymi: you)',-2]);
  say(l.concat([N('«¿Tú? ¿Cuándo?»','"You? When?"')]),()=>choose({m:'___',es:'Dile cuándo vas a venir (-a-: lo que será).',en:'Tell him when you will come (-a-: what will be).'},kyShuf(opts).map(o=>({m:o[0],v:o[0],g:h?o[S.gloss==='en'?2:1]:''})).concat([{m:S.gloss==='en'?'Not now':'Ahora no',v:'x'}]),v=>{
    if(!v||v==='x')return;const o=opts.find(x=>x[0]===v);
    if(o[3]===-1){sfx('bad');return say([N('-n dice lo que hiciste o haces. Lo que todavía no pasa se dice con -a-: küpaan.','-n says what you did or do. What has not happened yet is said with -a-: küpaan.')],rmBoatman)}
    if(o[3]===-2){sfx('bad');return say([N('-ymi dice que vendrá él. Vas a venir tú: küpa-a-n.','-ymi says he will come. You are the one who will come: küpa-a-n.')],rmBoatman)}
    F.edl_boat=o[3]+1;persist();sfx('ok');
    say([L(S.name,v+'.',o[1],o[2]),L('Challwafe','May.','Sí.','Yes.'),N('El balsero te mira como si fuera la primera vez en mucho tiempo que alguien le dice algo que todavía no pasó. «Entonces te espero en el muelle '+RM_PH[o[3]][1]+'.»','The boatman looks at you as if it were the first time in a long while that someone told him something that has not happened yet. "Then I will wait for you at the jetty '+RM_PH[o[3]][2]+'."')])},true))}
function rmCross(go){const F=rmF();
  if(go)return say([L('Challwafe','Amuayu!','¡Vamos, tú y yo!','Let\'s go, you and I!'),N('Suben a la canoa y cruzan la laguna, sin viento, sobre un agua que no se mueve.','You get into the canoe and cross the lake, with no wind, over water that does not move.')],()=>loadMap('ed_lafk',16,5));
  const opts=[{m:S.gloss==='en'?'Back to the shore':'Volver a la orilla',v:'back'}];
  if(F.ed_we&&!F.ed_boat_sealed)opts.unshift({m:'Puwwey ti wampo',g:S.gloss==='en'?'the canoe has already arrived: seal the crossing as done':'la canoa ya llegó: deja el cruce como hecho',v:'seal'});
  choose({m:'Wampo',es:'La canoa espera en la orilla de la isla.',en:'The canoe waits at the island\'s shore.'},opts.concat([{m:S.gloss==='en'?'Stay':'Quedarme',v:'x'}]),v=>{
    if(v==='seal'){F.ed_boat_sealed=1;persist();sfx('lvl');return say([L(S.name,'Puwwey ti wampo.','La canoa ya llegó.','The canoe has already arrived.'),N('Lo que ya llegó, ya llegó: ni la noche lo deshace. Desde ahora la canoa siempre espera en el muelle, a cualquier hora, en cualquier vuelta del día.','What has already arrived has arrived: not even the night undoes it. From now on the canoe always waits at the jetty, at any hour, on any turn of the day.')])}
    if(v==='back')say([N('Cruzan de vuelta.','You cross back.')],()=>loadMap('ed_lafk',16,11))},true)}
function rmPapay(){const F=rmF();
  if(F.ed_we)return say([L('Papay','Deuma afi tañi antü.','Mi día ya terminó.','My day is already over.'),N('«Lo que ya está hecho, ya está hecho: -we-. Ciérralo así, y la noche no te lo quita. Y en la pelea, lo que ya te pegaron ya pasó.»','"What is already done is done: -we-. Seal it like that, and the night will not take it from you. And in a fight, what has already struck you is already past."')]);
  F.ed_we=1;persist();sfx('lvl');
  say([N('En la isla vive una mujer muy vieja, sola, sentada frente al agua. No repite nada. Es la única persona de Ellkachi Mapu que no está atrapada en la mañana.','On the island lives a very old woman, alone, sitting facing the water. She repeats nothing. She is the only person in Ellkachi Mapu who is not caught in the morning.'),
    L('Papay','Küpaymi. Kümey.','Viniste. Qué bueno.','You came. Good.'),
    N('«Yo vine a esta isla antes de que robaran el día, y aquí me quedé. Por eso me acuerdo de cuando las cosas terminaban. Ellos dicen lo que es; yo todavía sé decir lo que ya fue: -we-. Deumawey: ya está hecho. Puwwey: ya llegó. Afwey: ya se acabó.»','"I came to this island before the day was stolen, and here I stayed. That is why I remember when things used to end. They say what is; I still know how to say what is already over: -we-. Deumawey: it is already done. Puwwey: it has already arrived. Afwey: it is already over."'),
    N('«Lo que digas con -we- se queda hecho, aunque el día vuelva a empezar. Y en las peleas, «Afwey ti antü», el día ya se acabó: lo que te pegaron ya pasó.»','"Whatever you say with -we- stays done, even when the day starts over. And in fights, «Afwey ti antü», the day is already over: what struck you is already past."'),
    N('Aprendiste -we-. En las peleas está en «Newen». Y la canoa, el sendero: lo que abras, ahora puedes dejarlo hecho.','You learned -we-. In fights it is under «Newen». And the canoe, the path: whatever you open, you can now leave done.')])}
function rmLakeStone(){say([N('Una piedra tallada en la orilla de la isla: una canoa, y encima un sol que todavía no salió, dibujado con puntos.','A carved stone on the island\'s shore: a canoe, and above it a sun that has not risen yet, drawn in dots.'),
  L('','Wüla küpaay.','Después vendrá.','It will come later.'),N('Lo que será: alguien lo talló aquí antes de que se perdiera.','What will be: someone carved it here before it was lost.')])}

/* the old road: -rke- opens the path; -we- keeps it */
function rmKuse(){const F=rmF();
  const l=[L('Kuse','Kuyfi mew...','Antes...','Long ago...'),N('Una abuela sentada a la puerta de su ruka mira hacia los árboles. «Antes había un sendero por ahí, entre los árboles, hasta el claro donde Antüray juntaba sus piedras. Eso decían. Yo nunca lo vi.»','A grandmother sitting at the door of her ruka looks toward the trees. "There used to be a path there, between the trees, to the clearing where Antüray kept her stones. That is what they said. I never saw it."')];
  if(rmPathOpen())return say(l.concat([N(F.ed_path_sealed?'El sendero sigue ahí, hecho. La abuela no deja de mirarlo.':'El sendero está ahí, por esta vuelta del día. La abuela lo mira como a algo que le contaron de niña.',F.ed_path_sealed?'The path is still there, made. The grandmother cannot stop looking at it.':'The path is there, for this turn of the day. The grandmother looks at it like something she was told about as a girl.')]));
  if(!F.ed_met)return say(l);
  const h=!!S.hints,opts=[['Mülerkey kiñe rüpü','Dicen que hay un sendero.','They say there is a path.'],['Müley kiñe rüpü','Hay un sendero.','There is a path.'],['Müleay kiñe rüpü','Habrá un sendero.','There will be a path.'],['Mülekey kiñe rüpü','Suele haber un sendero.','There usually is a path.']];
  say(l,()=>choose({m:'___',es:'Repite lo que cuenta: no lo viste, te lo contaron (-rke-).',en:'Repeat what she tells: you did not see it, you were told (-rke-).'},kyShuf(opts).map(o=>({m:o[0],v:o[0],g:h?o[S.gloss==='en'?2:1]:''})).concat([{m:S.gloss==='en'?'Not now':'Ahora no',v:'x'}]),v=>{
    if(!v||v==='x')return;const o=opts.find(x=>x[0]===v);
    if(v!=='Mülerkey kiñe rüpü'){sfx('bad');return say([L(S.name,v+'.',o[1],o[2]),N(/ay /.test(v)?'-a- dice lo que será. Esto es lo que dicen que fue: -rke-.':/key /.test(v)&&!/rkey/.test(v)?'-ke- dice una costumbre. Esto es lo que te contaron: -rke-.':'Así lo dices como si lo hubieras visto. No lo viste: te lo contaron. -rke-.',/ay /.test(v)?'-a- says what will be. This is what they say was: -rke-.':/key /.test(v)&&!/rkey/.test(v)?'-ke- says a habit. This is what you were told: -rke-.':'That says it as if you had seen it. You did not: you were told. -rke-.')],rmKuse)}
    F.edl_path=1;persist();sfx('lvl');
    say([L(S.name,v+'.',o[1],o[2]),N('Lo dices tal como lo contó la abuela. Entre los árboles, pálido como un recuerdo, aparece un sendero.','You say it just as the grandmother told it. Between the trees, pale as a memory, a path appears.')],()=>loadMap('ed_pilla',P.x,P.y,true))},true))}
{const _int=interact;interact=function(){
  if(CUR==='ed_pilla'&&rmF().edl_path&&!rmF().ed_path_sealed&&rmF().ed_we&&P.y===7&&P.x>=19&&P.x<=23){
    return choose({m:'Kuyfi rüpü',es:'El sendero de lo que dicen que fue. Esta noche se va a borrar.',en:'The path of what they say was. Tonight it will fade.'},[{m:'Deumawey ti rüpü',g:S.gloss==='en'?'the path is already made: seal it as done':'el sendero ya está hecho: déjalo como hecho',v:'seal'},{m:S.gloss==='en'?'Not now':'Ahora no',v:'x'}],v=>{
      if(v!=='seal')return;rmF().ed_path_sealed=1;persist();sfx('lvl');say([L(S.name,'Deumawey ti rüpü.','El sendero ya está hecho.','The path is already made.'),N('El sendero deja de ser pálido. Ya está hecho: la noche no lo va a borrar.','The path stops being pale. It is already made: the night will not erase it.')])},true)}
  return _int.apply(this,arguments)}}
function rmLostDayStone(){say([N('Una piedra tallada en el claro: el lof entero, chiquito, y encima una mano que lo levanta del suelo, como se saca una piedra de un río.','A carved stone in the clearing: the whole lof, tiny, and above it a hand lifting it off the ground, the way you take a stone out of a river.'),
  L('','Kiñe antü ñamürkey.','Dicen que un día se perdió.','They say a day was lost.'),N('Abajo, más chico, un sol con los rayos a medio tallar.','Below, smaller, a sun with its rays half carved.')])}

/* -we- in battle: «Afwey ti antü» (Newen) */
{const _pre=kyEnemyPre;kyEnemyPre=function(){if(B){B.rmH0=S.hp;B.rmP0=B.pt?B.pt.hp:null}return _pre.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.rmH0!=null){B.rmLoss={h:Math.max(0,B.rmH0-S.hp),p:B.pt&&B.rmP0!=null?Math.max(0,B.rmP0-B.pt.hp):0}}return r}}
{const _no=kcNewenOpts;kcNewenOpts=function(en){const o=_no.apply(this,arguments);const F=S.flags||{};
  if(F.ed_we){const cnt=B&&B.en&&B.en.some(e=>e.t==='ed_counter'&&!e.dead);const used=B&&B.rmWeUsed&&!cnt;
    o.push({m:'-we- · Afwey ti antü',g:used?(en?'already said in this fight':'ya lo dijiste en esta pelea'):kmSp(1,en)||(cnt?(en?'the day is already over: the counter loses a stone · 1 newen':'el día ya se acabó: el contador pierde una piedra · 1 newen'):(en?'the last blows are already past: they heal back · once per fight · 1 newen':'los últimos golpes ya pasaron: se curan · 1 vez por pelea · 1 newen')),v:'kywe',dis:!!used||(S.sp||0)<1})}
  return o}}
{const _nw=kcNewen;kcNewen=function(){const en=S.gloss==='en';
  if(!(S.flags&&S.flags.ed_we))return _nw.apply(this,arguments);
  choose({es:'Newen: '+(S.sp||0)+'/'+SPMAX+'. Cada orden bien dicha carga uno.',en:'Newen: '+(S.sp||0)+'/'+SPMAX+'. Every order said right charges one.'},kcNewenOpts(en).concat([{m:en?'Back':'Volver',v:'x'}]),v=>{
    if(v==='kywe')return rmWe();
    if(v==='kypif'&&typeof rmPif==='function')return rmPif();
    if(!v||v==='x')return kcTop();
    /* everything else as before: hand the choice back to the original menu's handler */
    const o=kcNewenOpts(en).find(x=>x.v===v);if(!o)return kcTop();
    if(v==='pe')return kyPickWx();if(v==='kya')return kyPickPromise();if(v==='kim')return kyPickKnow();if(v==='kychi')return kyPickSolo();
    if(v.startsWith('sp_')){const k=v.slice(3);if(k==='wino'){const al=aliveE();if(al.length===1)return doSpecial(k,al[0]);
        return choose({es:'¿A cuál?',en:'Which one?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return kcNewen();doSpecial(k,B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
      return doSpecial(k)}
    kcTop()},true)}}
function rmWe(){const pt=B.pt,fx=[],fxe=[];kmCost(1);
  const head=L(S.name,'Afwey ti antü!','¡El día ya se acabó!','The day is already over!');head.fx=()=>{sfx('heal');B.flash=10};
  const ctr=B.en.find(e=>e.t==='ed_counter'&&!e.dead&&e.hp>0);
  if(ctr){ctr.weT=B.turn+1;const d=Math.round(ctr.max*.14);kyHit(ctr,d,fx,fxe);fx.push('Rakikurafe se queda con la piedra en la mano: si el día ya se acabó, no hay nada que contar. La piedra se le cae.');fxe.push('Rakikurafe is left holding the stone: if the day is already over, there is nothing to count. The stone falls from it.');
    const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;return kyAfterHits([head,eff])}
  B.rmWeUsed=1;const L0=B.rmLoss||{h:0,p:0};S.hp=Math.min(maxHP(),S.hp+L0.h);if(pt&&L0.p)pt.hp=Math.min(pt.max,pt.hp+L0.p);
  fx.push(L0.h||L0.p?'Lo que les pegaron ya pasó: vuelven '+L0.h+(pt&&L0.p?' a ti y '+L0.p+' a '+pt.name:'')+'.':'No hay nada que deshacer todavía: nadie te ha pegado.');
  fxe.push(L0.h||L0.p?'What struck you is already past: '+L0.h+' comes back to you'+(pt&&L0.p?' and '+L0.p+' to '+pt.name:'')+'.':'There is nothing to undo yet: no one has struck you.');
  say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
/* Rakikurafe, the counter of days: each round it counts one more stone and heals, unless the day is already over */
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){if(e.t!=='ed_counter')return _act.apply(this,arguments);
  e.ct=(e.ct||0)+1;
  if(e.weT===B.turn){fx.push(e.label+' busca otra piedra para contar, y no encuentra ninguna.');fxe.push(e.label+' reaches for another stone to count, and finds none.');hitP(e,.8,{es:' golpea con el puño de piedra',en:' strikes with its fist of stone'});return true}
  const k=Math.min(e.max-e.hp,14);e.hp+=k;fx.push(e.label+' pone una piedra más ('+e.ct+'): el día vuelve a la mañana'+(k?' (+'+k+')':'')+'.');fxe.push(e.label+' puts down one more stone ('+e.ct+'): the day goes back to morning'+(k?' (+'+k+')':'')+'.');
  if(k)hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+k,'#a8f0c0')});hitP(e,1,{es:' golpea con el puño de piedra',en:' strikes with its fist of stone'});return true}}
if(typeof BEST!=='undefined'){BEST.ed_counter=['Hecho de las piedras de Antüray. Cada ronda pone una más y el día vuelve a la mañana: se cura. Dile que el día ya se acabó.','Made of Antüray\'s stones. Each round it puts down one more and the day goes back to morning: it heals. Tell it the day is already over.']}

/* ============================================================
   KUYFI MAPU · THE HEART OF THE EDDY (Dec 17)
   Design: docs/Kuyfi_Mapu_remolino_diseno.docx, sections 3, 6 and 7.
   - The gathering. Once Rakikurafe is beaten (ed_counter_won), the four people of the lof can be brought to the trawün,
     each held back by a different piece of time: the lonko cannot say what will be (-a-), the weaver's poncho is never
     done (-we-), the cook has forgotten that people used to come (-ke-), and Antüray never saw a gathering and has only
     been told of one (-rke-). Each, once said, stays (ed_h_*). At evening they stand round the kütral.
   - Ñamlu antü, the lost day, rises in the middle of the field: three forms, one for each kind of time.
       past (ed_heart0)    winds itself back each round, like the Rewinder; sickness (kutrantu-) or its habit (-ke-) stops it
       present (ed_heart1) stopped in the now: a barrier that only saying what it is doing (-le-, in Kimün) opens
       future (ed_heart2)  shows every blow a round ahead, then strikes the whole party; a pending promise (-a-) halves it
     Its last question, from Antüray: what would have happened, answered with -afu-.
   - The trawün: the lonko hands on the words; the lof hands on two Trawün words, «Amuleyu tayu ülkantuael» and
     «Amuleyu tayu kewael» (amule-: keep on; three rounds of it; Brandon, 17 Dec:
     -ke- is a habit, not 'keep doing'); the eighth carving; and Antüray's kura pifilka, the stone whistle of the gathering,
     which strikes with time: the blows of the last round land again (Newen, 2 newen, once per fight). ed_done.
   Forms for Brandon's review: docs/review.md, "Time eddy: the heart".
   ============================================================ */
const RM_WHO=['lonko','weaver','cook','anturay'];
const rmGathered=()=>RM_WHO.every(k=>rmF()['ed_h_'+k]);
const rmGatherEve=()=>!!(rmF().ed_counter_won&&rmGathered()&&rmPh()===2);

/* ---------- the creature: three forms ---------- */
Object.assign(ET,{
  ed_heart0:{name:'ñamlu antü',hp:150,atk:14,xp:0,gold:[0,0],bs:108,mini:true,heart:0},
  ed_heart1:{name:'ñamlu antü',hp:150,atk:14,xp:0,gold:[0,0],bs:108,mini:true,heart:1},
  ed_heart2:{name:'ñamlu antü',hp:160,atk:15,xp:420,gold:[160,160],bs:108,mini:true,heart:2}});
Object.assign(KY_HABIT,{
  ed_heart0:{r:'wüño',pre:'Puliwen mew ',es:'A la mañana suele volver.',en:'It usually goes back to the morning.'},
  ed_heart1:{r:'witrale',pre:'Rangiantü mew ',es:'Al mediodía suele estar parado.',en:'At noon it usually stands still.'},   /* witralekey (Brandon, 17 Dec) */
  ed_heart2:{r:'küpa',pre:'Wüle mew ',es:'Mañana suele venir.',en:'It usually comes tomorrow.'}});
if(typeof BEST!=='undefined')Object.assign(BEST,{
  ed_heart0:['El día robado, enrollado en espiral, con todo lo que fue: jarras, piedras, palos de cuenta. Cada ronda se rebobina.','The stolen day, wound into a spiral, with everything that was: jugs, stones, counting sticks. Each round it winds itself back.'],
  ed_heart1:['El día robado, dorado y quieto: el ahora. Nada lo atraviesa mientras nadie diga lo que está haciendo.','The stolen day, golden and still: the now. Nothing gets through while no one says what it is doing.'],
  ed_heart2:['El día robado, oscuro y lleno de estrellas: lo que será. Ve cada golpe una ronda antes, y después les pega a todos.','The stolen day, dark and full of stars: what will be. It sees every blow a round ahead, then strikes you all.']});
{const _bt=bestTips;bestTips=function(t){const r=_bt.apply(this,arguments),T=ET[t]||{};if(T.heart==null)return r;
  const tip=[['kutrantu- o su costumbre (-ke-) no lo dejan rebobinarse','kutrantu- or its habit (-ke-) keep it from winding back'],
    ['di lo que está haciendo ahora (-le-, en Kimün): solo eso lo abre','say what it is doing right now (-le-, in Kimün): only that opens it'],
    ['una promesa (-a-) pendiente le quita la mitad al golpe que ve venir','a pending promise (-a-) takes half off the blow it sees coming']][T.heart];
  if(!r)return{es:tip[0],en:tip[1]};return{es:(r.es?r.es+' · ':'')+tip[0],en:(r.en?r.en+' · ':'')+tip[1]}}}

/* present: the barrier of the now (seals: a blow gets 2 through at most); -le- breaks it for good */
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);if(B&&B.en)for(const e of B.en)if(e.t==='ed_heart1')e.seals=['witrale'];return r}}
{const _ns=kyNowState;kyNowState=function(e){if(e&&e.t==='ed_heart1'&&e.seals&&e.seals.length){e.kimT=B.turn;return'witrale'}return _ns.apply(this,arguments)}}
{const _kh=kyHit;kyHit=function(e,d,fx,fxe){if(e&&e.t==='ed_heart1'&&e.seals&&e.seals.length&&e.kimT===B.turn){e.seals=[];
    fx.push('Al nombrar que está quieto, el ahora se le quiebra como escarcha: ya nada lo protege.');fxe.push('As you name it standing still, the now cracks off it like frost: nothing protects it any more.')}
  return _kh.apply(this,arguments)}}
/* past: it winds itself back */
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.en)for(const e of B.en)if(e.t==='ed_heart0')e.h0=e.hp;return r}}
{const _pre=kyEnemyPre;kyEnemyPre=function(fx,fxe,hitsFx){const r=_pre.apply(this,arguments);if(!B||!B.en)return r;
  for(const e of aliveE())if(e.t==='ed_heart0'&&e.hp>0&&e.h0!=null&&e.hp<e.h0){
    if(e.sick>0||e.read>0){fx.push(e.label+' intenta volver a la mañana, pero '+(e.sick>0?'está enfermo':'ya le conoces la costumbre')+': no puede.');fxe.push(e.label+' tries to go back to the morning, but '+(e.sick>0?'it is sick':'you know its habit')+': it cannot.')}
    else{const k=Math.ceil((e.h0-e.hp)/2);e.hp+=k;fx.push(e.label+' vuelve a la mañana: la mitad de lo que perdió se le enrolla de nuevo (+'+k+').');fxe.push(e.label+' goes back to the morning: half of what it lost winds back onto it (+'+k+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+k,'#a8f0c0')})}}
  /* the eddy's reward: amule- (keep on) with -yu, three rounds of it */
  const K=B.rmKe;if(K&&K.n>0){K.n--;const pt=B.pt;
    if(K.r==='ülkantu'){const a=Math.ceil(maxHP()*.12),b=pt?Math.ceil(pt.max*.12):0;S.hp=Math.min(maxHP(),S.hp+a);if(pt&&pt.hp>0)pt.hp=Math.min(pt.max,pt.hp+b);
      fx.push('Siguen cantando: tú +'+a+(pt&&pt.hp>0?', '+pt.name+' +'+b:'')+'.');fxe.push('You keep on singing: you +'+a+(pt&&pt.hp>0?', '+pt.name+' +'+b:'')+'.');hitsFx.push(()=>{pop(60,40,'+'+a,'#a8f0c0');sfx('heal')})}
    else{let tg=K.tg&&!K.tg.dead&&K.tg.hp>0?K.tg:aliveE().find(x=>x.hp>0);
      if(tg){const d=Math.max(1,Math.min(tg.hp-1,Math.round(atk()*.8+rnd(3))));if(d>0){tg.hp-=d;fx.push('Siguen peleando juntos: '+tg.label+' −'+d+'.');fxe.push('You keep on fighting together: '+tg.label+' −'+d+'.');hitsFx.push(()=>{const p=epos(tg);tg.hit=10;pop(p.x,p.y-10,'-'+d,'#ffffff');sfx('hit')})}}}
    if(!K.n){fx.push('Tres rondas: se les acaba el aliento.');fxe.push('Three rounds: you run out of breath.');B.rmKe=null}}
  return r}}
/* future: it shows the blow, then strikes everyone */
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};if(T.heart==null)return _act.apply(this,arguments);
  if(T.heart===1&&e.seals&&e.seals.length&&B.turn%3===1){fx.push(e.label+' brilla quieto en el ahora. Todo a su alrededor se detiene un momento.');fxe.push(e.label+' shines still in the now. Everything around it stops for a moment.')}
  if(T.heart!==2)return _act.apply(this,arguments);
  e.fs=(e.fs||0)+1;
  if(e.fs%2===1){fx.push(e.label+' les muestra lo que va a pasar: ven, clarito, el golpe que les dará en la próxima ronda, a todos.');fxe.push(e.label+' shows you what will happen: you see, plain as day, the blow it will strike next round, at all of you.');B.rmWarn=1;hitsFx.push(()=>{B.flash=6});return true}
  const pr=!!B.promise,pt=B.pt;hitP(e,pr?.9:1.9,pr?{es:' descarga lo que ya habían visto, pero tu promesa ya estaba puesta',en:' brings down what you had already seen, but your promise was already made'}:{es:' descarga lo que ya habían visto venir',en:' brings down what you had already seen coming'});
  if(pt&&pt.hp>0){const k=Math.max(2,Math.round(T.atk*(pr?.5:1.1)));pt.hp=Math.max(0,pt.hp-k);fx.push(pt.name+' también (−'+k+').');fxe.push(pt.name+' too (−'+k+').');hitsFx.push(()=>{pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')})}
  hitsFx.push(()=>{B.shake=10});return true}}

/* the three forms, one after another; then Antüray's question */
function rmHeartStage(n){const e=mkEnemy('ed_heart'+n);if(n===1)e.seals=['witrale'];B.en=[e];relabel();B.tele=false;B.rmWarn=0;sfx('lvl');B.flash=16;B.shake=10;
  const a=Math.round(maxHP()*.25);S.hp=Math.min(maxHP(),S.hp+a);if(B.pt&&B.pt.hp>0)B.pt.hp=Math.min(B.pt.max,B.pt.hp+Math.round(B.pt.max*.25));
  const ls=n===1?[N('Ñamlu antü se desenrolla, y todo lo que fue se le cae: jarras, piedras, palos de cuenta. Se vuelve a enrollar, dorado y quieto, con escarcha de luz en las puntas: el ahora. No se mueve, y nada lo atraviesa.','Ñamlu antü unwinds, and everything that was falls off it: jugs, stones, counting sticks. It winds itself up again, golden and still, with frost of light on its tips: the now. It does not move, and nothing gets through.'),
      N('Antüray grita desde el borde del campo: «¡Dile lo que está haciendo!»','Antüray shouts from the edge of the field: "Tell it what it is doing!"')]:
    [N('El ahora se le quiebra como escarcha... y Ñamlu antü se enrolla una última vez, oscuro y lleno de estrellas: lo que será. Ves sus golpes antes de que los dé.','The now cracks off it like frost... and Ñamlu antü winds itself up one last time, dark and full of stars: what will be. You see its blows before it strikes them.'),
      N('Antükura, desde el kütral: «Lo que ve venir, se ataja con lo que uno promete.»','Antükura, from the kütral: "What it sees coming is met with what you promise."')];
  ls.push(N('Recuperas fuerzas (+'+a+').','You get your strength back (+'+a+').'));say(ls,battleMenu)}
function rmAfuQ(h){h.dead=false;h.fadeT=0;h.hit=0;h.hp=1;const en=S.gloss==='en',hn=!!S.hints;
  const opts=[['Trawüafuiñ','Nos habríamos reunido.','We would have gathered.',''],
    ['Trawüaiñ','Nos reuniremos.','We will gather.','-a- dice lo que será. Ella pregunta por lo que habría sido y no fue: -afu-.','-a- says what will be. She is asking about what would have been and was not: -afu-.'],
    ['Trawüiñ','Nos reunimos.','We gathered.','Eso dice lo que pasó. Ella pregunta por lo que habría sido y no fue: -afu-.','That says what happened. She is asking about what would have been and was not: -afu-.'],
    ['Trawürkeiñ','Dicen que nos reunimos.','They say we gathered.','-rke- es lo que te contaron. Ella pregunta por lo que habría sido y no fue: -afu-.','-rke- is what you were told. She is asking about what would have been and was not: -afu-.']];
  const ask=()=>choose({m:'___',es:'¿Qué habría pasado si el día hubiera llegado a la tarde? (-afu-: lo que habría sido)',en:'What would have happened if the day had reached the evening? (-afu-: what would have been)'},
    kyShuf(opts).map(o=>({m:o[0],v:o[0],g:hn?o[en?2:1]:''})),v=>{const o=opts.find(x=>x[0]===v)||opts[1];const ok=o===opts[0];
      try{track('-afu-',ok)}catch(_){}
      if(ok){sfx('lvl');B.flash=16;B.shake=10;B.rmAfu=1;h.hp=0;h.dead=true;h.fadeT=20;
        return say([L(S.name,'Trawüafuiñ.','Nos habríamos reunido.','We would have gathered.'),N('Lo que habría sido, dicho en voz alta, cae sobre Ñamlu antü como un golpe de luz. La espiral se suelta.','What would have been, said aloud, falls on Ñamlu antü like a blow of light. The spiral comes loose.')],victory)}
      sfx('bad');const rg=Math.round(h.max*.2);h.hp=Math.min(h.max,h.hp+rg);
      say([L(S.name,o[0]+'.',o[1],o[2]),N(o[3]+' Ñamlu antü se vuelve a enrollar (+'+rg+').',o[4]+' Ñamlu antü winds itself up again (+'+rg+').')],enemyPhase)},false,true);
  if(B.rmAfuT)return say([N('Ñamlu antü se tambalea otra vez. Antüray te mira: la misma pregunta.','Ñamlu antü staggers again. Antüray looks at you: the same question.')],ask);
  B.rmAfuT=1;
  say([N('Ñamlu antü se tambalea, a punto de soltarse... y se detiene a escuchar. Antüray camina hasta el centro del campo y se para frente a él.','Ñamlu antü staggers, about to come loose... and stops to listen. Antüray walks to the middle of the field and stands in front of it.'),
    L('Antüray','Kiñe ramtun.','Una pregunta.','One question.'),
    N('«Papay me enseñó una forma más, la última que le quedaba: -afu-, lo que habría sido y no fue. Amuafun: yo habría ido. Iafun: yo habría comido.»','"Papay taught me one more form, the last she had left: -afu-, what would have been and was not. Amuafun: I would have gone. Iafun: I would have eaten."'),   /* Dec 18 playtest: her examples no longer give away the answer */
    N('«Ahora dímelo tú. Si este día hubiera llegado a la tarde, el día que se lo llevaron... ¿qué habría pasado?»','"Now you tell me. If this day had reached its evening, the day it was taken... what would have happened?"')],ask)}
{const _v=victory;victory=function(){if(B&&B.en){const h=B.en.find(e=>/^ed_heart[0-2]$/.test(e.t));
    if(h){const n=+h.t.slice(-1);if(n<2)return rmHeartStage(n+1);if(!B.rmAfu)return rmAfuQ(h)}}
  return _v.apply(this,arguments)}}

/* ---------- the gathering: four people, four pieces of time ---------- */
function rmAsk(k,intro,prompt,opts,ok,back){const F=rmF(),en=S.gloss==='en',h=!!S.hints;
  say(intro,()=>choose({m:'___',es:prompt[0],en:prompt[1]},kyShuf(opts).map(o=>({m:o[0],v:o[0],g:h?o[en?2:1]:''})).concat([{m:en?'Not now':'Ahora no',v:'x'}]),v=>{
    if(!v||v==='x')return;const o=opts.find(x=>x[0]===v);
    if(o!==opts[0]){sfx('bad');return say([L(S.name,v+'.',o[1],o[2]),N(o[3],o[4])],back)}
    F['ed_h_'+k]=1;persist();sfx('lvl');
    const all=rmGathered();
    say([L(S.name,v+'.',o[1],o[2])].concat(ok).concat(all?[N('Ya están los cuatro: el lonko, la tejedora, el cocinero y Antüray. '+(rmPh()===2?'Se juntan alrededor del kütral.':'Esperan la tarde, para juntarse alrededor del kütral.'),'All four are ready now: the lonko, the weaver, the cook and Antüray. '+(rmPh()===2?'They gather round the kütral.':'They wait for the evening, to gather round the kütral.'))]:[]),
      ()=>{if(all&&rmPh()===2)loadMap(CUR,P.x,P.y,true)})},true))}
function rmGLonko(){rmAsk('lonko',[L('Antükura','Fachantü trawüiñ.','Hoy nos reunimos.','Today we gathered.'),
    N('«Lo digo y lo digo, y la reunión no llega», dice el lonko. «Lo que digo es lo que ya está pasando, y no pasa. Alguien tendría que decir lo que todavía no es.»','"I say it and say it, and the gathering does not come," says the lonko. "What I say is what is already happening, and it does not happen. Someone would have to say what is not yet."')],
  ['Dile lo que va a pasar hoy (-a-: lo que será). Ya lo viste tallado en una piedra.','Tell him what will happen today (-a-: what will be). You have already seen it carved on a stone.'],
  [['Fachantü trawüaiñ','Hoy nos vamos a reunir.','Today we will gather.'],
   ['Fachantü trawükeiñ','Hoy solemos reunirnos.','Today we usually gather.','-ke- dice una costumbre. El lonko necesita lo que será: -a-.','-ke- says a habit. The lonko needs what will be: -a-.'],
   ['Fachantü trawüaimi','Hoy te vas a reunir (tú).','Today you will gather (you).','-aimi es «tú». La reunión es de todos: -iñ.','-aimi is "you". The gathering is for everyone: -iñ.'],
   ['Fachantü trawürkeiñ','Dicen que hoy nos reunimos.','They say we gather today.','-rke- es lo que te contaron. El lonko necesita lo que será: -a-.','-rke- is what you were told. The lonko needs what will be: -a-.']],
  [L('Antükura','Fachantü trawüaiñ.','Hoy nos vamos a reunir.','Today we will gather.'),N('El lonko lo repite despacio, como quien prueba una palabra que había perdido. Por primera vez desde que llegaste, mira hacia la tarde.','The lonko repeats it slowly, like someone trying out a word he had lost. For the first time since you came, he looks toward the evening.')],rmGLonko)}
function rmGWeaver(){rmAsk('weaver',[N('La mujer del witral termina la vuelta y, sin mirar, empieza la misma vuelta otra vez. «Mi makuñ nunca se termina», dice. «Y sin makuñ no voy a la reunión.»','The woman at the loom finishes the row and, without looking, starts the same row again. "My poncho is never finished," she says. "And without my poncho I am not going to the gathering."')],
  ['Dile que el makuñ ya está hecho (-we-), para que se quede hecho.','Tell her the poncho is already made (-we-), so that it stays made.'],
  [['Deumawey ti makuñ','El makuñ ya está hecho.','The poncho is already made.'],
   ['Deumaley ti makuñ','El makuñ se está haciendo.','The poncho is being made.','-le- dice lo que está pasando ahora, y eso es justo lo que no termina. Lo que ya está hecho: -we-.','-le- says what is happening now, and that is exactly what never ends. What is already done: -we-.'],
   ['Deumakey ti makuñ','El makuñ suele hacerse.','The poncho usually gets made.','-ke- dice una costumbre: seguiría tejiendo cada día. Lo que ya está hecho: -we-.','-ke- says a habit: she would go on weaving every day. What is already done: -we-.'],
   ['Deumaay ti makuñ','El makuñ se hará.','The poncho will be made.','-a- lo deja para después, y después nunca llega aquí. Lo que ya está hecho: -we-.','-a- leaves it for later, and later never comes here. What is already done: -we-.']],
  [N('La mujer ata el último hilo y se queda mirando el makuñ, entero. Ya está hecho, y se va a quedar hecho. Se lo pone sobre los hombros. «Ahora sí puedo ir.»','The woman ties off the last thread and looks at the poncho, whole. It is already made, and it will stay made. She puts it over her shoulders. "Now I can go."')],rmGWeaver)}
function rmGCook(){rmAsk('cook',[L('','Iyael müley.','Hay comida.','There is food.'),
    N('«Antes, cada tarde, la gente venía a comer después de la reunión», dice el hombre de la olla. «Ahora la comida está, y nadie viene. Ya nadie sabe que viene.»','"Long ago, every evening, people came to eat after the gathering," says the man at the pot. "Now the food is here, and no one comes. No one knows any more that they come."')],
  ['Dile lo que la gente suele hacer al atardecer (-ke-).','Tell him what people usually do in the evening (-ke-).'],
  [['Konün antü mew küpakey ta che','Al atardecer suele venir la gente.','In the evening people usually come.'],
   ['Konün antü mew küpay ta che','Al atardecer vino la gente.','In the evening people came.','Así dices lo que pasó una vez. Él necesita lo que pasa siempre: -ke-.','That says what happened once. He needs what always happens: -ke-.'],
   ['Konün antü mew küparkey ta che','Dicen que al atardecer vino la gente.','They say people came in the evening.','-rke- es lo que te contaron. Él necesita lo que pasa siempre: -ke-.','-rke- is what you were told. He needs what always happens: -ke-.'],
   ['Konün antü mew küpaimi','Al atardecer viniste (tú).','In the evening you came (you).','-imi es «tú», y él habla de la gente. Lo que pasa siempre: -ke-.','-imi is "you", and he is talking about the people. What always happens: -ke-.']],
  [N('«Küpakey ta che», repite el hombre, y se le ilumina la cara. Empieza a poner platos: uno para cada uno, y uno más, por si acaso.','"Küpakey ta che," the man repeats, and his face lights up. He starts setting out bowls: one for each person, and one more, just in case.')],rmGCook)}
function rmGAnturay(){rmAsk('anturay',[N('Antüray deja una piedra en el montón y se queda pensando. «¿Una reunión? Yo nunca vi una. En este día nadie se ha reunido nunca. ¿Y tú cómo sabes que había reuniones?»','Antüray puts a stone on the pile and stays thinking. "A gathering? I have never seen one. In this day no one has ever gathered. And how do you know there used to be gatherings?"')],
  ['No lo viste: te lo contaron (la abuela del camino viejo). Dilo así (-rke-).','You did not see it: you were told (the grandmother on the old road). Say it that way (-rke-).'],
  [['Kuyfi mew trawürkey ta che','Dicen que antes la gente se reunía.','They say people used to gather.'],
   ['Kuyfi mew trawükey ta che','Antes la gente solía reunirse.','People used to gather.','Así lo dices como si lo hubieras visto. No lo viste: te lo contaron. -rke-.','That says it as if you had seen it. You did not see it: you were told. -rke-.'],
   ['Kuyfi mew trawüay ta che','Antes la gente se reunirá.','Long ago people will gather.','-a- dice lo que será, y «kuyfi» es antes. Lo que te contaron: -rke-.','-a- says what will be, and «kuyfi» is long ago. What you were told: -rke-.'],
   ['Kuyfi mew trawüley ta che','Antes la gente está reunida.','Long ago people are gathered.','-le- dice lo que está pasando ahora. Lo que te contaron: -rke-.','-le- says what is happening now. What you were told: -rke-.']],
  [N('Antüray se queda mirando su montón de piedras. «Trawürkey», repite. «Entonces quiero verla. Voy a ir.»','Antüray stares at her pile of stones. "Trawürkey," she repeats. "Then I want to see one. I will go."')],rmGAnturay)}
/* the people talk about the gathering once the counter is beaten */
{const R={rmLonko:['lonko',rmGLonko],rmAnturay:['anturay',rmGAnturay]};
 const _lo=rmLonko;rmLonko=function(){const F=rmF();if(F.ed_counter_won&&!F.ed_done&&!F.ed_h_lonko)return rmGLonko();
   if(F.ed_counter_won&&!F.ed_done)return say([L('Antükura','Fachantü trawüaiñ.','Hoy nos vamos a reunir.','Today we will gather.'),N(rmGathered()?'«Al atardecer, alrededor del kütral.»':'«Faltan algunos. Cada uno está detenido por algo distinto.»',rmGathered()?'"In the evening, round the kütral."':'"Some are still missing. Each one is held back by something different."')]);
   return _lo.apply(this,arguments)};
 const _an=rmAnturay;rmAnturay=function(){const F=rmF();if(F.ed_counter_won&&!F.ed_done&&!F.ed_h_anturay)return rmGAnturay();return _an.apply(this,arguments)};
 const _pe=rmPerson;rmPerson=function(i){const F=rmF();if(F.ed_counter_won&&!F.ed_done){
     if(i===0&&!F.ed_h_weaver)return rmGWeaver();if(i===1&&!F.ed_h_cook)return rmGCook();
     return say([N(i===0?'La tejedora tiene el makuñ puesto. «Al atardecer voy a la reunión.»':'El cocinero cuenta sus platos otra vez. «Küpakey ta che.»',i===0?'The weaver is wearing her poncho. "In the evening I am going to the gathering."':'The cook counts his bowls again. "Küpakey ta che."')])}
   return _pe.apply(this,arguments)}}
/* Antüray's last hint before the gathering */
{const _an=rmAnturay;rmAnturay=function(){const F=rmF();
  if(F.ed_counter_won&&!F.ed_done&&F.ed_h_anturay){const miss=RM_WHO.filter(k=>!F['ed_h_'+k]);
    if(miss.length)return say([N('«Faltan '+miss.length+'. El lonko no sabe decir lo que será; la tejedora nunca termina su makuñ; el cocinero se olvidó de que la gente viene. Cada uno está detenido por un pedazo de tiempo distinto.»','"'+miss.length+' still missing. The lonko cannot say what will be; the weaver never finishes her poncho; the cook has forgotten that people come. Each one is held back by a different piece of time."')]);
    if(rmPh()<2)return say([N('«Ya estamos todos. Ahora lleva el día hasta la tarde: descansa en el kütral.»','"We are all here. Now carry the day to the evening: rest by the kütral."')])}
  return _an.apply(this,arguments)}}

/* at evening: everyone round the kütral, and the lost day in the middle of the field */
{const M0=MAPS.ed_lof;const keep=l=>e=>e.look===l&&e.kind==='npc';
  for(const l of ['childf','lonko','weaver','cook']){const e=M0.ents.find(keep(l));if(e){const w=e.when;e.when=()=>(!w||w())&&!rmGatherEve()}}
  M0.ents.push(
    {kind:'npc',look:'lonko',x:15,y:7,dir:'up',fixed:1,when:rmGatherEve,talk:()=>say([L('Antükura','Fachantü trawüaiñ.','Hoy nos vamos a reunir.','Today we will gather.'),N(rmF().ed_done?'Esta vez es verdad.':'«Esta vez sí... si el día nos deja.»',rmF().ed_done?'This time it is true.':'"This time we will... if the day lets us."')]),bub:['Fachantü trawüaiñ.']},
    {kind:'npc',look:'childf',x:18,y:7,dir:'up',fixed:1,when:rmGatherEve,talk:()=>say([L('Antüray','Konün antü.','Atardecer.','Evening.'),N(rmF().ed_done?'«Por primera vez, una piedra distinta.»':'«Nunca había visto la tarde.»',rmF().ed_done?'"For the first time, a different stone."':'"I had never seen the evening."')])},
    {kind:'npc',look:'weaver',x:14,y:8,dir:'right',fixed:1,when:rmGatherEve,talk:()=>say([N('La tejedora, con su makuñ terminado sobre los hombros.','The weaver, her finished poncho over her shoulders.')])},
    {kind:'npc',look:'cook',x:18,y:8,dir:'left',fixed:1,when:rmGatherEve,talk:()=>say([N('El cocinero, con un plato para cada uno.','The cook, with a bowl for everyone.')])},
    {id:'ed_heart',kind:'enemy',x:16,y:5,party:['ed_heart0'],fixed:1,mini:1,flag:'ed_heart_won',when:rmGatherEve,
      pre:[N('Están todos alrededor del kütral, y la luz baja hacia la tarde... y en el centro del campo el día se enrolla sobre sí mismo, como agua que se va por un hoyo, hasta tener cara.','They are all round the kütral, and the light sinks toward evening... and in the middle of the field the day winds in on itself, like water going down a hole, until it has a face.'),
        L('Antüray','Ñamlu antü.','El día perdido.','The lost day.'),
        N('«Es el día mismo», dice Antüray. «No quiere llegar a la tarde. Lleva adentro todo lo que fue, lo que es y lo que será: hay que pasar por los tres.»','"It is the day itself," says Antüray. "It does not want to reach the evening. It carries everything that was, that is and that will be: you have to get through all three."')],
      post:()=>rmTrawun()});}

/* ---------- the trawün: what the lof hands on ---------- */
function rmTrawun(){const F=rmF();F.ed_heart_won=1;F.ed_done=1;F.ed_keyu=1;F.ed_pifilka=1;F.ed_ph=2;persist();sfx('lvl');
  say([N('La espiral se suelta y se vuelve cielo: un cielo de tarde cualquiera, naranja, con las primeras estrellas. Por primera vez en Ellkachi Mapu, el sol se pone.','The spiral comes loose and turns into sky: an ordinary evening sky, orange, with the first stars. For the first time in Ellkachi Mapu, the sun goes down.'),
    L('Antükura','Fachantü trawüaiñ.','Hoy nos vamos a reunir.','Today we will gather.'),
    N('Esta vez es verdad. Alrededor del kütral, el lonko les da a los jóvenes las palabras del lof, las que tenían que pasar de mano antes del invierno: los nombres de los cerros, de los esteros y de las familias, cómo se saluda, cómo se pide. Todos escuchan. Nadie repite nada.','This time it is true. Round the kütral, the lonko gives the young ones the words of the lof, the ones that were to be handed on before winter: the names of the hills, the streams and the families, how to greet, how to ask. Everyone listens. No one repeats anything.'),
    N('Después el lof te da algo a ti también: dos maneras de hacer las cosas juntos que no se acaban en una sola vez.','Then the lof gives you something too: two ways of doing things together that do not end after a single time.'),
    Object.assign(L('','Amuleyu tayu ülkantuael!','«Sigamos cantando, tú y yo.» Amule- es seguir, seguir adelante; tayu, de nosotros dos; ülkantuael, para cantar. En Trawün: durante tres rondas, al comienzo de cada una, sanan los dos un poco. (2 newen)','"Let us keep on singing, you and I." Amule- is to keep on, go on; tayu, of us two; ülkantuael, to sing. In Trawün: for three rounds, at the start of each one, you both heal a little. (2 newen)'),{fx:()=>sfx('lvl')}),
    L('','Amuleyu tayu kewael!','«Sigamos peleando, tú y yo.» Durante tres rondas, al comienzo de cada una, le pegan a un wekufü. (2 newen)','"Let us keep on fighting, you and I." For three rounds, at the start of each one, you strike a wekufü. (2 newen)'),
    L('Antüray','Afwey tañi rakin.','Mi cuenta ya terminó.','My counting is already over.'),
    N('Antüray pone su última piedra en el montón: una distinta, más oscura, la primera distinta en mucho tiempo.','Antüray puts her last stone on the pile: a different one, darker, the first different one in a long time.'),
    N('Después saca algo de entre las piedras de abajo, las más viejas: una piedra chica con dos agujeros, pulida por muchas manos. «La kura pifilka del lof. Con ella se llamaba a la reunión. Fue lo único que sonó el día que se lo llevaron: un silbido que se quedó a medias.»','Then she takes something from among the oldest stones at the bottom: a small stone with two holes, polished by many hands. "The kura pifilka of the lof. It was blown to call the gathering. It was the only thing that sounded on the day it was taken: a whistle left halfway."'),
    N('«Llévatela. Tú sabes lo que es el tiempo ahora.»','"Take it. You know what time is now."'),
    Object.assign(L('','Kura pifilka!','Una pifilka de piedra. En las peleas, en «Newen»: silbas y el tiempo vuelve sobre los wekufü: los golpes que recibió cada uno en la última ronda le caen otra vez. (2 newen, una vez por pelea)','A pifilka of stone. In fights, under «Newen»: you whistle and time comes back over the wekufü: the blows each one took in the last round land on it again. (2 newen, once per fight)'),{fx:()=>{sfx('lvl');RMIT.show=1}})],
  ()=>{RMIT.show=0;KQW.show=7;say([N('En la piedra de la boca del remolino, el segundo sol por fin está terminado. Y debajo aparece una talla que nadie hizo:','On the stone at the mouth of the eddy, the second sun is finished at last. And beneath it a carving appears that no one cut:'),
      L('Wirin kura','Kiñe antü yefi ti Ngoymalchefe. Ka pu antü yeafi.','«El olvido se llevó un día. Se llevará otros días también».','"The forgetting took a day. It will take other days too".'),
      N('Una mano saca días del río del tiempo, como piedras, y los deja caer más allá, en otros años. Sobre cada piedra, una figura chica dice algo en voz alta, con la mano en alto, como quien jura.','A hand lifts days out of the river of time, like stones, and drops them further on, in other years. On each stone, a small figure says something aloud, hand raised, like someone swearing an oath.')],
    ()=>{KQW.show=-1;say([N('El remolino ya puede cerrarse. Cuando quieras volver a la corriente del tiempo, la piedra de la boca te espera.','The eddy can close now. When you want to go back to the current of time, the stone at the mouth is waiting.')])})})}
/* the day stays at its evening once it is done */
{const _n=rmNight;rmNight=function(){if(rmF().ed_done){rmF().ed_ph=2;persist();return say([N('La noche cae, tranquila, y en la mañana Ellkachi Mapu sigue adelante, como cualquier lof. Ya no vuelve a ser el mismo día.','Night falls, quietly, and in the morning Ellkachi Mapu goes on, like any lof. It is never the same day again.')],()=>loadMap('ed_lof',14,7))}return _n.apply(this,arguments)}}

/* ---------- amule- with -yu, in Trawün (the eddy's reward): «Amuleyu tayu ülkantuael / kewael» ---------- */
function rmAmuleOpt(en){if(!(S.flags&&S.flags.ed_keyu))return[];return[{m:'amule-',g:en?'keep on: you and I, three rounds · 2 newen':'seguir: tú y yo, tres rondas · 2 newen',v:'amule'}]}
function rmAmule(){const en=S.gloss==='en',h=!!S.hints,pt=B.pt;
  const opts=[['Amuleyu tayu ülkantuael','Sigamos cantando, tú y yo.','Let us keep on singing, you and I.','ülkantu'],
    ['Amuleyu tayu kewael','Sigamos peleando, tú y yo.','Let us keep on fighting, you and I.','kewa'],
    ['Ülkantukeyu','Solemos cantar, tú y yo.','We two usually sing.','-ke- es una costumbre, lo que suelen hacer. Para seguir haciendo algo: amule-.','-ke- is a habit, what you usually do. To keep on doing something: amule-.'],
    ['Amuleiñ taiñ kewael','Sigamos peleando, todos nosotros.','Let us all keep on fighting.','-iñ y taiñ son «todos nosotros», tres o más. Ahora son dos: -yu, tayu.','-iñ and taiñ are "all of us", three or more. Right now you are two: -yu, tayu.'],
    ['Amulemu tamu ülkantuael','Sigan cantando, ustedes dos.','Keep on singing, you two.','-mu, tamu: «ustedes dos». Es una orden a otros dos. Para los dos, tú y '+(pt?pt.name:'ella')+': -yu, tayu.','-mu, tamu: "you two". It is an order to two others. For the two of you: -yu, tayu.']];
  choose({m:'___',es:'¿Qué siguen haciendo juntos? (amule-: seguir)',en:'What do you keep on doing together? (amule-: keep on)'},kyShuf(opts).map(o=>({m:o[0],v:o[0],g:h?o[en?2:1]:''})).concat([{m:en?'Back':'Volver',v:'x'}]),v=>{
    if(!v||v==='x')return kcTeam();const o=opts.find(x=>x[0]===v);
    if(o.length>4){sfx('bad');return say([L(S.name,v+'!','…','…'),N((pt?pt.name:'Ella')+' te mira sin entender. '+o[3]+' Se te va la ronda.',(pt?pt.name:'She')+' looks at you, puzzled. '+o[4]+' The round slips by.')],enemyPhase)}
    rmKeep(o[3],o[0])},true)}
function rmKeep(r,form){const en=S.gloss==='en',pt=B.pt,need=r==='ülkantu'?kmPtWhy(en,1):kmPtWhy(en);
  if(need){sfx('bad');return say([N(need+'.',need+'.')],rmAmule)}
  if((S.sp||0)<2){sfx('bad');return say([N('Para eso necesitas 2 newen.','You need 2 newen for that.')],rmAmule)}
  if(B.rmKe&&B.rmKe.n>0){sfx('bad');return say([N('Ya siguen haciendo algo juntos. Esperen a que se les acabe el aliento.','You are already keeping something up together. Wait until you run out of breath.')],rmAmule)}
  const go=tg=>{kmCost(2);B.ptUsed=1;B.turnOf='both';B.rmKe={r,n:3,tg};
    const head=L(S.name+' · '+pt.name,form+'!',r==='kewa'?'¡Sigamos peleando, tú y yo!':'¡Sigamos cantando, tú y yo!',r==='kewa'?'Let us keep on fighting, you and I!':'Let us keep on singing, you and I!');
    head.fx=()=>{sfx('lvl');B.heroA=16;spark(60,30,r==='kewa'?'#ffe890':'#aef2c0',18)};
    say([head,N(r==='kewa'?'Durante tres rondas, al comienzo de cada una, siguen pegándole a '+tg.label+'.':'Durante tres rondas, al comienzo de cada una, siguen cantando: sanan los dos.',
      r==='kewa'?'For three rounds, at the start of each one, you keep on striking '+tg.label+'.':'For three rounds, at the start of each one, you keep on singing: you both heal.')],enemyPhase)};
  if(r==='kewa')return kyPickTarget(go);go(null)}

/* ---------- the kura pifilka (the eddy's reward): time strikes back. Each wekufü takes again what it lost in the last round ---------- */
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.en)for(const e of B.en){e.rmH1=e.hp;e.rmLost=0}return r}}
{const _pre=kyEnemyPre;kyEnemyPre=function(){if(B&&B.en)for(const e of B.en){const h1=e.rmH1!=null?e.rmH1:e.max;e.rmLost=Math.max(0,h1-Math.max(0,e.hp))}return _pre.apply(this,arguments)}}
{const _no=kcNewenOpts;kcNewenOpts=function(en){const o=_no.apply(this,arguments);if(S.flags&&S.flags.ed_pifilka){const used=B&&B.rmPifUsed;
    o.push({m:'Kura pifilka',g:used?(en?'already blown in this fight':'ya la tocaste en esta pelea'):kmSp(2,en)||(en?'time comes back: each wekufü takes again the blows of the last round · once per fight · 2 newen':'el tiempo vuelve: cada wekufü recibe otra vez los golpes de la última ronda · 1 vez por pelea · 2 newen'),v:'kypif',dis:!!used||(S.sp||0)<2})}
  return o}}
function rmPif(){const fx=[],fxe=[];kmCost(2);B.rmPifUsed=1;
  const head=L(S.name,'Kura pifilka!','Silbas la pifilka de piedra: un silbido largo que se quedó a medias hace mucho.','You blow the stone pifilka: a long whistle left halfway long ago.');
  head.fx=()=>{sfx('lvl');B.flash=12;B.shake=6};
  for(const e of aliveE()){if(e.hp<=0)continue;const base=e.rmLost||0,d=Math.max(Math.round(atk()*.5)+rnd(3),Math.round(base*(ET[e.t].boss||ET[e.t].mini?.8:1)));
    fx.push(base?'El tiempo vuelve sobre '+e.label+': le caen otra vez los golpes de la última ronda.':'El tiempo pasa por encima de '+e.label+'.');fxe.push(base?'Time comes back over '+e.label+': the blows of the last round land on it again.':'Time passes over '+e.label+'.');
    const hid=e.hidden;e.hidden=0;kyHit(e,d,fx,fxe);e.hidden=hid}
  if(typeof rmVfxPlay==='function')rmVfxPlay(typeof RMVFX!=='undefined'&&RMVFX.pifilka?'pifilka':'wüñotreka',aliveE());   // fx_kura_pifilka.png when Gemini's sheet is in
  const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])}
{const _sb=startBattle;startBattle=function(){const r=_sb.apply(this,arguments);if(B)B.rmPifUsed=0;return r}}

/* MAESTRO: a checkpoint at the gathering */
function rmHeartMaster(n){let ok=false;try{ok=typeof MSET!=='undefined'&&typeof MCHK!=='undefined'&&MCHK.some(c=>c.m==='Kuyfi · Remolino · Ellkachi Mapu')}catch(e){ok=false}
  if(!ok){if(n<60)setTimeout(()=>rmHeartMaster(n+1),250);return}
  if(MCHK.some(c=>c.m==='Kuyfi · Remolino · el corazón'))return;
  MSET.edheart=s=>{const F=s.flags;for(const k of ['ed_met','ed_rule','ed_seen','ed_dog','ed_sheep','ed_le_ox','ed_noon_won','ed_we','ed_boat_sealed','ed_path_sealed','ed_counter_won'])F[k]=F[k]||1;
    F.ed_dog_at=0;F.ed_sheep_at=0;F.ed_loop=4;F.ed_ph=2;F.ky_le=1;F.kimke=1;F.ky_a=1;for(const k of RM_WHO)F['ed_h_'+k]=1};
  const b=MCHK.find(c=>c.m==='Kuyfi · Remolino · Ellkachi Mapu');
  MCHK.splice(MCHK.indexOf(b)+1,0,{m:'Kuyfi · Remolino · el corazón',es:'El remolino: todos reunidos al atardecer, y Ñamlu antü en el campo',en:'The eddy: everyone gathered at evening, and Ñamlu antü in the field',lvl:Math.max(b.lvl||22,26),at:['ed_lof',16,9],set:(b.set||[]).concat(['edheart'])})}
setTimeout(()=>rmHeartMaster(0),400);

/* the kura pifilka over the dialogue while it is given (art/kuyfi/inst_kura_pifilka.png, Gemini) */
const RMIT={show:0};
{const _ov=OVW;OVW=function(c){_ov.apply(this,arguments);if(!RMIT.show||!active)return;const im=typeof GEMI!=='undefined'&&GEMI.en&&GEMI.en.inst_kura_pifilka;if(!(im&&im.complete&&im.naturalWidth))return;
  const PW=120,PH=108,px=Math.round((LW-PW)/2),py=14;c.save();c.fillStyle='rgba(10,8,16,.85)';c.fillRect(px-3,py-3,PW+6,PH+6);c.fillStyle='#2a2430';c.fillRect(px,py,PW,PH);
  const s=Math.min((PW-12)/im.naturalWidth,(PH-12)/im.naturalHeight),w=Math.round(im.naturalWidth*s),h=Math.round(im.naturalHeight*s);c.imageSmoothingEnabled=false;c.drawImage(im,px+Math.round((PW-w)/2),py+Math.round((PH-h)/2),w,h);c.restore()}}

/* once the day is done, Ellkachi Mapu stays on the warp stones (RFLAG.eddy='ed_done'), and the mouth of the eddy takes you back to where you warped from */
WARPS.eddy=[{m:'Ellkachi Mapu',es:'El lof del día que terminó',en:'The lof of the day that ended',to:['ed_lof',14,7]}];
{const _lm=loadMap;loadMap=function(id){const was=CUR,wasEddy=MAPS[was]&&MAPS[was].region==='eddy';
  if(id==='ed_lof'&&!wasEddy&&MAPS[was]&&S&&S.flags&&S.flags.ed_done&&P)S.flags.ed_ret={map:was,x:P.x,y:P.y};
  return _lm.apply(this,arguments)}}

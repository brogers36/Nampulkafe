/* ============================================================
   KUYFI MAPU: the battle core, back to Kewün (Dec 17)
   Brandon: "We keep the kewun system and just add a few dual person things and new roots that can damage besides amutu-.
   Players don't have to relearn it as they will know the kewun system." The new grammar goes into quests and puzzles.
   The menu is Kewün's, with one door added for the party:
     Dungun    orders to the wekufü, as in Kewün: root, whom, -nge one · -mu two · -mün three or more (+1 newen when right).
               Six roots now do damage: amutu- (the blow), and with their old effects lef- (runs off when weak),
               trana- (falls, loses its turn), trafo- (breaks a crust, and hits harder for it), wüñotreka- (steps back),
               and the new kutrantu- (gets sick: a little damage that grows each round, and it hits weaker).
    Trawün    teamwork (Brandon: "I meant teamwork -ayu and attacks"): a verb you do with the others, then the ending,
               which says who does it: -nge asks Liwen alone (free) · -ayu the two of you (1 newen) · -aiñ all of you:
               the three of you when Nawel is there (2 newen), or the lof once per fight. -mu and -n are the traps,
               and a wrong ending loses the round.
     Newen     the strikes (wiño, kürüf, lawentun) and what the player has won: -pe the weather (with Kewün's rain, snow,
               wind and sun over the battle, and now a blow to all), -a- the promises, -ke- -le- Kimün, -chi alone.
     Chemkün · Lef · ?   as in Kewün.
   One word a round still holds (Dec 13): Liwen and Nawel act only when your word includes them.
   ============================================================ */
const kcOn=()=>!!(B&&B.o&&!B.o.tut);
ROOTS.kutrantu={m:'kutrantu-',es:'enfermarse',en:'get sick'};
VG.kutrantu={es:['¡Enférmate!','¡Enférmense (ustedes dos)!','¡Enférmense (todos)!'],en:['Get sick!','Get sick, you two!','Get sick, all of you!'],
  nes:['¡No te enfermes!','¡No se enfermen (ustedes dos)!','¡No se enfermen (todos)!'],nen:["Don't get sick!","Don't get sick, you two!","Don't get sick, all of you!"]};
/* what each order does, in the root list (★ = it does damage) */
const KC_DMG={amutu:1,lef:.6,trana:.5,trafo:.5,'wüñotreka':.6,kutrantu:.35};
const KC_FX={amutu:['daño','damage'],lef:['daño; si queda débil, huye','damage; if it is left weak, it runs off'],trana:['daño; cae y pierde el turno, el próximo golpe pega más','damage; it falls and loses its turn, the next blow hits harder'],
  trafo:['daño; le quiebra la coraza (y pega más si la tenía)','damage; breaks its crust (and hits harder if it had one)'],'wüñotreka':['daño; retrocede y puede perder el turno','damage; it steps back and may lose its turn'],
  kutrantu:['poco daño, que crece cada ronda; pega más débil','a little damage that grows each round; it hits weaker'],
  'küpa':['¡se te lanza! (con -kil-: no te alcanza)','rushes at you! (with -kil-: cannot reach you)'],umawtu:['se duerme','falls asleep'],nagtu:['el que vuela baja','a flyer comes down'],
  'llüka':['golpea más débil','hits weaker'],'wütre':['tirita y pierde el turno; apaga el fuego','shivers, loses its turn; puts out fire'],tripa:['sale de la niebla','comes out of the fog'],
  'ñam':['se va si está muy débil','vanishes if very weak'],nepe:['despierta','wakes up'],llako:['se calma','calms down']};

/* ---------- the top menu: Kewün's, with Trawün for the party ---------- */
function kcTop(){const en=S.gloss==='en',pt=kmPt(),F=S.flags||{};B.cursor=null;B.kmCat=null;B.actor=null;B.turnOf='hero';
  if(kcTeachKutran())return;
  const o=[];
  if(typeof kyMenuOpts==='function')for(const x of kyMenuOpts(en))if(!KM_OLD.has(x.v))o.push(Object.assign({},x,{v:'ko_'+x.v}));
  if(B.lanBoon)o.push({m:'Epu wiño!',g:en?'Gift of the lof: a double wiño strike, no newen needed (this round only)':'Regalo del lof: doble golpe de wiño, sin gastar newen (solo esta ronda)',v:'ww'});
  if(typeof kyWpBoss==='function'&&kyWpBoss()){const w=kyWpOpt(en);o.push(Object.assign(w,{m:'Wewpin',g:w.dis?w.g:(en?'answer the boss in words: its guard drops two rounds · +1 newen':'contéstale al jefe con palabras: se le cae la guardia dos rondas · +1 newen')}))}
  o.push({m:'Dungun',g:en?'an order to the wekufü: -nge · -mu · -mün · ★ the ones that hurt':'una orden al wekufü: -nge · -mu · -mün · ★ las que dañan',v:'d'});
  if(pt)o.push({m:'Trawün',g:kmPtWhy(en)||(en?'together: -nge '+B.pt.name+' alone · -ayu you and I · -aiñ all of us':'juntos: -nge '+B.pt.name+' sola · -ayu tú y yo · -aiñ todos nosotros'),v:'tw',dis:!!kmPtWhy(en)});
  if(pt&&kmNw())o.push({m:'Nawel · Pengenge',g:en?'his voice: double on those that hide, and brings them out':'su voz: el doble a los que se esconden, y los saca',v:'nw'});
  const nw=kcNewenOpts(en).filter(x=>!x.dis);
  o.push({m:'Newen ('+(S.sp||0)+'/'+SPMAX+')',g:(en?'strikes and powers: ':'golpes y poderes: ')+kcNewenOpts(en).map(x=>x.m.split(' ·')[0]).join(', '),v:'s'});
  o.push({m:'Chemkün',g:en?'Items'+(S.gear.trutruka?', trutruka':''):'Cosas'+(S.gear.trutruka?', trutruka':''),v:'i'});
  if(!(B.o.boss||B.o.mini))o.push({m:'Lef',g:en?'Run away':'Huir',v:'r'});
  o.push({m:'?',g:en?'what each one does':'qué hace cada una',v:'kyq'});
  void nw;
  if(B.kyOnly==='kc_tw')for(const x of o)if(x.v!=='tw')x.dis=true;
  const fr=typeof kyFront==='function'?kyFront(en):'';
  /* Dec 18 (Brandon: "people can forget they have kil activated"): while -kil- is on, the menu says so before anything else, and
     Dungun says it too, so no order goes out as «¡no...!» by mistake */
  const KO=!!(B.kilOn&&S.runes.includes('kil')),kw=KO?['⚠ -kil- ACTIVADO: tus órdenes dirán «¡no...!» · ','⚠ -kil- ON: your orders will say "don\'t...!" · ']:['',''];
  if(KO)for(const x of o)if(x.v==='d')x.g=(en?'⚠ -kil- is ON (don\'t...!) · ':'⚠ -kil- ACTIVADO (¡no...!) · ')+x.g;
  choose({mh:typeof kmRootHint==='function'?kmRootHint(en):undefined,es:kw[0]+(fr||'¿Qué haces? (Hay '+aliveE().length+')'),en:kw[1]+(fr||'What do you do? ('+aliveE().length+' left)')},o,v=>{
    if(!B)return;if(v!=='ww')B.lanBoon=0;
    if(v==='ww'){const tg=aliveE().find(x=>/^ngoyman/.test(x.t))||aliveE()[0];return doSpecial('wino2',tg)}
    if(v&&v.startsWith('ko_')){if(!kyMenuPick(v.slice(3)))kcTop();return}
    if(v==='kywp')return kyWeupin();
    if(v==='d')return kcPickRoot();
    if(v==='tw')return kcTeam();
    if(v==='nw')return kmNawel();
    if(v==='s')return kcNewen();
    if(v==='i')return kmItems();
    if(v==='kyq')return kyHelp();
    if(v==='r'){if(B.o.arena)return say([L('','Lef!','Sales del Weichawe.','You leave the Weichawe.')],()=>endBattle('flee'));
      if(Math.random()<.65)return say([L('','Lef!','Huyes corriendo.','You run away.')],()=>endBattle('flee'));sfx('bad');return say([N('¡No pudiste escapar!','You could not get away!')],enemyPhase)}
    kcTop()},false)}
/* every way back into the old five-category menu now comes here */
{const _kt=kmTop;kmTop=function(){if(kcOn())return kcTop();return _kt.apply(this,arguments)}}
{const _kc=kmCatMenu;kmCatMenu=function(){if(kcOn())return kcTop();return _kc.apply(this,arguments)}}

/* ---------- Dungun: Kewün's root list, each line saying what the order does ---------- */
function kcPickRoot(){const en=S.gloss==='en',kil=S.runes.includes('kil'),kon=kil&&!!B.kilOn;
  const opts=S.roots.filter(r=>ROOTS[r]).map(r=>{const gone=B.kyGone&&B.kyGone[r]>0,f=KC_FX[r],dmg=!kon&&KC_DMG[r];
    return{m:(dmg?'★ ':'')+(kon?ROOTS[r].m.replace(/-$/,'')+'kil-':ROOTS[r].m),g:gone?(en?'(swallowed by the Ifünche)':'(tragada por el Ifünche)'):G(ROOTS[r])+(f&&!kon?' → '+f[en?1:0]:''),v:r,dis:gone}});
  opts.sort((a,b)=>(KC_DMG[b.v]?1:0)-(KC_DMG[a.v]?1:0));
  if(kil)opts.unshift({m:kon?'-kil- ✓':'-kil- ·',g:kon?(en?"on: don't...! (tap to turn off)":'activado: ¡no...! (toca para quitarlo)'):(en?"off: tap to add don't...!":'desactivado: toca para agregar ¡no...!'),v:'__kil'});
  if(B.last&&ROOTS[B.last.r])opts.unshift({m:'↻ '+ROOTS[B.last.r].m.replace('-','')+(B.last.k?'kil':'')+'-',g:en?'Once more, the same verb':'Otra vez el mismo verbo',v:'__again'});
  opts.push({m:en?'Back':'Volver',v:'x'});
  choose({mh:typeof kmRootHint==='function'?kmRootHint(en):undefined,m:'___',es:(kon?'⚠ -kil- ACTIVADO: dirás «¡no...!». ':'')+'Elige la raíz del verbo. ★ = hace daño.',en:(kon?'⚠ -kil- ON: you will say "don\'t...!". ':'')+'Choose the verb root. ★ = it does damage.'},opts,r=>{
    if(!r||r==='x')return kcTop();
    if(r==='__again')return pickTarget(B.last.r,B.last.k);
    if(r==='__kil'){B.kilOn=!B.kilOn;sfx('move');return kcPickRoot()}
    pickTarget(r,kon?1:0)},true)}
{const _pr=pickRoot;pickRoot=function(){if(kcOn())return kcPickRoot();return _pr.apply(this,arguments)}}

/* the damage of the five new roots, done inside Kewün's resolve() (src/battle.js) before each root's old effect.
   Returns 'done' when the root's whole effect is here (lef-, kutrantu-), so the old branch is skipped. */
function kcRootDmg(r,targets,coll,kil,fx,fxe){
  if(r==='kutrantu'&&kil){fx.push('Les dijiste que no se enfermaran. Se ven muy sanos.');fxe.push('You told them not to get sick. They look very healthy.');return 'done'}
  const m=KC_DMG[r];if(kil||!m||r==='amutu')return 0;
  for(const e of targets){const T=ET[e.t];
    const base=coll?Math.max(1,Math.round((atk()+rnd(4))*.75)):atk()+rnd(4)+2;let d=Math.max(1,Math.round(base*m));
    if(T.fly&&e.gr<=0&&r!=='kutrantu'){fx.push(e.label+' vuela muy alto: la palabra no lo alcanza.');fxe.push(e.label+' flies too high: the word does not reach it.');e.miss=1;continue}
    if(r==='trafo'&&e.armor){e.armor=0;d=Math.round(d*1.8);kyHit(e,d,fx,fxe);e.armor=1;continue}   // the crust bursts with the blow (the old branch then breaks it for good)
    if(r==='kutrantu'){if(!(T.fly&&e.gr<=0))kyHit(e,d,fx,fxe);
      if(e.hp>0&&!e.hidden){e.sick=T.boss||T.mini?2:3;e.sickN=0;fx.push(e.label+' se enferma: cada ronda pierde fuerza, y pega más débil.');fxe.push(e.label+' gets sick: each round it loses strength, and it hits weaker.')}continue}
    kyHit(e,d,fx,fxe);
    if(r==='lef'){if(T.boss||T.mini)continue;
      if(e.hp>0&&e.hp<=e.max*.5&&!quizPend(e)){e.hp=0;e.dead=true;e.fadeT=20;fx.push(e.label+' sale corriendo y no vuelve.');fxe.push(e.label+' runs off and does not come back.')}}}
  return r==='lef'||r==='kutrantu'?'done':0}
/* kutrantu-: the sickness, at the start of each enemy phase (it never finishes a wekufü off: that is for a word) */
{const _pre=kyEnemyPre;kyEnemyPre=function(fx,fxe,hitsFx){const r=_pre.apply(this,arguments);
  for(const e of aliveE()){if(!(e.sick>0)||e.hp<=1)continue;e.sickN=(e.sickN||0)+1;const d=Math.min(e.hp-1,Math.max(2,Math.round(atk()*.3))+e.sickN);e.sick--;
    if(d<=0)continue;e.hp-=d;fx.push(e.label+' está enfermo (−'+d+').');fxe.push(e.label+' is sick (−'+d+').');
    hitsFx.push(()=>{const p=epos(e);e.hit=8;pop(p.x,p.y-10,'-'+d,'#a8e070');spark(p.x,p.y,'#9ad060',8)})}
  return r}}
{const _rd=kyRedirect;kyRedirect=function(e,d){if(e&&e.sick>0)arguments[1]=Math.max(1,Math.round(d*.7));return _rd.apply(this,arguments)}}
{const _tg=kyEnemyTags;kyEnemyTags=function(e,x,y,left){const r=_tg.apply(this,arguments);if(B&&!e.dead&&e.hp>0&&e.sick>0){const s='kutran '+e.sick;OV.push(()=>txt(s,x,y+10,'#b8e880',10,left?'left':'center'))}return r}}
/* kutrantu- is new: a save that met Liwen before it existed gets it now, and Liwen says it once */
function kcTeachKutran(){const F=S.flags;if(!F||F.kc_kutr||!kmPt())return false;
  if(S.roots.includes('kutrantu')){F.kc_kutr=1;persist();return false}   // Dec 18: it already knows the word: no lesson again
  F.kc_kutr=1;if(!S.roots.includes('kutrantu'))S.roots.push('kutrantu');persist();sfx('lvl');
  say([L(B.pt.name,'Kutrantunge!','¡Enférmate!','Get sick!'),
    N('Una palabra nueva en tu chillka: kutrantu-, «enfermarse». Dicha como orden («kutrantunge»), el wekufü se enferma: le duele un poco ahora, y más cada ronda, y pega más débil.','A new word in your chillka: kutrantu-, "get sick". Said as an order («kutrantunge»), the wekufü gets sick: it hurts a little now, and more each round, and it hits weaker.'),
    N('Y en «Dungun» las órdenes que dañan llevan ★: amutu-, lef-, trana-, trafo-, wüñotreka- y kutrantu-. Cada una hace además lo suyo.','And in «Dungun» the orders that hurt are marked ★: amutu-, lef-, trana-, trafo-, wüñotreka- and kutrantu-. Each also does its own thing.')],kcTop);
  return true}

/* ---------- Trawün: the verb, then who does it ---------- */
const KC_TW={kewa:{ok:{yu:2,'iñ':3},no:['mu','n'],es:'pelear · -ayu: un golpe grande a uno · -aiñ: un golpe enorme',en:'fight · -ayu: a heavy blow on one · -aiñ: an enormous blow'},
  'ütrüftu':{ok:{nge:0,yu:1,'iñ':2},no:['mu'],es:'tirar piedras · -nge: ella tira (gratis) · -ayu: más fuerte · baja a los que vuelan',en:'throw stones · -nge: she throws (free) · -ayu: harder · brings flyers down'},
  'wirarü':{ok:{yu:1,'iñ':2},no:['mu','n'],es:'gritar · a todos: daño y miedo',en:'shout · at all of them: damage and fear'},
  'ülkantu':{ok:{nge:0,yu:1,'iñ':2},no:['mu'],es:'cantar · -nge: ella canta para uno (gratis) · -ayu: sanan los dos',en:'sing · -nge: she sings for one (free) · -ayu: you both heal'},
  'trawü':{ok:{yu:1,'iñ':2},no:['mu','n'],es:'juntarse · se reparten los golpes',en:'come together · you share the blows'},
  'kintu':{ok:{yu:1,'iñ':2},no:['mu','n'],es:'buscar · encuentran a los escondidos y sus puntos débiles',en:'look for · you find the hidden and their weak points'},
  'awkantu':{ok:{yu:1,'iñ':2},no:['mu','n'],es:'jugar · hacen ruido: algunos pierden el turno',en:'play · you make noise: some lose their turn'},
  'wüñotreka':{ok:{yu:1,'iñ':2},no:['mu','nge'],es:'retroceder · los que caminan pegan la mitad',en:'step back · the walkers hit for half'}};
const KC_PER={nge:['una orden a uno: '+'ella sola','an order to one: she alone'],yu:['tú y yo','you and I'],'iñ':['todos nosotros (tres o más)','all of us (three or more)'],mu:['ustedes dos (una orden a dos)','you two (an order to two)'],n:['yo, solo','I, alone']};
function kcIn(r){const F=S.flags||{};if(kmNw())return{ok:true,three:true};
  if(F.ky_kom&&KY_KOM[r]){if(B.komUsed)return{ok:true,dis:true};return{ok:true,lof:true}}return{ok:false}}
function kcTeam(){const en=S.gloss==='en';
  const opts=Object.keys(KC_TW).filter(r=>typeof kyfTwOpen!=='function'||kyfTwOpen(r)||B.kyOnlyVerb===r).map(r=>({m:r+'-'+(typeof kyfTwNew==='function'&&kyfTwNew(r)?' ✦':''),g:KC_TW[r][en?'en':'es'],v:r,dis:!!(B.kyOnlyVerb&&B.kyOnlyVerb!==r)})).concat(typeof rmAmuleOpt==='function'?rmAmuleOpt(en):[]).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'¿Qué hacen juntos? Elige el verbo.',en:'What do you do together? Choose the verb.'},opts,r=>{if(!r||r==='x')return kcTop();if(r==='amule')return rmAmule();kcEnd(r)},true)}
function kcEnd(r){const en=S.gloss==='en',h=!!S.hints,V=KC_TW[r],pt=B.pt,inn=kcIn(r);
  const ends=Object.keys(V.ok).concat(V.no),opts=kyShuf(ends).map(e=>{let g=h?KC_PER[e][en?1:0].replace('ella',pt.name).replace('she',pt.name):'';
      /* Dec 18 playtest: no cost tag on any ending (only the right ones had one, so it gave the answer away) */
      return{m:kmWord(r,e),g,v:e,dis:(e==='iñ'&&!!inn.dis)||!!(B.kyOnlyEnd&&e!==B.kyOnlyEnd)}}).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+'___',es:'¿Quién lo hace? La terminación lo dice. (Hacerlo juntos cuesta newen.)',en:'Who does it? The ending says. (Doing it together costs newen.)'},opts,e=>{
    if(!e||e==='x')return kcTeam();
    const right=(e in V.ok)&&(e!=='iñ'||inn.ok);
    if(!right)return kcWrong(r,e);
    if(typeof kyfRepNote==='function')kyfRepNote(r);
    const cost=e==='iñ'?(inn.three?V.ok['iñ']:0):V.ok[e],need=r==='ülkantu'?kmPtWhy(en,1):kmPtWhy(en);
    if(need){sfx('bad');return say([N(need+'.',need+'.')],()=>kcEnd(r))}
    if((S.sp||0)<cost){sfx('bad');return say([N('Para '+kmWord(r,e)+' necesitas '+cost+' newen.','For '+kmWord(r,e)+' you need '+cost+' newen.')],()=>kcEnd(r))}
    if(e==='nge')return r==='ütrüftu'?kmThrow(0):kmSing();
    if(e==='yu')return r==='ütrüftu'?kmThrow(1):kyCombo(r);
    if(inn.three)return kcAll(r);
    return kyKom(r)},true)}
function kcWrong(r,e){const pt=B.pt,nm=pt.name,w=kmWord(r,e);sfx('bad');let why;
  if(e==='mu')why=['-mu les habla a otros dos («ustedes dos»): es una orden. Para hacerlo con '+nm+': -ayu, «tú y yo».','-mu speaks to two others ("you two"): it is an order. To do it with '+nm+': -ayu, "you and I".'];
  else if(e==='n')why=['-n es «yo», tú solo. Para hacerlo con '+nm+': -ayu.','-n is "I", you alone. To do it with '+nm+': -ayu.'];
  else if(e==='nge')why=[w+' es una orden: '+nm+' lo haría sola, y tú no. Para hacerlo juntos: -ayu.',w+' is an order: '+nm+' would do it alone, without you. To do it together: -ayu.'];
  else if(e==='iñ')why=['-aiñ es «todos nosotros», tres o más. Ahora son dos, tú y '+nm+': -ayu.','-aiñ is "all of us", three or more. Right now you are two, you and '+nm+': -ayu.'];
  else why=['Esa terminación no sirve aquí.','That ending does not work here.'];
  const ls=[L(S.name,w+'!','…','…'),N(nm+' te mira sin entender. '+why[0]+' Se te va la ronda.',nm+' looks at you, puzzled. '+why[1]+' The round slips by.')];
  if(B.o.kytut){ls[1]=N(why[0]+' Prueba otra vez.',why[1]+' Try again.');return say(ls,()=>kcEnd(r))}
  say(ls,enemyPhase)}
/* -aiñ with Nawel there: the three of you */
function kcAll(r){const pt=B.pt,al=aliveE(),c=KY_COMBOS[r],fx=[],fxe=[];B.ptUsed=1;B.nwUsed=1;B.turnOf='both';kmCost(2);
  const head=L(S.name+' · '+pt.name+' · Nawel',kmWord(r,'iñ')+'!',(c.hes||'').replace(', tú y yo!',', los tres!'),'Let\'s '+c.en+', the three of us!');
  head.fx=()=>{sfx('lvl');B.flash=12;B.heroA=16;B.shake=6;spark(LW-50,105,'#ffe890',22)};
  const hitAll=mult=>{for(const e of al){const air=ET[e.t].fly&&e.gr<=0;kyHit(e,Math.max(1,Math.round((atk()+rnd(3))*mult*(air?.7:1))),fx,fxe)}};
  if(r==='kewa')return kyPickTarget(tg=>{fx.push('Los tres caen juntos sobre '+tg.label+'.');fxe.push('The three of you fall on '+tg.label+' together.');kyHit(tg,Math.round((atk()+rnd(4)+2)*2.3),fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])});
  if(r==='ütrüftu'){fx.push('Una lluvia de piedras: ninguno queda en el aire.');fxe.push('A hail of stones: none is left in the air.');for(const e of al)if(ET[e.t].fly)e.gr=3;hitAll(.8)}
  else if(r==='wirarü'){fx.push('Un grito a tres voces.');fxe.push('A three-voice shout.');hitAll(.9);for(const e of al)if(e.hp>0&&!ET[e.t].boss&&Math.random()<.5)e.stun=1}
  else if(r==='ülkantu'){const a=Math.ceil(maxHP()*.4),b=Math.ceil(pt.max*.4);S.hp=Math.min(maxHP(),S.hp+a);pt.hp=Math.min(pt.max,pt.hp+b);for(const e of al)e.fear=Math.max(e.fear||0,2);
    fx.push('Cantan los tres: tú +'+a+', '+pt.name+' +'+b+'. Los wekufü retroceden.');fxe.push('The three of you sing: you +'+a+', '+pt.name+' +'+b+'. The wekufü draw back.');if(typeof kySong==='function')kySong(fx,fxe,al,pt);
    head.fx=()=>{sfx('heal');B.heroA=16;spark(60,30,'#aef2c0',20)};return say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
  else if(r==='trawü'){pt.guard=3;B.back=3;fx.push('Los tres hombro con hombro: tres rondas de golpes a la mitad.');fxe.push('The three of you shoulder to shoulder: three rounds of blows at half.');return say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
  else if(r==='kintu'){for(const e of al){e.hidden=0;e.hideT=0;e.down=1}fx.push('Nawel los ve primero: no queda nadie escondido, y a todos les ven el punto débil.');fxe.push('Nawel sees them first: no one stays hidden, and you see every weak point.');return say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
  else if(r==='awkantu'){let n=0;for(const e of al)if(Math.random()<(ET[e.t].boss?.4:.8)){e.stun=1;n++}fx.push(n?'Tanto ruido hacen que '+n+' pierde'+(n>1?'n':'')+' su turno.':'Hacen ruido, pero nadie se distrae.');fxe.push(n?'You make so much noise that '+n+' lose'+(n>1?'':'s')+' a turn.':'You make noise, but no one is distracted.');return say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
  else if(r==='wüñotreka'){B.back=3;fx.push('Los tres dan un paso atrás: tres rondas en que los que caminan pegan la mitad.');fxe.push('The three of you step back: for three rounds the walkers hit for half.');return say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
  const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])}

/* ---------- Newen: the strikes, and the powers won ---------- */
function kcNewenOpts(en){const F=S.flags||{},pt=kmPt(),o=[];
  for(const k of ['wino','kuruf','lawen','laww']){const s=SPECIALS[k];if(k==='laww'&&!F.lawW)continue;o.push({m:s.m+' · '+s.cost,g:G(s),v:'sp_'+k,dis:(S.sp||0)<s.cost})}
  if(F.ky_pe&&F.ky_open)o.push({m:'-pe · Mütrümün',g:(pt&&kmPtWhy(en,1))||kmSp(1,en)||(en?'calls (llamados): call the weather with -pe; it strikes all, and stays three rounds · 1 newen':'llamados: llama al clima con -pe; golpea a todos, y se queda tres rondas · 1 newen'),v:'pe',dis:!!((pt&&kmPtWhy(en,1))||kmSp(1,en))});
  if(pt&&F.ky_a)o.push({m:'-a- · Femayu',g:B.promise?(en?'a promise is pending':'ya hay una promesa'):kmSp(2,en)||(en?'a promise for next round · 2 newen':'una promesa para la próxima ronda · 2 newen'),v:'kya',dis:!!B.promise||(S.sp||0)<2});
  if(F.kimke)o.push({m:F.ky_le?'-ke- -le- · Kimün':'-ke- · Kimün',g:F.ky_le?(en?'its habit (-ke-) or what it is doing (-le-) · +1 newen':'su costumbre (-ke-) o lo que hace ahora (-le-) · +1 newen'):(en?'its habit (-ke-): its blows at half · +1 newen':'su costumbre (-ke-): sus golpes a la mitad · +1 newen'),v:'kim'});
  if(!pt&&F.ky_open)o.push({m:'-chi · Femchi',g:en?'alone: "let me..."':'solo: «déjame...»',v:'kychi'});
  return o}
function kcNewen(){const en=S.gloss==='en';
  choose({es:'Newen: '+(S.sp||0)+'/'+SPMAX+'. Cada orden bien dicha carga uno.',en:'Newen: '+(S.sp||0)+'/'+SPMAX+'. Every order said right charges one.'},kcNewenOpts(en).concat([{m:en?'Back':'Volver',v:'x'}]),v=>{
    if(!v||v==='x')return kcTop();
    if(v==='pe')return kyPickWx();
    if(v==='kya')return kyPickPromise();
    if(v==='kim')return kyPickKnow();
    if(v==='kychi')return kyPickSolo();
    if(v.startsWith('sp_')){const k=v.slice(3);if(k==='wino'){const al=aliveE();if(al.length===1)return doSpecial(k,al[0]);
        return choose({es:'¿A cuál?',en:'Which one?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return kcNewen();doSpecial(k,B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
      return doSpecial(k)}
    kcNewen()},true)}

/* ---------- -pe: Kewün's weather over the battle, and a blow to all when it comes ---------- */
function kcWxHit(k,fx,fxe){if(!/^(mawun|pire|kuruf|antu)$/.test(k))return;B.wxBurst=60;
  for(const e of aliveE()){if(e.hp<=0)continue;const T=ET[e.t];let m=.45;
    if(k==='mawun'&&KY_FIRE.includes(e.t))m=.9;if(k==='antu'&&KY_COLD.includes(e.t))m=.9;
    if(k==='kuruf'&&T.fly){m=.7;e.gr=Math.max(e.gr||0,2)}
    kyHit(e,Math.max(1,Math.round((atk()+rnd(3))*m)),fx,fxe);
    if(k==='pire'&&!T.boss&&!KY_COLD.includes(e.t)&&e.hp>0&&Math.random()<.3)e.stun=1}}
{const _wb=wxBattle;wxBattle=function(c,w){if(w&&typeof w==='object'){if(!(w.t>0))return;const k=w.k==='nomawun'?'antu':w.k,burst=B&&B.wxBurst>0;
    if(k==='antu'){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(LW*.82,-10,6,LW*.82,-10,LW*.9);const a=burst?.34:.16;
      g.addColorStop(0,'rgba(255,236,190,'+a+')');g.addColorStop(1,'rgba(255,236,190,0)');c.fillStyle=g;c.fillRect(0,0,LW,LH);c.restore()}
    else{_wb.call(this,c,k);if(burst){const f0=frame;frame+=17;try{_wb.call(this,c,k)}finally{frame=f0}}}
    if(burst){B.wxBurst--;const a=Math.min(1,B.wxBurst/30)*.14;c.fillStyle=k==='mawun'?'rgba(150,180,230,'+a+')':k==='pire'?'rgba(235,242,255,'+a+')':k==='kuruf'?'rgba(225,235,240,'+a+')':'rgba(255,220,150,'+a+')';c.fillRect(0,0,LW,LH)}
    return}
  return _wb.apply(this,arguments)}}

/* ---------- the first fight with Liwen, told for this menu ---------- */
kyTutStep=function(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='kc_tw';B.kyOnlyVerb='kewa';B.kyOnlyEnd='yu';S.sp=Math.max(S.sp||0,1);S.flags.kc_kutr=1;if(!S.roots.includes('kutrantu'))S.roots.push('kutrantu');return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Peleas como siempre: «Dungun» para darles órdenes. Pero ahora no estás '+kySolo()+': en «Trawün» está lo que hacen juntos.','You fight as always: «Dungun» to give them orders. But you are not alone now: «Trawün» holds what you do together.'),
    N('En «Trawün» eliges un verbo y después la terminación, que dice quién lo hace: -ayu es «tú y yo». Juntos pegan fuerte, y cuesta 1 newen (kewa-, 2).','In «Trawün» you choose a verb, then the ending, which says who does it: -ayu is "you and I". Together you hit hard, and it costs 1 newen (kewa-, 2).'),
    lw('Kewayayu!','¡Peleemos, tú y yo! «Trawün», «kewa-», y después -ayu.','Let\'s fight, you and I! «Trawün», «kewa-», then -ayu.')],kcTop),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly=null;B.kyOnlyVerb=null;B.kyOnlyEnd=null;return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('Las órdenes bien dichas cargan newen; lo que hacen juntos lo gasta. En «Dungun», las órdenes con ★ dañan: amutu-, lef-, trana-, trafo-, wüñotreka- y kutrantu-, «enfermarse», que es nueva.','Orders said right charge newen; what you do together spends it. In «Dungun», the orders marked ★ do damage: amutu-, lef-, trana-, trafo-, wüñotreka- and kutrantu-, "get sick", which is new.'),
    N('Si me pides algo a mí sola, es una orden a una persona: -nge. «Ütrüftunge»: tiro una piedra. «Ülkantunge»: canto. Eso no cuesta nada. Si te equivocas de terminación, se pierde la ronda. Y «?» lo explica todo.','If you ask me alone, it is an order to one person: -nge. «Ütrüftunge»: I throw a stone. «Ülkantunge»: I sing. That costs nothing. Get the ending wrong and the round is lost. And «?» explains it all.'),
    N('Más adelante, en «Newen», vas a encontrar «-pe · Mütrümün»: los llamados. Con -pe pides que algo pase (mawünpe, «que llueva»), y el clima que llamas golpea a todos los wekufü.','Later on, in «Newen», you will find «-pe · Mütrümün»: the calls. With -pe you ask that something happen (mawünpe, "let it rain"), and the weather you call strikes all the wekufü.')],kcTop),true}
  return false};
kyHelp=function(){const pt=B.pt?B.pt.name:'Liwen';
  say([N('Cada ronda dices una sola palabra.','Each round you say a single word.'),
    N('«Dungun»: órdenes a los wekufü, como siempre. La terminación dice a cuántos les hablas: -nge a uno, -mu a dos, -mün a tres o más. Bien dicha, ganas 1 newen. Las raíces con ★ dañan, y cada una hace además lo suyo.','«Dungun»: orders to the wekufü, as always. The ending says how many you speak to: -nge to one, -mu to two, -mün to three or more. Said right, you gain 1 newen. The roots marked ★ do damage, and each also does its own thing.'),
    N('«Trawün»: lo que hacen juntos. Eliges el verbo y después quién lo hace: -nge, '+pt+' sola (gratis); -ayu, '+pt+' y tú (1 newen; kewa-, 2); -aiñ, todos: los tres cuando está Nawel (2 newen; kewa-, 3), o el lof una vez por pelea. -mu y -n no sirven aquí: se pierde la ronda.','«Trawün»: what you do together. You choose the verb, then who does it: -nge, '+pt+' alone (free); -ayu, '+pt+' and you (1 newen; kewa-, 2); -aiñ, all of you: the three of you when Nawel is there (2 newen; kewa-, 3), or the lof once per fight. -mu and -n do not work here: the round is lost.'),
    N('Los wekufü grandes se acostumbran: la misma raíz tres turnos seguidos les duele menos. Cambia de palabra, o haz otra cosa un turno, y vuelve a doler.','The big wekufü get used to it: the same root three turns in a row hurts them less. Change words, or do something else for a turn, and it hurts again.'),
    N('«Newen»: los golpes de newen y los poderes que vas ganando: «-pe · Mütrümün», los llamados (con -pe pides que algo pase: llamas al clima, y golpea a todos); -a-, las promesas; -ke- y -le-, Kimün.','«Newen»: the newen strikes and the powers you win along the way: «-pe · Mütrümün», the calls (with -pe you ask that something happen: you call the weather, and it strikes all); -a-, the promises; -ke- and -le-, Kimün.')],kcTop)};

/* ---------- the orders' hit animations (Gemini, Dec 17; tools/kuyfi_vfx.py -> RMVFX) ----------
   amutu- wind, lef- a blow and a dust trail, trana- a slash and dizzy stars, trafo- cracks and flying shards,
   wüñotreka- chevrons sliding back, kutrantu- a green haze; six frames over each wekufü the order reached.
   And while a wekufü is sick, the bubbles rise over its head. */
const RMVFXI={};
function rmVfxFrames(k){if(typeof RMVFX==='undefined'||!RMVFX[k])return null;let q=RMVFXI[k];
  if(!q)q=RMVFXI[k]=RMVFX[k].map(u=>{const i=new Image();i.src=u;return i});return q.every(i=>i.complete&&i.naturalWidth)?q:null}
setTimeout(()=>{if(typeof RMVFX!=='undefined')for(const k in RMVFX)rmVfxFrames(k)},2000);
function rmVfxPlay(r,targets){if(!B||typeof RMVFX==='undefined'||!RMVFX[r])return;B.rmVfx=B.rmVfx||[];
  for(const e of targets){const p=epos(e);B.rmVfx.push({k:r,x:p.x,y:p.y,t:0})}}
function rmVfxDraw(c){if(!B)return;
  if(B.rmVfx&&B.rmVfx.length){const S0=64,per=5;
    for(const v of B.rmVfx){const fr=rmVfxFrames(v.k);v.t++;if(!fr)continue;const i=Math.floor(v.t/per);if(i>=fr.length){v.done=1;continue}
      c.drawImage(fr[i],Math.round(v.x-S0/2),Math.round(v.y-S0/2),S0,S0)}
    B.rmVfx=B.rmVfx.filter(v=>!v.done)}
  const bub=rmVfxFrames('sick');if(!bub||!B.en)return;
  for(const e of B.en){if(e.dead||e.hp<=0||!(e.sick>0))continue;const p=epos(e),h=(ET[e.t]&&ET[e.t].bs)||48;
    c.drawImage(bub[Math.floor(frame/18)%2],Math.round(p.x-16),Math.round(p.y-h*.55-28),32,32)}}

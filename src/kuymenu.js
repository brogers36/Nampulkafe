/* ============================================================
   KUYFI MAPU: one word per round, sorted by what it does (Dec 13)
   Brandon: "the battle system is still cumbersome the way it is set up; people will just spam kewayayu or amutunge."
   He chose: one word per round (Liwen and Nawel act only when your word includes them), -ayu stops refunding newen, and
   "the categories and functions of all the options need to be more concrete and clear: a category for inflicting damage,
   another for healing, another for state changes such as fear, sleep, retreat, another for summons, and another for items."
   The menu:
     (second pass, below: the verbs done with others are chosen as verb + ending: ütrüftunge/ütrüftuayu, kewayayu/kewayayu,
      ülkantunge/ülkantuayu/ülkantuayu, trawüayu, kelluaeyu/kelluaen, kintuayu, awkantuayu; alone, -chi)
     Atacar   amutu- (you say it: -nge to one, -mu to two, -mün to three or more; a right ending gives +1 newen)
              ütrüftu- (Liwen's stone, or both) · Pengenge (Nawel: double on those that hide) · kewa- (together, or promised)
              Wiño (2 newen) · Kürüf (3 newen)
     Curar    Ülkantun (Liwen sings for one of you) · ülkantuayu (both sing: both heal · 1) · trawüayu (share the blows · 1)
              promises: ülkantuayu, kelluaeyu, kelluaen (2) · Lawentun (2)
     Estados  the orders that change what a wekufü does: umawtu- sleep, llüka- fear, lef- run off, nagtu- come down,
              trana- fall, trafo- break, wütre- cold, tripa- come out, ñam- vanish... (-nge/-mu/-mün, -kil- for "don't")
              Wewpin (bosses) · Kimün (-ke- -le-, +1 newen) · kintuayu (find the hidden · 1) · awkantuayu (distract · 1)
     Llamar   the lof, -aiñ (once per fight) · the weather, -pe (Liwen)
     Cosas    items, the trutruka
   Alone (before Liwen, when she falls, where the party splits) the same five, with -chi ("let me...") in place of -ayu.
   The economy: orders said right charge newen; what you do together spends it. So the best word keeps changing.
   ============================================================ */
const KM_ROOTFX={amutu:['tu golpe','your blow'],umawtu:['se duerme','falls asleep'],'llüka':['golpea más débil','hits weaker'],lef:['se va si está débil','leaves if weak'],
  nagtu:['el que vuela baja','a flyer comes down'],trana:['cae: pierde el turno, el próximo golpe pega más','falls: loses its turn, next blow hits harder'],
  trafo:['se le quiebra la coraza','its crust cracks'],'wütre':['tirita y pierde el turno; apaga el fuego','shivers, loses its turn; puts out fire'],
  tripa:['sale de la niebla','comes out of the fog'],'ñam':['se va si está muy débil','vanishes if very weak'],'küpa':['¡se te lanza! (con -kil-: no te alcanza)','rushes at you! (with -kil-: cannot reach you)'],
  llako:['se calma','calms down'],nepe:['despierta','wakes up'],'wüñotreka':['retrocede','steps back']};
const kmOn=()=>!!(B&&B.o&&!B.o.tut);
/* from Kewün's playtests (Dec 15): after a blow that could not land, the menus of the next turn show the word to use */
function kmRootHint(en){const hr=B.hintRoot;if(!hr)return undefined;B.hintRoot=0;
  if(!(S.roots||[]).includes(hr)||!aliveE().some(e=>hr==='nagtu'?ET[e.t]&&ET[e.t].fly&&e.gr<=0:e.dreaming))return undefined;
  const w=hr==='nagtu'?(en?'It flies':'Vuela'):(en?'Sleepwalking':'Duerme');return '<span class="endhint">'+w+' → '+hr+'- · '+'Dungun'+'</span>'}
const kmPt=()=>KY_PARTY();
const kmPtWhy=(en,sing)=>{const pt=B.pt;if(B.kyFrozen>0)return B.kmWeb?(en?pt.name+' is wrapped in stone thread':pt.name+' está envuelta en hilo de piedra'):(en?pt.name+' is frozen stiff':pt.name+' está tiesa de escarcha');if(sing&&pt.mute>0)return en?pt.name+' cannot speak':pt.name+' no puede hablar';return ''};
const kmSp=(n,en)=>(S.sp||0)<n?(en?'needs '+n+' newen':'necesita '+n+' newen'):'';
const kmCost=n=>{S.sp=Math.max(0,(S.sp||0)-n)};
const kmNw=()=>typeof kyNw==='function'&&kyNw();
/* each option: m the word, g what it does (plain), v the action, dis + why */
function kmOpt(m,g,v,why){return why?{m,g:why,v,dis:true}:{m,g,v}}
/* Dec 13, second pass (Brandon: "it is supposed to be a learner game"): the verbs you do with others no longer come as
   finished words. You choose the verb, its line says in plain words who can do what with it, and then you choose the
   ending. The ending decides who does it (-nge: Liwen alone, an order to one; -ayu: the two of you; -a-: a promise),
   and a wrong ending loses the round, as a wrong order does. Alone, the right ending is -chi ("let me..."). */
const KM_PER={n:['yo','I'],nge:['a otro, a uno: Liwen','to one other: Liwen'],yu:['tú y yo','you and I'],mu:['a otros dos','to two others'],
  ayu:['los dos, después (promesa)','we two, later (a promise)'],aeyu:['yo a ti, después','I you, later'],aen:['tú a mí, después','you me, later'],an:['yo, después','I, later'],chi:['déjame (solo yo)','let me (just me)']};
/* in the party: ok = the endings that work and what each costs; no = the wrong ones shown beside them */
const KM_PV={ütrüftu:{ok:{nge:0,yu:1},no:['mu','n'],es:'tirar piedras · ella sola: a uno, el doble a los que vuelan, y los baja · los dos: más fuerte (1 newen)',en:'throw stones · she alone: at one, double on those that fly, brings them down · the two of you: harder (1 newen)'},
  kewa:{ok:{yu:1},no:['mu','n'],es:'pelear · los dos: un golpe grande a uno (1 newen)',en:'fight · the two of you: a heavy blow on one (1 newen)'},
  ülkantu:{ok:{nge:0,yu:1},no:['mu'],es:'cantar · ella sola: cura a uno · los dos: curan los dos y los calman (1 newen)',en:'sing · she alone: heals one · the two of you: you both heal and calm them (1 newen)'},
  trawü:{ok:{yu:1},no:['n','mu'],es:'juntarse · los dos: dos rondas repartiéndose los golpes (1 newen)',en:'come together · the two of you: two rounds sharing the blows (1 newen)'},
  kellu:{ok:{aeyu:2,aen:2},no:['ayu','an'],es:'ayudar · prometido: tú la cubres a ella, o ella te cubre a ti, dos rondas (2 newen)',en:'help · promised: you cover her, or she covers you, two rounds (2 newen)'},
  kintu:{ok:{yu:1},no:['mu','n'],es:'buscar · los dos: encuentran a los escondidos y sus puntos débiles (1 newen)',en:'look for · the two of you: find the hidden and their weak points (1 newen)'},
  awkantu:{ok:{yu:1},no:['mu','n'],es:'jugar · los dos: hacen ruido y algunos pierden su turno (1 newen)',en:'play · the two of you: make noise and some lose their turn (1 newen)'}};
/* alone */
const KM_SV={kewa:['pelear · tú solo: golpeas a uno','fight · you alone: you strike one'],ütrüftu:['tirar · tú solo: una piedra a uno; baja a los que vuelan','throw · you alone: a stone at one; brings flyers down'],
  ülkantu:['cantar · tú solo: te curas un poco','sing · you alone: you heal a little'],wüñotreka:['retroceder · tú solo: esta ronda los que caminan pegan la mitad','step back · you alone: this round the walkers hit for half'],
  kintu:['buscar · tú solo: encuentras a los escondidos','look for · you alone: you find the hidden'],awkantu:['jugar · tú solo: distraes a uno','play · you alone: you distract one'],wirarü:['gritar · tú solo: se encogen de miedo','shout · you alone: they flinch with fear']};
const kmVerb=(r,en)=>{if(kmPt()){const V=KM_PV[r];let g=en?V.en:V.es;if(!S.flags.ky_a)g=g.split(' · ').filter(x=>!/^(prometido|promised)/.test(x)).join(' · ');return {m:r+'-',g,v:'v_'+r}}
  return {m:r+'-',g:KM_SV[r][en?1:0],v:'v_'+r}};
function kmAtk(en){const F=S.flags||{},o=[],pt=kmPt();
  if(S.roots.includes('amutu'))o.push(kmOpt('amutu-',en?'"go away!" · your blow: to one (-nge) or to all (-mu two, -mün three or more) · +1 newen':'«¡vete!» · tu golpe: a uno (-nge) o a todos (-mu dos, -mün tres o más) · +1 newen','amutu'));
  if(pt){o.push(kmVerb('ütrüftu',en));o.push(kmVerb('kewa',en))}
  if(pt&&kmNw())o.push(kmOpt('Pengenge',en?'Nawel at one · double on those that hide, and brings them out':'Nawel a uno · el doble a los que se esconden, y los saca','nw_word'));
  if(!pt&&F.ky_open){o.push(kmVerb('kewa',en));o.push(kmVerb('ütrüftu',en))}
  o.push(kmOpt('Wiño',en?'newen strike: triple damage to one · 2 newen':'golpe de newen: daño triple a uno · 2 newen','sp_wino',kmSp(2,en)));
  o.push(kmOpt('Kürüf',en?'the wind: hits everyone hard, brings flyers down · 3 newen':'el viento: golpea fuerte a todos, baja a los que vuelan · 3 newen','sp_kuruf',kmSp(3,en)));
  return o}
function kmHeal(en){const F=S.flags||{},o=[],pt=kmPt();
  if(pt){o.push(kmVerb('ülkantu',en));o.push(kmVerb('trawü',en));if(F.ky_a)o.push(kmVerb('kellu',en))}
  else if(F.ky_open){o.push(kmVerb('ülkantu',en));o.push(kmVerb('wüñotreka',en))}
  o.push(kmOpt('Lawentun',en?'medicine: +2 hearts, lifts the curse · 2 newen':'remedio: +2 piwke, quita la maldición · 2 newen','sp_lawen',kmSp(2,en)));
  if(F.lawW)o.push(kmOpt('Lawentuwün',en?'heal yourself whole (each use heals less) · 1 newen':'sanarte entero (cada vez sana menos) · 1 newen','sp_laww',kmSp(1,en)));
  return o}
function kmState(en){const F=S.flags||{},o=[],pt=kmPt();
  if(typeof kyWpBoss==='function'&&kyWpBoss()){const w=kyWpOpt(en);o.push(Object.assign(w,{m:'Wewpin',g:w.dis?w.g:(en?'answer the boss in words: its guard drops two rounds · +1 newen':'contéstale al jefe con palabras: se le cae la guardia dos rondas · +1 newen')}))}
  if(F.kimke)o.push(kmOpt('Kimün',F.ky_le?(en?'say its habit (-ke-) or what it is doing (-le-) · +1 newen':'di su costumbre (-ke-) o lo que hace ahora (-le-) · +1 newen'):(en?'say its habit (-ke-): its blows land at half · +1 newen':'di su costumbre (-ke-): sus golpes llegan a la mitad · +1 newen'),'kim'));
  if(pt){o.push(kmVerb('kintu',en));o.push(kmVerb('awkantu',en))}
  else if(F.ky_open){o.push(kmVerb('kintu',en));o.push(kmVerb('awkantu',en));o.push(kmVerb('wirarü',en))}
  const kil=S.runes.includes('kil'),kon=kil&&!!B.kilOn;
  if(kil)o.push({m:kon?'-kil- ✓':'-kil- ·',g:kon?(en?"on: don't...! (tap to turn off)":'activado: ¡no...! (toca para quitarlo)'):(en?"off: tap to add don't...!":'desactivado: toca para agregar ¡no...!'),v:'__kil'});
  for(const r of S.roots){if(r==='amutu')continue;const R=ROOTS[r];if(!R)continue;const gone=B.kyGone&&B.kyGone[r]>0,fx=KM_ROOTFX[r];
    o.push({m:kon?R.m.replace(/-$/,'')+'kil-':R.m,g:gone?(en?'(swallowed by the Ifünche)':'(tragada por el Ifünche)'):(en?R.en:R.es)+(fx?' → '+fx[en?1:0]:''),v:'r_'+r,dis:gone})}
  return o}
/* the ending: who does it */
const kmWord=(r,e)=>e==='yu'?kyAF(r,'ayu'):e==='iñ'?kyAF(r,'aiñ'):/^a/.test(e)?kyAF(r,e):r+e;   // Dec 19 (Brandon): first-person commands take the future: ülkantuayu, yeayu, kewayaiñ
function kmEnd(r){const en=S.gloss==='en',h=!!S.hints,pt=kmPt();
  const ends=pt?Object.keys(KM_PV[r].ok).filter(e=>S.flags.ky_a||!/^a/.test(e)).concat(KM_PV[r].no):['chi','yu','nge'];
  const opts=kyShuf(ends).map(e=>({m:kmWord(r,e),g:h?KM_PER[e][en?1:0]:'',v:e})).concat([{m:en?'Back':'Volver',v:'x'}]);
  if(B.kyOnly)for(const o of opts)if(o.v!=='x'&&o.v!==B.kyOnlyEnd)o.dis=true;
  choose({m:r+'___',es:pt?'¿Quién lo hace? La terminación lo dice.':'Estás '+kySolo()+'. ¿Quién lo hace?',en:pt?'Who does it? The ending says.':'You are alone. Who does it?'},opts,e=>{
    if(!e||e==='x')return kmCatMenu(B.kmCat);
    const ok=pt?KM_PV[r].ok:{chi:0};
    if(!(e in ok))return kmWrong(r,e);
    const cost=ok[e],need=e==='aeyu'?'':(r==='ülkantu'?kmPtWhy(en,1):kmPtWhy(en));
    if(pt&&need){sfx('bad');return say([N(need+'.',need+'.')],()=>kmEnd(r))}
    if((S.sp||0)<cost){sfx('bad');return say([N('Para '+kmWord(r,e)+' necesitas '+cost+' newen.','For '+kmWord(r,e)+' you need '+cost+' newen.')],()=>kmEnd(r))}
    if(pt&&B.promise&&/^a/.test(e)){sfx('bad');return say([N('Ya hay una promesa dicha.','A promise has already been spoken.')],()=>kmEnd(r))}
    if(!pt)return kyChi(r);
    if(e==='nge')return r==='ütrüftu'?kmThrow(0):kmSing();
    if(e==='yu')return r==='ütrüftu'?kmThrow(1):kyCombo(r);
    return kmPromise(r,e)},true)}
/* a wrong ending: the round is lost, and you are told why (in the first party fight you may try again) */
function kmWrong(r,e){const en=S.gloss==='en',pt=kmPt(),w=kmWord(r,e),nm=pt?B.pt.name:'';sfx('bad');
  let why;
  if(!pt)why=e==='yu'?['-ayu es «tú y yo». Ahora no hay nadie contigo: «déjame...» es -chi.','-ayu is "you and I". There is no one with you now: "let me..." is -chi.']:['-nge es una orden a otro. Lo haces tú: -chi, «déjame...».','-nge is an order to someone else. You are the one doing it: -chi, "let me...".'];
  else if(e==='mu')why=KY_WHY.mu;
  else if(e==='n')why=['-n es «yo», tú solo. '+(KM_PV[r].ok.nge!==undefined?'Para que lo haga '+nm+' sola: -nge. ':'')+'Para hacerlo con '+nm+': -ayu.','-n is "I", you alone. '+(KM_PV[r].ok.nge!==undefined?'For '+nm+' to do it alone: -nge. ':'')+'To do it with '+nm+': -ayu.'];
  else if(e==='an')why=KY_PROMNO.an;
  else if(r==='kellu'&&e==='ayu')why=KY_PROMNO.kellu;
  else why=['Esa terminación no sirve aquí.','That ending does not work here.'];
  const ls=[L(S.name,w+'!','…','…'),N((pt?nm+' te mira sin entender. ':'Nada pasa. ')+why[0]+' Se te va la ronda.',(pt?nm+' looks at you, puzzled. ':'Nothing happens. ')+why[1]+' The round slips by.')];
  if(B.o.kytut){ls[1]=N(why[0]+' Prueba otra vez.',why[1]+' Try again.');return say(ls,()=>kmEnd(r))}
  say(ls,enemyPhase)}
function kmCall(en){const F=S.flags||{},o=[],pt=kmPt();
  if(pt&&F.ky_kom)for(const r of ['kewa','ülkantu','trawü']){const w=typeof kyKomWhy==='function'?kyKomWhy(r,en):'';o.push(kmOpt(kmWord(r,'iñ'),(en?'the whole lof: ':'todo el lof: ')+(KY_KOMSHORT[r]?KY_KOMSHORT[r][en?1:0]:''),'kom_'+r,w))}
  if(F.ky_pe&&F.ky_open)o.push(kmOpt('-pe · Mütrümün',(pt?(en?B.pt.name+' calls':B.pt.name+' llama'):(en?'you call':'llamas'))+(en?' the weather (antüpe, kürüftupe...) · 1 newen':' al clima (antüpe, kürüftupe...) · 1 newen'),'pe',(pt?kmPtWhy(en,1):'')||kmSp(1,en)));
  return o}
const KM_CAT={atk:kmAtk,heal:kmHeal,st:kmState,call:kmCall};
const KM_IN={v_kewa:'atk',amutu:'atk'};   // for the tutorials' kyOnly
const kmKilOn=()=>!!(B&&B.kilOn&&S.runes&&S.runes.includes('kil'));
function kmTop(){const en=S.gloss==='en',pt=kmPt();B.cursor=null;B.kmCat=null;if(B)B.turnOf='hero';
  const n=k=>KM_CAT[k](en).filter(o=>o.v!=='__kil').length,o=[];   // a category is closed only when it is empty
  if(typeof kyMenuOpts==='function')for(const x of kyMenuOpts(en))if(!KM_OLD.has(x.v))o.push(Object.assign({},x,{v:'ko_'+x.v}));
  if(B.lanBoon)o.push({m:'Epu wiño!',g:en?'Gift of the lof: a double wiño strike, no newen needed (this round only)':'Regalo del lof: doble golpe de wiño, sin gastar newen (solo esta ronda)',v:'ww'});
  o.push({m:en?'Attack':'Atacar',g:en?'damage: your blow, '+(pt?B.pt.name+'\'s stone, together...':'-chi, newen...'):'daño: tu golpe, '+(pt?'la piedra de '+B.pt.name+', juntos...':'-chi, newen...'),v:'c_atk'});
  o.push({m:en?'Heal':'Curar',g:en?'life and cover: songs, protection, medicine':'vida y protección: cantos, cubrirse, remedio',v:'c_heal',dis:!n('heal')});
  o.push({m:en?'States':'Estados',g:(typeof kyWpBoss==='function'&&kyWpBoss()?'Wewpin · ':'')+(en?'sleep, fear, run off, come down... (orders give newen)':'dormir, miedo, huir, bajar... (las órdenes dan newen)'),v:'c_st'});
  if(n('call'))o.push({m:en?'Call':'Llamar',g:en?'the lof (-aiñ), the weather (-pe)':'el lof (-aiñ), el clima (-pe)',v:'c_call'});
  o.push({m:en?'Items':'Cosas',g:(en?'what you carry':'lo que llevas')+(S.gear.trutruka?(en?', the trutruka':', la trutruka'):''),v:'i'});
  if(!(B.o.boss||B.o.mini))o.push({m:en?'Run':'Huir',g:'Lef',v:'r'});
  o.push({m:'?',g:en?'what each one does':'qué hace cada una',v:'kyq'});
  if(B.kyOnly){const c=KM_IN[B.kyOnly];for(const x of o)if(x.v!=='c_'+c)x.dis=true}
  B.actor=null;
  const fr=typeof kyFront==='function'?kyFront(en):'';
  B.kmRmh=kmRootHint(en);
  /* Dec 18 (Brandon: "people can forget they have kil activated"): while -kil- is on, every menu says so, and States says it twice */
  const KO=kmKilOn(),kw=KO?['⚠ -kil- ACTIVADO: tus órdenes dirán «¡no...!» · ','⚠ -kil- ON: your orders will say "don\'t...!" · ']:['',''];
  if(KO)for(const x of o)if(x.v==='c_st')x.g=(en?'-kil- is ON (don\'t...!) · ':'-kil- ACTIVADO (¡no...!) · ')+x.g;
  choose({mh:B.kmRmh,es:kw[0]+(fr||'¿Qué haces?')+' · una palabra por ronda',en:kw[1]+(fr||'What do you do?')+' · one word a round'},o,v=>{
    if(!B)return;if(v!=='ww')B.lanBoon=0;
    if(v==='ww'){const tg=aliveE().find(x=>/^ngoyman/.test(x.t))||aliveE()[0];return doSpecial('wino2',tg)}
    if(v&&v.startsWith('ko_')){if(!kyMenuPick(v.slice(3)))kmTop();return}
    if(v&&v.startsWith('c_'))return kmCatMenu(v.slice(2));
    if(v==='i')return kmItems();
    if(v==='kyq')return kyHelp();
    if(v==='r'){if(B.o.arena)return say([L('','Lef!','Sales del Weichawe.','You leave the Weichawe.')],()=>endBattle('flee'));
      if(Math.random()<.65)return say([L('','Lef!','Huyes corriendo.','You run away.')],()=>endBattle('flee'));sfx('bad');return say([N('¡No pudiste escapar!','You could not get away!')],enemyPhase)}
    kmTop()},false)}
function kmCatMenu(cat){const en=S.gloss==='en';B.kmCat=cat;const o=KM_CAT[cat](en);
  if(B.kyOnly)for(const x of o)if(x.v!==B.kyOnly)x.dis=true;
  const T={atk:['Atacar · daño','Attack · damage'],heal:['Curar · vida y protección','Heal · life and cover'],st:['Estados · cambia lo que hace el wekufü','States · change what the wekufü does'],call:['Llamar','Call']}[cat];
  const kw=kmKilOn()?['⚠ -kil- ACTIVADO (¡no...!) · ','⚠ -kil- ON (don\'t...!) · ']:['',''];
  choose({mh:cat==='st'?B.kmRmh:undefined,es:kw[0]+T[0]+' · newen '+(S.sp||0)+'/'+SPMAX,en:kw[1]+T[1]+' · newen '+(S.sp||0)+'/'+SPMAX},o.concat([{m:en?'Back':'Volver',v:'x'}]),v=>{
    if(!v||v==='x'){B.kmCat=null;return kmTop()}
    kmDo(v)},true)}
function kmItems(){const en=S.gloss==='en';
  choose({es:'Cosas',en:'Items'},itemOpts().concat(S.gear.trutruka?[{m:'Trutruka',g:en?'Blow the horn: stuns all (once per fight)':'Tocar la trutruka: aturde a todos (1 vez por pelea)',v:'t',dis:!!B.trut}]:[]).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{
    if(!k||k==='x')return kmTop();if(k==='t')return bTrut();const l=useItem(k);say([l],enemyPhase)},true)}
/* doing it */
function kmDo(v){const back=()=>kmCatMenu(B.kmCat);
  if(v==='__kil'){B.kilOn=!B.kilOn;sfx('move');return back()}
  if(v==='amutu')return pickTarget('amutu',0);
  if(v.startsWith('r_'))return pickTarget(v.slice(2),S.runes.includes('kil')&&B.kilOn?1:0);
  if(v.startsWith('v_'))return kmEnd(v.slice(2));
  if(v==='nw_word')return kmNawel();
  if(v==='pt_sing')return kmSing();
  if(v.startsWith('yu_'))return kyCombo(v.slice(3));
  if(v.startsWith('chi_'))return kyChi(v.slice(4));
  if(v.startsWith('kom_'))return kyKom(v.slice(4));
  if(v.startsWith('pr_')){const p=v.slice(3).split('_');return kmPromise(p[0],p[1]||'ayu')}
  if(v==='pe')return kyPickWx();
  if(v==='kim')return kyPickKnow();
  if(v==='kywp')return kyWeupin();
  if(v.startsWith('sp_')){const k=v.slice(3);if(k==='wino'){const al=aliveE();if(al.length===1)return doSpecial(k,al[0]);
      return choose({es:'¿A cuál?',en:'Which one?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return back();doSpecial(k,B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
    return doSpecial(k)}
  back()}
/* back from a verb's "whom / which ending" goes to the category it came from */
{const _pr=pickRoot;pickRoot=function(){if(kmOn()&&B.kmCat)return kmCatMenu(B.kmCat);return _pr.apply(this,arguments)}}
/* Liwen's stone, Nawel's voice, Liwen's song: one word each, said in the round */
function kmThrow(both){const pt=B.pt;kyPickTarget(tg=>{const fx=[],fxe=[],air=ET[tg.t].fly&&!(tg.gr>0),dbl=kyKind(tg.t)==='fly';let d=both?Math.round((atk()+rnd(4)+2)*1.6):atk()+rnd(4)+1;if(dbl)d*=2;
  if(both)kmCost(1);
  const head=both?L(S.name+' · '+pt.name,'Ütrüftuayu!','¡Tiremos piedras, tú y yo!','Let\'s throw stones, you and I!'):L(pt.name,'Ütrüftun!','¡Tiro!','I throw!');head.fx=()=>{sfx('cast');pt.hit=0;if(both){B.flash=8;B.heroA=12}};
  if(air){tg.gr=both?3:2;fx.push((both?'Las piedras alcanzan':'La piedra alcanza')+' a '+tg.label+' en el aire: baja al suelo.');fxe.push('The '+(both?'stones catch ':'stone catches ')+tg.label+' in the air: it comes down to the ground.')}
  if(dbl){fx.push('¡Le pegan justo! Contra los que vuelan, las piedras valen el doble.');fxe.push('A clean hit! Against those that fly, the stones count double.')}
  kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}
function kmNawel(){kyPickTarget(tg=>{const fx=[],fxe=[],dbl=kyKind(tg.t)==='fog';let d=atk()+rnd(4);if(dbl)d*=2;
  const head=L('Nawel','Pengenge!','¡Déjate ver!','Let yourself be seen!');head.fx=()=>sfx('cast');
  if(tg.hidden){tg.hidden=0;tg.hideT=0;fx.push(tg.label+' ya no puede esconderse.');fxe.push(tg.label+' can no longer hide.')}
  if(dbl){fx.push('¡Le llega! A los que se esconden, la voz de Nawel los alcanza el doble.');fxe.push('It reaches! Those that hide, Nawel\'s voice catches them twice as hard.')}
  kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}
function kmSing(){const en=S.gloss==='en',pt=B.pt;   // ülkantunge: you ask her, she sings
  choose({es:'¿Para quién canta '+pt.name+'?',en:'Whom does '+pt.name+' sing for?'},[{m:S.name,g:S.hp+'/'+maxHP(),v:'h'},{m:pt.name,g:pt.hp+'/'+pt.max,v:'p'},{m:en?'Back':'Volver',v:'x'}],w=>{
    if(!w||w==='x')return kmCatMenu('heal');
    const a=w==='h'?Math.ceil(maxHP()*.2):Math.ceil(pt.max*.2);if(w==='h')S.hp=Math.min(maxHP(),S.hp+a);else pt.hp=Math.min(pt.max,pt.hp+a);
    say([Object.assign(L(pt.name,'Ülkantun.','Canto.','I sing.'),{fx:()=>sfx('heal')}),N(w==='h'?'Canta bajito para ti: +'+a+'.':'Canta para sí misma: +'+a+'.',w==='h'?'She sings softly for you: +'+a+'.':'She sings for herself: +'+a+'.')],enemyPhase)},true)}
/* a promise, said straight from its category (the same promises as kyPromEnd, now one word) */
function kmPromise(r,e){const en=S.gloss==='en';
  const go=tg=>{kmCost(2);B.promise={r,e,t:B.turn,tg:tg?B.en.indexOf(tg):-1};
    const head=L(S.name,kyAF(r,e)+'!',({ayu:'¡Lo haremos los dos!',aeyu:'¡Te ayudaré!',aen:'¡Me ayudarás!'})[e],({ayu:'We two will!',aeyu:'I will help you!',aen:'You will help me!'})[e]);head.fx=()=>{sfx('ok');B.heroA=10};
    const ls=[head];
    if(r==='kellu'){if(e==='aeyu')B.coverHero=2;else B.coverPt=2;B.promise=null;
      ls.push(N(e==='aeyu'?'Te pones delante de '+B.pt.name+': por dos rondas, lo que iba hacia ella te llega a ti.':B.pt.name+' se pone delante de ti: por dos rondas recibe tus golpes, un poco más suaves.',e==='aeyu'?'You step in front of '+B.pt.name+': for two rounds, what was coming at her comes at you.':B.pt.name+' steps in front of you: for two rounds she takes your blows, a little softer.'))}
    else ls.push(N('La promesa queda dicha. Se cumple al comienzo de la próxima ronda.','The promise is spoken. It is kept at the start of the next round.'));
    say(ls,enemyPhase)};
  if(r==='kewa')return kyPickTarget(go);go(null)}
/* the menu itself is called from the base battleMenu (src/battle.js), so every hook before it still runs: the promise kept,
   the küllküll, the tutorials. Special commands other files add through kyMenuOpts (the finale's «Kom ül», «Kuku!») go on top. */
const KM_OLD=new Set(['kyrole','kyyu','kyab','kywp','kyq','kya','kyke','kychi','kype','kykom']);
/* one word a round: Liwen and Nawel no longer take turns of their own */
{const _ep=enemyPhase;enemyPhase=function(){if(B&&kmOn()){B.ptActed=1;B.nwActed=1;B.actor=null}return _ep.apply(this,arguments)}}
/* -ayu spends newen (1) instead of giving it back; the lof's -aiñ gives nothing back either (patched in kuyfi.js) */
{const _cd=kyComboDo;kyComboDo=function(){if(kmOn())kmCost(1);return _cd.apply(this,arguments)}}
/* help, for the new menu */
kyHelp=function(){const en=S.gloss==='en',pt=B.pt?B.pt.name:'Liwen';
  say([N('Cada ronda dices una sola palabra. Las palabras están por lo que hacen: Atacar (daño), Curar (vida y protección), Estados (dormir, miedo, huir, bajar…), Llamar (el lof, el clima) y Cosas.','Each round you say a single word. The words are sorted by what they do: Attack (damage), Heal (life and cover), States (sleep, fear, run off, come down…), Call (the lof, the weather) and Items.'),
    N('Las órdenes las dices tú, y la terminación dice a cuántos les hablas: -nge a uno, -mu a dos, -mün a tres o más. Si la terminación está bien, ganas 1 newen.','Orders are yours, and the ending says how many you speak to: -nge to one, -mu to two, -mün to three or more. If the ending is right, you gain 1 newen.'),
    N('Con los otros verbos (kewa-, ütrüftu-, ülkantu-...) eliges primero el verbo; su línea dice quién puede hacer qué. Después eliges la terminación, que dice quién lo hace: -nge, '+pt+' sola (una orden a una persona, gratis); -ayu, '+pt+' y tú (1 newen); -a-, una promesa para la próxima ronda (2 newen). Solo, sin '+pt+': -chi, «déjame...». Una terminación equivocada pierde la ronda.','With the other verbs (kewa-, ütrüftu-, ülkantu-...) you choose the verb first; its line says who can do what. Then you choose the ending, which says who does it: -nge, '+pt+' alone (an order to one person, free); -ayu, '+pt+' and you (1 newen); -a-, a promise for the next round (2 newen). Alone, without '+pt+': -chi, "let me...". A wrong ending loses the round.'),
    N('-aiñ, todo el lof, está en «Llamar» (una vez por pelea).','-aiñ, the whole lof, is in «Call» (once per fight).'),
    N('Así el newen va y viene: las órdenes bien dichas lo cargan, lo que hacen juntos lo gasta. Arriba dice qué tienes enfrente y cómo se mueve cada uno.','So the newen comes and goes: orders said right charge it, what you do together spends it. The heading says what you are facing and how each one moves.')],kmTop)};
/* the first fight with Liwen, told for the five categories */
{const _ts=kyTutStep;kyTutStep=function(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='v_kewa';B.kyOnlyEnd='yu';S.sp=Math.max(S.sp||0,1);return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Ahora no peleas solo. Cada ronda dices una palabra, y su terminación dice quién lo hace.','You are not fighting alone now. Each round you say one word, and its ending says who does it.'),
    N('Las palabras están por lo que hacen: Atacar, Curar, Estados, Llamar, Cosas. En «Atacar» está «kewa-», pelear. Después eliges la terminación, y la terminación dice quién lo hace: -ayu es «tú y yo». Juntos pegan fuerte, y cuesta 1 newen.','The words are sorted by what they do: Attack, Heal, States, Call, Items. In «Attack» there is «kewa-», fight. Then you choose the ending, and the ending says who does it: -ayu is "you and I". Together you hit hard, and it costs 1 newen.'),
    lw('Kewayayu!','¡Peleemos, tú y yo! Atacar, «kewa-», y después -ayu.','Let\'s fight, you and I! Attack, «kewa-», then -ayu.')],kmTop),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly=null;B.kyOnlyEnd=null;return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('El newen se gasta en lo que hacen juntos, y se carga con órdenes bien dichas. Tu orden es «amutu-» (en Atacar): -nge a uno, -mu a dos, -mün a tres o más.','Newen is spent on what you do together, and charged by orders said right. Your order is «amutu-» (in Attack): -nge to one, -mu to two, -mün to three or more.'),
    N('Si me pides algo a mí sola, es una orden a una persona: -nge. «Ütrüftunge»: tiro una piedra. «Ülkantunge»: canto. Eso no cuesta nada. Si te equivocas de terminación, se pierde la ronda. En «Estados» están las órdenes que duermen, asustan o hacen huir. Y «?» lo explica todo.','If you ask me alone, it is an order to one person: -nge. «Ütrüftunge»: I throw a stone. «Ülkantunge»: I sing. That costs nothing. Get the ending wrong and the round is lost. In «States» are the orders that put them to sleep, frighten them or make them run. And «?» explains it all.')],kmTop),true}
  return false}}

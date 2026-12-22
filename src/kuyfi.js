/* ============================================================
   KUYFI MAPU: the new battle layer (milestone 1)
   - the partner (Liwen) fights beside the hero
   - "Iñchiw": -ayu combos built with the partner
   - "Kimün": the -ke- reading of an enemy's habit
   - the Kolokolo, Pukem's boss (placeholder art: the dewü sprite)
   ============================================================ */
const KY_COMBOS={
  'ülkantu':{m:'ülkantu-',hes:'¡Cantemos, tú y yo!',es:'cantar',en:'sing',fx:{es:'Sanan los dos y los wekufü se aquietan un poco.',en:'You both heal and the wekufü settle a little.'}},
  'trawü':{m:'trawü-',hes:'¡Juntémonos, tú y yo!',es:'juntarse',en:'come together',fx:{es:'Durante dos turnos se reparten los golpes.',en:'For two turns you share the blows.'}},
  'wüñotreka':{m:'wüñotreka-',hes:'¡Retrocedamos, tú y yo!',es:'retroceder',en:'step back',fx:{es:'Los dos pasan atrás: los que no vuelan pegan la mitad por dos turnos.',en:'You both step back: those that do not fly hit for half, two turns.'}},
  'awkantu':{m:'awkantu-',hes:'¡Juguemos, tú y yo!',es:'jugar',en:'play',fx:{es:'Los distraen: algunos pierden su turno.',en:'You distract them: some lose their turn.'}},
  'kintu':{m:'kintu-',hes:'¡Busquemos, tú y yo!',es:'buscar',en:'look for',fx:{es:'Encuentran a los escondidos y sus puntos débiles.',en:'You find the hidden ones and their weak points.'}},
  'nütramka':{m:'nütramka-',hes:'¡Conversemos, tú y yo!',es:'conversar',en:'talk it over',fx:{es:'Se cuentan lo que viene: este turno los golpes llegan a la mitad.',en:'You tell each other what is coming: this turn the blows land at half.'}},
  'kewa':{m:'kewa-',hes:'¡Peleemos, tú y yo!',es:'pelear, golpear',en:'fight, strike',fx:{es:'Golpean juntos a uno: un golpe grande.',en:'You strike one together: a heavy blow.'},dmg:'one'},
  'wirarü':{m:'wirarü-',hes:'¡Gritemos, tú y yo!',es:'gritar',en:'shout',fx:{es:'Un grito a dos voces: pega a todos, un poco, y los asusta.',en:'A two-voice shout: hits all of them a little and frightens them.'},dmg:'all'},
  'ütrüftu':{m:'ütrüftu-',hes:'¡Tiremos piedras, tú y yo!',es:'tirar, lanzar',en:'throw',fx:{es:'Dos piedras: pegan a uno y bajan a los que vuelan.',en:'Two stones: they hit one and bring down the ones that fly.'},dmg:'one'}};
/* the words of all of us (-aiñ): when the lof comes running, once per fight */
const KY_KOM={
  'wirarü':{m:'wirarü-',hes:'¡Gritemos todos!',es:'gritar',en:'shout',fx:{es:'Todo el lof grita a la vez: pega fuerte a todos.',en:'The whole lof shouts at once: hits all of them hard.'}},
  'kewa':{m:'kewa-',hes:'¡Peleemos todos!',es:'pelear, golpear',en:'fight, strike',fx:{es:'Todos sobre uno: un golpe enorme.',en:'Everyone on one: an enormous blow.'}},
  'trawü':{m:'trawü-',hes:'¡Juntémonos todos!',es:'juntarse',en:'come together',fx:{es:'El lof los rodea: tres turnos de golpes a la mitad.',en:'The lof surrounds you: three turns of blows at half.'}},
  'ülkantu':{m:'ülkantu-',hes:'¡Cantemos todos!',es:'cantar',en:'sing',fx:{es:'El ül de todo el lof: tú y Liwen sanan del todo.',en:'The ül of the whole lof: you and Liwen heal fully.'}}};
const KY_KOMSHORT={'wirarü':['gritar · daño fuerte a todos','shout · heavy damage to all'],'kewa':['golpear · daño enorme a uno','strike · enormous damage to one'],'trawü':['juntarse · golpes a la mitad (3 turnos)','come together · blows at half (3 turns)'],'ülkantu':['cantar · tú y Liwen sanan del todo','sing · you and Liwen heal fully']};
/* what each combo does, short enough for the menu */
const KY_SHORT={'ülkantu':['cantar · curarse los dos','sing · you both heal'],'trawü':['juntarse · ella recibe la mitad (2 turnos)','come together · she takes half (2 turns)'],
  'wüñotreka':['retroceder · golpes a la mitad (2 turnos)','step back · blows at half (2 turns)'],'awkantu':['jugar · algunos pierden su turno','play · some lose their turn'],
  'kintu':['buscar · ver escondidos y puntos débiles','look for · see the hidden and weak points'],'nütramka':['conversar · este turno, golpes a la mitad','talk it over · this turn, blows at half'],
  'kewa':['golpear · daño grande a uno','strike · heavy damage to one'],'wirarü':['gritar · daño leve a todos, los asusta','shout · light damage to all, frightens them'],'ütrüftu':['tirar piedras · daño a uno, baja a los que vuelan','throw stones · damage to one, grounds fliers']};
const KY_PERS={chi:{es:'solo yo («déjame...»)',en:'just me ("let me...")'},yu:{es:'tú y yo, los dos',en:'you and I, the two of us'},'iñ':{es:'todos nosotros (tres o más)',en:'all of us (three or more)'},
  nge:{es:'a otro, a uno solo',en:'to someone else, just one'},mu:{es:'a otros dos',en:'to two others'}};
const KY_WHY={chi:['-chi es solo para ti: «déjame...». Liwen no entra.','-chi is just you: "let me...". Liwen is left out.'],
  'iñ':['-aiñ es «todos nosotros», tres o más. Ahora son dos: tú y Liwen.','-aiñ is "all of us", three or more. Right now there are two: you and Liwen.'],
  nge:['-nge le habla a otro, a uno solo: es una orden, no algo que hacen juntos.','-nge speaks to someone else, just one: it is an order, not something you do together.'],
  mu:['-mu les habla a otros dos («ustedes dos»), no a ustedes dos.','-mu speaks to two others ("you two"), not to the two of you.']};
/* each enemy's habit, for the -ke- reading: a root it "usually" does */
const KY_HABIT={kolokolo_b:{r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'It usually comes at night.'}};
function kyHabit(t){const T=ET[t];if(KY_HABIT[t])return KY_HABIT[t];
  if(T.fly)return{r:'nagtu',pre:'',es:'Suele bajar en picada.',en:'It usually swoops down.'};
  if(T.hide)return{r:'tripa',pre:'',es:'Suele salir de pronto.',en:'It usually comes out all of a sudden.'};
  return{r:'küpa',pre:'',es:'Suele venirse encima.',en:'It usually comes right at you.'}}
const kyShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* Pukem's boss: the Kolokolo grown big (its own key, so Kewün's small kolokolo keeps working); it borrows the kolokolo's art */
ET.kolokolo_b={name:'Kolokolo',hp:120,atk:9,xp:120,gold:[60,60],boss:true,bs:72,hide:1,drain:1};
if(typeof SPR2!=='undefined'&&SPR2.kolokolo){SPR2.kolokolo_b=SPR2.kolokolo;if(SPR2['kolokolo@b'])SPR2['kolokolo_b@b']=SPR2['kolokolo@b']}

function kyStart(){if(!B)return;B.back=0;B.warned=0;
  if(S.flags&&S.flags.liwen){const mx=Math.max(8,Math.round(maxHP()*.8));B.pt={name:'Liwen',look:'lof_ulcha',ow:'gatherer',max:mx,hp:mx,guard:0,hit:0}}else B.pt=null}
/* Dec 10: one entry for everything "we" do. Pick the verb, then the ending says who does it:
   -chi (you alone, weaker, always there), -ayu (you and Liwen, the combo), -aiñ (the whole lof, once per fight, four verbs) */
const KY_CHI={'ülkantu':['te curas un poco','you heal a little'],'wüñotreka':['das un paso atrás (1 turno)','you step back (1 turn)'],
  'awkantu':['distraes a uno','you distract one'],'kintu':['ves a los escondidos','you see the hidden ones'],
  'kewa':['golpeas a uno','you strike one'],'wirarü':['gritas: los asustas','you shout: you frighten them'],'ütrüftu':['tiras una piedra a uno','you throw a stone at one']};
const KY_CHINO={'trawü':['Uno solo no se junta: trawü- es de dos o más.','No one comes together alone: trawü- takes two or more.'],
  'nütramka':['Conversar es de dos o más: solo no se conversa.','Talking it over takes two or more: you cannot do it alone.']};
function kyMenuOpts(en){const o=[];
  if(B.pt)o.push({m:'Iñchiw · Iñchiñ',g:en?'we: -chi · -ayu · -aiñ':'nosotros: -chi · -ayu · -aiñ',v:'kyyu'});
  if(S.flags&&S.flags.kimke)o.push({m:'Kimün',g:en?'read a habit (-ke-)':'leer su costumbre (-ke-)',v:'kyke'});
  return o}
function kyMenuPick(v){if(v==='kyyu'){kyPickCombo();return true}if(v==='kyke'){kyPickRead();return true}if(v==='kykom'){kyPickCombo();return true}return false}
function kyYuWhy(en){const pt=B.pt;if(!pt||pt.hp<=0)return en?(pt?pt.name:'Liwen')+' has fallen':(pt?pt.name:'Liwen')+' cayó';
  if(B.kyFrozen>0)return en?'frozen: '+B.kyFrozen+' more turn'+(B.kyFrozen>1?'s':''):'congelados: '+B.kyFrozen+' turno'+(B.kyFrozen>1?'s':'')+' más';
  if(pt.mute>0)return en?pt.name+' cannot speak: '+pt.mute+' more':pt.name+' no puede hablar: '+pt.mute+' más';return ''}
function kyKomWhy(r,en){if(!(S.flags&&S.flags.ky_kom))return en?'the lof has not gathered yet':'el lof todavía no se ha juntado';
  if(B.komUsed)return en?'the lof already came (once per fight)':'el lof ya vino (1 vez por pelea)';
  if(!KY_KOM[r])return en?'the lof comes for: sing, come together, shout, fight':'el lof viene a: cantar, juntarse, gritar, pelear';return ''}
function kyPickCombo(){
  const en=S.gloss==='en',opts=Object.keys(KY_COMBOS).map(r=>({m:KY_COMBOS[r].m,g:en?KY_COMBOS[r].en:KY_COMBOS[r].es,v:r})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'¿Qué hacemos? Elige el verbo.',en:'What do we do? Choose the verb.'},opts,r=>{
    if(!r||r==='x')return battleMenu();
    kyPickEnd(r)},true)}
function kyPickEnd(r){const en=S.gloss==='en',h=!!S.hints,yw=kyYuWhy(en),kw=kyKomWhy(r,en);
  const who={chi:en?'just you':'tú solo',yu:en?'you and '+B.pt.name:'tú y '+B.pt.name,'iñ':en?'the whole lof':'todo el lof'};
  const eff={chi:KY_CHI[r]?KY_CHI[r][en?1:0]:(en?'not done alone':'no se hace solo'),yu:KY_SHORT[r][en?1:0].split(' · ').slice(1).join(' · '),'iñ':KY_KOMSHORT[r]?KY_KOMSHORT[r][en?1:0].split(' · ').slice(1).join(' · '):'—'};
  const opts=['chi','yu','iñ'].map(e=>{const why=e==='yu'?yw:e==='iñ'?kw:'';return{m:kmWord(r,e),g:why||((h?who[e]+' · ':'')+eff[e]),v:e,dis:!!why}}).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+'___',es:'¿Quiénes lo hacen? La terminación lo dice.',en:'Who does it? The ending says.'},opts,e=>{
    if(e===null||e==='x')return kyPickCombo();
    if(B.o.kytut&&e!=='yu'){sfx('bad');return say([L(S.name,kmWord(r,e)+'!','…','…'),L(B.pt.name,'Iñchiw!','¡Los dos! -ayu: tú y yo.','The two of us! -ayu: you and I.')],()=>kyPickEnd(r))}
    if(e==='chi'&&KY_CHINO[r]){sfx('bad');return say([L(S.name,r+'chi?','…','…'),N(KY_CHINO[r][0],KY_CHINO[r][1])],()=>kyPickEnd(r))}
    if(e==='chi')return kyChi(r);
    if(e==='iñ')return kyKom(r);
    kyCombo(r)},true)}
/* -chi: the hero alone, a smaller version of the same act; Liwen is not needed */
function kyChi(r){const fx=[],fxe=[],al=aliveE(),c=KY_COMBOS[r];
  const head=L(S.name,r+'chi!',({ülkantu:'¡Déjame cantar!',wüñotreka:'¡Déjame retroceder!',awkantu:'¡Déjame jugar!',kintu:'¡Déjame buscar!',kewa:'¡Déjame pelear!',wirarü:'¡Déjame gritar!',ütrüftu:'¡Déjame tirar!'})[r],'Let me '+c.en+'!');
  head.fx=()=>{sfx('cast');B.heroA=12;spark(LW-30,110,'#ffe890',8)};
  const one=f=>kyPickTarget(tg=>f(tg));
  if(r==='ülkantu'){const h1=Math.ceil(maxHP()*.2);S.hp=Math.min(maxHP(),S.hp+h1);fx.push('Cantas bajito: +'+h1+'.');fxe.push('You sing softly: +'+h1+'.')}
  else if(r==='wüñotreka'){B.back=Math.max(B.back||0,1);fx.push('Das un paso atrás: este turno, los que no vuelan pegan la mitad.');fxe.push('You step back: this turn, those that do not fly hit for half.')}
  else if(r==='kintu'){let h=0;for(const e of al)if(e.hidden){e.hidden=0;e.hideT=0;h++}fx.push(h?'¡Encuentras a los escondidos!':'Buscas, pero nadie está escondido.');fxe.push(h?'You find the hidden ones!':'You look, but no one is hiding.')}
  else if(r==='wirarü'){for(const e of al)if(!ET[e.t].boss)e.fear=Math.max(e.fear||0,1);fx.push('Gritas fuerte: los wekufü se encogen.');fxe.push('You shout loud: the wekufü flinch.')}
  else if(r==='awkantu')return one(tg=>{const ok=Math.random()<(ET[tg.t].boss?.25:.55);if(ok)tg.stun=1;
    say([head,N(ok?tg.label+' se distrae y pierde su turno.':tg.label+' no te hace caso.',ok?tg.label+' gets distracted and loses its turn.':tg.label+' ignores you.')],enemyPhase)});
  else if(r==='kewa')return one(tg=>{kyHit(tg,Math.round(atk()+rnd(4)),fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])});
  else if(r==='ütrüftu')return one(tg=>{if(ET[tg.t].fly&&tg.gr<=0){tg.gr=2;fx.push(tg.label+' baja al suelo.');fxe.push(tg.label+' comes down to the ground.')}kyHit(tg,Math.round((atk()+rnd(3))*.7),fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])});
  say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}

/* a blow from the two (or from everyone): the same rules as the hero's own words */
function kyHit(e,d,fx,fxe){const T=ET[e.t];
  if(e.hidden){fx.push(e.label+' está escondido: no lo alcanzan.');fxe.push(e.label+' is hidden: you cannot reach it.');e.miss=1;return 0}
  if(e.tall){fx.push(e.label+' está erguido, altísimo: no lo alcanzan.');fxe.push(e.label+' stands tall, towering: you cannot reach it.');e.miss=1;return 0}
  if(bossBlock(e)){fx.push(e.label+' se cubre: ¡bloquea el golpe!');fxe.push(e.label+' guards: it blocks the blow!');e.miss=1;return 0}
  if(e.armor){d=Math.max(1,Math.round(d*.25));fx.push(e.label+': el golpe rebota en su coraza.');fxe.push(e.label+': the blow bounces off its crust.')}
  if(T.thick){d=Math.max(1,Math.round(d/2))}if(e.seals&&e.seals.length){d=Math.min(2,d)}if(e.dreaming){d=Math.min(1,d)}
  if(e.down){d+=4;e.down=0}
  e.pend=(e.pend||0)+d;e.hp-=d;fx.push(e.label+' −'+d+'.');fxe.push(e.label+' −'+d+'.');return d}
function kyAfterHits(lines){say(lines,()=>{for(const e of B.en)if(e.hp<=0&&!e.dead&&!quizPend(e)){e.dead=true;e.fadeT=20}bossSweep();if(!aliveE().some(x=>x.hp>0))return victory();enemyPhase()})}
const kyHitFx=()=>{for(const e of B.en){const p=epos(e);if(e.pend){spark(p.x,p.y,'#ffe890',12);e.hit=14;pop(p.x,p.y-10,'-'+e.pend,'#ffffff');sfx('hit');if(e.hp<=0&&!quizPend(e)){e.dead=true;e.fadeT=20}e.pend=0}else if(e.miss){pop(p.x,p.y-10,'MISS','#a0c0ff');e.miss=0}}};
function kyPickTarget(cb){const al=aliveE();if(al.length===1)return cb(al[0]);
  choose({es:'¿A quién?',en:'Whom?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return battleMenu();cb(B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
function kyCombo(r){
  const c=KY_COMBOS[r];if(c.dmg==='one')return kyPickTarget(e=>kyComboDo(r,e));return kyComboDo(r,null)}
function kyComboDo(r,tg){
  const c=KY_COMBOS[r],fx=[],fxe=[],al=aliveE(),pt=B.pt;
  const head=L(S.name+' · '+pt.name,kmWord(r,'yu')+'!',c.hes,'Let\'s '+c.en+', you and I!');
  head.fx=()=>{sfx('cast');B.flash=10;B.heroA=16;spark(LW-40,110,'#ffe890',14)};
  /* Dec 13: -ayu no longer gives newen back (it costs 1: src/kuymenu.js) */
  if(r==='ülkantu'){const h1=Math.ceil(maxHP()*.25),h2=Math.ceil(pt.max*.25);S.hp=Math.min(maxHP(),S.hp+h1);pt.hp=Math.min(pt.max,pt.hp+h2);for(const e of al)e.fear=Math.max(e.fear||0,1);
    fx.push('El ül los envuelve: tú +'+h1+', '+pt.name+' +'+h2+'. Los wekufü se aquietan.');fxe.push('The ül wraps around you: you +'+h1+', '+pt.name+' +'+h2+'. The wekufü settle.');if(typeof kySong==='function')kySong(fx,fxe,al,pt)}
  else if(r==='trawü'){pt.guard=2;fx.push('Se ponen hombro con hombro: por dos turnos se reparten los golpes.');fxe.push('You stand shoulder to shoulder: for two turns you share the blows.')}
  else if(r==='wüñotreka'){B.back=2;fx.push('Los dos dan un paso atrás: los que no vuelan pegan la mitad por dos turnos.');fxe.push('You both step back: those that do not fly hit for half, for two turns.')}
  else if(r==='awkantu'){let n=0;for(const e of al){if(Math.random()<(ET[e.t].boss?.3:.6)){e.stun=1;n++}}
    fx.push(n?'Juegan y hacen ruido: '+n+' se distrae'+(n>1?'n':'')+' y pierde'+(n>1?'n':'')+' su turno.':'Juegan y hacen ruido, pero nadie se distrae.');fxe.push(n?'You play and make noise: '+n+' get'+(n>1?'':'s')+' distracted and lose'+(n>1?'':'s')+' a turn.':'You play and make noise, but no one is distracted.')}
  else if(r==='kintu'){let h=0;for(const e of al){if(e.hidden){e.hidden=0;e.hideT=0;h++}e.down=1}
    fx.push((h?'¡Los encuentran! ':'')+'Ahora ven sus puntos débiles: el próximo golpe a cada uno pega más.');fxe.push((h?'You find them! ':'')+'Now you see their weak points: the next blow on each one hits harder.')}
  else if(r==='nütramka'){B.warned=1;fx.push('Se cuentan en voz baja lo que viene: este turno los golpes llegan a la mitad.');fxe.push('You whisper to each other what is coming: this turn the blows land at half.')}
  else if(r==='kewa'){const d=Math.round((atk()+rnd(4)+2)*1.6);fx.push('Golpean los dos a la vez a '+tg.label+'.');fxe.push('You both strike '+tg.label+' at once.');kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;return kyAfterHits([head,eff])}
  else if(r==='wirarü'){const d0=Math.max(2,Math.round((atk()+rnd(3))*.5));fx.push('El grito a dos voces llega a todos.');fxe.push('The two-voice shout reaches them all.');for(const e of al){if(ET[e.t].fly&&e.gr<=0){kyHit(e,Math.max(1,Math.round(d0*.6)),fx,fxe)}else kyHit(e,d0,fx,fxe);if(e.hp>0&&!e.miss)e.fear=Math.max(e.fear||0,1)}
    const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;return kyAfterHits([head,eff])}
  else if(r==='ütrüftu'){const d=atk()+rnd(4)+1;if(ET[tg.t].fly&&tg.gr<=0){tg.gr=3;fx.push('Las piedras alcanzan a '+tg.label+' en el aire: baja al suelo.');fxe.push('The stones catch '+tg.label+' in the air: it comes down to the ground.')}
    kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;return kyAfterHits([head,eff])}
  const eff=N(fx.join('\n'),fxe.join('\n'));
  say([head,eff],enemyPhase)}

/* ---------- -aiñ: everyone. The lof comes running once per fight (picked from the same Iñchiw · Iñchiñ menu) ---------- */
function kyKom(r){const c=KY_KOM[r],fx=[],fxe=[],al=aliveE(),pt=B.pt;B.komUsed=1;B.komShow=90;
  const head=L('Kom che',kmWord(r,'iñ')+'!',c.hes,'Let\'s '+c.en+', all of us!');head.fx=()=>{sfx('lvl');B.flash=14;B.shake=6;spark(LW-60,100,'#ffe890',24)};
  /* Dec 13: nor does -aiñ */
  if(r==='wirarü'){const d0=Math.round(atk()+rnd(4)+4);fx.push('El grito de todo el lof retumba en el monte.');fxe.push('The shout of the whole lof booms through the forest.');for(const e of al){kyHit(e,ET[e.t].fly&&e.gr<=0?Math.round(d0*.7):d0,fx,fxe);if(e.hp>0&&!e.miss&&!ET[e.t].boss)e.stun=1}
    const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;return kyAfterHits([head,eff])}
  if(r==='kewa'){return kyPickTarget(tg=>{const d=Math.round((atk()+rnd(4)+2)*2.6);fx.push('Todo el lof cae sobre '+tg.label+'.');fxe.push('The whole lof falls on '+tg.label+'.');kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}
  if(r==='trawü'){pt.guard=3;B.back=3;fx.push('El lof los rodea en un círculo cerrado: tres turnos de golpes a la mitad.');fxe.push('The lof closes around you in a tight circle: three turns of blows at half.')}
  if(r==='ülkantu'){S.hp=maxHP();pt.hp=pt.max;pt.mute=0;B.kyFrozen=0;S.curse=0;for(const e of al)e.fear=Math.max(e.fear||0,2);fx.push('Todo el lof canta. Tú y '+pt.name+' sanan del todo; los wekufü retroceden asustados.');fxe.push('The whole lof sings. You and '+pt.name+' heal fully; the wekufü shrink back, afraid.')}
  say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}

function kyPickRead(){
  const en=S.gloss==='en',al=aliveE().filter(e=>!e.hidden);
  if(!al.length){sfx('bad');return say([N('No ves a nadie a quien leer: están escondidos.','You see no one to read: they are hidden.')],battleMenu)}
  const go=e=>{const h=kyHabit(e.t),ok=h.r+'key',opts=kyShuf([h.r+'key',h.r+'ken',h.r+'keymi']);
    choose({m:h.pre+h.r+'___',es:'¿Qué hace siempre '+e.label+'? (raíz '+h.r+'-)',en:'What does '+e.label+' always do? (root '+h.r+'-)'},opts.map(o=>({m:h.pre+o,g:S.hints?(o.endsWith('key')?(en?'it usually...':'suele...'):o.endsWith('ken')?(en?'I usually...':'suelo...'):(en?'you usually...':'sueles...')):'',v:o})),v=>{
      B.cursor=null;if(v===null)return battleMenu();
      if(v!==ok){sfx('bad');return say([L(S.name,v+'.','…','…'),N(v.endsWith('ken')?'Eso dice lo que tú sueles hacer (-n, yo), no el wekufü.':'Eso le dice al wekufü lo que él suele hacer (-ymi, tú). Hablas de él: -y.',v.endsWith('ken')?'That says what you usually do (-n, I), not the wekufü.':'That tells the wekufü what it usually does (-ymi, you). You are talking about it: -y.')],enemyPhase)}
      e.read=3;S.sp=Math.min(SPMAX,(S.sp||0)+1);sfx('ok');
      say([L(S.name,h.pre+ok+'.',h.es,h.en),N('Ya le conoces la costumbre: durante tres turnos ves venir sus golpes (pegan la mitad) y no puede esconderse.','You know its habit now: for three turns you see its blows coming (they land at half) and it cannot hide.')],enemyPhase)},true)};
  if(al.length===1)return go(al[0]);
  choose({es:'¿A quién lees?',en:'Whom do you read?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return battleMenu();go(B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}

/* called at the start of every enemy phase */
function kyEnemyPre(fx,fxe,hitsFx){
  B.warnNow=B.warned;B.warned=0;
  for(const e of aliveE()){if(e.read>0)e.read--;
    if(e.t==='kolokolo_b'&&e.hp>0){e.kt=(e.kt||0)+1;
      if(e.hidden){e.hk=(e.hk||0)+1;if(e.hk>=2){e.hidden=0;e.hk=0;fx.push('El Kolokolo vuelve a asomarse.');fxe.push('The Kolokolo peeks out again.')}}
      else if(e.kt%3===0&&!(e.read>0)){e.hidden=1;e.hk=0;fx.push('El Kolokolo se escurre entre las sombras de la ruka.');fxe.push('The Kolokolo slips away into the shadows of the ruka.')}}}}
/* called once at the end of every enemy phase */
function kyEnemyPost(){if(B.pt&&B.pt.guard>0)B.pt.guard--;if(B.back>0)B.back--;B.warnNow=0}
/* every enemy hit passes here first: the reading, the warning and stepping back soften it; the partner may take it */
function kyRedirect(e,d,fx,fxe,hitsFx){
  if(e.read>0)d=Math.max(1,Math.round(d/2));
  if(B.warnNow)d=Math.max(1,Math.round(d/2));
  if(B.back>0&&!ET[e.t].fly)d=Math.max(1,Math.round(d/2));
  const pt=B.pt;if(!pt||pt.hp<=0)return{d};
  const hitPt=k=>{pt.hp=Math.max(0,pt.hp-k);hitsFx.push(()=>{e.lunge=16;pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')});
    if(pt.hp<=0){fx.push(pt.name+' cae. (Junto al kütral se recupera.)');fxe.push(pt.name+' falls. (She recovers by the kütral.)')}};
  if(pt.guard>0){const a=Math.ceil(d/2);fx.push(e.label+' golpea: '+pt.name+' recibe la mitad (−'+a+').');fxe.push(e.label+' strikes: '+pt.name+' takes half (−'+a+').');hitPt(a);return{d:d-a}}
  if(Math.random()<.4){fx.push(e.label+' golpea a '+pt.name+' (−'+d+').');fxe.push(e.label+' hits '+pt.name+' (−'+d+').');hitPt(d);return{skip:true}}
  return{d}}

function kyDrawPartner(c){const pt=B&&B.pt;if(!pt)return;
  if(B.komShow>0){B.komShow--;const k=Math.min(1,(90-B.komShow)/20);c.save();c.globalAlpha=Math.min(1,B.komShow/15)*k;   // the lof, come running, behind the two
    [['kona',LW-112,126],['weaver',LW-124,118],['walker',LW-100,116],['child',LW-134,130]].forEach(([lk,x,y],i)=>{try{const cv=ctCharSprite(lk,'left',Math.floor(frame/8+i)%2?1:0);c.drawImage(cv,x-cv.width/2+Math.round((1-k)*30),y-cv.height)}catch(e){}});c.restore()}
  let cvs=ctCharSpriteBig(pt.look,'left',0);
  /* with the new graphics, Liwen wears the new-art battle figure of a heroine the player did not choose, re-dyed teal, so she has the hero's polish and size */
  if(typeof GEM_ON!=='undefined'&&GEM_ON&&GEM_READY){const base=heroLook()==='ayelen'?'millaray':'ayelen';
    if(GEMI.pc[base]){const key='KYPT'+base;if(!CCACHE[key]){const src=ctCharSpriteBig(base,'left',0),d=kyDye(src);
      /* Dec 18 (Brandon): her 2x figure too, the heroine's Gemini battle drawing dyed the same way, so she has the polish of Nawel and the heroes */
      if(src._hd2)d._hd2=()=>{if(d._hdd)return d._hdd;const h=src._hd2();return h?(d._hdd=kyDye(h)):null};CCACHE[key]=d}cvs=CCACHE[key]}
    /* Dec 18 (Brandon): now her own Gemini sheet (art/kuyfi/battle_liwen.png, KYHB.h2.liwen): ready, strike, sing, hurt. No dye: her own
       colours, and her open mouth stays a mouth. Placed by the 1x frame she stood on before, padded so the strike is not cut. */
    if(GEMI.pc[base]&&GEMI.pc[base].battle&&typeof kyHbOk==='function'&&kyHbOk('h2','liwen')){if(B.ptPoseT>0)B.ptPoseT--;
      const k=pt.hit>0?3:B.ptPoseT>0?(B.ptPose||0):0,key='KYLW2'+base+k;
      if(!CCACHE[key]){const src=GEMI.pc[base].battle[0],p=14,[P,c2]=mk(cvs.width+2*p,cvs.height);c2.drawImage(cvs,p,0);P._padL=p;P._hd2=()=>kyHb2(P,'liwen',k,'left',src);CCACHE[key]=P}
      cvs=CCACHE[key]}}
  const hw=cvs.width,hh=cvs.height,x=LW-88+(typeof kyPX==='function'?kyPX():0)-(cvs._padL||0)+(B.intro>0?Math.round(B.intro*1.2):0),base=136;   /* Dec 12: six lower, so her head clears the hero's panel */
  if(pt.hit>0)pt.hit--;
  /* Dec 19 (Brandon: "liwen's sprite is notably bigger than the player sprites"): her sheet is as tall as the heroes' but her head and
     shoulders are drawn larger, so she read bigger; drawn at 85%, feet on the same line, centred where she stood */
  const LS=.85,dw=Math.round(hw*LS),dh=Math.round(hh*LS),dx=x+Math.round((hw-dw)/2);
  ell(c,x+hw/2,base,dw*.46,3,'rgba(0,0,14,.34)');
  c.save();if(pt.hp<=0)c.globalAlpha=.35;if(pt.hit&&frame%6<3)c.globalAlpha=.5;
  c.drawImage(cvs,0,0,hw,hh,dx,Math.round(base-dh),dw,dh);c.restore();
  if(!window.FILM){const bw=26,bx=x+Math.round(hw/2)-13,by=base+3;R(c,bx-1,by-1,bw+2,4,'#181018');R(c,bx,by,bw,2,'#1a3a24');R(c,bx,by,Math.round(bw*pt.hp/pt.max),2,'#60d080');
    if(pt.guard>0)R(c,bx,by+3,bw,1,'#ffe080');
}}

/* Liwen's own panel under the hero's: her life and what is active right now, so it is never hidden by the menu */
function kyDrawPanel(c,px,py,pw){const pt=B&&B.pt;if(!pt)return;const en=S.gloss==='en',T=n=>n+(en?(n>1?' turns':' turn'):(n>1?' turnos':' turno'));
  /* Dec 10: every status that changes what you can do, in one place: gold = helps you, red = blocks you */
  const tags=[];if(pt.guard>0)tags.push(['trawü · '+T(pt.guard),'#ffe890']);if(B.back>0)tags.push(['wüñotreka · '+T(B.back),'#ffe890']);if(B.warned)tags.push(['nütramka · '+T(1),'#ffe890']);
  if(aliveE().some(e=>e.read>0))tags.push(['kimün · '+T(Math.max(...aliveE().map(e=>e.read||0))),'#ffe890']);
  if(B.kyFrozen>0)tags.push([(en?'frozen: no -ayu · ':'congelados: sin -ayu · ')+T(B.kyFrozen),'#ff9a8a']);
  if(pt.mute>0)tags.push([(en?'mute: no -ayu · ':'muda: sin -ayu · ')+T(pt.mute),'#ff9a8a']);
  if(B.kyGone){const g=Object.keys(B.kyGone).filter(r=>B.kyGone[r]>0);if(g.length)tags.push([(en?'swallowed: ':'tragada: ')+g.map(r=>r+'-').join(' '),'#ff9a8a'])}
  if(S.curse)tags.push([en?'cursed: strength −2':'maldición: fuerza −2','#ff9a8a']);
  if(B.kilOn&&S.runes&&S.runes.includes('kil'))tags.push([en?'-kil- ON: orders say "don\'t...!"':'-kil- ACTIVADO: tus órdenes dicen «¡no...!»','#ffb070']);   // Dec 18: easy to forget it is on
  if(B.promise)tags.push(['-a-: '+kyAF(B.promise.r,B.promise.e)+(en?' (next turn)':' (próximo turno)'),'#ffe890']);
  if(B.kuku)tags.push(['♪ ülkantuley','#ffe890']);else if(B.coverHero>0)tags.push(['kelluaeyu · '+T(B.coverHero),'#ffe890']);if(B.coverPt>0)tags.push(['kelluaen · '+T(B.coverPt),'#ffe890']);
  if(S.flags&&S.flags.ky_kom&&!B.kuku)tags.push([B.komUsed?(en?'the lof (-aiñ): used':'el lof (-aiñ): ya vino'):(en?'the lof (-aiñ): ready, in Trawün':'el lof (-aiñ): listo, en Trawün'),B.komUsed?'#a8a0b8':'#a8e8b0']);
  /* Dec 12: the panel sat under the hero's, right over Liwen's and the hero's heads. Now it is a compact strip on the top row,
     to the left of the hero's panel: her name, a life bar and the tags, so nothing covers the party */
  if(B._wantTags){B._tags=tags;return}
  pw=92;px=px-pw-4;py=4;
  const ph=14+(tags.length?tags.length*8+1:0);R(c,px-1,py-1,pw+2,ph+2,'#000');ctWin(c,px,py,pw,ph);B.ptBox={x:px,y:py,w:pw,h:ph};
  {const bx=px+34,bw=pw-40,k=Math.max(0,Math.min(1,pt.hp/pt.max));R(c,bx-1,py+4,bw+2,6,'#181018');R(c,bx,py+5,bw,4,'#3a1a20');R(c,bx,py+5,Math.round(bw*k),4,k>.3?'#e04848':'#ff8040');R(c,bx,py+5,Math.round(bw*k),1,'#ff9a9a')}
  OV.push(()=>{txt(pt.name,px+4,py+10,pt.hp<=0?'#a08080':'#ffffff',10);
    tags.forEach(([t,cl],i)=>txt(t,px+4,py+19+i*8,cl,8))})}
/* small tags under each wekufü: read (and for how long), hidden, distracted, frightened, grounded */
function kyEnemyTags(e,x,y,left){if(!B||e.dead||e.hp<=0)return;const en=S.gloss==='en',t=[];
  if(e.read>0)t.push(['kimün '+e.read,'#ffe890']);if(e.hidden)t.push([en?'hidden':'escondido','#c0b8ff']);if(e.stun)t.push([en?'distracted':'distraído','#a8e8b0']);
  if(e.fear>0)t.push([en?'afraid':'asustado','#a8e8b0']);if(e.down)t.push([en?'weak point':'punto débil','#a8e8b0']);if(ET[e.t].fly&&e.gr>0)t.push([en?'grounded':'en el suelo','#a8e8b0']);
  if(!t.length)return;const s=t.map(a=>a[0]).join(' · ');OV.push(()=>txt(s,x,y,t[0][1],10,left?'left':'center'))}

/* the past is drawn like an old photograph: warm, a little faded, darker at the edges */
function kyEraTint(c){if(!M||M.era!=='past')return;
  c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(168,128,82,.30)';c.fillRect(0,0,LW,LH);
  c.globalCompositeOperation='source-over';c.fillStyle='rgba(255,236,200,.05)';c.fillRect(0,0,LW,LH);
  const g=c.createRadialGradient(LW/2,LH/2,LH*.35,LW/2,LH/2,LH*.85);g.addColorStop(0,'rgba(40,22,8,0)');g.addColorStop(1,'rgba(40,22,8,.38)');c.fillStyle=g;c.fillRect(0,0,LW,LH);c.restore()}

/* re-dye the reds and magentas of a figure to teal (skin, hair and dark lines keep their colour) */
function kyDye(src){const [cv,c]=mk(src.width,src.height);c.drawImage(src,0,0);const im=c.getImageData(0,0,cv.width,cv.height),d=im.data;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<10)continue;let r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,dd=mx-mn;if(dd<.12)continue;
    const sat=dd/(1-Math.abs(2*l-1));let h=mx===r?((g-b)/dd)%6:mx===g?(b-r)/dd+2:(r-g)/dd+4;h*=60;if(h<0)h+=360;
    if(!((h>=290||h<=12)&&sat>.38))continue;h=(h+175)%360;
    const C=(1-Math.abs(2*l-1))*sat,X=C*(1-Math.abs((h/60)%2-1)),m=l-C/2;let rr,gg,bb;
    if(h<60)[rr,gg,bb]=[C,X,0];else if(h<120)[rr,gg,bb]=[X,C,0];else if(h<180)[rr,gg,bb]=[0,C,X];else if(h<240)[rr,gg,bb]=[0,X,C];else if(h<300)[rr,gg,bb]=[X,0,C];else [rr,gg,bb]=[C,0,X];
    d[i]=Math.round((rr+m)*255);d[i+1]=Math.round((gg+m)*255);d[i+2]=Math.round((bb+m)*255)}
  c.putImageData(im,0,0);return cv}

/* ---------- the first fight beside Liwen: she explains as you go (o.kytut) ---------- */
function kyTutStep(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='kyyu';return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Ahora no peleas solo. En cada turno eliges UNA cosa del menú:','You are not fighting alone now. Each turn you choose ONE thing from the menu:'),
    N('«Dungun»: les hablas a los wekufü, tú solo, con una orden, como en el lof de tu kuku (-nge a uno, -mu a dos, -mün a tres o más).','«Dungun»: you speak to the wekufü, by yourself, with a command, as you did in your kuku\'s lof (-nge to one, -mu to two, -mün to three or more).'),
    N('«Iñchiw · Iñchiñ» (nosotros): eliges un verbo y luego quién lo hace. -chi: tú solo. -ayu: tú y Liwen, «tú y yo». Más adelante, -aiñ: todo el lof.','«Iñchiw · Iñchiñ» (we): you choose a verb and then who does it. -chi: just you. -ayu: you and Liwen, "you and I". Later, -aiñ: the whole lof.'),
    lw('Iñchiw!','¡Los dos! Elige «Iñchiw · Iñchiñ» y después -ayu.','The two of us! Choose «Iñchiw · Iñchiñ», then -ayu.')],battleMenu),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly='d';return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('Así se hace: verbo + -ayu. Cada ayuda juntos hace algo distinto; el menú te dice qué. Lo que está activo aparece en amarillo bajo la barra de Liwen, arriba a la derecha.','That is how: verb + -ayu. Each thing you do together has a different effect; the menu tells you which. Whatever is active shows in yellow under Liwen\'s bar, top right.'),
    N('Su barra verde está arriba, bajo la tuya: a ella también le pegan. Si cae, sigues solo hasta volver al kütral.','Her green bar is at the top, under yours: she can be hit too. If she falls, you go on alone until you reach a kütral.'),
    ...(aliveE().every(e=>ET[e.t].fly&&!(e.gr>0))?[lw('','Vuelan muy alto: primero haz que bajen. Elige «Dungun» y nagtu-, «bajar». Son dos: -mu.','They fly too high: first make them come down. Choose «Dungun» and nagtu-, "come down". There are two: -mu.')]:
      [lw('Dungunge!','¡Ahora háblales tú! Elige «Dungun». Son dos: -mu.','Now you speak to them! Choose «Dungun». There are two: -mu.')])],battleMenu),true}
  if(T.b&&!T.c&&B.turn>=2){T.c=1;B.kyOnly=null;return say([
    lw('Kümey!','¡Bien!','Good!'),
    N('Ya está: «Dungun» para mandarles a ellos, «Iñchiw · Iñchiñ» para lo que hacemos nosotros. «Newen», «Chemkün» y «Lef» siguen como antes. Ahora elige tú.','That is all: «Dungun» to give them orders, «Iñchiw · Iñchiñ» for what we do. «Newen», «Chemkün» and «Lef» work as before. Now you choose.'),
    ...(aliveE().some(e=>ET[e.t].fly&&e.gr>0)?[lw('','Ya bajaron: ahora amutu- sí los alcanza.','They came down: now amutu- reaches them.')]:[])],battleMenu),true}
  return false}
{const _bm=battleMenu;battleMenu=function(){if(B&&B.o&&B.o.kytut&&!(B.ngenA&&!B.ngenA.done)&&!(B.defA&&!B.defA.done)&&kyTutStep())return;return _bm.apply(this,arguments)}}

/* ============================================================
   KUYFI MAPU: the party battle (Dec 10, second revision)
   With Liwen beside you:
     -yu · Femyu        what we do now, together: five verbs; -iñ the whole lof once per fight (ülkantu, trawü, kewa)
     -a- · Femayu       a promise, kept at the start of your next turn: kewayayu, ülkantuayu, kelluaeyu, kelluaen (2 newen)
     -ke- -le- · Kimün  choose a wekufü; the form decides: -key (its habit) halves its blows, -ley (what it is doing now) takes the opening
   plus Chemkün and Lef. Liwen takes her own turn after yours (a blow, or a song when someone is hurt) unless your act used her.
   Each wekufü changes what it is doing from round to round, and shows it: zZ asleep, >>> running, ~ trembling, faded hiding.
   Alone (before Liwen, when she falls, where the party splits): Dungun (-nge/-mu/-mün), -chi · Femchi, Newen, Chemkün, Lef.
   Hints (the glosses under each choice) go off by default from Pukem's second arc on, unless the player turned them on.
   ============================================================ */
const KY_PARTY=()=>!!(B&&B.pt&&B.pt.hp>0);
{const _st=kyStart;kyStart=function(){if(typeof kyRetireHorns==='function')kyRetireHorns();_st.apply(this,arguments);if(B&&M&&M.solo)B.pt=null;if(B){B.promise=null;B.coverHero=0;B.coverPt=0}}}
function kyMenuKeep(v){if(!KY_PARTY())return true;if(v==='r'&&B&&B.o&&(B.o.boss||B.o.mini))return false;   /* Dec 13: no "Lef" where you cannot run, so the six choices always fit on the screen */
  return v!=='d'&&v!=='s'}
function kyMenuOpts(en){const o=[],F=S.flags||{};
  if(KY_PARTY()){
    o.push({m:'-yu · Femyu',g:en?'now, together':'ahora, juntos',v:'kyyu'});
    if(F.ky_a)o.push({m:'-a- · Femayu',g:B.promise?(en?'a promise is pending':'ya hay una promesa'):(S.sp||0)<2?(en?'needs 2 newen':'necesita 2 newen'):(en?'a promise · 2 newen':'una promesa · 2 newen'),v:'kya',dis:!!B.promise||(S.sp||0)<2});
    if(F.kimke)o.push({m:F.ky_le?'-ke- -le- · Kimün':'-ke- · Kimün',g:F.ky_le?(en?'its habit, or what it is doing':'su costumbre, o lo que hace ahora'):(en?'its habit':'su costumbre'),v:'kyke'});
  }else if(F.ky_open)o.push({m:'-chi · Femchi',g:en?'let me...':'déjame...',v:'kychi'});
  return o}
function kyMenuPick(v){if(v==='kyyu'){kyPickCombo();return true}if(v==='kyke'){kyPickKnow();return true}
  if(v==='kya'){kyPickPromise();return true}if(v==='kychi'){kyPickSolo();return true}return false}
const KY_YUV=['kewa','ütrüftu','ülkantu','trawü','kintu'];
function kyPickCombo(){const en=S.gloss==='en',opts=KY_YUV.map(r=>({m:KY_COMBOS[r].m,g:KY_SHORT[r][en?1:0],v:r})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'¿Qué hacemos juntos? Elige el verbo.',en:'What do we do together? Choose the verb.'},opts,r=>{if(!r||r==='x')return battleMenu();kyPickEnd(r)},true)}
function kyKomWhy(r,en){if(!(S.flags&&S.flags.ky_kom))return en?'the lof has not gathered yet':'el lof todavía no se ha juntado';
  if(B.komUsed)return en?'the lof already came (once per fight)':'el lof ya vino (1 vez por pelea)';
  if(!KY_KOM[r]||r==='wirarü')return en?'the lof comes to sing, come together or fight':'el lof viene a cantar, juntarse o pelear';return ''}
/* ---------- Femyu: verb, then -yu (the two of us) or -iñ (the whole lof); -mu is the trap ---------- */
function kyPickEnd(r){const en=S.gloss==='en',h=!!S.hints,kw=kyKomWhy(r,en);
  const who={yu:en?'you and '+B.pt.name:'tú y '+B.pt.name,'iñ':en?'the whole lof':'todo el lof',mu:en?'to two others':'a otros dos'};
  const eff={yu:KY_SHORT[r][en?1:0].split(' · ').slice(1).join(' · '),'iñ':KY_KOMSHORT[r]?KY_KOMSHORT[r][en?1:0].split(' · ').slice(1).join(' · '):'—',mu:''};
  const opts=['yu','iñ','mu'].map(e=>{const why=e==='iñ'?kw:'';return{m:kmWord(r,e),g:why||(e==='mu'?(h?who.mu:''):(h?who[e]+' · ':'')+eff[e]),v:e,dis:!!why}}).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+'___',es:'¿Quiénes lo hacen? La terminación lo dice.',en:'Who does it? The ending says.'},opts,e=>{
    if(e===null||e==='x')return kyPickCombo();
    if(e==='mu'){sfx('bad');return say([L(S.name,r+'mu!','…','…'),L(B.pt.name,'Iñchiw!','-mu les habla a otros dos («ustedes dos»). Nosotros dos: -yu.','-mu speaks to two others ("you two"). The two of us: -yu.')],()=>kyPickEnd(r))}
    if(e==='iñ')return kyKom(r);
    kyCombo(r)},true)}

/* ---------- Femchi (alone): verb, then -chi; -yu and -nge are the traps ---------- */
function kyPickSolo(){const en=S.gloss==='en',opts=['kewa','ütrüftu','ülkantu','kintu','trawü'].map(r=>({m:KY_COMBOS[r].m,g:en?KY_COMBOS[r].en:KY_COMBOS[r].es,v:r})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'Estás '+kySolo()+'. ¿Qué haces? Elige el verbo.',en:'You are alone. What do you do? Choose the verb.'},opts,r=>{if(!r||r==='x')return battleMenu();kySoloEnd(r)},true)}
function kySoloEnd(r){const en=S.gloss==='en',h=!!S.hints;
  const opts=['chi','yu','nge'].map(e=>({m:kmWord(r,e),g:e==='chi'?((h?(en?'just you · ':'tú solo · '):'')+(KY_CHI[r]?KY_CHI[r][en?1:0]:(en?'not done alone':'no se hace solo'))):(h?(e==='yu'?(en?'you and someone':'tú y alguien'):(en?'an order to one':'una orden a uno')):''),v:e})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+'___',es:'¿Quién lo hace?',en:'Who does it?'},opts,e=>{
    if(e===null||e==='x')return kyPickSolo();
    if(e==='yu'){sfx('bad');return say([L(S.name,kmWord(r,'yu')+'!','…','…'),N('-yu es «tú y yo». Ahora no hay nadie contigo: «déjame...» es -chi.','-yu is "you and I". There is no one with you now: "let me..." is -chi.')],enemyPhase)}
    if(e==='nge'){sfx('bad');return say([L(S.name,r+'nge!','…','…'),N('-nge es una orden a otro. Lo haces tú: -chi, «déjame...».','-nge is an order to someone else. You are the one doing it: -chi, "let me...".')],enemyPhase)}
    if(KY_CHINO[r]){sfx('bad');return say([L(S.name,r+'chi?','…','…'),N(KY_CHINO[r][0],KY_CHINO[r][1])],enemyPhase)}
    kyChi(r)},true)}

/* ---------- Femayu (-a-): a promise. Verb, then the person; kept at the start of your next turn ---------- */
const KY_PROM={kewa:{m:'kewa-',es:'pelear, golpear',en:'fight, strike'},ülkantu:{m:'ülkantu-',es:'cantar',en:'sing'},kellu:{m:'kellu-',es:'ayudar',en:'help'}};
const KY_PROMFX={'kewa|ayu':['golpe enorme, juntos','an enormous blow, together'],'ülkantu|ayu':['sanan mucho los dos','you both heal a lot'],
  'kellu|aeyu':['cubres a Liwen (2 turnos)','you cover Liwen (2 turns)'],'kellu|aen':['Liwen te cubre (2 turnos)','Liwen covers you (2 turns)']};
const KY_PROMNO={'kellu':['kellu- pide a quién: -aeyu (yo a ti) o -aen (tú a mí).','kellu- needs whom: -aeyu (I you) or -aen (you me).'],
  'an':['-an es «yo lo haré», solo. La promesa es de los dos: -ayu.','-an is "I will", alone. The promise is for the two of you: -ayu.'],
  'kewa|aeyu':['kewayaeyu sería «pelearé contigo», contra Liwen.','kewayaeyu would be "I will fight you", against Liwen.'],'kewa|aen':['kewayaen sería «pelearás conmigo», contra ti.','kewayaen would be "you will fight me", against you.'],
  'ülkantu|aeyu':['Para cantar juntos: -ayu, «los dos».','To sing together: -ayu, "the two of us".'],'ülkantu|aen':['Para cantar juntos: -ayu, «los dos».','To sing together: -ayu, "the two of us".']};
const kyAF=(r,e)=>r+(/a$/.test(r)?'y':'')+e;   // -a- after a stem in a takes a glide: kewa-y-a-n (as küpayan, mülekayan); kellu-a-eyu without one
const KY_AP={an:['yo','I'],ayu:['nosotros dos','we two'],aeyu:['yo a ti','I you'],aen:['tú a mí','you me']};
function kyPickPromise(){const en=S.gloss==='en',opts=Object.keys(KY_PROM).map(r=>({m:KY_PROM[r].m,g:en?KY_PROM[r].en:KY_PROM[r].es,v:r})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'¿Qué haremos? Elige el verbo.',en:'What will we do? Choose the verb.'},opts,r=>{if(!r||r==='x')return battleMenu();kyPromEnd(r)},true)}
function kyPromEnd(r){const en=S.gloss==='en',h=!!S.hints;
  const opts=['an','ayu','aeyu','aen'].map(e=>{const f=KY_PROMFX[r+'|'+e];return{m:kyAF(r,e),g:h?(KY_AP[e][en?1:0]+(f?' · '+f[en?1:0]:'')):(f?f[en?1:0]:''),v:e}}).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+(/a$/.test(r)?'ya':'a')+'___',es:'¿Quién lo hará? (-a-: después)',en:'Who will do it? (-a-: later)'},opts,e=>{
    if(e===null||e==='x')return kyPickPromise();
    const k=r+'|'+e;if(!KY_PROMFX[k]){sfx('bad');const w=KY_PROMNO[k]||(r==='kellu'?KY_PROMNO.kellu:KY_PROMNO[e])||['Esa promesa no tiene sentido aquí.','That promise makes no sense here.'];return say([L(S.name,kyAF(r,e)+'?','…','…'),N(w[0],w[1])],enemyPhase)}
    const go=tg=>{S.sp=Math.max(0,(S.sp||0)-2);B.promise={r,e,t:B.turn,tg:tg?B.en.indexOf(tg):-1};
      const head=L(S.name,kyAF(r,e)+'!',({ayu:'¡Lo haremos los dos!',aeyu:'¡Te ayudaré!',aen:'¡Me ayudarás!'})[e],({ayu:'We two will!',aeyu:'I will help you!',aen:'You will help me!'})[e]);head.fx=()=>{sfx('ok');B.heroA=10};
      const ls=[head];
      if(r==='kellu'){if(e==='aeyu')B.coverHero=2;else B.coverPt=2;B.promise=null;
        ls.push(N(e==='aeyu'?'Te pones delante de '+B.pt.name+': por dos turnos, lo que iba hacia ella te llega a ti.':B.pt.name+' se pone delante de ti: por dos turnos recibe tus golpes, un poco más suaves.',e==='aeyu'?'You step in front of '+B.pt.name+': for two turns, what was coming at her comes at you.':B.pt.name+' steps in front of you: for two turns she takes your blows, a little softened.'))}
      else ls.push(N('La promesa queda dicha. Se cumple al comienzo de tu próximo turno.','The promise is spoken. It is kept at the start of your next turn.'));
      say(ls,enemyPhase)};
    if(r==='kewa')return kyPickTarget(go);
    go(null)},true)}
/* the promise is kept when your next turn begins: a free act, then you choose as usual */
function kyKeepPromise(){const P0=B.promise;B.promise=null;B.ptUsed=1;B.turnOf='both';const en=S.gloss==='en',pt=B.pt,fx=[],fxe=[];let tg=P0.tg>=0?B.en[P0.tg]:null;
  if(tg&&(tg.dead||tg.hp<=0))tg=aliveE()[0]||null;
  if(P0.e!=='an'&&!KY_PARTY()){return say([N('La promesa queda en el aire: '+(pt?pt.name:'Liwen')+' no puede cumplirla ahora.','The promise hangs in the air: '+(pt?pt.name:'Liwen')+' cannot keep it now.')],battleMenu)}
  if(P0.r==='kewa'){if(!tg)return battleMenu();const m={an:1.7,ayu:2.6,aimi:1.3}[P0.e];kyHit(tg,Math.round((atk()+rnd(4)+2)*m),fx,fxe);
    const l=N((P0.e==='aimi'?pt.name+' cumple: golpea a '+tg.label+'.\n':P0.e==='ayu'?'Cumplen los dos: caen juntos sobre '+tg.label+'.\n':'Cumples: golpeas a '+tg.label+' con todo.\n')+fx.join('\n'),(P0.e==='aimi'?pt.name+' keeps it: she strikes '+tg.label+'.\n':P0.e==='ayu'?'You both keep it: you fall on '+tg.label+' together.\n':'You keep it: you strike '+tg.label+' with everything.\n')+fxe.join('\n'));
    l.fx=()=>{kyHitFx();B.shake=6};return say([l],()=>{for(const e of B.en)if(e.hp<=0&&!e.dead&&!quizPend(e)){e.dead=true;e.fadeT=20}bossSweep();if(!aliveE().some(x=>x.hp>0))return victory();battleMenu()})}
  if(P0.r==='ülkantu'){let a=0,b=0;
    if(P0.e==='an'){a=Math.ceil(maxHP()*.45)}else if(P0.e==='ayu'){a=Math.ceil(maxHP()*.4);b=Math.ceil(pt.max*.4);for(const e of aliveE())e.fear=Math.max(e.fear||0,1)}
    else if(P0.e==='aimi'){a=Math.ceil(maxHP()*.25);b=Math.ceil(pt.max*.25)}else if(P0.e==='aeyu'){b=Math.ceil(pt.max*.6)}else if(P0.e==='aen'){a=Math.ceil(maxHP()*.6)}
    S.hp=Math.min(maxHP(),S.hp+a);if(pt&&b)pt.hp=Math.min(pt.max,pt.hp+b);
    return say([Object.assign(N('Lo prometido: el ül.'+(a?' Tú +'+a+'.':'')+(b?' '+pt.name+' +'+b+'.':''),'As promised: the ül.'+(a?' You +'+a+'.':'')+(b?' '+pt.name+' +'+b+'.':'')),{fx:()=>sfx('heal')})],battleMenu)}
  if(P0.r==='amutu'){
    if(P0.e==='ayu'){if(B.en.some(e=>ET[e.t].boss)||B.o.boss||B.o.mini)return say([N('Lo prometieron, pero este wekufü no los deja ir.','You promised it, but this wekufü will not let you go.')],battleMenu);
      return say([N('Cumplen: se van los dos, corriendo por la nieve.','You keep it: you both run off through the snow.')],()=>endBattle('run'))}
    if(!tg)return battleMenu();
    if(ET[tg.t].boss||ET[tg.t].mini){tg.stun=1;return say([N(tg.label+' no se va, pero tu palabra lo hace dudar: pierde su próximo turno.',tg.label+' does not leave, but your word makes it hesitate: it loses its next turn.')],battleMenu)}
    tg.hp=0;tg.dead=true;tg.fadeT=20;return say([Object.assign(N(tg.label+' se va, como se lo dijiste.',tg.label+' leaves, as you told it to.'),{fx:()=>sfx('ok')})],()=>{if(!aliveE().some(x=>x.hp>0))return victory();battleMenu()})}
  battleMenu()}
{const _bm=battleMenu;battleMenu=function(){if(B&&B.promise&&B.turn>B.promise.t&&!active&&!(B.ngenA&&!B.ngenA.done)&&!(B.defA&&!B.defA.done))return kyKeepPromise();return _bm.apply(this,arguments)}}
/* the cover of kellu-: who takes the blows */
{const _rd=kyRedirect;kyRedirect=function(e,d,fx,fxe,hitsFx){const pt=B.pt;
  if(pt&&pt.hp>0&&B.coverPt>0){const k=Math.max(1,Math.round(d*.7));pt.hp=Math.max(0,pt.hp-k);hitsFx.push(()=>{e.lunge=16;pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')});
    fx.push(e.label+' golpea, pero '+pt.name+' se pone delante (−'+k+').');fxe.push(e.label+' strikes, but '+pt.name+' steps in front (−'+k+').');return{skip:true}}
  if(pt&&B.coverHero>0){B.pt=null;try{return _rd.apply(this,arguments)}finally{B.pt=pt}}   // you stand in front of her: nothing reaches her
  return _rd.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B.coverHero>0)B.coverHero--;if(B.coverPt>0)B.coverPt--;return _post.apply(this,arguments)}}

/* ---------- Kimün (-ke- and -le-): choose a wekufü; the form you say decides what happens ---------- */
function kyNowState(e){if(e.sl>0)return'umawtu';if(e.hidden)return'ellka';if(e.fear>0)return'llüka';if(e.now==='lef')return'lef';return'küpa'}
const KY_NOW={umawtu:['está durmiendo','it is asleep'],ellka:['se está escondiendo','it is hiding'],llüka:['tiene miedo','it is afraid'],lef:['está corriendo','it is running'],küpa:['se está viniendo encima','it is coming at you']};
function kyPickKnow(){const en=S.gloss==='en',al=aliveE(),le=!!(S.flags&&S.flags.ky_le);
  const go=e=>{const h=kyHabit(e.t),st=kyNowState(e),opts=[];
    if(!e.hidden)opts.push({m:h.pre+h.r+'key',k:'key'},{m:h.pre+h.r+'keimi',k:'bad'});
    const lf=x=>/le$/.test(x)?x+'y':x+'ley';   // Dec 18 playtest: the eddy's states are already -le- stems (witrale → witraley, not witraleley)
    if(le){opts.push({m:lf(st),k:'ley'});const o2=kyShuf(Object.keys(KY_NOW).filter(x=>x!==st&&x!==h.r))[0];opts.push({m:lf(o2),k:'badle'})}
    if(!opts.length){sfx('bad');return say([N('No lo ves: está escondido.','You cannot see it: it is hiding.')],battleMenu)}
    const sh=kyShuf(opts).map(o=>({m:o.m,g:S.hints?(o.m.endsWith('key')||o.m.endsWith('keimi')?(en?'its habit (-ke-) → its blows at half':'su costumbre (-ke-) → sus golpes a la mitad'):(en?'right now (-le-) → the opening':'ahora mismo (-le-) → la abertura')):'',v:o.m}));
    choose({m:'___',es:le?'¿Qué dices de '+e.label+'? Lo que suele hacer, o lo que hace ahora.':'¿Qué hace siempre '+e.label+'?',en:le?'What do you say about '+e.label+'? What it usually does, or what it is doing now.':'What does '+e.label+' always do?'},sh,v=>{B.cursor=null;if(v===null)return battleMenu();
      const o=opts.find(x=>x.m===v);
      if(o.k==='bad'){sfx('bad');return say([L(S.name,v+'.','…','…'),N('-keimi le dice al wekufü lo que él suele hacer (-imi, tú). Hablas de él: -y.','-keimi tells the wekufü what it usually does (-imi, you). You are talking about it: -y.')],enemyPhase)}
      if(o.k==='badle'){sfx('bad');return say([L(S.name,v+'.','…','…'),N('Míralo bien: no es eso lo que está haciendo. Se te pasa la oportunidad.','Look closely: that is not what it is doing. The chance slips by.')],enemyPhase)}
      S.sp=Math.min(SPMAX,(S.sp||0)+1);
      if(o.k==='key'){e.read=3;sfx('ok');return say([L(S.name,v+'.',h.es,h.en),N('Ya le conoces la costumbre: durante tres turnos ves venir sus golpes (pegan la mitad) y no puede esconderse.','You know its habit now: for three turns you see its blows coming (they land at half) and it cannot hide.')],enemyPhase)}
      const fx=[],fxe=[];if(e.hidden){e.hidden=0;e.hideT=0}const m=st==='umawtu'?2.2:st==='lef'?2:1.7;kyHit(e,Math.round((atk()+rnd(4)+1)*m),fx,fxe);
      const head=L(S.name,v+'!',e.label+' '+KY_NOW[st][0]+'.',e.label+': '+KY_NOW[st][1]+'.');
      const eff=N('Lo ves y aprovechas la abertura.\n'+fx.join('\n'),'You see it and take the opening.\n'+fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])},true,false)};
  if(al.length===1)return go(al[0]);
  choose({es:'¿A quién miras?',en:'Whom do you watch?'},al.map(e=>({m:e.hidden?'? '+e.label:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return battleMenu();go(B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
/* what each wekufü is doing changes from round to round: asleep (skips its blow), running (hits harder), or coming at you */
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);if(B&&B.pt!==undefined&&S.flags&&S.flags.ky_open)for(const e of aliveE()){if(e.hp<=0||e.hidden||e.fear>0||e.sl>0){e.now=null;continue}
    const boss=ET[e.t].boss||ET[e.t].mini,x=Math.random();e.now=null;if(!boss&&x<.18){e.sl=1;continue}if(x<(boss?.3:.45))e.now='lef'}return r}}
{const _rd2=kyRedirect;kyRedirect=function(e,d){if(e&&e.now==='lef'){arguments[1]=Math.round(d*1.3)}return _rd2.apply(this,arguments)}}
/* the cues under each wekufü: no words, only what you would see */
function kyEnemyTags(e,x,y,left){if(!B||e.dead||e.hp<=0)return;const en=S.gloss==='en',t=[];
  if(e.now==='lef')t.push(['>>>','#ffd080']);if(e.fear>0)t.push(['~ ~','#c8d8ff']);if(e.read>0)t.push(['kimün '+e.read,'#ffe890']);if(e.stun)t.push([en?'distracted':'distraído','#a8e8b0']);
  if(e.down)t.push([en?'weak point':'punto débil','#a8e8b0']);if(ET[e.t].fly&&e.gr>0)t.push([en?'grounded':'en el suelo','#a8e8b0']);
  if(!t.length)return;const s=t.map(a=>a[0]).join(' · ');OV.push(()=>txt(s,x,y,t[0][1],10,left?'left':'center'))}

/* ---------- Liwen's own turn: after yours, unless your act used her ---------- */
{const _ep=enemyPhase;enemyPhase=function(){
  if(B&&KY_PARTY()&&!B.ptUsed&&!B.ptActed&&aliveE().some(e=>e.hp>0)){B.ptActed=1;B.turnOf='pt';return kyLiwenTurn()}
  if(B)B.turnOf='en';return _ep.apply(this,arguments)}}
function kyLiwenTurn(){const pt=B.pt,fx=[],fxe=[];
  if(B.kyFrozen>0)return say([N(pt.name+' tirita: la escarcha no la deja moverse.',pt.name+' shivers: the frost will not let her move.')],enemyPhase);
  const low=S.hp<maxHP()*.4?'hero':pt.hp<pt.max*.4?'pt':null;
  if(low&&!(B.ptHealCd>0)&&pt.mute<=0){B.ptHealCd=3;const a=low==='hero'?Math.ceil(maxHP()*.22):Math.ceil(pt.max*.22);if(low==='hero')S.hp=Math.min(maxHP(),S.hp+a);else pt.hp=Math.min(pt.max,pt.hp+a);
    return say([Object.assign(L(pt.name,'Ülkantuan.','Voy a cantar.','I will sing.'),{fx:()=>sfx('heal')}),N(low==='hero'?'Canta bajito para ti: +'+a+'.':'Canta para sí misma: +'+a+'.',low==='hero'?'She sings softly for you: +'+a+'.':'She sings for herself: +'+a+'.')],enemyPhase)}
  const al=aliveE().filter(e=>e.hp>0&&!e.hidden);if(!al.length)return say([N(pt.name+' busca, pero no ve a nadie.',pt.name+' looks around, but sees no one.')],enemyPhase);
  const tg=al.reduce((a,b)=>b.hp<a.hp?b:a),air=ET[tg.t].fly&&!(tg.gr>0);const d=Math.max(1,Math.round((atk()*.55+rnd(3))*(air?.6:1)));
  fx.push((air?pt.name+' le tira una piedra a '+tg.label+'.':pt.name+' golpea a '+tg.label+' con su rama.'));fxe.push((air?pt.name+' throws a stone at '+tg.label+'.':pt.name+' strikes '+tg.label+' with her branch.'));kyHit(tg,d,fx,fxe);
  const l=N(fx.join('\n'),fxe.join('\n'));l.fx=()=>{kyHitFx();if(pt)pt.hit=0};kyAfterHits([l])}
{const _post2=kyEnemyPost;kyEnemyPost=function(){if(B){B.ptUsed=0;B.ptActed=0;if(B.ptHealCd>0)B.ptHealCd--}return _post2.apply(this,arguments)}}
/* acts that use Liwen take her turn */
{const _cd=kyComboDo;kyComboDo=function(){B.ptUsed=1;B.turnOf='both';return _cd.apply(this,arguments)}}
{const _kk=kyKom;kyKom=function(){B.ptUsed=1;B.turnOf='both';return _kk.apply(this,arguments)}}

/* ---------- the first fight with Liwen, rewritten for the party menu ---------- */
function kyTutStep(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='kyyu';return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Ahora no peleas solo. Con Liwen al lado, el menú es del equipo: lo que hacen juntos, y cómo lo dicen.','You are not fighting alone now. With Liwen beside you, the menu belongs to the team: what you do together, and how you say it.'),
    N('Liwen pelea a tu lado: después de tu turno, ella hace lo suyo. Pero con «-yu · Femyu» hacen algo grande juntos: eliges un verbo y le pones -yu, «tú y yo».','Liwen fights beside you: after your turn, she does her own. But with «-yu · Femyu» you do something big together: you choose a verb and add -yu, "you and I".'),
    lw('Iñchiw!','¡Los dos! Elige «-yu · Femyu».','The two of us! Choose «-yu · Femyu».')],battleMenu),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly=null;return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('Cada verbo hace algo distinto; el menú te dice qué. Lo que está activo aparece bajo la barra de Liwen, arriba a la derecha: en amarillo lo que ayuda, en rojo lo que estorba.','Each verb does something different; the menu tells you what. Whatever is active shows under Liwen\'s bar, top right: yellow helps, red hinders.'),
    N('Si Liwen cae, o si se separan, peleas solo: vuelven «Dungun» (órdenes: -nge, -mu, -mün) y «-chi · Femchi» («déjame...»).','If Liwen falls, or if you are separated, you fight alone: «Dungun» (orders: -nge, -mu, -mün) and «-chi · Femchi» ("let me...") come back.'),
    ...(aliveE().some(e=>ET[e.t].fly&&!(e.gr>0))?[(typeof kyfTwOpen!=='function'||kyfTwOpen('ütrüftu'))?lw('','Si vuelan alto, tiremos piedras: ütrüftuyu.','If they fly high, let\'s throw stones: ütrüftuyu.'):lw('','Si vuelan alto, hazlos bajar: nagtunge.','If they fly high, bring them down: nagtunge.')]:[])],battleMenu),true}
  return false}

/* ---------- unlocks: -le- from the hunter (or after the Ifünche), -a- from the lonko of Wente lof ---------- */
function kyTeachLe(){const F=S.flags;if(F.ky_le)return[];F.ky_le=1;persist();sfx('lvl');
  return [N('-le- es lo que está pasando ahora mismo: lefley «está corriendo», umawtuley «está durmiendo». -ke- es lo de siempre; -le-, lo de este momento.','-le- is what is happening right now: lefley "it is running", umawtuley "it is sleeping". -ke- is the usual; -le-, this very moment.'),
    N('En las peleas, mira a cada wekufü: zZ duerme (umawtuley), >>> corre (lefley), ~ ~ tiembla (llükaley), si se desvanece se esconde (ellkaley); si no, se te viene encima (küpaley).','In battle, watch each wekufü: zZ it sleeps (umawtuley), >>> it runs (lefley), ~ ~ it trembles (llükaley), if it fades it hides (ellkaley); otherwise it is coming at you (küpaley).'),
    Object.assign(L('','Kimün · -le-','En «Kimün» ahora puedes decir también lo que hace ahora (-ley): aprovechas la abertura. Lo que suele hacer (-key) sigue bajando sus golpes.','In «Kimün» you can now also say what it is doing now (-ley): you take the opening. What it usually does (-key) still softens its blows.'),{fx:()=>sfx('lvl')})]}
function kyTeachA(){const F=S.flags;if(F.ky_a)return[];F.ky_a=1;persist();sfx('lvl');
  return [N('-a- es lo que se va a hacer: küpalelaeyu «te lo traeré», amuayu «iremos los dos». Lo dicho con -a- es una promesa.','-a- is what is going to be done: küpalelaeyu "I will bring it to you", amuayu "the two of us will go". What is said with -a- is a promise.'),
    Object.assign(L('','-a- · Femayu','En las peleas aparecen las promesas, con -a-: «kewayayu», «ülkantuayu», «kelluaeyu» y «kelluaen», en «Newen», «-a- · Femayu». Prometen lo que harán los dos, o quién ayuda a quién. Se cumplen al comienzo de la próxima ronda. Cuestan 2 newen.','In battle the promises appear, with -a-: «kewayayu», «ülkantuayu», «kelluaeyu» and «kelluaen», in «Newen», «-a- · Femayu». They promise what the two of you will do, or who helps whom. They are kept at the start of the next round. They cost 2 newen.'),{fx:()=>sfx('lvl')})]}
{const _ht=kqHuntTalk;kqHuntTalk=function(){const F=S.flags;if(F.liwen&&!F.ky_le){
    return say([L('Kona','Pünon kimkey... welu fewla ngürü lefley!','Las huellas dicen lo que suele hacer... ¡pero ahora el zorro está corriendo!','The tracks tell what it usually does... but right now the fox is running!'),...kyTeachLe()],kqHuntTalk)}
  return _ht.apply(this,arguments)}}
{const _iw=kyIfunWon;kyIfunWon=function(){_iw.apply(this,arguments);if(!S.flags.ky_le){S.flags.ky_le=1;persist()}}}
{const _wl=kqWlonkoTalk;kqWlonkoTalk=function(){const F=S.flags,first=!F.kq_makun_ask;_wl.apply(this,arguments);
  if(first&&F.kq_makun_ask&&!F.ky_a){const w=()=>{if(active)return setTimeout(w,200);say([L('Liwen','Makuñ küpalelaeyu, lonko!','¡Le traeré un makuñ, lonko!','I will bring you a makuñ, lonko!'),...kyTeachA()])};setTimeout(w,300)}}}

/* ---------- where the party splits: the frozen lake (Liwen will not go on the ice) and the dark forest (she stays with the trader's brother) ---------- */
MAPS.k_lafken.solo=1;MAPS.k_kmawida.solo=1;
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(!F||!M||!M.solo||!F.liwen)return r;
  const k='ky_solo_'+id;if(!F[k]){F[k]=1;persist();const w=()=>{if(active)return setTimeout(w,200);
    say(id==='k_lafken'?[L('Liwen','Pire lafken mew amulayan. Mülekayan faw.','Yo no voy al lago helado. Me quedo aquí.','I will not go onto the frozen lake. I will stay here.'),N('Liwen se sienta en la orilla, abrazada a su makuñ. Aquí peleas solo: «Dungun» y «-chi · Femchi».','Liwen sits down on the shore, wrapped in her makuñ. Here you fight alone: «Dungun» and «-chi · Femchi».')]
      :[L('Liwen','Mülekayan faw.','Me quedo aquí.','I will stay here.'),N('Liwen se queda en el paso con el hermano del trafkintufe, que no puede caminar. Al monte oscuro entras solo: «Dungun» y «-chi · Femchi».','Liwen stays on the pass with the trader\'s brother, who cannot walk. Into the dark forest you go alone: «Dungun» and «-chi · Femchi».')])};setTimeout(w,500)}
  return r}}

/* ---------- from Pukem's second arc on, the hints under each choice go off by default (the player can turn them back on) ---------- */
{const _kt=kyKimcheTalk;kyKimcheTalk=function(){const F=S.flags,was=F.kq_arc2;const r=_kt.apply(this,arguments);
  if(!was&&F.kq_arc2&&!F.ky_hints_off){F.ky_hints_off=1;if(!S.hintsUser){S.hints=false;persist();
    const w=()=>{if(active)return setTimeout(w,200);say([N('Desde ahora las pistas bajo cada opción van apagadas: ya sabes leer las terminaciones. Puedes encenderlas en Configuración.','From now on the hints under each choice are off: you can read the endings now. You can turn them back on in Settings.')])};setTimeout(w,300)}}return r}}

/* ---------- whose turn it is: a banner at the top, and a pulsing gold frame round the one who acts ---------- */
function kyTurnHUD(c,px,py,pw,ph){if(!B||!B.turnOf||!(S.flags&&S.flags.ky_open)||!aliveE().some(e=>e.hp>0))return;const en=S.gloss==='en',t=B.turnOf,pt=B.pt,pn=pt?pt.name:'Liwen';
  const glow=(x,y,w,h)=>{const a=.55+.45*Math.sin(frame*.18),col='rgba(255,214,90,'+a.toFixed(2)+')';R(c,x-3,y-3,w+6,2,col);R(c,x-3,y+h+1,w+6,2,col);R(c,x-3,y-3,2,h+6,col);R(c,x+w+1,y-3,2,h+6,col)};
  if(t==='hero'||t==='both')glow(px,py,pw,ph);if((t==='pt'||t==='both')&&B.ptBox)glow(B.ptBox.x,B.ptBox.y,B.ptBox.w,B.ptBox.h);
  const lab=t==='hero'?(en?'▶ '+S.name+"'s turn":'▶ Turno de '+S.name):t==='pt'?(en?'▶ '+pn+"'s turn":'▶ Turno de '+pn):t==='both'?(en?'▶ '+S.name+' and '+pn+', together':'▶ '+S.name+' y '+pn+', juntos'):(en?'The wekufü':'Turno de los wekufü');
  const col=t==='en'?'#ff9a8a':'#ffe890',w=Math.min(LW-px-20,lab.length*6+16),x=Math.max(6,Math.round((px-w)/2));
  R(c,x-1,5,w+2,15,'#000');ctWin(c,x,6,w,13);OV.push(()=>txt(lab,x+w/2,16,col,11,'center'))}

/* ---------- the instruments: each servant of Ngoymalchefe holds a sound spirit prisoner; freed, it gives the pair an instrument,
   and Liwen's song grows with each one. With all eight, the full song (the end of Kuyfi Mapu, at the fall into the future). ---------- */
const KY_PULLU={es:'awkiñ püllü',en:'awkiñ püllü'};   // the sound spirits (Brandon, Dec 10); one constant so it can change
const KY_INST=[{k:'kultrun',boss:'Ifünche',es:'el kultrun',en:'the kultrun',fx:['el kultrun marca el pulso: sanan más, y se van la escarcha y el silencio','the kultrun keeps the beat: you heal more, and the frost and the silence go']},
  {k:'pifilka',boss:'Trufken',es:'la pifilka',en:'the pifilka',fx:['la pifilka silba: ganan newen y los que corrían se detienen','the pifilka whistles: you gain newen and those that were running stop']},
  {k:'trutruka',boss:'Mangiñ'},{k:'kaskawilla',boss:'Koylatufe'},{k:'trompe',boss:'Lüpümfe'},{k:'küllküll',boss:'Fitruñ'},{k:'wada',boss:'Fütra llalliñ'},{k:'ñolkiñ',boss:'Weda Awkiñ'}];
/* Game 1's trutruka and the kullkull are retired from Kuyfi's items (Dec 10): they come back as two of the spirits' instruments
   (trutruka: the song makes every wekufü lose a turn, once per fight; küllküll: Liwen gets up by herself once per fight) */
function kyRetireHorns(){if(S&&S.flags&&S.flags.ky_open&&S.gear){delete S.gear.trutruka;delete S.gear.kullkull}}
const kyHas=k=>!!(S.flags&&S.flags['inst_'+k]);
function kySong(fx,fxe,al,pt){const add=[],adde=[];
  if(kyHas('kultrun')){const a=Math.ceil(maxHP()*.1),b=Math.ceil(pt.max*.1);S.hp=Math.min(maxHP(),S.hp+a);pt.hp=Math.min(pt.max,pt.hp+b);B.kyFrozen=0;pt.mute=0;add.push('El kultrun marca el pulso: +'+a+' y +'+b+' más; se van la escarcha y el silencio.');adde.push('The kultrun keeps the beat: +'+a+' and +'+b+' more; the frost and the silence go.')}
  if(kyHas('pifilka')){S.sp=Math.min(SPMAX,(S.sp||0)+1);for(const e of al)e.now=null;add.push('La pifilka silba: +1 newen, y los que corrían se detienen.');adde.push('The pifilka whistles: +1 newen, and those that were running stop.')}
  fx.push(...add);fxe.push(...adde)}
/* the panel over the scene: a Gemini illustration if the arc has one, otherwise the freed spirit itself, large, on the dark */
function kyPanEl(){let c=document.getElementById('kypan');if(!c){c=document.createElement('canvas');c.id='kypan';c.width=640;c.height=360;document.body.appendChild(c)}return c}
/* kyShowPanel and the moving shots: src/kuycine.js */
function kyHidePanel(){if(typeof kyCStop==='function')kyCStop();const c=document.getElementById('kypan');if(c){c.classList.remove('on');c.style.display='none'}}
{const _lm=loadMap;loadMap=function(){kyHidePanel();return _lm.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(){kyHidePanel();return _sb.apply(this,arguments)}}
function kyGiveInst(k,then,pan){const I=KY_INST.find(x=>x.k===k);if(!I||kyHas(k))return then&&then();S.flags['inst_'+k]=1;S.flags.inst_n=(S.flags.inst_n||0)+1;persist();
  const P=KY_PULLU.es,sp='pullu_'+k.replace(/ü/g,'u').replace(/ñ/g,'n');pan=pan||{};
  const l1=N('El wekufü se tambalea. De su pecho se escapa un sonido delgado, encerrado, que golpea por dentro como un pájaro en una mano cerrada.','The wekufü staggers. Out of its chest slips a thin sound, shut in, beating from inside like a bird in a closed hand.');
  const mo=typeof kyCMood==='function'?kyCMood(pan.boss).mote:'motes',kk=sp.slice(6);
  l1.fx=()=>kyCine(kyCImg(pan.out)?{kind:'still',img:pan.out,boss:pan.boss,mood:'motes',dir:1}:{kind:'brk',boss:pan.boss,sp,mood:mo});
  const l3=N('Liwen abre las manos y canta bajito. El zumbido se suelta: una lucecita que suena, que da una vuelta alrededor de los dos y se posa en el suelo. Donde se posó queda '+I.es+'.','Liwen opens her hands and sings softly. The hum comes loose: a small light that sounds, that circles the two of you and settles on the ground. Where it settled lies '+I.en+'.');
  l3.fx=()=>kyCine({kind:'free',boss:pan.boss,sp,k:kk,mood:'motes'});
  l3.hold=typeof kyCFrames==='function'&&kyCFrames('rel_'+kk)?5000:4300;   // held until the light has landed and the spirit has formed
  const l4=Object.assign(L('',I.k[0].toUpperCase()+I.k.slice(1),'Desde ahora, cuando cantan juntos (ülkantuyu), '+I.fx[0]+'. Instrumentos: '+S.flags.inst_n+' de '+KY_INST.length+'.','From now on, when you sing together (ülkantuyu), '+I.fx[1]+'. Instruments: '+S.flags.inst_n+' of '+KY_INST.length+'.'),{fx:()=>{sfx('lvl');kyShowPanel(pan.end,sp,pan.boss)}});
  say([l1,L('Liwen','Kiñe '+P+'! Ñamlay: trarüngey.','¡Un '+P+'! No se perdió: estaba amarrado.','A '+P+'! It was not lost: it was tied up.'),l3,l4,
    ...(S.flags.inst_n===1?[L('Liwen','Kom chi ül ka kom chi '+P+' trawüle... fütra ül allkütungeay.','Si se juntan todos los sonidos y todos los '+P+'... se escuchará un canto enorme.','If all the sounds and all the '+P+' come together... an enormous song will be heard.')]:[])],
    ()=>{kyShowPanel(pan.end,sp,pan.boss);then&&then()})}
{const _iw=kyIfunWon;kyIfunWon=function(){const self=this,a=arguments;kyGiveInst('kultrun',()=>_iw.apply(self,a),{out:'ilu_ifunche_out',end:'ilu_ifunche_end',boss:'ifunche'})}}
{const _tw=kyTrufWon;kyTrufWon=function(){const self=this,a=arguments;kyGiveInst('pifilka',()=>_tw.apply(self,a),{out:'ilu_trufken_out',end:'ilu_trufken_end',boss:'trufken'})}}
{const _pc=kyPickCombo;kyPickCombo=function(){const r=_pc.apply(this,arguments);try{const ins=KY_INST.filter(I=>kyHas(I.k)).map(I=>I.k);if(ins.length){const b=[...document.querySelectorAll('button.opt')].find(b=>b.innerText.split('\n')[0].trim()==='ülkantu-');if(b){const g=b.querySelector('.g')||b.lastElementChild;if(g)g.textContent+=' · + '+ins.join(', ')}}}catch(e){}return r}}

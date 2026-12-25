/* ============================================================
   KUYFI MAPU: the party fight, hybrid of Petu Mongeleiñ's turns and Kuyfi's grammar (Dec 11, Brandon: "hybrid works")
   Each member of the party has a turn of their own and a menu of their own.
     The hero:  Amutunge (role word: ×2 on those that walk) · Trawün (-ayu the two of you, -aiñ the whole lof: uses both turns)
                · Newen ▸ (Kimün -ke- -le-, Femayu -a-) · Wewpin (bosses: answer what it says) · ? · Chemkün · Lef
     Liwen:     Ütrüftun (role word: ×2 on those that fly) · Newen ▸ (Ülkantun, her song, 1 newen; -pe · Mütrümün, the weather)
                · Wewpin (bosses) · ?
   The newen is shared. Alone (before Liwen, when she falls, where the party splits) the menu is the same as before.
   ============================================================ */
const kyKind=t=>{const T=ET[t]||{};if(T.fly)return'fly';if(T.hide||T.thick||T.dream||T.forget)return'fog';return'walk'};
const KY_ROLE={hero:{m:'Amutunge',kind:'walk',es:'«¡vete!» · el doble a los que caminan',en:'"go away!" · double on those that walk'},
  pt:{m:'Ütrüftun',kind:'fly',es:'«tiro» · el doble a los que vuelan; los baja',en:'"I throw" · double on those that fly; brings them down'}};
/* Dec 13 (Brandon: "the battle system is still confusing"): every choice now says in plain words what it does, first.
   - an attack word reads "Atacar", and is starred when something in front of you takes it double (it names how many)
   - the heading says what you are facing and how each one moves, since that decides whose word counts double
   The Mapudungun word stays as the button's name; its meaning is still heard when it is said. */
const KY_KW={walk:['camina','caminan','walks','walk'],fly:['vuela','vuelan','flies','fly'],fog:['se esconde','se esconden','hides','hide']};
function kyRoleGloss(r,en){const R=KY_ROLE[r],n=B&&B.en?B.en.filter(e=>!e.dead&&kyKind(e.t)===R.kind).length:0,w=KY_KW[R.kind];
  return n?(en?'Attack ★ double: '+n+' '+(n>1?w[3]:w[2]):'Atacar ★ doble: '+n+' '+(n>1?w[1]:w[0])):(en?'Attack · double only if it '+w[2]:'Atacar · doble solo si '+w[0])}
function kyFront(en){if(!B||!B.en||!KY_PARTY())return '';const al=B.en.filter(e=>!e.dead);if(!al.length)return '';
  if(al.length<=2)return al.map(e=>String(e.label||'').replace(/ wekufü$/,'')+' '+KY_KW[kyKind(e.t)][en?2:0]).join(' · ');
  const c={walk:0,fly:0,fog:0};for(const e of al)c[kyKind(e.t)]++;return Object.keys(c).filter(k=>c[k]).map(k=>c[k]+' '+KY_KW[k][(en?2:0)+(c[k]>1?1:0)]).join(' · ')}
const kyPtCan=()=>KY_PARTY()&&!B.ptUsed&&!B.ptActed;

/* the hero's menu, with Liwen beside you */
{const _mo=kyMenuOpts;kyMenuOpts=function(en){if(!KY_PARTY())return _mo.apply(this,arguments);
  const F=S.flags||{},o=[],R=KY_ROLE.hero,yw=typeof kyYuWhy==='function'?kyYuWhy(en):'';
  o.push({m:R.m,g:kyRoleGloss('hero',en),v:'kyrole'});
  o.push({m:'Trawün',g:yw||(en?'Attack together (-ayu, -aiñ)':'Atacar juntos (-ayu, -aiñ)'),v:'kyyu',dis:!!yw});
  const ab=kyHeroAb(en);o.push({m:'Newen ('+(S.sp||0)+'/'+SPMAX+')',g:ab.length?(en?'Powers: ':'Poderes: ')+ab.map(a=>a.m.split(' · ')[1]||a.m).join(', '):(en?'Powers: none learned yet':'Poderes: ninguno todavía'),v:'kyab',dis:!ab.length});
  if(kyWpBoss())o.push(kyWpOpt(en));
  o.push({m:'?',g:en?'Help: what each one does':'Ayuda: qué hace cada una',v:'kyq'});
  return o}}
function kyHeroAb(en){const F=S.flags||{},o=[];
  if(F.kimke)o.push({m:F.ky_le?'-ke- -le- · Kimün':'-ke- · Kimün',g:F.ky_le?(en?'its habit, or what it is doing · +1 newen':'su costumbre, o lo que hace ahora · +1 newen'):(en?'its habit · +1 newen':'su costumbre · +1 newen'),v:'kyke'});
  if(F.ky_a)o.push({m:'-a- · Femayu',g:B.promise?(en?'a promise is pending':'ya hay una promesa'):(S.sp||0)<2?(en?'needs 2 newen':'necesita 2 newen'):(en?'a promise · 2 newen':'una promesa · 2 newen'),v:'kya',dis:!!B.promise||(S.sp||0)<2});
  return o}
{const _mp=kyMenuPick;kyMenuPick=function(v){
  if(v==='kyrole'){kyRoleWord('hero');return true}
  if(v==='kyab'){const en=S.gloss==='en';choose({es:'Newen: lo que aprendiste',en:'Newen: what you have learned'},kyHeroAb(en).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{if(!k||k==='x')return battleMenu();if(!_mp.call(this,k))battleMenu()},true);return true}
  if(v==='kywp'){kyWeupin();return true}
  if(v==='kyq'){kyHelp();return true}
  return _mp.apply(this,arguments)}}

/* the role words: one member's turn, a blow that counts double on its own kind */
function kyRoleWord(who){const R=KY_ROLE[who],pt=B.pt,nm=who==='pt'?pt.name:S.name;
  kyPickTarget(tg=>{const fx=[],fxe=[],k=kyKind(tg.t),dbl=k===R.kind,air=ET[tg.t].fly&&!(tg.gr>0);
    let d=Math.max(1,Math.round(atk()*.5+rnd(3)));if(dbl)d*=2;
    const head=L(nm,R.m+'!',who==='pt'?'¡Tiro!':'¡Vete!',who==='pt'?'I throw!':'Go away!');head.fx=()=>{sfx('cast');if(who==='pt'){if(pt)pt.hit=0}else B.heroA=12};
    if(who==='pt'&&air){tg.gr=2;fx.push('La piedra alcanza a '+tg.label+' en el aire: baja al suelo.');fxe.push('The stone catches '+tg.label+' in the air: it comes down to the ground.')}
    if(dbl){fx.push(who==='pt'?'¡Le pega justo! Contra los que vuelan, su piedra vale el doble.':'¡Le llega de lleno! A los que caminan, tu palabra los empuja el doble.');fxe.push(who==='pt'?'A clean hit! Against those that fly, her stone counts double.':'It lands full on! Those that walk, your word pushes back twice as hard.')}
    kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}

/* ---------- Liwen's own turn: you choose what she does ---------- */
kyLiwenTurn=function(){const pt=B.pt;
  if(B.kyFrozen>0)return say([N(pt.name+' tirita: la escarcha no la deja moverse.',pt.name+' shivers: the frost will not let her move.')],enemyPhase);
  B.actor='pt';B.turnOf='pt';kyLiwenMenu()};
function kyLiwenAb(en){const F=S.flags||{},pt=B.pt,o=[],mute=pt.mute>0;
  o.push({m:'Ülkantun · '+(en?'her song':'su canto'),g:mute?(en?pt.name+' cannot speak':pt.name+' no puede hablar'):(S.sp||0)<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'«I sang»: heals one of you · 1 newen':'«canté»: cura a uno de los dos · 1 newen'),v:'kylk',dis:mute||(S.sp||0)<1});
  if(F.ky_pe&&F.ky_open)o.push({m:'-pe · Mütrümün',g:mute?(en?pt.name+' cannot speak':pt.name+' no puede hablar'):(S.sp||0)<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'the calls: call the weather · 1 newen':'llamados: llama al clima · 1 newen'),v:'kype',dis:mute||(S.sp||0)<1});
  return o}
function kyLiwenMenu(){if(!B||!KY_PARTY()){if(B)B.actor=null;return enemyPhase()}
  const en=S.gloss==='en',pt=B.pt,R=KY_ROLE.pt,ab=kyLiwenAb(en);B.turnOf='pt';B.cursor=null;
  const o=[{m:R.m,g:kyRoleGloss('pt',en),v:'kyrole'},
    {m:'Newen ('+(S.sp||0)+'/'+SPMAX+')',g:(en?'Powers: ':'Poderes: ')+ab.map(a=>a.m.split(' · ')[0]).join(', '),v:'kyab',dis:!ab.some(a=>!a.dis)}];
  if(kyWpBoss())o.push(kyWpOpt(en));
  o.push({m:'?',g:en?'Help: what each one does':'Ayuda: qué hace cada una',v:'kyq'});
  const fr=kyFront(en);
  choose({es:pt.name+' · '+(fr||'¿Qué hace '+pt.name+'?'),en:pt.name+' · '+(fr||'What does '+pt.name+' do?')},o,v=>{
    if(v==='kyrole')return kyRoleWord('pt');
    if(v==='kywp')return kyWeupin();
    if(v==='kyq')return kyHelp();
    if(v==='kyab')return choose({es:pt.name+' · Newen',en:pt.name+' · Newen'},ab.concat([{m:en?'Back':'Volver',v:'x'}]),k=>{
      if(!k||k==='x')return kyLiwenMenu();if(k==='kype')return kyPickWx();if(k==='kylk')return kyLiwenSing()},true);
    kyLiwenMenu()},false)}
function kyLiwenSing(){const en=S.gloss==='en',pt=B.pt;
  choose({es:'¿Para quién canta?',en:'Whom does she sing for?'},[{m:S.name,g:S.hp+'/'+maxHP(),v:'h'},{m:pt.name,g:pt.hp+'/'+pt.max,v:'p'},{m:en?'Back':'Volver',v:'x'}],w=>{
    if(!w||w==='x')return kyLiwenMenu();S.sp=Math.max(0,(S.sp||0)-1);
    const a=w==='h'?Math.ceil(maxHP()*.25):Math.ceil(pt.max*.25);if(w==='h')S.hp=Math.min(maxHP(),S.hp+a);else pt.hp=Math.min(pt.max,pt.hp+a);
    say([Object.assign(L(pt.name,'Ülkantun.','Canté.','I sang.'),{fx:()=>sfx('heal')}),N(w==='h'?'Canta bajito para ti: +'+a+'.':'Canta para sí misma: +'+a+'.',w==='h'?'She sings softly for you: +'+a+'.':'She sings for herself: +'+a+'.')],enemyPhase)},true)}
/* while Liwen is choosing, "back" means her menu, and what she says carries her name */
{const _bm=battleMenu;battleMenu=function(){if(B&&B.actor==='pt'&&!(B.ngenA&&!B.ngenA.done)&&!(B.defA&&!B.defA.done))return kyLiwenMenu();return _bm.apply(this,arguments)}}
{const _ep=enemyPhase;enemyPhase=function(){if(B&&B.actor==='pt')B.actor=null;return _ep.apply(this,arguments)}}
{const _say=say;say=function(lines,cb){if(B&&B.actor==='pt'&&B.pt&&Array.isArray(lines))lines=lines.map(l=>l&&l.who===S.name?Object.assign({},l,{who:B.pt.name}):l);return _say.call(this,lines,cb)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B){B.actor=null;if(B.wpCd>0)B.wpCd--;for(const e of B.en)if(e.wpOpen>0)e.wpOpen--}return _post.apply(this,arguments)}}

/* ---------- Wewpin: with a boss, the wekufü says something in Mapudungun; answer it, for yourself ----------
   a: the right answer; w: two wrong ones (a different person, or the claim agreed with). es/en: what each one means. */
const KY_WP={
  _:{c:'Dungulaimi.',ce:['No hablaste.','You did not speak.'],a:'Dungun.',w:['Dungulan.','Dunguy.'],g:{'Dungun.':['Hablé.','I spoke.'],'Dungulan.':['No hablé.','I did not speak.'],'Dunguy.':['Habló.','He/she spoke.']}},
  kolokolo_b:{c:'Umawtuaimi.',ce:['Te vas a dormir.','You will fall asleep.'],a:'Umawtulayan.',w:['Umawtuan.','Umawtulayaimi.'],g:{'Umawtulayan.':['No me voy a dormir.','I will not fall asleep.'],'Umawtuan.':['Me voy a dormir.','I will fall asleep.'],'Umawtulayaimi.':['No te vas a dormir.','You will not fall asleep.']}},
  ifunche:{c:'Ngoymaimi tami dungun.',ce:['Olvidaste tus palabras.','You forgot your words.'],a:'Ngoymalan.',w:['Ngoyman.','Ngoymalaimi.'],g:{'Ngoymalan.':['No las olvidé.','I did not forget.'],'Ngoyman.':['Olvidé.','I forgot.'],'Ngoymalaimi.':['No olvidaste.','You did not forget.']}},
  ftrangli:{c:'Kisu müleimi.',ce:['Estás solo.','You are alone.'],a:'Kisu mülelan.',w:['Kisu mülen.','Kisu mülelaimi.'],g:{'Kisu mülelan.':['No estoy solo.','I am not alone.'],'Kisu mülen.':['Estoy solo.','I am alone.'],'Kisu mülelaimi.':['No estás solo.','You are not alone.']}},
  trufken:{c:'Chongi tami kütral.',ce:['Se apagó tu fuego.','Your fire went out.'],a:'Chonglay.',w:['Chongi.','Chonglan.'],g:{'Chonglay.':['No se apagó.','It did not go out.'],'Chongi.':['Se apagó.','It went out.'],'Chonglan.':['No me apagué.','I did not go out.']}},
  ftromu:{c:'Pelaimi.',ce:['No viste.','You did not see.'],a:'Pen.',w:['Pelan.','Pey.'],g:{'Pen.':['Vi.','I saw.'],'Pelan.':['No vi.','I did not see.'],'Pey.':['Vio.','He/she saw.']}},
  mangin:{c:'Kom yeafiñ.',ce:['Me lo voy a llevar todo.','I will carry it all off.'],a:'Yelayaimi.',w:['Yelayan.','Yeaimi.'],g:{'Yelayaimi.':['No te lo vas a llevar.','You will not carry it off.'],'Yelayan.':['No me lo voy a llevar.','I will not carry it off.'],'Yeaimi.':['Te lo vas a llevar.','You will carry it off.']}},
  fkuchifilu:{c:'Llükaimi.',ce:['Tienes miedo.','You are afraid.'],a:'Llükalan.',w:['Llükan.','Llükalaimi.'],g:{'Llükalan.':['No tengo miedo.','I am not afraid.'],'Llükan.':['Tengo miedo.','I am afraid.'],'Llükalaimi.':['No tienes miedo.','You are not afraid.']}}};
const kyWpBoss=()=>!!(B&&S.flags&&S.flags.ky_open&&aliveE().find(e=>ET[e.t].boss&&e.hp>0));
function kyWpOpt(en){const cd=B.wpCd>0;return{m:'Wewpin',g:cd?(en?'it is still answering: '+B.wpCd+' more turn'+(B.wpCd>1?'s':''):'todavía contesta: '+B.wpCd+' turno'+(B.wpCd>1?'s':'')+' más'):(en?'Answer it in words':'Responderle con palabras'),v:'kywp',dis:cd}}
function kyWeupin(){const en=S.gloss==='en',bo=aliveE().find(e=>ET[e.t].boss&&e.hp>0),back=()=>B.actor==='pt'?kyLiwenMenu():battleMenu();if(!bo)return back();
  if(bo.t==='langum'){B.wpCd=2;return say([L('Kallfüray','Dungulayay tañi pichikeche.','…','…'),N('Le contestas, pero no te oye. Su juramento no es contigo: es con ella misma, con sus hijos.','You answer her, but she does not hear you. Her oath is not with you: it is with herself, with her children.')],enemyPhase)}
  const W=KY_WP[bo.t]||KY_WP._,h=!!S.hints,spk=B.actor==='pt'?B.pt.name:S.name;
  const opts=kyShuf([W.a,...W.w]).map(x=>({m:x,g:h?W.g[x][en?1:0]:'',v:x}));
  say([Object.assign(L(bo.label,W.c,h?W.ce[0]:'',h?W.ce[1]:''),{fx:()=>{bo.lunge=10;sfx('bad')}})],()=>choose({m:W.c,es:'Contéstale, por ti.',en:'Answer it, for yourself.'},opts,x=>{B.wpCd=2;
    if(x!==W.a){bo.parry=1;sfx('bad');return say([L(spk,x,'',''),N('«'+W.c.replace(/\.$/,'')+'» quiere decir «'+W.ce[0].replace(/\.$/,'')+'». Tu respuesta dice «'+W.g[x][0].replace(/\.$/,'')+'». '+bo.label+' se ríe y se cubre: su próximo golpe recibido no le llega.','"'+W.c.replace(/\.$/,'')+'" means "'+W.ce[1].replace(/\.$/,'')+'". Your answer says "'+W.g[x][1].replace(/\.$/,'')+'". '+bo.label+' laughs and guards: the next blow it takes does not reach it.')],enemyPhase)}
    bo.wpOpen=2;bo.blk=0;bo.parry=0;bo.down=1;S.sp=Math.min(SPMAX,(S.sp||0)+1);
    const l=L(spk,x,W.g[x][0],W.g[x][1]);l.fx=()=>{sfx('ok');B.flash=8};
    say([l,N(bo.label+' no tiene qué contestar. Se le cae la guardia por dos turnos, y se le ve el punto débil. +1 newen.',bo.label+' has nothing to say back. Its guard drops for two turns, and its weak point shows. +1 newen.')],enemyPhase)},false))}
{const _bb=bossBlock;bossBlock=function(e){if(e&&e.wpOpen>0)return false;return _bb.apply(this,arguments)}}

/* ---------- ? : what each choice does ---------- */
function kyHelp(){const back=()=>B.actor==='pt'?kyLiwenMenu():battleMenu(),pt=B.pt?B.pt.name:'Liwen';
  if(!KY_PARTY())return say([N('Estás '+kySolo()+'. «Dungun»: una orden al wekufü (-nge a uno, -mu a dos, -mün a tres o más). «-chi · Femchi»: lo que haces tú, «déjame...». «Newen»: tu golpe especial, 2 newen.','You are alone. «Dungun»: an order to the wekufü (-nge to one, -mu to two, -mün to three or more). «-chi · Femchi»: what you do yourself, "let me...". «Newen»: your special strike, 2 newen.')],back);
  say([N('En corto: cada uno ataca con su palabra, y la palabra vale el doble contra un tipo de wekufü. Arriba del menú dice qué tienes enfrente; la opción con ★ es la que vale el doble ahora.','In short: each of you attacks with their own word, and the word counts double against one kind of wekufü. The top of the menu says what you are facing; the choice with ★ is the one that counts double right now.'),
    N('Cada uno tiene su turno: primero tú, después '+pt+', después los wekufü.','Each of you has a turn: first you, then '+pt+', then the wekufü.'),
    N('«Amutunge» es tu palabra: a los que caminan los empuja el doble. «Ütrüftun» es la de '+pt+': a los que vuelan les pega el doble y los baja al suelo.','«Amutunge» is your word: those that walk it pushes back twice as hard. «Ütrüftun» is '+pt+'\'s: those that fly it hits twice as hard, and brings them down.'),
    N('«Trawün»: hablan juntos y usan los dos turnos. Eliges el verbo, y la terminación dice quiénes: -ayu, los dos; -aiñ, todo el lof (tres o más, una vez por pelea).','«Trawün»: you speak together and use both turns. You choose the verb, and the ending says who: -ayu, the two of you; -aiñ, the whole lof (three or more, once per fight).'),
    N('«Newen» es lo que aprendieron, y el newen es de los dos. Tú: Kimün (-ke-, -le-) y Femayu (-a-, una promesa). '+pt+': su canto (Ülkantun) y el clima (-pe).','«Newen» is what you have learned, and the newen belongs to both of you. You: Kimün (-ke-, -le-) and Femayu (-a-, a promise). '+pt+': her song (Ülkantun) and the weather (-pe).'),
    N('«Wewpin», solo con los jefes: el jefe dice algo en mapudungun. Contéstale bien, por ti mismo, y se le cae la guardia.','«Wewpin», only with bosses: the boss says something in Mapudungun. Answer it rightly, for yourself, and its guard drops.')],back)}

/* the first fight with Liwen, told for the new menus */
{const _ts=kyTutStep;kyTutStep=function(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='kyyu';return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Ahora no peleas solo. Cada uno tiene su turno: primero eliges lo tuyo, después lo de Liwen.','You are not fighting alone now. Each of you has a turn: first you choose yours, then Liwen\'s.'),
    N('Pero con «Trawün» hablan juntos y hacen algo grande, con los dos turnos: eliges un verbo y le pones -ayu, «tú y yo».','But with «Trawün» you speak together and do something big, with both turns: you choose a verb and add -ayu, "you and I".'),
    lw('Iñchiw!','¡Los dos! Elige «Trawün».','The two of us! Choose «Trawün».')],battleMenu),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly=null;return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('Cada uno tiene también su palabra. La tuya, «Amutunge», empuja el doble a los que caminan; la de Liwen, «Ütrüftun», pega el doble a los que vuelan. Si no hacen Trawün, después de tu turno eliges lo que hace Liwen.','Each of you also has a word. Yours, «Amutunge», pushes back twice as hard those that walk; Liwen\'s, «Ütrüftun», hits twice as hard those that fly. If you do not use Trawün, after your turn you choose what Liwen does.'),
    N('Lo que está activo aparece bajo la barra de Liwen, arriba a la derecha: en amarillo lo que ayuda, en rojo lo que estorba. Y «?» explica cada opción.','Whatever is active shows under Liwen\'s bar, top right: yellow helps, red hinders. And «?» explains each choice.'),
    N('Si Liwen cae, o si se separan, peleas solo: vuelven «Dungun» (órdenes: -nge, -mu, -mün) y «-chi · Femchi» («déjame...»).','If Liwen falls, or if you are separated, you fight alone: «Dungun» (orders: -nge, -mu, -mün) and «-chi · Femchi» ("let me...") come back.')],battleMenu),true}
  return false}}
{const _v=victory;victory=function(){if(B)B.actor=null;return _v.apply(this,arguments)}}

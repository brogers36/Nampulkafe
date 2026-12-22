/* ============================================================
   KUYFI MAPU: EVERY PARTY MEMBER HAS A TURN (Dec 18, Brandon: "For battle, all party members should have turns which the
   player can control. Each party member should have a different arsenal that somewhat can overlap with the other players'.")
   This reverses the Dec 13 "one word a round". Brandon's choices (Dec 18):
   - A round: the hero, then Liwen (or the kuku), then Nawel when he is there, then the wekufü. A joint word (Trawün: -nge,
     -ayu, -aiñ) uses the turn of everyone in it.
   - Arsenals (each member has a lane; they overlap in a few roots and in the items):
       Hero:  Dungun (every root, ★ the damaging ones), -kil-, Trawün, Newen (Wiño, Kürüf, Lawentun...), Wewpin, items, Lef
       Liwen: Ütrüftun (her stone, ×2 on fliers), Dungun (amutu-, kutrantu-), Ülkantun (her song, heals), -pe · Mütrümün,
              Kimün (-ke-, -le-), Wewpin, items
       Nawel: Pengenge (×2 on hiders), Dungun (trana-, trafo-), -a- · Femayu (a promise), Wewpin, items
       Kuku:  Ülkantun (her song: heals you, and you keep covering her), items
     A power whose member is not in the fight goes back to the hero (alone you keep -pe and Kimün; without Nawel, -a-).
   - Newen stays one shared pool.
   - Against repetition: the big wekufü get used to a root counting EVERY member's uses (src/kuyfixes.js kyfRepNote, changed here).
   ============================================================ */
const KT_ROOTS={pt:['amutu','kutrantu'],nw:['trana','trafo']};
const ktMembers=()=>{const m=['hero'];if(KY_PARTY())m.push('pt');if(typeof kyNw==='function'&&kyNw())m.push('nw');return m};
const ktOn=()=>!!(B&&typeof kcOn==='function'&&kcOn()&&!B.o.kytut&&KY_PARTY());
function ktState(){if(!B.kt)B.kt={d:{},cur:'hero'};return B.kt}

/* the turn engine: every time a member's action ends (enemyPhase), the next member who has not acted gets the menu */
{const _ep=enemyPhase;enemyPhase=function(){
  if(!ktOn()||B.koF!=null)return _ep.apply(this,arguments);
  const T=ktState();T.d[T.cur]=1;if(B.ptUsed)T.d.pt=1;if(B.nwUsed)T.d.nw=1;
  if(!aliveE().some(e=>e.hp>0)||S.hp<=0){B.actor=null;return _ep.apply(this,arguments)}
  const next=ktMembers().find(m=>!T.d[m]);
  if(next==='pt'){if(B.kyFrozen>0){T.d.pt=1;T.cur='pt';const nm=B.pt.name;return say([N(nm+' tirita: la escarcha no la deja moverse.',nm+' shivers: the frost will not let her move.')],enemyPhase)}
    T.cur='pt';B.actor='pt';return kyLiwenMenu()}
  if(next==='nw'){T.cur='nw';B.actor='nw';return kyNawelMenu()}
  B.actor=null;B.ptActed=1;B.nwActed=1;return _ep.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B){B.kt={d:{},cur:'hero'};B.actor=null}return _post.apply(this,arguments)}}
/* the hero's menu is the hero's turn; "back" from a shared screen returns to whoever is choosing */
{const _kt=kcTop;kcTop=function(){if(ktOn()){if(B.actor==='pt')return kyLiwenMenu();if(B.actor==='nw')return kyNawelMenu();ktState().cur='hero'}return _kt.apply(this,arguments)}}
/* Liwen doing what the hero asks (-nge: she throws, she sings) is her turn too */
{const _t=kmThrow;kmThrow=function(){if(B)B.ptUsed=1;return _t.apply(this,arguments)}}
{const _s=kmSing;kmSing=function(){if(B)B.ptUsed=1;return _s.apply(this,arguments)}}

/* the hero's Newen: Liwen's and Nawel's powers leave it while they are in the fight */
{const _no=kcNewenOpts;kcNewenOpts=function(en){const o=_no.apply(this,arguments);if(!ktOn())return o;const nw=typeof kyNw==='function'&&kyNw();
  return o.filter(x=>!((x.v==='pe'||x.v==='kim')&&!B.kuku)&&!(x.v==='kya'&&nw))}}

/* Dungun for Liwen and Nawel: only their own roots (the ones they know) */
{const _pr=kcPickRoot;kcPickRoot=function(){if(!(ktOn()&&(B.actor==='pt'||B.actor==='nw')))return _pr.apply(this,arguments);
  const keep=S.roots,lst=B.last,mine=KT_ROOTS[B.actor].filter(r=>keep.includes(r));S.roots=mine;if(lst&&!mine.includes(lst.r))B.last=null;
  try{return _pr.apply(this,arguments)}finally{S.roots=keep;if(B&&!B.last)B.last=lst}}}

/* ---------- the menus ---------- */
const ktRootsG=(who,en)=>{const m=KT_ROOTS[who].filter(r=>S.roots.includes(r));return m.length?m.map(r=>r+'-').join(' · '):(en?'none known yet':'ninguna todavía')};
const ktKilG=en=>B.kilOn&&S.runes.includes('kil')?(en?'⚠ -kil- is ON (don\'t...!) · ':'⚠ -kil- ACTIVADO (¡no...!) · '):'';
function ktHead(nm,en){const fr=typeof kyFront==='function'?kyFront(en):'';return{es:nm+' · '+(fr||'¿Qué hace '+nm+'?'),en:nm+' · '+(fr||'What does '+nm+' do?')}}
kyLiwenMenu=function(){if(!B||!KY_PARTY()){if(B)B.actor=null;return enemyPhase()}
  if(B.kuku)return ktKukuMenu();
  if(!S.flags.kt_told){S.flags.kt_told=1;persist();const nm=B.pt.name;   // once: the first time a partner's turn comes
    return say([N('Ahora cada uno tiene su turno: primero tú, después '+nm+(typeof kyNw==='function'&&kyNw()?', después Nawel':'')+', y al final los wekufü. Cada uno tiene sus propias palabras; «?» dice cuáles. Lo que hacen juntos (Trawün) usa el turno de los dos.','Now each of you has a turn: first you, then '+nm+(typeof kyNw==='function'&&kyNw()?', then Nawel':'')+', and the wekufü last. Each has their own words; «?» says which. What you do together (Trawün) uses both turns.')],kyLiwenMenu)}
  const en=S.gloss==='en',pt=B.pt,F=S.flags||{},R=KY_ROLE.pt,why=typeof kmPtWhy==='function'?kmPtWhy(en):'',sw=typeof kmPtWhy==='function'?kmPtWhy(en,1):'';
  B.actor='pt';B.turnOf='pt';B.cursor=null;ktState().cur='pt';
  const o=[{m:R.m,g:kyRoleGloss('pt',en),v:'role'}];
  const mine=KT_ROOTS.pt.filter(r=>S.roots.includes(r));
  if(mine.length)o.push({m:'Dungun',g:ktKilG(en)+(en?'her orders to the wekufü: ':'sus órdenes al wekufü: ')+ktRootsG('pt',en),v:'d',dis:!!why});
  o.push({m:'Ülkantun',g:sw||((S.sp||0)<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'her song: heals one of you · 1 newen':'su canto: cura a uno de ustedes · 1 newen')),v:'sing',dis:!!sw||(S.sp||0)<1});
  if(F.ky_pe&&F.ky_open)o.push({m:'-pe · Mütrümün',g:sw||((S.sp||0)<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'the calls: she calls the weather; it strikes all, three rounds · 1 newen':'llamados: llama al clima; golpea a todos, tres rondas · 1 newen')),v:'pe',dis:!!sw||(S.sp||0)<1});
  if(F.kimke)o.push({m:F.ky_le?'-ke- -le- · Kimün':'-ke- · Kimün',g:why||(F.ky_le?(en?'its habit (-ke-) or what it is doing (-le-) · +1 newen':'su costumbre (-ke-) o lo que hace ahora (-le-) · +1 newen'):(en?'its habit (-ke-): its blows at half · +1 newen':'su costumbre (-ke-): sus golpes a la mitad · +1 newen')),v:'kim',dis:!!why});
  if(kyWpBoss())o.push(kyWpOpt(en));
  o.push({m:'Chemkün',g:en?'Items':'Cosas',v:'i'});
  o.push({m:'?',g:en?'what each one does':'qué hace cada una',v:'kyq'});
  choose(ktHead(pt.name,en),o,v=>{
    if(v==='role')return kyRoleWord('pt');
    if(v==='d')return kcPickRoot();
    if(v==='sing')return kyLiwenSing();
    if(v==='pe')return kyPickWx();
    if(v==='kim')return kyPickKnow();
    if(v==='kywp')return kyWeupin();
    if(v==='i')return kmItems();
    if(v==='kyq')return kyHelp();
    kyLiwenMenu()},false)};
kyNawelMenu=function(){if(!B||!(typeof kyNw==='function'&&kyNw())){if(B)B.actor=null;return enemyPhase()}
  const en=S.gloss==='en',F=S.flags||{},R=KY_ROLE.nw;B.actor='nw';B.turnOf='nw';B.cursor=null;ktState().cur='nw';
  const o=[{m:R.m,g:kyRoleGloss('nw',en),v:'role'}];
  if(KT_ROOTS.nw.some(r=>S.roots.includes(r)))o.push({m:'Dungun',g:ktKilG(en)+(en?'his orders to the wekufü: ':'sus órdenes al wekufü: ')+ktRootsG('nw',en),v:'d'});
  if(F.ky_a)o.push({m:'-a- · Femayu',g:B.promise?(en?'a promise is pending':'ya hay una promesa'):(S.sp||0)<2?(en?'needs 2 newen':'necesita 2 newen'):(en?'a promise for next round · 2 newen':'una promesa para la próxima ronda · 2 newen'),v:'kya',dis:!!B.promise||(S.sp||0)<2});
  if(kyWpBoss())o.push(kyWpOpt(en));
  o.push({m:'Chemkün',g:en?'Items':'Cosas',v:'i'});
  o.push({m:'?',g:en?'what each one does':'qué hace cada una',v:'kyq'});
  choose(ktHead('Nawel',en),o,v=>{
    if(v==='role')return kyNawelWord();
    if(v==='d')return kcPickRoot();
    if(v==='kya')return kyPickPromise();
    if(v==='kywp')return kyWeupin();
    if(v==='i')return kmItems();
    if(v==='kyq')return kyHelp();
    kyNawelMenu()},false)};
/* the kuku: her song, chosen by you now (before, she sang on her own) */
function ktKukuMenu(){const en=S.gloss==='en';B.actor='pt';B.turnOf='pt';B.cursor=null;ktState().cur='pt';
  const o=[{m:'Ülkantun',g:en?'her song: heals you; you keep standing in front of her':'su canto: te cura; tú sigues delante de ella',v:'sing'},
    {m:'Chemkün',g:en?'Items':'Cosas',v:'i'},{m:'?',g:en?'what each one does':'qué hace cada una',v:'kyq'}];
  choose(ktHead('Kuku',en),o,v=>{
    if(v==='sing'){B.coverHero=99;const h=Math.min(12,Math.max(0,maxHP()-S.hp));S.hp+=h;B.kukuSing=70;sfx('heal');
      return say([L('Kuku','♪ Ülkantun.','♪ Canto.','♪ I sing.'),N(h?'Su canto te llega: +'+h+'.':'Su canto te rodea: estás entero.',h?'Her song reaches you: +'+h+'.':'Her song surrounds you: you are whole.')],enemyPhase)}
    if(v==='i')return kmItems();
    if(v==='kyq')return kyHelp();
    ktKukuMenu()},false)}
/* the item list's "back" returns to whoever is choosing (kmItems goes back through kmTop -> kcTop, routed above) */

/* ---------- ? : the turns and the lanes ---------- */
{const _h=kyHelp;kyHelp=function(){if(!ktOn())return _h.apply(this,arguments);const pt=B.pt.name,nw=typeof kyNw==='function'&&kyNw(),back=()=>battleMenu();
  const ls=[N('Cada uno tiene su turno: primero tú, después '+pt+(nw?', después Nawel':'')+', y al final los wekufü. Lo que hacen juntos (Trawün: -nge, -ayu, -aiñ) usa el turno de todos los que lo dicen.','Each of you has a turn: first you, then '+pt+(nw?', then Nawel':'')+', and the wekufü last. What you do together (Trawün: -nge, -ayu, -aiñ) uses the turn of everyone who says it.')];
  if(B.kuku)ls.push(N('La kuku canta: te cura, y tú sigues delante de ella. Nada la alcanza.','The kuku sings: she heals you, and you keep standing in front of her. Nothing reaches her.'));
  else{ls.push(N('Tú: «Dungun» con todas las raíces (★ las que dañan) y -kil-, «Trawün», «Newen» (Wiño, Kürüf, Lawentun), «Wewpin», «Chemkün», «Lef».','You: «Dungun» with every root (★ the ones that hurt) and -kil-, «Trawün», «Newen» (Wiño, Kürüf, Lawentun), «Wewpin», «Chemkün», «Lef».'));
    ls.push(N(pt+': «Ütrüftun» (su piedra, el doble a los que vuelan), «Dungun» con amutu- y kutrantu-, «Ülkantun» (su canto, cura), «-pe · Mütrümün» (los llamados: el clima), «Kimün» (-ke-, -le-).',pt+': «Ütrüftun» (her stone, double on those that fly), «Dungun» with amutu- and kutrantu-, «Ülkantun» (her song, heals), «-pe · Mütrümün» (the calls: the weather), «Kimün» (-ke-, -le-).'))}
  if(nw)ls.push(N('Nawel: «Pengenge» (el doble a los que se esconden, y los saca), «Dungun» con trana- y trafo-, «-a- · Femayu» (una promesa).','Nawel: «Pengenge» (double on those that hide, and brings them out), «Dungun» with trana- and trafo-, «-a- · Femayu» (a promise).'));
  ls.push(N('Todos pueden usar «Chemkün». El newen es de todos.','Everyone can use «Chemkün». The newen belongs to all of you.'),
    N('Los wekufü grandes se acostumbran: la misma raíz tres veces seguidas, la diga quien la diga, les duele menos. Cambien de palabra.','The big wekufü get used to it: the same root three times running, whoever says it, hurts them less. Change words.'));
  say(ls,back)}}

/* ---------- the big wekufü get used to a root: every member's use counts ----------
   kyfRepNote counted one use per round. Now each use counts (the hero and Liwen both saying amutu- is two); a round in which
   nobody says it resets the count, and so does another root. */
kyfRepNote=function(w){if(!B)return;const t=B.turn||0;
  if(B.repW===w&&t-(B.repTurn==null?-9:B.repTurn)<=1)B.repN=(B.repN||1)+1;else{B.repW=w;B.repN=1}B.repTurn=t;B.repTold=0};

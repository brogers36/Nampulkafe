/* ============================================================
   KUYFI MAPU: the Pukem stage proper
   - the new wekufü of the winter (trangliñ, kuchifilu, llüfkeñ), the Fiura and the Ifünche, Pukem's boss
     (placeholder art until Gemini draws them: Game 1 figures re-tinted; see docs/Kuyfi_Mapu_sprites_Gemini.docx)
   - new tiles: ice that slides you (i), torn chillka pages (w), firewood (y)
   - new items and gear: mürke, foye, the kullkull
   - the errands of the present-day lof, and the side quests of the lof of the past
   ============================================================ */

/* ---------- the new wekufü (all of Pukem's are new: nothing from Game 1 walks the past) ---------- */
ET.trangli={name:'trangliñ wekufü',hp:24,atk:7,xp:16,gold:[8,12],bs:54,snow:1,freeze:1};
ET.kuchifilu={name:'kuchifilu',hp:36,atk:8,xp:24,gold:[12,16],bs:52,armor:1,mud:1};
ET.llufken={name:'llüfkeñ wekufü',hp:20,atk:8,xp:22,gold:[10,14],bs:58,fly:true,bolt:1};
ET.piretrewa={name:'pire trewa',hp:16,atk:5,xp:9,gold:[4,7],bs:42,pack:1};
ET.kuruf={name:'kürüf wekufü',hp:18,atk:6,xp:12,gold:[6,9],bs:56,fly:true,gust:1};
ET.tromu={name:'tromü wekufü',hp:22,atk:5,xp:11,gold:[6,9],bs:46,forget:1};
ET.kilkil={name:'kilkil',hp:14,atk:6,xp:10,gold:[5,8],bs:40,fly:true,cry:1};
ET.aliwen={name:'aliwen wekufü',hp:38,atk:7,xp:26,gold:[12,16],bs:74,tower:true,snow:1};
ET.pirepiru={name:'pire piru',hp:7,atk:3,xp:3,gold:[1,3],bs:32,snow:1,swarm:1};
ET.fiura={name:'Fiura',hp:80,atk:9,xp:70,gold:[40,40],bs:60,mini:1,breath:1};
ET.ngurufe={name:'Weñefe ngürü',hp:70,atk:8,xp:60,gold:[36,40],bs:58,mini:1,hide:1,thief:1};
ET.ftrewa={name:'Fütra pire trewa',hp:85,atk:9,xp:75,gold:[42,46],bs:64,mini:1,pack:1,howl:1};
ET.ifunche={name:'Ifünche',hp:130,atk:7,xp:160,gold:[90,90],boss:true,bs:96,spres:1};
ET.ftrangli={name:'Fütra trangliñ',hp:160,atk:12,xp:150,gold:[80,80],boss:true,bs:96,secret:1,snow:1,freeze:1,armor:1,spres:1};
/* until their own art arrives, each borrows a Game 1 figure and is re-tinted (hue rotation, saturation, brightness, scale) */
const KY_ART={trangli:{src:'pire',hue:200,sat:.6,br:1.25,k:1},kuchifilu:{src:'nguruvilu',hue:300,sat:.55,br:.8,k:1.05},llufken:{src:'mewlen',hue:40,sat:1.8,br:1.3,k:.95},
  piretrewa:{src:'kurutrewa',hue:0,sat:.15,br:1.9,k:.95},kuruf:{src:'mewlen',hue:190,sat:.35,br:1.5,k:.9},tromu:{src:'kowek',hue:0,sat:.1,br:1.35,k:1.05},
  kilkil:{src:'chonchon',hue:20,sat:.7,br:.85,k:.9},aliwen:{src:'cherrufe',hue:90,sat:.5,br:.75,k:.6},pirepiru:{src:'kura',hue:0,sat:.1,br:1.7,k:.5},
  fiura:{src:'llukalfe',hue:90,sat:.9,br:.85,k:.8},ngurufe:{src:'nguruvilu',hue:0,sat:.3,br:.55,k:.85},ftrewa:{src:'kurutrewa',hue:0,sat:.15,br:1.9,k:1.45},
  ifunche:{src:'trawko',hue:260,sat:.6,br:.75,k:1.45},ftrangli:{src:'fkura',hue:180,sat:.4,br:1.55,k:1.45}};
for(const t in KY_ART){const a=KY_ART[t];
  if(typeof SPR2!=='undefined'&&SPR2[a.src]){SPR2[t]=SPR2[a.src];if(SPR2[a.src+'@b'])SPR2[t+'@b']=SPR2[a.src+'@b']}
  if(typeof GEMD!=='undefined'&&GEMD.sz&&GEMD.sz[a.src]&&!GEMD.sz[t]){const z=GEMD.sz[a.src];GEMD.sz[t]={cw:Math.round(z.cw*a.k),ch:Math.round(z.ch*a.k),bw:Math.round(z.bw*a.k),bh:Math.round(z.bh*a.k)}}}
function kyTintArt(im,a){if(!im)return im;const w=Math.max(1,Math.round(im.width*a.k)),h=Math.max(1,Math.round(im.height*a.k)),[cv,c]=mk(w,h);c.imageSmoothingEnabled=false;
  c.filter='hue-rotate('+a.hue+'deg) saturate('+a.sat+') brightness('+a.br+')';c.drawImage(im,0,0,w,h);c.filter='none';return cv}
{const _gf=gemFlush;gemFlush=function(){
  for(const t in KY_ART){const a=KY_ART[t];if((GEMD.en&&GEMD.en[t])||(typeof KYART!=='undefined'&&KYART.en&&KYART.en[t]))continue;   // real art has arrived (src/kuyart.js): nothing to fake
    for(const tb of ['en','mp','mm','idl','rz','ch']){const T=GEMI[tb];if(!T||!T[a.src]||T[t])continue;const s=T[a.src];T[t]=Array.isArray(s)?s.map(im=>kyTintArt(im,a)):kyTintArt(s,a)}}
  return _gf.apply(this,arguments)}}

/* what each of them does in the enemy phase (returns true when it acted on its own) */
function kyEnemyAct(e,fx,fxe,hitsFx,hitP){const T=ET[e.t];
  if(T.freeze&&B.turn>0&&B.turn%3===1&&!B.kyFrozen){B.kyFrozen=2;fx.push(e.label+' sopla escarcha sobre ustedes: por dos turnos no pueden hablar juntos (-ayu).');fxe.push(e.label+' breathes frost over you: for two turns you cannot speak together (-ayu).');
    hitsFx.push(()=>{spark(LW-60,100,'#c8f0ff',14);sfx('bad')});return true}
  if(T.mud&&!e.armor&&Math.random()<.35){e.armor=1;fx.push(e.label+' se revuelca en el barro helado: su costra vuelve a endurecerse.');fxe.push(e.label+' rolls in the frozen mud: its crust hardens again.');return true}
  if(T.bolt&&B.turn%2===1){hitP(e,1.5,{es:' cae como un rayo',en:' strikes like lightning'});hitsFx.push(()=>{B.flash=12;B.shake=6});return true}
  if(T.breath){if(!S.curse&&B.turn%3===1){S.curse=1;hitP(e,1.2,{es:' te echa su aliento podrido: quedas con maldición (fuerza −2). El lawen o la foye la quitan',en:' breathes her foul breath on you: you are cursed (strength −2). Lawen or foye lift it'});return true}
    if(B.pt&&B.pt.hp>0&&B.turn%3===2){const k=Math.max(2,Math.round(T.atk*.8));B.pt.hp=Math.max(0,B.pt.hp-k);fx.push('La Fiura se ríe y le sopla a '+B.pt.name+' (−'+k+').');fxe.push('The Fiura laughs and breathes on '+B.pt.name+' (−'+k+').');hitsFx.push(()=>{B.pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')});return true}
    return false}
  if(T.pack&&!B.o.kytut){const n=aliveE().filter(x=>ET[x.t].pack).length;if(n>=2){hitP(e,1.4,{es:' muerde con la jauría detrás',en:' bites with the pack behind it'});return true}return false}
  if(T.gust){if(!e.hidden&&B.turn%2===1&&!(e.read>0)){e.hidden=1;e.hideT=0;fx.push(e.label+' se deshace en una ráfaga: no se ve dónde está.');fxe.push(e.label+' scatters into a gust: you cannot see where it is.');return true}
    if(e.hidden){e.hidden=0;hitP(e,1.3,{es:' vuelve a juntarse de golpe y te empuja',en:' gathers itself all at once and shoves you'});return true}return false}
  if(T.forget&&Math.random()<.35){if((S.sp||0)>0){S.sp--;fx.push(e.label+' te envuelve, húmedo y frío: se te va una palabra (−✦).');fxe.push(e.label+' wraps around you, damp and cold: a word slips away (−✦).');hitsFx.push(()=>{pop(60,30,'−✦','#c0b8ff');sfx('bad')});return true}return false}
  if(T.cry&&B.turn%3===1){if(B.pt&&B.pt.guard>0)B.pt.guard=0;if((S.sp||0)>0)S.sp--;fx.push(e.label+' grita «kil-kil» desde lo oscuro: se te eriza la piel y pierdes un punto de newen (−✦). '+(B.pt?B.pt.name+' se sobresalta y deja de cubrirte.':''));fxe.push(e.label+' cries "kil-kil" from the dark: your skin crawls and you lose a newen point (−✦). '+(B.pt?B.pt.name+' starts and stops covering you.':''));hitsFx.push(()=>{pop(60,30,'−✦','#c0b8ff');sfx('bad')});return true}
  if(T.swarm){if(Math.random()<.4){hitP(e,.8,{es:' te sube por la pierna y muerde',en:' crawls up your leg and bites'});return true}return false}
  if(T.thief){if(!e.hidden&&B.turn%3===2&&!(e.read>0)){const ks=Object.keys(S.items).filter(k=>S.items[k]>0&&ITEMS[k]);if(ks.length){const k=ks[rnd(ks.length)];S.items[k]--;e.loot=e.loot||{};e.loot[k]=(e.loot[k]||0)+1;e.hidden=1;fx.push('El zorro te roba un '+ITEMS[k].m+' y se esconde entre las piedras.');fxe.push('The fox steals a '+ITEMS[k].m+' from you and hides among the rocks.');hitsFx.push(()=>sfx('bad'));return true}}
    if(e.hidden){e.hidden=0;fx.push('El zorro asoma el hocico otra vez.');fxe.push('The fox pokes its snout out again.');return true}return false}
  if(T.howl&&B.turn>0&&B.turn%3===0&&B.en.length<4){const ne=mkEnemy('piretrewa');B.en.push(ne);relabel();fx.push(e.label+' aúlla y otro pire trewa sale de la ventisca.');fxe.push(e.label+' howls and another pire trewa comes out of the blizzard.');hitsFx.push(()=>sfx('enc'));return true}
  if(e.t==='ifunche'){e.kt=(e.kt||0)+1;
    if(e.kt%3===0&&B.pt&&B.pt.hp>0&&!(e.read>0)){B.pt.mute=2;fx.push('El Ifünche se lleva la mano a la boca cosida y tira del hilo: a '+B.pt.name+' se le cierra la boca. Por dos turnos no hay -ayu.');fxe.push('The Ifünche touches its sewn mouth and pulls the thread: '+B.pt.name+'\'s mouth closes. No -ayu for two turns.');
      hitsFx.push(()=>{sfx('bad');B.pt.hit=10});return true}
    if(e.kt%4===0&&B.last&&ROOTS[B.last.r]){B.kyGone=B.kyGone||{};B.kyGone[B.last.r]=2;fx.push('El Ifünche traga tu última palabra: '+ROOTS[B.last.r].m+' se te olvida por dos turnos.');fxe.push('The Ifünche swallows your last word: '+ROOTS[B.last.r].m+' slips your mind for two turns.');
      hitsFx.push(()=>{pop(60,30,'−'+ROOTS[B.last.r].m,'#c0b8ff');sfx('bad')});return true}
    if(e.kt%5===0){hitP(e,1.3,{es:' salta sobre una sola pierna y cae encima de ti',en:' hops on its one leg and comes down on top of you'});hitsFx.push(()=>B.shake=12);return true}
    return false}
  return false}
/* the habits, for Kimün */
Object.assign(KY_HABIT,{trangli:{r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'It usually comes at night.'},
  piretrewa:{r:'lef',pre:'Pire mew ',es:'En la nieve suele correr.',en:'In the snow it usually runs.'},kuruf:{r:'ñam',pre:'',es:'Suele desaparecer.',en:'It usually vanishes.'},
  tromu:{r:'küpa',pre:'Puliwen ',es:'De madrugada suele venir.',en:'At dawn it usually comes.'},kilkil:{r:'nagtu',pre:'Pun mew ',es:'De noche suele bajar.',en:'At night it usually comes down.'},
  aliwen:{r:'trana',pre:'Kürüf mew ',es:'Con el viento suele caerse.',en:'In the wind it usually falls.'},pirepiru:{r:'tripa',pre:'Pire mew ',es:'De la nieve suele salir.',en:'It usually comes out of the snow.'},
  ngurufe:{r:'ñam',pre:'Pun mew ',es:'De noche suele desaparecer.',en:'At night it usually vanishes.'},ftrewa:{r:'lef',pre:'Pire mew ',es:'En la nieve suele correr.',en:'In the snow it usually runs.'},
  ftrangli:{r:'küpa',pre:'Pukem mew ',es:'En invierno suele venir.',en:'In winter it usually comes.'},
  kuchifilu:{r:'tripa',pre:'Menoko mew ',es:'Del humedal suele salir.',en:'It usually comes out of the wetland.'},
  llufken:{r:'nagtu',pre:'Mawün mew ',es:'Con la lluvia suele bajar.',en:'With the rain it usually comes down.'},
  fiura:{r:'lef',pre:'Mawida mew ',es:'En el monte suele correr.',en:'In the forest it usually runs.'},
  ifunche:{r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'It usually comes at night.'}});
/* counters: the frost and the Ifünche's thread wear off */
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B.kyFrozen>0)B.kyFrozen--;if(B.pt&&B.pt.mute>0)B.pt.mute--;if(B.kyGone)for(const r in B.kyGone)if(B.kyGone[r]>0)B.kyGone[r]--;return _post.apply(this,arguments)}}
/* frozen and mute now disable only -ayu in the Iñchiw · Iñchiñ ending menu (kyYuWhy in kuyfi.js); -chi stays */
{const _start=kyStart;kyStart=function(){_start.apply(this,arguments);if(B){B.kyFrozen=0;B.kyGone={};B.kull=0}}}

/* the thief fox gives everything back when it loses */
{const _eb=endBattle;endBattle=function(how){if(B&&how==='win')for(const e of B.en)if(e.loot)for(const k in e.loot)S.items[k]=(S.items[k]||0)+e.loot[k];return _eb.apply(this,arguments)}}

/* ---------- items and gear ---------- */
ITEMS.murke={m:'mürke',es:'harina tostada: Liwen recupera 10 de newen (tú, 4)',en:'toasted flour: Liwen recovers 10 newen (you, 4)',p:12};
GEAR.kullkull={m:'kullkull',es:'cuerno de vaca: su llamado levanta a Liwen cuando ha caído (1 vez por pelea)',en:'cow-horn trumpet: its call raises Liwen when she has fallen (once per fight)',p:0,hide:1};
{const _use=useItem;useItem=function(id){if(id!=='murke')return _use.apply(this,arguments);if(!S.items.murke)return null;S.items.murke--;
  S.hp=Math.min(maxHP(),S.hp+4);if(B&&B.pt&&B.pt.hp>0)B.pt.hp=Math.min(B.pt.max,B.pt.hp+10);sfx('heal');
  return L('','mürke','Comparten el mürke: Liwen +10, tú +4.','You share the mürke: Liwen +10, you +4.')}}
function kyKull(){B.kull=1;sfx('trut');const pt=B.pt;pt.hp=Math.ceil(pt.max/2);pt.mute=0;
  say([L('','Kullkull!','¡El kullkull suena largo y grave!','The kullkull sounds long and low!'),N(pt.name+' se levanta, con la mitad de sus fuerzas.',pt.name+' gets up, with half her strength.')],enemyPhase)}
/* the kullkull is offered among the Chemkün, like the trutruka */
{const _io=itemOpts;itemOpts=function(){const o=_io.apply(this,arguments);
  if(B&&S.gear.kullkull&&B.pt)o.push({m:'Kullkull',g:S.gloss==='en'?'Call Liwen back when she has fallen (once per fight)':'Llamar a Liwen cuando ha caído (1 vez por pelea)',v:'kull',dis:!!B.kull||B.pt.hp>0});return o}}

/* ---------- new tiles ---------- */
WALK.add('i');WALK.add('w');WALK.add('y');DYN.add('i');DYN.add('w');DYN.add('y');
{const _dc=dynCanvas;dynCanvas=function(ch,f){
  if(ch==='i'){const key='KYI'+f;if(CCACHE[key])return CCACHE[key];const [cv,c]=mk(16,16);R(c,0,0,16,16,'rgba(150,210,245,.55)');R(c,0,0,16,1,'rgba(230,248,255,.7)');R(c,0,0,1,16,'rgba(230,248,255,.7)');
    R(c,3,4,4,1,'rgba(255,255,255,.7)');R(c,9,10,3,1,'rgba(255,255,255,.6)');R(c,6,12,1,1,'rgba(90,150,200,.6)');R(c,12,3,1,2,'rgba(90,150,200,.5)');return CCACHE[key]=cv}
  if(ch==='w'){const key='KYW';if(CCACHE[key])return CCACHE[key];const [cv,c]=mk(16,16);R(c,4,3,8,10,'#f4ecd8');R(c,4,3,8,1,'#fff8e8');R(c,11,3,1,10,'#c8bca0');for(let i=0;i<4;i++)R(c,5,5+i*2,i%2?5:6,1,'#5a4a6a');R(c,8,9,2,1,'#a05060');return CCACHE[key]=cv}
  if(ch==='y'){const key='KYY';if(CCACHE[key])return CCACHE[key];const [cv,c]=mk(16,16);for(let i=0;i<3;i++){R(c,2,7+i*2,12,2,i%2?'#6a4420':'#845630');R(c,2,7+i*2,12,1,i%2?'#8a6030':'#a87040')}R(c,7,6,2,8,'#c89048');return CCACHE[key]=cv}
  return _dc.apply(this,arguments)}}
/* ice: a step onto it keeps going until something stops you */
{const _os=onStep;onStep=function(){const r=_os.apply(this,arguments);
  if(mode==='map'&&!active&&M&&grid[P.y]&&grid[P.y][P.x]==='i'){const d=P.dir,[dx,dy]=DV[d],nx=P.x+dx,ny=P.y+dy;
    if(inB(nx,ny)&&walk(nx,ny)&&!entAt(nx,ny)){P.ox=P.x;P.oy=P.y;P.x=nx;P.y=ny;P.t=0;P.moving=true;P.spd=.3;if(frame%4===0)sfx('move')}}
  if(mode==='map'&&!active&&M&&grid[P.y]&&grid[P.y][P.x]==='w')kyPage(P.x,P.y);
  if(mode==='map'&&!active&&M&&grid[P.y]&&grid[P.y][P.x]==='y'){setTileFlag(P.x,P.y);S.flags.kp_wood=(S.flags.kp_wood||0)+1;sfx('pick');persist();
    say([L('','Mamüll','Un atado de leña seca. Llevas '+S.flags.kp_wood+' de 3.','A bundle of dry firewood. You have '+S.flags.kp_wood+' of 3.')])}
  return r}}
/* pages and firewood already picked up are gone */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++){const c=grid[yy][xx];if((c==='w'||c==='y')&&S.flags['t:'+id+':'+xx+','+yy])grid[yy][xx]=M.floor}return r}}

/* ---------- the torn pages of the kuku's chillka: each one has a word with the wrong ending; put it right ---------- */
const KY_PAGES={
  'kp_fd1:14,8':{q:['«Küpa-chi, pichi che!» le dice la kuku a un niño: «¡Ven, niño!». Pero -chi es «déjame». La terminación correcta era:','"Küpa-chi, pichi che!" the kuku says to a child: "Come, child!". But -chi is "let me". The right ending was:'],m:'küpa___',o:['nge','chi','mu'],a:'nge'},
  'kp_fd2:5,8':{q:['«Umawtu-nge, pu pichikeche» les dice a tres niños: «¡Duerman!». A tres o más se les dice:','"Umawtu-nge, pu pichikeche" she tells three children: "Sleep!". To three or more you say:'],m:'umawtu___',o:['nge','mün','yu'],a:'mün'},
  'kp_fd3:2,8':{q:['«Amu-mu, epu kona» les dice a dos jóvenes: «¡Vayan, ustedes dos!». ¿Está bien?','"Amu-mu, epu kona" she tells two young men: "Go, you two!". Is it right?'],m:'amu___',o:['mu','mün','nge'],a:'mu'},
  'kp_fd4:14,8':{q:['«Ülkantu-mu» quería decirle a su amiga: «¡cantemos, tú y yo!». Pero -mu habla de otros dos. Debía decir:','"Ülkantu-mu" she wanted to tell her friend: "let\'s sing, you and I!". But -mu speaks of two others. She should have said:'],m:'ülkantu___',o:['yu','mu','iñ']  ,a:'yu'},
  'kp_fd5:15,8':{q:['«Küpa-iñ» le dice a su cheche, los dos solos: «vengamos». Si son dos, no es -aiñ. Es:','"Küpa-iñ" she tells her cheche, just the two of them: "let\'s come". If there are two, it is not -aiñ. It is:'],m:'küpa___',o:['iñ','yu','chi'],a:'yu'}};
function kyPage(x,y){const pg=KY_PAGES[CUR+':'+x+','+y];if(!pg)return;const en=S.gloss==='en';
  say([N('Una hoja arrancada de una chillka, pisoteada. Es la letra de tu kuku. Una palabra tiene la terminación cambiada.','A page torn from a chillka, trampled. It is your kuku\'s handwriting. One word has its ending swapped.'),N(pg.q[0],pg.q[1])],()=>
    choose({m:pg.m,es:'La terminación que iba aquí:',en:'The ending that belongs here:'},kyShuf(pg.o).map(o=>({m:'-'+o,v:o})),v=>{
      if(v===null)return;
      if(v!==pg.a){sfx('bad');return say([N('La hoja se arruga sola, como si no quisiera esa palabra. Prueba otra vez.','The page crumples by itself, as if it did not want that word. Try again.')],()=>kyPage(x,y))}
      setTileFlag(x,y);S.flags.kp_pages=(S.flags.kp_pages||0)+1;S.gold+=10;persist();sfx('ok');
      say([L('',pg.m.replace('___',v),'La palabra se queda quieta en la hoja. La guardas. Llevas '+S.flags.kp_pages+' de 5 hojas.','The word settles on the page. You keep it. You have '+S.flags.kp_pages+' of 5 pages.')])},true))}

/* ---------- the present-day lof: what the kuku asks before she sends you west ---------- */
function kpKukuTalk(){const n=nm(),F=S.flags;
  if(F.kp_sent)return say([L('Kuku','Amunge Ngoyman mapu mew.','Ve a Ngoyman mapu.','Go to Ngoyman mapu.'),N('Tu kuku apunta al oeste, más allá del camino del mar.','Your kuku points west, beyond the sea road.')]);
  if(!F.kp_task){F.kp_task=1;persist();
    return say([L('Kuku','Mari mari, '+n+'.','Hola, '+n+'.','Hello, '+n+'.'),
      N('Tu kuku está junto al kütral. Tararea una canción vieja, pero a mitad del verso se detiene: se le fue la palabra.','Your kuku sits by the kütral. She hums an old song, but halfway through the verse she stops: the word has slipped away.'),
      N('«Desde hace días se me van las palabras», te dice. «Y no solo a mí. Hoy la papay no supo prender el fuego, los niños no saben llamarse, y el perro de la tejedora se fue.»','"For days now the words have been slipping away from me," she tells you. "And not only from me. Today the papay could not light her fire, the children cannot call each other, and the weaver\'s dog has gone."'),
      L('Kuku','Kelluaen, '+n+'. Kellufinge pu che.','Me ayudarás, '+n+'. Ayuda a la gente.','You will help me, '+n+'. Help the people.'),
      N('Tres encargos en el lof: el fuego de la papay (leña), los niños que juegan (uno se escondió) y el perro de la tejedora (anda por el camino del mar). Después vuelve con ella.','Three errands in the lof: the papay\'s fire (firewood), the children playing (one is hiding) and the weaver\'s dog (it is off along the sea road). Then come back to her.')])}
  const left=[];if(!F.kp_q_fire)left.push(['el fuego de la papay','the papay\'s fire']);if(!F.kp_q_kids)left.push(['el niño escondido','the hidden child']);if(!F.kp_q_dog)left.push(['el perro de la tejedora','the weaver\'s dog']);
  if(left.length)return say([L('Kuku','Petu...','Todavía...','Not yet...'),N('Te falta: '+left.map(x=>x[0]).join(', ')+'.','Still to do: '+left.map(x=>x[1]).join(', ')+'.')]);
  F.kp_sent=1;persist();sfx('lvl');
  say([L('Kuku','Chaltu may, '+n+'.','Gracias, '+n+'.','Thank you, '+n+'.'),
    N('«Fíjate», te dice. «Las palabras que se pierden no se pierden al azar: se van hacia el oeste. Anoche la niebla volvió a juntarse allá donde estaba Ngoyman mapu.»','"Look," she says. "The words that get lost are not lost at random: they drift west. Last night the fog gathered again over there, where Ngoyman mapu was."'),
    N('Saca de su makuñ una chillka vieja, de tapas de cuero. Dentro, las hojas están en blanco: también se borraron. Te la da.','From her makuñ she takes an old chillka with leather covers. Inside, the pages are blank: they were erased too. She gives it to you.'),
    L('Kuku','Amunge Ngoyman mapu mew. Kintunge chem rupay.','Ve a Ngoyman mapu. Busca qué pasó.','Go to Ngoyman mapu. Find out what happened.'),
    N('Ngoyman mapu está al oeste, pasando el camino del mar. Si encuentras hojas de su chillka, recógelas.','Ngoyman mapu lies to the west, past the sea road. If you find pages of her chillka, pick them up.')])}
function kpCookTalk(){const F=S.flags;
  if(F.kp_q_fire)return say([N('La papay sopla las brasas, contenta. El mültrün ya hierve.','The papay blows on the embers, happy. The mültrün is boiling.')]);
  if(!F.kp_task)return say([L('Papay','Wütreley...','Hace frío...','It is cold...'),N('La papay está sentada junto a una olla fría.','The papay sits beside a cold pot.')]);
  if((F.kp_wood||0)<3){F.kp_q_fire_ask=1;persist();return say([L('Papay','Chumngechi pikey...? Kütral... kütral...','¿Cómo se decía...? Fuego... fuego...','How did one say it...? Fire... fire...'),
    N('«Se me apagó el fuego y no me sale la palabra para pedirlo», dice. «Tráeme tres atados de leña, mamüll, y de paso me acuerdo.» Hay leña junto a las rukas y en el camino del mar.','"My fire went out and the word to ask for it will not come," she says. "Bring me three bundles of firewood, mamüll, and maybe it will come back." There is firewood by the rukas and along the sea road.'),
    N('Llevas '+(F.kp_wood||0)+' de 3.','You have '+(F.kp_wood||0)+' of 3.')])}
  const opts=kyShuf(['kütraltunge','kütraltumu','kütraltumün']).map(o=>({m:o,v:o}));
  say([N('Le das los tres atados. Los acomoda y te mira: «Ya me acordé: kütraltun es prender el fuego. Pero ¿cómo te pido a ti que lo prendas? Eres uno solo.»','You hand her the three bundles. She arranges them and looks at you: "Now I remember: kütraltun is to light the fire. But how do I ask you to light it? You are just one."')],()=>
    choose({m:'kütraltu___',es:'¡Prende el fuego! (a uno):',en:'Light the fire! (to one):'},opts,v=>{
      if(v!=='kütraltunge'){sfx('bad');return say([N(v==='kütraltumu'?'-mu habla a dos. Tú eres uno solo.':'-mün habla a tres o más. Tú eres uno solo.',v==='kütraltumu'?'-mu speaks to two. You are just one.':'-mün speaks to three or more. You are just one.')],kpCookTalk)}
      F.kp_q_fire=1;S.items.kofke=(S.items.kofke||0)+2;persist();sfx('lvl');
      say([L('Papay','Kütraltunge!','¡Prende el fuego!','Light the fire!'),N('También se puede pedir con -a-: kütraltuaymi, «vas a prender el fuego». Enciendes la leña y la papay sopla las brasas.','You can also ask with -a-: kütraltuaymi, "you will light the fire". You light the wood and the papay blows on the embers.'),
        L('Papay','Kütraltupe!','¡Que se prenda el fuego!','Let the fire catch!'),N('La llama prende. «¡Eso era!», se ríe. Te da dos kofke calientes.','The flame catches. "That was it!" she laughs. She gives you two warm kofke.')])},true))}
function kpKidsTalk(){const F=S.flags;
  if(F.kp_q_kids)return say([L('Pichikeche','Awkantuaiñ!','¡Juguemos todos!','Let\'s all play!'),N('Los niños corren alrededor de las rukas.','The children run around the rukas.')]);
  if(!F.kp_task)return say([L('Pichi che','Mari mari!','¡Hola!','Hello!')]);
  F.kp_kids_ask=1;persist();
  say([L('Pichi che','Ñamkülelu... chew müley?','El que se escondió... ¿dónde está?','The one who hid... where is he?'),
    N('Juegan a esconderse, pero uno se escondió tan bien que no saben cómo llamarlo para que salga. «Ya ni nos acordamos de la palabra.» Búscalo detrás de las rukas.','They are playing hide-and-seek, but one hid so well they do not know how to call him out. "We cannot even remember the word." Look for him behind the rukas.')])}
function kpHiddenTalk(){const F=S.flags;
  const opts=kyShuf(['tripange','tripamu','tripamün']).map(o=>({m:o,v:o}));
  say([N('Detrás de la ruka, acurrucado, un niño te mira y se tapa la boca para no reírse. ¿Cómo le dices que salga?','Behind the ruka, curled up, a child looks at you and covers his mouth so as not to laugh. How do you tell him to come out?')],()=>
    choose({m:'tripa___',es:'¡Sal! (a uno):',en:'Come out! (to one):'},opts,v=>{
      if(v!=='tripange'){sfx('bad');return say([N('El niño mira a los lados: no le hablas a él solo. Prueba otra vez.','The child looks around: you are not talking to just him. Try again.')],kpHiddenTalk)}
      F.kp_q_kids=1;S.gold+=20;persist();sfx('lvl');
      say([L(nm(),'Tripange!','¡Sal!','Come out!'),N('Sale corriendo y gritándoles a los demás: «¡Tripange! ¡Así se decía!». Te dejan epu mari (20) ngülliw que encontraron jugando.','He runs out shouting to the others: "Tripange! That is how you say it!". They leave you epu mari (20) ngülliw they found while playing.')],
        ()=>{const e=ents.find(x=>x.id==='kp_hidden');if(e){e.fixed=0;e.path=[[e.x,e.y],[16,12]];}})},true))}
function kpWeaverTalk(){const F=S.flags;
  if(F.kp_q_dog)return say([L('Ngürekafe','Chaltu may!','¡Gracias!','Thank you!'),N('El perro duerme a sus pies otra vez.','The dog is asleep at her feet again.')]);
  if(!F.kp_task)return say([L('Ngürekafe','Mari mari!','¡Hola!','Hello!'),N('«Tu kuku te anda buscando», te dice sin dejar de tejer.','"Your kuku is looking for you," she says without stopping her weaving.')]);
  F.kp_dog_ask=1;persist();
  say([L('Ngürekafe','Tañi trewa... amutuy.','Mi perro... se fue.','My dog... has gone.'),N('«Se me fue por el camino del mar y no supe llamarlo. Se me trabó la palabra en la boca.» Búscalo al oeste, en la playa.','"It ran off along the sea road and I could not call it. The word stuck in my mouth." Look for it to the west, on the beach.')])}
function kpDogTalk(){const F=S.flags;
  const opts=kyShuf(['küpange','küpamu','küpamün']).map(o=>({m:o,v:o}));
  say([N('Un perro flaco olisquea las algas. Te mira con las orejas paradas. ¿Cómo lo llamas?','A skinny dog sniffs at the seaweed. It looks at you with its ears up. How do you call it?')],()=>
    choose({m:'küpa___',es:'¡Ven! (a uno):',en:'Come! (to one):'},opts,v=>{
      if(v!=='küpange'){sfx('bad');return say([N('El perro ladea la cabeza. No le hablas a él solo. Prueba otra vez.','The dog tilts its head. You are not talking to just it. Try again.')],kpDogTalk)}
      F.kp_q_dog=1;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('lvl');
      say([L(nm(),'Küpange!','¡Ven!','Come!'),N('El perro llega moviendo la cola y echa a correr hacia el lof. En el collar trae atado un lawen: la tejedora lo había mandado a buscar.','The dog comes wagging its tail and races off toward the lof. Tied to its collar is a lawen: the weaver had sent it to fetch one.')],
        ()=>{const e=ents.find(x=>x.id==='kp_dog');if(e)ents.splice(ents.indexOf(e),1)})},true))}
function kpLonkoTalk(){say([L('Lonko','Mari mari, '+nm()+'.','Hola, '+nm()+'.','Hello, '+nm()+'.'),N(S.flags.kp_sent?'«Ngoyman mapu otra vez», dice el lonko, y mira al oeste. «Ten cuidado. Lo que vuelve nunca vuelve igual.»':'El lonko está más viejo que cuando lo dejaste. Ya no sale a caminar: se sienta al sol y mira el mar.',S.flags.kp_sent?'"Ngoyman mapu again," says the lonko, looking west. "Be careful. What comes back never comes back the same."':'The lonko is older than when you left him. He no longer goes walking: he sits in the sun and looks at the sea.')])}
function kpElderTalk(){say([L('Chachay','Kuyfi...','Antes...','In the old days...'),N('«Cuando yo era niño», dice el viejo, «los mayores sabían decir cada cosa. Ahora ni ellos.» Se queda mirando el fuego.','"When I was a boy," the old man says, "the elders knew the word for everything. Now not even they do." He stares into the fire.')])}
function kpFisherTalk(){say([L('Challwafe','Lafken mew müley ngoyman.','En el mar hay olvido.','There is forgetting on the sea.'),N('«Anoche la niebla llegó hasta las redes», dice el pescador. «Y venía con voces.»','"Last night the fog came as far as the nets," says the fisherman. "And it came with voices."')])}
/* the ruined hall: the pages come together */
function kpPagesDone(){if(S.flags.kp_pages>=5&&!S.flags.kp_pg_done){S.flags.kp_pg_done=1;persist();
  return gainPiwke([N('En la sala en ruinas abres la chillka de tu kuku y pones las cinco hojas en su lugar. Por un momento, las palabras se quedan quietas: küpange, umawtumün, amumu, ülkantuyu, küpayu.','In the ruined hall you open your kuku\'s chillka and set the five pages in place. For a moment the words hold still: küpange, umawtumün, amumu, ülkantuyu, küpayu.'),
    N('Desde algún lugar llega, entera, la canción de tu kuku.','From somewhere comes your kuku\'s song, whole.')])}
  return false}

/* ---------- the lof of the past: people and side quests ---------- */
function kyStoryTalk(){const F=S.flags,en=S.gloss==='en';
  if(F.ky_q_epew)return say([L('Epewtufe','Feymu...','Así fue...','So it was...'),N('El viejo sigue contando historias junto al fuego, para quien quiera oír.','The old man goes on telling stories by the fire, for whoever wants to listen.')]);
  if(!F.kimke)return say([L('Epewtufe','Küpange, anünge.','Ven, siéntate.','Come, sit down.'),N('Un viejo de ojos vivos cuenta epew junto al fuego. «Cuando sepas decir lo que las cosas hacen siempre, vuelve: te cuento uno.»','An old man with bright eyes tells epew by the fire. "When you can say what things always do, come back: I will tell you one."')]);
  const Q=[{q:['Pukem mew ___. (En invierno suele nevar.)','In winter ___. (It usually snows.)'],o:['pirekey','pirey','pirekeymi'],a:'pirekey'},
    {q:['Ifünche pun mew ___. (Suele salir de noche.)','The Ifünche ___ at night. (It usually comes out.)'],o:['tripakey','tripaken','tripakeymi'],a:'tripakey'},
    {q:['Eymi, weche, ___! (¡Tú sueles tener miedo!)','You, young one, ___! (You usually get scared!)'],o:['llükakey','llükakeymi','llükaken'],a:'llükakeymi'}];
  let i=0;const ask=()=>{if(i>=Q.length){F.ky_q_epew=1;persist();sfx('lvl');return gainPiwke([L('Epewtufe','Kümey! Kimnieymi.','¡Bien! Ya sabes.','Good! You know it.'),N('«El que sabe lo que el wekufü hace siempre, le gana antes de pelear», dice, y te pone algo rojo en la mano.','"Whoever knows what the wekufü always does has beaten it before the fight," he says, and puts something red in your hand.')])}
    const q=Q[i];choose({m:'-ke-',es:q.q[0],en:q.q[1]},kyShuf(q.o).map(o=>({m:o,v:o})),v=>{if(v===null)return;if(v!==q.a){sfx('bad');return say([N('El viejo niega con la cabeza, paciente. Otra vez.','The old man shakes his head, patiently. Again.')],ask)}i++;sfx('ok');ask()},true)};
  say([L('Epewtufe','Kiñe epew: Ifünche ñi epew.','Un epew: el epew del Ifünche.','An epew: the epew of the Ifünche.'),
    N('«Dicen que un kalku le cosió la boca a un niño robado y lo torció entero, y que desde entonces el Ifünche cuida la cueva del brujo y envidia a todo el que habla. De noche sale, y a los que duermen les roba el aliento y las palabras.»','"They say a kalku sewed a stolen child\'s mouth shut and twisted his whole body, and that ever since the Ifünche guards the sorcerer\'s cave and envies everyone who can speak. At night it comes out, and from those who sleep it steals their breath and their words."'),
    N('«A ver si escuchaste. Dime lo que cada uno suele hacer.»','"Let us see if you listened. Tell me what each one usually does."')],ask)}
function kyHerbTalk(){const F=S.flags,n=nm();
  if(F.ky_q_foye)return say([L('Lawentuchefe','Kümelkaley ti pichi che.','El niño ya está bien.','The child is well now.'),N('La lawentuchefe muele hierbas secas. Si tienes maldición, te la quita con una infusión de foye.','The herbalist grinds dry herbs. If you carry a curse, she lifts it with a foye infusion.'),Object.assign(N('',''),{fx:()=>{if(S.curse){S.curse=0;sfx('heal')}}})]);
  if(!F.liwen)return say([L('Lawentuchefe','Mari mari.','Hola.','Hello.'),N('Una mujer con un atado de hierbas entra y sale de su ruka, apurada.','A woman with a bundle of herbs hurries in and out of her ruka.')]);
  if(!F.ky_foye_have){F.ky_q_foye_ask=1;persist();return say([L('Lawentuchefe','Kutrani ti pichi che. Fiura ñi neyen!','El niño está enfermo. ¡El aliento de la Fiura!','The child is sick. The Fiura\'s breath!'),
    N('«Un niño volvió del monte con fiebre y la cara hinchada: lo sopló la Fiura. Necesito hojas de foye, canelo, y en este frío solo crece en el humedal, junto al agua. Tráeme una rama.»','"A child came back from the forest with fever and a swollen face: the Fiura breathed on him. I need foye leaves, canelo, and in this cold it only grows in the wetland, by the water. Bring me a branch."'),
    N('La foye está en el humedal helado, al este del lof.','The foye is in the frozen wetland, east of the lof.')])}
  F.ky_q_foye=1;F.ky_foye_have=0;S.items.lawen=(S.items.lawen||0)+2;S.items.murke=(S.items.murke||0)+2;persist();sfx('lvl');
  say([L('Lawentuchefe','Foye! Chaltu may, '+n+'.','¡Foye! Gracias, '+n+'.','Foye! Thank you, '+n+'.'),
    N('Hierve las hojas y el niño respira mejor esa misma noche. Te da dos lawen y dos mürke. «Y a esa Fiura», dice, «alguien tendría que echarla del monte.»','She boils the leaves and the child breathes easier that same night. She gives you two lawen and two mürke. "And that Fiura," she says, "someone should drive her out of the forest."')])}
function kyShepherdTalk(){const F=S.flags;
  if(F.ky_q_sheep)return say([L('Kamañ','Kom ti ufisa müleyngün.','Están todas las ovejas.','All the sheep are here.'),N('El pastor cuenta las ovejas con los dedos, tranquilo.','The shepherd counts the sheep on his fingers, at ease.')]);
  if(!F.liwen)return say([L('Kamañ','Wütreley!','¡Hace frío!','It is cold!')]);
  const n=F.ky_sheep||0;F.ky_sheep_ask=1;persist();
  if(n>=3){F.ky_q_sheep=1;S.gear.makun=1;persist();sfx('lvl');return say([L('Kamañ','Chaltu may! Küla ufisa!','¡Gracias! ¡Las tres ovejas!','Thank you! All three sheep!'),
    N('Las tres ovejas vuelven solas al corral detrás de ti. El pastor habla con la tejedora, y esa noche te entregan un makuñ grueso, tejido con su lana (defensa +2).','The three sheep follow you back into the pen. The shepherd speaks with the weaver, and that night they give you a thick makuñ woven from their wool (defense +2).')])}
  say([L('Kamañ','Ñamüy küla ufisa. Kintuayu?','Se perdieron tres ovejas. ¿Las buscamos, tú y yo?','Three sheep are lost. Shall we look for them, you and I?'),
    N('«Se asustaron con la escarcha y se desparramaron: una se metió al monte nevado, otra bajó al humedal helado y otra subió a la loma. Si las encuentras, háblales: ellas entienden.» Llevas '+n+' de 3.','"The frost scared them and they scattered: one went into the snowy forest, one down to the frozen wetland and one up the hill. If you find them, speak to them: they understand." You have '+n+' of 3.')])}
function kySheepTalk(e){const F=S.flags;if(!F.ky_sheep_ask)return say([L('Ufisa','Mee...','Bee...','Baa...')]);
  const opts=kyShuf(['wüñotrekayayu','wüñotrekange','wüñotrekamu']).map(o=>({m:o,v:o}));
  say([N('Una oveja tiembla entre los árboles. Liwen te mira: «Dile que volvamos, los dos: tú y ella.»','A sheep shivers among the trees. Liwen looks at you: "Tell it that we go back, the two of you: you and it."')],()=>
    choose({m:'wüñotreka___',es:'Volvamos, tú y yo:',en:'Let\'s go back, you and I:'},opts,v=>{
      if(v!=='wüñotrekayayu'){sfx('bad');return say([N(v==='wüñotrekange'?'Eso es una orden: la oveja se asusta más.':'-mu les habla a otros dos. La oveja no entiende.',v==='wüñotrekange'?'That is an order: the sheep is more frightened.':'-mu speaks to two others. The sheep does not understand.')])}
      F.ky_sheep=(F.ky_sheep||0)+1;persist();sfx('ok');ents.splice(ents.indexOf(e),1);
      say([L(nm(),'Wüñotrekayayu!','¡Volvamos, tú y yo!','Let\'s go back, you and I!'),N('La oveja se te pega a las piernas y echa a andar hacia el lof. Llevas '+F.ky_sheep+' de 3.','The sheep presses against your legs and sets off toward the lof. You have '+F.ky_sheep+' of 3.')])},true))}
{const _at=animalTalk;animalTalk=function(e){if(e&&e.talk)return e.talk(e);return _at.apply(this,arguments)}}
function kyTraderTalk(){if(!S.flags.liwen)return say([L('Trafkintufe','Mari mari.','Hola.','Hello.'),N('Un hombre con un fardo de cosas para cambiar espera junto al camino.','A man with a bundle of things to trade waits by the road.')]);shop('pukem')}
function kyPalinTalk(){if(S.flags.liwen)return palinTalk();say([L('Palife','Palituaiñ?','¿Jugamos palín?','Shall we play palin?'),N('El palife te mira de arriba abajo. «Cuando seas del lof», dice.','The palife looks you up and down. "When you are one of the lof," he says.')])}
function kyGrandmaTalk(){say([L('Papay','Füwkülen.','Estoy hilando.','I am spinning.'),N('Una anciana hace girar el külliw y canta bajito. Es la misma canción de Liwen.','An old woman turns the külliw and sings softly. It is the same song as Liwen\'s.')])}
function kyMotherTalk(){say([L('Ñuke','Umawtunge, pichi che.','Duerme, niño.','Sleep, child.'),N('Una madre mece a su guagua en el kupülwe y le canta para que duerma.','A mother rocks her baby in the kupülwe and sings it to sleep.')])}
function kyDogTalk(){say([L('Trewa','Wau!','¡Guau!','Woof!'),N('El perro del lof te huele las manos, desconfiado, y después mueve la cola.','The lof\'s dog sniffs your hands, wary, and then wags its tail.')])}
/* the foye in the wetland */
function kyFoyeChest(){if(S.flags.ky_foye_have||S.flags.ky_q_foye)return say([N('El canelo sigue verde entre la escarcha.','The canelo stays green among the frost.')]);
  if(!S.flags.ky_q_foye_ask)return say([N('Un árbol de hojas verdes y brillantes crece junto al agua helada: un foye, canelo.','A tree with bright green leaves grows by the frozen water: a foye, canelo.')]);
  S.flags.ky_foye_have=1;persist();sfx('pick');say([L('','Foye','Cortas una rama de foye para la lawentuchefe.','You cut a branch of foye for the herbalist.')])}
/* the Fiura of the snow forest: she only shows herself once the herbalist has told you about her */
const KY_FIURA_PRE=[N('Entre los árboles hay una mujer pequeña y chueca, de pelo enredado hasta el suelo, que se peina con un peine de cristal. Se da vuelta y sonríe con dientes verdes: ¡la Fiura!','Among the trees is a small, crooked woman with tangled hair down to the ground, combing it with a crystal comb. She turns and smiles with green teeth: the Fiura!'),
  L('Liwen','Neyentukilnge! Trawüayu!','¡No respires su aliento! ¡Juntémonos!','Do not breathe her breath! Let\'s stand together!')];
function kyFiuraWon(){S.flags.ky_fiura=1;S.gold+=40;persist();sfx('lvl');
  say([N('La Fiura chilla, se tapa la boca con las dos manos y se pierde monte adentro, hacia el sur, lejos del lof.','The Fiura shrieks, covers her mouth with both hands and vanishes into the forest, southward, far from the lof.'),
    N('Deja caer su peine de cristal. Al tocarlo se deshace en meli mari (40) ngülliw.','She drops her crystal comb. When you touch it, it falls apart into meli mari (40) ngülliw.')])}
/* the lake: the second chest holds the kullkull */
{const _oc=openChest;openChest=function(x,y,what){
  if(what==='kullkull'){setTileFlag(x,y);S.gear.kullkull=1;persist();sfx('lvl');return say([L('','Kullkull','En el cofre, envuelto en lana, hay un kullkull: un cuerno de vaca para llamar. Su sonido levanta a Liwen cuando ha caído (1 vez por pelea), desde «Chemkün».','In the chest, wrapped in wool, is a kullkull: a cow horn for calling. Its sound raises Liwen when she has fallen (once per fight), from «Chemkün».')])}
  if(what==='murke2'){setTileFlag(x,y);S.items.murke=(S.items.murke||0)+2;S.gold+=25;persist();sfx('pick');return say([L('','Mürke','Dos bolsitas de mürke y epu mari kechu (25) ngülliw.','Two little bags of mürke and epu mari kechu (25) ngülliw.')])}
  if(what==='foye')return kyFoyeChest();
  return _oc.apply(this,arguments)}}

/* losing a fight in Kuyfi's places: Liwen (or, in the present, the kuku) carries you back to the fire */
/* (Dec 18: the defeat screen in src/kuygameover.js now says who carries you back: Liwen in Pukem, your kuku elsewhere) */

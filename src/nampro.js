/* ============================================================
   ÑAMPULKAFE (Kewün Newen III) · the frame of the game and the prologue (Dec 22)
   Brandon's structure (Dec 20): five oaths, each split in two halves that lie in different places and times (possibly in
   different mapus); gather all ten, find the kimün chillka and write the oaths down so they are kept for good, then read them
   one by one in a final battle of several stages.
   How the halves fit Kuyfi's ending (trilogy bible §7.4, Claude's proposal, flagged): Kallfüray named one place per oath
   because her voice sent each oath out whole; once her voice was freed, Ngoymatulfe tore every oath in two and sent the second
   halves where she cannot hear. Each oath is a sentence of two clauses, on the pattern of Kallfüray's own:
     «Ülkantulayay tañi pu püñeñ.» (first half: over the children)  ·  «Ülkantulayay, ka ñi pu püñeñ ñi pu püñeñ.» (second half)
   A half is taken only when the people of that house, in that time, answer it (Kuyfi's "answered there"), so what the hero
   carries is the half with its answer in -pe.
   Kallfütrewa (Brandon's dog, Dec 21) is the wanderer's helper: a spirit dog who walks between the times with the hero and
   smells where a half of an oath lies.
   Every new Mapudungun line here is listed in docs/review.md for Brandon's check.
   ============================================================ */
const NM_OATHS=[
  {k:'ulk',o:'Ülkantulayay',a:'Ülkantupe',v:'ülkantu',es:'no cantarán',en:'they will not sing',place:['Kiñe lof, pire mew','un lof, en la nieve','a lof, in the snow']},
  {k:'nut',o:'Nütramkalayay',a:'Nütramkape',v:'nütramka',es:'no conversarán',en:'they will not talk together',place:['Kiñe kachilla lelfün mew','un trigal','a wheat field']},
  {k:'kim',o:'Kimlayay',a:'Kimpe',v:'kim',es:'no sabrán',en:'they will not know',place:['Kiñe chillkatuwe ruka mew','una escuela','a school']},
  {k:'win',o:'Wiñolayay',a:'Wiñope',v:'wiño',es:'no volverán',en:'they will not come back',place:['Waria mew','la ciudad','the city']},
  {k:'tuk',o:'Tukulpalayay',a:'Tukulpape',v:'tukulpa',es:'no recordarán',en:'they will not remember',place:['Kiñe ñüküf ruka mew','una casa callada','a quiet house']}];
const nmHalfLine=(O,h)=>h===1?O.o+' tañi pu püñeñ.':O.o+', ka ñi pu püñeñ ñi pu püñeñ.';
const nmHalfAns=(O,h)=>h===1?O.a+' tañi pu püñeñ.':O.a+', ka ñi pu püñeñ ñi pu püñeñ.';
const nmHas=(k,h)=>!!(S&&S.flags&&S.flags['nm_h_'+k+'_'+h]);
const nmHalves=()=>NM_OATHS.reduce((n,O)=>n+(nmHas(O.k,1)?1:0)+(nmHas(O.k,2)?1:0),0);
const nmOn=()=>!!(S&&S.flags&&S.flags.nm_game);
/* the kuku, singing from the hollow crown in future Santiago: her voice arrives as a song, from far */
const KUKU=(m,es,en)=>L('Kuku',m,es,en);
const DOGN=(es,en)=>N(es,en);

/* ---------- a new game starts in the road of the years ---------- */
{const _ns=newState;newState=function(){const s=_ns.apply(this,arguments);
  s.map='nm_rupu';s.x=4;s.y=7;s.save={map:'nm_rupu',x:4,y:7};s.flags.nm_game=1;s.flags.intro=1;s.flags.ky_open=1;   /* ky_open: Kuyfi's battle system (menus, Wewpin, the boss question) */
  /* the hero has lived Kewün and Kuyfi: the orders players already know come with them */
  s.roots=['amutu','küpa','nagtu','tripa','umawtu','wüñotreka','lef','trana','trafo','kutrantu'].filter(r=>ROOTS[r]);   /* nagtu-: flyers only show up once it is known */s.lvl=2;s.baseMax=28;s.hp=28;s.baseAtk=6;
  return s}}
REGLV.nmhub=2;REGLV.nm1=3;
SONGSET.nmhub=SONGSET.pukem;SONGSET.nm1=SONGSET.pukem;

/* ---------- the opening: the spiral of Kuyfi's ending, torn ---------- */
startCut=function(){nmOpening()};
function nmOpening(){$('title').style.display='none';mode='map';loadMap('nm_rupu',4,7,true);P.dir='right';S.save={map:'nm_rupu',x:4,y:7};persist();
  const lines1=[N('Kallfüray abrió una puerta para una sola persona, y tú la cruzaste. Tu kuku se quedó en la corona hueca, en un Santiago de otro tiempo, cantando.','Kallfüray opened a door for one person, and you went through it. Your kuku stayed in the hollow crown, in a Santiago of another time, singing.'),
    KUKU('Ülkantuan. Allkütuaen.','Voy a cantar. Me vas a escuchar.','I will sing. You will listen to me.'),
    N('Caes por el túnel de los años, hacia un lof en la nieve.','You fall down the tunnel of the years, toward a lof in the snow.')];
  const lines2=[N('A mitad de la caída algo delgado y frío cruza el túnel, como un hilo de humo que corta una tela. La espiral se rompe.','Halfway down, something thin and cold crosses the tunnel, like a thread of smoke cutting through cloth. The spiral breaks.'),
    N('Por la rotura ves los cinco juramentos que nombró Kallfüray, cada uno en su ventana de luz... y ves cómo una mano de niebla los parte en dos, uno por uno, y avienta las mitades lejos, a otros años.','Through the tear you see the five oaths Kallfüray named, each in its window of light... and you see a hand of fog split them in two, one by one, and fling the halves far off, into other years.'),
    N('Después, nada. Caes de lado, fuera del túnel.','Then nothing. You fall sideways, out of the tunnel.')];
  say(lines1,()=>{const go=()=>{say(lines2,()=>{mode='map';nmWake()})};
    if(typeof kfOverlay==='function')kfOverlay('spiral',go);else go()})}
function nmWake(){setTimeout(()=>say([N('Despiertas sobre una tierra gris que no es de ningún año. El aire zumba bajito. Más allá, en fila, flotan cinco anillos de luz.','You wake on a grey ground that belongs to no year. The air hums softly. Further on, in a row, five rings of light are floating.'),
  KUKU('Allküfiñ...','Los oigo...','I hear them...'),
  N('Es la voz de tu kuku, muy lejos, cantando. «Estás en el camino de los años. Los juramentos ya no están enteros: los partieron en dos. Las primeras mitades las sigo oyendo donde dijo Kallfüray. Las otras... todavía no.»','It is your kuku\'s voice, far away, singing. "You are on the road of the years. The oaths are not whole any more: they were split in two. I can still hear the first halves where Kallfüray said. The others... not yet."'),
  N('Algo se mueve junto a las piedras: una luz azul, baja, que respira.','Something moves by the stones: a blue light, low to the ground, breathing.')]),500)}

/* ---------- the road of the years (the hub) ---------- */
KYROWS.nm_rupu=[
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T....."..........................T',
  'T..#..........."......."......#..T',
  'T................................T',
  'T................................T',
  'T....=========================...T',
  'T....=...........................T',
  'T....=.............."............T',
  'T....=...........#...............T',
  'T..F.=...........................T',
  'T....=.....".............#.......T',
  'T....=...........................T',
  'T.#..=.........#..........."...#.T',
  'T...............................T.',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'];
KYROWS.nm_rupu[13]='T................................T';
const NM_RING=[[8,4],[13,4],[18,4],[23,4],[28,4]];   // the five windows, one per oath, above the path
kyMap('nm_rupu',{floor:'.',bg:'field',fog:1,pal:'ash',wxk:'deep',trees:'koyam',era:'stream',region:'nmhub',song:'deep',noFollow:1,
  name:'Tripantu rüpü',g:{es:'El camino de los años: no es de ningún tiempo',en:'The road of the years: it belongs to no time'},
  edges:{},doors:{},signs:{},chests:{},
  ents:[{id:'nm_dog0',kind:'npc',look:'kallfutrewa',x:16,y:9,dir:'left',fixed:1,flag:'nm_dog',talk:()=>nmDogMeet(),bub:['...']}]});
function nmDogMeet(){const F=S.flags;if(F.nm_dog)return;
  say([N('Un perro grande, oscuro como la noche, con una llama azul que le sale del lomo y de la cola. No quema: alumbra. Te huele las manos, despacio, y después te mira.','A big dog, dark as night, with a blue flame rising from his back and tail. It does not burn: it gives light. He smells your hands, slowly, and then looks at you.'),
    KUKU('Kallfütrewa...','Kallfütrewa...','Kallfütrewa...'),
    N('«Kallfütrewa», canta tu kuku desde lejos, como quien saluda a alguien conocido. «Camina entre los tiempos como tú caminas entre las rukas. Huele lo que el olvido esconde. Él va a encontrar las mitades.»','"Kallfütrewa," your kuku sings from far off, as one greets someone known. "He walks between the times as you walk between the rukas. He smells what the forgetting hides. He will find the halves."'),
    N('El perro da una vuelta alrededor de ti y se sienta a tu lado, mirando los anillos. Ya no se va a ir.','The dog circles you once and sits at your side, looking at the rings. He is not going to leave now.')],
    ()=>{F.nm_dog=1;const i=ents.findIndex(e=>e.id==='nm_dog0');if(i>=0)ents.splice(i,1);persist();sfx('lvl');
      say([L('','Kallfütrewa','Kallfütrewa camina contigo. Cuando haya una mitad de juramento cerca, la va a oler. Puedes hablarle (A) para que te muestre por dónde.','Kallfütrewa walks with you. When a half of an oath is near, he will smell it. You can talk to him (A) to have him show you the way.'),
        N('Kallfütrewa se para frente al primer anillo y gruñe bajito: de ahí sale olor a nieve y a humo de leña.','Kallfütrewa stands before the first ring and growls softly: it smells of snow and wood smoke.')])})}
/* the rings: walking into one asks whether to go through */
function nmRingState(i){const O=NM_OATHS[i];return {h1:nmHas(O.k,1),h2:nmHas(O.k,2),open:i===0&&S.flags.nm_dog}}
function nmRing(i){const O=NM_OATHS[i],st=nmRingState(i),F=S.flags;
  if(!F.nm_dog)return say([N('El anillo zumba, pero la luz no te deja pasar. Algo cerca de las piedras respira.','The ring hums, but its light will not let you through. Something near the stones is breathing.')]);
  if(i>0)return say([N('Ves adentro, borroso: '+O.place[1]+'. Tu kuku canta bajito, buscando, pero todavía no encuentra el camino a ese año.','You see inside, blurred: '+O.place[2]+'. Your kuku sings softly, searching, but she has not found the way to that year yet.'),
    L('',O.o,'«'+O.es+'». (Este capítulo todavía no está hecho.)','"'+O.en+'". (This chapter is not built yet.)')]);
  if(st.h1)return say([N('El primer anillo ya está tranquilo: su mitad la llevas tú. La otra mitad, «ka ñi pu püñeñ ñi pu püñeñ», está en otro año. Tu kuku todavía la busca.','The first ring is calm now: you carry its half. The other half, "ka ñi pu püñeñ ñi pu püñeñ", is in another year. Your kuku is still searching for it.')],()=>choose(N('¿Vuelves al lof de Pewenray?','Do you go back to Pewenray\'s lof?'),
      [{m:'Mülekayan faw',g:S.gloss==='en'?'I will stay here':'me quedo aquí',v:0},{m:'Amuayu',g:S.gloss==='en'?'let\'s go, the two of us':'vamos los dos',v:1}],v=>{
      if(!v)return;const go=()=>loadMap('n1_winkul',2,8);if(typeof kyTimeTravel==='function')kyTimeTravel(go);else go()},true));
  choose(L('',O.place[0],'Detrás del anillo: '+O.place[1]+'. ¿Cruzas?','Beyond the ring: '+O.place[2]+'. Do you go through?'),
    [{m:'Mülekayan faw',g:S.gloss==='en'?'I will stay here':'me quedo aquí',v:0},{m:'Amuayu',g:S.gloss==='en'?'let\'s go, the two of us (you and Kallfütrewa)':'vamos los dos (tú y Kallfütrewa)',v:1}],v=>{
      if(!v)return;F.nm_c1_in=1;persist();const go=()=>{loadMap('n1_winkul',2,8);if(!F.nm_c1_arr)setTimeout(nmC1Arrive,600)};
      if(typeof kyTimeTravel==='function')kyTimeTravel(go);else go()},true)}
{const _it=interact;interact=function(){if(mode==='map'&&!active&&CUR==='nm_rupu'){const [dx,dy]=DV[P.dir],tx=P.x+dx,ty=P.y+dy;
    for(let i=0;i<5;i++)if(tx===NM_RING[i][0]&&ty===NM_RING[i][1])return nmRing(i)}return _it.apply(this,arguments)}}
{const _tm=tryMove;tryMove=function(d){if(mode==='map'&&!active&&CUR==='nm_rupu'&&DV[d]){const [dx,dy]=DV[d],tx=P.x+dx,ty=P.y+dy;
    for(let i=0;i<5;i++)if(tx===NM_RING[i][0]&&ty===NM_RING[i][1]){P.dir=d;return nmRing(i)}}return _tm.apply(this,arguments)}}
function nmDrawRing(c,X,Y,i){const st=nmRingState(i),t=frame/18+i,pulse=.5+.5*Math.sin(t);
  const col=st.h1&&st.h2?'255,230,140':st.h1?'200,170,255':st.open?'255,214,120':'150,130,190';
  c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X,Y,2,X,Y,22);g.addColorStop(0,'rgba('+col+','+(.45+.2*pulse).toFixed(2)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(X-22,Y-22,44,44);c.restore();
  c.save();c.strokeStyle='rgba('+col+','+(st.open||st.h1?1:.6)+')';c.lineWidth=2;
  if(st.h1&&!st.h2){c.beginPath();c.ellipse(X,Y,7,11,0,Math.PI*.5,Math.PI*1.5);c.stroke();c.setLineDash([2,2]);c.strokeStyle='rgba(150,130,190,.5)';c.beginPath();c.ellipse(X,Y,7,11,0,-Math.PI*.5,Math.PI*.5);c.stroke()}
  else{c.beginPath();c.ellipse(X,Y,7,11,0,0,Math.PI*2);c.stroke()}
  c.restore();c.fillStyle='rgba('+col+','+(.12+.08*pulse).toFixed(2)+')';c.beginPath();c.ellipse(X,Y,5,8,0,0,Math.PI*2);c.fill()}
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){try{if(CUR==='nm_rupu')for(let i=0;i<5;i++)nmDrawRing(c,NM_RING[i][0]*T-cx+8,NM_RING[i][1]*T-cy+VY+6,i)}catch(e){}return _dm.apply(this,arguments)}}
/* the road of the years is not of any colour: a violet cast over the grey */
function nmTint(){const cv0=typeof cv!=='undefined'&&cv;if(!cv0)return;const on=mode==='map'&&CUR==='nm_rupu',f='sepia(.5) hue-rotate(215deg) saturate(1.6) brightness(.95)';
  if(on){if(cv0.style.filter!==f)cv0.style.filter=f}else if(cv0.style.filter===f)cv0.style.filter=''}
if(typeof wnTint==='function'){const _wt=wnTint;wnTint=function(){if(typeof CUR!=='undefined'&&CUR==='nm_rupu')return;return _wt.apply(this,arguments)}}
setInterval(()=>{try{nmTint()}catch(e){}},120);

/* ---------- Kallfütrewa: walks one step behind, like Liwen in Kuyfi ---------- */
const NMDOGI={L:[],D:[],U:[],R:[]};
if(typeof NMDOG!=='undefined')for(const d of 'LDUR')NMDOG[d].forEach((u,j)=>{const i=new Image();i.onload=()=>{
    const w=Math.round(i.width/2),h=Math.round(i.height/2),[c1,x1]=mk(w,h);x1.imageSmoothingEnabled=true;x1.drawImage(i,0,0,w,h);
    const [c2,x2]=mk(i.width,i.height);x2.imageSmoothingEnabled=false;x2.drawImage(i,0,0);c1._hd2=()=>c2;
    const [f1,y1]=mk(w,h);y1.translate(w,0);y1.scale(-1,1);y1.drawImage(c1,0,0);const [f2,y2]=mk(i.width,i.height);y2.translate(i.width,0);y2.scale(-1,1);y2.drawImage(c2,0,0);f1._hd2=()=>f2;
    NMDOGI[d][j]={n:c1,f:f1}};i.src=u});
if(typeof LOOKS!=='undefined'&&!LOOKS.kallfutrewa)LOOKS.kallfutrewa=Object.assign({},LOOKS.walker||{});
function nmDogFrame(dir,fr,mv){const d=dir==='down'?'D':dir==='up'?'U':'L',flip=dir==='right',row=NMDOGI[mv&&d==='L'?'R':d],k=mv?((fr|0)%4+4)%4:0,f=row[k]||row[0]||NMDOGI.L[0];
  return f?(flip?f.f:f.n):null}
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr,seated){if(look!=='kallfutrewa')return _dc.apply(this,arguments);
  const s=nmDogFrame(dir,fr,typeof DCMV!=='undefined'&&DCMV);if(!s)return;ell(c,x+8,y+15,9,2.4,'rgba(0,10,20,.3)');
  c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x+8,y+8,1,x+8,y+8,14);g.addColorStop(0,'rgba(90,170,255,.16)');g.addColorStop(1,'rgba(90,170,255,0)');c.fillStyle=g;c.fillRect(x-6,y-6,28,28);c.restore();
  c.drawImage(s,Math.round(x+8-s.width/2),y+16-s.height)}}
const NMF={id:'nm_fol',kind:'npc',look:'kallfutrewa',fol:1,fixed:1,x:0,y:0,fx:0,fy:0,ox:0,oy:0,dir:'down',mv:false,map:null};
NMF.talk=()=>nmDogTalk();
function nmFolOn(){return !!(!window.NM_HIDEDOG&&nmOn()&&S.flags.nm_dog&&M&&mode==='map'&&!M.noDog&&!ents.some(e=>e!==NMF&&e.look==='kallfutrewa'))}
function nmFolPlace(){const back={up:[0,1],down:[0,-1],left:[1,0],right:[-1,0]}[P.dir||'down']||[0,1];
  let x=P.x,y=P.y;for(const [dx,dy] of [back,[0,1],[0,-1],[1,0],[-1,0]]){const nx=P.x+dx,ny=P.y+dy;if(nx>=0&&ny>=0&&nx<M.w&&ny<M.h&&walk(nx,ny)&&!entAt(nx,ny)&&!(CUR==='nm_rupu'&&NM_RING.some(r=>r[0]===nx&&r[1]===ny))){x=nx;y=ny;break}}   /* never on a ring: it would hide it */
  Object.assign(NMF,{x,y,ox:x,oy:y,fx:x,fy:y,mv:false,map:CUR,dir:P.dir||'down'})}
function nmFolTrack(){const lp=NMF.lp;if(!lp){NMF.lp=[P.x,P.y];return}if(lp[0]===P.x&&lp[1]===P.y)return;
  const d=Math.abs(lp[0]-P.x)+Math.abs(lp[1]-P.y);NMF.lp=[P.x,P.y];if(d>1)return nmFolPlace();
  NMF.ox=NMF.x;NMF.oy=NMF.y;if(Math.abs(NMF.x-lp[0])+Math.abs(NMF.y-lp[1])>1){NMF.ox=lp[0];NMF.oy=lp[1]}
  NMF.x=lp[0];NMF.y=lp[1];const dx=NMF.x-NMF.ox,dy=NMF.y-NMF.oy;if(dx||dy)NMF.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}
{const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);
  try{const on=nmFolOn(),i=ents.indexOf(NMF);
    if(!on){if(i>=0)ents.splice(i,1);NMF.map=null;return r}
    if(i<0||NMF.map!==CUR){if(i<0)ents.push(NMF);nmFolPlace();NMF.lp=[P.x,P.y]}
    nmFolTrack();
    if(Math.abs(NMF.x-P.x)+Math.abs(NMF.y-P.y)>2&&!P.moving){nmFolPlace();NMF.lp=[P.x,P.y]}
    if(P.moving&&(NMF.ox!==NMF.x||NMF.oy!==NMF.y)){NMF.fx=NMF.ox+(NMF.x-NMF.ox)*P.t;NMF.fy=NMF.oy+(NMF.y-NMF.oy)*P.t;NMF.mv=true}
    else{NMF.fx=NMF.x;NMF.fy=NMF.y;NMF.ox=NMF.x;NMF.oy=NMF.y;NMF.mv=false}}catch(e){}
  return r}}
{const _it=interact;interact=function(){if(ents.includes(NMF)&&!active){const [dx,dy]=DV[P.dir]||[0,0];
  if(NMF.x===P.x+dx&&NMF.y===P.y+dy&&!ents.some(e=>e!==NMF&&!e.fol&&e.x===NMF.x&&e.y===NMF.y)){NMF.dir=OPP[P.dir];sfx('ok');TALKER=NMF;return NMF.talk()}}
  return _it.apply(this,arguments)}}
/* talking to him: he points the way to what matters next (the same target as the guide) */
function nmDogTalk(){const g=guideTarget(),en=S.gloss==='en';
  if(!g)return say([DOGN('Kallfütrewa se echa a tus pies y cierra los ojos. Por ahora no huele nada.','Kallfütrewa lies down at your feet and closes his eyes. For now he smells nothing.')]);
  const here=g.map===CUR,mp=MAPS[g.map],nm=mp&&mp.name||g.q;
  say([DOGN(here?'Kallfütrewa levanta el hocico y da una vuelta en el sitio: es aquí, cerca. '+g.es:'Kallfütrewa olfatea el aire y mira hacia '+nm+'. '+g.es,
    here?'Kallfütrewa lifts his nose and turns on the spot: it is here, close by. '+g.en:'Kallfütrewa sniffs the air and looks toward '+nm+'. '+g.en)])}

/* ---------- production: build the word yourself (root, then ending) ---------- */
/* nmBuild({m,es,en}, roots [[m,es,en]], ends [[m,es,en]], answer, why {word or _: [es,en]}, done) */
function nmBuild(prompt,roots,ends,ans,why,done){const h=!!S.hints,en=S.gloss==='en';
  const ask=()=>choose(Object.assign({},prompt,{es:(prompt.es||'')+(en?'':' · Primero la raíz.'),en:(prompt.en||'')+(en?' · First the root.':'')}),
    kyShuf(roots).map(r=>({m:r[0]+'-',g:h?(en?r[2]:r[1]):'',v:r[0]})),rv=>{if(rv===null||rv===undefined)return;
      choose({m:rv+'-___',es:'Ahora la terminación.',en:'Now the ending.'},kyShuf(ends).map(e=>({m:'-'+e[0],g:h?(en?e[2]:e[1]):'',v:e[0]})),ev=>{if(ev===null||ev===undefined)return;
        const w=rv+ev;try{track('nampulkafe',w===ans,prompt,[ans],ans)}catch(e){}
        if(w!==ans){sfx('bad');const y=why[w]||why[rv]||why._;return say([L(S.name,w+'?','',''),N(y[0],y[1])],ask)}
        sfx('ok');done(w)},true)},true);ask()}

/* ---------- the halves of the oaths ---------- */
function nmGainHalf(O,h,then){const F=S.flags;F['nm_h_'+O.k+'_'+h]=1;persist();sfx('lvl');
  const n=nmHalves();
  say([N('La frase se despega del aire como una hoja de hielo, todavía con su respuesta pegada, y cae en tus manos. Pesa poco y está tibia.','The sentence comes loose from the air like a leaf of ice, its answer still stuck to it, and falls into your hands. It weighs little and it is warm.'),
    L('',nmHalfLine(O,h),'Mitad de juramento · '+n+'/10. Con su respuesta: «'+nmHalfAns(O,h)+'»','Half of an oath · '+n+'/10. With its answer: "'+nmHalfAns(O,h)+'"'),
    KUKU('Kiñe trokiñ.','Un pedazo.','One piece.')],then)}

/* ---------- Küdaw (the task list) and the guide, for this game ---------- */
const NM_TASKS=[];   // each chapter pushes a function F=>[ [title, done, es, en], ... ]
{const _ql=questLines;questLines=function(){if(!nmOn())return _ql.apply(this,arguments);
  const F=S.flags,ls=[];QL=[];const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.push(L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  if(!F.nm_dog)Q('Tripantu rüpü',0,'Algo respira junto a las piedras del camino de los años.','Something is breathing by the stones of the road of the years.');
  else if(!F.nm_c1_in)Q('Kiñe lof, pire mew',0,'Cruza el primer anillo, con Kallfütrewa.','Go through the first ring, with Kallfütrewa.');
  for(const f of NM_TASKS)for(const t of f(F))Q.apply(null,t);
  if(F.nm_dog)Q('Juramentos · '+nmHalves()+'/10',nmHalves()>=10,'Cinco juramentos, cada uno partido en dos y repartido por el tiempo: '+NM_OATHS.map(O=>O.o+' '+(nmHas(O.k,1)?'■':'□')+(nmHas(O.k,2)?'■':'□')).join(' · ')+'.','Five oaths, each split in two and scattered through time: '+NM_OATHS.map(O=>O.o+' '+(nmHas(O.k,1)?'■':'□')+(nmHas(O.k,2)?'■':'□')).join(' · ')+'.');
  if(!ls.length)ls.push(N('No tienes tareas pendientes.','You have no pending tasks.'));return ls}}
const NM_GUIDE=[];   // each chapter pushes a function F=>target or null
{const _gt=guideTarget;guideTarget=function(){if(!nmOn())return _gt.apply(this,arguments);const F=S.flags;
  if(!F.nm_dog)return{map:'nm_rupu',q:'Tripantu rüpü',es:'Algo respira junto a las piedras.',en:'Something is breathing by the stones.'};
  for(const f of NM_GUIDE){const g=f(F);if(g!==undefined)return g}
  if(!F.nm_c1_in)return{map:'nm_rupu',q:'Kiñe lof, pire mew',es:'El primer anillo.',en:'The first ring.'};
  return null}}

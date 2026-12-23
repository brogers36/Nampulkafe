/* ============================================================
   ÑAMPULKAFE · CHAPTER 1 · Kiñe lof, pire mew (Dec 22)
   The first half of Ülkantulayay: «Ülkantulayay tañi pu püñeñ.» A Pewenche lof in the snow, in the years of the mission
   schools. Pewenray's son came home from the school punished for singing in Mapudungun; that night she swore over her
   children that they would not sing, so they would never be punished again. Since then nobody sings in the lof, and now the
   songs themselves are leaving: Ngoymalchefe, thin, has been coming through the snow at night to carry them off to the cave in
   the rocks north of the lof, and it is after the half of the oath too.
   The hero (with Kallfütrewa) brings the songs back from Pire lolo and helps the house reach the answer: Pewenray says
   «Ülkantupe tañi pu püñeñ», the half comes loose with its answer, and the hero takes it.
   Grammar, produced by the player (root, then ending): -a- first person future (ülkantuan), -aiñ (ülkantuaiñ), -ke- habitual
   (ülkantukeiñ); read and answered: the oath's -la-a-y against the answer's -pe.
   Names (Pewenray, Rayen, Kallfükura), places (Pire lolo, Kura lelfün) and all new Mapudungun: Claude's drafts, docs/review.md.
   Historical hurt is told in words, never shown (as in Kuyfi kuyfi).
   ============================================================ */
const NMO1=NM_OATHS[0];
const NM1OUT=Object.assign({},KYOUT,{region:'nm1',era:'past'});
const NM1D=Object.assign({},KYD,{region:'nm1',pal:'pewcave',song:'nmLolo'});
const NM1_NOTYET=[N('Al norte, entre las rocas, está la boca de una cueva. Kallfütrewa se planta delante y no te deja pasar: primero, la gente del lof.','To the north, among the rocks, is the mouth of a cave. Kallfütrewa plants himself in front of you and will not let you pass: first, the people of the lof.')];

/* ---------- the maps ---------- */
kyMap('n1_winkul',Object.assign({},NM1OUT,{name:'Pire winkul',g:{es:'La loma nevada donde te dejó el anillo',en:'The snowy slope where the ring set you down'},song:'nmPire',
  edges:{right:{to:'n1_lof',x:1,y:8}},chests:{'29,1':'piwke','27,12':'lawen1'},
  ents:[{kind:'enemy',x:12,y:7,party:['n1ul','n1ul']},{kind:'enemy',x:20,y:3,party:['n1chi','n1chi']},{kind:'enemy',x:24,y:10,party:['n1nuk','n1ul']}]}));
kyMap('n1_lof',Object.assign({},NM1OUT,{name:'Pire lof',g:{es:'Un lof en la nieve, en los años de las escuelas',en:'A lof in the snow, in the years of the schools'},song:'nmLofG',
  doors:{'3,3':{to:'n1_ruka1',x:6,y:7},'9,3':{to:'n1_ruka2',x:6,y:7},'27,3':{to:'n1_ruka3',x:6,y:7}},
  edges:{left:{to:'n1_winkul',x:30,y:8},up:{to:'n1_kura',x:16,y:11,req:'nm_c1_papay',reqMsg:NM1_NOTYET}},
  ents:[
    {id:'n1_lonko',kind:'npc',look:'lonko',x:24,y:6,path:[[20,6],[28,6]],pause:150,talk:()=>n1Lonko(),bub:['Mari mari...']},
    {id:'n1_son',kind:'npc',look:'child',x:5,y:4,dir:'down',fixed:1,talk:()=>n1Son(),bub:['...']},
    {id:'n1_kid1',kind:'npc',look:'childf',fem:1,x:19,y:11,path:[[18,11],[21,11]],pause:60,talk:()=>n1Kids(),bub:['Awkantuaiñ!']},
    {id:'n1_kid2',kind:'npc',look:'child',x:20,y:12,path:[[19,12],[21,12],[21,13],[19,13]],pause:40,talk:()=>n1Kids(),bub:['Pire!']},
    {id:'n1_weaver',kind:'npc',look:'weaver',fem:1,x:6,y:4,dir:'up',act:'weave',fixed:1,talk:()=>n1Weaver(),bub:['...']},
    {id:'n1_kona',kind:'npc',look:'kona',x:9,y:9,path:[[8,9],[13,9]],pause:120,act:'wood',talk:()=>n1Kona(),bub:['Wütreley!']},
    {id:'n1_cook',kind:'npc',look:'cook',fem:1,x:14,y:6,dir:'left',fixed:1,act:'cook',talk:()=>n1Cook(),bub:['Iyael!']},
    {id:'n1_dog',kind:'npc',look:'dog',x:26,y:12,path:[[25,12],[28,12]],pause:50,talk:()=>say([N('Un perro del lof le gruñe a Kallfütrewa... y después se echa panza arriba.','A dog of the lof growls at Kallfütrewa... and then rolls over onto its back.')])}]}));
kyMap('n1_ruka1',Object.assign({},MAPS.l_ruka1,{region:'nm1',era:'past',rows:KYROWS.n1_ruka1,w:KYROWS.n1_ruka1[0].length,h:KYROWS.n1_ruka1.length,name:'Pewenray ñi ruka',g:{es:'La ruka de Pewenray',en:'Pewenray\'s ruka'},chests:{},edges:{down:{to:'n1_lof',x:3,y:4}},
  ents:[{id:'n1_pew',kind:'npc',look:'pewenray',fem:1,x:9,y:3,dir:'left',fixed:1,talk:()=>n1Pewenray(),bub:['...']},
    {id:'n1_rayen',kind:'npc',look:'childf',fem:1,x:4,y:5,dir:'right',fixed:1,talk:()=>n1Rayen(),bub:['♪ ...']}]}));
kyMap('n1_ruka2',Object.assign({},MAPS.l_ruka1,{region:'nm1',era:'past',rows:KYROWS.n1_ruka2,w:KYROWS.n1_ruka2[0].length,h:KYROWS.n1_ruka2.length,name:'Papay ñi ruka',g:{es:'La ruka de la papay que guarda los cantos',en:'The ruka of the papay who keeps the songs'},chests:{'11,2':'lawen1'},edges:{down:{to:'n1_lof',x:9,y:4}},
  ents:[{id:'n1_papay',kind:'npc',look:'kuku',fem:1,x:8,y:3,dir:'down',fixed:1,seated:1,talk:()=>n1Papay(),bub:['...']}]}));
kyMap('n1_ruka3',Object.assign({},MAPS.l_ruka1,{region:'nm1',era:'past',rows:KYROWS.n1_ruka3,w:KYROWS.n1_ruka3[0].length,h:KYROWS.n1_ruka3.length,name:'Ngürekafe ñi ruka',g:{es:'La ruka de la tejedora',en:'The weaver\'s ruka'},chests:{},edges:{down:{to:'n1_lof',x:27,y:4}},
  ents:[{id:'n1_weav_g',kind:'npc',look:'kuku',fem:1,x:9,y:4,dir:'left',fixed:1,seated:1,talk:()=>say([N('La madre de la tejedora, muy vieja, hila junto al fuego. Mueve los labios sin sonido: se sabe un canto de hilar, pero no lo canta.','The weaver\'s mother, very old, spins by the fire. Her lips move without sound: she knows a spinning song, but she does not sing it.')]),bub:['...']}]}));
kyMap('n1_kura',Object.assign({},NM1OUT,{name:'Kura lelfün',g:{es:'El campo de piedras al norte del lof',en:'The field of stones north of the lof'},song:'nmPire',
  edges:{down:{to:'n1_lof',x:16,y:1}},stairs:{to:'n1_lolo1',x:1,y:5},chests:{'29,2':'piwke'},
  ents:[{kind:'enemy',x:9,y:6,party:['n1wem']},{kind:'enemy',x:22,y:5,party:['n1chi','n1nuk','n1chi']},{kind:'enemy',x:12,y:10,party:['n1nuk','n1nuk']}]}));
kyMap('n1_lolo1',Object.assign({},NM1D,{name:'Pire lolo',g:{es:'La cueva de nieve: arriba',en:'The snow cave: upper floor'},
  edges:{left:{to:'n1_kura',x:15,y:3}},stairs:{to:'n1_lolo2',x:1,y:5},
  ents:[{kind:'enemy',x:14,y:5,party:['n1ul','n1nuk','n1ul']},{kind:'enemy',x:15,y:8,party:['n1chi','n1ul']},
    {id:'n1_m1',kind:'enemy',x:19,y:2,party:['n1kam'],fixed:1,mini:1,song:'nmMini',flag:'nm_c1_m1',
      pre:[N('Delante de la bajada cuelga una campana sin campanario. Es la de la escuela, la que tocaba para que los niños se callaran. Nadie la tira de la cuerda, y suena.','In front of the way down hangs a bell with no belfry. It is the one from the school, the one that rang for the children to be quiet. No one is pulling the rope, and it rings.')]}]}));
kyMap('n1_lolo2',Object.assign({},NM1D,{name:'Pire lolo',g:{es:'La cueva de nieve: abajo',en:'The snow cave: lower floor'},
  edges:{left:{to:'n1_lolo1',x:13,y:15}},stairs:{to:'n1_den',x:8,y:10},
  konew:{door:{q:L('Kura','Ülkantulayaymi.','Una puerta de piedra con una boca tallada habla con la voz de Pewenray: «No cantarás.» Contéstale lo contrario, de ti.','A stone door with a carved mouth speaks in Pewenray\'s voice: "You will not sing." Answer it with the opposite, about yourself.'),
    opts:[{m:'Ülkantuan.',es:'Cantaré (yo).',en:'I will sing.',ok:1},{m:'Ülkantulayan.',es:'No cantaré (yo).',en:'I will not sing.'},{m:'Ülkantuaymi.',es:'Cantarás (tú).',en:'You will sing.'}]}},
  ents:[{kind:'enemy',x:15,y:3,party:['n1wem','n1nuk']},{kind:'enemy',x:5,y:7,party:['n1chi','n1chi','n1ul']},
    {id:'n1_m2',kind:'enemy',x:2,y:8,party:['n1thi'],fixed:1,mini:1,song:'nmMini',flag:'nm_c1_m2',
      pre:[N('Alguien encorvado, cubierto de nieve, baja la escalera con un saco al hombro. En la mano lleva una jaula de hielo, y adentro de la jaula hay un canto encendido.','Someone hunched, caked in snow, is going down the stairs with a sack on one shoulder. In its hand it carries a cage of ice, and inside the cage a song is burning.')]}]}));
kyMap('n1_den',Object.assign({},NM1D,{name:'Ül ñi ruka',g:{es:'Donde el olvido guarda los cantos',en:'Where the forgetting keeps the songs'},
  stairs:{to:'n1_lolo2',x:2,y:8},
  ents:[{id:'n1_boss',kind:'enemy',x:8,y:4,party:['n1oat'],fixed:1,boss:1,flag:'nm_c1_boss',
    pre:[N('Al fondo, colgados del hielo como carámbanos, hay cantos: se oyen bajito, cada uno atrapado en su pedazo de hielo. Debajo se levanta algo alto y flaco, con cuernos de hielo y las costillas cerradas como una jaula.','At the back, hanging from the ice like icicles, are songs: you can hear them faintly, each caught in its piece of ice. Beneath them something tall and thin is standing up, with horns of ice and its ribs shut like a cage.'),
      N('Lo conoces, aunque no con este cuerpo. Es Ngoymalchefe, que se ha vestido con el juramento: aquí se llama como lo que dijo Pewenray. Se lleva un dedo a donde tendría la boca.','You know it, though not in this body. It is Ngoymalchefe, dressed in the oath: here its name is what Pewenray said. It lifts a finger to where its mouth would be.'),
      L('Ülkantulayay','Ülkantulayay.','No cantarán.','They will not sing.'),
      N('Habla con la voz de Pewenray.','It speaks with Pewenray\'s voice.')],
    post:()=>n1BossWon()}]}));
for(const id of ['n1_lolo1','n1_lolo2'])kcBuild(id,NMC_SPEC[id]);   // the floors: tools/nam_floors.py
MAPS.n1_den.kc={skin:'pire',smoke:0,warps:{},wcol:{},arch:{},boards:[],bOf:{},echo:[],vents:[],jars:0,alias:{},entry:[8,10],up:[8,10],den:1};
MAPS.n1_den.rows=MAPS.n1_den.rows.map((r,y)=>({2:'%%%%%✱____✱%%%%%%%',3:'%%%%__________%%%%',4:'%%%✱__________✱%%%',5:'%%%____________%%%',6:'%%%%✱________✱%%%%'})[y]||r);
/* lolo2: the stone door answers only to the right word; and the stairs at the top go back up */
{const _it=interact;interact=function(){if(mode==='map'&&!active&&CUR==='n1_lolo2'){const [dx,dy]=DV[P.dir],tx=P.x+dx,ty=P.y+dy;if(tx===10&&ty===5&&grid[5][10]==='E')return n1Door()}return _it.apply(this,arguments)}}
{const _tm=tryMove;tryMove=function(d){if(mode==='map'&&!active&&CUR==='n1_lolo2'&&DV[d]){const [dx,dy]=DV[d],tx=P.x+dx,ty=P.y+dy;
    if(tx===10&&ty===5&&grid[5][10]==='E'){P.dir=d;if(!P.bump){P.bump=1;n1Door()}return}
    }
  return _tm.apply(this,arguments)}}
function n1Door(){say([N('Una puerta de piedra con una boca tallada. Cuando te acercas, habla con la voz de Pewenray:','A stone door with a carved mouth. As you come near, it speaks with Pewenray\'s voice:'),L('Kura','Ülkantulayaymi.','No cantarás.','You will not sing.')],
  ()=>kyAsk3({m:'Ülkantulayaymi.',es:'Contéstale lo contrario, de ti: «yo cantaré».',en:'Answer it with the opposite, about yourself: "I will sing".'},
    [['ülkantuan','cantaré (yo)','I will sing'],['ülkantulayan','no cantaré (yo)','I will not sing'],['ülkantuaymi','cantarás (tú)','you will sing']],'ülkantuan',
    {ülkantulayan:['-la- es «no»: así le das la razón a la puerta.','-la- is "not": that agrees with the door.'],ülkantuaymi:['-aymi es «tú». La puerta habla de ti: contéstale de ti mismo, con -an.','-aymi is "you". The door speaks about you: answer about yourself, with -an.'],_:['Piénsalo otra vez.','Think again.']},
    ()=>{setTileFlag(10,5);sfx('door');persist();say([L(S.name,'Ülkantuan.','Cantaré.','I will sing.'),N('La boca de piedra se cierra, y la puerta se hunde en el suelo.','The stone mouth closes, and the door sinks into the ground.')])}))}

/* ---------- the wekufü of the chapter, all new (Dec 22, Brandon: "we need new enemies... and new bosses"). Art: src/namfoe.js.
   Four ordinary ones, two minibosses, and the oath itself as the boss: in Ñampulkafe each oath has a body of its own.
     n1nuk  Ñüküf wekufü      a mask of frost asking for silence: takes newen
     n1ul   Trangliñ ül       a stolen song caught in ice: it cries out and hurts; broken, it gives the song back
     n1chi  Chillka üñüm      a school copybook folded into a bird: pecks harder if you repeat your last word
     n1wem  Trangliñ wemul    a huemul of ice: lowers its horns one turn, charges the next
     n1kam  Fütra kampana     the school bell: tolls every third turn
     n1thi  Ül weñefe         the song thief: steals newen into its cage, and drops it all when it falls
     n1oat  Ülkantulayay      the first oath; under half, its ribs open (n1oat2) and the songs begin to get out ---------- */
Object.assign(ET,{
  n1nuk:{name:'ñüküf wekufü',hp:15,atk:4,xp:12,gold:[6,9],bs:52,fly:true},
  n1ul:{name:'trangliñ ül',hp:13,atk:4,xp:11,gold:[5,8],bs:48},
  n1chi:{name:'chillka üñüm',hp:12,atk:4,xp:11,gold:[6,9],bs:46,fly:true},
  n1wem:{name:'trangliñ wemul',hp:28,atk:5,xp:22,gold:[12,16],bs:70,snow:1},
  n1kam:{name:'Fütra kampana',hp:54,atk:5,xp:70,gold:[36,40],bs:84,mini:1},
  n1thi:{name:'Ül weñefe',hp:58,atk:5,xp:80,gold:[40,44],bs:86,mini:1},
  n1oat:{name:'Ülkantulayay',hp:70,atk:5,xp:180,gold:[100,100],boss:true,bs:124,spres:1},
  n1oat2:{name:'Ülkantulayay',hp:70,atk:5,xp:180,gold:[100,100],boss:true,bs:124,spres:1}});
const NM_OATHT=t=>t==='n1oat'||t==='n1oat2';
if(typeof KY_HABIT!=='undefined')Object.assign(KY_HABIT,{n1nuk:{r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'It usually comes at night.'},
  n1ul:{r:'trafo',pre:'Antü mew ',es:'Con el sol suele quebrarse.',en:'In the sun it usually breaks.'},n1chi:{r:'nagtu',pre:'Kürüf mew ',es:'Con el viento suele bajar.',en:'With the wind it usually comes down.'},
  n1wem:{r:'lef',pre:'Pire mew ',es:'En la nieve suele correr.',en:'In the snow it usually runs.'},n1kam:{r:'trana',pre:'Kürüf mew ',es:'Con el viento suele caerse.',en:'In the wind it usually falls.'},
  n1thi:{r:'tripa',pre:'Pun mew ',es:'De noche suele salir.',en:'At night it usually goes out.'},n1oat:{r:'ngoyma',pre:'',es:'Suele hacer olvidar.',en:'It usually makes people forget.'},n1oat2:{r:'ngoyma',pre:'',es:'Suele hacer olvidar.',en:'It usually makes people forget.'}});
if(typeof KY_WP!=='undefined')KY_WP.n1oat=KY_WP.n1oat2=WP('Ülkantulayaymi.','No cantarás.','You will not sing.','Ülkantuan.','Cantaré.','I will sing.','Ülkantulayan.','No cantaré.','I will not sing.','Ülkantuy.','Cantó.','He/she sang.');
if(typeof KY_BLV!=='undefined')KY_BLV.n1oat=KY_BLV.n1oat2=5;
/* what each one does in its turn */
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const t=e&&e.t;if(!t||!/^n1(nuk|ul|chi|wem|kam|thi|oat2?)$/.test(t))return _ea.apply(this,arguments);
  const say2=(es,en)=>{fx.push(e.label+' '+es);fxe.push(e.label+' '+en)},lose=()=>{hitsFx.push(()=>{pop(60,30,'−✦','#c0b8ff');sfx('bad')})};e.nk=(e.nk||0)+1;
  if(t==='n1nuk'){if(e.nk%3===2&&(S.sp||0)>0){S.sp--;say2('se lleva el dedo de hielo a la cara, y el aire se queda sin sonido: una palabra se te apaga (−✦).','lifts its finger of ice to its face, and the air goes soundless: one of your words goes out (−✦).');lose();return true}return false}
  if(t==='n1ul'){if(e.nk%2===0){hitP(e,1.25,{es:' grita la misma nota, atrapada en el hielo, y te retumba adentro',en:' cries the same note, caught in the ice, and it booms inside you'});hitsFx.push(()=>B.shake=5);return true}return false}
  if(t==='n1chi'){const r=B.last&&B.last.r;if(r&&e.lr===r){hitP(e,1.5,{es:' te corrige a picotazos: «¡otra vez lo mismo!»',en:' corrects you with its beak: "the same thing again!"'});e.lr=r;return true}e.lr=r;return false}
  if(t==='n1wem'){if(e.wind){e.wind=0;hitP(e,1.9,{es:' embiste con los cuernos',en:' charges with its horns'});hitsFx.push(()=>B.shake=10);return true}
    if(e.nk%3===1){e.wind=1;say2('baja la cabeza y rasca la nieve: va a embestir. Detenlo, o cúbrete.','lowers its head and paws the snow: it is going to charge. Stop it, or cover yourself.');return true}return false}
  if(t==='n1kam'){if(e.nk%3===0){const had=(S.sp||0)>0;if(had)S.sp--;hitP(e,1.3,{es:' toca, y la orden de callar te atraviesa'+(had?' (−✦)':''),en:' tolls, and the order to be quiet goes right through you'+(had?' (−✦)':'')});hitsFx.push(()=>{B.shake=14;B.flash=6;nmToll()});return true}return false}
  if(t==='n1thi'){if(e.nk%3===2&&(S.sp||0)>0){S.sp--;e.cage=(e.cage||0)+1;say2('mete tu palabra en la jaula: brilla ahí adentro, con las otras (−✦). Si cae, la recuperas.','puts your word in its cage: it glows in there with the others (−✦). If it falls, you get it back.');lose();return true}
    if(e.nk%4===0&&e.hp<e.max){const h=Math.min(7,e.max-e.hp);e.hp+=h;say2('se arrima la jaula al pecho y se calienta con los cantos (+'+h+').','holds the cage to its chest and warms itself with the songs (+'+h+').');return true}return false}
  /* the oath */
  if(t==='n1oat'&&e.hp>0&&e.hp<=e.max*.5){e.t='n1oat2';e.nk=0;fx.push('Las costillas de Ülkantulayay se quiebran y se abren. Los cantos del lof empiezan a salirse: se oyen, bajito, todos a la vez.');fxe.push('The ribs of Ülkantulayay crack and open. The songs of the lof begin to get out: you can hear them, softly, all at once.');
    if((S.sp||0)<SPMAX)S.sp=(S.sp||0)+1;hitsFx.push(()=>{B.flash=16;B.shake=14;sfx('cast');const p=epos(e);for(let i=0;i<3;i++)spark(p.x,p.y+i*10,'#ffd870',16);playSong('nmOath2')});return true}
  if(t==='n1oat2'){if(e.nk%4===0){hitP(e,1.2,{es:' estira la mano para agarrar los cantos que se le escapan, y te araña',en:' stretches out its hand to catch the songs that are getting away, and claws you'});hitsFx.push(()=>B.shake=9);return true}
    if(e.nk%3===1&&(S.sp||0)<SPMAX){S.sp=(S.sp||0)+1;fx.push('Un canto pasa a tu lado, tibio: te devuelve una palabra (+✦).');fxe.push('A song goes by you, warm: it gives you back a word (+✦).');hitsFx.push(()=>{pop(60,30,'+✦','#ffe080');sfx('heal')});return false}
    return false}
  if(e.nk%3===0){if((S.sp||0)>0)S.sp--;hitP(e,1.15,{es:' dice su nombre con la voz de Pewenray, y por un momento se te olvida qué ibas a decir',en:' says its name in Pewenray\'s voice, and for a moment you forget what you were going to say'});return true}
  if(e.nk%5===0&&e.hp<e.max){const h=Math.min(10,e.max-e.hp);e.hp+=h;say2('cierra las costillas sobre los cantos robados y se repone (+'+h+').','closes its ribs over the stolen songs and recovers (+'+h+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+h,'#bfe6ff')});return true}
  return false}}
/* the toll of the school bell: a cracked bronze note */
function nmToll(){try{const c=AU.c;if(!c)return;const t=c.currentTime;for(const [k,v,d] of [[1,.5,1.8],[2.02,.3,1.3],[2.41,.22,1],[3.03,.16,.8],[4.17,.12,.5],[5.43,.08,.35]]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=196*k;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AU.sfx);o.start(t);o.stop(t+d+.05)}}catch(e){}}
/* what they give back when they fall: the song in the ice, the words in the cage */
{const _v=victory;victory=function(){const a=arguments;if(!(nmOn()&&B)||B.nmBack)return _v.apply(this,a);const n=B.en.filter(e=>e.t==='n1ul').length,cg=B.en.reduce((q,e)=>q+(e.cage||0),0);if(!n&&!cg)return _v.apply(this,a);
  B.nmBack=1;const ls=[];if(n){const h=3*n;S.hp=Math.min(maxHP(),S.hp+h);ls.push(N('El hielo se quiebra y el canto sale volando. Al pasar te deja su calor (+'+h+').','The ice cracks and the song flies out. As it goes by it leaves you its warmth (+'+h+').'))}
  if(cg){S.sp=Math.min(SPMAX,(S.sp||0)+cg);ls.push(N('La jaula se abre al caer: tus palabras vuelven a ti (+✦).','The cage springs open as it falls: your words come back to you (+✦).'))}
  sfx('heal');say(ls,()=>_v.apply(this,a))}}
/* its boss question is the oath itself */
{const _bq=kyBossQ;kyBossQ=function(){if(nmOn()&&B&&B.en.some(e=>NM_OATHT(e.t))){
    const qs=[{q:{m:'___',es:'Pewenray juró: «mis hijos no cantarán». ¿Cómo lo dijo?',en:'Pewenray swore: "my children will not sing". How did she say it?'},o:['Ülkantulayay tañi pu püñeñ.','Ülkantupe tañi pu püñeñ.','Ülkantulayan.'],a:'Ülkantulayay tañi pu püñeñ.',w:1},
      {q:{m:'___',es:'Para deshacerlo, con el mismo amor: «que canten mis hijos».',en:'To undo it, with the same love: "let my children sing".'},o:['Ülkantupe tañi pu püñeñ.','Ülkantulayay tañi pu püñeñ.','Ülkantuan tañi pu püñeñ.'],a:'Ülkantupe tañi pu püñeñ.',w:1}];
    const last=B.kyQlast,use=qs.filter(q=>q.q.es!==last);return use[Math.floor(Math.random()*use.length)]||qs[0]}
  return _bq.apply(this,arguments)}}
/* nothing from Kuyfi asks its question about these */
{const _v=victory;victory=function(){if(nmOn()&&B&&B.en.some(e=>e.t==='n1kam'||e.t==='n1thi'))B.kyQok=1;return _v.apply(this,arguments)}}

/* ---------- arriving ---------- */
function nmC1Arrive(){const F=S.flags;if(F.nm_c1_arr)return;F.nm_c1_arr=1;persist();
  say([N('Nieve hasta las rodillas, pewen negros contra el cielo blanco, y abajo, al este, humo de fogones. Hace mucho frío.','Snow up to your knees, black pewen against a white sky, and below, to the east, hearth smoke. It is very cold.'),
    KUKU('Kiñe lof, pire mew.','Un lof, en la nieve.','A lof, in the snow.'),
    N('«Es aquí», canta tu kuku, lejos. «Es otro tiempo: los años en que llegaron las escuelas a los valles. Ten cuidado con lo que dices, y con quién.»','"It is here," your kuku sings, far away. "It is another time: the years when the schools came to the valleys. Be careful what you say, and to whom."'),
    DOGN('Kallfütrewa levanta el hocico hacia el humo y suelta un gemido bajo: huele algo frío en el lof.','Kallfütrewa lifts his nose toward the smoke and lets out a low whine: he smells something cold in the lof.')])}
/* the ring back to the road of the years, at the west end of the slope */
{const _ed=edge;edge=function(d){if(CUR==='n1_winkul'&&d==='left'&&nmOn()){if(active)return;
    return choose({m:'Tripantu rüpü',es:'El anillo por el que llegaste. ¿Vuelves al camino de los años?',en:'The ring you came through. Do you go back to the road of the years?'},
      [{m:'Mülekayan faw',g:S.gloss==='en'?'I will stay here':'me quedo aquí',v:0},{m:'Wiñotuan',g:S.gloss==='en'?'I will go back':'voy a volver',v:1}],v=>{
        if(!v)return;const go=()=>loadMap('nm_rupu',8,5);if(typeof kyTimeTravel==='function')kyTimeTravel(go);else go()},true)}
  return _ed.apply(this,arguments)}}
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){try{if(0){const X=0*T-cx+8,Y=8*T-cy+VY+6,p=.5+.5*Math.sin(frame/18);
    c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X,Y,2,X,Y,16);g.addColorStop(0,'rgba(200,170,255,'+(.25+.15*p).toFixed(2)+')');g.addColorStop(1,'rgba(200,170,255,0)');c.fillStyle=g;c.fillRect(X-16,Y-16,32,32);c.restore();
    c.save();c.strokeStyle='rgba(220,200,255,.8)';c.lineWidth=1.5;c.beginPath();c.ellipse(X,Y,6,9,0,0,Math.PI*2);c.stroke();c.restore()}}catch(e){}return _dm.apply(this,arguments)}}
/* the lof is silent until the songs come back */
{const _lm=loadMap;loadMap=function(id){if(id==='n1_lof'&&MAPS.n1_lof&&S&&S.flags)MAPS.n1_lof.song=S.flags.nm_c1_boss?'nmLof':'nmLofG';if(/^n1_ruka/.test(id)&&MAPS[id]&&S&&S.flags)MAPS[id].song=S.flags.nm_c1_boss?'nmLof':'nmLofG';
  const r=_lm.apply(this,arguments);if(id==='n1_lolo2'&&S.flags['t:n1_lolo2:10,5']&&grid[5][10]==='E'){grid[5][10]=M.floor;if(typeof buildLayers==='function')buildLayers()}return r}}   // the stone door stays open

/* ---------- the people ---------- */
function n1Lonko(){const F=S.flags;
  if(F.nm_c1_done)return say([L('Lonko','Fewla ülkantukeiñ.','Ahora cantamos.','Now we sing.'),N('El lonko se ríe, y por primera vez se le ve la cara entera.','The lonko laughs, and for the first time you can see his whole face.')]);
  if(F.nm_c1_lonko)return say([L('Lonko','Pewenray ñi ruka...','La ruka de Pewenray...','Pewenray\'s ruka...'),N('«Habla con ella. Su ruka es la de la esquina, junto al telar. Y si quieres saber de los cantos, la papay los guardaba todos.»','"Talk to her. Hers is the ruka in the corner, by the loom. And if you want to know about the songs, the papay used to keep them all."')]);
  F.nm_c1_lonko=1;persist();
  say([L('Lonko','Mari mari. Iney am eymi?','Hola. ¿Y tú quién eres?','Hello. And who are you?'),
    N('Un hombre mayor, abrigado con un makuñ gris. Mira a Kallfütrewa largo rato, y no pregunta nada sobre él.','An older man, wrapped in a grey makuñ. He looks at Kallfütrewa for a long time, and asks nothing about him.'),
    N('«En este lof se cantaba todo el invierno: al hilar, al moler, al dormir a los niños. Ya nadie canta. Desde el otoño.»','"In this lof we used to sing all winter long: spinning, grinding, putting the children to sleep. Nobody sings now. Not since autumn."'),
    L('Lonko','Fewla ülkantukelaiñ.','Ahora no cantamos.','Now we do not sing.'),
    N('«El hijo de Pewenray volvió de la escuela de la misión castigado por cantar en nuestra lengua. Esa noche ella juró algo en voz alta, sobre sus hijos. Desde entonces se calló su ruka... y después el lof entero.»','"Pewenray\'s son came back from the mission school punished for singing in our language. That night she swore something out loud, over her children. Since then her ruka has gone quiet... and then the whole lof."'),
    N('«Y ahora es peor: de noche algo blanco y flaco baja por la nieve, y en la mañana a la papay se le olvidan las palabras de los cantos. Se los está llevando.»','"And now it is worse: at night something thin and white comes down through the snow, and in the morning the papay has forgotten the words of the songs. It is taking them."'),
    DOGN('Kallfütrewa mira hacia la ruka de la esquina y mueve la cola, despacio.','Kallfütrewa looks toward the corner ruka and wags his tail, slowly.')])}
function n1Pewenray(){const F=S.flags;
  if(F.nm_c1_done)return say([L('Pewenray','Ülkantuaiñ.','Vamos a cantar.','We will sing.'),N('Pewenray teje junto al fuego. Tararea.','Pewenray is weaving by the fire. She is humming.')]);
  if(F.nm_c1_boss&&F.nm_c1_rayen)return n1Final();
  if(F.nm_c1_boss)return say([N('Pewenray oye el canto que vuelve al lof. Se le humedecen los ojos, pero aprieta la boca.','Pewenray hears the song coming back to the lof. Her eyes fill, but she presses her lips together.'),
    N('Rayen, junto al fuego, te mira. Quiere decir algo y no se atreve.','Rayen, by the fire, is looking at you. She wants to say something and does not dare.')]);
  if(F.nm_c1_pew)return say([L('Pewenray',nmHalfLine(NMO1,1),'Mis hijos no cantarán.','My children will not sing.'),N('Lo dice otra vez, bajito, como quien se lo repite para no olvidarlo.','She says it again, quietly, as one repeats something so as not to forget it.')]);
  F.nm_c1_pew=1;persist();
  say([N('Una mujer joven teje junto al fuego, rápido, sin mirar el tejido. Cuando entras se pone de pie entre tú y su hija.','A young woman is weaving by the fire, fast, without looking at the cloth. When you come in she stands up between you and her daughter.'),
    L('Pewenray','Chem am ayüymi?','¿Qué quieres?','What do you want?'),
    N('Le cuentas que vienes a buscar los cantos del lof. Ella niega con la cabeza.','You tell her you have come for the songs of the lof. She shakes her head.'),
    N('«A mi hijo lo dejaron afuera, en la nieve, todo el día, por cantar. Volvió con las manos que no sentía. Esa noche lo dije, y lo dije en serio:»','"They left my son outside, in the snow, all day, for singing. He came back with hands he could not feel. That night I said it, and I meant it:"'),
    L('Pewenray',nmHalfLine(NMO1,1),'Mis hijos no cantarán.','My children will not sing.'),
    N('Lo dice como una oración. En el aire de la ruka algo queda colgando, frío, como escarcha que no cae.','She says it like a prayer. Something stays hanging in the air of the ruka, cold, like frost that does not fall.'),
    DOGN('Kallfütrewa gruñe muy bajo, mirando ese frío. Es aquí: la mitad del juramento está en esta casa.','Kallfütrewa growls very low, looking at that cold. It is here: the half of the oath is in this house.'),
    KUKU('Fey tati.','Es ese.','That is the one.'),
    N('«No se deshace desde afuera», canta tu kuku. «Solo ella puede contestarlo. Y no lo va a hacer mientras tenga miedo.»','"It is not undone from outside," your kuku sings. "Only she can answer it. And she will not, while she is afraid."')])}
function n1Rayen(){const F=S.flags;
  if(F.nm_c1_done)return say([L('Rayen','Ülkantuan!','¡Voy a cantar!','I will sing!'),N('Y canta. Desafina un poco.','And she sings. A little off-key.')]);
  if(!F.nm_c1_pew)return say([N('Una niña de unos siete años, sentada junto al fuego. Mueve la boca como si cantara, sin sonido. Cuando la miras, se calla del todo.','A girl of about seven, sitting by the fire. She moves her mouth as if she were singing, without sound. When you look at her, she goes completely still.')]);
  if(F.nm_c1_rayen)return say([N('Rayen te mira y se tapa la boca con las dos manos, riéndose. Es un secreto entre los dos.','Rayen looks at you and covers her mouth with both hands, laughing. It is a secret between the two of you.')]);
  say([N('Rayen se te acerca cuando su madre mira el fuego. Te dice al oído, en castellano: «Yo me sé un canto. Lo voy a cantar cuando vuelva... pero no sé cómo se dice eso».','Rayen comes close while her mother looks at the fire. She whispers in your ear, in Spanish: "I know a song. I am going to sing it when it comes back... but I don\'t know how to say that."'),
    N('Ayúdala a decirlo: «yo cantaré».','Help her say it: "I will sing".')],
    ()=>nmBuild({m:'___',es:'Rayen quiere decir: «yo cantaré».',en:'Rayen wants to say: "I will sing".'},
      [['ülkantu','cantar','sing'],['nütramka','conversar','talk together'],['umawtu','dormir','sleep']],
      [['an','yo, lo que haré (-a- + -n)','I, what I will do (-a- + -n)'],['ay','él o ella, lo que hará','he or she, what he or she will do'],['lan','yo no (lo que no hago)','I do not']],'ülkantuan',
      {ülkantuay:['-ay es «ella cantará»: así hablaría de otra persona. Rayen habla de sí misma.','-ay is "she will sing": that would be about someone else. Rayen is talking about herself.'],
       ülkantulan:['-la- es «no». Rayen quiere decir que sí va a cantar.','-la- is "not". Rayen wants to say she will sing.'],
       nütramka:['nütramka- es conversar. Rayen quiere cantar: ülkantu-.','nütramka- is to talk together. Rayen wants to sing: ülkantu-.'],umawtu:['umawtu- es dormir. Rayen quiere cantar: ülkantu-.','umawtu- is to sleep. Rayen wants to sing: ülkantu-.'],
       _:['Piénsalo otra vez: cantar, y yo, en el futuro.','Think again: sing, and I, in the future.']},
      ()=>{F.nm_c1_rayen=1;persist();sfx('lvl');
        say([L('Rayen','Ülkantuan.','Cantaré.','I will sing.'),N('Lo dice bajito, muy seria, y después se ríe tapándose la boca.','She says it softly, very serious, and then laughs behind her hand.')])}))}
function n1Son(){const F=S.flags;
  if(F.nm_c1_done)return say([N('Kallfükura tararea, mirando la nieve. No canta todavía, pero tararea.','Kallfükura is humming, looking at the snow. He does not sing yet, but he hums.')]);
  say([N('Un niño de unos diez años, sentado contra la pared de la ruka, con las manos metidas en las mangas. Se llama Kallfükura. No te contesta.','A boy of about ten, sitting against the wall of the ruka, his hands pulled into his sleeves. His name is Kallfükura. He does not answer you.'),
    DOGN('Kallfütrewa se echa a su lado. El niño, sin mirarlo, le pone una mano en el lomo, en la llama azul. No se quema.','Kallfütrewa lies down beside him. The boy, without looking at him, puts a hand on his back, on the blue flame. It does not burn him.')])}
function n1Papay(){const F=S.flags;
  if(F.nm_c1_done)return say([L('Papay','Ülkantukeiñ.','Solemos cantar.','We usually sing.'),N('La papay canta un canto de moler, y en la ruka de al lado alguien le contesta.','The papay sings a grinding song, and in the next ruka someone sings back.')]);
  if(F.nm_c1_boss)return say([N('La papay canta. La voz le sale rota al principio, y después entera. Afuera, el lof se queda quieto para escucharla.','The papay sings. Her voice comes out broken at first, and then whole. Outside, the lof goes still to listen.'),
    N('«Ahora ve donde Pewenray», te dice. «Los cantos volvieron. Ahora falta que vuelva ella.»','"Now go to Pewenray," she tells you. "The songs have come back. Now she has to come back too."')]);
  if(!F.nm_c1_pew)return say([N('Una anciana sentada junto al fuego, con los ojos cerrados. Mueve los labios, buscando algo. No te oye entrar.','An old woman sitting by the fire, her eyes closed. Her lips move, searching for something. She does not hear you come in.')]);
  if(F.nm_c1_papay)return say([N('«Al norte, por el campo de piedras, está la cueva. Tráelos de vuelta.»','"To the north, across the field of stones, is the cave. Bring them back."')]);
  F.nm_c1_papay=1;persist();
  say([N('La anciana abre los ojos cuando Kallfütrewa le huele las manos.','The old woman opens her eyes when Kallfütrewa sniffs her hands.'),
    L('Papay','Kallfütrewa...','Kallfütrewa...','Kallfütrewa...'),
    N('«Mi abuela contaba de un perro azul que camina entre los tiempos. Pensé que era un epew.» Te mira a ti. «Si él te trajo, tú vienes por los cantos.»','"My grandmother told of a blue dog who walks between the times. I thought it was an epew." She looks at you. "If he brought you, you have come for the songs."'),
    N('«Cada noche se me va uno. Lo siento salir, como un hilo que alguien tira desde afuera. Se los lleva al norte, por el campo de piedras, a la cueva de la nieve.»','"Every night one of them leaves me. I feel it go, like a thread someone pulls from outside. It takes them north, across the field of stones, to the snow cave."'),
    N('«Tráelos. Y cuando vuelvan... alguien tiene que hablar con Pewenray. Yo no puedo: yo también tengo miedo.»','"Bring them. And when they come back... someone has to talk to Pewenray. I cannot: I am afraid too."'),
    L('','Pire lolo','El camino al norte del lof está abierto.','The way north of the lof is open.')])}
function n1Kids(){const F=S.flags;
  if(F.nm_c1_kids)return say([L('Pichikeche',F.nm_c1_boss?'Ülkantuaiñ!':'Awkantuaiñ!',F.nm_c1_boss?'¡Cantemos!':'¡Juguemos!',F.nm_c1_boss?'Let\'s sing!':'Let\'s play!')]);
  if(!F.nm_c1_lonko)return say([N('Dos niños juegan en la nieve, sin hacer ruido. Juegan a algo que antes se jugaba cantando.','Two children are playing in the snow, without a sound. They are playing something that used to be played singing.')]);
  say([N('Dos niños juegan en la nieve, en silencio. Les preguntas por qué no cantan, y se encogen de hombros: nadie canta.','Two children play in the snow, in silence. You ask them why they do not sing, and they shrug: nobody sings.'),
    N('Invítalos a cantar todos juntos: tú, ellos dos, y Kallfütrewa si quiere.','Invite them to sing all together: you, the two of them, and Kallfütrewa if he likes.')],
    ()=>nmBuild({m:'___!',es:'A los dos niños: «¡cantemos todos!» (tú, ellos y el perro).',en:'To the two children: "let\'s all sing!" (you, them and the dog).'},
      [['ülkantu','cantar','sing'],['awkantu','jugar','play'],['amutu','irse','go away']],
      [['aiñ','todos nosotros, lo que haremos','all of us, what we will do'],['ayu','tú y yo, los dos','you and I, the two of us'],['mün','ustedes (una orden)','you all (an order)']],'ülkantuaiñ',
      {ülkantuayu:['-ayu es de dos: tú y yo. Aquí son tres o más.','-ayu is for two: you and I. Here there are three or more.'],ülkantumün:['-mün les manda a ellos, y tú no cantas. Tú también cantas: -aiñ.','-mün orders them, and you do not sing. You sing too: -aiñ.'],
       awkantu:['awkantu- es jugar. Ya están jugando: tú quieres que canten.','awkantu- is to play. They are already playing: you want them to sing.'],amutu:['amutu- es irse. No los quieres echar.','amutu- is to go away. You do not want to send them off.'],
       _:['Piénsalo otra vez: cantar, todos nosotros.','Think again: sing, all of us.']},
      ()=>{F.nm_c1_kids=1;persist();
        gainPiwke([L(S.name,'Ülkantuaiñ!','¡Cantemos todos!','Let\'s all sing!'),
          N('Los niños abren la boca para cantar... y se miran. No les sale nada. No es miedo: no se acuerdan de la letra. «Se la llevó», dice el más chico, y apunta al norte.','The children open their mouths to sing... and look at each other. Nothing comes out. It is not fear: they do not remember the words. "It took them," says the smaller one, and points north.'),
          N('Te dan algo que encontraron en la nieve, en las huellas de esa cosa: un pedazo de piwke.','They give you something they found in the snow, in that thing\'s tracks: a piece of piwke.')])}))}
function n1Weaver(){const F=S.flags;
  if(F.nm_c1_weave)return say([N(F.nm_c1_boss?'La tejedora canta al ritmo del telar. El tejido le sale más parejo.':'La tejedora teje en silencio. El golpe del telar suena muy fuerte sin canto.',F.nm_c1_boss?'The weaver sings to the rhythm of the loom. The weave comes out more even.':'The weaver weaves in silence. The beat of the loom sounds very loud without a song.')]);
  say([N('Una tejedora trabaja al aire libre, en el witral, golpeando la trama sin ganas. «Antes se tejía cantando», dice. «El canto lleva la cuenta de los hilos.»','A weaver works outdoors, at the witral, beating the weft without heart. "We used to weave singing," she says. "The song keeps count of the threads."'),
    N('«Dilo tú, para que no se me olvide: "en el telar, solemos cantar".»','"You say it, so I don\'t forget: \'at the loom, we usually sing\'."')],
    ()=>nmBuild({m:'Witral mew, ___.',es:'«En el telar, solemos cantar» (nosotros, de costumbre).',en:'"At the loom, we usually sing" (we, as a habit).'},
      [['ülkantu','cantar','sing'],['ngüreka','tejer','weave'],['umawtu','dormir','sleep']],
      [['keiñ','nosotros, de costumbre (-ke- + -iñ)','we, as a habit (-ke- + -iñ)'],['key','él o ella, de costumbre','he or she, as a habit'],['aiñ','nosotros, lo que haremos','we, what we will do']],'ülkantukeiñ',
      {ülkantukey:['-key es «él o ella suele». Ella habla de todos: -keiñ.','-key is "he or she usually". She means everyone: -keiñ.'],ülkantuaiñ:['-a- es lo que haremos. Ella habla de la costumbre: -ke-.','-a- is what we will do. She means the habit: -ke-.'],
       ngüreka:['ngüreka- es tejer, y eso ya lo hacen. Lo que se hacía al tejer era cantar.','ngüreka- is to weave, and they are doing that. What went with the weaving was singing.'],umawtu:['umawtu- es dormir. Nadie duerme en el telar.','umawtu- is to sleep. Nobody sleeps at the loom.'],
       _:['Piénsalo otra vez: cantar, nosotros, de costumbre.','Think again: sing, we, as a habit.']},
      ()=>{F.nm_c1_weave=1;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');
        say([L(S.name,'Witral mew, ülkantukeiñ.','En el telar, solemos cantar.','At the loom, we usually sing.'),N('La tejedora repite la frase moviendo la cabeza al ritmo del telar. Te da dos lawen envueltos en lana.','The weaver repeats the sentence, nodding to the rhythm of the loom. She gives you two lawen wrapped in wool.')])}))}
function n1Kona(){say([L('Kona','Wütreley!','¡Hace frío!','It is cold!'),N(S.flags.nm_c1_boss?'El kona parte leña silbando un canto. Se le enredan las notas, pero sigue.':'El kona parte leña. Golpe, golpe, golpe. Antes los golpes iban con un canto; ahora van solos.',S.flags.nm_c1_boss?'The kona splits wood, whistling a song. The notes tangle, but he goes on.':'The kona splits wood. Thud, thud, thud. The strokes used to go with a song; now they go alone.')])}
function n1Cook(){say([L('Domo','Iyael!','¡Comida!','Food!'),N('Una mujer cuida una olla en el kütral grande. Te sirve muday caliente.','A woman tends a pot on the big kütral. She serves you hot muday.')],()=>{if(S.hp<maxHP()){S.hp=maxHP();sfx('heal');persist()}})}

/* ---------- the songs come back ---------- */
function n1BossWon(){const F=S.flags;F.nm_c1_boss=1;persist();
  say([N('El cuerpo de hielo se viene abajo. Lo que había adentro, Ngoymalchefe, se estira hacia arriba, cada vez más delgado, hasta que es solo un hilo de niebla que se mete en una grieta del hielo... y se va, a lo largo de los años. No se muere: se va a otra parte.','The body of ice comes down. What was inside it, Ngoymalchefe, stretches upward, thinner and thinner, until it is only a thread of fog slipping into a crack in the ice... and it goes, along the years. It does not die: it goes somewhere else.'),
    KUKU('Ka kiñe tripantu mew...','A otro año...','To another year...'),
    N('«Se fue a buscar la otra mitad», canta tu kuku. «Ya sabe que estás aquí.»','"It went to look for the other half," your kuku sings. "It knows you are here now."'),
    N('Los carámbanos del techo se rajan uno por uno. De cada uno sale un canto, como un pájaro que se suelta, y todos vuelan hacia la boca de la cueva, hacia el lof.','The icicles on the ceiling crack one by one. Out of each comes a song, like a bird set loose, and they all fly toward the cave mouth, toward the lof.'),
    L('','Ül','Los cantos vuelven al lof. Vuelve con ellos.','The songs are going back to the lof. Go back with them.')])}
/* the end of the chapter: the house answers its half */
function n1Final(){const F=S.flags;
  say([N('En la ruka están todos: Pewenray, Rayen, Kallfükura en la puerta, la papay que vino apoyada en la tejedora. Afuera, en el lof, alguien canta.','Everyone is in the ruka: Pewenray, Rayen, Kallfükura in the doorway, the papay who came leaning on the weaver. Outside, in the lof, someone is singing.'),
    N('Rayen se pone de pie frente a su madre.','Rayen stands up in front of her mother.'),
    L('Rayen','Ñuke... ülkantuan.','Mamá... voy a cantar.','Mother... I will sing.')],()=>{playSong('nmUl');say([
    N('Y canta, el canto de la papay, con la voz que tiene, desafinando un poco. Pewenray no la hace callar. Se tapa la cara con las manos.','And she sings, the papay\'s song, with the voice she has, a little off-key. Pewenray does not hush her. She covers her face with her hands.'),
    N('El frío que colgaba en el aire de la ruka tiembla. Pewenray te mira, como pidiendo las palabras.','The cold that hung in the air of the ruka trembles. Pewenray looks at you, as if asking for the words.')],
    ()=>kyAsk3({m:'___ tañi pu püñeñ.',es:'Con el mismo amor con que lo juró: ¿qué les dice ahora a sus hijos?',en:'With the same love she swore it with: what does she say to her children now?'},
      [['Ülkantupe','que canten','let them sing'],['Ülkantulayay','no cantarán','they will not sing'],['Ülkantuan','cantaré (yo)','I will sing']],'Ülkantupe',
      {Ülkantulayay:['Eso es el juramento mismo. Lo que lo contesta va en -pe: «que canten».','That is the oath itself. What answers it goes in -pe: "let them sing".'],Ülkantuan:['-an es «yo cantaré»: eso es de Rayen. Pewenray les habla a sus hijos, y ellos son los que cantan: -pe.','-an is "I will sing": that is Rayen\'s. Pewenray is speaking about her children, and they are the ones who sing: -pe.'],_:['Piénsalo otra vez.','Think again.']},
      ()=>say([L('Pewenray',nmHalfAns(NMO1,1),'Que canten mis hijos.','Let my children sing.'),
          N('Lo dice despacio, con la misma voz con que lo juró. Kallfükura, en la puerta, suelta el aire como si lo hubiera tenido guardado desde el otoño. Y tararea.','She says it slowly, in the same voice she swore it with. Kallfükura, in the doorway, lets out his breath as if he had been holding it since autumn. And he hums.'),
          DOGN('Kallfütrewa salta y atrapa algo en el aire con la boca, con mucho cuidado, como quien agarra un pájaro. Te lo trae.','Kallfütrewa leaps and catches something in the air with his mouth, very carefully, as one catches a bird. He brings it to you.')],
        ()=>nmGainHalf(NMO1,1,()=>{F.nm_c1_done=1;persist();
          say([N('«La otra mitad», canta tu kuku, «"ka ñi pu püñeñ ñi pu püñeñ", los hijos de los hijos... está en otro año, más adelante. Ngoymalchefe se fue detrás de ella. Ya la voy a oír.»','"The other half," your kuku sings, "\'ka ñi pu püñeñ ñi pu püñeñ\', the children\'s children... is in another year, further on. Ngoymalchefe went after it. I will hear it soon."'),
            N('Afuera, al oeste de la loma, el mapu sigue abierto. Las otras mitades esperan, en el orden que tú quieras.','Outside, west of the slope, the land is still open. The other halves are waiting, in whatever order you like.'),
            L('','Ülkantupe tañi pu püñeñ.','Una mitad respondida.','One half answered.')])}))))})}

/* ---------- the task list and the guide ---------- */
NM_TASKS.push(F=>{if(!F.nm_c1_in)return [];const T=[];
  if(!F.nm_c1_lonko)T.push(['Pire lof',0,'Baja al lof de la nieve, al este de la loma. Busca a alguien que te explique qué pasa.','Go down to the lof in the snow, east of the slope. Find someone who can tell you what is wrong.']);
  else if(!F.nm_c1_pew)T.push(['Pewenray',0,'La ruka de la esquina, junto al telar.','The corner ruka, by the loom.']);
  else if(!F.nm_c1_papay)T.push(['Papay',0,'La papay que guardaba los cantos, en la ruka de al lado de Pewenray.','The papay who used to keep the songs, in the ruka next to Pewenray\'s.']);
  else if(!F.nm_c1_boss)T.push(['Pire lolo',0,'Al norte del lof, por el campo de piedras: la cueva de la nieve. Trae los cantos de vuelta.','North of the lof, across the field of stones: the snow cave. Bring the songs back.']);
  else if(!F.nm_c1_done)T.push(['Pewenray',0,F.nm_c1_rayen?'Los cantos volvieron. Vuelve a la ruka de Pewenray.':'Los cantos volvieron. Rayen quería decirte algo, en la ruka de Pewenray.',F.nm_c1_rayen?'The songs are back. Go back to Pewenray\'s ruka.':'The songs are back. Rayen wanted to tell you something, in Pewenray\'s ruka.']);
  if(F.nm_c1_pew)T.push(['Rayen',F.nm_c1_rayen,'La hija de Pewenray quiere decir que va a cantar, y no sabe cómo.','Pewenray\'s daughter wants to say she will sing, and does not know how.']);
  if(F.nm_c1_lonko)T.push(['Pichikeche',F.nm_c1_kids,'Los dos niños que juegan en silencio, abajo en el lof.','The two children playing in silence, at the bottom of the lof.']);
  if(F.nm_c1_lonko)T.push(['Witral',F.nm_c1_weave,'La tejedora que teje en silencio, junto a la ruka de Pewenray.','The weaver weaving in silence, by Pewenray\'s ruka.']);
  return T});
NM_GUIDE.push(F=>{if(!F.nm_c1_in||F.nm_c1_done)return undefined;
  if(!F.nm_c1_lonko)return{map:'n1_lof',q:'Pire lof',es:'El lonko camina por el lof.',en:'The lonko is walking through the lof.'};
  if(!F.nm_c1_pew)return{map:'n1_ruka1',q:'Pewenray',es:'La ruka de la esquina.',en:'The corner ruka.'};
  if(!F.nm_c1_papay)return{map:'n1_ruka2',q:'Papay',es:'La ruka de la papay.',en:'The papay\'s ruka.'};
  if(!F.nm_c1_boss){if(/^n1_lolo|^n1_den/.test(CUR))return{map:'n1_den',q:'Pire lolo',es:'Abajo, en el fondo de la cueva.',en:'Down, at the bottom of the cave.'};
    if(CUR==='n1_kura')return{map:'n1_lolo1',q:'Pire lolo',es:'La boca de la cueva, entre las rocas.',en:'The cave mouth, among the rocks.'};return{map:'n1_kura',q:'Pire lolo',es:'Al norte del lof.',en:'North of the lof.'}}
  return{map:'n1_ruka1',q:'Pewenray',es:'La ruka de Pewenray.',en:'Pewenray\'s ruka.'}});
NM_GUIDE.push(F=>F.nm_c1_done?(CUR==='nm_rupu'?null:{map:'n1_winkul',q:'Tripantu rüpü',es:'El anillo de la loma, al oeste.',en:'The ring on the slope, to the west.'}):undefined);

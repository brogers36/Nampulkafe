/* ============================================================
   ÑAMPULKAFE · KACHILLA LELFÜN: the first half of Nütramkalayay ("they will not talk together"), in the past. (Dec 22)
   No cave and no boss, on purpose: every half is a different kind of story. Here a mother and her two sons have not spoken since
   the sowing. You carry their words from one to another across the land, and report them with
   reportative pi: the other person's words, then pi, and who said them. At the end the four of you sit down and the talk has to be
   kept alive against the oath, which here has no body: it is the silence itself, and it comes in every time someone closes a sentence.
   Also here: the four wekufü of the open world and its three songs (one tune, three times). New Mapudungun: docs/review.md.
   ============================================================ */

/* ---------- the four wekufü out in the world (art: tools/namfoes/foes.c, models 8 to 11) ----------
     n2esp  Kachuche         a scarecrow with its mouth sewn shut: answers a word only with a blow twice as hard, every third turn
     n2nie  Trukur challwa    a deep-sea fish of fog; its lamp looks like a lit house. It hides in the fog and bites harder from it
     n2tim  Papel wekufü      a rubber stamp that decides who may pass: stamps "no" on you, and that word costs you
     n2pan  Trafon komutuwe   a broken screen that never says anything: steals a turn's attention, and falls apart fast */
Object.assign(ET,{
  n2esp:{name:'kachuche',hp:18,atk:4,xp:15,gold:[8,11],bs:72},
  n2nie:{name:'trukur challwa',hp:20,atk:4,xp:16,gold:[8,12],bs:58,fly:true},
  n2tim:{name:'papel wekufü',hp:19,atk:4,xp:16,gold:[10,14],bs:60},
  n2pan:{name:'trafon komutuwe',hp:17,atk:5,xp:17,gold:[11,15],bs:64}});
if(typeof KY_HABIT!=='undefined')Object.assign(KY_HABIT,{n2esp:{r:'trana',pre:'Kürüf mew ',es:'Con el viento suele caerse.',en:'In the wind it usually falls.'},
  n2nie:{r:'küpa',pre:'Trukur mew ',es:'Con la niebla suele venir.',en:'With the fog it usually comes.'},n2tim:{r:'wirintuku',pre:'Papel mew ',es:'Suele anotar en papeles.',en:'It usually writes on papers.'},
  n2pan:{r:'dungu',pre:'Pun mew ',es:'De noche suele hablar.',en:'At night it usually talks.'}});
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const t=e&&e.t;if(!t||!/^n2/.test(t))return _ea.apply(this,arguments);
  const s2=(es,en)=>{fx.push(e.label+' '+es);fxe.push(e.label+' '+en)};e.nk=(e.nk||0)+1;
  if(t==='n2esp'){if(e.nk%3===0){hitP(e,1.6,{es:' suelta de golpe todo lo que no puede decir',en:' lets out all at once everything it cannot say'});hitsFx.push(()=>B.shake=8);return true}return false}
  if(t==='n2nie'){if(e.wind){e.wind=0;hitP(e,1.7,{es:' sale de la niebla con la boca abierta',en:' comes out of the fog with its mouth open'});hitsFx.push(()=>B.shake=8);return true}
    if(e.nk%3===2){e.wind=1;s2('apaga su farol y se deshace en la niebla. Va a salir de golpe: cúbrete.','puts out its lamp and melts into the fog. It is about to come out all at once: cover yourself.');return true}return false}
  if(t==='n2tim'){if(e.nk%3===2){const had=(S.sp||0)>0;if(had)S.sp--;hitP(e,.9,{es:' te estampa un «NO» en la frente'+(had?' (−✦)':''),en:' stamps a "NO" on your forehead'+(had?' (−✦)':'')});hitsFx.push(()=>{B.shake=6;if(had){pop(60,30,'−✦','#c0b8ff')}});return true}return false}
  if(t==='n2pan'){if(e.nk%4===0&&e.hp<e.max){const h=Math.min(4,e.max-e.hp);e.hp+=h;s2('cambia de canal y se repone (+'+h+'). No dijo nada, otra vez.','changes the channel and recovers (+'+h+'). It said nothing, again.');return true}return false}
  return false}}

/* ---------- one tune, three times ---------- */
(function(){const j=a=>a.join(' | '),rep=(s,n)=>Array(n).fill(s).join(' | '),S0=o=>mkSong(o),up=n=>n.replace(/\d/,d=>+d+1);
  const ME=['D5 - - A5 - - G5 -','F5 - G5 - D5 - - -','C5 - - G5 - - F5 -','E5 - F5 - C5 - - -','G4 - - B4 - - D5 -','G5 - F5 - D5 - - -','E5 - C5 - D5 - E5 -','A4 - - - - - - -',
            'D5 - - A5 - - C6 -','D6 - C6 - A5 - - -','C6 - - G5 - - A5 -','G5 - F5 - E5 - C5 -','D5 - F5 - G5 - A5 -','C6 - A5 - G5 - F5 -','E5 - - G5 - E5 C5 -','D5 - - - - - . .'];
  const K=['D','D','C','C','G','G','C','A','D','D','C','C','D','F','C','D'],T3={D:['D3','A3','F4'],C:['C3','G3','E4'],G:['G2','D3','B3'],A:['A2','E3','C4'],F:['F2','C3','A3']};
  const six=b=>{const q=b.split(' '),o=['-','-','-','-','-','-'],m={0:0,2:2,3:2,4:3,5:4,6:5};q.forEach((x,i)=>{if(x!=='-'&&m[i]!==undefined)o[m[i]]=x});return o.join(' ')};
  /* the past: in six, trutruka far off, kultrun underneath */
  SONGS.nmWk=S0({bpm:104,loop:1,ch:[{w:'triangle',v:.56,t:j(ME.map(six))},{w:'square',v:.028,t:j(K.map(k=>[T3[k][1],T3[k][2],T3[k][1],T3[k][2],up(T3[k][0]),T3[k][2]].join(' ')))},{w:'triangle',v:.4,t:j(K.map(k=>T3[k][0]+' - - '+T3[k][1]+' - -'))},
    {w:'trut',v:.045,t:j(K.map((k,i)=>i%8===7?'D4 - - A4 - -':'. . . . . .'))},{d:1,v:.4,t:'K . u K . u'},{d:1,v:.28,t:'. . . j . .'}]});
  /* now: in four, walking pace, a plucked guitar */
  SONGS.nmWf=S0({bpm:108,loop:1,ch:[{w:'square',v:.075,t:j(ME)},{w:'triangle',v:.2,t:j(ME)},{w:'triangle',v:.13,t:j(K.map(k=>{const a=T3[k];return [a[1],a[2],up(a[0]),a[2],a[1],a[2],up(a[0]),a[2]].join(' ')}))},{w:'triangle',v:.46,t:j(K.map(k=>T3[k][0]+' - - '+T3[k][0]+' '+T3[k][1]+' - - .'))},
    {d:1,v:.34,t:'K . . K u . K .'},{d:1,v:.3,t:'. . s . . . s .'},{d:1,v:.12,t:'h . h h h . h h'}]});
  /* what has not come yet: the tune with holes in it, and something answering late */
  const ho=ME.map((b,i)=>i%4===1||i===6||i===11?'. . . . . . . .':b),ec=['. . . . . . . .'].concat(ho.slice(0,15)).map(b=>b);
  SONGS.nmWz=S0({bpm:84,loop:1,ch:[{w:'sine',v:.3,t:j(ho)},{w:'sine',v:.09,t:j(ec.map(b=>b.replace(/([A-G]b?#?)(\d)/g,(m,a,q)=>a+(+q+1))))},{w:'sawtooth',v:.03,t:j(K.map(k=>T3[k][0]+' - - - - - - -'))},{w:'triangle',v:.4,t:j(K.map(k=>T3[k][0]+' - - - . . '+T3[k][0]+' .'))},
    {w:'square',v:.016,t:j(K.map((k,i)=>i%2?'. . '+T3[k][2]+' . '+up(T3[k][1])+' . '+T3[k][2]+' .':'. . . . . . '+up(T3[k][2])+' .'))},{d:1,v:.24,t:'K . . . . . K .'},{d:1,v:.12,t:j(['. . h . . h . h','. . h . . . . .'])}]});
})();

/* ---------- the family of the wheat ---------- */
const NKO=()=>NM_OATHS.find(O=>O.k==='nut'),NKP={nuke:[41,37],ant:[19,56],pay:[43,61]};
MAPS.nw_k.ents.push(
  {id:'nk_nuke',kind:'npc',look:'nuke',fem:1,x:41,y:37,dir:'left',fixed:1,talk:()=>nkNuke(),bub:['...']},
  {id:'nk_ant',kind:'npc',look:'antuman',x:19,y:56,dir:'left',fixed:1,when:()=>!nkBoth(),talk:()=>nkAnt(),bub:['...']},
  {id:'nk_pay',kind:'npc',look:'payllalef',x:43,y:61,dir:'down',fixed:1,when:()=>!nkBoth(),talk:()=>nkPay(),bub:['...']},
  {id:'nk_ant2',kind:'npc',look:'antuman',x:40,y:36,dir:'down',fixed:1,when:()=>nkBoth(),talk:()=>nkAnt(),bub:['Ka chem?']},
  {id:'nk_pay2',kind:'npc',look:'payllalef',x:40,y:38,dir:'up',fixed:1,when:()=>nkBoth(),talk:()=>nkPay(),bub:['Eymi kay?']});
const nkBoth=()=>!!S.flags.nk_3;
function nkWhere(){const F=S.flags;if(!F.nk_1||F.nk_3)return NKP.nuke;return F.nk_2?NKP.pay:NKP.ant}
/* the first time you come near */
function nkSmell(){sfx('lvl');say([DOGN('Kallfütrewa baja la cola. Hay trigo maduro hasta donde alcanza la vista, y nadie lo está cosechando.','Kallfütrewa lowers his tail. There is ripe wheat as far as you can see, and nobody is harvesting it.'),
  L('',nmHalfLine(NKO(),1),'No tiene boca ni cuerpo. Es el silencio entre las espigas: «no conversarán mis hijos».','It has no mouth and no body. It is the silence between the ears of wheat: "my children will not talk together".'),
  KUKU('Dungu müten.','Solo palabras, esta vez.','Only words, this time.'),
  N('«Aquí no hay a quién pegarle», canta tu kuku. «Busca a la madre, junto al camino.»','"There is nobody here to fight," your kuku sings. "Look for the mother, by the road."')])}
/* the reportative use of pi (Brandon, Dec 22): it marks that you are passing on what somebody else said. Told apart from the plain verb
   pi- 'say' (pin, pimi: the speaker or the listener does the saying) */
const NKPI={es:'Este pi es reportativo: avisa que las palabras no son tuyas, que estás contando lo que dijo otra persona. Van primero sus palabras; después, pi y quién las dijo.',
  en:'This pi is reportative: it lets the listener know that the words are not yours, that you are reporting what someone else said. Their words go first; then pi, and who said them.'};
const nkPiCard=then=>say([L('','«...» pi','Reportativo: «...», dice / dijo (otra persona).','Reportative: "...", he or she says / said (someone else).'),N(NKPI.es,NKPI.en),
  N('Pi- también es el verbo «decir», con cualquier persona: pin, «yo digo»; pimi, «tú dices». Aquí lo usas para llevar palabras ajenas.','Pi- is also the plain verb "say", with any person: pin, "I say"; pimi, "you say". Here you are using it to carry someone else\'s words.')],then);
function nkNuke(){const F=S.flags;
  if(nmHas('nut',1))return say([L('Ñuke','Nütramkakeiñ, rumel.','Conversamos, siempre.','We talk, always.'),N('Los tres cosechan, y no se callan ni para respirar.','The three of them are harvesting, and they do not stop talking even to breathe.')]);
  if(F.nk_3)return nkGather();
  if(F.nk_1)return say([N(F.nk_2?'«Mi hijo menor vive al sur, pasado el lof grande del camino. Es el más terco.»':'«Mi hijo mayor se fue a la costa, al suroeste, donde las dos rukas miran el agua.»',F.nk_2?'"My younger son lives to the south, past the big lof on the road. He is the stubborn one."':'"My older son went to the coast, to the southwest, where the two rukas look at the water."')]);
  say([N('Una mujer mira el trigo desde el borde del camino. La hoz le cuelga de la mano, sin usar.','A woman looks at the wheat from the edge of the road. The sickle hangs from her hand, unused.'),
    N('«Mis dos hijos no se hablan desde la siembra. Ni entre ellos, ni conmigo. Nadie se acuerda de qué fue. Y este trigo no lo cosecha una sola.»','"My two sons have not spoken since the sowing. Not to each other, not to me. Nobody remembers what it was about. And one woman cannot harvest this wheat."'),
    N('«Yo les hablaría, pero abro la boca y no me sale nada. Lleva tú mis palabras.»','"I would talk to them, but I open my mouth and nothing comes. You carry my words."'),
    L('Ñuke','Küpape.','Que venga.','Let him come.'),
    N('«Eso nomás. Díselo a Antümañ, el mayor. Está en la costa, al suroeste. Pero díselo bien: que sepa que viene de mí, no de ti.»','"Just that. Tell it to Antümañ, the older one. He is on the coast, to the southwest. But say it properly: let him know that it comes from me, not from you."')],
    ()=>nkPiCard(()=>{F.nk_1=1;S.nwT=NW_HALF.findIndex(H=>H.k==='nut'&&H.h===1);persist();sfx('ok')}))}
function nkAnt(){const F=S.flags;
  if(nmHas('nut',1))return say([L('Antümañ','Ka chem?','¿Y qué más?','And what else?'),N('Antümañ corta trigo y le cuenta a su hermano una historia de pesca que ya va por la tercera ballena.','Antümañ cuts wheat and tells his brother a fishing story that is already on its third whale.')]);
  if(F.nk_3)return say([N('Antümañ mira el trigo. No mira a su hermano. Habla con la madre: ella tiene que empezar.','Antümañ looks at the wheat. He does not look at his brother. Talk to the mother: she has to begin.')]);
  if(F.nk_2)return say([L('Antümañ','Amuan.','Iré.','I will go.'),N('«Eso díselo a él. Está al este, junto al camino del sur.»','"Tell him that. He is to the east, by the southern road."')]);
  if(!F.nk_1)return say([N('Un hombre remienda una red, de espaldas a ti. No contesta el saludo.','A man mends a net with his back to you. He does not answer your greeting.')]);
  say([N('Un hombre remienda una red. Le dices que vienes del trigal, y las manos se le quedan quietas. Ahora, las palabras de su madre.','A man is mending a net. You tell him you come from the wheat field, and his hands go still. Now, his mother\'s words.')],
    ()=>kyAsk3({m:'Tami ñuke: «Küpape.»',es:'Dile a Antümañ lo que dijo su madre.',en:'Tell Antümañ what his mother said.'},
      [['«Küpape» pi tami ñuke.','«Que venga», dice tu mamá.','"Let him come," says your mother.'],['«Küpape» pi tami püñeñ.','«Que venga», dice tu hijo (de una madre).','"Let him come," says your child (a mother\'s).'],['«Küpan» pi tami ñuke.','«Vine», dice tu mamá.','"I came," says your mother.']],'«Küpape» pi tami ñuke.',
      {'«Küpape» pi tami püñeñ.':['Püñeñ es el hijo o la hija de una mujer. Para él, ella es ñuke.','Püñeñ is a woman\'s child. To him, she is ñuke.'],'«Küpan» pi tami ñuke.':['Küpan es «vine» o «vengo». Ella no vino: pidió que él venga, küpape. Reporta lo que ella dijo.','Küpan is "I came". She did not come: she asked that he come, küpape. Report what she said.'],_:NKPI},
      ()=>say([L(S.name,'«Küpape» pi tami ñuke.','«Que venga», dice tu mamá.','"Let him come," says your mother.'),
        N('Antümañ se demora. La red se le resbala de las rodillas.','Antümañ takes a while. The net slides off his knees.'),
        L('Antümañ','Amuan.','Iré.','I will go.'),
        N('«Pero si mi hermano no va, no voy. Dile a Payllalef lo que te dije. Está al este, junto al camino que baja al sur. Y díselo como lo dije yo, no como te parezca a ti.»','"But if my brother does not go, I do not go. Tell Payllalef what I told you. He is to the east, by the road that goes down to the south. And say it the way I said it, not the way it seems to you."')],
        ()=>{F.nk_2=1;persist();sfx('lvl')})))}
function nkPay(){const F=S.flags;
  if(nmHas('nut',1))return say([L('Payllalef','Eymi kay?','¿Y tú?','And you?'),N('Payllalef te pregunta por tu casa, por tu kuku, por el perro, y otra vez por el perro.','Payllalef asks you about your home, about your kuku, about the dog, and about the dog again.')]);
  if(F.nk_3)return say([N('Payllalef tiene los brazos cruzados. Pero vino. Habla con la madre.','Payllalef has his arms crossed. But he came. Talk to the mother.')]);
  if(!F.nk_2)return say([N('Un joven parte leña con más fuerza de la que hace falta. «Si te manda mi hermano, no estoy.»','A young man splits wood harder than he needs to. "If my brother sent you, I am not here."')]);
  say([N('Un joven parte leña con más fuerza de la que hace falta. Le nombras a su hermano y el hacha se queda en el aire.','A young man splits wood harder than he needs to. You name his brother and the axe stops in the air.')],
    ()=>kyAsk3({m:'Antümañ: «Amuan.»',es:'Dile a Payllalef lo que dijo su hermano.',en:'Tell Payllalef what his brother said.'},
      [['«Amuan» pi tami peñi.','«Iré», dice tu hermano.','"I will go," says your brother.'],['«Amuay» pi tami peñi.','«Irá», dice tu hermano.','"He will go," says your brother.'],['«Amuan» pin tami peñi.','«Iré», digo tu hermano.','"I will go," I say your brother.']],'«Amuan» pi tami peñi.',
      {'«Amuay» pi tami peñi.':['En español a veces cambiamos la persona («dice que irá»). Con el pi reportativo van las palabras de él, dichas desde él: amuan, «iré». Con amuay, Payllalef pensaría que va otro.','In English we often change the person ("he says he will go"). With reportative pi you give his words, said from his side: amuan, "I will go". With amuay, Payllalef would think someone else is going.'],
       '«Amuan» pin tami peñi.':['Pin es «yo digo», y entonces las palabras serían tuyas. Estás reportando las de él: pi.','Pin is "I say", and then the words would be yours. You are reporting his: pi.'],_:NKPI},
      ()=>say([L(S.name,'«Amuan» pi tami peñi.','«Iré», dice tu hermano.','"I will go," says your brother.'),
        N('«¿Así lo dijo? ¿Amuan? ¿Él?» Payllalef deja el hacha. Trata de reírse y no le sale.','"He said it like that? Amuan? Him?" Payllalef puts the axe down. He tries to laugh and it does not come out.'),
        L('Payllalef','Feley. Iñche ka amuan.','Está bien. Yo también iré.','All right. I will go too.'),
        N('Se echa la hoz al hombro y parte al norte sin esperarte. Vuelve al trigal: la madre los va a tener a los dos enfrente, y nadie sabe qué va a pasar.','He puts the sickle on his shoulder and sets off north without waiting for you. Go back to the wheat field: the mother is about to have both of them in front of her, and nobody knows what will happen.')],
        ()=>{F.nk_3=1;persist();sfx('lvl');loadMap('nw_k',P.x,P.y)})))}
/* the gathering: three times someone closes the talk and three times you open it again. NKQ is how thick the silence is (0 to 1) */
let NKQ=null;
{const _dm=drawMainMarks;drawMainMarks=function(c){const r=_dm.apply(this,arguments);if(NKQ){NKQ.v+=(NKQ.to-NKQ.v)*.03;const v=NKQ.v,X=LW/2,Y=VY+VH/2,R1=LW*(.62-.42*v);c.save();const g=c.createRadialGradient(X,Y,R1*.35,X,Y,R1);g.addColorStop(0,'rgba(40,42,52,'+(v*.15)+')');g.addColorStop(1,'rgba(40,42,52,'+Math.min(.93,.25+v*.8)+')');c.fillStyle=g;c.fillRect(0,0,LW,LH);
  c.fillStyle='rgba(170,176,190,'+(.35*v)+')';for(let i=0;i<40;i++){const a=(frame*.35+h2(i,1,9)*500)%500/500;c.fillRect(Math.round(h2(i,2,9)*LW),Math.round(a*LH),1,2)}c.restore()}return r}}
function nkGather(){const F=S.flags,O=NKO();NKQ={v:0,to:.55};playSong('nmLofG');
  const Q=(v)=>{NKQ.to=v};
  const ask=(line,q,opts,ok,why,done)=>say(line,()=>{const w={};for(const k in why)w[k]=why[k];kyAsk3(q,opts,ok,w,done)});
  ask([N('Los dos hermanos llegaron. Están a tres pasos uno del otro y miran cada uno para su lado. El viento se calla. Las espigas se callan.','The two brothers have come. They stand three steps apart, each one looking his own way. The wind goes quiet. The wheat goes quiet.'),
      N('El juramento no tiene cuerpo: es este silencio, y se está cerrando. Entra cada vez que alguien termina una frase y nadie la sigue. No dejes que se corte.','The oath has no body: it is this silence, and it is closing in. It gets in every time someone ends a sentence and nobody carries it on. Do not let the talk break.'),
      L('Ñuke','Chumleymün?','¿Cómo están?','How are you both?'),N('Antümañ abre la boca y te mira. Sóplale algo que deje la puerta abierta.','Antümañ opens his mouth and looks at you. Whisper him something that leaves the door open.')],
    {m:'Chumleymün?',es:'¿Qué respuesta sigue la conversación?',en:'Which answer keeps the talk going?'},
    [['Kümelen. Eymi kay?','Estoy bien. ¿Y tú?','I am well. And you?'],['Kümelen.','Estoy bien.','I am well.'],['Amutuan.','Me voy.','I am leaving.']],'Kümelen. Eymi kay?',
    {'Kümelen.':['Está bien dicho, y cierra la puerta: nadie tiene nada que contestar. El silencio se acerca. Devuelve la pregunta: Eymi kay?','It is correct, and it shuts the door: nobody has anything to answer. The silence comes closer. Give the question back: Eymi kay?'],'Amutuan.':['Amutuan es «me voy a mi casa». El silencio se alegra.','Amutuan is "I am going home". The silence is delighted.'],_:['Sigue la conversación.','Keep the talk going.']},
    ()=>{Q(.42);ask([L('Antümañ','Kümelen. Eymi kay?','Estoy bien. ¿Y tú?','I am well. And you?'),L('Ñuke','Kümelen, fewla.','Estoy bien, ahora.','I am well, now.'),
        N('Una espiga se mueve. Entonces Payllalef dice algo entre dientes, mirando al suelo, y no se le entiende.','One ear of wheat stirs. Then Payllalef says something between his teeth, looking at the ground, and nobody catches it.')],
      {m:'...',es:'Nadie oyó. ¿Qué le dices a Payllalef?',en:'Nobody heard. What do you say to Payllalef?'},
      [['Chem pimi?','¿Qué dijiste?','What did you say?'],['Chem pin?','¿Qué dije?','What did I say?'],['Dungukilnge!','¡No hables!','Do not speak!']],'Chem pimi?',
      {'Chem pin?':['Pin es «yo dije». Le preguntas a él: pi-mi.','Pin is "I said". You are asking him: pi-mi.'],'Dungukilnge!':['Eso es lo que quiere el juramento.','That is just what the oath wants.'],_:['Pregúntale qué dijo.','Ask him what he said.']},
      ()=>{Q(.28);ask([L(S.name,'Chem pimi?','¿Qué dijiste?','What did you say?'),N('Payllalef levanta la cabeza. «Dije que la semilla era mía. Que por eso fue. Por un saco de semilla.» Se oye él mismo, y se le pone roja la cara.','Payllalef raises his head. "I said the seed was mine. That that was why. A sack of seed." He hears himself, and his face goes red.'),
          L('Antümañ','Feley.','Así es.','So it is.'),N('Feley: así es, y ya está. El silencio da un salto hacia adelante. ¡Rápido!','Feley: so it is, and that is that. The silence leaps forward. Quick!')],
        {m:'Feley.',es:'La conversación se está cerrando. Ábrela.',en:'The talk is closing. Open it.'},
        [['Ka chem?','¿Y qué más?','And what else?'],['Fey müten.','Eso nomás.','That is all.'],['Feley.','Así es.','So it is.']],'Ka chem?',
        {'Fey müten.':['Fey müten cierra: «eso es todo». El silencio ya te roza la manga.','Fey müten closes things: "that is all". The silence is already brushing your sleeve.'],'Feley.':['Dos veces feley, y se acabó la conversación. Pide más: Ka chem?','Feley twice, and the talk is over. Ask for more: Ka chem?'],_:['Pide más.','Ask for more.']},
        ()=>{Q(.12);say([L(S.name,'Ka chem?','¿Y qué más?','And what else?'),
            N('Hay más. Había mucho más. Antümañ cuenta que la semilla se le mojó y le dio vergüenza decirlo. Payllalef cuenta que él ya sabía. La madre cuenta que ella también, y se tapa la boca, y los tres se ríen.','There is more. There was a lot more. Antümañ tells how the seed got wet and he was ashamed to say so. Payllalef tells that he already knew. The mother tells that she did too, and covers her mouth, and the three of them laugh.'),
            N('El silencio queda del tamaño de una piedra, en medio del camino. La madre lo mira. Le toca a ella.','The silence is now the size of a stone, in the middle of the road. The mother looks at it. It is her turn.')],
          ()=>kyAsk3({m:'___ tañi pu püñeñ.',es:'La madre deshace el juramento: «Que conversen mis hijos».',en:'The mother undoes the oath: "Let my children talk together".'},
            [['Nütramkape','que conversen','let them talk'],['Nütramkakilpe','que no conversen','let them not talk'],['Nütramkalayay','no conversarán','they will not talk']],'Nütramkape',
            {Nütramkakilpe:['-ki-l-pe es «que no». Ella quiere que sí: -pe solo.','-ki-l-pe is "let them not". She wants them to: just -pe.'],Nütramkalayay:['Ese es el juramento mismo. La piedra crece un poco.','That is the oath itself. The stone grows a little.'],_:['Un deseo: -pe.','A wish: -pe.']},
            ()=>{Q(0);sfx('cast');fade=10;say([L('Ñuke','Nütramkape tañi pu püñeñ.','Que conversen mis hijos.','Let my children talk together.'),
                N('La piedra se parte, y lo que sale de adentro es ruido: viento, espigas, tres personas hablando a la vez.','The stone splits, and what comes out of it is noise: wind, ears of wheat, three people talking at once.')],
              ()=>nmGainHalf(O,1,()=>{NKQ=null;S.items.kofke=(S.items.kofke||0)+3;S.gold+=60;F.nk_done=1;persist();playSong('nmLof');
                say([N('Te dan tres kofke del primer trigo y 60 ngülliw. Payllalef te pregunta de dónde vienes, y después de dónde viene el perro, y no hay forma de irse.','They give you three kofke from the first wheat and 60 ngülliw. Payllalef asks you where you come from, and then where the dog comes from, and there is no way to leave.'),
                  KUKU('Feymew nütramkakey pu che.','Por eso conversa la gente.','That is why people talk.')],()=>{S.nwT=null;persist();setTimeout(()=>{if(mode==='map')playSong(M.song)},9000)})}))})) })})})}
NM_TASKS.push(F=>{const i=NW_HALF.findIndex(H=>H.k==='nut'&&H.h===1);if(!F['nw_h'+i]&&!F.nk_1)return [];if(nmHas('nut',1))return [['Kachilla lelfün',1,'La madre y sus dos hijos volvieron a hablarse.','The mother and her two sons are talking again.']];
  return [!F.nk_1?['Kachilla lelfün',0,'Habla con la mujer que mira el trigo, junto al camino.','Talk to the woman looking at the wheat, by the road.']:!F.nk_2?['Kachilla lelfün',0,'Llévale a Antümañ, en la costa, las palabras de su madre: «Küpape».','Take Antümañ, on the coast, his mother\'s words: "Küpape".']:!F.nk_3?['Kachilla lelfün',0,'Llévale a Payllalef, junto al camino del sur, las palabras de su hermano: «Amuan».','Take Payllalef, by the southern road, his brother\'s words: "Amuan".']:['Kachilla lelfün',0,'Los dos hermanos fueron al trigal. Habla con la madre.','Both brothers have gone to the wheat field. Talk to the mother.']]});

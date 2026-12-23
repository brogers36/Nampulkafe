/* ============================================================
   THE CHASE THROUGH SANTIAGO (Dec 13). Brandon: "when they get to Santiago, they need to actually confront Ngoymalchefe
   before he raises the tower. Also, let's expand Santiago, maybe have them have mini fights with different Ngoymalchefe
   forms as it runs from them and throws obstacles at them and threatens people to gain time. Santiago should also have
   cyberpunk theme music."
   Four districts now, all the neon city of src/kuycyber.js, built on Game 1's Santiago streets:
     kf_stgo   the plaza: he comes down and speaks with Kallfüray's voice; the first form (the white of the signs)
     kf_calle  the avenue: he flings blank signs down the pavement, walls the street with them, cages a boy; the second form (a swarm of lights)
     (kf_metro, kf_m1: the metro, src/kuymetro.js: Fütra Ngoymalchefe itself, wounded, as it was at the end of Kewün)
     kf_feria  the market: more signs, another wall, a woman caged at her stall; the third form (a veil)
     kf_torres between the blocks: cornered, he does not fight: he opens the street and raises the tower. The climb starts here.
   - each form is beaten, not ended: it comes apart and runs east; the way on opens when it has run
   - the walls of signs are grammar doors: each shows what he says you will NOT do, and opens to the same verb said as what you WILL do
   - the caged people are freed by speaking to THEM (kelluaeyu, tripapange), never to him; stopping costs nothing but
     the story's time: he is farther off each time. Those you freed come and stand behind you at the end.
   - the flung signs cost half a heart (never the last) and shove you a step back; they stop once that district's form has run
   - music: kfCyber on the streets, kfChase in the three fights
   New Mapudungun here is mine and unverified (docs/review.md): Dunguan, Dungulayaymi, Amulayaymu, Amuayu, kellulayaeyu, tripange/konpange as wrong answers, Chaltu.
   ============================================================ */
/* ---- music: sixteen steps to the bar; E minor, C, A minor, B ---- */
{const j=a=>a.join(' | '),rep=(s,n)=>Array(n).fill(s).join(' '),CH=[['E2','E3',['E4','G4','B4','E5'],'B4'],['C2','C3',['C4','E4','G4','C5'],'G4'],['A1','A2',['A3','C4','E4','A4'],'E4'],['B1','B2',['B3','D#4','F#4','B4'],'F#4']];
  const pump=j(CH.map(c=>[c[0],'.',c[0],'.',c[0],'.',c[0],'.',c[0],'.',c[0],'.',c[0],'.',c[1],'.'].join(' ')));
  const drive=j(CH.map(c=>[c[0],c[0],c[1],c[0],c[0],c[0],c[1],c[0],c[0],c[0],c[1],c[0],c[0],c[1],c[0],c[1]].join(' ')));
  const arp=j(CH.map(c=>rep(c[2].join(' '),4))),arp2=j(CH.map(c=>rep([c[2][3],c[2][1],c[2][2],c[2][0]].join(' '),4)));
  const pad=j(CH.map(c=>c[3]+' '+rep('-',15))),R4=j(Array(4).fill(rep('.',16)));
  const LEAD='B5 - - - - - G5 - A5 - - - B5 - - - | E6 - - - - - D6 - C6 - - - - - - - | C6 - - - B5 - A5 - - - E5 - - - - - | F#5 - - - - - - - D#5 - - - F#5 - B5 -';
  const LEAD2='E6 - - - B5 - - - G5 - - - B5 - E6 - | G6 - - - E6 - - - C6 - - - E6 - - - | A5 - C6 - E6 - - - C6 - A5 - - - - - | B5 - - - D#6 - - - F#6 - - - - - - -';
  SONGS.kfCyber=mkSong({bpm:232,loop:1,ch:[
    {w:'sawtooth',v:.075,t:pump},{w:'square',v:.032,t:j([arp,arp2])},{w:'sine',v:.07,t:pad},{w:'triangle',v:.2,t:j([R4,LEAD])},
    {d:1,v:.5,t:'k . . . s . . . k . k . s . . .'},{d:1,v:.2,t:'h . h . h . h . h . h . h . h h'}]});
  SONGS.kfChase=mkSong({bpm:276,loop:1,ch:[
    {w:'sawtooth',v:.08,t:drive},{w:'square',v:.034,t:j([arp2,arp])},{w:'sine',v:.06,t:pad},{w:'triangle',v:.22,t:j([LEAD,LEAD2])},
    {d:1,v:.55,t:'k . . . s . k . k . k . s . s .'},{d:1,v:.2,t:'h h . h h h . h h h . h h h . h'}]})
  for(const n of ['kfCyber','kfChase'])for(const c of SONGS[n].ch)c.v=Math.min(.9,c.v*2.3)}   // measured against the game's battle song: these were a third as loud
/* ---- the three forms ---- */
Object.assign(ET,{
  ng_ad1:{name:'Ngoymalchefe',hp:120,atk:11,xp:220,gold:[90,90],boss:true,bs:104,spres:1,ngad:1},
  ng_ad2:{name:'Ngoymalchefe',hp:140,atk:12,xp:240,gold:[100,100],boss:true,bs:104,spres:1,ngad:2},
  ng_ad3:{name:'Ngoymalchefe',hp:160,atk:13,xp:260,gold:[110,110],boss:true,bs:104,spres:1,ngad:3}});
/* the three forms have their own Gemini art since Dec 15 (art/kuyfi/ng_ad*.png in src/kuyart.js); the first fog's forms, recoloured, were their stand-ins */
if(typeof KY_HABIT!=='undefined'){const h={r:'lef',pre:'',es:'Suele huir.',en:'It usually runs away.'};Object.assign(KY_HABIT,{ng_ad1:h,ng_ad2:h,ng_ad3:h})}
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};if(!T.ngad)return _ea.apply(this,arguments);
  e.nk=(e.nk||0)+1;
  if(T.ngad===1&&e.nk%3===0&&(S.sp||0)>0){S.sp--;fx.push('Los letreros se apagan un momento, y con ellos algo tuyo: te quita un newen.');fxe.push('The signs go dark for a moment, and something of yours with them: it takes one newen.');hitsFx.push(()=>sfx('bad'))}
  if(T.ngad===2){const k=3;S.hp=Math.max(1,S.hp-k);fx.push('El enjambre de luces te pica al pasar (−'+k+').');fxe.push('The swarm of lights stings you as it passes (−'+k+').');hitsFx.push(()=>pop(60,30,'-'+k,'#ff80d0'))}
  if(T.ngad===3&&e.nk%3===0&&e.hp<e.max){const h=Math.min(14,e.max-e.hp);e.hp+=h;fx.push('El velo se bebe el silencio de la feria y se cierra (+'+h+').');fxe.push('The veil drinks the market\'s silence and closes up (+'+h+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+h,'#80ff90')})}
  return _ea.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(party,o){if(/^kf_/.test(CUR)&&!(o&&o.song))o=Object.assign({},o,{song:'kfChase'});return _sb.call(this,party,o)}}
/* ---- the districts ---- */
const KN_NO=[N('La calle sigue, pero la luz violeta todavía está aquí. Primero hay que hacerla correr.','The street goes on, but the violet light is still here. First it has to be made to run.')];
const knCity=(src,o)=>{const S0=MAPS[src];return Object.assign({},S0,{region:'future',era:'future',fog:0,cyber:1,kuku:1,song:'kfCyber',rows:S0.rows.map(r=>r.replace(/[@VI]/g,',')),edges:{},doors:{},signs:{},chests:{},konew:{},stairs:undefined,
  bld:Object.fromEntries(Object.entries(S0.bld||{}).filter(([k,v])=>!v.mural).map(([k,v])=>[k,Object.assign({},v,{door:undefined})])),ents:[]},o)};
const knPut=(rows,x,y,ch)=>{rows[y]=rows[y].slice(0,x)+ch+rows[y].slice(x+1)};
const knWall=(rows,x,y0,y1,ky)=>{for(let y=y0;y<=y1;y++)knPut(rows,x,y,y===ky?'K':'w')};
const knGate=(no,yes,es,en,w1,w2)=>({gram:1,sign:1,q:L('Ngoymalchefe',no+'.','Una pared de letreros en blanco cierra la calle. En todos, la misma frase: «'+es[0]+'». Contéstale: «'+es[1]+'».','A wall of blank signs closes the street. On every one, the same phrase: "'+en[0]+'". Answer it: "'+en[1]+'".'),
  opts:[{m:yes,es:es[1],en:en[1],ok:1},{m:no,es:es[0],en:en[0]},{m:w1[0],es:w1[1],en:w1[2]},{m:w2[0],es:w2[1],en:w2[2]}]});
const knBoss=(t,flag,x,y,pre,post)=>({id:'kn_'+t,kind:'enemy',x,y,party:[t],fixed:1,boss:1,flag,pre,post});
const knRun=(es,en,to)=>()=>{persist();say([N(es,en),L('Kuku','Amuayu!','¡Vamos, los dos!','Let\'s go, the two of us!'),N(to[0],to[1])])};
function knFree(n,name,ask,opts,ok,why,word){const F=S.flags;
  if(F['kn_h'+n])return say([L(name,word[0],word[1],word[2]),N('Es la única palabra que tiene. La dice otra vez, despacio, para no perderla.','It is the only word they have. They say it again, slowly, so as not to lose it.')]);
  say([N(n===1?'Un niño dentro de una jaula de luz. Cada vez que das un paso, la jaula se aprieta. En el letrero de encima se escribe sola una frase: si te acercas más, le quito la última palabra que le queda.':'Una mujer en su puesto, dentro de una jaula de luz. No hay nombres en sus cajones: solo luz. En el letrero de encima: si te acercas más, le quito la última palabra que le queda.',n===1?'A boy inside a cage of light. Each time you take a step, the cage tightens. On the sign above, a phrase writes itself: come any closer and I take the last word he has left.':'A woman at her stall, inside a cage of light. There are no names on her crates: only light. On the sign above: come any closer and I take the last word she has left.'),
    N('«No le hables a eso», dice tu kuku. «Háblale a '+(n===1?'él':'ella')+'.»','"Do not speak to that," says your kuku. "Speak to '+(n===1?'him':'her')+'."')],()=>kyAsk(ask,opts,ok,why,()=>{F['kn_h'+n]=1;if(S.hp<maxHP()){S.hp=maxHP();sfx('heal')}persist();
      say([N('La jaula no se rompe: se queda sin nada que agarrar, y se apaga.','The cage does not break: it is left with nothing to hold, and goes out.'),L(name,word[0],word[1],word[2]),
        N('Y mientras tanto, la luz violeta ya va varias cuadras más allá. Para eso era la jaula.','And meanwhile the violet light is already several blocks on. That was what the cage was for.')])}))}
MAPS.kf_stgo=Object.assign(MAPS.kf_stgo,{kuku:1,song:'kfCyber',edges:{right:{to:'kf_calle',x:1,y:5,req:'kn1',reqMsg:KN_NO}},
  ents:MAPS.kf_stgo.ents.filter(e=>e.id!=='kf_kuku').concat([knBoss('ng_ad1','kn1',17,6,
    [N('De cerca no tiene cara ni cuerpo: es niebla con forma de persona, vestida con el blanco de los letreros. Habla, y la voz que sale es de mujer, vieja y cansada, y no es suya.','Up close it has no face and no body: it is fog in the shape of a person, dressed in the white of the signs. It speaks, and the voice that comes out is a woman\'s, old and tired, and not its own.'),
     L('Ngoymalchefe','Dungulayay.','No hablarán.','They will not speak.'),
     L('Kuku','Kallfüray ñi dungun...','La voz de Kallfüray...','Kallfüray\'s voice...'),
     N('En todos los letreros de la plaza aparece la misma palabra, la única escrita en toda la ciudad.','On every sign in the plaza the same word appears, the only one written in the whole city.'),
     L(S&&S.name||'','Dunguan!','¡Yo voy a hablar!','I will speak!')],
    knRun('No cae. Se deshace en letras blancas que no dicen nada, y las letras corren por los letreros, de uno a otro, hacia el oriente, por la avenida.','It does not fall. It comes apart into white letters that say nothing, and the letters run along the signs, from one to the next, east, down the avenue.',['La gente de la plaza ni levanta la vista.','The people in the plaza do not even look up.']))])});
{const r=MAPS.s_calle.rows.map(x=>x.replace(/[@VI]/g,','));knWall(r,18,2,7,5);knPut(r,17,7,'w');knPut(r,19,7,'w');
  MAPS.kf_calle=knCity('s_calle',{name:'Santiago · rüpü',g:{es:'Santiago, en otro tiempo: la avenida',en:'Santiago, in another time: the avenue'},rows:r,holo:[],hz:{flag:'kn2',rows:[[5,-1,.085,0],[6,-1,.07,9],[2,-1,.1,4]]},
    edges:{left:{to:'kf_stgo',x:34,y:4},right:{to:'kf_feria',x:1,y:7,req:'kn2',reqMsg:KN_NO}},
    konew:{'18,5':knGate('Dungulayaymi','Dunguan',['no hablarás','yo hablaré'],['you will not speak','I will speak'],['Dungulayan','no hablaré','I will not speak'],['Dunguy','habló','it spoke'])},
    ents:[{id:'kn_boy',kind:'npc',look:'walker',x:26,y:6,dir:'down',fixed:1,bub:['...'],talk:()=>knFree(1,'Pichi wentru',{m:'kellu___',es:'Al niño: «Yo te voy a ayudar.»',en:'To the boy: "I will help you."'},[['kelluaeyu','yo te ayudaré','I will help you'],['kelluaen','tú me ayudarás','you will help me'],['kellulayaeyu','no te ayudaré','I will not help you']],'kelluaeyu',
        {kelluaen:['Eso le pide ayuda a él. Eres tú quien lo ayuda: -aeyu.','That asks him for help. You are the one helping him: -aeyu.'],_:['Ese dice que no. Sácale el -la-.','That one says no. Take the -la- out.']},['Chaltu.','Gracias.','Thank you.'])},
      knBoss('ng_ad2','kn2',36,5,[N('Ahora es un enjambre: cientos de lucecitas rosadas que suben y bajan juntas, como pájaros, con un zumbido que casi son palabras.','Now it is a swarm: hundreds of small pink lights rising and falling together, like birds, with a hum that is almost words.'),
        L('Ngoymalchefe','Amulayaymu.','No irán, ustedes dos.','You two will not go.')],
        knRun('El enjambre se abre como una mano y se va por arriba de los techos, hacia la feria.','The swarm opens like a hand and goes off over the roofs, toward the market.',['Los letreros que tiraba se quedan donde cayeron, apagados.','The signs it was flinging lie where they fell, dark.']))]})}
{const r=MAPS.s_feria.rows.map(x=>x.replace(/[@VI]/g,','));knWall(r,14,3,13,7);
  MAPS.kf_feria=knCity('s_feria',{name:'Santiago · feria',g:{es:'Santiago, en otro tiempo: la feria',en:'Santiago, in another time: the market'},rows:r,holo:[[16,3,1]],hz:{flag:'kn3',rows:[[7,-1,.09,3],[9,-1,.075,11],[12,-1,.1,6]]},
    edges:{left:{to:'kf_calle',x:38,y:5}},   // the towers are reached only through the metro, after the tower has risen out of it
    konew:{'14,7':knGate('Amulayaymu','Amuayu',['no irán, ustedes dos','iremos, los dos'],['you two will not go','we two will go'],['Amuan','iré (yo, sin ella)','I will go (I, without her)'],['Amulayayu','no iremos, los dos','we two will not go'])},
    ents:[{id:'kn_domo',kind:'npc',look:'gatherer',fem:1,x:24,y:9,dir:'down',fixed:1,bub:['...'],talk:()=>knFree(2,'Domo',{m:'tripa___!',es:'A la mujer: «¡Sal, hacia acá!»',en:'To the woman: "Come out, this way!"'},[['tripapange','sal hacia acá','come out, this way'],['tripange','sal (para cualquier lado)','go out (any way)'],['konpange','entra hacia acá','come in, this way']],'tripapange',
        {tripange:['Sin -pa- sale para cualquier lado. Hacia ti: -pa-.','Without -pa- she goes out any way at all. Toward you: -pa-.'],_:['Ese la hace entrar. Tiene que salir: tripa-.','That one makes her come in. She has to come out: tripa-.']},['Chaltu.','Gracias.','Thank you.'])},
      Object.assign(knBoss('ng_ad3','kn3',36,8,[N('La tercera forma casi no se ve: un velo del color de la luz de los puestos, que se mueve cuando nadie lo mira.','The third form can hardly be seen: a veil the colour of the stalls\' light, that moves when no one is looking at it.'),
        L('Ngoymalchefe','Tukulpalayay.','No recordarán.','They will not remember.')],
        knRun('El velo se rasga de arriba abajo, y lo que queda se escurre por la boca del metro, escaleras abajo, como agua por un desagüe.','The veil tears from top to bottom, and what is left drains down the metro stairwell, like water down a drain.',['No le quedan más caras prestadas. Abajo está él mismo.','It has no more borrowed faces left. Down there is itself.'])),{req:'kn2'})]})}
MAPS.kf_torres=knCity('s_blocks',{name:'Santiago · fütra ruka',g:{es:'Santiago, en otro tiempo: entre las torres',en:'Santiago, in another time: between the towers'},
  holo:[[3.5,6,1],[25.5,6,0]],edges:{left:{to:'kf_feria',x:38,y:7}},
  ents:[{id:'kf_kuku',kind:'npc',look:'kuku',fem:1,x:4,y:10,dir:'down',fixed:1,req:'ky_raised',talk:()=>kfKukuStgo(),bub:['♪ ...']}]});
if(MAPS.kx1&&MAPS.kx1.edges)MAPS.kx1.edges.down={to:'kf_torres',x:3,y:10};
/* cornered between the towers, it raises the tower */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;
  if(false)setTimeout(   /* Dec 13: the tower now rises out of the metro (src/kuymetro.js); this was the old cornering between the towers */()=>{if(CUR!=='kf_torres'||active||F.ky_raised)return;const fr=(F.kn_h1?1:0)+(F.kn_h2?1:0);
    say([N('La calle termina entre dos torres de vidrio. No hay por dónde seguir. Lo que queda de Ngoymalchefe da vueltas en el fondo, sin forma, como humo en un frasco.','The street ends between two glass towers. There is no way on. What is left of Ngoymalchefe circles at the far end, formless, like smoke in a jar.')]
      .concat(fr||F.kn_h3?[N(fr===2?'Detrás de ustedes llega gente: el niño de la avenida, la mujer de la feria, otros que los siguieron. No dicen nada. Se quedan.':'Detrás de ustedes llega gente que los siguió. No dicen nada. Se quedan.',fr===2?'Behind you people arrive: the boy from the avenue, the woman from the market, others who followed. They say nothing. They stay.':'Behind you people arrive who followed you. They say nothing. They stay.')]:[]),()=>kfRaise())},600);
  return r}}
/* the walls of signs answer as signs, not as stone */
{const _kn=konew;konew=function(x,y,K){if(!K||!K.sign)return _kn.apply(this,arguments);
  const ask=()=>choose(L('','___?','¿Qué dices?','What do you say?'),kyShuf(K.opts.map((o,k)=>({m:o.m,g:G(o),v:k}))),v=>{if(v===null)return;
    if(K.opts[v].ok){setTileFlag(x,y);sfx('door');persist();return say([L(S.name,K.opts[v].m+'!',K.opts[v].es,K.opts[v].en),praise(),K.okMsg||N('Los letreros parpadean, se quedan en blanco, y la pared se cae como naipes.','The signs flicker, go blank, and the wall falls like cards.')])}
    sfx('bad');say([N('La pared no se mueve. Él dijo lo que NO vas a hacer. Dile, con el mismo verbo, lo que SÍ.','The wall does not move. It said what you will NOT do. Tell it, with the same verb, what you WILL.')],ask)},true,true);
  say([K.q],ask)}}
/* ---- what he flings down the street ---- */
const KNZ={t:0,inv:0,flash:0};
function knHz(c,cx,cy){const H=M&&M.hz;if(!H||!S||S.flags[H.flag])return;const free=mode==='map'&&!active;if(free){KNZ.t++;if(KNZ.inv>0)KNZ.inv--}
  const L0=M.w+8;
  for(const [y,dir,spd,ph] of H.rows)for(let i=0;i<Math.ceil(L0/13);i++){const u=((ph+i*13+KNZ.t*spd)%L0+L0)%L0,x=dir<0?M.w+3-u:u-4,X=Math.round(x*T-cx),Y=y*T-cy;
      if(X>-20&&X<LW+20&&Y>-20&&Y<LH+20){const n=KC_NEON[(i+y)%3].join(','),r=KNZ.t*.2+i;
        const g=c.createLinearGradient(X+8,0,X+8-dir*34,0);g.addColorStop(0,'rgba('+n+',.4)');g.addColorStop(1,'rgba('+n+',0)');c.fillStyle=g;c.fillRect(Math.min(X+8,X+8-dir*34),Y+5,34,6);
        c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(X+8,Y+15,7,2.5,0,0,6.3);c.fill();
        c.save();c.translate(X+8,Y+7);c.rotate(Math.sin(r)*.5);c.fillStyle='#0a0a18';c.fillRect(-8,-5,16,10);c.strokeStyle='rgba('+n+',1)';c.lineWidth=1;c.strokeRect(-7.5,-4.5,15,9);c.fillStyle='rgba('+n+',.85)';c.fillRect(-5,-2,4,1);c.fillRect(0,-2,5,1);c.fillRect(-5,1,7,1);c.restore()}
      if(free&&KNZ.inv<=0&&Math.abs(P.fy-y)<.5&&Math.abs(P.fx-x)<.6){KNZ.inv=75;KNZ.flash=12;S.hp=Math.max(1,S.hp-2);sfx('bad');
        const nx=P.x+dir;if(nx>=0&&nx<M.w&&WALK.has(grid[P.y][nx])&&!ents.some(e=>e.x===nx&&e.y===P.y&&!(e.flag&&S.flags[e.flag]))){P.ox=P.x;P.oy=P.y;P.x=nx;P.t=0;P.moving=true;P.spd=.2}
        if(!S.flags.kn_sign){S.flags.kn_sign=1;persist();say([N('Un letrero en blanco te da de lleno y te empuja un paso atrás. Ngoymalchefe los arranca de los edificios y los tira calle abajo: cámbiate de fila cuando veas venir uno.','A blank sign hits you squarely and shoves you a step back. Ngoymalchefe is tearing them off the buildings and flinging them down the street: change rows when you see one coming.')])}}}
  if(KNZ.flash>0){KNZ.flash--;c.fillStyle='rgba(255,120,220,'+(KNZ.flash/12*.25)+')';c.fillRect(0,0,LW,LH)}}
{const _ko=kcOver;kcOver=function(c){try{knHz(c,CAM.x,CAM.y-VY)}catch(e){}return _ko.apply(this,arguments)}}
/* ---- Küdaw, the guide, the master copy ---- */
const knStage=()=>{const F=S.flags;return (F.kn1?1:0)+(F.kn2?1:0)+(F.kn3?1:0)+(F.kn4?1:0)};   // plaza, avenue, market, metro
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_pass&&!F.ky_raised&&!F.ky_done&&!F.ky_cleared){const n=knStage(),m=['kf_stgo','kf_calle','kf_feria','kf_m1','kf_torres'][n];
    return{map:m,q:'Ngoymalchefe',es:['En la plaza.','Por la avenida, al oriente.','En la feria.','Abajo, en el metro, al final del andén.','Arriba, en la calle.'][n],en:['In the plaza.','Down the avenue, east.','In the market.','Below, in the metro, at the end of the platform.','Up in the street.'][n]}}return _gt.apply(this,arguments)}}
{const _ql=questLines;questLines=function(){const r=_ql.apply(this,arguments),F=S.flags;if(F.ky_pass&&!F.ky_raised)for(const l of r){if(l&&l.m&&/Santiago/.test(l.m)){l.es='Persigue a Ngoymalchefe por Santiago: la plaza, la avenida, la feria, el metro. ('+knStage()+'/4)';l.en='Chase Ngoymalchefe through Santiago: the plaza, the avenue, the market, the metro. ('+knStage()+'/4)'}}return r}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kn1=s=>{s.flags.kn1=1};MSET.kn4=s=>{s.flags.kn4=1};MSET.kn2=s=>{s.flags.kn2=1;s.flags['t:kf_calle:18,5']=1};MSET.kn3=s=>{s.flags.kn3=1;s.flags['t:kf_feria:14,7']=1};
  const i=MCHK.findIndex(c=>c.m==='Kuyfi · Final 4 · la torre se levanta');if(i<0)return;const c0=MCHK[i],b=c0.set;
  c0.at=['kf_m1',26,9];c0.set=b.concat(['kn1','kn2','kn3','kn4']);c0.run=()=>kmRaise();c0.es='El metro: vencido, Ngoymalchefe se hunde y la torre sube desde el andén';c0.en='The metro: beaten, Ngoymalchefe sinks and the tower rises from the platform';
  MCHK.splice(i,0,{m:'Kuyfi · Final 4 · Santiago, la plaza',es:'La llegada: Ngoymalchefe baja y habla; la primera forma',en:'The arrival: Ngoymalchefe comes down and speaks; the first form',lvl:26,at:['kf_stgo',17,3],set:b},
    {m:'Kuyfi · Final 4 · Santiago, la avenida',es:'Los letreros que tira, la pared, el niño en la jaula; la segunda forma',en:'The signs it flings, the wall, the caged boy; the second form',lvl:26,at:['kf_calle',1,5],set:b.concat(['kn1'])},
    {m:'Kuyfi · Final 4 · Santiago, la feria',es:'La pared, la mujer en la jaula; la tercera forma',en:'The wall, the caged woman; the third form',lvl:26,at:['kf_feria',1,7],set:b.concat(['kn1','kn2'])},
    {m:'Kuyfi · Final 4 · Santiago, el metro',es:'La estación y el andén de otro tiempo; al final, Fütra Ngoymalchefe, herido, como al final de Kewün',en:'The station and platform of another time; at the end, Fütra Ngoymalchefe, wounded, as at the end of Kewün',lvl:26,at:['kf_metro',12,10],set:b.concat(['kn1','kn2','kn3'])});
  for(const c of MCHK)if(/^Kuyfi · Final [45]/.test(c.m)&&c.set&&c.set.includes('kyraised')&&!c.set.includes('kn3'))c.set=c.set.concat(['kn1','kn2','kn4','kn3'])},0);
/* ---- the fights happen in the same night: Game 1's painted street, turned to night and lit ---- */
function knNight(im){const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,[cv,c]=mk(w,h);c.drawImage(im,0,0);let id;try{id=c.getImageData(0,0,w,h)}catch(e){return null}const d=id.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,r=d[i],g=d[i+1],b=d[i+2],L=(r*.3+g*.59+b*.11)/255;
    if(y<h*.46&&b>r+18&&L>.5){const k=y/(h*.46);d[i]=14+k*22;d[i+1]=8+k*10;d[i+2]=34+k*40;continue}                     // the day sky: night, paler toward the roofs
    if(r>g+45&&r>b+30&&L>.3){d[i]=255*Math.min(1,L+.35);d[i+1]=70;d[i+2]=200;continue}                                    // red paint and awnings: magenta light
    if(g>r*1.08&&g>b*1.08){d[i]=6+L*26;d[i+1]=40+L*100;d[i+2]=50+L*104;continue}
    if(L>.8&&y>h*.2){const n=KC_NEON[Math.floor(kcH(x>>4,y>>4)*3)];d[i]=n[0];d[i+1]=n[1];d[i+2]=n[2];continue}            // what was white is lit
    d[i]=8+L*56;d[i+1]=11+L*60;d[i+2]=30+L*104}
  c.putImageData(id,0,0);
  for(let k=0;k<7;k++){const n=KC_NEON[k%3].join(','),x=Math.floor(kcH(k,91)*(w-50)),y=Math.floor(h*.12+kcH(k,92)*h*.3),sw=k%2?10:38,sh=k%2?30:10;
    c.fillStyle='rgba(6,6,16,.9)';c.fillRect(x,y,sw,sh);c.strokeStyle='rgba('+n+',.95)';c.strokeRect(x+.5,y+.5,sw-1,sh-1);c.fillStyle='rgba('+n+',.8)';if(k%2)for(let q=0;q<4;q++)c.fillRect(x+2,y+3+q*6,sw-4,3);else for(let q=0;q<4;q++)c.fillRect(x+3+q*8,y+3,5,sh-6);
    c.fillStyle='rgba('+n+',.12)';c.fillRect(x-4,y-4,sw+8,sh+8)}
  c.strokeStyle='rgba(170,205,255,.18)';c.beginPath();for(let k=0;k<90;k++){const x=kcH(k,7)*w,y=kcH(k,8)*h;c.moveTo(x,y);c.lineTo(x-2,y+7)}c.stroke();
  return cv}
function knBgKey(a){if(typeof PBGI==='undefined'||!a||/^kfn_/.test(a))return null;const base=a.replace('fog:','').split('@')[0],k='kfn_'+base;if(base==='future')return null;   // Gemini's plaza (Dec 15) is already the city at night: not turned again
  const im=PBGI[base+'@day']||PBGI[a]||PBGI[base];
  if(PBGI[k])return PBGI[k].complete&&PBGI[k].naturalWidth?k:null;
  if(!im||!im.complete||!im.naturalWidth)return null;const cv=knNight(im);if(!cv)return null;const o=new Image();o.src=cv.toDataURL('image/png');PBGI[k]=o;
  if(typeof PAINTBG!=='undefined')PAINTBG[k]={src:o.src,geo:{}};return null}
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);try{if(B&&M&&M.cyber&&B.area){const k=knBgKey(B.area);if(k)B.area=k}}catch(e){}return r}}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);try{if(M&&M.cyber&&M.bg)knBgKey(M.bg)}catch(e){}return r}}


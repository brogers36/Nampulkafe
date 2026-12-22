/* ============================================================
   WEÑEPEWMAFE, the thief of dreams (Dec 21). Brandon's character and sheet; he approved the plan: a secret wekufü that comes
   to you when you rest.
   1) From Rimü II on, one person in each of three lofs (Rimü lof, Trafkintuwe, Pukem lof) no longer dreams; by each bed
      there is a cold lantern.
   2) After hearing all three, the next kütral of the past does not let you rest: you wake in Pewma mapu, a lof without
      colour, alone. Your place is saved at that kütral first. The fire there wakes you up again. After that first time every
      kütral asks whether you want to rest or go back into the dream, so resting is never lost.
   3) Each lantern whispers its dream, and you tell it to the one who lost it: you did not see it, you were told it, so -rke-.
      Each dream told gives some colour back; the third gives your strength back, and the Weñepewmafe comes.
   4) The fight: every second round it shuts the last order you used in its lantern (never the last one that hurts). «Pewma»
      in the menu: say one of the dreams whole, and the lantern breaks: the orders come back and it loses its next turn.
   5) Won: the lantern is yours. It glows over what a map still hides near you (chests, riddle doors, buried things).
   It takes only dreams: the Ifünche is the one who takes breath and words. The dreams are everyday ones: no machi, no omens.
   Kuyfi Mongelechi Wapi still asks for the first fourteen secret wekufü, so no save is locked out.
   ============================================================ */
Object.assign(ET,{wenepewmafe:{name:'Weñepewmafe',hp:270,atk:19,xp:360,gold:[150,150],boss:true,bs:112,secret:1,fly:1,spres:1}});
KY_BLV.wenepewmafe=24;
KY_HABIT.wenepewmafe={r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'It usually comes at night.'};
KY_WP.wenepewmafe=WP('Pewmawelaymi.','Ya no sueñas.','You no longer dream.','Petu pewmaken.','Todavía sueño.','I still dream.','Pewmawelan.','Ya no sueño.','I no longer dream.','Petu pewmakey.','Todavía sueña.','He/she still dreams.');
ARENA.push({g:1,t:'wenepewmafe',f:'ky_sb15',bg:'forest',av:null,from:'kr_lof'});
/* the art (src/kuywenedata.js): its battle frames share one canvas; which one shows depends on the fight:
   floating; stealing (then the lantern stays gold while it holds your words); breaking (then it hangs dark until it recovers) */
const WNA={idle:[],steal:[],brk:[],map:{}};
(function(){if(typeof GEMI==='undefined'||typeof KYWENE==='undefined')return;const t='wenepewmafe',ld=(u,f)=>{const i=new Image();i.onload=()=>f(i);i.src=u};
  GEMD.sz=GEMD.sz||{};GEMD.sz[t]={cw:KYWENE.W,ch:KYWENE.H,bw:KYWENE.W,bh:KYWENE.H};
  for(const k of ['idle','steal','brk'])KYWENE[k].forEach(([u,u2],j)=>ld(u,i=>{const [cv,c]=mk(KYWENE.W,KYWENE.H);c.drawImage(i,0,0);WNA[k][j]=cv;ld(u2,i2=>{const [o,oc]=mk(KYWENE.W*2,KYWENE.H*2);oc.drawImage(i2,0,0);cv._hd2=()=>o});
    if(k==='idle'&&!j)GEMI.en[t]=i}));
  for(const d in KYWENE.map)ld(KYWENE.map[d],i=>{WNA.map[d]=i;if(d==='D'){GEMI.mp[t]=i;GEMI.mm[t]=i}});
  if(typeof DSEQ!=='undefined'){DSEQ[t]=[];KYWENE.def.forEach(([u,dx,dy,u2],k)=>{const i2=new Image();i2.src=u2;ld(u,im=>{im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;DSEQ[t][k]={im,dx,dy}})})}})();
function wnFrame(){const I=WNA.idle[Math.floor(frame/16)%4],A=B&&B.wnAn;if(!B)return I;
  if(A){const k=Math.floor((frame-A.t)/14);if(k<4)return WNA[A.k][k]||I;B.wnAn=null}
  const e=B.en.find(e=>e.t==='wenepewmafe');if(e&&e.wnStun>0)return WNA.brk[3]||I;return B.wnIn&&B.wnIn.length?WNA.steal[2]||I:I}
{const _ec=enemyCanvas;enemyCanvas=function(t,size){if(t==='wenepewmafe'&&GEM_ON&&size===ET[t].bs){const f=wnFrame();if(f)return f}return _ec.apply(this,arguments)}}
/* waiting on the map it turns to look at you */
{const _ow=owEnemy;owEnemy=function(e,t,sz){if(t!=='wenepewmafe'||!GEM_ON)return _ow.apply(this,arguments);
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)>5?'U':Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):dy>=0?'D':'U',m=WNA.map[d];if(!m)return _ow.apply(this,arguments);
  const bob=Math.floor(frame/20)%2,key='WNM'+d+bob;if(ECACHE[key])return ECACHE[key];const [cv,c]=mk(m.width+4,m.height+4);c.drawImage(m,2,bob?1:2);return ECACHE[key]=cv}}

/* ---------- the three who no longer dream ---------- */
const WN_D=[
  {who:'Pichi domo',map:'kr_lof',pl:'Rimü lof',
   sad:['Una niña con los ojos hinchados de sueño. «Duermo, y no hay nada. Antes mis ovejas venían a verme.» Junto a su cama hay un farol de bronce, frío y sin luz.','A girl, her eyes puffy with sleep. "I sleep, and there is nothing. My sheep used to come and see me." By her bed stands a bronze lantern, cold and unlit.'],
   m:['Kiñe ufisa ülkanturkey.','Dicen que una oveja cantaba.','They say a sheep was singing.'],r:'ülkantu',gap:'Kiñe ufisa ___.',
   o:[['ülkanturkey','cantaba (me lo contaron)','was singing (I was told)'],['ülkantuy','cantó (lo vi yo)','sang (I saw it)'],['ülkantuay','va a cantar','is going to sing']],
   joy:['«¡La oveja que canta!» Se ríe tapándose la boca. «Cantaba muy mal.»','"The singing sheep!" She laughs behind her hand. "She sang very badly."']},
  {who:'Domo',map:'kf_traf',pl:'Trafkintuwe',
   sad:['Una mujer de la cordillera que vino al trafkintu. «Desde que dormimos aquí, no sueño. Mi abuela venía en mis sueños a retarme. Hasta eso echo de menos.» A la cabecera hay un farol de bronce, frío.','A woman from the mountains who came to the trafkintu. "Since we have been sleeping here, I do not dream. My grandmother used to come into my dreams to scold me. I miss even that." By her pillow stands a cold bronze lantern.'],
   m:['Ñi kuku akurkey.','Dicen que llegó su abuela.','They say her grandmother arrived.'],r:'aku',gap:'Tami kuku ___.',
   o:[['akurkey','llegó (me lo contaron)','arrived (I was told)'],['akuy','llegó (lo vi yo)','arrived (I saw it)'],['akukey','suele llegar','usually arrives']],
   joy:['«Y seguro que me retó.» Se seca los ojos con la manga. «Qué bueno.»','"And I am sure she scolded me." She dries her eyes on her sleeve. "How good."']},
  {who:'Füchakeche',map:'k_lof',pl:'Pukem lof',
   sad:['Un anciano sentado en la orilla de su cama. «A mi edad uno duerme poco, pero soñaba mucho. Ahora cierro los ojos y es una pared.» En el suelo hay un farol de bronce, frío.','An old man sitting on the edge of his bed. "At my age one sleeps little, but I dreamed a lot. Now I close my eyes and it is a wall." On the floor stands a cold bronze lantern.'],
   m:['Kom che trawürkey.','Dicen que se juntó toda la gente.','They say all the people gathered.'],r:'trawü',gap:'Kom che ___.',
   o:[['trawürkey','se juntó (me lo contaron)','gathered (I was told)'],['trawüy','se juntó (lo vi yo)','gathered (I saw it)'],['trawülay','no se juntó','did not gather']],
   joy:['«Todos. También los que ya no están.» Se queda un rato en silencio, contento.','"All of them. Also those who are no longer here." He stays quiet for a while, content.']}];
const wnHeard=()=>WN_D.filter((d,i)=>S.flags['wn_h'+(i+1)]).length,wnTold=()=>WN_D.filter((d,i)=>S.flags['wn_p'+(i+1)]).length;
function wnTalk(i){return()=>{const F=S.flags,D=WN_D[i],k='wn_h'+(i+1);
  if(F.ky_sb15)return say([L(D.who,'Pewman!','¡Soñé!','I dreamed!'),N(D.joy[0],D.joy[1])]);
  const first=!F[k];if(first){F[k]=1;persist();sfx('pick')}const n=wnHeard();
  say([L(D.who,'Pewmawelan.','Ya no sueño.','I no longer dream.'),N(D.sad[0],D.sad[1]),
    n<3?N((first&&n===1?'Alguien pasa de noche por los lof y deja estos faroles. Quizás en otros lof tampoco sueñan. ':'')+'Personas sin sueños: '+n+' de 3.',(first&&n===1?'Someone goes through the lofs at night and leaves these lanterns. Perhaps in other lofs they do not dream either. ':'')+'People without dreams: '+n+' of 3.')
      :N('Rimü lof, Trafkintuwe, Pukem lof: los tres faroles son iguales. Quien los deja busca a los que duermen. Descansa junto a un kütral, y que te encuentre a ti.','Rimü lof, Trafkintuwe, Pukem lof: the three lanterns are the same. Whoever leaves them looks for sleepers. Rest by a kütral, and let it find you.')])}}
for(const [map,e] of [['kr_ruka5',{look:'childf',fem:1,x:4,y:6}],['kf_ruka3',{look:'gatherer',fem:1,x:3,y:6}],['k_ruka6',{look:'elder',x:10,y:6}]]){const i={kr_ruka5:0,kf_ruka3:1,k_ruka6:2}[map];
  MAPS[map].ents=(MAPS[map].ents||[]).concat([Object.assign({id:'wn_d'+(i+1),kind:'npc',dir:'down',fixed:1,req:'ky_rimu1_done',talk:wnTalk(i),bub:['Pewmawelan...']},e)])}

/* ---------- Pewma mapu: a lof without colour ---------- */
KYROWS.wn_pewma=[
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T................................T',
  'T..RRR......RRR......RRR.....RRR.T',
  'T".RRR......RRR."....RRR.."..RRR.T',
  'T........"................"......T',
  'T................................T',
  'T....................."..........T',
  'T===============================.T',
  'T........."......................T',
  'T....TT..........................T',
  'T....TT..RRR"...F.TTT.......RRR..T',
  'T........RRR......TTT.......RRR..T',
  'T.......".........TTT......".....T',
  'T............................."..T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'];
function wnLantern(i){return()=>{const D=WN_D[i],F=S.flags;if(F['wn_p'+(i+1)])return say([N('El farol está abierto y vacío.','The lantern is open and empty.')]);
  F['wn_l'+(i+1)]=1;persist();sfx('cast');
  say([N('Acercas el oído al farol. Adentro, algo muy pequeño susurra.','You put your ear to the lantern. Inside, something very small is whispering.'),L('Farol',D.m[0],D.m[1],D.m[2]),
    N('Tú no lo viste: te lo contó el farol. Cuéntaselo a quien lo perdió.','You did not see it: the lantern told you. Tell it to the one who lost it.')])}}
function wnDreamer(i){return()=>{const D=WN_D[i],F=S.flags,k='wn_p'+(i+1);
  if(F[k])return say([L(D.who,'Pewman!','¡Soñé!','I dreamed!'),N(D.joy[0],D.joy[1])]);
  if(!F['wn_l'+(i+1)])return say([N('Está de pie, con los ojos cerrados, gris como la ceniza. No te oye. El farol que tiene al lado susurra algo.','Standing there, eyes closed, grey as ash. You are not heard. The lantern close by is whispering something.')]);
  say([L(D.who,'Chem am pewman?','¿Qué soñé?','What did I dream?')],()=>kyAsk3({m:D.gap,es:'No lo viste: te lo contaron.',en:'You did not see it: you were told.'},D.o,D.o[0][0],
    {_:['Así dirías que lo viste, o que pasa de otro modo. A ti te lo contó el farol: -rke-.','That would say you saw it, or that it happens some other way. The lantern told you: -rke-.']},
    ()=>{F[k]=1;const n=wnTold();S.hp=n>=3?maxHP():Math.min(maxHP(),S.hp+Math.ceil(maxHP()*.34));if(n>=3)S.sp=SPMAX;persist();sfx('heal');
      say([L(S.name,D.gap.replace('___',D.o[0][0]),D.m[1].replace('su abuela','tu abuela'),D.m[2].replace('her grandmother','your grandmother')),L(D.who,'Pewman!','¡Soñé!','I dreamed!'),N(D.joy[0],D.joy[1]),
        N(n<3?'Algo de color vuelve al lof, y a ti algo de fuerza. Sueños devueltos: '+n+' de 3.':'Vuelve el último color, y con él toda tu fuerza. Pero en medio del camino la luz se enfría. Alguien llega flotando, con un farol en la mano.',
          n<3?'Some colour comes back to the lof, and some strength to you. Dreams given back: '+n+' of 3.':'The last colour comes back, and with it all your strength. But in the middle of the road the light turns cold. Someone comes floating, a lantern in hand.')],
        ()=>{if(n>=3)loadMap('wn_pewma',P.x,P.y,true)})}))}}
const WN_AT=[[5,5],[14,5],[27,5]];
kyMap('wn_pewma',Object.assign({},KYRM,{name:'Pewma mapu',g:{es:'El lof que se quedó sin sueños',en:'The lof left without dreams'},solo:1,noFollow:1,edges:{},doors:{},chests:{},wnDream:1,
  signs:{},ents:WN_AT.flatMap(([x,y],i)=>[{id:'wn_s'+(i+1),kind:'npc',look:['childf','gatherer','elder'][i],fem:i<2?1:0,x,y,dir:'down',fixed:1,talk:wnDreamer(i)}])
    .concat([{id:'wn_boss',kind:'enemy',x:17,y:7,party:['wenepewmafe'],fixed:1,boss:1,flag:'ky_sb15',req:'wn_p3all',
      pre:[N('No camina. La capa rota se le deshace en humo, y entre las costillas le brilla un pedazo de noche. En el farol tiemblan luces chicas.','It does not walk. Its torn cape comes apart into smoke, and a piece of the night shines between its ribs. Small lights tremble in the lantern.'),
        L('Weñepewmafe','Kom tami pewma weñeafiñ.','Robaré todos tus sueños.','I will steal all your dreams.'),
        N('Cada dos rondas encerrará en el farol la última orden que usaste. Con «Pewma» cuentas entero uno de los sueños, y el farol se quiebra.','Every two rounds it will shut the last order you used in its lantern. With "Pewma" you tell one of the dreams whole, and the lantern breaks.')],post:()=>wnWon()}])}));
/* the lanterns stand beside the sleepers */
{const _it=interact;interact=function(){if(mode==='map'&&!active&&CUR==='wn_pewma'){const [dx,dy]=DV[P.dir],tx=P.x+dx,ty=P.y+dy;
    for(let i=0;i<3;i++)if(tx===WN_AT[i][0]+1&&ty===WN_AT[i][1])return wnLantern(i)()}return _it.apply(this,arguments)}}
{const _tm=tryMove;tryMove=function(d){if(mode==='map'&&!active&&CUR==='wn_pewma'&&DV[d]){const [dx,dy]=DV[d],tx=P.x+dx,ty=P.y+dy;
    for(let i=0;i<3;i++)if(tx===WN_AT[i][0]+1&&ty===WN_AT[i][1]){P.dir=d;return}}return _tm.apply(this,arguments)}}
{const _lm=loadMap;loadMap=function(id){if(id==='wn_pewma'&&S&&S.flags){S.flags.ky_solo_wn_pewma=1;if(wnTold()>=3)S.flags.wn_p3all=1}return _lm.apply(this,arguments)}}
function wnDrawLamp(c,X,Y,st){const on=st===1,lit=on?'#bfe6ff':st===2?'#3a3630':'#6f8aa0';if(on){const a=.16+.06*Math.sin(frame/14);ell(c,X+8,Y+8,13,10,'rgba(170,220,255,'+a.toFixed(2)+')')}
  ell(c,X+8,Y+15,5,1.6,'rgba(0,0,0,.35)');R(c,X+6,Y+1,4,1,'#4a2f1c');R(c,X+5,Y+2,1,2,'#4a2f1c');R(c,X+10,Y+2,1,2,'#4a2f1c');R(c,X+4,Y+4,8,2,'#7a5030');R(c,X+4,Y+6,8,7,'#3a2416');R(c,X+5,Y+6,6,7,lit);
  if(st!==2)R(c,X+6,Y+8,2,3,on?'#ffffff':'#a8bccb');R(c,X+7,Y+6,1,7,'#5c3a22');R(c,X+3,Y+13,10,2,'#7a5030');R(c,X+4,Y+13,8,1,'#a87848')}
/* colour drains out of the dream and comes back with each one told; drawn over the ground and the people, under the arrows */
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){try{if(CUR==='wn_pewma'){
    for(let i=0;i<3;i++)wnDrawLamp(c,(WN_AT[i][0]+1)*T-cx,WN_AT[i][1]*T-cy+VY,S.flags['wn_p'+(i+1)]?2:1)}
  else if(!S.flags.ky_sb15&&S.flags.ky_rimu1_done){const i={kr_ruka5:0,kf_ruka3:1,k_ruka6:2}[CUR],e=i!==undefined&&ents.find(e=>e.id==='wn_d'+(i+1));if(e)wnDrawLamp(c,(e.x+1)*T-cx,e.y*T-cy+VY,0)}
  if(S.flags.wn_farol&&CUR!=='wn_pewma')wnFarol(c,cx,cy)}catch(e){}return _dm.apply(this,arguments)}}
function wnTint(){const cv0=typeof cv!=='undefined'&&cv;if(!cv0)return;const on=mode==='map'&&CUR==='wn_pewma'&&S&&!S.flags.ky_sb15,k=on?[1,.66,.33,0][wnTold()]:0,f=k?'grayscale('+k+') contrast(.95) brightness('+(1-.1*k).toFixed(2)+')':'';if(cv0.style.filter!==f)cv0.style.filter=f}
setInterval(()=>{try{wnTint()}catch(e){}},120);

/* ---------- the kütral ---------- */
function wnSleep(){S.flags.wn_in=1;persist();sfx('cast');
  say([N('Cierras los ojos. Alguien acerca una luz fría a tu cara, y la aleja.','You close your eyes. Someone brings a cold light to your face, and takes it away.'),
    N('Despiertas en un lof que no tiene color. Estás '+kySolo()+'.','You wake in a lof that has no colour. You are alone.')],()=>loadMap('wn_pewma',16,12))}
{const _fs=fireSave;fireSave=function(){const F=S.flags,self=this,a=arguments;
  if(CUR==='wn_pewma')return choose(L('','Nepeaymi?','¿Vas a despertar? Lo que devolviste queda devuelto.','Will you wake up? What you gave back stays given back.'),
    [{m:'Petu mülean',g:S.gloss==='en'?'I will stay a while':'Me quedo todavía',v:'x'},{m:'Nepean',g:S.gloss==='en'?'I will wake up':'Voy a despertar',v:'w'}],v=>{if(v==='w'){const s=S.save;loadMap(s.map,s.x,s.y)}},true);
  if(F.ky_sb15||wnHeard()<3||!M||M.era!=='past'||M.region==='eddy')return _fs.apply(this,a);
  if(!F.wn_in){S.save={map:CUR,x:P.x,y:P.y};persist();return say([L('','Kütral mew...','Te echas junto al kütral, pero el descanso no llega.','You lie down by the fire, but rest does not come.')],wnSleep)}
  choose(L('','Umawtuaymi?','¿Vas a dormir? Quien roba los sueños todavía te espera.','Will you sleep? The thief of dreams is still waiting for you.'),
    [{m:'Ürkütuan',g:S.gloss==='en'?'I will only rest':'Solo voy a descansar',v:'r'},{m:'Umawtuan',g:S.gloss==='en'?'I will sleep, and go into the dream':'Voy a dormir y entrar al sueño',v:'s'}],
    v=>{if(v==='s'){S.save={map:CUR,x:P.x,y:P.y};return wnSleep()}if(v==='r')_fs.apply(self,a)},true)}}
function wnWon(){const F=S.flags;F.ky_sb15=1;F.wn_farol=1;S.items.lawen=(S.items.lawen||0)+2;S.gold+=100;S.hp=maxHP();S.sp=SPMAX;persist();
  say([N('La capa cae vacía. Del farol salen luces chicas, una detrás de otra, y cada una sabe a quién volver.','The cape falls empty. Small lights leave the lantern, one after another, and each knows whom to go back to.'),
    N('Queda el farol, tibio. Desde ahora brilla sobre lo que un lugar todavía esconde cerca de ti: cofres, puertas con adivinanza, cosas enterradas. Además, dos lawen y pataka (100) ngülliw.','The lantern is left, warm. From now on it glows over what a place still hides near you: chests, riddle doors, buried things. Also, two lawen and pataka (100) ngülliw.'),
    L(S.name,'Nepen.','Desperté.','I woke up.')],()=>{const s=S.save;loadMap(s.map,s.x,s.y)})}
/* its lantern, afterwards */
function wnFarol(c,cx,cy){const F=S.flags,R0=9,glow=(x,y)=>{if(Math.abs(x-P.x)>R0||Math.abs(y-P.y)>R0)return;const X=x*T-cx+8,Y=y*T-cy+VY+6,a=.5+.25*Math.sin(frame/18+x);
    c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X,Y,1,X,Y,20);g.addColorStop(0,'rgba(120,200,255,'+a.toFixed(2)+')');g.addColorStop(1,'rgba(60,130,255,0)');c.fillStyle=g;c.fillRect(X-20,Y-20,40,40);c.restore();
    for(let i=0;i<3;i++){const p=((frame+i*40)%120)/120,x1=Math.round(X-7+i*7),y1=Math.round(Y-6-p*16);c.save();c.globalAlpha=1-p;R(c,x1,y1-1,1,3,'#e8f8ff');R(c,x1-1,y1,3,1,'#e8f8ff');c.restore()}};
  for(const k in (M.chests||{})){const [x,y]=k.split(',').map(Number);if(grid[y]&&grid[y][x]==='C')glow(x,y)}
  for(const k in (M.konew||{})){const [x,y]=k.split(',').map(Number);if(grid[y]&&grid[y][x]==='K')glow(x,y)}
  for(const k in (M.digs||{})){const dv=M.digs[k];if(F['dig:'+CUR+':'+k]||(dv.req&&!F[dv.req]))continue;const [x,y]=k.split(',').map(Number);glow(x,y)}}

/* ---------- the fight ---------- */
const wnFoe=()=>B&&B.en&&B.en.find(e=>e.t==='wenepewmafe'&&e.hp>0&&!e.dead);
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){if(e.t!=='wenepewmafe')return _act.apply(this,arguments);
  if(e.wnStun>0){e.wnStun--;fx.push(e.label+' junta los vidrios del farol y pierde el turno.');fxe.push(e.label+' gathers up the glass of its lantern and loses its turn.');return true}
  e.kt=(e.kt||0)+1;B.wnIn=B.wnIn||[];
  if(e.kt%2===1&&B.last&&ROOTS[B.last.r]&&S.roots.includes(B.last.r)&&!B.wnIn.includes(B.last.r)){const r=B.last.r,left=S.roots.filter(q=>KC_DMG[q]&&!B.wnIn.includes(q)&&q!==r);
    if(!KC_DMG[r]||left.length){B.wnIn.push(r);B.kyGone=B.kyGone||{};B.kyGone[r]=999;
      hitP(e,.85,{es:' te acerca el farol a la cara',en:' brings its lantern to your face'});
      fx.push('Encierra tu última orden en el farol: '+ROOTS[r].m+'. «Pewma» lo quiebra.');fxe.push('It shuts your last order in the lantern: '+ROOTS[r].m+'. "Pewma" breaks it.');hitsFx.push(()=>{B.wnAn={k:'steal',t:frame};B.flash=6;sfx('bad')});return true}}
  if(e.kt%4===0){hitP(e,1.35,{es:' te envuelve en su capa, y por un momento no sabes si duermes',en:' wraps you in its cape, and for a moment you do not know whether you are asleep'});return true}
  return false}}
{const _mo=kyMenuOpts;kyMenuOpts=function(en){const o=_mo.apply(this,arguments),n=wnFoe()&&B.wnIn?B.wnIn.length:0;
  if(n)o.unshift({m:'Pewma',g:(en?'tell a dream whole: the lantern breaks and gives back ':'cuenta entero un sueño: el farol se quiebra y devuelve ')+B.wnIn.map(r=>ROOTS[r].m).join(' '),v:'wn_pewma'});return o}}
{const _mp=kyMenuPick;kyMenuPick=function(v){if(v!=='wn_pewma')return _mp.apply(this,arguments);if(!wnFoe()){battleMenu();return true}wnBreak();return true}}
function wnBreak(){const D=WN_D[B.wnQ=((B.wnQ===undefined?rnd(3):B.wnQ+1)%3)],en=S.gloss==='en',h=!!S.hints,ok=D.o[0][0];
  choose({m:D.gap,es:'El sueño que te contó el farol:',en:'The dream the lantern told you:'},kyShuf(D.o).map(o=>({m:o[0],g:h?o[en?2:1]:'',v:o[0]})).concat([{m:en?'Back':'Volver',v:'x'}]),v=>{
    if(!B)return;if(!v||v==='x')return battleMenu();const e=wnFoe();if(!e)return battleMenu();
    try{track('kuyfi',v===ok,D.gap,D.o.map(o=>o[0]),ok)}catch(err){}
    if(v!==ok){sfx('bad');return say([N('Las luces del farol tiemblan, pero no salen. No lo viste, te lo contaron: -rke-.','The lights in the lantern tremble, but do not come out. You did not see it, you were told: -rke-.')],enemyPhase)}
    const back=B.wnIn.slice();for(const r of back)B.kyGone[r]=0;B.wnIn=[];e.wnStun=1;const fx=[],fxe=[];
    const head=L(S.name,D.gap.replace('___',ok),D.m[1].replace('su abuela','tu abuela'),D.m[2].replace('her grandmother','your grandmother'));head.fx=()=>{B.wnAn={k:'brk',t:frame};sfx('lvl');B.flash=14;B.shake=8;spark(e.px||90,90,'#ffe9a8',26)};
    fx.push('¡El farol se quiebra! Vuelven: '+back.map(r=>ROOTS[r].m).join(' '));fxe.push('The lantern breaks! They come back: '+back.map(r=>ROOTS[r].m).join(' '));
    kyHit(e,Math.round(atk()*1.2)+rnd(4)+2,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])},true)}
/* its painted defeat (four frames, played by src/defseq.js) */
{const _v=victory;victory=function(){if(B&&!B.defA&&!(B.o&&B.o.final)){const e=B.en.find(x=>x.t==='wenepewmafe'&&x.hp<=0);
    if(e&&dseqOK(e.t)){const ask=S.flags&&S.flags.ky_open&&!B.kyQok&&!B.ngenA&&!(B.o&&(B.o.arena||B.o.kytut));if(!ask){e.stag=0;defStart(e);return}}}
  return _v.apply(this,arguments)}}

/* ---------- the Küdaw, the arrows (purple, from the first one heard), the secrets, the master ---------- */
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments),F=S.flags;if(!wnHeard())return ls;const n=wnHeard(),p=wnTold(),done=!!F.ky_sb15;
  const left=WN_D.filter((d,i)=>!F['wn_h'+(i+1)]).map(d=>d.pl).join(', ');
  const [es,en]=done?['Los sueños volvieron, y el farol es tuyo.','The dreams have come back, and the lantern is yours.']:n<3?['Hay quien ya no sueña ('+n+' de 3). Falta preguntar en: '+left+'.','Some people no longer dream ('+n+' of 3). Still to ask in: '+left+'.']
    :!F.wn_in?['Descansa junto a cualquier kütral del pasado: quien roba los sueños busca a los que duermen.','Rest by any kütral of the past: the thief of dreams looks for sleepers.']
    :p<3?['En Pewma mapu: escucha cada farol y cuéntale el sueño a quien lo perdió ('+p+' de 3). Se entra durmiendo junto a un kütral.','In Pewma mapu: listen to each lantern and tell the dream to the one who lost it ('+p+' of 3). You get in by sleeping beside a kütral.']
    :['El Weñepewmafe te espera en Pewma mapu. Se entra durmiendo junto a un kütral.','The Weñepewmafe is waiting in Pewma mapu. You get in by sleeping beside a kütral.'];
  QL.push({t:'Pewma',done,es,en});ls.push(L('',(done?'■ ':'▶ ')+'Pewma',(done?'(hecho) ':'')+es,(done?'(done) ':'')+en));return ls}}
for(let i=1;i<=3;i++){KQM['wn_d'+i]=F=>!!(!F.ky_sb15&&!F['wn_h'+i]&&(F.wn_h1||F.wn_h2||F.wn_h3));KQS.add('wn_d'+i);KQM['wn_s'+i]=F=>!!(F['wn_l'+i]&&!F['wn_p'+i]);KQS.add('wn_s'+i)}
if(typeof KS_LIST!=='undefined'&&KS_LIST['Rimü II'])KS_LIST['Rimü II'].push(()=>S.flags.ky_sb15);
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;const at=MCHK.findIndex(c=>c.m==='Kuyfi · Rimü II · Weda Awkiñ');if(at<0)return;const b=MCHK[at].set.slice();
  MSET.wnh=s=>{for(const f of ['wn_h1','wn_h2','wn_h3'])s.flags[f]=1};MSET.wnp=s=>{for(const f of ['wn_in','wn_l1','wn_l2','wn_l3','wn_p1','wn_p2','wn_p3','wn_p3all'])s.flags[f]=1;s.save={map:'kr_lof',x:16,y:11}};
  MCHK.splice(at+1,0,{m:'Kuyfi · Rimü II · sin sueños',es:'Los tres que ya no sueñan: empieza en Rimü lof',en:'The three who no longer dream: starts in Rimü lof',lvl:23,at:['kr_lof',26,6],set:b},
    {m:'Kuyfi · Rimü II · Pewma mapu',es:'Junto al kütral, con los tres ya oídos: descansa',en:'By the kütral, all three heard: rest',lvl:23,at:['kr_lof',16,11],set:b.concat(['wnh'])},
    {m:'Kuyfi · Rimü II · Weñepewmafe',es:'Prueba: el que roba los sueños',en:'Test: the thief of dreams',lvl:24,at:['wn_pewma',17,10],set:b.concat(['wnh','wnp']),fight:['wenepewmafe']})},0);

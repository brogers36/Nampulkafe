/* ============================================================
   ÑAMPULKAFE · COMPANIONS OF THE ROAD (Dec 24; Brandon said yes to a trial: one guest at a time, for one chapter, and then they stay home)
   The first one is Aukan, Fermina's son, who comes into the cave of the wind to bring back his mother's song.
   A round is now: the hero, Kallfütrewa, the guest, the wekufü. The guest has a few words of their own, made of the chapter's grammar:
     Katrükachunge!               the noun inside the verb: the whole job  -> hits them all
     Katrüfinge tüfachi kachu!    -fi- and tüfachi: this one, no other     -> hits one, harder
     Trarifinge!                  -fi-: tie that one                      -> it loses its turn (a big one sometimes; its run-up always)
     Kintulawennge!               the noun inside again: go for lawen     -> heals you all · 1 ✦
   One guest, so his orders take -nge. The forms are Claude's drafts, docs/review.md. To add another: a row in GUEST and four frames in tools/nam_guest.py.
   Flags: gu_auk 1 he walks with you · 2 he is home again; gu_told, the lesson.
   ============================================================ */
const GUEST={auk:{n:'Aukan',look:'puauk',im:'aukan',on:()=>S.flags.gu_auk===1&&M&&M.region==='nm6'&&!S.flags.pu_boss,hide:'pu_auk'}};
const guK=()=>{if(!S||!S.flags||!nmOn())return null;for(const k in GUEST)if(GUEST[k].on())return k;return null};
const GUI={};for(const k in NMGUI)GUI[k]=NMGUI[k].map(([u,ax])=>{const i=new Image();i.src=u;i.ax=ax/2;return i});

/* ---------- in battle ---------- */
{const _st=kyStart;kyStart=function(){_st.apply(this,arguments);const k=B&&guK();if(!k||B.pt){if(B)B.gu=null;return}const mx=Math.max(12,Math.round(maxHP()*.8));B.gu={k,n:GUEST[k].n,max:mx,hp:mx,hit:0,down:0,tie:0,p:null,pt:0};
  for(const e of B.en){const q=ET[e.t].boss||ET[e.t].mini?1.22:1.15;e.max=Math.round(e.max*q);e.hp=Math.round(e.hp*q)}}}
{const _ep=enemyPhase;enemyPhase=function(){const g=B&&B.gu;if(!g)return _ep.apply(this,arguments);if(B.actor==='gu'){B.actor=null;return _ep.apply(this,arguments)}
  if(B.dg&&!B.dgDone&&B.dg.hp>0)return _ep.apply(this,arguments);   // Kallfütrewa first
  if(!B.guDone&&g.hp>0&&S.hp>0&&aliveE().some(e=>e.hp>0)){B.guDone=1;return guMenu()}return _ep.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments),g=B&&B.gu;if(g){B.guDone=0;if(g.tie>0)g.tie--;if(g.hp<=0&&++g.down>=2){g.down=0;g.hp=Math.round(g.max/2);pop(LW-50,92,g.n+'!','#ffe890');sfx('heal')}}return r}}
{const _rd=kyRedirect;kyRedirect=function(e,d,fx,fxe,hitsFx){const g=B&&B.gu;if(g&&g.hp>0&&!(B.dg&&B.dg.guard)&&Math.random()<.2){const k=Math.max(1,Math.round(d*.85));g.hp=Math.max(0,g.hp-k);hitsFx.push(()=>{e.lunge=16;g.hit=12;pop(LW-50,92,'-'+k,'#ff9070')});const f=g.hp<=0;
    fx.push(e.label+' golpea a '+g.n+' (−'+k+').'+(f?' Se sienta a tomar aire: vuelve en dos turnos.':''));fxe.push(e.label+' strikes '+g.n+' (−'+k+').'+(f?' He sits down to catch his breath: he is back in two turns.':''));return{skip:true}}return _rd.apply(this,arguments)}}
function guMenu(){const en=S.gloss==='en',g=B.gu,sp=S.sp||0,n=aliveE().length;B.actor='gu';B.cursor=null;
  if(!S.flags.gu_told){S.flags.gu_told=1;persist();return say([N('Aukan se arremanga. «Dígame el trabajo», dice, «y yo lo hago.»','Aukan rolls up his sleeves. "Tell me the job," he says, "and I will do it."'),
    N('Es igual que en el patio. Con el nombre adentro del verbo le das el trabajo entero: katrükachunge, «corta pasto», y corta a todos. Con -fi- y tüfachi le señalas uno: katrüfinge tüfachi kachu, «corta este pasto», y corta a ese, más hondo.','It is the same as in the yard. With the noun inside the verb you give him the whole job: katrükachunge, "cut grass", and he cuts them all. With -fi- and tüfachi you point at one: katrüfinge tüfachi kachu, "cut this grass", and he cuts that one, and deeper.')],guMenu)}
  choose({m:'',es:g.n+' · ¿Qué trabajo le das?',en:g.n+' · What job do you give him?'},[{m:'Katrükachunge!',g:en?'cut grass: hits them all':'¡corta pasto! golpea a todos',v:'all'},{m:'Katrüfinge tüfachi kachu!',g:en?'cut this grass: hits one, harder':'¡corta este pasto! a uno, más fuerte',v:'one'},
    {m:'Trarifinge!',g:g.tie>0?(en?'he is untangling the rope ('+g.tie+')':'está desenredando la cuerda ('+g.tie+')'):(en?'tie it up: it may lose its turn':'¡amárralo! puede perder su turno'),v:'tie',dis:g.tie>0},
    {m:'Kintulawennge!',g:sp<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'look for lawen: heals you all · 1 newen':'¡busca lawen! los cura a todos · 1 newen'),v:'heal',dis:sp<1}],v=>{if(v==='one'||v==='tie')return guTarget(e=>guDo(v,e));guDo(v,null)},false)}
function guTarget(cb){const al=aliveE();if(al.length===1)return cb(al[0]);choose({es:'¿A cuál?',en:'Which one?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return guMenu();cb(B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
function guPose(p,t,e){const g=B.gu;g.p=p;g.pt=g.p0=t;if(e){g.tx=e.px||90;g.ty=e._bse||138;g.th=(e._bse||138)-(e.py||90)}}
function guDo(v,tg){const g=B.gu,fx=[],fxe=[],W={all:['Katrükachunge!','¡Corta pasto!','Cut grass!'],one:['Katrüfinge tüfachi kachu!','¡Corta este pasto!','Cut this grass!'],tie:['Trarifinge!','¡Amárralo!','Tie it up!'],heal:['Kintulawennge!','¡Busca lawen!','Look for lawen!']}[v],head=L(S.name,...W);
  if(v==='one'){fx.push(g.n+' cuenta hasta uno, y corta.');fxe.push(g.n+' counts to one, and cuts.');kyHit(tg,Math.round(atk()*.85)+rnd(4)+1,fx,fxe);head.fx=()=>{guPose('run',30,tg);sfx('move')};const l=N(fx.join('\n'),fxe.join('\n'));l.fx=()=>{guPose('cut',22,tg);kyHitFx()};return kyAfterHits([head,l])}
  if(v==='all'){fx.push(g.n+' corta parejo, de lado a lado, como en una hilera de pasto.');fxe.push(g.n+' cuts evenly, from side to side, as he would a row of grass.');for(const e of aliveE())kyHit(e,Math.round(atk()*.5)+rnd(3)+1,fx,fxe);head.fx=()=>{guPose('sweep',44);sfx('move')};const l=N(fx.join('\n'),fxe.join('\n'));l.fx=()=>{B.shake=5;kyHitFx()};return kyAfterHits([head,l])}
  if(v==='tie'){g.tie=3;const boss=ET[tg.t].boss||ET[tg.t].mini,w=!!tg.wind,ok=w||Math.random()<(boss?.4:.85);head.fx=()=>{guPose('rope',48,tg);sfx('move')};if(ok){tg.wind=0;tg.stun=1}
    const l=ok?N(g.n+' tira la cuerda. '+tg.label+(w?' estaba tomando impulso, y se queda a medio camino.':' queda con las patas juntas, como una vaca en la marca.')+' Pierde su turno.',g.n+' throws the rope. '+tg.label+(w?' was gathering itself, and is stopped halfway.':' ends up with its legs together, like a cow at branding.')+' It loses its turn.'):N('La cuerda le resbala a '+tg.label+'. «Las vacas son más tranquilas», dice '+g.n+'.','The rope slips off '+tg.label+'. "Cows are calmer," says '+g.n+'.');
    l.fx=()=>{const p=epos(tg);pop(p.x,p.y-10,ok?'×':'…',ok?'#ffe890':'#c8c0b0');sfx(ok?'ok':'bad')};return say([head,l],enemyPhase)}
  S.sp--;const h=Math.min(maxHP()-S.hp,Math.round(maxHP()*.3)),d=B.dg&&B.dg.hp>0?Math.min(B.dg.max-B.dg.hp,Math.round(B.dg.max*.3)):0,k=Math.min(g.max-g.hp,Math.round(g.max*.3));S.hp+=h;B.shownHP=S.hp;if(d)B.dg.hp+=d;g.hp+=k;head.fx=()=>{guPose('heal',60);sfx('heal')};
  return say([head,N(g.n+' vuelve con un manojo de hojas apretado contra el pecho. Tú recuperas '+h+(B.dg&&B.dg.hp>0?', Kallfütrewa '+d:'')+', y él '+k+'.',g.n+' comes back with a bunch of leaves held against his chest. You recover '+h+(B.dg&&B.dg.hp>0?', Kallfütrewa '+d:'')+', and he recovers '+k+'.')],enemyPhase)}
/* how he looks: his own battle sheet, sixteen poses (Brandon, Dec 24: aukan_battle.png); only what leaves his hands is drawn: the flying loop, the cut grass, the leaves */
function guDraw(c){const g=B&&B.gu;if(!g)return;const F=GUI[GUEST[g.k].im];if(!F||!F.every(i=>i.naturalWidth))return;if(g.pt>0)g.pt--;if(g.pt===0){g.p=null;g.pt=-1}if(g.hit>0)g.hit--;
  const X0=LW-40,Y0=131,k=g.p?1-Math.max(0,g.pt)/g.p0:1,run=()=>2+Math.floor(frame/6)%2;let x=X0,y=Y0,i=frame%130<116?0:1,sy=1+.006*Math.sin(frame/17+1),arc=null,back=false;const ty=Math.min(142,(g.ty||138)+2);
  if(g.p==='run'){x=X0+(g.tx+40-X0)*k;y=Y0+(ty-Y0)*k;i=k>.86?4:run();sy=1}
  else if(g.p==='cut'){const q=Math.max(0,(k-.55)/.45);x=g.tx+40+(X0-g.tx-40)*q;y=ty+(Y0-ty)*q;i=k<.2?5:k<.45?6:k<.55?7:run();back=k>=.55;sy=1;if(k<.4)arc=k/.4}
  else if(g.p==='sweep'){const q=Math.sin(Math.min(1,k)*Math.PI);x=X0-(LW*.34)*q;y=Y0+8*q;i=k<.25?run():k<.4?8:k<.7?9:run();back=k>=.7;sy=1}
  else if(g.p==='rope'){i=k<.4?10:11;sy=1}
  else if(g.p==='heal'){i=k<.2?run():k<.55?12:13;back=k<.2;x=X0+(k<.2?60*k:k<.55?12:12*(1-k)*2.2);sy=1}
  if(g.hp<=0)i=15;else if(g.hit>0)i=14;
  if(B.intro>0)x+=Math.round(B.intro*1.3);const im=F[i],w=im.naturalWidth/2,h=im.naturalHeight/2;ell(c,x,y,20,3,'rgba(0,4,20,.36)');
  c.save();c.imageSmoothingEnabled=false;if(g.hp<=0)c.globalAlpha=.8;else if(g.hit>0&&frame%6<3)c.globalAlpha=.5;if(B.actor==='gu'&&!g.p&&frame%40<20)c.filter='brightness(1.16)';
  if(i===11&&k>.45){c.beginPath();c.rect(x-im.ax+22,y-h-2,w,h+4);c.rect(x-im.ax-1,y-h*.66,w,h);c.clip()}   /* the loop has left his hand */
  if(back){c.translate(Math.round(x*2)/2,0);c.scale(-1,1);c.drawImage(im,-im.ax,y-h*sy,w,h*sy)}else c.drawImage(im,Math.round((x-im.ax)*2)/2,Math.round((y-h*sy)*2)/2,w,h*sy);c.restore();
  if(g.hp<=0||g.hit>0)return;
  if(g.p==='sweep'&&k>.3&&k<.75){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';const q=(k-.3)/.45;for(let j=0;j<3;j++){c.strokeStyle='rgba(235,250,215,'+(.65*(1-q)*(1-j*.28))+')';c.lineWidth=5-j*1.4;c.beginPath();c.ellipse(x-54,y-12-j*3,60+q*60,14,0,Math.PI*(.15+q*.3),Math.PI*(.85+q*.3));c.stroke()}c.restore();
    if(frame%2===0)DGSP.push({x:x-40-Math.random()*90,y:y-6-Math.random()*20,vx:-1-Math.random(),vy:-.6-Math.random()*.7,l:26,t:0,w:1})}
  if(arc!=null){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.strokeStyle='rgba(245,255,225,'+(1-arc)+')';c.lineWidth=5*(1-arc)+1;c.beginPath();c.arc(g.tx+8,y-34,26,-.9-arc*.4,1.2+arc*.9);c.stroke();c.restore()}
  if(g.p==='rope'&&k>.45){const hx=x-26,hy=y-38,q=Math.min(1,(k-.45)*3.2),tx=hx-14+(g.tx-hx+14)*q,t2=hy+(g.ty-g.th*.6-hy)*q-Math.sin(q*3.14)*22,z=Math.max(0,(k-.76)*4);for(const [col,lw] of [['#2a1a10',3.4],['#b8623a',1.8]]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo((hx+tx)/2,Math.min(hy,t2)-16+k*22,tx,t2);c.stroke();c.beginPath();c.ellipse(tx,t2,q<1?10:19-6*Math.min(1,z),q<1?5:7,Math.sin(frame/3)*(q<1?.4:0),0,6.3);c.stroke()}}
  if(g.p==='heal'&&k>.55)for(let j=0;j<9;j++){const t=((k-.55)*2.2+j/9)%1,X=x-24-j*13,Y=y-8-t*48;c.save();c.globalAlpha=1-t;c.translate(X+Math.sin(t*6+j)*5,Y);c.rotate(t*4+j);c.fillStyle=j%3?'#6fbf5a':'#a8e07a';c.beginPath();c.ellipse(0,0,4,1.9,0,0,6.3);c.fill();c.restore()}}
{const _dp=kyDrawPartner;kyDrawPartner=function(c){try{guDraw(c)}catch(e){console.error('guDraw',e)}return _dp.apply(this,arguments)}}

/* ---------- on the road: two steps behind you, after the dog ---------- */
const GUF={id:'gu_fol',kind:'npc',look:'puauk',fol:1,fixed:1,x:0,y:0,fx:0,fy:0,ox:0,oy:0,dir:'down',mv:false,map:null,tr:[],talk:()=>guTalk()};
const guFolOn=()=>{const k=mode==='map'&&guK();return k&&!window.NM_HIDEDOG?k:null};
function guPlace(){let x=NMF.x,y=NMF.y;const free=(a,b)=>!(a===P.x&&b===P.y)&&!(a===NMF.x&&b===NMF.y)&&walk(a,b)&&!entAt(a,b),bk={up:[0,1],down:[0,-1],left:[1,0],right:[-1,0]}[P.dir||'down']||[0,1];
  for(const [px,py] of [[NMF.x,NMF.y],[P.x,P.y]]){const q=[bk,[0,1],[1,0],[-1,0],[0,-1]].find(([dx,dy])=>free(px+dx,py+dy));if(q){x=px+q[0];y=py+q[1];break}}   // a free tile beside the dog, never on top of anybody
  Object.assign(GUF,{x,y,ox:x,oy:y,fx:x,fy:y,mv:false,map:CUR,dir:P.dir||'down',tr:[[x,y],[NMF.x,NMF.y]],lp:[P.x,P.y]})}
{const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);try{const k=guFolOn(),i=ents.indexOf(GUF);if(!k){if(i>=0)ents.splice(i,1);GUF.map=null;return r}
  if(i<0||GUF.map!==CUR){GUF.look=GUEST[k].look;if(i<0)ents.push(GUF);guPlace()}
  const lp=GUF.lp;if(lp[0]!==P.x||lp[1]!==P.y){const d=Math.abs(lp[0]-P.x)+Math.abs(lp[1]-P.y);GUF.lp=[P.x,P.y];if(d>1)guPlace();else{GUF.tr.push([NMF.x,NMF.y]);while(GUF.tr.length>2)GUF.tr.shift();const q=GUF.tr[0];GUF.ox=GUF.x;GUF.oy=GUF.y;GUF.x=q[0];GUF.y=q[1];if(Math.abs(GUF.ox-GUF.x)+Math.abs(GUF.oy-GUF.y)>1){GUF.ox=GUF.x;GUF.oy=GUF.y}const dx=GUF.x-GUF.ox,dy=GUF.y-GUF.oy;if(dx||dy)GUF.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}}
  if(P.moving&&(GUF.ox!==GUF.x||GUF.oy!==GUF.y)){GUF.fx=GUF.ox+(GUF.x-GUF.ox)*P.t;GUF.fy=GUF.oy+(GUF.y-GUF.oy)*P.t;GUF.mv=true}else{GUF.fx=GUF.x;GUF.fy=GUF.y;GUF.ox=GUF.x;GUF.oy=GUF.y;GUF.mv=false}}catch(e){}return r}}
{const _it=interact;interact=function(){if(ents.includes(GUF)&&!active){const [dx,dy]=DV[P.dir]||[0,0];if(GUF.x===P.x+dx&&GUF.y===P.y+dy&&!(NMF.x===GUF.x&&NMF.y===GUF.y)&&!ents.some(e=>!e.fol&&e.x===GUF.x&&e.y===GUF.y)){GUF.dir=OPP[P.dir];sfx('ok');TALKER=GUF;return guTalk()}}return _it.apply(this,arguments)}}
function guTalk(){const F=S.flags;return say(CUR==='pu_d1'?[N('«Cuando era chico me perdí aquí», dice Aukan. «Mi mamá me encontró cantando. Ella, no yo. Yo seguí la voz.»','"I got lost in here when I was a boy," says Aukan. "My mother found me by singing. She sang, not me. I followed her voice."')]:CUR==='pu_d2'?[N(F.pu_m2?'Aukan se queda escuchando el saco vacío. «Había uno de mi papá», dice. No dice nada más.':'«Ellkaülün», lee Aukan en la pared. «Escondí cantos.» Sacude la cabeza. «Así, sin decir cuáles. Para que nadie los pida de vuelta.»',F.pu_m2?'Aukan stands listening to the empty sack. "There was one of my father\'s," he says. He says nothing more.':'"Ellkaülün," reads Aukan on the wall. "I hid songs." He shakes his head. "Just like that, without saying which ones. So that nobody asks for them back."')]:[N('Aukan se saca el gorro que no lleva puesto. «Es él, ¿no?», dice, muy bajito.','Aukan takes off a hat that he is not wearing. "That is him, is it not?" he says, very quietly.')])}

/* ---------- he comes, and he goes home ---------- */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(!nmOn()||!S||!S.flags||!M)return r;const F=S.flags;if(F.gu_auk===1&&!F.pu_boss)ents=ents.filter(e=>e.id!=='pu_auk');
  if(M.region==='nm6'&&F.pu_cave&&!F.pu_boss&&!F.gu_auk&&id!=='pu_ruka')setTimeout(guJoin,650);return r}}
function guJoin(){const F=S.flags;if(F.gu_auk||F.pu_boss||!M||M.region!=='nm6')return;if(active||mode!=='map')return setTimeout(guJoin,400);const e=ents.find(q=>q.id==='pu_auk');if(e)TALKER=e;
  say([N('Aukan te alcanza corriendo. Trae una hoz al cinto y una cuerda al hombro: las cosas de todos los días.','Aukan comes running after you. He has a sickle in his belt and a rope over his shoulder: his everyday things.'),
    N('«A las vacas las cuento yo», dice. «Al canto de mi mamá, también. Falta uno.»','"I am the one who counts the cows," he says. "And my mother\'s songs too. There is one missing."'),L('Aukan','Amuaiñ!','¡Vamos!','Let us go!'),
    DOGN('Kallfütrewa le huele las botas, estornuda, y se corre medio paso para hacerle lugar.','Kallfütrewa sniffs his boots, sneezes, and moves over half a step to make room for him.'),
    N('(Aukan te acompaña hasta que vuelva el canto. En batalla, su turno viene después del de Kallfütrewa.)','(Aukan is coming with you until the song is back. In battle, his turn comes after Kallfütrewa\'s.)')],()=>{F.gu_auk=1;ents=ents.filter(q=>q.id!=='pu_auk');persist();sfx('lvl')})}
{const _w=puWon;puWon=function(){const F=S.flags,was=F.gu_auk===1;if(!was)return _w.apply(this,arguments);const _say=say;let one=1;F.gu_auk=2;persist();   // his line goes in before the cave lets you out
  say=function(ls,cb){if(one&&Array.isArray(ls)){one=0;say=_say;ls=ls.concat([N('Aukan se queda con la cabeza levantada. Entre todo lo que pasa volando hay un silbido, dos notas, siempre las mismas. «Así llamaba mi papá al caballo», dice. Se seca la cara con la manga. «Vamos. Que mi mamá está esperando.»','Aukan stands with his head up. Among everything that flies past there is a whistle, two notes, always the same. "That is how my father used to call his horse," he says. He wipes his face with his sleeve. "Come on. My mother is waiting."'),
    N('En la puerta de la cueva cuelga la cuerda de un clavo. «Yo me quedo», dice. «Alguien tiene que contar las vacas. Usted siga: para eso es ñampulkafe.» (Aukan ya no pelea contigo.)','At the mouth of the cave he hangs his rope on a nail. "I am staying," he says. "Somebody has to count the cows. You go on: that is what a ñampulkafe is for." (Aukan no longer fights beside you.)')])}return _say.call(this,ls,cb)};
  try{return _w.apply(this,arguments)}finally{say=_say}}}
NM_TASKS.push(F=>F.gu_auk===1&&!F.pu_boss?[['Aukan',0,'Viene contigo. En batalla: con el nombre adentro (katrükachunge), a todos; con -fi- (katrüfinge tüfachi kachu), a uno.','He is with you. In battle: with the noun inside (katrükachunge), all of them; with -fi- (katrüfinge tüfachi kachu), one.']]:[]);

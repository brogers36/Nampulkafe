/* ============================================================
   ÑAMPULKAFE · KALLFÜTREWA FIGHTS (Dec 22, Brandon: "The dog should be able to fight in battle too with his own abilities")
   A round is: the hero, then Kallfütrewa, then the wekufü. He does not speak; you tell him what to do, one dog, one -nge:
     Ünatunge!    bite       a blow to one wekufü (it reaches the ones that fly)
     Wangkünge!   bark       stops whatever is about to charge, and may make the others lose their turn; he needs two rounds of breath
     Nümütunge!   sniff      finds the sore spot: the next blow to that wekufü hits harder, and you recover a word (+✦)
     Ingkaen!     defend me  he stands in front of you this round (-en: you to me)
     Lüpümnge!    blue fire  hits them all · 1 ✦ · from the first half of an oath on
     Wirarnge!    howl       heals you both · 1 ✦ · from the third half on
   There are two of you now, so the wekufü stand a little longer (ordinary ones +15 %, minibosses and oaths +35 %).
   He has life of his own (three quarters of yours). If he falls, his flame goes out and he comes back by himself after two rounds.
   Art: his battle sheet, sixteen poses (Brandon, Dec 24; src/namlastdata.js): 0 1 standing, 2 crouching, 3 leaping, 4 biting, 5 landing, 6 7 barking, 8 sniffing, 9 defending, 10 11 blue fire, 12 howling, 13 struck, 14 asleep, 15 when it is over.
   ============================================================ */
const NMDB=NMDGF.map(u=>{const o={im:null},i=new Image();i.onload=()=>{o.im=i;const [a,c]=mk(Math.ceil(i.width/2),Math.ceil(i.height/2));c.imageSmoothingEnabled=true;c.drawImage(i,0,0,i.width/2,i.height/2);a._hd2=()=>i;o.cv=a};i.src=u;return o});
const dgOn=()=>!!(B&&B.dg&&B.dg.hp>0);
{const _st=kyStart;kyStart=function(){_st.apply(this,arguments);if(B&&nmOn()&&S.flags.nm_dog&&!B.pt){const mx=Math.max(10,Math.round(maxHP()*.75))+(S.flags.nc_feria?4:0);B.dg={max:mx,hp:mx,hit:0,down:0,bk:0,p:null,pt:0};
    for(const e of B.en){const k=ET[e.t].boss||ET[e.t].mini?1.35:1.15;e.max=Math.round(e.max*k);e.hp=Math.round(e.hp*k)}}else if(B)B.dg=null}}
/* his turn comes after the hero's */
{const _ep=enemyPhase;enemyPhase=function(){if(B&&B.dg&&B.actor!=='dg'&&!B.dgDone&&!(B.koF!=null)&&S.hp>0&&aliveE().some(e=>e.hp>0)){B.dgDone=1;if(B.dg.hp>0)return dgMenu()}if(B&&B.actor==='dg')B.actor=null;return _ep.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);const d=B&&B.dg;if(d){B.dgDone=0;d.guard=0;if(d.bk>0)d.bk--;
  if(d.hp<=0&&++d.down>=2){d.down=0;d.hp=Math.round(d.max/2);pop(LW-132,96,'Kallfütrewa!','#9fd8ff');sfx('heal');d.p='howl';d.pt=30}}return r}}
/* some blows land on him; when he is told to defend, all of them do, and they hurt him less */
{const _rd=kyRedirect;kyRedirect=function(e,d,fx,fxe,hitsFx){const g=B&&B.dg;if(g&&g.hp>0&&(g.guard||Math.random()<.24)){const k=Math.max(1,Math.round(d*(g.guard?.55:.85)));g.hp=Math.max(0,g.hp-k);
    hitsFx.push(()=>{e.lunge=16;g.hit=12;pop(LW-132,96,'-'+k,'#ff9070')});const f=g.hp<=0;fx.push(e.label+(g.guard?' golpea, y Kallfütrewa recibe el golpe por ti':' golpea a Kallfütrewa')+' (−'+k+').'+(f?' Se le apaga la llama: vuelve en dos turnos.':''));
    fxe.push(e.label+(g.guard?' strikes, and Kallfütrewa takes the blow for you':' strikes Kallfütrewa')+' (−'+k+').'+(f?' His flame goes out: he is back in two turns.':''));return{skip:true}}
  return _rd.apply(this,arguments)}}
function dgMenu(){const en=S.gloss==='en',d=B.dg,n=nmHalves(),sp=S.sp||0;B.actor='dg';B.cursor=null;
  if(!S.flags.dg_told){S.flags.dg_told=1;persist();return say([DOGN('Kallfütrewa se pone a tu lado y te mira: espera que le digas algo.','Kallfütrewa takes his place beside you and looks at you: he is waiting for you to say something.'),
    N('Después de tu turno viene el suyo. Es uno solo, así que las órdenes le van con -nge. Y si le pides algo para ti, con -en: ingkaen, «defiéndeme».','His turn comes after yours. There is only one of him, so his orders take -nge. And if you ask him for something for yourself, -en: ingkaen, "defend me".')],dgMenu)}
  const o=[{m:'Ünatunge!',g:en?'bite one: damage':'¡muerde! a uno: daño',v:'bite'},
    {m:'Wangkünge!',g:d.bk>0?(en?'he is getting his breath back ('+d.bk+')':'está recuperando el aire ('+d.bk+')'):(en?'bark: stops a charge, startles the rest':'¡ladra! detiene una embestida, asusta al resto'),v:'bark',dis:d.bk>0},
    {m:'Nümütunge!',g:en?'sniff: finds the sore spot · +1 newen':'¡huele! encuentra dónde duele · +1 newen',v:'smell'},
    {m:'Ingkaen!',g:en?'defend me: takes the blows this round':'¡defiéndeme! recibe los golpes esta ronda',v:'guard'}];
  if(n>=1)o.push({m:'Lüpümnge!',g:sp<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'burn: blue fire, all of them · 1 newen':'¡quema! fuego azul, a todos · 1 newen'),v:'fire',dis:sp<1});
  if(n>=3)o.push({m:'Wirarnge!',g:sp<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'howl: heals you both · 1 newen':'¡aúlla! los cura a los dos · 1 newen'),v:'howl',dis:sp<1});
  choose({m:'',es:'Kallfütrewa · ¿Qué le dices?',en:'Kallfütrewa · What do you tell him?'},o,v=>{if(v==='bite'||v==='smell')return dgTarget(e=>dgDo(v,e));dgDo(v,null)},false)}
function dgTarget(cb){const al=aliveE();if(al.length===1)return cb(al[0]);choose({es:'¿A quién?',en:'Whom?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return dgMenu();cb(B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
function dgPose(p,t,e){const d=B.dg;d.p=p;d.pt=t;d.p0=t;if(e){d.tx=e.px||90;d.ty=(e._bse||138)}}
function dgDo(v,tg){const d=B.dg,fx=[],fxe=[],W={bite:['Ünatunge!','¡Muerde!','Bite!'],bark:['Wangkünge!','¡Ladra!','Bark!'],smell:['Nümütunge!','¡Huele!','Sniff!'],guard:['Ingkaen!','¡Defiéndeme!','Defend me!'],fire:['Lüpümnge!','¡Quema!','Burn!'],howl:['Wirarnge!','¡Aúlla!','Howl!']}[v];
  const head=L(S.name,W[0],W[1],W[2]);
  if(v==='bite'){const up=ET[tg.t].fly&&tg.gr<=0;fx.push('Kallfütrewa '+(up?'salta y lo alcanza en el aire.':'se lanza y muerde.'));fxe.push('Kallfütrewa '+(up?'leaps and reaches it in the air.':'lunges and bites.'));kyHit(tg,Math.round(atk()*.7)+rnd(4)+1,fx,fxe);head.fx=()=>{dgPose('run',34,tg);sfx('move')};
    const l=N(fx.join('\n'),fxe.join('\n'));l.fx=()=>{dgPose('bite',20,tg);kyHitFx()};return kyAfterHits([head,l])}
  if(v==='fire'){S.sp--;fx.push('La llama del lomo crece hasta el techo y corre por el suelo.');fxe.push('The flame on his back grows as high as the roof and runs along the ground.');for(const e of aliveE())kyHit(e,Math.round(atk()*.62)+rnd(3)+1,fx,fxe);head.fx=()=>{dgPose('fire',54);sfx('cast')};
    const l=N(fx.join('\n'),fxe.join('\n'));l.fx=()=>{B.flash=5;B.shake=6;kyHitFx()};return kyAfterHits([head,l])}
  if(v==='bark'){d.bk=3;head.fx=()=>{dgPose('bark',46);dgWoof()};let any=0;for(const e of aliveE()){const w=!!e.wind;if(w){e.wind=0;e.stun=1;any=1;fx.push(e.label+' pierde el impulso.');fxe.push(e.label+' loses its momentum.')}
      else if(!(ET[e.t].boss)&&Math.random()<(ET[e.t].mini?.3:.5)){e.stun=1;any=1;fx.push(e.label+' se asusta: pierde su turno.');fxe.push(e.label+' is startled: it loses its turn.')}}
    if(!any){fx.push('El ladrido retumba. Esta vez nadie se mueve.');fxe.push('The bark echoes. This time nobody flinches.')}return say([head,N(fx.join('\n'),fxe.join('\n'))],enemyPhase)}
  if(v==='smell'){tg.down=1;const g=(S.sp||0)<SPMAX;if(g)S.sp=(S.sp||0)+1;head.fx=()=>{dgPose('sniff',50)};const h=typeof KY_HABIT!=='undefined'&&KY_HABIT[tg.t],l=N('Kallfütrewa encuentra dónde le duele a '+tg.label+': el próximo golpe entra más hondo.'+(g?' (+✦)':'')+(h?'\nHuele a lo que hace siempre: '+h.es.toLowerCase():''),'Kallfütrewa finds where it hurts '+tg.label+': the next blow goes deeper.'+(g?' (+✦)':'')+(h?'\nIt smells of what it always does: '+h.en.toLowerCase():''));l.fx=()=>{const p=epos(tg);pop(p.x,p.y-10,'!','#9fd8ff');sfx('ok')};return say([head,l],enemyPhase)}
  if(v==='guard'){d.guard=1;head.fx=()=>dgPose('guard',9999);return say([head,N('Kallfütrewa se planta delante de ti, con las patas firmes y la llama alta.','Kallfütrewa plants himself in front of you, paws firm and flame high.')],enemyPhase)}
  if(v==='howl'){S.sp--;const h=Math.min(maxHP()-S.hp,Math.round(maxHP()*.35)),k=Math.min(d.max-d.hp,Math.round(d.max*.35));S.hp+=h;d.hp+=k;head.fx=()=>{dgPose('howl',70);dgHowl()};return say([head,N('El aullido es largo y tibio. Tú recuperas '+h+', él '+k+'.','The howl is long and warm. You recover '+h+', he recovers '+k+'.')],enemyPhase)}}
function dgWoof(){try{const c=AU.c;if(!c||AU.muted)return;for(const q of [0,.2]){const t=c.currentTime+q,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(330,t);o.frequency.exponentialRampToValueAtTime(110,t+.12);f.type='bandpass';f.frequency.value=700;f.Q.value=1.2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.8,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(f);f.connect(g);g.connect(AU.sfx);o.start(t);o.stop(t+.17)}}catch(e){}}
function dgHowl(){try{const c=AU.c;if(!c||AU.muted)return;const t=c.currentTime;for(const [m,v] of [[1,.3],[2.01,.09],[3.02,.03]]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(260*m,t);o.frequency.linearRampToValueAtTime(440*m,t+.35);o.frequency.setValueAtTime(440*m,t+.9);o.frequency.linearRampToValueAtTime(300*m,t+1.4);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.2);g.gain.linearRampToValueAtTime(.0001,t+1.45);o.connect(g);g.connect(AU.sfx);o.start(t);o.stop(t+1.5)}}catch(e){}}
/* how he looks in the fight */
const DGSP=[];
function dgDraw(c){const d=B&&B.dg;if(!d)return;if(d.pt>0&&d.pt<9999)d.pt--;if(d.pt===0){d.p=null;d.pt=-1}if(d.hit>0)d.hit--;if(!d.guard&&d.p==='guard')d.p=null;
  const X0=LW-132,Y0=141,k=d.p0?1-Math.max(0,d.pt)/d.p0:1;let x=X0,y=Y0,i=Math.floor(frame/34)%4===1?1:0,sy=1+.012*Math.sin(frame/14);
  const won=B.en.every(e=>e.dead||e.hp<=0);if(d.hp<=0)i=14;else if(d.hit>0)i=13;else if(won&&!d.p)i=15;
  else if(d.p==='run'){const q=Math.min(1,k*1.25);x=X0+(d.tx+26-X0)*q;y=Y0+(Math.min(142,d.ty+2)-Y0)*q-Math.sin(q*Math.PI)*16;i=q<.22?2:3;sy=1}
  else if(d.p==='bite'){const q=k;x=d.tx+26+(X0-d.tx-26)*Math.max(0,(q-.35)/.65);y=Math.min(142,d.ty+2)+(Y0-Math.min(142,d.ty+2))*q;i=q<.35?4:q<.6?5:0}
  else if(d.p==='bark'){i=6+Math.floor(k*4)%2;x+=-3*Math.abs(Math.sin(k*9))}else if(d.p==='sniff'){i=8;x-=14*Math.sin(k*Math.PI)}else if(d.p==='guard'){i=9;x-=14}
  else if(d.p==='fire'){i=k<.35?10:11}else if(d.p==='howl')i=12;
  if(B.intro>0)x+=Math.round(B.intro*1.3);const o=NMDB[i];if(!o||!o.cv)return;const cv0=o.cv,w=cv0.width,h=cv0.height;
  c.save();ell(c,x,Y0,w*.36,3,'rgba(0,4,20,.36)');if(d.hp>0){c.globalCompositeOperation='lighter';const r=d.guard?34:24,g=c.createRadialGradient(x,y-h/2,2,x,y-h/2,r);g.addColorStop(0,'rgba(80,160,255,'+(.16+.05*Math.sin(frame/9)+(d.guard?.14:0))+')');g.addColorStop(1,'rgba(60,120,255,0)');c.fillStyle=g;c.fillRect(x-r,y-h/2-r,r*2,r*2);c.globalCompositeOperation='source-over'}
  c.imageSmoothingEnabled=false;{if(d.hit>0&&frame%6<3)c.globalAlpha=.4;if(B.actor==='dg'&&!d.p&&frame%40<20)c.filter='brightness(1.18)';c.drawImage(cv0,Math.round(x-w/2),Math.round(y-h*sy),w,h*sy);c.filter='none'}c.restore();
  if(d.p==='bark')for(let q=0;q<3;q++){const t=(k*2.4+q/3)%1;c.strokeStyle='rgba(170,225,255,'+(.8*(1-t))+')';c.lineWidth=1.6;c.beginPath();c.arc(x-20,y-26,8+t*70,Math.PI*.78,Math.PI*1.22);c.stroke()}
  if(d.p==='sniff'&&frame%5===0)DGSP.push({x:x-26,y:y-8,vx:-.9-Math.random(),vy:(Math.random()-.5)*.6,l:26,t:0});
  if(d.p==='howl'&&frame%3===0)DGSP.push({x:x-14+Math.random()*30,y:y-20,vx:(Math.random()-.5)*.6,vy:-1.1,l:40,t:0,w:1});
  if(d.p==='fire'){const q=k;c.save();c.globalCompositeOperation='lighter';const xe=X0-q*(X0+20);for(let a=0;a<46;a++){const fx=xe+(X0-xe)*(a/46),t=(frame/7+a*1.7)%6.28,hh=(26+22*Math.sin(a*2.1+frame/5))*(1-Math.max(0,q-.75)*4)*(.5+.5*Math.min(1,(X0-fx)/60));if(hh<=0)continue;const g=c.createLinearGradient(0,Y0,0,Y0-hh);g.addColorStop(0,'rgba(210,245,255,.55)');g.addColorStop(.4,'rgba(70,160,255,.4)');g.addColorStop(1,'rgba(40,70,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(fx-5,Y0);c.quadraticCurveTo(fx-4,Y0-hh*.5,fx+Math.sin(t)*4,Y0-hh);c.quadraticCurveTo(fx+4,Y0-hh*.5,fx+5,Y0);c.fill()}c.restore()}
  c.save();c.globalCompositeOperation='lighter';for(let q=DGSP.length-1;q>=0;q--){const s=DGSP[q];s.t++;s.x+=s.vx;s.y+=s.vy;if(s.t>s.l){DGSP.splice(q,1);continue}c.fillStyle='rgba('+(s.w?'255,230,160,':'130,205,255,')+(1-s.t/s.l)+')';c.fillRect(Math.round(s.x),Math.round(s.y),2,2)}c.restore()}
{const _dp=kyDrawPartner;kyDrawPartner=function(c){const r=_dp.apply(this,arguments);try{dgDraw(c)}catch(e){console.error('dgDraw',e)}return r}}
/* the first and third halves give him something new */
{const _g=nmGainHalf;nmGainHalf=function(O,h,then){return _g.call(this,O,h,()=>{const n=nmHalves(),w=n===1?['Lüpümnge!','quemar con fuego azul a todos','burn them all with blue fire']:n===3?['Wirarnge!','aullar, y curarlos a los dos','howl, and heal you both']:null;if(!w)return then&&then();
  say([DOGN('La llama del lomo de Kallfütrewa crece un palmo, y él se mira la cola, sorprendido.','The flame on Kallfütrewa\'s back grows a hand higher, and he looks at his own tail, surprised.'),L('',w[0],'En batalla, ahora también sabe '+w[1]+'.','In battle, he now also knows how to '+w[2]+'.')],then)})}}

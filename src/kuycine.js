/* ============================================================
   KUYFI MAPU · THE BOSS ENDINGS AS MOVING PICTURES (Dec 11)
   The panel over the scene plays instead of standing still:
   · an illustration drifts in a slow push-in, with a vignette, a breathing warm light, and embers, ash, rain or motes moving across it;
   · with no "breaking out" picture yet, the wekufü is drawn shaking, light cracking out of it, and the light rising out of its chest into the spirit;
   · the freeing is drawn live: the light leaves what is left of the wekufü, circles the hero and Liwen while she sings
     (notes rise from her), settles on the ground with a ring of light, and the spirit forms out of it, with its instrument at its feet.
   Gemini's frames take over where they exist (tools/kuyfi_sprites.py): rel_<spirit> (four frames, the light turning into the spirit),
   the spirit's own poses (pullu_<k>), inst_<k> (the instrument on the ground); and DSEQ[boss] frame 4 (tools/kuyfi_defseq.py) for what is left.
   ============================================================ */
const KYC={shot:null,t0:0,last:0,raf:0,parts:[],fade:0,snap:null,acc:0};
const KY_CMOOD={ifunche:{bg:'#3a2216',glow:'255,190,120',mote:'ember'},trufken:{bg:'#2b2a31',glow:'255,150,80',mote:'ash'},
  mangin:{bg:'#1b2b2a',glow:'150,220,210',mote:'rain'},koylatufe:{bg:'#2d291a',glow:'255,220,140',mote:'motes'},
  lupumfe:{bg:'#3a2912',glow:'255,170,70',mote:'ember'},fitrun:{bg:'#29251f',glow:'230,210,170',mote:'ash'},
  fllallin:{bg:'#2a1e1a',glow:'240,200,160',mote:'motes'},awkin:{bg:'#1a1c27',glow:'200,190,255',mote:'motes'}};
function kyCMood(b){return KY_CMOOD[b]||{bg:'#2a2430',glow:'255,230,170',mote:'motes'}}
/* Dec 15: a picture with the hero in it may be drawn once per hero (ilu_x_millaray, ilu_x_ayelen ...); the plain one is Llanka */
function kyCImg(k){if(typeof KYPAN==='undefined'||!k)return null;const ok=i=>i&&i.complete&&i.naturalWidth?i:null;
  const h=typeof heroLook==='function'?heroLook():'';return ok(h&&KYPAN[k+'_'+h])||ok(KYPAN[k])}
function kyCSpr(k){const i=typeof GEMI!=='undefined'&&GEMI.en&&GEMI.en[k];return i&&i.width?i:null}
function kyCFrames(k){const a=typeof GEMI!=='undefined'&&GEMI.idl&&GEMI.idl[k];return a&&a.length&&a.every(i=>i&&i.width)?a:null}
function kyCLeft(k){const d=typeof DSEQ!=='undefined'&&DSEQ[k];return d&&d[3]&&d[3].im&&d[3].im.width?d[3].im:null}
function kyCHeroes(){const out=[];try{out.push(ctCharSpriteBig(heroLook(),'left',0))}catch(e){}
  try{let lw=null;if(typeof GEM_ON!=='undefined'&&GEM_ON&&GEM_READY){const base=heroLook()==='ayelen'?'millaray':'ayelen',key='KYPT'+base;
      if(GEMI.pc[base]){if(!CCACHE[key])CCACHE[key]=kyDye(ctCharSpriteBig(base,'left',0));lw=CCACHE[key]}}
    out.push(lw||ctCharSpriteBig('lof_ulcha','left',0))}catch(e){}
  return out}
function kyCine(shot){const c=kyPanEl();shot.id=shot.id||(shot.kind+'|'+(shot.img||'')+'|'+(shot.sp||''));
  const on=c.style.display==='block';
  if(KYC.shot&&on&&KYC.shot.id===shot.id)return;   // the same shot goes on playing
  if(KYC.shot&&on){if(!KYC.snap){KYC.snap=document.createElement('canvas');KYC.snap.width=640;KYC.snap.height=360}
    const s=KYC.snap.getContext('2d');s.clearRect(0,0,640,360);s.drawImage(c,0,0);KYC.fade=1;KYC.fadeT0=performance.now()}else KYC.fade=0;
  KYC.shot=shot;KYC.t0=performance.now();KYC.last=KYC.t0;KYC.parts=[];KYC.acc=0;
  c.style.display='block';requestAnimationFrame(()=>c.classList.add('on'));
  if(!KYC.raf)KYC.raf=requestAnimationFrame(kyCTick)}
function kyCStop(){KYC.shot=null}
function kyCTick(now){const c=document.getElementById('kypan');
  if(!KYC.shot||!c||c.style.display==='none'){KYC.raf=0;return}
  const sh=KYC.shot,t=(now-KYC.t0)/1000,dt=Math.min(.05,Math.max(0,(now-KYC.last)/1000));KYC.last=now;
  if(sh.then&&t>=sh.then.at){const n=sh.then.shot;sh.then=null;kyCine(n)}
  const g=c.getContext('2d'),cur=KYC.shot,tt=(now-KYC.t0)/1000;
  g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';(KY_SHOT[cur.kind]||KY_SHOT.still)(g,tt,cur,dt);g.restore();
  kyCParts(g,dt,cur);kyCVignette(g);
  if(KYC.fade>0){KYC.fade=1-(now-KYC.fadeT0)/700;if(KYC.fade>0){g.globalAlpha=KYC.fade;g.drawImage(KYC.snap,0,0);g.globalAlpha=1}}
  KYC.raf=requestAnimationFrame(kyCTick)}
const kyCE=x=>(1-Math.cos(Math.max(0,Math.min(1,x))*Math.PI))/2;
function kyCBg(g,m){const rg=g.createRadialGradient(320,200,20,320,200,420);rg.addColorStop(0,m.bg);rg.addColorStop(1,'#06050a');g.fillStyle=rg;g.fillRect(0,0,640,360)}
function kyCVignette(g){const rg=g.createRadialGradient(320,180,190,320,180,400);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=rg;g.fillRect(0,0,640,360)}
function kyCGlow(g,x,y,r,col,a){g.save();g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,255,255,'+(a*.55).toFixed(3)+')');rg.addColorStop(.3,'rgba('+col+','+(a*.45).toFixed(3)+')');rg.addColorStop(1,'rgba('+col+',0)');g.fillStyle=rg;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function kyCDraw(g,im,cx,base,k,flip,alpha,filt){if(!im)return;const w=im.width*k,h=im.height*k;g.save();g.imageSmoothingEnabled=false;if(alpha!=null)g.globalAlpha=alpha;if(filt)g.filter=filt;
  if(flip){g.translate(Math.round(cx+w/2),0);g.scale(-1,1);g.drawImage(im,0,Math.round(base-h),w,h)}else g.drawImage(im,Math.round(cx-w/2),Math.round(base-h),w,h);g.restore()}
function kyCNote(g,x,y,a,col){g.save();g.globalAlpha=a;g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),3,2);g.fillRect(Math.round(x)+2,Math.round(y)-7,1,7);g.fillRect(Math.round(x)+2,Math.round(y)-7,3,1);g.restore()}
/* ---------- the moving bits: embers, ash, rain, motes, notes, the light's trail ---------- */
function kyCSpawn(m,dt){const rate={ember:18,ash:14,rain:46,motes:12,snow:20}[m]||12;KYC.acc+=rate*dt;
  while(KYC.acc>=1){KYC.acc--;const p={k:m,life:0};
    if(m==='rain'){Object.assign(p,{x:Math.random()*700-30,y:-10,vx:-60,vy:420,max:1})}
    else if(m==='snow'){Object.assign(p,{x:Math.random()*640,y:-6,vx:10,vy:28+Math.random()*20,max:14,ph:Math.random()*6})}
    else Object.assign(p,{x:Math.random()*640,y:360+Math.random()*20,vx:(Math.random()-.5)*14,vy:-(m==='ember'?40+Math.random()*50:m==='ash'?14+Math.random()*16:10+Math.random()*14),max:m==='ember'?5+Math.random()*3:9+Math.random()*5,ph:Math.random()*6,s:m==='ash'?2+Math.round(Math.random()):Math.random()<.3?2:1});
    KYC.parts.push(p)}}
function kyCParts(g,dt,sh){const m=sh.mood||'motes';if(m!=='none')kyCSpawn(m,dt);
  g.save();
  for(const p of KYC.parts){p.life+=dt;p.x+=(p.vx+(p.k==='ash'||p.k==='motes'||p.k==='snow'?Math.sin(p.life*1.3+(p.ph||0))*10:0))*dt;p.y+=p.vy*dt;
    const f=p.life/p.max,a=Math.max(0,Math.min(1,Math.min(f*4,(1-f)*3)));if(a<=0)continue;
    if(p.k==='ember'){g.globalCompositeOperation='lighter';g.globalAlpha=a*(.6+.4*Math.sin(p.life*20));g.fillStyle=p.life%0.4<.2?'#ffb050':'#ff7a30';g.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}
    else if(p.k==='motes'){g.globalCompositeOperation='lighter';g.globalAlpha=a*(.45+.35*Math.sin(p.life*3+p.ph));g.fillStyle='#ffe6a8';g.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}
    else if(p.k==='ash'){g.globalCompositeOperation='source-over';g.globalAlpha=a*.55;g.fillStyle='#a8a4a8';g.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s-1||1)}
    else if(p.k==='snow'){g.globalCompositeOperation='source-over';g.globalAlpha=a*.8;g.fillStyle='#eef4ff';g.fillRect(Math.round(p.x),Math.round(p.y),2,2)}
    else if(p.k==='rain'){g.globalCompositeOperation='source-over';g.globalAlpha=.35;g.strokeStyle='#bcd8e0';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-6,p.y+16);g.stroke()}
    else if(p.k==='note'){g.globalCompositeOperation='lighter';kyCNote(g,p.x,p.y,a,p.c||'#ffe6a8')}
    else if(p.k==='spark'){g.globalCompositeOperation='lighter';g.globalAlpha=a;g.fillStyle=p.c||'#fff2c8';g.fillRect(Math.round(p.x),Math.round(p.y),2,2)}}
  g.restore();KYC.parts=KYC.parts.filter(p=>p.life<p.max&&p.y>-40&&p.y<420)}
function kyCPuff(x,y,n,c,sp,k){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(sp||60)*(.4+Math.random()*.8);KYC.parts.push({k:k||'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0,max:.5+Math.random()*.7,c})}}
/* ---------- the shots ---------- */
const KY_SHOT={
  // an illustration, moving slowly in, with a warm light breathing over it
  still(g,t,sh){const im=kyCImg(sh.img),m=kyCMood(sh.boss);g.fillStyle='#0d0b10';g.fillRect(0,0,640,360);
    if(!im)return KY_SHOT.spirit(g,t,sh);
    const e=kyCE(t/18),s=1.015+.075*e,w=640*s,h=360*s,dir=sh.dir||1;
    g.imageSmoothingEnabled=true;g.drawImage(im,-(w-640)*(dir>0?e:1-e),-(h-360)*(.35+.3*e),w,h);
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.06+.05*Math.sin(t*1.7);g.fillStyle='rgb('+m.glow+')';g.fillRect(0,0,640,360);g.restore()},
  // no "breaking out" picture: the wekufü shakes, light cracks out of it, and the light rises into the spirit
  brk(g,t,sh){const m=kyCMood(sh.boss);kyCBg(g,m);const S=kyCSpr(sh.boss),k=S?Math.max(1,Math.floor(220/S.height)):2,cx=320,base=318;
    g.save();g.globalAlpha=.5;g.fillStyle='#000';g.beginPath();g.ellipse(cx,base,90,10,0,0,Math.PI*2);g.fill();g.restore();
    const sh1=t<1.8?Math.round(Math.sin(t*46)*3*(1-t/1.8)):0,dim=t<2.6?1:Math.max(.3,1-(t-2.6)*.6),sink=t<2.6?0:Math.min(26,(t-2.6)*18);
    if(S){kyCDraw(g,S,cx+sh1,base+sink,k,true,t<2.6?1:Math.max(.25,1-(t-2.6)*.5),dim<1?'brightness('+dim.toFixed(2)+')':null);
      if(t<1.8&&(t*3.2)%1<.16){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55;kyCDraw(g,S,cx+sh1,base,k,true,.55);g.restore()}}
    const H=S?S.height*k:200,chx=cx,chy=base-H*.55;
    if(t>.5&&t<3.2){const q=kyCE((t-.5)/1.6),fade=t>2.6?1-(t-2.6)/.6:1;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+m.glow+','+(.85*fade).toFixed(2)+')';g.lineWidth=2;
      for(let i=0;i<9;i++){const a=i*0.698+.3,L=(30+((i*37)%50))*q;g.beginPath();g.moveTo(chx,chy);g.lineTo(chx+Math.cos(a)*L,chy+Math.sin(a)*L*.9);g.stroke()}g.restore()}
    if(t>1.2){const up=t>2.6?Math.min(70,(t-2.6)*60):0,r=(6+3*Math.sin(t*9))*(1+Math.min(1,(t-1.2)/1.2))+(t>3.2?(t-3.2)*40:0);
      kyCGlow(g,chx,chy-up,Math.min(130,r*4),m.glow,t>3.6?Math.max(0,1-(t-3.6)):1);if(t>2.6&&t<3.3&&Math.random()<.4)kyCPuff(chx,chy-up,2,'#fff2c8',40)}
    if(t>3.2&&sh.sp){const q=kyCE((t-3.2)/.8);g.save();g.globalAlpha=q;KY_SHOT.spirit(g,t-3.2,sh,0,true);g.restore()}},
  // the freeing: the light circles the two while Liwen sings, settles, and the spirit forms
  free(g,t,sh,dt){const m=kyCMood(sh.boss);kyCBg(g,m);const base=300;
    g.save();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,base-2,640,62);g.restore();
    const left=kyCLeft(sh.boss),S=left||kyCSpr(sh.boss);
    if(S){const k=Math.max(1,Math.floor(150/Math.max(S.height,60)));kyCDraw(g,S,140,base,k,!left,left?.9:.75,left?null:'brightness(.5)')}
    const hs=kyCHeroes();hs.forEach((h,i)=>{const k=2;g.save();g.globalAlpha=.45;g.fillStyle='#000';g.beginPath();g.ellipse(440+i*70,base,h.width*.9,6,0,0,Math.PI*2);g.fill();g.restore();kyCDraw(g,h,440+i*70,base,k,false)});
    const lwHead=hs[1]?{x:510,y:base-hs[1].height*2+6}:{x:510,y:190};
    if(t>.2&&t<3.4){sh._n=(sh._n||0)+dt;if(sh._n>.32){sh._n=0;KYC.parts.push({k:'note',x:lwHead.x+(Math.random()-.5)*16,y:lwHead.y,vx:(Math.random()-.5)*16,vy:-26,life:0,max:2.2,c:Math.random()<.5?'#ffe6a8':'#bfe8ff'})}}
    // the light's path
    let x,y;const C={x:475,y:base-62},Rx=150,Ry=52;
    if(t<.9){const q=kyCE(t/.9);x=150+(C.x-Rx-150)*q;y=base-70-60*q}
    else if(t<2.8){const q=(t-.9)/1.9,a=Math.PI+q*Math.PI*2.5;x=C.x+Math.cos(a)*Rx;y=C.y-20+Math.sin(a)*Ry}
    else{const q=kyCE(Math.min(1,(t-2.8)/.5)),a=Math.PI*3.5,x0=C.x+Math.cos(a)*Rx,y0=C.y-20+Math.sin(a)*Ry;x=x0+(300-x0)*q;y=y0+(base-30-y0)*q}
    const land=3.3;
    if(t<land){sh._tr=sh._tr||[];sh._tr.push([x,y]);if(sh._tr.length>26)sh._tr.shift();
      g.save();g.globalCompositeOperation='lighter';sh._tr.forEach(([a,b],i)=>{g.globalAlpha=i/sh._tr.length*.6;g.fillStyle='rgb('+m.glow+')';g.fillRect(Math.round(a)-1,Math.round(b)-1,3,3)});g.restore();
      kyCGlow(g,x,y,30+6*Math.sin(t*10),m.glow,.9);if(Math.random()<.3)KYC.parts.push({k:'spark',x,y,vx:(Math.random()-.5)*30,vy:(Math.random()-.5)*30,life:0,max:.6})}
    else{if(!sh._land){sh._land=1;kyCPuff(300,base-30,26,'#fff2c8',110);if(typeof sfx==='function')try{sfx('heal')}catch(e){}}
      const q=t-land;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+m.glow+','+Math.max(0,1-q/1.2).toFixed(2)+')';g.lineWidth=3;g.beginPath();g.ellipse(300,base-4,20+q*180,(20+q*180)*.22,0,0,Math.PI*2);g.stroke();g.restore();
      kyCGlow(g,300,base-36,Math.max(30,90-q*30),m.glow,Math.max(.25,1-q*.5));
      const I=kyCSpr('inst_'+(sh.k||''));if(I&&q>1.4){const a=Math.min(1,(q-1.4)/.6);kyCDraw(g,I,348,base+4,2,false,a)}
      const rel=kyCFrames('rel_'+(sh.sp||'').replace('pullu_',''));
      if(rel&&q<1.6){const f=rel[Math.min(rel.length-1,Math.floor(q/1.6*rel.length))];kyCDraw(g,f,300,base-24,2,false,1)}
      else{const a=rel?1:kyCE(q/1);g.save();g.globalAlpha=a;KY_SHOT.spirit(g,q,{sp:sh.sp,boss:sh.boss,small:1,x:300,base:base-24},0,true);g.restore()}}},
  // the spirit alone, large, breathing, with rings of sound
  spirit(g,t,sh,dt,over){const m=kyCMood(sh.boss);if(!over)kyCBg(g,m);const id=sh.sp,poses=kyCFrames(id)||[],S=kyCSpr(id);if(!S)return;
    const im=poses.length>1?poses[Math.floor(t/.38)%poses.length]:S,small=sh.small,k=small?2:Math.max(2,Math.floor(Math.min(200/S.height,260/S.width))),
      cx=sh.x||320,bob=Math.sin(t*2.3)*(small?3:6),base=(sh.base||(180+S.height*k/2))+bob,cy=base-S.height*k/2;
    for(let i=0;i<3;i++){const q=((t*.5+i/3)%1);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+m.glow+','+(.5*(1-q)).toFixed(2)+')';g.lineWidth=2;g.beginPath();g.arc(cx,cy,(small?18:40)+q*(small?50:120),0,Math.PI*2);g.stroke();g.restore()}
    kyCGlow(g,cx,cy,(small?50:110),m.glow,.22);kyCDraw(g,im,cx,base,k,false)}};
/* the old entry points, now moving */
function kyShowPanel(key,spirit,boss){kyCine(kyCImg(key)?{kind:'still',img:key,boss,mood:kyCMood(boss).mote}:{kind:'spirit',sp:spirit,boss,mood:'motes'})}
/* in battle: a Kuyfi boss with painted defeat frames (src/kuydefseq.js) breaks apart in them, through Game 1's engine, with no ngen waking */
{const _v=victory;victory=function(){
  if(S.flags&&S.flags.ky_open&&B&&!B.defA&&!B.o.final){const vb=B.en.find(e=>ET[e.t]&&ET[e.t].boss);
    if(vb&&typeof dseqOK==='function'&&dseqOK(vb.t)&&typeof dseqStart==='function'){vb.stag=1;vb.dead=true;vb.fadeT=0;dseqStart(vb,null);return}}
  return _v.apply(this,arguments)}}

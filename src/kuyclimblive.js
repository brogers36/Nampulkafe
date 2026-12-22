/* ============================================================
   THE CLIMB, ALIVE (Dec 16, Brandon: "anything else to make this more realistic and dynamic" ... "I like them all").
   1 the tower breathes: its cracks glow together, a heartbeat, faster as you near the crown, and the beat lights you
   2 the body sways: a slow drift, a lurch in gusts, a shudder through the section when its boss falls
   3 mist drifts across in front of you, from the arm upward
   4 (the gust's warning and the bronze bands: src/kuyclimbfight.js)
   5 a rolling stone casts a shadow where it is about to land
   6 cracked plates: they hold a moment under you, then give, and you slide down
   7 the kuku on your back calls out: a stone, a gust, the next part of the tower in sight
   8 the sound of height: wind that rises section by section and swells in the gusts, the city's hum fading below
   ============================================================ */
const KXL={sh:0,sway:0,mist:null,crk:{},ct:0,kuku:null,ku:0,seen:{},snd:null};
const kxlOn=()=>typeof M!=='undefined'&&M&&M.climb&&mode==='map'&&typeof KX!=='undefined'&&KX.body&&KX.n;
/* 1: the beat. Body frames 0 (dim), 1, 2 (bright): a double thump, then rest */
function kxBeat(){const per=Math.round(150-KX.n*14-(1-P.fy/(M.h-1))*14),ph=(frame%per)/per;return ph<.06?2:ph<.11?1:ph<.17?2:ph<.25?1:0}
/* 7: the kuku speaks over your shoulder (a bubble, not a dialogue) */
function kxKuku(t){KXL.kuku=t;KXL.ku=110}
/* 6: cracked plates: a few per section, on open stone away from rings, necks and bands */
function kxCracked(){const id=CUR;if(KXL.crk[id])return KXL.crk[id];const L=[],R=M.rows;
  for(let y=4;y<M.h-8;y++)for(let x=1;x<M.w-1;x++){if(R[y][x]!=='_'||y%6===2||(y+1)%6===2)continue;
    if(R[y][x-1]!=='_'||R[y][x+1]!=='_'||R[y-1][x]!=='_'||R[y+1][x]!=='_')continue;
    if(ents.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<3))continue;if(kxH(x,y,KX.n+500)<.06&&!L.some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<6))L.push([x,y])}
  return KXL.crk[id]=L.slice(0,5)}
/* 8: the sound */
function kxSound(on){if(typeof AU==='undefined'||!AU.c||!AU.noise)return;
  if(!KXL.snd&&on){const c=AU.c,mk2=(type,fq,q)=>{const s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;const f=c.createBiquadFilter();f.type=type;f.frequency.value=fq;f.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AU.m);s.start();return g};
    KXL.snd={wind:mk2('bandpass',420,.7),whistle:mk2('bandpass',1500,4),city:mk2('lowpass',170,.5)}}
  if(!KXL.snd)return;const t=AU.c.currentTime,set=(g,v)=>g.gain.setTargetAtTime(v,t,.5);
  if(!on){set(KXL.snd.wind,0);set(KXL.snd.whistle,0);set(KXL.snd.city,0);return}
  const n=KX.n,hf=1-P.fy/(M.h-1),gu=typeof kxfGust==='function'?kxfGust():0,hit=(typeof KXG!=='undefined'&&(KXG.on||KXG.warn>0))?1:0;
  set(KXL.snd.wind,.012+n*.007+gu*.03+hit*.06);set(KXL.snd.whistle,n*.0025+gu*.008+hit*.02);set(KXL.snd.city,Math.max(0,.05*(1-(n-1+hf)/3)))}
{const _rm=renderMap;renderMap=function(){
  if(!kxlOn()){if(KXL.snd&&frame%20===0)kxSound(false);return _rm.apply(this,arguments)}
  // 2: sway
  const gu=typeof kxfGust==='function'?kxfGust():0,hit=typeof KXG!=='undefined'&&(KXG.on||KXG.warn>0);
  const dx=Math.sin(frame/97)*.8+Math.sin(frame/41)*gu*1.2+(hit?(Math.random()-.5)*2:0)+(KXL.sh>0?(Math.random()-.5)*KXL.sh*.25:0),dy=Math.sin(frame/131)*.5+(KXL.sh>0?(Math.random()-.5)*KXL.sh*.15:0);
  if(KXL.sh>0)KXL.sh--;
  lx.save();lx.translate(Math.round(dx*2)/2,Math.round(dy*2)/2);const r=_rm.apply(this,arguments);lx.restore();
  const c=lx,cx=KX.cx,cy=KX.cy,hx=KX.hx,hy=P.fy*T+8-cy+VY;
  try{
  // 1: the beat lights you
  const b=kxBeat();if(b){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(hx,hy,2,hx,hy,26);g.addColorStop(0,'rgba(170,100,255,'+(b===2?.22:.12)+')');g.addColorStop(1,'rgba(120,60,220,0)');c.fillStyle=g;c.fillRect(hx-30,hy-30,60,60);c.restore()}
  // 6: cracked plates: drawn, and they give
  for(const [x,y] of kxCracked()){const X=x*T-cx+8,Y=y*T-cy+VY+8;if(X<-T||X>LW+T||Y<-T||Y>LH+T)continue;const here=P.x===x&&P.y===y&&!P.moving,k=here?Math.min(1,KXL.ct/50):0;
    c.save();c.translate(X+(here?(Math.random()-.5)*k*2:0),Y);c.strokeStyle='rgba(10,8,18,.9)';c.lineWidth=1;c.beginPath();c.moveTo(-6,-3);c.lineTo(-1,0);c.lineTo(4,-4);c.moveTo(-1,0);c.lineTo(1,6);c.moveTo(-1,0);c.lineTo(-5,4);c.stroke();
    c.strokeStyle='rgba(200,190,220,'+(.35+k*.4)+')';c.beginPath();c.moveTo(-6,-2);c.lineTo(-1,1);c.lineTo(4,-3);c.stroke();c.restore()}
  if(!active){const on=kxCracked().some(([x,y])=>P.x===x&&P.y===y&&!P.moving);
    if(on){KXL.ct++;if(KXL.ct===1&&!S.flags.kx_crack){S.flags.kx_crack=1;persist();say([N('La placa cruje bajo tus pies. Está rajada: no te quedes encima.','The plate creaks under your feet. It is cracked: do not stay on it.')])}
      if(KXL.ct>=50){KXL.ct=0;sfx('shatter');KX.flash=10;let ty=P.y;for(let q=0;q<3;q++){const ny=ty+1;if(ny<M.h&&WALK.has(grid[ny][P.x]))ty=ny;else break}
        if(ty!==P.y){P.ox=P.x;P.oy=P.y;P.y=ty;P.t=0;P.moving=true;P.spd=.16}}}else KXL.ct=0}
  // 3: mist in front, from the arm upward
  if(KX.n>=3){if(!KXL.mist)KXL.mist=Array.from({length:7},(_,i)=>({x:(i*97)%400,y:20+(i*53)%170,w:70+(i*31)%70,s:.25+(i%3)*.12}));
    const th=[0,0,0,.16,.22,.26][KX.n]*(1+gu*.8);for(const q of KXL.mist){const x=((q.x+frame*q.s*(1+gu*2))%(LW+q.w*2))-q.w;
      const g=c.createRadialGradient(x,q.y,2,x,q.y,q.w*.6);g.addColorStop(0,'rgba(200,205,235,'+th.toFixed(2)+')');g.addColorStop(1,'rgba(200,205,235,0)');c.fillStyle=g;c.save();c.translate(x,q.y);c.scale(1,.35);c.translate(-x,-q.y);c.fillRect(x-q.w,q.y-q.w,q.w*2,q.w*2);c.restore()}}
  // 7: the kuku: a stone coming down your column, the next boss in sight
  if(!active&&!KXL.ku){if(KX.hz&&KX.hz.some(o=>{const y=kxHzY(o);return Math.abs(o.x-P.x)<=1&&y<P.y&&P.y-y<4}))kxKuku('Kura küpalelu!');
    else{const bo=ents.find(e=>e.boss&&!(e.flag&&S.flags[e.flag])&&Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<8);if(bo&&!KXL.seen[bo.id]){KXL.seen[bo.id]=1;kxKuku('Fey ta tüfa.')}}}
  if(KXL.ku>0){KXL.ku--;if(KXL.ku>10&&typeof bubble==='function')bubble(hx,hy-24,KXL.kuku);if(!KXL.ku)KXL.kuku=null}
  if(frame%20===0)kxSound(true)}catch(e){}
  return r}}
/* 5: the stone's shadow where it is about to land, a tile and more below it, growing as it comes */
{const _ds=kxDrawStone;kxDrawStone=function(c,X,Y,o){try{const k=.5+.5*Math.sin(frame/6);c.fillStyle='rgba(0,0,10,'+(.25+.1*k)+')';c.beginPath();c.ellipse(X+8,Y+T*1.4+8,5+2*k,2,0,0,6.283);c.fill()}catch(e){}return _ds.apply(this,arguments)}}
/* 2: the shudder when a part of the tower falls; 7: the kuku when a gust hits */
{const _kw=kfWon;kfWon=function(){KXL.sh=50;sfx('hurt');return _kw.apply(this,arguments)}}
{const _g=kxwGust;kxwGust=function(){kxKuku('Nünge!');return _g.apply(this,arguments)}}

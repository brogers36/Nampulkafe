/* ============================================================
   THE METRO IN GEMINI'S DRAWINGS (Dec 15). Brandon: "The metro also needs art updates for the cyberpunk theme."
   tools/kuyfi_metro.py cuts the sheets into KMA (src/kuymetroart_data.js), all at 2x. Here they replace what src/kuymetro.js
   drew in code, in the two metro maps only:
     ground  the floor (2 x 2 tiles a texture), the walls that face a floor, the platform edges with their amber strip,
             the track bed in the pit (the lit footbridge stays), the tunnel mouth, the departure boards, the map of the lines
     props   the pillars, the konew turnstile (closed, then open once answered), the benches ('1 1') and bins ('2') of the
             platform, the escalator and the emergency stairs; sorted with the people, so you walk behind a pillar
   Until the pictures have loaded (or if they are missing) the code-drawn metro stays.
   ============================================================ */
const KMAI={};
{const ld=u=>{const i=new Image();i.src=u;return i};if(typeof KMA!=='undefined')for(const k in KMA)KMAI[k]=Array.isArray(KMA[k])?KMA[k].map(ld):ld(KMA[k])}
function kmaReady(){if(typeof KMA==='undefined')return false;const ok=i=>i&&i.complete&&i.naturalWidth;for(const k in KMAI){const v=KMAI[k];if(Array.isArray(v)?!v.every(ok):!ok(v))return false}return true}
function kmaHere(){return typeof M!=='undefined'&&M&&M.indoor&&M.cyber&&(CUR==='kf_metro'||CUR==='kf_m1')&&kmaReady()}
/* a 1x canvas of a 2x drawing: the 1x frame draws it small, the 2x frame draws the drawing itself (src/kuybattle2x.js) */
function kmaCv(im,w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.imageSmoothingEnabled=true;c.drawImage(im,0,0,w,h);cv._hd2=()=>im;return cv}
/* the future city's own hdProp does not look at _hd2: these come first */
{const _h=hdProp;hdProp=function(cv,lk){if(cv&&cv._hd2&&cv._kma&&typeof hdLandOn==='function'&&hdLandOn())return cv._hd2();return _h.apply(this,arguments)}}
function kmaWall(x,y){const a=(X,Y)=>X<0||Y<0||X>=M.w||Y>=M.h||M.rows[Y][X]==='%';return a(x,y)}
function kmaPillar(x,y){const a=kmaWall;return a(x,y)&&!a(x-1,y)&&!a(x+1,y)&&!a(x,y-1)&&!a(x,y+1)}
/* the city's night filter is for the code-drawn props: these are drawn at night already */
{const _f=kcFilter;kcFilter=function(src){if(src&&src._kma)return src;return _f.apply(this,arguments)}}
/* ---- the ground ---- */
{const _kg=kcGround;kcGround=function(cv,f){const r=_kg.apply(this,arguments);if(!kmaHere())return r;
  const c=cv.getContext('2d'),w=M.w,h=M.h,Rr=M.rails,inPit=(x,y)=>Rr&&y>=Rr[0]&&y<=Rr[1]&&x>=Rr[2]&&x<=Rr[3],br=x=>M.bridge&&x>=M.bridge[0]&&x<=M.bridge[1];
  c.save();c.imageSmoothingEnabled=false;
  const cell=(im,x,y,sy)=>c.drawImage(im,(x%2)*32,sy==null?(y%2)*32:sy,32,32,x*T,y*T,T,T);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(inPit(x,y)&&!br(x))continue;if(inPit(x,y))continue;
    if(kmaWall(x,y)&&!kmaPillar(x,y)){let near=false;for(let dy=-1;dy<=1&&!near;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&!kmaWall(X,Y)&&!inPit(X,Y)){near=true;break}}
      if(near){cell(KMAI.wall,x,y);if(y+1<h&&!kmaWall(x,y+1)){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x*T,y*T+T-2,T,2)}}else{c.fillStyle='#04050b';c.fillRect(x*T,y*T,T,T)}}
    else cell(KMAI.floor,x,y)}
  if(Rr){const [y0,y1,x0,x1]=Rr,Y0=y0*T,H=(y1-y0+1)*T;
    for(let x=x0;x<=x1;x++){if(br(x))continue;c.drawImage(KMAI.track,(x%2)*32,0,32,64,x*T,Y0,T,H);
      if(y0>0&&!kmaWall(x,y0-1))cell(KMAI.edge,x,y0-1,32);
      if(y1+1<h&&!kmaWall(x,y1+1)){c.save();c.translate(0,(y1+1)*T*2+T);c.scale(1,-1);cell(KMAI.edge,x,y1+1,32);c.restore()}}
    if(M.tunnel){const g=c.createLinearGradient((x1-4)*T,0,(x1+1)*T,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=g;c.fillRect((x1-4)*T,Y0,5*T,H);
      // Dec 15: the mouth seen from above. The tracks run left-right into it, so the portal is a wall across the pit, seen
      // edge-on: a steel frame from one platform edge to the other, red lamps at its ends, and beyond it the tunnel, dark,
      // with the rails running on into it (the face-on arch, KMAI.tunnel, stood across the tracks and read as a door)
      const fx=(x1-1)*T+6,fy0=Y0-7,fy1=Y0+H+5;
      {const g=c.createLinearGradient(fx+6,0,(x1+1)*T,0);g.addColorStop(0,'rgba(2,3,8,.5)');g.addColorStop(1,'rgba(2,3,8,.96)');c.fillStyle=g;c.fillRect(fx+6,Y0,(x1+1)*T-fx-6,H);c.fillStyle='rgba(2,3,8,.45)';c.fillRect(fx+6,Y0,(x1+1)*T-fx-6,4)}
      c.fillStyle='#161a24';c.fillRect(fx,fy0,7,fy1-fy0);c.fillStyle='#3c4658';c.fillRect(fx,fy0,2,fy1-fy0);c.fillStyle='#262c3a';c.fillRect(fx+2,fy0,1,fy1-fy0);
      c.fillStyle='#0a0c12';c.fillRect(fx+7,fy0,1,fy1-fy0);c.fillStyle='#4e5a70';c.fillRect(fx,fy0,7,1);
      for(let y=fy0+5;y<fy1-3;y+=7){c.fillStyle='#5a667e';c.fillRect(fx+4,y,1,1)}
      for(const ly of [fy0+3,fy1-5]){const g=c.createRadialGradient(fx+3.5,ly+1,0,fx+3.5,ly+1,7);g.addColorStop(0,'rgba(255,60,60,.55)');g.addColorStop(1,'rgba(255,60,60,0)');
        c.fillStyle=g;c.fillRect(fx-4,ly-6,15,14);c.fillStyle='#ff3a3a';c.fillRect(fx+2,ly,3,2);c.fillStyle='#ffc0c0';c.fillRect(fx+3,ly,1,1)}}}
  /* the boards on the walls (empty), and the map of the lines */
  (M.screens||[]).forEach(([tx,ty],k)=>{const im=KMAI.board[(k+1)%3];c.drawImage(im,tx*T+1,ty*T+11-21,32,Math.round(32*im.naturalHeight/im.naturalWidth))});
  if(M.linemap){const [lx,ly,lw]=M.linemap,im=KMAI.linemap,W=lw*T;c.drawImage(im,lx*T,ly*T,W,Math.round(W*im.naturalHeight/im.naturalWidth))}
  c.restore();return r}}
/* the code-drawn boards and line map stay off while the drawn ones are up */
{const _ko=kcOver;kcOver=function(c){if(!kmaHere())return _ko.apply(this,arguments);const sc=M.screens,lm=M.linemap;M.screens=[];M.linemap=null;try{return _ko.apply(this,arguments)}finally{M.screens=sc;M.linemap=lm}}}
/* ---- the props ---- */
{const _bl=buildLayers;buildLayers=function(){const r=_bl.apply(this,arguments);try{if(kmaHere())kmaProps()}catch(e){console.warn('kma',e)}return r}}
function kmaProps(){const w=M.w,h=M.h,P=(o,cv)=>{cv._kma=1;o.cvs=cv;PROPS.push(o)};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=M.rows[y][x];
    if(kmaPillar(x,y)){const im=KMAI.pillar[(x+y)%2];P({y:y+.9,dx:x*T+3,dy:y*T+T-36+1,sh:[x*T+8,y*T+15,6,2]},kmaCv(im,11,36))}
    else if(ch==='K'){const cC=kmaCv(KMAI.gate,16,23),cO=kmaCv(KMAI.gate_open,16,23);cC._kma=cO._kma=1;const fl='t:'+CUR+':'+x+','+y;
      const o={y:y+.9,dx:x*T,dy:y*T+T-23+1,sh:[x*T+8,y*T+15,7,2]};Object.defineProperty(o,'cvs',{get:()=>S.flags[fl]?cO:cC,set:()=>{}});PROPS.push(o)}
    else if(ch==='1'&&(x===0||M.rows[y][x-1]!=='1'))P({y:y+.9,dx:x*T+2,dy:y*T+T-21+1,sh:[x*T+16,y*T+15,13,2]},kmaCv(KMAI.bench,28,21))
    else if(ch==='2')P({y:y+.9,dx:x*T+4,dy:y*T+T-16+1,sh:[x*T+8,y*T+15,5,2]},kmaCv(KMAI.bin,9,16))
    else if(ch==='S'){const em=CUR==='kf_m1',im=em?KMAI.emergency:KMAI.escalator,H=em?36:32,W=Math.round(im.naturalWidth*H/im.naturalHeight);
      P({y:y-.5,dx:x*T+8-(W>>1),dy:y*T+T-H+2,sh:[x*T+8,y*T+15,1,1]},kmaCv(im,W,H))}}}
/* Game 1's bench and pot tiles are not these: '1' and '2' are only the metro's (solid, drawn above) */

/* ============================================================
   SANTIAGO OF ANOTHER TIME, as a city of the future (Dec 12, later). Brandon: it "needs to look cyberpunk and
   futuristic. It looks too much like the present Kewün version of Santiago."
   The plaza keeps its plan (the climb starts here, the kuku waits here) but is redrawn at load:
   - night: every surface goes to dark blue steel; grass and leaves become cold teal light; the windows of the
     blocks light up cyan, magenta and amber, a third of them dark
   - the ground: wet black paving with thin lines of light in the seams, puddles that hold the colours, a road edged
     in cyan with a magenta centre line, crossings of light, the fountain a lit pool
   - over it, moving: lamps that pour coloured light, neon signs on the blocks, holograms over the lawns, vehicles
     passing overhead with their shadows, rain
   The story decides what the signs show. Ngoymalchefe has taken the words, so every sign is lit and EMPTY: bars of
   light where letters were, a voice-line on the hologram that runs flat. Drawn before the HUD, and without the grey
   tint of "another time" (which would kill the colour).
   ============================================================ */
if(MAPS.kf_stgo){MAPS.kf_stgo.cyber=1;MAPS.kf_stgo.fog=0}
const KC={cars:[{y:26,v:1.3,c:'255,80,200',x:0},{y:150,v:-.9,c:'90,240,255',x:300},{y:226,v:1.7,c:'255,190,90',x:140}],rain:[]};
for(let i=0;i<80;i++)KC.rain.push([Math.random(),Math.random(),.6+Math.random()*.8]);
const kcH=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
const KC_NEON=[[90,240,255],[255,80,200],[255,190,90]];
function kcFilter(src,prop){const w=src.width,h=src.height;if(!w||!h)return src;const [cv,c]=mk(w,h);c.drawImage(src,0,0);let id;try{id=c.getImageData(0,0,w,h)}catch(e){return src}const d=id.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],L=(r*.3+g*.59+b*.11)/255;
    if(g>r*1.06&&g>b*1.06){const sp=kcH(x,y)<.025;d[i]=sp?120:6+L*26;d[i+1]=sp?255:36+L*96;d[i+2]=sp?240:46+L*104;continue}               // leaf and lawn: cold teal light
    if(prop&&b>r+14&&b>=g&&L>.5){const k=kcH(x>>3,y>>4);                                        // a window, a lamp head, a lit sign
      if(k<.34){d[i]=14;d[i+1]=16;d[i+2]=30}else{const n=KC_NEON[Math.floor(kcH(x>>3,(y>>4)+7)*3)],f=.7+L*.3;d[i]=n[0]*f;d[i+1]=n[1]*f;d[i+2]=n[2]*f}continue}
    d[i]=8+L*52;d[i+1]=12+L*58;d[i+2]=30+L*96}
  c.putImageData(id,0,0);return cv}
function kcGround(cv,f){const c=cv.getContext('2d'),w=M.w,h=M.h,at=(x,y)=>x<0||y<0||x>=w||y>=h?'':M.rows[y][x];
  c.save();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=at(x,y),X=x*T,Y=y*T;
    if(ch===','){c.fillStyle='rgba(0,0,8,.35)';c.fillRect(X,Y,T,T);c.fillStyle='rgba(0,225,255,.11)';if(x%2===0)c.fillRect(X,Y,1,T);if(y%2===0)c.fillRect(X,Y,T,1)}
    else if(ch==='='){c.fillStyle='rgba(0,0,6,.5)';c.fillRect(X,Y,T,T);
      if(at(x,y-1)!=='='&&at(x,y-1)!=='c'){c.fillStyle='rgba(90,240,255,.85)';c.fillRect(X,Y+1,T,1);c.fillStyle='rgba(90,240,255,.18)';c.fillRect(X,Y+2,T,3)}
      if(at(x,y+1)!=='='&&at(x,y+1)!=='c'){c.fillStyle='rgba(90,240,255,.85)';c.fillRect(X,Y+T-2,T,1);c.fillStyle='rgba(90,240,255,.18)';c.fillRect(X,Y+T-5,T,3)}
      if(at(x,y+1)==='='&&x%2===0){c.fillStyle='rgba(255,80,200,.9)';c.fillRect(X+2,Y+T-1,10,2)}}
    else if(ch==='c'){c.fillStyle='rgba(0,0,6,.5)';c.fillRect(X,Y,T,T);c.fillStyle='rgba(120,245,255,'+(.55+.15*f)+')';for(let k=1;k<T;k+=4)c.fillRect(X+k,Y+1,2,T-2)}
    else if(ch==='Y'){c.fillStyle='rgba(120,255,240,.5)';for(let k=0;k<4;k++)c.fillRect(X+2+((k*7+x*3)%13),Y+2+((k*5+y*7)%13),1,1)}
    else if(ch==='_'&&M.indoor){c.fillStyle='rgba(60,90,160,.22)';c.fillRect(X,Y,T,T);c.fillStyle='rgba(0,225,255,.1)';if(x%2===0)c.fillRect(X,Y,1,T);c.fillRect(X,Y,T,1);
      if(at(x,y+1)==='%'){c.fillStyle='rgba(255,190,90,.75)';c.fillRect(X,Y+T-2,T,1)}}                                    // a line of amber light along the foot of every wall
    else if(ch==='~'){c.fillStyle='rgba(60,230,255,'+(.4+.1*f)+')';c.fillRect(X,Y,T,T);c.fillStyle='rgba(230,255,255,.6)';c.fillRect(X+((x*5+f*3)%12),Y+((y*7+f*4)%12),3,1)}}
  /* puddles that hold the colours of the signs */
  for(let i=0;i<22;i++){const x=Math.floor(kcH(i,3)*w),y=Math.floor(kcH(i,5)*h);if(at(x,y)!==','&&at(x,y)!=='=')continue;const n=KC_NEON[i%3],X=x*T+8,Y=y*T+8,rx=9+kcH(i,7)*12,ry=3+kcH(i,9)*4;
    const g=c.createRadialGradient(X,Y,1,X,Y,rx);g.addColorStop(0,'rgba('+n.join(',')+',.3)');g.addColorStop(1,'rgba('+n.join(',')+',0)');c.fillStyle=g;c.save();c.translate(X,Y);c.scale(1,ry/rx);c.translate(-X,-Y);c.beginPath();c.arc(X,Y,rx,0,6.3);c.fill();c.restore()}
  c.restore()}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  if(M&&M.cyber){try{LAYERS=LAYERS.map((l,f)=>{const n=kcFilter(l,0);kcGround(n,f);return n});const memo=new Map();
      for(const p of PROPS){if(!p.cvs)continue;if(!memo.has(p.cvs))memo.set(p.cvs,kcFilter(p.cvs,1));p.cvs=memo.get(p.cvs)}}catch(e){}}
  return r}}
function kcOver(c){const cx=CAM.x,cy=CAM.y-VY,W=LW,H=LH,mw=M.w*T;c.save();
  /* lamps pour coloured light */
  c.globalCompositeOperation='lighter';let li=0;
  for(const p of PROPS){if(!p.lamp)continue;const n=KC_NEON[li++%2],X=p.dx+5-cx,Y=p.dy+5-cy;if(X<-50||X>W+50||Y<-50||Y>H+50)continue;const a=.34+.06*Math.sin(frame/23+li);
    const g=c.createRadialGradient(X,Y,1,X,Y+14,40);g.addColorStop(0,'rgba('+n.join(',')+','+a+')');g.addColorStop(1,'rgba('+n.join(',')+',0)');c.fillStyle=g;c.fillRect(X-42,Y-30,84,84)}
  c.globalCompositeOperation='source-over';
  /* neon signs on the blocks: lit, and empty */
  const sign=(x,y,w,h,k,vert)=>{const X=x-cx,Y=y-cy;if(X<-w||X>W||Y<-h||Y>H)return;const n=KC_NEON[k%3],dead=(k%5===3)&&((frame+k*31)%190<26),fl=dead?.15:.85+.15*Math.sin(frame/7+k);
    c.fillStyle='rgba(6,6,16,.85)';c.fillRect(X,Y,w,h);c.strokeStyle='rgba('+n.join(',')+','+fl+')';c.lineWidth=1;c.strokeRect(X+.5,Y+.5,w-1,h-1);
    c.globalCompositeOperation='lighter';c.fillStyle='rgba('+n.join(',')+','+.16*fl+')';c.fillRect(X-3,Y-3,w+6,h+6);c.globalCompositeOperation='source-over';
    c.fillStyle='rgba('+n.join(',')+','+fl*.9+')';
    if(vert)for(let i=0;i<4;i++)c.fillRect(X+2,Y+3+i*6,w-4-((i+k)%3),3);else for(let i=0;i<4;i++){const bw=5+((i*3+k)%4)*2;c.fillRect(X+3+i*((w-6)/4),Y+3,Math.min(bw,(w-6)/4-2),h-6)}};
  (M.screens||[]).forEach(([tx,ty],k)=>sign(tx*T,ty*T+2,34,9,k+1,0));   // blank boards indoors
  [1,7,13,19,26,32,37].forEach((tx,k)=>{if(M.rows[1]&&M.rows[1][tx]==='h'&&M.rows[1][tx+2]==='h')sign(tx*T+2,30-(k%2)*9,42,10,k,0)});   // only where there is a block to hang them on
  [2,8,13,19,25,31,36].forEach((tx,k)=>{const r=M.rows[M.h-2];if(r&&r[tx]==='h')sign(tx*T+3,M.h*T-58-(k%2)*4,9,28,k+2,1)});
  /* holograms over the lawns: a voice-line that runs flat, and a mouth that says nothing */
  const holo=(x,y,kind)=>{const X=Math.round(x-cx),Y=Math.round(y-cy+Math.sin(frame/30+x)*2),w=56,h=30;if(X<-w||X>W||Y<-h-20||Y>H)return;
    c.fillStyle='rgba(90,240,255,.10)';c.beginPath();c.moveTo(X+w/2-3,Y+h+16);c.lineTo(X+2,Y+h);c.lineTo(X+w-2,Y+h);c.lineTo(X+w/2+3,Y+h+16);c.fill();
    c.fillStyle='rgba(20,70,90,.42)';c.fillRect(X,Y,w,h);c.strokeStyle='rgba(120,245,255,.8)';c.strokeRect(X+.5,Y+.5,w-1,h-1);
    c.fillStyle='rgba(160,250,255,.10)';for(let k=(frame>>1)%3;k<h;k+=3)c.fillRect(X+1,Y+k,w-2,1);
    c.strokeStyle='rgba(200,255,255,.95)';c.beginPath();
    if(kind){const ph=(frame%240)/240;for(let i=0;i<=w-8;i++){const amp=ph<.25?Math.sin(i*.7+frame*.3)*7*(1-ph*4)*Math.sin(i/(w-8)*3.14):0;i?c.lineTo(X+4+i,Y+h/2+amp):c.moveTo(X+4+i,Y+h/2+amp)}c.stroke()}
    else{const o=3+3*Math.abs(Math.sin(frame/26));c.ellipse(X+w/2,Y+h/2,9,o,0,0,6.3);c.stroke();c.fillStyle='rgba(200,255,255,.8)';for(let i=0;i<3;i++)if((frame>>4)%4>i)c.fillRect(X+w/2+14+i*4,Y+h/2-1,2,2)}};
  for(const [hx,hy,hk] of (M.holo||[[9.5,6,1],[20.5,6,0]]))holo(hx*T+20,hy*T-26,hk);
  /* traffic overhead, and its shadow on the plaza */
  if(!M.indoor)for(const k of KC.cars){k.x+=k.v;if(k.x>mw+140)k.x=-140;if(k.x<-140)k.x=mw+140;const X=Math.round(k.x-cx),Y=Math.round(k.y-cy),d=k.v>0?1:-1;if(X<-70||X>W+70||Y<-12||Y>H+24)continue;
    c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(X,Y+20,9,3,0,0,6.3);c.fill();
    const g=c.createLinearGradient(X-d*52,0,X,0);g.addColorStop(0,'rgba('+k.c+',0)');g.addColorStop(1,'rgba('+k.c+',.55)');c.fillStyle=g;c.fillRect(Math.min(X,X-d*52),Y-1,52,2);
    c.fillStyle='#0c0e1c';c.fillRect(X-8,Y-3,16,6);c.fillStyle='#262c4a';c.fillRect(X-5,Y-5,10,3);c.fillStyle='rgba('+k.c+',1)';c.fillRect(X-d*8-1,Y-2,2,4);c.fillStyle='#f4fbff';c.fillRect(X+d*7,Y-1,2,2)}
  /* rain */
  c.strokeStyle='rgba(170,205,255,.22)';c.lineWidth=1;c.beginPath();
  if(!M.indoor)for(const r of KC.rain){const y=((r[1]*H+frame*4.2*r[2])%(H+12))-6,x=((r[0]*W-frame*1.1*r[2])%W+W)%W;c.moveTo(x,y);c.lineTo(x-2,y+7)}c.stroke();
  const vg=c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.05);vg.addColorStop(0,'rgba(10,4,26,0)');vg.addColorStop(1,'rgba(10,4,26,.5)');c.fillStyle=vg;c.fillRect(0,0,W,H);
  c.restore()}
{const _dh=drawHUD;drawHUD=function(c){if(M&&M.cyber&&mode==='map'){try{kcOver(c)}catch(e){}}return _dh.apply(this,arguments)}}

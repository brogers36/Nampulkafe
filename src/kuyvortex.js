/* ============================================================
   THE TUNNEL OF TIME, redrawn (Dec 12, later). Brandon: the time-travel animations "need a lot of work to look more
   dynamic and realistic". Until now the tunnel was a picture drawn three times at growing sizes, with rings over it.
   This is a real tunnel: every pixel of the screen is given an angle around the eye and a depth down the tube, once,
   and each frame the walls are looked up in a texture that slides toward you and twists. So the walls stream past,
   the far end stays far, the eye can wander and the whole tube can turn, at any speed.
   - the walls' texture is cut from Gemini's own tunnel pictures when they have loaded (unrolled around their eye, so
     the rings of words become bands that rush by), over veined light made here; without the art, the veins alone
   - kyVortex(c,W,H,o) draws it; o: z (how far you have fallen), rot, twist, ex/ey (where the eye is, off centre),
     a and b (two textures) with mix between them, glow (the colour of the far end), eye (how big the far end is), blur
   - kvStreaks: light tearing past; kvBolt: a crack of lightning along the wall; kvCard: a picture of some year flung past
   Used by the journey to the past (src/kuytime.js), the pull and the passage (src/kuyfinale.js) and the ending.
   ============================================================ */
const KV={W:0,H:0,ang:null,dep:null,fog:null,buf:null,bc:null,img:null,tex:{},art:{}};
function kvInit(W,H){if(KV.W===W&&KV.H===H)return;KV.W=W;KV.H=H;const w2=W*2,h2=H*2;
  KV.ang=new Uint16Array(w2*h2);KV.dep=new Float32Array(w2*h2);KV.fog=new Uint8Array(w2*h2);
  const R=Math.hypot(W,H)*.62;
  for(let y=0;y<h2;y++)for(let x=0;x<w2;x++){const dx=x-W,dy=(y-H)/.84,r=Math.hypot(dx,dy),i=y*w2+x;
    KV.ang[i]=Math.round((Math.atan2(dy,dx)/6.2832+.5)*1024)&1023;KV.dep[i]=2600/(r+5);KV.fog[i]=Math.min(255,Math.round(r/R*255))}
  const [b,bc]=mk(W,H);KV.buf=b;KV.bc=bc;KV.img=bc.createImageData(W,H)}
const KV_PAL={cold:[[4,8,34],[36,96,210],[214,244,255]],warm:[[30,13,5],[196,112,38],[255,238,196]],violet:[[12,6,30],[112,58,196],[242,224,255]],pale:[[34,34,64],[150,152,204],[255,250,236]],snow:[[20,30,52],[120,160,214],[250,252,255]]};
/* veined light, the same at both ends of the texture so it never shows a seam */
function kvProc(pal){const P=KV_PAL[pal]||KV_PAL.violet,t=new Uint8Array(1024*256*3);
  const lat=(gu,gv,s)=>{const g=new Float32Array(gu*gv);for(let i=0;i<g.length;i++){let h=(i*374761393+s*668265263)|0;h=(h^(h>>>13))*1274126177|0;g[i]=((h^(h>>>16))>>>0)/4294967296}
    return(u,v)=>{const fu=u*gu/1024,fv=v*gv/256,u0=Math.floor(fu),v0=Math.floor(fv),a=fu-u0,b=fv-v0,sa=a*a*(3-2*a),sb=b*b*(3-2*b),A=(x,y)=>g[((y%gv+gv)%gv)*gu+((x%gu+gu)%gu)];
      return (A(u0,v0)*(1-sa)+A(u0+1,v0)*sa)*(1-sb)+(A(u0,v0+1)*(1-sa)+A(u0+1,v0+1)*sa)*sb}};
  const n1=lat(8,3,1),n2=lat(24,5,2),n3=lat(64,12,3),n4=lat(14,2,4);
  for(let v=0;v<256;v++)for(let u=0;u<1024;u++){const base=n1(u,v)*.55+n2(u,v)*.3+n3(u,v)*.15,vein=Math.pow(1-Math.abs(2*n4(u+n2(u,v)*120,v)-1),9),ring=(v%64)<2?.3:0;
    let k=Math.min(1,base*.8+vein*.55+ring);k=k*k*(3-2*k);const i=(v*1024+u)*3,a=k<.5?P[0]:P[1],b=k<.5?P[1]:P[2],f=k<.5?k*2:k*2-1;
    t[i]=a[0]+(b[0]-a[0])*f;t[i+1]=a[1]+(b[1]-a[1])*f;t[i+2]=a[2]+(b[2]-a[2])*f}
  return t}
/* a tunnel picture unrolled around its eye: across is the way round, down is the way out from the eye */
function kvFromArt(im,ex,ey,r0,r1,under,w){const S2=640,[cv,c]=mk(S2,S2);c.imageSmoothingEnabled=true;c.drawImage(im,0,0,S2,S2);let d;try{d=c.getImageData(0,0,S2,S2).data}catch(e){return under}
  const t=new Uint8Array(1024*256*3);
  for(let v=0;v<256;v++){const rr=(r0+(r1-r0)*v/255)*S2;for(let u=0;u<1024;u++){const a=(u/1024-.5)*6.2832,x=Math.round(ex*S2+Math.cos(a)*rr),y=Math.round(ey*S2+Math.sin(a)*rr),i=(v*1024+u)*3;
      if(x<0||y<0||x>=S2||y>=S2){t[i]=under[i];t[i+1]=under[i+1];t[i+2]=under[i+2];continue}const j=(y*S2+x)*4;
      t[i]=Math.min(255,d[j]*w+under[i]*(1-w)*1.1);t[i+1]=Math.min(255,d[j+1]*w+under[i+1]*(1-w)*1.1);t[i+2]=Math.min(255,d[j+2]*w+under[i+2]*(1-w)*1.1)}}
  return t}
function kvTex(key){const ok=i=>i&&i.complete&&i.naturalWidth>0,G=typeof GEMI!=='undefined'?GEMI:null;
  if(!KV.tex[key])KV.tex[key]=kvProc(key==='passage'?'pale':key);
  if(!KV.art[key]){let im=null,p=null;
    if(key==='cold'&&G&&G.en&&ok(G.en.tt_tunnel_cold)){im=G.en.tt_tunnel_cold;p=[.5,.5,.03,.5,.62]}
    else if(key==='warm'&&G&&G.en&&ok(G.en.tt_tunnel_warm)){im=G.en.tt_tunnel_warm;p=[.5,.5,.03,.5,.62]}
    else if(key==='passage'&&typeof PBGI!=='undefined'&&ok(PBGI.passage)){im=PBGI.passage;p=[.765,.44,.04,.42,.6]}
    if(im){KV.art[key]=1;KV.tex[key]=kvFromArt(im,p[0],p[1],p[2],p[3],KV.tex[key],p[4])}}
  return KV.tex[key]}
function kyVortex(c,W,H,o){kvInit(W,H);const A=kvTex(o.a||'violet'),Bt=o.b?kvTex(o.b):null,m=Bt?Math.max(0,Math.min(1,o.mix||0)):0,mi=Math.round(m*256),d=KV.img.data,w2=W*2;
  const ox=Math.max(0,Math.min(W,Math.round(W/2-(o.ex||0)))),oy=Math.max(0,Math.min(H,Math.round(H/2-(o.ey||0))));
  const rotU=Math.round((o.rot||0)*1024/6.2832),z=o.z||0,tw=o.twist||0,g=o.glow||[255,255,255],eye=Math.max(8,Math.round((o.eye||.2)*255)),dk=o.dark==null?1:o.dark;
  const ang=KV.ang,dep=KV.dep,fog=KV.fog;let p=0;
  for(let y=0;y<H;y++){let i=(y+oy)*w2+ox;for(let x=0;x<W;x++,i++,p+=4){const dv=dep[i];let v=(dv+z)&511;if(v>255)v=511-v;const u=(ang[i]+rotU+(dv*tw*4|0))&1023,t=((v<<10)|u)*3;
      let r=A[t],gg=A[t+1],b=A[t+2];if(mi){r+=(Bt[t]-r)*mi>>8;gg+=(Bt[t+1]-gg)*mi>>8;b+=(Bt[t+2]-b)*mi>>8}
      const f=fog[i];if(f<eye){const k=(f*256/eye)|0,k2=k*k>>8;r=g[0]+((r-g[0])*k2>>8);gg=g[1]+((gg-g[1])*k2>>8);b=g[2]+((b-g[2])*k2>>8)}
      else if(f>150){const k=256-(((f-150)*dk)|0);r=r*k>>8;gg=gg*k>>8;b=b*k>>8}                         // the rim falls into shadow
      d[p]=r;d[p+1]=gg;d[p+2]=b;d[p+3]=255}}
  KV.bc.putImageData(KV.img,0,0);c.drawImage(KV.buf,0,0);
  const bl=o.blur==null?.5:o.blur;if(bl>0){const ex=W/2+(o.ex||0),ey=H/2+(o.ey||0);c.save();c.globalCompositeOperation='lighter';
    for(const [s,a] of [[1.05,.13],[1.12,.08],[1.22,.05]]){c.globalAlpha=a*bl;c.drawImage(KV.buf,ex-ex*s,ey-ey*s,W*s,H*s)}c.restore()}}   // the picture smeared outward from the eye: speed
function kvStreaks(c,W,H,ex,ey,t,spd,col,n){const cx=W/2+ex,cy=H/2+ey;c.save();c.lineWidth=1;c.globalCompositeOperation='lighter';
  for(let i=0;i<(n||70);i++){const a=i*2.39996+Math.sin(i*12.9898)*.7,ph=((t*spd*.012*(1+(i%5)*.22)+i*.137)%1),r0=8+ph*ph*Math.max(W,H)*.75,len=4+ph*ph*46*spd,al=Math.sin(ph*Math.PI)*.45;
    c.strokeStyle='rgba('+col+','+al+')';c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0*.84);c.lineTo(cx+Math.cos(a)*(r0+len),cy+Math.sin(a)*(r0+len)*.84);c.stroke()}
  c.restore()}
function kvBolt(c,W,H,ex,ey,seed,life,col){const cx=W/2+ex,cy=H/2+ey,rn=k=>{let h=(seed*374761393+k*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
  let a=rn(1)*6.283,r=14+rn(2)*20;c.save();c.globalCompositeOperation='lighter';
  for(const [lw,al] of [[5,.18],[2.5,.45],[1,1]]){c.strokeStyle='rgba('+col+','+al*life+')';c.lineWidth=lw;c.beginPath();let aa=a,rr=r;c.moveTo(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr*.84);
    for(let k=0;k<11;k++){aa+=(rn(10+k)-.5)*.5;rr+=10+rn(30+k)*18;c.lineTo(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr*.84)}c.stroke()}
  c.restore()}
/* a picture of some year, flung out of the eye and past you, turning */
function kvCard(c,W,H,ex,ey,im,ph,ang,w0){if(!im||!(im.width||im.naturalWidth))return;const cx=W/2+ex,cy=H/2+ey,k=ph*ph,r=6+k*Math.max(W,H)*.7,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,w=(w0||70)*(.08+k*1.5),h=w*ih/iw;
  c.save();c.translate(cx+Math.cos(ang)*r,cy+Math.sin(ang)*r*.84);c.rotate(Math.sin(ph*5+ang)*.5+ph*1.2);c.globalAlpha=Math.sin(Math.min(1,ph*1.15)*Math.PI)*.92;
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-w/2-1,-h/2-1,w+2,h+2);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
/* ---- the hero falling through time (Dec 13). Brandon: "the player animation while time traveling looks really rigid. It
   needs to be animated with moving limbs and facial expressions."  Until now the tunnels played the fall sheet's top row,
   which is one standing pose turned four ways, so nothing on the body moved.
   kyTumbleSet(): Gemini's tumble sheet when it has come (tumble_<hero>, docs/Kuyfi_Mapu_viaje_tumble_Gemini.docx: three looping rows
   of four, panic / spinning / steadying, the limbs and the face changing frame to frame); until then the fall sheet's
   middle row (arms up, the face going from a shout to wide eyes to steadier to eyes shut), played as a swing.
   kyTumble(c,x,y,t,o): draws it with the body's own motion on top: the row picked by o.phase (0 panic, 1 spin, 2 steady),
   a sway, a squash and stretch, and the clothes and hair fluttering upward in the wind of the fall (the picture drawn in
   thin strips, each pushed sideways a little, more toward the top). o: s scale, rot, a alpha, flut (flutter, 0-1). ---- */
function kyTumbleSet(){const G=typeof GEMI!=='undefined'?GEMI:null,ok=i=>i&&i.complete&&i.naturalWidth>0,h=typeof heroLook==='function'?heroLook():'';
  const T=G&&G.idl&&G.idl['tumble_'+h];if(T&&T.length>=12&&T.every(ok))return {k:'tumble',f:T};
  const F=G&&G.idl&&G.idl['fall_'+h];if(F&&F.length>=8&&F.slice(4,8).every(ok))return {k:'fall',f:F};
  return null}
const KT_SEQ=[[4,5,4,5,5,4],[5,6,5,7,6],[6,7,7,6]],KT_SP=[6,8,11];
function kyTumbleImg(set,t,phase){const r=Math.max(0,Math.min(2,Math.round(phase||0)));
  if(set.k==='tumble')return set.f[r*4+Math.floor(t/[5,6,8][r])%4];
  const q=KT_SEQ[r];return set.f[q[Math.floor(t/KT_SP[r])%q.length]]}
function kyTumble(c,x,y,t,o){o=o||{};const set=o.set||kyTumbleSet();if(!set)return false;const im=o.im||kyTumbleImg(set,t,o.phase);if(!im)return false;
  const r=Math.max(0,Math.min(2,Math.round(o.phase||0))),s=o.s==null?1:o.s,sw=[.22,.12,.06][r],sq=[.07,.05,.03][r];
  let rot=(o.rot||0)+Math.sin(t*[.16,.09,.05][r])*sw;const k=Math.sin(t*[.34,.22,.14][r]);
  if(set.k==='tumble'){   // the tumble art is drawn facing the viewer, hair streaming up: only the spinning row turns all the way round;
    // panic and steadying lean (a fifth of the scene's turn) and stay the right way up, and the turn is eased so a change of row never snaps
    const wr=v=>{v%=2*Math.PI;return v>Math.PI?v-2*Math.PI:v<-Math.PI?v+2*Math.PI:v},want=r===1?rot:wr(rot)*.2+Math.sin(t*[.16,.09,.05][r])*sw;
    const K=kyTumble.K||(kyTumble.K={a:want,t:t});if(Math.abs(t-K.t)>30)K.a=want;K.t=t;K.a+=wr(want-K.a)*.1;rot=K.a}
  const w=im.width,h=im.height,flut=(o.flut==null?(set.k==='tumble'?0:1):o.flut)*[2.2,1.6,1][r];   // the tumble art has its own streaming hair and clothes
  c.save();c.globalAlpha=o.a==null?1:o.a;c.translate(x,y);c.rotate(rot);c.scale(s*(1+sq*k),s*(1-sq*k));
  if(flut>.2&&h>8){const st=2;for(let yy=0;yy<h;yy+=st){const up=1-yy/h,dx=Math.sin(t*.45+yy*.35)*flut*up*up;c.drawImage(im,0,yy,w,Math.min(st,h-yy),-w/2+dx,-h/2+yy,w,Math.min(st,h-yy))}}
  else c.drawImage(im,-w/2,-h/2);
  c.restore();return true}
/* ---- Dec 18 (Brandon): Liwen and the kuku fall through time too, not as stiff little figures. kyTumbleWho(c,who,x,y,t,o):
   their own Gemini sheet when it has come (tumble_liwen / tumble_kuku, docs/Kuyfi_Mapu_Liwen_kuku_tumble_Gemini.docx: same
   three rows as the heroes'), else a stand-in from their 2x battle sheets with the same sway, squash and flutter: the hurt
   pose for the panic and spin (arms flung, hair streaming), the arms-up pose (Liwen) or the singing pose (the kuku) for the
   steady glide. Returns false when there is no art yet (the caller then draws the small figure). ---- */
function kyTumbleWho(c,who,x,y,t,o){o=o||{};const ok=i=>i&&i.complete&&i.naturalWidth>0,G=typeof GEMI!=='undefined'?GEMI:null;
  const T=G&&G.idl&&G.idl['tumble_'+who];
  if(T&&T.length>=12&&T.every(ok)){const K0=kyTumble.K;kyTumble.K=kyTumbleWho['K'+who];const r=kyTumble(c,x,y,t,Object.assign({},o,{set:{k:'tumble',f:T}}));kyTumbleWho['K'+who]=kyTumble.K;kyTumble.K=K0;return r}
  if(typeof kyHbOk!=='function'||!kyHbOk('h2',who))return false;
  const ph=Math.round(o.phase||0),im=KYHBI.h2[who][o.pose!=null?o.pose:(ph>=2?2:3)];if(!ok(im))return false;
  return kyTumble(c,x,y,t,Object.assign({},o,{set:{k:'fall',f:[]},im,s:(o.s==null?1:o.s)*.66,flut:o.flut==null?1:o.flut}))}

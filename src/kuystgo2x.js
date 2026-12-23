/* ============================================================
   SANTIAGO OF ANOTHER TIME AT 2x (Dec 14). Brandon: "Can we do the same thing now for all of Santiago".
   The lof got a 2x ground and 2x objects; the city of the future gets the same, in its own night colours:
   - the ground: the fine ground (gpix at GS=2, src/kuyhd.js) goes through the night filter of kuycyber.js and then gets its
     lines of light at the fine size: one-pixel seams between the slabs, thin cyan kerbs, a finer crossing, puddles
   - the blocks: drawn here in code at 2x (the game makes them in many sizes): dark steel with panel seams, floor bands with a
     thread of neon, windows with frames, blinds and the glow of the room behind (a third dark, as before), air conditioners,
     balconies, cables, conduits, roof gear with a red warning light; shutters and lit shopfronts on the street; doors lit
     from inside; the metro stair; murals become blank screens (Ngoymalchefe has taken the words)
   - railings and benches: drawn here at 2x (they tile along the street)
   - lamps, stalls, the shelter, cars, the metro sign and the trees: Gemini's 2x drawings, keyed "<object>@future" in
     KYLAND (tools/kuyfi_land.py); until they come, the filtered classic object, enlarged
   - the overlay (signs, holograms, traffic overhead, rain): drawn at the fine size
   ============================================================ */

/* a fix (Dec 14): src/kuystage.js made 'w' a written page you can step on, but in Santiago 'w' is the iron railing; there a
   page was drawn behind every railing and the railings could be walked through. In the city 'w' is a railing again */
{const _dc=dynCanvas,EMPTY=mk(1,1)[0];dynCanvas=function(ch,f){if(ch==='w'&&M&&M.urban)return EMPTY;return _dc.apply(this,arguments)}}
{const _w=walk;walk=function(x,y){if(M&&M.urban&&inB(x,y)&&grid[y][x]==='w')return false;return _w.apply(this,arguments)}}

/* which classic canvas each city object is (the filter of kuycyber.js copies the tags to its night version) */
{const _b=buildingCanvas;buildingCanvas=function(bw,bh,seed,opt){const cv=_b.apply(this,arguments);if(cv&&!cv._bld)cv._bld=[bw,bh,seed,opt||{}];return cv}}
{const tag=(name,f)=>{const _o=window[name];if(typeof _o!=='function')return;window[name]=function(){const cv=_o.apply(this,arguments);if(cv&&!cv._lk)f(cv,arguments);return cv}};
  tag('lampCanvas',cv=>cv._lk='lamp');tag('benchCanvas',cv=>cv._lk='bench');tag('railCanvas',cv=>cv._lk='rail');tag('shelterCanvas',cv=>cv._lk='shelter');
  tag('stallCanvas',(cv,a)=>cv._lk='stall_'+((a[0]|0)%3));tag('metroHoleCanvas',cv=>cv._lk='metro_stair');tag('metroTotemCanvas',cv=>cv._lk='metro_totem');
  tag('vehicleCanvas',(cv,a)=>{const n=a[0],seed=a[1];cv._lk=n>=3?'bus':n<=1?'moto':'car_'+(Math.floor(h2(seed,2,77)*5)%3);cv._flip=h2(seed,1,77)<.5})}
{const _f=kcFilter;kcFilter=function(src,prop){const n=_f.apply(this,arguments);if(n&&src&&n!==src){for(const k of ['_lk','_bld','_flip'])if(src[k]!==undefined)n[k]=src[k];n._cy=1}return n}}

const SG2={};
const sgRGB=h=>HX(h),sgMix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],sgK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const SG_WALLS=[['#151b34','#222b4e','#0b0f20'],['#1c1532','#2b2048','#0f0a1e'],['#10212a','#1a323e','#081318'],['#1a1c25','#282c3a','#0d0f15']];

/* a block of the future city at 2x: same footprint and same anchor as buildingCanvas(bw,bh,seed,opt) */
function stgoBld2x(bw,bh,seed,opt){opt=opt||{};const key='sb'+bw+'x'+bh+':'+seed+':'+(opt.door??'')+(opt.shop?'s':'')+(opt.mural?'m':'')+(opt.metro?'M':'');if(SG2[key])return SG2[key];
  const K=2,top=12,W0=bw*16,H0=bh*16,Wc=(W0+2)*K,Hc=(H0+top+2)*K,ox=K,oy=(top+1)*K,Wf=W0*K,Hf=H0*K,tf=top*K;
  const {cv,c,id,put}=px2(Wc,Hc),d=id.data;
  const r=k=>h2(seed,k,91),tall=bh>=3,house=!tall,P=SG_WALLS[Math.floor(r(1)*SG_WALLS.length)].map(sgRGB),NE=KC_NEON[Math.floor(r(13)*3)],NE2=KC_NEON[(Math.floor(r(13)*3)+1+Math.floor(r(14)*2))%3];
  const get=(u,v)=>{const i=(v*Wc+u)*4;return [d[i],d[i+1],d[i+2]]},add=(u,v,col,a)=>{if(u<0||v<0||u>=Wc||v>=Hc)return;const i=(v*Wc+u)*4;if(!d[i+3])return;d[i]+=(col[0]-d[i])*a;d[i+1]+=(col[1]-d[i+1])*a;d[i+2]+=(col[2]-d[i+2])*a};
  const box=(u0,v0,w,h,col)=>{for(let v=v0;v<v0+h;v++)for(let u=u0;u<u0+w;u++)put(u,v,col)};
  /* the facade: lit from the upper left, panel seams, floor bands with a thread of neon */
  for(let v=oy;v<oy+Hf;v++)for(let u=ox;u<ox+Wf;u++){const fx=(u-ox)/Wf,fy=(v-oy)/Hf;let k=1+(.5-fx)*.18-Math.max(0,fy-.6)*.3;
    if((u-ox)%16===15)k*=.72;else if((u-ox)%16===0)k*=1.08;const n=h2(u,v,77);if(n<.06)k*=.9;else if(n>.95)k*=1.07;put(u,v,sgK(P[0],k))}
  const floors=house?1:bh;
  for(let f=1;f<floors;f++){const v=oy+f*32-2;for(let u=ox;u<ox+Wf;u++){put(u,v,P[2]);put(u,v+1,sgK(P[1],1.1))}if((f+seed)%2===0)for(let u=ox;u<ox+Wf;u++)add(u,v+1,NE,.55)}
  for(let u=ox;u<ox+Wf;u++){put(u,oy,sgK(P[1],1.25));add(u,oy+1,NE,.35)}
  for(let v=oy;v<oy+Hf;v++){put(ox,v,sgK(P[1],1.15));put(ox+Wf-1,v,P[2]);put(ox+Wf-2,v,P[2])}
  /* the roof */
  if(house){for(let v=oy-tf+4;v<oy;v++)for(let u=ox-2;u<ox+Wf+2;u++){const t=(v-(oy-tf+4))/(tf-4);put(u,v,sgK(P[1],.95-t*.35+(.5-(u-ox)/Wf)*.12))}
    for(let u=ox-2;u<ox+Wf+2;u++){put(u,oy-tf+4,sgK(P[1],1.4));add(u,oy-tf+5,NE2,.5);put(u,oy-1,P[2])}
    if(r(3)<.6){const u0=ox+Wf-22;box(u0,oy-tf-2,12,8,sgRGB('#2c3242'));for(let k=0;k<5;k++)box(u0+1+k*2,oy-tf-1,1,6,sgRGB('#161a24'));box(u0,oy-tf-2,12,1,sgRGB('#5a6480'))}
    if(r(4)<.6){const ax=ox+8+Math.floor(r(5)*(Wf-16));box(ax,oy-tf-6,2,12,sgRGB('#20242e'));box(ax-4,oy-tf-6,10,1,sgRGB('#20242e'));put(ax,oy-tf-7,sgRGB('#ff3048'))}}
  else{for(let v=oy-tf+10;v<oy;v++)for(let u=ox-2;u<ox+Wf+2;u++){put(u,v,sgK(P[1],v<oy-tf+12?1.35:.9-(v-(oy-tf+12))*.02))}
    for(let u=ox-2;u<ox+Wf+2;u++){add(u,oy-tf+12,NE,.6);put(u,oy-tf+21,P[2]);put(u,oy-1,P[2])}
    if(r(3)<.7){const u0=ox+Wf-28;for(let v=oy-tf-2;v<oy-tf+10;v++)for(let u=u0;u<u0+16;u++){const t=(u-u0)/15;put(u,v,sgK(sgRGB('#2e3a48'),1.25-t*.6-((v-oy)%3===0?.12:0)))}
      box(u0+2,oy-tf-4,12,2,sgRGB('#4a5668'));box(u0+3,oy-tf+10,2,2,sgRGB('#161a22'));box(u0+11,oy-tf+10,2,2,sgRGB('#161a22'))}
    if(r(4)<.7){const ax=ox+10;box(ax,oy-tf-6,2,16,sgRGB('#1a1d26'));box(ax-4,oy-tf-3,10,1,sgRGB('#1a1d26'));box(ax-6,oy-tf+1,14,1,sgRGB('#1a1d26'));put(ax,oy-tf-7,sgRGB('#ff3048'));put(ax+1,oy-tf-7,sgRGB('#ff8090'))}
    if(r(15)<.5){const dx0=ox+Math.floor(Wf*.45);for(let v=0;v<7;v++)for(let u=0;u<10;u++){const q=Math.hypot(u-4.5,(v-1)*1.6);if(q<5)put(dx0+u,oy-tf+3+v,q>3.8?sgRGB('#5a6478'):sgRGB('#c8d0e0'))}box(dx0+4,oy-tf+9,2,3,sgRGB('#2a2e3a'))}}
  /* windows: frame, glass, blinds, and the room's glow; a third are dark */
  const cols=Math.max(1,Math.floor((W0-6)/12)),glows=[];
  for(let ry=0;ry<floors;ry++){const wy=oy+(house?8:8+ry*32),ground=house||ry===bh-1;
    for(let cx=0;cx<cols;cx++){const wx=ox+8+cx*24+(house?4:0);if(wx+14>ox+Wf-6)continue;
      const nearDoor=opt.door!==undefined&&Math.abs(wx+6-(ox+opt.door*32+16))<18&&ground;if(nearDoor)continue;
      if(ground&&!house&&!opt.shop&&r(30+cx)<.5){/* a roll-down shutter on the street */
        for(let v=wy-2;v<wy+20;v++)for(let u=wx-2;u<wx+16;u++)put(u,v,(v-wy)%2?sgRGB('#2a2e3c'):sgRGB('#3a4052'));box(wx-2,wy-3,18,1,sgRGB('#6a7490'));continue}
      const q=r(10+ry*7+cx),lit=q>=.34,n=KC_NEON[Math.floor(h2(wx>>3,(wy>>4)+7,0)*3)]||NE;
      box(wx-2,wy-2,16,18,sgRGB('#07080f'));
      for(let v=wy;v<wy+14;v++)for(let u=wx;u<wx+12;u++){const t=(v-wy)/13;let col;
        if(lit){col=sgMix(sgK(n,1-t*.35),[255,255,255],Math.max(0,.3-t*.5));if((v-wy)%3===2)col=sgK(col,.78);if(u===wx+5)col=sgK(col,.6)}
        else{col=sgK(sgRGB('#10142a'),1+((u-wx)-(v-wy)>3&&(u-wx)-(v-wy)<6?.6:0))}
        put(u,v,col)}
      if(lit){glows.push([wx,wy,n]);if(r(50+ry*5+cx)<.18){const pu=wx+2+Math.floor(r(60+cx)*6);for(let v=wy+7;v<wy+14;v++)for(let u=pu;u<pu+4;u++)if(!(v===wy+7&&(u===pu||u===pu+3)))put(u,v,sgK(n,.32))}}
      for(let u=wx-2;u<wx+14;u++)put(u,wy+16,sgK(P[1],1.2));
      if(r(40+ry*3+cx)<.22&&!ground){const au=wx+3;box(au,wy+18,8,6,sgRGB('#3a4052'));for(let k=0;k<3;k++)box(au+1,wy+19+k*2,6,1,sgRGB('#20242e'));box(au,wy+18,8,1,sgRGB('#6a7490'));put(au+6,wy+25,sgRGB('#5ae0ff'))}
      if(tall&&ry<bh-1&&(cx+ry+seed)%2===0){for(let u=wx-4;u<wx+18;u++){put(u,wy+18,sgRGB('#2a3040'));put(u,wy+24,sgRGB('#1a1e28'))}for(let u=wx-4;u<wx+18;u+=3)box(u,wy+18,1,7,sgRGB('#2a3040'));for(let u=wx-4;u<wx+18;u++)add(u,wy+17,NE2,.4)}}}
  /* the street front: a lit shop, a door lit from inside, or the metro */
  if(opt.door!==undefined&&opt.metro){const dx=ox+opt.door*32+2,dy=oy+Hf-28;
    box(dx-4,dy-2,36,30,sgRGB('#20222c'));box(dx,dy,28,28,sgRGB('#04040a'));
    for(let k=0;k<6;k++){const sy=dy+5+k*4;for(let u=dx+2;u<dx+26;u++){put(u,sy,sgK(sgRGB('#7a7e90'),1-k*.13));put(u,sy+1,sgK(sgRGB('#9aa0b4'),1-k*.13));put(u,sy+2,sgRGB('#101018'))}}
    for(let v=dy-2;v<dy+28;v++){put(dx-4,v,sgRGB('#c8ccdc'));put(dx-3,v,sgRGB('#7a7e90'));put(dx+31,v,sgRGB('#c8ccdc'));put(dx+30,v,sgRGB('#7a7e90'))}
    const px=dx+6,py=dy-26;box(px-2,py-2,20,20,sgRGB('#14141c'));for(let v=0;v<16;v++)for(let u=0;u<16;u++)put(px+u,py+v,sgMix(sgRGB('#e0283c'),sgRGB('#ff6a78'),Math.max(0,.6-v/16)));
    const W1=[255,255,255];for(let v=3;v<13;v++){put(px+2,py+v,W1);put(px+3,py+v,W1);put(px+12,py+v,W1);put(px+13,py+v,W1)}for(let k=0;k<4;k++){put(px+4+k,py+4+k,W1);put(px+4+k,py+5+k,W1);put(px+11-k,py+4+k,W1);put(px+11-k,py+5+k,W1)}
    box(px+6,py+16,4,6,sgRGB('#3a3c48'))}
  else if(opt.door!==undefined){const dx=ox+opt.door*32+8,dy=oy+Hf-26;
    box(dx-2,dy-2,18,28,sgRGB('#07080f'));for(let v=dy;v<dy+26;v++)for(let u=dx;u<dx+14;u++){const t=(v-dy)/25;put(u,v,sgMix(sgRGB('#1a2a4a'),sgK(NE,.85),.25+t*.5))}
    for(let v=dy-2;v<dy+26;v++){add(dx-3,v,NE,.8);add(dx+16,v,NE,.8)}for(let u=dx-3;u<dx+17;u++)add(u,dy-3,NE,.8);put(dx+11,dy+13,sgRGB('#f0f8ff'));
    if(opt.shop){const ax=dx-18,aw=50;for(let u=ax;u<ax+aw;u++){put(u,dy-12,sgK(NE2,1.05));put(u,dy-11,sgK(NE2,.7));put(u,dy-10,sgRGB('#0a0a12'))}
      box(ax+4,dy-22,aw-8,8,sgRGB('#06060e'));for(let u=ax+4;u<ax+aw-4;u++){add(u,dy-22,NE2,.9);add(u,dy-15,NE2,.9)}for(let k=0;k<4;k++)box(ax+8+k*9,dy-20,5+((k+seed)%3),4,sgK(NE2,.85));
      for(const sx of [ax+2,ax+aw-14])if(sx+12<ox+Wf&&sx>ox){for(let v=dy+2;v<dy+18;v++)for(let u=sx;u<sx+12;u++)put(u,v,sgMix(sgK(NE2,.55),[255,255,255],(v-dy-2)<3?.25:0))}}}
  /* a mural becomes a blank screen; or a neon tag on the wall */
  if(opt.mural){const mx=ox+6,my=oy+Hf-28,mw=Math.min(Wf-12,76);box(mx,my,mw,20,sgRGB('#05050c'));
    for(let u=mx;u<mx+mw;u++){add(u,my,NE,.95);add(u,my+19,NE,.95)}for(let v=my;v<my+20;v++){add(mx,v,NE,.95);add(mx+mw-1,v,NE,.95)}
    for(let v=my+2;v<my+18;v+=2)for(let u=mx+1;u<mx+mw-1;u++)add(u,v,NE,.08);for(let k=0;k<4;k++)box(mx+6+k*Math.floor((mw-12)/4),my+8,Math.floor((mw-12)/4)-6,4,sgK(NE,.75))}
  else if(r(7)<.35){const gx=ox+4+Math.floor(r(8)*(Wf-28)),gy=oy+Hf-14,gc=KC_NEON[Math.floor(r(9)*3)];
    for(let k=0;k<22;k++){const u=gx+k,v=gy+Math.round(Math.sin(k*.7+seed)*2.5);put(u,v,gc);if(k%5)put(u,v+1,sgK(gc,.6))}}
  /* a conduit down the wall with its status lights, and cables across the top */
  if(r(12)<.6){const u=ox+Wf-8;for(let v=oy-tf+16;v<oy+Hf;v++){put(u,v,sgRGB('#262b3a'));put(u+1,v,sgRGB('#3a4256'))}for(let v=oy+10;v<oy+Hf;v+=40){box(u-1,v,4,3,sgRGB('#14161e'));put(u,v+1,KC_NEON[(v>>3)%3])}}
  if(!house&&r(16)<.7){const v0=oy+6+Math.floor(r(17)*10),sag=4+Math.floor(r(18)*6);for(let u=ox;u<ox+Wf;u++){const t=(u-ox)/(Wf-1);put(u,v0+Math.round(sag*4*t*(1-t)),sgRGB('#04050a'))}}
  /* the foot of the wall in shadow */
  for(let v=oy+Hf-6;v<oy+Hf;v++)for(let u=ox;u<ox+Wf;u++){const i=(v*Wc+u)*4;const k=.62+(oy+Hf-v)*.06;d[i]*=k;d[i+1]*=k;d[i+2]*=k}
  c.putImageData(id,0,0);
  /* the glow of the lit windows on the wall around them */
  c.save();c.globalCompositeOperation='source-atop';for(const [wx,wy,n] of glows){const N=n.map(Math.round).join(',');c.fillStyle='rgba('+N+',.09)';c.fillRect(wx-5,wy-5,22,24);c.fillStyle='rgba('+N+',.08)';c.fillRect(wx-3,wy-3,18,20)}c.restore();
  outline(cv,'#04040a');return SG2[key]=cv}

/* railing and bench: they tile along the pavement, so they are drawn in code */
function stgoRail2x(){if(SG2.rail)return SG2.rail;const {cv,c,id,put}=px2(32,24),S0=sgRGB('#1e2434'),S1=sgRGB('#454f68'),S2=sgRGB('#0c0f18');
  for(let u=0;u<32;u++){put(u,6,S1);put(u,7,S0);put(u,8,S2);put(u,18,S1);put(u,19,S0)}
  for(const u of [2,10,18,26]){for(let v=4;v<22;v++){put(u,v,S1);put(u+1,v,S0)}put(u,3,sgK(KC_NEON[0],.85))}
  for(const u of [6,14,22,30])for(let v=9;v<18;v++)put(u,v,S0);
  c.putImageData(id,0,0);return SG2.rail=cv}
function stgoBench2x(){if(SG2.bench)return SG2.bench;const {cv,c,id,put}=px2(32,20),A=sgRGB('#3a4258'),B=sgRGB('#5a6684'),D=sgRGB('#161a26');
  for(let u=2;u<30;u++){put(u,1,B);put(u,2,A);put(u,3,D);for(let v=7;v<12;v++)put(u,v,v===7?B:(v===9?D:A));put(u,12,D)}
  for(const u0 of [4,24])for(let v=12;v<20;v++){put(u0,v,B);put(u0+1,v,A);put(u0+2,v,A);put(u0+3,v,D)}
  for(let u=6;u<26;u++)put(u,13,sgK(KC_NEON[0],.75));
  c.putImageData(id,0,0);outline(cv,'#05050a');return SG2.bench=cv}
const SGF=new Map();
function sgFlip(im){let f=SGF.get(im);if(!f){const [cv,c]=mk(im.naturalWidth||im.width,im.naturalHeight||im.height);c.translate(cv.width,0);c.scale(-1,1);c.drawImage(im,0,0);f=cv;SGF.set(im,f)}return f}
const SGHDP=new WeakMap();
{const _h=hdProp;hdProp=function(cv,lk){if(cv&&M&&M.cyber&&hdLandOn()){
    if(cv._bld)return stgoBld2x(...cv._bld);
    const k=lk||cv._lk;if(k==='rail')return stgoRail2x();if(k==='bench')return stgoBench2x();
    if(k){const fam=k.replace(/_\d+$/,''),g=kyLandIm(k+'@future')||kyLandIm(fam+'@future');if(g)return cv._flip?sgFlip(g):g}
    let q=SGHDP.get(cv);if(!q){q=sc2xCv(cv);SGHDP.set(cv,q)}return q}
  return _h.apply(this,arguments)}}

/* the ground of the future city at the fine size */
function sgFilterRows(cv){const c=cv.getContext('2d'),w=cv.width,h=cv.height,id=c.getImageData(0,0,w,h),d=id.data;
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],L=(r*.3+g*.59+b*.11)/255;
    if(g>r*1.06&&g>b*1.06){const p=i>>2,sp=kcH(p%w,(p/w)|0)<.012;d[i]=sp?120:6+L*26;d[i+1]=sp?255:36+L*96;d[i+2]=sp?240:46+L*104;continue}
    d[i]=8+L*52;d[i+1]=12+L*58;d[i+2]=30+L*96}
  c.putImageData(id,0,0)}
/* 'c' is a parked vehicle; the night filter drew a crossing under each one. On the 2x ground a parked car stands on plain
   road (Brandon, Dec 14: "stop the crosswalk stripes drawing under parked cars") */
function kcGround2(cv,f){const c=cv.getContext('2d'),w=M.w,h=M.h,at=(x,y)=>{if(x<0||y<0||x>=w||y>=h)return'';const ch=M.rows[y][x];return ch==='c'?(M.indoor?'_':'='):ch},q=.5;
  c.save();c.setTransform(2,0,0,2,0,0);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=at(x,y),X=x*T,Y=y*T;
    if(ch===','){c.fillStyle='rgba(0,0,8,.35)';c.fillRect(X,Y,T,T);c.fillStyle='rgba(0,225,255,.13)';if(x%2===0)c.fillRect(X,Y,q,T);if(y%2===0)c.fillRect(X,Y,T,q);
      c.fillStyle='rgba(0,225,255,.045)';c.fillRect(X+8,Y,q,T);c.fillRect(X,Y+8,T,q);if(kcH(x,y+40)<.12){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(X+2+kcH(x,y)*8,Y+3+kcH(y,x)*8,3,q)}}
    else if(ch==='='){c.fillStyle='rgba(0,0,6,.5)';c.fillRect(X,Y,T,T);
      if(at(x,y-1)!=='='&&at(x,y-1)!=='c'){c.fillStyle='rgba(90,240,255,.9)';c.fillRect(X,Y+1,T,q);c.fillStyle='rgba(90,240,255,.16)';c.fillRect(X,Y+1.5,T,3)}
      if(at(x,y+1)!=='='&&at(x,y+1)!=='c'){c.fillStyle='rgba(90,240,255,.9)';c.fillRect(X,Y+T-1.5,T,q);c.fillStyle='rgba(90,240,255,.16)';c.fillRect(X,Y+T-4.5,T,3)}
      if(at(x,y+1)==='='&&x%2===0){c.fillStyle='rgba(255,80,200,.95)';c.fillRect(X+2,Y+T-.5,10,1);c.fillStyle='rgba(255,80,200,.22)';c.fillRect(X+1.5,Y+T-1.5,11,3)}
      c.fillStyle='rgba(120,130,170,.05)';for(let k=0;k<3;k++)c.fillRect(X+kcH(x*3+k,y)*15,Y+kcH(y*3+k,x)*15,q,q)}
    else if(ch==='c'){c.fillStyle='rgba(0,0,6,.5)';c.fillRect(X,Y,T,T);c.fillStyle='rgba(120,245,255,'+(.55+.15*f)+')';for(let k=1;k<T;k+=4)c.fillRect(X+k,Y+1,2,T-2);
      c.fillStyle='rgba(220,255,255,.5)';for(let k=1;k<T;k+=4)c.fillRect(X+k,Y+1,q,T-2)}
    else if(ch==='Y'){for(let k=0;k<8;k++){c.fillStyle=k%3?'rgba(120,255,240,.45)':'rgba(200,255,250,.7)';c.fillRect(X+1+((k*7+x*3)%14),Y+1+((k*5+y*7)%14)+(k&1)*.5,q,q)}}
    else if(ch==='_'&&M.indoor){c.fillStyle='rgba(60,90,160,.22)';c.fillRect(X,Y,T,T);c.fillStyle='rgba(0,225,255,.12)';if(x%2===0)c.fillRect(X,Y,q,T);c.fillRect(X,Y,T,q);
      c.fillStyle='rgba(0,225,255,.04)';c.fillRect(X+8,Y,q,T);c.fillRect(X,Y+8,T,q);
      if(at(x,y+1)==='%'){c.fillStyle='rgba(255,190,90,.85)';c.fillRect(X,Y+T-1.5,T,q);c.fillStyle='rgba(255,190,90,.15)';c.fillRect(X,Y+T-4,T,2.5)}}
    else if(ch==='~'){c.fillStyle='rgba(60,230,255,'+(.4+.1*f)+')';c.fillRect(X,Y,T,T);c.fillStyle='rgba(230,255,255,.6)';c.fillRect(X+((x*5+f*3)%12),Y+((y*7+f*4)%12),3,q);c.fillRect(X+((x*3+f*5+6)%12),Y+((y*5+f*2+5)%12),2,q)}}
  for(let i=0;i<22;i++){const x=Math.floor(kcH(i,3)*w),y=Math.floor(kcH(i,5)*h);if(at(x,y)!==','&&at(x,y)!=='=')continue;const n=KC_NEON[i%3],X=x*T+8,Y=y*T+8,rx=9+kcH(i,7)*12,ry=3+kcH(i,9)*4;
    const g=c.createRadialGradient(X,Y,1,X,Y,rx);g.addColorStop(0,'rgba('+n.join(',')+',.3)');g.addColorStop(1,'rgba('+n.join(',')+',0)');c.fillStyle=g;c.save();c.translate(X,Y);c.scale(1,ry/rx);c.translate(-X,-Y);c.beginPath();c.arc(X,Y,rx,0,6.3);c.fill();c.restore();
    c.strokeStyle='rgba('+n.join(',')+',.35)';c.lineWidth=q;c.beginPath();c.ellipse(X,Y,rx*.55,ry*.5,0,0,6.3);c.stroke()}
  c.restore()}
/* kcGround is wrapped later (src/kuymetro.js adds the pillars and the track pit): a 2x canvas goes through the whole chain,
   with this link drawing the fine lines and handing on a context scaled by 2, so what is added after lands in place */
{const _kg=kcGround;kcGround=function(cv,f){if(!M||cv.width!==M.w*T*2)return _kg.apply(this,arguments);kcGround2(cv,f);cv.getContext('2d').setTransform(2,0,0,2,0,0)}}
function* stgoGroundJob(){const g=hdGroundJob();let r;while(!(r=g.next()).done)yield;const raw=r.value||[],memo=new Map(),out=[];
  for(let f=0;f<raw.length;f++){const cv=raw[f];if(memo.has(cv)){out.push(memo.get(cv));continue}sgFilterRows(cv);yield;const c=cv.getContext('2d');c.save();kcGround(cv,f);c.restore();c.setTransform(1,0,0,1,0,0);memo.set(cv,cv);out.push(cv);yield}
  return out}
{const _g=hdGround;hdGround=function(wf){if(!(M&&M.cyber))return _g.apply(this,arguments);if(!hdLandOn()||!LAYERS||!LAYERS[wf])return null;
  if(!HDG||HDG.L!==LAYERS)HDG={L:LAYERS,c:null,ms:0,job:stgoGroundJob()};
  if(!HDG.c&&HDG.job){const t0=performance.now();try{let r;do r=HDG.job.next();while(!r.done&&performance.now()-t0<6);HDG.ms+=performance.now()-t0;if(r.done){HDG.c=r.value;HDG.job=null;HDG.ms=Math.round(HDG.ms)}}catch(e){console.error(e);HDG.job=null;HDG.c=[]}}
  return HDG.c&&HDG.c[wf]||null}}

/* the overlay at the fine size: the same signs, holograms, traffic and rain, with half-pixel detail */
{const _o=kcOver;kcOver=function(c){if(HDK!==2)return _o.apply(this,arguments);return kcOver2(c)}}
function kcOver2(c){const cx=CAM.x,cy=CAM.y-VY,W=LW,H=LH,mw=M.w*T,q=.5;c.save();
  c.globalCompositeOperation='lighter';let li=0;
  for(const p of PROPS){if(!p.lamp)continue;const n=KC_NEON[li++%2],X=p.dx+5-cx,Y=p.dy+5-cy;if(X<-50||X>W+50||Y<-50||Y>H+50)continue;const a=.34+.06*Math.sin(frame/23+li);
    const g=c.createRadialGradient(X,Y,1,X,Y+14,40);g.addColorStop(0,'rgba('+n.join(',')+','+a+')');g.addColorStop(1,'rgba('+n.join(',')+',0)');c.fillStyle=g;c.fillRect(X-42,Y-30,84,84)}
  c.globalCompositeOperation='source-over';
  const sign=(x,y,w,h,k,vert)=>{const X=x-cx,Y=y-cy;if(X<-w||X>W||Y<-h||Y>H)return;const n=KC_NEON[k%3],dead=(k%5===3)&&((frame+k*31)%190<26),fl=dead?.15:.85+.15*Math.sin(frame/7+k),N=n.join(',');
    c.fillStyle='rgba(6,6,16,.88)';c.fillRect(X,Y,w,h);c.strokeStyle='rgba('+N+','+fl+')';c.lineWidth=q;c.strokeRect(X+.25,Y+.25,w-.5,h-.5);c.strokeStyle='rgba('+N+','+fl*.35+')';c.strokeRect(X+1.25,Y+1.25,w-2.5,h-2.5);
    c.globalCompositeOperation='lighter';c.fillStyle='rgba('+N+','+.14*fl+')';c.fillRect(X-3,Y-3,w+6,h+6);c.fillStyle='rgba('+N+','+.08*fl+')';c.fillRect(X-1.5,Y-1.5,w+3,h+3);c.globalCompositeOperation='source-over';
    if(vert)for(let i=0;i<4;i++){const bw=w-4-((i+k)%3);c.fillStyle='rgba('+N+','+fl*.9+')';c.fillRect(X+2,Y+3+i*6,bw,3);c.fillStyle='rgba(255,255,255,'+fl*.35+')';c.fillRect(X+2,Y+3+i*6,bw,q)}
    else for(let i=0;i<4;i++){const bw=Math.min(5+((i*3+k)%4)*2,(w-6)/4-2),bx=X+3+i*((w-6)/4);c.fillStyle='rgba('+N+','+fl*.9+')';c.fillRect(bx,Y+3,bw,h-6);c.fillStyle='rgba(255,255,255,'+fl*.35+')';c.fillRect(bx,Y+3,bw,q)}};
  (M.screens||[]).forEach(([tx,ty],k)=>sign(tx*T,ty*T+2,34,9,k+1,0));
  [1,7,13,19,26,32,37].forEach((tx,k)=>{if(M.rows[1]&&M.rows[1][tx]==='h'&&M.rows[1][tx+2]==='h')sign(tx*T+2,30-(k%2)*9,42,10,k,0)});
  [2,8,13,19,25,31,36].forEach((tx,k)=>{const r=M.rows[M.h-2];if(r&&r[tx]==='h')sign(tx*T+3,M.h*T-58-(k%2)*4,9,28,k+2,1)});
  const holo=(x,y,kind)=>{const X=x-cx,Y=y-cy+Math.sin(frame/30+x)*2,w=56,h=30;if(X<-w||X>W||Y<-h-20||Y>H)return;
    c.fillStyle='rgba(90,240,255,.10)';c.beginPath();c.moveTo(X+w/2-3,Y+h+16);c.lineTo(X+2,Y+h);c.lineTo(X+w-2,Y+h);c.lineTo(X+w/2+3,Y+h+16);c.fill();
    c.fillStyle='rgba(20,70,90,.42)';c.fillRect(X,Y,w,h);c.lineWidth=q;c.strokeStyle='rgba(120,245,255,.85)';c.strokeRect(X+.25,Y+.25,w-.5,h-.5);
    c.fillStyle='rgba(160,250,255,.10)';for(let k=((frame>>1)%3)*q;k<h;k+=1.5)c.fillRect(X+.5,Y+k,w-1,q);
    c.fillStyle='rgba(200,255,255,.9)';for(const [a,b] of [[X,Y],[X+w-3,Y],[X,Y+h-.5],[X+w-3,Y+h-.5]])c.fillRect(a,b,3,q);
    c.strokeStyle='rgba(200,255,255,.95)';c.lineWidth=.75;c.beginPath();
    if(kind){const ph=(frame%240)/240;for(let i=0;i<=(w-8)*2;i++){const t=i/2,amp=ph<.25?Math.sin(t*.7+frame*.3)*7*(1-ph*4)*Math.sin(t/(w-8)*3.14):0;i?c.lineTo(X+4+t,Y+h/2+amp):c.moveTo(X+4+t,Y+h/2+amp)}c.stroke()}
    else{const o=3+3*Math.abs(Math.sin(frame/26));c.ellipse(X+w/2,Y+h/2,9,o,0,0,6.3);c.stroke();c.fillStyle='rgba(200,255,255,.8)';for(let i=0;i<3;i++)if((frame>>4)%4>i)c.fillRect(X+w/2+14+i*4,Y+h/2-1,2,2)}};
  for(const [hx,hy,hk] of (M.holo||[[9.5,6,1],[20.5,6,0]]))holo(hx*T+20,hy*T-26,hk);
  if(!M.indoor)for(const k of KC.cars){k.x+=k.v;if(k.x>mw+140)k.x=-140;if(k.x<-140)k.x=mw+140;const X=k.x-cx,Y=k.y-cy,d=k.v>0?1:-1;if(X<-70||X>W+70||Y<-12||Y>H+24)continue;
    c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(X,Y+20,9,3,0,0,6.3);c.fill();
    const g=c.createLinearGradient(X-d*52,0,X,0);g.addColorStop(0,'rgba('+k.c+',0)');g.addColorStop(1,'rgba('+k.c+',.55)');c.fillStyle=g;c.fillRect(Math.min(X,X-d*52),Y-.5,52,1);
    c.save();c.translate(X,Y);c.scale(d,1);
    c.fillStyle='#0a0c18';c.beginPath();c.moveTo(-9,1.5);c.lineTo(-8,-2);c.lineTo(-4,-3);c.lineTo(-2.5,-5.5);c.lineTo(4,-5.5);c.lineTo(7,-2.5);c.lineTo(9.5,-1);c.lineTo(9,2);c.lineTo(-8.5,2.5);c.closePath();c.fill();
    c.fillStyle='#262c4a';c.beginPath();c.moveTo(-2,-5);c.lineTo(3.5,-5);c.lineTo(6,-2.5);c.lineTo(-3.5,-2.5);c.closePath();c.fill();
    c.fillStyle='rgba(140,200,255,.55)';c.fillRect(-1.5,-4.5,4.5,q);
    c.fillStyle='rgba('+k.c+',1)';c.fillRect(-9,-.5,1,2);c.fillRect(-8,2,16,q);c.fillStyle='#f4fbff';c.fillRect(8,-1,1.5,1);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-7,-2,13,q);
    c.restore()}
  c.strokeStyle='rgba(170,205,255,.24)';c.lineWidth=q;c.beginPath();
  if(!M.indoor)for(const r of KC.rain){const y=((r[1]*H+frame*4.2*r[2])%(H+12))-6,x=((r[0]*W-frame*1.1*r[2])%W+W)%W;c.moveTo(x,y);c.lineTo(x-2,y+7)}c.stroke();
  const vg=c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.05);vg.addColorStop(0,'rgba(10,4,26,0)');vg.addColorStop(1,'rgba(10,4,26,.5)');c.fillStyle=vg;c.fillRect(0,0,W,H);
  c.restore()}

/* the fights in the city of the future stand in Gemini's rain-slicked plaza (bg_future, Dec 15) instead of Game 1's street
   turned to night; the metro keeps its own */
{const _sb=startBattle;startBattle=function(party,o){o=o||{};if(M&&M.cyber&&!M.indoor&&!o.bg&&typeof PAINTBG!=='undefined'&&PAINTBG.future)o=Object.assign({},o,{bg:'future'});
  /* Dec 15: the metro fights in the metro, not in Game 1's cave (bg_metro; bg_metro_ruin on the platform once the tower has broken out of it) */
  if(M&&M.cyber&&M.indoor&&!o.bg&&typeof PAINTBG!=='undefined'){const rn=S.map==='kf_m1'&&S.flags.ky_raised&&PAINTBG.metro_ruin;if(rn||PAINTBG.metro)o=Object.assign({},o,{bg:rn?'metro_ruin':'metro'})}
  return _sb.call(this,party,o)}}

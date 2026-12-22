/* ============================================================
   THE CLIMB, outside (Dec 12, later). Brandon: "I envisioned the player actually going up the tower climbing the exterior,
   dodging enemies and confronting bosses at the critical points, so you see the body of the tower the whole time".
   The five parts (kx1-kx5, tools/kuyfi_maps.py tclimb) are tall maps whose walkable tiles are the tower's own body:
     1 the coil that winds up from the river   2 the two hands and the wrists   3 the arm and the shoulder
     4 the neck and the head, the spheres beside it   5 the rings of the crown
   - the body is painted here in place of cave tiles: cracked dark stone plates, carved bronze bands, violet light in the
     cracks, a moonlit rim wherever stone meets sky; plates that stand proud of the surface are the obstacles
   - behind it the night sky and Santiago far below (the city strip of Gemini's crown backdrop), which sinks as you climb;
     from the head upward the crown's rings hang overhead
   - stones the tower shakes loose roll down its body: step aside. A stone costs half a heart (never the last one) and
     knocks you two steps down. The wekufü that cling to it can be walked around or fought.
   - each part's ring stands in a one-tile neck, and its boss in another at the critical point above it
   ============================================================ */
const KX={n:0,cell:null,body:null,scr:[],hz:[],t:0,inv:0,flash:0,sky:null,city:null,crown:null};
/* the painted pieces (Gemini, Dec 13; tools/kuyfi_climb.py): used wherever they have loaded, the code drawing otherwise */
const KXA={n:0,need:0};
const KXFI={};if(typeof KXFIST!=='undefined')for(const k of ['left','right']){const i=new Image();i.onload=()=>{if(typeof CUR!=='undefined'&&CUR==='kx2'&&KX.cell&&kxReady())KX.body=[0,1,2].map(kxPaintBody)};i.src=KXFIST[k];KXFI[k]=i}
if(typeof KXAD!=='undefined'){const ld=(u,set)=>{KXA.need++;const i=new Image();i.onload=()=>{set(i);if(++KXA.n>=KXA.need&&typeof M!=='undefined'&&M&&M.climb&&KX.cell){KX.body=[0,1,2].map(kxPaintBody);kxParts()}};i.src=u};
  ld(KXAD.bronze,i=>KXA.bronze=i);if(KXAD.giant)ld(KXAD.giant,i=>KXA.giant=i);ld(KXAD.ring,i=>KXA.ring=i);ld(KXAD.burst,i=>KXA.burst=i);
  KXA.cracks=[];KXAD.cracks.forEach((u,k)=>ld(u,i=>KXA.cracks[k]=i));KXA.plates=[];KXAD.plates.forEach((u,k)=>ld(u,i=>KXA.plates[k]=i));KXA.stones=[];KXAD.stones.forEach((u,k)=>ld(u,i=>KXA.stones[k]=i));
  KXA.hero={};KXA.herok={};for(const h in KXAD.hero){KXA.hero[h]=[];KXAD.hero[h].forEach((u,k)=>ld(u,i=>KXA.hero[h][k]=i))}for(const h in KXAD.herok){KXA.herok[h]=[];KXAD.herok[h].forEach((u,k)=>ld(u,i=>KXA.herok[h][k]=i))}
  KXA.parts={};for(const k in KXAD.parts)ld(KXAD.parts[k],i=>KXA.parts[k]=i);if(KXAD.stone)ld(KXAD.stone,i=>KXA.stone=i);if(KXAD.sky)ld(KXAD.sky,i=>KXA.sky=i)}
const kxReady=()=>KXA.need>0&&KXA.n>=KXA.need;
/* the five landmarks stand on the body where their bosses wait, in place of the small figures */
function kxParts(){if(!kxReady()||typeof GEMI==='undefined'||!GEMI.mp)return;for(const k in KXA.parts){if(GEMI.mp[k]===KXA.parts[k])continue;GEMI.mp[k]=KXA.parts[k];if(typeof ECACHE!=='undefined')for(const e in ECACHE)if(e.indexOf('GEMM'+k)===0)delete ECACHE[e]}}
/* the hero's own climbing figure (only Llanka's has been drawn): with the kuku tied on their back while she is with them */
function kxHeroArt(){if(!kxReady())return null;const h=heroLook();return (KXA.herok[h]&&KXA.herok[h].length===12&&KXA.herok[h])||(KXA.hero[h]&&KXA.hero[h].length===12&&KXA.hero[h])||null}
const kxH=(x,y,k)=>{let h=(x*374761393+y*668265263+(k||0)*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296};
function kxCells(){const w=M.w,h=M.h,c=[];
  for(let y=0;y<h;y++){c.push([]);for(let x=0;x<w;x++)c[y].push(M.rows[y][x]==='%'?2:1)}          // 1 body you can stand on (or a ring, a chest), 2 solid
  const q=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((x===0||y===0||x===w-1||y===h-1)&&c[y][x]===2){c[y][x]=0;q.push([x,y])}
  while(q.length){const [x,y]=q.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&c[Y][X]===2){c[Y][X]=0;q.push([X,Y])}}}
  // a big hole closed in by body (the gaps between the crown's rings) is open air too, not a plate
  const seen=c.map(r=>r.map(()=>0));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(c[y][x]!==2||seen[y][x])continue;const comp=[[x,y]];seen[y][x]=1;
    for(let i=0;i<comp.length;i++){const [a,b]=comp[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=a+dx,Y=b+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&c[Y][X]===2&&!seen[Y][X]){seen[Y][X]=1;comp.push([X,Y])}}}
    if(comp.length>4)for(const [a,b] of comp)c[b][a]=0}
  return c}                                                                                      // 0 sky, 1 body, 2 a plate standing proud
/* Dec 16 (Brandon: "make the climb look more like the tower's actual body"): the body in the picture of the tower
   (ilu_future_tower) is big angular slabs of dark stone, like a giant's armour, with violet light in the seams between them,
   and every limb is round. So: slabs from a jittered grid of seeds (each pixel belongs to its nearest seed), each slab
   faceted (lit on the side toward the moon, top left), a dark seam between slabs, about a third of the seams lit violet,
   and each run of body across a row shaded as a cylinder (bright in the middle, dark at its edges). Once per map. */
function kxFacets(){if(KX.fac&&KX.fac.map===CUR)return KX.fac;const w=M.w,h=M.h,W=w*T,H=h*T,C=KX.cell,n=KX.n;
  const sp=22,gw=Math.ceil(W/sp)+2,gh=Math.ceil(H/(sp*.8))+3,sd=[];
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const r=kxH(i,j,n+300);sd.push([(i-.5+kxH(i,j,n+301)*.9)*sp,(j-.5+kxH(i,j,n+302)*.9)*sp*.8,r])}
  const [bc,b]=mk(W,H),[gc,g]=mk(W,H),bd=b.createImageData(W,H),gd=g.createImageData(W,H),D=bd.data,E=gd.data;
  const at=(x,y)=>x<0||y<0||x>=w||y>=h?0:C[y][x];
  // the cylinder: for each row of cells, where its run of body starts and ends
  const run=[];for(let y=0;y<h;y++){run.push([]);let x=0;while(x<w){if(!C[y][x]){x++;continue}const a=x;while(x<w&&C[y][x])x++;run[y].push([a*T,x*T])}}
  // and down each column, for limbs that lie across (the arms): only where the body is a few tiles tall
  const vrun=[];for(let x=0;x<w;x++){vrun.push([]);let y=0;while(y<h){if(!C[y][x]){y++;continue}const a=y;while(y<h&&C[y][x])y++;if(y-a<=6)vrun[x].push([a*T,y*T])}}
  for(let py=0;py<H;py++){const cy=(py/T)|0,rr=run[cy],j=Math.floor(py/(sp*.8))+1;
    for(let px=0;px<W;px++){const cx=(px/T)|0;if(!C[cy][cx])continue;const i=Math.floor(px/sp)+1;
      let d1=1e9,d2=1e9,s1=null;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const q=sd[(j+dj)*gw+(i+di)];if(!q)continue;const dx=px-q[0],dy=(py-q[1])*1.25,d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d;s1=q}else if(d<d2)d2=d}
      const edge=Math.sqrt(d2)-Math.sqrt(d1),o=(py*W+px)*4;
      // the slab: its own tone, lit on the side facing the top left
      const vx=px-s1[0],vy=py-s1[1],len=Math.sqrt(vx*vx+vy*vy)+.01,face=(-vx*.7-vy*.7)/len*Math.min(1,len/12);
      let tone=40+s1[2]*16+face*14;
      let cyl=1;if(CUR!=='kx2')for(const [a,z] of rr)if(px>=a&&px<z){const t=(px-a+.5)/(z-a);cyl=.5+.62*Math.sin(Math.PI*t);break}
      if(CUR!=='kx2')for(const [a,z] of vrun[cx])if(py>=a&&py<z){const t=(py-a+.5)/(z-a);cyl=Math.min(cyl,.45+.7*Math.sin(Math.PI*t));break}
      tone*=Math.min(1.12,cyl);
      if(edge<1.4){tone*=.35}else if(edge<2.4){tone*=.75}
      D[o]=tone*.95;D[o+1]=tone*.96;D[o+2]=tone*1.12+6;D[o+3]=255;
      if(edge<2.2&&kxH(Math.round(s1[0]),Math.round(s1[1]),n+303)<.22){const a=edge<1.2?1:.45;E[o]=205;E[o+1]=140;E[o+2]=255;E[o+3]=Math.round(255*a*Math.min(1,cyl+.2))}}}
  b.putImageData(bd,0,0);g.putImageData(gd,0,0);
  // the glow spills a little around the lit seams
  const [hc,hx]=mk(W,H);hx.filter='blur(2px)';hx.drawImage(gc,0,0);hx.filter='none';hx.globalCompositeOperation='lighter';hx.drawImage(gc,0,0);
  return KX.fac={map:CUR,base:bc,glow:hc}}
function kxPaintBody(f){const w=M.w,h=M.h,[cv,c]=mk(w*T,h*T),C=KX.cell,n=KX.n;
  const at=(x,y)=>x<0||y<0||x>=w||y>=h?0:C[y][x];
  /* Dec 16 (Brandon's phone: 8,000 little draws took 7 s there): the stone, its facets, their glow and the shading in a few draws
     over the whole section, kept to the body's tiles by one mask; the same pixels as tile by tile */
  const whole=kxReady()&&KXA.stone;let LW2=null;
  if(whole){const FA=kxFacets(),W=w*T,H=h*T;if(!KX.stonePat||KX.stonePat[1]!==KXA.stone)KX.stonePat=[c.createPattern(KXA.stone,'repeat'),KXA.stone];
    const [L,g]=mk(W,H);g.save();g.globalAlpha=.3;g.translate(-n*37,-n*53);g.fillStyle=g.createPattern(KXA.stone,'repeat');g.fillRect(n*37,n*53,W,H);g.restore();
    g.drawImage(FA.base,0,0);g.globalAlpha=[.55,.85,1][f%3];g.drawImage(FA.glow,0,0);g.globalAlpha=1;
    if(CUR!=='kx2')for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!C[y][x])continue;const v=kxH(x>>1,y>>1,n);if(v<.3){g.fillStyle='rgba(0,0,10,'+(.18-.5*v*.3)+')';g.fillRect(x*T,y*T,T,T)}}
    g.globalCompositeOperation='destination-in';g.beginPath();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(C[y][x])g.rect(x*T,y*T,T,T);g.fillStyle='#000';g.fill();
    c.drawImage(L,0,0);LW2=L;if(!FA.bright){const [bv,bc]=mk(W,H);bc.filter='brightness(1.45)';bc.drawImage(FA.base,0,0);FA.bright=bv}}   // the raised slabs' brighter stone, once
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=C[y][x];if(!k)continue;const X=x*T,Y=y*T;
    if(whole){}
    else if(false){   // Dec 16: the tower's own skin, big faceted slabs with violet seams (kxFacets), over the stone grain
      const FA=kxFacets();if(!KX.stonePat||KX.stonePat[1]!==KXA.stone)KX.stonePat=[c.createPattern(KXA.stone,'repeat'),KXA.stone];
      c.save();c.globalAlpha=.3;c.translate(-n*37,-n*53);c.fillStyle=KX.stonePat[0];c.fillRect(X+n*37,Y+n*53,T,T);c.restore();
      c.drawImage(FA.base,X,Y,T,T,X,Y,T,T);c.globalAlpha=[.55,.85,1][f%3];c.drawImage(FA.glow,X,Y,T,T,X,Y,T,T);c.globalAlpha=1;
      const v=kxH(x>>1,y>>1,n);if(v<.3&&CUR!=='kx2'){c.fillStyle='rgba(0,0,10,'+(.18-.5*v*.3)+')';c.fillRect(X,Y,T,T)}}
    else{
    const v=Math.floor(kxH(x>>1,y,n)*10)-5,b=k===2?74:54;c.fillStyle='rgb('+(b+v)+','+(b+v)+','+(b+v+9)+')';c.fillRect(X,Y,T,T);
    for(let i=0;i<7;i++){const px=Math.floor(kxH(x,y,i+3)*T),py=Math.floor(kxH(x,y,i+11)*T);c.fillStyle=i%2?'rgba(0,0,0,.22)':'rgba(120,120,140,.14)';c.fillRect(X+px,Y+py,1,1)}
    // masonry seams: plates two tiles wide, each course shifted
    c.fillStyle='rgba(8,8,14,.75)';c.fillRect(X,Y+T-1,T,1);if(((x+(y%2))%2)===0)c.fillRect(X,Y,1,T);
    c.fillStyle='rgba(110,110,130,.18)';c.fillRect(X,Y,T,1)}
    if(k===2){const pl=kxReady()&&KX.fac;if(pl){   // a slab standing proud of the body: its own stone, lifted, lit on top, its shadow below (Dec 16)
      c.fillStyle='rgba(0,0,6,.6)';c.fillRect(X+2,Y+3,T,T);if(KX.fac.bright)c.drawImage(KX.fac.bright,X,Y,T,T,X,Y-2,T,T);else{c.save();c.filter='brightness(1.45)';c.drawImage(KX.fac.base,X,Y,T,T,X,Y-2,T,T);c.restore()}
      c.fillStyle='rgba(200,205,235,.55)';c.fillRect(X,Y-2,T,1);c.fillRect(X,Y-2,1,T);c.fillStyle='rgba(0,0,8,.7)';c.fillRect(X,Y+T-3,T,1);c.fillRect(X+T-1,Y-2,1,T);
      if(LW2)for(const [dx,dy] of [[1,0],[0,1],[1,1]])if(at(x+dx,y+dy))c.drawImage(LW2,(x+dx)*T,(y+dy)*T,T,T,(x+dx)*T,(y+dy)*T,T,T)}/* the tiles drawn after it, as tile by tile */else{c.fillStyle='rgba(150,150,170,.35)';c.fillRect(X,Y,T,2);c.fillRect(X,Y,2,T);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(X,Y+T-4,T,4);c.fillRect(X+T-2,Y,2,T)}}}
  // bronze bands: every sixth course, carved
  for(let y=2;y<h;y+=6)for(let x=0;x<w;x++){if(!C[y][x])continue;const X=x*T,Y=y*T+3;
    if(kxReady()&&KXA.bronze){const b=KXA.bronze,sx=(x*T)%(b.width-T);c.drawImage(b,sx,0,T,b.height,X,Y-1,T,b.height);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(X,Y-1+b.height,T,2);continue}
    c.fillStyle='#7a5628';c.fillRect(X,Y,T,10);c.fillStyle='#c79a52';c.fillRect(X,Y,T,2);c.fillStyle='#4a3014';c.fillRect(X,Y+8,T,2);
    c.fillStyle='#5a3c1a';for(let i=0;i<4;i++){c.fillRect(X+i*4+1,Y+3+(i%2),2,1);c.fillRect(X+i*4+1,Y+6-(i%2),2,1)}
    c.fillStyle='#e0bc78';c.fillRect(X+((x*5)%13),Y+1,2,1)}
  // violet light in the cracks: more of it the higher you are
  c.lineCap='round';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(C[y][x]!==1||kxH(x,y,77)>.10+n*.018)continue;
    let px=x*T+3+kxH(x,y,5)*10,py=y*T+2+kxH(x,y,6)*4;const pts=[[px,py]];
    for(let i=0;i<4;i++){px+=(kxH(x,y,20+i)-.5)*9;py+=3+kxH(x,y,30+i)*3;pts.push([px,py])}
    const ok=pts.every(p=>at(Math.floor(p[0]/T),Math.floor(p[1]/T)));if(!ok)continue;
    const a=[.55,.8,1][(f+Math.floor(kxH(x,y,9)*3))%3];
    if(kxReady()&&KXA.cracks.length===4){if(kxH(x,y,78)>.45||!at(x-1,y)||!at(x+1,y)||!at(x,y-1)||!at(x,y+1)||!at(x-1,y-1)||!at(x+1,y+1)||!at(x+1,y-1)||!at(x-1,y+1)||(y%6===2)||((y+1)%6===2)||((y-1)%6===2))continue;const im=KXA.cracks[Math.floor(kxH(x,y,79)*4)];c.globalAlpha=.55+.45*a;c.drawImage(im,x*T+8-(im.width>>1),y*T+8-(im.height>>1));c.globalAlpha=1;continue}
    for(const [lw,col] of [[4,'rgba(120,50,200,'+(.22*a)+')'],[2,'rgba(170,100,255,'+(.5*a)+')'],[1,'rgba(232,200,255,'+(.9*a)+')']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))c.lineTo(p[0],p[1]);c.stroke()}}
  // where stone meets sky: a moonlit rim on the left and on top, shadow on the right, a dark underside (kx2 draws its own along the curve)
  if(CUR!=='kx2')for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!C[y][x])continue;const X=x*T,Y=y*T;
    if(!at(x,y-1)){c.fillStyle='#8f8fa6';c.fillRect(X,Y,T,1);c.fillStyle='rgba(150,150,175,.4)';c.fillRect(X,Y+1,T,2)}
    if(!at(x-1,y)){c.fillStyle='#7c7c94';c.fillRect(X,Y,1,T);c.fillStyle='rgba(140,140,165,.3)';c.fillRect(X+1,Y,2,T)}
    if(!at(x+1,y)){c.fillStyle='#07070c';c.fillRect(X+T-1,Y,1,T);c.fillStyle='rgba(0,0,0,.45)';c.fillRect(X+T-4,Y,3,T)}
    if(!at(x,y+1)){c.fillStyle='#07070c';c.fillRect(X,Y+T-2,T,2);c.fillStyle='rgba(0,0,0,.5)';c.fillRect(X,Y+T-6,T,4)}}
  // kx2 (Dec 16): the hands at the ends of the arms, Gemini's drawings over the five tiles where each arm turns down;
  // where the drawing is empty (between the fingers) the sky shows through
  return cv}
/* the sky behind: cut once from the crown backdrop (its rings in the cloud, and the strip of city and mountains under them) */
function kxArt(){if(KX.city||typeof PBGI==='undefined')return;const im=PBGI.tw_crown;if(!im||!im.complete||!im.naturalWidth)return;
  const cut=(sy,sh,f0,f1)=>{const [cv,c]=mk(400,sh);c.drawImage(im,0,sy,400,sh,0,0,400,sh);c.globalCompositeOperation='destination-in';
    const g=c.createLinearGradient(0,0,0,sh);g.addColorStop(0,'rgba(0,0,0,'+(f0?0:1)+')');g.addColorStop(f0||.01,'#000');g.addColorStop(1-(f1||.01),'#000');g.addColorStop(1,'rgba(0,0,0,'+(f1?0:1)+')');
    c.fillStyle=g;c.fillRect(0,0,400,sh);return cv};
  KX.crown=cut(0,104,0,.35);KX.city=cut(92,84,.3,.2)}
const KX_SKY=[['#221a3c','#120e22'],['#1e1838','#0f0c1e'],['#1a1534','#0c0a1a'],['#191232','#0a0816'],['#1c1238','#090614']];
function kxSky(c,x,y,w){const n=KX.n,fr=M?1-P.fy/(M.h-1):0,cols=KX_SKY[n-1]||KX_SKY[0];kxArt();
  /* Gemini's view outward (Dec 15): one tall picture, city at the bottom, stars at the top, slid down as you climb all five parts */
  if(kxReady()&&KXA.sky){const im=KXA.sky,s=Math.max(w/im.width,1),ih=im.height*s,t=Math.max(0,Math.min(1,((n-1)+fr)/5)),sy=Math.round((ih-LH)*(1-t));
    c.save();c.imageSmoothingEnabled=false;c.drawImage(im,0,sy/s,im.width,LH/s,x,y,w,LH);c.restore();
    const off=Math.round((w-400)/2);if(KX.crown&&n>=3){const k=n===3?.35:n===4?.7:1;c.globalAlpha=k;c.drawImage(KX.crown,x+off,y-Math.round((1-fr)*(n===5?14:30)));c.globalAlpha=1}
    for(let i=0;i<8;i++){if((frame+i*37)%190<12){c.fillStyle='rgba(235,230,255,.8)';c.fillRect(x+Math.floor(kxH(i,n,1)*w),y+Math.floor(kxH(i,n,2)*LH*.5),1,1)}}
    return}
  const g=c.createLinearGradient(0,y,0,y+LH);g.addColorStop(0,cols[1]);g.addColorStop(1,cols[0]);c.fillStyle=g;c.fillRect(x,y,w,LH);
  for(let i=0;i<46;i++){const sx=kxH(i,n,1)*w,sy=kxH(i,n,2)*LH*(n>=4?1:.7),tw=(frame+i*37)%190<12?.3:1;c.fillStyle='rgba(235,230,255,'+(.25+.6*kxH(i,n,3))*tw+')';c.fillRect(x+Math.floor(sx),y+Math.floor(sy),1,1)}
  const off=Math.round((w-400)/2);
  if(KX.crown&&n>=3){const k=n===3?.35:n===4?.7:1;c.globalAlpha=k;c.drawImage(KX.crown,x+off,y-Math.round((1-fr)*(n===5?14:30)));c.globalAlpha=1}
  if(KX.city&&n<=4){const cy=y+[78,112,142,176][n-1]+Math.round(fr*46);if(cy<y+LH){c.drawImage(KX.city,x+off,cy);c.fillStyle='rgba(8,6,16,.94)';if(cy+84<y+LH)c.fillRect(x,cy+84,w,y+LH-cy-84);
    const hz=c.createLinearGradient(0,cy+50,0,cy+90);hz.addColorStop(0,'rgba(8,6,16,0)');hz.addColorStop(1,'rgba(8,6,16,.94)');c.fillStyle=hz;c.fillRect(x,cy+50,w,40)}}
  if(n>=4)for(let i=0;i<7;i++){const cxp=((kxH(i,9,n)*w*1.6+frame*.05*(1+i%3))%(w+160))-80,cyp=LH-20-kxH(i,8,n)*(n===5?70:30)+fr*20;c.fillStyle='rgba(120,100,160,.10)';c.beginPath();c.ellipse(x+cxp,y+cyp,60+i*9,11+i*2,0,0,6.3);c.fill()}}
/* stones the tower shakes loose: one per chosen column, falling the length of it (past the gaps between the coils too); never down a column with a neck in it, so there is always somewhere to step */
function kxHazards(){const w=M.w,h=M.h,C=KX.cell,cols=[];const st=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&M.rows[y][x]==='_';
  for(let x=0;x<w;x++){let y0=-1,y1=-1,ok=true,n=0;
    for(let y=0;y<Math.min(h,36);y++){if(C[y][x]&&y0<0)y0=y;if(!st(x,y))continue;y1=y;n++;if(!st(x-1,y)&&!st(x+1,y))ok=false}   // never down a neck: there is nowhere to step
    if(ok&&n>=5&&y1-y0>=8)cols.push({x,y0,y1})}
  cols.sort((a,b)=>kxH(a.x,a.y0,KX.n)-kxH(b.x,b.y0,KX.n));const out=[];
  for(const r of cols){if(out.some(o=>Math.abs(o.x-r.x)<2))continue;
    out.push({x:r.x,y0:r.y0,y1:r.y1,per:Math.round((r.y1-r.y0+3)*(12-KX.n)),ph:Math.floor(kxH(r.x,r.y1,5)*900)});if(out.length>=5+KX.n)break}
  return out}
const kxHzY=o=>o.y0-1.5+((KX.t+o.ph)%o.per)/o.per*(o.y1-o.y0+3);
function kxHit(){KX.inv=80;KX.flash=14;KX.burst=[P.x,P.y,16];S.hp=Math.max(1,S.hp-HPQ);sfx('bad');   // Dec 13: a full heart, not half; three steps down, not two
  let ty=P.y;for(let k=0;k<3;k++){const ny=ty+1;if(ny<M.h&&WALK.has(grid[ny][P.x])&&!ents.some(e=>e.x===P.x&&e.y===ny&&!(e.flag&&S.flags[e.flag])))ty=ny;else break}
  if(ty!==P.y){P.ox=P.x;P.oy=P.y;P.y=ty;P.t=0;P.moving=true;P.spd=.2}
  if(!S.flags.kx_stone){S.flags.kx_stone=1;persist();say([N('Una piedra suelta te da de lleno y te baja tres pasos. La torre se sacude y las suelta: cuando veas venir una, hazte a un lado.','A loose stone hits you squarely and knocks you three steps down. The tower shakes and lets them go: when you see one coming, step aside.')])}}
function kxDrawStone(c,X,Y,o){const r=(KX.t*.21+o.ph)%6.283;
  if(kxReady()&&KXA.stones.length===4){c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(X+8,Y+15,7,2.5,0,0,6.3);c.fill();for(let i=1;i<4;i++){c.fillStyle='rgba(170,120,240,'+(.2-.05*i)+')';c.fillRect(X+5+((i*5+o.ph)%5),Y-2-i*5,2,3)}
    if(o.x%2){const im=KXA.ring;c.save();c.translate(X+8,Y+7);c.rotate(r*.6);c.drawImage(im,-(im.width>>1),-(im.height>>1));c.restore()}else{const im=KXA.stones[Math.floor(KX.t/7+o.ph)%4];c.drawImage(im,X+8-(im.width>>1),Y+8-(im.height>>1))}return}
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X+8,Y+14,6,2.5,0,0,6.3);c.fill();
  for(let i=1;i<4;i++){c.fillStyle='rgba(150,110,220,'+(.16-.04*i)+')';c.fillRect(X+5+((i*5+o.ph)%5),Y-i*5,2,3)}
  c.save();c.translate(X+8,Y+8);c.rotate(r);c.fillStyle='#34343e';c.beginPath();c.moveTo(-6,-3);c.lineTo(-2,-7);c.lineTo(5,-5);c.lineTo(7,1);c.lineTo(3,6);c.lineTo(-4,6);c.closePath();c.fill();
  c.strokeStyle='#0a0a10';c.lineWidth=1;c.stroke();c.fillStyle='#55556a';c.fillRect(-4,-5,5,2);
  c.strokeStyle='rgba(200,150,255,.95)';c.beginPath();c.moveTo(-3,-1);c.lineTo(0,1);c.lineTo(-1,4);c.stroke();c.restore()}
{const _bl=buildLayers;buildLayers=function(){_bl.apply(this,arguments);if(!M||!M.climb){KX.n=0;return}
  KX.n=M.climb;kxSectionIn();{const one=mk(M.w*T,M.h*T);KX.scr=[one,one,one]}LAYERS=KX.scr.map(s=>s[0]);KX.key=[];/* Dec 16 (speed): one buffer, drawn again only when it changes */KX.hz=kxHazards();KX.inv=40;KX.flash=0}}
/* ROUNDED LIMBS (Dec 13). Brandon: "a kind of 3d climb so the body looks like the body while you climb it".
   The part you are on is drawn as a column, not a wall. The flat map is still what you walk on, but the picture of it is
   bent round a cylinder whose middle is always under you: at the middle a tile is a tile; toward either side the stone
   turns away, narrows and darkens until it reaches the limb's edge, and past the edge is open sky. Step sideways and the
   limb turns under you; what lay round the bend comes into view.
   How: the scene (ground, rings, chests, bosses, the hero) is drawn flat as always, then, just before the HUD, copied to
   the screen one pixel column at a time: screen column x shows flat column  hero + R·asin((x - middle)/R),  R = width/π,
   so the half of the limb that faces you is exactly one screen of flat map. The sky must NOT bend, so it is put into the
   flat picture already bent the other way and comes out straight. The darkening is laid on the stone before the bend.
   The falling stones are drawn before the bend too, so they roll round the limb with it. Each column is also stretched
   upward a little more the nearer it is to the edge, so the bronze bands bow like hoops round a barrel; the sky is
   squeezed beforehand by the same amount so that it still comes out straight. */
const KXW={},KX_BOW=18;   // how far the bands bow upward toward the limb's edges: you look at it from a little above
const kxRad=()=>Math.floor(LW/Math.PI);
function kxTmpLO(){const q=KXW.lo;if(q&&q[0].width===LO.width&&q[0].height===LO.height)return q;return KXW.lo=mk(LO.width,LO.height)}
function kxTmp2(w,h){const q=KXW.t2;if(q&&q[0].width>=w&&q[0].height>=h)return q;return KXW.t2=mk(w,h)}
function kxTmp(k){const q=KXW[k];if(q&&q[0].width===LW)return q;return KXW[k]=mk(LW,LH)}
{const _rm=renderMap;renderMap=function(){
  if(!M||!M.climb||!KX.n||!KX.body)return _rm.apply(this,arguments);
  const mw=M.w*T,mh=M.h*T;let cx=Math.round(P.fx*T+8-LW/2),cy=Math.round(P.fy*T+8-VH/2);
  cx=mw<=LW?-Math.floor((LW-mw)/2):Math.max(0,Math.min(mw-LW,cx));cy=mh<=VH?-Math.floor((VH-mh)/2):Math.max(0,Math.min(mh-VH,cy));
  const wf=Math.floor(frame/18)%3,s=KX.scr[wf][1],vx=Math.max(0,cx),vw=Math.min(mw-vx,LW),R=kxRad(),A=R*Math.PI/2,hx=Math.round(P.fx*T+8)-cx;
  KX.cx=cx;KX.cy=cy;KX.hx=hx;
  /* Dec 16 (speed): the layers are drawn again only when something in them changed (the camera, the heartbeat, the paintings
     arriving); standing still costs nothing */
  const bt0=typeof kxBeat==='function'?kxBeat():wf,B2p=kxLite()?null:kx2Body2(),G2p=kxLite()?null:kxGhost2(),key=[cx,cy,hx,bt0,KX.n,CUR,kxBend(),!!B2p,!!G2p,KX.ghost?1:0,kxLite()?1:0].join(',');
  if(!KX.key)KX.key=[];if(KX.key[0]!==key){KX.key[0]=key;const on2=!!(B2p||G2p);
  s.clearRect(vx,cy,vw,LH);if(!on2)s.drawImage(KX.body[bt0],vx,cy,vw,LH,vx,cy,vw,LH);   // Dec 16: the cracks glow on the tower's heartbeat (src/kuyclimblive.js); with the 2x layer on, the 1x layer is only the sky
  /* the stone turns away from you: dark toward both edges, a little moonlight left of the middle */
  s.save();s.globalCompositeOperation='source-atop';const g=s.createLinearGradient(cx+hx-A,0,cx+hx+A,0);
  for(const [k,col] of [[0,'rgba(150,150,205,.5)'],[.035,'rgba(4,2,14,.8)'],[.1,'rgba(4,2,14,.62)'],[.24,'rgba(4,2,14,.28)'],[.36,'rgba(190,190,235,.1)'],[.5,'rgba(0,0,0,0)'],[.68,'rgba(4,2,14,.22)'],[.84,'rgba(4,2,14,.6)'],[1,'rgba(4,2,14,.96)']])g.addColorStop(k,col);
  s.fillStyle=g;s.fillRect(vx,cy,vw,LH);s.restore();
  {const gh=on2?null:kxGhost();if(gh){s.save();s.globalCompositeOperation='destination-over';s.drawImage(gh,vx,cy,vw,LH,vx,cy,vw,LH);s.restore()}}   // Dec 16: the rest of her body, faint, behind
  /* the sky, bent the other way beforehand so that it comes out straight */
  const [skv,skc]=kxTmp('sky');kxSky(skc,0,0,LW);s.save();s.globalCompositeOperation='destination-over';
  if(kxBend()!=='flat')for(let sx=Math.max(0,vx-cx);sx<Math.min(LW,vx-cx+vw);sx+=4){const th=(sx+1.5-hx)/R;if(th<=-1.5707||th>=1.5707)continue;const dy=KX_BOW*(1-Math.cos(th)),k=LH/(LH+dy);s.drawImage(skv,Math.max(0,Math.min(LW-4,Math.round(hx+R*Math.sin(th))-2)),0,4,LH,cx+sx,cy+dy*k,4,LH*k)}   // two columns at a time: half the work
  s.drawImage(skv,0,0,LW,LH,cx,cy,LW,LH);   // Dec 15: and straight behind it all, so no strip beyond the bend is left black (it showed against Gemini's lit city)
  s.restore();
  /* Dec 16: the 2x layer for the 2x screen, in every section: the body (kx2: drawn at 2x; elsewhere the 1x stone doubled), the painted
     body behind it at 2x, then the 1x layer doubled beneath for the sky */
  {const B2=B2p,G2=G2p;KX.s2on=on2;if(on2){if(!KX.scr2||KX.scr2[0][0].width!==mw*2||KX.scr2[0][0].height!==mh*2){const one=mk(mw*2,mh*2);KX.scr2=[one,one,one];KX.key=[]}
    const s2=KX.scr2[wf][1],src=B2?(B2.whole?B2.st:(B2[bt0]||B2[0])):KX.body[bt0];
    s2.setTransform(1,0,0,1,0,0);s2.globalCompositeOperation='source-over';s2.clearRect(vx*2,cy*2,vw*2,LH*2);s2.imageSmoothingEnabled=false;
    if(B2)s2.drawImage(src,vx*2,cy*2,vw*2,LH*2,vx*2,cy*2,vw*2,LH*2);else s2.drawImage(src,vx,cy,vw,LH,vx*2,cy*2,vw*2,LH*2);
    if(B2&&B2.whole&&KXBI.glow2&&KXBI.glow2.naturalWidth){const q=KXBI.glow2.naturalWidth/(mw*2);s2.save();s2.globalCompositeOperation='lighter';s2.globalAlpha=[.25,.6,1][bt0%3];
      s2.drawImage(KXBI.glow2,vx*2*q,cy*2*q,vw*2*q,LH*2*q,vx*2,cy*2,vw*2,LH*2);s2.restore();}
    s2.save();s2.globalCompositeOperation='source-atop';s2.setTransform(2,0,0,2,0,0);s2.fillStyle=g;s2.fillRect(vx,cy,vw,LH);s2.restore();   // only the stone is there yet
    s2.globalCompositeOperation='destination-over';if(G2)s2.drawImage(G2,vx*2,cy*2,vw*2,LH*2,vx*2,cy*2,vw*2,LH*2);
    else{const gh=kxGhost();if(gh)s2.drawImage(gh,vx,cy,vw,LH,vx*2,cy*2,vw*2,LH*2)}
    s2.drawImage(KX.scr[wf][0],vx,cy,vw,LH,vx*2,cy*2,vw*2,LH*2);s2.globalCompositeOperation='source-over'}}}
  const free=mode==='map'&&!active;if(free){KX.t++;if(KX.inv>0)KX.inv--}
  if(free)for(const o of KX.hz){const y=kxHzY(o);if(y<o.y0-.6||y>o.y1+.8)continue;
    if(KX.inv<=0&&Math.abs(P.fx-o.x)<.55&&Math.abs(P.fy-y)<.6&&KX.cell[Math.max(0,Math.min(M.h-1,Math.round(y)))][o.x]===1)kxHit()}
  return _rm.apply(this,arguments)}}
/* where on the giant you are: its whole figure, small, with a light on the part under your hands */
const KX_AT=[[[.47,.88],[.47,.6]],[[.42,.6],[.17,.7]],[[.43,.41],[.3,.4]],[[.31,.37],[.45,.27]],[[.47,.25],[.47,.13]]];   // Dec 16: the coils; the chest, arms and neck (by position, below); across the shoulder; past the spheres beside the head; the crown
function kxInset(c){const im=KXA.giant;if(!im||!M)return;const w=im.width,h=im.height,X=3,Y=LH-h-9;
  c.fillStyle='rgba(8,6,20,.72)';c.fillRect(X,Y,w+6,h+6);c.strokeStyle='rgba(190,160,255,.75)';c.lineWidth=1;c.strokeRect(X+.5,Y+.5,w+5,h+5);
  c.globalAlpha=.9;c.drawImage(im,X+3,Y+3);c.globalAlpha=1;
  const q=KX_AT[KX.n-1],f=Math.max(0,Math.min(1,1-P.fy/(M.h-1)));let ux=q[0][0]+(q[1][0]-q[0][0])*f,uy=q[0][1]+(q[1][1]-q[0][1])*f;
  if(CUR==='kx2'){const dx=P.fx-16.5,out=Math.max(0,Math.abs(dx)-10);ux=.47+dx/14.5*.31;uy=P.fy<10?.42-(10-P.fy)*.002:.42+(P.fy-10)*.0064+out/4.5*.14}   // the neck ends below the face, at the shoulders' height   // Dec 16: across the chest and out along the arms to the hands, not just up
  const px=X+3+ux*w,py=Y+3+uy*h,pl=.55+.45*Math.sin(frame/9);
  c.fillStyle='rgba(255,232,144,'+(.25*pl)+')';c.beginPath();c.arc(px,py,5,0,6.3);c.fill();c.fillStyle='#ffe890';c.fillRect(Math.round(px)-1,Math.round(py)-1,3,3);c.fillStyle='#fff';c.fillRect(Math.round(px),Math.round(py),1,1)}
{const _dh=drawHUD;drawHUD=function(c){
  if(M&&M.climb&&KX.n&&KX.body&&mode==='map'&&c===lx&&KX.hx!=null){try{const cx=KX.cx,cy=KX.cy,hx=KX.hx,R=kxRad(),X0=hx;   // Dec 16: the stone turns away around the hero, not the screen's middle (at the map's edges the hero is off centre, and the stone under him was drawn beside him)
    for(const o of KX.hz){const y=kxHzY(o);if(y<o.y0-.6||y>o.y1+.8)continue;const X=o.x*T-cx,Y=Math.round(y*T)-cy+VY;if(X>-T&&X<LW&&Y>-T&&Y<LH)kxDrawStone(c,X,Y,o)}
    if(KX.burst&&KX.burst[2]>0){const q=KX.burst;q[2]--;if(kxReady()&&KXA.burst){const im=KXA.burst;c.globalAlpha=Math.min(1,q[2]/8);c.drawImage(im,q[0]*T-cx+8-(im.width>>1),q[1]*T-cy+VY+4-(im.height>>1));c.globalAlpha=1}}
    if(kxBend()==='flat'){if(KX.flash>0){KX.flash--;c.fillStyle='rgba(190,120,255,'+(KX.flash/14*.3)+')';c.fillRect(0,0,LW,LH)}kxInset(c);return _dh.apply(this,arguments)}   // no bend: the frame as it is
    const [av,ac]=kxTmpLO(),[skv]=kxTmp('sky'),K=av.width/LW;ac.clearRect(0,0,av.width,av.height);ac.drawImage(LO,0,0);c.drawImage(skv,0,0);   // av is the frame at its own resolution (2x on the overworld)
    /* in the middle, where the stone hardly turns, four screen columns are copied at once; one at a time only near the edges */
    /* only the part of the frame that is the map: where the map is narrower than the screen, the frame beyond it is empty (black)
       and, bent, it showed as a dark strip beside the body (Dec 15); the straight sky behind shows there instead */
    const Lo=Math.max(0,-cx),Hi=Math.min(LW,M.w*T-cx);
    for(let x=Math.max(X0-R+1,-4);x<Math.min(X0+R,LW+4);){const w=kxBend()==='coarse'?(Math.abs(x-X0)<R*.55?32:Math.abs(x-X0)<R*.82?16:8):(Math.abs(x-X0)<R*.55?16:Math.abs(x-X0)<R*.82?8:4),u0=(x-X0)/R,u1=Math.min(.9999,(x+w-X0)/R),s0=hx+R*Math.asin(u0),s1=hx+R*Math.asin(u1),um=(u0+u1)/2,dy=KX_BOW*(1-Math.sqrt(1-um*um));
      if(s1>Lo&&s0<Hi){const a=Math.max(Lo,s0),b2=Math.min(Hi,s1);if(b2-a>.2)c.drawImage(av,a*K,0,(b2-a)*K,LH*K,x+(a-s0)/(s1-s0)*w,-dy,w*(b2-a)/(s1-s0),LH+dy)}x+=w}
    if(KX.flash>0){KX.flash--;c.fillStyle='rgba(190,120,255,'+(KX.flash/14*.3)+')';c.fillRect(0,0,LW,LH)}
    kxInset(c)}catch(e){}}
  return _dh.apply(this,arguments)}}
/* the first time on the body: what this place is */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;
  if(M&&M.climb){kxParts();if(kxHeroArt()&&KXA.herok[heroLook()]){ents=ents.filter(e=>!/^kx_kuku/.test(e.id||''));
    /* she rides on your back, so her song heals you as you reach each part of the tower (it used to be her standing there that did) */
    if(S.hp<maxHP()||(S.sp||0)<SPMAX){S.hp=maxHP();S.sp=SPMAX;setTimeout(()=>{try{sfx('heal');pop(LW/2,60,'♪','#ffe890')}catch(e){}},400)}}}
  if(M&&M.climb&&F&&!F.kx_seen){F.kx_seen=1;persist();setTimeout(()=>{if(CUR===id&&!active)say([{...N('Están parados en el cuerpo de la torre. La piedra está tibia y late despacio, como algo dormido. Abajo, Santiago; arriba, muy arriba, los anillos de la corona.','You are standing on the body of the tower. The stone is warm and beats slowly, like something asleep. Below, Santiago; above, far above, the rings of the crown.'),fx:()=>kzPan('ilu_climb_foot')},
    L('Kuku','Pürayayu. Wenu püle.','Subamos, los dos. Hacia arriba.','Let\'s climb, the two of us. Upward.')],()=>kyHidePanel())},500)}
  /* the climb's pictures (Gemini, Dec 15): the arm and the crown, the first time you reach them, when they are drawn */
  for(const [mid,fl,key] of [['kx3','kx_arm_seen','ilu_climb_arm'],['kx5','kx_crown_seen','ilu_climb_crown']])
    if(M&&M.climb&&F&&CUR===mid&&!F[fl]&&typeof kyCImg==='function'&&kyCImg(key)){F[fl]=1;persist();setTimeout(()=>{if(CUR===mid&&!active)say([{...N(key==='ilu_climb_arm'?'Del cuello pasas al hombro. Desde aquí el brazo baja como un acantilado hacia los cerros. Abajo, toda la ciudad; el río, una línea.':'Arriba de las nubes. Los anillos de la corona giran despacio sobre ustedes.',key==='ilu_climb_arm'?'From the neck you cross onto the shoulder. From here the arm falls away like a cliff toward the hills. Below, the whole city; the river, a line.':'Above the clouds. The rings of the crown turn slowly over you.'),fx:()=>kzPan(key)}],()=>kyHidePanel())},500)}
  return r}}
/* on the body the hero climbs: up and down by the climbing cycle, sideways hand over hand, clinging when still, torn loose when struck */
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr){const A=typeof M!=='undefined'&&M&&M.climb&&mode==='map'&&look===heroLook()&&kxHeroArt();
  if(!A)return _dc.apply(this,arguments);
  const side=dir==='left'||dir==='right',k=KX.inv>58&&KX.flash>=0&&KX.burst&&KX.burst[2]>0?10:!P.moving?8:side?4+(Math.floor(frame/6)%4):Math.floor(frame/6)%4,im=A[k];
  if(dir==='right'&&side){c.save();c.translate(x+8,0);c.scale(-1,1);c.drawImage(im,-(im.width>>1),y+17-im.height);c.restore()}else c.drawImage(im,x+8-(im.width>>1),y+17-im.height)}}

/* ============================================================
   kx2, THE ARMS GROWING OUT OF THE BODY (Dec 16, Brandon: "the arms need to look like they are actually coming naturally
   off the body. Right now they look chopped off"). The tile rectangles made a cross of planks: a three-tile trunk, two
   straight bars, the hands hung beside their ends. Here the body is one smooth shape, drawn as a path in tile units:
   the neck, a broad chest with rounded shoulders, a waist narrowing to the ledge, and from each shoulder an arm that
   tapers as it goes out and bends down at the elbow into the wrist, where Gemini's hand takes over (its cuff on the
   wrist). The map's walkable tiles are the tiles whose centre lies in the shape; the painted body covers every tile
   the shape touches and is then trimmed to the curve, with a moonlit rim along it. Gemini's hands are darkened to
   the body's stone.
   ============================================================ */
const KX2HAND={top:20.3,w:5};
function kx2Arm(side){const P=[],N=30,m=x=>side<0?x:33-x;
  // Dec 16 (2): the arm hangs from a rounded deltoid, out and down, a slight bend at the elbow, thinning to the wrist
  const b=(t,a,b1,c,d)=>{const u=1-t;return u*u*u*a+3*u*u*t*b1+3*u*t*t*c+t*t*t*d};
  const X=t=>b(t,11.2,7.4,3.2,2.5),Y=t=>b(t,15.2,15.6,17.2,21.4);
  for(let i=0;i<=N;i++){const t=i/N,x=X(t),y=Y(t),dx=X(Math.min(1,t+.02))-X(Math.max(0,t-.02)),dy=Y(Math.min(1,t+.02))-Y(Math.max(0,t-.02)),
    l=Math.hypot(dx,dy)||1,hw=(5.4-2.3*t+.5*Math.sin(Math.PI*Math.min(1,t*2.2)))/2;P.push([m(x),y,-dy/l*hw*(side<0?1:-1),dx/l*hw])}
  return P}
function kx2Pieces(s,walk){const L=[],R=(x0,y0,x1,y1)=>L.push(c=>c.rect(x0*s,y0*s,(x1-x0)*s,(y1-y0)*s));
  // neck, trapezius, deltoids, chest, waist and hips as one outline (Dec 16 (2): was a square neck on a flat bar)
  L.push(c=>{const P=(x,y)=>[x*s,y*s],mv=(x,y)=>c.moveTo(...P(x,y)),ln=(x,y)=>c.lineTo(...P(x,y)),
      q=(a,b,x,y)=>c.quadraticCurveTo(...P(a,b),...P(x,y)),cb=(a,b,e,f,x,y)=>c.bezierCurveTo(...P(a,b),...P(e,f),...P(x,y));
    mv(15,0);ln(15,10.2);q(14.8,12,11.6,13.2);cb(9.6,13.8,8.8,15.2,9.2,17.2);       // neck flaring into the trapezius, over the left deltoid
    cb(9.6,18.6,10.2,19.4,10.6,20.6);q(11.6,22.4,12.2,24.6);                          // armpit, the side of the chest tapering to the waist
    q(11.8,27,12.4,29.2);q(12.8,30,14,30);ln(19,30);q(20.2,30,20.6,29.2);q(21.2,27,20.8,24.6);   // hips and the ledge, rounded
    q(21.4,22.4,22.4,20.6);cb(22.8,19.4,23.4,18.6,23.8,17.2);cb(24.2,15.2,23.4,13.8,21.4,13.2);q(18.2,12,18,10.2);ln(18,0);c.closePath()});
  if(walk)R(16,29.6,17,33.2);else R(15,29,18,33.2);R(15,33,18,40);   // the ring's neck, the way in (Dec 16: drawn as wide as the way in below, but walked only through the ring)
  for(const sd of [-1,1]){const P=kx2Arm(sd);L.push(c=>{c.moveTo((P[0][0]+P[0][2])*s,(P[0][1]+P[0][3])*s);for(const p of P)c.lineTo((p[0]+p[2])*s,(p[1]+p[3])*s);
    for(let i=P.length-1;i>=0;i--){const p=P[i];c.lineTo((p[0]-p[2])*s,(p[1]-p[3])*s)}c.closePath()})}
  return L}
const KXBI={};if(typeof KXBODY!=='undefined')for(const k of ['body','glow','body2','glow2','left2','right2']){if(k.endsWith('2')&&k[0]!=='b'&&k[0]!=='g'){const i=new Image();i.onload=()=>{if(typeof KX!=='undefined')KX.b2=null};i.src=KXFIST[k];KXBI[k]=i;continue}const i=new Image();i.onload=()=>{KX.b2=null;if(typeof CUR!=='undefined'&&CUR==='kx2'&&KX.cell&&kxReady())KX.body=[0,1,2].map(kxPaintBody)};i.src=KXBODY[k];KXBI[k]=i}
/* the bronze bands (the handholds) again, over the painting: every sixth course, as kxPaintBody draws them */
function kx2Bands(c0,mask){const C=KX.cell,w=M.w,h=M.h;if(!(kxReady()&&KXA.bronze))return;const bz=KXA.bronze,[cv,c]=mk(mask.width,mask.height);
  for(let y=2;y<h;y+=6)for(let x=0;x<w;x++){if(!C[y][x]||(KX2WHOLE?(x<=5||x>=27)&&y>=20:(x<=4||x>=28)&&y>=Math.ceil(KX2HAND.top)))continue;const X=x*T,Y=y*T+3,sx=(x*T)%(bz.width-T);
    c.drawImage(bz,sx,0,T,bz.height,X,Y-1,T,bz.height);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(X,Y-1+bz.height,T,2)}
  c.globalCompositeOperation='destination-in';c.drawImage(mask,0,0);c0.drawImage(cv,0,0)}
/* Dec 16 (Brandon: "sharpen it"): the body of the arm section at twice the game's resolution, for the 2x screen:
   the 1x body doubled underneath, then Gemini's painting, its seams, the bands, the rim and the hands at full detail */
/* Dec 16: the neck above Gemini's painting continued in the painting's own stone (a strip of its neck, every other copy flipped so
   the seams meet), instead of the game's 1x stone doubled; trimmed to the column */
function kx2NeckFill(c,k,mask){const im=KXBI.body2;if(!(KX2WHOLE&&im&&im.naturalWidth))return;const q=im.naturalWidth/33,y0=9.6,y1=11.8,hh=y1-y0,t=T*k,[cv,g]=mk(c.canvas.width,c.canvas.height);
  for(let i=0,top=y0;top>-hh;i++,top-=hh){g.save();if(i%2===0){g.translate(0,(top-hh/2)*t);g.scale(1,-1);g.translate(0,-(top-hh/2)*t)}
    g.drawImage(im,15*q,y0*q,3*q,hh*q,15*t,(top-hh)*t,3*t,hh*t);g.restore()}
  g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0,c.canvas.width,c.canvas.height);c.drawImage(cv,0,0)}
function kx2Static2(base){const sk=kx2StaticKey();if(!KX.k2s2||KX.k2s2.k!==sk){const cv=kx2Paint2x0(0,KX.k2s?KX.k2s.cv:base,true),c=cv.getContext('2d'),W=cv.width,H=cv.height;
    {const [bv,bc]=mk(W/2,H/2);kx2Bands(bc,kx2Mask(W/2,H/2,T));c.imageSmoothingEnabled=false;c.drawImage(bv,0,0,W,H)}KX.k2s2={k:sk,cv}}return KX.k2s2.cv}   // Dec 16 (memory): one 2x body with its bands; the heartbeat's glow is added as it is drawn
function kx2Paint2x(f,base){if(KX2WHOLE&&KXBI.body2&&KXBI.body2.naturalWidth){kx2Static2(base);
    const W=M.w*T*2,H=M.h*T*2,[cv,c]=mk(W,H);c.drawImage(KX.k2s2.cv,0,0);
    if(KXBI.glow2&&KXBI.glow2.naturalWidth){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=[.25,.6,1][f%3];c.drawImage(KXBI.glow2,0,0,W,H);c.restore()}
    {const [bv,bc]=mk(W/2,H/2);kx2Bands(bc,kx2Mask(W/2,H/2,T));c.imageSmoothingEnabled=false;c.drawImage(bv,0,0,W,H)}return cv}   // Dec 16 (speed): painted once, the glow and bands per frame
  return kx2Paint2x0(f,base)}
function kx2Paint2x0(f,base,noGlow){const W=M.w*T*2,H=M.h*T*2,[cv,c]=mk(W,H),mask=kx2Mask(W,H,T*2);c.imageSmoothingEnabled=false;c.drawImage(base,0,0,W,H);
  if(!(KXBI.body2&&KXBI.body2.naturalWidth))return cv;c.imageSmoothingEnabled=true;
  kx2NeckFill(c,2,mask);
  const [b,g]=mk(W,H);g.drawImage(KXBI.body2,0,0,W,H);g.globalCompositeOperation='destination-in';
  const gr=g.createLinearGradient(0,(KX2WHOLE?8.75:9.35)*T*2,0,(KX2WHOLE?9.9:10.4)*T*2);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(mask,0,0);c.drawImage(b,0,0);
  if(!noGlow&&KXBI.glow2&&KXBI.glow2.naturalWidth){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=[.25,.6,1][f%3];c.drawImage(KXBI.glow2,0,0,W,H);c.restore()}
  if(!noGlow){const [bv,bc]=mk(W/2,H/2);kx2Bands(bc,kx2Mask(W/2,H/2,T));c.imageSmoothingEnabled=false;c.drawImage(bv,0,0,W,H);c.imageSmoothingEnabled=true}
  const edge=(dx,dy,col)=>{const [e,eg]=mk(W,H);eg.drawImage(mask,0,0);eg.globalCompositeOperation='destination-out';eg.drawImage(mask,dx,dy);eg.globalCompositeOperation='source-in';eg.fillStyle=col;eg.fillRect(0,0,W,H);c.drawImage(e,0,0)};
  edge(3,3,'rgba(170,176,215,.6)');edge(-3,-3,'rgba(0,0,8,.65)');
  if(!KX2WHOLE)for(const [im,x0] of [[KXBI.left2,0],[KXBI.right2,28]])if(im&&im.naturalWidth){c.save();c.filter='brightness(.58) contrast(1.15)';c.drawImage(im,x0*T*2,Math.round(KX2HAND.top*T*2));c.restore()}
  return cv}
function kx2Body2(){if(CUR!=='kx2'||!KX.body||!(KXBI.body2&&KXBI.body2.naturalWidth)||kxLite())return null;
  if(KX2WHOLE){const st=kx2Static2(KX.body[0]);return {whole:1,st}}
  if(!KX.b2||KX.b2.src!==KX.body){const src=KX.body;KX.b2={src,f:[kx2Paint2x(0,src[0])]};   // Dec 16 (speed): the other two heartbeat frames a little later, one at a time
    const more=i=>setTimeout(()=>{if(!KX.b2||KX.b2.src!==src)return;KX.b2.f[i]=kx2Paint2x(i,src[i]);if(i<2)more(i+1)},300);more(1)}
  return KX.b2.f}
/* Dec 16 (2): the anatomy carved into the stone and its volume: collarbones, the deltoid, the pectorals, the sternum,
   the abdomen; light from the upper left, the body's sides and the arms' undersides in shadow */
function kx2Anatomy(c,W,H,mask){const s=T,[cv,g]=mk(W,H),P=(x,y)=>[x*s,y*s];
  // volume: the torso rounded (dark flanks), the arms lit on top and dark beneath
  g.save();g.beginPath();kx2Pieces(s)[0](g);g.clip();   // the torso's own outline, so its shading never cuts across an arm
  let gr=g.createLinearGradient(8.8*s,0,24.2*s,0);gr.addColorStop(0,'rgba(0,0,10,.55)');gr.addColorStop(.16,'rgba(0,0,10,.1)');gr.addColorStop(.4,'rgba(190,195,235,.07)');
  gr.addColorStop(.62,'rgba(0,0,10,0)');gr.addColorStop(.86,'rgba(0,0,10,.24)');gr.addColorStop(1,'rgba(0,0,10,.6)');g.fillStyle=gr;g.fillRect(8*s,9*s,17*s,22*s);g.restore();
  for(const sd of [-1,1]){const A=kx2Arm(sd);g.lineCap='round';g.lineJoin='round';
    for(const [off,lw,col] of [[.6,1.8,'rgba(0,0,10,.42)'],[.95,1.1,'rgba(0,0,10,.6)'],[-.65,1.1,'rgba(185,190,230,.17)']]){g.strokeStyle=col;g.lineWidth=lw*s;g.beginPath();
      A.forEach((p,i)=>{const sg=p[3]>=0?1:-1,x=p[0]+p[2]*sg*off,y=p[1]+p[3]*sg*off;i?g.lineTo(x*s,y*s):g.moveTo(x*s,y*s)});g.stroke()}}
  // the neck: round, shadowed under the jaw (above) and on its right
  gr=g.createLinearGradient(15*s,0,18*s,0);gr.addColorStop(0,'rgba(0,0,10,.35)');gr.addColorStop(.35,'rgba(190,195,235,.08)');gr.addColorStop(1,'rgba(0,0,10,.5)');g.fillStyle=gr;g.fillRect(15*s,0,3*s,11*s);
  // carved lines: a dark groove with moonlight on its lower lip
  const carve=(pts,w)=>{for(const [dx,dy,lw,col] of [[0,0,w+1.5,'rgba(0,0,8,.72)'],[1.2,1.4,1.2,'rgba(200,205,240,.32)']]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();
      pts.forEach((p,i)=>{if(p.length===2)i?g.lineTo(p[0]*s+dx,p[1]*s+dy):g.moveTo(p[0]*s+dx,p[1]*s+dy);else g.quadraticCurveTo(p[0]*s+dx,p[1]*s+dy,p[2]*s+dx,p[3]*s+dy)});g.stroke()}};
  g.lineCap='round';
  for(const m of [x=>x,x=>33-x]){const Q=(...a)=>a.map((v,i)=>i%2?v:m(v));
    carve([Q(15.3,11.6),Q(13.4,12.9,11.4,13.6)],2.5);                 // the collarbone
    carve([Q(11.6,13.4),Q(12.4,15.8,11.4,18.6)],3);                   // the deltoid's front edge
    carve([Q(16.5,13.4),Q(16.3,18.4,14.2,19.2),Q(12.4,19.8,11.4,18.6)],3);   // the pectoral's lower curve
    carve([Q(13.6,20.6),Q(13.2,23,13.4,25.4)],2.5);                   // the edge of the abdomen
    carve([Q(14.6,26.2),Q(15.6,27.6,16.5,28.2)],2.5)}                 // the line of the hip
  carve([[16.5,12.6],[16.5,19.2]],2.5);                               // the sternum
  for(const y of [21.4,23.4,25.3])carve([[14.4,y],[16.5,y+.25],[18.6,y]],2);carve([[16.5,19.6],[16.5,26.2]],2);   // the abdomen's ridges
  // the pectorals catch the moon (upper left), a little
  for(const [cx,a] of [[14,.13],[19,.06]]){const rg=g.createRadialGradient(cx*s,15*s,0,cx*s,15*s,3.4*s);rg.addColorStop(0,'rgba(200,205,240,'+a+')');rg.addColorStop(1,'rgba(200,205,240,0)');g.fillStyle=rg;g.fillRect((cx-4)*s,11*s,8*s,8*s)}
  g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);c.drawImage(cv,0,0)}
/* the union of the pieces, as a mask (each piece filled on its own, so overlaps never cancel) */
const KX2MK={};function kx2Mask(W,H,s,walk){const mk2=KX2WHOLE&&KXBI.body&&KXBI.body.naturalWidth?W+'x'+H+(walk?'w':''):null;if(mk2&&KX2MK[mk2])return KX2MK[mk2];const r=kx2Mask0(W,H,s,walk);if(mk2)KX2MK[mk2]=r;return r}   // Dec 16 (speed): once per size
function kx2Mask0(W,H,s,walk){const [cv,c]=mk(W,H);c.fillStyle='#fff';
  if(KX2WHOLE&&KXBI.body&&KXBI.body.naturalWidth){c.drawImage(W>=1000?(KXBI.body2&&KXBI.body2.naturalWidth?KXBI.body2:KXBI.body):KXBI.body,0,0,W,H);c.fillRect(15*s,0,3*s,10.6*s);return cv}for(const f of kx2Pieces(s,walk)){c.beginPath();f(c);c.fill()}return cv}
const KX2WHOLE=typeof KXBODY!=='undefined'&&!!KXBODY.walk;   // Dec 16 (2): Gemini's whole figure, arms and hands in one piece: its outline is the body
function kx2Reshape(){const m=MAPS.kx2;if(!m||m._shaped)return;
  if(KX2WHOLE){m._shaped=1;const rows=KXBODY.walk.slice(),put=(x,y,ch)=>{rows[y]=rows[y].slice(0,x)+ch+rows[y].slice(x+1)};
    for(let y=30;y<=32;y++){put(15,y,'%');put(17,y,'%')}   // the ring is still the only way through
    put(16,31,'K');put(7,17,'C');put(25,17,'C');put(16,15,'%');put(16,21,'%');m.rows=rows;m._paint=KXBODY.paint.map(r=>[...r].map(Number));return}
  m._shaped=1;const w=33,h=40,S=8,cv=kx2Mask(w*S,h*S,S,1),c=cv.getContext('2d'),pc=kx2Mask(w*S,h*S,S).getContext('2d'),pd=pc.getImageData(0,0,w*S,h*S).data;
  const d=c.getImageData(0,0,w*S,h*S).data,pin=(x,y)=>pd[(Math.min(h*S-1,Math.max(0,Math.round(y*S)))*w*S+Math.min(w*S-1,Math.max(0,Math.round(x*S))))*4+3]>0,inn=(x,y)=>d[(Math.min(h*S-1,Math.max(0,Math.round(y*S)))*w*S+Math.min(w*S-1,Math.max(0,Math.round(x*S))))*4+3]>0;
  const hand=(x,y)=>(x<=4||x>=28)&&y>=Math.ceil(KX2HAND.top)&&y<=32;
  const rows=[],paint=[];for(let y=0;y<h;y++){let r='',pr=[];for(let x=0;x<w;x++){const walk=inn(x+.5,y+.5)||hand(x,y);
      r+=walk?'_':'%';pr.push(walk||[[.05,.05],[.95,.05],[.05,.95],[.95,.95],[.5,.05],[.5,.95],[.05,.5],[.95,.5]].some(([a,b])=>pin(x+a,y+b))?1:0)}rows.push(r);paint.push(pr)}
  const put=(x,y,ch)=>{rows[y]=rows[y].slice(0,x)+ch+rows[y].slice(x+1)};put(16,31,'K');put(7,17,'C');put(25,17,'C');put(16,15,'%');put(16,21,'%');
  m.rows=rows;m._paint=paint}
kx2Reshape();
{const _kc=kxCells;kxCells=function(){const c=_kc.apply(this,arguments);if(CUR!=='kx2'||!M._paint)return c;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(c[y][x]!==1&&M._paint[y][x]&&(KX2WHOLE||!((x<=4||x>=28)&&y>=Math.ceil(KX2HAND.top)))&&!(x===16&&(y===15||y===21)))c[y][x]=1;return c}}   // Dec 16 (2): the tiles along the curve are body, not plates standing proud
{const _pb=kxPaintBody;kxPaintBody=function(f){if(CUR!=='kx2')return _pb.apply(this,arguments);
  /* Dec 16 (speed): with Gemini's whole figure the three heartbeat frames differ only in the glow of the seams: the body is
     painted once, and each frame is that plus its glow */
  const sk=kx2StaticKey();if(KX2WHOLE&&KXBI.body&&KXBI.body.naturalWidth){if(!KX.k2s||KX.k2s.k!==sk)KX.k2s={k:sk,cv:kx2Static1(_pb)};
    const W=KX.k2s.cv.width,H=KX.k2s.cv.height,[cv,c]=mk(W,H);c.drawImage(KX.k2s.cv,0,0);
    if(KXBI.glow&&KXBI.glow.naturalWidth){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=[.25,.6,1][f%3];c.drawImage(KXBI.glow,0,0,W,H);c.restore()}
    const [m2]=[kx2Mask(W,H,T)];kx2Bands(c,m2);return cv}
  return kx2Paint1(_pb.apply(this,arguments),f)}}
function kx2StaticKey(){return [CUR,KX.n,kxReady()?1:0,KXBI.body&&KXBI.body.naturalWidth?1:0,KXBI.body2&&KXBI.body2.naturalWidth?1:0].join(',')}
/* the body without the glow: the game's stone (frame 0) under Gemini's painting, the neck continued, the rims */
function kx2Static1(_pb){const W=M.w*T,H=M.h*T,[cv,c]=mk(W,H),mask=kx2Mask(W,H,T);c.fillStyle='#2b2936';c.fillRect(0,0,W,H);   // Dec 16 (speed): the painting covers the game's stone, so a plain dark base
  c.save();c.globalCompositeOperation='destination-in';c.drawImage(mask,0,0);c.restore();kx2NeckFill(c,1,mask);
  const [b,g]=mk(W,H);g.drawImage(KXBI.body,0,0,W,H);g.globalCompositeOperation='destination-in';
  const gr=g.createLinearGradient(0,8.75*T,0,9.9*T);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(mask,0,0);c.drawImage(b,0,0);
  const edge=(dx,dy,col)=>{const [e,g]=mk(W,H);g.drawImage(mask,0,0);g.globalCompositeOperation='destination-out';g.drawImage(mask,dx,dy);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W,H);c.drawImage(e,0,0)};
  edge(2,2,'rgba(170,176,215,.6)');edge(-2,-2,'rgba(0,0,8,.65)');return cv}
function kx2Paint1(cv,f){const c=cv.getContext('2d');
  // the body trimmed to its curve, then its rim: moonlight along the top and left of every edge, shadow below and right
  const W=cv.width,H=cv.height,mask=kx2Mask(W,H,T);c.save();c.globalCompositeOperation='destination-in';c.drawImage(mask,0,0);c.restore();
  if(KXBI.body&&KXBI.body.naturalWidth){   // Dec 16: Gemini's painting of her body over the game's stone, trimmed to the silhouette;
    // its neck stops at 9.3 tiles, so it fades into the game's stone above; the violet seams beat with the tower's heart; the bronze bands on top
    kx2NeckFill(c,1,mask);
    const [b,g]=mk(W,H);g.drawImage(KXBI.body,0,0,W,H);g.globalCompositeOperation='destination-in';
    const gr=g.createLinearGradient(0,(KX2WHOLE?8.75:9.35)*T,0,(KX2WHOLE?9.9:10.4)*T);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(mask,0,0);
    c.drawImage(b,0,0);
    if(KXBI.glow&&KXBI.glow.naturalWidth){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=[.25,.6,1][f%3];c.drawImage(KXBI.glow,0,0,W,H);c.restore()}
    kx2Bands(c,mask)}
  else kx2Anatomy(c,W,H,mask);
  const edge=(dx,dy,col)=>{const [e,g]=mk(W,H);g.drawImage(mask,0,0);g.globalCompositeOperation='destination-out';g.drawImage(mask,dx,dy);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W,H);c.drawImage(e,0,0)};
  edge(2,2,'rgba(170,176,215,.6)');edge(-2,-2,'rgba(0,0,8,.65)');   // moonlight on the top and left of every edge, shadow on the bottom and right
  if(!KX2WHOLE&&KXFI.left&&KXFI.left.naturalWidth&&KXFI.right&&KXFI.right.naturalWidth)for(const [im,x0] of [[KXFI.left,0],[KXFI.right,28]]){
    c.save();c.filter='brightness(.58) contrast(1.15)';c.drawImage(im,x0*T,Math.round(KX2HAND.top*T));c.restore()}
  return cv}

/* the arm section's ground at 2x (kx2Paint2x), drawn by the 2x screen in place of the doubled 1x layer */
{const _hg=hdGround;hdGround=function(wf){if(typeof M!=='undefined'&&M&&M.climb&&KX.s2on&&KX.scr2&&KX.scr&&LAYERS&&LAYERS[0]===KX.scr[0][0])return KX.scr2[wf][0];return _hg.apply(this,arguments)}}

/* Dec 16 (Brandon: "on the skinny sections, put some faint outline of the rest of the tower's body"): behind the stone you
   climb, a faint silhouette of the body it belongs to: for each row, the body's own width and centre, carried over the rows
   around it and never narrower than nine tiles, then smoothed, so the one-tile necks between the wide parts stand in front of
   a broad body that fades into the night. Dark stone with a faint grain, a moonlit outline, a few violet seams; once per section. */
const KXGI={};if(typeof KXGHOST!=='undefined')for(const k in KXGHOST){const i=new Image();i.onload=()=>{if(typeof KX!=='undefined'){KX.ghost=null;KX.ghost2=null}};i.src=KXGHOST[k];KXGI[k]=i}
function kxGhost(){if(KX.ghost&&KX.ghost.map===CUR&&KX.ghost.n===KX.n)return KX.ghost.cv;const C=KX.cell;if(!C)return null;const w=M.w,h=M.h;
  const pi=KXGI[CUR];if(pi&&pi.naturalWidth){KX.ghost={map:CUR,n:KX.n,cv:kxGhostPaint(pi,1)};return KX.ghost.cv}
  const L=[],Rr=[];for(let y=0;y<h;y++){let a=-1,b=-1;for(let x=0;x<w;x++)if(C[y][x]){if(a<0)a=x;b=x}L.push(a);Rr.push(b)}
  const c0=[],h0=[];for(let y=0;y<h;y++){if(L[y]<0){c0.push(null);h0.push(0);continue}c0.push((L[y]+Rr[y]+1)/2);h0.push((Rr[y]-L[y]+1)/2)}
  const mid=(()=>{let t=0,n=0;for(const v of c0)if(v!=null){t+=v;n++}return n?t/n:w/2})();
  const hw=[],cc=[];for(let y=0;y<h;y++){let m=0,ct=0,cn=0;for(let k=-7;k<=7;k++){const q=y+k;if(q<0||q>=h)continue;m=Math.max(m,h0[q]*(1-Math.abs(k)/14));if(c0[q]!=null){ct+=c0[q];cn++}}
    hw.push(Math.min(w/2+1,Math.max(4.6,m+1.2)));cc.push(cn?(ct/cn)*.5+mid*.5:mid)}
  const sm=(a,r)=>a.map((_,y)=>{let t=0,n=0;for(let k=-r;k<=r;k++){const q=Math.max(0,Math.min(h-1,y+k));t+=a[q];n++}return t/n});
  const H=sm(sm(hw,3),3),Cc=sm(cc,4);
  const [cv,c]=mk(w*T,h*T),path=()=>{c.beginPath();for(let y=-1;y<=h;y++){const q=Math.max(0,Math.min(h-1,y));c.lineTo((Cc[q]-H[q])*T,(y+.5)*T)}for(let y=h;y>=-1;y--){const q=Math.max(0,Math.min(h-1,y));c.lineTo((Cc[q]+H[q])*T,(y+.5)*T)}c.closePath()};
  path();const g=c.createLinearGradient(0,0,w*T,0);g.addColorStop(0,'rgba(22,18,36,.78)');g.addColorStop(.3,'rgba(58,54,80,.72)');g.addColorStop(.6,'rgba(44,40,64,.72)');g.addColorStop(1,'rgba(16,12,28,.8)');c.fillStyle=g;c.fill();
  if(kxReady()&&KXA.stone){c.save();path();c.clip();c.globalAlpha=.22;c.fillStyle=c.createPattern(KXA.stone,'repeat');c.fillRect(0,0,w*T,h*T);c.restore()}
  c.save();path();c.clip();c.lineCap='round';for(let i=0;i<w*h/14;i++){const x=kxH(i,3,91)*w*T,y=kxH(i,5,92)*h*T;c.strokeStyle='rgba(170,110,255,'+(.15+kxH(i,7,93)*.2)+')';c.lineWidth=1;c.beginPath();c.moveTo(x,y);
    let px=x,py=y;for(let k=0;k<3;k++){px+=(kxH(i,k,94)-.5)*12;py+=4+kxH(i,k,95)*6;c.lineTo(px,py)}c.stroke()}c.restore();
  path();c.strokeStyle='rgba(175,180,225,.6)';c.lineWidth=2;c.stroke();
  KX.ghost={map:CUR,n:KX.n,cv};return cv}

/* the painted rest of her body (ChatGPT), set back: darker, cooler, a little see-through; at 1x or 2x */
function kxGhostPaint(pi,k){const W=M.w*T*k,H=M.h*T*k,[cv,c]=mk(W,H);c.globalAlpha=.88;c.drawImage(pi,0,0,W,H);c.globalAlpha=1;   // Dec 16 (speed): no canvas filter (slow on phones): darkened by a fill instead
  c.globalCompositeOperation='source-atop';c.fillStyle='rgba(16,12,40,.46)';c.fillRect(0,0,W,H);return cv}
function kxGhost2(){const pi=KXGI[CUR];if(!(pi&&pi.naturalWidth))return null;if(KX.ghost2&&KX.ghost2.map===CUR&&KX.ghost2.n===KX.n)return KX.ghost2.cv;
  if(!KX.ghost2p||KX.ghost2p!==CUR+KX.n){const tag=CUR+KX.n;KX.ghost2p=tag;setTimeout(()=>{if(CUR+KX.n!==tag)return;KX.ghost2={map:CUR,n:KX.n,cv:kxGhostPaint(pi,2)}},400)}   // a moment after you arrive
  return null}

/* Dec 16 (Brandon: "get rid of the freezes without changing how it looks"): the sections are built ahead and kept.
   - KXC keeps the last three sections built (their stone, the painted body behind, the 2x layers): coming back to one, after a
     battle on the tower or a gust, takes nothing.
   - kxPrebuild queues a section to be built piece by piece, and the pieces are built only while the climb is not being drawn
     (a conversation, a question, a battle, a menu): when the kuku asks «Pürayayu?», on the way in, and for the sections above and
     below while you are in one (every section has its oath ring, a question, before you leave it).
   - if you arrive before it is done, what is left is finished then. Nothing is drawn differently. */
/* Dec 16: how the stone is bent around the tower: 'full' (as designed), 'coarse' (wider strips, looks the same, lighter), 'flat'
   (none); automatic: coarse on the light tower (phones), full elsewhere; MAESTRO can choose */
let KXBENDU=null;const kxBend=()=>KXBENDU||(typeof KXLITE!=='undefined'&&KXLITE?'coarse':'full');
const KXC={},KXQ=[];
function kxVer(name){return [kxReady()?1:0,KXBI.body&&KXBI.body.naturalWidth?1:0,KXBI.body2&&KXBI.body2.naturalWidth?1:0,KXGI[name]&&KXGI[name].naturalWidth?1:0].join('')}
const KXCF=['cell','body','fac','ghost','ghost2','b2','k2s','k2s2'];
function kxCachePut(name,e){e.t=Date.now();KXC[name]=e;const ks=Object.keys(KXC);if(ks.length>2){ks.sort((a,b)=>KXC[a].t-KXC[b].t);for(const k of ks.slice(0,ks.length-2))if(k!==CUR)delete KXC[k]}}
function kxSectionIn(){
  if(KX.cur&&KX.cur!==CUR&&KX.cell){const e={ver:kxVer(KX.cur)};for(const k of KXCF)e[k]=KX[k];if(e.body&&e.body.length===3&&e.body.every(Boolean))kxCachePut(KX.cur,e)}   // the section you leave, kept
  const j=KXQ.find(q=>q.name===CUR);if(j){while(j.steps.length)kxStep(j);KXQ.splice(KXQ.indexOf(j),1)}   // started ahead: finish it now
  const e=KXC[CUR];
  if(e&&e.ver===kxVer(CUR)&&e.cell&&e.body){for(const k of KXCF)KX[k]=e[k];e.t=Date.now()}
  else{KX.cell=kxCells();const b0=kxPaintBody(0);KX.body=[b0,b0,b0];KX.b2=null;KX.k2s=null;KX.k2s2=null;   // Dec 16 (Brandon's phone: 0.7 s a frame): the first frame now,
    const tag=CUR,src=KX.body;[1,2].forEach((f,i)=>setTimeout(()=>{if(CUR!==tag||KX.body!==src)return;src[f]=kxPaintBody(f);KX.key=[]},500+i*700))}   // the heartbeat's other two a moment later
  KX.cur=CUR;
  const n=M.climb;if(n<5)kxPrebuild('kx'+(n+1))}   // Dec 16 (memory): only the section above
/* Dec 16 (memory): the big pictures are decoded only on the way into the tower, not when the game opens */
function kxDecode(name){const L=[KXGI[name]];if(name==='kx2')L.push(KXBI.body,KXBI.glow,...(KXLITE?[]:[KXBI.body2,KXBI.glow2]));for(const i of L)if(i&&i.decode&&!i._dec){i._dec=1;i.decode().catch(()=>{})}}
function kxPrebuild(name){if(!MAPS[name])return;kxDecode(name);if(!kxReady())return;if(KXC[name]&&KXC[name].ver===kxVer(name))return;if(KXQ.some(q=>q.name===name))return;if(name===KX.cur&&CUR===name)return;
  const e={ver:kxVer(name),body:[]},steps=['cell','fac','body0','body1','body2','ghost'];
  if(!kxLite()&&KXGI[name]&&KXGI[name].naturalWidth)steps.push('ghost2');if(!kxLite()&&name==='kx2'&&KX2WHOLE)steps.push('st2');
  KXQ.push({name,e,steps})}
/* one piece, built with the game looking at that section for an instant, then put back exactly as it was */
function kxStep(j){const st=j.steps.shift(),e=j.e,name=j.name,sv={M,CUR};for(const k of KXCF)sv[k]=KX[k];sv.n=KX.n;
  try{M=MAPS[name];CUR=name;KX.n=M.climb;for(const k of KXCF)KX[k]=e[k]!==undefined?e[k]:null;KX.body=e.body;
    if(st==='cell')e.cell=kxCells();
    else if(st==='fac'){KX.fac=null;try{kxFacets()}catch(_){}e.fac=KX.fac}
    else if(/^body\d/.test(st)){const f=+st[4];e.body[f]=kxPaintBody(f);e.fac=KX.fac;e.k2s=KX.k2s}
    else if(st==='ghost'){KX.ghost=null;kxGhost();e.ghost=KX.ghost}
    else if(st==='ghost2'){e.ghost2={map:name,n:M.climb,cv:kxGhostPaint(KXGI[name],2)}}
    else if(st==='st2'){KX.k2s=e.k2s;KX.k2s2=null;kx2Static2(e.body[0]);e.k2s2=KX.k2s2}}
  catch(err){j.steps.length=0;j.bad=1}
  finally{M=sv.M;CUR=sv.CUR;KX.n=sv.n;for(const k of KXCF)KX[k]=sv[k]}
  if(!j.steps.length&&!j.bad&&j.e.cell&&j.e.body.length===3)kxCachePut(name,j.e)}
/* a piece every tenth of a second, only while the climb is not on screen moving */
function kxQuiet(){if(typeof mode!=='undefined'&&mode!=='map')return true;try{const d=document.getElementById('dlg');if(d&&getComputedStyle(d).display!=='none')return true}catch(_){}return !!(typeof active!=='undefined'&&active)}
/* adaptive: after a slow piece, the 2x pieces are dropped and the next piece waits four times as long; after a very slow one,
   nothing more is built ahead on this device (Dec 16: on a phone in the artifact viewer, pieces were taking seconds) */
{let wait=0;setInterval(()=>{if(KXNOPRE||!KXQ.length||!kxQuiet())return;if(wait>0){wait-=100;return}const j=KXQ[0];
  if(KXSPD==null)kxSpeed();if(KXLITE)j.steps=j.steps.filter(x=>x!=='ghost2'&&x!=='st2');if(!j.steps.length){KXQ.shift();return}
  const a=performance.now();kxStep(j);const d=performance.now()-a;if(!j.steps.length)KXQ.shift();
  if(d>300){KXLITE=true;wait=Math.min(4000,d*4)}if(d>1500){KXNOPRE=true;KXQ.length=0}},100)}
/* the way in: while the kuku and you talk about climbing, the section you will climb */
{const _r=kfRaise;kfRaise=function(){if(!S.flags.ky_raised)kxPrebuild('kx1');return _r.apply(this,arguments)}}
/* Dec 16: the tower now rises out of the metro: «Pürayayu!» is said at the end of kmReveal (src/kuymetro.js), a long conversation */
if(typeof kmReveal==='function'){const _m=kmReveal;kmReveal=function(){if(!S.flags.kx_reveal)kxPrebuild('kx1');return _m.apply(this,arguments)}}
/* the speed test on the title screen, where a pause costs nothing, not on the way into the tower */
setTimeout(function t(){try{if(typeof mode!=='undefined'&&mode==='title'&&KXSPD==null)kxSpeed()}catch(e){}},2500);
{const _k=kfKukuStgo;kfKukuStgo=function(){if(S.flags.ky_raised&&!S.flags.ky_done&&typeof kfStage==='function')kxPrebuild('kx'+Math.min(5,kfStage()+1));return _k.apply(this,arguments)}}

/* Dec 16 (Brandon: still a 7 s freeze on his phone): on phones with little memory, or once any frame of the climb has taken
   more than a second, the climb leaves out its 2x layers (a little softer, much lighter) for the rest of the session */
let KXLITE=(()=>{try{return navigator.deviceMemory&&navigator.deviceMemory<=4}catch(e){return false}})(),KXSPD=null,KXNOPRE=false;
/* how fast this device draws big pictures: a few full-size draws, made to finish (one pixel read back); measured once */
function kxSpeed(){if(KXSPD!=null)return KXSPD;try{const [a,ac]=mk(512,512),[b,bc]=mk(1024,1024);ac.fillStyle='#447';ac.fillRect(0,0,512,512);ac.fillStyle='#a8f';ac.fillRect(40,40,300,300);
  const t0=performance.now();for(let i=0;i<4;i++){bc.globalCompositeOperation=i%2?'source-atop':'source-over';bc.drawImage(a,0,0,1024,1024);bc.globalCompositeOperation='destination-in';bc.drawImage(a,i*8,0);bc.globalCompositeOperation='source-over'}
  bc.getImageData(0,0,1,1);KXSPD=performance.now()-t0}catch(e){KXSPD=0}
  if(KXSPD>45)KXLITE=true;return KXSPD}
function kxLite(){if(KXSPD==null&&typeof M!=='undefined'&&M&&M.climb)kxSpeed();return KXLITE}
{let last=0;const chk=t=>{if(last&&t-last>1000&&!KXLITE&&typeof S!=='undefined'&&S&&S.flags&&(S.flags.ky_raised||(typeof M!=='undefined'&&M&&M.climb))){   // any freeze from the plaza onKXLITE=true;KX.scr2=null;KX.s2on=false;KX.ghost2=null;KX.k2s2=null;KX.key=[];
    for(const k in KXC){KXC[k].ghost2=null;KXC[k].k2s2=null}}last=document.hidden?0:t;requestAnimationFrame(chk)};requestAnimationFrame(chk);
  document.addEventListener('visibilitychange',()=>{last=0})}   // a hidden tab pauses the frames: that is not a freeze

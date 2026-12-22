/* ======================================================================
   Cosmetic touch-ups (from Kewün, Nov 28). Nothing here changes layout, colours or gameplay.
   1) Landscapes: where two kinds of open ground meet (grass, sand, path, snow) the border was a ruler-straight
      tile edge with square corners. softenGround() runs once per map on the finished ground layers: it rounds the
      outer corners of patches and breaks straight borders into a ragged 1-3 px edge, using the ground's own pixels.
      Not indoors, in dungeons or in the city (paved lawns are meant to be square).
   2) (battle touch-ups of Kewün not ported: Kuyfi's battle scenes are its own)
   3) (Dec 1) Pewenche snow fields in the new graphics: the snow ramp was almost flat white, so the fields read as
      grey squares. snowPix() gives them soft blue shadow along grass and trees, faint wind drifts, a few sparkles
      and bits of scree. Only snow-coloured pixels of '.' ground in the Pewenche palette are touched.
   ====================================================================== */
const SOFTG=new Set(['.',',','=','"']);
function softenGround(){
  if(!M||M.interior||M.dungeon||M.under||M.region==='santiago'||/^cave/.test(M.bg||'')||!LAYERS.length)return;
  const mw=M.w*T,mh=M.h*T,g=(x,y)=>(x<0||y<0||x>=M.w||y>=M.h)?null:GT[y][x];
  for(const cv of LAYERS){const c=cv.getContext('2d'),id=c.getImageData(0,0,mw,mh),d=id.data,s=new Uint8ClampedArray(d);
    const cp=(px,py,qx,qy)=>{if(px<0||py<0||px>=mw||py>=mh||qx<0||qy<0||qx>=mw||qy>=mh)return;const i=(py*mw+px)*4,j=(qy*mw+qx)*4;d[i]=s[j];d[i+1]=s[j+1];d[i+2]=s[j+2]};
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const a=g(x,y);if(!SOFTG.has(a))continue;const X=x*T,Y=y*T;
      // ragged straight borders (each border handled once, from its left / upper tile)
      const b=g(x+1,y);if(SOFTG.has(b)&&b!==a)for(let k=0;k<T;k++){const h=h2(x*T+T,y*T+(k>>1),61),n=h<.3?0:h<.6?1:h<.85?2:3,into=h2(x,y*T+(k>>2),62)<.5;
        for(let q=0;q<n;q++)into?cp(X+T-1-q,Y+k,X+T+7-q,Y+k):cp(X+T+q,Y+k,X+T-8+q,Y+k)}
      const u=g(x,y+1);if(SOFTG.has(u)&&u!==a)for(let k=0;k<T;k++){const h=h2(x*T+(k>>1),y*T+T,63),n=h<.3?0:h<.6?1:h<.85?2:3,into=h2(x*T+(k>>2),y,64)<.5;
        for(let q=0;q<n;q++)into?cp(X+k,Y+T-1-q,X+k,Y+T+7-q):cp(X+k,Y+T+q,X+k,Y+T-8+q)}
      // rounded outer corners
      for(const [sx,sy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=g(x+sx,y),ny=g(x,y+sy);if(!SOFTG.has(nx)||nx===a||ny!==nx)continue;
        const r=4+Math.floor(h2(x+sx,y+sy,65)*3),ox=sx>0?X+T-r:X+r-1,oy=sy>0?Y+T-r:Y+r-1;   // circle centre, r px in from the corner
        for(let j=0;j<r;j++)for(let i=0;i<r;i++){const px=ox+sx*i,py=oy+sy*j;if(i*i+j*j<=(r-1)*(r-1)+h2(px,py,66)*4)continue;cp(px,py,px+sx*8,py)}}}
    c.putImageData(id,0,0)}}
(function(){const _bl=buildLayers;buildLayers=function(){const r=_bl.apply(this,arguments);try{softenGround()}catch(e){}return r}})();

/* 3) snow fields (see the header) */
(function(){const _gp=gpix,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t|0,a[1]+(b[1]-a[1])*t|0,a[2]+(b[2]-a[2])*t|0],SH=[164,180,206];
  gpix=function(gx,gy,f,gov){const col=_gp(gx,gy,f,gov);if(gov)return col;
    if(!CT||M.pal!=='pewenche'||M.interior||M.dungeon)return col;
    const tx=gx>>4,ty=gy>>4;if(GT[ty][tx]!=='.'||!(col[0]>185&&col[2]>205))return col;
    if(h2(GFN(gx),GFN(gy),93)<.010)return [255,255,255];
    if(h2(gx>>1,gy>>1,94)<.008)return (GFN(gy)&1)?[112,120,134]:[146,154,170];
    const dg=edgeDist(tx,ty,gx-(tx<<4),gy-(ty<<4),x=>x!==null&&x!=='.'&&x!=='='),dgr=edgeDist(tx,ty,gx-(tx<<4),gy-(ty<<4),isGrass),rim=2+vnoise(gx,gy,7,97)*7;
    if(dgr<rim){return dgr<rim-1?ctGrass(gx,gy):PL.G0}   // an uneven, rounded rim of grass instead of a square edge
    let c=col;
    if(dg<4)c=mix(c,SH,(4-dg)/4*.55);
    const n=vnoise(gx,gy,20,91),band=Math.sin(gx*.32+gy*.85+n*8);
    if(band>.9)c=mix(c,SH,.35);else if(band<-.96&&h2(GFN(gx),GFN(gy),95)<.6)c=mix(c,[255,255,255],.6);
    return c}})();

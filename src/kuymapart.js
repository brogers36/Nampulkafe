/* ============================================================
   Dec 20 (Brandon sent the map art: docs/Kuyfi_Mapu_mapa_arte_Gemini.docx): the last code-drawn parts of the overworld,
   now Gemini's drawings at the overworld's 2x density (KYMA, src/kuymapartdata.js, tools/kuyfi_mapart.py).
   On the ground (painted once into the 2x ground of each map, src/kuyhd.js hdGround):
     the thickets (") of every map: summer, snow (Pukem's winter) or autumn (Rimü), by the map's season;
     the fields: Rayen's planting fields and the fields of the lof in spring (just sown), Walüng's fields at harvest (grown);
     water (~): the river, lake and sea surface in three frames, under the old shorelines;
     the drained riverbed after the rain stone: its pools become puddles on the sand.
   On the tiles: the stairs down into a den (S) and the word stones (N) on the overworld; ice (i) on the frozen lake;
     the whirl stone (whole while it waits, split in two once the oath night is over).
   Caves, rukas, dens and the city of another time keep their own art.
   ============================================================ */
const KYMAI={};
function kymaIm(k){if(typeof KYMA==='undefined'||!KYMA[k])return null;let i=KYMAI[k];if(!i){i=KYMAI[k]=new Image();i.src=KYMA[k]}return i.complete&&i.naturalWidth?i:null}
function kymaOn(){return typeof M!=='undefined'&&M&&!M.kc&&!!M.wxk&&M.region!=='future'&&typeof hdLandOn==='function'&&hdLandOn()}
const kymaSeason=()=>{const w=M&&M.wxk||'';return (w==='pukem'||w==='wlof')?'w':(/^rimu/.test(w)?'a':'s')};
/* Dec 20 (Brandon): the snowy thickets and the sown field are being redrawn; until then those places keep their old look */
const KYMA_HOLD=new Set();   // Dec 21: both redone sheets are in
const KYMA_FIELD={kf_rayen:{ch:'"',tex:'field_sprout'},kv_kellu:{ch:',',tex:'field_sprout'},kw_kellu:{ch:',',tex:'field_grown'}};
function kymaReady(){for(const k of ['water_0','water_1','water_2','field_sprout','field_grown','bush_s_0','bush_s_1','bush_s_2','bush_w_0','bush_w_1','bush_w_2','bush_a_0','bush_a_1','bush_a_2','puddle_0','puddle_1','puddle_2'])if(!kymaIm(k))return false;return true}
function kymaGround(cv,wf){const c=cv.getContext('2d'),K=2,TT=T*K,fd0=KYMA_FIELD[CUR],fd=fd0&&!KYMA_HOLD.has(fd0.tex)?fd0:null,low=CUR==='kv_leufu'&&S.flags.kv_low;
  /* 1) water: every pixel of open water takes the drawn surface; the old shorelines and foam stay */
  {const L=LAYERS[wf],lc=L.getContext('2d'),src=lc.getImageData(0,0,L.width,L.height).data,dst=c.getImageData(0,0,cv.width,cv.height),d=dst.data;
    const wi=kymaIm('water_'+(wf%3)),[,tcx]=mk(wi.width,wi.height);tcx.drawImage(wi,0,0);const tx=tcx.getImageData(0,0,wi.width,wi.height).data,tw=wi.width,th=wi.height;
    let any=0;
    for(let ty=0;ty<M.h;ty++)for(let tx0=0;tx0<M.w;tx0++){if(GT[ty][tx0]!=='~'||low)continue;const deep=WD&&WD[ty]&&WD[ty][tx0]>=2;
      for(let gy=ty*T;gy<ty*T+T;gy++)for(let gx=tx0*T;gx<tx0*T+T;gx++){const i=(gy*L.width+gx)*4,r=src[i],g=src[i+1],b=src[i+2];
        if(!(deep||(b>r+18&&b>=g-10)))continue;any=1;
        for(let v=0;v<K;v++)for(let u=0;u<K;u++){const X=gx*K+u,Y=gy*K+v,o=(Y*cv.width+X)*4,s=((Y%th)*tw+(X%tw))*4;d[o]=tx[s];d[o+1]=tx[s+1];d[o+2]=tx[s+2]}}}
    if(any)c.putImageData(dst,0,0)}
  /* 2) the fields, with the same ragged borders and rounded corners as the coastlines and grass edges (hdSoften, src/kuyhd.js):
        a mask of the field tiles is pushed in and out along each border by the same noise, convex corners are rounded off and
        inside corners filled, then the texture goes into the mask and its rim is darkened as a low furrow edge (Dec 21) */
  if(fd){const W=cv.width,H=cv.height,mask=new Uint8Array(W*H),isF=(x,y)=>x>=0&&y>=0&&x<M.w&&y<M.h&&grid[y][x]===fd.ch,inT=(x,y)=>x>=0&&y>=0&&x<M.w&&y<M.h;
    const set=(px,py,v)=>{if(px>=0&&py>=0&&px<W&&py<H)mask[py*W+px]=v};
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(isF(x,y))for(let v=0;v<TT;v++)mask.fill(1,(y*TT+v)*W+x*TT,(y*TT+v)*W+x*TT+TT);
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(!isF(x,y))continue;const X=x*TT,Y=y*TT;
      for(const [sx,sy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(isF(x+sx,y+sy)||!inT(x+sx,y+sy))continue;
        for(let k=0;k<TT;k++){const ex=sx?(sx>0?X+TT:X):X+k,ey=sy?(sy>0?Y+TT:Y):Y+k,h=.55*h2(ex+(sy?k>>1:0),ey+(sx?k>>1:0),61+sx+3*sy)+.45*vnoise(k,(sx?ey:ex),5,67+sx+3*sy),
            n=Math.round(Math.max(0,h*3.6-.6)*K),into=vnoise(k,(sx?x:y)*TT+(sx?y:x)*91,9,62+sx+3*sy)<.5;
          for(let q=0;q<n;q++){if(sx){const px=sx>0?(into?X+TT-1-q:X+TT+q):(into?X+q:X-1-q);set(px,Y+k,into?0:1)}
            else{const py=sy>0?(into?Y+TT-1-q:Y+TT+q):(into?Y+q:Y-1-q);set(X+k,py,into?0:1)}}}}
      for(const [sx,sy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const a=isF(x+sx,y),b=isF(x,y+sy),r=(4+Math.floor(h2(x+sx,y+sy,65)*3))*K;
        const cx=sx>0?X+TT:X,cy=sy>0?Y+TT:Y;
        if(!a&&!b)   // an outside corner: cut it round
          for(let j=0;j<r;j++)for(let i=0;i<r;i++){const px=sx>0?cx-1-i:cx+i,py=sy>0?cy-1-j:cy+j,di=r-i-.5,dj=r-j-.5;if(di*di+dj*dj>r*r+h2(px,py,66)*4*K)set(px,py,0)}
        else if(a&&b&&!isF(x+sx,y+sy))   // an inside corner: fill it round
          for(let j=0;j<r;j++)for(let i=0;i<r;i++){const px=sx>0?cx+i:cx-1-i,py=sy>0?cy+j:cy-1-j,di=r-i-.5,dj=r-j-.5;if(di*di+dj*dj>r*r+h2(px,py,66)*4*K)set(px,py,1)}}}
    const [tc,tg]=mk(W,H);tg.fillStyle=tg.createPattern(kymaIm(fd.tex),'repeat');tg.fillRect(0,0,W,H);const tx=tg.getImageData(0,0,W,H).data;
    const dst=c.getImageData(0,0,W,H),d=dst.data,edge=(px,py)=>{for(let k=1;k<=2;k++)for(const [ax,ay] of [[k,0],[-k,0],[0,k],[0,-k]]){const qx=px+ax,qy=py+ay;if(qx>=0&&qy>=0&&qx<W&&qy<H&&!mask[qy*W+qx])return k}return 0};
    for(let py=0;py<H;py++)for(let px=0;px<W;px++){const j=py*W+px;if(!mask[j])continue;const o=j*4,e=edge(px,py),k=e===1?.55:e===2?.3:0;
      d[o]=Math.round(tx[o]*(1-k)+40*k);d[o+1]=Math.round(tx[o+1]*(1-k)+24*k);d[o+2]=Math.round(tx[o+2]*(1-k)+10*k)}
    c.putImageData(dst,0,0)}
  /* 3) the thickets, back to front so the nearer ones overlap */
  {const se=kymaSeason();
    if(!KYMA_HOLD.has('bush_'+se))for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(grid[y][x]!=='"'||(fd0&&fd0.ch==='"'))continue;
    const im=kymaIm('bush_'+se+'_'+Math.floor(h2(x,y,31)*3)),w=im.width,h=im.height,cx=x*TT+16,by=y*TT+TT+1;
    c.save();c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(cx,by-3,15,4,0,0,6.283);c.fill();c.restore();c.drawImage(im,Math.round(cx-w/2),by-h)}}
  /* 4) the drained riverbed: each pool becomes a puddle on the sand (wide pools are two) */
  if(low){const seen=new Set();let n=0;
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(GT[y][x]!=='~'||seen.has(x+','+y))continue;let x1=x;while(x1+1<M.w&&GT[y][x1+1]==='~')x1++;let y1=y;while(y1+1<M.h&&GT[y1+1][x]==='~')y1++;
      for(let yy=y;yy<=y1;yy++)for(let xx=x;xx<=x1;xx++)seen.add(xx+','+yy);
      const w=x1-x+1,hh=y1-y+1,parts=w>6?2:1;
      for(let p=0;p<parts;p++){const a=x+Math.round(p*w/parts),b=x+Math.round((p+1)*w/parts),pw=(b-a)*TT,ph=hh*TT;
        c.drawImage(cv,a*TT,(y-hh)*TT,pw,ph,a*TT,y*TT,pw,ph);   // the sand just above, laid over the old water
        const im=kymaIm('puddle_'+(n++%3));c.drawImage(im,a*TT+4,y*TT+6,pw-8,ph-10)}}}}
/* Dec 21 (Brandon: the sown land "glitches into a previous state briefly when entering an area"): the 2x ground is built a few
   rows per frame, and until it is done the classic ground showed, with the old fields. On the field maps it is now finished
   before the first frame is drawn (the fade into the map covers the short wait). */
{const _hg=hdGround;hdGround=function(wf){if(KYMA_FIELD[CUR]&&hdLandOn()&&LAYERS&&LAYERS[wf]){let g=0;_hg.call(this,wf);while(HDG&&!HDG.c&&HDG.job&&g++<400)_hg.call(this,wf)}
  return _hg.apply(this,arguments)}}
{const _hg=hdGround;hdGround=function(wf){const cv=_hg.apply(this,arguments);if(!cv||cv._kyma||!kymaOn()||!kymaReady())return cv;cv._kyma=1;
  try{kymaGround(cv,wf)}catch(e){console.error('kymaGround',e)}return cv}}
/* the stairs down into a den, and the word stones, on the overworld only (caves and dens keep theirs) */
const KYMA_S={draw(c,X,Y,x,y){const im=kymaIm('stairs_'+(kymaSeason()==='a'||(M.bg==='forest')?1:0));if(!im)return c.drawImage(dynCanvas('S',0),X,Y);
  const w=18,h=Math.round(w*im.height/im.width);c.drawImage(im,X-1,Y+16-h+1,w,h)}};
const KYMA_N={draw(c,X,Y,x,y){const im=kymaIm('wstone_'+Math.floor(h2(x,y,41)*3)),kk=x+','+y,t=M.pz&&M.pz.tiles&&M.pz.tiles[kk],lit=!!(t&&typeof PZ!=='undefined'&&PZ.lit.has(kk));
  if(!im)return c.drawImage(dynCanvas('N',lit?1:0),X,Y);
  const w=12,h=Math.round(w*im.height/im.width);ell(c,X+8,Y+15,6,2,'rgba(0,0,0,.28)');c.drawImage(im,X+2,Y+16-h,w,h);
  if(lit){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X+8,Y+16-h/2,1,X+8,Y+16-h/2,11);g.addColorStop(0,'rgba(150,210,255,.75)');g.addColorStop(1,'rgba(150,210,255,0)');c.fillStyle=g;c.fillRect(X-4,Y-6,24,24);c.restore()}
  // the number stones of an order puzzle keep their word over them when you are near (as in render.js)
  if(t&&Math.abs(x-P.x)+Math.abs(y-P.y)<7)OV.push(()=>txt(t.lab,X+8,Y+16-h-2,'#e0f4ff',12,'center'))}};
for(const [ch,art] of [['S',KYMA_S],['N',KYMA_N]]){let own;
  Object.defineProperty(TILEX,ch,{configurable:true,enumerable:true,get(){return own!==undefined?own:(kymaOn()?art:undefined)},set(v){own=v}})}
/* ice on the overworld's frozen lake */
if(TILEX['i']){const t=TILEX['i'],_d=t.draw;t.draw=function(c,X,Y,x,y){const im=kymaOn()&&kymaIm('ice');if(!im)return _d&&_d.apply(this,arguments);
  c.drawImage(im,(x*32)%im.width,(y*32)%im.height,32,32,X,Y,16,16)}}
/* the whirl stone: whole while it waits (src/kuydec20b.js adds its glow, its lights and the gold arrow), split once the oath is over */
function kymaWhirl(c,X,Y,v){const im=kymaIm('whirl_'+v);if(!im)return false;const w=24,h=Math.round(w*im.height/im.width);c.drawImage(im,X+8-w/2,Y+16-h+1,w,h);return true}
TILEX['Ϙ']={draw(c,X,Y){if(!kymaWhirl(c,X,Y,1)){R(c,X+1,Y+6,6,9,'#4a4650');R(c,X+9,Y+6,6,9,'#4a4650')}},
  act(){say([N('La piedra del remolino, partida en dos. La mujer y los dos niños tallados siguen ahí, uno en cada mitad. El remolino ya no gira.','The whirl stone, split in two. The carved woman and the two children are still there, one half each. The whirl no longer turns.')])}};
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(id==='kv_leufu'&&S&&S.flags&&S.flags.ky_oath_done&&grid[10]&&(grid[10][21]==='.'||grid[10][21]===M.floor))grid[10][21]='Ϙ';return r}}
/* the thickets stand on the plain ground: for the ground's drawing a thicket tile is the map's open ground, so no square of the
   old green clumps (and no green fringe on the tiles around it) is left under the drawn bush */
function kymaBushMap(){return typeof M!=='undefined'&&M&&!M.kc&&!!M.wxk&&M.region!=='future'&&!(KYMA_FIELD[CUR]&&KYMA_FIELD[CUR].ch==='"')&&!KYMA_HOLD.has('bush_'+kymaSeason())&&HDK>1}
{const _g=gtype;gtype=function(ch){if(ch==='"'&&kymaBushMap())return '.';return _g.apply(this,arguments)}}
/* Dec 21 (Brandon: "The crop artwork still has old land artwork coming out from under it"): on the field maps the field tile
   is drawn as the map's open ground, so the old field patch and its green rim no longer show past the drawn field */
function kymaFieldCh(){const fd=typeof M!=='undefined'&&M&&KYMA_FIELD[CUR];return fd&&!KYMA_HOLD.has(fd.tex)&&HDK>1&&kymaOn()&&kymaReady()?fd.ch:null}
{const _g=gtype;gtype=function(ch){if(ch&&ch===kymaFieldCh())return '.';return _g.apply(this,arguments)}}
/* Dec 21 (Brandon: "doors outside that block off areas are still the old art"): the stone doors, grates, locked and riddle
   doors on the open land take Kewün's painted doors too (src/kuydec20.js does it in caves and dungeons): the mossy forest make */
for(const ch of 'KLEG'){const t=TILEX[ch];if(!t||!t.draw)continue;const _d=t.draw;t.draw=function(c,X,Y,x,y){
  if(!kdgSkin()&&M&&!M.interior){const g=KDGI['nagche_door'+ch];if(g&&kdgDraw(c,g,X,Y,'nagche'))return}
  return _d.apply(this,arguments)}}

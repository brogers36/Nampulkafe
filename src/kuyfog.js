/* ============================================================
   Dec 20: fog, smoke, haze and the cave's darkness in Gemini's drawings (docs/Kuyfi_Mapu_tromu_Gemini.docx; tools/kuyfi_fog.py -> KFG).
   - tromü (the weather): two banks of low fog sliding at different speeds, and wisps, over the thin wash the game already laid;
   - Fitruñ's smoke: rolling smoke in place of the flat brown and its ovals (src/kuycaves.js asks kfSmoke for it);
   - caves and rukas: a faint dusty haze turning slowly in the air, and the darkness around the hero is a ragged pool of firelight
     in place of a plain circle; smoke rises from Fitruñ's chimneys and open vents.
   Each stands in only once its picture has loaded.
   ============================================================ */
const KFGI={};
(function(){const ld=(k,u,i)=>{const im=new Image();im.onload=()=>{if(i==null)KFGI[k]=im;else(KFGI[k]=KFGI[k]||[])[i]=im};im.src=u};
  for(const k of ['fog','smoke','haze','dark'])ld(k,KFG[k]);KFG.wisps.forEach((u,i)=>ld('wisps',u,i));KFG.puffs.forEach((u,i)=>ld('puffs',u,i))})();
const KFT={};
/* a layer, coloured and doubled mirrored (so it repeats without a seam): 2w x 2h */
function kfTile(k,col){const key=k+col;if(KFT[key])return KFT[key];const im=KFGI[k];if(!im)return null;const w=im.naturalWidth,h=im.naturalHeight,[cv,c]=mk(w*2,h*2);c.imageSmoothingEnabled=true;
  for(const [fx,fy] of [[0,0],[1,0],[0,1],[1,1]]){c.save();c.translate(fx?w*2:0,fy?h*2:0);c.scale(fx?-1:1,fy?-1:1);c.drawImage(im,0,0);c.restore()}
  c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,w*2,h*2);return KFT[key]=cv}
/* fill w x h of c with the layer, shifted by (sx,sy), drawn at scale k */
function kfFill(c,t,sx,sy,k,W,H,y0){const tw=t.width*k,th=t.height*k;sx=((sx%tw)+tw)%tw;sy=((sy%th)+th)%th;const s=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;
  for(let y=-sy;y<H;y+=th)for(let x=-sx;x<W;x+=tw)c.drawImage(t,x,(y0||0)+y,tw,th);c.imageSmoothingEnabled=s}
{const _dw=drawWxMap;drawWxMap=function(c,w,ox,oy,W,H){const r=_dw.apply(this,arguments);
  if(w==='tromu'&&S&&S.flags&&S.flags.ky_open){try{const snow=M&&(M.wxk==='pukem'||M.bg==='mount'),t=kfTile('fog',snow?'#8e9aae':'#e4e8ee');if(t){   /* on snow white fog does not show: a blue-grey there */c.save();c.beginPath();c.rect(0,VY,W,H);c.clip();
    c.globalAlpha=snow?.5:.42;kfFill(c,t,ox*.6-frame*.22,oy*.6,.75,W,H,VY);c.globalAlpha=snow?.36:.3;kfFill(c,t,ox*.85-frame*.11+130,oy*.85+60,1.15,W,H,VY);
    const ws=KFGI.wisps||[];for(let i=0;i<3;i++){const im=ws[(i*2+1)%6];if(!im)continue;const ww=im.naturalWidth*.7,x=((frame*(.3+i*.12)+i*140-ox)%(W+ww*2)+W+ww*2)%(W+ww*2)-ww,y=VY+30+i*62-((oy*.9)%50);c.globalAlpha=.5;c.drawImage(im,x,y,ww,im.naturalHeight*.7)}
    c.restore()}}catch(e){}}
  return r}}
/* the smoke of Fitruñ's cave, onto the smoke canvas (before the clear circle is cut) */
function kfSmoke(s,cx,cy){const t=kfTile('smoke','#8c8278');if(!t)return false;s.globalAlpha=.6;kfFill(s,t,cx*.5+frame*.2,cy*.5-frame*.07,.8,LW,LH,0);s.globalAlpha=.35;kfFill(s,t,cx*.8-frame*.12+90,cy*.8+frame*.05+40,1.3,LW,LH,0);s.globalAlpha=1;return true}
/* haze in the still air of caves and rukas; smoke from chimneys and open vents */
{const _ks=kySparkles;kySparkles=function(c,cx,cy){const r=_ks.apply(this,arguments);
  try{if(M&&S&&S.flags&&S.flags.ky_open&&(M.dungeon||M.interior||/^cave/.test(M.bg||''))){const t=kfTile('haze','#d8b890');if(t){c.save();c.globalAlpha=.55;kfFill(c,t,cx*.4+frame*.05,cy*.4-frame*.03,1,LW,VH,VY);c.restore()}}
    const pf=KFGI.puffs;if(M&&M.kc&&M.kc.skin==='fitr'&&pf&&pf.length>=5){const x0=Math.max(0,Math.floor(cx/T)-1),y0=Math.max(0,Math.floor(cy/T)-1),x1=Math.min(M.w-1,x0+18),y1=Math.min(M.h-1,y0+16);
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const g=grid[y][x];if(!(g==='✱'||(g==='ν'&&S.flags[kcKey(x,y)])))continue;
        const ph=((frame+(x*37+y*91))%110)/110,im=pf[(x+y)%5];if(!im)continue;const k=.25+ph*.35,w=im.naturalWidth*k,h=im.naturalHeight*k;c.globalAlpha=.5*(1-ph);c.drawImage(im,x*T-cx+8-w/2+Math.sin(ph*5+x)*2,y*T-cy+VY-6-ph*22-h/2,w,h)}
      c.globalAlpha=1}}catch(e){}
  return r}}
/* the darkness around the hero: a ragged pool of firelight */
{const _dm=darkMask;let KFD=null;darkMask=function(){if(!(S&&S.flags&&S.flags.ky_open)||!KFGI.dark)return _dm.apply(this,arguments);
  if(KFD&&KFD.width===LW*2&&KFD.height===LH*2)return KFD;const [cv,c]=mk(LW*2,LH*2);c.imageSmoothingEnabled=true;c.fillStyle='rgba(0,0,0,.7)';c.fillRect(0,0,cv.width,cv.height);
  const im=KFGI.dark,k=2.05,w=im.naturalWidth*k,h=im.naturalHeight*k;c.globalCompositeOperation='destination-out';c.drawImage(im,LW-w/2,LH-h/2,w,h);c.drawImage(im,LW-w/2,LH-h/2,w,h);return KFD=cv}}

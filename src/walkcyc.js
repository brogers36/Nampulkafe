/* ======================================================================
   Overworld walk cycles (Nov 28): the 11 enemies that walk on legs now really walk.
   Frames come from WALKD (src/walkdata.js). Walking left uses the side frames, right mirrors them,
   down / up use the front / back frames; when the enemy is close to the hero (chasing) it runs.
   Only with the new graphics; classic graphics and every other enemy keep the old two-frame bob.
   ====================================================================== */
const WALKI={};
(function(){for(const t in WALKD)for(const sz in WALKD[t])for(const d in WALKD[t][sz])WALKD[t][sz][d].forEach((u,i)=>{const im=new Image();im.src=u;
  im.onload=()=>{(WALKI[t+sz+d]=WALKI[t+sz+d]||[])[i]=im}})})();
const WALKC={};
/* Kuyfi Mapu (Dec 18): from Kewün, with Kuyfi's recoloured kin (KY_ART: piretrewa, pirepiru, fillkun...) walking on their
   source's frames in their own colours, unless they have drawings of their own */
function owWalkSrc(t){if(typeof KWALK!=='undefined'&&KWALK[t])return{kw:t};if(WALKD[t])return{s:t};if(ET[t]&&ET[t].art&&WALKD[ET[t].art])return{s:ET[t].art,shade:1};   // the shades of the cave (fdungeon.js) walk on their wekufü's frames, washed in fog
  const a=typeof KY_ART!=='undefined'&&KY_ART[t];if(!a||!WALKD[a.src])return null;
  if((typeof GEMD!=='undefined'&&GEMD.en&&GEMD.en[t])||(typeof KYART!=='undefined'&&KYART.en&&KYART.en[t]))return null;return{s:a.src,a}}
function owWalks(t){return !!owWalkSrc(t)&&!ET[t].fly}
/* Kuyfi's own sheets (KWALK, src/kuywalkart.js, tools/kuyfi_walk.py) are stored at 2x: a 1x canvas carries the 2x picture
   (_hd2), so the 2x overworld draws it at full detail */
const KWI={};
function kwFrame(t,sz,d,i,flip){const S2=KWALK[t],sk=S2[sz]?sz:Object.keys(S2)[0],u=S2[sk]&&S2[sk][d]&&S2[sk][d][i];if(!u)return null;
  const key=t+sk+d+i;let im=KWI[key];if(!im){im=KWI[key]=new Image();im.src=u}if(!im.complete||!im.naturalWidth)return null;
  const W=im.naturalWidth,H=im.naturalHeight,w=Math.ceil(W/2),h=Math.ceil(H/2),[cv,c]=mk(w,h),[c2,x2]=mk(W,H);
  c.imageSmoothingEnabled=true;x2.imageSmoothingEnabled=false;if(flip){c.translate(w,0);c.scale(-1,1);x2.translate(W,0);x2.scale(-1,1)}
  c.drawImage(im,0,0,w,h);x2.drawImage(im,0,0);cv._hd2=()=>c2;return cv}
function owWalkCanvas(t,sz,d,i,flip){const key=t+sz+d+i+(flip?'f':'');if(WALKC[key])return WALKC[key];const w=owWalkSrc(t);if(!w)return null;
  if(w.kw){const cv=kwFrame(t,sz,d,i,flip);return cv?(WALKC[key]=cv):null}const L=WALKI[w.s+sz+d];const im=L&&L[i];if(!im)return null;
  const [cv,c]=mk(im.width,im.height);c.imageSmoothingEnabled=false;if(flip){c.translate(im.width,0);c.scale(-1,1)}
  if(w.a)c.filter='hue-rotate('+w.a.hue+'deg) saturate('+w.a.sat+') brightness('+w.a.br+')';c.drawImage(im,0,0);c.filter='none';
  if(w.shade){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='saturation';c.fillStyle='hsl(0,0%,50%)';c.globalAlpha=.55;c.fillRect(0,0,cv.width,cv.height);
    c.globalAlpha=1;c.globalCompositeOperation='source-atop';c.fillStyle='rgba(70,48,120,.38)';c.fillRect(0,0,cv.width,cv.height);
    c.globalCompositeOperation='destination-in';if(flip){c.translate(im.width,0);c.scale(-1,1)}c.drawImage(im,0,0);c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over'}
  return WALKC[key]=cv}
function owEnemy(e,t,sz){
  if(!owWalkSrc(t)||!(sz===16||sz===22||(typeof KWALK!=='undefined'&&KWALK[t]))||ET[t].fly||!(typeof GEM_ON!=='undefined'&&GEM_ON&&GEM_READY))return enemyCanvas(t,sz,Math.floor(frame/10)%2);
  const wd=e.wd||'left',moving=e.mvT!=null&&frame-e.mvT<26,near=Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<=4&&!(S.pw&&S.pw.pewen>0);
  let d,flip=false;if(wd==='left'||wd==='right'){d=moving&&near?'R':'L';flip=wd==='right'}else d=wd==='down'?'D':'U';
  const rate=near?4:6,i=moving?Math.floor((frame-e.mvT)/rate)%4:0;
  return owWalkCanvas(t,sz,d,i,flip)||enemyCanvas(t,sz,Math.floor(frame/10)%2)}
(function(){const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);
  for(const e of ents){if(e.kind!=='enemy')continue;if(e.lx!=null&&(e.x!==e.lx||e.y!==e.ly)){const dx=e.x-e.lx,dy=e.y-e.ly;
      e.wd=dx>0?'right':dx<0?'left':dy>0?'down':'up';e.mvT=frame}e.lx=e.x;e.ly=e.y}
  return r}})();

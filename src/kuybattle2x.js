/* ============================================================
   BATTLES AT 2x (Dec 14). Brandon: "let's do ... 5" (battles at twice the detail, like the overworld).
   - The battle frame is drawn at twice the resolution (setHD in src/render.js), with the 2x transform, so every coordinate
     stays in game pixels: everything that has no 2x art looks exactly as before; what has it shows it.
   - A canvas may carry _hd2(): a function that returns the same picture at twice the pixels. Drawn into the game frame
     at 2x, the frame draws that instead, in the same place and at the same size (any form of drawImage).
   - What has 2x art now: Kuyfi's own wekufü and bosses (tools/kuyfi_battle2x.py -> src/kuyart2x.js, cut again from
     Gemini's sheets at twice their battle height) and Kuyfi's painted backdrops (the very old time, the passage, the
     tower's five; tools/kuyfi_bgs.py). Game 1's creatures and backdrops have no larger source and stay as they are;
     so do the heroes until their battle sheets come.
   ============================================================ */
{const _di=lx.drawImage.bind(lx);
  lx.drawImage=function(im,...a){
    if(HDK===2&&im&&im._hd2){let h=null;try{h=im._hd2()}catch(e){}
      const hw=h&&(h.naturalWidth||h.width);
      if(hw){const iw=im.width,ih=im.height,hh=h.naturalHeight||h.height,kx=hw/iw,ky=hh/ih;
        if(a.length===2)return _di(h,a[0],a[1],iw,ih);
        if(a.length===4)return _di(h,a[0],a[1],a[2],a[3]);
        if(a.length===8)return _di(h,a[0]*kx,a[1]*ky,a[2]*kx,a[3]*ky,a[4],a[5],a[6],a[7])}}
    return _di(im,...a)}}

/* a battle canvas of Kuyfi's art (made by gemini.js from GEMI.en / GEMI.idl), rebuilt at twice the pixels from GEMI2 */
function en2x(t,size,fr,cv){if(typeof GEMI2==='undefined'||!GEMI2.en[t])return null;const im=GEMI.en[t];if(!im)return null;
  const W=cv.width*2,H=cv.height*2,key='E2'+t+'_'+size+'_'+fr;if(ECACHE[key])return ECACHE[key];
  let src;
  /* Dec 19 (Brandon: some Ellkachi Mapu wekufü still faced the wrong way): the twice-size battle art comes from GEMI2, which the mirroring
     in kuyfixes.js (KY_MIRROR) did not touch; those wekufü are drawn mirrored here too */
  const flip=typeof KY_MIRROR!=='undefined'&&KY_MIRROR.includes(t),put=(c,s,x,y)=>{if(!flip)return c.drawImage(s,x,y);c.save();c.translate(W,0);c.scale(-1,1);c.drawImage(s,W-x-s.naturalWidth,y);c.restore()};
  if(fr>=10){src=GEMI2.idl[t]&&GEMI2.idl[t][fr-10];if(!src||!src.naturalWidth)return null;const [o,c]=mk(W,H);c.imageSmoothingEnabled=false;
    put(c,src,Math.round((W-src.naturalWidth)/2),H-src.naturalHeight-6);return ECACHE[key]=o}
  src=GEMI2.en[t];if(!src||!src.naturalWidth)return null;const [o,c]=mk(W,H);c.imageSmoothingEnabled=false;
  put(c,src,Math.round((W-src.naturalWidth)/2),H-src.naturalHeight-(fr?2:0)-6);return ECACHE[key]=o}
{const _ec=enemyCanvas;enemyCanvas=function(t,size,fr){const cv=_ec.apply(this,arguments);
  if(cv&&!cv._hd2&&typeof GEMI2!=='undefined'&&GEMI2.en[t]){
    const bs=(ET[t]&&ET[t].bs)||44,plain=cv===ECACHE['GEMI'+t+'_'+fr]||(size>=bs*.7&&size!==30&&size!==72&&size!==22&&cv===ECACHE['GEM'+t+size+'_'+fr]);
    if(plain)cv._hd2=()=>en2x(t,size,fr,cv)}
  return cv}}

/* Kuyfi's painted backdrops at 2x */
{const _b=buildBG;buildBG=function(area){const cv=_b.apply(this,arguments);
  if(cv&&!cv._hd2&&typeof PBGI2!=='undefined'&&PBGI2[area]&&paintedBG(area)){
    cv._hd2=()=>{const im=PBGI2[area];if(!im.complete||!im.naturalWidth)return null;const key='BG2'+area+'_'+cv.width;if(BG2C[key])return BG2C[key];
      const [o,c]=mk(cv.width*2,cv.height*2);c.drawImage(im,Math.round((o.width-im.naturalWidth)/2),0);return BG2C[key]=o}}
  return cv}}
const BG2C={};

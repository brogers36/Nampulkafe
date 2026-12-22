/* ============================================================
   THE HEROES AND THE KUKU IN BATTLE (Gemini, Dec 15; tools/kuyfi_herob.py -> src/kuyherob_data.js)
   - The four heroes keep Game 1's battle frames at 1x; in the 2x battle frame (src/kuybattle2x.js) each frame draws
     Gemini's drawing of the same pose at twice the size, standing on the same feet and centred on the same body.
   - The kuku's battle sheet: her 1x frames are KXE.kukub (tools/kuyfi_extra.py, drawn by kyDrawPartner in
     src/kuyfinale.js); at 2x each of them draws the same pose at twice the size.
   ============================================================ */
const kyHbOk=(s,l)=>typeof KYHBI!=='undefined'&&KYHBI[s][l]&&KYHBI[s][l].length===4&&KYHBI[s][l].every(i=>i.complete&&i.naturalWidth);
const KYHBB=new Map(),KYHB2C={};
function kyHbBox(im){let b=KYHBB.get(im);if(b)return b;const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,[c,x]=mk(w,h);x.drawImage(im,0,0);
  const d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let X=0;X<w;X++)if(d[(y*w+X)*4+3]>40){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}
  b=x1<0?[0,0,w-1,h-1]:[x0,y0,x1,y1];KYHBB.set(im,b);return b}
/* the 2x frame for a 1x battle canvas made by gemCv(src, dir!=='left', 48, 74) */
/* in a gust on the tower (src/kuyclimbfight.js) the same pose from the wind sheet (w2): hair and cloth blown back */
const kyHbWind=l=>typeof kxfWindy==='function'&&kxfWindy()&&kyHbOk('w2',l);
function kyHb2(cv,look,k,dir,src){if(!kyHbOk('h2',look))return null;const wd=kyHbWind(look),key=look+'|'+k+'|'+dir+'|'+cv.width+'x'+cv.height+(wd?'|w':'');if(KYHB2C[key])return KYHB2C[key];
  const im=(wd?KYHBI.w2:KYHBI.h2)[look][k],sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,b=kyHbBox(src),W=cv.width,H=cv.height;
  const cx=Math.round((W-sw)/2)+(b[0]+b[2]+1)/2,by=H-sh+b[3]+1,[o,c]=mk(W*2,H*2);c.imageSmoothingEnabled=false;
  if(dir!=='left'){c.translate(W*2,0);c.scale(-1,1)}c.drawImage(im,Math.round(2*cx-im.naturalWidth/2),2*by-im.naturalHeight);return KYHB2C[key]=o}
{const _cb=ctCharSpriteBig;ctCharSpriteBig=function(look,dir,fr){
  const on=typeof GEM_ON!=='undefined'&&GEM_ON&&GEM_READY,k=(typeof B!=='undefined'&&B&&(B.red>0||B.hurtT>0))?3:fr>0?(fr>=2?1:2):0;
  const cv=_cb.apply(this,arguments);
  if(on&&cv&&!cv._hd2&&typeof KYHB!=='undefined'&&KYHB.h2[look]&&GEMI.pc[look]&&GEMI.pc[look].battle){const src=GEMI.pc[look].battle[k];if(src){cv._hd2=()=>kyHb2(cv,look,k,dir,src);cv._hb=[look,k,dir,src]}}
  // Dec 15: a hero with no 2x battle sheet yet (Lienkura) was scaled up smoothly by the 2x frame and came out blurred: her pixels doubled, crisp
  else if(on&&cv&&!cv._hd2&&typeof HDK!=='undefined'){cv._hd2=()=>{if(cv._crisp)return cv._crisp;const [o,c]=mk(cv.width*2,cv.height*2);c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,cv.width*2,cv.height*2);return cv._crisp=o}}
  return cv}}
{const tag=()=>{try{if(!KXEI.kukub||!kyHbOk('h2','kuku'))return false;KXEI.kukub.forEach((im,i)=>{if(im&&!im._hd2)im._hd2=()=>(kyHbWind('kuku')?KYHBI.w2:KYHBI.h2).kuku[i]});return true}catch(e){return false}};   // KXEI is declared later (src/kuymetro.js): only looked at once the page is running
  const t=setInterval(()=>{if(tag())clearInterval(t)},500);setTimeout(()=>clearInterval(t),60000)}

/* Dec 15: the battle frame at 1x is only as wide as the 1x drawing (48 px for Lienkura), and the 2x strike pose is wider
   (her punch, 112 px at 2x): cut at the frame's edge. The battle draws the hero through this: the same frame with room on
   both sides, its 2x drawn into the wider frame; _padL tells the battle how far to move it back. */
function kyHbPad(cv){if(!cv||!cv._hb)return cv;if(cv._pad)return cv._pad;const p=14,[P,c]=mk(cv.width+2*p,cv.height);c.drawImage(cv,p,0);P._padL=p;
  const [look,k,dir,src]=cv._hb;P._hd2=()=>kyHb2(P,look,k,dir,src);return cv._pad=P}

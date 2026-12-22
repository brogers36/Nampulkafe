/* ============================================================
   KUYFI MAPU · NAWEL'S OWN FIGURE (Dec 12)
   Nawel wore the generic kona of the lof on the map, and in battle the kona blown up twice over: chunky, a head taller
   than the hero, half hidden behind the life panels. Until his own Gemini sheets come (docs/gemini_prompts_nawel.txt):
     - he wears, like Liwen, the new-art figure of a hero the player did not choose (the boy: Llanka, or Kallfürüngi
       when the player is Llanka), re-dyed from blue to the ochre and brown of the wheat fields, so he has the
       heroes' polish and size on the map and in battle;
     - in battle he stands in the back row, behind Liwen (drawn first, a little higher and smaller), and shows the
       attack frame when he throws with Pengenge.
   When nawel_walk.png and nawel_battle.png are cut (tools/kuyfi_sprites.py), GEMI.pc.nawel is built from them and
   every stand-in steps aside by itself.
   ============================================================ */
const kyNwBase=()=>heroLook()==='llanka'?'kallfurungi':'llanka';
const kyNwOwn=()=>typeof GEMI!=='undefined'&&GEMI.pc&&GEMI.pc.nawel&&GEMI.pc.nawel.battle&&GEMI.pc.nawel.battle.length===4;
/* blue and violet cloth to wheat ochre and earth brown; skin, hair and reds stay */
function kyDyeNw(src){const [cv,c]=mk(src.width,src.height);c.drawImage(src,0,0);const im=c.getImageData(0,0,cv.width,cv.height),d=im.data;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<10)continue;const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,dd=mx-mn;if(dd<.08)continue;
    let h=mx===r?((g-b)/dd)%6:mx===g?(b-r)/dd+2:(r-g)/dd+4;h*=60;if(h<0)h+=360;if(h<185||h>285)continue;
    const sat=Math.min(1,dd/(1-Math.abs(2*l-1))),nh=34,ns=Math.min(.72,sat*.9+.1),nl=Math.min(.82,l*1.12+.04);
    const C=(1-Math.abs(2*nl-1))*ns,X=C*(1-Math.abs((nh/60)%2-1)),m=nl-C/2;d[i]=Math.round((C+m)*255);d[i+1]=Math.round((X+m)*255);d[i+2]=Math.round(m*255)}
  c.putImageData(im,0,0);return cv}
{const _cs=ctCharSprite;ctCharSprite=function(look,dir,fr){if(look!=='nawel'||kyNwOwn())return _cs.apply(this,arguments);
  const base=kyNwBase(),key='KYNW'+base+dir+fr+(arguments[3]?'s':'');if(CCACHE[key])return CCACHE[key];const a=[...arguments];a[0]=base;return CCACHE[key]=kyDyeNw(_cs.apply(this,a))}}
{const _cb=ctCharSpriteBig;ctCharSpriteBig=function(look,dir,fr){if(look!=='nawel'||kyNwOwn())return _cb.apply(this,arguments);
  const base=kyNwBase(),key='KYNWB'+base+dir+fr;if(CCACHE[key])return CCACHE[key];return CCACHE[key]=kyDyeNw(_cb.call(this,base,dir,fr))}}
for(const id of ['kw_kellu','kr_lof'])for(const e of (MAPS[id]&&MAPS[id].ents)||[])if(/nawel/.test(e.id||''))e.look='nawel';

/* in battle: the back row, drawn before Liwen */
function kyDrawNawel(c){try{const act=B.nwPose>0;if(act)B.nwPose--;
    const cv=ctCharSpriteBig('nawel','left',act?2:0),k=kyNwOwn()?.94:.88,w=Math.round(cv.width*k),h=Math.round(cv.height*k),x=LW-130+(typeof kyPX==='function'?kyPX():0)+(B.intro>0?Math.round(B.intro*1.4):0)+(act?-6:0),base=128;
    ell(c,x+w/2,base,w*.4,3,'rgba(0,0,14,.3)');c.save();c.imageSmoothingEnabled=false;if(B.actor==='nw'&&frame%40<20)c.globalAlpha=.85;c.drawImage(cv,0,0,cv.width,cv.height,x,Math.round(base-h),w,h);c.restore()}catch(e){}}
{const _w=kyNawelWord;kyNawelWord=function(){if(B)B.nwPose=36;return _w.apply(this,arguments)}}

/* his own sheets, once cut: 12 walking frames (down, up, left) and 4 battle frames (idle, throw, call, hurt) */
{const _gf=gemFlush;gemFlush=function(){const I=typeof GEMI!=='undefined'&&GEMI.idl;
  if(I&&I.nawel_walk&&I.nawel_walk.filter(Boolean).length===12&&I.nawel_battle&&I.nawel_battle.filter(Boolean).length===4&&GEMI.pc&&!GEMI.pc.nawel){
    const w=I.nawel_walk;GEMI.pc.nawel={down:w.slice(0,4),up:w.slice(4,8),left:w.slice(8,12),battle:I.nawel_battle.slice(0,4)}}
  return _gf.apply(this,arguments)}}

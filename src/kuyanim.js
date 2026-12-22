/* ============================================================
   Dec 19 (Brandon: "The pet and livestock sprite art needs to be upgraded"): the sheep, the ox, the horse and the dog are now
   Gemini's walking sheets (art/kuyfi/an_*.png, cut by tools/kuyfi_animals.py into KYAN): they walk in four directions, and standing
   still they look round, graze, or (the dog) sit and wag. Drawn at twice the detail on the map, like the people.
   ============================================================ */
const KYANI={},KYANC={};
(function(){for(const t in KYAN)for(const d of ['L','D','U','I'])KYAN[t][d].forEach((u,i)=>{if(!u)return;const im=new Image();im.onload=()=>{(KYANI[t+d]=KYANI[t+d]||[])[i]=im};im.src=u})})();
/* a map-size canvas (half the drawing) that carries the full drawing for the 2x frame */
function kyAnFrame(t,d,i,flip){const key=t+d+i+(flip?'f':'');if(KYANC[key])return KYANC[key];const L=KYANI[t+d],im=L&&L[i];if(!im)return null;
  const W=im.naturalWidth,H=im.naturalHeight,[big,b]=mk(W,H);b.imageSmoothingEnabled=false;if(flip){b.translate(W,0);b.scale(-1,1)}b.drawImage(im,0,0);
  const w=Math.max(1,Math.round(W/2)),h=Math.max(1,Math.round(H/2)),[cv,c]=mk(w,h);c.imageSmoothingEnabled=true;c.drawImage(big,0,0,w,h);cv._hd2=()=>big;cv.naturalWidth=w;cv.naturalHeight=h;return KYANC[key]=cv}
function kyAnOk(t){return !!(typeof KYAN!=='undefined'&&KYAN[t]&&KYANI[t+'L']&&KYANI[t+'L'][0]&&KYANI[t+'I']&&KYANI[t+'I'][0])}
{const _oa=owAnimal;owAnimal=function(e){const t=e.look;if(!kyAnOk(t))return _oa.apply(this,arguments);
  const moving=e.mvT!=null&&frame-e.mvT<24,wd=e.wd||e.dir||'left',i=Math.floor((frame-(e.mvT||0))/6)%4;let cv=null;
  if(moving)cv=wd==='down'?kyAnFrame(t,'D',i,false):wd==='up'?kyAnFrame(t,'U',i,false):kyAnFrame(t,'L',i,wd==='right');
  else{const f=[0,3,2,1][typeof animIdleFrame==='function'?animIdleFrame(e):0];cv=kyAnFrame(t,'I',f,e.dir==='right'||e.wd==='right')}
  return cv||kyAnFrame(t,'I',0,false)||_oa.apply(this,arguments)}}
/* animals that walk need to know which way they went (Kewün's hook covers animalStep; this covers the old two-frame kinds too) */
{const _dg=dogGem;dogGem=function(e){if(!kyAnOk('dog'))return _dg.apply(this,arguments);const d=e.dir||'left';let cv;
  if(e.mv){const i=Math.floor(frame/6)%4;cv=d==='down'?kyAnFrame('dog','D',i,false):d==='up'?kyAnFrame('dog','U',i,false):kyAnFrame('dog','L',i,d==='right')}
  else if(d==='down')cv=kyAnFrame('dog','D',0,false);else if(d==='up')cv=kyAnFrame('dog','U',0,false);
  else cv=kyAnFrame('dog','I',Math.floor(frame/18)%2?3:2,d==='right');   // sitting, wagging
  return cv?{im:cv,flip:false}:_dg.apply(this,arguments)}}

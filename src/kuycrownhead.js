/* ============================================================
   THE LAST BATTLE, SEEN FROM HER SHOULDER (Dec 16; Brandon: "the head giant and attached to the body, the players standing on
   the shoulder/trapezius, with smaller sprites to communicate size differences, and they have to fight the huge head").
   Gemini's three paintings (bg_tw_crown_head, _attack, _worn; tools/kuyfi_bgs.py): the head is part of the painting, the
   enemy's own sprite is not drawn, hits flash on the mask's face; the heroes and the kuku are drawn smaller (render.js,
   kuyfinale.js). The backdrop blazes while the head attacks, and is worn and cracked once the kuku can go to the centre ring.
   ============================================================ */
const kchOK=()=>typeof PBGI!=='undefined'&&PBGI.tw_crown_head&&PBGI.tw_crown_head.naturalWidth;
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);
  try{if(B&&B.en&&B.en.some(e=>e.t==='tw_crown')&&kchOK()){B.crownHead=1;B.area='tw_crown_head';B.chAtk=0}}catch(e){}return r}}
{const _ep=enemyPhase;enemyPhase=function(){if(B&&B.crownHead&&B.en.some(e=>e.t==='tw_crown'&&!e.dead&&e.hp>0))B.chAtk=70;return _ep.apply(this,arguments)}}
/* the head is the painting: its sprite is left out (a blank of the same size keeps its place for the bar, the name and the cursor) */
{const _ec=enemyCanvas,blank={};enemyCanvas=function(t,size,fr){const cv=_ec.apply(this,arguments);
  if(t==='tw_crown'&&typeof B!=='undefined'&&B&&B.crownHead){const k=cv.width+'x'+cv.height;if(!blank[k]){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;blank[k]=c}return blank[k]}return cv}}
{const _rb=renderBattle;renderBattle=function(){
  if(typeof B!=='undefined'&&B&&B.crownHead){const bo=B.en.find(e=>e.t==='tw_crown');
    const worn=bo&&(bo.dead||bo.hp<=bo.max*.35),atk=(B.chAtk>0||(bo&&bo.lunge>0))&&!worn;if(B.chAtk>0)B.chAtk--;
    const want=worn&&PBGI.tw_crown_head_worn&&PBGI.tw_crown_head_worn.naturalWidth?'tw_crown_head_worn':atk&&PBGI.tw_crown_head_attack&&PBGI.tw_crown_head_attack.naturalWidth?'tw_crown_head_attack':'tw_crown_head';
    if(B.area!==want)B.area=want}
  const r=_rb.apply(this,arguments);
  try{if(B&&B.crownHead){const bo=B.en.find(e=>e.t==='tw_crown');if(bo&&(bo.hit>0||bo.flashT>0)){const c=lx,x=LW*.287,y=VY+LH*.116,a=Math.min(1,(bo.hit||bo.flashT||0)/8);   // the blow lands on the face
      c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,2,x,y,LH*.2);g.addColorStop(0,'rgba(255,255,255,'+(.75*a)+')');g.addColorStop(.5,'rgba(220,170,255,'+(.35*a)+')');g.addColorStop(1,'rgba(220,170,255,0)');
      c.fillStyle=g;c.fillRect(x-LH*.2,y-LH*.2,LH*.4,LH*.4);c.restore()}}}catch(e){}
  return r}}

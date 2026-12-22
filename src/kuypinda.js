/* ============================================================
   Dec 21 (Brandon: "Futa pinda needs a defeat animation"). Fütra pinda had no painted defeat frames, so it simply vanished.
   Until a painted sheet exists (prompt: docs/Kuyfi_Mapu_derrota_pinda_Gemini.docx), its own battle sprite falls through
   Game 1's defeat engine (src/defeat.js): struck in the air, its wings stutter and flash; it tumbles out of the sky and hits
   the ground; it breaks into feathers that flutter down in a burst of green sparks, and a small white-gold light rises out
   of it and fades. A or B skips, as in every defeat.
   ============================================================ */
const DEFX={};
DEFEAT.fpinda={T:300,base:()=>enemyCanvas('fpinda',ET.fpinda.bs,(typeof GEM_ON!=='undefined'&&GEM_ON&&GEMI.idl&&GEMI.idl.fpinda)?10:0)};   // the same drawing the battle shows
function kpRot(Q,ang){const W=Q.W,H=Q.H,dd=Math.ceil(Math.hypot(W,H))+2,[k,g]=mk(dd,dd);g.imageSmoothingEnabled=false;g.translate(dd/2,dd/2);g.rotate(ang);g.drawImage(Q.mir,-W/2,-H/2);
  let px=null;try{px=g.getImageData(0,0,dd,dd).data}catch(e){}return {mir:k,W:dd,H:dd,px,used:new Uint8Array(dd*dd),MX:x=>dd-1-x}}
DEFX.fpinda=[
  function(A){const Q=A.Q;A.cx=A.x0+Q.W/2;A.cy=A.y0+Q.H/2;A.ang=0;A.vx=0;A.vy=0;A.frags=[];A.orb=null;
    let lo=0;if(Q.px)for(let y=Q.H-1;y>=0&&!lo;y--)for(let x=0;x<Q.W;x++)if(Q.px[(y*Q.W+x)*4+3]>10){lo=y;break}A.half=(lo||Q.H)-Q.H/2},
  function(A){const t=A.t,G='#8affb4',G2='#3fd07a';
    if(t===1){B.flash=6;dSparks(A,A.cx,A.cy,14,G,2.2);dCrack(.8)}
    if(t<40){A.ox=t%4<2?2:-2;if(t%3===0)dTick(2600-t*28,.05)}
    else if(!A.landed){A.ox=0;A.vy+=.2;A.vx=-.7;A.cx+=A.vx;A.cy+=A.vy;A.ang-=.11;
      if(t%3===0)A.fx.push({k:'s',x:A.cx+(Math.random()-.5)*10,y:A.cy+(Math.random()-.5)*10,vx:(Math.random()-.5)*.6,vy:-.4,g:.02,dr:.97,col:Math.random()<.5?G:G2,l:22,fl:14});
      if(t%9===0)dTick(900-t*3,.04);
      const bottom=A.cy+Math.max(A.half*.55,8);
      if(bottom>=A.gy||t>170){A.landed=t;A.cy-=Math.max(0,bottom-A.gy);B.shake=12;B.flash=5;dThud(1);dRumble(.4,.14);dDust(A,A.cx,A.gy,16,2.4);
        const ang=A.ang,Q2=kpRot(A.Q,ang);A.Q=Q2;A.x0=Math.round(A.cx-Q2.W/2);A.y0=Math.round(A.cy-Q2.H/2);A.ox=0;A.oy=0;
        A.frags=dFrac(Q2,()=>true,58);
        for(const F of A.frags){dBurst(A,F,Q2.W/2,Q2.H*.55,2.4,1.3);if(F.f.n<260){F.drag=.6;F.flut=.1+Math.random()*.06}}
        dSparks(A,A.cx,A.cy,34,G,2.8);dSparks(A,A.cx,A.cy,12,'#fff2b0',2);A.orb={x:A.cx,y:A.cy-4,t:0}}}
    if(A.landed){if(t===A.landed+2)dCrack(1);if(t===A.landed+22)sfx('heal');
      if(t<A.landed+70&&t%7===0)dSparks(A,A.cx+(Math.random()-.5)*30,A.gy-6,2,G,1.2);
      if(A.orb){A.orb.t++;A.orb.y-=.45;A.orb.x+=Math.sin(A.orb.t*.08)*.4}}},
  function(c,A){const t=A.t,al=dFade(A);
    if(!A.landed){const Q=A.Q;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al;c.translate(Math.round(A.cx+A.ox),Math.round(A.cy));c.rotate(A.ang);c.drawImage(Q.mir,-Q.W/2,-Q.H/2);
      if(t<40&&(t>>2)%2===0){c.globalCompositeOperation='lighter';c.globalAlpha=.55*al;c.drawImage(Q.mir,-Q.W/2,-Q.H/2)}c.restore()}
    else drawFrags(c,A,al);
    drawFX(c,A,al);
    if(A.orb){const o=A.orb,a=al*Math.max(0,Math.min(1,o.t/12))*Math.max(0,1-o.t/150);if(a>0){c.save();c.globalCompositeOperation='lighter';
      const g=c.createRadialGradient(o.x,o.y,1,o.x,o.y,14);g.addColorStop(0,'rgba(255,250,220,'+(.95*a).toFixed(2)+')');g.addColorStop(.35,'rgba(255,220,130,'+(.55*a).toFixed(2)+')');g.addColorStop(1,'rgba(255,200,90,0)');
      c.fillStyle=g;c.fillRect(o.x-15,o.y-15,30,30);c.globalAlpha=a;R(c,Math.round(o.x)-1,Math.round(o.y)-1,3,3,'#ffffff');c.restore()}}}];
/* start it once the boss is down for good (after the right answer to the boss question, as for every Kuyfi boss) */
{const _v=victory;victory=function(){
  if(B&&!B.defA&&!(B.o&&B.o.final)){const vb=B.en.find(e=>e.t==='fpinda'&&e.hp<=0);
    if(vb){const ask=S.flags&&S.flags.ky_open&&!B.kyQok&&!B.ngenA&&!(B.o&&(B.o.arena||B.o.kytut));
      if(!ask){vb.stag=0;defStart(vb);return}}}
  return _v.apply(this,arguments)}}

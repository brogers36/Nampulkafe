/* ============================================================
   ÑAMPÜLEKAFE · KALLFÜTREWA CROSSES TIME (Dec 22, Brandon: "we need... time travel animation for the dog")
   The hero's journey (src/kuytime.js) calls this at each moment, so the two of them travel together:
     pull     he digs his paws in and is dragged backwards; when the hero leaves the ground he turns and leaps in after them
     tunnel   first he tumbles, far from the hero; then his paws catch fire on the wall of the tunnel and he runs along it, right round
              the hero; at the end he goes ahead, small and bright, and shows the way out
     land     he comes down first, on his feet, skids in the snow, shakes himself and goes to nose the hero awake
   Drawn from his walk sheet (src/namart.js, twice the detail). docs/ has a prompt for a sheet of his own for the fall.
   ============================================================ */
function nmJump(){
  if(!(nmOn()&&S.flags.nm_dog&&NMDOGI.R.filter(Boolean).length>=4&&NMDOGI.U.filter(Boolean).length>=4))return null;
  const im=(d,j,fl)=>{const f=NMDOGI[d][((j|0)%4+4)%4]||NMDOGI[d][0];return (fl?f.f:f.n)._hd2()};
  /* his own sheet for the journey (Brandon's, Dec 22; src/namdef.js): tumble 0-3, run on the air 4-7, land 8-11; drawn facing left */
  const tu=(j,fl,alt)=>{const o=typeof NMTUM!=='undefined'&&NMTUM[j];return o&&o.n?(fl?o.f:o.n):alt()};
  const lerp=(a,b,k)=>a+(b-a)*k,cl=(k)=>Math.max(0,Math.min(1,k)),ease=k=>{k=cl(k);return k*k*(3-2*k)};
  const sp=[];   // blue sparks
  const spk=(x,y,n,v,up)=>{for(let i=0;i<n&&sp.length<170;i++)sp.push({x:x+(Math.random()-.5)*8,y:y+(Math.random()-.5)*5,vx:(Math.random()-.5)*v,vy:(Math.random()-.5)*v-(up||0),t:0,l:12+Math.random()*18,s:Math.random()<.3?2:1})};
  const sparks=c=>{c.save();c.globalCompositeOperation='lighter';for(let i=sp.length-1;i>=0;i--){const p=sp[i];p.t++;p.x+=p.vx;p.y+=p.vy;if(p.t>p.l){sp.splice(i,1);continue}const a=1-p.t/p.l;c.fillStyle=a>.6?'rgba(210,250,255,'+a+')':'rgba(70,160,255,'+a+')';c.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}c.restore()};
  const glow=(c,x,y,r,a)=>{c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'rgba(110,200,255,'+a+')');g.addColorStop(1,'rgba(60,120,255,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
  const put=(c,m,x,y,rot,s,a,sy)=>{if(!m||s<=.02)return;c.save();c.globalAlpha=a==null?1:a;c.translate(x,y);c.rotate(rot||0);c.scale(s,s*(sy||1));c.drawImage(m,-m.width/2,-m.height/2);c.restore()};
  const D={ring:null,cleaned:false,x0:0,y0:0,trail:[],shake:0};
  {const f=ents.includes(NMF);D.x0=Math.round((f?NMF.fx:P.fx-1)*T-CAM.x)+8;D.y0=Math.round((f?NMF.fy:P.fy)*T-CAM.y+VY)+6;
    /* in this game the way through is a ring, not the whirl tile */
    const R=CUR==='nm_rupu'?NM_RING.slice().sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.y)-Math.hypot(b[0]-P.x,b[1]-P.y))[0]:CUR==='n1_winkul'?[0,8]:null;
    D.side=P.x*T-CAM.x<60?1:P.x*T-CAM.x>LW-70?-1:(D.x0-(P.x*T-CAM.x+8))<0?-1:1;D.off=Math.abs(D.x0-(P.x*T-CAM.x+8))<34?D.side*(38-Math.abs(D.x0-(P.x*T-CAM.x+8))):0;   // he steps out to one side, so the hero does not hide him
    if(R)D.ring=[R[0]*T-CAM.x+8,R[1]*T-CAM.y+VY+6]}
  /* the place without the two of them, so nobody is drawn twice */
  D.clean=grab=>{const i=ents.indexOf(NMF),hh=KY_HIDEHERO;try{window.NM_HIDEDOG=1;if(i>=0)ents.splice(i,1);KY_HIDEHERO=true;OV=[];BUBR=[];if(mode==='map'&&M&&HDK===2){renderMap();if(typeof dayTint==='function')dayTint(lx);if(typeof kyEraTint==='function')kyEraTint(lx);present();D.cleaned=true}}catch(e){D.cleaned=false}KY_HIDEHERO=hh;return grab()};
  D.pull=(c,t,k,wx,wy,hx,hy,ox,oy)=>{const x1=D.x0+D.off*ease(k/.16),right=wx>x1,leap=.62;
    if(k<leap){const q=k/leap,dr=ease((q-.3)/.7)*Math.min(16,Math.hypot(wx-x1,wy-D.y0)*.3),a=Math.atan2(wy-D.y0,wx-x1),x=x1+Math.cos(a)*dr+ox,y=D.y0+Math.sin(a)*dr*.6+oy,br=Math.sin(t*.9)*(1+q*1.5);
      /* he faces away from the ring, legs braced, sliding toward it backwards */
      const m=im('L',q>.3?1+Math.floor(t/7)%2:0,!right);put(c,m,x+(q>.3?br*.4:0),y,(right?1:-1)*(-.05-.16*ease(q)),.5,1);D.lx=x;D.ly=y;
      if(q>.3){spk(x+(right?8:-8),y+10,1,1.4,.3);c.fillStyle='rgba(235,240,255,.8)';for(let i=0;i<3;i++)c.fillRect(Math.round(x+(right?-1:1)*(4+Math.random()*12)),Math.round(y+9+Math.random()*3),1,1)}}
    else{const q=(k-leap)/(1-leap),e=ease(q),x=lerp(D.lx||D.x0,wx,e),y=lerp(D.ly||D.y0,wy,e)-Math.sin(q*Math.PI)*22,a=Math.atan2(wy-y,wx-x);
      glow(c,x,y,24,.4);spk(x,y,3,1.6,0);
      const m=tu(q<.35?6:q<.75?4:5,right,()=>im('R',q<.35?0:q<.75?1:3,right));put(c,m,x,y,(right?1:-1)*lerp(-.35,.5,q),.52*(1-.75*q*q),1)}
    sparks(c)};
  /* front: 0 before the hero is drawn (behind), 1 after (in front) */
  D.tunnel=(c,t,k,cx,cy,rot,front)=>{const run=.32,lead=.74;
    if(front===0)D.now=null;
    let x,y,s,r,m,z;
    if(k<run){const q=k/run,a=t*.02+2.4,R=lerp(58,74,Math.sin(q*3));x=cx+Math.cos(a)*R*1.25;y=cy+Math.sin(a)*R*.62;s=.9+.12*Math.sin(t*.05);{const tq=NMTUM&&NMTUM[0].n;r=tq?Math.sin(t*.05)*.35:t*.075;m=tu(Math.floor(t/8)%4,false,()=>im('R',Math.floor(t/9)))}z=Math.sin(a)>0;D.a=a}
    else if(k<lead){const q=(k-run)/(lead-run),a=(D.a||2.4)+ (t-(D.t0||(D.t0=t)))*.034,R=74,dep=(Math.sin(a)+1)/2;x=cx+Math.cos(a)*R*1.35;y=cy+Math.sin(a)*R*.7;s=lerp(.62,1.12,dep);
      /* he runs on the wall itself: feet outward, head toward the eye of the tunnel */
      r=a-Math.PI/2;r+=.0;m=tu(4+Math.floor(t/5)%4,true,()=>im('R',Math.floor(t/5),true));z=Math.sin(a)>0;D.a2=a;r=Math.atan2(Math.cos(a)*.7,-Math.sin(a)*1.35)-0;
      if(q<.08)glow(c,x,y,60*(1-q/.08)+10,.7*(1-q/.08))}
    else{const q=ease((k-lead)/(1-lead)),a=(D.a2||0)+(1-q)*.6,R=74*(1-q);x=cx+Math.cos(a)*R*1.35;y=cy+Math.sin(a)*R*.7-26*q*(1-.4*q);s=lerp(.95,.34,q);r=Math.sin(t*.12)*.06;m=im('U',Math.floor(t/5));z=false}
    if((front===1)!==!!z)return;
    D.trail.push([x,y,s]);if(D.trail.length>22)D.trail.shift();
    c.save();c.globalCompositeOperation='lighter';D.trail.forEach((q,i)=>{const a=i/D.trail.length;c.fillStyle='rgba(70,170,255,'+(a*.3)+')';const w=q[2]*(3+a*13);c.beginPath();c.ellipse(q[0],q[1],w,w*.7,0,0,6.283);c.fill()});c.restore();
    glow(c,x,y,46*s,.42);if(k>=run){const fx=x+Math.cos(r+Math.PI/2)*18*s,fy=y+Math.sin(r+Math.PI/2)*18*s;spk(fx,fy,2,1.8,0)}else if(t%2)spk(x,y,1,1.6,0);
    put(c,m,x,y,r,s,1);sparks(c)};
  /* where he will be standing when the game goes on */
  D.arrive=()=>{sp.length=0;D.trail.length=0;window.NM_HIDEDOG=1;const i=ents.indexOf(NMF);if(i>=0)ents.splice(i,1);nmFolPlace();D.dx=(NMF.x-P.x)*T;D.dy=(NMF.y-P.y)*T;if(!D.dx&&!D.dy)D.dx=-T};
  D.land=(c,t,k,lx0,ly0,up)=>{const q=(k-.25)/.75,sd=lx0<70?1:-1,X=lx0+sd*32,Y=ly0+3,right=sd<0,from=sd;
    let x,y,r=0,m,s=.5;
    if(q<.16){const e=q/.16;x=X+from*lerp(74,30,e);y=Y-lerp(96,0,e*e);r=(right?1:-1)*lerp(-.5,.25,e);m=tu(8,right,()=>im('R',3,right));glow(c,x,y,26,.5);spk(x,y,3,1.4,0);c.fillStyle='rgba(0,0,0,'+(.3*e)+')';c.beginPath();c.ellipse(x,Y+9,3+9*e,1+2*e,0,0,6.283);c.fill()}
    else if(q<.34){const e=(q-.16)/.18,o=1-(1-e)*(1-e);x=X+from*lerp(30,2,o);y=Y;r=(right?1:-1)*-.16*(1-e);m=tu(9,right,()=>im('R',2,right));if(e<.8)for(let i=0;i<3;i++)D.puff(x-from*-8,Y+8)}
    else if(q<.6){const e=(q-.34)/.26;x=X+from*2+Math.sin(t*1.9)*2.2*Math.sin(e*Math.PI);y=Y;r=Math.sin(t*1.9)*.1*Math.sin(e*Math.PI);m=tu(10,right,()=>im('L',0,right));if(t%2)D.puff(x+(Math.random()-.5)*16,y-4)}
    else{x=X+from*2-from*Math.min(9,(q-.6)*60);y=Y+Math.abs(Math.sin(t*.12))*(up<.9?-1.2:0);m=up<.4?tu(11,right,()=>im('L',0,right)):im('L',up<.5?Math.floor(t/12)%2:0,right);r=(right?1:-1)*(up<.4?.08:0)}
    if(q>=.16){c.fillStyle='rgba(0,10,20,.3)';c.beginPath();c.ellipse(x,Y+9,11,2.6,0,0,6.283);c.fill();glow(c,x,y,20,.16)}
    put(c,m,x,y,r,s,1);
    for(let i=D.pf.length-1;i>=0;i--){const p=D.pf[i];p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=.09;if(p.t>p.l){D.pf.splice(i,1);continue}c.fillStyle='rgba(255,255,255,'+(1-p.t/p.l)+')';c.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}
    sparks(c)};
  D.pf=[];D.puff=(x,y)=>{if(D.pf.length<80)D.pf.push({x,y,vx:(Math.random()-.5)*2,vy:-Math.random()*1.5,t:0,l:12+Math.random()*14,s:Math.random()<.3?2:1})};
  D.end=()=>{window.NM_HIDEDOG=0};
  return D}

/* ============================================================
   KUYFI MAPU · THE PARTY PANEL (Dec 12, Brandon: "with the party system we have to resort to health bars")
   The hero's box of hearts and Liwen's strip were made for one fighter and then two; with Nawel there are three, and he
   had no life at all on screen. Now every Kuyfi battle shows one panel: a row for each member (name, a life bar, the
   numbers), the shared newen under them, and the statuses. The bars keep the heart system underneath: a member's
   bar is as long as their maximum life (which still grows with hearts and levels), so levelling up lengthens the bar.
   Nawel now has life of his own (70% of the hero's): some blows land on him; if he falls he sits out two rounds and
   gets up with half.
   The enemy line also keeps clear of the party: with three of you, the wekufü stand further left and closer together.
   ============================================================ */
/* Nawel's life */
{const _st=kyStart;kyStart=function(){_st.apply(this,arguments);if(B&&kyNw()){const mx=Math.max(8,Math.round(maxHP()*.7));B.nw={name:'Nawel',max:mx,hp:mx,hit:0,down:0}}}}
{const _rd=kyRedirect;kyRedirect=function(e,d,fx,fxe,hitsFx){const nw=B&&B.nw;
  if(nw&&kyNw()&&nw.hp>0&&!(B.coverPt>0)&&Math.random()<.28){const k=Math.max(1,Math.round(d*.8));nw.hp=Math.max(0,nw.hp-k);hitsFx.push(()=>{e.lunge=16;nw.hit=10;pop(LW-118,56,'-'+k,'#ff9070')});
    fx.push(e.label+' golpea a Nawel (−'+k+').'+(nw.hp<=0?' Nawel cae: se queda fuera dos turnos.':''));fxe.push(e.label+' strikes Nawel (−'+k+').'+(nw.hp<=0?' Nawel falls: he sits out two turns.':''));return{skip:true}}
  return _rd.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){const r=_post.apply(this,arguments);const nw=B&&B.nw;
  if(nw&&nw.hp<=0){nw.down++;if(nw.down>=2){nw.down=0;nw.hp=Math.round(nw.max/2);pop(LW-118,56,'Nawel!','#ffe890');sfx('heal')}}return r}}
{const _nm=kyNawelMenu;kyNawelMenu=function(){if(B&&B.nw&&B.nw.hp<=0){B.actor=null;return enemyPhase()}return _nm.apply(this,arguments)}}
{const _dn=kyDrawNawel;kyDrawNawel=function(c){const nw=B&&B.nw;if(nw&&nw.hit>0)nw.hit--;c.save();if(nw&&(nw.hp<=0||(nw.hit&&frame%6<3)))c.globalAlpha=nw.hp<=0?.35:.5;_dn.apply(this,arguments);c.restore()}}

/* the panel */
function kyPartyPanel(c){if(!B||!(S.flags&&S.flags.ky_open))return false;const en=S.gloss==='en';
  const rows=[{k:'hero',name:S.name,hp:Math.max(0,S.hp),max:maxHP()}];
  if(B.pt)rows.push({k:'pt',name:B.pt.name,hp:Math.max(0,B.pt.hp),max:B.pt.max,song:!!B.kuku});
  if(B.nw&&kyNw())rows.push({k:'nw',name:'Nawel',hp:Math.max(0,B.nw.hp),max:B.nw.max});
  if(B.dg)rows.push({k:'dg',name:'Kallfütrewa',hp:Math.max(0,B.dg.hp),max:B.dg.max});if(B.gu)rows.push({k:'gu',name:B.gu.n,hp:Math.max(0,B.gu.hp),max:B.gu.max});   // Ñampülekafe (src/namdog.js)
  let tags=[];if(B.pt&&typeof kyDrawPanel==='function'){B._wantTags=1;try{kyDrawPanel(c,0,0,0)}catch(e){}B._wantTags=0;tags=B._tags||[]}
  const BW=l=>Math.max(26,Math.min(64,Math.round(18+l*.3)));   // the bar is as long as the life it holds
  const pw=154,rh=11,ph=5+rows.length*rh+10+(tags.length?tags.length*8+2:0),px=LW-pw-4,py=4;
  R(c,px-1,py-1,pw+2,ph+2,'#000');ctWin(c,px,py,pw,ph);B.ptBox=null;
  const t=B.turnOf,act=k=>aliveE().some(e=>e.hp>0)&&(B.actor==='gu'?k==='gu':B.actor==='dg'?k==='dg':B.actor==='nw'?k==='nw':(t==='both'?(k==='hero'||k==='pt'):t===k));
  rows.forEach((r,i)=>{const y=py+4+i*rh,bw=BW(r.max),bx=px+56,k=r.max?Math.max(0,Math.min(1,r.hp/r.max)):0,low=k<=.25,on=act(r.k);
    if(on)R(c,px+2,y-1,pw-4,rh-1,'rgba(255,214,90,'+(.16+.10*Math.sin(frame*.18)).toFixed(2)+')');
    R(c,bx-1,y,bw+2,7,'#0c0a14');R(c,bx,y+1,bw,5,'#3a1a20');
    const fw=Math.round(bw*k),col=r.hp<=0?'#3a1a20':low?(frame%30<15?'#ff5040':'#c83828'):k<.5?'#e8a030':'#48c060';
    if(fw>0){R(c,bx,y+1,fw,5,col);R(c,bx,y+1,fw,1,'rgba(255,255,255,.45)')}
    for(let q=HPQ*5;q<r.max;q+=HPQ*5){const x=bx+Math.round(bw*q/r.max);R(c,x,y+4,1,2,'rgba(0,0,0,.45)')}   // a notch every five hearts' worth
    OV.push(()=>{txt((on?'▶':' ')+r.name,px+4,y+7,r.hp<=0?'#a08080':on?'#ffe890':'#ffffff',10);txt(r.hp+'/'+r.max,px+pw-4,y+7,low?'#ff9a8a':'#c8d0ff',9,'right');
      if(r.song)txt('♪',bx+bw+4,y+7,'#ffe890',10)})});
  /* the newen you share */
  {const y=py+4+rows.length*rh+1,sp=S.sp||0;OV.push(()=>txt('Newen',px+4,y+6,'#a8e8b0',9));
    for(let i=0;i<SPMAX;i++){const x=px+56+i*12;R(c,x-1,y,10,6,'#0c0a14');R(c,x,y+1,8,4,i<sp?'#40d060':'#1a3a24');if(i<sp)R(c,x,y+1,8,1,'#b0ffc0')}
    OV.push(()=>txt(sp+'/'+SPMAX,px+pw-4,y+6,'#a8e8b0',9,'right'))}
  if(tags.length){const y0=py+4+rows.length*rh+10;OV.push(()=>tags.forEach(([s,cl],i)=>txt(s,px+4,y0+6+i*8,cl,8)))}
  /* whose turn it is */
  if(t&&aliveE().some(e=>e.hp>0)){const pn=B.pt?B.pt.name:'Liwen',who=B.actor==='gu'?B.gu.n:B.actor==='dg'?'Kallfütrewa':B.actor==='nw'?'Nawel':t==='hero'?S.name:t==='pt'?pn:null;
    const lab=who?(en?'▶ '+who+"'s turn":'▶ Turno de '+who):t==='both'?(en?'▶ '+S.name+' and '+pn+', together':'▶ '+S.name+' y '+pn+', juntos'):(en?'The wekufü':'Turno de los wekufü');
    const col=!who&&t!=='both'?'#ff9a8a':'#ffe890',w=Math.min(px-20,lab.length*6+16),x=Math.max(6,Math.round((px-w)/2));
    R(c,x-1,5,w+2,15,'#000');ctWin(c,x,6,w,13);OV.push(()=>txt(lab,x+w/2,16,col,11,'center'))}
  return true}

/* the wekufü keep clear of the party */
function kyFit(cx,w,boss){if(!B||!(S.flags&&S.flags.ky_open)||!(B.pt||B.dg))return cx;
  const left=(B.dg&&!B.pt?LW-140:(B.nw&&kyNw())?LW-136:LW-94)+(typeof kyPX==='function'?kyPX():0);
  if(boss)return Math.max(Math.round(w/2)+2,Math.min(cx,left-6-Math.round(w/2)));
  const k=Math.min(1,(left-30)/(LW-78));return Math.max(B.dg?Math.round(w/2)+2:0,Math.round(8+(cx-8)*k))}

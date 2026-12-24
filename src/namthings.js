/* ============================================================
   ÑAMPULKAFE · DEC 24, parts 10 to 15, 17 and 18 (Brandon's 75 painted sheets): the things, grounds and backdrops of every chapter, the people of the
   seven visits, the cow, the pictures of the endings and the rings. The art: src/namthingsdata.js, made by tools/nam_things24.py
   ============================================================ */
/* ---------- the rings ---------- */
const NMRK={ulk:0,nut:1,kim:2,win:3,tuk:4,red:5};
/* one of the six, of its own stuff: x, y the middle, r half its height */
function nmRg(c,k,x,y,r,a,sway){const S6=typeof NMRG!=='undefined'&&NMRG.seis,i=NMRK[k],im=S6&&S6.im[i];if(im==null||!nmIok(im)||r<=0)return false;const s=2*r/(i===5?137:S6.z[1]),w=im.naturalWidth*s,h=im.naturalHeight*s;c.save();c.globalAlpha*=a==null?1:a;c.translate(x,y);if(sway)c.rotate(Math.sin(performance.now()/900+i)*.05);const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=s<.9;c.drawImage(im,-w/2,-h/2,w,h);c.imageSmoothingEnabled=sm;c.restore();return true}
/* what is seen through it */
function nmRv(c,k,x,y,r,a){const V=typeof NMRG!=='undefined'&&NMRG.vis,im=V&&V.im[k==='fog'?5:NMRK[k]];if(!im||!nmIok(im))return false;const h=2*r,w=h*.72;c.save();c.globalAlpha*=a==null?1:a;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;c.drawImage(im,x-w/2,y-h/2,w,h);c.imageSmoothingEnabled=sm;c.restore();return true}
/* on the road of the years: asleep, awake, half found, whole, stopped up; and the light inside when you stand in front of it */
function nmRingArt(c,X,Y,i,st){const Q=typeof NMRG!=='undefined'&&NMRG.cam;if(!Q||!Q.im.every(nmIok))return false;const y=Y-10,k=NM_OATHS[i].k,stop=/^fn_rupu/.test(CUR)&&typeof fnOpen==='function'&&fnOpen(),n=stop?7:!st.open&&!st.h1?4:st.h1&&st.h2?6:st.h1||st.h2?5:Math.floor(frame/9+i)%4,near=Math.abs(P.x-NM_RING[i][0])+Math.abs(P.y-NM_RING[i][1])<=1;
  const col=n===7?'120,90,160':n===4?'130,120,160':'255,214,120',p=.5+.5*Math.sin(frame/18+i);if(n!==7){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X,y,6,X,y,34);g.addColorStop(0,'rgba('+col+','+(n===4?.12:.26+.12*p)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(X-34,y-34,68,68);c.restore()}
  ell(c,X,Y+13,11,2.6,'rgba(0,0,0,.35)');if(n===7)nmRv(c,'fog',X,y,20,.95);else if(n!==4){nmRv(c,k,X,y,20,.92);const L=NMRG.paso;if(near&&L.im.every(nmIok)){c.save();c.globalAlpha=.78;c.drawImage(L.im[Math.floor(frame/8)%4],X-14,y-20,28,40);c.restore()}}
  const im=Q.im[n],w=im.naturalWidth/2,h=im.naturalHeight/2;c.drawImage(im,Math.round((X-w/2)*2)/2,Math.round((y-h/2)*2)/2,w,h);return true}
/* the ones he tied: breaking while he is still in that place, free when he has gone. In the last place they let go one after another as you come in */
function nmRgB(c,n,X,sy){const Q=typeof NMRG!=='undefined'&&NMRG.ult,im=Q&&Q.im[n];if(!im||!nmIok(im))return false;const w=im.naturalWidth/2,h=im.naturalHeight/2;c.drawImage(im,Math.round(X-w/2),Math.round(sy+18-h+Math.sin(performance.now()/650)*1.5),w,h);return true}
function nmRgBound(c,k,X,sy){return nmRgB(c,chN(k)==null?3:2,X,sy)}
{let t0=0,was='';const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){try{if(CUR!==was){was=CUR;t0=performance.now()}if(CUR==='ch_kom')ents.filter(e=>/^ch_f(ulk|nut|kim|win|tuk)0$/.test(e.id||'')).forEach((e,i)=>{const s=(performance.now()-t0)/1000-1.2-i*.7,n=s<0?0:s<.7?1:s<1.5?2:3,X=e.x*T-cx+T+8,Y=e.y*T-cy+VY-12;ell(c,X,Y+16,12,3,'rgba(0,0,0,.35)');if(n===3){nmRv(c,Object.keys(NMRK)[i],X,Y-8,21,.85)}nmRgB(c,n,X,Y)})}catch(e){}return _dm.apply(this,arguments)}}
/* a ring opens in the air when somebody comes to help: white, washed with the colour of whoever comes */
const NMRC={};function nmRgOpen(c,n,col,x,y,r){const Q=typeof NMRG!=='undefined'&&NMRG.abre,im=Q&&Q.im[n];if(!im||!nmIok(im))return false;const id=n+col;let q=NMRC[id];if(!q){const w=im.naturalWidth,h=im.naturalHeight,[o,g]=mk(w,h);g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.fillStyle='rgb('+col+')';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);q=NMRC[id]=o}const s=2*r/Q.z[1];c.drawImage(q,x-q.width*s/2,y-q.height*s/2,q.width*s,q.height*s);return true}

/* ---------- where the fights happen ---------- */
{const C={},key=()=>{if(!M||!M.region&&!M.world)return null;const R=M.region,D=M.dungeon;return D?(R==='nm1'?'hielo':R==='nm2'?'terminal':R==='nm4'?'escuela':R==='nm5'?'ropero':R==='nm6'?'cueva':R==='nm9'?(CUR==='vi_d1'?'calles':'cadenas'):R==='nm10'?(CUR==='co_den'?'rueda':'motor'):null):R==='nm3'||R==='nm2'||CUR==='nw_f'&&nwZone(P.x,P.y,'f')==='u'&&Math.abs(P.y-NWP.con[1])<=14?'ciudad':null};
 const put=(im,w,h)=>{const [o,c]=mk(w,h),k=Math.max(w/im.naturalWidth,h/im.naturalHeight),W=im.naturalWidth*k,H=im.naturalHeight*k;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,(w-W)/2,(h-H)*.6,W,H);const g=c.createLinearGradient(0,h*.4,0,h);g.addColorStop(0,'rgba(10,8,24,0)');g.addColorStop(1,'rgba(10,8,24,.22)');c.fillStyle=g;c.fillRect(0,0,w,h);return o};
 const _b=buildBG;buildBG=function(area){const cv0=_b.apply(this,arguments),k=nmOn()&&key(),im=k&&NM24B[k];if(!cv0||!im||!nmIok(im))return cv0;const q=k+cv0.width;if(!C[q]){const a=put(im,cv0.width,cv0.height),b=put(im,cv0.width*2,cv0.height*2);a._hd2=()=>b;C[q]=a}return C[q]};
 let was=null;const _s=startBattle;startBattle=function(){const w=key();if(w!==was){was=w;for(const k in BG)delete BG[k]}return _s.apply(this,arguments)}}

/* ---------- the pictures of the endings: over the whole screen while the last lines are said ---------- */
let NMPO=null;function nmPicOn(k){NMPO={k,t:performance.now(),q:0}}
{const _dh=drawHUD;drawHUD=function(c){const im=NMPO&&NM24B[NMPO.k];if(!im||!nmIok(im)||mode!=='map'){if(NMPO&&mode!=='map')NMPO=null;return _dh.apply(this,arguments)}
  const n=performance.now();if(!active&&!NMPO.q&&n-NMPO.t>900)NMPO.q=n;const o=NMPO.q?1-(n-NMPO.q)/600:1;if(o<=0){NMPO=null;return _dh.apply(this,arguments)}const t=Math.min(1,(n-NMPO.t)/900),k=Math.max(LW/im.naturalWidth,LH/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k,q=Math.max(0,Math.min(1,(n-NMPO.t-3800)/3200)),u=q*q*(3-2*q);
  if(NMPO.q)_dh.apply(this,arguments);c.save();c.globalAlpha=Math.max(0,Math.min(t,o));c.fillStyle='#0c0a14';c.fillRect(0,0,LW,LH);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,(LW-w)/2,-u*h*.28,w,h);c.restore();if(!NMPO.q)OV.length=0}}
/* one picture by itself, a few seconds, slowly nearer; a tap moves on */
function nmShot(k,done){const im=NM24B[k];if(!im||!nmIok(im)||typeof fzOv!=='function')return done();const X=fzOv(X=>{const {c,W,H,t}=X,a=Math.min(1,t/40),o=X.o?Math.max(0,1-(t-X.o)/34):1,u=Math.min(1,t/420),s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*(1+.1*u),w=im.naturalWidth*s,h=im.naturalHeight*s;c.clearRect(0,0,W,H);c.save();c.globalAlpha=a*o;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,(W-w)/2,(H-h)*.62,w,h);c.restore()},{done,tick:X=>{if(!X.o&&X.t>330)X.o=X.t;if(X.o&&X.t-X.o>34)X.end()}});X.a=()=>{if(X.t>50&&!X.o)X.o=X.t};return X}
/* something put in your hands */
let NMGV=null;function nmGive(k){NMGV={k,t:performance.now()}}
{const _dh=drawHUD;drawHUD=function(c){const r=_dh.apply(this,arguments);if(NMGV&&mode==='map'&&!NMPO){const q=KCAI.o[NMGV.k],s=(performance.now()-NMGV.t)/1000;if(!q||s>3)NMGV=null;else{const e=Math.min(1,s*4),a=s>2.5?(3-s)*2:1,X=P.fx*T-CAM.x+8,Y=P.fy*T-CAM.y+VY-30-6*e;c.save();c.globalAlpha=a*e;const g=c.createRadialGradient(X,Y,2,X,Y,26);g.addColorStop(0,'rgba(255,236,170,.75)');g.addColorStop(1,'rgba(255,220,130,0)');c.fillStyle=g;c.fillRect(X-26,Y-26,52,52);c.drawImage(q.im,Math.round(X-q.w/2),Math.round(Y-q.h/2),q.w,q.h);c.restore()}}return r}}

/* ---------- the seven visits: people who walk, look at you and have a face; and each people's own house, water and llama ---------- */
for(const [k,f] of [['kaw_m','walker'],['kaw_f','weaver'],['yag_kuku','kuku'],['yag_c','child'],['sel_f','weaver'],['sel_m','walker'],['teh_f','weaver'],['teh_m','walker'],['aym_f','weaver'],['aym_m','elder'],['que_f','weaver'],['que_m','walker'],['rap_nua','kuku'],['rap_m','walker']]){LOOKS['ka_'+k]=Object.assign({},LOOKS[f]);NMPFB['ka_'+k]=f}
for(const id of KAK){const m=MAPS['ka_'+id],K=KA[id],V={que:{casa:'casa2',llama:'llama2',water:'water3'},aym:{water:'water2'}}[id]||{};for(const n of K.hn)NMWHO[n]='ka_'+K.host;
  for(const e of m.ents){const o=typeof e.obj==='string'&&/^nm:ka_(\w+)$/.exec(e.obj);if(!o)continue;if(NMPEO['ka_'+o[1]]){delete e.obj;e.look='ka_'+o[1];e.dir='down';if(/_(f|kuku|nua)$/.test(o[1]))e.fem=1}else if(V[o[1]])e.obj='nm:ka_'+V[o[1]]}}

/* ---------- the cows walk ---------- */
{const _do=drawObj;drawObj=function(c,o,sx,sy,e){if(o!=='nm:pu_waka'||!e||typeof NMCOW==='undefined'||!NMCOW.every(r=>r.every(nmIok)))return _do.apply(this,arguments);const dx=e.x-(e.fx==null?e.x:e.fx),dy=e.y-(e.fy==null?e.y:e.fy);if(e.cd==null)e.cd=(e.cow||0)%2?'right':'left';if(Math.abs(dx)>.01)e.cd=dx>0?'right':'left';else if(Math.abs(dy)>.01)e.cd=dy>0?'down':'up';
  const row=NMCOW[e.cd==='down'?0:e.cd==='up'?1:2],im=row[e.walk?Math.floor(performance.now()/110)%4:0],w=im.naturalWidth/2,h=im.naturalHeight/2,X=Math.round(sx+8-w/2),Y=Math.round(sy+17-h);ell(c,sx+8,sy+15,w*.42,3,'rgba(0,0,0,.3)');if(e.cd==='right'){c.save();c.translate(X+w,Y);c.scale(-1,1);c.drawImage(im,0,0,w,h);c.restore()}else c.drawImage(im,X,Y,w,h)}}

/* ---------- the sign in front of the quiet house: his painted board, with the two words that have to be read ---------- */
(function f(n){const q=NMDG.o.tk_cartel,o=KCAI.o.tk_cartel;if(!q)return;const im=new Image();im.onload=()=>{const [a,c]=mk(im.naturalWidth,im.naturalHeight);c.drawImage(im,0,0);c.fillStyle='#b03828';c.font='bold 9px monospace';c.textAlign='center';c.fillText('SE',a.width/2,a.height*.30);c.fillText('VENDE',a.width/2,a.height*.49);const put=()=>{KCAI.o.tk_cartel={im:a,w:q[1],h:q[2]}};put();setTimeout(put,3500)};im.src=q[0]})();

/* ---------- evening in Candelaria: after the picture of the house with its door open it stays late, until you leave ---------- */
let CLDUSK=0;{const _n=nmShot;nmShot=function(k,done){if(k==='noche')CLDUSK=1;return _n.apply(this,arguments)}}
{const _lm=loadMap;loadMap=function(id){if(id!=='sp_cand')CLDUSK=0;return _lm.apply(this,arguments)}}
{const _et=kyEraTint;kyEraTint=function(c){const r=_et.apply(this,arguments);if(CLDUSK&&CUR==='sp_cand'&&mode==='map'){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#8088c8';c.fillRect(0,0,LW,LH);c.restore();const X=(CLX+7.5)*T-CAM.x,Y=(CLY+5)*T-CAM.y+VY;c.save();c.globalCompositeOperation='lighter';for(const [dx,dy,q] of [[-52,-4,24],[44,-4,20],[0,62,30]]){const g=c.createRadialGradient(X+dx,Y+dy,1,X+dx,Y+dy,q);g.addColorStop(0,'rgba(255,190,90,.34)');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(X+dx-q,Y+dy-q,q*2,q*2)}c.restore()}return r}}

/* ---------- the four of San Pedro (080 to 083) ---------- */
for(const [k,f] of [['sp_vecino','seller'],['sp_humedal','kuku'],['sp_pescadora','fisherw'],['sp_nino','child']]){LOOKS[k]=Object.assign({},LOOKS[f]);NMPFB[k]=f}
for(const m in MAPS)if(/^sp_/.test(m))for(const e of MAPS[m].ents||[]){const k={sp_vec:'sp_vecino',sp_p4:'sp_humedal',sp_w_cha:'sp_pescadora',sp_w_awk:'sp_nino'}[e.id];if(k){e.look=k;if(k==='sp_humedal')e.fem=1}}
{const at=k=>()=>M&&M.region==='nm3'?k:null;Object.assign(NMWHO,{'El vecino':at('sp_vecino'),'The neighbour':at('sp_vecino'),'Una pescadora':at('sp_pescadora'),'A fisherwoman':at('sp_pescadora'),'Un niño con una pelota':at('sp_nino'),'A boy with a ball':at('sp_nino')})}
{const _m=nmMood;nmMood=function(k){return /^sp_(vecino|humedal|pescadora|nino)$/.test(k)?(S.flags.sp_run?3:0):_m.apply(this,arguments)}}

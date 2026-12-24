/* ============================================================
   ÑAMPÜLEKAFE · WHAT MOVES AND WHAT IS BUILT (Dec 22, Brandon: "enemies need to look like they are walking on the map, or flying, but not
   gliding"; "The dungeon graphics should be of the quality of the first two games"; the painted houses in the cities)
     map     walkers step (n1wem, n2tim, n2pan, n3mal), the scarecrow hops on its pole, the ice hops in its snow, the paper bird and the
             ticket moth beat their wings, the fog fish swims, the frost mask sways in the air. Art: tools/nam_dgart.py (NMWALK)
     floors  the skins 'pire' and 'term' for the cave engine of Kuyfi Mapu, and the terminal's own things
     town    buildings of the present: Brandon's painted houses and shops (NMTOWN)
   When walking sheets arrive (docs/Nampulkafe_personajes_Gemini.docx) they replace NMWALK, with front and back views.
   ============================================================ */
/* ---------- walking and flying ---------- */
/* Dec 22, later: Brandon's walking sheets (src/nampeople.js): toward us, away and sideways, four frames each */
const NMWI={},NMWC={},NMFLAP={n1chi:1,n3mot:1,n2nie:1,n1nuk:1},NMRATE={n1chi:6,n3mot:4,n2nie:10,n1nuk:14,n1ul:7,n2esp:7,n2pan:4,n2tim:6,n3mal:6,n1wem:7};
for(const t in NMW3){NMWI[t]={};for(const d in NMW3[t])NMWI[t][d]=NMW3[t][d].map(u=>{const i=new Image();i.src=u;return i})}
const nmIok=im=>im&&im.complete&&im.naturalWidth>0;
function nmwCv(im,w2,h2,draw){const [c2,x2]=mk(w2,h2),[cv0,c]=mk(Math.ceil(w2/2),Math.ceil(h2/2));x2.imageSmoothingEnabled=false;draw(x2);c.imageSmoothingEnabled=true;c.drawImage(c2,0,0,w2/2,h2/2);cv0._hd2=()=>c2;return cv0}
function nmwFrame(t,d,i){const right=d==='right',k=right?'l':d[0],key=t+d+i;if(NMWC[key])return NMWC[key];const im=NMWI[t]&&NMWI[t][k]&&NMWI[t][k][i];if(!nmIok(im))return null;const w=im.naturalWidth,h=im.naturalHeight;
  return NMWC[key]=nmwCv(im,w,h,x=>{if(right){x.translate(w,0);x.scale(-1,1)}x.drawImage(im,0,0)})}
const nmwOn=t=>!!NMW3[t]&&typeof GEM_ON!=='undefined'&&GEM_ON;
{const _w=owWalks;owWalks=function(t){return nmwOn(t)||_w.apply(this,arguments)}}
{const _o=owEnemy;owEnemy=function(e,t,sz){if(!nmwOn(t)||!(sz===16||sz===22))return _o.apply(this,arguments);
  const mv=e.mvT!=null&&frame-e.mvT<26||e.mv,near=Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<=4;
  const r=Math.max(3,(NMRATE[t]||6)-(near?2:0)),i=NMFLAP[t]||mv?Math.floor((frame+(e.x*7+e.y*3&31))/r)%4:0;
  return nmwFrame(t,e.wd||e.dir||'down',i)||_o.apply(this,arguments)}}
/* the people of the stories, painted: they walk, and when you talk to them their face changes (0 speaking, 1 sad, 2 startled, 3 glad) */
const NMPI={},NMPFB={zoila:'kuku',pamela:'gatherer',anselmo:'seller',fucha:'elder',locutora:'teacher',nuke:'elder2',antuman:'fisher',payllalef:'kona',pewenray:'gatherer'};
for(const k in NMPEO){NMPI[k]={};for(const d in NMPEO[k])NMPI[k][d]=NMPEO[k][d].map(u=>{const i=new Image();i.src=u;return i})}
let nmMood=k=>{const F=S.flags||{},h=(o,n)=>nmHas(o,n);if(k==='zoila'||k==='pamela'||k==='anselmo')return h('win',1)?3:k==='zoila'?1:0;if(k==='fucha')return F.nc_wait?3:1;if(k==='locutora')return F.nc_radio?3:0;if(k==='pewenray')return h('ulk',1)?3:1;return h('nut',1)?3:k==='nuke'?1:0};
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr){const Q=NMPI[look];if(!Q)return _dc.apply(this,arguments);let d=dir||'down',flip=d==='right';const a=[...arguments];
  const px=P&&CAM?P.fx*T-CAM.x:-99,py=P?P.fy*T-CAM.y+(typeof VY!=='undefined'?VY:0):-99,talk=active&&mode==='map'&&Math.abs(px-x)+Math.abs(py-y)<22,moving=DCMV==null?!!fr:DCMV;
  let im;if(talk&&!moving){const m=nmMood(look);im=Q.em?Q.em[m!==0&&frame%150<90?m:frame%60<34?0:m]:Q.down[0]}else im=(Q[flip?'left':d]||Q.down)[moving?(fr|0)%4:0];
  if(!nmIok(im)){a[1]=NMPFB[look];return _dc.apply(this,a)}
  const w=im.naturalWidth/2,h=im.naturalHeight/2,X=Math.round((x+8-w/2)*2)/2,Y=y+16-h;ell(c,x+9,y+15,7,2.4,'rgba(0,10,20,.3)');const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=c!==lx||HDK<2;
  if(flip&&!talk){c.save();c.translate(X+w,Y);c.scale(-1,1);c.drawImage(im,0,0,w,h);c.restore()}else c.drawImage(im,X,Y,w,h);c.imageSmoothingEnabled=sm}}

/* ---------- the stone and the things of the dungeons ---------- */
(function(){const ld=(u,f)=>{const im=new Image();im.onload=()=>f(im);im.src=u};
  for(const k in NMDG.o)ld(NMDG.o[k][0],im=>{KCAI.o[k]={im,w:NMDG.o[k][1],h:NMDG.o[k][2]}});
  for(const sk in NMDG.t){KCAI.t[sk]=[];NMDG.t[sk].forEach((u,i)=>ld(u,im=>{KCAI.t[sk][i]=im;for(const id in KCG)if(MAPS[id]&&MAPS[id].kc&&MAPS[id].kc.skin===sk)delete KCG[id]}))}
  for(const k in NMDG.d)ld(NMDG.d[k][0],im=>{KDGI[k]={im,w:NMDG.d[k][1],h:NMDG.d[k][2]}});
  for(const s of ['c','o'])Object.defineProperty(KDGI,'chest_term_'+s,{get(){return KDGI['chest_main_'+s]}})})();
KCA_ROCK.pire=['pire0','pires','pire1','pire3'];KCA_ROCK.term=['term1','term0','term2','term3'];
KDG_CAVE.pire='lafken';KDG_CAVE.term='term';KC_SKIN.pire=KC_SKIN.ifun;
KC_SKIN.term={rock(c,X,Y){R(c,X+3,Y+4,10,11,'#2e8a86');R(c,X+3,Y+4,10,2,'#50b0a8')},det(c,X,Y,v){c.save();c.translate(X+8,Y+9);c.rotate(v);R(c,-3,-2,6,4,'#e8e2cc');R(c,-2,-1,3,1,'#c05048');c.restore();R(c,X+3+v%8,Y+4,2,1,'rgba(40,36,40,.5)')}};
/* the stops: each pair of the same colour; and the boarding gates */
{const _t=TILEX['τ'].draw,SC={};TILEX['τ'].draw=function(c,X,Y,x,y){if(!(M&&M.kc&&M.kc.skin==='term'))return _t.apply(this,arguments);const o=KCAI.o.stop,col=M.kc.wcol[x+','+y]||'#fff';if(!o)return _t.apply(this,arguments);
  const g=.5+.5*Math.sin(frame/16+x);c.save();c.globalAlpha=.25+.3*g;c.fillStyle=col;c.fillRect(X+1,Y+1,14,14);c.globalAlpha=1;c.strokeStyle=col;c.lineWidth=1.4;c.strokeRect(X+1.5,Y+1.5,13,13);c.restore();
  let q=SC[col];if(!q){const w=o.im.naturalWidth,h=o.im.naturalHeight,[t,tc]=mk(w,h);tc.drawImage(o.im,0,0);tc.globalCompositeOperation='multiply';tc.fillStyle=col;tc.fillRect(0,0,w,h);tc.globalCompositeOperation='destination-in';tc.drawImage(o.im,0,0);q=SC[col]=t}
  c.drawImage(q,X+18-o.w/2,Y+8-o.h,o.w,o.h)};
 const gate=(k)=>{const _d=TILEX[k].draw;TILEX[k].draw=function(c,X,Y,x,y){if(!(M&&M.kc&&M.kc.skin==='term'))return _d.apply(this,arguments);const a=M.kc.arch[x+','+y],on=frame%50<34;
  for(const q of [X-3,X+14]){R(c,q,Y-10,5,26,'#123c40');R(c,q+1,Y-10,2,25,'#2e9a92');R(c,q+1,Y-10,1,25,'#6ad0c4');R(c,q,Y+14,5,2,'#0c1c20')}
  R(c,X-4,Y-19,24,10,'#0c1420');R(c,X-3,Y-18,22,8,'#1c2840');R(c,X-4,Y-20,24,1,'#6ad0c4');for(let i=0;i<4;i++)R(c,X-1+i*5,Y-15,3,2,on||i%2?'#ffb040':'#5a3a18');R(c,X+2,Y-8,12,22,'rgba(10,16,30,.45)');R(c,X+2,Y+2,12,1,'#e04a40');
  if(a&&Math.abs(x-P.x)+Math.abs(y-P.y)<8)OV.push(()=>{txt(a.m,X+8,Y-31,'#ffe8a0',11,'center');txt(S.gloss==='en'?a.en:a.es,X+8,Y-22,'#e8e8f0',9,'center')})}};gate('θ');gate('ϑ')}
/* the caves keep the hero's own colours: the stone is blue already, so nothing is washed over it */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.kc&&/^n[1c]/.test(CUR)&&mode!=='battle')return;return _et.apply(this,arguments)}}

/* ---------- the painted town ---------- */
const NMTI={},NMTC={};(function(){for(const k in NMTOWN){const im=new Image();im.onload=()=>{NMTI[k]=im};im.src=NMTOWN[k]}})();
{const _b=buildingCanvas;buildingCanvas=function(bw,bh,seed,opt){const town=M&&(M.nmtown||M.world==='f'||(M.world==='k'&&bw===5));if(!town)return _b.apply(this,arguments);
  const L=['h0','h1','h2','h5','h3','h4','h1','s0','h0','h2','h3'],k=(M.world==='k'||(M.world==='f'&&bw===5)?'s3':typeof (opt&&opt.mural)==='string'?opt.mural:L[Math.abs(seed*7+3)%L.length])+'_'+(bw>=4?5:3);
  if(NMTC[k])return NMTC[k];const im=NMTI[k];if(!im)return _b.apply(this,arguments);
  const [cv0,c]=mk(Math.ceil(im.width/2),Math.ceil(im.height/2)+2);c.imageSmoothingEnabled=true;c.drawImage(im,0,0,im.width/2,im.height/2);const [h2c,hx]=mk(cv0.width*2,cv0.height*2);hx.drawImage(im,0,0);cv0._hd2=()=>h2c;return NMTC[k]=cv0}}

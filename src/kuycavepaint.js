/* ============================================================
   Dec 20: the caves in Gemini's drawings (docs/Kuyfi_Mapu_cuevas_Gemini.docx; cut by tools/kuyfi_caveart.py into KCA).
   - each cave's floor, wall face and wall top are its own painted stone (three seamless squares, laid mirrored so no seam shows),
     in place of the one floor and brown wall every cave shared in a different tint;
   - the five special floors (ice, ash, embers, flood water, the drained bed) and everything that stands in the caves (rocks and clutter,
     lever, raft, arch, flame, jar, chimneys and vents, cocoons and thread ends, crystals, echo and word stones, the slab door).
   Until a picture has loaded, the game's own drawing (src/kuycaves.js) stands in.
   ============================================================ */
const KCAI={o:{},t:{},s:{}};
(function(){const ld=(u,f)=>{const im=new Image();im.onload=()=>f(im);im.src=u};
  for(const k in KCA.o)ld(KCA.o[k][0],im=>{KCAI.o[k]={im,w:KCA.o[k][1],h:KCA.o[k][2]}});
  for(const k in KCA.s)ld(KCA.s[k],im=>{KCAI.s[k]=im});
  for(const sk in KCA.t)KCA.t[sk].forEach((u,i)=>ld(u,im=>{(KCAI.t[sk]=KCAI.t[sk]||[])[i]=im}))})();
const KCA_ROCK={ifun:['ifun0','ifun1','ifun2','ifun3'],truf:['truf0','truf1','truf2','truf3'],mang:['mang0','mang1'],koyl:['koyl0','koyl1','koyl2'],lupu:['lupu0','lupu1','lupu2'],fitr:['fitr0','fitr1'],llal:['llal0','llal1','llal2'],awki:['awki0','awki1']};
/* an object standing on its tile: feet at the bottom of the tile, centred */
function kcaPut(c,k,X,Y,dy){const o=KCAI.o[k];if(!o)return false;c.drawImage(o.im,X+8-o.w/2,Y+16-o.h+(dy||0),o.w,o.h);return true}
function kcaSp(c,k,X,Y,x,y){const im=KCAI.s[k];if(!im)return false;const fx=x&1,fy=y&1;   // mirrored on alternate tiles: the edges always meet
  if(!fx&&!fy){c.drawImage(im,X,Y,16,16);return true}c.save();c.translate(X+(fx?16:0),Y+(fy?16:0));c.scale(fx?-1:1,fy?-1:1);c.drawImage(im,0,0,16,16);c.restore();return true}
/* ---------- the ground: floor, wall face, wall top ---------- */
const KCG={};
function kcaSuper(im){const [cv,c]=mk(192,192);for(const [fx,fy] of [[0,0],[1,0],[0,1],[1,1]]){c.save();c.translate(fx?192:0,fy?192:0);c.scale(fx?-1:1,fy?-1:1);c.drawImage(im,0,0,96,96);c.restore()}return cv}
function kcaGround(){const k=M.kc,T3=KCAI.t[k.skin];if(!T3||!T3[0]||!T3[1]||!T3[2]||!KCAI.s.water)return null;if(KCG[CUR])return KCG[CUR];
  const fl=kcaSuper(T3[0]),fc=kcaSuper(T3[1]),tp=kcaSuper(T3[2]),[cv,c]=mk(M.w*32,M.h*32);c.imageSmoothingEnabled=false;
  const W=(x,y)=>y<0||x<0||y>=M.h||x>=M.w||M.rows[y][x]==='%';
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const X=x*32,Y=y*32,u=X%192,v=Y%192;
    if(!W(x,y)){if(M.rows[y][x]==='~'){const im=KCAI.s.water;c.save();c.translate(X+(x&1?32:0),Y+(y&1?32:0));c.scale(x&1?-1:1,y&1?-1:1);c.drawImage(im,0,0,32,32);c.restore()}else c.drawImage(fl,u,v,32,32,X,Y,32,32);
      if(W(x,y-1)){const g=c.createLinearGradient(0,Y,0,Y+10);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X,Y,32,10)}   // the wall's shadow on the floor
      continue}
    c.drawImage(tp,u,v,32,32,X,Y,32,32);c.fillStyle='rgba(0,0,0,.6)';c.fillRect(X,Y,32,32);   // the top of the rock sits back, a little darker
    if(!W(x,y+1)){c.drawImage(fc,u,6,32,22,X,Y+10,32,22);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(X,Y+9,32,2);c.fillRect(X,Y+30,32,2)}
    c.fillStyle='rgba(0,0,0,.6)';if(!W(x-1,y))c.fillRect(X,Y,2,W(x,y+1)?32:10);if(!W(x+1,y))c.fillRect(X+30,Y,2,W(x,y+1)?32:10);if(!W(x,y-1))c.fillRect(X,Y,32,2)}
  return KCG[CUR]=cv}
{const _hg=hdGround;hdGround=function(wf){if(M&&M.kc){try{const g=kcaGround();if(g)return g}catch(e){}}return _hg.apply(this,arguments)}}
/* ---------- the things ---------- */
{const wrap=(ch,f)=>{const t=TILEX[ch]=TILEX[ch]||{},_d=t.draw;t.draw=function(c,X,Y,x,y){if(M&&M.kc){let ok=false;try{ok=f(c,X,Y,x,y)}catch(e){}if(ok)return}if(_d)return _d.apply(this,arguments)}};
  const sh=(c,X,Y,r)=>ell(c,X+8,Y+15,r||7,2,'rgba(0,0,0,.3)');
  wrap('✱',(c,X,Y,x,y)=>{const L=KCA_ROCK[M.kc.skin];if(!L)return false;const k=L[(x*7+y*13)%L.length];if(!KCAI.o[k])return false;
    if(!/^(bar|arc|maq)$/.test(M.kc.skin)&&(M.rows[y][x-1]==='i'||M.rows[y][x+1]==='i'||M.rows[y-1][x]==='i'||M.rows[y+1][x]==='i'))kcaSp(c,'ice',X,Y,x,y);sh(c,X,Y);return kcaPut(c,k,X,Y)});
  wrap('α',(c,X,Y,x,y)=>{if(!kcaSp(c,'ash',X,Y,x,y))return false;if((frame>>5)%4===(x+y)%4)R(c,X+3+(x*5)%9,Y+4+(y*3)%8,1,1,'#ff9a50');return true});
  wrap('β',(c,X,Y,x,y)=>{if(!kcaSp(c,'ember',X,Y,x,y))return false;const g=.5+.5*Math.sin(frame/12+x+y*2);ell(c,X+8,Y+8,9,7,'rgba(255,120,40,'+(.08+.12*g)+')');return true});
  wrap('ω',(c,X,Y,x,y)=>{if(!kcaSp(c,'water',X,Y,x,y))return false;const t=Math.floor(frame/14);R(c,X+(x*5+y*3+t)%13,Y+4+(x+t)%9,3,1,'rgba(190,235,240,.35)');return true});
  wrap('δ',(c,X,Y,x,y)=>kcaSp(c,'mud',X,Y,x,y));
  wrap('λ',(c,X,Y,x,y)=>{if(!kcaSp(c,'water',X,Y,x,y)||!KCAI.o.raft)return false;c.drawImage(KCAI.o.raft.im,X,Y+Math.round(Math.sin(frame/30+x+y)),16,16);return true});
  wrap('γ',(c,X,Y,x,y)=>{if(!kcaSp(c,'mud',X,Y,x,y)||!KCAI.o.raft)return false;R(c,X,Y,16,16,'rgba(0,0,0,.45)');c.globalAlpha=.55;c.drawImage(KCAI.o.raft.im,X+1,Y+3,14,12);c.globalAlpha=1;return true});
  wrap('i',(c,X,Y,x,y)=>kcaSp(c,'ice',X,Y,x,y));
  wrap('π',(c,X,Y)=>{sh(c,X,Y,6);return kcaPut(c,S&&S.flags['kc:'+CUR+':w']?'leverR':'leverL',X,Y)});
  wrap('φ',(c,X,Y,x)=>{if(!kcaPut(c,'flame'+(Math.floor(frame/7+x)%4),X,Y))return false;ell(c,X+8,Y+8,11,10,'rgba(255,140,40,.10)');return true});
  wrap('ψ',(c,X,Y)=>{sh(c,X,Y,5);return kcaPut(c,'jar',X,Y)});
  wrap('ν',(c,X,Y,x,y)=>kcaPut(c,S&&S.flags[kcKey(x,y)]?'ventO':'ventC',X,Y,-3));
  wrap('ε',(c,X,Y,x)=>{sh(c,X,Y,6);if(!kcaPut(c,'echo',X,Y))return false;const t=(frame/30+x)%1;c.strokeStyle='rgba(200,190,255,'+(.5*(1-t))+')';c.lineWidth=.7;c.beginPath();c.arc(X+8,Y+2,6+t*9,-2.4,-.7);c.stroke();return true});
  wrap('η',(c,X,Y,x,y)=>{const q=kcEchoOf(x,y);if(!q||!KCAI.o.wordD||!KCAI.o.wordL)return false;const [i,e,j]=q,lit=!!(S.flags['kc:'+CUR+':e'+i]||(KCS.echo[i]&&KCS.echo[i].lit[j]));sh(c,X,Y,6);kcaPut(c,lit?'wordL':'wordD',X,Y);
    if(Math.abs(x-P.x)+Math.abs(y-P.y)<8)OV.push(()=>txt(kcGl(e.words[j]),X+8,Y-2,lit?'#fff4b0':'#e0e0ff',10,'center'));return true});
  wrap('Δ',(c,X,Y)=>kcaPut(c,'door',X,Y));
  const arch=(c,X,Y,x,y)=>{if(!KCAI.o.arch)return false;const a=M.kc.arch[x+','+y];R(c,X+2,Y-6,12,22,'rgba(6,4,8,.6)');kcaPut(c,'arch',X,Y);
    if(a&&Math.abs(x-P.x)+Math.abs(y-P.y)<8)OV.push(()=>{txt(a.m,X+8,Y-23,'#ffe8a0',11,'center');txt(S.gloss==='en'?a.en:a.es,X+8,Y-14,'#e8e8f0',9,'center')});return true};
  wrap('θ',arch);wrap('ϑ',arch);
  const THR={};
  wrap('τ',(c,X,Y,x,y)=>{const o=KCAI.o.thread;if(!o)return false;const col=M.kc.wcol[x+','+y]||'#ffffff';let cv=THR[col];
    if(!cv){const [t,tc]=mk(o.im.naturalWidth,o.im.naturalHeight);tc.drawImage(o.im,0,0);tc.globalCompositeOperation='multiply';tc.fillStyle=col;tc.fillRect(0,0,t.width,t.height);tc.globalCompositeOperation='destination-in';tc.drawImage(o.im,0,0);cv=THR[col]=t}
    c.globalAlpha=.75+.25*Math.sin(frame/16+x);c.drawImage(cv,X+8-o.w/2,Y+14-o.h,o.w,o.h);c.globalAlpha=1;return true})}

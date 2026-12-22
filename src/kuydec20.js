/* ============================================================
   Dec 20 (Brandon's playtest):
   1. The lofs are safe: no wekufü walk in a lof (they learn, heal and talk there). Weather wekufü do not come either (wxSpawn only
      calls more where some already walk).
   2. Wente lof: it rains (most of the time), and harder than elsewhere.
   3. The third fog stone (Kurü mawida) stood under the pines' crowns, where it could not be seen: moved into the open, at 20,3.
   4. Kewün's painted doors (konew, locked, stone, grate) and chests (src/kuydgart.js): in each cave the make closest to it,
      outside the plain chest; an opened chest stays where it was, open, instead of vanishing.
   5. Pewün: the koypu's lodge opens only after Mangiñ falls (its mouth is under the flood until then).
   ============================================================ */
/* ---------- 1. safe lofs ---------- */
const KY_SAFE=new Set(['k_lof','k_wlof','kv_kellu','kw_kellu','kr_lof','kp_lof','kz_lof','kf_traf']);
for(const id of KY_SAFE)if(MAPS[id]&&MAPS[id].ents)MAPS[id].ents=MAPS[id].ents.filter(e=>e.kind!=='enemy'||e.boss);
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(KY_SAFE.has(CUR)&&typeof ents!=='undefined')ents=ents.filter(e=>e.kind!=='enemy'||e.boss);return r}}

/* ---------- 2. rain over Wente lof ---------- */
WXT.wlof=[['mawun',7],['tromu',2],['pire',1]];
if(MAPS.k_wlof)MAPS.k_wlof.wxk='wlof';
{const _dw=drawWxMap;drawWxMap=function(c,w,ox,oy,W,H){const r=_dw.apply(this,arguments);
  if(w==='mawun'&&CUR==='k_wlof'){try{const wr=(v,m)=>((v%m)+m)%m;c.fillStyle='rgba(84,104,138,.6)';
    for(let k=0;k<90;k++){const q=((k*9301+49297)%233280)/233280,x=wr(q*W*11-frame*1.5-ox,W),y=VY+wr(frame*5+k*29-oy,H);c.fillRect(Math.round(x),Math.round(y),1,5)}
    for(let k=0;k<8;k++){const t=(frame+k*23)%40;if(t<10){const x=wr(k*61+Math.floor(frame/40)*37,W),y=VY+wr(k*47+Math.floor(frame/40)*53,H);c.strokeStyle='rgba(84,104,138,'+(.6-t*.06)+')';c.lineWidth=.6;c.beginPath();c.ellipse(x,y,1+t*.4,.5+t*.2,0,0,6.283);c.stroke()}}
    c.fillStyle='rgba(28,36,54,.08)';c.fillRect(0,VY,W,H)}catch(e){}}
  return r}}

/* ---------- 3. the third fog stone, into the open ---------- */
if(MAPS.k_kmawida&&MAPS.k_kmawida.signs&&MAPS.k_kmawida.signs['12,3']&&MAPS.k_kmawida.rows[3][20]==='.'){
  const s=MAPS.k_kmawida.signs;s['20,3']=s['12,3'];delete s['12,3'];KYL_PUT('k_kmawida',12,3,'.');KYL_PUT('k_kmawida',20,3,'I')}

/* ---------- 4. Kewün's painted doors and chests ---------- */
const KDGI={};
(function(){for(const k in KDGA){const im=new Image();im.onload=()=>{KDGI[k]={im,w:KDGA[k][1],h:KDGA[k][2]}};im.src=KDGA[k][0]}})();
const KDG_CAVE={ifun:'lafken',truf:'pewen',mang:'wil',koyl:'puel',lupu:'pewen',fitr:'ngoy',llal:'nagche',awki:'ngoy'},
      KDG_REG={pukem:'lafken',pewun:'wil',trafkintu:'puel',walung:'pewen',rimu:'nagche'};
function kdgSkin(){if(!M)return null;if(M.kc&&M.kc.skin)return KDG_CAVE[M.kc.skin]||'ngoy';if(M.dungeon)return KDG_REG[M.region]||'ngoy';return null}
function kdgDraw(c,g,X,Y,sk){if(!g)return false;const br=sk==='pewen'&&/^chest/.test(g.key||'');if(br){c.save();c.filter='brightness(1.9) saturate(1.2)'}
  c.drawImage(g.im,Math.round(X+8-g.w/2),Math.round(Y+16-g.h),g.w,g.h);if(br)c.restore();return true}
function kdgOld(c,ch,X,Y){if('CIK'.includes(ch))ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.28)');c.drawImage(dynCanvas(ch,0),X,Y)}
for(const ch of 'KLEG'){const t=TILEX[ch]=TILEX[ch]||{},_d=t.draw;t.draw=function(c,X,Y,x,y){const sk=kdgSkin(),g=sk&&KDGI[sk+'_door'+ch];
  if(g&&kdgDraw(c,g,X,Y,sk))return;if(_d)return _d.apply(this,arguments);kdgOld(c,ch,X,Y)}}
function kdgChestKey(){return kdgSkin()||'main'}
{const t=TILEX.C=TILEX.C||{},_d=t.draw;t.draw=function(c,X,Y,x,y){const k=kdgChestKey(),g=KDGI['chest_'+k+'_c'];
  if(g){ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.28)');c.save();if(k==='pewen')c.filter='brightness(1.9) saturate(1.2)';c.drawImage(g.im,Math.round(X+8-g.w/2),Math.round(Y+16-g.h),g.w,g.h);c.restore();return}
  if(_d)return _d.apply(this,arguments);kdgOld(c,'C',X,Y)}}
/* an opened chest: the tile 'ç', solid, drawn open */
const KDG_OPEN='ç';
TILEX[KDG_OPEN]={draw(c,X,Y){const k=kdgChestKey(),g=KDGI['chest_'+k+'_o'];if(!g)return;ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.28)');c.save();if(k==='pewen')c.filter='brightness(1.9) saturate(1.2)';
    c.drawImage(g.im,Math.round(X+8-g.w/2),Math.round(Y+16-g.h),g.w,g.h);c.restore()},
  act(){say([N('El cofre está abierto y vacío.','The chest is open and empty.')])}};
/* a chest that, once opened, was the way on to more ground (Winkul, Kuyum) stays walkable as before */
const KDG_PASS={};
function kdgPassage(id){if(KDG_PASS[id])return KDG_PASS[id];const m=MAPS[id],out=new Set(),H=m.rows.length,W=m.rows[0].length;
  const reach=open=>{const seen=new Set(),st=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x===0||y===0||x===W-1||y===H-1||m.rows[y][x]==='S'||m.rows[y][x]==='^')&&WALK.has(m.rows[y][x])){seen.add(x+','+y);st.push([x,y])}
    while(st.length){const [x,y]=st.pop();for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){const a=x+dx,b=y+dy;if(a<0||b<0||a>=W||b>=H)continue;const k=a+','+b;if(seen.has(k))continue;const c=m.rows[b][a];if(WALK.has(c)||k===open){seen.add(k);st.push([a,b])}}}return seen.size};
  const base=reach(null);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m.rows[y][x]==='C'&&reach(x+','+y)>base+1)out.add(x+','+y);return KDG_PASS[id]=out}
function kdgOpened(){if(!M||!M.rows||!S||!S.flags)return;for(let y=0;y<M.h;y++){const r=M.rows[y];if(r.indexOf('C')<0)continue;
  for(let x=0;x<M.w;x++)if(r[x]==='C'&&grid[y][x]!=='C'&&S.flags['t:'+CUR+':'+x+','+y]&&WALK.has(grid[y][x])&&!(P&&P.x===x&&P.y===y)&&!kdgPassage(CUR).has(x+','+y))grid[y][x]=KDG_OPEN}}
{const _lm=loadMap;loadMap=function(){const r=_lm.apply(this,arguments);try{kdgOpened()}catch(e){}return r}}
{const _st=setTileFlag;setTileFlag=function(){const r=_st.apply(this,arguments);try{kdgOpened()}catch(e){}return r}}

/* ---------- 5. the koypu's lodge waits for Mangiñ ---------- */
if(MAPS.kv_menoko&&MAPS.kv_menoko.stairs)Object.assign(MAPS.kv_menoko.stairs,{req:'ky_mangin',reqMsg:[
  N('La boca de la madriguera del koypu está bajo el agua de la crecida. Mientras Mangiñ siga en el río, aquí no se entra.','The mouth of the coypu\'s lodge is under the flood water. While Mangiñ is still in the river, there is no way in here.'),
  L('Liwen','Füta leufü mew amumeaiñ.','Vamos primero al río grande.','Let us go to the big river first.')]});

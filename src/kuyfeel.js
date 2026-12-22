/* ============================================================
   Dec 19 (Brandon):
   1. "When you get the foye or the külon, it's not obvious that you picked something up."
      Every pickup on the map (the pick-up sound) now has a burst of light over the hero and a banner naming what you got.
   2. "The canelo is hidden and isn't visible to the player." It was a chest tile on the bottom row, under the tree line.
      Now it is a canelo tree, drawn as one, on the bank of the frozen water (west side), and it glints while the lawentuchefe's
      errand is open.
   3. "Locations of secret bosses should have some sort of indicator once the bosses become available."
      A dark mist with slow red motes rises from the place where a secret wekufü sleeps, from the moment it can wake until it is beaten.
   ============================================================ */
let KYGOT=null;
{const _sfx=sfx;sfx=function(n){if(n==='pick'&&typeof mode!=='undefined'&&mode==='map')KYGOT={t:frame,ban:1};return _sfx.apply(this,arguments)}}
{const _say=say;say=function(lines,cb){try{if(KYGOT&&KYGOT.ban&&frame-KYGOT.t<4&&Array.isArray(lines)&&lines[0]&&lines[0].m&&!lines[0].who){KYGOT.ban=0;
    showBanner('+ '+lines[0].m,S.gloss==='en'?'You picked it up':'Lo recogiste')}}catch(e){}return _say.apply(this,arguments)}}
function kyGotFx(c,cx,cy){if(!KYGOT)return;const t=frame-KYGOT.t;if(t>70){KYGOT=null;return}
  const px=P.fx*T-cx+8,py=P.fy*T-cy+VY-6,u=t/70;c.save();
  c.globalAlpha=(1-u)*.9;c.strokeStyle='#ffe890';c.lineWidth=2;c.beginPath();c.ellipse(px,py+14,6+u*22,(6+u*22)*.4,0,0,6.283);c.stroke();
  for(let i=0;i<8;i++){const a=i*.785+u*2,r=6+u*26,sx=Math.round(px+Math.cos(a)*r),sy=Math.round(py+4+Math.sin(a)*r*.6-u*14),L2=1+Math.round((1-u)*2);
    c.fillStyle=i%2?'#fff8d8':'#ffd34a';c.fillRect(sx-L2,sy,L2*2+1,1);c.fillRect(sx,sy-L2,1,L2*2+1)}
  c.globalAlpha=Math.min(1,(1-u)*1.6);c.fillStyle='#ffd34a';c.strokeStyle='#3a1a08';c.lineWidth=1;   // a "+" rising over the head
  const yy=Math.round(py-18-u*16);c.fillRect(px-1,yy-4,3,9);c.fillRect(px-4,yy-1,9,3);c.restore()}
/* ---- the canelo ---- */
{const m=MAPS.k_menoko;if(m){m.rows=m.rows.map((r,y)=>y===11?r.slice(0,7)+'.'+r.slice(8):r);m.chests=Object.assign({},m.chests);delete m.chests['7,11'];
  m.ents.push({id:'ky_foye_tree',kind:'npc',obj:'foye',x:3,y:8,fixed:1,talk:()=>kyFoyeChest()});
  if(m.signs&&m.signs['20,7'])m.signs['20,7']=[N('Junto al agua helada crece un árbol de hojas verdes y brillantes que no se le caen ni en pukem: un foye, canelo. Está más al oeste, a la orilla del agua.','By the frozen water grows a tree with bright green leaves that do not fall even in pukem: a foye, canelo. It is further west, on the bank of the water.')]}}
{const _do=drawObj;drawObj=function(c,o,sx,sy,e){if(o!=='foye')return _do.apply(this,arguments);
  ell(c,sx+8,sy+15,11,3,'rgba(0,0,0,.28)');R(c,sx+6,sy+2,4,13,'#5a4030');R(c,sx+7,sy+2,1,13,'#7a5a44');R(c,sx+5,sy+13,6,2,'#4a3426');
  for(const [x,y,rx,ry,col] of [[8,-6,13,9,'#1e5a34'],[2,-11,8,7,'#246a3c'],[14,-12,8,7,'#246a3c'],[8,-17,9,7,'#2c7a44'],[5,-9,5,4,'#3a9a58'],[12,-15,4,3,'#48b068'],[9,-20,4,3,'#3a9a58']])ell(c,sx+x,sy+y,rx,ry,col);
  for(const [x,y] of [[1,-8],[6,-13],[13,-9],[10,-19],[16,-14],[4,-17]]){R(c,sx+x,sy+y,2,1,'#b8f0c8');R(c,sx+x,sy+y+1,1,1,'#e8fff0')}   // the shine on the leaves
  for(const [x,y] of [[3,-13],[12,-6],[15,-18],[7,-22]]){R(c,sx+x,sy+y,2,2,'#fff8f0');R(c,sx+x,sy+y,1,1,'#f0d880')}             // the white flowers
  for(const [x,y] of [[0,-4],[9,-10],[14,-3]])R(c,sx+x,sy+y,3,1,'#eef6ff')}}                                              // a little frost
if(typeof KY_SPARK!=='undefined')KY_SPARK.push({map:'k_menoko',x:3,y:7,on:F=>F.ky_q_foye_ask&&!F.ky_foye_have&&!F.ky_q_foye});
/* ---- where a secret wekufü sleeps ---- */
function kySecretMark(c,cx,cy){const sb=M&&M.sbt,F=S&&S.flags;if(!sb||!F||F[sb.flag]||(sb.req&&!F[sb.req])||!sb.t||!sb.t.length)return;
  let ax=0,ay=0;for(const k of sb.t){const [x,y]=k.split(',').map(Number);ax+=x;ay+=y}ax=ax/sb.t.length;ay=ay/sb.t.length;
  const px=ax*T+8-cx,py=ay*T+10-cy+VY;if(px<-40||px>LW+40||py<-40||py>LH+40)return;const t=frame/60;c.save();
  for(const [r,a] of [[26,.10],[18,.14],[10,.2]])ell(c,px,py,r*(1+.08*Math.sin(t*2)),r*.42*(1+.08*Math.sin(t*2)),'rgba(40,10,50,'+a+')');
  for(let i=0;i<7;i++){const ph=((frame*.5+i*37)%120)/120,x=px+Math.sin(i*2.4+t)*14*(1-ph*.3),y=py-ph*30;c.globalAlpha=(1-ph)*.8;c.fillStyle=i%3?'#7a3a9a':'#e04848';c.fillRect(Math.round(x),Math.round(y),i%3?2:1,i%3?2:1)}
  c.restore()}
{const _ks=kySparkles;kySparkles=function(c,cx,cy){const r=_ks.apply(this,arguments);try{kySecretMark(c,cx,cy);kyGotFx(c,cx,cy)}catch(e){}return r}}
/* Dec 19 (2) (Brandon: "With the new art, the kolokolo overworld sprite needs an update"): the kolokolo and the dewü walked the map with
   Kewün's old walk sheets; they now use their new drawings there too (standing and breathing, like Kuyfi's other wekufü) */
{const _ow=owEnemy;owEnemy=function(e,t,sz){if(t==='kolokolo'||t==='dewu')return enemyCanvas(t,sz,Math.floor(frame/10)%2);return _ow.apply(this,arguments)}}
/* Dec 19 (2) (Brandon: "the scenes for Langümkewünfe don't disappear and block a lot of the environment out"): a picture shown during a
   conversation stayed up when the conversation ended on the map (the arrival in the time before, and others). Now any scene picture
   goes away by itself once you are back on the map with nothing being said for half a second. */
{let idle=0;const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);
  try{const c=document.getElementById('kypan');if(c&&c.style.display!=='none'&&c.classList.contains('on')&&mode==='map'&&!active){if(++idle>30){idle=0;kyHidePanel()}}else idle=0}catch(e){}
  return r}}
/* Dec 19 (2) (Brandon: "the path through the menoko doesn't let you go past the opening"): the stepping path across the water was laid
   corner to corner, and you cannot walk diagonally. The five corners now have ground, so the path goes all the way to the koypu's lodge. */
if(MAPS.kv_menoko&&typeof KYL_PUT==='function')for(const [x,y] of [[12,7],[15,6],[17,7],[20,8],[23,7]])KYL_PUT('kv_menoko',x,y,'.');
/* Dec 19 (2) (Brandon: "If it doesn't stop raining in Ketrawe, then the weather cycle should reflect that. It should be rainy, windy,
   thunder, lightning etc. except after the boss fight and in Füta leufü"): until Mangiñ falls, the sky over Ketrawe and its wet forest
   and wetland is a storm that never clears: rain, then rain with thunder and lightning, then wind, round and round. Füta leufü keeps
   its own sky (the rain stone and the ox need it), and after Mangiñ the ordinary spring sky comes back. */
function kyStormOn(){const F=S&&S.flags;return !!(M&&F&&!F.ky_mangin&&/^kv_/.test(CUR)&&CUR!=='kv_leufu'&&!M.interior&&!M.dungeon)}
function kyStormSlot(){return Math.floor(Date.now()/40000)%4}                 // 0 rain · 1 thunder · 2 wind · 3 thunder
function kyThunder(){return kyStormOn()&&kyStormSlot()%2===1}
{const _wn=wxNow;wxNow=function(){const k=_wn.apply(this,arguments);if(!k||!kyStormOn())return k;return kyStormSlot()===2?'kuruf':'mawun'}}
{let last=-1,bolt=null;const _dw=drawWxMap;drawWxMap=function(c,w,ox,oy,W,H){const r=_dw.apply(this,arguments);
  try{if(kyThunder()&&mode==='map'){const s=kyStormSlot();if(s!==last){last=s;if(!active)showBanner('Tralkan',S.gloss==='en'?'Thunder and lightning':'Truena y relampaguea')}
      c.fillStyle='rgba(20,26,48,.12)';c.fillRect(0,VY,W,H);
      const ph=frame%420;if(ph===0){bolt={x:40+Math.random()*(W-80),seed:Math.random()*99};try{sfx('zap')}catch(e){}}
      if(bolt&&ph<26){const a=ph<4?.5:ph<8?.12:ph<12?.38:Math.max(0,.2-(ph-12)*.015);c.fillStyle='rgba(235,240,255,'+a+')';c.fillRect(0,VY,W,H);
        if(ph<14){c.save();c.strokeStyle='rgba(255,255,235,.95)';c.lineWidth=2;c.beginPath();let x=bolt.x,y=VY;c.moveTo(x,y);for(let i=0;i<7;i++){x+=Math.sin(bolt.seed+i*2.7)*14;y+=H/9;c.lineTo(Math.round(x),Math.round(y))}c.stroke();c.restore()}}}
    else if(!kyThunder())last=-1}catch(e){}
  return r}}

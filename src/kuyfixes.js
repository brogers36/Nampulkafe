/* ============================================================
   KUYFI MAPU · fixes from the playtest report of Dec 18, 2026 (docs/playtest_fixes.md lists each one)
   ============================================================ */

/* ---------- Fütra kuchifilu had no waking text: say(undefined) crashed and ky_sb3 could never be set ---------- */
{const _sbw=sbossWake;sbossWake=function(sb){if(sb&&sb.boss==='fkuchifilu')return say([
    N('El barro del bajo burbujea, se hincha y se parte. De adentro se levanta un chancho enorme, cubierto de lodo seco como una costra de piedra: Fütra kuchifilu. Abre un ojo pequeño y rojo.','The mud in the hollow bubbles, swells and splits. Out of it rises a huge pig, covered in dried mud like a crust of stone: Fütra kuchifilu. It opens one small red eye.'),
    N('Los golpes se le hunden en el barro. Pero si duerme en el barro... quizás se le puede decir.','Blows sink into its mud. But if it sleeps in the mud... perhaps it can be told so.')],()=>startBattle([sb.boss],{boss:1,sflag:sb.flag}));
  return _sbw.apply(this,arguments)}}

/* ---------- a way back: every kütral of the past offers the places you already know (there are no warp stones in Kuyfi) ---------- */
const KYF_WARP=['pukem','trafkintu','pewun','walung','rimu','eddy'];
function kyfWarpOpts(){const o=[];for(const r of KYF_WARP)if(WARPS[r]&&awake(r))for(const w of WARPS[r])o.push({m:w.m,g:G(w),v:w.to});return o}
{const _fs=fireSave;fireSave=function(){const r=_fs.apply(this,arguments);const m=MAPS[CUR];
  if(!m||m.region==='eddy'||m.era!=='past'||!kyfWarpOpts().length)return r;
  const w=()=>{if(active)return setTimeout(w,150);
    choose(L('','Chew amuaimi?','¿Quieres ir a otro lugar que ya conoces? Desde cualquier kütral se puede.','Do you want to go to another place you already know? You can from any kütral.'),
      [{m:'Mülekayan faw',g:S.gloss==='en'?'Stay here':'Quedarme aquí',v:'x'}].concat(kyfWarpOpts()),v=>{   /* Dec 19: «stay» first, where a quick tap after resting lands */if(!v||v==='x')return;sfx('cast');if(v==='eddy')return loadMap('eddy');if(window.kyfWarpLand)return kyfWarpLand(v);loadMap(v[0],v[1],v[2])},true,true)};
  setTimeout(w,200);return r}}

/* ---------- saves: when the app goes to the background, keep where the player is (outside battles and scenes) ---------- */
function kyfAutoSave(){try{if(S&&M&&mode==='map'&&!B)persist()}catch(e){}}
window.addEventListener('pagehide',kyfAutoSave);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')kyfAutoSave()});

/* ---------- watchdog: an error inside a menu or dialogue callback no longer freezes a battle; the player is told ---------- */
let KYF_ERR=0;
function kyfNotice(msg){let d=document.getElementById('kyferr');if(!d){d=document.createElement('div');d.id='kyferr';
    d.style.cssText='position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:99;background:rgba(40,10,10,.92);color:#ffd9c0;border:1px solid #c06040;border-radius:6px;padding:6px 10px;font:12px sans-serif;max-width:80%;text-align:center;pointer-events:none';document.body.appendChild(d)}
  d.textContent=msg;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(()=>{d.style.display='none'},6000)}
function kyfRecover(){const optsUp=[...document.querySelectorAll('button.opt')].some(b=>b.offsetParent);
  if(active||optsUp)return;
  if(mode==='battle'&&B){if(S.hp<=0&&!B.kyfOver){B.kyfOver=1;return defeat()}if(!aliveE().some(e=>e.hp>0)){if(B.kyfWon)return;return victory()}try{battleMenu()}catch(e){}}}
window.addEventListener('error',ev=>{const now=Date.now();if(now-KYF_ERR<1500)return;KYF_ERR=now;
  try{S.lastErr=String(ev.message||ev.error||'').slice(0,160)}catch(e){}
  kyfNotice(S&&S.gloss==='en'?'Something went wrong, but the game carried on. If it happens again, please tell the game\'s creator.':'Algo falló, pero el juego siguió. Si vuelve a pasar, avísale al creador del juego.');
  setTimeout(kyfRecover,400)});

/* ---------- after the ending, the tower is quiet: no roaming groups on its floors ---------- */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  if(/^kx\d/.test(id)&&S&&S.flags&&S.flags.ky_cleared&&typeof ents!=='undefined')ents=ents.filter(e=>e.kind!=='enemy'||e.fixed||e.boss||e.mini);
  return r}}

/* ---------- people who appear with a quest flag show up as soon as the flag is set, not only after leaving the map ---------- */
let KYF_WAIT=[];
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);
  try{KYF_WAIT=(M&&M.ents||[]).filter(e=>e.kind==='npc'&&e.req&&!S.flags[e.req]&&!(e.flag&&S.flags[e.flag])).map(e=>e.req)}catch(e){KYF_WAIT=[]}
  return r}}
setInterval(()=>{try{if(!KYF_WAIT.length||mode!=='map'||active||!M||P.moving||B)return;
  if(KYF_WAIT.some(f=>S.flags[f])){KYF_WAIT=[];loadMap(CUR,P.x,P.y,true)}}catch(e){}},700);

/* ---------- a boss or mini-boss shrugs off the same word said over and over (amutunge alone used to win most fights) ---------- */
/* Dec 18 (round 2): the root counts, not its ending (amutunge, amutumu are one word); a turn spent on anything else
   (weather, Wewpin, Kimün, a promise, an item) breaks the streak; and only this turn's own blows feel it */
function kyfRepNote(w){if(!B)return;const t=B.turn||0;if(B.repTurn===t&&B.repW===w)return;
  if(B.repW===w&&B.repTurn===t-1)B.repN=(B.repN||1)+1;else{B.repW=w;B.repN=1}B.repTurn=t;B.repTold=0}
{const _rs=resolve;resolve=function(r,kil){kyfRepNote(r+(kil?'kil':''));return _rs.apply(this,arguments)}}
function kyfRepMul(e,fx,fxe){if(!B||!e||B.repTurn!==(B.turn||0))return 1;const T=ET[e.t]||{};if(!(T.boss||T.mini||e.mini||(B.o&&(B.o.boss||B.o.mini))))return 1;
  const n=B.repN||1;if(n<3)return 1;const m=n>=5?.35:.55;
  if(!B.repTold){B.repTold=1;fx.push(e.label+' ya conoce esa palabra: la has dicho '+n+' veces seguidas, y le duele menos. Cambia de palabra.');fxe.push(e.label+' knows that word by now: you have said it '+n+' times in a row, and it hurts it less. Change words.')}
  return m}
{const _kh=kyHit;kyHit=function(e,d){if(B&&B.repW&&B.repN>=3&&B.repTurn===(B.turn||0)&&!/^amutu/.test(B.repW)){const fx=arguments[2]||[],fxe=arguments[3]||[];arguments[1]=Math.max(1,Math.round(d*kyfRepMul(e,fx,fxe)))}return _kh.apply(this,arguments)}}

/* ---------- the Trawün verbs open with the seasons (Brandon, Dec 16: the new words are unlockable) ---------- */
const KYF_TW={kewa:null,'ülkantu':null,'ütrüftu':'ky_truf',wirarü:'ky_pewun',trawü:'ky_pewun',kintu:'ky_walung',awkantu:'ky_walung',wüñotreka:'ky_rimu'};
function kyfTwOpen(r){const f=KYF_TW[r];return !f||!!(S.flags&&S.flags[f])}
function kyfTwNew(r){const F=S.flags||{};if(!KYF_TW[r]||!kyfTwOpen(r)||F['kytw_'+r])return false;F['kytw_'+r]=1;return true}

/* ---------- present-day balance: no stone crust before trafo- exists; the forest's shadows hit a little softer ---------- */
ET.kp_am.atk=4;
{const _sb=startBattle;startBattle=function(){const r=_sb.apply(this,arguments);
  if(B&&B.en&&!(S.roots||[]).includes('trafo'))for(const e of B.en)if(e.t==='kp_toro'){e.armor=0}
  return r}}

/* ---------- the eddy: no weather inside it; a kütral reaches it once all seven stones are read (so it can never be missed); after a defeat inside, you wake by its own kütral ---------- */
{const _wk=wxKey;wxKey=function(){if(M&&M.region==='eddy')return null;return _wk.apply(this,arguments)}}
{const _wo=kyfWarpOpts;kyfWarpOpts=function(){const o=_wo.apply(this,arguments),F=S.flags||{};
  /* Dec 19 (Brandon: "I got randomly sent to Ellkachi Mapu from a kütral in Pukem"): this entry was put first in the kütral's list, where a
     quick tap lands; it now goes after the places of the land, before «Volver» if there is one */
  if((F.kq_walls||0)>=7&&!F.ed_done){const it={m:'Ñamlu antü',g:S.gloss==='en'?'the little eddy off the current of time (Ellkachi Mapu)':'el remolino pequeño, fuera de la corriente del tiempo (Ellkachi Mapu)',v:'eddy'};const back=o.findIndex(x=>x&&(x.v==='x'||x.v==='back'||/^(Volver|Back|Wiñotun)/.test(x.m||'')));if(back>=0)o.splice(back,0,it);else o.push(it)}
  return o}}
{const _lm=loadMap;loadMap=function(id,x,y){if(id==='eddy'){const F=S.flags;F.ed_ret={map:CUR,x:P.x,y:P.y};persist();RM_SKIP=1;return kyTimeTravel(()=>{RM_SKIP=0;rmEnter()})}
  const was=MAPS[CUR]&&MAPS[CUR].region==='eddy',r=_lm.apply(this,arguments),now=MAPS[id]&&MAPS[id].region==='eddy',F=S.flags;
  if(now&&!was&&S.save&&!(MAPS[S.save.map]&&MAPS[S.save.map].region==='eddy')){F.ed_save0=S.save;S.save={map:'ed_lof',x:15,y:8};persist()}
  if(was&&!now&&F.ed_save0&&S.save&&MAPS[S.save.map]&&MAPS[S.save.map].region==='eddy'){S.save=F.ed_save0;F.ed_save0=null;persist()}
  return r}}

/* ---------- Wewpin for the secret bosses (Dec 18): each says its own thing; answer it for yourself, in the right person ----------
   pattern as KY_WP: c = what it says to you, a = the answer, w = a different person and the claim agreed with. Forms for Brandon: docs/review.md */
const WP=(c,ce,cn,a,ae,an,w1,w1e,w1n,w2,w2e,w2n)=>({c,ce:[ce,cn],a,w:[w1,w2],g:{[a]:[ae,an],[w1]:[w1e,w1n],[w2]:[w2e,w2n]}});
Object.assign(KY_WP,{
  fkuruf:WP('Amutuaimi.','Te vas a ir.','You will leave.','Amutulayan.','No me voy a ir.','I will not leave.','Amutuan.','Me voy a ir.','I will leave.','Amutulayaimi.','No te vas a ir.','You will not leave.'),
  fllufken:WP('Pelayaimi.','No vas a ver.','You will not see.','Pean.','Voy a ver.','I will see.','Pelayan.','No voy a ver.','I will not see.','Peaimi.','Vas a ver.','You will see.'),
  faliwen:WP('Kimlaimi.','No sabes.','You do not know.','Kimün.','Sé.','I know.','Kimlan.','No sé.','I do not know.','Kimi.','Sabe.','He/she knows.'),
  fkilkil:WP('Umawtuleimi.','Estás dormido.','You are asleep.','Umawtulelan.','No estoy dormido.','I am not asleep.','Umawtulen.','Estoy dormido.','I am asleep.','Umawtulelaimi.','No estás dormido.','You are not asleep.'),
  ktrapial:WP('Ñamngeaimi.','Te vas a perder.','You will be lost.','Ñamngelayan.','No me voy a perder.','I will not be lost.','Ñamngean.','Me voy a perder.','I will be lost.','Ñamngelayaimi.','No te vas a perder.','You will not be lost.'),
  fkoypu:WP('Iñmaeyu kom tami nemül.','Te comí todas tus palabras.','I ate all your words.','Femlaimi tati.','No hiciste eso.','You did not do that.','Femlan tati.','No hice eso.','I did not do that.','Femimi tati.','Hiciste eso.','You did that.'),
  fpinda:WP('Fütra lefngelaimi.','No eres muy rápido.','You are not very quick.','Fütra lefngen.','Soy muy rápido.','I am very quick.','Fütra lefngelan.','No soy muy rápido.','I am not very quick.','Fütra lefngey.','Es muy rápido.','He/she is very quick.'),
  fdewu:WP('Iñmaaeyu kom tami kachilla.','Te voy a comer todo tu trigo.','I will eat all your wheat.','Femlayaimi tati.','No vas a hacer eso.','You will not do that.','Femlayan tati.','No voy a hacer eso.','I will not do that.','Femaimi tati.','Vas a hacer eso.','You will do that.'),
  fmanke:WP('Puwlayaimi.','No vas a llegar.','You will not get there.','Puwan.','Voy a llegar.','I will get there.','Puwlayan.','No voy a llegar.','I will not get there.','Puwaimi.','Vas a llegar.','You will get there.'),
  fnguru:WP('Koylatuimi.','Mentiste.','You lied.','Koylatulan.','No mentí.','I did not lie.','Koylatun.','Mentí.','I lied.','Koylatulaimi.','No mentiste.','You did not lie.'),
  fpudu:WP('Kintulaimi.','No buscaste.','You did not look.','Kintun.','Busqué.','I looked.','Kintulan.','No busqué.','I did not look.','Kintuy.','Buscó.','He/she looked.')});

/* Dec 18 (Brandon): some Ellkachi Mapu wekufü were drawn looking left, away from the heroes. Their art is mirrored once,
   in every table it lives in, so they face the party in battle (and keep one facing on the map) */
const KY_MIRROR=['ed_counter','ed_aeon'];   // Dec 19 (2): ed_late taken out, Brandon saw it still facing away: its art already faces the party   // Dec 19 (checked in battle, both art sizes): ed_aeon added; ed_circle, ed_stop and ed_morning taken out, their art already faces the party and the mirror turned them away
{const _gf=gemFlush;gemFlush=function(){if(typeof GEMI!=='undefined')for(const tb of ['en','mp','mm','idl','rz','ch']){const T=GEMI[tb];if(!T)continue;
    for(const t of KY_MIRROR){const s=T[t];if(!s)continue;const mir=im=>{if(im&&im._mir&&im._src)im=im._src;   // Dec 19: redrawn from the original each flush (a phone can blank a kept canvas)
        if(!im||im._mir||!(im.width||im.naturalWidth))return im;const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,[cv,c]=mk(w,h);
        c.imageSmoothingEnabled=false;c.translate(w,0);c.scale(-1,1);c.drawImage(im,0,0);cv._mir=1;cv._src=im;return cv};T[t]=Array.isArray(s)?s.map(mir):mir(s)}}
  return _gf.apply(this,arguments)}}

/* ---------- round 2 of the playtest (Dec 18) ---------- */
/* BLOCKER 1: the fifth carved stone (k_lelfun 14,2) was written into the rows before kuypewun.js replaced them; set the stones again
   now, and again whenever a map's rows are swapped at load (kv_leufu) */
function kyPlaceWalls(){for(const W of KQ_WALLS){const m=MAPS[W.map];if(!m||!m.rows||!m.rows[W.y]||m.rows[W.y][W.x]==='Ŵ')continue;
  m.rows=m.rows.map((r,y)=>y===W.y?r.slice(0,W.x)+'Ŵ'+r.slice(W.x+1):r)}}
kyPlaceWalls();
{const _lm=loadMap;loadMap=function(){kyPlaceWalls();return _lm.apply(this,arguments)}}
/* BLOCKER 2: closing the app during the tower rise left kn4 set without ky_raised, the boss gone and the stairs shut.
   Arriving on the platform in that state plays the rise again */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;
  if(id==='kf_m1'&&F&&F.kn4&&!F.ky_raised)setTimeout(()=>{if(CUR==='kf_m1'&&!F.ky_raised&&typeof kmRaise==='function'){if(active&&active.kind==='say')return;kmRaise()}},700);return r}}
/* MAJOR 4, 5, 9: fast travel lists only places the player has walked into (new games; older saves keep every place of
   an awake season), never from inside Kuyfi kuyfi, and the landing spot becomes the place you wake after a defeat */
{const _lm=loadMap;loadMap=function(id){const F=S&&S.flags;if(F){if(!F._vm&&!F.ky_arrive)F._vm=1;if(id&&MAPS[id])F['vm:'+id]=1}return _lm.apply(this,arguments)}}
{const _wo=kyfWarpOpts;kyfWarpOpts=function(){const F=S.flags||{},m=MAPS[CUR];if(m&&m.region==='kuyfi2')return [];
  return _wo.apply(this,arguments).filter(o=>o.v==='eddy'||!F._vm||F['vm:'+o.v[0]])}}
{window.kyfWarpLand=function(v){loadMap(v[0],v[1],v[2]);S.save={map:v[0],x:v[1],y:v[2]};persist()}}
/* MAJOR 3: the watchdog never pays a battle twice (victory() marks the battle the first time), and a hero at 0 newen loses */
/* Dec 18 (round-3 playtest): victory() is called twice for a boss with a breaking-apart animation (DEFEAT / dseq): the first call
   starts the animation and returns, the second (from the animation's last frame) pays the battle. The guard counts only the call
   that does not leave an animation running, or those bosses froze on their last blow. */
/* Dec 20: nor does it count a fall that does not end the fight: a boss that rises in a new form (Ñamlu antü's three) or re-forms
   (Langümkewünfe's fog) is fought on, and its next fall must be heard. Found playing the eddy's heart: it stuck after its second form. */
{const _v=victory;victory=function(){if(B){if(B.kyfWon)return;B.kyfWon=1}const r=_v.apply(this,arguments);if(B&&B.defA&&!B.defA.done)B.kyfWon=0;
  if(B&&mode==='battle'&&B.en&&B.en.some(e=>!e.dead&&e.hp>0))B.kyfWon=0;return r}}
{const _d=defeat;defeat=function(){if(B)B.kyfOver=1;return _d.apply(this,arguments)}}
/* MINOR 10: once winter is over Liwen walks with you; she no longer also stands in the Pukem lof waiting for spring */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(id==='k_lof'&&F&&F.ky_pewun)ents=ents.filter(e=>e.id!=='ky_liwen');return r}}
/* round-1 major 5, still open: a new game was first saved on Kewün's map (rupu) before the opening film */
{const _ns=newState;newState=function(){const s=_ns.apply(this,arguments);if(MAPS.kp_rupu){s.map='kp_rupu';s.x=26;s.y=6;s.save={map:'kp_rupu',x:26,y:6}}return s}}
/* MAJOR 8 (difficulty): the lake shore's only corridor (k_lafken 12,11, fought alone) holds one trangliñ instead of
   trangliñ + llüfkeñ; Trufken a little softer for a learner who reads and heals (170 newen / 10 -> 150 / 9) */
for(const e of MAPS.k_lafken.ents)if(e.kind==='enemy'&&e.x===12&&e.y===11&&e.party.join()==='trangli,llufken')e.party=['trangli'];
/* Dec 19 (Brandon: "pire lafken is impassable… the player can't get the chest or get out"; "the enemies… just sit along the edge"):
   the old rocks let you slide in but not back: once past the first slide, no stop led back to the gap in the shore.
   New rocks (searched by tools, checked): every stop on the ice can reach the way out, and (Dec 19, 2nd: Brandon found the near chest
   blocked, a rock right in front of it) each chest is opened from the front, the tile below it, 5 slides from the shore. The two bands of wekufü leave the tree-covered shore strip for the open path on the east side of the lake,
   where you can see them and walk up to them; the snow dog moves from behind the fire at the west end (reachable only the
   long way round, under the top panel) to the open shore west of the gap. */
{const R=[
  'ii#iiiiiiiii#iiiiii#iiiiCi',
  'iiiiiiiiiiiiiiii#i#iiiiiii',
  'iiiiiiiiiiiiii#iCiiiiiiiii',
  'i#iiiiiiiiiiiiiiiiiiiiiiii',
  'iiii#iiiiiiiiiiiiiiiiiiiii',
  'iiiiiiiiiiiiiiiiiiiiiii#ii',
  'iiiiiiiiiiiiiiiii#iiiiiii#'];MAPS.k_lafken.rows=MAPS.k_lafken.rows.map((r,y)=>y>=3&&y<=9?r.slice(0,3)+R[y-3]+r.slice(29):r)}
for(const e of MAPS.k_lafken.ents){if(e.kind!=='enemy')continue;if(e.x===12&&e.y===11){e.x=30;e.y=9}else if(e.x===24&&e.y===11){e.x=30;e.y=4}else if(e.id==='ky_ftrewa'){e.x=9;e.y=11}}
ET.trufken.hp=150;ET.trufken.atk=9;
/* round-2: an error in the game loop itself (drawing) no longer leaves a frozen screen without a word: after a moment of
   failing frames the player is told, and the scene that keeps failing is let go (back to the battle menu, or the map) */
function kyfLoopErr(e){LOOPERR++;if(LOOPERR===20){try{S.lastErr=String(e&&e.message||e).slice(0,160)}catch(_){}
    kyfNotice(S&&S.gloss==='en'?'Something went wrong, but the game carried on. If it happens again, please tell the game\'s creator.':'Algo falló, pero el juego siguió. Si vuelve a pasar, avísale al creador del juego.')}
  if(LOOPERR===60){try{if(mode==='battle'&&B)kyfRecover();else{if(typeof KQW!=='undefined')KQW.show=-1;if(typeof RMIT!=='undefined')RMIT.show=0;if(!B&&M)mode='map'}}catch(_){}}}
/* Dec 18 (Brandon): the papay's firewood is hard to find. While her errand is open, every bundle still on the ground
   twinkles (a gold star that grows and fades, each at its own time) */
function kyfWoodGlints(c,cx,cy){const F=S&&S.flags;if(!F||!F.kp_q_fire_ask||F.kp_q_fire||(F.kp_wood||0)>=3||!grid)return;
  for(let y=0;y<grid.length;y++)for(let x=0;x<grid[y].length;x++){if(grid[y][x]!=='y')continue;
    const ph=((frame+x*29+y*53)%90)/90,a=Math.sin(ph*Math.PI),X=x*T-cx+8+((x*7)%5)-2,Y=y*T-cy+VY+4+((y*5)%4)-2;if(X<-8||X>LW+8||Y<-8||Y>LH+8)continue;
    const r=1.5+a*3.5;c.save();c.globalAlpha=.35+.65*a;c.fillStyle='#fff6c8';c.beginPath();
    c.moveTo(X,Y-r);c.lineTo(X+r*.28,Y-r*.28);c.lineTo(X+r,Y);c.lineTo(X+r*.28,Y+r*.28);c.lineTo(X,Y+r);c.lineTo(X-r*.28,Y+r*.28);c.lineTo(X-r,Y);c.lineTo(X-r*.28,Y-r*.28);c.closePath();c.fill();
    c.fillStyle='rgba(255,220,120,'+(.25*a).toFixed(2)+')';c.beginPath();c.arc(X,Y,r*1.6,0,6.283);c.fill();c.restore()}}
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){kyfWoodGlints(c,cx,cy);return _dm.apply(this,arguments)}}

/* ============================================================ Dec 18 · the audit: arrows, gender, plot holes ============================================================ */
/* the Spanish speaks to a heroine in the feminine (S.fem); the Mapudungun does not change */
function kySolo(){return S&&S.fem?'sola':'solo'}
{const fem=s=>typeof s==='string'?s.replace(/\b(estás|estoy|soy|eres)( muy)? (solo|dormido|rápido)\b/gi,(m,v,mu,a)=>v+(mu||'')+' '+({solo:'sola',dormido:'dormida',rápido:'rápida'}[a.toLowerCase()])):s;
  for(const k of ['ftrangli','fkilkil','fpinda']){const base=KY_WP[k];if(!base)continue;
    Object.defineProperty(KY_WP,k,{configurable:true,enumerable:true,get(){if(!(S&&S.fem))return base;const o=JSON.parse(JSON.stringify(base));
      o.ce=[fem(o.ce[0]),o.ce[1]];for(const f in o.g)o.g[f]=[fem(o.g[f][0]),o.g[f][1]];return o}})}}

/* the arrows: right after the time jump (before Liwen), during the pull through time, after the end; inside the cave of
   forgetting and inside the eddy they no longer point outside */
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;
  if(F.ky_first&&!F.ky_pass)return{map:'kp_lof',q:'Kuku',es:'Tu kuku, en el lof de hoy.',en:'Your kuku, in today\'s lof.'};
  const g=_gt.apply(this,arguments);
  if(g&&g.map==='kp_ngoyman'&&CUR&&(/^kp_fd/.test(CUR)||CUR==='kp_heart'))return Object.assign({},g,{map:'kp_heart'});
  return g}}

/* PLOT 1 · the old pewen is part of the story now: the finale remembers Ayün's cord and Liwen's chuchu. After the epew
   (Rimü I) the guide leads to Ñanku, the piñoneo and the old pewen, and the crack up to Weda Awkiñ opens only once Ayün
   has tied her cord on you (mys5) as well as the echoes being silenced (kr_echo3) */
{const st=MAPS.kr_kuru&&MAPS.kr_kuru.stairs;if(st){const msg0=st.reqMsg;st.req='kr_open2';
  Object.defineProperty(st,'reqMsg',{configurable:true,get(){const F=S.flags||{};if(!F.kr_echo3)return msg0;
    return [N('Los ecos callaron, pero la grieta sigue cerrada. Liwen escucha el viento que sale de la roca y niega con la cabeza: «Dice que nadie sube mientras al lof le falte para el invierno. Primero el pewen: Ñanku nos espera.»',
      'The echoes are silent, but the crack is still shut. Liwen listens to the wind coming out of the rock and shakes her head: "It says no one goes up while the lof is short for the winter. The pewen first: Ñanku is waiting for us."')]}})}}
{const _p=persist;persist=function(){const F=S&&S.flags;if(F&&F.kr_echo3&&F.mys5&&!F.kr_open2)F.kr_open2=1;return _p.apply(this,arguments)}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;
  if(F.ky_rimu1_done&&!F.ky_rimu2_done&&!F.mys5){
    if(!F.kr_pin0)return{map:'kr_lof',q:'Ngülliw',es:'Ñanku, la tejedora pewenche, en el lof.',en:'Ñanku, the Pewenche weaver, in the lof.'};
    if(!F.kr_asked||!F.kr_pinon_done)return{map:'kr_pewen',q:'Ngülliw',es:'El bosque de pewen.',en:'The pewen forest.'};
    if(!F.kr_follow)return{map:'kr_pewen',q:'Ngülliw',es:'La anciana del sendero, al norte del bosque.',en:'The old woman on the path, north of the forest.'};
    return{map:'kr_kuyfi',q:'Ngülliw',es:'El pewen viejo.',en:'The old pewen.'}}
  return _gt.apply(this,arguments)}}

/* PLOT 2 · the old woman on the path is "the woman from the coast" only if you met her there (mys2) */
{const _sb=krSilentBeckon;krSilentBeckon=function(){const F=S.flags;if(!F.ky_rimu1_done||F.mys2)return _sb.apply(this,arguments);
  const _s=say;say=function(ls,cb){say=_s;if(Array.isArray(ls)&&ls[0]&&/anciana de la costa/.test(ls[0].es||''))ls[0]=N('Una anciana que no conoces, con un cordón rojo y negro en la muñeca. No habla. Te toma de la muñeca, con fuerza para alguien tan vieja, y señala el sendero que sube entre los pewen más viejos. Después sube ella, despacio, sin mirar atrás.',
      'An old woman you have never seen, with a red and black cord on her wrist. She does not speak. She takes you by the wrist, strongly for someone so old, and points at the path that climbs between the oldest pewen. Then she goes up herself, slowly, without looking back.');return _s(ls,cb)};
  try{return _sb.apply(this,arguments)}finally{say=_s}}}
{const _lm=loadMap;loadMap=function(){const F=S&&S.flags;if(F&&((F.kr_echo3&&F.mys5)||F.ky_rimu2_done))F.kr_open2=1;return _lm.apply(this,arguments)}}

/* PLOT 4 · after the end the kuku is where she said she would be: sitting in the crown, singing. She is no longer also
   in today's lof, between the towers or on the lower floors; the way home is asked of her in the crown */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;
  if(F&&F.ky_done){ents=ents.filter(e=>!(e.id==='kp_kuku'||e.id==='kf_kuku'||(/^kx_kuku[1-4]$/.test(e.id||''))));
    let k=ents.find(e=>e.id==='kx_kuku5');if(!k&&id==='kx5'&&typeof KF_KUKU==='function'){k=Object.assign(KF_KUKU(5,10,31),{x:10,y:31,fx:10,fy:31});ents.push(k)}
    if(k)k.talk=()=>kyCrownKuku()}return r}}
function kyCrownKuku(){say([L('Kuku','Allküfiñ.','Los oigo.','I hear them.'),
    N('Tu kuku está sentada en el centro de la corona, con la mano en la piedra. «Cada juramento, en su año. Los oigo como se oye llover lejos. Yo me quedo aquí, cantando: donde estés, me vas a oír.»','Your kuku sits at the centre of the crown, her hand on the stone. "Each oath, in its year. I hear them the way you hear rain far off. I am staying here, singing: wherever you are, you will hear me."'),KYHEAL()],
  ()=>choose({es:'¿Vuelves al lof?',en:'Go back to the lof?'},[{m:'Wiñotuan',g:G({es:'voy a volver',en:'I will go back'}),v:1},{m:'Mülekayan faw',g:G({es:'me quedo aquí',en:'I am staying here'}),v:0}],v=>{if(v)loadMap('kp_lof',17,9,true)},true))}
/* the ruined hall after the end: the whirl still turns, and it is the kuku's song that carries you to her winter */
{const _pm=portalMenu;portalMenu=function(){if(!(CUR==='kp_heart'&&S.flags.ky_done))return _pm.apply(this,arguments);
  const _s=say;say=function(ls,cb){say=_s;
    if(Array.isArray(ls))ls=[N('El remolino todavía gira. Adentro, muy débil, se oye a tu kuku cantando desde la corona. El canto te lleva a su invierno, cuando se llamaba Liwen y tenía tu edad.','The whirl still turns. Inside, very faint, you hear your kuku singing from the crown. The song carries you to her winter, when she was called Liwen and was your age.')].concat(ls.slice(1));
    return _s(ls,cb)};
  const r=_pm.apply(this,arguments);say=_s;return r}}
/* the arrows' last word (outermost): after the time jump, before Liwen; inside the eddy; after the end */
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;
  if(F.ky_done||F.ky_cleared)return null;
  if(CUR&&/^ed_/.test(CUR))return null;
  if(!F.ky_arrive&&(F.ky_woke||CUR==='k_mawida'))return{map:'k_mawida',q:'Pukem',es:'Alguien canta entre los árboles.',en:'Someone is singing among the trees.'};
  return _gt.apply(this,arguments)}}
/* MAESTRO: from Rimü II on, the checkpoints include the old pewen (Ayün's cord), now part of the story */
setTimeout(()=>{try{MSET.kypewen=s=>{for(const f of ['kr_follow','mys5','kr_pewen_done'])s.flags[f]=1};
  for(const c of MCHK)if(/Kuyfi · (Rimü II|Remolino|Final)/.test(c.m)&&c.set&&c.set.indexOf('kypewen')<0)c.set=c.set.concat(['kyayun','kypewen'])}catch(e){}},0);   // MSET and MCHK are declared after this file (kuymaster.js)
/* the explanations of the endings, built before the hero is known ("-n: yo, solo", "tú solo", "sigues solo"): turned
   feminine for a heroine where they are shown, in dialogue and in menus */
function kyFemEs(s){return typeof s==='string'&&S&&S.fem?s.replace(/\b(tú|yo,?|sigues|eres tú|vas) solo\b/gi,'$1 sola'):s}
{const _g=G;G=function(o){return kyFemEs(_g.apply(this,arguments))}}
{const _s=say;say=function(ls,cb){if(S&&S.fem&&Array.isArray(ls))ls=ls.map(l=>l&&typeof l.es==='string'&&/ solo\b/.test(l.es)?Object.assign({},l,{es:kyFemEs(l.es)}):l);return _s.call(this,ls,cb)}}

/* Dec 18 (round-3 playtest, balance): the story bosses were measured with two bot players (one that only attacks, one that also
   uses Kimün, Wiño and küpakil-). Several fights were lost even with every answer right. KY_TUNE scales a boss's newen (hp)
   and its blows (dmg) for the story fights only; the secret Fütra bosses are the optional challenge and keep their numbers
   (and get no easing after a defeat). */
const KY_TUNE={ifunche:{hp:.8},trufken:{hp:.75,dmg:.55},mangin:{hp:.8,dmg:.7},koylatufe:{hp:.65,dmg:.65},
  lupumfe:{hp:.6,dmg:.5},fitrun:{hp:.75,dmg:.85},awkin:{hp:.75,dmg:.9},tw_crown:{},tw_sphere:{}};
{const _mk=mkEnemy;mkEnemy=function(t){const e=_mk.apply(this,arguments),k=KY_TUNE[t];if(k&&!(S&&S.hm)){if(k.hp){e.hp=e.max=Math.max(1,Math.round(e.max*k.hp))}if(k.dmg)e.am=+((e.am||1)*k.dmg).toFixed(3)}return e}}

/* Dec 18: Liwen's own battle sheet has a strike and a singing pose: she shows them for a moment when she acts */
for(const [n,k] of [['kmThrow',1],['kmSing',2],['kyCombo',1],['kmPromise',2]]){const f=window[n];if(typeof f!=='function')continue;
  window[n]=function(){if(typeof B!=='undefined'&&B){B.ptPose=k;B.ptPoseT=60}return f.apply(this,arguments)}}

/* Dec 18 (round-3 playtest): a boss that hides (Fütra püdü) could not be found by a player who did not know kintuayu: the first
   time a boss is hidden on your turn, a hint names it */
{const _t=kcTop;kcTop=function(){try{if(B&&!B.kyKinHint&&B.pt&&typeof kmPt==='function'&&kmPt()&&aliveE().some(e=>e.hidden&&(ET[e.t].boss||ET[e.t].mini))){B.kyKinHint=1;const e=aliveE().find(e=>e.hidden);
  return say([N('Pista: '+e.label+' se escondió y tus palabras no lo alcanzan. En «Trawün», kintuayu: lo buscan los dos juntos y sale.','Hint: '+e.label+' has hidden and your words cannot reach it. In "Trawün", kintuayu: the two of you look for it together and it comes out.')],()=>_t.apply(this,arguments))}}catch(err){}
  return _t.apply(this,arguments)}}

/* Dec 18 (round-3 playtest): a learner who loses to a story boss finds it a little gentler on each try: per defeat, newen -10%
   and blows -7%, up to three defeats. Beating it clears the count. */
function kyLossK(t){return Math.min(3,(S&&S.kyLoss&&S.kyLoss[t])||0)}
{const _mk=mkEnemy;mkEnemy=function(t){const e=_mk.apply(this,arguments),n=KY_TUNE[t]?kyLossK(t):0;if(n&&!(S&&S.hm)){e.hp=e.max=Math.max(1,Math.round(e.max*(1-.1*n)));e.am=+((e.am||1)*(1-.07*n)).toFixed(3)}return e}}
{const _d=defeat;defeat=function(){try{if(B&&B.en){S.kyLoss=S.kyLoss||{};for(const e of B.en)if(KY_TUNE[e.t])S.kyLoss[e.t]=(S.kyLoss[e.t]||0)+1}}catch(err){}return _d.apply(this,arguments)}}
{const _v=victory;victory=function(){try{if(B&&B.en&&S.kyLoss&&!(B.defA&&!B.defA.done))for(const e of B.en)delete S.kyLoss[e.t]}catch(err){}return _v.apply(this,arguments)}}

/* ---------- Dec 18 (Brandon): Wewpin with Ngoymalchefe in Santiago (its three forms in the streets and the wounded one under the
   tower) is its own line, not the generic «Dungulaimi.» ---------- */
{const W=WP('Kim mapudungukelaimi.','No sabes hablar mapudungun.','You do not know how to speak Mapudungun.',
  'Kim mapudunguken llemay.','Sí sé hablar mapudungun.','I do know how to speak Mapudungun.',
  'Kim mapudungukelan.','No sé hablar mapudungun.','I do not know how to speak Mapudungun.',
  'Kim mapudungukey.','Sabe hablar mapudungun.','He/she knows how to speak Mapudungun.');
  for(const t of ['ng_ad1','ng_ad2','ng_ad3','ng_wound'])KY_WP[t]=W}

/* ---------- Dec 18 (Brandon): in Santiago's plaza and streets the fighters floated over the railings. The painted plaza's street
   lies lower than the battle's ground line, so the picture is drawn higher (its sky trimmed), and its last rows fill the
   bottom. Fliers stay up in the air as before. ---------- */
const KY_BGDY={future:24};
{const _bb=buildBG;buildBG=function(area){const pa=String(area||'').replace('fog:',''),dy=KY_BGDY[pa.split('@')[0]];
  if(dy&&typeof paintedBG==='function'&&paintedBG(pa)){const [cv,c]=mk(LW,LH),im=PBGI[pa],iw=im.naturalWidth,ih=im.naturalHeight,x=Math.round((LW-iw)/2);
    c.drawImage(im,x,-dy);c.drawImage(im,0,ih-dy,iw,dy,x,ih-dy,iw,dy);if(ih<LH)c.drawImage(im,0,ih-1,iw,1,x,ih,iw,LH-ih);return cv}
  return _bb.apply(this,arguments)}}

/* ---------- Dec 18 (Brandon): the passage between the times (the dodge) has its own music: fast, driving, in E phrygian ---------- */
{const j=a=>a.join(' | '),rep=(s,n)=>Array(n).fill(s).join(' ');
  const B=[['E2','E3'],['F2','F3'],['E2','E3'],['D2','D3']],
    bass=j(B.map(([a,b])=>[a,a,b,a,a,b,a,b,a,a,b,a,a,b,a,b].join(' '))),
    stab=j([['E4','G4','B4'],['F4','A4','C5'],['E4','G4','B4'],['D4','F#4','A4']].map(c=>[c[0],'.',c[1],'.',c[2],'.',c[1],'.',c[0],'.',c[1],c[2],'.',c[2],'.',c[1]].join(' '))),
    lead=j(['E5 - G5 - F5 - E5 - B4 - - - E5 G5 B5 -','F5 - A5 - G5 - F5 - C5 - - - F5 A5 C6 -','E5 - G5 - F5 - E5 - B4 - - - E5 F5 G5 -','D5 - F#5 - A5 - D6 - C6 - B5 - A5 - F#5 -']),
    lead2=j(['B5 - - - C6 - B5 - G5 - E5 - G5 - B5 -','C6 - - - D6 - C6 - A5 - F5 - A5 - C6 -','B5 - - - C6 - B5 - G5 - B5 - E6 - - -','D6 - C6 - B5 - A5 - F#5 - A5 - D6 - - -']),
    siren=j(['B5 - - - - - - - C6 - - - - - - -','C6 - - - - - - - B5 - - - - - - -','B5 - - - - - - - C6 - - - - - - -','A5 - - - - - - - F#5 - - - - - - -']),
    R4=j(Array(4).fill(rep('.',16)));
  SONGS.kfDodge=mkSong({bpm:300,loop:1,ch:[
    {w:'sawtooth',v:.09,t:j([bass,bass])},{w:'square',v:.035,t:j([stab,stab])},{w:'triangle',v:.22,t:j([lead,lead2])},{w:'sine',v:.05,t:j([R4,siren])},
    {d:1,v:.6,t:rep('k . h k s . h k k . h k s . s s',8)},{d:1,v:.22,t:rep('h h h h h h h h h h h h h h h h',8)}]});
  for(const c of SONGS.kfDodge.ch)c.v=Math.min(.9,c.v*2.3)}
{const _ov=kfOverlay;kfOverlay=function(kind){if(kind==='dodge'){try{playSong('kfDodge')}catch(e){}}return _ov.apply(this,arguments)}}

/* ---------- Dec 18 (Brandon): Fütra koypu keeps its strength, but it has a weak word the player knows by then: tripa-. Pulled
   out of the water onto the bank it takes a heavy blow, and for two rounds it cannot gnaw the bank to heal. The first time it
   heals, a hint names the word. ---------- */
{const _rd=kcRootDmg;kcRootDmg=function(r,targets,coll,kil,fx,fxe){
  const ks=r==='tripa'&&!kil&&targets?targets.filter(e=>e&&e.t==='fkoypu'&&e.hp>0):[];
  if(!ks.length)return _rd.apply(this,arguments);
  for(const e of ks){const d=Math.max(1,Math.round((atk()+rnd(4)+2)*1.6));e.dry=2;
    fx.push(e.label+' sale del agua a la orilla, pesado y torpe: en tierra seca no puede roer la orilla.');fxe.push(e.label+' comes out of the water onto the bank, heavy and clumsy: on dry ground it cannot gnaw the bank.');kyHit(e,d,fx,fxe)}
  return 'done'}}
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){
  if(e&&e.t==='fkoypu'&&e.dry>0){e.dry--;e.kt=(e.kt||0)+1;
    if(e.kt%3===0){fx.push(e.label+' busca la orilla para roerla, pero está en tierra seca: no se cura.');fxe.push(e.label+' looks for the bank to gnaw, but it is on dry ground: it does not heal.');
      if(!B.kyKoyHint)B.kyKoyHint=1;return true}
    e.kt--;return _act.apply(this,arguments)}
  const r=_act.apply(this,arguments);
  if(e&&e.t==='fkoypu'&&e.kt%3===0&&!B.kyKoyHint){B.kyKoyHint=1;fx.push('Pista: en el agua se cura. Sácalo del agua: tripa-.');fxe.push('Hint: in the water it heals. Bring it out of the water: tripa-.')}
  return r}}
KC_FX.tripa=['sale de la niebla; saca del agua lo que nada','comes out of the fog; brings what swims out of the water'];
/* Dec 19 (Brandon: "I can't get into the ruka that Liwen is staring at in the first Pukem lof"): the empty ruka's door (27,11) could not be
   reached. Its doorstep was walled in by a boulder (26,12), and the only way into that corner of the lof, past the trafkintufe at 29,9,
   was the tile he stood on. The boulder is gone, he stands one step to the left, and the way down to the doorstep
   (25,10 → 25,11 → 25,12 → 26,12 → 27,12) is kept clear of the sheep. */
{const r=MAPS.k_lof.rows;if(r[12][26]==='#')r[12]=r[12].slice(0,26)+'.'+r[12].slice(27)}
for(const e of MAPS.k_lof.ents)if(e.id==='ky_trader'&&e.x===29&&e.y===9)e.x=28;
/* the two sheep kept to 22..24 of their row, so 25,12 (the way down to the doorstep from 25,10) is never blocked */
for(const e of MAPS.k_lof.ents)if((e.id==='ky_of1'||e.id==='ky_of2')&&e.pen){e.pen=[22,12,24,12];if(e.x>24)e.x=24}

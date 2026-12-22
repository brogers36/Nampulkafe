/* Dec 21 (Brandon: "in Trufken ñi lolo first floor ... one of the seasons is behind a stone door that won't open"): the brazier of
   pun lies behind a stone slab that the patch of ash above it opens (step on every tile once, without going back). Played through,
   it opens; but nothing told the player which ash, walking into the slab said nothing at all, and from the middle of an edge of the
   3x3 patch there is no way to step on every tile, so a player could try again and again from the corridor below and never make it.
   Now: walking into a slab (or looking at it) says where the ash (or the speaking stone) that moves it is; and stepping onto a patch
   from a tile where it cannot be done throws you straight back off it, with the reason, before you burn half the patch for nothing. */
function kcDoorOwner(x,y){const k=M&&M.kc;if(!k)return null;const at=d=>d[0]===x&&d[1]===y;
  for(let i=0;i<k.boards.length;i++)if(k.boards[i].doors.some(at))return {kind:'ash',i,t:k.boards[i].tiles};
  for(let i=0;i<k.echo.length;i++)if(k.echo[i].doors.some(at))return {kind:'echo',i,t:[k.echo[i].sp]};return null}
function kcWhere(x,y,t){const cx=t.reduce((s,p)=>s+p[0],0)/t.length,cy=t.reduce((s,p)=>s+p[1],0)/t.length,dx=cx-x,dy=cy-y;
  return Math.abs(dy)>=Math.abs(dx)?(dy<0?['al norte','to the north']:['al sur','to the south']):(dx<0?['al oeste','to the west']:['al este','to the east'])}
{const t=TILEX['Δ'],_a=t.act;t.act=function(tx,ty){const o=kcDoorOwner(tx,ty);if(!o)return _a.apply(this,arguments);const w=kcWhere(tx,ty,o.t);
  if(o.kind==='ash')return say([N('Una losa de piedra cierra el paso. Está tibia. Un poco más '+w[0]+' humea una ceniza sobre brasas: písala entera, cada baldosa una sola vez y sin volver, y la losa se correrá.','A stone slab closes the way. It is warm. A little way '+w[1]+' a patch of ash smoulders over embers: step on all of it, each tile once and without going back, and the slab will slide away.')]);
  return say([N('Una losa de piedra cierra el paso. Un poco más '+w[0]+' hay una piedra que habla: escucha su eco, y la losa se correrá.','A stone slab closes the way. A little way '+w[1]+' there is a stone that speaks: listen to its echo, and the slab will slide away.')])}}
{const _tm=tryMove;tryMove=function(d){const D=DV[d];if(D&&grid&&M&&M.kc&&!active){const nx=P.x+D[0],ny=P.y+D[1];
    if(inB(nx,ny)&&grid[ny][nx]==='Δ'){if(!P.bump){P.bump=1;sfx('bad');TILEX['Δ'].act(nx,ny)}return}}
  return _tm.apply(this,arguments)}}
/* can every remaining tile of the patch still be stepped on once, starting here? (a patch is a dozen tiles at most) */
function kcCanFinish(tiles,sx,sy){const key=(x,y)=>x+','+y,left=new Set(tiles.filter(t=>grid[t[1]][t[0]]==='α').map(t=>key(t[0],t[1])));
  if(!left.has(key(sx,sy)))return true;let n=0;
  const go=(x,y)=>{if(++n>200000)return true;left.delete(key(x,y));if(!left.size){left.add(key(x,y));return true}
    for(const [dx,dy] of KC_D4){const k=key(x+dx,y+dy);if(left.has(k)&&go(x+dx,y+dy)){left.add(key(x,y));return true}}
    left.add(key(x,y));return false};
  return go(sx,sy)}
{const _os=onStep;onStep=function(){const k=M&&M.kc,was=typeof KCS!=='undefined'?KCS.board:-1;const r=_os.apply(this,arguments);
  if(k&&KCS.board>=0&&was!==KCS.board&&grid[P.y][P.x]==='α'){const bi=KCS.board,b=k.boards[bi];
    if(!kcCanFinish(b.tiles,P.x,P.y)){const f=KCS.from;kcBoardReset(bi);KCS.board=-1;sfx('bad');if(f)kcJump(f[0],f[1]);
      say([N('La ceniza cruje bajo tus pies. Desde esta baldosa no hay modo de pisarla toda sin volver: sales de un salto antes de quemarte.','The ash crackles under your feet. From this tile there is no way to step on all of it without going back: you jump off before you get burnt.'),
        N('Pista: entra por otra baldosa. En una ceniza cuadrada, las esquinas sirven.','Hint: come in by another tile. On a square patch of ash, the corners work.')])}}
  return r}}
/* Dec 21 (Brandon: "After the whirlpool stone, there is no obvious indicator of where to go next"; the same after the third
   instrument). The gold arrows that lead map by map to the main task were automatic only until the Pukem lof gathered (ky_kom);
   after that they came only when you opened the Küdaw list. Now they lead the way the whole game, and they follow the story:
   when the main task moves to another map, the arrows turn toward the new one. (Opening the Küdaw list still does the same.) */
autoGuide=function(){const F=S&&S.flags;if(!F)return null;const g=guideTarget();return g&&CUR!==g.map?Object.assign({auto:1},g):null};
{const _gs=guideStep;guideStep=function(){if(GUIDE&&GUIDE.auto){const g=guideTarget();if(!g||g.map!==GUIDE.map){GUIDE=null;GNXk=null}}return _gs.apply(this,arguments)}}
/* ============================================================
   Dec 21 (Brandon: "all arrows should stay until the quests are completed. Not all arrows are appearing either."):
   the arrows (gold: the story; purple: the optional tasks) now cover the whole game, and each stays until its task is done.
   1) people: the wise papay at every change of season and when the Ifünche falls, Antünao, Rayen for the trafkintu, the old man
      and young Ayün in the time before, Kallfüray at night, the four tellers of Rimü, the kuku at the end;
   2) things to touch: the rain stone, the three burnt circles, the three smokes of the veranada, the three echo stones, the
      pewen to ask and its fallen cones, the cords and the flat stone of the old pewen;
   3) doors: a ruka or a place whose door hides someone with an arrow gets the arrow over its door;
   4) the gold path now also leads down stairs (into the dens and caves), not only through edges and doors.
   ============================================================ */
{const or=(id,g)=>{const f=KQM[id];KQM[id]=F=>!!((f&&f(F))||g(F))};
  or('ky_kimche',F=>(F.ky_ifun&&!F.kq_arc2)||(F.ky_truf&&!F.ky_pewun)||(F.ky_pewun2_done&&!F.ky_walung)||(F.ky_walung2_done&&!F.ky_rimu));
  or('kv_antunao',F=>F.ky_pewun&&!F.ky_pe);
  or('kv_rayen',F=>F.ky_pewun1_done&&!F.ky_traf);   /* Dec 21: after the oath, Rayen starts the trafkintu, and had no arrow */
  KQM.kz_kall=F=>!!(F.kz_on&&(!F.kz_plead||(F.kz_thread&&!F.ky_oath_done)));
  or('kz_kall2',F=>F.kz_on&&F.kz_thread&&!F.ky_oath_done);
  or('kz_elder',F=>F.kz_on&&F.kz_kids&&!F.kz_cord);
  or('kz_ch2r',F=>F.kz_on&&F.kz_cord&&!F.kz_thread);
  for(let i=0;i<4;i++)or('kr_tell'+i,F=>F.ky_rimu&&!F['kr_ep'+(i+1)])}
const KQT=[
  ['kv_leufu','2,2',F=>F.ky_pe&&!F.kv_low],
  ['kw_kellu','24,3',F=>F.ky_nawel&&!F.kw_f1],['kw_kellu','8,10',F=>F.ky_nawel&&!F.kw_f2],['kw_kellu','28,11',F=>F.ky_nawel&&!F.kw_f3],
  ['kw_pewen','30,3',F=>F.kw_shep&&!F.kw_an1],['kw_pewen','4,12',F=>F.kw_shep&&!F.kw_an2],['kw_pewen','24,12',F=>F.kw_shep&&!F.kw_an3],
  ['kr_kuru','8,4',F=>F.ky_rimu1_done&&!F.ky_rimu2_done&&!F.kr_echo1],['kr_kuru','28,12',F=>F.ky_rimu1_done&&!F.ky_rimu2_done&&!F.kr_echo2],['kr_kuru','12,12',F=>F.ky_rimu1_done&&!F.ky_rimu2_done&&!F.kr_echo3],
  ['kr_pewen','15,11',F=>F.kr_pin0&&!F.kr_asked],
  ['kr_pewen','7,4',F=>F.kr_asked&&!F.kr_pinon_done&&!F.kr_c1],['kr_pewen','25,5',F=>F.kr_asked&&!F.kr_pinon_done&&!F.kr_c2],['kr_pewen','30,10',F=>F.kr_asked&&!F.kr_pinon_done&&!F.kr_c3],
  ['kr_kuyfi','15,6',F=>F.kr_follow&&!F.mys5],['kr_kuyfi','8,6',F=>F.mys5&&!F.kr_pewen_done]];
function kyArrowAt(c,X,Y,side){c.save();c.translate(Math.round(X),Math.round(Y));c.lineWidth=1.5;c.strokeStyle=side?'#2a0e44':'#3a1a08';c.fillStyle=side?'#c896ff':'#ffd34a';
  c.beginPath();c.moveTo(-5,-7);c.lineTo(5,-7);c.lineTo(5,-2);c.lineTo(8,-2);c.lineTo(0,7);c.lineTo(-8,-2);c.lineTo(-5,-2);c.closePath();c.stroke();c.fill();
  c.fillStyle=side?'#f0dcff':'#fff2c0';c.fillRect(-1,-6,2,6);c.restore()}
/* who in a map has an arrow now: 'g' (story), 's' (optional) or '' */
function kyMapMark(id){const m=MAPS[id];if(!m)return '';const F=S.flags;let r='';
  for(const e of (m.ents||[])){if(!e.id||(e.req&&!F[e.req])||!kyMainMarked(e.id))continue;if(!KQS.has(e.id))return 'g';r='s'}
  for(const q of KQT)if(q[0]===id&&q[2](F))return 'g';return r}
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){_dm.apply(this,arguments);if(!S||!S.flags||!M)return;const F=S.flags,bob=Math.round(Math.abs(Math.sin(frame/9))*4);
  for(const q of KQT){if(q[0]!==CUR||!q[2](F))continue;const [x,y]=q[1].split(',').map(Number);if(grid[y]&&grid[y][x]===M.floor)continue;
    kyArrowAt(c,x*T-cx+8,y*T-cy+VY-21-bob,false)}
  for(const k in (M.doors||{})){const D=M.doors[k];if(!D||!D.to||(D.req&&!F[D.req]))continue;const mk=kyMapMark(D.to);if(!mk)continue;
    const [x,y]=k.split(',').map(Number);kyArrowAt(c,x*T-cx+8,y*T-cy+VY-23-bob,mk==='s')}}}
/* the gold path down stairs: the stairs of a map count as one more way to the next map */
function kyStairsAt(id){const m=MAPS[id];if(!m||!m.stairs||!m.stairs.to)return null;
  const find=rows=>{for(let y=0;y<(rows||[]).length;y++){const r=rows[y],x=(r&&r.join?r.join(''):String(r)).indexOf('S');if(x>=0)return x+','+y}return null};
  return (id===CUR&&typeof grid!=='undefined'&&find(grid))||find(m.rows)||(typeof KYROWS!=='undefined'&&(find(KYROWS[id+'_low'])||find(KYROWS[id])))||null}
function kyRoute(to){if(CUR===to)return null;const F=S.flags,prev={[CUR]:null},q=[CUR];
  while(q.length){const id=q.shift();if(id===to)break;const m=MAPS[id];if(!m)continue;
    for(const d in (m.edges||{})){const t=m.edges[d].to;if(t&&MAPS[t]&&!(t in prev)){prev[t]={from:id,dir:d};q.push(t)}}
    for(const k in (m.doors||{})){const t=m.doors[k].to;if(t&&MAPS[t]&&!(t in prev)){prev[t]={from:id,door:k};q.push(t)}}
    const st=m.stairs&&m.stairs.to;if(st&&MAPS[st]&&!(st in prev)&&!(m.stairs.req&&!F[m.stairs.req])){const s=kyStairsAt(id);if(s){prev[st]={from:id,door:s};q.push(st)}}}
  if(!(to in prev))return null;let t=to;while(prev[t]&&prev[t].from!==CUR)t=prev[t].from;return prev[t]?Object.assign({to:t},prev[t]):null}
guideNext=function(){if(!GUIDE)return null;if(CUR===GUIDE.map)return GUIDE.dir?{dir:GUIDE.dir}:null;return kyRoute(GUIDE.map)};
kyBfsStep=function(to){return kyRoute(to)};

/* ============================================================
   Dec 21 (Brandon: "the fox thing is really confusing and hard to follow and keep track of. Let's fix that.")
   The hunter's fox (Pire lelfün): read three tracks, find the den, go back to the hunter.
   Before: three small prints hidden among the snow, a den you had to stand on and dig with no sign of where, and a Küdaw
   line that never changed. Now:
   - Once the hunter asks you, a trail of fox prints runs over the snow from him to the next track, so you just follow it.
     Each track you read lengthens the trail to the next one; after the third it leads to the den.
   - Each track to read, and then the den, has a purple arrow over it. The den is drawn as a dark hole dug in the snow
     beside the bush (moved off the bush, where the bush's drawing hid it), and you open it by stepping on it or by
     pressing A next to it.
   - The Küdaw line says the step you are on: talk to the hunter; follow the prints (n of 3); find the den; go back to him.
   ============================================================ */
const KFOX_PTS=[[20,3],[23,2],[27,3]],KFOX_DEN=[29,3],KFOX_HUNT=[14,7];
(function(){const m=MAPS.k_lelfun;if(!m)return;m.digs=Object.assign({},m.digs||{});delete m.digs['29,2'];m.digs[KFOX_DEN.join(',')]={what:'kq_den',req:'kq_track3'}})();
function kfoxRead(i){return !!S.flags['pick:k_lelfun:'+KFOX_PTS[i].join(',')]}
function kfoxStep(){const F=S.flags;if(!F.liwen)return 0;if(!F.kq_track_ask)return 1;if(F.kq_hunt_done)return 5;if(F.kq_den)return 4;if(F.kq_track3)return 3;return 2}
function kfoxNext(){for(let i=0;i<3;i++)if(!kfoxRead(i))return KFOX_PTS[i];return KFOX_DEN}
/* the trail: a walkable path over the snow from the hunter through the tracks read so far to the next goal */
const KFOX={key:'',path:[]};
function kfoxPath(a,b){const ok=(x,y)=>x>=0&&y>=0&&x<M.w&&y<M.h&&(WALK.has(grid[y][x])||grid[y][x]==='"'||grid[y][x]==='x'),prev=new Map(),q=[a],k=p=>p[0]+','+p[1];prev.set(k(a),null);
  while(q.length){const p=q.shift();if(p[0]===b[0]&&p[1]===b[1])break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[p[0]+dx,p[1]+dy];if(prev.has(k(n))||!ok(n[0],n[1]))continue;prev.set(k(n),p);q.push(n)}}
  if(!prev.has(k(b)))return [];const out=[];let p=b;while(p){out.push(p);p=prev.get(k(p))}return out.reverse()}
function kfoxTrail(){const F=S.flags,key=[F.kq_track_ask,F.kq_track,F.kq_track3,F.kq_den].join('|');if(KFOX.key===key)return KFOX.path;KFOX.key=key;
  const stops=[KFOX_HUNT];for(let i=0;i<3;i++){stops.push(KFOX_PTS[i]);if(!kfoxRead(i))break}if(F.kq_track3)stops.push(KFOX_DEN);
  let path=[];for(let i=0;i+1<stops.length;i++){const seg=kfoxPath(stops[i],stops[i+1]);path=path.concat(i?seg.slice(1):seg)}return KFOX.path=path}
function kfoxDrawTrail(c,cx,cy){try{
  if(CUR!=='k_lelfun')return;const st=kfoxStep();if(st<2||st>3)return;
  const path=kfoxTrail();c.save();
  for(let i=1;i<path.length-1;i++){const [x,y]=path[i],[px,py]=path[i-1],[nx,ny]=path[i+1],dx=Math.sign(nx-px),dy=Math.sign(ny-py),X=x*T-cx+8,Y=y*T-cy+VY+8;
    const ox=dy?3:0,oy=dx?2:0,s=i%2?1:-1;   // alternate left and right paws along the way
    for(const [ax,ay] of [[X+ox*s-dx*3,Y+oy*s-dy*3],[X-ox*s+dx*3,Y-oy*s+dy*3]]){const px=Math.round(ax),py=Math.round(ay),col='rgba(52,62,98,.85)';
      // a paw: a pad and three toes ahead of it, pointing the way the fox went
      c.fillStyle=col;c.fillRect(px-2,py-1,4,3);
      if(dx){c.fillRect(px+dx*3-(dx<0?1:0),py-2,1,1);c.fillRect(px+dx*3-(dx<0?1:0),py,1,1);c.fillRect(px+dx*3+(dx>0?1:-2),py-1,1,1)}
      else{c.fillRect(px-2,py+dy*3-(dy<0?0:0)-(dy<0?1:-1),1,1);c.fillRect(px+1,py+dy*3-(dy<0?1:-1),1,1);c.fillRect(px-1+(0),py+dy*4-(dy<0?1:-1),2,1)}
      c.fillStyle='rgba(255,255,255,.5)';c.fillRect(px-2,py+2,4,1)}}
  // the den: a dark hole dug in the snow
  if(st===3){const X=KFOX_DEN[0]*T-cx,Y=KFOX_DEN[1]*T-cy+VY;ell(c,X+8,Y+11,7,4,'rgba(240,246,255,.9)');ell(c,X+8,Y+11,5,3,'#2a2430');ell(c,X+8,Y+10,3,1.5,'#141018');
    for(const [sx,sy] of [[2,6],[13,7],[4,14],[12,14]])R(c,X+sx,Y+sy,2,1,'rgba(255,255,255,.85)')}
  c.restore()}catch(e){}}
/* purple arrows over the next track and the den */
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){kfoxDrawTrail(c,cx,cy);_dm.apply(this,arguments);try{
  if(CUR!=='k_lelfun'||typeof kyArrowAt!=='function')return;const st=kfoxStep();if(st<2||st>3)return;const bob=Math.round(Math.abs(Math.sin(frame/9))*4);
  for(let i=0;i<3;i++){if(kfoxRead(i))continue;const [x,y]=KFOX_PTS[i];kyArrowAt(c,x*T-cx+8,y*T-cy+VY-18-bob,true)}
  if(st===3){const [x,y]=KFOX_DEN;kyArrowAt(c,x*T-cx+8,y*T-cy+VY-18-bob,true)}}catch(e){}}}
/* the den opens by stepping on it, or with A from next to it */
function kfoxDenHere(x,y){const F=S.flags;return CUR==='k_lelfun'&&F.kq_track3&&!F.kq_den&&x===KFOX_DEN[0]&&y===KFOX_DEN[1]}
{const _os=onStep;onStep=function(){if(mode==='map'&&!active&&kfoxDenHere(P.x,P.y))return digFind(KFOX_DEN.join(','),{what:'kq_den'});return _os.apply(this,arguments)}}
{const _it=interact;interact=function(){if(mode==='map'&&!active&&CUR==='k_lelfun'){const [dx,dy]=DV[P.dir];if(kfoxDenHere(P.x+dx,P.y+dy))return digFind(KFOX_DEN.join(','),{what:'kq_den'})}return _it.apply(this,arguments)}}
/* the Küdaw line follows the step you are on */
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments);try{const st=kfoxStep();if(!st||st===5)return ls;const F=S.flags;
  const txt={1:['El cazador de Pire lelfün sigue a un zorro ladrón: habla con él.','The hunter on Pire lelfün is after a thieving fox: talk to him.'],
    2:['Sigue las huellas del zorro en la nieve, desde el cazador hacia el este ('+(F.kq_track||0)+' de 3 leídas). Las flechas moradas marcan la siguiente.','Follow the fox\'s prints in the snow, from the hunter eastward ('+(F.kq_track||0)+' of 3 read). The purple arrows mark the next one.'],
    3:['Las huellas terminan en una madriguera junto al matorral del noreste: písala para abrirla.','The prints end at a den by the bush in the north-east: step on it to open it.'],
    4:['Encontraste la madriguera. Vuelve con el cazador.','You found the den. Go back to the hunter.']}[st];
  const q=QL.find(x=>x.t==='Ngürü');if(q){q.es=txt[0];q.en=txt[1]}
  const l=ls.find(x=>/Ngürü$/.test(x.m||''));if(l){l.es=txt[0];l.en=txt[1]}}catch(e){}return ls}}

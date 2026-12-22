/* Dec 19 (Brandon): "Make Liwen and the player both visible when walking on the overworld."
   Once Liwen has joined you (S.flags.liwen) she walks one step behind you on every map, in the tile you just left, at your pace.
   She is drawn like any villager (look 'liwen') but takes up no room: nothing bumps into her, talks to her or fights her.
   Where the story puts Liwen on the map herself (a scene with her), the follower stays away so there are never two of her. */
/* Dec 19 (2): where Liwen says she stays behind (M.solo: the ice lake, the dark forest) she does not follow */
const KYF={id:'ky_fol',kind:'npc',look:'liwen',fem:1,fol:1,fixed:1,x:0,y:0,fx:0,fy:0,ox:0,oy:0,dir:'down',mv:false,map:null};
function kyFolOn(){return !!(S&&S.flags&&S.flags.liwen&&M&&mode==='map'&&!M.noFollow&&!M.solo&&!ents.some(e=>e!==KYF&&e.id!=='ky_liwen'&&e.look==='liwen'))}
KYF.talk=()=>kyLiwenTalk();
function kyFolPlace(){const back={up:[0,1],down:[0,-1],left:[1,0],right:[-1,0]}[P.dir||'down']||[0,1];
  const cand=[back,[0,1],[0,-1],[1,0],[-1,0]];let x=P.x,y=P.y;
  for(const [dx,dy] of cand){const nx=P.x+dx,ny=P.y+dy;if(nx>=0&&ny>=0&&nx<M.w&&ny<M.h&&walk(nx,ny)&&!entAt(nx,ny)){x=nx;y=ny;break}}
  Object.assign(KYF,{x,y,ox:x,oy:y,fx:x,fy:y,mv:false,map:CUR,dir:P.dir||'down'})}
/* she takes no room */
{entAt=function(x,y,skip){const e=ents.find(e=>e!==skip&&!e.fol&&e.x===x&&e.y===y);return e}}
{const _ns=npcStep;npcStep=function(e){if(e&&e.fol)return;return _ns.apply(this,arguments)}}
/* each step you take (walking, sliding on ice, being pushed), she takes the tile you just left. Dec 19 (2): this is read from where the
   hero is each frame, not from the walk command, so a slide over ice moves her tile by tile too instead of jumping */
function kyFolTrack(){const lp=KYF.lp;if(!lp){KYF.lp=[P.x,P.y];return}
  if(lp[0]===P.x&&lp[1]===P.y)return;const d=Math.abs(lp[0]-P.x)+Math.abs(lp[1]-P.y);KYF.lp=[P.x,P.y];
  if(d>1)return kyFolPlace();
  KYF.ox=KYF.x;KYF.oy=KYF.y;if(Math.abs(KYF.x-lp[0])+Math.abs(KYF.y-lp[1])>1){KYF.ox=lp[0];KYF.oy=lp[1]}
  KYF.x=lp[0];KYF.y=lp[1];const dx=KYF.x-KYF.ox,dy=KYF.y-KYF.oy;if(dx||dy)KYF.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}
{const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);
  try{const on=kyFolOn(),i=ents.indexOf(KYF);
    if(!on){if(i>=0)ents.splice(i,1);KYF.map=null;return r}
    if(i<0||KYF.map!==CUR){if(i<0)ents.push(KYF);kyFolPlace();KYF.lp=[P.x,P.y]}
    kyFolTrack();
    {const j=ents.findIndex(e=>e.id==='ky_liwen');if(j>=0)ents.splice(j,1)}   // the Liwen who waited in the lof now walks with you
    if(Math.abs(KYF.x-P.x)+Math.abs(KYF.y-P.y)>2&&!P.moving){kyFolPlace();KYF.lp=[P.x,P.y]}   // the hero was moved by a scene or a warp
    if(P.moving&&(KYF.ox!==KYF.x||KYF.oy!==KYF.y)){KYF.fx=KYF.ox+(KYF.x-KYF.ox)*P.t;KYF.fy=KYF.oy+(KYF.y-KYF.oy)*P.t;KYF.mv=true}
    else{KYF.fx=KYF.x;KYF.fy=KYF.y;KYF.ox=KYF.x;KYF.oy=KYF.y;KYF.mv=false}
  }catch(e){}
  return r}}
/* facing her and pressing A talks to her, as the Liwen who stood in the lof did */
{const _it=interact;interact=function(){if(ents.includes(KYF)&&!active){const [dx,dy]=DV[P.dir]||[0,0];
  if(KYF.x===P.x+dx&&KYF.y===P.y+dy&&!ents.some(e=>e!==KYF&&e.x===KYF.x&&e.y===KYF.y)){KYF.dir=OPP[P.dir];sfx('ok');TALKER=KYF;return KYF.talk()}}
  return _it.apply(this,arguments)}}

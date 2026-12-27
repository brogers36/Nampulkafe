/* ============================================================
   ÑAMPULKAFE · THE OPEN WORLD (Dec 22, Brandon: "To avoid repetition, let's make this an open world game, open map game like
   Petu Mongeleiñ"). One Wallmapu, walked in three times: kuyfi (the past), fantepu (now) and the future. The ten halves of the
   oaths lie on it and can be looked for in any order. The land is the same; the time changes the way: snow in the passes, bridges
   that are not built yet, a river that has dried up, a forest that has been cut. To get past something, change the time.
     maps       nw_k, nw_f, nw_z (src/namworldrows.js, made by tools/nam_world.py, which also checks that every place is reachable)
     cracks     eight cracks in time, the same places in the three times: step on one to change the time, or go back to the road
     halves     NW_HALF: where and when each half is; the ones not built yet can be found, heard, and wait
     the ground is painted in squares of 8 x 8 tiles as you come near them, so the map can be this big
   Map: V, the Mapu button or the menu. Every new Mapudungun word here is in docs/review.md.
   ============================================================ */
const NWE={k:{id:'nw_k',m:'Kuyfi',es:'hace mucho tiempo',en:'long ago'},f:{id:'nw_f',m:'Fantepu',es:'en estos tiempos',en:'nowadays'},z:{id:'nw_z',m:'Küpakalechi antü',es:'los días que vienen',en:'the days to come'}};
const NWID={nw_k:'k',nw_f:'f',nw_z:'z'},nwEra=()=>NWID[CUR]||null,NWP=NWPTS.P,NWR=NWPTS.RIFT;
const NWNAME={vin:['Viña del Mar','Viña del Mar','Viña del Mar'],con:['Concepción','Concepción','Concepción'],pew:['Pewen mapu','la tierra del pewen','the land of the pewen'],wheat:['Kachilla lelfün','los trigales','the wheat fields'],
  kim:['Chillkatuwe ruka','la escuela','the school'],tem:['Temuko','Temuco','Temuco'],laf:['Lafken mapu','la costa','the coast'],wil:['Willi mapu','la tierra del sur','the land of the south'],pue:['Puel mapu','al otro lado de la cordillera','across the mountains']};
/* the ten halves: oath, half, place, time, its story (built) */
const NW_HALF=[{k:'ulk',h:1,p:'pew',e:'k',built:1},{k:'nut',h:1,p:'wheat',e:'k',built:1},{k:'kim',h:1,p:'kim',e:'k'},{k:'win',h:1,p:'con',e:'f'},{k:'tuk',h:1,p:'wil',e:'f'},
  {k:'ulk',h:2,p:'pue',e:'f'},{k:'nut',h:2,p:'tem',e:'z'},{k:'kim',h:2,p:'kim',e:'z'},{k:'win',h:2,p:'con',e:'z'},{k:'tuk',h:2,p:'vin',e:'z'}];
const nwO=H=>NM_OATHS.find(O=>O.k===H.k),nwDone=H=>nmHas(H.k,H.h),nwKnown=i=>!!S.flags['nw_h'+i];
const NWLV={get(){return Math.max(2,Math.min(8,(S&&S.lvl)||2))}};
Object.defineProperty(REGLV,'nmw',{enumerable:true,configurable:true,get:NWLV.get});   // the wekufü out in the world keep up with you
SONGSET.nmw={battle:'nmBattle',boss:'nmOath'};

/* ---------- colours of the land, by zone and time ---------- */
Object.assign(PALS,{
  nw_n:{G0:'#5a4a1a',G1:'#8a7a2c',G2:'#aa9a3e',G3:'#d2c266',GY:'#b8a448',GL:'#e0d080',GM:'#c0ac54',D1:'#8a6236',D2:'#a87e48',D3:'#c8a064',FR:'#d84830',FY:'#f8e048',FW:'#fff8e0'},
  nw_lf:{G0:'#2a4a24',G1:'#446c34',G2:'#5e8a46',G3:'#93b26c',GY:'#6a9450',GL:'#a4bc80',GM:'#7e9c60',D1:'#585860',D2:'#6c6c74',D3:'#84848c'},
  nw_u:{G0:'#3a5a34',G1:'#567a48',G2:'#6c8e5a',G3:'#96ae7c',D1:'#55555e',D2:'#686872',D3:'#80808a',S0:'#7a7a80',S1:'#9a9aa2',S2:'#b2b2ba',S3:'#c8c8d0'},
  nw_cf:{G0:'#2e4438',G1:'#46604e',G2:'#607a64',G3:'#8ea68c',D1:'#5c5c62',D2:'#707076',D3:'#8a8a90'},
  nw_zl:{G0:'#262a3a',G1:'#3a4254',G2:'#4e5a68',G3:'#7a8a8e',GY:'#5a6670',GL:'#8a9a9c',GM:'#6a7880',S0:'#4c4854',S1:'#6c6670',S2:'#847c84',S3:'#a49ca0',D1:'#2e2c3a',D2:'#3e3c4c',D3:'#565468',FR:'#e058c8',FY:'#58e0e8',FW:'#c8c8e8'},
  nw_zn:{G0:'#4a3630',G1:'#6a4e40',G2:'#846450',G3:'#aa8a70',GY:'#947058',S0:'#5c4c46',S1:'#7e6a5e',S2:'#988272',S3:'#b8a290',D1:'#2e2c3a',D2:'#3e3c4c',D3:'#565468',FR:'#e058c8',FY:'#e8b058',FW:'#d8c8c0'},
  nw_zc:{G0:'#303440',G1:'#484e5a',G2:'#626872',G3:'#8e949a',S0:'#5a5c66',S1:'#7a7c86',S2:'#92949c',S3:'#b0b2b8',D1:'#2e2c3a',D2:'#3e3c4c',D3:'#565468',FR:'#e058c8',FY:'#58e0e8',FW:'#d8d8e8'},
  nw_zw:{G0:'#142c34',G1:'#22444a',G2:'#325a5c',G3:'#5a8480',S0:'#4c4854',S1:'#6c6670',S2:'#847c84',S3:'#a49ca0',D1:'#2e2c3a',D2:'#3e3c4c',D3:'#565468',FR:'#e058c8',FY:'#58e0e8',FW:'#c8e8e8'}});
const NWPAL={k:{l:null,n:'nw_n',c:'pewenche',p:'puelmapu',w:'williche',u:null},f:{l:'nw_lf',n:'nw_n',c:'nw_cf',p:'puelmapu',w:'williche',u:'nw_u'},z:{l:'nw_zl',n:'nw_zn',c:'nw_zc',p:'salar',w:'nw_zw',u:'nw_zl'}};
function nwZone(x,y,e){x=x<0?0:x>99?99:x;y=y<0?0:y>91?91:y;if(e!=='k')for(const k of ['con','tem','vin']){const p=NWP[k];if(x>=p[0]-10&&x<=p[0]+13&&y>=p[1]-8&&y<=p[1]+10)return 'u'}return NWZONE[y][x]}

/* ---------- the maps ---------- */
const nwAt=(k,dx,dy)=>({x:NWP[k][0]+(dx||0),y:NWP[k][1]+(dy||0)});
const NWFOE={k:{c:[['n1ul','n1nuk'],['n1wem'],['n1chi','n1nuk'],['n1ul','n1ul']],n:[['n2esp'],['n2esp','n2esp'],['n1chi','n2esp']],l:[['n2esp','n2nie'],['n2nie'],['n1chi','n1chi']],w:[['n2nie','n2nie'],['n1chi','n2nie']],p:[['n1chi','n2esp'],['n2esp','n2esp']]},
  f:{c:[['n2tim','n2nie'],['n1wem']],n:[['n2tim'],['n2esp','n2tim']],l:[['n2tim','n2tim'],['n2nie','n2tim']],w:[['n2nie','n2nie'],['n2tim']],p:[['n2tim','n2esp'],['n2tim']],u:[['n2tim','n2tim'],['n2tim']]},
  z:{c:[['n2pan','n1nuk'],['n2pan']],n:[['n2pan','n2esp'],['n2pan']],l:[['n2pan','n2pan'],['n2pan','n2nie']],w:[['n2pan','n2nie'],['n2nie','n2nie']],p:[['n2pan'],['n2pan','n2pan']],u:[['n2pan','n2pan'],['n2pan','n2tim'],['n2tim','n2pan','n2tim']]}};
const NWBG={k:{c:'mount',n:'field',l:'field',w:'forest',p:'pampa'},f:{c:'mount',n:'field',l:'field',w:'forest',p:'pampa',u:'waria'},z:{c:'mount',n:'pampa',l:'forest',w:'forest',p:'pampa',u:'waria'}};
/* what each hidden place holds: [text es, en, what it does] */
const NW_LOOT=[['En el lecho seco del río quedó una caja de lata: 60 ngülliw y un lawen.','In the dry bed of the river a tin box was left behind: 60 ngülliw and a lawen.',()=>{S.gold+=60;S.items.lawen=(S.items.lawen||0)+1}],
  ['Bajo los árboles, un küpüco de cuero: tres lawen.','Under the trees, a leather bundle: three lawen.',()=>{S.items.lawen=(S.items.lawen||0)+3}],
  ['Entre las rocas, donde antes había nieve: 80 ngülliw.','Among the rocks, where there used to be snow: 80 ngülliw.',()=>{S.gold+=80}],
  ['El bosque ya no está, y lo que guardaba, sí: tres kofke y dos lawen.','The forest is gone, and what it kept is still here: three kofke and two lawen.',()=>{S.items.kofke=(S.items.kofke||0)+3;S.items.lawen=(S.items.lawen||0)+2}],
  ['En un hueco de la piedra: 100 ngülliw.','In a hollow of the stone: 100 ngülliw.',()=>{S.gold+=100}],
  ['Una olla de greda tapada con cera: tres kofke y 40 ngülliw.','A clay pot sealed with wax: three kofke and 40 ngülliw.',()=>{S.gold+=40;S.items.kofke=(S.items.kofke||0)+3}],
  ['La nieve se fue para siempre y dejó esto al aire: dos lawen y 70 ngülliw.','The snow left for good and laid this bare: two lawen and 70 ngülliw.',()=>{S.gold+=70;S.items.lawen=(S.items.lawen||0)+2}],
  ['Un cofrecito entre raíces: 120 ngülliw.','A little chest among roots: 120 ngülliw.',()=>{S.gold+=120}]];
{const _oc=openChest;openChest=function(x,y,what){const m=/^nw(\d)$/.exec(what||'');if(!m)return _oc.apply(this,arguments);const L0=NW_LOOT[+m[1]];setTileFlag(x,y);sfx('pick');L0[2]();S.flags['nw_loot'+m[1]]=1;persist();const n=NW_LOOT.filter((l,i)=>S.flags['nw_loot'+i]).length;
  return say([N(L0[0],L0[1]),N('Lugares escondidos en el tiempo: '+n+' de 8.'+(n===8?' Los encontraste todos. (+1 piwke)':''),'Places hidden in time: '+n+' of 8.'+(n===8?' You found them all. (+1 heart)':''))],()=>{if(n===8)gainPiwke([])})}}
for(const e of 'kfz'){const rows=NWROWS[e],chests={},ents=[],doors={};
  NWPTS.POCK.forEach((p,i)=>{if(p[2]===e)chests[p[0]+','+p[1]]='nw'+i});
  /* the wekufü: one group every so often, never near a place or a crack */
  const far=(x,y)=>[...Object.values(NWP),...Object.values(NWR)].every(p=>Math.max(Math.abs(p[0]-x),Math.abs(p[1]-y))>5);
  for(let by=0;by<9;by++)for(let bx=1;bx<10;bx++){if(h2(bx,by,e.charCodeAt(0))<.36)continue;
    for(let t=0;t<12;t++){const x=bx*10+Math.floor(h2(bx,by,t*7+e.charCodeAt(0))*10),y=by*10+1+Math.floor(h2(bx,by,t*7+3+e.charCodeAt(0))*9);if(!rows[y]||!',.='.includes(rows[y][x])||!far(x,y))continue;
      const z=nwZone(x,y,e),L0=NWFOE[e][z]||NWFOE[e].l;ents.push({kind:'enemy',x,y,party:L0[Math.floor(h2(x,y,77)*L0.length)],bg:NWBG[e][z]||'field'});break}}
  KYROWS[NWE[e].id]=rows;kyMap(NWE[e].id,{});
  const m=MAPS[NWE[e].id];Object.assign(m,{rows,w:rows[0].length,h:rows.length,world:e,region:'nmw',floor:',',bg:'field',trees:'lafken',song:e==='k'?'nmWk':e==='f'?'nmWf':'nmWz',name:'Wallmapu · '+NWE[e].m,
    g:{es:NWE[e].es,en:NWE[e].en},edges:{},doors,signs:{},chests,ents,enter:{}})}
MAPS.nw_k.enter[NWP.pew[0]+','+(NWP.pew[1]+1)]={to:'n1_winkul',x:2,y:8,dir:'right',m:'Pire lof'};

/* ---------- building it: no picture of the whole map, only its objects ---------- */
const NWC={ch:new Map(),q:[],job:null,cur:null},NWCV={};
function nwCopy(orig,key,mk2){const k='nw:'+key;if(NWCV[k])return NWCV[k];const [cv0,c]=mk(orig.width,orig.height);c.drawImage(orig,0,0);cv0._hd2=mk2;return NWCV[k]=cv0}
function nwTree(x,y,e){const v=Math.floor(h2(x,y,2)*3),z=nwZone(x,y,e);let st=z==='c'?'pewen':z==='w'?(h2(x,y,3)<.6?'mawida':'koyam'):z==='n'?'koyam':(h2(x,y,3)<.55?'koyam':'lafken');
  if(e==='f'&&z==='l'&&vnoise(x*16,y*16,120,9)>.55)st='mawida';   // the pine plantations of now, all of one kind
  const sfxs=e==='k'&&z==='c'?'@pukem':e==='z'&&st==='koyam'?'@future':e==='z'&&st!=='pewen'?(st='koyam','@future'):'';
  const o=treeCanvas(v,st),k='tree_'+st+'_'+v;return nwCopy(o,k+sfxs,()=>kyLandIm(k+sfxs)||kyLandIm(k)||(NWCV[k+'q']=NWCV[k+'q']||sc2xCv(o)))}
function nwHouse(bw,bh,x,y,e){const o=buildingCanvas(bw,bh,x*17+y*5+7,{});if(e!=='z')return o;const k='nw:h'+bw+bh+x+','+y;if(NWCV[k])return NWCV[k];
  const [a,ac]=mk(o.width,o.height);const s=sc2xCv(o),[b,bc]=mk(s.width,s.height);bc.drawImage(s,0,0);bc.globalCompositeOperation='source-atop';bc.fillStyle='rgba(18,14,52,.66)';bc.fillRect(0,0,b.width,b.height);
  for(let j=6;j<b.height-14;j+=7)for(let i=6;i<b.width-6;i+=7)if(h2(i+x,j+y,71)<.3){bc.fillStyle=['#58e8f0','#f060d0','#f8d878'][Math.floor(h2(i,j+x,72)*3)];bc.fillRect(i,j,3,3)}
  bc.fillStyle=h2(x,y,73)<.5?'#f060d0':'#58e8f0';bc.fillRect(4,3,b.width-8,2);ac.drawImage(b,0,0,a.width,a.height);a._hd2=()=>b;return NWCV[k]=a}
{const _bl=buildLayers;buildLayers=function(){if(!(M&&M.world))return _bl.apply(this,arguments);
  const e=M.world;GT=grid.map((r,y)=>r.map((c,x)=>{const c0=nwZone(x,y,e)==='c'&&e==='k';if(c0&&!'~=b'.includes(c))return '.';if(c==='"'||c==='W')return ',';
    if('T#RhFCl'.includes(c)){let a=0,b=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const q=(grid[y+j]||[])[x+i];if(q==='.')a++;else if(q===','||q==='T'||q==='"')b++}return a>b?'.':','}return gtype(c)}));   // under a tree, a rock or a house, the ground around it
  waterBodies();WD=GT.map(r=>r.map(g=>g==='~'?99:0));
  for(let it=0;it<9;it++)for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(!WD[y][x])continue;let m=WD[y][x];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const r=WD[y+dy],n=r&&r[x+dx]!==undefined?r[x+dx]:6;if(n+1<m)m=n+1}WD[y][x]=Math.min(m,99)}
  const [d0]=mk(1,1);LAYERS=[d0,d0,d0];PROPS=[];RUKAS=[];
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x];
    if(ch==='T'){const tc=nwTree(x,y,e);PROPS.push({y:y+.9,cvs:tc,dx:x*T+8-(tc.width>>1),dy:y*T+16-tc.height+(y===0?6:0),sh:[x*T+8,y*T+14,7,2]})}
    else if(ch==='#'){const v=Math.floor(h2(x,y,2)*2),o=rockCanvas(v),snow=e==='k'&&nwZone(x,y,e)==='c';PROPS.push({y:y+.8,cvs:snow?nwCopy(o,'rock'+v+'s',()=>kyLandIm('rock_'+v+'@pukem')||kyLandIm('rock_'+v)):o,dx:x*T,dy:y*T+2,sh:[x*T+8,y*T+14,7,2]})}
    else if(ch==='l')PROPS.push({y:y+.9,cvs:lampCanvas(),dx:x*T+3,dy:y*T-18,sh:[x*T+8,y*T+15,4,2],lamp:1});
    else if((ch==='R'||ch==='h')&&(x===0||grid[y][x-1]!==ch)&&(y===0||grid[y-1][x]!==ch)){let bw=0,bh=0;while(x+bw<M.w&&grid[y][x+bw]===ch)bw++;while(y+bh<M.h&&grid[y+bh][x]===ch)bh++;
      if(ch==='h'){const bc=nwHouse(bw,bh,x,y,e);PROPS.push({y:y+bh-.1,cvs:bc,dx:x*T+bw*8-Math.round(bc.width/2),dy:y*T+bh*16-bc.height+2,sh:[x*T+bw*8,y*T+bh*16-1,bw*8,2]})}
      else{const rk=rukaCanvas(bw,bh),snow=e==='k'&&nwZone(x,y,e)==='c',cv1=snow?nwCopy(rk.cvs,'ruka'+bw+bh+'s',()=>kyLandIm('ruka_'+bw+'x'+bh+'@pukem')||kyLandIm('ruka_'+bw+'x'+bh)||kyLandIm('ruka_3x2@pukem')):rk.cvs;
        PROPS.push({y:y+bh-.1,cvs:cv1,dx:x*T-rk.ox,dy:y*T-rk.oy,sh:[x*T+bw*8+3,y*T+bh*16-1,bw*8+2,3]});RUKAS.push([x*T+rk.smoke[0],y*T+rk.smoke[1]])}}}
  if(NWC.cur!==CUR){NWC.ch.clear();NWC.cur=CUR}NWC.q=[];NWC.job=null}}

/* ---------- the ground, in squares ---------- */
const NWS=8,NWPX=NWS*T*2;let NWTX=null;
function nwTex(){if(NWTX)return NWTX;const o={};for(const k of ['water_0','water_1','water_2','field_grown']){const i=kymaIm(k);if(!i)return null;const [,c]=mk(i.width,i.height);c.drawImage(i,0,0);o[k]={w:i.width,h:i.height,d:c.getImageData(0,0,i.width,i.height).data}}return NWTX=o}
function nwPal(z,e){Object.assign(PL,PL0);const p=PALS[NWPAL[e][z]];if(p)for(const k in p)PL[k]=C3(p[k])}
/* one square; step 8 is the quick sketch shown while the fine one is being painted */
function* nwPaint(cx,cy,step){const e=M.world,X0=cx*NWPX,Y0=cy*NWPX,N0=NWPX/step,[cv0,c]=mk(N0,N0),id=c.createImageData(N0,N0),d=id.data,wat=[],tx=nwTex();
  const zs=new Set();for(let y=-1;y<=NWS;y++)for(let x=-1;x<=NWS;x++)zs.add(nwZone(cx*NWS+x,cy*NWS+y,e));const many=zs.size>1;let g=null;
  const mw=M.w*T,mh=M.h*T;
  for(const z of zs){for(let v=0;v<N0;v++){nwPal(z,e);GS=step===1?2:1;try{for(let u=0;u<N0;u++){const gx=(X0+u*step)/2+(step===1?-.25:0),gy=(Y0+v*step)/2+(step===1?-.25:0);if(gx>=mw||gy>=mh||gx<0||gy<0)continue;
        /* everything is looked up a few pixels off, along a slow noise: no border on this map is a straight line of tiles */
        let ox=0,oy=0;if(step===1){ox=Math.round((vnoise(gx,gy,13,81)-.5)*9);oy=Math.round((vnoise(gx,gy,13,82)-.5)*9)}
        const wx=Math.max(0,Math.min(mw-1,gx+ox)),wy=Math.max(0,Math.min(mh-1,gy+oy));
        if(many&&nwZone(Math.floor((gx+(vnoise(gx,gy,26,83)-.5)*30)/T),Math.floor((gy+(vnoise(gx,gy,26,84)-.5)*30)/T),e)!==z)continue;
        const i=(v*N0+u)*4,tX=wx>>4,tY=wy>>4;let col;
        if(tx&&grid[tY][tX]==='W'){const q=tx.field_grown,s=(((Y0+v*step)%q.h)*q.w+((X0+u*step)%q.w))*4;col=[q.d[s],q.d[s+1],q.d[s+2]]}
        else{const br=GT[tY][tX]==='b'||GT[gy<0?0:gy>>4][gx<0?0:gx>>4]==='b';col=br?gpix(Math.max(0,gx),Math.max(0,gy),0):gpix(wx,wy,0);
          if(!br&&GT[tY][tX]==='~'&&(col[2]>col[0]+18&&col[2]>=col[1]-10))wat.push(i)}
        d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}}finally{GS=1;applyPal()}if(step===1&&v%6===5)yield}}
  const fr=[cv0];
  if(tx&&wat.length&&step===1){for(let f=0;f<3;f++){const q=tx['water_'+f],[cf,cc]=f?mk(N0,N0):[cv0,c];const dd=new ImageData(new Uint8ClampedArray(d),N0,N0),D=dd.data;
      for(const i of wat){const p=i>>2,u=p%N0,v=(p/N0)|0,s=(((Y0+v)%q.h)*q.w+((X0+u)%q.w))*4;if(e==='z'){D[i]=q.d[s]*.55+26;D[i+1]=q.d[s+1]*.55+18;D[i+2]=q.d[s+2]*.6+20}else{D[i]=q.d[s];D[i+1]=q.d[s+1];D[i+2]=q.d[s+2]}}
      cc.putImageData(dd,0,0);nwBush(cc,cx,cy,e);fr[f]=cf;yield}}
  else{c.putImageData(id,0,0);if(step===1)nwBush(c,cx,cy,e)}
  return fr}
function nwBush(c,cx,cy,e){for(let y=-1;y<=NWS;y++)for(let x=-1;x<=NWS;x++){const X=cx*NWS+x,Y=cy*NWS+y;if(!grid[Y]||grid[Y][X]!=='"')continue;const s=e==='k'&&nwZone(X,Y,e)==='c'?'w':e==='z'?'a':'s',im=kymaIm('bush_'+s+'_'+Math.floor(h2(X,Y,31)*3));if(!im)continue;
  const bx=x*32+16,by=y*32+33;c.save();c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(bx,by-3,15,4,0,0,6.283);c.fill();c.restore();c.drawImage(im,Math.round(bx-im.width/2),by-im.height)}}
function nwRun(g){let r;do r=g.next();while(!r.done);return r.value}
function nwGround(c,cx,cy,wf){const S0=NWS*T,x0=Math.floor(Math.max(0,cx)/S0),y0=Math.floor(Math.max(0,cy)/S0),x1=Math.floor(Math.min(M.w*T-1,cx+LW)/S0),y1=Math.floor(Math.min(M.h*T-1,cy+VH)/S0);
  const want=[];
  for(let y=y0-1;y<=y1+1;y++)for(let x=x0-1;x<=x1+1;x++){if(x<0||y<0||x*NWS>=M.w||y*NWS>=M.h)continue;const vis=x>=x0&&x<=x1&&y>=y0&&y<=y1,k=x+','+y;let q=NWC.ch.get(k);
    if(!q){if(!vis){want.push([5,x,y]);continue}q={f:nwRun(nwPaint(x,y,8)),fine:0};NWC.ch.set(k,q)}
    q.t=frame;if(!q.fine)want.push([vis?Math.hypot((x+.5)*S0-cx-LW/2,(y+.5)*S0-cy-VH/2)/S0:5,x,y]);
    if(vis){const im=q.f[q.f.length>1?wf:0];c.drawImage(im,x*S0-cx,VY+y*S0-cy,S0,S0)}}
  if(!NWC.job&&want.length&&nwTex()){want.sort((a,b)=>a[0]-b[0]);const [,x,y]=want[0];NWC.job={k:x+','+y,g:nwPaint(x,y,1),cur:CUR}}
  if(NWC.job){if(NWC.job.cur!==CUR)NWC.job=null;else{const t0=performance.now(),lim=active||!P.moving?9:5;let r;try{do r=NWC.job.g.next();while(!r.done&&performance.now()-t0<lim);if(r.done){NWC.ch.set(NWC.job.k,{f:r.value,fine:1,t:frame});NWC.job=null}}catch(err){console.error('nwPaint',err);NWC.ch.set(NWC.job.k,Object.assign(NWC.ch.get(NWC.job.k)||{f:[mk(1,1)[0]]},{fine:1}));NWC.job=null}}}
  if(NWC.ch.size>44){let old=null,ot=1e12;for(const [k,q] of NWC.ch)if((q.t||0)<ot){ot=q.t||0;old=k}if(ot<frame-30)NWC.ch.delete(old)}}

/* ---------- the light of each time ---------- */
{const _et=kyEraTint;kyEraTint=function(c){if(!(M&&M.world))return _et.apply(this,arguments);if(mode==='battle')return;
  if(M.world==='z'){c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(110,70,170,.22)';c.fillRect(0,0,LW,LH);c.restore()}
  else if(M.world==='k'){c.save();c.globalCompositeOperation='soft-light';c.fillStyle='rgba(255,214,150,.22)';c.fillRect(0,0,LW,LH);c.restore()}}}
{const _wk=wxKey;wxKey=function(){if(M&&M.world)return M.world!=='z'&&S&&P&&nwZone(P.x,P.y,M.world)==='c'?'mount':null;return _wk.apply(this,arguments)}}
{const _ws=wxSpawn;wxSpawn=function(){if(M&&M.world)return;return _ws.apply(this,arguments)}}
{const _sb=startBattle;startBattle=function(p,o){if(M&&M.world){o=Object.assign({},o||{});if(!o.bg)o.bg=NWBG[M.world][nwZone(P.x,P.y,M.world)]||'field'}return _sb.call(this,p,o)}}

/* the backdrops of the future: the same fields under a violet night */
{const C={};let last=null;const tint=(c,w,h)=>{c.save();c.globalCompositeOperation='multiply';c.fillStyle='#6a58a8';c.fillRect(0,0,w,h);c.globalCompositeOperation='screen';const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(20,10,60,.5)');g.addColorStop(.55,'rgba(170,50,150,.35)');g.addColorStop(1,'rgba(20,20,50,.2)');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore()};
  const _b=buildBG;buildBG=function(area){const cv0=_b.apply(this,arguments);if(!(cv0&&M&&M.world==='z'))return cv0;const hd=cv0._hd2&&cv0._hd2(),k=area+(hd?'H':'')+cv0.width;if(C[k]&&C[k]._src===cv0)return C[k];
    const [o,c]=mk(cv0.width,cv0.height);c.drawImage(cv0,0,0);tint(c,o.width,o.height);o._src=cv0;if(hd){const [o2,c2]=mk(hd.width,hd.height);c2.drawImage(hd,0,0);tint(c2,o2.width,o2.height);o._hd2=()=>o2}return C[k]=o};
  const _s2=startBattle;startBattle=function(){const w=M&&M.world||null;if(w!==last){last=w;for(const k in BG)delete BG[k]}return _s2.apply(this,arguments)}}

/* ---------- the cracks in time ---------- */
const nwRiftAt=(x,y)=>Object.keys(NWR).find(k=>NWR[k][0]===x&&NWR[k][1]===y);
function nwRift(k){const e=nwEra(),F=S.flags;if(!e||active)return;sfx('ok');
  const go=()=>choose({m:NWNAME[k][0]+' · '+NWE[e].m,es:'La grieta zumba. ¿A qué tiempo?',en:'The crack hums. To which time?'},
    ['k','f','z'].filter(t=>t!==e).map(t=>({m:NWE[t].m,g:S.gloss==='en'?NWE[t].en:NWE[t].es,v:t})).concat([{m:'Tripantu rüpü',g:S.gloss==='en'?'the road of the years':'el camino de los años',v:'hub'},{m:'Mülekayan faw',g:S.gloss==='en'?'I will stay here':'me quedo aquí',v:0}]),v=>{
      if(!v)return;if(v==='hub')return nwShift(()=>loadMap('nm_rupu',16,8));F.nw_shift=(F.nw_shift||0)+1;const [x,y]=NWR[k];nwShift(()=>{loadMap(NWE[v].id,x,y);S.save={map:CUR,x,y};persist()})},true);
  if(!F.nw_rift1){F.nw_rift1=1;persist();return say([DOGN('Kallfütrewa pone una pata en la grieta y el suelo se ablanda como agua. Del otro lado está este mismo lugar, en otro tiempo.','Kallfütrewa puts a paw on the crack and the ground goes soft like water. On the other side is this very place, in another time.'),
    N('La tierra es una sola. Lo que cambia es el camino: un puente que todavía no hacen, una nieve que ya se derritió, un bosque que ya cortaron. Si algo te cierra el paso, prueba en otro tiempo.','The land is one. What changes is the way: a bridge not built yet, a snow that has melted, a forest that has been cut. If something blocks your way, try another time.')],go)}
  go()}
/* the short crossing: the ground opens in a ring of blue fire and the other time comes through (the long journey is for the rings) */
function nwShift(go){const old=document.createElement('canvas');old.width=cv.width;old.height=cv.height;const oc=old.getContext('2d');oc.drawImage(cv,0,0);const r=cv.getBoundingClientRect(),pr=cv.parentElement.getBoundingClientRect(),ov=document.createElement('canvas');ov.width=LW;ov.height=LH;
  const sx=(P.fx*T-CAM.x+8),sy=(P.fy*T-CAM.y+VY+8);ov.style.cssText='position:absolute;z-index:8;pointer-events:none;image-rendering:pixelated;left:'+(r.left-pr.left)+'px;top:'+(r.top-pr.top)+'px;width:'+r.width+'px;height:'+r.height+'px';cv.parentElement.appendChild(ov);
  const c=ov.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(old,0,0,LW,LH);const act0=active;active=active||{kind:'shift',a(){},b(){}};sfx('swirl');fade=0;let t0=0,done=0;
  setTimeout(()=>{if(active&&active.kind==='shift')active=null;try{go()}catch(e){console.error(e)}fade=0;active={kind:'shift',a(){},b(){}};
    const step=t=>{if(!t0)t0=t;const k=Math.min(1,(t-t0)/1100),R0=Math.hypot(LW,LH)*k*k*(1.4-.4*k),cx=P.x*T-CAM.x+8||sx,cy=P.y*T-CAM.y+VY+8||sy;c.globalCompositeOperation='source-over';c.clearRect(0,0,LW,LH);c.drawImage(old,0,0,LW,LH);
      c.globalCompositeOperation='destination-out';c.beginPath();for(let a=0;a<=64;a++){const th=a/64*6.283,q=R0+Math.sin(th*7+t/90)*4+Math.sin(th*13-t/60)*2;c.lineTo(sx+(cx-sx)*k+Math.cos(th)*q,sy+(cy-sy)*k+Math.sin(th)*q)}c.fill();c.globalCompositeOperation='lighter';
      for(let a=0;a<90;a++){const th=a/90*6.283+t/900,q=R0+Math.sin(th*7+t/90)*4+(h2(a,(t/50)|0,5)-.3)*12;c.fillStyle=a%3?'rgba(80,170,255,'+(1-k*.7)+')':'rgba(210,245,255,'+(1-k*.7)+')';c.fillRect(Math.round(sx+(cx-sx)*k+Math.cos(th)*q),Math.round(sy+(cy-sy)*k+Math.sin(th)*q),2,2)}
      if(k<1)requestAnimationFrame(step);else if(!done){done=1;ov.remove();if(active&&active.kind==='shift')active=null}};requestAnimationFrame(step);setTimeout(()=>{if(!done){done=1;ov.remove();if(active&&active.kind==='shift')active=null}},2600)},60)}

/* ---------- walking: cracks, ways in, and what the dog smells ---------- */
{const _os=onStep;onStep=function(){if(!(M&&M.world))return _os.apply(this,arguments);const x=P.x,y=P.y,k=nwRiftAt(x,y);nwSeen();
  const E=M.enter[x+','+y];if(E){sfx('door');if(CUR==='nw_k'&&E.to==='n1_winkul'&&!S.flags.nm_c1_in){S.flags.nm_c1_in=1;persist()}loadMap(E.to,E.x,E.y);P.dir=E.dir||P.dir;if(E.to==='n1_winkul'&&!S.flags.nm_c1_arr)setTimeout(nmC1Arrive,600);return}
  if(k)return nwRift(k);nwNear();return _os.apply(this,arguments)}}
const nwFineP=(k,e)=>k==='wil'&&e==='f'?[36,84]:NWP[k];
function nwNear(){const e=nwEra(),F=S.flags;
  for(const k in NWP){const d=Math.max(Math.abs(P.x-NWP[k][0]),Math.abs(P.y-NWP[k][1]));if(d<=7){if(S.nwAt!==k){S.nwAt=k;F['nw_p_'+k]=1;showBanner(NWNAME[k][0],S.gloss==='en'?NWNAME[k][2]:NWNAME[k][1])}break}else if(S.nwAt===k&&d>10)S.nwAt=null}
  for(let i=0;i<NW_HALF.length;i++){const H=NW_HALF[i];if(H.e!==e||nwKnown(i)||nwDone(H))continue;const p=NWP[H.p];if(Math.max(Math.abs(P.x-p[0]),Math.abs(P.y-p[1]))>5)continue;F['nw_h'+i]=1;persist();if(H.built){if(H.k==='nut')nkSmell();return}
    const O=nwO(H);sfx('lvl');return say([DOGN('Kallfütrewa se para en seco. La llama del lomo se le pone alta y blanca: aquí hay una mitad de un juramento.','Kallfütrewa stops dead. The flame on his back rises tall and white: there is half of an oath here.'),
      L('',nmHalfLine(O,H.h),'La oyes apenas, detrás de una puerta que no se abre todavía. «'+O.es+'...»','You can barely hear it, behind a door that does not open yet. "'+O.en+'..."'),
      N('Kallfütrewa se acuerda del olor, y el lugar queda en tu mapa. (Esta historia todavía no está hecha.)','Kallfütrewa remembers the smell, and the place stays on your map. (This story is not built yet.)')])}}

/* ---------- where to: Kallfütrewa points to the half you choose ---------- */
function nwTrack(){let i=S.nwT;if(i==null||nwDone(NW_HALF[i])){i=NW_HALF.findIndex(H=>H.built&&!nwDone(H));if(i<0)i=NW_HALF.findIndex((H,j)=>!nwDone(H)&&!nwKnown(j));if(i<0)return null}return i}
function nwTarget(){if(!nmOn()||!S.flags.nm_dog)return null;const i=nwTrack();if(i==null)return null;const H=NW_HALF[i];let p=H.k==='ulk'&&H.h===1?[NWP.pew[0],NWP.pew[1]+1]:NWP[H.p];if(H.k==='nut'&&H.h===1)p=nkWhere()||p;return {i,H,e:H.e,x:p[0],y:p[1]}}
function nwAim(){const t=nwTarget(),e=nwEra();if(!t||!e)return null;if(t.e===e)return t;
  let b=null,bd=1e9;for(const k in NWR){const d=Math.hypot(NWR[k][0]-P.x,NWR[k][1]-P.y)+.6*Math.hypot(NWR[k][0]-t.x,NWR[k][1]-t.y);if(d<bd){bd=d;b=k}}return {x:NWR[b][0],y:NWR[b][1],rift:b,to:t.e,i:t.i,H:t.H}}
function nwLabel(c,t,X,Y){c.save();c.font='bold 8px ui-monospace,Menlo,monospace';const w=c.measureText(t).width;c.fillStyle='rgba(16,10,30,.72)';c.fillRect(Math.round(X-w/2-3),Y-7,w+6,10);c.fillStyle='#fff2c8';c.textAlign='center';c.fillText(t,X,Y+1);c.restore()}
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){try{if(M&&M.world){
    for(const k in NWR){const X=NWR[k][0]*T-cx+8,Y=NWR[k][1]*T-cy+VY+8;if(X<-30||X>LW+30||Y<-30||Y>LH+30)continue;const p=.5+.5*Math.sin(frame/16+NWR[k][0]);
      c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X,Y,1,X,Y,22);g.addColorStop(0,'rgba(170,140,255,'+(.5+.25*p)+')');g.addColorStop(1,'rgba(110,90,255,0)');c.fillStyle=g;c.fillRect(X-22,Y-22,44,44);c.restore();
      c.strokeStyle='#e8e0ff';c.lineWidth=1.5;c.beginPath();const J=[[-9,2],[-5,-1],[-3,2],[0,-3],[2,1],[5,-2],[9,1]];J.forEach((q,i)=>c[i?'lineTo':'moveTo'](X+q[0],Y+q[1]));c.stroke();
      for(let i=0;i<5;i++){const a=((frame+i*23)%90)/90;c.fillStyle='rgba(190,170,255,'+(1-a)+')';c.fillRect(Math.round(X-8+i*4),Math.round(Y-a*22),1,2)}}
    for(const k in M.enter){const [x,y]=k.split(',').map(Number),X=x*T-cx+8,Y=y*T-cy+VY+8;if(X<-20||X>LW+20||Y<-20||Y>LH+20)continue;const p=.5+.5*Math.sin(frame/14);c.strokeStyle='rgba(255,226,130,'+(.5+.5*p)+')';c.lineWidth=2;c.beginPath();c.ellipse(X,Y+3,9+p*2,4+p,0,0,6.283);c.stroke();nwLabel(c,M.enter[k].m,X,Y-20)}
    const a=nwAim();if(a){const X=a.x*T-cx+8,Y=a.y*T-cy+VY+8,on=X>14&&X<LW-14&&Y>20&&Y<LH-14,p=(Math.sin(frame/7)+1)/2;
      if(on){if(a.rift){c.strokeStyle='rgba(255,222,120,'+(.45+.5*p)+')';c.lineWidth=2;c.beginPath();c.arc(X,Y,13+4*p,0,6.283);c.stroke();nwLabel(c,'→ '+NWE[a.to].m,X,Y-20)}}
      else{const an=Math.atan2(Y-LH/2,X-LW/2),r=Math.min((LW/2-16)/Math.abs(Math.cos(an)||1e-6),(LH/2-22)/Math.abs(Math.sin(an)||1e-6));c.save();c.translate(LW/2+Math.cos(an)*r,LH/2+Math.sin(an)*r);c.rotate(an);c.scale(1+.12*p,1+.12*p);c.beginPath();c.moveTo(9,0);c.lineTo(-5,-7);c.lineTo(-2,0);c.lineTo(-5,7);c.closePath();c.fillStyle=a.rift?'#c8a8ff':'#8fd8ff';c.strokeStyle='rgba(20,14,40,.9)';c.lineWidth=2;c.stroke();c.fill();c.restore()}}
  }}catch(e){}return _dm.apply(this,arguments)}}
{const _gt=guideTarget;guideTarget=function(){if(nmOn()&&M&&(M.world||CUR==='nm_rupu'&&S.flags.nm_dog))return null;return _gt.apply(this,arguments)}}
const NWDIR=['al este','al sureste','al sur','al suroeste','al oeste','al noroeste','al norte','al noreste'],NWDIRE=['to the east','to the southeast','to the south','to the southwest','to the west','to the northwest','to the north','to the northeast'];
function nwHintLine(){const a=nwAim();if(!a)return N('Kallfütrewa levanta el hocico y no huele nada nuevo. Lo que ya encontraste espera su historia.','Kallfütrewa lifts his nose and smells nothing new. What you have already found is waiting for its story.');
  const O=nwO(a.H),d=(Math.round(Math.atan2(a.y-P.y,a.x-P.x)/(Math.PI/4))+8)%8;
  return a.rift?N('Kallfütrewa busca «'+O.o+'». El olor viene de otro tiempo: '+NWE[a.to].m+' ('+NWE[a.to].es+'). La grieta más cercana está '+NWDIR[d]+'.','Kallfütrewa is after "'+O.o+'". The smell comes from another time: '+NWE[a.to].m+' ('+NWE[a.to].en+'). The nearest crack is '+NWDIRE[d]+'.')
    :N('Kallfütrewa busca «'+O.o+'». Huele '+NWDIR[d]+' y mueve la cola: es en este tiempo.','Kallfütrewa is after "'+O.o+'". He smells '+NWDIRE[d]+' and wags his tail: it is in this time.')}
{const _gh=guideHint;guideHint=function(){if(nmOn()&&M&&M.world)return nwHintLine();return _gh.apply(this,arguments)}}
{const _dt=nmDogTalk;nmDogTalk=function(){if(M&&M.world){sfx('ok');return say([nwHintLine(),N('(En el mapa puedes elegir qué mitad busca.)','(On the map you can choose which half he looks for.)')])}return _dt.apply(this,arguments)};NMF.talk=()=>nmDogTalk()}

/* ---------- the rings of the road of the years: each one lets you out where its oath is, in its time ---------- */
nmRingState=function(i){const O=NM_OATHS[i];return {h1:nmHas(O.k,1),h2:nmHas(O.k,2),open:!!S.flags.nm_dog}};
nmRing=function(i){const O=NM_OATHS[i],F=S.flags;if(!F.nm_dog)return say([N('El anillo zumba, pero la luz no te deja pasar. Algo cerca de las piedras respira.','The ring hums, but its light will not let you through. Something near the stones is breathing.')]);
  const j=NW_HALF.findIndex(H=>H.k===O.k&&H.h===1),H=NW_HALF[j];
  choose(L('',O.o,'«'+O.es+'» · '+O.place[1]+' · '+NWE[H.e].es,'"'+O.en+'" · '+O.place[2]+' · '+NWE[H.e].en),
    [{m:'Amuayu',g:S.gloss==='en'?'let\'s go, the two of us (you and Kallfütrewa)':'vamos los dos (tú y Kallfütrewa)',v:1},{m:'Mülekayan faw',g:S.gloss==='en'?'I will stay here':'me quedo aquí',v:0}],v=>{if(!v)return;const [x,y]=NWR[H.p];S.nwT=nmHas(O.k,1)?null:j;
      const go=()=>{loadMap(NWE[H.e].id,x,y);S.save={map:CUR,x,y};persist();};
      if(!F.nw_in&&!F.nm_c1_in&&typeof kyTimeTravel==='function')kyTimeTravel(go);else nwShift(go)},true)};
function nwFirst(){if(active)return setTimeout(nwFirst,400);persist();say([N('No hay pasillos ni puertas: es el mapu entero, abierto. Mar al oeste, cordillera al este, y caminos en medio.','There are no corridors or doors: it is the whole land, open. The sea to the west, the mountains to the east, and paths between them.'),
  KUKU('Fill püle amuaimi.','Vas a andar por todas partes.','You will go everywhere.'),
  N('«Las mitades están regadas por esta tierra, en tres tiempos», canta tu kuku. «De cada juramento oigo el principio; el final se deja oír cuando el principio ya está contestado. Fuera de eso, no hay una primera ni una última. Anda por donde quieras.»','"The halves are scattered over this land, in three times," your kuku sings. "Of each oath I can hear the beginning; its ending lets itself be heard once the beginning has been answered. Apart from that, there is no first and no last. Go wherever you like."'),
  L('','Mapu','Tu mapa: el botón Mapu, a la derecha (o la tecla V). Ahí eliges qué mitad busca Kallfütrewa; la flecha azul es él.','Your map: the Mapu button, on the right (or the V key). There you choose which half Kallfütrewa looks for; the blue arrow is him.'),
  L('','(la luz violeta en el suelo)','Es una grieta en el tiempo: písala para pasar a otro tiempo sin moverte de lugar.','That is a crack in time: step on it to go to another time without leaving the place.')])}
/* Pire winkul opens onto the world, not onto the ring */
{const _ed=edge;edge=function(d){if(CUR==='n1_winkul'&&d==='left'&&nmOn()){if(active)return;sfx('door');return loadMap('nw_k',NWP.pew[0],NWP.pew[1]+2)}return _ed.apply(this,arguments)}}

/* ---------- what you have seen ---------- */
const NWSW=13;function nwSeen(){const e=nwEra();if(!e)return;const c=Math.floor(P.x/8),r=Math.floor(P.y/8);S.nwS=S.nwS||{};let s=S.nwS[e]||'';const a=new Set(s?s.split(' '):[]),n=a.size;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)a.add((c+x)+'.'+(r+y));if(a.size!==n)S.nwS[e]=[...a].join(' ')}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);if(NWID[id]){ents=ents.filter(e=>!e.when||e.when());nwSeen();S.nwAt=null;if(nmOn()&&!S.flags.nw_in){S.flags.nw_in=1;setTimeout(nwFirst,700)}}nwBtn();return r}}

/* ---------- the map: three times, places, halves ---------- */
const NWMM={};function nwMini(e){if(NWMM[e])return NWMM[e];const W=100,H=92,[c0,c]=mk(W*2,H*2),rows=NWROWS[e],C={'~':e==='z'?'#3a3a6a':'#3f78c4','=':e==='k'?'#c49a60':'#8a8a92',b:'#a06a34',W:'#e2be50',R:'#a83c20',h:e==='z'?'#e060d0':'#5a5a70','#':'#7c7c84',F:'#ff7a20'};
  const G0={k:{l:'#5c9a46',n:'#b0a050',c:'#e8f0fa',p:'#cdb068',w:'#3c8450'},f:{l:'#6a9450',n:'#b4a452',c:'#86a088',p:'#cdb068',w:'#3c8450',u:'#a8a8b0'},z:{l:'#56626e',n:'#8c6a56',c:'#6c7280',p:'#c8c094',w:'#3a6264',u:'#484658'}}[e];
  for(let y=0;y<H*2;y++)for(let x=0;x<W*2;x++){const X=x>>1,Y=y>>1,ch=rows[Y][X],z=nwZone(X,Y,e);let col=C[ch]||(ch==='.'&&z!=='c'?'#dccc9a':G0[z]);if(ch==='T')col=z==='c'?(e==='k'?'#7c9a90':'#466a54'):e==='z'?'#3a3a4c':'#2f6034';c.fillStyle=col;c.fillRect(x,y,1,1);if(ch==='T'&&(x+y)&1){c.fillStyle='rgba(0,0,0,.16)';c.fillRect(x,y,1,1)}}
  return NWMM[e]=c0}
{const _oa=openAtlas;openAtlas=function(back){if(!nmOn()||!S.flags.nw_in)return _oa.apply(this,arguments);nwMapOpen(back)}}
let NWOV=null;
function nwMapOpen(back){if(NWOV)return;const en=S.gloss==='en',E0=nwEra()||'k';let e=E0;const d=document.createElement('div');NWOV=d;d.id='nwmap';const pa=active;active={kind:'nwmap'};sfx('ok');
  const close=()=>{if(!NWOV)return;d.remove();NWOV=null;if(active&&active.kind==='nwmap')active=null;removeEventListener('keydown',key,true);if(back)back()};
  const key=ev=>{if(['Escape','v','V','x','X','Backspace'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();close()}else if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();ev.stopPropagation();const o='kfz';e=o[(o.indexOf(e)+(ev.key==='ArrowRight'?1:2))%3];draw()}else ev.stopPropagation()};addEventListener('keydown',key,true);
  const draw=()=>{const sel=nwTrack(),seen=new Set(((S.nwS||{})[e]||'').split(' '));d.innerHTML='';
    const top=document.createElement('div');top.className='nwt';for(const t of 'kfz'){const b=document.createElement('button');b.className=t===e?'on':'';b.innerHTML='<b>'+NWE[t].m+'</b><i>'+(en?NWE[t].en:NWE[t].es)+'</i>';b.onclick=()=>{e=t;sfx('move');draw()};top.appendChild(b)}
    const x=document.createElement('button');x.className='nwx';x.textContent='✕';x.setAttribute('aria-label',en?'Close':'Cerrar');x.onclick=close;top.appendChild(x);d.appendChild(top);
    const body=document.createElement('div');body.className='nwb';const [mc,c]=mk(400,368);c.imageSmoothingEnabled=false;c.drawImage(nwMini(e),0,0,400,368);
    for(let r=0;r<12;r++)for(let q=0;q<13;q++)if(!seen.has(q+'.'+r)){c.fillStyle='rgba(24,18,44,.62)';c.fillRect(q*32,r*32,32,32)}
    for(const k in NWR){const [X,Y]=NWR[k];if(!seen.has(Math.floor(X/8)+'.'+Math.floor(Y/8)))continue;c.fillStyle='#fff';c.fillRect(X*4-3,Y*4-3,9,9);c.fillStyle='#8a5cf0';c.fillRect(X*4-1,Y*4-1,5,5)}
    c.textAlign='center';for(const k in NWP){const [X,Y]=NWP[k],on=S.flags['nw_p_'+k];c.font='bold 13px ui-monospace,Menlo,monospace';const t=on?NWNAME[k][0]:'?',w=c.measureText(t).width,xx=Math.max(w/2+4,Math.min(396-w/2,X*4));c.fillStyle='rgba(16,10,30,.75)';c.fillRect(xx-w/2-3,Y*4+9,w+6,15);c.fillStyle=on?'#fff2c8':'#b8b0d0';c.fillText(t,xx,Y*4+21)}
    NW_HALF.forEach((H,i)=>{if(H.e!==e||!(nwKnown(i)||nwDone(H)||H.built||i===sel))return;const [X,Y]=NWP[H.p];c.save();c.translate(X*4,Y*4-4);c.beginPath();c.arc(0,0,7,H.h===1?Math.PI/2:-Math.PI/2,H.h===1?Math.PI*1.5:Math.PI/2);c.closePath();c.fillStyle=nwDone(H)?'#ffe080':'#8fd8ff';c.strokeStyle='#14102a';c.lineWidth=3;c.stroke();c.fill();if(i===sel){c.strokeStyle='#8fd8ff';c.lineWidth=2;c.beginPath();c.arc(0,0,12,0,6.283);c.stroke()}c.restore()});
    if(e===E0&&nwEra()){const X=P.x*4+2,Y=P.y*4+2;c.fillStyle='#fff';c.beginPath();c.moveTo(X,Y+3);c.lineTo(X-8,Y-13);c.lineTo(X+8,Y-13);c.fill();c.fillStyle='#d02830';c.beginPath();c.moveTo(X,Y);c.lineTo(X-5,Y-11);c.lineTo(X+5,Y-11);c.fill()}
    body.appendChild(mc);const li=document.createElement('div');li.className='nwl';const h=document.createElement('p');h.textContent=en?'Halves · '+nmHalves()+'/10. Choose which one Kallfütrewa looks for:':'Mitades · '+nmHalves()+'/10. Elige cuál busca Kallfütrewa:';li.appendChild(h);
    NW_HALF.forEach((H,i)=>{const O=nwO(H),dn=nwDone(H),vis=dn||H.h===1||nwKnown(i);const b=document.createElement('button');b.disabled=dn||!vis;b.className=(i===sel&&!dn?'on ':'')+(dn?'dn':'');b.innerHTML='<b>'+(vis?O.o+' '+(H.h===1?'◐':'◑'):'? ? ?')+'</b><i>'+(dn?(en?'answered: ':'respondida: ')+O.a:vis?NWNAME[H.p][en?2:1]+' · '+NWE[H.e].m+(H.built?'':(en?' · story to come':' · historia por hacer')):(en?'your kuku cannot hear it yet':'tu kuku todavía no la oye'))+'</i>';b.onclick=()=>{S.nwT=i;e=H.e;persist();sfx('ok');draw()};li.appendChild(b)});
    body.appendChild(li);d.appendChild(body)};
  draw();(document.fullscreenElement||document.body).appendChild(d)}
{const st=document.createElement('style');st.textContent='#nwmap{position:fixed;inset:0;z-index:9000;font-size:clamp(12px,1.9vmin,17px);background:#15102aF2;color:#f4ecd8;display:flex;flex-direction:column;gap:.4em;padding:.6em max(.8em,env(safe-area-inset-left));font-family:ui-monospace,Menlo,monospace;box-sizing:border-box}#nwmap button{font:inherit;color:inherit;background:#2a2248;border:2px solid #5a4c86;border-radius:5px;cursor:pointer;text-align:left;padding:.3em .6em;min-height:2.6em}.nwl button{flex:0 0 auto}#nwmap button.on{border-color:#8fd8ff;background:#2c3c70}#nwmap button.dn{border-color:#caa040;background:#3c3014}#nwmap button:disabled{cursor:default}#nwmap button:disabled:not(.dn){opacity:.55}#nwmap button:focus-visible{outline:2px solid #ffe48a}#nwmap b,#nwmap i{display:block}#nwmap i{font-size:.82em;color:#c8d2f0;font-style:normal}.nwt{display:flex;gap:.4em}.nwt button{flex:1}.nwt .nwx{flex:0 0 3em;text-align:center!important}.nwb{flex:1;min-height:0;display:flex;gap:.8em}.nwb canvas{height:100%;max-width:58%;object-fit:contain;image-rendering:pixelated}.nwl{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:.3em;min-width:0}.nwl p{margin:0 0 .2em}#nwbtn{position:absolute;right:.7em;top:31%;z-index:6;font:bold .78em ui-monospace,Menlo,monospace;padding:.45em .7em;border-radius:5px;border:2px solid #8f7ad0;background:#2a2238c0;color:#d8ccff;cursor:pointer;display:none}@media (orientation:portrait){#nwmap{font-size:14px}.nwb{flex-direction:column}.nwb canvas{width:100%;max-width:100%;height:auto;max-height:52vh}.nwt button{padding:.3em .4em}}@media (max-height:480px){#nwmap{padding-top:.3em;padding-bottom:.3em}.nwt i{display:none!important}}';document.head.appendChild(st);
  const b=document.createElement('button');b.id='nwbtn';b.textContent='◈ Mapu';b.title='Mapu (V)';b.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();if(typeof auInit==='function')auInit();if(mode==='map'&&!active)nwMapOpen()});const host=$('qbox')&&$('qbox').parentElement;if(host)host.appendChild(b);
  addEventListener('keydown',ev=>{if((ev.key==='v'||ev.key==='V')&&!ev.repeat&&mode==='map'&&!active&&nmOn()&&S.flags.nw_in){ev.preventDefault();nwMapOpen()}})}
function nwBtn(){const b=$('nwbtn');if(!b)return;const on=mode==='map'&&S&&S.flags&&nmOn()&&S.flags.nw_in&&(!M||!M.interior||true);b.style.display=on&&!NWOV?'block':'none'}
setInterval(()=>{try{nwBtn();const q=$('qbox'),b=$('nwbtn');if(q&&b&&q.style.visibility)b.style.visibility=q.style.visibility}catch(e){}},300);
NM_TASKS.push(F=>{if(!F.nm_dog)return [];const n=NW_LOOT.filter((l,i)=>F['nw_loot'+i]).length,T0=[];if(!F.nw_in)T0.push(['Wallmapu',0,'Cruza el anillo que quieras, con Kallfütrewa.','Go through any ring you like, with Kallfütrewa.']);if(n)T0.push(['Ellkan · '+n+'/8',n===8,'Lugares cerrados en un tiempo y abiertos en otro.','Places closed in one time and open in another.']);return T0});
NM_GUIDE.unshift(F=>nmOn()&&F.nm_c1_done&&/^n1_/.test(CUR)?{map:'n1_winkul',q:'Wallmapu',es:'Por la loma, al oeste.',en:'By the slope, to the west.'}:undefined);

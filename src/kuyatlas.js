/* ============================================================
   MAPA (Dec 18, Brandon: "the map art needs updating and should also be a temporal map, due to time travel").
   Kewün's map of Wallmapu is replaced in Kuyfi Mapu by a map of TIME: a line of eras along the bottom
   (Kuyfi kuyfi · Pukem · Pewün · Walüng · Rimü · Ellkachi Mapu · Fewla · Ka antü), and above it the land of the era
   chosen, stitched together from the game's own maps by their exits (each map drawn from its own tiles), so it is
   always true to the game. In the four seasons of Kuyfi the land is the same valley: the season chosen is lit and
   the others sleep under its weather. Maps not yet walked stay under fog; the hero, the gold task and the purple
   side task are marked, and a task in another era lights that era's stop on the line.
   ============================================================ */
const KYA_W=400,KYA_H=224;
const KYA_ERAS=[
  {id:'kz',m:'Kuyfi kuyfi',es:'El tiempo de Kallfüray',en:'Kallfüray\'s time',reg:['kuyfi2','deep'],lay:['kuyfi2','deep'],root:'kz_lof'},
  {id:'pukem',m:'Pukem',es:'Kuyfi, hace setenta años · invierno',en:'Kuyfi, seventy years ago · winter',reg:['pukem'],lay:['pukem','pewun','walung','rimu'],root:'k_lof'},
  {id:'pewun',m:'Pewün',es:'Kuyfi · primavera',en:'Kuyfi · spring',reg:['pewun'],lay:['pukem','pewun','walung','rimu'],root:'k_lof'},
  {id:'walung',m:'Walüng',es:'Kuyfi · verano',en:'Kuyfi · summer',reg:['walung'],lay:['pukem','pewun','walung','rimu'],root:'k_lof'},
  {id:'rimu',m:'Rimü',es:'Kuyfi · otoño',en:'Kuyfi · autumn',reg:['rimu'],lay:['pukem','pewun','walung','rimu'],root:'k_lof'},
  {id:'eddy',m:'Ellkachi Mapu',es:'El día robado, que vuelve a empezar',en:'The stolen day, starting over',reg:['eddy'],lay:['eddy'],root:'ed_lof'},
  {id:'fewla',m:'Fewla',es:'Hoy: el lof de tu kuku',en:'Today: your kuku\'s lof',reg:['kpres'],lay:['kpres'],root:'kp_lof'},
  {id:'future',m:'Ka antü',es:'Santiago, en otro tiempo',en:'Santiago, in another time',reg:['future'],lay:['future'],root:'kf_stgo'}];
const KYA_PAL={
  pukem:{'.':'#cfd8e4',',':'#e6edf4','"':'#c4d0da','=':'#b4a68e','_':'#9aa0aa','%':'#5e6676',T:'#2e4a40','~':'#86acd0','#':'#7a5434',R:'#868b94',W:'#c8b070'},
  pewun:{'.':'#a8925e',',':'#6aa84a','"':'#4e8c3a','=':'#c8b07a','_':'#8a8a80','%':'#5a4a36',T:'#245424','~':'#3a7ab8','#':'#7a5434',R:'#7a7a72',W:'#d8c050'},
  walung:{'.':'#c8a868',',':'#b8a848','"':'#9a8a38','=':'#dcc490','_':'#9a9280','%':'#6a5236',T:'#3e5e24','~':'#4a8ac0','#':'#7a5434',R:'#8a8270',W:'#e0c040'},
  rimu:{'.':'#a8804c',',':'#b07a3a','"':'#985e2a','=':'#c8a070','_':'#8a8070','%':'#5a3e2a',T:'#7a3a1a','~':'#4a7aa8','#':'#6a4428',R:'#7a7266',W:'#d0a040'},
  kuyfi2:{'.':'#d8dee8',',':'#eef2f8','"':'#ccd6e0','=':'#b8aa92','_':'#a0a6b0','%':'#646c7c',T:'#34503e','~':'#8eb4d8','#':'#7a5434',R:'#8a8e98',W:'#c8b070'},
  deep:{'.':'#8a8a92',',':'#9a9aa2','"':'#7e7e88','=':'#a8a8b0','_':'#7a7a84','%':'#4a4a54',T:'#5a5a62','~':'#6a7488','#':'#5a5a64',R:'#6a6a74',W:'#9a9a9a'},
  kpres:{'.':'#a89070',',':'#5a9a4a','"':'#4a8a3e','=':'#c4ac80','_':'#8a8a8a','%':'#5a4a3a',T:'#2a5a2e','~':'#3a78b0','#':'#8a5a34',R:'#7c7c78',W:'#d0b048'},
  eddy:{'.':'#9a8ab8',',':'#8a7cb8','"':'#7a6aa8','=':'#b8a8d0','_':'#8a84a0','%':'#4a3a6a',T:'#3a2a5a','~':'#5a6ad0','#':'#6a4a7a',R:'#7a7090',W:'#c0a8e0'},
  future:{'.':'#34344a',',':'#3e3e58','"':'#3a3a52','=':'#5a5a7c','_':'#2c2c3e','%':'#16161f',T:'#1c3e44','~':'#1c3a6a','#':'#4a3a6e',R:'#4a4a5e',W:'#6a5a9a'}};
const KYA_CH={'.':'.',',':',','"':'"','=':'=','_':'_','%':'%','T':'T','F':'T','Y':'T','I':'T','~':'~','v':'~','#':'#','h':'#','R':'R','W':'W','b':'.','f':'='};
const KYA_MINI={};
function kyaOut(id){const m=MAPS[id];return !!(m&&m.rows&&!m.dungeon&&!m.indoor&&!(m.w<=14&&m.h<=9))}
function kyaMini(id){if(KYA_MINI[id])return KYA_MINI[id];const m=MAPS[id],P=KYA_PAL[m.region]||KYA_PAL.kpres,[cv,c]=mk(m.w,m.h),im=c.createImageData(m.w,m.h),d=im.data;
  const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const ch=m.rows[y][x],k=KYA_CH[ch]||(m.floor===','?',':'.'),col=hex(P[k]||P['.']),i=(y*m.w+x)*4,n=((x*7+y*13)%5)-2;
    d[i]=Math.max(0,Math.min(255,col[0]+n*3));d[i+1]=Math.max(0,Math.min(255,col[1]+n*3));d[i+2]=Math.max(0,Math.min(255,col[2]+n*3));d[i+3]=255}
  c.putImageData(im,0,0);return KYA_MINI[id]=cv}
/* the land of an era: its outdoor maps placed on a grid by their exits (each map one cell), from the era's root */
const KYA_LAY={};
function kyaLayout(e){const key=e.lay.join('+');if(KYA_LAY[key])return KYA_LAY[key];
  const ids=Object.keys(MAPS).filter(k=>kyaOut(k)&&e.lay.includes(MAPS[k].region));
  const D={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]},adj={};for(const k of ids)adj[k]=[];
  for(const k of ids){const ed=MAPS[k].edges||{};for(const d in ed){const to=ed[d]&&ed[d].to;if(!to||!adj[to])continue;
    adj[k].push([to,D[d][0],D[d][1]]);adj[to].push([k,-D[d][0],-D[d][1]])}}
  const pos={},used={},place=(k,x,y)=>{let best=null;for(let r=0;r<6&&!best;r++)for(let dy=-r;dy<=r&&!best;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;if(!used[(x+dx)+','+(y+dy)]){best=[x+dx,y+dy];break}}
    pos[k]=best;used[best[0]+','+best[1]]=k};
  const roots=[e.root].concat(ids.filter(k=>k!==e.root));
  for(const r of roots){if(pos[r]||!adj[r])continue;let ox=0;if(Object.keys(pos).length){ox=Math.max(...Object.values(pos).map(p=>p[0]))+2}
    place(r,ox,0);const q=[r];while(q.length){const a=q.shift();for(const [b,dx,dy] of adj[a]){if(pos[b])continue;place(b,pos[a][0]+dx,pos[a][1]+dy);q.push(b)}}}
  const xs=Object.values(pos).map(p=>p[0]),ys=Object.values(pos).map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys);
  for(const k in pos){pos[k]=[pos[k][0]-x0,pos[k][1]-y0]}
  const links=[];for(const a of ids)for(const [b] of adj[a])if(a<b&&pos[a]&&pos[b])links.push([a,b]);
  return KYA_LAY[key]={pos,ids,links,cols:Math.max(...xs)-x0+1,rows:Math.max(...ys)-y0+1}}
/* where a map is on the map of time: an interior or a cave counts as the outdoor map you enter it from */
function kyaHome(id){if(!id||!MAPS[id])return null;if(kyaOut(id))return id;const seen={[id]:1},q=[id];
  const nb=k=>{const m=MAPS[k]||{},o=[];for(const d in m.edges||{}){const t=m.edges[d]&&m.edges[d].to;if(t)o.push(t)}for(const d of Object.values(m.doors||{}))o.push(d.to);if(m.stairs&&m.stairs.to)o.push(m.stairs.to);return o};
  const back={};for(const k in MAPS){for(const t of nb(k)){(back[t]=back[t]||[]).push(k)}}
  while(q.length){const a=q.shift();for(const b of nb(a).concat(back[a]||[])){if(!b||seen[b]||!MAPS[b])continue;if(kyaOut(b))return b;seen[b]=1;q.push(b)}}return null}
function kyaEraOf(id){const h=kyaHome(id),r=h&&MAPS[h].region;if(!r)return -1;const i=KYA_ERAS.findIndex(e=>e.reg.includes(r));return i}
function kyaSeen(id){const F=S.flags||{};return id===CUR||!F._vm||!!F['vm:'+id]}
function openAtlas(back){const en=S.gloss==='en';
  let ov=document.getElementById('atlas');if(!ov){ov=document.createElement('div');ov.id='atlas';document.body.appendChild(ov)}
  ov.innerHTML='<div class="ab"><div class="aw"><canvas width="'+KYA_W*2+'" height="'+KYA_H*2+'"></canvas></div><div class="af"><div class="ai"></div><button class="ax">✕ '+(en?'Close':'Cerrar')+'</button></div></div>';
  const cv=ov.querySelector('canvas'),g=cv.getContext('2d'),info=ov.querySelector('.ai');g.scale(2,2);g.imageSmoothingEnabled=false;
  const here=kyaHome(CUR),hereEra=kyaEraOf(CUR);
  const gold=typeof guideTarget==='function'?(()=>{try{return guideTarget()}catch(e){return null}})():null,purple=typeof kyOptTarget==='function'?(()=>{try{return kyOptTarget()}catch(e){return null}})():null;
  const goldH=gold&&kyaHome(gold.map),purH=purple&&kyaHome(purple.map),goldE=gold?kyaEraOf(gold.map):-1,purE=purple?kyaEraOf(purple.map):-1;
  const eraSeen=KYA_ERAS.map(e=>Object.keys(MAPS).some(k=>kyaOut(k)&&e.reg.includes(MAPS[k].region)&&(k===CUR||!!(S.flags||{})['vm:'+k]))||(!(S.flags||{})._vm&&e.id==='fewla'));
  if(hereEra>=1&&hereEra<=4)for(let i=1;i<hereEra;i++)eraSeen[i]=true;   // the seasons already lived through
  if(hereEra>=0)eraSeen[hereEra]=true;
  let sel=hereEra>=0?hereEra:6,pick=null,t=0,on=true,cells=[];
  const TL={y:196,x0:12,x1:KYA_W-12},stopX=i=>TL.x0+i*(TL.x1-TL.x0)/(KYA_ERAS.length-1);
  const show=()=>{const e=KYA_ERAS[sel];info.innerHTML='<b></b><i></i><div></div>';
    if(pick&&MAPS[pick]){const m=MAPS[pick];info.querySelector('b').textContent=m.name+(pick===here?(en?'  · you are here':'  · estás aquí'):'');info.querySelector('i').textContent=m.g?(en?m.g.en:m.g.es):'';
      info.querySelector('div').textContent=pick===goldH&&gold?'★ '+(en?gold.en:gold.es):pick===purH&&purple?'◆ '+(en?purple.en:purple.es):''}
    else{info.querySelector('b').textContent=eraSeen[sel]?e.m:'?';info.querySelector('i').textContent=eraSeen[sel]?(en?e.en:e.es):(en?'A time you have not reached yet.':'Un tiempo al que todavía no llegas.');
      info.querySelector('div').textContent=goldE===sel&&gold?'★ '+gold.q+' · '+(en?gold.en:gold.es):goldE>=0&&gold?'★ '+(en?'Your task is in ':'Tu tarea está en ')+KYA_ERAS[goldE].m+'.':''}};
  const draw=()=>{if(!on)return;t++;const e=KYA_ERAS[sel];
    // parchment of the era
    const bgc={kz:'#26303e',pukem:'#24303e',pewun:'#1e2e22',walung:'#2e2a1a',rimu:'#2e2216',eddy:'#221a34',fewla:'#1c2a22',future:'#0e0e18'}[e.id];
    g.fillStyle=bgc;g.fillRect(0,0,KYA_W,KYA_H);
    g.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<60;i++){const x=(i*97)%KYA_W,y=(i*53)%190;g.fillRect(x,y,1,1)}
    // title
    g.font='bold 11px ui-monospace,Menlo,monospace';g.textAlign='center';g.fillStyle='#ffe8a0';g.fillText(eraSeen[sel]?e.m:'?',KYA_W/2,13);
    g.font='8px ui-monospace,Menlo,monospace';g.fillStyle='#c8c0d8';g.fillText(eraSeen[sel]?(en?e.en:e.es):'',KYA_W/2,23);
    cells=[];
    if(eraSeen[sel]){const L=kyaLayout(e),aw=KYA_W-20,ah=158,ay=28,asp=2.2,cw=Math.min(aw/L.cols,ah/L.rows*asp),ch=cw/asp,ox=10+(aw-cw*L.cols)/2,oy=ay+(ah-ch*L.rows)/2;
      const cxy=k=>[ox+L.pos[k][0]*cw,oy+L.pos[k][1]*ch];
      // the links between the lands (a gap means a road between them)
      g.strokeStyle='rgba(240,220,170,.55)';g.lineWidth=1;g.setLineDash([2,2]);for(const [a,b] of L.links){const [ax,ay2]=cxy(a),[bx,by]=cxy(b);if(Math.abs(L.pos[a][0]-L.pos[b][0])+Math.abs(L.pos[a][1]-L.pos[b][1])===1)continue;g.beginPath();g.moveTo(ax+cw/2,ay2+ch/2);g.lineTo(bx+cw/2,by+ch/2);g.stroke()}g.setLineDash([]);
      for(const k of L.ids){if(!L.pos[k])continue;const [x,y]=cxy(k),m=MAPS[k],lit=e.reg.includes(m.region),seen=kyaSeen(k);
        const iw=cw-2,ih=Math.min(ch-2,iw*m.h/m.w),ix=x+1,iy=y+1+(ch-2-ih)/2;cells.push([k,ix,iy,iw,ih]);
        if(seen){g.globalAlpha=lit?1:.32;g.drawImage(kyaMini(k),ix,iy,iw,ih);g.globalAlpha=1;
          if(!lit){g.fillStyle={pukem:'rgba(230,240,255,.22)',pewun:'rgba(120,200,110,.12)',walung:'rgba(240,210,120,.12)',rimu:'rgba(220,130,60,.12)'}[m.region]||'rgba(0,0,0,.2)';g.fillRect(ix,iy,iw,ih)}}
        else{g.fillStyle='rgba(210,214,226,'+(.28+.06*Math.sin(t/40+ix))+')';g.fillRect(ix,iy,iw,ih);g.fillStyle='rgba(255,255,255,.5)';g.font='8px sans-serif';g.fillText('?',ix+iw/2,iy+ih/2+3)}
        g.strokeStyle=k===pick?'#ffe8a0':lit?'rgba(20,12,8,.9)':'rgba(20,12,8,.5)';g.lineWidth=k===pick?1.5:1;g.strokeRect(ix+.5,iy+.5,iw-1,ih-1);
        if(seen&&lit&&iw>34){g.font='6px ui-monospace,Menlo,monospace';g.fillStyle='rgba(0,0,0,.55)';const tw=g.measureText(m.name).width;g.fillRect(ix+iw/2-tw/2-2,iy+ih-8,tw+4,8);g.fillStyle='#fff6dc';g.fillText(m.name,ix+iw/2,iy+ih-2)}
        // marks: the task, the side task, you
        if(k===goldH){const s=1+.2*Math.sin(t/8);g.fillStyle='#ffd040';g.font='bold '+Math.round(10*s)+'px sans-serif';g.fillText('★',ix+iw-6,iy+9)}
        if(k===purH){g.fillStyle='#c890ff';g.font='bold 9px sans-serif';g.fillText('◆',ix+6,iy+9)}
        if(k===here){const px=ix+(P.x+.5)/m.w*iw,py=iy+(P.y+.5)/m.h*ih,bob=Math.round(Math.sin(t/7)*1.5);
          g.fillStyle='#c8202a';g.beginPath();g.moveTo(px-3,py-6+bob);g.lineTo(px+3,py-6+bob);g.lineTo(px,py-1+bob);g.fill();g.fillStyle='#fff0d0';g.fillRect(px-.5,py-5+bob,1,1)}}}
    else{g.fillStyle='rgba(210,214,226,.25)';for(let k=0;k<9;k++){const a=k*.7+t/200;g.beginPath();g.ellipse(KYA_W/2+Math.cos(a)*90,110+Math.sin(a*1.3)*40,60,22,0,0,6.283);g.fill()}}
    // the line of time
    g.strokeStyle='#8a7a5a';g.lineWidth=2;g.beginPath();g.moveTo(TL.x0,TL.y);g.lineTo(TL.x1,TL.y);g.stroke();
    KYA_ERAS.forEach((z,i)=>{const x=stopX(i),seen=eraSeen[i];
      g.fillStyle=i===sel?'#ffe8a0':seen?'#c8b890':'#4a4458';g.beginPath();g.arc(x,TL.y,i===sel?5:3.5,0,6.283);g.fill();
      if(i===goldE){g.fillStyle='rgba(255,208,64,'+(.6+.4*Math.sin(t/8))+')';g.font='bold 9px sans-serif';g.fillText('★',x,TL.y-7)}
      else if(i===purE){g.fillStyle='#c890ff';g.font='bold 8px sans-serif';g.fillText('◆',x,TL.y-7)}
      if(i===hereEra){g.fillStyle='#c8202a';g.beginPath();g.moveTo(x-3,TL.y+8);g.lineTo(x+3,TL.y+8);g.lineTo(x,TL.y+4);g.fill()}
      g.font=(i===sel?'bold ':'')+'7px ui-monospace,Menlo,monospace';g.fillStyle=i===sel?'#ffe8a0':seen?'#e8dcc0':'#6a6478';g.fillText(seen?z.m:'?',x,TL.y+17)});
    requestAnimationFrame(draw)};
  const setEra=i=>{if(i<0||i>=KYA_ERAS.length)return;sel=i;pick=null;sfx('move');show()};
  cv.onpointerup=e=>{const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*KYA_W,y=(e.clientY-b.top)/b.height*KYA_H;
    if(y>TL.y-10){let bi=0,bd=1e9;KYA_ERAS.forEach((z,i)=>{const d=Math.abs(stopX(i)-x);if(d<bd){bd=d;bi=i}});return setEra(bi)}
    const c=cells.find(([k,ix,iy,iw,ih])=>x>=ix&&x<=ix+iw&&y>=iy&&y<=iy+ih);if(c&&kyaSeen(c[0])){pick=c[0];sfx('move');show()}};
  const close=()=>{on=false;ov.style.display='none';active=null;sfx('move');back&&back()};
  const ax=ov.querySelector('.ax');ax.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation()});ax.addEventListener('pointerup',e=>{e.preventDefault();e.stopPropagation();close()});
  ov.onpointerdown=e=>{if(e.target===ov){e.preventDefault();close()}};
  active={kind:'atlas',a(){},b(){close()},mv(d){setEra(sel+d)}};
  ov.style.display='flex';show();draw()}

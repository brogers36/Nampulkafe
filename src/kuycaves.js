/* ============================================================
   Dec 20 (Brandon: "The dungeons are all the same… restructure them so they all look unique. They also need to be bigger and have
   more puzzles"; "do the caves in the order the player visits them"): the caves, redrawn.

   Every floor used to be the same 22 x 11 room with three walls in it. Now each floor has its own plan (tools/kuyfi_cave_floors.py,
   checked by tools/kuyfi_caves.py: no traps, every door closes something, the miniboss cannot be walked around) and each cave has
   its own thing, on top of what it already taught (its braziers, talking stone and konew are the same ones, in new places):
     Ifünche   ice: you slide until something stops you        Trufken   ash over embers: step on every tile of a patch, once
     Mangiñ    the flood: a lever drains and fills the cave    Koylatufe arches with a word and a meaning: one of each pair lies
     Lüpümfe   flames, and jars of water to put them out       Fitruñ    smoke: you see only close by, until you open the vents
     Llalliñ   threads: step on one end, come out at the other Awkiñ     echo stones: touch the meanings in the opposite order
   Each cave also has its own rock and its own floor (KC_SKIN). Dens are as they were.
   State: S.flags 'kc:<map>:<x>,<y>' (a flame out, a jar taken, a vent open), 'kc:<map>:b<n>' / ':e<n>' (a patch or echo solved),
   'kc:<map>:w' (drained), 'kcw:<map>' (jars carried). Saves from before the new plans start each cave's doors closed again (kc_v1).
   ============================================================ */
const KC_CH={'#':'%',' ':'%','.':'_','<':'_','^':'_','>':'S','e':'_','M':'_','b':'_',',':'‚','*':'✱','a':'α','w':'ω','l':'λ','T':'π','f':'φ','j':'ψ','v':'ν','t':'θ','x':'ϑ','s':'ε','p':'η','q':'η','r':'η','u':'η','D':'Δ','W':'Ŵ'};
for(const ch of ['‚','α','δ','λ','ψ','τ','θ','ϑ'])WALK.add(ch);
let KCS={last:null,board:-1,from:null,echo:[]};
const KC_THREAD=['#f0f0f0','#f06a6a','#6ab4f0','#f0d060','#8ae08a','#d08af0','#f0a060','#70e0d0','#f08ac0','#b0b0f0'];
function kcBuild(id,sp){const m=MAPS[id];if(!m)return;
  const old={chests:m.chests||{},signs:m.signs||{},konew:m.konew||{},stones:m.stones||{},pz:m.pz,ents:m.ents||[]};
  const roam=old.ents.filter(e=>e.kind==='enemy'&&!e.fixed&&!e.mini&&!e.boss),mini=old.ents.find(e=>e.kind==='enemy'&&e.mini),ents=old.ents.filter(e=>e.kind!=='enemy');
  const kc={skin:sp.skin,smoke:sp.smoke?1:0,warps:{},wcol:{},arch:{},boards:[],bOf:{},echo:[],vents:[],jars:0,alias:{}},rows=[],ch={},sg={},kn={},st={},pzt={};
  let ci=0,si=0,ki=0,hi=0,ei=0;const wp={},ash=[],dd=[],spk=[],wst=[],ar=[],backs=[];
  sp.rows.forEach((r,y)=>{let o='';for(let x=0;x<r.length;x++){const c=r[x],k=x+','+y;let t=KC_CH[c]||c;
    if(c==='<')kc.entry=[x,y];else if(c==='^')kc.up=[x,y];
    else if(c==='C'){const v=sp.chests[ci++];ch[k]=old.chests[v]||v;if(old.chests[v]&&v!==k)kc.alias[k]=v}
    else if(c==='I'){const v=sp.signs[si++];sg[k]=typeof v==='string'?old.signs[v]:[N(v[0],v[1])]}
    else if(c==='K')kn[k]=old.konew[sp.konew[ki++]];
    else if(c==='H')st[k]=old.stones[sp.stones[hi++]];
    else if(c>='1'&&c<='9'){if(sp.pz){pzt[k]=Object.assign({},old.pz.tiles[sp.pz[+c-1]]);t=old.pz.kind}else{(wp[c]=wp[c]||[]).push([x,y]);t='τ'}}
    else if(c==='e'){ents.push({kind:'enemy',x,y,party:roam[ei%roam.length].party.slice()});ei++}
    else if(c==='M'){if(mini)ents.push(Object.assign({},mini,{x,y}))}
    else if(c==='a')ash.push([x,y]);else if(c==='D')dd.push([x,y]);else if(c==='s')spk.push([x,y]);
    else if('pqru'.includes(c))wst.push([x,y,'pqru'.indexOf(c)]);else if(c==='t'||c==='x')ar.push([x,y,c==='t']);else if(c==='b')backs.push([x,y]);
    else if(c==='v')kc.vents.push(k);else if(c==='j')kc.jars++;
    else if(c==='W'&&typeof KQ_WALLS!=='undefined'){const w=KQ_WALLS.find(w=>w.map===id);if(w){w.x=x;w.y=y}}
    o+=t}rows.push(o)});
  const md=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
  for(const d in wp){const [a,b]=wp[d];kc.warps[a[0]+','+a[1]]=b;kc.warps[b[0]+','+b[1]]=a;kc.wcol[a[0]+','+a[1]]=kc.wcol[b[0]+','+b[1]]=KC_THREAD[+d]}
  for(const a of ash){const k=a[0]+','+a[1];if(k in kc.bOf)continue;const b={tiles:[],doors:[]},q=[a];kc.bOf[k]=kc.boards.length;
    while(q.length){const c=q.pop();b.tiles.push(c);for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]){const n=[c[0]+dx,c[1]+dy],nk=n[0]+','+n[1];if(!(nk in kc.bOf)&&ash.some(t=>t[0]===n[0]&&t[1]===n[1])){kc.bOf[nk]=kc.boards.length;q.push(n)}}}
    kc.boards.push(b)}
  spk.forEach((s,i)=>kc.echo.push({sp:s,stones:[],doors:[],words:sp.echo[i]}));
  for(const w of wst){let b=0;spk.forEach((s,i)=>{if(md(w,s)<md(w,spk[b]))b=i});kc.echo[b].stones.push(w)}
  for(const d of dd){let best=null,bd=1e9;kc.boards.forEach(b=>{const v=Math.min(...b.tiles.map(t=>md(d,t)));if(v<bd){bd=v;best=b}});kc.echo.forEach(e=>{const v=md(d,e.sp);if(v<bd){bd=v;best=e}});if(best)best.doors.push(d)}
  {ar.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);let g=-1,k=0,last=null;for(const a of ar){if(!last||last[1]!==a[1]||a[0]-last[0]>2){g++;k=0}const cl=sp.arch[g][k++];
    let bk=kc.entry;if(backs.length){bk=backs[0];for(const b of backs)if(md(a,b)<md(a,bk))bk=b}
    kc.arch[a[0]+','+a[1]]={m:cl[0],es:cl[1],en:cl[2],ok:a[2],back:bk};last=a}}
  for(const k in kc.alias){const [ox,oy]=kc.alias[k].split(',').map(Number),t=rows[oy]&&rows[oy][ox];if(t&&'PCKkLx'.includes(t))delete kc.alias[k]}   // the lists of secrets look for a chest by its old place
  m.rows=rows;m.w=rows[0].length;m.h=rows.length;m.chests=ch;m.signs=sg;m.konew=kn;m.stones=st;m.ents=ents;m.kc=kc;
  if(sp.pz)m.pz=Object.assign({},old.pz,{tiles:pzt});else m.pz=undefined;
  for(const k in MAPS){const n=MAPS[k];if(n===m)continue;const below=!!(m.stairs&&m.stairs.to===k);
    const fix=o=>{if(o&&o.to===id){const p=below?kc.up:kc.entry;o.x=p[0];o.y=p[1]}};
    for(const f of ['edges','doors'])if(n[f])for(const d in n[f])fix(n[f][d]);fix(n.stairs)}}
if(typeof KC_SPEC!=='undefined')for(const id of KC_ORDER){try{kcBuild(id,KC_SPEC[id])}catch(e){console.error('kcBuild',id,e)}}
/* ---------- the dens: the same hall no longer, each its cave's shape (rows 1-7; the way in, the kütral and the wekufü are where they were) ---------- */
const KC_DENS={
  kd_den:['ifun',['%%%%%%*____*%%%%%%','%%%%*________*%%%%','%%%____________%%%','%%_,__________,_%%','%%%____________%%%','%%%%*________*%%%%','%%%%%%______%%%%%%']],
  kt_den:['truf',['%%%%%%%____%%%%%%%','%%%%%________%%%%%','%%%*__________*%%%','%%_____________,%%','%%_,____________%%','%%%*__________*%%%','%%%%%________%%%%%']],
  kv_den:['mang',['%%%~~______~~%%%%%','%%~~~_______~~~%%%','%%~~__________~~%%','%%~____________~%%','%%~~__________~~%%','%%~~~________~~~%%','%%%%~~______~~%%%%']],
  kf_den:['koyl',['%%%%%%%%%%%%%%%%%%','%%%*_*______*_*%%%','%%%____________%%%','%%%*__________*%%%','%%%____________%%%','%%%*_*______*_*%%%','%%%%%%______%%%%%%']],
  kw_den:['lupu',['%%%%%%%____%%%%%%%','%%%%%*______*%%%%%','%%%%____,_____%%%%','%%______________%%','%%%_,_________,%%%','%%%%%*______*%%%%%','%%%%%%______%%%%%%']],
  kw2_den:['fitr',['%%%%%%______%%%%%%','%%%%%*______*%%%%%','%%%%%________%%%%%','%%%%__________%%%%','%%%%%________%%%%%','%%%%%*______*%%%%%','%%%%%%______%%%%%%']],
  kr_den:['llal',['%%%%%*______*%%%%%','%%%%__,____,__%%%%','%%%*__________*%%%','%%%____________%%%','%%%*__________*%%%','%%%%__,____,__%%%%','%%%%%*______*%%%%%']],
  kr2_den:['awki',['%%*__*%%%%%%*__*%%','%%____________,_%%','%%_,____________%%','%%%____________%%%','%%%%__________%%%%','%%%%%*______*%%%%%','%%%%%%______%%%%%%']]};
for(const id in KC_DENS){const m=MAPS[id];if(!m||!m.rows||m.rows.length!==13)continue;const [skin,rs]=KC_DENS[id];
  m.rows=m.rows.map((r,y)=>y>=1&&y<=7?rs[y-1].replace(/\*/g,'✱').replace(/,/g,'‚'):r);
  m.kc={skin,smoke:0,warps:{},wcol:{},arch:{},boards:[],bOf:{},echo:[],vents:[],jars:0,alias:{},entry:[8,9],up:[8,9],den:1}}
if(typeof kyPlaceWalls==='function')kyPlaceWalls();

/* ---------- state ---------- */
const kcKey=(x,y)=>'kc:'+CUR+':'+x+','+y;
function kcWater(){const dr=!!S.flags['kc:'+CUR+':w'];for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const r=M.rows[y][x];if(r==='ω')grid[y][x]=dr?'δ':'ω';else if(r==='λ')grid[y][x]=dr?'γ':'λ'}}
function kcOpen(doors){for(const d of doors)if(grid[d[1]][d[0]]==='Δ')grid[d[1]][d[0]]=M.floor}
function kcApply(){const k=M.kc,F=S.flags;if(!k)return;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const c=grid[y][x];if((c==='φ'||c==='ψ')&&F[kcKey(x,y)])grid[y][x]=M.floor}
  k.boards.forEach((b,i)=>{if(F['kc:'+CUR+':b'+i]){for(const t of b.tiles)grid[t[1]][t[0]]=M.floor;kcOpen(b.doors)}});
  k.echo.forEach((e,i)=>{if(F['kc:'+CUR+':e'+i])kcOpen(e.doors)});
  kcWater();KCS={last:[P.x,P.y],board:-1,from:null,echo:k.echo.map(()=>({n:0,lit:{}}))}}
{const _lm=loadMap;loadMap=function(id,x,y,q){const m=MAPS[id];
  if(m&&m.kc){if(S&&S.flags&&!S.flags.kc_v1){for(const f in S.flags)if(/^(t|pz|gate|kc|kcw):(kd|kt|kv|kf|kw|kr)\d/.test(f))delete S.flags[f];S.flags.kc_v1=1}
    const c=m.rows[y]&&m.rows[y][x];if(!c||!WALK.has(c)||c==='S'){x=m.kc.entry[0];y=m.kc.entry[1]}}
  const r=_lm.call(this,id,x,y,q);if(M&&M.kc)kcApply();return r}}
{const _st=setTileFlag;setTileFlag=function(x,y){const a=M&&M.kc&&M.kc.alias[x+','+y];if(a)S.flags['t:'+CUR+':'+a]=1;return _st.apply(this,arguments)}}
function kcJump(x,y){P.x=x;P.y=y;P.fx=x;P.fy=y;P.ox=x;P.oy=y;P.t=0;P.moving=false;KCS.last=[x,y]}
const KC_D4=[[0,-1],[0,1],[-1,0],[1,0]];
function kcBoardReset(i){for(const t of M.kc.boards[i].tiles)if(grid[t[1]][t[0]]==='β')grid[t[1]][t[0]]='α'}
{const _os=onStep;onStep=function(){const k=M&&M.kc;if(!k||!KCS.last)return _os.apply(this,arguments);
  const prev=KCS.last;KCS.last=[P.x,P.y];
  if(grid[prev[1]]&&grid[prev[1]][prev[0]]==='α'&&(prev[0]!==P.x||prev[1]!==P.y))grid[prev[1]][prev[0]]='β';
  const c=grid[P.y][P.x],key=P.x+','+P.y;
  if(c==='α'){const bi=k.bOf[key],b=k.boards[bi];if(KCS.board!==bi){KCS.board=bi;KCS.from=prev}
    if(!b.tiles.some(t=>grid[t[1]][t[0]]==='α'&&!(t[0]===P.x&&t[1]===P.y))){S.flags['kc:'+CUR+':b'+bi]=1;for(const t of b.tiles)grid[t[1]][t[0]]=M.floor;kcOpen(b.doors);KCS.board=-1;sfx('lvl');persist();
      return say([N('La última ceniza se enciende. Todas las brasas arden un momento juntas, y se apagan: el suelo queda limpio y firme.','The last of the ash catches. Every ember burns together for a moment, and goes out: the floor is left clean and firm.'),N('Cerca se oye correrse una piedra.','Nearby you hear a stone slide away.'),praise()])}
    if(!KC_D4.some(([dx,dy])=>walk(P.x+dx,P.y+dy))){const f=KCS.from;kcBoardReset(bi);grid[P.y][P.x]='α';KCS.board=-1;sfx('bad');if(f)kcJump(f[0],f[1]);
      return say([N('Las brasas te rodean: no queda dónde pisar. Saltas hacia atrás, y la ceniza vuelve a cubrirlo todo.','The embers are all around you: there is nowhere left to step. You jump back, and the ash covers everything again.'),N('Pista: cada baldosa de ceniza aguanta un solo paso. Hay que pisarlas todas, sin volver.','Hint: each tile of ash takes a single step. You have to step on all of them, without going back.')])}
    if(frame%2===0)sfx('move');return}
  if(KCS.board>=0){kcBoardReset(KCS.board);KCS.board=-1}
  if(c==='ψ'){S.flags[kcKey(P.x,P.y)]=1;S.flags['kcw:'+CUR]=(S.flags['kcw:'+CUR]||0)+1;grid[P.y][P.x]=M.floor;sfx('pick');persist();
    return say([L('','Ko','Un cántaro de agua fría. Llevas '+S.flags['kcw:'+CUR]+'. Cada cántaro apaga una llama.','A jar of cold water. You carry '+S.flags['kcw:'+CUR]+'. Each jar puts out one flame.')])}
  if(c==='τ'){const to=k.warps[key];if(to){sfx('door');kcJump(to[0],to[1]);KCFX={t:frame,x:to[0],y:to[1],col:k.wcol[key]}}return}
  if(c==='ϑ'){const a=k.arch[key];sfx('bad');kcJump(a.back[0],a.back[1]);
    return say([L('',a.m,'«'+a.m+'» no quiere decir «'+a.es+'». El arco mentía: el pasillo da una vuelta y te deja donde empezaste.','"'+a.m+'" does not mean "'+a.en+'". The arch was lying: the passage turns around and leaves you where you began.')])}
  if(c==='θ'){const a=k.arch[key];if(!KCS['a'+key]){KCS['a'+key]=1;sfx('ok');return say([L('',a.m,'«'+a.m+'»: '+a.es+'. Este arco decía la verdad.','"'+a.m+'": '+a.en+'. This arch told the truth.')])}return}
  return _os.apply(this,arguments)}}
let KCFX=null;
/* wandering wekufü keep off the ice, the ash, the arches, the threads and the flood's bed: those are yours to work out */
{const _ea=entAt;entAt=function(x,y,skip){if(skip&&skip.kind==='enemy'&&M&&M.kc&&grid[y]&&'αβθϑτψδλi'.includes(grid[y][x]))return skip;return _ea.apply(this,arguments)}}

/* ---------- what you do to the solid things (face them, press A) ---------- */
function kcEchoOf(tx,ty){const k=M.kc;for(let i=0;i<k.echo.length;i++){const e=k.echo[i];if(e.sp[0]===tx&&e.sp[1]===ty)return [i,e,-1];const j=e.stones.findIndex(s=>s[0]===tx&&s[1]===ty);if(j>=0)return [i,e,e.stones[j][2]]}return null}
function kcGl(w){return S.gloss==='en'?w[2]:w[1]}
var TILEX=TILEX||{};
TILEX['π']={act(){const f='kc:'+CUR+':w';if(S.flags[f])delete S.flags[f];else S.flags[f]=1;kcWater();sfx('door');persist();
    say([S.flags[f]?N('Empujas la palanca. Se oye el agua irse por abajo, con un ruido de garganta: la cueva se vacía. Donde había agua queda barro; los troncos que flotaban quedan en el fondo.','You push the lever. You hear the water going out below, with a sound like a throat: the cave empties. Where there was water there is mud; the logs that floated lie at the bottom.')
      :N('Tiras de la palanca. El agua vuelve a subir: los canales se llenan y los troncos flotan otra vez.','You pull the lever. The water rises again: the channels fill and the logs float once more.')])}};
TILEX['φ']={act(tx,ty){const f='kcw:'+CUR,n=S.flags[f]||0;
    if(!n){sfx('bad');return say([L('','Kütral','Una llama que sale del suelo y no se apaga sola. Quema demasiado para pasar. Hace falta agua.','A flame that comes out of the ground and does not go out by itself. It burns too much to pass. It needs water.')])}
    S.flags[f]=n-1;S.flags[kcKey(tx,ty)]=1;grid[ty][tx]=M.floor;sfx('door');persist();
    say([L('','Ko!','Vacías un cántaro sobre la llama. Chilla, echa vapor y se apaga. Te quedan '+(n-1)+'.','You empty a jar over the flame. It hisses, steams and goes out. You have '+(n-1)+' left.')])}};
TILEX['ν']={act(tx,ty){const k=M.kc,f=kcKey(tx,ty);
    if(S.flags[f])return say([N('La chimenea está abierta. El humo sube por ella.','The vent is open. The smoke rises through it.')]);
    S.flags[f]=1;sfx('door');persist();const left=k.vents.filter(v=>!S.flags['kc:'+CUR+':'+v]).length;
    say([N('Una laja tapa un agujero en el techo. La corres con las dos manos, y el humo empieza a salir por ahí.','A slab covers a hole in the roof. You push it aside with both hands, and the smoke begins to go out that way.'),
      left?N('Se ve un poco más lejos. Quedan '+left+' chimeneas tapadas en este piso.','You can see a little further. '+left+' covered vents are left on this floor.'):N('Era la última: el humo se va del todo, y el piso entero queda a la vista.','It was the last one: the smoke clears altogether, and the whole floor can be seen.')])}};
TILEX['ε']={act(tx,ty){const q=kcEchoOf(tx,ty);if(!q)return;const [i,e]=q;
    if(S.flags['kc:'+CUR+':e'+i])return say([L('Kura',e.words.map(w=>w[0]).join('... ')+'...','La piedra repite sus palabras, tranquila.','The stone repeats its words, at peace.')]);
    KCS.echo[i]={n:0,lit:{}};
    say([L('Kura',e.words.map(w=>w[0]).join('... ')+'...','La piedra dice '+e.words.length+' palabras, despacio.','The stone says '+e.words.length+' words, slowly.'),
      N('Y el eco las devuelve al revés: la última primero. Toca las piedras de alrededor en el orden del eco.','And the echo gives them back the other way round: the last one first. Touch the stones around it in the order of the echo.')])}};
TILEX['η']={act(tx,ty){const q=kcEchoOf(tx,ty);if(!q)return;const [i,e,j]=q,st=KCS.echo[i],w=e.words[j];
    if(S.flags['kc:'+CUR+':e'+i])return say([L('',w[0],kcGl(w)+'.',kcGl(w)+'.')]);
    if(st.lit[j])return;
    if(j===e.words.length-1-st.n){st.lit[j]=1;st.n++;sfx('ok');
      if(st.n>=e.words.length){S.flags['kc:'+CUR+':e'+i]=1;kcOpen(e.doors);sfx('lvl');persist();
        return say([L('',w[0]+'!','«'+w[0]+'»: '+w[1]+'. El eco se queda callado, y una piedra se corre.','"'+w[0]+'": '+w[2]+'. The echo falls silent, and a stone slides away.'),praise()])}
      return say([L('',w[0],'«'+w[0]+'»: '+w[1]+'. La piedra se enciende.','"'+w[0]+'": '+w[2]+'. The stone lights up.')])}
    KCS.echo[i]={n:0,lit:{}};sfx('bad');
    say([N('Las piedras se apagan. Ese no era el orden del eco.','The stones go dark. That was not the order of the echo.'),N('Pista: escucha otra vez la piedra que habla. El eco empieza por la última palabra.','Hint: listen again to the stone that speaks. The echo begins with the last word.')])}};
TILEX['Δ']={act(){say([N('Una losa de piedra cierra el paso. No tiene cerradura ni figura: algo cerca la tiene que mover.','A stone slab closes the way. It has no lock and no carving: something nearby must move it.')])}};
TILEX['β']={act(){say([N('Brasas vivas bajo la ceniza removida. No se pueden pisar dos veces.','Live embers under the stirred ash. They cannot be stepped on twice.')])}};
TILEX['γ']={act(){say([N('Un canal hondo y vacío, con un tronco en el fondo. Con agua, el tronco flotaría.','A deep, empty channel, with a log at the bottom. With water, the log would float.')])}};
TILEX['ω']={act(){say([N('Agua de la crecida, quieta y honda. Por aquí no se pasa mientras esté.','Flood water, still and deep. There is no way through here while it stays.')])}};

/* ---------- how they look ---------- */
const KC_SKIN={
  ifun:{rock(c,X,Y,v){for(const [a,b,h,col] of [[3,6,9,'#8fc4e8'],[8,3,12,'#b8e0f8'],[11,7,7,'#6aa4d0']]){c.fillStyle=col;c.beginPath();c.moveTo(X+a,Y+15);c.lineTo(X+a+2,Y+15-h);c.lineTo(X+a+4,Y+15);c.fill()}R(c,X+9,Y+5,1,6,'#f0fbff');R(c,X+4,Y+9,1,3,'#e0f4ff')},
        det(c,X,Y,v){R(c,X+2+v%5,Y+4,5,1,'rgba(220,240,255,.5)');R(c,X+8,Y+9+v%3,4,1,'rgba(200,230,255,.4)');R(c,X+4,Y+12,2,1,'rgba(255,255,255,.5)')}},
  truf:{rock(c,X,Y,v){ell(c,X+8,Y+12,7,4,'#4a4644');ell(c,X+7,Y+10,5,3,'#6a6460');ell(c,X+9,Y+9,3,2,'#8a847e');if((frame>>4)%3===v%3)R(c,X+6+v%4,Y+10,1,1,'#ff9040')},
        det(c,X,Y,v){for(let i=0;i<4;i++)R(c,X+((v*7+i*5)%13)+1,Y+((v*3+i*4)%11)+3,1,1,i%2?'#8a8480':'#5a5654')}},
  mang:{rock(c,X,Y,v){ell(c,X+8,Y+11,7,5,'#3a4a40');ell(c,X+7,Y+9,5,3,'#4e6252');R(c,X+4,Y+7,5,1,'#6a9a5a');R(c,X+9,Y+6,3,1,'#7ab068');R(c,X+12,Y+3,1,8,'#5a8a48');R(c,X+13,Y+2,1,3,'#8ac070')},
        det(c,X,Y,v){ell(c,X+8,Y+10,5+v%2,2,'rgba(90,150,170,.35)');R(c,X+6,Y+9,3,1,'rgba(200,230,240,.4)')}},
  koyl:{rock(c,X,Y,v){if(v%2){R(c,X+3,Y+6,10,9,'#8a6a40');R(c,X+3,Y+6,10,2,'#a88450');R(c,X+5,Y+4,6,3,'#6a4e2c');R(c,X+7,Y+9,2,3,'#d0b070')}else{ell(c,X+8,Y+11,5,4,'#7a4e3a');ell(c,X+8,Y+9,4,3,'#9a6448');R(c,X+6,Y+4,4,3,'#7a4e3a');R(c,X+6,Y+4,4,1,'#b88060')}},
        det(c,X,Y,v){R(c,X+3+v%6,Y+8,2,2,'#c8a040');R(c,X+3+v%6,Y+8,1,1,'#f0d880');R(c,X+9,Y+5+v%5,2,1,'#b89038')}},
  lupu:{rock(c,X,Y,v){ell(c,X+8,Y+11,7,5,'#3a2018');ell(c,X+7,Y+9,5,3,'#50281c');const g=.5+.5*Math.sin(frame/20+v);c.fillStyle='rgba(255,'+Math.round(110+60*g)+',40,'+(.6+.4*g)+')';c.fillRect(X+5,Y+9,4,1);c.fillRect(X+8,Y+10,1,3);c.fillRect(X+10,Y+8,2,1)},
        det(c,X,Y,v){const g=.4+.4*Math.sin(frame/26+v);c.fillStyle='rgba(255,120,40,'+g+')';c.fillRect(X+3+v%4,Y+6,5,1);c.fillRect(X+7+v%4,Y+7,1,4);c.fillRect(X+5,Y+11,3,1)}},
  fitr:{rock(c,X,Y,v){R(c,X+4,Y+5,8,10,'#2c2a2a');R(c,X+4,Y+5,8,2,'#484444');R(c,X+6,Y+7,4,3,'#141212');for(let i=0;i<2;i++){const t=(frame/3+i*20+v*7)%30;ell(c,X+8+Math.sin(t/5)*2,Y+5-t/3,2+t/10,2+t/12,'rgba(150,146,140,'+(.4*(1-t/30))+')')}},
        det(c,X,Y,v){for(let i=0;i<3;i++)R(c,X+((v*5+i*6)%12)+2,Y+((v+i*5)%10)+4,2,1,'rgba(20,18,18,.5)')}},
  llal:{rock(c,X,Y,v){ell(c,X+8,Y+9,4,6,'#c8c4b8');ell(c,X+7,Y+8,2,4,'#e8e6dc');c.strokeStyle='rgba(230,228,220,.7)';c.lineWidth=.6;for(const [a,b] of [[0,2],[15,1],[1,14],[15,13]]){c.beginPath();c.moveTo(X+8,Y+9);c.lineTo(X+a,Y+b);c.stroke()}},
        det(c,X,Y,v){c.strokeStyle='rgba(225,225,215,.35)';c.lineWidth=.5;c.beginPath();c.moveTo(X,Y+3+v%8);c.lineTo(X+16,Y+10-v%5);c.moveTo(X+4+v%6,Y);c.lineTo(X+9,Y+16);c.stroke()}},
  awki:{rock(c,X,Y,v){for(const [a,h,col] of [[3,8,'#6a5aa8'],[7,13,'#9a8ad8'],[10,6,'#5a4a90']]){c.fillStyle=col;c.beginPath();c.moveTo(X+a,Y+15);c.lineTo(X+a+1,Y+15-h);c.lineTo(X+a+3,Y+15-h+2);c.lineTo(X+a+4,Y+15);c.fill()}R(c,X+8,Y+4,1,7,'#d8d0ff')},
        det(c,X,Y,v){const t=(frame/40+v)%1;c.strokeStyle='rgba(180,170,240,'+(.35*(1-t))+')';c.lineWidth=.6;c.beginPath();c.ellipse(X+8,Y+10,2+t*5,1+t*2.5,0,0,6.283);c.stroke()}}};
function kcSkin(){return KC_SKIN[(M&&M.kc&&M.kc.skin)||'ifun']||KC_SKIN.ifun}
function kcDoorPic(c,X,Y){R(c,X+1,Y-4,14,19,'#3a3a40');R(c,X+2,Y-3,12,17,'#5a5a64');R(c,X+2,Y-3,12,2,'#7a7a86');R(c,X+4,Y+1,8,1,'#44444c');R(c,X+4,Y+6,8,1,'#44444c');R(c,X+7,Y-1,2,13,'#44444c')}
function kcWaterPic(c,X,Y,x,y){R(c,X,Y,16,16,'#1c4a5a');const t=Math.floor(frame/14);for(let i=0;i<3;i++){const a=(x*5+y*3+i*6+t)%14;R(c,X+a,Y+3+i*5,3,1,'rgba(160,220,230,.5)')}}
Object.assign(TILEX,{
  '✱':{draw(c,X,Y,x,y){if((grid[y][x-1]==='i'||grid[y][x+1]==='i')&&(grid[y-1][x]==='i'||grid[y+1][x]==='i'||grid[y][x-1]===grid[y][x+1]))c.drawImage(dynCanvas('i',0),X,Y);ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.3)');kcSkin().rock(c,X,Y,(x*7+y*13)%17)}},
  '‚':{draw(c,X,Y,x,y){kcSkin().det(c,X,Y,(x*7+y*13)%17)}},
  'α':{draw(c,X,Y,x,y){R(c,X,Y,16,16,'#6a6662');for(let i=0;i<7;i++)R(c,X+((x*3+i*5)%14)+1,Y+((y*5+i*7)%14)+1,2,1,i%3?'#8a8682':'#4e4a48');R(c,X,Y,16,1,'#7e7a76');if((frame>>5)%4===(x+y)%4)R(c,X+3+(x*5)%9,Y+4+(y*3)%8,1,1,'#ff9a50')}},
  'β':Object.assign(TILEX['β'],{draw(c,X,Y,x,y){R(c,X,Y,16,16,'#2a1410');const g=.55+.45*Math.sin(frame/12+x+y*2);c.fillStyle='rgba(255,'+Math.round(90+80*g)+',30,'+(.55+.45*g)+')';for(const [a,b,w,h] of [[2,3,5,1],[6,3,1,5],[9,6,5,1],[4,10,6,1],[11,9,1,5],[3,13,3,1]])c.fillRect(X+a,Y+b,w,h);ell(c,X+8,Y+8,9,7,'rgba(255,120,40,'+(.10+.08*g)+')')}}),
  'ω':Object.assign(TILEX['ω'],{draw(c,X,Y,x,y){kcWaterPic(c,X,Y,x,y)}}),
  'δ':{draw(c,X,Y,x,y){R(c,X,Y,16,16,'rgba(20,34,30,.55)');ell(c,X+6+(x*3)%5,Y+9,4,2,'rgba(90,150,160,.35)');R(c,X+3,Y+4+(y*5)%7,3,1,'rgba(60,90,80,.6)')}},
  'λ':{draw(c,X,Y,x,y){kcWaterPic(c,X,Y,x,y);const b=Math.round(Math.sin(frame/30+x+y));R(c,X,Y+4+b,16,8,'#6a4a2a');R(c,X,Y+4+b,16,2,'#8a6438');R(c,X,Y+11+b,16,1,'#3e2a16');R(c,X+4,Y+6+b,1,4,'#4e3620');R(c,X+11,Y+7+b,1,3,'#4e3620')}},
  'γ':Object.assign(TILEX['γ'],{draw(c,X,Y,x,y){R(c,X,Y,16,16,'#0c1412');R(c,X,Y,16,2,'#1c2a26');R(c,X+1,Y+9,14,5,'#3e2c1a');R(c,X+1,Y+9,14,1,'#54401e')}}),
  'π':Object.assign(TILEX['π'],{draw(c,X,Y){const dr=!!(S&&S.flags['kc:'+CUR+':w']);ell(c,X+8,Y+15,6,2,'rgba(0,0,0,.3)');R(c,X+4,Y+10,8,5,'#5a5a60');R(c,X+4,Y+10,8,1,'#80808a');c.strokeStyle='#8a6438';c.lineWidth=2;c.beginPath();c.moveTo(X+8,Y+11);c.lineTo(X+8+(dr?5:-5),Y+2);c.stroke();ell(c,X+8+(dr?5:-5),Y+2,2,2,dr?'#70c0d8':'#d87050')}}),
  'φ':Object.assign(TILEX['φ'],{draw(c,X,Y,x,y){ell(c,X+8,Y+14,6,2,'#2a1008');for(let i=0;i<3;i++){const t=frame/5+i*2+x,h=9+3*Math.sin(t)+i*2,w=5-i*1.5;c.fillStyle=['#e84818','#ff9a28','#ffe890'][i];c.beginPath();c.moveTo(X+8-w,Y+14);c.quadraticCurveTo(X+8-w,Y+14-h*.6,X+8+Math.sin(t*1.3)*1.5,Y+14-h);c.quadraticCurveTo(X+8+w,Y+14-h*.6,X+8+w,Y+14);c.fill()}ell(c,X+8,Y+8,11,10,'rgba(255,140,40,.10)')}}),
  'ψ':{draw(c,X,Y){ell(c,X+8,Y+14,5,2,'rgba(0,0,0,.3)');ell(c,X+8,Y+10,4,5,'#a0603c');ell(c,X+7,Y+9,2,3,'#c07c50');R(c,X+6,Y+3,4,3,'#a0603c');R(c,X+5,Y+3,6,1,'#c88c60');R(c,X+7,Y+4,2,1,'#70c0e0')}},
  'ν':Object.assign(TILEX['ν'],{draw(c,X,Y,x,y){const op=!!(S&&S.flags[kcKey(x,y)]);R(c,X+2,Y+2,12,12,'#1a1818');if(op){R(c,X+4,Y+4,8,8,'#c8d8e8');R(c,X+5,Y+5,6,6,'#f0f8ff');c.fillStyle='rgba(220,235,255,.10)';c.beginPath();c.moveTo(X+4,Y+12);c.lineTo(X+12,Y+12);c.lineTo(X+18,Y+34);c.lineTo(X-2,Y+34);c.fill()}else{R(c,X+3,Y+3,10,10,'#4a4644');R(c,X+3,Y+3,10,2,'#6a6662');R(c,X+5,Y+7,6,1,'#2e2c2a')}}}),
  'τ':{draw(c,X,Y,x,y){const col=(M.kc&&M.kc.wcol[x+','+y])||'#fff',g=.5+.5*Math.sin(frame/16+x);c.strokeStyle=col;c.globalAlpha=.55+.4*g;c.lineWidth=1;c.beginPath();c.ellipse(X+8,Y+10,5,3,0,0,6.283);c.stroke();c.beginPath();c.moveTo(X+8,Y+10);c.lineTo(X+8,Y-18);c.stroke();c.globalAlpha=1;ell(c,X+8,Y+10,2,1.5,col)}},
  'ε':Object.assign(TILEX['ε'],{draw(c,X,Y,x,y){ell(c,X+8,Y+15,6,2,'rgba(0,0,0,.3)');R(c,X+3,Y-3,10,18,'#4a4660');R(c,X+4,Y-4,8,2,'#6a6688');R(c,X+4,Y-2,8,16,'#5c5878');R(c,X+5,Y+1,2,2,'#1c1a28');R(c,X+9,Y+1,2,2,'#1c1a28');ell(c,X+8,Y+8,2,1+Math.abs(Math.sin(frame/18))*2,'#1c1a28');
      const t=(frame/30+x)%1;c.strokeStyle='rgba(200,190,255,'+(.5*(1-t))+')';c.lineWidth=.7;c.beginPath();c.arc(X+8,Y+6,6+t*9,-2.4,-.7);c.stroke()}}),
  'η':Object.assign(TILEX['η'],{draw(c,X,Y,x,y){const q=kcEchoOf(x,y);if(!q)return;const [i,e,j]=q,lit=!!(S.flags['kc:'+CUR+':e'+i]||(KCS.echo[i]&&KCS.echo[i].lit[j]));ell(c,X+8,Y+15,6,2,'rgba(0,0,0,.28)');c.drawImage(dynCanvas('N',lit?1:0),X,Y);
      if(Math.abs(x-P.x)+Math.abs(y-P.y)<8)OV.push(()=>txt(kcGl(e.words[j]),X+8,Y-2,lit?'#fff4b0':'#e0e0ff',10,'center'))}}),
  'Δ':Object.assign(TILEX['Δ'],{draw(c,X,Y){kcDoorPic(c,X,Y)}}),
  'θ':{draw(c,X,Y,x,y){kcArch(c,X,Y,x,y)}},'ϑ':{draw(c,X,Y,x,y){kcArch(c,X,Y,x,y)}}});
function kcArch(c,X,Y,x,y){const a=M.kc&&M.kc.arch[x+','+y];R(c,X,Y-6,3,22,'#5a4a3a');R(c,X+13,Y-6,3,22,'#5a4a3a');R(c,X,Y-9,16,4,'#7a6650');R(c,X,Y-9,16,1,'#9a8468');R(c,X+3,Y-5,10,21,'rgba(8,6,10,.55)');
  if(a&&Math.abs(x-P.x)+Math.abs(y-P.y)<8)OV.push(()=>{txt(a.m,X+8,Y-21,'#ffe8a0',11,'center');txt(S.gloss==='en'?a.en:a.es,X+8,Y-12,'#e8e8f0',9,'center')})}

/* ---------- smoke, the thread you just rode, and the jars you carry ---------- */
let KC_SMK=null;
function kcOverlay(c,cx,cy){const k=M&&M.kc;if(!k||!S)return;
  if(KCFX&&frame-KCFX.t<18){const t=(frame-KCFX.t)/18;c.strokeStyle=KCFX.col||'#fff';c.globalAlpha=1-t;c.lineWidth=1.2;c.beginPath();c.ellipse(KCFX.x*T+8-cx,KCFX.y*T+10-cy+VY,4+t*14,2+t*8,0,0,6.283);c.stroke();c.globalAlpha=1}
  if(k.smoke){const open=k.vents.filter(v=>S.flags['kc:'+CUR+':'+v]).length;
    if(open<k.vents.length||!k.vents.length){if(!KC_SMK||KC_SMK.width!==LW){KC_SMK=document.createElement('canvas');KC_SMK.width=LW;KC_SMK.height=LH}
      const s=KC_SMK.getContext('2d'),px=P.fx*T+8-cx,py=P.fy*T+8-cy+VY,r=34+open*16;s.globalCompositeOperation='source-over';s.clearRect(0,0,LW,LH);s.fillStyle='rgba(58,54,50,.94)';s.fillRect(0,0,LW,LH);
      if(!(typeof kfSmoke==='function'&&kfSmoke(s,cx,cy)))for(let i=0;i<6;i++){const wx=((i*61+frame*.35)%(LW+80))-40,wy=20+i*34+Math.sin(frame/50+i)*6;s.fillStyle='rgba(96,90,84,.5)';s.beginPath();s.ellipse(wx,wy,44,9,0,0,6.283);s.fill()}
      s.globalCompositeOperation='destination-out';const g=s.createRadialGradient(px,py,r*.35,px,py,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');s.fillStyle=g;s.beginPath();s.arc(px,py,r,0,6.283);s.fill();
      c.drawImage(KC_SMK,0,0,LW,LH)}}
  if(k.jars){const n=S.flags['kcw:'+CUR]||0;OV.push(()=>txt('Ko × '+n,LW-6,34,'#a8e0f8',11,'right'))}}
{const _ks=kySparkles;kySparkles=function(c,cx,cy){const r=_ks.apply(this,arguments);try{kcOverlay(c,cx,cy)}catch(e){}return r}}

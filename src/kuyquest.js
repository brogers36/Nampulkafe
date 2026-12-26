/* ============================================================
   KUYFI MAPU: the beta set from Kewün (Dec 7): the küdaw pill, exit chevrons, the guide toward the main task,
   "report something", hold-to-skip, and the screen tour; plus Kuyfi's own küdaw list and guide targets.
   ============================================================ */
window.NO_TRARIWE=1;
function enL(){return S&&S.gloss==='en'}
/* ---- Kuyfi's küdaw: what the player has to do, present and past, in order of the story ---- */
questLines=function(){const F=S.flags,ls=[];
  QL=[];const Q=(t,done,es,en)=>{QL.push({t,done:!!done,es,en});ls.push(L('',(done?'■ ':'▶ ')+t,(done?'(hecho) ':'')+es,(done?'(done) ':'')+en))};
  const past=!!F.ky_arrive;
  if(!past){
    if(!F.kp_task)Q('Kuku',0,'Tu kuku te espera junto al kütral del lof.','Your kuku is waiting by the lof\'s kütral.');
    else if(!F.kp_sent){if(!F.kp_q_fire)Q('Kütral',0,'La cocinera necesita leña: ayúdala a avivar el fuego.','The cook needs firewood: help her stoke the fire.');
      if(!F.kp_q_kids)Q('Pichikeche',0,'Los niños del lof: uno se escondió. Que salgan todos.','The children of the lof: one is hiding. Get them all out.');
      if(!F.kp_q_dog)Q('Trewa',0,'El perro y la tejedora: que vengan.','The dog and the weaver: get them to come.')}
    else if(!F.kp_heart)Q('Ngoyman mapu',0,'Tu kuku te mandó al oeste, a la cueva del olvido. Baja hasta su corazón.','Your kuku sent you west, to the cave of forgetting. Go down to its heart.');
    else Q('Chi fütra ñam',0,'En el corazón de la cueva hay un remolino de páginas. Entra.','In the heart of the cave is a whirl of pages. Go in.');
    if(F.kp_task){Q('Kimeltuchefe',F.kq_word_done,'Las tres piedras pintadas del maestro andan perdidas por el lof y el camino del mar.','The teacher\'s three painted stones are lost around the lof and the sea road.');
      Q('Chachay ñi wiño',F.kq_wino_done,'El viejo palife escondió su wiño entre piedras, detrás de las rukas de arriba.','The old palife hid his wiño among rocks behind the upper rukas.');
      if(F.kq_net_ask)Q('Ñeweñ',F.kq_pesc_done,'La red de la pescadora está enterrada en las dunas: sigue a su perro.','The fisherwoman\'s net is buried in the dunes: follow her dog.');
      if(F.kq_tape_ask)Q('Kasete',F.kq_tape_done,'El casete de la papay Wentelao, con la voz de su ñuke, se le cayó en el camino del mar, entre los árboles de abajo.','Papay Wentelao\'s cassette, with her ñuke\'s voice, fell on the sea road, among the trees at the bottom.');
      if(F.kq_dau_ask)Q('Epu ñawe',F.kq_dau_done,'Las dos hijas de la recolectora andan monte adentro, al este.','The gatherer\'s two daughters are deep in the forest, to the east.')}
  }else{
    if(!F.liwen)Q('Pukem',0,'Caíste en la nieve, en otro tiempo. Busca a alguien.','You fell into the snow, in another time. Find someone.');
    else if(!F.kimke)Q('Kimche papay',0,'Liwen te lleva al lof: la papay sabia sabrá qué hacer contigo.','Liwen takes you to the lof: the wise papay will know what to do with you.');
    else if(!F.ky_kom){Q('Epew',F.ky_q_epew,'El viejo de los epew tiene un cuento con -ke-: escúchalo y respóndele.','The old storyteller has a tale with -ke-: listen and answer him.');
      Q('Foye',F.ky_q_foye,'La lawentuchefe necesita foye del humedal helado.','The lawentuchefe needs foye from the frozen wetland.');
      Q('Ufisa',F.ky_q_sheep,'Al pastor se le escaparon tres ovejas: una al monte nevado, otra al humedal helado y otra a la loma.','Three of the shepherd\'s sheep ran off: one into the snowy forest, one to the frozen wetland and one up the hill.')}
    else if(!F.ky_ifun)Q('Ifünche',0,'El lof se juntó. El que se traga las palabras vive en una cueva bajo la ruka vacía del lof: iñchiñ.','The lof has gathered. The swallower of words lives in a cave under the empty ruka of the lof: iñchiñ.');
    else if(!F.kq_arc2)Q('Wüño',0,'El Ifünche cayó. Vuelve al lof: la papay sabia te espera junto al kütral.','The Ifünche has fallen. Go back to the lof: the wise papay is waiting for you by the kütral.');
    else if(!F.ky_truf){if(!F.kq_makun_ask)Q('Wente lof',0,'Río arriba, al este del humedal: el camino de invierno, el paso y el lof de arriba, donde los fogones se apagan solos.','Upriver, east of the wetland: the winter road, the pass and the upper lof, where the hearths go out by themselves.');
      else{Q('Makuñ',F.kq_makun_done,'Lana del pastor del lof de abajo y kuñoll del külon del monte oscuro; la tejedora de Wente lof teje el makuñ; el lonko abre la ruka quemada.','Wool from the shepherd of the lower lof and kuñoll from the külon of the dark forest; the weaver of Wente lof weaves the makuñ; the lonko opens the burnt ruka.');
        if(F.kq_makun_done)Q('Trufken',0,'Bajo la ruka quemada de Wente lof está la cueva de la Ceniza. Lee la piedra de las costumbres.','Under the burnt ruka of Wente lof is the Ash\'s cave. Read the stone of the habits.')}
      if(F.kq_peni_ask)Q('Chadi',F.kq_salt_done,'El hermano del trafkintufe no volvió de Wente lof: su saco está en el camino; él, en el paso. La sal es para la cocinera del fogón grande.','The trader\'s brother did not come back from Wente lof: his sack is on the road; he is on the pass. The salt is for the cook at the big hearth.');
      if(F.kq_hearth_ask)Q('Küla kütral',F.kq_hearth_done,'Tres fogones apagados en Wente lof: leña del camino, del paso y del monte oscuro.','Three dead hearths in Wente lof: firewood from the road, the pass and the dark forest.');
      if(F.kq_fogn)Q('Tromü ñi kura · '+(F.kq_fogn||0)+'/3',F.ky_sb2,'Tres piedras de la niebla: camino, paso, monte oscuro. Cuando hablen las tres, algo despierta en la cornisa del paso.','Three fog stones: road, pass, dark forest. When all three have spoken, something wakes on the ledge of the pass.')}
    else Q('Pewün',0,'Pukem terminó. Habla con la papay sabia, en el lof de abajo (Pukem lof): ella sabe cuándo llega la primavera.','Pukem is over. Talk to the wise papay in the lower lof (Pukem lof): she knows when spring is coming.');
    if(F.liwen){Q('Ngürü',F.kq_hunt_done,'El cazador de la llanura del sur sigue a un zorro ladrón: lee sus huellas.','The hunter on the southern plain is after a thieving fox: read its tracks.');
      if(F.kq_carm_ask)Q('Chillka',F.kq_carm_done,F.kq_carm_left?'El lago respondió. Vuelve con Carmen Lienkura, en el lof.':'Lleva la carta de Carmen Lienkura a la piedra de la marca roja, en la orilla del lago helado.',F.kq_carm_left?'The lake answered. Go back to Carmen Lienkura, in the lof.':'Take Carmen Lienkura\'s letter to the stone with the red mark, on the shore of the frozen lake.');
      if(F.kq_dye_ask)Q('Küla kolü',F.kq_dye_done,'La hija de la tejedora necesita relfün, michay y külon.','The weaver\'s daughter needs relfün, michay and külon.');
      if(F.kq_wood_ask)Q('Mamüll',F.kq_wood_done,'Tres atados de leña para el kona: monte, loma y llanura.','Three bundles of firewood for the kona: forest, hill and plain.');
      if(F.kq_hid_ask)Q('Epu peñi',F.kq_hid_done,'Los dos hermanos de la niña se esconden detrás de las rukas de arriba.','The girl\'s two brothers are hiding behind the upper rukas.');
      if(F.kq_lonko_ask)Q('Lonko ñi dungu',F.kq_lonko_done,'Lleva la palabra del lonko a los palife: ¡jueguen!','Carry the lonko\'s word to the palin players: play!');
      if(F.ky_kom)Q('Ülkantun',F.kq_gran_done,'La abuela que hila quiere que cante todo el lof.','The spinning grandmother wants the whole lof to sing.')}
  }
  if(F.inst_n&&typeof KY_INST!=='undefined')Q('Instrumentos · '+F.inst_n+'/'+KY_INST.length,F.inst_n>=KY_INST.length,'Cada servidor del gran olvido tiene preso un '+KY_PULLU.es+'. Libres, dan un instrumento, y el canto de Liwen crece: '+KY_INST.filter(I=>F['inst_'+I.k]).map(I=>I.k).join(', ')+'.','Each servant of the great forgetting holds a '+KY_PULLU.en+' prisoner. Freed, they give an instrument, and Liwen\'s song grows: '+KY_INST.filter(I=>F['inst_'+I.k]).map(I=>I.k).join(', ')+'.');
  if(F.kq_wall_0&&typeof KQ_WALLS!=='undefined')Q('Wirin kura · '+(F.kq_walls||0)+'/'+KQ_WALLS.length,(F.kq_walls||0)>=KQ_WALLS.length,'Las piedras talladas que cuentan lo que es el gran olvido: una en la sala en ruinas, las otras repartidas por el pasado.','The carved stones that tell what the great forgetting is: one in the ruined hall, the rest scattered through the past.');
  if(!ls.length)ls.push(N('No tienes tareas pendientes.','You have no pending tasks.'));return ls};
/* ---- where the guide points: the main task's map ---- */
function guideTarget(){const F=S.flags;
  if(!F.ky_arrive){
    if(!F.kp_task||!F.kp_sent)return{map:'kp_lof',q:'Kuku',es:'Tu kuku y sus encargos están en el lof.',en:'Your kuku and her errands are in the lof.'};
    if(!F.kp_heart)return{map:'kp_ngoyman',q:'Ngoyman mapu',es:'La cueva del olvido está al oeste del camino del mar.',en:'The cave of forgetting is west of the sea road.'};
    return{map:'kp_heart',q:'Chi fütra ñam',es:'El remolino está en el corazón de la cueva.',en:'The whirl is in the heart of the cave.'}}
  if(!F.liwen)return{map:'k_mawida',q:'Pukem',es:'Alguien tararea cerca, en el monte nevado.',en:'Someone is humming nearby, in the snowy forest.'};
  if(!F.ky_kom)return{map:'k_lof',q:'Pukem lof',es:'Las tareas del lof: el viejo de los epew, la lawentuchefe, el pastor.',en:'The lof\'s tasks: the storyteller, the lawentuchefe, the shepherd.'};
  if(!F.ky_ifun)return{map:'kd_den',q:'Ifünche',es:'Por la loma al lago helado, y de ahí a la cueva.',en:'Over the hill to the frozen lake, and from there into the cave.'};
  if(!F.kq_arc2)return{map:'k_lof',q:'Wüño',es:'Vuelve al lof.',en:'Go back to the lof.'};
  if(!F.kq_makun_done)return{map:'k_wlof',q:'Wente lof',es:'Por el humedal al este, río arriba: el camino, el paso, el lof de arriba.',en:'Through the wetland to the east, upriver: the road, the pass, the upper lof.'};
  if(!F.ky_truf)return{map:'kt_den',q:'Trufken',es:'Bajo la ruka quemada de Wente lof.',en:'Under the burnt ruka of Wente lof.'};
  return{map:'k_wlof',q:'Pewün',es:'Pukem terminó.',en:'Pukem is over.'}}

/* ============================================================
   KÜDAW ON SCREEN (Dec 7, beta feedback): a small pill on the right edge of the
   map shows the first pending task and how many are pending. The number turns
   red, and the pill glows, when a task appears that the player has not looked at;
   tapping it (or K) opens the full Küdaw list and marks them seen.
   ============================================================ */
let TOUR=null;   // set while Kuku's orientation is on screen, so the buttons she points at stay visible
const qKey=t=>String(t).replace(/\s+[\d·].*$/,'').trim();
function questPending(){questLines();return QL.filter(q=>!q.done)}
function qboxSync(){const b=$('qbox');if(!b||!S||!S.flags)return;
  const show=(mode==='map'&&(!active||(TOUR&&TOUR.q)))&&(S.flags.intro||S.flags.kp_task||S.flags.ky_arrive||TOUR);
  b.style.visibility=show?'visible':'hidden';if(!show)return;
  const P=questPending(),seen=new Set(S.qSeen||[]),nw=P.filter(q=>!seen.has(qKey(q.t)));
  if(!S.qSeen){S.qSeen=TOUR?[]:P.map(q=>qKey(q.t));persist();if(!TOUR)return}   // older saves start with everything marked seen; a new game shows its first task as new
  const n=P.length,t=n?P[0].t:'',en=enL(),g=n?(en?P[0].en:P[0].es):'';
  const tt=b.querySelector('.qt'),bd=b.querySelector('em');
  if(tt.textContent!==t)tt.textContent=t;b.title=g;
  bd.textContent=n?String(nw.length||n):'';bd.style.display=n?'':'none';bd.classList.toggle('new',nw.length>0);b.classList.toggle('new',nw.length>0)}
function qboxOpen(){if(!S||mode!=='map'||active)return;sfx('ok');const P=questPending();S.qSeen=[...new Set((S.qSeen||[]).concat(P.map(q=>qKey(q.t))))];persist();qboxSync();const ls=questLines();ls.push(guideHint(true));say(ls)}
(function(){const b=$('qbox');if(b)b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(typeof auInit==='function')auInit();qboxOpen()});
  addEventListener('keydown',e=>{if((e.key==='k'||e.key==='K')&&!e.repeat&&mode==='map'&&!active){e.preventDefault();qboxOpen()}})})();

/* ============================================================
   EXITS (Dec 7, beta feedback: players could not see where to leave an area).
   Every opening on a map edge that leads somewhere gets bobbing gold chevrons
   pointing out, and the name of the land beyond appears as you come near.
   Closed ways (a flag or the trariwe still missing) show grey chevrons.
   Doors into rukas get a small arrow above them when you are close.
   ============================================================ */
let EXC={k:'',ops:[]};
function exitOpenings(){
  const k=CUR+'|'+grid.map(r=>r[0]+r[r.length-1]).join('')+grid[0].join('')+grid[M.h-1].join('');
  if(EXC.k===k)return EXC.ops;const ops=[];
  const run=(d,cells)=>{let cur=[];const flush=()=>{if(cur.length)ops.push({d,cells:cur});cur=[]};
    for(const [x,y] of cells){if(walk(x,y))cur.push([x,y]);else flush()}flush()};
  const E=M.edges||{};
  if(E.up)run('up',[...Array(M.w).keys()].map(x=>[x,0]));
  if(E.down)run('down',[...Array(M.w).keys()].map(x=>[x,M.h-1]));
  if(E.left)run('left',[...Array(M.h).keys()].map(y=>[0,y]));
  if(E.right)run('right',[...Array(M.h).keys()].map(y=>[M.w-1,y]));
  EXC={k,ops};return ops}
function exitName(E){const m=MAPS[E.to];if(!m)return '';return GR(m.name||'')}
function drawExits(c,cx,cy){
  if(!M||!M.edges||M.noExitMarks)return;
  for(const o of exitOpenings()){const E=M.edges[o.d];
    const shut=(E.need&&(S.pieces||[]).length<E.need&&!S.flags.ngoy_open)||(E.req&&!S.flags[E.req]);
    const mid=o.cells[o.cells.length>>1],X=mid[0]*T-cx+T/2,Y=mid[1]*T-cy+VY+T/2;
    if(X<-40||X>LW+40||Y<-40||Y>LH+40)continue;
    const [dx,dy]=DV[o.d],bob=shut?0:(Math.sin(frame/9)+1)*2.2,near=Math.abs(P.x-mid[0])+Math.abs(P.y-mid[1]);
    const col=shut?'rgba(170,170,180,.75)':'rgba(255,214,110,'+(.78+.2*Math.sin(frame/9)).toFixed(2)+')';
    // a soft glow on the opening itself
    if(!shut){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,200,90,'+(.10+.06*Math.sin(frame/12)).toFixed(2)+')';
      for(const [x,y] of o.cells)c.fillRect(x*T-cx,y*T-cy+VY,T,T);c.restore()}
    // two chevrons pointing out of the map
    c.save();c.translate(X-dx*(9-bob),Y-dy*(9-bob));c.rotate(Math.atan2(dy,dx));c.scale(1.5,1.5);
    for(let k=0;k<2;k++){const ox=k*5-4;c.beginPath();c.moveTo(ox-3,-6);c.lineTo(ox+3,0);c.lineTo(ox-3,6);
      c.lineWidth=4;c.strokeStyle='rgba(30,20,40,.75)';c.stroke();c.lineWidth=2;c.strokeStyle=col;c.stroke()}
    c.restore();
    {const nm=exitName(E),fa=near<=7?1:.6;if(nm){const lx=Math.max(34,Math.min(LW-34,X-dx*30)),ly=Math.max(14,Math.min(LH-8,Y-dy*26+(dy?0:-13)));
      OV.push(()=>{ctx.save();ctx.globalAlpha=fa;txt(nm,lx+1,ly+1,'rgba(20,14,30,.8)',9,'center');txt(nm,lx,ly,shut?'#c8c8d0':'#ffe7a8',9,'center');ctx.restore()})}}
  }
  if(M.doors&&!M.urban)for(const k in M.doors){const D=M.doors[k];if(/_(trawun|nemulwe|weichawe)$/.test(D.to))continue;
    const [qx,qy]=k.split(',').map(Number);if(Math.abs(P.x-qx)+Math.abs(P.y-qy)>5)continue;
    const X=qx*T-cx+T/2,Y=qy*T-cy+VY-4-(Math.sin(frame/9)+1)*2;
    c.beginPath();c.moveTo(X-5,Y-6);c.lineTo(X,Y);c.lineTo(X+5,Y-6);c.lineWidth=4;c.strokeStyle='rgba(30,20,40,.75)';c.stroke();c.lineWidth=2;c.strokeStyle='rgba(255,214,110,.9)';c.stroke()}
}

/* ============================================================
   WHERE DO I GO? (Dec 7, beta feedback). Opening the Küdaw list ends with a hint for the main task and
   turns on a guide: the way out of this map toward it gets big pulsing arrows (and an arrow on the screen
   edge when that exit is off screen), map after map, until you arrive. Double tap or hold the Küdaw tab
   to get just the hint.
   ============================================================ */
let GUIDE=null;   // {map, dir?, q, es, en}
function guideNext(){if(!GUIDE)return null;if(CUR===GUIDE.map)return GUIDE.dir?{dir:GUIDE.dir}:null;
  // breadth-first over map edges and doors, from here to the target
  const prev={[CUR]:null},q=[CUR];
  while(q.length){const id=q.shift();if(id===GUIDE.map)break;const m=MAPS[id];if(!m)continue;
    for(const d in (m.edges||{})){const t=m.edges[d].to;if(t&&MAPS[t]&&!(t in prev)){prev[t]={from:id,dir:d};q.push(t)}}
    for(const k in (m.doors||{})){const t=m.doors[k].to;if(t&&MAPS[t]&&!(t in prev)){prev[t]={from:id,door:k};q.push(t)}}}
  if(!(GUIDE.map in prev))return null;let t=GUIDE.map;while(prev[t]&&prev[t].from!==CUR)t=prev[t].from;return prev[t]?Object.assign({to:t},prev[t]):null}
function guideHint(start){const g=guideTarget(),en=enL();if(!g)return N('Pista: sigue las tareas de tu küdaw; las flechas doradas marcan las salidas; las moradas, las tareas que puedes hacer si quieres.','Hint: follow the tasks in your küdaw; the gold arrows mark the ways out, the purple ones the optional tasks.');
  if(start)GUIDE=g;const nx=guideNext(),here=CUR===g.map&&!g.dir;
  const tail=here?(en?' You are there.':' Ya estás ahí.'):(en?' Follow the big gold arrows.':' Sigue las flechas doradas grandes.');
  return N('Pista · '+g.q+': '+g.es+tail,'Hint · '+g.q+': '+g.en+tail)}
let GNX=null,GNXk='';
/* from Kewün's playtests (Dec 15: "I wandered aimlessly"): at the start, until Liwen has joined and the first lof's three tasks are done,
   the guide is on by itself (no need to open the Küdaw list first); it stays quiet on arrival. After that it is on request again. */
function autoGuide(){const F=S.flags;if(!F||F.ky_kom)return null;const g=guideTarget();return g&&CUR!==g.map?Object.assign({auto:1},g):null}
/* Dec 15 (Brandon): "anyone the player needs to talk to for a quest or mini quest should have a golden arrow
   activated above them once the player first gets each quest." KQM: npc id -> is there quest business with them
   right now. Only people you TALK to: the ones whose game is to be found (kp_hidden, ky_hid2) stay unmarked. */
const KQM={
 /* the present lof: the kuku, her errands, and the mini quests */
 kp_kuku:F=>!F.ky_arrive&&(!F.kp_task||(F.kp_q_fire&&F.kp_q_kids&&F.kp_q_dog&&!F.kp_sent)),
 kp_cook:F=>F.kp_task&&!F.kp_q_fire,
 kp_kids:F=>F.kp_task&&!F.kp_q_kids, kp_kids2:F=>F.kp_task&&!F.kp_q_kids,
 kp_weaver:F=>F.kp_task&&!F.kp_q_dog, kp_dog:F=>F.kp_task&&!F.kp_q_dog,
 kp_elder:F=>F.kp_task&&!F.kq_word_done,
 kp_palife:F=>F.kp_task&&!F.kq_wino_done,
 kq_wente:F=>F.kp_task&&!F.kq_tape_done,
 kq_carmen:F=>F.liwen&&!F.kq_carm_done,
 kp_fisher:F=>F.kq_net_ask&&!F.kq_pesc_done, kq_pesc:F=>F.kq_net_ask&&!F.kq_pesc_done, kq_pdog:F=>F.kq_net_ask&&!F.kq_pesc_done,
 kq_gath:F=>F.kq_dau_ask&&!F.kq_dau_done, kq_dau1:F=>F.kq_dau_ask&&!F.kq_dau_done, kq_dau2:F=>F.kq_dau_ask&&!F.kq_dau_done,
 /* Pukem: the way in, and the lof's tasks */
 ky_liwen_m:F=>!F.liwen,
 ky_kimche:F=>F.liwen&&!F.kimke,
 ky_story:F=>F.kimke&&!F.ky_q_epew,
 ky_herb:F=>F.kimke&&!F.ky_q_foye,
 ky_shep:F=>(F.kimke&&!F.ky_q_sheep)||(F.kq_makun_ask&&!F.kq_wool2),
 kq_hunt:F=>F.liwen&&!F.kq_hunt_done,
 ky_wdau:F=>F.kq_dye_ask&&!F.kq_dye_done,
 ky_kona:F=>F.kq_wood_ask&&!F.kq_wood_done,
 ky_child2:F=>F.kq_hid_ask&&!F.kq_hid_done,
 ky_lonko:F=>F.kq_lonko_ask&&!F.kq_lonko_done,
 ky_palin1:F=>F.kq_lonko_ask&&!F.kq_lonko_done, ky_palin2:F=>F.kq_lonko_ask&&!F.kq_lonko_done,
 ky_gran:F=>F.ky_kom&&!F.kq_gran_done,
 /* Wente lof */
 kq_weaver2:F=>F.kq_makun_ask&&!F.kq_makun_done,
 kq_wlonko:F=>F.kq_makun_ask&&!F.ky_truf,
 kq_peni:F=>F.kq_peni_ask&&!F.kq_salt_done, kq_cook2:F=>F.kq_peni_ask&&!F.kq_salt_done,
 /* Pewün: the flooded fields */
 kv_rayen:F=>F.kv_seed_ask&&(!F.ky_amulepe||(F.kv_ox&&!F.kv_ox_done)),
 /* the trafkintu */
 kf_milla:F=>F.ky_traf&&!F.kf_salt,
 kf_nanku:F=>F.ky_traf&&!F.kf_wool,
 kf_lonko:F=>F.ky_traf&&F.kf_salt&&F.kf_wool&&(F.kf_seed||0)>0&&!F.kf_open,
};
function kyMainMarked(id){const F=S.flags||{};const f=KQM[id];return !!(f&&f(F))}
/* Dec 18 (from Kewün, Brandon): gold for the main quest, purple for the optional ones (the mini quests). KQS: the people
   whose business is a mini quest; the rest of KQM is the main quest. */
const KQS=new Set(['kp_elder','kp_palife','kq_wente','kq_carmen','kp_fisher','kq_pesc','kq_pdog','kq_gath','kq_dau1','kq_dau2',
  'kq_hunt','ky_wdau','ky_kona','ky_child2','ky_lonko','ky_palin1','ky_palin2','ky_gran','kq_peni','kq_cook2']);
function kySideMarked(id){return KQS.has(id)&&kyMainMarked(id)}
/* the pending mini quest to point at: this map first, else the nearest by the map graph (recomputed on a new map or every two seconds) */
let KOPT=null,KOPTt=0;
function kyOptTarget(){const F=S.flags;if(!F||!M||!F.kp_task||M.climb)return null;   // not before the first task: the gold path is all a new player needs
  if(KOPT&&KOPT.cur===CUR&&frame-KOPTt<120)return KOPT.o;KOPTt=frame;
  const L=[];for(const k in MAPS)for(const e of (MAPS[k].ents||[]))if(e.id&&KQS.has(e.id)&&!(e.req&&!F[e.req])&&kyMainMarked(e.id))L.push({map:k,id:e.id});
  let o=L.find(x=>x.map===CUR)||null;
  if(!o&&L.length){const dist={[CUR]:0},q=[CUR];while(q.length){const id=q.shift(),m=MAPS[id];if(!m)continue;
      for(const t of [...Object.values(m.edges||{}),...Object.values(m.doors||{})].map(e=>e&&e.to))if(t&&MAPS[t]&&!(t in dist)){dist[t]=dist[id]+1;q.push(t)}}
    o=L.filter(x=>x.map in dist).sort((a,b)=>dist[a.map]-dist[b.map])[0]||null}
  KOPT={cur:CUR,o};return o}
function kyBfsStep(to){if(CUR===to)return null;const prev={[CUR]:null},q=[CUR];
  while(q.length){const id=q.shift();if(id===to)break;const m=MAPS[id];if(!m)continue;
    for(const d in (m.edges||{})){const t=m.edges[d].to;if(t&&MAPS[t]&&!(t in prev)){prev[t]={from:id,dir:d};q.push(t)}}
    for(const k in (m.doors||{})){const t=m.doors[k].to;if(t&&MAPS[t]&&!(t in prev)){prev[t]={from:id,door:k};q.push(t)}}}
  if(!(to in prev))return null;let t=to;while(prev[t]&&prev[t].from!==CUR)t=prev[t].from;return prev[t]?Object.assign({to:t},prev[t]):null}
let KOPTk=null,KOPTs=null;
function drawOptGuide(c,cx,cy){const o=kyOptTarget();if(!o)return;const pul=(Math.sin(frame/6+1.5)+1)/2,PUR='rgba(206,150,255,';let X,Y;
  if(o.map===CUR){const e=typeof ents!=='undefined'&&ents.find(e=>e.id===o.id);if(!e)return;
    X=(e.fx!=null?e.fx:e.x)*T-cx+T/2;Y=(e.fy!=null?e.fy:e.y)*T-cy+VY+T/2;
    if(X>8&&X<LW-8&&Y>8&&Y<LH-8){c.save();c.strokeStyle=PUR+(.45+.5*pul).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.ellipse(X,Y+6,10+4*pul,5+2*pul,0,0,6.283);c.stroke();c.restore();return}}
  else{const k=CUR+'>'+o.map;if(k!==KOPTk){KOPTk=k;KOPTs=kyBfsStep(o.map)}const g=KOPTs;if(!g)return;
    const gs=GNX&&GUIDE?GNX:null;   // the gold ring already marks this way out: the purple one goes around it
    if(g.dir){const op=exitOpenings().find(x=>x.d===g.dir);if(!op)return;const mid=op.cells[op.cells.length>>1];X=mid[0]*T-cx+T/2;Y=mid[1]*T-cy+VY+T/2}
    else if(g.door){const [qx,qy]=g.door.split(',').map(Number);X=qx*T-cx+T/2;Y=qy*T-cy+VY}else return;
    const same=gs&&((gs.dir&&gs.dir===g.dir)||(gs.door&&gs.door===g.door));
    if(X>8&&X<LW-8&&Y>8&&Y<LH-8){c.save();c.strokeStyle=PUR+(.5+.5*pul).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.arc(X,Y,(same?18:10)+5*pul,0,6.283);c.stroke();c.restore();return}}
  const ang=Math.atan2(Y-LH/2,X-LW/2),r=Math.min((LW/2-14)/Math.abs(Math.cos(ang)||1e-6),(LH/2-14)/Math.abs(Math.sin(ang)||1e-6))-10;
  c.save();c.translate(LW/2+Math.cos(ang)*r,LH/2+Math.sin(ang)*r);c.rotate(ang);c.scale(.85+.15*pul,.85+.15*pul);c.beginPath();c.moveTo(9,0);c.lineTo(-5,-7);c.lineTo(-2,0);c.lineTo(-5,7);c.closePath();
  c.fillStyle=PUR+'.95)';c.strokeStyle='rgba(30,20,40,.85)';c.lineWidth=2;c.fill();c.stroke();c.restore()}
function drawMainMarks(c,cx,cy){if(!S||!S.flags||typeof ents==='undefined')return;
  for(const e of ents){if((e.kind!=='npc'&&e.kind!=='animal')||(e.req&&!S.flags[e.req])||!kyMainMarked(e.id))continue;   // the live NPCs, so the arrow walks with them
    const X=(e.fx!=null?e.fx:e.x)*T-cx+8,Y=(e.fy!=null?e.fy:e.y)*T-cy+VY-21-Math.round(Math.abs(Math.sin(frame/9))*4);if(X<-12||X>LW+12||Y<-12||Y>LH+12)continue;
    const sd=KQS.has(e.id);c.save();c.translate(Math.round(X),Math.round(Y));c.lineWidth=1.5;c.strokeStyle=sd?'#2a0e44':'#3a1a08';c.fillStyle=sd?'#c896ff':'#ffd34a';
    c.beginPath();c.moveTo(-5,-7);c.lineTo(5,-7);c.lineTo(5,-2);c.lineTo(8,-2);c.lineTo(0,7);c.lineTo(-8,-2);c.lineTo(-5,-2);c.closePath();c.stroke();c.fill();
    c.fillStyle=sd?'#f0dcff':'#fff2c0';c.fillRect(-1,-6,2,6);c.restore()}}
function guideStep(){if(!GUIDE)GUIDE=autoGuide();if(!GUIDE)return null;const k=CUR+'>'+GUIDE.map;if(k!==GNXk){GNXk=k;GNX=guideNext();if(CUR===GUIDE.map&&!GUIDE.dir){const g=GUIDE;GUIDE=null;GNX=null;
    if(!g.auto)setTimeout(()=>{if(mode==='map'&&!active)showBanner(g.q,enL()?'You have arrived':'Llegaste')},600)}}return GNX}
function drawGuide(c,cx,cy){const g=guideStep();if(!g)return;let X,Y,dx=0,dy=0;
  if(g.dir){const o=exitOpenings().find(o=>o.d===g.dir);if(!o)return;const mid=o.cells[o.cells.length>>1];X=mid[0]*T-cx+T/2;Y=mid[1]*T-cy+VY+T/2;[dx,dy]=DV[g.dir]}
  else if(g.door){const [qx,qy]=g.door.split(',').map(Number);X=qx*T-cx+T/2;Y=qy*T-cy+VY;dy=-1}else return;
  const pul=(Math.sin(frame/6)+1)/2,on=X>8&&X<LW-8&&Y>8&&Y<LH-8;
  if(on){c.save();c.strokeStyle='rgba(255,236,150,'+(.5+.5*pul).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.arc(X,Y,10+6*pul,0,6.283);c.stroke();c.restore();return}
  // off screen: an arrow on the screen edge pointing at it
  const ang=Math.atan2(Y-LH/2,X-LW/2),r=Math.min((LW/2-14)/Math.abs(Math.cos(ang)||1e-6),(LH/2-14)/Math.abs(Math.sin(ang)||1e-6));
  const ax=LW/2+Math.cos(ang)*r,ay=LH/2+Math.sin(ang)*r;
  c.save();c.translate(ax,ay);c.rotate(ang);c.scale(1+.15*pul,1+.15*pul);c.beginPath();c.moveTo(9,0);c.lineTo(-5,-7);c.lineTo(-2,0);c.lineTo(-5,7);c.closePath();
  c.fillStyle='rgba(255,214,110,.95)';c.strokeStyle='rgba(30,20,40,.85)';c.lineWidth=2;c.fill();c.stroke();c.restore()}
(function(){const b=$('qbox');if(!b)return;let t0=0,hold=null;
  b.addEventListener('pointerdown',()=>{const now=performance.now();if(now-t0<350){clearTimeout(hold);hold=null;return guideOnly()}t0=now;hold=setTimeout(()=>{hold=null;guideOnly()},550)});
  b.addEventListener('pointerup',()=>{if(hold){clearTimeout(hold);hold=null}});
  function guideOnly(){if(mode!=='map')return;if(active&&active.kind==='say'){dlg.style.display='none';active=null}sfx('ok');say([guideHint(true)])}})();

/* ============================================================
   REPORT SOMETHING (Dec 7, beta feedback): from the menu, a note for the team with where the player is,
   copied or sent by e-mail. Notes are also kept on this device (kw_fb).
   ============================================================ */
const FB_EMAIL='';   // the beta inbox, when Brandon gives one
function fbInfo(){const P=questPending(),en=enL();
  return ['Ñampulkafe · '+(window.KEWUN_BUILD||'')+(window.KEWUN_MASTER?' · MAESTRO':''),
    (en?'Place: ':'Lugar: ')+CUR+' ('+P_x()+','+P_y()+') · '+(M&&M.name?M.name:''),
    (en?'Hero: ':'Héroe: ')+(S.hero||'')+' · kimün '+S.lvl+' · newen '+S.hp+'/'+maxHP()+' · piwke '+(S.piwke||0),
    (en?'Task: ':'Küdaw: ')+(P[0]?P[0].t:'—'),
    (en?'Gloss: ':'Glosa: ')+S.gloss+' · '+GRAF+' · '+(matchMedia('(pointer:coarse)').matches?'touch':'keys')+' · '+innerWidth+'×'+innerHeight,
    (()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes())})()].join('\n')}
function P_x(){return P?P.x:'?'}function P_y(){return P?P.y:'?'}
function openFeedback(back){const en=enL();let p=$('fbp');if(!p){p=document.createElement('div');p.id='fbp';p.className='box';dlg.parentNode.appendChild(p)}
  const info=fbInfo();
  p.innerHTML='<div class="hh"><b>'+esc(en?'Report something':'Informar algo')+'</b><button class="opt hx">'+esc(en?'Close':'Cerrar')+'</button></div>'
    +'<div class="fq">'+esc(en?'What happened? (stuck, a bug, a word that looks wrong, an idea)':'¿Qué pasó? (te quedaste atascado, un error, una palabra que se ve mal, una idea)')+'</div>'
    +'<textarea rows="4" maxlength="1500"></textarea><pre class="fi">'+esc(info)+'</pre>'
    +'<div class="fb"><button class="opt fc">'+esc(en?'Copy':'Copiar')+'</button><button class="opt fm">'+esc(en?'E-mail':'Correo')+'</button></div><div class="fs"></div>';
  p.style.display='flex';const ta=p.querySelector('textarea'),st=p.querySelector('.fs');
  ta.addEventListener('keydown',e=>e.stopPropagation());ta.addEventListener('keyup',e=>e.stopPropagation());setTimeout(()=>ta.focus(),50);
  const body=()=>ta.value.trim()+'\n\n'+info;
  const keep=()=>{try{const a=JSON.parse(localStorage.getItem('kw_fb')||'[]');a.push(body());localStorage.setItem('kw_fb',JSON.stringify(a.slice(-30)))}catch(_){}};
  const close=()=>{p.style.display='none';active=null;ta.blur();back&&back()};
  p.querySelector('.hx').onclick=e=>{e.stopPropagation();close()};
  p.querySelector('.fc').onclick=e=>{e.stopPropagation();keep();const ok=()=>{st.textContent=en?'Copied. Paste it in a message to the team.':'Copiado. Pégalo en un mensaje al equipo.'};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(body()).then(ok,()=>{ta.value=body();ta.select();try{document.execCommand('copy');ok()}catch(_){st.textContent=en?'Select the text and copy it.':'Selecciona el texto y cópialo.'}});
    else{ta.value=body();ta.select();try{document.execCommand('copy');ok()}catch(_){}}};
  p.querySelector('.fm').onclick=e=>{e.stopPropagation();keep();const u='mailto:'+FB_EMAIL+'?subject='+encodeURIComponent('Ñampulkafe beta')+'&body='+encodeURIComponent(body());
    let w=null;try{w=window.open(u,'_blank')}catch(_){}if(!w)try{location.href=u}catch(_){}
    st.textContent=en?'If no e-mail opened, use Copy.':'Si no se abrió el correo, usa Copiar.'};
  active={kind:'fb',a(){},b(){close()}}}

/* hold A (Z, Enter, Space) or hold a finger on the dialogue box to run through the lines quickly */
addEventListener('keydown',e=>{if(!e.repeat||!active||active.kind!=='say')return;if(!['z','Z','Enter',' ','x','X'].includes(e.key))return;
  if(performance.now()-SAYT>130){e.preventDefault();active.a()}});
(function(){let iv=null,to=null;const stop=()=>{clearTimeout(to);clearInterval(iv);to=iv=null};
  dlg.addEventListener('pointerdown',()=>{stop();to=setTimeout(()=>{iv=setInterval(()=>{if(active&&active.kind==='say'&&dlg.style.display!=='none')active.a();else stop()},170)},500)});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>dlg.addEventListener(ev,stop))})();

/* ============================================================
   THE SCREEN TOUR (from Kewün's kuku tour): after the first fight beside Liwen, she points at each thing on the screen in turn.
   The button she is talking about glows; it can be seen again from Configuración.
   ============================================================ */
function screenTour(done){const touch=matchMedia('(hover:none),(pointer:coarse)').matches;
  const st=[
    [null,L('Liwen','Ka kiñe dungu, '+nm()+'.','Una cosa más, '+nm()+'.','One more thing, '+nm()+'.')],
    [null,touch?N('Camina con las flechas del pad. Para hablar con alguien o mirar algo, ponte frente a él y toca A.','Walk with the arrows on the pad. To talk to someone or look at something, face it and tap A.')
              :N('Camina con las flechas. Para hablar con alguien o mirar algo, ponte frente a él y presiona Z o Enter.','Walk with the arrow keys. To talk to someone or look at something, face it and press Z or Enter.')],
    [null,N('Los caminos a otras tierras están marcados con flechas doradas en el borde del mapa. Al acercarte aparece el nombre de la tierra. Si las flechas están grises, ese camino todavía está cerrado.','The roads to other lands are marked with gold arrows at the edge of the map. As you come close, the name of the land appears. If the arrows are grey, that road is still closed.')],
    ['qbox',N('A la derecha está tu küdaw: lo que tienes pendiente. Cuando aparece algo nuevo, el número se pone rojo. Tócalo'+(touch?'':' (o presiona K)')+' para ver la lista; mantenlo apretado para que te muestre el camino.','On the right is your küdaw: what you still have to do. When something new appears, the number turns red. Tap it'+(touch?'':' (or press K)')+' to see the list; hold it to be shown the way.'),'q'],
    [touch?'mbtn':null,N('En el menú'+(touch?' (☰)':' (M)')+' están tus cosas, tu estado, tus palabras, tu küdaw y la configuración.','In the menu'+(touch?' (☰)':' (M)')+' are your things, your status, your words, your küdaw and the settings.'),'m'],
    [null,N('Tu avance se guarda solo. Cuando una palabra en un diálogo está subrayada, tócala para ver cómo se arma.','Your progress saves itself. When a word in a dialogue is underlined, tap it to see how it is built.')]];
  let i=0;const clr=()=>{document.querySelectorAll('.tourhi').forEach(e=>e.classList.remove('tourhi'))};
  const step=()=>{clr();if(i>=st.length){TOUR=null;dlg.classList.remove('tourup');S.flags.tour_done=1;persist();return done&&done()}
    const [id,line]=st[i++];TOUR={q:1,m:1};if(typeof qboxSync==='function')qboxSync();
    const el=id&&$(id);if(el)el.classList.add('tourhi');dlg.classList.toggle('tourup',false);say([line],step)};
  step()}
/* after Liwen's first fight and the exchange of names, the tour */
{const _am=kyAfterMeet;kyAfterMeet=function(){const _say=say;let n=0;say=function(lines,cb){n++;if(n===1){const cb2=()=>{say=_say;if(S.flags.tour_done)return cb&&cb();screenTour(cb)};return _say.call(this,lines,cb2)}return _say.apply(this,arguments)};
  try{return _am.apply(this,arguments)}finally{if(n===0)say=_say}}}

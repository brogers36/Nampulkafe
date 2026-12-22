/* Dec 19 (Brandon): "For bosses to be defeated, players need to answer review questions while they are flashing, just like in Kewün,
   and if they get it wrong, the boss recovers 30% health."
   When a boss falls in Kuyfi it stays flashing and a review question comes up: first what the player has missed, then what Kuyfi has
   taught (the same pool as the Wiñochillkatun), then Kewün's general questions if Kuyfi's pool is still thin. Right: the boss falls and
   the fight ends as before. Wrong: the boss gets back 30% of its strength, and the fight goes on. Every boss question is asked again
   each time the boss is brought down. */
function kyBossQ(){const en=S.gloss==='en',P=[],kq=typeof _qkey==='function'?_qkey:(q=>q&&q.m);
  try{for(const m of missList())if(m&&m.q&&m.q.m&&m.q.m[0]!=='⧉'&&Array.isArray(m.o)&&m.o.length>1)P.push({q:m.q,o:m.o,a:m.a,w:3})}catch(e){}
  try{for(const p of kyRevPool())if(p.o&&p.o.length>1)P.push({q:p.q,o:p.o,a:p.a,w:2})}catch(e){}
  if(P.length<4){try{for(const p of lanPool())if(p.o&&p.o.length>1)P.push({q:p.q,o:p.o,a:p.a,w:1})}catch(e){}}
  if(!P.length)for(const Q of NGENQ){const op=Q.o.map(o=>Array.isArray(o)?(en?o[1]:o[0]):o);P.push({q:{m:'«'+Q.m+'»',es:Q.es,en:Q.en},o:op,a:op[Q.a],w:1})}
  const last=B&&B.kyQlast,pool=P.filter(p=>kq(p.q)!==last),use=pool.length?pool:P;
  let t=use.reduce((a,p)=>a+p.w,0)*Math.random();for(const p of use){t-=p.w;if(t<=0)return p}return use[use.length-1]}
function kyBossAsk(qb,again){
  const Q=kyBossQ();B.kyQ=Q;B.kyQlast=typeof _qkey==='function'?_qkey(Q.q):Q.q.m;qb.dead=false;qb.fadeT=0;qb.hit=0;qb.hp=0;qb.stag=1;
  const intro=again?[]:[N(qb.label+' se tambalea y parpadea, a punto de caer... Para vencerlo, responde bien.',qb.label+' staggers and flickers, about to fall... To defeat it, answer well.')];
  say(intro.concat([L('','Kiñe ramtun.','«Una pregunta. Si respondes bien, tu palabra será el golpe final.»','"One question. Answer well, and your word will be the final blow."')]),()=>{
    const opts=kyRevSh(Q.o).map(o=>({m:o,v:o}));
    choose(Object.assign({},Q.q),opts,v=>{
      const good=v===Q.a;try{track('jefe',good,Q.q,Q.o,Q.a)}catch(e){}
      if(good){sfx('lvl');B.flash=16;B.shake=10;qb.hp=0;qb.stag=0;B.kyQok=1;B.qok=1;
        return say([N('Respondes, y la palabra sale de ti como un golpe de luz. '+qb.label+' cae.','You answer, and the word leaves you like a blow of light. '+qb.label+' falls.')],victory)}
      sfx('bad');qb.stag=0;const rg=Math.max(1,Math.round((qb.max||ET[qb.t].hp)*.3));qb.hp=Math.min(qb.max||ET[qb.t].hp,rg);
      const dot=x=>/[.!?»]$/.test(String(x))?x:x+'.',ans0=S.gloss==='en'&&typeof OPT_EN!=='undefined'&&OPT_EN[Q.a]?OPT_EN[Q.a]:Q.a,ans=dot(ans0);
      say([N('La palabra se te escapa... '+qb.label+' se endereza y recupera fuerzas (+'+rg+'). La respuesta era: '+dot(Q.a),'The word slips away... '+qb.label+' straightens and recovers strength (+'+rg+'). The answer was: '+ans)],()=>{if(B)enemyPhase()})
    },false,true)})}
{const _v=victory;victory=function(){
  if(B&&S.flags&&S.flags.ky_open&&!B.kyQok&&!(B.defA)&&!(B.ngenA)&&!(B.o&&(B.o.arena||B.o.kytut))){
    const qb=B.en.find(e=>ET[e.t]&&ET[e.t].boss&&e.hp<=0);
    if(qb)return kyBossAsk(qb)}
  return _v.apply(this,arguments)}}
/* a boss brought down again after a wrong answer is asked again (B.kyQok is only set by a right answer) */

/* ============================================================
   ÑAMPULKAFE · the master copy's list (Dec 22): only this game's checkpoints. The engine's Kewün and Kuyfi checkpoints are
   taken out of the list (their maps are still in the engine, but a new state here is a Ñampulkafe state).
   ============================================================ */
function nmMasterSet(){if(typeof MCHK==='undefined'||typeof MSET==='undefined')return false;
  if(!MCHK.some(c=>/^Ñampulkafe/.test(c.m))){
    Object.assign(MSET,{nmdog:s=>{s.flags.nm_dog=1},nmc1in:s=>{s.flags.nm_c1_in=1;s.flags.nm_c1_arr=1},
      nmc1lof:s=>{for(const f of ['nm_c1_lonko','nm_c1_pew','nm_c1_papay'])s.flags[f]=1},
      nmc1m1:s=>{s.flags.nm_c1_m1=1},nmc1m2:s=>{s.flags.nm_c1_m2=1;s.flags['t:n1_lolo2:10,5']=1},
      nmc1boss:s=>{s.flags.nm_c1_boss=1;s.flags.nm_c1_rayen=1},nmc1done:s=>{s.flags.nm_c1_done=1;s.flags.nm_h_ulk_1=1;s.flags.nm_c1_kids=1;s.flags.nm_c1_weave=1},nw:s=>{s.flags.nm_dog=1;s.flags.nw_in=1;s.flags.nw_rift1=1},nk3:s=>{s.flags.nk_1=1;s.flags.nk_2=1;s.flags.nk_3=1;s.flags.nw_h1=1}});
    const b=['nmdog','nw','nmc1in'];
    MCHK.unshift(
      {m:'Ñampulkafe · Prólogo',es:'El camino de los años: Kallfütrewa y los cinco anillos',en:'The road of the years: Kallfütrewa and the five rings',lvl:2,at:['nm_rupu',4,7],set:[]},
      {m:'Ñampulkafe · Wallmapu · Kuyfi',es:'El mundo abierto, en el pasado, cerca de Pire lof',en:'The open world, in the past, near Pire lof',lvl:3,at:['nw_k',NWR.pew[0],NWR.pew[1]+1],set:['nw']},
      {m:'Ñampulkafe · Wallmapu · Fantepu',es:'El mundo abierto, ahora, en Concepción',en:'The open world, now, in Concepción',lvl:4,at:['nw_f',NWR.con[0],NWR.con[1]+1],set:['nw']},
      {m:'Ñampulkafe · Wallmapu · Küpakalechi antü',es:'El mundo abierto, en el futuro, en Temuko',en:'The open world, in the future, in Temuco',lvl:5,at:['nw_z',NWR.tem[0],NWR.tem[1]+1],set:['nw']},
      {m:'Ñampulkafe · Kachilla lelfün',es:'El trigal: la madre y los dos hermanos que no se hablan',en:'The wheat field: the mother and the two brothers who do not speak',lvl:3,at:['nw_k',42,41],set:['nw']},
      {m:'Ñampulkafe · Kachilla lelfün · la conversación',es:'Los dos hermanos ya están en el trigal: contra el silencio',en:'Both brothers are at the wheat field: against the silence',lvl:4,at:['nw_k',41,39],set:['nw','nk3']},
      {m:'Ñampulkafe · Cap. 1 · la loma',es:'Recién llegado: la loma nevada, el lof abajo',en:'Just arrived: the snowy slope, the lof below',lvl:2,at:['n1_winkul',3,8],set:b},
      {m:'Ñampulkafe · Cap. 1 · el lof',es:'Pire lof, antes de hablar con nadie',en:'Pire lof, before talking to anyone',lvl:3,at:['n1_lof',3,8],set:b},
      {m:'Ñampulkafe · Cap. 1 · la cueva',es:'Pire lolo, piso 1: los bloques y el primer jefecito',en:'Pire lolo, floor 1: the blocks and the first miniboss',lvl:4,at:['n1_lolo1',1,5],set:b.concat(['nmc1lof'])},
      {m:'Ñampulkafe · Cap. 1 · piso 2',es:'Pire lolo, piso 2: la puerta que habla y el segundo jefecito',en:'Pire lolo, floor 2: the talking door and the second miniboss',lvl:4,at:['n1_lolo2',19,2],set:b.concat(['nmc1lof','nmc1m1'])},
      {m:'Ñampulkafe · Cap. 1 · Ülkantulayay',es:'La pelea con Ülkantulayay, el primer juramento',en:'The fight with Ülkantulayay, the first oath',lvl:5,at:['n1_den',8,10],set:b.concat(['nmc1lof','nmc1m1','nmc1m2'])},
      {m:'Ñampulkafe · Cap. 1 · el final',es:'Los cantos volvieron: la ruka de Pewenray',en:'The songs are back: Pewenray\'s ruka',lvl:5,at:['n1_ruka1',6,7],set:b.concat(['nmc1lof','nmc1m1','nmc1m2','nmc1boss'])},
      {m:'Ñampulkafe · después del cap. 1',es:'De vuelta en el camino de los años, con la primera mitad',en:'Back on the road of the years, with the first half',lvl:5,at:['nm_rupu',8,5],set:b.concat(['nmc1lof','nmc1m1','nmc1m2','nmc1boss','nmc1done'])})}
  for(let i=MCHK.length-1;i>=0;i--)if(!/^Ñampulkafe/.test(MCHK[i].m))MCHK.splice(i,1);
  return true}
{let n=0;const iv=setInterval(()=>{try{nmMasterSet()}catch(e){}if(++n>40)clearInterval(iv)},400)}

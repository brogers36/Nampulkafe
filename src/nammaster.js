/* ============================================================
   ÑAMPULKAFE · the master copy's list (Dec 22): only this game's checkpoints. The engine's Kewün and Kuyfi checkpoints are
   taken out of the list (their maps are still in the engine, but a new state here is a Ñampulkafe state).
   ============================================================ */
function nmMasterSet(){if(typeof MCHK==='undefined'||typeof MSET==='undefined')return false;
  if(!MCHK.some(c=>/^Ñampulkafe/.test(c.m))){
    Object.assign(MSET,{tka:s=>{for(const f of ['tk_in','tk_man','tk_suy','tk_kuy'])s.flags[f]=1},tkb:s=>{for(let i=0;i<5;i++)s.flags['tk_r'+i]=1},tkc:s=>{s.flags.tk_mesa=1},tkd:s=>{s.flags.tk_boss=s.flags.tk_m1=s.flags.tk_m2=1},cla:s=>{s.flags.sp_in=1;s.flags.cl_q=1;s.flags.cl_maki=s.flags.cl_kofke=s.flags.cl_wang=1},clb:s=>{s.flags.cl_met=s.flags.cl_note=1},kia:s=>{for(const f of ['ki_in','ki_llan','ki_lik'])s.flags[f]=1},kib:s=>{s.flags.ki_noche=1;s.flags.ki_pas=1},kic:s=>{s.flags.ki_alt=1},kid:s=>{s.flags.ki_boss=1;s.flags.ki_m1=1;s.flags.ki_m2=1},nmdog:s=>{s.flags.nm_dog=1},nmc1in:s=>{s.flags.nm_c1_in=1;s.flags.nm_c1_arr=1},
      nmc1lof:s=>{for(const f of ['nm_c1_lonko','nm_c1_pew','nm_c1_papay'])s.flags[f]=1},
      nmc1m1:s=>{s.flags.nm_c1_m1=1},nmc1m2:s=>{s.flags.nm_c1_m2=1;0},
      nmc1boss:s=>{s.flags.nm_c1_boss=1;s.flags.nm_c1_rayen=1},nmc1done:s=>{s.flags.nm_c1_done=1;s.flags.nm_h_ulk_1=1;s.flags.nm_c1_kids=1;s.flags.nm_c1_weave=1},nw:s=>{s.flags.nm_dog=1;s.flags.nw_in=1;s.flags.nw_rift1=1},ncp:s=>{s.flags.nc_in=1;s.flags.nc_ans=1;s.flags.nc_zoi=1;s.flags.nc_pam=1;s.flags.nm_h_ulk_1=1},kaone:s=>{s.flags.ka_first=1},kasix:s=>{s.flags.ka_first=1;for(const k of ['kaw','yag','sel','teh','aym','que'])s.flags['ka_'+k+'_done']=1},spq:s=>{for(const k of ['sp_in','sp_q'])s.flags[k]=1},sp8:s=>{for(const k of ['chi','ket','wey','adk','cha','mic','tra','awk']){s.flags['sp_'+k]=1;s.flags['sp_t_'+k]=1}},ncb:s=>{s.flags.nc_m1=1;s.flags.nc_m2=1},nce:s=>{s.flags.nc_boss=1},nk3:s=>{s.flags.nk_1=1;s.flags.nk_2=1;s.flags.nk_3=1;s.flags.nw_h1=1}});
    const b=['nmdog','nw','nmc1in'];
    MCHK.unshift(
      {m:'Ñampulkafe · Prólogo',es:'El camino de los años: Kallfütrewa y los cinco anillos',en:'The road of the years: Kallfütrewa and the five rings',lvl:2,at:['nm_rupu',4,7],set:[]},
      {m:'Ñampulkafe · Wallmapu · Kuyfi',es:'El mundo abierto, en el pasado, cerca de Pire lof',en:'The open world, in the past, near Pire lof',lvl:3,at:['nw_k',NWR.pew[0],NWR.pew[1]+1],set:['nw']},
      {m:'Ñampulkafe · Wallmapu · Fantepu',es:'El mundo abierto, ahora, en Concepción',en:'The open world, now, in Concepción',lvl:4,at:['nw_f',NWR.con[0],NWR.con[1]+1],set:['nw']},
      {m:'Ñampulkafe · Wallmapu · Küpakalechi antü',es:'El mundo abierto, en el futuro, en Temuko',en:'The open world, in the future, in Temuco',lvl:5,at:['nw_z',NWR.tem[0],NWR.tem[1]+1],set:['nw']},
      {m:'Ñampulkafe · Kachilla lelfün',es:'El trigal: la madre y los dos hermanos que no se hablan',en:'The wheat field: the mother and the two brothers who do not speak',lvl:3,at:['nw_k',42,41],set:['nw']},
      {m:'Ñampulkafe · Kachilla lelfün · la conversación',es:'Los dos hermanos ya están en el trigal: contra el silencio',en:'Both brothers are at the wheat field: against the silence',lvl:4,at:['nw_k',41,39],set:['nw','nk3']},
      {m:'Ñampulkafe · Concepción',es:'La ciudad, recién llegado',en:'The city, just arrived',lvl:4,at:['nc_waria',2,6],set:['nw']},
      {m:'Ñampulkafe · Concepción · el terminal',es:'Los andenes: las paradas de colores',en:'The platforms: the coloured stops',lvl:4,at:['nc_t1',1,6],set:['nw','ncp']},
      {m:'Ñampulkafe · Concepción · las puertas',es:'Las puertas de embarque que mienten',en:'The boarding gates that lie',lvl:5,at:['nc_t2',1,5],set:['nw','ncp','ncb']},
      {m:'Ñampulkafe · Concepción · Wiñolayay',es:'La pelea con Wiñolayay',en:'The fight with Wiñolayay',lvl:5,at:['nc_den',8,9],set:['nw','ncp','ncb']},
      {m:'Ñampulkafe · Concepción · el final',es:'La puerta volvió: la casa verde',en:'The door is back: the green house',lvl:5,at:['nc_ruka',6,5],set:['nw','ncp','ncb','nce']},
      {m:'Ñampulkafe · San Pedro · el puente',es:'Recién llegado desde Concepción',en:'Just arrived from Concepción',lvl:5,at:['sp_hist',35,6],set:['nw','ncp']},
      {m:'Ñampulkafe · San Pedro · la Laguna Grande',es:'Laguna Grande, Idahue y Andalué',en:'Laguna Grande, Idahue and Andalué',lvl:5,at:['sp_lag',20,8],set:['nw','ncp','spq']},
      {m:'Ñampulkafe · San Pedro · Boca Sur',es:'Boca Sur, Michaihue y el humedal',en:'Boca Sur, Michaihue and the wetland',lvl:5,at:['sp_boca',30,9],set:['nw','ncp','spq']},
      {m:'Ñampulkafe · San Pedro · Lomas Coloradas',es:'La 160 y el tren',en:'The 160 and the train',lvl:5,at:['sp_lomas',18,12],set:['nw','ncp','spq']},
      {m:'Ñampulkafe · San Pedro · Rüngalfe',es:'Los ocho letreros listos: el humedal',en:'The eight signs done: the wetland',lvl:5,at:['sp_boca',36,9],set:['nw','ncp','spq','sp8']},
      {m:'Ñampulkafe · Candelaria',es:'El barrio y la casa amarilla',en:'The neighbourhood and the yellow house',lvl:5,at:['sp_cand',21,18],set:['nw','ncp','spq']},
      {m:'Ñampulkafe · Candelaria · Carmen Lienkura',es:'Con las tres cosas: la escena',en:'With all three things: the scene',lvl:5,at:['sp_cand',21,16],set:['nw','ncp','spq','cla']},
      {m:'Ñampulkafe · Candelaria · la chillka',es:'El lonko de los Huertos: traducir lo que dijeron',en:'The lonko of the Huertos: translating what they said',lvl:5,at:['sp_hist',15,12],set:['nw','ncp','spq','cla','clb']},
      {m:'Ñampulkafe · Kimlayay · la escuela',es:'El patio, recién llegado',en:'The yard, just arrived',lvl:5,at:['ki_patio',14,10],set:['nw']},
      {m:'Ñampulkafe · Kimlayay · el pasillo',es:'De noche, con la luz que camina',en:'At night, with the walking light',lvl:5,at:['ki_pas',1,12],set:['nw','kia','kib']},
      {m:'Ñampulkafe · Kimlayay · la clase',es:'El entretecho: los niños se enseñan entre ellos',en:'The attic: the children teach each other',lvl:5,at:['ki_alt',7,6],set:['nw','kia','kib']},
      {m:'Ñampulkafe · Kimlayay · las hojas',es:'Debajo de la escuela, piso 1',en:'Under the school, floor 1',lvl:5,at:['ki_d1',1,5],set:['nw','kia','kib','kic']},
      {m:'Ñampulkafe · Kimlayay · la tinta',es:'Debajo de la escuela, piso 2',en:'Under the school, floor 2',lvl:6,at:['ki_d2',1,6],set:['nw','kia','kib','kic']},
      {m:'Ñampulkafe · Kimlayay · la pelea',es:'La pelea con Kimlayay',en:'The fight with Kimlayay',lvl:6,at:['ki_den',8,9],set:['nw','kia','kib','kic']},
      {m:'Ñampulkafe · Kimlayay · el final',es:'De día: la cocina',en:'By day: the kitchen',lvl:6,at:['ki_coc',6,6],set:['nw','kia','kib','kic','kid']},
      {m:'Ñampulkafe · Tukulpalayay · la casa callada',es:'El patio, recién llegado',en:'The yard, just arrived',lvl:6,at:['tk_patio',17,9],set:['nw']},
      {m:'Ñampulkafe · Tukulpalayay · las sábanas',es:'Adentro, con las cinco cosas tapadas',en:'Inside, with the five things covered',lvl:6,at:['tk_ruka',9,8],set:['nw','tka']},
      {m:'Ñampulkafe · Tukulpalayay · las sillas',es:'La mesa: quién se sentaba dónde',en:'The table: who used to sit where',lvl:6,at:['tk_ruka',9,8],set:['nw','tka','tkb']},
      {m:'Ñampulkafe · Tukulpalayay · la ropa',es:'Adentro del ropero, piso 1',en:'Inside the wardrobe, floor 1',lvl:6,at:['tk_d1',1,5],set:['nw','tka','tkb','tkc']},
      {m:'Ñampulkafe · Tukulpalayay · los espejos',es:'Adentro del ropero, piso 2',en:'Inside the wardrobe, floor 2',lvl:7,at:['tk_d2',1,5],set:['nw','tka','tkb','tkc']},
      {m:'Ñampulkafe · Tukulpalayay · la pelea',es:'La pelea con Tukulpalayay',en:'The fight with Tukulpalayay',lvl:7,at:['tk_den',8,9],set:['nw','tka','tkb','tkc']},
      {m:'Ñampulkafe · Tukulpalayay · el final',es:'La mesa, después',en:'The table, afterwards',lvl:7,at:['tk_ruka',6,3],set:['nw','tka','tkb','tkc','tkd']},
      {m:'Ñampulkafe · Ka ke kewün · la puerta del sur',es:'En la costa sur, junto a la salida hacia los canales',en:'On the south coast, by the way out to the channels',lvl:4,at:['nw_k',19,85],set:['nw']},
      {m:'Ñampulkafe · Ka ke kewün · Kawésqar',es:'Los canales, en el pasado',en:'The channels, in the past',lvl:4,at:['ka_kaw',KA.kaw.at[0],KA.kaw.at[1]-1],set:['nw','kaone']},
      {m:'Ñampulkafe · Ka ke kewün · Yagan',es:'Las islas del sur, en el pasado',en:'The southern islands, in the past',lvl:4,at:['ka_yag',KA.yag.at[0],KA.yag.at[1]-1],set:['nw','kaone']},
      {m:'Ñampulkafe · Ka ke kewün · Selk\'nam',es:'La isla grande, en el pasado',en:'The great island, in the past',lvl:4,at:['ka_sel',KA.sel.at[0],KA.sel.at[1]-1],set:['nw','kaone']},
      {m:'Ñampulkafe · Ka ke kewün · Tehuelche',es:'La meseta, en el pasado',en:'The plateau, in the past',lvl:4,at:['ka_teh',KA.teh.at[0],KA.teh.at[1]-1],set:['nw','kaone']},
      {m:'Ñampulkafe · Ka ke kewün · Aymara',es:'El altiplano, ahora',en:'The high plain, now',lvl:4,at:['ka_aym',KA.aym.at[0],KA.aym.at[1]-1],set:['nw','kaone']},
      {m:'Ñampulkafe · Ka ke kewün · Quechua',es:'Ollagüe, ahora',en:'Ollagüe, now',lvl:4,at:['ka_que',KA.que.at[0],KA.que.at[1]-1],set:['nw','kaone']},
      {m:'Ñampulkafe · Ka ke kewün · Rapa Nui',es:'La isla, ahora (con las otras seis hechas)',en:'The island, now (with the other six done)',lvl:4,at:['ka_rap',KA.rap.at[0],KA.rap.at[1]-1],set:['nw','kasix']},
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

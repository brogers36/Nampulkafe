/* ============================================================
   Dec 19 (Brandon): "The dungeons are all the same color and vibe. Let's make them different colors ... There should be a mini boss
   on every dungeon floor like in Kewün too."
   1. Each of the eight caves has its own stone and its own cave music:
        Ifünche  frozen blue          Trufken  ash and embers       Mangiñ   flooded green      Koylatufe  violet
        Lüpümfe  scorched orange      Fitruñ   smoke grey-olive     Llalliñ  dark moss          Awkiñ      deep indigo
   2. Every floor that had no miniboss now has one, standing in front of the door to the way down, so it cannot be walked around:
      three of that cave's own wekufü, fought once.
   Still to do (told to Brandon): larger floors, a different shape for each cave, and more puzzles per floor.
   ============================================================ */
Object.assign(PALS,{
  kyc_ifun:{C0:'#0c1620',C1:'#243a4e',C2:'#345068',C3:'#5a7c98',CD:'#1c3040'},
  kyc_truf:{C0:'#161210',C1:'#3a302c',C2:'#4e423c',C3:'#70605a',CD:'#3a1c12'},
  kyc_mang:{C0:'#06181a',C1:'#12383a',C2:'#1c4e4e',C3:'#2e706c',CD:'#0e2e34'},
  kyc_koyl:{C0:'#140c1c',C1:'#30224a',C2:'#44325e',C3:'#644c84',CD:'#241838'},
  kyc_lupu:{C0:'#1a0a04',C1:'#48200e',C2:'#643016',C3:'#8c4a22',CD:'#3a1608'},
  kyc_fitr:{C0:'#101210',C1:'#2c302a',C2:'#3e443a',C3:'#5c6456',CD:'#22261e'},
  kyc_llal:{C0:'#081208',C1:'#1c3418',C2:'#2a4a24',C3:'#466c3a',CD:'#142a12'},
  kyc_awki:{C0:'#0a0c1e',C1:'#1c2250',C2:'#28306c',C3:'#404c94',CD:'#141a40'}});
const KY_CAVES={kyc_ifun:{maps:['kd1','kd2','kd3','kd_den'],song:'pewCave'},kyc_truf:{maps:['kt1','kt2','kt_den'],song:'puelCave'},kyc_mang:{maps:['kv1','kv1b','kv_den'],song:'wilCave'},
  kyc_koyl:{maps:['kf1','kf1b','kf_den'],song:'cave'},kyc_lupu:{maps:['kw1','kw1b','kw_den'],song:'puelCave'},kyc_fitr:{maps:['kw2','kw2b','kw2_den'],song:'pewCave'},
  kyc_llal:{maps:['kr1','kr1b','kr_den'],song:'wilCave'},kyc_awki:{maps:['kr2','kr2b','kr2_den'],song:'cave'}};
for(const pal in KY_CAVES)for(const id of KY_CAVES[pal].maps){const m=MAPS[id];if(!m)continue;m.pal=pal;if(SONGS[KY_CAVES[pal].song])m.song=KY_CAVES[pal].song}
/* the minibosses */
const KY_MINI_PRE=[['Tres sombras cuidan la puerta de la bajada. No se apartan.','Three shadows guard the door to the way down. They do not move aside.'],
  ['Delante de la puerta, tres wekufü esperan en fila, como si alguien los hubiera puesto ahí.','In front of the door three wekufü wait in a row, as if someone had set them there.'],
  ['La puerta de la bajada tiene guardianes: tres, y más grandes que los otros.','The door to the way down has its keepers: three, and bigger than the others.']];
(function(){let n=0;for(const id of ['kd1','kt1','kv1','kv1b','kf1','kf1b','kw1','kw1b','kw2','kw2b','kr1','kr1b','kr2','kr2b']){const m=MAPS[id];if(!m||!m.rows||!m.rows[5])continue;
  if((m.ents||[]).some(e=>e.mini||e.boss))continue;const c=m.rows[5][18];if(c!=='E'&&c!=='K'&&c!=='G')continue;
  const types=[...new Set((m.ents||[]).filter(e=>e.kind==='enemy').flatMap(e=>e.party))];if(!types.length)continue;
  const party=[types[0],types[1%types.length],types[2%types.length]],pre=KY_MINI_PRE[n++%KY_MINI_PRE.length];
  m.ents=(m.ents||[]).concat([{id:'kym_'+id,kind:'enemy',x:17,y:5,party,fixed:1,mini:1,flag:'kym_'+id,pre:[N(pre[0],pre[1])]}])}})();

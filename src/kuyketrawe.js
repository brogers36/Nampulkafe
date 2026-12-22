/* ============================================================
   Dec 19 (Brandon): "Ketrawe needs to be more populated ... Ketrawe needs more puzzles and side quests."
   People: a man bailing water out of his ruka, a grandmother by the kütral, two children in the mud, a dog, a woman under the rain,
   a sower looking at his drowned field, two sheep.
   Side quest «Küla fün»: the water carried off the grandmother's three bags of seed (the fields, the wet forest, the menoko).
   Puzzle «Antü ñi rüpü»: three carved stones in the fields, lit in the order of the day; a rock moves and uncovers a piwke.
   New Mapudungun lines are drafts for Brandon (docs/review.md).
   ============================================================ */
(function(){const m=MAPS.kv_kellu;if(!m)return;
  const put=(id,x,y,ch)=>KYL_PUT(id,x,y,ch);
  /* ---- people ---- */
  m.ents.push(
    {id:'kvk_bail',kind:'npc',look:'kona',x:7,y:4,dir:'left',fixed:1,act:'wood',talk:()=>say([L('Kona','Ko müley ruka mew!','¡Hay agua en la ruka!','There is water in the ruka!'),N('Saca agua de su ruka con un balde de madera, una y otra vez. «Entra más de la que saco.»','He bails water out of his ruka with a wooden bucket, again and again. "More comes in than I take out."')]),bub:['Ko!','Mawünküley!']},
    {id:'kvk_gran',kind:'npc',look:'kuku',fem:1,x:10,y:5,dir:'left',fixed:1,seated:1,talk:()=>kvkGranTalk(),bub:['Tañi fün...','Mawünküley...']},
    {id:'kvk_kid1',kind:'npc',look:'child',x:2,y:8,path:[[2,8],[6,8]],pause:60,talk:()=>say([L('Pichi wentru','Fotra mew awkantuken!','¡Suelo jugar en el barro!','I usually play in the mud!'),N('Tiene barro hasta las orejas, y no parece importarle la lluvia.','He is muddy up to his ears, and the rain does not seem to bother him.')]),bub:['Fotra!','Ko!']},
    {id:'kvk_kid2',kind:'npc',look:'childf',fem:1,x:5,y:13,path:[[5,13],[1,13]],pause:80,talk:()=>say([L('Pichi domo','Mawün!','¡Lluvia!','Rain!'),N('Junta agua de lluvia en las manos y se la toma.','She catches rainwater in her hands and drinks it.')]),bub:['Mawün!']},
    {id:'kvk_dog',kind:'npc',look:'dog',x:30,y:6,path:[[30,6],[32,6]],pause:50,talk:()=>say([L('Trewa','Wau!','¡Guau!','Woof!'),N('El perro se sacude el agua encima de ti.','The dog shakes the water off all over you.')])},
    {id:'kvk_domo',kind:'npc',look:'weaver',fem:1,x:30,y:4,dir:'down',fixed:1,talk:()=>say([L('Domo','Mawünküley, mawünküley...','Está lloviendo, está lloviendo...','It is raining, it is raining...'),N('«Hace tantos días que llueve que ya no me acuerdo del sol. La leña no prende, la lana no seca.»','"It has rained for so many days that I no longer remember the sun. The firewood will not light, the wool will not dry."')]),bub:['Mawünküley...']},
    {id:'kvk_sower',kind:'npc',look:'walker',x:19,y:8,path:[[19,8],[24,8]],pause:120,talk:()=>say([L('Wentru','Tañi ketran!','¡Mi siembra!','My crop!'),N('Mira el campo anegado, con el agua hasta los tobillos. «Si no baja el río, este año no hay trigo.»','He looks at the flooded field, the water up to his ankles. "If the river does not go down, there is no wheat this year."')]),bub:['Tañi ketran...']},
    {id:'kvk_sh1',kind:'animal',look:'ofisa',x:5,y:6,pen:[4,6,8,6],talk:()=>say([L('Ufisa','Mee...','Bee...','Baa...')])},
    {id:'kvk_sh2',kind:'animal',look:'ofisa',x:28,y:1,pen:[27,1,30,1],talk:()=>say([L('Ufisa','Mee...','Bee...','Baa...')])});
  /* ---- the puzzle: the day in order ---- */
  put('kv_kellu',3,8,'N');put('kv_kellu',26,8,'N');put('kv_kellu',14,8,'N');put('kv_kellu',1,4,'I');
  m.pz={kind:'N',tiles:{'3,8':{lab:'puliwen',i:0},'26,8':{lab:'rangiantü',i:1},'14,8':{lab:'pun',i:2}},done:()=>{S.flags['pz:kv_kellu:st']=1;persist();if(!S.flags['t:kv_kellu:32,1'])grid[1][32]='C';say([L('','Pun!','La última piedra se enciende. Al norte, junto a los árboles, se oye cómo se corre una roca: había algo debajo.','The last stone lights up. To the north, by the trees, you hear a rock sliding away: there was something under it.'),praise()])},
    hint:N('Pista: el día en orden: puliwen (la madrugada), rangiantü (el mediodía), pun (la noche).','Hint: the day in order: puliwen (dawn), rangiantü (noon), pun (night).')};
  m.chests=Object.assign({},m.chests,{'32,1':'piwke'});
  m.signs=Object.assign({},m.signs,{'1,4':[N('Un palo con tres marcas talladas, una sobre otra: un sol que sale, un sol alto, una luna. Debajo: «Antü ñi rüpü». El camino del día. Hay tres piedras talladas en los campos.','A post with three carved marks, one above the other: a rising sun, a high sun, a moon. Below: «Antü ñi rüpü». The path of the day. There are three carved stones in the fields.')]});
  /* ---- the side quest: three bags of seed ---- */
  put('kv_kellu',2,13,'x');if(MAPS.kv_mawida)put('kv_mawida',1,9,'x');if(MAPS.kv_menoko)put('kv_menoko',31,10,'x');
  for(const id of ['kv_kellu','kv_mawida','kv_menoko'])if(MAPS[id])MAPS[id].pickStyle='kvsack';
  Object.assign(KQ_PICK,{'kv_kellu:2,13':'kvsack','kv_mawida:1,9':'kvsack','kv_menoko:31,10':'kvsack'});
})();
{const _pc=pickCanvas;pickCanvas=function(style,v){if(style!=='kvsack')return _pc.apply(this,arguments);const k='pkkvsack';if(PCACHE[k])return PCACHE[k];const [cvs,c]=mk(20,26);
  ell(c,10,24,6,2,'rgba(0,0,0,.3)');ell(c,10,19,6,5,'#b89a62');ell(c,9,18,4,3,'#d4b87c');R(c,8,12,4,3,'#b89a62');R(c,7,13,6,1,'#6a4a28');R(c,8,11,4,1,'#d4b87c');R(c,12,20,2,2,'#8a6e40');return PCACHE[k]=cvs}}
{const _ps=pickSpot;pickSpot=function(x,y){if(KQ_PICK[CUR+':'+x+','+y]!=='kvsack')return _ps.apply(this,arguments);const F=S.flags,k='pick:'+CUR+':'+x+','+y;
  if(!F.kvq_sack_ask)return say([N('Un saquito de lana, mojado y amarrado con un hilo rojo. Alguien lo perdió con la crecida.','A little woollen bag, wet and tied with a red thread. Someone lost it in the flood.')]);
  setTileFlag(x,y);F[k]=1;F.kvq_sack=(F.kvq_sack||0)+1;persist();sfx('pick');
  return say([L('','Fün','Un saquito de semillas de la abuela. Llevas '+F.kvq_sack+' de 3.','One of the grandmother\'s bags of seed. You have '+F.kvq_sack+' of 3.')])}}
function kvkGranTalk(){const F=S.flags;
  if(F.kvq_sack_done)return say([L('Kuse','Pewün mew ketran müleay.','En primavera habrá siembra.','In spring there will be a sowing.'),N('La abuela tiene los tres saquitos colgados sobre el kütral, secándose.','The grandmother has the three little bags hung over the kütral, drying.')]);
  if(!F.kvq_sack_ask){F.kvq_sack_ask=1;persist();
    return say([L('Kuse','Tañi fün... ko yeñmarkeenew.','Mis semillas... se las llevó el agua.','My seeds... the water took them.'),
      N('«Tres saquitos de lana, amarrados con hilo rojo. Uno se quedó por aquí, en los campos. Otro se fue con el agua hacia el monte mojado, al sur. Y otro, más lejos: al menoko. Sin esa semilla no hay siembra.»','"Three little woollen bags, tied with red thread. One stayed around here, in the fields. Another went with the water toward the wet forest, to the south. And another, further: to the menoko. Without that seed there is no sowing."')])}
  if((F.kvq_sack||0)<3)return say([L('Kuse','Küla fün.','Tres saquitos de semilla.','Three bags of seed.'),N('«Llevas '+(F.kvq_sack||0)+' de 3. Los campos, el monte mojado, el menoko.»','"You have '+(F.kvq_sack||0)+' of 3. The fields, the wet forest, the menoko."')]);
  kyAsk3({m:'___',es:'Le entregas los saquitos: «te las daré».',en:'You hand her the bags: "I will give them to you".'},[['eluaeyu','te daré','I will give you'],['eluaen','me darás','you will give me'],['eluafiñ','le daré','I will give him/her']],'eluaeyu',
    {eluaen:['-en es de ti a mí: «me darás». Tú le das a ella: -eyu.','-en is from you to me: "you will give me". You give to her: -eyu.'],eluafiñ:['-fiñ es a una tercera persona: «le daré». Le hablas a ella: -eyu.','-fiñ is to a third person: "I will give him/her". You are speaking to her: -eyu.']},
    ()=>{F.kvq_sack_done=1;S.gold+=40;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');
      say([L(S.name,'Eluaeyu!','¡Te las daré!','I will give them to you!'),praise(),N('La abuela aprieta los tres saquitos contra el pecho. Te da dos lawen y '+numP(40)+' ngülliw.','The grandmother presses the three little bags to her chest. She gives you two lawen and '+numP(40)+' ngülliw.')])})}
if(typeof KQM!=='undefined'){KQM.kvk_gran=F=>!F.kvq_sack_done;KQS.add('kvk_gran')}
if(typeof KY_SPARK!=='undefined')for(const [map,x,y] of [['kv_kellu',2,13],['kv_mawida',1,9],['kv_menoko',31,10]])KY_SPARK.push({map,x,y,on:F=>F.kvq_sack_ask&&!F['pick:'+map+':'+x+','+y]});
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments),F=S.flags;
  if(F.kvq_sack_ask){const done=!!F.kvq_sack_done;QL.push({t:'Küla fün',done,es:'Los tres saquitos de semilla de la abuela de Ketrawe: los campos, el monte mojado, el menoko.',en:'The three bags of seed of Ketrawe\'s grandmother: the fields, the wet forest, the menoko.'});
    ls.splice(Math.max(0,ls.length-1),0,L('',(done?'■ ':'▶ ')+'Küla fün · '+(F.kvq_sack||0)+'/3',(done?'(hecho) ':'')+'Los tres saquitos de semilla de la abuela de Ketrawe: los campos, el monte mojado, el menoko.',(done?'(done) ':'')+'The three bags of seed of Ketrawe\'s grandmother: the fields, the wet forest, the menoko.'))}
  return ls}}
/* the uncovered chest comes back on every visit until it is opened */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);try{if(id==='kv_kellu'&&S.flags['pz:kv_kellu']&&!S.flags['t:kv_kellu:32,1']&&grid[1])grid[1][32]='C'}catch(e){}return r}}

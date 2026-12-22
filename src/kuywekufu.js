/* ============================================================
   KUYFI MAPU · THE WEKUFÜ OF EACH SEASON (Dec 12)
   Pukem had sixteen creatures of its own; the later seasons fought Game 1's old roster and Pukem's leftovers
   (even the frost dog in the autumn storm). Now each season has three of its own, born of what the season does:
     Pewün  kachu wekufü (the grass that grows over the path overnight; it regrows and seeds more of itself)
            trayenko wekufü (a spring torrent with a face; when it is cut in half, it runs on as two)
            kollof wekufü (a tangle of cochayuyo from the coast; it wraps Liwen and drags her out of cover)
     Walüng fillkun wekufü (a lizard of the hot stones; it darts under a stone, and basks when the sun shines)
            kachilla wekufü (a sheaf from the burnt fields; its smouldering chaff burns on you for three turns)
            chakay wekufü (a ball of chacay thorns that rolls with the hot wind; strike it and its thorns strike back)
     Rimü   tapül wekufü (a swirl of dead leaves; hit it and it scatters, and gathers again)
            changle wekufü (a mushroom of the rains; its spores lull Liwen to sleep)
            foki wekufü (a knot of voqui vine that drops from the trees and binds your arms: weaker blows)
   They replace some of the old roster in each season's maps (src: the SWAP table at the end), and the frost dog is gone
   from autumn. Placeholder art (re-tinted Game 1 figures) until Gemini's sprites come: docs/gemini_prompts_estaciones.txt.
   ============================================================ */
Object.assign(ET,{
  kachu:{name:'kachu wekufü',hp:30,atk:8,xp:22,gold:[10,14],bs:50,grow:1},
  trayenko:{name:'trayenko wekufü',hp:34,atk:8,xp:24,gold:[11,15],bs:54,split:1},
  kollof:{name:'kollof wekufü',hp:36,atk:9,xp:26,gold:[12,16],bs:56,drag:1},
  fillkun:{name:'fillkun wekufü',hp:28,atk:10,xp:26,gold:[12,16],bs:40,hide:1,bask:1},
  kachilla:{name:'kachilla wekufü',hp:38,atk:9,xp:28,gold:[13,17],bs:58,chaff:1},
  chakay:{name:'chakay wekufü',hp:40,atk:9,xp:28,gold:[13,17],bs:46,thorns:1},
  tapul:{name:'tapül wekufü',hp:30,atk:10,xp:28,gold:[13,17],bs:48,fly:true,leaves:1},
  changle:{name:'changle wekufü',hp:34,atk:9,xp:30,gold:[14,18],bs:44,dream:1,spores:1},
  foki:{name:'foki wekufü',hp:44,atk:10,xp:32,gold:[15,19],bs:60,bind:1}});
const KY_SEASON_EN=['kachu','trayenko','kollof','fillkun','kachilla','chakay','tapul','changle','foki'];
Object.assign(KY_ART,{kachu:{src:'trawko',hue:70,sat:1.3,br:.95,k:.8},trayenko:{src:'kowek',hue:170,sat:1.2,br:1.35,k:1},
  kollof:{src:'nguruvilu',hue:50,sat:.8,br:.7,k:1},fillkun:{src:'kolokolo',hue:90,sat:1.1,br:1.05,k:.85},
  kachilla:{src:'mawek',hue:35,sat:1.6,br:1.2,k:1},chakay:{src:'kura',hue:20,sat:.9,br:.8,k:.85},
  tapul:{src:'mewlen',hue:25,sat:1.7,br:1.15,k:.95},changle:{src:'kowek',hue:330,sat:.55,br:1.1,k:.85},foki:{src:'nguruvilu',hue:95,sat:.7,br:.6,k:1.1}});
for(const t of KY_SEASON_EN){const a=KY_ART[t];
  if(typeof SPR2!=='undefined'&&SPR2[a.src]){SPR2[t]=SPR2[a.src];if(SPR2[a.src+'@b'])SPR2[t+'@b']=SPR2[a.src+'@b']}
  if(typeof GEMD!=='undefined'&&GEMD.sz&&GEMD.sz[a.src]&&!GEMD.sz[t]){const z=GEMD.sz[a.src];GEMD.sz[t]={cw:Math.round(z.cw*a.k),ch:Math.round(z.ch*a.k),bw:Math.round(z.bw*a.k),bh:Math.round(z.bh*a.k)}}}

/* the habits, for Kimün (-ke-) */
Object.assign(KY_HABIT,{
  kachu:{r:'tripa',pre:'Mapu mew ',es:'De la tierra suele salir.',en:'It usually comes out of the earth.'},
  trayenko:{r:'lef',pre:'Leufü mew ',es:'En el río suele correr.',en:'In the river it usually runs.'},
  kollof:{r:'tripa',pre:'Lafken mew ',es:'Del mar suele salir.',en:'It usually comes out of the sea.'},
  fillkun:{r:'tripa',pre:'Kura mew ',es:'De entre las piedras suele salir.',en:'It usually comes out from among the stones.'},
  kachilla:{r:'küpa',pre:'Antü mew ',es:'De día suele venir.',en:'It usually comes by day.'},
  chakay:{r:'lef',pre:'Kürüf mew ',es:'Con el viento suele correr.',en:'With the wind it usually runs.'},
  tapul:{r:'nagtu',pre:'Rimü mew ',es:'En otoño suele bajar.',en:'In autumn it usually comes down.'},
  changle:{r:'tripa',pre:'Mawün mew ',es:'Con la lluvia suele salir.',en:'With the rain it usually comes out.'},
  foki:{r:'nagtu',pre:'Aliwen mew ',es:'Del árbol suele bajar.',en:'It usually comes down from the tree.'}});

/* the bestiary pages */
if(typeof BEST!=='undefined')Object.assign(BEST,{
  kachu:['Pasto que crece en una noche sobre el camino. Si no lo cortas del todo, vuelve a crecer, y siembra más de sí mismo.','Grass that grows over the path in a single night. If you do not cut it all down, it grows back, and sows more of itself.'],
  trayenko:['Un torrente de primavera con cara. Córtalo por la mitad y sigue corriendo, en dos.','A spring torrent with a face. Cut it in half and it runs on, as two.'],
  kollof:['Una maraña de kollof de la costa. Se enrosca en quien te cubre y lo arrastra.','A tangle of cochayuyo from the coast. It coils around whoever covers you and drags them away.'],
  fillkun:['Una lagartija de las piedras calientes. Se mete bajo una piedra y sale de golpe; con sol, se tiende y se cura.','A lizard of the hot stones. It darts under a stone and comes out all at once; in the sun, it basks and heals.'],
  kachilla:['Una gavilla de los campos quemados. Su paja humea, y la que se te pega te quema tres turnos.','A sheaf from the burnt fields. Its chaff smoulders, and what sticks to you burns for three turns.'],
  chakay:['Una bola de espinas de chakay que rueda con el viento caliente. Si la golpeas, sus espinas te golpean a ti.','A ball of chacay thorns that rolls with the hot wind. Strike it, and its thorns strike you.'],
  tapul:['Un remolino de hojas muertas. Cuando lo golpeas, se deshace en hojas y se vuelve a juntar.','A swirl of dead leaves. When you strike it, it scatters into leaves and gathers again.'],
  changle:['Un hongo de las lluvias de otoño. Sus esporas dan sueño: Liwen bosteza y se le cierra la boca.','A mushroom of the autumn rains. Its spores bring sleep: Liwen yawns and her mouth closes.'],
  foki:['Un nudo de foki que cae de los árboles. Te amarra los brazos y tus golpes pierden fuerza.','A knot of voqui vine that drops from the trees. It binds your arms and your blows lose their strength.']});
{const _bt=bestTips;bestTips=function(t){const r=_bt.apply(this,arguments),T=ET[t]||{},es=[],en=[];
  if(T.grow){es.push('vuelve a crecer y siembra más: córtalo rápido');en.push('it grows back and sows more: cut it down fast')}
  if(T.split){es.push('a la mitad de su fuerza se parte en dos');en.push('at half its strength it splits in two')}
  if(T.drag){es.push('arrastra a quien te cubre');en.push('it drags away whoever covers you')}
  if(T.bask){es.push('con sol se cura');en.push('the sun heals it')}
  if(T.chaff){es.push('su paja te quema tres turnos');en.push('its chaff burns you for three turns')}
  if(T.thorns){es.push('si lo golpeas, sus espinas te golpean');en.push('strike it and its thorns strike back')}
  if(T.leaves){es.push('golpeado, se deshace en hojas un turno');en.push('struck, it scatters into leaves for a turn')}
  if(T.spores){es.push('sus esporas hacen dormir a Liwen');en.push('its spores put Liwen to sleep')}
  if(T.bind){es.push('te amarra: tus golpes pierden fuerza');en.push('it binds you: your blows lose strength')}
  if(!es.length)return r;return [[r[0],...es].filter(Boolean).join('; '),[r[1],...en].filter(Boolean).join('; ')]}}

/* bound arms: blows lose strength */
{const _a=atk;atk=function(){return Math.max(1,_a.apply(this,arguments)-(typeof B!=='undefined'&&B&&B.kyWeak>0?3:0))}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B){if(B.kyWeak>0)B.kyWeak--}return _post.apply(this,arguments)}}

/* what they do in the enemy phase */
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};
  /* the chaff smoulders on you once per round, whoever acts first */
  if(B.kyBurn>0&&B._kyBt!==B.turn){B._kyBt=B.turn;B.kyBurn--;const k=2;S.hp=Math.max(1,S.hp-k);
    fx.push('La paja de la kachilla todavía te quema (−'+k+').');fxe.push('The sheaf\'s chaff still burns on you (−'+k+').');hitsFx.push(()=>pop(60,30,'-'+k,'#ffb050'))}
  if(!KY_SEASON_EN.includes(e.t))return _ea.apply(this,arguments);
  e.kt=(e.kt||0)+1;const hurt=e._lh!=null&&e.hp<e._lh;e._lh=e.hp;const read=e.read>0;
  const pt=B.pt&&B.pt.hp>0?B.pt:null;
  if(T.grow){if(e.hp<e.max){const h=Math.min(4,e.max-e.hp);e.hp+=h;e._lh=e.hp;fx.push(e.label+' vuelve a crecer (+'+h+').');fxe.push(e.label+' grows back (+'+h+').');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+h,'#80ff90')})}
    if(e.kt%3===0&&!e.seeded&&B.en.length<4&&!read){e.seeded=1;const ne=mkEnemy('kachu');ne.seeded=1;B.en.push(ne);relabel();fx.push(e.label+' suelta semillas al viento: brota otro kachu wekufü.');fxe.push(e.label+' lets seeds fly: another kachu wekufü sprouts.');hitsFx.push(()=>sfx('enc'));return true}
    return false}
  if(T.split){if(!e.split&&e.hp<=e.max/2&&e.hp>2&&B.en.length<4){e.split=1;const ne=mkEnemy('trayenko');ne.hp=ne.max=Math.max(2,Math.round(e.hp));ne.split=1;e.max=e.hp;B.en.push(ne);relabel();
      fx.push(e.label+' se parte como el agua contra una piedra: ahora corren dos.');fxe.push(e.label+' parts like water against a stone: now two run at you.');hitsFx.push(()=>sfx('enc'));return true}
    return false}
  if(T.drag){if(pt&&e.kt%2===0){B.coverPt=0;pt.guard=0;const k=Math.max(2,Math.round(T.atk*.6));pt.hp=Math.max(1,pt.hp-k);
      fx.push(e.label+' se enrosca en '+pt.name+' y la arrastra: ya no te cubre (−'+k+').');fxe.push(e.label+' coils around '+pt.name+' and drags her off: she no longer covers you (−'+k+').');
      hitsFx.push(()=>{pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')});return true}
    return false}
  if(T.bask&&B.wx&&B.wx.k==='antu'&&B.wx.t>0&&e.hp<e.max){const h=Math.min(5,e.max-e.hp);e.hp+=h;e._lh=e.hp;fx.push(e.label+' se tiende al sol (+'+h+').');fxe.push(e.label+' basks in the sun (+'+h+').')}
  if(T.hide){if(e.hidden){e.hidden=0;hitP(e,1.3,{es:' sale de debajo de una piedra y muerde',en:' darts out from under a stone and bites'});return true}
    if(!read&&e.kt%2===1){e.hidden=1;e.hideT=0;fx.push(e.label+' se mete bajo una piedra: no se ve dónde está.');fxe.push(e.label+' darts under a stone: you cannot see where it is.');return true}
    return false}
  if(T.chaff){if(e.kt%3===0){B.kyBurn=3;hitP(e,1,{es:' te sacude encima su paja encendida',en:' shakes its burning chaff over you'});hitsFx.push(()=>sfx('bad'));return true}return false}
  if(T.thorns){if(hurt){const k=2+rnd(2);S.hp=Math.max(1,S.hp-k);fx.push('Te clavas las espinas de '+e.label+' (−'+k+').');fxe.push('You catch '+e.label+'\'s thorns (−'+k+').');hitsFx.push(()=>pop(60,44,'-'+k,'#ff9060'))}
    if(e.kt%2===0){hitP(e,1.2,{es:' rueda sobre ti con el viento',en:' rolls over you with the wind'});return true}return false}
  if(T.leaves){if(e.hidden){e.hidden=0;hitP(e,1.2,{es:' se vuelve a juntar de golpe y te azota',en:' gathers itself all at once and lashes you'});return true}
    if(hurt&&!read){e.hidden=1;e.hideT=0;fx.push(e.label+' se deshace en hojas: no se ve dónde está.');fxe.push(e.label+' scatters into leaves: you cannot see where it is.');return true}
    return false}
  if(T.spores){if(e.kt%3===0){if(pt&&!(pt.mute>0)){pt.mute=2;fx.push(e.label+' suelta una nube de esporas: '+pt.name+' bosteza y se le cierran los ojos. Por dos turnos no hay -ayu.');fxe.push(e.label+' lets out a cloud of spores: '+pt.name+' yawns and her eyes close. No -ayu for two turns.')}
      else if((S.sp||0)>0){S.sp--;fx.push(e.label+' suelta una nube de esporas: te da sueño y se te va un punto de newen (−✦).');fxe.push(e.label+' lets out a cloud of spores: you grow drowsy and lose a newen point (−✦).');hitsFx.push(()=>pop(60,30,'−✦','#c0b8ff'))}
      else return false;hitsFx.push(()=>sfx('bad'));return true}return false}
  if(T.bind){if(e.kt%3===0&&!(B.kyWeak>0)){B.kyWeak=2;hitP(e,.8,{es:' te amarra los brazos: por dos turnos tus golpes pierden fuerza',en:' binds your arms: for two turns your blows lose strength'});return true}return false}
  return false}}

/* each season's own wekufü take the place of some of the old roster: in each enemy group, the first one of the old kind */
const KY_SWAP={kv_kellu:{trawko:'kachu',kowek:'trayenko'},kv_leufu:{kowek:'trayenko'},kv_mawida:{trawko:'kachu',kowek:'trayenko'},kv1:{kowek:'trayenko',nguruvilu:'kollof'},
  kv_menoko:{kowek:'trayenko',nguruvilu:'kachu'},kv_koypu:{nguruvilu:'trayenko'},kf_lafken:{kowek:'kollof',nguruvilu:'kollof',kuruf:'kollof'},kf1:{nguruvilu:'kollof',kowek:'trayenko'},kf_rayen:{trawko:'kachu'},
  kw_kellu:{dewu:'fillkun',kowek:'kachilla'},kw_pampa:{dewu:'fillkun',kutral:'kachilla',llufken:'chakay'},kw1:{kutral:'kachilla'},kw_pewen:{trawko:'chakay',chonchon:'fillkun'},kw_manke:{trawko:'chakay',kowek:'fillkun'},kw2:{trawko:'kachilla'},
  kr_lof:{dewu:'foki',laftrache:'changle'},kr1:{laftrache:'changle',dewu:'foki'},kr_kuru:{trangli:'tapul',laftrache:'tapul'},kr2:{trangli:'tapul',laftrache:'changle'},
  kr_rupu:{laftrache:'changle',dewu:'foki'},kr_pewen:{laftrache:'changle',dewu:'foki'}};
for(const id in KY_SWAP){const m=MAPS[id];if(!m)continue;const sw=KY_SWAP[id];
  for(const e of m.ents||[]){if(e.kind!=='enemy'||!e.party)continue;const done={};
    e.party=e.party.map(t=>{if(t==='trangli')return sw.trangli||t;if(t==='trawko')return sw.trawko||t;   /* Dec 19: every trawko, not only the first of a group: Kewün's Trawko is a secret boss (200 hp, seals) and was turning up as an ordinary wekufü */if(sw[t]&&!done[t]){done[t]=1;return sw[t]}return t})}}

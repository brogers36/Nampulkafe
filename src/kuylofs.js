/* ============================================================
   Dec 19 (Brandon): "Let's put a weichawe in each lof as well as a lof where they have trawuns to learn grammar and a
   nemulwe as well like in kewun."  Every lof of Kuyfi Mapu gets three rukas with a sign over the door:
     WEICHAWE  the red circle: fight again the great wekufü and the secret wekufü you have already beaten (opens after the Ifünche)
     TRAWÜN    a kimeltuchefe teaches the grammar of that season (the same grammar and questions as that season's carved stones)
     NEMÜLWE   a kimche teaches ten words of that lof, and reviews what you have learned (Wiñochillkatun)
   The words and sentences are the ones the game already uses; the lists are in docs/review.md for Brandon.
   ============================================================ */
const KYL_PUT=(id,x,y,ch)=>{const m=MAPS[id];m.rows=m.rows.slice();m.rows[y]=m.rows[y].slice(0,x)+ch+m.rows[y].slice(x+1)};
/* lof: [weichawe door, trawün door, nemülwe door]; n = a new ruka is drawn there (the others were rukas with no door) */
const KYL_DOOR={k_lof:[[25,3],[4,11],[13,3,1]],k_wlof:[[10,3,1],[20,3,1],[17,11,1]],kv_kellu:[[20,3,1],[22,6,1],[26,6,1]],
  kw_kellu:[[20,2,1],[25,6,1],[6,6,1]],kr_lof:[[30,3,1],[10,11,1],[14,11,1]],kp_lof:[[26,12],[3,8],[3,3]]};
const KYL_ROOM=['%%%%%%%%%%%%%%','%____________%','%____________%','%____________%','%____________%','%____________%','%____________%','%____________%','%%%%%%__%%%%%%'];
/* ---------- the words (ten a lof) ---------- */
const NEMW={
 k_lof:[['pukem','invierno','winter'],['pire','nieve','snow'],['trangliñ','escarcha, hielo','frost, ice'],['wütre','frío','cold'],['kütral','fuego','fire'],['mamüll','leña, madera','firewood, wood'],['makuñ','manta, poncho','poncho'],['tromü','nube','cloud'],['foye','canelo','canelo (winter\'s bark)'],['ufisa','oveja','sheep']],
 k_wlof:[['rüpü','camino','road'],['chadi','sal','salt'],['trufken','ceniza','ash'],['kura','piedra','stone'],['kal','lana, pelo','wool, hair'],['külon','maqui (el arbusto)','maqui (the bush)'],['wechun','punta, cumbre','tip, summit'],['lolo','cueva, hoyo','cave, hole'],['ruka','casa','house'],['wente','encima, arriba','on top, above']],
 kv_kellu:[['pewün','primavera','spring'],['mawün','lluvia','rain'],['leufü','río','river'],['ketran','siembra, cultivo','crop'],['mansun','buey','ox'],['rayen','flor','flower'],['fotra','barro','mud'],['menoko','humedal','wetland'],['trafkintu','intercambio','exchange'],['lelfün','campo, llanura','field, plain']],
 kw_kellu:[['walüng','verano','summer'],['kachilla','trigo','wheat'],['antü','sol; día','sun; day'],['kofke','pan','bread'],['mañke','cóndor','condor'],['kawellu','caballo','horse'],['kapüra','cabra','goat'],['dewü','ratón','mouse'],['üñüm','pájaro','bird'],['ko','agua','water']],
 kr_lof:[['rimü','otoño','autumn'],['ngülliw','piñón','pine nut'],['pewen','pewen (araucaria)','pewen (araucaria)'],['tapül','hoja','leaf'],['koyam','roble','oak'],['epew','cuento, relato','tale'],['ngürü','zorro','fox'],['kürüf','viento','wind'],['püdü','pudú','pudu'],['mawida','monte, bosque','forest']],
 kp_lof:[['kuku','abuela paterna','father\'s mother'],['laku','abuelo paterno','father\'s father'],['chuchu','abuela materna','mother\'s mother'],['cheche','abuelo materno','mother\'s father'],['ñuke','madre','mother'],['chaw','padre','father'],['peñi','hermano (de un hombre)','brother (of a man)'],['lamngen','hermana; hermano (de una mujer)','sister; brother (of a woman)'],['püñeñ','hijo, hija (de una mujer)','child (of a woman)'],['wenüy','amigo, amiga','friend']]};
const NEMTHEME={k_lof:['El invierno','Winter'],k_wlof:['El camino y la casa','The road and the house'],kv_kellu:['La siembra','The sowing'],kw_kellu:['La cosecha','The harvest'],kr_lof:['El bosque en otoño','The forest in autumn'],kp_lof:['La familia','The family']};
/* ---------- the grammar of each lof's trawün: the carved stones of that season ---------- */
const KYL_TRW={k_lof:{t:['-ke-: lo que pasa siempre','-ke-: what always happens'],st:['ke','ke2']},k_wlof:{t:['-ayu: tú y yo','-ayu: you and I'],st:['yu']},
  kv_kellu:{t:['-pe y -a-: pedir, y lo que va a pasar','-pe and -a-: asking, and what will happen'],st:['pe','a']},
  kw_kellu:{t:['-ayu, -aiñ y -nge-','-ayu, -aiñ and -nge-'],st:['in','nge']},kr_lof:{t:['-me-, -pa-, -rke- y -la-','-me-, -pa-, -rke- and -la-'],st:['me','rke']}};
(function(){for(const lof in KYL_DOOR){const L0=MAPS[lof];if(!L0)continue;L0.doors=Object.assign({},L0.doors||{});
  const base=id=>Object.assign({},MAPS.l_trawun,{region:L0.region,era:L0.era,bg:L0.bg,song:'lof',pal:'rukain',wall:'ruka',interior:1,floor:'_',w:14,h:9,chests:{},signs:{},stones:{},konew:{},doors:{},sbt:undefined});
  KYL_DOOR[lof].forEach(([dx,dy,nw],k)=>{
    if(nw)for(const yy of [dy-1,dy])for(const xx of [dx-1,dx,dx+1])KYL_PUT(lof,xx,yy,'R');
    const kind=['weichawe','trawun','nemulwe'][k],id=lof+'_'+kind,back={down:{to:lof,x:dx,y:dy+1}};
    if(kind==='weichawe'){MAPS[id]=Object.assign(base(id),{name:'Weichawe',g:{es:'La ruka del círculo rojo: aquí se vuelve a pelear con los wekufü ya vencidos',en:'The ruka of the red circle: here you fight again the wekufü you have already defeated'},song:'cave',arena:{x:6,y:3,w:2},rows:KYL_ROOM,edges:back,ents:[]});
      L0.doors[dx+','+dy]={to:id,x:6,y:7,req:'ky_ifun',reqMsg:[N('La puerta está amarrada con boqui negro. Desde adentro se oye un zumbido sordo, como de algo que espera.','The door is lashed shut with black vine. From inside comes a dull hum, like something waiting.')]}}
    else if(kind==='trawun'){const kp=lof==='kp_lof';
      MAPS[id]=Object.assign(base(id),{name:'Trawün ruka',g:{es:'La ruka del trawün: aquí la gente se reúne a aprender',en:'The trawün ruka: people gather here to learn'},rows:MAPS.l_trawun.rows,edges:back,
        ents:[{id:'kyl_trw_'+lof,kind:'npc',look:'lonko',x:7,y:2,dir:'down',fixed:1,talk:()=>kp?trawunTalk('lof'):kylTrawun(lof),bub:['Trawüaiñ!','Kimeltuaiñ...']},
          {kind:'npc',look:'kuku',fem:1,x:5,y:3,dir:'right',seated:1,fixed:1,talk:()=>trawunListener('lof',0)},{kind:'npc',look:'kona',x:9,y:3,dir:'left',seated:1,fixed:1,talk:()=>trawunListener('lof',1)},
          {kind:'npc',look:'child',x:5,y:5,dir:'up',seated:1,fixed:1,talk:()=>trawunListener('lof',2)},{kind:'npc',look:'weaver',fem:1,x:9,y:5,dir:'up',seated:1,fixed:1,talk:()=>trawunListener('lof',3)}]});
      L0.doors[dx+','+dy]={to:id,x:6,y:7}}
    else{MAPS[id]=Object.assign(base(id),{name:'Nemülwe',g:{es:'La ruka de las palabras',en:'The ruka of words'},
        rows:['%%%%%%%%%%%%%%','%____________%','%_U___U____U_%','%______F_____%','%____________%','%____________%','%____________%','%____________%','%%%%%%__%%%%%%'],edges:back,
        ents:[{id:'kyl_nem_'+lof,kind:'npc',look:'kuku',fem:1,x:7,y:2,dir:'down',fixed:1,talk:()=>nemTalk(lof),bub:['Mari mari!','Chem pingey tüfa?']}]});
      L0.doors[dx+','+dy]={to:id,x:6,y:7}}})}})();
/* ---------- Trawün ---------- */
function kylTrawun(lof){const D=KYL_TRW[lof],F=S.flags,fl='kyl_trw_'+lof,done=!!F[fl],en=S.gloss==='en',who='Kimeltuchefe',fp=S.fem?'a':'o';
  const strip=x=>{const m=/«([^»]*)»/.exec(x||'');return m?m[1]:(x||'')},stripE=x=>{const m=/"([^"]*)"\s*$/.exec(x||'');return m?m[1]:strip(x)};
  const qs=[];for(const k of D.st){const s=STONES[k];if(!s)continue;qs.push({say:[L(who,strip(s.intro[0].m),strip(s.intro[0].es),stripE(s.intro[0].en)),N(s.intro[1].es,s.intro[1].en)]});for(const q of s.qs)qs.push({q})}
  const finish=()=>{const ls=[L(who,'Fey tati. Pewkayal!','Eso es todo por hoy. ¡Hasta luego!','That is all for today. See you later!')];
    if(!done){F[fl]=1;S.xp+=10;S.gold+=20;sfx('lvl');ls.push(N('+10 kimün · +20 ngülliw.','+10 kimün · +20 ngülliw.'));persist()}
    say(ls,()=>{if(S.xp>=xpNeed())levelUpCheck()})};
  const run=i=>{if(i>=qs.length)return finish();const it=qs[i];if(it.say)return say(it.say,()=>run(i+1));
    const Q=it.q;choose(Q.q,kyShuf(Q.o.slice()).map(o=>({m:o,v:o})),v=>{if(v===null||v===undefined)return;try{track('trawün',v===Q.a,Q.q,Q.o,Q.a)}catch(e){}
      if(v===Q.a){sfx('ok');return say([L(who,'Kümey!','¡Muy bien!','Very good!')],()=>run(i+1))}
      sfx('bad');say([L(who,'Kangelu...','Casi...','Almost...'),N('Inténtalo de nuevo.','Try again.')],()=>run(i))},false,true)};
  say([done?L(who,'Mari mari! Kimeltuaiñ.','¡Volviste! ¿Repasamos?','You came back! Shall we go over it again?')
      :L(who,'Küme akunkonpayaimi fachi trawün.','Bienvenid'+fp+' a este trawün. Siéntate junto al kütral: hoy aprendemos juntos.','Welcome to this trawün. Sit by the kütral: today we learn together.')],()=>
    choose({m:'Trawüaiñ?',es:D.t[0],en:D.t[1]},[{m:'May',g:en?'Take the lesson'+(done?' again':''):'Tomar la lección'+(done?' otra vez':''),v:1},{m:'Fey wüla müten',g:en?'Later':'Después',v:0}],v=>{if(v)run(0)},true,true))}
/* ---------- Nemülwe (from Kewün's src/nemulwe.js) ---------- */
function nemLearned(lof){const n=(S&&S.nem)||{};return (NEMW[lof]||[]).filter(w=>n[w[0]]>0).length}
function nemTalk(lof){const en=enL(),T=NEMTHEME[lof],got=nemLearned(lof),tot=Object.keys(NEMW).length*10,all=Object.keys(NEMW).reduce((a,k)=>a+nemLearned(k),0);
  const first=!(S.flags||{})['nem:'+lof];S.flags['nem:'+lof]=1;
  const intro=first?[L('Kimche','Mari mari, '+nm()+'!','Esta es la nemülwe, la ruka de las palabras. Aquí puedes aprender palabras de este lof y repasar lo que ya aprendiste.','This is the nemülwe, the ruka of words. Here you can learn words of this lof and go over what you have already learned.')]
    :[L('Kimche','Mari mari, '+nm()+'!','¿Qué hacemos hoy?','What shall we do today?')];
  say(intro,function menu(){choose({m:'Nemülwe',es:'Palabras de este lof: '+got+'/10 · en total: '+all+'/'+tot,en:'Words of this lof: '+got+'/10 · in all: '+all+'/'+tot},[
    {m:en?'New words':'Palabras nuevas',g:(en?T[1]:T[0])+(got>=10?(en?' · all learned':' · todas aprendidas'):''),v:'n'},
    {m:'Wiñochillkatun',g:en?'Review: what you missed, and what you have learned':'Repaso: lo que fallaste y lo que has aprendido',v:'r'},
    {m:'Pewkayal!',g:en?'Leave':'Irte',v:'x'}],v=>{
      if(v==='n')nemLesson(lof,()=>nemTalk(lof));else if(v==='r')nemReview(()=>nemTalk(lof))},true)})}
function nemLesson(lof,back){const en=enL(),n=S.nem=S.nem||{},cap=x=>x.replace(/^./,c=>c.toUpperCase());
  let set=NEMW[lof].filter(w=>!(n[w[0]]>0)).slice(0,5);const fresh=set.length>0;
  if(!fresh)set=shuf(NEMW[lof].filter(w=>(n[w[0]]||0)<3)).slice(0,5);if(!set.length)set=shuf(NEMW[lof]).slice(0,5);
  const teach=fresh?[L('Kimche','Allkütunge.','Escucha. Te digo cinco palabras; después te pregunto.','Listen. I will say five words; then I will ask you.')].concat(set.map(w=>L('Kimche',cap(w[0])+'.',cap(w[1])+'.',cap(w[2])+'.')))
    :[L('Kimche','Ka rupa.','Ya conoces las diez. Vamos a repasar algunas.','You already know all ten. Let us go over some again.')];
  const olds=fresh?shuf(Object.values(NEMW).flat().filter(w=>n[w[0]]>0&&!set.includes(w))).slice(0,2):[],qset=set.concat(olds);
  say(teach,()=>{let ok=0;const pool=NEMW[lof].concat(...Object.values(NEMW));
    (function ask(i){
      if(i>=qset.length){S.xp+=ok;const done=NEMW[lof].every(w=>n[w[0]]>0),gift=done&&!S.flags['nemAll:'+lof];if(gift){S.flags['nemAll:'+lof]=1;S.xp+=5;S.items.lawen=(S.items.lawen||0)+1}persist();
        return say([L('Kimche',ok>=4?'Kümey!':'Ka rupa, wüla.',ok+' de '+qset.length+'. +'+(ok+(gift?5:0))+' kimün.'+(gift?' ¡Ya sabes las diez palabras de este lof! La kimche te regala un lawen.':''),
          ok+' of '+qset.length+'. +'+(ok+(gift?5:0))+' kimün.'+(gift?' You know all ten words of this lof! The kimche gives you a lawen.':''))],()=>{if(S.xp>=xpNeed())levelUpCheck();
          const left=NEMW[lof].filter(w=>!(n[w[0]]>0)).length;
          if(fresh&&left)return choose({m:'Kimche',es:'¿Otras '+Math.min(5,left)+'? Te quedan '+left+' palabras de este lof.',en:'Another '+Math.min(5,left)+'? You have '+left+' words of this lof left.'},
            [{m:'May',g:en?'Yes, more words':'Sí, más palabras',v:'y'},{m:'Wüla',g:en?'Later':'Después',v:'n'}],v=>{if(v==='y')nemLesson(lof,back);else back&&back()},true);
          back&&back()})}
      const w=qset[i],old=i>=set.length,dir=old?1:i%2,gi=en?2:1,others=shuf((old?pool:NEMW[lof]).filter(x=>x[0]!==w[0]&&x[gi]!==w[gi])).slice(0,2);
      const q=dir?{m:w[0],es:old?'De antes: ¿qué significa?':'¿Qué significa?',en:old?'From before: what does it mean?':'What does it mean?'}:{m:'___',es:'¿Cómo se dice «'+w[1]+'»?',en:'How do you say "'+w[2]+'"?'};
      const a=dir?w[gi]:w[0],opts=shuf([w].concat(others)).map(x=>dir?x[gi]:x[0]);
      choose(q,opts.map(o=>({m:o,v:o})),v=>{const good=v===a;try{track('nemülwe: palabras',good,q,opts,a)}catch(e){}
        if(good){ok++;sfx('ok');n[w[0]]=(n[w[0]]||0)+1;return ask(i+1)}
        sfx('bad');say([L('Kimche','Feyngelay.','Era: '+w[0]+', '+w[1]+'.','It was: '+w[0]+', '+w[2]+'.')],()=>ask(i+1))},false,false)})(0)})}
function nemReview(back){const n=(S&&S.nem)||{},en=enL(),gi=en?2:1,pool=Object.values(NEMW).flat(),learned=shuf(pool.filter(w=>n[w[0]]>0)).slice(0,6);
  if(!learned.length)return practice(back);   // nothing learned here yet: the game's own review
  let ok=0;(function ask(i){
    if(i>=learned.length){S.xp+=ok;persist();return say([L('Kimche',ok>=learned.length-1?'Kümey!':'Ka rupa, wüla.',ok+' de '+learned.length+'. +'+ok+' kimün.',ok+' of '+learned.length+'. +'+ok+' kimün.')],()=>{if(S.xp>=xpNeed())return levelUpCheck();
      choose({m:'Wiñochillkatun?',es:'¿Repasas también lo demás que has aprendido en el viaje?',en:'Do you also review the rest of what you have learned on the journey?'},[{m:'May',v:1},{m:'Wüla',v:0}],v=>{if(v)practice(back);else back&&back()},true)})}
    const w=learned[i],others=shuf(pool.filter(x=>x!==w&&x[gi]!==w[gi])).slice(0,2),o=shuf([w[gi]].concat(others.map(x=>x[gi])));
    choose({m:w[0],es:'¿Qué significa?',en:'What does it mean?'},o.map(x=>({m:x,v:x})),v=>{const good=v===w[gi];try{track('nemülwe: palabras',good)}catch(e){}
      if(good){ok++;n[w[0]]=(n[w[0]]||0)+1;sfx('ok');return ask(i+1)}sfx('bad');say([N('Era: '+w[gi]+'.','It was: '+w[gi]+'.')],()=>ask(i+1))},false,false)})(0)}
/* ---------- Weichawe: Kuyfi's own wekufü ---------- */
ARENA.length=0;
[['ifunche','ky_ifun','cave'],['trufken','ky_truf','cave'],['mangin','ky_mangin','cave'],['koylatufe','ky_koyla','cave'],['lupumfe','ky_lupum','cave'],['fitrun','ky_fitrun','cave'],['fllallin','ky_llalin','cave'],['awkin','ky_awkin','cave']]
  .forEach(([t,f,bg])=>ARENA.push({g:0,t,f,bg,av:null}));
for(const id in MAPS){const sb=MAPS[id].sbt;if(!/^k/.test(id)||!sb||!sb.boss||!/^ky_sb/.test(sb.flag))continue;ARENA.push({g:1,t:sb.boss,f:sb.flag,bg:MAPS[id].bg,av:null,from:id})}
/* Dec 20: the time eddy's three (its design: "after the tower it stays reachable from the arena menu") */
const KY_ARENA_G2=['Ellkachi Mapu','Ellkachi Mapu'];
for(const [t,f,m] of [['ed_noon','ed_noon_won','ed_leuf'],['ed_counter','ed_counter_won','ed_pilla'],['ed_heart0','ed_heart_won','ed_lof']])if(ET[t])ARENA.push({g:2,t,f,bg:(MAPS[m]&&MAPS[m].bg)||'field',av:null});
arenaOpen=function(){return !!(S&&S.flags&&S.flags.ky_ifun)};
{const _af=arenaFight;arenaFight=function(a){const k=a.from&&typeof KY_BGK_OF!=='undefined'?KY_BGK_OF[a.from]:(a.bg==='cave'?'k_cave':null);
  return _af.call(this,k&&typeof paintedBG==='function'&&paintedBG(k)?Object.assign({},a,{bg:k}):a)}}
arenaMenu=function(){const en=S.gloss==='en',have=ARENA.filter(a=>S.flags[a.f]),GRP=[['Los grandes wekufü','The great wekufü'],['Wekufü secretos','Secret wekufü']];
  const first=!S.flags.arena_seen;S.flags.arena_seen=1;
  const intro=first?[N('El círculo rojo late bajo tus pies como un piwke enfermo. No lleva a ningún lugar del mapu: lleva al Weichawe, donde los wekufü que ya venciste siguen esperando.','The red circle throbs under your feet like a sick piwke. It leads nowhere in the mapu: it leads to the Weichawe, where the wekufü you already defeated are still waiting.'),
      N('Aquí puedes volver a pelear con ellos para repasar tus palabras. Si pierdes, despiertas junto al círculo sin perder nada.','Here you can fight them again to review your words. If you lose, you wake by the circle without losing anything.')]
    :[N('El círculo rojo late bajo tus pies. Desde el Weichawe te llaman los wekufü que ya venciste.','The red circle throbs under your feet. From the Weichawe, the wekufü you already defeated are calling you.')];
  const pickBoss=g=>{const L2=have.filter(a=>a.g===g);
    choose({m:'Chem wekufü?',es:'¿Con qué wekufü quieres volver a pelear?',en:'Which wekufü do you want to fight again?'},
      L2.map(a=>({m:arenaName(a),v:ARENA.indexOf(a)})).concat([{m:en?'Back':'Volver',v:-1}]),k=>{if(k<0||k===undefined||k===null)return pickGrp();arenaFight(ARENA[k])},true)};
  const pickGrp=()=>{const gs=[0,1].filter(g=>have.some(a=>a.g===g));if(!gs.length)return;if(gs.length===1)return pickBoss(gs[0]);
    choose({m:'Chem wekufü?',es:'¿Con qué wekufü quieres volver a pelear?',en:'Which wekufü do you want to fight again?'},
      gs.map(g=>({m:GRP[g][en?1:0],v:g})).concat([{m:en?'Leave':'Salir',v:-1}]),g=>{if(g<0||g===undefined||g===null)return;pickBoss(g)},true)};
  say(intro,pickGrp)};

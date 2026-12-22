/* ============================================================
   KUYFI MAPU: MORE MAPUDUNGUN TEACHING (Dec 18, Brandon: "it might be a bit thin on Mapudungun teaching" ... "let's do it all")
   1. Glosses fade: a Mapudungun line seen three times shows no translation the next times (the «?» on the box still shows it,
      and counts as a peek). Settings: «Glosas que se desvanecen: sí/no» (on by default). (ui.js, pause.js)
   2. A noun-side point per season, each taught by an NPC in that season's lof:
        Pewün (Ketrawe, kv_kellu): possession tañi / tami / ñi, plural pu, mew (the papay and her sheep)
        Walüng (Kachilla mapu, kw_kellu): -fi-, the object (the kona looking for his horse)
        Rimü (Rimü lof, kr_lof): -lu, "the one who..." (the weaver and the singer)
   3. Building puzzles (kyBuild): put a word or a sentence together from its parts, beside the multiple choice.
   4. Each NPC first speaks a longer line with NO gloss and asks what it meant (kyComp); the gloss comes after the answer.
   5. Each also asks for an earlier season's grammar (spiral): Pewün -mu (speaking to two), Walüng the Pewün -pe, Rimü -ke-/-le-.
   ALL NEW MAPUDUNGUN HERE IS A DRAFT FOR BRANDON'S APPROVAL: every form is listed in docs/review.md («Dec 18: teaching»).
   ============================================================ */

/* ---------- 3. building a word or a sentence from its parts ---------- */
function kyBuild(q,parts,ans,done){const en=S.gloss==='en',sep=q.join||'',got=[];
  const step=()=>{const left=parts.filter((p,i)=>!got.includes(i));const shown=got.map(i=>parts[i]).join(sep);
    const opts=left.map(p=>({m:p,v:'p'+parts.indexOf(p)}));if(got.length)opts.push({m:'↶',g:en?'take the last piece back':'quitar la última pieza',v:'u'});
    choose({m:(shown||'')+' ___',es:q.es,en:q.en},opts,v=>{if(!v)return step();if(v==='u'){got.pop();sfx('move');return step()}
      got.push(+v.slice(1));sfx('move');if(got.length<ans.length)return step();
      const w=got.map(i=>parts[i]).join(sep),ok=w===ans.join(sep);done(ok,w)},true)};
  step()}
/* ---------- 4. a line without gloss, then a question on what it meant ---------- */
function kyComp(who,m,es,en,q,opts,okv,done){const E=S.gloss==='en';
  say([L(who,m,'','')],()=>choose({m:'?',es:q[0],en:q[1]},kyShuf(opts.map(o=>({m:E?o[2]:o[1],v:o[0]}))),v=>{const ok=v===okv;sfx(ok?'ok':'bad');try{const oo=opts.map(o=>E?o[2]:o[1]),aa=(opts.find(o=>o[0]===okv)||[])[E?2:1];track('kimeltun',ok,{m:m,es:q[0],en:q[1]},oo,aa)}catch(e){}
    say([N(ok?'Eso es.':'No: decía otra cosa.',ok?'That is it.':'No: it said something else.'),L(who,m,es,en)],()=>done(ok))},false))}

/* ---------- 2/4/5. the three teachers ---------- */
const KYT_DEF={
  kyt_pewun:{map:'kv_kellu',x:24,y:5,look:'elder',fem:1,who:'Papay',season:'ky_pewun',until:'ky_walung',bub:['Tañi pu ofisa...','Mari mari!'],
    lesson:[N('tañi, tami, ñi: de quién es. «Tañi» es mío, «tami» es tuyo, «ñi» es de él o de ella. «Pu» antes del nombre: son varios. «Mew» después: en, donde.','tañi, tami, ñi: whose it is. «Tañi» is mine, «tami» is yours, «ñi» is his or hers. «Pu» before the noun: there are several. «Mew» after: in, at.')],
    comp:['Tañi pu ofisa müley lelfün mew. Tami kawellu müley ruka mew.','Mis ovejas están en la pampa. Tu caballo está en la ruka.','My sheep are on the plain. Your horse is at the ruka.',
      ['¿Dónde están las ovejas de la papay?','Where are the papay\'s sheep?'],[['a','en la pampa','on the plain'],['b','en la ruka','at the ruka'],['c','en el río','at the river']],'a'],
    build:[{es:'«Mis ovejas» (son varias):',en:'"My sheep" (there are several):',join:' ',parts:['tañi','tami','ñi','pu','ofisa'],ans:['tañi','pu','ofisa']},
      {es:'«En la ruka»:',en:'"At the ruka":',join:' ',parts:['mew','ruka','pu','ñi'],ans:['ruka','mew']}],
    spiral:{es:'Dos ovejas se alejan. Diles a las dos que vengan:',en:'Two sheep wander off. Tell the two of them to come:',o:['küpange','küpamu','küpamün'],a:'küpamu',
      why:['-mu le habla a dos. -nge es a uno, -mün a tres o más.','-mu speaks to two. -nge is to one, -mün to three or more.']},
    thanks:L('Papay','Chaltu may! Küpay tañi pu ofisa.','¡Gracias! Vinieron mis ovejas.','Thank you! My sheep came.')},
  kyt_walung:{map:'kw_kellu',x:24,y:5,look:'kona',who:'Kona',season:'ky_walung',until:'ky_rimu',bub:['Kintulen...','Chew müley?'],
    lesson:[N('-fi- dice que la acción va a algo o alguien: «pen», vi; «pefiñ», lo vi. «Kimlafiñ»: no lo sé.','-fi- says the action goes to something or someone: «pen», I saw; «pefiñ», I saw it. «Kimlafiñ»: I do not know it.')],
    comp:['Kintulen tañi kawellu. Kimlafiñ chew müley.','Estoy buscando mi caballo. No sé dónde está.','I am looking for my horse. I do not know where it is.',
      ['¿Qué le pasa al kona?','What is the kona\'s trouble?'],[['a','busca su caballo','he is looking for his horse'],['b','vendió su caballo','he sold his horse'],['c','su caballo está enfermo','his horse is sick']],'a'],
    build:[{es:'Tú lo viste en la pampa. Dile «lo vi»:',en:'You saw it on the plain. Tell him "I saw it":',join:'',parts:['pe','fi','ñ','n','la'],ans:['pe','fi','ñ']},
      {es:'Ahora la frase entera: «Vi tu caballo»:',en:'Now the whole sentence: "I saw your horse":',join:' ',parts:['tañi','kawellu','pefiñ','tami'],ans:['pefiñ','tami','kawellu']}],
    spiral:{es:'«Que sople el viento, que se seque el trigo.» ¿Cómo lo pide?',en:'"Let the wind blow, let the wheat dry." How does he ask for it?',o:['kürüftupe','kürüftuy','kürüftulay'],a:'kürüftupe',
      why:['-pe pide que algo pase. -y cuenta que pasó; -lay, que no pasó.','-pe asks that something happen. -y tells that it happened; -lay, that it did not.']},
    thanks:L('Kona','Chaltu may! Amuan lelfün mew.','¡Gracias! Voy a ir a la pampa.','Thank you! I will go to the plain.')},
  kyt_rimu:{map:'kr_lof',x:10,y:5,look:'weaver',fem:1,who:'Ñuke',season:'ky_rimu',bub:['Ngürekalen...','♪ ...'],
    lesson:[N('-lu hace de un verbo una persona: «ülkantulu», la que canta; «ngürekalu», la que teje.','-lu turns a verb into a person: «ülkantulu», the one who sings; «ngürekalu», the one who weaves.')],
    comp:['Fey ta ülkantulu, tañi chuchu. Iñche ngürekalen.','La que canta es mi abuela. Yo estoy tejiendo.','The one singing is my grandmother. I am weaving.',
      ['¿Qué está haciendo la ñuke que te habla?','What is the ñuke who speaks to you doing?'],[['a','teje','she is weaving'],['b','canta','she is singing'],['c','duerme','she is sleeping']],'a'],
    build:[{es:'«La que teje»:',en:'"The one who weaves":',join:'',parts:['ngüreka','lu','n','ke','y'],ans:['ngüreka','lu']},
      {es:'«El que canta»:',en:'"The one who sings":',join:'',parts:['lu','ülkantu','le','fi'],ans:['ülkantu','lu']}],
    spiral:{es:'Su chuchu canta todas las tardes. ¿Cómo lo dice?',en:'Her chuchu sings every afternoon. How does she say it?',o:['ülkantukey','ülkantuley','ülkantuy'],a:'ülkantukey',
      why:['-ke- es lo que suele hacer. -le- es lo que está haciendo ahora; -y, lo que hizo.','-ke- is what she usually does. -le- is what she is doing now; -y, what she did.']},
    thanks:L('Ñuke','Chaltu may, '+'%N'+'.','Gracias, %N.','Thank you, %N.')}};
function kyTeach(id){const T=KYT_DEF[id],F=S.flags,en=S.gloss==='en';
  if(F[id+'_done'])return say([T.thanks.m.includes('%N')?L(T.who,T.thanks.m.replace('%N',nm()),T.thanks.es.replace('%N',nm()),T.thanks.en.replace('%N',nm())):T.thanks]);
  const C=T.comp;
  kyComp(T.who,C[0],C[1],C[2],C[3],C[4],C[5],()=>say(T.lesson,()=>{let i=0;
    const nextB=()=>{if(i>=T.build.length)return spiral();const b=T.build[i];
      kyBuild(b,b.parts,b.ans,(ok,w)=>{if(ok){sfx('ok');i++;return say([L(S.name,w.charAt(0).toUpperCase()+w.slice(1)+'.','','')],nextB)}
        sfx('bad');say([N('Así no: «'+w+'». Prueba otra vez.','Not like that: «'+w+'». Try again.')],nextB)})};
    const spiral=()=>{const P=T.spiral;choose({m:'___',es:P.es,en:P.en},kyShuf(P.o.slice()).map(o=>({m:o,v:o})),v=>{if(!v)return spiral();
      try{track('kimeltun',v===P.a,{m:'___',es:P.es,en:P.en},P.o,P.a)}catch(e){}if(v!==P.a){sfx('bad');return say([N(P.why[0]+' Otra vez.',P.why[1]+' Again.')],spiral)}
      F[id+'_done']=1;S.gold+=30;S.items.lawen=(S.items.lawen||0)+1;persist();sfx('lvl');
      const th=T.thanks.m.includes('%N')?L(T.who,T.thanks.m.replace('%N',nm()),T.thanks.es.replace('%N',nm()),T.thanks.en.replace('%N',nm())):T.thanks;
      say([praise(),th,N('Te da un lawen y '+numP(30)+' ngülliw.',(T.fem?'She':'He')+' gives you a lawen and '+numP(30)+' ngülliw.')])},false)};
    nextB()}))}
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);try{const F=S.flags;
  for(const k in KYT_DEF){const T=KYT_DEF[k];if(T.map!==id||!F[T.season]||(T.until&&F[T.until])||ents.find(e=>e.id===k))continue;
    if(typeof entAt==='function'&&entAt(T.x,T.y))continue;
    ents.push({id:k,kind:'npc',look:T.look,fem:T.fem||0,x:T.x,y:T.y,fx:T.x,fy:T.y,dir:'down',fixed:1,wait:0,talk:()=>kyTeach(k),bub:T.bub})}}catch(e){}return r}}
/* the quest log */
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments),F=S.flags||{};
  const add=(k,es,en)=>{const T=KYT_DEF[k];if(F[T.season]&&!(T.until&&F[T.until])&&!F[k+'_done'])ls.push(L('','▶ Kimeltun',es,en))};
  add('kyt_pewun','En Ketrawe, una papay busca quien la ayude con sus ovejas.','In Ketrawe, a papay is looking for someone to help with her sheep.');
  add('kyt_walung','En Kachilla mapu, un kona busca algo y no sabe dónde está.','In Kachilla mapu, a kona is looking for something and does not know where it is.');
  add('kyt_rimu','En el lof de Rimü, una ñuke teje junto a quien canta.','In the Rimü lof, a ñuke weaves beside someone singing.');
  return ls}}

/* ============================================================
   ÑAMPULKAFE · DEC 24 (Brandon: "The players should be able to name the dog what they want"; "some of the sprites in the final levels are the old art
   style still and have no dialogue pic"; his 53 painted sheets of the day, src/namd24data.js)
   ============================================================ */
/* ---------- the painted sheets: sizes, and how the minibosses come apart ---------- */
if(typeof NMD24!=='undefined')for(const t in NMD24.E.bs)if(ET[t])ET[t].bs=NMD24.E.bs[t];
const NM24M=new Set(['n3tor','n3bus','n4run','n5gom','n5reg','n6war','n6rel','n7mil','n7hor','nvpul','nvfar','nxwit']);
{const _v=victory;victory=function(){if(nmOn()&&B&&!B.defA&&!(B.o&&B.o.final)){const e=B.en.find(x=>NM24M.has(x.t)&&x.hp<=0);if(e&&dseqOK(e.t)){B.kyQok=1;e.stag=0;e.dead=true;e.fadeT=0;dseqStart(e,null);return}}return _v.apply(this,arguments)}}
/* ---------- faces for those who had none ---------- */
Object.assign(NMWHO,{Kuku:'fn_kuku',Pewenray:'pewenray',Zoila:'zoila','Papay Zoila':'zoila',Pamela:'pamela',Anselmo:'anselmo',Locutora:'locutora','Ñuke':'nuke','Antümañ':'antuman',Payllalef:'payllalef',Llankiray:'kimadre','Küyenray':'tkkuy','Pichi malen':()=>CUR==='fn_lof'?'lofmal':null,
  'Fücha wentru':()=>CUR==='fn_lof'?'lofabu':M&&M.region==='nmf'||/^co_/.test(CUR)?'co_vec':/^nc_/.test(CUR)?'fucha':null});
/* the painted people of the school, the quiet house, Puel mapu and Pire lof (parts 06 and 07): nobody stands in for them any more; Aukan keeps his headband and jacket, the same man as in his battle sheet */
for(const k of ['tkman','tksuy','tkkol','tkseg','tkmch','tkeli','puail','punah','putit'])delete TKSUB[k];for(const k of ['tkkuy','tkchu'])delete TKTINT[k];
for(const [k,f] of [['kichaw','walker'],['tknek','fisher'],['tkbuy','seller'],['tksegh','tkseg'],['tkelih','tkeli'],['rayenp','childf'],['puvec','walker']])LOOKS[k]=Object.assign({},LOOKS[f]);
Object.assign(NMPFB,{kimadre:'gatherer',kilikan:'childf',kilemu:'child',kinino:'child',kinina:'childf',kiprofe:'walker',kichaw:'walker',tkkuy:'kuku',tkman:'h_man',tksuy:'childf',tknek:'fisher',tkbuy:'seller',tkchu:'kuku',tkkol:'lonko3',tkseg:'seba',tksegh:'seba',tkeli:'fisherw',tkelih:'fisherw',tkmch:'child',puail:'gatherer',punah:'child',putit:'seller',rayenp:'childf',puvec:'walker'});for(let i=0;i<16;i++){LOOKS['clp'+i]=Object.assign({},LOOKS.carmen);NMPFB['clp'+i]='carmen'}
{const _m=nmMood;nmMood=function(k){if(M&&M.region==='nmf')return _m.apply(this,arguments);const F=S.flags||{};
  if(/^ki(madre|likan|lemu|nino|nina|profe|chaw)$/.test(k))return nmHas('kim',1)?3:k==='kimadre'?1:k==='kichaw'?(F.ki_poncho?3:1):0;
  if(/^tk(chu|kol|seg|mch|eli)$/.test(k))return 3;if(k==='tkkuy')return tkDone()?3:1;if(k==='tknek')return F.tk_fish===3||tkDone()?3:1;if(k==='tkbuy')return 0;if(/^tk(man|suy|segh|elih)$/.test(k))return tkDone()?3:0;
  if(/^pu(ail|nah|tit|vec)$/.test(k))return puFin()?3:0;if(k==='rayenp')return F.nm_c1_rayen||F.nm_c1_done?3:0;return _m.apply(this,arguments)}}
Object.assign(NMWHO,{Likan:'kilikan',Lemu:'kilemu','Kiñe chaw':'kichaw',Profesor:'kiprofe',Suyai:'tksuy',Nekul:'tknek','La chuchu':'tkchu','Kolüñir':'tkkol','Ailén':'puail',Rayen:'rayenp',Nahuel:'punah',Tito:'putit',Evaristo:'puvec','Carmen Lienkura':'clp0',Dewmaawkantunfe:'dewma',
  Manke:()=>CUR==='tk_mem'?'tkmch':'tkman',Segundo:()=>CUR==='tk_mem'?'tkseg':'tksegh',Elisa:()=>CUR==='tk_mem'?'tkeli':'tkelih'});

/* ---------- the dog's name ----------
   In every time people know him as Kallfütrewa, the blue dog, and when somebody says it in Mapudungun that is what they say. What you call him is yours. */
const DOGK='Kallfütrewa',dogNm=()=>S&&S.dogName||DOGK,dogR=s=>typeof s==='string'&&S&&S.dogName&&S.dogName!==DOGK&&s.indexOf(DOGK)>=0?s.split(DOGK).join(S.dogName):s;
const dogL=l=>{if(!l||typeof l!=='object'||!(S&&S.dogName)||S.dogName===DOGK)return l;if(l.who&&typeof l.m==='string'&&l.m.indexOf(DOGK)>=0)return l;let o=null;for(const k of ['m','es','en','who','g','mh'])if(typeof l[k]==='string'&&l[k].indexOf(DOGK)>=0){o=o||Object.assign({},l);o[k]=dogR(l[k])}return o||l};
{const _s=say;say=function(ls,cb){return _s.call(this,Array.isArray(ls)?ls.map(dogL):dogL(ls),cb)}}
{const _c=choose;choose=function(p,o,...r){return _c.call(this,dogL(p),Array.isArray(o)?o.map(dogL):o,...r)}}
{const _g=GR;GR=function(s){return typeof s==='string'&&S&&S.dogName&&s===S.dogName?s:_g.apply(this,arguments)}}
for(const f of ['fillText','strokeText','measureText']){const P0=CanvasRenderingContext2D.prototype,_f=P0[f];P0[f]=function(s){if(typeof s==='string'&&s.length>10&&S&&S.dogName){const q=dogR(s);if(q!==s){arguments[0]=q}}return _f.apply(this,arguments)}}
/* what is written on the page outside the dialogue: tasks, bag, panels */
{const fix=n=>{if(n.nodeType===3){if(n.nodeValue.indexOf(DOGK)>=0&&S&&S.dogName&&S.dogName!==DOGK&&!(n.parentElement&&n.parentElement.closest('#dlg,#menu,#dogn')))n.nodeValue=dogR(n.nodeValue)}else if(n.nodeType===1&&n.id!=='dlg'&&n.id!=='menu'&&n.id!=='dogn'&&n.textContent.indexOf(DOGK)>=0)for(const k of [...n.childNodes])fix(k)};
 new MutationObserver(L=>{if(!S||!S.dogName||S.dogName===DOGK)return;for(const r of L){if(r.type==='characterData')fix(r.target);else for(const n of r.addedNodes)fix(n)}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
const dogClean=s=>String(s||'').replace(/[<>&"`{}\\\u0000-\u001f\u2063]/g,'').replace(/\s+/g,' ').trim().slice(0,14).trim();
{const st=document.createElement('style');st.textContent=`#dogn{display:none;position:fixed;inset:0;z-index:55;background:rgba(6,6,24,.86);align-items:center;justify-content:center;font-family:ui-monospace,Menlo,monospace;touch-action:manipulation}
#dogn .w{width:min(92vw,520px);max-height:94vh;overflow:auto;box-sizing:border-box;background:linear-gradient(#26346e,#141a3c);border:3px solid #e8ecf8;border-radius:8px;padding:12px 16px;color:#fff;text-align:center;display:flex;flex-direction:column;gap:8px}
#dogn canvas{width:60px;height:auto;margin:0 auto;image-rendering:pixelated}#dogn p{margin:0;font-size:14px;line-height:1.4}#dogn input{font:bold 20px ui-monospace,Menlo,monospace;text-align:center;padding:8px;border-radius:6px;border:2px solid #ffe08a;background:#0c1028;color:#ffe890;width:100%;box-sizing:border-box}
#dogn .s{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}#dogn button{min-height:44px;padding:6px 12px;border-radius:6px;border:2px solid #8890b8;background:#2e3a78;color:#fff;font:14px ui-monospace,Menlo,monospace;cursor:pointer}#dogn button small{display:block;color:#c8d0f0;font-size:11px}#dogn button.ok{background:#8a5a18;border-color:#ffe08a;font-weight:bold;font-size:16px}
@media(max-height:430px){#dogn .w{gap:5px;padding:6px 12px}#dogn canvas{width:40px}#dogn button{min-height:38px;padding:3px 10px}#dogn input{padding:4px;font-size:18px}}`;document.head.appendChild(st)}
function dogName(done){const en=S.gloss==='en';let ov=document.getElementById('dogn');if(!ov){ov=document.createElement('div');ov.id='dogn';document.body.appendChild(ov);for(const e of ['pointerdown','click'])ov.addEventListener(e,x=>x.stopPropagation())}
  ov.innerHTML='<div class="w"><canvas></canvas><p></p><input maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false"><div class="s"></div><button class="ok"></button></div>';const q=s=>ov.querySelector(s),inp=q('input'),t0=performance.now();
  const f=nmDogFrame('down',0,false),h=f&&(f._hd2&&f._hd2()||f),cv=q('canvas');if(h){cv.width=h.width;cv.height=h.height;cv.getContext('2d').drawImage(h,0,0)}
  q('p').textContent=en?'Everyone who has met him, in every time, calls him Kallfütrewa: "blue dog". What will you call him?':'Todos los que lo han conocido, en todos los tiempos, le dicen Kallfütrewa: «perro azul». ¿Y tú, cómo le vas a decir?';
  inp.value=dogNm();inp.setAttribute('aria-label',en?'The dog\'s name':'El nombre del perro');for(const e of ['keydown','keyup','keypress'])inp.addEventListener(e,x=>{x.stopPropagation();if(e==='keydown'&&x.key==='Enter'&&performance.now()-t0>350){x.preventDefault();ok()}});
  for(const [m,es,e2] of [['Kallfütrewa','perro azul','blue dog'],['Pun','noche','night'],['Kütral','fuego','fire'],['Küyen','luna','moon'],['Wangülen','estrella','star']]){const b=document.createElement('button');b.append(m);const s=document.createElement('small');s.textContent=en?e2:es;b.append(s);b.onclick=()=>{inp.value=m;sfx('move')};q('.s').append(b)}
  const ok=()=>{if(performance.now()-t0<350)return;const n=dogClean(inp.value)||DOGK;S.dogName=n===DOGK?null:n;persist();sfx('ok');inp.blur();ov.style.display='none';if(active===me)active=null;setTimeout(()=>done&&done(),60)};q('.ok').textContent=en?'That is his name':'Así se llama';q('.ok').onclick=ok;
  const me=active={kind:'dogn',a(){ok()},b(){}};ov.style.display='flex';if(matchMedia('(hover:hover) and (pointer:fine)').matches)setTimeout(()=>{inp.focus();inp.select()},30)}
/* and it can be changed: in the menu */
{const _op=openPause;openPause=function(){if(!nmOn()||!S.flags.nm_dog)return _op.apply(this,arguments);const _ch=choose;choose=function(p,o,cb,...r){choose=_ch;const k=o.findIndex(z=>z.v==='cfg');if(k>=0)o.splice(k,0,{m:dogNm(),g:S.gloss==='en'?'Change your dog\'s name':'Cambiar el nombre de tu perro',v:'dogn'});return _ch.call(this,p,o,v=>v==='dogn'?dogName(()=>openPause()):cb(v),...r)};try{return _op.apply(this,arguments)}finally{choose=_ch}}}
/* the long pieces of the end are read as soon as the last places are entered */
{const _lm=loadMap;loadMap=function(){const r=_lm.apply(this,arguments);try{if(M&&M.region==='nmf')nmEndLoad()}catch(e){}return r}}

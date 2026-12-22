/* ============================================================
   BOOT
   ============================================================ */
function fit(){
  const pad=matchMedia('(hover:hover) and (pointer:fine)').matches?60:14;
  const aw=innerWidth-12,ah=Math.max(1,innerHeight-pad);
  setView(Math.round(224*aw/ah));
  const s=Math.max(1,Math.min(aw/LW,ah/224));
  const si=s>=2?Math.floor(s*2)/2:s;$('screen').style.setProperty('--s',si);setBacking(si);
}
addEventListener('resize',fit);fit();
(function(){
  const d=document.documentElement,b=$('fsbtn');if(!b)return;
  const can=d.requestFullscreen||d.webkitRequestFullscreen;
  const standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
  if(!can||standalone)return;
  b.style.display='block';
  const on=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
  const tog=()=>{try{if(on()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}else{can.call(d)}}catch(e){}};
  b.onclick=tog;
  const ch=()=>{b.textContent=on()?'⊡':'⛶';setTimeout(fit,60)};
  document.addEventListener('fullscreenchange',ch);document.addEventListener('webkitfullscreenchange',ch);
  addEventListener('keydown',e=>{if((e.key==='f'||e.key==='F')&&!e.repeat)tog()});
})();
if([1,2,3].some(n=>loadSave(n)))$('bCont').style.display='';
/* install options on the title screen (hidden inside the installed app or the Android APK) */
let PWAQ=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();PWAQ=e});
(function(){const ua=navigator.userAgent,inApp=navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||!!window.Capacitor||/; wv\)/.test(ua);
  if(inApp)return;$('instRow').style.display='';
  const APK='https://github.com/brogers36/Nampulkafe/releases/download/android/Nampulkafe.apk';
  $('bAnd').onclick=()=>{const h=$('andhint');h.style.display=h.style.display==='none'?'block':'none';$('ioshint').style.display='none';$('title').classList.toggle('inst',h.style.display==='block')};
  $('bPWA').onclick=()=>{if(PWAQ){PWAQ.prompt();PWAQ=null}else $('andtxt').innerHTML=LANG==='es'?'En Chrome: menú ⋮ → «Instalar app».':'In Chrome: ⋮ menu → "Install app".'};
  $('bIOS').onclick=()=>{const h=$('ioshint');h.style.display=h.style.display==='block'?'none':'block';$('andhint').style.display='none';$('title').classList.toggle('inst',h.style.display==='block')};
})();
function updLang(){$('copy').textContent=LANG==='es'?'© 2026 Brandon M. A. Rogers · Todos los derechos reservados. Prohibido usar este sitio para entrenar inteligencia artificial.':'© 2026 Brandon M. A. Rogers · All rights reserved. No use of this site to train artificial intelligence.';$('bLang').textContent=LANG==='es'?'Glosa: Español':'Gloss: English';$('skip').textContent=LANG==='es'?'Saltar ▶▶':'Skip ▶▶';gfxLabel();musLabel();
  document.querySelectorAll('[data-en]').forEach(e=>{e.innerHTML=e.getAttribute(LANG==='es'?'data-es':'data-en')});document.querySelectorAll('[data-ten]').forEach(e=>{e.title=e.getAttribute(LANG==='es'?'data-tes':'data-ten')})}
function musLabel(){$('bMus').textContent=AU.muted?(LANG==='es'?'♪ Música: no':'♪ Music: off'):(LANG==='es'?'♪ Música: sí':'♪ Music: on');$('pN').textContent=AU.muted?'♪×':'♪'}
function gfxLabel(){const b=$('bGfx');if(b)b.textContent=LANG==='es'?(GEM_ON?'Gráficos: nuevos':'Gráficos: clásicos (beta)'):(GEM_ON?'Graphics: new':'Graphics: classic (beta)')}
$('bLang').onclick=()=>{LANG=LANG==='es'?'en':'es';updLang()};
$('bMus').onclick=()=>toggleMute();
if($('bGfx')){$('bGfx').onclick=()=>{gemSet(!GEM_ON);gfxLabel();sfx('ok')};gfxLabel()}   // Dec 19: the button is out for now (branch classic-graphics-option keeps it)
musLabel();
const HEROBTN=[['hM','millaray'],['hA','ayelen'],['hL','llanka'],['hK','kallfurungi'],['hN','lienkura']];   /* Dec 11: Lienkura, from Kewün Newen */
for(const [id,lk] of HEROBTN){const cvs=$(id).querySelector('canvas'),c=cvs.getContext('2d');c.imageSmoothingEnabled=false;
  let t=0;setInterval(()=>{t++;c.clearRect(0,0,32,48);const fr=HERO===lk?Math.floor(t)%4:0;
    if(GEM_ON&&GEM_READY&&GEMI.ttl[lk]){const s=GEMI.ttl[lk][fr];c.drawImage(s,Math.round((32-s.width)/2),48-s.height-1)}   /* drawn 1:1 at title size, so every pixel stays square */
    else c.drawImage(charSprite(lk,'down',fr),0,0,32,48)},180);
  $(id).onclick=()=>{HERO=lk;for(const [i2,l2] of HEROBTN)$(i2).classList.toggle('on',l2===lk);sfx('ok')}}
$('title').addEventListener('pointerdown',()=>{auInit();if(!AU.name)playSong('intro')});
playSong('intro');
function slotLabel(n){const v=loadSave(n);if(!v)return LANG==='es'?'vacío':'empty';
  const mp=(typeof MAPS!=='undefined'&&MAPS[v.map]&&MAPS[v.map].name)||'';
  return (v.name||'')+(v.flags&&v.flags.kimche?' · kimche':'')+(v.hm?' · weichafe'+(v.hm>1?' ×'+v.hm:''):'')+' · kimün '+(v.lvl||1)+(mp?' · '+mp:'')}
function slotPick(forNew,cb){
  choose({es:forNew?'Nueva partida, ¿en qué espacio?':'¿Qué partida sigues?',en:forNew?'New game: which slot?':'Continue which save?'},
    [1,2,3].map(n=>({m:(loadSave(n)?'■':'□')+' '+n,g:slotLabel(n),v:n,dis:!forNew&&!loadSave(n)}))
    .concat([{m:LANG==='es'?'Volver':'Back',v:'x'}]),v=>{
      if(!v||v==='x')return;
      if(forNew&&loadSave(v)){
        choose({es:'Ese espacio tiene una partida. ¿Borrarla y empezar de nuevo?',en:'That slot has a save. Erase it and start over?'},
          [{m:LANG==='es'?'Sí, empezar de nuevo':'Yes, start over',v:1},{m:LANG==='es'?'No, volver':'No, go back',v:0}],
          k=>{if(k)cb(v);else slotPick(forNew,cb)},true);
        return}
      cb(v)},true)}
function contSlot(n){
  setSlot(n);const sv=loadSave(n);if(!sv)return;gcEvent('continuar','Continuar partida');
  S=Object.assign(newState(sv.hero||'llanka'),sv);S.items.diwen=S.items.diwen||0;S.gear=S.gear||{};S.gloss=LANG;S.pw={speed:0,pewen:0,gold:0};S.roots=S.roots.map(r=>r==='amu'?'amutu':r==='wiñotu'?'wüñotreka':r==='nag'?'nagtu':r).filter(r=>ROOTS[r]);if(S.last)S.last=null;$('title').style.display='none';mode='map';AU.name=null;{const mm=MAPS[S.map]?[S.map,S.x,S.y]:S.save&&MAPS[S.save.map]?[S.save.map,S.save.x,S.save.y]:['kp_rupu',26,6];loadMap(mm[0],mm[1],mm[2])}   // Kuyfi (Dec 18): an unknown map falls back to the last kütral, never to Kewün's rupu
}
function newGo(src){slotPick(true,n=>{setSlot(n);S=src?heroState(src,HERO):newState(HERO);persist();gcEvent('nuevo-'+(S.hero||HERO),'Juego nuevo: '+((HEROES[S.hero]||{}).name||S.hero));$('title').style.display='none';startCut()})}
$('bNew').onclick=()=>{auInit();const won=[1,2,3].filter(n=>{const v=loadSave(n);return v&&v.flags&&v.flags.won});
  if(!won.length)return newGo(null);
  const en=LANG==='en';
  choose({es:'¿Cómo quieres empezar?',en:'How do you want to start?'},[
    {m:en?'Normal game':'Partida normal',g:en?'From the beginning, kimün 1':'Desde el principio, kimün 1',v:'n'},
    {m:'Weichafe',g:en?'Hero mode: keep your kimün and things; the wekufü and the trials get harder':'Modo héroe: conservas tu kimün y tus cosas; los wekufü y las pruebas se ponen más difíciles',v:'h'},
    {m:en?'Back':'Volver',v:'x'}],v=>{
    if(v==='n')return newGo(null);if(v!=='h')return;
    if(won.length===1)return newGo(loadSave(won[0]));
    choose({es:'¿De qué partida viene tu weichafe?',en:'Which save does your weichafe come from?'},
      won.map(n=>({m:'■ '+n,g:slotLabel(n),v:n})).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{if(k&&k!=='x')newGo(loadSave(k))},true)},true)};
$('bCont').onclick=()=>{auInit();if([1,2,3].filter(n=>loadSave(n)).length===1)return contSlot([1,2,3].find(n=>loadSave(n)));slotPick(false,contSlot)};
if(CT){const st=document.createElement('style');st.textContent=`.box{background:linear-gradient(180deg,#5a6a9e 0%,#2a3468 50%,#141a3c 100%)!important;border:3px solid #e8ecf8!important;border-radius:4px!important;box-shadow:inset 0 0 0 1px #9aa2c8,inset -2px -2px 0 1px #5a5e74,0 0 0 2px #000!important}
.opt{background:linear-gradient(#3a4680,#1e2652)!important;border:2px solid #8890b8!important}.opt.sel{border-color:#fff!important;background:linear-gradient(#5a68b0,#2e3a78)!important}.opt.sel .om::before{content:'▶ ';color:#ffe060}
#dlg .who{color:#ffe890!important}`;document.head.appendChild(st);}
updLang();
requestAnimationFrame(loop);
</script>
</body>
</html>

/* the title logo: stepped letters like woven trarikan, a ñimin band of red and white diamonds and two wünelfe stars; a light sweeps across now and then */
(function(){const h=document.querySelector('#title h1');if(!h)return;const im=new Image();im.onload=()=>{
  const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.className='logo';cv.setAttribute('role','img');cv.setAttribute('aria-label','Ñampulkafe');
  h.textContent='';h.appendChild(cv);const g=cv.getContext('2d');let t=0;
  const draw=()=>{if($('title').style.display==='none'){requestAnimationFrame(draw);return}
    t++;g.clearRect(0,0,cv.width,cv.height);g.drawImage(im,0,0);
    const ph=t%300;if(ph<70){const x=-30+ph*(cv.width+60)/70;g.save();g.globalCompositeOperation='source-atop';
      const gr=g.createLinearGradient(x-14,0,x+14,cv.height);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,240,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);g.restore()}
    const tw=.5+.5*Math.sin(t/22);g.save();g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,240,200,'+(tw*.35)+')';g.fillRect(0,0,16,cv.height);g.fillRect(cv.width-16,0,16,cv.height);g.restore();
    requestAnimationFrame(draw)};draw()};im.src='data:image/png;base64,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'})();

/* reveal: wait until the screen has its real size and the title art is ready (at most 3 s), then fade the menu in */
(function(){const t0=Date.now();const go=()=>{fit();requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('boot')))};
  const wait=()=>{const ok=(typeof GEM_READY==='undefined'||GEM_READY)&&(typeof KYART_READY==='undefined'||KYART_READY)&&(typeof paintedBG!=='function'||paintedBG('cut_dusk'));
    if(ok||Date.now()-t0>3000)go();else setTimeout(wait,60)};wait()})();

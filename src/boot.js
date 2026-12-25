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
  S=Object.assign(newState(sv.hero||'llanka'),sv);S.items.diwen=S.items.diwen||0;S.gear=S.gear||{};S.gloss=LANG;kyMissI();S.pw={speed:0,pewen:0,gold:0};S.roots=S.roots.map(r=>r==='amu'?'amutu':r==='wiñotu'?'wüñotreka':r==='nag'?'nagtu':r).filter(r=>ROOTS[r]);if(S.last)S.last=null;$('title').style.display='none';mode='map';AU.name=null;{const mm=MAPS[S.map]?[S.map,S.x,S.y]:S.save&&MAPS[S.save.map]?[S.save.map,S.save.x,S.save.y]:['kp_rupu',26,6];loadMap(mm[0],mm[1],mm[2])}   // Kuyfi (Dec 18): an unknown map falls back to the last kütral, never to Kewün's rupu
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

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
  const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.className='logo';cv.setAttribute('role','img');cv.setAttribute('aria-label','Ñampülekafe');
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

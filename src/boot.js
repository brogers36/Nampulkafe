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
  const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.className='logo';cv.setAttribute('role','img');cv.setAttribute('aria-label','Kuyfi Mapu');
  h.textContent='';h.appendChild(cv);const g=cv.getContext('2d');let t=0;
  const draw=()=>{if($('title').style.display==='none'){requestAnimationFrame(draw);return}
    t++;g.clearRect(0,0,cv.width,cv.height);g.drawImage(im,0,0);
    const ph=t%300;if(ph<70){const x=-30+ph*(cv.width+60)/70;g.save();g.globalCompositeOperation='source-atop';
      const gr=g.createLinearGradient(x-14,0,x+14,cv.height);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,240,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);g.restore()}
    const tw=.5+.5*Math.sin(t/22);g.save();g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,240,200,'+(tw*.35)+')';g.fillRect(0,0,16,cv.height);g.fillRect(cv.width-16,0,16,cv.height);g.restore();
    requestAnimationFrame(draw)};draw()};im.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAAAjCAYAAADYMOWlAAAHnElEQVR4Xu2cX4iVVRDAv419kB4iegoJHyN77UEqkJDKCOmvuiLRVgRtPbQ+SO1LIWFQtA9pUG5I6ZuWZIYEWUlJf9DoZR8sjai2UiG0f9ReiXZjzt25d75zz8yZud85uzc4P7jcut98883MmTl/v3WoysANV146j2o/O/f3UOwRnPwg67FC40D94tDEjZIqVpxODs5OjY8UjR5NTKxxsBJNZito8KczX1U3rljpbpcc5eQHWY8VGgfqF4cmbqHEbhpzTqfVTo2PFM7fVDlgbS+JS1IqQ6Dh/r1w2n1L0ICE5LV6Ys9NrQdstXz8OKA9nI5Y3EKk8hHw2yVmZ2g0iflIdaK/kh5tTKxxsDJsvUHDP2enndjcwncI2igov3phREI0eiicfGo9Vny/oEf96Ph+Vo0vr8H3EePLTQW5mITahQPaF0c1uI8+C/Vr0OiRckmTA6kQC2b+5OTLQ9dufcz6sLmLrdot11y+bP7r31qdoZE2ysXvTzjZNatH3feF1pyTdwUX0eMTks+lB+3Vgn5BUoH/N60acbcePba3o4LqRHkaNwnqO/bGUJiYyP40CeOOQMyvWNaecMD9fruEANtBLlQ01J5YrLR6AD+XNDmgjSEQy/ksI4yfuBTacLOnjrlLN9/ySKdYAHAQ5CQ9ITh5/3dMDB+0TasHktoCNhz2xCEfqU5LQ1ObMa40kbEQ8BoH3MO1CwViCIXwwftTTp6unwA/hlysrHpiWHPGyqIWDC2Wv6aPOFtvXTfeUyzohNV5Th4K8sjhHU4tN4WQbJPssSS1tsj70RnyHWKM/sI3xlzCl8FED9lEC96/L2QP55dVj4Q1Z6zUFv3zRx9/Q1IQu95NrNlqbuGD0IT884tD7rpULO1eqlePHKxeeezN4VmgD57tLzI1tvVjjwarjxxUD/jq+0tjjtf8NuJ8lArYt787nW7Wdqn0xIjltH+9VjBDa3Zu9AQexQfC73A9ZkA76K3OB6Bz498/2e+u3XbvhLsm9WC+nhicPBYNPBNkwAa/aOD/Y7ZZ7dGQSmdID/WXxjzURt3Ort52MTj7tX7RaTDeQ9Hq6dd+a873TMlQAS0OS7FgY/hAQv76YXuBu+7B56LFwumRkIZjXGzfvnlbdfj1CWcLna5obAuthUJboYjmoC3VFCK0ZoCOSvs7TTgK6JB81K73JD2h3ODsidFPPC05H1zD0KqzFouf6NiTn393yl27Y+xFVbGkLhgAiwYK9p1dW5xNYJ/WNtoYsXMBukPVb5Fb0CZuLBEtPgIYOx+LHi7+OXKAQ5vzw7CN5inpTMOqlQ9XVbV7w/zJSXzV5RUqy20502D9crC92AbuGt+lLpZcwcKigcJ9e8dYxz6NbZxfIfxdIw4u0a3kKBjadlYsseJyI+VOKaVJzg8Hkt6du7TXMrs3VOdm3tSuXZC51qyYRDA8q6YrjB42+ZTyWDS+vLSecgWs1A/g6x4xLDolOD3QEbz1/Gh1z5Pd8x7Jl9z2hEDbQvG32qORb5LzwSkZTsNgZAnN72LQ3mX90+0T7QPPjFRn92xjt3VDWHvfFPLyjlD3QBb9ktAcPlptZjsL75AXwI7BT0hXMAF5/3eNj9CusbbT6OE6K2t8rPKINud73iULrVkCOwlybxfYaYGgwe8/T02I7w5Rcu+QNNUPjSx9gNiZitUGqWBCu0xQNPih9nDP9X+P+ZdCz2LslEpYcr42wgRu7KxZLCMNtzOz8dlD1b6ta6sfd25RjTTW3mIp5GMFEcNqs2WE8aG2akYYRHPg6BPSz+mRsMbHKm/N+Z5zGMl47Vom1OvgmmXT5Hvu+g8vjEVHGmvvO2jyGqw2W0cYq7zVHu0I0y+p7OGI5bR/Pcvr/dzpNRbN5pc+djLfbR8Vi8bXE38HrNnpcoxUp/KUVDqtejj5pdLDF3a9TVPngJVMBcOfFmPR3PfqCdd7fPvUCFs0KANy9GQethvpB5yG69gbwX0acvdeHGg7XPdtiB0UWkcMq3yqmFj1cOTOASviy5f9vNqPSSCBuzf3752u9my6uvrmiTt71jScDAfoAB7Yd9p9c2/H1nv3+p8hxLDOj0P4r9mj3Vj0gPbQM4cvVh8tayEri5EDPrGcFwumXzRBx2BAgr9294rq1PjansO+kIzEQwdnasUSW2Rq7GySlBwwGoK/Pvib9tCziW2pEj2VHo7cOWAly5QMEhcCiQksBQOuoXzosA+ncChDh3r639Zioc+N2Ylo/YoBfnJ+wO/aQ0+K1TZOfqn0SOTMASvie079Ql/Wi52eAxp56QVARPMsiua5TeQ5BtmXVDGx6tGQI25WshQMJfYnpT4aefxbiRCxaRiH5rlN/JKey11bal9SxcSqR0OOHCgUCoVCoVAo/C9Itoa56rLuPw9bKAwaP/0R/yeLNWTZVgYOLF8efX6RkSnxaR6f1GQpGGxoqcGLjNyplPg0j08OkhcMNvSqLz9nR5oiU5X4MAWRKjdykbRgfGdDRVNkusVS4lMfRVLlRk6SFsz6M2ecrcevu772jb8DRabEh+ZIjtzISZZdMrp2oQGhFJk2JT69pMoNykDvkmEScMlAE6XIhCkx5DsTbf7k4D/0O9+BYhvohQAAAABJRU5ErkJggg=='})();

/* reveal: wait until the screen has its real size and the title art is ready (at most 3 s), then fade the menu in */
(function(){const t0=Date.now();const go=()=>{fit();requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('boot')))};
  const wait=()=>{const ok=(typeof GEM_READY==='undefined'||GEM_READY)&&(typeof KYART_READY==='undefined'||KYART_READY)&&(typeof paintedBG!=='function'||paintedBG('cut_dusk'));
    if(ok||Date.now()-t0>3000)go();else setTimeout(wait,60)};wait()})();

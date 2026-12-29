/* ============================================================
   KUYFI MAPU: COMING BACK TO THE GAME (Dec 19, Brandon: "the game is pretty glitchy at times: going dark, invisible sprites,
   slower music")
   Phones throw away the pictures held in hidden canvases when they need the memory (the app goes to the background, the
   screen locks, another app opens). The game draws most things once into a canvas and keeps reusing it (the map's ground,
   every sprite, the battle backgrounds, the darkness and vignette masks), so a dropped canvas stays blank: invisible
   sprites, a black or dark map. And the phone's sound system can come back from a call, a lock or a switch of headphones
   running at another rate, so the music plays slow and low.
   Now, when the game comes back after being hidden for a moment, or when the browser reports that a canvas was lost and
   restored, every kept picture is thrown away and redrawn on the next frame, and the map's layers are rebuilt. After a
   longer absence, or if the sound system is not running cleanly, the sound engine is rebuilt and the song and the
   background sounds start again.
   ============================================================ */
const KY_CVCACHES=['CCACHE','ECACHE','PCACHE','DCACHE','UCACHE','WALKC','ANIMC','BG2C','ARMC','LANC','BG','FG','PORT','KYHB2C','_TS'];
let kyHidAt=0,kyRfT=0,kyRfQ=0;
const KY_CVGET={CCACHE:()=>CCACHE,ECACHE:()=>ECACHE,PCACHE:()=>PCACHE,DCACHE:()=>DCACHE,UCACHE:()=>UCACHE,WALKC:()=>WALKC,ANIMC:()=>ANIMC,BG2C:()=>BG2C,ARMC:()=>ARMC,LANC:()=>LANC,BG:()=>BG,FG:()=>FG,PORT:()=>PORT,KYHB2C:()=>KYHB2C,_TS:()=>_TS};   // each asked for only when needed: one that is not there gives null
const kyGlob=n=>{try{return KY_CVGET[n]()||null}catch(e){return null}};
function kyGfxRefresh(){
  if(performance.now()-kyRfT<400)return;kyRfT=performance.now();
  for(const n of KY_CVCACHES){const o=kyGlob(n);if(o&&typeof o==='object')for(const k in o)delete o[k]}
  try{if(typeof gemFlush==='function')gemFlush()}catch(e){}
  if(typeof VIGNC!=='undefined')VIGNC=null;if(typeof DARKC!=='undefined')DARKC=null;if(typeof HDG!=='undefined')HDG=null;
  try{if(typeof mode!=='undefined'&&typeof M!=='undefined'&&M&&typeof buildLayers==='function')buildLayers()}catch(e){}
}
function kyGfxSoon(){if(kyRfQ)return;kyRfQ=setTimeout(()=>{kyRfQ=0;kyGfxRefresh()},60)}
function kyAudioRestart(){
  if(typeof AU==='undefined'||!AU.c)return;
  const song=AU.name,amb=typeof AMB!=='undefined'?AMB.cur:null;
  try{if(typeof stopAmb==='function')stopAmb()}catch(e){}
  try{clearInterval(AU.timer)}catch(e){}
  const old=AU.c;AU.c=null;AU.song=null;AU.name=null;try{old.close()}catch(e){}
  try{auInit()}catch(e){}
  try{if(song)playSong(song)}catch(e){}
  try{if(amb&&typeof playAmb==='function')playAmb(amb)}catch(e){}
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){kyHidAt=performance.now();return}
  const away=kyHidAt?performance.now()-kyHidAt:0;kyHidAt=0;
  if(away>1500)kyGfxSoon();
  setTimeout(()=>{try{if(typeof AU!=='undefined'&&AU.c&&!AU.muted&&(away>20000||(AU.c.state!=='running'&&AU.c.state!=='suspended')))kyAudioRestart()}catch(e){}},300);
});
addEventListener('pageshow',e=>{if(e.persisted)kyGfxSoon()});
/* a canvas the browser had to drop and has given back is blank: redraw everything kept */
try{cv.addEventListener('contextrestored',kyGfxSoon);cv.addEventListener('contextlost',e=>{try{e.preventDefault()}catch(x){}})}catch(e){}
{const _mk=mk;mk=function(w,h){const r=_mk.apply(this,arguments);try{r[0].addEventListener('contextrestored',kyGfxSoon)}catch(e){}return r}}

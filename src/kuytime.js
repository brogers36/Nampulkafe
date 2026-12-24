/* ============================================================
   KUYFI MAPU: the time-travel sequence
   Drawn on its own pixel canvas laid over the game (same 256-wide resolution), skippable.
   0. the pull: the ruined hall freezes, shakes, and the whirl drags the hero in while stolen endings spiral out of it
   1. the shatter: the picture of the present breaks into shards that fly into the whirl
   2. the fall through time: rings of light, the chillka's words, the hero tumbling, the years counting back
      (the seasons running backwards), the colours turning from the cold blue of now to the warm sepia of then
   3. the past assembles itself out of shards around the hero's landing place
   4. the landing: the hero falls into the snow, lies there a moment, and gets up
   ============================================================ */
let KY_HIDEHERO=false;
{const _dch=drawChar;drawChar=function(c,look){if(KY_HIDEHERO&&look===heroLook())return;return _dch.apply(this,arguments)}}
/* the sound of the journey: a metal score and effects scheduled once on the WebAudio clock, in step with the five phases.
   Two amps (a heavy rhythm amp and a brighter lead amp: drive into a hard clipper, then cabinet EQ), a hall reverb and a compressor
   glue it. pull: a feedback swell on the low D and a kick that quickens; shatter: a crash and a power-chord stab;
   tunnel: a palm-muted riff in drop D (D D D F / D D D Eb, then the tritone bar) on a kit that goes from 150 to 215 bpm,
   double kick from the warm half, power chords D5 Bb5 G5 A5 over it, a tremolo-picked lead carrying the melody, a china on the turn,
   a blast and a riser into the white; gathering: one open D5 ringing out; landing: whistle, impact, the last crash, wind. */
function kyTravelSound(P){
  if(typeof AU==='undefined'||!AU.c||AU.muted||!AU.sfx)return null;
  const c=AU.c,t0=c.currentTime+.05,nodes=[];
  const src=mk=>{const n=mk();nodes.push(n);return n};
  const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=10;comp.ratio.value=5;comp.attack.value=.006;comp.release.value=.2;comp.connect(AU.sfx);
  const G=c.createGain();G.gain.value=1.15;G.connect(comp);
  const rev=c.createConvolver();{const L=Math.floor(c.sampleRate*1.8),ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3)*(i<300?i/300:1)}rev.buffer=ir}
  const wet=c.createGain();wet.gain.value=.28;G.connect(rev);rev.connect(wet);wet.connect(comp);
  const amp=(drive,hpF,midF,midG,lpF,out)=>{const pre=c.createGain();pre.gain.value=drive;const ws=c.createWaveShaper();{const n=2048,cv=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;cv[i]=Math.tanh(x*20+.15)*.85-Math.tanh(.15)*.85}ws.curve=cv;ws.oversample='2x'}
    const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=hpF;const mid=c.createBiquadFilter();mid.type='peaking';mid.frequency.value=midF;mid.Q.value=.9;mid.gain.value=midG;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=lpF;lp.Q.value=.8;
    const og=c.createGain();og.gain.value=out;pre.connect(ws);ws.connect(hp);hp.connect(mid);mid.connect(lp);lp.connect(og);og.connect(G);return pre};
  const RH=amp(4,80,700,6,3800,.22),LD=amp(3,300,1800,7,5200,.14);
  const noise=(at,dur,vol,type,f0,f1,q,atk)=>{const n=src(()=>c.createBufferSource());n.buffer=AU.noise;n.loop=true;const f=c.createBiquadFilter();f.type=type||'lowpass';f.Q.value=q||.7;f.frequency.setValueAtTime(f0,at);if(f1)f.frequency.exponentialRampToValueAtTime(f1,at+dur);
    const g=c.createGain();g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+(atk!==undefined?atk:Math.min(.4,dur*.3)));g.gain.setValueAtTime(vol,at+dur*.8);g.gain.exponentialRampToValueAtTime(.0001,at+dur);n.connect(f);f.connect(g);g.connect(G);n.start(at,Math.random()*.5);n.stop(at+dur+.05)};
  const osc=(at,dur,vol,type,f0,f1,atk,vib,det,lp,dest)=>{const o=src(()=>c.createOscillator());o.type=type;if(det)o.detune.value=det;o.frequency.setValueAtTime(f0,at);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,at+dur);
    const g=c.createGain();g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+(atk||.05));g.gain.setValueAtTime(vol,at+dur*.8);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
    if(vib){const l=src(()=>c.createOscillator()),lg=c.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg);lg.connect(o.frequency);l.start(at);l.stop(at+dur+.05)}
    if(lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(lp[0],at);f.frequency.exponentialRampToValueAtTime(lp[1],at+dur);f.Q.value=1.2;o.connect(f);f.connect(g)}else o.connect(g);
    g.connect(dest||G);o.start(at);o.stop(at+dur+.05)};
  /* the rhythm guitar: a power chord (root, fifth, octave) of detuned saws into the heavy amp; mute: short and choked by a closing filter */
  const chord=(at,dur,f,vol,mute)=>{for(const r of[1,1.5,2])for(const d of[-6,6])osc(at,dur,vol*(r===1?.5:.3),'sawtooth',f*r,f*r,.004,null,d,mute?[2200,350]:[5000,2500],RH)};
  const lead=(at,dur,f,vol)=>{for(const d of[-4,4])osc(at,dur,vol,'sawtooth',f,f,.004,[6,f*.01],d,null,LD)};
  const kick=(at,vol)=>{osc(at,.22,vol,'sine',150,40,.002);noise(at,.03,vol*.4,'lowpass',2500,800,1,.001)};
  const snare=(at,vol)=>{osc(at,.12,vol*.6,'triangle',210,120,.002);noise(at,.16,vol,'bandpass',1800,900,.8,.002);noise(at,.09,vol*.5,'highpass',5000,5000,1,.002)};
  const hat=(at,vol,open)=>noise(at,open?.3:.05,vol,'highpass',7000,7000,1,.002);
  const crash=(at,vol,dur)=>{noise(at,dur||1.6,vol,'highpass',3500,6000,.8,.01);noise(at,(dur||1.6)*.6,vol*.6,'bandpass',5000,9000,1.5,.01)};
  const china=(at,vol)=>{noise(at,.9,vol,'bandpass',3200,2200,.6,.004);noise(at,.5,vol*.7,'highpass',6000,8000,1,.004)};
  const boom=(at,vol)=>{osc(at,1.1,vol,'sine',95,26,.005);osc(at,.5,vol*.5,'triangle',60,30,.005);noise(at,.9,vol*.7,'lowpass',500,45,1,.005);noise(at+.01,.25,vol*.5,'highpass',1500,900,1,.002)};
  const D1=36.71,D2=73.42,Eb2=77.78,F2=87.31,G2=98,Ab2=103.83,A2=110,Bb2=116.54,C3=130.81,D3=146.83,F3=174.61,G3=196,A3=220,Bb3=233.08,C4=261.63,D4=293.66,F4=349.23,G4=392,A4=440,Bb4=466.16,C5=523.25,D5=587.33,F5=698.46;
  const [p0,p1,p2,p3,p4]=P;
  /* 0. the pull: feedback swell and a quickening kick */
  osc(t0,p0+.3,.3,'sine',D1,D1,1.5);chord(t0,p0+.5,D2,.25,false);osc(t0+.3,p0+.2,.12,'sawtooth',D3*2,D3*2*1.01,2.2,[5,4],0,null,LD);   // the note feeding back, drifting sharp
  noise(t0,p0+.3,.1,'lowpass',200,2200,.7);
  for(let i=0,tt=t0+.5;tt<t0+p0;i++){kick(tt,.4+i*.04);if(i%2)hat(tt,.08);tt+=Math.max(.24,.72-i*.06)}
  noise(t0+p0-1.2,1.2,.3,'highpass',800,6000,.8,1.1);osc(t0+p0-1.2,1.2,.1,'sawtooth',A2,A3,1.1,null,0,[400,3000]);
  /* 1. the shatter: crash and a stab */
  boom(t0+p0,.8);crash(t0+p0,.45,1.4);chord(t0+p0,.9,D2,.5,false);kick(t0+p0,.6);snare(t0+p0+.01,.5);
  for(let i=0;i<22;i++)osc(t0+p0+Math.random()*.5,.25,.04,'triangle',2000+Math.random()*3500,700,.003);
  chord(t0+p0+1.1,.5,Eb2,.4,false);kick(t0+p0+1.1,.5);chord(t0+p0+1.55,.45,D2,.4,false);kick(t0+p0+1.55,.5);snare(t0+p0+1.55,.4);   // two stabs answer the break
  /* 2. the tunnel: 16ths at 150 rising to 215 bpm */
  const T2=t0+p1,DUR=p2-p1,st=[];{let tt=T2+.1;while(tt<T2+DUR-.35){st.push(tt);const k=(tt-T2)/DUR;tt+=60/(150+k*65)/4}}
  const RIFF=[[D2,1],[D2,1],[D2,1],[F2,0],[D2,1],[D2,1],[D2,1],[Eb2,0],[D2,1],[D2,1],[D2,1],[G2,0],[D2,1],[D2,1],[Ab2,0],[G2,0]];
  const ROOTS=[D2,Bb2,G2,A2];
  st.forEach((bt,i)=>{const k=(bt-T2)/DUR,bar=Math.floor(i/16),n=RIFF[i%16],ci=Math.min(3,Math.floor(k*4)),v=.3+k*.15;
    chord(bt,n[1]?.11:.2,n[0],v,!!n[1]);osc(bt,n[1]?.1:.18,.22,'square',n[0]/2,n[0]/2,.004,null,0,[300,120]);   // riff and the bass under it
    if(i%16===0||i%16===8)chord(bt,60/(150+k*65)*2,ROOTS[ci]*(i%16===8&&ci===3?1.06:1),.14,false);   // the chord ringing behind, A5 pushing up to Bb5 on its back half
    if(i%4===0)kick(bt,.55);else if(k>.5&&i%2===0)kick(bt,.45);   // double kick from the warm half
    if(i%8===4)snare(bt,.5);if(i%2===0)hat(bt,.07+k*.04,false);if(i%16===14)hat(bt,.1,true);
    if(bar>0&&i%16===15&&k>.5){kick(bt,.5)}
  });
  /* the lead: the melody, tremolo-picked in 16ths and 32nds as it speeds up */
  const MEL=[[0,D4,1.6],[1.6,C4,.7],[2.3,A3,1.4],[3.7,F4,.9],[4.6,G4,.9],[5.5,A4,1.1],[6.6,D5,.8]];
  MEL.forEach(([o,f,d])=>{const at=T2+o,k=o/DUR,step=60/(150+k*65)/(k>.5?8:4);for(let tt=0;tt<d-.02;tt+=step)lead(at+tt,step*1.1,f,.16+k*.06);osc(at,d,.08,'triangle',f*2,f*2,.05,[6,f*.02],0,null,LD)});
  noise(T2,DUR,.07,'lowpass',250,5000,.7);osc(T2,DUR,.08,'sawtooth',D1,D2,2,[7,3],0,[80,500]);
  /* the ages turn */
  {const mid=T2+DUR*.5;china(mid,.4);chord(mid,.8,Bb2,.45,false);kick(mid,.6);osc(mid,1.4,.12,'sine',Bb3,Bb3,.01,[.3,2])}
  /* the white-out: blast beat, riser, crash */
  {const bs=T2+DUR-.95;for(let i=0;i<16;i++){const tt=bs+i*.055;kick(tt,.5);if(i%2)snare(tt,.45);hat(tt,.08,false)}
    noise(T2+DUR-1.2,1.2,.22,'highpass',800,7000,.8,1.1);lead(T2+DUR-1.2,1.2,D5,.14);osc(T2+DUR-1.2,1.2,.1,'sawtooth',A3,A4*2,1.1,null,0,[500,5000],LD);
    crash(T2+DUR-.02,.55,2.4);boom(T2+DUR,.7);china(T2+DUR,.3)}
  /* 3. the past assembles: one open chord ringing out */
  chord(t0+p2,p3-p2+1.4,D2,.3,false);osc(t0+p2,p3-p2+1.4,.2,'sine',D1,D1,.05);kick(t0+p2,.6);crash(t0+p2,.3,2);
  [D5*2,A4*2,F4*2*1.0595,D5,A4,F4*1.0595,D4].forEach((f,i)=>lead(t0+p2+.15+i*.2,.5,f,.08));   // falling shimmer, in D major now
  /* 4. the landing */
  const L=t0+p3,fallD=(p4-p3)*.25;
  noise(L,fallD,.3,'bandpass',500,3000,1.5,.05);osc(L,fallD,.12,'sine',1600,350,.02);
  boom(L+fallD,.9);kick(L+fallD,.7);crash(L+fallD,.35,1.6);chord(L+fallD,.7,D2,.35,false);noise(L+fallD+.02,.22,.35,'highpass',2000,2000,1,.002);noise(L+fallD+.05,.35,.18,'bandpass',1200,500,1,.01);
  noise(L+fallD+.3,p4-p3-fallD+.5,.07,'lowpass',600,220);
  return {stop(fade){const t=c.currentTime;G.gain.cancelScheduledValues(t);G.gain.setValueAtTime(G.gain.value,t);G.gain.linearRampToValueAtTime(.0001,t+(fade||.25));wet.gain.linearRampToValueAtTime(.0001,t+(fade||.25)+1);for(const n of nodes){try{n.stop(t+(fade||.25)+.05)}catch(e){}}},
    tick(){osc(c.currentTime,.04,.03,'square',2400,2400,.003)}}}
function kyTimeTravel(done){
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect();
  const ov=document.createElement('canvas');ov.width=LW;ov.height=LH;ov.id='kytt';
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;pointer-events:auto';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.imageSmoothingEnabled=false;
  const en=(S&&S.gloss==='en')||LANG==='en';
  const sk=document.createElement('button');sk.textContent=en?'Skip ▶':'Saltar ▶';
  sk.style.cssText='position:fixed;right:14px;bottom:14px;z-index:9001;padding:8px 14px;font:600 14px sans-serif;color:#f3ead2;background:rgba(0,0,0,.55);border:1px solid rgba(243,234,210,.5);border-radius:6px;opacity:.7';
  document.body.appendChild(sk);
  let t=0,fin=false,loaded=false;const FPS=60;
  const P0=3.2*FPS,P1=P0+2.0*FPS,P2=P1+7.0*FPS,P3=P2+2.2*FPS,P4=P3+3.0*FPS;
  window.KY_TT=1;
  const end=()=>{if(fin)return;fin=true;window.KY_TT=0;KY_HIDEHERO=false;if(DOG)DOG.end();ov.remove();sk.remove();if(SND)SND.stop(t>=P4-2?.8:.25);if(!loaded){loaded=true;done()}try{if(typeof AU!=='undefined'&&!AU.name&&prevSong&&typeof playSong==='function')playSong(prevSong)}catch(e){}};
  sk.onclick=e=>{e.stopPropagation();end()};
  const lerp=(a,b,k)=>a+(b-a)*k,mix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],k))).join(',')+')',ease=k=>k*k*(3-2*k);
  const grab=()=>{const [g,gc]=mk(LW,LH);gc.imageSmoothingEnabled=false;try{gc.drawImage(cvG,0,0,LW,LH)}catch(e){}return g};
  /* the present, frozen: where the hero and the whirl are on screen */
  const DOG=typeof nmJump==='function'?nmJump():null;   // Ñampülekafe: Kallfütrewa travels too (src/namjump.js)
  const now=DOG?DOG.clean(grab):grab();
  const hx0=Math.round(P.fx*T-CAM.x),hy0=Math.round(P.fy*T-CAM.y+VY);
  let wx=LW/2,wy=LH/2;{let px=-1,py=-1;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='@'){px=x;py=y}if(px>=0){wx=px*T-CAM.x+8;wy=py*T-CAM.y+VY+9}}
  const heroCv=(()=>{try{return ctCharSprite(heroLook(),'down',0)}catch(e){return null}})();
  /* art drawn for this sequence, when it has arrived (docs/Kuyfi_Mapu_viaje_Gemini.docx): the hero's tumble, the whirl, the tunnel, the snow burst */
  /* the journey's art is the only art for this sequence, so it is used whether or not the classic graphics are chosen; an image counts once it has loaded */
  const GA=(typeof GEMI!=='undefined')?GEMI:null,okI=i=>i&&i.complete&&i.naturalWidth>0,okL=l=>l&&l.length&&l.every(okI);
  try{if(typeof auInit==='function')auInit();if(typeof AU!=='undefined'&&AU.c&&AU.c.state==='suspended')AU.c.resume()}catch(e){}
  const FALL=GA&&GA.idl&&okL(GA.idl['fall_'+heroLook()])&&GA.idl['fall_'+heroLook()].length>=12?GA.idl['fall_'+heroLook()]:null;
  const PORTAL=GA&&GA.idl&&okL(GA.idl.tt_portal)&&GA.idl.tt_portal.length>=4?GA.idl.tt_portal:null;
  const TUN=GA&&GA.en&&okI(GA.en.tt_tunnel_cold)?[GA.en.tt_tunnel_cold,okI(GA.en.tt_tunnel_warm)?GA.en.tt_tunnel_warm:GA.en.tt_tunnel_cold]:null;
  const SNOWB=GA&&GA.idl&&okL(GA.idl.tt_snow)&&GA.idl.tt_snow.length>=4?GA.idl.tt_snow:null;
  const fallFr=i=>FALL?FALL[Math.max(0,Math.min(FALL.length-1,i))]:null;
  const heroHurt=(()=>{try{return ctCharSprite(heroLook(),'down',0)}catch(e){return heroCv}})();
  if(DOG&&DOG.ring){wx=DOG.ring[0];wy=DOG.ring[1]}
  /* the hero's place on the present picture is painted over with the floor beside it, so only the dragged figure is seen */
  const floor=mk(16,20);{const fc=floor[1];const sx=Math.max(0,Math.min(LW-16,hx0-16));fc.drawImage(now,sx,Math.max(0,hy0-2),16,20,0,0,16,20)}
  const ENDS=['-mu','-chi','-ayu','-nge','-mün','-aiñ','-ke-','-pe'];
  const spir=[];for(let i=0;i<18;i++)spir.push({w:ENDS[i%ENDS.length],a:Math.random()*Math.PI*2,r:0,v:.6+Math.random()*.8,sp:.05+Math.random()*.04,born:Math.floor(Math.random()*P0*.6)});
  const SH=16,shards=[];for(let y=0;y<LH;y+=SH)for(let x=0;x<LW;x+=SH)shards.push({x,y,a:Math.random()*Math.PI*2,d:Math.hypot(x+8-wx,y+8-wy),rot:(Math.random()-.5)*6,del:Math.random()*.35});
  const WORDS=['pukem','pewün','walüng','rimü','kütral','ruka','chillka','kuku','cheche','lof','mapu','kewün','nemül','dungun','ül','pire','mawün','antü','küyen','wünelfe','ngen','kimün','amuayu','küpange','kellueyu'];
  const fly=[];for(let i=0;i<26;i++)fly.push({w:WORDS[i%WORDS.length],a:Math.random()*Math.PI*2,z:Math.random(),sp:.004+Math.random()*.004});
  const dust=[];for(let i=0;i<40;i++)dust.push({a:Math.random()*Math.PI*2,r:40+Math.random()*110,v:.5+Math.random()*.9,s:1+(Math.random()<.3?1:0),born:Math.floor(Math.random()*P0*.5)});
  const flakes=[];for(let i=0;i<90;i++)flakes.push({x:Math.random()*LW,y:Math.random()*LH,v:.2+Math.random()*.5,d:Math.random()*6});
  const motes=[];for(let i=0;i<70;i++)motes.push({a:Math.random()*Math.PI*2,z:Math.random(),sp:.004+Math.random()*.008});
  const SEAS=['pukem','rimü','walüng','pewün'];   // the year, backwards
  let lastYr=-1,yrPop=0,KZ=0;
  let past=null,landX=0,landY=0,puff=[];
  /* the game's music and ambience step aside for the journey's own sound bed */
  const prevSong=(typeof AU!=='undefined')?AU.name:null;try{if(typeof playSong==='function')playSong(null);if(typeof stopAmb==='function')stopAmb()}catch(e){}
  let SND=null,SNDERR='';try{SND=kyTravelSound([P0/FPS,P1/FPS,P2/FPS,P3/FPS,P4/FPS])}catch(e){SNDERR=String(e&&e.message||e).slice(0,60)}
  if(!SND&&typeof sfx==='function')sfx('cast');
  /* master builds show what the sequence found, so a tester can report it */
  const DIAG=window.KEWUN_MASTER?('art '+(FALL?'ok':'none')+(PORTAL?'':' no-portal')+(TUN?'':' no-tunnel')+' · sound '+(SND?'ok':SNDERR?('error: '+SNDERR):(typeof AU==='undefined'||!AU.c)?'no-context':AU.c.state!=='running'?('ctx-'+AU.c.state):AU.muted?'muted':'none')+' · '+(typeof KYART_READY!=='undefined'&&KYART_READY?'art-loaded':'art-loading')+' · '+(window.KEWUN_BUILD||'')):'';
  function drawHeroAt(x,y,rot,sc,img){img=img||heroCv;if(!img)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.drawImage(img,-img.width/2,-img.height/2);c.restore()}
  /* Dec 20 (Brandon: the sound went mute for about 5 seconds): the picture's clock is the real clock now, not a count of screen
     frames, so on a slower (or faster) screen it stays with the sound, which was scheduled in seconds */
  let T0=0;
  function frame(){if(fin)return;{const nw=performance.now();if(!T0)T0=nw;t=Math.max(t,Math.floor((nw-T0)/1000*FPS)+1)}
    c.clearRect(0,0,LW,LH);
    if(t<P0){ /* 0. the pull */
      const k=t/P0,shake=k*k*5,ox=Math.round((Math.sin(t*1.7)*.7+Math.sin(t*4.3)*.3)*shake),oy=Math.round((Math.cos(t*2.1)*.7+Math.sin(t*5.1+1)*.3)*shake);
      c.drawImage(now,ox,oy);
      if(!DOG||!DOG.cleaned)c.drawImage(floor[0],hx0+ox,hy0-2+oy);
      /* the hall darkens from the edges in */
      {const g=c.createRadialGradient(wx,wy,40,wx,wy,230);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(5,3,15,'+(.7*k)+')');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      /* the whirl grows and darkens the hall */
      const g=c.createRadialGradient(wx,wy,2,wx,wy,30+k*90);g.addColorStop(0,'rgba(40,20,70,'+(.75*k)+')');g.addColorStop(.5,'rgba(60,40,110,'+(.35*k)+')');g.addColorStop(1,'rgba(10,8,30,0)');c.fillStyle=g;c.fillRect(0,0,LW,LH);
      if(PORTAL){const im=PORTAL[Math.floor(t/5)%PORTAL.length],sc=(.45+k*.75)*(1+.04*Math.sin(t*.2)),w=im.width*sc,h=im.height*sc;c.save();c.translate(wx,wy);c.rotate(-t*.01*(1+k));c.globalAlpha=Math.min(1,.4+k);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
      else for(let i=0;i<8;i++){const a=t*.09+i*Math.PI/4,r=6+i*5*k;c.strokeStyle='rgba(200,180,255,'+(.5*k)+')';c.lineWidth=1;c.beginPath();c.arc(wx,wy,r,a,a+2.2);c.stroke()}
      /* dust and snow off the floor stream into the whirl along a spiral */
      for(const d of dust){if(t<d.born)continue;d.r-=d.v*(1+k*2);d.a+=.06+k*.08;if(d.r<3){d.r=90+Math.random()*60;d.a=Math.random()*Math.PI*2}
        const x=wx+Math.cos(d.a)*d.r,y=wy+Math.sin(d.a)*d.r*.7,al=Math.min(1,(150-d.r)/60)*k;c.fillStyle='rgba(225,215,245,'+(al*.8)+')';c.fillRect(Math.round(x),Math.round(y),d.s,d.s)}
      /* stolen endings spiral out of the whirl and are sucked back in */
      c.font='bold 8px monospace';c.textAlign='center';c.textBaseline='middle';
      for(const s of spir){if(t<s.born)continue;s.r+=s.v;s.a+=s.sp;if(s.r>70+Math.random()*30){s.r=0;s.a=Math.random()*Math.PI*2}
        const x=wx+Math.cos(s.a)*s.r,y=wy+Math.sin(s.a)*s.r*.7,al=Math.min(1,s.r/20)*(1-s.r/110);c.fillStyle='rgba(20,10,40,'+(al*.8)+')';c.fillText(s.w,x+1,y+1);c.fillStyle='rgba(230,215,255,'+al+')';c.fillText(s.w,x,y)}
      c.textAlign='start';
      /* the hero, dragged: first leaning back, then lifted off the floor and stretched toward the whirl */
      const pk=ease(Math.max(0,(k-.3)/.7)),x=lerp(hx0+8,wx,pk),y=lerp(hy0+8,wy,pk),dx=wx-x,dy=wy-y,ang=Math.atan2(dy,dx);
      if(DOG)DOG.pull(c,t,k,wx,wy,x,y,ox,oy);
      if(FALL&&pk>0){kyTumble(c,x,y,t,{phase:0,s:1-.6*pk*pk,rot:ang-Math.PI/2,flut:1+pk})}   // dragged: the arms and the face in a panic (src/kuyvortex.js)
      else if(FALL&&heroCv){c.save();c.translate(x+ox,y+oy);c.rotate(-k*.5+Math.sin(t*.4)*.03);c.drawImage(heroCv,-heroCv.width/2,-heroCv.height/2);c.restore()}
      else if(heroCv){c.save();c.translate(x,y);c.rotate(k<.3?-k*.4:ang-Math.PI/2+Math.sin(t*.3)*.15*pk);const sx=1-.35*pk,sy=1+.6*pk;c.scale(sx*(1-.6*pk*pk),sy*(1-.6*pk*pk));c.drawImage(heroCv,-heroCv.width/2,-heroCv.height/2);c.restore()}
      if(!SND&&t===Math.round(P0*.3)&&typeof sfx==='function')sfx('bad');
      if(!SND&&t===Math.round(P0*.8)&&typeof sfx==='function')sfx('swirl');
      if(k>.85){c.fillStyle='rgba(230,220,255,'+((k-.85)/.15)*.7+')';c.fillRect(0,0,LW,LH)}
    }else if(t<P1){ /* 1. the present shatters into the whirl */
      const k=(t-P0)/(P1-P0);c.fillStyle=mix([230,220,255],[12,18,52],Math.min(1,k*2));c.fillRect(0,0,LW,LH);
      if(PORTAL){const im=PORTAL[Math.floor(t/4)%PORTAL.length],sc=1.1+ease(k)*1.4,w=im.width*sc,h=im.height*sc;c.save();c.translate(lerp(wx,LW/2,ease(k)),lerp(wy,LH/2,ease(k)));c.rotate(-t*.02);c.globalAlpha=.45+.3*k;c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
      for(const s of shards){const kk=Math.max(0,Math.min(1,(k-s.del)/(1-s.del))),e=kk*kk;const x=lerp(s.x+8,wx,e),y=lerp(s.y+8,wy,e),sc=1-e*.95;if(sc<=.02)continue;
        c.save();c.translate(x,y);c.rotate(s.rot*e);c.scale(sc,sc);c.drawImage(now,s.x,s.y,SH,SH,-8,-8,SH,SH);c.restore()}
      if(!SND&&t===P0+1&&typeof sfx==='function')sfx('cast');
    }else if(t<P2){ /* 2. the fall through time */
      const k=(t-P1)/(P2-P1);
      const bg0=[12,18,52],bg1=[58,34,16];c.fillStyle=mix(bg0,bg1,k);c.fillRect(0,0,LW,LH);
      /* the tunnel breathes: the eye drifts on a slow wander, the whole thing turns, and it speeds up as the years pile on */
      const spd=.6+k*1.1,tw=t*spd,wob=Math.sin(t*.011)*.5+Math.sin(t*.0073+1.7)*.5;
      const shk=(k*k)*2.4,sx=(Math.sin(t*1.9)*.6+Math.sin(t*3.7+1)*.4)*shk,sy=(Math.cos(t*2.3)*.6+Math.sin(t*4.1+2)*.4)*shk;
      const cx=LW/2+Math.sin(t*.013)*14+Math.sin(t*.0047+2)*9+sx,cy=LH/2+Math.cos(t*.0097)*10+Math.sin(t*.0061+1)*6+sy,rot=t*.004+wob*.25;
      const zoom=ph=>Math.exp(ph*1.25);
      /* the tunnel itself (src/kuyvortex.js): walls that stream past and twist, cold turning warm as the ages turn; it surges, and lightning runs along it */
      {const surge=1+.9*Math.pow(Math.max(0,Math.sin(t*.021)),6);KZ+=1.5*surge*(.7+k*1.9);const ex=cx-LW/2,ey=cy-LH/2,cool=k<.5;
        kyVortex(c,LW,LH,{a:'cold',b:'warm',mix:(k-.4)/.2,z:KZ,rot:rot,twist:.1+.08*Math.sin(t*.008),ex,ey,glow:cool?[205,235,255]:[255,238,200],eye:.17+.03*Math.sin(t*.05),blur:.35+k*.65});
        kvStreaks(c,LW,LH,ex,ey,t,.8+k*1.6,cool?'190,230,255':'255,236,190',54);
        const bs=Math.floor(t/46),bl=1-(t%46)/13;if(bl>0&&bs%3!==1)kvBolt(c,LW,LH,ex,ey,bs,bl,cool?'200,235,255':'255,225,170')}
      /* the moment the ages turn: a ring of light sweeps out from the eye */
      if(k>.48&&k<.62){const q=(k-.48)/.14,r=q*q*300;c.save();c.strokeStyle='rgba(255,236,200,'+(1-q)+')';c.lineWidth=6*(1-q)+1;c.beginPath();c.ellipse(cx,cy,r,r*.82,0,0,Math.PI*2);c.stroke();c.fillStyle='rgba(255,240,210,'+(.35*(1-q))+')';c.fillRect(0,0,LW,LH);c.restore()}
      /* motes drifting past, nearer ones brighter */
      for(const m of motes){m.z+=m.sp*spd;if(m.z>1){m.z=0;m.a=Math.random()*Math.PI*2}const r=6+m.z*m.z*180,ma=m.a+rot*1.5,x=cx+Math.cos(ma)*r,y=cy+Math.sin(ma)*r*.82;c.fillStyle=k<.5?'rgba(220,240,255,'+(m.z*.9)+')':'rgba(255,240,200,'+(m.z*.9)+')';c.fillRect(Math.round(x),Math.round(y),m.z>.7?2:1,m.z>.7?2:1)}
      /* rings of light: soft wobbling ellipses that swell out of the eye */
      for(let i=0;i<12;i++){const ph=((tw*.009+i/12)%1),r=4+(zoom(ph*2.2)-1)*60,al=.5*Math.sin(ph*Math.PI);c.strokeStyle=k<.5?'rgba(120,190,255,'+al+')':'rgba(255,214,140,'+al+')';
        c.lineWidth=.8+ph*3;c.beginPath();for(let a=0;a<=Math.PI*2+.02;a+=Math.PI/24){const rr=r*(1+.06*Math.sin(a*3+t*.05+i)+.04*Math.sin(a*5-t*.03)),x=cx+Math.cos(a+rot)*rr,y=cy+Math.sin(a+rot)*rr*.82;a?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
      c.textAlign='center';c.textBaseline='middle';
      for(const f of (TUN?fly.slice(0,9):fly)){f.z+=f.sp;if(f.z>1){f.z=0;f.a=Math.random()*Math.PI*2}const r=10+f.z*f.z*200,fa=f.a+rot*2+f.z*.9,x=cx+Math.cos(fa)*r,y=cy+Math.sin(fa)*r*.82,sz=Math.round(5+f.z*12);
        c.font='bold '+sz+'px monospace';c.fillStyle=k<.5?'rgba(220,240,255,'+(f.z*(TUN?.6:.9))+')':'rgba(255,240,200,'+(f.z*(TUN?.6:.9))+')';c.fillText(f.w,x,y)}
      /* the seasons run backwards, faster and faster, and the years pile up */
      const yrs=Math.min(60,Math.floor(ease(Math.min(1,k/.9))*60)),sspd=.06+k*.5,si=Math.floor(t*sspd)%4;
      c.font='bold 9px monospace';c.fillStyle='rgba(255,236,190,'+(.4+.6*Math.min(1,k*4))+')';c.fillText(SEAS[si],LW/2,LH-30);
      if(yrs!==lastYr){lastYr=yrs;yrPop=1;if(SND&&yrs>0)SND.tick()}yrPop*=.85;
      c.save();c.translate(LW/2,LH-14);c.scale(1+yrPop*.35,1+yrPop*.35);c.font='bold 16px monospace';c.fillStyle='rgba(20,10,30,.6)';c.fillText(String(yrs),1,1);c.fillStyle=k<.5?'rgba(220,240,255,.9)':'rgba(255,240,200,.9)';c.fillText(String(yrs),0,0);c.restore();
      c.font='7px monospace';c.fillStyle='rgba(255,236,190,.7)';c.fillText('tripantu',LW/2+22,LH-13);
      c.textAlign='start';
      if(DOG)DOG.tunnel(c,t,k,cx,cy,rot,0);
      if(FALL){const hx=cx+Math.sin(t*.021+1)*9,hy=cy+Math.cos(t*.016)*7,ph=k<.35?0:k<.7?1:2;kyTumble(c,hx,hy,tw,{phase:ph,s:1.2*(1+.04*Math.sin(t*.13)),rot:(ph===1?t*.03:t*.0085)+Math.sin(t*.027)*.25+wob*.2})}   // panic, then spinning, then steadying as the years run out
      else if(heroCv){c.save();c.translate(cx,cy);c.rotate(Math.sin(t*.05)*.5+t*.012);const s=2*(1+.15*Math.sin(t*.08));c.scale(s,s);c.drawImage(heroCv,-heroCv.width/2,-heroCv.height/2);c.restore()}
      if(DOG)DOG.tunnel(c,t,k,cx,cy,rot,1);
      {const g=c.createRadialGradient(LW/2,LH/2,90,LW/2,LH/2,200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      if(!SND&&t%50===0&&typeof sfx==='function')sfx('move');
      if(k>.9){c.fillStyle='rgba(255,250,240,'+((k-.9)/.1)+')';c.fillRect(0,0,LW,LH)}
    }else if(t<P3){ /* 3. the past assembles itself */
      if(!loaded){loaded=true;KY_HIDEHERO=true;done();if(DOG)DOG.arrive()}
      const k=(t-P2)/(P3-P2);past=grab();landX=Math.round(P.fx*T-CAM.x)+8;landY=Math.round(P.fy*T-CAM.y+VY)+8;
      c.fillStyle='#fff8ee';c.fillRect(0,0,LW,LH);
      for(const s of shards){const kk=Math.max(0,Math.min(1,(k-s.del*.6)/(1-s.del*.6))),e=1-(1-kk)*(1-kk);const x=lerp(landX,s.x+8,e),y=lerp(landY,s.y+8,e),sc=.05+e*.95;
        c.save();c.translate(x,y);c.rotate(s.rot*(1-e));c.scale(sc,sc);c.globalAlpha=Math.min(1,.2+e);c.drawImage(past,s.x,s.y,SH,SH,-8,-8,SH,SH);c.restore()}
      {const g=c.createRadialGradient(landX,landY,0,landX,landY,60+k*40);g.addColorStop(0,'rgba(255,250,235,'+(.8*(1-k))+')');g.addColorStop(1,'rgba(255,250,235,0)');c.fillStyle=g;c.fillRect(0,0,LW,LH)}
      if(!SND&&t===P2+1&&typeof sfx==='function')sfx('cast');
    }else if(t<P4){ /* 4. the landing */
      const k=(t-P3)/(P4-P3);past=grab();
      const since=k-.25,jolt=since>0&&since<.08?Math.round((1-since/.08)*4):0;c.drawImage(past,0,jolt?(t%2?jolt:-jolt):0);
      const fallT=.25,lieT=.78;
      if(k<fallT){const kk=k/fallT,e=kk*kk;const y=lerp(-30,landY,e),x=landX+Math.sin(kk*9)*4;
        c.save();c.globalAlpha=.35*kk;c.fillStyle='#000';c.beginPath();c.ellipse(landX,landY+9,4+kk*8,2+kk*3,0,0,Math.PI*2);c.fill();c.restore();
        if(FALL){const im=fallFr(4+Math.floor(kk*4)),q=.72-.24*kk;c.drawImage(im,Math.round(x-im.width*q/2),Math.round(y-im.height*q/2),im.width*q,im.height*q)}else drawHeroAt(x,y,kk*7,2-e,heroCv);
        if(!SND&&t===P3+1&&typeof sfx==='function')sfx('swirl')}
      else{if(k<fallT+.04){c.fillStyle='rgba(255,255,255,'+(1-(k-fallT)/.04)*.6+')';c.fillRect(0,0,LW,LH)}
        if(k<fallT+.02&&!puff.length){for(let i=0;i<36;i++)puff.push({x:landX,y:landY+6,vx:(Math.random()-.5)*3,vy:-Math.random()*2.5,t:0,life:20+Math.random()*20});if(!SND&&typeof sfx==='function')sfx('hurt')}
        const up=k>lieT?ease((k-lieT)/(1-lieT)):0;
        /* every frame of the fall sheet was cut to the same height, so the hero lying down came out as a giant: each is drawn at the hero's size on the map */
        if(FALL){const j=up<=0?8:up<.4?9:up<.8?10:11,im=fallFr(j),q=j===8?36/im.width:j===9?25/im.height:j===10?30/im.height:33/im.height,w=Math.round(im.width*q),h=Math.round(im.height*q);c.drawImage(im,Math.round(landX-w/2),Math.round(landY+8-h),w,h)}else drawHeroAt(landX,landY+(1-up)*4,(Math.PI/2)*(1-up),1,heroHurt);
        if(DOG)DOG.land(c,t,k,landX,landY,up);
        if(SNOWB&&k<fallT+.3){const im=SNOWB[Math.min(SNOWB.length-1,Math.floor((k-fallT)/.3*SNOWB.length))];c.drawImage(im,Math.round(landX-im.width/2),Math.round(landY+10-im.height))}
        for(const p of puff){p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=.12;const a=Math.max(0,1-p.t/p.life);if(a>0){c.fillStyle='rgba(255,255,255,'+(a*.9)+')';c.fillRect(Math.round(p.x),Math.round(p.y),2,2)}}
        if(!SND&&k<lieT&&t%40===0&&typeof sfx==='function')sfx('move')}
      for(const f of flakes){f.y+=f.v;f.x+=Math.sin((t+f.d*40)*.03)*.3;if(f.y>LH)f.y=-2;c.fillStyle='rgba(255,255,255,.8)';c.fillRect(Math.round(f.x),Math.round(f.y),1,1)}
      if(k<.2){c.fillStyle='rgba(255,248,238,'+(1-k/.2)+')';c.fillRect(0,0,LW,LH)}
    }else return end();
    if(DIAG){const d2=DIAG+(typeof AU!=='undefined'&&AU.c?(' · ctx '+AU.c.state+' '+AU.c.currentTime.toFixed(1)+'s'):'');c.font='7px monospace';c.textAlign='left';c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,0,c.measureText(d2).width+4,10);c.fillStyle='#ffe';c.fillText(d2,2,8)}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame)}

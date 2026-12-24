/* ============================================================
   ÑAMPULKAFE · THE MUSIC OF THE LAST BATTLE (Dec 23, Brandon: "It needs to be epic ... epic music")
   New voices for the little synth: strings, a choir, a piano, a great drum, a crash. New songs:
     nmEpS0-4  the falls through time: strings in flight, the kuku's tune in the horns. Each fall is a step higher than the one before
     nmEpB0-4  the five pages. The same battle every time, but every page brings in a voice that was silent before, as each house gets its own back:
               0 strings and drums · 1 the violin answers · 2 the piano · 3 the trutruka · 4 the choir
     nmEpR     he puts on everything: one held breath
     nmEpF     the last form: his riff; the battle of Kewün ñi Newen (ngoyFinal); the boss of Kuyfi Mapu; and then the kuku's tune, in the major, by everybody
     nmEpD     Dunguaiñ
   ============================================================ */
{const _pn=playNote;playNote=function(ch,e,t,sd){const w=ch.w;
  if(ch.d&&(e.n==='T'||e.n==='Y')){const c=AU.c;
    if(e.n==='T'){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(92,t);o.frequency.exponentialRampToValueAtTime(34,t+.34);g.gain.setValueAtTime(ch.v*1.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.62);o.connect(g);g.connect(AU.mus);o.start(t);o.stop(t+.64)}
    const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),y=e.n==='Y',D=y?1.5:.09;s.buffer=AU.noise;s.loop=y;f.type=y?'highpass':'lowpass';f.frequency.value=y?3600:900;g.gain.setValueAtTime(ch.v*(y?.5:.9),t);g.gain.exponentialRampToValueAtTime(.001,t+D);s.connect(f);f.connect(g);g.connect(AU.mus);s.start(t,Math.random()*.4);s.stop(t+D+.02);return}
  if(w!=='str'&&w!=='cho'&&w!=='pno')return _pn.apply(this,arguments);
  const c=AU.c,dur=Math.max(.05,e.len*sd),fq=nf(e.n),g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';g.connect(AU.mus);lp.connect(g);
  const osc=(ty,f,det,v,end)=>{const o=c.createOscillator();o.type=ty;o.frequency.value=f;o.detune.value=det;if(v===1)o.connect(lp);else{const q=c.createGain();q.gain.value=v;o.connect(q);q.connect(lp)}o.start(t);o.stop(t+end);return o};
  if(w==='pno'){const D=Math.min(1.6,dur+.5);lp.frequency.setValueAtTime(4200,t);lp.frequency.exponentialRampToValueAtTime(700,t+D);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(ch.v,t+.004);g.gain.exponentialRampToValueAtTime(ch.v*.35,t+.16);g.gain.exponentialRampToValueAtTime(.0008,t+D);osc('triangle',fq,0,1,D);osc('sine',fq*2,3,.35,D);osc('square',fq,-4,.06,D);return}
  if(w==='str'){const at=Math.min(.09,dur*.3);lp.frequency.value=Math.min(5200,900+fq*3.2);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(ch.v,t+at);g.gain.setValueAtTime(ch.v*.85,t+dur*.8);g.gain.linearRampToValueAtTime(0,t+dur+.05);const E=dur+.07,a=osc('sawtooth',fq,-7,1,E),b=osc('sawtooth',fq,8,1,E);
    if(dur>.32){const l=c.createOscillator(),q=c.createGain();l.frequency.value=5.6;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(11,t+.3);l.connect(q);q.connect(a.detune);q.connect(b.detune);l.start(t);l.stop(t+E)}return}
  /* the choir: an open "a", two formants */
  lp.frequency.value=2600;const at=Math.min(.16,dur*.35),E=dur+.14;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(ch.v,t+at);g.gain.setValueAtTime(ch.v*.9,t+dur*.85);g.gain.linearRampToValueAtTime(0,t+E);
  const src=c.createGain();for(const [det,ty] of [[-9,'sawtooth'],[10,'sawtooth']]){const o=c.createOscillator();o.type=ty;o.frequency.value=fq;o.detune.value=det;o.connect(src);o.start(t);o.stop(t+E)}
  for(const [f,q,v] of [[760,6,1.5],[1180,7,.9],[2500,8,.3]]){const b=c.createBiquadFilter(),k=c.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;k.gain.value=v;src.connect(b);b.connect(k);k.connect(lp)}}}
(function(){const j=a=>a.join(' | '),rep=(s,n)=>Array(n).fill(s).join(' | '),NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],FL={Db:1,Eb:3,Gb:6,Ab:8,Bb:10,Cb:-1};
  const up=(s,k)=>k?s.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>{let v=(n in FL?FL[n]:NN.indexOf(n))+k+12*(+o);return NN[((v%12)+12)%12]+Math.floor(v/12)}):s;
  const R=(s,n)=>up(s,12*n);                                   // the same, n octaves up
  /* chords: root, fifth, third, for the strings */
  const C={c:['C3','G3','Eb4'],A:['Ab2','Eb3','C4'],F:['F2','C3','Ab3'],G:['G2','D3','B3'],g:['G2','D3','Bb3'],E:['Eb3','Bb3','G4'],B:['Bb2','F3','D4'],D:['Db3','Ab3','F4'],M:['C3','G3','E4'],f:['F2','C3','A3'],a:['A2','E3','C4'],d:['D3','A3','F4']};
  const run=k=>{const [r,f,t]=C[k],o=R(r,1);return [r,f,o,f,t,f,o,f].join(' ')},pad=(k,i)=>C[k][i]+' - - - - - - -',bass=k=>{const r=R(C[k][0],-1);return r+' . '+r+' '+r+' . '+r+' '+R(r,1)+' '+r};
  /* the kuku's tune, in the minor, spread out for horns */
  const tune=['G4 - C5 - D5 - Eb5 -','D5 - C5 - Ab4 - - -','G4 - Ab4 - C5 - D5 -','Eb5 - - - D5 - - -','G5 - Eb5 - C5 - D5 -','Eb5 - D5 - C5 - Ab4 -','G4 - C5 - D5 - B4 -','C5 - - - - - - .'],th=['c','A','F','G','c','A','G','c'];
  const cnt=['Eb5 - G5 - Bb5 - C6 -','Bb5 - Ab5 - F5 - Eb5 -','F5 - Ab5 - G5 - F5 -','G5 - F5 - D5 - B4 -','C6 - Bb5 - Ab5 - G5 -','Ab5 - G5 - F5 - Eb5 -','D5 - Eb5 - F5 - G5 -','G5 - - - Eb5 - - .'];
  const rise=['C5 - Eb5 - G5 - - -','Ab5 - G5 - F5 - Eb5 -','F5 - Ab5 - C6 - - -','B5 - - - G5 - - -','C6 - - - Bb5 - Ab5 -','G5 - - - Eb5 - - -','F5 - G5 - Ab5 - B5 -','D6 - - - B5 - - -'],rh=['c','A','F','G','E','c','F','G'];
  /* the falls */
  const S=k=>{const T=s=>up(s,k),h=[...th,...rh];return mkSong({bpm:330+k*6,loop:1,ch:[{w:'str',v:.05,t:T(j(h.map(run)))},{w:'trut',v:.075,t:T(j([...tune,...rise.map(()=>'. . . . . . . .')]))},{w:'str',v:.05,t:T(j([...tune.map((x,i)=>i<4?'. . . . . . . .':cnt[i]),...rise]))},{w:'cho',v:.05,t:T(j(h.map((q,i)=>i<8?'. . . . . . . .':pad(q,2))))},{w:'triangle',v:.4,t:T(j(h.map(bass)))},{d:1,v:.5,t:j([rep('T . . K . . T .',7),'T . T . K K K K',rep('T . K . T . K .',7),'K K K K T T T Y'])},{d:1,v:.2,t:'h . h h h . h h'}]})};
  /* the pages: his riff (eight), the tune trying to get out (eight), the climb (eight) */
  const riff=['C4 . C4 Eb4 . D4 C4 .','F#4 - F4 - Eb4 - C4 .','C4 . C4 Eb4 . F4 G4 .','Ab4 - G4 - F#4 - - .'],rf=['c','D','c','G'],rs=[...riff,...riff];
  const Bt=k=>{const n=k,ky=[0,1,2,3,5][k],T=s=>up(s,ky),h=[...rf,...rf,...th,...rh],q='. . . . . . . .',L=[
      {w:'sawtooth',v:.075,dist:1,t:T(j([...rs.map(x=>R(x,-1)),...th.map(z=>R(C[z][0],-1)+' - - - '+R(C[z][1],-1)+' - - -'),...rh.map(z=>R(C[z][0],-1)+' - - - '+R(C[z][1],-1)+' - - -')]))},
      {w:'str',v:.05,t:T(j([...rs.map((x,i)=>i<4?q:R(x,1)),...th.map(run),...rh.map(run)]))},
      {w:'square',v:.065,t:T(j([...rs.map(()=>q),...tune,...rise]))},
      {w:'triangle',v:.46,t:T(j(h.map(bass)))},
      {d:1,v:.62,t:j([rep('T . . T . . K .',3),'T . T . K K K K',rep('T . K . T K . K',3),'K K K K T . T .',rep('T . K . T . K K',7),'K K K K K K K K',rep('T K . K T K . K',7),'T T T T Y . . .'])},
      {d:1,v:.42,t:'. . s . . . s .'},{d:1,v:.17,t:'h h h h h h h h'}];
    if(n>=1)L.push({w:'str',v:.055,t:T(j([...rs.map((x,i)=>i<4?q:(i%2?'Ab5 - - - G5 - - -':'G5 - - - F#5 - - -')),...cnt,...rise.map(x=>R(x,0))]))});
    if(n>=2)L.push({w:'pno',v:.1,t:T(j(h.map(z=>{const [r,f,t]=C[z];return [R(r,1),t,R(f,1),t,R(r,2),R(f,1),R(t,1),R(f,1)].join(' ')})))});
    if(n>=3)L.push({w:'trut',v:.07,t:T(j([...rs.map((x,i)=>i%4===3?'G4 - - - - - - -':q),...tune.map(x=>R(x,-1)),...rh.map(z=>R(C[z][0],1)+' - - - '+R(C[z][1],1)+' - - -')]))});
    if(n>=4)L.push({w:'cho',v:.075,t:T(j([...rf.map(()=>q),...rf.map(z=>pad(z,2)),...tune,...rh.map(z=>R(C[z][2],0)+' - - - '+R(C[z][1],1)+' - - -')]))});
    return mkSong({bpm:296+k*6,loop:1,ch:L})};
  for(let k=0;k<5;k++){SONGS['nmEpS'+k]=S([0,1,2,3,5][k]);SONGS['nmEpB'+k]=Bt(k)}
  SONGS.nmEpR=mkSong({bpm:150,loop:1,ch:[{w:'cho',v:.09,t:'C4 - - - - - - - | Db4 - - - - - - - | C4 - - - - - - - | F#4 - - - - - - -'},{w:'cho',v:.07,t:'G3 - - - - - - - | Ab3 - - - - - - - | G3 - - - - - - - | C4 - - - - - - -'},{w:'str',v:.05,t:'C2 - - - - - - - | C2 - - - - - - - | C2 - - - - - - - | C2 - - - - - - -'},{w:'triangle',v:.4,t:'C2 - - - - - - - | Db2 - - - - - - -'},{d:1,v:.7,t:'T . . . . . . . | T . . . T . . . | T . . . T . . . | T . T . T T T T'}]});
  /* the last form. A: his riff in D. B: the lead of ngoyFinal (Game 1). C: the lead of kyBoss (Game 2). D: the kuku's tune, D major, everybody */
  const q='. . . . . . . .',A1=rs.map(x=>up(x,2)),Ah=[...rf,...rf].map(z=>C[z].map(x=>up(x,2)));
  const g1=['B4 - E5 - G5 - F#5 E5','D5 - - C5 B4 - - -','A4 - C5 - E5 - G5 F#5','F#5 - - - B4 - - -','G5 - - - F#5 - - -','E5 - - - D5 - - -','C5 - B4 - A4 - B4 -','B4 - - - - - - -'],g1h=[['E3','B3','G4'],['D3','A3','F#4'],['A2','E3','C4'],['B2','F#3','D#4'],['E3','B3','G4'],['C3','G3','E4'],['A2','E3','C4'],['B2','F#3','D#4']];
  const kb=SONGS.kyBoss&&SONGS.kyBoss.ch[0]&&SONGS.kyBoss.ch[0].t?SONGS.kyBoss.ch[0].t.split('|').map(x=>x.trim()).filter(Boolean):[],kq=kb.length>=8&&kb.slice(0,8).every(x=>x.split(/\s+/).length===8)?kb.slice(0,8):null;
  const g2=kq||['D5 . D5 F5 - E5 D5 .','A4 - D5 - F5 - G5 -','A5 - G5 F5 E5 - D5 -','C#5 - E5 - A5 - - -','D5 . D5 F5 - G5 A5 .','Bb5 - A5 - G5 - F5 -','E5 - G5 - Bb5 - A5 -','A5 - - - C#5 - E5 -'],g2h=kq?[['E3','B3','G4'],['E3','B3','G4'],['A2','E3','C4'],['D3','A3','F4'],['E3','B3','G4'],['G2','D3','B3'],['C3','G3','E4'],['B2','F#3','D4']]:[['D3','A3','F4'],['D3','A3','F4'],['Bb2','F3','D4'],['A2','E3','C#4'],['D3','A3','F4'],['G2','D3','Bb3'],['E3','Bb3','G4'],['A2','E3','C#4']];
  const M=['A4 - D5 - E5 - F#5 -','E5 - D5 - B4 - - -','A4 - B4 - D5 - E5 -','F#5 - - - E5 - - -','A5 - F#5 - D5 - E5 -','F#5 - E5 - D5 - B4 -','A4 - D5 - E5 - C#5 -','D5 - - - - - - -','B4 - D5 - G5 - F#5 -','E5 - D5 - B4 - D5 -','A4 - D5 - F#5 - A5 -','E5 - - - - - - -','B5 - A5 - F#5 - D5 -','G5 - F#5 - E5 - B4 -','A4 - D5 - E5 - C#5 -','D5 - - - - - - -'],Mc=['F#5 - F#5 - A5 - A5 -','B5 - B5 - G5 - - -','F#5 - F#5 - B5 - B5 -','D6 - - - C#6 - - -','F#6 - D6 - A5 - A5 -','D6 - B5 - B5 - G5 -','E5 - A5 - C#6 - A5 -','F#5 - - - A5 - - -','G5 - B5 - D6 - D6 -','B5 - B5 - G5 - B5 -','F#5 - A5 - D6 - F#6 -','C#6 - - - A5 - - -','D6 - D6 - D6 - B5 -','B5 - D6 - B5 - G5 -','E5 - A5 - C#6 - A5 -','A5 - - - F#5 - - -'];
  const X={D:['D3','A3','F#4'],G:['G2','D3','B3'],b:['B2','F#3','D4'],A:['A2','E3','C#4'],e:['E3','B3','G4']},Mh=['D','G','b','A','D','G','A','D','G','e','D','A','b','G','A','D'].map(z=>X[z]);
  const H=[...Ah,...g1h,...g2h,...Mh],rn=([r,f,t])=>[r,f,R(r,1),f,t,f,R(r,1),f].join(' '),bs=([r])=>{const o=R(r,-1);return o+' . '+o+' '+o+' . '+o+' '+r+' '+o},pn=([r,f,t])=>[R(r,1),t,R(f,1),t,R(r,2),R(f,1),R(t,1),R(f,1)].join(' '),n8=(s,n)=>Array(n).fill(s);
  SONGS.nmEpF=mkSong({bpm:330,loop:1,ch:[
    {w:'sawtooth',v:.075,dist:1,t:j([...A1.map(x=>R(x,-1)),...g1h.map(([r,f])=>r+' '+r+' . '+r+' '+f+' . '+r+' .'),...g2h.map(([r,f])=>r+' '+r+' . '+r+' '+f+' . '+r+' .'),...Mh.map(([r,f])=>r+' - - - '+f+' - - -')])},
    {w:'str',v:.06,t:j([...A1.map((x,i)=>i<4?q:R(x,1)),...g1,...g2,...M])},{w:'str',v:.048,t:j([...A1.map(()=>q),...g1h.map(rn),...g2h.map(rn),...Mc])},
    {w:'square',v:.05,t:j([...A1.map(()=>q),...g1.map(x=>R(x,0)),...g2,...M])},
    {w:'trut',v:.075,t:j([...A1.map((x,i)=>i%4===3?'A4 - - - - - - -':q),...n8(q,8),...g2.map(x=>R(x,-1)),...M.map(x=>R(x,-1))])},
    {w:'cho',v:.085,t:j([...Ah.map(z=>z[2]+' - - - - - - -'),...g1h.map(z=>z[2]+' - - - - - - -'),...g2h.map(z=>z[2]+' - - - - - - -'),...M])},
    {w:'pno',v:.1,t:j(H.map(pn))},{w:'triangle',v:.46,t:j(H.map(bs))},
    {d:1,v:.66,t:j([...n8('T . . T . . K .',3),'T . T . K K K K',...n8('T . K . T K . K',3),'K K K K T T Y .',...n8('T . K . T . K K',7),'K K K K K K K K',...n8('T K . K T K . K',7),'T T T T T T Y .',...n8('T . K K T . K K',7),'T . T . K K Y .',...n8('T K K K T K K K',7),'T . . . Y . . .'])},
    {d:1,v:.42,t:'. . s . . . s .'},{d:1,v:.17,t:'h h h h h h h h'}]});
  SONGS.nmEpD=mkSong({bpm:264,loop:1,ch:[{w:'cho',v:.11,t:j(M)},{w:'str',v:.055,t:j(Mc)},{w:'trut',v:.07,t:j(M.map(x=>R(x,-1)))},{w:'pno',v:.11,t:j(Mh.map(pn))},{w:'triangle',v:.44,t:j(Mh.map(([r,f])=>R(r,-1)+' - - - '+r+' - '+f+' -'))},{d:1,v:.5,t:j([...n8('T . . K T . K .',7),'T . T . K K Y .'])},{d:1,v:.26,t:'. . j . . . j .'}]})})();

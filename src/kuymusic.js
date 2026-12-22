/* ============================================================
   Dec 19 (Brandon): "the battle music is the same as Kewün. Let's make new battle music for this game."
   Kuyfi Mapu's own battle music:
     kyBattle   the ordinary fight: 6/8, on the kultrun's long-short step, in D dorian; a square lead over a trutruka drone, pifilka at the turns
     kyBattle2  the same tune a fourth higher and a little faster, for Walüng, Rimü and Ellkachi Mapu
     kyBoss     the great wekufü: 4/4, heavy, in E phrygian; a sawtooth ostinato, trutruka calls, pifilka answers
   Kewün's battle and boss songs stay for Kewün's own places; future Santiago and the tower keep their own music.
   ============================================================ */
(function(){
  const rep=(s,n)=>Array(n).fill(s).join(' | '),j=a=>a.join(' | ');
  const ST=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],FL={Db:'C#',Eb:'D#',Gb:'F#',Ab:'G#',Bb:'A#'};
  const tr=(t,k)=>t.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>{n=FL[n]||n;const v=ST.indexOf(n)+12*(+o)+k;return ST[((v%12)+12)%12]+Math.floor(v/12)});
  /* ---- the ordinary fight ---- */
  const lead=j(['D5 - F5 A5 - G5','A5 - - F5 E5 D5','C5 - E5 G5 - F5','E5 - - D5 C5 A4','D5 - F5 A5 - C6','B5 - A5 G5 - A5','F5 - E5 D5 - C5','D5 - - - - .',
                'A5 - A5 C6 - A5','G5 - F5 E5 - G5','F5 - F5 A5 - F5','E5 - D5 C5 - E5','D5 - F5 A5 - D6','C6 - B5 A5 - G5','A5 - F5 E5 - C5','D5 - - D5 - .']);
  const b=(r,f)=>r+'2 . '+r+'2 '+r+'3 . '+f+'2';
  const bass=j([b('D','A'),b('D','A'),b('C','G'),b('A','E'),b('D','A'),b('G','D'),b('C','G'),b('D','A'),b('F','C'),b('C','G'),b('D','A'),b('A','E'),b('D','A'),b('G','D'),b('A','E'),b('D','A')]);
  const horn=j(['D3 - - - - -','D3 - - A3 - -','C3 - - - - -','A2 - - - - -','D3 - - - - -','G3 - - - - -','C3 - - G3 - -','D3 - - - - -',
                'F3 - - - - -','C3 - - - - -','D3 - - - - -','A2 - - E3 - -','D3 - - - - -','G3 - - - - -','A3 - - - - -','D3 - - D4 - -']);
  const arp=j(['D4 . A4 D4 . A4','D4 . A4 D4 . A4','C4 . G4 C4 . G4','A3 . E4 A3 . E4','D4 . A4 D4 . A4','G3 . D4 G3 . D4','C4 . G4 C4 . G4','D4 . A4 D4 . A4']);
  const dr=j([rep('k . h k h h',3),'k . h k s s',rep('k . h k h h',3),'k k s k s s']),pif=j([rep('. . . . . .',3),'. . . . p .',rep('. . . . . .',3),'. . . p . p']);
  const mkB=(k,bpm)=>mkSong({bpm,loop:1,ch:[{w:'square',v:.105,t:tr(lead,k)},{w:'triangle',v:.5,t:tr(bass,k)},{w:'trut',v:.07,t:tr(horn,k)},{w:'square',v:.035,t:tr(arp,k)},{d:1,v:.5,t:dr},{d:1,v:.5,t:pif}]});
  SONGS.kyBattle=mkB(0,150);SONGS.kyBattle2=mkB(5,158);
  /* ---- the great wekufü ---- */
  const bl=j(['E5 - - F5 E5 - D5 -','E5 - G5 - F5 - E5 -','A5 - - G5 F5 - E5 -','F5 - E5 - D5 - - -','E5 - - F5 G5 - A5 -','B5 - A5 - G5 - F5 -','E5 - G5 - B5 - C6 -','B5 - - - E5 - - -',
              'E6 - - D6 C6 - B5 -','C6 - B5 - A5 - G5 -','A5 - - B5 C6 - A5 -','G5 - F5 - E5 - - -','F5 - - E5 D5 - F5 -','E5 - D5 - C5 - B4 -','C5 - E5 - G5 - B5 -','E5 - - - E5 - . .']);
  const o=(r,n1,n2)=>r+' '+r+' '+n1+' '+r+' '+r+' '+n2+' '+r+' '+n1;
  const bb=j([o('E2','F2','G2'),o('E2','F2','G2'),o('A1','B1','C2'),o('D2','E2','F2'),o('E2','F2','G2'),o('G1','A1','B1'),o('C2','D2','E2'),'B1 B1 C2 B1 B1 D2 F#2 B2',
              o('E2','F2','G2'),o('C2','D2','E2'),o('A1','B1','C2'),o('E2','F2','G2'),o('D2','E2','F2'),o('A1','B1','C2'),o('C2','D2','E2'),'E2 E2 F2 E2 B1 B1 D2 E2']);
  const sub=j(['E3 - - - E3 - - -','E3 - - - E3 - - -','A2 - - - A2 - - -','D3 - - - D3 - - -','E3 - - - E3 - - -','G2 - - - G2 - - -','C3 - - - C3 - - -','B2 - - - B2 - - -',
               'E3 - - - E3 - - -','C3 - - - C3 - - -','A2 - - - A2 - - -','E3 - - - E3 - - -','D3 - - - D3 - - -','A2 - - - A2 - - -','C3 - - - C3 - - -','E3 - - - E3 - - -']);
  const call=j(['E3 - - - - - B3 -','. . . . . . . .','A3 - - - - - E3 -','. . . . . . . .','E3 - - - - - B3 -','G3 - - - - - - -','C4 - - - - - - -','B3 - - - - - - -',
                'E4 - - - - - - -','. . . . . . . .','A3 - - - - - - -','E3 - - - - - - -','D3 - - - - - A3 -','. . . . . . . .','C4 - - - - - - -','E3 - - - E3 - - -']);
  const bd=j([rep('k . k s k k s .',3),'k . k s k s s s',rep('k . k s k k s .',3),'k k s s k s s s']),bh=rep('h . h h h . h h',8),bp=j([rep('. . . . . . . .',3),'. . . . . . p .',rep('. . . . . . . .',3),'. . . . p . p .']);
  SONGS.kyBoss=mkSong({bpm:172,loop:1,ch:[{w:'square',v:.11,t:bl},{w:'sawtooth',v:.065,t:bb},{w:'triangle',v:.42,t:sub},{w:'trut',v:.085,t:call},{d:1,v:.6,t:bd},{d:1,v:.2,t:bh},{d:1,v:.5,t:bp}]});
  for(const [r,bt] of [['pukem','kyBattle'],['pewun','kyBattle'],['kpres','kyBattle'],['deep','kyBattle'],['kuyfi2','kyBattle'],['walung','kyBattle2'],['rimu','kyBattle2'],['eddy','kyBattle2']])
    SONGSET[r]=Object.assign({},SONGSET[r]||{},{battle:bt,boss:'kyBoss'});
})();

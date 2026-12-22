/* Dec 20 (Brandon): "When in the Kallfüray scene, when she is changing after the fight, the music is too pleasant. It needs to be
   intense and indicate danger and loss." Her own song, kzLoss, from the moment the fog stops coming apart and turns to stone and
   tower, through the truth told beside the fire, until the journey home takes over.
   C minor, slow and heavy (88 bpm): a distorted ostinato that keeps stumbling up a half step, the trutruka sounding like an alarm on
   the low notes, a semitone rub trembling above (the fifth and the minor sixth of each chord), and a lament falling from high up,
   through the Neapolitan D♭ (the "loss" chord) and the diminished seventh. The kultrun beats like a heart. */
(function(){
  const j=a=>a.join(' | ');
  const prog=['C','C','G#','G#','F','F','G','G','C','C#','G#','B','C','C#','G','G'];
  const up={C:'C#',G:'G#','G#':'A',F:'F#','C#':'D',B:'C'},oct={C:2,G:1,'G#':1,F:2,'C#':2,B:1};
  const ost=j(prog.map((r,i)=>{const o=oct[r],u=up[r];const uo=(r==='B'?o+1:o);return i%4===3?r+o+' '+r+o+' '+u+uo+' '+r+o+' '+u+uo+' '+r+o+' '+u+uo+' '+u+uo:r+o+' '+r+o+' . '+r+o+' '+r+o+' . '+u+uo+' .'}));
  const low=j(prog.map(r=>r+(oct[r])+' - - - - - - -'));
  const horn=j(['C3 - - - - - - -','. . . . . . . .','G#2 - - - - - - -','. . . . . . . .','F2 - - - - - - -','. . . . . . . .','G2 - - - C#3 - - -','G2 - - - - - - -',
                'C3 - - - - - - -','C#3 - - - - - - -','G#2 - - - - - - -','B2 - - - - - - -','C3 - - - - - - -','C#3 - - - - - - -','G2 - - - C#3 - - -','G2 - - - G2 - - -']);
  const rub={C:['G4','G#4'],'G#':['D#4','E4'],F:['C4','C#4'],G:['D4','D#4'],'C#':['G#4','A4'],B:['F4','F#4']};
  const trem=j(prog.map((r,i)=>i<2?'. . . . . . . .':Array(4).fill(rub[r].join(' ')).join(' ')));
  const lead=j(['G5 - - - - - G#5 G5','F5 - - - D#5 - D5 -','D#5 - - - - - D5 C5','C5 - - - . . . .','F5 - - - G#5 - G5 F5','D#5 - D5 - C5 - - -','B4 - - - D5 - F5 -','G#5 - - - G5 - - -',
                'C6 - - - B5 - C6 -','C#6 - - - C6 - G#5 -','G#5 - G5 - F5 - D#5 -','D5 - - - F5 - G#5 -','G5 - - - - - G#5 G5','F5 - - - C#5 - C5 -','B4 - - - D5 - F5 -','G5 - - - - - - -']);
  const dr=j(['k . . k s . . .','k . . k s . . .','k . . k s . k .','k . k k s s s s','k . . k s . . h','k . . k s . . h','k . . k s . k .','k . k k s s s s',
              'k . h k s . h .','k . h k s . h .','k . h k s . k h','k k s k s s s s','k . h k s . h .','k . h k s . h .','k k s k k s k s','k k k k s s s s']);
  SONGS.kzLoss=mkSong({bpm:88,loop:1,ch:[
    {w:'sawtooth',v:.085,dist:1,soft:1,t:ost},
    {w:'triangle',v:.42,t:low},
    {w:'trut',v:.09,t:horn},
    {w:'square',v:.03,t:trem},
    {w:'triangle',v:.26,t:lead},
    {d:1,v:.62,t:dr}]});
})();
/* when the fog becomes the tower (the second time it is beaten), and through what you learn beside the fire */
{const _v=victory;victory=function(){if(B&&B.o&&B.o.lgOath&&(B.lgN||0)===1){try{playSong('kzLoss')}catch(e){}}return _v.apply(this,arguments)}}
{const _eb=endBattle;endBattle=function(how){if(how==='story'&&B&&B.o&&B.o.lgOath){const keep=typeof AU!=='undefined'?AU.name:null;const r=_eb.apply(this,arguments);
    try{if(keep==='kzLoss')playSong('kzLoss')}catch(e){}return r}return _eb.apply(this,arguments)}}

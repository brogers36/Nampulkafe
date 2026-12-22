/* ============================================================
   The tower's music (Dec 12): Petu Mongeleiñ's battle song, played as metal.
   The tune, the bass line, the kultrun's stroke, the trutruka's call and the pifilka's two breaths are that song's own
   (its 12-step bars, E minor: E E D B A G D E). What is new is around them: two guitars through the heavy amp
   (a gallop on the root, fifths over it), the tune itself through the same amp, and a drum kit under the kultrun.
   - kxMetal: the five floors and their ordinary fights (the song does not restart when a fight begins)
   - kxMetalBoss: the tower's parts have a song of their own (below)
   Less distortion than the first version (Brandon): the guitars go through the gentler amp, the tune through the light one.
   ============================================================ */
{const R=['E2','E2','D3','B2','A2','G2','D3','E2'],F5={E2:'B2',D3:'A3',B2:'F#3',A2:'E3',G2:'D3'};
  const bars=f=>R.map((r,i)=>f(r,i)).join(' | ');
  const TUNE='G5 - - B5 B5 - B5 - - - - - | D6 - B5 - G5 - E5 - - - - - | G5 - - B5 D6 - A5 - - A5 - - | D6 - B5 - G5 - E5 - - - - - | G5 - - A5 D6 - D6 - - - - - | D6 - B5 - G5 - E5 - - - - - | E5 - - B5 A5 - B5 - - D6 - - | D6 - B5 - G5 - E5 - - - - -';
  const LOW={G5:'E5',B5:'G5',D6:'B5',A5:'F#5',E5:'C5'},THIRDS=TUNE.split(' ').map(t=>LOW[t]||t).join(' ');
  const REST=bars(()=>'. . . . . . . . . . . .');
  const BASS='E2 - - - E2 - E2 - - - E2 - | E2 - - - E2 - E2 - - - E2 - | D3 - - - D3 - D3 - - - D3 - | B2 - B2 B2 - F#3 B2 F#3 B2 F#3 B2 F#3 | A2 - - - A2 - A2 - - - A2 - | G2 - - - G2 - G2 - - - G2 - | D3 - - - D3 - D3 - - - D3 - | E2 - E2 E2 - B2 E2 B2 E2 B2 E2 B2';
  const TRUT='E4 - - - - - B3 - - - - - | E4 - - - - - B3 - - - - - | . . . . . . . . . . . . | . . . . . . . . . . . . | E4 - - - - - B3 - - - - - | . . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . .';
  const KUL='K . . . u . K . . . u . | K . . . u . K . . . u . | K . . . u . K . . . u . | K . u K . u K u K u K u | K . . . u . K . . . u . | K . . . u . K . . . u . | K . . . u . K . . . u . | K . u K . u K u K u K u';
  const PIF='. . . . . . . . . . . . | p p . . . . p p . . . . | . . . . . . . . . . . . | p p . . . . p p . . . . | p p . . . . p p . . . . | p p . . . . p p . . . . | p p . . . . p p . . . . | . . . . . . p p . . . .';
  const turn=i=>i===3||i===7;                                    // the fourth bar of each half turns the corner
  const lift=r=>({B2:'C3 F3',E2:'F2 A#2'})[r];                   // the half-step climb out of the turn
  const gallop=bars((r,i)=>turn(i)?Array(10).fill(r).join(' ')+' '+lift(r):[r,'.',r,r,'.',r,r,'.',r,r,'.',r].join(' '));
  const chug=bars((r,i)=>turn(i)?Array(10).fill(r).join(' ')+' '+lift(r):Array(12).fill(r).join(' '));
  const held=bars(r=>{const f=F5[r];return f+' - - - - . '+f+' - - - - .'});
  const stab=bars(r=>{const f=F5[r];return f+' - . '+f+' - . '+f+' - . '+f+' - .'});
  const KIT='k h k s h k k h k s h k',KIT2='k k k s k k k k k s k k',FILL='k k s s k k s s s s s s';
  const kit=k=>bars((r,i)=>turn(i)?FILL:k);
  const CR='c . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . . | c . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . . | . . . . . . . . . . . .';
  const two=(a,b)=>a+' | '+b;
  /* Dec 13: "the music glitches on the tower climb". Nothing restarts it (checked), so the likely cause is weight: this song
     was starting about seventy sounds a second while the climb's drawing kept the phone busy. Lighter now: one string per guitar
     (no doubled, detuned second one), no second lead, the crash folded into the kit, hats on the off-beats only, and Petu's own tempo. */
  const KITL='k . k s . k k . k s . k',KITL2='k k . s k k k . k s k k',kitc=k=>bars((r,i)=>turn(i)?FILL:(i%4===0?'c'+k.slice(1):k));
  SONGS.kxMetal=mkSong({bpm:200,loop:1,ch:[
    {w:'sawtooth',v:.09,dist:2,soft:1,t:two(gallop,chug)},
    {w:'sawtooth',v:.055,dist:2,soft:1,t:two(held,stab)},
    {w:'square',v:.075,dist:1,soft:1,t:TUNE},
    {w:'triangle',v:.55,t:BASS},
    {w:'trut',v:.085,t:TRUT},
    {d:1,v:.5,t:PIF},
    {d:1,v:.95,kul:1,lite:1,t:KUL},
    {d:1,v:.5,t:two(kitc(KITL),kitc(KITL2))}]})}
/* The tower's parts (the coils, the hands, the vent, a sphere, the crown): a song of their own, not Petu Mongeleiñ's.
   Slower and lower, in E with the flat second and the tritone (E F A#): a stalking riff, a bell that tolls the tritone,
   a slow middle where the guitars hold and a horn drones under a shivering lead, then the riff back with both feet on the kick.
   Sixteen bars of eight steps. The kultrun still marks each bar. */
{const j=a=>a.join(' | '),R4=j(Array(4).fill('. . . . . . . .'));
  const RA=['E2 E2 . E2 F2 . E2 E2','E2 E2 . E2 A#2 - A2 .','E2 E2 . E2 F2 . E2 E2','G2 - F#2 - F2 - B1 C2'];
  const RA5=['B2 B2 . B2 C3 . B2 B2','B2 B2 . B2 E3 - D#3 .','B2 B2 . B2 C3 . B2 B2','D3 - C#3 - C3 - F#2 G2'];
  const RB=['E2 - - - - - E2 E2','F2 - - - - - F2 F2','A#1 - - - - - A#1 A#1','B1 - - - C2 - D#2 -'];
  const RB5=['B2 - - - - - B2 B2','C3 - - - - - C3 C3','E2 - - - - - E2 E2','F#2 - - - G2 - A#2 -'];
  const LA='E5 - - - F5 - E5 - | D#5 - - - B4 - - - | E5 - - - F5 - G#5 - | A5 - G#5 - F5 - D#5 -';
  const LA8='E6 - - - F6 - E6 - | D#6 - - - B5 - - - | E6 - - - F6 - G#6 - | A6 - G#6 - F6 - D#6 -';
  const LB='B5 B5 B5 B5 C6 C6 B5 B5 | C6 C6 C6 C6 D#6 D#6 C6 C6 | A#5 A#5 A#5 A#5 B5 B5 A#5 A#5 | B5 - - - D#6 - F#6 -';
  const DA='k . k h s . k h | k k . h s . k k | k . k h s . k h | k k s k s s s s';
  const DB='k . . . s . . . | k . . k s . . . | k . . . s . . k | k . k . s s s s';
  const DC='k k k k s k k k | k k k k s k k k | k k k k s k k k | k k s s s s s s';
  const CR4='c . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . .';
  SONGS.kxMetalBoss=mkSong({bpm:176,loop:1,ch:[
    {w:'sawtooth',v:.095,dist:2,soft:1,t:j([j(RA),j(RA),j(RB),j(RA)])},
    {w:'sawtooth',v:.06,dist:2,soft:1,t:j([j(RA5),j(RA5),j(RB5),j(RA5)])},
    {w:'triangle',v:.55,t:j([j(RA),j(RA),j(RB),j(RA)])},
    {w:'square',v:.07,dist:1,soft:1,t:j([R4,LA,LB,LA8])},
    {w:'square',v:.035,t:j([R4,R4,R4,LA])},
    {w:'sine',v:.075,t:'E6 - - - . . . . | . . . . . . . . | A#5 - - - . . . . | . . . . . . . .'},
    {w:'trut',v:.09,t:j([R4,R4,'E3 - - - - - - - | F3 - - - - - - - | E3 - - - - - - - | B2 - - - - - - -',R4])},
    {d:1,v:.9,kul:1,lite:1,t:'K . . . . . u .'},
    {d:1,v:.52,t:j([DA,DA,DB,DC])},
    {d:1,v:.42,t:CR4}]})}
for(const id of ['kx1','kx2','kx3','kx4','kx5'])if(MAPS[id])MAPS[id].song='kxMetal';
{const _sb=startBattle;startBattle=function(party,o){
  if(/^kx[1-5]$/.test(CUR)&&!(o&&o.song))o=Object.assign({},o,{song:o&&o.boss?'kxMetalBoss':'kxMetal'});
  return _sb.call(this,party,o)}}

/* Dec 16 (Brandon: "take the victory music out of all the battles in the tower except the final battle; it sounds better with the
   continuous level music"): won on the tower, the floor's song simply goes on (after a part's own song, the floor's comes back);
   only the crown, the last battle, keeps its fanfare */
{const _ps=playSong;playSong=function(n){
  if((n==='win'||n==='winS')&&typeof CUR!=='undefined'&&/^kx[1-5]$/.test(CUR)&&typeof B!=='undefined'&&B&&B.en&&!B.en.some(e=>e.t==='tw_crown'))return _ps.call(this,mapSong());
  return _ps.apply(this,arguments)}}

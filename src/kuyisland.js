/* ============================================================
   KUYFI MONGELECHI WAPI, "the ancient living island" (Dec 18, Brandon names it). The island of Kewün where the tower fight took place
   was itself made by Ngoymalchefe: a giant that sleeps in the sea with the land on its back. Once every secret boss of
   Kuyfi is beaten (ky_sb1..ky_sb14), the fisher of Lafken rüpü has seen it move; he lends you his wampo.
   - Getting there: in today's time, talk to the fisher. From the old time, any kütral offers the trip (the fire shows
     you today's sea for a while; afterwards you wake by that same fire).
   - The crossing (kySeaRun): a minute at sea in the wampo, dodging what the island throws (stones that fall where their
     shadow grows, walls of water with one gap, whirlpools that pull, drifting logs). A blow costs a sixth of your life;
     at none, the sea throws you back to the shore. What you lose at sea you take into the fight.
   - The fight: from the wampo, small against it. Hard, like the old Weapons: its stone crust takes three quarters of
     every blow until trafo- breaks it (and it closes again); every few rounds it rears up to throw the sea at you, and
     küpakil- ("don't come!") stops the wave; it drinks the sea to heal unless the sun (antüpe) is out; below half it
     rages. Bring life, food and medicine, and the words.
   - The reward: the weather word «Fütrake rew», the giant waves: «fütra rewrewngepe», que haya muchas olas grandes.
   Brandon gave the name and the reward's forms. The island's Wewpin line and the wrong weather forms are for him to check
   (docs/review.md).
   ============================================================ */
const KY_ISL_SB=['ky_sb1','ky_sb2','ky_sb3','ky_sb4','ky_sb5','ky_sb6','ky_sb7','ky_sb8','ky_sb9','ky_sb10','ky_sb11','ky_sb12','ky_sb13','ky_sb14'];
const kyA=k=>{const T=typeof GEMI!=='undefined'&&GEMI.idl&&GEMI.idl[k];return T&&T.length&&T.every(i=>i&&i.complete&&i.naturalWidth)?T:null};   // Gemini's art for the island, when it has come (tools/kuyfi_island.py)
const kyIslOpen=F=>!!F&&KY_ISL_SB.every(f=>F[f]);
ET.ngoyisl={name:'Kuyfi Mongelechi Wapi',hp:520,atk:22,xp:900,gold:[400,400],boss:true,bs:300,secret:1,armor:1,spres:1};
if(typeof KY_HABIT!=='undefined')KY_HABIT.ngoyisl={r:'umawtu',pre:'Lafken mew ',es:'Suele dormir en el mar.',en:'It usually sleeps in the sea.'};
if(typeof KY_WP!=='undefined'&&typeof WP==='function')KY_WP.ngoyisl=WP('Kom ngoymaaimi.','Lo olvidarás todo.','You will forget everything.',
  'Ngoymalayan.','No voy a olvidar.','I will not forget.','Ngoymaan.','Voy a olvidar.','I will forget.','Ngoymalaimi.','No vas a olvidar.','You will not forget.');

/* ---------- the music: the crossing (driving, D phrygian) and the fight (slow, heavy, D minor) ---------- */
{const j=a=>a.join(' | '),rep=(s,n)=>Array(n).fill(s).join(' ');
  const B1=[['D2','D3'],['D#2','D#3'],['D2','D3'],['C2','C3']],bass=j(B1.map(([a,b])=>[a,a,b,a,b,a,a,b,a,a,b,a,b,a,b,b].join(' '))),
    lead=j(['D5 - F5 - D#5 - D5 - A4 - - - D5 F5 A5 -','D#5 - G5 - F5 - D#5 - A#4 - - - D#5 G5 A#5 -','D5 - F5 - D#5 - D5 - A4 - - - D5 D#5 F5 -','C5 - D#5 - G5 - C6 - A#5 - A5 - G5 - D#5 -']),
    lead2=j(['A5 - - - A#5 - A5 - F5 - D5 - F5 - A5 -','A#5 - - - C6 - A#5 - G5 - D#5 - G5 - A#5 -','A5 - - - A#5 - A5 - F5 - A5 - D6 - - -','C6 - A#5 - A5 - G5 - D#5 - G5 - C6 - - -']);
  SONGS.kySea=mkSong({bpm:264,loop:1,ch:[{w:'sawtooth',v:.09,t:j([bass,bass])},{w:'triangle',v:.22,t:j([lead,lead2])},{w:'sine',v:.06,t:j([rep('D3 - - - - - - - - - - - - - - -',4),rep('A3 - - - - - - - - - - - - - - -',4)])},
    {d:1,v:.55,t:rep('k . . k s . k . k . . k s . s .',8)},{d:1,v:.2,t:rep('h . h h h . h h h . h h h . h h',8)}]});
  {  /* Dec 18 (Brandon: "unique, intense battle music"): its own boss theme, D minor at 172: a driving octave bass, sixteenth-note
     arpeggios, a heroic lead in two halves (A: Dm Bb C A, B rising: Gm Dm Bb A), long pads, and the drums doubling in the B half */
  const RT={D:['D2','D3'],Bb:['A#1','A#2'],C:['C2','C3'],A:['A1','A2'],G:['G1','G2']},CH={D:['D4','F4','A4','D5'],Bb:['A#3','D4','F4','A#4'],C:['C4','E4','G4','C5'],A:['A3','C#4','E4','A4'],G:['G3','A#3','D4','G4']},PD={D:'D4',Bb:'A#3',C:'C4',A:'A3',G:'G3'};
  const PROG=['D','Bb','C','A','G','D','Bb','A'];
  const bass=j(PROG.map(r=>{const [a,b]=RT[r];return [a,a,b,a,a,b,a,a,a,a,b,a,a,b,a,b].join(' ')}));
  const arp=j(PROG.map(r=>rep(CH[r].join(' '),4)));
  const pad=j(PROG.map(r=>PD[r]+' '+rep('-',15)));
  const lead=j(['D5 - - - F5 - A5 - G5 - F5 - E5 - F5 -','D5 - - - A#4 - D5 - F5 - - - E5 - D5 -','C5 - - - E5 - G5 - C6 - A#5 - A5 - G5 -','A5 - - - - - G#5 - A5 - - - E5 - C#5 -',
    'A#5 - A5 - G5 - A5 - A#5 - - - A5 - G5 -','F5 - E5 - F5 - A5 - D6 - - - C6 - A#5 -','A#5 - - - A5 - G5 - F5 - G5 - A5 - A#5 -','C#6 - - - - - - - E6 - - - C#6 - A5 -']);
  const drA='k . h . s . h k k . h . s . h h',drB='k . k . s . k k k . k . s s s s';
  /* Dec 18 (Brandon: "make the music more sea shanty metal with the mapuche rhythms"): rebuilt on the game's kultrun cadence
     (audio.js kultrunize: each beat is six quick steps, the kultrun striking long-short on 1 and 5), which is also a sea shanty's
     6/8 jig. D Dorian. A verse (Dm C Dm A | Dm C Bb-A Dm) and a stomping chorus (F C Dm A | F C Bb-A Dm), all original. Layers:
     the tune on a distorted square lead, doubled by a trutruka in the chorus; two distorted saw guitars galloping da-da-da . da-da on
     root and fifth; a squeezebox drone holding each chord; a bass on the long-short; the kultrun, kaskawilla on 1 and 4, the shanty's
     stomp (kick on 1 and 3) and clap (2 and 4), a crash every two bars, the pifilka at the end of each half */
  {const NT=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],up=(n,k)=>{const m=/^([A-G]#?)(\d)$/.exec(n),v=NT.indexOf(m[1])+12*+m[2]+k;return NT[v%12]+Math.floor(v/12)};
  const seq=a=>a.map(([n,l])=>(n==='.'?'.':n)+' '+(n==='.'?rep('.',l-1):rep('-',l-1))).join(' ').replace(/\s+/g,' ').trim();
  const P=(...x)=>{const o=[];for(let k=0;k<x.length;k+=2)o.push([x[k],x[k+1]]);return o};
  const MEL=[ // sixteen bars of four beats (24 steps): the verse, then the chorus
    P('D5',4,'D5',2,'D5',4,'A4',2,'D5',4,'F5',2,'A5',6), P('G5',4,'F5',2,'E5',4,'C5',2,'E5',4,'G5',2,'C5',6),
    P('D5',4,'E5',2,'F5',4,'G5',2,'A5',4,'G5',2,'F5',4,'E5',2), P('E5',4,'C#5',2,'A4',6,'C#5',4,'E5',2,'A5',6),
    P('D6',4,'C6',2,'A5',4,'F5',2,'G5',4,'A5',2,'D5',6), P('E5',4,'G5',2,'C6',4,'B5',2,'A5',4,'G5',2,'E5',6),
    P('F5',4,'G5',2,'A#5',4,'A5',2,'G5',4,'F5',2,'E5',4,'C#5',2), P('D5',6,'A4',6,'D5',6,'.',6),
    P('A5',6,'A5',4,'A5',2,'C6',4,'A5',2,'F5',6), P('G5',6,'G5',4,'E5',2,'G5',4,'C6',2,'E5',6),
    P('F5',4,'A5',2,'D6',6,'C6',4,'A5',2,'F5',6), P('E5',4,'F5',2,'E5',4,'C#5',2,'A4',6,'E5',6),
    P('A5',6,'C6',4,'A5',2,'F5',4,'A5',2,'C6',6), P('D6',4,'C6',2,'B5',4,'G5',2,'E5',4,'G5',2,'C6',6),
    P('D6',4,'C6',2,'A#5',4,'A5',2,'G5',4,'E5',2,'C#5',6), P('D5',6,'A5',4,'F5',2,'D5',6,'.',6)];
  const lead=j(MEL.map(seq)),trut=j(MEL.map((b,k)=>k<8?rep('.',24):seq(b.map(([n,l])=>[n==='.'?'.':up(n,-12),l]))));
  // the chords, one per beat (Bb-A in bars 7 and 15)
  const CH=['Dm','C','Dm','A','Dm','C','BA','Dm','F','C','Dm','A','F','C','BA','Dm'],RO={Dm:'D2',C:'C2',A:'A1',F:'F2',B:'A#1'},FI={Dm:'A2',C:'G2',A:'E2',F:'C3',B:'F2'};
  const beatC=b=>{const c=CH[Math.floor(b/4)];return c==='BA'?(b%4<2?'B':'A'):c};
  const L=16*24,G=[0,1,2,4,5],tr=f=>{const o=[];for(let i=0;i<L;i++)o.push(f(i)||'.');return o.join(' ')};
  const gtr1=tr(i=>G.includes(i%6)?RO[beatC(Math.floor(i/6))]:null),gtr2=tr(i=>G.includes(i%6)?FI[beatC(Math.floor(i/6))]:null);
  const bass2=tr(i=>i%6===0?up(RO[beatC(Math.floor(i/6))],12)+' - - -':i%6===4?up(RO[beatC(Math.floor(i/6))],12)+' -':null).split(' ').slice(0,L).join(' ');
  const DR={Dm:['D4','F4','A4'],C:['C4','E4','G4'],A:['C#4','E4','A4'],F:['C4','F4','A4'],B:['D4','F4','A#4']};
  const box=k=>tr(i=>i%12===0?DR[beatC(Math.floor(i/6))][k]+' '+rep('-',11):null).split(' ').slice(0,L).join(' ');
  const drum=f=>tr(f);
  SONGS.kyIsl=mkSong({bpm:399,loop:1,ch:[
    /* Dec 18 (Brandon: "less distortion on the shanty music"): the guitars and the lead go through the light overdrive (dist 1)
       instead of the heavy amp, with no detuned double; the trutruka and the bass come a little forward */
    {w:'square',v:.055,dist:1,soft:1,t:lead},{w:'trut',v:.08,t:trut},
    {w:'sawtooth',v:.075,dist:1,soft:1,t:gtr1},{w:'sawtooth',v:.05,dist:1,soft:1,t:gtr2},
    {w:'triangle',v:.46,t:bass2},{w:'sawtooth',v:.016,t:box(0)},{w:'sawtooth',v:.014,t:box(2)},
    {d:1,v:1.2,kul:1,lite:1,t:drum(i=>i%6===0?'K':i%6===4?'u':null)},{d:1,v:.5,lite:1,t:drum(i=>i%6===0||i%6===3?'j':null)},
    {d:1,v:.5,t:drum(i=>i%24===0||i%24===12?'k':i%24===6||i%24===18?'s':(Math.floor(i/192)===1&&(i%6===1||i%6===2))?'k':null)},
    {d:1,v:.5,t:drum(i=>i%48===0?'c':null)},{d:1,v:.22,t:drum(i=>i%2?'h':null)},{d:1,v:.5,t:drum(i=>(i%192===188||i%192===190)?'p':null)}]});
  }
  }
  for(const n of ['kySea'])for(const c of SONGS[n].ch)c.v=Math.min(.9,c.v*2.3)}

/* ---------- getting there ---------- */
{const f0=typeof KQM!=='undefined'?KQM.kp_fisher:null;if(typeof KQM!=='undefined')KQM.kp_fisher=F=>(kyIslOpen(F)&&!F.ky_isl_won)||!!(f0&&f0(F))}
{const _ft=kpFisherTalk;kpFisherTalk=function(){const F=S.flags;if(!kyIslOpen(F))return _ft.apply(this,arguments);
  if(F.ky_isl_won)return say([L('Challwafe','Lafken mew müley ngoyman.','En el mar hay olvido.','There is forgetting on the sea.'),N('«Desde aquella tarde el mar está quieto», dice el pescador. «La isla se volvió a dormir. Gracias.»','"Since that afternoon the sea has been still," says the fisher. "The island has gone back to sleep. Thank you."')]);
  kyIslOffer()}}
function kyIslOffer(fromPast){const F=S.flags,en=S.gloss==='en',first=!F.ky_isl_seen;F.ky_isl_seen=1;persist();
  const back=()=>{if(F.ky_isl_trip)kyIslHome()};
  say((first?[L('Challwafe','Lafken mew müley ngoyman.','En el mar hay olvido.','There is forgetting on the sea.'),
      N('«Anoche la isla del olvido se movió», dice el pescador, sin mirarte. «No es una isla. Tiene ojos. Respira bajo el agua, y con cada respiro sube la marea.»','"Last night the island of forgetting moved," says the fisher, without looking at you. "It is not an island. It has eyes. It breathes under the water, and with every breath the tide comes up."'),
      N('«Ngoymalchefe la hizo, hace mucho: le puso la tierra en la espalda para esconder lo que robaba. Ahora que despertaste a tantos grandes, ella también despierta.»','"Ngoymalchefe made it, long ago: it put the land on its back to hide what it stole. Now that you have woken so many great ones, it is waking too."'),
      N('«Si vas, vas en mi wampo. Será la pelea más dura de tu vida: lleva toda tu fuerza, comida y lawen, y tus palabras.»','"If you go, you go in my wampo. It will be the hardest fight of your life: take all your strength, food and lawen, and your words."')]
    :[N('El pescador te señala el wampo en la orilla. Al fondo, en el mar gris, la isla respira.','The fisher points to the wampo on the shore. Far out on the grey sea, the island breathes.')]),
    ()=>choose({m:'Wampo',es:'¿Sales al mar? (vida '+S.hp+'/'+maxHP()+')',en:'Do you go out to sea? (life '+S.hp+'/'+maxHP()+')'},
      [{m:en?'Get in the wampo':'Subir al wampo',g:en?'a minute at sea, then the island':'un minuto en el mar, y luego la isla',v:'go'}].concat(F.ky_isl_crossed?[{m:en?'Row the way you know':'Remar por el camino que ya conoces',g:en?'no crossing: straight to the island, with the life you have':'sin la travesía: directo a la isla, con la vida que tienes',v:'fast'}]:[]).concat([{m:en?'Not yet':'Todavía no',g:en?'get ready first':'prepararse antes',v:'x'}]),
      v=>{if(v==='fast')return kyIslFight();if(v!=='go')return back();kySeaRun(r=>{if(r.won){F.ky_isl_crossed=1;persist();KYARR.on=1;return setTimeout(kyIslFight,300)}
        loadMap('kp_rupu',5,4,true);say([N('El mar te devuelve a la orilla, empapado y sin fuerzas. El pescador te ayuda a sacar el wampo del agua.','The sea throws you back to the shore, soaked and spent. The fisher helps you pull the wampo out of the water.'),
          N('«Descansa», dice. «La isla no se va a ir.»','"Rest," he says. "The island is not going anywhere."')],()=>{S.hp=maxHP();persist();back()})})},true))}
/* from the old time: a kütral shows today's sea (only once the island is awake, and until it is beaten) */
{const _wo=kyfWarpOpts;kyfWarpOpts=function(){const o=_wo.apply(this,arguments),F=S.flags||{},m=MAPS[CUR];
  if(kyIslOpen(F)&&!F.ky_isl_won&&m&&m.era==='past'&&m.region!=='kuyfi2')o.push({m:'Lafken rüpü · fewla',g:S.gloss==='en'?'the fire shows you today\'s sea: the island is moving':'el fuego te muestra el mar de hoy: la isla se mueve',v:'isl'});return o}}
{const _wl=window.kyfWarpLand;window.kyfWarpLand=function(v){if(v==='isl')return kyIslTrip();return _wl?_wl.apply(this,arguments):loadMap(v[0],v[1],v[2])}}
function kyIslTrip(byCall){const F=S.flags;F.ky_isl_trip={map:CUR,x:P.x,y:P.y};persist();
  loadMap('kp_rupu',5,4,true);P.dir='up';
  setTimeout(()=>say([byCall?N('El remolino te suelta en la arena mojada. Es Lafken rüpü, la de hoy: el viento salado, el pescador junto a su wampo, y a lo lejos, en el mar gris, algo enorme que respira.','The whirl lets you go on the wet sand. It is Lafken rüpü, today\'s: the salt wind, the fisher beside his wampo, and far out on the grey sea, something enormous breathing.'):N('El humo del kütral se abre como una ventana. Al otro lado está el camino del mar, el de hoy, con su viento salado. Cruzas.','The smoke of the kütral opens like a window. On the other side is the sea road, today\'s, with its salt wind. You step through.')],()=>kyIslOffer(true)),400)}
function kyIslHome(){const F=S.flags,r=F.ky_isl_trip;if(!r)return;delete F.ky_isl_trip;persist();
  say([N('El viento salado se apaga. Abres los ojos junto al kütral, en tu tiempo.','The salt wind dies away. You open your eyes by the kütral, in your own time.')],()=>{loadMap(r.map,r.x,r.y,true);persist()})}

/* ---------- the crossing's water (Dec 18, Brandon: "it looks like gliding over a painting"): the sea tile is drawn in thin
   horizontal bands, each pushed sideways by two travelling sine waves, so the swells roll and the water breathes; a second,
   smaller layer drifts across it at another speed; glints twinkle on the crests ---------- */
function kySeaLayer(c,im,W,H,t,ts,sp,drift,alpha,flip){const iw=im.naturalWidth,k=iw/ts,oy=(t*sp)%ts,ox=((t*drift)%ts+ts)%ts,B=3;c.save();c.globalAlpha=alpha;
  for(let y=0;y<H;y+=B){const sy=(((y-oy)%ts)+ts)%ts,dx=Math.sin((y+t*1.6)/19)*2.6+Math.sin((y*.6-t*.9)/7)*1.1+(flip?Math.sin(t/60)*6:0),h=Math.min(B,ts-sy);
    for(let x=-ts+((ox+dx)%ts);x<W;x+=ts){c.drawImage(im,0,sy*k,iw,h*k,Math.round(x),y,ts,h);if(h<B)c.drawImage(im,0,0,iw,(B-h)*k,Math.round(x),y+h,ts,B-h)}}
  c.restore()}
function kyGlints(c,W,H,t){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const ph=(t*.05+i*1.37)%6.283,a=Math.max(0,Math.sin(ph))**6;if(a<.05)continue;
  const x=(i*97+Math.floor(t/120)*31)%W,y=((i*53+t*1.1)%(H+10))-5;c.fillStyle='rgba(220,245,255,'+(a*.8).toFixed(2)+')';c.fillRect(Math.round(x),Math.round(y),a>.6?2:1,1)}c.restore()}
/* a wall of water: the strip drawn whole into its own canvas, rippled like the sea, the gap cut out with soft ends; a shadow runs
   in front of it and spray lifts off the crest */
const KYWALL={cv:null,c:null};
function kyWall(c,im,h,W,t){const hh=40,ww=hh*im.naturalWidth/im.naturalHeight,y=Math.round(h.y);
  if(!KYWALL.cv||KYWALL.cv.width!==W*2){const [cv,cc]=mk(W*2,hh*2+8);KYWALL.cv=cv;KYWALL.c=cc}const q=KYWALL.c,cv=KYWALL.cv;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,cv.width,cv.height);q.scale(2,2);
  const ox=(t*.9)%ww;for(let yy=0;yy<hh;yy+=2){const dx=Math.sin((yy+t*2.2)/6)*1.6,sy=yy/hh*im.naturalHeight,sh=2/hh*im.naturalHeight;for(let x=-ww+ox+dx;x<W;x+=ww)q.drawImage(im,0,sy,im.naturalWidth,sh,x,yy+4,ww,2)}
  q.globalCompositeOperation='destination-out';const g=q.createLinearGradient(h.gx-14,0,h.gx+h.gw+14,0),f=14/(h.gw+28);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(f,'rgba(0,0,0,1)');g.addColorStop(1-f,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');
  q.fillStyle=g;q.fillRect(h.gx-14,0,h.gw+28,hh+8);
  // its top and bottom melt into the sea (no straight edges): the strip is a swell, not a band
  const v=q.createLinearGradient(0,0,0,hh+8);v.addColorStop(0,'rgba(0,0,0,1)');v.addColorStop(.3,'rgba(0,0,0,0)');v.addColorStop(.68,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=v;q.fillRect(0,0,W,hh+8);
  q.globalCompositeOperation='source-over';
  const sg=c.createLinearGradient(0,y+hh*.35,0,y+hh*.35+16);sg.addColorStop(0,'rgba(4,14,26,.45)');sg.addColorStop(1,'rgba(4,14,26,0)');c.fillStyle=sg;c.fillRect(0,y+hh*.35,h.gx,16);c.fillRect(h.gx+h.gw,y+hh*.35,W-h.gx-h.gw,16);
  for(let x=0;x<W;x+=4){const by=Math.round(Math.sin(x/37+t/26+h.gx)*4+Math.sin(x/13-t/15)*1.2);c.drawImage(cv,x*2,0,8,cv.height,x,y-hh/2-4+by,4,hh+8)}   // the crest bends and rolls along its length
  h.sp=h.sp||[];if(h.sp.length<40&&t%2===0)for(let k=0;k<3;k++){const x=Math.random()*W;if(x>h.gx-4&&x<h.gx+h.gw+4)continue;h.sp.push({x,y:-hh*.2+Math.random()*6,vy:-.3-Math.random()*.5,l:24})}
  c.save();c.globalCompositeOperation='lighter';for(const p of h.sp){p.l--;p.y+=p.vy;p.vy+=.03;c.fillStyle='rgba(230,248,255,'+(p.l/24*.7).toFixed(2)+')';c.fillRect(Math.round(p.x),Math.round(y+p.y),1,1)}c.restore();h.sp=h.sp.filter(p=>p.l>0)}
/* the wake: a V of foam behind the canoe that fades as it spreads */
/* Dec 18 (Brandon: "make the V shaped wake of the wampo look more realistic"): a Kelvin wake, drawn from where the canoe has been.
   Every frame the stern's place is remembered and then carried down the screen with the water (1.1 px a frame, the sea's own
   speed), so when you steer the wake bends behind you. From those places: two thin diverging crest lines (the arms, opening at
   about 19.5 degrees, each a bright crest with a darker trough beside it, wavering a little and fading with age), faint curved
   transverse crests between them, a churn of foam right behind the stern that spreads and dies out, and a small bow wave
   curling back from the bow on both sides. */
const KYWK={h:[],o:0};
function kyBow(c,x,y,t){const px=(X,Y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(X*2)/2,Math.round(Y*2)/2,w,h)},hs=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
  // the bow wave: a short broken curl of white from the bow, back along each side
  for(const side of [-1,1])for(let k=0;k<7;k++){const u=k/6,X=x+side*(2+u*7),Y=y-27+u*14+Math.sin(t*.3+k)*.3;if(hs(t>>2,k+side*9)<.2)continue;px(X,Y,1,1,'rgba(236,248,255,'+(.75-u*.45).toFixed(2)+')')}
}
function kyWake(c,x,y,t){const H=KYWK.h;for(const p of H)p.y+=1.1;KYWK.o--;H.unshift({x,y:y+25});if(H.length>120)H.length=120;
  /* Gemini's painted wake (art/kuyfi/wake.png), once it comes: hung from the stern, turned toward where the canoe came from
     (its last half second), and looping; then only the bow wave is drawn in code */
  /* the painted wake (art/kuyfi/wake.png) laid along the canoe's path like water would hold it: cut into thin rows, each row
     placed where the stern was when that water was churned (the row d pixels behind the stern is the water the canoe left
     d/1.1 frames ago, carried down by the sea since). Steer and the V bends and snakes behind you instead of swinging stiffly;
     go straight and it is the painted V as drawn. (Dec 18: Brandon, "it needs to bend and follow correct physics".) */
  const WK=kyA('wake');if(WK){const im=WK[Math.floor(t/7)%WK.length],w=56,h=w*im.naturalHeight/im.naturalWidth,iw=im.naturalWidth,ih=im.naturalHeight,R=2,ys=y+21;
    // older water has spread: its path is smoothed over more neighbours, so the trail softens into curves instead of steps
    const P=[];for(let d=0;d<=h+R;d+=R){const ai=Math.min(H.length-1,Math.round(d/1.1)),q=H[ai];if(!q){P.push([x,ys+d]);continue}
      const k=Math.min(8,Math.floor(ai/6));let sx=0,nn=0;for(let j=Math.max(0,ai-k);j<=Math.min(H.length-1,ai+k);j++){sx+=H[j].x;nn++}P.push([sx/nn,q.y-4])}
    for(let k=0;k*R<h;k++){const d=k*R,[cx,cy]=P[k],ny=P[k+1][1],sy=d/h*ih,sh=Math.min(ih-sy,R/h*ih);if(sh<=0)break;
      const top=Math.min(cy,ny),hh=Math.max(R,Math.abs(ny-cy))+.6;   // the row stretches to meet the next, so the water never tears
      c.drawImage(im,0,sy,iw,sh,cx-w/2,Math.round(top*2)/2,w,hh)}
    kyBow(c,x,y,t);return}
  const n=H.length,T=Math.tan(19.5*Math.PI/180)*1.1,px=(X,Y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(X*2)/2,Math.round(Y*2)/2,w,h)};
  // a steady hash, so each bit of foam keeps its shape as it drifts (no flicker)
  const hs=(a,k)=>{const v=Math.sin((a+KYWK.o)*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
  c.save();
  // the arms: broken crests of foam pixels, a darker trough on their outer side, feathering outward and fading
  for(const side of [-1,1])for(let a=3;a<n;a++){const q=H[a],sp=a*T+2.5+Math.sin(a*.5+t*.15)*.5,f=1-a/n;if(hs(a,side)<.4)continue;   // gaps: the crest breaks
    const X=q.x+side*sp,al=.6*f,wd=1+f;px(X+side*(wd+.5)-(side<0?1:0),q.y,1,1.5,'rgba(6,22,34,'+(.4*f).toFixed(3)+')');
    px(X-(side<0?wd:0),q.y,wd,1.5,'rgba(236,248,252,'+al.toFixed(3)+')');
    if(hs(a,side+5)>.4)px(X+side*(wd+1+hs(a,9)*3)-(side<0?1.5:0),q.y+.5,1.5,1,'rgba(220,240,248,'+(al*.55).toFixed(3)+')');   // spray thrown outward
    if(hs(a,side+7)>.5)px(X-side*(1+hs(a,11)*2)-(side<0?0:1),q.y+.5,1,1,'rgba(210,235,245,'+(al*.4).toFixed(3)+')')}   // and foam just inside
  // the transverse crests: shallow broken arcs between the arms, bowed back
  for(let a=10;a<n-4;a+=10){const q=H[a],sp=a*T+2.5,f=1-a/n;for(let k=-6;k<=6;k++){if(hs(a,k+20)<.35)continue;const u=k/7,X=q.x+u*sp*.9,Y=q.y+(1-u*u)*sp*.28;
    px(X,Y,1,.5,'rgba(220,240,248,'+(.3*f).toFixed(3)+')')}}
  // the churn: white water right behind the stern, bubbles and foam that widen and thin out
  for(let a=0;a<Math.min(n,46);a++){const q=H[a],f=1-a/46,wd=2.5+a*.25;for(let k=0;k<7;k++){if(hs(a,k+40)<.25)continue;
    const X=q.x+(hs(a,k+50)-.5)*2*wd,big=hs(a,k+60)>.7;px(X,q.y+k*.3,big?2:1,big?1.5:1,'rgba(230,244,250,'+((big?.7:.5)*f).toFixed(3)+')')}}
  kyBow(c,x,y,t);
  c.restore()}
/* ---------- the crossing: a minute at sea in the wampo ---------- */
function kySeaRun(done){KYWK.h=[];const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),W=LW,H=LH,en=S.gloss==='en';
  const ov=document.createElement('canvas');ov.width=W*2;ov.height=H*2;ov.id='kfov';
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;touch-action:none';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.scale(2,2);c.imageSmoothingEnabled=false;
  const bk=document.createElement('button');bk.textContent=en?'Back to shore':'Volver a la orilla';
  bk.style.cssText='position:fixed;right:14px;bottom:14px;z-index:9001;padding:8px 14px;font:600 14px sans-serif;color:#f3ead2;background:rgba(0,0,0,.55);border:1px solid rgba(243,234,210,.5);border-radius:6px;opacity:.7';document.body.appendChild(bk);
  if(typeof kyHidePanel==='function')kyHidePanel();
  const pm=mode;mode='kfpass';try{playSong('kySea')}catch(e){}
  const DUR=60*60,isl=typeof GEMI!=='undefined'&&GEMI.en&&GEMI.en.ngoyisl,hz=[],pops=[];let t=0,px=W/2,py=H-96,ptr=null,inv=0,hurtT=0,fin=false,hits=0,next=70,warn=null,spr=0;
  window.KYSEA={hz,get t(){return t}};const end=won=>{if(fin)return;fin=true;ov.remove();bk.remove();mode=pm==='kfpass'?'map':pm;for(const k in held)held[k]=0;done&&done({won,hits})};
  bk.onclick=e=>{e.stopPropagation();end(false)};
  ov.addEventListener('pointerdown',e=>{const b=ov.getBoundingClientRect();ptr={x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height};ov.setPointerCapture(e.pointerId)});
  ov.addEventListener('pointermove',e=>{if(!ptr)return;const b=ov.getBoundingClientRect();ptr={x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}});
  ov.addEventListener('pointerup',()=>{ptr=null});
  const hurt=()=>{if(inv)return;hits++;inv=50;hurtT=16;const d=Math.max(1,Math.round(maxHP()/6));S.hp=Math.max(0,S.hp-d);pops.push({x:px,y:py-18,l:45,s:'-'+d});try{sfx('bad')}catch(e){}
    if(S.hp<=0){S.hp=1;setTimeout(()=>end(false),400);fin=fin||false}};
  const hero=(()=>{try{const q=typeof kyOwFrames==='function'?kyOwFrames(heroLook()):null;return q&&q.up?q.up:null}catch(e){return null}})();
  function spawn(){const k=t/DUR,r=Math.random();
    if(r<.36){// a stone: its shadow grows where you are, then it falls
      hz.push({k:'stone',x:Math.max(16,Math.min(W-16,px+(Math.random()-.5)*60)),y:Math.max(40,Math.min(H-40,py+(Math.random()-.5)*30)),t:0,T:58-Math.round(k*14)})}
    else if(r<.62){// a wall of water across the sea, with one gap
      /* Dec 18 (Brandon: "areas that are impossible to avoid with consecutive walls of water"): a new wall comes only when there is
         time to reach its gap from the last one's. Both are timed to where you ride (the wampo moves 1.6 px a frame across); a wall
         that would arrive less than 80 frames after the last one becomes a whirlpool instead, and its gap is put no farther from
         the last gap than you can row in 55% of the time between them */
      const gw=64-Math.round(k*16),v=.7+k*.5,ry=H-62,T=(ry+14)/v;let lo=16,hi=W-16-gw;
      const prev=hz.filter(h=>h.k==='wall'&&!h.dead&&h.y<ry).sort((p,q)=>(ry-q.y)/q.v-(ry-p.y)/p.v)[0];
      if(prev){const dt=T-(ry-prev.y)/prev.v;if(dt<80){hz.push({k:'whirl',x:20+Math.random()*(W-40),y:-20,v:.45+k*.3,a:0});return}
        const reach=dt*1.6*.55,pc=prev.gx+prev.gw/2;lo=Math.max(lo,pc-reach-gw/2);hi=Math.min(hi,pc+reach-gw/2)}
      // and the gap does not open onto a whirlpool that reaches your row at the same moment
      const wh=hz.filter(h=>h.k==='whirl'&&!h.dead&&Math.abs((ry-h.y)/h.v-T)<45);let gx=lo+Math.random()*Math.max(0,hi-lo);
      for(let n=0;n<16&&wh.some(h=>h.x>gx-22&&h.x<gx+gw+22);n++)gx=lo+Math.random()*Math.max(0,hi-lo);
      hz.push({k:'wall',y:-14,gx,gw,v})}
    else if(r<.84){hz.push({k:'whirl',x:20+Math.random()*(W-40),y:-20,v:.45+k*.3,a:0})}
    else{hz.push({k:'log',x:-30,y:60+Math.random()*(H-120),vx:1+k*.8,len:34})}}
  function sea(){// the sea, rolling toward you; the island ahead grows out of the fog
    const ST=kyA('sea_tile');if(ST){kySeaLayer(c,ST[0],W,H,t,256,1.1,0,1,0);kySeaLayer(c,ST[0],W,H,t+977,190,.55,.35,.33,1);kyGlints(c,W,H,t);c.fillStyle='rgba(20,30,44,.25)';c.fillRect(0,0,W,46)}
    else{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a3a4a');g.addColorStop(.25,'#1c3a52');g.addColorStop(1,'#0c2236');c.fillStyle=g;c.fillRect(0,0,W,H)}
    const k=Math.min(1,t/DUR);if(isl){const s=.18+k*.5,iw=isl.naturalWidth*s*.5,ih=isl.naturalHeight*s*.5;c.save();c.globalAlpha=.35+k*.5;c.drawImage(isl,W/2-iw/2,30-ih*.55,iw,ih);c.restore();c.fillStyle='rgba(42,58,74,'+(.55-k*.35)+')';c.fillRect(0,0,W,40)}
    if(!ST)for(let i=0;i<34;i++){const y=((i*29+t*1.1)%(H+20))-10,x=((i*71)%W)+Math.sin(t/40+i)*6,w=10+(i%5)*6;c.fillStyle='rgba(180,220,240,'+(.12+.1*((i%3)/2))+')';c.fillRect(Math.round(x),Math.round(y),w,1)}
    for(let i=0;i<60;i++){const x=(i*53+t*.3)%W,y=((i*37+t*2.6)%H);c.fillStyle='rgba(200,220,240,.25)';c.fillRect(Math.round(x),Math.round(y),1,3)}}   // rain
  function wampo(x,y,a){const WA=kyA('wampo_'+heroLook());if(WA){kyWake(c,x,y,t);const im=WA[Math.floor(t/10)%WA.length],h=64,w=h*im.naturalWidth/im.naturalHeight;c.save();c.globalAlpha=a;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x,y+12,18,7,0,0,6.283);c.fill();c.translate(x,y);c.rotate(Math.sin(t/23)*.05+(held.left?-.08:held.right?.08:0));c.drawImage(im,Math.round(-w/2),Math.round(-h/2+Math.sin(t/17)*1.2),w,h);c.restore();return}   // Gemini's wampo, the hero paddling from behind, when it has come
    c.save();c.globalAlpha=a;c.translate(x,y);c.scale(1.5,1.5);c.translate(-x,-y);   // a little bigger than life, so it reads on the sea
// the canoe from behind: a dugout hull, the hero paddling
    c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x,y+10,22,6,0,0,6.283);c.fill();
    c.fillStyle='#2a1a10';c.beginPath();c.ellipse(x,y+4,18,9,0,0,6.283);c.fill();c.fillStyle='#7a4a24';c.beginPath();c.ellipse(x,y+3,16,7.5,0,0,6.283);c.fill();
    c.fillStyle='#4a2c16';c.beginPath();c.ellipse(x,y+3,12,5,0,0,6.283);c.fill();
    if(hero&&hero[0]&&hero[0].naturalWidth){const im=hero[Math.floor(t/12)%2?1:0]||hero[0],s=.42,w=im.naturalWidth*s,h=im.naturalHeight*s;
      c.drawImage(im,0,0,im.naturalWidth,im.naturalHeight*.62,x-w/2,y+3-h*.62,w,h*.62)}
    else{c.fillStyle='#c8202a';c.fillRect(x-3,y-8,6,10)}
    const pa=Math.sin(t/9);c.strokeStyle='#d8b070';c.lineWidth=1.5;c.beginPath();c.moveTo(x+pa*8,y-4);c.lineTo(x+pa*16+(pa>0?6:-6),y+10);c.stroke();
    c.fillStyle='rgba(230,245,255,.7)';c.fillRect(Math.round(x-14+((t*2)%28)),y+11,3,1);c.restore()}
  (function loop(){if(fin)return;t++;sea();
    let dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0);if(ptr){const ax=ptr.x-px,ay=ptr.y-py,d=Math.hypot(ax,ay);if(d>2){dx=ax/d;dy=ay/d}}
    px=Math.max(24,Math.min(W-24,px+dx*1.6));py=Math.max(70,Math.min(H-56,py+dy*1.3));   // the wake needs the sea behind the canoe
    if(t>=next&&t<DUR-90){spawn();if(t>DUR*.45&&Math.random()<.4)spawn();next=t+Math.max(34,74-Math.floor(t/DUR*40))}
    for(const h of hz){if(h.dead)continue;
      const HZ=kyA('sea_hz');
      if(h.k==='stone'){h.t++;const u=h.t/h.T;if(u<1){c.fillStyle='rgba(0,0,0,'+(.15+u*.35)+')';c.beginPath();c.ellipse(h.x,h.y+6,4+u*12,2+u*4,0,0,6.283);c.fill();
          const sy=h.y-140*(1-u);if(HZ){const im=HZ[Math.floor(t/6)%2],z=10+u*16;c.drawImage(im,Math.round(h.x-z/2),Math.round(sy-z/2),z,z)}else{c.fillStyle='#4a463e';c.beginPath();c.arc(h.x,sy,3+u*7,0,6.283);c.fill();c.fillStyle='#7a7466';c.fillRect(Math.round(h.x-2),Math.round(sy-3),3,2)}}
        else if(h.t<h.T+18){if(h.t===h.T){if(Math.hypot(px-h.x,py-h.y)<15)hurt();try{sfx('hit')}catch(e){}}const v=(h.t-h.T)/18;if(HZ){const im=HZ[8+Math.min(3,Math.floor(v*4))],z=40+v*14;c.save();c.globalAlpha=1-v*.5;c.drawImage(im,Math.round(h.x-z/2),Math.round(h.y-z*.62),z,z);c.restore();c.strokeStyle='rgba(225,245,255,'+(.5*(1-v))+')';c.lineWidth=1;c.beginPath();c.ellipse(h.x,h.y+4,8+v*22,3+v*8,0,0,6.283);c.stroke()}else{c.strokeStyle='rgba(230,245,255,'+(1-v)+')';c.lineWidth=2;c.beginPath();c.ellipse(h.x,h.y+6,8+v*14,3+v*5,0,0,6.283);c.stroke();
          for(let i=0;i<6;i++){c.fillStyle='rgba(220,240,255,'+(1-v)+')';c.fillRect(Math.round(h.x+Math.cos(i)*v*14),Math.round(h.y-v*18+Math.sin(i*2)*4+v*v*20),2,2)}}}else h.dead=1}
      else if(h.k==='wall'&&kyA('sea_wall')){h.y+=h.v;kyWall(c,kyA('sea_wall')[0],h,W,t);
        if(Math.abs(py-h.y)<8&&(px<h.gx+4||px>h.gx+h.gw-4))hurt();if(h.y>H+20)h.dead=1}
      else if(h.k==='wall'){h.y+=h.v;const y=Math.round(h.y);c.fillStyle='rgba(30,90,130,.9)';c.fillRect(0,y-6,h.gx,12);c.fillRect(h.gx+h.gw,y-6,W-h.gx-h.gw,12);
        c.fillStyle='rgba(230,245,255,.9)';for(let x=0;x<W;x+=3){if(x>h.gx&&x<h.gx+h.gw)continue;c.fillRect(x,y-7+Math.round(Math.sin(x/5+t/4)*1.5),3,2)}
        if(Math.abs(py-h.y)<8&&(px<h.gx+4||px>h.gx+h.gw-4))hurt();if(h.y>H+20)h.dead=1}
      else if(h.k==='whirl'){h.y+=h.v;h.a+=.12;const ax=h.x-px,ay=h.y-py,d=Math.hypot(ax,ay);if(d<60&&d>1){px+=ax/d*.55;py+=ay/d*.4}
        if(HZ){const im=HZ[4+Math.floor(t/7)%4],z=54;c.save();c.translate(h.x,h.y);c.rotate(h.a*.6);c.scale(1,.8);c.drawImage(im,-z/2,-z/2,z,z);c.restore()}else{
        c.save();c.translate(h.x,h.y);for(let r=4;r<22;r+=4){c.strokeStyle='rgba(180,220,240,'+(.6-r/40)+')';c.lineWidth=1.5;c.beginPath();c.arc(0,0,r,h.a+r*.3,h.a+r*.3+4);c.stroke()}c.restore()}
        if(d<9)hurt();if(h.y>H+30)h.dead=1}
      else{h.x+=h.vx;c.save();c.translate(h.x,h.y);c.rotate(Math.sin(t/20+h.y)*.1);if(HZ){const im=HZ[2+Math.floor(t/15)%2],z=h.len*1.4;c.drawImage(im,-z/2,-z/2,z,z)}else{c.fillStyle='#3a2414';c.fillRect(-h.len/2,-3,h.len,6);c.fillStyle='#6a4428';c.fillRect(-h.len/2+1,-2,h.len-2,2)}c.restore();
        if(Math.abs(py-h.y)<7&&Math.abs(px-h.x)<h.len/2+4)hurt();if(h.x>W+40)h.dead=1}}
    if(inv>0)inv--;wampo(px,py,inv%10>4?.5:1);
    if(hurtT>0){hurtT--;c.fillStyle='rgba(255,60,60,'+(hurtT/16*.35)+')';c.fillRect(0,0,W,H)}
    c.save();c.font='bold 10px sans-serif';c.textAlign='center';for(const q of pops){if(q.l<=0)continue;q.l--;q.y-=.4;c.fillStyle='rgba(255,90,90,'+Math.min(1,q.l/20)+')';c.fillText(q.s,q.x,q.y)}c.restore();
    {const bw=70,bx=W-bw-8,by=6,f=Math.max(0,S.hp/maxHP());c.fillStyle='rgba(0,0,0,.55)';c.fillRect(bx-2,by-2,bw+4,9);c.fillStyle='#3a1418';c.fillRect(bx,by,bw,5);c.fillStyle=f>.4?'#60d080':f>.2?'#e0c050':'#e05050';c.fillRect(bx,by,Math.round(bw*f),5);
      c.save();c.font='8px sans-serif';c.textAlign='right';c.fillStyle='#fff4d8';c.fillText(S.hp+'/'+maxHP(),bx-4,by+5);c.restore()}
    c.save();c.font='bold 9px sans-serif';c.fillStyle='#fff4d8';c.fillText((en?'To the island':'Hacia la isla')+' · '+Math.max(0,Math.ceil((DUR-t)/60))+'s',6,12);c.restore();
    c.save();c.font='bold 10px sans-serif';c.textAlign='center';c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,H-16,W,16);c.fillStyle='#fff4d8';
    c.fillText(t<240?(en?'Steer the wampo with the arrows, or drag. Watch the shadows.':'Guía el wampo con las flechas, o arrastrando. Mira las sombras.'):(en?'The island is throwing the sea at you.':'La isla te tira el mar encima.'),W/2,H-5);c.restore();
    if(t>=DUR)return end(S.hp>0);requestAnimationFrame(loop)})()}

/* ---------- the fight ---------- */
/* Dec 18 (Brandon: "after completing the wapi part, the game goes back to lafken rupu before starting the battle. They are at
   sea, so they should not return to the mainland"): from the end of the crossing to the first blow the screen stays on the open sea,
   the wampo in front and the island rising out of the rain (its own canvas over the map, under the dialogue) */
const KYARR={cv:null,t:0,set on(v){v?kyArrOpen():kyArrClose()},get on(){return !!this.cv}};
function kyArrClose(){if(KYARR.cv){KYARR.cv.remove();KYARR.cv=null}}
function kyArrOpen(){if(KYARR.cv)return;const cv=document.getElementById('cv'),o=document.createElement('canvas');o.width=LW*2;o.height=LH*2;
  o.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none';cv.parentNode.insertBefore(o,cv.nextSibling);   // over the map, under the dialogue (#ui comes after it)
  KYARR.cv=o;KYARR.t=0;const c=o.getContext('2d');c.scale(2,2);c.imageSmoothingEnabled=false;
  (function draw(){if(KYARR.cv!==o)return;KYARR.t++;const W=LW,H=LH,t=KYARR.t,ST=kyA('sea_tile');
    if(ST){kySeaLayer(c,ST[0],W,H,t*.4,256,.5,0,1,0);kySeaLayer(c,ST[0],W,H,t*.4+977,190,.3,.2,.33,1);kyGlints(c,W,H,t)}else{c.fillStyle='#14324a';c.fillRect(0,0,W,H)}
    const sky=c.createLinearGradient(0,0,0,H*.5);sky.addColorStop(0,'rgba(20,28,38,.97)');sky.addColorStop(1,'rgba(40,56,70,.6)');c.fillStyle=sky;c.fillRect(0,0,W,H*.5);
    const isl=GEMI.en&&GEMI.en.ngoyisl;if(isl&&isl.width){const h=H*1.02,w=h*isl.width/isl.height,y=H*.66-h+Math.sin(t/60)*2;c.drawImage(isl,Math.round(W/2-w*.55),Math.round(y),Math.round(w),Math.round(h));
      const fg=c.createLinearGradient(0,H*.5,0,H*.72);fg.addColorStop(0,'rgba(30,60,84,0)');fg.addColorStop(1,'rgba(30,60,84,.85)');c.fillStyle=fg;c.fillRect(0,H*.5,W,H*.22)}
    const WA=kyA('wampo_'+heroLook());if(WA){const im=WA[Math.floor(t/12)%WA.length],h=64,w=h*im.naturalWidth/im.naturalHeight;c.drawImage(im,Math.round(W/2-w/2),Math.round(H-h-34+Math.sin(t/17)*1.5),w,h)}
    for(let i=0;i<60;i++){const x=(i*53+t*.3)%W,y=(i*37+t*2.6)%H;c.fillStyle='rgba(200,220,240,.25)';c.fillRect(Math.round(x),Math.round(y),1,3)}
    requestAnimationFrame(draw)})()}
function kyIslFight(){const F=S.flags;F.ky_isl_try=(F.ky_isl_try||0)+1;persist();KYARR.on=1;KYARR.t=0;
  say([N('El wampo sube y baja al pie de la isla. Es más alta que un cerro. Se abren dos ojos de luz azul entre las piedras, y el mar entero se mueve con su respiración.','The wampo rises and falls at the foot of the island. It is taller than a hill. Two eyes of blue light open among the stones, and the whole sea moves with its breath.'),
    N('Tiene una coraza de piedra: casi nada la atraviesa hasta que se quiebra (trafo-).','It has a crust of stone: almost nothing gets through until it breaks (trafo-).')],()=>{KYARR.on=0;startBattle(['ngoyisl'],{boss:1,sflag:'ky_isl_won'})})}
{const _sb=startBattle;startBattle=function(party,o){const isl=Array.isArray(party)&&party.indexOf('ngoyisl')>=0;if(isl)o=Object.assign({},o,{boss:1,song:SONGS.kyIsl?'kyIsl':undefined});
  const r=_sb.call(this,party,o);if(isl&&B){B.kyIsl=1;B.area='isl'}return r}}
/* the stormy sea behind it, and the swell that rocks the wampo */
{const _bb=buildBG;buildBG=function(area){if(area!=='isl'||(typeof paintedBG==='function'&&paintedBG('isl')))return _bb.apply(this,arguments);   // Gemini's painted sea (art/kuyfi/bg_isl.png) once it has comeconst [cv,c]=mk(LW,LH);
  const g=c.createLinearGradient(0,0,0,LH);g.addColorStop(0,'#1a2430');g.addColorStop(.45,'#34485a');g.addColorStop(.52,'#1e3a50');g.addColorStop(1,'#0a1e2e');c.fillStyle=g;c.fillRect(0,0,LW,LH);
  for(let i=0;i<14;i++){c.fillStyle='rgba(20,26,34,.5)';c.beginPath();c.ellipse((i*61)%LW,14+(i*17)%40,40+(i%4)*12,10,0,0,6.283);c.fill()}
  for(let y=118;y<LH;y+=3){c.fillStyle='rgba(120,170,200,'+(.05+(y-118)/LH*.12)+')';for(let x=(y*7)%13;x<LW;x+=13)c.fillRect(x,y,6+(y%5),1)}return cv}}
/* Dec 18 (Brandon: "much bigger than the players… towering over them, it is a landmass-size creature"): drawn 300 px wide,
   so its back and ruins run off the top of the screen; it stands at the left and its claws reach toward the wampo */
{const _kf=kyFit;kyFit=function(cx,w,boss){if(B&&B.kyIsl&&boss)return Math.round(w*.3);return _kf.apply(this,arguments)}}
{const _bf=buildFG;buildFG=function(area){if(area==='isl'){const [cv]=mk(LW,LH);return cv}return _bf.apply(this,arguments)}}
{const _ab=animBG;animBG=function(area){if(area!=='isl')return _ab.apply(this,arguments);const c=lx;
  for(let i=0;i<70;i++){const x=(i*53+frame*.6)%LW,y=(i*37+frame*3.2)%LH;c.fillStyle='rgba(200,220,240,.22)';c.fillRect(Math.round(x),Math.round(y),1,4)}
  if(frame%240<6){c.fillStyle='rgba(220,230,255,'+(.25*(1-(frame%240)/6))+')';c.fillRect(0,0,LW,LH)}}}
{const _dp=kyDrawPartner;kyDrawPartner=function(c){if(!(B&&B.kyIsl))return _dp.apply(this,arguments);
  c.save();kyBoatXf(c);if(B.koF!=null)kyKoXf(c,0,0,'p');   // capsizing: Liwen and the wampo go over with the hero
  c.save();c.translate(LW-34,154);c.scale(.3,.3);c.translate(-(LW-52),-161);   // Dec 18: smaller again beside the island, at the hero's size, a step behind
  if(!kyKoPartner(c))_dp.apply(this,arguments);c.restore();
  // the wampo under the two of you, and the swell over its hull
  const x0=LW-66,x1=LW-22,y=146;   // the bob and the roll come from kyBoatXf, shared with the two standing in it
  const WB=kyA('wampo_b'),SF=kyA('sea_front');
  const koT=B.koF!=null&&kyKoWampoOk()?frame-B.koF:-1;
  if(koT>=30){const W4=KYKOI.wampo,i=Math.min(3,Math.floor((koT-30)/18)),im=W4[i],w=(x1-x0+22)*1.18,h=w*im.naturalHeight/im.naturalWidth;   // Gemini's capsizing canoe (art/kuyfi/ko_wampo.png)
    c.globalAlpha=koT>120?Math.max(0,1-(koT-120)/40):1;c.drawImage(im,Math.round((x0+x1)/2-w/2),Math.round(y+16-h),Math.round(w),Math.round(h));c.globalAlpha=1}
  else if(WB){const im=WB[0],w=x1-x0+22,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,Math.round(x0-10),Math.round(y+11-h),w,h)}else{
  c.fillStyle='#1a0e08';c.beginPath();c.moveTo(x0-4,y-3);c.quadraticCurveTo((x0+x1)/2,y+12,x1+5,y-4);c.lineTo(x1+2,y-6);c.quadraticCurveTo((x0+x1)/2,y+3,x0-1,y-5);c.fill();
  c.fillStyle='#7a4a24';c.beginPath();c.moveTo(x0-2,y-3);c.quadraticCurveTo((x0+x1)/2,y+9,x1+3,y-4);c.lineTo(x1+1,y-2);c.quadraticCurveTo((x0+x1)/2,y+10,x0,y-1);c.fill();
  c.fillStyle='#a06a34';c.fillRect(x0+4,y-3,x1-x0-8,1);
  }
  c.restore();kyIslBar(c);
  if(SF){const im=SF[0],h=34,w=h*im.naturalWidth/im.naturalHeight,ox=(frame*.35)%w,yy=y-5+Math.round(Math.sin(frame/18)*1.5);for(let x=-ox;x<LW;x+=w)c.drawImage(im,Math.round(x),yy,w,h);return}   // the sea in front of everything, across the whole battle
  for(let k=0;k<3;k++){const yy=y+5+k*4;c.fillStyle='rgba(30,80,110,'+(.75-k*.1)+')';c.fillRect(x0-14,yy,x1-x0+30,5);c.fillStyle='rgba(220,240,255,.7)';
    for(let x=x0-14;x<x1+16;x+=4)c.fillRect(x,yy+Math.round(Math.sin(x/6+frame/9+k)*1.2),2,1)}}}
/* how it fights */
{const _act=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){if(!e||e.t!=='ngoyisl')return _act.apply(this,arguments);
  e.kt=(e.kt||0)+1;const rage=e.hp<e.max*.5,every=rage?4:5;
  if(rage&&!e.rage){e.rage=1;e.am=+((e.am||1)*1.25).toFixed(3);fx.push(e.label+' ruge: la tierra de su espalda se parte y cae al mar. Ahora pega con todo.');fxe.push(e.label+' roars: the land on its back splits and falls into the sea. Now it hits with everything.');hitsFx.push(()=>{B.shake=14;sfx('bad')})}
  // the crust closes again
  if(!e.armor){if(e.armorT>=4&&!e.islT){e.islT=1;e.armorT=5}e.armorT=(e.armorT||0)-1;if(e.armorT<=0){e.armor=1;e.islT=0;fx.push('Las piedras de '+e.label+' vuelven a cerrarse sobre la herida.');fxe.push('The stones of '+e.label+' close over the wound again.')}}
  // the wave it raised: stopped by küpakil- (B.tele is cleared then), else it falls
  if(e.tsu){e.tsu=0;if(B.tele){B.tele=false;hitP(e,2.7,{es:' te tira el mar encima: una ola más alta que el cerro cae sobre el wampo',en:' throws the sea at you: a wave taller than the hill falls on the wampo'});
      if(B.pt&&B.pt.hp>0){const d=Math.round(B.pt.max*.35);B.pt.hp=Math.max(1,B.pt.hp-d);fx.push('La ola arrastra también a '+B.pt.name+' (−'+d+').');fxe.push('The wave drags '+B.pt.name+' too (−'+d+').')}
      hitsFx.push(()=>{B.shake=18;B.flash=10});return true}
    fx.push('La ola se deshace antes de llegar al wampo.');fxe.push('The wave breaks apart before it reaches the wampo.');return true}
  if(e.kt%every===0){e.tsu=1;B.tele=true;fx.push(e.label+' se alza fuera del agua: detrás de ella el mar entero se levanta en una ola.');fxe.push(e.label+' rears up out of the water: behind it the whole sea rises into a wave.');hitsFx.push(()=>{B.shake=8;sfx('cast')});return true}
  /* Dec 18 (Brandon: "give the wapi the waves weather summoning power as well"): every seventh round it calls «Fütrake rew» itself.
     Its waves beat on the wampo every round they last (a twentieth of your life, a tenth of Liwen's); calling any weather of your
     own takes the sea back from it. */
  if(B.wx&&B.wx.t>0&&B.wx.k==='rew'&&B.wx.isl&&e.kt%7!==2){const d=Math.max(1,Math.round(maxHP()*.05));S.hp=Math.max(1,S.hp-d);
    fx.push('Las olas de '+e.label+' golpean el wampo (−'+d+').');fxe.push('The waves of '+e.label+' pound the wampo (−'+d+').');
    if(B.pt&&B.pt.hp>0){const q=Math.max(1,Math.round(B.pt.max*.1));B.pt.hp=Math.max(1,B.pt.hp-q)}hitsFx.push(()=>{B.shake=Math.max(B.shake||0,5)})}
  if(e.kt%7===2&&!(B.wx&&B.wx.t>0&&B.wx.k==='rew')){B.wx={k:'rew',t:3,isl:1};B.wxBurst=80;B.kyRewT=0;
    fx.push(e.label+' abre la boca y llama al mar: «Fütrake rew». Olas gigantes se levantan contra el wampo.');fxe.push(e.label+' opens its mouth and calls the sea: «Fütrake rew». Giant waves rise against the wampo.');
    hitP(e,1.25,{es:': la primera ola cae sobre el wampo',en:': the first wave falls on the wampo'});
    if(B.pt&&B.pt.hp>0){const q=Math.round(B.pt.max*.2);B.pt.hp=Math.max(1,B.pt.hp-q);fx.push('La ola golpea también a '+B.pt.name+' (−'+q+'). Llama otro clima para quitarle el mar.');fxe.push('The wave strikes '+B.pt.name+' too (−'+q+'). Call another weather to take the sea from it.')}
    else{fx.push('Llama otro clima para quitarle el mar.');fxe.push('Call another weather to take the sea from it.')}
    hitsFx.push(()=>{B.shake=16;B.flash=8;sfx('cast')});return true}
  // it drinks the sea to heal, unless the sun is out
  if(e.kt%6===3){const sun=B.wx&&B.wx.t>0&&B.wx.k==='antu';if(sun){fx.push(e.label+' busca el mar para beber, pero el sol le seca la boca.');fxe.push(e.label+' reaches for the sea to drink, but the sun dries its mouth.');return true}
    const h=Math.round(e.max*.03);e.hp=Math.min(e.max,e.hp+h);fx.push(e.label+' bebe el mar y se cierra (+'+h+'). (Con el sol, no podría.)');fxe.push(e.label+' drinks the sea and closes up (+'+h+'). (With the sun out, it could not.)');hitsFx.push(()=>{const p=epos(e);pop(p.x,p.y-10,'+'+h,'#80ff90')});return true}
  if(e.kt%2){hitP(e,1.05,{es:' baja una garra de piedra sobre el wampo',en:' brings a claw of stone down on the wampo'});hitsFx.push(()=>B.shake=8);return true}
  hitP(e,.7,{es:': le caen piedras de la espalda',en:': stones rain down from its back'});if(B.pt&&B.pt.hp>0){const d=Math.max(1,Math.round(ET.ngoyisl.atk*.5));B.pt.hp=Math.max(1,B.pt.hp-d);fx.push('Una piedra alcanza a '+B.pt.name+' (−'+d+').');fxe.push('A stone hits '+B.pt.name+' (−'+d+').')}return true}}
/* its weakness: where trafo- broke the crust the stone is open, and every blow goes in half again as deep */
{const _kh=kyHit;kyHit=function(e,d,fx,fxe){if(e&&e.t==='ngoyisl'&&!e.armor&&!e.hidden){arguments[1]=Math.round(d*1.5);if(!B.kyIslWound){B.kyIslWound=1;fx.push('Por la grieta de la coraza se ve la carne de la isla: ahí los golpes entran hondo.');fxe.push('Through the crack in the crust you see the island\'s flesh: there the blows go deep.')}}return _kh.apply(this,arguments)}}
/* the end: the island sinks back to sleep, and the sea gives you its word */
{const _eb=endBattle;endBattle=function(how){const isl=B&&B.kyIsl,F=S.flags;const r=_eb.apply(this,arguments);if(!isl)return r;
  if(how==='win'){F.ky_isl_won=1;F.ky_rew=1;S.items=S.items||{};S.items.lawen=(S.items.lawen||0)+3;persist();
    setTimeout(()=>say([N('Kuyfi Mongelechi Wapi se hunde despacio. Las piedras de su espalda vuelven a ser tierra, y la tierra vuelve a ser isla. Los ojos azules se cierran. Duerme.','Kuyfi Mongelechi Wapi sinks slowly. The stones on its back become land again, and the land becomes an island again. The blue eyes close. It sleeps.'),
      N('Y el mar, que la cargaba, te devuelve algo: la ola grande que levantó para ti, ahora es tuya.','And the sea that carried it gives you something back: the great wave it raised against you is yours now.'),
      N('Nueva palabra del clima: «Fütrake rew», las olas gigantes. En una pelea: «fütra rewrewngepe», que haya muchas olas grandes.','New weather word: «Fütrake rew», the giant waves. In a fight: «fütra rewrewngepe», may there be many big waves.')],()=>{if(F.ky_isl_trip)kyIslHome()}),400)}
  else setTimeout(()=>{S.hp=Math.max(1,S.hp);if(F.ky_isl_trip)kyIslHome();else{loadMap('kp_rupu',5,4,true)}},300);
  return r}}

/* ---------- the reward: «Fütrake rew», the giant waves ---------- */
KY_WX.rew={m:'fütra rewrew',f:['fütra rewrewngepe','fütra rewrewngey','fütra rewrewngelay'],k:'rew',es:'que haya muchas olas grandes: las olas gigantes caen sobre todos los wekufü, y los que no vuelan quedan tirados',en:'may there be many big waves: the giant waves fall on every wekufü, and those that do not fly are knocked down'};
KY_WXNAME.rew=['olas gigantes','giant waves'];
{const _pw=kyPickWx;kyPickWx=function(){if(S.flags&&S.flags.ky_rew)return _pw.apply(this,arguments);const r=KY_WX.rew;delete KY_WX.rew;try{return _pw.apply(this,arguments)}finally{KY_WX.rew=r}}}
{const _wh=kcWxHit;kcWxHit=function(k,fx,fxe){if(k!=='rew')return _wh.apply(this,arguments);B.wxBurst=80;B.kyRewT=0;
  fx.push('Del horizonte llega una ola más alta que los árboles, y otra detrás, y otra.');fxe.push('From the horizon comes a wave taller than the trees, and another behind it, and another.');
  for(const e of aliveE()){if(e.hp<=0)continue;const T=ET[e.t];if(T.fly&&e.gr<=0){fx.push(e.label+' vuela sobre las olas.');fxe.push(e.label+' flies over the waves.');continue}
    e.hidden=0;kyHit(e,Math.max(1,Math.round((atk()+rnd(4))*1.15)),fx,fxe);e.down=1;if(!T.boss&&!T.mini&&e.hp>0&&Math.random()<.5)e.stun=1}}}
{const _rd=kyRedirect;kyRedirect=function(e,d){if(B&&B.wx&&B.wx.t>0&&B.wx.k==='rew'&&!B.wx.isl&&e&&!ET[e.t].fly)arguments[1]=Math.round(d*.75);return _rd.apply(this,arguments)}}
/* its own drawing: a wall of water that rises behind the wekufü and breaks over them, foam and spray; then the swell stays */
function kyRewBurst(c){if(!(B&&B.wx&&B.wx.k==='rew'&&B.wx.t>0&&B.wxBurst>0))return;
  const T=typeof GEMI!=='undefined'&&GEMI.idl&&GEMI.idl.fx_rew;
  {const t=80-B.wxBurst,u=t/80;B.wxBurst--;
    if(T&&T.length&&T.every(i=>i&&i.complete&&i.naturalWidth)){const im=T[Math.min(T.length-1,Math.floor(u*T.length))],h=150,w=h*im.naturalWidth/im.naturalHeight,dx=-u*40;c.save();c.globalAlpha=u>.85?(1-u)/.15:1;for(let x=LW+w*.3+dx;x>-w;x-=w*.62)c.drawImage(im,Math.round(x-w),LH-18-h,w,h);c.restore()}   // Gemini's six frames (fx_rew): a wall of them side by side, rising, breaking and running out, drifting left
    else for(let n=0;n<3;n++){const v=u*1.6-n*.28;if(v<0||v>1.2)continue;const x=LW*(1.05-v*.9),hgt=40+Math.sin(Math.min(1,v)*Math.PI)*110,base=LH-34;
      c.save();const g=c.createLinearGradient(0,base-hgt,0,base);g.addColorStop(0,'rgba(220,245,255,.95)');g.addColorStop(.25,'rgba(70,150,190,.92)');g.addColorStop(1,'rgba(14,60,96,.95)');c.fillStyle=g;
      c.beginPath();c.moveTo(x+70,base);c.quadraticCurveTo(x+40,base-hgt*.4,x+20,base-hgt);c.quadraticCurveTo(x-6,base-hgt-14,x-24,base-hgt+18);c.quadraticCurveTo(x-6,base-hgt+6,x-2,base-hgt*.55);c.quadraticCurveTo(x-30,base-hgt*.2,x-60,base);c.closePath();c.fill();
      c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<26;i++){const a=i/26*Math.PI,r=8+(i*7)%10;c.fillRect(Math.round(x-14+Math.cos(a)*r-i),Math.round(base-hgt+4-Math.sin(a)*r+(i%3)),2,2)}
      for(let i=0;i<20;i++){const sx=x-30+((i*37+t*3)%90),sy=base-hgt*.6-((i*29+t*4)%60);c.fillStyle='rgba(230,248,255,'+(.4+.4*((i%3)/2))+')';c.fillRect(Math.round(sx),Math.round(sy),1+(i%2),1+(i%2))}
      c.restore()}}}
/* the wave breaks over the wekufü (drawn after them, before you: src/render.js calls rmLabFlush there) */
{const _rf=rmLabFlush;rmLabFlush=function(){const r=_rf.apply(this,arguments);try{kyRewBurst(lx)}catch(e){}return r}}
{const _wb=wxBattle;wxBattle=function(c,w){if(!(w&&typeof w==='object'&&w.k==='rew'&&w.t>0))return _wb.apply(this,arguments);
  // the swell that stays while the waves last
  for(let k=0;k<3;k++){const y=LH-30+k*6;c.fillStyle='rgba(20,80,120,'+(.45-k*.1)+')';c.fillRect(0,y,LW,8);c.fillStyle='rgba(225,245,255,.6)';for(let x=0;x<LW;x+=5)c.fillRect(x,y+Math.round(Math.sin(x/9+frame/10+k*2)*2),3,1)}}}

/* ---------- the master copy: two checkpoints ---------- */
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kysball=s=>{for(const f of KY_ISL_SB)s.flags[f]=1};
  MSET.kyprep=s=>{s.items=Object.assign({},s.items,{kofke:5,mate:2,lawen:3})};   // a player who came prepared
  const c=MCHK.find(x=>x.m==='Kuyfi · Final 5 · el final'),b=c?c.set.filter(k=>k!=='kytw4'):[];
  const at=MCHK.findIndex(x=>x.m==='Kuyfi · Final 5 · el final');MCHK.splice(at<0?MCHK.length:at+1,0,{m:'Kuyfi · Secreto · el wampo',es:'Los catorce jefes secretos vencidos: el pescador de Lafken rüpü y la isla',en:'All fourteen secret bosses beaten: the fisher at Lafken rüpü and the island',lvl:28,at:['kp_rupu',5,4],set:b.concat(['kysball'])},
    {m:'Kuyfi · Secreto · Kuyfi Mongelechi Wapi',es:'Solo la pelea con la isla, desde el wampo',en:'Only the fight with the island, from the wampo',lvl:28,at:['kp_rupu',5,4],set:b.concat(['kysball','kyprep']),run:()=>kyIslFight()});
  // Dec 18 (Brandon): this master copy is for Kuyfi Mapu only: Kewün's checkpoints are left out
  for(let i=MCHK.length-1;i>=0;i--)if(!/^Kuyfi · /.test(MCHK[i].m))MCHK.splice(i,1)},300);   // after the finale's checkpoints are in (src/kuymaster.js)

/* ---------- the island calls (Dec 18, Brandon: "the player could be in another time period when this becomes available, so
   wherever they are in time, the roar of the island is audible and a warphole opens up that takes them to the present lafken
   rupu where the wampo is"). Once, the first quiet moment on any map after the fourteenth secret boss: the ground shakes, the
   roar comes from the sea, and a whirl of time opens in front of you. Through it: today's Lafken rüpü, beside the wampo, with the
   way back kept (kyIslTrip), so declining at the shore returns you where you stood. If you say no, it closes; the fisher and the
   kütral of the old time still take you. ---------- */
const KYCALL={on:0,t:0,x:0,y:0,sh:0,wait:0};
function kyRoar(){try{if(!AU.c||AU.muted)return;const c=AU.c,t=c.currentTime+.05,D=3.4,out=c.createGain();out.gain.setValueAtTime(.0001,t);
  out.gain.exponentialRampToValueAtTime(.9,t+.7);out.gain.setValueAtTime(.9,t+1.9);out.gain.exponentialRampToValueAtTime(.001,t+D);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(420,t);lp.frequency.exponentialRampToValueAtTime(140,t+D);lp.Q.value=4;lp.connect(out);out.connect(AU.sfx);
  const trem=c.createOscillator(),tg=c.createGain();trem.frequency.value=7;tg.gain.value=.35;trem.connect(tg);
  for(const [f0,f1] of [[86,44],[91,46],[129,66],[43,30]]){const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+D);
    g.gain.value=.22;tg.connect(g.gain);o.connect(g);g.connect(lp);o.start(t);o.stop(t+D+.05)}
  trem.start(t);trem.stop(t+D+.05);
  const s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;const ng=c.createGain();ng.gain.value=.5;s.connect(ng);ng.connect(lp);s.start(t);s.stop(t+D+.05)}catch(e){}}
function kyIslCall(){const F=S.flags,en=S.gloss==='en';F.ky_isl_called=1;persist();
  const py=P.y*T+8-CAM.y,up=py>64,d=up?[0,-Math.max(2,Math.min(6,Math.ceil((py-84)/T)))]:[(P.x*T+8-CAM.x<LW/2?2:-2),0];KYCALL.on=1;KYCALL.t=0;KYCALL.x=P.x+d[0];KYCALL.y=P.y+d[1];   // above you, high enough to stay clear of the dialogue box (beside you near the top edge)
  KYCALL.sh=150;kyRoar();
  setTimeout(()=>say([N('Un rugido inmenso llega de muy lejos, de más allá de todos los tiempos: del mar. El suelo tiembla bajo tus pies.','A vast roar comes from very far away, from beyond every time: from the sea. The ground shakes under your feet.'),
      N('Es la isla. Kuyfi Mongelechi Wapi despertó, y te llama.','It is the island. Kuyfi Mongelechi Wapi has woken, and it is calling you.'),
      N('Delante de ti el aire se tuerce y se abre un remolino de tiempo. Del otro lado huele a sal: es Lafken rüpü, la de hoy, y el wampo del pescador está en la orilla.','In front of you the air twists and a whirl of time opens. On the other side it smells of salt: it is Lafken rüpü, today\'s, and the fisher\'s wampo is on the shore.')],
    ()=>choose({m:'Kuyfi Mongelechi Wapi',es:'¿Entras al remolino? (vida '+S.hp+'/'+maxHP()+')',en:'Do you step into the whirl? (life '+S.hp+'/'+maxHP()+')'},
      [{m:en?'Step in':'Entrar',g:en?'to today\'s sea road, beside the wampo':'al camino del mar de hoy, junto al wampo',v:'go'},
       {m:en?'Not now':'Ahora no',g:en?'the whirl closes; the fisher\'s wampo will wait':'el remolino se cierra; el wampo del pescador esperará',v:'no'}],
      v=>{if(v==='go'){sfx('swirl');KYCALL.on=2;KYCALL.t=0;return setTimeout(()=>{KYCALL.on=0;kyIslTrip(1)},700)}
        KYCALL.on=0;say([N('El remolino se cierra despacio. El rugido se queda en el aire un rato más.','The whirl slowly closes. The roar hangs in the air a while longer.'),
          N('Cuando quieras ir, el pescador de Lafken rüpü tiene su wampo, y en el tiempo antiguo cualquier kütral te muestra el mar de hoy.','Whenever you want to go, the fisher at Lafken rüpü has his wampo, and in the old time any kütral shows you today\'s sea.')])},true)),600)}
{const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);try{const F=S.flags;
  if(!F.ky_isl_called&&!F.ky_isl_won&&kyIslOpen(F)&&mode==='map'&&!active&&!P.moving&&M&&CUR!=='kp_rupu'&&!M.cyber&&M.region!=='eddy'&&!(typeof TOUR!=='undefined'&&TOUR)&&!(typeof kxlOn==='function'&&kxlOn())){
    if(++KYCALL.wait>=90){KYCALL.wait=0;kyIslCall()}}else KYCALL.wait=0}catch(e){}return r}}
{const _rm=renderMap;renderMap=function(){const sh=KYCALL.sh>0;if(sh){KYCALL.sh--;lx.save();const k=Math.min(1,KYCALL.sh/60)*2.2;lx.translate(Math.round((Math.random()-.5)*k*2),Math.round((Math.random()-.5)*k))}
  const r=_rm.apply(this,arguments);if(sh)lx.restore();
  if(KYCALL.on){KYCALL.t++;const c=lx,X=KYCALL.x*T+8-CAM.x,Y=KYCALL.y*T+8-CAM.y+VY,g=Math.min(1,KYCALL.t/50),big=KYCALL.on===2?1+KYCALL.t/14:1,R0=20*g*big;
    c.save();c.translate(X,Y);
    const rg=c.createRadialGradient(0,0,0,0,0,R0*1.6);rg.addColorStop(0,'rgba(10,20,40,.95)');rg.addColorStop(.45,'rgba(30,70,110,.75)');rg.addColorStop(.8,'rgba(90,170,210,.35)');rg.addColorStop(1,'rgba(90,170,210,0)');
    c.fillStyle=rg;c.beginPath();c.ellipse(0,0,R0*1.6,R0*1.25,0,0,6.283);c.fill();
    c.globalCompositeOperation='lighter';
    for(let i=0;i<5;i++){const a0=KYCALL.t*.09+i*1.2566;c.strokeStyle='rgba('+(150+i*15)+',220,255,'+(.55-i*.07)*g+')';c.lineWidth=1.5;c.beginPath();
      for(let s=0;s<=26;s++){const u=s/26,a=a0+u*4.2,rr=R0*(.15+u*1.1);c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*.78)}c.stroke()}
    for(let i=0;i<14;i++){const ph=((KYCALL.t*.012+i*.071)%1),a=i*2.4+KYCALL.t*.05,rr=R0*1.5*(1-ph);c.fillStyle='rgba(210,240,255,'+(ph*.8*g)+')';c.fillRect(Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr*.78),1,1)}
    c.restore()}
  return r}}
/* Dec 18 (Brandon: "liwen's conversation profile pic is a chachay, not her"): Liwen had no entry in WHOLOOK, so her lines showed the
   face of the last villager you spoke to */
if(typeof WHOLOOK!=='undefined')WHOLOOK.Liwen='liwen';
{const _pf=portraitFor;portraitFor=function(l){if(!(l&&l.who==='Liwen'))return _pf.apply(this,arguments);
  const key='KYPLIW';if(PORT[key])return PORT[key];
  let im=null;try{const sv=DCMV;DCMV=false;const h=hdChar('liwen','down',0);DCMV=sv;im=h&&h.im}catch(e){}
  if(!im||!(im.naturalWidth||im.width))return _pf.apply(this,arguments);
  const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,[t,tc]=mk(iw,ih);tc.drawImage(im,0,0);const d=tc.getImageData(0,0,iw,ih).data;let top=ih,x0=iw,x1=0;
  for(let y=0;y<ih;y++)for(let x=0;x<iw;x++)if(d[(y*iw+x)*4+3]>40){if(y<top)top=y;if(x<x0)x0=x;if(x>x1)x1=x}
  const [cv,c]=mk(44,40);const gr=c.createLinearGradient(0,0,0,40);gr.addColorStop(0,'#5a6a9e');gr.addColorStop(1,'#1a2250');c.fillStyle=gr;c.fillRect(0,0,44,40);
  c.fillStyle='rgba(255,230,160,.10)';c.beginPath();c.ellipse(22,14,18,14,0,0,6.283);c.fill();
  const sh=Math.round((ih-top)*.5),k=38/sh,sw=44/k,cx=(x0+x1)/2;c.imageSmoothingEnabled=sh>40;
  c.drawImage(t,Math.round(cx-sw/2),top-1,Math.round(sw),sh,0,2,44,38);return PORT[key]=cv}}
setTimeout(()=>{try{kyOwFrames('liwen')}catch(e){}},2500);
/* Dec 18 (Brandon: "you can't see the wapi's health bar"): its feet are in the sea, so the usual bar under them was covered by the
   swell. Its name, bar and tags now sit on the right, under the party panel, on a dark band, over everything */
function kyIslBar(c){const e=B&&B.en&&B.en.find(x=>x.t==='ngoyisl'&&!x.dead);if(!e||window.FILM||(B.defA&&B.defA.e===e))return;
  const w=Math.min(150,Math.round(LW*.42)),x=LW-w-8,y=62,f=Math.max(0,e.hp/e.max);
  c.save();c.fillStyle='rgba(8,14,24,.72)';c.fillRect(x-2,y-2,w+4,22);c.strokeStyle='rgba(200,225,240,.45)';c.lineWidth=1;c.strokeRect(x-1.5,y-1.5,w+3,21);
  c.font='bold 9px sans-serif';c.textAlign='left';c.fillStyle='#fff4d8';c.fillText(e.label||ET.ngoyisl.name,x+2,y+8);
  c.fillStyle='#181018';c.fillRect(x+1,y+11,w-2,6);c.fillStyle='#4a1a1f';c.fillRect(x+2,y+12,w-4,4);
  c.fillStyle=e.hp<e.max*.5?'#e0402a':'#f07028';c.fillRect(x+2,y+12,Math.round((w-4)*f),4);c.fillStyle='#ffb070';c.fillRect(x+2,y+12,Math.round((w-4)*f),1);
  c.restore();if(typeof kyEnemyTags==='function')kyEnemyTags(e,x+2,y+28,true)}
/* Dec 18 (Brandon: "a defeat animation ... for the players"): before the defeat screen (src/kuygameover.js) the party falls.
   On land each one collapses forward, toward the enemy, from the feet (backward would carry them off the screen's edge), Liwen a moment after the hero; at sea the giant wave comes over and the
   wampo capsizes, rolling over and sinking under the swell with both of them. */
/* Gemini's frames (art/kuyfi/ko_<look>.png, tools/kuyfi_ko.py): hit, one knee, falling, fallen, eleven game frames each, drawn
   standing where the figure stood (its right edge, its feet on the ground); the coded fall is kept for any look without them */
const kyKoOk=l=>typeof KYKOI!=='undefined'&&KYKOI.hero&&KYKOI.hero[l]&&KYKOI.hero[l].every(i=>i.complete&&i.naturalWidth);
const kyKoWampoOk=()=>typeof KYKOI!=='undefined'&&KYKOI.wampo&&KYKOI.wampo.every(i=>i.complete&&i.naturalWidth);
function kyKoFrame(c,look,t,rx,py,hh){const F=KYKOI.hero[look],i=Math.max(0,Math.min(3,Math.floor(t/11))),im=F[i],k=hh*.97/128,w=im._w*k,h=im._h*k;
  c.drawImage(im,Math.round(rx-w),Math.round(py-h),Math.round(w),Math.round(h));return true}
function kyKoXf(c,px,py,who,rx,hh){if(!B||B.koF==null)return false;let t=frame-B.koF;const look=who==='p'?'liwen':heroLook();
  if(B.kyIsl){if(kyKoWampoOk()&&kyKoOk(look)){if(who==='p')t-=6;if(t>=30)return true;if(who==='h')return kyKoFrame(c,look,t,rx,py,hh);return false}   // in the wampo: the first blows, then the capsized canoe takes them
    const k=Math.min(1,Math.max(0,(t-30)/60)),e=k*k*(3-2*k),X=LW-44,Y=150,sink=Math.max(0,(t-60)/70)*34;
    c.translate(X,Y+Math.min(34,sink));c.rotate(-e*2.1);c.translate(-X,-Y);if(t>70)c.globalAlpha=Math.max(.15,1-(t-70)/90);return false}
  if(who==='p')t-=10;if(t<0)return false;
  if(rx!=null&&kyKoOk(look))return kyKoFrame(c,look,t,rx,py,hh);
  const k=Math.min(1,Math.max(0,t/34)),e=k*k;
  c.translate(px,py+e*2);c.rotate(-e*1.45+(k>=1?Math.sin(Math.min(1,(t-34)/12)*Math.PI)*.06:0));c.translate(-px,-py);if(t>60)c.globalAlpha=Math.max(.55,1-(t-60)/60);return false}
/* Liwen: her frames at the place and size the partner is drawn (kuyfi.js kyDrawPartner: her right edge, feet at 136) */
function kyKoPartner(c){if(!B||B.koF==null||!kyKoOk('liwen'))return false;let t=frame-B.koF-(B.kyIsl?6:10);if(t<0)return false;
  if(B.kyIsl&&kyKoWampoOk()&&t>=24)return true;
  let hw=40,hh=64;try{const cv=ctCharSpriteBig(heroLook(),'left',0);hw=cv.width;hh=cv.height}catch(e){}
  return kyKoFrame(c,'liwen',t,B.kyIsl?LW-88+hw-6:LW-86,136,hh)}   // on land she falls just left of where the hero lies, so the two never land on each other
{const _dp=kyDrawPartner;kyDrawPartner=function(c){if(!(B&&B.koF!=null)||B.kyIsl)return _dp.apply(this,arguments);
  if(kyKoPartner(c))return;c.save();kyKoXf(c,LW-28,138,'p');const r=_dp.apply(this,arguments);c.restore();return r}}
/* Dec 18 (Brandon: "a defeat animation for the island"): when the last blow lands, Kuyfi Mongelechi Wapi roars once (the screen
   shakes, a flash), then sinks back into the sea, leaning as it goes: the stones of its back break off and fall, each throwing up
   a splash; foam boils all along the waterline and spray climbs its sides; last, rings of foam spread where it went down. The
   part under the water is cut off at the waterline, so it truly goes under. Through Game 1's DEFEAT driver (src/defeat.js). */
if(typeof DEFEAT!=='undefined')DEFEAT.ngoyisl={T:340};
{const _dd=drawDefeat;drawDefeat=function(c){const A=B&&B.defA;if(!A||A.done||A.k!=='ngoyisl')return _dd.apply(this,arguments);
  const e=A.e,cvs=enemyCanvas('ngoyisl',ET.ngoyisl.bs,10),W=cvs.width,H=cvs.height,cx=e._cx||W/2,y0=e._y!=null?e._y:0,wat=(e._bse||160)-2;
  if(!A.P){A.P=[];A.f=frame;B.flash=12;try{dRumble(1.2,.35)}catch(err){}}
  const n=Math.max(0,Math.min(6,frame-A.f));A.f=frame;
  for(let i=0;i<n&&A.t<A.T;i++){A.t++;const t=A.t;
    if(t===44){try{dRumble(3,.4)}catch(err){}}
    if(t>50&&t<240&&t%3===0){const s=Math.min(1,(t-44)/220);A.P.push({k:'st',x:cx+(Math.random()-.5)*W*.75,y:y0+s*H*.9+Math.random()*30,vx:(Math.random()-.5)*.6,vy:0,r:2+Math.random()*3})}
    if(t>44&&t<290&&t%2===0)for(let q=0;q<2;q++)A.P.push({k:'sp',x:cx+(Math.random()-.5)*W*.9,y:wat,vx:(Math.random()-.5)*1.2,vy:-1.5-Math.random()*2.6,l:30+Math.random()*20,r:1+Math.random()*1.5});
    for(const p of A.P){if(p.k==='st'){p.vy+=.12;p.x+=p.vx;p.y+=p.vy;if(p.y>=wat){p.dead=1;for(let q=0;q<5;q++)A.P.push({k:'sp',x:p.x,y:wat,vx:(Math.random()-.5)*1.6,vy:-1-Math.random()*2,l:24,r:1+Math.random()});if(Math.random()<.3)try{dThud(.6)}catch(err){}}}
      else{p.vy+=.09;p.x+=p.vx;p.y+=p.vy;if(--p.l<=0||p.y>wat+2)p.dead=1}}
    A.P=A.P.filter(p=>!p.dead)}
  const t=A.t,u=Math.max(0,Math.min(1,(t-44)/250)),sk=u*u*(3-2*u),shx=t<60?(Math.random()-.5)*4*(1-t/60):Math.sin(t/3)*.8*(1-u),dy=sk*(H+12),rot=Math.sin(u*Math.PI*.6)*.07;
  if(t<60)B.shake=Math.max(B.shake||0,4);
  const IF=typeof KYKOI!=='undefined'&&KYKOI.isl&&KYKOI.isl.every(i=>i.complete&&i.naturalWidth)?KYKOI.isl:null;
  if(IF){/* Gemini's four frames (art/kuyfi/def_ngoyisl.png): struck, sinking, going under, asleep; each melts into the next, and the
     sleeping island fades into the sea at the end. In register: frame 1 stands where the battle sprite stood, its foot on the waterline */
    const fw=KYKO.isl.fw/2,k=fw/KYKO.isl.w*2,w=IF[0].naturalWidth*k/2*1,h=IF[0].naturalHeight*k/2,x=Math.round(cx-fw/2-KYKO.isl.fx/2+shx),y=Math.round(y0+H-3-h);
    const seg=[[0,70],[70,150],[150,230],[230,290]],end=t>300?Math.max(0,1-(t-300)/(A.T-300)):1;
    let a=0;for(let q=0;q<4;q++)if(t>=seg[q][0])a=q;const fade=a<3?Math.max(0,Math.min(1,(t-seg[a+1][0]+24)/24)):0;
    c.save();c.globalAlpha=end*(1-fade);c.drawImage(IF[a],x,y,Math.round(w),Math.round(h));if(fade>0){c.globalAlpha=end*fade;c.drawImage(IF[a+1],x,y,Math.round(w),Math.round(h))}
    if(t<70){c.globalCompositeOperation='lighter';c.globalAlpha=(1-t/70)*.3;c.drawImage(IF[0],x,y,Math.round(w),Math.round(h))}c.restore()}
  else   if(dy<H+10){c.save();c.beginPath();c.rect(0,0,LW,wat+3);c.clip();c.translate(cx+shx,wat);c.rotate(-rot);c.scale(-1,1);c.drawImage(cvs,-Math.ceil(W/2),y0-wat+dy);
    if(t<70){c.globalCompositeOperation='lighter';c.globalAlpha=(1-t/70)*.35;c.drawImage(cvs,-Math.ceil(W/2),y0-wat+dy)}c.restore()}
  // the foam boiling along the waterline, wider than the creature, fading once it is gone
  const fa=t<44?0:t<300?Math.min(1,(t-44)/30):Math.max(0,(A.T-t)/40);
  if(fa>0){c.save();for(let i=0;i<26;i++){const x=cx-W*.55+i*W*1.1/25+Math.sin(t/7+i)*3,r=6+((i*7)%5)+Math.sin(t/5+i*2)*2;
      c.fillStyle='rgba(225,242,248,'+(.55*fa).toFixed(2)+')';c.beginPath();c.ellipse(x,wat+1,r*1.4,r*.55,0,0,6.283);c.fill()}
    c.fillStyle='rgba(255,255,255,'+(.35*fa).toFixed(2)+')';c.fillRect(Math.round(cx-W*.5),Math.round(wat-1),Math.round(W),2);c.restore()}
  // rings where it went down
  if(t>250){c.save();for(let k=0;k<3;k++){const v=((t-250)/90+k*.33)%1;c.strokeStyle='rgba(225,242,248,'+(.5*(1-v)*Math.min(1,(A.T-t)/30)).toFixed(2)+')';c.lineWidth=1.5;
      c.beginPath();c.ellipse(cx,wat+2,20+v*W*.6,4+v*10,0,0,6.283);c.stroke()}c.restore()}
  for(const p of A.P){if(p.k==='st'){c.fillStyle='#5a5448';c.fillRect(Math.round(p.x),Math.round(p.y),Math.round(p.r),Math.round(p.r));c.fillStyle='#7a7262';c.fillRect(Math.round(p.x),Math.round(p.y),Math.round(p.r),1)}
    else{c.fillStyle='rgba(230,245,255,'+Math.min(1,p.l/20).toFixed(2)+')';c.fillRect(Math.round(p.x),Math.round(p.y),Math.max(1,Math.round(p.r)),Math.max(1,Math.round(p.r)))}}
  if(A.t>=A.T){A.done=1;e.dead=true;e.fadeT=0;victory()}}}
/* while the party is falling before the defeat screen, nothing reopens the battle menu */
{const _bm=battleMenu;battleMenu=function(){if(!B||B.koF!=null)return;return _bm.apply(this,arguments)}}
/* Dec 18 (Brandon: "in the wampo, the players appear to be floating. Make them grounded in the wampo and move with the motion of
   the wampo in the water"): the two stand down in the canoe (feet below the gunwale, the near side of the hull drawn over them),
   and the canoe, the hero and Liwen share one motion: the swell lifting and dropping them, and a slow roll around the hull's middle.
   The waves in front (sea_front) keep their own motion. */
/* Dec 19 (Brandon: the party went out of view in battle): the wampo and the two in it ride 26 px higher, above the battle menu */
function kyBoatXf(c){if(!B||!B.kyIsl)return;c.translate(0,-26);const X=LW-44,Y=152,bob=Math.sin(frame/18)*1.6+Math.sin(frame/7.3)*.4,r=Math.sin(frame/23)*.035;
  c.translate(X,Y+bob);c.rotate(r);c.translate(-X,-Y)}
/* Dec 18 (Brandon: "after winning the island battle, I didn't get the rew power in my inventory"): the weather words lived only in
   the battle menu (Llamar · -pe · Mütrümün). Now they are listed where the player looks for what they have: under Dungun (words
   learned), each weather word with its -pe form and what it does, «fütra rewrewngepe» among them once the island is beaten; and
   in Chemkün (items) the giant waves show as a word of power, with where to use it. */
{const _vl=vocabLines;vocabLines=function(){const ls=_vl.apply(this,arguments),F=S.flags||{};if(!F.ky_pe||typeof KY_WX==='undefined')return ls;
  ls.push(N('— Palabras del clima, con -pe (en batalla: Newen · -pe · Mütrümün) —','— Weather words, with -pe (in battle: Newen · -pe · Mütrümün) —'));
  for(const k in KY_WX){if(k==='amule'&&!F.ky_amulepe)continue;if(k==='rew'&&!F.ky_rew)continue;const W=KY_WX[k];ls.push(L('',W.f[0],W.es,W.en))}
  return ls}}
{const _io=itemOpts;itemOpts=function(){const o=_io.apply(this,arguments);if(B||!(S.flags&&S.flags.ky_rew))return o;const en=S.gloss==='en';
  o.push({m:'Fütrake rew · fütra rewrewngepe',g:en?'word of power, the giant waves: use it in battle (Newen · -pe · Mütrümün)':'palabra de poder, las olas gigantes: se usa en batalla (Newen · -pe · Mütrümün)',v:'kyrew_info',dis:true});return o}}

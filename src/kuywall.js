/* ============================================================
   KUYFI MAPU: THE CARVED WALLS (wirin kura)
   Seven engraved stones, carved by people who had seen the forgetting come before. One stands in the ruined hall of the
   present, in front of the whirl; the other six are scattered through the past. Each tells a piece of what Ngoymatulfe is,
   where it comes from and how it works, and shows a picture (Gemini art wall_0..wall_6 when present; a scratched slab
   until then). Reading all seven earns a piwke. Tile: 'Ŵ' (solid; face it and press A). Flags: kq_wall_<i>, kq_walls.
   ============================================================ */
const KQ_WALLS=[
 {map:'kp_heart',x:8,y:9,
  t:L('Wirin kura','Ñamlu dungu mew wefi Ti Fütra Ngoymatulfe.','Una piedra tallada, más vieja que la sala, medio tapada por el derrumbe: «De las palabras perdidas nació el gran olvido».','A carved stone, older than the hall, half buried by the rubble: "From the lost words the great forgetting was born".'),
  l:[N('Los dibujos están gastados, pero se leen: una familia que se va a la ciudad, una escuela, una boca tapada con una mano. Debajo, una niebla que sube de todas esas bocas y se junta en una sola figura con cuernos.','The carvings are worn, but they can be read: a family leaving for the city, a school, a mouth covered by a hand. Beneath, a fog rising from all those mouths and gathering into one horned figure.'),
    N('Alguien talló esto mucho antes de que tú llegaras aquí. Ya sabían lo que era: no un animal, no un espíritu de un lugar. El olvido mismo, juntado hasta tener cuerpo. Está hecho de las palabras que se llevó; por eso, cuando se rompe, las palabras vuelven.','Someone carved this long before you came here. They already knew what it was: not an animal, not the spirit of a place. Forgetting itself, gathered until it had a body. It is made of the words it took; that is why, when it breaks, the words come back.'),
    N('Al pie de la piedra, una última línea, más honda que las otras: «Solo se lleva lo que se supo. Lo que nunca se aprendió no lo puede tocar». Y una escalera de hojas que baja hacia abajo del dibujo.','At the foot of the stone, one last line, cut deeper than the others: "It only takes what was known. What was never learned it cannot touch." And a ladder of pages going down below the picture.')]},
 {map:'k_mawida',x:12,y:3,
  t:L('Wirin kura','Pukem mew küpakey ñi pu kona: Ifünche, pire trewa, kom.','«En invierno vienen sus sirvientes: el Ifünche, los perros de nieve, todos».','"In winter come its servants: the Ifünche, the snow dogs, all of them".'),
  l:[N('Una piedra parada entre los árboles, con nieve en los surcos. Muestra una boca cosida, perros, pájaros de hielo, y detrás de todos ellos una sombra sin cara que los empuja.','A stone standing among the trees, snow in its grooves. It shows a sewn mouth, dogs, birds of ice, and behind them all a faceless shadow pushing them on.'),
    N('«Aquí no tiene cuerpo», dice la talla. «Todavía no se ha perdido nada con qué hacérselo. Por eso manda a los que el lof ya conoce y ya teme, y los hace robar lo que siempre robaron en los cuentos: el aliento, los nombres, las canciones de los que duermen.»','"Here it has no body," the carving says. "Nothing has been lost yet to make one from. So it sends the ones the lof already knows and already fears, and makes them steal what they always stole in the stories: the breath, the names, the songs of those who sleep."'),
    N('«Temen la lengua. Háblales como se debe y se van.»','"They fear the language. Speak to them as one should and they go."')]},
 {map:'k_winkul',x:8,y:4,
  t:L('Wirin kura','Kuyfi mew müley, fachantü mew müley, wüle mew ka müley.','«Está en el pasado, está hoy, y está también en el mañana».','"It is in the past, it is today, and it is in tomorrow too".'),
  l:[N('En la ladera, una piedra con una sola línea larga tallada de punta a punta, y nudos en la línea: muchos nudos. En cada nudo, una figura pequeña con la boca tapada.','On the hillside, a stone with a single long line carved end to end, and knots along the line: many knots. At each knot, a small figure with its mouth covered.'),
    N('«No camina por los años como camina la gente», dice la talla. «Es largo en el tiempo. Donde se corta un hilo entre una abuela y un nieto, ahí está; y está en todos esos lugares a la vez, más grueso donde más se perdió.»','"It does not walk through the years the way people walk," the carving says. "It is long in time. Wherever a thread between a grandmother and a grandchild is cut, there it is; and it is in all those places at once, thickest where most was lost."'),
    N('«Si lo golpean en un año, se corre por su propio largo hacia los otros. Hacia atrás, donde las palabras están enteras. Hacia adelante, donde ya casi no quedan.»','"If it is struck in one year, it slides along its own length to the others. Backward, where the words are whole. Forward, where almost none are left."')]},
 {map:'k_lafken',x:24,y:12,
  t:L('Wirin kura','Kiñe ñuke pi: «Dungulayay tañi pu püñeñ».','«Una madre dijo: mis hijos no hablarán».','"A mother said: my children will not speak".'),
  l:[N('Junto al lago helado, una piedra tallada con cuidado, casi con ternura: una mujer con dos niños, la mano sobre las dos bocas, y de su propia boca una línea que baja y se vuelve una torre.','By the frozen lake, a stone carved with care, almost with tenderness: a woman with two children, her hand over both mouths, and from her own mouth a line that goes down and becomes a tower.'),
    N('«Los castigaban por hablar. Ella juró, en voz alta, que los suyos no hablarían nunca, para que nunca los golpearan. Lo hizo por amor. Y como lo dijo con palabras, tuvo fuerza de palabra: fue el primer lan kewün, la primera lengua muerta en una casa.»','"They were beaten for speaking. She swore, out loud, that hers would never speak, so that they would never be beaten. She did it out of love. And because she said it with words, it had the strength of words: it was the first lan kewün, the first dead tongue in a house."'),
    N('«De ese juramento subió la niebla. Y cuando el gran olvido habla con voz de juramento, es su voz la que usa: no tiene palabras propias.»','"From that oath the fog rose. And when the great forgetting speaks with the voice of an oath, it is her voice it uses: it has no words of its own."')]},
 {map:'k_lelfun',x:14,y:2,
  t:L('Wirin kura','Epu ad niey ti lan kewün: ngoymakelu, ka chumkawnorume kimkenolu.','«La lengua muerta tiene dos caras: los que olvidan, y los que nunca llegaron a saber».','"The dead tongue has two faces: those who forget, and those who never came to know".'),
  l:[N('En medio de la llanura, una piedra ancha con dos dibujos uno sobre otro. Arriba, la niebla con cuernos sobre gente que deja caer palabras de las manos. Abajo, una torre de tres pisos hecha de gente gris, y en la punta una mujer.','In the middle of the plain, a wide stone with two pictures one above the other. Above, the horned fog over people letting words fall from their hands. Below, a tower of three floors made of grey people, and at the top a woman.'),
    N('«El olvido trabaja sobre el que habla, palabra por palabra. La torre se hace con los que nunca recibieron: los niños sin primeras palabras, los que tuvieron palabras pero no cómo juntarlas, los que ya no saben conversar. La torre no puede alzarse mientras la niebla esté encima: la niebla es su aliento.»','"The forgetting works on the one who speaks, word by word. The tower is built from those who never received: children without first words, those who had words but no way to join them, those who can no longer converse. The tower cannot rise while the fog is over it: the fog is its breath."'),
    N('«Rompe la niebla y verás la torre. Son una sola cosa mirada desde las dos puntas.»','"Break the fog and you will see the tower. They are one thing seen from both ends."')]},
 {map:'kd2',x:5,y:2,
  t:L('Wirin kura','Faw langümngelayay. Dungukeaiñ müten.','«Aquí no se le puede matar. Solo hay que seguir hablando».','"Here it cannot be killed. One has only to keep speaking".'),
  l:[N('En la pared de la cueva, una piedra encajada entre las raíces: un círculo de gente alrededor de un fuego, todas las bocas abiertas, y la niebla afuera del círculo, delgada, retirándose.','In the cave wall, a stone set among the roots: a circle of people around a fire, every mouth open, and the fog outside the circle, thin, drawing back.'),
    N('«En este tiempo no tiene cuerpo que romper. Lo único que lo hace retroceder es lo que lo hizo nacer, al revés: que nadie deje de hablar. Que la canción se cante entera. Que la niña aprenda todo lo que la abuela sabrá.»','"In this time it has no body to break. The only thing that drives it back is what gave it birth, in reverse: that no one stops speaking. That the song be sung whole. That the girl learn everything the grandmother will know."'),
    N('Y más abajo, apurado, como añadido después: «No cambies lo que pasó. Sostén el hilo.»','And lower down, hurried, as if added later: "Do not change what happened. Hold the thread."')]},
 {map:'k_lil',x:12,y:2,
  t:L('Wirin kura','Wüle püle amuy. Iney inayafi?','«Se fue hacia el mañana. ¿Quién lo seguirá?»','"It went toward tomorrow. Who will follow it?"'),
  l:[N('En lo alto del acantilado, la última piedra, la más gastada. Una ciudad de torres altas como no hay ninguna, y sobre ella la niebla con cuernos, enorme, entera. Al pie de la ciudad, una figura chica mirando hacia arriba.','High on the cliff, the last stone, the most worn. A city of towers taller than any there is, and over it the horned fog, enormous, whole. At the foot of the city, a small figure looking up.'),
    N('«Hacia adelante es donde más fuerte está, si nada cambia. Allá espera, juntando sus pedazos. Algún día alguien tendrá que seguirlo hasta allá, y más allá todavía.»','"Forward is where it is strongest, if nothing changes. There it waits, gathering its pieces. One day someone will have to follow it there, and further still."'),
    N('No hay más dibujos. Donde debería seguir la piedra, hay roca lisa, sin tallar.','There are no more pictures. Where the stone should go on, there is bare rock, uncarved.')]}];
/* the tile */
var TILEX=TILEX||{};
TILEX['Ŵ']={draw(c,X,Y,x,y){const i=KQ_WALLS.findIndex(w=>w.map===CUR&&w.x===x&&w.y===y),read=i>=0&&S.flags['kq_wall_'+i];
    ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.3)');R(c,X+2,Y-6,12,21,'#3a3630');R(c,X+3,Y-5,10,19,'#6a6458');R(c,X+4,Y-4,8,2,'#8a8478');
    const g=[[5,-1,6,1],[5,2,4,1],[10,2,1,1],[5,5,6,1],[6,8,3,1],[10,8,1,1],[5,11,6,1]];for(const [a,b,w,h] of g)R(c,X+a,Y+b,w,h,read?'#e8d8a0':'#3a3630');
    if(read&&frame%60<30)R(c,X+8,Y-7,1,1,'#fff4c0')},
  act(x,y){const i=KQ_WALLS.findIndex(w=>w.map===CUR&&w.x===x&&w.y===y);if(i<0)return say([N('Una piedra tallada, ilegible.','A carved stone, unreadable.')]);return kqWallRead(i)}};
function kqWallRead(i){const W=KQ_WALLS[i],F=S.flags;KQW.show=i;
  const done=()=>{KQW.show=-1;if(!F['kq_wall_'+i]){F['kq_wall_'+i]=1;F.kq_walls=(F.kq_walls||0)+1;persist();if(typeof showBanner==='function')showBanner('Wirin kura '+F.kq_walls+'/'+KQ_WALLS.length,S.gloss==='en'?'carved stone read':'piedra tallada leída');
      if(F.kq_walls>=KQ_WALLS.length)gainPiwke([N('Has leído las siete piedras. Lo que sabían los que las tallaron, ahora lo sabes tú. Entre los surcos de la última había algo rojo, esperando.','You have read all seven stones. What those who carved them knew, you know now. Between the grooves of the last one was something red, waiting.')])}};
  say([W.t].concat(W.l),done)}
const KQW={show:-1};
/* the picture over the dialogue while a wall is being read: Gemini's panel when it is in, a scratched slab until then */
function OVW(c){if(KQW.show<0||!active)return;const i=KQW.show,im=(typeof GEMI!=='undefined'&&GEMI.en&&GEMI.en['wall_'+i]);
    const PW=150,PH=118,px=Math.round((LW-PW)/2),py=8;c.save();c.fillStyle='rgba(10,8,16,.85)';c.fillRect(px-3,py-3,PW+6,PH+6);
    if(im&&im.complete&&im.naturalWidth){const s=Math.min(PW/im.naturalWidth,PH/im.naturalHeight),w=Math.round(im.naturalWidth*s),h=Math.round(im.naturalHeight*s);c.drawImage(im,px+Math.round((PW-w)/2),py+Math.round((PH-h)/2),w,h)}
    else{R(c,px,py,PW,PH,'#56504a');R(c,px+3,py+3,PW-6,PH-6,'#6e665c');c.strokeStyle='#2e2a26';c.lineWidth=2;c.beginPath();
      const seed=i*7+3;for(let k=0;k<9;k++){const a=(k*2.4+seed)%6.28,r=14+((k*37+seed*5)%26),cx=px+PW/2+Math.cos(a)*(PW/3),cy=py+PH/2+Math.sin(a)*(PH/3);c.moveTo(cx-r/2,cy);c.lineTo(cx+r/2,cy+((k%3)-1)*6)}c.stroke();
      c.fillStyle='#2e2a26';c.beginPath();c.arc(px+PW/2,py+PH/2,10+(i%3)*3,0,6.28);c.fill();c.fillStyle='#6e665c';c.beginPath();c.arc(px+PW/2,py+PH/2,6,0,6.28);c.fill()}
    c.restore()}
/* placing the stones */
for(const W of KQ_WALLS){const m=MAPS[W.map];if(!m)continue;m.rows=m.rows.map((r,y)=>y===W.y?r.slice(0,W.x)+'Ŵ'+r.slice(W.x+1):r)}

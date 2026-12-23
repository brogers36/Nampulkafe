const fs=require('fs');const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType,ShadingType,LevelFormat}=require('docx');
const F='Arial',G='1B3A1E';
const run=(t,o={})=>new TextRun({text:t,font:F,size:22,color:G,...o});
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?run(x):x)});
const Bd=t=>run(t,{bold:true}),It=t=>run(t,{italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[run(t,{size:32,bold:true})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[run(t,{size:26,bold:true})]});
const LI=(t,l=0)=>new Paragraph({numbering:{reference:'b',level:l},spacing:{after:60},children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?run(x):x)});
const PR=t=>P([Bd('Proposal. '),...(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?run(x):x)]);
const RV=t=>P([Bd('For your review: '),run(t)]);
const W=9360;
const tbl=(cols,rows)=>{const w=cols.map(c=>c[1]);return new Table({width:{size:W,type:WidthType.DXA},columnWidths:w,rows:[
  new TableRow({tableHeader:true,children:cols.map(([h,cw])=>new TableCell({width:{size:cw,type:WidthType.DXA},shading:{type:ShadingType.CLEAR,fill:'DDEBDD',color:'auto'},margins:{top:60,bottom:60,left:90,right:90},children:[P([Bd(h)],{spacing:{after:0}})]}))}),
  ...rows.map(r=>new TableRow({children:r.map((c,i)=>new TableCell({width:{size:w[i],type:WidthType.DXA},margins:{top:60,bottom:60,left:90,right:90},children:String(c).split('\n').map(line=>new Paragraph({spacing:{after:40},children:[run(line,{size:19})]}))}))}))]})};
const kids=[];const add=(...x)=>kids.push(...x);
add(new Paragraph({children:[run('Kuyfi Mapu · The time eddy',{size:40,bold:true})]}),
 P([It('Design working document · the secret grammar region, its loop, its grammar and its new enemies · 17 December 2026 · revised with your decisions')]),
 P('You chose the eddy and a whole new set of enemies for it (16 December). This document sets out the place, the story, how the repeating day works, what each piece of grammar does there, the enemies and bosses, the rewards, and what building it takes. What is already canon in Kuyfi Mapu is stated plainly; everything new is marked as a proposal so you can accept, change or strike it. Mapudungun forms I am not sure of are flagged for review. Nothing has been built yet.'));
add(H1('1. In one paragraph'),
 P('A day that Ngoymalchefe tore out of the time stream keeps repeating, from morning to nightfall, in Ellkachi Mapu, a lof whose name nobody else remembers. In that day the language has lost its "after": people speak only in the bare present, so nothing they plan ever comes, and nothing they did ever stays done. The player enters through an eddy in the time stream that opens only once all seven carved walls have been read. Inside, how you say something in time decides what happens in time: say it with -a- and it will be there later in the loop; with -ke- and it happens every loop; with -le- and it stays as it is; with -rke- and the past it reports appears; with -we- and it stays done when the day starts over. The day is broken by carrying it all the way to its evening, when the gathering that was stolen can finally happen. Then its heart is fought.'));
add(H1('2. Place, entrance and when it can be played'),
 P([Bd('Canon. '),run('There are seven wirin kura, carved stones: one in the ruined hall of the present, in front of the whirl, and six scattered through the past. Reading all seven sets kq_walls and gives a piwke (src/kuywall.js).')]),
 PR('Reading the seventh stone shows a carving none of the others has: a sun drawn twice, the second one unfinished. The next time the player passes through the time stream (any of the travels in src/kuytime.js), a small eddy turns off the main current, and the player can choose to be pulled into it. It is optional and secret: nothing in the main quest needs it, but the finale is easier with what it gives.'),
 PR('Playable from the moment the seventh stone is read until the tower rises. After the tower it stays reachable from the arena menu, like the other secret bosses, so a player who finished the game can still clear it.'),
 P([Bd('Decided (17 December). '),run('The entrance is in the time stream.')]));
add(H1('3. The story'),
 PR('The stolen day is the day of a trawün. The lonko of that lof had gathered everyone to hand on the words of the lof to the young ones before winter. Ngoymalchefe took the day before evening came, so the words were never handed on, and that lof forgot itself. Its people are still in the day, repeating their morning. Only one of them half-remembers: Antüray, a girl who keeps count of the days with stones and notices that she has put down the same stone many times.'),
 PR('The forgetting did not take their words. It took the shape of time in their words: they can say what is, but not what will be, what always is, what is said to have been, or what is already done. That is why the day cannot move. Each tense or aspect the player brings back lets one more part of the day go forward.'),
 PR('When the day finally reaches its evening, the trawün happens. The lonko speaks the words he never got to say, Antüray puts down her last stone, and the eddy closes. What the lof hands on that evening is the player\'s reward (section 7). The last carved image, finished at last, shows how Ngoymalchefe can lift a day out of time, which foreshadows the oaths being scattered through time at the end of Kuyfi Mapu.'),
 P([Bd('Decided (17 December). '),run('The lof is Ellkachi Mapu; the girl is Antüray. Still open: the lonko\'s name.')]),RV('the stolen day being a trawün for handing on words (not a ceremony, so nothing sacred is staged). Also: Wente lof already exists in the game (its lonko teaches -a-); is the closeness of Ellkachi Mapu intended, or should the two be told apart in the dialogue?'),
 P([Bd('How it differs from Upewtuwün in Kewün. '),run('Upewtuwün restores colour by restoring words. The eddy is about time, not colour: the day looks complete from the start, but it will not move forward. I have kept colour-restoring out of it so the two secret lands do not feel alike.')]));
add(H1('4. The repeating day'),
 PR('The day has three parts: morning, noon and evening. It moves forward when the player rests at one of the lof\'s three kütral, or when a puzzle\'s step makes time pass. At nightfall (or when the party falls in battle) the day starts over in the morning.'),
 P('What carries over from one loop to the next:'),
 LI('the player\'s words, items, health and level (the player is outside the loop);'),
 LI('anything made habitual with -ke- (it now happens every loop);'),
 LI('anything sealed as done with -we- (it stays done);'),
 LI('Antüray\'s count: she remembers the player from the second loop on, and her stones show how many loops have passed.'),
 P('Everything else resets: doors close again, people return to their places, the river goes back to its morning level.'),
 PR('No timer. The day only moves when the player chooses (resting or finishing a step), so nobody is rushed, which matters in a learner game. The pressure comes from the reset, not from a clock.'),
 RV('the names of the three parts of the day as shown on screen. The game already uses «puliwen, rangiantü» on a carved stone in Pukem, so I will use puliwen (morning) and rangiantü (noon) to match; please check konün antü (sunset) or give the evening\'s name.'));
add(H1('5. The grammar, one district at a time'),
 P('The lof has four districts around its central field, each opened by one piece of grammar, and the field itself needs them combined. Two of the five are already in the game in battle (-ke- and -le- through Kimün, -a- through the promises), so here they reach the overworld; -rke- and -we- are new to Kuyfi. The rule of the eddy, said once by Antüray and then left to the player: what you say in time becomes time.'));
add(tbl([['Grammar',1500],['What it does in the eddy',3700],['Example puzzle',2560],['Forms (to review)',1600]],[
 ['-ke- habitual','A habit you state about something happens every loop from then on.','The guard dog never lets you past at noon. Say «umawtukey ti trewa»: from the next loop, it sleeps at noon every day.','umawtukey\nkonkey\nleufükey?'],
 ['-le- stative','What is in motion stays in the state you name, until the day starts over.','A log bridge rolls in the current. Say what it is doing at the moment it lies flat, and it stays flat while you cross.','witraley\nanüley\nlefley'],
 ['-a- future','Something said with -a- will be there in the next part of the day.','The ford is too deep. In the morning, tell the boatman «küpaan rangi antü mew»; at noon he is waiting with his canoe.','küpaan\namuan\nküpaay'],
 ['-rke- reportative','Repeat what someone says happened, with -rke-, and that past appears as a faded scene you can walk through.','An old woman says a path once ran behind the ruka. Say it back with -rke-: the old path shows, with the door it led to.','amurkey\nmülerkey'],
 ['-we- \'ya\'','Say that something is already done, and it stays done when the day starts over.','After you have mended the fence, «küpawey» or similar seals it: the next loop starts with the fence mended.','küpawey\namuwey'],
 ['All of them','The central field: the trawün can only happen when the day has a future, habits, a past and things already done.','Bring the people to the field in the evening: each is held back by a different piece of time.','(combinations)']]),
 P(''),
 RV('every form in the right-hand column and in the puzzle examples, above all the -rke- and -we- forms and «leufükey». The -we- use leans on your ruling that -we- means roughly \'ya\' and does not extend; if «küpawey» is not the right example of \'ya está hecho\', I will build the puzzles round whatever forms you give.'),
 P([Bd('Decided (17 December): -afu- (\'would have\') is in. '),run('It is the last piece, found only in the heart of the eddy: Antüray asks what would have happened if the day had reached its evening, and the answer has to be said with -afu-.')]));
add(H1('6. The new enemies'),
 P('A whole new set (names ruled by Brandon, 17 December; Rusted Aeon\'s still to come), none of them from Kewün and none of them a Kewün boss. They are creatures of stopped and broken time, not beings from Mapuche tradition, so nothing sacred or real is turned into an enemy (no pewen, no Trengtreng or Kaykay). Each is built around a piece of grammar the battle system already has, so the eddy gives Kimün, the promises and the new damaging roots a real job. The Mapudungun names are Brandon\'s; the English working names are kept in brackets for reference.'));
add(tbl([['Working name',1650],['Looks like',2700],['What it does',2700],['How you beat it',2310]],[
 ['llampüdken wekufü\n(the Echo)','A grey moth whose wings are patterned with open mouths.','Says your last word back: if you use the same root two rounds running, the second hit bounces back at you.','Vary your words. Any root works the first time.'],
 ['füw wekufü\n(the Rewinder)','A figure of wound thread that unspools backwards.','At the end of each round it goes back to the health it had the round before.','kutrantu- (sickness stops the rewinding), or name its habit with Kimün (-key).'],
 ['inagkülelu\n(the Late Shadow)','A shadow come loose from its body, stretched like evening.','Shows its attack a round early, then hits very hard.','A pending -a- promise halves the late blow: you saw it coming.'],
 ['fütra witrakünulelu\n(the Stopped One)','Caught mid-stride, crusted with frost of frozen light.','Takes no damage while it stands stopped.','Say what it is doing with Kimün (-ley); then every hit lands.'],
 ['miyawmiyawmekelu\n(the Circler)','A dog-like shape made of a closed ring.','Walks a set three-round cycle that ends in a blow to the whole party.','wüñotreka- breaks the cycle back to its start.'],
 ['rüngküyawlu\n(the Rumour)','A thread of smoke with whispering mouths.','Hidden: you cannot target it, and it chips at everyone.','kintuyu (or kintuiñ) finds it; trafo- scatters it.'],
 ['konantü wekufü\n(the Dusk Eater)','A dusk-coloured moth that dims the light around it.','Eats one newen a round.','Cannot eat newen while a promise (-a-) is pending.'],
 ['puliwen wekufü\n(the Stuck Morning)','A small figure carrying the same water jug over and over.','Harmless alone; heals the others every round, always the same way.','Its habit named (-key) ends the healing; lef- sends it home.'],
 ['Rusted Aeon\n(Brandon\'s design; name to come)','A hunched shell of mossy stone plates with an ammonite on its back, a beaked stone head, a stone hand gripping a spear, roots hanging below.','The oldest thing in the day, there before it was stolen: a stone crust takes most blows, and every third round it hurls a stone at the whole party.','trafo- breaks its crust (and hits harder for it); then any word lands.']]),
 P(''),
 P([Bd('Minibosses. '),run('Two, one at each turn of the day.')]),
 PR('Rangiantü wekufü, the Keeper of Noon, a tall figure holding the sun still at its height. While it stands, the day cannot move past noon. Its fight alternates between a frozen state (beaten with -le-) and a burning state (rain or wind with -pe). Beaten, the day can reach the evening for the first time.'),
 PR('Rakikurafe, the Counter of Days, an old shape made of Antüray\'s stones, which heals itself every round by counting one more. Each round the party says the day is already done (a new battle word with -we-, see section 7), it loses a stone instead. It guards the way to the heart.'),
 P([Bd('Ñamlu antü, the heart of the eddy. '),run('The day itself, wound into a spiral, fought on the central field at evening.')]),
 PR('Three phases, one for each kind of time. Past: it rewinds like the Rewinder and only sickness or a named habit stops it. Present: it is stopped like the Stopped One and only -le- opens it. Future: it shows every attack a round ahead, and only a pending promise keeps the party standing. Its last question (as every boss ends with a question) asks what would have happened, answered with -afu-.'),
 P([Bd('Art (17 December). '),run('The eleven sheets are in art/kuyfi/ed_*.png. Rusted Aeon is being redrawn for the game from Brandon\'s concept (docs/Kuyfi_Mapu_tres_disenos_Gemini.docx), as are Gear-Stalker and Quantum Shard, which go to future Santiago instead of the eddy.')]));
add(H1('7. What the player takes out of it'),
 PR('From the trawün at evening, two new battle words, both teamwork, so they extend Trawün rather than adding a new menu.'),
 LI([Bd('-ke- with -yu, a habit together: '),run('«ülkantukeyu» heals a little at the start of each of the next three rounds; «kewakeyu» strikes one wekufü a little at the start of each of the next three rounds. The grammar point: -ke- makes it keep happening.')]),
 LI([Bd('-we-, \'it is already done\': '),run('once per fight, cancels the last thing a wekufü did to the party (its blow is already over). The grammar point: -we- closes something off.')]),
 P('Plus the eighth carving (the end of the lore thread), a piwke, and one of Antüray\'s stones as a keepsake.'),
 RV('whether «ülkantukeyu» and «kewakeyu» are natural as habit statements used this way, and which -we- form the battle word should be.'));
add(H1('8. What building it takes'),
 LI('Code: the loop (day parts, reset, what carries over), the five grammar mechanics in the overworld, about fifteen puzzles, the eight enemies, two minibosses and the boss in the battle system as it now stands, the two reward words, and the entrance from the time stream. All of it fits the existing engine; nothing needs a new system beyond the loop itself.'),
 LI('Art (Gemini): eleven enemy sprite sheets; the lof in three lights (morning, noon, evening) at the 2x overworld resolution; the faded past scenes for -rke-; Antüray, the lonko and the boatman; the eighth carving; one battle backdrop per part of the day.'),
 LI('Your review: the lonko\'s and the enemies\' names, and every form flagged above.'),
 P([Bd('Suggested order. '),run('1) You mark up this document. 2) I write the Gemini prompts (enemies first, then the lof). 3) I build the loop and the first district with placeholder art, so you can play the mechanic before the rest is built. 4) The other districts, the enemies, the bosses. 5) The art goes in as it arrives.')]));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:'left',style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}},paragraphStyles:[
  {id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:300,after:120},keepNext:true,outlineLevel:0}},
  {id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:220,after:100},keepNext:true,outlineLevel:1}}]},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1440,bottom:1440,left:1440,right:1440}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_remolino_diseno.docx',b);console.log('ok')});

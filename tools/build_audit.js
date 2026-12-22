/* Audit of plot, continuity and mechanics (Dec 18) -> docs/Kuyfi_Mapu_auditoria.docx */
const fs=require('fs');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,AlignmentType,LevelFormat,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle}=D;
const G='1B5E20',F='Arial';
const R=(t,o={})=>new TextRun({text:t,font:F,size:22,color:G,...o});
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?R(x):x)});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:280,after:120},keepNext:true,children:[R(t,{size:32,bold:true})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:220,after:100},keepNext:true,children:[R(t,{size:26,bold:true})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?R(x):x)});
const B=t=>R(t,{bold:true}),I=t=>R(t,{italics:true});
const border={style:BorderStyle.SINGLE,size:4,color:'A5D6A7'},borders={top:border,bottom:border,left:border,right:border};
const W=[1700,8380];
const row=(a,b,head)=>new TableRow({children:[a,b].map((t,i)=>new TableCell({width:{size:W[i],type:WidthType.DXA},borders,shading:head?{type:ShadingType.CLEAR,fill:'E8F5E9'}:undefined,margins:{top:60,bottom:60,left:100,right:100},
  children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new Paragraph({children:[R(x,{size:20,bold:!!head})]}):x)}))});
const tbl=rows=>new Table({width:{size:10080,type:WidthType.DXA},columnWidths:W,rows:rows.map((r,i)=>row(r[0],r[1],i===0))});
const kids=[];let n=0;
const F_=(sev,title,body)=>{n++;kids.push(H2(n+'. '+sev+' · '+title));for(const [k,v] of body)kids.push(P([B(k+': '),...(Array.isArray(v)?v:[v]).map(x=>typeof x==='string'?R(x):x)]))};

kids.push(new Paragraph({spacing:{after:80},children:[R('Kuyfi Mapu · Auditoría de trama, continuidad y mecánica',{size:40,bold:true})]}));
kids.push(P([I('18 de diciembre de 2026 · build cfd9fc5 (master) · nothing in the game was changed for this audit')]));
kids.push(H1('Summary'));
kids.push(P('The story holds together well across the year: the four seasons, Liwen, Nawel, Ayün, Kallfüray and the kuku connect, and the family line (Kallfüray → Ayün → Ayün\'s daughter → Liwen → the hero\'s parent → the hero) is consistent wherever it is stated. The machinery is in good shape: no errors anywhere I probed, every map link resolves, every enemy has stats and art.'));
kids.push(P('The real problems are of one kind: the finale and late scenes rely on things the player may never have seen, because those scenes are optional. Below that, the guide points the wrong way at two moments of the main story, the Spanish speaks to every hero in the masculine, and two lines of the plot need a bridge.'));
kids.push(tbl([['Severity','Findings'],['MAJOR','1 to 6: the old pewen and the cord, the coast woman, the two births of Ngoymatulfe, the kuku in two places after the end, the guide after the time jump and after the climb'],['MINOR','7 to 11: masculine Spanish for heroines, the name "Kuyfi kuyfi" for two times, Ti Fütra Ngoyman / Ngoymatulfe, guides inside dungeons, a river exit onto water'],['POLISH','12 to 13: one line about the kuku\'s name, the post-game way back to the past']]));

kids.push(H1('How I checked'));
kids.push(UL('Read the story text of the main chapters in order (present lof, Pukem I and II, Pewün I with Kuyfi kuyfi, the trafkintu, Walüng, Rimü with the old pewen, the finale, Santiago, the metro, the tower), about 1,400 lines, and followed the threads across them (Ayün, the cord, Kallfüray, Nawel, the kuku, the instruments).'));
kids.push(UL('Ran the master build in a browser and loaded every one of the 67 Kuyfi checkpoints of the MAESTRO list: for each, the guide target, the quest log and whether the guide\'s map exists.'));
kids.push(UL('Talked to every NPC on every Kuyfi map at 18 points of the story (fresh game through the eddy heart): no errors.'));
kids.push(UL('Followed every edge, door and stair on every map: the target exists and the landing tile is walkable (one exception, finding 11). Opened all 117 chests on Kuyfi maps: each gives something and says so. Every enemy in every group has stats and art.'));
kids.push(UL('Tags: [played] seen at runtime; [code] read in the source. Files are src/<name>.js, line numbers as of cfd9fc5.'));

kids.push(H1('Plot and continuity'));
F_('MAJOR','The finale assumes the old pewen scene, which is optional',[
 ['What','At the return to the lof the kuku lifts a cord "with the same knot Ayün tied on yours at the old pewen" (kuyfinale.js:147), and at the crown Kallfüray looks "at the red and black cord on her wrist, and at the one on yours" (kuyfinale.js:462). Ayün ties that cord on the hero only at the old pewen (kuyrimu2.js:144, flag mys5). The same scene is where Liwen first calls Ayün "chuchu", the only moment that shows Ayün is Liwen\'s grandmother before the kuku says it at the crown.'],
 ['Why it is optional','The path to the old pewen (kr_kuyfi) opens with kr_follow after the piñoneo; Rimü II only needs kr_echo3 (kuyseason.js:304), and Kom ül needs the eight instruments, none of which comes from the pewen. A player can finish without ever climbing to it. [code; the MAESTRO checkpoints confirm the order]'],
 ['Effect','That player hears about a cord they do not have, and the lineage reveal at the crown ("Ayün ñi koñi ñi koñi") lands without its setup.'],
 ['Options','(a) Put the old pewen on the main path: Rimü II\'s crack opens only after mys5, and the guide points to the piñoneo. (b) Keep it optional and make the two finale lines depend on mys5 (no cord on your wrist, Kallfüray looks only at the kuku\'s).']]);
F_('MAJOR','The coast woman is remembered even if she was never met',[
 ['What','On the path to the old pewen: "It is the old woman from the coast, the one who gave you the knot" (kuyrimu2.js:125). That meeting is kf_silent on the Lafken shore (kuypewun2.js:133, mys2): optional, after Koylatufe, on a side map.'],
 ['Effect','A player who skipped it meets a stranger introduced as someone they know.'],
 ['Fix','An alternative line when !mys2 (for example: "an old woman you have never seen, with a red and black cord on her wrist").']]);
F_('MAJOR','Ngoymatulfe is born twice',[
 ['What','In Kuyfi kuyfi it is born from Kallfüray\'s oath: the fog comes out of her mouth, takes her shape, and the cord becomes the rings of the tower; "Ngoymatulfe has no body of its own and no words of its own. Its body is oaths" (kuyoath.js:110-126). In the finale the song sets you down in a time when "Kallfüray has not been born yet" (kuyfinale.js:43), and there the fog takes its "first form" and is pulled forward (kuyfinale.js:55-100).'],
 ['Effect','Read in order, the creature exists before the oath that the game says created it. The old man\'s line "the fog comes, the fog goes" suggests the intended answer (the first fog is ordinary forgetting, with no voice; the oath gives it one), but no line says so.'],
 ['Options','One sentence at the first form, from Liwen or the narration, tying the two: this fog has no voice yet; one day a mother will lend it hers. Or name the first form differently from Ngoymatulfe.']]);
F_('MAJOR','After the ending the kuku is in the crown and in the lof',[
 ['What','At the crown the kuku says "Eymi amuaymi. Iñche mülekayan faw" (I am staying here) and the closing note says the game stays on the crown (kuyfinale.js:477-495). After ky_done the kuku also stands in the present-day lof and talks ("Allküfiñ, kuku. When you want to go, ask me. I will tell you where", kuyfinale.js:497), in the Santiago plaza (kuyfinale.js:400), and between the towers to take you home.'],
 ['Effect','Three kukus at once, and a promise ("ask me, I will tell you where") that leads nowhere yet. The round-2 playtest noted the same.'],
 ['Options','If the post-game is where the five oaths will be answered (Kallfüray\'s list, kuyfinale.js:468-472), the lof kuku could be her voice in the song rather than her person ("you hear her singing, from very far"), and the line could promise less until that content exists.']]);

kids.push(H1('Mechanics'));
F_('MAJOR','Right after the time jump the guide sends you back to the present',[
 ['What','In the snow forest, before you meet Liwen (k_mawida, flags ky_open, kp_sent, kp_heart, no ky_arrive), the guide and the hint say "Tu kuku y sus encargos están en el lof" and point to kp_lof, which cannot be reached from the past. [played: checkpoint "Kuyfi · Pukem · encuentro"]'],
 ['Fix','A guide entry for ky_open && !ky_arrive: the song among the trees (k_mawida, Liwen).']]);
F_('MAJOR','From the pull through time to the post-game, the guide says "Pukem is over"',[
 ['What','At "Final 3 · el tirón y la kuku" (kd_deep) and after ky_done, guideTarget falls through to the old line "Pewün · Pukem terminó" and points to Wente lof (k_wlof). [played; the source is the fallback in kuyquest.js:61, which the round-2 playtest also found]'],
 ['Fix','Entries for the pull (the kuku, in the lof) and for the post-game (none, or the kuku), placed before the fallback.']]);
F_('MINOR','The Spanish speaks to every hero in the masculine',[
 ['What','"Estás solo" in the battle menus and help (kuymenu.js:90, kuyparty.js:44, kuyhybrid.js:113, kuycore.js:210), in Kuyfi kuyfi (kuyoath.js:62) and on the ice (kuysecrets.js:122-126); Fütra trangliñ\'s Weupin line and its answers (Estás solo / No estoy solo, kuyhybrid.js:93); and two of the secret-boss lines I wrote yesterday: Fütra kilkil (dormido) and Fütra pinda (rápido) (kuyfixes.js:93, 96).'],
 ['Effect','For Millaray, Ayelen and Lienkura these should read sola, dormida, rápida. S.fem is already set for every hero; the climb\'s chico/chica line uses it.'],
 ['Fix','Gender the Spanish glosses with S.fem (the Mapudungun is unchanged).']]);
F_('MINOR','"Kuyfi kuyfi" names two different times',[
 ['What','The lof of Kallfüray by the river is the map "Kuyfi kuyfi" with its own quest-log line (kuyoath.js:36); in the finale Liwen calls the grey plain before Kallfüray\'s birth "Kuyfi kuyfi" too (kuyfinale.js:43).'],
 ['Effect','A player can take the finale\'s plain for the lof they already visited, which deepens finding 3.'],
 ['Fix','A different word for one of them; Brandon\'s choice.']]);
F_('MINOR','The Kewün boss has two names, and its link to Ngoymatulfe is not said',[
 ['What','The opening narration says "since Ti Fütra Ngoyman fell" (kuyworld.js, four times); everywhere else, in both games, it is Ti Fütra Ngoymatulfe. Kuyfi\'s enemy is "Ngoymatulfe" and the tower "Fütra Langümkewünfe". On the metro platform the narration says you have seen it before, over the island (kuymetro.js:87), which implies it is the same being.'],
 ['Fix','Use Ti Fütra Ngoymatulfe in the opening; decide whether Kuyfi\'s Ngoymatulfe is the one Kewün defeated (then one line at the first meeting would help).']]);
F_('MINOR','Guides inside dungeons point outside',[
 ['What','In the cave of forgetting (kp_fd1 to kp_heart) the guide keeps pointing to its entrance, kp_ngoyman; inside the eddy it points to Weda Awkiñ\'s den, outside the eddy. [played]'],
 ['Fix','Guide entries for the inside of each, or none while inside.']]);
F_('MINOR','Mangiñ\'s cave: the west exit lands on water while the river is high',[
 ['What','kv1\'s left edge lands on kv_leufu 20,10, which is walkable only with kv_low (rows kv_leufu_low). In normal play the river is low by then, so this is probably never reached. UNVERIFIED as reachable.'],
 ['Fix','None needed unless kv_low can be unset after the cave opens.']]);

kids.push(H1('Polish'));
F_('POLISH','"You never knew what your kuku was called when she was young"',[
 ['What','kuyworld.js:239. The kuku is still called Liwen; the line suggests she had another name as a girl. "You had never heard your kuku\'s name", or "you never knew your kuku as a girl", would keep the surprise without the false lead.']]);
F_('POLISH','The way back to the past after the end',[
 ['What','After ky_done the whirl in the ruined hall still sends you to the Pukem forest, and Liwen fights beside you again, right after her goodbye in the tunnel. The ending card invites you to "go on looking for secrets", and most secrets are in the past, so this route matters; it is just never explained. [code: kuyworld.js:219-222]'],
 ['Fix','One line when the whirl is used after the end (for example, the kuku\'s song carries you back to "her" winter).']]);

kids.push(H1('What I found clean'));
kids.push(UL('The family line is stated the same way every time: Kallfüray → Ayün (six at the oath, mute since) → Ayün\'s daughter → Liwen → the hero\'s parent → the hero. Liwen calls Ayün chuchu; the kuku and the hero call each other kuku.'));
kids.push(UL('Ages and years agree: Ayün waits "seventy years" at the old pewen; Kallfüray was in the tower "more than a hundred years".'));
kids.push(UL('Nawel\'s thread is consistent from Walüng to Kom ül (his father lost at the summer pasture, his cord, staying behind with his ñuke and laku).'));
kids.push(UL('The eight instruments are the eight bosses\' rewards, listed the same way at Kom ül; the kura pifilka from the eddy is a separate item.'));
kids.push(UL('Every Pukem, Pewün, Walüng and Rimü checkpoint has a guide target on a map that exists, and the quest log matches it.'));
kids.push(UL('The old plaza version of the tower rise is still in the code (kfRaise), but the plaza kuku that triggered it is removed in Santiago (kuychase.js:66), so it cannot run.'));
kids.push(UL('No JavaScript errors in any probe; all map links resolve; all chests give and say; all enemies have stats and art.'));

kids.push(H1('Suggested order'));
kids.push(UL('First the two guide fixes (findings 5, 6) and the Spanish gender (7): small, and players meet them on every playthrough.'));
kids.push(UL('Then your decisions on findings 1 to 4 (optional scenes, the first form, the kuku after the end), since they change story text.'));
kids.push(UL('The rest when convenient.'));

const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}},paragraphStyles:[
  {id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:280,after:120},keepNext:true,outlineLevel:0}},
  {id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:220,after:100},keepNext:true,outlineLevel:1}}]},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_auditoria.docx',b);console.log('ok',n)});

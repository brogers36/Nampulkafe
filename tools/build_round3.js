const fs=require('fs');const D=require('docx');const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,HeadingLevel,LevelFormat}=D;
const G='2E7D32',F='Arial';
const R=(t,o={})=>new TextRun({text:t,font:F,color:G,size:o.size||22,bold:o.bold});
const P=(t,o={})=>new Paragraph({children:[R(t,o)],spacing:{after:120}});
const H=(t,l=HeadingLevel.HEADING_1)=>new Paragraph({heading:l,children:[R(t,{bold:true,size:l===HeadingLevel.HEADING_1?30:26})],spacing:{before:240,after:120},keepNext:true});
const B=t=>new Paragraph({numbering:{reference:'b',level:0},children:[R(t)],spacing:{after:80}});
const rows=(f)=>fs.readFileSync('/home/claude/work/'+f,'utf8').trim().split('\n').map(JSON.parse);
const E=rows('bots_expert.jsonl'),L=rows('bots_learner.jsonl');
const W=[3300,1500,1100,1500,1100,1600];
const cell=(t,w,h)=>new TableCell({width:{size:w,type:WidthType.DXA},shading:h?{type:ShadingType.CLEAR,fill:'E8F5E9'}:undefined,children:[new Paragraph({children:[R(String(t),{bold:h,size:18})]})]});
const lab=r=>r.res==='?'?'unfinished':r.res==='WIN'?'win':'loss';
const tab=new Table({width:{size:10100,type:WidthType.DXA},columnWidths:W,rows:[new TableRow({tableHeader:true,children:['Fight','Expert','Turns','Learner','Turns','Learner mistakes'].map((t,i)=>cell(t,W[i],1))}),...E.map((e,i)=>{const l=L[i];return new TableRow({children:[e.name.replace('Kuyfi · ',''),lab(e),e.turns,lab(l),l.turns,l.mistakes].map((t,j)=>cell(t,W[j]))})})]});
const ew=E.filter(r=>r.res==='WIN').length,lw=L.filter(r=>r.res==='WIN').length;
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:'left',style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
styles:{default:{document:{run:{font:F,color:G}},heading1:{run:{font:F,size:30,bold:true,color:G},paragraph:{spacing:{before:240,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}}}},
sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:[
new Paragraph({children:[R('Kuyfi Mapu: playtest report, round 3',{bold:true,size:36})],spacing:{after:120}}),
P('18 December 2026. Scripted playtest on the current build (www 42.3 MB). Everything below was measured by test scripts on the master build; no numbers are estimated.'),
H('1. Summary'),
B('No script errors on load, in the core battle test, or in the 67-checkpoint sweep (67 checked, 0 bad).'),
B('Save and reload kept map, flags and items at all 12 sampled checkpoints, from the start through the final.'),
B('Every critical-path step is reachable, by map links or by a scripted transition (details in section 4).'),
B(`Battle bots: the expert bot won ${ew} of 16 boss fights and the learner bot won ${lw} of 16. This is the main finding; see section 2.`),
B('Heroine Spanish glosses are now feminine (sola instead of solo). Fixed and tested in this round.'),
H('2. Battle bots'),
P('Two bot players fought each boss from its checkpoint, with the checkpoint\'s normal party and items.'),
B('Expert: always picks a correct form. Uses Weupin every third turn, heals below 45% HP, spends newen on kewayu, and rotates the Dungun ★ verbs with -nge- so the repetition penalty does not fire.'),
B('Learner: the same plan, but about 20% of its answers are wrong.'),
P('Important limit: neither bot uses the special mechanics. That means no Kimün, no promises with -a-, no -kil- defence, no Nawel and no items beyond healing. So these results are a floor: they show what a player who only attacks and heals can do, not what a player using the whole system can do.'),
tab,
P('"Unfinished" means the fight was still running when the 240-second cap hit. Detailed reruns confirmed these were slow fights, not hangs. For example, Ifünche was at 21/159 HP and Weda Awkiñ at 33/392 when time ran out. In the final, the crown was at 287/380 for the expert and 50/380 for the learner.'),
H('What the numbers suggest',HeadingLevel.HEADING_2),
B('Early bosses are the sharpest wall. Trufken (lost in 12 turns) and Mangiñ (lost in 10, with newen at 0/3) beat even the expert bot. A first-time player meets these right after learning the basics.'),
B('Several mid-game fights are wars of attrition. Fütra mañke (55 turns) and Fütra püdü (75 turns) were lost only after very long fights, and dewü was won with 1 HP left. Boss HP looks high compared with damage per turn.'),
B('Slow fights: Ifünche, llalliñ and Weda Awkiñ lost very little HP per turn.'),
B('Learner and expert results are almost the same. So mistakes matter less than the base numbers. Tuning HP and damage would help both kinds of player.'),
P('Recommendation (option 2 from the last list): a tuning pass that lowers boss HP by about 20 to 30% for Trufken, Mangiñ, Koylatufe, koypu, Lüpümfe, Fitruñ, mañke and püdü. It would also soften the first two bosses\' attack, and then rerun these same bots. Before cutting numbers, a bot that uses Kimün and -kil- would tell us how much the special mechanics already close the gap. That comparison is a judgment call for you.'),
H('3. Findings and fixes this round'),
B('Gendered Spanish: glosses such as "tú solo", "yo, solo", "sigues solo" and "vas solo" now become feminine for a heroine, in both dialogue and menus. Tested with capitalised and lowercase forms. The hero\'s text is unchanged.'),
B('Liwen singing: her teal dye also colours her open mouth when she sings. Her own battle and overworld sheets (the Gemini prompts already sent) will fix this; nothing more to do in code until the art arrives.'),
B('Remolino (Ellkachi Mapu and the heart) shows no guide arrow. This is on purpose, from the audit fixes.'),
H('4. Path check details'),
P('62 checkpoint steps are linked by map edges or stairs. The tool flagged three steps as not linked; each one is a scripted move in the story and was confirmed in code:'),
B('Final 3, kd_deep to kp_lof: the pull (kfPull) moves the player.'),
B('Final 4, kf_m1 to kf_torres: the stairs open once the tower rises (ky_raised).'),
B('Final 4, kf_torres to kx1: the "Pürayu!" scene loads the climb.'),
H('5. Not covered'),
B('Real human play: feel, readability and pacing.'),
B('Special battle mechanics, as described in section 2.'),
B('The Android APK build; only the web build was tested.'),
]}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_playtest_round3.docx',b));

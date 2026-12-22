// Round-3b report: Kimün/-kil- bots, the freeze fix, and the balance pass (green Arial). Data: /home/claude/work/*.jsonl
const fs=require('fs');const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,HeadingLevel,LevelFormat}=require('docx');
const G='2E7D32',F='Arial',W='/home/claude/work/';
const rd=f=>fs.readFileSync(W+f,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const R=(t,o={})=>new TextRun({text:t,font:F,color:G,size:o.size||22,bold:o.bold});
const P=t=>new Paragraph({children:[R(t)],spacing:{after:120}});
const H=(t,l=1)=>new Paragraph({heading:l===1?HeadingLevel.HEADING_1:HeadingLevel.HEADING_2,children:[R(t,{bold:true,size:l===1?30:26})],spacing:{before:240,after:120},keepNext:true});
const Bu=t=>new Paragraph({numbering:{reference:'b',level:0},children:[R(t)],spacing:{after:80}});
const res=(f,pol,name)=>rd(f).filter(d=>d.policy===pol&&d.name===name);
const fmt=a=>a.length?a.map(d=>(d.res==='WIN'?'win':d.res==='LOSS'?'loss':'unfinished')+' ('+d.turns+')').join(', '):'n/a';
const story=[['Kuyfi · Pukem · Ifünche','t4'],['Kuyfi · Pukem II · Trufken','t6'],['Kuyfi · Pewün I · Mangiñ','t4'],['Kuyfi · Pewün II · Koylatufe','tA'],['Kuyfi · Walüng I · Lüpümfe','tA'],['Kuyfi · Walüng II · Fitruñ','t4'],['Kuyfi · Rimü II · Weda Awkiñ','t4'],['Kuyfi · Final 2 · Wüne tromü','t4'],['Kuyfi · Final 5 · Fütra Langümkewünfe','t4']];
const secret=['Kuyfi · Pewün · Fütra koypu','Kuyfi · Pewün · Fütra pinda','Kuyfi · Walüng · Fütra dewü','Kuyfi · Walüng · Fütra mañke','Kuyfi · Rimü I · Fütra llalliñ','Kuyfi · Rimü · Fütra ngürü','Kuyfi · Rimü · Fütra püdü'];
const CW=[3500,3300,3300];
const cell=(t,w,h)=>new TableCell({width:{size:w,type:WidthType.DXA},shading:h?{type:ShadingType.CLEAR,fill:'E8F5E9'}:undefined,children:[new Paragraph({children:[R(String(t),{bold:h,size:18})]})]});
const tbl=rows=>new Table({width:{size:10100,type:WidthType.DXA},columnWidths:CW,rows:[new TableRow({tableHeader:true,children:['Fight','Expert bot (turns)','Smart bot (turns)'].map((t,i)=>cell(t,CW[i],1))}),...rows.map(r=>new TableRow({children:r.map((t,i)=>cell(t,CW[i]))}))]});
const st=story.map(([n,f])=>[n.replace('Kuyfi · ',''),fmt(res(f+'e.jsonl','expert',n)),fmt(res(f+'s.jsonl','smart',n))]);
const se=secret.map(n=>[n.replace('Kuyfi · ',''),fmt(res('t9e.jsonl','expert',n)),fmt(res('t9s.jsonl','smart',n))]);
const L0=rd('t5la.jsonl').concat(rd('t5lb.jsonl')),L1=rd('t7a.jsonl').concat(rd('t7b.jsonl')),L3=rd('t8a.jsonl').concat(rd('t8b.jsonl'));
const lw=a=>a.filter(d=>d.res==='WIN').length;
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:'left',style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
styles:{default:{document:{run:{font:F,color:G}},heading1:{run:{font:F,size:30,bold:true,color:G},paragraph:{spacing:{before:240,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}}}},
sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:[
new Paragraph({children:[R('Kuyfi Mapu: Kimün and -kil- test, and the balance pass',{bold:true,size:34})],spacing:{after:120}}),
P('18 December 2026. Every result below comes from scripted bot fights on the master build; the turn counts are read from the game. Each row is one fight unless two results are listed.'),
H('1. The most important finding: a freeze on the last blow'),
P('Testing Kimün turned up a real bug, not a balance problem. A fix I made after the round-2 report (a guard so a battle is never paid twice) blocked the second call that bosses with a breaking-apart animation need to finish. The boss fell to zero, the last message stayed on screen, and the game froze.'),
Bu('Confirmed by test on Mangiñ (it freezes on the old build, finishes on the new one).'),
Bu('Now checked for all 16 boss fights: each one ends after the killing blow.'),
Bu('It was in the builds since the round-2 fixes. If anyone playtested since then and got stuck on a beaten boss, this was the cause.'),
Bu('It also means part of the round-3 report was wrong: some fights I called "slow" were this freeze, not slow fights.'),
H('2. What the bots did'),
Bu('Expert: always right; Weupin every third turn; heals below 45%; kewayu with newen; rotates the damaging verbs; now also targets the boss correctly when there are several enemies (the round-3 bot got this wrong).'),
Bu('Smart: the expert plus Kimün (-ke- to halve the boss\'s blows, -le- for the opening), Wiño at full newen, küpakil- to block when low, and kintuyu when the boss hides.'),
Bu('Learner: the expert with about one answer in five wrong.'),
P('Kimün helps a lot against bosses whose danger is their blows (before tuning, the smart bot beat Fütra mañke and the final boss, which the expert bot could not). It does not help against hiding bosses, and spending a turn on it sometimes costs a close race. -kil- never came into play as a seal breaker: no Kuyfi boss uses seals. As a block (küpakil-) it costs a damaging turn and rarely changed the outcome.'),
P('Fütra püdü hides for the whole fight. Before kintuyu was in the bot it never once found the bird (370 turns, no damage). Nothing in the game told the player about kintuyu, so I added a hint (section 3).'),
H('3. Changes'),
Bu('The freeze fix (src/kuyfixes.js).'),
Bu('Story-boss tuning table (KY_TUNE). Newen (HP) and blows: Ifünche 80% / 100%; Trufken 75% / 55%; Mangiñ 80% / 70%; Koylatufe 65% / 65%; Lüpümfe 60% / 50%; Fitruñ 75% / 85%; Weda Awkiñ 75% / 90%. Wüne tromü and the final are unchanged.'),
Bu('Trufken calls one ayliñ at a time, every sixth round (was up to two, every fifth). Two ayliñ at once beat even the expert bot after Trufken itself fell.'),
Bu('Easing after a defeat, story bosses only: per defeat, newen -10% and blows -7%, up to three defeats; beating the boss clears it. It is saved with the game.'),
Bu('Hint for a hidden boss, the first time it happens in a fight: Spanish and English narrator text, no new Mapudungun ("En «Trawün», kintuyu: lo buscan los dos juntos y sale").'),
Bu('The secret Fütra bosses keep their original numbers and get no easing; they are the optional challenge.'),
H('4. Results after tuning'),
H('Story bosses',2),tbl(st),
P('Trufken: the smart bot lost one of two runs; it killed Trufken but an ayliñ finished it. Lüpümfe is still the tightest fight (the smart bot won both with 4 and 13 HP left).'),
H('Secret bosses (untuned)',2),tbl(se),
P('Fütra koypu beat both good bots. It is the first secret boss and stays the hardest; tuning it is your call. Fütra dewü and Fütra mañke split between the two bots.'),
H('Learner',2),
P(`Learner bot, no defeats yet, all 16 fights: ${lw(L0)} wins. Several of these runs used earlier tuning for Trufken, Koylatufe and Lüpümfe, so this is a floor.`),
P(`With one defeat behind it (the easing): ${lw(L1)} of ${L1.length} fights won, including Ifünche, Trufken and Mangiñ, which it had lost. With three defeats: ${lw(L3)} of ${L3.length} (Fütra koypu here was before the secret bosses were set back, so ignore it). Koylatufe and Lüpümfe were tuned once more after these learner runs; they were not rerun with the learner.`),
H('5. Liwen\'s own sprites'),
Bu('Battle: her four poses from your sheet (ready, strike, singing, hurt), no teal dye, so her mouth is a mouth when she sings. She shows the strike or song pose briefly when she acts and the hurt pose when hit.'),
Bu('Overworld: her own walk sheet (down, side, up).'),
Bu('Magenta caught in her braids was cleaned. Her sheet in the wind (for the tower climb) does not exist yet; there she uses the regular one.'),
H('6. Checks'),
Bu('No script errors on load or in the core battle test; 67 of 67 checkpoints clean.'),
Bu('All 16 boss fights end after the killing blow.'),
Bu('The easing and the hint were each tested directly.'),
Bu('Not covered: real human play, and the secret bosses with the learner bot.'),
]}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_balance_round3b.docx',b));

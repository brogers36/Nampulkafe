const fs=require('fs');const D=require('docx');const cp=require('child_process');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType,Table,TableRow,TableCell,WidthType,BorderStyle}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_palin/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true});
const I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ={};const IMG=(f,w,maxh=280)=>{if(!SZ[f])SZ[f]=cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
  const sz=SZ[f];let h=Math.round(w*sz[1]/sz[0]);if(h>maxh){w=Math.round(w*maxh/h);h=maxh}
  return new Paragraph({spacing:{after:120},keepLines:true,children:[new ImageRun({type:f.endsWith('.jpg')?'jpg':'png',data:fs.readFileSync(f),transformation:{width:w,height:h}})]})};
const kids=[],txt=['Kuyfi Mapu · the opening film · Gemini prompts (see docs/Kuyfi_Mapu_opening_film_Gemini.docx)\n'];
const REF={
 bodyA:['ref_body_palinA.png','the red team\'s player as he is now (front, at half this detail).'],
 walkA:['ref_walk_palinA.png','the red team\'s walk sheet now: the layout, order and poses to copy.'],
 bodyB:['ref_body_palinB.png','the blue team\'s player as he is now.'],
 walkB:['ref_walk_palinB.png','the blue team\'s walk sheet now.'],
 fin:['ref_finish_ow_kona.png','a walk sheet already redrawn at 2x for Kuyfi Mapu: the detail and finish to match.'],
 now:['now_palin_field.png','the palin field in the game now: the players are blocky next to everyone else.']};
const T1=`Create 16-bit, SNES-era pixel art for a Chrono Trigger-style RPG overworld. Match the finish of the attached ref_finish_ow_kona.png (a walk sheet from the same game at this detail): dark one-pixel outlines, warm cel shading lit from the top left with two or three tones per colour, saturated colours, chibi proportions (big head, short body). No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const T2=`Draw a walk-cycle sprite sheet: 12 frames in a grid of 4 columns and 3 rows, read left to right, top to bottom.
Row 1: walking TOWARD the viewer (front view).
Row 2: walking to the LEFT (side view, the character faces the left edge of the image).
Row 3: walking AWAY from the viewer (back view).
In every row the four frames are one walk cycle: frame 1 standing, feet together; frame 2 the right foot forward; frame 3 standing again (the passing pose, the body about one pixel higher); frame 4 the left foot forward. The legs, feet and the hem of the shirt visibly move between frames; the head, face and hair stay the same drawing, with the hair and the headband's tails swaying slightly.
HANDS: a palin player carries a wiño (the long curved wooden stick), but DO NOT DRAW THE STICK: the game draws it. Draw both hands held a little in front of the body at waist height, closed as if gripping a stick, in every frame and every direction.

Layout: 4 columns x 3 rows of equal cells on one image (1024 wide, about 1024 tall), one frame centred in each cell, all twelve at the SAME scale: the standing front frame fills about two thirds of its cell's height, and every frame stands on the same ground line in its row.
Background: flat, solid #FF00FF magenta everywhere and nothing else. No ground, no shadow, no motion lines, no stick, no ball, no text, no numbers, no cell borders. Nothing may touch the edge of the image or cross into another cell.`;
let n=0;
const shot=(key,title,pr,refs)=>{n++;if(n>1)kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2(n+'. '+title+' · '+key));kids.push(CODE(pr));
  txt.push('='.repeat(78)+'\n'+n+'. '+key+' · '+title+'\n'+'='.repeat(78)+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),refs.map(r=>REF[r][0]).join(', ')]));for(const r of refs){kids.push(P([B(REF[r][0]),' · '+REF[r][1]]));kids.push(IMG(R+REF[r][0],360))}};
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The palin players at 2x',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 15 de diciembre de 2026')]));
kids.push(P('The palin players on the lof fields are still Kewün\'s small sprites, blown up, so they look blocky next to everyone else who was redrawn at twice the detail. These four walk sheets replace them: two players per team, so a team is not four copies of one person.'));
kids.push(UL('Same format as the other 2x walk sheets: 4 columns x 3 rows on magenta, front, left, back.'));
kids.push(UL('No stick in the pictures: the game draws the wiño and swings it at the ball, so the hands are drawn empty, as if gripping it.'));
kids.push(UL('Send them back named ow_palinA, ow_palinA2, ow_palinB, ow_palinB2.'));
kids.push(H2('Now'));kids.push(IMG(R+'now_palin_field.png',420));
const who={
 palinA:['the red team\'s first player','a young Mapuche man, short black hair, a red trarilonko (headband) tied with its tails hanging at the back, a loose RED shirt to the hips with a woven belt, dark trousers, bare feet or plain dark sandals. Copy the face, colours and clothes of the attached ref_body_palinA.png exactly.',['bodyA','walkA','fin']],
 palinA2:['the red team\'s second player','another player of the RED team, dressed in the same team colours as ref_body_palinA.png (red shirt to the hips, woven belt, dark trousers, red trarilonko), but a different person: an older, broader man with a short black beard and his hair tied back in a short tail.',['bodyA','walkA','fin']],
 palinB:['the blue team\'s first player','a young Mapuche man, black hair, a grey-and-white trarilonko, a loose BLUE shirt to the hips with a white woven belt, dark trousers, bare feet or plain dark sandals. Copy the face, colours and clothes of the attached ref_body_palinB.png exactly.',['bodyB','walkB','fin']],
 palinB2:['the blue team\'s second player','another player of the BLUE team, dressed in the same team colours as ref_body_palinB.png (blue shirt to the hips, white woven belt, dark trousers, grey-and-white trarilonko), but a different person: a tall, thin young man with longer black hair to his shoulders.',['bodyB','walkB','fin']]};
for(const k of ['palinA','palinA2','palinB','palinB2']){const [t,d,r]=who[k];shot('ow_'+k,t,T1+`\n\nCharacter: a palin player, `+d+`\n\n`+T2,r)}
fs.writeFileSync(OUT+'palin_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}},title:{run:{font:F,size:40,bold:true,color:G},paragraph:{spacing:{before:0,after:120},keepNext:true}},heading1:{run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:280,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}},heading3:{run:{font:F,size:23,bold:true,color:G},paragraph:{spacing:{before:200,after:80},keepNext:true}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_palin_players_Gemini.docx',b);console.log('ok',n,'prompts')});

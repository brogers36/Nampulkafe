const fs=require('fs');const D=require('docx');const cp=require('child_process');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType,Table,TableRow,TableCell,WidthType,BorderStyle}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_chachay/',OUT='/home/claude/Kuyfi-Mapu/docs/';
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
const kids=[],txt=['Kuyfi Mapu · the chachay · Gemini prompts (see docs/Kuyfi_Mapu_chachay_Gemini.docx)\n'];
const REF={
 body:['ref_body_elder.png','the chachay as he is now (front), to copy at twice this detail.'],
 walk:['ref_walk_elder.png','his walk sheet now: the layout, order, poses and the cane to copy.'],
 fin:['ref_finish_ow_palinA2.png','a walk sheet just redrawn for Kuyfi Mapu: the detail and finish to match.'],
 seat:['now_seated_elder.png','the seated chachay in the game now: blocky, and sitting on nothing.'],
 now:['now_lof_elders.png','the lof now: the seated chachay (top) and the chachay with the cane (bottom left) are blocky next to the people redrawn around them.']};
const T1=`Create 16-bit, SNES-era pixel art for a Chrono Trigger-style RPG overworld. Match the finish of the attached ref_finish_ow_palinA2.png (a walk sheet from the same game at this detail): dark one-pixel outlines, warm cel shading lit from the top left with two or three tones per colour, saturated colours, chibi proportions (big head, short body). No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const CH=`Character: a chachay, an old Mapuche man, the same person as the attached ref_body_elder.png: short white hair under a dark woven trarilonko (headband), a lined brown face with a calm, kind expression, a long loose grey-brown shirt to the knees with a woven belt, dark trousers, plain brown sandals, and a short wooden walking cane in his right hand. Copy his face, colours and clothes exactly, at twice the detail of the reference. He is a little stooped and shorter than the young men of ref_finish_ow_palinA2.png.`;
const BG=`Background: flat, solid #FF00FF magenta everywhere and nothing else. No ground, no shadow, no text, no numbers, no cell borders. Nothing may touch the edge of the image or cross into another cell.`;
const T2=`Draw a walk-cycle sprite sheet: 12 frames in a grid of 4 columns and 3 rows, read left to right, top to bottom.
Row 1: walking TOWARD the viewer (front view).
Row 2: walking to the LEFT (side view, the character faces the left edge of the image).
Row 3: walking AWAY from the viewer (back view).
In every row the four frames are one slow walk cycle: frame 1 standing, feet together; frame 2 the right foot forward; frame 3 standing again; frame 4 the left foot forward. The cane moves with the steps, always held in his hand and touching the ground. The head, face and hair stay the same drawing.

Layout: 4 columns x 3 rows of equal cells on one image (1024 wide, about 1024 tall), one frame centred in each cell, all twelve at the SAME scale: the standing front frame fills about two thirds of its cell's height, and every frame stands on the same ground line in its row.
`+BG;
const T3=`Draw a SEATED sprite sheet of the same chachay: 6 frames in a grid of 2 columns and 3 rows.
Row 1: seated facing the viewer (front view).
Row 2: seated facing the LEFT (side view, he faces the left edge of the image).
Row 3: seated facing away from the viewer (back view).
He sits on a low wooden wangku (a small round stool cut from a log), knees bent, feet flat on the ground, both hands resting on the top of his cane, which stands between his knees. Column 1 is him at rest; column 2 is the same pose with one small change for an idle animation: his head nods slightly forward and his eyes are half closed (in the back view, his head tilts slightly). The stool is part of the drawing, under him, in every frame.

Layout: 2 columns x 3 rows of equal cells on one image (1024 wide, about 1536 tall), one frame centred in each cell, all six at the SAME scale as the walk sheet: the seated figure with the stool is about three quarters of his standing height, and every frame rests on the same ground line in its row.
`+BG;
let n=0;
const shot=(key,title,pr,refs)=>{n++;if(n>1)kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2(n+'. '+title+' · '+key));kids.push(CODE(pr));
  txt.push('='.repeat(78)+'\n'+n+'. '+key+' · '+title+'\n'+'='.repeat(78)+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),refs.map(r=>REF[r][0]).join(', ')]));for(const r of refs){kids.push(P([B(REF[r][0]),' · '+REF[r][1]]));kids.push(IMG(R+REF[r][0],360))}};
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The chachay at 2x',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 15 de diciembre de 2026')]));
kids.push(P('The chachay (look "elder") is in many lof: the teacher with his cane, the old palife who lost his wiño, the grandfathers sitting by the fire. His walk sheet was one of the first, drawn at a lower detail, and when he sits the game falls back to his small Kewün sprite, blown up. These two sheets bring him up to the detail of the new palin players.'));
kids.push(UL('ow_elder: his walk sheet again, same format (4 columns x 3 rows: front, left, back), at the new detail.'));
kids.push(UL('ow_elder_sit: a new seated sheet (2 columns x 3 rows: front, left, back; at rest and nodding), on a wangku, hands on his cane.'));
kids.push(UL('Send them back named ow_elder and ow_elder_sit.'));
kids.push(H2('Now'));kids.push(IMG(R+'now_lof_elders.png',420));
shot('ow_elder','the chachay walking',T1+'\n\n'+CH+'\n\n'+T2,['body','walk','fin']);
shot('ow_elder_sit','the chachay seated',T1+'\n\n'+CH+'\n\n'+T3,['body','seat','fin']);
fs.writeFileSync(OUT+'chachay_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}},title:{run:{font:F,size:40,bold:true,color:G},paragraph:{spacing:{before:0,after:120},keepNext:true}},heading1:{run:{font:F,size:32,bold:true,color:G},paragraph:{spacing:{before:280,after:120},keepNext:true}},heading2:{run:{font:F,size:26,bold:true,color:G},paragraph:{spacing:{before:200,after:100},keepNext:true}},heading3:{run:{font:F,size:23,bold:true,color:G},paragraph:{spacing:{before:200,after:80},keepNext:true}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_chachay_Gemini.docx',b);console.log('ok',n,'prompts')});

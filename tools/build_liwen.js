/* Gemini prompts for Liwen's own sprites (Dec 18): her battle sheet (four poses, like the heroes') and, to match it, her
   walk sheet. Until now she is the heroine you did not pick, dyed teal. Output: docs/Kuyfi_Mapu_Liwen_Gemini.docx */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_liwen/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMG=(f,w0)=>{const s=SZ(R+f);const w=Math.min(w0,620),h=Math.round(w*s[1]/s[0]);return new Paragraph({spacing:{after:140},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:h}})]})};
const WHO=`Liwen, a Mapuche girl of about twelve from a rural lof seventy years ago. Her own face: round and soft, warm brown skin, dark calm eyes, a small nose, a quiet half-smile; she looks kind and stubborn. Her hair is NOT loose: two long black braids over her shoulders, each tied at the end with teal wool. She wears exactly the clothes of the second image: a black dress to below the knee, a woven teal trarilonko (headband) with a white pattern, a woven teal belt with white diamonds, dark leggings and brown boots. No other colours, no jewellery.`;
const FIN=`Same pixel-art finish as the first image: dark one-pixel outlines, two or three cel-shading tones lit from the top left, no anti-aliasing, no gradients, no blur.`;
const BG=`BACKGROUND: flat solid #FF00FF magenta everywhere. No ground, no shadow, no text, no numbers, no borders, nothing touching the image edge.`;
const PB=`Draw a battle sprite sheet of a new character in the exact layout, poses, size and finish of the first image (ref_battle_format.png).

WHO: ${WHO}

${FIN}

LAYOUT (copy the first image): one row of four poses, all facing LEFT, same scale, feet on the same ground line:
1. ready: fists up, weight forward;
2. strike: one fist thrown forward to the left;
3. call: both arms raised high, mouth open, singing out;
4. hurt: knocked back, eyes shut, one foot off the ground.

${BG}

The girl in the first image is someone else: take only the poses, the layout and the size from her, never her face or her loose hair. The second image (liwen_now_battle.png) shows only Liwen's clothes and colours; her face and braids are described above.`;
const PW=`Draw an overworld walking sprite sheet of a new character in the exact layout, size and finish of the first image (ref_walk_format.png).

WHO: ${WHO}

${FIN}

LAYOUT (copy the first image): 12 frames, 4 columns x 3 rows of equal cells.
Row 1: walking TOWARD the viewer (front view), 4 frames: stand, step, stand, other step.
Row 2: walking to the LEFT (side view), 4 frames.
Row 3: walking AWAY from the viewer (back view: the two braids hang down her back), 4 frames.
All twelve frames at the same scale, standing on the same ground line in each row.

${BG}

The girl in the first image is someone else: take only the layout and the size from her, never her face or her loose hair. The second image (liwen_now_walk.png) shows only Liwen's clothes and colours.`;
const kids=[];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Liwen, con su propia cara',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 18 de diciembre de 2026 · 2 hojas')]));
kids.push(P('Liwen has never had a drawing of her own: in battle and on the map she is the heroine the player did not choose, dyed teal (Ayelen, or Millaray when you play as Ayelen), so her face changes with the hero you pick, and the dye even turns her open mouth teal when she sings. These two prompts give her one face of her own: two braids, a round, kind face, and the same black dress with teal headband and belt that the story pictures already show, so she still matches them.'));
kids.push(H1('How to use this document'));
kids.push(NL('A new Gemini chat for each prompt. Do the battle sheet first; for the walk sheet, you may also attach the finished battle sheet as a third image so the face matches.'));
kids.push(NL('Attach the two images shown under the prompt, in that order, paste the prompt and send. The images are in docs/refs_liwen and Kuyfi_Mapu_Liwen_refs.zip.'));
kids.push(NL('If Gemini copies the first girl (loose hair, her face), reply once: "That is the girl from the first image. Draw Liwen as described: two braids, her own round face." If it happens again, a new chat.'));
kids.push(NL('Save them as battle_liwen.png and ow_liwen.png and send them to me; I cut them in and Liwen stops being dyed.'));
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H2('1. battle_liwen.png · Liwen in battle'));
kids.push(P([B('Attach, in this order: '),'1) ref_battle_format.png   2) liwen_now_battle.png'],{keepNext:true}));
kids.push(IMG('ref_battle_format.png',560));kids.push(IMG('liwen_now_battle.png',560));kids.push(CODE(PB));
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H2('2. ow_liwen.png · Liwen walking on the map'));
kids.push(P([B('Attach, in this order: '),'1) ref_walk_format.png   2) liwen_now_walk.png   (and battle_liwen.png, once you have it)'],{keepNext:true}));
kids.push(IMG('ref_walk_format.png',300));kids.push(IMG('liwen_now_walk.png',240));kids.push(CODE(PW));
fs.writeFileSync(OUT+'liwen_prompts.txt','1. battle_liwen.png · attach ref_battle_format.png, liwen_now_battle.png\n\n'+PB+'\n\n2. ow_liwen.png · attach ref_walk_format.png, liwen_now_walk.png\n\n'+PW+'\n');
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_Liwen_Gemini.docx',b);console.log('ok')});

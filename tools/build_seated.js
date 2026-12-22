/* Gemini prompts for seated sheets at 2x (Dec 18): the people who still sit in their old small sprites.
   One prompt per look, same layout as sit_elder.png (2 columns x 3 rows: front, left, back; rest, idle).
   Output: docs/Kuyfi_Mapu_sentados_Gemini.docx, docs/seated_prompts.txt (refs in docs/refs_seated) */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_seated/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMGS=(fl,h)=>new Paragraph({spacing:{after:140},keepLines:true,children:fl.flatMap(([f,hh],i)=>{const s=SZ(R+f);hh=hh||h;let w=Math.round(hh*s[0]/s[1]);if(w>620){w=620;hh=Math.round(300*s[1]/s[0])}
  return [...(i?[new TextRun({text:'   '})]:[]),new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:hh}})]})});

/* who they are (from their own walk sheets), what they do with their hands and props while seated, and where they sit in the game */
const W={
 lonko:['the lonko of the present-day lof, a grown Mapuche man','black hair under a red woven trarilonko (headband), a strong face, a dark brown-maroon poncho jacket with woven patterns at the hem, dark trousers, brown boots, and a tall carved wooden staff with a round knob','both hands rest on his staff, which stands upright between his knees','the lonko of the first lof'],
 kuku:['a papay (an old Mapuche woman)','long white hair in two braids under a red woven trarilonko, a kind lined face, a purple küpam dress with a lilac shawl over her shoulders, a silver trapelakucha (chest ornament), brown shoes','her hands rest folded in her lap','the papays of every lof, the grandmother in Pukem, the storytellers of the long evenings, the kuku at home'],
 child:['a Mapuche boy of about eight','messy black hair, a maroon shirt with light woven stripes, dark short trousers, bare brown legs and brown sandals, a small slingshot in one hand','the slingshot rests on his knee in one hand, the other hand on the stool','the children around the fire and in the trawün rukas'],
 childf:['a Mapuche girl of about eight','long black hair with a thin golden headband, an orange dress with a green woven belt, brown shoes','her hands rest on her knees','the girls around the fire and in the trawün rukas'],
 walker:['a young Mapuche traveller','short black hair under a yellow headband, a beige long shirt, dark trousers, brown boots, a rolled bundle on his back and a wooden walking stick','the walking stick leans against his shoulder, held in one hand; the bundle stays on his back','the trawün listeners, the old palin player\'s friends'],
 fisher:['a Mapuche fisherman','short black hair under a blue headband tied at the side, a light blue shirt, dark blue trousers, a woven belt, brown boots','his hands rest on his knees','the trawün listeners by the sea'],
 fisherw:['a Mapuche fisherwoman','long black hair, a blue dress with short sleeves, brown shoes, a flat basket with a fish in it','the basket sits on her lap, held with both hands','the trawün listeners by the sea'],
 gatherer:['a Mapuche woman who gathers in the forest','long black hair with a thin red band, a wine-red küpam with a light woven pattern at the hem, a basket of branches on her back','the basket stands on the ground beside the stool; her hands rest in her lap','the trawün listeners, the storyteller Ñuke Millaneri'],
 kona:['a young Mapuche kona (a young man who guards the lof)','short black hair under a white-and-green patterned headband, a green shirt with a woven belt, dark trousers, brown boots, a tall wooden spear with a stone point','the spear stands upright beside him, held in one hand','the trawün listeners'],
 cook:['the lof\'s cook, a Mapuche woman','long black hair with a red band, a green küpam with a white apron, a silver brooch on her chest, dark shoes','her hands rest on her apron','the trawün listeners'],
 seller:['a young Mapuche trader','short black hair under a green headband, an ochre-yellow long shirt, dark trousers, brown boots, a small round woven basket','the basket sits on his knee, held in one hand','the trawün listeners'],
 weaver:['the lof\'s weaver, a Mapuche woman','long black hair under a red woven trarilonko, an orange küpam, a silver ornament on her chest, a small woven bag at her side','her hands rest in her lap, the bag beside her','the weavers, the storyteller Papay Amuyen'],
};
const KIDS=new Set(['child','childf']);
const prompt=k=>{const [who,looks,hands]=W[k];return `Draw a seated sprite sheet of the character in the first image (ref_walk_${k}.png), in the exact layout of the second image (ref_sit_elder.png).

WHO: ${who}. Copy the first image exactly: ${looks}. Same face, same colours, same clothes, same pixel-art finish (dark one-pixel outlines, two or three cel-shading tones lit from the top left, no anti-aliasing, no gradients, no blur).

POSE: seated on a low round wooden wangku (a small stool cut from a log), knees bent, feet flat on the ground; ${hands}.

LAYOUT (copy the second image): 6 frames, 2 columns x 3 rows of equal cells.
Row 1: seated facing the viewer.
Row 2: seated facing the LEFT edge of the image (side view).
Row 3: seated facing away from the viewer (back view).
Column 1: at rest. Column 2: the same frame with one small change, the head nods slightly forward and the eyes half close (in the back view, the head tilts slightly).
The stool is part of every frame, under the figure.

SIZE: all six frames at the same scale. The seated figure with its stool is about three quarters of the standing height in the first image${KIDS.has(k)?' (a child: small, the stool small too)':''}. Every frame rests on the same ground line in its row.

BACKGROUND: flat solid #FF00FF magenta everywhere. No ground, no shadow, no text, no numbers, no cell borders, nothing touching the image edge or crossing into another cell.

Do not copy the old man of the second image: take only its layout, pose and size from it. The person is the one in the first image.`};

const kids=[],txt=['Kuyfi Mapu · seated sheets · Gemini prompts (see docs/Kuyfi_Mapu_sentados_Gemini.docx)\n'];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Los sentados a 2x',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 18 de diciembre de 2026 · 12 dibujos')]));
kids.push(P('Only the chachay has a seated sheet at 2x (sit_elder). Everyone else who sits still falls back to their small Kewün sprite, blown up: the lonko of the first lof, the papays, the children around the fire, the storytellers and the trawün listeners. These twelve prompts give each of them a seated sheet in the same format as the chachay\'s, drawn from their own new walk sheet.'));
kids.push(H1('How to use this document'));
kids.push(NL('A new Gemini chat for every prompt (a new chat keeps Gemini from drifting toward the previous person).'));
kids.push(NL('Attach the two images shown under the prompt, in that order: first the person\'s walk sheet, then ref_sit_elder.png (the layout). Paste the prompt and send. All the images are in docs/refs_seated (and in Kuyfi_Mapu_sentados_refs.zip).'));
kids.push(NL('If Gemini draws the old chachay instead of the person, reply once: "That is the man from the second image. Draw the person from the FIRST image in this pose." If it happens again, a new chat.'));
kids.push(NL('Save each result with the name in its heading (sit_lonko.png, sit_kuku.png...) and send them to me. I cut them in with tools/kuyfi_sit.py, as with the chachay.'));
kids.push(H2('What changes'));kids.push(P('In the game now (left to right: facing you, facing left, facing away). Each of these becomes a seated 2x sheet like the chachay\'s:'));kids.push(IMGS([['now_all.png',140]]));
let n=0;
for(const k in W){n++;kids.push(new Paragraph({children:[new PageBreak()]}));
  kids.push(H2(n+'. sit_'+k+' · '+W[k][0].replace(/^(a|the) /,'')));
  kids.push(P([B('In the game: '),W[k][3]+'.']));
  kids.push(P([B('Attach, in this order: '),'1) ref_walk_'+k+'.png   2) ref_sit_elder.png'],{keepNext:true}));
  kids.push(IMGS([['ref_walk_'+k+'.png',170],['ref_sit_elder.png',170]]));
  const pr=prompt(k);kids.push(CODE(pr));
  kids.push(P([B('Now (for you, not for Gemini): '),'the old seated sprite.'],{keepNext:true}));kids.push(IMGS([['now_seated_'+k+'.png',70]]));
  txt.push('='.repeat(70)+'\n'+n+'. sit_'+k+'\nAttach: 1) ref_walk_'+k+'.png  2) ref_sit_elder.png\n'+'='.repeat(70)+'\n'+pr+'\n')}
fs.writeFileSync(OUT+'seated_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]},
  {reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}},paragraphStyles:[]},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_sentados_Gemini.docx',b);console.log('ok',n)});

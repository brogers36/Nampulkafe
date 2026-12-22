const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_wenepewmafe/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:120},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3D1E'})])});
const IMG=(f,w,maxh=300)=>{const sz=cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);let h=Math.round(w*sz[1]/sz[0]);if(h>maxh){w=Math.round(w*maxh/h);h=maxh}
  return new Paragraph({spacing:{after:120},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(f),transformation:{width:w,height:h}})]})};
const kids=[],txt=[];
const prompt=(name,pr,refs)=>{kids.push(H2(name));kids.push(CODE(pr));txt.push('='.repeat(70)+'\n'+name+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),refs.map(r=>r[0]).join(', ')]));for(const [f,cap,w] of refs){kids.push(P([B(f),' · '+cap],{keepNext:true}));kids.push(IMG(R+f,w||300))}};




const ST=`Create 16-bit, SNES-era pixel art for a Chrono Trigger-style RPG, matching the attached sprite exactly: the same creature, the same chunky pixel size, dark one-pixel outlines, cel shading lit from the top left with two or three tones per colour. No anti-aliasing, no gradients, no blur, no painterly rendering. Light, sparks and smoke are drawn as small clusters of solid pixels, not as glows.`;
const WHO=`The creature: the Weñepewmafe, a floating thief of dreams, exactly as in the attached sprite. Dark slate-blue ragged hood and cape, two curved bone-coloured horns, a bone face with pale-blue eyes, an open ribcage with blue starlight inside, bandaged forearms, a rope belt, no legs (the body ends in dark blue starry smoke), and one bronze lantern with a pale-blue light. Do not add, remove or redesign anything: no scythe, no weapon, no second lantern, no wings, no new colours.`;
const HAND=`It holds the lantern in ITS OWN LEFT HAND in every picture.`;
const LEFT=`It faces the LEFT side of the picture at a three-quarter angle, exactly like ref_wene_left34, and holds the lantern in the hand nearest the left edge, as there.`;
const GRID=`Layout: one 1024 x 1024 image on a flat, solid #FF00FF magenta background and nothing else: no ground, no shadow, no text, no numbers, no frame, no lines between the cells. A 2 x 2 grid of four equal cells, read like a book (top left, top right, bottom left, bottom right). The creature is the same size in every cell and centred on the same spot, so the four frames line up when played one after another. Leave magenta all around each figure; nothing may touch the edge of its cell. No magenta, pink or purple inside the creature or its light.`;
const TURN=['ref_wene_turnaround.png','your turnaround sheet: the design to match',330],L34=['ref_wene_left34.png','the pose, angle and size to keep in every battle frame',190];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Weñepewmafe',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 21 December 2026')]));
kids.push(H1('What is in here'));
kids.push(UL('Prompt 1 redraws the straight back view, which is missing the lantern in your sheet.'));
kids.push(UL('Prompts 2 to 5 are the battle frames: floating, stealing a word, the lantern breaking, and the defeat.'));
kids.push(UL('The other seven views of your sheet are kept as they are. The design is not changed here.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt. Attach the pictures shown right under it (also in docs/refs_wenepewmafe/ in the repo).'));
kids.push(UL('Check three things before accepting a picture: one lantern only, the same hand in all four cells, and nothing cut off at a cell edge.'));
kids.push(UL('Send them back with the file name in each heading.'));
kids.push(H1('The prompts'));
prompt('1 · The back view, with its lantern · wene_back.png',ST+`

`+WHO+`

Draw ONE figure only: the creature seen straight from behind, exactly as in ref_wene_back (same hood, same torn cape, same rope belt, same smoke, same size), with one correction: it must be holding its lantern. `+HAND+` Seen from behind, its left hand is on the LEFT side of the picture. That forearm reaches out to the left and a little up, and the lantern hangs from the fist by its ring, clear of the cape, the same lantern and the same size as in ref_wene_back34. The other arm hangs down empty on the right side of the picture. We see no face, no eyes and no ribs from behind.

Layout: one 1024 x 1024 image, the single figure centred, on a flat, solid #FF00FF magenta background and nothing else: no ground, no shadow, no text, no frame. Leave magenta all around it. No magenta, pink or purple inside the creature or its light.`,
 [['ref_wene_back.png','the back view to correct: no lantern',190],['ref_wene_back34.png','how the lantern hangs from the hand, seen from behind',190],TURN]);
prompt('2 · Floating (idle) · wene_idle.png',ST+`

`+WHO+` `+LEFT+`

Four frames of it floating in place, a slow loop; the fourth leads back to the first. Only small changes from frame to frame; the head, horns, body and hands stay the same shape:
1 (top left) Exactly the pose of ref_wene_left34.
2 (top right) The smoke tail curls a little to the right, the edge of the cape lifts slightly, the lantern swings a little to the left.
3 (bottom left) The smoke tail stretches down, the cape settles, the lantern hangs straight, the starlight in the ribs is a little brighter.
4 (bottom right) The smoke tail curls a little to the left, the edge of the cape lifts slightly, the lantern swings a little to the right.

`+GRID,[L34,TURN]);
prompt('3 · Stealing a word · wene_steal.png',ST+`

`+WHO+` `+LEFT+`

Four frames of its attack, in which it steals a word and shuts it inside the lantern. A stolen word is a small pale-gold lozenge of light, with NO letters or signs on it:
1 (top left) It raises the lantern in front of it and opens its jaw wide.
2 (top right) It leans to the left with the lantern stretched out; the lantern's little door is open, and three small pale-gold lozenges fly in from the left toward it.
3 (bottom left) The lozenges are inside; the lantern's light turns from pale blue to pale gold and shines on its bone face.
4 (bottom right) It pulls the lantern close to its ribs and curls its free hand over it, hunched and guarding it.

`+GRID,[L34,TURN]);
prompt('4 · The lantern breaks · wene_break.png',ST+`

`+WHO+` `+LEFT+`

Four frames in which the player's words crack the lantern and set the stolen words free:
1 (top left) It recoils; one bright white crack runs across the lantern's glass, and the light inside is pale gold.
2 (top right) The glass bursts: a few small shards and four pale-gold lozenges (no letters on them) fly out to the left.
3 (bottom left) The lantern hangs dark and empty with broken panes; the creature throws its head back with its jaw open.
4 (bottom right) It slumps forward, the starlight in its ribs almost out, the dark broken lantern hanging low.

`+GRID,[L34,TURN]);
prompt('5 · The defeat · def_wenepewmafe.png',ST+`

`+WHO+` `+LEFT+`

Four frames of its defeat. No blood and no gore:
1 (top left) Struck: it flinches back, shoulders hunched, the starlight in its ribs flickering.
2 (top right) Cracking: thin pale-gold lines of light open across the bone face, the ribs and the cape; the cape begins to come apart in strips.
3 (bottom left) Breaking apart: hood, cape and bone dissolve into dark blue smoke, and many small pale-gold lozenges (the stolen dreams, no letters on them) rise up out of it.
4 (bottom right) What is left: an empty, crumpled dark cape lying low, the bronze lantern standing upright beside it, whole again, with a small warm golden light inside. No horns, no bones, no figure.

`+GRID.replace('The creature is the same size in every cell and centred on the same spot','In the first three cells the creature is the same size and centred on the same spot; in the fourth, the cape and lantern lie at the height where the smoke tail ended'),[L34,TURN]);
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_wenepewmafe_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_wenepewmafe.txt','Kuyfi Mapu · Weñepewmafe · prompts for Gemini (see docs/Kuyfi_Mapu_wenepewmafe_Gemini.docx)\n\n'+txt.join('\n'));console.log('ok')});

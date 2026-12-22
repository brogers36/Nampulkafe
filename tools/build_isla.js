/* Gemini prompts for the island creature's fight (Dec 18): the giant-wave animation (fx_rew) and the open-sea backdrop (bg_isl).
   Output: docs/Kuyfi_Mapu_isla_Gemini.docx */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_isl/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMG=(f,w0)=>{const s=SZ(R+f);const w=Math.min(w0,620),h=Math.round(w*s[1]/s[0]);return new Paragraph({spacing:{after:140},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:h}})]})};


const FIN=`16-bit, SNES-era pixel art for a Chrono Trigger-style RPG, in the finish of the attached pictures: dark outlines, cel shading with two or three tones per colour lit from the top left, saturated colours. No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const PW=`${FIN}

Draw an animation sprite sheet of a GIANT OCEAN WAVE crashing, the special attack "Fütrake rew" (giant waves) in a battle. Six frames, read left to right and top to bottom, in a 3 columns × 2 rows grid of equal cells on a 1536 × 1024 image (each cell 512 wide, 512 tall). In every frame the wave travels from RIGHT to LEFT and its curl breaks toward the LEFT.
  Frame 1: on the right of the cell, a long low swell starts to rise from flat dark-blue water, a thin line of white foam on top.
  Frame 2: the swell grows into a tall wall of water, deep blue at the bottom, turquoise in the middle, the top starting to lean left.
  Frame 3: the wall is at full height (two thirds of the cell), the crest curling over to the left into a tube, spray flying off the lip.
  Frame 4: the crest crashes down on the left side of the cell: a big burst of white foam and spray, water still rising behind it.
  Frame 5: the crash spreads: foam and spray across the whole lower half of the cell, the wall collapsing.
  Frame 6: what is left: rolling white foam and choppy water low in the cell, a few last drops of spray falling.
Each frame shows ONLY water, foam and spray, filling the width of its cell, with the waterline at the same height (the bottom quarter of the cell) in every frame.

BACKGROUND: flat solid #FF00FF magenta everywhere outside the water. No sky, no land, no creatures, no text, no numbers, no cell borders. Nothing crosses into another cell.

The first picture (ngoyisl_sprite.png) only shows the water style to match (its foam and its blue-green sea).`;
const PB=`${FIN}

Draw a battle backdrop, 1024 × 576, in the size, framing and finish of the second picture (ref_backdrop_style.png): a stormy OPEN SEA seen from a small canoe, nothing but water and sky.
- The horizon is a little above the middle. Above it, a dark stormy sky in slate blue and grey, heavy low clouds, slanting rain, one faint flash of lightning far away on the left.
- Below the horizon, big rolling dark blue-green swells coming toward the viewer, white foam on the crests, the nearest waves big and close at the bottom of the picture.
- The lower third must stay open water where small figures will stand in a canoe on the right and a giant creature will rise on the left (they are NOT in the picture): no rocks, no boats, no islands, no creatures, no land at all.
- No text, no border.

The first picture (ngoyisl_sprite.png) is the creature that will fight in front of this sea: match its water colours and its foam; do not draw it.`;
const kids=[];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Ngoyman mapu, the island creature',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Gemini prompts · 18 December 2026 · 2 pictures: fx_rew, bg_isl')]));
kids.push(P('The fight with the island and its reward already work with art drawn by the game: the open sea behind the fight and the giant wave of «Fütrake rew» are drawn in code. These two pictures replace them. Save them as art/kuyfi/fx_rew.png and art/kuyfi/bg_isl.png and send them to me: the game is wired for both.'));
kids.push(H1('How to use this document'));
kids.push(NL('One Gemini chat per picture. Paste the prompt and attach the pictures shown right under it, in that order (they are also in Kuyfi_Mapu_isla_refs.zip).'));
kids.push(NL('fx_rew: check that the wave moves right to left and breaks to the left in every frame, and that the waterline stays at the same height.'));
kids.push(NL('bg_isl: check that there is nothing but sea and sky: no island, no boat, no creature.'));
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H2('1. fx_rew.png · the giant waves'));
kids.push(CODE(PW));
kids.push(P([B('Attach: '),'1) ngoyisl_sprite.png'],{keepNext:true}));
kids.push(IMG('ngoyisl_sprite.png',420));
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H2('2. bg_isl.png · the open sea'));
kids.push(CODE(PB));
kids.push(P([B('Attach, in this order: '),'1) ngoyisl_sprite.png   2) ref_backdrop_style.png'],{keepNext:true}));
kids.push(IMG('ngoyisl_sprite.png',420));kids.push(IMG('ref_backdrop_style.png',520));
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_isla_Gemini.docx',b);console.log('ok')});

/* Gemini prompts for the rest of Kuyfi Mongelechi Wapi (Dec 18): the wampo (crossing, per hero, and in battle), the water
   (crossing tile, battle foreground), the crossing's hazards and its walls of water. Output: docs/Kuyfi_Mapu_isla2_Gemini.docx */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_isl2/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMG=(f,w0)=>{const s=SZ(R+f);const w=Math.min(w0,620),h=Math.round(w*s[1]/s[0]);return new Paragraph({spacing:{after:140},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:h}})]})};



const FIN=`16-bit, SNES-era pixel art for a Chrono Trigger-style RPG, matching the attached pictures: dark one-pixel outlines, cel shading with two or three tones per colour lit from the top left, saturated colours. No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const MAG=`BACKGROUND: flat solid #FF00FF magenta everywhere outside the drawing. No text, no numbers, no cell borders, no shadows on the background. Nothing touches the image edge or crosses into another cell.`;
const WAMPO=`a wampo: a Mapuche dugout canoe carved from a single tree trunk, dark brown wood with lighter adze marks along its sides, a blunt raised bow and stern, about two and a half times as long as the paddler is tall, no sail, no decorations`;
const HERO={millaray:'Millaray',ayelen:'Ayelen',llanka:'Llanka',kallfurungi:'Kallfürüngi',lienkura:'Lienkura'};
const PW=h=>`${FIN}

Draw an animation sprite sheet: the hero ${HERO[h]} paddling ${WAMPO}, on the open sea, seen from BEHIND and a little from above (the camera of the overworld map, looking north): the canoe points straight UP the picture, away from the viewer, and we see the hero's back, sitting in the middle of the canoe. We never see the hero's face.

The hero is exactly the character of the attached walk sheet (ow_${h}.png): the same hair, clothes and colours as the BACK view (its bottom row), sitting, at the same pixel size.

Four frames, a 2 × 2 grid of equal cells on a 1024 × 1024 image, read left to right, top to bottom, a looping paddling cycle with one long single-bladed paddle:
  Frame 1: the paddle reaches forward into the water on the LEFT side, arms stretched, the body leaning forward.
  Frame 2: the paddle pulls back along the LEFT side, the body leaning back, a small splash at the blade.
  Frame 3: the paddle reaches forward into the water on the RIGHT side.
  Frame 4: the paddle pulls back along the RIGHT side, a small splash at the blade.
The canoe is the same size and in the same place in all four cells (only the hero and the paddle move). A thin line of white foam along the canoe's sides is fine; NO other water.

${MAG}`;
const PB=`${FIN}

Draw a single sprite: ${WAMPO}, seen exactly from the SIDE at water level, EMPTY, its bow pointing to the LEFT. It floats low: only the upper two thirds of the hull show, the bottom edge is a straight waterline with a little white foam along it. Two people will stand in it, drawn by the game (the hero sheet attached shows their size: the canoe is about two and a half of those figures long, and its side comes up to their knees). Image 1536 × 512, the canoe filling the width.

${MAG}`;
const PT=`${FIN}

Draw a SEAMLESS TILE, 1024 × 1024, of the open stormy sea seen straight from ABOVE: dark blue-green water with rolling swells, white foam streaks and small crests, in the colours of the attached sea (bg_isl.png). It must tile perfectly in both directions (the left edge continues into the right edge, the top into the bottom): no frame, no vignette, no light spot, no boats, no land, no creatures. Even, busy texture all over so it can scroll.`;
const PF=`${FIN}

Draw a SEAMLESS HORIZONTAL STRIP, 2048 × 256, of choppy sea seen from the SIDE at water level: a row of small breaking waves with white foam crests along the top, dark blue-green water below them, in the colours of the attached sea (bg_isl.png) and the attached wave (fx_rew.png). Everything above the waves is flat #FF00FF magenta. The strip must tile left to right (its left end continues its right end). It is laid in front of a canoe in battle, so the crests are uneven and lively, and the water below them fills the lower half of the strip.`;
const PH=`${FIN}

Draw a sprite sheet of the things a giant stone island creature (attached: kuyfi_mongelechi_wapi.png) throws at a small canoe on the sea, seen from ABOVE, the camera looking down at the water. A 4 × 3 grid of equal cells on a 1024 × 768 image (each cell 256 × 256), read left to right, top to bottom, each thing centred in its cell:
  Row 1, cell 1: a boulder from the creature's back, mossy grey stone, seen from above while falling (a rough round shape with moss and barnacles).
  Row 1, cell 2: the same boulder turned a quarter (for a tumbling loop).
  Row 1, cell 3: a drifting log, a bare dark trunk with a broken branch, lying diagonally.
  Row 1, cell 4: the same log rocked a little the other way.
  Row 2, cells 1 to 4: a whirlpool in the sea, seen from above, four frames of one turning loop: a spiral of dark water with white foam arms and a dark centre; the arms advance a quarter turn each frame.
  Row 3, cells 1 to 4: a splash where a boulder hits the water, four frames: (1) a small white burst, (2) a tall crown of water and spray, (3) the crown falling apart into drops, (4) rings of foam spreading on the water.
Each frame keeps to its cell; the whirlpool and the splash are drawn on dark sea water only as large as the effect itself; outside that, magenta.

${MAG}`;
const PWL=`${FIN}

Draw a SEAMLESS HORIZONTAL STRIP, 2048 × 384, of a WALL OF WATER seen from ABOVE: a long rolling wave crossing the sea from left to right, its crest a thick line of white breaking foam and spray, deep blue-green water on both sides of the crest fading out to the strip's top and bottom edges. In the colours of the attached wave (fx_rew.png). It must tile left to right. Outside the water, flat #FF00FF magenta.`;
const kids=[];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Kuyfi Mongelechi Wapi: the wampo, the water and the crossing',font:F,size:38,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Gemini prompts · 18 December 2026 · 10 pictures')]));
kids.push(P('The giant wave (fx_rew) and the stormy sea behind the fight (bg_isl) are in the game. Everything else of the island is still drawn in code: the wampo, the water of the crossing, what the island throws, its walls of water, and the waves in front of the canoe in battle. These ten pictures replace them. Each one is optional and independent: drop it in art/kuyfi/ under the name given and the game uses it on the next build, in place of the drawing in code.'));
kids.push(H1('How to use this document'));
kids.push(NL('One Gemini chat per picture. Paste the prompt and attach the pictures shown right under it, in that order (they are also in Kuyfi_Mapu_isla2_refs.zip).'));
kids.push(NL('The wampo for the crossing is one sheet per hero (five sheets), because the hero is in it. Do them in one chat if Gemini keeps the canoe the same: "Same sheet, now with [hero] (attached)."'));
kids.push(NL('Check the tiles (sea_tile, sea_front, sea_wall) by putting two copies side by side: there should be no seam.'));
const list=[];
for(const h of Object.keys(HERO))list.push(['wampo_'+h+'.png · '+HERO[h]+' in the wampo (the crossing)',PW(h),['ow_'+h+'.png','bg_isl.png']]);
list.push(['wampo_b.png · the wampo in battle',PB,['battle_scale_ref.png','bg_isl.png']]);
list.push(['sea_tile.png · the sea of the crossing (tile)',PT,['bg_isl.png']]);
list.push(['sea_front.png · the waves in front of the canoe in battle (strip)',PF,['bg_isl.png','fx_rew.png']]);
list.push(['sea_hz.png · what the island throws in the crossing',PH,['kuyfi_mongelechi_wapi.png','fx_rew.png']]);
list.push(['sea_wall.png · a wall of water in the crossing (strip)',PWL,['fx_rew.png','bg_isl.png']]);
let n=1;for(const [t,pr,refs] of list){kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2((n++)+'. '+t));kids.push(CODE(pr));
  kids.push(P([B('Attach, in this order: '),refs.map((r,i)=>(i+1)+') '+r).join('   ')],{keepNext:true}));for(const r of refs)kids.push(IMG(r,r.startsWith('ow_')?300:420))}
fs.writeFileSync(OUT+'isla2_prompts.txt',list.map(([t,pr,refs])=>t+' · attach '+refs.join(', ')+'\n\n'+pr).join('\n\n==========\n\n'));
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_isla2_Gemini.docx',b);console.log('ok')});

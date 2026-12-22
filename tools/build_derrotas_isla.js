/* Gemini prompts for the defeats (Dec 18): Kuyfi Mongelechi Wapi sinking back into the sea, each hero and Liwen collapsing in
   battle, and the wampo capsizing. Output: docs/Kuyfi_Mapu_derrotas_isla_Gemini.docx (+ docs/derrotas_isla_prompts.txt) */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_derrotas_isla/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMG=(f,w0)=>{const s=SZ(R+f);const w=Math.min(w0,620),h=Math.round(w*s[1]/s[0]);return new Paragraph({spacing:{after:140},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:h}})]})};




const FIN=`16-bit, SNES-era pixel art for a Chrono Trigger-style RPG, matching the attached pictures exactly in style: dark one-pixel outlines, cel shading with two or three tones per colour lit from the top left, saturated colours. No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const MAG=`BACKGROUND: flat solid #FF00FF magenta everywhere outside the drawing. No text, no numbers, no labels, no cell borders, no grid lines, no shadows on the background. Nothing touches the image edge or crosses into another cell.`;
const STRICT=`STRICT RULES (do not change these): keep the character exactly as in the attached sheet: the same face, hair, headband, clothes, colours, jewellery and proportions. Do not redesign, restyle, age or recolour anything. Do not add weapons, blood, wounds or tears in the clothes. If the character holds something in the attached sheet (Llanka's spear), it drops from the hand in frame 2 and lies on the ground beside them. Jewellery worn on the chest (the silver trapelakucha) stays on the FRONT of the chest in every frame, never on the back.`;
const HERO={millaray:['Millaray','a girl'],llanka:['Llanka','a boy'],ayelen:['Ayelen','a girl (her clothes are BLACK, as in her sheet; keep them black)'],kallfurungi:['Kallfürüngi','a boy'],lienkura:['Lienkura','a girl (light-blue küpam and cloak, as in her sheet)'],liwen:['Liwen','a girl (black dress with teal bands, teal headband, two braids, as in her sheet)']};
const PISL=`${FIN}

Draw the DEFEAT of the giant creature in the attached picture (kuyfi_mongelechi_wapi.png): an ancient living island of stone, a huge turtle-like beast with a whole island on its back (mountain, trees, waterfalls, ruined stone columns) and glowing blue eyes, standing in the sea. It has lost the battle and sinks slowly back into the sea, going back to sleep.

A 2 × 2 grid of four equal cells on a 1024 × 1024 image, read like a book (top left, top right, bottom left, bottom right). Same layout as the attached format example (format_example_def_mangin.png): one picture per cell, the creature at the SAME SIZE and the SAME PLACE in every cell, and the WATERLINE at the SAME HEIGHT in every cell (a straight horizontal line about 80% down each cell). The creature faces RIGHT, exactly as in the attached picture.
  Frame 1 (struck): the whole creature as in the attached picture, its head thrown back roaring, eyes blazing bright blue-white, bright cracks of light running across its stone shell, a few rocks breaking off its back.
  Frame 2 (sinking): it has sunk to its chest: the sea is now up to its shoulders, its claws are under water, the eyes still glowing but weaker, rocks and earth sliding off its back into the sea, the waterfalls on its back pouring hard, big white foam where the water meets its body.
  Frame 3 (going under): only the top of its head and its back with the island stay above the water; the eyes are half closed, a dim blue; a wide ring of churning white foam around it; a couple of trees leaning.
  Frame 4 (asleep): only the island is left above the sea: the mountain, the trees, the ruined columns and the waterfalls, calm, as an ordinary small island; at the waterline in front, the closed eye of the creature can just be seen as a stony ridge; a thin ring of white foam around it; no glow anywhere.
Draw ONLY what is above the waterline, plus a band of white foam ON the waterline. Everything below the waterline is flat magenta (the game draws the sea). Do not draw the sky.

${MAG}`;
const PKO=h=>`${FIN}

${STRICT}

Draw the battle DEFEAT of ${HERO[h][0]}, ${HERO[h][1]}, the character of the attached battle sheet (battle_${h}.png): a row of four poses facing LEFT. Draw a new sheet in exactly the same format: ONE ROW of four equal cells, the image as wide and as tall as the attached sheet, the character at the SAME pixel size and standing on the SAME ground line as in the attached sheet, facing LEFT (toward the enemy) in every frame.
  Frame 1 (hit hard): the same hurt pose as the 4th cell of the attached sheet, but staggering one step back, knees buckling, eyes shut.
  Frame 2 (down on one knee): one knee on the ground, one hand on the ground in front, head hanging, exhausted.
  Frame 3 (falling): falling forward (toward the left), both hands reaching for the ground, the body almost flat.
  Frame 4 (fallen): lying on the ground face down, stretched out toward the left, arms forward, eyes closed, still. The body lies on the same ground line as the feet in frame 1. A small puff of dust is fine.
Do not show the character lying on their back. Each frame stays inside its own cell.

${MAG}`;
const PWB=`${FIN}

Draw the wampo of the attached picture (wampo_b.png: a Mapuche dugout canoe carved from one tree trunk, seen from the SIDE at water level, bow to the LEFT) CAPSIZING in a stormy sea after being hit by a giant wave (the attached wave: fx_rew.png). The canoe is EMPTY (the game draws the people falling out).

A row of four equal cells on a 2048 × 512 image, read left to right. The canoe is the SAME SIZE as in the attached picture in every cell, centred, and the WATERLINE is at the SAME HEIGHT in every cell (about 75% down).
  Frame 1: the canoe tipping: its near side dipping under, the far side rising, a burst of white spray along the hull.
  Frame 2: the canoe on its side, its open inside facing the viewer, a tall crown of white water breaking over it.
  Frame 3: the canoe upside down, the dark rounded hull up, half under water, foam and drops falling around it.
  Frame 4: only the tip of the hull and the bow showing above the water, sinking, a ring of white foam and a few bubbles.
Draw ONLY what is above the waterline, plus a band of white foam ON the waterline. Everything below the waterline is flat magenta (the game draws the sea).

${MAG}`;
const kids=[];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The defeats: Kuyfi Mongelechi Wapi, the heroes and the wampo',font:F,size:38,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Gemini prompts · 18 December 2026 · 8 pictures')]));
kids.push(P('These replace the defeats the game now draws in code. When the island is beaten it sinks back into the sea; when the party loses, each hero collapses (on land) or the wampo capsizes (at sea), and then the defeat screen comes. Each picture is optional and independent: put it in art/kuyfi/ under the name given, and the game uses it; until then it keeps the coded animation.'));
kids.push(H1('How to use this document'));
kids.push(NL('One Gemini chat per picture. Paste the prompt and attach the pictures shown right under it, in that order (they are also in Kuyfi_Mapu_derrotas_isla_refs.zip).'));
kids.push(NL('The five hero sheets and Liwen\u2019s share one prompt. They can be done in one chat if Gemini keeps the poses the same: "Same sheet, now with [hero] (attached battle sheet)." Check every frame against the attached sheet: Gemini tends to drift (hair, clothes, the trapelakucha moving to the back, Ayelen\u2019s clothes changing colour).'));
kids.push(NL('Check that the island and the wampo stay the same size and that the waterline does not move from cell to cell; the game lines the frames up on it.'));
kids.push(NL('Background must be flat #FF00FF magenta, with nothing below the waterline in pictures 1 and 8.'));
const list=[];
list.push(['def_ngoyisl.png · Kuyfi Mongelechi Wapi sinks back into the sea',PISL,['kuyfi_mongelechi_wapi.png','format_example_def_mangin.png','bg_isl.png']]);
for(const h of ['millaray','llanka','ayelen','kallfurungi','lienkura','liwen'])list.push(['ko_'+h+'.png · '+HERO[h][0]+' falls in battle',PKO(h),['battle_'+h+'.png']]);
list.push(['ko_wampo.png · the wampo capsizes',PWB,['wampo_b.png','fx_rew.png','bg_isl.png']]);
let n=1;for(const [t,pr,refs] of list){kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2((n++)+'. '+t));kids.push(CODE(pr));
  kids.push(P([B('Attach, in this order: '),refs.map((r,i)=>(i+1)+') '+r).join('   ')],{keepNext:true}));for(const r of refs)kids.push(IMG(r,r.startsWith('battle_')?620:420))}
fs.writeFileSync(OUT+'derrotas_isla_prompts.txt',list.map(([t,pr,refs])=>t+' · attach '+refs.join(', ')+'\n\n'+pr).join('\n\n==========\n\n'));
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_derrotas_isla_Gemini.docx',b);console.log('ok')});

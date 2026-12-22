/* Gemini prompt for the wampo's wake in the crossing (Dec 18). Output: docs/Kuyfi_Mapu_estela_Gemini.docx (+ docs/estela_prompts.txt) */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_estela/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMG=(f,w0)=>{const s=SZ(R+f);const w=Math.min(w0,620),h=Math.round(w*s[1]/s[0]);return new Paragraph({spacing:{after:140},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:h}})]})};





const FIN=`16-bit, SNES-era pixel art for a Chrono Trigger-style RPG, matching the attached sea (sea_tile.png) exactly in style and colours: the same pixel size, the same white foam strokes and blue-green water tones, cel shading, no anti-aliasing, no gradients, no blur, no painterly rendering.`;
const MAG=`BACKGROUND: flat solid #FF00FF magenta everywhere that is not the wake. No text, no numbers, no labels, no cell borders, no grid lines. Nothing crosses into another cell.`;
const PW=`${FIN}

Draw the WAKE of a small dugout canoe (the attached wampo_millaray.png) moving fast across a stormy sea, seen straight from ABOVE, the camera looking down. The canoe is moving UP the picture, toward the top edge. Do NOT draw the canoe: draw only the water it disturbs behind it.

An animation of FOUR frames in ONE ROW of equal cells on a 2048 × 1024 image (each cell 512 wide × 1024 tall), read left to right, a seamless loop.
In every cell:
  - The canoe's stern is at the TOP CENTRE of the cell, touching the top edge: the wake starts there, about 90 pixels wide.
  - Right behind the stern, a churn of white water: broken foam, bubbles and swirls, as wide as the canoe, that widens and thins out downward over the top third of the cell.
  - From the stern, two diverging arms of foam form a V (a Kelvin wake): each arm a broken line of small breaking crests with white foam and a darker blue-green trough on its outer side, the two arms opening at about 40 degrees in total, so at the bottom of the cell they are about 440 pixels apart, still inside the cell.
  - Between the arms, a few faint curved ripples crossing the wake, bowed toward the bottom.
  - The whole wake fades into the plain sea toward the bottom of the cell: strong foam at the top, only a few thin streaks at the bottom.
Draw only the foam and the disturbed water of the wake; leave the calm sea outside it as magenta (the game draws the sea underneath).
The loop: from frame to frame the foam patterns and ripples move DOWN by a quarter of their spacing, and the churn behind the stern boils (changes shape), while the V stays in the same place.

${MAG}`;
const kids=[];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The wake of the wampo (the crossing)',font:F,size:38,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Gemini prompt · 18 December 2026 · 1 picture')]));
kids.push(P('The V-shaped wake behind the canoe in the crossing to Kuyfi Mongelechi Wapi is drawn in code for now, and it still reads as lines on the water. This painted wake replaces it. Put it in art/kuyfi/ as wake.png and the game uses it: hung from the stern, turned toward where the canoe came from when the player steers, looping, with its far end fading into the sea. The bow wave stays drawn in code.'));
kids.push(H1('How to use this document'));
kids.push(NL('One Gemini chat. Paste the prompt and attach the pictures shown right under it, in that order (they are also in Kuyfi_Mapu_estela_refs.zip). The third picture shows the crossing as it looks now, with the coded wake, so Gemini sees where the wake goes.'));
kids.push(NL('Check that the wake starts at the top centre of every cell, at the same place, and that the background is flat magenta outside the foam.'));
kids.push(NL('If Gemini draws the canoe, ask again: "Same sheet, without the canoe: only the water behind it."'));
const list=[['wake.png · the wake behind the wampo',PW,['sea_tile.png','wampo_millaray.png','crossing_now.png']]];
let n=1;for(const [t,pr,refs] of list){kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2((n++)+'. '+t));kids.push(CODE(pr));
  kids.push(P([B('Attach, in this order: '),refs.map((r,i)=>(i+1)+') '+r).join('   ')],{keepNext:true}));for(const r of refs)kids.push(IMG(r,r==='crossing_now.png'?520:380))}
fs.writeFileSync(OUT+'estela_prompts.txt',list.map(([t,pr,refs])=>t+' · attach '+refs.join(', ')+'\n\n'+pr).join('\n\n==========\n\n'));
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_estela_Gemini.docx',b);console.log('ok')});

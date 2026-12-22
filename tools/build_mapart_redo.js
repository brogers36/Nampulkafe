const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_mapart/';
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



const ST=`Create 16-bit, SNES-era pixel art for the overworld of a Chrono Trigger-style RPG, seen from the game's usual top-down three-quarter view (we see the front and a little of the top). Dark one-pixel outlines, warm cel shading lit from the top left with two or three tones per colour, saturated but natural colours. No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const MAG=`Background: flat, solid #FF00FF magenta everywhere and nothing else. No ground, no grass, no shadow on the ground, no text, no borders. Nothing may touch the edge of the image.`;
const TILE=`The square must tile seamlessly: its left edge continues into its right edge and its top edge into its bottom edge, so that many copies laid side by side and one under another make one continuous surface with no visible seams, no frame and no vignette. Fill the whole square, edge to edge. No text.`;
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The map art, two sheets redone',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 20 December 2026')]));
kids.push(H1('What is in here'));
kids.push(UL('The other nine map sheets are in the game. Two are redone here, after seeing them at game size:'));
kids.push(UL('The thickets in snow: every tuft got its own round cap of snow, so at game size they read as piles of snowballs, and the green of the bush hardly shows.'));
kids.push(UL('The sown field: the sprouts are so small and so many that at game size the field reads as bare brown furrows.'));
kids.push(UL('Under each prompt: how your first version looks in the game, the first version itself, and the picture to match.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt. Attach the pictures shown right under each prompt (also in docs/refs_mapart/ in the repo).'));
kids.push(UL('Send them back named land_bush_pukem.png and land_field_sprout.png, as before.'));
kids.push(H1('The prompts'));
prompt('1 · The thickets in snow, redone · land_bush_pukem.png',ST+`

Draw exactly the same three thickets as in the attached ref_redo_bush_summer (the summer thickets already in the game), in the same shapes, sizes and order, side by side in thirds, but in deep winter. The bush must still read clearly as a green shrub: dark green and blue-green leaves fill most of each bush. The snow lies the way real snow lies on a shrub: one thick, uneven drift resting on the top of the bush, thinning toward the sides, a few smaller patches caught on the upper leaves on the sunlit left, and a little snow piled at the foot. Do NOT give each tuft its own round white cap: the attached ref_redo_snow_first did that, and in the game it looks like a pile of snowballs (ref_redo_snow_ingame). No flowers, no berries; two or three bare twigs poking out of the snow.

`+MAG,[['ref_redo_snow_ingame.png','your first version in the game: it reads as piles of snowballs',380],['ref_redo_snow_first.png','your first version (do not copy its round caps)',380],['ref_redo_bush_summer.png','the summer thickets in the game: the same three bushes, the shapes to keep',380]]);
prompt('2 · A field just sown, redone · land_field_sprout.png',ST+`

Draw one square tile of a field just sown, seen from above at the same three-quarter angle, made to be read small (the game shows this whole square about six tiles across). Only THREE furrows across the square, running left to right, each one wide, with dark-brown tilled earth and a clear lighter ridge. On each ridge, a row of about six young plants, large and clear: each sprout is a little tuft of three or four bright green leaves with a lighter top edge and a dark outline, spaced evenly, some kachilla (wheat: thin upright blades) and some poñü (potato: rounder leaves). The green of the sprouts should cover about a quarter of the square, so the field reads as green rows, not as bare earth. No stones bigger than a pebble, no people, no fences, no paths.

`+TILE,[['ref_redo_sprout_ingame.png','your first version in the game: at this size it reads as bare brown furrows',380],['ref_redo_sprout_first.png','your first version (far too many, far too small sprouts)',380],['ref_redo_grown_ingame.png','the grown field in the game, which works: rows wide and clear enough to read',380]]);
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_mapa_arte_rehacer_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_mapart_redo.txt','Kuyfi Mapu · the map art, redone · prompts for Gemini (see docs/Kuyfi_Mapu_mapa_arte_rehacer_Gemini.docx)\n\n'+txt.join('\n'));console.log('ok')});

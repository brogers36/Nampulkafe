const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_eddy/';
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
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · La octava piedra y la kura pifilka',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini: el final del remolino · 17 de diciembre de 2026')]));
kids.push(H1('What is in here'));
kids.push(UL('wall_7: the eighth carving. It appears on the stone at the mouth of the eddy when the stolen day ends, and is shown over the dialogue like the other seven (150 pixels wide on the game screen). Until it comes, the game draws the scratched grey slab.'));
kids.push(UL('inst_kura_pifilka: Antüray\'s stone pifilka, the reward of the eddy, drawn as an item like the eight instruments, on magenta.'));
kids.push(UL('fx_kura_pifilka: the animation of its attack, a six-frame strip in the same format as the verb animations you made (Kewun_Verb_Animations.docx). The game plays it over every wekufü when the pifilka is blown: time comes back over them and last round\'s blows land again.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt. Attach the pictures shown right under each prompt (also in docs/refs_eddy/).'));
kids.push(UL('Send them back named wall_7, inst_kura_pifilka and fx_kura_pifilka.'));
kids.push(UL('Check the carving for letters or numbers (Gemini likes to add them). If it has any, reply: "Remove all letters, numbers and text from the stone; only carved pictures."'));
kids.push(H1('The prompts'));
prompt('The eighth carving: the days lifted out of time · wall_7',
`Create a picture of a carved stone panel, as a game illustration shown over a dialogue box, in exactly the style of the attached ref_wall6 and ref_wall0 (two carvings already in the game: match their stone, their grooves, their light and their finish). The panel fills the whole image: a slab of grey-brown stone, weathered and cracked, photographed straight on. The picture on it is cut into the stone in the manner of Mapuche petroglyphs and the stepped geometry of trarikan weaving: thick grooves, stepped lines, lozenges and zigzags, no shading inside the figures, no perspective, figures shown flat and frontal. The grooves are darker than the stone, with a thin lighter edge where light catches the rim. No colour except the stone itself and one accent of red ochre. No text, no letters, no numbers, no frame, no border, nothing outside the slab. The composition must read at 150 pixels wide, so: few figures, large, with empty stone around them.
The carving: Across the middle of the slab, from edge to edge, a wide wavy band made of three parallel grooves: the river of time. At the top centre, a large open hand reaching down into the river, lifting out a round stone; inside that stone, a sun with its rays (a circle with short straight rays all round). From the hand, three dotted curved lines arc to the right and fall back into the river further along, each ending in a smaller round stone sitting in the river. On top of each of those three small stones stands a tiny human figure with one arm raised high, as someone swearing an oath. At the far left, near the edge, the same sun carved twice side by side, both finished now. One accent: red ochre rubbed into the sun inside the lifted stone.
The stone: the same rounded standing stone as in the attached ref_mouth_stone (the stone at the mouth of the eddy, where this carving appears), seen straight on and filling the frame; slightly paler and freshly cut where the new carving is, as if the grooves had just appeared.`,
[['ref_wall6.png','the seventh carving (match its style)',300],['ref_wall0.png','the first carving (match its style)',300],['ref_mouth_stone.png','the stone at the eddy\'s mouth, where the eighth carving appears',260]]);
prompt('Antüray\'s stone pifilka · inst_kura_pifilka',
`Create a single game item illustration in exactly the style of the attached ref_instruments (the eight instruments already in the game: match their painted finish, their soft lighting from the upper left, their outline and their size on the canvas). Flat solid magenta background (#FF00FF), nothing else in the picture, no shadow on the ground, no text.
The item: a kura pifilka, a small Mapuche whistle made of stone rather than wood: a short, flat, rounded-rectangular block of dark grey-green stone, about the size of a hand, with two small round holes side by side on its top edge (where it is blown) and polished smooth and slightly glossy at the edges from many hands. Carved lightly on its face: a small sun with rays, the same sun drawn twice, side by side. A thin braided wool cord, dark red, tied through a hole at one end. Old and worn, but whole. Shown at a slight angle, as the wooden pifilka is in the reference.`,
[['ref_instruments.png','the eight instruments (the wooden pifilka is the second in the top row)',300]]);
prompt('The kura pifilka attack: time comes back · fx_kura_pifilka',
`Create a 16-bit SNES-style battle effect sprite sheet in exactly the style and format of the attached ref_fx_amutu and ref_fx_wunotreka (two verb animations already in the game: match their pixel size, their outlines, their palette treatment and their layout). One horizontal strip of 6 frames side by side, each frame a square cell, 6:1 overall, 4992 x 832 pixels. Flat solid magenta background (#FF00FF) everywhere, no gradients in the background, no ground, no characters, no text, no numbers. The effect is centred in each cell and stays inside it. It plays over an enemy in battle, about 64 pixels across on the game screen, so shapes must be bold and readable small.
The effect: the sound of a stone whistle that makes time go back over the enemy, so that the blows it took a moment ago land on it again.
Frame 1: a small shrill burst at the centre: two thin pale-amber sound rings, close together, like a whistle's note.
Frame 2: the rings widen into a circle, and inside it a sun with short straight rays appears twice side by side, small, in pale stone-grey with an amber glow (the same twin-sun motif as the carved stones).
Frame 3: the circle becomes a spiral turning backward (counter-clockwise, its arm pointing left), pale violet and amber, with three faint ghost copies of a white impact star scattered inside it, as if earlier blows were coming back.
Frame 4: the ghost stars snap solid: three bright white-and-amber impact stars at once, with short backward chevrons («) behind each, and the spiral at its brightest.
Frame 5: the stars burst into small grey stone chips and amber dust that drift outward; the spiral thins.
Frame 6: only a fading backward swirl of pale violet dust and two tiny twin suns, almost gone.
Palette: pale amber, warm stone grey, pale violet and white, with dark outlines as in the references. No pink tints: keep every colour clearly different from the magenta background.`,
[['ref_fx_amutu.png','the amutu- animation (match its style and format)',520],['ref_fx_wunotreka.png','the wüñotreka- animation (match its style and format)',520]]);
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_octava_piedra_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_octava_piedra.txt',txt.join('\n'));console.log('ok')});

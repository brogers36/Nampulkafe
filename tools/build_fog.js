const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_fog/';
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

const ST=`Create 16-bit, SNES-era pixel art for a weather effect in a Chrono Trigger-style RPG. It is drawn over the whole game screen, on top of the map and the characters, so it is only the fog itself: soft-edged but made of pixels, with two or three grey tones and a little dithering at the edges, no smooth airbrush gradients, no photographic clouds. Draw it in white and light grey on a flat, pure black (#000000) background and nothing else: the game treats black as empty and uses the brightness as how thick the fog is, then colours it itself. No ground, no sky, no characters, no text, no border.`;
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Tromü: fog and smoke',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 20 December 2026')]));
kids.push(H1('What is in here'));
kids.push(UL('Six sheets for everything misty the game draws over the map: the tromü weather, the fog of Tromü mapu and of the pass, the smoke of Fitruñ\'s cave, and the brown haze and the darkness at the edges that lie over every cave and ruka. Right now each of these is a flat wash of grey or brown with a few ovals drifting across it (the pictures under each prompt).'));
kids.push(UL('They are white on black, not on magenta: fog is see-through, and black lets the game read how thick it is at each point. The game tints them (grey-white for fog, brown-grey for smoke) and slides them across the screen at two speeds.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt. Attach the pictures shown right under each prompt (also in docs/refs_fog/ in the repo).'));
kids.push(UL('Send them back named fog_layer.png, fog_wisps.png, smoke_layer.png, smoke_puffs.png, haze_layer.png and dark_edge.png.'));
kids.push(UL('If the background comes back grey, blue or with a gradient, reply: "Make the background flat pure black (#000000) everywhere the fog is not."'));
kids.push(UL('If a layer shows a seam when repeated side by side, reply: "Make it tile seamlessly from left to right: the left edge must continue into the right edge."'));
kids.push(H1('The prompts'));
prompt('The fog, a drifting layer · fog_layer.png',ST+`

Draw one wide image (16:9) of a layer of low fog: long, ragged horizontal banks of mist at different heights, thick in some places and thin or open (black) in others, about half of the image covered. The banks have soft, torn edges and a few thin streamers trailing off to the right, as if a light wind were moving them. Nothing in it is round or puffy like a summer cloud: it is flat, low and stretched. The image must tile seamlessly from left to right (the left edge continues into the right edge), because the game slides it sideways without end. Keep the top and bottom edges of the image black.`,
[['ref_fog_deep.png','Tromü mapu now: one flat grey wash over everything',380],['ref_fog_pass.png','the tromü weather on the pass now',380]]);
prompt('Wisps of fog · fog_wisps.png',ST+`

Draw six separate wisps of fog in one wide image (16:9), in two rows of three, evenly spaced, none touching another or the edge. Each is a single small bank of mist, two to three times as wide as it is tall, with a thicker middle and thin torn ends. Make the six clearly different: one long and thin, one short and dense, one forked at one end, one with a hole in it, one curling upward at the end, one breaking into two pieces. The game moves these one by one in front of the characters.`,
[['ref_fog_pass.png','the tromü weather now: the pale ovals are what the game draws for wisps',380]]);
prompt('The smoke, a drifting layer · smoke_layer.png',ST+`

Draw one wide image (16:9) of thick smoke filling a cave: heavy, billowing, rolling folds, denser than fog, covering about three quarters of the image, with only a few thin dark gaps. The folds are rounded and curl over one another, rising slightly from lower left to upper right. Here and there a darker hollow between two folds. The image must tile seamlessly from left to right (the left edge continues into the right edge) and from top to bottom (the top edge continues into the bottom edge), because the game slides it in both directions.`,
[['ref_fog_smoke.png','Fitruñ\'s cave now: a flat brown wash with ovals, and a clear circle around the player',380]]);
prompt('Puffs of smoke · smoke_puffs.png',ST+`

Draw six separate puffs of smoke in one wide image (16:9), in two rows of three, evenly spaced, none touching another or the edge. Each is a rounded, billowing puff about as wide as it is tall, made of three to five overlapping lobes, brighter in the middle and thinning at the rim. Make the six clearly different in shape and size, from a small tight puff to a large loose one that is coming apart. The game lets these rise and fade from chimneys, vents and fires.`,
[['ref_fog_smoke.png','the smoke now',380]]);
prompt('The brown haze of the caves · haze_layer.png',ST+`

Draw one wide image (16:9) of the thin haze that hangs in the still air of a cave or a ruka lit by one fire: not fog and not smoke, but dusty, warm air. Very faint, uneven veils that cover the whole image lightly, a little thicker in three or four soft patches and almost nothing between them, with fine grain like dust in a beam of light and twenty or thirty tiny separate bright specks (motes of dust and ash) scattered unevenly. Nothing in it has a hard edge or a clear shape. Overall it is dim: mostly dark grey on black, never bright white except the specks. The image must tile seamlessly from left to right and from top to bottom, because the game slides it slowly in both directions and colours it warm brown.`,
[['ref_haze_cave.png','a cave now: the brown haze is the even, dotted tint over the whole picture',380],['ref_haze_den.png','a den now: the same tint, thicker toward the edges',380]]);
prompt('The darkness at the edges · dark_edge.png',ST.replace('only the fog itself','only the darkness itself')+`

Draw one wide image (16:9) that is the light of a single small fire seen from above in a dark cave, as a mask: a bright, roughly round pool of light in the exact centre of the image, about one third of the image height across, pure white at its heart, falling away unevenly to black toward the edges. The edge of the light is not a clean circle: it is ragged, with soft tongues of light reaching outward and darker notches between them, and it breaks up into a pixel dither as it fades, the way light breaks up on rough rock. The four corners and all four edges of the image are pure black. The game lays this over the cave centred on the player, and uses black as full darkness and white as fully lit.`,
[['ref_haze_den.png','a den now: the darkness closes in evenly, in a plain circle, from the edges',380]]);
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_tromu_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_fog.txt',txt.join('\n'));console.log('ok')});

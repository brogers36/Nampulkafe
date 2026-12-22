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


const ST=`Create 16-bit, SNES-era pixel art for the overworld of a Chrono Trigger-style RPG, seen from the game's usual top-down three-quarter view (we see the front and a little of the top). Dark one-pixel outlines, warm cel shading lit from the top left with two or three tones per colour, saturated but natural colours. No anti-aliasing, no gradients, no blur, no painterly rendering. Match the finish and pixel size of the attached approved drawings (the koyam, rocks and ruka already in the game): the same hand, the same density of pixels.`;
const MAG=`Background: flat, solid #FF00FF magenta everywhere and nothing else. No ground, no grass, no shadow on the ground, no text, no borders. Nothing may touch the edge of the image.`;
const TILE=`The square must tile seamlessly: its left edge continues into its right edge and its top edge into its bottom edge, so that many copies laid side by side and one under another make one continuous surface with no visible seams, no frame and no vignette. Fill the whole square, edge to edge. No text.`;
const AP=[['ref_approved_koyam.png','approved: the koyam already in the game (the hand to match)',240],['ref_approved_rock.png','approved: the rocks already in the game',240]];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · The map art',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts for Gemini · 20 December 2026')]));
kids.push(H1('What is in here'));
kids.push(UL('Eleven drawings for the parts of the overworld that are still the old code-drawn art, now that the trees, rukas, rocks and people are Gemini\'s 2x drawings: the thickets (in summer, in snow and in autumn), the sown fields, the water and the ice, the puddles of the drained riverbed, the stairs down into the dens, the word stones, and the whirl stone of Kuyfi kuyfi.'));
kids.push(UL('Under each prompt: what that thing looks like in the game now (the picture to replace) and the approved drawings whose hand it must match.'));
kids.push(UL('The thickets and the fields are the most visible: they are the green "knotted" patches on almost every map and the big green fields of the lofs. Start with those.'));
kids.push(H1('How to use this document'));
kids.push(UL('One Gemini chat per prompt. Attach the pictures shown right under each prompt (also in docs/refs_mapart/ in the repo).'));
kids.push(UL('Send them back with the names in the headings (land_bush.png, land_field_sprout.png, and so on).'));
kids.push(UL('Variants: all in ONE image, side by side, evenly spaced, the same size. The game cuts the image into equal parts.'));
kids.push(UL('For the objects, if the background comes back with a gradient or a floor, reply: "Make the background flat pure #FF00FF magenta everywhere, with no ground and no shadow." For the seamless squares, if a seam shows when two copies touch, reply: "Make it tile seamlessly: the left edge must continue into the right edge, and the top into the bottom."'));
kids.push(UL('The thicket in snow and in autumn: attach your summer land_bush.png too, so the three seasons are the same three bushes.'));
kids.push(H1('The prompts'));
prompt('1 · The thickets in summer · land_bush.png',ST+`

Draw three variants of a dense native thicket, side by side in one wide image, evenly spaced, each in its own third and the same size: a low, rounded mass of shrubs about as wide as it is tall, the kind that grows along paths and field edges in the south of Chile (michay with small spiny leaves, murta, and a branch or two of chilco with a few hanging red and purple fuchsia flowers). Leaves in olive, fresh green and a dark blue-green in the shade, clumped in small rounded tufts, light on the upper left, deep shade underneath and at the base, a few twigs showing at the bottom edge. Vary the three: one with chilco flowers, one with a few dark murta berries, one plain and a little lopsided. Each must look good alone and also when several stand touching in a row or a cluster, so keep the outline round and soft-lobed, with no trunk and no flat bottom. Keep the place and size of the current thickets (ref_bush_summer: the round green clumps with the knotted pattern).

`+MAG,[['ref_bush_summer.png','now: the thickets in summer (the green knotted clumps)',380],...AP]);
prompt('2 · The thickets in snow · land_bush_pukem.png',ST+`

Draw exactly the same three thickets as in your land_bush.png (attach it too), in the same shapes, sizes and order, side by side in thirds, but in deep winter: a thick cap of snow on top of each (white with pale blue shade), snow caught in the upper tufts, the green underneath darker and colder (dark green and grey-green), no flowers and no berries, a few bare twigs poking out of the snow.

`+MAG,[['ref_bush_pukem.png','now: the thickets in Pukem (winter)',380],['ref_approved_rock_winter.png','approved: the snowy rocks already in the game (how the snow is drawn)',380],...AP]);
prompt('3 · The thickets in autumn · land_bush_autumn.png',ST+`

Draw exactly the same three thickets as in your land_bush.png (attach it too), in the same shapes, sizes and order, side by side in thirds, but in autumn, as in Rimü: the leaves turned gold, amber, orange and rust red, a little thinner so a few dark branches show through, a few fallen leaves at the base. Match the colours of the approved autumn koyam.

`+MAG,[['ref_bush_rimu.png','now: a thicket in Rimü (autumn), beside the autumn trees',380],['ref_approved_koyam_autumn.png','approved: the autumn koyam already in the game (the colours to match)',380]]);
prompt('4 · A field just sown · land_field_sprout.png',ST.replace('(the koyam, rocks and ruka already in the game)','(the koyam and rocks already in the game)')+`

Draw one square tile of a field, seen from above at the same three-quarter angle: tilled dark-brown earth in straight furrows running left to right, about four furrows in the square, with rows of young sprouts of kachilla (wheat) and poñü (potato) coming up along the ridges, small bright-green leaves with light on the upper left, a few clods and pebbles in the furrows. Earthy browns and fresh greens, no flowers, no people, no fences, no paths.

`+TILE,[['ref_field_rayen.png','now: Rayen\'s planting fields (one green texture of knotted clumps)',380],...AP]);
prompt('5 · A field in full growth · land_field_grown.png',ST.replace('(the koyam, rocks and ruka already in the game)','(the koyam and rocks already in the game)')+`

Draw one square tile of the same field as in your land_field_sprout.png (attach it too), months later: the furrows still in rows left to right, now full of grown kachilla (wheat) almost ready, green turning to gold at the heads, the stalks leaning slightly to the right as if in a light wind, the earth showing only as thin dark lines between the rows.

`+TILE,[['ref_field_kellu.png','now: the fields of Pewün (a flat green texture)',380],...AP]);
prompt('6 · Water · land_water.png',ST.replace('(the koyam, rocks and ruka already in the game)','(the koyam and rocks already in the game)')+`

Draw three square tiles of open water side by side in one wide image (3 to 1), evenly spaced with a thin magenta gap between them: the same calm river and lake water in three moments, so that played one after another they shimmer. Deep blue-teal in the shade, lighter blue where the sky shows, short white and pale-blue glints in horizontal strokes that move a little from one square to the next, and soft dithered ripples. No shore, no plants, no rocks, no fish: water only, edge to edge inside each square.

Each square must tile seamlessly: its left edge continues into its right edge and its top edge into its bottom edge, so that many copies make one continuous surface with no visible seams. The magenta gaps between the three squares are only to separate them.`,[['ref_water_pewun.png','now: the water of the menoko and the rivers',380],...AP]);
prompt('7 · Ice · land_ice.png',ST.replace('(the koyam, rocks and ruka already in the game)','(the koyam and rocks already in the game)')+`

Draw one square tile of a frozen lake seen from above: smooth pale-blue and white ice with a few long fine cracks, darker blue patches where the ice is clear and the cold water shows underneath, a little powdery snow drifted in thin streaks, two or three tiny bright glints. Cold colours only (white, pale blue, grey-blue, a deep blue in the clear patches).

`+TILE,[['ref_ice_pukem.png','now: the ice of Pire lafken, the frozen lake',380],...AP]);
prompt('8 · The puddles of the drained riverbed · land_puddles.png',ST+`

Draw three variants of a shallow puddle left in a sandy riverbed after the water has gone, side by side in one wide image, evenly spaced, each in its own third and the same size: an irregular, rounded pool of still water (blue, with the sky reflected as a lighter streak), a rim of darker wet sand around it, a few small wet pebbles and a strand of river weed at the edge. Each puddle is about twice as wide as it is tall. Vary the three: one long and narrow, one with a pebble in the middle, one with two small pools joined.

`+MAG,[['ref_puddles_drained.png','now: the drained riverbed after Mangiñ (flat blue blobs)',380],...AP]);
prompt('9 · The stairs down into a den · land_stairs.png',ST+`

Draw two variants of an opening in the ground with rough steps going down into darkness, side by side in one wide image, each in its own half and the same size, seen at the game's three-quarter angle: a square-ish hole about one person wide, its mouth framed by uneven stones and a few roots hanging over the top edge, four or five crude steps of packed earth and flat stones going down, lit from the top left, disappearing into deep shadow at the bottom. Variant one: on sandy, dry ground with grass tufts at the rim. Variant two: on dark earth with moss and fallen koyam leaves at the rim.

`+MAG,[['ref_stairs_pewun.png','now: the stairs to the koypu\'s lodge (a black box with lines)',380],['ref_stairs_walung.png','now: the stairs on the pewen plain of Walüng',380],...AP]);
prompt('10 · The word stones · land_word_stone.png',ST+`

Draw three variants of a small upright stone tablet standing in the ground, side by side in one wide image, evenly spaced, each in its own third and the same size: a weathered grey stone about as tall as a child\'s knee, rounded at the top, slightly leaning, with a simple engraved geometric pattern on its face like the motifs woven in Mapuche textiles (steps, rhombi, zigzags), lichen in pale green and ochre spots, a little grass at its foot. No letters, no faces, no religious symbols. Vary the three: shape of the top, the pattern, the lean.

`+MAG,[['ref_signs.png','now: the signpost and, below it, the word stones (grey slabs with a mark)',380],...AP]);
prompt('11 · The whirl stone · land_whirl_stone.png',ST+`

Draw two versions of one very old stone lying in a sandy riverbed, side by side in one wide image, each in its own half and the same size. The stone is low and wide (about twice as wide as it is tall), dark grey, worn smooth by the river, with a carving on its top face: a woman with two small children beside her, cut in simple lines, and above them a spiral whirl. Left: the stone whole, and the spiral glowing faintly violet, as if it were turning. Right: the same stone after the story is over, split in two down the middle by a clean crack, the two halves a little apart, the spiral dark and still. Wet sand at its base, a little river weed.

`+MAG,[['ref_whirl_stone.png','now: the whirl stone in the riverbed (a small grey box), with the gold arrow of the story over it',380],...AP]);

const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_mapa_arte_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_mapart.txt','Kuyfi Mapu · the map art · prompts for Gemini (see docs/Kuyfi_Mapu_mapa_arte_Gemini.docx)\n\n'+txt.join('\n'));console.log('ok')});

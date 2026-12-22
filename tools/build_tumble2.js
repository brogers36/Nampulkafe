/* Gemini prompts for Liwen's and the kuku's fall through time (Dec 18): tumble_liwen and tumble_kuku, the same three looping rows
   as the heroes' tumble_ sheets. Output: docs/Kuyfi_Mapu_Liwen_kuku_tumble_Gemini.docx */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_tumble2/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMG=(f,w0)=>{const s=SZ(R+f);const w=Math.min(w0,620),h=Math.round(w*s[1]/s[0]);return new Paragraph({spacing:{after:140},keepLines:true,children:[new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:h}})]})};

const FIN=`Create 16-bit, SNES-era pixel art for a Chrono Trigger-style RPG, in the exact finish of the attached sheets: dark one-pixel outlines, warm cel shading lit from the top left with two or three tones per colour, saturated colours, big-head (chibi) proportions. No anti-aliasing, no gradients, no blur, no painterly rendering.`;
const LAY=`Layout: copy the first image (ref_tumble_format.png): a 4 columns × 3 rows grid of equal cells on a 1024 × 1024 image, one frame centred in each cell, read left to right and top to bottom. The character is drawn at the SAME scale in every frame (about 74 pixels from head to foot when stretched out; a curled-up frame is simply smaller) and is the same drawing in every frame: same face, hair, clothes and colours.

Background: flat, solid #FF00FF magenta everywhere, in every cell, and nothing else. No vortex, no light, no ground, no shadow, no motion lines, no speed lines, no sparkles, no music notes, no text, no numbers, no cell borders. Nothing may touch the edge of the image or cross into another cell.

The girl in the first image is someone else: take ONLY the layout, the size and the idea of the motion from her, never her face, hair or clothes.`;
const ANIM=`This is an ANIMATION, not twelve poses of a statue. Between one frame and the next the arms, the legs, the hands, the hair, the clothes and the face must all visibly change, as in a hand-drawn animation cycle. Never draw the same pose turned or rotated: the game turns the sprite itself. In every frame the hair and the loose clothes stream UPWARD (she is falling down), and the way they stream changes with the body's movement.`;
const PL=`${FIN}

Character: Liwen, a Mapuche girl of about twelve from a rural lof seventy years ago, exactly as in the second and third images (liwen_battle.png, liwen_walk.png): round soft face, warm brown skin, dark calm eyes, small nose; two long black braids tied at the ends with teal wool (in the fall the braids fly upward, they never come undone); a black dress to below the knee, a woven teal trarilonko (headband) with a white pattern, a woven teal belt with white diamonds, dark leggings, brown boots. No other colours, no jewellery.

Draw a sprite sheet of twelve frames of Liwen falling down a tunnel through time.
${ANIM}

Row 1, frames 1 to 4, PANIC (a loop: frame 4 leads back into frame 1): pulled into empty air, frightened, the body facing the viewer.
  Frame 1: both arms flung up and out, fingers spread, legs apart and bent, eyes wide, mouth open in a shout.
  Frame 2: the right arm sweeps down across the body while the left stays high; the right knee pulls up, the left leg kicks out; eyebrows high, the mouth a small round "o".
  Frame 3: both arms swing down and back, both knees tucked up, the head pulled down between the shoulders, eyes squeezed shut, teeth clenched.
  Frame 4: the left arm sweeps up across the body, the right arm reaches out sideways grabbing at nothing (as if for someone's hand), one leg kicks, the other bent; eyes open wide, looking up.

Row 2, frames 5 to 8, SPINNING (a loop): caught in the whirl, tilted and twisting, trying to keep control.
  Frame 5: leaning hard to the left, the left arm held to the chest, the right arm thrown out for balance, the legs swinging the other way; jaw set, eyes narrowed.
  Frame 6: twisting: shoulders three quarters toward the viewer, hips the other way, one arm over the head and one across the stomach, legs crossed at the shins; one eye shut.
  Frame 7: the mirror of frame 5: leaning right, the right arm in, the left out; the brow furrowed, determined.
  Frame 8: curled into a ball for a moment: arms hugging the knees, chin tucked, eyes shut, the braids and the dress streaming upward off the curled body.

Row 3, frames 9 to 12, STEADYING (a loop): no longer fighting it, gliding down calmly, arms spread like wings, on her way home to her own time.
  Frame 9: arms spread wide, palms down, legs together and slightly bent; eyes open and wondering, mouth closed in a small amazed line.
  Frame 10: the arms rise a little like a slow wing beat, the fingers trail, one knee bends; the face softens.
  Frame 11: the arms dip below the shoulders, the legs drift apart a little; a faint, brave smile.
  Frame 12: arms level, the head turned a little to the side, eyes half closed and calm, the braids still lifting upward.

${LAY}`;
const PK=`${FIN}

Character: the kuku, an elderly Mapuche grandmother, exactly as in the second and third images (kuku_battle.png, kuku_walk.png): white hair gathered back, a silver trarilonko of round silver pieces across her brow, a kind lined face with warm brown skin; a dark charcoal shawl (ükülla) with a thin red border over her shoulders, a long purple dress, a silver trapelakucha on her chest, a red and black woven belt with hanging ends, dark shoes. No cane in these frames. She is old, so her movements are smaller and slower than a child's, never acrobatic.

Draw a sprite sheet of twelve frames of the kuku falling down a tunnel through time.
${ANIM}

Row 1, frames 1 to 4, PULLED IN (a loop: frame 4 leads back into frame 1): startled, the body facing the viewer.
  Frame 1: both hands up at shoulder height, palms out, the shawl billowing up behind her, eyes wide, mouth open in surprise.
  Frame 2: one hand clutching the shawl closed at her chest, the other arm out to the side for balance, the knees bent together; brows raised.
  Frame 3: both arms drawn in, hands holding the shawl, the knees drawn up a little, eyes shut tight, lips pressed together.
  Frame 4: one arm reaching down and out (as if for a grandchild's wrist), the other holding the shawl; eyes open, looking down, worried.

Row 2, frames 5 to 8, TURNING (a loop): turning slowly in the whirl, holding herself together.
  Frame 5: leaning to the left, both hands holding the shawl, the dress swinging the other way; eyes narrowed against the wind.
  Frame 6: turned three quarters, one arm raised to shield her face, the other at her waist; one eye shut.
  Frame 7: the mirror of frame 5: leaning right, the dress swinging left; mouth set, steady.
  Frame 8: hunched, arms crossed over the chest holding the shawl, chin down, eyes shut, the white hair and the shawl's ends streaming upward.

Row 3, frames 9 to 12, SINGING (a loop): calm now, floating down upright and singing for the one she travels with.
  Frame 9: upright, one hand raised beside her face, palm open, the other hand at her chest; eyes closed, mouth open, singing.
  Frame 10: both hands open a little in front of her, the shawl lifting softly; mouth wide on a long note, eyes closed, a gentle face.
  Frame 11: one hand lowered and open, the other raised higher; head tilted back a little, singing out.
  Frame 12: hands together at her chest; mouth closing between two notes, a peaceful smile, the shawl and the belt's ends drifting upward.

${LAY}`;
const kids=[];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Liwen and the kuku falling through time',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Gemini prompts · 18 December 2026 · 2 sheets: tumble_liwen, tumble_kuku')]));
kids.push(P('The heroes already fall through the time tunnels with their own twelve-frame tumble sheets. Liwen (in the pull, when her hand slips away) and the kuku (in the passage where she sings, and in the spiral at the end where she lets go) now move the same way, but with a stand-in cut from their battle sheets: two poses with sway and flutter. These two sheets give them the real animation. The game is wired for them: drop them in as art/kuyfi/tumble_liwen.png and art/kuyfi/tumble_kuku.png and they replace the stand-in on the next build.'));
kids.push(H1('How to use this document'));
kids.push(NL('One Gemini chat per sheet. Paste the prompt and attach the three images shown right under it, in that order (they are also in Kuyfi_Mapu_tumble2_refs.zip).'));
kids.push(NL('Gemini should return a 1024 × 1024 PNG on flat #FF00FF magenta: a 4 × 3 grid of twelve frames, facing the viewer.'));
kids.push(NL('Check: the limbs and the face really change between neighbouring frames; no frame is another frame rotated; the same size and drawing in all twelve; nothing behind the character.'));
kids.push(NL('If Gemini returns twelve rotations of one pose, reply: "These are the same pose rotated. Redraw it as an animation: in each frame move the arms and legs to the new positions described, and change the facial expression as described. Do not rotate the character; keep it facing the viewer."'));
kids.push(NL('If it copies the girl from the first image, reply: "That is the girl from the first image. Draw [Liwen / the kuku] as in the second and third images."'));
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H2('1. tumble_liwen.png · Liwen'));
kids.push(CODE(PL));
kids.push(P([B('Attach, in this order: '),'1) ref_tumble_format.png   2) liwen_battle.png   3) liwen_walk.png'],{keepNext:true}));
kids.push(IMG('ref_tumble_format.png',380));kids.push(IMG('liwen_battle.png',560));kids.push(IMG('liwen_walk.png',380));
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H2('2. tumble_kuku.png · the kuku'));
kids.push(CODE(PK));
kids.push(P([B('Attach, in this order: '),'1) ref_tumble_format.png   2) kuku_battle.png   3) kuku_walk.png'],{keepNext:true}));
kids.push(IMG('ref_tumble_format.png',380));kids.push(IMG('kuku_battle.png',380));kids.push(IMG('kuku_walk.png',380));
fs.writeFileSync(OUT+'tumble2_prompts.txt','1. tumble_liwen.png · attach ref_tumble_format.png, liwen_battle.png, liwen_walk.png\n\n'+PL+'\n\n2. tumble_kuku.png · attach ref_tumble_format.png, kuku_battle.png, kuku_walk.png\n\n'+PK+'\n');
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_Liwen_kuku_tumble_Gemini.docx',b);console.log('ok')});

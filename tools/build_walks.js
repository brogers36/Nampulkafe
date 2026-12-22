/* Gemini prompts for overworld walk sheets (Dec 18): the Kuyfi wekufü with legs that still float on the map.
   Same layout as Kewün's walk cycles (src/walkdata.js): 4 rows (walk left, walk toward, walk away, run left) x 4 frames.
   Output: docs/Kuyfi_Mapu_caminatas_Gemini.docx, docs/walk_prompts.txt (refs in docs/refs_walk) */
const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,AlignmentType,LevelFormat,PageBreak,ShadingType}=D;
const G='1B5E20',F='Arial',R='/home/claude/Kuyfi-Mapu/docs/refs_walk/',OUT='/home/claude/Kuyfi-Mapu/docs/';
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:160},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:18,color:'1B3A1E'})])});
const SZ=f=>cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
const IMGS=(fl,h)=>new Paragraph({spacing:{after:140},keepLines:true,children:fl.flatMap(([f,hh],i)=>{const s=SZ(R+f);hh=hh||h;let w=Math.round(hh*s[0]/s[1]);if(w>620){w=620;hh=Math.round(620*s[1]/s[0])}
  return [...(i?[new TextRun({text:'   '})]:[]),new ImageRun({type:'png',data:fs.readFileSync(R+f),transformation:{width:w,height:hh}})]})});

/* name in the game; what it is (from its battle art); how it moves on its legs; where it roams */
const W={
 kuchifilu:['kuchifilu','a squat dark-brown boar-like creature with a domed, segmented armoured shell on its back, small tusks, short legs and a thin tail','trots on its four short legs, the shell rocking slightly; running, it charges low with its head down','Pukem menoko, Pire rüpü, Ketrawe, Füta leufü'],
 trangli:['trangliñ wekufü','a gaunt ice spirit: pale blue body of frost with icicle spikes on its head and shoulders, a hollow skull-like face, long thin arms and claws, breath of cold mist','walks hunched on its two thin legs, arms dangling; running, it lurches forward, claws reaching','Winkul, Pire lafken, Pire lelfün, Ifünche ñi lolo'],
 fillkun:['fillkun wekufü','a green-and-yellow lizard with a long tail (in its battle picture it lies on a flat stone; the stone is NOT part of the walking sprite)','scuttles on four splayed legs, the body and tail swaying side to side; running, it dashes flat to the ground','Lüpümngechi lelfün, the Veranada, Mañke ñi kura'],
 kachilla:['kachilla wekufü','a walking sheaf of golden wheat bound with twine, with a dark scorched top of burnt stalks and two straw legs','walks stiffly on its two straw legs, stalks swaying; running, it hops and bounces','Lüpümngechi lelfün and Lüpümfe ñi lolo'],
 piretrewa:['pire trewa','a pale grey-white wolf-like snow dog with a bushy tail','trots on four legs, tail low; running, it gallops','Pire mawida, Pire lelfün, Wechun, Ifünche ñi lolo'],
 kachu:['kachu wekufü','a small creature made of a clump of green grass, with two little arms and stubby legs and a grumpy face in the grass','waddles on its stubby legs, grass swishing; running, it scurries','Mawün mawida, Menoko, Rayen lelfün, Mangiñ ñi lolo'],
 aliwen:['aliwen wekufü','a dark, twisted walking tree with bare branches dusted with snow, two root-legs, long branch-arms and a glowing blue crack in its trunk','walks slowly and heavily on its two root-legs, branches swaying; running, it lumbers with long strides','Pire mawida, Pire lelfün, Kurü mawida'],
 tw_llalin:['kura llaliñ','a big grey-purple stone spider with eight jointed legs and glowing violet cracks on its round body','crawls on its eight legs in a rippling rhythm; running, it skitters fast','the tower floors (Epu kuwü, Falke, Rangiñ)'],
 ed_late:['inagkülelu','a tall, thin, dark navy shadow-person with long arms and small pale eyes','walks with long, slow, slightly late steps; running, it strides fast and leaning forward','Ellkachi Mapu (kalel, leufü)'],
 ed_stop:['fütra witrakünulelu','a golden-brown gingerbread-like figure with a crack and a surprised face, mid-step','walks in stiff, jerky steps as if stopping and starting; running, it rushes with arms out','Ellkachi Mapu (kalel, leufü)'],
 ed_circle:['miyawmiyawmekelu','a pink-brown fox-dog whose body is bent into a ring, a hole through its middle, four legs and a bushy tail','trots in a bouncy rolling way, the ring body rocking; running, it bounds','Ellkachi Mapu and its kuyfi rüpü'],
 ed_morning:['puliwen wekufü','a small round white dough-like creature with tiny legs carrying a pouring clay jug, a sleepy face','toddles on its tiny legs, the jug sloshing a little water; running, it waddles quickly, jug held tight','Ellkachi Mapu'],
 ed_rewind:['füw wekufü','a small figure made of wound red-orange thread, like a doll of yarn, with loose thread curling from its head','walks on its little yarn legs, loose threads trailing; running, it hurries with threads streaming behind','Ellkachi Mapu (kalel, leufü, kuyfi rüpü)'],
 ed_aeon:['kuyfi kura wekufü','an ancient mossy stone turtle-shell creature with cracked stone limbs, a spiral on its shell, holding a spear','plods slowly on its stone legs, the spear held upright; running, it lumbers forward, spear pointed ahead','Ellkachi Mapu (kalel, lafken)'],
 ed_counter:['rakikurafe','a hulking golem built of grey river stones with moss and a few pale stones, heavy fists, a small stack of pebbles at its feet (the pebbles are NOT part of the walking sprite)','walks heavily on its stone legs, fists swinging; running, it charges with great heavy steps','Ellkachi Mapu · kuyfi rüpü (a mini wekufü)'],
 ftrewa:['Fütra pire trewa','a huge shaggy white snow dog with a thick mane and frosty breath','pads heavily on four big paws; running, it bounds powerfully','Pire lafken (a mini wekufü)'],
 ngurufe:['Weñefe ngürü','a dark fox with a red-and-white woven scarf, a white-tipped tail and a small stolen bag','slinks on four legs, sly and low; running, it darts with the tail streaming','Ifünche ñi lolo (a mini wekufü)'],
 fiura:['Fiura','a hunched little forest hag with long tangled dark hair, green skin, a ragged moss-green dress and a comb in one hand, green mist around her','shuffles hunched on her two short legs, hair swaying; running, she scurries bent forward','Pire mawida (a mini wekufü)'],
 sg_gear:['nüfe wekufü','a small metal robot with a round clock face as its body, jointed arms with claw hands and two jointed metal legs','walks on its two jointed legs with clockwork steps; running, it clatters fast','Santiago · rüpü and the metro platform'],
 basilisko:['basilisko','a rooster with a red comb and white feathers whose body ends in a long coiled green snake tail, two chicken legs','struts on its two chicken legs, head bobbing, the snake tail dragging and curling behind; running, it rushes with wings half open','Trayen mapu, Ngoyman mawida, Kaleuche ñi lolo, Chumpall ñi tukukawe'],
};
const prompt=k=>{const [nm,what,how]=W[k];return `Draw an overworld walking sprite sheet of the creature in the first image (ref_${k}.png), in the exact layout of the second image (ref_walk_format.png).

WHO: ${what}. The first image may show two copies of it: they are the same creature. Copy it exactly: same shape, same colours, same face, same pixel-art finish (dark one-pixel outlines, two or three cel-shading tones lit from the top left, no anti-aliasing, no gradients, no blur). Do not add anything it does not have.

HOW IT MOVES: it ${how}. Its feet touch the ground in every frame: it walks, it never floats.

LAYOUT (copy the second image): 16 frames, 4 columns x 4 rows of equal cells.
Row 1: walking to the LEFT (side view, facing the left edge of the image), 4 frames of one walk cycle.
Row 2: walking TOWARD the viewer (front view), 4 frames.
Row 3: walking AWAY from the viewer (back view), 4 frames.
Row 4: RUNNING to the LEFT (side view), 4 frames, stretched and faster.
In each row, frame 1 and frame 3 are the in-between poses and frames 2 and 4 are the opposite steps, so the four loop.

SIZE: all sixteen frames at the same scale, each about two thirds of its cell's height, every frame standing on the same ground line in its row.

BACKGROUND: flat solid #FF00FF magenta everywhere. No ground, no shadow, no text, no numbers, no cell borders, nothing touching the image edge or crossing into another cell.

Do not copy the grey cat of the second image: take only its layout from it. The creature is the one in the first image.`};

const kids=[],txt=['Kuyfi Mapu · walk sheets for the wekufü · Gemini prompts (see docs/Kuyfi_Mapu_caminatas_Gemini.docx)\n'];
kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Los wekufü que caminan',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts para Gemini · 18 de diciembre de 2026 · '+Object.keys(W).length+' hojas')]));
kids.push(P('Kewün\'s eleven walkers now walk in Kuyfi Mapu too, but these wekufü have legs and still float on the map: they slide around as one still picture that bobs. Each prompt asks for a walk sheet in Kewün\'s layout (walk left, walk toward, walk away, run left; four frames each), drawn from the wekufü\'s own battle art.'));
kids.push(H1('How to use this document'));
kids.push(NL('A new Gemini chat for every prompt.'));
kids.push(NL('Attach the two images shown under the prompt, in that order: first the wekufü (ref_<name>.png), then ref_walk_format.png (the layout). Paste the prompt and send. The images are in docs/refs_walk and in Kuyfi_Mapu_caminatas_refs.zip.'));
kids.push(NL('If Gemini draws the grey cat, or the creature floating, reply once: "Draw the creature from the FIRST image, with its feet on the ground in every frame." If it happens again, a new chat.'));
kids.push(NL('Save each result as walk_<name>.png (walk_kuchifilu.png, walk_trangli.png...) and send them to me; I cut them into the game at the map size of each wekufü.'));
kids.push(H2('The layout (Kewün\'s kolokolo, for the rows only)'));kids.push(IMGS([['ref_walk_format.png',260]]));
let n=0;
for(const k in W){n++;kids.push(new Paragraph({children:[new PageBreak()]}));
  kids.push(H2(n+'. walk_'+k+' · '+W[k][0]));
  kids.push(P([B('Where it roams: '),W[k][3]+'.']));
  kids.push(P([B('Attach, in this order: '),'1) ref_'+k+'.png   2) ref_walk_format.png'],{keepNext:true}));
  kids.push(IMGS([['ref_'+k+'.png',170],['ref_walk_format.png',170]]));
  const pr=prompt(k);kids.push(CODE(pr));
  txt.push('='.repeat(70)+'\n'+n+'. walk_'+k+'\nAttach: 1) ref_'+k+'.png  2) ref_walk_format.png\n'+'='.repeat(70)+'\n'+pr+'\n')}
fs.writeFileSync(OUT+'walk_prompts.txt',txt.join('\n'));
const doc=new Document({numbering:{config:[{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:22,color:G}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT+'Kuyfi_Mapu_caminatas_Gemini.docx',b);console.log('ok',n)});

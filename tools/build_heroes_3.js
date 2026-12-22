const fs=require('fs'),cp=require('child_process');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,LevelFormat,ShadingType,PageBreak}=D;
const G='1B5E20',F='Arial',DI='/tmp/disp/',CR=JSON.parse(fs.readFileSync('/home/claude/Kuyfi-Mapu/docs/refs_hero_crops/crops.json'));
const P=(t,o={})=>new Paragraph({spacing:{after:120},...o,children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun({text:x,font:F,size:22,color:G}):x)});
const B=t=>new TextRun({text:t,font:F,size:22,color:G,bold:true}),I=t=>new TextRun({text:t,font:F,size:20,color:G,italics:true});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,spacing:{before:240,after:120},keepNext:true,children:[new TextRun({text:t,font:F,size:32,bold:true,color:G})]});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:200,after:100},keepNext:true,children:[new TextRun({text:t,font:F,size:26,bold:true,color:G})]});
const H3=t=>new Paragraph({heading:HeadingLevel.HEADING_3,spacing:{before:160,after:80},keepNext:true,children:[new TextRun({text:t,font:F,size:23,bold:true,color:G})]});
const UL=t=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const NL=t=>new Paragraph({numbering:{reference:'n',level:0},spacing:{after:60},children:[new TextRun({text:t,font:F,size:22,color:G})]});
const CODE=t=>new Paragraph({shading:{type:ShadingType.CLEAR,fill:'F1F8E9'},spacing:{after:120},children:t.split('\n').flatMap((l,i)=>[...(i?[new TextRun({break:1})]:[]),new TextRun({text:l,font:'Consolas',size:17,color:'1B3D1E'})])});
const IMGS=(fl,h=150)=>new Paragraph({spacing:{after:140},keepLines:true,children:fl.flatMap((f,i)=>{const sz=cp.execSync(`python3 -c "from PIL import Image;im=Image.open('${DI+f}.jpg');print(im.width,im.height)"`).toString().trim().split(' ').map(Number);
  let w=Math.round(h*sz[0]/sz[1]);let hh=h;if(w>560){w=560;hh=Math.round(560*sz[1]/sz[0])}return [...(i?[new TextRun({text:'   '})]:[]),new ImageRun({type:'jpg',data:fs.readFileSync(DI+f+'.jpg'),transformation:{width:w,height:hh}})]})});
const kids=[],txt=['Kuyfi Mapu · Gemini prompts, batch 3 (rewritten) · 17 Dec 2026\n'];
const prompt=(name,pr,att,imgs,h)=>{kids.push(H3(name));kids.push(P([B('Attach: '),att.join(', ')],{keepNext:true}));kids.push(IMGS(imgs,h));kids.push(CODE(pr));txt.push('='.repeat(70)+'\n'+name+'\nAttach: '+att.join(', ')+'\n'+'='.repeat(70)+'\n'+pr+'\n')};
const HERO={millaray:['Millaray','a girl','long black hair; a pink-and-red woven headband (trarilonko); a plum-red küpam dress with a matching plum-red shawl; a woven belt; a silver chest ornament (trapelakucha); brown boots'],
  ayelen:['Ayelen','a girl','long black hair; a red woven headband; a BLACK dress and BLACK leggings (pure black: never navy, never brown, never grey); a white bead necklace; a small woven shoulder bag; dark boots'],
  kallfurungi:['Kallfürüngi','a boy','short black hair; a grey-and-white patterned trarilonko; a charcoal-black short poncho shirt with one white zig-zag stripe across the chest; dark trousers; brown boots'],
  lienkura:['Lienkura','a girl','long black hair; a silver trarilonko; a pale sky-blue küpam with a pale-blue shawl; a green woven trariwe belt; a silver ornament on her chest; brown boots']};

const SPEAR=new Set(['deep','first_end','kuku_reveal','scatter']);
const PIC={ /* what is in the crop, the old figure, what the new hero does, and who must stay untouched */
 barrier:['under the opening in the storm clouds','the boy in the blue shirt and red headband, seen from BEHIND, standing, holding a spear upright','standing in the same spot, seen from behind, looking up at the opening in the clouds; the hand that held the spear now hangs relaxed at the side','the girl with the teal headband (Liwen) crouching by the drum on the right'],
 deep:['walking toward the standing stones','the boy in the blue shirt and red headband, seen from BEHIND, with a shoulder bag and a spear','standing in the same spot, seen from behind, looking toward the stones; no spear (the hand hangs relaxed); keep a shoulder bag only if the character sheet has one','the girl with the teal headband (Liwen) on the right'],
 epilogue_city_walk:['walking along the river promenade of the city','the boy in the blue shirt with a backpack, seen from BEHIND, walking','walking in the same spot, same stride, seen from behind, carrying the same backpack','the kuku (the old woman with white hair and a cane) walking on the right'],
 epilogue_mate_overlook:['sitting on the bench above the city','the boy in the blue shirt, seated on the bench, seen from BEHIND and a little from the side','seated on the bench in the same spot and the same posture, seen from behind','the kuku seated on the right (and anyone else on the bench)'],
 epilogue_ngillatun:['in the middle of the gathering','the boy in the blue shirt and red headband, FACING US, smiling, holding a leafy branch','standing in the same spot, facing us, smiling, holding the same leafy branch in the same hand','everyone else in the gathering'],
 epilogue_starlight:['by the fire at night','the boy in the blue shirt, seen from BEHIND, pointing up at the sky with one arm','standing in the same spot, seen from behind, pointing up with the same arm at the same angle','the kuku standing on the left'],
 finale_dawn:['on the crown of the tower, watching the dawn','the boy in the blue shirt and red headband, seen from BEHIND, one arm around the kuku','standing in the same spot, seen from behind, the same arm around the kuku in the same way','the kuku on the right'],
 finale_song_01:['on the crown of the tower while the kuku sings','the boy in the blue shirt and red headband, seen from BEHIND, one hand on the kuku\'s back','standing in the same spot, seen from behind, the same hand on the kuku\'s back','the kuku on the right, her arm raised, and the light coming from her'],
 finale_song_02:['on the crown of the tower while the kuku sings','the boy in the blue shirt and red headband, seen from BEHIND, one hand on the kuku\'s back','standing in the same spot, seen from behind, the same hand on the kuku\'s back','the kuku on the right, her arms raised, and the light coming from her'],
 first_end:['among the standing stones, watching the fog open','the boy in the blue shirt and red headband, seen from BEHIND, holding a spear','standing in the same spot, seen from behind; no spear (the hand hangs relaxed)','the girl with the teal headband and the drum (Liwen) on the right'],
 kuku_reveal:['stepping into the whirl of light in the ruka','the young person seen from the SIDE, mid-stride into the light, one hand holding the kuku\'s hand, a spear in the other hand, a shoulder bag','in the same spot and the same stride, seen from the side; the same hand still holding the kuku\'s hand at exactly the same place; no spear (that hand open, swinging with the stride); a shoulder bag only if the character sheet has one','the kuku seated on the left and her hand'],
 scatter:['on the golden ring, in front of the giant','the small boy seen from BEHIND, standing, holding a spear','standing in the same spot at the same small size, seen from behind; no spear','the kuku standing on the right'],
 spiral:['falling down the spiral of time','the small figure falling head-first into the spiral, seen from behind and a little from the side, arms spread; behind it, a faint see-through afterimage of the same figure','falling in the same spot, same size, same pose, arms spread; also redraw the faint see-through afterimage behind it so it is the new hero\'s silhouette (long hair if the hero has long hair), just as faint as before','the golden thread and the spiral']};

kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Lo que falta, 3.ª versión de los prompts',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('17 de diciembre de 2026 · reemplaza a Kuyfi_Mapu_heroes_strict_2_Gemini.docx · los mismos 50 dibujos')]));
kids.push(H1('Why batch 2 kept giving the same picture back'));
kids.push(UL('The rules ended with "if any rule cannot be followed, change less, never more", and asked for every pixel to stay the same. For a picture model, the safest way to obey that is to change nothing and hand the picture back. These prompts drop that line and say plainly that an answer still showing the old figure is wrong.'));
kids.push(UL('The rules came in a long list of ten or more. Gemini follows the first few lines and loses the rest. Each prompt now puts the task first, in one sentence, and keeps the rules short.'));
kids.push(UL('Kallfürüngi\'s call pose was copied from a picture of a GIRL with long hair, and Gemini copied her hair too, every time. Now Gemini gets only Kallfürüngi\'s own ready pose and is asked to raise his arms: his hair and clothes come from himself.'));
kids.push(UL('Background changes no longer matter at all: only the hero\'s box is taken back into the game (and I can paint out a leftover spear or turn navy to black myself). So the prompts no longer fight over every pixel.'));
kids.push(H1('How to use this document'));
kids.push(NL('A new Gemini chat for every prompt. Attach the files shown under the prompt (from Kuyfi_heroes_strict_3_refs.zip), paste the prompt, send.'));
kids.push(NL('If the answer still shows the old boy in blue, or the same picture back, reply once: "That is the same picture. Redraw it with the figure replaced by [hero] from the second image." If it fails again, a new chat.'));
kids.push(NL('Save each result with the name in its heading and send me only those new pictures.'));

kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H1('Part A · Kallfürüngi\'s call pose (2 prompts)'));
for(const [k,wind] of [['battle_kallfurungi',0],['battle_kallfurungi_wind',1]]){
  const pr=`Edit this pixel-art sprite of Kallfürüngi: raise BOTH of his arms high above his head, hands open, palms up, face lifted, mouth open as if he is calling out to the sky.

Keep everything else of him exactly as it is in the image: his SHORT hair (it stays above his collar), his grey-and-white headband, his charcoal poncho shirt with the white zig-zag, his dark trousers, his boots, his face, his colours, the pixel-art style and the size. He keeps facing left.${wind?' Keep the strong wind blowing to the right, as in the image.':''}
Only one figure. Keep the flat magenta (#FF00FF) background. No text.`;
  prompt('Call pose · '+k+' → save as art/kuyfi/call/'+k+'.png',pr,['ref_'+k+'_ready.png'],['ref_'+k+'_ready'],140)}

kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H1('Part B · The heroes in the finale pictures (48 prompts)'));
let n=2;
for(const k of Object.keys(PIC).filter(k=>k!=='barrier')){const [where,old,act,keep]=PIC[k];
  kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2('ilu_'+k+' · '+where));
  for(const h of ['millaray','ayelen','kallfurungi','lienkura']){const [nm,who,cl]=HERO[h];n++;
    const pr=`Edit the first image. Take out ${old}, and draw ${nm} (the character in the second image) in that figure's place. The answer is WRONG if the old figure is still there.

Who: ${nm} is ${who}: ${cl}.
Pose: ${act}.
Place and size: exactly where the old figure was, the same size.${SPEAR.has(k)?'\nSpear: remove the old spear and the hand that held it completely. '+nm+' holds no spear.':''}
Keep: ${keep}, unchanged. The same pixel-art painting style and the same light. The same image size and framing. No text.`;
    prompt(n+'. ilu_'+k+'_'+h+' · '+nm+' → save as art/kuyfi/hero_crops/'+k+'_'+h+'.png',pr,['crop_'+k+'.png','ref_hero_'+h+'.png'],['crop_'+k,'ref_hero_'+h],150)}}
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]},{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1000,bottom:1000,left:1000,right:1000}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_heroes_3_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_heroes_3.txt',txt.join('\n'));console.log('ok',n)});

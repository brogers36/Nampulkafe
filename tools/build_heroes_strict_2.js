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
const kids=[],txt=['Kuyfi Mapu · strict Gemini prompts, batch 2: Kallfürüngi call pose (2) and the heroes in the finale pictures (48) · 17 Dec 2026\n'];
const prompt=(name,pr,att,imgs,h)=>{kids.push(H3(name));kids.push(CODE(pr));txt.push('='.repeat(70)+'\n'+name+'\nAttach: '+att.join(', ')+'\n'+'='.repeat(70)+'\n'+pr+'\n');
  kids.push(P([B('Attach: '),att.join(', ')],{keepNext:true}));kids.push(IMGS(imgs,h))};
const HERO={millaray:['Millaray','a girl','long black hair; a pink-and-red woven headband (trarilonko); a plum-red küpam dress with a matching plum-red shawl; a woven belt; a silver chest ornament (trapelakucha); brown boots'],
  ayelen:['Ayelen','a girl','long black hair; a red woven headband; a BLACK dress and BLACK leggings (pure black: never navy, never brown, never grey); a white bead necklace; a small woven shoulder bag; dark boots'],
  kallfurungi:['Kallfürüngi','a boy','short black hair; a grey-and-white patterned trarilonko; a charcoal-black short poncho shirt with one white zig-zag stripe across the chest; dark trousers; brown boots'],
  lienkura:['Lienkura','a girl','long black hair; a silver trarilonko; a pale sky-blue küpam with a pale-blue shawl; a green woven trariwe belt; a silver ornament on her chest; brown boots']};

kids.push(new Paragraph({children:[new TextRun({text:'Kuyfi Mapu · Lo que falta (2.ª tanda): correcciones y 50 prompts',font:F,size:40,bold:true,color:G})],spacing:{after:80}}));
kids.push(P([I('Prompts estrictos para Gemini · 17 de diciembre de 2026 · sigue a Kuyfi_Mapu_heroes_strict_Gemini.docx: ya están la pose de Millaray y las cuatro de ilu_barrier')]));
kids.push(H1('Why these prompts are different'));
kids.push(P('Gemini drifts when it is asked to redraw a whole picture or a whole sheet: it changes faces, colours, framing and the other people a little each time. So these prompts never ask it to redraw anything big:'));
kids.push(UL('The call pose: Gemini draws ONE figure, alone, on magenta. I put it into the third cell of the sheet myself (tools/kuyfi_callsplice.py), at the right size and on the same ground line. The other three poses are never touched.'));
kids.push(UL('The finale pictures: Gemini only gets a CROP around the hero (crop_<picture>.png), never the whole picture. When it comes back, I take only the hero\'s own box out of it (the yellow box in each preview) and paste it into the original picture (tools/kuyfi_herocrops.py), lined up automatically. Everything outside the yellow box stays the original, pixel for pixel, whatever Gemini did to it.'));
kids.push(P('So the only thing you need to judge in each answer is the hero: right person, right clothes, same place, same size, same pose. Background drift does not matter as long as the hero stays inside the yellow box.'));
kids.push(H1('What went wrong in batch 1, and what these prompts add'));
kids.push(UL('Kallfürüngi\'s call poses came back with shoulder-length hair, and the wind one with a poncho that read as a dress. These prompts describe his hair and clothes rule by rule and add a close-up of his head (ref_kallfurungi_head.png).'));
kids.push(UL('In all four barrier pictures Gemini kept Llanka\'s spear and the hand on it. Every prompt below whose old figure held a spear now says, as its own rule, that the spear and that hand must go, and what to paint in their place.'));
kids.push(UL('Ayelen came back in navy. Her rule now gives the colour as pure black with a hex range and says navy and dark blue are wrong.'));
kids.push(UL('Batch 1 queue status: done are Millaray\'s two call poses and ilu_barrier (4 heroes). Everything else is here: 2 call poses + 48 hero pictures = 50 prompts.'));
kids.push(H1('How to use this document'));
kids.push(NL('A NEW Gemini chat for every prompt. Never do two prompts in the same chat, and NEVER type "continue", "next" or "do the same for...": each of those carries the last picture\'s mistakes into the next one. Every picture starts from a fresh chat with its full prompt pasted in.'));
kids.push(NL('Attach exactly the files listed under the prompt, in that order, and paste the prompt as it is. All files are in Kuyfi_heroes_strict_2_refs.zip (and in docs/refs_hero_crops, docs/refs_end_heroes and docs/refs_fists).'));
kids.push(NL('Check the answer against the checklist under each part. If it fails, you may send ONE correction (the replies are given below). If the second try fails too, close the chat and start a new one with the same prompt. Do not keep correcting: it gets worse.'));
kids.push(NL('Save each result with the name in its heading and send them to me (or put them in art/kuyfi/call/ and art/kuyfi/hero_crops/).'));
kids.push(H2('Correction replies (use one, once)'));
for(const t of ['You changed things other than the hero. Start again from the attached picture and change ONLY the hero figure. Every other pixel must stay as in the attached picture.',
  'The hero is the wrong size or in the wrong place. The new hero must stand exactly where the old figure stood, with the feet on the same spot and the top of the head at the same height. Redo only that.',
  'The clothes are wrong. Use exactly the clothes and colours of the attached character sheet: [say what is wrong, e.g. Ayelen\'s dress is BLACK]. Change nothing else.',
  'The picture changed size or framing. Return the image at exactly the size and framing of the attached picture: no crop, no zoom, no border, no extension.',
  'Remove all text, letters, numbers and signatures. Change nothing else.','Remove the spear and the hand that holds it completely. Where they were, paint what is behind them (sky, mountains, ground), matching the picture. Change nothing else.','Ayelen\'s dress and leggings must be pure black (#111111 to #222222), not navy and not dark blue. Recolour only those. Change nothing else.'])kids.push(CODE(t));

/* ---------- Part A: the call pose ---------- */
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H1('Part A · Kallfürüngi\'s call pose, again (2 prompts)'));
kids.push(P('Millaray\'s are in. Kallfürüngi\'s first try gave him long hair and a dress-like poncho, so these two prompts spell out his hair and clothes and add a close-up of his head.'));
kids.push(P([B('Checklist: '),'one figure only · both arms raised high, open hands, face lifted, mouth open · facing LEFT · the same person and clothes as in the attached sheet · whole body, nothing cut off · flat magenta background, nothing else · (wind versions) hair and cloth blowing to the RIGHT.']));
const CALL=[['battle_kallfurungi','kallfurungi',0],['battle_kallfurungi_wind','kallfurungi',1]];
for(const [k,h,wind] of CALL){const [nm,who,cl]=HERO[h];
  const pr=`STRICT TASK. Follow every rule exactly. Do not add, improve or reinterpret anything.

INPUTS
Image 1 (ref_${k}.png): a 16-bit pixel-art battle sprite sheet of ${nm}, four poses${wind?', drawn in strong wind':''}.
Image 2 (ref_kallfurungi_head.png): a close-up of ${nm}'s head and hair from Image 1.
Image 3 (ref_call_pose_ayelen.png): another character's sheet. Its THIRD pose is the "call" pose. Use it ONLY for the pose, never for the person or the clothes.

TASK
Draw ONE single figure: ${nm} from Image 1, in the call pose of the third figure of Image 3. Image 3 is a GIRL with long hair and a dress: copy ONLY her pose, nothing of her body, hair or clothes.

RULES
1. Exactly one figure in the image. No other poses, no copies, no sheet, no labels.
2. The person is ${nm} exactly as in Image 1: the same face, skin, hair, headband, clothes, colours, proportions and outlines. ${nm} is ${who}: ${cl}.\n2a. HAIR: short, exactly as in Image 2. It ends at the back of the neck, ABOVE the collar. It does NOT reach the shoulders. No locks of hair in front of or over the shoulders. The only things that hang down are the two short tails of the headband. In the wind it is ruffled but stays this short.\n2b. CLOTHES: a short poncho shirt that ends at the hips, and dark TROUSERS: two separate trouser legs down to the boots. NO dress, NO skirt, NO long poncho, nothing that hangs below the hips.\n2c. He is a BOY, with a boy's face and build as in Image 1.
3. The pose: standing, feet apart, BOTH arms raised high above the head, hands open with palms up and fingers spread, face lifted, mouth open, calling out. Body facing LEFT (the same direction as every pose in Image 1).
4. The style is the style of Image 1: the same 16-bit pixel art, the same pixel size, the same dark outlines, the same flat shading. Not smoother, not more detailed, not painted, not 3D.
5. ${wind?'The wind blows from the LEFT to the RIGHT, as strongly as in Image 1: the hair and the cloth stream to the RIGHT.':'No wind: hair and cloth hang as in Image 1.'}
6. No weapon, nothing in the hands. No effects, no glow, no sparks, no shadow on the ground.
7. The whole figure is visible from the top of the raised hands to the soles of the boots, centred, with empty space all round. Nothing touches the edges.
8. Background: flat, solid #FF00FF magenta, one single colour, everywhere except the figure. No gradient, no floor, no frame.
9. Square image (1:1). No text, letters, numbers or signature anywhere.
If any rule cannot be followed, change less, never more.`;
  prompt(k+' → save as art/kuyfi/call/'+k+'.png',pr,['ref_'+k+'.png','ref_kallfurungi_head.png','ref_call_pose_ayelen.png'],['ref_'+k,'ref_kallfurungi_head','ref_call_pose_ayelen'],100)}

/* ---------- Part B: the heroes in the finale pictures ---------- */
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
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(H1('Part B · The heroes in the finale pictures (48 prompts)'));
kids.push(P('Twelve pictures, four heroes each (ilu_barrier is done). Under each picture: the crop Gemini gets, and the preview with the yellow box: only what is inside that box is taken back.'));
kids.push(P([B('Checklist: '),'the right hero, with the clothes and colours of the character sheet (Ayelen: BLACK) · in the same place and the same size as the old figure, fully inside the yellow box · the same pose and direction · no spear · the same pixel-art finish as the rest of the crop (not sharper, not smoother) · the same image size and framing as the crop · no text.']));
let n=0;const BATCH2=1;
for(const k of Object.keys(PIC).filter(k=>k!=='barrier')){const [where,old,act,keep]=PIC[k],sz=CR[k].size,rat=CR[k].ratio;
  kids.push(new Paragraph({children:[new PageBreak()]}));kids.push(H2('ilu_'+k+' · '+where));
  kids.push(P([B('The crop and what is taken back (yellow box): ')],{keepNext:true}));kids.push(IMGS(['crop_'+k,'preview_'+k],210));
  for(const h of ['millaray','ayelen','kallfurungi','lienkura']){const [nm,who,cl]=HERO[h];n++;
    const pr=`STRICT EDIT. Follow every rule exactly. Do not add, improve or reinterpret anything.

INPUTS
Image 1 (crop_${k}.png): part of a finished game illustration, ${sz[0]} x ${sz[1]} pixels (${rat}). It shows ${old}.
Image 2 (ref_hero_${h}.png): the character sheet of ${nm}: front, battle and climbing poses. The climbing poses show the back.

TASK
Replace that one figure with ${nm}. Nothing else in the image changes.

RULES
1. Return the SAME image: the same size (${sz[0]} x ${sz[1]}), the same ${rat} shape, the same framing. Do not crop, zoom, pan, rotate, extend or add a border.
2. Change ONLY the pixels of that one figure. Every other pixel stays exactly as it is: background, sky, ground, light, colours, and ${keep}. Do not touch anyone else, even where they touch the figure.
3. ${nm} is ${act}.
4. Same place and size: the feet stand exactly where the old figure's feet were, and the top of the head is at the same height. Not bigger, not smaller, not moved.
5. ${nm} is ${who}: ${cl}. Use exactly the face, hair, clothes and colours of Image 2. Same age and build as the old figure.
6. ${SPEAR.has(k)?'NO SPEAR. The old figure held a spear: remove the spear completely, from its tip to its butt, AND the old hand that held it. Where the spear was, paint what is behind it (sky, mountains, ground, light), matching the rest of the picture. No spear may stand, lean or lie anywhere in the image. '+nm+' carries no weapon of any kind.':nm+' carries no spear and no weapon of any kind.'}${h==='ayelen'?'\n6a. AYELEN\'S COLOURS: her dress and her leggings are PURE BLACK (#111111 to #222222), with only dark-grey highlights. NOT navy, NOT dark blue, NOT blue-black, NOT brown, NOT grey.':''}
7. Same style as the rest of Image 1: the same painterly pixel art, the same pixel size, the same light and shadow direction. Not sharper, not smoother, not more detailed, not cartoon, not 3D.
8. No text, letters, numbers, logos or signature anywhere.
If any rule cannot be followed, change less, never more.`;
    prompt(`${n}. ilu_${k}_${h} · ${nm} → save as art/kuyfi/hero_crops/${k}_${h}.png`,pr,['crop_'+k+'.png','ref_hero_'+h+'.png'],['crop_'+k,'ref_hero_'+h],150)}}
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:540,hanging:260}}}}]},{reference:'n',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
  styles:{default:{document:{run:{font:F,size:22,color:G}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1000,bottom:1000,left:1000,right:1000}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/Kuyfi_Mapu_heroes_strict_2_Gemini.docx',b);fs.writeFileSync('/home/claude/Kuyfi-Mapu/docs/gemini_prompts_heroes_strict_2.txt',txt.join('\n'));console.log('ok',n+2)});

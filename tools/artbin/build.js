const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,PageBreak}=require('docx');
const G=JSON.parse(fs.readFileSync('groups.json','utf8'));
const GR='1B5E20',F='Arial';
const r=(t,o={})=>new TextRun({text:String(t),font:F,color:GR,size:o.size||20,bold:o.b,italics:o.i});
const P=(runs,after=120)=>new Paragraph({spacing:{after},children:(Array.isArray(runs)?runs:[runs]).map(x=>typeof x==='string'?r(x):x)});
const H=(lvl,t)=>new Paragraph({heading:lvl,keepNext:true,children:[r(t,{b:1,size:lvl===HeadingLevel.HEADING_1?32:24})]});
const dim=f=>{const b=fs.readFileSync(f);if(f.endsWith('.png'))return [b.readUInt32BE(16),b.readUInt32BE(20)];
  let i=2;while(i<b.length){if(b[i]!==0xFF){i++;continue}const m=b[i+1];if(m>=0xC0&&m<=0xC3)return [b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+b.readUInt16BE(i+2)}};
const IMG=f=>{const [w,h]=dim(f);const W=624,s=Math.min(W/w,1);let ww=Math.round(w*s),hh=Math.round(h*s);
  if(hh>860){const k=860/hh;ww=Math.round(ww*k);hh=800}
  return new Paragraph({spacing:{after:200},children:[new ImageRun({type:f.endsWith('.png')?'png':'jpg',data:fs.readFileSync(f),transformation:{width:ww,height:hh}})]})};
const n=p=>G.filter(g=>g.part===p).reduce((a,g)=>a+g.count,0);
const C=[];
C.push(new Paragraph({spacing:{after:80},children:[r('Kuyfi Mapu · All the art',{b:1,size:44})]}));
C.push(P([r('Every picture in Kuyfi Mapu as of December 12, 2026, gathered from the game’s code and its art folders: sprites, animation frames, battle backgrounds, effects, illustrations, the art still waiting for its place in the game, and a view of every map. Each sheet shows a group of related images on a dark background (transparent areas show as dark violet), with the image’s name under it. Small pixel sprites are enlarged with hard edges so the pixels stay visible.',{i:1})]));
C.push(P([r('What is counted. ',{b:1}),`Part I, in the game: ${n(1)} images stored in the game’s code that are new in Kuyfi Mapu or different from Kewün Newen. Kuyfi Mapu shares its engine with Kewün Newen, so art that is byte-for-byte the same in both (the heroes, the people of the lof, the shared wekufü and effects, about 1,040 images) is in Kewün’s art compendium and not repeated here. Part II, source art: ${n(2)} pictures in art/kuyfi/ and art/unplaced/, the Gemini sheets the game’s sprites are cut from, each marked ✓ if it is in the game or ○ if it is waiting. Part III, maps: ${n(3)} maps that are Kuyfi Mapu’s own.`]));
C.push(P([r('What is not here. ',{b:1}),'Art the code draws while the game runs (the map tiles, the classic-style sprites, many small effects) is not stored as pictures; the map views show it as it appears in play. They are single screens taken at the centre of each map with the heads-up display, not whole maps.']));
const PARTS={1:'Part I · In the game',2:'Part II · Source art from Gemini',3:'Part III · Maps'};
let part=0;
for(const g of G){
  if(g.part!==part){part=g.part;C.push(new Paragraph({children:[new PageBreak()]}));C.push(H(HeadingLevel.HEADING_1,PARTS[part]))}
  C.push(H(HeadingLevel.HEADING_2,`${g.title} (${g.count} image${g.count>1?'s':''})`));
  C.push(new Paragraph({keepNext:true,spacing:{after:60},children:[r('source: '+g.source,{i:1,size:18})]}));
  if(g.note)C.push(new Paragraph({keepNext:true,spacing:{after:80},children:[r(g.note)]}));
  for(const f of g.sheet)C.push(IMG(f));
}
const doc=new Document({styles:{default:{document:{run:{font:F,size:20,color:GR}}},
  heading1:{run:{font:F,size:32,bold:true,color:GR},paragraph:{spacing:{before:240,after:140},keepNext:true}},
  heading2:{run:{font:F,size:24,bold:true,color:GR},paragraph:{spacing:{before:220,after:60},keepNext:true}}},
  sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080}}},children:C}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('Kuyfi_Mapu_arte.docx',b);console.log('ok',(b.length/1e6).toFixed(1)+'MB')});

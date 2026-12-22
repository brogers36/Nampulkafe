const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const kw=await b.newPage();await kw.goto('file:///home/claude/kewun-ni-newen/master/index.html');await kw.waitForTimeout(1500);
const kwm=await kw.evaluate(()=>Object.keys(MAPS));await kw.close();
const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/Kuyfi-Mapu/master/index.html');await p.waitForTimeout(2000);
const info=await p.evaluate(kwm=>{const out=[];for(const [id,m] of Object.entries(MAPS)){if(kwm.includes(id)&&!/^k|^kv|^kz|^kd|^kt/.test(id))continue;out.push({id,name:(m.name&&(m.name.es||m.name))||m.g&&m.g.es||'',w:m.w||(m.rows&&m.rows[0].length),h:m.h||(m.rows&&m.rows.length)})}return out},kwm);
console.log(info.length,'maps');fs.mkdirSync('maps',{recursive:true});
await p.evaluate(()=>{localStorage.clear();S=newState('llanka');for(const f of ['liwen','kimke','ky_arrive','ky_open'])S.flags[f]=1;$('title').style.display='none';mode='map';say=function(){};});
const done=[];
for(const m of info){try{
  await p.evaluate(id=>{active=null;const M=MAPS[id];const rows=M.rows||[];const w=rows[0]?rows[0].length:20,h=rows.length||15;let x=w>>1,y=h>>1;
    // nearest walkable tile to the centre
    let best=null;for(let r=0;r<8&&!best;r++)for(let dy=-r;dy<=r&&!best;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;try{if(typeof walkable==='function'?walkable(X,Y,id):true){best=[X,Y];break}}catch(e){best=[x,y];break}}
    loadMap(id,best?best[0]:x,best?best[1]:y,true);grace=999;S.flags.ky_open=1},m.id);
  await p.waitForTimeout(1700);await p.evaluate(()=>{active=null;const d=document.getElementById('dlg');if(d)d.style.display='none'});await p.waitForTimeout(150);
  const c=await p.$('canvas');await c.screenshot({path:'maps/'+m.id+'.png'});done.push(m)}catch(e){console.log('fail',m.id,e.message.slice(0,80))}}
fs.writeFileSync('maps.json',JSON.stringify(done));console.log('done',done.length,'errs',errs.slice(0,5));await b.close()})();

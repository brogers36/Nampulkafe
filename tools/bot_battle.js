// Round-3b battle bot. policy: expert (fixed targeting) | smart (expert + Kimün, -kil- seals and blocks)
const {chromium}=require('playwright');
const [,,policy,cap,...names]=process.argv;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const name of names){const p=await b.newPage({viewport:{width:900,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/Kuyfi-Mapu/master/index.html');await p.waitForTimeout(4000);
let seed=name.length*7+1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
if(process.env.LOSS)await p.evaluate(n=>{const m=mkEnemy;mkEnemy=function(t){S.kyLoss=S.kyLoss||{};if(KY_TUNE[t])S.kyLoss[t]=n;return m.apply(this,arguments)}},+process.env.LOSS);
await p.evaluate(m=>mStart(MCHK.find(c=>c.m===m)),name);await p.waitForTimeout(1500);
const btns=()=>p.evaluate(()=>[...document.querySelectorAll('button.opt')].filter(b=>b.offsetParent).map(b=>(b.disabled?'[x]':'')+b.innerText.replace(/\s+/g,' ').trim()));
const click=async t=>{await p.waitForTimeout(420);const h=await p.evaluateHandle(t=>[...document.querySelectorAll('button.opt')].filter(b=>b.offsetParent&&!b.disabled).find(b=>b.innerText.replace(/\s+/g,' ').trim().startsWith(t))||null,t);const e=h.asElement();if(e){await e.click();return 1}return 0};
const st=()=>p.evaluate(()=>{const bo=B&&(B.en.find(e=>!e.dead&&e.hp>0&&(ET[e.t].boss||KY_WP[e.t]))||B.en.find(e=>!e.dead&&e.hp>0));let key=null,ley=null;
 if(bo){try{const h=kyHabit(bo.t);key=h.pre+h.r+'key';const s=kyNowState(bo);ley=/le$/.test(s)?s+'y':s+'ley'}catch(e){}}
 return{B:!!B,hp:S.hp,max:maxHP(),turn:B&&B.turn,al:B?aliveE().length:0,boss:bo&&KY_WP[bo.t]?bo.t:null,bl:bo&&bo.label,read:bo&&bo.read||0,hid:bo&&!!bo.hidden,seal:bo&&bo.seals&&bo.seals.length?bo.seals[0]:null,tele:!!(B&&B.tele),armor:!!(bo&&bo.armor),armB:!!(bo&&ET[bo.t].armor),kilOn:!!(B&&B.kilOn),kim:!!(S.flags&&S.flags.kimke),le:!!(S.flags&&S.flags.ky_le),kil:S.runes.includes('kil'),key,ley,en:B?B.en.filter(e=>!e.dead&&e.hp>0).map(e=>e.t+':'+e.hp+'/'+e.max+(e.hidden?'(h)':'')).join(' '):''}});
// after a root is chosen: speak to the boss alone, with -nge
const finish=async(bl)=>{for(let k=0;k<6;k++){const o=await btns();if(!o.length){await p.waitForTimeout(200);continue}
  if(o.find(x=>x.startsWith('Kom ·'))){if(!await click(bl))await click(o.find(x=>!x.startsWith('Kom')&&!x.startsWith('[x]')));continue}
  if(o.find(x=>x==='-nge'||x.startsWith('-nge'))){if(policy==='learner'&&rnd()<.2){use.err=(use.err||0)+1;await click('-mu')}else await click('-nge');return}return}};
const setKil=async(want,s)=>{const o=await btns();const t=o.find(x=>x.startsWith('-kil-'));if(!t)return want?0:1;if(want!==/✓/.test(t)){await click('-kil-')}return 1};
const verbs=['amutu','trafo','trana','lef','wüñotreka','kutrantu'];let vi=0,wpLast=-9,minHP=999,acts=0,stuck=0,lastSig='',use={kimKey:0,kimLe:0,seal:0,kilBlock:0,wp:0,heal:0,kewa:0,verb:0};
let idle=0,lastEn='',started=false,res='?',lastTurn=0,leAlt=0;const t0=Date.now();
for(let it=0;it<1500&&Date.now()-t0<(+cap)*1000;it++){const s=await st();if(s.B)started=true;if(started&&!s.B){res=minHP>0?'WIN':'LOSS';break}
  if(s.hp<minHP&&s.B)minHP=s.hp;if(s.B&&s.en)lastEn=s.en;if(s.B&&s.turn!=null)lastTurn=s.turn;
  const o=await btns();if(o.find(x=>x.startsWith('Dungun')))idle=0;else if(++idle===80&&process.env.TR)console.error('IDLE',JSON.stringify(await p.evaluate(()=>({mode:typeof mode!=='undefined'?mode:null,ak:typeof active!=='undefined'&&active?active.kind:null,dlg:document.getElementById('dlg').innerText.slice(0,300),opts:[...document.querySelectorAll('button.opt')].map(b=>b.innerText.slice(0,40)+(b.offsetParent?'':'(hid)')),turnOf:B&&B.turnOf,busy:B&&B.busy,phase:B&&B.phase}))));
  if(!o.length){const adv=await p.evaluate(()=>{if(typeof active!=='undefined'&&active&&active.kind==='say'){SAYT=-1e9;try{active.a()}catch(e){}return 1}return 0});if(!adv){await p.keyboard.press('z')}await p.waitForTimeout(adv?40:120);continue}
  const sig=o.join('|');if(sig===lastSig){stuck++;if(process.env.TR&&stuck===5)console.error('STUCK',JSON.stringify(o).slice(0,400),s.en);if(stuck>6){await p.keyboard.press('x');stuck=0}}else{stuck=0;lastSig=sig}
  const has=t=>o.find(x=>x.startsWith(t));
  if(has('Dungun')){acts++;if(process.env.TR)console.error('T',s.turn,'hp',s.hp,'/',s.max,'en',s.en,'read',s.read,'hid',s.hid);const smart=policy==='smart';
    const nw=has('Newen')&&/Newen \((\d)/.test(has('Newen'))?+has('Newen').match(/Newen \((\d)/)[1]:0;
    if(s.hp<s.max*0.45&&nw>=2){use.heal++;await click('Newen');await click('Lawentun');continue}
    if(s.hp<s.max*0.45&&has('Chemkün')){await click('Chemkün');const oo=await btns();const it=oo.find(x=>/^(kofke|mate|diweñ|külon) ×[1-9]/.test(x));if(it){use.item=(use.item||0)+1;await click(it.slice(0,6));continue}await click('Volver')}
    if(smart&&s.tele&&s.kil){use.tele=(use.tele||0)+1;await click('Dungun');await setKil(true);const oo=await btns();const lab=oo.find(x=>x.startsWith('küpakil-'));if(lab){await click(lab);await finish(s.bl);continue}await click('Volver')}
    if(smart&&s.seal){use.seal++;const kil=s.seal.endsWith('kil'),r=kil?s.seal.slice(0,-3):s.seal;await click('Dungun');await setKil(kil);
      const oo=await btns();const lab=oo.find(x=>x.replace('★ ','').startsWith(r+(kil?'kil':'')+'-'));if(lab){await click(lab);await finish(s.bl);continue}await click('Volver');}
    if(s.hid&&has('Trawün')){await click('Trawün');if(await click('kintu-')){use.kintu=(use.kintu||0)+1;const oo=await btns();const k=oo.find(x=>x.startsWith('kintuyu'));if(k){await click('kintuyu');continue}}await click('Volver');}
    if(s.hid&&has('Nawel')){use.nawel=(use.nawel||0)+1;await click('Nawel');continue}
    const win=wpLast>=0&&s.turn-wpLast<=2&&s.turn>wpLast;
    const kimDo=async form=>{await click('Newen');if(await click('-ke-')){if(form===s.key)use.kimKey++;else use.kimLe++;if(process.env.TR)console.error('  kim',form);
        for(let k=0;k<6;k++){const oo=await btns();if(!oo.length){await p.waitForTimeout(200);continue}if(oo.find(x=>x===form||x.startsWith(form+' '))){await click(form+(oo.find(x=>x===form)?'':' '));break}if(!await click(s.bl))await click(oo[0]);}return 1}
      await click('Volver');return 0};
    const wino=async()=>{await click('Newen');if(await click('Wiño')){use.wino=(use.wino||0)+1;if(process.env.TR)console.error('  wino');for(let k=0;k<4;k++){const oo=await btns();if(oo.length&&oo.find(x=>x.startsWith(s.bl))){await click(s.bl);break}if(!oo.length)break;await p.waitForTimeout(200)}return 1}await click('Volver');return 0};
    if(smart&&!win&&s.kim&&!s.hid&&s.read<=0&&await kimDo(s.key))continue;
    if(smart&&s.armor&&!win){use.trafo=(use.trafo||0)+1;await click('Dungun');if(s.kilOn)await setKil(false);const oo=await btns();const lab=oo.find(x=>x.startsWith('★ trafo-'));if(lab){await click(lab);await finish(s.bl);continue}await click('Volver')}
    if(smart&&s.armB&&!s.armor){if(nw>=2&&await wino())continue;use.verb++;await click('Dungun');if(s.kilOn)await setKil(false);let oo=await btns();let v=null;for(let k=0;k<verbs.length;k++){const c=verbs[(vi+k)%verbs.length];if(c==='trafo')continue;if(oo.find(x=>x.startsWith('★ '+c+'-'))){v=c;vi=(vi+k+1)%verbs.length;break}}
      if(v){await click('★ '+v+'-');await finish(s.bl);continue}await click('Volver')}
    if(s.boss&&has('Wewpin')&&s.turn-wpLast>=3&&!win){wpLast=s.turn;use.wp++;if(process.env.TR)console.error('  wp');await click('Wewpin');
      for(let k=0;k<12;k++){const oo=await btns();if(oo.length){const a=await p.evaluate(t=>KY_WP[t].a,s.boss);const bad=policy==='learner'&&rnd()<.2;if(bad)use.err=(use.err||0)+1;await click(((bad?oo.find(x=>!x.startsWith(a)&&!x.startsWith('[x]')):null)||oo.find(x=>x.startsWith(a))||oo[0]).replace('[x]','').slice(0,8));break}await p.keyboard.press('z');await p.waitForTimeout(220)}continue}
    if(smart&&nw>=3&&await wino())continue;
    if(smart&&s.le&&!s.hid&&(leAlt++%2===0)&&await kimDo(s.ley))continue;
    if(smart&&s.kil&&s.hp<s.max*0.5&&nw<2){use.kilBlock++;await click('Dungun');await setKil(true);const oo=await btns();const lab=oo.find(x=>x.startsWith('küpakil-'));
      if(lab){await click(lab);await finish(s.bl);await p.waitForTimeout(300);continue}}
    if(nw>=2&&has('Trawün')&&rnd()<0.6){use.kewa++;await click('Trawün');await click('kewa-');const oo=await btns();const bad=policy==='learner'&&rnd()<.2;if(bad)use.err=(use.err||0)+1;await click(((bad?oo.find(x=>x.startsWith('kewamu')):null)||oo.find(x=>x.startsWith('kewayu'))||oo[0]).slice(0,8));continue}
    use.verb++;if(process.env.TR)console.error('  verb');await click('Dungun');if(s.kilOn)await setKil(false);let oo=await btns();let v=null;for(let k=0;k<verbs.length;k++){const c=verbs[(vi+k)%verbs.length];if(oo.find(x=>x.startsWith('★ '+c+'-'))){v=c;vi=(vi+k+1)%verbs.length;break}}
    if(!v){await click('Volver');await click('Trawün');await click('ülkantu-');const q=await btns();await click((q.find(x=>/nge/.test(x))||q[0]).slice(0,8));continue}
    await click('★ '+v+'-');await finish(s.bl);continue}
  if(o.find(x=>x.startsWith('Kom ·'))&&s.bl){await click(s.bl);continue}
  if(o.find(x=>x==='-nge')){await click('-nge');continue}
  await click(o[0].replace('[x]','').slice(0,8));
}
const s=await st();console.log(JSON.stringify({name,policy,res,turns:lastTurn,acts,minHP,endHP:s.hp,left:lastEn,use,err:errs.slice(0,2)}));await p.close()}
await b.close()})();

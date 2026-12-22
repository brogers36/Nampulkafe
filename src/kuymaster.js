/* ============================================================
   The master copy's list (Dec 12): everything built has a checkpoint, and Kuyfi's are all together.
   - the six second floors (one each, at the foot of the floor, with its chapter's state)
   - the tower's middle floors (the hands, the arm, the spheres) and the ending by itself
   - the finale's checkpoints sit after Rimü II, not at the bottom of the list after Game 1's
   Runs after every other file has added its own (same timer, later in the build order).
   ============================================================ */
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  /* second floors */
  if(typeof KY_FLOOR2!=='undefined')for(const a in KY_FLOOR2){const f=KY_FLOOR2[a];if(!MAPS[f.b])continue;
    const i=MCHK.findIndex(c=>c.at&&c.at[0]===f.den);if(i<0)continue;const c=MCHK[i],ch=c.m.split(' · ')[1]||'';
    MCHK.splice(i,0,{m:'Kuyfi · '+ch+' · piso 2',es:'El segundo piso de la cueva: dos bloques, y la puerta de piedra que pide una forma',en:'The cave\'s second floor: two blocks, and the stone door that asks for a form',lvl:c.lvl,at:[f.b,1,5],set:c.set.slice()})}
  /* the tower, floor by floor, and afterwards */
  const ring=ms=>s=>{for(const m of ms)s.flags['t:'+m+':'+KX_RING[m]]=1};
  MSET.kytw1=s=>{s.flags.tw_coil=1;ring(['kx1'])(s)};
  MSET.kytw2=s=>{for(const f of ['tw_grab','tw_crush','tw_hands'])s.flags[f]=1;ring(['kx2'])(s)};
  MSET.kytw3=s=>{s.flags.tw_vent=1;ring(['kx3'])(s)};
  const up=MCHK.find(c=>c.m==='Kuyfi · Final 4 · la subida'),top=MCHK.findIndex(c=>c.m==='Kuyfi · Final 5 · la corona');
  if(up&&top>=0){const b=up.set;
    MCHK.splice(top,0,
      {m:'Kuyfi · Final 4 · las manos',es:'La torre, las manos: la que agarra y la que aprieta',en:'The tower, the hands: the one that grabs and the one that crushes',lvl:26,at:['kx2',16,38],set:b.concat(['kytw1'])},
      {m:'Kuyfi · Final 4 · el brazo',es:'La torre, el brazo y el hombro: la boca de fuego',en:'The tower, the arm and the shoulder: the fire vent',lvl:27,at:['kx3',10,38],set:b.concat(['kytw1','kytw2'])},
      {m:'Kuyfi · Final 4 · las esferas',es:'La torre, la cabeza: una esfera, y los juramentos que se reparten',en:'The tower, the head: a sphere, and the oaths that scatter',lvl:27,at:['kx4',10,38],set:b.concat(['kytw1','kytw2','kytw3'])});
    MCHK.push({m:'Kuyfi · Final 5 · el final',es:'Solo el final: Kallfüray, la puerta, la espiral',en:'Only the ending: Kallfüray, the door, the spiral',lvl:28,at:['kx5',10,18],set:b.concat(['kytw4']),run:()=>{S.flags['t:kx5:'+KX_RING.kx5]=1;kfEnd()}})}
  /* Kuyfi's finale right after Kuyfi's last chapter */
  const fin=MCHK.filter(c=>/^Kuyfi · Final/.test(c.m));
  if(fin.length){for(const c of fin)MCHK.splice(MCHK.indexOf(c),1);
    let last=-1;MCHK.forEach((c,i)=>{if(/^Kuyfi · /.test(c.m))last=i});
    MCHK.splice(last+1,0,...fin)}},0);
/* a checkpoint may start a scene by itself */
if(typeof mStart==='function'){const _ms=mStart;mStart=function(c){const r=_ms.apply(this,arguments);if(c&&c.run)setTimeout(()=>{active=null;const d=document.getElementById('dlg');if(d)d.style.display='none';c.run()},900);return r}}

/* ============================================================
   Dec 21 (Brandon: "When you beat the koylatufe, there is no indication of where to go next. This happens a lot. Make sure
   after each main boss is beat, there is clear communication, that can be repeated, of where to go next.")
   1) After every story boss (not the secret ones, not the Weichawe rematches), once its scenes are over and you are free on
      the map, Liwen (or the narrator, if she is not with you) says where to go next, from the same main task the Küdaw list
      and the gold arrows follow, and the gold arrows light up toward it.
   2) It can always be heard again: Menu → "¿Y ahora?" says it once more, as holding (or double tapping) the Küdaw tab does.
   ============================================================ */
const KYNX={p:null,free:0};
{const _eb=endBattle;endBattle=function(how){
  try{if(how==='win'&&B&&B.o&&!B.o.arena&&!B.o.kytut&&!/_weichawe$/.test(CUR||'')){
      const bs=(B.en||[]).find(e=>ET[e.t]&&ET[e.t].boss&&!ET[e.t].secret&&!/^(tw_|ed_)/.test(e.t));
      if(bs)KYNX.p={t:bs.t,liw:!!(B.pt),map:CUR}}}catch(e){}
  return _eb.apply(this,arguments)}}
function kyNextSay(auto){const g=guideTarget();
  if(!g)return say([N('Por ahora no hay un paso siguiente fijo: sigue las tareas de tu Küdaw.','For now there is no single next step: follow your Küdaw tasks.')]);
  const lines=[],here=CUR===g.map&&!g.dir,nm=MAPS[g.map]&&MAPS[g.map].name||g.map;GUIDE=g;
  if(auto&&!here&&KYNX.p&&KYNX.p.liw)lines.push(L('Liwen','Fewla, amumeaiñ.','Ahora, vamos para allá.','Now, let us go there.'));
  lines.push(here?N('Siguiente · '+g.q+': '+g.es+' Es aquí mismo, en '+nm+'.','Next · '+g.q+': '+g.en+' It is right here, in '+nm+'.')
    :N('Siguiente · '+g.q+': '+g.es+' Lugar: '+nm+'. Sigue las flechas doradas grandes.','Next · '+g.q+': '+g.en+' Place: '+nm+'. Follow the big gold arrows.'));
  if(auto)lines.push(N('Para volver a oírlo: Menú → «¿Y ahora?», o mantén pulsada la pestaña Küdaw.','To hear it again: Menu → "What next?", or hold the Küdaw tab.'));
  say(lines)}
setInterval(()=>{try{
  if(!KYNX.p||typeof mode==='undefined')return;
  const busy=mode!=='map'||active||B||window.KY_TT||(typeof CINE!=='undefined'&&CINE&&CINE.on)||(document.getElementById('dlg')&&document.getElementById('dlg').style.display!=='none');
  if(busy){KYNX.free=0;return}
  if(++KYNX.free<6)return;   // about 1.5 s free on the map: the boss's own scenes (some start a moment after a map change) are over
  kyNextSay(true);KYNX.p=null;KYNX.free=0}catch(e){}},250);

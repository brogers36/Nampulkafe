/* Dec 26 check (graphics and mechanics).
   1. 'h' is a house wall in every town and on the three maps of Wallmapu, but Kuyfi's cold hearth (kuyarc2) had claimed the tile: it drew black stones under each house
      and answered the action key with the dead-fire text. The hearth is kept for Kuyfi's own maps only.
   2. A tall enemy standing near the top edge of a map (the choyke of the engine, in its doorway) was drawn with its head outside the map: it is drawn to fit. */
{const h=TILEX['h'];if(h){const d=h.draw,a=h.act,own=()=>typeof CUR==='string'&&/^k_/.test(CUR);h.draw=function(){if(own())return d.apply(this,arguments)};if(a)h.act=function(){if(own())return a.apply(this,arguments)}}}
{const _o=owEnemy;owEnemy=function(e,t,sz){const c=_o.apply(this,arguments);if(!c||!e||e.y==null||!c.height)return c;const av=(e.y+1)*T-3;if(c.height<=av||av<24)return c;
  const F=c._fit||(c._fit={});if(F[av])return F[av];const hd=c._hd2?c._hd2():null,s=av/c.height;
  if(hd){const W2=Math.round(hd.width*s/2)*2,H2=Math.round(hd.height*s/2)*2;return F[av]=nmwCv(null,W2,H2,x=>{x.imageSmoothingEnabled=true;x.drawImage(hd,0,0,W2,H2)})}
  const [cv,x]=mk(Math.round(c.width*s),av);x.imageSmoothingEnabled=true;x.drawImage(c,0,0,cv.width,cv.height);return F[av]=cv}}

/* Dec 26 (plot): the second half of an oath opens once its first half has been answered. The stories of the second halves are written for someone who has
   been through the first ("Last time it was made of ice"), and the kuku says in the prologue that she cannot hear the endings yet. */
{const GATE={pu_patio:'ulk',tm_plaza:'nut',fu_patio:'kim',vi_muelle:'tuk',co_waria:'win'},_os=onStep;
 onStep=function(){const E=M&&M.world&&M.enter&&M.enter[P.x+','+P.y],k=E&&GATE[E.to];
  if(k&&!nmHas(k,1)&&!nmHas(k,2)){const H=NW_HALF.find(h=>h.k===k&&h.h===1),pl=NWNAME[H.p],er=NWE[H.e];sfx('bad');
   return say([DOGN('Kallfütrewa se planta delante de ti y no te deja pasar. Huele media frase, y a esa media frase le falta el principio.','Kallfütrewa plants himself in front of you and will not let you pass. He smells half a sentence, and that half has no beginning.'),
    N('«Esa todavía no la oigo», canta tu kuku. «Empieza en otro tiempo: en '+pl[1]+', '+er.es+'. Contesta primero el principio, y el final se va a dejar oír.»','"I cannot hear that one yet," your kuku sings. "It begins in another time: in '+pl[2]+', '+er.en+'. Answer the beginning first, and the ending will let itself be heard."')])}
  return _os.apply(this,arguments)}}

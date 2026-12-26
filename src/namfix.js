/* Dec 26 check (graphics and mechanics).
   1. 'h' is a house wall in every town and on the three maps of Wallmapu, but Kuyfi's cold hearth (kuyarc2) had claimed the tile: it drew black stones under each house
      and answered the action key with the dead-fire text. The hearth is kept for Kuyfi's own maps only.
   2. A tall enemy standing near the top edge of a map (the choyke of the engine, in its doorway) was drawn with its head outside the map: it is drawn to fit. */
{const h=TILEX['h'];if(h){const d=h.draw,a=h.act,own=()=>typeof CUR==='string'&&/^k_/.test(CUR);h.draw=function(){if(own())return d.apply(this,arguments)};if(a)h.act=function(){if(own())return a.apply(this,arguments)}}}
{const _o=owEnemy;owEnemy=function(e,t,sz){const c=_o.apply(this,arguments);if(!c||!e||e.y==null||!c.height)return c;const av=(e.y+1)*T-3;if(c.height<=av||av<24)return c;
  const F=c._fit||(c._fit={});if(F[av])return F[av];const hd=c._hd2?c._hd2():null,s=av/c.height;
  if(hd){const W2=Math.round(hd.width*s/2)*2,H2=Math.round(hd.height*s/2)*2;return F[av]=nmwCv(null,W2,H2,x=>{x.imageSmoothingEnabled=true;x.drawImage(hd,0,0,W2,H2)})}
  const [cv,x]=mk(Math.round(c.width*s),av);x.imageSmoothingEnabled=true;x.drawImage(c,0,0,cv.width,cv.height);return F[av]=cv}}

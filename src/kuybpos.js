/* Dec 20 (Brandon): "the players should be moved more toward the center/left of the screen in battle as they are right up against the
   right edge". The hero, Liwen and Nawel all stand kyPX() pixels further left: 26 on the narrowest screen, more on wide ones, where
   the wekufü keep their places on the left and the gap was widest. The fights with their own staging (the boat by the island, the
   tower's crown, the kuku's song) keep theirs. Numbers and sparks that start from the party move with it; those that start
   from a wekufü (always at its own e.px) stay where they are. */
function kyPX(){if(!B||B.kyIsl||B.crownHead||B.kuku||B.ngenA)return 0;return -(26+Math.round(Math.max(0,LW-256)*.45))}
function kyPXfx(x){if(!B||mode!=='battle'||typeof x!=='number'||x<LW-150)return x;const d=kyPX();if(!d)return x;
  if(B.en&&B.en.some(e=>e.px===x))return x;return x+d}
{const _p=pop;pop=function(x){arguments[0]=kyPXfx(x);return _p.apply(this,arguments)}}
{const _s=spark;spark=function(x){arguments[0]=kyPXfx(x);return _s.apply(this,arguments)}}

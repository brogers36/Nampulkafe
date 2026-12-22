/* ============================================================
   Dec 20 (Brandon: "bosses should get progressively harder and level up with the player").
   1. The ladder. The eight cave bosses had been softened one by one (KY_TUNE, src/kuyfixes.js), which left the order uneven: the Ash hit
      softer than the Ifünche before it, the Burner softer than the Liar, the Spider harder than the Echo after it. Now each one has more
      newen and hits harder than the one before (what you actually meet, at the level the game expects you to be):
                    newen   blow                      newen   blow
        Ifünche      104     7.0        Lüpümfe        188    10.4
        Trufken      120     7.2        Fitruñ         211    11.9
        Mangiñ       152     8.3        Fütra llalliñ  238    13.2
        Koylatufe    168     9.4        Weda Awkiñ     264    14.4
      (before the season's own bonus, which is the same for all). Losing to one still softens it a little for the next try (kyLossK).
   2. Levels. Every boss of Kuyfi has the kimün the game expects you to reach it with (KY_BLV, from the master checkpoints). For each level
      you are above that, it has 6 % more newen and its blows are 4 % harder, up to 12 levels (x1.72 newen, x1.48 blows). So a boss met late,
      a secret boss left for the end, and the rematches in the weichawe grow with you. Never weaker than written; not in weichafe mode,
      which has its own scaling.
   ============================================================ */
ET.fitrun.hp=270;ET.fitrun.atk=14;ET.fllallin.hp=290;ET.fllallin.atk=15;ET.awkin.hp=330;ET.awkin.atk=16;
Object.assign(KY_TUNE,{ifunche:{hp:.8},trufken:{hp:.8,dmg:.8},mangin:{hp:.8,dmg:.75},koylatufe:{hp:.8,dmg:.78},lupumfe:{hp:.75,dmg:.8},fitrun:{hp:.78,dmg:.85},fllallin:{hp:.82,dmg:.88},awkin:{hp:.8,dmg:.9}});
const KY_BLV={fiura:7,ftrewa:7,ngurufe:8,ifunche:9,ftrangli:10,trufken:11,ftromu:11,mangin:14,fkuchifilu:14,koylatufe:16,fkuruf:16,fkoypu:16,fpinda:17,lupumfe:18,fdewu:18,fllufken:19,
  fitrun:20,fmanke:20,faliwen:21,fnguru:21,fllallin:22,fpudu:22,fkilkil:23,awkin:24,ed_noon:24,ed_counter:24,ed_aeon:24,ed_late:24,ktrapial:25,nf_walk:25,nf_fly:25,nf_veil:25,
  ed_heart0:26,ng_ad1:26,ng_ad2:26,ng_ad3:26,ng_wound:26,tw_coil:26,tw_hand_grab:26,tw_hand_crush:26,tw_vent:27,tw_sphere:27,tw_crown:28,ngoyisl:28};
function kyBossUp(t){if(!S||S.hm||KY_BLV[t]==null||!(S.flags&&S.flags.ky_open))return 0;return Math.max(0,Math.min(12,(S.lvl||1)-KY_BLV[t]))}
{const _mk=mkEnemy;mkEnemy=function(t){const e=_mk.apply(this,arguments),d=kyBossUp(t);
  if(d){e.hp=e.max=Math.max(1,Math.round(e.max*(1+.06*d)));e.am=+((e.am||1)*(1+.04*d)).toFixed(3);e.kyUp=d}return e}}

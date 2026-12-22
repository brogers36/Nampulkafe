/* Dec 19 (Brandon: "some battle backgrounds aren't painted yet"): these places still fight in front of Kewün's older, smaller
   paintings (coast, mount, cave, fjord, field, pampa, forest, lagoon: 400 px, no 2x version). Each place below names its own
   Kuyfi backdrop; when art/kuyfi/bg_<name>.png exists (Gemini, prompts in docs/Kuyfi_battle_backdrop_prompts.docx) and
   tools/kuyfi_bgs.py has been run, the fight uses it; until then nothing changes. */
const KY_BGK={
  k_snow_mount:['k_mawida','k_menoko','k_winkul','k_lelfun','k_lil','k_rupu2','k_wechun','k_kmawida'],
  k_snow_lake:['k_lafken'],
  k_high_pewen:['kw_pewen','kw_manke','kr_kuru','kr_pewen'],
  k_coast:['kuyum','kf_lafken'],
  k_coast_today:['kp_rupu','kp_glafken','kp_kuyum','kp_mawida'],
  k_ngoyman_ruin:['kp_ngoyman','kp_fd1','kp_fd2','kp_fd3','kp_fd4','kp_fd5'],
  k_cave:['kd1','kd2','kd3','kd_den','kt1','kt2','kt_den','kv1','kv1b','kv_den','kf1','kf1b','kf_den','kw1','kw1b','kw_den','kw2','kw2b','kw2_den','kr1','kr1b','kr_den','kr2','kr2b','kr2_den','kv_koypu','kw_pilwa'],
  k_spring_field:['kv_kellu','kv_leufu','kv_mawida','kf_rayen'],
  k_wheat_summer:['kw_kellu'],
  k_pampa_summer:['kw_pampa'],
  k_forest_autumn:['kr_lof','kr_rupu'],
  k_wetland_spring:['kv_menoko']};
const KY_BGK_OF={};for(const k in KY_BGK)for(const id of KY_BGK[k])KY_BGK_OF[id]=k;
{const _sb=startBattle;startBattle=function(party,o){const r=_sb.apply(this,arguments);
  try{const k=KY_BGK_OF[CUR];if(B&&k&&typeof paintedBG==='function'&&paintedBG(k)&&!/^(isl|tw_|ed_|kfn_)/.test(B.area)){const fog=/^fog:/.test(B.area);B.area=(fog?'fog:':'')+k}}catch(e){}
  return r}}

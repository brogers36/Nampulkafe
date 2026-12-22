/* Dec 19 (Brandon): "Not all the arrows are appearing when quests are given." The list of who gets an arrow (KQM, src/kuyquest.js)
   stopped at the trafkintu, and two of its names were wrong (the teacher and the old palife of the present lof). The rest of the game's
   people with business for you are added here: gold for the main story, purple for the optional tasks (KQS). */
Object.assign(KQM,{
 /* the present lof: the right people */
 kq_teach:F=>F.kp_task&&!F.kq_word_done, kq_oldpal:F=>F.kp_task&&!F.kq_wino_done,
 /* Pukem lof */
 ky_child:F=>F.liwen&&!F.ky_q_child,
 /* Pewün */
 kv_appr:F=>!F.kv_appr_done, kv_ox:F=>F.kv_ox_ask&&!F.kv_ox_done,
 kf_wenu:F=>!F.kf_msg_done, kf_aylla:F=>F.kf_msg1&&!F.kf_msg_done,
 /* Walüng */
 kw_nawel:F=>!F.ky_nawel, kw_nuke:F=>F.ky_nawel&&!F.ky_walung1_done, kw_shepherd:F=>F.ky_walung1_done&&!F.ky_walung2_done,
 kw_thresh:F=>!F.kw_count_done, kw_baker:F=>!F.kw_bread_done, kw_birds:F=>!F.kw_birds_done, kw_birds2:F=>!F.kw_birds_done,
 kw_herder:F=>!F.kw_herder_done, kw_goat:F=>F.kw_kid_ask&&!F.kw_kid_done,
 /* Rimü */
 kr_nanku:F=>!F.kr_pewen_done, kr_silent:F=>F.ky_rimu1_done&&!F.kr_follow, kf_nawel:F=>!F.ky_barrier,
 kr_roof:F=>!F.kr_roof_done, kr_kuku:F=>!F.kr_help_done, kr_small:F=>!F.kr_help_done, kr_lizard:F=>!F.kr_lizard_done,
 /* the time before, and Ellkachi Mapu */
 kz_kall:F=>!F.kz_plead, kz_ch1:F=>F.kz_kask&&!F.kz_kids, kz_ch2:F=>F.kz_kask&&!F.kz_kids,
 ed_ox:F=>F.ed_met&&!F.edl_ox, ed_boatman:F=>F.ed_met&&!F.edl_boat, ed_kuse:F=>F.ed_met&&!F.edl_path});
delete KQM.kp_elder;KQS.delete('kp_elder');delete KQM.kp_palife;KQS.delete('kp_palife');
for(const k of ['kq_teach','kq_oldpal','ky_child','kv_appr','kv_ox','kf_wenu','kf_aylla','kw_thresh','kw_baker','kw_birds','kw_birds2','kw_herder','kw_goat','kr_roof','kr_kuku','kr_small','kr_lizard'])KQS.add(k);
/* the season teachers (src/kuyteach.js) until their lesson is done */
if(typeof KYT_DEF!=='undefined')for(const k in KYT_DEF){KQM[k]=F=>!F[k+'_done'];KQS.add(k)}

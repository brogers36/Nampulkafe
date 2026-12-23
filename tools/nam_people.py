"""Brandon's painted walking sheets (Gemini, Dec 22) -> src/nampeople.js
  art/nam/sheets/walk_<foe>.png  4 x 3: toward us, away, left        -> NMW3  (the wekufü on the map)
  art/nam/sheets/p_<name>.png    4 x 4: toward us, away, left, and four faces: speaking, sad, startled, glad -> NMPEO (the people)
One scale a sheet, every frame lined up on the middle of its cell and on the ground line.   python3 tools/nam_people.py"""
import os,json,numpy as np,cv2
import nam_sheets as NS
R=NS.R;S=NS.S
HF={'n1wem':84,'n2tim':74,'n2pan':74,'n2esp':78,'n3mal':58,'n1ul':66,'n1chi':50,'n3mot':50,'n2nie':62,'n1nuk':66}   # height of the first front frame, twice the map size
HP={'zoila':60,'pamela':63,'anselmo':67,'fucha':64,'locutora':64,'nuke':63,'antuman':65,'payllalef':62,'pewenray':63}
HP.update({'v_pan':64,'v_bar':64,'v_chi':65,'v_per':62,'v_ces':60,'v_org':64,'v_col':56,'v_bom':66,'v_man':64,'v_enf':63,'v_jar':65,'v_fer':64,'v_pa2':64,'v_pol':65,'v_dia':63,'v_car':64,'v_cam':65,'v_sop':60,'v_alf':62})   # Dec 23: the neighbours of San Pedro and Concepción
H3={'h_est':64,'h_auk':65,'h_ail':63,'h_man':65,'h_vec':62,'h_tren':67,'h_fer':62}   # Dec 23: seven more, walking only (4 x 3, no faces)
def cut(p,rows,ht):
    cl=NS.cells(p,4,rows);H,W=cl[0][1].shape;cw,ch=W/4,H/rows;b=[NS.box(m) for _,m in cl];k=ht/(b[0][3]-b[0][1]);out=[]
    for r in range(rows):
        q=range(r*4,r*4+4);cx=[(c%4+.5)*cw for c in q]
        if rows==4:cx=[(b[i][0]+b[i][2])/2 if r<2 else cx[i%4] for i in q]
        hw=max(max(cx[i%4]-b[i][0],b[i][2]-cx[i%4]) for i in q);y0=min(b[i][1]-r*ch for i in q);y1=max(b[i][3]-r*ch for i in q);fr=[]
        for i in q:c,m=cl[i];x=cx[i%4];fr.append(NS.small(*NS.crop(c,m,int(round(x-hw)),int(round(r*ch+y0)),int(round(x+hw)),int(round(r*ch+y1))),k))
        out.append(fr)
    return out
def main():
    W={};P={};show=[]
    for t,h in HF.items():d,u,l=cut(S+'walk_'+t+'.png',3,h);W[t]={'d':[NS.uri(x) for x in d],'u':[NS.uri(x) for x in u],'l':[NS.uri(x) for x in l]};show.append(d[:3]+u[:1]+l)
    for t,h in HP.items():d,u,l,e=cut(S+'p_'+t+'.png',4,h);P[t]={'down':[NS.uri(x) for x in d],'up':[NS.uri(x) for x in u],'left':[NS.uri(x) for x in l],'em':[NS.uri(x) for x in e]};show.append(d[:3]+u[:1]+l[:2]+e)
    for t,h in H3.items():d,u,l=cut(S+'p_'+t+'.png',3,h);P[t]={'down':[NS.uri(x) for x in d],'up':[NS.uri(x) for x in u],'left':[NS.uri(x) for x in l]};show.append(d[:3]+u[:1]+l)
    js='/* made by tools/nam_people.py from Brandon\'s painted sheets */\nconst NMW3='+json.dumps(W)+',NMPEO='+json.dumps(P)+';\n';open(R+'/src/nampeople.js','w').write(js);print(len(js)//1000,'KB')
    B=np.full((2500,1900,3),(80,120,86),np.uint8)
    for n,r in enumerate(show):
        x=(n%2)*950+4;y=(n//2)*100+4
        for a in r:
            h,w=a.shape[:2];m=a[...,3]>0
            if x+w<1900:B[y+92-min(92,h):y+92,x:x+w][m[-92:]]=a[-92:][m[-92:]][:,:3]
            x+=w+4
    cv2.imwrite('/home/claude/work/people.png',B[...,::-1])
if __name__=='__main__':main()

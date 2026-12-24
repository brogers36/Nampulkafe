"""Brandon's last thirteen sheets of Dec 24 (053, 054, 080 to 090) -> src/namlastdata.js: Adkintufe walking, Kallfütrewa's sixteen battle poses, four people of San Pedro
   and the seven of the boardwalk. The drafts leave namkimdata and namvidata.   python3 tools/nam_last24.py   (safe to run again)"""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np,cv2
import nam_things24 as T,nam_sheets as NS,nam_people as NP,nam_chase_sheets as C
R=NS.R;S=T.S;uri=NS.uri;P={};B=[]
for k,h in dict(sp_vecino=65,sp_humedal=61,sp_pescadora=63,sp_nino=50,vi_suy=52,vi_pan=62,vi_rad=61,vi_ara=65,vi_mus=64,vi_nin=50,vi_pes=63).items():
    d,u,l,e=NP.cut(S+'p_'+k+'.png',4,h);P[k]={'down':[uri(x) for x in d],'up':[uri(x) for x in u],'left':[uri(x) for x in l],'em':[uri(x) for x in e]};B.append(d+u+l+e)
d,u,l=NP.cut(S+'walk_n5lam.png',3,86);LM={'d':[uri(x) for x in d],'u':[uri(x) for x in u],'l':[uri(x) for x in l]};B.append(d+u+l)
# the dog: one scale, every pose cut with the same window round the middle of its cell, on the ground line of its row
cl=NS.cells(S+'kallfutrewa_battle.png',4,4);H,W=cl[0][1].shape;cw,ch=W/4,H/4;b=[NS.box(m) for _,m in cl];k=82/(b[0][3]-b[0][1]);DG=[];hw=max(max((i%4+.5)*cw-b[i][0],b[i][2]-(i%4+.5)*cw) for i in range(16))
for i in range(16):
    g=max(b[j][3] for j in range(i//4*4,i//4*4+4));g=b[i][3] if i!=3 else g;x=(i%4+.5)*cw;DG.append(C.sm(cl[i],(x-hw,b[i][1]-1,x+hw,g),k))
B+=[DG[:8],DG[8:]];print('dog',[a.shape[:2] for a in DG])
open(R+'/src/namlastdata.js','w').write("/* made by tools/nam_last24.py from Brandon's painted sheets */\nObject.assign(NMPEO,"+json.dumps(P)+');NMW3.n5lam='+json.dumps(LM)+';\nconst NMDGF='+json.dumps([uri(a) for a in DG])+';\n')
dec=json.JSONDecoder()
for f,q in(('namkimdata','w'),('namvidata','p')):
    p=R+'/src/'+f+'.js';s=open(p).read();i=s.index('const Q=')+8;Q,n=dec.raw_decode(s[i:]);[Q[q].pop(z,None) for z in list(P)+['n5lam']];open(p,'w').write(s[:i]+json.dumps(Q)+s[i+n:])
V=np.full((len(B)*92,1200,3),(112,100,92),np.uint8)
for j,r in enumerate(B):
    x=4
    for a in r:
        h,w=a.shape[:2];h=min(h,90);a=a[-h:];m=a[...,3]>0
        if x+w<1200:V[j*92+90-h:j*92+90,x:x+w][m]=a[m][:,:3][:,::-1]
        x+=w+6
cv2.imwrite('/tmp/last.png',V)

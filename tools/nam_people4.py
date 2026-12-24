"""Brandon's sheets of Dec 24, part 09 -> src/namppldata.js: the flying city, the flower clock, the neighbour of Puel mapu (his pu_aukan.png), the creator, and Carmen's sixteen poses.
   The drafts leave namcodata and namvidata.   python3 tools/nam_people4.py"""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nam_people3 as P3,nam_people as NP,nam_sheets as NS,numpy as np,cv2
from nam_sheets import R,S,uri
L=dict(vi_rel=('vi_rel',64),co_ayi=('co_ayi',62),co_mil=('co_mil',65),co_kol=('co_kol',61),co_wen=('co_wen',60),co_rup=('co_rup',61),co_ank=('co_ank',54),co_vec2=('co_vec2',61),co_vec=('co_vec',64),puvec=('pu_aukan',63))
J={};B=[]
for k,(f,h) in L.items():
    d,u,l,e=NP.cut(S+'p_'+f+'.png',4,h);J[k]={'down':[uri(x) for x in d],'up':[uri(x) for x in u],'left':[uri(x) for x in l],'em':[uri(x) for x in e]};B.append(d+u+l+e)
# the creator: row 1 talking, 2 from behind (standing, two steps, over the shoulder), 3 the flex, 4 walking to the left
a,b,c,d=NP.cut(S+'p_dewma_escena.png',4,66);J['dewma']={'down':[uri(a[0])]*4,'up':[uri(b[i]) for i in(0,1,0,2)],'left':[uri(x) for x in d],'em':[uri(a[i]) for i in(1,2,3,0)]};B.append(a+b+c+d)
r=sum(NP.cut(S+'p_carmen_escena.png',4,60),[]);B.append(r)
for i,x in enumerate(r):u=uri(x);J['clp%d'%i]={'down':[u]*4,'up':[u]*4,'left':[u]*4}
open(R+'/src/namppldata.js','w').write('/* made by tools/nam_people4.py from Brandon\'s painted sheets */\nObject.assign(NMPEO,'+json.dumps(J)+');\n')
D=json.JSONDecoder()
for f in('namcodata','namvidata'):
    p=R+'/src/'+f+'.js';s=open(p).read();i=s.index('const Q=')+8;Q,n=D.raw_decode(s[i:]);[Q['p'].pop(k,None) for k in J];open(p,'w').write(s[:i]+json.dumps(Q)+s[i+n:])
W=np.full((len(B)*78,1000,3),(110,96,84),np.uint8)
for j,r in enumerate(B):
    x=4
    for a in r:
        h,w=a.shape[:2];m=a[...,3]>0
        if x+w<1000:W[j*78+74-h:j*78+74,x:x+w][m]=a[m][:,:3][:,::-1]
        x+=w+6
cv2.imwrite('/tmp/pp4.png',cv2.resize(W,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_NEAREST))

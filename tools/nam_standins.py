"""People of the last levels who were still drawn in the old style, until their painted sheets come (prompts 056, 063, 170, 171):
recoloured from painted sheets of the game, so that they walk, have a face for talking and a picture in the dialogue box.   python3 tools/nam_standins.py"""
import json,os,cv2,numpy as np,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nam_people as NP
from nam_sheets import R,S,uri
def rec(a,rules,y0=0.,y1=1.):
    o=a.copy();h=cv2.cvtColor(o[...,:3],cv2.COLOR_RGB2HSV).astype(int);H,W=o.shape[:2];yy=np.arange(H)[:,None]/H*np.ones((1,W))
    for (h0,h1,s0,s1,v0,v1,ya,yb),(nh,ks,kv,dv) in rules:
        m=((h[...,0]>=h0)&(h[...,0]<=h1) if h0<=h1 else (h[...,0]>=h0)|(h[...,0]<=h1))&(h[...,1]>=s0)&(h[...,1]<=s1)&(h[...,2]>=v0)&(h[...,2]<=v1)&(yy>=ya)&(yy<=yb)
        q=h[m].copy();q[:,0]=nh;q[:,1]=np.clip(q[:,1]*ks,0,255);q[:,2]=np.clip(q[:,2]*kv+dv,0,255)
        if len(q):o[m,:3]=cv2.cvtColor(q.reshape(-1,1,3).astype(np.uint8),cv2.COLOR_HSV2RGB).reshape(-1,3)
    return o
J={}
def one(name,sheet,ht,rules):
    p=S+sheet+'.png';r=NP.cut(p,4 if cv2.imread(p).shape[0]>=1000 else 3,ht);d,u,l=r[:3];Q={'down':d,'up':u,'left':l};
    if len(r)>3:Q['em']=r[3]
    J[name]={k:[uri(rec(x,rules)) for x in v] for k,v in Q.items()};return [rec(x,rules) for x in d[:2]+u[:1]+l[:1]+(r[3] if len(r)>3 else [])]
sh=[one('kimadre','p_h_fer',62,[((170,6,150,255,60,255,0,.34),(20,.18,1.15,40)),((40,95,60,255,30,255,.2,1),(18,.28,1.5,60)),((14,34,10,105,150,255,.3,.62),(106,1.7,.58,0))]),
    one('tkkuy','p_zoila',60,[((40,95,50,255,20,255,0,1),(158,.9,1.05,6)),((88,110,25,255,60,255,.4,1),(112,1.15,.62,0))]),
    one('lofabu','p_fucha',62,[((95,125,45,255,15,255,.25,1),(48,.75,1.1,8))]),
    one('lofmal','p_v_col',54,[((100,130,60,255,20,255,.28,1),(176,1.05,1.25,16))])]
p=R+'/src/nampeople.js';s=open(p,encoding='utf-8').read();i=s.index('NMPEO=')+6;K,n=json.JSONDecoder().raw_decode(s[i:]);K.update(J);open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(K)+s[i+n:])
# the five of the lof when they come to help (fzCast('lof')): larger, one picture each, facing left (prompt 171)
LF=[]
for sheet,rules in (('p_fucha',[((95,125,45,255,15,255,.25,1),(48,.75,1.1,8))]),('p_pamela',[((18,34,120,255,110,255,.25,.8),(176,1,.85,0))]),('p_v_sop',[((168,8,120,255,40,255,0,1),(66,.75,.95,0))]),('p_h_man',[((170,8,120,255,30,255,.25,.75),(105,.9,.95,6))]),('p_h_ail',[((95,120,50,255,25,255,.25,.7),(84,1,1,6))])):
    q=S+sheet+'.png';LF.append(rec(NP.cut(q,4 if cv2.imread(q).shape[0]>=1000 else 3,124)[2][0],rules))
open(R+'/src/namlofdata.js','w').write('/* made by tools/nam_standins.py */\nconst NMLOF='+json.dumps([uri(x) for x in LF])+'.map(u=>{const i=new Image();i.src=u;return i});\n');cv2.imwrite('/tmp/lof5.png',cv2.cvtColor(np.hstack([np.vstack([np.zeros((140-x.shape[0],x.shape[1],4),np.uint8),x]) for x in LF]),cv2.COLOR_RGBA2BGRA))
B=np.full((4*80,900,3),(110,96,84),np.uint8)
for y,r in enumerate(sh):
    x=6
    for a in r:h,w=a.shape[:2];m=a[...,3]>0;B[y*80+8:y*80+8+h,x:x+w][m]=a[m][:,:3][:,::-1];x+=w+10
cv2.imwrite('/tmp/st.png',cv2.resize(B,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST))

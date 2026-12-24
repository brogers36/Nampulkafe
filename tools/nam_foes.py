"""Render the wekufü of chapter 1 (tools/namfoes/foes.c) and pack them for the game -> src/namfoe.js
  python3 tools/nam_foes.py
Each one: three idle frames at 1x and 2x of its battle height, plus the map figure. When Gemini's painted art arrives it replaces the
same keys (n1nuk, n1ul, n1chi, n1wem, n1kam, n1thi, n1oat, n1oat2)."""
import os,subprocess,numpy as np,cv2,base64,json,tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=tempfile.mkdtemp();X=os.path.join(T,'foes')
subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm'])
# key: model, first frame, centre x, y, height of the view in model units, battle height in game pixels
A={'n1nuk':(1,0,0,.05,3.4,52),'n1ul':(2,0,0,-.05,2.6,48),'n1chi':(3,0,-.05,.45,3.2,46),'n1wem':(4,0,-.15,.25,3.2,70),'n1kam':(5,0,0,.15,3.0,84),'n1thi':(6,0,-.2,.05,2.9,86),'n1oat':(7,0,0,.3,4.2,124),'n1oat2':(7,10,0,.3,4.2,124),
   'n2esp':(8,0,0,-.1,3.4,72),'n2nie':(9,0,0,.15,3.6,58),'n2tim':(10,0,0,-.05,3.0,60),'n2pan':(11,0,0,-.05,3.0,64),
   'n3mal':(12,0,0,-.4,2.6,50),'n3mot':(13,0,0,.3,2.6,54),'n3tor':(14,0,0,-.2,3.4,88),'n3bus':(15,0,0,-.1,3.3,92),'n4run':(18,0,-.05,-.05,3.3,104),'n3oat':(16,0,0,-.1,4.4,124),'n3oat2':(16,10,-.2,-.1,4.4,124)}
# the painted sheets of chapter 1 replace these, so they are not rendered any more
for k in ('n1nuk','n1ul','n1chi','n1wem','n1kam','n1thi','n1oat','n1oat2','n2esp','n2nie','n2tim','n2pan'):A.pop(k)
A.update({'n5ink':(19,0,0,-.05,2.7,52),'n5dew':(20,0,0,-.2,2.7,46),'n5lam':(24,0,0,0,3.6,74),'n5reg':(21,0,0,.1,3.4,90),'n5gom':(22,0,0,-.1,3.2,84),'n5sab':(23,0,0,.15,4.6,126),'n5sab2':(23,10,0,.15,4.6,126)})   # Kimlayay: the school
A.update({'n6pol':(25,0,0,.05,2.9,50),'n6she':(26,0,0,-.1,2.8,58),'n6war':(27,0,0,.1,3.2,88),'n6rel':(29,0,0,.1,3.4,90),'n6tuk':(28,0,0,.2,4.6,126),'n6tuk2':(28,10,0,.2,4.6,126)})   # Tukulpalayay: the quiet house
A.update({'n7kac':(130,0,0,0,2.7,50),'n7tra':(131,0,0,-.1,2.7,60),'n7mil':(132,0,0,.0,3.4,96),'n7hor':(133,0,0,-.05,3.1,88),'n7ulk':(134,0,0,-.2,4.4,126),'n7ulk2':(134,10,0,-.2,4.4,126)})   # Ülkantulayay, second half: Puel mapu
A.update({'n8bub':(135,0,0,.05,2.6,50),'n8spi':(136,0,0,-.1,3.3,48),'n8dgl':(137,0,0,.05,3.6,96),'n8all':(138,0,0,.15,3.6,94),'n8nut':(139,0,0,.25,4.8,128),'n8nut2':(139,10,0,.25,4.8,128)})   # Nütramkalayay, second half: Temuco
A.update({'n9ask':(180,0,0,0,2.7,52),'n9pst':(181,0,0,-.05,2.6,58),'n9cnt':(182,0,0,.2,3.5,96),'n9mrk':(183,0,0,-.05,3.3,92),'n9kno':(184,0,0,.1,4.7,128),'n9kno2':(184,10,0,.2,4.9,128)})   # Kimlayay, second half: the school of the machines
A.update({'nvjel':(177,0,0,-.1,2.7,58),'nvcra':(179,0,0,.05,2.8,54),'nvpul':(207,0,0,.15,3.4,94),'nvfar':(208,0,0,.3,3.8,98),'nvtuk':(209,0,0,.0,4.7,130),'nvtuk2':(209,10,0,.1,4.8,130)})   # Tukulpalayay, second half: Viña del Mar
A.update({'nxwel':(239,0,0,0,2.9,62),'nxchi':(240,0,0,.1,2.6,52),'nxcho':(241,0,0,.05,3.6,98),'nxwit':(242,0,0,.15,3.7,98),'nxrue':(243,0,0,.0,4.5,130),'nxrue2':(243,10,0,.0,4.5,130)})   # Wiñolayay, second half: Concepción in the air
import sys
A.update({'nz%d'%i:(263+i,0,0,.15,5.4,132) for i in range(5)})   # the final battle: Fütra Ngoymalchefe in its five oaths
if len(sys.argv)>1:A={k:v for k,v in A.items() if k.startswith(sys.argv[1])}   # only these; the others keep what they have
# walking or flying on the map: phases 20 to 23 of each model
WALKS=()   # Dec 22: all ten have painted walking sheets now (tools/nam_people.py)
OUT=(46,26,24)  # BGR of the outline
def render(m,f,cx,cy,h,N):
    p=os.path.join(T,'o');subprocess.check_call([X,str(m),str(f),str(N),str(N),p,str(cx),str(cy),str(h/N)]);return np.fromfile(p,np.uint8).reshape(N,N,4)
def shrink(a,k):
    al=(a[...,3]>0).astype(np.float32);rgb=a[...,:3].astype(np.float32)*al[...,None];h,w=al.shape;h2,w2=round(h*k),round(w*k)
    c=cv2.resize(rgb,(w2,h2),interpolation=cv2.INTER_AREA);m=cv2.resize(al,(w2,h2),interpolation=cv2.INTER_AREA);return c/np.maximum(m,1e-4)[...,None],m
def finish(c,m,ncol):
    k=m>.42;c=c.copy()
    # a little local contrast, so the detail survives at this size, then a small palette, as in the painted sprites
    b=cv2.GaussianBlur(np.where(k[...,None],c,0),(0,0),1.6)/np.maximum(cv2.GaussianBlur(k.astype(np.float32),(0,0),1.6),1e-3)[...,None];c=np.clip(c+(c-b)*.55,0,255)
    px=c[k].astype(np.float32);cv2.setRNGSeed(7);_,lab,cen=cv2.kmeans(px,ncol,None,(3,30,1),2,cv2.KMEANS_PP_CENTERS)
    q=np.zeros(c.shape,np.uint8);q[k]=np.clip(cen[lab.ravel()],0,255)
    H,W=k.shape;o=np.zeros((H+2,W+2,4),np.uint8);kk=np.pad(k,1);o[1:-1,1:-1,:3]=q[...,::-1];o[...,3]=kk*255
    ring=cv2.dilate(kk.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~kk;o[ring]=(*OUT,255);return o
def uri(im):
    ok,b=cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,101]);return 'data:image/webp;base64,'+base64.b64encode(b).decode()
OLD=open(R+'/src/namfoe.js',encoding='utf-8').read();DC=json.JSONDecoder();J=DC.raw_decode(OLD[OLD.index('NMFOE=')+6:])[0];K=DC.raw_decode(OLD[OLD.index('NMFOE2=')+7:])[0];sheet=[];WK={}
for key,(m,f0,cx,cy,h,bs) in A.items():
    N=800;fr=[render(m,f0+i,cx,cy,h,N) for i in (0,1,2)];u=np.any([x[...,3]>0 for x in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    fr=[x[y0:y1,x0:x1] for x in fr];o2=[finish(*shrink(x,(bs*2-2)/(y1-y0)),44) for x in fr];o1=[finish(*shrink(x,(bs-2)/(y1-y0)),32) for x in fr]
    J['en'][key]=uri(o1[0]);J['idl'][key]=[uri(x) for x in o1];K['en'][key]=uri(o2[0]);K['idl'][key]=[uri(x) for x in o2]
    J['mp'][key]=uri(finish(*shrink(fr[0],82/(y1-y0)),36));H,W=o1[0].shape[:2];J['sz'][key]={'cw':W+6,'ch':H+4,'bw':W,'bh':H};sheet.append(o2)
    os.makedirs(R+'/art/nam/foes',exist_ok=True)
    big=finish(*shrink(fr[0],640/(y1-y0)),96);bg=np.full((big.shape[0]+60,big.shape[1]+60,3),(255,0,255),np.uint8);a=big[...,3:]>0;bg[30:-30,30:-30]=np.where(a,big[...,:3],bg[30:-30,30:-30]);cv2.imwrite(R+f'/art/nam/foes/{key}.png',bg)
for key in WALKS:
    m,f0,cx,cy,h,bs=A[key];N=700;h*=1.12;fr=[render(m,20+i,cx,cy,h,N) for i in range(4)];ys,xs=np.where(np.any([x[...,3]>0 for x in fr],axis=0));y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    ref=np.where((fr[0][...,3]>0).any(axis=1))[0];HT=2*(40 if bs>=60 else 33);WK[key]=[uri(finish(*shrink(x[y0:y1,x0:x1],HT/(ref.max()-ref.min())),32)) for x in fr]
json.dump(WK,open(R+'/tools/namwalk_sdf.json','w'))
js='/* generated by tools/nam_foes.py from tools/namfoes/foes.c: the wekufü of Ñampulkafe, chapter 1 (own designs) */\nconst NMFOE='+json.dumps(J)+',NMFOE2='+json.dumps(K)+''';
(function(){if(typeof GEMI==='undefined')return;let n=0,done=0;const ld=(u,set)=>{n++;const i=new Image();i.onload=()=>{set(i);if(++done===n&&typeof gemFlush==='function')gemFlush()};i.src=u};
  for(const k in NMFOE.en){GEMD.sz[k]=NMFOE.sz[k];ld(NMFOE.en[k],i=>GEMI.en[k]=i);ld(NMFOE.mp[k],i=>{GEMI.mp[k]=i;GEMI.mm[k]=i});GEMI.idl[k]=[];NMFOE.idl[k].forEach((u,j)=>ld(u,i=>GEMI.idl[k][j]=i));
    ld(NMFOE2.en[k],i=>GEMI2.en[k]=i);GEMI2.idl[k]=[];NMFOE2.idl[k].forEach((u,j)=>ld(u,i=>GEMI2.idl[k][j]=i))}})();
'''
open(R+'/src/namfoe.js','w',encoding='utf-8').write(js);print('namfoe.js',round(len(js)/1e3),'KB')

# the painted sheets of chapter 1 take the place of the renders
# (the keys that are painted keep the entries they already have)
import nam_sheets;nam_sheets.main()
import nam_dgart;nam_dgart.main()

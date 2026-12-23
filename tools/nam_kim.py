"""Kimlayay, the school in the past (Dec 22): the stone, the things and the walking wekufü -> src/namkimdata.js
  skins   esc  the rooms: worn floorboards, limewash over painted boards, dark roof beams
          chi  under the school: brick floor with loose sheets, shelves full of copybooks, packed bundles
  things  tools/namfoes/foes.c, 101 to 110; the pages you step on, and the ink
  walks   n5ink, n5dew, n5lam: four phases seen from in front, behind and the left
Usage: python3 tools/nam_foes.py n5   (their battle art), then python3 tools/nam_kim.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
R=D.R;uri=D.uri;rng=np.random.RandomState(9);noise,quant=D.noise,D.quant;N=96
def esc_floor():
    c=np.zeros((N,N,3),np.float32);b=noise(N,8);g=np.stack([cv2.resize(rng.rand(1,24).astype(np.float32),(N,1),interpolation=cv2.INTER_CUBIC)[0] for _ in range(N)])
    for y in range(N):
        row,v=y//12,y%12;off=(row*37)%N
        for x in range(N):
            u=(x+off)%N;pl=u//48;k=.86+.05*((row*3+pl*5)%5)
            col=np.float32([142,104,68])*k*(.8+.22*g[y,x]+.2*b[y,x])
            if v==0:col=col*.42
            elif v==1:col=col*1.16
            elif v==11:col=col*.72
            if u%48==0:col=col*.5
            if u%48 in(2,46) and v in(3,8):col=np.float32([62,46,36])
            c[y,x]=col
    for x,y,r in((22,30,4),(70,66,3),(50,90,3)):cv2.ellipse(c,(x,y),(r+2,r-1),0,0,360,(84,58,38),1);cv2.circle(c,(x,y),1,(60,40,28),-1)
    return quant(np.clip(c,0,255),26)
def esc_wall():   # the face shows rows 6 to 28 of the square
    c=np.zeros((N,N,3),np.float32);b=noise(N,14)*.6+noise(N,4)*.4
    for y in range(N):
        v=y%32
        for x in range(N):
            if v<17:col=np.float32([232,226,206])*(.82+.24*b[y,x])
            else:
                u=x%8;col=np.float32([92,124,122])*(.82+.3*b[y,x])
                if u==0:col=col*.55
                elif u==1:col=col*1.2
            if v in(16,17):col=np.float32([110,76,48])*(1.15 if v==16 else .8)
            if v>=26:col=np.float32([74,54,42])*(1.2 if v==26 else .9)
            if v<8:col=col*.8
            c[y,x]=col
    for x0,y0,w,h,p in((10,8,14,7,(196,206,190)),(60,8,18,7,(206,182,120))):   # a map and a chart
        for d in(0,32,64):
            cv2.rectangle(c,(x0,y0+d),(x0+w,y0+d+h),(70,50,40),-1);cv2.rectangle(c,(x0+1,y0+d+1),(x0+w-1,y0+d+h-1),p,-1)
            for k in range(3):cv2.line(c,(x0+3,y0+d+2+k*2),(x0+w-4-k*2,y0+d+2+k*2),tuple(q*.62 for q in p),1)
    return quant(np.clip(c,0,255),30)
def beams(lo,hi):
    b=noise(N,10);c=np.float32(lo)*(.8+.5*b[...,None])
    for y in range(0,N,24):
        for d,k in enumerate((.45,1.35,1.5,1.25,1.05,.9,.75,.45)):c[y+d]=np.float32(hi)*k*(.85+.3*b[y+d][:,None])
    for x in(20,68):
        for d,k in enumerate((.5,1.3,1.2,1.,.6)):c[:,x+d]=np.float32(hi)*k*.9
    return quant(np.clip(c,0,255),22)
def chi_floor():
    c=np.zeros((N,N,3),np.float32);b=noise(N,12)*.6+noise(N,4)*.4
    for y in range(N):
        row,v=y//12,y%12
        for x in range(N):
            u=(x+(row%2)*12)%24;br=(x+(row%2)*12)//24;k=.84+.09*((row*5+br*3)%4);col=np.float32([112,96,98])*k*(.74+.46*b[y,x])
            if v==0 or u==0:col=np.float32([44,38,46])
            elif v==1 or u==1:col=col*1.2
            elif v==11 or u==23:col=col*.76
            c[y,x]=col
    for x,y,a in((16,20,18),(66,38,-24),(40,74,40),(84,82,8)):
        q=cv2.boxPoints(((x,y),(10,7),a)).astype(np.int32);cv2.fillPoly(c,[q+1],(48,42,50));cv2.fillPoly(c,[q],(222,212,186));d=np.deg2rad(a)
        for k in(-1.5,.7):p=np.array([x-np.sin(d)*k,y+np.cos(d)*k]);e=np.array([np.cos(d),np.sin(d)])*3;cv2.line(c,tuple(int(i) for i in p-e),tuple(int(i) for i in p+e),(96,110,170),1)
    for x,y,r in((48,14,4),(12,58,3),(74,64,5)):cv2.circle(c,(x,y),r,(36,40,82),-1);cv2.circle(c,(x+r+1,y+1),1,(36,40,82),-1);cv2.circle(c,(x-1,y-1),1,(96,104,160),-1)
    return quant(np.clip(c,0,255),32)
def chi_wall():
    c=np.zeros((N,N,3),np.float32);c[:]=(26,20,26);P=[(52,84,140),(160,60,50),(66,120,84),(196,164,98),(116,80,130),(210,200,176),(72,64,84),(150,104,60)]
    for sh in range(6):   # two shelves in every 32 rows
        y0={0:7,1:18}[sh%2]+32*(sh//2);x=1
        while x<N-1:
            w=int(rng.choice([2,3,3,4,5]));h=int(rng.choice([8,9,9,7]));p=np.float32(P[rng.randint(len(P))])*(.75+.4*rng.rand())
            if rng.rand()<.12:x+=2;continue
            w=min(w,N-1-x);y1=y0+9;c[y1-h:y1,x:x+w]=p;c[y1-h:y1,x]=p*1.3;c[y1-h:y1,x+w-1]=p*.6
            if w>=3:c[y1-h+2:y1-h+4,x+1:x+w-1]=(236,226,200)
            x+=w
        c[y0+9]=(150,104,62);c[y0+10]=(92,62,40);c[y0-1]=c[y0-1]*.6
    for x in(0,47,95):
        for y in range(N):c[y,x]=np.float32((116,80,50))
    return quant(np.clip(c,0,255),40)
def page(ink=False):
    a=np.zeros((32,32,4),np.uint8);b=noise(32,6)
    for y in range(32):
        for x in range(32):
            if 1<=x<=30 and 1<=y<=30:
                col=np.float32([240,232,206])*(.9+.12*b[y,x])
                if y%5==3 and 5<=x<=27-(y*7)%9 and rng.rand()<.86:col=np.float32([70,84,150])
                if x==4:col=np.float32([206,110,100])
                if x in(1,30) or y in(1,30):col=col*.8
                a[y,x]=(*np.clip(col,0,255),255)
    if ink:
        m=((np.hypot(np.arange(32)[None]-16,np.arange(32)[:,None]-16)+6*b)<15.5)&(a[...,3]>0);a[m,:3]=np.where(b[m][:,None]>.62,(58,66,132),(20,22,52));cv2.ellipse(a,(11,10),(3,2),0,0,360,(150,160,220,255),-1)
    return a
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={}
    t={'esc':[uri(esc_floor()),uri(esc_wall()),uri(beams((44,34,32),(92,66,48)))],'chi':[uri(chi_floor()),uri(chi_wall()),uri(beams((34,28,38),(70,52,48)))]}
    def ob(k,m,h,ht):a=D.rend(m,0,0,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    ob('chi0',103,3.2,24);ob('chi1',101,3,19);ob('chi2',103,3.2,16);ob('desk',101,3,21);ob('board',102,3.2,38);ob('tdesk',104,3,26);ob('coats',105,3,34);ob('bellpost',106,3.2,40);ob('stove',107,3.4,40)
    for k,a in(('page',page()),('pageink',page(True))):o[k]=[uri(a),16,16]
    for ch,m in(('K',108),('L',109),('E',110),('G',110)):a=D.rend(m,0,0,3,28);d['chi_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    a=D.rend(110,0,0,3,28);o['chidoor']=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for key,m,h,ht,yaws in(('n5ink',19,3.2,62,(0,3.14,.9)),('n5dew',20,3.2,46,(-2.0,1.1,-.45)),('n5lam',24,4.1,84,(0,3.14,1.3))):
        W[key]={}
        for dr,yw in zip('dul',yaws):
            fr=[]
            for i in range(4):
                p=os.path.join(D.T,'o');M=560;subprocess.check_call([X,str(m),str(20+i),str(M),str(M),p,'0','-.1',str(h/M)],env=dict(os.environ,FOEYAW=str(yw)));fr.append(np.fromfile(p,np.uint8).reshape(M,M,4))
            u=np.any([f[...,3]>0 for f in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;hw=max(M//2-x0,x1-M//2);k=ht/(y1-y0);L=[]
            for f in fr:
                f=f[y0:y1,M//2-hw:M//2+hw];q=NS.small(f[...,:3].astype(np.float32),f[...,3]>0,k);q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;ring=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[ring]=(24,24,40,255);L.append(uri(q))
            W[key][dr]=L
    js='/* made by tools/nam_kim.py: the school of Kimlayay, its rooms, its cellars and what walks in them */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w)})();\n'
    open(R+'/src/namkimdata.js','w').write(js);print('namkimdata',len(js)//1000,'KB')
    B=np.full((620,1500,3),(70,110,80),np.uint8);x=0
    def pt(u,x,y,z=1):
        q=D.dec(u);q=cv2.resize(q,None,fx=z,fy=z,interpolation=cv2.INTER_NEAREST);h,w=q.shape[:2];w=min(w,1500-x)
        if w<=0:return 0
        q=q[:,:w];k=q[...,3]>0;B[y:y+h,x:x+w][k]=q[k][:,:3];return w
    for k in t:
        for u in t[k]:x+=pt(u,x,0,2)+8
    x=0
    for k in o:x+=pt(o[k][0],x,210,2)+6
    x=0
    for k in d:x+=pt(d[k][0],x,380,2)+6
    for w in W.values():
        for f in w.values():x+=pt(f[0],x,380)+pt(f[1],x+60,380)*0+66
    cv2.imwrite('/home/claude/work/dg.png',B[...,::-1])
main()

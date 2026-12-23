"""Tukulpalayay, the quiet house (Dec 23): rooms, things and the walking wekufü -> src/namtukdata.js
  skins   cas  the room of the house     arm  inside the wardrobe
  things  tools/namfoes/foes.c, 111 to 124      walks  n6pol, n6she
Usage: python3 tools/nam_foes.py n6   (their battle art), then python3 tools/nam_tuk.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
R=D.R;uri=D.uri;rng=np.random.RandomState(23);noise,quant=D.noise,D.quant;N=96
def cas_floor():   # waxed boards, swept so often that they shine down the middle
    c=np.zeros((N,N,3),np.float32);b=noise(N,8);g=np.stack([cv2.resize(rng.rand(1,18).astype(np.float32),(N,1),interpolation=cv2.INTER_CUBIC)[0] for _ in range(N)])
    for y in range(N):
        row,v=y//16,y%16;off=(row*41)%N
        for x in range(N):
            u=(x+off)%N;pl=u//48;k=.88+.05*((row*3+pl*7)%5);col=np.float32([168,112,64])*k*(.8+.24*g[y,x]+.14*b[y,x])
            if v==0:col=col*.45
            elif v==1:col=col*1.2
            elif v==15:col=col*.76
            if u%48==0:col=col*.55
            if v in(6,7) and 8<u%48<40:col=col*1.08
            c[y,x]=col
    return quant(np.clip(c,0,255),26)
def cas_wall():   # painted boards, pale green above and darker below, with the marks where pictures hung (the face shows rows 6 to 28)
    c=np.zeros((N,N,3),np.float32);b=noise(N,14)*.6+noise(N,4)*.4
    for y in range(N):
        v=y%32
        for x in range(N):
            u=x%12;col=(np.float32([204,214,176]) if v<19 else np.float32([116,146,104]))*(.86+.2*b[y,x])
            if u==0:col=col*.7
            elif u==1:col=col*1.1
            if v in(18,19):col=np.float32([128,84,50])*(1.2 if v==18 else .8)
            if v>=27:col=np.float32([92,62,42])*(1.2 if v==27 else .9)
            if v<8:col=col*.78
            c[y,x]=col
    for x0,w in((14,11),(62,14)):
        for d in(0,32,64):
            q=c[d+8:d+17,x0:x0+w];c[d+8:d+17,x0:x0+w]=np.clip(q*1.17,0,255);c[d+8,x0+w//2]=(60,50,50)
    return quant(np.clip(c,0,255),30)
def beams(lo,hi):
    b=noise(N,10);c=np.float32(lo)*(.8+.5*b[...,None])
    for y in range(0,N,24):
        for d,k in enumerate((.45,1.35,1.5,1.25,1.05,.9,.75,.45)):c[y+d]=np.float32(hi)*k*(.85+.3*b[y+d][:,None])
    for x in(20,68):
        for d,k in enumerate((.5,1.3,1.2,1.,.6)):c[:,x+d]=np.float32(hi)*k*.9
    return quant(np.clip(c,0,255),22)
def arm_floor():   # cedar boards of a drawer, lined with old printed paper, dust in the corners
    c=np.zeros((N,N,3),np.float32);b=noise(N,12)*.6+noise(N,4)*.4
    for y in range(N):
        for x in range(N):
            u,v=x%48,y%24;col=np.float32([98,66,78])*(.72+.46*b[y,x])
            if v==0:col=col*.42
            elif v==1:col=col*1.25
            if u==0:col=col*.6
            c[y,x]=col
    for x0,y0,w,h in((6,28,34,17),(52,4,38,16),(50,76,30,17)):
        for y in range(y0,y0+h):
            for x in range(x0,x0+w):
                e=min(x-x0,x0+w-1-x,y-y0,y0+h-1-y);col=np.float32([172,150,132])*(.76+.3*b[y,x])
                if (x-x0)%8==4 and (y-y0)%8==4:col=np.float32([146,86,92])
                elif ((x-x0)%8-4)**2+((y-y0)%8-4)**2==1:col=np.float32([110,128,112])
                c[y,x]=col*(.62 if e==0 else 1)
    m=(b>.7);c[m]=c[m]*.55+np.float32([150,142,150])*.45
    return quant(np.clip(c,0,255),32)
def arm_wall():   # a rail of clothes, shoulder to shoulder
    P=[(132,62,58),(70,88,132),(196,180,150),(86,112,82),(74,60,84),(168,120,66),(112,112,124),(150,84,104)]
    c=np.zeros((N,N,3),np.float32);c[:]=(24,18,28);b=noise(N,6)
    for r in range(3):
        y0=32*r;x=0
        while x<N:
            w=min(int(rng.choice([10,12,14])),N-x)
            if N-x-w<8:w=N-x
            p=np.float32(P[rng.randint(len(P))])*(.8+.3*rng.rand());st=rng.rand()<.3
            for dx in range(w):
                t=abs((dx+.5)/w-.5)*2;top=y0+9+int(5*t**1.6)
                for y in range(top,y0+27):
                    k=.72+.46*np.cos((dx+.5)/w*6.28*1.5+1)**2;q=p*k*(.86+.24*b[y,x+dx])
                    if st and (y-y0)%6 in(1,2):q=q*.55+np.float32([210,196,170])*.45
                    if t<.09 and y>top+2:q=q*.6
                    if t>.86:q=q*.5
                    c[y,x+dx]=q
            c[y0+7:y0+10,x+w//2]=(170,170,180);x+=w
        for d,k in((5,.7),(6,1.3),(7,.9)):c[y0+d]=np.where((c[y0+d]>150).all(1)[:,None],c[y0+d],np.float32([150,104,64])*k)
        c[y0+27]=(70,46,50);c[y0+28]=(44,30,38)
    return quant(np.clip(c,0,255),40)
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={}
    t={'cas':[uri(cas_floor()),uri(cas_wall()),uri(beams((58,44,34),(112,80,52)))],'arm':[uri(arm_floor()),uri(arm_wall()),uri(beams((36,26,36),(84,54,54)))]}
    def ob(k,m,h,ht):a=D.rend(m,0,0,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    ob('tk_mesa',111,3,36);ob('tk_silla',112,3,25);ob('tk_tela',113,3,28);ob('tk_acor',114,3,24);ob('tk_botas',115,3,19);ob('tk_remo',116,3.4,36);ob('tk_azadon',117,3.4,36)
    ob('tk_marco0',118,3,21);ob('tk_marco1',119,3,21);ob('tk_vent',120,3,24);ob('tk_radio',121,3,20);ob('tk_ropero',122,3.2,42);ob('tk_foto',123,3,10)
    ob('arm0',113,3,24);ob('arm1',112,3,24);ob('arm2',122,3.2,34)
    for ch,m in(('K',122),('L',124),('E',122),('G',122)):a=D.rend(m,0,0,3.2,32);d['arm_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for key,m,h,ht,yaws in(('n6pol',25,3.0,46,(-.5,2.6,.9)),('n6she',26,2.9,54,(-.5,2.6,.9))):
        W[key]={}
        for dr,yw in zip('dul',yaws):
            fr=[]
            for i in range(4):
                p=os.path.join(D.T,'o');M=560;subprocess.check_call([X,str(m),str(20+i),str(M),str(M),p,'0','-.1',str(h/M)],env=dict(os.environ,FOEYAW=str(yw)));fr.append(np.fromfile(p,np.uint8).reshape(M,M,4))
            u=np.any([f[...,3]>0 for f in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;hw=max(M//2-x0,x1-M//2);k=ht/(y1-y0);L=[]
            for f in fr:
                f=f[y0:y1,M//2-hw:M//2+hw];q=NS.small(f[...,:3].astype(np.float32),f[...,3]>0,k);q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;ring=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[ring]=(24,24,40,255);L.append(uri(q))
            W[key][dr]=L
    js='/* made by tools/nam_tuk.py: the quiet house of Tukulpalayay, its room, the inside of its wardrobe and what walks in them */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w)})();\n'
    open(R+'/src/namtukdata.js','w').write(js);print('namtukdata',len(js)//1000,'KB')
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

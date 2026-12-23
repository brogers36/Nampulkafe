"""Ülkantulayay, second half (Dec 23): the house in Puel mapu -> src/nampuedata.js
  skin    bar  the wind cave      things  tools/namfoes/foes.c, 140 to 153      walks  n7kac, n7tra
Usage: python3 tools/nam_foes.py n7   (their battle art), then python3 tools/nam_pue.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
R=D.R;uri=D.uri;rng=np.random.RandomState(41);noise,quant=D.noise,D.quant;N=96
def bar_floor():   # sandstone the wind has combed: long low ripples, a few pebbles
    b=noise(N,20)*.6+noise(N,5)*.4;c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        for x in range(N):
            t=(y+3.2*np.sin(x/N*6.2832*2)+4*np.sin(x/N*6.2832+1))%12;col=np.float32([196,146,98])*(.82+.3*b[y,x])
            if t<1:col=col*.72
            elif t<2:col=col*1.14
            c[y,x]=col
    for _ in range(16):
        x,y=rng.randint(4,N-6),rng.randint(4,N-5);w=rng.randint(2,5);c[y:y+2,x:x+w]=(150,86,60);c[y,x:x+w]=(214,160,118);c[y+2,x:x+w]=(118,74,50)
    return quant(np.clip(c,0,255),26)
def bar_wall():   # the cliff in layers, red over cream over ochre, with holes the wind blows through
    pal=[(150,70,44),(182,92,58),(214,164,112),(196,136,84),(160,78,50),(222,182,130)];b=noise(N,9);c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        v=y%32
        for x in range(N):
            w=v+1.3*np.sin(x/N*6.2832*3)+.8*np.sin(x/N*6.2832*7+y//32);k=int(w//5)%6;f=w%5;col=np.float32(pal[k])*(.84+.3*b[y,x])
            if f<1:col=col*.74
            elif f<2:col=col*1.12
            if v<8:col=col*.8
            if v>=27:col=col*.6
            c[y,x]=col
    for r in range(3):
        for x0 in (10+r*9,44+r*5,74-r*6):
            y0=32*r+14
            for y in range(-4,5):
                for x in range(-3,4):
                    e=(x/3.2)**2+(y/4.4)**2
                    if e<1:c[y0+y,(x0+x)%N]=(46,24,30) if e<.6 else (96,48,38)
            c[y0+5,(x0-1)%N:(x0-1)%N+3]=(232,196,146)
    return quant(np.clip(c,0,255),28)
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={}
    t={'bar':[uri(bar_floor()),uri(bar_wall()),uri(quant(np.clip(np.float32([74,40,36])*(.6+.7*noise(N,16)[...,None]),0,255),16))]}
    def ob(k,m,h,ht):a=D.rend(m,0,0,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    ob('pu_telar',140,3,40);ob('pu_waka',141,3,30);ob('pu_kachu',142,3,22);ob('pu_mata',143,3,20);ob('pu_hoyo',144,3,12);ob('pu_alma',145,3.2,44);ob('pu_boca',146,3.2,52);ob('pu_guit',152,3.4,30);ob('pu_mate',153,3,18)
    ob('bar0',147,3,34);ob('bar1',148,3,26);ob('bar2',149,3,15)
    for ch,m in(('K',150),('L',151),('E',150),('G',150)):a=D.rend(m,0,0,3,28);d['bar_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for key,m,h,ht,yaws in(('n7kac',130,2.8,40,(0,3.14,.9)),('n7tra',131,2.8,46,(-.35,2.8,.9))):
        W[key]={}
        for dr,yw in zip('dul',yaws):
            fr=[]
            for i in range(4):
                p=os.path.join(D.T,'o');M=560;subprocess.check_call([X,str(m),str(20+i),str(M),str(M),p,'0','-.1',str(h/M)],env=dict(os.environ,FOEYAW=str(yw)));fr.append(np.fromfile(p,np.uint8).reshape(M,M,4))
            u=np.any([f[...,3]>0 for f in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;hw=max(M//2-x0,x1-M//2);k=ht/(y1-y0);L=[]
            for f in fr:
                f=f[y0:y1,M//2-hw:M//2+hw];q=NS.small(f[...,:3].astype(np.float32),f[...,3]>0,k);q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;ring=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[ring]=(24,24,40,255);L.append(uri(q))
            W[key][dr]=L
    js='/* made by tools/nam_pue.py: the house in Puel mapu, its work, the wind cave and what walks in it */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w)})();\n'
    open(R+'/src/nampuedata.js','w').write(js);print('nampuedata',len(js)//1000,'KB')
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

"""STAND-INS ONLY (Dec 23): the game uses Brandon's painted sheets now, tools/nam_chase_sheets.py. Running this overwrites them.
The chase of the final battle (Dec 23, Brandon: "we also need defeat animations"; "fight new and old enemies"), from Fütra Ngoymalchefe's own painted figure:
  1. how each of his first five forms comes undone: four frames, played by src/defseq.js when its page has been read
  2. five new creatures, each a piece of an oath that came loose from him
  python3 tools/nam_chase.py   -> src/namchdata.js, art/nam/foes/nz{0-4}_def.png and nh*.png      (after tools/nam_ngoy.py)"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nam_ngoy as Y
from nam_ngoy import *
HP=512*.955
def chunks(ex,seed,n=46):   # what the oath had put on him, broken in pieces
    m=ex[...,3]>0;ys,xs=np.where(m);rn=np.random.default_rng(seed)
    if len(ys)==0:return []
    i=rn.choice(len(ys),min(n,len(ys)),replace=False);lab=np.zeros((N,N),np.int32)-1;best=np.full(len(ys),1e9,np.float32);who=np.zeros(len(ys),np.int32)
    for k,j in enumerate(i):
        d=(ys-ys[j]).astype(np.float32)**2+(xs-xs[j]).astype(np.float32)**2;q=d<best;best[q]=d[q];who[q]=k
    out=[]
    for k in range(len(i)):
        s=who==k
        if s.sum()<40:continue
        y,x=ys[s],xs[s];p=np.zeros((y.max()-y.min()+1,x.max()-x.min()+1,4),np.float32);p[y-y.min(),x-x.min()]=ex[y,x];out.append((p,x.mean(),y.mean(),rn.uniform(-1,1),rn.uniform(0,1)))
    return out
def fly(o,cs,t,floor,spread=1.,drift=0,under=False):   # t 0 to 1: outward, and then down to the ground
    cx=OX+256
    for p,x,y,r,q in cs:
        dx=(x-cx)*(.30*t)*spread+r*46*t+drift*t*q*60;fy=y-60*t*(1-t)*4*(.4+q*.6)+(floor-y)*min(1,t**1.7*(1.1+.5*q));fy=min(fy,floor-6-q*10)
        put(o,rot(p,r*150*t) if t>.08 else p,min(N-30,max(30,x+dx)),fy,under)
def smoke(o,k,seed=2):   # he goes away the way fog goes away: sideways, from the edges in, with holes
    rn=np.random.default_rng(seed);nz=cv2.GaussianBlur(rn.random((N,N)).astype(np.float32),(0,0),13);nz=(nz-nz.min())/(nz.max()-nz.min());q=np.zeros_like(o)
    for y in range(N):
        s=int(k*(60+90*math.sin(y*.013+1.2))+k*16*math.sin(y*.07));q[y]=np.roll(o[y],s,0)
        if s>0:q[y,:s]=0
    q[...,3]*=nz>.18+k*.36;return q
def bend(o,d,sq):   # he doubles over
    return turn(o,d,256,470,0,0,1.) if sq==1 else sqz(turn(o,d,256,470),sq)
def sqz(o,s):
    M=np.float32([[1,0,0],[0,s,(OY+494)*(1-s)]]);p=o.copy();p[...,:3]*=p[...,3:];q=cv2.warpAffine(p.astype(np.float32),M,(N,N));q[...,:3]/=np.maximum(q[...,3:],1e-3);q[...,3]=q[...,3]>.5;return q
def shadow(o,h):   # what is under what he wears: his own figure, darker, the wound burning
    b=dark(fig(),h);wound(b,True);return b
def defeat(k):
    rest=make(k,0);b=dark(fig());bw=b.copy();wound(bw,False);fl=OY+494
    if k==1:   # the two halves turn, see each other, and close
        out=[]
        for a,gap in((13,26),(7,11)):
            o=np.zeros((N,N,4),np.float32)
            for sx in(-1,1):lay(o,turn(b,-sx*a,256,430,sx*gap,0))
            for i,(x,y) in enumerate(((50,196),(44,232),(40,268),(34,300))):tendril(o,(OX+256-x*a/13,OY+y),(OX+256+x*a/13,OY+y+3),14 if a>9 else 4,i,4)
            out.append(o)
        c=shadow(0,.9);L=np.zeros((N,N),np.uint8);cv2.polylines(L,[np.int32([(x+OX,y+OY) for x,y in WOUND])],False,255,5);gl=cv2.GaussianBlur(L.astype(np.float32),(0,0),22)/255*4;m=c[...,3]>0;c[m,:3]=np.minimum(255,c[m,:3]+gl[m][:,None]*np.float32((255,120,70)));c[(L>0)&m,:3]=(255,240,200);out.append(bend(c,5,.96))
        q=smoke(bend(shadow(0,.74),9,.86),.8);out.append(q);return rest,out
    if k==4:   # the cloth comes away, all of it, from the top down; under it there is somebody
        out=[]
        for t in(.0,.42,.95):
            under=shadow(0,.8);o=under.copy();cut=OY+(40+t*430);sl=(XX*.35-90)*(1-t);mm=(YY+OY-sl)>cut
            keep=rest.copy();keep[~mm]=0;lay(o,keep)
            if t:   # the part that has come off hangs in the air, folded, and falls
                f=rest.copy();f[mm]=0;f=turn(f,-24*t-8,256,240,-70*t-20,130*t+20,.92);L0=lum(f);g=f.copy();ramp(g,(f[...,3]>0),SHEET,.7,False,L0);z=g.copy();z[(np.sin(XX*.05+YY*.11)>.72+.2*(1-t))]=0;tmp=np.zeros_like(o);lay(tmp,z);lay(tmp,o) if t<.6 else None;o=tmp if t<.6 else (lay(o,sqz(z,.45)) or o)
            for x,y,L in((-60,300,90),(52,310,80),(-24,360,70),(30,372,64)):drip(o,OX+256+x,OY+y+t*40,L+60*t,4)
            out.append(o)
        q=smoke(bend(shadow(0,.7),7,.88),.8);out.append(q);return rest,out
    ex=rest.copy();same=(np.abs(rest[...,:3]-bw[...,:3]).sum(-1)<60)&(bw[...,3]>0);ex[same]=0;cs=chunks(ex,3+k,70 if k==2 else 52);out=[]
    o=rest.copy();rn=np.random.default_rng(8);LL=np.zeros((N,N),np.uint8)   # the first crack
    for _ in range(9):
        x,y=OX+256+rn.uniform(-30,30),OY+rn.uniform(90,260);a=rn.uniform(0,6.28);pt=[(x,y)]
        for _j in range(9):a+=rn.uniform(-.7,.7);x+=math.cos(a)*30;y+=math.sin(a)*30;pt.append((x,y))
        cv2.polylines(LL,[np.int32(pt)],False,1,2)
    s=(LL>0)&(o[...,3]>0);h=cv2.dilate(s.astype(np.uint8),np.ones((5,5)))>0;o[h&(o[...,3]>0),:3]=o[h&(o[...,3]>0),:3]*.4+np.float32({0:(190,230,255),2:(255,150,50),3:(255,70,40)}[k])*.6;o[s,:3]=(255,255,255) if k==0 else (255,236,180);out.append(o)
    for t,d,h,sq in((.40,4,.86,1),(.86,8,.8,.93)):
        o=np.zeros((N,N,4),np.float32);fly(o,cs[::2],t,fl,1.2);lay(o,bend(shadow(0,h),d,sq));fly(o,cs[1::2],t,fl,1.2);out.append(o)
    o=np.zeros((N,N,4),np.float32);lay(o,smoke(bend(shadow(0,.7),10,.86),.8));fly(o,cs[::3],1.,fl,1.3);out.append(o);return rest,out
# ---------- the five new ones ----------
def foe(k,f):
    """0 Trangliñ ül, a song that froze   1 Wüda dungu, a talk torn in two   2 Lüf chillka, a burnt book that flies   3 Wemü küwü, hands that drive out   4 Ngelay ange, a face that is not there.  f: 0-2 moving, 3 the blow"""
    o=np.zeros((N,N,4),np.float32);c=N//2;rng=np.random.default_rng(6);w=(0,1,-1,2)[f]
    if k==0:
        for sx in(-1,1):
            for a,L in((58,150),(28,170)):A=sx*(a+w*7*(1 if a>40 else -1));t=math.radians(A);limb(o,c+sx*36+math.sin(t)*40,c+70+math.cos(t)*30,L,A,sx<0,1.,BICE)
        for i in range(16):a=-1.75+i*3.5/15+math.sin(i*5)*.07;shard(o,c+math.sin(a)*34,c+46-math.cos(a)*30,(118 if i%2 else 172)*(1+.05*w*math.sin(i)),17 if i%2 else 22,a)
        for i in range(9):a=-1.2+i*.3;shard(o,c+math.sin(a)*20,c+70,64+(i%3)*14,18,a,False)
        mo=1+(.5 if f==3 else .12*w);ell(o,c,c+58,36,30*mo+4,(6,10,26));ell(o,c,c+59,31,25*mo+4,(2,2,8))
        for i in range(5):x=-24+i*12;shard(o,c+x,c+34-abs(x)*-.2,20+(i%2)*10,5,math.pi,False);shard(o,c+x,c+86-abs(x)*.25,14+(i%2)*8,5,0,False)
        for sx in(-1,1):ell(o,c+sx*30,c+8,8,5,(4,8,20));ell(o,c+sx*30,c+8,4,3,(255,120,80))
    elif k==1:
        import copy;T=slab();h,wd=T.shape[:2];L,R_=T[:,:wd//2+8].copy(),T[:,wd//2-8:].copy()
        for sx in(-1,1):A=sx*(74+w*8);t=math.radians(A);limb(o,c+sx*96+math.sin(t)*40,c+20+math.cos(t)*40,170,A,sx<0,1.);sleeve(o,c+sx*78,c+10,70,A,18)
        for sx in(-1,1):limb(o,c+sx*(64+w*4*sx),c+128,150,sx*(12+w*6*sx),sx<0,.9)
        g=30+(16 if f==3 else 4*w);k_=2.1
        for sx,p in((-1,L),(1,R_)):q=scale(p,int(p.shape[0]*k_));put(o,rot(q,-sx*(9+w)),c+sx*(g+62),c+10)
        for i in range(6):tendril(o,(c-g-20,c-70+i*30),(c+g+20,c-64+i*28),14 if i%2 else -10,i,4)
        for sx in(-1,1):
            x,y=c+sx*(g+62),c-14;ell(o,x,y,20,11,(8,4,10));ell(o,x+sx*7,y,7,7,(255,120,60));ell(o,x+sx*8,y,3,3,(40,6,10))   # each eye looks away from the other
    elif k==2:
        up=(0,-10,12,-16)[f]
        for sx in(-1,1):
            for row,(n,ln,wd) in enumerate(((7,200,42),(6,140,36))):
                for i in range(n):
                    t=i/(n-1);a=math.radians(66+t*84+up*1.6*(1-t*.4));q=feather(wd,int(ln*(1-.42*t)),rng,True);r=64+ln*.42*(1-.42*t);put(o,rot(q,sx*(180-math.degrees(a))),c+sx*math.sin(a)*r,c-math.cos(a)*r+up)
        pg=T_['page'];put(o,rot(scale(pg,190),8+w*2),c+16,c+40+up);put(o,rot(scale(T_['page2'],200),-7+w*2),c-12,c+36+up)
        for i in range(4):q=feather(30,90-i*12,rng,True);put(o,rot(q,(i-1.5)*16),c+(i-1.5)*24,c+150+up)
        for sx in(-1,1):ell(o,c+sx*27-4,c+6+up,16,11,(4,2,8));ell(o,c+sx*27-4,c+6+up,6,6,(255,150,50));ell(o,c+sx*27-4,c+6+up,3,3,(255,240,190))
        for x,L in((-30,70),(24,92)):drip(o,c+x-4,c+14+up,L,4,((2,2,8),(18,16,44),(92,86,168)))
    elif k==3:
        for i,(x,a,L) in enumerate(((-70,-30,220),(-26,-9,236),(30,11,232),(74,32,214))):s=w*9*(1 if i%2 else -1);limb(o,c+x*.55+math.sin(math.radians(a+s))*90,c+26+math.cos(math.radians(a+s))*60,L*.8,a+s,x<0,.86)
        for sx in(-1,1):
            for a,L in((104,210),(140,190)):A=sx*(a+w*7+(14 if f==3 else 0));t=math.radians(A);limb(o,c+sx*26+math.sin(t)*70,c-10+math.cos(t)*70,L,A,sx<0,1.);sleeve(o,c+sx*20,c-10,96,A,22)
        A=178+w*5;t=math.radians(A);limb(o,c+math.sin(t)*70,c-20+math.cos(t)*70,220,A,False,1.);sleeve(o,c,c-24,100,A,24)
        q=np.zeros_like(o);crown(q,c,c+6,56,w*8,((200,240),),spk=10);lay(o,q);ell(o,c,c+6,42,40,(12,8,18))
        for r,cl in((22,(90,10,18)),(14,(200,30,26)),(7,(255,190,120))):ell(o,c,c+6,r,r*1.3,cl)
    else:
        yy=np.arange(N);rows=[]
        for y in range(c-10,c+230):
            t=(y-c+10)/240;hw=(96+34*math.sin(t*3))*(1-t**1.7*.75)+8*math.sin(y*.13);sh=math.sin(y*.024+w*.9)*22*t;a,b_=int(c+sh-hw),int(c+sh+hw);xs=np.arange(a,b_);v=.62-.26*((xs-c-sh)/hw)**2-.3*t+.13*np.sin((xs-c)*.09+y*.018)+.05*np.sin((xs-c)*.21);v=np.floor(np.clip(v,0,1)*8)/8;P=[(6,8,18),(44,50,78),(112,118,148),(176,182,206),(226,230,242)];o[y,a:b_,:3]=np.dstack([np.interp(v,np.linspace(0,1,5),[q[i] for q in P]) for i in range(3)])[0];o[y,a:b_,3]=1;o[y,a:a+3,:3]=o[y,b_-3:b_,:3]=(8,10,20)
        cut=(YY+OY>c+150+34*np.sin(XX*.07)+18*np.sin(XX*.19));o[cut]=0
        for sx in(-1,1):A=sx*(38+w*9+(30 if f==3 else 0));t=math.radians(A);limb(o,c+sx*84+math.sin(t)*50,c+60+math.cos(t)*50,170,A,sx<0,1.,[(8,14,20),(40,58,66),(110,132,136),(190,206,204)])
        q=np.zeros_like(o);shroud(q,c,c-50,84,112+(10 if f==3 else 0));e=cv2.dilate((q[...,3]>0).astype(np.uint8),np.ones((5,5)))>0;o[e]=(8,10,20,1);lay(o,q)
        for x,L in((-50,120),(-24,170),(6,130),(34,190),(58,110)):drip(o,c+x,c-30+abs(x)*.5,L+w*6,5)
    if f==3 and k!=1:o=np.roll(o,-14,1)
    o[...,3]=o[...,3]>0;return o
T_={}
def slab():return T_['slab']
FO=[('nhtra',78,0),('nhwud',78,0),('nhlüf'.replace('ü','u'),72,1),('nhwem',88,0),('nhang',84,1)]
if __name__=='__main__':
    for k in('page','page2','slab'):
        im=cv2.imread(R+f'/art/nam/sheets/ngoy/t_{k}.png')[...,::-1].astype(np.float32);al=~((im[...,1]>200)&(im[...,0]<90)&(im[...,2]<90));T_[k]=crop(np.dstack([im,al]))
    def cvt(x,kk,n):y=np.dstack([np.clip(x[...,:3],0,255),x[...,3]*255]);return G['finish'](*G['shrink'](y,kk),n)
    def ref(fs,p):   # a strip on green, for the prompts
        h=max(a.shape[0] for a in fs)+40;q=np.full((h,sum(a.shape[1]+40 for a in fs),3),(0,255,0),np.uint8);x=20
        for a in fs:m=a[...,3]>0;v=q[h-20-a.shape[0]:h-20,x:x+a.shape[1]];v[m]=np.clip(a[m][:,:3],0,255);x+=a.shape[1]+40
        cv2.imwrite(p,q[...,::-1])
    D={};E={'en':{},'idl':{},'mp':{},'sz':{},'en2':{},'idl2':{},'wk':{}};K1,K2=158/HP,316/HP
    for k in range(5):
        rs=[make(k,f) for f in range(3)];u=np.any([x[...,3]>0 for x in rs],axis=0);ys,xs=np.where(u);c=OX+256;hw=max(c-xs.min(),xs.max()+1-c);bx,by=c-hw,ys.min();bot=ys.max()+1;H0=round((bot-by)*K1);_,fr=defeat(k);D['nz%d'%k]=[];cs=[]
        for a in fr:
            ys,xs=np.where(a[...,3]>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),min(ys.max()+1,bot+4);q=a[y0:y1,x0:x1];cs.append(q);D['nz%d'%k].append([uri(cvt(q,K1,44)),3+round((x0-bx)*K1),3+round((y0-by)*K1),uri(cvt(q,K2,64))])
        ref(cs,R+f'/art/nam/foes/nz{k}_def.png');print('def',k,[len(z[3])//1000 for z in D['nz%d'%k]])
    for k,(t,bs,fl_) in enumerate(FO):
        fr=[foe(k,f) for f in range(4)];u=np.any([x[...,3]>0 for x in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;c=[a[y0:y1,x0:x1] for a in fr];s=bs/(y1-y0)
        o1=[cvt(a,s,36) for a in c];o2=[cvt(a,2*s,56) for a in c];E['en'][t]=uri(o1[0]);E['idl'][t]=[uri(a) for a in o1];E['en2'][t]=uri(o2[0]);E['idl2'][t]=[uri(a) for a in o2];E['mp'][t]=uri(cvt(c[0],82/(y1-y0),36));H,W=o1[0].shape[:2];E['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H}
        wh=2*(36 if k in(2,) else 42);E['wk'][t]=[uri(cvt(c[i],wh/(y1-y0),32)) for i in(0,1,0,2)];ref(c,R+f'/art/nam/foes/{t}.png');print(t,W,H)
    js='''/* made by tools/nam_chase.py from his own painted figure: how his first five forms come undone, and the five new creatures of the chase */
(function(){const D='''+json.dumps(D)+''',E='''+json.dumps(E)+''';
if(typeof DSEQ!=='undefined')for(const t in D){DSEQ[t]=[];D[t].forEach(([u,dx,dy,u2],k)=>{const im=new Image(),i2=new Image();i2.src=u2;im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;im.onload=()=>{DSEQ[t][k]={im,dx,dy}};im.src=u})}
if(typeof GEMI==='undefined')return;let n=0,done=0;const ld=(u,set)=>{n++;const i=new Image();i.onload=()=>{set(i);if(++done===n&&typeof gemFlush==='function')gemFlush()};i.src=u};
for(const k in E.en){GEMD.sz[k]=E.sz[k];ld(E.en[k],i=>GEMI.en[k]=i);ld(E.mp[k],i=>{GEMI.mp[k]=i;GEMI.mm[k]=i});GEMI.idl[k]=[];E.idl[k].forEach((u,j)=>ld(u,i=>GEMI.idl[k][j]=i));ld(E.en2[k],i=>GEMI2.en[k]=i);GEMI2.idl[k]=[];E.idl2[k].forEach((u,j)=>ld(u,i=>GEMI2.idl[k][j]=i))}
if(typeof NMW3!=='undefined')for(const k in E.wk)NMW3[k]={d:E.wk[k],l:E.wk[k],u:E.wk[k]}})();
'''
    open(R+'/src/namchdata.js','w',encoding='utf-8').write(js);print('namchdata',len(js)//1000,'KB')

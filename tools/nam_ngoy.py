# STAND-INS ONLY (Dec 23): the game uses Brandon's painted sheets now, tools/nam_chase_sheets.py. Running this overwrites them.
"""Fütra Ngoymalchefe in the five oaths of the final battle, from HIS OWN painted figure (Kuyfi Mapu's opening film, art/nam/sheets/ngoy/base.png):
the black-violet ragged mantle, the thick ringed curled horns, the bony claws and the tail of smoke never change; each oath only puts something on him.
  python3 tools/nam_ngoy.py      -> src/namfoe.js (nz5, the last form; nz0 to nz4 were its first five, painted since), art/nam/foes/nz*.png   (run it after any run of nam_foes.py)"""
import os,json,numpy as np,cv2,math,sys
sys.argv=sys.argv[:1]+['none']   # nam_foes is only imported for its helpers, by text
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=R+'/art/nam/sheets/'
src=open(R+'/tools/nam_foes.py',encoding='utf-8').read();G={'np':np,'cv2':cv2,'json':json,'os':os,'OUT':(46,26,24)};import base64;G['base64']=base64
exec(src[src.index('def shrink'):src.index('OLD=open')],G);uri=G['uri']
N=960;OX=224;OY=190   # the working canvas; his figure is 512 x 512 on it
def big(p):
    a=cv2.imread(p)[...,::-1].astype(np.float32);return a
def fig():
    a=big(S+'ngoy/base.png');r,g,b=a[...,0],a[...,1],a[...,2];bg=g-np.maximum(r,b)>50;m=(~bg).astype(np.float32);a[...,1]=np.minimum(g,np.maximum(r,b)*.9)
    al=cv2.resize(m,(512,512),interpolation=cv2.INTER_AREA);c=cv2.resize(a*m[...,None],(512,512),interpolation=cv2.INTER_AREA)/np.maximum(al,1e-3)[...,None]
    o=np.zeros((N,N,4),np.float32);o[OY:OY+512,OX:OX+512,:3]=c;o[OY:OY+512,OX:OX+512,3]=al>.5;return o
def cell(sh,nx,ny,i,j):   # one painted thing of his sheets, cut out
    q=big(S+sh);H,W=q.shape[:2];r,g,b=q[...,0],q[...,1],q[...,2];m=np.minimum(r,b)-g;al=~((m>90)&(np.minimum(r,b)>110));e=np.clip(m,0,None)*(cv2.dilate((~al).astype(np.uint8),np.ones((5,5)))>0);q[...,0]-=e;q[...,2]-=e
    n,lab,st,ce=cv2.connectedComponentsWithStats(al.astype(np.uint8));t=max((t for t in range(1,n) if W*i/nx<ce[t][0]<W*(i+1)/nx and H*j/ny<ce[t][1]<H*(j+1)/ny),key=lambda t:st[t,4]);k=lab==t;ys,xs=np.where(k);o=np.dstack([q,k.astype(np.float32)]);return o[ys.min():ys.max()+1,xs.min():xs.max()+1]
def scale(a,h):
    h=max(2,int(round(h)));k=h/a.shape[0];w=max(1,round(a.shape[1]*k));al=cv2.resize(a[...,3],(w,h),interpolation=cv2.INTER_AREA);c=cv2.resize(a[...,:3]*a[...,3:],(w,h),interpolation=cv2.INTER_AREA)/np.maximum(al,1e-3)[...,None];return np.dstack([c,al>.45])
def rot(a,d):
    h,w=a.shape[:2];s=int(math.hypot(h,w))+4;M=cv2.getRotationMatrix2D((w/2,h/2),d,1);M[0,2]+=s/2-w/2;M[1,2]+=s/2-h/2;p=a.copy();p[...,:3]*=p[...,3:];q=cv2.warpAffine(p.astype(np.float32),M,(s,s),flags=cv2.INTER_LINEAR);q[...,:3]/=np.maximum(q[...,3:],1e-3);q[...,3]=q[...,3]>.5;return q
def put(o,a,x,y,under=False,k=1):   # centred at x, y
    h,w=a.shape[:2];x0,y0=int(x-w/2),int(y-h/2);X0,Y0,X1,Y1=max(0,x0),max(0,y0),min(N,x0+w),min(N,y0+h);s=a[Y0-y0:Y1-y0,X0-x0:X1-x0];d=o[Y0:Y1,X0:X1];m=s[...,3]>0
    if under:m&=d[...,3]==0
    d[m]=np.concatenate([s[m][:,:3]*k,np.ones((m.sum(),1))],1)
def poly(o,p,c,under=False,ol=(20,16,34)):
    for t,col in ((3,ol),(0,c)):
        m=np.zeros((N,N),np.uint8);q=np.int32(p);cv2.fillPoly(m,[q],1)
        if t:cv2.polylines(m,[q],True,1,t)
        m=m>0
        if under:m&=(o[...,3]==0)|(o[...,3]==2)
        o[m]=(*col,2 if under else 1)
def ell(o,cx,cy,rx,ry,c,a=0):
    m=np.zeros((N,N),np.uint8);cv2.ellipse(m,(int(cx),int(cy)),(int(rx),int(ry)),a,0,360,1,-1);o[m>0]=(*c,1)
def icicle(o,x,y,L,w,ang,under=True):
    ux,uy=math.sin(ang),-math.cos(ang);px,py=-uy,ux;t=(x+ux*L,y+uy*L);a=(x-px*w,y-py*w);b=(x+px*w,y+py*w);poly(o,[a,t,b],(126,186,226),under);m=lambda s:(x+px*w*s,y+py*w*s)
    poly(o,[m(-.7),(x+ux*L*.86,y+uy*L*.86),m(-.1)],(224,244,252),under,(224,244,252));
def lum(o):return o[...,0]*.35+o[...,1]*.45+o[...,2]*.2
def ramp(o,m,cols,g=1.,soft=False,L0=None):   # the same drawing in other colours: his folds and rings stay
    w=cv2.GaussianBlur((m.astype(np.float32)),(0,0),5) if soft else m.astype(np.float32)
    if soft:w=np.clip((w-.5)*2.4+.5,0,1)*(o[...,3]>0);w=np.where(o[...,3]>0,w,0)
    l=np.clip((lum(o) if L0 is None else L0)/118.,0,1)**g;xs=np.linspace(0,1,len(cols));c=np.dstack([np.interp(l,xs,[q[i] for q in cols]) for i in range(3)]);o[...,:3]=o[...,:3]*(1-w[...,None])+c*w[...,None]
ICE=[(14,20,44),(40,84,140),(112,176,220),(206,238,250),(246,253,255)];SHEET=[(48,46,78),(112,112,146),(178,180,204),(228,230,242),(252,252,255)];SEA=[(4,24,34),(8,62,70),(30,120,112),(120,200,176),(236,250,244)];LEA=[(22,12,14),(70,40,28),(126,78,46),(178,122,72),(220,170,110)]
YY,XX=np.mgrid[0:N,0:N].astype(np.float32);XX-=OX;YY-=OY   # his own 512 grid
WOUND=[(256,186),(247,204),(262,222),(249,246),(264,268),(252,292),(262,318),(256,340)];SIDE=[((262,222),(284,214),(294,220)),((249,246),(226,240),(214,250)),((264,268),(286,276),(296,270)),((252,292),(234,302),(226,298))]
def wound(o,b):   # the old wound of the end of Kewün Newen
    k=o[...,3]>0;L=np.zeros((N,N),np.uint8)
    for p in [WOUND]+list(SIDE):cv2.polylines(L,[np.int32([(x+OX,y+OY) for x,y in p])],False,255,3 if p is WOUND else 2)
    gl=cv2.GaussianBlur(L.astype(np.float32),(0,0),9)/255*(1.5+b);q=np.floor(np.clip(gl*3,0,1)*4)/4
    o[...,:3]=np.where(k[...,None],np.minimum(255,o[...,:3]+q[...,None]*np.float32((120,14,20))),o[...,:3]);m=(L>0)&k;o[m,:3]=(255,70+30*b,50);C=np.zeros((N,N),np.uint8);cv2.polylines(C,[np.int32([(x+OX,y+OY) for x,y in WOUND])],False,255,1);o[(C>0)&k,:3]=(255,214,170)
HORN=((YY<76)&(np.abs(XX-256)>22+np.maximum(0,YY-50)*.62))
def screen(sz):
    a=np.zeros((sz,int(sz*1.25),4),np.float32);h,w=a.shape[:2];a[...]=(26,24,40,1);a[2:-2,2:-2,:3]=(232,234,242);a[5:-5,5:-5,:3]=(250,252,255);a[h-5:h-2,2:-2,:3]=(176,180,204);e=max(2,sz//9)
    for x in(.32,.68):a[int(h*.34):int(h*.34)+e,int(w*x)-e//2:int(w*x)-e//2+e,:3]=(40,52,96)
    a[int(h*.64):int(h*.64)+max(2,e//2+1),int(w*.3):int(w*.7),:3]=(40,52,96);return a
def frame(sz,k):
    a=np.zeros((int(sz*1.2),sz,4),np.float32);h,w=a.shape[:2];t=max(5,sz//7);a[...]=(30,18,18,1);a[2:-2,2:-2,:3]=(136,86,48);a[2:4,2:-2,:3]=(206,150,86);a[2:-2,2:4,:3]=(190,132,74);a[t:-t,t:-t,:3]=(38,24,24);a[t+2:-t-2,t+2:-t-2,:3]=(206,196,176);m=np.zeros((h,w),np.uint8);cv2.ellipse(m,(w//2,int(h*.43)),(int(w*.13),int(h*.13)),0,0,360,1,-1);cv2.ellipse(m,(w//2,int(h*.86)),(int(w*.25),int(h*.27)),0,180,360,1,-1);m[-t-2:]=0;a[m>0,:3]=(120,116,122);return rot(a,k)
def wheel(o,cx,cy,r,turn):
    m=lambda q:np.hypot(XX+OX-cx,YY+OY-cy)<q
    for i in range(8):
        a=turn+i*math.pi/4;ux,uy=math.cos(a),math.sin(a);px,py=-uy*5,ux*5;p=[(cx+px,cy+py),(cx+ux*(r+34)+px,cy+uy*(r+34)+py),(cx+ux*(r+34)-px,cy+uy*(r+34)-py),(cx-px,cy-py)];red=i==5
        poly(o,p,(196,52,44) if red else (128,78,42));p2=[(p[0][0],p[0][1]),(p[1][0],p[1][1]),(p[1][0]-px*.6,p[1][1]-py*.6),(p[0][0]-px*.6,p[0][1]-py*.6)];q=np.zeros((N,N),np.uint8);cv2.fillPoly(q,[np.int32(p2)],1);o[q>0,:3]=(236,104,84) if red else (178,118,64);ex,ey=cx+ux*(r+32),cy+uy*(r+32);ell(o,ex,ey,9,9,(20,14,22));ell(o,ex,ey,7,7,(150,94,50));ell(o,ex-2,ey-2,3,3,(212,154,90))
    d=np.hypot(XX+OX-cx,YY+OY-cy)
    for a,b,c in((r-11,r+13,(24,14,20)),(r-9,r+11,(122,72,38)),(r-6,r+8,(160,100,54)),(r+4,r+8,(214,160,84)),(r-2,r+1,(232,186,82))):o[(d>a)&(d<b)]=(*c,1)
def sign(a,tint):
    a=a.copy();h=a.shape[0];w=a.shape[1];l=np.clip(lum(a)/150,0,1.35)[...,None];top=a[...,3]>0;a[top,:3]=(l*np.float32(tint))[top];return a
BICE=[(4,6,16),(18,34,62),(58,100,142),(140,190,216),(226,246,252)]
def dark(b,k=.86):b=b.copy();b[...,:3]*=k;return b
def lay(o,b):m=b[...,3]>0;o[m]=b[m]
def turn(a,d,cx,cy,dx=0,dy=0,sc=1.):   # the whole canvas turned about a point of his grid
    M=cv2.getRotationMatrix2D((OX+cx,OY+cy),d,sc);M[0,2]+=dx;M[1,2]+=dy;p=a.copy();p[...,:3]*=p[...,3:];q=cv2.warpAffine(p.astype(np.float32),M,(N,N),flags=cv2.INTER_LINEAR);q[...,:3]/=np.maximum(q[...,3:],1e-3);q[...,3]=q[...,3]>.5;return q
def shard(o,x,y,L,w,ang,under=True):
    ux,uy=math.sin(ang),-math.cos(ang);px,py=-uy,ux;m=lambda s,l:(x+px*w*s+ux*l,y+py*w*s+uy*l)
    poly(o,[m(0,-w*1.1),m(-1,w*.3),m(-.7,L*.5),m(0,L),m(.8,L*.42),m(1,w*.2)],(24,46,80),under,(6,6,18));poly(o,[m(-.1,-w*.8),m(-.75,w*.4),m(-.5,L*.5),m(0,L*.95),m(-.05,L*.3)],(92,142,180),under,(92,142,180));poly(o,[m(-.66,L*.12),m(-.5,L*.5),m(-.06,L*.9),m(-.36,L*.4)],(206,234,246),under,(206,234,246))
_A=[None]
def arm():   # his own bony arm, cut from the painting: elbow at the top, claws down
    if _A[0] is None:
        b=fig();ax=XX-256;m=(YY>238)&(YY<366)&(ax>84+np.maximum(0,274-YY)*.4)&(b[...,3]>0);n,lab,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));t=1+int(np.argmax(st[1:,4]));a=b.copy();a[...,3]=lab==t;ys,xs=np.where(lab==t);_A[0]=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    return _A[0]
def limb(o,x,y,L,ang,fl=False,k=.8,cols=None):   # an arm that hangs from x, y; ang 0 is down, + to the right
    a=arm();a=a[:,::-1] if fl else a;s=scale(a,L).copy()
    if cols:l=np.clip(lum(s)/118.,0,1);q=np.linspace(0,1,len(cols));s[...,:3]=np.dstack([np.interp(l,q,[c[i] for c in cols]) for i in range(3)])
    r=rot(s,ang);t=math.radians(ang);put(o,r,x+math.sin(t)*L/2,y+math.cos(t)*L/2,False,k)
def sleeve(o,x,y,L,ang,w=17):   # a rag of his mantle around the upper arm
    t=math.radians(ang);ux,uy=math.sin(t),math.cos(t);px,py=uy,-ux;m=lambda a,l:(x+px*a+ux*l,y+py*a+uy*l)
    poly(o,[m(-w*.6,-8),m(w*.6,-8),m(w,L*.5),m(w*1.2,L*.95),m(w*.55,L*.72),m(w*.2,L*1.08),m(-w*.3,L*.74),m(-w*.8,L),m(-w,L*.5)],(40,26,46),False,(10,6,16));poly(o,[m(-w*.4,-4),m(w*.1,-4),m(w*.1,L*.6),m(-w*.3,L*.7),m(-w*.7,L*.55)],(66,46,70),False,(66,46,70))
def feather(w,h,rng,hot):   # a page burnt to a feather: brown at the root, black and torn at the point, its edge still alight
    S=np.zeros((h,w,4),np.float32);yy=np.arange(h)/h;half=(w/2-1)*np.clip(np.minimum(.35+yy*3,1.02-np.clip(yy-.45,0,1)**1.6*2.1),0,1);jl=half-np.abs(rng.normal(0,1.5,h));jr=half-np.abs(rng.normal(0,1.5,h))
    for q in range(3):y=int(rng.uniform(.45,.92)*h);n=int(rng.integers(3,7));(jl if q%2 else jr)[y:y+n]*=.55
    for y in range(h):
        a,b=int(w/2-jl[y]),int(w/2+jr[y])
        if b-a<1:continue
        t=yy[y];c=np.float32((104,84,68))*(1-t)**1.5+np.float32((22,15,20));S[y,a:b]=(*c,1);S[y,a:(a+b)//2,:3]*=1.22
        if y%5==2 and t<.7:S[y,a+3:b-3,:3]*=.6
        S[y,a,:3]=S[y,b-1,:3]=(6,4,8)
        if t>.42:
            for e,k in((a,1),(b-1,-1)):
                if rng.random()<.72:S[y,e,:3]=(255,150,50) if rng.random()<.5 else (226,70,22);S[y,min(w-1,max(0,e+k)),:3]=(120,34,20)
    S[:, w//2,:3]*=.7;return S
def wings(o,cx,cy,R,rng,d,n=10):   # three rows on each side, the longest behind
    for row,(r0,ln,w,m) in enumerate(((R*.62,R*.74,40,n),(R*.42,R*.56,36,n-2),(R*.24,R*.4,30,n-4))):
        for sx in(-1,1):
            for i in range(m-1,-1,-1):
                t=i/(m-1);a=44+t*92+row*4+(d*.7 if row%2 else -d*.7);rad=math.radians(a);L=int(ln*1.12*(1-.46*t**1.3));q=feather(w,max(24,L),rng,True);rr=r0*(1-.2*t)+L*.32
                put(o,rot(q,sx*(180-a)),cx+sx*math.sin(rad)*rr,cy-math.cos(rad)*rr)
def crown(o,cx,cy,r,turn_,gaps,col=((12,10,16),(48,42,56),(92,84,100),(150,140,156)),spk=16):   # a great ring of black iron, broken
    d=np.hypot(XX+OX-cx,YY+OY-cy);an=(np.degrees(np.arctan2(YY+OY-cy,XX+OX-cx))+turn_)%360;ok=np.ones((N,N),bool)
    for a,b in gaps:ok&=~((an>a+3*np.sin(d*.9))&(an<b+3*np.sin(d*.7)))
    for i in range(spk):
        a=i*360/spk;
        if any(g0-4<a<g1+4 for g0,g1 in gaps):continue
        t=math.radians(a-turn_);ux,uy=math.cos(t),math.sin(t);px,py=-uy,ux;L=34 if i%2 else 20;b=(cx+ux*(r+7),cy+uy*(r+7));poly(o,[(b[0]+px*7,b[1]+py*7),(b[0]+ux*L,b[1]+uy*L),(b[0]-px*7,b[1]-py*7)],col[1],False,col[0]);poly(o,[(b[0]+px*3,b[1]+py*3),(b[0]+ux*L*.8,b[1]+uy*L*.8),(b[0],b[1])],col[2],False,col[2])
    for a,b,c in((r-13,r+14,col[0]),(r-10,r+11,col[1]),(r-10,r-6,col[2]),(r+3,r+7,col[2]),(r+5,r+6,col[3])):o[(d>a)&(d<b)&ok]=(*c,1)
    rn=np.random.default_rng(5)
    for i in range(46):
        t=rn.random()*6.283;q=r+rn.uniform(-9,9);x,y=cx+math.cos(t)*q,cy+math.sin(t)*q
        if ok[int(y)%N,int(x)%N]:ell(o,x,y,rn.uniform(1,4),1,(24,18,26))
def drip(o,x,y,L,w=2,c=((4,14,20),(20,62,70),(120,190,190))):   # black water running down
    for j in range(int(L)):
        t=j/L;xx=x+math.sin(j*.16+x)*1.4;h=w*(.35+.5*t);y_=int(y+j);a,b=int(xx-h-1),int(xx+h+2);o[y_,a:b]=(*c[0],1);o[y_,int(xx-h):int(xx+h+1)]=(*(c[1] if t<.75 else (30,86,92)),1)
    ell(o,x,y+L,w+1,w+2,c[0]);ell(o,x,y+L,w,w+1,c[1]);ell(o,x-1,y+L-1,1,1,c[2])
def tendril(o,p,q,sag,seed,w=3):
    t=np.linspace(0,1,14);rn=np.random.default_rng(seed);pts=[(p[0]+(q[0]-p[0])*a,p[1]+(q[1]-p[1])*a+math.sin(a*math.pi)*sag+rn.uniform(-3,3)) for a in t]
    for z,c in((w+3,(26,4,10)),(w,(150,16,22)),(max(1,w-2),(255,88,58))):
        L=np.zeros((N,N),np.uint8);cv2.polylines(L,[np.int32(pts)],False,1,z);o[L>0]=(*c,1)
def shroud(o,cx,cy,rx=33,ry=45):   # wet cloth sucked against a face that is not there
    x=(XX+OX-cx)/rx;y=(YY+OY-cy)/ry;m=(np.abs(x)**2.1+np.abs(y)**2.1*(1+.55*np.clip(y,0,1)))<1;v=.70-.30*np.clip(x,-.2,1)-.34*np.clip(-y-.45,0,1)-.25*np.clip(y-.55,0,1)
    for px,py,sx,sy,k in((-.40,-.12,.27,.24,.86),(.40,-.12,.27,.24,.86),(0,.62,.20,.42,.80),(-.06,.20,.08,.16,-.16),(-.55,.36,.16,.4,.26),(.55,.36,.16,.4,.26)):v-=k*np.exp(-(((x-px)/sx)**2+((y-py)/sy)**2)*1.2)
    fold=np.sin(x*7+np.abs(x)*y*7);v+=.09*fold*(np.abs(x)>.25);v=np.floor(np.clip(v,0,1)*9)/9;xs=np.linspace(0,1,5);P=[(6,8,18),(44,50,78),(112,118,148),(176,182,206),(226,230,242)];c=np.dstack([np.interp(v,xs,[q[i] for q in P]) for i in range(3)]);o[m,:3]=c[m];o[m,3]=1
def head(b):   # hood and horns alone
    h=b.copy();h[(YY>168)|((YY>128)&(np.abs(XX-256)>44-(YY-128)*.5))]=0;return h
def sun(o,cx,cy,r):
    d=np.hypot(XX+OX-cx,YY+OY-cy);a=np.arctan2(YY+OY-cy,XX+OX-cx);fl=r+16+9*np.sin(a*9)+7*np.sin(a*23+1)+6*np.sin(a*5+2)
    for k,c in((1.,(70,8,18)),(.7,(150,20,24)),(.4,(236,70,40)),(.16,(255,190,120))):o[(d<r+(fl-r)*k)]=(*c,1)
    o[d<r]=(5,3,8,1)
def make(k,f):
    """k: the oath (0 to 4), 5 all of them. f: 0 at rest, 1 and 2 breathing, 3 the blow.   Dec 23, Brandon: "the guitar and other things take away from the
    seriousness of it". Nothing hangs on him any more: each oath is something that has happened to his body."""
    o=np.zeros((N,N,4),np.float32);b=dark(fig());cx=OX+256;d=(0,-3,3,6)[f];ax_=np.abs(XX-256);hot=f>=2;rng=np.random.default_rng(4)
    armm=(YY>244)&(YY<366)&(ax_>90+np.maximum(0,274-YY)*.35)
    if k==0:     # they will not sing: he is freezing from the throat outward
        for i,(a,L,w) in enumerate(((-1.5,120,13),(1.5,120,13),(-1.18,168,16),(1.18,168,16),(-.86,196,17),(.86,196,17),(-.55,214,18),(.55,214,18),(-.26,196,16),(.26,196,16),(-1.02,120,11),(1.02,120,11),(-.7,140,12),(.7,140,12),(-.4,150,12),(.4,150,12))):shard(o,cx+math.sin(a)*34,OY+186-math.cos(a)*22,L,w,a+d*.003)
        ramp(b,HORN,BICE,.62);ramp(b,(YY>=70)&(YY<200)&(ax_>40+(YY-70)*.26),BICE,.74,True);ramp(b,armm,BICE,.62,True);jag=392+10*np.sin(XX*.17)+7*np.sin(XX*.41);ramp(b,YY>jag,BICE,.8,True);lay(o,b);wound(o,hot)
        for x,y,L,w in((-14,150,38,7),(-5,152,50,8),(6,152,46,8),(15,150,34,7),(-22,146,24,6),(23,146,24,6)):shard(o,cx+x,OY+y,L,w,x*.006,False)   # the ice stands in his mouth, up to the eyes
        for x,y,L,w in((-104,236,46,8),(104,236,46,8),(-88,214,40,7),(88,214,40,7),(-118,262,40,7),(118,262,40,7),(-60,214,36,6),(60,214,36,6),(-82,346,52,7),(80,350,50,7),(-52,392,46,6),(46,404,40,6)):shard(o,cx+x,OY+y,L,w,math.pi+x*.0006,False)
    elif k==1:   # they will not talk together: torn in two along the wound, and neither half will look at the other
        for sx in(-1,1):
            q=turn(b,-sx*(15+(f==1)*1.5+(f==3)*5),256,430,sx*30,0);lay(o,q)
        for i,(x0,y0,x1,y1,s) in enumerate(((-52,196,52,192,22),(-46,222,48,226,30),(-50,250,46,246,18),(-38,276,40,280,26),(-36,306,32,302,14),(-28,334,28,336,16),(-58,176,60,212,34))):tendril(o,(cx+x0,OY+y0),(cx+x1,OY+y1),s+d*(1 if i%2 else -1),i,4 if i%3 else 6)
        for sx in(-1,1):   # each half carries its half of the wound
            p=[(cx+sx*(62-i*5.5),OY+168+i*24+(i%2)*6) for i in range(8)]
            for z,c in((9,(40,4,12)),(5,(190,20,24)),(2,(255,190,130))):L=np.zeros((N,N),np.uint8);cv2.polylines(L,[np.int32([(x+(i%2)*sx*8,y) for i,(x,y) in enumerate(p)])],False,1,z);o[(L>0)&(o[...,3]>0)]=(*c,1)
    elif k==2:   # they will not know: burnt books for wings, and ink where his eyes were
        wings(o,cx,OY+196,232,rng,d);lay(o,b)
        m=(np.abs(YY-93)<11)&(ax_<34)&(o[...,0]>o[...,2]+14);o[cv2.dilate(m.astype(np.uint8),np.ones((5,5)))>0,:3]=(6,4,10)
        for sx,x,L,w in((-1,-13,96,5),(1,13,120,5),(-1,-19,58,3),(1,20,70,3),(-1,-8,146,3),(1,6,64,2)):
            pts=[(cx+x+math.sin(i*.7+x)*3+x*.02*i,OY+92+i*L/9) for i in range(10)]
            for z,c in((w+3,(2,2,8)),(w,(16,14,40)),(max(2,w-2),(92,86,168))):L_=np.zeros((N,N),np.uint8);cv2.polylines(L_,[np.int32(pts)],False,1,z);o[L_>0]=(*c,1)
            ell(o,*pts[-1],w,w+2,(8,6,18))
        for sx in(-1,1):ell(o,cx+sx*13,OY+93,9,5,(0,0,4));ell(o,cx+sx*13,OY+92,7,3,(34,30,64))
        wound(o,hot)
    elif k==3:   # they will not come back: a broken ring of iron, and too many hands, all of them pushing away
        crown(o,cx,OY+150,196,d*1.6,((196,236),(332,350),(64,78)))
        for i,(x,y,L,a) in enumerate(((56,196,176,118),(70,216,184,92),(76,236,180,66),(66,262,166,42))):
            for sx in(-1,1):A=sx*(a+(d if i%2 else -d)*.8);t=math.radians(A);limb(o,cx+sx*x+math.sin(t)*46,OY+y+math.cos(t)*46,L-28,A,sx<0,.95);sleeve(o,cx+sx*x*.8,OY+y,78,A,19)
        lay(o,b);wound(o,hot)
    elif k==4:   # they will not remember: a drowned thing under a wet white cloth
        L0=lum(b)/.86;ramp(b,~HORN&~armm,SHEET,.58,True,L0);ramp(b,HORN,[(10,10,18),(44,44,58),(104,104,120),(170,176,186)],.8,False,L0);ramp(b,armm,[(8,14,20),(40,58,66),(110,132,136),(190,206,204)],.8,True,L0);jag=300+16*np.sin(XX*.09)+9*np.sin(XX*.23);tt=np.clip((YY-jag)/150,0,1);wet=np.dstack([np.interp(np.clip(L0/118,0,1)**.7,np.linspace(0,1,4),[q[i] for q in ((2,6,12),(8,28,36),(26,74,80),(120,170,168))]) for i in range(3)]);k_=(np.floor(tt*6)/6*(b[...,3]>0))[...,None];b[...,:3]=b[...,:3]*(1-k_)+wet*k_
        lay(o,b);shroud(o,cx,OY+113);wound(o,hot)
        for x,y,L,w in((-112,300,60,3),(-98,322,40,2),(112,296,66,3),(98,326,44,2),(-72,372,44,3),(-40,410,40,2),(58,380,50,3),(34,420,34,2),(-18,152,34,2),(6,156,54,2),(20,150,26,2),(-124,336,30,2),(126,338,30,2)):drip(o,cx+x,OY+y,L+abs(d)*2,w)
    else:        # KOM: all of it
        sun(o,cx,OY+150,150+abs(d));crown(o,cx,OY+150,218,d*1.4,((206,232),(336,350),(70,82)),spk=20);wings(o,cx,OY+206,262,rng,d,10)
        for i,(x,y,L,a) in enumerate(((56,190,186,124),(72,214,200,98),(78,238,198,74),(70,266,182,50))):
            for sx in(-1,1):A=sx*(a+(d if i%2 else -d)*.8);t=math.radians(A);limb(o,cx+sx*x+math.sin(t)*48,OY+y+math.cos(t)*48,L-28,A,sx<0,1.);sleeve(o,cx+sx*x*.8,OY+y,82,A,20)
        for sx in(-1,1):h=turn(head(b),-sx*24,256,170,sx*62,26,.86);lay(o,h)
        for a,L,w in((-.5,150,14),(.5,150,14),(-.24,178,15),(.24,178,15),(0,196,16)):shard(o,cx+math.sin(a)*22,OY+66,L*.62,w*.8,a)
        ramp(b,HORN,BICE,.62);L0=lum(b)/.86;jag=346+14*np.sin(XX*.11)+8*np.sin(XX*.29);ramp(b,YY>jag,SHEET,.6,True,L0);lay(o,b);wound(o,True)
        for i in range(5):tendril(o,(cx-70+i*4,OY+186+i*26),(cx+70-i*4,OY+190+i*26),20+i*3+d,i+9,3)
    if f in(1,2):
        q=o.copy()
        for y in range(N):
            t=max(0,(y-OY-190)/320);s=int(round((5 if f==1 else -5)*math.sin(t*2.6)*(t**.6)))
            if s:q[y]=np.roll(o[y],s,0)
        o=q
    if f==3:o=turn(o,9,256,470,-14,-6,1.05)
    o[...,3]=o[...,3]>0;return o
def page(w,h,rng):
    a=np.zeros((h,w,4),np.float32);a[...]=(44,34,44,1);a[2:-2,2:-2,:3]=(232,220,190);a[2:4,2:-2,:3]=(252,244,222);a[-6:-2,2:-2,:3]=(196,176,144)
    for y in range(9,h-9,7):a[y:y+2,7:w-7-int(rng.integers(0,12)),:3]=(92,118,176)
    for x in range(w):   # torn at the bottom
        c=int(3+3*math.sin(x*.9)+rng.integers(0,3));a[h-c:,x,3]=0
    return a
def arrow(w,h,c):
    a=np.zeros((h,w,4),np.float32);m=np.zeros((h,w),np.uint8);c=np.float32(c);p=lambda t:np.int32([(t,t),(w-h//2,t),(w-t*1.5,h//2),(w-h//2,h-t),(t,h-t)])
    cv2.fillPoly(m,[p(0)],1);a[m>0]=(26,20,32,1);m[:]=0;cv2.fillPoly(m,[p(3)],1);a[m>0,:3]=c*.72;m2=m.copy();m2[h//2+4:]=0;a[m2>0,:3]=c;m2[8:]=0;a[m2>0,:3]=np.minimum(255,c*1.25+20)
    for y in(h//3,2*h//3):a[y,6:w-h//2,:3]=c*.55
    return a
_S=[None]
def suit():
    if _S[0] is None:
        w,h=100,82;a=np.zeros((h,w,4),np.float32);cv2.rectangle(a,(36,0),(64,18),(28,16,20,1),7);cv2.rectangle(a,(37,2),(63,18),(150,96,52,1),3);a[14:,:]=(28,16,20,1);a[17:-3,3:-3,:3]=(132,78,44);a[17:22,3:-3,:3]=(190,126,74);a[-12:-3,3:-3,:3]=(92,52,34);a[42:45,3:-3,:3]=(74,40,28)
        for x in(20,72):a[17:-3,x:x+8,:3]=(84,46,30);a[17:-3,x:x+2,:3]=(170,108,62);a[40:48,x-1:x+9,:3]=(226,184,92)
        for y in(14,h-6):
            for x in(0,w-6):a[y:y+6,x:x+6,3]=0;cv2.circle(a,(5 if x==0 else w-6,19 if y==14 else h-6),5,(28,16,20,1),-1)
        _S[0]=a
    return _S[0]
def guitar(o,x,y):
    q=np.zeros((N,N,4),np.float32)
    def E(cx,cy,rx,ry,c):ell(q,cx,cy,rx,ry,c)
    X=Y=N//2
    poly(q,[(X-7,Y-10),(X+7,Y-10),(X+7,Y-112),(X-7,Y-112)],(72,42,32));poly(q,[(X-11,Y-112),(X+11,Y-112),(X+13,Y-140),(X-13,Y-140)],(110,64,38))
    for r,c in((3,(26,16,22)),(0,(134,80,44))):E(X,Y+34,38+r,36+r,c);E(X,Y-8,29+r,27+r,c)
    E(X,Y+34,38,36,(134,80,44));E(X,Y-8,29,27,(134,80,44));E(X-5,Y+30,30,29,(176,112,62));E(X-4,Y-11,22,20,(176,112,62));E(X-10,Y+22,16,16,(208,146,86));E(X,Y+12,12,12,(26,16,22));poly(q,[(X-14,Y+48),(X+14,Y+48),(X+14,Y+54),(X-14,Y+54)],(60,34,28))
    for i in(-4,-1,2,5):cv2.line(t:=np.zeros((N,N),np.uint8),(X+i,Y-130),(X+i,Y+50),1,1);q[t>0]=(210,220,232,1)
    for dx,L,w in((-20,34,6),(-6,46,7),(9,38,6),(22,26,5)):icicle(q,X+dx,Y+36,L,w,math.pi,False)
    for dx,L in((-5,22),(5,28)):icicle(q,X+dx,Y-52,L,5,math.pi,False)
    put(o,rot(q[Y-150:Y+90,X-60:X+60],38),x,y)
def crop(o,p=2):ys,xs=np.where(o[...,3]>0);return o[max(0,ys.min()-p):ys.max()+1+p,max(0,xs.min()-p):xs.max()+1+p]
def throws():   # what he throws in the time stream -> src/namepart.js; the same pictures are the references of the prompts
    blank=lambda:np.zeros((N,N,4),np.float32);T={};c=N//2
    o=blank();shard(o,c,c+70,190,26,0);shard(o,c-15,c+60,96,13,-.24);shard(o,c+15,c+62,84,12,.22);shard(o,c,c+66,34,20,math.pi);T['ice']=crop(o)
    rn=np.random.default_rng(3);o=blank();w,h=150,110;pts=[(c-w/2+rn.uniform(0,7),c-h/2+rn.uniform(0,7)),(c-20,c-h/2-3),(c+w/2-rn.uniform(0,9),c-h/2+rn.uniform(0,8)),(c+w/2+2,c+6),(c+w/2-rn.uniform(0,8),c+h/2-rn.uniform(0,8)),(c+14,c+h/2+3),(c-w/2+rn.uniform(0,8),c+h/2-rn.uniform(0,5)),(c-w/2-3,c-8)]
    poly(o,pts,(38,32,44),False,(8,6,12));L=np.zeros((N,N),np.uint8);cv2.fillPoly(L,[np.int32([((x-c)*.92+c-2,(y-c)*.86+c-4) for x,y in pts])],1);nz=cv2.GaussianBlur(rn.random((N,N)).astype(np.float32),(0,0),2.2);nz=(nz-nz.min())/(nz.max()-nz.min());g=np.floor((nz*.55+.25+.25*(1-(YY+OY-c+h/2)/h))*6)/6;m=L>0;o[m,:3]=(np.float32((112,100,118))[None]*g[m][:,None])
    for q in ([(-70,-30),(-34,-14),(-40,14),(-8,8),(6,30),(40,22),(72,40)],[(-8,8),(4,-22),(30,-30),(36,-54)],[(-40,14),(-52,40)],[(40,22),(52,-4)]):
        for z,cl in((8,(16,6,12)),(4,(170,20,24)),(2,(255,130,70))):L=np.zeros((N,N),np.uint8);cv2.polylines(L,[np.int32([(c+x,c+y) for x,y in q])],False,1,z);o[(L>0)&(o[...,3]>0)]=(*cl,1)
    T['slab']=crop(o)
    for k,sd in(('page',11),('page2',23)):
        rn=np.random.default_rng(sd);w,h=84,112;a=np.zeros((h,w,4),np.float32);x=np.arange(w);y=np.arange(h);nx=lambda n,k_:cv2.GaussianBlur(rn.random((1,n)).astype(np.float32),(0,0),k_)[0]
        t=6+np.abs(nx(w,3)-.5)*70;b=h-8-np.abs(nx(w,3)-.5)*110;l=5+np.abs(nx(h,3)-.5)*60;r_=w-5-np.abs(nx(h,3)-.5)*90;X,Y=np.meshgrid(x,y);m=(Y>t[None])&(Y<b[None])&(X>l[:,None])&(X<r_[:,None]);hole=((X-w*.68)/11)**2+((Y-h*.62)/15)**2+(rn.random((h,w))-.5)*.5<1;m&=~hole;D=cv2.distanceTransform(m.astype(np.uint8),cv2.DIST_L2,5)
        n2=cv2.GaussianBlur(rn.random((h,w)).astype(np.float32),(0,0),5);n2=(n2-n2.min())/(n2.max()-n2.min());v=np.clip(D/26,0,1)*.8+n2*.25;v=np.floor(v*7)/7;pal=[(14,9,13),(38,26,26),(84,64,52),(136,112,86),(176,152,118)];xs=np.linspace(0,1,5);a[...,:3]=np.dstack([np.interp(v,xs,[q[i] for q in pal]) for i in range(3)]);a[...,3]=m
        for yy in range(16,h-12,8):sel=m[yy]&(X[yy]>14)&(X[yy]<w-14-(yy*7%20))&(D[yy]>7);a[yy,sel,:3]*=.35;a[yy+1,sel,:3]*=.55
        e=m&(D<2.2);a[e,:3]=(255,132,40);e=m&(D<1.2);a[e,:3]=(255,214,120);e=m&(D>=2.2)&(D<4.2);a[e,:3]=(116,34,20);T[k]=a
    o=blank();q=blank();crown(q,c,c+130,150,0,((-1,246),(294,361)),spk=20);n,lab,st,_=cv2.connectedComponentsWithStats((q[...,3]>0).astype(np.uint8));q[lab!=1+int(np.argmax(st[1:,4]))]=0;T['iron']=crop(scale(crop(q),150))
    o=blank();b=np.zeros((N,N,4),np.float32);cx=OX+256;shroud(o,cx,OY+113,56,76);oo=o.copy();ed=cv2.dilate((o[...,3]>0).astype(np.uint8),np.ones((5,5)))>0;oo[ed&(o[...,3]==0)]=(8,10,20,1)
    for x,L,w in((-40,62,3),(-22,92,4),(-4,70,3),(16,104,4),(34,66,3),(48,40,2)):drip(oo,cx+x,OY+113+44+abs(x)*-.35,L,w)
    T['mask']=crop(oo)
    o=blank();limb(o,c,c-150,330,0,False,1.);sleeve(o,c,c-190,150,0,38);T['arm']=crop(o)
    b=fig();a=arm();T['hand']=scale(a,330)
    Q={}
    for k,a in T.items():
        a=a.copy();a[...,:3]=np.clip(a[...,:3],0,255);a[...,3]*=255;ht={'ice':130,'slab':84,'page':72,'page2':72,'iron':62,'mask':120,'arm':330,'hand':300}[k];al=(a[...,3]>127).astype(np.float32);W=max(1,round(a.shape[1]*ht/a.shape[0]));c_=cv2.resize(a[...,:3]*al[...,None],(W,ht),interpolation=cv2.INTER_AREA);m=cv2.resize(al,(W,ht),interpolation=cv2.INTER_AREA);u=np.dstack([c_/np.maximum(m,1e-3)[...,None],(m>.45)*255]).astype(np.uint8);ok,e=cv2.imencode('.webp',cv2.cvtColor(u,cv2.COLOR_RGBA2BGRA),[cv2.IMWRITE_WEBP_QUALITY,101]);Q[k]='data:image/webp;base64,'+base64.b64encode(e).decode()
        im=np.full((a.shape[0]+40,a.shape[1]+40,3),(0,255,0),np.uint8);mm=a[...,3]>127;im[20:-20,20:-20][mm]=a[mm][:,:3];cv2.imwrite(R+f'/art/nam/sheets/ngoy/t_{k}.png',im[...,::-1])
    open(R+'/src/namepart.js','w',encoding='utf-8').write('/* made by tools/nam_ngoy.py: what Fütra Ngoymalchefe throws in the time stream */\nconst NMEPART={};(function(){const Q='+json.dumps(Q)+';for(const k in Q){const i=new Image();i.src=Q[k];NMEPART[k]=i}})();\n');print('namepart',{k:len(v)//1000 for k,v in Q.items()})
if __name__=='__main__':
    throws()
    P=R+'/src/namfoe.js';js=open(P,encoding='utf-8').read();DC=json.JSONDecoder();i=js.index('NMFOE=')+6;J,n=DC.raw_decode(js[i:]);i2=js.index('NMFOE2=')+7;K,n2=DC.raw_decode(js[i2:])
    for k in range(6):
        bs=158 if k<5 else 176;fr=[make(k,f) for f in range(4)];u=np.any([x[...,3]>0 for x in fr[:3]],axis=0);ys,xs=np.where(u);c=OX+256;hw=max(c-xs.min(),xs.max()+1-c);bt=min(N,OY+500);y0=ys.min();box=[(c-hw,c+hw,y0,ys.max()+1)]*3;ys,xs=np.where(fr[3][...,3]>0);h4=max(c-xs.min(),xs.max()+1-c);box.append((c-h4,c+h4,min(ys.min(),y0),box[0][3]))
        fr=[x[d_:e_,max(0,a_):b_] for x,(a_,b_,d_,e_) in zip(fr,box)];H0=512*.955
        def cvt(x,kk,n):y=np.dstack([np.clip(x[...,:3],0,255),x[...,3]*255]);return G['finish'](*G['shrink'](y,kk),n)
        t='nz%d'%k;o1=[cvt(x,bs/H0,44) for x in fr];o2=[cvt(x,2*bs/H0,72) for x in fr];J['en'][t]=uri(o1[0]);J['idl'][t]=[uri(x) for x in o1];K['en'][t]=uri(o2[0]);K['idl'][t]=[uri(x) for x in o2];J['mp'][t]=uri(cvt(fr[0],82/H0,40));H,W=o1[0].shape[:2];J['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H}
        a=fr[0];q=np.full((a.shape[0]+60,a.shape[1]+60,3),(0,255,0),np.uint8);m=a[...,3]>0;q[30:-30,30:-30][m]=np.clip(a[m][:,:3],0,255);cv2.imwrite(R+f'/art/nam/foes/{t}.png',q[...,::-1]);print(t,W,H)
    js=js[:i]+json.dumps(J)+js[i+n:i2]+json.dumps(K)+js[i2+n2:];open(P,'w',encoding='utf-8').write(js)

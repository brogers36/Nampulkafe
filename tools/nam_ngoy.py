"""Fütra Ngoymalchefe in the five oaths of the final battle, from HIS OWN painted figure (Kuyfi Mapu's opening film, art/nam/sheets/ngoy/base.png):
the black-violet ragged mantle, the thick ringed curled horns, the bony claws and the tail of smoke never change; each oath only puts something on him.
  python3 tools/nam_ngoy.py      -> src/namfoe.js (nz5, the last form; nz0 to nz4 were its first five, painted since), art/nam/foes/nz*.png   (run it after any run of nam_foes.py)"""
import os,json,numpy as np,cv2,math,sys
sys.argv=sys.argv[:1]+['none']   # nam_foes is only imported for its helpers, by text
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=R+'/art/nam/sheets/'
src=open(R+'/tools/nam_foes.py',encoding='utf-8').read();G={'np':np,'cv2':cv2,'json':json,'os':os,'OUT':(46,26,24)};import base64;G['base64']=base64
exec(src[src.index('def shrink'):src.index('OLD=open')],G);uri=G['uri']
N=640;OX=64;OY=64   # the working canvas; his figure is 512 x 512 on it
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
    k=h/a.shape[0];w=max(1,round(a.shape[1]*k));al=cv2.resize(a[...,3],(w,h),interpolation=cv2.INTER_AREA);c=cv2.resize(a[...,:3]*a[...,3:],(w,h),interpolation=cv2.INTER_AREA)/np.maximum(al,1e-3)[...,None];return np.dstack([c,al>.45])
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
def make(k,f):
    """k: which oath (0 to 4). f: 0 at rest, 1 and 2 the two breaths"""
    o=np.zeros((N,N,4),np.float32);b=fig();cx=OX+256;d=(0,-3,3)[f];big_=b[...,3]>0;gone=None
    if k==0:
        ax_=np.abs(XX-256);ramp(b,HORN,ICE,.7);ramp(b,(YY>=70)&(YY<158)&(ax_>50+(YY-70)*.32),ICE,.75,True);ramp(b,(YY>244)&(YY<366)&(ax_>90+np.maximum(0,274-YY)*.35),ICE,.7,True)
        for i,(x,L,w,a) in enumerate(((-74,112,10,-.62),(-58,140,11,-.4),(-92,86,9,-.86),(-44,100,8,-.22),(74,112,10,.62),(58,140,11,.4),(92,86,9,.86),(44,100,8,.22))):icicle(o,cx+x,OY+172,L,w,a+d*.004)
        b[...,3]=np.where(b[...,3]>0,1,0);m=b[...,3]>0;o[m]=b[m]
        for x,y,L,w in((-100,236,34,6),(-84,250,44,7),(-62,214,30,6),(100,236,34,6),(84,250,44,7),(62,214,30,6),(-74,352,40,6),(-46,392,36,6),(66,352,40,6)):icicle(o,cx+x,OY+y,L,w,math.pi,False)
        for i,x in enumerate((-17,-8,1,10,19)):poly(o,[(cx+x-3,OY+110),(cx+x,OY+110),(cx+x+4,OY+128),(cx+x+1,OY+128)],(214,206,196),False,(60,44,60))
        cv2.line(t:=np.zeros((N,N),np.uint8),(cx-22,OY+119),(cx+26,OY+118),1,2);o[t>0]=(150,140,146,1);wound(o,f==2);guitar(o,cx+4+d,OY+318)
    elif k==1:
        w=cell('tem/tm_things2.png',3,3,2,1);w=w[:int(w.shape[0]*.62)]
        for x,y,a,h in((-86,150,34,118),(86,150,-34,118),(-44,96,14,130),(44,96,-14,130),(0,84,0,140)):put(o,rot(scale(w,h),a+d*.6),cx+x,OY+y)
        top=b.copy();top[(YY>166)|((YY>128)&(np.abs(XX-256)>42-(YY-128)*.4))]=0;bb=b.copy();bb[YY<112]=0;bb[(YY>106)&(YY<150)&(np.abs(XX-256)<44)]=(18,8,24,1);m=bb[...,3]>0
        o[m]=bb[m]
        for sx in(-1,1):   # two heads that look away from each other: each keeps its outer horn
            h=top.copy();h[(XX-256)*sx<-34]=0;h=h[OY:OY+170,OX+150:OX+362];h=h[:,::1];q=rot(h,-sx*(17+(f==1)*3));put(o,q,cx+sx*48,OY+88)
        wound(o,f==2)
        for i,(x,y,s) in enumerate(((-196,150,46),(196,140,46),(-214,262,40),(214,256,40),(-178,400,36),(180,396,36))):put(o,screen(s),cx+x,OY+y+(d if i%2 else -d))
    elif k==2:
        ramp(b,(YY>74)&(YY<176-np.abs(np.abs(XX-256)-60)*.2)&(np.abs(XX-256)>40+(140-YY)*.18),LEA,.8,True);m=b[...,3]>0;o[m]=b[m];p=cell('cosas/escuela.png',6,5,4,2);p=p[int(p.shape[0]*.0):]
        rng=np.random.default_rng(4)
        for r,y in enumerate((236,296,356)):
            for i in range(5):
                if r==0 and i==2 or r==1 and i==2:continue
                s=page(38+4*(i%2),52,rng);put(o,rot(s,(i-2)*-9+rng.uniform(-7,7)+d*(1 if i%2 else -1)),cx+(i-2)*(37-r*2),OY+y+abs(i-2)*-5+(f==1)*-2)
        wound(o,f==2);bk=cell('cosas/kutama.png',5,5,1,2);put(o,rot(scale(bk,74),-8),cx+1,OY+134);
        st=cell('cosas/kutama.png',5,5,4,2);put(o,rot(scale(st,170),d*.8+18),cx+140,OY+300)
    elif k==3:
        wheel(o,cx,OY+118,128,d*.05)
        sg=cell('cosas/campo.png',6,5,0,3);sg=sg[:int(sg.shape[0]*.52)]
        n,lab,stt,_=cv2.connectedComponentsWithStats((sg[...,3]>0).astype(np.uint8))
        for x,y,a,c,fl in((-168,214,8,(60,170,166),1),(168,214,-8,(226,176,60),0),(-178,300,-6,(206,70,60),1),(178,300,6,(80,118,204),0)):
            q=arrow(118,46,c);q=q[:,::-1] if fl else q;put(o,rot(q,a),cx+x,OY+y+d*(1 if fl else -1))
        m=b[...,3]>0;o[m]=b[m];wound(o,f==2)
        for x,y,h,a in((-62,300,66,8),(62,304,66,-8),(4,352,74,2)):put(o,rot(scale(suit(),h),a+d*1.4),cx+x,OY+y)
    else:
        L0=lum(b);ax_=np.abs(XX-256);arm=(YY>244)&(YY<366)&(ax_>90+np.maximum(0,274-YY)*.35);ramp(b,~HORN&~arm,SHEET,.52,True,L0);ramp(b,HORN,[(20,16,28),(74,62,82),(150,138,150),(214,204,206)],.8,False,L0)
        ramp(b,arm,[(20,16,28),(74,62,82),(160,148,160),(224,214,216)],.8,True,L0);jag=372+10*np.sin(XX*.13)+6*np.sin(XX*.31);ramp(b,YY>jag,SEA[:4],.8,True,L0)
        m=b[...,3]>0;o[m]=b[m]
        ell(o,cx,OY+112,37,47,(64,62,92));ell(o,cx,OY+112,34,44,(196,198,216));ell(o,cx-3,OY+109,29,38,(228,230,242));ell(o,cx-8,OY+100,16,22,(248,249,255))
        wound(o,f==2)
        rng=np.random.default_rng(2);tail=o.copy();ell(o,cx,OY+426,120,28,(8,52,62));ell(o,cx,OY+422,112,23,(14,78,82))
        for y,w in((414,60),(424,90),(433,64)):
            for i in range(-2,3):ell(o,cx+i*w*.42+(y%7)*3,OY+y+d*.4,13,2,(70,160,146))
        q=(tail[...,3]>0)&(YY<422)&(YY>330)&(np.abs(XX-256)<74);o[q]=tail[q]
        for i in range(34):
            a=i/34*2*math.pi;x=cx+math.cos(a)*(128+rng.uniform(-8,8));y=OY+424+math.sin(a)*30+d*math.sin(a*3);ell(o,x,y+6,17,9,(8,46,56))
        for i in range(34):
            a=i/34*2*math.pi;x=cx+math.cos(a)*(124+rng.uniform(-8,8));y=OY+420+math.sin(a)*28+d*math.sin(a*3);ell(o,x,y,14,7,(20,104,100));
            if i%2:ell(o,x-2,y-4,9,3,(206,240,228));ell(o,x-3,y-5,5,2,(250,255,252))
        for i,(x,y,s,a) in enumerate(((-184,120,62,12),(184,126,62,-12),(-206,262,54,-9),(206,268,54,9))):put(o,frame(s,a),cx+x,OY+y+(d if i%2 else -d))
    if k==5:   # KOM: everything he ever wore, at once (the last form; it is not one of the five oaths)
        o=np.zeros((N,N,4),np.float32);b=fig();w=cell('tem/tm_things2.png',3,3,2,1);w=w[:int(w.shape[0]*.62)]
        for x,y,a,h in((-128,190,62,120),(128,190,-62,120),(-104,140,38,126),(104,140,-38,126)):put(o,rot(scale(w,h),a+d*.6),cx+x,OY+y)
        for x,L,wd,a in((-74,150,11,-.7),(74,150,11,.7),(-96,120,10,-1.0),(96,120,10,1.0),(-50,150,10,-.42),(50,150,10,.42)):icicle(o,cx+x,OY+176,L,wd,a+d*.004)
        wheel(o,cx,OY+118,128,d*.05)
        for x,y,a,c,fl in((-186,250,8,(60,170,166),1),(186,250,-8,(226,176,60),0),(-196,330,-6,(206,70,60),1),(196,330,6,(80,118,204),0)):
            q=arrow(118,46,c);q=q[:,::-1] if fl else q;put(o,rot(q,a),cx+x,OY+y+d*(1 if fl else -1))
        ramp(b,HORN,ICE,.7);ax_=np.abs(XX-256);ramp(b,(YY>=70)&(YY<158)&(ax_>50+(YY-70)*.32),ICE,.75,True);jag=350+10*np.sin(XX*.13)+6*np.sin(XX*.31);ramp(b,YY>jag,SHEET,.52,True)
        m=b[...,3]>0;o[m]=b[m];rng=np.random.default_rng(4)
        for i in range(6):
            if i in(2,3):continue
            put(o,rot(page(40,52,rng),(i-2.5)*-10+d),cx+(i-2.5)*40,OY+262+abs(i-2.5)*-6)
        wound(o,True)
        for y in(94,150):
            pass
        for sx in(-1,1):   # it was never one pair of eyes: every house gave it one
            for x,y in((30,300),(44,336),(26,372)):
                ell(o,cx+sx*x,OY+y,8,5,(20,6,14));ell(o,cx+sx*x,OY+y,5,3,(236,44,40));ell(o,cx+sx*x,OY+y,2,1,(255,220,180))
        for i,(x,y,s,a) in enumerate(((-196,96,54,12),(196,96,54,-12),(-222,176,44,-9),(222,176,44,9))):put(o,frame(s,a),cx+x,OY+y+(d if i%2 else -d))
        for i,(x,y,s) in enumerate(((-150,420,38),(150,420,38),(-212,410,30),(212,410,30))):put(o,screen(s),cx+x,OY+y+(d if i%2 else -d))
    # the breath: the tail and the rags drift, the head stays
    if f:
        q=o.copy()
        for y in range(N):
            t=max(0,(y-OY-190)/320);s=int(round((5 if f==1 else -5)*math.sin(t*2.6)*(t**.6)))
            if s:q[y]=np.roll(o[y],s,0)
        o=q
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
if __name__=='__main__':
    P=R+'/src/namfoe.js';js=open(P,encoding='utf-8').read();DC=json.JSONDecoder();i=js.index('NMFOE=')+6;J,n=DC.raw_decode(js[i:]);i2=js.index('NMFOE2=')+7;K,n2=DC.raw_decode(js[i2:]);bs=168
    for k in (5,):   # the five are painted now (tools/nam_fin_sheets.py)
        fr=[make(k,f) for f in range(3)];u=np.any([x[...,3]>0 for x in fr],axis=0);ys,xs=np.where(u);c=OX+256;hw=max(c-xs.min(),xs.max()+1-c);fr=[x[ys.min():ys.max()+1,c-hw:c+hw] for x in fr];H0=512*.955
        def sm(x,kk,n):y=np.dstack([x[...,2],x[...,1],x[...,0],x[...,3]*255]);return G['finish'](*G['shrink'](y,kk),n)[...,[2,1,0,3]]
        def cvt(x,kk,n):   # finish() takes BGR in and gives BGR out for uri()
            y=np.dstack([x[...,:3],x[...,3]*255]);return G['finish'](*G['shrink'](y,kk),n)
        t='nz%d'%k;o1=[cvt(x,bs/H0,40) for x in fr];o2=[cvt(x,2*bs/H0,64) for x in fr];J['en'][t]=uri(o1[0]);J['idl'][t]=[uri(x) for x in o1];K['en'][t]=uri(o2[0]);K['idl'][t]=[uri(x) for x in o2];J['mp'][t]=uri(cvt(fr[0],82/H0,40));H,W=o1[0].shape[:2];J['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H}
        a=fr[0];q=np.full((a.shape[0]+60,a.shape[1]+60,3),(255,0,255),np.uint8);m=a[...,3]>0;q[30:-30,30:-30][m]=np.clip(a[m][:,:3],0,255);cv2.imwrite(R+f'/art/nam/foes/{t}.png',q[...,::-1]);print(t,W,H)
    js=js[:i]+json.dumps(J)+js[i+n:i2]+json.dumps(K)+js[i2+n2:];open(P,'w',encoding='utf-8').write(js)

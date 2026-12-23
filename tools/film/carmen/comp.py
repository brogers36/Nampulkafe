import cv2,numpy as np,math,sys,os,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageFilter
cv2.setNumThreads(1);W,H=1920,1080;FPS=30;rng=np.random.default_rng(5);BAR=112
KY='/home/claude/brogers36/kuyfi-mapu/art/kuyfi/'
def sm(x,a=0,b=1):
    x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)
def lerp(a,b,u):return a+(b-a)*u
_im={}
def im(p):
    if p not in _im:_im[p]=cv2.imread(p,-1) if p.endswith('.png') and p.startswith('a/') else cv2.imread(p)
    return _im[p]
def pre(name,p,blur=0,crop=None,k=None):          # background prepared once: cropped, enlarged, blurred
    if name not in _im:
        s=im(p)[...,:3]
        if crop:x,y,w,h=crop;s=s[y:y+h,x:x+w]
        s=cv2.resize(s,(int(W*1.35),int(W*1.35*s.shape[0]/s.shape[1])),interpolation=cv2.INTER_CUBIC)
        if blur:s=cv2.GaussianBlur(s,(0,0),blur)
        _im[name]=s
    return _im[name]
def cam(s,cx,cy,z):                                # cx,cy 0..1 centre, z 1 = fills the width; sub-pixel
    h,w=s.shape[:2];k=max(W/w,H/h)*z;x=cx*w-W/2/k;y=cy*h-H/2/k;x=min(max(x,0),w-W/k);y=min(max(y,0),h-H/k)
    return cv2.warpAffine(s,np.float32([[k,0,-x*k],[0,k,-y*k]]),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def grade(f,mul=(1,1,1),add=(0,0,0)):              # rgb
    lut=np.stack([np.clip(np.arange(256)*mul[2-i]+add[2-i],0,255) for i in range(3)],1).astype(np.uint8).reshape(1,256,3);return cv2.LUT(f,lut)
_v=None
def vig(f,k=.55):
    global _v
    if _v is None:
        yy,xx=np.mgrid[0:H:8,0:W:8];d=((xx/W-.5)**2*1.15+(yy/H-.5)**2*1.3)*2.1;_v=np.clip(1-np.clip(d-.18,0,1)*1.05,0,1)
    a=cv2.resize((255*(1-k+k*_v)).astype(np.uint8),(W,H));return cv2.multiply(f,cv2.merge([a,a,a]),scale=1/255)
def over(f,s,x,y,op=1):                            # s premultiplied? no: BGRA uint8, placed with its top-left at x,y
    x=int(round(x));y=int(round(y));h,w=s.shape[:2];x0,y0=max(0,x),max(0,y);x1,y1=min(W,x+w),min(H,y+h)
    if x1<=x0 or y1<=y0:return f
    q=s[y0-y:y1-y,x0-x:x1-x];a=q[...,3]
    if op<1:a=cv2.convertScaleAbs(a,alpha=op)
    A=cv2.merge([a,a,a]);r=f[y0:y1,x0:x1];f[y0:y1,x0:x1]=cv2.add(cv2.multiply(r,255-A,scale=1/255),cv2.multiply(q[...,:3],A,scale=1/255));return f
def glow(f,g,op=1):return cv2.add(f,cv2.convertScaleAbs(g,alpha=op) if op!=1 else g)
# ---------- people
def variants():
    b=im('a/car00.png').copy();skin=b[95,82].copy();skin[3]=255;dark=np.array([24,18,34,255],np.uint8)
    soft=b.copy();soft[104:115,73:100]=b[100,70:71];soft[108:110,79:96]=(52,48,120,255);soft[106:108,77:79]=(52,48,120,255);soft[106:108,96:98]=(52,48,120,255)
    # a gradient-free patch is flat, as the rest of the face
    def shut(q):
        q=q.copy()
        for x0,x1 in ((54,72),(98,117)):q[76:92,x0:x1]=b[98:99,84:85];q[86:89,x0+1:x1-1]=dark
        return q
    _im['P:soft']=soft;_im['P:softb']=shut(soft);_im['P:smile']=b;_im['P:smileb']=shut(b)
    for n,i in (('side',4),('back',8),('b1',9),('b2',10),('b3',11),('s1',5),('s2',6),('s3',7)):_im['P:'+n]=im(f'a/car{i:02d}.png')
    for n,i in (('dside',4),('dback',8),('dw1',5),('dw2',6),('dw3',7),('dfront',0)):_im['P:'+n]=im(f'a/dew{i:02d}.png')
variants();_sc={}
def person(f,name,x,foot,h,tint=(1,1,1),flip=False,t=0,op=1,shadow=True,breath=1,blinkseed=None,rim=None):
    n=name
    if blinkseed is not None:
        p=(t+blinkseed)%4.3
        if p<.13 or .30<p<.40 and int((t+blinkseed)/4.3)%3==0:n=name+'b'
    key=(n,round(h),tint,flip,rim)
    if key not in _sc:
        s=_im['P:'+n];k=h/s.shape[0];a=s[...,3:].astype(np.float32)/255;q=np.dstack([s[...,:3]*a,s[...,3]]).astype(np.float32)
        q=cv2.resize(q,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k<3.2 else cv2.INTER_LINEAR);al=np.clip(q[...,3:],1,255);c=np.clip(q[...,:3]/al*255,0,255)*np.array(tint[::-1])
        if rim:   # light from one side: edge of the figure towards it
            sh=int(max(3,h/170))*(1 if rim[0]>0 else -1);al2=np.roll(q[...,3],-sh,1);e=np.clip(q[...,3]-al2,0,255)/255;e=cv2.GaussianBlur(e,(0,0),max(1,h/400));c=c+e[...,None]*np.array(rim[1][::-1])
        s=np.dstack([np.clip(c,0,255),np.clip(q[...,3],0,255)]).astype(np.uint8);_sc[key]=s[:,::-1].copy() if flip else s
    s=_sc[key];hh,ww=s.shape[:2];br=1+.0055*math.sin(t*2.1)*breath
    if shadow:
        sw=int(ww*.95);g=np.zeros((int(sw*.26),sw,4),np.uint8);cv2.ellipse(g,(sw//2,g.shape[0]//2),(int(sw*.40),int(sw*.075)),0,0,360,(0,0,0,150),-1,cv2.LINE_AA);g=cv2.GaussianBlur(g,(0,0),sw*.03);over(f,g,x-sw/2,foot-g.shape[0]*.55,op)
    # breathing: stretch about the feet
    M=np.float32([[1,0,0],[0,br,hh*.0+ (1-br)*hh+8]]);q=cv2.warpAffine(s,M,(ww,hh+8),flags=cv2.INTER_LINEAR) if breath else s
    return over(f,q,x-ww/2,foot-hh-(8 if breath else 0),op)
# ---------- weather and light
def dots(seed,n):
    r=np.random.default_rng(seed);return r.random((n,6))
def disc(f,x,y,r,c,a):
    if a<=0:return
    s=16;R=int(r+3);x0=int(x)-R;y0=int(y)-R
    if x0<0 or y0<0 or x0+2*R+1>=W or y0+2*R+1>=H:return
    q=f[y0:y0+2*R+1,x0:x0+2*R+1];o=q.copy();cv2.circle(o,(int((x-x0)*s),int((y-y0)*s)),int(r*s),c,-1,cv2.LINE_AA,4);cv2.addWeighted(o,a,q,1-a,0,q)
def snow(f,t,n=170,wind=60,op=1,seed=1):
    for u in dots(seed,n):
        z=.35+u[2]*1.0;x=(u[0]*W*1.2+wind*z*t+math.sin(t*(.6+u[3])+u[4]*6)*26*z)%(W*1.2)-W*.1;y=(u[1]*(H+60)+t*(62+40*u[3])*z)%(H+60)-30;disc(f,x,y,1.4+3.6*z*z,(255,250,246),(.35+.5*z*.8)*op)
    return f
def embers(f,t,n=46,x0=.5,op=1,c=(70,160,255)):
    for u in dots(7,n):
        p=(t*(.05+.07*u[2])+u[1])%1;x=W*(x0+(u[0]-.5)*.9)+math.sin(t*1.1+u[3]*9)*40;y=H*(1.0-p*1.05);disc(f,x,y,1.3+2.2*u[4],c,op*(.25+.65*u[5])*math.sin(p*math.pi))
    return f
def rain(f,t,n=150,op=1):
    o=f.copy()
    for u in dots(9,n):
        z=.5+u[2]*.8;y=(u[1]*(H+200)+t*1500*z)%(H+200)-100;x=(u[0]*W*1.15-t*150*z)%(W*1.15);L=46*z;cv2.line(o,(int(x),int(y)),(int(x-L*.10),int(y+L)),(235,225,215),1 if z<.95 else 2,cv2.LINE_AA)
    return cv2.addWeighted(o,.33*op,f,1-.33*op,0)
_st=None
def stars(f,t,n=420,op=1,ymax=1.0,drift=0):
    for u in dots(21,n):
        y=u[1]*H*ymax;x=(u[0]*W+drift*t)%W;b=(.35+.65*u[2])*(.72+.28*math.sin(t*(1+2*u[3])+u[4]*6.3))*op;r=.8+1.9*u[5]**3;disc(f,x,y,r,(255,246,232) if u[3]<.7 else (190,220,255),b)
    return f
def night(t,top=(46,18,10),bot=(108,58,34)):
    if 'night' not in _im:
        y=np.linspace(0,1,H)[:,None,None];s=np.array(top)*(1-y)+np.array(bot)*y;s=np.repeat(s,W,1)
        nz=cv2.resize(rng.random((9,16)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC);nz2=cv2.resize(rng.random((26,46)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC);yy,xx=np.mgrid[0:H,0:W];band=np.exp(-((yy-(H*.72-xx*.34))/210.)**2);m=(band*(nz*.6+nz2*.5))[...,None]
        s=s+m*np.array([96,66,62]);s+=rng.random((H,W,1))*2-1;_im['night']=np.clip(s,0,255).astype(np.uint8)
    return _im['night'].copy()
def bigstar(f,x,y,r,a=1,c=(255,240,214)):
    s=int(r*6)+2;g=np.zeros((2*s+1,2*s+1,3),np.float32);yy,xx=np.mgrid[-s:s+1,-s:s+1];d=np.hypot(xx,yy);v=np.exp(-(d/(r*.55))**2)*1.3+np.exp(-d/(r*1.5))*.45+np.exp(-np.abs(xx)/(r*.22)-np.abs(yy)/(r*1.9))*.9+np.exp(-np.abs(yy)/(r*.22)-np.abs(xx)/(r*1.9))*.9
    v*=np.clip(1-d/s,0,1);g=np.clip(v[...,None]*np.array(c)*a,0,255).astype(np.uint8);x0,y0=int(x)-s,int(y)-s;X0,Y0=max(0,x0),max(0,y0);X1,Y1=min(W,x0+2*s+1),min(H,y0+2*s+1)
    if X1>X0 and Y1>Y0:f[Y0:Y1,X0:X1]=cv2.add(f[Y0:Y1,X0:X1],g[Y0-y0:Y1-y0,X0-x0:X1-x0])
    return f
def light(f,x,y,r,c,a):                             # soft additive light, at quarter size
    g=np.zeros((H//8,W//8,3),np.uint8);cv2.circle(g,(int(x/8),int(y/8)),int(r/8*.55),tuple(int(q*a) for q in c[::-1]),-1);g=cv2.GaussianBlur(g,(0,0),r/8*.36);return cv2.add(f,cv2.resize(g,(W,H),interpolation=cv2.INTER_LINEAR))
# ---------- game shots
_cf={}
def clip(id,t,cx,cy,z,speed=1):
    fs=_cf.setdefault(id,sorted(os.listdir('fr/'+id)));i=min(len(fs)-1,max(0,int(t*FPS*speed)));s=cv2.imread(f'fr/{id}/{fs[i]}')
    s=cv2.bilateralFilter(s,3,26,2);s=cv2.resize(s,None,fx=3,fy=3,interpolation=cv2.INTER_NEAREST);w,h=s.shape[1],s.shape[0]
    k=max(W/w,H/h)*z;x=min(max(cx*3-W/2/k,0),w-W/k);y=min(max(cy*3-H/2/k,0),h-H/k)
    return cv2.warpAffine(s,np.float32([[k,0,-x*k],[0,k,-y*k]]),(W,H),flags=cv2.INTER_LINEAR if k>=1 else cv2.INTER_AREA)
# ---------- words
GF='/usr/share/fonts/truetype/google-fonts/ofl/crimsontext/CrimsonText-'
def fnt(w,s):return ImageFont.truetype(GF+w+'.ttf',s)
_tx={}
def text(lines,gap=1.18,shadow=True):               # lines: (text, weight, size, rgb, tracking)
    k=str(lines)
    if k in _tx:return _tx[k]
    hs=[int(l[2]*gap) for l in lines];im0=Image.new('L',(W,sum(hs)+60),0);cols=[];y=30;layers=[]
    out=np.zeros((sum(hs)+60,W,4),np.uint8);al=Image.new('L',(W,sum(hs)+60),0)
    rgb=np.zeros((sum(hs)+60,W,3),np.uint8)
    for (s,w,sz,c,tr),h in zip(lines,hs):
        f=fnt(w,sz);d=ImageDraw.Draw(al);tw=sum(f.getlength(ch) for ch in s)+tr*(len(s)-1) if tr else f.getlength(s);x=(W-tw)/2
        if tr:
            for ch in s:d.text((x,y),ch,font=f,fill=255);x+=f.getlength(ch)+tr
        else:d.text((x,y),s,font=f,fill=255)
        rgb[y-6:y+h+6]=c[::-1];y+=h
    a=np.array(al);sh=cv2.GaussianBlur(cv2.dilate(a,np.ones((5,5),np.uint8)),(0,0),9).astype(np.float32)*1.25 if shadow else a*0.;sh=np.clip(sh,0,225);A=a/255.
    outa=a+(1-A)*sh;c=rgb*(a/np.maximum(outa,1))[...,None];out=np.dstack([c,outa]).clip(0,255).astype(np.uint8);_tx[k]=out;return out
IV=(255,246,226);GR=(206,214,232)
def wrap(s,w,sz,maxw):
    f=fnt(w,sz);L=[];c=''
    for x in s.split(' '):
        if f.getlength((c+' '+x).strip())>maxw and c:L.append(c);c=x
        else:c=(c+' '+x).strip()
    L.append(c)
    if len(L)==2:                                    # balance two lines
        ws=s.split(' ');best=min(range(1,len(ws)),key=lambda i:(-260 if ws[i-1][-1] in '.,' else 0)+max(f.getlength(' '.join(ws[:i])),f.getlength(' '.join(ws[i:]))));L=[' '.join(ws[:best]),' '.join(ws[best:])]
    return L
def capt(f,t,a,b,m='',es='',fi=.7,fo=.6,top=0):
    if t<a or t>b:return f
    op=sm((t-a)/fi)*sm((b-t)/fo);ls=[]
    if m:ls+=[(x,'SemiBoldItalic',66,IV,0) for x in wrap(m,'SemiBoldItalic',66,1420)]
    if es:ls+=[(x,'Regular',47 if m else 52,GR if m else IV,0) for x in wrap(es,'Regular',47 if m else 52,1420)]
    s=text(ls);return over(f,s,0,BAR+8 if top else H-BAR-34-s.shape[0]+30+6*(1-sm((t-a)/fi)),op)
def card(f,t,a,b,num,name,y=.42):
    if t<a or t>b:return f
    op=sm((t-a)/1.1)*sm((b-t)/.8);s=text([(num,'Regular',52,(232,200,140),10),(name,'SemiBold',118,IV,6)],gap=1.25);return over(f,s,0,H*y-s.shape[0]/2,op)
def bars(f):f[:BAR]=0;f[H-BAR:]=0;return f
def dim(f):                                         # darker foot of the picture, under the words
    if 'dim' not in _im:
        y=np.clip((np.arange(H)-H*.60)/(H*.32),0,1);a=(255*(1-.55*y**1.2)).astype(np.uint8);_im['dim']=cv2.merge([np.repeat(a[:,None],W,1)]*3)
    return cv2.multiply(f,_im['dim'],scale=1/255)

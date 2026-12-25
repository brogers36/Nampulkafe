"""The app icon of Ñampulkafe: a golden ring of time, Kallfütrewa in front of it looking toward the future city, and the title letters.
Cut from the two painted start screens (art/nam/title/title_a.png, title_b.png) and the title logo (art/nam/title/logo.png).
Usage: python3 tools/icons.py   -> www/icon-*.png, www/apple-touch-icon.png, assets/icon-*.png, assets/splash*.png"""
import os
import cv2, numpy as np
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');T=os.path.join(ROOT,'art','nam','title')
A=cv2.imread(os.path.join(T,'title_a.png'));B=cv2.imread(os.path.join(T,'title_b.png'));LG=cv2.imread(os.path.join(T,'logo.png'),cv2.IMREAD_UNCHANGED)
N=1024
def over(im,p,x,y):   # paste an RGBA picture
    h,w=p.shape[:2];x0,y0=max(0,x),max(0,y);x1,y1=min(im.shape[1],x+w),min(im.shape[0],y+h);q=p[y0-y:y1-y,x0-x:x1-x].astype(np.float32);a=q[...,3:]/255
    d=im[y0:y1,x0:x1].astype(np.float32);d[...,:3]=d[...,:3]*(1-a)+q[...,:3]*a
    if im.shape[2]==4:d[...,3:]=np.maximum(d[...,3:],q[...,3:])
    im[y0:y1,x0:x1]=d
# the dog, cut out
def dog():
    c=A[425:716,238:492].copy();h,w=c.shape[:2];m=np.full((h,w),cv2.GC_PR_BGD,np.uint8);hsv=cv2.cvtColor(c,cv2.COLOR_BGR2HSV)
    m[(hsv[...,1]>95)&(hsv[...,0]>88)&(hsv[...,0]<118)&(hsv[...,2]>95)]=cv2.GC_PR_FGD
    m[:,:3]=m[:3]=m[-3:]=0;m[:,-3:]=0
    b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(c,m,None,b,f,8,cv2.GC_INIT_WITH_MASK);k=np.isin(m,(1,3)).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(k);k=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
    inv=1-k;n,l,s,_=cv2.connectedComponentsWithStats(inv)      # close small holes (eyes, nose)
    for i in range(1,n):
        if s[i,4]<160:k[l==i]=1
    return np.dstack([c,k*255])
# the ring, unrolled from the painted ellipse into a circle; the upper half serves twice, since grass covers the lower one
def scene(cx,cy,R,with_word=True,bgalpha=True):
    im=np.zeros((N,N,4),np.uint8)
    y,x=np.mgrid[0:N,0:N].astype(np.float32);r=np.hypot(x-cx,y-cy);ri=R*.76
    # inside: the sunset with the flying city
    s=A[52:432,742:1122];s=cv2.resize(s,(int(2*ri)+4,)*2,interpolation=cv2.INTER_CUBIC);p=np.dstack([s,np.full(s.shape[:2],255,np.uint8)]);lay=np.zeros_like(im);over(lay,p,int(cx-ri)-2,int(cy-ri)-2);lay[r>ri+3]=0;over(im,lay,0,0)
    t=np.clip((r-ri)/(R-ri),0,1);co=(x-cx)/np.maximum(r,1);si=-np.abs(y-cy)/np.maximum(r,1)
    ex=(50+187+3*t)+co*(108+(146-108)*t);ey=(110+249-1*t)+si*(178+(223-178)*t)
    ring=cv2.remap(B,ex.astype(np.float32),ey.astype(np.float32),cv2.INTER_CUBIC);al=(np.clip(R-r,0,1)*np.clip(r-ri+1,0,1)*255).astype(np.uint8)
    sh=np.zeros_like(im);sh[...,3]=(np.clip(1-np.abs(r-R*.88)/(R*.2),0,1)*150).astype(np.uint8);over(im,sh,0,0)
    over(im,np.dstack([ring,al]),0,0);return im
def full(k,bg):   # k: scale of the emblem in the square
    im=np.zeros((N,N,4),np.uint8)
    if bg is not None:im[...,:3]=bg;im[...,3]=255
    R=int(430*k);cx,cy=N//2,int(N/2-52*k);over(im,scene(cx,cy,R),0,0)
    d=DOG;w=int(560*k);h=int(d.shape[0]*w/d.shape[1]);d=cv2.resize(d,(w,h),interpolation=cv2.INTER_CUBIC)
    g=cv2.GaussianBlur(d[...,3],(0,0),16*k);glow=np.dstack([np.full_like(g,v) for v in (255,200,90)]+[(g*.75).astype(np.uint8)])
    X,Y=int(cx-330*k),int(cy+296*k-h);over(im,glow,X,Y);over(im,d,X,Y)
    z=880*k/LG0.shape[1];L=cv2.resize(LG0,None,fx=z,fy=z,interpolation=cv2.INTER_AREA if z<3 else cv2.INTER_CUBIC);lx,ly=(N-L.shape[1])//2,int(cy+262*k)
    s=np.zeros_like(L);s[...,3]=L[...,3];s=cv2.copyMakeBorder(s,60,60,60,60,cv2.BORDER_CONSTANT);s[...,3]=np.clip(cv2.GaussianBlur(s[...,3],(0,0),15*k).astype(int)*2,0,235);s[...,:3]=(24,10,14)
    over(im,s,lx-60,ly-60);over(im,L,lx,ly);return im
DOG=dog()
xs=np.where(LG[...,3].max(0)>0)[0];LG0=LG[:,18:204]                                # the letters and the woven band, without the side stars
LG0=cv2.resize(LG0,None,fx=6,fy=6,interpolation=cv2.INTER_NEAREST)
def night():
    s=cv2.resize(B[0:230,560:790],(N,N),interpolation=cv2.INTER_CUBIC);y,x=np.mgrid[0:N,0:N];v=np.clip(1.15-np.hypot(x-N/2,y-N/2)/N*.7,.5,1)[...,None]
    return (s*v).astype(np.uint8)
NG=night();w=lambda f:os.path.join(ROOT,'www',f);a=lambda f:os.path.join(ROOT,'assets',f)
sq=lambda im,n:cv2.resize(im[...,:3],(n,n),interpolation=cv2.INTER_AREA)
big=full(1.0,NG);mask=full(.80,NG)
cv2.imwrite(w('icon-192.png'),sq(big,192));cv2.imwrite(w('icon-512.png'),sq(big,512));cv2.imwrite(w('apple-touch-icon.png'),sq(big,180));cv2.imwrite(w('icon-maskable-512.png'),sq(mask,512))
cv2.imwrite(a('icon-only.png'),big[...,:3]);cv2.imwrite(a('icon-foreground.png'),full(.84,None));cv2.imwrite(a('icon-background.png'),NG)
sp=np.full((2732,2732,3),(16,11,13),np.uint8);e=full(1.0,None);e=cv2.resize(e,(900,900),interpolation=cv2.INTER_AREA);over(sp,e,916,916)
cv2.imwrite(a('splash.png'),sp);cv2.imwrite(a('splash-dark.png'),sp);print('icons written')

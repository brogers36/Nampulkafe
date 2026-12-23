import cv2,numpy as np
def key(im):
    b,g,r=[im[...,i].astype(np.float32) for i in range(3)]
    m=np.minimum(r,b)-g                       # magenta-ness
    a=np.clip(1-(m-40)/110,0,1);
    sp=np.clip(np.minimum(r,b)-g,0,None)*(a<.999); r2=r-sp*.9;b2=b-sp*.9
    o=np.dstack([b2,g,r2]).clip(0,255);return np.dstack([o,a*255]).astype(np.uint8)
def boxes(a,minarea=8000):
    n,l,s,c=cv2.connectedComponentsWithStats((a>128).astype(np.uint8));return sorted([tuple(s[i][:4]) for i in range(1,n) if s[i][4]>minarea],key=lambda q:(round(q[1]/200),q[0]))
im=key(cv2.imread('/home/claude/brogers36/kuyfi-mapu/art/kuyfi/ow_carmen.png'));bs=boxes(im[...,3]);print(len(bs),bs)
for i,(x,y,w,h) in enumerate(bs):
    c=np.zeros((h+16,w+16,4),np.uint8);s=im[max(0,y-8):y+h+8,max(0,x-8):x+w+8];c[:s.shape[0],:s.shape[1]]=s;cv2.imwrite(f'a/car{i:02d}.png',c)
im=key(cv2.imread('/home/claude/Nampulkafe/art/nam/cand/creator_walk_brandon.jpg'));bs=boxes(im[...,3]);print(len(bs),bs)
for i,(x,y,w,h) in enumerate(bs):cv2.imwrite(f'a/dew{i:02d}.png',im[max(0,y-6):y+h+6,max(0,x-6):x+w+6])
def on(im,bg=(120,90,60)):
    a=im[...,3:]/255.;return (im[...,:3]*a+np.array(bg)*(1-a)).astype(np.uint8)
W=np.zeros((1080,1920,3),np.uint8)
def put(f,x,y,h):
    s=on(cv2.imread(f,-1));k=h/s.shape[0];s=cv2.resize(s,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);hh,ww=s.shape[:2];ww=min(ww,1920-x);hh=min(hh,1080-y);W[y:y+hh,x:x+ww]=s[:hh,:ww]
f=on(cv2.imread('a/car00.png',-1));W[:900,:760]=cv2.resize(f[:150,:127] ,(760,900),interpolation=cv2.INTER_NEAREST)
for i in range(4,12):put(f'a/car{i:02d}.png',780+(i-4)%4*140,(i//4-1)*270,260)
import glob
for j,g in enumerate(sorted(glob.glob('a/dew*.png'))[:8]):put(g,780+(j%4)*280,540+j//4*270,260)
put('a/c_up.png',1400,100,300);put('a/c_big.png',1620,100,300)
cv2.imwrite('m.jpg',W)
# wink range
import os
fs=sorted(os.listdir('fr/n6'));p=None
for f in fs:
    q=cv2.imread('fr/n6/'+f);b=q[100,60];blue=int(b[0])-int(b[2])>50
    if blue!=p:print(f,blue);p=blue

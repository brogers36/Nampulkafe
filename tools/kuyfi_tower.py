"""Cut the sprites of the tower climb (Gemini, Dec 11) into clean frames, ready for the climb.
Input : art/kuyfi/tw_<part>.png   1024 px sheets (Gemini's 2048 px originals scaled down) on #FF00FF magenta, facing LEFT
Output: art/kuyfi/cut/tw_<part>_<n>.png   one transparent frame per cell, scaled to the battle height in BS
These sheets need their own keying: the tower glows violet and pink, and Gemini drew some of that light in near-magenta.
  - pure background (g < 22) goes transparent;
  - near-magenta light (22 <= g < 120) is kept as pale violet glow, its opacity rising with g;
  - tw_vent's cells are framed by thin lines, so each cell is cut a little inside its frame.
Nothing here goes into the build yet: the climb is not built. When it is, these frames go into src/kuyart.js like the others.
Usage: python3 tools/kuyfi_tower.py"""
import os
import numpy as np
from PIL import Image
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
SRC=os.path.join(ROOT,'art','kuyfi');OUT=os.path.join(SRC,'cut')
# key: (cols, rows, cells to keep (row-major), battle height in px, inset per cell in source px)
SHEETS={'tw_coil':(2,1,[0,1],110,0),'tw_hand_grab':(2,2,[0,1],112,0),'tw_hand_crush':(2,1,[0,1],112,0),
        'tw_vent':(2,1,[0,1],100,12),'tw_sphere':(2,1,[0,1],96,0),'tw_crown':(2,2,[0,1,2,3],128,0)}
def key_glow(im):
    a=np.array(im.convert('RGB')).astype(np.int32);r,g,b=a[...,0],a[...,1],a[...,2]
    out=np.zeros(a.shape[:2]+(4,),np.uint8);out[...,:3]=a;out[...,3]=255
    mag=(r>190)&(b>190)
    bg=mag&(g<22);out[bg,3]=0
    gl=mag&(g>=22)&(g<120)&~bg
    k=np.clip((g-15)/90,0,1)
    out[gl,0]=np.clip(170+g[gl]*.6,0,255);out[gl,1]=np.clip(110+g[gl]*.9,0,255);out[gl,2]=255
    out[gl,3]=(k[gl]*255).astype(np.uint8)
    return Image.fromarray(out)
def largest(cell):
    from scipy import ndimage
    a=np.array(cell);m=a[...,3]>40;lab,n=ndimage.label(m,structure=np.ones((3,3)))
    if n<2:return cell
    sz=ndimage.sum(m,lab,range(1,n+1));keep=np.zeros_like(m)
    big=sz.max()
    for i,s in enumerate(sz,1):
        if s>=big*.02:keep|=lab==i   # keep the figure and its loose bits (falling stones, sparks), drop specks
    a[~ndimage.binary_dilation(keep,iterations=3),3]=0;return Image.fromarray(a)
def cut(key):
    cols,rows,keep,H,ins=SHEETS[key];im=key_glow(Image.open(os.path.join(SRC,key+'.png')))
    w,h=im.size;cw,ch=w//cols,h//rows;res=[]
    for i in keep:
        c,r=i%cols,i//cols;cell=im.crop((c*cw+ins,r*ch+ins,(c+1)*cw-ins,(r+1)*ch-ins))
        if key=='tw_vent':   # the frame lines: anything still opaque along the cell border is the line
            a=np.array(cell);a[:4,:,3]=0;a[-4:,:,3]=0;a[:,:4,3]=0;a[:,-4:,3]=0;cell=Image.fromarray(a)
        cell=largest(cell);bb=cell.getbbox();res.append(cell.crop(bb) if bb else None)
    th=max(f.height for f in res if f);sc=H/th
    os.makedirs(OUT,exist_ok=True)
    for n,f in enumerate(res):
        f=f.resize((max(1,round(f.width*sc)),max(1,round(f.height*sc))),Image.LANCZOS)
        f.save(os.path.join(OUT,f'{key}_{n}.png'))
    return len(res)
if __name__=='__main__':
    for k in SHEETS:print(k,cut(k),'frames')

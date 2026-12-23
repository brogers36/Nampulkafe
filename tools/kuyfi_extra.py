#!/usr/bin/env python3
"""Odd pieces of art cut for the game -> src/kuyextra.js (KXE), Dec 13.
   ng_wound_strip.png: Kewün's credits figure of Fütra Ngoymalchefe, wounded (5 frames, 63 x 145, transparent; the last two
   look at you with red eyes). Cut to a battle figure (bat, two frames: eyes dim and bright) and a map figure (map).
   ng_wound_close.png: its eyes, close up (shown when it turns on you in the metro).
   docs/refs_subida/cast.png: the kuku at full size, for a clearer battle figure than her map sprite doubled."""
import os,io,base64,json
from PIL import Image
import numpy as np
R=os.path.join(os.path.dirname(__file__),'..');A=os.path.join(R,'art','kuyfi');OUT=os.path.join(R,'src','kuyextra.js')
def url(im):
    b=io.BytesIO();im.save(b,'PNG',optimize=False);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def small(im,h):
    w=max(1,round(im.size[0]*h/im.size[1]));im=im.convert('RGBa').resize((w,h),Image.LANCZOS).convert('RGBA');a=np.array(im)
    a[...,3]=np.where(a[...,3]>110,255,0);return Image.fromarray(a,'RGBA')
def crop(im):return im.crop(im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
D={}
st=Image.open(os.path.join(A,'ng_wound_strip.png')).convert('RGBA');fw=st.size[0]//5
fr=[crop(st.crop((i*fw,0,(i+1)*fw,st.size[1]))) for i in range(5)]
f4=small(fr[4],128);e=np.array(f4).astype(int);red=(e[...,0]>150)&(e[...,1]<90)&(e[...,2]<110)&(e[...,3]>0)
e2=e.copy();e2[red,0]=255;e2[red,1]=np.minimum(255,e[red,1]+70);e2[red,2]=np.minimum(255,e[red,2]+60)
D['bat']=[url(f4),url(Image.fromarray(e2.astype('uint8'),'RGBA'))]   # it faces you in both: the turning frames are not used
D['map']=url(small(fr[4],44))
cl=Image.open(os.path.join(A,'ng_wound_close.png')).convert('RGBA');D['close']=url(cl)
# the kuku: the cast picture is a small sprite drawn four times larger. Read it back on its own pixel grid (no resampling
# blur), then draw it one and a half times, nearest-neighbour, facing LEFT (toward the wekufü), with a dark outline.
c=Image.open(os.path.join(R,'docs','refs_subida','cast.png')).convert('RGB').crop((1030,150,1130,295));ca=np.array(c).astype(int)
best=None
for ox in range(4):
    for oy in range(4):
        b=ca[oy:oy+(ca.shape[0]-oy)//4*4,ox:ox+(ca.shape[1]-ox)//4*4].reshape((ca.shape[0]-oy)//4,4,(ca.shape[1]-ox)//4,4,3);v=b.var(axis=(1,3)).sum()
        if best is None or v<best[0]:best=(v,ox,oy)
_,ox,oy=best;g=ca[oy+2::4,ox+2::4].astype('uint8');mag=(g[...,0]>190)&(g[...,2]>190)&(g[...,1]<90)
k=np.dstack([g,np.where(mag,0,255).astype('uint8')]);k=Image.fromarray(k,'RGBA');k=k.crop(k.getchannel('A').getbbox()).transpose(Image.FLIP_LEFT_RIGHT)
k=k.resize((round(k.size[0]*1.5),round(k.size[1]*1.5)),Image.NEAREST);a=np.array(k);al=a[...,3]>0
pad=np.zeros((a.shape[0]+2,a.shape[1]+2,4),'uint8');al2=np.zeros(pad.shape[:2],bool);al2[1:-1,1:-1]=al;o=np.zeros_like(al2)
for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):o|=np.roll(np.roll(al2,dy,0),dx,1)
pad[o&~al2]=(22,12,34,255);pad[1:-1,1:-1][al]=a[al];D['kuku']=url(Image.fromarray(pad,'RGBA'));print('kuku native grid',g.shape[1],'x',g.shape[0],'drawn',pad.shape[1],'x',pad.shape[0])
# her own battle sheet, when Gemini has drawn it (art/kuyfi/kuku_battle.png, 2 x 2 on magenta): idle, breathing, singing, struck
kb=os.path.join(A,'kuku_battle.png')
if os.path.exists(kb):
    im=Image.open(kb).convert('RGB');a=np.array(im).astype(int);mag=(a[...,0]>150)&(a[...,2]>150)&(a[...,1]<a[...,0]*.55)
    im=Image.fromarray(np.dstack([a,np.where(mag,0,255)]).astype('uint8'),'RGBA');W2,H2=im.size;cells=[]
    for r in range(2):
        for q in range(2):cells.append(crop(im.crop((q*W2//2,r*H2//2,(q+1)*W2//2,(r+1)*H2//2))))
    h0=cells[0].size[1];D['kukub']=[url(small(x,round(54*x.size[1]/h0))) for x in cells];print('kuku battle sheet cut')
open(OUT,'w').write('/* built by tools/kuyfi_extra.py: the wounded Ngoymalchefe of Kewün\'s credits, and the kuku at full size */\nconst KXE='+json.dumps(D)+';\n')
print('kuyextra.js',os.path.getsize(OUT)//1024,'KB')

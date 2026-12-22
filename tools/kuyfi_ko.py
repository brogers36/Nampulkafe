"""The defeats drawn by Gemini (Dec 18, docs/Kuyfi_Mapu_derrotas_isla_Gemini.docx) -> src/kuyko_data.js
Input : art/kuyfi/def_ngoyisl.png  2 x 2 on magenta: the living island struck, sinking, going under, asleep (faces right)
        art/kuyfi/ko_<hero>.png    one row of four on magenta, facing left: hit, one knee, falling, fallen (five heroes and liwen)
        art/kuyfi/ko_wampo.png     one row of four on magenta: the empty wampo tipping, on its side, upside down, sinking
Output: KYKO = {isl:{f:[uri x4],w,h}, hero:{look:[[uri,w,h] x4]}, wampo:{f:[uri x4],w,h}}
        The island and the wampo keep their frames in register (one box cut from every cell at the same place, so the waterline
        stays put); each hero frame is cut to its own figure. Sizes are at twice the game's pixels (the battle frame is drawn at 2x):
        the island's first frame as wide as its battle sprite (298 px at 1x), the hero's first frame 128 px tall (2x of the
        64 px battle figure), the wampo's first frame 156 px wide (2x of the 66 px battle canoe, plus its water).
Usage : python3 tools/kuyfi_ko.py"""
import os, io, json, base64
import numpy as np
from PIL import Image
from scipy import ndimage
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');SRC=os.path.join(ROOT,'art','kuyfi');OUT=os.path.join(ROOT,'src','kuyko_data.js')
def uri(im):
    b=io.BytesIO();im.save(b,'WEBP',lossless=True,method=4);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def keyed(path):
    a=np.array(Image.open(path).convert('RGB')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
    mag=(r>150)&(b>150)&(g<r*.55)
    lab,n=ndimage.label(~mag);sz=ndimage.sum(np.ones_like(lab),lab,range(1,n+1));small=np.isin(lab,1+np.where(sz<14)[0]);mag|=small   # specks
    near=ndimage.binary_dilation(mag,iterations=2)&~mag;pk=near&(r>g+30)&(b>g+30)   # the pink fringe: pulled to the neighbour's grey
    a=np.where(pk[...,None],np.dstack([g,g,np.minimum(255,g+8)]),a)
    al=np.where(mag,0,255);a=np.where((al==0)[...,None],0,a)
    return np.dstack([a,al]).astype('uint8')
def bbox(A):
    ys,xs=np.where(A[...,3]>0);return (xs.min(),ys.min(),xs.max()+1,ys.max()+1) if len(xs) else None
def scale(arr,k):
    im=Image.fromarray(arr,'RGBA');w,h=im.size;r=im.resize((max(1,round(w*k)),max(1,round(h*k))),Image.LANCZOS);p=np.array(r);p[...,3]=np.where(p[...,3]>110,255,0);return Image.fromarray(p,'RGBA')
def cells_row(A,n=4):
    """n cells across, each keeping only the pieces whose middle lies in it (a hand or a cape that reaches over the line
    into the next cell stays with its own figure)"""
    W=A.shape[1];lab,k=ndimage.label(A[...,3]>0,structure=np.ones((3,3)));cx=ndimage.center_of_mass(np.ones(lab.shape),lab,range(1,k+1))
    out=[]
    for i in range(n):
        keep=[j+1 for j,(cy,x) in enumerate(cx) if i*W/n<=x<(i+1)*W/n];C=np.where(np.isin(lab,keep)[...,None],A,0).astype('uint8');out.append(C)
    return out
def registered(cells,first_w):
    bs=[bbox(c) for c in cells];x0=min(b[0] for b in bs);y0=min(b[1] for b in bs);x1=max(b[2] for b in bs);y1=max(b[3] for b in bs)
    k=first_w/(bs[0][2]-bs[0][0]);fr=[scale(np.ascontiguousarray(c[y0:y1,x0:x1]),k) for c in cells]
    # where frame 1's figure sits inside the shared box (so the game can line it up with the battle sprite)
    return fr,{'k':k,'fx':round((bs[0][0]-x0)*k),'fw':round((bs[0][2]-bs[0][0])*k)}
data={}
p=os.path.join(SRC,'def_ngoyisl.png')
if os.path.exists(p):
    A=keyed(p);H,W=A.shape[:2];cells=[A[r*H//2:(r+1)*H//2,c*W//2:(c+1)*W//2] for r in range(2) for c in range(2)]
    fr,m=registered(cells,596);data['isl']={'f':[uri(f) for f in fr],'w':fr[0].width,'h':fr[0].height,**m};print('isl',fr[0].size,m)
p=os.path.join(SRC,'ko_wampo.png')
if os.path.exists(p):
    A=keyed(p);W=A.shape[1];fr,m=registered([c[:,i*W//4:(i+1)*W//4] for i,c in enumerate(cells_row(A))],156);data['wampo']={'f':[uri(f) for f in fr],'w':fr[0].width,'h':fr[0].height,**m};print('wampo',fr[0].size,m)
data['hero']={}
for h in ['millaray','llanka','ayelen','kallfurungi','lienkura','liwen']:
    p=os.path.join(SRC,'ko_'+h+'.png')
    if not os.path.exists(p):continue
    cs=cells_row(keyed(p));bs=[bbox(c) for c in cs];k=128/(bs[0][3]-bs[0][1])
    fr=[scale(np.ascontiguousarray(c[b[1]:b[3],b[0]:b[2]]),k) for c,b in zip(cs,bs)]
    data['hero'][h]=[[uri(f),f.width,f.height] for f in fr];print(h,[f.size for f in fr])
js='/* built by tools/kuyfi_ko.py from Gemini\'s defeat sheets (Dec 18) */\nconst KYKO='+json.dumps(data)+';\n'
js+=("const KYKOI={};(function(){const ld=u=>{const i=new Image();i.src=u;return i};if(KYKO.isl)KYKOI.isl=KYKO.isl.f.map(ld);if(KYKO.wampo)KYKOI.wampo=KYKO.wampo.f.map(ld);"
     "KYKOI.hero={};for(const h in KYKO.hero)KYKOI.hero[h]=KYKO.hero[h].map(([u,w,hh])=>{const i=ld(u);i._w=w;i._h=hh;return i})})();\n")
open(OUT,'w').write(js);print(len(js)//1024,'KB')

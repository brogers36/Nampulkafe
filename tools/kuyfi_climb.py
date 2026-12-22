#!/usr/bin/env python3
"""The climb's painted pieces (Gemini, Dec 13) cut for the game -> src/kuyclimbart.js (KXAD).
   climb_bronze (the band, a seamless strip), climb_pieces (4 cracks of light, 4 raised plates),
   climb_stones (a stone in 4 turns; a fire jet, a broken ring, a clinging wekufü, a burst),
   climb_hero_<hero> / climb_hero_kuku_<hero> (4 x 3: up, sideways, cling/look/struck/slip; one pair per hero),
   tw_map_parts (five landmarks in a row: the coil's basin, the two hands, the coiled arm, the crown)."""
import os,io,base64,json
from PIL import Image
import numpy as np
A=os.path.join(os.path.dirname(__file__),'..','art','kuyfi');OUT=os.path.join(os.path.dirname(__file__),'..','src','kuyclimbart.js')
def key(im):
    a=np.array(im.convert('RGB')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
    mag=(r>150)&(b>150)&(g<r*.55)&(g<b*.55)&(abs(r-b)<70)
    out=np.dstack([a,np.where(mag,0,255)]).astype('uint8');return Image.fromarray(out,'RGBA')
def bbox(im):return im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
def small(im,w,h):
    im=im.convert('RGBa').resize((max(1,w),max(1,h)),Image.LANCZOS).convert('RGBA');a=np.array(im)
    al=a[...,3];keep=al>118;a[...,3]=np.where(keep,255,0)
    pink=keep&(a[...,0]>170)&(a[...,2]>170)&(a[...,1]<120);a[...,3]=np.where(pink,0,a[...,3])   # no pink fringe
    return Image.fromarray(a,'RGBA')
def url(im):
    b=io.BytesIO();im.save(b,'PNG',optimize=False);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def cells(name,cols,rows):
    im=key(Image.open(os.path.join(A,name+'.png')));W,H=im.size;out=[]
    for r in range(rows):
        for c in range(cols):
            cell=im.crop((round(c*W/cols),round(r*H/rows),round((c+1)*W/cols),round((r+1)*H/rows)));bb=bbox(cell);out.append(cell.crop(bb) if bb else None)
    return out
def fit(im,m):
    k=m/max(im.size);return small(im,round(im.size[0]*k),round(im.size[1]*k))
D={}
# the band: its own height, 12 px tall in the game
b=key(Image.open(os.path.join(A,'climb_bronze.png')));bb=bbox(b);b=b.crop((0,bb[1],b.size[0],bb[3]));k=12/b.size[1]
D['bronze']=url(small(b,round(b.size[0]*k),12))
pc=cells('climb_pieces',4,2);D['cracks']=[url(fit(x,30)) for x in pc[:4]];D['plates']=[url(small(pc[4],16,16)),url(small(pc[7],16,16))]
st=cells('climb_stones',4,2);D['stones']=[url(fit(x,18)) for x in st[:4]];D['ring']=url(fit(st[5],18));D['burst']=url(fit(st[7],28));D['jet']=url(fit(st[4],30))
# one pair of sheets per hero, picked up by name: climb_hero_<hero>.png and climb_hero_kuku_<hero>.png
D['hero']={};D['herok']={}
for hero in ('millaray','ayelen','llanka','kallfurungi','lienkura'):
    for nm,k2 in (('climb_hero_'+hero,'hero'),('climb_hero_kuku_'+hero,'herok')):
        if not os.path.exists(os.path.join(A,nm+'.png')):continue
        fr=cells(nm,4,3);assert all(fr),nm+': an empty cell';hh=fr[8].size[1];s=31/hh        # the clinging pose stands as tall as the walking hero
        D[k2][hero]=[url(small(x,round(x.size[0]*s),round(x.size[1]*s))) for x in fr]
# the landmarks: split the row where the columns are empty
p=key(Image.open(os.path.join(A,'tw_map_parts.png')));bb=bbox(p);p=p.crop(bb);col=np.array(p.getchannel('A')).max(axis=0)>40
segs=[];x=0
while x<len(col):
    if col[x]:
        x0=x
        while x<len(col) and (col[x] or (x+14<len(col) and col[x:x+14].any())):x+=1
        segs.append((x0,x))
    else:x+=1
assert len(segs)==5,segs
D['parts']={}
for kname,(x0,x1) in zip(['tw_coil','tw_hand_grab','tw_hand_crush','tw_vent','tw_crown'],segs):
    q=p.crop((x0,0,x1,p.size[1]));q=q.crop(bbox(q));D['parts'][kname]=url(fit(q,52))
# the whole giant, small, for the inset that shows where on it you are
g=key(Image.open(os.path.join(A,'tw_giant_front.png')));D['giant']=url(fit(g,64))
# the colossus's stone skin (a seamless tile) and the view outward as you climb (Gemini, Dec 15)
def webp(im,q=80):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
if os.path.exists(os.path.join(A,'climb_stone.png')):D['stone']=url(Image.open(os.path.join(A,'climb_stone.png')).convert('RGB').resize((128,128),Image.LANCZOS))   # plates of 40-90 px on 512 -> about a tile each
if os.path.exists(os.path.join(A,'sky_climb.png')):
    s_=Image.open(os.path.join(A,'sky_climb.png')).convert('RGB');D['sky']=webp(s_.resize((480,round(s_.size[1]*480/s_.size[0])),Image.LANCZOS))
open(OUT,'w').write('/* built by tools/kuyfi_climb.py from art/kuyfi/climb_*.png and tw_map_parts.png: the climb\'s painted pieces */\nconst KXAD='+json.dumps(D)+';\n')
print('kuyclimbart.js',os.path.getsize(OUT)//1024,'KB',{k:(len(v) if isinstance(v,(list,dict)) else 1) for k,v in D.items()})

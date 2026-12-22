"""The overworld's ground art at 2x (Dec 20, docs/Kuyfi_Mapu_mapa_arte_Gemini.docx) -> src/kuymapartdata.js (KYMA).
Input: art/kuyfi/map_<name>.png, Gemini's sheets. Objects are on magenta, their variants side by side in equal parts; textures are
square and seamless (the water's three frames side by side, cropped inside their darker rims). Every output is at the overworld's
2x density (32 px to a tile). src/kuymapart.js lays them on the map.
Usage: python3 -I tools/kuyfi_mapart.py"""
import os, sys, io, base64
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from kuyfi_sprites import key_out
ROOT=os.path.dirname(HERE); SRC=os.path.join(ROOT,'art','kuyfi'); OUT=os.path.join(ROOT,'src','kuymapartdata.js')
# sheet -> (key, variants, width in 2x pixels)
SPR={'map_bush':('bush_s',3,40),'map_bush_snow':('bush_w',3,52),'map_bush_autumn':('bush_a',3,40),'map_puddles':('puddle',3,72),
     'map_stairs':('stairs',2,36),'map_word_stone':('wstone',3,24),'map_whirl_stone':('whirl',2,48)}
TEX={'map_field_sprout':('field_sprout',224),'map_field_grown':('field_grown',128),'map_ice':('ice',128)}
def uri(im):
    b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def crisp(im):
    px=im.load();w,h=im.size
    for y in range(h):
        for x in range(w):
            c=px[x,y];px[x,y]=(c[0],c[1],c[2],255 if c[3]>110 else 0)
    return im
out={}
for f,(k,n,W) in SPR.items():
    im=key_out(Image.open(os.path.join(SRC,f+'.png')));w,h=im.size
    for i in range(n):
        cell=im.crop((i*w//n,0,(i+1)*w//n,h));bb=cell.getbbox();cell=cell.crop(bb)
        H=max(1,round(cell.height*W/cell.width));out['%s_%d'%(k,i)]=uri(crisp(cell.resize((W,H),Image.LANCZOS)))
for f,(k,S) in TEX.items():
    out[k]=uri(Image.open(os.path.join(SRC,f+'.png')).convert('RGB').resize((S,S),Image.LANCZOS))
wt=Image.open(os.path.join(SRC,'map_water.png')).convert('RGB');w,h=wt.size;px=wt.load()
mag=lambda x,y:(lambda c:c[0]>200 and c[1]<60 and c[2]>200)(px[x,y])
cols=[x for x in range(w) if not all(mag(x,y) for y in range(0,h,4))];rows=[y for y in range(h) if not all(mag(x,y) for x in range(0,w,4))]
segs=[];s=None;prev=None
for x in cols:
    if s is None:s=x
    elif x!=prev+1:segs.append((s,prev+1));s=x
    prev=x
segs.append((s,prev+1));y0,y1=rows[0],rows[-1]+1
for i,(a,b) in enumerate(segs[:3]):
    fr=wt.crop((a,y0,b,y1));fw,fh=fr.size;fr=fr.crop((int(fw*.15),int(fh*.15),int(fw*.85),int(fh*.85)))
    out['water_%d'%i]=uri(fr.resize((96,96),Image.LANCZOS))
with open(OUT,'w') as o:
    o.write('/* built by tools/kuyfi_mapart.py from art/kuyfi/map_<name>.png: the overworld ground art at 2x (src/kuymapart.js) */\nconst KYMA=')
    o.write('{'+','.join('"%s":"%s"'%(k,v) for k,v in out.items())+'};\n')
print(len(out),'pieces,',os.path.getsize(OUT)//1024,'KB')

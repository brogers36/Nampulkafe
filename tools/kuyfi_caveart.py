"""The caves in Gemini's drawings (Dec 20) -> src/kuycaveart.js (KCA). Input (art/kuyfi), from docs/Kuyfi_Mapu_cuevas_Gemini.docx:
  cave_<skin>.png      the things of each cave, side by side in equal shares of the width (magenta, or green where the prompt said)
  cave_flame.png       the flame, four frames          cave_door.png   the stone slab
  cavetile_<skin>.png  three seamless squares: floor, wall face, wall top      cavetile_special.png  ice, ash, embers, flood water, drained bed
Objects are cut one per share of the width and sized in map pixels x2; squares are found by their columns and sized to 3 x 3 tiles (x2).
Usage: python3 -I tools/kuyfi_caveart.py"""
import os, sys, io, json, base64
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import kuyfi_sprites as KS
ROOT=os.path.dirname(HERE); SRC=os.path.join(ROOT,'art','kuyfi'); OUT=os.path.join(ROOT,'src','kuycaveart.js')
GREEN={'cave_flame','cave_awki','cavetile_koyl','cavetile_lupu','cavetile_awki'}
def key_green(im):
    im=im.convert('RGBA'); px=im.load(); w,h=im.size
    for y in range(h):
        for x in range(w):
            r,g,b,a=px[x,y]
            if g>170 and r<110 and b<110: px[x,y]=(0,0,0,0)
            elif g>r+60 and g>b+60: k=max(0,min(1,(max(r,b)-40)/120)); px[x,y]=(r,min(g,max(r,b)+25),b,int(255*k))
    return im
def load(name):
    im=Image.open(os.path.join(SRC,name+'.png'))
    return key_green(im) if name in GREEN else KS.key_out(im)
def uri(im):
    b=io.BytesIO(); im.save(b,'WEBP',lossless=True,method=4); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def cells(name,n):
    im=load(name); w,h=im.size; px=im.load()
    if name in ('cave_fitr','cave_llal'):   # smoke and silk that took a pink cast from the magenta: back to grey
        for y in range(h):
            for x in range(w):
                r,g,b,a=px[x,y]
                if a and r>g+18 and b>g+18: v=max(g,(r+g+b)//3); px[x,y]=(v,v,v,a)
    cols=[any(px[x,y][3]>60 for y in range(0,h,2)) for x in range(w)]; runs=[]; x=0
    while x<w:
        if cols[x]:
            x0=x
            while x<w and cols[x]: x+=1
            runs.append([x0,x])
        else: x+=1
    runs=[r for r in runs if r[1]-r[0]>3]
    while len(runs)>n:   # join the two pieces with the smallest gap (a spark, a puff of smoke)
        i=min(range(len(runs)-1),key=lambda i:runs[i+1][0]-runs[i][1]); runs[i][1]=runs[i+1][1]; del runs[i+1]
    assert len(runs)==n,(name,len(runs))
    out=[]
    for x0,x1 in runs:
        c=im.crop((x0,0,x1,h)); out.append(c.crop(c.getbbox()))
    return out
def fit(c,h1=None,w1=None,sc=None):
    if sc is None: sc=2*h1/c.height if h1 else 2*w1/c.width
    r=c.resize((max(2,round(c.width*sc)),max(2,round(c.height*sc))),Image.LANCZOS); r=KS.crisp(r)
    return [uri(r),round(r.width/2,1),round(r.height/2,1)]
# sheet -> [(key, height on the map in map pixels)]; None = same scale as the one before
OBJ={'cave_ifun':[('ifun0',24),('ifun1',22),('ifun2',26),('ifun3',17)],
     'cave_truf':[('truf0',11),('truf1',16),('truf2',21),('truf3',16)],
     'cave_mang':[('mang0',17),('mang1',14),('leverL',17),('leverR',None),('raft',0)],
     'cave_koyl':[('koyl0',18),('koyl1',18),('koyl2',17),('arch',27)],
     'cave_lupu':[('lupu0',16),('lupu1',13),('jar',16),('lupu2',14)],
     'cave_flame':[('flame0',22),('flame1',None),('flame2',None),('flame3',None)],
     'cave_fitr':[('fitr0',24),('fitr1',24),('ventC',10),('ventO',None)],
     'cave_llal':[('llal0',24),('llal1',17),('thread',36),('llal2',17)],
     'cave_awki':[('awki0',21),('awki1',18),('echo',25),('wordD',15),('wordL',None)],
     'cave_door':[('door',24)]}
out={'o':{},'t':{},'s':{}}
for sheet,items in OBJ.items():
    cs=cells(sheet,len(items)); sc=None
    for c,(k,h1) in zip(cs,items):
        if k=='raft': r=KS.crisp(c.resize((32,32),Image.LANCZOS)); out['o'][k]=[uri(r),16,16]; continue
        if h1: sc=2*h1/c.height
        out['o'][k]=fit(c,sc=sc)
    print(sheet,[(k,out['o'][k][1:]) for k,_ in items])
def squares(name):
    im=load(name); w,h=im.size; px=im.load(); cols=[any(px[x,y][3]>200 for y in range(0,h,3)) for x in range(w)]; runs=[]; x=0
    while x<w:
        if cols[x]:
            x0=x
            while x<w and cols[x]: x+=1
            if x-x0>60: runs.append((x0,x))
        else: x+=1
    out=[]
    for x0,x1 in runs:
        ys=[y for y in range(h) if sum(px[x,y][3]>200 for x in range(x0,x1,3))>(x1-x0)/6]; y0,y1=ys[0],ys[-1]+1; m=4
        out.append(im.crop((x0+m,y0+m,x1-m,y1-m)).convert('RGB'))
    return out
for sk in ['ifun','truf','mang','koyl','lupu','fitr','llal','awki']:
    sq=squares('cavetile_'+sk); assert len(sq)==3,(sk,len(sq))
    out['t'][sk]=[uri(q.resize((96,96),Image.LANCZOS)) for q in sq]; print('tiles',sk,[q.size for q in sq])
sq=squares('cavetile_special'); assert len(sq)==5,len(sq)
for k,q in zip(['ice','ash','ember','water','mud'],sq): out['s'][k]=uri(q.resize((32,32),Image.LANCZOS))
open(OUT,'w',encoding='utf-8').write('/* generated by tools/kuyfi_caveart.py: the caves\' things, floors and walls drawn by Gemini (Dec 20) */\nconst KCA='+json.dumps(out,separators=(',',':'))+';\n')
print('wrote',OUT,os.path.getsize(OUT)//1024,'KB')

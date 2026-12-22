"""Ngoyman mapu, the island that is a creature (Dec 18): Brandon's sprite on white -> the battle art.
Input : art/kuyfi/ngoyisl_src.png (on white)   Output: art/kuyfi/ngoyisl.png (cut out) and src/kuyisland_data.js
        (KYISL: the 1x frame at the battle height ET.ngoyisl.bs and the 2x frame, loaded into GEMI / GEMI2)
Usage : python3 tools/kuyfi_island.py"""
import os, io, json, base64
import numpy as np
from PIL import Image
from scipy import ndimage
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE)
SRC=os.path.join(ROOT,'art','kuyfi','ngoyisl_src.png');CUT=os.path.join(ROOT,'art','kuyfi','ngoyisl.png');OUT=os.path.join(ROOT,'src','kuyisland_data.js')
BS=224   # Dec 18: «much bigger, towering over them» (was 170)
def uri(im):
    b=io.BytesIO();im.save(b,'WEBP',lossless=True,method=4);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
src=Image.open(SRC);A0=np.array(src.convert('RGBA'))[...,3] if src.mode=='RGBA' else None
a=np.array(src.convert('RGB')).astype(int)
white=(a.min(axis=2)>236)&((a.max(axis=2)-a.min(axis=2))<14)
lab,n=ndimage.label(white);border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bg=np.isin(lab,list(border))
# soften the edge: pixels next to the background that are nearly white become half transparent
near=ndimage.binary_dilation(bg,iterations=1)&~bg
alpha=np.where(bg,0,255);alpha=np.where(near&(a.min(axis=2)>200),110,alpha)
if A0 is not None:alpha=np.minimum(alpha,A0)   # the sheet came with its own transparency
im=Image.fromarray(np.dstack([a,alpha]).astype('uint8'),'RGBA');im=im.crop(im.getbbox());im.save(CUT)
def fit(h):
    k=h/im.height;r=im.resize((max(1,round(im.width*k)),h),Image.LANCZOS);px=np.array(r);px[...,3]=np.where(px[...,3]>100,255,0);return Image.fromarray(px,'RGBA')
b1=fit(BS).transpose(Image.FLIP_LEFT_RIGHT);b2=fit(BS*2).transpose(Image.FLIP_LEFT_RIGHT)   # the battle mirrors the wekufü to face the hero: stored mirrored so it faces right
js='/* built by tools/kuyfi_island.py from art/kuyfi/ngoyisl_src.png (Brandon\'s sprite, Dec 18) */\n'
js+='const KYISL='+json.dumps({'b1':uri(b1),'b2':uri(b2),'sz':{'cw':b1.width+6,'ch':b1.height+4,'bw':b1.width,'bh':b1.height}})+';\n'
js+=("(function(){if(typeof GEMI==='undefined')return;const ld=(u,f)=>{const i=new Image();i.onload=()=>f(i);i.src=u};"
     "ld(KYISL.b1,i=>{GEMI.en.ngoyisl=i;GEMI.mp.ngoyisl=i;GEMI.mm.ngoyisl=i;GEMI.idl.ngoyisl=[i,i,i];if(typeof GEMD!=='undefined'&&GEMD.sz)GEMD.sz.ngoyisl=KYISL.sz;if(typeof gemFlush==='function')gemFlush()});"
     "if(typeof GEMI2!=='undefined')ld(KYISL.b2,i=>{GEMI2.en.ngoyisl=i;GEMI2.idl.ngoyisl=[i,i,i]})})();\n")
open(OUT,'w').write(js);print('cut',im.size,'1x',b1.size,'2x',b2.size,len(js)//1024,'KB')
# Dec 18: Gemini's giant wave («Fütrake rew»), art/kuyfi/fx_rew.png: 3 x 2 frames on magenta, cut cell by cell at ONE scale
# (the waterline stays put from frame to frame), 320 px tall (drawn 160 tall on the 2x battle frame)
FX=os.path.join(ROOT,'art','kuyfi','fx_rew.png')
if os.path.exists(FX):
    w0=np.array(Image.open(FX).convert('RGB')).astype(int);H0,W0=w0.shape[:2];cw,ch=W0//3,H0//2
    mag=(w0[...,0]>150)&(w0[...,2]>150)&(w0[...,1]<w0[...,0]*.55)
    al=np.where(mag,0,255);
    # a pink fringe left on the spray: pixels next to magenta whose red and blue stand above green lose it
    near=ndimage.binary_dilation(mag,iterations=1)&~mag;fr=near&(w0[...,0]>w0[...,1]+30)&(w0[...,2]>w0[...,1]+30);al=np.where(fr,0,al)
    # Dec 18: the keyed-out magenta must not bleed into the crests when the cells are resized: hidden pixels take the foam's colour,
    # and anything still pink after keying is pulled back to the water's own blue-white
    w0=np.where((al==0)[...,None],np.array([214,236,242]),w0)
    pk=(w0[...,0]>w0[...,1]+20)&(w0[...,2]>w0[...,1]+20);g=w0[...,1];w0=np.where(pk[...,None],np.dstack([g-8,g,np.minimum(255,g+10)]),w0)
    im2=Image.fromarray(np.dstack([w0,al]).astype('uint8'),'RGBA');frames=[]
    for r in range(2):
        for c in range(3):
            cell=im2.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch));k=320/ch;frames.append(cell.resize((round(cw*k),320),Image.LANCZOS))
    fx=[]
    for f in frames:
        a=np.array(f);a[...,3]=np.where(a[...,3]>110,255,0)
        # feathered sides, so the frames laid side by side in the battle melt into one long wall (no seams)
        W1=a.shape[1];ramp=np.clip(np.minimum(np.arange(W1),W1-1-np.arange(W1))/(W1*.22),0,1);a[...,3]=(a[...,3]*ramp[None,:]).astype('uint8')
        fx.append(uri(Image.fromarray(a,'RGBA')))
    js=open(OUT).read()+"const KYISLFX="+json.dumps(fx)+";(function(){if(typeof GEMI==='undefined')return;GEMI.idl.fx_rew=[];KYISLFX.forEach((u,j)=>{const i=new Image();i.src=u;GEMI.idl.fx_rew[j]=i})})();\n"
    open(OUT,'w').write(js);print('fx_rew',len(fx),frames[0].size)
# Dec 18: the rest of the island's art from Gemini, each optional (docs/Kuyfi_Mapu_isla2_Gemini.docx). Cells are cut on an even
# grid and scaled all at one scale (no cropping), so frames stay in register; magenta keyed out. -> GEMI.idl[<key>]
def keyed(path):
    w=np.array(Image.open(path).convert('RGB')).astype(int);mag=(w[...,0]>150)&(w[...,2]>150)&(w[...,1]<w[...,0]*.55)
    near=ndimage.binary_dilation(mag,iterations=1)&~mag;fr=near&(w[...,0]>w[...,1]+30)&(w[...,2]>w[...,1]+30)
    return Image.fromarray(np.dstack([w,np.where(mag|fr,0,255)]).astype('uint8'),'RGBA')
def grid(path,cols,rows,cell_h,keyit=True):
    im=keyed(path) if keyit else Image.open(path).convert('RGBA');W,H=im.size;cw,ch=W//cols,H//rows;k=cell_h/ch;out=[]
    for r in range(rows):
        for c in range(cols):
            f=im.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch)).resize((round(cw*k),cell_h),Image.LANCZOS)
            a=np.array(f);a[...,3]=np.where(a[...,3]>110,255,0) if keyit else 255;out.append(uri(Image.fromarray(a,'RGBA')))
    return out
EXTRA={}
for look in ['millaray','ayelen','llanka','kallfurungi','lienkura']:
    f=os.path.join(ROOT,'art','kuyfi','wampo_'+look+'.png')
    if os.path.exists(f):EXTRA['wampo_'+look]=grid(f,2,2,200)          # the crossing: from behind, paddling (4 frames)
for key,cols,rows,h,kk in [('wampo_b',1,1,140,True),('sea_tile',1,1,512,False),('sea_front',1,1,128,True),('sea_hz',4,3,128,True),('sea_wall',1,1,192,True),('wake',4,1,256,True)]:
    f=os.path.join(ROOT,'art','kuyfi',key+'.png')
    if os.path.exists(f):
        if key=='sea_front':   # the flat calm band at the top of the strip melts into the sea behind (a straight edge read as a stripe)
            im0=keyed(f);a=np.array(im0);H0=a.shape[0];ys=np.arange(H0)[:,None];top=int(H0*.16);ramp=np.clip((ys-top)/(H0*.28),0,1)
            a[...,3]=(a[...,3]*ramp).astype('uint8');tmp='/tmp/_sea_front.png';Image.fromarray(a,'RGBA').save(tmp)
            im1=Image.open(tmp);k=h/im1.height;im1=im1.resize((round(im1.width*k),h),Image.LANCZOS);EXTRA[key]=[uri(im1)];continue
        if key=='sea_hz':   # Dec 18: the whirlpools and splashes were painted on discs of sea, which read as stickers: the water of the disc goes,
            # the foam stays (alpha from how light and grey a pixel is), and the disc's edge fades out
            im0=keyed(f);W0,H0=im0.size;cw,ch=W0//4,H0//3;a=np.array(im0).astype(float);out=[]
            yy,xx=np.mgrid[0:ch,0:cw];rr=np.hypot(xx-cw/2,yy-ch/2)/(min(cw,ch)/2);edge=np.clip((1-rr)/.35,0,1)
            for r in range(3):
                for c in range(4):
                    cell=a[r*ch:(r+1)*ch,c*cw:(c+1)*cw].copy()
                    if r>=1:
                        lum=cell[...,:3].mean(axis=2);sat=cell[...,:3].max(axis=2)-cell[...,:3].min(axis=2)
                        foam=np.clip((lum-95)/70,0,1)*np.clip(1-(sat-40)/120,0.25,1)
                        dark=.55 if r==1 else .25   # the whirlpool keeps a little of its dark water, so the pull shows
                        al=np.maximum(foam,dark*(lum<95))*edge
                        cell[...,3]=np.minimum(cell[...,3],al*255)
                    f2=Image.fromarray(cell.astype('uint8'),'RGBA');k=h/ch;f2=f2.resize((round(cw*k),h),Image.LANCZOS);out.append(uri(f2))
            EXTRA[key]=out;continue
        if key=='wake':   # Dec 18: the wake behind the wampo (docs/Kuyfi_Mapu_estela_Gemini.docx): 4 looping frames, its far end fading into the sea
            im0=keyed(f);W0,H0=im0.size;cw=W0//4;out=[]
            top=min((np.array(im0.crop((c*cw,0,(c+1)*cw,H0)))[...,3]>0).any(axis=1).argmax() for c in range(4));H0-=top   # the wake starts where its churn starts (the stern)
            for c in range(4):
                cell=im0.crop((c*cw,top,(c+1)*cw,top+H0));k=h/H0;cell=cell.resize((round(cw*k),h),Image.LANCZOS);a=np.array(cell).astype(float)
                a[...,3]=np.where(a[...,3]>110,255,0)
                # the magenta left in the foam's edges: any pink-violet pixel (red above green) takes the water's teal instead, and the
                # palest edge pixels of it go
                pk=(a[...,0]>a[...,1]+6)|((a[...,2]>a[...,1]+12)&(a[...,0]>a[...,1]-25));a[...,0]=np.where(pk,np.minimum(a[...,0],a[...,1]*.55),a[...,0]);a[...,2]=np.where(pk,np.minimum(a[...,2],a[...,1]*1.12+8),a[...,2])   # violet too
                lone=pk&(ndimage.binary_dilation(a[...,3]==0,iterations=1));a[...,3]=np.where(lone,0,a[...,3])
                ys=np.arange(h)[:,None]/h;a[...,3]*=np.clip((1-ys)/.5,0,1)*.8
                out.append(uri(Image.fromarray(a.astype('uint8'),'RGBA')))
            EXTRA[key]=out;continue
        EXTRA[key]=grid(f,cols,rows,h,kk)
if EXTRA:
    js=open(OUT).read()+"const KYISLX="+json.dumps(EXTRA)+";(function(){if(typeof GEMI==='undefined')return;for(const k in KYISLX){GEMI.idl[k]=[];KYISLX[k].forEach((u,j)=>{const i=new Image();i.src=u;GEMI.idl[k][j]=i})}})();\n"
    open(OUT,'w').write(js);print('extra',{k:len(v) for k,v in EXTRA.items()})

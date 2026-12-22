# Kuyfi Mapu's app icon (Dec 15): a pewen under the moon, drawn at 128 px. Writes pw2_1024.png in the current folder; the sizes in www/ and assets/ are whole- or half-pixel scalings of it.
from PIL import Image, ImageDraw
import random, math
N=128;random.seed(11)
im=Image.new('RGBA',(N,N));d=ImageDraw.Draw(im)
def sky(y):t=y/N;return (int(16+56*t),int(12+22*t),int(44+44*t),255)
for y in range(N):
    for x in range(N):
        # 2-tone ordered dither between bands
        t=y/N+((x+y)%2)*0.008;d.point((x,y),fill=(int(16+56*t),int(12+22*t),int(44+44*t),255))
for i in range(40):
    x,y=random.randrange(N),random.randrange(70);b=random.choice([(230,225,255,255),(170,160,220,255),(120,110,180,255)]);d.point((x,y),fill=b)
    if i<5:d.point((x+1,y),fill=(120,110,180,255));d.point((x-1,y),fill=(120,110,180,255));d.point((x,y+1),fill=(120,110,180,255));d.point((x,y-1),fill=(120,110,180,255))
# crescent moon with glow
g=Image.new('RGBA',(N,N),(0,0,0,0));gd=ImageDraw.Draw(g)
for r in range(16,9,-1):gd.ellipse([22-r,22-r,22+r,22+r],fill=(240,230,200,int(14*(16-r)/7)))
im=Image.alpha_composite(im,g)
mo=Image.new('RGBA',(N,N),(0,0,0,0));md=ImageDraw.Draw(mo)
md.ellipse([12,12,32,32],fill=(240,232,204,255));md.ellipse([13,14,31,30],fill=(250,244,222,255));md.ellipse([18,8,38,28],fill=(0,0,0,0))
im=Image.alpha_composite(im,mo);d=ImageDraw.Draw(im)
# Andes
def ridge(base,amp,col,hi,seed,snow):
    random.seed(seed);peaks=[(random.randrange(-10,N+10),random.randint(amp//2,amp),random.uniform(.5,1.1)) for _ in range(6)]
    pts=[base-max([0]+[a-abs(x-px)*sl for px,a,sl in peaks])+random.choice([0,0,1]) for x in range(N+1)]
    pts=[int(round(p)) for p in pts];top=min(pts)
    for x in range(N):
        d.line([(x,pts[x]),(x,N)],fill=col)
        if pts[x+1]>pts[x]:d.point((x,pts[x]),fill=hi)
        if snow and pts[x]<top+6:d.line([(x,pts[x]),(x,pts[x]+random.randint(1,3)+(top+6-pts[x])//2)],fill=(206,204,232,255) if x%3 else (180,178,214,255))
    return pts
ridge(86,18,(56,46,98,255),(90,80,140,255),5,True)
ridge(102,8,(36,32,66,255),(56,50,92,255),9,False)
for y in range(114,N):d.line([(0,y),(N,y)],fill=(20,22,32,255) if y>116 else (30,32,46,255))
cx=63
# trunk with plated bark
for y in range(22,118):
    w=int(2+2.2*(y-22)/96)+(max(0,y-110)//3)
    for x in range(cx-w,cx+w+1):
        s=((x*3+y*5)%7)
        c=(104,72,50,255) if s<3 else ((84,58,40,255) if s<6 else (62,42,30,255))
        if x>=cx+w-1:c=(118,86,60,255)   # moonlit edge is on the left, shadow right? moon left: light left
        d.point((x,y),fill=c)
    d.point((cx-w,y),fill=(132,98,70,255));d.point((cx+w,y),fill=(44,30,24,255))
# branches
G0,G1,G2,G3,G4=(18,38,26,255),(30,62,38,255),(46,94,50,255),(72,128,62,255),(120,168,96,255)
def rope(x,y,side):
    # a thick rope of overlapping scale-leaves, 5 px: lit on top (the moon is up and to the left)
    ph=(x+y)%3
    d.point((x,y-2),fill=G3 if ph else G4);d.point((x,y-1),fill=G3 if ph!=1 else G2);d.point((x,y),fill=G2)
    d.point((x,y+1),fill=G1 if ph else G2);d.point((x,y+2),fill=G0)
def branch(y,L,side,droop):
    pts=[]
    for i in range(2,L+1):
        t=i/L;x=cx+side*i
        yy=y+round(droop*math.sin(t*math.pi*0.9))
        if t>0.82:yy-=round((t-0.82)/0.18*5)
        pts.append((x,yy))
    for x,yy in pts:rope(x,yy,side)
    x,yy=pts[-1]
    for k in range(1,7):rope(x+side*(1 if k>4 else 0),yy-k,side);rope(x-side,yy-k+1,side)
    # side tufts hanging below the branch
    for i in range(6,len(pts)-3,5):
        x2,y2=pts[i];d.point((x2,y2+3),fill=G1);d.point((x2+side,y2+4),fill=G0)
whorls=[(58,20,7),(49,28,5),(41,32,3),(33,31,2),(26,25,1),(20,16,0)]
for y,L,dr in whorls:
    branch(y,L,-1,dr);branch(y,L,1,dr)
# crown top: a small dome of upturned shoots
for k,(dx,h) in enumerate([(-8,4),(-5,6),(-2,7),(2,7),(5,6),(8,4)]):
    for j in range(h):rope(cx+dx,18-j,-1 if dx<0 else 1)
d.line([(cx,18),(cx,24)],fill=(104,72,50,255))
im.resize((1024,1024),Image.NEAREST).save('pw2_1024.png')
im.convert('RGB').resize((384,384),Image.NEAREST).save('/home/claude/work/pw2prev.png')

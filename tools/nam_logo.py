"""The title logo of Ñampülekafe, in the style of Kewün's and Kuyfi's: stepped letters in a gold-to-ember gradient with a dark outline
and shadow, a ñimin band of red and white diamonds under them, and a wünelfe star at each end. Writes the PNG into src/boot.js."""
from PIL import Image,ImageDraw
import base64,io,re,sys
F={'K':["X...X","X..X.","X.X..","XX...","X.X..","X..X.","X...X"],
   'U':["X...X","X...X","X...X","X...X","X...X","X...X",".XXX."],
   'Y':["X...X","X...X",".X.X.","..X..","..X..","..X..","..X.."],
   'F':["XXXXX","X....","X....","XXXX.","X....","X....","X...."],
   'I':["XXX",".X.",".X.",".X.",".X.",".X.","XXX"],
   'M':["X...X","XX.XX","X.X.X","X.X.X","X...X","X...X","X...X"],
   'A':[".XXX.","X...X","X...X","XXXXX","X...X","X...X","X...X"],
   'P':["XXXX.","X...X","X...X","XXXX.","X....","X....","X...."],
   'N':["X....X","XX...X","X.X..X","X..X.X","X...XX","X....X","X....X"],
   'L':["X...."]*6+["XXXXX"],
   'E':["XXXXX","X....","X....","XXXX.","X....","X....","XXXXX"],
   ' ':["..","..","..","..","..","..",".."]}
F['Ñ']=F['N'];F['Ü']=F['U']
S=3;TXT='ÑAMPÜLEKAFE'
W=sum((len(F[c][0])*S+S) for c in TXT)-S;H=7*S
PAD=22;IW=W+PAD*2+4;IH=50
im=Image.new('RGBA',(IW,IH),(0,0,0,0));px=im.load()
def grad(y):   # top pale gold to bottom ember
    t=y/(H-1);a=(255,240,196);b=(214,98,32);return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))+(255,)
OUT=(58,24,10,255);SH=(40,16,8,255)
x0=PAD+2;y0=13
mask=set()
x=x0
for c in TXT:
    g=F[c]
    for r,row in enumerate(g):
        for q,ch in enumerate(row):
            if ch=='X':
                for dy in range(S):
                    for dx in range(S):mask.add((x+q*S+dx,y0+r*S+dy))
    MK={'Ñ':[(a,b) for b,r in((-9,[(3,7)]),(-8,[(2,9),(14,16)]),(-7,[(1,16)]),(-6,[(1,3),(6,15)]),(-5,[(9,13)])) for u,v in r for a in range(u,v)],'Ü':[(a+b,-c) for a in(2,10) for b in range(3) for c in(5,6,7)]}
    for a,b in MK.get(c,[]):mask.add((x+a,y0+b))
    x+=len(g[0])*S+S
# chamfer the corners of every stroke, so the letters step like woven trarikan instead of sitting as blocks
bridge=set()   # first join the diagonal steps so a chamfered diagonal stays one stroke
for (X,Y) in list(mask):
    for (dx,dy) in [(1,1),(-1,1)]:
        if (X+dx,Y+dy) in mask and (X+dx,Y) not in mask and (X,Y+dy) not in mask:bridge.add((X+dx,Y));bridge.add((X,Y+dy))
mask|=bridge
chip=set()
for (X,Y) in mask:
    if (X,Y) in bridge:continue
    for (dx,dy) in [(-1,-1),(1,-1),(-1,1),(1,1)]:
        if (X+dx,Y) not in mask and (X,Y+dy) not in mask:chip.add((X,Y))
mask-=chip
for (X,Y) in mask:px[X+2,Y+2]=SH               # shadow
for (X,Y) in mask:
    for dx in(-1,0,1):
        for dy in(-1,0,1):px[X+dx,Y+dy]=OUT      # outline
for (X,Y) in mask:px[X,Y]=grad(max(0,Y-y0))           # the gradient fill
for (X,Y) in mask:                               # a bevel: a lighter line along the top edge of each stroke
    if (X,Y-1) not in mask:px[X,Y]=(255,250,225,255)
# the ñimin band
by=y0+H+5;bh=8
for X in range(x0-3,x0+W+3):
    for Y in range(by,by+bh):px[X,Y]=(28,14,10,255)
for i,cx in enumerate(range(x0+1,x0+W-2,9)):
    cy=by+bh//2
    for dy in range(-3,4):
        for dx in range(-3,4):
            if abs(dx)+abs(dy)<=3:px[cx+dx,cy+dy]=(200,40,36,255)
    px[cx,cy]=(255,245,235,255);px[cx-1,cy]=(255,245,235,255);px[cx+1,cy]=(255,245,235,255);px[cx,cy-1]=(255,245,235,255);px[cx,cy+1]=(255,245,235,255)
# wünelfe stars at each end
def star(cx,cy):
    for d in range(1,8):
        a=255 if d<4 else 150
        for (X,Y) in [(cx+d,cy),(cx-d,cy),(cx,cy+d),(cx,cy-d)]:px[X,Y]=(255,214,140,a)
    for d in range(1,5):
        for (X,Y) in [(cx+d,cy+d),(cx-d,cy-d),(cx+d,cy-d),(cx-d,cy+d)]:px[X,Y]=(255,190,110,170)
    px[cx,cy]=(255,255,240,255)
star(10,y0+H//2);star(IW-11,y0+H//2)
im=im.crop(im.getbbox())
buf=io.BytesIO();im.save(buf,'PNG');b64=base64.b64encode(buf.getvalue()).decode()
p='src/boot.js';s=open(p,encoding='utf-8').read()
s=re.sub(r"im\.src='data:image/png;base64,[^']+'","im.src='data:image/png;base64,"+b64+"'",s,count=1)
s=s.replace("cv.setAttribute('aria-label','Kewün Newen')","cv.setAttribute('aria-label','Ñampülekafe')")
open(p,'w',encoding='utf-8').write(s)
im.save('art/nam/logo.png');print(im.size)

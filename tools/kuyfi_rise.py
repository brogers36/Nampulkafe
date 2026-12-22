"""Cut Gemini's whole giant (art/kuyfi/tw_giant_front.png, 2048 square on magenta) into the parts the
rising animation moves on their own: the body, the two arms (each swings at its shoulder) and the
three spheres (each orbits the head). Writes src/kuyrise.js: KRISE = {k: {u: data-url, x, y, w, h}},
x/y/w/h in the 2048 source grid, so the game places every part where it sits in the painting."""
import numpy as np, base64, io, json, os
from PIL import Image
from scipy import ndimage
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'art','kuyfi','tw_giant_front.png');OUT=os.path.join(ROOT,'src','kuyrise.js')
SC=0.56   # stored at 1147 px: sharp enough for the close shots
im=Image.open(SRC).convert('RGB');a=np.array(im).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
mag=(r>150)&(b>150)&(g<r*.55)&(g<b*.55)&(abs(r-b)<70)
alpha=np.where(mag,0,255).astype('uint8')
H,W=alpha.shape;yy,xx=np.mgrid[0:H,0:W]
lab,n=ndimage.label(alpha>0);cen=ndimage.center_of_mass(alpha>0,lab,range(1,n+1));size=ndimage.sum(alpha>0,lab,range(1,n+1))
# the spheres with their trails and broken bits: every loose piece whose centre lies in that sphere's zone
ZONES={'s_moon':(150,230,620,880),'s_sun':(1120,90,1660,560),'s_violet':(1500,440,1960,1150)}   # x0,y0,x1,y1
part={k:np.zeros_like(alpha,bool) for k in ZONES}
main=1+int(np.argmax(size))
for i,(cy,cx) in enumerate(cen,1):
    if i==main:continue
    for k,(x0,y0,x1,y1) in ZONES.items():
        if x0<=cx<=x1 and y0<=cy<=y1:part[k]|=lab==i
# loose pieces joined to the body by a trail: the sun crescent above the crown's right edge, the violet sphere beyond the right shoulder
part['s_sun']|=(lab==main)&(((xx>1300)&(yy<420))|((xx>1250)&(yy<200)))
part['s_violet']|=(lab==main)&(xx>1640)&(yy<880)
taken=np.zeros_like(alpha,bool)
for k in part:taken|=part[k]
body=(alpha>0)&~taken
# the arms: the shoulder boulder (a disc about its centre, which is the pivot) and everything outside the armpit line below it
PL,PR,RAD=(530,745),(1510,745),112
discL=((xx-PL[0])**2+(yy-PL[1])**2)<RAD**2;discR=((xx-PR[0])**2+(yy-PR[1])**2)<RAD**2
outL=(yy>820)&(((yy<1000)&(xx<650))|((yy>=1000)&(yy<1120)&(xx<640))|((yy>=1120)&(xx<595)))
outR=(yy>820)&(((yy<1000)&(xx>1400))|((yy>=1000)&(yy<1120)&(xx>1410))|((yy>=1120)&(xx>1455)))
armL=body&(discL|outL);armR=body&(discR|outR)
# the boulders stay in the body as well, so nothing opens behind an arm as it swings
bodyK=body&~((armL&~discL)|(armR&~discR))
def pack(m):
    ys,xs=np.where(m);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    rgba=np.dstack([a[y0:y1,x0:x1],np.where(m[y0:y1,x0:x1],255,0)]).astype('uint8')
    p=Image.fromarray(rgba,'RGBA');w,h=p.size;p=p.resize((max(1,round(w*SC)),max(1,round(h*SC))),Image.LANCZOS)
    bf=io.BytesIO();p.save(bf,'WEBP',quality=86,method=6,alpha_quality=90)
    return {'u':'data:image/webp;base64,'+base64.b64encode(bf.getvalue()).decode(),'x':int(x0),'y':int(y0),'w':int(x1-x0),'h':int(y1-y0)}
D={'body':pack(bodyK),'armL':pack(armL),'armR':pack(armR)}
for k in part:D[k]=pack(part[k])
D['pivL']=list(PL);D['pivR']=list(PR);D['head']=[1024,700]
open(OUT,'w').write('/* built by tools/kuyfi_rise.py from art/kuyfi/tw_giant_front.png: the giant in parts, for the rising */\nconst KRISE='+json.dumps(D)+';\n')
print({k:(v['x'],v['y'],v['w'],v['h'],len(v['u'])//1024) for k,v in D.items() if isinstance(v,dict)},os.path.getsize(OUT)//1024,'KB')
# a check picture of the parts in colour
chk=np.zeros((H,W,3),'uint8')+20
for m,c in [(bodyK,(120,120,120)),(armL,(60,160,220)),(armR,(220,160,60)),(part['s_moon'],(240,240,240)),(part['s_sun'],(250,140,40)),(part['s_violet'],(170,80,240))]:chk[m]=c
Image.fromarray(chk).resize((768,768)).save('/home/claude/work/tw/parts.png')

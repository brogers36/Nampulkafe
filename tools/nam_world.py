"""The open world of Ñampülekafe: one Wallmapu, three times (Dec 22, Brandon: "let's make this an open world... like Petu Mongeleiñ").
The same land is written three times: k = kuyfi (the past), f = fantepu (now), z = the future. What changes with the time is what
opens and closes the way: bridges, fords, snow in the passes, forests, dry rivers. Output: src/namworldrows.js (NWROWS, NWPTS, NWZONE).
  python3 tools/nam_world.py"""
import math,json,os,random
from collections import deque
W,H=100,92;R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def h2(x,y,k):
    n=(x*374761393+y*668265263+k*1274126177)&0xffffffff;n=((n^(n>>13))*1274126177)&0xffffffff;return ((n^(n>>16))&0xffff)/65535
def vn(x,y,s,k):
    gx,gy=math.floor(x/s),math.floor(y/s);u,v=x/s-gx,y/s-gy;u=u*u*(3-2*u);v=v*v*(3-2*v)
    a,b,c,d=h2(gx,gy,k),h2(gx+1,gy,k),h2(gx,gy+1,k),h2(gx+1,gy+1,k);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v
P=dict(vin=(19,9),con=(19,23),pew=(53,33),wheat=(37,40),kim=(29,52),tem=(43,61),laf=(18,56),wil=(33,82),pue=(85,49))
RIFT=dict(vin=(24,12),con=(25,26),pew=(49,36),wheat=(42,44),kim=(25,49),tem=(48,64),wil=(38,79),pue=(80,53))
coast=lambda y:11+4*vn(3,y,9,1)+1.5*vn(7,y,3,2)-(3 if 20<y<27 else 0)
andes=lambda y:66+3*(vn(5,y,14,3)-.5)*2
bio=lambda x:26+2.6*math.sin(x/7)+(x-40)*.02
kag=lambda x:66+2.4*math.sin(x/6+1)-(x-30)*.12
spine=lambda y:45+3.2*math.sin(y/9)
def zone(x,y):
    a=andes(y)+(vn(x,y,5,21)-.5)*5
    if x>a+5:return 'p'                      # Puelmapu, the steppe
    if x>a-15-(4 if 26<y<42 else 0):return 'c'   # the cordillera
    if y>70+(vn(x,y,6,22)-.5)*6:return 'w'   # Willimapu
    if 33<y+(vn(x,y,5,23)-.5)*5<48 and x>27:return 'n'  # the wheat lands
    return 'l'                               # the coast and the valley
Z=[''.join(zone(x,y) for x in range(W)) for y in range(H)]
def seg(a,b,k,wob=1.6):
    """a wandering line of tiles from a to b"""
    n=int(max(abs(a[0]-b[0]),abs(a[1]-b[1]))*2)+1;o=[]
    for i in range(n+1):
        t=i/n;e=math.sin(t*math.pi);x=a[0]+(b[0]-a[0])*t+(vn(i,k,9,31)-.5)*2*wob*e*1.6;y=a[1]+(b[1]-a[1])*t+(vn(i,k,8,32)-.5)*2*wob*e*1.6;o.append((round(x),round(y)))
    out=[o[0]]
    for q in o[1:]:
        while out[-1]!=q:
            x,y=out[-1];out.append((x+(q[0]>x)-(q[0]<x),y) if q[0]!=x else (x,y+(q[1]>y)-(q[1]<y)))
    return out
PT={}                                         # places by name -> [x,y,era]
def build(era):
    g=[[',']*W for _ in range(H)]
    def put(x,y,c):
        if 0<=x<W and 0<=y<H:g[y][x]=c
    water=set()
    for y in range(H):
        for x in range(W):
            z=Z[y][x];n=vn(x,y,6,41)*.7+vn(x,y,2.5,42)*.3
            dens={'k':{'l':.47,'n':.7,'c':.5,'w':.42,'p':.86},'f':{'l':.62,'n':.76,'c':.56,'w':.5,'p':.88},'z':{'l':.7,'n':.8,'c':.66,'w':.6,'p':.9}}[era][z]
            c='.' if z=='c' and era=='k' else ','
            if n>dens:c='T' if z!='p' else '#'
            elif h2(x,y,43)<(.02 if z in 'lw' else .012):c='"'
            elif h2(x,y,44)<(.02 if z in 'cp' else .006):c='#'
            if x<coast(y):c='~'
            elif x<coast(y)+2.2 and c!='#':c='.'
            a=andes(y)
            if abs(x-a)<4.2+vn(x,y,4,45)*1.6:c='#' if h2(x,y,46)<.5 else 'T'
            g[y][x]=c
    # rivers: k two tiles; f two tiles; z: the Biobío is a dry bed, the Kagtün has spread
    for x in range(8,63):
        for fn,name in((bio,'b'),(kag,'k')):
            y0=fn(x);w=1.1 if name=='b' else (2.6 if era=='z' else 1.1)
            if name=='k' and x>58:continue
            for y in range(int(y0-w-1),int(y0+w+2)):
                if abs(y-y0)<=w and 0<=y<H and x>=coast(y)-1:
                    g[y][x]='.' if (era=='z' and name=='b') else '~';water.add((x,y))
    lake=(27,78)
    for y in range(H):
        for x in range(W):
            if ((x-lake[0])/6)**2+((y-lake[1])/3.2)**2<1+.5*(vn(x,y,3,47)-.5):g[y][x]='~';water.add((x,y))
    def road(path,ch='=',bridge=False,wide=False):
        for x,y in path:
            for dx in((0,1) if wide else (0,)):
                X=x+dx
                if not(0<X<W-1 and 0<y<H-1):continue
                if (X,y) in water or g[y][X]=='~':
                    if bridge:g[y][X]='b'
                    elif (X,y) in water and era=='z' and g[y][X]=='.':pass
                    continue
                g[y][X]=ch
                for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                    if g[y+b][X+a] in 'T#':g[y+b][X+a]='.' if (Z[y+b][X+a]=='c' and era=='k') else ','
    sp=[(round(spine(y)),y) for y in range(5,88)];full=[sp[0]]
    for q in sp[1:]:
        while full[-1]!=q:
            x,y=full[-1];full.append((x+(q[0]>x)-(q[0]<x),y) if q[0]!=x else (x,y+1))
    at=lambda y:(round(spine(y)),y)
    br=era=='f'
    road(full,bridge=br,wide=br)
    road(seg(at(10),(P['vin'][0]+4,11),1),bridge=br);road(seg(at(21),(P['con'][0]+4,24),2),bridge=br)
    road(seg(at(33),(P['pew'][0]-1,35),3),bridge=br);road(seg(at(42),(P['wheat'][0]+2,43),4),bridge=br)
    road(seg(at(51),(P['kim'][0],54),5),bridge=br);road(seg((29,54),(P['laf'][0]+2,57),6),bridge=br)
    road(seg(at(62),(P['tem'][0]+2,63),7),bridge=br);road(seg(at(81),(P['wil'][0]+2,83),8),bridge=br)
    road(seg((78,20),(80,53),9),bridge=br);road(seg((80,53),(80,76),10),bridge=br);road(seg((80,51),(84,51),11))
    # the passes over the Andes: north (y 20) now, by road; south (y 74) in the future, by the old tunnel; both under snow in the past
    if era=='f':road(seg(at(20),(78,20),12,1.0),wide=False)
    if era=='z':road(seg(at(74),(80,76),13,1.0))
    # fords of the past: one shallow on each river, away from the road
    if era=='k':
        for fx,fn in((33,bio),(52,kag)):
            y0=fn(fx)
            for y in range(int(y0-3),int(y0+5)):
                for x in(fx,fx+1):g[y][x]='.'
            road(seg((fx,int(y0-4)),at(int(y0-4)),14+fx));road(seg((fx,int(y0+5)),at(int(y0+5)),15+fx))
    if era=='z':                              # in the future the Kagtün is crossed on what is left of a line of cars and slabs
        for y in range(int(kag(24)-4),int(kag(24)+5)):g[y][24]='b';g[y][25]='b'
        road(seg((24,int(kag(24)-5)),(29,54),16));road(seg((24,int(kag(24)+5)),at(72),17))
    def clear(cx,cy,rx,ry,ch=None):
        for y in range(cy-ry,cy+ry+1):
            for x in range(cx-rx,cx+rx+1):
                if 0<x<W-1 and 0<y<H-1 and ((x-cx)/(rx+.3))**2+((y-cy)/(ry+.3))**2<=1.15 and g[y][x] in 'T#"':g[y][x]=ch or ('.' if Z[y][x]=='c' and era=='k' else ',')
    def rect(x,y,w,h,ch):
        for b in range(h):
            for a in range(w):put(x+a,y+b,ch)
    def ruka(x,y,w=3):
        clear(x+1,y+2,3,2);rect(x,y,w,2,'R')
    def block(x,y,w,h):rect(x,y,w,h,'h')
    def city(cx,cy,big):
        n=3 if big else 2
        for j in range(n):
            for i in range(n+1):
                x=cx-8+i*5+(i%2 if not big else 0);y=cy-6+j*5
                for yy in range(y-1,y+4):
                    for xx in range(x-1,x+5):
                        if 0<xx<W-1 and 0<yy<H-1 and g[yy][xx]!='~':g[yy][xx]='='
                if all(g[yy][xx]=='=' for yy in range(y,y+3) for xx in range(x,x+3)):
                    block(x,y+1,3+(h2(i,j,51)<.5 and 0),2)
                    if h2(i,j,52)<.6 and g[y+3][x+3]=='=':put(x+3,y+3,'l')
    kx={}
    # the places
    if era=='k':
        x,y=P['pew'];clear(x,y+1,5,4,'.');ruka(x-3,y-2);ruka(x+2,y-3);put(x+1,y+2,'e' if 0 else '.')
        x,y=P['wheat'];clear(x,y,9,6)
        for yy in range(y-5,y+3):
            for xx in range(x-9,x+3):
                if g[yy][xx] in ',"T#' and (xx+(yy//4))%7!=0:g[yy][xx]='W'
        ruka(x+5,y-6);ruka(x-10,y+5);put(x+3,y+4,'F')
        x,y=P['kim'];clear(x,y,5,4);block(x-2,y-2,5,2);put(x+4,y+2,'F')
        x,y=P['laf'];clear(x,y,4,4);ruka(x-1,y-3);ruka(x+3,y-1);put(x+1,y+2,'F')
        x,y=P['wil'];clear(x,y,4,3);ruka(x-1,y-2);x,y=P['pue'];clear(x,y,5,4);ruka(x-1,y-2);ruka(x+4,y);put(x-2,y+2,'F')
        x,y=P['tem'];clear(x,y,6,4);ruka(x-5,y-2);ruka(x-1,y-3);ruka(x-5,y+2);put(x,y+2,'F')
    else:
        city(*P['con'],era=='z');city(*P['tem'],True);city(*P['vin'],era=='z')
        x,y=P['kim'];clear(x,y,5,4);block(x-2,y-2,5,2)
        x,y=P['wil'];clear(x,y,4,3);block(x-1,y-2,3,2);put(x+3,y+1,'F')
        x,y=P['pue'];clear(x,y,5,4);(ruka if era=='f' else lambda a,b:block(a,b,3,2))(x-1,y-2);put(x-3,y+2,'F')
        x,y=P['pew'];clear(x,y+1,5,4);ruka(x-3,y-2) if era=='f' else None;put(x+1,y+3,'F')
        x,y=P['laf'];clear(x,y,4,4);ruka(x-1,y-3) if era=='f' else None;put(x+1,y+2,'F')
        x,y=P['wheat'];clear(x,y,8,5)
        if era=='f':
            for yy in range(y-4,y+1):
                for xx in range(x-8,x+1):
                    if g[yy][xx] in ',"T#' and xx%5:g[yy][xx]='W'
        put(x+3,y+4,'F')
    # the cracks in time: open ground in every time
    for k,(x,y) in RIFT.items():
        for a in(-1,0,1):
            for b in(-1,0,1):
                if g[y+b][x+a] in 'T#"~hRWl':g[y+b][x+a]='.' if Z[y][x]=='c' and era=='k' else ','
        g[y][x]=','if not(Z[y][x]=='c' and era=='k') else '.'
    # hidden places: closed in two times, open in one
    for i,(x,y,op,shut) in enumerate(POCK):
        for a in range(-2,3):
            for b in range(-2,3):
                X,Y=x+a,y+b
                if max(abs(a),abs(b))==2:g[Y][X]=shut if era!=op else (',' if g[Y][X] in 'T#~"hW' else g[Y][X])
                else:g[Y][X]=','
        if era==op:g[y][x]='C'
    for x in range(W):g[0][x]='~' if g[1][x]=='~' else 'T';g[H-1][x]='~' if g[H-2][x]=='~' else 'T'
    for y in range(H):g[y][W-1]='#';g[y][0]='~'
    return g
# x, y, the time in which it is open, what closes it in the others
POCK=[(30,30,'z','#'),(17,38,'k','T'),(57,46,'f','#'),(38,71,'z','T'),(90,30,'f','#'),(37,14,'k','T'),(74,64,'z','#'),(41,86,'k','T')]
G={e:build(e) for e in 'kfz'}
WALK=set('.,"=b')
def flood(starts):
    seen=set(starts);q=deque(starts)
    while q:
        e,x,y=q.popleft();n=[(e,x+a,y+b) for a,b in((1,0),(-1,0),(0,1),(0,-1))]
        if (x,y) in RIFT.values():n+=[(o,x,y) for o in 'kfz']
        for s in n:
            o,X,Y=s
            if s in seen or not(0<=X<W and 0<=Y<H) or G[o][Y][X] not in WALK:continue
            seen.add(s);q.append(s)
    return seen
S=flood([('k',)+RIFT['pew']])
def near(e,x,y):return any((e,x+a,y+b) in S for a in range(-3,4) for b in range(-3,4))
for e in 'kfz':
    tot=sum(c in WALK for r in G[e] for c in r);ok=sum(1 for s in S if s[0]==e);print(e,'walkable',tot,'reached',ok)
    for k,p in {**{'rift '+k:v for k,v in RIFT.items()},**P}.items():
        if not near(e,*p):print('   unreachable',e,k)
    # one time alone, from the wheat fields: what needs a crossing in time
    seen={('%s'%e,)+RIFT['wheat']};q=deque(seen)
    while q:
        _,x,y=q.popleft()
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            s=(e,x+a,y+b)
            if s not in seen and 0<=x+a<W and 0<=y+b<H and G[e][y+b][x+a] in WALK:seen.add(s);q.append(s)
    print('   on foot from the wheat:',[k for k,v in RIFT.items() if (e,)+v in seen])
for i,(x,y,op,sh) in enumerate(POCK):print('hidden',i,op,any((op,x+a,y+b) in S for a,b in((1,0),(-1,0),(0,1),(0,-1))),[e for e in 'kfz' if e!=op and any((e,x+a,y+b) in S for a in(-1,0,1) for b in(-1,0,1))])
rows={e:[''.join(r) for r in G[e]] for e in 'kfz'}
open(R+'/src/namworldrows.js','w',encoding='utf-8').write('/* made by tools/nam_world.py: Wallmapu in three times (k kuyfi, f fantepu, z the future) */\nconst NWROWS='+json.dumps(rows,ensure_ascii=False)+';\nconst NWZONE='+json.dumps(Z)+';\nconst NWPTS='+json.dumps({'P':P,'RIFT':RIFT,'POCK':[list(p) for p in POCK]})+';\n')
from PIL import Image
C={'~':(52,96,180),'.':(214,204,170),',':(92,150,70),'T':(28,74,40),'#':(120,120,126),'=':(190,150,100),'b':(150,96,50),'W':(226,190,80),'R':(150,60,30),'h':(90,90,110),'F':(255,90,20),'C':(255,0,200),'"':(60,120,50),'l':(255,240,120)}
im=Image.new('RGB',(W*3+8,H));
for i,e in enumerate('kfz'):
    for y in range(H):
        for x in range(W):
            c=C[G[e][y][x]];z=Z[y][x]
            if c==C[',']:c={'n':(176,164,80),'c':(130,150,130),'p':(200,176,110),'w':(60,130,80),'l':c}[z]
            if e=='k' and z=='c' and G[e][y][x]=='.':c=(236,242,250)
            im.putpixel((x+i*(W+4),y),c)
    for k,(x,y) in RIFT.items():im.putpixel((x+i*(W+4),y),(255,0,255))
im.resize((im.width*5,im.height*5),0).save('/home/claude/work/world.png')

"""The painted stone and things of Ñampulkafe's dungeons, the painted town, and the way the wekufü move on the map -> src/namdgart.js
  skins   pire  the snow cave: the frozen stone of Kuyfi's caves recut in deep blue, with songs caught in the crystals
          term  the terminal of Concepción: worn terrazzo, tiled walls, concrete (made here), benches, cases, ticket machines (tools/namfoes)
  town    art/nam/sheets/town_houses.png, town_shops.png (Brandon's), cut at the widths the maps use
  walks   n2*, n3*: rendered phases (tools/nam_foes.py); n1wem: the painted huemul with its legs moved; n1chi: its painted wing beats
Usage: python3 tools/nam_dgart.py"""
import os,sys,io,json,base64,subprocess,tempfile,numpy as np,cv2
HERE=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(HERE);sys.path.insert(0,HERE)
import nam_sheets as NS
uri=NS.uri
def dec(u):a=cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),np.uint8),cv2.IMREAD_UNCHANGED);a=a if a.shape[2]==4 else np.dstack([a,np.full(a.shape[:2],255,np.uint8)]);return cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)
def grab(f,name):
    s=open(R+'/src/'+f,encoding='utf-8').read();i=s.index(name+'=')+len(name)+1;return json.JSONDecoder().raw_decode(s[i:])[0]
def tone(a,lo,mid,hi,k=1.):   # recolour by light: dark, middle and light of the new stone
    g=a[...,:3].astype(np.float32)@np.float32([.3,.59,.11])/255;g=np.clip((g-np.percentile(g,2))/(np.percentile(g,98)-np.percentile(g,2)),0,1)[...,None]
    lo,mid,hi=[np.float32(c) for c in(lo,mid,hi)];c=np.where(g<.5,lo+(mid-lo)*g*2,mid+(hi-mid)*(g*2-1));o=a.copy();o[...,:3]=np.clip(a[...,:3]*(1-k)+c*k,0,255);return o
rng=np.random.RandomState(5)
def noise(n,s):
    g=rng.rand(n//s+1,n//s+1).astype(np.float32);g[-1]=g[0];g[:,-1]=g[:,0];return cv2.resize(g,(n+s,n+s),interpolation=cv2.INTER_CUBIC)[:n,:n]
def quant(c,n):px=c.reshape(-1,3).astype(np.float32);cv2.setRNGSeed(3);_,l,k=cv2.kmeans(px,n,None,(3,25,1),2,cv2.KMEANS_PP_CENTERS);return np.dstack([k[l.ravel()].reshape(c.shape).astype(np.uint8),np.full(c.shape[:2],255,np.uint8)])
def term_floor():
    N=96;c=np.zeros((N,N,3),np.float32);b=noise(N,12)*.6+noise(N,5)*.4
    for y in range(N):
        for x in range(N):
            tx,ty=x//32,y//32;u,v=x%32,y%32;k=.9+.1*((tx*7+ty*5)%3)/2;col=np.float32([146,140,132])*k*(.82+.3*b[y,x]);r=rng.rand()
            if r<.05:col=col*.66
            elif r<.1:col=np.float32([196,186,170])
            elif r<.115:col=np.float32([150,96,74])
            if u==0 or v==0:col=np.float32([70,66,68])
            elif u==1 or v==1:col=col*1.2
            elif u==31 or v==31:col=col*.78
            c[y,x]=col
    for pts in([(4,40),(12,46),(16,55),(27,60)],[(70,6),(74,16),(84,22)],[(40,84),(50,80),(58,86)]):
        for a,bb in zip(pts,pts[1:]):cv2.line(c,a,bb,(84,78,78),1);cv2.line(c,(a[0],a[1]+1),(bb[0],bb[1]+1),(176,168,158),1)
    cv2.ellipse(c,(52,48),(9,5),0,0,360,(104,98,98),-1);cv2.ellipse(c,(50,47),(5,2),0,0,360,(126,122,124),-1)
    return quant(np.clip(c,0,255),26)
def term_wall():
    N=96;c=np.zeros((N,N,3),np.float32);b=noise(N,16)
    for y in range(N):
        v=y%32;row=v//8
        for x in range(N):
            u=x%12;w=v%8;cream=np.float32([222,210,178]);col=cream*(.86+.22*b[y,x])
            if row==2:col=np.float32([32,124,122])*(.85+.3*b[y,x])
            if row==3:col=np.float32([112,104,98])*(.85+.3*b[y,x])
            if u==0 or w==0:col=col*.55
            elif u==1 or w==1:col=np.minimum(col*1.18,255)
            elif u==11 or w==7:col=col*.82
            col*=1-.35*max(0,(b[(y+31)%N,(x*2)%N]-.62)/.38);c[y,x]=col
    for x0,y0,w,h,p in((14,40,17,17,(196,70,56)),(62,38,20,15,(232,196,84)),(38,7,14,16,(84,120,176)),(70,70,15,17,(226,222,206)),(10,72,20,13,(70,150,110))):   # posters whose words have gone
        cv2.rectangle(c,(x0,y0),(x0+w,y0+h),(60,54,52),-1);cv2.rectangle(c,(x0+1,y0+1),(x0+w-1,y0+h-1),p,-1);cv2.rectangle(c,(x0+3,y0+3),(x0+w-3,y0+h//2),tuple(int(q*.72) for q in p),-1)
        for k in range(2):cv2.line(c,(x0+3,y0+h//2+3+k*3),(x0+w-4-k*4,y0+h//2+3+k*3),tuple(int(min(255,q*1.25)) for q in p),1)
        cv2.fillPoly(c,[np.int32([(x0+w,y0),(x0+w-5,y0),(x0+w,y0+5)])],(222,210,178))
    return quant(np.clip(c,0,255),36)
def term_top():
    N=96;b=noise(N,12)*.6+noise(N,4)*.4;c=np.float32([128,124,132])*(.7+.5*b[...,None])
    for y in(14,62):
        for d,k in enumerate((.4,1.25,1.5,1.2,.9,.6,.35)):c[y+d]=np.float32([128,136,150])*k
        for x in(10,58):c[y-1:y+8,x:x+4]=np.float32([84,88,100]);c[y-1:y+1,x:x+4]=np.float32([170,176,190])
    for x in(30,):
        for d,k in enumerate((.4,1.2,1.4,1.,.7,.35)):c[:,x+d]=np.where((np.arange(N)[:,None]%62>13)&(np.arange(N)[:,None]%62<22),c[:,x+d],np.float32([158,96,66])*k)
    for y in range(0,96,48):c[y]=c[y]*.5;c[y+1]*=1.2
    return quant(np.clip(c,0,255),24)
def rend(m,cx,cy,h,ht,f=0,n=30):
    X=os.path.join(T,'foes');N=700;p=os.path.join(T,'o');subprocess.check_call([X,str(m),str(f),str(N),str(N),p,str(cx),str(cy),str(h/N)]);a=np.fromfile(p,np.uint8).reshape(N,N,4);ys,xs=np.where(a[...,3]>0);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    k=2*ht/a.shape[0];o=NS.small(a[...,:3].astype(np.float32),a[...,3]>0,k);al=o[...,3]>0;q=np.pad(o,((1,1),(1,1),(0,0)));kk=np.pad(al,1);ring=cv2.dilate(kk.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~kk;q[ring]=(24,24,40,255);return q
def huemul():
    """the painted huemul walking: the body from its first frame, each leg turned about its hip, the far pair darker"""
    c,m=NS.cells(NS.S+'n1wem.png',2,2)[0];x0,y0,x1,y1=NS.box(m);c=c[y0:y1,x0:x1].astype(np.float32);m=m[y0:y1,x0:x1];H,W=m.shape;a=np.dstack([c,m*255.]).astype(np.float32)
    # where the legs come out of the body: columns of the lowest third
    ly=int(H*.70);low=(m[int(H*.9):]).any(axis=0);xs=np.where(low)[0];gr=np.split(xs,np.where(np.diff(xs)>4)[0]+1);cen=[int(g.mean()) for g in gr if len(g)>5];return a,ly,cen
def main():
    global T;T=tempfile.mkdtemp();subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',os.path.join(T,'foes'),'-lm'])
    KCA=grab('kuycaveart.js','KCA');o={};t={}
    I=[dec(u) for u in KCA['t']['ifun']];A=[dec(u) for u in KCA['t']['awki']]
    t['pire']=[uri(tone(A[2],(30,58,104),(84,134,186),(206,234,250),.9)),uri(tone(I[1],(16,34,78),(66,122,184),(232,248,255),.85)),uri(tone(I[2],(40,72,122),(120,168,212),(250,253,255),.8))]
    t['term']=[uri(term_floor()),uri(term_wall()),uri(term_top())]
    for k in('ifun0','ifun1','ifun3'):
        a=tone(dec(KCA['o'][k][0]),(24,50,110),(96,168,222),(240,252,255),.7);o['pire'+k[-1]]=[uri(a)]+KCA['o'][k][1:]
    def ob(k,m,cx,cy,h,ht,f=0):a=rend(m,cx,cy,h,ht,f);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    ob('pires',2,0,-.05,2.6,27)
    ob('term0',30,0,-.1,2.4,17);ob('term1',31,.1,0,2.2,21);ob('term2',32,0,-.1,2.4,30);ob('term3',33,0,-.1,1.7,18);ob('stop',34,0,0,2.7,33)
    ob('oven',38,0,.1,2.9,44);ob('shelf',39,0,0,2.4,38);ob('chair',40,0,-.1,1.9,26);ob('nodoor',41,0,.05,2.9,38)
    d={}
    for ch,m in(('K',35),('L',36),('E',37),('G',37)):a=rend(m,0,0,2.9,27);d['term_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    # the town
    TW={}
    for fn,pre in(('town_houses','h'),('town_shops','s')):
        cl=NS.cells(NS.S+fn+'.png',3,2)
        for i,(c,m) in enumerate(cl):
            x0,y0,x1,y1=NS.box(m);c2,m2=c[y0:y1,x0:x1],m[y0:y1,x0:x1]
            for wd,px in((3,60),(5,82)):TW[pre+str(i)+'_'+str(wd)]=uri(NS.small(c2,m2,2*px/(x1-x0)))
    # moving on the map
    W=json.load(open(R+'/tools/namwalk_sdf.json'))
    cl=NS.cells(NS.S+'n1chi.png',2,2);fr=[]
    inf=[NS.body(m) for _,m in cl[:3]];bx=[NS.box(m) for _,m in cl[:3]];hw=max(max(i[1][0]-b[0],b[2]-i[1][0]) for i,b in zip(inf,bx));hv=max(max(i[1][1]-b[1],b[3]-i[1][1]) for i,b in zip(inf,bx))
    for f in(0,1,0,2):cc=inf[f][1];fr.append(uri(NS.small(*NS.crop(*cl[f],int(cc[0]-hw),int(cc[1]-hv),int(cc[0]+hw),int(cc[1]+hv)),70/(2*hv))))
    W['n1chi']=fr
    a,ly,cen=huemul();H,Wd=a.shape[:2];body=a.copy();body[ly+6:,:]=0;legs=[];ed=[0]+[(p+q)//2 for p,q in zip(cen,cen[1:])]+[Wd]
    for i,cx in enumerate(cen):L=np.zeros_like(a);L[ly-14:,ed[i]:ed[i+1]]=a[ly-14:,ed[i]:ed[i+1]];legs.append((L,cx))
    n=len(legs);pad=40;fr=[]
    for f in range(4):
        cv=np.zeros((H+20,Wd+2*pad,4),np.float32);bob=(0,5,0,5)[f]
        def put(img,dx,dy,k=1.):
            M=np.float32([[1,0,pad+dx],[0,1,10+dy]]);w=cv2.warpAffine(img,M,(Wd+2*pad,H+20),flags=cv2.INTER_LINEAR);al=w[...,3:]/255>.5;cv[:]=np.where(al,np.dstack([w[...,:3]*k,w[...,3:]]),cv)
        for far in(1,0):
            for i,(L,cx) in enumerate(legs):
                if i%2!=far and n>2:continue
                ph=f*np.pi/2+(0 if i in(0,3) else np.pi);ang=17*np.sin(ph);lift=max(0,np.cos(ph))*13
                M=cv2.getRotationMatrix2D((float(cx),float(ly-10)),ang,1);w=cv2.warpAffine(L,M,(Wd,H),flags=cv2.INTER_LINEAR);w[:ly-4]=np.where(w[:ly-4,:,3:]>0,0,w[:ly-4]);put(w,0,-lift-bob*.3,.8 if far else 1.)
        put(body,0,-bob);m=cv[...,3]>127;fr.append((cv[...,:3].copy(),m))
    ys,xs=np.where(np.any([m for _,m in fr],axis=0));W['n1wem']=[uri(NS.small(c[ys.min():ys.max()+1,xs.min():xs.max()+1],m[ys.min():ys.max()+1,xs.min():xs.max()+1],82/H)) for c,m in fr]
    # Kallfütrewa in battle, twice the size: 0-3 standing (his walk, left), 4-7 run, 8 leap, 9 brace, 10 bark, 11 sniff, 12 struck
    WL=NS.cells(R+'/art/nam/walk_kallfutrewa.png',4,4)[:4];TB=NS.cells(NS.S+'tumble_kallfutrewa.png',4,3);DB=[]
    hw=np.median([NS.box(m)[3]-NS.box(m)[1] for _,m in WL]);ht=np.median([NS.box(m)[3]-NS.box(m)[1] for _,m in TB[4:8]])
    for (c,m),k in [(q,80/hw) for q in WL]+[(TB[i],76/ht) for i in(4,5,6,7,0,9,10,11,3)]:
        x0,y0,x1,y1=NS.box(m);cx=int(NS.body(m)[1][0]);w=max(cx-x0,x1-cx);a=NS.small(*NS.crop(c,m,cx-w,y0,cx+w,y1),k);DB.append(uri(a))
    js='/* made by tools/nam_dgart.py: the stone and the things of the dungeons, the painted town, and the wekufü moving on the map */\nconst NMDG='+json.dumps({'t':t,'o':o,'d':d})+',NMTOWN='+json.dumps(TW)+',NMWALK='+json.dumps(W)+',NMDOGB='+json.dumps(DB)+';\n'
    open(R+'/src/namdgart.js','w',encoding='utf-8').write(js);print('namdgart',len(js)//1000,'KB legs',n,cen)
    # a look at it all
    B=np.full((980,1560,3),(70,110,80),np.uint8)
    def pt(u,x,y,z=1):
        if x>1400:return 0
        q=dec(u);q=cv2.resize(q,None,fx=z,fy=z,interpolation=cv2.INTER_NEAREST);h,w=q.shape[:2];h=min(h,980-y);w=min(w,1560-x);q=q[:h,:w];k=q[...,3]>0;B[y:y+h,x:x+w][k]=q[k][:,:3];return w
    for r,k in enumerate(t):
        for i,u in enumerate(t[k]):pt(u,i*195+r*590,0,2)
    x=0
    for k in list(o):x+=pt(o[k][0],x,200,2)+6
    for k in d:x+=pt(d[k][0],x,200,2)+6
    x=0
    for k in TW:
        if k.endswith('_5'):
            if x>1380:break
            x+=pt(TW[k],x,340)+4
    x=0
    for k in TW:
        if k.endswith('_3'):x+=pt(TW[k],x,500)+4
    x,y=0,620
    for k in W:
        for u in W[k]:
            if x>1450:x=0;y+=110
            x+=pt(u,x,y)+4
        x+=10
    x=0
    for u in DB:x+=pt(u,x,860)+4
    cv2.imwrite('/home/claude/work/dg.png',B[...,::-1])
if __name__=='__main__':main()

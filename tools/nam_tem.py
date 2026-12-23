"""Nütramkalayay, second half (Dec 23): the tower of Temuco -> src/namtemdata.js
  skins   apt  the flats and the lobby     cbl  the shaft where every message goes by
  things  tools/namfoes/foes.c, 154 to 176      walks  n8bub, n8spi
  people  the neighbours of San Pedro and Candelaria, dressed for a city of neon, each with the device at the ear (until their own sheets are painted)
Usage: python3 tools/nam_foes.py n8   (their battle art), then python3 tools/nam_tem.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
R=D.R;uri=D.uri;rng=np.random.RandomState(52);noise,quant=D.noise,D.quant;N=96
def tiles(base,gap,line,every,lo=.86,hi=.24,sheen=0):
    b=noise(N,24)*.6+noise(N,6)*.4;c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        for x in range(N):
            u,v=x%32,y%32;col=np.float32(base)*(lo+hi*b[y,x])*(1.05 if (x//32+y//32)%2 else .95)
            if sheen and (x+y)%48<5:col=col*1.09
            if u==0 or v==0:col=np.float32(gap)
            elif u==1 or v==1:col=col*1.16
            elif u==31 or v==31:col=col*.82
            c[y,x]=col
    for y0,x0,x1 in every:
        for x in range(x0,x1):
            c[y0,x%N]=line;c[y0-1,x%N]=c[y0-1,x%N]*.5+np.float32(line)*.35;c[y0+1,x%N]=c[y0+1,x%N]*.5+np.float32(line)*.35
    return c
def apt_floor():return quant(np.clip(tiles((92,84,128),(48,42,76),(70,220,240),[]  ,.88,.22,1),0,255),24)
def apt_wall():   # smooth panels, a rail of light at the bottom
    b=noise(N,16);c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        v=y%32
        for x in range(N):
            col=np.float32((66,58,104))*(.86+.26*b[y,x])
            if x%24==0:col=col*.6
            elif x%24==1:col=col*1.2
            if v<4:col=col*.62
            if v==20:col=np.float32((255,110,210))
            elif v in(19,21):col=col*.6+np.float32((255,110,210))*.3
            if v>=27:col=np.float32((34,30,58))*(1.25 if v==27 else 1)
            c[y,x]=col
    return quant(np.clip(c,0,255),24)
def cbl_floor():   # a steel grille over a drop full of moving light
    b=noise(N,12);c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        for x in range(N):
            g=(x%8 in(0,1)) or (y%8 in(0,1));e=x%32<2 or y%32<2;d=noise_lt[y,x]
            col=np.float32((84,88,122))*(.8+.35*b[y,x])*(1.15 if (x%8==0 or y%8==0) else .9) if g else np.float32((20,18,44))+np.float32((20,90,120))*max(0,d-.5)*1.5+np.float32((120,30,110))*max(0,.42-d)*1.5
            if e:col=np.float32((104,108,146))*(.85+.3*b[y,x])
            if (x%32 in(4,28)) and (y%32 in(4,28)):col=np.float32((180,186,214))
            c[y,x]=col
    return quant(np.clip(c,0,255),30)
def cbl_wall():   # bundles of cords, one on top of another, some with a light running in them
    b=noise(N,7);c=np.zeros((N,N,3),np.float32);pal=[(52,46,84),(120,52,58),(44,60,104),(66,54,100),(38,84,104),(92,46,96)]
    for y in range(N):
        v=y%32
        for x in range(N):
            w=v+1.6*np.sin(x/N*6.2832*2+y//32*2)+.7*np.sin(x/N*6.2832*5);k=int(w//5)%6;f=(w%5)/5;s=np.sin(max(0,min(1,f))*3.1416);col=np.float32(pal[k])*(.42+.95*s)*(.88+.24*b[y,x])
            if f>.36 and f<.58 and k in(2,4) and (x+31*k+y//32*17)%48<16:col=np.float32((110,236,255)) if k==4 else np.float32((255,120,216))
            if v<6:col=col*.55
            if v>=28:col=np.float32((26,22,48))
            if x%48<4:col=np.float32((70,74,104))*(1.2 if x%48==0 else .9)
            c[y,x]=col
    return quant(np.clip(c,0,255),32)
noise_lt=noise(N,14)
top=lambda t:uri(quant(np.clip(np.float32(t)*(.6+.7*noise(N,16)[...,None]),0,255),14))
def neon(a,cloth,ear,rim):
    """a frame of a painted sheet: the cloth goes to another colour, night on the shoulders, a light at the ear"""
    a=a.copy();h,w=a.shape[:2];al=a[...,3]>0;f=a[...,:3].astype(np.float32);hs=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV);H,S,V=hs[...,0].astype(int),hs[...,1],hs[...,2]
    skin=(H<16)&(S>70)&(V>90);ys=np.where(al.any(1))[0];y0,y1=ys[0],ys[-1]+1;body=np.zeros((h,w),bool);body[int(y0+(y1-y0)*.40):]=1;k=al&body&~skin&(V>34);l=(f.mean(2)/255)[...,None];tgt=np.float32(cloth)*(.35+1.35*l)
    f=np.where(k[...,None],f*.22+tgt*.78,f*np.float32((.95,.93,1.04)))
    inner=al&~cv2.erode(al.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool);side=inner&~np.roll(al,3,1)&body;f[side]=f[side]*.35+np.float32(rim)*.65
    o=np.dstack([np.clip(f,0,255).astype(np.uint8),a[...,3]])
    if ear:
        hy=int(y0+(y1-y0)*(.29 if ear=='d' else .25));row=np.where(al[hy])[0]
        if len(row):x={'d':row[0],'l':(row[0]+row[-1])//2+2,'u':row[-1]-4}[ear];o[hy-1:hy+3,x:x+3]=(90,236,255,255);o[hy,x:x+2]=(240,255,255,255)
    return o
PEOPLE={'tm_abu':('zoila',(120,70,150),(255,120,216)),'tm_say':('pamela',(40,64,112),(90,236,255)),'tm_lin':('h_est',(110,44,96),(90,236,255)),'tm_pay':('fucha',(60,84,96),(255,190,90)),'tm_v1':('v_enf',(44,92,110),(255,120,216)),'tm_v2':('v_alf',(120,60,70),(90,236,255)),'tm_v3':('v_sop',(96,72,140),(255,190,90))}
PEOPLE.update({k+'0':v for k,v in PEOPLE.items()})   # the same without the device
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={};P={}
    t={'apt':[uri(apt_floor()),uri(apt_wall()),top((46,40,74))],'cbl':[uri(cbl_floor()),uri(cbl_wall()),top((34,30,60))]}
    def ob(k,m,h,ht):a=D.rend(m,0,.1,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for k,m,h,ht in(('tm_lift',154,3,44),('tm_smile',155,3,36),('tm_kofke',156,3.2,46),('tm_relay',157,3.2,30),('tm_pot',158,3,16),('tm_wheat',159,3,32),('tm_sofa',160,3.2,30),('tm_desk',161,3.2,36),('tm_bed',162,3.4,32),('tm_kitch',163,3.2,44),('tm_metawe',164,3,22),('tm_vent',165,3,28),('tm_seed',166,3,13),('tm_pillar',167,3.4,46),('tm_table',173,3.2,24),('tm_car',174,3.2,22),('tm_panel',175,3,26),('tm_shelf',176,3,42)):ob(k,m,h,ht)
    a=D.rend(172,0,.2,5,122);o['tm_tower']=[uri(a),a.shape[1]/2,a.shape[0]/2]
    ob('cbl0',167,3.4,36);ob('cbl1',168,3,24);ob('cbl2',169,3,16)
    for ch,m in(('K',170),('L',171),('E',170),('G',170)):a=D.rend(m,0,0,3,28);d['cbl_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for key,m,h,ht,yaws in(('n8bub',135,3,42,(-.3,2.8,.95)),('n8spi',136,3.6,40,(-.35,2.8,.9))):
        W[key]={}
        for dr,yw in zip('dul',yaws):
            fr=[]
            for i in range(4):
                p=os.path.join(D.T,'o');M=560;subprocess.check_call([X,str(m),str(20+i),str(M),str(M),p,'0','-.05',str(h/M)],env=dict(os.environ,FOEYAW=str(yw)));fr.append(np.fromfile(p,np.uint8).reshape(M,M,4))
            u=np.any([f[...,3]>0 for f in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;hw=min(M//2,max(M//2-x0,x1-M//2));k=ht/(y1-y0);L=[]
            for f in fr:
                f=f[y0:y1,M//2-hw:M//2+hw];q=NS.small(f[...,:3].astype(np.float32),f[...,3]>0,k);q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;ring=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[ring]=(24,24,40,255);L.append(uri(q))
            W[key][dr]=L
    S=open(R+'/src/nampeople.js',encoding='utf-8').read();PE=json.JSONDecoder().raw_decode(S[S.index('NMPEO=')+6:])[0]
    for k,(src,cl,rim) in PEOPLE.items():
        P[k]={}
        for dr,e in(('down','d'),('up','u'),('left','l'),('em','d')):
            if dr in PE[src]:P[k][dr]=[uri(neon(D.dec(u),cl,None if k[-1]=='0' else e,rim)) for u in PE[src][dr]]
    js='/* made by tools/nam_tem.py: the tower of Temuco, the shaft under it, what walks in it and who lives there */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W,'p':P})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w);Object.assign(NMPEO,Q.p)})();\n'
    open(R+'/src/namtemdata.js','w').write(js);print('namtemdata',len(js)//1000,'KB')
    B=np.full((900,1700,3),(70,60,90),np.uint8)
    def pt(u,x,y,z=1):
        q=D.dec(u);q=cv2.resize(q,None,fx=z,fy=z,interpolation=cv2.INTER_NEAREST);h,w=q.shape[:2];w=min(w,1700-x);h=min(h,900-y)
        if w<=0:return 0
        q=q[:h,:w];k=q[...,3]>0;B[y:y+h,x:x+w][k]=q[k][:,:3];return w
    x=0
    for k in t:
        for u in t[k]:x+=pt(u,x,0,2)+8
    for w in W.values():
        for f in w.values():
            for i in(0,2):x+=pt(f[i],x,10,1)+4
            x+=4
    x=0;y=210
    for k in o:
        if x>1550:x=0;y+=110
        x+=pt(o[k][0],x,y,1)+10
    x=0
    for k in P:
        for dr in P[k]:
            for u in P[k][dr][:2]:x+=pt(u,x,560 if 'tm_v' not in k else 720,2)+2
        if k=='tm_pay':x=0
    cv2.imwrite('/home/claude/work/dg.png',B[...,::-1])
if __name__=='__main__':main()

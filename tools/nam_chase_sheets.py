"""Brandon's 44 painted sheets for the chase and the last battle (Gemini, Dec 23, night) -> src/namfoe.js (nz0 to nz5), src/namchdata.js (defeats, the
five new creatures and how they walk), src/namchart.js (what he throws, the impacts, the things, the ground, the abyss and the backdrops of the six places)
  art/nam/sheets/chase/*.png     all on green. He faces right in the sheets; the battle mirrors every enemy it draws, so the fighting figures are stored mirrored
                                 (the defeats are drawn as they are)
Usage: python3 tools/nam_chase_sheets.py      (tools/nam_ngoy.py and tools/nam_chase.py made the stand-ins; they are not needed any more)"""
import sys,os,json,base64;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np,cv2
import nam_sheets as NS
import nam_people as NP
R=NS.R;S=NS.S+'chase/';uri=NS.uri;old=NS.key;SHOW=[]
def key(p):
    if '/chase/' not in p:return old(p)
    a=cv2.imread(p)[...,::-1].astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2];mx=np.maximum(r,b);d=g-mx
    al=np.clip(1-(d-20)/150,0,1);m=(al>.52)&~((d>70)&(g>150))                      # smoke half over the green stays, solid green goes
    near=cv2.dilate((~m).astype(np.uint8),np.ones((5,5)))>0;sea=(b>r+14)&(d<42)&~near;o=a.copy()
    o[...,1]=np.where(sea,g,np.minimum(g,mx*1.0));return np.clip(o,0,255),m
NS.key=key
def sm(cm,bx,k):return NS.small(*NS.crop(*cm,*[int(round(v)) for v in bx]),k)
def mir(a):return a[:,::-1].copy()
def cellsrel(p):   # each figure with its box inside its own cell: the four drawings share one place
    cl=NS.cells(S+p+'.png',2,2);H,W=cl[0][1].shape;return cl,W/2,H/2
def forms(J,K,D):
    BODY={0:158,1:160,2:158,3:158,4:160,5:206}
    for n in range(6):
        t='nz%d'%n;cl,cw,ch=cellsrel(t);b=[NS.box(m) for _,m in cl];rel=[(q[0]-(f%2)*cw,q[1]-(f//2)*ch,q[2]-(f%2)*cw,q[3]-(f//2)*ch) for f,q in enumerate(b)]
        # the horned head and the tail give the size, not the spikes or the ring; the middle of the body is where the tail and the wound are
        c0=cl[0][0];y0,y1=rel[0][1],rel[0][3];hd={0:66,1:28,2:55,3:97,4:51,5:16}[n];h=y1-hd;k=BODY[n]/h;m0=cl[0][1][:int(ch),:int(cw)];xs=np.where(m0[int(y0+(y1-y0)*.62):].any(0))[0];cx=(xs.min()+xs.max())/2 if n!=1 else (rel[0][0]+rel[0][2])/2
        ax=[]   # each drawing keeps its own middle
        for f in range(3):
            m=cl[f][1][int((f//2)*ch):int((f//2+1)*ch),int((f%2)*cw):int((f%2+1)*cw)];q=np.where(m[int(rel[f][1]+(rel[f][3]-rel[f][1])*.62):].any(0))[0];ax.append((q.min()+q.max())/2 if n!=1 else (rel[f][0]+rel[f][2])/2)
        ax.append((rel[3][0]+rel[3][2])/2);by=[q[3] for q in rel];hw=max(max(ax[f]-rel[f][0],rel[f][2]-ax[f]) for f in range(3));U=max(by[f]-rel[f][1] for f in range(3))
        bx=lambda f,hw_,U_:((f%2)*cw+ax[f]-hw_,(f//2)*ch+by[f]-U_,(f%2)*cw+ax[f]+hw_,(f//2)*ch+by[f])
        h4=max(ax[3]-rel[3][0],rel[3][2]-ax[3]);U4=max(U,by[3]-rel[3][1]);B=[bx(f,hw,U) for f in range(3)]+[bx(3,h4,U4)]
        o1=[mir(sm(cl[f],B[f],k)) for f in range(4)];o2=[mir(sm(cl[f],B[f],2*k)) for f in range(4)];J['en'][t]=uri(o1[0]);J['idl'][t]=[uri(x) for x in o1];K['en'][t]=uri(o2[0]);K['idl'][t]=[uri(x) for x in o2]
        J['mp'][t]=uri(sm(cl[0],b[0],82/(b[0][3]-b[0][1])));H,W=o1[0].shape[:2];J['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H};SHOW.append(o1);print(t,W,H)
        # how he comes undone: same size, same place; the lowest thing of each drawing stands on the floor
        dl,cw,ch=cellsrel('def_'+t);db=[NS.box(m) for _,m in dl]
        if n==2:dl[0]=cl[2];db[0]=b[2]          # its first drawing had other wings: his own, glowing, instead
        out=[]
        for f in range(4):
            q=db[f];m=dl[f][1];ox,oy=(0,ch) if (n==2 and f==0) else ((f%2)*cw,(f//2)*ch);a1,a2=sm(dl[f],q,k),sm(dl[f],q,2*k);mm=m[q[1]:q[3],q[0]:q[2]];x0=q[0]-ox
            c=ax[2] if (n==2 and f==0) else (cx if f<3 else (x0+(q[2]-q[0])/2));dx=3+W/2+(x0-c)*k;dy=3+H-(q[3]-q[1])*k
            if f<2:dy=3+H-(rel[0][3]-(q[1]-oy))*k   # floating, before anything has fallen
            out.append([uri(a1),round(dx),round(dy),uri(a2)])
        D[t]=out;SHOW.append([sm(dl[f],db[f],k) for f in range(4)])
def foes(E):
    for t,bs,fly in(('nhtra',80,0),('nhwud',86,0),('nhluf',72,1),('nhwem',90,0),('nhang',84,1)):
        cl,cw,ch=cellsrel(t);b=[NS.box(m) for _,m in cl];k=bs/(b[0][3]-b[0][1]);ax=[(q[0]+q[2])/2 for q in b];ay=[(q[1]+q[3])/2 if fly else q[3] for q in b]
        hw=max(ax[f]-b[f][0] for f in range(3));U=max(ay[f]-b[f][1] for f in range(3));Dn=max(b[f][3]-ay[f] for f in range(3))+.01;bx=[(ax[f]-hw,ay[f]-U,ax[f]+hw,ay[f]+Dn) for f in range(3)];h4=ax[3]-b[3][0];bx.append((ax[3]-h4,ay[3]-max(U,ay[3]-b[3][1]),ax[3]+h4,ay[3]+max(Dn,b[3][3]-ay[3])))
        o1=[mir(sm(cl[f],bx[f],k)) for f in range(4)];o2=[mir(sm(cl[f],bx[f],2*k)) for f in range(4)];E['en'][t]=uri(o1[0]);E['idl'][t]=[uri(x) for x in o1];E['en2'][t]=uri(o2[0]);E['idl2'][t]=[uri(x) for x in o2];E['mp'][t]=uri(sm(cl[0],b[0],82/(b[0][3]-b[0][1])));H,W=o1[0].shape[:2];E['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H}
        d,u,l=NP.cut(S+'walk_'+t+'.png',3,{'nhtra':64,'nhwud':76,'nhluf':56,'nhwem':80,'nhang':76}[t]);E['wk'][t]={'d':[uri(x) for x in d],'u':[uri(x) for x in u],'l':[uri(x) for x in l]};SHOW.append(o1+d[:2]+u[:1]+l[:2]);print(t,W,H)
def lossy(a,q):ok,b=cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q]);return 'data:image/webp;base64,'+base64.b64encode(b).decode()
def thing(cm,ht):bx=NS.box(cm[1]);return sm(cm,bx,ht/(bx[3]-bx[1]))
THINGS={'ulk':(46,24,36,40,18,44),'nut':(34,34,28,36,44,28),'kim':(28,38,34,42,22,15),'win':(42,42,46,44,34,16),'tuk':(38,42,46,58,50,24),'kom':(44,42,40,42,44,34)}
def art():
    Q={'t':{},'g':{},'o':{},'s':{},'v':{},'b':{}}
    for f,ks in(('fz_tiros1',(('ice',130),('slab',88),('page',76),('page2',76),('iron',70),('mask',104))),('fz_tiros2',(('arm',330),('hand',260),('fist',230),('ink',60),('wave',84),('void',84)))):
        cl=NS.cells(S+f+'.png',3,2);row=[]
        for c,(k,h) in zip(cl,ks):a=thing(c,h);Q['t'][k]=uri(a);row.append(a)
        SHOW.append(row)
    cl=NS.cells(S+'fz_golpes.png',4,5);H,W=cl[0][1].shape;cw,ch=W/4,H/5
    for r,k in enumerate(('ice','slab','page','iron','mask')):
        fr=[sm(cl[r*4+f],(f*cw,r*ch,(f+1)*cw,(r+1)*ch),92/ch) for f in range(4)];Q['g'][k]=[uri(x) for x in fr];SHOW.append(fr)
    for k,hs in THINGS.items():
        row=[];cl=NS.cells(S+'ch_cosas_'+k+'.png',3,2)
        for n,h in enumerate(hs):a=thing(cl[n],2*h);Q['o']['ch_%s%d'%(k,n)]=[uri(a),a.shape[1]/2,a.shape[0]/2];row.append(a)
        SHOW.append(row)
    for k in THINGS:
        a=cv2.imread(S+'ch_sup_'+k+'.png');f=a.astype(int);gr=(f[...,1]>200)&(f[...,0]<90)&(f[...,2]<90);H,W=gr.shape;col=gr[H//3:H*2//3].mean(0)<.5;row=gr[:,[W//6,W//2,W*5//6]].mean(1)<.5;ys=np.where(row)[0];y0,y1=ys.min()+4,ys.max()-3;xs=np.where(np.diff(np.r_[0,col.astype(int),0]))[0].reshape(-1,2);xs=[q for q in xs if q[1]-q[0]>200];assert len(xs)==3,(k,xs)
        p=[a[y0:y1,x+4:z-4] for x,z in xs];sz=lambda q,w:cv2.resize(q,(w,round(q.shape[0]*w/q.shape[1])),interpolation=cv2.INTER_AREA);Q['s'][k]=[lossy(sz(p[0],192),88),lossy(sz(p[1],192),88)];Q['v'][k]=lossy(p[2],72);print(k,p[0].shape)
    for k in('ulk','nut','kim','win','win_ataque','tuk','kom'):Q['b'][k]=lossy(cv2.imread(S+'ch_fondo_'+k+'.png'),86)
    js='/* made by tools/nam_chase_sheets.py from Brandon\'s painted sheets: what he throws, the impacts, the things, the ground, the abyss and the backdrops */\n(function(){const Q='+json.dumps(Q)+''';Object.assign(NMDG.o,Q.o);const I=(o,k,u)=>{const i=new Image();i.src=u;o[k]=i};
window.NMEPART={};window.NMHIT={};window.NMCHS={};window.NMCHV={};window.NMCHB={};for(const k in Q.t)I(NMEPART,k,Q.t[k]);for(const k in Q.g){NMHIT[k]=[];Q.g[k].forEach((u,i)=>I(NMHIT[k],i,u))}NMHIT.page2=NMHIT.page;
for(const k in Q.s){NMCHS['cs_'+k]=[];Q.s[k].forEach((u,i)=>I(NMCHS['cs_'+k],i,u))}for(const k in Q.v)I(NMCHV,k,Q.v[k]);for(const k in Q.b)I(NMCHB,k,Q.b[k])})();
''';open(R+'/src/namchart.js','w',encoding='utf-8').write(js);print('namchart',len(js)//1000,'KB')
def main():
    p=R+'/src/namfoe.js';s=open(p,encoding='utf-8').read();dec=json.JSONDecoder();i=s.index('NMFOE=')+6;J,_=dec.raw_decode(s[i:]);j=s.index('NMFOE2=')+7;K,e2=dec.raw_decode(s[j:]);tail=s[j+e2:];D={};forms(J,K,D);open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+',NMFOE2='+json.dumps(K)+tail)
    E={'en':{},'idl':{},'mp':{},'sz':{},'en2':{},'idl2':{},'wk':{}};foes(E);q=R+'/src/namchdata.js';t=open(q,encoding='utf-8').read();a=t.index('const D=')+8;_,n=dec.raw_decode(t[a:]);b=t.index('E=',a+n)+2;_,n2=dec.raw_decode(t[b:]);rest=t[b+n2:].replace('NMW3[k]={d:E.wk[k],l:E.wk[k],u:E.wk[k]}','NMW3[k]=E.wk[k]')
    open(q,'w',encoding='utf-8').write("/* made by tools/nam_chase_sheets.py from Brandon's painted sheets: how his six forms come undone, and the five new creatures of the chase */\n(function(){const D="+json.dumps(D)+',E='+json.dumps(E)+rest);art()
    BB=np.full((5200,2000,3),(84,72,110),np.uint8);x=y=0
    for r in SHOW:
        x=0;mh=max(a.shape[0] for a in r)
        for a in r:
            if x+a.shape[1]>2000 or y+a.shape[0]>5200:continue
            k=a[...,3]>0;BB[y:y+a.shape[0],x:x+a.shape[1]][k]=a[k][:,:3];x+=a.shape[1]+8
        y+=mh+8
    BB=BB[:y];cv2.imwrite('/home/claude/work/in44/show1.png',BB[:y//2,:,::-1]);cv2.imwrite('/home/claude/work/in44/show2.png',BB[y//2:,:,::-1])
if __name__=='__main__':main()

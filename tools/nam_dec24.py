"""Brandon's painted sheets of Dec 24 (Gemini) -> src/namd24data.js ; the drafts they replace leave src/namfoe.js, src/namdef.js and src/namchdata.js
  art/nam/sheets/d24/<foe>.png          4 x 4 (row 1 in battle, 2 toward us, 3 away, 4 left) for the small ones; 4 x 2 (battle, its end) for the big ones. They face LEFT.
  art/nam/sheets/d24/nh*.png, walk_nh*  the five of the chase, redesigned: 4 x 2 facing RIGHT, and 4 x 3 on the map
  art/nam/sheets/d24/def_gz_*.png       2 x 2, facing RIGHT: how the ones he calls back come apart
  art/nam/sheets/p_fermina.png          4 x 4
The battle mirrors every enemy it draws: battle art is stored facing left. The deaths are drawn as they are: they are stored facing right.
  python3 tools/nam_dec24.py        (after this do NOT run nam_foes, nam_sheets, nam_chase_sheets or nam_fix_dec23: they bring the drafts back)"""
import sys,os,json,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np,cv2
import nam_chase_sheets as C,nam_sheets as NS,nam_people as NP
R=NS.R;S=NS.S+'d24/';uri=NS.uri;_k=NS.key;SHOW=[]
def key(p):
    a=cv2.imread(p);c=a[4:12,4:12].reshape(-1,3).mean(0)
    if c[1]<120:return NS.oldkey(p)
    if p.endswith('n3oat.png'):   # thin lines between the cells
        H,W=a.shape[:2]
        for x in range(1,4):a[:,W*x//4-4:W*x//4+4]=(0,255,0)
        a[H//2-4:H//2+4]=(0,255,0);a[:3]=a[-3:]=(0,255,0);a[:,:3]=a[:,-3:]=(0,255,0);p='/tmp/chase/n3oat.png';os.makedirs('/tmp/chase',exist_ok=True);cv2.imwrite(p,a)
    return C.key(p if '/chase/' in p else (os.makedirs('/tmp/chase',exist_ok=True),cv2.imwrite('/tmp/chase/x.png',a),'/tmp/chase/x.png')[2])
NS.oldkey=C.old;NS.key=key;sm=C.sm;mir=C.mir
SM={'n3mal':(62,58),'n3mot':(60,54),'n5dew':(56,46),'n5ink':(80,70),'n6pol':(66,58),'n6she':(76,70),'n7kac':(64,60),'n7tra':(78,62),'nvjel':(74,66),'nvcra':(68,60),'nxwel':(86,82),'nxchi':(64,60)}   # height in battle, height on the map (twice)
BIG={'n3oat':130,'n3tor':104,'n3bus':92,'n4run':108,'n5gom':104,'n5reg':106,'n5sab':132,'n6war':104,'n6rel':108,'n6tuk':132,'n7mil':110,'n7hor':98,'n7ulk':130,'nvpul':100,'nvfar':112,'nvtuk':126,'nxcho':94,'nxwit':114,'nxrue':130}
CHA={'nhtra':(98,72),'nhwud':(104,78),'nhluf':(88,64),'nhwem':(114,84),'nhang':(100,74)};FLY={'n3mot','n6pol','nvjel','nxchi','nhluf'};OATH={'n3oat','n5sab','n6tuk','n7ulk','nvtuk','nxrue'}
E={k:{} for k in('en','idl','mp','sz','en2','idl2','wk','bs')};D={}
def rel(cl,cols,rows):
    H,W=cl[0][1].shape;cw,ch=W/cols,H/rows;o=[]
    for f,(c,m) in enumerate(cl):
        x0,y0,x1,y1=NS.box(m);xs=np.where(m)[1];o.append(dict(b=(x0,y0,x1,y1),cx=float(xs.mean()),oy=(f//cols)*ch,ox=(f%cols)*cw))
    return o
def battle(t,cl,rr,h,face,fly):
    k=h/(rr[0]['b'][3]-rr[0]['b'][1]);g=0 if fly else None
    ay=[(q['oy']+(rr[0]['b'][1]+rr[0]['b'][3])/2-rr[0]['oy']) if fly else q['b'][3] for q in rr[:4]];ax=[q['cx'] for q in rr[:4]]
    hw=max(max(ax[f]-rr[f]['b'][0],rr[f]['b'][2]-ax[f]) for f in range(3));U=max(ay[f]-rr[f]['b'][1] for f in range(3));Dn=max(rr[f]['b'][3]-ay[f] for f in range(3))+.01
    bx=[(ax[f]-hw,ay[f]-U,ax[f]+hw,ay[f]+Dn) for f in range(3)];q=rr[3]['b'];h4=max(ax[3]-q[0],q[2]-ax[3]);bx.append((ax[3]-h4,min(ay[3]-U,q[1]),ax[3]+h4,max(ay[3]+Dn,q[3])))
    fl=(lambda a:mir(a)) if face=='R' else (lambda a:a);return k,[fl(sm(cl[f],bx[f],k)) for f in range(4)],[fl(sm(cl[f],bx[f],2*k)) for f in range(4)]
def put(t,o1,o2,cm):
    E['en'][t]=uri(o1[0]);E['idl'][t]=[uri(x) for x in o1];E['en2'][t]=uri(o2[0]);E['idl2'][t]=[uri(x) for x in o2];H,W=o1[0].shape[:2];E['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H};E['bs'][t]=H;b=NS.box(cm[1]);E['mp'][t]=uri(sm(cm,b,82/(b[3]-b[1])));SHOW.append(o1);print(t,W,H,o1[3].shape[1::-1])
def end(t,cl,rr,k,W,H,face,fly,ax0=None):
    out=[];CW=W+6;row=[]
    for f in range(4):
        q=rr[f];b=q['b'];a1,a2=sm(cl[f],b,k),sm(cl[f],b,2*k);h,w=a1.shape[:2];x=(b[0]-q['cx'])*k if f<3 else -w/2
        dy=3+H-h
        if fly and f<2:dy=3+H/2-h/2
        dx=CW/2+x
        if face=='L':a1,a2=mir(a1),mir(a2);dx=CW-(dx+w)
        out.append([uri(a1),round(dx),round(dy),uri(a2)]);row.append(a1)
    D[t]=out;SHOW.append(row)
def main():
    for t,(h,w) in SM.items():
        cl=NS.cells(S+t+'.png',4,4);rr=rel(cl,4,4);k,o1,o2=battle(t,cl,rr,h,'L',t in FLY);put(t,o1,o2,cl[0])
        kk=w/(rr[4]['b'][3]-rr[4]['b'][1]);wk=[]
        for r in(1,2,3):
            q=rr[r*4:r*4+4];hw=max(max(z['cx']-z['b'][0],z['b'][2]-z['cx']) for z in q);y0=min(z['b'][1] for z in q);y1=max(z['b'][3] for z in q);wk.append([sm(cl[r*4+i],(z['cx']-hw,(y0 if t in FLY else z['b'][3]-(y1-y0)),z['cx']+hw,(y1 if t in FLY else z['b'][3])),kk) for i,z in enumerate(q)])
        E['wk'][t]={'d':[uri(x) for x in wk[0]],'u':[uri(x) for x in wk[1]],'l':[uri(x) for x in wk[2]]};SHOW.append(wk[0][:2]+wk[1][:2]+wk[2])
    for t,h in BIG.items():
        cl=NS.cells(S+t+'.png',4,4 if t=='nxcho' else 2)
        if t=='nvfar':   # its beam runs into the edge of the cell: it fades out instead
            for c,m in cl[:4]:
                x0=int(np.where(m)[1].min())
                for i in range(70):m[:,x0+i]&=(np.random.RandomState(i).rand(m.shape[0])<(i/70)**.7)
        rr=rel(cl,4,4 if t=='nxcho' else 2);k,o1,o2=battle(t,cl,rr,h,'L',False);put(t,o1,o2,cl[0]);H,W=o1[0].shape[:2]
        if t=='nxcho':continue
        end(t,cl[4:],rr[4:],k,W,H,'L',False)
        if t in OATH:   # the oath, once it has begun to open: breathing, with the light coming out
            q=rr[5];b=q['b'];hw=max(q['cx']-b[0],b[2]-q['cx']);bb=(q['cx']-hw,b[1],q['cx']+hw,b[3]);a=[];a2=[]
            for z in(1,1.012,1.024):
                for L,kz in((a,k),(a2,2*k)):x=sm(cl[5],bb,kz);hh=round(x.shape[0]*z);y=cv2.resize(x,(x.shape[1],hh),interpolation=cv2.INTER_NEAREST);L.append(y)
            M=[max(x.shape[0] for x in L) for L in(a,a2)];a=[np.vstack([np.zeros((M[0]-x.shape[0],x.shape[1],4),np.uint8),x]) for x in a];a2=[np.vstack([np.zeros((M[1]-x.shape[0],x.shape[1],4),np.uint8),x]) for x in a2]
            put(t+'2',a+[o1[3]],a2+[o2[3]],cl[5]);H2,W2=a[0].shape[:2];end(t+'2',cl[4:],rr[4:],k,W2,H2,'L',False)
    for t,(h,w) in CHA.items():
        cl=NS.cells(S+t+'.png',4,2);rr=rel(cl,4,2);k,o1,o2=battle(t,cl,rr,h,'R',t in FLY);put(t,o1,o2,cl[0]);H,W=o1[0].shape[:2];end(t,cl[4:],rr[4:],k,W,H,'R',t in FLY)
        d,u,l=NP.cut(S+'walk_'+t+'.png',3,w);E['wk'][t]={'d':[uri(x) for x in d],'u':[uri(x) for x in u],'l':[uri(x) for x in l]};SHOW.append(d[:2]+u[:2]+l)
    G={'witranalwe':(54,117),'awkin':(71,110),'walichu':(97,116),'ifunche':(49,96),'cherrufe':(106,112),'mangin':(64,100),'kaleuche':(108,108),'ktrapial':(178,88),'trelke':(98,84),'ftromu':(108,96),'ngoyman1':(103,96)};CV={'witranalwe':(72,123),'awkin':(77,116),'walichu':(101,122),'ifunche':(55,102),'cherrufe':(110,118),'mangin':(70,106),'kaleuche':(136,114),'ktrapial':(184,94),'trelke':(120,90),'ftromu':(114,102),'ngoyman1':(140,102)}
    for t,(w,h) in G.items():   # as large as the figure that was standing there; the red threads do not count
        cl=NS.cells(S+'def_gz_'+t+'.png',2,2);rr=rel(cl,2,2);m=cl[1][1];ys=np.where(m.sum(1)>34)[0];kk=(h if t!='ktrapial' else 96)/(ys.max()-ys.min());cw,ch=CV[t];end('gz'+t,cl,rr,kk,cw-6,ch-4,'R',t in('ftromu','ngoyman1'))
    d,u,l,e=NP.cut(NS.S+'p_fermina.png',4,60);p=R+'/src/nampeople.js';s=open(p,encoding='utf-8').read();i=s.index('NMPEO=')+6;J,n=json.JSONDecoder().raw_decode(s[i:]);J['pufer']={'down':[uri(x) for x in d],'up':[uri(x) for x in u],'left':[uri(x) for x in l],'em':[uri(x) for x in e]};open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+s[i+n:]);SHOW.append(d[:2]+u[:1]+l[:2]+e)
    js='/* made by tools/nam_dec24.py from Brandon\'s painted sheets of Dec 24 */\nconst NMD24={D:'+json.dumps(D)+',E:'+json.dumps(E)+'''};
(function(){const {D,E}=NMD24;if(typeof DSEQ!=='undefined')for(const t in D){DSEQ[t]=[];D[t].forEach(([u,dx,dy,u2],k)=>{const im=new Image(),i2=new Image();i2.src=u2;im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;im.onload=()=>{DSEQ[t][k]={im,dx,dy}};im.src=u})}
if(typeof GEMI==='undefined')return;let n=0,done=0;const ld=(u,set)=>{n++;const i=new Image();i.onload=()=>{set(i);if(++done===n&&typeof gemFlush==='function')gemFlush()};i.src=u};
for(const k in E.en){GEMD.sz[k]=E.sz[k];ld(E.en[k],i=>GEMI.en[k]=i);ld(E.mp[k],i=>{GEMI.mp[k]=i;GEMI.mm[k]=i});GEMI.idl[k]=[];E.idl[k].forEach((u,j)=>ld(u,i=>GEMI.idl[k][j]=i));ld(E.en2[k],i=>GEMI2.en[k]=i);GEMI2.idl[k]=[];E.idl2[k].forEach((u,j)=>ld(u,i=>GEMI2.idl[k][j]=i))}
if(typeof NMW3!=='undefined')for(const k in E.wk)NMW3[k]=E.wk[k]})();
''';open(R+'/src/namd24data.js','w',encoding='utf-8').write(js);print('namd24data',len(js)//1000,'KB')
    dec=json.JSONDecoder()   # the drafts go
    p=R+'/src/namfoe.js';s=open(p,encoding='utf-8').read();i=s.index('NMFOE=')+6;J,_=dec.raw_decode(s[i:]);j=s.index('NMFOE2=')+7;K,e2=dec.raw_decode(s[j:])
    for Q in(J,K):
        for g in Q:
            for t in E['en']:Q[g].pop(t,None)
    open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+',NMFOE2='+json.dumps(K)+s[j+e2:])
    p=R+'/src/namdef.js';s=open(p,encoding='utf-8').read();i=s.index('NMDSEQ=')+7;J,n=dec.raw_decode(s[i:]);[J.pop(t,None) for t in D];open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+s[i+n:])
    p=R+'/src/namchdata.js';s=open(p,encoding='utf-8').read();a=s.index('const D=')+8;DD,n=dec.raw_decode(s[a:]);b=s.index('E=',a+n)+2;EE,n2=dec.raw_decode(s[b:])
    for g in EE:
        for t in CHA:EE[g].pop(t,None)
    open(p,'w',encoding='utf-8').write(s[:b]+json.dumps(EE)+s[b+n2:])
    p=R+'/src/nampeople.js';s=open(p,encoding='utf-8').read();i=s.index('NMW3=')+5;J,n=dec.raw_decode(s[i:]);[J.pop(t,None) for t in E['wk']];open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+s[i+n:])
    B=np.full((9000,2100,3),(110,96,84),np.uint8);x=y=mh=0
    for r in SHOW:
        w=sum(a.shape[1]+6 for a in r)
        if x+w>2100:x=0;y+=mh+6;mh=0
        for a in r:
            hh=a.shape[0];m=a[...,3]>0
            if x+a.shape[1]>2100:continue
            B[y:y+hh,x:x+a.shape[1]][m]=a[m][:,:3][:,::-1];x+=a.shape[1]+6;mh=max(mh,hh)
        x+=18
    y+=mh;cv2.imwrite('/tmp/d24a.png',B[:y//2]);cv2.imwrite('/tmp/d24b.png',B[y//2:y])
if __name__=='__main__':main()

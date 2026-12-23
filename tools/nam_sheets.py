"""Brandon's painted sheets for chapter 1 (Gemini, Dec 22) -> src/namfoe.js (replaces the rendered figures of the same keys), src/namdef.js
  art/nam/sheets/<key>.png      2 x 2, facing left: three idle frames and the attack
  art/nam/sheets/def_<key>.png  2 x 2: struck, cracking, breaking, what is left (played by src/defseq.js)
  art/nam/sheets/tumble_kallfutrewa.png  4 x 3: tumbling, running on the air, landing
The painted light and mist were mixed with the magenta of the background; they are cleaned here, not cut off.
Run tools/nam_foes.py first if a rendered figure changed (it calls this one), then nothing else.   python3 tools/nam_sheets.py"""
import os,re,json,base64,numpy as np,cv2
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=R+'/art/nam/sheets/'
BS={'n1nuk':52,'n1ul':48,'n1chi':46,'n1wem':70,'n1kam':84,'n1thi':86,'n1oat':124,'n1oat2':124,'n2esp':72,'n2nie':58,'n2tim':60,'n2pan':64};FLY={'n2nie','n1nuk','n1chi','n1oat','n1oat2'}
def uri(a):
    ok,b=cv2.imencode('.webp',cv2.cvtColor(a,cv2.COLOR_RGBA2BGRA),[cv2.IMWRITE_WEBP_QUALITY,101]);return 'data:image/webp;base64,'+base64.b64encode(b).decode()
def key(p):
    a=cv2.imread(p)[...,::-1].astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2];m=np.minimum(r,b)-g
    al=np.clip(1-(m-60)/80,0,1)                                   # how much of the pixel is not background
    warm=(r>b+45);al=np.where(warm&(m<120),1,al)                  # gold light over magenta stays, cleaned below
    haze=(m>38)&(al>0);sp=np.maximum(m,0);k=np.where(haze|(cv2.dilate((al<.5).astype(np.uint8),np.ones((9,9)))>0),1.,.6)
    o=a.copy();o[...,0]-=sp*k;o[...,2]-=sp*k
    if re.search(r'/(def_)?n1(?!chi)|/def_n3|/tumble',p):   # gold light mixed with the magenta came out pink: gold again
        q=(o[...,0]>o[...,1]+25)&(o[...,2]>o[...,1]-18)&(o[...,0]>90)&(o[...,0]>o[...,2]+20);o[...,1]=np.where(q,np.maximum(o[...,1],o[...,0]*.76),o[...,1]);o[...,2]=np.where(q,o[...,0]*.42,o[...,2])
    al=np.where((m>50)&~warm,0,al);return np.clip(o,0,255),(al>.5)
def cells(p,cols,rows):
    c,al=key(p);H,W=al.shape;n,lab,st,cen=cv2.connectedComponentsWithStats(al.astype(np.uint8),connectivity=8);cw,ch=W/cols,H/rows
    big=[i for i in range(1,n) if st[i,4]>=1500];own=np.zeros(n,int)-1
    for i in range(1,n):
        if st[i,4]<14:continue
        own[i]=min(cols-1,int(cen[i][0]//cw))+cols*min(rows-1,int(cen[i][1]//ch))
    idx=own[lab];idx[lab==0]=-1;out=[]
    for k in range(cols*rows):
        out.append((c,idx==k))
    return out
def body(m):   # the largest piece: what the frames are lined up by
    n,lab,st,cen=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=8);i=1+int(np.argmax(st[1:,4]));return st[i],cen[i]
def small(c,m,k):
    h,w=m.shape;W,H=max(1,round(w*k)),max(1,round(h*k));f=m.astype(np.float32);q=cv2.resize(c*f[...,None],(W,H),interpolation=cv2.INTER_AREA);a=cv2.resize(f,(W,H),interpolation=cv2.INTER_AREA)
    q=q/np.maximum(a,1e-3)[...,None];k2=a>.45;b=cv2.GaussianBlur(np.where(k2[...,None],q,0),(0,0),1.2)/np.maximum(cv2.GaussianBlur(k2.astype(np.float32),(0,0),1.2),1e-3)[...,None]
    q=np.clip(q+(q-b)*.35,0,255);o=np.zeros((H,W,4),np.uint8);o[k2,:3]=(q[k2]//4*4).astype(np.uint8);o[k2,3]=255;return o
def crop(c,m,x0,y0,x1,y1):
    H,W=m.shape;px=[max(0,-x0),max(0,-y0),max(0,x1-W),max(0,y1-H)];c2=c[max(0,y0):min(H,y1),max(0,x0):min(W,x1)];m2=m[max(0,y0):min(H,y1),max(0,x0):min(W,x1)]
    return cv2.copyMakeBorder(c2,px[1],px[3],px[0],px[2],cv2.BORDER_CONSTANT),cv2.copyMakeBorder(m2.astype(np.uint8),px[1],px[3],px[0],px[2],cv2.BORDER_CONSTANT)>0
def box(m):ys,xs=np.where(m);return xs.min(),ys.min(),xs.max()+1,ys.max()+1
def main():
    p=R+'/src/namfoe.js';s=open(p,encoding='utf-8').read();i=s.index('NMFOE=')+6;dec=json.JSONDecoder();J,e=dec.raw_decode(s[i:]);j=s.index('NMFOE2=')+7;K,e2=dec.raw_decode(s[j:]);tail=s[j+e2:]
    DEF={};sheet=[]
    for t,bs in BS.items():
        cl=cells(S+t+'.png',2,2);inf=[]
        for c,m in cl:
            st,cen=body(m);inf.append((cen[0],cen[1] if t in FLY else st[1]+st[3],st))
        h0=box(cl[0][1]);H0=(inf[0][2][3] if t not in('n1ul',) else h0[3]-h0[1]);k1=(bs-2)/H0
        # idle: one window for the three, around the same point of the body
        b=[box(m) for _,m in cl];ax=[int(round(q[0])) for q in inf];ay=[int(round(q[1])) for q in inf]
        L=max(ax[f]-b[f][0] for f in(0,1,2));Rr=max(b[f][2]-ax[f] for f in(0,1,2));U=max(ay[f]-b[f][1] for f in(0,1,2));D=max(b[f][3]-ay[f] for f in(0,1,2));hw=max(L,Rr)
        fr=[crop(*cl[f],ax[f]-hw,ay[f]-U,ax[f]+hw,ay[f]+D) for f in(0,1,2)]
        hw4=max(ax[3]-b[3][0],b[3][2]-ax[3]);D4=max(D,b[3][3]-ay[3]) if t in FLY else b[3][3]-ay[3]
        fr.append(crop(*cl[3],ax[3]-hw4,ay[3]-max(U,ay[3]-b[3][1]),ax[3]+hw4,ay[3]+D4))
        o1=[small(c,m,k1) for c,m in fr];o2=[small(c,m,2*k1) for c,m in fr]
        J['en'][t]=uri(o1[0]);J['idl'][t]=[uri(x) for x in o1];K['en'][t]=uri(o2[0]);K['idl'][t]=[uri(x) for x in o2]
        c,m=crop(*cl[0],*b[0]);J['mp'][t]=uri(small(c,m,82/m.shape[0]));H,W=o1[0].shape[:2];J['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H};sheet.append(o2);print(t,W,H,'attack',o1[3].shape[1::-1])
        d=S+'def_'+('n1oat' if t=='n1oat2' else t)+'.png'
        if t in('n1kam','n1thi','n1oat2'):
            dl=cells(d,2,2);db=[box(m) for _,m in dl];s0,c0=body(dl[0][1]);kd=(bs-2)/s0[3]*(1.0);cw=dl[0][1].shape[1]/2;chh=dl[0][1].shape[0]/2;out=[];CW=W+6;base=3+H
            for f in range(4):
                c,m=crop(*dl[f],*db[f]);a1=small(c,m,kd)[:,::-1];a2=small(c,m,2*kd)[:,::-1]
                x=db[f][0]-(f%2)*cw;y=db[f][1]-(f//2)*chh;dx=CW/2+(x-c0[0])*kd;dy=base+(y-(s0[1]+s0[3]))*kd
                if f==3:dx=CW/2-a1.shape[1]/2;dy=base-a1.shape[0]
                out.append([uri(a1.copy()),round(CW-(dx+a1.shape[1])),round(dy),uri(a2.copy())])
            DEF[t]=out
            if t=='n1oat2':DEF['n1oat']=out
            sheet.append([small(*crop(*dl[f],*db[f]),2*kd) for f in range(4)])
    # Wiñolayay lets go: Brandon's four painted frames; the fighting figure is still the rendered one
    t='n3oat2';bs=124;sz=J['sz'][t];dl=cells(S+'def_n3oat.png',2,2);db=[box(m) for _,m in dl];s0,c0=body(dl[0][1]);kd=(bs-2)/s0[3];cw=dl[0][1].shape[1]/2;chh=dl[0][1].shape[0]/2;out=[];CW=sz['cw'];base=3+sz['bh']
    for f in range(4):
        c,m=crop(*dl[f],*db[f]);a1=small(c,m,kd)[:,::-1];a2=small(c,m,2*kd)[:,::-1];x=db[f][0]-(f%2)*cw;y=db[f][1]-(f//2)*chh;dx=CW/2+(x-c0[0])*kd;dy=base+(y-(s0[1]+s0[3]))*kd
        if f==3:dx=CW/2-a1.shape[1]/2;dy=base-a1.shape[0]
        out.append([uri(a1.copy()),round(CW-(dx+a1.shape[1])),round(dy),uri(a2.copy())])
    DEF['n3oat2']=DEF['n3oat']=out;sheet.append([small(*crop(*dl[f],*db[f]),2*kd) for f in range(4)])
    dog=[];dl=cells(S+'tumble_kallfutrewa.png',4,3);k=48/body(dl[4][1])[0][3]*.62*1.5
    hh=np.median([box(m)[3]-box(m)[1] for _,m in dl[4:8]]);k=48/hh;row=[]
    for c,m in dl:
        st,cen=body(m);b=box(m);hw=int(max(cen[0]-b[0],b[2]-cen[0]))+1;hv=int(max(cen[1]-b[1],b[3]-cen[1]))+1;x,y=int(cen[0]),int(cen[1]);a=small(*crop(c,m,x-hw,y-hv,x+hw,y+hv),k);dog.append(uri(a));row.append(a)
    sheet.append(row[:6]);sheet.append(row[6:])
    open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+',NMFOE2='+json.dumps(K)+tail)
    js='/* made by tools/nam_sheets.py: the minibosses and the oath breaking (four painted frames each), and Kallfütrewa in the tunnel of time (tumble 0-3, run 4-7, land 8-11) */\nconst NMDSEQ='+json.dumps(DEF)+',NMTUMB='+json.dumps(dog)+''';
(function(){if(typeof DSEQ!=='undefined')for(const t in NMDSEQ){DSEQ[t]=[];NMDSEQ[t].forEach(([u,dx,dy,u2],k)=>{const im=new Image(),i2=new Image();i2.src=u2;im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;im.onload=()=>{DSEQ[t][k]={im,dx,dy}};im.src=u})}})();
const NMTUM=NMTUMB.map(u=>{const i=new Image(),o={n:null,f:null};i.onload=()=>{const a=mk(i.width,i.height),b=mk(i.width,i.height);a[1].drawImage(i,0,0);b[1].translate(i.width,0);b[1].scale(-1,1);b[1].drawImage(i,0,0);o.n=a[0];o.f=b[0]};i.src=u;return o});
/* a miniboss with painted frames breaks apart in them before the fight is won */
{const _v=victory;victory=function(){if(nmOn()&&B&&!B.defA&&!(B.o&&B.o.final)){const e=B.en.find(x=>(x.t==='n1kam'||x.t==='n1thi')&&x.hp<=0);if(e&&dseqOK(e.t)){B.kyQok=1;e.stag=0;e.dead=true;e.fadeT=0;dseqStart(e,null);return}}return _v.apply(this,arguments)}}
'''
    open(R+'/src/namdef.js','w',encoding='utf-8').write(js);print('namfoe',os.path.getsize(p)//1000,'KB  namdef',len(js)//1000,'KB')
    W=max(sum(a.shape[1]+8 for a in r) for r in sheet);rows=[]
    for r in sheet:
        H=max(a.shape[0] for a in r)+8;q=np.full((H,W,3),(70,110,80),np.uint8);x=0
        for a in r:
            m=a[...,3]>0;z=q[H-4-a.shape[0]:H-4,x:x+a.shape[1]];z[m]=a[m][:,:3];x+=a.shape[1]+8
        rows.append(q)
    n=7;L=np.vstack(rows[:n]);Q=np.vstack(rows[n:]);h=max(len(L),len(Q));pad=lambda z:np.vstack([z,np.full((h-len(z),z.shape[1],3),70,np.uint8)]);cv2.imwrite('/home/claude/work/sheets.png',np.hstack([pad(L),pad(Q)])[...,::-1])
if __name__=='__main__':main()

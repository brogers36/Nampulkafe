"""Candelaria (Dec 22): Brandon's picture of Carmen Lienkura's house and his walking sheet of the creator -> src/namcanddata.js
  lot      the walled plot, 15 x 13 tiles; fence: the railing alone, drawn over whoever stands behind it; trees: the three on the street
  street   pavement, verge and kerb of the same picture, made to repeat
  door     its front door, so that it can open and close
  dewma    the creator walking (rows of the sheet: toward us, left, away) and a big figure for the wink (one eye redrawn shut; nothing else changed)
Usage: python3 tools/nam_cand.py"""
import os,json,numpy as np,cv2
import nam_sheets as NS
R=NS.R;A=R+'/art/nam/cand/';K=480/712;X0,Y0=181,90   # twice the map size: the plot is 15 tiles wide
def rgb(p):return cv2.cvtColor(cv2.imread(p),cv2.COLOR_BGR2RGB)
def shr(a,w,h):
    al=a[...,3].astype(np.float32)/255;q=cv2.resize(a[...,:3].astype(np.float32)*al[...,None],(w,h),interpolation=cv2.INTER_AREA);m=cv2.resize(al,(w,h),interpolation=cv2.INTER_AREA);q=q/np.maximum(m,1e-3)[...,None]
    b=cv2.GaussianBlur(q,(0,0),1.1);q=np.clip(q+(q-b)*.45,0,255);o=np.zeros((h,w,4),np.uint8);k=m>.4;o[k,:3]=(q[k]//4*4).astype(np.uint8);o[k,3]=255;return o
def main():
    H=rgb(A+'carmen_house_brandon.png');h,w=H.shape[:2];full=np.dstack([H,np.full((h,w),255,np.uint8)]);O={}
    def cut(a,x0,y0,x1,y1):return shr(a[y0:y1,x0:x1],round((x1-x0)*K),round((y1-y0)*K))
    # the trees, found by colour and outline inside a box
    TR=[(100,626,182,775),(316,626,398,775),(718,624,794,775)];tm=np.zeros((h,w),np.uint8);trees=[]
    for x0,y0,x1,y1 in TR:
        m=np.full((h,w),cv2.GC_BGD,np.uint8);m[y0:y1,x0:x1]=cv2.GC_PR_BGD;cx=(x0+x1)//2;cv2.ellipse(m,(cx,y0+47),((x1-x0)//2-4,42),0,0,360,int(cv2.GC_PR_FGD),-1);cv2.ellipse(m,(cx,y0+47),(28,32),0,0,360,int(cv2.GC_FGD),-1);m[y0+85:y1-28,cx-5:cx+6]=cv2.GC_FGD;cv2.ellipse(m,(cx,y1-14),(26,9),0,0,360,int(cv2.GC_FGD),-1)
        cv2.grabCut(H[...,::-1].copy(),m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK);k=((m==1)|(m==3)).astype(np.uint8);k[y0+92:y1-30,:cx-17]=0;k[y0+92:y1-30,cx+17:]=0;k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(k);k=(l==1+np.argmax(s[1:,4])).astype(np.uint8);el=np.zeros((h,w),np.uint8);cv2.ellipse(el,(cx,y0+46),((x1-x0)//2+1,49),0,0,360,1,-1);k[:y0+88]&=el[:y0+88]
        a=full.copy();a[...,3]=k*255;trees.append(cut(a,x0-4,y0-4,x1+4,y1+4));tm|=k
    O['tree0'],O['tree1'],O['tree2']=trees
    # the railing: its near-black bars, posts and the open gate
    g=H.max(axis=2);f=np.zeros((h,w),np.uint8);f[624:712,180:897]=(g[624:712,180:897]<62)*1
    keep=np.zeros((h,w),np.uint8);col=f[640:704].mean(axis=0)
    bars=[x for x in range(180,897) if col[x]>.62];
    for x in bars:keep[626:710,x]=1
    rw=g[:, 580:712].astype(float);dk=(rw<62).mean(axis=1);rails=[y for y in range(636,700) if dk[y]>.72]
    keep[626:636]&=(cv2.dilate((np.isin(np.arange(w),bars)).astype(np.uint8)[None],np.ones((1,7),np.uint8))[0])[None]
    for y in rails:keep[y,180:530]=1;keep[y,568:897]=1
    keep[626:640,782:884]=0
    keep[632:712,486:530]=1;f&=keep;f[:,530:568]=0
    a=full.copy();a[...,3]=f*255;O['fence']=cut(a,X0,612,893,716)
    L=full.copy();O['lot']=cut(L,X0,Y0,893,710);O['door']=cut(full,505,488,560,567)
    s=H[708:797,403:715].copy();s=np.dstack([s,np.full(s.shape[:2],255,np.uint8)]);e=cv2.resize(s[:,-24:],(24,89));t=np.linspace(0,1,24)[None,:,None];s[:,:24,:3]=(s[:,:24,:3]*t+e[...,:3]*(1-t));s=s[:,:-24];O['street']=shr(s,192,round(89*K))
    # the creator
    C=rgb(A+'creator_walk_brandon.jpg');Ci=C.astype(int);mg=(Ci[...,0]+Ci[...,2]-2*Ci[...,1])>210;m=~mg;m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m);m=np.isin(l,[i for i in range(1,n) if s[i,4]>3000]);P={}
    m=cv2.erode(m.astype(np.uint8),np.ones((3,3),np.uint8))>0
    rows=[(0,540),(560,1080),(1100,1600)]
    for r,(y0,y1) in zip(('down','left','up'),rows):
        fr=[]
        for i in range(4):
            c=C[y0:y1,i*400:i*400+400];q=m[y0:y1,i*400:i*400+400];b=NS.box(q);fr.append((c,q,b))
        k=66/(fr[0][2][3]-fr[0][2][1]);ym=min(b[1] for _,_,b in fr);base=max(b[3] for _,_,b in fr);o=[]
        for c,q,b in fr:
            ft=q[int(b[3]-150):b[3]];cx=int((np.where(q[b[1]:b[1]+160].any(0))[0][[0,-1]].mean())) if r!='left' else (b[0]+b[2])//2;hw=max(cx-b[0],b[2]-cx,150)
            o.append(NS.small(*NS.crop(c,q,cx-hw,ym,cx+hw,base),k))
        P[r]=[NS.uri(x) for x in o];show=o if r=='down' else show+o
    P['em']=[P['down'][0]]*4
    big=C[:540,:400].copy();bm=m[:540,:400];wk=big.copy();s=5.45   # the eye on the right of the picture
    ex0,ex1,ey0,ey1=207,246,187,208;skin=np.median(big[212:218,214:238].reshape(-1,3),axis=0);wk[ey0:ey1,ex0:ex1]=skin;wk[179:188,233:247]=skin;wk[181:188,212:237]=skin
    for j,(px,py) in enumerate([(0,0),(1,1),(2,1),(3,1),(4,1),(5,0),(6,0)]):
        x=int(ex0+1+px*s);y=int(ey0+7+py*s);wk[y:y+6,x:x+6]=(38,22,20)
    big2=C[:540,800:1200];bm2=m[:540,800:1200]
    for nme,c,q in(('big',big,bm),('wink',wk,bm),('big2',big2,bm2)):b=NS.box(q);O[nme]=NS.small(*NS.crop(c,q,0,55,400,525),.62)
    D={k:[NS.uri(v),v.shape[1]/2,v.shape[0]/2] for k,v in O.items()}
    js='/* made by tools/nam_cand.py from Brandon\'s two pictures: Carmen Lienkura\'s house and the creator of the game */\nconst NMCAND='+json.dumps(D)+';NMPEO.dewma='+json.dumps(P)+';\n';open(R+'/src/namcanddata.js','w').write(js);print(len(js)//1000,'KB',{k:v.shape for k,v in O.items()})
    B=np.full((980,1500,3),(150,90,150),np.uint8)
    def pt(q,x,y):hh,ww=q.shape[:2];hh=min(hh,980-y);ww=min(ww,1500-x);q=q[:hh,:ww];k=q[...,3]>0;B[y:y+hh,x:x+ww][k]=q[k][:,:3]
    pt(O['lot'],0,0);pt(O['fence'],0,440);pt(O['street'],0,520);pt(O['door'],500,0)
    for i,t in enumerate(trees):pt(t,560+i*80,0)
    for i,t in enumerate(show):pt(t,500+(i%4)*90,120+(i//4)*90)
    pt(O['big'],880,0);pt(O['wink'],1130,0);pt(O['big2'],880,320);cv2.imwrite('/home/claude/work/cand.png',B[...,::-1])
main()

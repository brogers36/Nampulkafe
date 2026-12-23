"""Kimlayay, second half (Dec 23): the school of the machines, very far ahead -> src/namfudata.js
  skins   luz  the classroom: pale tiles with moss in the joints, ivory walls      arc  the archive: dark glass with gold lines, shelves of lit tablets
  things  tools/namfoes/foes.c, 185 to 206      walks  n9ask, n9pst      people  the old teaching machine (178), Millantu (a painted neighbour recoloured)
Usage: python3 tools/nam_foes.py n9   (their battle art), then python3 tools/nam_fu.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
import nam_tem as NT
R=D.R;uri=D.uri;noise,quant=D.noise,D.quant;N=96
def luz_floor():
    b=noise(N,24)*.6+noise(N,6)*.4;m=noise(N,10);c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        for x in range(N):
            u,v=x%32,y%32;e=min(u,v,31-u,31-v);col=np.float32((176,190,180))*(.86+.24*b[y,x])*(1.04 if (x//32+y//32)%2 else .96)
            if u==0 or v==0:col=np.float32((92,108,98))
            elif u==1 or v==1:col=col*1.1
            if e<1+5*max(0,m[y,x]-.52)*2.6:col=np.float32((74,118,58))*(.7+.6*b[y,x])
            c[y,x]=col
    return quant(np.clip(c,0,255),28)
def luz_wall():
    b=noise(N,14);m=noise(N,9);c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        v=y%32
        for x in range(N):
            col=np.float32((206,214,204))*(.84+.22*b[y,x])
            if x%32==0:col=col*.6
            elif x%32==1:col=col*1.12
            if v<4:col=col*.6
            if v==19:col=np.float32((92,226,214))
            elif v in(18,20):col=col*.6+np.float32((92,226,214))*.35
            if v>=27:col=np.float32((120,86,48))*(1.3 if v==27 else 1)
            h=4+15*max(0,m[y%N,x]-.4)+5*np.sin(x/N*6.2832*3)
            if v<h and v>1 and (x*7+y*3)%5:col=np.float32((58,120,54))*(.6+.75*b[y,(x*3)%N])
            c[y,x]=col
    return quant(np.clip(c,0,255),30)
def arc_floor():
    b=noise(N,16);c=np.zeros((N,N,3),np.float32)
    for y in range(N):
        for x in range(N):
            u,v=x%48,y%48;col=np.float32((22,52,60))*(.75+.6*b[y,x])
            if (x-y)%48<3:col=col*1.3
            if u in(0,47) or v in(0,47):col=np.float32((12,28,36))
            if (v==24 and u<16) or (u==16 and 14<v<=24) or (v==14 and 16<=u<34) or (u==34 and 14<=v<38) or (v==38 and u>=34):col=np.float32((206,160,72))*(.75+.4*b[y,x])
            if (u-34)**2+(v-38)**2<7 or (u-16)**2+(v-24)**2<5:col=np.float32((255,220,130))
            if u%12==6 and v%12==6:col=np.float32((70,190,190))
            c[y,x]=col
    return quant(np.clip(c,0,255),28)
def arc_wall():
    rg=np.random.RandomState(9);c=np.zeros((N,N,3),np.float32);b=noise(N,8)
    for r in range(3):
        for sh in range(2):
            y0=r*32+4+sh*12;x=0
            while x<N:
                w=rg.randint(3,7);h=rg.randint(8,11);k=rg.randint(0,7);col=[(214,220,208),(190,200,196),(60,120,128),(222,206,160),(200,210,206),(36,76,92),(232,234,224)][k]
                for y in range(y0+11-h,y0+11):
                    for q in range(x,min(N,x+w)):c[y,q]=np.float32(col)*(.62 if q==x else 1.05 if q==x+1 else .9)
                if k%3==0:c[y0+11-h+2:y0+11-h+4,x+1:min(N,x+w-1)]=(255,214,110)
                elif k%3==1:c[y0+7:y0+8,x+1:min(N,x+w-1)]=(110,236,226)
                x+=w+rg.randint(0,2)
            c[y0+11:y0+12+0]=(150,108,58)
        c[r*32:r*32+4]=(18,30,36);c[r*32+28:r*32+32]=(26,40,46);c[r*32+28]=(150,108,58)
    c=np.where(c.sum(2,keepdims=True)==0,np.float32((14,26,34)),c)*(.88+.2*b[...,None]);return quant(np.clip(c,0,255),34)
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={};P={}
    t={'luz':[uri(luz_floor()),uri(luz_wall()),NT.top((70,84,74))],'arc':[uri(arc_floor()),uri(arc_wall()),NT.top((18,34,42))]}
    def ob(k,m,h,ht,cy=0.):a=D.rend(m,0,cy,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for k,m,h,ht in(('fu_school',185,5.6,50),('fu_pewen',186,4.8,78),('fu_fern',187,3,22),('fu_post',188,3,42),('fu_kask',189,3,42),('fu_nest',190,3,18),('fu_ko',191,3.2,34),('fu_desk',192,3,20),('fu_board',193,3.4,32),('fu_vent',199,3,28),('fu_pag',200,3,12),('fu_kas',201,3,13),('fu_root',202,3.4,20),('fu_cuna',203,3,38),('fu_tab',204,3,16),('fu_mata',205,3,22),('fu_ponch',206,3.2,30)):ob(k,m,h,ht)
    ob('arc0',194,3.2,40);ob('arc1',196,3,22);ob('arc2',195,3,20)
    for ch,m in(('K',197),('L',198),('E',197),('G',197)):a=D.rend(m,0,0,3,28);d['arc_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    def walk(m,h,ht,yaws):
        F={}
        for dr,yw in zip('dul',yaws):
            fr=[]
            for i in range(4):
                p=os.path.join(D.T,'o');M=560;subprocess.check_call([X,str(m),str(20+i),str(M),str(M),p,'0','0',str(h/M)],env=dict(os.environ,FOEYAW=str(yw)));fr.append(np.fromfile(p,np.uint8).reshape(M,M,4))
            u=np.any([f[...,3]>0 for f in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;hw=min(M//2,max(M//2-x0,x1-M//2));k=ht/(y1-y0);L=[]
            for f in fr:
                f=f[y0:y1,M//2-hw:M//2+hw];q=NS.small(f[...,:3].astype(np.float32),f[...,3]>0,k);q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;ring=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[ring]=(24,24,40,255);L.append(uri(q))
            F[dr]=L
        return F
    W['n9ask']=walk(180,3,44,(-.35,2.8,.95));W['n9pst']=walk(181,3,46,(-.4,2.74,.9))
    b=walk(178,3.2,66,(0,3.14,1.25));P['fu_bot']={'down':b['d'],'up':b['u'],'left':b['l'],'em':[b['d'][0]]*4}
    S=open(R+'/src/nampeople.js',encoding='utf-8').read();PE=json.JSONDecoder().raw_decode(S[S.index('NMPEO=')+6:])[0]
    P['fu_mil']={dr:[uri(NT.neon(D.dec(u),(120,84,44),None,(150,190,110))) for u in v] for dr,v in PE['v_sop'].items()}
    js='/* made by tools/nam_fu.py: the school of the machines, its archive, what walks in it and its old teacher */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W,'p':P})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w);Object.assign(NMPEO,Q.p)})();\n'
    open(R+'/src/namfudata.js','w').write(js);print('namfudata',len(js)//1000,'KB')
    B=np.full((640,1700,3),(70,90,80),np.uint8)
    def pt(u,x,y,z=1):
        q=D.dec(u);q=cv2.resize(q,None,fx=z,fy=z,interpolation=cv2.INTER_NEAREST);h,w=q.shape[:2];w=min(w,1700-x);h=min(h,640-y)
        if w<=0:return 0
        q=q[:h,:w];k=q[...,3]>0;B[y:y+h,x:x+w][k]=q[k][:,:3];return w
    x=0
    for k in t:
        for u in t[k][:2]:x+=pt(u,x,0,2)+8
    for w in [*W.values(),b]:
        for f in w.values():
            for i in(0,1):x+=pt(f[i],x,10)+3
    x=0;y=205
    for k in o:
        if x>1540:x=0;y+=170
        x+=pt(o[k][0],x,y)+10
    x=0
    for k in d:x+=pt(d[k][0],x,560)+6
    x+=pt(P['fu_mil']['down'][0],x,560)
    cv2.imwrite('/home/claude/work/dg.png',B[...,::-1])
if __name__=='__main__':main()

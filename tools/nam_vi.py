"""Tukulpalayay, second half (Dec 23): Viña del Mar, very far ahead -> src/namvidata.js
  skins   mue  a room over the water: planks and teal boards      mar  the drowned streets: sand on paving, coral on concrete
          anc  the bottom: dark stone with a net over it, walls of chain
  things  tools/namfoes/foes.c, 210 to 238      walks  nvjel, nvcra      people  the painted neighbours, in other clothes, until their sheets arrive
Usage: python3 tools/nam_foes.py nv   (their battle art; then nam_tem_sheets.py and nam_fu_sheets.py again), then python3 tools/nam_vi.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
import nam_tem as NT
R=D.R;uri=D.uri;noise,quant=D.noise,D.quant;N=96
Y,X_=np.mgrid[0:N,0:N];F=lambda *c:np.float32(c)
def fin(c,n=28):return quant(np.clip(c,0,255).astype(np.float32),n)
def mue_floor():
    b=noise(N,24);g=cv2.blur(np.tile(noise(N,2),(1,3)),(23,1))[:,N:2*N];g=np.clip((g-g.mean())*4.2+.5,0,1);v=Y%16;row=Y//16;tn=np.float32([1.,.9,1.06,.86,.98,.92])[row];c=F(150,118,88)*((.66+.24*b+.34*g)*tn)[...,None]
    c[v==0]=F(50,40,42);c[v==1]*=1.16;q=(X_+row*40)%96;c[q==0]=F(56,44,44);nail=np.isin(q,(4,92))&np.isin(v,(5,11));c[nail]=F(126,214,208);return fin(c)
def mue_wall():
    b=noise(N,16);c=F(44,122,124)*(.76+.34*b)[...,None];c[X_%12==0]*=.6;c[X_%12==1]*=1.18;v=Y%32;c[v<4]=(F(196,190,168)*(.8+.25*b)[...,None])[v<4];c[v==4]*=.5;c[v==17]=F(255,196,120);k=(v==16)|(v==18);c[k]=c[k]*.55+F(255,170,90)*.4;c[v>=28]=(F(110,82,62)*(.8+.3*b)[...,None])[v>=28];return fin(c,30)
def mar_floor():
    b=noise(N,24);m=noise(N,12);g=noise(N,3);w=np.sin(X_/N*12.566+3*np.sin(Y/N*6.2832))+np.sin(Y/N*12.566+3*np.cos(X_/N*6.2832));c=F(116,138,134)*(.78+.32*b)[...,None]
    u,v=(X_+(Y//24%2)*12)%24,Y%24;j=(u==0)|(v==0);c[j]=F(58,80,88);c[(u==1)|(v==1)]*=1.1;s=m+.18*g>.62;c[s]=(F(206,186,142)*(.78+.34*g)[...,None])[s];e=(cv2.dilate(s.astype(np.uint8),np.ones((3,3)))>0)&~s;c[e]*=.78
    l=np.abs(w)<.16;c[l]=c[l]*.72+F(150,240,226)*.34;p=(g>.93)&s;c[p]=F(250,236,214);return fin(c)
def mar_wall():
    b=noise(N,14);m=noise(N,9);g=noise(N,3);c=F(70,84,104)*(.76+.4*b)[...,None];v=Y%32;u=X_%24
    w=(v>9)&(v<20)&(u>5)&(u<18);c[w]=(F(20,44,60)*(.8+.5*b)[...,None])[w];lit=w&((X_//24+Y//32)%3==0);c[lit]=F(255,204,120)*.9;fr=((v==9)|(v==20))&(u>4)&(u<19)|((u==5)|(u==18))&(v>8)&(v<21);c[fr]=F(120,136,150);c[v<3]*=.6
    q=m+.25*g>.74;c[q]=(F(226,112,96)*(.6+.6*g)[...,None])[q];q=(m+.2*g<.30);c[q]=(F(86,112,52)*(.6+.6*g)[...,None])[q];k=(v>26);c[k]=(F(168,150,112)*(.7+.4*g)[...,None])[k];return fin(c,32)
def anc_floor():
    b=noise(N,20);g=noise(N,4);c=F(20,54,66)*(.68+.6*b+.1*g)[...,None];a=(X_+Y)%24;d=(X_-Y)%24;r=(a<2)|(d<2);c[r]=(F(120,104,62)*(.66+.5*g)[...,None])[r];k=((a<4)&(d<4));c[k]=F(176,150,88);k=((a<2)&(d<2));c[k]=F(222,196,124)
    z=(noise(N,10)>.78);c[z&~r]=c[z&~r]*.6+F(70,220,206)*.22;return fin(c)
def anc_wall():
    b=noise(N,12);c=F(16,34,48)*(.7+.7*b)[...,None]
    for col in range(4):
        for i in range(-1,5):
            cx,cy=col*24+12,i*24+(col%2)*12+12;e=((X_-cx)/7.)**2+((Y-cy)/11.)**2;k=(e<1)&(e>.36);c[k]=(F(134,148,164)*(.62+.5*b+.22*((X_-cx)<-2))[...,None])[k];k=(np.abs(X_-cx)<2)&(np.abs(Y-cy-12)<8);c[k]=(F(168,182,196)*(.7+.4*b)[...,None])[k]
    q=noise(N,7)>.9;c[q]=F(150,84,56)*.8;return fin(c,30)
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={};P={}
    t={'mue':[uri(mue_floor()),uri(mue_wall()),NT.top((36,74,82))],'mar':[uri(mar_floor()),uri(mar_wall()),NT.top((52,70,84))],'anc':[uri(anc_floor()),uri(anc_wall()),NT.top((14,28,40))]}
    def ob(k,m,h,ht,cy=0.):a=D.rend(m,0,cy,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for k,m,h,ht,cy in(('vi_reloj',210,3.4,40,0),('vi_farol',211,3.4,44,0),('vi_torre0',212,4.6,104,.2),('vi_torre1',213,4,80,0),('vi_horno',214,3.4,40,0),('vi_bote',215,3.4,34,0),('vi_bot',216,3.4,13,0),('vi_plinto',217,3.4,24,0),('vi_cadena',218,3.4,20,0),('vi_ancla',219,3.4,46,0),
        ('vi_alga',222,3.4,30,0),('vi_mesa',228,3.8,26,0),('vi_flor0',229,3.4,24,0),('vi_flor1',230,3.4,24,0),('vi_flor2',231,3.4,24,0),('vi_flor3',232,3.4,24,0),('vi_ojo',233,3.4,26,0),('vi_gav',234,3.4,15,0),('vi_tranvia',235,4,46,.2),('vi_silla',236,3.4,28,0),('vi_tapa',237,3.4,28,0),('vi_red',238,3.4,34,0),('vi_caracol',225,3.4,20,0)):ob(k,m,h,ht,cy)
    ob('mar0',220,3.4,28);ob('mar1',221,3.4,36);ob('mar2',222,3.4,32);ob('mar3',227,3,20);ob('mar4',226,3.4,24)
    for ch,m in(('K',223),('L',224),('E',223),('G',223)):a=D.rend(m,0,0,3,28);d['mar_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    def walk(m,h,ht,yaws):
        F_={}
        for dr,yw in zip('dul',yaws):
            fr=[]
            for i in range(4):
                p=os.path.join(D.T,'o');M=560;subprocess.check_call([X,str(m),str(20+i),str(M),str(M),p,'0','0',str(h/M)],env=dict(os.environ,FOEYAW=str(yw)));fr.append(np.fromfile(p,np.uint8).reshape(M,M,4))
            u=np.any([f[...,3]>0 for f in fr],axis=0);ys,xs=np.where(u);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;hw=min(M//2,max(M//2-x0,x1-M//2));k=ht/(y1-y0);L=[]
            for f in fr:
                f=f[y0:y1,M//2-hw:M//2+hw];q=NS.small(f[...,:3].astype(np.float32),f[...,3]>0,k);q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;ring=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[ring]=(24,24,40,255);L.append(uri(q))
            F_[dr]=L
        return F_
    W['nvjel']=walk(177,3.2,46,(-.25,2.9,.9));W['nvcra']=walk(179,3.3,42,(-.35,2.8,.85))
    S=open(R+'/src/nampeople.js',encoding='utf-8').read();PE=json.JSONDecoder().raw_decode(S[S.index('NMPEO=')+6:])[0]
    for k,b,cl,rim in(('vi_pan','h_fer',(52,128,132),(255,190,120)),('vi_rad','zoila',(142,78,58),(120,226,220)),('vi_ara','v_jar',(120,112,52),(255,190,120)),('vi_mus','h_est',(52,84,150),(255,190,120)),('vi_nin','payllalef',(196,106,56),(120,226,220)),('vi_pes','h_ail',(196,150,48),(120,226,220)),('vi_rel','fucha',(66,104,84),(255,190,120))):
        P[k]={dr:[uri(NT.neon(D.dec(u),cl,None,rim)) for u in v] for dr,v in PE[b].items()}
    S=open(R+'/src/namfudata.js',encoding='utf-8').read();L=json.JSONDecoder().raw_decode(S[S.index('Q=')+2:])[0]['p']['fulik']
    def red(u):
        a=D.dec(u);f=a[...,:3].astype(np.float32);r,g,b=f[...,0],f[...,1],f[...,2];y=np.arange(a.shape[0])[:,None]/a.shape[0];k=(a[...,3]>0)&(b<r*.45)&(g>r*.67)&(r>60)&(y>.34)&(y<.8);f[k]=np.stack([r*.94,r*.40,r*.34],-1)[k];g2=(a[...,3]>0)&(y>.84)&(r>g*1.15);f[g2]=np.stack([r*.32,r*.5,r*.86],-1)[g2];a[...,:3]=np.clip(f,0,255);return uri(a)
    P['vi_suy']={dr:[red(u) for u in v] for dr,v in L.items()}
    js='/* made by tools/nam_vi.py: Viña del Mar over the water, the drowned streets, the bottom, and the people of the boardwalk */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W,'p':P})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w);Object.assign(NMPEO,Q.p)})();\n'
    open(R+'/src/namvidata.js','w').write(js);print('namvidata',len(js)//1000,'KB')
    B=np.full((900,1700,3),(70,90,80),np.uint8)
    def pt(u,x,y,z=1):
        q=D.dec(u);q=cv2.resize(q,None,fx=z,fy=z,interpolation=cv2.INTER_NEAREST);h,w=q.shape[:2];w=min(w,1700-x);h=min(h,900-y)
        if w<=0 or h<=0:return 0
        q=q[:h,:w];k=q[...,3]>0;B[y:y+h,x:x+w][k]=q[k][:,:3];return w
    x=0
    for k in t:
        for u in t[k][:2]:x+=pt(u,x,0,2)+8
    x=0
    for w in W.values():
        for f in w.values():
            for i in(0,1,2):x+=pt(f[i],x,200)+3
    for k in P:x+=pt(P[k]['down'][0],x,200)+4
    x=0;y=300
    for k in o:
        if x>1500:x=0;y+=215
        x+=pt(o[k][0],x,y)+10
    for k in d:x+=pt(d[k][0],x,y)+6
    cv2.imwrite('/home/claude/work/dg.png',B[...,::-1])
if __name__=='__main__':main()

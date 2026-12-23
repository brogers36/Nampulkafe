"""Wiñolayay, second half (Dec 23): Concepción, very far ahead: the city in the air -> src/namcodata.js
  skins   cub  the deck: pale hexagons with grass between them, rails of glass     maq  the engines: grating over fire, walls of pipes
          tim  the place of the wheel: black glass with a chart of lines that never come back
  things  tools/namfoes/foes.c, 244 to 262      walks  nxwel, nxchi      people  the painted neighbours, in other clothes, until their sheets arrive
Usage: python3 tools/nam_foes.py nx   (their battle art; then nam_tem_sheets.py and nam_fu_sheets.py again), then python3 tools/nam_co.py"""
import os,json,subprocess,tempfile,numpy as np,cv2
import nam_dgart as D
import nam_sheets as NS
import nam_tem as NT
R=D.R;uri=D.uri;noise,quant=D.noise,D.quant;N=96
Y,X_=np.mgrid[0:N,0:N];F=lambda *c:np.float32(c)
def fin(c,n=28):return quant(np.clip(c,0,255).astype(np.float32),n)
def cub_floor():
    b=noise(N,24);g=noise(N,3);u=X_/N*4;v=Y/N*4;d=np.full((N,N),9.);d2=d.copy();idx=np.zeros((N,N),int);n=0
    for j in range(-1,6):
        for i in range(-1,6):
            cx=i+(j%2)*.5;cy=j;e=np.hypot(u-cx,(v-cy)*1.05);m=e<d;d2=np.where(m,d,np.minimum(d2,e));idx=np.where(m,((i%4)*7+(j%4)*5)%9,idx);d=np.where(m,e,d);n+=1
    ed=d2-d;t=np.float32([1.,.95,1.04,.9,.98,1.06,.93,1.01,.96])[idx];c=F(176,184,186)*((.80+.2*b+.06*g)*t)[...,None];c[ed<.16]=(F(92,142,74)*(.7+.6*g)[...,None])[ed<.16];c[(ed>=.16)&(ed<.23)]*=.72;c[(ed>.24)&(ed<.29)]*=1.1;k=(idx==4)&(d<.12);c[k]=F(120,240,230);return fin(c)
def cub_wall():
    b=noise(N,16);c=F(222,228,226)*(.78+.24*b)[...,None];v=Y%32;c[X_%24==0]*=.66;k=(v>7)&(v<19)&(X_%24>4)&(X_%24<20);c[k]=(F(84,170,196)*(.7+.5*b)[...,None])[k];c[k&((X_+Y)%24<4)]*=1.35;c[v==22]=F(110,240,220);q=(v>25)&(noise(N,4)>.42);c[q]=F(84,150,72);c[v<2]*=.6;return fin(c,30)
def maq_floor():
    b=noise(N,20);g=noise(N,5);c=F(70,66,84)*(.75+.4*b)[...,None];u=X_%12;v=Y%12;hole=(np.abs(u-6)<4)&(np.abs(v-6)<3);heat=np.clip(noise(N,16)*1.7-.45,0,1);c[hole]=(F(34,22,34)*(1-heat)[...,None]+F(255,128,44)*heat[...,None])[hole];c[(v==2)&(np.abs(u-6)<5)]*=1.5
    p=(X_%48<2)|(Y%48<2);c[p]=(F(150,130,86)*(.7+.4*g)[...,None])[p];r=np.isin(X_%48,(5,6,42,43))&np.isin(Y%48,(5,6,42,43));c[r]=F(226,204,142);return fin(c)
def maq_wall():
    b=noise(N,14);c=F(48,46,66)*(.8+.4*b)[...,None]
    for x0,w,col in((4,14,(178,104,56)),(24,8,(58,140,134)),(38,18,(98,104,128)),(62,10,(196,152,58)),(78,14,(118,64,54))):
        k=(X_>=x0)&(X_<x0+w);s=np.sin((X_-x0+.5)/w*np.pi);c[k]=(F(*col)*(.34+.8*s*(.8+.3*b))[...,None])[k];j=k&(Y%32<4);c[j]*=1.35;j=k&(Y%32==4);c[j]*=.5
    e=noise(N,6)>.93;c[e]=F(255,180,90);return fin(c,34)
def belt():
    b=noise(N,16);c=F(44,42,54)*(.84+.3*b)[...,None];w=(X_+np.abs((Y%32)-16))%24;k=w<5;c[k]=(F(232,178,52)*(.78+.3*b)[...,None])[k];k=(Y%32<3);c[k]=(F(132,138,156)*(.8+.3*b)[...,None])[k];c[(Y%32)==3]*=.5;return fin(c)
def tim_floor():
    b=noise(N,24);c=F(22,28,52)*(.8+.5*b)[...,None];r=np.hypot(X_-48,Y-48)
    for q in(14,26,38,47):k=np.abs(r-q)<.8;c[k]=F(74,150,190)*.8
    a=np.arctan2(Y-48.,X_-48.);k=(np.abs(((a/np.pi*8)%1)-.5)>.47)&(r>14)&(r<47);c[k]=F(84,170,200)*.7
    for i in range(5):
        t=np.linspace(0,1,200);x=48+t*(40+4*i)*np.cos(i*1.3+t*1.4);y=48+t*(40+4*i)*np.sin(i*1.3+t*1.4)
        for p,z in zip(x.astype(int)%N,y.astype(int)%N):c[z,p]=F(255,150,70)
    return fin(c)
def tim_wall():
    b=noise(N,12);c=F(20,24,46)*(.7+.6*b)[...,None]
    for i in range(6):k=np.abs((X_*(1 if i%2 else -1)+Y*2+i*17)%64-32)<1;c[k]=F(90,190,220)*.7
    v=Y%32;u=X_%32;k=(v>8)&(v<16)&(u>5)&(u<27)&((X_//32+Y//32)%2==0);c[k]=F(214,186,80)*.8;k&=(u>20)&(np.abs(v-12)>(27-u)*.6);c[k]=F(20,24,46);return fin(c,30)
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};d={};W={};P={}
    t={'cub':[uri(cub_floor()),uri(cub_wall()),NT.top((70,92,96))],'maq':[uri(maq_floor()),uri(maq_wall()),NT.top((34,30,48))],'tim':[uri(tim_floor()),uri(tim_wall()),NT.top((14,18,38))]}
    def ob(k,m,h,ht,cy=0.):a=D.rend(m,0,cy,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    for k,m,h,ht,cy in(('co_timon',244,3.0,40,0),('co_puerta',245,3.2,54,0),('co_arbol',246,4.0,128,0),('co_helice',247,3.0,40,0),('co_antena',248,3.4,62,0),('co_canasto',249,3.0,44,0),('co_puesto',250,3.8,42,0),('co_lente',251,3.0,34,0),('co_casa',252,3.4,52,0),('co_torre',253,4.8,112,.2),
        ('co_semilla',254,3.2,30,0),('co_mapa',255,3.0,36,0),('co_maleta',261,3.0,20,0),('co_letrero',262,3.2,36,0)):ob(k,m,h,ht,cy)
    ob('maq0',256,3.0,30);ob('maq1',257,3.0,34);ob('maq2',258,3.0,34);ob('maq3',261,3,20);ob('maq4',260,3.0,28);o['co_belt']=[uri(belt()),48,48]
    for ch,m in(('K',259),('L',259),('E',259),('G',259)):a=D.rend(m,0,0,2.7,28);d['maq_door'+ch]=[uri(a),a.shape[1]/2,a.shape[0]/2]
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
    W['nxwel']=walk(239,3.3,48,(-.2,2.9,.9));W['nxchi']=walk(240,3.1,40,(-.2,2.9,.9))
    S=open(R+'/src/nampeople.js',encoding='utf-8').read();PE=json.JSONDecoder().raw_decode(S[S.index('NMPEO=')+6:])[0]
    for k,b,cl,rim in(('co_ayi','pamela',(58,128,116),(120,240,230)),('co_mil','v_jar',(150,84,48),(255,196,120)),('co_kol','zoila',(96,78,140),(120,240,230)),('co_wen','h_est',(66,112,62),(255,196,120)),('co_rup','h_fer',(176,72,64),(255,196,120)),('co_ank','payllalef',(212,160,52),(120,240,230)),('co_vec','fucha',(70,90,120),(120,240,230)),('co_vec2','h_ail',(150,96,130),(255,196,120))):
        if b not in PE:print('no',b);continue
        P[k]={dr:[uri(NT.neon(D.dec(u),cl,None,rim)) for u in v] for dr,v in PE[b].items()}
    js='/* made by tools/nam_co.py: Concepción in the air, its engines, the place of the wheel, and the people of the city */\n(function(){const Q='+json.dumps({'t':t,'o':o,'d':d,'w':W,'p':P})+';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w);Object.assign(NMPEO,Q.p)})();\n'
    open(R+'/src/namcodata.js','w').write(js);print('namcodata',len(js)//1000,'KB')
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

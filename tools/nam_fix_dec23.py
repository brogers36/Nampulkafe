"""Dec 23, night, Brandon: "the Trangliñ wün art needs to be brought more in line with the art style of the game"; "Fermina needs updated sprite and text box pic art".
  Trangliñ wün   its battle figure is now the painted snarling one (his side view, turned round, and his attack), instead of the chrome front view
  Fermina        art/nam/sheets/p_fermina.png, repainted from the sheet of the basket weaver of San Pedro: dark green dress, rust shawl, brown skin, wool in the basket
Both are stand-ins until the sheets of docs/Nampulkafe_retoques_Gemini.docx arrive.   python3 tools/nam_fix_dec23.py   (after tools/nam_chase_sheets.py)"""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np,cv2
import nam_chase_sheets as C
import nam_sheets as NS,nam_people as NP
R=NS.R;uri=NS.uri
def ice(a):   # steel to ice: the blues of his own frozen form
    o=a.copy();f=a[...,:3].astype(np.float32);l=f@np.float32((.3,.59,.11));warm=(f[...,0]>f[...,2]+25);xs=np.float32((0,40,90,150,205,255));P=np.float32(((8,10,26),(18,34,66),(42,82,128),(94,150,192),(160,210,232),(226,246,252)));q=np.dstack([np.interp(l,xs,P[:,i]) for i in range(3)])
    k=np.where(warm,0,.78)[...,None];o[...,:3]=np.clip(f*(1-k)+q*k,0,255)//4*4;return o
def flat(a):   # the back view is the shiny one: fewer steps of light
    o=a.copy();f=a[...,:3].astype(np.float32);o[...,:3]=np.clip(90+(f-90)*.72-6,0,255).astype(np.uint8);return o
def foe():
    p=R+'/src/namchdata.js';t=open(p,encoding='utf-8').read();dec=json.JSONDecoder();a=t.index('const D=')+8;_,n=dec.raw_decode(t[a:]);b=t.index('E=',a+n)+2;E,n2=dec.raw_decode(t[b:])
    w=NS.cells(C.S+'walk_nhtra.png',4,3);f4=NS.cells(C.S+'nhtra.png',2,2)[3];T='nhtra';s=w[8:12];bx=[NS.box(m) for _,m in s];hw=max((q[2]-q[0])/2 for q in bx);U=max(q[3]-q[1] for q in bx);k=84/U
    bb=[((q[0]+q[2])/2-hw,q[3]-U,(q[0]+q[2])/2+hw,q[3]) for q in bx];g=lambda i,z:ice(C.sm(s[i],bb[i],z));q=NS.box(f4[1]);h=lambda z:ice(C.sm(f4,q,z))
    k4=98/(q[3]-q[1]);o1=[g(0,k),g(1,k),g(2,k),C.mir(h(k4))];o2=[g(0,2*k),g(1,2*k),g(2,2*k),C.mir(h(2*k4))];H,W=o1[0].shape[:2]   # the battle mirrors them
    E['en'][T]=uri(o1[0]);E['idl'][T]=[uri(x) for x in o1];E['en2'][T]=uri(o2[0]);E['idl2'][T]=[uri(x) for x in o2];E['mp'][T]=uri(h(82/(q[3]-q[1])));E['sz'][T]={'cw':W+6,'ch':H+4,'bw':W,'bh':H}
    _,u,l=NP.cut(C.S+'walk_nhtra.png',3,64);d0=h(66/(q[3]-q[1]));hh,ww=d0.shape[:2];d=[]
    for i in range(4):   # coming toward us: the snarling face, up and down on its hands
        sy=(1,.95,1,.95)[i];z=cv2.resize(d0,(ww,round(hh*sy)),interpolation=cv2.INTER_NEAREST);c=np.zeros((hh,ww,4),np.uint8);c[hh-z.shape[0]:]=z;d.append(c if i<2 else c[:,::-1].copy())
    E['wk'][T]={'d':[uri(x) for x in d],'u':[uri(ice(flat(x))) for x in u],'l':[uri(ice(x)) for x in l]};open(p,'w',encoding='utf-8').write(t[:b]+json.dumps(E)+t[b+n2:]);print('nhtra',W,H);return o2+d+[ice(flat(u[0]))]+[ice(l[0])]
def fermina():
    a=cv2.imread(NS.S+'p_v_ces.png');h=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(np.int32);H,S,V=h[...,0],h[...,1],h[...,2];bg=(a[...,2]>200)&(a[...,1]<80)&(a[...,0]>200);o=a.astype(np.float32);v=V.astype(np.float32)
    blue=(H>98)&(H<128)&(S>70)&~bg;P=lambda m,c:o.__setitem__(m,np.clip(np.float32(c)[::-1]*(v[m]/255)[:,None],0,255))
    P(blue,(70,196,128))                                                              # dress: dark green
    f=o[...,::-1];r,g,b=f[...,0],f[...,1],f[...,2];skin=(r>150)&(g>95)&(r-b>58)&(r-b<125)&(r-g>38)&(r-g<78)&~bg;Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]];o[skin]*=np.float32((.62,.72,.80))   # B,G,R: warm brown
    red=((H<12)|(H>172))&(S>105)&(V>70)&~bg&~skin;top=np.float32((25,290,548,793))*a.shape[0]/1024;fy=(Y-top[np.clip(Y*4//a.shape[0],0,3)])/(220*a.shape[0]/1024);hand=red&((fy<.29)|(fy>.60));red&=~hand;o[hand]*=np.float32((.62,.72,.80));o[red]*=np.float32((.62,1.02,1.10)) # shawl: rust
    k=a.shape[1]/1400;pts=[(240,226),(592,222),(940,226),(1292,220),(100,572),(448,570),(800,572),(1148,568),(182,928),(544,926),None,(1240,926),(177,1268),(525,1244),(932,1276),(1290,1272)]
    for n,q in enumerate(pts):
        if not q:continue
        for dx,dy,rr,c in((-15,2,12,(206,220,226)),(14,2,12,(196,210,218)),(0,-5,14,(226,238,244))):
            cx,cy=round((q[0]+dx)*k),round((q[1]+dy)*k);R0=max(3,round(rr*k));cv2.circle(o,(cx,cy),R0+1,(34,44,62),-1);cv2.circle(o,(cx,cy),R0,c,-1);cv2.circle(o,(cx+1,cy+2),max(1,R0-3),(168,186,198),1)
    cv2.imwrite(NS.S+'p_fermina.png',np.clip(o,0,255).astype(np.uint8));d,u,l,e=NP.cut(NS.S+'p_fermina.png',4,60);Q={'down':d,'up':u,'left':l,'em':e};p=R+'/src/nampeople.js';t=open(p,encoding='utf-8').read();i=t.index('NMPEO=')+6;J,n=json.JSONDecoder().raw_decode(t[i:]);J['pufer']={k:[uri(x) for x in v] for k,v in Q.items()};open(p,'w',encoding='utf-8').write(t[:i]+json.dumps(J)+t[i+n:]);return d[:2]+u[:1]+l[:2]+e
if __name__=='__main__':
    B=np.full((420,1500,3),(96,84,70),np.uint8);y=0
    for r in(foe(),fermina()):
        x=0
        for a in r:m=a[...,3]>0;B[y:y+a.shape[0],x:x+a.shape[1]][m]=a[m][:,:3][:,::-1];x+=a.shape[1]+6
        y+=215
    cv2.imwrite('/tmp/fx.png',cv2.resize(B,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_NEAREST))

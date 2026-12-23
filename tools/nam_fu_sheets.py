"""Brandon's painted sheets for the school of the machines (Gemini, Dec 23, 21 of 24) in place of the rendered and borrowed art
  art/nam/sheets/fut/   under the names of docs/escuela_futura_prompts.txt (still missing: fu_things1, fu_things2, fu_things3)
  -> src/namfoe.js  battle figures n9*      -> src/namfudata.js  everything else
Usage: python3 tools/nam_fu.py && python3 tools/nam_fu_sheets.py   (and again after tools/nam_foes.py n9)"""
import json,numpy as np,cv2
import nam_tem_sheets as T
import nam_sheets as NS
import nam_people as NP
R=NS.R;S=NS.S+'fut/';uri=NS.uri
BS={'n9ask':54,'n9pst':60,'n9cnt':98,'n9mrk':90,'n9kno':126,'n9kno2':126}
PE={'fulik':('fu_likanray',52),'fulem':('fu_lemunao',45),'fu_mil':('fu_millantu',65),'fu_bot':('fu_kimelfe',66)}
def green(a):   # the red poncho in moss green: one of the four who hide
    a=a.copy();f=a[...,:3].astype(np.float32);r,g,b=f[...,0],f[...,1],f[...,2];k=(a[...,3]>0)&(r>g*1.9)&(r>50);f[k]=np.stack([r*.42,r*.62,r*.34],-1)[k];a[...,:3]=np.clip(f,0,255);return a
def blue(a):    # the mustard tunic in river blue
    a=a.copy();f=a[...,:3].astype(np.float32);r,g,b=f[...,0],f[...,1],f[...,2];y=np.arange(a.shape[0])[:,None]/a.shape[0];k=(a[...,3]>0)&(b<r*.45)&(g>r*.67)&(r>60)&(y>.34)&(y<.8);f[k]=np.stack([r*.36,r*.62,r*.74],-1)[k];a[...,:3]=np.clip(f,0,255);return a
_key=T.key
ASKQ=[(190,176,272,304,1),(700,184,782,312,1),(190,672,272,800,1),(575,735,628,797,0),(540,808,605,895,0),(634,786,684,848,0),(618,868,670,932,0)]   # where the question marks are
def key(p):     # the dust round the broken abacus: grey, not violet
    c,k=_key(p)
    if 'def_n9cnt' in p:
        f=c.astype(np.float32);q=(f[...,2]>f[...,1]+10)&(f[...,0]>f[...,1]+6);f[q]=f[q][:,1:2]*np.array([1.04,1.02,.98]);c=np.clip(f,0,255).astype(c.dtype)
    if p.endswith('/n9ask.png'):    # the battle mirrors every figure: its question marks are turned beforehand, so that they read well there
        f=c.astype(np.float32);r,g,b=f[...,0],f[...,1],f[...,2];gold=k&(r>120)&(r-b>45);out=c.copy();ko=k.copy()
        for x0,y0,x1,y1,scr in ASKQ:
            m=gold[y0:y1,x0:x1];ys,xs=np.where(m);X=x0+xs.min();Y=y0+ys.min();X1=x0+xs.max()+1;Y1=y0+ys.max()+1;S0=slice(max(0,Y-7),Y1+7),slice(max(0,X-7),X1+7)
            if scr:                      # on the blue screen: the whole patch turns round
                pt=c[y0:y1,x0:x1];out[y0:y1,x0:x1]=pt[:,::-1]
            else:out[S0]=c[S0][:,::-1];ko[S0]=k[S0][:,::-1]
        d=np.array([65.,160.]);d/=np.hypot(*d);n=np.array([d[1],-d[0]]);C=np.array([764.,770.]);yy,xx=np.mgrid[0:c.shape[0],0:c.shape[1]];u=(xx-C[0])*n[0]+(yy-C[1])*n[1];w=(xx-C[0])*d[0]+(yy-C[1])*d[1]   # the diving one is tilted: about its own axis
        in_=(abs(u)<41)&(abs(w)<68);A=2*np.outer(d,d)-np.eye(2);t=C-A@C;rf=cv2.warpAffine(c.astype(np.float32),np.hstack([A,t[:,None]]).astype(np.float32),(c.shape[1],c.shape[0]),flags=cv2.INTER_LINEAR);out[in_]=rf[in_].astype(out.dtype)
        c,k=out,ko
    return c,k
def main():
    NS.key=key
    dec=json.JSONDecoder();p=R+'/src/namfoe.js';s=open(p,encoding='utf-8').read();i=s.index('NMFOE=')+6;J,_=dec.raw_decode(s[i:]);j=s.index('NMFOE2=')+7;K,e2=dec.raw_decode(s[j:]);tail=s[j+e2:];DEF={};show=[]
    T.battle(J,K,BS,{'n9ask'},S,{'n9cnt':'def_n9cnt','n9mrk':'def_n9mrk','n9kno2':'def_n9kno'},DEF,show)
    open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+',NMFOE2='+json.dumps(K)+tail)
    q=R+'/src/namfudata.js';s=open(q,encoding='utf-8').read();i=s.index('Q=')+2;Q,_=dec.raw_decode(s[i:])
    for k,f,ht in(('fu_school','fu_school',75),('fu_pewen','fu_pewen',92)):a=T.thing(NS.cells(S+f+'.png',1,1)[0],ht);Q['o'][k]=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    for t,h in(('n9ask',62),('n9pst',62)):d,u,l=NP.cut(S+'walk_'+t+'.png',3,h);Q['w'][t]={'d':[uri(x) for x in d],'u':[uri(x) for x in u],'l':[uri(x) for x in l]};show.append(d+u[:1]+l)
    for k,(f,h) in PE.items():
        d,u,l,em=NP.cut(S+f+'.png',4,h)
        for n,g in [(k,lambda a:a)]+([('fuk1',green)] if k=='fulem' else [('fuk2',blue)] if k=='fulik' else []):
            X={'down':[g(x) for x in d],'up':[g(x) for x in u],'left':[g(x) for x in l],'em':[g(x) for x in em]};Q['p'][n]={w:[uri(x) for x in v] for w,v in X.items()};show.append(X['down'][:2]+X['up'][:1]+X['left'][:2]+X['em'])
    a=cv2.imread(S+'fu_sup_sala.png');b=cv2.imread(S+'fu_sup_archivo.png');t={'luz':[T.tex(a,2,2,382,382),T.tex(a,708,0,1342,756)],'arc':[T.tex(b,84,125,422,465),T.tex(b,674,0,1342,756)]};sw=[]
    for k,(f,w) in t.items():Q['t'][k][0]=uri(f);Q['t'][k][1]=uri(w);sw+=[np.tile(f,(2,2,1)),np.tile(w,(1,2,1))]
    show.append(sw);Q['b']={'archivo':T.jpg(S+'fu_fondo_archivo.png',1280,720,86),'clase':T.jpg(S+'fu_primera_clase.png',1344,756,88)};Q['x']=DEF
    js=s[:i]+json.dumps(Q)+''';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w);Object.assign(NMPEO,Q.p);
if(typeof DSEQ!=='undefined')for(const t in Q.x){DSEQ[t]=[];Q.x[t].forEach(([u,dx,dy,u2],k)=>{const im=new Image(),i2=new Image();i2.src=u2;im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;im.onload=()=>{DSEQ[t][k]={im,dx,dy}};im.src=u})}
window.NMFUB={};for(const k in Q.b){const i=new Image();i.src=Q.b[k];NMFUB[k]=i}})();
''';open(q,'w',encoding='utf-8').write(js);print('namfudata',len(js)//1000,'KB')
    B=np.full((2300,2400,3),(84,96,84),np.uint8);x=y=mh=0
    for r in show:
        w=sum(a.shape[1]+6 for a in r);h=max(a.shape[0] for a in r)
        if x+w>2400:x=0;y+=mh+6;mh=0
        if y+h>2300:break
        for a in r:
            k=a[...,3]>0;z=B[y+h-a.shape[0]:y+h,x:x+a.shape[1]];z[k]=a[k][:,:3];x+=a.shape[1]+6
        mh=max(mh,h);x+=14
    cv2.imwrite('/home/claude/work/dg.png',B[:y+mh+4,:,::-1])
if __name__=='__main__':main()

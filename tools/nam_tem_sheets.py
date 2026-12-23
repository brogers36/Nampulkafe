"""Brandon's 25 painted sheets for Temuco (Gemini, Dec 23, second document) in place of the rendered and borrowed art
  art/nam/sheets/tem/   the pictures under the names of docs/temuko_prompts.txt
  -> src/namfoe.js      battle figures n8* (run this again after tools/nam_foes.py n8)
  -> src/namtemdata.js  floors, walls, things, doors, the tower, the walkers, the people (with and without the device), three breakings, two battle
                        places and the picture of the ending
Usage: python3 tools/nam_tem.py && python3 tools/nam_tem_sheets.py"""
import os,re,json,base64,numpy as np,cv2
import nam_sheets as NS
import nam_people as NP
import nam_tem as NT
R=NS.R;S=NS.S+'tem/';uri=NS.uri;old=NS.key
PAINTED=re.compile('/(tem|fut)/');GLOW=re.compile('/(n8nut2|def_n8nut|n9kno2?|def_n9kno|def_n9mrk|n9ask)[.]')   # golden light painted over the magenta
def key(p):
    if not PAINTED.search(p) or GLOW.search(p):
        c,k=old(p)
        if PAINTED.search(p):   # it came out pink: gold again
            o=c;q=(o[...,0]>o[...,1]+25)&(o[...,2]>o[...,1]-18)&(o[...,0]>110)&(o[...,0]>o[...,2]+20);
            if 'def_n9mrk' in p:q[:o.shape[0]//2]=0;q[:,:o.shape[1]//2]=0   # only the lamp: its beak is red
            o[...,1]=np.where(q,np.maximum(o[...,1],o[...,0]*.76),o[...,1]);o[...,2]=np.where(q,o[...,0]*.42,o[...,2])
        return c,k
    a=cv2.imread(p)[...,::-1].astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2];m=np.minimum(r,b)-g;mxx=np.maximum(r,b)
    bg=((m/np.maximum(mxx,1)>.66)&(mxx>84))|(m>150);bg=cv2.morphologyEx(bg.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2)))>0   # plum and burgundy cloth stay: they are never this pure
    e=(cv2.dilate(bg.astype(np.uint8),np.ones((5,5)))>0)&~bg;sp=np.where(e,np.maximum(m,0),np.maximum(m-70,0));o=a.copy();o[...,0]-=sp*.95;o[...,2]-=sp*.95
    return np.clip(o,0,255),~bg
NS.key=key
BS={'n8bub':50,'n8spi':50,'n8dgl':96,'n8all':96,'n8nut':126,'n8nut2':126};FLY={'n8bub'}
PE={'tm_abu':('tm_kinturay',62,'x'),'tm_say':('tm_sayen',63,'x'),'tm_lin':('tm_linkoyan',67,'x'),'tm_pay':('tm_payllal',65,None),'tm_v1':('tm_lefitray',64,'x')}
G1=[('tm_sofa',28),('tm_desk',34),('tm_bed',40),('tm_kitch',46),('tm_metawe',24),('tm_vent',30),('tm_table',24),('tm_shelf',42)]
G2=[('tm_lift',46),('tm_smile',38),('tm_kofke',46),('tm_relay',36),('tm_pot',14),('tm_wheat',24),('tm_seed',17),('tm_car',24),('tm_panel',28)]
def ring(q):
    q=np.pad(q,((1,1),(1,1),(0,0)));al=q[...,3]>0;r=cv2.dilate(al.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))).astype(bool)&~al;q[r]=(24,24,40,255);return q
def gold(c,m,top):   # the magenta that shone between the ears of wheat
    c=c.copy();r,g,b=c[...,0],c[...,1],c[...,2];q=m&(r>70)&(r>g*1.3)&(np.arange(m.shape[0])[:,None]<top);c[...,1]=np.where(q,r*.7,g);c[...,2]=np.where(q,r*.3,b);return c,m
def cool(c,m,k=.72):   # violet left over from the background, back to blue glass
    c=c.copy();q=m&(np.minimum(c[...,0],c[...,2])-c[...,1]>8);c[...,0]=np.where(q,np.minimum(c[...,0]*k,c[...,1]*1.05),c[...,0]);return c,m
def thing(cl,ht,rg=0):c,m=cl;c,m=NS.crop(c,m,*NS.box(m));a=NS.small(c,m,2*ht/m.shape[0]);return ring(a) if rg else a
def ear(a,d):
    a=a.copy();al=a[...,3]>0;ys=np.where(al.any(1))[0];y0,y1=ys[0],ys[-1]+1;hy=int(y0+(y1-y0)*.28);row=np.where(al[y0:y0+max(4,int((y1-y0)*.2))].any(0))[0]
    if not len(row):return a
    x={'d':row[0]+1,'l':(row[0]+row[-1])//2,'u':row[-1]-3}[d];a[hy-1:hy+3,x:x+3]=(90,236,255,255);a[hy,x:x+2]=(240,255,255,255);return a
def jpg(p,w,h,q):
    a=cv2.imread(p);H,W=a.shape[:2];k=max(w/W,h/H);a=cv2.resize(a,(round(W*k),round(H*k)),interpolation=cv2.INTER_AREA);y=(a.shape[0]-h)//2;x=(a.shape[1]-w)//2;ok,b=cv2.imencode('.webp',a[y:y+h,x:x+w],[cv2.IMWRITE_WEBP_QUALITY,q]);return 'data:image/webp;base64,'+base64.b64encode(b).decode()
def tex(a,x0,y0,x1,y1):q=cv2.resize(a[y0:y1,x0:x1],(96,96),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32);b=cv2.GaussianBlur(q,(0,0),1.1);return NT.quant(np.clip(q+(q-b)*.5,0,255),40)
def lights(f):   # the messages going by, far below the grating
    f=f.copy();c=f[...,:3].astype(np.float32);d=np.clip((62-c.mean(2))/40,0,1)[...,None];n=NT.noise(96,16)[...,None];c=c+d*(np.float32((10,120,170))*np.clip(n-.45,0,1)*1.9+np.float32((230,80,50))*np.clip(.4-n,0,1)*1.5+np.float32((10,12,30)));f[...,:3]=np.clip(c*np.float32((.96,1,1.08)),0,255);return f
def battle(J,K,BS,FLY,S,DM,DEF,show):
    for t,bs in BS.items():
        cl=NS.cells(S+t+'.png',2,2);inf=[]
        if t=='n8nut':cl=[cool(c,m,.8) for c,m in cl]
        for c,m in cl:st,cen=NS.body(m);inf.append((cen[0],cen[1] if t in FLY else st[1]+st[3],st))
        b=[NS.box(m) for _,m in cl];k1=(bs-2)/inf[0][2][3];ax=[int(round(q[0])) for q in inf];ay=[int(round(q[1])) for q in inf]
        if t[:5] in('n8nut','n9kno'):ax=[(q[2][0]+q[2][2]//2) if f<3 else int(q[0]) for f,q in enumerate(inf)];ax=[int(np.median([x for x in np.where(cl[f][1][ay[f]-30:ay[f]-4].any(0))[0]])) for f in range(4)]   # the hem of the coat stays put
        if t in('n8spi','n9pst','n9cnt','n9mrk'):ay=[q[3] for q in b]
        hw=max(max(ax[f]-b[f][0],b[f][2]-ax[f]) for f in(0,1,2));U=max(ay[f]-b[f][1] for f in(0,1,2));D=max(b[f][3]-ay[f] for f in(0,1,2))
        fr=[NS.crop(*cl[f],ax[f]-hw,ay[f]-U,ax[f]+hw,ay[f]+D) for f in(0,1,2)];h4=max(ax[3]-b[3][0],b[3][2]-ax[3]);fr.append(NS.crop(*cl[3],ax[3]-h4,ay[3]-max(U,ay[3]-b[3][1]),ax[3]+h4,ay[3]+max(D,b[3][3]-ay[3])))
        o1=[NS.small(c,m,k1) for c,m in fr];o2=[NS.small(c,m,2*k1) for c,m in fr];J['en'][t]=uri(o1[0]);J['idl'][t]=[uri(x) for x in o1];K['en'][t]=uri(o2[0]);K['idl'][t]=[uri(x) for x in o2]
        c,m=NS.crop(*cl[0],*b[0]);J['mp'][t]=uri(NS.small(c,m,82/m.shape[0]));H,W=o1[0].shape[:2];J['sz'][t]={'cw':W+6,'ch':H+4,'bw':W,'bh':H};show.append(o2);print(t,W,H,o1[3].shape[1::-1])
        d=DM.get(t)
        if d:
            dl=NS.cells(S+d+'.png',2,2);db=[NS.box(m) for _,m in dl];s0,c0=NS.body(dl[0][1]);kd=(bs-2)/s0[3];cw=dl[0][1].shape[1]/2;ch=dl[0][1].shape[0]/2;out=[];CW=W+6;base=3+H
            for f in range(4):
                c,m=NS.crop(*dl[f],*db[f]);a1=NS.small(c,m,kd)[:,::-1];a2=NS.small(c,m,2*kd)[:,::-1];x=db[f][0]-(f%2)*cw;y=db[f][1]-(f//2)*ch;dx=CW/2+(x-c0[0])*kd;dy=base+(y-(s0[1]+s0[3]))*kd
                if f==3:dx=CW/2-a1.shape[1]/2;dy=base-a1.shape[0]
                out.append([uri(a1.copy()),round(CW-(dx+a1.shape[1])),round(dy),uri(a2.copy())])
            DEF[t]=out
            if t in('n8nut2','n9kno2'):DEF[t[:-1]]=out
            show.append([NS.small(*NS.crop(*dl[f],*db[f]),2*kd) for f in range(4)])
def main():
    p=R+'/src/namfoe.js';s=open(p,encoding='utf-8').read();i=s.index('NMFOE=')+6;dec=json.JSONDecoder();J,_=dec.raw_decode(s[i:]);j=s.index('NMFOE2=')+7;K,e2=dec.raw_decode(s[j:]);tail=s[j+e2:];DEF={};show=[]
    battle(J,K,BS,FLY,S,{'n8dgl':'def_n8dgl','n8all':'def_n8all','n8nut2':'def_n8nut'},DEF,show)
    open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+',NMFOE2='+json.dumps(K)+tail)
    q=R+'/src/namtemdata.js';s=open(q,encoding='utf-8').read();i=s.index('Q=')+2;Q,e=dec.raw_decode(s[i:])
    for g,f in((G1,'tm_things1'),(G2,'tm_things2')):
        cl=NS.cells(S+f+'.png',3,3)
        for n,(k,ht) in enumerate(g):
            z=cl[n]
            if k=='tm_wheat':y=NS.box(z[1]);z=gold(*z,y[1]+int((y[3]-y[1])*.66))
            if k=='tm_car':z=cool(*z)
            a=thing(z,ht);Q['o'][k]=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    cl=NS.cells(S+'tm_things3.png',3,2)
    for n,(k,ht) in enumerate([('cbl0',38),('cbl1',24),('cbl2',20)]):a=thing(cl[n],ht);Q['o'][k]=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    for n,cs in((3,'KEG'),(4,'L')):
        a=thing(cl[n],26);show.append([a])
        for c in cs:Q['d']['cbl_door'+c]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    a=thing(NS.cells(S+'tm_tower.png',1,1)[0],122);Q['o']['tm_tower']=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    for t,h in(('n8bub',64),('n8spi',58)):d,u,l=NP.cut(S+'walk_'+t+'.png',3,h);Q['w'][t]={'d':[uri(x) for x in d],'u':[uri(x) for x in u],'l':[uri(x) for x in l]};show.append(d+u[:1]+l)
    for k,(f,h,e_) in PE.items():
        d,u,l,em=NP.cut(S+f+'.png',4,h);row=[]
        for sfx,dev in((k,e_),(k+'0',None)):
            g=(lambda a,v:ear(a,v)) if dev else (lambda a,v:a);X={'down':[g(x,'d') for x in d],'up':[g(x,'u') for x in u],'left':[g(x,'l') for x in l],'em':[g(x,'d') for x in em]};Q['p'][sfx]={w:[uri(x) for x in v] for w,v in X.items()};row+=X['down'][:1]+X['up'][:1]+X['left'][:2]+X['em']
        show.append(row)
    a=cv2.imread(S+'tm_sup_pisos.png');b=cv2.imread(S+'tm_sup_pozo.png');T={'apt':[tex(a,2,2,382,382),tex(a,696,0,1341,756)],'cbl':[lights(tex(b,85,85,568,671)),tex(b,694,0,1344,756)]};sw=[]
    for k,(f,w) in T.items():Q['t'][k][0]=uri(f);Q['t'][k][1]=uri(w);sw+=[np.tile(f,(2,2,1)),np.tile(w,(1,2,1))]
    show.append(sw);Q['b']={'pozo':jpg(S+'tm_fondo_pozo.png',1280,720,86),'plaza':jpg(S+'tm_fondo_plaza.png',1280,720,86),'cena':jpg(S+'tm_cena.png',1344,756,88)};Q['x']=DEF
    js=s[:i]+json.dumps(Q)+''';Object.assign(NMDG.t,Q.t);Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMW3,Q.w);Object.assign(NMPEO,Q.p);
if(typeof DSEQ!=='undefined')for(const t in Q.x){DSEQ[t]=[];Q.x[t].forEach(([u,dx,dy,u2],k)=>{const im=new Image(),i2=new Image();i2.src=u2;im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;im.onload=()=>{DSEQ[t][k]={im,dx,dy}};im.src=u})}
window.NMTEMB={};for(const k in Q.b){const i=new Image();i.src=Q.b[k];NMTEMB[k]=i}})();
''';open(q,'w',encoding='utf-8').write(js);print('namtemdata',len(js)//1000,'KB',{k:len(v)//1000 for k,v in Q['b'].items()})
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

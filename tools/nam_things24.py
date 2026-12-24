"""Brandon's sheets of Dec 24, parts 10 to 13, 15, 17 and 18 -> src/namthingsdata.js (loaded after the drafts, which leave their files)
  art/nam/sheets/d24b/*.png     things on magenta, rings on green, people 4 x 4
Every thing keeps the size its draft had on the map.   python3 tools/nam_things24.py   (safe to run again: the sizes are kept in tools/nam_things24.json)"""
import sys,os,json,re,base64;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np,cv2
import nam_chase_sheets as C,nam_sheets as NS,nam_people as NP
R=NS.R;S=NS.S+'d24b/';uri=NS.uri
def key(p):
    a=cv2.imread(p);c=a[4:12,4:12].reshape(-1,3).mean(0)
    if c[1]>150 and c[0]<120:                               # green
        os.makedirs('/tmp/chase',exist_ok=True);cv2.imwrite('/tmp/chase/x.png',a);return C.key('/tmp/chase/x.png')
    a=a[...,::-1].astype(np.float32);d=np.abs(a-np.array([255,0,255],np.float32)).sum(-1);m=d>230      # only the background goes; the magenta is taken out of the edge alone
    r,g,b=a[...,0],a[...,1],a[...,2];ex=np.minimum(r,b)-g;near=cv2.dilate((~m).astype(np.uint8),np.ones((7,7),np.uint8))>0
    m&=~(near&(ex>105)&(np.abs(r-b)<70));near=cv2.dilate((~m).astype(np.uint8),np.ones((5,5),np.uint8))>0
    sp=np.maximum(ex,0);k=np.where(near&(sp>26),.95,0);a=a.copy();a[...,0]-=sp*k;a[...,2]-=sp*k;return np.clip(a,0,255),m
NS.key=key
SZ=R+'/tools/nam_things24.json'
def sizes():
    if os.path.exists(SZ):return json.load(open(SZ))
    o={}
    for f in('namdgart','namkimdata','namkadata','namtukdata','nampuedata','namfudata','namvidata','namcodata'):
        s=re.sub(r'data:[a-z/]+;base64,[A-Za-z0-9+/=]+','@',open(R+'/src/'+f+'.js').read())
        for a,b,c in re.findall(r'"(\w+)": \["@", ([\d.]+), ([\d.]+)\]',s):o[a]=[float(b),float(c)]
    json.dump(o,open(SZ,'w'));return o
Z=sizes()
T={ # sheet: cols, rows, keys in reading order ('' = empty). a+b: the same picture for both
 'ka_things_kaw':(2,2,'ka_dome ka_canoe ka_fish ka_m3'),'ka_things_yag':(2,2,'ka_cone ka_basket ka_wood ka_lobo'),'ka_things_sel':(2,2,'ka_wind ka_fire ka_star ka_guanaco'),
 'ka_things_teh':(2,2,'ka_toldo ka_water ka_snail ka_duck'),'ka_things_aym':(2,2,'ka_casa ka_llama ka_water2 ka_papas'),'ka_things_que':(2,2,'ka_casa2 ka_book ka_llama2 ka_water3'),'ka_things_rap':(2,2,'ka_hare ka_moai ka_food ka_waves'),
 'nc_things':(3,3,'term0 term1 term2 term3 stop nodoor oven chair shelf'),'sp_things':(3,3,'sp_sign sp_train sp_scull sp_stop sp_boat sp_block sp_heap sp_huerto sp_michay'),
 'ki_things':(3,3,'desk board tdesk coats stove bellpost chi0+chi2 chidoor '),'cl_things':(2,2,'cl_maki cl_star cl_pan cl_plata'),
 'tk_things':(3,3,'tk_radio tk_acor tk_botas tk_remo tk_azadon tk_mesa tk_silla tk_ropero tk_vent'),'tk_things2':(4,2,'tk_tela arm_doorL tk_marco0 tk_marco1 tk_foto arm2 tk_cartel '),
 'pu_things':(3,3,'pu_telar pu_waka pu_kachu pu_mata pu_hoyo pu_guit pu_mate pu_alma '),'pu_things2':(3,2,'pu_boca bar0 bar1 bar2 bar_doorK+bar_doorE+bar_doorG bar_doorL'),
 'fu_things1':(3,3,'fu_fern fu_post fu_kask fu_nest fu_ko fu_root fu_kas fu_mata fu_pag'),'fu_things2':(3,2,'fu_desk fu_board fu_vent fu_ponch fu_cuna fu_tab'),'fu_things3':(3,2,'arc0 arc1 arc2 arc_doorK+arc_doorE+arc_doorG arc_doorL '),
 'vi_cosas1':(3,3,'vi_farol vi_silla vi_cadena vi_red vi_bot vi_gav vi_plinto vi_bote vi_tapa'),'vi_cosas2':(3,2,'vi_reloj vi_horno vi_mesa vi_tranvia vi_ojo vi_caracol'),
 'vi_cosas3':(3,3,'mar0 mar1 vi_alga+mar2 mar3 mar4 vi_ancla mar_doorK+mar_doorE+mar_doorG mar_doorL '),'vi_canteros':(2,2,'vi_flor0 vi_flor1 vi_flor2 vi_flor3'),'vi_torres':(2,1,'vi_torre0 vi_torre1'),
 'co_cosas1':(3,3,'co_timon co_puerta co_canasto co_puesto co_lente co_letrero co_mapa co_maleta co_antena'),'co_cosas2':(2,2,'co_casa co_torre co_helice co_semilla'),
 'co_cosas3':(3,2,'maq0 maq1 maq2 maq4 maq_doorK+maq_doorL+maq_doorE+maq_doorG maq3'),'co_arbol':(1,1,'co_arbol')}
NEW={'ka_water2':'ka_water','ka_water3':'ka_water','ka_llama2':'ka_llama','ka_casa2':'ka_casa'}
PLUS={'cl_maki':(20,24),'cl_star':(18,18),'cl_pan':(20,18),'cl_plata':(18,28),'ka_canoe':(80,50),'co_torre':(56,113),'ka_waves':(44,24),'tk_cartel':(20,26),'ka_water3':(21,27)}
O={};D={};A={}
def main():
    for f,(c,r,ks) in T.items():
        cl=NS.cells(S+f+'.png',c,r)
        for i,k0 in enumerate(ks.split(' ')):
            for k in filter(None,k0.split('+')):
                cc,m=cl[i];b=NS.box(m);w,h=b[2]-b[0],b[3]-b[1];W,H=PLUS.get(k) or Z[NEW.get(k,k)];s=min(1.1*W/w,(1.25 if k=='ka_m3' else 1.1)*H/h,1.9*np.sqrt(W*H/(w*h)));a=C.sm(cl[i],b,2*s);A[k]=a
                (D if '_door' in k else O)[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    # one mussel and two: the painted stone with three, the others covered with its own stone
    a=cv2.imread(S+'ka_things_kaw.png');q=a[512:,512:].copy();hsv=cv2.cvtColor(q,cv2.COLOR_BGR2HSV);on=((q!=np.array([255,0,255])).any(2))
    for k,ps in(('ka_m1',[((104,186),(248,296)),((262,172),(410,280))]),('ka_m2',[((180,240),(330,350))])):
        mk=np.zeros(q.shape[:2],np.uint8);z=q.astype(int);bl=((z[...,0]>z[...,2]+7)|(z.max(2)<62)|(z.min(2)>178)).astype(np.uint8)
        for (x0,y0),(x1,y1) in ps:
            w=np.zeros_like(mk);w[y0:y1,x0:x1]=bl[y0:y1,x0:x1];n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(w,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)));mk|=(l==1+int(np.argmax(st[1:,4]))).astype(np.uint8)
        mk=cv2.dilate(mk,np.ones((13,13),np.uint8));o=cv2.inpaint(q,mk,7,cv2.INPAINT_TELEA);os.makedirs('/tmp/chase',exist_ok=True);cv2.imwrite('/tmp/chase/%s.png'%k,o);cl=NS.cells('/tmp/chase/%s.png'%k,1,1);b=NS.box(cl[0][1]);W,H=Z['ka_m3'];s=min(1.1*W/(b[2]-b[0]),1.25*H/(b[3]-b[1]));A[k]=C.sm(cl[0],b,2*s);O[k]=[uri(A[k]),A[k].shape[1]/2,A[k].shape[0]/2]
    L=sorted(A);x=y=6;mh=0;V=np.full((2400,1500,3),(112,100,92),np.uint8)
    for k in L:
        a=A[k];h,w=a.shape[:2]
        if x+max(w,56)>1490:x=6;y+=mh+18;mh=0
        m=a[...,3]>0;V[y:y+h,x:x+w][m]=a[m][:,:3][:,::-1];cv2.putText(V,k,(x,y+h+11),0,.33,(255,255,255),1);x+=max(w,56)+8;mh=max(mh,h)
    cv2.imwrite('/tmp/th.png',V[:y+mh+20])

def lossy(a,q):ok,b=cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q]);return 'data:image/webp;base64,'+base64.b64encode(b).decode()
P={};PH=dict(ka_kaw_m=62,ka_kaw_f=59,ka_yag_kuku=58,ka_yag_c=48,ka_sel_f=62,ka_sel_m=70,ka_teh_f=62,ka_teh_m=68,ka_aym_f=62,ka_aym_m=65,ka_que_f=62,ka_que_m=64,ka_rap_nua=61,ka_rap_m=65,lofabu=62,lofmal=54)
def people():
    B=[]
    for k,h in PH.items():
        d,u,l,e=NP.cut(S+{'lofabu':'lof_abuelo','lofmal':'lof_nina'}.get(k,k)+'.png',4,h);P[k]={'down':[uri(x) for x in d],'up':[uri(x) for x in u],'left':[uri(x) for x in l],'em':[uri(x) for x in e]};B.append(d+u+l+e)
    d,u,l=NP.cut(S+'pu_waka_walk.png',3,66);P['__cow']=[[uri(x) for x in q] for q in(d,u,l)];B.append(d+u+l)
    V=np.full((len(B)*80,1100,3),(112,100,92),np.uint8)
    for j,r in enumerate(B):
        x=4
        for a in r:
            h,w=a.shape[:2];m=a[...,3]>0
            if x+w<1100:V[j*80+76-h:j*80+76,x:x+w][m]=a[m][:,:3][:,::-1]
            x+=w+6
    cv2.imwrite('/tmp/th_p.png',V)
def grounds():
    o={};V=[]
    for f,k in(('tk_sup_casa','cas'),('tk_sup_ropero','arm'),('pu_sup_cueva','bar'),('vi_sup_muelle','mue'),('vi_sup_calles','mar'),('vi_sup_cadenas','anc'),('co_sup_ciudad','cub'),('co_sup_motor','maq'),('co_sup_rueda','tim')):
        a=cv2.imread(S+f+'.png');b,g,r=[a[...,i].astype(int) for i in range(3)];mg=((r>190)&(b>190)&(g<90)).mean(0)>.7;xs=np.where(mg)[0];xs=xs[(xs>500)&(xs<850)];x0,x1=xs.min()-3,xs.max()+4;L=a[2:-2,2:x0];Rr=a[2:-2,x1:-2];q=[]
        for z in(L,Rr):
            y=cv2.resize(z,(96,96),interpolation=cv2.INTER_AREA).astype(np.float32);bl=cv2.GaussianBlur(y,(0,0),1.1);y=np.clip(y+(y-bl)*.45,0,255).astype(np.uint8);q.append(y)
        o[k]=[uri(np.dstack([y[...,::-1],np.full((96,96),255,np.uint8)])) for y in q];V.append(np.hstack([np.tile(y,(2,2,1)) for y in q]));print(f,L.shape,Rr.shape)
    cv2.imwrite('/tmp/th_g.png',np.vstack([np.hstack(V[i:i+3]) for i in range(0,9,3)]));return o
BG=dict(hielo='n1_fondo_hielo',terminal='nc_fondo_terminal',ciudad='sp_fondo_ciudad',escuela='ki_fondo_escuela',ropero='tk_fondo_ropero',cueva='pu_fondo_cueva',calles='vi_fondo_calles',cadenas='vi_fondo_cadenas',motor='co_fondo_motor',rueda='co_fondo_rueda',
 mesa='tk_mesa_de_seis',cocina='pu_cocina_canta',fiesta='vi_fiesta',llegada='co_llegada',noche='carmen_house_noche')
def ringset(f,c,r,ht,ref):   # every cell cut with the same window round the middle of its ring
    cl=NS.cells(S+f+'.png',c,r);H,W=cl[0][1].shape;cw,ch=W/c,H/r;b=[NS.box(m) for _,m in cl];mid=[]
    for i,q in enumerate(b):
        m=cl[i][1]
        if i in ref:  # the band itself, not the sparks: the largest piece
            st,_=NS.body(m);mid.append((st[0]+st[2]/2-(i%c)*cw,st[1]+st[3]/2-(i//c)*ch,st[2],st[3]))
        else:mid.append(None)
    rf=[q for q in mid if q];mx=float(np.median([q[0] for q in rf]));my=float(np.median([q[1] for q in rf]));hh=float(np.median([q[3] for q in rf]));ww=float(np.median([q[2] for q in rf]));mid=[q or (mx,my,0,0) for q in mid];k=ht/hh
    hw=max(max((i%c)*cw+mid[i][0]-b[i][0],b[i][2]-(i%c)*cw-mid[i][0]) for i in range(len(b)))+2;hv=max(max((i//r*0+(i//c))*ch+mid[i][1]-b[i][1],b[i][3]-(i//c)*ch-mid[i][1]) for i in range(len(b)))+2
    out=[C.sm(cl[i],((i%c)*cw+mid[i][0]-hw,(i//c)*ch+mid[i][1]-hv,(i%c)*cw+mid[i][0]+hw,(i//c)*ch+mid[i][1]+hv),k) for i in range(len(b))];print(f,'ring',round(ww*k),round(hh*k),'pic',out[0].shape);return out,[round(ww*k),round(hh*k)]
def oval(f,c,r,w,h):
    cl=NS.cells(S+f+'.png',c,r);o=[]
    for cc,m in cl:
        st,_=NS.body(m);x0,y0,x1,y1=st[0],st[1],st[0]+st[2],st[1]+st[3];a=C.sm((cc,m),(x0,y0,x1,y1),h/(y1-y0));a=cv2.resize(a,(w,h),interpolation=cv2.INTER_NEAREST);o.append(a)
    return o
def rings():
    o={};V=[]
    for n,(f,c,r,ht,ref) in dict(cam=('ring_camino',4,2,88,range(8)),seis=('ring_seis',3,2,176,range(5)),abre=('ring_abre',4,2,220,(3,4,5,6)),ult=('ring_ultimo',4,1,96,range(4))).items():
        q,z=ringset(f,c,r,ht,ref);o[n]=[[uri(a) for a in q],z];V.append(q)
    for n,f,c,r in(('vis','ring_vistas',3,2),('paso','ring_paso',4,1)):q=oval(f,c,r,*( (112,168) if n=='vis' else (56,84)));o[n]=[[uri(a) for a in q],[q[0].shape[1],q[0].shape[0]]];V.append(q)
    W=np.full((sum(max(a.shape[0] for a in q)+8 for q in V),1700,3),(70,56,48),np.uint8);y=4
    for q in V:
        x=4
        for a in q:
            h,w=a.shape[:2];m=a[...,3]>0
            if x+w<1700:W[y:y+h,x:x+w][m]=a[m][:,:3][:,::-1]
            x+=w+6
        y+=max(a.shape[0] for a in q)+8
    cv2.imwrite('/tmp/th_r.png',W);return o
def lof():
    cl=NS.cells(S+'lof_cinco.png',5,2);b=[NS.box(m) for _,m in cl];k=164/max(q[3]-q[1] for q in b[:5]);a=[C.sm(cl[i],b[i],k) for i in range(10)];V=np.full((400,1500,3),(112,100,92),np.uint8)
    for i,z in enumerate(a):h,w=z.shape[:2];m=z[...,3]>0;x=10+(i%5)*280;y=195*(i//5)+190-h;V[max(0,y):y+h,x:x+w][m[max(0,-y):]]=z[max(0,-y):][m[max(0,-y):]][:,:3][:,::-1]
    cv2.imwrite('/tmp/th_l.png',V);return [[uri(z),round(82*z.shape[0]/164,1)] for z in a]
def drop():   # the drafts leave their files
    dec=json.JSONDecoder()
    for f,mark in(('namdgart','const NMDG='),('namkimdata','const Q='),('namtukdata','const Q='),('nampuedata','const Q='),('namfudata','const Q='),('namvidata','const Q='),('namcodata','const Q='),('namkadata','const KADATA=')):
        p=R+'/src/'+f+'.js';s=open(p).read();i=s.index(mark)+len(mark);Q,n=dec.raw_decode(s[i:])
        if f=='namkadata':Q={k:v for k,v in Q.items() if k not in O and k not in PH and k!='ka_m4'}
        else:
            Q['o']={k:v for k,v in Q.get('o',{}).items() if k not in O};Q['d']={k:v for k,v in Q.get('d',{}).items() if k not in D}
            for k in GT:
                if k in Q.get('t',{}):Q['t'][k][0]=Q['t'][k][1]=''
        open(p,'w').write(s[:i]+json.dumps(Q)+s[i+n:]);print(f,len(s)//1000,'->',os.path.getsize(p)//1000,'KB')
if __name__=='__main__':
    main();people();GT=grounds();RG=rings();LF=lof();cow=P.pop('__cow')
    B={k:lossy(cv2.imread(S+f+'.png'),82) for k,f in BG.items()}
    js='/* made by tools/nam_things24.py from Brandon\'s painted sheets of Dec 24 (parts 10 to 15, 17 and 18) */\n(function(){const Q='+json.dumps(dict(t=GT,o=O,d=D,p=P,b=B,r=RG,c=cow))+';Object.assign(NMDG.o,Q.o);Object.assign(NMDG.d,Q.d);Object.assign(NMPEO,Q.p);for(const k in Q.t){NMDG.t[k][0]=Q.t[k][0];NMDG.t[k][1]=Q.t[k][1]}const I=u=>{const i=new Image();i.src=u;return i};window.NM24B={};for(const k in Q.b)NM24B[k]=I(Q.b[k]);window.NMRG={};for(const k in Q.r)NMRG[k]={im:Q.r[k][0].map(I),z:Q.r[k][1]};window.NMCOW=Q.c.map(r=>r.map(I))})();\n'
    open(R+'/src/namthingsdata.js','w').write(js);open(R+'/src/namlofdata.js','w').write('/* made by tools/nam_things24.py: the five of your lof, standing and at work */\nconst NMLOF='+json.dumps(LF)+'.map(([u,h])=>{const i=new Image();i.src=u;i.nmh=h;return i});\n');drop();print(len(js)//1000,'KB',{k:len(v)//1000 for k,v in B.items()})

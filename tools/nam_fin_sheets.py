"""Brandon's 18 painted pictures for the finale (Gemini, Dec 23) -> src/namfoe.js (nz0 to nz4), src/namfindata.js (people, things, pewen, pictures)
  art/nam/sheets/fin/*.png   his sheets of Fütra Ngoymalchefe are on GREEN (he is violet), the rest on magenta
It replaces tools/nam_fin.py. Usage: python3 tools/nam_ngoy.py && python3 tools/nam_fin_sheets.py"""
import re,json,numpy as np,cv2
import nam_sheets as NS
import nam_people as NP
import nam_tem_sheets as TS
R=NS.R;S=NS.S+'fin/';uri=NS.uri;old=NS.key
def key(p):
    if '/fin/' not in p or not re.search(r'/(def_)?nz',p):return old(p)
    a=cv2.imread(p)[...,::-1].astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2];mx=np.maximum(r,b);d=g-mx
    bg=(d>70)&(g>120);bg=cv2.morphologyEx(bg.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2)))>0
    if 'def_nz' in p:   # the mist is half transparent over the green: keep it, take the green out
        mist=(g>120)&(mx>95);bg&=~mist
    e=(cv2.dilate(bg.astype(np.uint8),np.ones((5,5)))>0)&~bg;o=a.copy();sea=(b>r+18)&(g<175)
    o[...,1]=np.where(e|(d>40),np.where(sea&(d<60),g,np.minimum(g,mx*1.02)),g)
    if 'def_nz' in p:
        H,W=g.shape;yy,xx=np.mgrid[0:H,0:W];low=(yy>H*.5);grass=(yy>H*.86)&(xx>W*.5)&(d>0)&~bg;o[...,1]=np.where(grass,g*.8,o[...,1])
    return np.clip(o,0,255),~bg
NS.key=key
def jpg(p,w,h,q):
    a=cv2.resize(cv2.imread(S+p+'.png'),(w,h),interpolation=cv2.INTER_AREA);ok,b=cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q]);import base64;return 'data:image/webp;base64,'+base64.b64encode(b).decode()
def main():
    p=R+'/src/namfoe.js';s=open(p,encoding='utf-8').read();i=s.index('NMFOE=')+6;dec=json.JSONDecoder();J,_=dec.raw_decode(s[i:]);j=s.index('NMFOE2=')+7;K,e2=dec.raw_decode(s[j:]);tail=s[j+e2:];DEF={};show=[]
    import copy   # Dec 23, later: the first five sheets carried a guitar, screens, a wheel... he is redrawn without them (tools/nam_ngoy.py). His defeat stays
    J2,K2=copy.deepcopy(J),copy.deepcopy(K);B={'nz4':150};TS.battle(J2,K2,B,set(B),S,{'nz4':'def_nz4'},DEF,show);DEF={'nz5':DEF['nz4']}
    # the defeat is played in the place of the last form, which is wider: moved to its middle and floor
    a,b=J2['sz']['nz4'],J['sz']['nz5'];DEF={'nz5':[[u,dx+round((b['cw']-a['cw'])/2),dy+b['ch']-a['ch'],u2] for u,dx,dy,u2 in DEF['nz5']]};DEF={}   # all six defeats are in src/namchdata.js now (tools/nam_chase_sheets.py)
    open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+',NMFOE2='+json.dumps(K)+tail)
    Q={'o':{},'p':{},'b':{},'x':DEF}
    for k,f,h in(('fn_ayu','fn_ayu',64),('fn_kuku','fn_kuku',62)):
        d,u,l,em=NP.cut(S+f+'.png',4,h);Q['p'][k]={'down':[uri(x) for x in d],'up':[uri(x) for x in u],'left':[uri(x) for x in l],'em':[uri(x) for x in em]};show.append(d+u[:1]+l+em)
    cl=NS.cells(S+'fn_cosas.png',2,2)
    for n,(k,h) in enumerate((('fn_libro',17),('fn_abierto',20),('fn_niebla',24),('fn_niebla2',22))):a=TS.thing(cl[n],h);Q['o'][k]=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    c,m=NS.key(S+'fn_pewen.png');W=m.shape[1];n,lab,st,ce=cv2.connectedComponentsWithStats(m.astype(np.uint8))
    for q,(k,h) in enumerate((('k',58),('f',88),('z',122))):
        own=[t for t in range(1,n) if st[t,4]>40 and W*(0,.36,.61,1)[q]<=ce[t][0]<W*(0,.36,.61,1)[q+1]];a=TS.thing((c,np.isin(lab,own)),h);Q['o']['fn_pew_'+k]=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    a=cv2.imread(NS.S+'ngoy/base.png')[...,::-1].astype(np.float32);g=a[...,1]-np.maximum(a[...,0],a[...,2]);mm=g<50;a[...,1]=np.minimum(a[...,1],np.maximum(a[...,0],a[...,2])*.9);a=TS.thing((a,mm),78);Q['o']['fn_ngo']=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append([a])
    for k in('ulk','nut','kim','win','tuk'):Q['b'][k]=jpg('fn_fondo_'+k,1280,720,84)
    for k in('reunion','lluvia','casa'):Q['b'][k]=jpg('fn_'+k,1344,756,86)
    js='/* made by tools/nam_fin_sheets.py from Brandon\'s painted sheets: Ayün, the kuku, the book, the fog, the pewen, the places and pictures of the end */\n(function(){const Q='+json.dumps(Q)+''';Object.assign(NMDG.o,Q.o);Object.assign(NMPEO,Q.p);
if(typeof DSEQ!=='undefined')for(const t in Q.x){DSEQ[t]=[];Q.x[t].forEach(([u,dx,dy,u2],k)=>{const im=new Image(),i2=new Image();i2.src=u2;im._hd2=()=>i2.complete&&i2.naturalWidth?i2:null;im.onload=()=>{DSEQ[t][k]={im,dx,dy}};im.src=u})}
window.NMFINB={};for(const k in Q.b){const i=new Image();i.src=Q.b[k];NMFINB[k]=i}})();
''';open(R+'/src/namfindata.js','w',encoding='utf-8').write(js);print(len(js)//1000,'KB',{k:len(v)//1000 for k,v in Q['b'].items()})
    BB=np.full((2200,2400,3),(84,96,84),np.uint8);x=y=mh=0
    for r in show:
        for a in r:
            if x+a.shape[1]>2400:x=0;y+=mh+6;mh=0
            if y+a.shape[0]>2200:break
            k=a[...,3]>0;z=BB[y:y+a.shape[0],x:x+a.shape[1]];z[k]=a[k][:,:3];x+=a.shape[1]+6;mh=max(mh,a.shape[0])
    cv2.imwrite('/home/claude/work/fin3/show.png',BB[:y+mh+4,:,::-1])
if __name__=='__main__':main()

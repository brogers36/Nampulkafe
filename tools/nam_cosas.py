"""Brandon's two sheets of things (Gemini, Dec 23, second batch): the old classroom and the country. 5 rows of 6 each.
  art/nam/sheets/cosas/escuela.png, campo.png -> src/namcosasdata.js   (placed by src/namcosas.js)
Usage: python3 tools/nam_cosas.py"""
import json,numpy as np,cv2
import nam_tem_sheets as T
import nam_sheets as NS
S=NS.S+'cosas/';uri=NS.uri
# name: height on the map, in map pixels
A=[('escritorio',26),('banco1',24),('banca',24),('piso',15),('banqueta',17),('atril',24),
 ('caballete',28),('pizarra',30),('abaco',21),('abaco2',17),('puntero',22),('tintero',17),
 ('libros',24),('libros2',17),('libro',13),('rollo',14),('papeles',14),('caja',23),
 ('reloj',13),('campanas',17),('esfera',25),('estante',40),('farol',21),('herram',22),
 ('bolso',19),('paquete',13),('botella',15),('perchero',34),('llave',18),('papelero',15)]
B=[('pina',14),('pinas',16),('nguilliw',10),('c_nguilliw',19),('c_ngefun',19),('canasto',17),
 ('metawe',19),('ollita',16),('challa',18),('mortero',17),('azadon',23),('saco',20),
 ('fuego',25),('olla_fuego',32),('lena',18),('ramas',15),('balde',20),('pontro',17),
 ('letrero',25),('letrero2',22),('tocon',22),('roca',20),('tronco',22),('campanas2',28),
 ('c_maki',21),('lawen',20),('helecho',19),('hongos',17),('ponu',15),('baston',22)]
def parts(p):
    c,k=T.key(p);k8=k.astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(k8,np.ones((9,9))));out={}
    for i in range(1,n):
        m=(l==i)&k
        if m.sum()<150:continue
        x,y,w,h=st[i][:4];out[(int((y+h/2)/204.8),int((x+w/2)/170.7))]=(c,m)
    assert len(out)==30,len(out);return [out[r,q] for r in range(5) for q in range(6)]
def clean(c,m,green):       # what is left of the magenta: grass where there is grass, wood everywhere else
    c=c.astype(np.float32).copy();r,g,b=c[...,0],c[...,1],c[...,2];q=m&(np.minimum(r,b)-g>10);v=(r+g+b)/3
    c[q]=(np.stack([v*.62,v*1.05,v*.42],-1) if green else np.stack([v*.95,v*.66,v*.5],-1))[q];return c,m
def main():
    Q={};show=[]
    for f,L in(('escuela',A),('campo',B)):
        for (n,h),(c,m) in zip(L,parts(S+f+'.png')):
            if n!='c_maki':c,m=clean(c,m,n in('letrero','letrero2','tocon','roca','tronco','campanas2','lawen','helecho','hongos','ponu'))
            a=T.thing((c,m),h);Q[n]=[uri(a),a.shape[1]/2,a.shape[0]/2];show.append(a)
    js='/* made by tools/nam_cosas.py from Brandon\'s two sheets of things (Dec 23) */\nconst NMCOSAS='+json.dumps(Q)+';\n';open(NS.R+'/src/namcosasdata.js','w',encoding='utf-8').write(js);print(len(js)//1000,'KB')
    W=10;I=np.full((6*90,W*96,3),(84,110,84),np.uint8)
    for i,a in enumerate(show):
        y=(i//W)*90+88-a.shape[0];x=(i%W)*96+48-a.shape[1]//2;z=I[y:y+a.shape[0],x:x+a.shape[1]];k=a[...,3]>0;z[k]=a[k][:,:3]
    cv2.imwrite('/home/claude/work/cosas.png',cv2.resize(I,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST)[...,::-1])
if __name__=='__main__':main()

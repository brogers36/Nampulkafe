"""Brandon's 25 keepsakes (Gemini, Dec 23): art/nam/sheets/cosas/kutama.png -> src/namkutdata.js  (used by src/namkutama.js)
Usage: python3 tools/nam_kutama.py"""
import json,numpy as np,cv2
import nam_tem_sheets as T
import nam_sheets as NS
K='llave campana abaco rueda compas nguilliw ngefun saco metawe maki rollo cuaderno pizarrita tintero puntero cristal carrete cilindro lupa placa bolsa tabla mate llama brote'.split()
def main():
    p=NS.S+'cosas/kutama.png';a=cv2.imread(p)[...,::-1].astype(np.float32);Q={};show=[];s=1024/5
    for i,n in enumerate(K):
        y,x=int((i//5)*171.5+74),int((i%5)*175.5+74);c=a[y:y+176,x:x+176].copy();r,g,b=c[...,0],c[...,1],c[...,2];m=np.minimum(r,b)-g;al=np.ones(m.shape,np.float32)
        if n in('cristal','llama'):      # blue light over magenta: take the magenta out and keep the light
            # the background is (255,0,255): how much of it is left shows in the red that blue light never has
            f=np.clip((r-g)/255.,0,1);al=1-f;al[al<.10]=0;o=c-f[...,None]*np.float32((255,0,255));o=o/np.maximum(al,.05)[...,None];c=np.clip(o,0,255)
            if n=='cristal':
                hs=((c[...,0]>c[...,2])&(al>.3));al=np.where(hs,1,al)
        else:
            bg=((m/np.maximum(np.maximum(r,b),1)>.6)&(np.maximum(r,b)>84))|(m>140);
            if n=='lupa':                # the glass is violet: only what touches the edge is background
                q,l=cv2.connectedComponents(bg.astype(np.uint8));bg=l==l[2,2]
            e=cv2.dilate(bg.astype(np.uint8),np.ones((5,5)))>0;sp=np.where(e,np.maximum(m,0),np.maximum(m-70,0))
            if n=='lupa':sp=np.where(e,sp,0);gl=(m>40)&~bg&~e;c[gl]=np.stack([g*.72+60,g*.6+118,g*.35+160],-1)[gl]
            c[...,0]-=sp*.95;c[...,2]-=sp*.95;al=1-bg.astype(np.float32)
        ys,xs=np.where(al>.12);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;c=np.clip(c[y0:y1,x0:x1],0,255);al=al[y0:y1,x0:x1];k=88/max(c.shape[:2]);wh=(round(c.shape[1]*k),round(c.shape[0]*k))
        P=cv2.resize(c*al[...,None],wh,interpolation=cv2.INTER_AREA);A=cv2.resize(al,wh,interpolation=cv2.INTER_AREA);A=A if n in('cristal','llama') else (A>.45).astype(np.float32)*np.maximum(A,.999)
        A0=cv2.resize(al,wh,interpolation=cv2.INTER_AREA);o=np.dstack([np.clip(P/np.maximum(A0,.02)[...,None],0,255),A*255]).astype(np.uint8);Q[n]=NS.uri(o);show.append(o)
    js='/* made by tools/nam_kutama.py from Brandon\'s sheet of 25 keepsakes (Dec 23) */\nconst NMKUT='+json.dumps(Q)+';\n';open(NS.R+'/src/namkutdata.js','w').write(js);print(len(js)//1000,'KB')
    I=np.full((500,500,3),(38,34,58),np.float32)
    for i,o in enumerate(show):
        h,w=o.shape[:2];y=(i//5)*100+50-h//2;x=(i%5)*100+50-w//2;f=o[...,3:]/255.;I[y:y+h,x:x+w]=I[y:y+h,x:x+w]*(1-f)+o[...,:3]*f
    cv2.imwrite('/home/claude/work/kut.png',cv2.resize(I.astype(np.uint8),None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST)[...,::-1])
if __name__=='__main__':main()

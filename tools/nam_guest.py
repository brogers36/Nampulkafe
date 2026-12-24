"""The companions of the road, in battle: four side frames of a painted sheet, cut at twice the size they are drawn. -> src/namguestdata.js
   python3 tools/nam_guest.py        (Aukan: art/nam/sheets/p_h_auk.png, third row, facing left)"""
import cv2,numpy as np,base64,json
H=112
def cut(f,row=2,rows=3):
    a=cv2.imread(f)[...,:3].astype(int);h,w=a.shape[0]//rows,a.shape[1]//4;m=~((a[...,2]>150)&(a[...,0]>150)&(a[...,1]<110)&(abs(a[...,2]-a[...,0])<90));R=[]
    m[:]=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
    box=[]
    for i in range(4):
        c=m[row*h:(row+1)*h,i*w:(i+1)*w];y,x=np.where(c);box.append((y.min(),y.max()+1,x.min(),x.max()+1))
    k=H/max(b[1]-b[0] for b in box)
    for i,(y0,y1,x0,x1) in enumerate(box):
        c=a[row*h+y0:row*h+y1,i*w+x0:i*w+x1].astype(np.uint8);q=(m[row*h+y0:row*h+y1,i*w+x0:i*w+x1]*255).astype(np.uint8);c=c.copy();c[q==0]=0
        s=(round((x1-x0)*k),round((y1-y0)*k));al=cv2.resize(q,s,interpolation=cv2.INTER_AREA);pm=cv2.resize(c.astype(np.float32)*(q[...,None]/255.),s,interpolation=cv2.INTER_AREA);rgb=pm/np.maximum(al[...,None]/255.,.01)
        o=np.dstack([np.clip(rgb,0,255),np.where(al>120,255,0)]).astype(np.uint8);o[o[...,3]==0]=0;R.append('data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',o,[cv2.IMWRITE_WEBP_QUALITY,101])[1]).decode())
    return R
D={'aukan':cut('art/nam/sheets/p_h_auk.png')};open('src/namguestdata.js','w').write('/* made by tools/nam_guest.py */\nconst NMGUI='+json.dumps(D)+';\n');print({k:[len(x)//1024 for x in v] for k,v in D.items()})

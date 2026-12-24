"""Brandon's painted people of Dec 24 (parts 06 and 07) -> NMPEO in src/nampeople.js. Four rows: toward us, away, left, faces (speaking, sad, startled, glad).   python3 tools/nam_people3.py"""
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nam_people as NP,numpy as np,cv2
from nam_sheets import R,S,uri
import nam_sheets as NS
_key=NS.key
def key(p):   # their clothes are plum: only the background goes, and the magenta is taken out of the edge alone
    if not any(k in p for k in('kuyenray','co_kol','co_vec2')):return _key(p)
    a=cv2.imread(p)[...,::-1].astype(np.float32);d=np.abs(a-np.array([255,0,255],np.float32)).sum(-1);m=d>210;ed=m&(cv2.erode(m.astype(np.uint8),np.ones((5,5),np.uint8))==0);sp=np.maximum(np.minimum(a[...,0],a[...,2])-a[...,1],0);k=np.where(ed&(sp>70),.85,0);a[...,0]-=sp*k;a[...,2]-=sp*k;return a,m
NS.key=key
L=dict(kimadre=('ki_llankiray',62),kilikan=('ki_likan',52),kilemu=('ki_lemu',50),kinino=('ki_antu',50),kinina=('ki_plantas',50),kiprofe=('ki_profesor',65),kichaw=('ki_chaw',63),
 tkkuy=('tk_kuyenray',60),tkman=('tk_manke',64),tksuy=('tk_suyai',50),tknek=('tk_nekul',62),tkbuy=('tk_comprador',64),tkchu=('tk_chuchu',58),tkkol=('tk_kolunir',65),tkseg=('tk_segundo15',58),tksegh=('tk_segundo',63),tkeli=('tk_elisa17',61),tkelih=('tk_elisa',60),tkmch=('tk_manke5',44),
 puail=('pu_ailen',62),punah=('pu_nahuel',50),putit=('pu_tito',62),rayenp=('rayen_pire',50))
def main():
    p=R+'/src/nampeople.js';s=open(p,encoding='utf-8').read();i=s.index('NMPEO=')+6;J,n=json.JSONDecoder().raw_decode(s[i:]);B=[]
    for k,(f,h) in L.items():
        d,u,l,e=NP.cut(S+'p_'+f+'.png',4,h);J[k]={'down':[uri(x) for x in d],'up':[uri(x) for x in u],'left':[uri(x) for x in l],'em':[uri(x) for x in e]};B.append(d+u+l+e)
    open(p,'w',encoding='utf-8').write(s[:i]+json.dumps(J)+s[i+n:])
    W=np.full((len(B)*36,1240,3),(110,96,84),np.uint8)
    W=np.full((12*76,2400,3),(110,96,84),np.uint8)
    for j,r in enumerate(B):
        x=4+(j//12)*1200;y=(j%12)*76+4
        for a in r:h,w=a.shape[:2];m=a[...,3]>0;W[y+70-h:y+70,x:x+w][m]=a[m][:,:3][:,::-1];x+=w+8
    cv2.imwrite('/tmp/pp3.png',W)
if __name__=='__main__':main()

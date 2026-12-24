"""The finale (Dec 23): the book, the last fog, the villain on the map, and Ayün -> src/namfindata.js
Battle art: python3 tools/nam_foes.py nz (then nam_tem_sheets.py and nam_fu_sheets.py again), then python3 tools/nam_fin.py"""
import os,json,subprocess,tempfile
import nam_dgart as D
import nam_tem as NT
R=D.R;uri=D.uri
def main():
    D.T=tempfile.mkdtemp();X=os.path.join(D.T,'foes');subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',X,'-lm']);o={};P={}
    for k,m,h,ht,cy in(('fn_libro',269,2.4,17,0),('fn_abierto',270,2.8,20,0),('fn_niebla',268,2.4,22,0),('fn_ngo',263,5.4,64,.15),('fn_ngo4',267,5.4,64,.15)):
        a=D.rend(m,0,cy,h,ht);o[k]=[uri(a),a.shape[1]/2,a.shape[0]/2]
    S=open(R+'/src/nampeople.js',encoding='utf-8').read();PE=json.JSONDecoder().raw_decode(S[S.index('NMPEO=')+6:])[0]
    P['fn_ayu']={dr:[uri(NT.neon(D.dec(u),(120,34,40),None,(230,214,180))) for u in v] for dr,v in PE['pewenray'].items()}
    js='/* made by tools/nam_fin.py: the kimün chillka, the last fog, and Ayün */\n(function(){const Q='+json.dumps({'o':o,'p':P})+';Object.assign(NMDG.o,Q.o);Object.assign(NMPEO,Q.p)})();\n'
    open(R+'/src/namfindata.js','w').write(js);print(len(js)//1000,'KB')
if __name__=='__main__':main()

"""The peoples of the voyages (Ka ke kewün): their houses, canoes, animals and things, and the people themselves -> src/namkadata.js
Models 50 to 91 of tools/namfoes/foes.c, rendered at twice the map size. Usage: python3 tools/nam_ka.py"""
import os,json,subprocess,tempfile
import nam_dgart as D
R=D.R
P=['kaw_m','kaw_f','yag_kuku','yag_c','sel_m','sel_f','teh_m','teh_f','aym_f','aym_m','que_f','que_m','rap_nua','rap_m']
H=dict(zip(P,[31,29,27,23,36,31,34,31,32,33,33,31,30,31]))
O={'dome':(64,54),'cone':(65,64),'wind':(66,46),'toldo':(67,56),'casa':(68,56),'hare':(69,58),'canoe':(70,26),'lobo':(71,30),'wood':(72,22),'basket':(73,24),'fish':(74,32),
 'm1':(75,14),'m2':(76,14),'m3':(77,15),'m4':(78,15),'fire':(79,26),'guanaco':(80,36),'llama':(81,36),'duck':(82,17),'snail':(83,14),'water':(84,20),'papas':(85,22),'book':(86,13),'star':(87,20),'waves':(88,18),'moai':(89,66),'food':(90,16),'dolphin':(91,16)}
SP={'sign':(92,40),'train':(93,34),'scull':(94,24),'stop':(95,40),'boat':(96,38),'block':(97,84),'heap':(98,30),'huerto':(99,26),'michay':(100,24)}   # San Pedro de la Paz
def main():
    D.T=tempfile.mkdtemp();subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',R+'/tools/namfoes/foes.c','-o',os.path.join(D.T,'foes'),'-lm']);o={}
    def put(k,m,ht,h):a=D.rend(m,0,0,h,ht);o['ka_'+k]=[D.uri(a),a.shape[1]/2,a.shape[0]/2]
    for i,k in enumerate(P):put(k,50+i,H[k],2.5)
    for k,(m,ht) in O.items():put(k,m,ht,3.2)
    for k,(m,ht) in SP.items():a=D.rend(m,0,0,3.5,ht);o['sp_'+k]=[D.uri(a),a.shape[1]/2,a.shape[0]/2]
    js='/* made by tools/nam_ka.py */\nconst KADATA='+json.dumps(o)+';\n';open(R+'/src/namkadata.js','w').write(js);print(len(o),'things',len(js)//1000,'KB')
main()

import json,glob,os,re
from PIL import Image
R='/home/claude/Kuyfi-Mapu';O='site/i';items=[]
meta=json.load(open('meta.json'))
BOSS={'ifunche','ftrangli','trufken','ftromu','mangin','fkuchifilu','ftrewa'}
CAT={'en':'battle','idl':'idle frame','mp':'map','mm':'map small'}
def grp_for(x):
    f,p=x['file'],x['path']
    if f=='kuyttl.js':return 'Title picture','KYTTL',None
    if f=='kuydefseq.js':return 'Defeat sequences',p[1]+' · '+p[2],p[1]
    if f=='kuylangum.js':return 'Kallfüray / Langümkewünfe',' · '.join(p[1:]),'langum_'+p[1]
    if f=='kuypanels.js':return 'Boss ending panels',p[1],None
    if f=='paintbg.js':return 'Battle backdrops',p[1],None
    if f=='gemini.js':return 'Hero map frames',' · '.join(p[2:]),None
    cat,key=p[1],p[2];fr=p[3] if len(p)>3 else '0'
    nm=key+('' if cat=='en' else ' · '+(fr if cat=='idl' else CAT[cat]))
    if key.startswith('fall_'):g='Falls into the past'
    elif key.startswith('tt_'):g='Time travel'
    elif key.startswith('wall_'):g='The old wall'
    elif key.startswith(('pullu_','rel_')):g='Sound spirits'
    elif key.startswith('inst_'):g='Instruments'
    elif key in BOSS:g='Bosses'
    else:g='Wekufü'
    anim=key if cat in('en','idl') else None
    return g,nm,anim
SRCF={'kuyttl.js':'src/kuyttl.js','kuydefseq.js':'src/kuydefseq.js','kuylangum.js':'src/kuylangum.js','kuypanels.js':'src/kuypanels.js','paintbg.js':'src/paintbg.js','gemini.js':'src/gemini.js','kuyart.js':'src/kuyart.js'}
n=0
def save(im,stem,pixel,maxside=None):
    global n;n+=1
    if maxside and max(im.size)>maxside:
        s=maxside/max(im.size);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    if pixel:fn=f'{n:03d}.png';im.save(f'{O}/{fn}',optimize=False)
    else:fn=f'{n:03d}.webp';im.save(f'{O}/{fn}','WEBP',quality=84,method=4)
    return fn,im.size
for x in meta:
    g,nm,anim=grp_for(x);im=Image.open(x['img']).convert('RGBA')
    pixel=x['file'] in('kuyart.js','kuydefseq.js','kuylangum.js','gemini.js') and not nm.startswith(('tt_tunnel','wall_'))
    fn,sz=save(im if pixel else im.convert('RGB') if x['file']!='kuyart.js' else im,'',pixel,None if pixel else 1360)
    items.append({'p':1,'g':g,'n':nm,'f':fn,'w':sz[0],'h':sz[1],'px':pixel,'s':SRCF[x['file']]+' · '+'.'.join(x['path']),'a':anim})
inkey={x['path'][2] for x in meta if x['file']=='kuyart.js'}|{'title_bg','inst_all'}|{'def_'+x['path'][1] for x in meta if x['file']=='kuydefseq.js'}|{x['path'][1] for x in meta if x['file']=='kuypanels.js'}
def kind(k):
    if k.startswith(('tw_','bg_tw'))or k=='ilu_future_tower':return 'The tower over Santiago'
    if re.match(r'(pullu_|rel_|awkin)',k):return 'Sound spirit sheets'
    if k.startswith('def_'):return 'Defeat sheets'
    if k.startswith('inst_'):return 'Instrument sheet'
    if k.startswith('fall_'):return 'Fall sheets'
    if re.match(r'(tt_|wall_)',k):return 'Time travel and wall sheets'
    if re.match(r'(ilu_|title)',k):return 'Illustrations'
    return 'Creature sheets'
for f in sorted(glob.glob(R+'/art/kuyfi/*.png')):
    k=os.path.basename(f)[:-4];im=Image.open(f).convert('RGB');fn,sz=save(im,k,False,1360)
    items.append({'p':2,'g':kind(k),'n':k,'f':fn,'w':sz[0],'h':sz[1],'px':False,'s':'art/kuyfi/'+k+'.png','st':'in game' if k in inkey else 'waiting'})
for f in sorted(glob.glob(R+'/art/kuyfi/cut/*.png')):
    k=os.path.basename(f)[:-4];fn,sz=save(Image.open(f).convert('RGBA'),k,True)
    items.append({'p':2,'g':'The tower: cut battle frames','n':k,'f':fn,'w':sz[0],'h':sz[1],'px':True,'s':'art/kuyfi/cut/'+k+'.png','st':'waiting','a':re.sub(r'_\d+$','',k)})
for f in sorted(glob.glob(R+'/art/unplaced/*.png')):
    k=os.path.basename(f)[:-4];fn,sz=save(Image.open(f).convert('RGB'),k,False,1360)
    items.append({'p':2,'g':'Langümkewünfe sheets','n':k,'f':fn,'w':sz[0],'h':sz[1],'px':False,'s':'art/unplaced/'+k+'.png','st':'used (frames cut)'})
def region(i):
    return ('Pukem I maps' if re.match(r'k_|kd',i) and not re.match(r'k_(lil|rupu2|wechun|kmawida|wlof|wruka|bruka)',i) else
            'Pukem II maps' if re.match(r'k_|kt',i) else 'Pewün I maps' if i.startswith('kv') else 'Kuyfi kuyfi maps' if i.startswith('kz') else 'Fog maps')
for m in json.load(open('maps.json')):
    if m['id']=='kuyum':continue
    fn,sz=save(Image.open('maps/'+m['id']+'.png').convert('RGB'),m['id'],False,1000)
    items.append({'p':3,'g':region(m['id']),'n':m['id']+' · '+m['name'],'f':fn,'w':sz[0],'h':sz[1],'px':False,'s':'map '+m['id']})
# hero banner
Image.open(R+'/art/kuyfi/title_bg.png').convert('RGB').resize((1360,765),Image.LANCZOS).save('site/hero.webp','WEBP',quality=82)
json.dump(items,open('site/items.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(items),'items',sum(os.path.getsize(f) for f in glob.glob(O+'/*'))//1024,'KB')
# order: groups as a reader meets them, then names in natural order (frame 2 before 10)
ORDER=['Title picture','Wekufü','Bosses','Defeat sequences','Sound spirits','Instruments','Kallfüray / Langümkewünfe','Falls into the past','Time travel','The old wall','Boss ending panels','Battle backdrops','Hero map frames',
 'Creature sheets','Defeat sheets','Sound spirit sheets','Instrument sheet','Fall sheets','Time travel and wall sheets','Illustrations','The tower over Santiago','The tower: cut battle frames','Langümkewünfe sheets',
 'Fog maps','Pukem I maps','Pukem II maps','Pewün I maps','Kuyfi kuyfi maps']
def nat(s):return [int(t) if t.isdigit() else t for t in re.split(r'(\d+)',s)]
def sizeord(n):return 2 if n.endswith('· map') else 3 if n.endswith('map small') else 0
items.sort(key=lambda x:(ORDER.index(x['g']) if x['g'] in ORDER else 99,x['p'],nat(re.sub(r' · (map small|map)$','',x['n'])),sizeord(x['n'])))
missing={x['g'] for x in items}-set(ORDER);print('groups not ordered:',missing)
json.dump(items,open('site/items.json','w'),ensure_ascii=False,separators=(',',':'))

# an artifact version holds at most 512 files: images under 4 KB go inline in items.json as data URIs (the page reads either)
import base64
_it=json.load(open('site/items.json'))
for x in _it:
    p='site/i/'+x['f']
    if not x['f'].startswith('data:') and os.path.getsize(p)<4000:
        x['f']='data:image/%s;base64,'%x['f'].rsplit('.',1)[1]+base64.b64encode(open(p,'rb').read()).decode();os.remove(p)
json.dump(_it,open('site/items.json','w'),separators=(',',':'))

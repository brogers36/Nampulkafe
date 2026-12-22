import re,json,hashlib,base64,os,io,glob
from PIL import Image
KY='/home/claude/Kuyfi-Mapu/src';KW='/home/claude/kewun-ni-newen/src'
URI=re.compile(r'data:image/(png|webp|jpeg|gif);base64,([A-Za-z0-9+/=]+)')
def h(b):return hashlib.md5(b).hexdigest()
kw=set()
for f in glob.glob(KW+'/*.js'):
    for m in URI.finditer(open(f,encoding='utf-8').read()):kw.add(h(m.group(2).encode()))
def walk(o,path,out):
    if isinstance(o,str):
        m=URI.fullmatch(o)
        if m:out.append((path,m.group(2)))
    elif isinstance(o,dict):
        for k,v in o.items():walk(v,path+[str(k)],out)
    elif isinstance(o,list):
        for i,v in enumerate(o):walk(v,path+[str(i)],out)
res=[]
for f in sorted(glob.glob(KY+'/*.js')):
    s=open(f,encoding='utf-8').read()
    if 'data:image' not in s:continue
    fn=os.path.basename(f);got=[];spans=[]
    for m in re.finditer(r'(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?=[\{\["])',s):
        try:
            o,end=json.JSONDecoder().raw_decode(s,m.end());walk(o,[m.group(1)],got);spans.append((m.end(),m.end()+end))
        except Exception:pass
    for m in URI.finditer(s):   # those not inside a parsed JSON literal: label by the nearest key before it
        if any(a<=m.start()<b for a,b in spans):continue
        pre=s[max(0,m.start()-300):m.start()];ks=re.findall(r"([A-Za-z_][\w]*)['\"]?\s*[:=]",pre)
        got.append(([ks[-1] if ks else '?','~'],m.group(2)))
    for p,b in got:
        hh=h(b.encode())
        res.append({'file':fn,'path':p,'new':hh not in kw,'hash':hh,'b64':b})
print(len(res),'images;',sum(r['new'] for r in res),'not in Kewün')
from collections import Counter
print(Counter((r['file'],r['new']) for r in res))
# save new ones
os.makedirs('img',exist_ok=True);seen=set();meta=[]
for r in res:
    if not r['new'] or r['hash'] in seen:continue
    seen.add(r['hash']);raw=base64.b64decode(r['b64'])
    try:im=Image.open(io.BytesIO(raw));im.load()
    except Exception as e:print('bad',r['path']);continue
    fn='img/'+r['hash']+'.png';im.convert('RGBA').save(fn)
    meta.append({'file':r['file'],'path':r['path'],'img':fn,'w':im.width,'h':im.height})
json.dump(meta,open('meta.json','w'),ensure_ascii=False,indent=0);print('saved',len(meta))

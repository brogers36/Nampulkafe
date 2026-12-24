"""Split a finished build into small files for a Claude artifact (limit 32 MB a file).
  python3 tools/artifact.py www/index.html out/player
Every embedded data: literal moves to small files a-<hash>.js (window.__D), the game code itself is untouched and stays one script.
At most 190 pictures a file (Dec 23, Brandon: "split it up"): claude.ai cannot review a file with several hundred, and then nobody outside the
organization can open the page. A file is cut where the content says so and named after it, so an update sends only the files that changed."""
import re,sys,os,glob,hashlib
src,out=sys.argv[1:3];s=open(src,encoding='utf-8').read();os.makedirs(out,exist_ok=True)
for f in glob.glob(out+'/*'):os.remove(f)
bid=re.search(r'\d{14}-\d{12}|[0-9a-f]{7}-\d{12}',s).group(0)
i=s.find('<!--PWA-->');j=s.find('<!--/PWA-->')
if i>=0<=j:s=s[:i]+s[j+len('<!--/PWA-->'):]
vals=[];ix={}
def rep(m):
    v=m.group(2)
    if v not in ix:ix[v]=len(vals);vals.append(v)
    return '__D[%d]'%ix[v]
k=s.index('<script>',s.index('<body'));head,code=s[:k],s[k+8:]
code=re.sub(r"(['\"`])(data:[a-z]+/[\w.+-]+;base64,[A-Za-z0-9+/=]{60,})\1",rep,code)
files=[];cur=[];n=0
for v in vals:
    if cur and (len(cur)>=190 or n+len(v)>4_000_000 or len(cur)>=110 and hashlib.md5(v.encode()).digest()[0]<6):files.append(cur);cur=[];n=0
    cur.append(v);n+=len(v)+3
files.append(cur);tags='<script>window.__D=[]</script>'
note='<div id="artload" style="position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:12px;text-align:center;background:#15111f;color:#f4e6b8;font:16px sans-serif">Cargando… 0 %</div>'
for q,f in enumerate(files):
    t='__D.push(\n'+',\n'.join('"'+v+'"' for v in f)+'\n);\n';name='a-'+hashlib.md5(t.encode()).hexdigest()[:6]+'.js';open(out+'/'+name,'w').write(t)
    tags+=f'<script src="{name}"></script><script>document.getElementById("artload").textContent="Cargando… {round(100*(q+1)/len(files))} %"</script>'
if '<meta name="claude:search"' not in head:
    head=head.replace('</title>','</title>\n<meta name="claude:search" content="Ñampülekafe, a pixel-art role-playing game that teaches Mapudungun, third in the Kewün Newen series. The player walks a snowy village and an ice cave, talks to people, builds words and fights in turn-based battles. Text in Mapudungun and Spanish, with an English option.">',1)
head=head.replace(',viewport-fit=cover','').replace('</head>','<script>window.KEWUN_BUILD="'+bid+'"</script><style>#instRow{display:none!important}</style>\n</head>',1)   # no install buttons inside claude.ai
s=head+note+tags+'<script>document.getElementById("artload").remove();</script><script>'+code
open(out+'/index.html','w',encoding='utf-8').write(s)
print(len(vals),'literals;',len(re.findall(r'data:[a-z]+/[\w.+-]+;base64,[A-Za-z0-9+/=]{600,}',s)),'left inline')
print(len(files),'files; most pictures in one:',max(map(len,files)),'; index.html',round(os.path.getsize(out+'/index.html')/1e6,1),'MB')

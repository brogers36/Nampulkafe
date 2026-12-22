"""Keep the art bin's file names stable between refreshes, so a republish only sends what changed.
usage: python3 stable.py PREV_items.json PREV_files.json   (run in the folder with site/)
PREV_items.json: the published items.json (read_file); PREV_files.json: list_files output (path + sha256).
An item keeps its old file name when its key (part, name, source) matches and its bytes are identical.
Everything else gets a new name after the highest number in use. Writes site/items.json and /tmp/artbin_send.json
(files to publish) and /tmp/artbin_remove.json (served paths no longer used)."""
import json,os,sys,hashlib,re
prev=json.load(open(sys.argv[1]));raw=json.load(open(sys.argv[2]))
if isinstance(raw,list):raw=json.loads(raw[0]['text'])
old={f['path']:f.get('sha256') for f in raw['files']}
key=lambda x:(str(x.get('p')),x.get('n'),x.get('s'))
pk={key(x):x['f'] for x in prev if not str(x['f']).startswith('data:')}
cur=json.load(open('site/items.json'))
sha=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
used=set();plan=[]
for x in cur:
    f=x['f']
    if str(f).startswith('data:'):continue
    of=pk.get(key(x))
    if of and of.rsplit('.',1)[1]==f.rsplit('.',1)[1] and old.get('i/'+of)==sha('site/i/'+f):used.add(of);plan.append((x,f,of,False))
    else:plan.append((x,f,None,True))
nums=[int(re.match(r'(\d+)',p.split('/')[-1]).group(1)) for p in old if p.startswith('i/') and re.match(r'\d+',p.split('/')[-1])]
nxt=max(nums+[0])+1
os.makedirs('site/i2',exist_ok=True);send=[]
for x,f,of,new in plan:
    if not new:nm=of
    else:nm='%03d.%s'%(nxt,f.rsplit('.',1)[1]);nxt+=1;send.append('i/'+nm)
    os.replace('site/i/'+f,'site/i2/'+nm);x['f']=nm
os.rmdir('site/i') if not os.listdir('site/i') else None
os.replace('site/i2','site/i') if not os.path.exists('site/i') else [os.replace('site/i2/'+n,'site/i/'+n) for n in os.listdir('site/i2')]
json.dump(cur,open('site/items.json','w'),separators=(',',':'))
keep={'index.html','items.json','hero.webp'}|{'i/'+n for n in os.listdir('site/i')}
rm=sorted(p for p in old if p not in keep)
for p in ['index.html','items.json','hero.webp']:
    if old.get(p)!=sha('site/'+p):send.insert(0,p)
json.dump(send,open('/tmp/artbin_send.json','w'));json.dump(rm,open('/tmp/artbin_remove.json','w'))
print('send',len(send),'remove',len(rm),'files',len(keep))

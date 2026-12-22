"""Kuyfi Mapu art bin: contact sheets of every picture, grouped, with its name under it.
Writes sheets/*.png|jpg and groups.json (title, note, source, count, sheet) for build.js."""
import json, os, glob, re
from PIL import Image, ImageDraw, ImageFont
R='/home/claude/Kuyfi-Mapu';os.makedirs('sheets',exist_ok=True)
FONT=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',19)
BG=(22,20,34);TR=(46,32,66);FG=(215,215,225)
W=1100
def fit(im,H,maxw,pixel):
    im=im.convert('RGBA');w,h=im.size
    if pixel and h<=H/2 and w<=maxw/2:
        k=max(1,min(int(H//h),int(maxw//w),6));return im.resize((w*k,h*k),Image.NEAREST)
    s=min(H/h,maxw/w,1 if pixel else 9);return im.resize((max(1,round(w*s)),max(1,round(h*s))),Image.NEAREST if pixel and s>=1 else Image.LANCZOS)
def sheet(name,items,H=120,pixel=True,maxw=None,jpg=False):
    maxw=maxw or W-40;tiles=[]
    for lab,im in items:
        t=fit(im,H,maxw,pixel);tw=max(t.width,min(300,FONT.getlength(lab)+8));cell=Image.new('RGB',(int(tw)+16,t.height+34),BG)
        bgt=Image.new('RGBA',t.size,TR+(255,));bgt.alpha_composite(t);cell.paste(bgt.convert('RGB'),((cell.width-t.width)//2,6))
        d=ImageDraw.Draw(cell);lab2=lab
        while FONT.getlength(lab2)>cell.width-6 and len(lab2)>4:lab2=lab2[:-2]
        if lab2!=lab:lab2=lab2[:-1]+'…'
        d.text(((cell.width-FONT.getlength(lab2))/2,t.height+11),lab2,font=FONT,fill=FG);tiles.append(cell)
    rows=[];row=[];x=0
    for t in tiles:
        if row and x+t.width>W-20:rows.append(row);row=[];x=0
        row.append(t);x+=t.width+8
    if row:rows.append(row)
    # one picture per chunk of rows, each short enough for a page
    chunks=[];cur=[];hh=16
    for r in rows:
        rh=max(t.height for t in r)+8
        if cur and hh+rh>1450:chunks.append(cur);cur=[];hh=16
        cur.append(r);hh+=rh
    if cur:chunks.append(cur)
    fns=[]
    for ci,ch in enumerate(chunks):
        Ht=sum(max(t.height for t in r)+8 for r in ch)+16;out=Image.new('RGB',(W,Ht),BG);y=10
        for r in ch:
            x=10
            for t in r:out.paste(t,(x,y));x+=t.width+8
            y+=max(t.height for t in r)+8
        fn='sheets/'+name+(f'_{ci+1}' if len(chunks)>1 else '')+('.jpg' if jpg else '.png')
        out.save(fn,quality=86) if jpg else out.save(fn)
        fns.append(fn)
    return fns
meta=json.load(open('meta.json'))
def M(f,*p):return [x for x in meta if x['file']==f and x['path'][1:1+len(p)]==list(p)]
def I(x):return Image.open(x['img'])
G=[]
def add(part,title,note,source,items,**kw):
    if not items:return
    G.append({'part':part,'title':title,'note':note,'source':source,'count':len(items),'sheet':sheet(re.sub(r'\W+','_',title.lower())[:50],items,**kw)})
# ---------- Part I: in the game
add(1,'Title picture','The picture behind the title screen (Gemini).','src/kuyttl.js · KYTTL',[('KYTTL',I(x)) for x in M('kuyttl.js')],H=420,pixel=False,jpg=True)
art={}
for x in meta:
    if x['file']=='kuyart.js':
        cat,key=x['path'][1],x['path'][2];fr=x['path'][3] if len(x['path'])>3 else '0'
        art.setdefault(key,[]).append((cat,fr,x))
def frames(key):
    out=[]
    for cat,fr,x in sorted(art.get(key,[]),key=lambda t:({'en':0,'idl':1,'mp':2,'mm':3}[t[0]],int(t[1]) if t[1].isdigit() else 0)):
        lab={'en':key,'idl':key+' · '+fr,'mp':key+' · map','mm':key+' · map small'}[cat]
        out.append((lab,I(x)))
    return out
keys=list(art)
BOSS={'ifunche','ftrangli','trufken','ftromu','mangin','fkuchifilu','ftrewa'}
ordin=[k for k in keys if not re.match(r'(fall_|tt_|wall_|pullu_|rel_|inst_)',k) and k not in BOSS]
add(1,'Wekufü',f'{len(ordin)} ordinary wekufü. For each: the battle sprite, its second idle frame, and its map sprite at the two sizes the map draws it (map, and map small for minibosses).','src/kuyart.js · KYART (en, idl, mp, mm)',[t for k in ordin for t in frames(k)],H=96)
bos=[k for k in keys if k in BOSS]
add(1,'Bosses',f'{len(bos)} bosses: battle sprite, second idle frame, and map sprites (map, map small).','src/kuyart.js · KYART',[t for k in bos for t in frames(k)],H=120)
add(1,'Defeat sequences','Four frames of each boss breaking apart, played when it falls (Gemini def_ sheets).','src/kuydefseq.js · KYDSEQ',[('.'.join([x['path'][1],x['path'][2]]),I(x)) for x in M('kuydefseq.js')],H=110)
pul=[k for k in keys if k.startswith(('pullu_','rel_'))]
add(1,'Awkiñ püllü (sound spirits)','The spirits freed from the bosses, and the light that becomes each spirit (rel_).','src/kuyart.js · KYART',[t for k in pul for t in frames(k)],H=96)
add(1,'Instruments','The eight instruments, cut from one Gemini sheet (inst_all).','src/kuyart.js · KYART · inst_',[t for k in keys if k.startswith('inst_') for t in frames(k)],H=72)
add(1,'Kallfüray / Langümkewünfe','The woman of the first oath and the tower she becomes: idle, re-forming, defeat, the change into Fütra Langümkewünfe, and her front and side views.','src/kuylangum.js · KYLG',[(x['path'][1]+(' · '+x['path'][2] if len(x['path'])>2 else ''),I(x)) for x in M('kuylangum.js')],H=130)
for h in ['millaray','ayelen','llanka','kallfurungi','lienkura']:
    add(1,f'The fall into the past · {h}','Twelve frames: tumbling, falling, landing.','src/kuyart.js · KYART · fall_'+h,frames('fall_'+h),H=80)
add(1,'Time travel','The portal loop, the snow burst and the two tunnels.','src/kuyart.js · KYART · tt_',[t for k in keys if k.startswith('tt_') for t in frames(k)],H=150,pixel=False)
add(1,'The old wall','Seven carved panels of the wall (kuywall).','src/kuyart.js · KYART · wall_',[t for k in keys if k.startswith('wall_') for t in frames(k)],H=150,pixel=False)
add(1,'Boss ending panels','Panels shown in the animated endings (cine panel), from Gemini illustrations.','src/kuypanels.js · KYPAN_SRC',[(x['path'][1],I(x)) for x in M('kuypanels.js')],H=200,pixel=False,jpg=True)
add(1,'Battle backdrops','Hand-built battle backgrounds as they are in Kuyfi Mapu. Kuyfi forked an earlier version of these, so they no longer match Kewün Newen\'s current ones byte for byte or at a glance.','src/paintbg.js · PAINTBG',[(x['path'][1],I(x)) for x in M('paintbg.js')],H=150,pixel=False,jpg=True)
add(1,'Hero map frames that differ from Kewün','Four walking frames of Llanka and Kallfürüngi that are not identical to Kewün Newen\'s current copies.','src/gemini.js · GEMD.pc',[('.'.join(x['path'][2:]),I(x)) for x in M('gemini.js')],H=96)
# ---------- Part II: source art from Gemini
inkey=set(keys)|{'title_bg','inst_all'}|{'def_'+x['path'][1] for x in M('kuydefseq.js')}|{x['path'][1] for x in M('kuypanels.js')}
srcs=sorted(glob.glob(R+'/art/kuyfi/*.png'))
def st(k):return 'in game' if k in inkey else 'waiting'
def grp(pred):return [os.path.basename(f)[:-4] for f in srcs if pred(os.path.basename(f)[:-4])]
KINDS=[('Creature sheets','Two cells per sheet: standing and second pose, on magenta.',lambda k:not re.match(r'(def_|rel_|pullu_|inst_|fall_|tt_|wall_|ilu_|title|tw_|bg_tw|awkin)',k)),
 ('Sound spirit sheets','The awkiñ püllü and their release (rel_) sheets.',lambda k:re.match(r'(pullu_|rel_|awkin)',k)),
 ('Defeat sheets','Four frames of each boss breaking (def_).',lambda k:k.startswith('def_')),
 ('Instruments','',lambda k:k.startswith('inst_')),
 ('Hero falls','',lambda k:k.startswith('fall_')),
 ('Time travel and the old wall','',lambda k:re.match(r'(tt_|wall_)',k)),
 ('Illustrations','Ending panels for the bosses and the title picture. Those marked waiting have no place in the game yet (their boss or its ending is not built, or they are still to be added to tools/kuyfi_panels.py).',lambda k:re.match(r'(ilu_|title)',k) and k!='ilu_future_tower'),
 ('The tower over future Santiago','Art for the finale climb (Dec 11): the establishing illustration, the six part sheets and the five battle backgrounds. Not in the game yet; the climb is not built.',lambda k:k.startswith(('tw_','bg_tw'))or k=='ilu_future_tower')]
for t,n,p in KINDS:
    ks=grp(p);big=t in('Illustrations','The tower over future Santiago','Time travel and the old wall')
    add(2,t,(n+' ' if n else '')+f'{sum(st(k)=="in game" for k in ks)} in the game, {sum(st(k)=="waiting" for k in ks)} waiting.','art/kuyfi/',[(k+(' ✓' if st(k)=='in game' else ' ○'),Image.open(f'{R}/art/kuyfi/{k}.png')) for k in ks],H=200 if big else 150,pixel=False,jpg=True)
cut=sorted(glob.glob(R+'/art/kuyfi/cut/*.png'))
add(2,'The tower climb: cut battle frames','Frames cut from the tw_ sheets by tools/kuyfi_tower.py, at their battle size.','art/kuyfi/cut/',[(os.path.basename(f)[:-4],Image.open(f)) for f in cut],H=128)
un=sorted(glob.glob(R+'/art/unplaced/*.png'))
add(2,'Langümkewünfe sources','Gemini sheets that the game\'s Kallfüray frames were cut from, and the two views of Fütra Langümkewünfe (also the reference for the tower).','art/unplaced/',[(os.path.basename(f)[:-4],Image.open(f)) for f in un],H=200,pixel=False,jpg=True)
# ---------- Part III: maps
maps=[m for m in json.load(open('maps.json')) if m['id']!='kuyum']
def region(i):
    return ('Pukem I (winter)' if re.match(r'k_|kd',i) and not re.match(r'k_(lil|rupu2|wechun|kmawida|wlof|wruka|bruka)',i) else
            'Pukem II' if re.match(r'k_|kt',i) else 'Pewün I (spring)' if i.startswith('kv') else 'Kuyfi kuyfi' if i.startswith('kz') else 'The fog (Ngoyman)')
from collections import OrderedDict
byr=OrderedDict()
for m in maps:byr.setdefault(region(m['id']),[]).append(m)
for r,ms in byr.items():
    add(3,r,f'{len(ms)} maps: one screen at the centre of each, as it looks in play, with the heads-up display.','tools/kuyfi_maps.py, src/kuypewun.js, src/kuyoath.js',[(m['id']+' · '+m['name'],Image.open('maps/'+m['id']+'.png')) for m in ms],H=170,pixel=False,jpg=True)
json.dump(G,open('groups.json','w'),ensure_ascii=False,indent=1)
print(len(G),'groups;',sum(g['count'] for g in G if g['part']==1),'game images;',sum(g['count'] for g in G if g['part']==2),'source images;',sum(g['count'] for g in G if g['part']==3),'maps')

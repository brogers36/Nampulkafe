"""Cut the wekufü drawn by Gemini for Kuyfi Mapu into the game's sprite tables.
Input : art/kuyfi/<key>.png   one 1024x1024 sheet per creature on flat #FF00FF magenta, two cells side by side
                               (left: standing pose, right: the breathing/second pose), creature facing LEFT.
Output: src/kuyart.js           KYART = {en, idl, mp, mm, sz} data URIs that the game loads into GEMI at start-up
                               (the placeholders in src/kuystage.js step aside for any key found here).
Also  : rel_<spirit>.png (2 x 2, the light becoming the spirit) and inst_all.png (4 x 2, the eight instruments), Dec 11.
Usage : python3 tools/kuyfi_sprites.py            (all sheets)   |   python3 tools/kuyfi_sprites.py ifunche fiura
Keys and battle heights (ET[key].bs): see BS below and src/kuystage.js."""
import sys, os, json, base64, io
from PIL import Image
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
SRC=os.path.join(ROOT,'art','kuyfi');OUT=os.path.join(ROOT,'src','kuyart.js')
# grid sheets for the time travel (cols, rows, frame height): fall_<hero> (4x3 tumble/fall/landing), tt_portal (4x2 loop), tt_snow (3x2 burst); tt_tunnel_* are whole pictures
GRID={'fall_':(4,3,74),'tumble_':(4,3,74),'tt_portal':(4,2,72),'tt_snow':(3,2,48)}   # tumble_<hero> (Dec 13): 3 looping rows of 4 (panic, spinning, steadying), all at one scale
def grid_cells(im,cols,rows,boxrow=None,solo=False):
    """boxrow: the row whose cells sit on a painted pale box to flood out (the landing row of a fall sheet)"""
    im=key_out(im);w,h=im.size;cw,ch=w//cols,h//rows;out=[]
    for r in range(rows):
        for c in range(cols):
            cell=im.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch))
            if boxrow is not None and r==boxrow:cell=key_white(cell)
            if solo:cell=largest_blob(cell)
            bb=cell.getbbox()
            out.append(cell.crop(bb) if bb else None)
    return out
BS={'ed_aeon':56,'sg_gear':54,'sg_shard':56,'ed_echo':44,'ed_rewind':48,'ed_late':52,'ed_stop':48,'ed_circle':46,'ed_rumor':44,'ed_dusk':44,'ed_morning':40,'ed_noon':104,'ed_counter':96,'ed_heart0':108,'ed_heart1':108,'ed_heart2':108,   # the time eddy (Dec 17)
  'ng_ad1':104,'ng_ad2':104,'ng_ad3':104,   # the three forms of the chase (Dec 15; drawn on green, keyed by tools/kuyfi_land.key_green into the png)
  'trangli':54,'kuchifilu':52,'llufken':58,'piretrewa':42,'kuruf':56,'tromu':46,'kilkil':40,'aliwen':74,'pirepiru':30,'fiura':60,'ngurufe':58,'ftrewa':64,'ifunche':96,'ftrangli':96,
    'trufkenw':48,'ayling':44,'trufken':96,'ftromu':96,'mangin':100,'fkuchifilu':96,
    'pullu_kultrun':44,'pullu_pifilka':48,'pullu_trutruka':48,'pullu_kaskawilla':40,'pullu_trompe':48,'pullu_kullkull':40,'pullu_wada':44,'pullu_nolkin':52,
    'koylatufe':96,'fkoypu':96,'fpinda':80,'fmanke':104,'fdewu':88,'fnguru':92,'fpudu':96,'lupumfe':100,'fitrun':100,'fllallin':96,'awkin':110,'fkuruf':96,'fllufken':96,'faliwen':104,'fkilkil':92,'ktrapial':88,'kachu':50,'tw_kutral':50,'tw_filu':46,'tw_dungu':40,'tw_kura':52,'tw_llalin':54,'trayenko':54,'kollof':56,'fillkun':40,'kachilla':58,'chakay':46,'tapul':48,'changle':44,'foki':60,'nf_walk':104,'nf_fly':100,'nf_veil':104}   # the wekufü of each season (Dec 12)   # Pewün II, Walüng and Rimü (Dec 12)   # the awkiñ püllü (Dec 11)   # Pukem 2 (Dec 10); the twelve later bosses wait in art/kuyfi until their arcs exist
BS.update({'dewu':46,'kolokolo':44})   # Dec 19: Brandon's new sheets for the two that were still Kew00fcn's small sprites
MAG=(255,0,255)
NOBOX={'fall_millaray'}   # her shirt is white: the box flood would eat it, so her landing keeps its pale patch
def key_out(im):
    im=im.convert('RGBA');px=im.load();w,h=im.size
    for y in range(h):
        for x in range(w):
            r,g,b,a=px[x,y]
            if r>200 and b>200 and g<90:px[x,y]=(0,0,0,0)
            elif r>200 and b>200 and r>g+50 and b>g+50:   # bright magenta fringe (a blend with the background): take the magenta out and fade it; dark purples (Millaray's shawl) are left alone
                k=max(0,min(1,(g-40)/120));px[x,y]=(min(r,g+25),g,min(b,g+25),int(255*k))
    # darker magenta blends along the outline (one pixel in from the background): pull the magenta out so the edge reads as the dark outline it is
    for y in range(h):
        for x in range(w):
            r,g,b,a=px[x,y]
            if a and r>g+60 and b>g+60 and any(0<=X<w and 0<=Y<h and px[X,Y][3]==0 for X,Y in((x+1,y),(x-1,y),(x,y+1),(x,y-1))):px[x,y]=(min(r,g+30),g,min(b,g+30),a)
    return im
def largest_blob(cell):
    """keep only the biggest connected piece of the cell (the figure): stray marks Gemini leaves in a cell, like a shadow under the hero, go"""
    px=cell.load();w,h=cell.size;lab=[0]*(w*h);best=None;n=0
    for y0 in range(h):
        for x0 in range(w):
            if px[x0,y0][3]==0 or lab[y0*w+x0]:continue
            n+=1;st=[(x0,y0)];lab[y0*w+x0]=n;cnt=0
            while st:
                x,y=st.pop();cnt+=1
                for dx in(-1,0,1):
                    for dy in(-1,0,1):
                        X,Y=x+dx,y+dy
                        if 0<=X<w and 0<=Y<h and not lab[Y*w+X] and px[X,Y][3]>0:lab[Y*w+X]=n;st.append((X,Y))
            if best is None or cnt>best[1]:best=(n,cnt)
    if best:
        for y in range(h):
            for x in range(w):
                if px[x,y][3]>0 and lab[y*w+x]!=best[0]:px[x,y]=(0,0,0,0)
    return cell
def key_white(cell):
    """a pale box painted behind a figure (Gemini's snow patch under the landing frames): flood it out from the cell's edge,
    through pixels that are light and nearly grey, so the figure keeps its own whites inside"""
    px=cell.load();w,h=cell.size;seen=bytearray(w*h);st=[]
    light=lambda p:p[3]>0 and min(p[:3])>205 and max(p[:3])-min(p[:3])<28
    for x in range(w):st+=[(x,0),(x,h-1)]
    for y in range(h):st+=[(0,y),(w-1,y)]
    while st:
        x,y=st.pop()
        if x<0 or y<0 or x>=w or y>=h or seen[y*w+x]:continue
        seen[y*w+x]=1;p=px[x,y]
        if p[3]==0:st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)];continue
        if not light(p):continue
        px[x,y]=(0,0,0,0);st+=[(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    return cell
def cells(im):
    """split a sheet into its figures: columns of pure magenta separate them"""
    im=key_out(im);w,h=im.size
    out=[]
    for x0,x1 in [(0,w//2),(w//2,w)]:          # the sheet is two cells side by side
        c=im.crop((x0,0,x1,h));bb=c.getbbox()
        if bb and (bb[2]-bb[0])>24:out.append(c.crop(bb))
    return out
def fit(im,height):
    k=height/im.height;w=max(1,round(im.width*k));r=im.resize((w,height),Image.LANCZOS)
    # crisp edges: alpha to 0/255, then a light posterize so it reads as pixel art
    px=r.load()
    for y in range(height):
        for x in range(w):
            c=px[x,y];a=255 if c[3]>110 else 0;px[x,y]=(c[0]&~7,c[1]&~7,c[2]&~7,a)
    return r
INST=['kultrun','pifilka','trutruka','kaskawilla','trompe','kullkull','wada','nolkin']
def crisp(im):
    px=im.load();w,h=im.size
    for y in range(h):
        for x in range(w):
            c=px[x,y];px[x,y]=(c[0]&~7,c[1]&~7,c[2]&~7,255 if c[3]>110 else 0)
    return im
def uri(im):
    b=io.BytesIO();im.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def main(keys):
    data={'en':{},'idl':{},'mp':{},'mm':{},'sz':{}}
    if os.path.exists(OUT):
        s=open(OUT,encoding='utf-8').read()
        try:data=json.loads(s[s.index('{'):s.index('};\n')+1])
        except Exception:pass
    for k in keys:
        f=os.path.join(SRC,k+'.png')
        if not os.path.exists(f):print('missing',f);continue
        g=next((v for pfx,v in GRID.items() if k.startswith(pfx)),None)
        if k.startswith('rel_'):   # the light turning into a spirit (Dec 11): four frames on a 2 x 2 sheet, cut to one common box so they stay in register;
            # the last frame is the whole spirit, scaled to the spirit sprite's height, and the other three are scaled with it
            im=key_out(Image.open(f));w,h=im.size;cw,ch=w//2,h//2;cs=[im.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch)) for r in range(2) for c in range(2)]
            bbs=[c.getbbox() for c in cs]
            if None in bbs:print('empty cell in',f);continue
            U=(min(b[0] for b in bbs),min(b[1] for b in bbs),max(b[2] for b in bbs),max(b[3] for b in bbs));sc=BS.get('pullu_'+k[4:],48)/(bbs[3][3]-bbs[3][1])
            def despill(im):   # light drawn see-through over the magenta comes out pink: turn it back to pale gold
                px=im.load();w,h=im.size
                for y in range(h):
                    for x in range(w):
                        r,g,bb,al=px[x,y]
                        if al and r>200 and g>110 and r-g>50 and bb>=g:g=min(r,(r+g+bb)//3+30);px[x,y]=(r,g,int(g*.75),al)
                        elif al and r>120 and bb>100 and g<min(r,bb)-35:   # Dec 15: the deeper pink fringe of the background on the glow: pale gold of the same brightness
                            v=max(r,bb)/255;px[x,y]=(int(255*v),int(205*v),int(110*v),al)
                return im
            fr=[despill(crisp(c.crop(U).resize((max(1,round((U[2]-U[0])*sc)),max(1,round((U[3]-U[1])*sc))),Image.LANCZOS))) for c in cs]
            data['en'][k]=uri(fr[-1]);data['idl'][k]=[uri(x) for x in fr];data['mp'][k]=data['en'][k];data['mm'][k]=data['en'][k];data['sz'][k]={'cw':fr[0].width+6,'ch':fr[0].height+4,'bw':fr[0].width,'bh':fr[0].height}
            print(k,'release frames',len(fr),fr[0].size);continue
        if k=='inst_all':   # the eight instruments lying on the ground (Dec 11): a 4 x 2 sheet in KY_INST order, each to 34 px on its longer side
            for j,c in enumerate(grid_cells(Image.open(f),4,2,None,False)):
                if c is None or j>=len(INST):continue
                q=34/max(c.size);ic=crisp(c.resize((max(1,round(c.width*q)),max(1,round(c.height*q))),Image.LANCZOS));kk='inst_'+INST[j]
                data['en'][kk]=uri(ic);data['idl'][kk]=[];data['mp'][kk]=data['en'][kk];data['mm'][kk]=data['en'][kk];data['sz'][kk]={'cw':ic.width+6,'ch':ic.height+4,'bw':ic.width,'bh':ic.height};print(kk,ic.size)
            continue
        if k.startswith('inst_') and k!='inst_all':   # Dec 17: a single instrument on magenta (the kura pifilka), the whole figure at 96 px on its longer side, shown over the dialogue when it is given
            w0=key_out(Image.open(f));w0=w0.crop(w0.getbbox());q=96/max(w0.size);ic=crisp(w0.resize((max(1,round(w0.width*q)),max(1,round(w0.height*q))),Image.LANCZOS))
            data['en'][k]=uri(ic);data['idl'][k]=[];data['mp'][k]=data['en'][k];data['mm'][k]=data['en'][k];data['sz'][k]={'cw':ic.width+6,'ch':ic.height+4,'bw':ic.width,'bh':ic.height};print(k,'item',ic.size);continue
        if k.startswith('wall_'):   # a carved-wall picture: the whole image, 150 px wide, shown over the dialogue when the stone is read
            im=Image.open(f).convert('RGB');im=im.resize((150,round(im.height*150/im.width)),Image.LANCZOS);data['en'][k]=uri(im);data['idl'][k]=[];data['mp'][k]=data['en'][k];data['mm'][k]=data['en'][k];data['sz'][k]={'cw':im.width,'ch':im.height,'bw':im.width,'bh':im.height};print(k,'wall picture',im.size);continue
        if k.startswith('tw_') and os.path.exists(os.path.join(os.path.dirname(f),'cut',k+'_0.png')):   # the parts of the tower (Dec 12): frames already cut and keyed by tools/kuyfi_tower.py (art/kuyfi/cut/); the tower's wekufü (Dec 13) are ordinary two-cell sheets
            cd=os.path.join(os.path.dirname(f),'cut');fr=[Image.open(os.path.join(cd,'%s_%d.png'%(k,i))).convert('RGBA') for i in (0,1)]
            data['en'][k]=uri(fr[0]);data['idl'][k]=[uri(c) for c in fr];sm=crisp(fit(fr[0],40));data['mp'][k]=uri(sm);data['mm'][k]=uri(sm);   # on the map, a small figure
            data['sz'][k]={'cw':sm.width,'ch':sm.height,'bw':fr[0].width,'bh':fr[0].height}
            print(k,'frames',[c.size for c in fr]);continue
        if k=='tt_attacks':   # Ngoymalchefe's three throws in the passage (Dec 12): a broken ring, a thread, a hollow, each at its own size
            cs=grid_cells(Image.open(f),3,1,None,True)
            if any(c is None for c in cs):print('empty cell in',f);continue
            fr=[crisp(fit(c,h)) for c,h in zip(cs,(30,36,26))]
            data['idl'][k]=[uri(c) for c in fr];data['en'][k]=data['mp'][k]=data['mm'][k]=data['idl'][k][0];data['sz'][k]={'cw':fr[0].width,'ch':fr[0].height,'bw':fr[0].width,'bh':fr[0].height}   # en: the loader only fetches idl frames of keys it knows
            print(k,'frames',[c.size for c in fr]);continue
        if k in('nawel_walk','nawel_battle'):   # Nawel's own sheets (Dec 12): 4 x 3 walking (down, up, left) at 31 px, 2 x 2 battle (idle, throw, call, hurt) with the idle at 54 px;
            # one scale for the whole sheet, taken from the first frame, so the poses keep their sizes against each other
            cols,rows,hh=(4,3,31) if k=='nawel_walk' else (2,2,54)
            cs=grid_cells(Image.open(f),cols,rows,None,True)
            if any(c is None for c in cs):print('empty cell in',f);continue
            sc=hh/cs[0].height;fr=[crisp(c.resize((max(1,round(c.width*sc)),max(1,round(c.height*sc))),Image.LANCZOS)) for c in cs]
            def unpink(im):   # the thin sling cords come out tinged with the magenta behind them: pull the blue out so they read as brown wool
                px=im.load();w,h=im.size
                for y in range(h):
                    for x in range(w):
                        r,g,bb,al=px[x,y]
                        if al and r>g+28 and bb>g+20:px[x,y]=(max(g+20,(r+g)//2+20),g,min(bb,g),al)
                return im
            fr=[unpink(c) for c in fr]
            data['en'][k]=uri(fr[0]);data['idl'][k]=[uri(c) for c in fr];data['mp'][k]=data['en'][k];data['mm'][k]=data['en'][k];data['sz'][k]={'cw':fr[0].width+6,'ch':fr[0].height+4,'bw':fr[0].width,'bh':fr[0].height}
            print(k,'frames',len(fr),[c.size for c in fr]);continue
        if k.startswith('tt_tunnel'):
            im=Image.open(f).convert('RGBA');im=im.resize((max(256,round(im.width*224/im.height)),224),Image.LANCZOS);data['en'][k]=uri(im);data['idl'][k]=[];data['mp'][k]=data['en'][k];data['mm'][k]=data['en'][k];data['sz'][k]={'cw':im.width,'ch':im.height,'bw':im.width,'bh':im.height};print(k,'backdrop',im.size);continue
        if g:
            cols,rows,hh=g
            if k.startswith('tumble_'):   # one scale for all twelve, so a curled-up frame stays smaller than a stretched one
                cs=grid_cells(Image.open(f),cols,rows,None,True);mh=max(c.height for c in cs if c is not None);q=hh/mh
                fr=[crisp(c.resize((max(1,round(c.width*q)),max(1,round(c.height*q))),Image.LANCZOS)) if c is not None else None for c in cs]
            else:fr=[fit(c,hh) if c is not None else None for c in grid_cells(Image.open(f),cols,rows,None,k.startswith('fall_'))]
            fr=[c for c in fr if c is not None];
            if not fr:print('no frames in',f);continue
            if k in ('tumble_liwen','tumble_kuku'):   # Dec 18: magenta caught in Liwen's dark hair (deep: she has none of her own); the kuku's purple dress is hers, so only her edges
                from kuyfi_walk import defringe; fr=[defringe(c,k=='tumble_liwen') for c in fr]
            data['en'][k]=uri(fr[0]);data['idl'][k]=[uri(c) for c in fr];data['mp'][k]=data['en'][k];data['mm'][k]=data['en'][k];data['sz'][k]={'cw':fr[0].width+6,'ch':fr[0].height+4,'bw':fr[0].width,'bh':fr[0].height};print(k,'grid frames',len(fr),fr[0].size);continue
        fr=cells(Image.open(f))
        if k.startswith('ed_heart'):   # Dec 17: the heart of the eddy is one spiral whose loose arms the cell finder splits; take the whole figure
            w0=key_out(Image.open(f));fr=[w0.crop(w0.getbbox())]
        if not fr:print('no figure found in',f);continue
        bs=BS.get(k,44);base=fit(fr[0],bs)
        data['en'][k]=uri(base);data['sz'][k]={'cw':base.width+6,'ch':base.height+4,'bw':base.width,'bh':base.height}
        fr3=(fr+[fr[-1]]*3)[:3];data['idl'][k]=[uri(fit(f2,bs)) for f2 in fr3]
        data['mp'][k]=uri(fit(fr[0],84));data['mm'][k]=uri(fit(fr[0],60))
        print(k,'frames',len(fr),'battle',base.size)
    js=('/* generated by tools/kuyfi_sprites.py from art/kuyfi/*.png: the wekufü of Kuyfi Mapu drawn by Gemini */\n'
        'const KYART='+json.dumps(data,separators=(',',':'))+';\n'
        '/* loaded into the same tables as Game 1\'s art; any key here replaces the re-tinted placeholder */\n'
        'let KYART_READY=false;(function(){if(typeof GEMI===\'undefined\')return;let n=0,done=0;const ld=(u,set)=>{n++;const i=new Image();i.onload=()=>{set(i);if(++done===n){KYART_READY=true;if(typeof gemFlush===\'function\')gemFlush()}};i.src=u};\n'
        '  for(const k in KYART.en){ld(KYART.en[k],i=>GEMI.en[k]=i);if(GEMD.sz)GEMD.sz[k]=KYART.sz[k];if(KYART.mp[k])ld(KYART.mp[k],i=>GEMI.mp[k]=i);if(KYART.mm[k])ld(KYART.mm[k],i=>GEMI.mm[k]=i);\n'
        '    if(KYART.idl[k]&&KYART.idl[k].length){GEMI.idl[k]=[];KYART.idl[k].forEach((u,j)=>ld(u,i=>GEMI.idl[k][j]=i))}}})();\n')
    open(OUT,'w',encoding='utf-8').write(js);print('wrote',OUT,sum(len(v) for v in data['en'].values())//1024,'KB')
if __name__=='__main__':
    ks=sys.argv[1:] or [os.path.splitext(f)[0] for f in sorted(os.listdir(SRC))] if os.path.isdir(SRC) else sys.argv[1:]
    ks=[k for k in ks if not k.startswith(('def_','ilu_','title'))]   # defeat sheets and panels have their own tools
    main(ks)

"""Build the game from src/.
  python3 build.py           -> www/ (the player version, in small files) and build/player.html (the same in one page; not committed)
  python3 build.py --master  -> master/index.html (testing copy: start at any region; not committed)
"""
import os,sys,subprocess,time
ROOT=os.path.dirname(os.path.abspath(__file__))
ORDER=['core1','audio','ui','state','desglose','spr','spr2','paintbg','retro','urban','polish','maprows','maps','mapstate','weather','maplogic','cutlogic','scripts','pause','learn','waria','battle','kuygameover','kuyfi','ngoyun','kompa','arena','atlas','render','defeat','cutart','gemanim','gemini','defseq','dog','walkdata','kuywalkart','walkcyc','animdata','animwalk','fdungeon','ngwall','kuyrows','kuyart','kuyart2x','kuyowart','kuysitart','kuyfistart','kuybodyart','kuyghostart','kuyland','kuyhd','kuystage','kuyworld','kuytime','kuymore','kuytouch','kuyquest','kuywall','kuyarc2','kuysecrets','kuypanels','kuyparty','kuycine','kuylangum','kuypewun','kuyoath','kuyhybrid','kuytraf','kuyseason','kuypewun2','kuywalung2','kuyrimu2','kuywekufu','kuylof','kuypeople','kuynawel','kuyherob_data','kuyherob','kuybgs','kuyfinale','kuyhud','kuydefseq','kuyttl','kuyvortex','kuyclimbart','kuyclimb','kuycyber','kuystgo2x','kuychase','kuyextra','kuyrise','kuymetro','kuymetroart_data','kuymetroart','kuytwfoe','kuymetal','kuymenu','kuybattle2x','kuyclimbfight','kuyclimblive','kuycrownhead','kuyvfx','kuycore','kuyeddyart','kuyeddy','kuyheart','kuyatlas','kuyfixes','kuyisland_data','kuyko_data','kuyisland','kuyturns','kuyteach','kuykch','kuyresume','kuybossq','kuyfollow','kuybgk','kuymarks','kuylofs','kuyfeel','kuyketrawe','kuydungeons','kuycavedata','kuycaves','kuycaveart','kuycavepaint','kuyfogart','kuyfog','kuydgart','kuydec20','kuybosslv','kuymusic','kuyanimdata','kuyanim','kuybpos','kuydec20b','kuydec21','kuypinda','kuynext','kuytrafl','kuyfox','kuywenedata','kuywene','kuyloss','kuymapartdata','kuymapart','kuymaster','namart','namfoe','namdef','namdgart','namcavedata','nampeople','namkimdata','namcanddata','namtukdata','nampuedata','namtemdata','namfudata','namvidata','namcodata','namfindata','namchdata','namchart','namppldata','namd24data','namthingsdata','namlastdata','nammove','nampro','namrows','namch1','nammusic','namjump','namworldrows','namrowfix','namworld','namkach','namconce','namkadata','namka','namsp','namkim','namcand','namvec','namtuk','nampue','namtem','namfu','namvi','namco','namcosasdata','namcosas','namkutdata','namkutama','namcue','namepmus','namfin','namlofdata','namepic','namepicb','namendmus','namchase','namdog','namguestdata','namguest','namd24','namthings','namfix','nammaster','boot']
MASTER='--master' in sys.argv
src=lambda f:open(os.path.join(ROOT,'src',f),encoding='utf-8').read()
try:BUILD=subprocess.run(['git','rev-parse','--short','HEAD'],cwd=ROOT,capture_output=True,text=True).stdout.strip() or time.strftime('%Y%m%d%H%M%S')
except Exception:BUILD=time.strftime('%Y%m%d%H%M%S')
BUILD+='-'+time.strftime('%Y%m%d%H%M')
js='\n'.join(src(f+'.js') for f in ORDER).replace('</script>\n</body>\n</html>\n','')
import hashlib
try:FILMV=hashlib.md5(open(os.path.join(ROOT,'www','intro.mp4'),'rb').read()).hexdigest()[:10]
except Exception:FILMV='KY_FILM_V_ID'
# Dec 18: every embedded PNG goes into the page as lossless WebP when that is smaller (the same pixels, alpha and the
# colours under it kept exactly). The sources and the art tools keep their PNGs; results are cached in .webpcache/.
def webpify(js):
    import re,base64,io
    try:from PIL import Image
    except Exception:return js
    cd=os.path.join(ROOT,'.webpcache');os.makedirs(cd,exist_ok=True);n=[0,0,0]
    def rep(m):
        b64=m.group(1);h=hashlib.md5(b64.encode()).hexdigest();f=os.path.join(cd,h+'.b64')
        if os.path.exists(f):out=open(f).read()
        else:
            try:
                im=Image.open(io.BytesIO(base64.b64decode(b64)));im.load()
                if getattr(im,'is_animated',False):out=''
                else:
                    if im.mode not in('RGBA','RGB'):im=im.convert('RGBA')
                    bb=io.BytesIO();im.save(bb,'WEBP',lossless=True,quality=100,method=4,exact=True);w=base64.b64encode(bb.getvalue()).decode()
                    out=w if len(w)<len(b64)*.95 else ''
            except Exception:out=''
            open(f,'w').write(out)
        n[0]+=1
        if out:n[1]+=len(b64)-len(out);return 'data:image/webp;base64,'+out
        return m.group(0)
    js=re.sub(r'data:image/png;base64,([A-Za-z0-9+/=]+)',rep,js)
    print('webp: %d images, %.1f MB saved'%(n[0],n[1]/1e6));return js
if '--png' not in sys.argv:js=webpify(js)
# Dec 24: a picture that appears twice (a resting frame that is also the first of its set, a defeat shared by two forms) is written once
def once(js):
    import re
    from collections import Counter
    rx=re.compile(r'"(data:[a-z]+/[a-z0-9]+;base64,[A-Za-z0-9+/=]{400,})"');n=Counter(m.group(1) for m in rx.finditer(js));L=[k for k,c in n.items() if c>1];I={k:i for i,k in enumerate(L)}
    print('once: %d pictures, %.1f MB saved'%(len(L),sum(len(k)*(n[k]-1) for k in L)/1e6))
    return 'const U1X=['+',\n'.join('"'+k+'"' for k in L)+'];\n'+rx.sub(lambda m:'U1X[%d]'%I[m.group(1)] if m.group(1) in I else m.group(0),js)
js=once(js)
head=src('head.html').replace('KEWUN_BUILD_ID',BUILD).replace("window.KEWUN_BUILD=","window.KY_FILM_V='"+FILMV+"';window.KEWUN_BUILD=",1)
if MASTER:
    js='window.KEWUN_MASTER=1;window.KEWUN_BUILD="'+BUILD+'";\n'+js+'\n'+src('master.js')
    head=head.replace('<title>Ñampulkafe','<title>MAESTRO · Ñampulkafe',1)
    i0=head.find('<!--PWA-->');i1=head.find('<!--/PWA-->')
    if i0>=0 and i1>=0:head=head[:i0]+head[i1+len('<!--/PWA-->'):]
page=head+js+'\n</script>\n</body>\n</html>\n'
if MASTER:
    os.makedirs(os.path.join(ROOT,'master'),exist_ok=True);open(os.path.join(ROOT,'master','index.html'),'w',encoding='utf-8').write(page);print('built master/index.html',BUILD)
else:
    # Dec 25: the page had reached 88 MB and GitHub refuses files over 100, so www/ holds the game in small files: index.html (the code) and
    # www/g/ (the pictures and sounds, named after their contents: an update changes only the files that changed). The whole page stays in build/, not committed.
    os.makedirs(os.path.join(ROOT,'build'),exist_ok=True);open(os.path.join(ROOT,'build','player.html'),'w',encoding='utf-8').write(page)
    sys.path.insert(0,os.path.join(ROOT,'tools'));import artifact
    www=os.path.join(ROOT,'www');artifact.write(www,*artifact.pieces(page,www,'g','g-'))
    open(os.path.join(www,'version.txt'),'w',encoding='utf-8').write(BUILD+'\n');print('built www/index.html + www/g/',BUILD)
if not MASTER:subprocess.run([sys.executable,os.path.join(ROOT,'tools','csp.py')],check=True)   # Dec 28: the browser runs only this page's own scripts

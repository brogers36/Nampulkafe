"""The caves of Kuyfi Mapu, redrawn (Dec 19-20): every floor's layout lives in tools/kuyfi_cave_floors.py; this tool checks each
one by playing it (no dead ends, no traps, every door closes something, the miniboss cannot be walked around, every chest can be
opened) and writes src/kuycavedata.js, which src/kuycaves.js builds into the game's maps.

Legend of a floor's rows
  #  rock            .  floor          ,  floor with the cave's own detail      *  the cave's own rock or thing (solid)
  <  where you come in (x = 1; the tile at x = 0 on that row is the way out)    ^  where you arrive from below     >  the way down
  F  kütral          C  chest          P  piwke piece     k  key      L  locked door      e  wandering wekufü    M  the miniboss
  I  sign            H  talking stone  K  konew door      W  a carved wall of the old people
  1-4  the braziers / number stones of the floor's order puzzle (when the floor has 'pz')   E  the stone door they open
  1-9  the two ends of a thread (when the floor has no 'pz'): step on one, come out at the other
  B  block   O  plate   G  the gate the plates open        ~  deep water        i  ice (you slide)
  a  ash over embers: each tile can be stepped on once; step on every tile of the patch and its door opens
  D  a door that belongs to the nearest ash patch or echo stone
  w  flood water (walkable when drained)   l  floating log (walkable when flooded)   T  the lever that floods and drains
  f  flame (one jar of water puts it out)  j  a jar of water          v  a smoke vent (the floor has 'smoke')
  t  an arch whose words are true          x  an arch that lies (sends you back to the nearest b)        b  where a lying arch sends you
  s  an echo stone: says its words; touch p q r u (the stones with the meanings) in the opposite order
Usage: python3 tools/kuyfi_caves.py            (checks everything, writes the data)
       python3 tools/kuyfi_caves.py kd1 kd2    (checks and prints only those floors)"""
import os, sys, json, itertools
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from kuyfi_cave_floors import FLOORS, ORDER
OUT=os.path.join(os.path.dirname(HERE),'src','kuycavedata.js')
D4=[(0,-1),(0,1),(-1,0),(1,0)]
SOLID=set('#*~CIWFTvspqruBOH ')
class Bad(Exception): pass
def check(fid,sp):
    rows=sp['rows']; Hh=len(rows); Wd=len(rows[0]); err=[]
    for y,r in enumerate(rows):
        if len(r)!=Wd: raise Bad('row %d is %d wide, not %d'%(y,len(r),Wd))
    g=lambda x,y: rows[y][x] if 0<=x<Wd and 0<=y<Hh else '#'
    cells=lambda ch: [(x,y) for y in range(Hh) for x in range(Wd) if rows[y][x] in ch]
    pz=bool(sp.get('pz'))
    ent=cells('<'); up=cells('^'); dn=cells('>')
    if len(ent)!=1 or len(up)!=1 or len(dn)!=1: raise Bad('needs exactly one < ^ >')
    ent=ent[0]; up=up[0]; dn=dn[0]
    if ent[0]!=1 or g(0,ent[1])!='.': err.append('the way in must be at x=1 with an opening at x=0')
    if tuple(sp['entry'])!=ent: err.append('entry is %s, the game expects %s'%(ent,sp['entry']))
    if abs(up[0]-dn[0])+abs(up[1]-dn[1])!=1: err.append('^ must be next to >')
    for y in range(Hh):
        for x in range(Wd):
            if (x in (0,Wd-1) or y in (0,Hh-1)) and rows[y][x] not in '# ' and not (x==0 and y==ent[1]): err.append('open border at %d,%d'%(x,y))
    digs={}
    for y in range(Hh):
        for x in range(Wd):
            if rows[y][x].isdigit(): digs.setdefault(rows[y][x],[]).append((x,y))
    warp={}
    if pz:
        if sorted(digs)!=[str(i+1) for i in range(len(sp['pz']))] or any(len(v)!=1 for v in digs.values()): err.append('order puzzle digits do not match pz')
    else:
        for d,v in digs.items():
            if len(v)!=2: err.append('thread %s has %d ends'%(d,len(v)))
            else: warp[v[0]]=v[1]; warp[v[1]]=v[0]
    for name,ch in (('chests','C'),('signs','I'),('konew','K'),('stones','H')):
        if len(sp.get(name,[]))!=len(cells(ch)): err.append('%s: %d listed, %d on the map'%(name,len(sp.get(name,[])),len(cells(ch))))
    if len(cells('M'))!=1: err.append('one miniboss per floor')
    if len(cells('W'))!=(1 if sp.get('wall') else 0): err.append('carved wall count')
    # ash patches
    ash=cells('a'); comp={}; boards=[]
    for c in ash:
        if c in comp: continue
        st=[c]; comp[c]=len(boards); b=[]
        while st:
            q=st.pop(); b.append(q)
            for dx,dy in D4:
                n=(q[0]+dx,q[1]+dy)
                if g(*n)=='a' and n not in comp: comp[n]=len(boards); st.append(n)
        boards.append(b)
    spk=cells('s'); wst=cells('pqru'); doors=cells('D'); backs=cells('b')
    puzz=[('b',i,b) for i,b in enumerate(boards)]+[('e',i,[s]) for i,s in enumerate(spk)]
    downer={}
    for d in doors:
        if not puzz: err.append('D with no puzzle'); break
        best=min(puzz,key=lambda p:min(abs(d[0]-t[0])+abs(d[1]-t[1]) for t in p[2])); downer[d]=best[:2]
    for p in puzz:
        if not any(v==p[:2] for v in downer.values()): err.append('puzzle %s%d opens no door'%p[:2])
    sown={}
    for w in wst: sown.setdefault(min(range(len(spk)),key=lambda i:abs(w[0]-spk[i][0])+abs(w[1]-spk[i][1])),[]).append(w)
    if len(sp.get('echo',[]))!=len(spk): err.append('echo: %d listed, %d stones'%(len(sp.get('echo',[])),len(spk)))
    for i in range(len(spk)):
        got=sorted(g(*w) for w in sown.get(i,[])); want=list('pqru')[:len(sp['echo'][i])] if i<len(sp.get('echo',[])) else []
        if got!=want: err.append('echo %d: stones %s, words %d'%(i,got,len(want)))
    # arches: groups along a row
    ar=sorted(cells('tx'),key=lambda c:(c[1],c[0])); groups=[]
    for c in ar:
        if groups and groups[-1][-1][1]==c[1] and c[0]-groups[-1][-1][0]<=2: groups[-1].append(c)
        else: groups.append([c])
    for i,gp in enumerate(groups):
        if sum(g(*c)=='t' for c in gp)!=1: err.append('arch group %d needs exactly one true arch'%i)
    if len(sp.get('arch',[]))!=len(groups) or any(len(a)!=len(gp) for a,gp in zip(sp.get('arch',[]),groups)): err.append('arch claims do not match the arches')
    if groups and not backs: backs=[ent]
    backof={c:min(backs,key=lambda b:abs(b[0]-c[0])+abs(b[1]-c[1])) for c in ar}
    levers=cells('T')
    for t in levers:
        for dx,dy in D4:
            if g(t[0]+dx,t[1]+dy) in 'wl': err.append('lever at %s touches flood tiles'%(t,))
    if cells('v') and not sp.get('smoke'): err.append('vents without smoke')
    gates=cells('KLEGDfM'); stonesH=cells('H'); chests=cells('C'); picks=cells('Pkj')
    pztiles=[v[0] for k,v in sorted(digs.items())] if pz else []
    blocks=cells('B'); plates=cells('O')
    if len(blocks)!=len(plates): err.append('blocks and plates differ')
    def ham(b,starts):
        bs=set(b); n=len(bs)
        def dfs(c,seen):
            if len(seen)==n: return True
            for dx,dy in D4:
                q=(c[0]+dx,c[1]+dy)
                if q in bs and q not in seen:
                    seen.add(q)
                    if dfs(q,seen): return True
                    seen.discard(q)
            return False
        return any(dfs(s,{s}) for s in starts)
    def play(forbid=None):
        """returns (ok, opened, got) for the worst order of spending keys and jars; forbid = a gate that never opens"""
        results=[]
        def passable(c,w,op,solved):
            ch=g(*c)
            if ch in '.,<^>eb' or ch in 'Pkjitx': return True
            if ch.isdigit(): return not pz
            if ch=='a': return comp[c] in solved
            if ch=='w': return w==1
            if ch=='l': return w==0
            if ch in 'KLEGDfM': return c in op
            return False
        def moves(node,op,solved):
            x,y,w=node; out=[]
            for dx,dy in D4:
                c=(x+dx,y+dy)
                if not passable(c,w,op,solved): continue
                while g(*c)=='i':
                    n=(c[0]+dx,c[1]+dy)
                    if not passable(n,w,op,solved): break
                    c=n
                if c in warp: c=warp[c]
                elif g(*c)=='x': c=backof[c]
                out.append((c[0],c[1],w))
            for dx,dy in D4:
                if g(x+dx,y+dy)=='T': out.append((x,y,1-w)); break
            return out
        def reach(op,solved):
            st=[(ent[0],ent[1],0)]; seen=set(st); edges={}
            while st:
                n=st.pop(); edges[n]=moves(n,op,solved)
                for m in edges[n]:
                    if m not in seen: seen.add(m); st.append(m)
            # every place you can get to must be able to get back to the way in (both flood states of the entrance count)
            rev={}
            for a,bs in edges.items():
                for b in bs: rev.setdefault(b,[]).append(a)
            st=[n for n in seen if (n[0],n[1])==ent]; back=set(st)
            while st:
                n=st.pop()
                for m in rev.get(n,[]):
                    if m not in back: back.add(m); st.append(m)
            return seen, seen-back
        def adj(R,c): return any((c[0]+dx,c[1]+dy) in R for dx,dy in D4)
        def go(op,solved,got,keys,jars,depth=0):
            while True:
                seen,trap=reach(op,solved); R={(x,y) for x,y,w in seen}; ch=False
                if trap and forbid is None: results.append(('trap at %s'%sorted({(x,y) for x,y,w in trap})[:4],)); return
                for c in chests:
                    if c not in got and adj(R,c): got=got|{c}; ch=True
                for c in picks:
                    if c not in got and c in R:
                        got=got|{c}; ch=True
                        if g(*c)=='k': keys+=1
                        if g(*c)=='j': jars+=1
                for c in gates:
                    if c in op or c==forbid: continue
                    k=g(*c); ok=False
                    if k in 'KM': ok=adj(R,c)
                    elif k=='E': ok=(bool(pztiles) and all(adj(R,t) for t in pztiles)) if pz else (bool(stonesH) and all(adj(R,t) for t in stonesH))
                    elif k=='G': ok=bool(blocks) and all(adj(R,t) for t in blocks+plates)
                    elif k=='D':
                        kind,i=downer[c]
                        if kind=='e': ok=adj(R,spk[i]) and all(adj(R,w) for w in sown.get(i,[]))
                        else:
                            if i in solved: ok=True
                            else:
                                starts=[t for t in boards[i] if adj(R,t)]
                                if starts and ham(boards[i],starts): solved=solved|{i}; ok=True
                    if ok: op=op|{c}; ch=True
                if not ch: break
            spend=[c for c in gates if c not in op and c!=forbid and adj(R,c) and ((g(*c)=='L' and keys>0) or (g(*c)=='f' and jars>0))]
            if not spend: results.append((dn in R,op,got,R)); return
            for c in spend:
                go(op|{c},solved,got,keys-(g(*c)=='L'),jars-(g(*c)=='f'))
        go(frozenset(),frozenset(),frozenset(),0,0)
        return results
    res=play()
    allgot=set(chests)|set(picks)
    for r in res:
        if len(r)==1: err.append(r[0]); break
        ok,op,got,Rf=r
        if not ok: err.append('the way down cannot be reached (opened %d of %d gates)'%(len(op),len(gates))); break
        if got!=allgot: err.append('cannot get: %s'%sorted(allgot-got)); break
        if set(op)!=set(gates): err.append('never opens: %s'%sorted(set(gates)-set(op))); break
    if not err:
        for c in gates:
            r=play(forbid=c)
            if all(len(x)==4 and x[0] and x[2]==allgot for x in r): err.append('%s at %s closes nothing'%(g(*c),c))
        r=play(forbid=cells('M')[0])
        if any(len(x)==4 and x[0] for x in r): err.append('the miniboss can be walked around')
    if not err:
        Rf=res[0][3]
        for y in range(Hh):
            for x in range(Wd):
                ch=rows[y][x]; c=(x,y)
                if ch in '.,<^>ebPkjtxwl' or (ch.isdigit() and not pz) or ch=='a':
                    if ch=='a': continue
                    if c not in Rf and ch!='x': err.append('%s at %s cannot be reached'%(ch,c))
                elif ch in 'vIWFTspqruHCBO' or (ch.isdigit() and pz):
                    if not any((x+dx,y+dy) in Rf for dx,dy in D4): err.append('%s at %s cannot be touched'%(ch,c))
    return err
def main():
    only=sys.argv[1:]; bad=0; out={}
    for fid in ORDER:
        sp=FLOORS[fid]
        try: err=check(fid,sp)
        except Bad as e: err=[str(e)]
        if err: bad+=1
        if only and fid not in only:
            if err: print(fid,'BAD')
        else:
            print(fid,'%dx%d'%(len(sp['rows'][0]),len(sp['rows'])),'ok' if not err else 'BAD')
            for e in err: print('   ',e)
            if only:
                for y,r in enumerate(sp['rows']): print('%2d %s'%(y,r))
        out[fid]=sp
    if bad: print(bad,'floors with problems: nothing written'); return 1
    open(OUT,'w',encoding='utf-8').write('/* generated by tools/kuyfi_caves.py from tools/kuyfi_cave_floors.py: the caves, redrawn (Dec 20) */\nconst KC_SPEC='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\nconst KC_ORDER='+json.dumps(ORDER)+';\n')
    print('wrote',OUT)
if __name__=='__main__': sys.exit(main())

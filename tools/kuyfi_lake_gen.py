import random
W,H=32,13
base=[list(r) for r in """################################
#..............................#
#.############################.#
#.#iiiiiiiiiiiiiiiiiiiiiiii$i#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiii$iiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.##############ii############.#
#.................................#"""[:0].split('\n')] if False else None
rows="""################################
#..............................#
#.############################.#
#.#iiiiiiiiiiiiiiiiiiiiiiii$i#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiii$iiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiiiiii#.#
#.##############ii############.#
#..............................#
#################..#############""".split('\n')
D=[(0,-1),(0,1),(-1,0),(1,0)]
def analyse(G):
  blk=lambda x,y: G[y][x] in '#$'
  def slide(x,y,dx,dy):
    nx,ny=x+dx,y+dy
    if blk(nx,ny):return None
    x,y=nx,ny
    while G[y][x]=='i':
      nx,ny=x+dx,y+dy
      if blk(nx,ny):break
      x,y=nx,ny
    return (x,y)
  start=slide(16,11,0,-1),slide(17,11,0,-1)
  dist={};q=[]
  for s in start:
    if s and s not in dist:dist[s]=1;q.append(s)
  adj={}
  i=0
  while i<len(q):
    a=q[i];i+=1
    if G[a[1]][a[0]]!='i':continue
    adj[a]=[]
    for dx,dy in D:
      n=slide(a[0],a[1],dx,dy)
      if n:adj[a].append(n)
      if n and n not in dist:dist[n]=dist[a]+1;q.append(n)
  ice=[s for s in dist if G[s[1]][s[0]]=='i']
  # traps: ice stop with no path to non-ice
  exits={s for s in dist if G[s[1]][s[0]]!='i'}
  if not exits:return None
  rev={}
  for a,ns in adj.items():
    for n in ns:rev.setdefault(n,[]).append(a)
  ok=set(exits);st=list(exits)
  while st:
    n=st.pop()
    for a in rev.get(n,[]):
      if a not in ok:ok.add(a);st.append(a)
  if any(s not in ok for s in ice):return None
  res=[]
  for c in [(27,3),(19,5)]:
    ds=[dist[(c[0]+dx,c[1]+dy)] for dx,dy in D if (c[0]+dx,c[1]+dy) in dist and G[c[1]+dy][c[0]+dx]=='i']
    if not ds:return None
    res.append(min(ds))
  return res,len(ice)
best=None
random.seed(7)
cells=[(x,y) for y in range(3,10) for x in range(3,29) if rows[y][x]=='i' and not (x in(16,17) and y==9)]
for it in range(60000):
  G=[list(r) for r in rows]
  n=random.randint(9,13)
  for x,y in random.sample(cells,n):G[y][x]='#'
  r=analyse(G)
  if not r:continue
  (d1,d2),nice=r
  sc=-abs(d1-5)-abs(d2-6)+nice*.05
  if min(d1,d2)>=3 and max(d1,d2)<=7 and (best is None or sc>best[0]):best=(sc,d1,d2,nice,[''.join(g) for g in G])
print(best[:4]);print('\n'.join(best[4]))

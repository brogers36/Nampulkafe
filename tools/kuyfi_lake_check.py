rows="""################################
#..............................#
#.############################.#
#.#ii#iiiiiiiii#iiiiii#iiiiXi#.#
#.#iiiiiiiiiiiiiiii#i#iiiiiii#.#
#.#iiiiiiiiiiiiii#iXiiiiiiiii#.#
#.#i#iiiiiiiiiiiiiiiiiiiiiiii#.#
#.#iiii#iiiiiiiiiiiiiiiiiiiii#.#
#.#iiiiiiiiiiiiiiiiiiiiiii#ii#.#
#.#iiiiiiiiiiiiiiiii#iiiiiii##.#
#.##############ii############.#
#..............................#
#################..#############""".split('\n')
import itertools
for opened in itertools.product([0,1],repeat=2):
  G=[list(r) for r in rows]
  for o,(x,y) in zip(opened,[(27,3),(19,5)]):G[y][x]='.' if o else '$'
  blk=lambda x,y:G[y][x] in '#$'
  D=[(0,-1),(0,1),(-1,0),(1,0)]
  def slide(x,y,dx,dy):
    nx,ny=x+dx,y+dy
    if blk(nx,ny):return None
    x,y=nx,ny
    while G[y][x]=='i':
      nx,ny=x+dx,y+dy
      if blk(nx,ny):break
      x,y=nx,ny
    return (x,y)
  isexit=lambda s:s[1]>=11
  start=[s for s in (slide(16,11,0,-1),slide(17,11,0,-1)) if s]
  seen=set(start);st=list(start);adj={}
  while st:
    a=st.pop()
    if isexit(a):continue
    adj[a]=[n for dx,dy in D for n in [slide(a[0],a[1],dx,dy)] if n]
    for n in adj[a]:
      if n not in seen:seen.add(n);st.append(n)
  rev={}
  for a,ns in adj.items():
    for n in ns:rev.setdefault(n,[]).append(a)
  ok={s for s in seen if isexit(s)};q=list(ok)
  while q:
    n=q.pop()
    for a in rev.get(n,[]):
      if a not in ok:ok.add(a);q.append(a)
  print(opened,'traps',[s for s in seen if s not in ok])

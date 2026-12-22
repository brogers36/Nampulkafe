"""Pukem's own overworld maps for Kuyfi Mapu (the dungeon floors reuse Game 1's proven puzzle grids).
Run: python3 tools/kuyfi_maps.py  -> src/kuyrows.js"""
import json, os, random
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','kuyrows.js')
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','maprows.js'),encoding='utf-8').read()
G1=json.loads(src[len('const MAPROWS='):-2])
M={}
class Grid:
    def __init__(s,w,h,fill='.'):s.w,s.h=w,h;s.g=[[fill]*w for _ in range(h)]
    def border(s,ch='T'):
        for x in range(s.w):s.g[0][x]=s.g[s.h-1][x]=ch
        for y in range(s.h):s.g[y][0]=s.g[y][s.w-1]=ch
    def put(s,x,y,ch):
        if 0<=x<s.w and 0<=y<s.h:s.g[y][x]=ch
    def rect(s,x0,y0,x1,y1,ch):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):s.put(x,y,ch)
    def hline(s,y,x0,x1,ch):s.rect(x0,y,x1,y,ch)
    def vline(s,x,y0,y1,ch):s.rect(x,y0,x,y1,ch)
    def ruka(s,x,y):s.rect(x,y,x+2,y+1,'R')       # door at (x+1, y+1)
    def scatter(s,ch,n,seed,box=None,on='.'):
        r=random.Random(seed);x0,y0,x1,y1=box or (1,1,s.w-2,s.h-2);k=0;tries=0
        while k<n and tries<2000:
            tries+=1;x,y=r.randint(x0,x1),r.randint(y0,y1)
            if s.g[y][x]==on:s.g[y][x]=ch;k+=1
    def rows(s):return [''.join(r) for r in s.g]

# ---- Pukem lof: 34x15. exits: west (row 8) -> fog road, north (cols 16-17) -> snow forest, east (row 8) -> frozen wetland
g=Grid(34,15);g.border()
g.hline(8,0,33,'=')                      # the road through the lof
g.vline(16,1,7,'=');g.vline(17,1,7,'=');g.put(16,0,'.');g.put(17,0,'.')   # path north
g.ruka(2,2)                              # Liwen's ruka, door (3,3)
g.ruka(8,2)                              # the kimche kuku's ruka, door (9,3)
g.ruka(24,2)                             # the lonko's ruka (no door used)
g.ruka(26,10)                            # the empty ruka, door (27,11)
g.ruka(3,10)                             # a family ruka
g.ruka(14,10)                            # the storyteller's ruka, door (15,11)
g.ruka(20,2)                             # the herbalist's ruka, door (21,3)
g.put(14,5,'F')                          # the kütral of the lof
g.put(6,3,'Z')                           # a loom by Liwen's ruka
g.put(21,9,'U')                          # a cooking pot
g.rect(29,12,32,13,'T');g.rect(1,12,1,13,'T')
g.put(12,11,'#');g.put(31,4,'#')
g.hline(13,21,26,'#');g.put(21,12,'#');g.put(26,12,'#')   # the sheep pen: a low stone wall, open at the top
g.scatter('"',8,11,(1,9,33,13))
g.put(27,12,'.');g.put(15,11,'R');g.put(21,3,'R')
g.rect(19,5,30,7,'Y')                    # the palin cancha
g.ruka(2,6)                              # a family ruka, door (3,7)
g.ruka(18,11)                            # the palin players' ruka, door (19,12)
g.ruka(30,9)                             # the trader's ruka, door (31,10)
g.put(31,4,'.')
g.vline(17,9,13,'=');g.put(17,14,'.')    # south, to the snowy plain (lelfün)
M['k_lof']=g.rows()

# ---- Pire mawida, the snow forest: 32x15. exits: south (cols 16-17) -> lof, east (row 7) -> the hill
g=Grid(32,15);g.border()
g.vline(16,8,14,'=');g.vline(17,8,14,'=');g.put(16,14,'.');g.put(17,14,'.')
g.hline(7,16,31,'=');g.put(31,7,'=')
for (x,y,w,h) in [(2,2,4,3),(9,1,3,4),(20,2,5,2),(3,9,5,3),(10,10,4,3),(21,10,6,3),(24,4,2,2)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.rect(26,1,30,4,'#');g.rect(27,2,29,3,'.');g.put(28,4,'K');g.put(28,2,'C')     # a riddle door guards a nook
g.put(4,6,'C');g.put(13,6,'M');g.put(8,13,'M');g.put(29,12,'m')
g.scatter('"',10,21)
M['k_mawida']=g.rows()

# ---- Pukem menoko, the frozen wetland: 32x13. exits: west (row 6) -> lof, north (cols 26-27) -> the hill
g=Grid(32,13);g.border()
g.hline(6,0,20,'=');g.put(0,6,'=')
g.vline(26,0,6,'=');g.vline(27,0,6,'=');g.hline(6,20,27,'=')
for (x,y,w,h) in [(3,1,6,3),(11,8,7,3),(22,9,6,2),(2,9,4,2)]:g.rect(x,y,x+w-1,y+h-1,'~')
g.rect(13,1,19,4,'#');g.rect(14,2,18,3,'.');g.put(16,4,'E');g.put(16,2,'C')     # a stone door, opened by the -ke- stone
g.put(12,5,'H')
g.scatter('"',14,31)
g.put(29,10,'g');g.put(7,11,'M')
M['k_menoko']=g.rows()

# ---- Winkul, the hill: 32x15. exits: west (row 7) -> snow forest, south (cols 26-27) -> wetland
g=Grid(32,15);g.border()
g.hline(7,0,26,'=');g.put(0,7,'=')
g.vline(26,7,14,'=');g.vline(27,7,14,'=');g.put(26,14,'.');g.put(27,14,'.')
g.rect(8,1,23,3,'#');g.rect(10,2,21,2,'.')        # the ridge
g.put(15,5,'F')                                   # a kütral at the top: rest and save
g.put(11,2,'C');g.put(20,2,'p')
for (x,y,w,h) in [(2,10,4,3),(10,10,5,3),(18,11,4,2),(29,2,2,3)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.rect(10,2,10,2,'.');g.put(15,3,'.');g.put(16,3,'.')   # a gap in the ridge, up to the chest walk
g.scatter('"',10,41)
g.put(4,0,'.');g.put(5,0,'.');g.vline(4,1,6,'=');g.vline(5,1,6,'=')   # north, to the frozen lake
M['k_winkul']=g.rows()

# ---- Pire lafken, the frozen lake: 32x13. exit: south (cols 17-18) -> the hill. Ice ('i') slides until something stops you.
g=Grid(32,13);g.border()
g.put(17,12,'.');g.put(18,12,'.')
g.rect(2,2,29,10,'~');g.rect(3,3,28,9,'i')
g.put(16,10,'i');g.put(17,10,'i')                      # the only way onto the ice, from the south shore
for (x,y) in [(8,4),(21,4),(18,5),(5,6),(15,6),(20,6),(26,7),(10,8),(22,8),(12,3),(25,9)]:g.put(x,y,'#')
g.put(19,5,'C')                                        # the kullkull, in a pocket of rocks
g.put(27,3,'C')                                        # a second prize, out on the far ice
g.put(6,11,'F');g.scatter('"',6,51,(1,11,30,11))
M['k_lafken']=g.rows()
# verify the sliding puzzle: every chest must be reachable from the shore, and not in one slide
def slides(rows,start):
    W,H=len(rows[0]),len(rows);walk=set('.i"=')
    seen={start:0};q=[start]
    while q:
        x,y=q.pop(0)
        for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:
            nx,ny=x+dx,y+dy
            if not(0<=nx<W and 0<=ny<H) or rows[ny][nx] not in walk:continue
            while rows[ny][nx]=='i':
                tx,ty=nx+dx,ny+dy
                if 0<=tx<W and 0<=ty<H and rows[ty][tx] in walk:nx,ny=tx,ty
                else:break
            if (nx,ny) not in seen:seen[(nx,ny)]=seen[(x,y)]+1;q.append((nx,ny))
    return seen
_r=M['k_lafken'];_s=slides(_r,(17,11))
for cy,row in enumerate(_r):
    for cx,ch in enumerate(row):
        if ch=='C':
            adj=[_s.get((cx+dx,cy+dy)) for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)] if _s.get((cx+dx,cy+dy)) is not None]
            assert adj,'chest unreachable at %d,%d'%(cx,cy)
            print('k_lafken chest',cx,cy,'moves',min(adj))

# ---- Pire lelfün, the snowy plain: 32x13. exits: north (cols 16-17) -> lof, east (row 6) -> the cliff (lil)
g=Grid(32,13);g.border()
g.put(16,0,'.');g.put(17,0,'.');g.vline(16,1,5,'=');g.vline(17,1,5,'=');g.hline(6,16,31,'=')
for (x,y,w,h) in [(9,1,4,2),(20,1,3,3),(2,6,3,2),(12,10,4,2),(28,9,2,2),(6,4,2,2)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.rect(2,1,6,4,'#');g.rect(3,2,5,3,'.');g.put(4,4,'E');g.put(4,2,'C')        # the circle's door: a nook with a prize
g.put(6,9,'N');g.put(8,10,'N');g.put(10,9,'N');g.put(8,8,'I')                 # the stone circle, three stones and a carved stone
g.rect(24,8,28,11,'#');g.rect(25,9,27,10,'.');g.put(26,11,'K');g.put(26,9,'C')  # a riddle door guards a second nook
g.put(14,4,'F')                                                                # a kütral: rest and save
for (x,y) in [(20,3),(23,2),(27,3)]:g.put(x,y,'x')                             # the fox's tracks
g.put(12,3,'y');g.put(20,10,'y');g.put(3,11,'M')                               # firewood, and a michay bush for the dyer
g.scatter('"',12,61)
g.put(29,2,'"')                                                                # where the tracks end: dig here
M['k_lelfun']=g.rows()
# ---- Lil, the cliff: 24x11. exit: west (row 5) -> the plain. Two stones on two plates lift the gate.
g=Grid(24,11);g.border()
g.hline(5,0,14,'.');g.put(0,5,'=')
g.rect(1,1,13,9,'.');g.rect(1,1,3,2,'#');g.rect(11,1,13,1,'#');g.rect(1,9,4,9,'#');g.rect(12,9,13,9,'#')
g.rect(15,1,22,9,'#');g.rect(16,2,21,8,'.');g.put(15,5,'G')                  # the walled nook behind the gate
g.put(6,3,'B');g.put(6,7,'B');g.put(10,3,'O');g.put(10,7,'O')
g.put(20,3,'C');g.put(20,7,'C');g.put(18,2,'I')
g.scatter('"',5,71,(1,1,13,9))
for (x,y) in [(7,3),(8,3),(9,3),(7,7),(8,7),(9,7),(5,3),(5,7),(4,3),(4,7)]:g.put(x,y,'.')   # the blocks' lanes stay clear
M['k_lil']=g.rows()

# ---- the Kolokolo's burrow: three new floors and the den
def dg(w,h):
    g=Grid(w,h,'%');return g
# floor 1: braziers in season order open the stone door; a key opens a side closet
g=dg(22,11)
g.rect(1,1,6,9,'_');g.hline(5,0,9,'_')                    # entry room + corridor (enter from the west, row 5)
g.rect(10,1,17,9,'_')                                     # brazier hall
g.rect(19,1,20,9,'_');g.put(18,5,'E')                     # behind the stone door: the stairs
g.rect(8,8,8,9,'_');g.put(8,7,'L');g.put(8,6,'_')         # locked closet under the corridor
g.put(1,1,'F');g.put(3,8,'k');g.put(8,9,'C');g.put(20,1,'C');g.put(20,9,'S')
g.put(11,2,'J');g.put(14,2,'J');g.put(17,2,'J');g.put(13,8,'I')
M['kd1']=g.rows()
# floor 2: push the two stone blocks onto the plates to lift the gate; the -yu- stone opens the last door
g=dg(22,11)
g.rect(1,1,9,9,'_');g.hline(5,0,1,'_')                    # block room (enter from the west, row 5)
g.put(3,3,'B');g.put(7,3,'B');g.put(3,7,'O');g.put(7,7,'O')
g.put(10,5,'G');g.rect(11,1,17,9,'_')                     # the gate, then the guard room
g.put(13,2,'C');g.put(16,8,'K')
g.put(14,5,'H');g.put(18,5,'E');g.rect(19,1,20,9,'_');g.put(20,9,'S');g.put(19,1,'C')
g.rect(15,9,17,9,'%');g.put(16,9,'C');g.put(16,8,'K')   # a riddle door guards a nook
M['kd2']=g.rows()
# floor 3: touch the season stones in order; the last guards wait at the bottom
g=dg(22,9)
g.rect(1,1,20,7,'_');g.hline(4,0,1,'_')
g.vline(7,1,5,'%');g.vline(14,3,7,'%')                    # two partitions make a winding hall
g.put(3,2,'N');g.put(10,6,'N');g.put(17,2,'N')
g.rect(18,5,20,7,'_');g.put(18,4,'E');g.rect(18,4,18,4,'E');g.put(19,4,'%');g.put(20,4,'%')
g.put(20,7,'S');g.put(1,7,'F');g.put(11,1,'C')
M['kd3']=g.rows()
den=[list(r) for r in G1['ngen']]
for y,r in enumerate(den):
    for x,c in enumerate(r):
        if c=='~':den[y][x]='%'
        elif c=='.':den[y][x]='_'
        elif c=='A':den[y][x]='_'
M['kd_den']=[''.join(r) for r in den]
M['k_ruka1']=G1['l_ruka1'];M['k_ruka3']=G1['l_trawun']
r2=[list(r) for r in G1['l_ruka2']]
r2[3][7]='S'   # a hole in the floor: down into the Kolokolo's burrow
M['k_ruka2']=[''.join(r) for r in r2]

# ============================================================
# PUKEM, SECOND ARC: the winter road upriver, the pass, the dark forest, the upper lof and the Ash's cave
# ============================================================
# ---- Pire rüpü, the winter road: 34x14. exits: west (row 6) -> the frozen wetland, east (row 6) -> the pass
g=Grid(34,14);g.border()
g.hline(6,0,33,'=')
g.rect(1,9,32,10,'~');g.put(15,9,'i');g.put(15,10,'i')                        # the frozen river, crossed on one ice bridge
g.hline(8,1,32,'.');g.hline(11,1,32,'.');g.hline(12,1,32,'.')
for (x,y,w,h) in [(2,1,4,3),(12,1,3,4),(20,4,3,2),(28,1,4,2),(6,4,2,2)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.rect(23,1,27,3,'#');g.rect(24,2,26,2,'.');g.put(25,3,'K');g.put(25,2,'C')    # a riddle door guards a nook on the north bank
g.put(9,4,'I')                                                                  # the trader's dropped sack
g.put(5,12,'I')                                                                 # the first fog stone, on the south bank
g.put(29,12,'C');g.put(27,12,'#');g.put(28,12,'#');g.put(28,11,'#');g.put(30,11,'#');g.put(30,12,'#')   # a chest walled on the south bank, reached from above
g.put(29,11,'.');g.put(29,9,'i');g.put(29,10,'i')                                 # a second, narrower ice crossing straight to it
g.put(18,3,'y');g.put(10,12,'y')                                                # firewood for the cold hearths
g.put(21,12,'"');g.scatter('"',10,81,(1,1,32,5));g.scatter('"',6,82,(1,11,32,12))
M['k_rupu2']=g.rows()
# ---- Wechun, the pass: 32x15. exits: west (row 7) -> the road, north (cols 16-17) -> the dark forest, east (row 7) -> the upper lof (behind the gate)
g=Grid(32,15);g.border()
g.hline(7,0,31,'=')
g.vline(16,1,6,'=');g.vline(17,1,6,'=');g.put(16,0,'.');g.put(17,0,'.')
g.rect(19,5,19,9,'#');g.put(19,7,'G')                                           # the slide of stones that closed the pass; two slabs lift it
g.rect(8,2,15,4,'.');g.put(10,3,'B');g.put(14,3,'O')                            # north shelf: a block and its plate
g.rect(8,10,15,12,'.');g.put(10,11,'B');g.put(14,11,'O')                        # south shelf
for (x,y) in [(9,3),(11,3),(12,3),(13,3),(9,11),(11,11),(12,11),(13,11)]:g.put(x,y,'.')
g.rect(2,1,6,2,'.');g.rect(2,3,6,3,'#');g.put(4,3,'.');g.put(3,1,'"');g.put(5,1,'"')   # the fog ledge at the top: the secret wekufü wakes here
g.put(4,5,'I')                                                                  # the second fog stone
g.put(6,10,'F')                                                                 # a kütral: rest and save
g.rect(21,1,30,5,'~');g.rect(22,2,29,4,'i');g.put(22,5,'i');g.put(22,6,'.')     # a frozen pool: slide to the chest
for (x,y) in [(25,2),(27,4),(24,4)]:g.put(x,y,'#')
g.put(29,2,'C')
g.rect(22,9,29,13,'T');g.rect(24,10,27,12,'.');g.put(22,11,'.');g.put(23,11,'.');g.put(25,11,'C');g.put(24,10,'y')   # a grove behind the gate, with a chest and firewood
g.rect(2,10,4,13,'T');g.rect(27,1,27,1,'~')
g.scatter('"',8,91,(1,1,15,13))
for (x,y) in [(8,3),(9,3),(11,3),(12,3),(13,3),(8,11),(9,11),(11,11),(12,11),(13,11)]:g.put(x,y,'.')   # the blocks' lanes stay clear
M['k_wechun']=g.rows()
M['k_wechun']=[r[:19]+'#'+r[20:] if y in (1,2,3,4,10,11,12,13) else r for y,r in enumerate(M['k_wechun'])]   # Dec 18 playtest: the slide wall runs the whole height, so the pass can't be walked around
_r=M['k_wechun'];_s=slides(_r,(22,6))
assert any(_s.get((29+dx,2+dy)) is not None for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]),'pass chest unreachable'
# ---- Kurü mawida, the dark forest: 30x13. exit: south (cols 16-17) -> the pass
g=Grid(30,13,'T');g.border()
g.rect(14,1,19,11,'.');g.put(16,12,'.');g.put(17,12,'.')                        # the main clearing, in from the south
g.rect(2,2,13,4,'.');g.rect(2,5,5,10,'.');g.rect(6,8,13,10,'.');g.rect(20,6,27,10,'.');g.rect(20,2,22,5,'.')
g.rect(23,1,28,4,'#');g.rect(24,2,27,3,'.');g.put(25,4,'K');g.put(25,5,'.');g.put(25,2,'C');g.put(26,2,'C')   # the hidden grove behind a riddle door
g.put(5,9,'M')                                                                  # the külon of the dark forest
g.put(12,3,'I')                                                                 # the third fog stone
g.put(26,9,'y');g.put(3,4,'m')
g.put(8,3,'T');g.put(9,9,'T');g.put(23,8,'T');g.put(16,5,'T');g.put(17,8,'T')
g.scatter('"',10,101,(1,1,28,11))
M['k_kmawida']=g.rows()
# ---- Wente lof, the upper lof: 34x15. exit: west (row 7) -> the pass
g=Grid(34,15);g.border()
g.hline(7,0,20,'=');g.rect(20,5,30,9,'.')
g.ruka(4,2);g.ruka(14,2);g.ruka(24,2);g.ruka(4,10);g.ruka(26,10)                # weaver, lonko, old woman, a family, the burnt ruka (doors at x+1,y+1)
g.put(5,3,'R');g.put(15,3,'R');g.put(25,3,'R');g.put(5,11,'R');g.put(27,11,'R')
g.put(7,3,'Z');g.put(21,10,'U')
g.put(9,7,'h');g.put(19,6,'h');g.put(29,7,'h')                                  # three cold hearths
g.rect(29,12,32,13,'T');g.rect(1,12,2,13,'T');g.rect(18,12,22,13,'T')
g.rect(30,1,32,3,'T');g.put(31,2,'C');g.put(31,3,'.');g.put(31,4,'.')           # a chest in the trees, reached by a gap from below
g.put(12,11,'#');g.put(22,1,'#');g.put(8,13,'"')
g.scatter('"',9,111,(1,9,33,13));g.scatter('"',4,112,(1,1,29,5))
g.put(27,12,'.');g.put(5,12,'.')
M['k_wlof']=g.rows()
# ---- the Ash's cave under the burnt ruka: two floors and the den
# floor 1: the day's three fires, lit in order (puliwen, rangiantü, pun), open the stone door
g=dg(22,11)
g.rect(1,1,6,9,'_');g.hline(5,0,9,'_')
g.rect(10,1,17,9,'_')
g.rect(19,1,20,9,'_');g.put(18,5,'E')
g.put(1,1,'F');g.put(20,1,'C');g.put(20,9,'S');g.put(3,8,'C')
g.put(11,2,'J');g.put(14,2,'J');g.put(17,2,'J');g.put(13,8,'I')
g.rect(10,9,12,9,'%');g.put(11,9,'C');g.put(11,8,'K')                            # a riddle door guards a nook
M['kt1']=g.rows()
# floor 2: the -ke- stone of the habits opens the last door; two blocks hold a gate
g=dg(22,11)
g.rect(1,1,9,9,'_');g.hline(5,0,1,'_')
g.put(3,3,'B');g.put(7,3,'B');g.put(3,7,'O');g.put(7,7,'O')
g.put(10,5,'G');g.rect(11,1,17,9,'_')
g.put(13,2,'C');g.put(14,5,'H');g.put(18,5,'E');g.rect(19,1,20,9,'_');g.put(20,9,'S');g.put(19,1,'C')
g.put(16,8,'I')
M['kt2']=g.rows()
M['kt_den']=M['kd_den']
M['k_bruka']=M['k_ruka2']
M['k_wruka1']=G1['l_ruka1'];M['k_wruka2']=G1['l_trawun'];M['k_wruka3']=G1['l_trawun'];M['k_wruka4']=G1['l_ruka1']
# ============================================================
# PEWÜN, FIRST ARC (Dec 11): the fields, the river in flood, the wet forest, Mangiñ's flooded cave; and the time before
# ============================================================
_lel=[list(r) for r in M['k_lelfun']];_lel[12][16]='.';_lel[12][17]='.';_lel[8][26]='K';_lel[11][26]='#'   # Dec 18 playtest: the konew moves to the top wall of the pen, where it can be faced
M['k_lelfun']=[''.join(r) for r in _lel]   # spring opens a way south
# ---- Ketrawe, the fields: 34x15. exits: north (cols 16-17) -> the plain, east (row 7) -> the river, south (cols 16-17) -> the wet forest
g=Grid(34,15);g.border()
g.vline(16,0,14,'=');g.vline(17,0,14,'=');g.hline(7,17,33,'=')
g.ruka(3,2);g.ruka(10,2)                                                       # the farmer family's ruka (door 4,3) and Antünao's (door 11,3)
g.rect(20,9,31,12,',');g.rect(2,9,12,12,',')                                    # ploughed furrows
g.rect(25,1,28,3,'T');g.rect(1,6,3,7,'T');g.rect(13,11,14,13,'T')
g.put(8,5,'F');g.put(13,5,'I');g.put(29,5,'I');g.put(6,3,'Z')                  # the fire; the first mud eye; the weather stone of the fields
g.scatter('"',14,91,(1,1,32,13));g.put(16,14,'.');g.put(17,14,'.')
M['kv_kellu']=g.rows()
# ---- Füta leufü, the river in flood: 34x14; and the same river at low water. exit: west (row 7) -> the fields
def river(low):
    g=Grid(34,14);g.border()
    g.rect(1,1,4,12,'.');g.rect(5,1,32,2,'.')                                   # the west bank and the high road
    g.rect(5,3,32,12,'~')
    if low:
        g.rect(5,3,32,5,'.');g.rect(5,8,32,12,'.');g.rect(5,6,32,7,'~')         # the water falls to one channel
        for x in (10,11,22,23):g.put(x,6,'.');g.put(x,7,'.')                     # two fords
        g.put(20,11,'S')                                                        # a mouth in the riverbed: Mangiñ's cave
        g.put(24,10,'x')                                                        # the seed bag on a sandbank
        g.rect(29,9,32,12,'T');g.rect(30,10,31,11,'.');g.put(31,11,'C');g.put(29,11,'.')   # a chest behind the alders, reached from the riverbed
    g.rect(15,6,17,8,'.') if low else g.rect(16,7,16,7,'.')                     # the islet (where the ox waits)
    g.put(2,2,'I')                                                              # the rain stone on the west bank
    g.put(30,1,'I')                                                             # the second mud eye, on the high road
    g.hline(7,0,0,'=');g.put(0,7,'=')
    g.scatter('"',8,93,(1,1,4,12))
    return g.rows()
M['kv_leufu']=river(False);M['kv_leufu_low']=river(True)
# ---- Mawün mawida, the wet forest: 32x13. exit: north (cols 16-17) -> the fields
g=Grid(32,13);g.border()
g.vline(16,0,6,'=');g.vline(17,0,6,'=')
for (x,y,w,h) in [(2,1,5,3),(9,2,4,3),(20,1,4,2),(3,8,4,3),(11,8,5,3),(22,8,3,2)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.rect(25,1,29,4,'#');g.rect(26,2,28,3,'.');g.put(27,4,'K');g.put(27,2,'C')      # a riddle door guards a nook
g.rect(4,4,8,6,',')                                                             # the mud pit (Fütra kuchifilu sleeps under it)
g.put(19,9,'I');g.put(28,10,'m');g.put(13,6,'M')
g.scatter('"',16,95,(1,1,30,11))
M['kv_mawida']=g.rows()
# ---- Mangiñ's flooded cave: one floor and the den
g=dg(22,11)
g.rect(1,1,8,9,'_');g.hline(5,0,13,'_');g.rect(11,1,17,9,'_');g.rect(19,1,20,9,'_')
g.put(14,5,'H');g.put(18,5,'E');g.put(20,9,'S');g.put(20,1,'C');g.put(2,2,'C');g.put(1,8,'F')
g.rect(12,2,13,3,'~');g.rect(15,7,16,8,'~');g.rect(3,6,5,7,'~')
M['kv1']=g.rows()
M['kv_den']=M['kd_den'];M['kv_ruka1']=G1['l_ruka1'];M['kv_ruka2']=G1['l_trawun']
# ---- Kuyfi kuyfi: the lof by the river, long before (the woman of the first oath): 32x14, and her ruka
g=Grid(32,14);g.border()
g.rect(1,11,30,12,'~');g.rect(1,10,30,10,'.')
g.ruka(4,3);g.ruka(13,2);g.ruka(23,3)                                           # her ruka (door 5,4), the elder's, a neighbour's
g.put(15,6,'F');g.put(28,2,'I');g.put(8,4,'Z');g.put(20,9,'U')
g.rect(28,5,30,7,'T');g.rect(1,1,2,2,'T')
g.scatter('"',12,97,(1,1,30,9))
M['kz_lof']=g.rows();M['kz_ruka']=G1['l_ruka1']

# ============================================================
# PEWÜN II, WALÜNG I-II, RIMÜ I-II (Dec 12): the trafkintu; the harvest; the veranada; the epew evenings; the storm front
# ============================================================
_k=[list(r) for r in M['kv_kellu']]
for x in range(0,4):_k[7][x]='='
M['kv_kellu']=[''.join(r) for r in _k]                                          # the fields open west, to the trafkintu ground
def dfloor(seed):                                                               # one dungeon floor in the shape of Mangiñ's cave
    g=dg(22,11)
    g.rect(1,1,8,9,'_');g.hline(5,0,13,'_');g.rect(11,1,17,9,'_');g.rect(19,1,20,9,'_')
    g.put(14,5,'H');g.put(18,5,'E');g.put(20,9,'S');g.put(20,1,'C');g.put(2,2,'C');g.put(1,8,'F')
    r=random.Random(seed)
    for (x0,y0) in [(12,2),(15,7),(3,6)]:g.rect(x0,y0,x0+1,y0+1,'%' if r.random()<.5 else '_')
    return g.rows()
# ---- Trafkintuwe, the trafkintu ground: 34x15. exits: east (row 7) -> the fields, west (row 7) -> the coast
g=Grid(34,15);g.border()
g.hline(7,0,33,'=')
g.ruka(4,2);g.ruka(24,2);g.ruka(10,10)                                         # stalls; Koylatufe's tent (door 25,3); a ruka of the mountain people (door 11,11)
g.put(16,4,'F');g.put(30,12,'I');g.put(20,11,'I');g.put(2,12,'C')
g.rect(1,1,2,3,'T');g.rect(30,1,32,3,'T');g.rect(27,10,28,12,'T')
g.scatter('"',10,101,(1,1,32,13))
M['kf_traf']=g.rows()
# ---- Lafken mapu, the coast: 34x14. exit: east (row 7) -> the trafkintu ground
g=Grid(34,14);g.border()
g.rect(1,1,6,12,'~');g.rect(7,1,7,12,'.')
g.hline(7,8,33,'=')
g.rect(9,9,15,12,',')                                                           # the salt pans
g.rect(25,1,31,4,'#');g.rect(26,2,28,3,'.');g.put(27,4,'K');g.put(27,2,'C')      # a riddle door guards a nook in the cliff
g.put(10,2,'I');g.put(18,11,'I');g.rect(29,9,32,12,'T');g.rect(30,10,31,11,'.');g.put(31,11,'C');g.put(29,11,'.')
g.scatter('"',6,103,(8,1,32,12))
M['kf_lafken']=g.rows()
M['kf1']=dfloor(105);M['kf_den']=M['kd_den']
# ---- Walüng: the wheat fields (34x15; north -> the wet forest, east -> the dry plain) and Nawel's family ruka
g=Grid(34,15);g.border()
g.vline(16,0,7,'=');g.vline(17,0,7,'=');g.hline(7,17,33,'=')
g.rect(2,8,14,13,',');g.rect(20,9,31,13,',')                                     # ripe wheat
g.ruka(3,2);g.put(10,4,'F');g.put(24,3,'I');g.put(8,10,'I');g.put(28,11,'I')       # Nawel's family ruka (door 4,3); the threshing fire; three burning patches
g.rect(26,1,28,3,'T');g.rect(11,1,13,2,'T')
g.scatter('"',8,107,(1,1,32,7))
M['kw_kellu']=g.rows()
# the dry plain: 34x14. exit west (row 7) -> the wheat; the burnt hollow (stairs) where Lüpümfe sleeps
g=Grid(34,14);g.border()
g.hline(7,0,20,'=')
g.rect(22,4,30,10,',');g.put(26,9,'S')
g.rect(2,1,6,3,'#');g.rect(3,2,5,2,'.');g.put(4,3,'K');g.put(4,2,'C')             # a riddle door in the rocks
g.put(12,2,'I');g.put(31,12,'C');g.rect(8,10,10,12,'T')
g.scatter('"',10,109,(1,1,32,12))
M['kw_pampa']=g.rows()
M['kw1']=dfloor(111);M['kw_den']=M['kd_den'];M['kw_ruka']=G1['l_ruka1']
# the veranada under the pewen: 34x15. exit south (cols 16-17) -> the dry plain's north... reached from the plain's east (row 7)
g=Grid(34,15);g.border()
g.hline(7,0,8,'=');g.vline(8,7,13,'=')
for (x,y,w,h) in [(2,1,4,3),(12,2,3,3),(22,1,5,2),(27,8,4,4),(11,10,3,3)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.ruka(18,4);g.put(20,8,'F')                                                   # the shepherds' hut (door 19,5)
g.put(30,3,'I');g.put(4,12,'I');g.put(24,12,'I');g.put(15,6,'S')                # three smoke marks; the smoke hole
g.rect(1,12,2,13,'T');g.put(32,13,'C')
g.scatter('"',12,113,(1,1,32,13))
M['kw_pewen']=g.rows()
M['kw2']=dfloor(115);_r=[list(r) for r in M['kw2']];_r[8][3]='I';M['kw2']=[''.join(r) for r in _r];M['kw2_den']=M['kd_den'];M['kw_ruka2']=G1['l_trawun']
_p=[list(r) for r in M['kw_pampa']]
for x in range(21,34):_p[7][x]='='
M['kw_pampa']=[''.join(r) for r in _p]
# ---- Rimü: the autumn lof of the long evenings (34x15) with four ruka; the storm hills (34x14)
g=Grid(34,15);g.border()
g.hline(7,0,33,'=')
g.ruka(3,2);g.ruka(12,2);g.ruka(21,2);g.ruka(28,10)                             # four tellers (doors 4,3 / 13,3 / 22,3 / 29,11)
g.put(16,10,'F');g.put(8,11,'I');g.put(31,4,'I');g.put(2,13,'S')                # the fire; two web marks; the spider's hole
g.rect(18,10,20,12,'T');g.rect(5,9,6,10,'T')
g.scatter('"',10,117,(1,1,32,13))
M['kr_lof']=g.rows()
for i,b in enumerate(['l_ruka1','l_trawun','l_ruka1','l_trawun']):M['kr_ruka%d'%(i+1)]=G1[b]
M['kr1']=dfloor(119);_r=[list(r) for r in M['kr1']];_r[8][3]='I';M['kr1']=[''.join(r) for r in _r];M['kr_den']=M['kd_den']
g=Grid(34,14);g.border()
g.hline(7,0,14,'=');g.vline(14,2,7,'=');g.hline(2,14,30,'=')
for (x,y,w,h) in [(2,1,3,2),(20,4,4,3),(4,9,5,3),(24,9,3,3),(16,10,3,2)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.put(30,3,'S');g.put(8,4,'I');g.put(28,12,'I');g.put(12,12,'I');g.put(2,12,'C')
g.rect(26,5,31,7,'#');g.rect(27,6,30,6,'.');g.put(28,7,'K');g.put(30,6,'C')
g.scatter('"',8,121,(1,1,32,12))
M['kr_kuru']=g.rows()
M['kr2']=dfloor(123);M['kr2_den']=M['kd_den']
_l=[list(r) for r in M['kr_lof']];_l[0][16]='=';_l[0][17]='=';M['kr_lof']=[''.join(r) for r in _l]   # north (cols 16-17) -> the storm hills

# ============================================================
# PEWÜN, MORE TO FIND (Dec 12): the spring wetland and the coypu's lodge (Pewün I); the flowering meadow (Pewün II)
# ============================================================
_m=[list(r) for r in M['kv_mawida']]
for x in range(25,32):_m[7][x]='='
M['kv_mawida']=[''.join(r) for r in _m]                                          # the wet forest opens east, to the wetland
g=Grid(34,14);g.border()
g.hline(7,0,9,'=')
g.rect(10,2,30,11,'~')                                                            # the spring and its reed beds
for (x,y) in [(10,7),(11,7),(12,6),(13,6),(14,6),(15,7),(16,7),(17,8),(18,8),(19,8),(20,7),(21,7),(22,7),(23,6),(24,6)]:g.put(x,y,'.')   # stepping stones out to the lodge island
g.rect(25,5,28,8,'.');g.put(26,6,'S')                                             # the island; the lodge's entrance
g.rect(12,2,14,3,'"');g.rect(20,10,23,11,'"')                                     # reed islets
g.put(4,3,'I');g.put(7,11,'I');g.put(13,2,'I');g.put(22,11,'I')                  # frogs' pool, the swallows' post, the first flower; the old cord
g.put(2,2,'C');g.rect(31,1,32,3,'T')
g.put(12,3,'.');g.put(21,9,'.');g.put(22,9,'.');g.put(22,10,'.')                  # paths onto the islets
g.scatter('"',8,131,(1,1,9,12))
M['kv_menoko']=g.rows()
M['kv_menoko'][6]=M['kv_menoko'][6][:29]+'=='+M['kv_menoko'][6][31:]   # Dec 18 playtest: a bridge from the stairs pocket to the east bank (the stairs were walled in by water)
g=dg(22,11)                                                                       # the coypu's lodge: three logs onto three plates open the gnawed gate
g.rect(1,1,6,9,'_');g.hline(5,0,7,'_');g.rect(8,1,14,9,'_');g.vline(7,4,7,'_')
g.rect(16,1,20,9,'_');g.put(15,5,'G')
g.put(3,3,'B');g.put(3,7,'O');g.put(10,4,'B');g.put(10,2,'O');g.put(12,6,'B');g.put(12,8,'O')
g.put(20,1,'C');g.put(1,1,'C')
M['kv_koypu']=g.rows()
_t=[list(r) for r in M['kf_traf']];_t[0][16]='=';_t[0][17]='=';_t[1][16]='.';_t[1][17]='.';M['kf_traf']=[''.join(r) for r in _t]   # the trafkintu ground opens north
g=Grid(34,14);g.border()
g.vline(16,9,13,'=');g.vline(17,9,13,'=')
g.rect(3,2,30,8,'"')                                                              # the meadow in flower
g.put(8,4,'I');g.put(17,3,'I');g.put(26,5,'I')                                    # three closed flowers
g.put(30,11,'I');g.put(2,12,'C')                                                  # the messenger's post
g.rect(1,1,2,3,'T');g.rect(31,1,32,4,'T');g.rect(4,10,7,12,'T');g.rect(24,10,27,12,'T')
g.scatter('"',10,133,(1,9,32,12))
M['kf_rayen']=g.rows()

# ============================================================
# WALÜNG, MORE TO FIND (Dec 12): the granary (Walüng I); the condor's crag (Walüng II)
# ============================================================
_k=[list(r) for r in M['kw_kellu']]
for (x,y) in [(20,4),(21,4),(22,4),(20,5),(21,5),(22,5)]:_k[y][x]='R'                 # the granary, by the road (door 21,5)
for (x,y,c) in [(30,2,'I'),(14,6,'I'),(32,9,'I')]:_k[y][x]=c                          # three piles of sheaves to count
M['kw_kellu']=[''.join(r) for r in _k]
g=dg(22,11)                                                                           # the granary: two keys, two locks, one sack to shove
g.rect(1,1,6,9,'_');g.hline(5,0,6,'_');g.put(7,5,'L')
g.rect(8,1,14,9,'_');g.put(15,5,'L');g.rect(16,1,20,9,'_')
g.put(1,1,'k');g.put(12,9,'%');g.put(14,9,'%');g.put(13,8,'B');g.put(13,9,'k')        # the second key, in a nook behind a sack
g.put(3,8,'B');g.put(10,2,'B')                                                        # sacks lying about
g.put(20,1,'C');g.put(16,9,'C')
M['kw_pilwa']=g.rows()
_p=[list(r) for r in M['kw_pewen']];_p[0][8]='=';_p[0][9]='=';_p[5][6]='I'            # the veranada opens north, to the crag; an empty shelter
M['kw_pewen']=[''.join(r) for r in _p]
g=Grid(34,14);g.border()
g.vline(8,10,13,'=');g.vline(9,10,13,'=')
for (x,y,w,h) in [(1,1,5,3),(12,7,5,3),(20,9,6,3),(26,1,5,3),(2,11,3,2)]:g.rect(x,y,x+w-1,y+h-1,'#')
g.put(29,8,'I');g.put(16,2,'I');g.put(3,6,'I');g.put(12,11,'I')                      # the four faces: morning, noon, sunset, night
g.put(32,1,'C');g.rect(31,11,32,12,'T')
g.scatter('"',6,137,(1,1,32,12))
M['kw_manke']=g.rows()

# ============================================================
# RIMÜ, MORE TO FIND (Dec 12): the ravine of the fox, the pewen forest (the piñoneo), the old pewen
# ============================================================
g=Grid(34,12);g.border()
g.rect(1,1,32,3,'#');g.rect(1,9,32,10,'#')                                        # the ravine's walls
g.hline(6,0,33,'.');g.rect(1,4,32,8,'.')
for x in (12,20,27):g.vline(x,4,8,'#');g.put(x,6,'K')                            # three riddle doors, one after another
g.rect(4,1,5,3,'.');g.put(4,0,'=');g.put(5,0,'=')                                 # the path up to the pewen forest
g.put(30,5,'C');g.put(8,8,'I');g.put(16,4,'I')                                   # the fox's den; fox tracks; a heap of leaves
g.scatter('"',6,141,(1,4,11,8))
M['kr_rupu']=[r[::-1] for r in g.rows()]                                          # mirrored: you come in from the lof on the east
g=Grid(34,14);g.border()
g.vline(4,10,13,'=');g.vline(5,10,13,'=');g.hline(10,4,16,'=');g.vline(16,1,10,'=');g.vline(17,1,10,'=');g.put(16,0,'=');g.put(17,0,'=')
for (x,y,w,h) in [(2,2,3,3),(8,6,3,2),(21,2,4,3),(26,7,3,3),(11,1,3,2),(29,2,3,2),(20,10,3,2),(8,11,2,2)]:g.rect(x,y,x+w-1,y+h-1,'T')
g.put(15,11,'I');g.put(7,4,'I');g.put(25,5,'I');g.put(30,10,'I')                  # the asking place; three places where cones fall
g.put(2,12,'C')
g.scatter('"',10,143,(1,1,32,12))
M['kr_pewen']=g.rows()
g=Grid(24,12);g.border()
g.vline(11,8,11,'=');g.vline(12,8,11,'=')
g.rect(9,2,14,5,'T')                                                              # the old pewen
for (x,y) in [(1,1),(2,1),(21,1),(22,1),(1,10),(22,10)]:g.put(x,y,'T')
g.put(15,6,'I');g.put(8,6,'I')                                                    # the cords in its branches; the store at its roots
M['kr_kuyfi']=g.rows()


# ============================================================
# EACH SEASON PROPERLY DEVELOPED (Dec 12): more people in summer and autumn; a second floor for each later dungeon
# ============================================================
_k=[list(r) for r in M['kw_kellu']]
for (x0,y0) in [(7,2),(29,4)]:
    for dy in range(2):
        for dx in range(3):_k[y0+dy][x0+dx]='R'                                   # two more family rukas (doors 8,3 and 30,5)
M['kw_kellu']=[''.join(r) for r in _k];M['kw_ruka3']=G1['l_trawun'];M['kw_ruka4']=G1['l_ruka1']
_l=[list(r) for r in M['kr_lof']]
for dy in range(2):
    for dx in range(3):_l[4+dy][25+dx]='R'                                        # a family getting ready for winter (door 26,5)
M['kr_lof']=[''.join(r) for r in _l];M['kr_ruka5']=G1['l_trawun']
def sfloor(seed):                                                               # the second floor: two blocks onto two plates raise a gate; a word opens the last door
    r=random.Random(seed);g=dg(22,11)
    g.rect(1,1,9,9,'_');g.hline(5,0,10,'_');g.rect(11,1,17,9,'_');g.rect(19,1,20,9,'_')
    xs=r.sample([2,3,4,6,7,8],2)
    for x in xs:g.put(x,3,'B');g.put(x,7,'O')
    g.put(10,5,'G');g.put(18,5,'K');g.put(20,9,'S');g.put(20,1,'C');g.put(13,2,'C')
    for (x0,y0) in [(12,6),(15,3)]:
        if r.random()<.6:g.rect(x0,y0,x0+1,y0+1,'%')
    return g.rows()
for i,k in enumerate(['kv1b','kf1b','kw1b','kw2b','kr1b','kr2b']):M[k]=sfloor(151+2*i)


# ============================================================
# THE FINALE, STAGES 1-2 (Dec 12): the land of the very old time, when the forgetting was only weather
# ============================================================
g=Grid(34,15);g.border()
g.hline(7,0,5,'.');g.put(0,7,'=')                                               # where the song set you down (west)
g.vline(11,1,13,'~');g.put(11,7,'=');g.put(11,6,'=')                            # a river with a ford
for (x,y) in [(5,2),(7,11),(15,3),(18,12),(22,2),(24,11),(14,9)]:g.put(x,y,'#')     # standing stones, no marks on them
g.rect(26,3,32,11,'#');g.rect(27,4,31,10,'.');g.put(26,7,'.');g.put(26,6,'.')   # a ring of stones where the fog first holds together
g.put(2,5,'I');g.put(20,4,'I')                                                  # the way back through the song; a stone with no marks yet
g.scatter('"',12,161,(1,1,25,13))
M['kd_deep']=g.rows()


# ============================================================
# THE FINALE, STAGES 4-5 (Dec 12): the climb of the tower over Santiago, five floors of stone and bronze rings
# ============================================================
def tfloor(seed,spheres=0):
    r=random.Random(seed);g=dg(26,11)
    g.rect(1,2,7,8,'_');g.hline(5,0,8,'_')                       # where you come up (west, row 5); the kuku waits here
    g.put(9,5,'K')                                               # a ring carved with a "will not": it opens to its answer
    g.rect(10,1,19,9,'_')                                        # the hall of this part of the tower
    g.hline(5,20,21,'_');g.rect(22,3,24,7,'_');g.put(24,5,'S')   # the way up
    g.put(23,3,'C');g.put(2,8,'C')
    for (x,y) in r.sample([(11,2),(18,2),(11,8),(18,8),(13,5),(16,5)],3):g.put(x,y,'%')
    if spheres:
        for (x,y) in [(12,1),(17,9)]:g.put(x,y,'I')
    return g.rows()
# The climb, rebuilt (Dec 12, later): the outside of the tower. Each part is a tall map (21 x 40) whose walkable
# tiles ARE the body: you come in at the bottom (10,38) and leave by the top (10,0). '%' touching the border is sky;
# '%' enclosed by body is a raised plate. A ring ('K') stands in a one-tile neck, and the part's boss in another.
def tclimb(spans,solid=(),put=(),w=21):
    g=dg(w,40)
    for (x0,y0,x1,y1) in spans:g.rect(x0,y0,x1,y1,'_')
    for (x0,y0,x1,y1) in solid:g.rect(x0,y0,x1,y1,'%')
    for (x,y,ch) in put:g.put(x,y,ch)
    return g.rows()
M['kx1']=tclimb([(9,39,11,39),(3,34,17,38),(15,31,17,33),(2,28,18,30),(2,25,4,27),(2,22,18,24),(16,19,18,21),(2,16,18,18),(9,13,11,15),(10,10,10,12),(7,5,13,9),(10,0,10,4)],
    [(6,36,6,36),(10,36,10,36),(14,36,14,36),(8,29,8,29),(12,23,12,23),(6,17,6,17)],[(10,11,'K'),(3,34,'C'),(18,22,'C')])
# kx2 (Dec 16, Brandon: "the fists actually coming off the tower's arms, and we climb to the end of the arms to fight"):
# 33 wide. The trunk rises in the middle; at the shoulders the two arms reach straight out to either side, three tiles
# thick, and at their ends the two fists hang over the hills: the open hand of Santa Lucía on the left (fingers up),
# the closed fist of San Cristóbal on the right. Each boss stands on its fist; both must let go before the way up opens.
M['kx2']=tclimb([(15,33,17,39),(16,30,16,32),(12,24,20,29),(15,2,17,23),(16,0,16,1),
    (5,17,14,20),(0,17,4,30),(18,17,27,20),(28,17,32,30)],   # Dec 16: each arm turns down at its end into the hand (tw_fist_left/right drawn over it)
    [(10,18,10,18),(22,19,22,19),(16,14,16,14),(16,20,16,20)],[(16,31,'K'),(7,17,'C'),(25,17,'C')],w=33)
M['kx3']=tclimb([(9,39,11,39),(10,32,16,38),(7,26,13,32),(4,20,10,26),(2,15,8,20),(5,12,5,14),(2,5,18,11),(10,0,10,4)],
    [(13,35,13,35),(10,29,10,29),(7,23,7,23),(8,8,8,8),(13,8,13,8)],[(5,13,'K'),(16,33,'C'),(18,5,'C')])
M['kx4']=tclimb([(9,39,11,39),(8,23,12,38),(2,28,5,31),(6,30,7,30),(15,24,18,27),(13,26,14,26),(10,20,10,22),(5,6,15,19),(10,0,10,5)],
    [(10,33,10,33),(9,28,9,28),(11,26,11,26),(8,12,8,12),(12,12,12,12),(10,15,10,15)],[(10,21,'K'),(2,28,'I'),(18,24,'I'),(5,6,'C'),(15,19,'C')])
M['kx5']=tclimb([(9,39,11,39),(8,35,12,38),(10,32,10,34),(2,4,18,31),(10,10,10,15),(9,16,11,19)],
    [(4,6,16,29)],[])
_g=[list(r) for r in M['kx5']]
for y in range(8,28):
    for x in range(6,15):_g[y][x]='_'
for y in range(10,26):
    for x in range(8,13):_g[y][x]='%'
for (x0,y0,x1,y1) in [(4,17,5,17),(15,17,16,17),(10,10,10,15),(9,16,11,19)]:
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):_g[y][x]='_'
for (x,y,ch) in [(10,33,'K'),(2,4,'C'),(18,4,'C'),(12,36,'S')]:_g[y][x]=ch
M['kx5']=[''.join(r) for r in _g]

# reachability of the new overworld maps: every chest, sign, riddle door, fire and exit must be walkable-adjacent from the entry
def reach(rows,start,extra=''):
    W,H=len(rows[0]),len(rows);walk=set('.,"=_iymgpkSFxhMBOK')|set(extra);seen={start};q=[start]
    while q:
        x,y=q.pop(0)
        for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:
            nx,ny=x+dx,y+dy
            if 0<=nx<W and 0<=ny<H and rows[ny][nx] in walk and (nx,ny) not in seen:seen.add((nx,ny));q.append((nx,ny))
    return seen
for k,start,extra in [('kv_kellu',(16,1),''),('kv_leufu',(1,7),''),('kv_leufu_low',(1,7),''),('kv_mawida',(16,1),''),('kv1',(1,5),'E'),('kz_lof',(15,7),''),('k_rupu2',(1,6),''),('k_wechun',(1,7),'G'),('k_kmawida',(16,11),''),('k_wlof',(1,7),''),('kt1',(1,5),'E'),('kt2',(1,5),'GE'),('kv_menoko',(0,7),''),('kr_rupu',(32,6),'K'),('kr_pewen',(4,13),''),('kr_kuyfi',(11,11),''),('kw_pilwa',(1,5),'L'),('kw_manke',(8,13),''),('kw_kellu',(21,6),''),('kw_pewen',(8,1),''),('kv_koypu',(1,5),'G'),('kf_rayen',(16,13),''),('kv_mawida',(31,7),''),('kf_traf',(16,0),''),('kv_kellu',(0,7),''),('kf_traf',(33,7),''),('kf_lafken',(33,7),''),('kw_kellu',(16,1),''),('kw_pampa',(0,7),''),('kw_pewen',(0,7),''),('kr_lof',(33,7),''),('kr_kuru',(0,7),'')]+[(k,(1,5),'E') for k in ['kf1','kw1','kw2','kr1','kr2']]+[(k,(1,5),'GK') for k in ['kv1b','kf1b','kw1b','kw2b','kr1b','kr2b']]+[('kw_kellu',(16,1),''),('kr_lof',(33,7),''),('kd_deep',(1,7),'')]:
    r=M[k];seen=reach(r,start,extra)
    for cy,row in enumerate(r):
        for cx,ch in enumerate(row):
            if ch in 'CIKEhHJ':
                assert any((cx+dx,cy+dy) in seen for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]),'%s: %s at %d,%d unreachable'%(k,ch,cx,cy)
    print(k,'ok',len(seen),'tiles')
for k,goals in [('kx1',[(10,0),(10,3)]),('kx2',[(16,0),(2,26),(30,26)]),('kx3',[(10,0),(10,3)]),('kx4',[(10,0),(10,3)]),('kx5',[(10,15),(10,18)])]:
    r=M[k];seen=reach(r,(16,38) if k=='kx2' else (10,38),'K')
    for g in goals:assert g in seen,'%s: %s unreachable'%(k,g)
    for cy,row in enumerate(r):
        for cx,ch in enumerate(row):
            if ch in 'CIKS':assert any((cx+dx,cy+dy) in seen for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]),'%s: %s at %d,%d unreachable'%(k,ch,cx,cy)
    print(k,'climb ok',len(seen),'tiles')
open(OUT,'w',encoding='utf-8').write('const KYROWS='+json.dumps(M,ensure_ascii=False)+';\n')
for k in ['kd1','kd2','kd3']:
    print(k);[print('%2d'%i,r) for i,r in enumerate(M[k])]

"""The caves and dungeons of Ñampulkafe (Dec 22, Brandon: "The dungeon graphics should be of the quality of the first two games"):
bigger floors, each with its own plan and its own painted stone, built by the cave engine of Kuyfi Mapu (src/kuycaves.js).
Legend and checks: tools/kuyfi_caves.py (no traps, every door closes something, the miniboss cannot be walked around).
Output: src/namcavedata.js.   Usage: python3 tools/nam_floors.py"""
import os,sys,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import kuyfi_caves as KC
F={}
# ---- Pire lolo: ice you slide on, blocks, a key; below, the door that speaks and the stones that repeat the songs
F['n1_lolo1']=dict(skin='pire',entry=[1,6],chests=['piwke','lawen1'],signs=[["En el hielo no se frena: resbalas hasta que algo te detiene. Mira dónde hay una piedra antes de dar el paso.","On the ice you cannot stop: you slide until something holds you. Look for a rock before you take the step."]],rows=[
 '################################',
 '#.....####*iiiiii*iii.#####.C.##',
 '#.....####iiii*iiiiik.#####...##',
 '#.,...####iiiiiiii*i*.#####...##',
 '#..I..####*iii*iiiiii.#####...##',
 '#.....####iiiiiiiii*i.#######G##',
 '.<......e.iii*iiiiiii..L......##',
 '#.....####iiiiiii*iii.##.B..B.##',
 '#F....####i*iiiiiiii*.##......##',
 '#.....####iiiii*iiiii.##..OO..##',
 '####.###################..e...##',
 '####.#######*...*#######......##',
 '#......####...,...#####*......##',
 '#..e...####.........M.....###.##',
 '#.,....####...e...#####*..,...##',
 '#C.....####..^>...#####...e...##',
 '#*....*####*.....*#####*.....*##',
 '################################'])
F['n1_lolo2']=dict(skin='pire',entry=[1,5],chests=['lawen1','piwke','murke2'],konew=['door'],
 echo=[[['ülkantu-','cantar','sing'],['ngüma-','llorar','cry'],['ayekan','alegría','merriment']]],
 signs=[["Tres piedras guardan lo que oyó la piedra grande. Tócalas al revés: lo último que se cantó, primero.","Three stones keep what the big stone heard. Touch them backwards: the last thing sung comes first."]],rows=[
 '################################',
 '#*....*###C..*#########*iiiii*##',
 '#......###....#########iiii*ii##',
 '#..,...###..,.#########i*iiiiiC#',
 '#......###....#########iiiiii*##',
 '.<..........e...K..e....iiiii.##',
 '#......####..,.########ii*iiii##',
 '#F.....####....#######*iiiii*i##',
 '#......#####.###########.#######',
 '#####.######.###########.#######',
 '#####.######...######*.....*####',
 '#..,...#####*..######.p.s.q.####',
 '#......##############.......####',
 '#..e...##############..I.r..####',
 '#......###############.#########',
 '#*.C..*###*......*####D#########',
 '##########..^>..,.M.......######',
 '##########*......*#####..*######',
 '################################'])
# ---- Concepción: the terminal whose buses never take anyone back
F['nc_t1']=dict(skin='term',entry=[1,6],chests=['lawen1','piwke','murke2'],konew=['k1'],
 signs=[["ANDENES. Cada parada lleva a la del mismo color. Ninguna dice adónde.","PLATFORMS. Each stop takes you to the one of the same colour. None of them says where."]],rows=[
 '################################',
 '#*......*####.....*#####*.....*#',
 '#........####...1..#####..2..C.#',
 '#........####......#####.......#',
 '#..,..I..####.e....#####...e...#',
 '#........####......#####.......#',
 '.<.........*#*....*#####*..4..*#',
 '#..1.....#######################',
 '#........#####*....*##*.......*#',
 '#F.......#####......##..e...,..#',
 '#*......*#####.3.e..##.........#',
 '###.##########......##..3...5..#',
 '#.......######..2...##........k#',
 '#..e....######*.C..*##*.......*#',
 '#.,.....########################',
 '#..5....#*......*###############',
 '#.......#....4..L...,.K..M..^>.#',
 '#*C.....#*......*#####....######',
 '################################'])
F['nc_t2']=dict(skin='term',entry=[1,5],chests=['lawen1','piwke','murke2'],pz=['a','b','c'],konew=['k2'],
 arch=[[['amun','volver','return'],['küpatun','venir de vuelta','come back'],['tripan','entrar','go in']],[['konün','salir','go out'],['amutun','irse a su casa','go home']]],
 signs=[["PUERTAS DE EMBARQUE. Una de cada grupo dice la verdad. Las otras te dejan donde estabas.","BOARDING GATES. One in each group tells the truth. The others leave you where you were."],["Enciende los tableros en orden: kiñe, epu, küla.","Light the boards in order: kiñe, epu, küla."]],rows=[
 '##################################',
 '#*.....*##*........*##*.........*#',
 '#.......##..........##...C.......#',
 '#.......##.....e....##.......e...#',
 '#.......##..........##...........#',
 '.<.............b..I.##...........#',
 '#..I....##..........##.....b.....#',
 '#.......##*........*##*.........*#',
 '#F......####x#t#x########x#t######',
 '#*.....*##*........*##...........#',
 '##########..........##..1....e...#',
 '#*.....*##....b..............2...#',
 '#.......##..........##...........#',
 '#..C.......e........##......3....#',
 '#.......##*........*##*.........*#',
 '#*.....*#################E########',
 '##############*......####....#####',
 '#C...K..^>....M..............#####',
 '##############*......####.b..#####',
 '##################################'])
# ---- Kimlayay: under the school, where the copybooks go at night: loose pages you can step on once; and the cellar of ink
F['ki_d1']=dict(skin='chi',entry=[1,5],chests=['lawen1','piwke','murke2'],konew=['k1'],
 signs=[["Hojas sueltas, escritas a mano. Cada una aguanta un solo paso: después se le corre la tinta. Písalas todas.","Loose pages, written by hand. Each one takes a single step: after that the ink runs. Step on them all."]],rows=[
 '################################',
 '#*....*####*......*####*......*#',
 '#......####........####........#',
 '#..,...####..aaaa..####...C....#',
 '#......####..aaaa..####........#',
 '.<...........a*aa..####...e....#',
 '#...I..####..aaaa..####........#',
 '#......####........####..,.....#',
 '#F.....####*......*####.......*#',
 '#*....*#######D########.########',
 '##############.#######*......*##',
 '#*.....*##*......*####........##',
 '#.........,...e...K....aaaaa..##',
 '#..C...*##........####.a*aaa..##',
 '#......###*......*####.aaaaa..##',
 '#*..e..*##############........##',
 '#..,...*#..^>..M......D..e..C*##',
 '#*.....*#*....*###############*#',
 '################################'])
F['ki_d2']=dict(skin='chi',entry=[1,6],chests=['lawen1','murke2','piwke'],konew=['k2'],
 signs=[["TINTERO. El tapón la vacía, el tapón la llena. Las pizarras solo flotan cuando hay en qué.","INKWELL. The stopper empties it, the stopper fills it. The slates only float when there is something to float on."]],rows=[
 '################################',
 '#*....*ww.......ww*...T..*~~..*#',
 '#......ww..,.T..ww........~~...#',
 '#......ww.......ww...aaa..~~.C.#',
 '#..,...ww.......ww...aaa..~~...#',
 '#......ww...e...ww...aaa..~~...#',
 '.<.....ll.......ww........ll...#',
 '#...I..ww.......ww*..e...*~~..e#',
 '#......ww..*....ww####D###~~...#',
 '#F.....ww.......ww####.###~~...#',
 '#*....*ww*.....*ww####.###~~..*#',
 '#######ww#########*......*##K###',
 '#*.....ww#########........#*..*#',
 '#..C...ww#########...C.,..#..,.#',
 '#*....*ww#########*......*#..e.#',
 '##########################.....#',
 '#############*....*#########...#',
 '#############...^>...M.........#',
 '#############*....*#########*.*#',
 '################################'])
import random
def ice(fid,x0,y0,x1,y1,lo,hi,seed,mn,to):   # the rocks on the ice: tried until the floor can be finished, and not in a couple of slides
    random.seed(seed);sp=F[fid];base=[list(r) for r in sp['rows']]
    cells=[(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1) if base[y][x] in 'i*']
    for _ in range(20000):
        g=[r[:] for r in base]
        for x,y in cells:g[y][x]='i'
        for x,y in random.sample(cells,random.randint(lo,hi)):g[y][x]='*'
        sp['rows']=[''.join(r) for r in g]
        if slides(sp['rows'],sp['entry'],to)<mn:continue
        try:
            if not KC.check(fid,sp):return
        except KC.Bad:pass
    print(fid,'no ice found');sp['rows']=[''.join(r) for r in base]
def slides(rows,ent,to):   # the longest of the shortest ways, counted in slides
    d={tuple(ent):0};q=[tuple(ent)];m=0;ok=lambda x,y:rows[y][x] in '.,<^>ebikPCKLGMD'
    while q:
        x,y=q.pop(0)
        for dx,dy in((0,1),(0,-1),(1,0),(-1,0)):
            a,b=x+dx,y+dy
            if not(0<=a<len(rows[0]) and 0<=b<len(rows)) or not ok(a,b):continue
            sl=rows[b][a]=='i'
            while rows[b][a]=='i' and ok(a+dx,b+dy):a+=dx;b+=dy
            if (a,b) not in d:d[a,b]=d[x,y]+(1 if sl else 0);m=max(m,d[a,b]);q.append((a,b))
    return d.get(tuple(to),-1)
def main():
    ice('n1_lolo1',10,1,20,9,9,18,5,5,(21,6));ice('n1_lolo2',23,1,29,7,6,12,3,4,(24,8))
    bad=0
    for k,sp in F.items():
        try:e=KC.check(k,sp)
        except KC.Bad as x:e=[str(x)]
        print(k,'%dx%d'%(len(sp['rows'][0]),len(sp['rows'])),'ok' if not e else e);bad+=bool(e)
    if bad:return 1
    open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src','namcavedata.js'),'w',encoding='utf-8').write('/* made by tools/nam_floors.py: the floors of Pire lolo and of the terminal of Concepción */\nconst NMC_SPEC='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n')
main()

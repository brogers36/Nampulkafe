"""The caves and dungeons of Ñampülekafe (Dec 22, Brandon: "The dungeon graphics should be of the quality of the first two games"):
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
# ---- Tukulpalayay: inside the wardrobe. Rooms are carved from a list: rectangles, then what stands in them
def carve(w,h,rects,puts,corner=1):
    g=[['#']*w for _ in range(h)]
    for x0,y0,x1,y1 in rects:
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):g[y][x]='.'
        if corner and x1-x0>3 and y1-y0>2:
            for x,y in((x0,y0),(x1,y0),(x0,y1),(x1,y1)):g[y][x]='*'
    for ch,ps in puts.items():
        for x,y in ps:g[y][x]=ch
    return [''.join(r) for r in g]
F['tk_d1']=dict(skin='arm',entry=[1,5],chests=['lawen1','murke2'],konew=['k1'],
 signs=[["Una manga vacía entra en la pared y sale por otra parte. Métete por ella: también las cosas guardadas tienen caminos.","An empty sleeve goes into the wall and comes out somewhere else. Go in through it: things that are put away have their own ways too."]],
 rows=carve(32,19,[(1,1,6,9),(11,1,18,7),(7,5,10,5),(11,9,15,11),(23,1,30,7),(26,8,26,9),(22,10,30,16),(9,13,18,17),(1,12,6,17),(7,15,8,15)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(13,6),(28,13),(12,16)],'e':[(9,5),(15,5),(25,14),(13,14)],'K':[(13,8)],'P':[(14,10)],'1':[(16,2),(25,5)],'B':[(28,4)],'O':[(28,2)],'G':[(26,8)],
   'k':[(28,15)],'2':[(24,12),(16,16)],'C':[(29,12),(11,16)],'L':[(8,15)],'M':[(7,15)],'^':[(3,14)],'>':[(2,14)]}))
F['tk_d2']=dict(skin='arm',entry=[1,5],chests=['lawen1','murke2'],konew=['k2'],
 echo=[[['petu','todavía','still'],['kuyfi','antes, hace mucho','long ago'],['fantepu','hoy en día','nowadays'],['wüle','mañana','tomorrow']]],
 arch=[[['Challwakefuy','Elisa','Elisa'],['Challwakefuy','Segundo','Segundo']],[['Allkütukefuy','el papá','the father'],['Allkütukefuy','la chuchu','the chuchu']]],
 signs=[["Cada espejo dice quién hacía qué. Uno se acuerda bien. El otro te devuelve por donde viniste.","Each mirror says who used to do what. One remembers well. The other sends you back the way you came."]],
 rows=carve(32,20,[(1,1,7,9),(12,1,20,9),(8,5,11,5),(24,1,30,7),(21,5,23,5),(25,8,25,9),(27,8,27,9),(24,10,30,12),(25,13,25,13),(27,13,27,13),(24,14,30,17),(13,12,20,17),(1,12,8,17),(21,15,23,15),(9,15,12,15)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(17,7),(26,16)],'t':[(25,8),(27,13)],'x':[(27,8),(25,13)],'b':[(27,3),(29,11)],'e':[(9,5),(14,7),(27,15),(16,14)],
   's':[(16,2)],'p':[(13,4)],'q':[(19,3)],'r':[(18,8)],'u':[(13,8)],'D':[(21,5)],'K':[(22,15)],'M':[(9,15)],'^':[(3,14)],'>':[(2,14)],'P':[(29,16)],'C':[(29,2),(19,16)]}))
# ---- Ülkantulayay, second half: the cave where the wind keeps the songs. 'i' is floor polished by the wind: it carries you until something stops you
def block(x0,y0,x1,y1):return [(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)]
F['pu_d1']=dict(skin='bar',entry=[1,5],chests=['lawen1','murke2'],konew=['k1'],
 signs=[["Aquí el viento pulió el suelo y todavía empuja. Te lleva hasta que algo te para. Una piedra sirve; una pared también.","Here the wind has polished the floor, and it still pushes. It carries you until something stops you. A rock will do; so will a wall."]],
 rows=carve(32,19,[(1,1,6,9),(7,5,9,5),(10,1,19,9),(20,2,22,2),(23,1,30,8),(26,9,26,10),(22,11,30,17),(18,14,21,14),(9,12,17,17),(7,15,8,15),(1,12,6,17)],
  {'i':block(10,1,19,9),'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(27,15),(13,13)],'e':[(8,5),(25,6),(24,13),(14,15)],'K':[(21,2)],'B':[(27,4)],'O':[(29,6)],'G':[(26,9)],
   'k':[(29,16)],'L':[(20,14)],'M':[(8,15)],'^':[(3,14)],'>':[(2,14)],'C':[(29,2),(10,13)],'P':[(29,12)]}))
F['pu_d2']=dict(skin='bar',entry=[1,5],chests=['lawen1','murke2'],konew=['k2'],
 echo=[[['kofke','pan','bread'],['kachu','pasto','grass'],['waka','vaca','cow'],['mamüll','leña','firewood']]],
 signs=[["Un remolino se lo lleva todo a otra parte, también a ti. Lo que deja en un rincón se puede volver a tomar.","A whirlwind carries everything off somewhere else, and you too. What it drops in a corner can be picked up again."]],
 rows=carve(32,20,[(1,1,7,9),(8,5,11,5),(12,1,20,9),(21,5,23,5),(24,1,30,8),(12,12,20,18),(9,15,11,15),(1,12,8,18),(21,15,23,15),(24,11,30,18)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(17,7),(26,13),(15,17)],'e':[(10,5),(14,7),(26,5),(17,13)],'s':[(16,2)],'p':[(13,4)],'q':[(19,3)],'r':[(18,8)],'u':[(13,8)],'D':[(22,5)],
   'k':[(29,7)],'1':[(28,3),(14,14)],'L':[(10,15)],'M':[(9,15)],'^':[(3,14)],'>':[(2,14)],'K':[(22,15)],'C':[(28,16),(19,17)],'P':[(29,12)]}))
# ---- Nütramkalayay, second half: the shaft under the tower of Temuco, where every message goes by
F['tm_d1']=dict(skin='cbl',entry=[1,5],chests=['lawen1','murke2'],konew=['k1'],
 arch=[[['pienew','me dijo','he told me'],['pienew','le dije','I told him']],[['pifiñ','me dijo','he told me'],['pifiñ','le dije','I told him']]],
 signs=[["Cada pantalla dice quién le habló a quién. Una dice la verdad. La otra te devuelve, con mucha amabilidad.","Each screen says who spoke to whom. One tells the truth. The other sends you back, very politely."]],
 rows=carve(32,20,[(1,1,6,9),(7,5,9,5),(10,1,19,8),(20,4,22,4),(23,1,30,6),(24,7,24,8),(26,7,26,8),(23,9,30,11),(27,12,27,13),(29,12,29,13),(23,14,30,18),(20,16,22,16),(11,12,19,18),(8,15,10,15),(1,12,7,18)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(17,7),(25,17),(14,17)],'*':[(12,6),(17,2),(14,14)],'B':[(13,3)],'O':[(17,5)],'G':[(21,4)],'e':[(8,5),(16,7),(26,16),(16,16)],
   't':[(24,7),(29,12)],'x':[(26,7),(27,12)],'b':[(29,3),(24,10)],'K':[(21,16)],'M':[(8,15)],'^':[(3,14)],'>':[(2,14)],'P':[(29,17)],'C':[(29,1),(18,13)]}))
F['tm_d2']=dict(skin='cbl',entry=[1,5],chests=['lawen1','murke2'],konew=['k2'],
 echo=[[['weñangkülen','estoy triste','I am sad'],['ayüwkülen','estoy feliz','I am happy'],['kisulen','estoy solo','I am alone'],['illkulen','estoy enojado','I am angry']]],
 signs=[["Los mensajes bajan por la luz y salen por otra parte. Si cabe una frase, cabes tú.","The messages go down through the light and come out somewhere else. If a sentence fits, so do you."]],
 rows=carve(32,20,[(1,1,7,9),(8,5,10,5),(11,1,19,9),(20,5,22,5),(23,1,30,8),(23,11,30,17),(11,12,19,18),(8,15,10,15),(1,12,7,18),(20,14,22,14)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(16,7),(26,13),(14,17)],'*':[(26,4),(15,15)],'e':[(9,5),(13,7),(25,6),(17,13)],'s':[(15,2)],'p':[(12,4)],'q':[(18,3)],'r':[(17,8)],'u':[(12,8)],'D':[(21,5)],
   '1':[(28,2),(25,12)],'k':[(29,16)],'K':[(21,14)],'L':[(9,15)],'M':[(8,15)],'^':[(3,14)],'>':[(2,14)],'C':[(24,16),(18,17)],'P':[(29,12)]}))
# ---- Kimlayay, second half: the archive under the school of the machines
F['fu_d1']=dict(skin='arc',entry=[1,5],chests=['lawen1','murke2'],konew=['k1'],
 signs=[["Aquí todo se desliza hacia su lugar, sin preguntar. Para detenerte, busca algo que te detenga.","Here everything slides to its place, without asking. To stop, find something that will stop you."]],
 rows=carve(32,19,[(1,1,6,9),(7,5,9,5),(10,1,19,9),(20,7,22,7),(23,1,30,9),(26,10,26,11),(22,12,30,17),(18,14,21,14),(9,12,17,17),(7,15,8,15),(1,12,6,17)],
  {'i':block(10,1,19,9),'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(28,3),(25,16),(13,13)],'e':[(8,5),(25,6),(25,14),(14,15)],'K':[(21,7)],'B':[(25,3)],'O':[(28,5)],'G':[(26,10)],
   'k':[(29,16)],'L':[(20,14)],'M':[(8,15)],'^':[(3,14)],'>':[(2,14)],'C':[(29,1),(10,13)],'P':[(29,13)]}))
F['fu_d2']=dict(skin='arc',entry=[1,5],chests=['lawen1','murke2'],konew=['k2'],
 echo=[[['pen','lo vi','I saw it'],['allkün','lo oí','I heard it'],['kimün','lo sé','I know it'],['ngoyman','lo olvidé','I forgot it']]],
 arch=[[['ngey','lo vi yo','I saw it'],['ngey','recién me entero','I just found out']],[['ngerkey','lo vi yo','I saw it'],['ngerkey','recién me entero','I just found out']]],
 signs=[["No es lo mismo haberlo visto que enterarse recién. El archivo no distingue. Tú sí.","Having seen it is not the same as only just finding out. The archive cannot tell the difference. You can."]],
 rows=carve(32,20,[(1,1,7,9),(8,5,10,5),(11,1,20,8),(21,4,23,4),(24,1,30,7),(25,8,25,9),(27,8,27,9),(24,10,30,12),(25,13,25,13),(27,13,27,13),(24,14,30,18),(11,12,20,18),(8,15,10,15),(1,12,7,18)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,8)],',':[(3,7),(17,6),(26,17),(14,17)],'*':[(27,4),(16,14)],'e':[(9,5),(14,6),(25,16),(18,16)],'s':[(16,2)],'p':[(12,3)],'q':[(19,3)],'r':[(18,7)],'u':[(13,7)],'D':[(22,4)],
   't':[(25,8),(27,13)],'x':[(27,8),(25,13)],'b':[(27,2),(29,11)],'1':[(29,17),(19,13)],'K':[(10,15)],'M':[(9,15)],'^':[(3,14)],'>':[(2,14)],'C':[(29,1),(12,17)],'P':[(29,15)]}))
# ---- Viña del Mar, very far ahead: the drowned streets, and the bottom where the chains end
F['vi_d1']=dict(skin='mar',entry=[1,5],chests=['lawen1','murke2'],konew=['k1'],
 signs=[["Los remolinos llevan al remolino que tiene el mismo número. El agua tiene memoria, aunque digan que no.","Each whirlpool takes you to the one with the same number. Water does have a memory, whatever they say."]],
 rows=carve(32,19,[(1,1,7,8),(8,4,10,4),(11,1,20,8),(15,9,15,10),(11,11,20,17),(21,14,22,14),(23,9,30,17),(23,1,30,6),(8,14,10,14),(1,11,7,17)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,2)],'F':[(1,7)],',':[(3,7),(17,6),(26,15),(13,16),(27,3)],'*':[(13,2),(18,13),(28,11),(25,5)],'e':[(8,4),(18,3),(27,13),(13,13)],'K':[(9,4)],'B':[(13,5),(17,5)],'O':[(12,7),(19,7)],'G':[(15,10)],
   '1':[(19,1),(24,2)],'k':[(29,5)],'L':[(10,14)],'M':[(8,14)],'^':[(3,14)],'>':[(2,14)],'C':[(29,2),(29,16)],'P':[(24,16)]}))
F['vi_d2']=dict(skin='anc',entry=[1,14],chests=['lawen1','murke2'],konew=['k2'],
 echo=[[['challwakefuy','solía pescar','used to fish'],['ülkantukefuy','solía cantar','used to sing'],['ketrakefuy','solía arar','used to plough'],['allkütukefuy','solía escuchar','used to listen']]],
 arch=[[['kimeleyew','otra persona le enseñó','somebody else taught her'],['kimeleyew','ella te enseñó','she taught you']],[['kimelenew','yo le enseñé','I taught her'],['kimelenew','ella me enseñó','she taught me']]],
 signs=[["De aquí para abajo, las cadenas. Cada eslabón es alguien que le enseñó a alguien.","From here down, the chains. Every link is somebody who taught somebody."]],
 rows=carve(32,20,[(1,11,7,18),(8,14,10,14),(11,11,20,18),(21,15,23,15),(24,13,30,18),(25,11,25,12),(27,11,27,12),(24,8,30,10),(25,6,25,7),(27,6,27,7),(24,1,30,5),(21,3,23,3),(11,1,20,8),(8,4,10,4),(1,1,7,8)],
  {'.':[(0,14)],'<':[(1,14)],'I':[(4,12)],'F':[(1,17)],',':[(3,16),(17,17),(26,2),(14,6)],'*':[(13,2),(18,6),(28,16)],'e':[(9,14),(14,16),(28,2),(16,4)],'s':[(16,12)],'p':[(12,13)],'q':[(19,13)],'r':[(18,17)],'u':[(13,17)],'D':[(22,15)],
   't':[(25,7),(27,12)],'x':[(27,7),(25,12)],'b':[(29,9),(29,14)],'1':[(29,1),(19,1)],'K':[(10,4)],'M':[(9,4)],'^':[(3,4)],'>':[(2,4)],'C':[(29,4),(12,7)],'P':[(30,18)]}))
# ---- Concepción, very far ahead: the engines of the city that cannot land. 'i' is a moving belt
F['co_d1']=dict(skin='maq',entry=[1,14],chests=['lawen1','murke2'],konew=['k1'],
 signs=[["CORREAS EN MARCHA. No se detienen por nadie. Usa los engranajes para frenar.","BELTS RUNNING. They stop for nobody. Use the cogs to brake."]],
 rows=carve(32,19,[(1,11,6,17),(7,14,9,14),(10,10,19,17),(20,12,22,12),(23,10,30,17),(26,8,26,9),(22,1,30,7),(18,4,21,4),(9,1,17,7),(7,3,8,3),(1,1,6,7)],
  {'i':block(10,10,19,17),'.':[(0,14)],'<':[(1,14)],'I':[(4,12)],'F':[(1,17)],',':[(3,16),(27,16),(24,2),(12,6)],'e':[(8,14),(25,13),(24,5),(14,2)],'K':[(21,12)],'B':[(25,11)],'O':[(28,13)],'G':[(26,9)],
   'k':[(29,2)],'L':[(20,4)],'M':[(8,3)],'^':[(3,4)],'>':[(2,4)],'C':[(29,16),(10,6)],'P':[(29,6)]}))
F['co_d2']=dict(skin='maq',entry=[1,5],chests=['lawen1','murke2'],konew=['k2'],
 echo=[[['yemen','fui a buscar y volví','I went to fetch and came back'],['küdawpan','vine a trabajar','I came here to work'],['mülepuy','está allá','she is there'],['nagtuy','bajó','it came down']]],
 arch=[[['pemen','lo fui a ver y volví','I went to see it and came back'],['pemen','vine a verlo','I came here to see it']],[['pepan','lo fui a ver y volví','I went to see it and came back'],['pepan','vine a verlo','I came here to see it']]],
 signs=[["Ir y volver es -me-. Venir es -pa-. Allá es -pu-. El motor solo conoce el primero a medias: va, y no vuelve.","To go and come back is -me-. To come here is -pa-. There is -pu-. The engine only knows half of the first: it goes, and does not come back."]],
 rows=carve(32,20,[(1,1,7,8),(8,5,10,5),(11,1,20,9),(15,10,15,11),(11,12,20,18),(21,15,23,15),(24,13,30,18),(25,11,25,12),(27,11,27,12),(24,8,30,10),(25,6,25,7),(27,6,27,7),(24,1,30,5),(8,15,10,15),(1,12,7,18)],
  {'.':[(0,5)],'<':[(1,5)],'I':[(4,3)],'F':[(1,7)],',':[(3,7),(17,8),(13,17),(26,17)],'*':[(12,8),(27,3)],'e':[(9,5),(14,7),(17,16),(28,16)],'s':[(16,2)],'p':[(12,4)],'q':[(19,3)],'r':[(18,8)],'u':[(13,8)],'D':[(15,10)],
   't':[(25,12),(27,7)],'x':[(27,12),(25,7)],'b':[(27,17),(29,9)],'1':[(29,1),(12,13)],'K':[(10,15)],'M':[(9,15)],'^':[(3,14)],'>':[(2,14)],'C':[(24,4),(19,17)],'P':[(29,14)]}))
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
    ice('co_d1',10,10,19,17,8,16,31,4,(20,12));ice('pu_d1',10,1,19,9,8,16,11,4,(20,2));ice('fu_d1',10,1,19,9,8,16,23,4,(20,7));ice('n1_lolo1',10,1,20,9,9,18,5,5,(21,6));ice('n1_lolo2',23,1,29,7,6,12,3,4,(24,8))
    bad=0
    for k,sp in F.items():
        try:e=KC.check(k,sp)
        except KC.Bad as x:e=[str(x)]
        print(k,'%dx%d'%(len(sp['rows'][0]),len(sp['rows'])),'ok' if not e else e);bad+=bool(e)
    if bad:return 1
    open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src','namcavedata.js'),'w',encoding='utf-8').write('/* made by tools/nam_floors.py: the floors of Pire lolo and of the terminal of Concepción */\nconst NMC_SPEC='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n')
main()

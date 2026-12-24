"""Ñampülekafe's maps, chapter 1 (Dec 22): the first half of Ülkantulayay, a lof in the snow -> src/namrows.js
Legend (the engine's): T tree, R ruka (3x2, door at x+1,y+1), F kütral, Z loom, C chest, S stairs, B block, O plate, G gate,
E stone door, % cave wall, _ cave floor, = path, " flowers, # rock, ~ water.
Run: python3 tools/nam_maps.py"""
import json, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'namrows.js')
class Grid:
    def __init__(s, w, h, fill='.'): s.w, s.h = w, h; s.g = [[fill] * w for _ in range(h)]
    def border(s, ch='T'):
        for x in range(s.w): s.g[0][x] = s.g[s.h - 1][x] = ch
        for y in range(s.h): s.g[y][0] = s.g[y][s.w - 1] = ch
    def put(s, x, y, ch):
        if 0 <= x < s.w and 0 <= y < s.h: s.g[y][x] = ch
    def rect(s, x0, y0, x1, y1, ch):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1): s.put(x, y, ch)
    def hline(s, y, x0, x1, ch): s.rect(x0, y, x1, y, ch)
    def vline(s, x, y0, y1, ch): s.rect(x, y0, x, y1, ch)
    def ruka(s, x, y): s.rect(x, y, x + 2, y + 1, 'R')
    def dots(s, ch, pts):
        for x, y in pts: s.put(x, y, ch)
    def rows(s): return [''.join(r) for r in s.g]
M = {}

# ---- n1_winkul: the snowy slope where the ring sets you down. 32x15. west: the ring back (1,8); east (row 8): the lof
g = Grid(32, 15); g.border()
g.hline(8, 0, 31, '='); g.put(0, 8, '.'); g.put(1, 8, '.')
for x0, y0 in [(2, 2), (9, 4), (21, 4), (3, 10), (17, 10)]: g.rect(x0, y0, x0 + 2 + (1 if x0 in (3, 17) else 0), y0 + 2, 'T')
g.rect(6, 1, 8, 2, 'T'); g.rect(22, 1, 25, 2, 'T')
g.dots('#', [(19, 2), (6, 4), (15, 5), (26, 5), (12, 9), (25, 11), (10, 13)])
g.dots('"', [(16, 1), (14, 3), (24, 3), (3, 6), (23, 6), (27, 9), (10, 11), (22, 13)])
g.put(29, 1, 'C'); g.put(27, 12, 'C')
M['n1_winkul'] = g.rows()

# ---- n1_lof: the lof in the snow. 34x15. west (row 8): the slope; north (cols 16-17): the rocky field and the cave
g = Grid(34, 15); g.border()
g.hline(8, 0, 33, '='); g.put(33, 8, 'T')
g.vline(16, 1, 7, '='); g.vline(17, 1, 7, '='); g.put(16, 0, '.'); g.put(17, 0, '.')
g.ruka(2, 2)     # Pewenray's ruka, door (3,3)
g.ruka(8, 2)     # the papay's ruka, door (9,3)
g.ruka(21, 2)    # the lonko's ruka (no door used)
g.ruka(26, 2)    # the weaver's ruka, door (27,3)
g.ruka(3, 10)    # a family ruka (no door used)
g.ruka(22, 10)   # the kona's ruka (no door used)
g.put(13, 5, 'F')   # the lof's kütral
g.put(6, 3, 'Z')    # the weaver's loom, out in the cold
g.vline(16, 9, 13, '='); g.put(16, 14, 'T')
g.dots('#', [(7, 12), (28, 12), (30, 5)])
g.dots('"', [(10, 6), (22, 6), (6, 9), (29, 10), (4, 13), (24, 13)])
g.rect(30, 10, 32, 13, 'T'); g.rect(1, 12, 1, 13, 'T')
M['n1_lof'] = g.rows()

# ---- n1_kura: the rocky field north of the lof, the cave mouth. 32x13. south (cols 16-17): the lof; the cave: S at (15,2)
g = Grid(32, 13); g.border()
g.vline(16, 3, 12, '='); g.vline(17, 3, 12, '='); g.put(16, 12, '.'); g.put(17, 12, '.')
g.rect(12, 1, 19, 2, '#'); g.put(15, 2, 'S'); g.put(16, 2, '.')
g.rect(2, 2, 5, 4, 'T'); g.rect(24, 2, 28, 4, 'T'); g.rect(3, 8, 6, 10, 'T'); g.rect(23, 8, 26, 10, 'T')
g.dots('#', [(9, 3), (21, 6), (10, 8), (29, 9), (8, 11), (20, 10)])
g.dots('"', [(7, 6), (27, 6), (12, 10), (2, 6)])
g.put(29, 2, 'C')
M['n1_kura'] = g.rows()

# ---- n1_lolo1: Pire lolo, floor 1. 22x11. In from the field at (1,5). Two blocks onto two plates lift the gate (9-10,5).
# The east room holds the stairs down in an alcove at (19,1), guarded by the first miniboss at (19,2).
M['n1_lolo1'] = [
    '%%%%%%%%%%%%%%%%%%%%%%',
    '%________%%_______%S%%',
    '%______O_%%_______%_%%',
    '%________%%_____C___%%',
    '%__B__B__%%_________%%',
    '_________GG_________%%',
    '%________%%_________%%',
    '%_O______%%__~~_____%%',
    '%________%%__~~_____%%',
    '%F_______%%_________%%',
    '%%%%%%%%%%%%%%%%%%%%%%']
# ---- n1_lolo2: floor 2. 22x11. Down from floor 1 to (19,2). A stone door (E at 10,5) answers only to the right word.
# Beyond it the second miniboss at (3,8) guards the stairs down at (2,9).
M['n1_lolo2'] = [
    '%%%%%%%%%%%%%%%%%%%%%%',
    '%_________%_______%S%%',
    '%_C_______%_______%_%%',
    '%_________%__________%',
    '%____~~___%_______~~_%',
    '%_________E__________%',
    '%____~~___%_______~~_%',
    '%_________%__________%',
    '%%________%_______C__%',
    '%%S%______%__________%',
    '%%%%%%%%%%%%%%%%%%%%%%']
# ---- n1_den: where the songs are kept. 18x13. Up the stairs at (8,11).
M['n1_den'] = [
    '%%%%%%%%%%%%%%%%%%',
    '%%%%%%%%%%%%%%%%%%',
    '%%%%%______%%%%%%%',
    '%%%%__________%%%%',
    '%%%____________%%%',
    '%%%____________%%%',
    '%%%%__________%%%%',
    '%%%%%%______%%%%%%',
    '%%%%%%%____%%%%%%%',
    '%%%%%%%____%%%%%%%',
    '%%%%%%%_F__%%%%%%%',
    '%%%%%%%_S_%%%%%%%%',
    '%%%%%%%%%%%%%%%%%%']
# ---- the rukas inside (Kuyfi's ruka interior, as in Pukem lof)
RUKA = ['%%%%%%%%%%%%%%', '%____________%', '%__Z_______C_%', '%______F_____%', '%____________%', '%___U________%', '%____________%', '%____________%', '%%%%%%__%%%%%%']
M['n1_ruka1'] = [r.replace('C', '_') for r in RUKA]
M['n1_ruka2'] = [r.replace('Z', '_') for r in RUKA]
M['n1_ruka3'] = [r.replace('C', '_').replace('U', '_') for r in RUKA]
for k, r in M.items():
    w = len(r[0]); assert all(len(x) == w for x in r), (k, [len(x) for x in r])
open(OUT, 'w', encoding='utf-8').write('/* built by tools/nam_maps.py: Ñampülekafe\'s maps, chapter 1 */\nObject.assign(KYROWS,' + json.dumps(M, ensure_ascii=False, separators=(',', ':')) + ');\n')
for k, r in M.items(): print(k, len(r[0]), 'x', len(r)); print('\n'.join(r))

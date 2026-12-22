"""Seated sheets at 2x (Dec 16) -> src/kuysitart.js (KYSIT).
Input: art/kuyfi/sit_<look>.png, Gemini sheets of 2 columns x 3 rows on magenta: row 1 seated facing the viewer (down),
row 2 facing LEFT, row 3 facing away (up); column 1 at rest, column 2 the idle (a nod). The figure includes its stool.
One scale per sheet: the seated front frame is SEAT x the look's standing 2x height (the stool's feet on the ground line).
Usage: python3 tools/kuyfi_sit.py [look ...]"""
import os, sys, json, io, base64
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out, largest_blob
from kuyfi_ow import uri, crisp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuysitart.js')
SEAT = 0.8; STAND = {'elder': 64}
def big_blobs(cell, frac=0.03):
    """Dec 18: keep every piece at least frac of the biggest (a basket set down beside the stool stays; specks go)"""
    a = cell.split()[3].point(lambda v: 255 if v > 0 else 0); w, h = cell.size; px = a.load(); lab = {}; comps = []
    for y0 in range(h):
        for x0 in range(w):
            if not px[x0, y0] or (x0, y0) in lab: continue
            st = [(x0, y0)]; lab[(x0, y0)] = len(comps); pts = []
            while st:
                x, y = st.pop(); pts.append((x, y))
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        X, Y = x + dx, y + dy
                        if 0 <= X < w and 0 <= Y < h and px[X, Y] and (X, Y) not in lab: lab[(X, Y)] = len(comps); st.append((X, Y))
            comps.append(pts)
    if not comps: return cell
    big = max(len(c) for c in comps); out = Image.new('RGBA', cell.size, (0, 0, 0, 0)); src = cell.load(); o = out.load()
    for c in comps:
        if len(c) >= big * frac:
            for x, y in c: o[x, y] = src[x, y]
    return out
def body_h(im):
    """height without thin poles (a spear, a staff above the head): from the first row at least 30% as wide as the widest"""
    a = im.split()[3]; w, h = im.size; px = a.load(); rows = [sum(1 for x in range(w) if px[x, y] > 40) for y in range(h)]
    m = max(rows) or 1; ys = [y for y, n in enumerate(rows) if n >= .3 * m]; ys2 = [y for y, n in enumerate(rows) if n > 0]
    return (ys2[-1] - ys[0] + 1) if ys else h
def stand_h(look):
    """the look's standing 2x height on the map, from its walk sheet (src/kuyowart.js), measured the same way"""
    s = open(os.path.join(ROOT, 'src', 'kuyowart.js'), encoding='utf-8').read(); d, _ = json.JSONDecoder().raw_decode(s[s.index('{'):])
    im = Image.open(io.BytesIO(base64.b64decode(d[look]['down'][0].split(',', 1)[1]))).convert('RGBA'); return body_h(im)
def sheet(path, target):
    im = key_out(Image.open(path)); w, h = im.size; cw, ch = w // 2, h // 3
    cells = [[big_blobs(im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))) for c in range(2)] for r in range(3)]
    bbs = [[cl.getbbox() for cl in row] for row in cells]
    k = target / body_h(cells[0][0]); out = {}
    for r, d in enumerate(['down', 'left', 'up']):
        x0 = min(b[0] for b in bbs[r]); y0 = min(b[1] for b in bbs[r]); x1 = max(b[2] for b in bbs[r]); y1 = max(b[3] for b in bbs[r])
        out[d] = [uri(crisp(cl.crop((x0, y0, x1, y1)).resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.LANCZOS))) for cl in cells[r]]
    return out
def main(looks):
    data = {}
    if os.path.exists(OUT):
        s = open(OUT, encoding='utf-8').read(); data, _ = json.JSONDecoder().raw_decode(s[s.index('{'):])
    if not looks: looks = sorted(f[4:-4] for f in os.listdir(SRC) if f.startswith('sit_') and f.endswith('.png'))
    for lk in looks:
        data[lk] = sheet(os.path.join(SRC, 'sit_' + lk + '.png'), round((STAND[lk] if lk in STAND else stand_h(lk)) * SEAT)); print(lk, 'ok')
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/kuyfi_sit.py from art/kuyfi/sit_<look>.png: seated NPCs at 2x (down / left / up; rest, nod) */\nconst KYSIT=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data), 'looks')
if __name__ == '__main__': main(sys.argv[1:])

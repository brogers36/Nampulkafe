"""Overworld walk sheets at twice the detail (Dec 13) -> src/kuyowart.js (KYOW).
Input: art/kuyfi/ow_<look>.png, Gemini sheets of 4 columns x 3 rows on magenta: row 1 walking toward the viewer (down),
row 2 walking to the LEFT, row 3 walking away (up); four frames each (stand, step, stand, other step).
Each sheet is cut at ONE scale (the standing front frame gets the height of that look's 2x cutscene body, 64 px for an adult) and each
row is cropped to one common box, so a walk does not jitter and the feet stay on the ground line.
Usage: python3 tools/kuyfi_ow.py [look ...]   (no arguments: every ow_*.png)"""
import os, sys, json, io, base64
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out, largest_blob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuyowart.js')
HEAD = '/* built by tools/kuyfi_ow.py from art/kuyfi/ow_<look>.png: overworld walk sheets at 2x (down / left / up, four frames each) */\n'
TARGET = 64
DEFR = {'liwen'}   # Dec 18: magenta caught in the dark braids (no magenta of her own): kuyfi_walk.defringe, deep
DIRS = ['down', 'left', 'up']
# looks whose 2x walk art already exists in another sheet: (file, row order, height of the standing front frame)
EXTRA = {'nawel': ('nawel_walk.png', ['down', 'up', 'left'], 62)}   # Nawel's own Gemini walk sheet (Dec 12), drawn at 31 px in the classic frame

def uri(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def crisp(im):
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            c = px[x, y]; px[x, y] = (c[0], c[1], c[2], 255 if c[3] > 110 else 0)
    return im

def col_spans(im, y0, y1, cw):
    """the four figures of a row by the empty columns between them (Gemini does not always keep to the 4-column grid,
    e.g. ow_seba's last column starts left of the cell line); the plain grid when the row does not split into four"""
    a = im.split()[3].crop((0, y0, im.width, y1)); w = im.width
    occ = [a.crop((x, 0, x + 1, a.height)).getbbox() is not None for x in range(w)]
    runs = []; x = 0
    while x < w:
        if occ[x]:
            s = x
            while x < w and occ[x]: x += 1
            if runs and s - runs[-1][1] < 6: runs[-1] = (runs[-1][0], x)
            else: runs.append((s, x))
        else: x += 1
    if len(runs) == 4: return [(max(0, s - 2), min(w, e + 2)) for s, e in runs]
    return [(c * cw, (c + 1) * cw) for c in range(4)]

def sheet(path, dirs=DIRS, target=TARGET, defr=False):
    im = key_out(Image.open(path)); w, h = im.size; cw, ch = w // 4, h // 3
    cells = [[largest_blob(im.crop((x0, r * ch, x1, (r + 1) * ch))) for x0, x1 in col_spans(im, r * ch, (r + 1) * ch, cw)] for r in range(3)]
    bbs = [[cl.getbbox() for cl in row] for row in cells]
    if any(b is None for row in bbs for b in row): raise ValueError('an empty cell in ' + path)
    k = target / (bbs[0][0][3] - bbs[0][0][1])          # the standing front frame sets the scale for the whole sheet
    out = {}
    for r, d in enumerate(dirs):
        x0 = min(b[0] for b in bbs[r]); y0 = min(b[1] for b in bbs[r]); x1 = max(b[2] for b in bbs[r]); y1 = max(b[3] for b in bbs[r])
        fr = []
        for cl in cells[r]:
            c = cl.crop((x0, y0, x1, y1)); W = max(1, round(c.width * k)); H = max(1, round(c.height * k))
            f2 = crisp(c.resize((W, H), Image.LANCZOS))
            if defr:
                from kuyfi_walk import defringe; f2 = defringe(f2, True)
            fr.append(uri(f2))
        out[d] = fr
    return out

def cc_heights():
    """the height of each look's 2x cutscene body (front), so a child stays a child and the kuku keeps her height"""
    try:
        t = open(os.path.join(ROOT, 'src', 'gemini.js'), encoding='utf-8').read(); i = t.index('{'); d, _ = json.JSONDecoder().raw_decode(t[i:])
        return {k: Image.open(io.BytesIO(base64.b64decode(v['down'].split(',')[1]))).size[1] for k, v in d.get('cc', {}).items() if 'down' in v}
    except Exception as e:
        print('no cc heights:', e); return {}

def main(looks):
    data = {}
    if os.path.exists(OUT):
        s = open(OUT, encoding='utf-8').read(); i = s.index('{')
        data, _ = json.JSONDecoder().raw_decode(s[i:])
    global CCH; CCH = cc_heights()
    if not looks: looks = sorted(f[3:-4] for f in os.listdir(SRC) if f.startswith('ow_') and f.endswith('.png')) + sorted(EXTRA)
    for lk in looks:
        if lk in EXTRA and not os.path.exists(os.path.join(SRC, 'ow_' + lk + '.png')):
            f, dirs, hh = EXTRA[lk]; data[lk] = sheet(os.path.join(SRC, f), dirs, hh); print(lk, 'ok (from', f + ')'); continue
        p = os.path.join(SRC, 'ow_' + lk + '.png')
        if not os.path.exists(p): print('missing', p); continue
        hh = CCH.get(lk, TARGET); data[lk] = sheet(p, DIRS, hh, lk in DEFR); print(lk, 'ok', hh)
    open(OUT, 'w', encoding='utf-8').write(HEAD + 'const KYOW=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data), 'looks')

if __name__ == '__main__':
    main(sys.argv[1:])

"""Overworld walk sheets for Kuyfi's own wekufü (Dec 18) -> src/kuywalkart.js (KWALK).
Input: art/kuyfi/walk/walk_<t>.png, Gemini sheets of 4 columns x 4 rows on magenta, in Kewün's order:
row 1 walk LEFT, row 2 walk toward (D), row 3 walk away (U), row 4 run LEFT (R).
Size: art/kuyfi/walk/heights.json holds, per wekufü and map size (16 regular, 22 mini), the body height of its still
overworld sprite (measured in the game). The walking body is WALK x that height; every frame of a sheet shares one
scale (from the first walk-left frame), and is stored at 2x so the 2x overworld draws it at full detail.
Each row is cut to the union of its four frames, so the feet stay on one ground line.
Usage: python3 tools/kuyfi_walk.py [t ...]"""
import os, sys, json
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out
from kuyfi_ow import uri, crisp
from kuyfi_sit import big_blobs, body_h
import io, base64
DEEP = {'fiura', 'ed_late'}   # magenta specks caught inside the hair / limbs too, not only on the edge (no magenta of their own)
def defringe(im, deep=False):
    """Dec 18: magenta left on the edges (a blend with the background that key_out kept): any pixel within two of the
    transparent area whose red and blue both stand well above its green loses the magenta (r, b brought down to green's
    level, a dark outline tone), and a faint one goes"""
    im = im.copy(); px = im.load(); w, h = im.size; a = [[px[x, y][3] for x in range(w)] for y in range(h)]
    near = lambda x, y: any(0 <= x + dx < w and 0 <= y + dy < h and a[y + dy][x + dx] == 0 for dx in (-2, -1, 0, 1, 2) for dy in (-2, -1, 0, 1, 2))
    for y in range(h):
        for x in range(w):
            r, g, b, al = px[x, y]
            if al == 0 or not (r > g + 28 and b > g + 28 and abs(r - b) < 90): continue
            if not deep and not near(x, y): continue
            if al < 150: px[x, y] = (0, 0, 0, 0)
            else: m = g + 12; px[x, y] = (min(r, m), g, min(b, m), al)
    return im
def wuri(im):
    """WebP, lossless (pixel art stays exact), about a third of the PNG"""
    b = io.BytesIO(); im.save(b, 'WEBP', lossless=True, quality=100, method=6); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi', 'walk'); OUT = os.path.join(ROOT, 'src', 'kuywalkart.js')
WALK = 0.92
ORDER = {'basilisko': {'L': [1, 2, 1, 2]}}   # Gemini coiled the tail in frames 1 and 4 of its walk: the two stepping frames loop
def sheet(t, sizes):
    im = key_out(Image.open(os.path.join(SRC, 'walk_' + t + '.png'))); w, h = im.size; cw, ch = w // 4, h // 4
    cells = [[big_blobs(im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))) for c in range(4)] for r in range(4)]
    base = body_h(cells[0][0]); out = {}
    for sz, hh in sizes.items():
        k = 2 * WALK * hh['body'] / base; o = {}
        for r, d in enumerate(['L', 'D', 'U', 'R']):
            bbs = [cl.getbbox() for cl in cells[r]]
            x0 = min(b[0] for b in bbs); y0 = min(b[1] for b in bbs); x1 = max(b[2] for b in bbs); y1 = max(b[3] for b in bbs)
            fr = [wuri(defringe(crisp(cl.crop((x0, y0, x1, y1)).resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.LANCZOS)), t in DEEP)) for cl in cells[r]]
            o[d] = [fr[i] for i in ORDER.get(t, {}).get(d, [0, 1, 2, 3])]
        out[sz] = o
    return out
def main(ts):
    H = json.load(open(os.path.join(SRC, 'heights.json')))
    data = {}
    if os.path.exists(OUT):
        s = open(OUT, encoding='utf-8').read(); data, _ = json.JSONDecoder().raw_decode(s[s.index('{'):])
    if not ts: ts = sorted(f[5:-4] for f in os.listdir(SRC) if f.startswith('walk_') and f.endswith('.png'))
    for t in ts:
        if t not in H: print(t, 'no height: skipped'); continue
        data[t] = sheet(t, H[t]); print(t, 'ok', list(H[t]))
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/kuyfi_walk.py from art/kuyfi/walk/walk_<t>.png: Kuyfi wekufü walking on the map, at 2x (L walk left, D toward, U away, R run left) */\nconst KWALK=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data))
if __name__ == '__main__': main(sys.argv[1:])

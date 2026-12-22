"""The three stones of the time eddy (Dec 17): art/kuyfi/land_eddy_stones.png (three objects left to right on magenta:
Antüray's pile, the old count stone, the eddy's mouth) -> src/kuyeddyart.js (RMSTONE = {pile, count, mouth}), each at the
2x overworld detail, about a tile and a half wide. src/kuyeddy.js stands them on their tiles.
Usage: python3 tools/kuyfi_eddy_stones.py"""
import os, sys, json, base64, io
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kuyfi_sprites import key_out
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
im = key_out(Image.open(os.path.join(ROOT, 'art', 'kuyfi', 'land_eddy_stones.png')))
W, H = im.size; a = im.split()[3]
cols = [any(a.getpixel((x, y)) > 40 for y in range(0, H, 3)) for x in range(W)]
spans = []; x = 0
while x < W:
    if cols[x]:
        s = x
        while x < W and cols[x]: x += 1
        spans.append((s, x))
    x += 1
# merge spans separated by small gaps (the mouth's ring of light)
m = []
for s in spans:
    if m and s[0] - m[-1][1] < W * 0.03: m[-1] = (m[-1][0], s[1])
    else: m.append(s)
m = sorted(m, key=lambda s: s[1] - s[0], reverse=True)[:3]; m.sort()
out = {}
for name, (x0, x1), w in zip(['pile', 'count', 'mouth'], m, [44, 50, 46]):
    c = im.crop((x0, 0, x1, H)); c = c.crop(c.getbbox())
    h = round(c.height * w / c.width); c = c.resize((w, h), Image.LANCZOS)
    px = c.load()
    for yy in range(c.height):
        for xx in range(c.width):
            r, g, b, al = px[xx, yy]; px[xx, yy] = (r, g, b, 0 if al < 110 else 255)
    bf = io.BytesIO(); c.save(bf, 'PNG'); out[name] = 'data:image/png;base64,' + base64.b64encode(bf.getvalue()).decode(); print(name, c.size)
open(os.path.join(ROOT, 'src', 'kuyeddyart.js'), 'w').write('/* built by tools/kuyfi_eddy_stones.py */\nconst RMSTONE=' + json.dumps(out) + ';\n')

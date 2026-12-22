"""The tower's body in the arm section of the climb (kx2), Gemini Dec 16: art/kuyfi/tw_body_kx2.png, painted over the game's
silhouette at about 34.5 px a tile (33 x 40 tiles) -> src/kuybodyart.js (KXBODY: body, glow), in game pixels (16 a tile).
glow: only the thin violet seams in the stone (not the violet of the breastplate), for the tower's heartbeat."""
import os, sys, io, json, base64
import numpy as np
from PIL import Image, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import kuyfi_sprites as KS
ROOT = os.path.dirname(HERE); SRC = os.path.join(ROOT, 'art', 'kuyfi', 'tw_body_kx2_hands.png')   # Dec 16 (2): the whole figure, arms and hands in one piece
OUT = os.path.join(ROOT, 'src', 'kuybodyart.js')
W, H = 33 * 16, 40 * 16
src = Image.open(SRC).convert('RGB')
im = KS.key_out(src)
a = np.array(src).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
mag = (r > 200) & (b > 200) & (g < 90)
vio = (~mag) & (b > 120) & (b - g > 55) & (r - g > 25) & (b >= r - 10)
dens = np.array(Image.fromarray((vio * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(14))).astype(float) / 255
gold = (r > 150) & (g > 100) & (b < 110) & (r > b + 60)
near = lambda m, k: np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(k))) > 0
seam = vio & (dens < .33) & ~near(gold, 41) & ~near(mag, 15)   # not the breastplate's violet between the gold, not the fringe at the outline
gl = np.zeros(a.shape[:2] + (4,), np.uint8); gl[seam] = (225, 175, 255, 255)
glow = Image.fromarray(gl, 'RGBA').resize((W, H), Image.BOX)
body = im.resize((W, H), Image.LANCZOS)
body2 = im.resize((W * 2, H * 2), Image.LANCZOS); body2 = Image.merge('RGBA', (*body2.convert('RGB').filter(ImageFilter.UnsharpMask(1.2, 70, 2)).split(), body2.getchannel('A'))); glow2 = Image.fromarray(gl, 'RGBA').resize((W * 2, H * 2), Image.BOX)   # the climb at 2x (sharper)
# Dec 16 (2): the painting's own outline is the body: which tiles can be walked on (most of the tile's middle inside it)
# and which are painted (any of it inside); the neck above 10.4 tiles is the game's stone, three tiles wide
A = np.array(im.getchannel('A').resize((33 * 8, 40 * 8), Image.BOX)) > 100
walk, paint = [], []
for y in range(40):
    wr, pr = '', ''
    for x in range(33):
        t = A[y * 8:(y + 1) * 8, x * 8:(x + 1) * 8]; neck = 15 <= x <= 17 and y <= 10
        wr += '_' if (t[2:6, 2:6].mean() > .6 or neck) else '%'; pr += '1' if (t.any() or neck) else '0'
    walk.append(wr); paint.append(pr)
out = {'walk': walk, 'paint': paint}
for k, i in [('body', body), ('glow', glow), ('body2', body2), ('glow2', glow2)]:
    bb = io.BytesIO(); i.save(bb, 'PNG'); out[k] = 'data:image/png;base64,' + base64.b64encode(bb.getvalue()).decode(); print(k, i.size, len(bb.getvalue()))
print('seam px', int(seam.sum()), 'violet px', int(vio.sum()))
open(OUT, 'w').write('/* built by tools/kuyfi_body.py: the tower\'s body under the arm section of the climb (kx2) */\nconst KXBODY=' + json.dumps(out) + ';\n')

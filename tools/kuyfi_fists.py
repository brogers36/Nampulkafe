"""The two hands at the ends of the arms in the climb (kx2), Gemini Dec 16: art/kuyfi/tw_fist_left.png, tw_fist_right.png
(magenta keyed out) -> src/kuyfistart.js (KXFIST: left, right), 80 px wide (the five tiles of the hand), in game pixels."""
import os, sys, io, json, base64
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import kuyfi_sprites as KS
ROOT = os.path.dirname(HERE); SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuyfistart.js')
out = {}
for k in ['left', 'right']:
    im = KS.key_out(Image.open(os.path.join(SRC, 'tw_fist_' + k + '.png'))); im = im.crop(im.getbbox())
    for W, key in [(80, k), (160, k + '2')]:
        h = round(im.height * W / im.width); b = io.BytesIO(); KS.crisp(im.resize((W, h), Image.LANCZOS)).save(b, 'PNG')
        out[key] = 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode(); print(key, W, h)
open(OUT, 'w').write('/* built by tools/kuyfi_fists.py: the hands at the ends of the arms (kx2) */\nconst KXFIST=' + json.dumps(out) + ';\n')

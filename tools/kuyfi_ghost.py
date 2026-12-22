"""The rest of her body behind each section of the climb (ChatGPT, Dec 16; Brandon's set, the reference-faithful ones):
art/kuyfi/tw_ghost_kx1..5.png, each painted around its section's layout (docs/refs_ghost/layout_kxN.png, 48 px a tile)
-> src/kuyghostart.js (KXGHOST): the painting without the climbable stone (the game draws its own over it), in game pixels."""
import os, sys, io, json, base64
import numpy as np
from PIL import Image, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import kuyfi_sprites as KS
ROOT = os.path.dirname(HERE); OUT = os.path.join(ROOT, 'src', 'kuyghostart.js')
out = {}
for i in range(1, 6):
    src = Image.open(os.path.join(ROOT, 'art', 'kuyfi', f'tw_ghost_kx{i}.png')).convert('RGB')
    lay = np.array(Image.open(os.path.join(ROOT, 'docs', 'refs_ghost', f'layout_kx{i}.png')).convert('RGB')).astype(int)
    stone = ~((lay[..., 0] > 200) & (lay[..., 2] > 200) & (lay[..., 1] < 90))
    stone = np.array(Image.fromarray((stone * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0
    im = KS.key_out(src); a = np.array(im); a[stone, 3] = 0
    im = Image.fromarray(a, 'RGBA').resize((src.width * 2 // 3, src.height * 2 // 3), Image.LANCZOS)   # Dec 16: kept at 2x (the climb's 2x layer); 1x draws it scaled down
    b = io.BytesIO(); im.save(b, 'PNG'); out['kx%d' % i] = 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode(); print(i, im.size, len(b.getvalue()))
open(OUT, 'w').write('/* built by tools/kuyfi_ghost.py: the rest of her body behind each section of the climb */\nconst KXGHOST=' + json.dumps(out) + ';\n')

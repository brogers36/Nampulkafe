"""Kallfütrewa's walk sheet (Brandon's art, made for Kewün on Dec 21, given to Ñampülekafe as the wanderer's helper) -> src/namart.js
Input: art/nam/walk_kallfutrewa.png, 4 columns x 4 rows on magenta: row 1 walk LEFT, row 2 toward (D), row 3 away (U), row 4 run LEFT.
Each row is cut to the union of its four frames (the paws stay on one ground line) and scaled so the side view stands HSIDE map
pixels tall; every frame is stored at 2x (the 2x overworld draws it at full detail) and the game makes the 1x copy itself.
Usage: python3 tools/nam_dog.py"""
import os, sys, io, base64, json
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out
from kuyfi_sit import big_blobs
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'nam', 'walk_kallfutrewa.png'); OUT = os.path.join(ROOT, 'src', 'namart.js')
HSIDE = 24   # the side view, tail flame included, in map pixels (a person is about 31, Kewün's dog about 16: he is a big spirit dog)
def wuri(im):
    b = io.BytesIO(); im.save(b, 'WEBP', lossless=True, quality=100, method=6); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
def main():
    im = key_out(Image.open(SRC)); w, h = im.size; cw, ch = w // 4, h // 4
    cells = [[big_blobs(im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))) for c in range(4)] for r in range(4)]
    b0 = cells[0][0].getbbox(); k = 2 * HSIDE / (b0[3] - b0[1]); out = {}
    for r, d in enumerate(['L', 'D', 'U', 'R']):
        bbs = [cl.getbbox() for cl in cells[r]]
        x0 = min(b[0] for b in bbs); y0 = min(b[1] for b in bbs); x1 = max(b[2] for b in bbs); y1 = max(b[3] for b in bbs)
        out[d] = [wuri(cl.crop((x0, y0, x1, y1)).resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.NEAREST if k > 1 else Image.LANCZOS)) for cl in cells[r]]
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/nam_dog.py from art/nam/walk_kallfutrewa.png: Kallfütrewa walking, at 2x (L walk left, D toward, U away, R run left) */\nconst NMDOG=' + json.dumps(out, separators=(',', ':')) + ';\n')
    print('namart.js', os.path.getsize(OUT) // 1024, 'KB')
main()

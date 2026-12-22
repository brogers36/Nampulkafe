"""The damaging orders' hit animations (Gemini, Dec 17): art/kuyfi/fx_<root>.png, six square frames side by side on magenta,
and fx_kutrantu_icon.png (two frames: the sickness bubbles) -> src/kuyvfx.js (RMVFX = {root: [frame data URIs]}).
Frames are cut whole (not trimmed) so the animation stays put; 128 px a frame (drawn at 64 in the battle's logical size).
Usage: python3 tools/kuyfi_vfx.py"""
import os, sys, json, base64, io
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def key_out(im):
    # magenta key: clear near #FF00FF; edge pixels (art blended into the magenta) keep a falling alpha and take
    # their colour from the nearby clean pixels, so no pink fringe or pink-tinted dust is left
    import numpy as np, cv2
    a = np.asarray(im.convert('RGB')).astype(np.int16); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = np.minimum(r, b) - g
    al = np.clip((70 - m) / 70.0, 0, 1); al[m <= 0] = 1
    clean = (m <= 0).astype(np.float32)
    rgb = a.astype(np.float32)
    k = (9, 9); w = cv2.blur(clean, k); col = cv2.blur(rgb * clean[..., None], k) / np.maximum(w, 1e-4)[..., None]
    out = np.where((m > 0)[..., None] & (w > 0.02)[..., None], col, rgb)
    out = np.where((m > 0)[..., None] & (w <= 0.02)[..., None], np.stack([np.maximum(r - m, 0), g, np.maximum(b - m, 0)], -1), out)
    rgba = np.dstack([np.clip(out, 0, 255), al * 255]).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SHEETS = {'amutu': ('fx_amutu', 6), 'lef': ('fx_lef', 6), 'trana': ('fx_trana', 6), 'trafo': ('fx_trafo', 6), 'wüñotreka': ('fx_wunotreka', 6), 'kutrantu': ('fx_kutrantu', 6), 'sick': ('fx_kutrantu_icon', 2), 'pifilka': ('fx_kura_pifilka', 6)}
out = {}
for k, (f, n) in SHEETS.items():
    p = os.path.join(ROOT, 'art', 'kuyfi', f + '.png')
    if not os.path.exists(p): continue
    im = Image.open(p).convert('RGB'); W, H = im.size; cw = W // n; fr = []
    sz = 64 if k == 'sick' else 128
    for i in range(n):
        c = key_out(im.crop((i * cw, 0, (i + 1) * cw, H)))
        s = min(cw, H); c = c.crop(((cw - s) // 2, (H - s) // 2, (cw - s) // 2 + s, (H - s) // 2 + s)).resize((sz, sz), Image.LANCZOS)
        px = c.load()
        for y in range(sz):
            for x in range(sz):
                r, g, b, a = px[x, y]
                if a < 40: px[x, y] = (0, 0, 0, 0)
        bf = io.BytesIO(); c.save(bf, 'PNG'); fr.append('data:image/png;base64,' + base64.b64encode(bf.getvalue()).decode())
    out[k] = fr; print(k, n, 'frames')
open(os.path.join(ROOT, 'src', 'kuyvfx.js'), 'w', encoding='utf-8').write('/* built by tools/kuyfi_vfx.py */\nconst RMVFX=' + json.dumps(out, ensure_ascii=False) + ';\n')

"""The 13 finale/epilogue pictures that still show Llanka: crops for Gemini, and pasting its hero back (Dec 17).
Gemini drifts when it redraws a whole picture, so it only ever gets a crop around the hero, and only the hero's own box
(PASTE) is taken back from what it returns; the rest of the picture stays the original, pixel for pixel. Before pasting,
Gemini's crop is registered onto the original crop (cv2 ECC, affine), so a small shift or scale in its answer does not
leave a seam; the paste box is feathered.
  python3 tools/kuyfi_herocrops.py crops          -> docs/refs_hero_crops/crop_<k>.png (+ a preview with the paste box)
  python3 tools/kuyfi_herocrops.py paste [keys]   -> art/kuyfi/hero_crops/<k>_<hero>.png (Gemini) into art/kuyfi/ilu_<k>_<hero>.png
Boxes are fractions of the picture: (x0, y0, x1, y1)."""
import os, sys, json
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ART = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'docs', 'refs_hero_crops'); GEM = os.path.join(ART, 'hero_crops')
HEROES = ['millaray', 'ayelen', 'kallfurungi', 'lienkura']
PASTE = {   # the hero's own box (what is taken back), a little larger than the figure
 'barrier': (.28, .44, .405, .80), 'deep': (.285, .60, .38, .94), 'epilogue_city_walk': (.32, .68, .39, .99),
 'epilogue_mate_overlook': (.20, .57, .34, .96), 'epilogue_ngillatun': (.23, .48, .33, .93), 'epilogue_starlight': (.41, .58, .50, .94),
 'finale_dawn': (.28, .58, .392, .91), 'finale_song_01': (.28, .58, .385, .90), 'finale_song_02': (.29, .50, .392, .82),   # Dec 17: widened after the crops were cut, to take the hero's hand on the kuku too (crops.json keeps the crops Gemini got)
 'first_end': (.38, .67, .485, .96), 'kuku_reveal': (.505, .08, .74, .97), 'scatter': (.45, .73, .493, .96), 'spiral': (.52, .38, .79, .88)}
CLEAN = {   # Dec 17: Gemini kept Llanka's spear (and the hand on it) in the barrier crops: painted out after the paste (pixels of the full picture)
 'deep': [[(756, 738), (780, 738), (780, 918), (756, 918)]],
 'barrier': [[(810, 540), (848, 540), (848, 650), (834, 650), (834, 905), (812, 905), (812, 650), (810, 650)]]}
BLACK = {'ayelen'}   # her dress and leggings are black, never navy: any blue in the dark pixels of her box is taken out
RATIOS = [(1, 1), (3, 4), (4, 3), (2, 3), (9, 16), (16, 9)]
def crop_box(k, W, H):
    x0, y0, x1, y1 = PASTE[k]; bw, bh = (x1 - x0) * W, (y1 - y0) * H
    m = max(bw, bh) * .9 + 60; cw0, ch0 = bw + m, bh + m; cx, cy = (x0 + x1) / 2 * W, (y0 + y1) / 2 * H
    best = None
    for a, b in RATIOS:
        r = a / b; cw, ch = (cw0, cw0 / r) if cw0 / ch0 > r else (ch0 * r, ch0)
        if ch > H: ch = H; cw = ch * r
        if cw > W: cw = W; ch = cw / r
        if cw < bw or ch < bh: continue
        if best is None or cw * ch < best[0]: best = (cw * ch, cw, ch, (a, b))
    _, cw, ch, rat = best
    L = min(max(0, cx - cw / 2), W - cw); T = min(max(0, cy - ch / 2), H - ch)
    return tuple(int(round(v)) for v in (L, T, L + cw, T + ch)), rat
def crops():
    os.makedirs(OUT, exist_ok=True); info = {}
    for k in PASTE:
        im = Image.open(os.path.join(ART, 'ilu_' + k + '.png')).convert('RGB'); W, H = im.size
        box, rat = crop_box(k, W, H); c = im.crop(box); s = 1024 / max(c.size)
        c2 = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS); c2.save(os.path.join(OUT, 'crop_' + k + '.png'))
        x0, y0, x1, y1 = PASTE[k]; pv = c2.copy(); d = ImageDraw.Draw(pv)
        d.rectangle([(x0 * W - box[0]) * s, (y0 * H - box[1]) * s, (x1 * W - box[0]) * s, (y1 * H - box[1]) * s], outline=(255, 230, 0), width=4)
        pv.save(os.path.join(OUT, 'preview_' + k + '.jpg'), quality=85)
        info[k] = {'box': box, 'ratio': '%d:%d' % rat, 'size': c2.size}; print(k, box, '%d:%d' % rat, c2.size)
    json.dump(info, open(os.path.join(OUT, 'crops.json'), 'w'), indent=1)
def register(src, ref):
    import cv2
    a = cv2.cvtColor(np.asarray(ref), cv2.COLOR_RGB2GRAY).astype(np.float32); b = cv2.cvtColor(np.asarray(src), cv2.COLOR_RGB2GRAY).astype(np.float32)
    M = np.eye(2, 3, dtype=np.float32)
    try:
        _, M = cv2.findTransformECC(a, b, M, cv2.MOTION_AFFINE, (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-5), None, 5)
        out = cv2.warpAffine(np.asarray(src), M, (ref.width, ref.height), flags=cv2.INTER_LINEAR + cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
        return Image.fromarray(out), M
    except cv2.error:
        return src, None
def fix(out, k, h, W, H):
    import cv2
    a = np.asarray(out).copy()
    if h in BLACK:
        x0, y0, x1, y1 = PASTE[k]; X0, Y0, X1, Y1 = int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)
        r = a[Y0:Y1, X0:X1].astype(int); lum = r.mean(2); blue = (r[..., 2] > r[..., 0] + 8) & (lum < 95)
        o = np.asarray(Image.open(os.path.join(ART, 'ilu_' + k + '.png')).convert('RGB'))[Y0:Y1, X0:X1].astype(int)
        blue &= np.abs(r - o).mean(2) > 28   # only the new figure (what changed), never the night sky around her
        g = (lum * .9).astype(int); r[blue] = np.stack([g, g, g], -1)[blue]; a[Y0:Y1, X0:X1] = r.astype(np.uint8)
    if k in CLEAN:
        m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
        for poly in CLEAN[k]: d.polygon(poly, fill=255)
        a = cv2.inpaint(a, np.asarray(m), 7, cv2.INPAINT_TELEA)
    return Image.fromarray(a)
def paste(keys):
    info = json.load(open(os.path.join(OUT, 'crops.json')))
    for k in keys or PASTE:
        im = Image.open(os.path.join(ART, 'ilu_' + k + '.png')).convert('RGB'); W, H = im.size; box = tuple(info[k]['box'])
        orig = im.crop(box)
        for h in HEROES:
            f = os.path.join(GEM, k + '_' + h + '.png')
            if not os.path.exists(f): continue
            g = Image.open(f).convert('RGB').resize(orig.size, Image.LANCZOS); g, M = register(g, orig)
            x0, y0, x1, y1 = PASTE[k]; pb = (int(x0 * W) - box[0], int(y0 * H) - box[1], int(x1 * W) - box[0], int(y1 * H) - box[1])
            feather = max(4, int(min(pb[2] - pb[0], pb[3] - pb[1]) * .06))
            mask = Image.new('L', orig.size, 0); ImageDraw.Draw(mask).rectangle([pb[0] + feather, pb[1] + feather, pb[2] - feather, pb[3] - feather], fill=255)
            mask = mask.filter(ImageFilter.GaussianBlur(feather / 2))
            out = im.copy(); out.paste(Image.composite(g, orig, mask), box[:2])
            out = fix(out, k, h, W, H)
            out.save(os.path.join(ART, 'ilu_' + k + '_' + h + '.png')); print(k, h, 'registered' if M is not None else 'NOT registered (check by eye)')
if __name__ == '__main__':
    if sys.argv[1:2] == ['crops']: crops()
    else: paste(sys.argv[2:])

"""Landscape objects at 2x (Dec 13 pilot: the lof) -> src/kuyland.js (KYLAND).
Input: art/kuyfi/land_<group>.png, Gemini drawings on magenta; a group sheet holds its variants side by side (GROUPS).
Each drawing is fitted into exactly twice the box of the classic object (tools/land_boxes.json, exported from the game),
standing on the same ground line and centred the same way, so it takes the classic object's place pixel for pixel.
Usage: python3 tools/kuyfi_land.py"""
import os, sys, json, io, base64
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out, largest_blob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuyland.js')
# file land_<name>.png -> the keys of its variants, left to right. A key ending in @<region> is used only in that region
# (the snowy ones of Pukem, the autumn koyam of Rimü); the plain key everywhere else.
GROUPS = {
  'tree_pewen': ['tree_pewen_0@pukem', 'tree_pewen_1@pukem', 'tree_pewen_2@pukem'], 'rock': ['rock_0@pukem', 'rock_1@pukem'], 'ruka_3x2': ['ruka_3x2@pukem'],   # the lof pilot: winter
  'tree_pewen_bare': ['tree_pewen_0', 'tree_pewen_1', 'tree_pewen_2'], 'rock_bare': ['rock_0', 'rock_1'], 'ruka_3x2_bare': ['ruka_3x2'], 'ruka_2x2': ['ruka_2x2'],
  'tree_koyam': ['tree_koyam_0', 'tree_koyam_1', 'tree_koyam_2'], 'tree_koyam_autumn': ['tree_koyam_0@rimu', 'tree_koyam_1@rimu', 'tree_koyam_2@rimu'],
  'tree_lafken': ['tree_lafken_0', 'tree_lafken_1', 'tree_lafken_2'], 'tree_mawida': ['tree_mawida_0', 'tree_mawida_1', 'tree_mawida_2'],
  'kulon': ['kulon_0', 'kulon_1'], 'pick_diwen': ['pick_diwen_0', 'pick_diwen_1'], 'board': ['board'],
  # Santiago of another time (Dec 14): drawn on GREEN, since the city is full of magenta neon; used only in the future city
  'lamp': ['lamp@future'], 'stall': ['stall_0@future', 'stall_1@future', 'stall_2@future'], 'shelter': ['shelter@future'],
  'car': ['car_0@future', 'car_1@future', 'car_2@future'], 'moto': ['moto@future'], 'bus': ['bus@future'],
  'metro_stair': ['metro_stair@future'], 'metro_totem': ['metro_totem@future'],
  'tree_koyam_future': ['tree_koyam_0@future', 'tree_koyam_1@future', 'tree_koyam_2@future'],
  'tree_koyam_eddy': ['tree_koyam_0@eddy', 'tree_koyam_1@eddy', 'tree_koyam_2@eddy'], 'ruka_3x2_eddy': ['ruka_3x2@eddy']}   # Dec 17: the time eddy (its three stones are cut by src/kuyeddy.js's tool step when they come)
GREEN = {g for g, ks in GROUPS.items() if all(k.endswith('@future') for k in ks)}
BOX = json.load(open(os.path.join(HERE, 'land_boxes.json')))

def uri(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def fit(obj, key):
    key = key.split('@')[0]
    w, h, (x0, y0, x1, y1) = BOX[key]['w'], BOX[key]['h'], BOX[key]['bb']
    bw, bh = (x1 - x0) * 2, (y1 - y0) * 2
    k = min(bw / obj.width, bh / obj.height); W = max(1, round(obj.width * k)); H = max(1, round(obj.height * k))
    o = obj.resize((W, H), Image.LANCZOS); px = o.load()
    for y in range(H):
        for x in range(W):
            c = px[x, y]; px[x, y] = (c[0], c[1], c[2], 255 if c[3] > 110 else 0)
    cv = Image.new('RGBA', (w * 2, h * 2), (0, 0, 0, 0))
    cv.paste(o, (x0 * 2 + (bw - W) // 2, y1 * 2 - H), o)          # centred in the classic box, standing on its bottom line
    return cv

def berries(im):
    """maqui (Dec 14): the berries are near-black purple and vanish at game size; give them a clear purple and a
    one-pixel shine on each cluster so a player sees there is something to pick"""
    px = im.load(); w, h = im.size; mask = set()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a and b > g + 6 and r >= g - 4 and (r * 3 + g * 6 + b) / 10 < 90: mask.add((x, y))
    for (x, y) in mask:
        r, g, b, a = px[x, y]; L = (r * 3 + g * 6 + b) / 10
        px[x, y] = (95, 40, 140, 255) if L > 45 else (62, 24, 96, 255)
    seen = set()
    for pt in sorted(mask, key=lambda q: (q[1], q[0])):
        if pt in seen: continue
        st = [pt]; comp = []
        while st:
            q = st.pop()
            if q in seen or q not in mask: continue
            seen.add(q); comp.append(q); x, y = q; st += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
        if len(comp) >= 2:
            x, y = min(comp, key=lambda q: (q[1], q[0])); px[x, y] = (196, 150, 232, 255)
    return im

def key_green(im, spill=6):
    """the green-screen key for the city sheets: pure green out, green fringes faded and pulled back to grey"""
    im = im.convert('RGBA'); px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if g > 200 and r < 90 and b < 90: px[x, y] = (0, 0, 0, 0)
            elif g > r + 50 and g > b + 50 and g > 150:
                k = max(0, min(1, (max(r, b) - 40) / 120)); px[x, y] = (r, min(g, max(r, b) + 25), b, int(255 * k))
    # despill near the edge (a few source pixels in; not on the trees, whose rim leaves are meant to be green): a glow drawn over the green keeps a green cast, e.g. under the cars
    edge = set()
    if not spill: return im
    for y in range(h):
        for x in range(w):
            if px[x, y][3] == 0: continue
            if any(0 <= X < w and 0 <= Y < h and px[X, Y][3] == 0 for X in range(x - spill, x + spill + 1, 2) for Y in range(y - spill, y + spill + 1, 2)): edge.add((x, y))
    for (x, y) in edge:
        r, g, b, a = px[x, y]
        if g > max(r, b) + 16: px[x, y] = (r, max(r, b) + 6, b, a)
    return im

def keep_blobs(cell):
    """the city objects can come in separate pieces (a light strip, a sign on its post): keep every piece of real size"""
    a = cell.split()[3].point(lambda v: 255 if v else 0); w, h = cell.size; px = a.load(); lab = {}; sizes = []
    for y0 in range(h):
        for x0 in range(w):
            if not px[x0, y0] or (x0, y0) in lab: continue
            st = [(x0, y0)]; n = len(sizes); lab[(x0, y0)] = n; c = 0
            while st:
                x, y = st.pop(); c += 1
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        X, Y = x + dx, y + dy
                        if 0 <= X < w and 0 <= Y < h and px[X, Y] and (X, Y) not in lab: lab[(X, Y)] = n; st.append((X, Y))
            sizes.append(c)
    if not sizes: return cell
    big = max(sizes); keep = {i for i, c in enumerate(sizes) if c >= big * 0.02}
    o = cell.copy(); op = o.load()
    for (x, y), n in lab.items():
        if n not in keep: op[x, y] = (0, 0, 0, 0)
    return o

def spans(im, n):
    """the n drawings of a sheet by the empty columns between them; equal parts when they do not split cleanly"""
    a = im.split()[3]; w = im.width; occ = [a.crop((x, 0, x + 1, im.height)).getbbox() is not None for x in range(w)]
    runs = []; x = 0
    while x < w:
        if occ[x]:
            s0 = x
            while x < w and occ[x]: x += 1
            if runs and s0 - runs[-1][1] < 8: runs[-1] = (runs[-1][0], x)
            else: runs.append((s0, x))
        else: x += 1
    runs = [r for r in runs if r[1] - r[0] > 4]
    if len(runs) == n: return runs
    cw = w // n; return [(i * cw, (i + 1) * cw) for i in range(n)]

def main():
    data = {}
    for g, keys in GROUPS.items():
        p = os.path.join(SRC, 'land_' + g + '.png')
        if not os.path.exists(p): continue
        green = g in GREEN; im = key_green(Image.open(p), 0 if g.startswith('tree') else 6) if green else key_out(Image.open(p)); W, H = im.size; n = len(keys); cw = W // n
        cols = spans(im, n) if green else [(i * cw, (i + 1) * cw) for i in range(n)]
        for i, k in enumerate(keys):
            cell = im.crop((cols[i][0], 0, cols[i][1], H)); cell = keep_blobs(cell) if green else largest_blob(cell); bb = cell.getbbox()
            if not bb: print('empty', k); continue
            o = fit(cell.crop(bb), k)
            if k.startswith('kulon'): o = berries(o)
            if green and not k.startswith(('tree', 'stall')):   # nothing in these is meant to be green: take out the last green cast
                op = o.load()
                for yy in range(o.height):
                    for xx in range(o.width):
                        r, gg, b, a = op[xx, yy]
                        if a and gg > max(r, b) + 12: op[xx, yy] = (r, max(r, b) + 4, b, a)
            data[k] = uri(o); print(k, 'ok')
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/kuyfi_land.py from art/kuyfi/land_<name>.png: landscape objects at 2x (each exactly twice its classic canvas) */\nconst KYLAND=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data), 'objects')

if __name__ == '__main__':
    main()

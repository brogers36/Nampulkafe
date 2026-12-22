"""The wekufü of Pukem, hand-built pixel by pixel at battle resolution (Kewün's Yewen/waria painting method:
per-part masks with their own colour ramps, height-field light from the upper left, hard bands, selective outlines).
Every creature faces LEFT; the game flips it to face the party. Three frames each (standing, breath in, breath out).
Output: src/kuyart.js (en: frame 0 at battle size; idl: the three frames; mp: a 84 px version; mm: 60 px; sz).
Preview: /home/claude/kuyfi_sheet.png.  Usage: python3 tools/kuyfi_paint.py [key ...]
Any sheet drawn by Gemini and cut with tools/kuyfi_sprites.py replaces these (that tool rewrites the same file)."""
import json, math, os, sys, base64, io
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import yewen_paint as yp, waria_paint as wp
from yewen_paint import Canvas, hx
from waria_paint import setsize, blob, finish, taper, glow, tooth3, texture, speculars, cr

R = dict(wp.R)
R.update({k: [hx(c) for c in v] for k, v in {
    'ice':    ['#16304a', '#244d6e', '#3a7196', '#5a9bbd', '#86c3dc', '#b8e3f0', '#e8f8ff'],
    'frost':  ['#2a3a52', '#46607a', '#6f8ea6', '#9db8ca', '#c8dde8', '#e9f3f8', '#ffffff'],
    'snowfur':['#2c2e38', '#4a4e5c', '#6e7484', '#979daa', '#bfc4cc', '#e0e3e6', '#f8f8f6'],
    'hide':   ['#120a06', '#24140c', '#3a2214', '#53321c', '#6c4426', '#875a34'],
    'pigskin':['#1a0c0a', '#301611', '#48231a', '#623226', '#7c4536', '#965a46'],
    'mud':    ['#2a2016', '#423424', '#5c4a34', '#786246', '#937b5c', '#ad9674'],
    'storm':  ['#0c0e18', '#161a2c', '#222840', '#303858', '#42496e', '#565e86'],
    'bolt':   ['#5a4a00', '#a88a08', '#e6c818', '#fff060', '#fffbb8', '#ffffff'],
    'wind':   ['#5a7890', '#7a98ae', '#9cb8ca', '#bcd4e0', '#d8ecf4', '#eef8fc', '#ffffff'],
    'leaf':   ['#2a1c08', '#4a3410', '#6e5018', '#8e6a22'],
    'cloud':  ['#4a4e5c', '#6a7080', '#8b92a0', '#aab0bc', '#c8ccd4', '#e2e4e8', '#f6f6f8'],
    'owl':    ['#14100c', '#2a2218', '#403626', '#5a4e3a', '#766a52', '#948870', '#b4a88e'],
    'owlface':['#4a4030', '#7a6c54', '#a89a7e', '#cfc3a8', '#ece4d0'],
    'yeye':   ['#3a2a00', '#8a6a00', '#d4a800', '#ffd020', '#ffee90', '#ffffff'],
    'bark':   ['#0c0806', '#1a120c', '#2a1e14', '#3c2c1c', '#4e3a26', '#625036'],
    'needle': ['#0a1a10', '#14301c', '#204828', '#2e6236', '#3e7c46'],
    'grub':   ['#5a5048', '#8a7e74', '#b8aea2', '#dad2c8', '#f0ebe4', '#fbf8f4'],
    'grubpk': ['#8a5a62', '#b07a82', '#d09aa0'],
    'hair':   ['#060406', '#120c10', '#1e161a', '#2a2026', '#382c32', '#48393e'],
    'fskin':  ['#3a4a2c', '#56683e', '#748652', '#92a268', '#b0bc82'],
    'rag':    ['#1c2412', '#2e3a1c', '#42502a', '#586a3a', '#6e824a'],
    'crystal':['#6a9ab0', '#9cc8d8', '#c8e8f0', '#eafbff', '#ffffff'],
    'fox':    ['#08080a', '#141418', '#202026', '#2e2e36', '#3e3e48', '#52525e', '#6a6a78'],
    'thread': ['#d03030', '#3060d0', '#e0c020', '#30a050', '#e07020'],
    'ifskin': ['#1c2420', '#2e3a32', '#445448', '#5c6e5e', '#768874', '#92a28c'],
    'ifhair': ['#0a0806', '#1a1410', '#2a221a'],
    'red':    ['#5a0808', '#a01010', '#e02020', '#ff5050'],
    'stick':  ['#120c08', '#261a10', '#3c2a18', '#54402a', '#6c5438'],
    'giant':  ['#1c3850', '#2c5a78', '#3f80a0', '#5fa6c2', '#8ccadc', '#bde6ee', '#eafaff'],
    'eyeb':   ['#10305a', '#2060a0', '#40a0e0', '#90d8ff', '#e0f8ff'],
    'wool':   ['#e8e0d0', '#c8bca8']}.items()})
E = lambda d, box: d.ellipse(box, fill=1)
P_ = lambda d, pts: d.polygon(pts, fill=1)
def px(c, x, y, col, part=None):
    c.px(int(x), int(y), col)
    if part and 0 <= int(y) < yp.H and 0 <= int(x) < yp.W: c.part[int(y), int(x)] = part
def line(c, x0, y0, x1, y1, col, part=None):
    n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
    for t in np.linspace(0, 1, n): px(c, round(x0 + (x1 - x0) * t), round(y0 + (y1 - y0) * t), col, part)
def eye(c, x, y, ramp, w=2):
    c.rect(x, y, w, 2, ramp[1]); px(c, x, y, ramp[-2]); px(c, x + w - 1, y + 1, ramp[2])
def hollow(c, x, y, w, h, col=(6, 8, 14)):
    for yy in range(h):
        for xx in range(w): px(c, x + xx, y + yy, col, 'hollow')
def out(c, seams=(), rim=None, rimparts=()): return finish(c, list(seams), rim=rim, rimparts=rimparts)

# ------------------------------------------------------------------ the creatures
def trangli(f):
    """a hunched figure of hoarfrost: a narrow crystalline body, icicle arms to the ground, a frozen face, a crystal crown"""
    setsize(40, 44); c = Canvas(); b = (0, -1, 1)[f]
    blob(c, R['ice'], lambda d: P_(d, [(15, 12 + b), (26, 10 + b), (31, 20 + b), (29, 34), (24, 42), (14, 42), (10, 32), (9, 20 + b)]), bulge=1.1, lift=.05, name='body')
    for (x0, y0, x1, y1) in [(12, 14 + b, 4, 40), (29, 16 + b, 36, 40)]:       # icicle arms hanging to the ground
        taper(c, [(x0, y0), ((x0 + x1) // 2 - 1, (y0 + y1) // 2), (x1, y1)], 5, 2, R['frost'], lift=.1, name='arm')
        for k in range(3): px(c, x1 + (k - 1) * 2, y1 + 1 + (k % 2), R['frost'][5], 'arm')
    blob(c, R['frost'], lambda d: P_(d, [(14, 4 + b), (20, 0 + b), (23, 6 + b), (27, 2 + b), (29, 11 + b), (24, 14 + b), (16, 14 + b), (12, 10 + b)]), bulge=.8, lift=.15, name='crown')
    blob(c, R['ice'], lambda d: E(d, [13, 9 + b, 28, 24 + b]), bulge=1.0, lift=.2, name='head')
    hollow(c, 15, 14 + b, 4, 4); hollow(c, 22, 14 + b, 4, 4); hollow(c, 18, 20 + b, 4, 2)      # eye sockets, mouth
    for k in range(6): px(c, 8 - k * 2, 18 + b + (k % 2) - k // 2, R['frost'][6 if k % 2 else 4], 'mist')   # breath to the left
    for (x, y) in [(18, 28), (23, 33), (14, 36), (26, 24 + b)]: px(c, x, y, R['ice'][6]); px(c, x + 1, y + 1, R['ice'][5])
    for (x, y) in [(2, 8), (36, 6 + f), (5, 28 - f), (37, 30)]: px(c, x, y, (240, 250, 255))            # loose flakes
    texture(c, ['body'], amt=.06, seed=3)
    return out(c, [('head', 'body'), ('crown', 'head'), ('arm', 'body')], rim=(220, 240, 255), rimparts=('body', 'head', 'arm'))

def kuchifilu(f):
    """pig in front, serpent behind, dried mud slabs on its back"""
    setsize(72, 52); c = Canvas(); b = (0, 1, 0)[f]
    coil = [(44, 44), (56, 40), (66, 32), (64, 20), (54, 14), (46, 20), (48, 30)]
    taper(c, cr(coil, 5), 12, 4, R['pigskin'], lift=-.05, name='tail', bulge=1.2)
    blob(c, R['pigskin'], lambda d: E(d, [16, 18 + b, 52, 46]), bulge=1.1, lift=.05, name='body')
    blob(c, R['pigskin'], lambda d: E(d, [4, 20 + b, 28, 42 + b]), bulge=1.1, lift=.15, name='head')
    blob(c, R['pigskin'], lambda d: E(d, [0, 28 + b, 10, 38 + b]), bulge=1.0, lift=.2, name='snout')
    for (x, y) in [(2, 32 + b), (2, 35 + b)]: hollow(c, x, y, 2, 1, (40, 12, 10))                   # nostrils
    for (x, y, w, h) in [(12, 14 + b, 6, 9), (20, 13 + b, 6, 8)]:                                 # floppy ears
        blob(c, R['pigskin'], lambda d, x=x, y=y, w=w, h=h: P_(d, [(x, y), (x + w, y + 1), (x + w - 2, y + h), (x - 1, y + h - 2)]), bulge=.7, lift=0, name='ear')
    tooth3(c, 6, 36 + b, 40 + b, R['bone'], 'tusk'); tooth3(c, 11, 37 + b, 41 + b, R['bone'], 'tusk')
    c.rect(11, 26 + b, 3, 2, (60, 8, 8)); px(c, 11, 26 + b, (255, 60, 50))                        # small red eye
    for (x, y, w) in [(20, 12 + b, 12), (31, 10 + b, 12), (42, 12 + b, 10)]:                      # mud slabs
        blob(c, R['mud'], lambda d, x=x, y=y, w=w: P_(d, [(x, y + 6), (x + 3, y), (x + w, y + 1), (x + w + 2, y + 8), (x + 1, y + 10)]), bulge=.5, lift=.2, name='mud')
        line(c, x + 4, y + 2, x + w - 3, y + 7, R['mud'][0], 'mud'); px(c, x + w - 1, y + 1, R['frost'][6], 'mud'); px(c, x + 2, y + 1, R['frost'][6], 'mud')
    for (x, y) in [(18, 42), (30, 44), (40, 44)]:                                                  # legs with cloven hooves
        blob(c, R['pigskin'], lambda d, x=x, y=y: d.rectangle([x, y, x + 6, y + 7], fill=1), bulge=.8, lift=-.1, name='leg')
        c.rect(x, y + 7, 3, 1, (10, 8, 8)); c.rect(x + 4, y + 7, 3, 1, (10, 8, 8))
    for (x, y) in [(14, 44), (26, 47), (36, 48)]: px(c, x, y, R['mud'][1]); px(c, x, y + 1, R['mud'][0])     # drips
    for k in range(4): px(c, 60 + k, 46 - k * 3, R['leaf'][2], 'reed')                            # a reed stuck on
    texture(c, ['body', 'head', 'tail'], amt=.08, seed=5)
    return out(c, [('head', 'body'), ('snout', 'head'), ('ear', 'head'), ('mud', 'body'), ('leg', 'body'), ('tail', 'body')], rim=(180, 150, 130), rimparts=('body', 'head', 'tail'))

def llufken(f):
    """a ragged bird of lightning: storm-cloud body, bolt wings, forked bolt tail; hovering"""
    setsize(60, 46); c = Canvas(); b = (0, -2, 1)[f]
    blob(c, R['storm'], lambda d: E(d, [18, 14 + b, 44, 32 + b]), bulge=1.0, lift=0, name='body')
    blob(c, R['storm'], lambda d: E(d, [10, 12 + b, 26, 26 + b]), bulge=1.0, lift=.1, name='head')
    for s, pts in [(1, [(28, 16), (22, 6), (30, 8), (26, 0), (38, 6), (34, 10), (44, 8)]), (-1, [(36, 26), (44, 32), (38, 34), (50, 40), (40, 38), (46, 44)])]:
        q = [(x, y + b) for x, y in pts]
        for (x0, y0), (x1, y1) in zip(q, q[1:]):
            taper(c, [(x0, y0), (x1, y1)], 4, 2, R['bolt'], lift=.2, name='wing')
    taper(c, [(44, 24 + b), (52, 22 + b), (58, 16 + b)], 3, 1, R['bolt'], lift=.2, name='tail')
    taper(c, [(52, 22 + b), (59, 26 + b)], 2, 1, R['bolt'], lift=.2, name='tail')
    taper(c, [(12, 20 + b), (2, 22 + b)], 4, 1, R['bolt'], lift=.3, name='beak')
    c.rect(14, 17 + b, 3, 3, (250, 252, 255)); px(c, 15, 18 + b, (200, 220, 255))               # pupil-less eye
    for (x, y) in [(30, 4 + b - f), (48, 42 + b), (56, 12 + b + f), (8, 30 + b)]: px(c, x, y, R['bolt'][4]); px(c, x + 1, y, R['bolt'][2])   # sparks
    for k in range(5): px(c, 26 + k * 3, 32 + b + (k % 2), R['storm'][0], 'body')               # cloud underside
    texture(c, ['body', 'head'], amt=.1, seed=7)
    return out(c, [('head', 'body'), ('wing', 'body')], rim=(255, 240, 160), rimparts=('body', 'head'))

def dog(f, big=False):
    """the snow dog: lean, white, ribs showing, icicles in the fur; the big one has a ruff and howls"""
    W_, H_ = (74, 64) if big else (50, 42); setsize(W_, H_); c = Canvas(); k = 1.5 if big else 1.0; b = (0, 1, 0)[f]
    S = lambda v: int(round(v * k))
    taper(c, [(S(40), S(18) + b), (S(46), S(26)), (S(48), S(36))], S(5), S(2), R['snowfur'], lift=0, name='tailf')            # tail held low
    blob(c, R['snowfur'], lambda d: E(d, [S(14), S(14) + b, S(44), S(32) + b]), bulge=1.0, lift=0, name='body')
    if big:
        blob(c, R['frost'], lambda d: E(d, [S(10), S(8) + b, S(26), S(30) + b]), bulge=.8, lift=.1, name='ruff')
        for (x, y) in [(S(12), S(26)), (S(16), S(30)), (S(21), S(31)), (S(25), S(29))]: taper(c, [(x, y + b), (x, y + 7 + b)], 3, 1, R['ice'], lift=.2, name='icicle')
        blob(c, R['snowfur'], lambda d: P_(d, [(S(13), S(18) + b), (S(10), S(8) + b), (S(16), S(3) + b), (S(22), S(8) + b), (S(22), S(20) + b)]), bulge=1.0, lift=.15, name='head')   # head thrown back, howling
        blob(c, R['snowfur'], lambda d: P_(d, [(S(11), S(8) + b), (S(2), S(2) + b), (S(6), S(10) + b), (S(12), S(12) + b)]), bulge=.9, lift=.2, name='muzzle')
        hollow(c, S(4), S(6) + b, 4, 3, (10, 6, 8)); c.rect(S(13), S(9) + b, 3, 3, (90, 170, 230)); px(c, S(13), S(9) + b, (220, 245, 255))
        blob(c, R['snowfur'], lambda d: P_(d, [(S(18), S(8) + b), (S(21), S(1) + b), (S(24), S(9) + b)]), bulge=.6, lift=0, name='ear')
        for i in range(5): px(c, S(2) - i * 2, S(2) + b - i, R['frost'][6 if i % 2 else 4], 'breath')
        line(c, S(9), S(10) + b, S(13), S(14) + b, (60, 70, 90), 'head')                               # scar
    else:
        blob(c, R['snowfur'], lambda d: P_(d, [(S(14), S(16) + b), (S(2), S(18) + b), (S(2), S(24) + b), (S(10), S(26) + b), (S(18), S(24) + b)]), bulge=1.0, lift=.15, name='head')   # head low
        blob(c, R['snowfur'], lambda d: P_(d, [(S(13), S(14) + b), (S(16), S(8) + b), (S(19), S(16) + b)]), bulge=.6, lift=0, name='ear')
        c.rect(S(7), S(19) + b, 3, 2, (170, 200, 230)); px(c, S(7), S(19) + b, (230, 245, 255))        # pale frozen eye
        c.rect(S(2), S(21) + b, 2, 2, (20, 16, 20)); px(c, S(2), S(21) + b, R['frost'][5])             # black nose, frost
        for i in range(3): px(c, S(6) + i * 2, S(25) + b, (200, 200, 190))                             # teeth, lips pulled back
        for i in range(4): px(c, S(1) - i * 2, S(18) + b - i // 2, R['frost'][6 if i % 2 else 4], 'breath')
    for i in range(4): line(c, S(22) + i * S(5), S(20) + b, S(21) + i * S(5), S(28) + b, R['snowfur'][2], 'body')        # ribs
    for (x, y) in [(S(16), S(31)), (S(24), S(32)), (S(34), S(32)), (S(42), S(31))]:
        blob(c, R['snowfur'], lambda d, x=x, y=y: d.rectangle([x, y, x + S(4), H_ - 3], fill=1), bulge=.8, lift=-.1, name='leg')
        for i in range(3): px(c, x + i * 2, H_ - 3, (16, 14, 18))                                       # black claws
    for (x, y) in [(S(20), S(14)), (S(30), S(13)), (S(38), S(16))]: taper(c, [(x, y + b), (x + 1, y + 5 + b)], 2, 1, R['ice'], lift=.25, name='icicle')
    texture(c, ['body', 'head'], amt=.07, seed=11)
    return out(c, [('head', 'body'), ('leg', 'body'), ('ruff', 'body'), ('ear', 'head'), ('muzzle', 'head'), ('icicle', 'body')], rim=(230, 240, 255), rimparts=('body', 'head', 'ruff'))
def piretrewa(f): return dog(f)
def ftrewa(f): return dog(f, big=True)

def kuruf(f):
    """a spirit of wind: a cloaked shape sketched in a swirl of blowing snow, trailing wisps for legs, leaves caught in it"""
    setsize(48, 44); c = Canvas(); ph = f * 2.1
    for i in range(3):                                                                         # the swirl: three spiral ribbons
        pts = [(24 + math.cos(a + ph + i * 2.1) * (6 + a * 2.2), 8 + a * 4.2 + math.sin(a + ph + i * 2.1) * 3) for a in np.linspace(0, 7, 18)]
        taper(c, pts, 5 - i, 1, R['wind'], lift=.15 - i * .1, name='swirl', bulge=.6)
    blob(c, R['wind'], lambda d: P_(d, [(18, 4), (30, 4), (34, 16), (32, 30), (26, 36), (18, 36), (12, 28), (12, 14)]), bulge=.9, lift=.25, name='cloak')
    for (x, y) in [(14, 36), (20, 38), (26, 37)]: taper(c, [(x, y), (x - 4, 43)], 3, 1, R['wind'], lift=.2, name='wisp')
    blob(c, R['wind'], lambda d: E(d, [15, 8, 29, 24]), bulge=.9, lift=.35, name='face')
    hollow(c, 17, 13, 3, 2, (70, 100, 130)); hollow(c, 24, 12, 3, 2, (70, 100, 130))             # slanted hollow eyes
    hollow(c, 20, 19, 3, 3, (80, 110, 140))                                                        # mouth stretched into a whistle
    for (x, y) in [(6, 10 + f), (40, 30 - f), (10, 34), (36, 8)]:                                  # leaves and a feather
        px(c, x, y, R['leaf'][3]); px(c, x + 1, y, R['leaf'][2]); px(c, x + 2, y + 1, R['leaf'][1])
    for i in range(6): px(c, 38 + (i % 3) * 2, 18 + i, R['owlface'][4 - i % 3], 'feather')
    texture(c, ['cloak'], amt=.05, seed=2)
    return out(c, [('face', 'cloak'), ('swirl', 'cloak')], rim=(240, 250, 255), rimparts=('cloak', 'swirl'))

def tromu(f):
    """a low heavy cloud with a sleepy face, water hanging from it, mist fingers reaching forward"""
    setsize(58, 46); c = Canvas(); b = (0, 1, -1)[f]
    for (x0, y0, x1, y1, lf) in [(8, 18 + b, 50, 44, 0), (4, 10 + b, 30, 34, .1), (22, 6 + b, 48, 30, .15), (36, 14 + b, 56, 38, .05), (14, 2 + b, 36, 20, .2)]:
        blob(c, R['cloud'], lambda d, bx=(x0, y0, x1, y1): E(d, list(bx)), bulge=1.1, lift=lf, name='lobe')
    hollow(c, 10, 22 + b, 6, 2, (60, 64, 76)); hollow(c, 22, 21 + b, 6, 2, (60, 64, 76))            # half-closed eyes
    for i in range(10): px(c, 10 + i, 30 + b + (0 if i < 2 or i > 7 else 1), (60, 64, 76), 'mouth')  # drooping mouth
    px(c, 9, 29 + b, (60, 64, 76)); px(c, 20, 29 + b, (60, 64, 76))
    for (x, y) in [(14, 44), (26, 45), (40, 44)]: px(c, x, y - 1 + f % 2, (120, 170, 210)); px(c, x, y + f % 2, (170, 210, 240))      # hanging drops
    for (x, y, l) in [(6, 36, 6), (4, 30, 5), (8, 40, 4)]: taper(c, [(x, y), (x - l, y + 1)], 3, 1, R['cloud'], lift=.2, name='mist')      # fingers of mist
    texture(c, ['lobe'], amt=.05, seed=4)
    return out(c, [], rim=(250, 250, 255), rimparts=('lobe',))

def kilkil(f):
    """a chuncho owl drawn as a wekufü: wings half spread, one huge yellow eye, a halo of night"""
    setsize(46, 40); c = Canvas(); b = (0, -1, 1)[f]
    for (x, y) in [(6, 12), (36, 10), (10, 30), (34, 30), (22, 2), (22, 37)]: px(c, x, y + b, (22, 18, 34)); px(c, x + 1, y + b, (30, 26, 44))   # the dark it carries
    for s, pts in [(-1, [(16, 18), (8, 12), (2, 14), (4, 22), (10, 26)]), (1, [(30, 18), (38, 10), (44, 12), (42, 22), (36, 26)])]:
        blob(c, R['owl'], lambda d, pts=pts: P_(d, [(x, y + b - (2 if f == 1 else 0)) for x, y in pts]), bulge=.8, lift=0, name='wing')
        for i in range(4): line(c, pts[2][0] + s * 0, pts[2][1] + b + i * 2 - 1, pts[3][0] - s * 3, pts[3][1] + b + i, R['owl'][1], 'wing')
    blob(c, R['owl'], lambda d: E(d, [15, 16 + b, 32, 36 + b]), bulge=1.0, lift=0, name='body')
    blob(c, R['owl'], lambda d: E(d, [12, 6 + b, 34, 24 + b]), bulge=1.0, lift=.1, name='head')
    blob(c, R['owlface'], lambda d: E(d, [14, 9 + b, 32, 22 + b]), bulge=.6, lift=.1, name='face')
    for (x, y) in [(14, 6), (30, 6)]: blob(c, R['owl'], lambda d, x=x, y=y: P_(d, [(x, y + b + 3), (x + 2, y + b - 2), (x + 4, y + b + 3)]), bulge=.5, lift=0, name='tuft')
    glow(c, 19, 15 + b, 4, R['yeye']); px(c, 19, 15 + b, (20, 14, 0)); px(c, 20, 15 + b, (20, 14, 0))       # the huge yellow eye
    line(c, 25, 15 + b, 29, 15 + b, (40, 34, 24), 'face')                                                    # the shut one
    taper(c, [(23, 18 + b), (23, 23 + b)], 3, 1, R['hide'], lift=-.2, name='beak'); px(c, 22, 21 + b, (0, 0, 0))   # beak open mid-cry
    for x in (18, 27): line(c, x, 36 + b, x - 2, 39 + b, (16, 12, 10)); line(c, x, 36 + b, x + 2, 39 + b, (16, 12, 10))   # talons spread
    texture(c, ['body', 'wing'], amt=.09, seed=9)
    return out(c, [('head', 'body'), ('face', 'head'), ('wing', 'body')], rim=(120, 100, 80), rimparts=('body', 'head', 'wing'))

def aliwen(f):
    """a dead pewen that walks on its roots: a split trunk, bare branch arms, a snowy crown, a face in the bark"""
    setsize(60, 66); c = Canvas(); b = (0, -1, 1)[f]
    for pts in [[(24, 48), (16, 58), (10, 65)], [(30, 48), (36, 58), (44, 65)], [(26, 54), (26, 65)]]:            # root legs
        taper(c, pts, 8, 3, R['bark'], lift=-.05, name='root', bulge=1.0)
    blob(c, R['bark'], lambda d: P_(d, [(20, 14 + b), (36, 14 + b), (38, 50), (18, 50)]), bulge=1.1, lift=0, name='trunk')
    for s, pts in [(-1, [(20, 24 + b), (10, 18 + b), (2, 22 + b)]), (-1, [(10, 18 + b), (6, 10 + b)]), (1, [(36, 26 + b), (46, 20 + b), (56, 26 + b)]), (1, [(46, 20 + b), (50, 10 + b)])]:
        taper(c, pts, 5, 2, R['bark'], lift=.05, name='arm', bulge=1.0)
        px(c, pts[-1][0] - 1, pts[-1][1] - 1, R['bark'][3]); px(c, pts[-1][0] + 1, pts[-1][1] - 2, R['bark'][3])      # twig fingers
    for (x0, y0, x1, y1) in [(28, 14 + b, 12, 4 + b), (28, 14 + b, 30, 0 + b), (28, 14 + b, 46, 4 + b), (28, 12 + b, 20, 2 + b), (28, 12 + b, 38, 1 + b)]:     # crown: spiky branches
        taper(c, [(x0, y0), (x1, y1)], 4, 1, R['needle'], lift=.1, name='crown')
        for i in range(0, 10, 3):
            tx, ty = x0 + (x1 - x0) * i / 10, y0 + (y1 - y0) * i / 10
            px(c, tx - 2, ty - 1, R['needle'][4], 'crown'); px(c, tx + 2, ty + 1, R['needle'][3], 'crown')
    for (x, y, w) in [(10, 3 + b, 6), (26, -1 + b, 8), (42, 3 + b, 6), (16, 9 + b, 5), (36, 8 + b, 5), (4, 20 + b, 4), (50, 24 + b, 5)]:     # snow on every surface
        blob(c, R['frost'], lambda d, x=x, y=y, w=w: E(d, [x, y, x + w, y + 3]), bulge=.5, lift=.3, name='snow')
    hollow(c, 23, 22 + b, 4, 4, (10, 8, 6)); hollow(c, 30, 23 + b, 4, 4, (10, 8, 6)); px(c, 24, 23 + b, (120, 200, 240)); px(c, 31, 24 + b, (120, 200, 240))   # knot-hole eyes, cold light
    hollow(c, 27, 30 + b, 2, 12, (10, 8, 6)); for_y = range(31 + b, 41 + b, 3)
    for y in for_y: px(c, 27, y, (100, 180, 230))                                                        # the crack mouth, lit inside
    for i in range(0, 36, 5): line(c, 21 + (i % 3), 16 + b + i, 20 + (i % 3), 20 + b + i, R['bark'][0], 'trunk'); line(c, 35 - (i % 2), 15 + b + i, 36, 19 + b + i, R['bark'][1], 'trunk')   # cracked bark
    for (x, y) in [(14, 12 + b), (44, 14 + b)]: blob(c, R['hide'], lambda d, x=x, y=y: E(d, [x, y, x + 3, y + 5]), bulge=.6, lift=0, name='cone')
    texture(c, ['trunk', 'root', 'arm'], amt=.1, seed=13)
    return out(c, [('arm', 'trunk'), ('root', 'trunk'), ('crown', 'trunk'), ('snow', 'crown'), ('snow', 'arm')], rim=(140, 130, 110), rimparts=('trunk', 'root'))

def pirepiru(f):
    """a fat white grub curled into a question mark, frost on its back"""
    setsize(30, 30); c = Canvas(); b = (0, 1, 0)[f]
    pts = cr([(8, 24), (6, 14 + b), (12, 6 + b), (22, 8 + b), (26, 18), (22, 26), (16, 27)], 4)
    taper(c, pts, 9, 5, R['grub'], lift=.1, name='body', bulge=1.2)
    for i in range(1, len(pts) - 2, 4):                                                        # segments
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]; nx, ny = -(y1 - y0), (x1 - x0); L = max(.1, math.hypot(nx, ny))
        for k in np.linspace(-4, 4, 9):
            X, Y = int(round(x0 + nx / L * k)), int(round(y0 + ny / L * k))
            if 0 <= X < yp.W and 0 <= Y < yp.H and c.part[Y, X] == 'body': c.rgb[Y, X] = R['grubpk'][1 if abs(k) < 2 else 0]
    blob(c, R['grub'], lambda d: E(d, [2, 18, 14, 29]), bulge=1.1, lift=.15, name='head')
    c.rect(5, 22, 2, 2, (12, 10, 12)); px(c, 5, 22, (60, 60, 70)); c.rect(9, 22, 2, 2, (12, 10, 12)); px(c, 9, 22, (60, 60, 70))   # bead eyes
    px(c, 3, 26, (30, 24, 26)); px(c, 2, 27, (30, 24, 26)); px(c, 7, 27, (30, 24, 26)); px(c, 8, 28, (30, 24, 26))                  # mandibles
    for (x, y) in [(10, 7 + b), (16, 5 + b), (22, 9 + b), (25, 14)]: px(c, x, y, R['frost'][6], 'frost'); px(c, x + 1, y - 1, R['frost'][5], 'frost')
    for x in range(4, 26, 3): px(c, x, 29, (200, 220, 235))                                     # melted snow under it
    return out(c, [('head', 'body')], rim=(255, 250, 240), rimparts=('body', 'head'))

def fiura(f):
    """a short squat crone, hair to the ground on every side, a crystal comb, green teeth, a puff of foul breath"""
    setsize(54, 60); c = Canvas(); b = (0, 1, 0)[f]
    blob(c, R['hair'], lambda d: P_(d, [(14, 10 + b), (40, 10 + b), (50, 30), (52, 58), (2, 58), (4, 30)]), bulge=.9, lift=-.05, name='hair')
    for i in range(0, 50, 4): line(c, 4 + i, 22 + (i * 7) % 11, 3 + i + (i % 3), 57, R['hair'][0 if i % 8 else 3], 'hair')             # strands
    for (x, y) in [(8, 40), (44, 46), (20, 54), (36, 36)]: px(c, x, y, R['leaf'][2], 'hair'); px(c, x + 1, y, R['leaf'][3], 'hair'); px(c, x + 3, y + 2, R['needle'][3], 'hair')   # twigs and moss
    blob(c, R['rag'], lambda d: P_(d, [(16, 30 + b), (36, 30 + b), (42, 54), (12, 54)]), bulge=.9, lift=.05, name='dress')
    for (x, y) in [(14, 50), (22, 53), (34, 52), (40, 48)]: px(c, x, y, R['rag'][0], 'dress'); px(c, x, y + 1, R['rag'][0], 'dress')   # ragged hem
    blob(c, R['fskin'], lambda d: E(d, [14, 8 + b, 40, 32 + b]), bulge=1.0, lift=.2, name='face')
    blob(c, R['fskin'], lambda d: E(d, [22, 18 + b, 30, 26 + b]), bulge=1.2, lift=.3, name='nose')
    for (x, y) in [(18, 16 + b), (31, 15 + b)]: c.rect(x, y, 3, 2, (12, 14, 8)); px(c, x + 1, y, (230, 240, 180))                        # small glinting eyes
    for i in range(9): px(c, 17 + i * 2, 27 + b, R['eyeg'][3 if i % 2 else 5], 'teeth'); px(c, 17 + i * 2, 28 + b, R['eyeg'][2], 'teeth')     # green teeth
    px(c, 16, 26 + b, (20, 10, 10)); px(c, 35, 26 + b, (20, 10, 10))
    for (x, y) in [(12, 20 + b), (8, 18 + b), (4, 20 + b), (2, 16 + b), (6, 14 + b)]: px(c, x, y, R['eyeg'][4 if (x + y) % 2 else 2], 'breath')     # sickly breath to the left
    blob(c, R['fskin'], lambda d: E(d, [40, 14 + b, 48, 22 + b]), bulge=1.0, lift=.2, name='hand')
    for i in range(6): px(c, 41 + i, 6 + b + (0 if i % 2 else 1), R['crystal'][4 if i % 2 else 2], 'comb'); px(c, 41 + i, 9 + b, R['crystal'][1], 'comb')
    c.rect(41, 7 + b, 6, 2, R['crystal'][3]); px(c, 46, 7 + b, (255, 255, 255))                                  # the crystal comb
    for (x, y) in [(18, 56), (32, 56)]: blob(c, R['fskin'], lambda d, x=x, y=y: E(d, [x, y, x + 7, y + 4]), bulge=.7, lift=0, name='foot')  # bare feet turned out
    texture(c, ['hair'], amt=.06, seed=17)
    return out(c, [('face', 'hair'), ('nose', 'face'), ('dress', 'hair'), ('hand', 'hair'), ('foot', 'dress')], rim=(110, 120, 90), rimparts=('face', 'dress'))

def ngurufe(f):
    """the thief fox: long, thin, black, a collar of stolen threads, a white tail tip, one yellow eye and a grin"""
    setsize(76, 58); c = Canvas(); b = (0, 1, 0)[f]
    taper(c, cr([(50, 36), (60, 32 + b), (70, 24 + b), (74, 14 + b)], 4), 9, 4, R['fox'], lift=0, name='tail', bulge=1.1)
    blob(c, R['snowfur'], lambda d: E(d, [68, 8 + b, 76, 18 + b]), bulge=1.0, lift=.2, name='tip')
    blob(c, R['fox'], lambda d: E(d, [20, 22 + b, 54, 40 + b]), bulge=1.0, lift=0, name='body')
    blob(c, R['fox'], lambda d: P_(d, [(22, 26 + b), (10, 24 + b), (0, 32 + b), (4, 38 + b), (20, 38 + b)]), bulge=1.0, lift=.15, name='head')
    for (x, y) in [(16, 14), (24, 12)]: blob(c, R['fox'], lambda d, x=x, y=y: P_(d, [(x, y + b + 12), (x + 2, y + b), (x + 7, y + b + 10)]), bulge=.7, lift=0, name='ear')
    for i in range(5): px(c, 23 + i, 22 + b - i // 2, R['thread'][i % 5], 'sash'); px(c, 27 + i, 18 + b + i, R['thread'][(i + 2) % 5], 'sash')   # a stolen sash caught on an ear
    for i in range(14):                                                                            # the collar of threads
        x = 14 + i * 2; y = 24 + b + int(math.sin(i * .9) * 2)
        for k in range(3): px(c, x, y + k * 4, R['thread'][(i + k) % 5], 'collar')
        px(c, x + (i % 2), 44 + b + (i % 3), R['thread'][i % 5], 'collar')                        # loose ends trailing
    c.rect(8, 29 + b, 3, 2, (40, 30, 0)); px(c, 8, 29 + b, (255, 220, 60)); px(c, 9, 29 + b, (255, 240, 120))     # yellow eye open
    line(c, 14, 28 + b, 17, 29 + b, (10, 10, 12), 'head')                                                       # the other squinting
    for i in range(0, 12, 2): px(c, 4 + i, 36 + b, (240, 240, 236), 'teeth')                                      # sly grin
    px(c, 0, 32 + b, (10, 8, 10)); px(c, 1, 32 + b, (60, 50, 60))                                                 # nose
    for (x, y) in [(24, 38), (34, 40), (44, 40), (50, 38)]:
        blob(c, R['fox'], lambda d, x=x, y=y: d.rectangle([x, y + b, x + 5, 56], fill=1), bulge=.8, lift=-.1, name='leg')
    blob(c, R['wool'][:1] * 2 + R['wool'], lambda d: E(d, [16, 48, 30, 57]), bulge=.9, lift=.2, name='wool')         # a bundle of wool under a forepaw
    for (x, y) in [(18, 51), (22, 54), (26, 50)]: px(c, x, y, R['wool'][1], 'wool')
    blob(c, R['snowfur'], lambda d: E(d, [26, 30 + b, 40, 40 + b]), bulge=.6, lift=.2, name='chest')
    texture(c, ['body', 'head', 'tail'], amt=.07, seed=19)
    return out(c, [('head', 'body'), ('ear', 'head'), ('leg', 'body'), ('tail', 'body'), ('chest', 'body')], rim=(120, 120, 140), rimparts=('body', 'head', 'tail'))

def ifunche(f):
    """the Ifünche: head turned backwards, one leg, the other grown onto its back, a sewn mouth, a stick, wool threads"""
    setsize(70, 84); c = Canvas(); b = (0, 1, 0)[f]
    taper(c, [(52, 22 + b), (50, 60), (48, 82)], 5, 3, R['stick'], lift=0, name='stick', bulge=1.0)            # the gnarled stick
    px(c, 50, 30, R['stick'][4]); px(c, 51, 46, R['stick'][4])
    blob(c, R['ifskin'], lambda d: P_(d, [(22, 20 + b), (46, 18 + b), (52, 44), (44, 60), (24, 60), (16, 42)]), bulge=1.1, lift=0, name='torso')
    blob(c, R['ifskin'], lambda d: P_(d, [(40, 18 + b), (56, 12 + b), (60, 30 + b), (50, 40), (44, 34)]), bulge=1.0, lift=-.05, name='backleg')     # the leg folded onto the back
    for i in range(5): px(c, 56 + (i % 2), 10 + b + i, (24, 20, 18), 'backleg')                                                          # its toes
    taper(c, [(30, 58), (28, 70), (30, 82)], 10, 7, R['ifskin'], lift=.05, name='leg', bulge=1.2)                                       # the one thick leg
    blob(c, R['ifskin'], lambda d: E(d, [18, 78, 40, 84]), bulge=.7, lift=0, name='foot')
    taper(c, [(20, 26 + b), (8, 40), (4, 58), (10, 70)], 7, 3, R['ifskin'], lift=.1, name='armL', bulge=1.1)                            # the long knotted arm
    for (x, y) in [(10, 38), (6, 50)]: blob(c, R['ifskin'], lambda d, x=x, y=y: E(d, [x - 3, y - 3, x + 4, y + 4]), bulge=1.0, lift=.1, name='knot')
    taper(c, [(46, 28 + b), (54, 24 + b)], 6, 3, R['ifskin'], lift=.05, name='armR', bulge=1.0)                                         # the short arm, on the stick
    blob(c, R['ifskin'], lambda d: E(d, [26, 2 + b, 50, 26 + b]), bulge=1.1, lift=.15, name='head')                                     # the head, turned backwards: face between the shoulder blades
    for (x, y, w, h) in [(8, 4 + b, 10, 7), (22, 0 + b, 8, 6), (40, 1 + b, 7, 5)]:
        for i in range(0, w, 2): line(c, x + i, y + h, x + i - 1, y, R['ifhair'][1 + (i % 2)], 'hair')                                 # tufts of hair
    c.rect(30, 10 + b, 4, 4, (230, 230, 220)); px(c, 31, 11 + b, (10, 10, 10)); c.rect(40, 9 + b, 4, 4, (230, 230, 220)); px(c, 41, 10 + b, (10, 10, 10))   # wide pale eyes, tiny pupils
    line(c, 29, 20 + b, 46, 21 + b, (30, 20, 24), 'head')                                                                              # the mouth
    for i in range(0, 17, 3): line(c, 29 + i, 18 + b, 30 + i, 23 + b, R['red'][2], 'thread'); px(c, 29 + i, 18 + b, R['red'][3], 'thread')   # red stitches
    for (x, y) in [(20, 30 + b), (34, 44), (44, 52), (14, 60)]: px(c, x, y, (40, 50, 40)); px(c, x + 1, y + 1, (40, 50, 40))             # warts
    for i in range(9):                                                                                                                   # wool threads tangled around it
        x = 18 + i * 4; y = 36 + int(math.sin(i * 1.3) * 3)
        for k in range(4): px(c, x + k, y + k // 2, R['thread'][i % 5], 'wool')
        if i % 3 == 0: line(c, x, y, x - 3, y + 14, R['thread'][(i + 1) % 5], 'wool')
    for i in range(4): px(c, 24 - i * 2, 16 + b - i, R['frost'][6 if i % 2 else 4], 'breath'); px(c, 22 - i * 3, 12 + b - i, (200, 190, 220), 'breath')   # breath through the nose, carrying letters
    texture(c, ['torso', 'leg', 'armL', 'backleg', 'head'], amt=.09, seed=23)
    return out(c, [('head', 'torso'), ('backleg', 'torso'), ('armL', 'torso'), ('armR', 'torso'), ('leg', 'torso'), ('foot', 'leg'), ('knot', 'armL')], rim=(150, 160, 140), rimparts=('torso', 'head', 'leg'))

def ftrangli(f):
    """a giant of hoarfrost and clear ice: layered plates, long arms to the ground, a blind dome of frost, a crystal crown"""
    setsize(96, 96); c = Canvas(); b = (0, -1, 1)[f]
    for (x, y) in [(22, 70), (56, 70)]: blob(c, R['giant'], lambda d, x=x, y=y: d.rectangle([x, y, x + 20, 94], fill=1), bulge=.9, lift=-.1, name='leg')
    blob(c, R['giant'], lambda d: P_(d, [(24, 22 + b), (72, 22 + b), (80, 50), (74, 74), (22, 74), (16, 50)]), bulge=1.1, lift=0, name='torso')
    for (y0, y1) in [(30 + b, 40), (42, 54), (56, 70)]:                                                            # the layered plates
        blob(c, R['ice'], lambda d, y0=y0, y1=y1: P_(d, [(22, y0 + 2), (74, y0), (78, y1), (20, y1 + 1)]), bulge=.5, lift=.1, name='plate')
        line(c, 24, y0 + 3, 76, y0 + 1, R['giant'][6], 'plate')
    for s, pts in [(-1, [(24, 28 + b), (8, 50), (4, 72), (8, 92)]), (1, [(72, 28 + b), (88, 50), (92, 72), (88, 92)])]:                # enormous arms to the ground
        taper(c, pts, 14, 8, R['giant'], lift=.05, name='arm', bulge=1.1)
        for i in range(4): taper(c, [(pts[-1][0] + (i - 1.5) * 4, 90), (pts[-1][0] + (i - 1.5) * 5, 95)], 3, 1, R['frost'], lift=.2, name='finger')
    blob(c, R['frost'], lambda d: E(d, [34, 4 + b, 62, 30 + b]), bulge=1.0, lift=.25, name='dome')                   # the blind dome of frost
    hollow(c, 40, 14 + b, 6, 6, (14, 30, 60)); hollow(c, 51, 14 + b, 6, 6, (14, 30, 60)); px(c, 42, 16 + b, (90, 180, 240)); px(c, 53, 16 + b, (90, 180, 240))
    for (x, h) in [(36, 8), (42, 14), (48, 18), (54, 13), (60, 7)]: taper(c, [(x, 8 + b), (x + 1, 8 + b - h)], 4, 1, R['crystal'][1:], lift=.1, name='crown')   # the crown of crystals
    for (x, y) in [(18, 40), (80, 36), (30, 80), (66, 84), (10, 20), (86, 24)]: px(c, x, y + f, (240, 250, 255)); px(c, x + 1, y + 1 + f, (200, 230, 245))   # flaking crystals
    texture(c, ['torso', 'arm', 'leg'], amt=.06, seed=29)
    return out(c, [('dome', 'torso'), ('arm', 'torso'), ('leg', 'torso'), ('plate', 'torso'), ('crown', 'dome')], rim=(230, 245, 255), rimparts=('torso', 'arm', 'dome'))

PAINT = {'trangli': trangli, 'kuchifilu': kuchifilu, 'llufken': llufken, 'piretrewa': piretrewa, 'kuruf': kuruf, 'tromu': tromu, 'kilkil': kilkil,
         'aliwen': aliwen, 'pirepiru': pirepiru, 'fiura': fiura, 'ngurufe': ngurufe, 'ftrewa': ftrewa, 'ifunche': ifunche, 'ftrangli': ftrangli}

def uri(arr):
    im = Image.fromarray(arr, 'RGBA'); b = io.BytesIO(); im.save(b, 'PNG', optimize=True); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
def scaled(arr, height):
    im = Image.fromarray(arr, 'RGBA'); k = height / im.height; return im.resize((max(1, round(im.width * k)), height), Image.NEAREST)
def main(keys):
    ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'src', 'kuyart.js')
    data = {'en': {}, 'idl': {}, 'mp': {}, 'mm': {}, 'sz': {}}
    if os.path.exists(OUT):
        s = open(OUT, encoding='utf-8').read()
        try: data = json.loads(s[s.index('{'):s.index('};\n') + 1])
        except Exception: pass
    sheet = []
    for k in keys:
        frames = [PAINT[k](f) for f in range(3)]
        data['en'][k] = uri(frames[0]); data['idl'][k] = [uri(fr) for fr in frames]
        h, w = frames[0].shape[:2]; data['sz'][k] = {'cw': w + 6, 'ch': h + 4, 'bw': w, 'bh': h}
        big = scaled(frames[0], 84); mid = scaled(frames[0], 60); bb = io.BytesIO(); big.save(bb, 'PNG'); mb = io.BytesIO(); mid.save(mb, 'PNG')
        data['mp'][k] = 'data:image/png;base64,' + base64.b64encode(bb.getvalue()).decode(); data['mm'][k] = 'data:image/png;base64,' + base64.b64encode(mb.getvalue()).decode()
        sheet.append(frames[0]); print(k, w, 'x', h)
    js = ('/* generated by tools/kuyfi_paint.py (hand-built pixel painting) or tools/kuyfi_sprites.py (sheets drawn by Gemini): the wekufü of Kuyfi Mapu */\n'
          'const KYART=' + json.dumps(data, separators=(',', ':')) + ';\n'
          '/* loaded into the same tables as Game 1\'s art; any key here replaces the re-tinted placeholder */\n'
          '(function(){if(typeof GEMI===\'undefined\')return;let n=0,done=0;const ld=(u,set)=>{n++;const i=new Image();i.onload=()=>{set(i);if(++done===n&&typeof gemFlush===\'function\')gemFlush()};i.src=u};\n'
          '  for(const k in KYART.en){ld(KYART.en[k],i=>GEMI.en[k]=i);if(GEMD.sz)GEMD.sz[k]=KYART.sz[k];if(KYART.mp[k])ld(KYART.mp[k],i=>GEMI.mp[k]=i);if(KYART.mm[k])ld(KYART.mm[k],i=>GEMI.mm[k]=i);\n'
          '    if(KYART.idl[k]&&KYART.idl[k].length){GEMI.idl[k]=[];KYART.idl[k].forEach((u,j)=>ld(u,i=>GEMI.idl[k][j]=i))}}})();\n')
    open(OUT, 'w', encoding='utf-8').write(js)
    if sheet:
        H_ = max(a.shape[0] for a in sheet) + 12; W_ = sum(a.shape[1] + 12 for a in sheet)
        im = Image.new('RGBA', (W_, H_), (62, 70, 90, 255)); x = 6
        for a in sheet: fr = Image.fromarray(a, 'RGBA'); im.paste(fr, (x, H_ - 6 - fr.height), fr); x += fr.width + 12
        im.resize((im.width * 3, im.height * 3), Image.NEAREST).save('/home/claude/kuyfi_sheet.png')
    print('wrote', OUT, len(json.dumps(data)) // 1024, 'KB')
if __name__ == '__main__': main(sys.argv[1:] or list(PAINT))

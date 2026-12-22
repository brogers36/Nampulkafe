"""The call pose (both arms raised) into the battle sheets that still have a second punch in their third cell (Dec 17).
Gemini drifts when it redraws a whole sheet, so it only draws the one figure (art/kuyfi/call/<sheet>.png, one figure on
magenta); this cuts it out, scales it so the figure stands as tall, relative to the ready pose, as Ayelen's call pose does
to hers, stands it on the sheet's ground line in the third cell, and keeps the other three cells exactly as they are.
  python3 tools/kuyfi_callsplice.py [battle_millaray battle_millaray_wind battle_kallfurungi battle_kallfurungi_wind]
The original sheet is kept once as art/kuyfi/orig/<sheet>.png."""
import os, sys, shutil
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kuyfi_sprites import key_out
ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'art', 'kuyfi')
MAG = (255, 0, 255)
def cells(im):
    w = im.width // 4; return [im.crop((i * w, 0, (i + 1) * w, im.height)) for i in range(4)], w
def fig_box(c):
    k = key_out(c.convert('RGB')); return k.getbbox()
def ratio_ref():
    a = Image.open(os.path.join(ART, 'battle_ayelen.png')).convert('RGB'); cs, _ = cells(a)
    r, c = fig_box(cs[0]), fig_box(cs[2]); return (c[3] - c[1]) / (r[3] - r[1])
def splice(name):
    src = os.path.join(ART, 'call', name + '.png')
    if not os.path.exists(src): print('missing', src); return
    orig_dir = os.path.join(ART, 'orig'); os.makedirs(orig_dir, exist_ok=True)
    keep = os.path.join(orig_dir, name + '.png')
    if not os.path.exists(keep): shutil.copy(os.path.join(ART, name + '.png'), keep)
    sheet = Image.open(keep).convert('RGB'); cs, w = cells(sheet); H = sheet.height
    ready = fig_box(cs[0]); ground = ready[3]; th = (ready[3] - ready[1]) * ratio_ref()
    f = key_out(Image.open(src).convert('RGB')); f = f.crop(f.getbbox())
    s = min(th / f.height, (H - 6) / f.height, (w - 6) / f.width); f = f.resize((max(1, round(f.width * s)), max(1, round(f.height * s))), Image.LANCZOS)
    a = f.split()[3].point(lambda v: 255 if v > 110 else 0); f.putalpha(a)
    cell = Image.new('RGB', (w, H), MAG); x = (w - f.width) // 2; y = max(2, ground - f.height)
    cell.paste(f, (x, y), f); out = sheet.copy(); out.paste(cell, (2 * w, 0))
    out.save(os.path.join(ART, name + '.png')); print(name, 'call pose spliced', f.size, 'ground', ground)
if __name__ == '__main__':
    for n in (sys.argv[1:] or ['battle_millaray', 'battle_millaray_wind', 'battle_kallfurungi', 'battle_kallfurungi_wind']): splice(n)

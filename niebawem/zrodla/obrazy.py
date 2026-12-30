"""Rendery z Blendera (PNG z alfą) -> webp z wygaszonymi brzegami cienia. Użycie: obrazy.py KATALOG_RENDEROW"""
import sys, glob, os
import numpy as np
from PIL import Image
src, out = sys.argv[1], os.path.join(os.path.dirname(__file__), '../strona/img')
os.makedirs(out + '/seq', exist_ok=True)
def fade(im):
    a = np.asarray(im.convert('RGBA')).astype('f'); h, w = a.shape[:2]; m = .16 * w
    x = np.minimum(np.arange(w), np.arange(w)[::-1]) / m; y = np.arange(h)[::-1] / (m * .7)
    k = np.clip(np.minimum(x[None], y[:, None]), 0, 1); k = k * k * (3 - 2 * k)
    solid = np.clip((a[..., 3] - 170) / 60, 0, 1)          # obiekt zostaje, wygasza się tylko cień
    al = np.clip(a[..., 3] - 14, 0, 255) * 255 / 241       # szum tła, bez twardej krawędzi
    a[..., 3] = al * (solid + (1 - solid) * k)
    return Image.fromarray(a.astype('uint8'))
for f in glob.glob(src + '/f_*.png'):
    n = os.path.basename(f)[2:-4]; im = fade(Image.open(f)); im.save(f'{out}/{n}.webp', quality=86, method=6); print(n, im.size)
# Klatki: katalog tall ma wyższy kadr (900x1790) dla momentu, gdy płachta wylatuje; resztę dopełnia pusta góra.
for f in sorted(glob.glob(src + '/seq/*.png')):
    n = os.path.basename(f); t = f'{src}/tall/{n}'
    im = Image.open(t if os.path.exists(t) else f).convert('RGBA'); c = Image.new('RGBA', (900, 1790)); c.paste(im, (0, 1790 - im.height))
    fade(c).save(f'{out}/seq/{n[:-4]}.webp', quality=74, method=5)

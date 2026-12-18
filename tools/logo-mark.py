"""Make transparent logo marks (light + dark) from the 500 px Canva mark on white.
usage: py -I logo.py <src.png> <out-light.png> <out-dark.png>"""
import sys
from PIL import Image

src, out_l, out_d = sys.argv[1:4]
im = Image.open(src).convert('RGB')
w, h = im.size
light = Image.new('RGBA', (w, h))
dark = Image.new('RGBA', (w, h))
pl, pd = light.load(), dark.load()
px = im.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        # colour-to-alpha against white
        # alpha from distance to white; solid colours (orange, charcoal) stay fully opaque
        d = ((255 - r) ** 2 + (255 - g) ** 2 + (255 - b) ** 2) ** 0.5
        a = min(255, round(255 * d / 150))
        if a < 6:
            pl[x, y] = pd[x, y] = (0, 0, 0, 0)
            continue
        f = 255 / a
        c = [max(0, min(255, round(255 - (255 - v) * f))) for v in (r, g, b)]
        pl[x, y] = (*c, a)
        sat = max(c) - min(c)
        if sat < 40:  # grey/charcoal parts -> light for dark backgrounds
            # the pale shadow sweep stays dimmer than the S itself
            pd[x, y] = (232, 233, 236, a if min(r, g, b) < 120 else round(a * 0.45))
        else:
            pd[x, y] = (*c, a)
bbox = light.getbbox()
light, dark = light.crop(bbox), dark.crop(bbox)
light.save(out_l, optimize=True)
dark.save(out_d, optimize=True)
print(bbox, light.size)

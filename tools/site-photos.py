"""Light clean-up of the friend's site photos for the website: autocontrast (1% clip), small lift for dark shots,
mild sharpening, max 2000 px, JPEG q86. usage: py -I photos.py <src dir> <dst dir>"""
import sys, os
from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageStat

src, dst = sys.argv[1:3]
jobs = {
    'site-kentledge-engineer-daq.jpg': 'site-kentledge-engineer.jpg',
    'site-kentledge-pump-wide.jpg': 'site-kentledge-pump.jpg',
    'site-pump-worker.jpg': 'site-pump-operator.jpg',
    'site-signboard-jacks.jpg': 'site-signboard-jacks.jpg',
    'site-team-reading.jpg': 'team-site-reading.jpg',
}
for a, b in jobs.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, a))).convert('RGB')
    im = ImageOps.autocontrast(im, cutoff=1)
    lum = ImageStat.Stat(im.convert('L')).mean[0]
    if lum < 105:
        im = ImageEnhance.Brightness(im).enhance(min(1.25, 115 / lum))
    im = ImageEnhance.Color(im).enhance(1.05)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=3))
    im.thumbnail((2000, 2000), Image.LANCZOS)
    im.save(os.path.join(dst, b), quality=86, optimize=True, progressive=True)
    print(b, im.size, round(lum))

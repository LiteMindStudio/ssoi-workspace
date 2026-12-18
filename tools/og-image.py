import sys
from PIL import Image, ImageDraw, ImageFont, ImageOps
# Share image (1200x630) for WhatsApp / social links. Usage: og.py <photo> <logo png> <out jpg>
photo_p, logo_p, out = sys.argv[1:4]
W, H = 1200, 630
CHAR = (42, 42, 47)      # --charcoal-900
ORANGE = (246, 111, 30)  # --orange
F = 'C:/Windows/Fonts/'
bold = lambda s: ImageFont.truetype(F + 'arialbd.ttf', s)
reg = lambda s: ImageFont.truetype(F + 'arial.ttf', s)

img = Image.new('RGB', (W, H), CHAR)
# photo on the right 62%, fading into the charcoal panel
pw = int(W * 0.6)
ph = ImageOps.fit(ImageOps.exif_transpose(Image.open(photo_p)).convert('RGB'), (pw, H), centering=(0.5, 0.45))
img.paste(ph, (W - pw, 0))
fade = Image.new('L', (W, H), 0)
fd = ImageDraw.Draw(fade)
x0, x1 = W - pw, W - pw + 420
for x in range(W):
    a = 255 if x < x0 else (0 if x > x1 else int(255 * (1 - (x - x0) / (x1 - x0)) ** 1.1))
    fd.line([(x, 0), (x, H)], fill=a)
img = Image.composite(Image.new('RGB', (W, H), CHAR), img, fade)

d = ImageDraw.Draw(img)
X = 70
d.rectangle([X, 150, X + 70, 156], fill=ORANGE)
d.text((X, 176), 'AD STRUCTURAL SOLUTIONS', font=bold(30), fill=ORANGE)
d.text((X, 214), '(OPC) PRIVATE LIMITED', font=bold(22), fill=(200, 200, 205))
d.text((X, 262), 'Strength in', font=bold(70), fill=(255, 255, 255))
d.text((X, 340), 'every structure', font=bold(70), fill=(255, 255, 255))
d.text((X, 434), 'Pile & foundation testing · Kolkata', font=reg(28), fill=(200, 200, 205))

logo = Image.open(logo_p).convert('RGBA')
logo = logo.resize((int(logo.width * 70 / logo.height * 1.0), 70), Image.LANCZOS)
tile = Image.new('RGB', (logo.width + 36, 86), (255, 255, 255))
tile.paste(logo, (18, 8), logo)
img.paste(tile, (X, 500))
img.save(out, quality=86, optimize=True, progressive=True)
print(out, img.size)

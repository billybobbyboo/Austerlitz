"""Before and after side by side, from tools/goldbach/views.js's pictures: python3 tools/goldbach/pairs.py SHOTS OUT  (Pillow)"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
S, O = sys.argv[1], sys.argv[2]; os.makedirs(O, exist_ok=True)
T = {"girzikowitz": "Girzikowitz", "kobelnitz": "Kobelnitz and its pond", "telnitz": "Telnitz and the Menitz mere", "santon": "The Santon and the upper Goldbach", "field": "The whole field",
     "kobelnitz-paper": "Kobelnitz, the paper map", "field-paper": "The whole field, the paper map"}
def font(n):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"):
        if os.path.exists(p): return ImageFont.truetype(p, n)
    return ImageFont.load_default(n)
for k, t in T.items():
    a, b = (os.path.join(S, k + "-" + n + ".jpg") for n in ("before", "after"))
    if not (os.path.exists(a) and os.path.exists(b)): print("missing", k); continue
    W, H, B = 1280, 720, 44; im = Image.new("RGB", (2 * W + 8, H + B), (24, 26, 30)); d = ImageDraw.Draw(im)
    for i, (f, w) in enumerate(((a, "until January 2027"), (b, "now"))):
        im.paste(Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS), (i * (W + 8), B)); d.text((i * (W + 8) + 14, 10), t + ": " + w, fill=(236, 232, 220), font=font(21))
    im.save(os.path.join(O, k + ".jpg"), quality=86, optimize=True); print(k, os.path.getsize(os.path.join(O, k + ".jpg")) // 1024, "KB")

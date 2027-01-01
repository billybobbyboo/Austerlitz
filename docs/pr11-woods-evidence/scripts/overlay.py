#!/usr/bin/env python3
"""PR 11, the reading part: draw the seven woods' outlines (data/outlines.json) over the map frames (data/frames.json).

    python3 -I docs/pr11-woods-evidence/scripts/overlay.py CAPTURES OUT [--crop]

CAPTURES holds the frames as W1_II.png ... W7_III.png (1240 x 960, 2 m a pixel). Nothing of the map is changed: a red outline, a scale
bar and a label are drawn over it. --crop keeps the outline's box and 250 m round it, twice enlarged, for a close reading."""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(D, "..", "data")
O = json.load(open(os.path.join(DATA, "outlines.json"))); F = json.load(open(os.path.join(DATA, "frames.json")))
cap, out, crop = sys.argv[1], sys.argv[2], "--crop" in sys.argv
os.makedirs(out, exist_ok=True)
try: font = ImageFont.truetype("DejaVuSans-Bold.ttf", 20)
except OSError: font = ImageFont.load_default(20)
for w in O["woods"]:
    x0, y0, x1, y1 = F["boxes"][w["id"]]
    for s in ("II", "III"):
        p = os.path.join(cap, f"{w['id']}_{s}.png")
        if not os.path.exists(p): continue
        im = Image.open(p).convert("RGB"); k = im.width / (x1 - x0)
        px = lambda q, K=1.0, o=(0, 0): ((q[0] - x0) * k * K - o[0], (y1 - q[1]) * k * K - o[1])
        K, off = 1, (0, 0)
        if crop:
            b = w["box_jtsk"]; a = px((b[0] - 250, b[3] + 250)); c = px((b[2] + 250, b[1] - 250)); K = 2
            a = (max(0, int(a[0])), max(0, int(a[1]))); c = (min(im.width, int(c[0])), min(im.height, int(c[1])))
            im = im.crop((*a, *c)).resize(((c[0] - a[0]) * 2, (c[1] - a[1]) * 2), Image.LANCZOS); off = (a[0] * 2, a[1] * 2)
        d = ImageDraw.Draw(im)
        for r in w["ring"]:
            if r["area_km2"] < 0.001: continue
            P = [px(q, K, off) for q in r["jtsk"]]; d.line(P + [P[0]], fill=(230, 0, 0), width=3)
        L = 500 * k * K; X, Y = 16, im.height - 22
        d.rectangle((X - 8, Y - 34, X + L + 8, Y + 12), fill=(255, 255, 255)); d.line((X, Y, X + L, Y), fill=(0, 0, 0), width=5); d.text((X, Y - 30), "500 m", fill=(0, 0, 0), font=font)
        t = f"{w['id']} {w['name']} - {'II, 1836-52' if s == 'II' else 'III, after 1918'}"; q = d.textbbox((0, 0), t, font=font)
        d.rectangle((0, 0, q[2] + 16, q[3] + 12), fill=(255, 255, 255)); d.text((8, 5), t, fill=(200, 0, 0), font=font)
        im.save(os.path.join(out, f"{w['id']}_{s}{'_close' if crop else ''}.jpg"), quality=86)

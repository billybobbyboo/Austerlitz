#!/usr/bin/env python3
"""The gap in the Second Survey's mosaic: level-7 tiles (8 m a pixel) round the three western woods, with their outlines. The archived
originals are in docs/stage8-evidence/8h/geo/raw/cenia; the two tiles of column 80 are captures of 1 January 2027 (data/sources.json).
    python3 -I docs/pr11-woods-evidence/scripts/gap.py CAPTURES OUT.jpg"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(D, "..", "..", "stage8-evidence", "8h", "geo", "raw", "cenia", "II_vojenske_mapovani")
O = json.load(open(os.path.join(D, "..", "data", "outlines.json"))); cap, out = sys.argv[1:3]
res = 3657600 * 0.00028 / 2 ** 7; T = 512 * res; r0, c0, nr, nc = 59, 80, 3, 5
M = Image.new("RGB", (nc * 512, nr * 512), (120, 120, 160)); have = []
for r in range(r0, r0 + nr):
    for c in range(c0, c0 + nc):
        p = os.path.join(R, f"7_{r}_{c}.img"); q = os.path.join(cap, f"II_7_{r}_{c}.png"); b = os.path.join(cap, f"II_7_{r}_{c}_blank.png")
        if os.path.exists(p): im = Image.open(p).convert("RGBA")
        elif os.path.exists(q): im = Image.open(q).convert("RGBA").crop((0, 44, 512, 556))
        elif os.path.exists(b): im = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
        else: continue
        bg = Image.new("RGBA", (512, 512), (185, 185, 185, 255)); bg.alpha_composite(im); M.paste(bg.convert("RGB"), ((c - c0) * 512, (r - r0) * 512)); have.append((r, c))
d = ImageDraw.Draw(M); f = ImageFont.truetype("DejaVuSans-Bold.ttf", 26)
px = lambda q: ((q[0] + 925000 - c0 * T) / res, (-920000 - q[1] - r0 * T) / res)
for w in O["woods"]:
    for g in w["ring"]:
        if g["area_km2"] > .001: P = [px(q) for q in g["jtsk"]]; d.line(P + [P[0]], fill=(230, 0, 0), width=4)
    x, y = px(w["centre_jtsk"])
    if 0 < x < M.width and 0 < y < M.height: d.text((x - 20, y - 15), w["id"], fill=(200, 0, 0), font=f)
d.rectangle((10, M.height - 50, 10 + 2000 / res + 16, M.height - 6), fill="white"); d.line((18, M.height - 14, 18 + 2000 / res, M.height - 14), fill="black", width=6); d.text((18, M.height - 50), "2 km", fill="black", font=f)
M.resize((M.width * 6 // 10, M.height * 6 // 10), Image.LANCZOS).save(out, quality=84); print("tiles", have)

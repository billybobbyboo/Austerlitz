#!/usr/bin/env python3
"""How much of each outline carries the Third Survey's green wood tint (a count of pixels, no reading), and how much of it carries the
Second Survey's grey-green wood wash by the polygons of data/reading-1.json (wood_px, in the frame's pixels).
    python3 -I docs/pr11-woods-evidence/scripts/green.py CAPTURES"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(D, "..", "data"); cap = sys.argv[1]
O = json.load(open(os.path.join(DATA, "outlines.json"))); F = json.load(open(os.path.join(DATA, "frames.json")))
def mask(w):
    x0, y0, x1, y1 = F["boxes"][w["id"]]; m = Image.new("L", (1240, 960), 0); d = ImageDraw.Draw(m)
    for r in w["ring"]: d.polygon([((q[0] - x0) / 2, (y1 - q[1]) / 2) for q in r["jtsk"]], fill=255)
    return np.asarray(m) > 0
rp = os.path.join(DATA, "reading-1.json"); R1 = json.load(open(rp)) if os.path.exists(rp) else {}
for w in O["woods"]:
    m = mask(w); a = np.asarray(Image.open(os.path.join(cap, w["id"] + "_III.png")).convert("RGB")).astype(int)
    g = (a[..., 1] - a[..., 0] > 12) & (a[..., 1] - a[..., 2] > 12); s = f"{w['id']} outline {m.sum() * 4 / 1e6:.3f} km2 | III: green inside {100 * (g & m).sum() / m.sum():.1f} %, green in the whole frame {g.sum() * 4 / 1e6:.3f} km2"
    for part in (R1.get(w["id"], {}).get("II", {}) or {}).get("wood_px", []):
        q = Image.new("L", (1240, 960), 0); ImageDraw.Draw(q).polygon([tuple(p) for p in part], fill=255); q = np.asarray(q) > 0
        s += f" | II: wood polygon inside the outline {100 * (q & m).sum() / m.sum():.1f} % ({(q & m).sum() * 4 / 1e6:.3f} km2)"
    print(s)

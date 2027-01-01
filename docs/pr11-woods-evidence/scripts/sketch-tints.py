#!/usr/bin/env python3
"""The washes inside W2 and W3 on the sketches' thumbnails against washes that are sure on the same kind of sheet: the great wood north of
Bosenitz (MOR273018260, dark grey, the sheet of 1826) and the Fasangarten of Sokolnitz (MOR246318250, 1825; 8H traced it on the large tiles),
the meadow "462" west of Kobelnitz (8G: grass tufts) and lettered strips of arable. A pixel is 17 m, so the writing darkens the arable.
    python3 -I docs/pr11-woods-evidence/scripts/sketch-tints.py"""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(D, "..", "data"); RAW = os.path.join(D, "..", "..", "stage8-evidence", "8h", "geo", "raw", "mza")
F = json.load(open(os.path.join(DATA, "sketch-frames.json"))); R = json.load(open(os.path.join(DATA, "sketch-fit.json")))
IM = {i: np.asarray(Image.open(os.path.join(RAW, i, "map.jpg")).convert("RGB")).astype(float) for i in ("MOR102418250", "MOR273018260", "MOR246318250")}
def poly(sid, P, Z=4):
    h, w = IM[sid].shape[:2]; m = Image.new("L", (w * Z, h * Z), 0); ImageDraw.Draw(m).polygon([(x * Z, y * Z) for x, y in P], fill=255); return np.asarray(m.resize((w, h), Image.BOX)).astype(float) / 255
def outl(sid, w):
    f = R[sid]; k = 1 / f["m_per_px"]; th = math.radians(f["turn_deg"]); c, s = math.cos(th), math.sin(th); x0, y0 = f["origin_px"]; m = 0
    for r in F[sid]["outlines"][w]: m = np.maximum(m, poly(sid, [(x0 + k * (e * c + n * s), y0 - k * (n * c - e * s)) for e, n in r]))
    return m
def cls(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; L = a.mean(axis=-1)
    green = (g - r > 2); dark = (L < 118) & (abs(r - g) < 14) & (r - b < 32) & ~green
    return green, dark
def smooth(a):  # 3 x 3 mean: writing is one pixel, a wash is many
    p = np.pad(a, ((1, 1), (1, 1), (0, 0)), mode="edge"); return sum(p[1 + i:p.shape[0] - 1 + i, 1 + j:p.shape[1] - 1 + j] for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9
def rep(name, sid, m):
    a = smooth(IM[sid]); q = m > 0.5; v = a[q]; g, d = cls(v)
    print(f"{name:62s} {q.sum():5d} px  mean RGB {v.mean(axis=0).round().astype(int)}  green {100 * g.mean():4.0f} %  dark grey {100 * d.mean():4.0f} %  darkest 10 % of the 3x3 means: {np.percentile(v.mean(axis=1), 10):.0f}")
box = lambda sid, x0, y0, x1, y1: poly(sid, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
rep("sure wood: north of Bosenitz, 1826", "MOR273018260", box("MOR273018260", 84, 45, 105, 78)); rep("sure wood: north of Bosenitz, 1826, second patch", "MOR273018260", box("MOR273018260", 110, 90, 122, 125))
rep("sure wood: the Fasangarten, 1825 (Sokolnitz)", "MOR246318250", box("MOR246318250", 232, 100, 244, 120))
rep("sure meadow: '462' west of Kobelnitz, 1825", "MOR102418250", box("MOR102418250", 112, 140, 128, 165)); rep("lettered arable: Kobelnitz A04D, south of W2", "MOR102418250", box("MOR102418250", 168, 145, 210, 168))
rep("lettered arable: Bosenitz A05C", "MOR273018260", box("MOR273018260", 112, 176, 135, 210))
rep("W2, the copse west of the plateau, 1825", "MOR102418250", outl("MOR102418250", "W2")); rep("W3, the copse behind the Santon, 1826", "MOR273018260", outl("MOR273018260", "W3"))

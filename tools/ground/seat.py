#!/usr/bin/env python3
"""The read streams seated on the valley floor of the laser ground, where a reading puts the brook up a slope. A reading is good to 15-50 m; where the line stands
more than 3 m above the lowest ground within 130 m of it, it cannot be the brook's bed as read, and is moved sideways onto the floor by the least that does it.
Everywhere else the reading stands to the point. Allowed: the Goldbach north of map y 125 (GB-A and the top of GB-B), the Ricka, Bosenitz's brook, the other side
brooks and the Littawa; the Goldbach below, the owner's line of #149, is not touched.
  python3 tools/ground/seat.py <folder with the GeoTIFFs>     writes docs/ground-2027-01/seated.json; prints what moved"""
import json, math, os, sys, subprocess
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); D = os.path.join(ROOT, "docs", "ground-2027-01"); sys.argv = [sys.argv[0], sys.argv[1]]
from PIL import Image, ImageFile
ImageFile.LOAD_TRUNCATED_IMAGES = True; R = json.load(open(os.path.join(D, "dem", "request.json")))["requests"][0]; A = np.array(Image.open(os.path.join(sys.argv[1], R["file"]))).astype("f8"); w0, s0, e0, n0 = R["bbox"]; ny, nx = A.shape
c = np.array(json.loads(subprocess.run(["node", "-e", 'const G=require(process.argv[1]+"/geo.js");console.log(JSON.stringify([[0,0],[100,0],[0,100]].map(p=>G.toGeo(p[0],p[1]))))', ROOT], capture_output=True, text=True, check=True).stdout))
def dem(x, y):
    la = c[0, 0] + x / 100 * (c[1, 0] - c[0, 0]) + y / 100 * (c[2, 0] - c[0, 0]); lo = c[0, 1] + x / 100 * (c[1, 1] - c[0, 1]) + y / 100 * (c[2, 1] - c[0, 1]); X = (lo - w0) / (e0 - w0) * nx - .5; Y = (n0 - la) / (n0 - s0) * ny - .5
    i = np.clip(np.floor(X).astype(int), 0, nx - 2); j = np.clip(np.floor(Y).astype(int), 0, ny - 2); u, v = X - i, Y - j; return (A[j, i] * (1 - u) + A[j, i + 1] * u) * (1 - v) + (A[j + 1, i] * (1 - u) + A[j + 1, i + 1] * u) * v
KU = 31.6; OFF = np.arange(-4.2, 4.21, .2)
def rdp(l, e):
    if len(l) < 3: return l
    a, b = l[0], l[-1]; L = math.dist(a, b) or 1e-9; d, i = max((abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / L, k) for k, p in enumerate(l[1:-1], 1)); return rdp(l[:i + 1], e)[:-1] + rdp(l[i:], e) if d > e else [a, b]
def seat(name, line, may=lambda p: True):
    P = []; src = []
    for k, (a, b) in enumerate(zip(line, line[1:])):
        n = max(1, math.ceil(math.dist(a, b) / 1.0)); P += [(a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n) for t in range(n)]; src += [k if t == 0 else None for t in range(n)]
    P.append(tuple(line[-1])); src.append(len(line) - 1); P = np.array(P); n = len(P); T = np.array([P[min(n - 1, i + 3)] - P[max(0, i - 3)] for i in range(n)]); T /= np.hypot(*T.T)[:, None]; N = np.stack([-T[:, 1], T[:, 0]], 1)
    X = P[:, None, 0] + N[:, None, 0] * OFF; Y = P[:, None, 1] + N[:, None, 1] * OFF; h = dem(X, Y); low = h.min(1, keepdims=True); ex = h - low; z = len(OFF) // 2; off = np.zeros(n)
    bad = (ex[:, z] > 3) & np.array([may(p) for p in P]); g = bad.copy()
    for i in np.nonzero(bad)[0]: g[max(0, i - 8):i + 9] = True      # eased in and out over 250 m either side
    g &= np.array([may(p) for p in P]); i = 0; moved = []
    while i < n:
        if not g[i]: i += 1; continue
        j = i
        while j + 1 < n and g[j + 1]: j += 1
        C = np.maximum(0, ex[i:j + 1] - 1) ** 2 / 8 + (OFF * KU / 60) ** 2; E = np.full(C.shape, 1e18); B = np.zeros(C.shape, int); E[0] = C[0] if i == 0 else np.where(np.arange(len(OFF)) == z, C[0], 1e18); S = ((OFF[:, None] - OFF[None, :]) * KU / 14) ** 2
        for k in range(1, len(C)): Q = E[k - 1][None, :] + S; B[k] = Q.argmin(1); E[k] = Q.min(1) + C[k]
        m = E[-1].argmin() if j == n - 1 and name != "x" else z; path = [m]
        for k in range(len(C) - 1, 0, -1): m = B[k][m]; path.append(m)
        o = OFF[np.array(path[::-1])]
        if np.abs(o).max() * KU < 10: g[i:j + 1] = False; i = j + 1; continue      # less than the reading's own error: the reading stands
        off[i:j + 1] = o; moved.append(dict(from_map=[round(float(v), 1) for v in P[i]], to_map=[round(float(v), 1) for v in P[j]], km=round((j - i) * KU / 1000, 2), median_m=round(float(np.median(np.abs(off[i:j + 1]))) * KU), most_m=round(float(np.abs(off[i:j + 1]).max()) * KU), above_floor_was_m=round(float(ex[i:j + 1, z].max()), 1), above_floor_is_m=round(float(max(ex[k, int(np.argmin(np.abs(OFF - off[k])))] for k in range(i, j + 1))), 1))); i = j + 1
    out = []; i = 0
    while i < n:
        if not g[i]:
            if src[i] is not None: out.append([float(v) for v in line[src[i]]])
            i += 1; continue
        j = i
        while j + 1 < n and g[j + 1]: j += 1
        q = [list(P[k] + N[k] * off[k]) for k in range(i, j + 1)]; out += [[round(a, 1), round(b, 1)] for a, b in rdp(q, .3)]; i = j + 1
    return out, moved
s = json.load(open(os.path.join(D, "streams.json"))); GB = json.load(open(os.path.join(D, "goldbach.json"))); res = {}; rep = {}
res["GOLDBACH"], rep["Goldbach"] = seat("GOLDBACH", GB, lambda p: p[1] < 125); res["LITAVA"], rep["Littawa"] = seat("LITAVA", s["LITAVA"], lambda p: not (440 < p[1] + 0 * p[0] or (415 < p[1] and p[0] < 276))); res["BROOKS"] = {}
def snap(l, main):   # a mouth ends on its river
    best = min(((math.dist(l[-1], q), q) for a, b in zip(main, main[1:]) for t in np.linspace(0, 1, 9) for q in [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]]), key=lambda v: v[0]); return l[:-1] + [[round(best[1][0], 1), round(best[1][1], 1)]] if best[0] > .15 else l
for k, l in s["BROOKS"].items(): o, rep[k] = seat(k, l); res["BROOKS"][k] = snap(o, res["LITAVA"] if k == "Krzenowitz" else res["GOLDBACH"])
json.dump(dict(what="the streams as drawn, map units: the readings (streams.json, goldbach.json) moved onto the valley floor where they stood more than 3 m above it", lines=res, moved=rep), open(os.path.join(D, "seated.json"), "w"), separators=(",", ":"))
for k, v in rep.items(): print(k, *(["%s-%s %.2f km, median %d m, most %d m; above the floor by up to %.1f, now %.1f" % (m["from_map"], m["to_map"], m["km"], m["median_m"], m["most_m"], m["above_floor_was_m"], m["above_floor_is_m"]) for m in v] or ["as read"]), sep="\n   ")

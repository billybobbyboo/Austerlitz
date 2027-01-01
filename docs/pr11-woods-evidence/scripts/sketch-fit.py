#!/usr/bin/env python3
"""Place the sketches of 1825 (Kobelnitz with Puntowitz, MOR102418250) and 1826 (Bosenitz, MOR273018260) by today's commune boundaries,
on their whole-sheet thumbnails (about 17.7 m a pixel: 1/48 of the scan), and draw the outlines W2 and W3 on them.

    python3 -I docs/pr11-woods-evidence/scripts/sketch-fit.py OUTDIR [--write]

The scale and the turn are not free guesses: 8G measured 2.68 to 2.79 px/m at level 4 and a turn under 0.7 degrees on the sister sheets
(docs/stage8-evidence/8g/readings-cadastre.md, 0.2), so the search is held to 2.60 to 2.90 and +-1.5. The score is the step in brightness
from just outside to just inside the boundary (the communes are washed and written over, the paper outside is bare). Then, along each
boundary normal, the place of the steepest step is found: its distance from the boundary is the residual. Stretches where the sketch has no
outer edge (Bosenitz's west side: the sheet of 1826 also draws Welatitz there) are left out by name."""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(D, "..", "data"); RAW = os.path.join(D, "..", "..", "stage8-evidence", "8h", "geo", "raw", "mza")
F = json.load(open(os.path.join(DATA, "sketch-frames.json"))); out = sys.argv[1]; os.makedirs(out, exist_ok=True)
CFG = {"MOR102418250": {"start": (0, 0), "skip": lambda e, n: False},
       "MOR273018260": {"start": (147, 247), "skip": lambda e, n: e < -150 and n < 2000 and not n < -1250}}
# Kobelnitz's start: 8H's placing (the Sokolnitz fit carried over by the shared sheet), in thumbnail pixels
CFG["MOR102418250"]["start"] = (2 * 54 + (732.51 + 67.645 * 0.6804 - 651) / 651 * 54, 3 * 43 + (767.735 - 63.2 * 0.6804 + 1044) / 522 * 43)
def blur(a, r):
    k = np.exp(-np.arange(-3 * r, 3 * r + 1) ** 2 / (2 * r * r)); k /= k.sum(); p = np.pad(a, 3 * int(r), mode="edge")
    p = np.apply_along_axis(lambda v: np.convolve(v, k, "valid"), 0, p); return np.apply_along_axis(lambda v: np.convolve(v, k, "valid"), 1, p)
def at(a, x, y):
    x = np.clip(x, 0, a.shape[1] - 1.001); y = np.clip(y, 0, a.shape[0] - 1.001); i = x.astype(int); j = y.astype(int); u = x - i; v = y - j
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v
RES = {}
for sid, s in F.items():
    im = Image.open(os.path.join(RAW, sid, "map.jpg")).convert("RGB"); L = blur(np.asarray(im).astype(float).mean(axis=2), 1)
    # boundary of the union: drop the stretches two territories share
    P = []; rings = [np.array(r) for r in s["territories"].values()]
    for a, r in enumerate(rings):
        q = np.vstack([r, r[:1]]); area = np.sum(q[:-1, 0] * q[1:, 1] - q[1:, 0] * q[:-1, 1]); sg = 1 if area > 0 else -1
        for p0, p1 in zip(q[:-1], q[1:]):
            l = np.hypot(*(p1 - p0))
            if l < 1: continue
            t = (p1 - p0) / l; nrm = np.array([t[1], -t[0]]) * sg          # outward
            for d in np.arange(10, l, 20) if l > 20 else [l / 2]:
                m = p0 + t * d
                if any(b != a and np.min(np.hypot(*(o - m).T)) < 40 for b, o in enumerate(rings)): continue
                if CFG[sid]["skip"](*m): continue
                P.append([*m, *nrm])
    P = np.array(P)
    def px(e, n, par): x0, y0, k, th = par; c, q = math.cos(th), math.sin(th); return x0 + k * (e * c + n * q), y0 - k * (n * c - e * q)
    def score(par):
        o = at(L, *px(P[:, 0] + 45 * P[:, 2], P[:, 1] + 45 * P[:, 3], par)); i = at(L, *px(P[:, 0] - 45 * P[:, 2], P[:, 1] - 45 * P[:, 3], par)); return np.mean(np.clip(o - i, -40, 40))
    best = (-1e9, None); x0, y0 = CFG[sid]["start"]
    for step, rng, ks, ths in ((1.0, 9, np.linspace(2.60, 2.90, 7), np.radians(np.linspace(-1.5, 1.5, 7))), (0.25, 5, None, None), (0.1, 5, None, None)):
        if best[1]: (x0, y0, k0, t0) = best[1]; f = 0.02 if step > 0.2 else 0.008; ks = (k0 * 48 + np.linspace(-f, f, 5)); ths = t0 + np.radians(np.linspace(-.2, .2, 5) if step > .2 else np.linspace(-.08, .08, 5))
        for dx in np.arange(-rng, rng + 1) * step:
            for dy in np.arange(-rng, rng + 1) * step:
                for k4 in ks:
                    for th in ths:
                        v = score((x0 + dx, y0 + dy, k4 / 48, th))
                        if v > best[0]: best = (v, (x0 + dx, y0 + dy, k4 / 48, th))
    par = best[1]; off = np.arange(-120, 121, 6.0)
    prof = np.array([at(L, *px(P[:, 0] + o * P[:, 2], P[:, 1] + o * P[:, 3], par)) for o in off]); g = np.diff(prof, axis=0) / 6
    j = g.argmax(axis=0); ok = g.max(axis=0) > 0.25; r = (off[j] + 3)[ok]
    RES[sid] = {"title": s["title"], "px_per_m_level4": round(par[2] * 48, 3), "turn_deg": round(math.degrees(par[3]), 2), "origin_px": [round(par[0], 2), round(par[1], 2)], "origin_wgs84": s["origin_wgs84"],
                "m_per_px": round(1 / par[2], 2), "samples": int(len(P)), "samples_with_an_edge": int(ok.sum()), "residual_m": {"median_signed": round(float(np.median(r)), 1), "median_abs": round(float(np.median(abs(r))), 1), "p75_abs": round(float(np.percentile(abs(r), 75)), 1), "p90_abs": round(float(np.percentile(abs(r), 90)), 1)}}
    print(sid, json.dumps(RES[sid]))
    Z = 6; big = im.resize((im.width * Z, im.height * Z), Image.LANCZOS); d = ImageDraw.Draw(big); pt = lambda q: tuple(v * Z for v in px(q[0], q[1], par))
    for t in s["territories"].values(): d.line([pt(q) for q in t + t[:1]], fill=(255, 0, 255), width=2)
    for rs in s["outlines"].values():
        for o in rs: d.line([pt(q) for q in o + o[:1]], fill=(230, 0, 0), width=3)
    big.save(os.path.join(out, sid + "_fit.png"))
if "--write" in sys.argv: json.dump(RES, open(os.path.join(DATA, "sketch-fit.json"), "w"), indent=1, ensure_ascii=False)

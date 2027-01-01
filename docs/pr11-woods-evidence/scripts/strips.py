#!/usr/bin/env python3
"""Widths of the field strips on the cadastral sketches of 1825 and 1826: image measurement only.

    python3 -I docs/pr11-woods-evidence/scripts/strips.py OUTDIR [--only ID] [--write]

Each block of strips in data/strip-blocks.json has one or more transects, [x0, y0, x1, y1] in the pixels of its picture, laid across the
strips where the writing is thin. Along a transect, at every quarter pixel, the script asks how much of a short line through that point
(half length L), turned by every angle within +-span of the block's strip direction, is ink darker than its surroundings; a boundary is a
local maximum where at least `thr` of the line is ink. So a boundary must run on: writing does not pass. The blue pixel grid printed on
8G's two pictures is masked by its colour. A width is the distance between two neighbouring boundaries square to the strip, in metres by
the sheet's scale (docs/stage8-evidence/8g/readings-cadastre.md, 0.2). Every line was then looked at on the enlarged pictures: `keep` names the
boundaries by their place along the transect, in pixels (or `drop` and `add` the false and the missed ones). The pictures this script
draws show all of it: kept in red, dropped in blue, set by eye where the search found none in green. `gap` lists stretches between two boundaries that are no strip (a road, a brook, a plot edge missing)."""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(D, "..", "data"); S8 = os.path.join(D, "..", "..", "stage8-evidence"); MZ = os.path.join(S8, "8h", "geo", "raw", "mza")
B = json.load(open(os.path.join(DATA, "strip-blocks.json"))); out = sys.argv[1]; os.makedirs(out, exist_ok=True); only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
def piece(sk, s, lev):
    n = 3 if lev == 2 else 6; im = Image.new("RGB", (217 * n, 174 * n), (0, 0, 0))
    for y in range(n):
        for x in range(n):
            p = f"little/A{s}-{'ABC'[x]}{y+1}.jpg" if lev == 2 else f"Small/A{s}-{'ABC'[x//2]}{y//2+1}-{'AB'[x%2]}{y%2+1}.jpg"; p = os.path.join(MZ, sk, p)
            if os.path.exists(p): im.paste(Image.open(p), (x * 217, y * 174))
    return im
def picture(p):
    if "file" in p: return Image.open(os.path.join(S8, p["file"])).convert("RGB")
    return piece(p["sketch"], p["piece"], p["level"])
def bil(a, x, y):
    x = np.clip(x, 0, a.shape[1] - 1.001); y = np.clip(y, 0, a.shape[0] - 1.001); i = x.astype(int); j = y.astype(int); u = x - i; v = y - j
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v
def darkness(im, r, grid):
    a = np.asarray(im).astype(float); g = a.mean(axis=2); mask = (a[..., 2] - a[..., 0] > 4) if grid else np.zeros(g.shape, bool)          # the printed blue grid, and a pixel round it
    if grid: mask = mask | np.roll(mask, 1, 0) | np.roll(mask, -1, 0) | np.roll(mask, 1, 1) | np.roll(mask, -1, 1)
    from PIL import ImageFilter
    bg = np.asarray(Image.fromarray(g.astype(np.uint8)).filter(ImageFilter.MedianFilter(2 * r + 1))).astype(float); d = bg - g; d[mask] = np.nan; return d
res = {}; F = ImageFont.truetype("DejaVuSans.ttf", 13)
for b in B["blocks"]:
    if only and b["id"] != only: continue
    P = B["pictures"][b["picture"]]; im = picture(P); k = P["px_per_m"]; dk = darkness(im, P.get("bg", 7), "file" in P); fin = np.where(np.isnan(dk), 0, dk); ok = (~np.isnan(dk)).astype(float)
    L = b.get("L", 28); thr = b.get("thr", .62); ink = b.get("ink", 9); widths = []; rows = []
    Z = b.get("zoom", 3)
    for ti, t in enumerate(b["transects"]):
        x0, y0, x1, y1 = t["line"]; l = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / l, (y1 - y0) / l; U = np.arange(0, l, .25); V = np.arange(-t.get("L", L), t.get("L", L) + .1, 1.0)
        base = math.radians(t["dir"]) ; best = np.zeros(len(U)); ang = np.zeros(len(U))
        for a in np.arange(-t.get("span", b.get("span", 6)), t.get("span", b.get("span", 6)) + .01, .5):
            th = base + math.radians(a); X = x0 + U[:, None] * ux + V[None] * math.cos(th); Y = y0 + U[:, None] * uy + V[None] * math.sin(th)
            dd = np.maximum(np.maximum(bil(fin, X, Y), bil(fin, X + .5 * ux, Y + .5 * uy)), bil(fin, X - .5 * ux, Y - .5 * uy)); w = bil(ok, X, Y) > .5
            f = ((dd > ink) & w).sum(axis=1) / np.maximum(w.sum(axis=1), 1); m = f > best; best[m] = f[m]; ang[m] = th
        pk = []; mn = t.get("min_px", b.get("min_px", 3))
        for i in np.argsort(-best):
            if best[i] < t.get("thr", thr): break
            if all(abs(U[i] - U[j]) >= mn for j in pk): pk.append(i)
        L0 = sorted((float(U[i]), float(ang[i]), "k") for i in pk); sel = t.get("keep"); hit = lambda q: min(L0, key=lambda z: abs(z[0] - q)) if L0 and min(abs(z[0] - q) for z in L0) < 2.2 else None
        drop = t.get("drop", []); keep = [(u, a, "k") for u, a, _ in L0 if (any(hit(q) and hit(q)[0] == u for q in sel) if sel else not any(abs(u - q) < 1.6 for q in drop))]; dr = [(u, a) for u, a, _ in L0 if not any(u == k[0] for k in keep)]
        def near(u): return min(keep, key=lambda z: abs(z[0] - u))[1] if keep else base
        keep = sorted(keep + [(float(u), near(u), "a") for u in t.get("add", []) + [q for q in (sel or []) if not hit(q)]]); gaps = t.get("gap", [])
        for (u, a, _), (v, c, _) in zip(keep, keep[1:]):
            m = (a + c) / 2; w = (v - u) * abs(-math.sin(m) * ux + math.cos(m) * uy) / k
            if any(u - 1 <= (g[0] + g[1]) / 2 <= v + 1 for g in gaps): rows.append((u, v, None)); continue
            widths.append(round(w, 1)); rows.append((u, v, round(w, 1)))
        pad = 40; c = (int(max(0, min(x0, x1) - pad)), int(max(0, min(y0, y1) - pad)), int(min(im.width, max(x0, x1) + pad)), int(min(im.height, max(y0, y1) + pad)))
        q = im.crop(c).resize(((c[2] - c[0]) * Z, (c[3] - c[1]) * Z), Image.LANCZOS); d = ImageDraw.Draw(q); H = t.get("L", L)
        def ln(u, a, col): x, y = x0 + u * ux, y0 + u * uy; d.line([((x + s * H * math.cos(a) - c[0]) * Z, (y + s * H * math.sin(a) - c[1]) * Z) for s in (-1, 1)], fill=col, width=1)
        for u, a, s in keep: ln(u, a, (230, 0, 0) if s == "k" else (0, 150, 0))
        for u, a in dr: ln(u, a, (0, 60, 255))
        for n, (u, v, w) in enumerate([r for r in rows[-(len(keep) - 1):]] if len(keep) > 1 else []):
            x, y = x0 + (u + v) / 2 * ux, y0 + (u + v) / 2 * uy; a = near((u + v) / 2); d.text(((x + (H + 4) * math.cos(a) - c[0]) * Z, (y + (H + 4) * math.sin(a) - c[1]) * Z - 7), "-" if w is None else f"{w:.1f}", fill=(160, 0, 160), font=F)
        q.save(os.path.join(out, f"{b['id']}_{ti + 1}.png"))
        if only: print(ti + 1, "u:", [round(z[0], 1) for z in keep])
    w = np.array(widths); r = {"place": b["place"], "block": b["name"], "picture": b["picture"], "n": len(w), "widths_m": widths}
    if len(w): r.update(median=round(float(np.median(w)), 1), q1=round(float(np.percentile(w, 25)), 1), q3=round(float(np.percentile(w, 75)), 1), min=float(w.min()), max=float(w.max()))
    res[b["id"]] = r; print(b["id"], b["place"], "|", b["name"], "| n", r["n"], "| median", r.get("median"), "| middle half", r.get("q1"), "-", r.get("q3"), "| range", r.get("min"), "-", r.get("max"))
if "--write" in sys.argv: json.dump(res, open(os.path.join(DATA, "strip-widths-1.json"), "w"), indent=1, ensure_ascii=False)

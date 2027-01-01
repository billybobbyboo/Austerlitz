#!/usr/bin/env python3
"""Cut one window out of a map layer's captures (each .jpg with a .json giving its corners in EPSG:5514) and, if asked, draw over it the streams world.js draws,
today's watercourses, a reading of this folder and a grid for reading places off. Nothing of the map is changed: only lines and labels are drawn on top.

  python3 -I docs/streams-evidence/scripts/cut.py CAPTURES LAYER E0 N0 E1 N1 OUT.jpg [--px M_PER_PIXEL] [--lines drawn,today,read:FILE:KEY...] [--grid STEP] [--title TEXT]
LAYER: a folder of CAPTURES (imp, orig, II, III). E0 N0 the south-west corner, E1 N1 the north-east one, EPSG:5514, metres. --grid STEP: a tick every STEP metres,
labelled in metres from the window's south-west corner. --fix E,N: the layer itself lies that many metres too far west and south (data/windows.json) and is moved.
Colours: red, drawn in world.js today; blue, today's watercourses; purple, the first reader; orange, the second."""
import sys, os, json, glob, argparse
from PIL import Image, ImageChops, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(HERE, "..", "data")
def font(s):
    for f in ("DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try: return ImageFont.truetype(f, s)
        except OSError: pass
    return ImageFont.load_default(s)
def window(cap, layer, e0, n0, e1, n1, px):
    W, H = round((e1 - e0) / px), round((n1 - n0) / px); im = Image.new("RGB", (W, H), "white"); used = []
    for j in sorted(glob.glob(os.path.join(cap, layer, "*.json"))):
        m = json.load(open(j))
        if "xmin" not in m or m["xmax"] < e0 or m["xmin"] > e1 or m["ymax"] < n0 or m["ymin"] > n1: continue
        s = Image.open(j[:-5] + ".jpg").convert("RGB"); rx = (m["xmax"] - m["xmin"]) / s.width; ry = (m["ymax"] - m["ymin"]) / s.height; foot = 24 if layer == "imp" else 0   # the viewer's credit line covers a strip at the foot
        a, b = max(e0, m["xmin"]), min(e1, m["xmax"]); c, d = max(n0, m["ymin"] + foot * ry), min(n1, m["ymax"])
        if b - a < 2 * px or d - c < 2 * px: continue
        t = s.transform((round((b - a) / px), round((d - c) / px)), Image.AFFINE, (px / rx, 0, (a - m["xmin"]) / rx, 0, px / ry, (m["ymax"] - d) / ry), Image.BICUBIC)
        at = (round((a - e0) / px), round((n1 - d) / px))
        if layer == "cad":   # several sheets side by side: bare paper and white margins (no ink, no wash) let the sheet below show
            was = im.crop((at[0], at[1], at[0] + t.width, at[1] + t.height)); t = ImageChops.darker(t, was)
        im.paste(t, at); used.append(m.get("name", os.path.basename(j)))
    return im, used
def main():
    A = argparse.ArgumentParser(); [A.add_argument(x) for x in ("cap", "layer")]; [A.add_argument(x, type=float) for x in ("e0", "n0", "e1", "n1")]; A.add_argument("out")
    A.add_argument("--px", type=float, default=2); A.add_argument("--lines", default=""); A.add_argument("--grid", type=float, default=0); A.add_argument("--title", default=""); A.add_argument("--q", type=int, default=90); A.add_argument("--fix", default="0,0"); A.add_argument("--nolabel", action="store_true")
    sys.argv[1:] = [(" " + x if x[:1] == "-" and x[1:2].isdigit() else x) for x in sys.argv[1:]]; o = A.parse_args(); fx, fy = (float(v) for v in o.fix.split(",")); im, used = window(o.cap, o.layer, o.e0 - fx, o.n0 - fy, o.e1 - fx, o.n1 - fy, o.px); d = ImageDraw.Draw(im)
    P = lambda q: ((q[0] - o.e0) / o.px, (o.n1 - q[1]) / o.px); f = font(18); D = json.load(open(os.path.join(DATA, "drawn.json")))
    def line(pts, col, w, dash=0):
        q = [P(p) for p in pts]
        if not dash: d.line(q, fill=col, width=w, joint="curve"); return
        for a, b in zip(q, q[1:]):
            L = ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** .5; k = 0
            while k < L: e = min(L, k + dash); d.line([(a[0] + (b[0] - a[0]) * k / L, a[1] + (b[1] - a[1]) * k / L), (a[0] + (b[0] - a[0]) * e / L, a[1] + (b[1] - a[1]) * e / L)], fill=col, width=w); k += 2 * dash
    for l in [x for x in o.lines.split(",") if x]:
        if l == "drawn": [line(s["jtsk"], (225, 0, 0), 4) for s in D["streams"].values()]
        elif l == "today":
            T = json.load(open(os.path.join(DATA, "today.json"))); [line(p, (0, 70, 235), 2) for k in T["named"].values() for p in k]; [line(p, (0, 70, 235), 1) for p in T["unnamed"]]
        elif l == "villages": [d.ellipse([P(v["jtsk"])[0] - 7, P(v["jtsk"])[1] - 7, P(v["jtsk"])[0] + 7, P(v["jtsk"])[1] + 7], outline=(225, 0, 0), width=3) for v in D["villages"]]
        elif l.startswith("read:"):
            _, fn, *ks = l.split(":"); R = json.load(open(fn if os.path.isabs(fn) else os.path.join(DATA, fn)))["lines"]
            for k, s in R.items():
                if not ks or any(k.startswith(x) for x in ks): line(s["jtsk"], (190, 0, 190) if fn != "reading-2.json" else (240, 120, 0), 4 if fn != "reading-2.json" else 2)
                if not o.nolabel and (not ks or any(k.startswith(x) for x in ks)): d.text((P(s["jtsk"][0])[0] + 6, P(s["jtsk"][0])[1]), k, fill=(190, 0, 190), font=f, stroke_width=3, stroke_fill="white")
    if o.grid:
        g = 0
        while g <= o.e1 - o.e0: x = g / o.px; d.line([(x, 0), (x, im.height)], fill=(0, 0, 0) if g % (5 * o.grid) == 0 else (110, 110, 110), width=1); d.text((x + 2, 0), f"{g:.0f}", fill=(0, 0, 200), font=f, stroke_width=2, stroke_fill="white"); g += o.grid
        g = 0
        while g <= o.n1 - o.n0: y = im.height - g / o.px; d.line([(0, y), (im.width, y)], fill=(0, 0, 0) if g % (5 * o.grid) == 0 else (110, 110, 110), width=1); d.text((2, y + 1), f"{g:.0f}", fill=(0, 0, 200), font=f, stroke_width=2, stroke_fill="white"); g += o.grid
    if o.title:
        L = 500 / o.px; Y = im.height - 22; d.rectangle((8, Y - 32, 24 + L, Y + 14), fill="white"); d.line((16, Y, 16 + L, Y), fill="black", width=5); d.text((16, Y - 28), "500 m", fill="black", font=f)
        q = d.textbbox((0, 0), o.title, font=f); d.rectangle((0, 0, q[2] + 16, q[3] + 12), fill="white"); d.text((8, 5), o.title, fill=(170, 0, 0), font=f)
    im.save(o.out, quality=o.q); print(o.out, im.size, "from", ",".join(used))
if __name__ == "__main__": main()

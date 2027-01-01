#!/usr/bin/env python3
"""Put the single cadastre sheets of 1825 and 1826 into the frame of cut.py (EPSG:5514), each by its own printed frame (data/sheets.json) and the grid it belongs to
(klafter.js), moved by one and the same step for all sheets (data/sheet-shift.json, measured against standing buildings by control.py; [0,0] if the file is absent).
  python3 -I docs/streams-evidence/scripts/place.py SHEETS OUT [--noshift]      SHEETS: the captures; writes OUT/cad/<id>.jpg,.json (a layer for cut.py), white outside the commune"""
import sys, os, json, subprocess, math
import numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(H, "..", "data"); S = json.load(open(os.path.join(D, "sheets.json")))["sheets"]; cap, out = sys.argv[1:3]
f = os.path.join(D, "sheet-shift.json"); SH = json.load(open(f))["shift_en_m"] if os.path.exists(f) and "--noshift" not in sys.argv else [0, 0]; os.makedirs(os.path.join(out, "cad"), exist_ok=True)
JS = "const k=require(process.argv[1]),K=require(process.argv[2]);console.log(JSON.stringify(JSON.parse(process.argv[3]).map(p=>{const g=k.cellToWgs(p[0],p[1]);return K.toJTSK(g[0],g[1])})))"
JI = "const k=require(process.argv[1]),K=require(process.argv[2]);console.log(JSON.stringify(JSON.parse(process.argv[3]).map(p=>{const g=K.fromJTSK(p[0],p[1]);return k.wgsToCell(g[0],g[1])})))"
def node(js, pts): return json.loads(subprocess.run(["node", "-e", js, os.path.join(H, "klafter.js"), os.path.join(H, "..", "..", "stage8-evidence/8h/geo/krovak.js"), json.dumps(pts)], capture_output=True, text=True, check=True).stdout)
def pixel(s):   # fathoms (from the tower) -> pixel of the capture
    c, px, py = s["corner"]; E0 = s["cell"][0] * 1000 + (1000 if "R" in c else 0); N0 = s["cell"][1] * 800 + (800 if "T" in c else 0); sx, sy, k = s["tick"][0] / 40, s["tick"][1] / 40, s["slope"]
    return lambda e, n: (px + (e - E0) * sx + (n - N0) * sy * k, py - (n - N0) * sy + (e - E0) * sx * k)
if __name__ == "__main__":
    for i, s in S.items():
        p = os.path.join(cap, "B2_a_6MS_" + i + ".jpg")
        if "skip" in s or not os.path.exists(p): print(i, "left out"); continue
        c = s["cell"]; m = 40; w0, w1 = s.get("reach", [0, 1000]); cor = node(JS, [[c[0] * 1000 + a, c[1] * 800 + b] for a, b in ((w0 - m, -m), (w1 + m, -m), (w1 + m, 800 + m), (w0 - m, 800 + m))]); xs = [q[0] + SH[0] for q in cor]; ys = [q[1] + SH[1] for q in cor]
        e0, e1, n0, n1 = math.floor(min(xs) / 10) * 10, math.ceil(max(xs) / 10) * 10, math.floor(min(ys) / 10) * 10, math.ceil(max(ys) / 10) * 10; r = 1.25; W, Hh = round((e1 - e0) / r), round((n1 - n0) / r)
        P = pixel(s); G = [P(*q) for q in node(JI, [[e0 - SH[0], n1 - SH[1]], [e1 - SH[0], n1 - SH[1]], [e0 - SH[0], n0 - SH[1]]])]; A = ((G[1][0] - G[0][0]) / W, (G[2][0] - G[0][0]) / Hh, G[0][0], (G[1][1] - G[0][1]) / W, (G[2][1] - G[0][1]) / Hh, G[0][1])
        im = Image.open(p).convert("RGB")
        a = np.asarray(im).copy(); M = np.zeros(a.shape[:2], bool); q = [P(c[0] * 1000 + w0 - 25, c[1] * 800 + 812), P(c[0] * 1000 + w1 + 12, c[1] * 800 - 12)]; M[max(0, int(q[0][1])):int(q[1][1]) + 1, max(0, int(q[0][0])):int(q[1][0]) + 1] = True
        if "clip" in s: k = s["clip"]; N = np.zeros_like(M); N[k[1]:k[3], k[0]:k[2]] = True; M &= N
        a[~M] = 255; im = Image.fromarray(a).transform((W, Hh), Image.AFFINE, A, Image.BICUBIC, fillcolor=(255, 255, 255)); im.save(os.path.join(out, "cad", i + ".jpg"), quality=93)
        json.dump({"name": i, "xmin": e0, "xmax": e1, "ymin": n0, "ymax": n1, "res": r, "affine": A, "shift": SH}, open(os.path.join(out, "cad", i + ".json"), "w")); print(i, s["place"], im.size, "corner", [round(v) for v in cor[0]])

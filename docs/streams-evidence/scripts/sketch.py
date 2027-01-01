#!/usr/bin/env python3
"""The sketch of 1825, Kobelnitz with Puntowitz (MZA D9 MOR102418250), and its sister of 1826, Bosenitz (MOR273018260), from the pictures already in the
repository, put into the frame of cut.py (EPSG:5514, 2 m a pixel). Placed by PR 11's fit to today's commune boundary (docs/pr11-woods-evidence/data/sketch-fit.json:
27 m and 21 m, median). Where the pieces at level 2 are held (1.4 m a pixel) they are used, elsewhere the whole-sheet picture (17 m a pixel) shows through, blurred.
Each piece was photographed alone, with a margin of some pixels: neighbours may be off by about 10 m at a seam.
  python3 -I docs/streams-evidence/scripts/sketch.py OUT      writes OUT/sk102/whole.jpg,.json and OUT/sk273/whole.jpg,.json (layers for cut.py)"""
import sys, os, json, math, subprocess
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, "..", "..", ".."); MZ = os.path.join(R, "docs/stage8-evidence/8h/geo/raw/mza"); F = json.load(open(os.path.join(R, "docs/pr11-woods-evidence/data/sketch-fit.json")))
PW, PH, TW, TH = 651, 522, 54, 43; BOX = {"MOR102418250": ("sk102", -592800, -1170600, -586600, -1164600), "MOR273018260": ("sk273", -589200, -1165400, -583800, -1157600)}
def geo(pts):   # EPSG:5514 -> WGS 84, by the repository's own krovak.js
    return json.loads(subprocess.run(["node", "-e", "const K=require(process.argv[1]);console.log(JSON.stringify(JSON.parse(process.argv[2]).map(p=>K.fromJTSK(p[0],p[1]))))", os.path.join(R, "docs/stage8-evidence/8h/geo/krovak.js"), json.dumps(pts)], capture_output=True, text=True, check=True).stdout)
for sid, f in F.items():
    name, e0, n0, e1, n1 = BOX[sid]; s = Image.open(os.path.join(MZ, sid, "map.jpg")).convert("RGB"); C, Q = round(s.width / TW), round(s.height / TH)
    M = s.resize((C * PW, Q * PH), Image.BICUBIC); d = os.path.join(MZ, sid, "little"); n2 = 0
    for n in sorted(os.listdir(d)):
        r, c, a, b = int(n[1:3]) - 1, ord(n[3]) - 65, ord(n[5]) - 65, int(n[6]) - 1; M.paste(Image.open(os.path.join(d, n)).convert("RGB"), (c * PW + a * 217, r * PH + b * 174)); n2 += 1
    lat0, lon0 = f["origin_wgs84"]; kx = 111320 * math.cos(math.radians(lat0)); ky = 111130; k = 1 / f["m_per_px"]; k = f["px_per_m_level4"] / 48; th = math.radians(f["turn_deg"]); cc, ss = math.cos(th), math.sin(th)
    def px(g): e, n = (g[1] - lon0) * kx, (g[0] - lat0) * ky; return ((f["origin_px"][0] + k * (e * cc + n * ss)) * PW / TW, (f["origin_px"][1] - k * (n * cc - e * ss)) * PH / TH)
    G = [px(g) for g in geo([[e0, n1], [e1, n1], [e0, n0]])]; W, Hh = round((e1 - e0) / 2), round((n1 - n0) / 2)
    A = ((G[1][0] - G[0][0]) / W, (G[2][0] - G[0][0]) / Hh, G[0][0], (G[1][1] - G[0][1]) / W, (G[2][1] - G[0][1]) / Hh, G[0][1]); im = M.transform((W, Hh), Image.AFFINE, A, Image.BICUBIC, fillcolor=(255, 255, 255))
    os.makedirs(os.path.join(sys.argv[1], name), exist_ok=True); im.save(os.path.join(sys.argv[1], name, "whole.jpg"), quality=92); json.dump({"name": "whole", "xmin": e0, "ymin": n0, "xmax": e1, "ymax": n1, "res": 2, "sketch": sid, "pieces_level2": n2}, open(os.path.join(sys.argv[1], name, "whole.json"), "w")); print(sid, name, im.size, "level-2 tiles", n2)

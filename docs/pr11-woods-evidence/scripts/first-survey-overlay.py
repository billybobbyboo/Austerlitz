#!/usr/bin/env python3
"""The outlines on the First Survey's captures, by two placings: red, the weighted affine fit of first-survey.js; blue, dashed, the exact
affine through the three control points named in TRI (the triangle round the wood, where there is one; none for W7. W1 lies outside its triangle). Nothing of the map is changed.
    python3 -I docs/pr11-woods-evidence/scripts/first-survey-overlay.py CAPTURES OUT"""
import json, math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(D, "..", "data"); cap, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
FIT = json.load(open(os.path.join(DATA, "first-survey-fit.json"))); F = FIT["woods"]; C = json.load(open(os.path.join(DATA, "first-survey-control.json")))["sheets"]; O = {w["id"]: w for w in json.load(open(os.path.join(DATA, "outlines.json")))["woods"]}
J = json.loads(subprocess.run(["node", "-e", "const K=require(process.argv[1]),C=JSON.parse(require('fs').readFileSync(process.argv[2])).sheets,o={};for(const s in C)for(const p of C[s].points)o[p.n]=p.jtsk||K.toJTSK(...p.wgs);console.log(JSON.stringify(o))", os.path.join(D, "..", "..", "stage8-evidence", "8h", "geo", "krovak.js"), os.path.join(DATA, "first-survey-control.json")], capture_output=True, text=True, check=True).stdout)
TRI = {"W1": ["Medritz, town", "Rebeschowitz, village", "Turas, village"], "W2": ["Kobelnitz, village", "Puntowitz, village", "Pratze, church"], "W3": ["Dwaroschna (Bosenitz), church", "Santon, chapel Maria Schnee", "Siwitz (Sivice), village"],
       "W4": ["Krenowitz, church", "Austerlitz, chateau", "Scharatitz, village"], "W5": ["Menitz, village", "Satschan, village", "Telnitz, church"], "W6": ["Koberschitz, village", "Niskowitz, village", "Milleschowitz, village"]}
CAP = {"W1": "m090_a_turas-rebeschowitz", "W2": "m091_a_kobelnitz-pratze", "W3": "m078_a_dwaroschna-holubitz", "W4": "m091_g_krenowitz-austerlitz", "W5": "m091_c_menitz-neudorf", "W6": "m091_f_koberschitz-niskowitz", "W7": "m091_c_menitz-neudorf"}
f = ImageFont.truetype("DejaVuSans-Bold.ttf", 18); res = {}
for w, c in CAP.items():
    s = C[F[w]["sheet"]]; off = np.array(s["captures"][c]); im = Image.open(os.path.join(cap, c + ".png")).convert("RGB"); d = ImageDraw.Draw(im)
    for r in F[w]["ring"]: P = [tuple(np.array(q) - off) for q in r]; d.line(P + P[:1], fill=(225, 0, 0), width=3)
    if w in TRI:
        pts = {p["n"]: np.array(p["px"]) + np.array(s["captures"][p["c"]]) for p in s["points"]}; M = np.array([[1, *J[n]] for n in TRI[w]]); A = np.linalg.solve(M - np.array([0, *J[TRI[w][0]]]), np.array([pts[n] for n in TRI[w]])); o0 = np.array(J[TRI[w][0]])
        for r in [r["jtsk"] for r in O[w]["ring"] if r["area_km2"] > .001]:
            P = [tuple(np.array([1, *(np.array(q) - o0)]) @ A - off) for q in r]; P += P[:1]
            for i in range(0, len(P) - 1, 2): d.line(P[i:i + 2], fill=(0, 60, 230), width=3)
        t = np.array([1, *(np.array(O[w]["centre_jtsk"]) - o0)]) @ A; print(w, "centre by the fit", F[w]["centre"], "| by the triangle", t.round(1).tolist(), "| apart", round(float(np.hypot(*(np.array(F[w]["centre"]) - t)) * F[w]["m_per_px"])), "m")
    L = 500 / F[w]["m_per_px"]; Y = im.height - 20; d.rectangle((8, Y - 30, 24 + L, Y + 12), fill="white"); d.line((16, Y, 16 + L, Y), fill="black", width=5); d.text((16, Y - 26), "500 m", fill="black", font=f)
    k = f"{w} {O[w]['name']} - First Survey, 1764-68, sheet {F[w]['sheet']}; outline good to about {F[w]['rms_m']} m"; q = d.textbbox((0, 0), k, font=f); d.rectangle((0, 0, q[2] + 16, q[3] + 12), fill="white"); d.text((8, 5), k, fill=(200, 0, 0), font=f)
    im.save(os.path.join(out, f"{w}_I.jpg"), quality=86)
# the plan of 1806, all seven on one picture
im = Image.open(os.path.join(cap, "plan1806_full.png")).convert("RGB"); d = ImageDraw.Draw(im)
for w, g in FIT["plan1806"].items():
    for r in g["ring"]: P = [tuple(q) for q in r]; d.line(P + P[:1], fill=(225, 0, 0), width=4)
    d.text((g["centre"][0] - 14, g["centre"][1] - 10), w, fill=(200, 0, 0), font=f)
im.crop((0, 0, 1820, 1690)).save(os.path.join(out, "plan1806.jpg"), quality=84)

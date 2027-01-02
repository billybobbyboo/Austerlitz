#!/usr/bin/env python3
"""The Littawa and the side brooks as one line each, for world.js (the owner's word of 2 January 2027: "Yes, all together"): the reaches of
docs/streams-evidence/data/proposal.json joined, and two reaches the second reader alone followed on the survey of 1836-52 (data/reading-2.json): the brook
of Krzenowitz from below the village to the Littawa (L1-3, L1-4) and the Littawa east of Austerlitz (L1-12). Every joint is listed with its length: JOINED, NOT READ.
  python3 -I tools/ground/streams.py      prints LITAVA_M and BROOKS_M, writes docs/ground-2027-01/streams.json"""
import json, math, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); D = os.path.join(R, "docs", "streams-evidence", "data")
P = {r["key"]: r for r in json.load(open(os.path.join(D, "proposal.json")))["reaches"]}; S2 = json.load(open(os.path.join(D, "reading-2.json")))["lines"]
KU = 31.6   # metres to a map unit, for the report's figures only
def sd(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; L = dx * dx + dy * dy; t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)); q = [a[0] + t * dx, a[1] + t * dy]; return math.dist(p, q), q
def near(p, l): return min((sd(p, l[i], l[i + 1]) + (i,) for i in range(len(l) - 1)), key=lambda v: v[0])
def rdp(l, e):
    if len(l) < 3: return l
    i, d = max(((i, sd(l[i], l[0], l[-1])[0]) for i in range(1, len(l) - 1)), key=lambda q: q[1]); return rdp(l[:i + 1], e)[:-1] + rdp(l[i:], e) if d > e else [l[0], l[-1]]
r1 = lambda l: [[round(a, 1), round(b, 1)] for a, b in l]
pts = lambda k: [list(p) for p in (P[k]["points"] if k in P else r1(rdp(S2[k]["map"], .35)))]
J = []
def join(name, *parts):
    """each part a key, or (key, from) / (key, None, to): cut where the next one takes over"""
    out = []
    for key, l in parts:
        if out:
            d, q, i = near(l[0], out)
            if d < 1.5: out = out[:i + 1] + ([r1([q])[0]] if math.dist(out[i], q) > .3 else [])   # the next reading overlaps this one: cut here
            J.append(dict(line=name, into=key, at=r1([out[-1]])[0], gap_m=round(math.dist(out[-1], l[0]) * KU)))
            if math.dist(out[-1], l[0]) < .35: l = l[1:]
        out += l
    return out
cut = lambda l, n: l[:n]
k3, k4 = pts("L1-3"), pts("L1-4"); kr = pts("KR"); k3 = k3[near(kr[-1], k3)[2] + 1:]   # below the cadastral window's end
LITAVA = join("LITAVA", ("L1-12", pts("L1-12")), ("LI-1", pts("LI-1")), ("LI-2", pts("LI-2")), ("LI-3", pts("LI-3")), ("LI-4", pts("LI-4")), ("LI-5", cut(pts("LI-5"), 4)))
UNDER = [[250, 424], [231, 432], [227, 448]]   # under the Satschan mere's ice, where nothing is drawn: round the spur that stands out of it, from the inlet to the outlet by the dam
i = next(k for k in range(len(LITAVA) - 1) if math.dist(LITAVA[k], LITAVA[k + 1]) * KU > 1400); LITAVA = LITAVA[:i + 1] + UNDER + LITAVA[i + 1:]; way = LITAVA[i:i + len(UNDER) + 2]
next(j for j in J if j["into"] == "LI-5")["gap_m"] = round(sum(math.dist(a, b) for a, b in zip(way, way[1:])) * KU)
GB = json.load(open(os.path.join(R, "docs", "ground-2027-01", "goldbach.json")))
def mouth(l, main, name):
    d, q, i = near(l[-1], main); J.append(dict(line=name, into="its river", at=l[-1], gap_m=round(d * KU))); return l + ([r1([q])[0]] if d > .2 else [])
B = [("Bosenitz", mouth(pts("BO"), GB, "Bosenitz")), ("Ricka", mouth(pts("RI"), GB, "Ricka")), ("Pratzen", mouth(join("Pratzen", ("PR-1", pts("PR-1")), ("PR-2", pts("PR-2"))), GB, "Pratzen")),
     ("Blasowitz", mouth(join("Blasowitz", ("BL-1", pts("BL-1")), ("BL-2", pts("BL-2")), ("BL-3", pts("BL-3"))), GB, "Blasowitz")),
     ("Krzenowitz", mouth(join("Krzenowitz", ("KR", kr), ("L1-3", k3), ("L1-4", k4)), LITAVA, "Krzenowitz"))]
json.dump(dict(what="the Littawa and the side brooks as drawn since the real ground, map units; each joint is joined, not read", LITAVA=LITAVA, BROOKS=dict(B), joints=J), open(os.path.join(R, "docs", "ground-2027-01", "streams.json"), "w"), separators=(",", ":"))
fmt = lambda l: "[" + ",".join("[%g,%g]" % tuple(p) for p in l) + "]"
print("LITAVA_M=" + fmt(LITAVA)); [print(n, fmt(l)) for n, l in B]; [print(j) for j in J]

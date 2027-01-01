#!/usr/bin/env python3
"""The other way round: how far each stream drawn in world.js lies from the nearest watercourse the first reader traced (any stream, 1825-26 or 1836-52) and from today's
(ZABAGED), sampled every 10 m.   python3 -I docs/streams-evidence/scripts/drawn-against-read.py      writes data/drawn-against-read.json"""
import json, math, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data"); R = json.load(open(os.path.join(D, "reading-1.json")))["lines"]; S = json.load(open(os.path.join(D, "drawn.json")))["streams"]; T = json.load(open(os.path.join(D, "today.json")))
def sd(p, a, b): dx, dy = b[0] - a[0], b[1] - a[1]; q = dx * dx + dy * dy; t = 0 if q == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)); return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
L = [(k, o["jtsk"]) for k, o in R.items()]; N = [p for v in T["named"].values() for p in v if len(p) > 1] + [p for p in T["unnamed"] if len(p) > 1]
def dens(s):
    o = []
    for (m0, m1), (a, b) in zip(zip(s["map"], s["map"][1:]), zip(s["jtsk"], s["jtsk"][1:])):
        n = max(1, int(math.dist(a, b) / 10)); o += [([m0[0] + (m1[0] - m0[0]) * i / n, m0[1] + (m1[1] - m0[1]) * i / n], [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]) for i in range(n)]
    return o
Q = lambda v, f: round(sorted(v)[int(f * (len(v) - 1))]); out = {}
def row(name, P):
    d = [min((min(sd(p, a, b) for a, b in zip(l, l[1:])), k) for k, l in L) for _, p in P]; t = [min(min(sd(p, a, b) for a, b in zip(l, l[1:])) for l in N) for _, p in P]; v = [x[0] for x in d]; w = max(d)
    out[name] = dict(km=round(len(P) / 100, 1), read={"median_m": Q(v, .5), "largest_m": Q(v, 1), "share_over_300m": round(sum(x > 300 for x in v) / len(v), 2)}, today={"median_m": Q(t, .5), "largest_m": Q(t, 1)}, nearest=max(set(k for _, k in d), key=[k for _, k in d].count)); print(name, out[name])
g = dens(S["goldbach"])
for n, a, b in (("Goldbach, y 109 to 176", 0, 176), ("Goldbach, y 176 to 309.8", 176, 309.8), ("Goldbach, y 309.8 to 377.9 (8J)", 309.8, 377.9), ("Goldbach, y 377.9 to 410", 377.9, 410), ("Goldbach, y over 410, to the mere", 410, 999)): row(n, [q for q in g if a <= q[0][1] < b])
for k in ("brook0", "brook1", "brook2", "brook3", "brook4", "littawa"): row(k, dens(S[k]))
json.dump(dict(what="metres from each drawn stream to the nearest stream read and to the nearest of today", rows=out), open(os.path.join(D, "drawn-against-read.json"), "w"), ensure_ascii=False, indent=1)

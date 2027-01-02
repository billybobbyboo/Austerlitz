#!/usr/bin/env python3
"""The crest lines of world.js's TERRAIN_LINES on the real ground: between the named points the way that keeps highest (a shortest path whose cost grows with the depth
below the highest ground about, squared), simplified to 1.6 map units. Prints them; world.js holds the Pratzen crest, the Zuran rise and, cut to the ridge west of the
brook of Krzenowitz, the Holubitz ridge as printed here, its vertices rounded.
  python3 tools/ground/ridges.py <folder in which make_ground.py left H.npy>"""
import heapq, json, sys
import numpy as np
H = np.load(sys.argv[1] + "/H.npy")
ij = lambda p: (int(round(((p[1] - 250) / 2 + 155) / 310 * 388)), int(round(((p[0] - 340) / 2 + 180) / 360 * 450)))
mp = lambda j, i: ((i / 450 * 360 - 180) * 2 + 340, (j / 388 * 310 - 155) * 2 + 250)
def path(a, b):
    a, b = ij(a), ij(b); j0, j1 = max(0, min(a[0], b[0]) - 25), min(388, max(a[0], b[0]) + 25); i0, i1 = max(0, min(a[1], b[1]) - 25), min(450, max(a[1], b[1]) + 25); top = H[j0:j1 + 1, i0:i1 + 1].max(); D = {a: 0}; P = {}; Q = [(0, a)]
    while Q:
        d, c = heapq.heappop(Q)
        if c == b: break
        if d > D[c]: continue
        for dj in (-1, 0, 1):
            for di in (-1, 0, 1):
                n = (c[0] + dj, c[1] + di)
                if n == c or not (j0 <= n[0] <= j1 and i0 <= n[1] <= i1): continue
                e = d + np.hypot(dj, di) * (1 + ((top - H[n]) / 6) ** 2)
                if e < D.get(n, 1e18): D[n] = e; P[n] = c; heapq.heappush(Q, (e, n))
    o = [b]
    while o[-1] != a: o.append(P[o[-1]])
    return [mp(*q) for q in o[::-1]]
def rdp(l, e):
    if len(l) < 3: return l
    a, b = np.array(l[0]), np.array(l[-1]); v = b - a; L = np.hypot(*v); P = np.array(l[1:-1]); d = np.abs(v[0] * (P[:, 1] - a[1]) - v[1] * (P[:, 0] - a[0])) / L if L > 1e-9 else np.hypot(*(P - a).T); i = int(d.argmax())
    return rdp(l[:i + 2], e)[:-1] + rdp(l[i + 1:], e) if d[i] > e else [l[0], l[-1]]
for n, w in {"Pratzen crest": [(312, 200), (313.5, 205), (286.5, 290), (282, 304)], "Holubitz ridge": [(343, 113), (336, 119), (309, 139)], "Zuran rise": [(167, 125), (176, 133), (193, 143)]}.items():
    l = []
    for a, b in zip(w, w[1:]): p = path(a, b); l += rdp(p, 1.6)[:-1]
    l.append(p[-1]); print(n, json.dumps([[round(x, 1), round(y, 1)] for x, y in l]), "heights", [round(float(H[ij(q)])) for q in l])

#!/usr/bin/env python3
"""The real ground (January 2027; the owner's word of 2 January 2027: "do the elevation"): world.js's heights from the Czech laser model of the bare ground, DMR 5G.
Writes ground.js (GROUND5G: one grid of heights in metres, MERES: the two southern meres' shores) and docs/ground-2027-01/ground.json (what was done, measured).
  python3 tools/ground/make_ground.py <folder with the two GeoTIFFs of dem/request.json>      needs numpy and Pillow; never run by the build or the tests
What it does, in order, and nothing else:
 1 the 10 m samples averaged by a Gaussian of 12 m and read every 0.8 world units (50.6 m). Today's ground: motorway, railway and quarries stay in it, softened.
   Two small steep hills that so wide a step cuts down, the Zuran's barrow and the Santon, keep the laser's own height at their highest point.
 2 each stream of world.js is given a bed that never rises downstream: the lowest ground within 60 m of its line (the readings are good to 15-50 m), made to
   fall, half from above and half from below, 0.6 m deep (a design value), the full width of the brook as drawn, back to the ground as measured 150 m out.
 3 the dam between the meres (ROADS' bank) raised to 0.7 m above the Satschan mere: today's ground is lower there; a dam stood there (Stutterheim; the survey
   of 1836-52). Its height and width are design values.
 4 the meres: the real hollows filled to one level each. Menitz 186.0 m, the highest at which the hollow holds water (at 186.5 it runs out over the plain);
   Satschan 188.5 m, where it covers what the map of 1825 has (171 ha). Their shores are the level's line on this ground, islands and all. Under the ice
   the bed is taken down by up to 1.5 m more, so that the ice is not drawn into the ground (a design value).
 5 the Kobelnitz pond (world.js POND, the outline of 1825): a level bed below its ice.
Every height is then rounded to 0.2 m and coded as the difference from the plane through its three neighbours, one character each."""
import json, math, os, subprocess, sys, hashlib
import numpy as np
from PIL import Image, ImageFile
ImageFile.LOAD_TRUNCATED_IMAGES = True; Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); OUT = os.path.join(ROOT, "docs", "ground-2027-01"); SRC = sys.argv[1]
REQ = json.load(open(os.path.join(OUT, "dem", "request.json")))["requests"]
NX, NZ, X0, Z0, W, D = 451, 389, -180.0, -155.0, 360.0, 310.0; DX, DZ = W / (NX - 1), D / (NZ - 1); MU = 63.197   # metres to a world unit, for the widths here only
SIG, NOTCH, LSAT, LMEN, Q = 1.2, 0.6, 188.5, 186.0, 0.2
# the geometry, from the live sources
js = r'''const fs=require("fs");process.chdir(process.argv[1]);const G=require("./geo.js");const s=fs.readFileSync("world.js","utf8");
const arr=n=>{const i=s.search(new RegExp("(var\\s+|\\s)"+n+"\\s*=\\s*\\["));if(i<0)throw n;const a=s.indexOf("[",i);let d=0,k=a;for(;;k++){const c=s[k];if(c==="/"&&s[k+1]==="*"){k=s.indexOf("*/",k)+1;continue}if(c==="[")d++;if(c==="]"&&!--d)break}return eval(s.slice(a,k+1))};
const pond=s.slice(s.indexOf("var POND={")+9);let d=0,k=0;for(;;k++){if(pond[k]==="{")d++;if(pond[k]==="}"&&!--d)break}
const w=p=>[(p[0]-G.WORLD_ORIGIN[0])/G.MAP_PER_WORLD,(p[1]-G.WORLD_ORIGIN[1])/G.MAP_PER_WORLD];
const c=[[-180,-155],[180,-155],[-180,155]].map(q=>G.toGeo(q[0]*G.MAP_PER_WORLD+G.WORLD_ORIGIN[0],q[1]*G.MAP_PER_WORLD+G.WORLD_ORIGIN[1]));
console.log(JSON.stringify({G:arr("GOLDBACH_M").map(w),L:arr("LITAVA_M").map(w),B:arr("BROOKS_M").map(b=>b.map(w)),pond:eval("("+pond.slice(0,k+1)+")").poly.map(w),dam:arr("ROADS").find(r=>r.bank).p.map(w),geo:c,gt:Object.keys(G.GT).map(q=>[q,G.GT[q].lat,G.GT[q].lon,G.GT[q].elev||null,w(G.GT[q].map)])}))'''
g = json.loads(subprocess.run(["node", "-e", js, ROOT], capture_output=True, text=True, check=True).stdout)
# 1 the data
def tif(r):
    p = os.path.join(SRC, r["file"]); b = open(p, "rb").read(); assert hashlib.sha256(b).hexdigest() == r["sha256"], p
    return np.array(Image.open(p)).astype("f8")
R0, R1 = REQ; A = tif(R0); C = tif(R1); w0, s0, e0, n0 = R0["bbox"]; w1, s1, e1, n1 = R1["bbox"]; ny, nx = A.shape; dx, dy = (e0 - w0) / nx, (n0 - s0) / ny
j, i = np.nonzero(A < 100); ci = np.clip(np.round((w0 + (i + .5) * dx - w1) / ((e1 - w1) / C.shape[1]) - .5).astype(int), 0, C.shape[1] - 1); cj = np.clip(np.round((n1 - (n0 - (j + .5) * dy)) / ((n1 - s1) / C.shape[0]) - .5).astype(int), 0, C.shape[0] - 1); A[j, i] = C[cj, ci]
assert A.min() > 100
def gauss(a, s):
    r = int(3 * s + 1); k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * s * s)); k /= k.sum(); p = np.pad(a, ((0, 0), (r, r)), mode="edge"); o = sum(k[q] * p[:, q:q + a.shape[1]] for q in range(2 * r + 1)); p = np.pad(o, ((r, r), (0, 0)), mode="edge"); return sum(k[q] * p[q:q + a.shape[0], :] for q in range(2 * r + 1))
S = gauss(A, SIG); c = np.array(g["geo"])
def ll(x, z): u, v = (np.asarray(x) - X0) / W, (np.asarray(z) - Z0) / D; return c[0, 0] + u * (c[1, 0] - c[0, 0]) + v * (c[2, 0] - c[0, 0]), c[0, 1] + u * (c[1, 1] - c[0, 1]) + v * (c[2, 1] - c[0, 1])
def dem(x, z, a=S):
    la, lo = ll(x, z); X = (lo - w0) / dx - .5; Y = (n0 - la) / dy - .5; i = np.clip(np.floor(X).astype(int), 0, nx - 2); j = np.clip(np.floor(Y).astype(int), 0, ny - 2); u, v = X - i, Y - j
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v
gx, gz = np.meshgrid(X0 + np.arange(NX) * DX, Z0 + np.arange(NZ) * DZ); H = dem(gx, gz); RAW = H.copy(); rep = {}
# 1b two small steep hills that the step cuts down keep their measured tops: a smooth rise of 0.7 units (44 m) about the laser's highest point, as high as it takes
def crs(h, x, z):
    X, Z = (x - X0) / DX, (z - Z0) / DZ; i, j = int(X), int(Z); t, u = X - i, Z - j
    w = lambda t: [.5 * (-t ** 3 + 2 * t * t - t), .5 * (3 * t ** 3 - 5 * t * t + 2), .5 * (-3 * t ** 3 + 4 * t * t + t), .5 * (t ** 3 - t * t)]
    return float(sum(w(u)[b] * w(t)[a] * h[j - 1 + b, i - 1 + a] for a in range(4) for b in range(4)))
for name in ("zuran", "santon"):
    x0_, z0_ = next(q[4] for q in g["gt"] if q[0] == name); ax, az = np.meshgrid(x0_ + np.arange(-120, 121, 5) / MU, z0_ + np.arange(-120, 121, 5) / MU); v = dem(ax, az, A); k = np.unravel_index(v.argmax(), v.shape); tx, tz, top = ax[k], az[k], float(v[k])
    bump = np.exp(-((gx - tx) ** 2 + (gz - tz) ** 2) / (2 * 0.7 ** 2)); was = crs(H, tx, tz); H = H + bump * (top - was) / crs(bump, tx, tz)
    rep.setdefault("tops", {})[name] = dict(map=[round(tx * 2 + 340, 1), round(tz * 2 + 250, 1)], from_the_surveyed_point_m=round(float(np.hypot(tx - x0_, tz - z0_)) * MU), laser_m=round(top, 1), the_step_left_m=round(was, 1))
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def seg(l):
    """for every grid point near the line: distance and how far along (units)"""
    l = np.array(l, float); best = np.full(gx.shape, 1e9); at = np.zeros(gx.shape); s = 0
    for a, b in zip(l, l[1:]):
        v = b - a; L = np.hypot(*v)
        if L < 1e-9: continue
        m = (gx > min(a[0], b[0]) - 4) & (gx < max(a[0], b[0]) + 4) & (gz > min(a[1], b[1]) - 4) & (gz < max(a[1], b[1]) + 4); t = np.clip(((gx[m] - a[0]) * v[0] + (gz[m] - a[1]) * v[1]) / (L * L), 0, 1); d = np.hypot(gx[m] - a[0] - t * v[0], gz[m] - a[1] - t * v[1]); q = d < best[m]; bb = best[m]; aa = at[m]; bb[q] = d[q]; aa[q] = s + t[q] * L; best[m] = bb; at[m] = aa; s += L
    return best, at, s
def walk(l, step):
    o = []; s = 0
    for a, b in zip(l, l[1:]):
        L = math.dist(a, b); n = max(1, math.ceil(L / step)); o += [(s + L * k / n, a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(n)]; s += L
    return np.array(o + [(s, l[-1][0], l[-1][1])])
def inpoly(x, z, P):
    c_ = np.zeros(np.shape(x), bool); j = len(P) - 1
    for i in range(len(P)):
        a, b = P[i], P[j]; 
        if a[1] != b[1]: c_ ^= ((a[1] > z) != (b[1] > z)) & (x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0])
        j = i
    return c_
# 2 the beds, the rivers first: a brook comes down to its river's bed
TH = np.linspace(0, 2 * np.pi, 16, endpoint=False); beds = {}
def bed(name, l, into=None, floor=None):
    p = walk(l, 0.5); x, z = p[:, 1], p[:, 2]; here = dem(x, z); low = here.copy()
    for r in (0.3, 0.6, 0.95):
        for t in TH: low = np.minimum(low, dem(x + r * np.cos(t), z + r * np.sin(t)))
    if floor is not None: low[:floor[1]] = np.maximum(low[:floor[1]], floor[0])
    end = None
    if into is not None:
        q = beds[into]; k = np.argmin(np.hypot(q["p"][:, 1] - x[-1], q["p"][:, 2] - z[-1])); end = q["b"][k]; low = np.maximum(low, end)
    b = (np.minimum.accumulate(low) + np.maximum.accumulate(low[::-1])[::-1]) / 2
    beds[name] = dict(p=p, b=b); rep.setdefault("beds", {})[name] = dict(km=round(p[-1, 0] * MU / 1000, 2), from_m=round(float(b[0]), 1), to_m=round(float(b[-1]), 1), ground_rises_against_it_m=round(float((here - np.minimum.accumulate(here)).max()), 1),
        lowered_or_raised_m=dict(median=round(float(np.median(np.abs(here - b))), 1), p95=round(float(np.percentile(np.abs(here - b), 95)), 1), most_cut=round(float((here - b).max()), 1), most_filled=round(float((b - here).max()), 1)))
BN = list(json.load(open(os.path.join(OUT, "streams.json")))["BROOKS"].keys())
bed("Goldbach", g["G"]); _l = walk(g["L"], 0.5); _n = int(np.argmin(np.hypot(_l[:, 1] - (268.5 - 340) / 2, _l[:, 2] - (422 - 250) / 2))); bed("Littawa", g["L"], floor=(LSAT + NOTCH + 0.3, _n + 1));   # above the Satschan mere the river lies no lower than the mere it runs into
[bed(n, l, "Littawa" if n == "Krzenowitz" else "Goldbach") for n, l in zip(BN, g["B"])]
order = BN + ["Littawa", "Goldbach"]; lines = dict(zip(BN, g["B"])); lines.update(Goldbach=g["G"], Littawa=g["L"])
for n in order:
    d_, s_, L = seg(lines[n]); q = beds[n]; b = np.interp(s_, q["p"][:, 0], q["b"]) - NOTCH; w = 1 - ss(0.9, 2.4, d_)
    if n == "Littawa":   # under the Satschan mere's ice the line is joined, not read: no bed is cut there
        at = lambda m_: [q["p"][np.argmin(np.hypot(q["p"][:, 1] - (m_[0] - 340) / 2, q["p"][:, 2] - (m_[1] - 250) / 2)), 0]][0]; a_, z_ = at((268.5, 422)), at((234.8, 457.6)); w = w * (1 - ss(a_ - 2, a_ + 2, s_) * (1 - ss(z_ - 1, z_ + .5, s_)))
    w = w * np.where(d_ < 0.6, 1, 1 - ss(4, 14, H - b)); H = H * (1 - w) + b * w   # a steep side is not cut back to make room for the brook's drawn width
# 3 the dam, as ROADS has it ([220.3,458.4] to [254.1,449.2]), carried on at either end to the rising ground
wd = lambda m_: ((m_[0] - 340) / 2, (m_[1] - 250) / 2); iD = min(range(len(g["dam"])), key=lambda k: math.dist(g["dam"][k], wd((220.3, 458.4)))); iE = min(range(len(g["dam"])), key=lambda k: math.dist(g["dam"][k], wd((254.1, 449.2))))
d_, s_, L = seg([wd((214, 462))] + g["dam"][min(iD, iE):max(iD, iE) + 1] + [wd((262, 447))]); H = np.maximum(H, (LSAT + 0.7) * (1 - ss(0.7, 1.6, d_)) + H * ss(0.7, 1.6, d_))
# 4 the meres
from collections import deque
def flood(h, level, x, z):
    m = h < level; j, i = int(round((z - Z0) / DZ)), int(round((x - X0) / DX)); w = np.where(m, h, 1e9)[j - 8:j + 9, i - 8:i + 9]; a = np.unravel_index(w.argmin(), w.shape); q = deque([(j - 8 + a[0], i - 8 + a[1])]); o = np.zeros_like(m); o[q[0]] = 1
    while q:
        j, i = q.popleft()
        for J, I in ((j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)):
            if 0 <= J < NZ and 0 <= I < NX and m[J, I] and not o[J, I]: o[J, I] = 1; q.append((J, I))
    return o
def contour(h, level, mask):
    """the level's line round the flooded part: marching squares on the grid, closed rings (the field's edge closes it), world units"""
    P = np.pad(np.where(mask | (np.pad(mask, 1)[2:, 1:-1] | np.pad(mask, 1)[:-2, 1:-1] | np.pad(mask, 1)[1:-1, 2:] | np.pad(mask, 1)[1:-1, :-2] | np.pad(mask, 1)[2:, 2:] | np.pad(mask, 1)[:-2, :-2] | np.pad(mask, 1)[2:, :-2] | np.pad(mask, 1)[:-2, 2:]), np.where(mask, np.minimum(h, level - 1e-6), np.maximum(h, level + 1e-6)), level + 5), 1, constant_values=level + 1e-3) - level
    S_ = {}
    def e(j, i, k):   # the crossing on an edge: k 0 right, 1 down
        a, b = P[j, i], (P[j, i + 1] if k == 0 else P[j + 1, i]); t = a / (a - b); return (i + t, j) if k == 0 else (i, j + t)
    for j in range(P.shape[0] - 1):
        for i in range(P.shape[1] - 1):
            v = [P[j, i] < 0, P[j, i + 1] < 0, P[j + 1, i + 1] < 0, P[j + 1, i] < 0]; n = v[0] + 2 * v[1] + 4 * v[2] + 8 * v[3]
            if n in (0, 15): continue
            E = [(j, i, 0), (j, i + 1, 1), (j + 1, i, 0), (j, i, 1)]
            T = {1: [(3, 0)], 2: [(0, 1)], 3: [(3, 1)], 4: [(1, 2)], 5: [(3, 2), (1, 0)], 6: [(0, 2)], 7: [(3, 2)], 8: [(2, 3)], 9: [(2, 0)], 10: [(0, 3), (2, 1)], 11: [(2, 1)], 12: [(1, 3)], 13: [(1, 0)], 14: [(0, 3)]}[n]
            for a, b in T: S_[E[a]] = E[b]
    R = []
    while S_:
        k0 = next(iter(S_)); k = k0; r = []
        while k in S_: n = S_.pop(k); r.append(e(*k)); k = n
        R.append([(X0 + min(max(x - 1, 0), NX - 1) * DX, Z0 + min(max(y - 1, 0), NZ - 1) * DZ) for x, y in r])
    return R
def rdp(l, e_):
    if len(l) < 3: return l
    a, b = np.array(l[0]), np.array(l[-1]); v = b - a; L = np.hypot(*v); P = np.array(l[1:-1]); d = np.abs(v[0] * (P[:, 1] - a[1]) - v[1] * (P[:, 0] - a[0])) / L if L > 1e-9 else np.hypot(*(P - a).T); i = int(d.argmax())
    return rdp(l[:i + 2], e_)[:-1] + rdp(l[i + 1:], e_) if d[i] > e_ else [l[0], l[-1]]
area = lambda r: sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1])) / 2
MERES = []
for name, level, sx, sz in (("Satschan", LSAT, -50, 90), ("Menitz", LMEN, -64, 125)):
    m = flood(H, level, sx, sz); R = contour(H, level, m); R = [r for r in R if abs(area(r)) * MU * MU / 1e4 > 1.5]; R.sort(key=lambda r: -abs(area(r))); simp = []
    for r in R: h_ = len(r) // 2; simp.append([[round(a * 2 + 340, 1), round(b * 2 + 250, 1)] for a, b in rdp(r[:h_ + 1], .12)[:-1] + rdp(r[h_:] + r[:1], .12)[:-1]])
    MERES.append(dict(n=name, level=level, shore=simp[0], isles=simp[1:])); ha = (abs(area(R[0])) - sum(abs(area(r)) for r in R[1:])) * MU * MU / 1e4
    edge = np.full(gx.shape, 9.0)   # distance to dry ground, in units, near enough for the bed
    dry = ~m
    for r_ in np.arange(0.8, 4.1, 0.8)[::-1]:
        k = int(round(r_ / .8)); P = np.pad(dry, k, constant_values=False); o = np.zeros_like(dry)
        for a in range(-k, k + 1):
            for b in range(-k, k + 1):
                if a * a + b * b <= k * k: o |= P[k + a:k + a + NZ, k + b:k + b + NX]
        edge[o] = r_
    H = np.where(m, np.minimum(H, level - 0.15) - 1.5 * ss(0.5, 2.6, edge), H)
    rep.setdefault("meres", {})[name] = dict(level_m=level, ha=round(ha), islands=len(R) - 1, points=sum(len(s) for s in simp), deepest_m=round(float(level - H[m].min()), 1))
# 5 the Kobelnitz pond: its level the lowest ground on its outline less a hand's breadth, its bed 1.6 m under the ice inside the shore
pw = walk(g["pond"] + g["pond"][:1], .25); edgeH = dem(pw[:, 1], pw[:, 2]); ins = inpoly(gx, gz, g["pond"]); ds, _, _ = seg(g["pond"] + g["pond"][:1]); dG, _, _ = seg(g["G"])
rep["kobelnitz_outline_ground_m"] = {k: round(float(np.percentile(edgeH, q)), 1) for k, q in (("lowest", 0), ("p10", 10), ("median", 50), ("p90", 90), ("highest", 100))}; rep["kobelnitz_ground_inside_m"] = {k: round(float(np.percentile(H[ins], q)), 1) for k, q in (("lowest", 0), ("median", 50), ("highest", 100))}
LK = float(os.environ.get("LK", "0")) or round(float(np.percentile(edgeH, 25)) * 5) / 5
bk = ins & (dG > 1.5); H = np.where(bk, H * (1 - ss(0, .9, ds)) + np.minimum(H, LK - 1.6) * ss(0, .9, ds), H); out = (~ins) & (ds < 1.0) & (dG > 1.2); H = np.where(out | (ins & ~bk), np.maximum(H, LK + 0.2), H)
rep["kobelnitz_level_m"] = LK
rep["changed_from_the_laser_ground"] = {">1 m, km2": round(float((np.abs(H - RAW) > 1).sum() * DX * DZ * MU * MU / 1e6), 1), ">3 m, km2": round(float((np.abs(H - RAW) > 3).sum() * DX * DZ * MU * MU / 1e6), 1), "most, m": round(float(np.abs(H - RAW).max()), 1)}
# the code: differences from the plane through the three neighbours already known
q = np.round(H / Q).astype(int); base = int(q.min()); q = q - base; r = q.copy(); r[1:, 1:] = q[1:, 1:] - q[1:, :-1] - q[:-1, 1:] + q[:-1, :-1]; r[0, 1:] = q[0, 1:] - q[0, :-1]; r[1:, 0] = q[1:, 0] - q[:-1, 0]; r[0, 0] = q[0, 0]
AL = "".join(chr(k) for k in range(36, 127) if chr(k) not in "$&'*/<\\`{}"); M = len(AL); half = (M - 1) // 2; esc = AL[-1]; out_ = []; n_esc = 0
for v in r.ravel():
    if -half <= v < M - 1 - half: out_.append(AL[v + half])
    else: n_esc += 1; u = v + M * M // 2; out_.append(esc + AL[u // M] + AL[u % M])
s = "".join(out_); rep["grid"] = dict(nodes=[NX, NZ], step_m=round(DX * MU, 1), characters=len(s), escapes=n_esc, lowest_m=round(base * Q, 1), highest_m=round((base + int(q.max())) * Q, 1)); rep["anchors"] = {k: dict(sourced_m=e, laser_10m=round(float(dem(x, z, A)), 1), drawn=round(float(H[int(round((z - Z0) / DZ)), int(round((x - X0) / DX))]), 1)) for k, la, lo, e, (x, z) in g["gt"] if abs(x) < 180 and abs(z) < 155}
HEAD = """/* The real ground (January 2027; the owner's word of 2 January 2027: "do the elevation"). GENERATED by tools/ground/make_ground.py: never edited by hand.
   GROUND5G: the heights of the whole modelled field in one grid, from the Czech laser model of the bare ground, DMR 5G (ČÚZK, the Czech Office for Surveying,
   Mapping and Cadastre; flown 2009-2013; mean error 0.18 m in the open, 0.3 m in woods; CC BY 4.0), averaged to the grid's step. TODAY'S GROUND, not 1805's: no
   survey of heights exists for that year. What was changed on it, and why, is in docs/ground-2027-01/README.md: a bed for each stream that never rises
   downstream, the dam between the meres, the beds under the ice. nx, nz: nodes from west to east and north to south over the field's 360 x 310 world
   units; q: metres a step; base: the lowest height in steps; d: each node's difference from the plane through its three known neighbours, one character of
   al, its middle one zero; the last character announces a large difference in two more. world.js groundGrid reads it, and nothing else.
   MERES: the two southern meres. level: the ice, metres above the sea; shore, isles: the level's own line on this ground, map units (GEOREF). DERIVED FROM THE
   GROUND, not recorded for 1805: Menitz at the highest level its hollow holds, Satschan at the one where it covers what the map of 1825 has (171 ha) behind
   the dam. Maps of 1764-83 and 1825 contradict each other on which of them held water (register S22.8, S22.15); the accounts of 1805 name both.
   KOBELNITZ_ICE: the level of the Kobelnitz pond's ice (world.js POND), metres, from the ground along its outline of 1825. */
"""
open(os.path.join(ROOT, "ground.js"), "w", encoding="utf-8", newline="\n").write(HEAD + "var GROUND5G={nx:%d,nz:%d,q:%g,base:%d,al:\"%s\",\n d:\"%s\"};\n" % (NX, NZ, Q, base, AL.replace('"', ''), s) + "var MERES=[\n" + ",\n".join(" " + json.dumps(m, separators=(",", ":")).replace('"n"', "n").replace('"level"', "level").replace('"shore"', "\n  shore").replace('"isles"', "\n  isles") for m in MERES) + "];\nvar KOBELNITZ_ICE=%g;\n" % LK)
# the control points terrain-test.js holds world.js's heights to: 600 places drawn at random (a fixed seed), the laser's own 10 m value at each, but where step 2 to 5 changed the ground
rng = np.random.default_rng(1805); cx, cz = rng.uniform(-178, 178, 4000), rng.uniform(-153, 153, 4000); ch = np.abs(H - RAW) > 0.25; fi, fj = (cx - X0) / DX, (cz - Z0) / DZ
ok = np.array([not ch[max(0, int(b) - 1):int(b) + 3, max(0, int(a_) - 1):int(a_) + 3].any() for a_, b in zip(fi, fj)]); cx, cz = cx[ok][:600], cz[ok][:600]
json.dump(dict(what="the ground's control points: map x, map y, metres above the sea of the laser model DMR 5G's 10 m sample there; none where tools/ground/make_ground.py changed the ground", points=[[round(a_ * 2 + 340, 1), round(b * 2 + 250, 1), round(float(h_), 1)] for a_, b, h_ in zip(cx, cz, dem(cx, cz, A))]), open(os.path.join(OUT, "control.json"), "w"), separators=(",", ":"))
np.save(os.path.join(SRC, "H.npy"), H); np.save(os.path.join(SRC, "RAW.npy"), RAW)
json.dump(dict(al=AL, s=s, base=base, meres=MERES, lk=LK), open(os.path.join(SRC, "coded.json"), "w")); json.dump(rep, open(os.path.join(OUT, "ground.json"), "w"), indent=1)
print(json.dumps(rep, indent=None)[:6000])

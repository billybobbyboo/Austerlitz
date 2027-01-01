#!/usr/bin/env python3
"""The two readings of the windows against each other. Takes the second reader's own file (second-reading/windows.json, unchanged), puts its lines into the map's frames
(data/reading-2.json), and measures: for each line of the first reader, how far it lies from the nearest line the second drew in the same window, and how much of it the
second did not see at all (further than 60 m from any); and the other way round.
  python3 -I docs/streams-evidence/scripts/compare.py      writes data/reading-2.json and data/compared.json"""
import json, math, os, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(H, "..", "data"); S = json.load(open(os.path.join(H, "..", "second-reading", "windows.json")))["windows"]; W = json.load(open(os.path.join(D, "windows.json")))["windows"]; R = json.load(open(os.path.join(D, "reading-1.json")))
def jt(w, px): v = W[w]; b = v["box"]; f = v.get("fix", [0, 0]); return [[round(b[0] + p[0] * v["px"] + f[0], 1), round(b[3] - p[1] * v["px"] + f[1], 1)] for p in px]
L, P = {}, {}
for w, o in S.items():
    if w not in W: continue
    for l in o.get("lines", []):
        if len(l.get("px", [])) > 1: L[l["id"]] = dict(window=w, what=l.get("what"), printed_name=l.get("printed_name"), sure=l.get("sure"), note=l.get("note", ""), px=l["px"], jtsk=jt(w, l["px"]))
    for i, p in enumerate(o.get("ponds", [])):
        if len(p.get("px", [])) > 2: P[f"{w}-pond{i+1}"] = dict(window=w, what=p.get("what"), sign=p.get("sign"), px=p["px"], jtsk=jt(w, p["px"]))
A = list(L.values()) + list(P.values()); flat = [p for o in A for p in o["jtsk"]]
r = json.loads(subprocess.run(["node", "-e", "const K=require(process.argv[1]),G=require(process.argv[2]);let s='';process.stdin.on('data',d=>s+=d).on('end',()=>console.log(JSON.stringify(JSON.parse(s).map(p=>{const g=K.fromJTSK(p[0],p[1]);return G.toMap(g[0],g[1]).map(v=>+v.toFixed(1))}))))", os.path.join(H, "..", "..", "stage8-evidence/8h/geo/krovak.js"), os.path.join(H, "..", "..", "..", "geo.js")], input=json.dumps(flat), capture_output=True, text=True, check=True).stdout); i = 0
for o in A: o["map"] = r[i:i + len(o["jtsk"])]; i += len(o["jtsk"])
def flatjson(x): s = json.dumps(x, ensure_ascii=False, indent=1); s = re.sub(r"\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]", r"[\1,\2]", s); return re.sub(r"(\]),\n\s+(\[-?\d)", r"\1,\2", s) + "\n"
open(os.path.join(D, "reading-2.json"), "w").write(flatjson({"reader": "second", "what": "the second reader's traces (second-reading/windows.json) put into EPSG:5514, with the same fix as the first reader's, and into map units", "lines": L, "ponds": P}))
def sd(p, a, b): dx, dy = b[0] - a[0], b[1] - a[1]; q = dx * dx + dy * dy; t = 0 if q == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)); return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
def dens(l, s=10):
    o = []
    for a, b in zip(l, l[1:]): n = max(1, int(math.dist(a, b) / s)); o += [[a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n] for i in range(n)]
    return o + [l[-1]]
def against(o, other):
    c = [q["jtsk"] for q in other.values() if q["window"] == o["window"]]; d = dens(o["jtsk"])
    if not c: return None
    v = sorted(min(min(sd(p, a, b) for a, b in zip(l, l[1:])) for l in c) for p in d); near = [x for x in v if x <= 60]; Q = lambda f: round(near[int(f * (len(near) - 1))]) if near else None
    return dict(km=round(sum(math.dist(a, b) for a, b in zip(o["jtsk"], o["jtsk"][1:])) / 1000, 2), median_m=Q(.5), p90_m=Q(.9), not_seen_by_the_other=round(1 - len(near) / len(v), 2))
one = {k: against(o, L) for k, o in R["lines"].items()}; two = {k: dict(what=o["what"], **(against(o, R["lines"]) or {})) for k, o in L.items()}
json.dump(dict(what="each line of one reader against the other's in the same window; medians and p90 over the parts within 60 m of the other's line", first_against_second=one, second_against_first=two), open(os.path.join(D, "compared.json"), "w"), ensure_ascii=False, indent=1)
al = [v["median_m"] for v in one.values() if v and v["median_m"] is not None]; print("lines", len(one), "/", len(L), "| median of the medians", sorted(al)[len(al) // 2], "m")
for k, v in one.items(): print(f"  {k:30s}", v)
print("seen by the second alone:"); [print("  ", k, v["km"], "km", v["what"]) for k, v in two.items() if v.get("not_seen_by_the_other", 0) > .6]

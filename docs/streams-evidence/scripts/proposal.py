#!/usr/bin/env python3
"""The courses proposed to the owner, built from the first reader's traces (data/reading-1.json) and from nothing else: each reach with its points in map units
(simplified to 0.35 units, 11 m), its source, its error, and its distance from the line world.js draws today. Where nothing was read there is a gap, listed by name.
Two traces are made one only where the same printed stream runs off one sheet and on to the next.
  python3 -I docs/streams-evidence/scripts/proposal.py      writes data/proposal.json"""
import json, math, os, re
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data"); R = json.load(open(os.path.join(D, "reading-1.json")))["lines"]; W = json.load(open(os.path.join(D, "windows.json")))["windows"]; DR = json.load(open(os.path.join(D, "drawn.json")))["streams"]
KU = 31.6  # metres to a map unit, for the report's figures only
ERR = {"cad": 15, "imp": 30, "II": 50}   # metres: placing and reading together, see README 2
def sd(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; L = dx * dx + dy * dy; t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)); return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
def ld(p, l): return min(sd(p, a, b) for a, b in zip(l, l[1:]))
def dens(l, s):
    o = []
    for a, b in zip(l, l[1:]): n = max(1, int(math.dist(a, b) / s)); o += [[a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n] for i in range(n)]
    return o + [l[-1]]
def rdp(l, e):
    if len(l) < 3: return l
    i, d = max(((i, sd(l[i], l[0], l[-1])) for i in range(1, len(l) - 1)), key=lambda q: q[1]); return rdp(l[:i + 1], e)[:-1] + rdp(l[i:], e) if d > e else [l[0], l[-1]]
Q = lambda v, f: sorted(v)[int(f * (len(v) - 1))]
def reach(key, name, parts, against, note=""):
    px = []; src = []; err = []
    for k in parts:
        o = R[k]; m = list(o["map"]); src.append(k); err.append(ERR[W[o["window"]]["layer"]])
        if px:   # overlap at a seam: drop what the new window shows again
            while len(m) > 2 and ld(m[0], px) < 1.2: m.pop(0)
        px += m
    s = [[round(a, 1), round(b, 1)] for a, b in rdp(px, .35)]; d = [min(ld(p, DR[a]["map"]) for a in against) * KU for p in dens(px, .5)]; J = [sd(p, a, b) * KU for p in px for a, b in [min(zip(s, s[1:]), key=lambda q: sd(p, *q))]]
    return dict(key=key, name=name, points=s, km=round(sum(math.dist(a, b) for a, b in zip(px, px[1:])) * KU / 1000, 2), source=src, windows=sorted({R[k]["window"] for k in parts}), error_m=max(err), simplified_by_at_most_m=round(max(J)), from_the_drawn_line_m=dict(against=against, median=round(Q(d, .5)), p90=round(Q(d, .9)), largest=round(max(d))), note=note)
P = [
 reach("GB-A", "Goldbach, by Horrakow and Wellatitz to the high road", ["goldbach.0-horrakow", "goldbach.1-wellatitz"], ["goldbach"], "its springs lie north of the frame; a second head comes in from the east, goldbach.0e-head, not proposed"),
 reach("GB-B", "Goldbach, high road to the mill north of Girzikowitz", ["goldbach.2-road-to-mill", "goldbach.2b-oldbed"], ["goldbach"], "its last 200 m are the commune boundary, where no water is drawn (the race beside it has it): low"),
 reach("GB-C", "Goldbach, past Girzikowitz and Puntowitz to Kobelnitz's meadow", ["goldbach.3-girzikowitz", "goldbach.4-puntowitz", "goldbach.5-below-ricka", "goldbach.5b"], ["goldbach"]),
 reach("GB-D", "Goldbach, west of Kobelnitz to the head of the avenue", ["goldbach.6w-kobelnitz-mill", "goldbach.7-weir-to-avenue"], ["goldbach"]),
 reach("GB-E", "Goldbach, avenue and castle to below Sokolnitz (drawn since 8J)", ["goldbach.8-avenue", "goldbach.9-sokolnitz"], ["goldbach"], "a check of the line in place, not a proposal"),
 reach("GB-F", "Goldbach, eastern arm past Telnitz", ["goldbach.10e", "goldbach.11e-village"], ["goldbach"]),
 reach("GB-Fw", "Goldbach, western arm past Telnitz, with the mill", ["goldbach.10w", "goldbach.11w-mill"], ["goldbach"]),
 reach("GB-G", "Goldbach, below Telnitz to Menitz", ["goldbach.12-to-menitz", "goldbach.13-menitz"], ["goldbach"], "its last 330 m, along Menitz's west side: low"),
 reach("BO", "brook of Bosenitz, through the village and past the Santon", ["bosenitz.1-village"], ["goldbach"], "above the village only a strip of meadow was seen, as far as Siwitz"),
 reach("RI", "Ricka, from the wooded valley north of Kritschen to its mouth west of Puntowitz", ["ricka.0-above-kritschen", "ricka.1-kritschen", "ricka.2-schlapanitz", "ricka.3-to-mouth"], ["brook3", "goldbach"], "below Schlapanitz the straight channel; an older winding bed lay beside it in 1826 (second reader, W1-8 and S2-2 in data/reading-2.json)"),
 reach("PR-1", "brook of Pratzen, springs to the village", ["pratzen.1"], ["brook1"]), reach("PR-2", "brook of Pratzen, village to the Goldbach", ["pratzen.2"], ["brook1", "goldbach"]),
 reach("BL-1", "brook of Blasowitz, east of the village", ["blasowitz.1"], ["brook0"]), reach("BL-2", "brook of Blasowitz, village to Girzikowitz's pond", ["blasowitz.2"], ["brook0"]), reach("BL-3", "the same, pond to the Goldbach through Girzikowitz", ["blasowitz.3"], ["goldbach"], "low: the first reader saw a line here in 1826, the second none; both have the brook running through the village on the survey of 1764-83"),
 reach("KR", "brook of Krzenowitz", ["krzenowitz.1"], ["brook4"]),
 reach("LI-1", "Littawa, Austerlitz to Birnbaum", ["littawa.1-austerlitz-wazan", "littawa.2-birnbaum"], ["littawa"]), reach("LI-2", "Littawa, Birnbaum to the survey sheet's edge by Klein Hostieradek", ["littawa.3-zbeischow"], ["littawa"]),
 reach("LI-3", "Littawa, Klein Hostieradek to Augezd", ["littawa.4-hostieradek-augezd", "littawa.5-augezd"], ["littawa"]), reach("LI-4", "Littawa, Augezd to the Satschan pond", ["littawa.6-into-pond"], ["littawa"]), reach("LI-5", "the outlet of the Satschan pond to Menitz, «Cezawa»", ["littawa.7-out-of-pond"], ["littawa"]),
]
GAPS = [["GB-B / GB-C", "by the mill north of Girzikowitz: bridged by the commune boundary only"], ["GB-E / GB-F", "the head of the eastern arm, about 60 m at the seam of the Sokolnitz and Telnitz sheets: no sheet shows where it leaves the other arm"], ["PR-1 / PR-2", "through Pratzen village, about 200 m: no water is drawn between the houses"], ["BL-1 / BL-2", "through Blasowitz village, about 260 m"], ["BL-2 / BL-3", "the pond at Girzikowitz"], ["LI-2 / LI-3", "at Klein Hostieradek, between the survey's edge and the joined picture, about 350 m"]]
s = json.dumps(dict(what="the courses proposed, in map units (GEOREF); every point was read on a map of 1825-26 (1836-52 for LI-1 and LI-2); for 1805 each is an inference", reaches=P, gaps=GAPS), ensure_ascii=False, indent=1); s = re.sub(r"\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]", r"[\1,\2]", s); s = re.sub(r"(\]),\n\s+(\[-?\d)", r"\1,\2", s); open(os.path.join(D, "proposal.json"), "w").write(s + "\n")
for p in P: print(f"{p['key']:6s} {p['km']:5.2f} km {len(p['points']):3d} pts  {p['points'][0]} .. {p['points'][-1]}  err {p['error_m']}  from drawn: {p['from_the_drawn_line_m']['median']} / {p['from_the_drawn_line_m']['p90']} / {p['from_the_drawn_line_m']['largest']}")

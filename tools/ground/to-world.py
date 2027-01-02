#!/usr/bin/env python3
"""Writes the lines of docs/ground-2027-01/seated.json into world.js: GOLDBACH_M above map y 125, LITAVA_M and BROOKS_M, each under the comment that stands there."""
import json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); p = os.path.join(R, "world.js"); w = open(p, encoding="utf-8").read(); L = json.load(open(os.path.join(R, "docs", "ground-2027-01", "seated.json")))["lines"]
def wrap(l, open_="", close=""):
    o = []; cur = "  " + open_
    for i, q in enumerate(l):
        t = "[%g,%g]" % tuple(q) + ("," if i < len(l) - 1 else close)
        if len(cur) + len(t) > 170: o.append(cur); cur = "  "
        cur += t
    return "\n".join(o + [cur])
i = w.index("var LITAVA_M=["); j = w.index("];", i); w = w[:i] + "var LITAVA_M=[\n" + wrap(L["LITAVA"]) + w[j:]
i = w.index("var BROOKS_M=["); j = w.index("\n];", i); body = w[i:j]; parts = re.split(r"(  /\*.*?\*/\n)", body, flags=re.S); cm = [c for c in parts if c.startswith("  /*")]; assert len(cm) == len(L["BROOKS"])
w = w[:i] + "var BROOKS_M=[\n" + "".join(c + wrap(l, "[", "]" + ("," if k < len(cm) - 1 else "")) + "\n" for k, (c, l) in enumerate(zip(cm, L["BROOKS"].values()))).rstrip("\n") + w[j:]
g = L["GOLDBACH"]; k = next(n for n, q in enumerate(g) if abs(q[0] - 213.6) < .05 and abs(q[1] - 133.3) < .05); i = min(w.index(m) for m in ("  /* GB-A */", "  /* GB-A, GB-B; above") if m in w); j = w.index("  /* GB-C */"); tail = "[213.6,133.3],[212.3,133.9],[216.2,140.9],\n"; assert tail in w[i:j] + "\n"
w = w[:i] + "  /* GB-A, GB-B; above map y 125 seated on the valley floor of the laser ground (January 2027, tools/ground/seat.py: moved by 44 m at most, the median 9 to 13 m where moved) */\n" + wrap(g[:k]) + ",\n  " + tail + w[j:]
open(p, "w", encoding="utf-8", newline="\n").write(w)

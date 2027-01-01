#!/usr/bin/env python3
"""CENIA's open WMS (gis.cenia.cz), the same frames as the imprints: 2400 x 1600 at 2 m a pixel, EPSG:5514, asked in two halves (its limit is 2048 pixels) and set side by side.
   python3 -I cenia.py II|III OUTDIR name:E:N ..."""
import urllib.error, sys, io, json, os, hashlib, urllib.request, concurrent.futures as cf, datetime
from PIL import Image
S, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
def one(f):
    n, e, y = f.split(":"); e, y = int(e), int(y); p = f"{out}/{n}"
    if os.path.exists(p + ".jpg"): return n + " held"
    im = Image.new("RGB", (2400, 1600), "white"); U = []
    for k in (0, 1):
        x0 = e - 2400 + 2400 * k; u = f"https://gis.cenia.cz/mapcache/{S}_vojenske_mapovani/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS={S}_vojenske_mapovani&STYLES=&SRS=EPSG:5514&BBOX={x0},{y-1600},{x0+2400},{y+1600}&WIDTH=1200&HEIGHT=1600&FORMAT=image/png"
        try: b = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (map reading)"}), timeout=45).read()
        except urllib.error.HTTPError as x: U.append({"url": u, "bytes": 0, "answer": f"HTTP {x.code}: no picture here (left white)"}); continue
        U.append({"url": u, "bytes": len(b), "sha256": hashlib.sha256(b).hexdigest()})
        try: t = Image.open(io.BytesIO(b)).convert("RGBA"); im.paste(t, (1200 * k, 0), t)
        except Exception: U[-1]["answer"] = b[:300].decode("utf8", "replace")
    im.save(p + ".jpg", quality=93); json.dump({"name": n, "xmin": e - 2400, "xmax": e + 2400, "ymin": y - 1600, "ymax": y + 1600, "res": 2, "w": 2400, "h": 1600, "halves": U, "at": datetime.datetime.now(datetime.timezone.utc).isoformat()}, open(p + ".json", "w")); return n + " " + " ".join(str(q["bytes"]) + (" " + q["answer"][:150] if "answer" in q else "") for q in U)
with cf.ThreadPoolExecutor(4) as ex:
    for r in ex.map(one, sys.argv[3:]): print(S, r, flush=True)

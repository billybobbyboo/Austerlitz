#!/usr/bin/env python3
"""The pictures of fig/: crops of the maps with outlines and labels drawn over them, nothing else. Run after overlay.py, gap.py,
first-survey-overlay.py, sketch-fit.py and strips.py, whose output folders it takes.
    python3 -I docs/pr11-woods-evidence/scripts/figures.py OVERLAYS GAP.jpg FIRST_OVERLAYS FIRST_CAPTURES SKETCHES STRIPS"""
import glob, json, os, sys
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); FIG = os.path.join(D, "..", "fig"); ov, gap, oi, cap, sk, st = sys.argv[1:7]; f = ImageFont.truetype("DejaVuSans-Bold.ttf", 18)
def put(im, name, q=80): im.convert("RGB").save(os.path.join(FIG, name), quality=q, optimize=True)
def title(im, t):
    d = ImageDraw.Draw(im); b = d.textbbox((0, 0), t, font=f); d.rectangle((0, 0, b[2] + 16, b[3] + 12), fill="white"); d.text((8, 5), t, fill=(180, 0, 0), font=f); return im
for p in sorted(glob.glob(os.path.join(ov, "W*.jpg"))): put(Image.open(p), os.path.basename(p).replace("_III", "_3-third-survey").replace("_II", "_2-second-survey"), 78)
put(Image.open(gap), "second-survey-gap.jpg", 78)
for p in sorted(glob.glob(os.path.join(oi, "W*_I.jpg"))): put(Image.open(p), os.path.basename(p).replace("_I", "_1-first-survey"), 78)
im = Image.open(os.path.join(oi, "plan1806.jpg")); put(im.resize((im.width * 4 // 5, im.height * 4 // 5), Image.LANCZOS), "plan-1806.jpg", 78)
c = Image.open(os.path.join(cap, "m090_b_chirlitz-rebeschowitz.png")).convert("RGB"); a = title(c.crop((590, 370, 840, 630)).resize((900, 936), Image.LANCZOS), "east of Rebeschowitz: rows of stakes on yellow-green"); b = title(c.crop((20, 100, 290, 380)).resize((900, 936), Image.LANCZOS), "by the Schwarzawa: closed wood")
e = Image.open(os.path.join(cap, "m078_b_dwaroschna.png")).convert("RGB"); e = title(e.crop((210, 170, 760, 470)).resize((1716, 936), Image.LANCZOS), "north-west of Dwaroschna (Bosenitz): the three plots by W3")
m = Image.new("RGB", (1820, 1892), "white"); m.paste(a, (0, 0)); m.paste(b, (920, 0)); m.paste(e, (52, 956)); put(m.resize((1365, 1419), Image.LANCZOS), "first-survey-signs.jpg", 82)
g = Image.open(os.path.join(cap, "m091_a_kobelnitz-pratze.png")).convert("RGB").crop((80, 440, 480, 800)).resize((1200, 1080), Image.LANCZOS); put(title(g, "First Survey, sheet 91: the garden of Sokolnitz castle"), "first-survey-sokolnitz-garden.jpg", 82)
k = Image.open(os.path.join(sk, "MOR102418250_fit.png")).crop((900, 510, 1440, 990)).resize((1080, 960), Image.LANCZOS); s = Image.open(os.path.join(sk, "MOR273018260_fit.png")).crop((630, 1170, 1170, 1650)).resize((1080, 960), Image.LANCZOS)
m = Image.new("RGB", (2180, 960), "white"); m.paste(title(k, "W2 on the sketch of 1825, Kobelnitz with Puntowitz"), (0, 0)); m.paste(title(s, "W3 on the sketch of 1826, Bosenitz"), (1100, 0)); put(m.resize((1635, 720), Image.LANCZOS), "sketches-W2-W3.jpg", 82)
B = json.load(open(os.path.join(D, "..", "data", "strip-blocks.json")))["blocks"]
for b in B:
    im = Image.open(os.path.join(st, b["id"] + "_1.png")).convert("RGB"); im = im.rotate(90, expand=True) if im.height > 1.6 * im.width else im
    r = min(1, 1500 / im.width); put(im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS), f"strips-{b['id']}.jpg", 80)

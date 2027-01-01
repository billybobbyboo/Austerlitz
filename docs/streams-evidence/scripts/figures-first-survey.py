#!/usr/bin/env python3
"""Three pictures from captures that carry no grid of their own: the First Survey (geolab.cz) and the two printed names in the pheasantry. Crops, labels drawn over.
  python3 -I docs/streams-evidence/scripts/figures-first-survey.py CAPTURES FIG"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
C, F = sys.argv[1:3]
def font(s):
    try: return ImageFont.truetype("DejaVuSans-Bold.ttf", s)
    except OSError: return ImageFont.load_default(s)
def lab(im, title, marks=()):
    d = ImageDraw.Draw(im); f = font(17)
    for x, y, t in marks: d.ellipse((x - 5, y - 5, x + 5, y + 5), outline=(200, 0, 0), width=3); d.text((x + 9, y - 10), t, fill=(200, 0, 0), font=f, stroke_width=3, stroke_fill="white")
    q = d.textbbox((0, 0), title, font=f); d.rectangle((0, 0, q[2] + 16, q[3] + 12), fill="white"); d.text((8, 5), title, fill=(170, 0, 0), font=f); return im
a = Image.open(os.path.join(C, "first/m091_s2_600_1600.jpg")).convert("RGB").crop((60, 50, 1000, 1480))
lab(a, "First Survey, sheet 91, 1764-83: Puntowitz to Sokolnitz", [(400, 550, "great pond"), (470, 360, "north-west pond"), (530, 460, "two bridges"), (405, 870, "the one channel, in the avenue"), (414, 1055, "mill"), (335, 1240, "pond")]).save(os.path.join(F, "15-first-survey-kobelnitz-sokolnitz.jpg"), quality=84)
b = Image.open(os.path.join(C, "first/m078_s2_600_4700.jpg")).convert("RGB").crop((0, 0, 1900, 1600)).resize((1330, 1120), Image.LANCZOS)
lab(b, "First Survey, sheet 78, 1764-83: Santon, Girzikowitz (\"Irschikowitz\"), Schlapanitz", [(643, 392, "pond by the Santon"), (810, 853, "mill"), (928, 970, "pond"), (1015, 988, "pond")]).save(os.path.join(F, "16-first-survey-santon-girzikowitz-schlapanitz.jpg"), quality=82)
c = Image.open(os.path.join(C, "zoom/avenue.jpg")).convert("RGB").resize((840, 700), Image.LANCZOS); lab(c, "The pheasantry, 1825: \"Mühlbach\" on the west edge, \"Goldbach\" in the avenue").save(os.path.join(F, "17-printed-names-1825.jpg"), quality=84)
e = Image.open(os.path.join(C, "first/m091_s2_600_4800.jpg")).convert("RGB").crop((60, 0, 1500, 1500)).resize((1152, 1200), Image.LANCZOS)
lab(e, "First Survey, sheet 91, 1764-83: Telnitz, Menitz, Satschan", [(287, 190, "mill"), (600, 380, "no pond at Satschan"), (230, 800, "the Menitz mere")]).save(os.path.join(F, "18-first-survey-telnitz-menitz-satschan.jpg"), quality=82)

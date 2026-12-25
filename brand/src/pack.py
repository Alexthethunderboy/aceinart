"""Sorts the logo files into brand/for-ace/3 Logo pack, and makes print PDFs in real ink colours (CMYK).

Run from the repo root after build_brand.py and export.mjs (needs fontTools): python3 brand/src/pack.py
"""
import re
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path

from fontTools.misc.transform import Identity
from fontTools.pens.basePen import BasePen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path

BRAND = Path("brand")
PACK = BRAND / "for-ace/3 Logo pack"
INK = {"#0B0B0D": "0 0 0 1", "#FFFFFF": "0 0 0 0", "#FFE600": "0 .05 .95 0", "#8C82FF": ".56 .38 0 0", "#E6E2CB": ".09 .07 .18 0", "#2A1668": ".95 .93 .07 .23"}
NS = "{http://www.w3.org/2000/svg}"


class PdfPen(BasePen):
    def __init__(self):
        super().__init__(None)
        self.ops = []

    def _moveTo(self, p):
        self.ops.append(f"{p[0]:.4f} {p[1]:.4f} m")

    def _lineTo(self, p):
        self.ops.append(f"{p[0]:.4f} {p[1]:.4f} l")

    def _closePath(self):
        self.ops.append("h")


def place(transform, text):
    """Adds an SVG transform list (translate and scale are all the logos use)."""
    for name, numbers in re.findall(r"(\w+)\(([^)]*)\)", text or ""):
        values = [float(n) for n in re.split(r"[ ,]+", numbers.strip())]
        transform = getattr(transform, name)(*values)
    return transform


def pdf(source, target, width_mm):
    """Rewrites one logo SVG as a vector PDF in CMYK ink."""
    root = ET.parse(source).getroot()
    x, y, w, h = map(float, root.get("viewBox").split())
    k = width_mm * 72 / 25.4 / w
    ops = []

    def walk(node, at, fill, rule):
        at, fill, rule = place(at, node.get("transform")), node.get("fill", fill), node.get("fill-rule", rule)
        if node.tag == NS + "rect":
            a, b, c, d = (float(node.get(n)) for n in ("x", "y", "width", "height"))
            path = f"M{a} {b}H{a + c}V{b + d}H{a}Z"
        else:
            path = node.get("d")
        if path:
            pen = PdfPen()
            parse_path(path, TransformPen(pen, at))
            ops.append(f"{INK[fill]} k\n" + "\n".join(pen.ops) + ("\nf*" if rule == "evenodd" else "\nf"))
        for child in node:
            walk(child, at, fill, rule)

    walk(root, Identity.translate(0, h * k).scale(k, -k).translate(-x, -y), "#0B0B0D", "nonzero")
    stream = "\n".join(ops).encode()
    objects = [
        b"<</Type/Catalog/Pages 2 0 R>>", b"<</Type/Pages/Kids[3 0 R]/Count 1>>",
        f"<</Type/Page/Parent 2 0 R/MediaBox[0 0 {w * k:.3f} {h * k:.3f}]/Resources<<>>/Contents 4 0 R>>".encode(),
        b"<</Length %d>>stream\n%s\nendstream" % (len(stream), stream),
    ]
    out, starts = b"%PDF-1.4\n", []
    for i, body in enumerate(objects, 1):
        starts.append(len(out))
        out += b"%d 0 obj\n%s\nendobj\n" % (i, body)
    table = len(out)
    out += b"xref\n0 5\n0000000000 65535 f \n" + b"".join(b"%010d 00000 n \n" % s for s in starts)
    out += b"trailer<</Size 5/Root 1 0 R>>\nstartxref\n%d\n%%%%EOF\n" % table
    target.write_bytes(out)


def copy(source, folder, name):
    (PACK / folder).mkdir(parents=True, exist_ok=True)
    shutil.copyfile(BRAND / source, PACK / folder / name)


if PACK.exists():
    shutil.rmtree(PACK)  # only ever holds copies made by this script

# folder, source name, what it is called, print width in mm
for folder, source, name, width in (
    ("1 Head - use this first", "head", "head", 100), ("2 Wide", "wide", "wide", 200),
    ("3 Stacked", "stacked", "stacked", 150), ("4 Word only", "word", "word", 200), ("5 Tiny head", "small", "tiny-head", 8),
):
    for tone in ("black", "white", "yellow"):
        for kind in ("Screen", "Print", "Edit"):
            (PACK / folder / kind).mkdir(parents=True, exist_ok=True)
        copy(f"logo/png/{source}-{tone}.png", f"{folder}/Screen", f"aceinart-{name}-{tone}.png")
        copy(f"logo/{source}-{tone}.svg", f"{folder}/Edit", f"aceinart-{name}-{tone}.svg")
        pdf(BRAND / f"logo/{source}-{tone}.svg", PACK / folder / "Print" / f"aceinart-{name}-{tone}.pdf", width)

copy("logo/png/avatar.png", "6 Profile picture and icons", "aceinart-profile-picture.png")
copy("logo/avatar.svg", "6 Profile picture and icons", "aceinart-profile-picture.svg")
copy("logo/small-tile.svg", "6 Profile picture and icons", "aceinart-icon.svg")
for size in (16, 32, 180, 512):
    copy(f"logo/png/small-tile-{size}.png", "6 Profile picture and icons", f"aceinart-icon-{size}.png")
for source, name in (("reveal-wide.mp4", "logo-wide.mp4"), ("reveal-square.mp4", "logo-square.mp4"), ("reveal-tall.mp4", "logo-tall.mp4"),
                     ("reveal-clear.mov", "logo-see-through-for-editing.mov"), ("head-idle.mp4", "head-loop.mp4"), ("head-idle.gif", "head-loop.gif")):
    copy(f"motion/{source}", "7 Moving", f"aceinart-{name}")
for source in ("reveal-wide", "reveal-square", "reveal-tall", "reveal-clear", "head-idle"):
    copy(f"motion/{source}.svg", "7 Moving/For web pages", f"aceinart-{source}.svg")
for tile in ("teeth", "crowns", "eyes"):
    copy(f"pattern/{tile}.svg", "8 Patterns/Edit", f"aceinart-{tile}.svg")
    copy(f"pattern/png/{tile}.png", "8 Patterns/Screen", f"aceinart-{tile}.png")
    (PACK / "8 Patterns/Print").mkdir(parents=True, exist_ok=True)
    pdf(BRAND / f"pattern/{tile}.svg", PACK / "8 Patterns/Print" / f"aceinart-{tile}.pdf", 30)
copy("font/AceinartBlocks-Regular.ttf", "9 Font", "AceinartBlocks-Regular.ttf")

(PACK / "Which file.txt").write_text("""WHICH FILE DO I USE?

Not sure?            1 Head / Screen / black
Post or story        Screen folder, PNG. The background is see-through.
Printer or sign      Print folder, PDF. Ink colours are already set.
Website or designer  Edit folder, SVG. Stays sharp at any size.
Profile picture      6 Profile picture and icons
Over a video         7 Moving / logo-see-through-for-editing
Smaller than 8 mm    5 Tiny head

WHICH COLOUR?

Black   on yellow, violet, red, the paper colour or white
Yellow  on black
White   on black or on dark plain colours

White and yellow files look empty until you put them on something dark.

THE PATTERNS repeat: place copies side by side and the joins vanish.
THE FONT: double-click it and choose Install. Capitals sit straight,
small letters are cut. Keep the file to yourself until you decide
who may use it.
""")
print(sum(f.is_file() for f in PACK.rglob("*")), "files in the logo pack")

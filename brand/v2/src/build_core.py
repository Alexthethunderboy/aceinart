"""Builds the v2 brand core: Ace's stamp, patterns and map marks. The logo itself, the head, stays in brand/logo.

Run from the repo root: python3 brand/v2/src/build_core.py
"""
import json
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
from stamp import INNER, OUTER, ROOFS

OUT = "brand/v2"
INK, PAPER, ACID = "#0B0B0D", "#FFFFFF", "#FFE600"  # as in version 1.0
YELLOW, BARK = "#FFC80A", "#5A330D"  # Ace's stamp only
LAND = {  # each sampled from the work it is named after
    "Map pink": "#EA2A66", "Star blue": "#2C46EA", "Star lime": "#D2EA2A", "Cupcake green": "#2EE000",
    "Waiting coral": "#FF664E", "Bleached cyan": "#00E9FF", "Crown purple": "#7E4CA8",
}

# --- Signs: strokes on a grid 12 high, y down. "o" closes the stroke. -------
box = lambda x, y, X, Y: ["o", (x, y), (X, y), (X, Y), (x, Y)]
SIGNS = {  # Ace's own, read from four copies of the stamp. Only he adds to these.
    "A": (10, [["o", (0, 7), (5, 0), (10, 7)], [(3.2, 9.2), (3.2, 12)], [(7, 9.2), (7, 12)]]),
    "C": (10, [[(2.6, .4), (7.4, .4)], [(.4, 3.2), (9.6, 3.2)], [(.6, 6), (.6, 12), (9.4, 12), (9.4, 6)]]),
    "E": (9.6, [[(.6, .6), (1, 11), (8.6, 11)], [(1, 6.6), (9.6, 6.6)]]),
    "I": (7.4, [[(3.7, 0), (3.7, .8)], [(3.7, 3), (3.7, 12)], [(.4, 4.4), (7, 4.4)], [(.4, 8), (7, 8)]]),
    "N": (10, [[(3.2, .8), (6.8, .8)], [(.6, 12), (.6, 7), (5, 3.6), (9.4, 7), (9.4, 12)]]),
    "R": (8.4, [[(.6, 0), (.6, 12)], [(.6, 3), (7.8, 3)], [(7.8, 0), (7.8, 6.2)], [(7.8, 9), (7.8, 12)]]),
    "T": (11, [box(0, .4, 11, 12), [(3.8, .4), (3.8, 12)], [(3.8, 6.2), (11, 6.2)]]),
    "-": (5, [[(0, 6.8), (5, 6.2)]]),
}


def outline(points, half, closed):
    """Turns one stroke into filled contours with mitred corners. A closed stroke gives a rim and its hole."""
    n = len(points)

    def side(sign):
        result = []
        for i, (x, y) in enumerate(points):
            before = points[i - 1] if closed or i else None
            after = points[(i + 1) % n] if closed or i < n - 1 else None
            ways = [(b[0] - a[0], b[1] - a[1]) for a, b in ((before, (x, y)), ((x, y), after)) if a and b]
            ways = [(dx / math.hypot(dx, dy), dy / math.hypot(dx, dy)) for dx, dy in ways]
            normals = [(-dy * sign, dx * sign) for dx, dy in ways]
            if len(normals) == 2:
                mx, my = normals[0][0] + normals[1][0], normals[0][1] + normals[1][1]
                scale = 2 * half / (mx * mx + my * my)
                result.append((x + mx * scale, y + my * scale))
            else:  # square end
                (nx, ny), (dx, dy) = normals[0], ways[0]
                end = half * (1 if after is None else -1)
                result.append((x + nx * half + dx * end, y + ny * half + dy * end))
        return result

    left, right = side(1), side(-1)
    return [left, right[::-1]] if closed else [left + right[::-1]]


def area(c):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(c, c[1:] + c[:1])) / 2


def sign_shapes(letter, half):
    """Contours of a sign. Solid shapes run one way and holes the other, so overlaps stay filled."""
    shapes = []
    for stroke in SIGNS[letter][1]:
        closed = stroke[0] == "o"
        made = sorted(outline(stroke[1:] if closed else stroke, half, closed), key=lambda c: -abs(area(c)))
        shapes += [c if (area(c) > 0) == (i == 0) else c[::-1] for i, c in enumerate(made)]
    return shapes


def path(contours, dx=0, dy=0, k=1):
    f = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
    return "".join("M" + "L".join(f"{f(x * k + dx)} {f(y * k + dy)}" for x, y in c) + "Z" for c in contours)


def write_signs(text, x, y, k, half, gap, tilt):
    """A line of signs. k is the size of one grid unit."""
    parts = []
    for letter in text:
        parts.append(path(sign_shapes(letter, half), x, y, k))
        step = (SIGNS[letter][0] + gap) * k
        x, y = x + step, y + step * tilt
    return "".join(parts)


def castle(w, h, seed, wobble=.6):
    """A castle-edged outline for a rectangle: raised blocks and notches, a little uneven, like the stamp."""
    r = random.Random(seed)
    notch, depth = min(w, h) * .1, min(w, h) * .055
    j = lambda size: r.uniform(-wobble, wobble) * size

    def run(length):  # block ends along one side, always starting and ending on a notch corner
        blocks = max(2, round(length / (notch * 2.9)))
        block = (length - notch * (blocks + 1)) / blocks
        at, stops = notch, []
        for i in range(blocks):
            stops.append((at + j(notch), at + block + j(notch), j(depth)))
            at += block + notch
        return stops

    points = []
    for a, b, d in run(w):
        points += [(a, depth), (a, d), (b, d), (b, depth)]
    points.append((w - depth, depth))
    for a, b, d in run(h):
        points += [(w - depth, a), (w + d, a), (w + d, b), (w - depth, b)]
    points.append((w - depth, h - depth))
    for a, b, d in run(w):
        points += [(w - a, h - depth), (w - a, h + d), (w - b, h + d), (w - b, h - depth)]
    points.append((depth, h - depth))
    for a, b, d in run(h):
        points += [(depth, h - a), (d, h - a), (d, h - b), (depth, h - b)]
    points.append((depth, depth))
    return points


def svg(name, box, body, title="Ace-in-art"):
    os.makedirs(os.path.dirname(f"{OUT}/{name}"), exist_ok=True)
    with open(f"{OUT}/{name}.svg", "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" role="img" aria-label="{title}">{body}</svg>\n')


# --- Ace's stamp: his signature, in his layout ------------------------------

def stamp(edge, fill, ink):
    """fill=None leaves the middle empty, for one-colour printing."""
    text = write_signs("ACE-IN-ART", 893, 312, 2.62, .62, gap=1.6, tilt=-.012)
    rim = f'<path fill="{edge}" d="{path([OUTER, INNER[::-1]])}" fill-rule="evenodd"/>'
    middle = f'<path fill="{fill}" d="{path([INNER])}"/>' if fill else ""
    roofs = "".join(f'<path fill="{edge}" d="{path(outline(r, 3, True))}" fill-rule="evenodd"/>' for r in ROOFS)
    return f'{middle}{rim}{roofs}<path fill="{ink}" d="{text}"/>'


for name, colours in (("stamp", (BARK, YELLOW, INK)), ("stamp-black", (INK, None, INK)), ("stamp-white", (PAPER, None, PAPER))):
    svg("signature/" + name, "744 44 586 554", stamp(*colours), "Ace's stamp")

# --- Patterns --------------------------------------------------------------

def tile(name, size, body):
    svg("pattern/" + name, f"0 0 {size} {size}", f'<rect width="{size}" height="{size}" fill="{PAPER}"/>{body}', name)


tile("grid", 24, f'<path stroke="{INK}" stroke-width="2" d="M0 1H24M1 0V24"/>')
tile("dots", 24, f'<g fill="{INK}"><circle cx="6" cy="6" r="4.6"/><circle cx="18" cy="18" r="4.6"/></g>')
tile("stripes", 24, f'<path fill="{INK}" d="M0 0H5V24H0ZM12 0H17V24H12Z"/>')
tile("slant", 24, f'<path fill="{INK}" d="M0 24 24 0H15L0 15ZM24 24V15L15 24Z"/>')
cross = lambda x, y: f"M{x - 5} {y - 5}L{x + 5} {y + 5}M{x + 5} {y - 5}L{x - 5} {y + 5}"
tile("blocks-and-crosses", 96, f'<g fill="none" stroke="{INK}" stroke-width="4"><path d="M8 13h32v22H8zM56 61h32v22H56z"/><path d="{cross(72, 24)}{cross(24, 72)}"/></g>')


def swirl(w, h, step, whirls):
    """A plain grid pulled round into whirlpools, after the grid in Ace's crowned figure."""
    def move(x, y):
        for cx, cy, radius, turn in whirls:
            d = math.hypot(x - cx, y - cy)
            if d < radius:
                a = turn * (1 - d / radius) ** 2
                x, y = cx + (x - cx) * math.cos(a) - (y - cy) * math.sin(a), cy + (x - cx) * math.sin(a) + (y - cy) * math.cos(a)
        return x, y

    lines = [[move(x, i) for x in range(-10, w + 11, 3)] for i in range(0, h + 1, step)]
    lines += [[move(i, y) for y in range(-10, h + 11, 3)] for i in range(0, w + 1, step)]
    return "".join("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in line) for line in lines)


svg("pattern/whirl", "0 0 800 600", f'<rect width="800" height="600" fill="{PAPER}"/><path fill="none" stroke="{INK}" stroke-width="2" d="{swirl(800, 600, 13, [(210, 210, 190, 5.5), (590, 370, 210, -6), (470, 95, 90, 4.5), (110, 500, 95, -4.5)])}"/>', "whirl")

# --- Map marks -------------------------------------------------------------

def spiral(turns=2.2, r=27):
    pts = []
    for i in range(int(turns * 40)):
        a = i / 40 * math.tau
        d = r * i / (turns * 40)
        pts.append((32 + d * math.cos(a), 32 + d * math.sin(a)))
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts)


line = lambda d: f'<path fill="none" stroke="{INK}" stroke-width="6" d="{d}"/>'
MARKS = {
    "roof": line("M8 50 32 12 56 50Z"),
    "been-here": line("M12 12 52 52M52 12 12 52"),
    "arrow": line("M4 32H56M38 14 57 32 38 50"),
    "whirl": line(spiral()),
    "blocks": line("M5 22h16v20H5zM29 24h12v16H29zM50 27h7v10h-7z"),
    "trail": f'<path fill="none" stroke="{INK}" stroke-width="6" stroke-dasharray="11 8" d="M4 46C18 14 42 58 60 18"/>',
}
for name, body in MARKS.items():
    svg("map/" + name, "0 0 64 64", body, name)
# The edge goes round a work. The work itself stays whole, inside the clear rectangle.
clear = [(28, 28), (28, 272), (372, 272), (372, 28)]
svg("map/frame", "-12 -12 424 324", f'<path fill="{INK}" fill-rule="evenodd" d="{path([castle(400, 300, seed=7), clear])}"/>', "frame")

with open(f"{OUT}/core.json", "w") as f:
    json.dump({"ink": INK, "paper": PAPER, "logo": ACID, "land": LAND, "signatureOnly": {"stamp": YELLOW, "bark": BARK}}, f, indent=2)

"""Builds the Ace-in-art logo family, font, patterns and animated logos.

Every shape comes from scripts/build-logo.py, so nothing here can drift from the approved logo.
Run from the repo root (needs fontTools): python3 brand/src/build_brand.py
"""
import ast
import json

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

BLACK, ACID, WHITE = "#0B0B0D", "#FFE600", "#FFFFFF"


def constant(name):
    """Reads one constant from the logo script without running it, because running it writes site files."""
    for node in ast.parse(open("scripts/build-logo.py").read()).body:
        if isinstance(node, ast.Assign) and node.targets[0].id == name:
            return ast.literal_eval(node.value)
    raise KeyError(name)


HEAD, SHOVE, LETTERS = constant("HEAD"), constant("SHOVE"), constant("LETTERS")
SITE = json.load(open("lib/logo.json"))["glyphs"]

# --- Logo family -----------------------------------------------------------

SMALL = [  # the head on a 14-unit grid, for 32 px and below
    "....######....",
    "..##########..",
    "####......####",
    "",
    ".#############",
    ".#............",
    ".#........###.",
    ".#..###...###.",
    ".#............",
    ".#############",
    "",
    "##############",
    "###..####..###",
    "###..####..###",
]


def runs(rows):
    for y, row in enumerate(rows):
        x = 0
        while x < len(row):
            n = len(row[x:]) - len(row[x:].lstrip("#"))
            if n:
                yield x, y, n
            x += n or 1


def svg(name, box, body, fill=BLACK, bg=None):
    x, y, w, h = box
    back = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    open(f"brand/{name}.svg", "w").write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" role="img"><title>Ace-in-art</title>{back}'
        f'<g fill="{fill}" fill-rule="evenodd">{body}</g></svg>\n')


def letters(text):
    """Each letter's two halves with its place in the line."""
    x, out = 0, []
    for ch in text:
        out.append((x, SITE[ch]))
        x += SITE[ch]["width"] + 10
    return out, x - 10


head = "".join(f'<path transform="translate({SHOVE[k]} {y})" d="{d}"/>' for k, (y, d) in HEAD.items())
small = '<path d="' + "".join(f"M{x} {y}h{n}v1h-{n}z" for x, y, n in runs(SMALL)) + '"/>'
line, WORD = letters("ACEINART")
word = '<g fill-rule="nonzero">' + "".join(f'<path transform="translate({x} 0)" d="{g["top"]}{g["bottom"]}"/>' for x, g in line) + "</g>"

HEAD_W, HEAD_H, WORD_H = 129, 136, 105
wide = head + f'<g transform="translate(165 20)">{word}</g>'
k = 2.6  # head size in the stacked lockup
stacked = f'<g transform="translate({(WORD - HEAD_W * k) / 2:.1f} 0) scale({k})">{head}</g><g transform="translate(0 {HEAD_H * k + 40:.1f})">{word}</g>'
STACK_H = round(HEAD_H * k + 40 + WORD_H)

for tone, fill in (("black", BLACK), ("white", WHITE), ("yellow", ACID)):
    svg(f"logo/head-{tone}", (0, 0, HEAD_W, HEAD_H), head, fill)
    svg(f"logo/word-{tone}", (0, 0, WORD, WORD_H), word, fill)
    svg(f"logo/wide-{tone}", (0, 0, WORD + 165, HEAD_H), wide, fill)
    svg(f"logo/stacked-{tone}", (0, 0, WORD, STACK_H), stacked, fill)
    svg(f"logo/small-{tone}", (0, 0, 14, 14), small, fill)
svg("logo/small-tile", (-1, -1, 16, 16), small, BLACK, ACID)
# The head sits inside the circle that social sites cut out.
svg("logo/avatar", (-60.5, -57, 250, 250), head, BLACK, ACID)

# --- Font ------------------------------------------------------------------

MORE = {
    ",": ([], ["..", "..", "..", "##", "##", "#."]),
    "'": (["##", "##", "#."], []),
    '"': (["##.##", "##.##", "#..#."], []),
    "-": ([], ["####", "####"]),
    "–": ([], ["######", "######"]),
    ":": (["..", "##", "##"], ["..", "..", "..", "##", "##"]),
    "/": (["....##", "....##", "...##."], ["..##..", "..##..", ".##...", "##....", "##...."]),
    "+": (["......", "..##..", "..##.."], ["######", "######", "..##..", "..##.."]),
    "#": ([".##.##.", "#######", ".##.##."], [".##.##.", "#######", ".##.##.", ".##.##."]),
    "@": (["########", "########", "##....##"], ["##.##.##", "##.#####", "##......", "########", "########"]),
    "&": (["#####..", "##.##..", "##.##.."], [".####..", "##.####", "##..##.", "#######", "####.##"]),
    "(": ([".###", "####", "##.."], ["##..", "##..", "##..", "####", ".###"]),
    ")": (["###.", "####", "..##"], ["..##", "..##", "..##", "####", "###."]),
    "₦": ([".######.", ".######.", ".##..##."], ["########", ".##..##.", "########", ".##..##.", ".##..##."]),
}
ALIAS = {"’": "'", "‘": "'", "“": '"', "”": '"'}
MARKS = {"grave": ["##..", ".##."], "acute": ["..##", ".##."]}
ACCENTED = {
    "À": "A grave", "Á": "A acute", "È": "E grave", "É": "E acute", "Ì": "I grave", "Í": "I acute",
    "Ò": "O grave", "Ó": "O acute", "Ù": "U grave", "Ú": "U acute",
    "Ẹ": "E dot", "Ị": "I dot", "Ọ": "O dot", "Ụ": "U dot", "Ṣ": "S dot", "Ṅ": "N over",
}
CELL, CAP, LOW = 100, 850, 500  # units per square, top of the letters, top of the lower half


def outline(cells):
    """Traces filled squares into clean clockwise contours."""
    edges = {}
    for x, y in cells:  # x, y is a square's top-left corner, y upwards
        for a, b, beside in (((0, 0), (1, 0), (0, 1)), ((1, 0), (1, -1), (1, 0)), ((1, -1), (0, -1), (0, -1)), ((0, -1), (0, 0), (-1, 0))):
            if (x + beside[0], y + beside[1]) not in cells:
                edges.setdefault((x + a[0], y + a[1]), []).append((x + b[0], y + b[1]))
    contours = []
    while edges:
        start = at = next(iter(edges))
        came, path = None, []
        while True:
            choices = edges[at]
            # Where two squares only touch at a corner, turn right so they stay separate shapes.
            to = min(choices, key=lambda p: 0 if came and (p[0] - at[0], p[1] - at[1]) == (came[1], -came[0]) else 1)
            choices.remove(to)
            if not choices:
                del edges[at]
            step = (to[0] - at[0], to[1] - at[1])
            if step != came:
                path.append(at)
            came, at = step, to
            if at == start:
                break
        if (path[1][0] - path[0][0]) * came[1] == 0 and (path[1][1] - path[0][1]) * came[0] == 0:
            path.pop(0)
        contours.append(path)
    return contours


def draw(parts):
    """parts: (rows, x, y) with y the top edge in font units."""
    pen = TTGlyphPen(None)
    for rows, x, y in parts:
        cells = {(c, -r) for r, row in enumerate(rows) for c, ch in enumerate(row) if ch == "#"}
        for contour in outline(cells):
            points = [(x + c * CELL, y + r * CELL) for c, r in contour]
            pen.moveTo(points[0])
            for p in points[1:]:
                pen.lineTo(p)
            pen.closePath()
    return pen.glyph()


grids = {**LETTERS, **MORE}
glyphs, widths, cmap = {}, {}, {}


def add(ch, slip=0):
    base, _, mark = ACCENTED.get(ch, ALIAS.get(ch, ch)).partition(" ")
    top, bottom = grids[base]
    wide = max(len(row) for row in [*top, *bottom])
    parts = [(top, -slip, CAP), (bottom, slip, LOW)]
    if mark == "dot":
        parts.append((["##"], (wide * CELL - 200) // 2 + slip, -50))
    elif mark == "over":
        parts.append((["##"], (wide * CELL - 200) // 2 - slip, CAP + 150))
    elif mark:
        parts.append((MARKS[mark], (wide * CELL - 400) // 2 - slip, CAP + 250))
    code = ord(ch.lower()) if slip else ord(ch)
    name = f"uni{code:04X}"
    glyphs[name], widths[name], cmap[code] = draw(parts), (wide + 1) * CELL, name


for ch in [*grids, *ALIAS, *ACCENTED]:
    add(ch)
    if ch.lower() != ch:
        add(ch, slip=50)  # small letters are the same letter, put back wrong
# Loose tone marks for letters that carry two, such as ọ́. They sit back over the letter before them.
for code, mark in ((0x300, "grave"), (0x301, "acute")):
    name = f"uni{code:04X}"
    glyphs[name], widths[name], cmap[code] = draw([(MARKS[mark], -600, CAP + 250)]), 0, name
glyphs[".notdef"], widths[".notdef"] = draw([(["######", "##..##", "##..##"], 0, CAP), (["##..##", "##..##", "##..##", "##..##", "######"], 0, LOW)]), 700
glyphs["space"], widths["space"] = draw([]), 400
cmap[0x20] = cmap[0xA0] = "space"

order = [".notdef", "space", *sorted(g for g in glyphs if g.startswith("uni"))]
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics({g: (widths[g], fb.font["glyf"][g].xMin if fb.font["glyf"][g].numberOfContours else 0) for g in order})
fb.setupHorizontalHeader(ascent=1120, descent=-250)
fb.setupNameTable({
    "copyright": "© 2026 Achilihu Chinedu Emmanuel", "familyName": "Aceinart Blocks", "styleName": "Regular",
    "uniqueFontIdentifier": "AceinartBlocks-0.9", "fullName": "Aceinart Blocks", "psName": "AceinartBlocks-Regular",
    "version": "Version 0.900", "designer": "Ace",
    "description": "Ace's sliced letters. Capitals sit straight; small letters are put back wrong.",
})
fb.setupOS2(sTypoAscender=1120, sTypoDescender=-250, sTypoLineGap=0, usWinAscent=1120, usWinDescent=250, sCapHeight=CAP, sxHeight=CAP, fsType=0)
fb.setupPost()
fb.save("brand/font/AceinartBlocks-Regular.ttf")
open("brand/font/letters.txt", "w").write("".join(map(chr, sorted(cmap))))  # every character the font has

# --- Patterns: each tile repeats without a seam ----------------------------

teeth = "".join(f'<path transform="translate({x} {y})" d="{HEAD["e"][1]}"/>' for x, y in ((0, 0), (60, 48), (-60, 48)))
svg("pattern/teeth", (0, 0, 120, 96), teeth, BLACK, ACID)
crown = "".join(f'<path transform="translate({x} {y})" d="{HEAD["a"][1]}"/>' for x, y in ((0, 4), (60, 52), (-60, 52)))
svg("pattern/crowns", (0, 0, 120, 96), crown, "#2A1668", "#8C82FF")


def eye(x, y, look):
    return f'<path d="M{x} {y}h44v7h-44zM{x + 4} {y + 12}h36v24h-36zM{x + 9} {y + 17}v14h26v-14z"/><path d="M{x + 16 + look} {y + 17}h11v14h-11z"/>'


svg("pattern/eyes", (0, 0, 144, 128), eye(12, 12, -7) + eye(84, 12, 8) + eye(48, 76, 0), "#2A1668", "#E6E2CB")

# --- Animated logos --------------------------------------------------------

PUPIL = "M88 20H98V30H88Z"
eyes = HEAD["c"][1].replace(PUPIL, "")
assert eyes != HEAD["c"][1]


def live_head(paper):
    """The head as moving slabs; the pupil is a window onto the paper colour, so it can look around."""
    window = ('<mask id="m" maskUnits="userSpaceOnUse" x="-10" y="-10" width="150" height="70"><path d="M-10-10H140V60H-10Z" fill="#fff"/>'
              f'<path class="pupil" d="{PUPIL}" fill="#000"/></mask>')
    return (f'<g class="head"><g class="crown"><path d="{HEAD["a"][1]}"/></g>'
            f'<g class="eyes"><g transform="translate({SHOVE["c"]} {HEAD["c"][0]})">{window}<path d="{eyes}" mask="url(#m)"/></g></g>'
            f'<g class="teeth"><path transform="translate(0 {HEAD["e"][0]})" d="{HEAD["e"][1]}"/></g></g>')


live_word = "".join(
    f'<g transform="translate({x} 0)" fill-rule="nonzero"><path class="up" style="animation-delay:{1.15 + i * 0.05:.2f}s" d="{g["top"]}"/>'
    f'<path class="down" style="animation-delay:{1.2 + i * 0.05:.2f}s" d="{g["bottom"]}"/></g>' for i, (x, g) in enumerate(line))

def reveal(home):
    """The head builds itself in the middle, then makes room for the word."""
    return REVEAL + f".head{{animation:home .6s 1.05s {SLAM} both}}@keyframes home{{from{{translate:{home}}}to{{translate:0}}}}"


SLAM = "cubic-bezier(.7,0,.1,1)"
REVEAL = f"""
.crown,.eyes,.teeth{{animation:1s {SLAM} both}}
.crown{{animation-name:crown}}.eyes{{animation-name:eyes;animation-delay:.12s}}.teeth{{animation-name:teeth;animation-delay:.24s}}
@keyframes crown{{0%{{translate:-1400px}}50%,70%{{translate:26px}}100%{{translate:0}}}}
@keyframes eyes{{0%{{translate:1400px}}50%,70%{{translate:-30px}}100%{{translate:0}}}}
@keyframes teeth{{0%{{translate:-1400px}}50%,70%{{translate:22px}}100%{{translate:0}}}}
.up,.down{{animation:.5s {SLAM} both}}
.up{{animation-name:up}}.down{{animation-name:down}}
@keyframes up{{from{{translate:1500px}}to{{translate:0}}}}
@keyframes down{{from{{translate:-1700px}}to{{translate:0}}}}
.pupil{{animation:look 1.5s 1.3s {SLAM} both}}
@keyframes look{{0%,100%{{translate:0}}15%,55%{{translate:-7px}}70%,85%{{translate:2px}}}}
"""
IDLE = f"""
.pupil{{animation:look 4s {SLAM} infinite}}
@keyframes look{{0%,12%,72%,100%{{translate:0}}18%,38%{{translate:-7px 0}}44%,60%{{translate:-3px 3px}}}}
.crown{{animation:crown 4s {SLAM} infinite}}
@keyframes crown{{0%,60%,82%,100%{{translate:0}}66%,76%{{translate:12px}}}}
.eyes{{animation:eyes 4s {SLAM} infinite}}
@keyframes eyes{{0%,62%,84%,100%{{translate:0}}68%,78%{{translate:-12px}}}}
.teeth{{animation:teeth 4s {SLAM} infinite}}
@keyframes teeth{{0%,64%,86%,100%{{translate:0}}70%,80%{{translate:12px}}}}
"""
STILL = "@media (prefers-reduced-motion:reduce){*{animation:none!important}}"


def movie(name, box, body, css, bg):
    x, y, w, h = box
    back = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    open(f"brand/motion/{name}.svg", "w").write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" role="img"><title>Ace-in-art</title><style>{css}{STILL}</style>{back}'
        f'<g fill="{BLACK}" fill-rule="evenodd">{body}</g></svg>\n')


def centred(w, h, ratio, fill):
    """A frame of the given ratio with the artwork taking up `fill` of its width."""
    fw = w / fill
    return (round((w - fw) / 2, 1), round((h - fw / ratio) / 2, 1), round(fw, 1), round(fw / ratio, 1))


wide_live = live_head(ACID) + f'<g transform="translate(165 20)">{live_word}</g>'
stack_live = (f'<g transform="translate({(WORD - HEAD_W * k) / 2:.1f} 0) scale({k})">{live_head(ACID)}</g>'
              f'<g transform="translate(0 {HEAD_H * k + 40:.1f})">{live_word}</g>')
WIDE_HOME = f"{(WORD + 165 - HEAD_W) / 2:.0f}px"
STACK_HOME = f"0 {(STACK_H - HEAD_H * k) / 2 / k:.0f}px"  # in the head's own, scaled units
movie("reveal-wide", centred(WORD + 165, HEAD_H, 16 / 9, 0.72), wide_live, reveal(WIDE_HOME), ACID)
movie("reveal-square", centred(WORD, STACK_H, 1, 0.66), stack_live, reveal(STACK_HOME), ACID)
movie("reveal-tall", centred(WORD, STACK_H, 9 / 16, 0.78), stack_live, reveal(STACK_HOME), ACID)
movie("reveal-clear", centred(WORD + 165, HEAD_H, 16 / 9, 0.72), wide_live, reveal(WIDE_HOME), None)
movie("head-idle", (-60.5, -57, 250, 250), live_head(ACID), IDLE, ACID)
print(len(order), "glyphs; lockups", WORD + 165, "x", HEAD_H, "and", WORD, "x", STACK_H)

"""Cuts Ace's works into three aligned strips (top, eyes, mouth) for the opening screen.

Each face is scaled so its eye line sits mid-canvas. The sides are mirrored outwards so a
strip can fill any screen width. Run from the repo root: python3 scripts/cut-faces.py
"""
from PIL import Image, ImageOps

W, H, STRIP = 3200, 1080, 360
works = "public/works/"
four = Image.open(works + "four-colour-portrait.jpg")
pw, ph = four.width // 2, four.height // 2
inset = 22  # white border between the four panels


def panel(col, row):
    return four.crop((col * pw + inset, row * ph + inset, (col + 1) * pw - inset, (row + 1) * ph - inset))


# name: (image, face centre x, eye line y, scale, strips it can fill)
faces = {
    "yellow": (Image.open(works + "yellow-portrait.jpg"), 478, 1204, 0.88, "012"),
    "swirl": (Image.open(works + "blue-wall-portrait.jpg"), 420, 775, 1.3, "012"),
    "block": (Image.open(works + "notebook-block-face.jpg"), 500, 850, 0.68, "012"),
    "crown": (Image.open(works + "notebook-crowned-form.jpg"), 690, 760, 0.76, "012"),
    "spike": (Image.open(works + "notebook-spiked-head.jpg"), 630, 940, 1.15, "01"),
    "green": (panel(0, 0), 480, 290, 0.86, "1"),
    "red": (panel(0, 1), 480, 290, 0.86, "1"),
    "purple": (panel(1, 1), 480, 290, 0.86, "1"),
}

for name, (im, cx, ey, scale, strips) in faces.items():
    im = im.convert("RGB")
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    x0, y0 = W // 2 - round(cx * scale), H // 2 - round(ey * scale)
    canvas = Image.new("RGB", (W, H))
    flipped = ImageOps.mirror(im)
    for n in range(-6, 7):
        canvas.paste(flipped if n % 2 else im, (x0 + n * im.width, y0))
    for s in map(int, strips):
        canvas.crop((0, s * STRIP, W, (s + 1) * STRIP)).save(f"public/faces/{name}-{s}.jpg", quality=86)

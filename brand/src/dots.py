"""Turns strips of Ace's works into square-dot vector drawings, so small photos stay sharp on a poster.

Run from the repo root: python3 brand/src/dots.py
"""
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter, ImageOps

COLUMNS, ROWS = 156, 45
OUT = Path("brand/in-use/dots")
OUT.mkdir(parents=True, exist_ok=True)

# name: (work, left, top, width, whether it is a pen drawing on lit paper)
strips = {
    "hair": ("notebook-block-face", 0, 170, 1060, True),
    "eyes": ("yellow-portrait", 78, 1086, 800, False),
    "mouth": ("notebook-block-face", 0, 868, 1060, True),
}

for name, (work, left, top, width, drawing) in strips.items():
    image = Image.open(f"public/works/{work}.jpg").convert("L")
    image = image.crop((left, top, left + width, top + round(width * ROWS / COLUMNS)))
    if drawing:  # even out the shadow on the page, leaving only ink
        paper = image.filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.GaussianBlur(30))
        image = ImageChops.subtract(image, paper, offset=255)
    image = ImageOps.autocontrast(image.resize((COLUMNS, ROWS), Image.LANCZOS), cutoff=(4, 30 if drawing else 4))
    path = ""
    for y in range(ROWS):
        for x in range(COLUMNS):
            side = round((1 - image.getpixel((x, y)) / 255) ** 0.5, 2)
            if side > 0.22:
                path += f"M{x + (1 - side) / 2:.2f} {y + (1 - side) / 2:.2f}h{side}v{side}h-{side}z"
    (OUT / f"{name}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {COLUMNS} {ROWS}"><path fill="#0B0B0D" d="{path}"/></svg>\n')

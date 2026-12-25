# Ace-in-art brand files

**Status:** version 1.0, the whole brand package, approved on 25 December 2026.

**Send Ace the `for-ace/` folder** (or `ace-in-art-for-ace.zip`, the same thing in one file). Everything else here is source material.

| Folder | What is in it |
|---|---|
| `for-ace/` | Brand guide, template maker, sorted logo pack and ready pieces. Made by the scripts: `3 Logo pack` and `4 Ready to use` are deleted and rebuilt each time, so keep nothing else in them |
| `logo/`, `font/`, `pattern/`, `motion/` | The master files that the pack is copied from |
| `in-use/` | Every approved post and print piece, including the ones that show people |
| `src/` | The scripts that make all of this |

The older `ace-in-art-*.svg` files and `logo-sheet.png` come from `scripts/build-logo.py`, the source of every shape. The two `*-review.pdf` files are the earlier review rounds; the guide replaces them.

## Rebuild

Run from the repo root. Needs Python with fontTools and Pillow, Node, Chrome and ffmpeg. The body font, Bricolage Grotesque (SIL Open Font License), sits in `brand/src/body-font`.

```bash
python3 brand/src/build_brand.py && node brand/src/export.mjs        # masters
python3 brand/src/dots.py && node brand/src/in-use.mjs               # posts and print pieces
python3 brand/src/pack.py                                            # logo pack
node brand/src/template-maker.mjs && node brand/src/guide.mjs        # templates, then the guide that shows them
cd brand && rm -f ace-in-art-for-ace.zip && zip -rqX ace-in-art-for-ace.zip for-ace -x '*.DS_Store'
```

## Still open

- Who may use the font. The file names Achilihu Chinedu Emmanuel as owner.
- Nothing has been test printed. Violet dulls badly in ordinary ink.
- Logo pack Print files are CMYK. The template maker and `in-use/print` files are RGB, so the printer converts them.
- Everyone in a photo needs to agree before it is used. `4 Ready to use` holds only pieces without people.
- Blue wall stays out of brand pieces (bat emblem), and so does the headscarf crop (cannabis leaf print). Neon van shows a university name.
- The template maker is tested in Chrome only.
- Nobody has searched for similar registered trademarks.

import logo from "@/lib/logo.json";

const glyphs: Record<string, { width: number; top: string; bottom: string }> = logo.glyphs;

/** How tall a block letter is, including the legs that hang below the line. */
export const LETTER_HEIGHT = 105;

/** A title in letters the block alphabet can draw. Accents come off, because their letters would vanish. */
export function toBlockText(text: string) {
  return text.normalize("NFD").toUpperCase().replace(/[^A-Z0-9!?. ]/g, "").trim();
}

/** Where each block letter sits along a line. */
export function setLetters(text: string) {
  let x = 0;
  const letters = [...text].map((ch) => {
    const glyph = glyphs[ch];
    const at = x;
    x += glyph ? glyph.width + 10 : 30;
    return { at, glyph };
  });
  return { letters, width: x - 10 };
}

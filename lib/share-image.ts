import sharp from "sharp";
import { LETTER_HEIGHT, setLetters } from "@/lib/letters";
import logo from "@/lib/logo.json";

/** The picture chat apps and social sites show for a link. JPEG, because WhatsApp skips heavy files. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const PANEL = 620;
const EDGE = 48;

/** Block letters stacked one word to a line, filling a box together. */
function stackWords(text: string, x: number, y: number, width: number, height: number) {
  const lines = text.split(" ").filter(Boolean).map(setLetters);
  const gap = 18;
  const room = height - gap * (lines.length - 1);
  const widest = Math.max(...lines.map((line) => line.width));
  const scale = Math.min(width / widest, room / (lines.length * LETTER_HEIGHT));
  return lines
    .map(({ letters }, i) => {
      const top = y + i * (LETTER_HEIGHT * scale + gap);
      const shapes = letters.map(({ at, glyph }) => glyph && `<path transform="translate(${at} 0)" d="${glyph.top}${glyph.bottom}"/>`).join("");
      return `<g transform="translate(${x} ${top}) scale(${scale})">${shapes}</g>`;
    })
    .join("");
}

/** A flat panel with the head and a title, beside the whole picture. */
export async function shareImage({ title, paper, ink, picture }: { title: string; paper: string; ink: string; picture: Buffer }) {
  const head = logo.head.map(({ x, y, d }) => `<path transform="translate(${x} ${y})" d="${d}"/>`).join("");
  const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${PANEL}" height="${size.height}">
    <rect width="100%" height="100%" fill="${paper}"/>
    <g fill="${ink}">
      <g transform="translate(${EDGE} ${EDGE}) scale(1.25)" fill-rule="evenodd">${head}</g>
      ${stackWords(title, EDGE, 268, PANEL - EDGE * 2, size.height - 268 - EDGE)}
    </g>
  </svg>`;
  const right = await sharp(picture).rotate().resize(size.width - PANEL, size.height, { fit: "contain", position: "right", background: paper }).toBuffer();
  const image = await sharp({ create: { ...size, channels: 3, background: paper } })
    .composite([{ input: Buffer.from(panel), left: 0, top: 0 }, { input: right, left: PANEL, top: 0 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(image), { headers: { "Content-Type": contentType } });
}

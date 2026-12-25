import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { shareImage } from "@/lib/share-image";

export { contentType, size } from "@/lib/share-image";
export const alt = "Ace-in-art, in sliced block letters, beside a face put together from three of Ace's notebook drawings.";

/** The site's own share picture: a wrong face made from three drawings. */
export default async function Image() {
  const strips = await Promise.all(["crown-0", "block-1", "crown-2"].map((name) => readFile(join(process.cwd(), "public/faces", `${name}.jpg`))));
  const cut = await Promise.all(strips.map((strip) => sharp(strip).resize(580, 210, { fit: "cover" }).toBuffer()));
  const picture = await sharp({ create: { width: 580, height: 630, channels: 3, background: "#E6E2CB" } })
    .composite(cut.map((input, i) => ({ input, left: 0, top: i * 210 })))
    .png()
    .toBuffer();
  return shareImage({ title: "ACEINART", paper: "#FFE600", ink: "#0B0B0D", picture });
}

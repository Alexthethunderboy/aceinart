// Makes every size of the built-in pictures that lib/picture-loader.ts asks for.
// Run from the repo root after adding or changing one: node scripts/size-pictures.mjs
import { mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import sharp from "sharp";

const { widths } = JSON.parse(readFileSync("lib/picture-sizes.json", "utf8"));
rmSync("public/sized", { recursive: true, force: true });
mkdirSync("public/sized");

for (const [folder, quality] of [["works", 88], ["faces", 75]]) {
  for (const file of readdirSync(`public/${folder}`).filter((name) => name.endsWith(".jpg"))) {
    for (const width of widths) {
      await sharp(`public/${folder}/${file}`)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toFile(`public/sized/${file.replace(".jpg", "")}-${width}.webp`);
    }
  }
}

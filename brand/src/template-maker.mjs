// Packs template-maker.html into one offline file for Ace, with the fonts and sample works inside it,
// and draws the see-through frames for phone apps. Run from the repo root: node brand/src/template-maker.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { file, openChrome } from "./chrome.mjs";

const OUT = "brand/for-ace/2 Templates";
mkdirSync(`${OUT}/Phone frames`, { recursive: true });
const inline = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;

// Bricolage Grotesque comes in three parts. Each covers its own letters.
const part = (name) => `brand/src/body-font/${name}.woff2`;
const fonts = [
  ["latin-ext", "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0"],
  ["vietnamese", "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB"],
  ["latin", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212"],
].map(([name, range]) => `@font-face{font-family:Bricolage;font-weight:200 800;src:url(${inline(part(name), "font/woff2")});unicode-range:${range}}`);
fonts.push(`@font-face{font-family:Blocks;src:url(${inline("brand/font/AceinartBlocks-Regular.ttf", "font/ttf")})}`);

const samples = { block: "notebook-block-face", spike: "notebook-spiked-head", crown: "notebook-crowned-form" };
const small = readFileSync("brand/logo/small-black.svg", "utf8").match(/ d="([^"]+)"/)[1];
const letters = readFileSync("brand/font/letters.txt", "utf8");
const fill = {
  "/*FONTS*/": fonts.join("\n"),
  "/*SAMPLES*/": Object.entries(samples).map(([name, work]) => `${name}: "${inline(`public/works/${work}.jpg`, "image/jpeg")}"`).join(", "),
  "/*SMALL*/": small,
  "/*LETTERS*/": letters.replace(/["\\]/g, "\\$&"),
};
let html = readFileSync("brand/src/template-maker.html", "utf8");
for (const [mark, value] of Object.entries(fill)) html = html.replace(mark, () => value);
writeFileSync(`${OUT}/Template maker.html`, html);

const chrome = await openChrome();
await chrome.show(file(`${OUT}/Template maker.html`), 1440, 900);
await chrome.run("ready.then(() => 1)");
for (const [name, id, page] of [["wrong-face-frame", "wrong-face", 0], ["one-line-frame", "one-line", 0], ["story-band", "new-work", 3]]) {
  const data = await chrome.run(`(() => { const t = TEMPLATES.find((t) => t.id === "${id}"), c = document.createElement("canvas"); render(c, t, t.pages[${page}], 1, { hole: true }); return c.toDataURL("image/png"); })()`);
  writeFileSync(`${OUT}/Phone frames/${name}.png`, Buffer.from(data.split(",")[1], "base64"));
}
chrome.close();

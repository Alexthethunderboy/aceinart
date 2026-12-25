// Prints guide.html to the brand guide PDF, then gathers everything Ace needs in brand/for-ace.
// Run from the repo root after pack.py and template-maker.mjs: node brand/src/guide.mjs
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { bodyFont, file, freeze, openChrome, wait } from "./chrome.mjs";

const OUT = "brand/for-ace";
const chrome = await openChrome();
const png = async () => `data:image/png;base64,${(await chrome.picture()).toString("base64")}`;

const stills = [];
for (const ms of [420, 640, 1000, 1300, 1500, 1650, 2050, 4000]) {
  await chrome.show(file("brand/motion/reveal-wide.svg"), 960, 540);
  await chrome.run(freeze(ms));
  stills.push(await png());
}
// The guide shows what the template maker really makes.
await chrome.show(file(`${OUT}/2 Templates/Template maker.html`), 1440, 960);
await chrome.run("ready.then(() => 1)");
await chrome.run(`open(TEMPLATES.find((t) => t.id === "wrong-face"))`);
await wait(200);
const screen = await png();
const made = await chrome.run(`Object.fromEntries(TEMPLATES.flatMap((t) => t.pages.flatMap((page, i) => {
  if (!page.size) return [];
  const canvas = document.createElement("canvas");
  render(canvas, t, page, 0.8);
  return [["TEMPLATE:" + t.id + ":" + i, canvas.toDataURL("image/jpeg", 0.92)]];
})))`);

await chrome.show(file("brand/src/guide.html"), 1600, 900);
await chrome.run(bodyFont());
await chrome.run(`(async () => {
  const made = ${JSON.stringify({ ...made, SCREEN: screen })};
  for (const img of document.images) img.src = made[img.getAttribute("src")] ?? img.src;
  document.querySelector("#frames").innerHTML = ${JSON.stringify(stills)}.map((src) => '<img alt="" style="width:100%;outline:3px solid" src="' + src + '">').join("");
  await Promise.all([...document.images].map((img) => img.decode()));
})()`);
await wait(500);
const pages = await chrome.run("document.querySelectorAll('section').length");
const tooTall = await chrome.run(`[...document.querySelectorAll("section")].flatMap((s, i) => (s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1 ? [i + 1] : []))`);
const { data } = await chrome.send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, generateTaggedPDF: true, generateDocumentOutline: true });
writeFileSync(`${OUT}/1 Brand guide.pdf`, Buffer.from(data, "base64"));
chrome.close();

// Finished pieces that show no faces, so they need nobody's permission.
const ready = `${OUT}/4 Ready to use`;
rmSync(ready, { recursive: true, force: true }); // only ever holds copies made here
for (const [folder, names] of Object.entries({
  posts: ["post-new-work-1.png", "post-notebook.png", "post-ask.png", "story-ask.png"],
  print: ["card-1-crown.pdf", "card-2-eyes.pdf", "card-3-teeth.pdf", "stickers.pdf", "stickers-cut-lines.pdf",
    ...["front", "back"].flatMap((side) => ["black", "yellow"].flatMap((ink) => [`shirt-${side}-${ink}.pdf`, `shirt-${side}-${ink}.png`]))],
})) {
  const to = `${ready}/${folder === "posts" ? "Posts" : "Print"}`;
  mkdirSync(to, { recursive: true });
  for (const name of names) copyFileSync(`brand/in-use/${folder}/${name}`, `${to}/aceinart-${name}`);
}
writeFileSync(`${OUT}/Start here.txt`, `ACE-IN-ART

1 Brand guide      How it all works. Page 2 is the short version.
2 Templates        Open "Template maker" in Chrome on a computer. It works offline.
                   On a phone, lay the "Phone frames" over your photos.
3 Logo pack        Sorted by shape, then by Screen, Print and Edit.
                   "Which file" tells you which one to pick.
4 Ready to use     Posts you can put up today, and print files for cards,
                   stickers and shirts.

Three things first:
- Ask everyone in a photo before you post or print it.
- Get one printed proof before a big order.
- Keep the font to yourself until you decide who may use it.
`);
console.log(pages, "pages");
if (tooTall.length) { console.error("Overflowing pages:", tooTall); process.exitCode = 1; }

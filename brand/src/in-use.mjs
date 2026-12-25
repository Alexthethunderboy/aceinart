// Exports every piece in in-use.html. Run from the repo root: node brand/src/in-use.mjs
// Posts become PNG at phone size. Print pieces become PDF with 3 mm of bleed, plus a trimmed PNG preview.
import { mkdirSync, writeFileSync } from "node:fs";
import { bodyFont, file, openChrome, wait } from "./chrome.mjs";

const OUT = "brand/in-use";
for (const folder of ["posts", "print", "preview"]) mkdirSync(`${OUT}/${folder}`, { recursive: true });

const chrome = await openChrome();
await chrome.show(file("brand/src/in-use.html"), 1080, 1350);
await chrome.run(bodyFont());
await chrome.run("Promise.all([...document.images].map((image) => image.decode())).then(() => document.fonts.load('10px Blocks')).then(() => 1)");
const pieces = await chrome.run("[...document.querySelectorAll('section')].map((s) => ({ id: s.id, mm: s.dataset.mm?.split(' ').map(Number) }))");

const shoot = async (path, width, height, scale = 1, clip = undefined) => {
  await chrome.send("Emulation.setDeviceMetricsOverride", { width: Math.ceil(width), height: Math.ceil(height), deviceScaleFactor: scale, mobile: false });
  const { data } = await chrome.send("Page.captureScreenshot", { format: "png", clip: clip && { ...clip, scale: 1 } });
  writeFileSync(path, Buffer.from(data, "base64"));
};
const print = async (path, [width, height], pageRanges = "1") => {
  const { data } = await chrome.send("Page.printToPDF", { printBackground: true, paperWidth: width / 25.4, paperHeight: height / 25.4, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, pageRanges });
  writeFileSync(path, Buffer.from(data, "base64"));
};
const px = (mm) => (mm * 96) / 25.4;

for (const { id, mm } of pieces) {
  await chrome.run(`show("${id}")`);
  if (!mm) {
    await shoot(`${OUT}/posts/${id}.png`, 1080, id.startsWith("story") ? 1920 : 1350);
    continue;
  }
  if (id.startsWith("shirt")) {
    await chrome.clear();
    for (const ink of ["black", "yellow"]) {
      await chrome.run(`document.getElementById("${id}").style.color = "var(--${ink === "black" ? "black" : "acid"})"`);
      await print(`${OUT}/print/${id}-${ink}.pdf`, mm);
      await shoot(`${OUT}/print/${id}-${ink}.png`, px(mm[0]), px(mm[1]), 300 / 96);
    }
    await chrome.send("Emulation.setDefaultBackgroundColorOverride", {});
    continue;
  }
  await print(`${OUT}/print/${id}.pdf`, mm);
  const [width, height] = mm.map(px);
  await shoot(`${OUT}/preview/${id}.png`, width, height, 1400 / Math.max(width, height), { x: px(3), y: px(3), width: width - px(6), height: height - px(6) });
  if (id === "stickers") {
    // The same sheet with only the cut lines, for the machine that cuts them.
    await chrome.run(`document.querySelectorAll("#stickers, #stickers [data-die]").forEach((box) => { box.style.background = "none"; }); document.querySelectorAll("[data-die]").forEach((box) => { box.innerHTML = ""; box.style.outline = "0.25mm solid #f0f"; })`);
    await print(`${OUT}/print/stickers-cut-lines.pdf`, mm);
  }
}
// The review document, made from the files above.
await chrome.show(file("brand/src/in-use-review.html"), 1600, 900);
await chrome.run(bodyFont());
await chrome.run("Promise.all([...document.images].map((image) => image.decode())).then(() => 1)");
await wait(500);
const tooTall = await chrome.run("[...document.querySelectorAll('section')].flatMap((s, i) => (s.scrollHeight > s.clientHeight + 1 ? [i + 1] : []))");
if (tooTall.length) console.warn("Overflowing pages:", tooTall);
await print("brand/ace-in-art-in-use-review.pdf", [(1600 * 25.4) / 96, (900 * 25.4) / 96], "");
chrome.close();

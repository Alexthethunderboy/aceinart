// Prints review.html to PDF. Run from the repo root once the site has run at least once: node brand/src/review.mjs
import { writeFileSync } from "node:fs";
import { bodyFont, file, freeze, openChrome, wait } from "./chrome.mjs";

const chrome = await openChrome();
const stills = [];
for (const ms of [420, 640, 1000, 1300, 1500, 1650, 2050, 4000]) {
  await chrome.show(file("brand/motion/reveal-wide.svg"), 960, 540);
  await chrome.run(freeze(ms));
  stills.push(`data:image/png;base64,${(await chrome.picture()).toString("base64")}`);
}
await chrome.show(file("brand/src/review.html"), 1600, 900);
await chrome.run(bodyFont());
await chrome.run(`(async () => {
  document.querySelector("#frames").innerHTML = ${JSON.stringify(stills)}.map((src) => '<img alt="" style="width:100%;outline:3px solid" src="' + src + '">').join("");
  await Promise.all([...document.images].map((img) => img.decode()));
})()`);
await wait(500);
const tooTall = await chrome.run(`[...document.querySelectorAll("section")].flatMap((s, i) => (s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1 ? [i + 1] : []))`);
if (tooTall.length) console.warn("Overflowing pages:", tooTall);
const { data } = await chrome.send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true });
writeFileSync("brand/ace-in-art-brand-review.pdf", Buffer.from(data, "base64"));
chrome.close();

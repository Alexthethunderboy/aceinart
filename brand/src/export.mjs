// Turns the SVG logos into PNG, and the animated ones into video. Needs Chrome and ffmpeg.
// Run from the repo root after build_brand.py: node brand/src/export.mjs
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { freeze, openChrome } from "./chrome.mjs";

const file = (path) => pathToFileURL(resolve("brand", path)).href;
const chrome = await openChrome();
await chrome.clear();

mkdirSync("brand/logo/png", { recursive: true });
const pictures = [
  ...["black", "white", "yellow"].flatMap((tone) => [[`head-${tone}`, 1290, 1360], [`word-${tone}`, 2040, 420], [`wide-${tone}`, 2700, 544], [`stacked-${tone}`, 2040, 1996]]),
  ...["black", "white", "yellow"].map((tone) => [`small-${tone}`, 560, 560]),
  ["avatar", 1000, 1000],
  ...[16, 32, 180, 512].map((size) => ["small-tile", size, size]),
];
for (const [name, width, height] of pictures) {
  await chrome.show(file(`logo/${name}.svg`), width, height);
  writeFileSync(`brand/logo/png/${name}${name === "small-tile" ? `-${width}` : ""}.png`, await chrome.picture());
}

// Each pattern as one repeating tile. Every tile's proportions fit whole pixels at this scale.
mkdirSync("brand/pattern/png", { recursive: true });
for (const [name, width, height] of [["teeth", 960, 768], ["crowns", 960, 768], ["eyes", 1152, 1024]]) {
  await chrome.show(file(`pattern/${name}.svg`), width, height);
  writeFileSync(`brand/pattern/png/${name}.png`, await chrome.picture());
}

const FPS = 30;
const h264 = ["-c:v", "libx264", "-crf", "14", "-preset", "slow", "-pix_fmt", "yuv420p", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart"];
const movies = [
  ["reveal-wide", 1920, 1080, 4, "mp4", h264],
  ["reveal-square", 1080, 1080, 4, "mp4", h264],
  ["reveal-tall", 1080, 1920, 4, "mp4", h264],
  ["head-idle", 1080, 1080, 4, "mp4", h264],
  // ProRes keeps the see-through background, for laying over other footage.
  ["reveal-clear", 1920, 1080, 4, "mov", ["-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le"]],
  ["head-idle", 480, 480, 4, "gif", ["-vf", "fps=25,split[a][b];[a]palettegen=max_colors=16[p];[b][p]paletteuse=dither=none"]],
];
for (const [name, width, height, seconds, ending, options] of movies) {
  const out = `brand/motion/${name}.${ending}`;
  const ffmpeg = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", ...options, out], { stdio: ["pipe", "inherit", "inherit"] });
  const finished = once(ffmpeg, "close");
  await chrome.show(file(`motion/${name}.svg`), width, height);
  for (let i = 0; i < seconds * FPS; i++) {
    await chrome.run(freeze((i * 1000) / FPS));
    if (!ffmpeg.stdin.write(await chrome.picture())) await once(ffmpeg.stdin, "drain");
  }
  ffmpeg.stdin.end();
  const [code] = await finished;
  if (code) throw new Error(`ffmpeg failed on ${out}`);
  console.log(out);
}
chrome.close();

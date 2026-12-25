// A minimal driver for the installed Chrome, used to turn SVG and HTML into pictures, video frames and PDF.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const wait = (ms) => new Promise((done) => setTimeout(done, ms));

export async function openChrome(port = 9340) {
  const app = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const profile = mkdtempSync(join(tmpdir(), "brand-"));
  const chrome = spawn(app, ["--headless", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
  let page;
  for (let i = 0; i < 40 && !page; i++) {
    await wait(250);
    page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((tabs) => tabs.find((t) => t.type === "page")).catch(() => undefined);
  }
  if (!page) throw new Error("Chrome did not start");
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((done) => (socket.onopen = done));
  let id = 0;
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!waiting.has(message.id)) return;
    const { done, fail } = waiting.get(message.id);
    waiting.delete(message.id);
    if (message.error) fail(new Error(message.error.message));
    else done(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      waiting.set(++id, { done, fail });
      socket.send(JSON.stringify({ id, method, params }));
    });
  await send("Page.enable");
  return {
    send,
    async show(url, width, height) {
      await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      await send("Page.navigate", { url });
      await wait(500);
      await this.run("document.fonts.ready.then(() => 1)");
    },
    run: async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value,
    clear: () => send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } }),
    picture: async () => Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64"),
    close: () => chrome.kill(),
  };
}

export const file = (path) => pathToFileURL(resolve(path)).href;

/** Loads Bricolage Grotesque from the copy kept beside these scripts. */
export function bodyFont() {
  return `new FontFace("Bricolage", "url(${file("brand/src/body-font/latin.woff2")})", { weight: "200 800" }).load().then((font) => document.fonts.add(font)).then(() => 1)`;
}

/** Holds every animation on the page at one moment, in milliseconds. */
export const freeze = (ms) => `document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ${ms}; }); new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))`;

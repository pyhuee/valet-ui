import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const html = path.join(dir, "mobile-settings.html");
const out = path.join(dir, "mobile-settings-redesign.jpg");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1280, height: 980 },
  deviceScaleFactor: 2,
});
await page.goto("file://" + html, { waitUntil: "networkidle" });
// wait for webfonts
await page.evaluate(async () => {
  if (document.fonts?.ready) await document.fonts.ready;
});
await page.waitForTimeout(400);
const board = page.locator(".board");
await board.screenshot({
  path: out,
  type: "jpeg",
  quality: 92,
});
await browser.close();
console.log(out);

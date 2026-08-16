import { chromium } from "playwright";
const browser = await chromium.launch({ args: ["--no-sandbox"] });

async function shot(viewport, name, clickSheet2 = false) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
  if (clickSheet2) {
    await page.getByRole("button", { name: /Sheet 2/ }).click();
    await page.waitForTimeout(400);
  }
  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  await page.screenshot({ path: name, fullPage: true });
  await page.close();
  return { name, errors, overflow };
}

const r1 = await shot({ width: 1440, height: 900 }, "/workspace/screenshots/sheet2-desktop.png", true);
const r2 = await shot({ width: 390, height: 844 }, "/workspace/screenshots/mobile-sheet1.png", false);
const r3 = await shot({ width: 390, height: 844 }, "/workspace/screenshots/mobile-sheet2.png", true);
console.log(JSON.stringify({ r1, r2, r3 }, null, 2));
await browser.close();

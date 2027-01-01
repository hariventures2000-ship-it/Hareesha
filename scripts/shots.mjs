// Visual check: node scripts/shots.mjs <outDir> <theme> <width> <height> <path[@scrollFraction|@sSTORY]>...
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const [out, theme, w, h, ...targets] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const base = process.env.BASE || "http://localhost:3000";
const b = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, colorScheme: theme, hasTouch: +w < 700, isMobile: +w < 700, reducedMotion: process.env.REDUCED ? "reduce" : "no-preference" });
await Promise.all(Object.entries(Object.groupBy(targets, (t) => t.split("@")[0])).map(async ([path, list]) => {
  const p = await ctx.newPage();
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log(path, m.type(), m.text().slice(0, 300)));
  p.on("pageerror", (e) => console.log(path, "PAGEERROR", e.message.slice(0, 300)));
  await p.goto(base + path, { waitUntil: "load", timeout: 50000 });
  await p.waitForTimeout(1500);
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (over > 0) console.log(path, "HORIZONTAL OVERFLOW", over);
  for (const t of list) {
    const at = t.split("@")[1] ?? "0";
    await p.evaluate((at) => {
      if (at.startsWith("s")) { const el = document.querySelector('[aria-labelledby="story-title"]'); const r = el.getBoundingClientRect(); scrollTo(0, scrollY + r.top + (r.height - innerHeight) * (+at.slice(1)) / 7.7); }
      else if (at.startsWith("#")) { const el = document.querySelector(at) ?? document.querySelector(`[aria-labelledby="${at.slice(1)}"]`); scrollTo(0, scrollY + el.getBoundingClientRect().top); }
      else scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * +at);
    }, at);
    await p.waitForTimeout(1700);
    await p.screenshot({ path: `${out}/${(path.replace(/\W+/g, "_") + "-" + at).replace("#", "")}.png` });
  }
}));
await b.close();

// WCAG A/AA scan in both themes: node scripts/a11y.mjs
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
const base = process.env.BASE || "http://localhost:3000";
const axe = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const paths = ["/", "/about", "/services", "/services/ecommerce", "/work", "/work/nadi", "/process", "/insights", "/insights/designing-forms-people-finish", "/contact", "/contact?mode=brief", "/privacy"];
setTimeout(() => { console.log("DEADLINE reached"); process.exit(1); }, 75_000).unref();
const b = await chromium.launch({ channel: "chrome" }); let bad = 0;
await Promise.all(["light", "dark"].map(async (theme) => {
  const ctx = await b.newContext({ colorScheme: theme, reducedMotion: "reduce", bypassCSP: true, viewport: { width: 1366, height: 820 } });
  const p = await ctx.newPage();
  for (const path of paths) {
    await p.goto(base + path, { waitUntil: "load" }); await p.waitForTimeout(path === "/" ? 2500 : 500); /* let the demo finish fading in */ await p.evaluate(axe);
    const v = await p.evaluate(async () => (await window.axe.run({ exclude: [[".mock"]] }, /* product pictures exposed as labelled images */ { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] })).violations.map((x) => `${x.id} (${x.nodes.length}) ${x.nodes.slice(0, 3).map((n) => `${n.target} ${(n.any[0] ?? n.all[0] ?? n.none[0])?.message ?? ""}`).join(" ;; ").slice(0, 420)}`));
    if (v.length) { bad++; console.log(theme, path, "\n  " + v.join("\n  ")); }
  }
}));
await b.close(); console.log(bad ? `${bad} page scans with violations` : `No violations in ${paths.length * 2} page scans`); process.exit(bad ? 1 : 0);

// Contact sheet: node scripts/sheet.mjs <dir> <columns> <out.png>
import { chromium } from "playwright-core";
import { readdirSync, readFileSync } from "node:fs";
const [dir, cols, out] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".png"));
const b = await chromium.launch({ channel: "chrome" }); const p = await b.newPage({ viewport: { width: 1800, height: 900 } });
await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;background:#888;font:12px sans-serif">${files.map((f) => `<div>${f}<img style="width:100%;display:block" src="data:image/png;base64,${readFileSync(`${dir}/${f}`).toString("base64")}"></div>`).join("")}`);
await p.screenshot({ path: out, fullPage: true }); await b.close();

// Functional checks against a running site: node scripts/e2e.mjs   (BASE=http://localhost:3100 to change the address)
import { chromium } from "playwright-core";
const base = process.env.BASE || "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome" });
const pending = new Set();
setTimeout(() => { console.log("DEADLINE, still running:", [...pending]); process.exit(1); }, 60_000).unref();
const results = []; const noise = [];
const ok = (c, m) => { if (!c) throw new Error(m); };
async function test(name, fn, opts = {}) {
  pending.add(name);
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 820 }, acceptDownloads: true, ...opts });
  const p = await ctx.newPage(); p.setDefaultTimeout(12000);
  p.on("console", (m) => m.type() === "error" && !/status of (4|5)\d\d/.test(m.text()) && noise.push(`${name}: ${m.text().slice(0, 200)}`));
  p.on("pageerror", (e) => noise.push(`${name}: PAGEERROR ${e.message.slice(0, 200)}`));
  try { await fn(p, ctx); results.push([true, name]); } catch (e) { results.push([false, name, e.message.split("\n").slice(0, 4).join(" | ")]); }
  await ctx.close(); pending.delete(name);
  const [pass, , e] = results.find((r) => r[1] === name); console.log(pass ? "PASS" : "FAIL", name, e ? `\n     ${e}` : "");
}
const pick = (p, n) => p.getByRole("radio", { name: n, exact: true }).check({ force: true });
const routes = [...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const suite = [
  test("every sitemap route: 200, one h1, metadata, no overflow on phone", async (p) => {
    ok(routes.length >= 28, `only ${routes.length} routes`);
    for (const r of routes) {
      const res = await p.goto(base + r, { waitUntil: "domcontentloaded" }); ok(res.status() === 200, `${r} ${res.status()}`);
      const d = await p.evaluate(() => ({ h1: document.querySelectorAll("h1").length, t: document.title, desc: document.querySelector('meta[name=description]')?.content, can: document.querySelector("link[rel=canonical]")?.href, og: document.querySelector('meta[property="og:image"]')?.content, over: document.documentElement.scrollWidth - innerWidth, ids: [...document.querySelectorAll("[id]")].map((e) => e.id).filter((x, i, a) => a.indexOf(x) !== i) }));
      ok(d.h1 === 1, `${r} has ${d.h1} h1`); ok(d.t && d.desc && d.can && d.og, `${r} metadata ${JSON.stringify(d)}`); ok(d.over <= 0, `${r} overflow ${d.over}`); ok(!d.ids.length, `${r} duplicate ids ${d.ids}`);
    }
  }, { viewport: { width: 360, height: 740 } }),
  test("all internal links and anchors resolve; nothing out of scope", async () => {
    const seen = new Map();
    await Promise.all(routes.map(async (r) => { const h = await (await fetch(base + r)).text(); for (const m of h.matchAll(/href="(\/[^"]*|#[^"]*)"/g)) if (!m[1].startsWith("/_next")) seen.set(m[1].startsWith("#") ? r + m[1] : m[1].replaceAll("&amp;", "&"), r); }));
    for (const [l, from] of seen) { const u = new URL(l, base); ok(!/\/(careers?|login|sign-?in|admin|jobs|dashboard)(\/|$)/i.test(u.pathname), `out of scope ${l}`); const res = await fetch(base + u.pathname + u.search); ok(res.ok, `${l} on ${from}: ${res.status}`); if (u.hash) ok((await res.text()).includes(`id="${u.hash.slice(1)}"`), `missing anchor ${l}`); }
    ok((await fetch(`${base}/careers`)).status === 404, "/careers exists"); ok((await fetch(`${base}/work/nothing`)).status === 404, "bad slug is not 404");
  }),
  test("theme: one press changes the whole homepage, persists, no flash, system option works", async (p) => {
    const theme = () => p.evaluate(() => document.documentElement.dataset.theme);
    const dark = () => p.evaluate(() => [...document.querySelectorAll("main > * > section, footer")].filter((e) => { const m = (c) => c.match(/[\d.]+/g).map(Number); let n = e; while (n && (m(getComputedStyle(n).backgroundColor)[3] ?? 1) === 0) n = n.parentElement; const [r, g, b] = m(getComputedStyle(n).backgroundColor); return r + g + b < 200; }).map((e) => e.getAttribute("aria-labelledby") ?? e.tagName));
    await p.goto(base); ok(await theme() === "dark", "system dark ignored"); await p.waitForTimeout(2600);
    ok(!(await p.locator("footer").getByText("System", { exact: true }).count()), "theme choice still in footer"); const pick = async (n) => { await p.getByRole("button", { name: "Change colour theme" }).click(); await p.locator("header").getByRole("button", { name: n, exact: true }).click(); }; await pick("Light"); await p.waitForFunction(() => document.documentElement.dataset.theme === "light"); ok(!(await dark()).length, `still dark: ${await dark()}`);
    await p.reload({ waitUntil: "commit" }); await p.waitForSelector("body"); ok(await theme() === "light", "not persisted before paint");
    await p.waitForLoadState("load"); await p.waitForTimeout(1200); await pick("System"); await p.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    await p.emulateMedia({ colorScheme: "light" }); await p.waitForFunction(() => document.documentElement.dataset.theme === "light");
  }, { colorScheme: "dark" }),
  test("homepage menu: follows the scroll and moves within the page; other pages navigate", async (p) => {
    await p.goto(base); await p.waitForTimeout(2600); const nav = p.getByRole("navigation", { name: "Main" }); const now = () => nav.locator("[aria-current]").innerText();
    ok(await now() === "Home", `start ${await now()}`);
    for (const [name, sel] of [["Services", "services"], ["Work", "work"], ["Process", "proc"], ["Insights", "insights"], ["About", "phil"]]) {
      await nav.getByRole("link", { name }).click(); await p.waitForFunction(([n, s]) => { const r = document.querySelector(`section[aria-labelledby=${s}]`).getBoundingClientRect(); return document.querySelector('nav[aria-label=Main] [aria-current]')?.textContent === n && r.top < innerHeight * 0.3 && r.bottom > 0; }, [name, sel]); ok(new URL(p.url()).pathname === "/", `${name} left the homepage`); await p.waitForTimeout(250);
    }
    await p.goto(`${base}/about`); await nav.getByRole("link", { name: "Work" }).click(); await p.waitForURL("**/work"); ok(await now() === "Work", "page not marked");
  }),
  test("mobile menu: opens, traps page, Escape, navigates", async (p) => {
    await p.goto(base); const b = p.getByRole("button", { name: "Open menu" }); await b.click();
    ok(await p.evaluate(() => document.getElementById("page").inert), "page not inert"); await p.keyboard.press("Escape"); await p.waitForSelector("#mobile-menu", { state: "detached" });
    await b.click(); await p.locator("#mobile-menu").getByRole("link", { name: "Work" }).click(); await p.waitForSelector("#mobile-menu", { state: "detached" }); await p.waitForFunction(() => Math.abs(document.querySelector("section[aria-labelledby=work]").getBoundingClientRect().top) < 200); ok(!(await p.evaluate(() => document.getElementById("page").inert)), "page stayed inert");
  }, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }),
  test("story: scene buttons move the timeline; survives leaving and returning", async (p) => {
    await p.goto(base); const g = p.getByRole("group", { name: "Scenes" });
    await p.evaluate(() => { const e = document.querySelector('[aria-labelledby="story-title"]'); scrollTo(0, e.offsetTop + 10); });
    for (const s of ["Engineering", "Launch"]) { await g.getByRole("button", { name: new RegExp(`^${s}`) }).click(); await p.waitForFunction((n) => document.querySelector('[aria-label="Scenes"] [aria-current=step]')?.getAttribute("aria-label")?.startsWith(n), s); }
    const cta = p.locator("[data-final] a"); await cta.click(); await p.waitForURL("**/contact"); await p.goBack(); await p.waitForSelector("[data-world]"); 
    ok(await p.evaluate(() => document.querySelectorAll(".pin-spacer").length === 0), "left-over pins");
  }),
  test("intro plays once per session, then clears", async (p) => {
    await p.goto(base, { waitUntil: "commit" }); await p.waitForFunction(() => document.documentElement.dataset.intro === "play"); await p.waitForFunction(() => document.documentElement.dataset.intro === "done"); ok(await p.locator(".intro").isHidden(), "overlay left behind");
    await p.reload(); ok(await p.evaluate(() => !document.documentElement.dataset.intro), "intro replayed");
  }),
  test("arrivals: after scrolling, nothing is left hidden or blurred on any page type", async (p) => {
    for (const r of ["/", "/about", "/services/ecommerce", "/work/torque", "/insights"]) {
      await p.goto(base + r); await p.waitForTimeout(300);
      const h = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 700) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(35); } await p.waitForTimeout(1900);
      const left = await p.evaluate(() => [...document.querySelectorAll("main .t-section, main section .wrap > *")].filter((e) => !e.closest("[data-still]")).filter((e) => { const s = getComputedStyle(e); return s.opacity !== "1" || s.filter !== "none"; }).map((e) => (e.className + " " + e.textContent).slice(0, 80))); ok(!left.length, `${r}: ${left.join(" ;; ")}`);
    }
  }),
  test("hero motion can be paused", async (p) => {
    await p.goto(base); await p.waitForTimeout(3500); await p.getByRole("button", { name: "Pause", exact: true }).click(); await p.getByRole("button", { name: "Play", exact: true }).waitFor(); const at = () => p.locator("[data-node=idea]").evaluate((e) => e.style.getPropertyValue("--on") + [...document.querySelectorAll("[data-lit]")].map((x) => x.style.strokeDashoffset)); await p.waitForTimeout(200); const a = await at(); await p.waitForTimeout(700); ok(a === await at(), "still moving");
  }),
  test("reduced motion: story works without pinning", async (p) => {
    await p.goto(base); const sec = p.locator('[aria-labelledby="story-title"]'); await sec.scrollIntoViewIfNeeded(); await p.waitForFunction(() => document.querySelector('[data-copy="1"]').style.transform); // set by GSAP once hydrated
    ok((await sec.boundingBox()).height < 1400, "still a long scroll"); await sec.getByRole("button", { name: /^Product/ }).click(); await p.waitForFunction(() => getComputedStyle(document.querySelector('[data-copy="4"]')).opacity === "1"); // GSAP paints on the next frame
  }, { reducedMotion: "reduce" }),
  test("lab: booking end to end with validation", async (p) => {
    await p.goto(base); const lab = p.locator("#lab"); await lab.getByRole("tab", { name: "Booking" }).click(); const go = () => lab.getByRole("button", { name: "Continue" }).click();
    await go(); await lab.getByText("Choose a service first").waitFor(); await lab.getByText("Brake check").first().click(); await go();
    await lab.getByRole("group", { name: "Date" }).locator("button:enabled").first().click(); await lab.getByRole("group", { name: "Time" }).locator("button:enabled").first().click(); await go();
    await go(); await lab.getByText("Enter a name").waitFor(); await lab.getByRole("button", { name: "Use sample details" }).click(); await go(); await lab.getByRole("button", { name: "Confirm booking" }).click(); await lab.getByText(/^Booked for/).waitFor();
  }),
  test("lab: store cart arithmetic and simulated checkout", async (p) => {
    await p.goto(base); const lab = p.locator("#lab"); await lab.getByRole("tab", { name: "Online store" }).click(); await lab.getByRole("button", { name: "Turmeric bath towel" }).click(); await lab.getByRole("heading", { name: "Turmeric bath towel" }).waitFor();
    await lab.getByRole("button", { name: "Increase" }).first().click(); await lab.getByRole("button", { name: "Add to cart" }).click(); const cart = lab.getByLabel("Shopping cart"); await cart.getByText("₹1,380").waitFor(); // 2 × 650 + 80
    for (let i = 0; i < 3; i++) await cart.getByRole("button", { name: "Increase" }).click(); await cart.getByText("Free", { exact: true }).waitFor(); // 3,250 ships free
    await cart.getByRole("button", { name: "Simulate checkout" }).click(); await cart.getByText("Order complete").waitFor(); await lab.getByRole("button", { name: "See the threads" }).click(); await p.getByRole("dialog").waitFor(); await p.keyboard.press("Escape"); await p.getByRole("dialog").waitFor({ state: "hidden" });
  }),
  test("lab: dashboard periods, chart by keyboard and mouse, job board, CSV, tab keys", async (p) => {
    await p.goto(base); const lab = p.locator("#lab"); await lab.getByRole("tab", { name: "Online store" }).click(); await p.keyboard.press("Home"); const nav = lab.getByRole("navigation", { name: "Demo dashboard" }); const sales = lab.getByRole("region", { name: "Sales", exact: true });
    const a = await sales.locator(".sr-only").first().textContent(); await lab.getByRole("button", { name: "7 days" }).click(); ok(a !== await sales.locator(".sr-only").first().textContent(), "period did nothing");
    const chart = lab.getByRole("slider", { name: "Day" }); await chart.focus(); await p.keyboard.press("ArrowLeft"); ok(await chart.getAttribute("aria-valuenow") === "6", "arrow key"); await chart.hover(); await lab.getByRole("tooltip").waitFor();
    await nav.getByRole("button", { name: "Jobs" }).click(); await lab.getByLabel("Search jobs").fill("nexon"); ok(await lab.locator("select").count() === 1, "search"); await lab.getByLabel("Status of J-207").selectOption("Ready"); await lab.getByRole("region", { name: "Ready" }).getByText("Tata Nexon").waitFor(); await nav.getByRole("button", { name: "Reports" }).click();
    const [dl] = await Promise.all([p.waitForEvent("download"), lab.getByRole("button", { name: "Download CSV" }).click()]); ok(dl.suggestedFilename() === "sample-report.csv", "csv");
  }),
  test("process: steps by itself, then answers the pointer at once; article rows show no floating square", async (p) => {
    await p.goto(base); await p.waitForTimeout(2500); await p.evaluate(() => scrollTo(0, document.querySelector("#proc").getBoundingClientRect().top + scrollY - 110)); const now = () => p.locator("[data-door] [aria-expanded=true]").innerText(); await p.waitForFunction(() => !document.querySelector("[aria-controls=door-discover][aria-expanded=true]"));
    await p.waitForTimeout(1200); await p.locator("[data-door]").nth(5).hover(); const ms = await p.evaluate(() => new Promise((r) => { const t = performance.now(), d = document.querySelectorAll("[data-door]")[5]; const f = () => (d.offsetWidth > 350 ? r(performance.now() - t) : performance.now() - t > 3000 ? r(9999) : requestAnimationFrame(f)); f(); })); ok(ms < 900, `opened in ${ms} ms`) /* allowance for twenty tests sharing the machine */; ok(/Launch/.test(await now()), await now()); await p.waitForTimeout(3000); ok(/Launch/.test(await now()), "moved on while in use");
    await p.evaluate(() => scrollTo(0, document.querySelector("#insights").getBoundingClientRect().top + scrollY - 110)); await p.waitForTimeout(1500); await p.locator("section[aria-labelledby=insights] li").first().hover(); await p.waitForTimeout(500); ok(!(await p.locator("section[aria-labelledby=insights] canvas").count()), "square is back");
  }),
  test("artwork: every scene compiles and paints; pause stops it", async (p) => {
    for (const r of ["/about", "/services", "/work", "/process", "/insights", "/contact", "/work/torque", "/work/loomfolk", "/work/nadi", "/work/saltline", "/work/pocket-ledger"]) { await p.goto(base + r, { waitUntil: "domcontentloaded" }); await p.locator("[data-head-root] canvas.opacity-100").waitFor({ state: "attached" }); }
    await p.goto(`${base}/services`); await p.waitForTimeout(1500); await p.getByRole("button", { name: "Pause", exact: true }).click(); await p.getByRole("button", { name: "Play", exact: true }).waitFor(); const clip = { x: 800, y: 120, width: 400, height: 300 }; await p.waitForTimeout(700); const a = await p.screenshot({ clip }); await p.waitForTimeout(600); ok(a.equals(await p.screenshot({ clip })), "still moving");
  }),
  test("project reel: dots bring a project forward and it opens", async (p) => {
    await p.goto(base); await p.waitForTimeout(2500); await p.evaluate(() => document.querySelector("[data-pin]").scrollIntoView()); const dots = p.getByRole("group", { name: "Projects" }); await dots.getByRole("button", { name: "Show Nadi" }).click(); await p.waitForFunction(() => document.querySelector('[aria-label="Show Nadi"]').getAttribute("aria-current") === "true"); await p.waitForTimeout(900); await p.mouse.click(683, 420); await p.waitForURL("**/work/nadi");
  }),
  test("work and insights filters", async (p) => {
    await p.goto(`${base}/work`); await p.getByRole("button", { name: "Mobile", exact: true }).click(); await p.waitForFunction(() => document.querySelectorAll("main article").length === 1);
    await p.goto(`${base}/insights`); await p.getByRole("button", { name: "AI", exact: true }).click(); ok(await p.locator('main li a[href^="/insights/"]').count() === 1, "insights filter");
  }),
  test("contact form: validates, accepts a PDF, returns a reference", async (p) => {
    await p.goto(`${base}/contact?type=Mobile%20app`); await p.waitForTimeout(3200); ok(await p.getByRole("radio", { name: "Mobile app" }).isChecked(), "type not preselected");
    await p.getByRole("button", { name: "Send enquiry" }).click(); await p.getByText("Enter your name").waitFor(); await p.getByText("Choose a budget range").waitFor();
    await p.getByLabel("Name", { exact: true }).fill("Test Visitor"); await p.getByLabel("Email").fill("visitor@example.com"); await p.getByLabel("Country").fill("India"); await p.getByLabel(/What should it do/).fill("An automated test enquiry for the contact form."); await pick(p, "Not decided yet"); await pick(p, "Flexible"); await p.getByLabel(/Links to sites/).fill("not-a-link");
    await p.locator("input[type=file]").setInputFiles({ name: "notes.exe", mimeType: "application/pdf", buffer: Buffer.from("MZ") }); await p.getByText("Use PDF, PNG, JPG or WebP files").waitFor(); await p.locator("input[type=file]").setInputFiles({ name: "brief.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") });
    await p.getByRole("button", { name: "Send enquiry" }).click(); await p.getByText("Use full links").waitFor(); await p.getByLabel(/Links to sites/).fill("https://example.com"); await p.getByRole("button", { name: "Send enquiry" }).click();
    ok(/^HRS-\w{4}-\w{4}$/.test(await p.getByTestId("reference").innerText()), "reference");
  }, { extraHTTPHeaders: { "x-forwarded-for": `10.1.0.${Date.now() % 250}` } }),
  test("vision builder: ten steps, edit from review, submit, download brief", async (p) => {
    await p.goto(`${base}/contact?mode=brief`); await p.waitForTimeout(500); const next = async (t) => { await p.getByRole("button", { name: "Continue" }).click(); await p.getByRole("heading", { name: t }).waitFor(); };
    await p.getByRole("button", { name: "Continue" }).click(); await p.getByText("Choose a project type").waitFor();
    await pick(p, "Website"); await next(/industry/); await pick(p, "Retail"); await next(/Who will use/); await p.getByLabel("Target audience").fill("Shop owners on phones"); await next(/must it be able/); await p.getByLabel("Online payments").check({ force: true }); await next(/Where should it run/); await p.getByLabel("Web", { exact: true }).check({ force: true }); await next(/connect to/); await p.getByLabel("CRM").check({ force: true }); await next(/budget/); await pick(p, "Not decided yet"); await next(/When would/); await pick(p, "Flexible"); await next(/own words/);
    await p.getByLabel("Description").fill("An automated test of the vision builder flow."); await next(/reach you/); await p.getByLabel("Name", { exact: true }).fill("Test Visitor"); await p.getByLabel("Email").fill("visitor@example.com"); await p.getByLabel("Country").fill("India"); await p.getByRole("button", { name: "Review brief" }).click();
    await p.getByRole("button", { name: "Edit industry" }).click(); await p.getByRole("heading", { name: /industry/ }).waitFor(); await pick(p, "Education"); await p.getByRole("button", { name: "Save and review" }).click(); await p.locator("dd", { hasText: "Education" }).waitFor(); ok(await p.locator("dd", { hasText: "Online payments" }).count(), "features missing");
    await p.getByRole("button", { name: "Send the brief" }).click(); await p.getByTestId("reference").waitFor(); const [dl] = await Promise.all([p.waitForEvent("download"), p.getByRole("button", { name: "Download the brief" }).click()]); ok(dl.suggestedFilename().endsWith(".md"), "brief file");
  }, { extraHTTPHeaders: { "x-forwarded-for": `10.2.0.${Date.now() % 250}` } }),
  test("API refuses bad origin, bots, forged files, bad data and floods", async () => {
    const data = { kind: "enquiry", name: "Api Test", email: "a@example.com", company: "", country: "India", projectType: "Website", description: "A long enough description here.", features: "", budget: "Not decided yet", timeline: "Flexible", urls: "" };
    const send = async (o = {}) => { const f = new FormData(); f.set("payload", JSON.stringify({ ...data, ...o.data })); f.set("guard", JSON.stringify({ website: "", elapsed: 9, ...o.guard })); if (o.file) f.append("files", new Blob([o.file]), "x.pdf"); return (await fetch(`${base}/api/enquiries`, { method: "POST", body: f, headers: { origin: o.origin ?? base, "x-forwarded-for": o.ip ?? `10.3.${Math.random() * 250 | 0}.${Math.random() * 250 | 0}` } })).status; };
    const expect = async (s, o, m) => { const g = await send(o); ok(g === s, `${m}: ${g}`); };
    await expect(403, { origin: "https://evil.example" }, "origin"); await expect(400, { guard: { website: "spam" } }, "honeypot"); await expect(400, { guard: { elapsed: 0.5 } }, "too fast"); await expect(422, { data: { email: "nope" } }, "email"); await expect(422, { file: "<script>alert(1)</script>" }, "forged pdf"); await expect(413, { file: "%PDF-" + "x".repeat(4.5 * 1024 * 1024) }, "too big");
    const ip = `10.9.${Math.random() * 250 | 0}.9`; for (let i = 0; i < 5; i++) await send({ ip, data: { email: "nope" } }); await expect(429, { ip }, "rate limit"); ok((await fetch(`${base}/api/enquiries`)).status === 405, "GET allowed");
  }),
  test("SEO files, JSON-LD and security headers", async () => {
    ok((await (await fetch(`${base}/robots.txt`)).text()).includes("Sitemap:"), "robots"); ok((await fetch(`${base}/opengraph-image`)).headers.get("content-type") === "image/png", "og image"); const r = await fetch(`${base}/services/ecommerce`), h = await r.text();
    const ld = [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1])["@type"]); ok(["Service", "BreadcrumbList", "Organization"].every((t) => ld.includes(t)), `json-ld ${ld}`); ok(r.headers.get("content-security-policy") && !r.headers.get("x-powered-by"), "headers");
  }),
];
await Promise.all(suite); await browser.close();
console.log(noise.length ? `Browser errors:\n${[...new Set(noise)].join("\n")}` : "Browser errors: none");
console.log(`${results.filter((r) => r[0]).length}/${results.length} passed`); process.exit(results.every((r) => r[0]) && !noise.length ? 0 : 1);

import { chromium } from "playwright";

const URL = "http://localhost:5181/";
const scheme = process.env.SCHEME || "light";
const browser = await chromium.launch();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = {};
const pass = (k, ok, detail) => {
  results[k] = ok;
  console.log(`${ok ? "GREEN" : "RED  "} ${k}: ${detail}`);
};

async function fresh() {
  const page = await browser.newPage({ colorScheme: scheme });
  page.on("pageerror", (e) => console.log("  PAGE ERROR:", e.message));
  page.on("dialog", (d) => d.dismiss());
  await page.goto(URL);
  await page.waitForSelector(".parts li", { timeout: 20000 });
  await sleep(300);
  return page;
}
const text = (s) => s.replace(/\s+/g, " ").trim();
const logs = (p) => p.$$eval(".log li", (ls) => ls.map((l) => l.textContent.replace(/\s+/g, " ").trim()));
const clear = (p) => p.click(".log button");
const rowSpan = (p, name) =>
  p.$$eval(".parts li span", (ss, n) => ss.map((s) => s.textContent.replace(/\s+/g, " ").trim()).find((t) => t.startsWith(n + " ·")) ?? null, name);
async function openEdit(p, name) {
  await p.getByLabel("Search").fill(name);
  await sleep(700);
  await p.locator(".parts li", { hasText: name + " ·" }).first().getByRole("button", { name: "Edit" }).click();
  await sleep(200);
}
const dlg = (p) => p.locator("dialog[open]").first();
const field = (p, label) => dlg(p).getByLabel(new RegExp("^" + label)).first();

// 1
{
  const p = await fresh();
  await p.getByLabel("Filter by aisle").selectOption("4"); await sleep(800);
  await p.getByLabel("Filter by aisle").selectOption("all"); await sleep(300);
  await openEdit(p, "Hex bolt M8 zinc");
  await field(p, "Name").fill("Hex bolt M8 zinc");
  await field(p, "Stock").fill("95");
  await field(p, "Aisle").selectOption("4");
  await dlg(p).getByRole("button", { name: "Save" }).click();
  await sleep(2000);
  const open = await p.locator("dialog[open]").count();
  const all = await rowSpan(p, "Hex bolt M8 zinc");
  await p.getByLabel("Filter by aisle").selectOption("4"); await sleep(1200);
  const a4 = await rowSpan(p, "Hex bolt M8 zinc");
  const L = await logs(p);
  const want = "Hex bolt M8 zinc · HB-M8-ZN · Aisle 4 · 95 in stock";
  pass("1 edits stick", open === 0 && all === want && a4 === want && L.some((l) => l.includes("PATCH /api/parts/p41") && l.includes("200")),
    `open=${open} all=${all} a4=${a4} log=${L.filter((l) => l.includes("PATCH")).join(" | ")}`);
  await p.close();
}

// 2
{
  const p = await fresh();
  await openEdit(p, "Hex bolt M8 zinc");
  const a = [await field(p, "Name").inputValue(), await field(p, "Stock").inputValue(), await field(p, "Aisle").inputValue()];
  await dlg(p).getByRole("button", { name: "Cancel" }).click(); await sleep(200);
  await openEdit(p, "Wing nut M6 brass");
  const b = [await field(p, "Name").inputValue(), await field(p, "Stock").inputValue(), await field(p, "Aisle").inputValue()];
  pass("2 form filled", a.join() === "Hex bolt M8 zinc,120,4" && b.join() === "Wing nut M6 brass,35,7", `${a} | ${b}`);
  await p.close();
}

// 3
{
  const p = await fresh();
  await openEdit(p, "Hex bolt M8 zinc");
  await field(p, "Name").fill("Hex bolt M8 zinc");
  await field(p, "Aisle").selectOption("4");
  await field(p, "Stock").fill("5");
  await dlg(p).getByRole("button", { name: "Save" }).click();
  await sleep(1500);
  const open = await p.locator("dialog[open]").count();
  const msg = open ? text(await dlg(p).innerText()) : "";
  const stock = open ? await field(p, "Stock").inputValue() : "";
  const L = await logs(p);
  pass("3 server error shown", open === 1 && msg.includes("Couldn't save: 12 units are reserved; stock can't go below 12") && stock === "5" && L.some((l) => l.includes("PATCH") && l.includes("422")),
    `open=${open} stock=${stock} msg="${msg.slice(0, 120)}" log=${L.filter((l) => l.includes("PATCH")).join(" | ")}`);
  await p.close();
}

// 4
{
  const p = await fresh();
  await openEdit(p, "Wing nut M6 brass");
  await field(p, "Name").fill("Wing nut M6 brass");
  await field(p, "Aisle").selectOption("7");
  await field(p, "Stock").fill("30");
  const before = (await logs(p)).filter((l) => l.includes("PATCH")).length;
  const save = dlg(p).getByRole("button", { name: /Save|Saving/ });
  await save.click();
  await sleep(90);
  await save.click({ force: true, timeout: 500 }).catch(() => {});
  await sleep(60);
  const during = (await p.locator("dialog[open]").count())
    ? [await save.innerText(), await save.isDisabled()]
    : ["(closed)", false];
  await sleep(1500);
  const open = await p.locator("dialog[open]").count();
  const L = (await logs(p)).filter((l) => l.includes("PATCH")).slice(before);
  pass("4 one save", L.length === 1 && L[0].includes("200") && during[0] === "Saving…" && during[1] && open === 0,
    `patches=${L.length} [${L.join(" | ")}] during=${during} openAfter=${open}`);
  await p.close();
}

// 5
{
  const p = await fresh();
  let ok = false, detail = "";
  const add = p.getByRole("button", { name: "Add part" });
  if (await add.isDisabled()) {
    detail = "Add part disabled";
  } else {
    await add.click(); await sleep(200);
    const form = p.locator("form", { has: p.getByLabel(/^SKU/) }).first();
    await clear(p);
    await form.getByRole("button", { name: /Add|Save|Create/ }).click(); await sleep(400);
    const t1 = text(await form.innerText());
    await form.getByLabel(/^Name/).first().fill("Anchor bolt M10 zinc");
    await form.getByLabel(/^SKU/).first().fill("hb m8");
    await form.getByRole("button", { name: /Add|Save|Create/ }).click(); await sleep(400);
    const t2 = text(await form.innerText());
    const noPost = !(await logs(p)).some((l) => l.includes("POST"));
    await form.getByLabel(/^SKU/).first().fill("AB-M10-ZN");
    await form.getByLabel(/^Stock/).first().fill("40");
    await form.getByLabel(/^Aisle/).first().selectOption("3");
    await form.getByRole("button", { name: /Add|Save|Create/ }).click(); await sleep(2000);
    const L = await logs(p);
    const postI = L.findIndex((l) => l.includes("POST /api/parts") && l.includes("201"));
    const getAfter = postI >= 0 && L.slice(postI + 1).some((l) => l.includes("GET /api/parts"));
    const nameAfter = await form.getByLabel(/^Name/).first().inputValue().catch(() => "(form gone)");
    await p.getByLabel("Search").fill("anchor"); await sleep(700);
    const rows = await p.$$eval(".parts li span", (ss) => ss.map((s) => s.textContent.replace(/\s+/g, " ").trim()));
    ok = t1.includes("Name is required") && t1.includes("SKU is required") && t2.includes("SKU looks like HB-M8-ZN") && noPost &&
      postI >= 0 && getAfter && rows.length === 1 && rows[0] === "Anchor bolt M10 zinc · AB-M10-ZN · Aisle 3 · 40 in stock" && (nameAfter === "" || nameAfter === "(form gone)");
    detail = `empty:${t1.includes("Name is required")}/${t1.includes("SKU is required")} pattern:${t2.includes("SKU looks like HB-M8-ZN")} noPost:${noPost} post201:${postI >= 0} getAfter:${getAfter} rows=${JSON.stringify(rows)} nameAfter="${nameAfter}"`;
  }
  pass("5 add part", ok, detail);
  await p.close();
}

// 6
{
  const p = await fresh();
  let ok = false, detail = "";
  const add = p.getByRole("button", { name: "Add part" });
  if (await add.isDisabled()) detail = "Add part disabled";
  else {
    await add.click(); await sleep(200);
    const form = p.locator("form", { has: p.getByLabel(/^SKU/) }).first();
    await form.getByLabel(/^Name/).first().fill("Hex bolt M8 zinc spare");
    await form.getByLabel(/^SKU/).first().fill("HB-M8-ZN");
    await form.getByLabel(/^Stock/).first().fill("10");
    await form.getByLabel(/^Aisle/).first().selectOption("4");
    await form.getByRole("button", { name: /Add|Save|Create/ }).click(); await sleep(1500);
    const t = text(await form.innerText().catch(() => ""));
    const kept = await form.getByLabel(/^Name/).first().inputValue().catch(() => "");
    const L = await logs(p);
    ok = L.some((l) => l.includes("POST") && l.includes("409")) && t.includes("SKU HB-M8-ZN already exists") && kept === "Hex bolt M8 zinc spare";
    detail = `409:${L.some((l) => l.includes("409"))} msg:${t.includes("SKU HB-M8-ZN already exists")} kept="${kept}"`;
  }
  pass("6 duplicate SKU", ok, detail);
  await p.close();
}

// 7
{
  const p = await fresh();
  await clear(p); await sleep(300);
  await p.getByLabel("Search").pressSequentially("bolt", { delay: 150 });
  await sleep(2500);
  const meters = text(await p.locator(".meters").innerText());
  const max = Number(meters.match(/(\d+) ms max/)[1]);
  const count = text(await p.locator(".count").innerText());
  pass("7 no lag", max < 100 && count === "300 parts", `${meters} | ${count}`);
  await p.close();
}

// 8
{
  const p = await fresh();
  await sleep(600);
  const count = text(await p.locator(".count").innerText());
  const dom = await p.$$eval(".parts li", (l) => l.length);
  // scroll whatever scrolls (list container or window) to the end
  await p.evaluate(() => {
    const ul = document.querySelector(".parts");
    let el = ul;
    while (el && el !== document.body) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) break;
      el = el.parentElement;
    }
    if (el && el !== document.body) el.scrollTop = el.scrollHeight;
    else window.scrollTo(0, document.body.scrollHeight);
  });
  await sleep(800);
  const visibleLast = await p.evaluate(() => {
    const ls = [...document.querySelectorAll(".parts li span")];
    return ls.length ? ls[ls.length - 1].textContent.replace(/\s+/g, " ").trim() : null;
  });
  pass("8 virtualized", count === "3000 parts" && dom <= 100 && visibleLast?.startsWith(process.env.LAST ?? "?"),
    `${count} dom=${dom} lastRendered="${visibleLast}"`);
  await p.close();
}

await browser.close();
console.log(JSON.stringify(results));

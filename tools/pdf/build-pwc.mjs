#!/usr/bin/env node
/* PwC Transparency Report — Markdown -> PDF (peach theme, not Bridge navy) */

import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname, basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const __dir = dirname(fileURLToPath(import.meta.url));

const argv = process.argv.slice(2);
if (!argv.length) {
  console.error("usage: build-pwc.mjs <input.md> [--out file.pdf] [--title ...] [--subtitle ...] [--photo path] [--brand PwC]");
  process.exit(1);
}
const opts = {};
const positional = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) opts[a.slice(2)] = (argv[i + 1] && !argv[i + 1].startsWith("--")) ? argv[++i] : true;
  else positional.push(a);
}
const inputPath = resolve(positional[0]);
if (!existsSync(inputPath)) { console.error("input not found:", inputPath); process.exit(1); }

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = readFileSync(inputPath, "utf8");
const brand = (opts.brand && opts.brand !== true) ? opts.brand : "PwC";

const h1Match = md.match(/^#\s+(.+)$/m);
const rawTitle = (opts.title || (h1Match ? h1Match[1] : basename(inputPath))).trim();

let subtitle = "";
const subLine = md.match(/^For the year ended[^\n]*/m);
if (opts.subtitle) subtitle = opts.subtitle;
else if (subLine) subtitle = subLine[0].trim();

// Strip title block from body
let bodyMd = md;
{
  const lines = md.split(/\r?\n/);
  let i = 0;
  while (i < lines.length && lines[i].trim() === "") i++;
  if (lines[i] && /^#\s+/.test(lines[i])) {
    let j = i;
    while (j < lines.length && lines[j].trim() !== "") j++;
    if (lines[j] && /^For the year ended/i.test(lines[j])) j++;
    lines.splice(i, j - i);
    bodyMd = lines.join("\n").replace(/^\s*\n+/, "");
  }
}

// ---- PwC directives --------------------------------------------------------
let tocHtml = "";
if (/<!--\s*pwc:toc\s*-->/.test(bodyMd)) {
  const tocLines = [];
  const rest = [];
  for (const line of bodyMd.split(/\r?\n/)) {
    const m = line.match(/^(\d+)\.\s+(.+?)\s*[—–-]\s*(\d+)\s*$/);
    if (m) tocLines.push({ num: m[1], title: m[2].trim(), page: m[3].padStart(2, "0") });
    else rest.push(line);
  }
  bodyMd = rest.join("\n");
  const rows = tocLines.map((r) =>
    `<li class="toc-row"><span class="toc-num">${esc(r.num)}</span><span class="toc-title">${esc(r.title)}</span><span class="toc-page">${esc(r.page)}</span></li>`
  ).join("");
  tocHtml = `<section class="toc-pwc"><h2>Table of contents</h2><ul class="toc-list">${rows}</ul></section>`;
}

function parseAttrs(s) {
  const out = {};
  for (const m of s.matchAll(/(\w+)=("([^"]*)"|([^\s]+))/g)) out[m[1]] = m[3] ?? m[4];
  return out;
}

bodyMd = bodyMd.replace(/<!--\s*pwc:section-opener\s+([^>]*)\s*-->/gi, (_, attrs) => {
  const a = parseAttrs(attrs);
  const img = a.image && existsSync(resolve(dirname(inputPath), a.image))
    ? `<img src="file://${resolve(dirname(inputPath), a.image)}" alt="">`
    : "";
  return `<section class="section-opener"><div class="opener-photo">${img}</div><div class="opener-text"><div class="sec-num">${esc(a.number || "")}.</div><h2 class="sec-title">${esc(a.title || "")}</h2></div></section>`;
});

const sidebarOpen = /<!--\s*pwc:sidebar\s+([^>]*)\s*-->/i;
const sidebarClose = /<!--\s*\/pwc:sidebar\s*-->/i;
if (sidebarOpen.test(bodyMd)) {
  bodyMd = bodyMd.replace(sidebarOpen, (_, attrs) => {
    const a = parseAttrs(attrs);
    const img = a.image ? `<img class="headshot" src="file://${resolve(dirname(inputPath), a.image)}" alt="">` : `<div class="headshot"></div>`;
    return `<div class="layout-sidebar"><aside class="sidebar-pwc">${img}<div class="name">${esc(a.name || "")}</div><div class="role">${esc(a.role || "")}</div></aside><div class="main-pwc">`;
  });
  bodyMd = bodyMd.replace(sidebarClose, `</div><hr class="pwc-rule-orange"></div>`);
}

bodyMd = bodyMd.replace(/<!--\s*pwc:stat\s+([^>]*)\s*-->/gi, (_, attrs) => {
  const a = parseAttrs(attrs);
  return `<div class="stat-pwc"><div class="value">${esc(a.value || "")}</div><div class="delta">${esc(a.delta || "")}</div><div class="label">${esc(a.label || "")}</div></div>`;
});

bodyMd = bodyMd.replace(/<!--\s*pwc:back-matter\s*-->/gi, `<section class="back-matter-pwc"><div class="pwc-logo"><div class="bars"><span class="bar"></span><span class="bar"></span><span class="bar"></span></div><span class="word">pwc</span></div><p class="fine">© ${new Date().getFullYear()} — sample back matter</p></section>`);

bodyMd = bodyMd.replace(/<!--\s*pwc:band-peach\s*-->/gi, `<div class="band-peach">`).replace(/<!--\s*\/pwc:band-peach\s*-->/gi, `</div>`);

marked.setOptions({ gfm: true, breaks: false });
let html = marked.parse(bodyMd);
html = html.replace(/<h2>([^<]+)<\/h2>/, (m, t) => {
  if (html.includes("layout-sidebar")) return `<h2 class="pwc-page-title">${t}</h2>`;
  return m;
});

const photoPath = opts.photo && opts.photo !== true ? resolve(opts.photo) : null;
const photoTag = photoPath && existsSync(photoPath)
  ? `<img class="cover-photo" src="file://${photoPath}" alt="">`
  : "";

const css = readFileSync(join(__dir, "pwc-theme.css"), "utf8");
const head = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css}</style></head>`;

const logo = `<div class="pwc-logo"><div class="bars"><span class="bar"></span><span class="bar"></span><span class="bar"></span></div><span class="word">pwc</span></div>`;

const fullDoc = `${head}<body>
<section class="cover-pwc">${logo}<h1>${esc(rawTitle)}</h1>${subtitle ? `<div class="cover-date">${esc(subtitle)}</div>` : ""}<div class="cover-spacer"></div><div class="cover-visual"><div class="cover-bars"><span class="skew skew-1"></span><span class="skew skew-2"></span></div>${photoTag}</div></section>
<main class="content-pwc">${tocHtml}${html}</main>
</body></html>`;

const outPath = opts.out ? resolve(opts.out) : inputPath.replace(/\.md$/i, ".pdf");
const auditPath = outPath.replace(/\.pdf$/i, ".__audit.html");
writeFileSync(auditPath, fullDoc);

const chromePath = process.env.CHROME_PATH || "/usr/bin/google-chrome";

const puppeteer = (await import("puppeteer-core")).default;
const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--font-render-hinting=none"],
});
try {
  const page = await browser.newPage();
  await page.setContent(fullDoc, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");
  // Single print: @page margin boxes emit "PwC N" (page 1 = cover, no header via :first)
  await page.pdf({
    path: outPath,
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
  });
  await page.close();
} finally {
  await browser.close();
}
console.log("✓ PwC PDF written:", outPath);
console.log("✓ Audit HTML:", auditPath);

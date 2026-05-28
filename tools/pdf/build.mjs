#!/usr/bin/env node
/* ============================================================================
   bridge-pdf — Markdown -> enterprise-grade PDF
   Pipeline: marked (GFM) -> post-process HTML -> Chrome (puppeteer-core) print
   Drives the system Google Chrome (no Chromium download).

   Usage:
     node build.mjs <input.md> [--out file.pdf] [options]

   Options:
     --out <path>         output PDF (default: alongside input, .pdf)
     --title "..."        cover title (default: first # heading)
     --kicker "..."       small label above title
     --lede "..."         one-line description under the title
     --client "..."       "Prepared for" (default: —)
     --author "..."       "Prepared by"
     --version "..."      version label
     --status "..."       status label (e.g. "Validated v3.1")
     --date "..."         date string (default: today)
     --classification     e.g. "Confidential" (default: Confidential)
     --stats "k=v;k=v"    hero stat cards (up to 4), e.g. "Total=~200M;Ask=160–210M"
     --footer-brand "..." brand text in footer (default: BRIDGE)
   ============================================================================ */

import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname, basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import puppeteer from "puppeteer-core";

const __dir = dirname(fileURLToPath(import.meta.url));

// ---- arg parsing -----------------------------------------------------------
const argv = process.argv.slice(2);
if (!argv.length) { console.error("usage: build.mjs <input.md> [--out ...] [options]"); process.exit(1); }
const opts = {};
const positional = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) { opts[a.slice(2)] = (argv[i + 1] && !argv[i + 1].startsWith("--")) ? argv[++i] : true; }
  else positional.push(a);
}
const inputPath = resolve(positional[0]);
if (!existsSync(inputPath)) { console.error("input not found:", inputPath); process.exit(1); }

const today = opts.date || new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
const md = readFileSync(inputPath, "utf8");

// ---- pull H1 title ---------------------------------------------------------
const h1Match = md.match(/^#\s+(.+)$/m);
const rawTitle = (opts.title || (h1Match ? h1Match[1] : basename(inputPath))).trim();
// split "Bridge Pilot — Cost Structure (VALIDATED v3 — 100 pax scale)"
let title = rawTitle.replace(/\s*\([^)]*\)\s*$/, "").trim();
const titleParen = (rawTitle.match(/\(([^)]*)\)\s*$/) || [])[1];

// ---- separate the leading title block from the body ------------------------
// A title block = the contiguous run of non-empty lines at the top starting
// with the H1 (H1 + optional ## subtitle + optional **meta** line). These are
// represented on the cover, so strip them from the body to avoid duplication.
let bodyMd = md;
{
  const lines = md.split(/\r?\n/);
  let i = 0;
  while (i < lines.length && lines[i].trim() === "") i++;       // skip leading blanks
  if (lines[i] && /^#\s+/.test(lines[i])) {
    let j = i;
    while (j < lines.length && lines[j].trim() !== "") j++;      // until first blank line
    const block = lines.slice(i, j);
    const subLine = block.find((l, k) => k > 0 && /^##\s+/.test(l));
    if (subLine && !opts.lede) opts.lede = subLine.replace(/^#+\s+/, "").trim();
    lines.splice(i, block.length);
    bodyMd = lines.join("\n").replace(/^\s*\n+/, "");            // drop a leading --- left dangling
    bodyMd = bodyMd.replace(/^-{3,}\s*\n+/, "");
  }
}

// ---- markdown -> html ------------------------------------------------------
marked.setOptions({ gfm: true, breaks: false });
let html = marked.parse(bodyMd);

// ---- post-process: tables (numeric align + total rows) ---------------------
const stripTags = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
const numericCell = (txt) => {
  const t = stripTags(txt);
  if (!t || !/\d/.test(t)) return false;
  // money / ranges / percents / counts: digits + . , space M K B - – + − % ( ) ↔ × x and unit letters
  return t.length <= 24 && /^[\d.,\s%MKBmkb()–\-+−↔×xX/]*\d[\d.,\s%MKBmkb()–\-+−↔×xX/]*$/.test(t);
};
const numericHeader = (txt) => /total|idr|\(idr\)|rate|harga|fee|per kota|per malam|malam|amount|jarak|\bRT\b/i.test(stripTags(txt));

html = html.replace(/<table>([\s\S]*?)<\/table>/g, (m, inner) => {
  // align header cells
  inner = inner.replace(/<th>([\s\S]*?)<\/th>/g, (mm, c) =>
    numericHeader(c) ? `<th class="num">${c}</th>` : `<th>${c}</th>`);
  // process body rows
  inner = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (mm, row) => {
    if (/<th[ >]/.test(row)) return `<tr>${row}</tr>`; // header row untouched here
    const rowText = stripTags(row);
    const isTotal = /\b(TOTAL|MINIMUM FLOOR|MINIMUM|GRAND TOTAL)\b/.test(rowText)
      || /^\s*<td><strong>(TOTAL|MINIMUM)/i.test(row);
    let cells = 0;
    const newRow = row.replace(/<td>([\s\S]*?)<\/td>/g, (c, body) => {
      cells++;
      // first column is a label; numeric-align the rest when they look numeric
      if (cells > 1 && numericCell(body)) return `<td class="num">${body}</td>`;
      return `<td>${body}</td>`;
    });
    return `<tr class="${isTotal ? "total-row" : ""}">${newRow}</tr>`;
  });
  return `<table>${inner}</table>`;
});

// ---- post-process: callouts (paragraphs starting with ⚠️ / ✅ / 🚀) --------
html = html.replace(/<p>(\s*)(⚠️|‼️|❗)([\s\S]*?)<\/p>/g, (m, sp, emo, rest) =>
  `<div class="callout callout-warn"><p>${emo}${rest}</p></div>`);
html = html.replace(/<p>(\s*)(✅|✔️)([\s\S]*?)<\/p>/g, (m, sp, emo, rest) =>
  `<div class="callout callout-good"><p>${emo}${rest}</p></div>`);

// ---- hero stat band --------------------------------------------------------
let statBand = "";
if (opts.stats && typeof opts.stats === "string") {
  const cards = opts.stats.split(";").map(s => s.trim()).filter(Boolean).slice(0, 4).map((pair, i) => {
    const [k, v] = pair.split("=");
    const cls = i % 2 === 1 ? "stat-card accent" : "stat-card";
    return `<div class="${cls}"><div class="v">${(v || "").trim()}</div><div class="k">${(k || "").trim()}</div></div>`;
  }).join("");
  statBand = `<div class="stat-band">${cards}</div>`;
}

// ---- assemble document -----------------------------------------------------
const css = readFileSync(join(__dir, "theme.css"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const metaCells = [
  ["Prepared for", opts.client || "—"],
  ["Prepared by", opts.author || "—"],
  ["Date", today],
  ["Version", opts.version || (titleParen ? titleParen.split("—")[0].trim() : "v1.0")],
  ["Status", opts.status || (titleParen || "Draft")],
  ["Classification", opts.classification === true ? "Confidential" : (opts.classification || "Confidential")],
].map(([l, v]) => `<div><div class="label">${esc(l)}</div><div class="val">${esc(v)}</div></div>`).join("");

const footerBrand = (opts["footer-brand"] && opts["footer-brand"] !== true) ? opts["footer-brand"] : "BRIDGE";

const head = `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${css}</style></head>`;

const coverDoc = `${head}
<body>
  <section class="cover">
    <div class="cover-brand">
      <div class="cover-mark">B</div>
      <div><div class="name">Bridge</div><div class="sub">AI × Indonesia · Pilot</div></div>
    </div>
    <div class="cover-spacer"></div>
    ${opts.kicker ? `<div class="cover-kicker">${esc(opts.kicker)}</div>` : ""}
    <h1>${esc(title)}</h1>
    ${opts.lede ? `<div class="lede">${esc(opts.lede)}</div>` : ""}
    <div class="cover-rule"></div>
    <div class="cover-meta">${metaCells}</div>
    <div class="cover-foot">
      <span>Bridge Pilot — Q3/Q4 2026 Roadshow</span>
      <span class="confidential">${esc((opts.classification === true || !opts.classification) ? "Confidential" : opts.classification)}</span>
    </div>
  </section>
</body></html>`;

const bodyDoc = `${head}
<body>
  <main class="content">
    ${statBand}
    ${html}
  </main>
</body></html>`;

// browser-previewable combined HTML (cover + content)
const previewDoc = coverDoc.replace("</body></html>", `<main class="content">${statBand}${html}</main></body></html>`);
if (opts.html) {
  const debugHtml = (opts.out ? resolve(opts.out) : inputPath.replace(/\.md$/i, ".pdf")).replace(/\.pdf$/i, ".html");
  writeFileSync(debugHtml, previewDoc);
}

// ---- render via Chrome -----------------------------------------------------
const chromePath = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const outPath = opts.out ? resolve(opts.out) : inputPath.replace(/\.md$/i, ".pdf");

const footerTpl = `
<div style="font-family:'Montserrat',sans-serif;font-size:7pt;color:#5E7188;width:100%;
            padding:0 16mm;display:flex;justify-content:space-between;align-items:center;
            border-top:1px solid #DCE5EF;margin:0 0 2mm;">
  <span style="letter-spacing:1.5px;font-weight:600;color:#0C1E38;">${esc(footerBrand)}<span style="color:#E8A23B;"> ·</span> <span style="color:#5E7188;font-weight:400;">${esc(title)}</span></span>
  <span style="letter-spacing:1px;">Page <span class="pageNumber"></span> / <span class="totalPages"></span></span>
</div>`;
const headerTpl = `<div style="width:100%;"></div>`;

const renderPdf = async (browser, htmlStr, path, withFooter) => {
  const page = await browser.newPage();
  await page.setContent(htmlStr, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");
  await page.pdf({
    path,
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: withFooter,
    headerTemplate: headerTpl,
    footerTemplate: withFooter ? footerTpl : "<div></div>",
  });
  await page.close();
};

const coverPdf = outPath.replace(/\.pdf$/i, ".__cover.pdf");
const bodyPdf  = outPath.replace(/\.pdf$/i, ".__body.pdf");

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--font-render-hinting=none"],
});
try {
  await renderPdf(browser, coverDoc, coverPdf, false);  // cover: no page number
  await renderPdf(browser, bodyDoc, bodyPdf, true);      // body: numbered footer
} finally {
  await browser.close();
}

// merge cover + body
execFileSync("pdfunite", [coverPdf, bodyPdf, outPath]);
rmSync(coverPdf, { force: true });
rmSync(bodyPdf, { force: true });
console.log("✓ PDF written:", outPath);

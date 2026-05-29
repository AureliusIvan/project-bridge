#!/usr/bin/env node
/* ============================================================================
   build-report.mjs — Markdown -> Bridge-branded enterprise PDF
   Layout system inspired by the PwC reference; Bridge identity (never PwC).
   marked (GFM) -> post-processed HTML -> system Chrome (puppeteer-core).

   Usage:
     node build-report.mjs <input.md> --out file.pdf [options]
   Options:
     --title / --kicker / --subtitle  cover text
     --stats "Label=Value;..."        up to 4 hero stat cards
     --foot-left / --foot-right       cover footer strips
   ============================================================================ */

import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname, basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const __dir = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
if (!argv.length) { console.error("usage: build-report.mjs <input.md> --out file.pdf [options]"); process.exit(1); }
const opts = {}; const positional = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) opts[a.slice(2)] = (argv[i + 1] && !argv[i + 1].startsWith("--")) ? argv[++i] : true;
  else positional.push(a);
}
const inputPath = resolve(positional[0]);
if (!existsSync(inputPath)) { console.error("input not found:", inputPath); process.exit(1); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = readFileSync(inputPath, "utf8");

const h1Match = md.match(/^#\s+(.+)$/m);
const rawTitle = (opts.title || (h1Match ? h1Match[1] : basename(inputPath))).trim();
const title = rawTitle.replace(/\s*\([^)]*\)\s*$/, "").trim();

// strip leading title block (H1 + optional ## subtitle + meta line) from body
let bodyMd = md;
{
  const lines = md.split(/\r?\n/);
  let i = 0;
  while (i < lines.length && lines[i].trim() === "") i++;
  if (lines[i] && /^#\s+/.test(lines[i])) {
    let j = i;
    while (j < lines.length && lines[j].trim() !== "") j++;
    const block = lines.slice(i, j);
    const sub = block.find((l, k) => k > 0 && /^##\s+/.test(l));
    if (sub && !opts.subtitle) opts.subtitle = sub.replace(/^#+\s+/, "").trim();
    lines.splice(i, block.length);
    bodyMd = lines.join("\n").replace(/^\s*\n+/, "").replace(/^-{3,}\s*\n+/, "");
  }
}

// ---- charts: <!-- bridge:chart type=bar|donut title=".." data="L:v, L:v" unit="M" --> ----
function parseAttrs(s) { const o = {}; for (const m of s.matchAll(/(\w+)=("([^"]*)"|(\S+))/g)) o[m[1]] = m[3] ?? m[4]; return o; }
function parseData(s) {
  return (s || "").split(/[,;]/).map(x => x.trim()).filter(Boolean).map(p => {
    const i = p.lastIndexOf(":"); return { label: p.slice(0, i).trim(), value: parseFloat(p.slice(i + 1)) };
  }).filter(d => !isNaN(d.value));
}
const PALETTE = ["#E0701A", "#1C8C7D", "#16243B", "#F2A65A", "#7BB7AE", "#44587A", "#C47F1B"];
function svgBar(a) {
  const items = parseData(a.data); if (!items.length) return "";
  const unit = a.unit && a.unit !== true ? a.unit : "";
  const max = a.max ? parseFloat(a.max) : Math.max(...items.map(d => d.value));
  const W = 600, rowH = 32, padT = 8, padB = 6, labelW = 168, valW = 74;
  const chartW = W - labelW - valW;
  const H = padT + items.length * rowH + padB;
  const rows = items.map((d, i) => {
    const y = padT + i * rowH, bw = max > 0 ? (d.value / max) * chartW : 0;
    return `<text x="${labelW - 10}" y="${y + rowH / 2 + 3}" text-anchor="end" class="cl">${esc(d.label)}</text>`
      + `<rect x="${labelW}" y="${y + 5}" width="${bw.toFixed(1)}" height="${rowH - 12}" rx="3" fill="${PALETTE[i % 2 ? 1 : 0]}"/>`
      + `<text x="${(labelW + bw + 8).toFixed(1)}" y="${y + rowH / 2 + 3}" class="cv">${d.value}${esc(unit)}</text>`;
  }).join("");
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" width="100%">${rows}</svg>${a.title && a.title !== true ? `<figcaption>${esc(a.title)}</figcaption>` : ""}</figure>`;
}
function svgDonut(a) {
  const items = parseData(a.data); if (!items.length) return "";
  const unit = a.unit && a.unit !== true ? a.unit : "";
  const total = items.reduce((s, d) => s + d.value, 0);
  const cx = 95, cy = 95, r = 78, ir = 46; let ang = -Math.PI / 2;
  const slices = items.map((d, i) => {
    const frac = total > 0 ? d.value / total : 0, a0 = ang, a1 = ang + frac * 2 * Math.PI; ang = a1;
    const big = frac > 0.5 ? 1 : 0;
    const p = (rad, an) => [(cx + rad * Math.cos(an)).toFixed(2), (cy + rad * Math.sin(an)).toFixed(2)];
    const [x0, y0] = p(r, a0), [x1, y1] = p(r, a1), [x2, y2] = p(ir, a1), [x3, y3] = p(ir, a0);
    return `<path d="M${x0},${y0} A${r},${r} 0 ${big} 1 ${x1},${y1} L${x2},${y2} A${ir},${ir} 0 ${big} 0 ${x3},${y3} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
  }).join("");
  const legend = items.map((d, i) => {
    const pct = total > 0 ? Math.round(d.value / total * 100) : 0;
    return `<div class="lg"><span class="sw" style="background:${PALETTE[i % PALETTE.length]}"></span><span class="ll">${esc(d.label)}</span><span class="lv">${d.value}${esc(unit)} · ${pct}%</span></div>`;
  }).join("");
  return `<figure class="chart chart-donut"><div class="donut-wrap"><svg viewBox="0 0 190 190" width="190" height="190">${slices}</svg><div class="legend">${legend}</div></div>${a.title && a.title !== true ? `<figcaption>${esc(a.title)}</figcaption>` : ""}</figure>`;
}
bodyMd = bodyMd.replace(/<!--\s*bridge:chart\s+([^>]*?)-->/gi, (_, attrs) => {
  const a = parseAttrs(attrs);
  return "\n\n" + (a.type === "donut" ? svgDonut(a) : svgBar(a)) + "\n\n";
});

// ---- footnotes & per-section sources ---------------------------------------
// Block:  <!-- bridge:sources --> \n - source one \n - source two \n <!-- /bridge:sources -->
// Inline marker: [^1]  ->  superscript orange number (refers to the Nth source in the section block)
marked.setOptions({ gfm: true, breaks: false });
// turn bare domains / URLs into clickable markdown links (skip ones already in [..](..) or `code`)
const linkify = (t) => t.replace(
  /(^|[\s(·—–-])((?:[a-z0-9][a-z0-9-]*\.)+(?:go\.id|co\.id|ac\.id|or\.id|community\.dev|com|net|org|io|ai|dev|app|co|id|ma|me|vc))(\/[^\s),.]*)?/gi,
  (m, pre, dom, path) => `${pre}[${dom}${path || ""}](https://${dom}${path || ""})`
);
bodyMd = bodyMd.replace(/<!--\s*bridge:sources\s*-->([\s\S]*?)<!--\s*\/bridge:sources\s*-->/gi, (_, inner) => {
  const items = inner.split(/\n/).map(l => l.replace(/^\s*[-*]\s+/, "").trim()).filter(Boolean);
  if (!items.length) return "";
  const lis = items.map(t => `<li>${marked.parseInline(linkify(t))}</li>`).join("");
  return `\n\n<div class="footnotes"><div class="fn-label">Sources</div><ol>${lis}</ol></div>\n\n`;
});
bodyMd = bodyMd.replace(/\[\^(\d+)\](?!:)/g, '<sup class="fn">$1</sup>');

let html = marked.parse(bodyMd);

// ---- tables: numeric align + total rows ------------------------------------
const stripTags = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
const numericCell = (t) => { const x = stripTags(t); return x && /\d/.test(x) && x.length <= 24 && /^[\d.,\s%MKBmkb()–\-+−↔×xX/]*\d[\d.,\s%MKBmkb()–\-+−↔×xX/]*$/.test(x); };
const numericHeader = (t) => /total|idr|\(idr\)|rate|harga|fee|per kota|per malam|malam|amount|jarak|\bRT\b/i.test(stripTags(t));
html = html.replace(/<table>([\s\S]*?)<\/table>/g, (m, inner) => {
  inner = inner.replace(/<th>([\s\S]*?)<\/th>/g, (mm, c) => numericHeader(c) ? `<th class="num">${c}</th>` : `<th>${c}</th>`);
  inner = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (mm, row) => {
    if (/<th[ >]/.test(row)) return `<tr>${row}</tr>`;
    const isTotal = /\b(TOTAL|MINIMUM FLOOR|MINIMUM|GRAND TOTAL)\b/.test(stripTags(row));
    let n = 0;
    const nr = row.replace(/<td>([\s\S]*?)<\/td>/g, (c, body) => { n++; return (n > 1 && numericCell(body)) ? `<td class="num">${body}</td>` : `<td>${body}</td>`; });
    return `<tr class="${isTotal ? "total-row" : ""}">${nr}</tr>`;
  });
  return `<table>${inner}</table>`;
});

// ---- callouts --------------------------------------------------------------
html = html.replace(/<p>(\s*)(⚠️|‼️|❗)([\s\S]*?)<\/p>/g, (m, s, e, r) => `<div class="callout callout-warn"><p>${e}${r}</p></div>`);
html = html.replace(/<p>(\s*)(✅|✔️)([\s\S]*?)<\/p>/g, (m, s, e, r) => `<div class="callout callout-good"><p>${e}${r}</p></div>`);

// first section flows after the intro (only 2nd+ sections start a fresh page)
html = html.replace(/<h2/, '<h2 class="first-section"');

// ---- hero stat band --------------------------------------------------------
let statBand = "";
if (opts.stats && typeof opts.stats === "string") {
  const cards = opts.stats.split(";").map(s => s.trim()).filter(Boolean).slice(0, 4).map((pair) => {
    const [k, v] = pair.split("=");
    return `<div class="stat-card"><div class="v">${esc((v || "").trim())}</div><div class="k">${esc((k || "").trim())}</div></div>`;
  }).join("");
  statBand = `<div class="stat-band">${cards}</div>`;
}

// ---- assemble --------------------------------------------------------------
const css = readFileSync(join(__dir, "report-theme.css"), "utf8");
const footL = (opts["foot-left"] && opts["foot-left"] !== true) ? opts["foot-left"] : "Bridge Pilot · Q3–Q4 2026 Roadshow";
const footR = (opts["foot-right"] && opts["foot-right"] !== true) ? opts["foot-right"] : "Confidential";

const doc = `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${css}</style></head>
<body>
<section class="report-cover">
  <div class="cover-arc"></div>
  <div class="brandmark"><span class="arch"></span><span class="word">Bridge</span></div>
  <div class="cover-spacer"></div>
  ${opts.kicker && opts.kicker !== true ? `<div class="kicker">${esc(opts.kicker)}</div>` : ""}
  <h1>${esc(title)}</h1>
  ${opts.subtitle && opts.subtitle !== true ? `<div class="cover-date">${esc(opts.subtitle)}</div>` : ""}
  <div class="cover-rule"></div>
  <div class="cover-foot"><span>${esc(footL)}</span><span>${esc(footR)}</span></div>
</section>
<main class="content">${statBand}${html}</main>
</body></html>`;

const outPath = opts.out ? resolve(opts.out) : inputPath.replace(/\.md$/i, ".pdf");
writeFileSync(outPath.replace(/\.pdf$/i, ".__audit.html"), doc);

const chromePath = process.env.CHROME_PATH || "/usr/bin/google-chrome";
const puppeteer = (await import("puppeteer-core")).default;
const browser = await puppeteer.launch({ executablePath: chromePath, headless: "new", args: ["--no-sandbox", "--font-render-hinting=none"] });
try {
  const page = await browser.newPage();
  await page.setContent(doc, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");
  await page.pdf({ path: outPath, printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
  await page.close();
} finally { await browser.close(); }
console.log("✓ Bridge report PDF:", outPath);

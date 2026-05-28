# bridge-pdf — Markdown → enterprise PDF

Turns any Bridge `.md` doc into a branded, presentation-grade PDF.

**Pipeline:** `marked` (GFM) → post-processed HTML → system **Google Chrome** (via `puppeteer-core`, no Chromium download) → cover + body merged with `pdfunite`.

## What you get
- Full-bleed navy **cover page** (brand mark, kicker, title, lede, metadata grid, Confidential tag) — unnumbered.
- **Hero stat cards** (`--stats`) for headline numbers.
- Styled tables: dark header, zebra rows, right-aligned numbers, **highlighted TOTAL rows** (auto-detected).
- Callout boxes: blockquotes, and `⚠️`/`✅` paragraphs become warning/success panels.
- Dark monospace blocks for budget snippets.
- Page footer with `BRIDGE · <title>` + `Page X / N` on content pages.
- Fonts: **Montserrat** (display) + **Noto Sans** (body) — local, no network.

## Usage
```bash
node tools/pdf/build.mjs <input.md> --out <output.pdf> [options]
```

| Option | Meaning |
|---|---|
| `--out <path>` | output PDF (default: alongside input) |
| `--title` | cover title (default: first `#` heading, parens stripped) |
| `--kicker` | small label above the title |
| `--lede` | one-line description under the title |
| `--client` | "Prepared for" |
| `--author` | "Prepared by" |
| `--version` / `--status` | metadata grid values |
| `--classification` | default "Confidential" |
| `--stats "Label=Value;..."` | up to 4 hero cards (Value shown big) |
| `--html` | also write a browser-previewable `.html` |

## Example (cost structure)
```bash
bash tools/pdf/render.sh
```
or the full invocation in `render.sh`.

## Regenerate after editing the source `.md`
Just re-run the same command — the PDF is rebuilt from scratch.

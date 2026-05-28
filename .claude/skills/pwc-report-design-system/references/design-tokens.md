# PwC Report Design Tokens

Extracted from `docs/analysis/pwc-level-report.pdf` (PwC Indonesia Transparency Report 2025, 43pp A4).

## Colors

| Token | Hex | Usage |
|-------|-----|--------|
| `pwc-orange` | `#D04A02` | Section numbers, KPI values, rules, icons, logo parallelograms |
| `pwc-orange-lt` | `#EB8C00` | Chart segments, secondary accent |
| `pwc-peach` | `#FDF5EF` | Sidebar backgrounds, highlight bands |
| `pwc-peach-2` | `#FFF5EE` | Alternate peach panels |
| `pwc-peach-tag` | `#FDEBD0` | "Quality highlights" label background |
| `pwc-peach-gradient` | `#F5D4C8` → `#FFFFFF` | Cover + back-matter top fade |
| `pwc-grey-band` | `#F4F4F4` | Full-width content bands (audit quality page) |
| `pwc-grey-mid` | `#A6A6A6` | Chart "improvement required" segment |
| `pwc-black` | `#000000` | All primary text |
| `pwc-white` | `#FFFFFF` | Page background |

**Do not** use Bridge navy/amber when replicating PwC — swap entire palette.

## Typography

| Role | Face | Size (approx) | Weight |
|------|------|---------------|--------|
| Cover title | Serif (Georgia / ITC Charter) | 32pt | Regular |
| Cover date | Sans (Helvetica) | 11pt | Bold |
| TOC title | Serif | 28pt | Regular |
| TOC numbers | Sans | 42pt | Bold, orange |
| Section opener number | Sans | 36pt | Bold, orange |
| Section opener title | Serif | 28pt | Regular |
| Page H1 (in content) | Serif | 22pt | Regular |
| H2 / band headings | Sans | 14–16pt | Bold |
| Body | Sans | 9.5–10pt | Regular |
| KPI value | Sans | 42pt | Bold, orange |
| Fine print | Sans | 8pt | Regular, `#333` |

**Pairing rule:** Serif = institutional titles only. Sans = everything else including TOC numbers.

## Spacing & grid

- Page margins: **18mm** sides, **18–22mm** top/bottom on body pages
- Cover padding: **22mm** horizontal, **22mm** top
- Sidebar width: **~26%** of content width
- Two-column body: **8mm** gutter, **justified** text
- Section opener: photo **62%** height, text block **38%**

## Running chrome

- **Header (body pages only):** brand wordmark right-aligned + page number (e.g. `PwC` `15`) — no footer text on most pages
- **Cover:** unnumbered, no header
- **TOC:** numbered starting at 2

## Logo

- Lowercase `pwc` in serif
- Three skewed orange parallelograms above `wc` (stacked, decreasing opacity)
- Never use full-color PwC logo from web unless user supplies licensed asset

## Photography

- Full-bleed on section openers (top 62%)
- Cutout + orange motif on cover (bottom-right)
- Professional, diverse, Indonesia-context when possible (batik, Jakarta skyline)
- Placeholder: neutral gradient if no image path provided

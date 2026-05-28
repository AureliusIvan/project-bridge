# PwC Page Templates (8 types)

Map each report section to exactly one template. Order in a full report:

`cover → toc → [section-opener + content pages]* → back-matter`

## 1. Cover

- Peach-to-white **vertical gradient** (not navy)
- Logo top-left (`pwc` + orange parallelograms)
- **Serif** multi-line title, left third of page
- **Bold sans** date line under title ("For the year ended …")
- Bottom-right: orange skew bars + optional **cutout photo**
- No page number

**Build:** `build-pwc.mjs` default cover; `--photo path.jpg` for cutout

## 2. Table of contents

- Serif "Table of contents" heading
- Rows: **oversized orange number** | title | right-aligned page number
- Minimal decoration; lots of vertical centering
- Header: brand + page number

**Markdown:** `<!-- pwc:toc -->` plus lines `1. Message from leadership — 03`

## 3. Section opener (chapter divider)

- **62%** full-bleed photo top
- **38%** white block with orange `N.` + serif section title (may wrap 2 lines)
- No body copy on this page
- Always `page-break-before: always`

**Markdown:** `<!-- pwc:section-opener number=1 title=Message from leadership image=assets/jakarta.jpg -->`

## 4. Leadership message (sidebar + 2-column)

- **~26% peach sidebar:** square headshot, name bold, role regular
- Main: serif page title, **3px orange rule**, bold sans subheads, **2-column justified** body
- Header: brand + page number

**Markdown:** wrap block in `<!-- pwc:sidebar name="..." role="..." image=... -->` … `<!-- /pwc:sidebar -->`

## 5. Standard content (2-column)

- White background
- Sans H2/H3, left-aligned body (ragged right OK on short docs)
- Optional top **peach band** for callout paragraph + hex icon area

**Markdown:** `<!-- pwc:band-peach -->` content `<!-- /pwc:band-peach -->`

## 6. Data / KPI page

- Grey band `#F4F4F4` optional for whole section
- **Large orange %** with `(prior year: X%)` in smaller orange
- Slope/triangle charts: grey left wedge + orange right wedge
- White stat cards with orange `0` + line icon for "zero incidents" patterns

**Markdown:** `<!-- pwc:stat value=86% delta="(2024: 83%)" label="of respondents felt..." -->`

## 7. Photo + text split

- Top: full-width photo OR peach band with icon
- Bottom: 2-column — text left (~55%), vertical photo right (~45%)
- Or top photo hero with title overlay (Cultures and values style)

## 8. Back matter

- Top peach gradient fade (like cover)
- Logo + org name bold
- 2-column office grid
- Thin grey rule → fine print 8pt
- Underlined email/URL in black (not blue)

**Markdown:** `<!-- pwc:back-matter -->`

## Anti-patterns (not PwC)

- Navy cover with "B Bridge" mark
- Montserrat + amber accent
- Dark table headers with zebra rows (Bridge theme)
- Page footer `BRIDGE · title | Page X/N` on every page
- Metadata grid "Prepared for / Version" on cover (that's Bridge, not PwC)

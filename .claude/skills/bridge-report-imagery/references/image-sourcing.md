# Image Sourcing Reference

## Does this page need an image? (decision matrix)

Judge per page **before** sourcing. Bias toward restraint — PwC reference is airy,
not stock-photo-heavy. A page needs an image only if it falls in **Needs**.

| Template (page-templates.md) | Image? | What |
|------|--------|------|
| 1. Cover | **Optional** | Cutout hero (`--photo`). Use for decks/flagship reports, skip for short analyses. |
| 2. Table of contents | No | — |
| 3. Section opener | **Needs** | Full-bleed 62% hero tied to the section subject (city, community, finance). |
| 4. Leadership message (sidebar) | **Needs** | Square headshot. Placeholder only if no real portrait exists. |
| 5. Standard content (2-col) | No | Text only. Add image only if it carries information. |
| 6. Data / KPI | No | Charts/stats, not photos. |
| 7. Photo + text split | **Needs** | One relevant photo (city, event, devs). |
| 8. Back matter | No | Gradient + text. |

Rule of thumb: **openers and splits get one strong photo; body and data pages stay clean.**
If you cannot articulate in one sentence what an image *communicates*, the page doesn't need it.

## Subject guidance (Bridge-specific)

From `bridge-context` + deck plan line 333 — **avoid AI-cliché visuals** (neural-net
brains, glowing robot hands, generic "AI" abstractions). Use real, specific subjects:

| Section | Good subject | Search terms |
|---------|--------------|--------------|
| Jakarta | Skyline / Sudirman-Thamrin / scale, density | `jakarta skyline cbd`, `sudirman thamrin aerial` |
| Yogyakarta | Campus / research / Malioboro / UGM | `ugm campus yogyakarta`, `malioboro street` |
| Bali | Coworking / Canggu nomad / Ubud | `canggu coworking space`, `bali digital nomad cafe` |
| Community | Indonesian devs at meetups, hackathons | `indonesia tech meetup developers`, `gdg jakarta event` |
| Cost / finance | Clean documents, planning, neutral office | `business planning desk overhead`, `budget spreadsheet` |
| Cover | A representative city or community shot | (per report theme) |

Sponsor logos: prefer official press-kit/brand SVG/PNG; do NOT distort or recolor.

## Where to search (free / license-safe first)

Search and download from sources that permit reuse. Prefer in this order:

1. **Unsplash** — `https://unsplash.com/s/photos/<query>` (Unsplash License, free, no attribution required but record it).
2. **Pexels** — `https://www.pexels.com/search/<query>/` (Pexels License).
3. **Wikimedia Commons** — for landmarks/cities (`https://commons.wikimedia.org`); **record the CC license + author** — attribution may be required.
4. Official brand/press kits — for sponsor logos only.

Use `WebSearch` to find candidate pages, then `WebFetch` the page to extract the
**direct image URL** (the `…/photo-….jpg?w=1600` or `upload.wikimedia.org/…` link),
then download with `fetch_image.sh`. Never hotlink in the build — always localize.

**Do not** scrape Google Images results, paywalled stock (Getty/Shutterstock
watermarked comps), or copyrighted editorial photos. When license is unclear, pick
another candidate rather than guessing.

## Sizing targets

| Use | Min dimensions | Orientation |
|-----|----------------|-------------|
| Section-opener hero (62% bleed) | 1600×1000 | Landscape |
| Cover cutout | 1200×1500 | Portrait-ish OK |
| Photo+text split | 1200×1500 | Portrait |
| Headshot | 600×600 | Square (will be cropped square) |

`fetch_image.sh` enforces `--min-w/--min-h`; pass headshot as `--min-w 600 --min-h 600`.

## Referencing in the build

- PwC builder: `<!-- pwc:section-opener number=1 title=Jakarta image=assets/cities/jakarta.jpg -->`,
  `<!-- pwc:sidebar name=... image=assets/headshots/founder.jpg -->`, or `--photo assets/cover/hero.jpg`.
- Bridge builder (`build.mjs`): cover only via theme; body images via standard `![alt](assets/…)` if the theme supports it.

Always confirm the path exists and is in `MANIFEST.md` before building.

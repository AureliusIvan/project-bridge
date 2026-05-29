# Design components — paste-ready HTML

These layouts are written as **raw HTML inside the markdown** and styled by
`tools/pdf/report-theme.css`. Rules that matter:

- **No blank lines inside a single component block** — `marked` ends an HTML block at the first blank line. Keep each component on contiguous lines; put a blank line only *between* separate blocks.
- Use `&amp;` for `&`, en-dash `–` for ranges, `·` as a separator (these match the report's typographic style).
- All classes are scoped under `.content` in the theme; they only render inside the generated body.

Adapted from the Claude Design "Quality Control Mechanism" and "Executive Summary"
handoffs (Schibsted Grotesk / IBM Plex Mono → local Montserrat + Liberation Mono).

---

## 1. Orange-bar subheading — `.qc-sub`
A lighter-weight heading *inside* a section (doesn't start a new page like `##`).
```html
<div class="qc-sub"><span class="bar"></span><span class="h">Two-Tier RSVP Architecture</span><span class="meta">Pro · General</span></div>
```
`.bar` orange tick · `.h` navy title · `.meta` mono uppercase right-aligned label (optional).

---

## 2. Captioned KPI band — `.qc-band`
Orange caption block + up to 3 stats. Mark the standout stat `.qstat hero` (its value turns orange). Values can be numbers or short text ("Scenario B").
```html
<div class="qc-band"><div class="bcap">Verdict</div><div class="qstat hero"><div class="val">Scenario B</div><div class="lab">recommended</div><div class="desc">600 mixed attendance — best ROI vs complexity.</div></div><div class="qstat"><div class="val">600</div><div class="lab">target / event</div><div class="desc">Conservative mid-point.</div></div><div class="qstat"><div class="val">950–1,000</div><div class="lab">registrations</div><div class="desc">Needed at 60% conversion.</div></div></div>
```
`.bcap` orange caption · `.qstat` { `.val` big number, `.lab` mono orange label, `.desc` gray line }. `white-space:nowrap` on `.val` — keep values short.

---

## 3. Two-tier spec-sheet — `.spec`
A comparison grid: a label column + two tracks (a navy "pro" header card and a light "gen" header card), then attribute rows. Grid is `116px 1fr 1fr`.
```html
<div class="spec">
<div class="spec-row"><div class="corner-cell"></div><div class="track-head pro"><div class="tname">Tier 1 · <span class="nm">Pro Track</span></div><div class="capline"><span class="cap">300–350</span><span class="capunit">cap</span></div><div class="access">Invite-only · screened</div></div><div class="track-head gen"><div class="tname">Tier 2 · <span class="nm">General Track</span></div><div class="capline"><span class="cap">400–450</span><span class="capunit">cap</span></div><div class="access">Open · first-come</div></div></div>
<div class="spec-row"><div class="row-label">Eligibility</div><div class="cell">2+ years dev experience <span class="accent">or</span> a portfolio.</div><div class="cell gen-col">Open to all. Students encouraged.</div></div>
<div class="spec-row"><div class="row-label">Channel</div><div class="cell">Build Club, GDG, Cursor community.</div><div class="cell gen-col">Standard form or social login.</div></div>
</div>
```
Per attribute add one `.spec-row` with `.row-label` (mono) + `.cell` (pro col) + `.cell gen-col` (general col). `.accent` highlights a word in navy. Header row uses `.corner-cell` + `.track-head pro` + `.track-head gen`; each track head = `.tname` (with `.nm` for the name), `.capline` (`.cap` big + `.capunit`), `.access`.

---

## 4. Option cards — `.options` / `.opt`
Two side-by-side cards; mark the recommended one `.opt rec` and give it a `.recpill`.
```html
<div class="options"><div class="opt rec"><div class="recpill">Recommended</div><div class="ohead"><div class="oname">Splash / Eventbrite paid tier</div><div class="price">~IDR 1–2M / city</div></div><div class="odesc">Custom form fields + approval workflow.</div></div><div class="opt"><div class="ohead"><div class="oname">Luma Business + Zapier</div><div class="price">IDR 2.4M / 6-mo</div></div><div class="odesc">Auto-screening via integration; less flexible.</div></div></div>
```
`.oname` navy bold · `.price` mono orange · `.odesc` gray. The card top-padding clears the pill — don't remove it.

---

## 5. Navy verdict bar — `.verdict`
A single emphasized recommendation line.
```html
<div class="verdict"><div class="vk">Recommendation</div><div class="vt"><b>Adopt Splash</b> for form flexibility. Net cost <b>+IDR 3–6M</b> — negligible vs ROI.</div></div>
```
`.vk` mono peach label · `.vt` light text on navy (`<b>` = white).

---

## 6. Numbered findings grid — `.findings`
Two-column grid of indexed points (executive-summary style). One `.finding` per point.
```html
<div class="findings">
<div class="finding"><div class="idx">01</div><div class="ft">No-show benchmark</div><div class="fd"><span class="hl">35–40%</span> for curated free events (60–65% conversion) vs 50% open.</div></div>
<div class="finding"><div class="idx">02</div><div class="ft">Attendance target</div><div class="fd"><span class="hl">600 / event</span>, requiring 950–1,000 registrations.</div></div>
</div>
```
`.idx` mono orange number · `.ft` navy title · `.fd` gray detail · `.hl` highlights the key figure. Even number of findings looks best (2-col grid).

---

## CSS class reference (all in `report-theme.css`, scoped `.content`)

| Class | Component | Key tokens |
|-------|-----------|------------|
| `.qc-sub .bar / .h / .meta` | inline subheading | `--accent`, `--ink-2`, `--font-mono` |
| `.qc-band .bcap / .qstat / .qstat.hero / .val / .lab / .desc` | KPI band | `--accent`, `#FBEEE2`, `#F0D3B8`, `--ink-2`, `--ink-3` |
| `.spec .spec-row / .track-head.pro / .track-head.gen / .row-label / .cell / .cell.gen-col / .accent` | spec-sheet | `--ink-2`, `--line`, `#F4B988`, `#BCC6D6` |
| `.options .opt / .opt.rec / .recpill / .ohead / .oname / .price / .odesc` | option cards | `--accent`, `--line`, `--font-mono` |
| `.verdict .vk / .vt` | verdict bar | `--ink-2`, `#F4B988` |
| `.findings .finding / .idx / .ft / .fd / .hl` | numbered grid | `--accent`, `--ink-2`, `--ink-3`, `--text` |
| `.stat-band .stat-card .v / .k` | hero cover stat cards (from `--stats`) | `--accent`, `--accent-2` |
| `.chart figure / svg / figcaption` | inline SVG charts | `--accent`, `--accent-2`, `--ink` |
| `.footnotes .fn-label / ol / a` ; `sup.fn` | source footnotes | `--accent`, `--accent-d` (links) |

If a component you need doesn't exist, add it to `report-theme.css` under the
"design components" block, reusing the existing `--var` tokens so it stays on-palette,
then document it here.

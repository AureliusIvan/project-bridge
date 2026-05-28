# Markdown → PwC PDF Conventions

## Pipeline (always use)

```bash
cd /home/ivan/Works/community/bridge
node tools/pdf/build-pwc.mjs <source.md> --out <output.pdf> [--title "..."] [--subtitle "For the year ended 30 June 2026"] [--photo path.jpg] [--brand "PwC"]
```

Then validate:

```bash
python .claude/skills/pwc-report-design-system/scripts/validate_pwc_output.py <output.pdf>
# or validate intermediate HTML with --html workflow
```

## Minimal document skeleton

```markdown
# PwC Indonesia Transparency Report

For the year ended 30 June 2026

<!-- pwc:toc -->

1. Message from leadership — 03
2. Our approach to quality — 12

<!-- pwc:section-opener number=1 title=Message from leadership image=path/to/hero.jpg -->

<!-- pwc:sidebar name="Eddy Rintis" role="Territory Senior Partner" image=path/headshot.jpg -->

## Message from our Territory Senior Partner

### Welcome to our 2025 Transparency Report.

Body paragraphs (will render in 2-column justified layout inside sidebar grid).

<!-- /pwc:sidebar -->

## Our commitment in action

Paragraph text.

<!-- pwc:stat value=86% delta="(2024: 83%)" label="of respondents felt consistent messages about audit quality." -->

<!-- pwc:back-matter -->
```

## Bridge content on PwC skin

When adapting Bridge analysis (SWOT, PESTEL, cost structure):

1. Keep **content** from `docs/analysis/*.md`
2. Re-skin with PwC templates — do **not** run `tools/pdf/build.mjs` (Bridge theme)
3. Replace metadata strip with PwC cover + optional TOC
4. Map each `##` major section to `section-opener` + content pages
5. Use `stat-pwc` for headline IDR figures instead of Bridge `stat-band`

## Reference PDF

Compare visually against:

`docs/analysis/pwc-level-report.pdf`

Render check pages: 1 (cover), 2 (TOC), 3 (opener), 4 (sidebar), 5 (stats), 7 (grey band), 43 (back matter).

## Quality checklist before delivery

- [ ] `#D04A02` orange present in HTML/CSS
- [ ] Cover uses peach gradient, not navy
- [ ] Section numbers are orange sans, titles serif
- [ ] No Bridge footer pattern on body pages
- [ ] `validate_pwc_output.py` exits 0
- [ ] Side-by-side page 1–3 matches reference proportions (~62/38 opener split)
